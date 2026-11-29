"use strict";
(() => {
  const data = window.VOCABULARY_QUIZ_DATA;
  if (!data || !Array.isArray(data.questions)) return;

  // Stable per-question option shuffle: the correct answer position varies,
  // while remaining identical after a reload so saved sessions stay valid.
  const hash = value => {
    let h = 2166136261;
    for (let i = 0; i < value.length; i++) { h ^= value.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  };
  data.questions.forEach(question => {
    if (question.optionsShuffled) return;
    const original = question.choices.map((choice, index) => ({choice, correct:index===question.answer, key:hash(question.id+"|"+choice)}));
    original.sort((a,b)=>a.key-b.key);
    question.choices = original.map(item=>item.choice);
    question.answer = original.findIndex(item=>item.correct);
    question.optionsShuffled = true;
  });

  const labels = {
    vi:["Tuần","Ngày","Cả tuần","Toàn bộ từ vựng","Chọn một ngày để bắt đầu.","Từ vựng · 新完全マスター","Chọn tuần hoặc ngày để luyện tập.","Quay lại","câu hỏi","Từ vựng"],
    "zh-CN":["第","天","整周练习","全部词汇","选择一天开始练习。","词汇 · 新完全マスター","选择一周或一天开始练习。","返回","道题","词汇"],
    "zh-TW":["第","天","整週練習","全部詞彙","選擇一天開始練習。","詞彙 · 新完全マスター","選擇一週或一天開始練習。","返回","題","詞彙"],
    ko:["주차","일차","한 주 전체","전체 어휘","하루를 선택해 시작하세요.","어휘 · 新完全マスター","주 또는 날짜를 선택해 연습을 시작하세요.","뒤로","문제","어휘"],
    es:["Semana","Día","Toda la semana","Todo el vocabulario","Elige un día para empezar.","Vocabulario · 新完全マスター","Elige una semana o un día para practicar.","Volver","preguntas","Vocabulario"],
    it:["Settimana","Giorno","Tutta la settimana","Tutto il vocabolario","Scegli un giorno per iniziare.","Vocabolario · 新完全マスター","Scegli una settimana o un giorno per esercitarti.","Indietro","domande","Vocabolario"],
    ne:["हप्ता","दिन","पूरै हप्ता","सबै शब्दावली","सुरु गर्न एक दिन छान्नुहोस्।","शब्दावली · 新完全マスター","अभ्यास गर्न हप्ता वा दिन छान्नुहोस्।","पछाडि","प्रश्न","शब्दावली"],
    my:["အပတ်","ရက်","တစ်ပတ်လုံး","ဝေါဟာရအားလုံး","စတင်ရန် တစ်ရက်ရွေးပါ။","ဝေါဟာရ · 新完全マスター","လေ့ကျင့်ရန် အပတ် သို့မဟုတ် ရက်ကို ရွေးပါ။","နောက်သို့","မေးခွန်း","ဝေါဟာရ"],
    fr:["Semaine","Jour","Toute la semaine","Tout le vocabulaire","Choisis une journée pour commencer.","Vocabulaire · 新完全マスター","Choisis une semaine ou une journée pour t’entraîner.","Retour","questions","Vocabulaire"],
    en:["Week","Day","Entire week","All vocabulary","Choose a day to begin.","Vocabulary · 新完全マスター","Choose a week or a day to practise.","Back","questions","Vocabulary"],
    be:["Тыдзень","Дзень","Увесь тыдзень","Увесь слоўнік","Выберы дзень, каб пачаць.","Слоўнік · 新完全マスター","Выберы тыдзень або дзень для практыкі.","Назад","пытанняў","Слоўнік"]
  };
  const weekTitles = {
    1:"楽しく暮らしていますか？",2:"仕事は順調ですか？",3:"いろいろ表現しましょう"
  };
  const dayTitles = {
    "1-1":"アパートを探しています","1-2":"引っ越しは大変です","1-3":"友人を招きました","1-4":"家事・子育ては大変です","1-5":"夏休みを海で過ごしています","1-6":"お金を使いすぎました",
    "2-1":"仕事を探しています","2-2":"仕事をしています①","2-3":"仕事をしています②","2-4":"パソコンを使っています①","2-5":"パソコンを使っています②","2-6":"パソコンを使っています③",
    "3-1":"どんな人ですか？","3-2":"どんな様子ですか？","3-3":"どんな動作ですか？","3-4":"どんな気持ち・態度ですか？①","3-5":"どんな気持ち・態度ですか？②","3-6":"体の具合はどうですか？"
  };
  let selectedWeek = 1;
  const lang = () => document.getElementById("language-select")?.value || "fr";
  const L = () => labels[lang()] || labels.fr;
  window.VOCABULARY_UI_LABELS = {
    vi:{subject:"Từ vựng",choose:"Chọn từ hoặc cụm từ đúng",restart:"Bắt đầu lại phiên"},
    "zh-CN":{subject:"词汇",choose:"请选择正确的词语或表达。",restart:"重新开始本次练习"},
    "zh-TW":{subject:"詞彙",choose:"請選擇正確的詞語或表達。",restart:"重新開始本次練習"},
    ko:{subject:"어휘",choose:"알맞은 단어 또는 표현을 고르세요.",restart:"세션 다시 시작"},
    es:{subject:"Vocabulario",choose:"Elige la palabra o expresión correcta.",restart:"Reiniciar la sesión"},
    it:{subject:"Vocabolario",choose:"Scegli la parola o l'espressione corretta.",restart:"Ricomincia la sessione"},
    ne:{subject:"शब्दावली",choose:"सही शब्द वा अभिव्यक्ति छान्नुहोस्।",restart:"सत्र फेरि सुरु गर्नुहोस्"},
    my:{subject:"ဝေါဟာရ",choose:"မှန်ကန်သော စကားလုံး သို့မဟုတ် အသုံးအနှုန်းကို ရွေးပါ။",restart:"လေ့ကျင့်မှုကို ပြန်စပါ"},
    fr:{subject:"Vocabulaire",choose:"Choisis le mot ou l’expression correcte",restart:"Recommencer la session"},
    en:{subject:"Vocabulary",choose:"Choose the correct word or expression",restart:"Restart session"},
    be:{subject:"Слоўнік",choose:"Выберы правільнае слова або выраз.",restart:"Пачаць сесію нанова"}
  };
  const weekGrid = document.getElementById("vocabulary-week-grid");
  const dayGrid = document.getElementById("vocabulary-day-grid");

  function start(week, day) {
    window.ACTIVE_QUIZ_DATA = data;
    const indices = data.questions.map((q,i)=>({q,i})).filter(x=>(week==null||x.q.week===week)&&(day==null||x.q.day===day)).map(x=>x.i);
    if (!indices.length) { alert("Aucune question trouvée pour cette sélection."); return; }
    const selector=document.getElementById("language-select");
    if(selector) window.ACTIVE_VOCABULARY_LANGUAGE=selector.value||"fr";
    startSession("classic", indices);
  }
  function renderWeeks() {
    const l=L();
    const kicker=document.getElementById("vocabulary-kicker"),heading=document.getElementById("vocabulary-heading"),intro=document.getElementById("vocabulary-intro"),back=document.getElementById("vocabulary-back");
    if(kicker)kicker.textContent="語彙 · "+l[9];if(heading)heading.textContent=l[5];if(intro)intro.textContent=l[6];if(back)back.textContent=l[7];
    weekGrid.innerHTML = [1,2,3].map(w=>'<button class="subject-card vocab-week-card" type="button" data-vocab-week="'+w+'"><span class="subject-icon"><b>'+w+'</b><span>週</span></span><span class="subject-copy"><strong>'+l[0]+' '+w+' · '+weekTitles[w]+'</strong><small>'+data.questions.filter(q=>q.week===w).length+' '+l[8]+'</small></span><span class="subject-arrow">→</span></button>').join("")+
      '<button class="subject-card vocab-week-card" type="button" data-vocab-all="true"><span class="subject-icon"><b>606</b><span>語彙</span></span><span class="subject-copy"><strong>'+l[3]+'</strong><small>'+data.questions.length+' '+l[8]+'</small></span><span class="subject-arrow">→</span></button>';
    dayGrid.innerHTML='<p class="muted">'+l[4]+'</p>';
  }
  function renderDays() {
    const l=L();
    const days=[1,2,3,4,5,6];
    dayGrid.innerHTML='<div class="section-heading"><h2>'+weekTitles[selectedWeek]+'</h2><p class="muted">'+l[0]+' '+selectedWeek+'</p></div>'+
      '<button class="primary-btn" type="button" data-vocab-start-week="'+selectedWeek+'">'+l[2]+'</button>'+
      '<div class="subject-grid">'+days.map(d=>{
        const count=data.questions.filter(q=>q.week===selectedWeek&&q.day===d).length;
        return '<button class="subject-card vocab-day-card" type="button" data-vocab-day="'+d+'"><span class="subject-icon"><b>'+String(d).padStart(2,"0")+'</b><span>日</span></span><span class="subject-copy"><strong>'+l[1]+' '+d+' · '+dayTitles[selectedWeek+"-"+d]+'</strong><small>'+count+' '+l[8]+'</small></span><span class="subject-arrow">→</span></button>';
      }).join("")+'</div>';
  }
  document.getElementById("subject-vocabulary")?.addEventListener("click",()=>{
    selectedWeek=1;renderWeeks();screen("vocabulary");
  });
  document.getElementById("subject-grammar")?.addEventListener("click",()=>{window.ACTIVE_QUIZ_DATA=window.GRAMMAR_QUIZ_DATA;});
  document.getElementById("vocabulary-back")?.addEventListener("click",()=>screen("subject"));
  weekGrid?.addEventListener("click",event=>{
    const all=event.target.closest("[data-vocab-all]");
    const week=event.target.closest("[data-vocab-week]");
    if(all){start(null,null);return;}
    if(week){selectedWeek=Number(week.dataset.vocabWeek);renderDays();}
  });
  dayGrid?.addEventListener("click",event=>{
    const all=event.target.closest("[data-vocab-start-week]");
    const day=event.target.closest("[data-vocab-day]");
    if(all){start(Number(all.dataset.vocabStartWeek),null);return;}
    if(day)start(selectedWeek,Number(day.dataset.vocabDay));
  });
  document.getElementById("settings-language-select")?.addEventListener("change",renderWeeks);
  document.getElementById("language-select")?.addEventListener("change",renderWeeks);
  renderWeeks();
})();
