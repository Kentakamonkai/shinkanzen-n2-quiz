(() => {
  "use strict";
  const BLOCK_KEY = "shinkanzen-block-push-notifications-v1";
  const copy = {
    fr:{enable:"Activer les notifications",blocked:"Les notifications sont bloquées sur cet appareil.",notEnabled:"Les notifications ne sont pas encore activées.",enabled:"Cet appareil peut recevoir les annonces.",permission:"Autorise les notifications dans la fenêtre du navigateur.",unsupported:"Les notifications push ne sont pas prises en charge par ce navigateur.",needUnblock:"Décoche d’abord le blocage dans les paramètres.",working:"Configuration des notifications…",blockedDone:"Notifications bloquées sur cet appareil.",error:"Impossible de configurer les notifications. Réessaie."},
    en:{enable:"Enable notifications",blocked:"Notifications are blocked on this device.",notEnabled:"Notifications are not enabled yet.",enabled:"This device can receive announcements.",permission:"Allow notifications in your browser prompt.",unsupported:"Push notifications are not supported by this browser.",needUnblock:"Uncheck the blocking option in Settings first.",working:"Setting up notifications…",blockedDone:"Notifications blocked on this device.",error:"Could not configure notifications. Please try again."},
    vi:{enable:"Bật thông báo",blocked:"Thông báo đã bị chặn trên thiết bị này.",notEnabled:"Thông báo chưa được bật.",enabled:"Thiết bị này có thể nhận thông báo.",permission:"Hãy cho phép thông báo trong cửa sổ trình duyệt.",unsupported:"Trình duyệt này không hỗ trợ thông báo đẩy.",needUnblock:"Trước tiên, hãy bỏ chọn mục chặn trong Cài đặt.",working:"Đang thiết lập thông báo…",blockedDone:"Đã chặn thông báo trên thiết bị này.",error:"Không thể thiết lập thông báo. Vui lòng thử lại."},
    "zh-CN":{enable:"启用通知",blocked:"此设备已屏蔽通知。",notEnabled:"尚未启用通知。",enabled:"此设备可以接收公告。",permission:"请在浏览器弹窗中允许通知。",unsupported:"此浏览器不支持推送通知。",needUnblock:"请先在设置中取消勾选屏蔽选项。",working:"正在设置通知…",blockedDone:"此设备已屏蔽通知。",error:"无法设置通知，请重试。"},
    "zh-TW":{enable:"啟用通知",blocked:"此裝置已封鎖通知。",notEnabled:"尚未啟用通知。",enabled:"此裝置可以接收公告。",permission:"請在瀏覽器視窗中允許通知。",unsupported:"此瀏覽器不支援推播通知。",needUnblock:"請先在設定中取消勾選封鎖選項。",working:"正在設定通知…",blockedDone:"此裝置已封鎖通知。",error:"無法設定通知，請再試一次。"},
    ko:{enable:"알림 켜기",blocked:"이 기기에서 알림이 차단되었습니다.",notEnabled:"아직 알림이 활성화되지 않았습니다.",enabled:"이 기기에서 공지를 받을 수 있습니다.",permission:"브라우저 창에서 알림을 허용해 주세요.",unsupported:"이 브라우저는 푸시 알림을 지원하지 않습니다.",needUnblock:"먼저 설정에서 차단 옵션을 해제하세요.",working:"알림 설정 중…",blockedDone:"이 기기에서 알림을 차단했습니다.",error:"알림을 설정할 수 없습니다. 다시 시도해 주세요."},
    es:{enable:"Activar notificaciones",blocked:"Las notificaciones están bloqueadas en este dispositivo.",notEnabled:"Las notificaciones aún no están activadas.",enabled:"Este dispositivo puede recibir anuncios.",permission:"Permite las notificaciones en la ventana del navegador.",unsupported:"Este navegador no admite notificaciones push.",needUnblock:"Primero desmarca la opción de bloqueo en Ajustes.",working:"Configurando las notificaciones…",blockedDone:"Notificaciones bloqueadas en este dispositivo.",error:"No se pudieron configurar las notificaciones. Inténtalo de nuevo."},
    it:{enable:"Attiva le notifiche",blocked:"Le notifiche sono bloccate su questo dispositivo.",notEnabled:"Le notifiche non sono ancora attive.",enabled:"Questo dispositivo può ricevere gli annunci.",permission:"Consenti le notifiche nella finestra del browser.",unsupported:"Questo browser non supporta le notifiche push.",needUnblock:"Prima deseleziona l’opzione di blocco nelle Impostazioni.",working:"Configurazione delle notifiche…",blockedDone:"Notifiche bloccate su questo dispositivo.",error:"Impossibile configurare le notifiche. Riprova."},
    ne:{enable:"सूचनाहरू खोल्नुहोस्",blocked:"यस उपकरणमा सूचनाहरू रोकिएका छन्।",notEnabled:"सूचनाहरू अझै सक्रिय छैनन्।",enabled:"यस उपकरणले घोषणाहरू प्राप्त गर्न सक्छ।",permission:"ब्राउजरको सञ्झ्यालमा सूचनाहरू अनुमति दिनुहोस्।",unsupported:"यो ब्राउजरले पुश सूचनाहरू समर्थन गर्दैन।",needUnblock:"पहिले सेटिङमा रोक्ने विकल्प हटाउनुहोस्।",working:"सूचनाहरू सेटअप हुँदैछ…",blockedDone:"यस उपकरणमा सूचनाहरू रोकियो।",error:"सूचनाहरू सेटअप गर्न सकिएन। फेरि प्रयास गर्नुहोस्।"},
    my:{enable:"အသိပေးချက်များ ဖွင့်ရန်",blocked:"ဤစက်တွင် အသိပေးချက်များကို ပိတ်ထားသည်။",notEnabled:"အသိပေးချက်များကို မဖွင့်ရသေးပါ။",enabled:"ဤစက်သည် ကြေညာချက်များကို လက်ခံနိုင်သည်။",permission:"ဘရောက်ဇာပေါ်လာသော ဝင်းဒိုးတွင် ခွင့်ပြုပါ။",unsupported:"ဤဘရောက်ဇာသည် push အသိပေးချက်များကို မပံ့ပိုးပါ။",needUnblock:"ဆက်တင်တွင် ပိတ်ဆို့မှုကို အရင်ဖြုတ်ပါ။",working:"အသိပေးချက်များကို ပြင်ဆင်နေသည်…",blockedDone:"ဤစက်တွင် အသိပေးချက်များကို ပိတ်ထားသည်။",error:"အသိပေးချက်များကို ပြင်ဆင်၍မရပါ။ ထပ်ကြိုးစားပါ။"},
    be:{enable:"Уключыць апавяшчэнні",blocked:"На гэтай прыладзе апавяшчэнні заблакаваныя.",notEnabled:"Апавяшчэнні яшчэ не ўключаныя.",enabled:"Гэта прылада можа атрымліваць аб’явы.",permission:"Дазволь апавяшчэнні ва ўсплывальным акне браўзера.",unsupported:"Гэты браўзер не падтрымлівае push-апавяшчэнні.",needUnblock:"Спачатку знімі блакіроўку ў наладах.",working:"Наладжванне апавяшчэнняў…",blockedDone:"Апавяшчэнні заблакаваныя на гэтай прыладзе.",error:"Не ўдалося наладзіць апавяшчэнні. Паспрабуй яшчэ раз."}
  };
  const $ = id => document.getElementById(id);
  const lang = () => document.documentElement.lang || "fr";
  const t = key => (copy[lang()] || copy.fr)[key] || copy.fr[key];
  const blocked = () => localStorage.getItem(BLOCK_KEY) === "true";
  const status = message => { const el=$("settings-notifications-status"); if(el) el.textContent=message; };
  const supported = () => "serviceWorker" in navigator && "PushManager" in window && "Notification" in window && /^https?:$/.test(location.protocol);
  async function invoke(action,payload={}) {
    if(!window.collectiveSync?.invokePush) throw new Error("Supabase client unavailable");
    return await window.collectiveSync.invokePush(action,payload);
  }
  function decodeKey(value) {
    const padding = "=".repeat((4 - value.length % 4) % 4);
    const raw = atob((value + padding).replace(/-/g,"+").replace(/_/g,"/"));
    return Uint8Array.from(raw, c => c.charCodeAt(0));
  }
  async function registration() {
    await navigator.serviceWorker.register("./service-worker.js");
    return await navigator.serviceWorker.ready;
  }
  async function disablePush() {
    try {
      if (!supported()) return;
      const reg=await registration(), sub=await reg.pushManager.getSubscription();
      if(sub) {
        const endpoint=sub.endpoint;
        try { await invoke("unsubscribe",{endpoint}); } catch(error) { console.warn("[Push] Server unsubscribe failed",error); }
        await sub.unsubscribe();
      }
      status(t("blockedDone"));
    } catch(error) {
      console.warn("[Push] Could not block notifications",error);
      status(t("error"));
    }
  }
  async function enablePush() {
    if(blocked()){status(t("needUnblock"));return;}
    if(!supported()){status(t("unsupported"));return;}
    status(t("working"));
    try {
      const permission=await Notification.requestPermission();
      if(permission!=="granted"){status(t("permission"));return;}
      const reg=await registration();
      let sub=await reg.pushManager.getSubscription();
      if(!sub) {
        const config=await invoke("config");
        if(!config?.publicKey) throw new Error("VAPID public key unavailable");
        sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:decodeKey(config.publicKey)});
      }
      const json=sub.toJSON();
      await invoke("subscribe",{subscription:{endpoint:json.endpoint,keys:json.keys}});
      status(t("enabled"));
    } catch(error) {
      console.error("[Push] Setup failed",error);
      status(t("error"));
    }
  }
  function init() {
    const toggle=$("settings-block-notifications"),button=$("settings-enable-notifications");
    if(!toggle||!button)return;
    button.textContent=t("enable");
    if(blocked()) status(t("blocked"));
    else if(!supported()){button.disabled=true;status(t("unsupported"));}
    else if(Notification.permission==="granted"){
      status(t("notEnabled"));
      registration().then(reg=>reg.pushManager.getSubscription()).then(sub=>{if(sub&&!blocked())status(t("enabled"));}).catch(()=>{});
    } else status(t("notEnabled"));
    toggle.addEventListener("change",event=>{
      try{localStorage.setItem(BLOCK_KEY,event.target.checked?"true":"false");}catch(_){}
      if(event.target.checked) disablePush();
      else status(t("notEnabled"));
    });
    button.addEventListener("click",enablePush);
    window.addEventListener("languagechange",()=>{button.textContent=t("enable");});
    new MutationObserver(()=>{button.textContent=t("enable");}).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();
