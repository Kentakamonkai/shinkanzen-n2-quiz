"use strict";
(() => {
  const copy = {
    fr:{preferencesTitle:"Préférences",preferencesLead:"Personnalise ton espace de révision.",shareTitle:"Partager l’application",shareLead:"Fais découvrir ton espace de révision à tes amis.",shareAction:"Partager l’application",copyAction:"Copier le lien",copied:"Lien copié ! Tu peux maintenant le partager.",copyError:"Impossible de copier automatiquement le lien.",shareError:"Le partage n’a pas pu être ouvert. Tu peux copier le lien à la place.",shareText:"Je révise le japonais avec cette application de préparation au JLPT. Viens découvrir !"},
    en:{preferencesTitle:"Preferences",preferencesLead:"Make your study space your own.",shareTitle:"Share the app",shareLead:"Let your friends discover this Japanese study space.",shareAction:"Share the app",copyAction:"Copy link",copied:"Link copied! You can now share it.",copyError:"The link could not be copied automatically.",shareError:"Sharing could not be opened. You can copy the link instead.",shareText:"I'm using this app to study Japanese and prepare for the JLPT. Check it out!"},
    vi:{preferencesTitle:"Tùy chọn",preferencesLead:"Cá nhân hóa không gian ôn tập của bạn.",shareTitle:"Chia sẻ ứng dụng",shareLead:"Giới thiệu không gian học tiếng Nhật này với bạn bè.",shareAction:"Chia sẻ ứng dụng",copyAction:"Sao chép liên kết",copied:"Đã sao chép liên kết! Bạn có thể chia sẻ ngay.",copyError:"Không thể tự động sao chép liên kết.",shareError:"Không thể mở chức năng chia sẻ. Bạn có thể sao chép liên kết.",shareText:"Mình đang dùng ứng dụng này để học tiếng Nhật và ôn thi JLPT. Cùng khám phá nhé!"},
    "zh-CN":{preferencesTitle:"偏好设置",preferencesLead:"自定义你的复习空间。",shareTitle:"分享应用",shareLead:"把这个日语学习空间分享给朋友。",shareAction:"分享应用",copyAction:"复制链接",copied:"链接已复制！现在可以分享了。",copyError:"无法自动复制链接。",shareError:"无法打开分享功能。你可以改为复制链接。",shareText:"我正在用这个应用学习日语、备考 JLPT，快来看看吧！"},
    "zh-TW":{preferencesTitle:"偏好設定",preferencesLead:"自訂你的複習空間。",shareTitle:"分享應用程式",shareLead:"把這個日語學習空間分享給朋友。",shareAction:"分享應用程式",copyAction:"複製連結",copied:"連結已複製！現在可以分享了。",copyError:"無法自動複製連結。",shareError:"無法開啟分享功能。你可以改為複製連結。",shareText:"我正在用這個應用程式學日語、準備 JLPT，快來看看吧！"},
    ko:{preferencesTitle:"환경 설정",preferencesLead:"나만의 학습 공간을 꾸며 보세요.",shareTitle:"앱 공유하기",shareLead:"일본어 학습 공간을 친구들에게 소개해 보세요.",shareAction:"앱 공유하기",copyAction:"링크 복사",copied:"링크가 복사되었습니다! 이제 공유할 수 있어요.",copyError:"링크를 자동으로 복사할 수 없습니다.",shareError:"공유 창을 열 수 없습니다. 링크를 복사해 주세요.",shareText:"이 앱으로 일본어를 공부하고 JLPT를 준비하고 있어요. 한번 확인해 보세요!"},
    es:{preferencesTitle:"Preferencias",preferencesLead:"Personaliza tu espacio de estudio.",shareTitle:"Compartir la aplicación",shareLead:"Comparte este espacio de estudio de japonés con tus amigos.",shareAction:"Compartir la aplicación",copyAction:"Copiar enlace",copied:"¡Enlace copiado! Ya puedes compartirlo.",copyError:"No se pudo copiar el enlace automáticamente.",shareError:"No se pudo abrir el menú para compartir. Puedes copiar el enlace.",shareText:"Estoy usando esta aplicación para estudiar japonés y preparar el JLPT. ¡Échale un vistazo!"},
    it:{preferencesTitle:"Preferenze",preferencesLead:"Personalizza il tuo spazio di studio.",shareTitle:"Condividi l'app",shareLead:"Fai conoscere ai tuoi amici questo spazio per studiare il giapponese.",shareAction:"Condividi l'app",copyAction:"Copia il link",copied:"Link copiato! Ora puoi condividerlo.",copyError:"Impossibile copiare automaticamente il link.",shareError:"Impossibile aprire la condivisione. Puoi copiare il link.",shareText:"Uso questa app per studiare giapponese e prepararmi al JLPT. Dagli un'occhiata!"},
    ne:{preferencesTitle:"प्राथमिकताहरू",preferencesLead:"आफ्नो अध्ययन स्थान अनुकूल बनाउनुहोस्।",shareTitle:"एप साझा गर्नुहोस्",shareLead:"यो जापानी भाषा अध्ययन स्थान आफ्ना साथीहरूलाई देखाउनुहोस्।",shareAction:"एप साझा गर्नुहोस्",copyAction:"लिङ्क प्रतिलिपि गर्नुहोस्",copied:"लिङ्क प्रतिलिपि भयो! अब साझा गर्न सक्नुहुन्छ।",copyError:"लिङ्क स्वतः प्रतिलिपि गर्न सकिएन।",shareError:"साझा गर्ने सुविधा खोल्न सकिएन। लिङ्क प्रतिलिपि गर्न सक्नुहुन्छ।",shareText:"म यो एपबाट जापानी भाषा पढ्दै र JLPT को तयारी गर्दैछु। हेर्नुहोस्!"},
    my:{preferencesTitle:"နှစ်သက်ရာ ဆက်တင်များ",preferencesLead:"သင့်လေ့လာရေးနေရာကို စိတ်ကြိုက်ပြင်ဆင်ပါ။",shareTitle:"အက်ပ်ကို မျှဝေရန်",shareLead:"ဤဂျပန်စာလေ့လာရေးနေရာကို သူငယ်ချင်းများအား မိတ်ဆက်ပါ။",shareAction:"အက်ပ်ကို မျှဝေရန်",copyAction:"လင့်ခ်ကူးယူရန်",copied:"လင့်ခ်ကို ကူးယူပြီးပါပြီ။ ယခု မျှဝေနိုင်ပါပြီ။",copyError:"လင့်ခ်ကို အလိုအလျောက် ကူးယူ၍မရပါ။",shareError:"မျှဝေမှုကို ဖွင့်၍မရပါ။ လင့်ခ်ကို ကူးယူနိုင်ပါသည်။",shareText:"ဤအက်ပ်ဖြင့် ဂျပန်စာလေ့လာပြီး JLPT အတွက် ပြင်ဆင်နေပါတယ်။ လာကြည့်ပါ!"},
    be:{preferencesTitle:"Налады",preferencesLead:"Наладзь сваю прастору для вучобы.",shareTitle:"Падзяліцца праграмай",shareLead:"Пакажы сябрам гэтую прастору для вывучэння японскай мовы.",shareAction:"Падзяліцца праграмай",copyAction:"Скапіяваць спасылку",copied:"Спасылка скапіявана! Цяпер ёю можна падзяліцца.",copyError:"Не ўдалося аўтаматычна скапіяваць спасылку.",shareError:"Не ўдалося адкрыць меню абагульвання. Можна скапіяваць спасылку.",shareText:"Я вывучаю японскую мову і рыхтуюся да JLPT з дапамогай гэтай праграмы. Зазірні!"},
  };
  const language=()=>window.getAppLanguage?.()||document.getElementById("settings-language-select")?.value||"fr";
  const t=key=>(copy[language()]||copy.en)[key]||copy.en[key];
  const url=()=>window.location.origin+window.location.pathname;
  function refresh(){document.querySelectorAll("[data-settings-share]").forEach(el=>{const value=t(el.dataset.settingsShare);if(value)el.textContent=value;});}
  async function copyLink(){
    try{
      if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(url());
      else{const field=document.createElement("textarea");field.value=url();field.setAttribute("readonly","");field.style.position="fixed";field.style.opacity="0";document.body.appendChild(field);field.select();const ok=document.execCommand("copy");field.remove();if(!ok)throw new Error("copy failed");}
      const status=document.getElementById("settings-share-status");if(status)status.textContent=t("copied");
    }catch(error){const status=document.getElementById("settings-share-status");if(status)status.textContent=t("copyError");}
  }
  document.getElementById("settings-copy-link")?.addEventListener("click",copyLink);
  document.getElementById("settings-share-native")?.addEventListener("click",async()=>{
    if(!navigator.share){await copyLink();return;}
    try{await navigator.share({title:"赤門会 · 日本語 N2",text:t("shareText"),url:url()});}
    catch(error){if(error?.name!=="AbortError"){const status=document.getElementById("settings-share-status");if(status)status.textContent=t("shareError");}}
  });
  document.getElementById("settings-language-select")?.addEventListener("change",refresh);
  document.addEventListener("click",event=>{if(event.target.closest("#settings-open"))refresh();});
  refresh();
})();
