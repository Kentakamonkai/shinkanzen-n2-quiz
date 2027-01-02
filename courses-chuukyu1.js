(() => {
  "use strict";
  const root = document.getElementById("screen-courses");
  if (!root || root.dataset.courseHomeReady === "true") return;
  root.dataset.courseHomeReady = "true";

  const COPY = {
    fr: {
      title:"Cours",intro:"Choisis une matière pour consulter son contenu.",kanjiTitle:"漢字 — matière autonome",kanjiDesc:"773 fiches · mots, lectures et phrases d’exemple",kanjiIntro:"Organisation des fiches",step1:"Étape 1",step2a:"Étape 2 · 1–50",step2b:"Étape 2 · 51–100",step2c:"Étape 2 · 101–150",step2d:"Étape 2 · 151–200",step2e:"Étape 2 · 201–250",vocabTitle:"語彙 — matière autonome",vocabDesc:"606 questions · 3 semaines, 6 jours par semaine",vocabIntro:"Organisation par semaine",week1:"Semaine 1",week2:"Semaine 2",week3:"Semaine 3",n3Title:"文法 N3",n3Desc:"400 questions · chapitres 1 à 8 et bloc J",n2Title:"文法 N2",n2Desc:"440 questions · chapitres 1 à 8",chapters:"Chapitres",n2Legacy:"Ouvrir aussi le cours existant · Leçons 11 à 20",themeTitle:"テーマ別 — 語彙 / 文法 / 漢字",themeDesc:"381 entrées · chapitres 1 à 7",themeIntro:"Trois sous-parties dans chaque chapitre",note:"Les cinq matières sont indépendantes. Les contenus détaillés seront intégrés dans les étapes suivantes.",back:"← Retour à l’accueil"
    },
    en: {
      title:"Courses",intro:"Choose a subject to browse its contents.",kanjiTitle:"漢字 — standalone subject",kanjiDesc:"773 cards · words, readings and example sentences",kanjiIntro:"Card structure",step1:"Step 1",step2a:"Step 2 · 1–50",step2b:"Step 2 · 51–100",step2c:"Step 2 · 101–150",step2d:"Step 2 · 151–200",step2e:"Step 2 · 201–250",vocabTitle:"語彙 — standalone subject",vocabDesc:"606 questions · 3 weeks, 6 days per week",vocabIntro:"Organized by week",week1:"Week 1",week2:"Week 2",week3:"Week 3",n3Title:"文法 N3",n3Desc:"400 questions · chapters 1–8 and section J",n2Title:"文法 N2",n2Desc:"440 questions · chapters 1–8",chapters:"Chapters",n2Legacy:"Also open the existing course · Lessons 11–20",themeTitle:"テーマ別 — 語彙 / 文法 / 漢字",themeDesc:"381 entries · chapters 1–7",themeIntro:"Three sections in each chapter",note:"The five subjects are independent. Detailed learning content will be added in the next steps.",back:"← Back to home"
    },
    vi: {
      title:"Bài học",intro:"Chọn một môn học để xem nội dung.",kanjiTitle:"漢字 — môn học riêng",kanjiDesc:"773 thẻ · từ vựng, cách đọc và câu ví dụ",kanjiIntro:"Cấu trúc thẻ",step1:"Bước 1",step2a:"Bước 2 · 1–50",step2b:"Bước 2 · 51–100",step2c:"Bước 2 · 101–150",step2d:"Bước 2 · 151–200",step2e:"Bước 2 · 201–250",vocabTitle:"語彙 — môn học riêng",vocabDesc:"606 câu hỏi · 3 tuần, mỗi tuần 6 ngày",vocabIntro:"Sắp xếp theo tuần",week1:"Tuần 1",week2:"Tuần 2",week3:"Tuần 3",n3Title:"文法 N3",n3Desc:"400 câu hỏi · chương 1–8 và phần J",n2Title:"文法 N2",n2Desc:"440 câu hỏi · chương 1–8",chapters:"Chương",n2Legacy:"Mở khóa học hiện có · Bài 11–20",themeTitle:"テーマ別 — 語彙 / 文法 / 漢字",themeDesc:"381 mục · chương 1–7",themeIntro:"Ba phần trong mỗi chương",note:"Năm môn học độc lập với nhau. Nội dung chi tiết sẽ được bổ sung ở các bước tiếp theo.",back:"← Về trang chủ"
    },
    "zh-CN": {
      title:"课程",intro:"选择一门科目查看其内容。",kanjiTitle:"漢字 — 独立科目",kanjiDesc:"773 张卡片 · 单词、读音和例句",kanjiIntro:"卡片结构",step1:"步骤 1",step2a:"步骤 2 · 1–50",step2b:"步骤 2 · 51–100",step2c:"步骤 2 · 101–150",step2d:"步骤 2 · 151–200",step2e:"步骤 2 · 201–250",vocabTitle:"語彙 — 独立科目",vocabDesc:"606 道题 · 3 周，每周 6 天",vocabIntro:"按周排列",week1:"第 1 周",week2:"第 2 周",week3:"第 3 周",n3Title:"文法 N3",n3Desc:"400 道题 · 第 1–8 章及 J 部分",n2Title:"文法 N2",n2Desc:"440 道题 · 第 1–8 章",chapters:"章节",n2Legacy:"同时打开现有课程 · 第 11–20 课",themeTitle:"テーマ別 — 語彙 / 文法 / 漢字",themeDesc:"381 项 · 第 1–7 章",themeIntro:"每章包含三个部分",note:"五门科目彼此独立。详细学习内容将在后续步骤中加入。",back:"← 返回主页"
    },
    "zh-TW": {
      title:"課程",intro:"選擇一門科目查看內容。",kanjiTitle:"漢字 — 獨立科目",kanjiDesc:"773 張卡片 · 單字、讀音和例句",kanjiIntro:"卡片結構",step1:"步驟 1",step2a:"步驟 2 · 1–50",step2b:"步驟 2 · 51–100",step2c:"步驟 2 · 101–150",step2d:"步驟 2 · 151–200",step2e:"步驟 2 · 201–250",vocabTitle:"語彙 — 獨立科目",vocabDesc:"606 題 · 3 週，每週 6 天",vocabIntro:"依週排列",week1:"第 1 週",week2:"第 2 週",week3:"第 3 週",n3Title:"文法 N3",n3Desc:"400 題 · 第 1–8 章及 J 部分",n2Title:"文法 N2",n2Desc:"440 題 · 第 1–8 章",chapters:"章節",n2Legacy:"同時開啟現有課程 · 第 11–20 課",themeTitle:"テーマ別 — 語彙 / 文法 / 漢字",themeDesc:"381 項 · 第 1–7 章",themeIntro:"每章包含三個部分",note:"五門科目彼此獨立。詳細學習內容將於後續步驟加入。",back:"← 返回首頁"
    },
    ko: {
      title:"강의",intro:"내용을 확인할 과목을 선택하세요.",kanjiTitle:"漢字 — 독립 과목",kanjiDesc:"773개 카드 · 단어, 읽기 및 예문",kanjiIntro:"카드 구성",step1:"스텝 1",step2a:"스텝 2 · 1–50",step2b:"스텝 2 · 51–100",step2c:"스텝 2 · 101–150",step2d:"스텝 2 · 151–200",step2e:"스텝 2 · 201–250",vocabTitle:"語彙 — 독립 과목",vocabDesc:"606문항 · 3주, 주 6일",vocabIntro:"주별 구성",week1:"1주차",week2:"2주차",week3:"3주차",n3Title:"文法 N3",n3Desc:"400문항 · 1–8장 및 J 영역",n2Title:"文法 N2",n2Desc:"440문항 · 1–8장",chapters:"장",n2Legacy:"기존 강의도 열기 · 11–20과",themeTitle:"テーマ別 — 語彙 / 文法 / 漢字",themeDesc:"381개 항목 · 1–7장",themeIntro:"각 장의 세 가지 영역",note:"다섯 과목은 서로 독립적입니다. 자세한 학습 콘텐츠는 다음 단계에서 추가됩니다.",back:"← 홈으로"
    },
    es: {
      title:"Cursos",intro:"Elige una materia para consultar su contenido.",kanjiTitle:"漢字 — materia independiente",kanjiDesc:"773 fichas · palabras, lecturas y frases de ejemplo",kanjiIntro:"Organización de las fichas",step1:"Etapa 1",step2a:"Etapa 2 · 1–50",step2b:"Etapa 2 · 51–100",step2c:"Etapa 2 · 101–150",step2d:"Etapa 2 · 151–200",step2e:"Etapa 2 · 201–250",vocabTitle:"語彙 — materia independiente",vocabDesc:"606 preguntas · 3 semanas, 6 días por semana",vocabIntro:"Organización por semana",week1:"Semana 1",week2:"Semana 2",week3:"Semana 3",n3Title:"文法 N3",n3Desc:"400 preguntas · capítulos 1–8 y bloque J",n2Title:"文法 N2",n2Desc:"440 preguntas · capítulos 1–8",chapters:"Capítulos",n2Legacy:"Abrir también el curso existente · Lecciones 11–20",themeTitle:"テーマ別 — 語彙 / 文法 / 漢字",themeDesc:"381 entradas · capítulos 1–7",themeIntro:"Tres secciones en cada capítulo",note:"Las cinco materias son independientes. El contenido detallado se añadirá en los siguientes pasos.",back:"← Volver al inicio"
    },
    it: {
      title:"Corsi",intro:"Scegli una materia per consultarne i contenuti.",kanjiTitle:"漢字 — materia autonoma",kanjiDesc:"773 schede · parole, letture e frasi di esempio",kanjiIntro:"Organizzazione delle schede",step1:"Fase 1",step2a:"Fase 2 · 1–50",step2b:"Fase 2 · 51–100",step2c:"Fase 2 · 101–150",step2d:"Fase 2 · 151–200",step2e:"Fase 2 · 201–250",vocabTitle:"語彙 — materia autonoma",vocabDesc:"606 domande · 3 settimane, 6 giorni a settimana",vocabIntro:"Organizzazione per settimana",week1:"Settimana 1",week2:"Settimana 2",week3:"Settimana 3",n3Title:"文法 N3",n3Desc:"400 domande · capitoli 1–8 e sezione J",n2Title:"文法 N2",n2Desc:"440 domande · capitoli 1–8",chapters:"Capitoli",n2Legacy:"Apri anche il corso esistente · Lezioni 11–20",themeTitle:"テーマ別 — 語彙 / 文法 / 漢字",themeDesc:"381 voci · capitoli 1–7",themeIntro:"Tre sezioni in ogni capitolo",note:"Le cinque materie sono indipendenti. I contenuti dettagliati saranno aggiunti nelle prossime fasi.",back:"← Torna alla home"
    },
    ne: {
      title:"पाठ्यक्रम",intro:"सामग्री हेर्न एउटा विषय छान्नुहोस्।",kanjiTitle:"漢字 — छुट्टै विषय",kanjiDesc:"७७३ कार्ड · शब्द, उच्चारण र उदाहरण वाक्य",kanjiIntro:"कार्डको संरचना",step1:"चरण १",step2a:"चरण २ · १–५०",step2b:"चरण २ · ५१–१००",step2c:"चरण २ · १०१–१५०",step2d:"चरण २ · १५१–२००",step2e:"चरण २ · २०१–२५०",vocabTitle:"語彙 — छुट्टै विषय",vocabDesc:"६०६ प्रश्न · ३ हप्ता, प्रत्येक हप्तामा ६ दिन",vocabIntro:"हप्ताअनुसार",week1:"हप्ता १",week2:"हप्ता २",week3:"हप्ता ३",n3Title:"文法 N3",n3Desc:"४०० प्रश्न · अध्याय १–८ र J खण्ड",n2Title:"文法 N2",n2Desc:"४४० प्रश्न · अध्याय १–८",chapters:"अध्याय",n2Legacy:"हालको पाठ्यक्रम पनि खोल्नुहोस् · पाठ ११–२०",themeTitle:"テーマ別 — 語彙 / 文法 / 漢字",themeDesc:"३८१ प्रविष्टि · अध्याय १–७",themeIntro:"प्रत्येक अध्यायमा तीन भाग",note:"पाँच विषयहरू एकअर्काबाट स्वतन्त्र छन्। विस्तृत सामग्री आगामी चरणहरूमा थपिनेछ।",back:"← गृहपृष्ठमा फर्कनुहोस्"
    },
    my: {
      title:"သင်ခန်းစာများ",intro:"အကြောင်းအရာကြည့်ရန် ဘာသာရပ်တစ်ခုကို ရွေးပါ။",kanjiTitle:"漢字 — သီးခြားဘာသာရပ်",kanjiDesc:"ကတ် ၇၇၃ ခု · စကားလုံး၊ ဖတ်ပုံနှင့် ဥပမာဝါကျများ",kanjiIntro:"ကတ်ဖွဲ့စည်းပုံ",step1:"အဆင့် ၁",step2a:"အဆင့် ၂ · ၁–၅၀",step2b:"အဆင့် ၂ · ၅၁–၁၀၀",step2c:"အဆင့် ၂ · ၁၀၁–၁၅၀",step2d:"အဆင့် ၂ · ၁၅၁–၂၀၀",step2e:"အဆင့် ၂ · ၂၀၁–၂၅၀",vocabTitle:"語彙 — သီးခြားဘာသာရပ်",vocabDesc:"မေးခွန်း ၆၀၆ ခု · ၃ ပတ်၊ တစ်ပတ်လျှင် ၆ ရက်",vocabIntro:"အပတ်အလိုက်",week1:"အပတ် ၁",week2:"အပတ် ၂",week3:"အပတ် ၃",n3Title:"文法 N3",n3Desc:"မေးခွန်း ၄၀၀ ခု · အခန်း ၁–၈ နှင့် J အပိုင်း",n2Title:"文法 N2",n2Desc:"မေးခွန်း ၄၄၀ ခု · အခန်း ၁–၈",chapters:"အခန်းများ",n2Legacy:"ရှိပြီးသားသင်ခန်းစာကိုလည်း ဖွင့်ရန် · သင်ခန်းစာ ၁၁–၂၀",themeTitle:"テーマ別 — 語彙 / 文法 / 漢字",themeDesc:"အကြောင်းအရာ ၃၈၁ ခု · အခန်း ၁–၇",themeIntro:"အခန်းတိုင်းတွင် အပိုင်းသုံးပိုင်း",note:"ဘာသာရပ်ငါးခုသည် သီးခြားစီဖြစ်သည်။ အသေးစိတ်သင်ခန်းစာများကို နောက်အဆင့်များတွင် ထည့်သွင်းမည်။",back:"← ပင်မစာမျက်နှာသို့"
    },
    be: {
      title:"Курсы",intro:"Выберы прадмет, каб паглядзець яго змест.",kanjiTitle:"漢字 — асобны прадмет",kanjiDesc:"773 карткі · словы, чытанні і прыклады сказаў",kanjiIntro:"Структура картак",step1:"Этап 1",step2a:"Этап 2 · 1–50",step2b:"Этап 2 · 51–100",step2c:"Этап 2 · 101–150",step2d:"Этап 2 · 151–200",step2e:"Этап 2 · 201–250",vocabTitle:"語彙 — асобны прадмет",vocabDesc:"606 пытанняў · 3 тыдні, 6 дзён на тыдзень",vocabIntro:"Разбіўка па тыднях",week1:"Тыдзень 1",week2:"Тыдзень 2",week3:"Тыдзень 3",n3Title:"文法 N3",n3Desc:"400 пытанняў · раздзелы 1–8 і блок J",n2Title:"文法 N2",n2Desc:"440 пытанняў · раздзелы 1–8",chapters:"Раздзелы",n2Legacy:"Таксама адкрыць існуючы курс · Урокі 11–20",themeTitle:"テーマ別 — 語彙 / 文法 / 漢字",themeDesc:"381 запіс · раздзелы 1–7",themeIntro:"Тры часткі ў кожным раздзеле",note:"Пяць прадметаў незалежныя адзін ад аднаго. Падрабязны навучальны матэрыял будзе дададзены на наступных этапах.",back:"← Вярнуцца на галоўную"
    }
  };

  const KANJI_ACTION_COPY = {
    fr: "Ouvrir les 773 fiches",
    en: "Open all 773 cards",
    vi: "Mở 773 thẻ",
    "zh-CN": "打开全部773张卡片",
    "zh-TW": "開啟全部773張卡片",
    ko: "773개 카드 모두 열기",
    es: "Abrir las 773 fichas",
    it: "Apri tutte le 773 schede",
    ne: "७७३ वटै कार्ड खोल्नुहोस्",
    my: "ကတ် ၇၇၃ ခုလုံးကို ဖွင့်ရန်",
    be: "Адкрыць усе 773 карткі"
  };

  const VOCABULARY_ACTION_COPY = {
    fr: "Ouvrir les 606 questions",
    en: "Open all 606 questions",
    vi: "Mở 606 câu hỏi",
    "zh-CN": "打开全部606道题",
    "zh-TW": "開啟全部606題",
    ko: "606문항 모두 열기",
    es: "Abrir las 606 preguntas",
    it: "Apri tutte le 606 domande",
    ne: "६०६ वटै प्रश्न खोल्नुहोस्",
    my: "မေးခွန်း ၆၀၆ ခုလုံးကို ဖွင့်ရန်",
    be: "Адкрыць усе 606 пытанняў"
  };

  function currentLanguage() {
    return window.getAppLanguage?.() || document.documentElement.lang || "fr";
  }
  function translate() {
    const dictionary = COPY[currentLanguage()] || COPY.fr;
    root.querySelectorAll("[data-course-home]").forEach(element => {
      const value = dictionary[element.dataset.courseHome];
      if (typeof value === "string") element.textContent = value;
    });
    const kanjiAction = root.querySelector('[data-course-home="openKanjiStudy"]');
    if (kanjiAction) kanjiAction.textContent = KANJI_ACTION_COPY[currentLanguage()] || KANJI_ACTION_COPY.fr;
    const vocabularyAction = root.querySelector('[data-course-home="openVocabulary"]');
    if (vocabularyAction) vocabularyAction.textContent = VOCABULARY_ACTION_COPY[currentLanguage()] || VOCABULARY_ACTION_COPY.fr;
  }

  document.getElementById("courses-chuukyu1-open-kanji")?.addEventListener("click", () => {
    if (typeof screen === "function") screen("kanji-study");
  });
  document.getElementById("courses-chuukyu1-open-vocabulary")?.addEventListener("click", () => {
    if (typeof screen === "function") screen("vocabulary");
  });

  const back = document.getElementById("courses-chuukyu1-back");
  back?.addEventListener("click", () => {
    if (typeof screen === "function") screen("dashboard");
  });

  if (typeof window.setAppLanguage === "function" && !window.setAppLanguage.__courseHomeWrapped) {
    const setLanguage = window.setAppLanguage;
    const wrapped = function (code) {
      const result = setLanguage.call(this, code);
      translate();
      return result;
    };
    wrapped.__courseHomeWrapped = true;
    window.setAppLanguage = wrapped;
  }
  document.getElementById("language-select")?.addEventListener("change", translate);
  translate();
  window.KIMATSU_COURSES_CHUUKYU1 = Object.freeze({ translate });
})();
