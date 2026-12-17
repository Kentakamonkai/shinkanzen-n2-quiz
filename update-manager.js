(() => {
  "use strict";
  const CHECK_INTERVAL_MS=60000;
  const VERSION_URL=new URL("./index.html",location.href);
  const LANGS=["fr","en","vi","zh-CN","zh-TW","ko","es","it","ne","my","be"];
  const COPY={
    fr:{label:"Mise à jour disponible",title:"Une mise à jour est disponible",body:"Une mise à jour de confort et de fiabilité a été effectuée. Recharge la page pour en profiter.",now:"Recharger maintenant",later:"Recharger plus tard",close:"Fermer"},
    en:{label:"Update available",title:"An update is available",body:"A comfort and reliability update has been made. Reload the page to benefit from it.",now:"Reload now",later:"Reload later",close:"Close"},
    vi:{label:"Có bản cập nhật",title:"Đã có bản cập nhật",body:"Một bản cập nhật về tiện ích và độ ổn định đã được thực hiện. Hãy tải lại trang để sử dụng.",now:"Tải lại ngay",later:"Để sau",close:"Đóng"},
    "zh-CN":{label:"有可用更新",title:"有可用更新",body:"网站已进行体验与稳定性更新。请重新加载页面以使用新版本。",now:"立即重新加载",later:"稍后",close:"关闭"},
    "zh-TW":{label:"有可用更新",title:"有可用更新",body:"網站已進行使用體驗與穩定性更新。請重新載入頁面以使用新版本。",now:"立即重新載入",later:"稍後",close:"關閉"},
    ko:{label:"업데이트 사용 가능",title:"새 업데이트가 있습니다",body:"편의성과 안정성을 개선했습니다. 새 버전을 사용하려면 페이지를 새로고침하세요.",now:"지금 새로고침",later:"나중에",close:"닫기"},
    es:{label:"Actualización disponible",title:"Hay una actualización disponible",body:"Se ha realizado una actualización de comodidad y fiabilidad. Recarga la página para disfrutarla.",now:"Recargar ahora",later:"Más tarde",close:"Cerrar"},
    it:{label:"Aggiornamento disponibile",title:"È disponibile un aggiornamento",body:"È stato effettuato un aggiornamento per migliorare comfort e affidabilità. Ricarica la pagina per usufruirne.",now:"Ricarica ora",later:"Più tardi",close:"Chiudi"},
    ne:{label:"अपडेट उपलब्ध छ",title:"नयाँ अपडेट उपलब्ध छ",body:"सुविधा र विश्वसनीयता सुधार गर्ने अपडेट गरिएको छ। नयाँ संस्करण प्रयोग गर्न पृष्ठ पुनः लोड गर्नुहोस्।",now:"अहिले पुनः लोड गर्नुहोस्",later:"पछि",close:"बन्द गर्नुहोस्"},
    my:{label:"အပ်ဒိတ်ရရှိနိုင်ပါပြီ",title:"အပ်ဒိတ်အသစ် ရရှိနိုင်ပါပြီ",body:"အသုံးပြုရလွယ်ကူမှုနှင့် ယုံကြည်စိတ်ချရမှုကို မြှင့်တင်ထားပါသည်။ ဗားရှင်းအသစ်အတွက် စာမျက်နှာကို ပြန်ဖွင့်ပါ။",now:"ယခုပြန်ဖွင့်ရန်",later:"နောက်မှ",close:"ပိတ်ရန်"},
    be:{label:"Даступнае абнаўленне",title:"Даступнае абнаўленне",body:"Выйшла абнаўленне з паляпшэннямі зручнасці і надзейнасці. Перазагрузіце старонку, каб скарыстацца ім.",now:"Перазагрузіць зараз",later:"Пазней",close:"Закрыць"}
  };
  let baseline=null,pending=false,checking=false,icon=null,dialog=null;
  const language=()=>{let value="";try{value=localStorage.getItem("shinkanzenN2Language")||"";}catch(e){}const doc=document.documentElement.lang||"";const lang=value||doc||"fr";return LANGS.includes(lang)?lang:"fr";};
  const copy=()=>COPY[language()]||COPY.fr;
  async function readVersion(){
    const url=new URL(VERSION_URL.href);url.searchParams.set("_update_probe",String(Date.now()));
    const response=await fetch(url.href,{cache:"no-store",credentials:"same-origin",headers:{"Cache-Control":"no-cache"}});
    if(!response.ok)throw new Error("Version check failed: "+response.status);
    const html=await response.text();
    const match=html.match(/<meta\s+name=["']app-version["']\s+content=["']([^"']+)["']/i);
    return match?match[1]:null;
  }
  function ensureIcon(){
    if(icon||!document.body)return;
    icon=document.createElement("button");icon.type="button";icon.id="app-update-indicator";icon.className="app-update-indicator";
    icon.innerHTML='<span aria-hidden="true">↻</span><i aria-hidden="true"></i>';
    icon.addEventListener("click",openDialog);document.body.appendChild(icon);refreshLabels();
  }
  function refreshLabels(){if(icon){icon.setAttribute("aria-label",copy().label);icon.title=copy().label;}}
  function closeDialog(){if(dialog){dialog.remove();dialog=null;}}
  function openDialog(){
    if(dialog||!pending)return;
    const t=copy();dialog=document.createElement("div");dialog.className="app-update-backdrop";dialog.id="app-update-dialog";dialog.setAttribute("role","presentation");
    const panel=document.createElement("section");panel.className="app-update-dialog";panel.setAttribute("role","dialog");panel.setAttribute("aria-modal","true");panel.setAttribute("aria-labelledby","app-update-title");
    const heading=document.createElement("h2");heading.id="app-update-title";heading.textContent=t.title;
    const body=document.createElement("p");body.textContent=t.body;
    const actions=document.createElement("div");actions.className="app-update-actions";
    const now=document.createElement("button");now.type="button";now.className="app-update-now";now.textContent=t.now;now.addEventListener("click",reloadNow);
    const later=document.createElement("button");later.type="button";later.className="app-update-later";later.textContent=t.later;later.addEventListener("click",closeDialog);
    actions.append(now,later);panel.append(heading,body,actions);dialog.appendChild(panel);
    dialog.addEventListener("click",event=>{if(event.target===dialog)closeDialog();});
    document.body.appendChild(dialog);later.focus();
  }
  function reloadNow(){
    if(!pending)return;
    window.dispatchEvent(new CustomEvent("app-update-before-reload"));
    closeDialog();
    location.reload();
  }
  const manualMessages = {
    fr: {title: "Mettre à jour le site", button: "Mettre à jour le site", description: "Recharge la dernière version disponible.", checking: "Vérification des mises à jour…", current: "Le site est à jour.", update: "Mise à jour disponible. Rechargement…", failed: "Vérification impossible. Réessaie lorsque tu es connecté."},
    en: {title: "Update site", button: "Update site", description: "Reload to get the latest available version.", checking: "Checking for updates…", current: "The site is up to date.", update: "Update found. Reloading…", failed: "Could not check. Try again when online."},
    vi: {title: "Cập nhật trang web", button: "Cập nhật trang web", description: "Tải lại để sử dụng phiên bản mới nhất.", checking: "Đang kiểm tra cập nhật…", current: "Trang web đã được cập nhật.", update: "Có bản cập nhật. Đang tải lại…", failed: "Không thể kiểm tra. Hãy thử lại khi có mạng."},
    "zh-CN": {title: "更新网站", button: "更新网站", description: "重新加载以获取最新版本。", checking: "正在检查更新…", current: "网站已是最新版本。", update: "发现更新，正在重新加载…", failed: "无法检查更新，请联网后重试。"},
    "zh-TW": {title: "更新網站", button: "更新網站", description: "重新載入以取得最新版本。", checking: "正在檢查更新…", current: "網站已是最新版本。", update: "發現更新，正在重新載入…", failed: "無法檢查更新，請連線後重試。"},
    ko: {title: "사이트 업데이트", button: "사이트 업데이트", description: "최신 버전을 사용하려면 페이지를 새로고침하세요.", checking: "업데이트 확인 중…", current: "사이트가 최신 버전입니다.", update: "업데이트가 있습니다. 다시 불러옵니다…", failed: "확인할 수 없습니다. 인터넷 연결 후 다시 시도하세요."},
    es: {title: "Actualizar el sitio", button: "Actualizar el sitio", description: "Recarga para obtener la última versión disponible.", checking: "Buscando actualizaciones…", current: "El sitio está actualizado.", update: "Actualización disponible. Recargando…", failed: "No se pudo comprobar. Inténtalo cuando tengas conexión."},
    it: {title: "Aggiorna il sito", button: "Aggiorna il sito", description: "Ricarica per ottenere l'ultima versione disponibile.", checking: "Controllo aggiornamenti…", current: "Il sito è aggiornato.", update: "Aggiornamento disponibile. Ricaricamento…", failed: "Impossibile verificare. Riprova quando sei online."},
    ne: {title: "वेबसाइट अपडेट गर्नुहोस्", button: "वेबसाइट अपडेट गर्नुहोस्", description: "नयाँ संस्करण प्रयोग गर्न पृष्ठ पुनः लोड गर्नुहोस्।", checking: "अपडेट जाँच्दै…", current: "साइट अद्यावधिक छ।", update: "अपडेट उपलब्ध छ। पुनः लोड हुँदैछ…", failed: "जाँच गर्न सकिएन। इन्टरनेट भएपछि फेरि प्रयास गर्नुहोस्।"},
    my: {title: "ဝဘ်ဆိုက်ကို အပ်ဒိတ်လုပ်ရန်", button: "ဝဘ်ဆိုက်ကို အပ်ဒိတ်လုပ်ရန်", description: "နောက်ဆုံးဗားရှင်းရရှိရန် စာမျက်နှာကို ပြန်ဖွင့်ပါ။", checking: "အပ်ဒိတ်စစ်ဆေးနေသည်…", current: "ဆိုက်သည် နောက်ဆုံးဗားရှင်းဖြစ်သည်။", update: "အပ်ဒိတ်ရှိသည်။ ပြန်လည်ဖွင့်နေသည်…", failed: "စစ်ဆေးမရပါ။ အင်တာနက်ရရှိချိန်တွင် ထပ်ကြိုးစားပါ။"},
    be: {title: "Абнавіць сайт", button: "Абнавіць сайт", description: "Перазагрузі старонку, каб атрымаць апошнюю версію.", checking: "Праверка абнаўленняў…", current: "Сайт абноўлены.", update: "Даступнае абнаўленне. Перазагрузка…", failed: "Не ўдалося праверыць. Паспрабуйце зноў пры падключэнні."}
  };


  async function check(){
    if(checking||document.visibilityState==="prerender")return;
    checking=true;
    try{
      const version=await readVersion();
      if(!version)return;
      if(baseline===null){baseline=version;return;}
      if(version!==baseline){pending=true;ensureIcon();refreshLabels();}
    }catch(error){if(navigator.onLine)window.errorMonitor?.capture("pwa_update_error",error?.name||"UpdateCheckError",{resource:"index.html"});}
    finally{checking=false;}
  }

  function updateButtonLabel(){
    const button=document.getElementById("settings-update-btn");
    const copy=manualMessages[language()]||manualMessages.fr;
    const title=document.getElementById("settings-update-title");
    const description=document.getElementById("settings-update-description");
    if(title)title.textContent=copy.title;
    if(description)description.textContent=copy.description;
    if(button&&!button.disabled)button.textContent=copy.button;
  }
  async function manualUpdate(){
    const status=document.getElementById("settings-update-status");
    const button=document.getElementById("settings-update-btn");
    const text=manualMessages[language()]||manualMessages.fr;
    if(status)status.textContent=text.checking;
    if(button)button.disabled=true;
    try{
      const version=await readVersion();
      if(baseline===null)baseline=version;
      if(version&&version!==baseline)pending=true;
      if(pending){
        if(status)status.textContent=text.update;
        window.dispatchEvent(new CustomEvent("app-update-before-reload"));
        location.reload();
      }else if(status)status.textContent=text.current;
    }catch(error){
      if(status)status.textContent=text.failed;
      if(navigator.onLine)window.errorMonitor?.capture("pwa_update_error",error?.name||"ManualUpdateCheckError",{resource:"index.html"});
    }finally{
      if(button)button.disabled=false;
      updateButtonLabel();
    }
  }
  updateButtonLabel();
  const languageObserver=new MutationObserver(()=>{updateButtonLabel();refreshLabels();});
  languageObserver.observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  window.addEventListener("storage",event=>{if(event.key==="shinkanzenN2Language")updateButtonLabel();});
  document.getElementById("settings-update-btn")?.addEventListener("click",manualUpdate);

  window.addEventListener("languagechange",refreshLabels);
  window.addEventListener("storage",event=>{if(event.key==="shinkanzenN2Language")refreshLabels();});
  new MutationObserver(refreshLabels).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")check();});
  check();window.setInterval(check,CHECK_INTERVAL_MS);
})();