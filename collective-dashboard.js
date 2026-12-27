"use strict";
(function(){
 const $=id=>document.getElementById(id);
 const T={
 fr:{eyebrowSubjects:"RÉPARTITION DES RÉVISIONS",subjectStats:"Progression par matière",subjectAnswers:"réponses",subjectSessions:"sessions",eyebrowProgress:"PROGRESSION DE L'ÉCOLE",eyebrowMilestones:"OBJECTIFS PARTAGÉS",eyebrowFocus:"RÉVISION CIBLÉE",launchTitle:"Progression de l'école",launchLead:"Fais avancer toute la classe grâce à tes réponses.",open:"Voir les statistiques",title:"Progression collective",intro:"Les statistiques sont partagées avec la classe et ne révèlent pas les résultats individuels.",loading:"Connexion aux statistiques…",participants:"Participants",answers:"Réponses données",accuracy:"Réussite collective",sessions:"Sessions terminées",milestones:"Objectifs de la classe",weakTitle:"Points à retravailler",weakLead:"Les questions qui ont posé le plus de difficultés à tout le monde",refresh:"Actualiser",back:"Retour au tableau de bord",empty:"Pas encore assez de réponses pour faire ressortir des points faibles.",failed:"Impossible de charger les statistiques. Les réponses restent enregistrées sur cet appareil.",attempts:"tentatives",errors:"erreurs",m0:"100 bonnes réponses pour débloquer le premier objectif.",m1:"Premier objectif atteint : 100 bonnes réponses !",m2:"Objectif atteint : 500 bonnes réponses !",m3:"Objectif atteint : 1 000 bonnes réponses !"},
 en:{eyebrowSubjects:"STUDY BREAKDOWN",subjectStats:"Progress by subject",subjectAnswers:"answers",subjectSessions:"sessions",eyebrowProgress:"SCHOOL PROGRESS",eyebrowMilestones:"SHARED MILESTONES",eyebrowFocus:"REVISION FOCUS",launchTitle:"School progress",launchLead:"Move the whole class forward with every answer.",open:"View statistics",title:"Collective progress",intro:"These statistics are shared with the class and do not reveal individual results.",loading:"Connecting to class statistics…",participants:"Participants",answers:"Answers submitted",accuracy:"Collective accuracy",sessions:"Completed sessions",milestones:"Class milestones",weakTitle:"Topics to revisit",weakLead:"Questions that have been difficult for the class.",refresh:"Refresh",back:"Back to dashboard",empty:"Not enough answers yet to identify weak points.",failed:"Could not load statistics. Your answers remain saved on this device.",attempts:"attempts",errors:"errors",m0:"100 correct answers to unlock the first milestone.",m1:"First milestone reached: 100 correct answers!",m2:"Milestone reached: 500 correct answers!",m3:"Milestone reached: 1,000 correct answers!"},
 ja:{eyebrowSubjects:"科目別の学習状況",subjectStats:"科目別の進捗",subjectAnswers:"回答",subjectSessions:"セッション",eyebrowProgress:"学校全体の進捗",eyebrowMilestones:"共有目標",eyebrowFocus:"重点復習",launchTitle:"学校全体の進捗",launchLead:"一つ一つの回答でクラス全体の学習を進めよう。",open:"統計を見る",title:"学校全体の進捗",intro:"統計はクラスで共有されます。個人の成績は公開されません。",loading:"統計に接続しています…",participants:"参加者",answers:"回答数",accuracy:"クラス全体の正答率",sessions:"完了したセッション",milestones:"クラスの目標",weakTitle:"復習が必要な項目",weakLead:"クラスで間違いが多かった問題です。",refresh:"更新",back:"ダッシュボードに戻る",empty:"弱点を表示するには、まだ回答数が足りません。",failed:"統計を読み込めません。回答はこの端末に保存されています。",attempts:"回",errors:"回の誤答",m0:"最初の目標まで正解100回。",m1:"最初の目標達成！正解100回！",m2:"目標達成！正解500回！",m3:"目標達成！正解1,000回！"},
 vi:{eyebrowProgress:"TIẾN ĐỘ CỦA TRƯỜNG",eyebrowMilestones:"MỤC TIÊU CHUNG",eyebrowFocus:"ÔN TẬP TRỌNG TÂM",launchTitle:"Tiến độ của trường",launchLead:"Mỗi câu trả lời giúp cả lớp cùng tiến bộ.",open:"Xem thống kê",title:"Tiến độ chung của lớp",intro:"Thống kê được chia sẻ với cả lớp và không tiết lộ kết quả cá nhân.",loading:"Đang kết nối với thống kê…",participants:"Người tham gia",answers:"Câu trả lời",accuracy:"Tỷ lệ đúng của cả lớp",sessions:"Lượt học đã hoàn thành",milestones:"Mục tiêu của lớp",weakTitle:"Nội dung cần ôn tập",weakLead:"Những câu hỏi khiến cả lớp gặp khó khăn nhất.",refresh:"Làm mới",back:"Quay lại bảng điều khiển",empty:"Chưa có đủ câu trả lời để xác định điểm yếu.",failed:"Không thể tải thống kê. Câu trả lời vẫn được lưu trên thiết bị này.",attempts:"lần thử",errors:"lỗi",m0:"Cần 100 câu trả lời đúng để mở mục tiêu đầu tiên.",m1:"Đã đạt mục tiêu đầu tiên: 100 câu đúng!",m2:"Đã đạt mục tiêu: 500 câu đúng!",m3:"Đã đạt mục tiêu: 1.000 câu đúng!"},
 "zh-CN":{eyebrowProgress:"全校进度",eyebrowMilestones:"共同目标",eyebrowFocus:"重点复习",launchTitle:"全校学习进度",launchLead:"每一次作答都能推动全班共同进步。",open:"查看统计",title:"班级整体进度",intro:"统计数据由全班共享，不会显示个人成绩。",loading:"正在连接统计数据…",participants:"参与人数",answers:"答题次数",accuracy:"全班正确率",sessions:"已完成的学习次数",milestones:"班级目标",weakTitle:"需要复习的内容",weakLead:"全班答错较多的题目。",refresh:"刷新",back:"返回控制面板",empty:"目前答题数量不足，暂时无法找出薄弱点。",failed:"无法加载统计数据。答案仍保存在此设备上。",attempts:"次尝试",errors:"次错误",m0:"答对100题即可解锁第一个目标。",m1:"达成第一个目标：答对100题！",m2:"达成目标：答对500题！",m3:"达成目标：答对1,000题！"},
 "zh-TW":{eyebrowProgress:"全校進度",eyebrowMilestones:"共同目標",eyebrowFocus:"重點複習",launchTitle:"全校學習進度",launchLead:"每一次作答都能推動全班共同進步。",open:"查看統計",title:"班級整體進度",intro:"統計資料由全班共享，不會顯示個人成績。",loading:"正在連線統計資料…",participants:"參與人數",answers:"作答次數",accuracy:"全班答對率",sessions:"已完成的學習次數",milestones:"班級目標",weakTitle:"需要複習的內容",weakLead:"全班答錯較多的題目。",refresh:"重新整理",back:"返回控制台",empty:"目前作答數量不足，暫時無法找出弱點。",failed:"無法載入統計資料。答案仍保存在此裝置上。",attempts:"次嘗試",errors:"次錯誤",m0:"答對100題即可解鎖第一個目標。",m1:"達成第一個目標：答對100題！",m2:"達成目標：答對500題！",m3:"達成目標：答對1,000題！"},
 ko:{eyebrowProgress:"학교 진행도",eyebrowMilestones:"공동 목표",eyebrowFocus:"집중 복습",launchTitle:"학교 전체 학습 진행도",launchLead:"여러분의 답변 하나하나가 학급 전체의 발전으로 이어집니다.",open:"통계 보기",title:"학급 공동 진행도",intro:"통계는 학급 전체와 공유되며 개인별 성적은 공개되지 않습니다.",loading:"통계에 연결하는 중…",participants:"참여자",answers:"제출한 답변",accuracy:"학급 전체 정답률",sessions:"완료한 학습 세션",milestones:"학급 목표",weakTitle:"다시 학습할 내용",weakLead:"학급에서 어려움을 겪은 문제입니다.",refresh:"새로고침",back:"대시보드로 돌아가기",empty:"취약점을 파악하기에 아직 답변이 충분하지 않습니다.",failed:"통계를 불러올 수 없습니다. 답변은 이 기기에 저장되어 있습니다.",attempts:"회 시도",errors:"회 오답",m0:"정답 100개를 달성하면 첫 번째 목표가 열립니다.",m1:"첫 번째 목표 달성: 정답 100개!",m2:"목표 달성: 정답 500개!",m3:"목표 달성: 정답 1,000개!"},
 es:{eyebrowProgress:"PROGRESO DE LA ESCUELA",eyebrowMilestones:"OBJETIVOS COMPARTIDOS",eyebrowFocus:"REPASO PRIORITARIO",launchTitle:"Progreso de la escuela",launchLead:"Cada respuesta ayuda a toda la clase a avanzar.",open:"Ver estadísticas",title:"Progreso colectivo",intro:"Las estadísticas se comparten con la clase y no muestran los resultados individuales.",loading:"Conectando con las estadísticas…",participants:"Participantes",answers:"Respuestas enviadas",accuracy:"Aciertos de la clase",sessions:"Sesiones completadas",milestones:"Objetivos de la clase",weakTitle:"Temas que repasar",weakLead:"Las preguntas que más dificultades han causado a la clase.",refresh:"Actualizar",back:"Volver al panel",empty:"Todavía no hay suficientes respuestas para detectar puntos débiles.",failed:"No se pudieron cargar las estadísticas. Tus respuestas siguen guardadas en este dispositivo.",attempts:"intentos",errors:"errores",m0:"Consigue 100 respuestas correctas para desbloquear el primer objetivo.",m1:"¡Primer objetivo alcanzado: 100 respuestas correctas!",m2:"¡Objetivo alcanzado: 500 respuestas correctas!",m3:"¡Objetivo alcanzado: 1.000 respuestas correctas!"},
 it:{eyebrowProgress:"PROGRESSI DELLA SCUOLA",eyebrowMilestones:"OBIETTIVI CONDIVISI",eyebrowFocus:"RIPASSO MIRATO",launchTitle:"Progressi della scuola",launchLead:"Ogni risposta aiuta tutta la classe a migliorare.",open:"Visualizza statistiche",title:"Progressi collettivi",intro:"Le statistiche sono condivise con la classe e non mostrano i risultati individuali.",loading:"Connessione alle statistiche…",participants:"Partecipanti",answers:"Risposte date",accuracy:"Percentuale di risposte corrette della classe",sessions:"Sessioni completate",milestones:"Obiettivi della classe",weakTitle:"Argomenti da ripassare",weakLead:"Le domande che hanno creato più difficoltà alla classe.",refresh:"Aggiorna",back:"Torna alla dashboard",empty:"Non ci sono ancora abbastanza risposte per individuare i punti deboli.",failed:"Impossibile caricare le statistiche. Le risposte restano salvate su questo dispositivo.",attempts:"tentativi",errors:"errori",m0:"Servono 100 risposte corrette per sbloccare il primo obiettivo.",m1:"Primo obiettivo raggiunto: 100 risposte corrette!",m2:"Obiettivo raggiunto: 500 risposte corrette!",m3:"Obiettivo raggiunto: 1.000 risposte corrette!"},
 ne:{eyebrowProgress:"विद्यालयको प्रगति",eyebrowMilestones:"साझा लक्ष्य",eyebrowFocus:"केन्द्रित पुनरावलोकन",launchTitle:"विद्यालयको प्रगति",launchLead:"हरेक उत्तरले पूरै कक्षालाई अगाडि बढाउँछ।",open:"तथ्याङ्क हेर्नुहोस्",title:"सामूहिक प्रगति",intro:"तथ्याङ्क कक्षासँग साझा गरिन्छ र व्यक्तिगत नतिजा देखाइँदैन।",loading:"तथ्याङ्कमा जडान हुँदैछ…",participants:"सहभागी",answers:"दिइएका उत्तर",accuracy:"कक्षाको सही उत्तर दर",sessions:"पूरा भएका सत्र",milestones:"कक्षाका लक्ष्य",weakTitle:"पुनरावलोकन गर्नुपर्ने विषय",weakLead:"कक्षालाई कठिन भएका प्रश्नहरू।",refresh:"ताजा गर्नुहोस्",back:"ड्यासबोर्डमा फर्कनुहोस्",empty:"कमजोर पक्ष पहिचान गर्न अझै पर्याप्त उत्तर छैनन्।",failed:"तथ्याङ्क लोड गर्न सकिएन। उत्तरहरू यही उपकरणमा सुरक्षित छन्।",attempts:"प्रयास",errors:"गल्ती",m0:"पहिलो लक्ष्य खोल्न १०० सही उत्तर चाहिन्छ।",m1:"पहिलो लक्ष्य पूरा भयो: १०० सही उत्तर!",m2:"लक्ष्य पूरा भयो: ५०० सही उत्तर!",m3:"लक्ष्य पूरा भयो: १,००० सही उत्तर!"},
 my:{eyebrowProgress:"အတန်းတိုးတက်မှု",eyebrowMilestones:"မျှဝေထားသော ရည်မှန်းချက်များ",eyebrowFocus:"အဓိက ပြန်လည်လေ့လာရန်",launchTitle:"အတန်း၏ တိုးတက်မှု",launchLead:"အဖြေတစ်ခုစီက အတန်းတစ်တန်းလုံးကို တိုးတက်စေပါတယ်။",open:"စာရင်းအင်းကြည့်ရန်",title:"အတန်း၏ စုပေါင်းတိုးတက်မှု",intro:"စာရင်းအင်းများကို အတန်းနှင့် မျှဝေထားပြီး တစ်ဦးချင်းရလဒ်များကို မဖော်ပြပါ။",loading:"စာရင်းအင်းများနှင့် ချိတ်ဆက်နေသည်…",participants:"ပါဝင်သူများ",answers:"ဖြေဆိုထားသော အဖြေများ",accuracy:"အတန်း၏ အဖြေမှန်နှုန်း",sessions:"ပြီးဆုံးသော လေ့လာမှုများ",milestones:"အတန်း၏ ရည်မှန်းချက်များ",weakTitle:"ပြန်လည်လေ့လာရန်",weakLead:"အတန်းအတွက် အခက်အခဲဖြစ်စေခဲ့သော မေးခွန်းများ။",refresh:"ပြန်လည်စတင်ရန်",back:"ဒက်ရှ်ဘုတ်သို့ ပြန်သွားရန်",empty:"အားနည်းချက်များကို ဖော်ထုတ်ရန် အဖြေမလုံလောက်သေးပါ။",failed:"စာရင်းအင်းများကို မဖွင့်နိုင်ပါ။ အဖြေများကို ဤစက်တွင် သိမ်းထားဆဲဖြစ်သည်။",attempts:"ကြိမ်ကြိုးစားမှု",errors:"ကြိမ်မှား",m0:"ပထမရည်မှန်းချက်ကို ဖွင့်ရန် အဖြေမှန် ၁၀၀ လိုအပ်သည်။",m1:"ပထမရည်မှန်းချက် ပြည့်မီပြီ: အဖြေမှန် ၁၀၀!",m2:"ရည်မှန်းချက် ပြည့်မီပြီ: အဖြေမှန် ၅၀၀!",m3:"ရည်မှန်းချက် ပြည့်မီပြီ: အဖြေမှန် ၁,၀၀၀!"},
 be:{eyebrowProgress:"ПРАГРЭС КЛАСА",eyebrowMilestones:"АГУЛЬНЫЯ МЭТЫ",eyebrowFocus:"ПРЫЯРЫТЭТНАЕ ПАЎТАРЭННЕ",launchTitle:"Прагрэс класа",launchLead:"Кожны адказ дапамагае ўсяму класу рухацца наперад.",open:"Паглядзець статыстыку",title:"Агульны прагрэс",intro:"Статыстыка даступная ўсяму класу і не раскрывае асабістыя вынікі.",loading:"Падключэнне да статыстыкі…",participants:"Удзельнікі",answers:"Дадзеныя адказы",accuracy:"Дакладнасць усяго класа",sessions:"Завершаныя сесіі",milestones:"Мэты класа",weakTitle:"Тэмы для паўтарэння",weakLead:"Пытанні, якія выклікалі найбольшыя цяжкасці ў класа.",refresh:"Абнавіць",back:"Вярнуцца да панэлі",empty:"Пакуль недастаткова адказаў, каб вызначыць слабыя месцы.",failed:"Не ўдалося загрузіць статыстыку. Адказы захаваны на гэтай прыладзе.",attempts:"спроб",errors:"памылак",m0:"Каб адкрыць першую мэту, трэба даць 100 правільных адказаў.",m1:"Першая мэта дасягнута: 100 правільных адказаў!",m2:"Мэта дасягнута: 500 правільных адказаў!",m3:"Мэта дасягнута: 1 000 правільных адказаў!"}
 };


 // Explicitly complete the subject-breakdown labels for every supported interface language.
 Object.assign(T.fr,{eyebrowSubjects:"RÉPARTITION DES RÉVISIONS",subjectStats:"Progression par matière",subjectAnswers:"réponses",subjectSessions:"sessions"});
 Object.assign(T.en,{eyebrowSubjects:"STUDY BREAKDOWN",subjectStats:"Progress by subject",subjectAnswers:"answers",subjectSessions:"sessions"});
 Object.assign(T.ja,{eyebrowSubjects:"学習内容の内訳",subjectStats:"科目別の進捗",subjectAnswers:"回答数",subjectSessions:"学習回数"});
 // Localize subject breakdown labels in every supported language.
 Object.assign(T.vi,{eyebrowSubjects:"PHÂN BỔ ÔN TẬP",subjectStats:"Tiến độ theo môn",subjectAnswers:"câu trả lời",subjectSessions:"buổi học"});
 Object.assign(T["zh-CN"],{eyebrowSubjects:"复习内容分布",subjectStats:"按科目查看进度",subjectAnswers:"答题次数",subjectSessions:"学习次数"});
 Object.assign(T["zh-TW"],{eyebrowSubjects:"複習內容分布",subjectStats:"依科目查看進度",subjectAnswers:"作答次數",subjectSessions:"學習次數"});
 Object.assign(T.ko,{eyebrowSubjects:"복습 과목 분포",subjectStats:"과목별 진행 상황",subjectAnswers:"답변 수",subjectSessions:"학습 횟수"});
 Object.assign(T.es,{eyebrowSubjects:"DISTRIBUCIÓN DEL ESTUDIO",subjectStats:"Progreso por materia",subjectAnswers:"respuestas",subjectSessions:"sesiones"});
 Object.assign(T.it,{eyebrowSubjects:"RIEPILOGO DELLO STUDIO",subjectStats:"Progressi per materia",subjectAnswers:"risposte",subjectSessions:"sessioni"});
 Object.assign(T.ne,{eyebrowSubjects:"अध्ययनको विवरण",subjectStats:"विषयअनुसार प्रगति",subjectAnswers:"उत्तरहरू",subjectSessions:"सत्रहरू"});
 Object.assign(T.my,{eyebrowSubjects:"ဘာသာရပ်အလိုက် လေ့လာမှု",subjectStats:"ဘာသာရပ်အလိုက် တိုးတက်မှု",subjectAnswers:"အဖြေများ",subjectSessions:"လေ့လာမှုအကြိမ်များ"});
 Object.assign(T.be,{eyebrowSubjects:"РАЗМЕРКА ПАЎТАРЭННЯ",subjectStats:"Прагрэс па прадметах",subjectAnswers:"адказы",subjectSessions:"сесіі"});
 // The reward meter counts correct answers, not all submitted answers.
 Object.assign(T.fr,{correctAnswers:"bonnes réponses"});
 Object.assign(T.en,{correctAnswers:"correct answers"});
 Object.assign(T.ja,{correctAnswers:"正解数"});
 Object.assign(T.vi,{correctAnswers:"câu trả lời đúng"});
 Object.assign(T["zh-CN"],{correctAnswers:"正确答案数"});
 Object.assign(T["zh-TW"],{correctAnswers:"正確答案數"});
 Object.assign(T.ko,{correctAnswers:"정답"});
 Object.assign(T.es,{correctAnswers:"respuestas correctas"});
 Object.assign(T.it,{correctAnswers:"risposte corrette"});
 Object.assign(T.ne,{correctAnswers:"सही उत्तर"});
 Object.assign(T.my,{correctAnswers:"အဖြေမှန်"});
 Object.assign(T.be,{correctAnswers:"правільныя адказы"});


 const SUBJECT_NAMES={
 fr:{"grammar-n2":"文法N2","n2-grammar":"文法N2","n3-grammar":"文法N3",vocabulary:"語彙",kanji:"漢字","theme-betsu-vocab":"テーマ別","theme-betsu-grammar":"テーマ別","theme-betsu-kanji":"テーマ別"},
 en:{"grammar-n2":"文法N2","n2-grammar":"文法N2","n3-grammar":"文法N3",vocabulary:"語彙",kanji:"漢字","theme-betsu-vocab":"テーマ別","theme-betsu-grammar":"テーマ別","theme-betsu-kanji":"テーマ別"},
 ja:{"grammar-n2":"文法N2","n2-grammar":"文法N2","n3-grammar":"文法N3",vocabulary:"語彙",kanji:"漢字","theme-betsu-vocab":"テーマ別","theme-betsu-grammar":"テーマ別","theme-betsu-kanji":"テーマ別"},
 vi:{"grammar-n2":"文法N2","n2-grammar":"文法N2","n3-grammar":"文法N3",vocabulary:"語彙",kanji:"漢字","theme-betsu-vocab":"テーマ別","theme-betsu-grammar":"テーマ別","theme-betsu-kanji":"テーマ別"},
 "zh-CN":{"grammar-n2":"文法N2","n2-grammar":"文法N2","n3-grammar":"文法N3",vocabulary:"語彙",kanji:"漢字","theme-betsu-vocab":"テーマ別","theme-betsu-grammar":"テーマ別","theme-betsu-kanji":"テーマ別"},
 "zh-TW":{"grammar-n2":"文法N2","n2-grammar":"文法N2","n3-grammar":"文法N3",vocabulary:"語彙",kanji:"漢字","theme-betsu-vocab":"テーマ別","theme-betsu-grammar":"テーマ別","theme-betsu-kanji":"テーマ別"},
 ko:{"grammar-n2":"文法N2","n2-grammar":"文法N2","n3-grammar":"文法N3",vocabulary:"語彙",kanji:"漢字","theme-betsu-vocab":"テーマ別","theme-betsu-grammar":"テーマ別","theme-betsu-kanji":"テーマ別"},
 es:{"grammar-n2":"文法N2","n2-grammar":"文法N2","n3-grammar":"文法N3",vocabulary:"語彙",kanji:"漢字","theme-betsu-vocab":"テーマ別","theme-betsu-grammar":"テーマ別","theme-betsu-kanji":"テーマ別"},
 it:{"grammar-n2":"文法N2","n2-grammar":"文法N2","n3-grammar":"文法N3",vocabulary:"語彙",kanji:"漢字","theme-betsu-vocab":"テーマ別","theme-betsu-grammar":"テーマ別","theme-betsu-kanji":"テーマ別"},
 ne:{"grammar-n2":"文法N2","n2-grammar":"文法N2","n3-grammar":"文法N3",vocabulary:"語彙",kanji:"漢字","theme-betsu-vocab":"テーマ別","theme-betsu-grammar":"テーマ別","theme-betsu-kanji":"テーマ別"},
 my:{"grammar-n2":"文法N2","n2-grammar":"文法N2","n3-grammar":"文法N3",vocabulary:"語彙",kanji:"漢字","theme-betsu-vocab":"テーマ別","theme-betsu-grammar":"テーマ別","theme-betsu-kanji":"テーマ別"},
 be:{"grammar-n2":"文法N2","n2-grammar":"文法N2","n3-grammar":"文法N3",vocabulary:"語彙",kanji:"漢字","theme-betsu-vocab":"テーマ別","theme-betsu-grammar":"テーマ別","theme-betsu-kanji":"テーマ別"}
 };
 const REWARD_COPY={
 fr:{lead:"Chaque bonne réponse fait monter la jauge commune. En participant, tu peux récupérer les récompenses débloquées par toute la classe.",target:"Prochain palier",unlocked:"Débloqué",locked:"À débloquer",claim:"Récupérer",claimed:"Récompense récupérée",contribute:"Réponds à au moins une question pour récupérer les récompenses de la classe.",badge:"Badge",title:"Titre",xp:"XP bonus",items:[["Étincelle collective","Équipe en marche","Camarade studieux"],["Force du groupe","Force collective","Pilier de la classe"],["Millier de réussites","Esprit d'équipe","Ambassadeur du savoir"],["Équipe d'élite","Équipe d'élite","Stratège collectif"],["Légende commune","Légende collective","Légende de la classe"]]},
 en:{lead:"Every correct answer fills the class meter. Take part to claim rewards unlocked by everyone.",target:"Next milestone",unlocked:"Unlocked",locked:"Locked",claim:"Claim reward",claimed:"Reward claimed",contribute:"Answer at least one question to claim class rewards.",badge:"Badge",title:"Title",xp:"Bonus XP",items:[["Collective Spark","Team Starter","Study Buddy"],["Group Strength","Collective Force","Class Pillar"],["One Thousand Wins","Team Spirit","Knowledge Ambassador"],["Elite Team","Elite Team","Collective Strategist"],["Shared Legend","Collective Legend","Class Legend"]]},
 ja:{lead:"正解するたびにクラス共通ゲージが進みます。参加して、クラス全体で解放した報酬を受け取りましょう。",target:"次の目標",unlocked:"達成",locked:"未達成",claim:"報酬を受け取る",claimed:"受取済み",contribute:"クラス報酬を受け取るには、まず1問以上回答してください。",badge:"バッジ",title:"称号",xp:"ボーナスXP",items:[["みんなのひらめき","チームの第一歩","学びの仲間"],["団結の力","団結の証","クラスの柱"],["千の正解","チームの心","知識の伝道者"],["精鋭チーム","精鋭の証","協力の達人"],["クラスの伝説","伝説のチーム","クラスの伝説"]]}
 };
 const REWARD_MILESTONES=[{id:"collective-100",target:100,xp:10},{id:"collective-500",target:500,xp:25},{id:"collective-1000",target:1000,xp:50},{id:"collective-2500",target:2500,xp:100},{id:"collective-5000",target:5000,xp:200}];
 function renderRewards(correct,myAnswers){
  const host=$("collective-rewards");if(!host)return;
  const copy=REWARD_COPY[language()]||REWARD_COPY.en,next=REWARD_MILESTONES.find(item=>correct<item.target);
  host.innerHTML='<p class="collective-reward-lead">'+copy.lead+'</p><div class="collective-reward-next">'+copy.target+': <strong>'+(next?number(next.target):"MAX")+'</strong></div><div class="collective-reward-list">'+REWARD_MILESTONES.map((item,index)=>{
   const unlocked=correct>=item.target,claimed=!!window.hasCollectiveRewardClaim?.(item.id),canClaim=unlocked&&myAnswers>0&&!claimed,progress=Math.min(100,Math.round(correct/item.target*100)),reward=copy.items[index];
   return '<article class="collective-reward-card '+(unlocked?"is-unlocked":"")+'"><div class="collective-reward-card-top"><span class="collective-reward-icon">'+["✦","盾","千","王","冠"][index]+'</span><span class="collective-reward-status">'+(unlocked?copy.unlocked:copy.locked)+'</span></div><strong class="collective-reward-name">'+reward[0]+'</strong><div class="collective-reward-meter"><i style="width:'+progress+'%"></i></div><small>'+number(Math.min(correct,item.target))+' / '+number(item.target)+' '+tr("correctAnswers")+'</small><div class="collective-reward-prizes"><span>◆ '+copy.badge+': <b>'+reward[1]+'</b></span><span>称号 · '+copy.title+': <b>'+reward[2]+'</b></span><span>＋'+item.xp+' '+copy.xp+'</span></div>'+(canClaim?'<button type="button" class="collective-reward-claim" data-collective-reward="'+item.id+'" data-xp="'+item.xp+'">'+copy.claim+'</button>':(claimed?'<span class="collective-reward-claimed">✓ '+copy.claimed+'</span>':(unlocked?'<small class="collective-reward-contribute">'+copy.contribute+'</small>':"")))+'</article>';
  }).join("")+'</div>';
  host.querySelectorAll("[data-collective-reward]").forEach(button=>button.addEventListener("click",()=>{
   const ok=window.claimCollectiveReward?.(button.dataset.collectiveReward,Number(button.dataset.xp));
   if(ok)renderRewards(correct,myAnswers);
  }));
 }

 function language(){
  const selected=$("language-select")&&$("language-select").value;if(T[selected])return selected;
  try{const saved=localStorage.getItem("shinkanzenN2Language");if(saved&&T[saved])return saved;}catch(error){}
  return "fr";
 }
 function tr(k){const dict=T[language()]||T.fr;return dict[k]||T.en[k]||T.fr[k]||k}
 function labels(){document.querySelectorAll("[data-collective]").forEach(el=>el.textContent=tr(el.dataset.collective))}
 function number(n){const locale=({"zh-CN":"zh-CN","zh-TW":"zh-TW",ja:"ja-JP",en:"en-US",vi:"vi-VN",ko:"ko-KR",es:"es-ES",it:"it-IT",ne:"ne-NP",my:"my-MM",be:"be-BY",fr:"fr-FR"})[language()]||"en-US";return (Number(n)||0).toLocaleString(locale)}
 function escapeHtml(v){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
 function questionName(key){
  const match=String(key||"").match(/^([^:]+):(.*)$/),source=match?match[1]:"",raw=match?match[2]:String(key||"");
  let name=raw;
  if(source==="n3-grammar"){const bank=window.N3_QUIZ_DATA,q=bank&&bank.questions&&bank.questions.find(item=>String(item.id||"")===raw);if(q)name=q.prompt||raw;}
  if(source==="grammar"||!source){
   const bank=window.GRAMMAR_QUIZ_DATA,grammar=bank&&bank.grammar&&bank.grammar.find(item=>String(item.id||"")===raw);
   if(grammar&&grammar.name)name=grammar.name;
   else{const q=bank&&bank.questions&&bank.questions.find(item=>String(item.grammar||"")===raw);if(q&&q.grammar){const g=bank.grammar&&bank.grammar.find(item=>item.id===q.grammar);if(g&&g.name)name=g.name;}}
  }
  if(source==="vocabulary"||!source){const bank=window.VOCABULARY_QUIZ_DATA,q=bank&&bank.questions&&bank.questions.find(item=>String(item.id||"")===raw);if(q)name=q.term||q.word||q.name||raw;}
  if(source==="kanji"){const rows=Array.isArray(window.KANJI_STUDY_DATA)?window.KANJI_STUDY_DATA:[],item=rows.find(entry=>String(entry.id||entry.__studyId||[entry.step,entry.number,entry.word,entry.example].join("|"))===raw);if(item)name=(item.word||raw)+(item.kanji?" · "+item.kanji:"");}
  const labels={"n3-grammar":"文法N3","grammar":"文法N2","vocabulary":"語彙","theme-betsu-vocab":"テーマ別","theme-betsu-grammar":"テーマ別","theme-betsu-kanji":"テーマ別","kanji":"漢字"};
  return labels[source]?labels[source]+" · "+name:name;
 }
 async function load(){
  labels();const status=$("collective-status"),stats=$("collective-stats"),weak=$("collective-weak-points");
  status.hidden=false;status.classList.remove("error");status.textContent=tr("loading");stats.hidden=true;
  try{
   const sync=window.collectiveSync;if(!sync||!(await sync.ready))throw new Error("Anonymous connection unavailable");
   const courseId=window.KIMATSU_ACTIVE_COURSE==="2"?"2":"1";const [o,p]=await Promise.all([sync.getOverview(courseId),sync.getWeakPoints(10,courseId)]);let subjectRows=[];try{subjectRows=await sync.getSubjectStats(courseId);}catch(subjectError){console.warn("[Collective subject stats]",subjectError);}
   const total=Number(o.total_answers)||0,correct=Number(o.correct_answers)||0,myAnswers=Number(o.my_answers)||0;
   renderRewards(correct,myAnswers);
   $("collective-participants").textContent=number(o.participants);$("collective-answers").textContent=number(total);$("collective-accuracy").textContent=(total?Math.round(correct/total*100):0)+" %";$("collective-sessions").textContent=number(o.completed_sessions);
   const level=correct>=1000?3:correct>=500?2:correct>=100?1:0;$("collective-milestone").textContent=tr("m"+level);
   weak.innerHTML=p.length?p.map(x=>{const rate=Math.max(0,Math.min(100,Number(x.error_rate)||0));return '<article class="collective-weak-item"><strong>'+escapeHtml(questionName(x.question_key))+'</strong><small>'+number(x.wrong_answers)+' '+tr("errors")+' / '+number(x.attempts)+' '+tr("attempts")+' · '+rate.toLocaleString(({"zh-CN":"zh-CN","zh-TW":"zh-TW",ja:"ja-JP",en:"en-US",vi:"vi-VN",ko:"ko-KR",es:"es-ES",it:"it-IT",ne:"ne-NP",my:"my-MM",be:"be-BY",fr:"fr-FR"})[language()]||"en-US")+' %</small><span class="collective-weak-track"><i style="width:'+rate+'%"></i></span></article>'}).join(""):'<p class="muted">'+tr("empty")+'</p>';
   const subjectHost=$("collective-subject-stats");
   if(subjectHost){
    const definitions=[
     {id:"grammar-n2",name:"文法N2",icon:"文"},
     {id:"n3-grammar",name:"文法N3",icon:"文"},
     {id:"vocabulary",name:"語彙",icon:"語"},
     {id:"kanji",name:"漢字",icon:"漢"},
     {id:"theme-betsu",name:"テーマ別",icon:"話"}
    ];
    const totals=new Map(definitions.map(item=>[item.id,{answers:0,correct:0,sessions:0}]));
    subjectRows.forEach(row=>{
     const raw=String(row.subject_id||row.subjectId||row.subject||"");
     let id=raw;
     if(raw==="n2-grammar")id="grammar-n2";
     if(raw.startsWith("theme-betsu-"))id="theme-betsu";
     if(!totals.has(id))return; // Mixed challenges are not assigned to a single subject.
     const target=totals.get(id);
     target.answers+=Number(row.total_answers??row.answers??row.attempts??row.total_questions)||0;
     target.correct+=Number(row.correct_answers??row.correct??row.correct_count)||0;
     target.sessions+=Number(row.completed_sessions??row.sessions??row.session_count)||0;
    });
    subjectHost.innerHTML='<div class="collective-subject-grid">'+definitions.map(item=>{
     const value=totals.get(item.id),hasData=value.answers>0,accuracy=hasData?Math.round(value.correct/value.answers*100):null;
     return '<article class="collective-subject-item'+(hasData?' has-data':' no-data')+'"><div class="collective-subject-top"><span class="collective-subject-icon" aria-hidden="true">'+item.icon+'</span><strong>'+item.name+'</strong><span class="collective-subject-rate">'+(hasData?number(accuracy)+' %':'—')+'</span></div><div class="collective-subject-track"><i style="width:'+(hasData?accuracy:0)+'%"></i></div><div class="collective-subject-meta"><span>'+number(value.correct)+' / '+number(value.answers)+' '+tr("subjectAnswers")+'</span><span>'+number(value.sessions)+' '+tr("subjectSessions")+'</span></div></article>';
    }).join('')+'</div><p class="collective-subject-note">'+(language()==="ja"?"複数科目を組み合わせたチャレンジは、科目別の集計には含めていません。":language()==="fr"?"Les défis qui mélangent plusieurs matières ne sont pas répartis artificiellement entre les matières.":"Mixed-subject challenges are not artificially assigned to individual subjects.")+'</p>';
   }
   stats.hidden=false;status.hidden=true;
  }catch(e){console.warn("[Collective dashboard]",e);status.classList.add("error");status.textContent=tr("failed")}
 }
 function switchScreen(name){document.querySelectorAll(".screen").forEach(el=>el.classList.remove("active"));const target=$("screen-"+name);if(target)target.classList.add("active");window.scrollTo({top:0,behavior:"smooth"});}
 document.addEventListener("DOMContentLoaded",()=>{
  labels();
  $("dashboard-collective-btn")?.addEventListener("click",()=>{switchScreen("collective");load()});
  $("collective-refresh")?.addEventListener("click",load);
  $("collective-back")?.addEventListener("click",()=>switchScreen("dashboard"));
  $("language-select")?.addEventListener("change",()=>{labels();if($("screen-collective")?.classList.contains("active"))load()});
  try{const observer=new MutationObserver(()=>{if($("screen-collective")?.classList.contains("active"))labels()});observer.observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});}catch(error){}
 });
 window.collectiveDashboard={refresh:load,translate:labels};
})();