# Web Push notifications

This project uses manual, announcement-only Web Push notifications. There are no scheduled or automatic reminders.

## 1. Apply the database migration

In the Supabase Dashboard for project `zrrglzpbuyujvqgvtvah`, open **SQL Editor** and execute:

`supabase/migrations/20261201000000_web_push_notifications.sql`

The table has Row Level Security enabled and no client policies. Only the Edge Function service-role client can read or modify subscriptions.

## 2. Generate VAPID keys and an independent admin token

On a trusted computer, generate a VAPID pair:

```bash
npx web-push generate-vapid-keys
```

Keep the private key secret. Generate a separate random admin token:

```bash
openssl rand -hex 32
```

Do not put either private value in this repository or in frontend JavaScript.

## 3. Configure Supabase secrets

From the repository root, link the Supabase project and set the secrets (replace every placeholder with the generated values):

```bash
npx supabase login
npx supabase link --project-ref zrrglzpbuyujvqgvtvah
npx supabase secrets set VAPID_PUBLIC_KEY="YOUR_VAPID_PUBLIC_KEY" VAPID_PRIVATE_KEY="YOUR_VAPID_PRIVATE_KEY" VAPID_SUBJECT="mailto:YOUR_REAL_CONTACT_EMAIL" PUSH_ADMIN_TOKEN="YOUR_RANDOM_ADMIN_TOKEN"
```

Supabase injects the project URL and server-side secret/service-role API key into Edge Functions automatically. The function supports both the legacy `SUPABASE_SERVICE_ROLE_KEY` variable and the newer `SUPABASE_SECRET_KEYS` map. Never expose a service-role or secret key.

## 4. Deploy the Edge Function

```bash
npx supabase functions deploy push-notifications
```

The function requires a valid Supabase anonymous-auth session JWT. The send action additionally requires the separate `PUSH_ADMIN_TOKEN`, checked only on the server.

## 5. Enable notifications on each device

1. Open the site on the device.
2. Go to Settings.
3. Make sure **Block app notifications** is unchecked.
4. Press **Enable notifications** and allow the browser's permission prompt.
5. Repeat on every device/browser that should receive announcements.

The settings checkbox immediately unsubscribes the current browser/device and removes its server-side subscription. Unchecking it does not silently re-subscribe: press **Enable notifications** again.

On iPhone/iPad, Web Push generally requires the site to be added to the Home Screen and opened as a web app. Browser and operating-system notification settings can still suppress delivery.

## 6. Test, then send an announcement

For the first test, enable notifications on only your own device. Send a short test announcement from Admin and confirm that it arrives before asking classmates to enable notifications.

Open Admin, unlock the existing dashboard, then open **Notifications**. Enter the title, message, and the separate `PUSH_ADMIN_TOKEN` configured in Supabase. Press **Send announcement now**. The result reports successful deliveries, failures, and expired subscriptions removed.

The existing Admin screen password only hides the client-side interface; it is not a server authentication mechanism. The separate token is what authorizes the actual push send. Do not reuse the visual Admin password as the push token.

## Operational notes

- The sender targets every currently stored subscription; a device that blocks notifications is removed from that list.
- Expired subscriptions (HTTP 404/410) are deleted automatically after a send attempt.
- Delivery depends on browser permission, device settings, network connectivity, and the push service. A successful push-service response cannot guarantee that the operating system displayed the notification.
- Keep the VAPID private key and push admin token in Supabase Secrets only.
