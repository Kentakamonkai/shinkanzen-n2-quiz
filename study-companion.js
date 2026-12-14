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
  const extraCopy = {
    fr:{titles:{n2:"Réviser la grammaire N2",n3:"Réviser la grammaire N3",vocab:"Travailler le vocabulaire",theme:"Réviser par thème"},descs:{n2:"Entraîne-toi avec les points de grammaire du Shin Kanzen Master N2.",n3:"Consolide les notions de grammaire du niveau N3.",vocab:"Enrichis ton vocabulaire avec une séance ciblée.",theme:"Révise le vocabulaire, la grammaire et les kanji par thème."},other:"Propose-moi autre chose stp !"},
    en:{titles:{n2:"Practise N2 grammar",n3:"Practise N3 grammar",vocab:"Work on vocabulary",theme:"Review by topic"},descs:{n2:"Practise grammar points from Shin Kanzen Master N2.",n3:"Strengthen your N3 grammar knowledge.",vocab:"Build your vocabulary with a focused session.",theme:"Review vocabulary, grammar and kanji by topic."},other:"Suggest something else, please!"},
    vi:{titles:{n2:"Luyện ngữ pháp N2",n3:"Luyện ngữ pháp N3",vocab:"Luyện từ vựng",theme:"Ôn tập theo chủ đề"},descs:{n2:"Luyện các điểm ngữ pháp trong Shin Kanzen Master N2.",n3:"Củng cố kiến thức ngữ pháp N3.",vocab:"Mở rộng vốn từ bằng một buổi luyện tập tập trung.",theme:"Ôn từ vựng, ngữ pháp và kanji theo chủ đề."},other:"Gợi ý lựa chọn khác nhé!"},
    "zh-CN":{titles:{n2:"练习N2语法",n3:"练习N3语法",vocab:"练习词汇",theme:"按主题复习"},descs:{n2:"练习《新完全掌握》N2语法要点。",n3:"巩固N3语法知识。",vocab:"通过专项练习扩充词汇量。",theme:"按主题复习词汇、语法和汉字。"},other:"请再推荐一个！"},
    "zh-TW":{titles:{n2:"練習N2文法",n3:"練習N3文法",vocab:"練習詞彙",theme:"依主題複習"},descs:{n2:"練習《新完全掌握》N2文法重點。",n3:"鞏固N3文法知識。",vocab:"透過專項練習擴充詞彙量。",theme:"依主題複習詞彙、文法和漢字。"},other:"再推薦別的給我吧！"},
    ko:{titles:{n2:"N2 문법 연습",n3:"N3 문법 연습",vocab:"어휘 연습",theme:"주제별 복습"},descs:{n2:"신완전마스터 N2 문법 항목을 연습하세요.",n3:"N3 문법 지식을 다져 보세요.",vocab:"집중 연습으로 어휘력을 키우세요.",theme:"주제별로 어휘, 문법, 한자를 복습하세요."},other:"다른 것을 추천해 주세요!"},
    es:{titles:{n2:"Practicar gramática N2",n3:"Practicar gramática N3",vocab:"Trabajar el vocabulario",theme:"Repasar por temas"},descs:{n2:"Practica los puntos gramaticales de Shin Kanzen Master N2.",n3:"Refuerza tus conocimientos de gramática N3.",vocab:"Amplía tu vocabulario con una sesión específica.",theme:"Repasa vocabulario, gramática y kanji por temas."},other:"¡Propónme otra cosa, por favor!"},
    it:{titles:{n2:"Esercitati con la grammatica N2",n3:"Esercitati con la grammatica N3",vocab:"Lavora sul vocabolario",theme:"Ripassa per argomento"},descs:{n2:"Esercitati con i punti grammaticali di Shin Kanzen Master N2.",n3:"Consolida le conoscenze di grammatica N3.",vocab:"Arricchisci il vocabolario con una sessione mirata.",theme:"Ripassa vocabolario, grammatica e kanji per argomento."},other:"Suggeriscimi qualcos'altro!"},
    ne:{titles:{n2:"N2 व्याकरण अभ्यास",n3:"N3 व्याकरण अभ्यास",vocab:"शब्दावली अभ्यास",theme:"विषयअनुसार दोहोर्‍याउने"},descs:{n2:"Shin Kanzen Master N2 का व्याकरण बुँदाहरू अभ्यास गर्नुहोस्।",n3:"N3 व्याकरणको ज्ञान बलियो बनाउनुहोस्।",vocab:"केन्द्रित अभ्यासबाट शब्दावली बढाउनुहोस्।",theme:"विषयअनुसार शब्दावली, व्याकरण र कान्जी दोहोर्‍याउनुहोस्।"},other:"अर्को सुझाव दिनुहोस्!"},
    my:{titles:{n2:"N2 သဒ္ဒါ လေ့ကျင့်ရန်",n3:"N3 သဒ္ဒါ လေ့ကျင့်ရန်",vocab:"ဝေါဟာရ လေ့ကျင့်ရန်",theme:"ခေါင်းစဉ်အလိုက် ပြန်လေ့လာရန်"},descs:{n2:"Shin Kanzen Master N2 သဒ္ဒါအချက်များကို လေ့ကျင့်ပါ။",n3:"N3 သဒ္ဒါဗဟုသုတကို ခိုင်မာစေပါ။",vocab:"အာရုံစိုက်လေ့ကျင့်မှုဖြင့် ဝေါဟာရတိုးချဲ့ပါ။",theme:"ခေါင်းစဉ်အလိုက် ဝေါဟာရ၊ သဒ္ဒါနှင့် ခန်းဂျီးကို ပြန်လေ့လာပါ။"},other:"နောက်ထပ်တစ်ခု အကြံပြုပေးပါ!"},
    be:{titles:{n2:"Практыкаваць граматыку N2",n3:"Практыкаваць граматыку N3",vocab:"Папрацаваць над лексікай",theme:"Паўтарыць па тэмах"},descs:{n2:"Практыкуй граматычныя пункты Shin Kanzen Master N2.",n3:"Замацуй веды граматыкі N3.",vocab:"Пашырай слоўнікавы запас з дапамогай мэтанакіраванага занятку.",theme:"Паўтары лексыку, граматыку і кандзі па тэмах."},other:"Прапануй мне нешта іншае!"}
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
    ...(hasEnoughFrequentMistakes() ? [{key:"mistakes",button:"dashboard-mistakes-btn"}] : []),
    {key:"n2",button:"dashboard-start"},
    {key:"n3",button:"dashboard-n3-open"},
    {key:"vocab",button:"dashboard-vocabulary"},
    {key:"kanji",button:"dashboard-kanji"},
    {key:"theme",button:"dashboard-theme-betsu"},
    {key:"mix",button:"random-all-start"}
  ];
  function build() {
    if ($("study-companion")) return;
    const host=document.createElement("aside");
    host.id="study-companion"; host.className="study-companion";
    host.innerHTML='<button class="study-companion-avatar" id="study-companion-avatar" type="button" ><span id="study-companion-art"><img src="assets/panda-chibi-happy.svg" alt=""></span></button><div class="study-companion-modal" id="study-companion-modal" hidden><div class="study-companion-dialog" role="dialog" aria-modal="true" aria-labelledby="study-companion-title"><button class="study-companion-x" id="study-companion-x" type="button" >×</button><p class="study-companion-kicker" id="study-companion-hint"></p><div class="study-companion-dialog-art"><img src="assets/panda-chibi-happy.svg" alt=""></div><h2 id="study-companion-title"></h2><p id="study-companion-desc"></p><div class="study-companion-actions"><button id="study-companion-accept" type="button"></button><button id="study-companion-decline" type="button"></button></div><button id="study-companion-other" class="study-companion-other" type="button"></button></div></div></div>';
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
    $("study-companion-other").addEventListener("click",()=>{const next=nextOffer();if(next){current=next;renderOffer();}});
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
    $("study-companion-avatar").classList.add("has-offer");
    schedule(15000);
  }

  function openOffer(){
    if(current && !choices().some(item=>item.key===current.key))current=null;
    if(!current)current=nextOffer();
    if(!current)return;
    renderOffer();
    $("study-companion-modal").hidden=false;
  }
  function renderOffer(){
    const t=strings(),extra=extraCopy[lang()]||extraCopy.fr,key=current?.key;
    const legacyIndex={mistakes:0,mix:1,kanji:2};
    $("study-companion-hint").textContent=t.hint;
    $("study-companion-title").textContent=extra.titles[key]||t.title[legacyIndex[key]??0];
    $("study-companion-desc").textContent=extra.descs[key]||t.desc[legacyIndex[key]??0];
    $("study-companion-accept").textContent=t.accept;
    $("study-companion-decline").textContent=t.decline;
    $("study-companion-other").textContent=extra.other;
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