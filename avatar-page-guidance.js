(() => {
  "use strict";
  const locales = ["fr","vi","zh-CN","zh-TW","ko","es","it","ne","my","en","be"];
  const source = {
    welcome: "まず、使いやすい言語を選んでください。",
    onboarding: "案内を読み、次のステップへ進んでください。",
    avatar: "ニックネームと一緒に使うキャラクターを選んでください。",
    home: "解説の言語を選んで、学習を始めましょう。",
    dashboard: "授業を復習する？それとも、自分向けのカスタム試験に挑戦する？",
    agenda: "予定を確認して、次の試験に備えましょう。",
    tests: "受けたいテストや練習内容を選んでください。",
    courses: "授業の資料をここで確認できます。",
    admin: "管理したい項目を選んでください。",
    collective: "クラス全体の学習状況を確認しましょう。",
    training: "練習したい科目や範囲を選んでください。",
    timed: "挑戦する時間と問題数を選んでください。",
    subject: "復習したい科目を選んでください。",
    chapters: "学習したい章を選んでください。",
    theme: "テーマを選び、関連する問題に取り組みましょう。",
    progress: "成績を確認して、学習の進み具合を把握しましょう。",
    sessions: "保存された学習セッションを確認してください。",
    mistakes: "間違えた問題を見直して、苦手を減らしましょう。",
    favorites: "保存した問題から、もう一度復習しましょう。",
    profile: "プロフィールと学習記録を確認しましょう。",
    settings: "使いやすいように設定を調整してください。",
    neverShown: "まだ出会っていない問題に挑戦しましょう。",
    feedback: "サイトについての意見や問題点を送ってください。",
    world: "学習するレベルと章を選んでください。",
    vocabulary: "復習したい語彙の範囲を選んでください。",
    review: "解説を読み、重要なポイントを確認しましょう。",
    pause: "準備ができたら、学習を再開しましょう。",
    result: "結果を確認して、次に復習する内容を選びましょう。",
    kanji: "漢字を一つずつ学び、読み方を確認しましょう。"
  };
  const translations = {
    fr: {
      welcome:"Choisis la langue que tu souhaites utiliser.",
      onboarding:"Lis cette présentation, puis passe à l’étape suivante.",
      avatar:"Choisis ton pseudo et le personnage qui t’accompagnera.",
      home:"Choisis la langue des explications pour commencer.",
      dashboard:"Tu préfères réviser les cours ou tester des examens personnalisés ?",
      agenda:"Consulte tes échéances pour préparer les prochains examens.",
      tests:"Choisis le test ou l’entraînement que tu souhaites lancer.",
      courses:"Retrouve ici les supports de cours disponibles.",
      admin:"Sélectionne la rubrique que tu souhaites administrer.",
      collective:"Consulte la progression de l’ensemble de la classe.",
      training:"Choisis la matière et le contenu à travailler.",
      timed:"Choisis la durée et le nombre de questions du défi.",
      subject:"Sélectionne la matière que tu souhaites réviser.",
      chapters:"Sélectionne les chapitres que tu veux travailler.",
      theme:"Choisis un thème, puis réponds aux questions associées.",
      progress:"Consulte tes résultats pour suivre tes progrès.",
      sessions:"Retrouve ici tes sessions d’entraînement enregistrées.",
      mistakes:"Revois tes erreurs pour mieux maîtriser les points difficiles.",
      favorites:"Retrouve les questions que tu as sauvegardées.",
      profile:"Consulte ton profil et tes informations de progression.",
      settings:"Ajuste les paramètres selon tes préférences.",
      neverShown:"Découvre les questions auxquelles tu n’as pas encore répondu.",
      feedback:"Envoie ton avis ou signale un problème sur le site.",
      world:"Choisis ton niveau et les chapitres à travailler.",
      vocabulary:"Choisis la partie du vocabulaire que tu souhaites réviser.",
      review:"Lis les explications et vérifie les points importants.",
      pause:"Reprends ta session lorsque tu es prêt.",
      result:"Consulte ton bilan et choisis quoi réviser ensuite.",
      kanji:"Étudie les kanji un par un et vérifie leurs lectures."
    },
    en: {
      welcome:"Choose the language you would like to use.",
      onboarding:"Read this introduction, then move to the next step.",
      avatar:"Choose your nickname and the character who will accompany you.",
      home:"Choose the explanation language to get started.",
      dashboard:"Would you rather review the lessons or try personalized practice exams?",
      agenda:"Check your upcoming deadlines and prepare for exams.",
      tests:"Choose the test or practice session you want to start.",
      courses:"Find the available course materials here.",
      admin:"Select the section you want to manage.",
      collective:"Check the learning progress of the whole class.",
      training:"Choose the subject and content you want to practise.",
      timed:"Choose the challenge duration and number of questions.",
      subject:"Select the subject you want to review.",
      chapters:"Select the chapters you want to work on.",
      theme:"Choose a theme, then answer its related questions.",
      progress:"Check your results and track your progress.",
      sessions:"Find your saved practice sessions here.",
      mistakes:"Review your mistakes to improve difficult areas.",
      favorites:"Return to the questions you have saved.",
      profile:"Check your profile and learning progress.",
      settings:"Adjust the settings to suit your preferences.",
      neverShown:"Try questions you have not encountered yet.",
      feedback:"Send feedback or report an issue with the site.",
      world:"Choose your level and the chapters to practise.",
      vocabulary:"Choose the vocabulary section you want to review.",
      review:"Read the explanations and check the key points.",
      pause:"Resume your session whenever you are ready.",
      result:"Review your results and choose what to practise next.",
      kanji:"Study kanji one by one and check their readings."
    },
    vi: {
      welcome:"Chọn ngôn ngữ bạn muốn sử dụng.",
      onboarding:"Đọc phần giới thiệu rồi chuyển sang bước tiếp theo.",
      avatar:"Chọn biệt danh và nhân vật đồng hành cùng bạn.",
      home:"Chọn ngôn ngữ giải thích để bắt đầu.",
      dashboard:"Bạn muốn ôn lại bài học hay thử các bài thi được cá nhân hóa?",
      agenda:"Xem các hạn sắp tới để chuẩn bị cho kỳ thi.",
      tests:"Chọn bài kiểm tra hoặc phần luyện tập muốn bắt đầu.",
      courses:"Tìm tài liệu khóa học có sẵn tại đây.",
      admin:"Chọn mục bạn muốn quản lý.",
      collective:"Theo dõi tiến độ học tập của cả lớp.",
      training:"Chọn môn học và nội dung muốn luyện tập.",
      timed:"Chọn thời lượng và số câu hỏi cho thử thách.",
      subject:"Chọn môn học bạn muốn ôn tập.",
      chapters:"Chọn các chương bạn muốn học.",
      theme:"Chọn một chủ đề rồi trả lời các câu hỏi liên quan.",
      progress:"Xem kết quả để theo dõi tiến bộ của bạn.",
      sessions:"Tìm các buổi luyện tập đã lưu tại đây.",
      mistakes:"Xem lại lỗi sai để cải thiện phần còn yếu.",
      favorites:"Mở lại những câu hỏi bạn đã lưu.",
      profile:"Xem hồ sơ và tiến độ học tập của bạn.",
      settings:"Điều chỉnh cài đặt theo sở thích của bạn.",
      neverShown:"Thử sức với những câu hỏi bạn chưa gặp.",
      feedback:"Gửi ý kiến hoặc báo lỗi về trang web.",
      world:"Chọn cấp độ và các chương muốn luyện tập.",
      vocabulary:"Chọn phần từ vựng bạn muốn ôn tập.",
      review:"Đọc giải thích và kiểm tra các điểm quan trọng.",
      pause:"Tiếp tục buổi học khi bạn đã sẵn sàng.",
      result:"Xem kết quả và chọn nội dung cần ôn tiếp.",
      kanji:"Học từng kanji và kiểm tra cách đọc."
    },
    "zh-CN": {
      welcome:"请选择你想使用的语言。",
      onboarding:"阅读介绍，然后进入下一步。",
      avatar:"选择昵称和陪伴你的角色。",
      home:"选择讲解语言，开始学习。",
      dashboard:"你更想复习课程，还是体验为你定制的模拟考试？",
      agenda:"查看即将到来的安排，为考试做好准备。",
      tests:"选择想开始的测试或练习。",
      courses:"在这里查看可用的课程资料。",
      admin:"选择你要管理的项目。",
      collective:"查看全班的学习进度。",
      training:"选择要练习的科目和内容。",
      timed:"选择挑战时长和题目数量。",
      subject:"选择你想复习的科目。",
      chapters:"选择你想学习的章节。",
      theme:"选择一个主题，然后回答相关问题。",
      progress:"查看成绩，追踪自己的进步。",
      sessions:"在这里查看已保存的练习记录。",
      mistakes:"回顾错题，改善薄弱环节。",
      favorites:"重新练习你收藏的问题。",
      profile:"查看个人资料和学习进度。",
      settings:"根据自己的需要调整设置。",
      neverShown:"挑战尚未做过的题目。",
      feedback:"发送意见或报告网站问题。",
      world:"选择要练习的等级和章节。",
      vocabulary:"选择想复习的词汇范围。",
      review:"阅读讲解并确认重点。",
      pause:"准备好后继续本次练习。",
      result:"查看结果，并选择下一步复习内容。",
      kanji:"逐个学习汉字，并确认读音。"
    },
    "zh-TW": {
      welcome:"請選擇你想使用的語言。",
      onboarding:"閱讀介紹，然後進入下一個步驟。",
      avatar:"選擇暱稱和陪伴你的角色。",
      home:"選擇解說語言，開始學習。",
      dashboard:"授業を復習したい？それとも、自分向けのカスタム試験に挑戦したい？",
      agenda:"查看即將到來的安排，為考試做好準備。",
      tests:"選擇想開始的測驗或練習。",
      courses:"在這裡查看可用的課程資料。",
      admin:"選擇你要管理的項目。",
      collective:"查看全班的學習進度。",
      training:"選擇要練習的科目和內容。",
      timed:"選擇挑戰時間和題目數量。",
      subject:"選擇你想複習的科目。",
      chapters:"選擇你想學習的章節。",
      theme:"選擇一個主題，然後回答相關問題。",
      progress:"查看成績，追蹤自己的進步。",
      sessions:"在這裡查看已儲存的練習紀錄。",
      mistakes:"回顧錯題，改善較弱的部分。",
      favorites:"重新練習你收藏的題目。",
      profile:"查看個人資料和學習進度。",
      settings:"依照自己的需求調整設定。",
      neverShown:"挑戰尚未做過的題目。",
      feedback:"提供意見或回報網站問題。",
      world:"選擇要練習的級別和章節。",
      vocabulary:"選擇想複習的詞彙範圍。",
      review:"閱讀解說並確認重點。",
      pause:"準備好後繼續這次練習。",
      result:"查看結果，並選擇下一步複習內容。",
      kanji:"逐一學習漢字，並確認讀音。"
    },
    ko: {
      welcome:"사용할 언어를 선택해 주세요.",
      onboarding:"소개를 읽고 다음 단계로 이동하세요.",
      avatar:"닉네임과 함께할 캐릭터를 선택하세요.",
      home:"설명 언어를 선택하고 학습을 시작하세요.",
      dashboard:"수업 내용을 복습할까요, 아니면 맞춤형 모의시험에 도전할까요?",
      agenda:"다가오는 일정을 확인하고 시험을 준비하세요.",
      tests:"시작할 시험이나 연습을 선택하세요.",
      courses:"여기에서 이용 가능한 수업 자료를 확인하세요.",
      admin:"관리할 항목을 선택하세요.",
      collective:"학급 전체의 학습 진행 상황을 확인하세요.",
      training:"연습할 과목과 내용을 선택하세요.",
      timed:"도전 시간과 문제 수를 선택하세요.",
      subject:"복습할 과목을 선택하세요.",
      chapters:"학습할 단원을 선택하세요.",
      theme:"주제를 선택한 다음 관련 문제를 풀어 보세요.",
      progress:"결과를 확인하고 학습 진도를 살펴보세요.",
      sessions:"저장된 학습 세션을 여기에서 확인하세요.",
      mistakes:"틀린 문제를 다시 보며 취약한 부분을 보완하세요.",
      favorites:"저장한 문제를 다시 풀어 보세요.",
      profile:"프로필과 학습 진행 상황을 확인하세요.",
      settings:"원하는 방식으로 설정을 조정하세요.",
      neverShown:"아직 풀어 보지 않은 문제에 도전하세요.",
      feedback:"사이트에 대한 의견이나 문제를 알려 주세요.",
      world:"연습할 수준과 단원을 선택하세요.",
      vocabulary:"복습할 어휘 범위를 선택하세요.",
      review:"설명을 읽고 핵심 내용을 확인하세요.",
      pause:"준비가 되면 학습을 다시 시작하세요.",
      result:"결과를 확인하고 다음 복습 내용을 선택하세요.",
      kanji:"한자 하나씩 공부하고 읽는 법을 확인하세요."
    },
    es: {
      welcome:"Elige el idioma que quieres utilizar.",
      onboarding:"Lee esta presentación y pasa al siguiente paso.",
      avatar:"Elige tu apodo y el personaje que te acompañará.",
      home:"Elige el idioma de las explicaciones para empezar.",
      dashboard:"¿Prefieres repasar las lecciones o probar exámenes personalizados?",
      agenda:"Consulta tus próximas fechas y prepara los exámenes.",
      tests:"Elige el examen o entrenamiento que quieres iniciar.",
      courses:"Aquí encontrarás los materiales de clase disponibles.",
      admin:"Selecciona la sección que quieres administrar.",
      collective:"Consulta el progreso de aprendizaje de toda la clase.",
      training:"Elige la materia y el contenido que quieres practicar.",
      timed:"Elige la duración y el número de preguntas del reto.",
      subject:"Selecciona la materia que quieres repasar.",
      chapters:"Selecciona los capítulos que quieres trabajar.",
      theme:"Elige un tema y responde a las preguntas relacionadas.",
      progress:"Consulta tus resultados y sigue tu progreso.",
      sessions:"Aquí encontrarás tus sesiones de práctica guardadas.",
      mistakes:"Repasa tus errores para mejorar los puntos difíciles.",
      favorites:"Vuelve a las preguntas que has guardado.",
      profile:"Consulta tu perfil y tu progreso de aprendizaje.",
      settings:"Ajusta la configuración según tus preferencias.",
      neverShown:"Prueba preguntas que todavía no has visto.",
      feedback:"Envía tu opinión o informa de un problema del sitio.",
      world:"Elige el nivel y los capítulos que quieres practicar.",
      vocabulary:"Elige la parte del vocabulario que quieres repasar.",
      review:"Lee las explicaciones y comprueba los puntos clave.",
      pause:"Reanuda la sesión cuando estés preparado.",
      result:"Consulta tus resultados y elige qué repasar después.",
      kanji:"Estudia los kanji uno a uno y comprueba sus lecturas."
    },
    it: {
      welcome:"Scegli la lingua che desideri utilizzare.",
      onboarding:"Leggi la presentazione e passa alla fase successiva.",
      avatar:"Scegli il tuo nickname e il personaggio che ti accompagnerà.",
      home:"Scegli la lingua delle spiegazioni per iniziare.",
      dashboard:"Preferisci ripassare le lezioni o provare esami personalizzati?",
      agenda:"Controlla le prossime scadenze e prepara gli esami.",
      tests:"Scegli il test o l'allenamento da avviare.",
      courses:"Qui trovi i materiali didattici disponibili.",
      admin:"Seleziona la sezione che desideri gestire.",
      collective:"Controlla i progressi di apprendimento dell'intera classe.",
      training:"Scegli la materia e i contenuti da esercitare.",
      timed:"Scegli la durata e il numero di domande della sfida.",
      subject:"Seleziona la materia che desideri ripassare.",
      chapters:"Seleziona i capitoli su cui vuoi esercitarti.",
      theme:"Scegli un tema e rispondi alle domande correlate.",
      progress:"Controlla i risultati e segui i tuoi progressi.",
      sessions:"Qui trovi le sessioni di allenamento salvate.",
      mistakes:"Rivedi gli errori per migliorare gli argomenti più difficili.",
      favorites:"Ritrova le domande che hai salvato.",
      profile:"Controlla il tuo profilo e i progressi di studio.",
      settings:"Personalizza le impostazioni secondo le tue preferenze.",
      neverShown:"Prova le domande che non hai ancora incontrato.",
      feedback:"Invia un commento o segnala un problema del sito.",
      world:"Scegli il livello e i capitoli da esercitare.",
      vocabulary:"Scegli la sezione del vocabolario da ripassare.",
      review:"Leggi le spiegazioni e verifica i punti importanti.",
      pause:"Riprendi la sessione quando sei pronto.",
      result:"Controlla i risultati e scegli cosa ripassare dopo.",
      kanji:"Studia i kanji uno alla volta e controllane le letture."
    },
    ne: {
      welcome:"तपाईंले प्रयोग गर्न चाहेको भाषा छान्नुहोस्।",
      onboarding:"परिचय पढ्नुहोस् र अर्को चरणमा जानुहोस्।",
      avatar:"आफ्नो उपनाम र साथ दिने पात्र छान्नुहोस्।",
      home:"सुरु गर्न व्याख्याको भाषा छान्नुहोस्।",
      dashboard:"तपाईं पाठहरू दोहोर्‍याउन चाहनुहुन्छ कि आफ्नो लागि तयार पारिएका अभ्यास परीक्षा दिन चाहनुहुन्छ?",
      agenda:"आगामी मितिहरू हेरेर परीक्षाको तयारी गर्नुहोस्।",
      tests:"सुरु गर्न चाहेको परीक्षा वा अभ्यास छान्नुहोस्।",
      courses:"उपलब्ध पाठ्यसामग्री यहाँ हेर्नुहोस्।",
      admin:"व्यवस्थापन गर्न चाहेको भाग छान्नुहोस्।",
      collective:"सम्पूर्ण कक्षाको अध्ययन प्रगति हेर्नुहोस्।",
      training:"अभ्यास गर्न चाहेको विषय र सामग्री छान्नुहोस्।",
      timed:"चुनौतीको समय र प्रश्न संख्या छान्नुहोस्।",
      subject:"पुनरावृत्ति गर्न चाहेको विषय छान्नुहोस्।",
      chapters:"अध्ययन गर्न चाहेका अध्यायहरू छान्नुहोस्।",
      theme:"विषयवस्तु छानेर सम्बन्धित प्रश्नहरूको उत्तर दिनुहोस्।",
      progress:"आफ्नो प्रगति हेर्न नतिजा जाँच्नुहोस्।",
      sessions:"सुरक्षित गरिएका अभ्यास सत्रहरू यहाँ भेट्नुहोस्।",
      mistakes:"कमजोर पक्ष सुधार्न आफ्ना गल्तीहरू पुनः हेर्नुहोस्।",
      favorites:"सुरक्षित गरेका प्रश्नहरू फेरि अभ्यास गर्नुहोस्।",
      profile:"आफ्नो प्रोफाइल र अध्ययन प्रगति हेर्नुहोस्।",
      settings:"आफ्नो रुचिअनुसार सेटिङ मिलाउनुहोस्।",
      neverShown:"अहिलेसम्म नदेखेका प्रश्नहरू प्रयास गर्नुहोस्।",
      feedback:"वेबसाइटबारे सुझाव दिनुहोस् वा समस्या रिपोर्ट गर्नुहोस्।",
      world:"अभ्यास गर्ने स्तर र अध्यायहरू छान्नुहोस्।",
      vocabulary:"पुनरावृत्ति गर्न चाहेको शब्दावली छान्नुहोस्।",
      review:"व्याख्या पढ्नुहोस् र मुख्य बुँदाहरू जाँच्नुहोस्।",
      pause:"तयार भएपछि आफ्नो अभ्यास फेरि सुरु गर्नुहोस्।",
      result:"नतिजा हेरेर अर्को पटक पुनरावृत्ति गर्ने विषय छान्नुहोस्।",
      kanji:"एकएक कान्जी अध्ययन गर्नुहोस् र पढाइ जाँच्नुहोस्।"
    },
    my: {
      welcome:"အသုံးပြုလိုသော ဘာသာစကားကို ရွေးချယ်ပါ။",
      onboarding:"မိတ်ဆက်စာကို ဖတ်ပြီး နောက်တစ်ဆင့်သို့ သွားပါ။",
      avatar:"သင့်အမည်နှင့် အတူရှိမည့် ဇာတ်ကောင်ကို ရွေးပါ။",
      home:"စတင်ရန် ရှင်းလင်းချက်ဘာသာစကားကို ရွေးပါ။",
      dashboard:"သင်ခန်းစာတွေကို ပြန်လည်လေ့လာချင်တာလား၊ ကိုယ်ပိုင်စိတ်ကြိုက် စာမေးပွဲတွေကို စမ်းဖြေချင်တာလား။",
      agenda:"လာမည့်ရက်များကို စစ်ဆေးပြီး စာမေးပွဲအတွက် ပြင်ဆင်ပါ။",
      tests:"စတင်လိုသော စာမေးပွဲ သို့မဟုတ် လေ့ကျင့်ခန်းကို ရွေးပါ။",
      courses:"ရရှိနိုင်သော သင်ခန်းစာစာရွက်စာတမ်းများကို ဤနေရာတွင် ကြည့်ပါ။",
      admin:"စီမံခန့်ခွဲလိုသော အပိုင်းကို ရွေးပါ။",
      collective:"အတန်းတစ်တန်းလုံး၏ သင်ယူမှုတိုးတက်မှုကို ကြည့်ပါ။",
      training:"လေ့ကျင့်လိုသော ဘာသာရပ်နှင့် အကြောင်းအရာကို ရွေးပါ။",
      timed:"စိန်ခေါ်မှုအတွက် အချိန်နှင့် မေးခွန်းအရေအတွက်ကို ရွေးပါ။",
      subject:"ပြန်လည်လေ့လာလိုသော ဘာသာရပ်ကို ရွေးပါ။",
      chapters:"လေ့လာလိုသော အခန်းများကို ရွေးပါ။",
      theme:"ခေါင်းစဉ်တစ်ခုကို ရွေးပြီး သက်ဆိုင်ရာမေးခွန်းများကို ဖြေပါ။",
      progress:"သင့်တိုးတက်မှုကို သိရန် ရလဒ်များကို ကြည့်ပါ။",
      sessions:"သိမ်းဆည်းထားသော လေ့ကျင့်မှုများကို ဤနေရာတွင် ရှာပါ။",
      mistakes:"အားနည်းချက်များကို ပြုပြင်ရန် အမှားများကို ပြန်ကြည့်ပါ။",
      favorites:"သိမ်းဆည်းထားသော မေးခွန်းများကို ပြန်လည်လေ့ကျင့်ပါ။",
      profile:"သင့်ပရိုဖိုင်နှင့် သင်ယူမှုတိုးတက်မှုကို ကြည့်ပါ။",
      settings:"သင့်စိတ်ကြိုက် ဆက်တင်များကို ပြင်ဆင်ပါ။",
      neverShown:"မဖြေဖူးသေးသော မေးခွန်းများကို စမ်းကြည့်ပါ။",
      feedback:"အကြံပြုချက်ပေးပါ သို့မဟုတ် ဝဘ်ဆိုက်ပြဿနာကို တင်ပြပါ။",
      world:"လေ့ကျင့်မည့် အဆင့်နှင့် အခန်းများကို ရွေးပါ။",
      vocabulary:"ပြန်လည်လေ့လာလိုသော ဝေါဟာရအပိုင်းကို ရွေးပါ။",
      review:"ရှင်းလင်းချက်ကို ဖတ်ပြီး အရေးကြီးသောအချက်များကို စစ်ဆေးပါ။",
      pause:"အဆင်သင့်ဖြစ်သောအခါ လေ့ကျင့်မှုကို ပြန်စပါ။",
      result:"ရလဒ်ကို ကြည့်ပြီး နောက်ထပ်ပြန်လေ့လာမည့် အကြောင်းအရာကို ရွေးပါ။",
      kanji:"ခန်းဂျီးတစ်လုံးချင်း လေ့လာပြီး ဖတ်ပုံကို စစ်ဆေးပါ။"
    },
    be: {
      welcome:"Выберы мову, якой хочаш карыстацца.",
      onboarding:"Прачытай уступ і перайдзі да наступнага кроку.",
      avatar:"Выберы мянушку і персанажа, які будзе з табой.",
      home:"Выберы мову тлумачэнняў, каб пачаць.",
      dashboard:"Хочаш паўтарыць урокі ці паспрабаваць персаналізаваныя экзамены?",
      agenda:"Правер бліжэйшыя даты і падрыхтуйся да экзаменаў.",
      tests:"Выберы тэст або практыкаванне, якое хочаш пачаць.",
      courses:"Тут можна знайсці даступныя навучальныя матэрыялы.",
      admin:"Выберы раздзел, якім хочаш кіраваць.",
      collective:"Правер прагрэс навучання ўсяго класа.",
      training:"Выберы прадмет і матэрыял для практыкавання.",
      timed:"Выберы працягласць выкліку і колькасць пытанняў.",
      subject:"Выберы прадмет, які хочаш паўтарыць.",
      chapters:"Выберы раздзелы, над якімі хочаш папрацаваць.",
      theme:"Выберы тэму і адкажы на звязаныя з ёй пытанні.",
      progress:"Правер вынікі і сачы за сваім прагрэсам.",
      sessions:"Тут можна знайсці захаваныя навучальныя сесіі.",
      mistakes:"Праглядзі памылкі, каб палепшыць складаныя тэмы.",
      favorites:"Вярніся да пытанняў, якія ты захаваў.",
      profile:"Правер свой профіль і прагрэс навучання.",
      settings:"Наладзь параметры ў адпаведнасці са сваімі перавагамі.",
      neverShown:"Паспрабуй пытанні, якіх ты яшчэ не бачыў.",
      feedback:"Дашлі водгук або паведамі пра праблему на сайце.",
      world:"Выберы ўзровень і раздзелы для практыкавання.",
      vocabulary:"Выберы частку слоўніка для паўтарэння.",
      review:"Прачытай тлумачэнні і правер асноўныя моманты.",
      pause:"Аднаві сесію, калі будзеш гатовы.",
      result:"Праглядзі вынікі і выберы, што паўтарыць далей.",
      kanji:"Вывучай кандзі па адным і правярай іх чытанне."
    }
  };

  const screens = {
    "screen-onboarding-language":"welcome",
    "screen-onboarding-intro":"onboarding",
    "screen-onboarding-avatar":"avatar",
    "screen-home":"home",
    "screen-dashboard":"dashboard",
    "screen-agenda":"agenda",
    "screen-tests":"tests",
    "screen-courses":"courses",
    "screen-admin":"admin",
    "screen-collective":"collective",
    "screen-training":"training",
    "screen-timed-select":"timed",
    "screen-theme-betsu":"theme",
    "screen-progress":"progress",
    "screen-sessions":"sessions",
    "screen-mistakes":"mistakes",
    "screen-question-lists":"favorites",
    "screen-profile":"profile",
    "screen-settings":"settings",
    "screen-never-shown":"neverShown",
    "screen-feedback":"feedback",
    "screen-n2-world":"chapters",
    "screen-n3-world":"chapters",
    "screen-n3-result":"result",
    "screen-subject":"subject",
    "screen-vocabulary":"vocabulary",
    "screen-review":"review",
    "screen-pause":"pause",
    "screen-result":"result",
    "screen-kanji-study":"kanji"
  };

  function currentLocale() {
    const value = localStorage.getItem("shinkanzenN2Language") || document.documentElement.lang || "";
    return locales.includes(value) ? value : "";
  }
  function activeScreenId() {
    return document.querySelector(".screen.active")?.id || "";
  }
  function messageFor(screenId, locale) {
    const key = screens[screenId];
    return key && locales.includes(locale) ? translations[locale]?.[key] || "" : "";
  }
  function refresh() {
    const id = activeScreenId();
    const locale = currentLocale();
    const message = messageFor(id, locale);
    const excluded = !id || /quiz/i.test(id) || id === "screen-kanji-study" && document.querySelector("#kanji-quiz-view:not(.hidden)");
    if (excluded || !message) {
      window.KIMATSUAvatarManager?.hideInstruction?.();
      return;
    }
    window.KIMATSUAvatarManager?.showInstruction?.(message);
  }
  let lastScreen = "";
  let lastMessage = "";
  function scheduleRefresh() {
    const id = activeScreenId();
    const locale = currentLocale();
    const message = messageFor(id, locale);
    if (id === lastScreen && message === lastMessage) return;
    lastScreen = id;
    lastMessage = message;
    window.clearTimeout(timer);
    timer = window.setTimeout(refresh, 80);
  }
  let timer = 0;
  function initialize() {
    scheduleRefresh();
    const observer = new MutationObserver(scheduleRefresh);
    observer.observe(document.body, { subtree:true, attributes:true, attributeFilter:["class","lang"] });
    document.addEventListener("change", event => {
      if (event.target?.id === "language-select" || event.target?.id === "onboarding-language-grid") {
        lastMessage = "";
        scheduleRefresh();
      }
    });
    window.addEventListener("storage", event => {
      if (event.key === "shinkanzenN2Language") { lastMessage = ""; scheduleRefresh(); }
    });
    window.addEventListener("kimatsu:avatar-page-guidance-refresh", () => { lastMessage = ""; scheduleRefresh(); });
    window.addEventListener("kimatsu:avatar-question-started", () => window.KIMATSUAvatarManager?.hideInstruction?.());
    window.addEventListener("kimatsu:avatar-session-exited", () => window.KIMATSUAvatarManager?.hideInstruction?.());
    window.addEventListener("kimatsu:avatar-session-started", () => window.KIMATSUAvatarManager?.hideInstruction?.());
  }
  window.KIMATSUAvatarPageGuidance = Object.freeze({
    locales:Object.freeze(locales.slice()),
    sourceLocale:"ja",
    source:Object.freeze({...source}),
    screens:Object.freeze({...screens}),
    translations:Object.freeze(Object.fromEntries(Object.entries(translations).map(([locale, rows]) => [locale,Object.freeze({...rows})]))),
    messageFor
  });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initialize, {once:true});
  else initialize();
})();