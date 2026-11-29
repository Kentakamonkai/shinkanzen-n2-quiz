"use strict";
(() => {
  const data=window.VOCABULARY_QUIZ_DATA;
  if(!data||!Array.isArray(data.questions))return;

  const hash=value=>{let h=2166136261;for(let i=0;i<value.length;i++){h^=value.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;};
  data.questions.forEach(question=>{
    if(question.optionsShuffled)return;
    const options=question.choices.map((choice,index)=>({choice,correct:index===question.answer,key:hash(question.id+"|"+choice)}));
    options.sort((a,b)=>a.key-b.key);question.choices=options.map(item=>item.choice);
    question.answer=options.findIndex(item=>item.correct);question.optionsShuffled=true;
  });

  const labels={
    vi:{subject:"Từ vựng",title:"Từ vựng · 新完全マスター",intro:"Chọn phạm vi muốn ôn tập. Mỗi bài gồm 50 câu hỏi ngẫu nhiên.",choose:"Chọn từ hoặc cụm từ đúng",back:"Quay lại",all:"Trộn tất cả",w1:"Chỉ tuần 1",w2:"Chỉ tuần 2",w3:"Chỉ tuần 3",w12:"Tuần 1 + 2",w23:"Tuần 2 + 3",count:"câu hỏi trong ngân hàng"},
    "zh-CN":{subject:"词汇",title:"词汇 · 新完全マスター",intro:"选择练习范围。每次测验随机抽取50道题。",choose:"请选择正确的词语或表达。",back:"返回",all:"全部混合",w1:"仅第1周",w2:"仅第2周",w3:"仅第3周",w12:"第1周＋第2周",w23:"第2周＋第3周",count:"道题可供抽取"},
    "zh-TW":{subject:"詞彙",title:"詞彙 · 新完全マスター",intro:"選擇練習範圍。每次測驗隨機抽出50題。",choose:"請選擇正確的詞語或表達。",back:"返回",all:"全部混合",w1:"僅第1週",w2:"僅第2週",w3:"僅第3週",w12:"第1週＋第2週",w23:"第2週＋第3週",count:"題可供抽選"},
    ko:{subject:"어휘",title:"어휘 · 新完全マスター",intro:"연습할 범위를 선택하세요. 매번 50문제를 무작위로 출제합니다.",choose:"알맞은 단어 또는 표현을 고르세요.",back:"뒤로",all:"전체 섞기",w1:"1주차만",w2:"2주차만",w3:"3주차만",w12:"1주차 + 2주차",w23:"2주차 + 3주차",count:"문제"},
    es:{subject:"Vocabulario",title:"Vocabulario · 新完全マスター",intro:"Elige el contenido que quieres practicar. Cada prueba contiene 50 preguntas aleatorias.",choose:"Elige la palabra o expresión correcta.",back:"Volver",all:"Todo mezclado",w1:"Solo semana 1",w2:"Solo semana 2",w3:"Solo semana 3",w12:"Semanas 1 + 2",w23:"Semanas 2 + 3",count:"preguntas disponibles"},
    it:{subject:"Vocabolario",title:"Vocabolario · 新完全マスター",intro:"Scegli il contenuto da esercitare. Ogni test contiene 50 domande casuali.",choose:"Scegli la parola o l'espressione corretta.",back:"Indietro",all:"Tutto mescolato",w1:"Solo settimana 1",w2:"Solo settimana 2",w3:"Solo settimana 3",w12:"Settimane 1 + 2",w23:"Settimane 2 + 3",count:"domande disponibili"},
    ne:{subject:"शब्दावली",title:"शब्दावली · 新完全マスター",intro:"अभ्यास गर्ने दायरा छान्नुहोस्। प्रत्येक परीक्षामा ५० अनियमित प्रश्न हुन्छन्।",choose:"सही शब्द वा अभिव्यक्ति छान्नुहोस्।",back:"पछाडि",all:"सबै मिसाएर",w1:"पहिलो हप्ता मात्र",w2:"दोस्रो हप्ता मात्र",w3:"तेस्रो हप्ता मात्र",w12:"पहिलो + दोस्रो हप्ता",w23:"दोस्रो + तेस्रो हप्ता",count:"प्रश्न उपलब्ध"},
    my:{subject:"ဝေါဟာရ",title:"ဝေါဟာရ · 新完全マスター",intro:"လေ့ကျင့်မည့် အပိုင်းကို ရွေးပါ။ စာမေးပွဲတစ်ကြိမ်လျှင် ကျပန်းမေးခွန်း ၅၀ ပါဝင်သည်။",choose:"မှန်ကန်သော စကားလုံး သို့မဟုတ် အသုံးအနှုန်းကို ရွေးပါ။",back:"နောက်သို့",all:"အားလုံး ရောနှောရန်",w1:"ပထမအပတ်သာ",w2:"ဒုတိယအပတ်သာ",w3:"တတိယအပတ်သာ",w12:"ပထမ + ဒုတိယအပတ်",w23:"ဒုတိယ + တတိယအပတ်",count:"မေးခွန်း ရရှိနိုင်သည်"},
    fr:{subject:"Vocabulaire",title:"Vocabulaire · 新完全マスター",intro:"Choisis le contenu à réviser. Chaque test comporte 50 questions tirées au hasard.",choose:"Choisis le mot ou l’expression correcte",back:"Retour",all:"Tout mélangé",w1:"Semaine 1 uniquement",w2:"Semaine 2 uniquement",w3:"Semaine 3 uniquement",w12:"Semaines 1 + 2",w23:"Semaines 2 + 3",count:"questions dans la banque"},
    en:{subject:"Vocabulary",title:"Vocabulary · 新完全マスター",intro:"Choose what you want to practise. Each test contains 50 randomly selected questions.",choose:"Choose the correct word or expression",back:"Back",all:"All weeks mixed",w1:"Week 1 only",w2:"Week 2 only",w3:"Week 3 only",w12:"Weeks 1 + 2",w23:"Weeks 2 + 3",count:"questions available"},
    be:{subject:"Слоўнік",title:"Слоўнік · 新完全マスター",intro:"Выберы, што хочаш паўтарыць. Кожны тэст змяшчае 50 выпадковых пытанняў.",choose:"Выберы правільнае слова або выраз.",back:"Назад",all:"Усе тыдні разам",w1:"Толькі 1-ы тыдзень",w2:"Толькі 2-і тыдзень",w3:"Толькі 3-і тыдзень",w12:"1-ы + 2-і тыдні",w23:"2-і + 3-і тыдні",count:"пытанняў даступна"}
  };
  const lang=()=>document.getElementById("language-select")?.value||"fr";
  const L=()=>labels[lang()]||labels.fr;
  const categories=[
    {id:"w1",label:"w1",weeks:[1]},{id:"w2",label:"w2",weeks:[2]},{id:"w3",label:"w3",weeks:[3]},
    {id:"w12",label:"w12",weeks:[1,2]},{id:"w23",label:"w23",weeks:[2,3]},{id:"all",label:"all",weeks:[1,2,3]}
  ];
  const applyLabels=()=>{
    const l=L(),set=(id,value)=>{const el=document.getElementById(id);if(el)el.textContent=value;};
    set("vocabulary-kicker","語彙 · "+l.subject);set("vocabulary-heading",l.title);set("vocabulary-intro",l.intro);set("vocabulary-back",l.back);
    const grid=document.getElementById("vocabulary-categories");if(!grid)return;
    grid.innerHTML=categories.map(c=>{
      const count=data.questions.filter(q=>c.weeks.includes(q.week)).length;
      return '<button class="subject-card vocabulary-category-card" type="button" data-vocab-category="'+c.id+'"><span class="subject-icon"><b>50</b><span>問</span></span><span class="subject-copy"><strong>'+l[c.label]+'</strong><small>'+count+' '+l.count+'</small></span><span class="subject-arrow">→</span></button>';
    }).join("");
    grid.querySelectorAll("[data-vocab-category]").forEach(button=>button.addEventListener("click",()=>{
      const category=categories.find(c=>c.id===button.dataset.vocabCategory);
      const pool=data.questions.map((q,index)=>({q,index})).filter(item=>category.weeks.includes(item.q.week)).map(item=>item.index);
      window.ACTIVE_QUIZ_DATA=data;window.ACTIVE_VOCABULARY_LABEL=l.subject;window.ACTIVE_VOCABULARY_CATEGORY=category.id;
      const selector=document.getElementById("language-select");if(selector)window.ACTIVE_VOCABULARY_LANGUAGE=selector.value||"fr";
      startSession("classic",shuffle(pool).slice(0,50));
    }));
  };
  const restartLabels={vi:"Bắt đầu lại phiên","zh-CN":"重新开始本次练习","zh-TW":"重新開始本次練習",ko:"세션 다시 시작",es:"Reiniciar la sesión",it:"Ricomincia la sessione",ne:"सत्र फेरि सुरु गर्नुहोस्",my:"လေ့ကျင့်မှုကို ပြန်စပါ",fr:"Recommencer la session",en:"Restart session",be:"Пачаць сесію нанова"};
  window.VOCABULARY_UI_LABELS=Object.fromEntries(Object.entries(labels).map(([language,l])=>[language,{subject:l.subject,choose:l.choose,restart:restartLabels[language],categories:Object.fromEntries(categories.map(category=>[category.id,l[category.label]]))}]));
  document.getElementById("dashboard-vocabulary")?.addEventListener("click",()=>{
    window.ACTIVE_QUIZ_DATA=data;applyLabels();screen("vocabulary");
  });
  document.getElementById("vocabulary-back")?.addEventListener("click",()=>screen("dashboard"));
  document.getElementById("language-select")?.addEventListener("change",applyLabels);
  document.getElementById("settings-language-select")?.addEventListener("change",applyLabels);
  applyLabels();
})();