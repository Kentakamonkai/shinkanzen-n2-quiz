import { createClient } from "npm:@supabase/supabase-js@2";
import webpush from "npm:web-push@4.0.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS"
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const legacyServiceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  let modernSecretKey = "";
  try { modernSecretKey = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}").default || ""; } catch (_) {}
  const serviceRoleKey = legacyServiceRoleKey || modernSecretKey;
  if (!supabaseUrl || !serviceRoleKey) return json({ error: "Server configuration incomplete" }, 500);

  const bearer = req.headers.get("Authorization") || "";
  const jwt = bearer.startsWith("Bearer ") ? bearer.slice(7) : "";
  if (!jwt) return json({ error: "Authentication required" }, 401);

  const admin = createClient(supabaseUrl, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false }
  });
  const { data: authData, error: authError } = await admin.auth.getUser(jwt);
  if (authError || !authData.user) return json({ error: "Invalid session" }, 401);

  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return json({ error: "Invalid JSON" }, 400); }
  const action = String(body.action || "");

  if (action === "config") {
    const publicKey = Deno.env.get("VAPID_PUBLIC_KEY");
    if (!publicKey) return json({ error: "Push service is not configured" }, 503);
    return json({ publicKey });
  }

  if (action === "subscribe") {
    const sub = body.subscription as { endpoint?: string; keys?: { p256dh?: string; auth?: string } } | undefined;
    let endpointUrl: URL;
    try { endpointUrl = new URL(String(sub?.endpoint || "")); } catch { return json({ error: "Invalid push endpoint" }, 400); }
    const host = endpointUrl.hostname.toLowerCase();
    const trustedPushHost = host === "fcm.googleapis.com" ||
      host === "web.push.apple.com" ||
      host === "updates.push.services.mozilla.com" || host === "push.services.mozilla.com" ||
      host.endsWith(".push.services.mozilla.com") ||
      host === "wns.windows.com" ||
      host.endsWith(".notify.windows.com");
    if (endpointUrl.protocol !== "https:" || !trustedPushHost || !sub?.keys?.p256dh || !sub?.keys?.auth) {
      return json({ error: "Unsupported push subscription endpoint" }, 400);
    }
    const { error } = await admin.from("web_push_subscriptions").upsert({
      user_id: authData.user.id,
      endpoint: endpointUrl.href,
      p256dh: sub.keys.p256dh,
      auth: sub.keys.auth,
      updated_at: new Date().toISOString()
    }, { onConflict: "endpoint" });
    if (error) return json({ error: "Could not save subscription" }, 500);
    return json({ ok: true });
  }

  if (action === "unsubscribe") {
    let endpointUrl: URL;
    try { endpointUrl = new URL(String(body.endpoint || "")); } catch { return json({ error: "Invalid endpoint" }, 400); }
    const host = endpointUrl.hostname.toLowerCase();
    const trustedPushHost = host === "fcm.googleapis.com" || host === "web.push.apple.com" ||
      host === "updates.push.services.mozilla.com" || host === "push.services.mozilla.com" || host.endsWith(".push.services.mozilla.com") ||
      host === "wns.windows.com" || host.endsWith(".notify.windows.com");
    if (endpointUrl.protocol !== "https:" || !trustedPushHost) return json({ error: "Invalid endpoint" }, 400);
    const endpoint = endpointUrl.href;
    const { error } = await admin.from("web_push_subscriptions")
      .delete().eq("endpoint", endpoint).eq("user_id", authData.user.id);
    if (error) return json({ error: "Could not remove subscription" }, 500);
    return json({ ok: true });
  }

  if (action === "send") {
    const expectedToken = Deno.env.get("PUSH_ADMIN_TOKEN");
    if (!expectedToken || String(body.adminToken || "") !== expectedToken) {
      return json({ error: "Admin authorization failed" }, 403);
    }
    const title = String(body.title || "").trim();
    const message = String(body.body || "").trim();
    if (!title || title.length > 80 || !message || message.length > 240) {
      return json({ error: "Title (1–80) and message (1–240) are required" }, 400);
    }
    const vapidPublic = Deno.env.get("VAPID_PUBLIC_KEY");
    const vapidPrivate = Deno.env.get("VAPID_PRIVATE_KEY");
    const vapidSubject = Deno.env.get("VAPID_SUBJECT");
    if (!vapidPublic || !vapidPrivate || !vapidSubject || !/^(mailto:|https:\\/\\/)/i.test(vapidSubject)) return json({ error: "VAPID keys or subject are not configured" }, 503);
    webpush.setVapidDetails(vapidSubject, vapidPublic, vapidPrivate);

    const { data: subscriptions, error } = await admin.from("web_push_subscriptions")
      .select("id, endpoint, p256dh, auth");
    if (error) return json({ error: "Could not load subscriptions" }, 500);

    let sent = 0, failed = 0, removed = 0;
    const payload = JSON.stringify({ title, body: message, url: "./", tag: "akamonkai-announcement-" + crypto.randomUUID() });
    await Promise.all((subscriptions || []).map(async (row: { id: string; endpoint: string; p256dh: string; auth: string }) => {
      try {
        await webpush.sendNotification({ endpoint: row.endpoint, keys: { p256dh: row.p256dh, auth: row.auth } }, payload, { TTL: 3600 });
        sent++;
      } catch (error) {
        const statusCode = Number((error as { statusCode?: number })?.statusCode || 0);
        if (statusCode === 404 || statusCode === 410) {
          await admin.from("web_push_subscriptions").delete().eq("id", row.id);
          removed++;
        } else {
          failed++;
          console.error("[push] Delivery failed", statusCode || "unknown");
        }
      }
    }));
    return json({ ok: true, sent, failed, removed, total: subscriptions?.length || 0 });
  }

  return json({ error: "Unknown action" }, 400);
});
