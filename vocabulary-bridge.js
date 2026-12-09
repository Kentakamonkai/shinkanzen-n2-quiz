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
    vi:{subject:"語彙",title:"語彙 · 新完全マスター",intro:"Chọn phạm vi muốn ôn tập. Mỗi bài gồm 50 câu hỏi ngẫu nhiên.",choose:"Chọn từ hoặc cụm từ đúng",back:"Quay lại",all:"Trộn tất cả",w1:"Chỉ tuần 1",w2:"Chỉ tuần 2",w3:"Chỉ tuần 3",w12:"Tuần 1 + 2",w23:"Tuần 2 + 3",count:"câu hỏi trong ngân hàng"},
    "zh-CN":{subject:"語彙",title:"語彙 · 新完全マスター",intro:"选择练习范围。每次测验随机抽取50道题。",choose:"请选择正确的词语或表达。",back:"返回",all:"全部混合",w1:"仅第1周",w2:"仅第2周",w3:"仅第3周",w12:"第1周＋第2周",w23:"第2周＋第3周",count:"道题可供抽取"},
    "zh-TW":{subject:"語彙",title:"語彙 · 新完全マスター",intro:"選擇練習範圍。每次測驗隨機抽出50題。",choose:"請選擇正確的詞語或表達。",back:"返回",all:"全部混合",w1:"僅第1週",w2:"僅第2週",w3:"僅第3週",w12:"第1週＋第2週",w23:"第2週＋第3週",count:"題可供抽選"},
    ko:{subject:"語彙",title:"語彙 · 新完全マスター",intro:"연습할 범위를 선택하세요. 매번 50문제를 무작위로 출제합니다.",choose:"알맞은 단어 또는 표현을 고르세요.",back:"뒤로",all:"전체 섞기",w1:"1주차만",w2:"2주차만",w3:"3주차만",w12:"1주차 + 2주차",w23:"2주차 + 3주차",count:"문제"},
    es:{subject:"語彙",title:"語彙 · 新完全マスター",intro:"Elige el contenido que quieres practicar. Cada prueba contiene 50 preguntas aleatorias.",choose:"Elige la palabra o expresión correcta.",back:"Volver",all:"Todo mezclado",w1:"Solo semana 1",w2:"Solo semana 2",w3:"Solo semana 3",w12:"Semanas 1 + 2",w23:"Semanas 2 + 3",count:"preguntas disponibles"},
    it:{subject:"語彙",title:"語彙 · 新完全マスター",intro:"Scegli il contenuto da esercitare. Ogni test contiene 50 domande casuali.",choose:"Scegli la parola o l'espressione corretta.",back:"Indietro",all:"Tutto mescolato",w1:"Solo settimana 1",w2:"Solo settimana 2",w3:"Solo settimana 3",w12:"Settimane 1 + 2",w23:"Settimane 2 + 3",count:"domande disponibili"},
    ne:{subject:"語彙",title:"語彙 · 新完全マスター",intro:"अभ्यास गर्ने दायरा छान्नुहोस्। प्रत्येक परीक्षामा ५० अनियमित प्रश्न हुन्छन्।",choose:"सही शब्द वा अभिव्यक्ति छान्नुहोस्।",back:"पछाडि",all:"सबै मिसाएर",w1:"पहिलो हप्ता मात्र",w2:"दोस्रो हप्ता मात्र",w3:"तेस्रो हप्ता मात्र",w12:"पहिलो + दोस्रो हप्ता",w23:"दोस्रो + तेस्रो हप्ता",count:"प्रश्न उपलब्ध"},
    my:{subject:"語彙",title:"語彙 · 新完全マスター",intro:"လေ့ကျင့်မည့် အပိုင်းကို ရွေးပါ။ စာမေးပွဲတစ်ကြိမ်လျှင် ကျပန်းမေးခွန်း ၅၀ ပါဝင်သည်။",choose:"မှန်ကန်သော စကားလုံး သို့မဟုတ် အသုံးအနှုန်းကို ရွေးပါ။",back:"နောက်သို့",all:"အားလုံး ရောနှောရန်",w1:"ပထမအပတ်သာ",w2:"ဒုတိယအပတ်သာ",w3:"တတိယအပတ်သာ",w12:"ပထမ + ဒုတိယအပတ်",w23:"ဒုတိယ + တတိယအပတ်",count:"မေးခွန်း ရရှိနိုင်သည်"},
    fr:{subject:"語彙",title:"語彙 · 新完全マスター",intro:"Choisis le contenu à réviser. Chaque test comporte 50 questions tirées au hasard.",choose:"Choisis le mot ou l’expression correcte",back:"Retour",all:"Tout mélangé",w1:"Semaine 1 uniquement",w2:"Semaine 2 uniquement",w3:"Semaine 3 uniquement",w12:"Semaines 1 + 2",w23:"Semaines 2 + 3",count:"questions dans la banque"},
    en:{subject:"語彙",title:"語彙 · 新完全マスター",intro:"Choose what you want to practise. Each test contains 50 randomly selected questions.",choose:"Choose the correct word or expression",back:"Back",all:"All weeks mixed",w1:"Week 1 only",w2:"Week 2 only",w3:"Week 3 only",w12:"Weeks 1 + 2",w23:"Weeks 2 + 3",count:"questions available"},
    be:{subject:"語彙",title:"語彙 · 新完全マスター",intro:"Выберы, што хочаш паўтарыць. Кожны тэст змяшчае 50 выпадковых пытанняў.",choose:"Выберы правільнае слова або выраз.",back:"Назад",all:"Усе тыдні разам",w1:"Толькі 1-ы тыдзень",w2:"Толькі 2-і тыдзень",w3:"Толькі 3-і тыдзень",w12:"1-ы + 2-і тыдні",w23:"2-і + 3-і тыдні",count:"пытанняў даступна"}
  };
  const lang=()=>document.getElementById("language-select")?.value||"fr";
  const L=()=>labels[lang()]||labels.fr;
  const ui={
    vi:{intro:"Chọn chính xác những ngày muốn ôn tập và tạo bài luyện tập.",selectAll:"Chọn tất cả",clearAll:"Bỏ chọn tất cả",week:"Tuần",day:"Ngày",questions:"câu hỏi",selected:"ngày đã chọn",format:"ĐỊNH DẠNG BÀI LUYỆN",countTitle:"Số câu hỏi",countHelp:"Chọn độ dài bài luyện tập.",start:"Bắt đầu"},
    "zh-CN":{intro:"准确选择要复习的日期并创建练习。",selectAll:"全选",clearAll:"取消全选",week:"第",day:"第",questions:"道题",selected:"天已选",format:"练习形式",countTitle:"题目数量",countHelp:"选择练习长度。",start:"开始"},
    "zh-TW":{intro:"選擇要複習的日期並建立練習。",selectAll:"全選",clearAll:"取消全選",week:"第",day:"第",questions:"題",selected:"天已選",format:"練習形式",countTitle:"題目數量",countHelp:"選擇練習長度。",start:"開始"},
    ko:{intro:"복습할 날짜를 선택하고 학습 세션을 구성하세요.",selectAll:"전체 선택",clearAll:"전체 해제",week:"주차",day:"일차",questions:"문제",selected:"일 선택됨",format:"학습 세션 형식",countTitle:"문제 수",countHelp:"연습할 문제 수를 선택하세요.",start:"시작"},
    es:{intro:"Selecciona los días que quieres repasar y prepara tu sesión.",selectAll:"Seleccionar todo",clearAll:"Deseleccionar todo",week:"Semana",day:"Día",questions:"preguntas",selected:"días seleccionados",format:"FORMATO DE SESIÓN",countTitle:"Número de preguntas",countHelp:"Elige la duración de tu práctica.",start:"Empezar"},
    it:{intro:"Seleziona i giorni da ripassare e prepara la tua sessione.",selectAll:"Seleziona tutto",clearAll:"Deseleziona tutto",week:"Settimana",day:"Giorno",questions:"domande",selected:"giorni selezionati",format:"FORMATO DELLA SESSIONE",countTitle:"Numero di domande",countHelp:"Scegli la durata dell'esercitazione.",start:"Inizia"},
    ne:{intro:"पुनरावृत्ति गर्न चाहेका दिन छानेर अभ्यास सत्र तयार गर्नुहोस्।",selectAll:"सबै छान्नुहोस्",clearAll:"सबै हटाउनुहोस्",week:"हप्ता",day:"दिन",questions:"प्रश्न",selected:"दिन छानिएका",format:"अभ्यास सत्रको ढाँचा",countTitle:"प्रश्न संख्या",countHelp:"अभ्यासको लम्बाइ छान्नुहोस्।",start:"सुरु गर्नुहोस्"},
    my:{intro:"ပြန်လည်လေ့လာလိုသော ရက်များကို ရွေးချယ်ပြီး လေ့ကျင့်မှုကို စီစဉ်ပါ။",selectAll:"အားလုံးရွေးရန်",clearAll:"အားလုံးဖြုတ်ရန်",week:"အပတ်",day:"ရက်",questions:"မေးခွန်း",selected:"ရက် ရွေးထားသည်",format:"လေ့ကျင့်မှု ပုံစံ",countTitle:"မေးခွန်းအရေအတွက်",countHelp:"လေ့ကျင့်မည့် အရှည်ကို ရွေးပါ။",start:"စတင်ရန်"},
    fr:{intro:"Choisis précisément les jours à réviser et compose ta session.",selectAll:"Tout sélectionner",clearAll:"Tout désélectionner",week:"Semaine",day:"Jour",questions:"questions",selected:"jours sélectionnés",format:"FORMAT DE SESSION",countTitle:"Nombre de questions",countHelp:"Choisis la longueur de ton entraînement.",start:"Commencer"},
    en:{intro:"Select the days you want to review and build your session.",selectAll:"Select all",clearAll:"Clear selection",week:"Week",day:"Day",questions:"questions",selected:"days selected",format:"SESSION FORMAT",countTitle:"Number of questions",countHelp:"Choose the length of your practice session.",start:"Start"},
    be:{intro:"Выберы дні для паўтарэння і складзі вучэбную сесію.",selectAll:"Выбраць усё",clearAll:"Зняць выбар",week:"Тыдзень",day:"Дзень",questions:"пытанняў",selected:"дзён выбрана",format:"ФАРМАТ СЕСІІ",countTitle:"Колькасць пытанняў",countHelp:"Выберы працягласць практыкавання.",start:"Пачаць"}
  };
  const U=()=>ui[lang()]||ui.fr;

  const dayKeys=[...new Set(data.questions.map(q=>q.week+"-"+q.day))].sort((a,b)=>{const [aw,ad]=a.split("-").map(Number),[bw,bd]=b.split("-").map(Number);return aw-bw||ad-bd;});const selectedDays=new Set();let questionCount=25;
  const applyLabels=()=>{
    const l=L(),u=U(),set=(id,value)=>{const el=document.getElementById(id);if(el)el.textContent=value;};
    set("vocabulary-kicker","語彙 · "+l.subject);
    set("vocabulary-heading",l.title);
    set("vocabulary-intro",u.intro);
    set("vocabulary-back",l.back);
    const grid=document.getElementById("vocabulary-categories"),host=document.getElementById("vocabulary-day-selector");
    if(!grid||!host)return;
    grid.innerHTML="";
    const weekSections=[1,2,3].map(week=>{
      const days=dayKeys.filter(key=>Number(key.split("-")[0])===week);
      const cards=days.map(key=>{
        const [w,d]=key.split("-").map(Number);
        const count=data.questions.filter(q=>q.week===w&&q.day===d).length;
        const active=selectedDays.has(key);
        const dayLabel=u.day+d+(lang().startsWith("zh")?"天":"");
        return "<button type=\"button\" class=\"vocab-day-card"+(active?" selected":"")+"\" data-vocab-day=\""+key+"\" aria-pressed=\""+active+"\"><strong>"+dayLabel+"</strong><small>"+count+" "+u.questions+"</small></button>";
      }).join("");
      const weekLabel=u.week+(lang()==="zh-CN"?week+"周":(lang()==="zh-TW"?week+"週":" "+week));
      return "<section class=\"vocab-week-panel\"><h2>"+weekLabel+"</h2><div class=\"vocab-day-grid\">"+cards+"</div></section>";
    }).join("");
    const sizeOptions=[25,50,75,100].map(n=>"<button type=\"button\" data-vocab-size=\""+n+"\" class=\""+(questionCount===n?"selected":"")+"\"><strong>"+n+"</strong></button>").join("");
    host.innerHTML="<div class=\"vocab-selection-tools\"><button type=\"button\" id=\"vocab-select-all\">"+u.selectAll+"</button><button type=\"button\" id=\"vocab-clear-all\">"+u.clearAll+"</button></div>"+weekSections+
      "<div class=\"n2-session-panel\"><div class=\"n2-session-copy\"><p class=\"n2-section-kicker\">"+u.format+"</p><h2>"+u.countTitle+"</h2><p>"+u.countHelp+"</p></div><div class=\"n2-size-options\">"+sizeOptions+
      "</div><div class=\"vocab-selection-footer\"><p>"+selectedDays.size+" "+u.selected+"</p><button id=\"vocab-start\" class=\"n2-start-btn\" type=\"button\" "+(selectedDays.size?"":"disabled")+">"+u.start+" · "+questionCount+" "+u.questions+" →</button></div></div>";
    host.querySelectorAll("[data-vocab-day]").forEach(btn=>btn.addEventListener("click",()=>{
      const key=btn.dataset.vocabDay;
      selectedDays.has(key)?selectedDays.delete(key):selectedDays.add(key);
      applyLabels();
    }));
    host.querySelector("#vocab-select-all")?.addEventListener("click",()=>{dayKeys.forEach(key=>selectedDays.add(key));applyLabels();});
    host.querySelector("#vocab-clear-all")?.addEventListener("click",()=>{selectedDays.clear();applyLabels();});
    host.querySelectorAll("[data-vocab-size]").forEach(btn=>btn.addEventListener("click",()=>{questionCount=Number(btn.dataset.vocabSize);applyLabels();}));
    host.querySelector("#vocab-start")?.addEventListener("click",async()=>{
      const pool=data.questions.map((q,index)=>({q,index})).filter(item=>selectedDays.has(item.q.week+"-"+item.q.day)).map(item=>item.index);
      if(!pool.length)return;
      try{
        const bootstrap=window.KOTOBA_CANONICAL_BROWSER_BOOTSTRAP;
        if(bootstrap&&typeof bootstrap.initializeCanonicalBanks==="function"){
          const result=await bootstrap.initializeCanonicalBanks();
          const records=new Map(result.banks[3].map(record=>[record.provenance.sourceId,record]));
          pool.forEach(index=>{
            const question=data.questions[index],record=records.get(question.id);
            if(!record||record.source.prompt!==question.prompt||!Array.isArray(question.choices)||
              !Number.isInteger(question.answer)||question.answer<0||question.answer>=question.choices.length)return;
            const correct=record.choices.find(choice=>choice.id===record.answer.choiceId)?.text;
            const texts=record.choices.map(choice=>choice.text);
            if(typeof correct!=="string"||question.choices.length!==texts.length||
              texts.some(text=>question.choices.filter(value=>value===text).length!==1)||
              question.choices[question.answer]!==correct)return;
            question._canonicalQuestionId=record.id;
          });
        }
      }catch(error){console.warn("[KOToba-01] Vocabulary canonical identity unavailable; keeping legacy question data",error);}
      window.ACTIVE_QUIZ_DATA=data;
      window.ACTIVE_VOCABULARY_LABEL=l.subject;
      window.ACTIVE_VOCABULARY_CATEGORY=[...selectedDays].join(",");
      const selector=document.getElementById("language-select");
      if(selector)window.ACTIVE_VOCABULARY_LANGUAGE=selector.value||"fr";
      startSession("classic",pool,Math.min(questionCount,pool.length));
    });
  };
  const restartLabels={vi:"Bắt đầu lại phiên","zh-CN":"重新开始本次练习","zh-TW":"重新開始本次練習",ko:"세션 다시 시작",es:"Reiniciar la sesión",it:"Ricomincia la sessione",ne:"सत्र फेरि सुरु गर्नुहोस्",my:"လေ့ကျင့်မှုကို ပြန်စပါ",fr:"Recommencer la session",en:"Restart session",be:"Пачаць сесію нанова"};
  const categoryCopy={
    vi:{all:"Tất cả các tuần",w1:"Chỉ tuần 1",w2:"Chỉ tuần 2",w3:"Chỉ tuần 3",w12:"Tuần 1 + 2",w23:"Tuần 2 + 3",custom:"Các ngày đã chọn"},
    "zh-CN":{all:"全部周次",w1:"仅第1周",w2:"仅第2周",w3:"仅第3周",w12:"第1周＋第2周",w23:"第2周＋第3周",custom:"自选日期"},
    "zh-TW":{all:"所有週次",w1:"僅第1週",w2:"僅第2週",w3:"僅第3週",w12:"第1週＋第2週",w23:"第2週＋第3週",custom:"自選日期"},
    ko:{all:"전체 주차",w1:"1주차",w2:"2주차",w3:"3주차",w12:"1·2주차",w23:"2·3주차",custom:"선택한 날짜"},
    es:{all:"Todas las semanas",w1:"Solo semana 1",w2:"Solo semana 2",w3:"Solo semana 3",w12:"Semanas 1 + 2",w23:"Semanas 2 + 3",custom:"Días seleccionados"},
    it:{all:"Tutte le settimane",w1:"Solo settimana 1",w2:"Solo settimana 2",w3:"Solo settimana 3",w12:"Settimane 1 + 2",w23:"Settimane 2 + 3",custom:"Giorni selezionati"},
    ne:{all:"सबै हप्ता",w1:"पहिलो हप्ता",w2:"दोस्रो हप्ता",w3:"तेस्रो हप्ता",w12:"पहिलो + दोस्रो हप्ता",w23:"दोस्रो + तेस्रो हप्ता",custom:"छानिएका दिन"},
    my:{all:"အပတ်အားလုံး",w1:"ပထမအပတ်",w2:"ဒုတိယအပတ်",w3:"တတိယအပတ်",w12:"ပထမ + ဒုတိယအပတ်",w23:"ဒုတိယ + တတိယအပတ်",custom:"ရွေးထားသောရက်များ"},
    fr:{all:"Toutes les semaines",w1:"Semaine 1 uniquement",w2:"Semaine 2 uniquement",w3:"Semaine 3 uniquement",w12:"Semaines 1 + 2",w23:"Semaines 2 + 3",custom:"Jours sélectionnés"},
    en:{all:"All weeks",w1:"Week 1 only",w2:"Week 2 only",w3:"Week 3 only",w12:"Weeks 1 + 2",w23:"Weeks 2 + 3",custom:"Selected days"},
    be:{all:"Усе тыдні",w1:"Толькі 1-ы тыдзень",w2:"Толькі 2-і тыдзень",w3:"Толькі 3-і тыдзень",w12:"1-ы + 2-і тыдні",w23:"2-і + 3-і тыдні",custom:"Выбраныя дні"}
  };
  const resultCopy={
    vi:{title:"Kết quả từ vựng",partial:"Kết quả từ vựng tạm thời",weeks:"Kết quả theo tuần"},
    "zh-CN":{title:"词汇学习结果",partial:"词汇阶段性结果",weeks:"每周学习结果"},
    "zh-TW":{title:"詞彙學習結果",partial:"詞彙階段性結果",weeks:"每週學習結果"},
    ko:{title:"어휘 학습 결과",partial:"어휘 중간 결과",weeks:"주차별 결과"},
    es:{title:"Resultados de vocabulario",partial:"Resultados provisionales de vocabulario",weeks:"Resultados por semana"},
    it:{title:"Risultati di vocabolario",partial:"Risultati provvisori di vocabolario",weeks:"Risultati per settimana"},
    ne:{title:"शब्दावलीको नतिजा",partial:"शब्दावलीको प्रारम्भिक नतिजा",weeks:"हप्ताअनुसार नतिजा"},
    my:{title:"ဝေါဟာရလေ့လာမှု ရလဒ်",partial:"ဝေါဟာရလေ့လာမှု ယာယီရလဒ်",weeks:"အပတ်အလိုက် ရလဒ်"},
    fr:{title:"Bilan du vocabulaire",partial:"Bilan provisoire du vocabulaire",weeks:"Résultats par semaine"},
    en:{title:"Vocabulary results",partial:"Interim vocabulary results",weeks:"Results by week"},
    be:{title:"Вынікі вывучэння лексікі",partial:"Папярэднія вынікі вывучэння лексікі",weeks:"Вынікі па тыднях"}
  };
  window.VOCABULARY_UI_LABELS=Object.fromEntries(Object.entries(labels).map(([language,l])=>[language,{subject:l.subject,choose:l.choose,restart:restartLabels[language],categories:categoryCopy[language],week:ui[language].week,custom:categoryCopy[language].custom,resultTitle:resultCopy[language].title,partialResultTitle:resultCopy[language].partial,resultsByWeek:resultCopy[language].weeks}]));
  document.getElementById("dashboard-vocabulary")?.addEventListener("click",()=>{
    window.ACTIVE_QUIZ_DATA=data;applyLabels();screen("vocabulary");
  });
  document.getElementById("vocabulary-back")?.addEventListener("click",()=>screen("dashboard"));
  document.getElementById("language-select")?.addEventListener("change",applyLabels);
  document.getElementById("settings-language-select")?.addEventListener("change",applyLabels);
  applyLabels();
})();