(() => {
  "use strict";
  const button = document.getElementById("pwa-install-btn");
  const help = document.getElementById("pwa-install-help");
  if (!button || !help) return;
  let installPrompt = null;
  const copy = {
    fr:{button:"Accès direct",title:"Ajouter aux favoris et installer",install:"Installer l’application",done:"L’application est installée. Tu peux maintenant l’ouvrir depuis l’écran d’accueil ou la liste des applications.",android:"Pour créer un accès direct : ouvre le menu ⋮ de ton navigateur puis choisis « Installer l’application » ou « Ajouter à l’écran d’accueil ». Pour les favoris, utilise l’étoile du menu.",ios:"Pour créer un accès direct : touche Partager, puis « Sur l’écran d’accueil ». Pour les favoris, utilise « Ajouter aux signets ». ",other:"Utilise le menu de ton navigateur pour ajouter cette page aux favoris ou à l’écran d’accueil."},
    en:{button:"Quick access",title:"Bookmark and install",install:"Install app",done:"The app is installed. Open it from your home screen or app list.",android:"For a shortcut, open your browser’s ⋮ menu and choose “Install app” or “Add to Home screen”. Use the star in the menu to bookmark it.",ios:"For a shortcut, tap Share, then “Add to Home Screen”. Choose “Add Bookmark” to save it in favorites.",other:"Use your browser menu to bookmark this page or add it to your home screen."},
    vi:{button:"Truy cập nhanh",title:"Lưu dấu trang và cài đặt",install:"Cài đặt ứng dụng",done:"Ứng dụng đã được cài đặt. Bạn có thể mở ứng dụng từ màn hình chính hoặc danh sách ứng dụng.",android:"Để tạo lối tắt, mở menu ⋮ của trình duyệt và chọn “Cài đặt ứng dụng” hoặc “Thêm vào màn hình chính”. Nhấn biểu tượng ngôi sao để lưu dấu trang.",ios:"Để tạo lối tắt, nhấn Chia sẻ rồi chọn “Thêm vào màn hình chính”. Chọn “Thêm dấu trang” để lưu mục yêu thích.",other:"Mở menu trình duyệt để lưu dấu trang hoặc thêm trang vào màn hình chính."},
    "zh-CN":{button:"快捷访问",title:"收藏并安装",install:"安装应用",done:"应用已安装。你可以从主屏幕或应用列表打开。",android:"创建快捷方式：打开浏览器 ⋮ 菜单，选择“安装应用”或“添加到主屏幕”。点击菜单中的星标可收藏网页。",ios:"创建快捷方式：点击“分享”，然后选择“添加到主屏幕”。选择“添加书签”可收藏网页。",other:"使用浏览器菜单收藏此网页或将其添加到主屏幕。"},
    "zh-TW":{button:"快速存取",title:"加入書籤並安裝",install:"安裝應用程式",done:"應用程式已安裝。你可以從主畫面或應用程式列表開啟。",android:"建立捷徑：開啟瀏覽器 ⋮ 選單，選擇「安裝應用程式」或「新增至主畫面」。點選選單中的星號即可加入書籤。",ios:"建立捷徑：點選「分享」，再選擇「加入主畫面」。選擇「加入書籤」即可收藏網頁。",other:"使用瀏覽器選單將此頁加入書籤或主畫面。"},
    ko:{button:"바로가기",title:"즐겨찾기 및 설치",install:"앱 설치",done:"앱이 설치되었습니다. 홈 화면이나 앱 목록에서 열 수 있습니다.",android:"바로가기를 만들려면 브라우저 ⋮ 메뉴에서 '앱 설치' 또는 '홈 화면에 추가'를 선택하세요. 별표를 눌러 즐겨찾기에 저장할 수 있습니다.",ios:"바로가기를 만들려면 공유 버튼을 누른 뒤 '홈 화면에 추가'를 선택하세요. '책갈피 추가'로 즐겨찾기에 저장할 수 있습니다.",other:"브라우저 메뉴에서 즐겨찾기에 추가하거나 홈 화면에 추가하세요."},
    es:{button:"Acceso directo",title:"Guardar e instalar",install:"Instalar aplicación",done:"La aplicación está instalada. Ábrela desde la pantalla de inicio o la lista de aplicaciones.",android:"Para crear un acceso directo, abre el menú ⋮ del navegador y elige «Instalar aplicación» o «Añadir a pantalla de inicio». Usa la estrella para guardar el favorito.",ios:"Para crear un acceso directo, pulsa Compartir y luego «Añadir a pantalla de inicio». Usa «Añadir marcador» para guardarlo en favoritos.",other:"Usa el menú del navegador para guardar esta página en favoritos o en la pantalla de inicio."},
    it:{button:"Accesso rapido",title:"Salva e installa",install:"Installa app",done:"L'app è installata. Puoi aprirla dalla schermata Home o dall'elenco delle app.",android:"Per creare un collegamento, apri il menu ⋮ del browser e scegli «Installa app» o «Aggiungi a schermata Home». Usa la stella per salvarla nei preferiti.",ios:"Per creare un collegamento, tocca Condividi e poi «Aggiungi a Home». Usa «Aggiungi segnalibro» per salvarla nei preferiti.",other:"Usa il menu del browser per aggiungere questa pagina ai preferiti o alla schermata Home."},
    ne:{button:"छिटो पहुँच",title:"बुकमार्क र स्थापना",install:"एप स्थापना गर्नुहोस्",done:"एप स्थापना भयो। अब गृह स्क्रिन वा एप सूचीबाट खोल्न सक्नुहुन्छ।",android:"सर्टकट बनाउन ब्राउजरको ⋮ मेनु खोल्नुहोस् र 'Install app' वा 'Add to Home screen' छान्नुहोस्। बुकमार्कका लागि तारा चिन्ह प्रयोग गर्नुहोस्।",ios:"सर्टकट बनाउन Share थिच्नुहोस् र 'Add to Home Screen' छान्नुहोस्। मनपर्नेमा राख्न 'Add Bookmark' छान्नुहोस्।",other:"ब्राउजर मेनुबाट यो पृष्ठ बुकमार्क गर्नुहोस् वा गृह स्क्रिनमा थप्नुहोस्।"},
    my:{button:"အမြန်ဝင်ရန်",title:"မှတ်သားပြီး ထည့်သွင်းရန်",install:"အက်ပ် ထည့်သွင်းရန်",done:"အက်ပ်ကို ထည့်သွင်းပြီးပါပြီ။ ပင်မမျက်နှာပြင် သို့မဟုတ် အက်ပ်စာရင်းမှ ဖွင့်နိုင်ပါသည်။",android:"Shortcut ပြုလုပ်ရန် browser ၏ ⋮ menu ကိုဖွင့်ပြီး “Install app” သို့မဟုတ် “Add to Home screen” ကိုရွေးပါ။ ကြယ်ပွင့်ကိုနှိပ်၍ bookmark လုပ်နိုင်သည်။",ios:"Shortcut ပြုလုပ်ရန် Share ကိုနှိပ်ပြီး “Add to Home Screen” ကိုရွေးပါ။ “Add Bookmark” ဖြင့် မှတ်သားနိုင်သည်။",other:"Browser menu မှ ဤစာမျက်နှာကို bookmark လုပ်ပါ သို့မဟုတ် home screen သို့ထည့်ပါ။"},
    be:{button:"Хуткі доступ",title:"Дадаць у закладкі і ўсталяваць",install:"Усталяваць праграму",done:"Праграма ўсталявана. Адкрыйце яе з галоўнага экрана або са спіса праграм.",android:"Каб стварыць ярлык, адкрыйце меню ⋮ браўзера і выберыце «Усталяваць праграму» або «Дадаць на галоўны экран». Націсніце зорку, каб дадаць у закладкі.",ios:"Каб стварыць ярлык, націсніце «Падзяліцца», затым «На экран Дадому». Выберыце «Дадаць закладку», каб захаваць у абранае.",other:"Выкарыстайце меню браўзера, каб дадаць старонку ў закладкі або на галоўны экран."}
  };
  const language = () => document.documentElement.lang || "fr";
  const text = () => copy[language()] || copy.fr;
  const show = message => { help.textContent = message; help.hidden = false; };
  const isStandalone = () => window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  const refresh = () => {
    const c = text();
    button.querySelector(".pwa-install-label").textContent = c.button;
    button.title = c.title;
    button.setAttribute("aria-label", c.title);
  };
  refresh();
  window.addEventListener("languagechange", refresh);
  new MutationObserver(refresh).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  window.addEventListener("beforeinstallprompt", event => { event.preventDefault(); installPrompt = event; });
  window.addEventListener("appinstalled", () => { installPrompt = null; show(text().done); });
  button.addEventListener("click", async () => {
    const c = text();
    if (isStandalone()) { show(c.done); return; }
    if (installPrompt) {
      installPrompt.prompt();
      const choice = await installPrompt.userChoice;
      installPrompt = null;
      if (choice && choice.outcome === "accepted") show(c.done);
      else show(/iPhone|iPad|iPod/i.test(navigator.userAgent) ? c.ios : /Android/i.test(navigator.userAgent) ? c.android : c.other);
      return;
    }
    show(/iPhone|iPad|iPod/i.test(navigator.userAgent) ? c.ios : /Android/i.test(navigator.userAgent) ? c.android : c.other);
  });
  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener("load", () => navigator.serviceWorker.register("./service-worker.js").catch(error => console.warn("[PWA] Service worker registration failed", error)));
  }
})();