"use strict";
(() => {
  const data=window.VOCABULARY_QUIZ_DATA;
  if(!data||!Array.isArray(data.questions))return;

  // Keep the answer order stable across reloads and saved-session resumes.
  const hash=value=>{
    let h=2166136261;
    for(let i=0;i<value.length;i++){h^=value.charCodeAt(i);h=Math.imul(h,16777619);}
    return h>>>0;
  };
  data.questions.forEach(question=>{
    if(question.optionsShuffled)return;
    const options=question.choices.map((choice,index)=>({choice,correct:index===question.answer,key:hash(question.id+"|"+choice)}));
    options.sort((a,b)=>a.key-b.key);
    question.choices=options.map(item=>item.choice);
    question.answer=options.findIndex(item=>item.correct);
    question.optionsShuffled=true;
  });

  const labels={
    vi:{subject:"Từ vựng",title:"Từ vựng · 新完全マスター",intro:"Mỗi phiên gồm 50 câu hỏi ngẫu nhiên trong toàn bộ ngân hàng từ vựng.",bank:"Toàn bộ từ vựng",count:"606 mục có sẵn",start:"Bắt đầu phiên 50 câu hỏi →",back:"Quay lại",choose:"Chọn từ hoặc cụm từ đúng",restart:"Bắt đầu lại phiên"},
    "zh-CN":{subject:"词汇",title:"词汇 · 新完全マスター",intro:"每次练习会从全部词汇中随机抽取50道题。",bank:"全部词汇",count:"共有606个词条",start:"开始50题练习 →",back:"返回",choose:"请选择正确的词语或表达。",restart:"重新开始本次练习"},
    "zh-TW":{subject:"詞彙",title:"詞彙 · 新完全マスター",intro:"每次練習會從全部詞彙中隨機抽出50題。",bank:"全部詞彙",count:"共有606個詞條",start:"開始50題練習 →",back:"返回",choose:"請選擇正確的詞語或表達。",restart:"重新開始本次練習"},
    ko:{subject:"어휘",title:"어휘 · 新完全マスター",intro:"매번 전체 어휘에서 무작위로 뽑은 50문제를 풉니다.",bank:"전체 어휘",count:"총 606개 항목",start:"50문제 세션 시작 →",back:"뒤로",choose:"알맞은 단어 또는 표현을 고르세요.",restart:"세션 다시 시작"},
    es:{subject:"Vocabulario",title:"Vocabulario · 新完全マスター",intro:"Cada sesión contiene 50 preguntas aleatorias de todo el vocabulario.",bank:"Todo el vocabulario",count:"606 entradas disponibles",start:"Empezar una sesión de 50 preguntas →",back:"Volver",choose:"Elige la palabra o expresión correcta.",restart:"Reiniciar la sesión"},
    it:{subject:"Vocabolario",title:"Vocabolario · 新完全マスター",intro:"Ogni sessione contiene 50 domande casuali da tutto il vocabolario.",bank:"Tutto il vocabolario",count:"606 voci disponibili",start:"Inizia una sessione di 50 domande →",back:"Indietro",choose:"Scegli la parola o l'espressione corretta.",restart:"Ricomincia la sessione"},
    ne:{subject:"शब्दावली",title:"शब्दावली · 新完全マスター",intro:"हरेक सत्रमा सम्पूर्ण शब्दावलीबाट छानिएका ५० अनियमित प्रश्न हुन्छन्।",bank:"सम्पूर्ण शब्दावली",count:"६०६ प्रविष्टि उपलब्ध",start:"५० प्रश्नको सत्र सुरु गर्नुहोस् →",back:"पछाडि",choose:"सही शब्द वा अभिव्यक्ति छान्नुहोस्।",restart:"सत्र फेरि सुरु गर्नुहोस्"},
    my:{subject:"ဝေါဟာရ",title:"ဝေါဟာရ · 新完全マスター",intro:"လေ့ကျင့်မှုတစ်ကြိမ်စီတွင် ဝေါဟာရအားလုံးထဲမှ ကျပန်းမေးခွန်း ၅၀ ပါဝင်သည်။",bank:"ဝေါဟာရအားလုံး",count:"စာရင်း ၆၀၆ ခု ရှိသည်",start:"မေးခွန်း ၅၀ စတင်ရန် →",back:"နောက်သို့",choose:"မှန်ကန်သော စကားလုံး သို့မဟုတ် အသုံးအနှုန်းကို ရွေးပါ။",restart:"လေ့ကျင့်မှုကို ပြန်စပါ"},
    fr:{subject:"Vocabulaire",title:"Vocabulaire · 新完全マスター",intro:"Chaque session contient 50 questions tirées au hasard parmi les 606 entrées du manuel.",bank:"Tout le vocabulaire",count:"606 entrées disponibles",start:"Commencer une session de 50 questions →",back:"Retour",choose:"Choisis le mot ou l’expression correcte",restart:"Recommencer la session"},
    en:{subject:"Vocabulary",title:"Vocabulary · 新完全マスター",intro:"Each session contains 50 random questions selected from the full vocabulary bank.",bank:"All vocabulary",count:"606 entries available",start:"Start a 50-question session →",back:"Back",choose:"Choose the correct word or expression",restart:"Restart session"},
    be:{subject:"Слоўнік",title:"Слоўнік · 新完全マスター",intro:"Кожная сесія змяшчае 50 выпадковых пытанняў з усяго слоўніка.",bank:"Увесь слоўнік",count:"Даступна 606 запісаў",start:"Пачаць сесію з 50 пытанняў →",back:"Назад",choose:"Выберы правільнае слова або выраз.",restart:"Пачаць сесію нанова"}
  };
  const L=()=>labels[document.getElementById("language-select")?.value||"fr"]||labels.fr;
  const applyLabels=()=>{
    const l=L();
    const set=(id,value)=>{const el=document.getElementById(id);if(el)el.textContent=value;};
    set("vocabulary-kicker","語彙 · "+l.subject);
    set("vocabulary-heading",l.title);
    set("vocabulary-intro",l.intro);
    set("vocabulary-bank-title",l.bank);
    set("vocabulary-bank-count",l.count);
    set("vocabulary-start",l.start);
    set("vocabulary-back",l.back);
  };
  window.VOCABULARY_UI_LABELS=Object.fromEntries(Object.entries(labels).map(([lang,l])=>[lang,{subject:l.subject,choose:l.choose,restart:l.restart}]));

  document.getElementById("dashboard-vocabulary")?.addEventListener("click",()=>{
    window.ACTIVE_QUIZ_DATA=data;
    applyLabels();
    screen("vocabulary");
  });
  document.getElementById("vocabulary-start")?.addEventListener("click",()=>{
    window.ACTIVE_QUIZ_DATA=data;
    const indices=shuffle(data.questions.map((question,index)=>index)).slice(0,50);
    const selector=document.getElementById("language-select");
    if(selector)window.ACTIVE_VOCABULARY_LANGUAGE=selector.value||"fr";
    startSession("classic",indices);
  });
  document.getElementById("vocabulary-back")?.addEventListener("click",()=>screen("dashboard"));
  document.getElementById("language-select")?.addEventListener("change",applyLabels);
  document.getElementById("settings-language-select")?.addEventListener("change",applyLabels);
  applyLabels();
})();