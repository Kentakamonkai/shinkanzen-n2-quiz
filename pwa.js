(() => {
  "use strict";
  const button = document.getElementById("pwa-install-btn");
  const help = document.getElementById("pwa-install-help");
  if (!button || !help) return;
  let installPrompt = null;
  const copy = {
    fr:{button:"Accès direct",title:"Ajouter aux favoris et installer",install:"Installer l’application",done:"L’application est installée. Tu devrais maintenant la retrouver dans le tiroir ou la liste de tes applications. Tu pourras la lancer directement depuis cet endroit, ou depuis son icône sur l’écran d’accueil.",android:"Pour créer un accès direct : ouvre le menu ⋮ de ton navigateur puis choisis « Installer l’application » ou « Ajouter à l’écran d’accueil ». Pour les favoris, utilise l’étoile du menu.",ios:"Pour créer un accès direct : touche Partager, puis « Sur l’écran d’accueil ». Pour les favoris, utilise « Ajouter aux signets ». ",other:"Utilise le menu de ton navigateur pour ajouter cette page aux favoris ou à l’écran d’accueil."},
    en:{button:"Quick access",title:"Bookmark and install",install:"Install app",done:"The app has been installed. You should now find it in your app list and be able to open it from there or from your home screen.",android:"For a shortcut, open your browser’s ⋮ menu and choose “Install app” or “Add to Home screen”. Use the star in the menu to bookmark it.",ios:"For a shortcut, tap Share, then “Add to Home Screen”. Choose “Add Bookmark” to save it in favorites.",other:"Use your browser menu to bookmark this page or add it to your home screen."},
    vi:{button:"Truy cập nhanh",title:"Lưu dấu trang và cài đặt",install:"Cài đặt ứng dụng",done:"Ứng dụng đã được cài đặt. Bạn sẽ thấy ứng dụng trong danh sách ứng dụng và có thể mở từ đó hoặc từ màn hình chính.",android:"Để tạo lối tắt, mở menu ⋮ của trình duyệt và chọn “Cài đặt ứng dụng” hoặc “Thêm vào màn hình chính”. Nhấn biểu tượng ngôi sao để lưu dấu trang.",ios:"Để tạo lối tắt, nhấn Chia sẻ rồi chọn “Thêm vào màn hình chính”. Chọn “Thêm dấu trang” để lưu mục yêu thích.",other:"Mở menu trình duyệt để lưu dấu trang hoặc thêm trang vào màn hình chính."},
    "zh-CN":{button:"快捷访问",title:"收藏并安装",install:"安装应用",done:"应用已成功安装。现在你应该可以在应用列表中找到它，也可以从主屏幕打开。",android:"创建快捷方式：打开浏览器 ⋮ 菜单，选择“安装应用”或“添加到主屏幕”。点击菜单中的星标可收藏网页。",ios:"创建快捷方式：点击“分享”，然后选择“添加到主屏幕”。选择“添加书签”可收藏网页。",other:"使用浏览器菜单收藏此网页或将其添加到主屏幕。"},
    "zh-TW":{button:"快速存取",title:"加入書籤並安裝",install:"安裝應用程式",done:"應用程式已成功安裝。現在你應該可以在應用程式列表中找到它，也可以從主畫面開啟。",android:"建立捷徑：開啟瀏覽器 ⋮ 選單，選擇「安裝應用程式」或「新增至主畫面」。點選選單中的星號即可加入書籤。",ios:"建立捷徑：點選「分享」，再選擇「加入主畫面」。選擇「加入書籤」即可收藏網頁。",other:"使用瀏覽器選單將此頁加入書籤或主畫面。"},
    ko:{button:"바로가기",title:"즐겨찾기 및 설치",install:"앱 설치",done:"앱이 설치되었습니다. 이제 앱 목록에서 찾을 수 있으며, 홈 화면에서도 열 수 있습니다.",android:"바로가기를 만들려면 브라우저 ⋮ 메뉴에서 '앱 설치' 또는 '홈 화면에 추가'를 선택하세요. 별표를 눌러 즐겨찾기에 저장할 수 있습니다.",ios:"바로가기를 만들려면 공유 버튼을 누른 뒤 '홈 화면에 추가'를 선택하세요. '책갈피 추가'로 즐겨찾기에 저장할 수 있습니다.",other:"브라우저 메뉴에서 즐겨찾기에 추가하거나 홈 화면에 추가하세요."},
    es:{button:"Acceso directo",title:"Guardar e instalar",install:"Instalar aplicación",done:"La aplicación se ha instalado correctamente. Ahora deberías encontrarla en tu lista de aplicaciones y podrás abrirla desde allí o desde la pantalla de inicio.",android:"Para crear un acceso directo, abre el menú ⋮ del navegador y elige «Instalar aplicación» o «Añadir a pantalla de inicio». Usa la estrella para guardar el favorito.",ios:"Para crear un acceso directo, pulsa Compartir y luego «Añadir a pantalla de inicio». Usa «Añadir marcador» para guardarlo en favoritos.",other:"Usa el menú del navegador para guardar esta página en favoritos o en la pantalla de inicio."},
    it:{button:"Accesso rapido",title:"Salva e installa",install:"Installa app",done:"L'app è stata installata correttamente. Ora dovresti trovarla nell'elenco delle app e potrai aprirla da lì o dalla schermata Home.",android:"Per creare un collegamento, apri il menu ⋮ del browser e scegli «Installa app» o «Aggiungi a schermata Home». Usa la stella per salvarla nei preferiti.",ios:"Per creare un collegamento, tocca Condividi e poi «Aggiungi a Home». Usa «Aggiungi segnalibro» per salvarla nei preferiti.",other:"Usa il menu del browser per aggiungere questa pagina ai preferiti o alla schermata Home."},
    ne:{button:"छिटो पहुँच",title:"बुकमार्क र स्थापना",install:"एप स्थापना गर्नुहोस्",done:"एप सफलतापूर्वक स्थापना भयो। अब एप सूचीमा फेला पार्न र त्यहाँबाट वा गृह स्क्रिनबाट खोल्न सक्नुहुन्छ।",android:"सर्टकट बनाउन ब्राउजरको ⋮ मेनु खोल्नुहोस् र 'Install app' वा 'Add to Home screen' छान्नुहोस्। बुकमार्कका लागि तारा चिन्ह प्रयोग गर्नुहोस्।",ios:"सर्टकट बनाउन Share थिच्नुहोस् र 'Add to Home Screen' छान्नुहोस्। मनपर्नेमा राख्न 'Add Bookmark' छान्नुहोस्।",other:"ब्राउजर मेनुबाट यो पृष्ठ बुकमार्क गर्नुहोस् वा गृह स्क्रिनमा थप्नुहोस्।"},
    my:{button:"အမြန်ဝင်ရန်",title:"မှတ်သားပြီး ထည့်သွင်းရန်",install:"အက်ပ် ထည့်သွင်းရန်",done:"အက်ပ်ကို အောင်မြင်စွာ ထည့်သွင်းပြီးပါပြီ။ ယခု အက်ပ်စာရင်းတွင် ရှာတွေ့နိုင်ပြီး ထိုနေရာမှ သို့မဟုတ် ပင်မမျက်နှာပြင်မှ ဖွင့်နိုင်ပါသည်။",android:"Shortcut ပြုလုပ်ရန် browser ၏ ⋮ menu ကိုဖွင့်ပြီး “Install app” သို့မဟုတ် “Add to Home screen” ကိုရွေးပါ။ ကြယ်ပွင့်ကိုနှိပ်၍ bookmark လုပ်နိုင်သည်။",ios:"Shortcut ပြုလုပ်ရန် Share ကိုနှိပ်ပြီး “Add to Home Screen” ကိုရွေးပါ။ “Add Bookmark” ဖြင့် မှတ်သားနိုင်သည်။",other:"Browser menu မှ ဤစာမျက်နှာကို bookmark လုပ်ပါ သို့မဟုတ် home screen သို့ထည့်ပါ။"},
    be:{button:"Хуткі доступ",title:"Дадаць у закладкі і ўсталяваць",install:"Усталяваць праграму",done:"Праграма паспяхова ўсталявана. Цяпер вы павінны знайсці яе ў спісе праграм і адкрыць адтуль або з галоўнага экрана.",android:"Каб стварыць ярлык, адкрыйце меню ⋮ браўзера і выберыце «Усталяваць праграму» або «Дадаць на галоўны экран». Націсніце зорку, каб дадаць у закладкі.",ios:"Каб стварыць ярлык, націсніце «Падзяліцца», затым «На экран Дадому». Выберыце «Дадаць закладку», каб захаваць у абранае.",other:"Выкарыстайце меню браўзера, каб дадаць старонку ў закладкі або на галоўны экран."}
  };

  const noticeCopy = {
    fr:{kicker:"ACCÈS RAPIDE",title:"Un accès plus simple à tes révisions",body:"Ajoute le site à l’écran d’accueil de ton téléphone pour l’ouvrir comme une application. Tes progrès restent enregistrés : installer le raccourci ne les efface pas.",action:"Comment faire ?",modalTitle:"Ajouter le site à ton téléphone",saved:"Tes données restent enregistrées sur ce navigateur et cet appareil. Le raccourci ouvre le même espace de révision ; il ne crée pas une nouvelle progression.",install:"Ajouter / installer",close:"Fermer"},
    en:{kicker:"QUICK ACCESS",title:"A quicker way to reach your study app",body:"Add this site to your phone’s home screen and open it like an app. Your progress stays saved: adding the shortcut will not erase it.",action:"How do I do that?",modalTitle:"Add the site to your phone",saved:"Your data stays saved in this browser on this device. The shortcut opens the same study space; it does not create a separate progress record.",install:"Add / install",close:"Close"},
    vi:{kicker:"TRUY CẬP NHANH",title:"Truy cập ứng dụng học tập nhanh hơn",body:"Thêm trang web vào màn hình chính để mở như một ứng dụng. Tiến độ học tập vẫn được lưu; việc tạo lối tắt không xóa dữ liệu.",action:"Cách thực hiện",modalTitle:"Thêm trang web vào điện thoại",saved:"Dữ liệu vẫn được lưu trong trình duyệt trên thiết bị này. Lối tắt mở cùng một không gian học tập, không tạo tiến độ mới.",install:"Thêm / cài đặt",close:"Đóng"},
    "zh-CN":{kicker:"快捷访问",title:"更方便地打开学习应用",body:"将本网站添加到手机主屏幕，就能像应用一样打开。学习进度会继续保存；创建快捷方式不会删除数据。",action:"查看添加方法",modalTitle:"将网站添加到手机",saved:"学习数据仍保存在此设备的浏览器中。快捷方式打开的是同一个学习空间，不会创建另一份学习进度。",install:"添加 / 安装",close:"关闭"},
    "zh-TW":{kicker:"快速存取",title:"更方便地開啟學習應用程式",body:"將本網站加入手機主畫面，就能像應用程式一樣開啟。學習進度會繼續保存；建立捷徑不會刪除資料。",action:"查看加入方式",modalTitle:"將網站加入手機",saved:"學習資料仍保存在此裝置的瀏覽器中。捷徑會開啟同一個學習空間，不會建立另一份學習進度。",install:"加入 / 安裝",close:"關閉"},
    ko:{kicker:"빠른 실행",title:"학습 앱을 더 빠르게 열어 보세요",body:"이 사이트를 휴대전화 홈 화면에 추가하면 앱처럼 열 수 있어요. 바로가기를 추가해도 학습 기록은 삭제되지 않고 그대로 저장됩니다.",action:"추가 방법 보기",modalTitle:"휴대전화에 사이트 추가하기",saved:"학습 데이터는 이 기기의 브라우저에 계속 저장됩니다. 바로가기는 같은 학습 공간을 열며 새로운 기록을 만들지 않습니다.",install:"추가 / 설치",close:"닫기"},
    es:{kicker:"ACCESO RÁPIDO",title:"Accede a tus repasos más fácilmente",body:"Añade este sitio a la pantalla de inicio de tu móvil para abrirlo como una aplicación. Tu progreso seguirá guardado: crear el acceso directo no borra tus datos.",action:"¿Cómo se hace?",modalTitle:"Añadir el sitio a tu móvil",saved:"Tus datos siguen guardados en el navegador de este dispositivo. El acceso directo abre el mismo espacio de estudio; no crea un progreso nuevo.",install:"Añadir / instalar",close:"Cerrar"},
    it:{kicker:"ACCESSO RAPIDO",title:"Accedi più facilmente alle tue sessioni",body:"Aggiungi questo sito alla schermata Home del telefono per aprirlo come un'app. I tuoi progressi restano salvati: creare il collegamento non cancella i dati.",action:"Come si fa?",modalTitle:"Aggiungere il sito al telefono",saved:"I dati restano salvati nel browser di questo dispositivo. Il collegamento apre lo stesso spazio di studio e non crea un nuovo percorso.",install:"Aggiungi / installa",close:"Chiudi"},
    ne:{kicker:"छिटो पहुँच",title:"अध्ययन एप अझ सजिलै खोल्नुहोस्",body:"यो वेबसाइटलाई फोनको होम स्क्रिनमा थप्नुहोस् र एपजस्तै खोल्नुहोस्। तपाईंको प्रगति सुरक्षित रहन्छ; सर्टकट थप्दा डाटा मेटिँदैन।",action:"कसरी थप्ने?",modalTitle:"फोनमा वेबसाइट थप्नुहोस्",saved:"तपाईंको डाटा यही उपकरणको ब्राउजरमा सुरक्षित रहन्छ। सर्टकटले उही अध्ययन स्थान खोल्छ, नयाँ प्रगति बनाउँदैन।",install:"थप्नुहोस् / स्थापना गर्नुहोस्",close:"बन्द गर्नुहोस्"},
    my:{kicker:"အမြန်ဝင်ရန်",title:"လေ့လာရေးအက်ပ်ကို ပိုမိုလွယ်ကူစွာ ဖွင့်ပါ",body:"ဤဝဘ်ဆိုက်ကို ဖုန်း၏ ပင်မမျက်နှာပြင်တွင် ထည့်ပြီး အက်ပ်ကဲ့သို့ ဖွင့်နိုင်ပါသည်။ သင်၏တိုးတက်မှုကို ဆက်လက်သိမ်းဆည်းထားမည်ဖြစ်ပြီး shortcut ထည့်ခြင်းကြောင့် ဒေတာမပျက်ပါ။",action:"ထည့်သွင်းနည်း",modalTitle:"ဖုန်းတွင် ဝဘ်ဆိုက်ထည့်ရန်",saved:"ဒေတာများသည် ဤစက်၏ browser ထဲတွင် ဆက်လက်သိမ်းဆည်းထားမည်ဖြစ်သည်။ Shortcut သည် တူညီသောလေ့လာရေးနေရာကို ဖွင့်ပေးပြီး မှတ်တမ်းအသစ် မဖန်တီးပါ။",install:"ထည့်ရန် / Install",close:"ပိတ်ရန်"},
    be:{kicker:"ХУТКІ ДОСТУП",title:"Адкрывай вучэбны сайт хутчэй",body:"Дадай сайт на галоўны экран тэлефона, каб адкрываць яго як праграму. Твой прагрэс застанецца захаваным: ярлык не выдаляе даныя.",action:"Як гэта зрабіць?",modalTitle:"Дадаць сайт на тэлефон",saved:"Даныя застаюцца ў браўзеры на гэтай прыладзе. Ярлык адкрывае тую ж вучэбную прастору і не стварае асобны прагрэс.",install:"Дадаць / усталяваць",close:"Закрыць"}
  };
  const noticeText = () => noticeCopy[language()] || noticeCopy.fr;
  function buildInstallNotice() {
    if (document.getElementById("pwa-install-notice")) return;
    const header = document.querySelector(".topbar");
    if (!header) return;
    const card = document.createElement("section");
    card.id = "pwa-install-notice";
    card.className = "pwa-install-notice";
    card.innerHTML = '<span class="pwa-notice-icon" aria-hidden="true">↗</span><div class="pwa-notice-copy"><strong id="pwa-notice-title"></strong><p id="pwa-notice-body"></p></div><button id="pwa-notice-open" type="button"></button><button id="pwa-notice-dismiss" type="button" >×</button>';
    header.insertAdjacentElement("afterend", card);
    const modal = document.createElement("div");
    modal.id = "pwa-notice-modal";
    modal.className = "pwa-notice-modal";
    modal.hidden = true;
    modal.innerHTML = '<section class="pwa-notice-dialog" role="dialog" aria-modal="true" aria-labelledby="pwa-notice-modal-title"><button id="pwa-notice-close" class="pwa-notice-close" type="button" >×</button><p class="pwa-notice-kicker" id="pwa-notice-kicker"></p><h2 id="pwa-notice-modal-title"></h2><p id="pwa-notice-guide"></p><p id="pwa-notice-saved" class="pwa-notice-saved"></p><button id="pwa-notice-install" class="primary-btn" type="button"></button></section>';
    document.body.appendChild(modal);
    const close = () => { modal.hidden = true; };
    const open = () => {
      const c = noticeText(), ua = navigator.userAgent;
      document.getElementById("pwa-notice-modal-title").textContent = c.modalTitle;
      document.getElementById("pwa-notice-kicker").textContent = c.kicker;
      document.getElementById("pwa-notice-close").setAttribute("aria-label", c.close);
      document.getElementById("pwa-notice-guide").textContent = /iPhone|iPad|iPod/i.test(ua) ? text().ios : /Android/i.test(ua) ? text().android : text().other;
      document.getElementById("pwa-notice-saved").textContent = c.saved;
      document.getElementById("pwa-notice-install").textContent = c.install;
      modal.hidden = false;
      document.getElementById("pwa-notice-close").focus();
    };
    document.getElementById("pwa-notice-open").addEventListener("click", open);
    document.getElementById("pwa-notice-dismiss").addEventListener("click", () => { card.hidden = true; sessionStorage.setItem("pwa-install-notice-dismissed", "1"); });
    document.getElementById("pwa-notice-close").addEventListener("click", close);
    modal.addEventListener("click", event => { if (event.target === modal) close(); });
    document.getElementById("pwa-notice-install").addEventListener("click", () => { close(); button.click(); });
    const refreshNotice = () => {
      const c = noticeText();
      document.getElementById("pwa-notice-title").textContent = c.title;
      document.getElementById("pwa-notice-kicker").textContent = c.kicker;
      document.getElementById("pwa-notice-body").textContent = c.body;
      document.getElementById("pwa-notice-open").textContent = c.action;
      document.getElementById("pwa-notice-dismiss").setAttribute("aria-label", c.close);
      document.getElementById("pwa-notice-close").setAttribute("aria-label", c.close);
      if (isStandalone()) card.hidden = true;
    };
    refreshNotice();
    window.addEventListener("languagechange", refreshNotice);
    new MutationObserver(refreshNotice).observe(document.documentElement, {attributes:true, attributeFilter:["lang"]});
    if (sessionStorage.getItem("pwa-install-notice-dismissed") === "1" || isStandalone()) card.hidden = true;
    window.addEventListener("appinstalled", () => { card.hidden = true; });
  }

  const language = () => document.documentElement.lang || "fr";
  const text = () => copy[language()] || copy.fr;
  const show = (message, modal = false) => {
    help.replaceChildren();
    const paragraph = document.createElement("p");
    paragraph.textContent = message;
    help.appendChild(paragraph);
    help.classList.toggle("is-modal", modal);
    help.setAttribute("role", modal ? "dialog" : "status");
    if (modal) {
      help.setAttribute("aria-modal", "true");
      const close = document.createElement("button");
      close.type = "button";
      close.className = "pwa-install-close";
      close.textContent = noticeText().close;
      close.addEventListener("click", () => { help.hidden = true; help.classList.remove("is-modal"); help.removeAttribute("aria-modal"); });
      help.appendChild(close);
    } else {
      help.removeAttribute("aria-modal");
    }
    help.hidden = false;
  };
  const isStandalone = () => window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  const refresh = () => {
    const c = text();
    button.querySelector(".pwa-install-label").textContent = c.button;
    button.title = c.title;
    button.setAttribute("aria-label", c.title);
  };
  refresh();
  buildInstallNotice();
  window.addEventListener("languagechange", refresh);
  new MutationObserver(refresh).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  window.addEventListener("beforeinstallprompt", event => { event.preventDefault(); installPrompt = event; });
  window.addEventListener("appinstalled", () => { installPrompt = null; show(text().done, true); });
  button.addEventListener("click", async () => {
    const c = text();
    if (isStandalone()) { show(c.done, true); return; }
    if (installPrompt) {
      installPrompt.prompt();
      const choice = await installPrompt.userChoice;
      installPrompt = null;
      if (choice && choice.outcome === "accepted") show(c.done, true);
      else show(/iPhone|iPad|iPod/i.test(navigator.userAgent) ? c.ios : /Android/i.test(navigator.userAgent) ? c.android : c.other);
      return;
    }
    show(/iPhone|iPad|iPod/i.test(navigator.userAgent) ? c.ios : /Android/i.test(navigator.userAgent) ? c.android : c.other);
  });
  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener("load", () => navigator.serviceWorker.register("./service-worker.js").catch(error => { window.errorMonitor?.capture("pwa_update_error", error?.name || "ServiceWorkerRegistrationError", { resource: "service-worker.js" }); console.warn("[PWA] Service worker registration failed", error); }));
  }
})();