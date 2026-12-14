(() => {
  "use strict";
  const copy = {
    fr: {avatarLabel:"Ouvrir une suggestion de révision",
      bubble: ["On révise un peu les erreurs fréquentes ?", "Et si on faisait un petit défi surprise ?", "Quelques kanji à revoir ensemble ?"],
      title: ["Revoir tes erreurs", "Un défi toutes matières", "Réviser les kanji"],
      desc: ["Retrouve les notions que tu as manquées et consolide-les avec une courte révision ciblée.", "Un mélange de grammaire, vocabulaire et kanji. Tu choisis le nombre de questions et je pioche au hasard.", "Reprends les kanji étudiés et entraîne-toi à les reconnaître."],
      accept: "Avec plaisir", decline: "Pas maintenant", close: "Fermer", hint: "Une petite idée pour progresser"
    },
    en: {avatarLabel:"Open a study suggestion", bubble:["Shall we review a few mistakes?","Fancy a surprise mixed challenge?","Shall we practise some kanji?"], title:["Review your mistakes","A mixed challenge","Practise kanji"], desc:["Go over the topics you missed and strengthen them with a short targeted review.","A mix of grammar, vocabulary and kanji. Choose the number of questions and I’ll pick them at random.","Review the kanji you have studied and practise recognising them."], accept:"Let's do it", decline:"Not now", close:"Close", hint:"A little idea to help you progress" },
    vi: {avatarLabel:"Mở gợi ý ôn tập", bubble:["Mình cùng ôn lại vài lỗi sai nhé?","Thử một thử thách bất ngờ nhé?","Cùng luyện một chút kanji nhé?"], title:["Ôn lại lỗi sai","Thử thách tổng hợp","Ôn kanji"], desc:["Xem lại những nội dung bạn đã trả lời sai và củng cố bằng một bài ôn ngắn.","Kết hợp ngữ pháp, từ vựng và kanji. Chọn số câu, mình sẽ chọn ngẫu nhiên.","Ôn lại các kanji đã học và luyện nhận diện."], accept:"Đồng ý", decline:"Để lúc khác", close:"Đóng", hint:"Một gợi ý nhỏ để tiến bộ" },
    "zh-CN": {avatarLabel:"打开学习建议", bubble:["要不要复习几道错题？","来一场随机综合挑战怎么样？","一起复习几个汉字吧？"], title:["复习错题","综合随机挑战","复习汉字"], desc:["重新查看答错的知识点，通过简短的针对性练习巩固它们。","结合语法、词汇和汉字。选择题量，我会随机抽题。","重新复习学过的汉字，练习辨认。"], accept:"好呀", decline:"下次吧", close:"关闭", hint:"帮助你进步的小建议" },
    "zh-TW": {avatarLabel:"開啟複習建議", bubble:["要不要複習幾題錯題？","來場隨機綜合挑戰如何？","一起複習幾個漢字吧？"], title:["複習錯題","綜合隨機挑戰","複習漢字"], desc:["重新查看答錯的內容，透過簡短的重點練習加強記憶。","結合文法、單字和漢字。選擇題數，我會隨機出題。","重新複習學過的漢字並練習辨認。"], accept:"好啊", decline:"下次再說", close:"關閉", hint:"幫助你進步的小建議" },
    ko: {avatarLabel:"학습 제안 열기", bubble:["틀린 문제를 조금 복습해 볼까요?","깜짝 종합 도전을 해 볼까요?","한자를 함께 연습해 볼까요?"], title:["오답 복습","랜덤 종합 도전","한자 복습"], desc:["틀렸던 내용을 다시 확인하고 짧은 집중 연습으로 다져 보세요.","문법, 어휘, 한자를 섞은 문제입니다. 문항 수를 고르면 무작위로 출제합니다.","배운 한자를 다시 살펴보고 알아보는 연습을 해 보세요."], accept:"좋아요", decline:"다음에요", close:"닫기", hint:"실력 향상을 위한 작은 제안" },
    es: {avatarLabel:"Abrir una sugerencia de estudio", bubble:["¿Repasamos algunos errores?","¿Te apetece un reto sorpresa?","¿Practicamos algunos kanji?"], title:["Repasar errores","Reto mixto","Practicar kanji"], desc:["Vuelve a los contenidos que fallaste y refuérzalos con una breve práctica específica.","Una mezcla de gramática, vocabulario y kanji. Elige cuántas preguntas y las seleccionaré al azar.","Repasa los kanji estudiados y practica cómo reconocerlos."], accept:"¡Vamos!", decline:"Ahora no", close:"Cerrar", hint:"Una pequeña idea para avanzar" },
    it: {avatarLabel:"Apri un suggerimento di studio", bubble:["Ripassiamo qualche errore?","Ti va una sfida a sorpresa?","Facciamo pratica con alcuni kanji?"], title:["Ripassa gli errori","Sfida mista","Ripassa i kanji"], desc:["Rivedi gli argomenti che hai sbagliato e consolidali con un breve ripasso mirato.","Un mix di grammatica, vocabolario e kanji. Scegli il numero di domande: le estrarrò a caso.","Ripassa i kanji studiati e allenati a riconoscerli."], accept:"Volentieri", decline:"Non ora", close:"Chiudi", hint:"Un piccolo suggerimento per migliorare" },
    ne: {avatarLabel:"अध्ययन सुझाव खोल्नुहोस्", bubble:["गल्ती भएका प्रश्नहरू दोहोर्‍याऔँ?","एउटा अनियमित चुनौती गरौँ?","केही कान्जी अभ्यास गरौँ?"], title:["गल्तीहरू दोहोर्‍याउने","मिश्रित चुनौती","कान्जी अभ्यास"], desc:["गल्ती भएका विषय फेरि हेरेर छोटो अभ्यासमार्फत बलियो बनाउनुहोस्।","व्याकरण, शब्दावली र कान्जीको मिश्रण। प्रश्न संख्या छान्नुहोस्, म अनियमित रूपमा छान्छु।","पढेका कान्जी फेरि हेरेर चिन्ने अभ्यास गर्नुहोस्।"], accept:"हुन्छ", decline:"अहिले होइन", close:"बन्द", hint:"प्रगति गर्न सानो सुझाव" },
    my: {avatarLabel:"လေ့လာမှုအကြံပြုချက် ဖွင့်ရန်", bubble:["အမှားတွေကို ပြန်လေ့ကျင့်ကြမလား။","ကျပန်းစိန်ခေါ်မှုလေး လုပ်ကြမလား။","ခန်းဂျီးအနည်းငယ် လေ့ကျင့်ကြမလား။"], title:["အမှားများ ပြန်လေ့ကျင့်ရန်","ဘာသာရပ်စုံ စိန်ခေါ်မှု","ခန်းဂျီး လေ့ကျင့်ရန်"], desc:["မှားခဲ့သောအကြောင်းအရာများကို ပြန်ကြည့်ပြီး အတိုချုံးလေ့ကျင့်မှုဖြင့် ပိုမိုခိုင်မာစေပါ။","သဒ္ဒါ၊ ဝေါဟာရနှင့် ခန်းဂျီးတို့ကို ရောစပ်ထားသည်။ မေးခွန်းအရေအတွက်ကို ရွေးပါ။","သင်ယူပြီးသော ခန်းဂျီးများကို ပြန်လည်လေ့လာပြီး မှတ်မိအောင် လေ့ကျင့်ပါ။"], accept:"လုပ်မယ်", decline:"နောက်မှ", close:"ပိတ်ရန်", hint:"တိုးတက်ဖို့ အကြံပြုချက်လေး" },
    be: {avatarLabel:"Адкрыць вучэбную прапанову", bubble:["Паўторым некалькі памылак?","Паспрабуеш нечаканы змешаны выклік?","Патрэніруемся з кандзі?"], title:["Паўтарыць памылкі","Змешаны выклік","Паўтарыць кандзі"], desc:["Вярніся да тэм, у якіх памыліўся, і замацуй іх кароткім мэтанакіраваным практыкаваннем.","Сумесь граматыкі, лексікі і кандзі. Выберы колькасць пытанняў, а я падбяру іх выпадкова.","Паўтары вывучаныя кандзі і патрэніруйся іх распазнаваць."], accept:"Давай", decline:"Не цяпер", close:"Закрыць", hint:"Невялікая парада для прагрэсу" }
  };
  const $ = id => document.getElementById(id);
  let current = null, timer = null, offerIndex = -1;
  const lang = () => {
    const saved = localStorage.getItem("shinkanzenN2Language");
    if (saved && copy[saved]) return saved;
    const selected = $("settings-language-select")?.value || $("language-select")?.value || "fr";
    return copy[selected] ? selected : "fr";
  };
  const strings = () => copy[lang()] || copy.fr;
  function hasEnoughFrequentMistakes(){
    try {
      return typeof collectMistakeNotebook === "function" &&
        collectMistakeNotebook(false).filter(item=>item.count>=2).length>=3;
    } catch (_) {
      return false;
    }
  }
  const choices = () => [
    ...(hasEnoughFrequentMistakes() ? [{ key:"mistakes", button:"dashboard-mistakes-btn", icon:"✎" }] : []),
    { key:"mix", button:"random-all-start", icon:"✦" },
    { key:"kanji", button:"dashboard-kanji", icon:"漢" }
  ];
  function build() {
    if ($("study-companion")) return;
    const host=document.createElement("aside");
    host.id="study-companion"; host.className="study-companion";
    host.innerHTML='<button class="study-companion-avatar" id="study-companion-avatar" type="button" ><span id="study-companion-art"><img src="assets/panda-chibi-happy.svg" alt=""></span></button><div class="study-companion-modal" id="study-companion-modal" hidden><div class="study-companion-dialog" role="dialog" aria-modal="true" aria-labelledby="study-companion-title"><button class="study-companion-x" id="study-companion-x" type="button" >×</button><p class="study-companion-kicker" id="study-companion-hint"></p><div class="study-companion-dialog-art"><img src="assets/panda-chibi-happy.svg" alt=""></div><h2 id="study-companion-title"></h2><p id="study-companion-desc"></p><div class="study-companion-actions"><button id="study-companion-accept" type="button"></button><button id="study-companion-decline" type="button"></button></div></div></div>';
    document.body.appendChild(host);
    const syncVisibility=()=>{
      const onDashboard=$("screen-dashboard")?.classList.contains("active")===true;
      host.style.display=onDashboard?"":"none";
      if(!onDashboard && $("study-companion-modal") && !$("study-companion-modal").hidden)closeOffer();
    };
    syncVisibility();
    new MutationObserver(syncVisibility).observe(document.body,{subtree:true,attributes:true,attributeFilter:["class"]});
    refreshLabels();
    $("study-companion-avatar").addEventListener("click",openOffer);
    $("study-companion-x").addEventListener("click",closeOffer);
    $("study-companion-modal").addEventListener("click",e=>{if(e.target===$("study-companion-modal"))closeOffer();});
    $("study-companion-decline").addEventListener("click",()=>{current=null;closeOffer();schedule(15000);});
    $("study-companion-accept").addEventListener("click",()=>{
      const target=current?.button; closeOffer();
      if(target && $(target)) $(target).click();
      else if(target==="random-all-start") $("random-all-start")?.click();
      schedule(15000);
    });
    const avatar=$("dashboard-avatar");
    if(avatar){
      const sync=()=>{if(!avatar.innerHTML.trim())return;const copy=avatar.cloneNode(true);copy.querySelectorAll(".avatar-badge-pin,.avatar-badge,.badge-pin").forEach(node=>node.remove());const art=$("study-companion-art");art.replaceChildren(...Array.from(copy.childNodes));};
      new MutationObserver(sync).observe(avatar,{childList:true,subtree:true,attributes:true});
      sync();
    }
  }
  function nextOffer(){
    const available=choices().filter(item=>$(item.button));
    if(!available.length)return null;
    offerIndex=(offerIndex+1)%available.length;
    return available[offerIndex];
  }
  function showOffer(){
    const dashboard=$("screen-dashboard");
    if(!dashboard || !dashboard.classList.contains("active") || document.hidden){schedule(15000);return;}if(!$("study-companion-modal").hidden){schedule(15000);return;}
    current=nextOffer(); if(!current){schedule(120000);return;}
    const index=choices().findIndex(x=>x.key===current.key),t=strings();
    $("study-companion-avatar").classList.add("has-offer");
    schedule(15000);
  }

  function openOffer(){
    if(current && !choices().some(item=>item.key===current.key))current=null;
    if(!current)current=nextOffer();
    if(!current)return;
    const index=choices().findIndex(x=>x.key===current.key),t=strings();
    refreshLabels();
    $("study-companion-hint").textContent=t.hint;
    $("study-companion-title").textContent=t.title[index]||t.title[0];
    $("study-companion-desc").textContent=t.desc[index]||t.desc[0];
    $("study-companion-accept").textContent=t.accept;
    $("study-companion-decline").textContent=t.decline;
    $("study-companion-modal").hidden=false;
  }
  function refreshLabels(){const t=strings();$("study-companion-avatar").setAttribute("aria-label",t.avatarLabel);$("study-companion-x").setAttribute("aria-label",t.close);}
  function closeOffer(){$("study-companion-modal").hidden=true;}
  function schedule(ms){clearTimeout(timer);timer=setTimeout(showOffer,ms);}
  window.addEventListener("languagechange",refreshLabels);
  $("language-select")?.addEventListener("change",refreshLabels);
  $("dashboard-language-select")?.addEventListener("change",refreshLabels);
  $("settings-language-select")?.addEventListener("change",refreshLabels);
  document.addEventListener("visibilitychange",()=>{if(!document.hidden)schedule(15000);});
  document.addEventListener("click",e=>{
    if(e.target.closest("#study-companion-accept,#study-companion-decline"))return;
    if(e.target.closest(".mobile-nav button,[data-screen]"))schedule(15000);
  });
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",()=>{build();schedule(15000);});
  else {build();schedule(15000);}
})();