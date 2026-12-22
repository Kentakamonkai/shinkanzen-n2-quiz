"use strict";
(() => {
  const root = document.getElementById("screen-onboarding-intro");
  if (!root) return;
  // Keep the original CTA node: onboarding.js attaches its progression handler to this exact element.
  const onboardingNextButton = root.querySelector("#onboarding-intro-next");
  const copy = {
    fr:{eyebrow:"TON ESPACE DE PRÉPARATION",title:"Tous les examens de 中級1 et 中級2, au même endroit.",lead:"Un espace complet pour revoir les cinq matières, t’entraîner à ton rythme et arriver prêt aux examens.",semester:"TON PROGRAMME",available:"CONTENU DU SEMESTRE",locked:"À venir · accès après déverrouillage",questions:"questions d’entraînement",n2:"Grammaire de niveau N2 et structures à maîtriser.",n3:"Consolide les bases et les points de grammaire N3.",theme:"Vocabulaire, grammaire et kanji organisés par thème.",vocab:"Développe ton vocabulaire avec des exercices contextualisés.",kanji:"Entraîne-toi à reconnaître, écrire et lire les kanji.",cta:"Découvrir mon espace de révision",note:"Les contenus de 中級2 apparaîtront dès leur déverrouillage."},
    en:{eyebrow:"YOUR EXAM PREPARATION SPACE",title:"Every 中級1 and 中級2 exam, all in one place.",lead:"A complete space to review all five subjects, practise at your own pace and feel ready for your exams.",semester:"YOUR CURRICULUM",available:"SEMESTER CONTENT",locked:"Coming soon · available after unlock",questions:"practice questions",n2:"Master N2-level grammar and essential structures.",n3:"Strengthen your foundations and N3 grammar.",theme:"Vocabulary, grammar and kanji organised by theme.",vocab:"Build your vocabulary with contextual exercises.",kanji:"Practise recognising, writing and reading kanji.",cta:"Explore my study space",note:"中級2 content will appear as soon as it is unlocked."},
    vi:{eyebrow:"KHÔNG GIAN ÔN THI CỦA BẠN",title:"Ôn tất cả kỳ thi 中級1 và 中級2 tại một nơi.",lead:"Không gian học tập đầy đủ với năm môn học, giúp bạn ôn luyện theo tốc độ của mình và sẵn sàng cho kỳ thi.",semester:"CHƯƠNG TRÌNH HỌC",available:"NỘI DUNG HỌC KỲ",locked:"Sắp ra mắt · mở sau khi được mở khóa",questions:"câu hỏi luyện tập",n2:"Nắm vững ngữ pháp N2 và các cấu trúc quan trọng.",n3:"Củng cố nền tảng và ngữ pháp N3.",theme:"Từ vựng, ngữ pháp và kanji theo chủ đề.",vocab:"Mở rộng vốn từ qua các bài tập theo ngữ cảnh.",kanji:"Luyện nhận biết, viết và đọc kanji.",cta:"Khám phá không gian ôn tập",note:"Nội dung 中級2 sẽ xuất hiện ngay khi được mở khóa."},
    "zh-CN":{eyebrow:"你的考试复习空间",title:"在这里备考 中級1 和 中級2 的所有考试。",lead:"五大学习科目集中于一处，按照自己的节奏复习练习，从容迎接考试。",semester:"你的学习课程",available:"本学期内容",locked:"即将开放 · 解锁后即可使用",questions:"道练习题",n2:"掌握N2级语法和重要句型。",n3:"巩固基础与N3语法知识。",theme:"按主题整理的词汇、语法和汉字。",vocab:"通过结合语境的练习扩充词汇。",kanji:"练习识别、书写和阅读汉字。",cta:"进入我的复习空间",note:"中級2 的内容将在解锁后显示。"},
    "zh-TW":{eyebrow:"你的考試複習空間",title:"在這裡準備 中級1 和 中級2 的所有考試。",lead:"五大學習科目集中於一處，依照自己的步調複習練習，從容迎接考試。",semester:"你的學習課程",available:"本學期內容",locked:"即將開放 · 解鎖後即可使用",questions:"題練習題",n2:"掌握N2級文法和重要句型。",n3:"鞏固基礎與N3文法知識。",theme:"依主題整理的詞彙、文法和漢字。",vocab:"透過結合語境的練習擴充詞彙。",kanji:"練習辨識、書寫和閱讀漢字。",cta:"進入我的複習空間",note:"中級2 的內容將在解鎖後顯示。"},
    ko:{eyebrow:"나만의 시험 준비 공간",title:"中級1과 中級2의 모든 시험을 한곳에서 준비하세요.",lead:"다섯 과목을 한곳에서 원하는 속도로 복습하고 연습하며 시험을 준비할 수 있어요.",semester:"학습 과정",available:"이번 학기 학습 내용",locked:"공개 예정 · 잠금 해제 후 이용 가능",questions:"개의 연습 문제",n2:"N2 수준의 문법과 핵심 표현을 익혀 보세요.",n3:"기초와 N3 문법을 탄탄하게 다져 보세요.",theme:"주제별로 정리된 어휘, 문법, 한자.",vocab:"문맥을 활용한 문제로 어휘력을 키우세요.",kanji:"한자를 알아보고 쓰고 읽는 연습을 하세요.",cta:"복습 공간 둘러보기",note:"中級2 콘텐츠는 잠금 해제 후 표시됩니다."},
    es:{eyebrow:"TU ESPACIO DE PREPARACIÓN",title:"Todos los exámenes de 中級1 y 中級2, en un solo lugar.",lead:"Un espacio completo para repasar las cinco materias, practicar a tu ritmo y llegar preparado a los exámenes.",semester:"TU PROGRAMA",available:"CONTENIDO DEL SEMESTRE",locked:"Próximamente · disponible al desbloquearlo",questions:"preguntas de práctica",n2:"Domina la gramática N2 y sus estructuras esenciales.",n3:"Refuerza las bases y la gramática N3.",theme:"Vocabulario, gramática y kanji organizados por temas.",vocab:"Amplía tu vocabulario con ejercicios contextualizados.",kanji:"Practica el reconocimiento, la escritura y la lectura de kanji.",cta:"Explorar mi espacio de estudio",note:"El contenido de 中級2 aparecerá cuando se desbloquee."},
    it:{eyebrow:"IL TUO SPAZIO DI PREPARAZIONE",title:"Tutti gli esami di 中級1 e 中級2, in un unico posto.",lead:"Uno spazio completo per ripassare le cinque materie, esercitarti al tuo ritmo e arrivare preparato agli esami.",semester:"IL TUO PROGRAMMA",available:"CONTENUTI DEL SEMESTRE",locked:"Prossimamente · disponibile dopo lo sblocco",questions:"domande di esercitazione",n2:"Padroneggia la grammatica N2 e le strutture essenziali.",n3:"Rafforza le basi e la grammatica N3.",theme:"Vocabolario, grammatica e kanji organizzati per tema.",vocab:"Arricchisci il vocabolario con esercizi contestualizzati.",kanji:"Esercitati a riconoscere, scrivere e leggere i kanji.",cta:"Scopri il mio spazio di studio",note:"I contenuti di 中級2 appariranno dopo lo sblocco."},
    ne:{eyebrow:"तपाईंको परीक्षा तयारी स्थान",title:"中級1 र 中級2 का सबै परीक्षा एउटै ठाउँमा।",lead:"पाँचै विषय दोहोर्‍याउन, आफ्नै गतिमा अभ्यास गर्न र परीक्षाका लागि तयार हुन पूर्ण अध्ययन स्थान।",semester:"तपाईंको पाठ्यक्रम",available:"यस सत्रको सामग्री",locked:"छिट्टै उपलब्ध · अनलक भएपछि",questions:"अभ्यास प्रश्न",n2:"N2 व्याकरण र आवश्यक संरचनामा निपुण बन्नुहोस्।",n3:"आधार र N3 व्याकरणलाई बलियो बनाउनुहोस्।",theme:"विषयअनुसार व्यवस्थित शब्दावली, व्याकरण र कान्जी।",vocab:"सन्दर्भसहितका अभ्यासबाट शब्दावली बढाउनुहोस्।",kanji:"कान्जी चिन्ने, लेख्ने र पढ्ने अभ्यास गर्नुहोस्।",cta:"मेरो अध्ययन स्थान हेर्नुहोस्",note:"अनलक भएपछि 中級2 को सामग्री देखिनेछ।"},
    my:{eyebrow:"သင်၏ စာမေးပွဲပြင်ဆင်ရေးနေရာ",title:"中級1 နှင့် 中級2 စာမေးပွဲအားလုံးကို တစ်နေရာတည်းတွင် ပြင်ဆင်ပါ။",lead:"ဘာသာရပ်ငါးခုလုံးကို ပြန်လည်လေ့လာပြီး ကိုယ့်အရှိန်အဟုန်ဖြင့် လေ့ကျင့်ကာ စာမေးပွဲအတွက် အသင့်ဖြစ်စေမည့် နေရာတစ်ခု။",semester:"သင်၏ သင်ရိုးညွှန်းတမ်း",available:"ဤစာသင်ကာလ၏ အကြောင်းအရာ",locked:"မကြာမီ · လော့ခ်ဖွင့်ပြီးနောက် အသုံးပြုနိုင်သည်",questions:"လေ့ကျင့်ခန်းမေးခွန်း",n2:"N2 အဆင့် သဒ္ဒါနှင့် အရေးကြီးသော ပုံစံများကို လေ့လာပါ။",n3:"အခြေခံနှင့် N3 သဒ္ဒါကို ခိုင်မာစေပါ။",theme:"ခေါင်းစဉ်အလိုက် စုစည်းထားသော ဝေါဟာရ၊ သဒ္ဒါနှင့် ခန်းဂျိ။",vocab:"အကြောင်းအရာအလိုက် လေ့ကျင့်ခန်းများဖြင့် ဝေါဟာရတိုးတက်စေပါ။",kanji:"ခန်းဂျိကို မှတ်မိ၊ ရေးသား၊ ဖတ်ရှုရန် လေ့ကျင့်ပါ။",cta:"လေ့လာရေးနေရာကို ကြည့်ရန်",note:"လော့ခ်ဖွင့်ပြီးသည်နှင့် 中級2 အကြောင်းအရာများ ပေါ်လာပါမည်။"},
    be:{eyebrow:"ТВАЯ ПРАСТОРА ПАДРЫХТОЎКІ",title:"Усе экзамены 中級1 і 中級2 у адным месцы.",lead:"Поўная прастора для паўтарэння пяці прадметаў і практыкі ў сваім тэмпе перад экзаменамі.",semester:"ТВАЯ ПРАГРАМА",available:"МАТЭРЫЯЛЫ СЕМЕСТРА",locked:"Хутка · будзе даступна пасля разблакіроўкі",questions:"пытанняў для практыкі",n2:"Вывучай граматыку N2 і важныя канструкцыі.",n3:"Умацоўвай асновы і граматыку N3.",theme:"Лексіка, граматыка і кандзі, упарадкаваныя паводле тэм.",vocab:"Пашырай слоўнікавы запас з кантэкстнымі практыкаваннямі.",kanji:"Трэніруйся распазнаваць, пісаць і чытаць кандзі.",cta:"Адкрыць маю прастору для вучобы",note:"Матэрыялы 中級2 з'явяцца пасля разблакіроўкі."}
  };
  const subjects=[["n2","文法N2","文","n2"],["n3","文法N3","文","n3"],["theme","テーマ別","章","theme"],["vocab","語彙","語","vocab"],["kanji","漢字","漢","kanji"]];
  const getLang=()=>{try{return localStorage.getItem("shinkanzenN2Language")||"fr";}catch(_){return "fr";}};
  const countQuestions=()=>{
    const n2=window.GRAMMAR_QUIZ_DATA?.questions?.length||window.GRAMMAR_QUIZ_DATA?.length||0;
    const n3=window.N3_QUIZ_DATA?.questions?.length||Object.values(window.N3_QUIZ_DATA?.blocks||{}).reduce((sum,b)=>sum+(Array.isArray(b.templates)?b.templates.length:0),0)+(window.N3_MANUAL_QUESTIONS?.length||0);
    const vocab=window.VOCABULARY_QUIZ_DATA?.questions?.length||0;
    const theme=typeof window.getThemeBetsuQuestionCount==="function"?window.getThemeBetsuQuestionCount():null;
    const kanji=Array.isArray(window.KANJI_STUDY_DATA)?window.KANJI_STUDY_DATA.length:0;
    return {n2,n3,vocab,theme,kanji};
  };
  const render=()=>{
    const lang=getLang(),t=copy[lang]||copy.fr,counts=countQuestions();
    root.innerHTML=`
      <div class="intro-rebuild-shell">
        <header class="intro-rebuild-hero">
          <span class="intro-rebuild-kicker">${t.eyebrow}</span>
          <h1>${t.title}</h1><p>${t.lead}</p>
          <div class="intro-semester-pills"><span class="intro-pill intro-pill-live"><i></i>中級1</span><span class="intro-pill intro-pill-locked">中級2 <small>LOCKED</small></span></div>
        </header>
        <section class="intro-semester-section" aria-labelledby="intro-semester-title">
          <div class="intro-section-heading"><div><span>${t.semester}</span><h2 id="intro-semester-title">中級1</h2></div><small>${t.available}</small></div>
          <div class="intro-subject-grid">${subjects.map(([key,name,icon,desc])=>`<article class="intro-subject-card intro-subject-${key}"><div class="intro-card-top"><span class="intro-subject-icon" aria-hidden="true">${icon}</span><span class="intro-card-index">0${subjects.findIndex(s=>s[0]===key)+1}</span></div><h3 lang="ja">${name}</h3><p>${t[desc]}</p><div class="intro-card-count"><strong>${Number(counts[key]||0).toLocaleString(lang)}</strong><span>${t.questions}</span></div></article>`).join("")}</div>
        </section>
        <section class="intro-next-semester"><div class="intro-next-mark">中</div><div><span>${t.semester}</span><h2>中級2</h2><p>${t.note}</p></div><span class="intro-lock-mark" aria-label="${t.locked}">⌑</span></section>
        <button id="onboarding-intro-next" class="intro-rebuild-cta" type="button"><span>${t.cta}</span><b aria-hidden="true">→</b></button>
      </div>`;
    const renderedNextButton=root.querySelector("#onboarding-intro-next");
    if(onboardingNextButton && renderedNextButton){
      onboardingNextButton.className=renderedNextButton.className;
      onboardingNextButton.innerHTML=renderedNextButton.innerHTML;
      onboardingNextButton.type="button";
      renderedNextButton.replaceWith(onboardingNextButton);
    }
  };
  render();
  window.addEventListener("load",()=>{
    const total=typeof window.getThemeBetsuQuestionCount==="function"?window.getThemeBetsuQuestionCount():null;
    if(total!==null){const count=root.querySelector(".intro-subject-theme .intro-card-count strong");if(count)count.textContent=Number(total).toLocaleString(getLang());}
  },{once:true});
  document.getElementById("language-select")?.addEventListener("change",render);
  window.addEventListener("storage",event=>{if(event.key==="shinkanzenN2Language")render();});
  document.addEventListener("click",event=>{if(event.target.closest("[data-onboarding-lang]"))setTimeout(render,0);},true);
})();
