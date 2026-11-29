"use strict";
const DATA=window.GRAMMAR_QUIZ_DATA, STORE_KEY="shinkanzen-n2-quiz-v1";
const LANGS=["vi","zh-CN","zh-TW","ko","es","it","ne","my","fr","en","be"];
const UI={
vi:{eyebrow:"Biến ngữ pháp thành kỹ năng.",subtitle:"新完全マスター文法 · Bài 1–8",step1:"BƯỚC 01",chooseLanguage:"Chọn ngôn ngữ giải thích",languageNote:"Câu hỏi và lựa chọn luôn bằng tiếng Nhật.",language:"Ngôn ngữ",prepare:"Xem bảng ôn tập",savedProgress:"Tìm thấy phiên học đã lưu.",resume:"Tiếp tục",step2:"BƯỚC 02",reviewTitle:"Ôn tập ngữ pháp · Bài 6–8",reviewIntro:"Xem lại cấu trúc, cách dùng và sắc thái trước khi bắt đầu.",back:"Quay lại",startQuiz:"Bắt đầu bài kiểm tra",practice:"LUYỆN TẬP",pause:"Tạm dừng",restart:"Làm lại",fifty:"50/50",next:"Câu tiếp theo",quickReference:"TRA CỨU NHANH",referenceNote:"Bài 6–8 · cấu trúc trong các lựa chọn",paused:"Đã tạm dừng",pauseText:"Tiến độ đã được lưu trên thiết bị này.",continueQuiz:"Tiếp tục",home:"Trang chủ",finished:"HOÀN THÀNH",resultTitle:"Tổng kết buổi học",score:"Điểm",completed:"Câu đã làm",outOf:"trên 100",chapterResults:"Kết quả theo bài",reviewMistakes:"Nội dung cần ôn lại",missedQuestions:"Câu trả lời sai",retry:"Làm lại 100 câu",correct:"Chính xác!",incorrect:"Chưa chính xác",correctAnswer:"Đáp án đúng",fiftyDone:"Đã loại hai phương án sai.",allCorrect:"Tuyệt vời! Không có câu sai.",noMistakes:"Không có lỗi lặp lại đáng chú ý.",noMisses:"Không có câu sai.",reason:"Đây là cấu trúc phù hợp nhất với ngữ cảnh.",restartConfirm:"Xóa tiến độ hiện tại và bắt đầu lại?" },
"zh-CN":{eyebrow:"把语法变成真正的能力。",subtitle:"新完全マスター文法 · 第1–8课",step1:"步骤 01",chooseLanguage:"选择讲解语言",languageNote:"题目和选项均为日语。",language:"语言",prepare:"查看复习资料",savedProgress:"发现已保存的答题进度。",resume:"继续",step2:"步骤 02",reviewTitle:"语法复习 · 第6–8课",reviewIntro:"开始答题前，先复习语法形式、用法和语感。",back:"返回",startQuiz:"开始测验",practice:"练习模式",pause:"暂停",restart:"重新开始",fifty:"二选一",next:"下一题",quickReference:"快速查阅",referenceNote:"第6–8课 · 选项中的语法",paused:"已暂停",pauseText:"进度已保存在这台设备上。",continueQuiz:"继续测验",home:"首页",finished:"已完成",resultTitle:"本次学习总结",score:"得分",completed:"已完成题目",outOf:"共100题",chapterResults:"各课成绩",reviewMistakes:"需要复习的内容",missedQuestions:"答错的题目",retry:"重新做100题",correct:"回答正确！",incorrect:"回答错误",correctAnswer:"正确答案",fiftyDone:"已排除两个错误选项。",noMistakes:"没有明显重复出现的错误。",noMisses:"没有答错的题目。",reason:"该语法形式最符合句子的语境。",restartConfirm:"要删除当前进度并重新开始吗？"},
"zh-TW":{eyebrow:"把文法轉化為真正的能力。",subtitle:"新完全マスター文法 · 第1–8課",step1:"步驟 01",chooseLanguage:"選擇解說語言",languageNote:"題目和選項皆為日文。",language:"語言",prepare:"查看複習資料",savedProgress:"找到已儲存的作答進度。",resume:"繼續",step2:"步驟 02",reviewTitle:"文法複習 · 第6–8課",reviewIntro:"開始作答前，先複習文法形式、用法與語感。",back:"返回",startQuiz:"開始測驗",practice:"練習模式",pause:"暫停",restart:"重新開始",fifty:"二選一",next:"下一題",quickReference:"快速查閱",referenceNote:"第6–8課 · 選項中的文法",paused:"已暫停",pauseText:"進度已儲存在這台裝置上。",continueQuiz:"繼續測驗",home:"首頁",finished:"已完成",resultTitle:"本次學習總結",score:"得分",completed:"已完成題目",outOf:"共100題",chapterResults:"各課成績",reviewMistakes:"需要複習的內容",missedQuestions:"答錯的題目",retry:"重新作答100題",correct:"回答正確！",incorrect:"回答錯誤",correctAnswer:"正確答案",fiftyDone:"已排除兩個錯誤選項。",noMistakes:"沒有明顯重複出現的錯誤。",noMisses:"沒有答錯的題目。",reason:"此文法形式最符合句子的語境。",restartConfirm:"要刪除目前進度並重新開始嗎？"},
ko:{eyebrow:"문법을 실력으로.",subtitle:"新完全マスター文法 · 1~8과",step1:"단계 01",chooseLanguage:"해설 언어 선택",languageNote:"문제와 선택지는 일본어로 제공됩니다.",language:"언어",prepare:"복습 자료 보기",savedProgress:"저장된 학습 기록을 찾았습니다.",resume:"이어하기",step2:"단계 02",reviewTitle:"문법 복습 · 6~8과",reviewIntro:"퀴즈를 시작하기 전에 문형, 용법, 뉘앙스를 복습하세요.",back:"뒤로",startQuiz:"퀴즈 시작",practice:"연습 모드",pause:"일시 정지",restart:"다시 시작",fifty:"50:50",next:"다음 문제",quickReference:"빠른 문법 참조",referenceNote:"6~8과 · 선택지에 등장하는 문형",paused:"일시 정지됨",pauseText:"진행 상황이 이 기기에 저장되었습니다.",continueQuiz:"퀴즈 계속하기",home:"홈",finished:"완료",resultTitle:"학습 결과",score:"점수",completed:"완료한 문제",outOf:"총 100문제",chapterResults:"과별 결과",reviewMistakes:"복습할 내용",missedQuestions:"틀린 문제",retry:"100문제 다시 풀기",correct:"정답입니다!",incorrect:"오답입니다",correctAnswer:"정답",fiftyDone:"오답 두 개를 제외했습니다.",noMistakes:"반복적으로 틀린 문형이 없습니다.",noMisses:"틀린 문제가 없습니다.",reason:"이 문법 형식이 문맥에 가장 잘 맞습니다.",restartConfirm:"현재 진행 상황을 지우고 다시 시작할까요?"},
es:{eyebrow:"Convierte la gramática en una habilidad.",subtitle:"新完全マスター文法 · Capítulos 1–8",step1:"PASO 01",chooseLanguage:"Elige el idioma de las explicaciones",languageNote:"Las preguntas y las alternativas están en japonés.",language:"Idioma",prepare:"Ver el material de repaso",savedProgress:"Se encontró una sesión guardada.",resume:"Continuar",step2:"PASO 02",reviewTitle:"Repaso de gramática · capítulos 6–8",reviewIntro:"Repasa las formas, sus usos y matices antes de empezar.",back:"Volver",startQuiz:"Comenzar la prueba",practice:"MODO DE PRÁCTICA",pause:"Pausa",restart:"Reiniciar",fifty:"50/50",next:"Siguiente pregunta",quickReference:"CONSULTA RÁPIDA",referenceNote:"Capítulos 6–8 · formas en las alternativas",paused:"Sesión en pausa",pauseText:"Tu avance quedó guardado en este dispositivo.",continueQuiz:"Seguir con la prueba",home:"Inicio",finished:"SESIÓN COMPLETADA",resultTitle:"Resumen de la sesión",score:"Puntaje",completed:"Preguntas respondidas",outOf:"de 100",chapterResults:"Resultados por capítulo",reviewMistakes:"Contenidos que conviene repasar",missedQuestions:"Preguntas incorrectas",retry:"Volver a responder las 100 preguntas",correct:"¡Correcto!",incorrect:"Respuesta incorrecta",correctAnswer:"Respuesta correcta",fiftyDone:"Se eliminaron dos alternativas incorrectas.",noMistakes:"No se observan errores repetidos.",noMisses:"No hay respuestas incorrectas.",reason:"Esta estructura gramatical es la que mejor calza con el contexto.",restartConfirm:"¿Quieres borrar el avance actual y comenzar de nuevo?"},
it:{eyebrow:"Trasforma la grammatica in abilità.",subtitle:"新完全マスター文法 · Capitoli 1–8",step1:"PASSO 01",chooseLanguage:"Scegli la lingua delle spiegazioni",languageNote:"Domande e risposte sono in giapponese.",language:"Lingua",prepare:"Apri la scheda di ripasso",savedProgress:"È stata trovata una sessione salvata.",resume:"Riprendi",step2:"PASSO 02",reviewTitle:"Ripasso grammaticale · capitoli 6–8",reviewIntro:"Ripassa forme, usi e sfumature prima di iniziare il quiz.",back:"Indietro",startQuiz:"Inizia il quiz",practice:"MODALITÀ ESERCIZIO",pause:"Pausa",restart:"Ricomincia",fifty:"50/50",next:"Domanda successiva",quickReference:"CONSULTAZIONE RAPIDA",referenceNote:"Capitoli 6–8 · forme nelle opzioni",paused:"Sessione in pausa",pauseText:"I tuoi progressi sono salvati su questo dispositivo.",continueQuiz:"Continua il quiz",home:"Home",finished:"SESSIONE COMPLETATA",resultTitle:"Riepilogo della sessione",score:"Punteggio",completed:"Domande completate",outOf:"su 100",chapterResults:"Risultati per capitolo",reviewMistakes:"Argomenti da ripassare",missedQuestions:"Domande sbagliate",retry:"Rifai le 100 domande",correct:"Corretto!",incorrect:"Non corretto",correctAnswer:"Risposta corretta",fiftyDone:"Sono state eliminate due opzioni errate.",noMistakes:"Non emergono errori ricorrenti.",noMisses:"Nessuna risposta errata.",reason:"Questa forma grammaticale è la più adatta al contesto.",restartConfirm:"Cancellare i progressi attuali e ricominciare?"},
ne:{eyebrow:"व्याकरणलाई सीपमा बदल्नुहोस्।",subtitle:"新完全マスター文法 · पाठ १–८",step1:"चरण ०१",chooseLanguage:"व्याख्याको भाषा छान्नुहोस्",languageNote:"प्रश्न र विकल्प जापानी भाषामा छन्।",language:"भाषा",prepare:"पुनरावृत्ति सामग्री हेर्नुहोस्",savedProgress:"सुरक्षित गरिएको अभ्यास भेटियो।",resume:"जारी राख्नुहोस्",step2:"चरण ०२",reviewTitle:"व्याकरण पुनरावृत्ति · पाठ ६–८",reviewIntro:"क्विज सुरु गर्नुअघि रूप, प्रयोग र सूक्ष्म अर्थ पुनरावलोकन गर्नुहोस्।",back:"पछाडि",startQuiz:"क्विज सुरु गर्नुहोस्",practice:"अभ्यास मोड",pause:"रोक्नुहोस्",restart:"फेरि सुरु गर्नुहोस्",fifty:"५०/५०",next:"अर्को प्रश्न",quickReference:"छिटो सन्दर्भ",referenceNote:"पाठ ६–८ · विकल्पमा आएका व्याकरण रूप",paused:"अभ्यास रोकिएको छ",pauseText:"तपाईंको प्रगति यही उपकरणमा सुरक्षित छ।",continueQuiz:"क्विज जारी राख्नुहोस्",home:"मुखपृष्ठ",finished:"सत्र पूरा भयो",resultTitle:"सत्रको नतिजा",score:"अङ्क",completed:"पूरा गरिएका प्रश्न",outOf:"१०० मध्ये",chapterResults:"पाठअनुसार नतिजा",reviewMistakes:"पुनरावृत्ति गर्नुपर्ने विषय",missedQuestions:"गलत उत्तर भएका प्रश्न",retry:"१०० प्रश्न फेरि गर्नुहोस्",correct:"सही!",incorrect:"गलत उत्तर",correctAnswer:"सही उत्तर",fiftyDone:"दुईवटा गलत विकल्प हटाइयो।",noMistakes:"बारम्बार दोहोरिएका गल्ती भेटिएनन्।",noMisses:"गलत उत्तर छैन।",reason:"यो व्याकरण रूप वाक्यको सन्दर्भसँग सबैभन्दा उपयुक्त छ।",restartConfirm:"हालको प्रगति मेटाएर फेरि सुरु गर्ने?"},
my:{eyebrow:"သဒ္ဒါကို ကျွမ်းကျင်မှုအဖြစ် ပြောင်းလဲပါ။",subtitle:"新完全マスター文法 · အခန်း ၁–၈",step1:"အဆင့် ၀၁",chooseLanguage:"ရှင်းလင်းချက်ဘာသာစကား ရွေးပါ",languageNote:"မေးခွန်းနှင့် ရွေးချယ်စရာများသည် ဂျပန်ဘာသာဖြစ်သည်။",language:"ဘာသာစကား",prepare:"ပြန်လည်လေ့လာရန် ဖွင့်ပါ",savedProgress:"သိမ်းထားသော လေ့ကျင့်မှုကို တွေ့ရှိသည်။",resume:"ဆက်လုပ်ရန်",step2:"အဆင့် ၀၂",reviewTitle:"သဒ္ဒါ ပြန်လည်လေ့လာခြင်း · အခန်း ၆–၈",reviewIntro:"စတင်မဖြေဆိုမီ ပုံစံနှင့် အသုံးပြုပုံကို ပြန်ဖတ်ပါ။",back:"နောက်သို့",startQuiz:"မေးခွန်းစတင်ရန်",practice:"လေ့ကျင့်မှု",pause:"ခဏရပ်ရန်",restart:"ပြန်စရန်",fifty:"၅၀/၅၀",next:"နောက်မေးခွန်း",quickReference:"အမြန်ကိုးကားရန်",referenceNote:"အခန်း ၆–၈ · ရွေးချယ်စရာများရှိ သဒ္ဒါပုံစံများ",paused:"ခဏရပ်ထားသည်",pauseText:"သင်၏တိုးတက်မှုကို ဤစက်တွင် သိမ်းထားသည်။",continueQuiz:"ဆက်လက်ဖြေဆိုရန်",home:"ပင်မစာမျက်နှာ",finished:"ပြီးဆုံးပါပြီ",resultTitle:"လေ့လာမှုရလဒ်",score:"ရမှတ်",completed:"ဖြေဆိုပြီးသော မေးခွန်း",outOf:"၁၀၀ ခုအနက်",chapterResults:"အခန်းအလိုက် ရလဒ်",reviewMistakes:"ပြန်လည်လေ့လာရန်",missedQuestions:"မှားယွင်းသော မေးခွန်းများ",retry:"မေးခွန်း ၁၀၀ ကို ပြန်ဖြေပါ",correct:"မှန်ကန်ပါသည်!",incorrect:"မမှန်ပါ",correctAnswer:"အဖြေမှန်",fiftyDone:"မမှန်သော ရွေးချယ်စရာနှစ်ခုကို ဖယ်ရှားထားသည်။",noMistakes:"ထပ်ခါတလဲလဲ မှားသော ပုံစံမတွေ့ပါ။",noMisses:"မှားသောအဖြေ မရှိပါ။",reason:"ဤသဒ္ဒါပုံစံသည် ဝါကျအခြေအနေနှင့် အကိုက်ညီဆုံးဖြစ်သည်။",restartConfirm:"လက်ရှိတိုးတက်မှုကို ဖျက်ပြီး ပြန်စမလား။"},
fr:{eyebrow:"Fais de la grammaire une compétence active.",subtitle:"新完全マスター文法 · Chapitres 1–8",step1:"ÉTAPE 01",chooseLanguage:"Choisis la langue des explications",languageNote:"Les questions et les propositions sont en japonais.",language:"Langue",prepare:"Afficher la fiche de révision",savedProgress:"Une session sauvegardée a été trouvée.",resume:"Reprendre",step2:"ÉTAPE 02",reviewTitle:"Révision grammaticale · chapitres 6 à 8",reviewIntro:"Relis les formes, leurs usages et leurs nuances avant de commencer.",back:"Retour",startQuiz:"Commencer le quiz",practice:"MODE ENTRAÎNEMENT",pause:"Pause",restart:"Recommencer",fifty:"50/50",next:"Question suivante",quickReference:"RÉFÉRENCE RAPIDE",referenceNote:"Chapitres 6 à 8 · formes présentes dans les propositions",paused:"Session en pause",pauseText:"Ta progression est sauvegardée sur cet appareil.",continueQuiz:"Reprendre le quiz",home:"Accueil",finished:"SESSION TERMINÉE",resultTitle:"Bilan de ta session",score:"Score",completed:"Questions terminées",outOf:"sur 100",chapterResults:"Résultats par chapitre",reviewMistakes:"Points à revoir",missedQuestions:"Questions ratées",retry:"Recommencer les 100 questions",correct:"Bonne réponse !",incorrect:"Ce n'est pas la bonne réponse",correctAnswer:"Bonne réponse",fiftyDone:"Deux propositions incorrectes ont été éliminées.",noMistakes:"Aucune erreur récurrente notable.",noMisses:"Aucune réponse incorrecte.",reason:"Cette forme grammaticale est celle qui convient le mieux au contexte.",restartConfirm:"Effacer la progression actuelle et recommencer ?"}
};

UI.en={eyebrow:"Turn grammar into a skill.",subtitle:"新完全マスター文法 · Chapters 1–8",step1:"STEP 01",chooseLanguage:"Choose the explanation language",languageNote:"Questions and answer choices are in Japanese.",language:"Language",prepare:"Open the review guide",savedProgress:"A saved session was found.",resume:"Resume",step2:"STEP 02",reviewTitle:"Grammar review · Chapters 1–8",reviewIntro:"Review the forms, usage and nuances before starting.",back:"Back",startQuiz:"Start the quiz",practice:"PRACTICE MODE",pause:"Pause",restart:"Restart",fifty:"50/50",next:"Next question",quickReference:"REMINDER",referenceNote:"Grammar patterns appearing in the question and choices",paused:"Paused",pauseText:"Your progress has been saved on this device.",continueQuiz:"Continue",home:"Home",finished:"SESSION COMPLETE",resultTitle:"Session summary",score:"Score",completed:"Questions answered",outOf:"out of 100",chapterResults:"Results by chapter",reviewMistakes:"Topics to review",missedQuestions:"Incorrect answers",retry:"Retry all 100 questions",correct:"Correct!",incorrect:"Not quite",correctAnswer:"Correct answer",fiftyDone:"Two incorrect options have been removed.",allCorrect:"Excellent! No incorrect answers.",noMistakes:"No recurring mistakes found.",noMisses:"No incorrect answers.",reason:"This grammar pattern best fits the context.",restartConfirm:"Clear the current progress and start again?"};
UI.be={eyebrow:"Ператвары японскую граматыку ў навык.",subtitle:"新完全マスター文法 · Раздзелы 1–8",step1:"КРОК 01",chooseLanguage:"Выберы мову тлумачэнняў",languageNote:"Пытанні і варыянты адказаў пададзены па-японску.",language:"Мова",prepare:"Адкрыць матэрыялы для паўтарэння",savedProgress:"Знойдзена захаваная сесія.",resume:"Працягнуць",step2:"КРОК 02",reviewTitle:"Паўтарэнне граматыкі · раздзелы 1–8",reviewIntro:"Паўтары формы, ужыванне і адценні значэння перад пачаткам.",back:"Назад",startQuiz:"Пачаць тэст",practice:"ТРЭНІРОЎКА",pause:"Паўза",restart:"Пачаць нанова",fifty:"50/50",next:"Наступнае пытанне",quickReference:"НАГАДВАННЕ",referenceNote:"Граматычныя формы з пытання і варыянтаў адказу",paused:"Паўза",pauseText:"Твой прагрэс захаваны на гэтай прыладзе.",continueQuiz:"Працягнуць тэст",home:"Галоўная",finished:"СЕСІЯ ЗАВЕРШАНА",resultTitle:"Вынікі сесіі",score:"Вынік",completed:"Адказана пытанняў",outOf:"са 100",chapterResults:"Вынікі па раздзелах",reviewMistakes:"Што трэба паўтарыць",missedQuestions:"Памылковыя адказы",retry:"Паўтарыць усе 100 пытанняў",correct:"Правільна!",incorrect:"Няправільна",correctAnswer:"Правільны адказ",fiftyDone:"Два няправільныя варыянты выключаны.",allCorrect:"Выдатна! Няма памылковых адказаў.",noMistakes:"Паўтаральных памылак не выяўлена.",noMisses:"Няма памылковых адказаў.",reason:"Гэтая граматычная форма найлепш адпавядае кантэксту.",restartConfirm:"Ачысціць бягучы прагрэс і пачаць нанова?"};

const GLOSS={
ni_kagirazu:["Không chỉ giới hạn ở…","不限于……","不限於……","~에 한정되지 않고","no solo…","non solo…","…मा मात्र सीमित नभई","…တွင်သာ ကန့်သတ်မထားဘဲ","Pas seulement…"],
nominarazu:["Không những… mà còn… (trang trọng)","不仅……而且……（正式）","不僅……而且……（正式）","~뿐만 아니라（격식）","no solo…, sino también…","non solo…, ma anche…","…मात्र होइन, … पनि","…သာမက …လည်း","Non seulement… mais aussi…"],
bakari_ka:["Không những… mà còn (thêm điều bất ngờ)","不仅……而且还……","不僅……而且還……","~뿐 아니라 ~까지","no solo…, sino que además…","non solo…, ma addirittura…","…मात्र होइन, बरु … पनि","…သာမက ထို့အပြင်…","Non seulement… mais encore…"],
wa_motoyori:["Đương nhiên là… và còn…","不用说……，也……","不用說……，也……","~은 물론이고","por supuesto…, y también…","naturalmente…, e anche…","… त झन् भन्ने नै भयो, साथै…","…သည် ပြောစရာမလိုဘဲ …လည်း","Sans même parler de…"],
ue_ni:["Hơn nữa; thêm một đặc điểm cùng chiều","而且；再加上","而且；再加上","~한 데다가","además de…","oltre a…","त्यसमाथि…","ထို့အပြင်…","En plus de…"],
ni_kanshite:["Về; liên quan đến","关于；有关","關於；有關","~에 관하여","con respecto a…","riguardo a…","…बारेमा","…နှင့်ပတ်သက်၍","Concernant…"],
wo_megutte:["Xung quanh; liên quan đến một cuộc tranh luận","围绕；围绕某事的争论","圍繞；圍繞某事的爭論","~을 둘러싸고","en torno a…","intorno a…","…लाई लिएर","…ကို အကြောင်းပြု၍","Autour de…"],
ni_kakete:["Xét về; khi nói đến một lĩnh vực nổi trội","说到……方面","說到……方面","~에 관해서는","en cuanto a…","per quanto riguarda…","…को सन्दर्भमा भने","…အပိုင်းမှာတော့","Quand il s’agit de…"],
ni_taishite:["Đối với; trái lại so với","对于；与……相对","對於；與……相對","~에 대해; ~와 대조적으로","frente a…","nei confronti di…","…प्रति; …को विपरीत","…အပေါ်; …နှင့် ဆန့်ကျင်၍","À l’égard de… ; par opposition à…"],
ni_kotaete:["Đáp lại; đáp ứng yêu cầu","回应；满足要求","回應；滿足要求","~에 부응하여","en respuesta a…","in risposta a…","…को मागअनुसार","…၏ တောင်းဆိုချက်ကို တုံ့ပြန်၍","En réponse à…"],
wo_moto:["Dựa trên; lấy làm chất liệu","以……为基础；以……为素材","以……為基礎；以……為素材","~을 바탕으로","a partir de…","partendo da…","…लाई आधार बनाएर","…ကို အခြေခံ၍","En se basant sur…"],
ni_motozuki:["Dựa trên căn cứ, dữ liệu hoặc quy tắc","根据；基于","根據；基於","~에 근거하여","basándose en…","sulla base di…","…मा आधारित भएर","…အပေါ် အခြေခံ၍","Sur la base de…"],
ni_sotte:["Theo; tuân theo kế hoạch hoặc chỉ dẫn","按照；沿着","按照；沿著","~에 따라","siguiendo…","seguendo…","…अनुसार","…နှင့်အညီ","En suivant…"],
no_moto:["Dưới sự chỉ đạo hoặc trong khuôn khổ","在……之下；在……指导下","在……之下；在……指導下","~의 지도 아래; ~하에서","bajo…","sotto…","…को अधीनमा","…၏ လမ်းညွှန်မှုအောက်တွင်","Sous…"],
mukeda:["Dành cho; hướng đến đối tượng","面向；专为……设计","面向；專為……設計","~을 대상으로 한","destinado a…","destinato a…","…का लागि बनाइएको","…အတွက် ရည်ရွယ်ထားသော","Destiné à…"],

sai:["Nhân dịp; vào lúc","在……之际","在……之際","~할 때; ~할 즈음","con ocasión de…","in occasione di…","…का बेला","…को अवसरमा","À l’occasion de…"],
ni_sai:["Nhân dịp bắt đầu một việc quan trọng","在开始重要事项之际","在開始重要事項之際","중요한 일을 시작할 때","al emprender…","nell'intraprendere…","महत्त्वपूर्ण काम सुरु गर्दा","महत्त्वကြီးသော ကိစ္စတစ်ခု စတင်ချိန်တွင်","Au moment d’entreprendre…"],
totan:["Vừa mới… thì ngay lập tức","刚一……就……","才一……就……","막 ~하자마자","nada más…","non appena…","…गर्नासाथ","…လုပ်လိုက်သည်နှင့်","À peine… que…"],
ka_to_omou:["Vừa tưởng… thì đã…","刚一……就……","才一……就……","~하나 싶더니 곧","apenas… cuando…","appena… che…","…भयो कि तुरुन्तै","…ဖြစ်တယ်ဆိုရင်ပဲ","À peine… que déjà…"],
ka_nai:["Ngay khi… chưa kịp…","还没来得及……就……","還沒來得及……就……","~하자마자","antes de que…","prima ancora che…","… हुन नपाउँदै","…မဖြစ်မီပင်","Avant même que…"],
saichu:["Đang giữa lúc","正在……过程中","正在……過程中","한창 ~하는 중","en pleno…","nel bel mezzo di…","… भइरहेको बीचमा","…လုပ်နေဆဲအချိန်","En plein milieu de…"],
uchini:["Trong lúc; trước khi trạng thái thay đổi","趁着……的时候","趁著……的時候","~하는 동안; ~하기 전에","mientras…; antes de que…","mentre…; prima che…","…हुँदाहुँदै; … हुनुअघि","…နေစဉ်; …မတိုင်မီ","Pendant que… ; avant que…"],
bakari_ippou:["Cứ tiếp tục ngày càng…","不断地越来越……","不斷地越來越……","계속 ~하기만 하다","no hace más que…","continua sempre più a…","झन् झन् … हुँदै जानु","တဖြည်းဖြည်း ပို၍ …လာသည်","Ne faire que continuer à…"],
you_to:["Sắp sửa; đang định thử làm","正要……；试图……","正要……；試圖……","막 ~하려고 하다; ~하려고 애쓰다","estar a punto de…; intentar…","stare per…; tentare di…","… गर्नै लागेको; प्रयास गर्नु","…လုပ်တော့မည်; ကြိုးစားလုပ်သည်","Être sur le point de… ; tenter de…"],
tsutsu_aru:["Đang dần dần…","正在逐渐……","正在逐漸……","점차 ~해 가고 있다","estar evolucionando gradualmente","stare gradualmente…","बिस्तारै … हुँदै जानु","တဖြည်းဖြည်း …လာနေသည်","Évoluer progressivement vers…"],
tsutsu:["Vừa… vừa…; đồng thời làm","一边……一边……","一邊……一邊……","~하면서 동시에","mientras…","mentre…","… गर्दै","…ရင်း","Tout en faisant…"],
te_hajimete:["Chỉ sau khi… mới…","只有……之后才……","只有……之後才……","~하고 나서야 비로소","solo después de…","solo dopo…","… गरेपछि मात्र","…လုပ်ပြီးမှသာ","Ce n’est qu’après… que…"],
ue_de:["Sau khi đã…; sau khi xác nhận","在……之后；确认后","在……之後；確認後","~한 후에; 확인한 다음","después de…","dopo aver…","… गरेपछि","…ပြီးနောက်","Après avoir…"],
shidai:["Ngay khi; dès que","一……就……","一……就……","~하는 대로 곧","en cuanto…","non appena…","… हुनासाथ","…သည်နှင့်တပြိုင်နက်","Dès que…"],
te_irai:["Kể từ khi…","自从……以来","自從……以來","~한 이래로","desde que…","da quando…","… गरेदेखि","…ကတည်းက","Depuis que…"],
te_kara:["Chỉ sau khi… mới có thể; trước đó thì không","不先……就不能……","不先……就不能……","~하고 나서야 비로소 가능하다","no… hasta después de…","non… finché non…","… गरेपछि मात्र","…ပြီးမှသာ","Pas avant d’avoir…"],
wo_hajime:["Bắt đầu từ; tiêu biểu là","以……为首；以……为代表","以……為首；以……為代表","~을 비롯하여","empezando por…","a cominciare da…","…लाई सुरुमा लिएर","…लाई सुरुवातका रूपमा","En commençant par…"],
kara_shite:["Chỉ nhìn từ… cũng thấy","单从……就……","單從……就……","~만 보더라도","a juzgar por…","a giudicare da…","…बाटै हेर्दा","…बाट मात्रै हेर्दा","Rien que… ; à en juger par…"],
ni_watatte:["Trải dài trong; suốt một phạm vi","长达；遍及","長達；遍及","~에 걸쳐","a lo largo de…","per tutto…","…भरि; …सम्म फैलिएको","…တစ်လျှောက်","Sur toute l’étendue de…"],
wo_tsuujite:["Suốt trong; thông qua","整个期间；通过","整個期間；透過","~을 통해; ~내내","a lo largo de…; por medio de…","per tutto…; tramite…","…भरि; …मार्फत","…တစ်လျှောက်; …မှတစ်ဆင့်","Pendant toute la période ; par l’intermédiaire de…"],
kagiri:["Trong phạm vi; chừng nào; theo những gì…","只要；据……所知","只要；據……所知","~하는 한; ~하는 범위에서","en la medida en que…; mientras…","nei limiti di…; finché…","…सम्म; …भएसम्म","…အတိုင်းအတာအတွင်း","Dans la limite de… ; tant que…"],
dake:["Chừng nào có thể; hết mức có thể","尽可能；所能做到的范围","盡可能；所能做到的範圍","할 수 있는 만큼","tanto como…","quanto più possibile","सक्दो…","တတ်နိုင်သမျှ","Autant que possible…"],
ni_kagiri:["Chỉ dành cho; chỉ trong trường hợp","仅限于……","僅限於……","~에 한하여","solo para…","solo per…","…मा मात्र","…အတွက်သာ","Uniquement pour…"],
kagiri_wa:["Chừng nào còn… thì…","只要……就……","只要……就……","~하는 한","mientras…","finché…","…भएसम्म","…နေသရွေ့","Tant que…"],
kagiri_dewa:["Theo những gì đã biết/kiểm tra","据……所知","據……所知","~하는 한에서는","por lo que…","per quanto…","…गरेसम्मको जानकारीमा","…သိရှိထားသည့် အတိုင်းအတာအရ","D’après ce que…"],
ni_kagitte:["Cứ đúng vào lúc; riêng người đó thì…","偏偏……；唯独……","偏偏……；唯獨……","하필 ~에; 그 사람만은","precisamente cuando…","proprio quando…","ठ्याक्कै … मा","यस्तो बेला नै","Justement quand… ; cette personne en particulier…"]
};
const GLOSS_EN_BE={
ni_kagirazu:["Not limited to…","Не абмяжоўваецца толькі…"],nominarazu:["Not only… but also… (formal)","Не толькі…, але і… (афіцыйна)"],bakari_ka:["Not only… but even…","Не толькі…, але нават…"],wa_motoyori:["Let alone…; as well as…","Не кажучы ўжо пра…; таксама…"],ue_ni:["On top of that; furthermore","Да таго ж; акрамя таго"],ni_kanshite:["Regarding; concerning","Што датычыцца; адносна"],wo_megutte:["Around; concerning a dispute or debate","Вакол; адносна спрэчкі або дыскусіі"],ni_kakete:["When it comes to…; in the field of…","Што да…; у галіне…"],ni_taishite:["Toward; in contrast to","У адносінах да; у адрозненне ад"],ni_kotaete:["In response to; in answer to","У адказ на; адпаведна"],wo_moto:["Based on; using … as a source","На аснове; выкарыстоўваючы … як крыніцу"],ni_motozuki:["Based on; in accordance with","На падставе; у адпаведнасці з"],ni_sotte:["In accordance with; following","У адпаведнасці з; згодна з"],no_moto:["Under; under the supervision or framework of","Пад кіраўніцтвам; у межах"],mukeda:["Intended for; aimed at","Прызначаны для; разлічаны на"],sai:["On the occasion of; at the time of","З нагоды; падчас"],ni_sai:["On the occasion of; when","З нагоды; калі"],totan:["The moment that; as soon as","Як толькі; у той самы момант"],ka_to_omou:["Just as…; scarcely… when…","Толькі што…, як…"],ka_nai:["Before … even finishes; almost simultaneously","Перш чым … скончыцца; амаль адначасова"],saichu:["In the middle of; while … is happening","У самы разгар; падчас"],uchini:["While; before the situation changes","Пакуль; перш чым сітуацыя зменіцца"],bakari_ippou:["More and more; increasingly","Усё больш і больш; паступова"],you_to:["Be about to; be on the verge of","Збірацца; вось-вось зрабіць"],tsutsu_aru:["Be gradually changing; be in the process of","Паступова змяняцца; быць у працэсе"],tsutsu:["While doing; simultaneously (written style)","Робячы адначасова; у той жа час (пісьмовы стыль)"],te_hajimete:["Only after doing; not until","Толькі пасля таго, як; толькі тады"],ue_de:["After doing; once … is done","Пасля таго, як; выканаўшы"],shidai:["As soon as; immediately after","Як толькі; адразу пасля"],te_irai:["Ever since; since then","З таго часу як; ад таго часу"],te_kara:["Not until; only after","Толькі пасля таго, як"],wo_hajime:["Beginning with; including as a typical example","Пачынаючы з; у тым ліку"],kara_shite:["Judging from; even from","Мяркуючы па; нават па"],ni_watatte:["Over; throughout a period or area","На працягу; па ўсёй тэрыторыі"],wo_tsuujite:["Throughout; during the whole period","На працягу ўсяго часу"],kagiri:["As far as; within the limits of","Наколькі; у межах"],dake:["As much as; as … as possible","Колькі магчыма; настолькі, наколькі"],ni_kagiri:["Only; limited to","Толькі; абмежавана"],kagiri_wa:["As long as; while","Пакуль; да таго часу, пакуль"],kagiri_dewa:["As far as … is concerned; according to","Наколькі вядома; паводле"],ni_kagitte:["Precisely; especially; of all people or things","Менавіта; асабліва; якраз"]};
Object.entries(GLOSS_EN_BE).forEach(([id,values])=>{if(GLOSS[id])GLOSS[id].push(values[0],values[1]);});


const EXAMPLES={
ni_kagirazu:["Quy định này áp dụng không chỉ cho sinh viên mà cả người đi làm.","这项制度不仅适用于学生，也适用于上班族。","這項制度不僅適用於學生，也適用於上班族。","이 제도는 학생뿐만 아니라 직장인도 이용할 수 있다.","Este sistema no se limita a los estudiantes; también pueden usarlo los trabajadores.","Questo sistema non è riservato agli studenti: possono usarlo anche i lavoratori.","यो प्रणाली विद्यार्थीमा मात्र सीमित छैन; काम गर्ने व्यक्तिले पनि प्रयोग गर्न सक्छन्।","ဤစနစ်သည် ကျောင်းသားများသာမက အလုပ်လုပ်သူများလည်း အသုံးပြုနိုင်သည်။","Ce système est accessible non seulement aux étudiants, mais aussi aux personnes qui travaillent."],
nominarazu:["Anh ấy không chỉ có kiến thức chuyên môn mà còn có nhiều kinh nghiệm thực tế.","他不仅拥有专业知识，还具有丰富的实际工作经验。","他不僅擁有專業知識，還具有豐富的實務經驗。","그는 전문 지식뿐만 아니라 풍부한 실무 경험도 갖추고 있다.","No solo tiene conocimientos especializados, sino también una amplia experiencia práctica.","Possiede non solo competenze specialistiche, ma anche una vasta esperienza pratica.","उनीसँग विशेषज्ञ ज्ञान मात्र होइन, प्रशस्त व्यावहारिक अनुभव पनि छ।","သူ့မှာ အထူးပြုဗဟုသုတသာမက လက်တွေ့အတွေ့အကြုံလည်း များစွာရှိသည်။","Il possède non seulement des connaissances spécialisées, mais aussi une solide expérience pratique."],
bakari_ka:["Anh ấy không những không xin lỗi mà còn bắt đầu đổ lỗi cho đối phương.","他不仅没有道歉，反而开始责怪对方。","他不僅沒有道歉，反而開始責怪對方。","그는 사과하지 않았을 뿐 아니라 오히려 상대방을 탓하기 시작했다.","No solo no se disculpó, sino que empezó a culpar a la otra persona.","Non solo non si è scusato, ma ha anche iniziato ad accusare l'altra persona.","उनीले माफी मात्र मागेनन् भन्ने होइन, बरु अर्को व्यक्तिलाई दोष दिन थाले।","သူသည် တောင်းပန်ရုံသာမက တစ်ဖက်လူကို အပြစ်တင်စပြုခဲ့သည်။","Non seulement il ne s’est pas excusé, mais il a commencé à rejeter la faute sur l’autre."],
wa_motoyori:["Cơ sở này mở cửa không chỉ cho chuyên gia mà cả công chúng.","这个设施不仅向专业人士开放，也向普通大众开放。","這個設施不僅向專業人士開放，也向一般民眾開放。","이 시설은 전문가들은 물론 일반인에게도 개방되어 있다.","Esta instalación está abierta tanto a los especialistas como al público en general.","Questa struttura è aperta non solo agli specialisti, ma anche al pubblico.","यो सुविधा विशेषज्ञहरूका लागि मात्र होइन, सर्वसाधारणका लागि पनि खुला छ।","ဤနေရာသည် ပညာရှင်များသာမက အများပြည်သူအတွက်လည်း ဖွင့်လှစ်ထားသည်။","Cet établissement est ouvert non seulement aux spécialistes, mais aussi au grand public."],
ue_ni:["Quán này vừa rẻ lại vừa gần ga.","这家店不仅便宜，而且离车站也近。","這家店不僅便宜，而且離車站也近。","이 가게는 저렴한 데다가 역에서도 가깝다.","Este restaurante es barato y, además, está cerca de la estación.","Questo locale è economico e, in più, è vicino alla stazione.","यो पसल सस्तो हुनुका साथै स्टेशन नजिक पनि छ।","ဤဆိုင်သည် ဈေးသက်သာသည့်အပြင် ဘူတာနှင့်လည်း နီးသည်။","Ce restaurant est non seulement bon marché, mais aussi proche de la gare."],
ni_kanshite:["Tôi có ba điểm muốn xác nhận liên quan đến nội dung hợp đồng.","关于合同内容，我有三点想确认。","關於合約內容，我有三點想確認。","계약 내용에 관해 확인하고 싶은 점이 세 가지 있습니다.","Tengo tres puntos que quisiera confirmar con respecto al contenido del contrato.","Vorrei verificare tre punti riguardo al contenuto del contratto.","सम्झौताका विषयवस्तुबारे पुष्टि गर्नुपर्ने तीनवटा कुरा छन्।","စာချုပ်ပါ အကြောင်းအရာနှင့် ပတ်သက်၍ အတည်ပြုလိုသော အချက်သုံးချက်ရှိသည်။","J’ai trois points à vérifier concernant le contenu du contrat."],
wo_megutte:["Ý kiến của người dân đang chia rẽ xung quanh kế hoạch phát triển mới.","围绕新的开发计划，居民们意见不一。","圍繞新的開發計畫，居民們意見不一。","새로운 개발 계획을 둘러싸고 주민들의 의견이 엇갈리고 있다.","Las opiniones de los residentes están divididas en torno al nuevo plan de desarrollo.","Le opinioni dei residenti sono divise intorno al nuovo piano di sviluppo.","नयाँ विकास योजनालाई लिएर स्थानीय बासिन्दाहरूको विचार विभाजित छ।","မြို့ခံများသည် ဖွံ့ဖြိုးရေးအစီအစဉ်အသစ်နှင့်ပတ်သက်၍ သဘောထားကွဲလွဲနေကြသည်။","Les opinions des habitants divergent au sujet du nouveau projet de développement."],
ni_kakete:["Không ai có thể sánh với cô ấy về tài nấu ăn.","说到厨艺，没有人比得上她。","說到廚藝，沒有人比得上她。","요리 실력에 관해서는 그녀를 당해 낼 사람이 없다.","En cuanto a la habilidad culinaria, nadie puede rivalizar con ella.","Per quanto riguarda l'abilità in cucina, nessuno può competere con lei.","खाना पकाउने सीपको कुरा गर्दा उनीसँग प्रतिस्पर्धा गर्न सक्ने कोही छैन।","ချက်ပြုတ်ကျွမ်းကျင်မှုမှာ သူမကို ယှဉ်နိုင်သူ မရှိပါ။","Personne ne peut rivaliser avec elle en matière de cuisine."],
ni_taishite:["Trong khi anh trai thận trọng thì em trai lại rất táo bạo.","哥哥很谨慎，而弟弟则相当大胆。","哥哥很謹慎，而弟弟則相當大膽。","형은 신중한 데 반해 동생은 꽤 대담하다.","Mientras que el hermano mayor es prudente, el menor es bastante atrevido.","Il fratello maggiore è prudente, mentre il minore è piuttosto audace.","दाजु सतर्क छन् भने भाइ निकै साहसी छ।","အစ်ကိုက သတိကြီးသူဖြစ်သော်လည်း ညီကတော့ အတော်ရဲရင့်သည်။","Alors que le frère aîné est prudent, le cadet est plutôt audacieux."],
ni_kotaete:["Đáp ứng yêu cầu của người dân, giờ mở cửa thư viện đã được kéo dài.","回应市民的要求，图书馆延长了开放时间。","回應市民的要求，圖書館延長了開放時間。","시민들의 요구에 부응하여 도서관 개관 시간이 연장되었다.","En respuesta a las peticiones de los ciudadanos, se ampliaron los horarios de la biblioteca.","In risposta alle richieste dei cittadini, l'orario di apertura della biblioteca è stato prolungato.","नागरिकहरूको मागअनुसार पुस्तकालय खुल्ने समय बढाइएको छ।","ပြည်သူများ၏ တောင်းဆိုချက်ကို တုံ့ပြန်၍ စာကြည့်တိုက်ဖွင့်ချိန်ကို တိုးမြှင့်ခဲ့သည်။","En réponse à la demande des citoyens, les horaires d’ouverture de la bibliothèque ont été prolongés."],
wo_moto:["Bộ phim này được làm dựa trên một sự kiện có thật.","这部电影是以真实事件为基础拍摄的。","這部電影是以真實事件為基礎拍攝的。","이 영화는 실제 사건을 바탕으로 만들어졌다.","Esta película se realizó a partir de un suceso real.","Questo film è stato realizzato a partire da un fatto realmente accaduto.","यो चलचित्र वास्तविक घटनालाई आधार मानेर बनाइएको हो।","ဤရုပ်ရှင်ကို တကယ့်ဖြစ်ရပ်တစ်ခုကို အခြေခံ၍ ရိုက်ကူးထားသည်။","Ce film a été réalisé à partir d’un fait réel."],
ni_motozuki:["Dựa trên kết quả điều tra, các biện pháp đối phó đã được quyết định.","根据调查结果，决定了相应的对策。","根據調查結果，決定了相應的對策。","조사 결과에 근거하여 대책을 결정했다.","Se decidieron las medidas basándose en los resultados de la investigación.","Le misure sono state decise sulla base dei risultati dell'indagine.","अनुसन्धानको नतिजाका आधारमा उपायहरू तय गरियो।","စစ်တမ်းရလဒ်များအပေါ် အခြေခံ၍ အစီအမံများကို ဆုံးဖြတ်ခဲ့သည်။","Des mesures ont été décidées sur la base des résultats de l’enquête."],
ni_sotte:["Hãy tiến hành công việc theo đúng kế hoạch.","请按照计划推进工作。","請按照計畫推進工作。","계획에 따라 작업을 진행해 주세요.","Por favor, avance el trabajo siguiendo el plan.","Si prega di procedere con il lavoro seguendo il piano.","योजनाअनुसार काम अगाडि बढाउनुहोस्।","အစီအစဉ်အတိုင်း အလုပ်ကို ဆက်လက်လုပ်ဆောင်ပါ။","Veuillez faire avancer les travaux conformément au plan."],
no_moto:["Chúng tôi đã tiến hành thí nghiệm dưới sự hướng dẫn của chuyên gia.","在专家的指导下进行了实验。","在專家的指導下進行了實驗。","전문가의 지도 아래 실험을 진행했다.","Realizamos el experimento bajo la dirección de un especialista.","Abbiamo condotto l'esperimento sotto la guida di uno specialista.","विशेषज्ञको निर्देशनमा प्रयोग सञ्चालन गरियो।","ကျွမ်းကျင်သူ၏ လမ်းညွှန်မှုအောက်တွင် စမ်းသပ်မှုကို ပြုလုပ်ခဲ့သည်။","L’expérience a été menée sous la direction d’un spécialiste."],
mukeda:["Tài liệu học tập này được biên soạn dành cho người học trình độ trung cấp.","这份教材是为中级学习者编写的。","這份教材是為中級學習者編寫的。","이 교재는 중급 학습자를 대상으로 만들어졌다.","Este material está diseñado para estudiantes de nivel intermedio.","Questo materiale è pensato per studenti di livello intermedio.","यो अध्ययन सामग्री मध्यम तहका विद्यार्थीहरूका लागि बनाइएको हो।","ဤသင်ထောက်ကူကို အလယ်အလတ်အဆင့် သင်ယူသူများအတွက် ပြုလုပ်ထားသည်။","Ce support pédagogique a été conçu pour les apprenants de niveau intermédiaire."]
};



const $ = id => document.getElementById(id);
const SESSIONS_KEY = "shinkanzen-n2-quiz-sessions-v2";
const PRAISE = {
  vi:{ok:["Giỏi lắm!","Tuyệt vời!","Chính xác rồi!"],ng:["Suýt đúng rồi!","Cố lên nhé!","Làm tốt vì bạn đã thử!"],skip:["Không sao, cùng xem lời giải nhé!"]},
  "zh-CN":{ok:["做得好！","太棒了！","答对了！"],ng:["差一点！","再接再厉！","勇敢尝试就很好！"],skip:["没关系，我们一起看看解析吧！"]},
  "zh-TW":{ok:["做得好！","太棒了！","答對了！"],ng:["差一點！","再接再厲！","願意嘗試就很棒！"],skip:["沒關係，我們一起看看解析吧！"]},
  ko:{ok:["잘했어요!","정답이에요!","아주 좋아요!"],ng:["아쉽네요!","다음 문제에서 만회해 봐요!","도전한 것만으로도 좋아요!"],skip:["괜찮아요. 함께 답을 확인해 봐요!"]},
  es:{ok:["¡Muy bien!","¡Excelente!","¡Lo has conseguido!"],ng:["¡Casi!","¡Sigue así!","¡Buen intento!"],skip:["No pasa nada. Veamos la explicación."]},
  it:{ok:["Ben fatto!","Ottimo!","Esatto!"],ng:["Ci sei quasi!","Continua così!","Bel tentativo!"],skip:["Non preoccuparti: vediamo insieme la spiegazione."]},
  ne:{ok:["धेरै राम्रो!","एकदम सही!","शानदार!"],ng:["अलि मात्र बाँकी थियो!","अर्को प्रश्नमा अझ राम्रो गरौँ!","प्रयास गर्नु नै राम्रो हो!"],skip:["चिन्ता नगर्नुहोस्, उत्तर सँगै हेरौँ।"]},
  my:{ok:["အရမ်းကောင်းပါတယ်!","မှန်ပါတယ်!","တော်လိုက်တာ!"],ng:["နည်းနည်းလေးလိုသွားတယ်!","ဆက်ကြိုးစားပါ!","ကြိုးစားဖြေဆိုတာ ကောင်းပါတယ်!"],skip:["စိတ်မပူပါနဲ့၊ အဖြေကိုအတူကြည့်ကြမယ်။"]},
  fr:{ok:["Bravo !","Bien joué !","Exactement !"],ng:["Dommage !","Bien essayé !","Tu y es presque !"],skip:["Pas de souci, regardons l'explication ensemble."]}
};
const EXTRA_UI = {
  vi:{reviewTitle:"Ôn tập ngữ pháp · Bài 1–8",reviewIntro:"Xem lại tất cả cấu trúc và cách dùng trong tám bài trước khi bắt đầu.",jumpLabel:"Đến câu số",jump:"Đi",dontKnow:"Tôi không biết",completedSentence:"Câu hoàn chỉnh",explanation:"Vì sao dùng cấu trúc này?",unanswered:"Chưa trả lời",notCounted:"Không tính là câu sai"},
  "zh-CN":{reviewTitle:"语法复习 · 第1–8课",reviewIntro:"开始答题前，先复习这八课中的语法形式和用法。",jumpLabel:"跳转到题目",jump:"跳转",dontKnow:"我不知道",completedSentence:"完整句子",explanation:"为什么这里使用这个语法？",unanswered:"未作答",notCounted:"不计为答错"},
  "zh-TW":{reviewTitle:"文法複習 · 第1–8課",reviewIntro:"開始作答前，先複習這八課中的文法形式與用法。",jumpLabel:"跳到題目",jump:"前往",dontKnow:"我不知道",completedSentence:"完整句子",explanation:"為什麼這裡使用這個文法？",unanswered:"未作答",notCounted:"不計為答錯"},
  ko:{reviewTitle:"문법 복습 · 1~8과",reviewIntro:"퀴즈를 시작하기 전에 1~8과의 문형과 용법을 모두 복습하세요.",jumpLabel:"문제 번호로 이동",jump:"이동",dontKnow:"모르겠어요",completedSentence:"완성된 문장",explanation:"왜 이 문형을 사용할까요?",unanswered:"미응답",notCounted:"오답으로 계산하지 않음"},
  es:{reviewTitle:"Repaso de gramática · capítulos 1–8",reviewIntro:"Repasa todas las estructuras y sus usos de los ocho capítulos antes de empezar.",jumpLabel:"Ir a la pregunta",jump:"Ir",dontKnow:"No lo sé",completedSentence:"Frase completa",explanation:"¿Por qué se usa esta forma?",unanswered:"Sin responder",notCounted:"No cuentan como errores"},
  it:{reviewTitle:"Ripasso grammaticale · capitoli 1–8",reviewIntro:"Ripassa tutte le strutture e i loro usi negli otto capitoli prima di iniziare.",jumpLabel:"Vai alla domanda",jump:"Vai",dontKnow:"Non lo so",completedSentence:"Frase completa",explanation:"Perché si usa questa forma?",unanswered:"Senza risposta",notCounted:"Non contano come errori"},
  ne:{reviewTitle:"व्याकरण पुनरावृत्ति · पाठ १–८",reviewIntro:"सुरु गर्नुअघि आठै पाठका व्याकरण रूप र प्रयोग पुनरावलोकन गर्नुहोस्।",jumpLabel:"प्रश्न नम्बरमा जानुहोस्",jump:"जानुहोस्",dontKnow:"मलाई थाहा छैन",completedSentence:"पूरा वाक्य",explanation:"यो व्याकरण किन प्रयोग गरिएको छ?",unanswered:"उत्तर नदिइएका",notCounted:"गलत उत्तरमा गणना हुँदैन"},
  my:{reviewTitle:"သဒ္ဒါ ပြန်လည်လေ့လာခြင်း · အခန်း ၁–၈",reviewIntro:"မစတင်မီ အခန်းရှစ်ခန်းရှိ သဒ္ဒါပုံစံနှင့် အသုံးပြုပုံအားလုံးကို ပြန်လည်လေ့လာပါ။",jumpLabel:"မေးခွန်းနံပါတ်သို့ သွားရန်",jump:"သွားရန်",dontKnow:"မသိပါ",completedSentence:"ဝါကျအပြည့်အစုံ",explanation:"ဤသဒ္ဒါပုံစံကို ဘာကြောင့် သုံးသနည်း။",unanswered:"မဖြေဆိုရသေး",notCounted:"မှားသောအဖြေအဖြစ် မတွက်ပါ"},
  fr:{reviewTitle:"Révision grammaticale · chapitres 1 à 8",reviewIntro:"Retrouve les formes grammaticales et leurs usages dans les huit chapitres avant de commencer.",jumpLabel:"Aller à la question",jump:"Aller",dontKnow:"Je ne sais pas",completedSentence:"Phrase complétée",explanation:"Pourquoi cette forme est-elle utilisée ?",unanswered:"Non répondues",notCounted:"Ne comptent pas comme des erreurs"}
};
Object.keys(EXTRA_UI).forEach(lang=>Object.assign(UI[lang],EXTRA_UI[lang]));
const STEP_THREE={"vi":"BƯỚC 03","zh-CN":"步骤 03","zh-TW":"步驟 03","ko":"단계 03","es":"PASO 03","it":"PASSO 03","ne":"चरण ०३","my":"အဆင့် ၀၃","fr":"ÉTAPE 03"};
Object.keys(STEP_THREE).forEach(lang=>{UI[lang].step2=STEP_THREE[lang];});



const FEATURE_UI={
  vi:{subjectName:"Ngữ pháp N2",saveProgress:"Lưu tiến độ",chooseGrammar:"Chọn mẫu ngữ pháp phù hợp",chooseContinuation:"Chọn phần tiếp nối phù hợp",quickReference:"Trợ giúp đặc biệt · Bài 6–7–8",translation:"Bản dịch",whyTitle:"Vì sao đáp án này phù hợp?",yourAnswer:"Câu trả lời của bạn",wrongAnswer:"Câu bạn đã chọn",restartWarningTitle:"Trước khi bắt đầu lại",restartWarningHeading:"Tiến độ hiện tại sẽ bị xóa",restartWarningText:"Nếu bắt đầu lại mà không lưu, các câu trả lời này sẽ mất và bạn sẽ không có bảng tổng kết cho lượt làm bài này.",restartSave:"Lưu rồi bắt đầu lại",restartDiscard:"Bắt đầu lại và xóa tiến độ",restartCancel:"Hủy",whyContext:"Trong câu này, cấu trúc được dùng đúng với ý nghĩa và quan hệ thể hiện trong câu.",translationUnavailable:"Bản dịch cho ngôn ngữ này chưa có sẵn.",notAnswered:"Không trả lời"},
  "zh-CN":{subjectName:"N2语法",saveProgress:"保存学习进度",chooseGrammar:"选择合适的语法形式",chooseContinuation:"选择合适的后半句",quickReference:"第6、7、8课特别辅助",translation:"翻译",whyTitle:"为什么这个答案符合语境？",yourAnswer:"你的答案",wrongAnswer:"你选择的答案",restartWarningTitle:"重新开始前",restartWarningHeading:"当前进度将被删除",restartWarningText:"如果不先保存就重新开始，这些答案将会丢失，而且本次练习不会生成总结报告。",restartSave:"保存后重新开始",restartDiscard:"不保存，直接重新开始",restartCancel:"取消",whyContext:"在这句话中，这个语法形式表达的含义与句子的具体关系相符。",translationUnavailable:"暂时没有此语言的句子翻译。",notAnswered:"未作答"},
  "zh-TW":{subjectName:"N2文法",saveProgress:"儲存學習進度",chooseGrammar:"選擇合適的文法形式",chooseContinuation:"選擇合適的後半句",quickReference:"第6、7、8課特別輔助",translation:"翻譯",whyTitle:"為什麼這個答案符合語境？",yourAnswer:"你的答案",wrongAnswer:"你選擇的答案",restartWarningTitle:"重新開始前",restartWarningHeading:"目前的進度將會被刪除",restartWarningText:"如果不先儲存就重新開始，這些答案將會遺失，而且這次練習不會產生總結報告。",restartSave:"儲存後重新開始",restartDiscard:"不儲存，直接重新開始",restartCancel:"取消",whyContext:"在這個句子中，此文法形式表達的意思符合句子的具體關係。",translationUnavailable:"目前沒有這個語言的句子翻譯。",notAnswered:"未作答"},
  ko:{subjectName:"N2 문법",saveProgress:"학습 진행 상황 저장",chooseGrammar:"알맞은 문형을 고르세요",chooseContinuation:"알맞은 뒷부분을 고르세요",quickReference:"6·7·8과 특별 도움말",translation:"번역",whyTitle:"왜 이 답이 문맥에 맞을까요?",yourAnswer:"내 답",wrongAnswer:"선택한 답",restartWarningTitle:"다시 시작하기 전에",restartWarningHeading:"현재 진행 상황이 삭제됩니다",restartWarningText:"저장하지 않고 다시 시작하면 지금까지의 답변이 사라지고 이번 학습의 결과 요약도 받을 수 없습니다.",restartSave:"저장하고 다시 시작",restartDiscard:"저장하지 않고 다시 시작",restartCancel:"취소",whyContext:"이 문장에서는 해당 문형이 문맥에 나타난 의미와 관계를 정확하게 표현합니다.",translationUnavailable:"이 언어의 문장 번역은 아직 제공되지 않습니다.",notAnswered:"미응답"},
  es:{subjectName:"Gramática N2",saveProgress:"Guardar el progreso",chooseGrammar:"Elige la forma gramatical adecuada",chooseContinuation:"Elige la continuación adecuada",quickReference:"Ayuda especial · capítulos 6, 7 y 8",translation:"Traducción",whyTitle:"¿Por qué encaja esta respuesta aquí?",yourAnswer:"Tu respuesta",wrongAnswer:"Respuesta elegida",restartWarningTitle:"Antes de volver a empezar",restartWarningHeading:"Se eliminará el progreso actual",restartWarningText:"Si reinicias sin guardar, perderás estas respuestas y no tendrás un balance final de esta sesión.",restartSave:"Guardar y volver a empezar",restartDiscard:"Reiniciar sin guardar",restartCancel:"Cancelar",whyContext:"En esta frase, la estructura expresa la relación concreta que muestra el contexto.",translationUnavailable:"La traducción de la frase aún no está disponible en este idioma.",notAnswered:"Sin responder"},
  it:{subjectName:"Grammatica N2",saveProgress:"Salva i progressi",chooseGrammar:"Scegli la forma grammaticale adatta",chooseContinuation:"Scegli la continuazione adatta",quickReference:"Aiuto speciale · capitoli 6, 7 e 8",translation:"Traduzione",whyTitle:"Perché questa risposta è adatta al contesto?",yourAnswer:"La tua risposta",wrongAnswer:"Risposta scelta",restartWarningTitle:"Prima di ricominciare",restartWarningHeading:"I progressi attuali verranno eliminati",restartWarningText:"Se ricominci senza salvare, perderai queste risposte e non avrai il riepilogo finale di questa sessione.",restartSave:"Salva e ricomincia",restartDiscard:"Ricomincia senza salvare",restartCancel:"Annulla",whyContext:"In questa frase, la struttura esprime il rapporto specifico indicato dal contesto.",translationUnavailable:"La traduzione della frase non è ancora disponibile in questa lingua.",notAnswered:"Senza risposta"},
  ne:{subjectName:"N2 व्याकरण",saveProgress:"अध्ययन प्रगति सुरक्षित गर्नुहोस्",chooseGrammar:"उपयुक्त व्याकरण रूप छान्नुहोस्",chooseContinuation:"उपयुक्त पछिल्लो वाक्यांश छान्नुहोस्",quickReference:"विशेष सहायता · पाठ ६, ७ र ८",translation:"अनुवाद",whyTitle:"यो उत्तर यहाँ किन मिल्छ?",yourAnswer:"तपाईंको उत्तर",wrongAnswer:"तपाईंले छानेको उत्तर",restartWarningTitle:"फेरि सुरु गर्नुअघि",restartWarningHeading:"हालको प्रगति मेटिनेछ",restartWarningText:"सुरक्षित नगरी फेरि सुरु गर्नुभयो भने यी उत्तरहरू हराउनेछन् र यस सत्रको अन्तिम नतिजा पनि पाउनुहुने छैन।",restartSave:"सुरक्षित गरेर फेरि सुरु गर्नुहोस्",restartDiscard:"सुरक्षित नगरी फेरि सुरु गर्नुहोस्",restartCancel:"रद्द गर्नुहोस्",whyContext:"यस वाक्यमा यो व्याकरण रूपले प्रसङ्गमा देखिएको अर्थ र सम्बन्धलाई ठीकसँग व्यक्त गर्छ।",translationUnavailable:"यो भाषामा वाक्यको अनुवाद अझै उपलब्ध छैन।",notAnswered:"उत्तर नदिइएको"},
  my:{subjectName:"N2 သဒ္ဒါ",saveProgress:"လေ့လာမှုတိုးတက်မှုကို သိမ်းဆည်းရန်",chooseGrammar:"သင့်လျော်သော သဒ္ဒါပုံစံကို ရွေးပါ",chooseContinuation:"သင့်လျော်သော နောက်ဆက်တွဲကို ရွေးပါ",quickReference:"အခန်း ၆၊ ၇၊ ၈ အတွက် အထူးအကူအညီ",translation:"ဘာသာပြန်",whyTitle:"ဤအဖြေသည် ဤနေရာတွင် အဘယ်ကြောင့် သင့်လျော်သနည်း။",yourAnswer:"သင့်အဖြေ",wrongAnswer:"သင်ရွေးချယ်ခဲ့သောအဖြေ",restartWarningTitle:"ပြန်မစတင်မီ",restartWarningHeading:"လက်ရှိတိုးတက်မှုကို ဖျက်ပစ်မည်",restartWarningText:"မသိမ်းဆည်းဘဲ ပြန်စတင်ပါက ယခုအဖြေများ ပျောက်ဆုံးသွားမည်ဖြစ်ပြီး ဤအစီအစဉ်၏ နောက်ဆုံးရလဒ်ကိုလည်း ရရှိမည်မဟုတ်ပါ။",restartSave:"သိမ်းဆည်းပြီး ပြန်စတင်ရန်",restartDiscard:"မသိမ်းဘဲ ပြန်စတင်ရန်",restartCancel:"မလုပ်တော့ပါ",whyContext:"ဤဝါကျတွင် ဤသဒ္ဒါပုံစံသည် အကြောင်းအရာအရ ဖော်ပြထားသော အဓိပ္ပာယ်နှင့် ဆက်နွယ်မှုကို မှန်ကန်စွာ ဖော်ပြသည်။",translationUnavailable:"ဤဘာသာစကားအတွက် ဝါကျဘာသာပြန် မရရှိသေးပါ။",notAnswered:"မဖြေဆိုရသေး"},
  fr:{subjectName:"Grammaire N2",saveProgress:"Sauvegarder la progression",chooseGrammar:"Choisis la forme grammaticale adaptée",chooseContinuation:"Choisis la suite qui convient",quickReference:"Aide spéciale pour les chapitres 6–7–8",translation:"Traduction",whyTitle:"Pourquoi cette réponse convient-elle ici ?",yourAnswer:"Ta réponse",wrongAnswer:"Réponse choisie",restartWarningTitle:"Avant de recommencer",restartWarningHeading:"Ta progression actuelle va être supprimée.",restartWarningText:"Si tu recommences sans sauvegarder, ces réponses seront perdues et tu n'auras pas de bilan pour cette session.",restartSave:"Sauvegarder et recommencer",restartDiscard:"Recommencer sans sauvegarder",restartCancel:"Annuler",whyContext:"Ici, la construction exprime précisément la relation décrite dans la phrase.",translationUnavailable:"La traduction de cette phrase n'est pas encore disponible dans cette langue.",notAnswered:"Non répondu"}
};
Object.keys(FEATURE_UI).forEach(lang=>Object.assign(UI[lang],FEATURE_UI[lang]));

const UI_MORE={
  vi:{viewScore:"Xem kết quả hiện tại",fiftyUsed:"Số lần dùng 50/50",progressReviewEyebrow:"TỔNG KẾT TIẾN ĐỘ",progressReviewTitle:"Kết quả học tập hiện tại",returnQuiz:"Quay lại bài kiểm tra",paused:"Nghỉ một chút nhé?",pausedEyebrow:"ĐÃ LƯU TIẾN ĐỘ",answerUnavailable:"Không có dữ liệu câu trả lời"},
  "zh-CN":{viewScore:"查看当前成绩",fiftyUsed:"50/50使用次数",progressReviewEyebrow:"学习进度总结",progressReviewTitle:"当前学习结果",returnQuiz:"返回测验",paused:"休息一下吧？",pausedEyebrow:"学习进度已保存",answerUnavailable:"暂无答案数据"},
  "zh-TW":{viewScore:"查看目前成績",fiftyUsed:"50/50使用次數",progressReviewEyebrow:"學習進度總結",progressReviewTitle:"目前學習結果",returnQuiz:"返回測驗",paused:"休息一下吧？",pausedEyebrow:"學習進度已儲存",answerUnavailable:"目前沒有答案資料"},
  ko:{viewScore:"현재 결과 보기",fiftyUsed:"50/50 사용 횟수",progressReviewEyebrow:"학습 진행 결과",progressReviewTitle:"현재 학습 결과",returnQuiz:"퀴즈로 돌아가기",paused:"잠깐 쉬어 갈까요?",pausedEyebrow:"진행 상황 저장 완료",answerUnavailable:"답변 데이터가 없습니다"},
  es:{viewScore:"Ver el balance",fiftyUsed:"Usos de 50/50",progressReviewEyebrow:"RESUMEN DE PROGRESO",progressReviewTitle:"Resultados hasta ahora",returnQuiz:"Volver al cuestionario",paused:"¿Hacemos una pausa?",pausedEyebrow:"PROGRESO GUARDADO",answerUnavailable:"Respuesta no disponible"},
  it:{viewScore:"Vedi il riepilogo",fiftyUsed:"Utilizzi di 50/50",progressReviewEyebrow:"RIEPILOGO DEI PROGRESSI",progressReviewTitle:"Risultati finora",returnQuiz:"Torna al quiz",paused:"Facciamo una pausa?",pausedEyebrow:"PROGRESSI SALVATI",answerUnavailable:"Risposta non disponibile"},
  ne:{viewScore:"हालको नतिजा हेर्नुहोस्",fiftyUsed:"50/50 प्रयोग संख्या",progressReviewEyebrow:"प्रगति सारांश",progressReviewTitle:"अहिलेसम्मको नतिजा",returnQuiz:"क्विजमा फर्कनुहोस्",paused:"केही बेर आराम गरौँ?",pausedEyebrow:"प्रगति सुरक्षित गरिएको छ",answerUnavailable:"उत्तर उपलब्ध छैन"},
  my:{viewScore:"လက်ရှိရလဒ်ကို ကြည့်ရန်",fiftyUsed:"50/50 အသုံးပြုသည့်အကြိမ်",progressReviewEyebrow:"တိုးတက်မှု အနှစ်ချုပ်",progressReviewTitle:"ယခုအချိန်အထိ ရလဒ်",returnQuiz:"မေးခွန်းသို့ ပြန်သွားရန်",paused:"ခဏနားကြမလား။",pausedEyebrow:"တိုးတက်မှုကို သိမ်းဆည်းပြီးပါပြီ",answerUnavailable:"အဖြေဒေတာ မရှိပါ"},
  fr:{viewScore:"Voir le bilan",fiftyUsed:"Utilisations du 50/50",progressReviewEyebrow:"BILAN DE PROGRESSION",progressReviewTitle:"Résultats après tes réponses",returnQuiz:"Retour au quiz",paused:"Petite pause ?",pausedEyebrow:"PROGRESSION SAUVEGARDÉE",answerUnavailable:"Réponse indisponible"}
};

UI_MORE.en={viewScore:"View current results",fiftyUsed:"50/50 uses",progressReviewEyebrow:"PROGRESS SUMMARY",progressReviewTitle:"Your results so far",returnQuiz:"Return to quiz",paused:"Take a short break?",pausedEyebrow:"PROGRESS SAVED",answerUnavailable:"Answer data unavailable",translation:"Translation",whyTitle:"Why this answer?",whyContext:"This grammar pattern fits the context.",translationUnavailable:"Translation unavailable",notAnswered:"Not answered",yourAnswer:"Your answer",wrongAnswer:"Your answer",chapterShort:"Chapter",chapterAnswered:"Answered"};
UI_MORE.be={viewScore:"Паглядзець бягучы вынік",fiftyUsed:"Колькасць выкарыстанняў 50/50",progressReviewEyebrow:"АГЛЯД ПРАГРЭСУ",progressReviewTitle:"Твае вынікі на гэты момант",returnQuiz:"Вярнуцца да тэста",paused:"Зробім невялікі перапынак?",pausedEyebrow:"ПРАГРЭС ЗАХАВАНЫ",answerUnavailable:"Даныя адказу недаступныя",translation:"Пераклад",whyTitle:"Чаму гэты адказ?",whyContext:"Гэтая граматычная форма адпавядае кантэксту.",translationUnavailable:"Пераклад недаступны",notAnswered:"Без адказу",yourAnswer:"Твой адказ",wrongAnswer:"Твой адказ",chapterShort:"Раздзел",chapterAnswered:"Адказана"};

Object.keys(UI_MORE).forEach(lang=>Object.assign(UI[lang],UI_MORE[lang]));
const SAVE_DETAILS_LABELS={ja:"詳細を見る",vi:"Xem chi tiết", "zh-CN":"查看详情","zh-TW":"查看詳情",ko:"자세히 보기",es:"Ver en detalle",it:"Vedi dettagli",ne:"विस्तृत रूपमा हेर्नुहोस्",my:"အသေးစိတ်ကြည့်ရန်",fr:"Voir en détails",en:"View details",be:"Падрабязней"};



const RESULT_UI={
  vi:{chapterShort:"Bài",chapterAnswered:"Đã trả lời",scoreHeadline:"Tổng kết của bạn",scoreSubline:"Kết quả chi tiết theo từng bài.",paused:"Đã lưu tiến độ",pauseText:"Tiến độ của bạn đã được lưu trên thiết bị này.",continueQuiz:"Tiếp tục làm bài"},
  "zh-CN":{chapterShort:"第",chapterAnswered:"已回答",scoreHeadline:"本次学习总结",scoreSubline:"查看每一课的详细表现。",paused:"进度已保存",pauseText:"你的学习进度已保存在这台设备上。",continueQuiz:"继续测验"},
  "zh-TW":{chapterShort:"第",chapterAnswered:"已作答",scoreHeadline:"本次學習總結",scoreSubline:"查看每一課的詳細表現。",paused:"進度已儲存",pauseText:"你的學習進度已儲存在這台裝置上。",continueQuiz:"繼續測驗"},
  ko:{chapterShort:"제",chapterAnswered:"답변 완료",scoreHeadline:"학습 결과 요약",scoreSubline:"과별 상세 결과를 확인하세요.",paused:"진행 상황 저장 완료",pauseText:"학습 진행 상황이 이 기기에 저장되었습니다.",continueQuiz:"이어서 풀기"},
  es:{chapterShort:"Cap.",chapterAnswered:"Respondidas",scoreHeadline:"Resumen de tu sesión",scoreSubline:"Consulta tus resultados por capítulo.",paused:"Progreso guardado",pauseText:"Tu progreso se ha guardado en este dispositivo.",continueQuiz:"Continuar el cuestionario"},
  it:{chapterShort:"Cap.",chapterAnswered:"Risposte date",scoreHeadline:"Riepilogo della sessione",scoreSubline:"Controlla i risultati per capitolo.",paused:"Progressi salvati",pauseText:"I tuoi progressi sono stati salvati su questo dispositivo.",continueQuiz:"Riprendi il quiz"},
  ne:{chapterShort:"पाठ",chapterAnswered:"उत्तर दिइएका",scoreHeadline:"तपाईंको अध्ययन नतिजा",scoreSubline:"प्रत्येक पाठको विस्तृत नतिजा हेर्नुहोस्।",paused:"प्रगति सुरक्षित भयो",pauseText:"तपाईंको प्रगति यस उपकरणमा सुरक्षित गरिएको छ।",continueQuiz:"अभ्यास जारी राख्नुहोस्"},
  my:{chapterShort:"အခန်း",chapterAnswered:"ဖြေဆိုပြီး",scoreHeadline:"လေ့လာမှုအနှစ်ချုပ်",scoreSubline:"အခန်းအလိုက် ရလဒ်အသေးစိတ်ကို ကြည့်ပါ။",paused:"တိုးတက်မှု သိမ်းဆည်းပြီး",pauseText:"သင်၏တိုးတက်မှုကို ဤစက်တွင် သိမ်းဆည်းထားသည်။",continueQuiz:"ဆက်လက်ဖြေဆိုရန်"},
  fr:{chapterShort:"Chap.",chapterAnswered:"Répondues",scoreHeadline:"Bilan de ta session",scoreSubline:"Tes résultats, chapitre par chapitre.",paused:"Progression sauvegardée",pauseText:"Ta progression est sauvegardée sur cet appareil.",continueQuiz:"Reprendre le quiz"}
};
Object.keys(RESULT_UI).forEach(lang=>Object.assign(UI[lang],RESULT_UI[lang]));



RESULT_UI.en={chapterShort:"Chapter",chapterAnswered:"Answered",scoreHeadline:"Your session summary",scoreSubline:"See your detailed results for each chapter.",paused:"Progress saved",pauseText:"Your progress has been saved on this device.",continueQuiz:"Continue the quiz"};
RESULT_UI.be={chapterShort:"Раздзел",chapterAnswered:"Адказана",scoreHeadline:"Вынікі тваёй сесіі",scoreSubline:"Падрабязныя вынікі па кожным раздзеле.",paused:"Прагрэс захаваны",pauseText:"Твой прагрэс захаваны на гэтай прыладзе.",continueQuiz:"Працягнуць тэст"};
const PANDA_LINES={
  vi:{
    neutral:["Sẵn sàng thử sức chưa?","Câu này có đúng trình độ của bạn không nhỉ?","Cùng xem bạn xử lý câu này thế nào nhé!","Bình tĩnh nào, đọc kỹ một chút nhé.","Bạn có cảm giác về câu này không?","Thử thách tiếp theo đây!","Mình tin bạn làm được!","Nào, tập trung nào!"],
    thinking:["Hãy nhìn vào phần đứng trước chỗ trống nhé.","Từ nối này đang chỉ quan hệ gì?","Đọc cả câu rồi mới chọn nhé.","Có manh mối ngay trong ngữ cảnh đấy.","Thử loại những đáp án không hợp nghĩa.","Đừng vội, hãy kiểm tra sắc thái.","Hãy để ý thời điểm của hành động.","Nghĩ xem câu đang bổ sung hay đối lập nhé."],
    happy:["Chính xác! Bạn làm tốt lắm!","Đúng rồi, tuyệt vời!","Quá chuẩn!","Bạn bắt đúng sắc thái rồi!","Một câu rất đẹp!","Tuyệt! Tiếp tục phát huy nhé.","Mình biết bạn làm được mà!","Panda đang ăn mừng đây!"],
    sad:["Câu này không dễ chút nào!","Ôi, đáp án này hơi đánh lừa đấy.","Không sao, mình cùng xem lại nhé.","Lần sau bạn sẽ nhận ra dấu hiệu này.","Sai một câu cũng là một cách học.","Câu này khá hóc búa!","Đừng nản, cứ tiếp tục nhé.","Hãy xem vì sao đáp án kia phù hợp hơn."],
    focus:["Đã thu hẹp còn hai lựa chọn!","Giờ hãy so sánh sắc thái nhé.","Bạn đã tiến gần hơn rồi.","Còn một bước suy luận nữa thôi.","Tập trung vào phần ngữ pháp nhé.","Hai đáp án này khác nhau ở điểm nào?","Panda cổ vũ bạn!","Sắp tìm ra rồi!"],
    skip:["Không sao, cùng xem đáp án nhé.","Bỏ qua cũng là một lựa chọn học tập.","Mình sẽ giải thích câu này cho bạn.","Đừng lo, ta học từ câu này nhé.","Câu tiếp theo đang chờ bạn!","Không biết cũng không sao đâu."]
  },
  "zh-CN":{
    neutral:["准备好挑战这一题了吗？","这道题你有把握吗？","来看看你能不能拿下这一题！","别着急，先仔细读一遍。","这题会不会正好难住你呢？","下一道挑战来啦！","我相信你可以的！","集中精神，我们开始吧！"],
    thinking:["先看看空格前面的部分。","这个连接形式表达了什么关系？","读完整句话再选择吧。","语境里藏着提示哦。","试着排除意思不合适的选项。","别急，注意语气和细微差别。","想想动作发生的时间。","看看句子是在补充还是对比。"],
    happy:["答对啦！太棒了！","完全正确！","漂亮的一题！","你抓住语感了！","这题答得真好！","太厉害了，继续加油！","我就知道你可以！","熊猫开始庆祝啦！"],
    sad:["这题可不简单！","哎呀，这个选项有点迷惑性。","没关系，我们一起看看。","下次你就能认出这个线索了。","答错也是学习的一部分。","这题确实有点难！","别灰心，继续努力。","看看另一个答案为什么更合适。"],
    focus:["现在只剩两个选项了！","比较一下它们的语气吧。","你已经更接近答案了。","再推理一步就好。","把注意力放在语法上。","这两个选项的区别是什么？","熊猫为你加油！","快找到答案啦！"],
    skip:["没关系，我们一起看答案。","跳过也是一种学习方式。","让我给你解释这一题吧。","别担心，从这一题继续学习。","下一题还在等你！","不知道也没关系。"]
  },
  "zh-TW":{
    neutral:["準備好挑戰這一題了嗎？","這題你有把握嗎？","來看看你能不能解開這一題！","別急，先仔細讀一遍。","這題會不會剛好難倒你呢？","下一個挑戰來囉！","我相信你做得到！","集中精神，我們開始吧！"],
    thinking:["先看看空格前面的部分。","這個連接形式表達什麼關係？","讀完整個句子再選吧。","語境裡藏著線索喔。","試著排除意思不合的選項。","別急，注意語氣和細微差異。","想想動作發生的時間。","看看句子是在補充還是在對比。"],
    happy:["答對了！太棒了！","完全正確！","漂亮的一題！","你抓到語感了！","這題答得真好！","太厲害了，繼續加油！","我就知道你可以！","熊貓開始慶祝囉！"],
    sad:["這題可不簡單！","哎呀，這個選項有點會騙人。","沒關係，我們一起看看。","下次你就能認出這個線索了。","答錯也是學習的一部分。","這題真的有點難！","別灰心，繼續努力。","看看另一個答案為什麼更合適。"],
    focus:["現在只剩兩個選項了！","比較一下它們的語氣吧。","你已經更接近答案了。","再推理一步就好。","把注意力放在文法上。","這兩個選項差在哪裡呢？","熊貓幫你加油！","快找到答案囉！"],
    skip:["沒關係，我們一起看答案。","跳過也是一種學習方式。","讓我來解釋這一題吧。","別擔心，從這題繼續學習。","下一題還在等你！","不知道也沒關係。"]
  },
  ko:{
    neutral:["이 문제에 도전할 준비 됐나요?","이 문제, 실력으로 풀 수 있겠어요?","어떻게 풀지 한번 볼까요?","서두르지 말고 차근차근 읽어요.","이번 문제는 조금 어려울지도 몰라요.","다음 도전이 왔어요!","당신이라면 할 수 있어요!","자, 집중해 볼까요?"],
    thinking:["빈칸 앞부분을 먼저 살펴보세요.","이 연결 표현은 어떤 관계를 나타낼까요?","문장 전체를 읽고 선택하세요.","문맥 속에 단서가 숨어 있어요.","의미가 맞지 않는 선택지를 지워 보세요.","서두르지 말고 뉘앙스를 살펴보세요.","동작이 일어나는 시점을 생각해 보세요.","문장이 추가인지 대조인지 살펴보세요."],
    happy:["정답이에요! 정말 잘했어요!","완벽해요!","멋진 답이에요!","문형의 뉘앙스를 잘 잡았어요!","아주 훌륭해요!","대단해요, 계속 가 봐요!","역시 해낼 줄 알았어요!","판다가 축하하고 있어요!"],
    sad:["이 문제 쉽지 않았어요!","앗, 꽤 헷갈리는 선택지였어요.","괜찮아요, 함께 살펴봐요.","다음에는 이 단서를 알아챌 거예요.","틀리는 것도 배움의 일부예요.","이번 문제는 꽤 까다로웠어요!","기운 내고 다음으로 가요.","다른 답이 왜 더 맞는지 확인해 봐요."],
    focus:["이제 두 개로 좁혀졌어요!","뉘앙스를 비교해 보세요.","정답에 한 걸음 가까워졌어요.","한 번만 더 생각해 봐요.","문법 표현에 집중하세요.","두 선택지는 무엇이 다를까요?","판다가 응원해요!","거의 다 왔어요!"],
    skip:["괜찮아요, 함께 정답을 살펴봐요.","건너뛰는 것도 학습 방법이에요.","이 문제를 설명해 드릴게요.","걱정하지 말고 여기서 배워 봐요.","다음 문제가 기다리고 있어요!","모르겠어도 괜찮아요."]
  },
  es:{
    neutral:["¿Preparado para este reto?","¿Estás al nivel de esta pregunta?","A ver cómo te desenvuelves con esta.","Sin prisa: léela con atención.","Esta quizá sea un poco difícil…","¡Aquí llega el siguiente desafío!","¡Confío en ti!","Vamos, concéntrate un poquito."],
    thinking:["Fíjate primero en lo que aparece antes del hueco.","¿Qué relación expresa esta conexión?","Lee la frase completa antes de elegir.","La pista está escondida en el contexto.","Prueba a descartar las opciones que no encajan.","No te precipites: observa el matiz.","Piensa en el momento en que ocurre la acción.","¿La frase añade información o establece un contraste?"],
    happy:["¡Correcto! ¡Muy bien!","¡Exactamente!","¡Qué buena respuesta!","Has captado el matiz.","¡Una respuesta impecable!","¡Genial, sigue así!","¡Sabía que podías!","¡El panda lo celebra!"],
    sad:["¡Esta no era nada fácil!","Vaya, esa opción era engañosa.","No pasa nada, vamos a revisarla.","La próxima vez reconocerás esta pista.","Equivocarse también forma parte del aprendizaje.","¡Esta sí que tenía truco!","Ánimo, sigue adelante.","Veamos por qué la otra opción encaja mejor."],
    focus:["¡Ya solo quedan dos opciones!","Compara sus matices.","Estás más cerca de la respuesta.","Solo falta un último razonamiento.","Concéntrate en la estructura gramatical.","¿En qué se diferencian estas dos opciones?","¡El panda te anima!","¡Ya casi lo tienes!"],
    skip:["No pasa nada, veamos juntos la respuesta.","Saltar una pregunta también es válido.","Te explico esta pregunta.","No te preocupes: aprendamos de ella.","¡La siguiente pregunta te espera!","No saberlo está bien."]
  },
  it:{
    neutral:["Pronto per questa sfida?","Sei all'altezza di questa domanda?","Vediamo come te la cavi con questa.","Con calma: leggila bene.","Questa potrebbe essere un po' difficile…","Ecco la prossima sfida!","Credo in te!","Forza, concentrati un attimo."],
    thinking:["Guarda prima la parte che precede lo spazio.","Che rapporto esprime questa connessione?","Leggi tutta la frase prima di scegliere.","L'indizio è nascosto nel contesto.","Prova a eliminare le opzioni che non tornano.","Non avere fretta: osserva la sfumatura.","Pensa al momento in cui avviene l'azione.","La frase aggiunge un'informazione o crea un contrasto?"],
    happy:["Esatto! Ben fatto!","Proprio così!","Ottima risposta!","Hai colto la sfumatura!","Una risposta perfetta!","Fantastico, continua così!","Sapevo che ce l'avresti fatta!","Il panda festeggia!"],
    sad:["Questa non era per niente facile!","Ops, quell'opzione era ingannevole.","Non importa, rivediamola insieme.","La prossima volta riconoscerai l'indizio.","Anche gli errori fanno parte dello studio.","Questa era proprio insidiosa!","Coraggio, vai avanti.","Vediamo perché l'altra risposta è più adatta."],
    focus:["Ora restano solo due opzioni!","Confronta le loro sfumature.","Sei più vicino alla risposta.","Manca solo un ultimo ragionamento.","Concentrati sulla struttura grammaticale.","Qual è la differenza tra queste due opzioni?","Il panda fa il tifo per te!","Ci sei quasi!"],
    skip:["Non importa, guardiamo insieme la risposta.","Saltare una domanda va bene.","Ti spiego questa domanda.","Non preoccuparti, impariamo da questa.","La prossima domanda ti aspetta!","Non sapere la risposta va bene."]
  },
  ne:{
    neutral:["यो प्रश्नका लागि तयार हुनुहुन्छ?","के तपाईं यो प्रश्नको स्तरमा हुनुहुन्छ?","यो प्रश्न कसरी हल गर्नुहुन्छ, हेरौँ।","हतार नगरी ध्यान दिएर पढ्नुहोस्।","यो अलि गाह्रो हुन सक्छ…","अर्को चुनौती आयो!","मलाई तपाईंमाथि विश्वास छ!","ल, ध्यान केन्द्रित गरौँ।"],
    thinking:["खाली ठाउँअघिको भाग पहिले हेर्नुहोस्।","यो जोड्ने रूपले कस्तो सम्बन्ध देखाउँछ?","छान्नुअघि पूरा वाक्य पढ्नुहोस्।","संकेत वाक्यको सन्दर्भमै छ।","अर्थ नमिल्ने विकल्प हटाएर हेर्नुहोस्।","हतार नगर्नुहोस्, सूक्ष्म अर्थ हेर्नुहोस्।","कार्य कहिले हुन्छ भन्ने सोच्नुहोस्।","वाक्यले थपेको हो कि तुलना गरेको हो, हेर्नुहोस्।"],
    happy:["सही उत्तर! धेरै राम्रो!","एकदम ठीक!","उत्कृष्ट उत्तर!","तपाईंले सूक्ष्म अर्थ बुझ्नुभयो!","धेरै राम्रो गर्नुभयो!","शानदार, यसरी नै अघि बढ्नुहोस्!","तपाईंले सक्नुहुन्छ भन्ने थाहा थियो!","पाण्डा खुसीले नाच्दैछ!"],
    sad:["यो प्रश्न सजिलो थिएन!","अहो, त्यो विकल्प झुक्याउने खालको थियो।","केही छैन, सँगै हेरौँ।","अर्को पटक यो संकेत चिन्नुहुनेछ।","गल्ती पनि सिकाइको भाग हो।","यो प्रश्न अलि जटिल थियो!","निराश नहुनुहोस्, अघि बढ्नुहोस्।","अर्को उत्तर किन उपयुक्त छ हेरौँ।"],
    focus:["अब दुईवटा विकल्प मात्र बाँकी छन्!","तिनको अर्थ तुलना गर्नुहोस्।","तपाईं उत्तरको नजिक पुग्नुभयो।","अझ एक पटक सोच्नुहोस्।","व्याकरणमा ध्यान दिनुहोस्।","यी दुई विकल्पमा के फरक छ?","पाण्डाले हौसला दिँदैछ!","उत्तर भेटिनै लाग्यो!"],
    skip:["केही छैन, सँगै उत्तर हेरौँ।","प्रश्न छोड्नु पनि ठीक छ।","म यो प्रश्न बुझाइदिन्छु।","चिन्ता नगर्नुहोस्, यसबाट सिकौँ।","अर्को प्रश्नले पर्खिरहेको छ!","थाहा नभए पनि ठीक छ।"]
  },
  my:{
    neutral:["ဒီမေးခွန်းကို စမ်းဖြေဖို့ အဆင်သင့်ပဲလား။","ဒီမေးခွန်းက သင့်အဆင့်နဲ့ ကိုက်ညီသလား။","ဒီတစ်ခုကို ဘယ်လိုဖြေမလဲ ကြည့်ရအောင်။","အလျင်မလိုပါနဲ့၊ သေချာဖတ်ပါ။","ဒီမေးခွန်းက နည်းနည်းခက်နိုင်တယ်နော်။","နောက်ထပ် စိန်ခေါ်မှုလာပြီ။","သင်လုပ်နိုင်မယ်လို့ ယုံကြည်တယ်။","ကဲ၊ အာရုံစိုက်ကြရအောင်။"],
    thinking:["ကွက်လပ်မတိုင်ခင် အပိုင်းကို အရင်ကြည့်ပါ။","ဒီဆက်စပ်ပုံစံက ဘယ်လိုဆက်နွယ်မှုကို ပြသသလဲ။","မရွေးခင် ဝါကျတစ်ခုလုံးကို ဖတ်ပါ။","အရိပ်အမြွက်က အကြောင်းအရာထဲမှာ ရှိနေတယ်။","အဓိပ္ပာယ်မကိုက်တဲ့ အဖြေတွေကို ဖယ်ကြည့်ပါ။","မလောပါနဲ့၊ အဓိပ္ပာယ်ကွဲပြားမှုကို သတိပြုပါ။","လုပ်ဆောင်မှု ဖြစ်ပွားတဲ့အချိန်ကို စဉ်းစားပါ။","ဝါကျက ထပ်ဖြည့်တာလား၊ နှိုင်းယှဉ်တာလား ကြည့်ပါ။"],
    happy:["မှန်ပါတယ်! အရမ်းကောင်းတယ်။","တိတိကျကျ မှန်ပါတယ်။","အဖြေကောင်းပါပဲ။","သဒ္ဒါရဲ့ အဓိပ္ပာယ်ကွဲပြားမှုကို ဖမ်းမိတယ်။","အလွန်ကောင်းပါတယ်။","အံ့ဩစရာပဲ၊ ဆက်ကြိုးစားပါ။","သင်လုပ်နိုင်မယ်လို့ သိနေတယ်။","ပန်ဒါလေး ဝမ်းသာနေပြီ။"],
    sad:["ဒီမေးခွန်းက မလွယ်ဘူးနော်။","အဲဒီရွေးချယ်မှုက လှည့်စားတတ်တယ်။","ကိစ္စမရှိပါဘူး၊ အတူပြန်ကြည့်ရအောင်။","နောက်တစ်ခါ ဒီအရိပ်အမြွက်ကို သိလာမယ်။","မှားတာလည်း သင်ယူမှုရဲ့ အစိတ်အပိုင်းပါ။","ဒီတစ်ခုက တကယ်ခက်တယ်။","စိတ်ဓာတ်မကျပါနဲ့၊ ဆက်သွားပါ။","အခြားအဖြေက ဘာကြောင့် ပိုသင့်တော်လဲ ကြည့်ရအောင်။"],
    focus:["အခု ရွေးချယ်စရာ နှစ်ခုပဲ ကျန်တော့တယ်။","သူတို့ရဲ့ အဓိပ္ပာယ်ကွာခြားချက်ကို နှိုင်းယှဉ်ပါ။","အဖြေနဲ့ ပိုနီးလာပြီ။","နောက်တစ်ဆင့်ပဲ စဉ်းစားပါ။","သဒ္ဒါပုံစံကို အာရုံစိုက်ပါ။","ဒီနှစ်ခု ဘာကွာသလဲ။","ပန်ဒါလေး အားပေးနေတယ်။","အဖြေကို ရတော့မယ်။"],
    skip:["ကိစ္စမရှိပါဘူး၊ အတူအဖြေကို ကြည့်ရအောင်။","မဖြေဘဲ ကျော်သွားလည်း ရပါတယ်။","ဒီမေးခွန်းကို ရှင်းပြပေးမယ်။","စိတ်မပူပါနဲ့၊ ဒီကနေ သင်ယူကြရအောင်။","နောက်မေးခွန်းက စောင့်နေတယ်။","မသိတာလည်း အဆင်ပြေပါတယ်။"]
  },
  fr:{
    neutral:["Alors, prêt à relever le défi ?","Tu es au niveau pour cette question ?","Voyons si tu peux dompter celle-ci…","Tu la sens, cette question ?","On y va tranquillement, sans se précipiter.","Prêt à faire chauffer tes neurones ?","La prochaine pourrait te surprendre…","Concentre-toi, je crois en toi !"],
    thinking:["Regarde bien ce qui précède le trou.","Quel lien cette expression établit-elle ?","Lis toute la phrase avant de choisir.","L'indice se cache dans le contexte.","Élimine d'abord les réponses qui ne collent pas au sens.","Prends le temps de comparer les nuances.","À quel moment l'action se déroule-t-elle ?","La phrase ajoute-t-elle une idée ou marque-t-elle un contraste ?"],
    happy:["Exact ! Bien joué !","Bravo, tu as trouvé !","Très bonne réponse !","Tu as bien saisi la nuance !","Un sans-faute sur celle-ci !","Excellent, continue comme ça !","Je savais que tu pouvais y arriver !","Le panda est fier de toi !"],
    sad:["Pas simple, celle-là !","Ouh, cette proposition était piégeuse…","Ce n'est pas grave, regardons ensemble.","La prochaine fois, tu reconnaîtras cet indice.","Une erreur, c'est aussi une occasion d'apprendre.","Celle-ci était vraiment subtile !","Courage, tu progresses à chaque question.","Voyons pourquoi l'autre réponse convient mieux."],
    focus:["Il ne reste que deux possibilités !","Compare bien leurs nuances.","Tu te rapproches de la bonne réponse.","Encore un petit effort de raisonnement.","Concentre-toi sur la construction grammaticale.","Quelle différence entre ces deux propositions ?","Le panda est avec toi !","Tu y es presque !"],
    skip:["Pas de souci, regardons la réponse ensemble.","Passer une question, ça arrive.","Je vais t'expliquer celle-ci.","Ne t'inquiète pas, on apprend aussi comme ça.","La prochaine question t'attend !","Ce n'est pas grave de ne pas savoir."]
  }
};
Object.keys(PANDA_LINES).forEach(lang=>Object.values(PANDA_LINES[lang]).forEach(lines=>lines.forEach(line=>{})));

const LANGUAGE_PREF_KEY="shinkanzenN2Language";
let savedLanguagePreference="fr";
try{const storedLanguage=localStorage.getItem(LANGUAGE_PREF_KEY);if(LANGS.includes(storedLanguage))savedLanguagePreference=storedLanguage;}catch(error){}
let state = {lang:savedLanguagePreference,order:[],index:0,answers:{},usedFifty:{},paused:false};
let savesUseJapanese = true;

const SAVE_UI={
  ja:{locale:"ja-JP",eyebrow:"学習の記録",title:"保存した学習記録",description:"このブラウザに保存された学習履歴です。",empty:"まだ学習記録はありません。クイズを始めると、ここに自動で保存されます。",legacyDate:"以前のバージョンからの保存 · 日時不明",unknownDate:"保存日時不明",completed:"完了",inProgress:"学習中",questions:"問",answerCount:"回答済み",score:"得点",review:"復習ポイント",chapterPrefix:"第",chapterSuffix:"課",viewResults:"結果を見る",resume:"学習を再開",delete:"削除",deleteConfirm:"この学習記録を削除しますか？"},
  vi:{locale:"vi-VN",eyebrow:"Lịch sử học tập",title:"Lịch sử học tập đã lưu",description:"Các lần học được lưu trên trình duyệt này.",empty:"Chưa có lịch sử học tập. Bắt đầu làm bài, kết quả sẽ tự động được lưu tại đây.",legacyDate:"Bản lưu từ phiên bản cũ · Không rõ ngày giờ",unknownDate:"Không rõ ngày giờ lưu",completed:"Đã hoàn thành",inProgress:"Đang học",questions:"câu",answerCount:"Đã trả lời",score:"Điểm",review:"Nội dung cần ôn lại",chapterPrefix:"Bài ",chapterSuffix:"",viewResults:"Xem kết quả",resume:"Tiếp tục làm bài",delete:"Xóa",deleteConfirm:"Bạn có muốn xóa lần học này không?"},
  "zh-CN":{locale:"zh-CN",eyebrow:"学习记录",title:"已保存的学习记录",description:"保存在这台设备浏览器中的学习记录。",empty:"还没有学习记录。开始答题后，记录会自动保存在这里。",legacyDate:"旧版本的保存记录 · 日期和时间未知",unknownDate:"保存时间未知",completed:"已完成",inProgress:"进行中",questions:"题",answerCount:"已回答",score:"得分",review:"需要复习的内容",chapterPrefix:"第",chapterSuffix:"课",viewResults:"查看结果",resume:"继续答题",delete:"删除",deleteConfirm:"确定要删除这条学习记录吗？"},
  "zh-TW":{locale:"zh-TW",eyebrow:"學習紀錄",title:"已儲存的學習紀錄",description:"儲存在這個瀏覽器中的學習紀錄。",empty:"目前還沒有學習紀錄。開始作答後，紀錄會自動儲存在這裡。",legacyDate:"舊版本的儲存紀錄 · 日期與時間不明",unknownDate:"儲存時間不明",completed:"已完成",inProgress:"進行中",questions:"題",answerCount:"已作答",score:"得分",review:"需要複習的內容",chapterPrefix:"第",chapterSuffix:"課",viewResults:"查看結果",resume:"繼續作答",delete:"刪除",deleteConfirm:"確定要刪除這筆學習紀錄嗎？"},
  ko:{locale:"ko-KR",eyebrow:"학습 기록",title:"저장된 학습 기록",description:"이 브라우저에 저장된 학습 기록입니다.",empty:"아직 학습 기록이 없습니다. 퀴즈를 시작하면 여기에 자동으로 저장됩니다.",legacyDate:"이전 버전에서 가져온 기록 · 날짜 및 시간 알 수 없음",unknownDate:"저장 시간 알 수 없음",completed:"완료",inProgress:"학습 중",questions:"문항",answerCount:"답변 완료",score:"점수",review:"복습할 내용",chapterPrefix:"",chapterSuffix:"과",viewResults:"결과 보기",resume:"이어서 풀기",delete:"삭제",deleteConfirm:"이 학습 기록을 삭제할까요?"},
  es:{locale:"es-ES",eyebrow:"Historial de estudio",title:"Sesiones guardadas",description:"Historial de estudio guardado en este navegador.",empty:"Todavía no hay sesiones guardadas. Al empezar el cuestionario, tu progreso se guardará aquí automáticamente.",legacyDate:"Sesión guardada en una versión anterior · Fecha y hora desconocidas",unknownDate:"Fecha de guardado desconocida",completed:"Completada",inProgress:"En curso",questions:"preguntas",answerCount:"Respondidas",score:"Puntuación",review:"Temas que conviene repasar",chapterPrefix:"Cap. ",chapterSuffix:"",viewResults:"Ver resultados",resume:"Reanudar cuestionario",delete:"Eliminar",deleteConfirm:"¿Quieres eliminar esta sesión?"},
  it:{locale:"it-IT",eyebrow:"Cronologia dello studio",title:"Sessioni salvate",description:"Cronologia dello studio salvata in questo browser.",empty:"Non ci sono ancora sessioni salvate. Quando inizi il quiz, i progressi verranno salvati qui automaticamente.",legacyDate:"Sessione salvata in una versione precedente · Data e ora non disponibili",unknownDate:"Data di salvataggio non disponibile",completed:"Completata",inProgress:"In corso",questions:"domande",answerCount:"Risposte date",score:"Punteggio",review:"Argomenti da ripassare",chapterPrefix:"Cap. ",chapterSuffix:"",viewResults:"Vedi i risultati",resume:"Riprendi il quiz",delete:"Elimina",deleteConfirm:"Vuoi eliminare questa sessione?"},
  ne:{locale:"ne-NP",eyebrow:"अध्ययन विवरण",title:"सुरक्षित अध्ययन विवरण",description:"यस ब्राउजरमा सुरक्षित गरिएका अध्ययन विवरणहरू।",empty:"अहिलेसम्म कुनै अध्ययन विवरण छैन। क्विज सुरु गरेपछि प्रगति यहाँ स्वतः सुरक्षित हुनेछ।",legacyDate:"पुरानो संस्करणबाट सुरक्षित गरिएको · मिति र समय थाहा छैन",unknownDate:"सुरक्षित गरेको समय थाहा छैन",completed:"पूरा भयो",inProgress:"अभ्यास जारी छ",questions:"प्रश्न",answerCount:"उत्तर दिइएका",score:"अङ्क",review:"पुनरावृत्ति गर्नुपर्ने विषय",chapterPrefix:"पाठ ",chapterSuffix:"",viewResults:"नतिजा हेर्नुहोस्",resume:"अभ्यास जारी राख्नुहोस्",delete:"मेटाउनुहोस्",deleteConfirm:"यो अध्ययन विवरण मेटाउन चाहनुहुन्छ?"},
  my:{locale:"my-MM",eyebrow:"လေ့လာမှုမှတ်တမ်း",title:"သိမ်းဆည်းထားသော လေ့လာမှုမှတ်တမ်းများ",description:"ဤဘရောက်ဇာတွင် သိမ်းဆည်းထားသော လေ့လာမှုမှတ်တမ်းများဖြစ်သည်။",empty:"လေ့လာမှုမှတ်တမ်း မရှိသေးပါ။ မေးခွန်းစတင်ဖြေဆိုပါက ဤနေရာတွင် အလိုအလျောက် သိမ်းဆည်းမည်။",legacyDate:"ယခင်ဗားရှင်းမှ မှတ်တမ်း · ရက်စွဲနှင့်အချိန် မသိရပါ",unknownDate:"သိမ်းဆည်းချိန် မသိရပါ",completed:"ပြီးဆုံးပါပြီ",inProgress:"လေ့လာနေဆဲ",questions:"မေးခွန်း",answerCount:"ဖြေဆိုပြီး",score:"ရမှတ်",review:"ပြန်လည်လေ့လာရန်",chapterPrefix:"အခန်း ",chapterSuffix:"",viewResults:"ရလဒ်ကြည့်ရန်",resume:"ဆက်လက်ဖြေဆိုရန်",delete:"ဖျက်ရန်",deleteConfirm:"ဤလေ့လာမှုမှတ်တမ်းကို ဖျက်လိုပါသလား？"},
  fr:{locale:"fr-FR",eyebrow:"Historique des sessions",title:"Sessions enregistrées",description:"Historique des sessions conservées dans ce navigateur.",empty:"Aucune session pour le moment. Dès que tu commenceras le quiz, ta progression sera automatiquement enregistrée ici.",legacyDate:"Sauvegarde d'une ancienne version · Date et heure inconnues",unknownDate:"Date d'enregistrement inconnue",completed:"Terminée",inProgress:"En cours",questions:"questions",answerCount:"Répondues",score:"Score",review:"Points à revoir",chapterPrefix:"Chap. ",chapterSuffix:"",viewResults:"Voir les résultats",resume:"Reprendre le quiz",delete:"Supprimer",deleteConfirm:"Veux-tu supprimer cette session ?"}
,
en:{locale:"en-GB",eyebrow:"Study history",title:"Saved sessions",description:"Study sessions saved in this browser.",empty:"No sessions yet. Your progress will be saved here automatically when you start a quiz.",legacyDate:"Saved in an older version · Date and time unknown",unknownDate:"Save time unknown",completed:"Completed",inProgress:"In progress",questions:"questions",answerCount:"Answered",score:"Score",review:"Topics to review",chapterPrefix:"Chapter ",chapterSuffix:"",viewResults:"View results",resume:"Resume quiz",delete:"Delete",deleteConfirm:"Delete this session?"},
be:{locale:"be-BY",eyebrow:"Гісторыя навучання",title:"Захаваныя сесіі",description:"Сесіі навучання, захаваныя ў гэтым браўзеры.",empty:"Пакуль няма сесій. Калі пачнеш тэст, прагрэс будзе аўтаматычна захоўвацца тут.",legacyDate:"Захавана ў старой версіі · дата і час невядомыя",unknownDate:"Час захавання невядомы",completed:"Завершана",inProgress:"У працэсе",questions:"пытанняў",answerCount:"Адказана",score:"Вынік",review:"Тэмы для паўтарэння",chapterPrefix:"Раздзел ",chapterSuffix:"",viewResults:"Паглядзець вынікі",resume:"Працягнуць тэст",delete:"Выдаліць",deleteConfirm:"Выдаліць гэтую сесію?"}
};
const SAVE_GROUP_LABELS={
 ja:{sessions:"セッション",best:"最高得点",average:"平均点",subjectFallback:"その他"},
 vi:{sessions:"phiên",best:"Điểm cao nhất",average:"Điểm trung bình",subjectFallback:"Môn học khác"},
 "zh-CN":{sessions:"次学习",best:"最高分",average:"平均分",subjectFallback:"其他科目"},
 "zh-TW":{sessions:"次學習",best:"最高分",average:"平均分",subjectFallback:"其他科目"},
 ko:{sessions:"회",best:"최고 점수",average:"평균 점수",subjectFallback:"기타 과목"},
 es:{sessions:"sesiones",best:"Mejor puntuación",average:"Promedio",subjectFallback:"Otras materias"},
 it:{sessions:"sessioni",best:"Punteggio migliore",average:"Media",subjectFallback:"Altre materie"},
 ne:{sessions:"सत्र",best:"उच्चतम अङ्क",average:"औसत अङ्क",subjectFallback:"अन्य विषय"},
 my:{sessions:"ကြိမ်",best:"အမြင့်ဆုံးရမှတ်",average:"ပျမ်းမျှရမှတ်",subjectFallback:"အခြားဘာသာရပ်"},
 fr:{sessions:"sessions",best:"Meilleur score",average:"Moyenne",subjectFallback:"Autres matières"},en:{sessions:"sessions",best:"Best score",average:"Average",subjectFallback:"Other subjects"},be:{sessions:"сесій",best:"Найлепшы вынік",average:"Сярэдні вынік",subjectFallback:"Іншыя прадметы"}
};
Object.keys(SAVE_UI).forEach(lang=>{
  SAVE_UI[lang].viewDetails=SAVE_DETAILS_LABELS[lang]||SAVE_DETAILS_LABELS.fr;
  SAVE_UI[lang].group=SAVE_GROUP_LABELS[lang]||SAVE_GROUP_LABELS.fr;
});
function saveText(){return savesUseJapanese?SAVE_UI.ja:(SAVE_UI[state.lang]||SAVE_UI.ja);}


const FEEDBACK_I18N={"fr":{"link":"Avis","eyebrow":"VOTRE AVIS","title":"Avis et suggestions","intro":"Une erreur dans une question ? Une idée pour améliorer le site ? Vous pouvez me le signaler ici.","privacy":"Le site utilise Google Analytics pour mesurer les visites et la langue choisie. Google peut utiliser des identifiants de navigateur pour établir les statistiques de fréquentation.","back":"Retour au site"},"en":{"link":"Feedback","eyebrow":"YOUR FEEDBACK","title":"Feedback and suggestions","intro":"Found an error in a question or have an idea to improve the site? Let me know here.","privacy":"This site uses Google Analytics to measure visits and selected languages. Google may use browser identifiers to compile visitor statistics.","back":"Back to the site"},"vi":{"link":"Góp ý","eyebrow":"Ý KIẾN CỦA BẠN","title":"Góp ý và đề xuất","intro":"Bạn phát hiện lỗi trong câu hỏi hoặc có ý tưởng cải thiện trang web? Hãy gửi cho tôi tại đây.","privacy":"Trang web sử dụng Google Analytics để thống kê lượt truy cập và ngôn ngữ được chọn. Google có thể sử dụng mã định danh trình duyệt để lập thống kê.","back":"Quay lại trang web"},"zh-CN":{"link":"反馈","eyebrow":"您的反馈","title":"意见与建议","intro":"发现题目有错误，或有改进网站的想法？欢迎在这里告诉我。","privacy":"本网站使用 Google Analytics 统计访问量和所选语言。Google 可能会使用浏览器标识符来生成访问统计。","back":"返回网站"},"zh-TW":{"link":"意見回饋","eyebrow":"您的意見","title":"意見與建議","intro":"發現題目有錯誤，或有改善網站的想法嗎？歡迎在這裡告訴我。","privacy":"本網站使用 Google Analytics 統計造訪次數及所選語言。Google 可能會使用瀏覽器識別碼來產生造訪統計。","back":"返回網站"},"ko":{"link":"의견","eyebrow":"여러분의 의견","title":"의견 및 제안","intro":"문제에 오류가 있거나 사이트를 개선할 아이디어가 있나요? 여기에서 알려 주세요.","privacy":"이 사이트는 방문 횟수와 선택한 언어를 측정하기 위해 Google Analytics를 사용합니다. Google은 방문 통계를 위해 브라우저 식별자를 사용할 수 있습니다.","back":"사이트로 돌아가기"},"es":{"link":"Opiniones","eyebrow":"TU OPINIÓN","title":"Opiniones y sugerencias","intro":"¿Has encontrado un error en una pregunta o tienes una idea para mejorar la web? Cuéntamelo aquí.","privacy":"Este sitio utiliza Google Analytics para medir las visitas y los idiomas seleccionados. Google puede utilizar identificadores del navegador para elaborar estadísticas de visitas.","back":"Volver al sitio"},"it":{"link":"Feedback","eyebrow":"LA TUA OPINIONE","title":"Opinioni e suggerimenti","intro":"Hai trovato un errore in una domanda o hai un'idea per migliorare il sito? Segnalamelo qui.","privacy":"Questo sito utilizza Google Analytics per misurare le visite e le lingue selezionate. Google può utilizzare identificatori del browser per elaborare statistiche sulle visite.","back":"Torna al sito"},"ne":{"link":"सुझाव","eyebrow":"तपाईंको प्रतिक्रिया","title":"प्रतिक्रिया र सुझाव","intro":"प्रश्नमा त्रुटि भेट्नुभयो वा वेबसाइट सुधार गर्ने कुनै विचार छ? यहाँ जानकारी दिनुहोस्।","privacy":"यो वेबसाइटले भ्रमण र चयन गरिएको भाषा मापन गर्न Google Analytics प्रयोग गर्छ। Google ले भ्रमणसम्बन्धी तथ्याङ्क बनाउन ब्राउजर पहिचानकर्ता प्रयोग गर्न सक्छ।","back":"वेबसाइटमा फर्कनुहोस्"},"my":{"link":"အကြံပြုချက်","eyebrow":"သင့်အမြင်","title":"အကြံပြုချက်များ","intro":"မေးခွန်းတစ်ခုမှာ အမှားတွေ့ပါသလား၊ ဝဘ်ဆိုက်ကို ပိုကောင်းအောင်လုပ်ဖို့ အကြံရှိပါသလား။ ဒီမှာ ပြောပြနိုင်ပါတယ်။","privacy":"ဤဝဘ်ဆိုက်သည် လာရောက်ကြည့်ရှုမှုနှင့် ရွေးချယ်ထားသော ဘာသာစကားကို တိုင်းတာရန် Google Analytics ကို အသုံးပြုသည်။ Google သည် စာရင်းအင်းပြုလုပ်ရန် ဘရောက်ဇာအမှတ်အသားများကို အသုံးပြုနိုင်သည်။","back":"ဝဘ်ဆိုက်သို့ ပြန်သွားရန်"},"be":{"link":"Водгук","eyebrow":"ВАШ ВОДГУК","title":"Водгукі і прапановы","intro":"Знайшлі памылку ў пытанні або маеце ідэю, як палепшыць сайт? Напішыце тут.","privacy":"Сайт выкарыстоўвае Google Analytics для падліку наведванняў і выбраных моў. Google можа выкарыстоўваць ідэнтыфікатары браўзера для стварэння статыстыкі наведванняў.","back":"Вярнуцца на сайт"}};
function trackAnalytics(eventName,parameters){if(typeof window.gtag==="function")window.gtag("event",eventName,parameters||{});}
function t(key){const value=(UI[state.lang]&&UI[state.lang][key])||UI.fr[key]||UI.en[key];if(value)return value;console.warn("Missing interface translation",state.lang,key);return "";}
function pt(key){return typeof window.pageText==="function"?window.pageText(key):t(key);}
function escapeHtml(value){
  return String(value==null?"":value).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
}
function rubyHtml(value){return escapeHtml(value);}
function shuffle(items){const copy=items.slice();for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]];}return copy;}
function getGrammar(id){return DATA.grammar.find(g=>g.id===id);}
function localizedGloss(id){
  const values=GLOSS[id];
  return values?values[LANGS.indexOf(state.lang)]||"": "";
}
function renderPauseSummary(){
  const answered=Object.keys(state.answers||{}).length;
  const fifties=Number.isFinite(state.fifties)?state.fifties:Object.keys(state.usedFifty||{}).filter(key=>state.usedFifty[key]).length;
  const answeredEl=$("pause-answered"),fiftyEl=$("pause-fifties");
  if(answeredEl)answeredEl.textContent=answered+"/100";
  if(fiftyEl)fiftyEl.textContent=String(fifties);
}

const EXPERIENCE_MODE_KEY="n2-experience-mode-v1";
// La version personnalisée est désormais l'unique expérience du site.
function getExperienceMode(){return "personalized";}
function setExperienceMode(){
  try{localStorage.setItem(EXPERIENCE_MODE_KEY,"personalized");}catch(error){}
  return "personalized";
}
function currentHomeScreen(){return "dashboard";}
function openSettings(){screen("settings");}


const PLAYER_KEY="n2-player-profile-v1";
const PLAYER_DEFAULT={name:"Player",avatarId:4,xp:0,xpByDay:{},completed:[],earned:[],title:"Débutant",setupComplete:false};
function loadPlayer(){try{return {...PLAYER_DEFAULT,...JSON.parse(localStorage.getItem(PLAYER_KEY)||"{}")};}catch(error){return {...PLAYER_DEFAULT};}}
let player=loadPlayer(),activeMode="classic",modeTimer=null;
function savePlayer(){try{localStorage.setItem(PLAYER_KEY,JSON.stringify(player));}catch(error){}}
function playerLevel(){let level=1,xp=Math.max(0,Number(player.xp)||0),needed=50;while(xp>=needed){xp-=needed;level++;needed=50+(level-1)*25;}return {level,within:xp,needed};}
function avatarMarkup(size="large"){
 const id=Number.isInteger(Number(player.avatarId))?Number(player.avatarId):4;
 const item=(window.AVATAR_CATALOG||[]).find(entry=>entry.id===id);
 const emoji=item?item.emoji:"🐼";
 const label=item?item.name:"Panda";
 return '<div class="avatar-3d avatar-3d-'+id+' '+size+'" role="img" aria-label="'+label+'"><span>'+emoji+'</span></div>';
}
function updateAvatar(){["profile-avatar","dashboard-avatar"].forEach(id=>{const el=$(id);if(el)el.innerHTML=avatarMarkup();});}
function addExperience(amount){
 const today=localDateKey(new Date());
 player.xpByDay=player.xpByDay||{};
 const used=Number(player.xpByDay[today]||0);
 const awarded=Math.max(0,Math.min(Math.floor(amount),250-used));
 if(awarded>0){player.xp=(player.xp||0)+awarded;player.xpByDay[today]=used+awarded;}
 return awarded;
}
function allSessions(){return loadSessions();}
function completedSessions(){return allSessions().filter(s=>s.completed&&s.result&&s.experienceMode!=="classic");}
function smartUnlocked(){const sessions=completedSessions();return sessions.length>=3&&sessions.reduce((n,s)=>n+Object.keys(s.answers||{}).length,0)>=30;}
function getWeakGrammar(){const counts={};completedSessions().forEach(s=>(s.result?.errors||[]).forEach(e=>counts[e.id]=(counts[e.id]||0)+e.count));return Object.entries(counts).sort((a,b)=>b[1]-a[1]).slice(0,5).map(x=>x[0]);}
function localDateKey(date){return date.getFullYear()+"-"+String(date.getMonth()+1).padStart(2,"0")+"-"+String(date.getDate()).padStart(2,"0");}
function renderDashboard(){
 const today=localDateKey(new Date()),sessions=allSessions().filter(s=>s.experienceMode!=="classic"&&s.createdAt&&localDateKey(new Date(s.createdAt))===today);
 const answered=sessions.reduce((n,s)=>n+Object.keys(s.answers||{}).length,0),goal=Math.min(10,answered);
 // Récompense le défi des 10 réponses une seule fois par jour, dans la limite quotidienne.
 if(goal>=10&&player.dailyMissionRewardDate!==today){player.dailyMissionRewardAmount=addExperience(20);player.dailyMissionRewardDate=today;savePlayer();}
 
 const level=playerLevel();$("dashboard-greeting").textContent=player.name||"Player";$("dashboard-level").textContent="Niveau "+level.level;$("dashboard-xp").textContent=player.xp+" XP";const xpFill=$("dashboard-xp-fill");if(xpFill)xpFill.style.width=(level.within/level.needed*100)+"%";updateAvatar();
 $("daily-mission-count").textContent=goal+"/10";$("daily-mission-fill").style.width=(goal*10)+"%";$("daily-mission-status").textContent=goal>=10?(player.dailyMissionRewardAmount>0?"Défi terminé · +"+player.dailyMissionRewardAmount+" XP gagnés":"Défi terminé · limite quotidienne d’XP atteinte"):"Encore "+(10-goal)+" réponse(s) pour terminer ton défi.";
}
function renderTraining(){const lock=$("smart-lock"),desc=$("smart-mode-description");if(lock)lock.textContent=smartUnlocked()?"›":"🔒";if(desc)desc.textContent=smartUnlocked()?"Tes notions les moins maîtrisées, sélectionnées à partir de tes sessions.":"Débloqué après 3 sessions terminées et 30 réponses.";}
function sessionSnapshot(session){
 const previous=state;
 try{state={...session};return calculateResults();}
 finally{state=previous;}
}
function renderProgress(){
 const rows=allSessions().map(session=>({session,result:sessionSnapshot(session)})).filter(row=>row.result.answered>0);
 const total=rows.reduce((n,row)=>n+row.result.answered,0),correct=rows.reduce((n,row)=>n+row.result.score,0);
 const accuracy=total?Math.round(correct/total*100):0,completed=rows.filter(row=>row.session.completed).length,active=rows.length-completed;
 $("progress-overview").innerHTML='<div class="progress-kpis"><article><span>'+pt("kpiAccuracy")+'</span><strong>'+accuracy+'%</strong><small>'+correct+' '+pt("kpiCorrect")+' '+total+'</small></article><article><span>'+pt("kpiCompleted")+'</span><strong>'+completed+'</strong><small>'+rows.length+' '+pt("progressStartedSuffix")+'</small></article><article><span>'+pt("kpiActive")+'</span><strong>'+active+'</strong><small>'+pt("kpiActiveSub")+'</small></article><article><span>'+pt("kpiXp")+'</span><strong>'+Number(player.xp||0)+'</strong><small>'+pt("kpiXpSub")+'</small></article></div>';
 const subjects={};
 rows.forEach(({session,result})=>{const id=session.subjectId||"grammar-n2";if(!subjects[id])subjects[id]={name:session.subjectLabel||(id==="grammar-n2"?t("subjectName"):id),answers:0,correct:0,sessions:0,completed:0,best:0};const item=subjects[id];item.answers+=result.answered;item.correct+=result.score;item.sessions++;if(session.completed)item.completed++;item.best=Math.max(item.best,result.accuracy||0);});
 const subjectRows=Object.values(subjects);
 $("subject-stat-list").innerHTML=subjectRows.length?subjectRows.map(item=>{const pct=item.answers?Math.round(item.correct/item.answers*100):0;return '<article class="subject-stat-card"><div class="subject-stat-top"><div><h3>'+escapeHtml(item.name)+'</h3><small>'+item.sessions+' '+pt("progressSessionUnit")+' · '+item.completed+' '+pt("progressCompletedUnit")+'</small></div><strong>'+pct+'%</strong></div><div class="subject-stat-track"><i style="width:'+pct+'%"></i></div><div class="subject-stat-foot"><span>'+item.correct+' / '+item.answers+' '+pt("progressAnswers")+'</span><span>'+pt("progressBest")+' : '+item.best+'%</span></div></article>';}).join(""):'<p class="muted">'+pt("progressNoData")+'</p>';
 const modes=[["classic",pt("modeClassicTitle")],["boss",pt("modeBossTitle")],["survival",pt("modeSurvivalTitle")],["smart",pt("modeSmartTitle")],["timed",pt("modeTimedTitle")]];
 $("mode-stat-list").innerHTML=modes.map(([id,label])=>{const list=rows.filter(row=>row.session.mode===id),a=list.reduce((n,row)=>n+row.result.answered,0),c=list.reduce((n,row)=>n+row.result.score,0),p=a?Math.round(c/a*100):0;return '<article class="mode-stat-row"><span>'+label+'</span><strong>'+p+'%</strong><small>'+list.length+' '+pt("progressSessionUnit")+' · '+c+'/'+a+'</small></article>';}).join("");
 const chapters={};rows.filter(row=>(row.session.subjectId||"grammar-n2")==="grammar-n2").forEach(({result})=>result.chapters.forEach(ch=>{if(!chapters[ch.ch])chapters[ch.ch]={a:0,c:0};chapters[ch.ch].a+=ch.answered;chapters[ch.ch].c+=ch.correct;}));
 const chapterRows=Object.entries(chapters).filter(([,v])=>v.a>0).sort((a,b)=>Number(a[0])-Number(b[0]));
 $("chapter-stat-list").innerHTML=chapterRows.length?chapterRows.map(([ch,v])=>{const p=Math.round(v.c/v.a*100);return '<article class="chapter-stat"><div><strong>'+t("chapterLabel").replace("{n}",String(ch))+'</strong><b>'+p+'%</b></div><i><em style="width:'+p+'%"></em></i><small>'+v.c+' / '+v.a+' '+pt("progressAnswers")+'</small></article>';}).join(""):'<p class="muted">'+pt("progressChapterEmpty")+'</p>';
}
function achievementList(){
 const done=completedSessions(),total=done.reduce((n,s)=>n+Object.keys(s.answers||{}).length,0),correct=done.reduce((n,s)=>n+(s.result?.score||0),0),perfect=done.some(s=>s.result?.score===Object.keys(s.answers||{}).length&&Object.keys(s.answers||{}).length>=10),chapters=new Set(done.flatMap(s=>(s.result?.chapters||[]).filter(c=>c.answered>0).map(c=>c.ch))),modes=new Set(done.map(s=>s.mode));
 const daySet=new Set(done.map(s=>{const d=new Date(s.createdAt||s.updatedAt||Date.now());return localDateKey(d);}));
 const streak=(()=>{let n=0,d=new Date();while(daySet.has(localDateKey(d))){n++;d.setDate(d.getDate()-1);}return n;})();
 return [
 {id:"first",name:"Premier pas",desc:"Terminer une première session",ok:done.length>=1,icon:"✦"},
 {id:"hundred",name:"Centenaire",desc:"Répondre à 100 questions",ok:total>=100,icon:"百"},
 {id:"perfect",name:"Sans faute",desc:"Réussir une session parfaite (10 questions ou plus)",ok:perfect,icon:"★"},
 {id:"explorer",name:"Explorateur",desc:"Travailler les 8 chapitres",ok:chapters.size===8,icon:"文"},
 {id:"regular",name:"Régulier",desc:"Terminer 5 sessions",ok:done.length>=5,icon:"日"},
 {id:"veteran",name:"Vétéran",desc:"Répondre à 500 questions",ok:total>=500,icon:"盾"},
  {id:"level2",name:"Niveau 2",desc:"Atteindre le niveau 2",ok:playerLevel().level>=2,icon:"⬆"},
  {id:"level3",name:"Niveau 3",desc:"Atteindre le niveau 3",ok:playerLevel().level>=3,icon:"🌱"},
  {id:"level7",name:"Niveau 7",desc:"Atteindre le niveau 7",ok:playerLevel().level>=7,icon:"⭐"},
 {id:"accurate",name:"Précision",desc:"Cumuler 100 bonnes réponses",ok:correct>=100,icon:"◎"},
 {id:"arcade",name:"Joueur complet",desc:"Essayer les quatre mini-jeux",ok:["boss","survival","smart","timed"].every(mode=>modes.has(mode)),icon:"♛"},
 {id:"streak3",name:"Série de 3 jours",desc:"Étudier trois jours de suite",ok:streak>=3,icon:"🔥"},
 {id:"streak7",name:"Série de 7 jours",desc:"Étudier sept jours de suite",ok:streak>=7,icon:"🏆"}
 ];
}
function renderProfile(){if(typeof window.renderProfileV2==="function")window.renderProfileV2();}
function grantSessionRewards(){
 const s=state;if(!s.completed||!s.sessionId||s.experienceMode==="classic")return;
 const done=player.completed||[];if(done.includes(s.sessionId))return;
 const answered=Object.keys(s.answers||{}).length,correct=s.result?.score||0,mode=s.mode||"classic";
 const modeBonus={boss:15,smart:15,timed:correct>=Math.ceil(answered*.7)?15:0,survival:Math.min(20,Math.floor(correct/5)*2)}[mode]||0;
 const completionBonus=answered>=10?5:0,perfectBonus=answered>=10&&correct===answered?10:0;
 // Clear parfait de Survival : les 100 questions dans l'ordre de la session, toutes justes.
 // Ce bonus exceptionnel de +100 XP est garanti et ne consomme pas le plafond quotidien standard.
 const survivalClearBonus=mode==="survival"&&s.order?.length===100&&answered===100&&correct===100?100:0;
 if(mode==="classic")return; // XP is earned through the mini-games only.
 const earned=addExperience(correct*8+modeBonus+completionBonus+perfectBonus);
 if(survivalClearBonus>0)player.xp=(Number(player.xp)||0)+survivalClearBonus;
 player.lastSessionXP=earned+survivalClearBonus;player.lastSessionBonus=survivalClearBonus;player.completed=[...done,s.sessionId];savePlayer();
}
function startTimeAttackClock(){if(modeTimer)clearInterval(modeTimer);if(!state.timeDeadline&&state.timeRemainingMs)state.timeDeadline=Date.now()+state.timeRemainingMs;modeTimer=setInterval(()=>{const remaining=Math.max(0,(state.timeDeadline||Date.now())-Date.now());const el=$("question-count");if(el)el.textContent="TIME ATTACK · "+Math.floor(remaining/60000)+":"+String(Math.ceil((remaining%60000)/1000)).padStart(2,"0");if(remaining<=0){clearInterval(modeTimer);modeTimer=null;finish();}},250);}
function startSelectedMode(mode){
 window.ACTIVE_QUIZ_DATA=window.GRAMMAR_QUIZ_DATA;
 activeMode=mode||"classic";if(activeMode==="smart"&&!smartUnlocked()){alert("Smart Review se débloque après 3 sessions terminées et 30 réponses.");return;}
 if(activeMode==="smart"){const weak=getWeakGrammar();const subset=DATA.questions.map((q,i)=>weak.includes(q.grammar)?i:-1).filter(i=>i>=0);if(!subset.length){alert("Tes sessions ne révèlent pas encore de faiblesse suffisamment nette.");return;}startSession("smart",subset);return;}
 if(activeMode==="boss")startSession("boss",shuffle(DATA.questions.map((_,i)=>i)).slice(0,20));
 else if(activeMode==="timed")startSession("timed",shuffle(DATA.questions.map((_,i)=>i)).slice(0,10));
 else startSession(activeMode,shuffle(DATA.questions.map((_,i)=>i)));
}

function screen(name){
  if(name==="home")name=currentHomeScreen();
  if(getExperienceMode()==="personalized"&&!localStorage.getItem(LANGUAGE_PREF_KEY)&&!["onboarding-language","settings"].includes(name))name="onboarding-language";
  if(getExperienceMode()==="personalized"&&localStorage.getItem(LANGUAGE_PREF_KEY)&&!player.setupComplete&&!["profile","settings","onboarding-language","onboarding-intro","onboarding-avatar"].includes(name))name="onboarding-intro";
  document.querySelectorAll(".screen").forEach(el=>el.classList.remove("active"));
  $("screen-"+name).classList.add("active");
  window.scrollTo({top:0,behavior:"smooth"});
  document.body.classList.toggle("show-mascot-prank",name!=="home");
  document.body.classList.toggle("personalized-mode",getExperienceMode()==="personalized");
  if(name==="home"){}
  if(name==="pause"){renderPauseSummary();if(modeTimer){clearInterval(modeTimer);modeTimer=null;}if(state.mode==="timed"&&state.timeDeadline)state.timeRemainingMs=Math.max(0,state.timeDeadline-Date.now());}
  if(name==="quiz"&&state.mode==="timed")startTimeAttackClock();
  if(name==="dashboard")renderDashboard();
  if(name==="training")renderTraining();
  if(name==="progress")renderProgress();
  if(name==="sessions")renderSaves();
  if(name==="profile")renderProfile();
  if(typeof applyOnboardingTranslations==="function")applyOnboardingTranslations();
  document.querySelectorAll("#mobile-nav button").forEach(button=>button.classList.toggle("active",button.dataset.screen===name));
  const nav=$("mobile-nav");if(nav)nav.classList.toggle("visible",getExperienceMode()==="personalized"&&["dashboard","training","sessions","progress","profile","countdown"].includes(name));
}
function translateUi(){
  document.querySelectorAll("[data-feedback-i18n]").forEach(el=>{const key=el.dataset.feedbackI18n;const dict=FEEDBACK_I18N[state.lang]||FEEDBACK_I18N.fr;if(dict&&dict[key])el.textContent=dict[key];});
  document.documentElement.lang=state.lang==="zh-CN"?"zh-CN":state.lang==="zh-TW"?"zh-TW":state.lang==="es"?"es-CL":state.lang;
  if(UI[state.lang]&&UI[state.lang].pageTitle)document.title=t("pageTitle");
  document.querySelectorAll("[data-i18n]").forEach(el=>{if(el.closest(".brand,.hero-copy,.language-panel"))return;const key=el.dataset.i18n;if(t(key))el.textContent=t(key);});
  const names=LANGUAGE_NAMES_NATIVE;
  if(names)Array.from($("language-select").options).forEach(option=>{option.textContent=names[option.value]||option.textContent;});
  const languageSelect=$("language-select");if(languageSelect)languageSelect.setAttribute("aria-label",t("languageLabel"));
  const homeButton=$("global-home-btn");if(homeButton)homeButton.setAttribute("aria-label",t("home"));
  const brandLink=document.querySelector(".brand");if(brandLink)brandLink.setAttribute("aria-label",t("home"));
  const homePanda=$("home-panda-image"),quizPanda=$("panda-image"),pausePanda=$("pause-panda-image");
  if(homePanda)homePanda.alt=t("homePandaAlt");
  if(quizPanda)quizPanda.alt=t("pandaAlt");
  if(pausePanda)pausePanda.alt=t("pandaAlt");
}
function dateLabel(value){
  const labels=saveText();
  if(!value)return labels.legacyDate;
  const date=new Date(value);
  if(Number.isNaN(date.getTime()))return labels.unknownDate;
  return date.toLocaleString(labels.locale,{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"});
}
function loadSessions(){
  try{const value=JSON.parse(localStorage.getItem(SESSIONS_KEY)||"[]");return Array.isArray(value)?value:[];}catch(error){return [];}
}
function saveSession(){
  if(!state.sessionId)return;
  state.updatedAt=new Date().toISOString();
  try{
    const sessions=loadSessions();
    const index=sessions.findIndex(item=>item.sessionId===state.sessionId);
    const copy=JSON.parse(JSON.stringify(state));
    if(index>=0)sessions[index]=copy;else sessions.unshift(copy);
    sessions.sort((a,b)=>new Date(b.createdAt||0)-new Date(a.createdAt||0));
    localStorage.setItem(SESSIONS_KEY,JSON.stringify(sessions.slice(0,40)));
    renderSaves();
  }catch(error){console.warn("Could not save the session",error);}
}

function migrateLegacySave(){
  const raw=localStorage.getItem(STORE_KEY);
  if(!raw||loadSessions().length)return;
  try{
    const legacy=JSON.parse(raw);
    if(legacy&&Array.isArray(legacy.order)&&legacy.order.length===100){
      legacy.sessionId="legacy-"+Date.now();legacy.subjectId=legacy.subjectId||"grammar-n2";legacy.subjectLabel=legacy.subjectLabel||"文法 N2";
      legacy.createdAt=null;
      legacy.updatedAt=new Date().toISOString();
      legacy.completed=false;
      const sessions=loadSessions();sessions.unshift(legacy);
      localStorage.setItem(SESSIONS_KEY,JSON.stringify(sessions));
      localStorage.removeItem(STORE_KEY);
    }
  }catch(error){console.warn("Could not migrate an old save",error);}
}

function renderSaves(){
  const host=$("sessions-list")||$("save-list");if(!host)return;
  const labels=saveText(),groupLabels=labels.group||SAVE_GROUP_LABELS.fr;
  const eyebrow=$("save-section-eyebrow"),heading=$("save-section-title"),description=$("save-section-intro");
  if(eyebrow)eyebrow.textContent=labels.eyebrow||SAVE_UI.ja.eyebrow;
  if(heading)heading.textContent=labels.title;
  if(description)description.textContent=labels.description;
  const sessions=loadSessions();
  if(!sessions.length){host.innerHTML='<p class="no-saves">'+escapeHtml(labels.empty)+'</p>';return;}
  const groups=new Map();
  sessions.forEach(session=>{const key=session.subjectId||"grammar-n2";if(!groups.has(key))groups.set(key,[]);groups.get(key).push(session);});
  const chapterName=number=>labels.chapterPrefix+number+labels.chapterSuffix;
  host.innerHTML=[...groups.entries()].map(([subjectId,items])=>{
    const completedItems=items.filter(session=>session.completed&&session.result&&Number.isFinite(Number(session.result.score)));
    const scores=completedItems.map(session=>Number(session.result.score));
    const best=scores.length?Math.max(...scores):null;
    const average=scores.length?Math.round(scores.reduce((sum,value)=>sum+value,0)/scores.length):null;
    const subjectName=subjectId==="grammar-n2"?t("subjectName"):(items.find(session=>session.subjectLabel)?.subjectLabel||groupLabels.subjectFallback+" · "+subjectId);
    const cards=items.map(session=>{
      const answered=Object.keys(session.answers||{}).length,completed=!!session.completed,result=sessionSnapshot(session);
      const progress=Math.round(answered/Math.max(1,(session.order||[]).length||100)*100);
      const fifties=Number.isFinite(session.fifties)?session.fifties:Object.keys(session.usedFifty||{}).filter(key=>session.usedFifty[key]).length;
      const graph=result&&Array.isArray(result.chapters)?'<div class="save-mini-chart">'+result.chapters.map(row=>{
        const pct=row.answered?row.correct/row.answered*100:0;
        return '<div class="mini-chart-row"><span>'+escapeHtml(chapterName(row.ch))+'</span><i><b style="width:'+pct+'%"></b></i><small>'+row.correct+'/'+row.answered+'</small></div>';
      }).join("")+'</div>':"";
      const errors=result.missed.length?'<section class="save-error-details"><h4>'+pt("sessionsErrorTitle")+' · '+result.missed.length+'</h4>'+result.missed.map(item=>{const grammar=getGrammar(item.grammar)||{};const wrong=item.skipped?pt("sessionsNotAnswered"):(item.wrong==null?pt("sessionsUnavailable"):item.wrong);const correct=item.correct==null?pt("sessionsUnavailable"):item.correct;return '<article class="save-error-item"><div class="save-error-heading"><strong>'+pt("sessionsQuestion")+' '+item.position+'</strong><span>'+escapeHtml(grammar.name||item.grammar)+'</span></div><p class="save-error-prompt">'+rubyHtml(item.sentence||item.prompt)+'</p><p><b>'+pt("sessionsYourAnswer")+'</b> '+escapeHtml(wrong)+'</p><p><b>'+pt("sessionsCorrectAnswer")+'</b> '+escapeHtml(correct)+'</p><p class="save-error-why">'+escapeHtml(item.why||"")+'</p><small>'+escapeHtml(item.translation||"")+'</small></article>';}).join("")+'</section>':'<p class="save-review-note">'+pt("sessionsNoErrors")+'</p>';
      const summary=completed?labels.completed+" · "+result.score+"/"+result.answered+" ("+result.accuracy+"%)":labels.inProgress+" · "+answered+"/"+((session.order||[]).length||100)+" "+pt("sessionsQuestions")+" · "+pt("sessionsProvisional")+" "+result.score+"/"+result.answered;
      const details=completed
        ?'<div class="save-completed-score'+(result&&Number(result.score)===100?' perfect-score':'')+'"><span>'+escapeHtml(labels.score)+'</span><strong>'+result.score+'<small>/'+result.answered+'</small></strong><em>50/50 · '+fifties+'</em></div>'+graph+errors
        :'<div class="save-progress"><div><span>'+escapeHtml(labels.answerCount)+'</span><b>'+answered+'/'+((session.order||[]).length||100)+'</b></div><i><b style="width:'+progress+'%"></b></i><small>'+progress+'% · 50/50 · '+fifties+' · '+result.accuracy+'% '+pt("sessionsAccuracyProvisional")+'</small></div>'+errors;
      const view='<button data-action="view-details" data-id="'+escapeHtml(session.sessionId)+'">'+escapeHtml(labels.viewDetails||labels.viewResults)+'</button>';
      const resume=completed?"":'<button data-action="resume" data-id="'+escapeHtml(session.sessionId)+'">'+escapeHtml(labels.resume)+'</button>';
      const scoreBadge='<span class="save-summary-score">'+result.score+'/'+result.answered+' · '+result.accuracy+'%</span>';
      return '<details class="saved-session" data-save="'+escapeHtml(session.sessionId)+'"><summary><div class="save-summary-main"><strong>'+escapeHtml(dateLabel(session.createdAt))+'</strong><small>'+escapeHtml(summary)+'</small></div>'+scoreBadge+'<span class="save-summary-arrow">＋</span></summary><div class="save-session-body">'+details+'<div class="save-actions">'+view+resume+'<button class="delete-save" data-action="delete" data-id="'+escapeHtml(session.sessionId)+'">'+escapeHtml(labels.delete)+'</button></div></div></details>';
    }).join("");
    const stats='<div class="save-subject-stats"><span>'+items.length+' '+escapeHtml(groupLabels.sessions)+'</span>'+
      (best===null?'':'<span>'+escapeHtml(groupLabels.best)+' <strong>'+best+'/100</strong></span>')+
      (average===null?'':'<span>'+escapeHtml(groupLabels.average)+' <strong>'+average+'/100</strong></span>')+'</div>';
    return '<details class="save-subject-group"><summary class="save-subject-heading"><h3>'+escapeHtml(subjectName)+'</h3>'+stats+'<span class="save-subject-toggle" aria-hidden="true">⌄</span></summary><div class="save-subject-sessions">'+cards+'</div></details>';
  }).join("");
}
function renderReview(){
  const chapters=Array.from({length:8},(_,i)=>i+1);
  $("review-list").innerHTML=chapters.map(ch=>{
    const entries=DATA.grammar.filter(g=>g.ch===ch);
    const cards=entries.map(g=>{
      const gloss=localizedGloss(g.id);
      const extra=state.lang==="fr"&&g.dist?'<p class="grammar-distinction"><b>Nuance :</b> '+escapeHtml(g.dist)+'</p>':"";
      const translation=(EXAMPLES[g.id]||[])[LANGS.indexOf(state.lang)]||"";
      return '<article class="grammar-card"><h3>'+rubyHtml(g.name)+'</h3><div class="grammar-form">'+rubyHtml(g.form)+'</div><p class="grammar-meaning">'+escapeHtml(gloss)+'</p>'+extra+'<div class="grammar-example"><p>'+rubyHtml(g.example)+'</p>'+(translation?'<small>'+escapeHtml(translation)+'</small>':"")+'</div></article>';
    }).join("");
    const chapterTitle=t("chapterLabel").replace("{n}",String(ch));
    const itemCount=t("grammarItems").replace("{n}",String(entries.length));
    return '<details class="chapter-accordion" '+(ch===1?"open":"")+'><summary><span>'+escapeHtml(chapterTitle)+'</span><small>'+escapeHtml(itemCount)+'</small></summary><div class="grammar-grid">'+cards+'</div></details>';
  }).join("");
}
function startSession(mode="classic",customOrder=null){
  const bank=window.ACTIVE_QUIZ_DATA||DATA;
  if(bank===DATA&&bank.questions.length!==100){alert(t("questionBankError"));return;}
  if(bank!==DATA&&!bank.questions.length){alert("Aucune question de vocabulaire disponible.");return;}
  const isVocabulary=bank===window.VOCABULARY_QUIZ_DATA;
  const previousVocabularyCategory=state.vocabularyCategory||window.ACTIVE_VOCABULARY_CATEGORY||"all";
  const vocabularyWeeks=({w1:[1],w2:[2],w3:[3],w12:[1,2],w23:[2,3],all:[1,2,3]})[previousVocabularyCategory]||[1,2,3];
  const vocabularyPool=isVocabulary?bank.questions.map((item,index)=>index).filter(index=>vocabularyWeeks.includes(bank.questions[index].week)):[];
  const lang=state.lang;
  state={lang:lang,experienceMode:getExperienceMode(),subjectId:isVocabulary?"vocabulary":"grammar-n2",subjectLabel:isVocabulary?(window.ACTIVE_VOCABULARY_LABEL||((window.VOCABULARY_UI_LABELS&&window.VOCABULARY_UI_LABELS[lang]&&window.VOCABULARY_UI_LABELS[lang].subject)||"語彙")):"文法 N2",order:customOrder||(isVocabulary?shuffle(vocabularyPool).slice(0,50):shuffle(bank.questions.map((item,index)=>index))),vocabularyCategory:isVocabulary?(window.ACTIVE_VOCABULARY_CATEGORY||"all"):null,mode:mode,modeLabel:({classic:"Révision classique",boss:"Boss mode",survival:"Survival",smart:"Smart Review",timed:"Time Attack"}[mode]||"Révision classique"),index:0,answers:{},fifties:0,usedFifty:{},pandaBags:{},paused:false,completed:false,sessionId:"session-"+Date.now()+"-"+Math.random().toString(36).slice(2,7),createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()};
  if(mode==="timed"){state.timeRemainingMs=300000;state.timeDeadline=Date.now()+state.timeRemainingMs;}
  saveSession();renderQuestion();screen("quiz");setMascot("neutral");
}
function current(){return (window.ACTIVE_QUIZ_DATA||DATA).questions[state.order[state.index]];}
function matchGrammars(source){
  const normalized=String(source||"").replace(/[～〜]/g,"").replace(/[（）()]/g,"");
  return DATA.grammar.filter(grammar=>{
    
    const variants=grammar.name.replace(/[～〜]/g,"").split(/[・／]/).map(variant=>variant.replace(/[（）()]/g,""));
    return variants.some(variant=>variant.length>=2&&normalized.includes(variant));
  });
}
function renderQuick(question){
  if(state.subjectId==="vocabulary"){$("quick-reference-panel").classList.add("hidden");$("side-card").classList.add("hidden");return;}
  const choices=question.choices||[];
  const completedOptions=choices.map(choice=>question.kind==="blank"
    ?question.prompt.replace(/（[　\s]*）/,choice)
    :question.prompt+choice);
  const sources=[question.prompt,...choices,...completedOptions];
  const ids=[...new Set(sources.flatMap(source=>matchGrammars(source)).map(grammar=>grammar.id))];
  $("quick-reference-panel").classList.toggle("hidden",ids.length===0);const reminder=$("quick-reference-panel").querySelector(".eyebrow");if(reminder)reminder.textContent=t("reminder");
  $("side-card").classList.toggle("hidden",ids.length===0);
  if(!ids.length){$("quick-refs").innerHTML="";$("quick-detail").innerHTML="";return;}
  $("quick-refs").innerHTML=ids.map(id=>'<button class="ref-btn" data-ref="'+id+'">'+rubyHtml(getGrammar(id).name)+'</button>').join("");
  $("quick-detail").classList.add("hidden");$("quick-detail").innerHTML="";
  document.querySelectorAll(".ref-btn").forEach(button=>button.addEventListener("click",()=>{
    const grammar=getGrammar(button.dataset.ref);
    document.querySelectorAll(".ref-btn").forEach(item=>item.classList.toggle("active",item===button));
    $("quick-detail").innerHTML='<strong>'+rubyHtml(grammar.name)+'</strong><div>'+rubyHtml(grammar.form)+'</div><div>'+escapeHtml(localizedGloss(grammar.id))+'</div><div class="quick-example">'+rubyHtml(grammar.example)+'</div>';
    $("quick-detail").classList.remove("hidden");
  }));
}
function renderScoreAccess(){
  const count=Object.keys(state.answers||{}).length;
  const button=$("progress-score-btn");
  if(button)button.classList.toggle("hidden",count<10||!!state.completed);
}
function renderQuestion(){
  if(!state.order.length)return;
  const question=current(),answered=Object.prototype.hasOwnProperty.call(state.answers,state.index);
  $("question-count").textContent=state.mode==="timed"?"TIME ATTACK":t("questionCount")+" "+String(state.index+1).padStart(2,"0")+" "+t("questionOf")+ " "+state.order.length;
  $("question-kind").textContent=state.subjectId==="vocabulary"?((window.VOCABULARY_UI_LABELS&&window.VOCABULARY_UI_LABELS[state.lang]&&window.VOCABULARY_UI_LABELS[state.lang].choose)||"Choisis le mot ou l’expression"):(question.kind==="blank"?t("chooseGrammar"):t("chooseContinuation"));
  document.querySelectorAll('#screen-quiz [data-i18n="subjectName"]').forEach(el=>el.textContent=state.subjectLabel||t("subjectName"));
  const jumpInput=$("jump-input");if(jumpInput)jumpInput.max=String(state.order.length);
  $("progress-fill").style.width=((state.index+1)/state.order.length*100)+"%";
  $("question-prompt").innerHTML=rubyHtml(question.prompt);
  $("options").innerHTML=question.choices.map((choice,index)=>'<button class="option-btn" data-choice="'+index+'" '+(answered?"disabled":"")+'><span class="letter">'+ "ABCD"[index] +'</span><span>'+rubyHtml(choice)+'</span></button>').join("");
  document.querySelectorAll(".option-btn").forEach(button=>button.addEventListener("click",()=>answer(Number(button.dataset.choice))));
  $("feedback").className="feedback hidden";$("feedback").innerHTML="";
  $("next-btn").classList.toggle("hidden",!answered);
  $("fifty-btn").disabled=!!state.usedFifty[state.index]||answered;
  $("dont-know-btn").disabled=answered;
  $("jump-input").value="";const jumpAllowed=state.mode==="classic"&&state.subjectId!=="vocabulary",jumpControl=document.querySelector(".jump-control");if(jumpControl)jumpControl.classList.toggle("hidden",!jumpAllowed);$("jump-input").disabled=!jumpAllowed;$("jump-btn").disabled=!jumpAllowed;
  if(state.usedFifty[state.index])applyFifty();
  if(answered)showAnswer(state.answers[state.index],true);
  else setMascot("neutral");
  renderQuick(question);renderScoreAccess();saveSession();
}
function completedSentence(question){
  const answer=question.choices[question.answer];
  return question.kind==="blank"?question.prompt.replace(/（[　\s]*）/,answer):question.prompt+answer;
}
function answer(choice){
  if(Object.prototype.hasOwnProperty.call(state.answers,state.index))return;
  const selected=Number(choice);
  if(!Number.isInteger(selected)||selected< -1||selected>3)return;
  state.answers[state.index]=selected;saveSession();showAnswer(selected,false);
}

const PANDA_EXTRA={
  vi:["Bạn cứ dành thời gian suy nghĩ nhé.","Biểu thức nào nối hai ý này?","Ngữ cảnh thường cho ta câu trả lời.","Hãy chú ý điều gì thay đổi trong câu.","Mẫu này có sắc thái rất cụ thể.","Hãy xem từng phương án một."],
  "zh-CN":["不用着急，慢慢思考。","哪个表达连接了这两个意思？","语境往往会告诉你答案。","留意句子中发生了什么变化。","这个语法形式有很明确的语气。","我们逐个看看选项吧。"],
  "zh-TW":["不用著急，慢慢思考。","哪個表達連接了這兩個意思？","語境往往會告訴你答案。","留意句子中發生了什麼變化。","這個文法形式有很明確的語氣。","我們逐個看看選項吧。"],
  ko:["서두르지 말고 천천히 생각해요.","어떤 표현이 두 내용을 연결할까요?","문맥에 답이 있는 경우가 많아요.","문장에서 무엇이 달라지는지 살펴보세요.","이 문형에는 분명한 뉘앙스가 있어요.","선택지를 하나씩 살펴봐요."],
  es:["Tómate tu tiempo para pensar.","¿Qué expresión conecta estas dos ideas?","El contexto suele darte la respuesta.","Fíjate en lo que cambia en la frase.","Esta forma tiene un matiz muy concreto.","Vamos a revisar las opciones una por una."],
  it:["Prenditi il tempo per riflettere.","Quale espressione collega queste due idee?","Spesso il contesto suggerisce la risposta.","Nota che cosa cambia nella frase.","Questa forma ha una sfumatura precisa.","Esaminiamo le opzioni una alla volta."],
  ne:["हतार नगरी सोच्न समय लिनुहोस्।","कुन अभिव्यक्तिले यी दुई विचार जोड्छ?","सन्दर्भले प्रायः उत्तर दिन्छ।","वाक्यमा के परिवर्तन हुन्छ ध्यान दिनुहोस्।","यो रूपको विशेष अर्थछटा छ।","विकल्पहरू एक-एक गरेर हेरौँ।"],
  my:["အလျင်မလိုဘဲ စဉ်းစားဖို့ အချိန်ယူပါ။","ဘယ်အသုံးအနှုန်းက အယူအဆနှစ်ခုကို ဆက်စပ်ပေးသလဲ။","စာကြောင်းအခြေအနေက အဖြေကို မကြာခဏ ပြောပြပေးတတ်တယ်။","ဝါကျထဲမှာ ဘာတွေပြောင်းလဲသလဲ သတိထားပါ။","ဒီပုံစံမှာ သီးခြားအဓိပ္ပာယ်နုချက် ရှိတယ်။","ရွေးချယ်စရာတွေကို တစ်ခုချင်းစီ ကြည့်ရအောင်။"],
  fr:["Prends le temps de réfléchir, rien ne presse.","Quelle expression relie ces deux idées ?","Le contexte donne souvent la réponse.","Repère ce qui change dans la phrase.","Cette forme a une nuance bien précise.","On regarde les propositions une par une."]
};
Object.keys(PANDA_LINES).forEach(lang=>{
  const bank=PANDA_LINES[lang];
  bank.neutral=[...bank.neutral,...bank.thinking,...bank.focus,...PANDA_EXTRA[lang]];
});

PANDA_LINES.en={neutral:["Ready for the next challenge?","Take your time and read carefully.","Let's see how you handle this one!"],thinking:["Look at the words before the blank.","Read the whole sentence before choosing.","The context gives you a clue."],focus:["You can do it!"],happy:["Correct! Great job!","Exactly right!","You got it!"],sad:["Not quite, but keep going.","That's okay. Learn from this one.","Let's look at the correct answer."],skip:["No problem. Let's learn the answer."]};
PANDA_LINES.be={neutral:["Гатовы да наступнага задання?","Не спяшайся, уважліва прачытай.","Паглядзім, як ты справішся!"],thinking:["Звярні ўвагу на словы перад пропускам.","Прачытай увесь сказ перад выбарам.","Кантэкст падказвае адказ."],focus:["У цябе ўсё атрымаецца!"],happy:["Правільна! Выдатная праца!","Менавіта так!","Ты справіўся!"],sad:["Не зусім, але працягвай.","Нічога страшнага. Зрабі выснову.","Давай паглядзім правільны адказ."],skip:["Нічога страшнага. Давай вывучым адказ."]};

const HOME_PANDA_LINES={
  vi:"Cùng ôn tập nhé! Mình cổ vũ bạn!",
  "zh-CN":"一起复习吧！我会为你加油！",
  "zh-TW":"一起複習吧！我會幫你加油！",
  ko:"함께 복습해요! 제가 응원할게요!",
  es:"¡Vamos a repasar! ¡Estoy de tu lado!",
  it:"Ripassiamo insieme! Faccio il tifo per te!",
  ne:"सँगै दोहोर्‍याएर पढौँ! म तपाईंलाई हौसला दिन्छु!",
  my:"အတူတူ ပြန်လေ့လာကြရအောင်။ အားပေးနေမယ်။",
  fr:"Allez, on révise ensemble ! Je t'encourage !"
};
HOME_PANDA_LINES.en="Let’s study together! I’m cheering you on!";
HOME_PANDA_LINES.ja="一緒に頑張ろう！";
HOME_PANDA_LINES.be="Давай вучыцца разам! Я цябе падтрымліваю!";
function getBrowserPandaLanguage(){
  const preferences=[...(navigator.languages||[]),navigator.language||""];
  for(const preference of preferences){
    const tag=String(preference).toLowerCase();
    if(tag.startsWith("zh"))return /tw|hk|mo|hant/.test(tag)?"zh-TW":"zh-CN";
    const base=tag.split("-")[0];
    if(HOME_PANDA_LINES[base])return base;
  }
  return "en";
}
function updateHomePandaLine(){
  const language=getBrowserPandaLanguage();
  const line=HOME_PANDA_LINES[language]||HOME_PANDA_LINES.en;
  const el=$("home-panda-message"),caption=document.querySelector(".home-panda-caption");
  if(el)el.textContent=line;
  if(caption)caption.textContent=line;
}
function pandaLine(mood){
  const bank=PANDA_LINES[state.lang]||PANDA_LINES.fr;
  const list=bank[mood]||bank.neutral;
  state.pandaBags=state.pandaBags||{};
  state.pandaLast=state.pandaLast||{};
  let bag=state.pandaBags[mood]||[];
  if(!bag.length){
    bag=shuffle(list.map((_,i)=>i));
    if(list.length>1&&bag[bag.length-1]===state.pandaLast[mood]){
      const swap=bag[0];bag[0]=bag[bag.length-1];bag[bag.length-1]=swap;
    }
  }
  const index=bag.pop();
  state.pandaBags[mood]=bag;
  state.pandaLast[mood]=index;
  return list[index];
}
const PANDA_VOCAB={
"始業":{reading:"しぎょう",meaning:{"fr":"début des cours ou du travail","vi":"bắt đầu giờ học hoặc làm việc","zh-CN":"开始上课或上班","zh-TW":"開始上課或上班","ko":"수업이나 업무의 시작","es":"inicio de las clases o del trabajo","it":"inizio delle lezioni o del lavoro","ne":"कक्षा वा काम सुरु हुने समय","my":"အတန်း သို့မဟုတ် အလုပ် စတင်ချိန်"}},
"負担":{reading:"ふたん",meaning:{"fr":"charge, poids à supporter","vi":"gánh nặng, khoản phải chịu","zh-CN":"负担、压力","zh-TW":"負擔、壓力","ko":"부담","es":"carga, peso","it":"peso, onere","ne":"भार, बोझ","my":"ဝန်ထုပ်ဝန်ပိုး"}},
"商店街":{reading:"しょうてんがい",meaning:{"fr":"rue commerçante","vi":"phố có nhiều cửa hàng","zh-CN":"商业街","zh-TW":"商店街、商業街","ko":"상점가","es":"calle comercial","it":"via commerciale","ne":"पसलहरू भएको व्यापारिक सडक","my":"ဆိုင်များရှိသော စျေးလမ်း"}},
"衰退":{reading:"すいたい",meaning:{"fr":"déclin, baisse d'activité","vi":"suy thoái, sa sút","zh-CN":"衰退、衰落","zh-TW":"衰退、沒落","ko":"쇠퇴","es":"declive, decadencia","it":"declino","ne":"पतन, ह्रास","my":"ကျဆင်းမှု၊ 쇠퇴"}},
"責任者":{reading:"せきにんしゃ",meaning:{"fr":"personne responsable","vi":"người chịu trách nhiệm","zh-CN":"负责人","zh-TW":"負責人","ko":"책임자","es":"persona responsable","it":"responsabile","ne":"जिम्मेवार व्यक्ति","my":"တာဝန်ခံသူ"}},
"応募条件":{reading:"おうぼじょうけん",meaning:{"fr":"conditions pour postuler","vi":"điều kiện ứng tuyển","zh-CN":"应聘条件","zh-TW":"應徵條件","ko":"지원 조건","es":"requisitos para presentar una candidatura","it":"requisiti per candidarsi","ne":"आवेदनका सर्तहरू","my":"လျှောက်ထားရန် သတ်မှတ်ချက်များ"}},
"経験の有無":{reading:"けいけんのうむ",meaning:{"fr":"le fait d'avoir de l'expérience ou non","vi":"có kinh nghiệm hay không","zh-CN":"是否有经验","zh-TW":"是否有經驗","ko":"경험 유무","es":"si se tiene experiencia o no","it":"presenza o meno di esperienza","ne":"अनुभव छ वा छैन","my":"အတွေ့အကြုံရှိ၊ မရှိ"}},
"専門知識":{reading:"せんもんちしき",meaning:{"fr":"connaissances spécialisées","vi":"kiến thức chuyên môn","zh-CN":"专业知识","zh-TW":"專業知識","ko":"전문 지식","es":"conocimientos especializados","it":"conoscenze specialistiche","ne":"विशेषज्ञ ज्ञान","my":"အထူးပြု အသိပညာ"}},
"実務経験":{reading:"じつむけいけん",meaning:{"fr":"expérience pratique du travail","vi":"kinh nghiệm làm việc thực tế","zh-CN":"实际工作经验","zh-TW":"實務經驗","ko":"실무 경험","es":"experiencia práctica de trabajo","it":"esperienza pratica di lavoro","ne":"व्यावहारिक कामको अनुभव","my":"လက်တွေ့လုပ်ငန်းအတွေ့အကြုံ"}},
"消費電力":{reading:"しょうひでんりょく",meaning:{"fr":"quantité d'électricité consommée","vi":"lượng điện tiêu thụ","zh-CN":"耗电量","zh-TW":"耗電量","ko":"전력 소비량","es":"consumo eléctrico","it":"consumo elettrico","ne":"बिजुली खपत","my":"လျှပ်စစ်သုံးစွဲမှု ပမာဏ"}},
"条例":{reading:"じょうれい",meaning:{"fr":"règlement municipal","vi":"quy định của địa phương","zh-CN":"地方条例","zh-TW":"地方自治條例","ko":"지방 조례","es":"reglamento municipal","it":"regolamento comunale","ne":"स्थानीय नियम","my":"ဒေသဆိုင်ရာ စည်းမျဉ်း"}},
"交渉":{reading:"こうしょう",meaning:{"fr":"négociation, discussion pour trouver un accord","vi":"đàm phán, thương lượng","zh-CN":"谈判、协商","zh-TW":"談判、協商","ko":"협상","es":"negociación","it":"negoziazione","ne":"वार्ता, सम्झौता गर्ने छलफल","my":"ညှိနှိုင်းဆွေးနွေးမှု"}},
"主張":{reading:"しゅちょう",meaning:{"fr":"position ou opinion défendue","vi":"ý kiến hoặc lập trường được đưa ra","zh-CN":"主张、观点","zh-TW":"主張、立場","ko":"주장, 입장","es":"postura u opinión defendida","it":"posizione sostenuta","ne":"आफ्नो धारणा वा अडान","my":"တင်ပြသောအမြင်၊ ရပ်တည်ချက်"}},
"審査":{reading:"しんさ",meaning:{"fr":"examen, évaluation","vi":"xét duyệt, đánh giá","zh-CN":"审查、评估","zh-TW":"審查、評估","ko":"심사","es":"evaluación, revisión","it":"valutazione, esame","ne":"मूल्याङ्कन, जाँच","my":"စစ်ဆေးအကဲဖြတ်မှု"}},
"合意":{reading:"ごうい",meaning:{"fr":"accord, entente","vi":"thỏa thuận, đồng thuận","zh-CN":"协议、共识","zh-TW":"協議、共識","ko":"합의","es":"acuerdo","it":"accordo","ne":"सहमति","my":"သဘောတူညီချက်"}},
"民話":{reading:"みんわ",meaning:{"fr":"conte populaire traditionnel","vi":"truyện dân gian","zh-CN":"民间故事","zh-TW":"民間故事","ko":"민담","es":"cuento popular","it":"racconto popolare","ne":"लोककथा","my":"ရိုးရာပုံပြင်"}},
"流暢":{reading:"りゅうちょう",meaning:{"fr":"qui parle couramment, avec aisance","vi":"nói trôi chảy, lưu loát","zh-CN":"流利","zh-TW":"流利","ko":"유창한","es":"que habla con fluidez","it":"che parla con scioltezza","ne":"धाराप्रवाह बोल्ने","my":"ချောမွေ့စွာ ပြောတတ်သော"}},
"管理体制":{reading:"かんりたいせい",meaning:{"fr":"organisation de la gestion et du contrôle","vi":"hệ thống quản lý và kiểm soát","zh-CN":"管理制度","zh-TW":"管理體制","ko":"관리 체계","es":"sistema de gestión y control","it":"sistema di gestione e controllo","ne":"व्यवस्थापन तथा नियन्त्रण प्रणाली","my":"စီမံခန့်ခွဲမှုနှင့် ထိန်းချုပ်မှုစနစ်"}}
};
const VOCABULARY_HINT_DEFINITIONS = {
  "物件の情報を載せて配る紙。": {fr:"Prospectus présentant les informations sur un logement, distribué aux passants.", en:"A leaflet distributed to share information about a property.",vi:"Tờ giấy phát để cung cấp thông tin về bất động sản.","zh-CN":"用于散发房屋信息的传单。","zh-TW":"用來散發房屋資訊的傳單。",ko:"부동산 정보를 실어 배포하는 전단지.",es:"Folleto que se distribuye con información sobre una propiedad.",it:"Volantino distribuito con informazioni su un immobile.",ne:"सम्पत्तिको जानकारी भएको वितरण गरिने पर्चा।",my:"အိမ်ခြံမြေအချက်အလက်ပါသော ဖြန့်ဝေသည့် လက်ကမ်းစာစောင်။",be:"Улётка з інфармацыяй пра нерухомасць, якую раздаюць людзям."},
  "家賃を払って借りるアパート。": {fr:"Appartement que l’on loue en payant un loyer.", en:"An apartment rented in exchange for rent.",vi:"Căn hộ được thuê bằng cách trả tiền thuê nhà.","zh-CN":"通过支付房租租住的公寓。","zh-TW":"透過支付房租租住的公寓。",ko:"월세를 내고 빌려 사는 아파트.",es:"Apartamento que se alquila pagando una renta.",it:"Appartamento preso in affitto pagando un canone.",ne:"भाडा तिरेर बस्ने अपार्टमेन्ट।",my:"အိမ်ငှားခပေး၍ ငှားနေသော တိုက်ခန်း။",be:"Кватэра, якую арандуюць за плату."},
  "部屋を借りるために毎月払うお金。": {fr:"Somme versée chaque mois pour louer un logement.", en:"Money paid each month to rent a room or home.",vi:"Số tiền trả hằng tháng để thuê nhà.","zh-CN":"每月为租住房间而支付的钱。","zh-TW":"每月為租住房間而支付的錢。",ko:"방을 빌리기 위해 매달 내는 돈.",es:"Dinero que se paga cada mes por alquilar una vivienda.",it:"Denaro pagato ogni mese per affittare un alloggio.",ne:"कोठा भाडामा लिन हरेक महिना तिरिने पैसा।",my:"အခန်းငှားရန် လစဉ်ပေးရသောငွေ။",be:"Грошы, якія штомесяц плацяць за арэнду жылля."},
  "建物の管理に使う費用。": {fr:"Frais destinés à l’entretien et à la gestion de l’immeuble.", en:"Fees used for the upkeep and management of a building.",vi:"Chi phí dùng cho việc quản lý tòa nhà.","zh-CN":"用于管理建筑物的费用。","zh-TW":"用於管理建築物的費用。",ko:"건물 관리에 사용되는 비용.",es:"Gastos destinados a la administración y el mantenimiento del edificio.",it:"Spese destinate alla gestione e alla manutenzione dell’edificio.",ne:"भवन व्यवस्थापनमा प्रयोग हुने खर्च।",my:"အဆောက်အအုံစီမံခန့်ခွဲမှုအတွက် အသုံးပြုသော ကုန်ကျစရိတ်။",be:"Выдаткі на кіраванне і ўтрыманне будынка."},
  "お金を払う必要がないこと。": {fr:"Le fait de ne rien avoir à payer ; gratuité.", en:"The fact that no payment is required; being free of charge.",vi:"Việc không cần phải trả tiền; miễn phí.","zh-CN":"不需要付钱；免费。","zh-TW":"不需要付錢；免費。",ko:"돈을 낼 필요가 없는 것; 무료.",es:"El hecho de no tener que pagar; gratuidad.",it:"Il fatto di non dover pagare; gratuità.",ne:"पैसा तिर्नु नपर्ने अवस्था; निःशुल्क।",my:"ငွေပေးရန်မလိုခြင်း၊ အခမဲ့ဖြစ်ခြင်း။",be:"Адсутнасць неабходнасці плаціць; бясплатнасць."},
  "お金を払って利用すること。": {fr:"Le fait de devoir payer pour utiliser un service ou un bien.", en:"The fact that payment is required to use something.",vi:"Việc phải trả tiền để sử dụng.","zh-CN":"需要付费才能使用。","zh-TW":"需要付費才能使用。",ko:"돈을 내고 이용하는 것.",es:"El hecho de pagar para utilizar algo.",it:"Il fatto di pagare per utilizzare qualcosa.",ne:"प्रयोग गर्न पैसा तिर्नुपर्ने अवस्था।",my:"အသုံးပြုရန် ငွေပေးရခြင်း။",be:"Карыстанне чымсьці за плату."},
  "集合住宅の一種。": {fr:"Type de logement collectif, généralement un immeuble d’appartements.", en:"A type of multi-unit residential building.",vi:"Một loại nhà ở tập thể.","zh-CN":"一种集合住宅。","zh-TW":"一種集合住宅。",ko:"공동주택의 한 종류.",es:"Un tipo de edificio residencial colectivo.",it:"Un tipo di edificio residenziale plurifamiliare.",ne:"सामूहिक आवासको एक प्रकार।",my:"အများနှင့်နေထိုင်သော အိမ်ရာအမျိုးအစားတစ်ခု။",be:"Адзін з відаў шматкватэрнага жылля."},
  "契約時に貸主へ預ける保証金。": {fr:"Dépôt de garantie versé au propriétaire lors de la signature du bail.", en:"A security deposit paid to the landlord when signing a lease.",vi:"Khoản tiền bảo đảm gửi cho chủ nhà khi ký hợp đồng.","zh-CN":"签约时交给房东保管的保证金。","zh-TW":"簽約時交給房東保管的保證金。",ko:"계약할 때 집주인에게 맡기는 보증금.",es:"Depósito de garantía que se entrega al propietario al firmar el contrato.",it:"Deposito cauzionale versato al locatore al momento della firma del contratto.",ne:"सम्झौता गर्दा घरधनीलाई बुझाइने धरौटी रकम।",my:"စာချုပ်ချုပ်ချိန်တွင် အိမ်ရှင်ထံ အာမခံအဖြစ် အပ်နှံသောငွေ။",be:"Заклад, які перадаюць арэндадаўцу пры заключэнні дагавора."},
  "部屋を借りる際に貸主へ支払う一時金。": {fr:"Somme forfaitaire non remboursable versée au propriétaire lors de la location (礼金).", en:"A non-refundable lump sum paid to the landlord when renting (key money).",vi:"Khoản tiền trả một lần cho chủ nhà khi thuê phòng.","zh-CN":"租房时一次性支付给房东的钱。","zh-TW":"租屋時一次性支付給房東的錢。",ko:"방을 빌릴 때 집주인에게 한 번 지불하는 돈.",es:"Pago único que se entrega al propietario al alquilar una vivienda.",it:"Somma una tantum versata al locatore quando si affitta un alloggio.",ne:"कोठा भाडामा लिँदा घरधनीलाई एकपटक तिरिने रकम।",my:"အခန်းငှားသည့်အခါ အိမ်ရှင်ထံ တစ်ကြိမ်တည်းပေးရသောငွေ။",be:"Разавы плацеж арэндадаўцу пры зняцці жылля."},
  "居室一つとダイニングキッチンがある間取り。": {fr:"Agencement comprenant une pièce principale et une cuisine-salle à manger (1DK).", en:"A layout with one room and a dining kitchen (1DK).",vi:"Cách bố trí gồm một phòng ở và khu bếp kết hợp phòng ăn (1DK).","zh-CN":"有一间居室和餐厨空间的户型（1DK）。","zh-TW":"有一間居室和餐廚空間的格局（1DK）。",ko:"방 하나와 다이닝 키친이 있는 구조(1DK).",es:"Distribución con una habitación y una cocina-comedor (1DK).",it:"Disposizione con una stanza e una cucina-sala da pranzo (1DK).",ne:"एउटा बस्ने कोठा र डाइनिङ किचन भएको कोठाको बनावट (1DK)।",my:"အခန်းတစ်ခန်းနှင့် ထမင်းစားခန်းပါ မီးဖိုချောင်ပါသော အခန်းဖွဲ့စည်းပုံ (1DK)။",be:"Планіроўка з адным пакоем і кухняй-сталовай (1DK)."},
  "居室二つとリビング・ダイニング・キッチンがある間取り。": {fr:"Agencement comprenant deux pièces et un séjour avec cuisine et salle à manger (2LDK).", en:"A layout with two rooms and a living-dining-kitchen area (2LDK).",vi:"Cách bố trí gồm hai phòng và khu phòng khách, phòng ăn, bếp (2LDK).","zh-CN":"有两间居室以及客厅、餐厅和厨房的户型（2LDK）。","zh-TW":"有兩間居室以及客廳、餐廳和廚房的格局（2LDK）。",ko:"방 두 개와 거실·식당·주방이 있는 구조(2LDK).",es:"Distribución con dos habitaciones y una zona de salón, comedor y cocina (2LDK).",it:"Disposizione con due stanze e una zona soggiorno-pranzo-cucina (2LDK).",ne:"दुईवटा बस्ने कोठा र बैठक, भोजनकक्ष तथा भान्सा भएको बनावट (2LDK)।",my:"အခန်းနှစ်ခန်းနှင့် ဧည့်ခန်း၊ ထမင်းစားခန်း၊ မီးဖိုချောင်ပါသော အခန်းဖွဲ့စည်းပုံ (2LDK)။",be:"Планіроўка з двума пакоямі, гасцінай, сталовай і кухняй (2LDK)."},
  "歩いて約5分かかる距離。": {fr:"Distance correspondant à environ cinq minutes de marche.", en:"A distance of about a five-minute walk.",vi:"Khoảng cách đi bộ mất chừng năm phút.","zh-CN":"步行约需五分钟的距离。","zh-TW":"步行約需五分鐘的距離。",ko:"걸어서 약 5분 걸리는 거리.",es:"Distancia que se recorre a pie en unos cinco minutos.",it:"Distanza percorribile a piedi in circa cinque minuti.",ne:"हिँडेर करिब पाँच मिनेट लाग्ने दूरी।",my:"လမ်းလျှောက်လျှင် ငါးမိနစ်ခန့်ကြာသော အကွာအဝေး။",be:"Адлегласць, якую можна прайсці пешшу прыкладна за пяць хвілін."},
  "三つの階がある建物。": {fr:"Bâtiment qui comporte trois étages.", en:"A building with three floors.",vi:"Tòa nhà có ba tầng.","zh-CN":"有三层的建筑物。","zh-TW":"有三層的建築物。",ko:"3층으로 된 건물.",es:"Edificio de tres plantas.",it:"Edificio di tre piani.",ne:"तीन तला भएको भवन।",my:"သုံးထပ်ရှိသော အဆောက်အအုံ။",be:"Будынак з трыма паверхамі."},
  "窓や部屋が南の方角を向いていること。": {fr:"Orientation d’une pièce ou de ses fenêtres vers le sud.", en:"A room or its windows facing south.",vi:"Cửa sổ hoặc căn phòng hướng về phía nam.","zh-CN":"窗户或房间朝向南方。","zh-TW":"窗戶或房間朝向南方。",ko:"창문이나 방이 남쪽을 향하고 있는 것.",es:"Orientación de una habitación o de sus ventanas hacia el sur.",it:"Orientamento di una stanza o delle sue finestre verso sud.",ne:"झ्याल वा कोठा दक्षिणतर्फ फर्किएको अवस्था।",my:"Okna lub pokój są skierowane na południe.",be:"Вокны або пакой выходзяць на поўдзень."},
  "建築されてから10年が経過していること。": {fr:"Se dit d’un bâtiment construit il y a dix ans.", en:"A building that was constructed ten years ago.",vi:"Đã mười năm kể từ khi công trình được xây dựng.","zh-CN":"建筑物建成至今已过十年。","zh-TW":"建築物完工至今已過十年。",ko:"건물이 지어진 지 10년이 지난 것.",es:"Que han pasado diez años desde la construcción del edificio.",it:"Sono trascorsi dieci anni dalla costruzione dell’edificio.",ne:"भवन बनेको दस वर्ष बितिसकेको अवस्था।",my:"အဆောက်အအုံ ဆောက်လုပ်ပြီး ဆယ်နှစ်ကြာပြီဖြစ်ခြင်း။",be:"З моманту пабудовы будынка прайшло дзесяць гадоў."},
  "自転車を置いておく場所。": {fr:"Emplacement prévu pour garer les vélos.", en:"A designated place to park bicycles.",vi:"Nơi để xe đạp.","zh-CN":"停放自行车的地方。","zh-TW":"停放自行車的地方。",ko:"자전거를 세워 두는 장소.",es:"Lugar destinado a dejar bicicletas.",it:"Luogo in cui lasciare le biciclette.",ne:"साइकल राख्ने ठाउँ।",my:"စက်ဘီးထားရန်နေရာ။",be:"Месца для паркоўкі ровараў."},
  "空間が広く、ゆとりがある。": {fr:"Se dit d’un espace vaste et dégagé, où l’on ne se sent pas à l’étroit.", en:"Spacious, with plenty of room.",vi:"Không gian rộng rãi và thoáng đãng.","zh-CN":"空间宽敞、宽裕。","zh-TW":"空間寬敞、寬裕。",ko:"공간이 넓고 여유가 있는.",es:"Amplio y espacioso, con mucho sitio.",it:"Ampio e spazioso, con molto spazio.",ne:"ठाउँ फराकिलो र प्रशस्त भएको।",my:"နေရာကျယ်ဝန်းပြီး လွတ်လပ်မှုရှိသော။",be:"Прасторны, з вялікай колькасцю вольнага месца."},
  "見渡したときの景色がよい。": {fr:"Se dit d’un endroit qui offre une belle vue.", en:"Having a pleasant view of the surroundings.",vi:"Có phong cảnh đẹp khi nhìn ra xung quanh.","zh-CN":"眺望良好，放眼望去景色优美。","zh-TW":"眺望良好，放眼望去景色優美。",ko:"주변을 바라보았을 때 경치가 좋은.",es:"Que ofrece una buena vista del entorno.",it:"Che offre una bella vista sui dintorni.",ne:"वरिपरि हेर्दा राम्रो दृश्य देखिने।",my:"ပတ်ဝန်းကျင်ကို ကြည့်လျှင် ရှုခင်းလှပသော။",be:"З гэтага месца адкрываецца прыгожы від."},
  "太陽の光がよく当たる。": {fr:"Se dit d’un lieu bien exposé au soleil.", en:"Receiving plenty of sunlight.",vi:"Đón được nhiều ánh nắng mặt trời.","zh-CN":"阳光充足。","zh-TW":"陽光充足。",ko:"햇빛이 잘 드는.",es:"Que recibe mucha luz solar.",it:"Che riceve molta luce solare.",ne:"घाम राम्रोसँग लाग्ने।",my:"နေရောင်ကောင်းစွာရရှိသော။",be:"Добра асветлены сонцам."},
  "道を歩く人の数が多い。": {fr:"Se dit d’une rue où passent beaucoup de piétons.", en:"Having many pedestrians passing by.",vi:"Có nhiều người đi bộ trên đường.","zh-CN":"道路上行人很多。","zh-TW":"道路上行人很多。",ko:"길을 걷는 사람이 많다.",es:"Hay muchos peatones que pasan por la calle.",it:"Ci sono molti pedoni che percorrono la strada.",ne:"सडकमा हिँड्ने मानिसहरूको संख्या धेरै हुनु।",my:"လမ်းပေါ်တွင် လမ်းလျှောက်သူများ များပြားခြင်း။",be:"Na ulicy jest wielu przechodniów."},
  "集合住宅ではなく、独立した一戸の住宅。": {fr:"Maison individuelle, qui ne fait pas partie d’un immeuble collectif.", en:"A detached house rather than a unit in a shared building.",vi:"Nhà riêng độc lập, không phải căn hộ trong khu nhà tập thể.","zh-CN":"独立的一户住宅，而非集合住宅。","zh-TW":"獨立的一戶住宅，而非集合住宅。",ko:"공동주택이 아닌 독립된 단독 주택.",es:"Vivienda independiente, no un apartamento en un edificio colectivo.",it:"Casa indipendente, non un appartamento in un edificio plurifamiliare.",ne:"सामूहिक आवास नभई छुट्टै एकल घर।",my:"တိုက်ခန်းမဟုတ်ဘဲ သီးခြားတည်ရှိသော တစ်အိမ်ထောင်အိမ်။",be:"Samodzielny dom, a nie lokal w budynku wielorodzinnym."},
  "洗濯物を干すための設備や場所。": {fr:"Équipement ou espace permettant de faire sécher le linge.", en:"A facility or space for hanging laundry to dry.",vi:"Thiết bị hoặc nơi dùng để phơi quần áo.","zh-CN":"晾晒衣物的设备或场所。","zh-TW":"晾曬衣物的設備或場所。",ko:"빨래를 널어 말리는 설비나 장소.",es:"Instalación o lugar para tender la ropa.",it:"Attrezzatura o spazio in cui stendere il bucato.",ne:"लुगा सुकाउन झुन्ड्याउने उपकरण वा ठाउँ।",my:"အဝတ်လှန်းရန် အသုံးပြုသော ပစ္စည်း သို့မဟုတ် နေရာ။",be:"Miejsce lub wyposażenie do suszenia prania."},
  "浴槽やシャワーがある部屋。": {fr:"Pièce équipée d’une baignoire ou d’une douche.", en:"A room containing a bathtub or shower.",vi:"Phòng có bồn tắm hoặc vòi sen.","zh-CN":"有浴缸或淋浴设备的房间。","zh-TW":"有浴缸或淋浴設備的房間。",ko:"욕조나 샤워기가 있는 방.",es:"Habitación que tiene bañera o ducha.",it:"Stanza dotata di vasca da bagno o doccia.",ne:"नुहाउने टब वा शावर भएको कोठा।",my:"ရေချိုးကန် သို့မဟုတ် ရေချိုးခန်းခေါင်းပါသော အခန်း။",be:"Pomieszczenie z wanną lub prysznicem."},
  "洗面台があり、顔や手を洗う場所。": {fr:"Pièce équipée d’un lavabo, où l’on se lave le visage et les mains.", en:"A room with a washbasin for washing one's face and hands.",vi:"Nơi có bồn rửa mặt để rửa mặt và tay.","zh-CN":"设有洗脸台、用来洗脸和洗手的地方。","zh-TW":"設有洗臉台、用來洗臉和洗手的地方。",ko:"세면대가 있어 얼굴과 손을 씻는 장소.",es:"Lugar con lavabo donde uno se lava la cara y las manos.",it:"Luogo con un lavandino dove ci si lava il viso e le mani.",ne:"मुख र हात धुने बेसिन भएको ठाउँ।",my:"မျက်နှာနှင့် လက်ဆေးရန် လက်ဆေးကန်ရှိသော နေရာ။",be:"Miejsce z umywalką, w którym myje się twarz i ręce."},
  "家族と離れて一人で生活すること。": {fr:"Fait de vivre seul, séparément de sa famille.", en:"Living alone, apart from one's family.",vi:"Sống một mình, xa gia đình.","zh-CN":"离开家人独自生活。","zh-TW":"離開家人獨自生活。",ko:"가족과 떨어져 혼자 생활하는 것.",es:"Vivir solo, separado de la familia.",it:"Vivere da soli, lontano dalla famiglia.",ne:"परिवारबाट अलग भएर एक्लै बस्नु।",my:"မိသားစုနှင့်ခွဲ၍ တစ်ယောက်တည်း နေထိုင်ခြင်း။",be:"Życie w pojedynkę, z dala od rodziny."},
  "一人で住むこと。": {fr:"Fait d’habiter seul.", en:"The act or state of living alone.",vi:"Việc sống một mình.","zh-CN":"独自居住。","zh-TW":"獨自居住。",ko:"혼자 사는 것.",es:"El hecho de vivir solo.",it:"Il fatto di vivere da soli.",ne:"एक्लै बस्नु।",my:"တစ်ယောက်တည်း နေထိုင်ခြင်း။",be:"Mieszkanie samemu."},
  "近くに住む人たちとの交流。": {fr:"Relations et échanges avec les personnes qui habitent à proximité.", en:"Interaction with people who live nearby.",vi:"Sự giao lưu với những người sống gần đó.","zh-CN":"与附近居民的交流。","zh-TW":"與附近居民的交流。",ko:"가까이에 사는 사람들과의 교류.",es:"Relación e interacción con las personas que viven cerca.",it:"Rapporti e interazioni con le persone che abitano nelle vicinanze.",ne:"नजिकै बस्ने मानिसहरूसँगको मेलमिलाप।",my:"အနီးအနားတွင် နေထိုင်သူများနှင့် အပြန်အလှန်ဆက်ဆံမှု။",be:"Kontakty z osobami mieszkającymi w pobliżu."},
  "人と関係を持ち、交流する。": {fr:"Entretenir une relation avec quelqu’un et fréquenter cette personne.", en:"To have a relationship with someone and interact with them.",vi:"Có quan hệ và giao tiếp với người khác.","zh-CN":"与他人建立关系并进行交流。","zh-TW":"與他人建立關係並進行交流。",ko:"사람과 관계를 맺고 교류하다.",es:"Relacionarse e interactuar con otras personas.",it:"Avere rapporti e interagire con altre persone.",ne:"मानिससँग सम्बन्ध राख्नु र अन्तरक्रिया गर्नु।",my:"အခြားသူများနှင့် ဆက်ဆံရေးရှိပြီး အပြန်အလှန် ဆက်သွယ်ခြင်း။",be:"Utrzymywać relacje i kontaktować się z innymi."},
  "友達と一緒に行動する。": {fr:"Accompagner un ami et passer du temps avec lui.", en:"To accompany a friend or spend time doing something with them.",vi:"Đi cùng và dành thời gian với bạn bè.","zh-CN":"与朋友一起行动。","zh-TW":"與朋友一起行動。",ko:"친구와 함께 행동하다.",es:"Acompañar a un amigo y hacer algo juntos.",it:"Accompagnare un amico e fare qualcosa insieme.",ne:"साथीसँगै काम गर्नु वा जानु।",my:"သူငယ်ချင်းနှင့်အတူ လုပ်ဆောင်ခြင်း။",be:"Towarzyszyć przyjacielowi i spędzać z nim czas."},
  "引っ越しのために荷物をまとめて梱包する。": {fr:"Rassembler et emballer ses affaires en vue d’un déménagement.", en:"To pack one's belongings in preparation for moving.",vi:"Thu dọn và đóng gói đồ đạc để chuyển nhà.","zh-CN":"为搬家整理并打包行李。","zh-TW":"為搬家整理並打包行李。",ko:"이사를 위해 짐을 정리하고 포장하다.",es:"Reunir y empaquetar las pertenencias para una mudanza.",it:"Raccogliere e imballare i propri oggetti per un trasloco.",ne:"बसाइँ सर्नका लागि सामान मिलाएर प्याक गर्नु।",my:"အိမ်ပြောင်းရန် ပစ္စည်းများကို စုစည်းထုပ်ပိုးခြင်း။",be:"Spakować swoje rzeczy przed przeprowadzką."},
  "地域のお知らせが載った板や書類を順番に隣家へ渡す。": {fr:"Faire circuler de voisin en voisin un tableau ou document contenant des informations locales.", en:"To pass a neighborhood notice board or document from one household to the next.",vi:"Chuyển lần lượt bảng hoặc tài liệu thông báo của khu phố từ nhà này sang nhà khác.","zh-CN":"将刊有社区通知的板子或文件依次传给邻居。","zh-TW":"將刊有社區通知的板子或文件依次傳給鄰居。",ko:"지역 소식이 적힌 게시판이나 문서를 이웃집에 차례로 전달하다.",es:"Pasar por turnos a los vecinos un tablero o documento con avisos del barrio.",it:"Far circolare tra i vicini una bacheca o un documento con avvisi locali.",ne:"टोलका सूचना भएको बोर्ड वा कागजात पालैपालो छिमेकीलाई दिनु।",my:"ရပ်ကွက်သတင်းပါသော ဘုတ်ပြား သို့မဟုတ် စာရွက်စာတမ်းကို အိမ်နီးချင်းများထံ အလှည့်ကျ ပေးပို့ခြင်း။",be:"Przekazywać sąsiadom kolejno tablicę lub dokument z lokalnymi ogłoszeniami."},
  "この近くの地域。": {fr:"Le quartier ou la zone située ici, à proximité.", en:"The area around this place.",vi:"Khu vực gần đây.","zh-CN":"这一带附近的地区。","zh-TW":"這一帶附近的地區。",ko:"이 근처 지역.",es:"La zona cercana a este lugar.",it:"La zona vicina a questo luogo.",ne:"यस ठाउँ नजिकको क्षेत्र।",my:"ဤနေရာအနီးရှိ ဒေသ။",be:"Okolica tego miejsca."},
  "この周辺・この近く。": {fr:"Les environs ; un endroit proche d’ici.", en:"The vicinity; somewhere nearby.",vi:"Khu vực xung quanh hoặc gần nơi này.","zh-CN":"这一带；附近。","zh-TW":"這一帶；附近。",ko:"이 주변, 이 근처.",es:"Los alrededores; cerca de aquí.",it:"I dintorni; qui vicino.",ne:"यस वरपर; यस नजिक।",my:"ဤပတ်ဝန်းကျင်၊ ဤအနီးအနား။",be:"Okolica; w pobliżu tego miejsca."},
  "ちょうど正面の位置。": {fr:"Position située exactement devant quelque chose.", en:"The position directly in front of something.",vi:"Vị trí ngay phía trước.","zh-CN":"正前方的位置。","zh-TW":"正前方的位置。",ko:"바로 정면의 위치.",es:"La posición justo enfrente.",it:"La posizione proprio di fronte.",ne:"ठीक अगाडिको स्थान।",my:"တည့်တည့်ရှေ့ဘက်ရှိ နေရာ။",be:"Pozycja dokładnie naprzeciwko."},
  "すぐ後ろの位置。": {fr:"Position située juste derrière quelque chose.", en:"The position immediately behind something.",vi:"Vị trí ngay phía sau.","zh-CN":"紧挨着后面的位置。","zh-TW":"緊鄰後面的位置。",ko:"바로 뒤쪽의 위치.",es:"La posición justo detrás.",it:"La posizione immediatamente dietro.",ne:"ठीक पछाडिको स्थान।",my:"ချက်ချင်းနောက်ဘက်ရှိ နေရာ။",be:"Pozycja tuż za czymś."},
  "中央の位置。": {fr:"Position située au milieu ; le centre.", en:"The central position; the middle.",vi:"Vị trí ở chính giữa.","zh-CN":"中央的位置。","zh-TW":"中央的位置。",ko:"중앙의 위치.",es:"La posición central; el medio.",it:"La posizione centrale; il centro.",ne:"बीचको स्थान।",my:"အလယ်ဗဟိုနေရာ။",be:"Pozycja środkowa; środek."},
  "正面から少し右または左にずれた前方。": {fr:"Position située devant, légèrement décalée vers la droite ou la gauche.", en:"A position ahead and slightly to the right or left.",vi:"Phía trước nhưng hơi lệch sang phải hoặc trái.","zh-CN":"从正面稍微偏向右侧或左侧的前方位置。","zh-TW":"從正面稍微偏向右側或左側的前方位置。",ko:"정면에서 약간 오른쪽이나 왼쪽으로 벗어난 앞쪽.",es:"Una posición delante, ligeramente desplazada a la derecha o a la izquierda.",it:"Una posizione davanti, leggermente spostata a destra o a sinistra.",ne:"अगाडि तर अलि दायाँ वा बायाँ सरेको स्थान।",my:"ရှေ့ဘက်တွင် အနည်းငယ် ညာဘက် သို့မဟုတ် ဘယ်ဘက်သို့ ရွေ့နေသော နေရာ။",be:"Pozycja z przodu, lekko przesunięta w prawo lub w lewo."},
  "荷物を入れる厚い紙製の箱。": {fr:"Boîte en carton épais servant à transporter ou ranger des objets.", en:"A sturdy cardboard box used for carrying or storing things.",vi:"Hộp bằng bìa cứng dùng để đựng hành lý hoặc đồ vật.","zh-CN":"用于装行李或物品的厚纸箱。","zh-TW":"用於裝行李或物品的厚紙箱。",ko:"짐이나 물건을 넣는 두꺼운 종이 상자.",es:"Caja de cartón grueso para guardar objetos o equipaje.",it:"Scatola di cartone spesso per contenere oggetti o bagagli.",ne:"सामान राख्ने बाक्लो कागजको बाकस।",my:"ပစ္စည်းများထည့်ရန် အသုံးပြုသော ကတ်ထူသေတ္တာ။",be:"Grube kartonowe pudło do przechowywania rzeczy lub bagażu."},
  "段ボール箱などを留める粘着テープ。": {fr:"Ruban adhésif utilisé notamment pour fermer les cartons.", en:"Adhesive tape, especially tape used to seal cardboard boxes.",vi:"Băng keo dùng để dán kín thùng carton và các vật tương tự.","zh-CN":"用于封箱等的胶带。","zh-TW":"用於封箱等的膠帶。",ko:"골판지 상자 등을 봉하는 접착테이프.",es:"Cinta adhesiva para cerrar cajas de cartón y similares.",it:"Nastro adesivo per chiudere scatole di cartone e simili.",ne:"कार्टुनका बाकस आदि टाँस्न प्रयोग गरिने टेप।",my:"ကတ်ထူပုံးများကို ပိတ်ရန် အသုံးပြုသော ကပ်ခွာတိပ်။",be:"Taśma klejąca do zamykania kartonów i podobnych opakowań."},
  "ポリエチレンなどで作られた袋。": {fr:"Sac fabriqué notamment en polyéthylène.", en:"A bag made from polyethylene or a similar plastic.",vi:"Túi được làm từ polyethylene hoặc loại nhựa tương tự.","zh-CN":"由聚乙烯等材料制成的袋子。","zh-TW":"由聚乙烯等材料製成的袋子。",ko:"폴리에틸렌 등으로 만든 봉투.",es:"Bolsa hecha de polietileno u otro plástico similar.",it:"Sacchetto realizzato in polietilene o in una plastica simile.",ne:"पोलिथिन वा यस्तै प्लास्टिकबाट बनेको झोला।",my:"ပိုလီအီသလင်းကဲ့သို့သော ပလတ်စတစ်ဖြင့် ပြုလုပ်ထားသော အိတ်။",be:"Torba wykonana z polietylenu lub podobnego tworzywa."},
  "店で会計後に商品を入れる袋。": {fr:"Sac dans lequel un magasin place les achats après le passage en caisse.", en:"A bag used by a shop to carry purchases after checkout.",vi:"Túi cửa hàng dùng để đựng hàng sau khi thanh toán.","zh-CN":"顾客结账后商店用来装商品的袋子。","zh-TW":"顧客結帳後商店用來裝商品的袋子。",ko:"계산 후 상품을 담아 주는 매장 봉투.",es:"Bolsa que utiliza una tienda para entregar los productos después de cobrarlos.",it:"Sacchetto usato dal negozio per mettere gli acquisti dopo il pagamento.",ne:"पसलमा पैसा तिरेपछि सामान राखिदिने झोला।",my:"ငွေရှင်းပြီးနောက် ပစ္စည်းများထည့်ပေးသော ဆိုင်သုံးအိတ်။",be:"Torba sklepowa, do której wkłada się zakupy po zapłaceniu."},
  "卵や牛乳などを入れる容器。": {fr:"Emballage ou récipient destiné à contenir des produits comme les œufs ou le lait.", en:"A container or package for products such as eggs or milk.",vi:"Hộp hoặc bao bì đựng các sản phẩm như trứng và sữa.","zh-CN":"装鸡蛋、牛奶等物品的容器。","zh-TW":"裝雞蛋、牛奶等物品的容器。",ko:"달걀이나 우유 등을 담는 용기.",es:"Envase para contener productos como huevos o leche.",it:"Contenitore per prodotti come uova o latte.",ne:"अण्डा वा दूध आदि राख्ने भाँडो वा प्याकेज।",my:"ကြက်ဥ၊ နို့ စသည်တို့ ထည့်ရန် ဘူး သို့မဟုတ် ထုပ်ပိုးပစ္စည်း။",be:"Opakowanie lub pojemnik na produkty takie jak jajka czy mleko."},
  "肉などを載せて販売する浅い容器。": {fr:"Barquette peu profonde sur laquelle on présente notamment la viande à la vente.", en:"A shallow tray used to display and sell items such as meat.",vi:"Khay nông dùng để bày bán thịt và các mặt hàng khác.","zh-CN":"用于摆放并销售肉类等商品的浅托盘。","zh-TW":"用於擺放並販售肉類等商品的淺托盤。",ko:"고기 등을 올려 판매하는 얕은 용기.",es:"Bandeja poco profunda en la que se venden productos como la carne.",it:"Vassoio poco profondo su cui si espongono e vendono alimenti come la carne.",ne:"मासु आदि राखेर बेच्न प्रयोग गरिने कम गहिरो ट्रे।",my:"အသားစသည်တို့ကို တင်၍ ရောင်းချရန် အသုံးပြုသော ပြားသောဗန်း။",be:"Płytka tacka, na której sprzedaje się mięso i podobne produkty."},
  "瓶やペットボトルのふた。": {fr:"Bouchon ou couvercle d’une bouteille ou d’une bouteille en plastique.", en:"The lid or cap of a bottle or plastic drink bottle.",vi:"Nắp hoặc nút của chai thủy tinh hay chai nhựa.","zh-CN":"玻璃瓶或塑料瓶的盖子。","zh-TW":"玻璃瓶或塑膠瓶的蓋子。",ko:"유리병이나 페트병의 뚜껑.",es:"Tapón o tapa de una botella de vidrio o de plástico.",it:"Tappo di una bottiglia di vetro o di plastica.",ne:"सिसी वा प्लास्टिक बोतलको बिर्को।",my:"ဖန်ပုလင်း သို့မဟုတ် ပလတ်စတစ်ပုလင်း၏ အဖုံး။",be:"Zakretka lub korek do butelki szklanej albo plastikowej."},
  "商品名や情報などを表示した紙・シール。": {fr:"Étiquette en papier ou autocollant indiquant le nom ou les informations d’un produit.", en:"A paper label or sticker displaying a product name or other information.",vi:"Nhãn giấy hoặc nhãn dán ghi tên sản phẩm và các thông tin khác.","zh-CN":"标示商品名称或信息的纸张或贴纸。","zh-TW":"標示商品名稱或資訊的紙張或貼紙。",ko:"상품명이나 정보를 표시한 종이 또는 스티커.",es:"Etiqueta de papel o adhesiva que muestra el nombre o la información de un producto.",it:"Etichetta di carta o adesiva che riporta il nome o le informazioni di un prodotto.",ne:"वस्तुको नाम वा जानकारी लेखिएको कागज वा स्टिकर।",my:"ကုန်ပစ္စည်းအမည် သို့မဟုတ် အချက်အလက်ဖော်ပြထားသော စက္ကူ သို့မဟုတ် စတစ်ကာ။",be:"Papierowa etykieta lub naklejka z nazwą produktu albo innymi informacjami."},
  "飲料などに使われるプラスチック製のボトル。": {fr:"Bouteille en plastique utilisée notamment pour les boissons.", en:"A plastic bottle commonly used for drinks.",vi:"Chai nhựa thường dùng đựng đồ uống.","zh-CN":"用于盛装饮料等的塑料瓶。","zh-TW":"用於盛裝飲料等的塑膠瓶。",ko:"음료 등을 담는 데 사용하는 플라스틱 병.",es:"Botella de plástico utilizada, por ejemplo, para bebidas.",it:"Bottiglia di plastica usata, ad esempio, per le bevande.",ne:"पेय पदार्थ आदि राख्न प्रयोग गरिने प्लास्टिकको बोतल।",my:"အဖျော်ယမကာများ ထည့်ရန် အသုံးပြုသော ပလတ်စတစ်ပုလင်း။",be:"Plastikowa butelka używana między innymi do napojów."},
  "古いものをやめて、新しいものを買う。": {fr:"Remplacer un objet ancien en achetant un nouvel exemplaire.", en:"To replace an old item by buying a new one.",vi:"Thay món đồ cũ bằng cách mua một món mới.","zh-CN":"不再使用旧物，转而购买新的物品。","zh-TW":"不再使用舊物，轉而購買新的物品。",ko:"오래된 것을 쓰지 않고 새것을 사다.",es:"Dejar de usar algo viejo y comprar uno nuevo.",it:"Smettere di usare un oggetto vecchio e comprarne uno nuovo.",ne:"पुरानो वस्तु छोडेर नयाँ वस्तु किन्नु।",my:"ပစ္စည်းဟောင်းကို မသုံးတော့ဘဲ အသစ်တစ်ခု ဝယ်ယူခြင်း။",be:"Zrezygnować ze starej rzeczy i kupić nową."},
  "電気を使って動く製品。": {fr:"Appareil ou produit qui fonctionne à l’électricité.", en:"A product or appliance that runs on electricity.",vi:"Sản phẩm hoặc thiết bị hoạt động bằng điện.","zh-CN":"使用电力运行的产品或设备。","zh-TW":"使用電力運作的產品或設備。",ko:"전기를 사용해 작동하는 제품.",es:"Producto o aparato que funciona con electricidad.",it:"Prodotto o apparecchio che funziona a elettricità.",ne:"बिजुली प्रयोग गरेर चल्ने उत्पादन वा उपकरण।",my:"လျှပ်စစ်ဖြင့် လည်ပတ်သော ကုန်ပစ္စည်း သို့မဟုတ် စက်ပစ္စည်း။",be:"Produkt lub urządzenie działające na prąd."},
  "エネルギーの使用を少なくすること。": {fr:"Réduction de la quantité d’énergie consommée.", en:"Reducing the amount of energy used.",vi:"Việc giảm lượng năng lượng tiêu thụ.","zh-CN":"减少能源使用量。","zh-TW":"減少能源使用量。",ko:"에너지 사용량을 줄이는 것.",es:"Reducción del consumo de energía.",it:"Riduzione del consumo di energia.",ne:"ऊर्जाको प्रयोग घटाउनु।",my:"စွမ်းအင်အသုံးပြုမှုကို လျှော့ချခြင်း။",be:"Ograniczanie zużycia energii."},
  "電気料金をできるだけ少なくする。": {fr:"Réduire autant que possible le montant de sa facture d’électricité.", en:"To reduce electricity costs as much as possible.",vi:"Giảm tiền điện càng nhiều càng tốt.","zh-CN":"尽可能减少电费。","zh-TW":"盡可能減少電費。",ko:"전기 요금을 최대한 줄이다.",es:"Reducir al máximo la factura de electricidad.",it:"Ridurre il più possibile la bolletta elettrica.",ne:"बिजुलीको बिल सकेसम्म कम गर्नु।",my:"လျှပ်စစ်မီတာခကို တတ်နိုင်သမျှ လျှော့ချခြင်း။",be:"Jak najbardziej obniżyć rachunek za prąd."},
  "ごみが少しずつ増えて、そこに残る。": {fr:"Se dit des déchets qui s’accumulent progressivement.", en:"Waste gradually accumulating in a place.",vi:"Rác thải dần dần tích tụ và còn lại ở đó.","zh-CN":"垃圾逐渐增加并堆积在那里。","zh-TW":"垃圾逐漸增加並堆積在那裡。",ko:"쓰레기가 조금씩 늘어나 쌓이다.",es:"Los residuos aumentan poco a poco y se acumulan allí.",it:"I rifiuti aumentano gradualmente e si accumulano in quel luogo.",ne:"फोहोर बिस्तारै बढ्दै त्यहीँ थुप्रिनु।",my:"အမှိုက်များ တဖြည်းဖြည်း များလာပြီး ထိုနေရာတွင် စုပုံလာခြင်း။",be:"Odpady stopniowo przyrastają i gromadzą się w danym miejscu."},
  "資源として再利用できるよう回収に出す。": {fr:"Déposer un objet dans la filière de collecte afin qu’il soit recyclé.", en:"To put something out for collection so it can be recycled.",vi:"Đem đi thu gom để có thể tái sử dụng như một nguồn tài nguyên.","zh-CN":"交给回收部门，以便作为资源再利用。","zh-TW":"交給回收單位，以便作為資源再利用。",ko:"자원으로 재활용할 수 있도록 수거 장소에 내놓다.",es:"Entregar algo para su recogida y reutilización como recurso.",it:"Consegnare qualcosa alla raccolta affinché possa essere riutilizzato come risorsa.",ne:"स्रोतका रूपमा पुनः प्रयोग गर्न मिल्ने गरी संकलनका लागि दिनु।",my:"အရင်းအမြစ်အဖြစ် ပြန်လည်အသုံးပြုနိုင်ရန် စုဆောင်းရေးသို့ ပေးအပ်ခြင်း။",be:"Oddać coś do odbioru, aby można było ponownie wykorzystać to jako surowiec."},
  "必要のない物を捨てたり、手放したりする。": {fr:"Se débarrasser des objets dont on n’a plus besoin.", en:"To dispose of or get rid of things one no longer needs.",vi:"Vứt bỏ hoặc cho đi những thứ không còn cần thiết.","zh-CN":"丢弃或处理掉不需要的东西。","zh-TW":"丟棄或處理掉不需要的東西。",ko:"필요 없는 물건을 버리거나 처분하다.",es:"Tirar o desprenderse de las cosas que ya no se necesitan.",it:"Buttare o liberarsi delle cose che non servono più.",ne:"नचाहिने वस्तु फाल्नु वा त्याग्नु।",my:"မလိုအပ်သော ပစ္စည်းများကို စွန့်ပစ်ခြင်း သို့မဟုတ် လက်လွှတ်ခြင်း။",be:"Wyrzucić lub pozbyć się niepotrzebnych rzeczy."},
  "種類ごとにごみを分ける。": {fr:"Trier les déchets selon leur catégorie.", en:"To sort waste by type.",vi:"Phân loại rác theo từng loại.","zh-CN":"按种类分类垃圾。","zh-TW":"按種類分類垃圾。",ko:"쓰레기를 종류별로 분리하다.",es:"Separar los residuos según su tipo.",it:"Separare i rifiuti in base al tipo.",ne:"फोहोरलाई प्रकारअनुसार छुट्याउनु।",my:"အမှိုက်များကို အမျိုးအစားအလိုက် ခွဲခြားခြင်း။",be:"Segregować odpady według rodzaju."},
  "自治体が使用を定めているごみ袋。": {fr:"Sac poubelle dont l’utilisation est imposée par la municipalité.", en:"A rubbish bag whose use is required by the local authority.",vi:"Túi đựng rác theo quy định của chính quyền địa phương.","zh-CN":"地方政府规定使用的垃圾袋。","zh-TW":"地方政府規定使用的垃圾袋。",ko:"지자체가 사용을 지정한 쓰레기봉투.",es:"Bolsa de basura cuyo uso establece el municipio.",it:"Sacchetto per i rifiuti il cui uso è stabilito dal comune.",ne:"स्थानीय सरकारले प्रयोग गर्न तोकेको फोहोरको झोला।",my:"ဒေသန္တရအစိုးရက အသုံးပြုရန် သတ်မှတ်ထားသော အမှိုက်အိတ်။",be:"Worek na śmieci wymagany przez władze lokalne."},
  "ペットボトルの中を水で軽く洗う。": {fr:"Rincer légèrement l’intérieur d’une bouteille en plastique avec de l’eau.", en:"To lightly rinse the inside of a plastic bottle with water.",vi:"Tráng nhẹ bên trong chai nhựa bằng nước.","zh-CN":"用水简单冲洗塑料瓶内部。","zh-TW":"用水簡單沖洗塑膠瓶內部。",ko:"페트병 안을 물로 가볍게 씻다.",es:"Enjuagar ligeramente el interior de una botella de plástico con agua.",it:"Sciacquare leggermente l’interno di una bottiglia di plastica con acqua.",ne:"प्लास्टिक बोतलको भित्री भाग पानीले हल्का पखाल्नु।",my:"ပလတ်စတစ်ပုလင်းအတွင်းပိုင်းကို ရေဖြင့် အနည်းငယ် ဆေးကြောခြင်း။",be:"Lekko wypłukać wnętrze plastikowej butelki wodą."},
  "容器に付いた表示用の紙などを取り除く。": {fr:"Retirer l’étiquette ou le papier d’information fixé sur un contenant.", en:"To remove the label or information paper attached to a container.",vi:"Bóc bỏ nhãn hoặc giấy thông tin dán trên vật chứa.","zh-CN":"去除容器上贴着的标签等纸张。","zh-TW":"去除容器上貼著的標籤等紙張。",ko:"용기에 붙어 있는 표시용 종이나 라벨을 떼어 내다.",es:"Quitar la etiqueta u otro papel informativo pegado al recipiente.",it:"Rimuovere l’etichetta o il foglio informativo applicato al contenitore.",ne:"भाँडोमा टाँसिएको लेबल वा जानकारी भएको कागज हटाउनु।",my:"ဘူးတွင် ကပ်ထားသော အညွှန်းစာရွက် သို့မဟုတ် အချက်အလက်စာရွက်ကို ဖယ်ရှားခြင်း။",be:"Usunąć etykietę lub papier informacyjny przyklejony do pojemnika."},
  "粘着面のある小さな紙などを表面に付ける。": {fr:"Coller sur une surface une petite étiquette ou un papier adhésif.", en:"To attach a small adhesive label or piece of paper to a surface.",vi:"Dán một nhãn giấy nhỏ hoặc vật có mặt keo lên bề mặt.","zh-CN":"将带有黏性的标签纸等贴在表面上。","zh-TW":"將帶有黏性的標籤紙等貼在表面上。",ko:"접착면이 있는 작은 종이 등을 표면에 붙이다.",es:"Pegar en una superficie una pequeña etiqueta u otro papel adhesivo.",it:"Attaccare a una superficie una piccola etichetta o un foglio adesivo.",ne:"टाँसिने सतह भएको सानो कागज आदि सतहमा टाँस्नु।",my:"ကပ်နိုင်သော မျက်နှာပြင်ရှိသည့် စက္ကူအသေးစားကို မျက်နှာပြင်ပေါ် ကပ်ခြင်း။",be:"Przykleić do powierzchni mały papierowy element z warstwą klejącą."},
  "アルミニウム製の空き缶を押して平らにする。": {fr:"Aplatir une canette vide en aluminium en appuyant dessus.", en:"To crush an empty aluminium can flat.",vi:"Ép dẹt lon nhôm rỗng bằng cách ấn xuống.","zh-CN":"按压铝制空罐，使其变扁。","zh-TW":"按壓鋁製空罐，使其變扁。",ko:"알루미늄 빈 캔을 눌러 납작하게 만들다.",es:"Aplastar una lata vacía de aluminio presionándola.",it:"Schiacciare una lattina vuota di alluminio premendola.",ne:"खाली आल्मुनियमको क्यान थिचेर चेप्टो बनाउनु।",my:"အလူမီနီယံဘူးအလွတ်ကို ဖိ၍ ပြားအောင်လုပ်ခြင်း။",be:"Spłaszczyć pustą aluminiową puszkę, naciskając ją."},
  "使い終わった新聞を別の目的で再び使う。": {fr:"Réutiliser un journal déjà lu à un autre usage.", en:"To reuse a newspaper for another purpose after reading it.",vi:"Tái sử dụng tờ báo đã đọc cho mục đích khác.","zh-CN":"将看过的报纸再次用于其他用途。","zh-TW":"將看過的報紙再次用於其他用途。",ko:"다 읽은 신문을 다른 용도로 다시 사용하다.",es:"Volver a utilizar un periódico ya leído para otro fin.",it:"Riutilizzare un giornale già letto per un altro scopo.",ne:"पढिसकेको पत्रिकालाई अर्को प्रयोजनका लागि पुनः प्रयोग गर्नु।",my:"ဖတ်ပြီးသော သတင်းစာကို အခြားရည်ရွယ်ချက်ဖြင့် ပြန်လည်အသုံးပြုခြင်း။",be:"Ponownie wykorzystać przeczytaną gazetę do innego celu."},
  "水が容器や管の外へ漏れ出る。": {fr:"Se dit de l’eau qui s’échappe d’un récipient ou d’une canalisation.", en:"Water leaking out of a container or pipe.",vi:"Nước rò rỉ ra ngoài bình chứa hoặc đường ống.",zh-CN:"水从容器或管道中漏出来。",zh-TW:"水從容器或管線中漏出來。",ko:"물이 용기나 관 밖으로 새어 나오다.",es:"El agua se filtra y sale de un recipiente o una tubería.",it:"L’acqua fuoriesce da un recipiente o da una tubatura.",ne:"पानी भाँडो वा पाइपबाट बाहिर चुहिनु।",my:"ရေသည် ဘူး သို့မဟုတ် ပိုက်ထဲမှ အပြင်သို့ ယိုထွက်ခြင်း။",be:"Woda wycieka z pojemnika lub rury."},
  "水を外へ漏らしてしまう。": {fr:"Laisser échapper de l’eau hors d’un récipient ou d’une canalisation.", en:"To cause water to leak out of a container or pipe.",vi:"Để nước rò rỉ ra ngoài.",zh-CN:"使水漏到外面。",zh-TW:"使水漏到外面。",ko:"물을 밖으로 새게 하다.",es:"Dejar que el agua se salga o se filtre.",it:"Far fuoriuscire l’acqua da un contenitore o da una tubatura.",ne:"पानी बाहिर चुहिन दिनु।",my:"ရေကို အပြင်သို့ ယိုထွက်စေခြင်း။",be:"Spowodować wyciek wody na zewnątrz."},
  "秘密の情報が他人に知られてしまう。": {fr:"Se dit d’une information confidentielle qui finit par être connue d’autres personnes.", en:"Confidential information becoming known to other people.",vi:"Thông tin bí mật bị người khác biết được.",zh-CN:"秘密信息被别人知道。",zh-TW:"秘密資訊被別人知道。",ko:"비밀 정보가 다른 사람에게 알려지다.",es:"Una información confidencial llega a conocimiento de otras personas.",it:"Un’informazione riservata viene a conoscenza di altre persone.",ne:"गोप्य जानकारी अरूले थाहा पाउनु।",my:"လျှို့ဝှက်အချက်အလက်ကို အခြားသူများ သိရှိသွားခြင်း။",be:"Poufna informacja wychodzi na jaw."},
  "秘密を他人に話してしまう。": {fr:"Révéler une information confidentielle à quelqu’un.", en:"To let a secret slip to someone.",vi:"Lỡ tiết lộ bí mật cho người khác.",zh-CN:"把秘密告诉别人。",zh-TW:"把秘密告訴別人。",ko:"비밀을 다른 사람에게 말해 버리다.",es:"Revelar un secreto a otra persona.",it:"Rivelare un segreto a qualcun altro.",ne:"अरूलाई गोप्य कुरा बताइदिनु।",my:"လျှို့ဝှက်ချက်ကို အခြားသူအား ပြောပြမိခြင်း။",be:"Wygadać komuś sekret."},
  "液体などが容器から外に出てしまう。": {fr:"Se dit d’un liquide qui déborde ou sort de son contenant.", en:"A liquid spilling or overflowing out of its container.",vi:"Chất lỏng tràn hoặc chảy ra khỏi vật chứa.",zh-CN:"液体等从容器中流到外面。",zh-TW:"液體等從容器中流到外面。",ko:"액체 등이 용기 밖으로 흘러나오다.",es:"Un líquido se derrama o sale de su recipiente.",it:"Un liquido fuoriesce o trabocca dal suo contenitore.",ne:"तरल पदार्थ भाँडोबाट बाहिर पोखिनु।",my:"အရည်သည် ဘူးထဲမှ အပြင်သို့ ဖိတ်ကျခြင်း။",be:"Ciecz wylewa się z pojemnika."},
  "訪問してきた人を歓迎する表現。": {fr:"Expression utilisée pour souhaiter la bienvenue à une personne qui vient rendre visite.", en:"An expression used to welcome someone who has come to visit.",vi:"Cách nói dùng để chào đón người đến thăm.",zh-CN:"欢迎来访者时使用的表达。",zh-TW:"歡迎來訪者時使用的說法。",ko:"방문한 사람을 환영하는 표현.",es:"Expresión para dar la bienvenida a alguien que viene de visita.",it:"Espressione usata per dare il benvenuto a chi viene in visita.",ne:"भेट्न आएको व्यक्तिलाई स्वागत गर्दा प्रयोग गरिने अभिव्यक्ति।",my:"လာရောက်လည်ပတ်သူကို ကြိုဆိုရာတွင် သုံးသော အသုံးအနှုန်း။",be:"Wyrażenie używane na powitanie osoby przybyłej z wizytą."},
  "家に招いた人に、部屋へ入るよう勧める表現。": {fr:"Expression invitant poliment une personne reçue chez soi à entrer.", en:"A polite expression inviting a guest into one's home.",vi:"Cách nói lịch sự mời khách được đón tại nhà vào phòng.",zh-CN:"礼貌地邀请来家里的客人进屋时使用的表达。",zh-TW:"禮貌地邀請來家裡的客人進屋時使用的說法。",ko:"집에 초대한 손님에게 방으로 들어오라고 권하는 표현.",es:"Expresión cortés para invitar a entrar a alguien recibido en casa.",it:"Espressione cortese per invitare a entrare un ospite accolto in casa.",ne:"घरमा निम्त्याइएको पाहुनालाई भित्र आउन आग्रह गर्ने अभिव्यक्ति।",my:"အိမ်သို့ ဖိတ်ခေါ်ထားသော ဧည့်သည်ကို အခန်းထဲဝင်ရန် ယဉ်ကျေးစွာ ဖိတ်ခေါ်သော အသုံးအနှုန်း။",be:"Uprzejme wyrażenie zachęcające gościa do wejścia do domu."},
  "人の家を訪問するときに言う挨拶。": {fr:"Formule de politesse prononcée lorsqu’on entre chez quelqu’un.", en:"A greeting said when entering someone else's home.",vi:"Lời chào nói khi đến thăm nhà người khác.",zh-CN:"拜访别人家时说的问候语。",zh-TW:"拜訪別人家時說的問候語。",ko:"남의 집을 방문할 때 하는 인사.",es:"Saludo que se dice al visitar la casa de otra persona.",it:"Saluto pronunciato quando si entra in casa di un’altra persona.",ne:"अरूको घरमा जाँदा भनिने अभिवादन।",my:"အခြားသူ၏အိမ်သို့ လာရောက်လည်ပတ်သည့်အခါ ပြောသော နှုတ်ဆက်စကား။",be:"Powitanie wypowiadane podczas wizyty w czyimś domu."},
  "長い間会っていなかった相手に使う丁寧な挨拶。": {fr:"Salutation polie adressée à une personne que l’on n’a pas vue depuis longtemps.", en:"A polite greeting for someone one has not seen for a long time.",vi:"Lời chào lịch sự dùng với người đã lâu không gặp.",zh-CN:"对很久没见的人使用的礼貌问候语。",zh-TW:"對很久沒見的人使用的禮貌問候語。",ko:"오랫동안 만나지 못했던 사람에게 쓰는 정중한 인사.",es:"Saludo cortés dirigido a alguien a quien no se ha visto durante mucho tiempo.",it:"Saluto cortese rivolto a una persona che non si vede da molto tempo.",ne:"लामो समयदेखि नभेटेको व्यक्तिलाई गरिने विनम्र अभिवादन।",my:"အချိန်ကြာမြင့်စွာ မတွေ့ခဲ့ရသူအား ပြောသော ယဉ်ကျေးသည့် နှုတ်ဆက်စကား။",be:"Uprzejme powitanie osoby, której nie widziało się od dawna."},
  "久しぶりに会った相手の健康や近況を尋ねる表現。": {fr:"Expression servant à demander à une personne que l’on retrouve après longtemps comment elle va.", en:"An expression used to ask how someone has been after a long time apart.",vi:"Cách nói hỏi thăm sức khỏe và tình hình gần đây của người lâu ngày mới gặp.",zh-CN:"询问久未见面的对方身体状况和近况的表达。",zh-TW:"詢問久未見面的對方健康狀況和近況的說法。",ko:"오랜만에 만난 상대의 건강이나 근황을 묻는 표현.",es:"Expresión para preguntar por la salud y las novedades de alguien a quien se vuelve a ver después de mucho tiempo.",it:"Espressione per chiedere della salute e delle novità di una persona che si rivede dopo tanto tempo.",ne:"धेरै समयपछि भेटिएको व्यक्तिको स्वास्थ्य वा हालखबर सोध्ने अभिव्यक्ति।",my:"အချိန်ကြာပြီးမှ ပြန်တွေ့သူ၏ ကျန်းမာရေးနှင့် လတ်တလောအခြေအနေကို မေးမြန်းသော အသုံးအနှုန်း။",be:"Wyrażenie służące do zapytania o zdrowie i samopoczucie osoby spotkanej po długim czasie."},
  "相手の気遣いに対し、元気であると丁寧に答える表現。": {fr:"Réponse polie indiquant que l’on va bien, en remerciant l’autre de son attention.", en:"A polite reply saying one is well and thanking the other person for asking.",vi:"Cách đáp lịch sự rằng mình vẫn khỏe để cảm ơn sự quan tâm của đối phương.",zh-CN:"礼貌地回答自己很好，并感谢对方关心的表达。",zh-TW:"禮貌地回答自己很好，並感謝對方關心的說法。",ko:"상대의 배려에 대해 건강하게 잘 지낸다고 정중히 답하는 표현.",es:"Expresión cortés para responder que uno está bien y agradecer el interés de la otra persona.",it:"Espressione cortese per rispondere che si sta bene e ringraziare per l’interessamento.",ne:"अर्काको चासोप्रति आफू सन्चै रहेको विनम्र जवाफ दिने अभिव्यक्ति।",my:"တစ်ဖက်လူ၏ စိတ်ပူပန်ပေးမှုကို တုံ့ပြန်၍ မိမိကျန်းမာကြောင်း ယဉ်ကျေးစွာ ဖြေဆိုသော အသုံးအနှုန်း။",be:"Uprzejma odpowiedź informująca, że wszystko w porządku, z podziękowaniem za troskę."},
  "贈り物を渡すときに、へりくだって添える表現。": {fr:"Formule humble que l’on ajoute en offrant un cadeau.", en:"A humble expression used when presenting a gift.",vi:"Cách nói khiêm nhường dùng kèm lúc trao quà.",zh-CN:"赠送礼物时谦逊地附带使用的表达。",zh-TW:"贈送禮物時謙遜地附帶使用的說法。",ko:"선물을 건넬 때 겸손하게 덧붙이는 표현.",es:"Expresión humilde que se añade al entregar un regalo.",it:"Espressione umile che si accompagna alla consegna di un regalo.",ne:"उपहार दिँदा नम्रतापूर्वक भनिने अभिव्यक्ति।",my:"လက်ဆောင်ပေးသည့်အခါ နှိမ့်ချစွာ ထည့်ပြောသော အသုံးအနှုန်း။",be:"Skromne wyrażenie dodawane przy wręczaniu prezentu."},
  "感謝を伝える基本的な表現。": {fr:"Expression courante permettant d’exprimer sa gratitude.", en:"A basic expression used to show gratitude.",vi:"Cách diễn đạt cơ bản để bày tỏ lòng biết ơn.",zh-CN:"表达感谢的基本说法。",zh-TW:"表達感謝的基本說法。",ko:"감사를 전하는 기본적인 표현.",es:"Expresión básica para expresar agradecimiento.",it:"Espressione fondamentale per esprimere gratitudine.",ne:"कृतज्ञता व्यक्त गर्ने आधारभूत अभिव्यक्ति।",my:"ကျေးဇူးတင်ကြောင်း ဖော်ပြသည့် အခြေခံအသုံးအနှုန်း။",be:"Podstawowe wyrażenie służące do okazania wdzięczności."},
  "相手の好意を受けて、気兼ねせずに食べると伝える表現。": {fr:"Expression indiquant que l’on accepte volontiers de manger ce que l’on nous offre.", en:"An expression indicating that one will gladly accept and eat what is offered.",vi:"Cách nói cho biết mình vui vẻ nhận lời và sẽ ăn món được mời mà không ngại ngùng.",zh-CN:"接受对方的好意，并表示会不客气地享用食物的表达。",zh-TW:"接受對方的好意，並表示會不客氣地享用食物的說法。",ko:"상대의 호의를 받아 부담 없이 먹겠다고 전하는 표현.",es:"Expresión para aceptar amablemente lo que alguien ofrece y decir que se comerá sin reparos.",it:"Espressione per accettare volentieri ciò che viene offerto e dire che si mangerà senza formalità.",ne:"अर्काको सद्भाव स्वीकार गरी अप्ठ्यारो नमानी खाने बताउने अभिव्यक्ति।",my:"တစ်ဖက်လူ၏ စေတနာကို လက်ခံပြီး အားနာမနေဘဲ စားမည်ဟု ပြောသော အသုံးအနှုန်း။",be:"Wyrażenie oznaczające przyjęcie poczęstunku i zapewnienie, że zje się bez skrępowania."},
  "食事を急がず楽しんで食べるよう勧める丁寧な表現。": {fr:"Formule polie invitant quelqu’un à savourer son repas sans se presser.", en:"A polite expression inviting someone to enjoy their meal without rushing.",vi:"Cách nói lịch sự khuyên ai đó thưởng thức bữa ăn thong thả, không vội vàng.",zh-CN:"礼貌地劝对方不要着急、慢慢享用饭菜的表达。",zh-TW:"禮貌地勸對方不要著急、慢慢享用餐點的說法。",ko:"식사를 서두르지 말고 즐기며 먹으라고 권하는 정중한 표현.",es:"Expresión cortés para animar a alguien a disfrutar de la comida sin prisa.",it:"Espressione cortese per invitare qualcuno a gustare il pasto senza fretta.",ne:"हतार नगरी खाना रमाइलोसँग खान आग्रह गर्ने विनम्र अभिव्यक्ति।",my:"အလျင်မလိုဘဲ အစားအစာကို အရသာခံစား၍ စားရန် ယဉ်ကျေးစွာ တိုက်တွန်းသော အသုံးအနှုန်း။",be:"Uprzejme wyrażenie zachęcające do spokojnego delektowania się posiłkiem."},
  "友人に自宅へ来てもらう。": {fr:"Inviter un ami à venir chez soi.", en:"To invite a friend to one's home.",vi:"Mời bạn bè đến nhà mình.",zh-CN:"邀请朋友来自己家。",zh-TW:"邀請朋友來自己家。",ko:"친구를 자기 집에 오게 하다.",es:"Invitar a un amigo a venir a casa.",it:"Invitare un amico a casa propria.",ne:"साथीलाई आफ्नो घरमा बोलाउनु।",my:"သူငယ်ချင်းကို မိမိအိမ်သို့ လာရန် ဖိတ်ခေါ်ခြင်း။",be:"Zaprosić przyjaciela do siebie do domu."},
  "座ったときに快適に感じるソファー。": {fr:"Canapé sur lequel on est confortablement assis.", en:"A sofa that feels comfortable to sit on.",vi:"Ghế sofa tạo cảm giác thoải mái khi ngồi.",zh-CN:"坐上去感觉舒适的沙发。",zh-TW:"坐上去感覺舒適的沙發。",ko:"앉았을 때 편안하게 느껴지는 소파.",es:"Sofá en el que uno se siente cómodo al sentarse.",it:"Divano sul quale ci si sente comodi quando si è seduti.",ne:"बस्दा आरामदायी महसुस हुने सोफा।",my:"ထိုင်သည့်အခါ သက်သောင့်သက်သာရှိသော ဆိုဖာ။",be:"Sofa, na której wygodnie się siedzi."},
  "寝たときに快適に感じるベッド。": {fr:"Lit sur lequel on dort confortablement.", en:"A bed that feels comfortable to sleep in.",vi:"Giường tạo cảm giác thoải mái khi nằm ngủ.",zh-CN:"躺上去感觉舒适的床。",zh-TW:"躺上去感覺舒適的床。",ko:"누웠을 때 편안하게 느껴지는 침대.",es:"Cama en la que uno se siente cómodo al acostarse.",it:"Letto sul quale ci si sente comodi quando ci si sdraia.",ne:"सुत्दा आरामदायी महसुस हुने ओछ्यान।",my:"လှဲအိပ်သည့်အခါ သက်သောင့်သက်သာရှိသော အိပ်ရာ။",be:"Łóżko, na którym wygodnie się leży."},
  "その場所にいると快適で落ち着ける家。": {fr:"Maison dans laquelle on se sent bien et détendu.", en:"A home in which one feels comfortable and at ease.",vi:"Ngôi nhà khiến người ở cảm thấy thoải mái và thư thái.",zh-CN:"待在其中会感到舒适、安心的家。",zh-TW:"待在其中會感到舒適、安心的家。",ko:"그곳에 있으면 편안하고 마음이 놓이는 집.",es:"Casa en la que uno se siente cómodo y tranquilo.",it:"Casa in cui ci si sente a proprio agio e rilassati.",ne:"त्यहाँ हुँदा आराम र शान्ति महसुस हुने घर।",my:"ထိုနေရာတွင် နေထိုင်ရသည့်အခါ သက်သောင့်သက်သာနှင့် စိတ်အေးချမ်းမှုရသော အိမ်။",be:"Dom, w którym człowiek czuje się komfortowo i spokojnie."},
  "外へ出ず、自宅で時間を使う。": {fr:"Passer du temps chez soi sans sortir.", en:"To spend time at home rather than going out.",vi:"Dành thời gian ở nhà mà không ra ngoài.",zh-CN:"不出门，在自己家里度过时间。",zh-TW:"不出門，在自己家裡度過時間。",ko:"밖에 나가지 않고 집에서 시간을 보내다.",es:"Pasar tiempo en casa sin salir.",it:"Trascorrere del tempo a casa senza uscire.",ne:"बाहिर नगई घरमै समय बिताउनु।",my:"အပြင်မထွက်ဘဲ အိမ်တွင် အချိန်ကုန်ဆုံးခြင်း။",be:"Spędzać czas w domu, nie wychodząc na zewnątrz."},
  "急がず、落ち着いて時間を過ごす。": {fr:"Prendre son temps et passer un moment tranquillement.", en:"To take one's time and spend time calmly.",vi:"Dành thời gian một cách bình tĩnh, không vội vàng.",zh-CN:"不着急，悠闲地度过时间。",zh-TW:"不著急，悠閒地度過時間。",ko:"서두르지 않고 차분하게 시간을 보내다.",es:"Pasar el tiempo con tranquilidad y sin prisas.",it:"Trascorrere il tempo con calma e senza fretta.",ne:"हतार नगरी शान्तसँग समय बिताउनु।",my:"မလောမပင် အေးအေးဆေးဆေး အချိန်ကုန်ဆုံးခြင်း။",be:"Spędzać czas spokojnie, bez pośpiechu."},
  "気持ちに余裕を持って、ゆったり過ごす。": {fr:"Passer un moment sans stress, à son rythme et sans se presser.", en:"To relax and take things easy, without feeling rushed.",vi:"Thư thả tận hưởng thời gian với tâm trạng thoải mái, không căng thẳng.",zh-CN:"心情从容地悠闲度过时光。",zh-TW:"心情從容地悠閒度過時光。",ko:"마음의 여유를 가지고 느긋하게 지내다.",es:"Disfrutar del tiempo con calma y sin sentirse presionado.",it:"Trascorrere il tempo con serenità e senza fretta.",ne:"मनमा फुर्सद राखेर आरामसँग समय बिताउनु।",my:"စိတ်အေးလက်အေးဖြင့် အေးအေးဆေးဆေး အချိန်ကုန်ဆုံးခြင်း။",be:"Spędzać czas swobodnie, bez napięcia i pośpiechu."},
  "緊張を解いて、リラックスする。": {fr:"Se détendre en relâchant la tension.", en:"To unwind and relax.",vi:"Thư giãn bằng cách giải tỏa căng thẳng.",zh-CN:"消除紧张，放松下来。",zh-TW:"消除緊張，放鬆下來。",ko:"긴장을 풀고 편안하게 쉬다.",es:"Liberarse de la tensión y relajarse.",it:"Sciogliere la tensione e rilassarsi.",ne:"तनाव हटाएर आराम गर्नु।",my:"တင်းမာမှုကို ဖြေလျှော့ပြီး အနားယူခြင်း။",be:"Rozluźnić napięcie i odpocząć."},
  "不便や不快さが少ない状態で生活する。": {fr:"Vivre dans de bonnes conditions, avec peu de désagréments ou d’inconfort.", en:"To live comfortably, with little inconvenience or discomfort.",vi:"Sống trong điều kiện ít bất tiện và khó chịu.",zh-CN:"在不太不方便、不难受的状态下生活。",zh-TW:"在不太不方便、不難受的狀態下生活。",ko:"불편함이나 불쾌함이 적은 상태로 생활하다.",es:"Vivir en condiciones con pocas molestias o incomodidades.",it:"Vivere in condizioni con pochi disagi o fastidi.",ne:"असुविधा वा असहजता कम भएको अवस्थामा जीवन बिताउनु।",my:"အဆင်မပြေမှုနှင့် မသက်မသာဖြစ်မှု နည်းပါးသော အခြေအနေတွင် နေထိုင်ခြင်း။",be:"Żyć w warunkach, w których jest niewiele niedogodności i dyskomfortu."},
  "通常の価格の半分で販売する特売。": {fr:"Promotion durant laquelle un article est vendu à la moitié de son prix habituel.", en:"A sale in which an item is sold for half its usual price.",vi:"Đợt giảm giá bán sản phẩm với một nửa giá thông thường.",zh-CN:"以通常价格的一半出售商品的特价促销。",zh-TW:"以通常價格的一半販售商品的特價促銷。",ko:"정상 가격의 절반으로 판매하는 특가 행사.",es:"Oferta especial en la que se vende algo a mitad de su precio habitual.",it:"Offerta speciale in cui un prodotto viene venduto a metà del prezzo abituale.",ne:"सामान्य मूल्यको आधा मूल्यमा बेचिने विशेष बिक्री।",my:"ပုံမှန်ဈေးနှုန်း၏ တစ်ဝက်ဖြင့် ရောင်းချသော အထူးလျှော့ဈေး။",be:"Wyprzedaż, podczas której produkt kosztuje połowę zwykłej ceny."},
  "高すぎず、買いやすい価格。": {fr:"Prix raisonnable, qui reste abordable.", en:"A reasonable, affordable price.",vi:"Mức giá không quá cao, dễ mua.",zh-CN:"不太贵、容易购买的价格。",zh-TW:"不太貴、容易購買的價格。",ko:"너무 비싸지 않아 사기 쉬운 가격.",es:"Precio asequible, que no es demasiado alto.",it:"Prezzo accessibile, non troppo elevato.",ne:"धेरै महँगो नभएको र किन्न सजिलो मूल्य।",my:"အလွန်ဈေးမကြီးဘဲ ဝယ်ယူရလွယ်ကူသော ဈေးနှုန်း။",be:"Cena przystępna, niezbyt wysoka."},
  "掃除や洗濯、料理など家庭内の仕事をする。": {fr:"Effectuer les tâches domestiques comme le ménage, la lessive ou la cuisine.", en:"To do household chores such as cleaning, laundry, and cooking.",vi:"Làm các công việc nhà như dọn dẹp, giặt giũ và nấu ăn.",zh-CN:"做打扫、洗衣、做饭等家务。",zh-TW:"做打掃、洗衣、煮飯等家事。",ko:"청소, 빨래, 요리 등 집안일을 하다.",es:"Hacer las tareas domésticas, como limpiar, lavar la ropa y cocinar.",it:"Svolgere le faccende domestiche, come pulire, fare il bucato e cucinare.",ne:"घर सफा गर्ने, लुगा धुने र खाना पकाउने जस्ता घरायसी काम गर्नु।",my:"သန့်ရှင်းရေး၊ အဝတ်လျှော်ခြင်း၊ ချက်ပြုတ်ခြင်း စသည့် အိမ်မှုကိစ္စများ လုပ်ဆောင်ခြင်း။",be:"Wykonywać prace domowe, takie jak sprzątanie, pranie i gotowanie."},
  "食事の後、テーブルの上の物を整理する。": {fr:"Ranger ce qui se trouve sur la table après le repas.", en:"To clear and tidy the table after a meal.",vi:"Dọn dẹp những thứ trên bàn sau bữa ăn.",zh-CN:"饭后收拾桌上的东西。",zh-TW:"飯後整理桌上的東西。",ko:"식사 후 식탁 위의 물건을 정리하다.",es:"Recoger y ordenar las cosas de la mesa después de comer.",it:"Riordinare le cose sul tavolo dopo il pasto.",ne:"खाना खाइसकेपछि टेबलमाथिका सामान मिलाउनु।",my:"အစာစားပြီးနောက် စားပွဲပေါ်ရှိ ပစ္စည်းများကို သိမ်းဆည်းခြင်း။",be:"Posprzątać rzeczy ze stołu po posiłku."},
  "食べ物の汚れが付いた皿や茶碗など。": {fr:"Assiettes, bols et autres ustensiles portant des restes ou des traces de nourriture.", en:"Plates, bowls, and other dishes with food residue on them.",vi:"Đĩa, bát và đồ dùng khác còn dính thức ăn.",zh-CN:"沾有食物污渍的盘子、碗等餐具。",zh-TW:"沾有食物污漬的盤子、碗等餐具。",ko:"음식물 찌꺼기가 묻은 접시나 밥그릇 등.",es:"Platos, cuencos y otros utensilios con restos de comida.",it:"Piatti, ciotole e altre stoviglie sporchi di residui di cibo.",ne:"खानाको दाग वा अवशेष लागेको थाल, कचौरा आदि।",my:"အစားအစာအကြွင်းအကျန် ကပ်နေသော ပန်းကန်၊ ခွက် စသည်တို့။",be:"Talerze, miski i inne naczynia z resztkami jedzenia."},
  "子どもを育てる。": {fr:"Élever un enfant.", en:"To raise a child.",vi:"Nuôi dạy trẻ em.",zh-CN:"养育孩子。",zh-TW:"養育孩子。",ko:"아이를 기르다.",es:"Criar a un niño.",it:"Crescere un bambino.",ne:"बच्चा हुर्काउनु।",my:"ကလေးကို ပြုစုပျိုးထောင်ခြင်း။",be:"Wychowywać dziecko."},
  "子どもを愛情を持って大切にする。": {fr:"Traiter un enfant avec affection et attention.", en:"To cherish and care for a child affectionately.",vi:"Yêu thương và chăm sóc trẻ chu đáo.",zh-CN:"充满爱意地疼爱和照顾孩子。",zh-TW:"充滿愛意地疼愛和照顧孩子。",ko:"아이를 사랑으로 소중히 돌보다.",es:"Cuidar y tratar a un niño con cariño.",it:"Prendersi cura di un bambino con affetto.",ne:"बच्चालाई माया र स्नेहका साथ हेरचाह गर्नु।",my:"ကလေးကို ချစ်ခင်ကြင်နာစွာ တန်ဖိုးထားစောင့်ရှောက်ခြင်း။",be:"Otaczać dziecko miłością i troską."},
  "必要以上にわがままを許してしまう。": {fr:"Céder excessivement aux caprices de quelqu’un, notamment d’un enfant.", en:"To indulge someone's whims excessively, especially a child's.",vi:"Chiều theo tính đòi hỏi của ai đó quá mức cần thiết.",zh-CN:"过分纵容别人的任性。",zh-TW:"過分縱容別人的任性。",ko:"필요 이상으로 제멋대로 행동하는 것을 받아 주다.",es:"Consentir los caprichos de alguien más de lo necesario.",it:"Assecondare i capricci di qualcuno più del dovuto.",ne:"आवश्यकताभन्दा बढी कसैको जिद्दी वा मनपरी सहनु।",my:"လိုအပ်သည်ထက် ပို၍ တစ်ဖက်လူ၏ အလိုလိုက်မှုကို ခွင့်ပြုခြင်း။",be:"Nadmiernie pobłażać czyimś zachciankom."},
  "子どもに生活上の規則や礼儀を教える。": {fr:"Apprendre à un enfant les règles de vie et les bonnes manières.", en:"To teach a child rules of conduct and good manners.",vi:"Dạy trẻ các quy tắc sinh hoạt và phép lịch sự.",zh-CN:"教孩子生活规则和礼貌礼节。",zh-TW:"教孩子生活規則和禮貌禮節。",ko:"아이에게 생활 규칙과 예절을 가르치다.",es:"Enseñar a un niño las normas de convivencia y los buenos modales.",it:"Insegnare a un bambino le regole di vita e le buone maniere.",ne:"बच्चालाई जीवनका नियम र शिष्टाचार सिकाउनु।",my:"ကလေးအား နေထိုင်မှုစည်းကမ်းများနှင့် ယဉ်ကျေးမှုကို သင်ကြားပေးခြင်း။",be:"Uczyć dziecko zasad życia codziennego i dobrych manier."},
  "尻を手などで打つ。": {fr:"Frapper les fesses avec la main ou un autre objet.", en:"To hit someone's buttocks with a hand or another object.",vi:"Đánh vào mông bằng tay hoặc vật khác.",zh-CN:"用手等拍打臀部。",zh-TW:"用手等拍打臀部。",ko:"엉덩이를 손 등으로 때리다.",es:"Golpear las nalgas con la mano u otro objeto.",it:"Colpire il sedere con la mano o un altro oggetto.",ne:"हात वा अन्य वस्तुले नितम्बमा हिर्काउनु।",my:"လက် သို့မဟုတ် အခြားပစ္စည်းဖြင့် တင်ပါးကို ရိုက်ခြင်း။",be:"Uderzyć kogoś w pośladki ręką lub innym przedmiotem."},
  "していることをやめる。": {fr:"Cesser ce que l’on est en train de faire.", en:"To stop doing what one is doing.",vi:"Ngừng việc đang làm.",zh-CN:"停止正在做的事情。",zh-TW:"停止正在做的事情。",ko:"하고 있는 일을 그만두다.",es:"Dejar de hacer lo que se está haciendo.",it:"Smettere di fare ciò che si sta facendo.",ne:"गरिरहेको काम रोक्नु।",my:"လုပ်နေသောအရာကို ရပ်တန့်ခြင်း။",be:"Przestać robić to, co się robi."},
  "おなかに子どもを宿す。": {fr:"Porter un enfant dans son ventre ; être enceinte.", en:"To conceive and carry a child; to become pregnant.",vi:"Mang thai; có em bé trong bụng.",zh-CN:"怀上孩子；怀孕。",zh-TW:"懷上孩子；懷孕。",ko:"아이를 배다.",es:"Quedarse embarazada; llevar un hijo en el vientre.",it:"Aspettare un bambino; essere incinta.",ne:"गर्भमा बच्चा धारण गर्नु।",my:"ကိုယ်ဝန်ဆောင်ခြင်း။",be:"Zajść w ciążę; nosić dziecko w łonie."},
  "母親が赤ちゃんを出産する。": {fr:"Mettre un bébé au monde.", en:"For a mother to give birth to a baby.",vi:"Người mẹ sinh em bé.",zh-CN:"母亲生下婴儿。",zh-TW:"母親生下嬰兒。",ko:"어머니가 아기를 낳다.",es:"Una madre da a luz a un bebé.",it:"Una madre dà alla luce un bambino.",ne:"आमाले बच्चा जन्माउनु।",my:"မိခင်က ကလေးမွေးဖွားခြင်း။",be:"Matka rodzi dziecko."},
  "赤ちゃんを背中に乗せて抱える。": {fr:"Porter un bébé sur son dos.", en:"To carry a baby on one's back.",vi:"Cõng em bé trên lưng.",zh-CN:"把婴儿背在背上。",zh-TW:"把嬰兒背在背上。",ko:"아기를 등에 업다.",es:"Llevar a un bebé a la espalda.",it:"Portare un neonato sulla schiena.",ne:"बच्चालाई ढाडमा बोकेर राख्नु।",my:"ကလေးကို ကျောပေါ်တွင် ပိုးထားခြင်း။",be:"Nosić niemowlę na plecach."},
  "赤ちゃんのおむつを新しいものにする。": {fr:"Remplacer la couche d’un bébé par une couche propre.", en:"To change a baby's diaper for a clean one.",vi:"Thay tã sạch cho em bé.",zh-CN:"给婴儿换上新的尿布。",zh-TW:"幫嬰兒換上新的尿布。",ko:"아기의 기저귀를 새것으로 갈다.",es:"Cambiar el pañal del bebé por uno limpio.",it:"Cambiare il pannolino del bambino con uno pulito.",ne:"बच्चाको पुरानो न्यापी फेरेर नयाँ लगाउनु।",my:"ကလေး၏ ဒိုင်ပါကို အသစ်လဲပေးခြင်း။",be:"Zmienić dziecku pieluchę na czystą."},
  "赤ちゃんにおむつを付ける。": {fr:"Mettre une couche à un bébé.", en:"To put a diaper on a baby.",vi:"Mặc tã cho em bé.",zh-CN:"给婴儿穿上尿布。",zh-TW:"幫嬰兒穿上尿布。",ko:"아기에게 기저귀를 채우다.",es:"Ponerle un pañal al bebé.",it:"Mettere il pannolino al bambino.",ne:"बच्चालाई न्यापी लगाइदिनु।",my:"ကလေးကို ဒိုင်ပါဝတ်ပေးခြင်း။",be:"Założyć dziecku pieluchę."},
  "食事を作ることなど、台所で行う仕事。": {fr:"Travaux effectués dans la cuisine, notamment la préparation des repas.", en:"Kitchen work, including preparing meals.",vi:"Công việc trong bếp như chuẩn bị bữa ăn.",zh-CN:"在厨房进行的工作，例如做饭。",zh-TW:"在廚房進行的工作，例如煮飯。",ko:"식사를 만드는 일 등 부엌에서 하는 일.",es:"Trabajos que se realizan en la cocina, como preparar la comida.",it:"Lavori svolti in cucina, come preparare i pasti.",ne:"खाना पकाउने जस्ता भान्सामा गरिने काम।",my:"အစားအစာပြင်ဆင်ချက်ပြုတ်ခြင်းကဲ့သို့ မီးဖိုချောင်တွင် လုပ်ဆောင်သော အလုပ်များ။",be:"Prace wykonywane w kuchni, takie jak przygotowywanie posiłków."},
  "食器を台所のシンクまで運ぶ。": {fr:"Apporter la vaisselle jusqu’à l’évier de la cuisine.", en:"To carry the dishes to the kitchen sink.",vi:"Mang bát đĩa đến bồn rửa trong bếp.",zh-CN:"把餐具拿到厨房的水槽边。",zh-TW:"把餐具拿到廚房的水槽旁。",ko:"식기를 부엌 싱크대까지 나르다.",es:"Llevar los platos y utensilios hasta el fregadero de la cocina.",it:"Portare le stoviglie fino al lavello della cucina.",ne:"भाँडाकुँडा भान्साको सिङ्कसम्म लैजानु।",my:"ပန်းကန်ခွက်ယောက်များကို မီးဖိုချောင်ရှိ စင့်ခ်သို့ သယ်သွားခြင်း။",be:"Zanieść naczynia do zlewu w kuchni."},
  "子どもを育て、世話をすること。": {fr:"Fait d’élever un enfant et de s’en occuper au quotidien.", en:"The act of raising and caring for a child.",vi:"Việc nuôi dạy và chăm sóc trẻ em.",zh-CN:"养育和照顾孩子。",zh-TW:"養育和照顧孩子。",ko:"아이를 키우고 돌보는 것.",es:"El acto de criar y cuidar a un niño.",it:"L’atto di crescere e accudire un bambino.",ne:"बच्चा हुर्काउने र हेरचाह गर्ने काम।",my:"ကလေးကို ပြုစုပျိုးထောင်ပြီး စောင့်ရှောက်ခြင်း။",be:"Wychowywanie i opiekowanie się dzieckiem."},
  "子どもが親などに頼り、わがままを言ったり寄り添ったりする。": {fr:"Se dit d’un enfant qui recherche l’attention et la proximité d’un parent, parfois en faisant des caprices.", en:"A child seeking a parent's affection and attention, sometimes by acting clingy or demanding.",vi:"Trẻ bám lấy cha mẹ hoặc người thân, làm nũng hoặc tìm cách ở gần họ.",zh-CN:"孩子依赖父母等人，撒娇或黏着对方。",zh-TW:"孩子依賴父母等人，撒嬌或黏著對方。",ko:"아이가 부모 등에게 의지해 어리광을 부리거나 곁에 붙어 있으려 하다.",es:"Un niño busca la atención y cercanía de sus padres, a veces con mimos o exigencias.",it:"Un bambino cerca l’attenzione e la vicinanza dei genitori, talvolta facendo i capricci.",ne:"बच्चाले अभिभावकमा भर परी लाडिने वा नजिकै टाँसिएर बस्ने।",my:"ကလေးက မိဘစသည်တို့ကို မှီခို၍ နွဲ့ဆိုးခြင်း သို့မဟုတ် အနားတွင် ကပ်နေခြင်း။",be:"Dziecko szuka bliskości rodzica, bywa przylepne lub zachowuje się kapryśnie."},
  "礼儀や生活習慣を身につけさせること。": {fr:"Action d’inculquer à un enfant les bonnes manières et les habitudes de vie.", en:"Teaching someone manners and everyday habits.",vi:"Việc rèn luyện cho trẻ phép lịch sự và thói quen sinh hoạt.",zh-CN:"让孩子养成礼貌和生活习惯。",zh-TW:"讓孩子養成禮貌和生活習慣。",ko:"예절이나 생활 습관을 몸에 익히게 하는 것.",es:"Enseñar a alguien buenos modales y hábitos cotidianos.",it:"Wychowywać w zakresie dobrych manier i codziennych nawyków.",ne:"शिष्टाचार र जीवनशैलीका बानीहरू सिकाउनु।",my:"ယဉ်ကျေးမှုနှင့် နေ့စဉ်နေထိုင်မှုအလေ့အကျင့်များကို သင်ကြားပေးခြင်း။",be:"Wyrabianie w kimś dobrych manier i codziennych nawyków."},
  "人や動物が母親の体から出てくる。": {fr:"Venir au monde, pour un être humain ou un animal.", en:"For a person or animal to be born.",vi:"Con người hoặc động vật chào đời từ cơ thể người mẹ.",zh-CN:"人或动物从母体中出生。",zh-TW:"人或動物從母體中出生。",ko:"사람이나 동물이 어머니의 몸에서 태어나다.",es:"Una persona o un animal viene al mundo del cuerpo de su madre.",it:"Una persona o un animale viene al mondo dal corpo della madre.",ne:"मानिस वा जनावर आमाको शरीरबाट जन्मनु।",my:"လူ သို့မဟုတ် တိရစ္ဆာန်သည် မိခင်၏ ခန္ဓာကိုယ်မှ မွေးဖွားလာခြင်း။",be:"Człowiek lub zwierzę przychodzi na świat z ciała matki."},
  "赤ちゃんなどを腕の中に抱える。": {fr:"Tenir un bébé ou une autre personne dans ses bras.", en:"To hold a baby or someone in one's arms.",vi:"Bế em bé hoặc người khác trong vòng tay.",zh-CN:"把婴儿等抱在怀里。",zh-TW:"把嬰兒等抱在懷裡。",ko:"아기 등을 팔로 안다.",es:"Sostener a un bebé o a otra persona en brazos.",it:"Tenere in braccio un neonato o un’altra persona.",ne:"बच्चा वा अरू व्यक्तिलाई काखमा लिनु।",my:"ကလေး သို့မဟုတ် အခြားသူကို လက်နှစ်ဖက်ဖြင့် ပွေ့ချီခြင်း။",be:"Trzymać niemowlę lub kogoś innego w ramionach."},
  "使い捨てできる紙製のおむつ。": {fr:"Couche jetable en papier ou en matière absorbante.", en:"A disposable paper-based diaper.",vi:"Tã giấy dùng một lần.",zh-CN:"一次性纸尿裤。",zh-TW:"一次性紙尿褲。",ko:"일회용 종이 기저귀.",es:"Pañal desechable de papel o material absorbente.",it:"Pannolino monouso di carta o materiale assorbente.",ne:"एकपटक प्रयोग गरेर फाल्न मिल्ने कागजी न्यापी।",my:"တစ်ခါသုံး စက္ကူဒိုင်ပါ။",be:"Jednorazowa pielucha papierowa lub chłonna."},
  "元気でいたずら好きな子ども。": {fr:"Enfant plein d’énergie et qui aime faire des bêtises.", en:"An energetic, mischievous child.",vi:"Đứa trẻ năng động và thích nghịch ngợm.",zh-CN:"精力充沛、爱恶作剧的孩子。",zh-TW:"精力充沛、愛惡作劇的孩子。",ko:"활발하고 장난을 좋아하는 아이.",es:"Niño lleno de energía y aficionado a las travesuras.",it:"Bambino vivace e monello.",ne:"फुर्तिलो र बदमासी गर्न मन पराउने बच्चा।",my:"တက်ကြွပြီး ဆော့ကစားနောက်ပြောင်တတ်သော ကလေး။",be:"Energiczne dziecko, które lubi psoty."},
  "人を困らせたり驚かせたりする行動をする。": {fr:"Faire quelque chose pour embêter ou surprendre quelqu’un.", en:"To play a prank or do something that troubles or surprises someone.",vi:"Làm điều gì đó để chọc phá hoặc khiến người khác bất ngờ.",zh-CN:"做出让别人为难或吃惊的行为。",zh-TW:"做出讓別人困擾或吃驚的行為。",ko:"사람을 곤란하게 하거나 놀라게 하는 행동을 하다.",es:"Hacer algo para molestar o sorprender a alguien.",it:"Fare qualcosa per infastidire o sorprendere qualcuno.",ne:"अरूलाई अप्ठ्यारोमा पार्ने वा चकित पार्ने काम गर्नु।",my:"အခြားသူကို အနှောင့်အယှက်ဖြစ်စေခြင်း သို့မဟုတ် အံ့အားသင့်စေခြင်း။",be:"Zachowywać się tak, by kogoś zaniepokoić lub zaskoczyć."},
  "大きな声を出したり騒々しくしたりする。": {fr:"Faire du bruit, parler fort ou provoquer de l’agitation.", en:"To make a loud noise or behave noisily.",vi:"Nói lớn tiếng hoặc gây ồn ào.",zh-CN:"大声说话或制造吵闹声。",zh-TW:"大聲說話或製造吵鬧聲。",ko:"큰 소리를 내거나 시끄럽게 하다.",es:"Hablar en voz alta o hacer mucho ruido.",it:"Alzare la voce o fare chiasso.",ne:"ठूलो स्वर निकाल्नु वा होहल्ला गर्नु।",my:"အသံကျယ်ကျယ်ပြောခြင်း သို့မဟုတ် ဆူညံအောင်လုပ်ခြင်း။",be:"Krzyczeć lub hałasować."},
  "音や声が多く、落ち着かない。": {fr:"Bruyant, avec beaucoup de sons ou de voix, et peu propice au calme.", en:"Noisy, with many sounds or voices and little peace.",vi:"Ồn ào với nhiều âm thanh hoặc tiếng nói, khó yên tĩnh.",zh-CN:"声音或人声很多，令人无法安静。",zh-TW:"聲音或人聲很多，令人無法安靜。",ko:"소리나 목소리가 많아 조용하지 않다.",es:"Ruidoso, con muchos sonidos o voces y sin tranquilidad.",it:"Rumoroso, con molti suoni o voci e poca tranquillità.",ne:"धेरै आवाज वा स्वर भएर शान्त नभएको।",my:"အသံများစွာရှိ၍ ငြိမ်သက်မှုမရှိသော။",be:"Głośny, pełen dźwięków i głosów, niespokojny."},
  "非常に騒がしく、落ち着かない。": {fr:"Très bruyant et agité.", en:"Extremely noisy and rowdy.",vi:"Rất ồn ào và náo động.",zh-CN:"非常吵闹，令人不得安宁。",zh-TW:"非常吵鬧，令人不得安寧。",ko:"매우 시끄럽고 어수선하다.",es:"Muy ruidoso y alborotado.",it:"Molto rumoroso e caotico.",ne:"अत्यन्तै होहल्लायुक्त र अशान्त।",my:"အလွန်ဆူညံပြီး ရှုပ်ထွေးသော။",be:"Bardzo hałaśliwy i niespokojny."},
  "音や声がうるさい。": {fr:"Se dit d’un bruit ou d’une voix particulièrement gênants.", en:"Describes noise or voices that are annoyingly loud.",vi:"Âm thanh hoặc giọng nói gây khó chịu vì quá ồn.",zh-CN:"声音或人声很吵。",zh-TW:"聲音或人聲很吵。",ko:"소리나 목소리가 시끄럽다.",es:"Se dice de un sonido o una voz que resulta molesto por su volumen.",it:"Si dice di un suono o di una voce fastidiosamente rumorosi.",ne:"आवाज वा स्वर चर्को भएर झर्को लाग्ने।",my:"အသံ သို့မဟုတ် စကားသံက ဆူညံ၍ စိတ်အနှောင့်အယှက်ဖြစ်စေသော။",be:"O dźwięku lub głosie: uciążliwie głośny."},
  "人や音が多く、活気がある。": {fr:"Animé, avec beaucoup de monde et de bruit ; vivant.", en:"Lively and bustling, with many people and sounds.",vi:"Đông người, nhiều âm thanh và đầy sức sống.",zh-CN:"人多、声音多，充满活力。",zh-TW:"人多、聲音多，充滿活力。",ko:"사람과 소리가 많아 활기가 있다.",es:"Animado y bullicioso, con mucha gente y actividad.",it:"Vivace e animato, con molte persone e rumori.",ne:"धेरै मानिस र आवाज भएको, जीवन्त।",my:"လူများနှင့် အသံများစွာရှိပြီး စည်ကားသော။",be:"Tętniący życiem, pełen ludzi i dźwięków."},
  "壁などに勝手に文字や絵を書く。": {fr:"Écrire ou dessiner sans autorisation sur un mur ou une autre surface.", en:"To write or draw on a wall or other surface without permission.",vi:"Tự ý viết chữ hoặc vẽ hình lên tường hay bề mặt khác.",zh-CN:"擅自在墙壁等处写字或画画。",zh-TW:"擅自在牆壁等處寫字或畫畫。",ko:"벽 등에 마음대로 글씨나 그림을 쓰다.",es:"Escribir o dibujar sin permiso en una pared u otra superficie.",it:"Scrivere o disegnare senza permesso su un muro o un’altra superficie.",ne:"भित्तामा अनुमति बिना अक्षर वा चित्र कोर्नु।",my:"နံရံစသည်တို့တွင် ခွင့်ပြုချက်မရှိဘဲ စာရေးခြင်း သို့မဟုတ် ပုံဆွဲခြင်း။",be:"Pisać lub rysować bez pozwolenia na ścianie lub innej powierzchni."},
  "激しく動き回り、周囲を困らせる。": {fr:"Bouger violemment et sans contrôle, en dérangeant les personnes autour.", en:"To move around wildly and cause trouble for others nearby.",vi:"Di chuyển lung tung một cách dữ dội, gây phiền toái cho người xung quanh.",zh-CN:"剧烈地四处乱动，给周围的人添麻烦。",zh-TW:"劇烈地四處亂動，給周圍的人添麻煩。",ko:"심하게 뛰어다니며 주위 사람들을 곤란하게 하다.",es:"Moverse violentamente de un lado a otro y molestar a quienes están alrededor.",it:"Muoversi freneticamente e disturbare le persone intorno.",ne:"जथाभावी तीव्र रूपमा यताउता दौडेर वरपरका मानिसलाई दुःख दिनु।",my:"ပြင်းပြင်းထန်ထန် ဟိုဟိုဒီဒီ လှုပ်ရှား၍ ပတ်ဝန်းကျင်ကို အနှောင့်အယှက်ပေးခြင်း။",be:"Gwałtownie biegać i przeszkadzać osobom w pobliżu."},
  "頭を何かに強く当てる。": {fr:"Se cogner violemment la tête contre quelque chose.", en:"To bang one's head against something.",vi:"Đập mạnh đầu vào vật gì đó.",zh-CN:"头部用力撞到某物上。",zh-TW:"頭部用力撞到某物上。",ko:"머리를 무언가에 세게 부딪치다.",es:"Golpearse la cabeza fuertemente contra algo.",it:"Battere violentemente la testa contro qualcosa.",ne:"टाउको कुनै वस्तुमा जोडले ठोक्काउनु।",my:"ခေါင်းကို တစ်စုံတစ်ခုနှင့် ပြင်းပြင်းထန်ထန် တိုက်မိခြင်း။",be:"Mocno uderzyć głową o coś."},
  "拳などで相手の顔を打つ。": {fr:"Frapper le visage de quelqu’un avec le poing ou autre chose.", en:"To hit someone in the face with a fist or similar.",vi:"Đấm vào mặt người khác bằng nắm tay hoặc vật tương tự.",zh-CN:"用拳头等击打对方的脸。",zh-TW:"用拳頭等擊打對方的臉。",ko:"주먹 등으로 상대의 얼굴을 때리다.",es:"Golpear a alguien en la cara con el puño u otro objeto.",it:"Colpire il viso di qualcuno con un pugno o altro.",ne:"मुक्काले वा अन्य वस्तुले अर्को व्यक्तिको अनुहारमा हिर्काउनु।",my:"လက်သီးစသည်ဖြင့် တစ်ဖက်လူ၏ မျက်နှာကို ရိုက်ခြင်း။",be:"Uderzyć kogoś w twarz pięścią lub czymś podobnym."},
  "足を使って物を強く押し出す。": {fr:"Frapper ou pousser fortement quelque chose avec le pied.", en:"To kick something forcefully.",vi:"Dùng chân đá hoặc đẩy mạnh một vật.",zh-CN:"用脚用力踢或推某物。",zh-TW:"用腳用力踢或推某物。",ko:"발을 사용해 물건을 세게 밀어내다.",es:"Empujar o golpear algo con fuerza usando el pie.",it:"Spingere o colpire con forza qualcosa usando il piede.",ne:"खुट्टाले कुनै वस्तुलाई जोडले धकेल्नु वा हिर्काउनु।",my:"ခြေထောက်ဖြင့် ပစ္စည်းတစ်ခုကို ပြင်းပြင်းထန်ထန် တွန်းထုတ်ခြင်း။",be:"Mocno odepchnąć coś lub kopnąć stopą."},
  "猫の耳をつかんで強く引く。": {fr:"Saisir l’oreille d’un chat et tirer dessus avec force.", en:"To grab and pull a cat's ear forcefully.",vi:"Nắm tai mèo và kéo mạnh.",zh-CN:"抓住猫的耳朵用力拉。",zh-TW:"抓住貓的耳朵用力拉。",ko:"고양이의 귀를 잡고 세게 잡아당기다.",es:"Agarrar la oreja de un gato y tirar con fuerza.",it:"Afferrare l’orecchio di un gatto e tirare con forza.",ne:"बिरालोको कान समातेर जोडले तान्नु।",my:"ကြောင်၏ နားကို ကိုင်၍ ပြင်းပြင်းထန်ထန် ဆွဲခြင်း။",be:"Chwycić kota za ucho i mocno pociągnąć."},
  "動物に意地悪をしたり、苦しめたりする。": {fr:"Maltraiter un animal ou lui faire subir des actes cruels.", en:"To mistreat or torment an animal.",vi:"Ngược đãi hoặc hành hạ động vật.",zh-CN:"欺负或折磨动物。",zh-TW:"欺負或折磨動物。",ko:"동물을 괴롭히거나 학대하다.",es:"Maltratar o atormentar a un animal.",it:"Maltrattare o tormentare un animale.",ne:"जनावरलाई दुःख दिनु वा सताउनु।",my:"တိရစ္ဆာန်ကို ညှဉ်းပန်းနှိပ်စက်ခြင်း သို့မဟုတ် မကောင်းပြုခြင်း။",be:"Źle traktować lub dręczyć zwierzę."},
  "海で泳いだり遊んだりするために行く。": {fr:"Aller à la mer pour se baigner ou s’amuser dans l’eau.", en:"To go to the sea to swim or play in the water.",vi:"Đi biển để bơi hoặc vui chơi dưới nước.",zh-CN:"去海边游泳或玩水。",zh-TW:"去海邊游泳或玩水。",ko:"바다에서 수영하거나 놀기 위해 가다.",es:"Ir al mar para nadar o jugar en el agua.",it:"Andare al mare per nuotare o giocare in acqua.",ne:"समुद्रमा पौडी खेल्न वा रमाइलो गर्न जानु।",my:"ပင်လယ်တွင် ရေကူးရန် သို့မဟုတ် ကစားရန် သွားခြင်း။",be:"Jechać nad morze, żeby pływać lub bawić się w wodzie."},
  "太陽の光を浴びて過ごす。": {fr:"Passer du temps en s’exposant à la lumière du soleil.", en:"To spend time basking in the sunlight.",vi:"Dành thời gian tắm nắng.",zh-CN:"晒着太阳度过时间。",zh-TW:"曬著太陽度過時間。",ko:"햇빛을 쬐며 시간을 보내다.",es:"Pasar tiempo tomando el sol.",it:"Trascorrere del tempo al sole.",ne:"घाम ताप्दै समय बिताउनु।",my:"နေရောင်ခံရင်း အချိန်ကုန်ဆုံးခြင်း။",be:"Spędzać czas, wygrzewając się na słońcu."},
  "太陽からの光を体や物に受ける。": {fr:"Recevoir la lumière émise par le soleil.", en:"To be exposed to sunlight.",vi:"Đón ánh sáng từ mặt trời chiếu vào cơ thể hoặc vật thể.",zh-CN:"身体或物体受到太阳光照射。",zh-TW:"身體或物體受到陽光照射。",ko:"태양에서 나오는 빛을 몸이나 물체에 받다.",es:"Recibir la luz del sol sobre el cuerpo o un objeto.",it:"Ricevere la luce del sole sul corpo o su un oggetto.",ne:"शरीर वा वस्तुमा सूर्यको प्रकाश पर्नु।",my:"ကိုယ်ခန္ဓာ သို့မဟုတ် ပစ္စည်းပေါ်သို့ နေရောင်ကျရောက်ခြင်း။",be:"Otrzymywać światło słoneczne na ciele lub przedmiocie."},
  "太陽の光で肌の色が濃くなる。": {fr:"Avoir la peau qui fonce sous l’effet du soleil ; bronzer.", en:"For one's skin to darken from exposure to the sun; to tan.",vi:"Da sẫm màu hơn do tiếp xúc với ánh nắng; rám nắng.",zh-CN:"皮肤因阳光照射而变深；晒黑。",zh-TW:"皮膚因陽光照射而變深；曬黑。",ko:"햇빛 때문에 피부색이 짙어지다.",es:"La piel se oscurece por la exposición al sol; broncearse.",it:"La pelle si scurisce a causa del sole; abbronzarsi.",ne:"घामका कारण छालाको रङ गाढा हुनु; घामले डढ्नु।",my:"နေရောင်ကြောင့် အသားအရောင် ပိုမိုညိုမည်းလာခြင်း။",be:"Skóra ciemnieje pod wpływem słońca; opalać się."},
  "肌が非常に黒くなる。": {fr:"Se dit d’une peau qui devient très foncée.", en:"For the skin to become very dark.",vi:"Da trở nên rất sẫm màu.",zh-CN:"皮肤变得非常黑。",zh-TW:"皮膚變得非常黑。",ko:"피부가 매우 검게 되다.",es:"La piel se vuelve muy oscura.",it:"La pelle diventa molto scura.",ne:"छाला निकै कालो हुनु।",my:"အသားအရေ အလွန်မည်းလာခြင်း။",be:"Skóra staje się bardzo ciemna."},
  "目にかけているサングラスを取る。": {fr:"Enlever les lunettes de soleil que l’on porte.", en:"To take off the sunglasses one is wearing.",vi:"Tháo kính râm đang đeo.",zh-CN:"摘下戴着的太阳镜。",zh-TW:"摘下戴著的太陽眼鏡。",ko:"쓰고 있는 선글라스를 벗다.",es:"Quitarse las gafas de sol que se llevan puestas.",it:"Togliersi gli occhiali da sole che si indossano.",ne:"लगाइरहेको सनग्लास खोल्नु।",my:"တပ်ထားသော နေကာမျက်မှန်ကို ချွတ်ခြင်း။",be:"Zdjąć noszone okulary przeciwsłoneczne."},
  "サングラスで日光が遮られた部分の跡が肌に残っている。": {fr:"Avoir sur la peau la marque laissée par les zones protégées du soleil par les lunettes.", en:"To have a tan line on the skin where sunglasses blocked the sun.",vi:"Trên da còn lại vết rám nắng do kính râm che ánh mặt trời.",zh-CN:"皮肤上留下了被太阳镜遮挡部位的痕迹。",zh-TW:"皮膚上留下了被太陽眼鏡遮擋部位的痕跡。",ko:"선글라스가 햇빛을 가린 부분의 자국이 피부에 남아 있다.",es:"Queda en la piel la marca de la zona protegida del sol por las gafas.",it:"Sulla pelle resta il segno della zona protetta dal sole dagli occhiali.",ne:"सनग्लासले घाम छेकेको भागको दाग छालामा रहनु।",my:"နေကာမျက်မှန်ဖြင့် နေရောင်မထိသော အပိုင်း၏ အရာသည် အသားပေါ်တွင် ကျန်ရှိခြင်း။",be:"Na skórze pozostaje ślad po miejscu osłoniętym okularami przeciwsłonecznymi."},
  "体から汗が出る。": {fr:"Transpirer ; produire de la sueur.", en:"To sweat; to perspire.",vi:"Cơ thể tiết mồ hôi.",zh-CN:"身体出汗。",zh-TW:"身體流汗。",ko:"몸에서 땀이 나다.",es:"El cuerpo produce sudor; sudar.",it:"Il corpo produce sudore; sudare.",ne:"शरीरबाट पसिना निस्कनु।",my:"ခန္ဓာကိုယ်မှ ချွေးထွက်ခြင်း။",be:"Ciało wydziela pot; pocić się."},
  "水面の下へ入る。": {fr:"Descendre sous la surface de l’eau.", en:"To go beneath the surface of the water.",vi:"Đi xuống dưới mặt nước.",zh-CN:"进入水面以下。",zh-TW:"進入水面以下。",ko:"수면 아래로 들어가다.",es:"Meterse debajo de la superficie del agua.",it:"Andare sotto la superficie dell’acqua.",ne:"पानीको सतहमुनि जानु।",my:"ရေမျက်နှာပြင်အောက်သို့ ဝင်သွားခြင်း။",be:"Zanurzyć się pod powierzchnią wody."},
  "水中で息ができなくなり、沈みそうになる。": {fr:"Être en difficulté dans l’eau, ne plus pouvoir respirer et risquer de couler.", en:"To be unable to breathe in water and be at risk of drowning.",vi:"Không thể thở dưới nước và có nguy cơ bị chìm.",zh-CN:"在水中无法呼吸，眼看就要沉下去。",zh-TW:"在水中無法呼吸，眼看就要沉下去。",ko:"물속에서 숨을 쉬지 못해 가라앉을 것처럼 되다.",es:"No poder respirar bajo el agua y estar a punto de hundirse.",it:"Non riuscire a respirare sott’acqua e rischiare di affondare.",ne:"पानीमुनि सास फेर्न नसकेर डुब्न लाग्नु।",my:"ရေအောက်တွင် အသက်မရှူနိုင်တော့ဘဲ နစ်မြုပ်လုနီးပါး ဖြစ်ခြင်း။",be:"Nie móc oddychać pod wodą i być bliskim utonięcia."},
  "綱を手でしっかり握る。": {fr:"Saisir fermement une corde avec la main.", en:"To grip a rope firmly with one's hand.",vi:"Nắm chặt sợi dây bằng tay.",zh-CN:"用手紧紧抓住绳子。",zh-TW:"用手緊緊抓住繩子。",ko:"밧줄을 손으로 꽉 잡다.",es:"Agarrar firmemente una cuerda con la mano.",it:"Afferrare saldamente una corda con la mano.",ne:"हातले डोरीलाई बलियोसँग समात्नु।",my:"ကြိုးကို လက်ဖြင့် မြဲမြံစွာ ကိုင်ထားခြင်း။",be:"Mocno chwycić linę ręką."},
  "魚を逃げないように取る。": {fr:"Capturer un poisson pour l’empêcher de s’échapper.", en:"To catch a fish so that it cannot escape.",vi:"Bắt cá để cá không thể trốn thoát.",zh-CN:"抓住鱼，不让它逃走。",zh-TW:"抓住魚，不讓牠逃走。",ko:"물고기가 도망가지 못하게 잡다.",es:"Capturar un pez para que no pueda escapar.",it:"Catturare un pesce per impedirgli di scappare.",ne:"माछा भाग्न नपाउने गरी समात्नु।",my:"ငါးမလွတ်မြောက်စေရန် ဖမ်းယူခြင်း။",be:"Złapać rybę, żeby nie uciekła."},
  "釣り針などを使って魚を取る。": {fr:"Attraper un poisson à l’aide d’un hameçon ou d’un autre matériel de pêche.", en:"To catch a fish using a hook or other fishing equipment.",vi:"Bắt cá bằng lưỡi câu hoặc dụng cụ câu cá khác.",zh-CN:"用鱼钩等工具捕鱼。",zh-TW:"用魚鉤等工具捕魚。",ko:"낚싯바늘 등을 사용해 물고기를 잡다.",es:"Atrapar peces con un anzuelo u otro equipo de pesca.",it:"Pescare usando un amo o un’altra attrezzatura da pesca.",ne:"माछा मार्ने काँडो आदि प्रयोग गरेर माछा समात्नु।",my:"ငါးမျှားချိတ် စသည်တို့ကို အသုံးပြု၍ ငါးဖမ်းခြင်း။",be:"Łowić ryby za pomocą haczyka lub innego sprzętu wędkarskiego."},
  "魚が網に絡まって、抜けられなくなる。": {fr:"Se dit d’un poisson qui se retrouve pris dans un filet et ne peut plus s’en dégager.", en:"For a fish to become entangled in a net and unable to get free.",vi:"Cá bị mắc vào lưới và không thể thoát ra.",zh-CN:"鱼缠在网上，无法脱身。",zh-TW:"魚纏在網上，無法脫身。",ko:"물고기가 그물에 걸려 빠져나오지 못하다.",es:"Un pez queda enredado en una red y no puede soltarse.",it:"Un pesce rimane impigliato in una rete e non riesce a liberarsi.",ne:"माछा जालमा अल्झिएर निस्कन नसक्नु।",my:"ငါးသည် ပိုက်ကွန်တွင် ငြိတွယ်ပြီး မလွတ်မြောက်နိုင်ခြင်း။",be:"Ryba zaplątuje się w sieć i nie może się uwolnić."},
  "シャワーの水を体に当てて洗う。": {fr:"Se laver en faisant couler l’eau de la douche sur son corps.", en:"To wash by letting shower water run over one's body.",vi:"Tắm bằng cách để nước vòi sen chảy lên cơ thể.",zh-CN:"让淋浴水冲洗身体。",zh-TW:"讓淋浴水沖洗身體。",ko:"샤워 물을 몸에 맞으며 씻다.",es:"Lavarse dejando que el agua de la ducha caiga sobre el cuerpo.",it:"Lavarsi lasciando scorrere l’acqua della doccia sul corpo.",ne:"शावरको पानी शरीरमा खसालेर नुहाउनु।",my:"ရေချိုးခန်းရေပန်းမှ ရေကို ကိုယ်ပေါ်ကျစေ၍ ဆေးကြောခြင်း။",be:"Myć się, polewając ciało wodą z prysznica."},
  "光がまったくなく、非常に暗い部屋。": {fr:"Pièce extrêmement sombre, où il n’y a aucune lumière.", en:"A very dark room with no light at all.",vi:"Căn phòng rất tối, hoàn toàn không có ánh sáng.",zh-CN:"完全没有光线、非常黑暗的房间。",zh-TW:"完全沒有光線、非常黑暗的房間。",ko:"빛이 전혀 없어 매우 어두운 방.",es:"Habitación muy oscura, sin nada de luz.",it:"Stanza molto buia, senza alcuna luce.",ne:"प्रकाश बिल्कुल नभएको अत्यन्त अँध्यारो कोठा।",my:"အလင်းရောင် လုံးဝမရှိဘဲ အလွန်မှောင်မိုက်သော အခန်း။",be:"Bardzo ciemny pokój, w którym nie ma wcale światła."},
  "服のボタンを留めた状態から外す。": {fr:"Défaire les boutons d’un vêtement.", en:"To unbutton a piece of clothing.",vi:"Cởi hoặc tháo các cúc áo đang cài.",zh-CN:"解开衣服上扣好的纽扣。",zh-TW:"解開衣服上扣好的鈕扣。",ko:"옷의 단추를 풀다.",es:"Desabrochar los botones de una prenda.",it:"Sbottonare un indumento.",ne:"लुगामा लगाइएका टाँक खोल्नु।",my:"အဝတ်အစား၏ ကြယ်သီးများကို ဖြုတ်ခြင်း။",be:"Rozpiąć guziki ubrania."},
  "ロープを握って体を支える。": {fr:"S’agripper à une corde pour soutenir son corps.", en:"To hold onto a rope for support.",vi:"Nắm dây thừng để đỡ cơ thể.",zh-CN:"抓住绳子支撑身体。",zh-TW:"抓住繩子支撐身體。",ko:"로프를 잡고 몸을 지탱하다.",es:"Sostener el cuerpo agarrándose a una cuerda.",it:"Sostenere il corpo aggrappandosi a una corda.",ne:"डोरी समातेर शरीरलाई अड्याउनु।",my:"ကြိုးကို ကိုင်၍ ကိုယ်ခန္ဓာကို ထိန်းထားခြင်း။",be:"Podtrzymywać ciało, trzymając się liny."},
  "警察などに取り押さえられる。": {fr:"Être maîtrisé et arrêté par la police ou une autre autorité.", en:"To be apprehended or restrained by the police or another authority.",vi:"Bị cảnh sát hoặc cơ quan chức năng khống chế và bắt giữ.",zh-CN:"被警察等制服并抓获。",zh-TW:"被警察等制伏並逮捕。",ko:"경찰 등에게 제압당해 붙잡히다.",es:"Ser reducido y detenido por la policía u otra autoridad.",it:"Essere immobilizzato e fermato dalla polizia o da un’altra autorità.",ne:"प्रहरी आदिद्वारा नियन्त्रणमा लिएर पक्राउ पर्नु।",my:"ရဲတပ်ဖွဲ့စသည်တို့က ထိန်းချုပ်ဖမ်းဆီးခြင်းခံရခြင်း။",be:"Zostać obezwładnionym i zatrzymanym przez policję lub inne służby."},
  "棚を上から吊り下げて設置する。": {fr:"Installer une étagère en la suspendant par le haut.", en:"To install a shelf by suspending it from above.",vi:"Lắp đặt kệ bằng cách treo từ phía trên xuống.",zh-CN:"从上方悬挂安装架子。",zh-TW:"從上方懸掛安裝架子。",ko:"선반을 위에서 매달아 설치하다.",es:"Instalar un estante colgándolo desde arriba.",it:"Installare una mensola sospendendola dall’alto.",ne:"माथिबाट झुन्ड्याएर र्‍याक स्थापना गर्नु।",my:"စင်ကို အပေါ်မှ ချိတ်ဆွဲ၍ တပ်ဆင်ခြင်း။",be:"Zamontować półkę, podwieszając ją od góry."},
  "だましの手口にだまされる。": {fr:"Se faire tromper par une escroquerie ou une ruse.", en:"To fall for a scam or trick.",vi:"Bị lừa bởi một mánh khóe hoặc thủ đoạn gian dối.",zh-CN:"被欺骗手段或骗局所骗。",zh-TW:"被欺騙手法或詐騙所騙。",ko:"속임수나 사기 수법에 속다.",es:"Caer en una estafa o un engaño.",it:"Farsi ingannare da una truffa o da un raggiro.",ne:"छल वा ठगीको तरिकाबाट झुक्किनु।",my:"လှည့်ဖြားသည့် နည်းလမ်း သို့မဟုတ် လိမ်လည်မှုကြောင့် အလိမ်ခံရခြင်း။",be:"Dać się oszukać podstępowi lub sztuczce."},
  "物を何かに掛けたり、絡ませたりする。": {fr:"Accrocher ou enchevêtrer un objet à quelque chose.", en:"To hook or snag something onto another object.",vi:"Móc hoặc làm vướng một vật vào thứ gì đó.",zh-CN:"把东西挂在某物上或缠绕起来。",zh-TW:"把東西掛在某物上或纏繞起來。",ko:"물건을 무언가에 걸거나 얽히게 하다.",es:"Enganchar o enredar un objeto en algo.",it:"Appendere o impigliare un oggetto a qualcosa.",ne:"कुनै वस्तुलाई अर्को वस्तुमा झुन्ड्याउनु वा अल्झाउनु।",my:"ပစ္စည်းတစ်ခုကို အခြားအရာတွင် ချိတ်ဆွဲခြင်း သို့မဟုတ် ငြိတွယ်စေခြင်း။",be:"Zaczepić lub zaplątać coś o inny przedmiot."},
  "オールを使ってボートを進める。": {fr:"Faire avancer un bateau à l’aide de rames.", en:"To propel a boat using oars.",vi:"Dùng mái chèo để đẩy thuyền tiến về phía trước.",zh-CN:"用船桨使小船前进。",zh-TW:"用船槳使小船前進。",ko:"노를 사용해 보트를 나아가게 하다.",es:"Hacer avanzar una barca utilizando remos.",it:"Far avanzare una barca usando i remi.",ne:"चप्पु प्रयोग गरेर डुङ्गा अघि बढाउनु।",my:"လှော်တက်ကို အသုံးပြု၍ လှေကို ရှေ့သို့ မောင်းနှင်ခြင်း။",be:"Napędzać łódź za pomocą wioseł."},
  "ボートが上下逆さまになる。": {fr:"Se dit d’un bateau qui se retourne, quille vers le haut.", en:"For a boat to capsize and turn upside down.",vi:"Thuyền bị lật úp.",zh-CN:"小船翻转，底朝上。",zh-TW:"小船翻覆，底朝上。",ko:"보트가 뒤집혀 거꾸로 되다.",es:"Una barca vuelca y queda boca abajo.",it:"Una barca si capovolge.",ne:"डुङ्गा उल्टो पल्टिनु।",my:"လှေသည် ဇောက်ထိုးလှန်တက်သွားခြင်း။",be:"Łódź wywraca się do góry dnem."},
  "ボートがどこへ行ったか、現在どこにあるか。": {fr:"La direction prise par un bateau ou l’endroit où il se trouve actuellement.", en:"Where a boat has gone or where it is currently located.",vi:"Thuyền đã đi đâu hoặc hiện đang ở đâu.",zh-CN:"船去了哪里，或者现在在哪里。",zh-TW:"船去了哪裡，或者現在在哪裡。",ko:"보트가 어디로 갔는지, 현재 어디에 있는지.",es:"Adónde ha ido una embarcación o dónde se encuentra ahora.",it:"Dove è andata una barca o dove si trova attualmente.",ne:"डुङ्गा कहाँ गयो वा अहिले कहाँ छ भन्ने कुरा।",my:"လှေသည် မည်သည့်နေရာသို့ သွားခဲ့သည် သို့မဟုတ် ယခု မည်သည့်နေရာတွင် ရှိသည်။",be:"Dokąd odpłynęła łódź lub gdzie obecnie się znajduje."},
  "ペダルを足で踏んで自転車を進める。": {fr:"Faire avancer un vélo en appuyant sur les pédales avec les pieds.", en:"To move a bicycle forward by pedaling.",vi:"Đạp bàn đạp bằng chân để xe đạp di chuyển.",zh-CN:"用脚踩踏板使自行车前进。",zh-TW:"用腳踩踏板使自行車前進。",ko:"페달을 발로 밟아 자전거를 움직이다.",es:"Hacer avanzar una bicicleta pisando los pedales con los pies.",it:"Far avanzare una bicicletta premendo i pedali con i piedi.",ne:"खुट्टाले पेडल थिचेर साइकल अघि बढाउनु।",my:"ခြေထောက်ဖြင့် ပက်ဒယ်ကို နင်း၍ စက်ဘီးကို ရှေ့သို့ ရွှေ့ခြင်း။",be:"Napędzać rower, naciskając pedały stopami."},
  "物の上下や表裏を逆にする。": {fr:"Retourner un objet pour en inverser le haut et le bas ou l’endroit et l’envers.", en:"To turn something upside down or inside out.",vi:"Lật ngược trên dưới hoặc mặt trái phải của một vật.",zh-CN:"把物品的上下或正反面颠倒过来。",zh-TW:"把物品的上下或正反面顛倒過來。",ko:"물건의 위아래나 앞뒤를 거꾸로 하다.",es:"Dar la vuelta a un objeto, invirtiendo su parte superior e inferior o su anverso y reverso.",it:"Capovolgere un oggetto, invertendone l’alto e il basso o il diritto e il rovescio.",ne:"वस्तुको माथि-तल वा अगाडि-पछाडि उल्टो पार्नु।",my:"ပစ္စည်းတစ်ခု၏ အပေါ်အောက် သို့မဟုတ် အတွင်းအပြင်ကို ပြောင်းပြန်လှန်ခြင်း။",be:"Odwrócić przedmiot do góry nogami lub na drugą stronę."},
  "どこにいるのか分からなくなること。": {fr:"Fait de ne plus savoir où se trouve une personne ou une chose.", en:"The state of not knowing where someone or something is.",vi:"Việc không còn biết một người hoặc vật đang ở đâu.",zh-CN:"不知道某人或某物在哪里。",zh-TW:"不知道某人或某物在哪裡。",ko:"어디에 있는지 알 수 없게 되는 것.",es:"El hecho de dejar de saber dónde está alguien o algo.",it:"Il fatto di non sapere più dove si trova qualcuno o qualcosa.",ne:"कोही वा कुनै वस्तु कहाँ छ भन्ने थाहा नहुनु।",my:"တစ်စုံတစ်ဦး သို့မဟုတ် ပစ္စည်းတစ်ခု မည်သည့်နေရာတွင် ရှိသည်ကို မသိတော့ခြင်း။",be:"Sytuacja, w której nie wiadomo, gdzie ktoś lub coś się znajduje."},
  "サメがこちらの近くへ移動してくる。": {fr:"Un requin se déplace pour s’approcher de nous.", en:"A shark moves closer to us.",vi:"Cá mập di chuyển đến gần phía chúng ta.",zh-CN:"鲨鱼向我们这边靠近。",zh-TW:"鯊魚向我們這邊靠近。",ko:"상어가 이쪽 가까이로 다가오다.",es:"Un tiburón se acerca hacia nosotros.",it:"Uno squalo si avvicina a noi.",ne:"सार्क हामीतिर नजिक आउनु।",my:"ငါးမန်းသည် ကျွန်ုပ်တို့အနီးသို့ ရွေ့လျားလာခြင်း။",be:"Rekin zbliża się w naszym kierunku."},
  "いろいろな場所へ行く。": {fr:"Se rendre dans différents endroits.", en:"To go to various places.",vi:"Đi đến nhiều nơi khác nhau.",zh-CN:"去各种各样的地方。",zh-TW:"去各式各樣的地方。",ko:"여러 곳에 가다.",es:"Ir a distintos lugares.",it:"Andare in luoghi diversi.",ne:"विभिन्न ठाउँहरूमा जानु।",my:"နေရာအမျိုးမျိုးသို့ သွားခြင်း။",be:"Odwiedzać różne miejsca."},
  "さまざまな場所。": {fr:"Différents endroits ; une variété de lieux.", en:"Various places; a range of locations."},
  "焼却できる種類のごみ。": {fr:"Déchets qui peuvent être incinérés.", en:"Waste that can be incinerated."},
  "焼却に適さない種類のごみ。": {fr:"Déchets qui ne conviennent pas à l’incinération.", en:"Waste that is unsuitable for incineration."},
  "調理や食事の際に出る、食べ物に関係するごみ。": {fr:"Déchets alimentaires produits lors de la préparation ou de la consommation des repas.", en:"Food waste produced when preparing or eating meals."},
  "家具など、大きくて通常の収集袋に入らないごみ。": {fr:"Déchets volumineux, comme les meubles, qui ne rentrent pas dans les sacs de collecte ordinaires.", en:"Bulky waste, such as furniture, that does not fit in regular collection bags."},
  "リサイクルできる材料を含むごみ。": {fr:"Déchets contenant des matériaux pouvant être recyclés.", en:"Waste containing recyclable materials."},
  "お茶を相手のところへ運ぶと申し出る表現。": {fr:"Expression par laquelle on propose d’apporter du thé à quelqu’un.", en:"An expression offering to bring tea to someone."},
  "相手に気を使ったり世話をしたりしなくてよいと伝える表現。": {fr:"Expression indiquant à son hôte qu’il n’est pas nécessaire de se donner du mal pour nous.", en:"An expression telling a host not to go to any trouble."},
  "急がず、時間を過ごしていくよう勧める表現。": {fr:"Expression invitant quelqu’un à prendre son temps et à rester tranquillement.", en:"An expression inviting someone to take their time and relax."},
  "大きな声で相手を叱ったり言ったりする。": {fr:"Parler très fort pour gronder quelqu’un ou lui crier dessus.", en:"To shout loudly at someone, often to scold them."},
  "船を陸地のすぐ近くまで進める。": {fr:"Amener un bateau tout près du rivage.", en:"To bring a boat close to shore."},
  "魚が食べたくなりそうに見える餌。": {fr:"Appât qui semble appétissant pour un poisson.", en:"Bait that looks appealing or tasty to a fish."},
  "おいしくなさそうに見える。": {fr:"Avoir l’air peu appétissant ou ne pas sembler bon au goût.", en:"To look unappetizing or as if it would not taste good."},
  "銀行口座から現金を取り出す。": {fr:"Retirer de l’argent liquide de son compte bancaire.", en:"To withdraw cash from a bank account."},
  "銀行にお金を預けたり出し入れしたりするための口座。": {fr:"Compte bancaire utilisé pour déposer et retirer de l’argent.", en:"A bank account used to deposit and withdraw money."},
  "決まった日に口座から自動的にお金が差し引かれる。": {fr:"Une somme est automatiquement prélevée du compte à une date fixée.", en:"Money is automatically deducted from an account on a set date."},
  "授業を受けるための費用を指定の方法で支払う。": {fr:"Payer les frais nécessaires pour suivre les cours, selon la méthode indiquée.", en:"To pay tuition or class fees using the specified method."},
  "家賃を銀行口座から相手の口座へ送金する。": {fr:"Virer le loyer de son compte bancaire vers le compte du destinataire.", en:"To transfer rent from one's bank account to the recipient's account."},
  "電気・ガス・水道などの料金を払う。": {fr:"Payer les factures d’électricité, de gaz, d’eau, etc.", en:"To pay utility bills such as electricity, gas, and water."},
  "サービスを利用するための料金が必要になる。": {fr:"Le recours à un service entraîne des frais.", en:"A fee is required to use a service."},
  "仕事などによって入ってくるお金。": {fr:"Argent perçu grâce à son travail ou à une autre activité ; revenus.", en:"Money received from work or other activities; income."},
  "収入より支出が多い状態。": {fr:"Situation dans laquelle les dépenses dépassent les revenus.", en:"A situation in which expenses exceed income."},
  "家で作らず、店で食事をする。": {fr:"Prendre un repas dans un restaurant ou un commerce plutôt que de le préparer chez soi.", en:"To eat at a restaurant or shop instead of cooking at home."},
  "結果として予想以上に費用がかかる。": {fr:"Au final, coûter plus cher que prévu.", en:"To end up costing more than expected."},
  "必要な栄養素の種類や量が一方に片寄る。": {fr:"Les types ou les quantités de nutriments nécessaires sont déséquilibrés.", en:"The types or amounts of necessary nutrients are unbalanced."},
  "必要な栄養素を適切に含む食事。": {fr:"Repas qui contient les nutriments nécessaires dans des proportions adaptées.", en:"A meal containing the necessary nutrients in appropriate proportions."},
  "自分の物やお金を他人・機関に任せて保管してもらう。": {fr:"Confier ses biens ou son argent à une personne ou à un organisme pour qu’ils soient gardés.", en:"To entrust one's belongings or money to a person or institution for safekeeping."},
  "銀行口座から別の口座へお金を送ること。": {fr:"Action de transférer de l’argent d’un compte bancaire vers un autre.", en:"The act of transferring money from one bank account to another."},
  "商品やサービスの代金を払うこと。": {fr:"Action de payer le prix d’un produit ou d’un service.", en:"The act of paying for a product or service."},
  "外へ出ていくお金。": {fr:"Argent qui sort du budget ; dépenses.", en:"Money going out of a budget; expenses."},
  "収入が支出を上回っている状態。": {fr:"Situation dans laquelle les revenus sont supérieurs aux dépenses.", en:"A situation in which income exceeds expenses."},
  "自分で料理を作って食事をする。": {fr:"Préparer soi-même son repas et le manger.", en:"To cook one's own meal and eat it."},
  "暮らしに必要なお金が足りなくなる。": {fr:"Ne plus avoir assez d’argent pour couvrir les besoins de la vie quotidienne.", en:"To run short of money needed for everyday living."},
  "食べ物に使うお金を少なくする。": {fr:"Réduire la somme dépensée pour la nourriture.", en:"To spend less money on food."},
  "旅行に使える時間やお金のゆとりがない。": {fr:"Ne pas disposer d’assez de temps ou d’argent pour voyager.", en:"To lack the time or money available for travel."},
  "入ってくるお金に見合った暮らし。": {fr:"Mode de vie adapté au niveau de ses revenus.", en:"A lifestyle suited to one's income."},
  "必要以上にお金を使って、豊かな気分を楽しむ。": {fr:"Dépenser plus que nécessaire pour profiter d’une impression d’aisance ou de luxe.", en:"To spend more than necessary to enjoy a feeling of abundance or luxury."},
  "必要のないことにお金を使う。": {fr:"Dépenser de l’argent pour des choses inutiles.", en:"To spend money on unnecessary things."},
  "必要のない部分を取り除く。": {fr:"Retirer la partie qui n’est pas nécessaire.", en:"To remove the part that is unnecessary."},
  "別の職場や会社へ仕事を変える。": {fr:"Changer d’emploi pour travailler dans une autre entreprise ou un autre lieu de travail.", en:"To change jobs and move to another workplace or company."},
  "会社から解雇される。": {fr:"Être licencié par son entreprise.", en:"To be dismissed or fired by one's company."},
  "会社の人員整理によって職を失う。": {fr:"Perdre son emploi à la suite d’une restructuration ou d’une réduction des effectifs.", en:"To lose one's job due to company downsizing or restructuring."},
  "勤めている会社を辞める。": {fr:"Quitter l’entreprise dans laquelle on travaille.", en:"To leave or resign from the company one works for."},
  "仕事を失い、職がない状態になる。": {fr:"Perdre son travail et se retrouver sans emploi.", en:"To lose one's job and become unemployed."},
  "文書や画像を紙に印刷する機械。": {fr:"Appareil qui imprime des documents ou des images sur papier.", en:"A machine that prints documents or images on paper."},
  "パソコンの映像や情報を表示する画面。": {fr:"Écran qui affiche les images et les informations d’un ordinateur.", en:"A screen that displays a computer's images and information."},
  "コンピューターの中心となる機器。": {fr:"Équipement principal qui constitue le cœur d’un ordinateur.", en:"The main hardware unit at the core of a computer."},
  "画面上でマウスの位置を示す印。": {fr:"Repère affiché à l’écran qui indique la position de la souris.", en:"An on-screen marker showing the mouse's position."},
  "手で動かしてポインターを操作する入力装置。": {fr:"Périphérique d’entrée que l’on déplace avec la main pour contrôler le pointeur.", en:"An input device moved by hand to control the pointer."},
  "画面上に表示されるアプリや書類の作業領域。": {fr:"Zone de travail affichée à l’écran pour une application ou un document.", en:"An on-screen work area for an application or document."},
  "文字や記号を入力するためのキーが並んだ装置。": {fr:"Périphérique composé de touches servant à saisir des lettres et des symboles.", en:"A device with keys used to enter letters and symbols."},
  "パソコンを使って、必要な作業を行う。": {fr:"Effectuer les tâches nécessaires à l’aide d’un ordinateur.", en:"To use a computer to carry out the required tasks."},
  "基本的な知識や技術を十分に身につける。": {fr:"Acquérir solidement les connaissances et les compétences fondamentales.", en:"To thoroughly acquire basic knowledge and skills."},
  "電源を入れてパソコンを使える状態にする。": {fr:"Allumer l’ordinateur et le rendre prêt à l’emploi.", en:"To turn on a computer and make it ready to use."},
  "パソコンをいったん終了させ、もう一度起動する。": {fr:"Éteindre ou arrêter l’ordinateur, puis le redémarrer.", en:"To shut down or stop a computer and start it again."},
  "次のページや画面をモニターに出す。": {fr:"Afficher la page ou l’écran suivant sur le moniteur.", en:"To display the next page or screen on the monitor."},
  "インターネット接続サービスを提供する会社と契約する。": {fr:"Souscrire un abonnement auprès d’une entreprise qui fournit un accès à Internet.", en:"To sign up with a company that provides internet access."},
  "ネットワークを通じてインターネットを利用できる状態にする。": {fr:"Établir une connexion réseau permettant d’utiliser Internet.", en:"To connect to a network so that the internet can be used."},
  "ネット上で情報を探す。": {fr:"Rechercher des informations sur Internet.", en:"To search for information online."},
  "ウェブサイトを見て必要な情報を手に入れる。": {fr:"Consulter un site Web pour obtenir les informations nécessaires.", en:"To visit a website and obtain the information needed."},
  "ネット上のデータを自分の端末へ取り込み始める。": {fr:"Commencer à transférer des données d’Internet vers son propre appareil.", en:"To start downloading data from the internet to one's device."},
  "ソフトウェアを端末に導入して使えるようにする。": {fr:"Installer un logiciel sur un appareil afin de pouvoir l’utiliser.", en:"To install software on a device so it can be used."},
  "スタートボタンをマウスで押す。": {fr:"Cliquer sur le bouton Démarrer avec la souris.", en:"To click the Start button with the mouse."},
  "パソコンやソフトが動かなくなる。": {fr:"Un ordinateur ou un logiciel cesse de fonctionner ou ne répond plus.", en:"A computer or software stops working or becomes unresponsive."},
  "OSなどのシステムを新しい状態にする。": {fr:"Mettre à jour le système d’exploitation ou un autre système.", en:"To update an operating system or another system."},
  "使う人にとって役に立つ働きや仕組み。": {fr:"Fonction ou mécanisme utile à la personne qui l’utilise.", en:"A function or feature that is useful to the user."},
  "メールを送ったり受け取ったりして連絡する。": {fr:"Communiquer en envoyant et en recevant des courriels.", en:"To communicate by sending and receiving emails."},
  "メールアドレスなどを文字で打ち込む、または登録する。": {fr:"Saisir ou enregistrer une adresse e-mail ou d’autres informations au clavier.", en:"To type in or register an email address or other information."},
  "動いているソフトや作業を終わらせる。": {fr:"Mettre fin à un logiciel en cours d’exécution ou à une opération.", en:"To end a running program or an ongoing task."},
  "作業や手続きが最後まで終わる。": {fr:"Une tâche ou une procédure arrive à son terme.", en:"A task or procedure is completed."},
  "書類を新しく作る。": {fr:"Créer un nouveau document.", en:"To create a new document."},
  "入力したひらがななどを漢字に直す。": {fr:"Convertir les hiragana saisis en kanji.", en:"To convert entered hiragana into kanji."},
  "不要な文字を消す。": {fr:"Effacer les caractères inutiles.", en:"To delete unnecessary characters."},
  "文章の途中で次の行に移る。": {fr:"Passer à la ligne suivante au milieu d’un texte.", en:"To move to the next line within a text."},
  "文字の大きさを決める。": {fr:"Définir la taille des caractères.", en:"To set the font size."},
  "文字の書体を別のものに変える。": {fr:"Changer la police de caractères pour une autre.", en:"To change the typeface or font to another one."},
  "文字入力位置を別の場所へ動かす。": {fr:"Déplacer le point d’insertion du texte vers un autre endroit.", en:"To move the text insertion point to another location."},
  "操作する部分を指定する。": {fr:"Désigner la partie sur laquelle on souhaite effectuer une opération.", en:"To specify the part to be manipulated."},
  "会社などに入って仕事を始める。": {fr:"Entrer dans une entreprise ou un organisme et commencer à y travailler.", en:"To join a company or organization and start working there."},
  "仕事に就くために会社を探し、応募する活動。": {fr:"Démarches consistant à rechercher un emploi et à postuler auprès d’entreprises.", en:"The activity of looking for jobs and applying to companies."},
  "会社が人を募集する際の条件や仕事内容などの情報。": {fr:"Informations sur les conditions de recrutement, les tâches et le poste proposé par une entreprise.", en:"Information about a company's hiring requirements, duties, and job openings."},
  "応募者の経歴や資格などを記した書類を作る。": {fr:"Préparer un document présentant le parcours, les qualifications et les compétences d’un candidat.", en:"To prepare a document listing an applicant's background and qualifications."},
  "応募できる年齢の範囲が決められている。": {fr:"La tranche d’âge des personnes autorisées à postuler est fixée.", en:"The age range of eligible applicants is specified."},
  "仕事の経験があるかどうかを条件にしない。": {fr:"Ne pas exiger que le candidat ait déjà une expérience professionnelle.", en:"Not to require applicants to have previous work experience."},
  "働く人を雇い入れる。": {fr:"Embaucher une personne pour qu’elle travaille dans une entreprise.", en:"To hire someone to work for an organization."},
  "仕事をする人の数が足りない。": {fr:"Le nombre de personnes disponibles pour travailler est insuffisant.", en:"There are not enough people available to do the work."},
  "期間を定めず雇用する社員を募る。": {fr:"Recruter des salariés en contrat à durée indéterminée.", en:"To recruit employees for permanent positions."},
  "派遣会社に登録し、派遣先で働けるようにする。": {fr:"S’inscrire auprès d’une agence d’intérim afin de pouvoir travailler dans une entreprise cliente.", en:"To register with a staffing agency and become eligible to work at a client company."},
  "会社に質問して情報を確かめる。": {fr:"Poser des questions à une entreprise afin de vérifier ou d’obtenir des informations.", en:"To ask a company questions to check or obtain information."},
  "堅苦しく考えず、簡単に質問する。": {fr:"Poser une question simplement, sans se montrer trop formel ou guindé.", en:"To ask a question casually without being overly formal."},
  "面接の場で不安や硬さを感じる。": {fr:"Se sentir nerveux ou raide pendant un entretien.", en:"To feel nervous or stiff during an interview."},
  "面接の場に適した服や身だしなみ。": {fr:"Tenue et présentation adaptées à un entretien d’embauche.", en:"Clothing and appearance appropriate for a job interview."},
  "一日に8時間働く勤務形態。": {fr:"Régime de travail consistant à travailler huit heures par jour.", en:"A work arrangement involving eight hours of work per day."},
  "一時間あたりの賃金を受け取って働く。": {fr:"Travailler en étant rémunéré à l’heure.", en:"To work for an hourly wage."},
  "通勤に必要な費用を会社などが支払う。": {fr:"L’entreprise ou l’employeur prend en charge les frais nécessaires aux trajets domicile-travail.", en:"The employer pays the necessary commuting expenses."},
  "働くなどしてお金を得る。": {fr:"Gagner de l’argent en travaillant ou par une autre activité.", en:"To earn money by working or through another activity."},
  "商売などによって利益を得る。": {fr:"Réaliser un bénéfice grâce à une activité commerciale ou autre.", en:"To make a profit through business or another activity."},
  "店の売り上げが増え、利益が出る。": {fr:"Les ventes du magasin augmentent et celui-ci réalise des bénéfices.", en:"A shop's sales increase and it makes a profit."},
  "自分より上の立場にいる職場の人。": {fr:"Personne occupant une position hiérarchique supérieure à la sienne au travail.", en:"A person who holds a higher position than oneself at work."},
  "会社の部の責任者。": {fr:"Responsable d’un département ou d’une division dans une entreprise.", en:"The head of a department or division in a company."},
  "会社の課の責任者。": {fr:"Responsable d’une section ou d’une équipe dans une entreprise.", en:"The head of a section or unit in a company."},
  "自分より先にその学校や会社などに入った人。": {fr:"Personne qui est entrée dans la même école ou entreprise avant soi ; ancien.", en:"Someone who joined the same school or company before oneself; a senior."},
  "同じ職場で働く仲間。": {fr:"Personne qui travaille dans le même lieu ou la même équipe que soi ; collègue.", en:"Someone who works at the same workplace; a colleague."},
  "規模の大きい会社に入社する。": {fr:"Entrer dans une grande entreprise pour y travailler.", en:"To join a large company as an employee."},
  "4月に会社へ入り、社員として働き始める。": {fr:"Commencer à travailler comme salarié dans une entreprise au mois d’avril.", en:"To join a company as an employee in April."},
  "自分の会社で働く女性の社員。": {fr:"Employée de sexe féminin travaillant dans sa propre entreprise.", en:"A female employee working at one's company."},
  "自分より経験のある人から教えてもらう。": {fr:"Recevoir des conseils ou une formation d’une personne plus expérimentée que soi.", en:"To be taught or guided by someone with more experience."},
  "優れた人の行動や方法を手本にする。": {fr:"Prendre pour modèle les actions ou les méthodes d’une personne remarquable.", en:"To use the actions or methods of an outstanding person as a model."},
  "予定の時刻より早く仕事を終えて帰る。": {fr:"Terminer le travail et rentrer avant l’heure prévue.", en:"To finish work and go home earlier than scheduled."},
  "仕事などを一時中断して休む。": {fr:"Interrompre temporairement son travail ou une activité pour se reposer.", en:"To pause work or another activity temporarily to rest."},
  "仕事や学校を休む日を確保する。": {fr:"S’assurer d’avoir un jour de congé au travail ou à l’école.", en:"To secure a day off from work or school."},
  "自分の席やその場から一時的に離れる。": {fr:"S’éloigner temporairement de son siège ou de l’endroit où l’on se trouve.", en:"To leave one's seat or current place temporarily."},
  "達成感や価値を感じられる仕事。": {fr:"Travail dans lequel on éprouve un sentiment d’accomplissement et trouve de la valeur.", en:"Work that provides a sense of achievement and feels meaningful."},
  "休む時間がほとんどない。": {fr:"Avoir très peu de temps pour se reposer.", en:"To have almost no time to rest."},
  "体力が続かず、健康を保てなくなる。": {fr:"Ne plus avoir assez d’endurance et ne pas parvenir à préserver sa santé.", en:"To run out of stamina and become unable to maintain one's health."},
  "何かをしようとする意欲がない。": {fr:"Ne pas avoir la motivation ou l’envie de faire quelque chose.", en:"To have no motivation or desire to do something."},
  "自分より下の立場にいる職場の人。": {fr:"Personne occupant une position hiérarchique inférieure à la sienne au travail.", en:"A person who holds a lower position than oneself at work."},
  "自分より後に学校や会社などに入った人。": {fr:"Personne entrée dans la même école ou entreprise après soi ; junior.", en:"Someone who joined the same school or company after oneself; a junior."},
  "新しく会社に入った社員。": {fr:"Employé qui vient d’entrer dans une entreprise.", en:"An employee who has just joined a company."},
  "決められた時刻に遅れて到着する。": {fr:"Arriver après l’heure fixée ; être en retard.", en:"To arrive after the appointed time; to be late."},
  "給料を受け取りながら取得できる休暇。": {fr:"Congé que l’on peut prendre tout en continuant à percevoir son salaire.", en:"Leave that can be taken while continuing to receive one's salary."},
  "仕事に人生の喜びや生きる意味を感じている。": {fr:"Trouver dans son travail une joie de vivre ou un sens à son existence.", en:"To find joy in life or a sense of purpose through one's work."},
  "何かをする意欲が湧いてこない。": {fr:"Ne pas parvenir à trouver la motivation de faire quelque chose.", en:"To be unable to summon the motivation to do something."},
  "すべき仕事をまじめにせず、さぼる。": {fr:"Ne pas accomplir sérieusement le travail à faire et le négliger.", en:"To shirk one's duties instead of doing the required work properly."},
  "仕事上で間違いや失敗をする。": {fr:"Commettre une erreur ou un échec dans son travail.", en:"To make a mistake or fail at work."},
  "遅刻した理由を述べて、自分を正当化しようとする。": {fr:"Donner une raison à son retard pour essayer de se justifier.", en:"To give a reason for being late in an attempt to justify oneself."},
  "気に入られるために、必要以上にお世辞を言う。": {fr:"Flatter quelqu’un excessivement pour se faire bien voir.", en:"To flatter someone excessively in order to gain their favor."},
  "非常に忙しい。": {fr:"Être extrêmement occupé ; avoir énormément de travail.", en:"To be extremely busy."},
  "働くことを嫌がり、楽をしようとする人。": {fr:"Personne qui n’aime pas travailler et cherche à éviter les efforts.", en:"A person who dislikes working and tries to avoid effort."},
  "よく働き、仕事を熱心にする人。": {fr:"Personne qui travaille beaucoup et avec application.", en:"A person who works hard and diligently."},
  "相手を喜ばせるために、実際以上にほめる。": {fr:"Faire des compliments exagérés à quelqu’un pour lui faire plaisir.", en:"To praise someone more than is warranted in order to please them."},
  "会議が予定より長い時間続く。": {fr:"Une réunion se prolonge au-delà de la durée prévue.", en:"A meeting continues longer than scheduled."},
  "複数の人が集まり、議題について話し合うこと。": {fr:"Réunion de plusieurs personnes pour discuter de sujets à l’ordre du jour.", en:"A gathering of several people to discuss agenda items."},
  "仕事などについて集まって話し合うこと。": {fr:"Se réunir pour discuter du travail ou d’un autre sujet.", en:"To gather and discuss work or another topic."},
  "会議が始まる前に必要な作業を整える。": {fr:"Effectuer les préparatifs nécessaires avant le début d’une réunion.", en:"To make the necessary preparations before a meeting begins."},
  "自分の考えや判断を言葉にして伝える。": {fr:"Exprimer ses idées ou son jugement avec des mots.", en:"To put one's thoughts or judgment into words and communicate them."},
  "複数の考えを整理して一つに整理する。": {fr:"Organiser plusieurs idées et les réunir en une seule synthèse.", en:"To organize several ideas and bring them together into one summary."},
  "相手に考えや判断を聞く。": {fr:"Demander à quelqu’un son opinion ou son jugement.", en:"To ask someone for their thoughts or judgment."},
  "実行方法がはっきりした提案を示す。": {fr:"Présenter une proposition dont la méthode de mise en œuvre est clairement définie.", en:"To present a proposal with a clear method of implementation."},
  "新しい考えや工夫を提案する。": {fr:"Proposer une idée nouvelle ou une manière ingénieuse de faire quelque chose.", en:"To suggest a new idea or an innovative approach."},
  "話し合いや考察の結果が決まる。": {fr:"Le résultat d’une discussion ou d’un examen est arrêté.", en:"The outcome of a discussion or consideration is decided."},
  "説明や検討に使う書類を各人に渡す。": {fr:"Distribuer à chaque personne les documents nécessaires à l’explication ou à l’examen d’un sujet.", en:"To hand out to each person documents used for explanation or discussion."},
  "印刷した紙を一人ずつに渡す。": {fr:"Distribuer les feuilles imprimées à chaque personne.", en:"To distribute printed sheets to each person."},
  "忘れないように要点を書き留める。": {fr:"Noter les points essentiels pour ne pas les oublier.", en:"To write down key points so they will not be forgotten."},
  "意欲を持って、はりきって行動する。": {fr:"Agir avec motivation et enthousiasme.", en:"To act with motivation and enthusiasm."},
  "頼まれた仕事を自分が担当すると受け入れる。": {fr:"Accepter de prendre en charge le travail que l’on nous a demandé d’effectuer.", en:"To accept responsibility for a task one has been asked to do."},
  "仕事の進め方や内容を事前に相談する。": {fr:"Discuter à l’avance de la manière de procéder et du contenu du travail.", en:"To consult in advance about how to proceed with work and what it involves."},
  "予定を順序よく計画する。": {fr:"Organiser un programme ou un calendrier dans un ordre logique.", en:"To plan a schedule in an orderly sequence."},
  "仕事を問題なく、手際よく処理する。": {fr:"Traiter le travail efficacement et sans difficulté.", en:"To handle work smoothly and efficiently."},
  "内容が一般的で、具体的な形がはっきりしない。": {fr:"Dont le contenu reste général et dont la forme concrète n’est pas clairement définie.", en:"General in content, without a clearly defined concrete form."},
  "事前に相談して、内容や予定を決める。": {fr:"Se concerter à l’avance afin de décider du contenu ou du programme.", en:"To consult beforehand and decide on the content or schedule."},
  "かかってきた電話を担当者などにつなぐ。": {fr:"Transférer un appel entrant à la personne responsable ou à un autre interlocuteur.", en:"To transfer an incoming call to the person in charge or another staff member."},
  "電話を別の番号や部署へつなぎ直す。": {fr:"Rediriger un appel téléphonique vers un autre numéro ou service.", en:"To redirect a phone call to another number or department."},
  "通話を一時的に止め、相手に待ってもらう。": {fr:"Mettre temporairement un appel en attente et demander à l’interlocuteur de patienter.", en:"To put a call on hold temporarily and ask the other person to wait."},
  "決められた勤務時間を超えて働く。": {fr:"Travailler au-delà des horaires de travail prévus.", en:"To work beyond the scheduled working hours."},
  "仕事で遠くの場所へ行く機会が多い。": {fr:"Avoir souvent l’occasion de se rendre dans des lieux éloignés pour le travail.", en:"To frequently travel to distant places for work."},
  "会社などで地位や役職が上がる。": {fr:"Obtenir un poste ou un rang supérieur dans une entreprise ou une organisation.", en:"To be promoted to a higher position or rank in a company or organization."},
  "職場で役職や地位が上がる。": {fr:"Être promu à un poste ou à un rang supérieur sur son lieu de travail.", en:"To be promoted to a higher position at work."},
  "勤務地が変わり、本社で働くことになる。": {fr:"Le lieu de travail change et l’on doit désormais travailler au siège de l’entreprise.", en:"The work location changes, and one is to work at the company's head office."},
  "必要な場所に正確に位置を調整する。": {fr:"Ajuster précisément la position à l’endroit nécessaire.", en:"To adjust the position precisely to the required place."},
  "文字列を中央の位置に配置する。": {fr:"Placer une chaîne de caractères au centre.", en:"To align a string of text in the center."},
  "文字や図を右側に配置する。": {fr:"Placer du texte ou une image sur le côté droit.", en:"To position text or an image on the right."},
  "文字の下に線を引く。": {fr:"Tracer une ligne sous des caractères.", en:"To draw a line underneath text."},
  "文字の下に線を付けて強調する。": {fr:"Souligner du texte pour le mettre en évidence.", en:"To underline text for emphasis."},
  "特別な意味を表す符号を入力する。": {fr:"Saisir un symbole ou un signe représentant une signification particulière.", en:"To enter a symbol or character that represents a special meaning."},
  "文書などの中に図や画像を入れる。": {fr:"Insérer un dessin ou une image dans un document.", en:"To insert a diagram or image into a document."},
  "図や画像を大きくする。": {fr:"Agrandir un dessin ou une image.", en:"To enlarge a diagram or image."},
  "間違いや不適切な部分を直す。": {fr:"Corriger les erreurs ou les parties inappropriées.", en:"To correct mistakes or inappropriate parts."},
  "文章の内容や構成を整える。": {fr:"Réviser le contenu et la structure d’un texte pour les améliorer.", en:"To edit and organize the content and structure of a text."},
  "大きさや規模を小さくする。": {fr:"Réduire la taille ou l’ampleur de quelque chose.", en:"To make something smaller or reduce its scale."},
  "変更前の状態に戻す。": {fr:"Rétablir l’état antérieur à une modification.", en:"To restore the state from before a change."},
  "図形を複製して、別の場所でも使えるようにする。": {fr:"Dupliquer une forme afin de pouvoir l’utiliser à un autre endroit.", en:"To duplicate a shape so it can be used elsewhere."},
  "選んだ部分を取り除き、別の場所へ移せるようにする。": {fr:"Retirer la partie sélectionnée afin de pouvoir la déplacer ailleurs.", en:"To remove the selected part so it can be moved elsewhere."},
  "コピーまたは切り取った内容を別の場所に置く。": {fr:"Placer à un autre endroit le contenu copié ou coupé.", en:"To place copied or cut content somewhere else."},
  "外部の機器などから画像データを読み込む。": {fr:"Importer des données d’image depuis un appareil externe ou un autre support.", en:"To import image data from an external device or another source."},
  "作成した文章をファイルとして残す。": {fr:"Enregistrer le texte créé sous forme de fichier.", en:"To save the text that has been created as a file."},
  "メールなどにファイルを付けて送る。": {fr:"Envoyer un fichier en pièce jointe d’un courriel ou d’un autre message.", en:"To send a file as an attachment to an email or other message."},
  "失敗した作業をもう一度する。": {fr:"Effectuer de nouveau une opération qui a échoué.", en:"To repeat an operation that failed."},
  "既存のファイルに変更後の内容を保存する。": {fr:"Enregistrer le contenu modifié dans un fichier existant.", en:"To save the modified content to an existing file."},
  "変換候補を選び、その表記に決める。": {fr:"Choisir une proposition de conversion et valider cette graphie.", en:"To select a conversion candidate and confirm that written form."},
  "プリンターを使って文書などを紙に出す。": {fr:"Imprimer un document ou un autre contenu sur papier à l’aide d’une imprimante.", en:"To print a document or other content on paper using a printer."},
  "プリンターに入っている紙がなくなる。": {fr:"Il n’y a plus de papier dans l’imprimante.", en:"The printer runs out of paper."},
  "印刷に使うインクやトナーが残っていない状態になる。": {fr:"L’imprimante n’a plus d’encre ou de toner pour imprimer.", en:"The printer runs out of ink or toner."},
  "印刷するページや部分を選んで決める。": {fr:"Sélectionner et définir les pages ou les parties à imprimer.", en:"To select and specify which pages or sections to print."},
  "用紙を縦向き・横向きのどちらにするか確かめる。": {fr:"Vérifier si l’orientation du papier doit être verticale ou horizontale.", en:"To check whether the paper should be in portrait or landscape orientation."},
  "ページの上下左右にある空白部分を広げる。": {fr:"Augmenter les marges blanches en haut, en bas, à gauche et à droite de la page.", en:"To increase the blank margins at the top, bottom, left, and right of a page."},
  "一般的に使われる決まった大きさの紙。": {fr:"Format de papier de dimensions normalisées et couramment utilisé.", en:"A commonly used standard paper size."},
  "印刷された内容の位置が正しい場所から外れる。": {fr:"Le contenu imprimé est décalé et ne se trouve pas à l’emplacement prévu.", en:"The printed content is shifted away from its correct position."},
  "作業に時間や労力が必要になる。": {fr:"Une tâche demande du temps ou des efforts.", en:"A task requires time or effort."},
  "面倒な作業や労力を減らす。": {fr:"Réduire les tâches pénibles ou les efforts nécessaires.", en:"To reduce troublesome tasks or the amount of effort required."},
  "画面に出す形式やモードを別のものに変える。": {fr:"Changer le format ou le mode d’affichage à l’écran.", en:"To change the display format or mode on the screen."},
  "保存していた情報がなくなる。": {fr:"Les informations qui avaient été enregistrées disparaissent ou sont perdues.", en:"Previously saved information disappears or is lost."},
  "データや情報を完全に消す。": {fr:"Effacer complètement des données ou des informations.", en:"To erase data or information completely."},
  "受信者が望んでいない広告や不審なメール。": {fr:"Courriel publicitaire non sollicité ou message suspect que le destinataire ne souhaite pas recevoir.", en:"Unwanted advertising or suspicious email that the recipient did not ask for."},
  "メールなどを受け取らないようにする。": {fr:"Empêcher la réception de courriels ou d’autres messages.", en:"To prevent emails or other messages from being received."},
  "氏名や住所など、個人を特定できる情報を不正に取られる。": {fr:"Des informations permettant d’identifier une personne, comme son nom ou son adresse, sont obtenues frauduleusement.", en:"Personally identifying information, such as a name or address, is obtained unlawfully."},
  "悪意のあるプログラムがコンピューターに入り込む。": {fr:"Un programme malveillant pénètre dans un ordinateur.", en:"A malicious program infiltrates a computer."},
  "新たに発生したウイルスへの対策を行う。": {fr:"Prendre des mesures contre un nouveau virus informatique.", en:"To take measures against a newly emerging computer virus."},
  "インターネット上でリアルタイムに会話する。": {fr:"Converser en temps réel sur Internet.", en:"To chat in real time over the internet."},
  "人と情報や気持ちを伝え合うことを楽しむ。": {fr:"Prendre plaisir à échanger des informations et des sentiments avec d’autres personnes.", en:"To enjoy exchanging information and feelings with other people."},
  "ネット上の掲示板に文章などを投稿する。": {fr:"Publier un texte ou un autre contenu sur un forum en ligne.", en:"To post text or other content on an online message board."},
  "インターネット上で入札・販売を行う仕組み。": {fr:"Système permettant de faire des offres et de vendre des articles sur Internet.", en:"An online system for bidding on and selling items."},
  "物を販売したり購入したりする。": {fr:"Vendre ou acheter des articles.", en:"To sell or purchase goods."},
  "インターネットにつないでゲームをする。": {fr:"Jouer à un jeu en se connectant à Internet.", en:"To play a game while connected to the internet."},
  "必要な物の在庫をなくしてしまう。": {fr:"Se retrouver à court du stock d’un article nécessaire.", en:"To run out of stock of an item that is needed."},
  "位置や時刻などを少し移動させる。": {fr:"Déplacer légèrement une position, une heure ou un autre élément.", en:"To shift a position, time, or other item slightly."},
  "文脈に合う性格・人物の特徴を選ぶ。": {fr:"Choisir le mot décrivant un caractère ou un trait de personnalité qui convient au contexte.", en:"Choose the word describing a personality or personal trait that fits the context."},
  "文脈に合う様子・状態を表す表現を選ぶ。": {fr:"Choisir l’expression décrivant une apparence ou un état qui convient au contexte.", en:"Choose the expression describing a condition or state that fits the context."},
  "動作や体の動きを表す表現を選ぶ。": {fr:"Choisir l’expression qui décrit une action ou un mouvement du corps.", en:"Choose the expression describing an action or body movement."},
  "気持ちや態度を表す表現を選ぶ。": {fr:"Choisir l’expression qui décrit un sentiment ou une attitude.", en:"Choose the expression describing a feeling or attitude."},
  "人との関係や態度を表す表現を選ぶ。": {fr:"Choisir l’expression décrivant une relation avec autrui ou une attitude envers les autres.", en:"Choose the expression describing relationships with others or one's attitude toward them."},
  "体調や健康に関する表現を選ぶ。": {fr:"Choisir l’expression qui concerne l’état physique ou la santé.", en:"Choose the expression relating to physical condition or health."}
};

function localizedVocabularyDefinition(question){
  const term=String(question&&question.term||"");
  const hint=String(question&&question.hint||"");
  const hintEntry=VOCABULARY_HINT_DEFINITIONS[hint];
  if(hintEntry&&hintEntry[state.lang])return hintEntry[state.lang];
  const entry=(typeof PANDA_VOCAB!=="undefined"&&PANDA_VOCAB[term])?PANDA_VOCAB[term]:null;
  if(entry&&entry.meaning&&entry.meaning[state.lang])return entry.meaning[state.lang];
  return VOCAB_DEFINITION_FALLBACK[state.lang]||VOCAB_DEFINITION_FALLBACK.fr;
}
function vocabularyDefinitionLabel(language){return VOCAB_DEFINITION_LABELS[language]||VOCAB_DEFINITION_LABELS.fr;}
const VOCAB_DEFINITION_LABELS={fr:"Définition",en:"Definition",vi:"Định nghĩa","zh-CN":"词义","zh-TW":"詞義",ko:"뜻",es:"Definición",it:"Definizione",ne:"अर्थ",my:"အဓိပ္ပာယ်",be:"Значэнне"};
const VOCAB_DEFINITION_FALLBACK={fr:"Définition non disponible pour cette entrée.",en:"No definition is available for this entry.",vi:"Chưa có định nghĩa cho mục từ này.","zh-CN":"暂未提供该词条的释义。","zh-TW":"尚未提供此詞條的釋義。",ko:"이 항목의 뜻은 아직 제공되지 않습니다.",es:"No hay una definición disponible para esta entrada.",it:"La definizione di questa voce non è disponibile.",ne:"यस प्रविष्टिको अर्थ उपलब्ध छैन।",my:"ဤစကားလုံးအတွက် အဓိပ္ပာယ် မရရှိသေးပါ။",be:"Тлумачэнне гэтага слова пакуль недаступнае."};
const PANDA_VOCAB_EN_BE={"始業":["start of classes or work","пачатак заняткаў або працы"],"負担":["burden; responsibility","цяжар; абавязак"],"商店街":["shopping street","гандлёвая вуліца"],"衰退":["decline; downturn","заняпад; спад"],"責任者":["person in charge","адказная асоба"],"応募条件":["application requirements","умовы падачы заяўкі"],"経験の有無":["whether or not one has experience","наяўнасць або адсутнасць досведу"],"専門知識":["specialized knowledge","спецыяльныя веды"],"実務経験":["practical work experience","практычны досвед працы"],"消費電力":["power consumption","спажыванне электраэнергіі"],"条例":["ordinance; local regulation","пастанова; мясцовы нарматыўны акт"],"交渉":["negotiation","перамовы"],"主張":["assertion; claim","сцвярджэнне; пазіцыя"],"審査":["screening; examination","праверка; разгляд"],"合意":["agreement; consensus","згода; дамоўленасць"],"民話":["folk tale","народная казка"],"流暢":["fluent","свабодны; беглы"],"管理体制":["management system","сістэма кіравання"]};
Object.entries(PANDA_VOCAB_EN_BE).forEach(([word,values])=>{if(PANDA_VOCAB[word]){PANDA_VOCAB[word].meaning.en=values[0];PANDA_VOCAB[word].meaning.be=values[1];}});

function pandaVocabulary(question){
  if(!question)return [];
  const source=[question.prompt||"",...(question.choices||[])].join(" ");
  return Object.entries(PANDA_VOCAB)
    .filter(([word])=>source.includes(word))
    .slice(0,3)
    .map(([word,item])=>word+"（"+item.reading+"）＝"+(item.meaning[state.lang]||item.meaning.fr));
}
function pickLocalizedPanda(mood){return pandaLine(mood);}
function setMascot(mood){
  const stage=$("mascot-stage");if(!stage)return;
  stage.dataset.mood=mood;
  const image=$("panda-image");
  if(image)image.src=mood==="happy"?"assets/panda-chibi-happy.svg":mood==="sad"?"assets/panda-chibi-worried.svg":"assets/panda-chibi.svg";
  const vocabulary=pandaVocabulary(typeof current==="function"?current():null);
  const bubble=$("mascot-bubble");
  if(bubble){
    bubble.textContent=vocabulary.length?vocabulary.join(String.fromCharCode(10)):pandaLine(mood);
    bubble.classList.toggle("vocabulary-bubble",vocabulary.length>0);
  }
}
const WHY_FR={
  sai:"Le départ, le retour ou l'utilisation sont présentés comme le moment auquel s'applique une consigne : 際に sert précisément à situer une procédure à cette occasion.",
  ni_sai:"La phrase annonce une action importante qui accompagne le lancement ou le changement d'une étape. に際して／にあたって introduit le moment où cette nouvelle étape commence.",
  totan:"La seconde action se produit brusquement juste après la première. たとたんに insiste sur cette succession immédiate et inattendue.",
  ka_to_omou:"La phrase décrit deux événements observés qui se succèdent presque sans intervalle. かと思うと présente ce changement rapide.",
  ka_nai:"Le deuxième événement commence avant même que le premier soit entièrement achevé. か～ないかのうちに souligne qu'ils se produisent quasiment au même moment.",
  saichu:"L'appel ou l'alarme survient pendant que l'action est encore en cours. 最中に désigne précisément le milieu de cette activité.",
  uchini:"On profite d'un état temporaire — la chaleur, le sommeil ou la floraison — avant qu'il ne change. うちに signifie qu'il faut agir pendant que cette occasion existe encore.",
  bakari_ippou:"La situation évolue continuellement dans la même direction, ici une hausse ou une baisse qui se poursuit. 一方だ met l'accent sur cette tendance qui s'accentue.",
  you_to:"Le sujet est sur le point d'agir ou s'apprête à le faire, mais l'action n'est pas encore achevée. ようとしている exprime cette imminence ou cette tentative.",
  tsutsu_aru:"La situation change progressivement au fil du temps. つつある présente une évolution en cours, et non une action simplement en train de se dérouler à cet instant.",
  tsutsu:"Les deux actions sont menées en parallèle : réfléchir tout en préparant, ou comparer tout en décidant. つつ exprime cette simultanéité dans un registre plutôt écrit.",
  te_hajimete:"La compréhension apparaît seulement après l'expérience mentionnée. てはじめて marque le moment où l'on découvre ou comprend quelque chose pour la première fois grâce à cette expérience.",
  ue_de:"La première étape doit être accomplie avant de prendre la décision ou de lancer l'étape suivante. た上で indique que la décision vient après l'examen ou la vérification.",
  shidai:"La seconde action est prévue dès que l'information ou l'arrivée attendue devient effective. 次第 annonce une action qui suivra immédiatement, souvent dans un contexte professionnel.",
  te_irai:"La phrase mesure une durée qui se poursuit depuis un événement passé — le diplôme, le début d'une habitude ou l'arrivée au Japon. て以来 fixe ce point de départ.",
  te_kara:"L'action suivante est impossible tant que la vérification ou l'autorisation préalable n'a pas eu lieu. てからでないと exprime cette condition indispensable.",
  wo_hajime:"Kyoto ou les grandes villes sont cités comme premier exemple d'un ensemble plus large. をはじめ introduit un représentant typique, puis les autres éléments du groupe.",
  kara_shite:"Un seul détail observable — les vêtements ou le ton de la voix — suffit à tirer une conclusion plus générale. からして présente ce détail comme un indice révélateur.",
  ni_watatte:"La construction indique une durée ou une étendue importante : trois ans, huit heures ou une zone entière. にわたって insiste sur cette ampleur.",
  wo_tsuujite:"La phrase considère toute la période, du début à la fin, sans se limiter à un moment particulier. を通じて signifie ici « pendant toute la durée ».",
  kagiri:"Le locuteur limite ce qu'il affirme à ce qu'il a personnellement vérifié ou sait. 限り marque la portée de l'information disponible, sans prétendre connaître davantage.",
  dake:"La phrase évoque la quantité maximale possible : faire autant d'efforts que l'on peut. だけ fixe ici cette limite supérieure.",
  ni_kagiri:"L'avantage ou la réduction est réservé au groupe ou à la période nommés. に限り sert à limiter explicitement les bénéficiaires ou la validité.",
  kagiri_wa:"La règle reste valable aussi longtemps que la condition est vraie : habiter dans la ville ou être responsable. 限り（は） lie la responsabilité à cette condition qui continue.",
  kagiri_dewa:"L'affirmation est limitée aux informations consultées ou à ce que le locuteur a pu observer. 限りでは évite de présenter cette conclusion comme une certitude absolue.",
  ni_kagitte:"La construction souligne une exception ou une coïncidence particulièrement frappante : justement ce jour-là, ou justement cette personne. Dans 彼に限って, le locuteur estime que cette personne ferait exception et n'oublierait pas la promesse.",
  ni_kagirazu:"Le premier groupe cité n'est pas le seul concerné : d'autres personnes ou organisations sont également incluses. に限らず élargit donc explicitement le champ.",
  nominarazu:"La phrase ajoute un deuxième élément au premier dans un registre plutôt formel. のみならず signifie « non seulement…, mais aussi… ».",
  bakari_ka:"La seconde action renforce ou aggrave la première : ne pas s'excuser, puis rejeter la faute sur l'autre. ばかりか ajoute un élément encore plus marquant.",
  wa_motoyori:"Le premier élément est présenté comme allant de soi, puis un autre est ajouté. はもとより signifie que le premier n'est même pas à discuter et que le second est également valable.",
  ue_ni:"Deux caractéristiques de même orientation sont accumulées : deux avantages ou deux défauts. 上に signifie « en plus de cela » et relie ces faits de même signe.",
  ni_kanshite:"La phrase délimite le sujet précis dont il est question — l'enquête ou les points du contrat. に関して introduit le thème auquel se rapporte l'information.",
  wo_megutte:"Plusieurs personnes ou groupes ont des avis différents autour d'un même sujet, d'une règle ou d'une négociation. をめぐって présente ce débat ou ce conflit.",
  ni_kakete:"La phrase évalue une compétence particulièrement élevée dans un domaine précis. にかけては signifie « quand il s'agit de… », avec l'idée que la personne excelle dans ce domaine.",
  ni_taishite:"La construction désigne la personne ou la chose vers laquelle une réaction est dirigée, ou établit une opposition entre deux personnes. Les mots qui suivent — critique, réponse ou contraste — indiquent cette relation.",
  ni_kotaete:"Une action est menée pour répondre à une demande, une attente ou un besoin. にこたえて relie la mesure prise à ce qui était attendu ou demandé.",
  wo_moto:"L'expérience ou le conte sert de matériau de départ pour créer le roman ou le film. をもとに présente donc une source d'inspiration ou de matière, plutôt qu'une règle à suivre.",
  ni_motozuki:"Les données ou les résultats servent de fondement objectif à une décision ou à une politique. に基づいて indique les éléments concrets sur lesquels la décision s'appuie.",
  ni_sotte:"L'action doit respecter un plan, un manuel ou des critères déjà établis. に沿って signifie que l'on suit une ligne directrice ou une règle, étape par étape.",
  no_moto:"L'action se déroule sous l'autorité, la supervision ou dans le cadre d'un accord ou d'un système de contrôle. のもとで indique ce cadre qui encadre l'action.",
  mukeda:"Le cours ou le guide est conçu pour un public cible précis. 向け indique à qui le produit ou le document est destiné, et non simplement qui l'apprécie."
};
function questionExplanation(question){
  const id=question.grammar;
  if(state.subjectId==="vocabulary")return localizedVocabularyDefinition(question);
  if(state.lang==="fr")return WHY_FR[id]||question.hint||"Le sens de la phrase correspond à cette construction grammaticale.";
  const explanations=window.N2_QUESTION_EXPLANATIONS&&window.N2_QUESTION_EXPLANATIONS[state.lang];
  return (explanations&&explanations[id])||t("whyContext")+" "+localizedGloss(id)+".";
}
function localizedTranslation(question,questionIndex){
  const activeBank=window.ACTIVE_QUIZ_DATA||DATA;
  if(state.subjectId==="vocabulary")return localizedVocabularyDefinition(question);
  const index=Number.isInteger(questionIndex)?questionIndex:activeBank.questions.indexOf(question);
  const bank=window.N2_QUESTION_TRANSLATIONS||{};
  const translated=bank[state.lang]&&bank[state.lang][index];
  return translated||t("translationUnavailable");
}
function showAnswer(choice,restoring){
  const question=current(),correct=choice===question.answer,didSkip=choice===-1;
  document.querySelectorAll(".option-btn").forEach((button,index)=>{
    button.disabled=true;
    if(index===question.answer)button.classList.add(didSkip?"revealed-answer":"correct");
    else if(index===choice&&!didSkip)button.classList.add("incorrect");
  });
  const grammar=state.subjectId==="vocabulary"?null:getGrammar(question.grammar);
  const selected=didSkip?t("notAnswered"):question.choices[choice];
  const right=question.choices[question.answer];
  const message=didSkip?pickLocalizedPanda("skip"):(correct?pickLocalizedPanda("happy"):pickLocalizedPanda("sad"));
  const detailParts=[];
  detailParts.push('<strong class="feedback-emotion">'+escapeHtml(message)+'</strong>');
  if(correct||didSkip){
    detailParts.push('<div class="answer-compare answer-compare-single"><div class="answer-chip answer-chip-correct"><small>'+escapeHtml(t("correctAnswer"))+'</small><strong>'+rubyHtml(right)+'</strong></div></div>');
  }else{
    detailParts.push('<div class="answer-compare"><div class="answer-chip answer-chip-correct"><small>'+escapeHtml(t("correctAnswer"))+'</small><strong>'+rubyHtml(right)+'</strong></div><div class="answer-chip answer-chip-user"><small>'+escapeHtml(t("yourAnswer"))+'</small><strong>'+rubyHtml(selected)+'</strong></div></div>');
  }
  if(state.subjectId==="vocabulary"){detailParts.push('<section class="feedback-explanation"><b>'+escapeHtml(vocabularyDefinitionLabel(state.lang))+'</b><p class="feedback-translation">'+escapeHtml(localizedVocabularyDefinition(question))+'</p><small class="feedback-grammar">'+escapeHtml(question.term||"") +'</small></section>');}else{detailParts.push('<section class="feedback-explanation"><b>'+escapeHtml(t("translation"))+'</b><p class="feedback-translation">'+escapeHtml(localizedTranslation(question))+'</p><b>'+escapeHtml(t("whyTitle"))+'</b><p>'+escapeHtml(questionExplanation(question))+'</p><small class="feedback-grammar">'+escapeHtml(grammar?grammar.name:(question.term||""))+'</small></section>');}
  $("feedback").className="feedback"+(!correct&&!didSkip?" wrong":"");
  $("feedback").innerHTML=detailParts.join("");
  $("next-btn").classList.remove("hidden");
  $("fifty-btn").disabled=true;$("dont-know-btn").disabled=true;
  setMascot(didSkip?"thinking":(correct?"happy":"sad"));
  renderScoreAccess();
  if(!restoring)saveSession();
  if(!restoring&&state.mode==="survival"&&!correct){setTimeout(finish,700);}
}
function applyFifty(){
  const question=current();
  document.querySelectorAll(".option-btn").forEach((button,index)=>{
    if(index!==question.answer&&index!==((question.answer+1)%4))button.classList.add("eliminated");
  });
}
function useFifty(){
  if(state.usedFifty[state.index]||Object.prototype.hasOwnProperty.call(state.answers,state.index))return;
  state.usedFifty[state.index]=true;state.fifties=(state.fifties||0)+1;saveSession();applyFifty();
  $("fifty-btn").disabled=true;
  $("feedback").className="feedback hint-feedback";
  $("feedback").innerHTML="<strong>50/50</strong><p>"+escapeHtml(t("fiftyDone"))+"</p>";
  setMascot("focus");
}
function nextQuestion(){
  if(!Object.prototype.hasOwnProperty.call(state.answers,state.index))return;
  if(state.index>=state.order.length-1){finish();return;}
  state.index++;saveSession();renderQuestion();
}
function jumpToQuestion(){
  if(state.mode!=="classic")return;
  const value=Number($("jump-input").value);
  if(!Number.isInteger(value)||value<1||value>state.order.length){
    $("jump-input").setCustomValidity(t("jumpInvalid"));
    $("jump-input").reportValidity();return;
  }
  $("jump-input").setCustomValidity("");
  state.index=value-1;saveSession();renderQuestion();renderScoreAccess();
}
function calculateResults(){
  const storedAnswers=state.answers&&typeof state.answers==="object"?state.answers:{};
  const bank=window.ACTIVE_QUIZ_DATA||DATA;
  const order=Array.isArray(state.order)&&state.order.length?state.order:bank.questions.map((_,index)=>index);
  const selectedAt=position=>{
    if(!Object.prototype.hasOwnProperty.call(storedAnswers,String(position)))return null;
    const raw=storedAnswers[position];
    if(raw===-1||raw==="-1")return -1;
    const value=Number(raw);
    return Number.isInteger(value)&&value>=0&&value<=3?value:null;
  };
  const answeredPositions=order.map((_,position)=>position).filter(position=>selectedAt(position)!==null);
  const answered=answeredPositions.length;
  let score=0;
  const chapters=Array.from({length:8},(_,index)=>({ch:index+1,total:0,answered:0,correct:0}));
  const errors={};
  const missed=[];
  order.forEach((questionIndex,position)=>{
    const question=bank.questions[questionIndex]||bank.questions[position];
    if(!question)return;
    const row=chapters[(question.ch||question.week||1)-1]||chapters[0];
    row.total++;
    const selected=selectedAt(position);
    if(selected===null)return;
    row.answered++;
    const isCorrect=selected===question.answer;
    if(isCorrect){score++;row.correct++;return;}
    const errorKey=question.grammar||question.term||"vocabulary";errors[errorKey]=(errors[errorKey]||0)+1;
    missed.push({
      position:position+1,
      questionIndex:questionIndex,
      prompt:question.prompt||"",
      sentence:completedSentence(question),
      wrong:selected===-1?null:(question.choices&&question.choices[selected]!=null?question.choices[selected]:null),
      correct:question.choices&&question.choices[question.answer]!=null?question.choices[question.answer]:null,
      grammar:question.grammar||question.term,
      skipped:selected===-1,
      why:questionExplanation(question),
      translation:localizedTranslation(question,questionIndex)
    });
  });
  const ranked=Object.entries(errors).sort((a,b)=>b[1]-a[1]).map(row=>({id:row[0],count:row[1]}));
  const fifties=Number.isFinite(state.fifties)?state.fifties:Object.keys(state.usedFifty||{}).filter(key=>state.usedFifty[key]).length;
  return {score:score,accuracy:answered?Math.round(score/answered*100):0,answered:answered,unanswered:order.length-answered,fifties:fifties,chapters:chapters,errors:ranked,missed:missed};
}
function renderResult(result){
  const partial=!state.completed;
  $("result-page-eyebrow").textContent=partial?t("progressReviewEyebrow"):t("finished");
  $("result-page-title").textContent=state.subjectId==="vocabulary"?(partial?"Bilan provisoire du vocabulaire":"Bilan du vocabulaire"):(partial?t("progressReviewTitle"):t("resultTitle"));
  const chapterHeading=document.querySelector("#screen-result .result-panel h2");if(chapterHeading&&state.subjectId==="vocabulary")chapterHeading.textContent="Résultats par semaine";
  if(state.subjectId==="vocabulary")$("result-restart").textContent=(window.VOCABULARY_UI_LABELS&&window.VOCABULARY_UI_LABELS[state.lang]&&window.VOCABULARY_UI_LABELS[state.lang].restart)||"Recommencer la session";
  $("final-score").textContent=state.completed?result.score+"/"+result.answered:result.score+"/"+result.answered;
  $("fifty-total").textContent=result.fifties||0;
  $("completed-total").textContent=result.answered;
  $("unanswered-total").textContent=result.unanswered;
  $("score-caption").textContent=(result.accuracy||0)+"%";
  $("score-progress-fill").style.width=(result.accuracy||0)+"%";
  $("result-continue").classList.toggle("hidden",!partial);
  $("result-restart").classList.toggle("hidden",partial);
  $("chapter-stats").innerHTML=result.chapters.map(row=>{
    const percent=row.answered?Math.round(row.correct/row.answered*100):0;
    return '<div class="chapter-row"><div class="chapter-row-head"><strong>'+escapeHtml(state.subjectId==="vocabulary"?"Semaine":t("chapterShort"))+' '+row.ch+'</strong><span>'+row.correct+'/'+row.answered+' · '+percent+'%</span></div><div class="chapter-bar"><i style="width:'+percent+'%"></i></div><small>'+escapeHtml(t("chapterAnswered"))+' '+row.answered+'/'+row.total+'</small></div>';
  }).join("");
  $("mistake-summary").innerHTML=result.errors.length?result.errors.slice(0,8).map(row=>{
    const grammar=getGrammar(row.id)||{},detail=questionExplanation({grammar:row.id});
    return '<article class="mistake-row"><div><strong>'+escapeHtml(grammar.name||row.id)+'</strong><p>'+escapeHtml(detail)+'</p></div><span class="mistake-count">'+row.count+'×</span></article>';
  }).join(""):'<p class="success-note">'+escapeHtml(t("noMistakes"))+'</p>';
  $("missed-list").innerHTML=result.missed.length?result.missed.map(item=>{
    const grammar=getGrammar(item.grammar)||{};
    const wrong=item.skipped?t("notAnswered"):(item.wrong==null||String(item.wrong).trim()===""?t("answerUnavailable"):String(item.wrong));
    const correct=item.correct==null||String(item.correct).trim()===""?t("answerUnavailable"):String(item.correct);
    const why=item.why||questionExplanation({grammar:item.grammar});
    const translation=item.translation||localizedTranslation((window.ACTIVE_QUIZ_DATA||DATA).questions[item.questionIndex],item.questionIndex);
    return '<article class="missed-item"><div class="missed-heading"><span>Q'+item.position+'</span><strong>'+escapeHtml(grammar.name||item.grammar)+'</strong></div><p class="missed-japanese">'+rubyHtml(item.sentence||item.prompt)+'</p><div class="missed-answers"><p><b>'+escapeHtml(t("wrongAnswer"))+' :</b> '+escapeHtml(wrong)+'</p><p><b>'+escapeHtml(t("correctAnswer"))+' :</b> '+escapeHtml(correct)+'</p></div><div class="missed-explanation"><b>'+escapeHtml(t("whyTitle"))+'</b><p>'+escapeHtml(why)+'</p><b>'+escapeHtml(t("translation"))+'</b><p>'+escapeHtml(translation)+'</p></div></article>';
  }).join(""):'<p class="success-note">'+escapeHtml(t("noMisses"))+'</p>';
}
function finish(){
  if(modeTimer){clearInterval(modeTimer);modeTimer=null;}
  if(state.completed)return;
  state.completed=true;state.paused=false;
  const result=calculateResults();state.result=result;
  saveSession();grantSessionRewards();renderResult(result);screen("result");
}
function showProgressResults(){
  if(Object.keys(state.answers||{}).length<10)return;
  const result=calculateResults();state.result=result;saveSession();
  renderResult(result);screen("result");
}
function returnToQuiz(){
  state.paused=false;
  if(state.mode==="timed"&&state.timeRemainingMs)state.timeDeadline=Date.now()+state.timeRemainingMs;state.result=null;saveSession();
  screen("quiz");renderQuestion();
}
function viewSessionResults(id){
  const session=loadSessions().find(item=>item.sessionId===id);
  if(!session)return;
  const selectedLanguage=$("language-select").value||state.lang||"fr";
  window.ACTIVE_QUIZ_DATA=session.subjectId==="vocabulary"?window.VOCABULARY_QUIZ_DATA:window.GRAMMAR_QUIZ_DATA;
  state={...session,lang:selectedLanguage};savesUseJapanese=false;
  $("language-select").value=state.lang;translateUi();updateHomePandaLine();renderSaves();
  const result=calculateResults();state.result=result;
  saveSession();
  renderResult(result);screen("result");
}
function resumeSession(id){
  const session=loadSessions().find(item=>item.sessionId===id);
  if(!session)return;
  const selectedLanguage=$("language-select").value||state.lang||"fr";
  window.ACTIVE_QUIZ_DATA=session.subjectId==="vocabulary"?window.VOCABULARY_QUIZ_DATA:window.GRAMMAR_QUIZ_DATA;
  window.ACTIVE_VOCABULARY_CATEGORY=session.vocabularyCategory||"all";
  window.ACTIVE_VOCABULARY_LABEL=session.subjectLabel||"語彙";
  state={...session,lang:selectedLanguage};savesUseJapanese=false;
  $("language-select").value=state.lang;translateUi();updateHomePandaLine();renderSaves();
  if(state.completed){const result=calculateResults();state.result=result;saveSession();renderResult(result);screen("result");return;}
  renderQuestion();screen(state.paused?"pause":"quiz");
}

$("settings-open").addEventListener("click",openSettings);
$("settings-back").addEventListener("click",()=>screen(currentHomeScreen()));
$("dashboard-start").addEventListener("click",()=>{
  state.lang=localStorage.getItem(LANGUAGE_PREF_KEY)||state.lang||"fr";
  $("language-select").value=state.lang;
  translateUi();savesUseJapanese=false;renderSaves();screen("subject");
});
$("dashboard-training").addEventListener("click",()=>screen("training"));
$("daily-mission-start").addEventListener("click",()=>screen("training"));
document.querySelectorAll("#mobile-nav button").forEach(button=>button.addEventListener("click",()=>screen(button.dataset.screen)));
$("training-back").addEventListener("click",()=>screen("dashboard"));
document.querySelectorAll(".mode-card").forEach(button=>button.addEventListener("click",()=>{const mode=button.dataset.mode;if(mode==="classic"){state.lang=$("dashboard-language-select").value||"fr";$("language-select").value=state.lang;translateUi();screen("subject");}else startSelectedMode(mode);}));
$("title-gallery").addEventListener("click",event=>{const button=event.target.closest("[data-title]");if(!button||button.disabled)return;player.title=button.dataset.title;savePlayer();renderProfile();});

$("prepare-btn").addEventListener("click",()=>{
  state.lang=$("language-select").value;trackAnalytics("language_select",{language:state.lang});translateUi();savesUseJapanese=false;renderSaves();screen("subject");
});
$("feedback-nav-btn").addEventListener("click",()=>{
  if(state.sessionId)saveSession();
  trackAnalytics("feedback_open",{language:state.lang||$("language-select").value||"fr"});
  screen("feedback");
});
$("feedback-back-btn").addEventListener("click",()=>screen("home"));
$("subject-grammar").addEventListener("click",()=>{renderReview();screen("review");});
$("subject-back").addEventListener("click",()=>screen("home"));
$("back-subject").addEventListener("click",()=>screen("subject"));
$("start-btn").addEventListener("click",startSession);
$("next-btn").addEventListener("click",nextQuestion);
$("fifty-btn").addEventListener("click",useFifty);
$("dont-know-btn").addEventListener("click",()=>answer(-1));
$("jump-btn").addEventListener("click",jumpToQuestion);
$("jump-input").addEventListener("keydown",event=>{if(event.key==="Enter")jumpToQuestion();});
$("pause-btn").addEventListener("click",()=>{state.paused=true;if(state.mode==="timed"&&state.timeDeadline)state.timeRemainingMs=Math.max(0,state.timeDeadline-Date.now());saveSession();screen("pause");});
$("continue-btn").addEventListener("click",returnToQuiz);
$("progress-score-btn").addEventListener("click",showProgressResults);
$("global-home-btn").addEventListener("click",()=>{if(state.sessionId)saveSession();screen("home");});
function openRestartDialog(){$("restart-dialog").classList.remove("hidden");}
function closeRestartDialog(){$("restart-dialog").classList.add("hidden");}
function removeCurrentSession(){
  const id=state.sessionId;
  if(!id)return;
  const sessions=loadSessions().filter(item=>item.sessionId!==id);
  localStorage.setItem(SESSIONS_KEY,JSON.stringify(sessions));
  renderSaves();
}
$("restart-btn").addEventListener("click",openRestartDialog);
$("restart-save").addEventListener("click",()=>{
  state.paused=true;saveSession();closeRestartDialog();startSession();
});
$("restart-discard").addEventListener("click",()=>{
  removeCurrentSession();closeRestartDialog();startSession();
});
$("restart-cancel").addEventListener("click",closeRestartDialog);
$("restart-dialog").addEventListener("click",event=>{if(event.target===$("restart-dialog"))closeRestartDialog();});
document.addEventListener("keydown",event=>{if(event.key==="Escape"&&!$("restart-dialog").classList.contains("hidden"))closeRestartDialog();});
$("result-continue").addEventListener("click",returnToQuiz);
$("result-restart").addEventListener("click",startSession);
$("language-select").addEventListener("change",event=>{state.lang=event.target.value;try{localStorage.setItem(LANGUAGE_PREF_KEY,state.lang);}catch(error){}savesUseJapanese=false;translateUi();updateHomePandaLine();renderSaves();});
$("sessions-list").addEventListener("click",event=>{
  const button=event.target.closest("button[data-action]");
  if(!button)return;
  const id=button.dataset.id,action=button.dataset.action;
  if(action==="resume"){resumeSession(id);return;}
  if(action==="view"||action==="view-details"){viewSessionResults(id);return;}
  if(action==="delete"){
    if(!confirm(saveText().deleteConfirm))return;
    const sessions=loadSessions().filter(item=>item.sessionId!==id);
    localStorage.setItem(SESSIONS_KEY,JSON.stringify(sessions));renderSaves();
  }
});



const EXAMPLES_EN_BE={"sai":["Please contact reception when you leave.","Калі будзеце сыходзіць, калі ласка, звярніцеся да адміністратара."],"ni_sai":["An information session was held when the new system was introduced.","З нагоды ўвядзення новай сістэмы правялі інфармацыйную сустрэчу."],"totan":["The moment I opened the window, a cold wind blew in.","Як толькі я адчыніў акно, у пакой уварваўся халодны вецер."],"ka_to_omou":["Just when I thought the child was crying, they suddenly burst out laughing.","Не паспелі мы падумаць, што дзіця плача, як яно раптам засмяялася."],"ka_nai":["The students left the classroom before the bell had even finished ringing.","Вучні выйшлі з класа яшчэ да таго, як званок паспеў адзвінець."],"saichu":["I'm in the middle of a meeting, so I'll call you later.","Я зараз на нарадзе, таму патэлефаную пазней."],"uchini":["Please enjoy it while it is still warm.","Калі ласка, з'ешце гэта, пакуль яно яшчэ цёплае."],"bakari_ippou":["The population in this area keeps declining.","Насельніцтва гэтага раёна працягвае змяншацца."],"you_to":["The train is just about to leave the station.","Цягнік вось-вось адправіцца са станцыі."],"tsutsu_aru":["The economy is gradually recovering.","Эканоміка паступова аднаўляецца."],"tsutsu":["I revised the plan while checking the issues.","Я змяніў план, адначасова правяраючы праблемныя моманты."],"te_hajimete":["Only after living alone did I understand how hard my parents had worked.","Толькі пачаўшы жыць самастойна, я зразумеў, як шмат працавалі мае бацькі."],"ue_de":["Please check the details before submitting your application.","Калі ласка, праверце змест перад падачай заяўкі."],"shidai":["I will contact you as soon as the details become clear.","Я звяжуся з вамі, як толькі стануць вядомыя падрабязнасці."],"te_irai":["I have been using Japanese every day since I came to Japan.","З таго часу, як я прыехаў у Японію, я штодня карыстаюся японскай мовай."],"te_kara":["You cannot enter this room unless you obtain permission first.","У гэты пакой нельга ўваходзіць, пакуль не атрымаеце дазвол."],"wo_hajime":["Redevelopment is progressing in many cities, starting with Tokyo.","У многіх гарадах, пачынаючы з Токіо, працягваецца рэканструкцыя."],"kara_shite":["Just from the way he speaks, you can tell he is experienced.","Ужо па яго манеры гаварыць зразумела, што ён мае вялікі досвед."],"ni_watatte":["The survey was conducted throughout the country.","Апытанне правялі па ўсёй краіне."],"wo_tsuujite":["Tourists visit this shop throughout the year.","На працягу ўсяго года гэты магазін наведваюць турысты."],"kagiri":["As far as I know, that story is not true.","Наколькі мне вядома, гэтая гісторыя не адпавядае рэчаіснасці."],"dake":["Let's do everything we can.","Давайце зробім усё, што ў нашых сілах."],"ni_kagiri":["Admission is free today only.","Толькі сёння ўваход бясплатны."],"kagiri_wa":["As long as you live here, you must follow these rules.","Пакуль вы жывяце тут, вы павінны выконваць гэтыя правілы."],"kagiri_dewa":["As far as I have checked, no problems were found.","Наколькі мне ўдалося праверыць, праблем не выяўлена."],"ni_kagitte":["The train is always late on the very days I'm in a hurry.","Менавіта ў тыя дні, калі я спяшаюся, цягнік заўсёды спазняецца."],"ni_kagirazu":["This system is available not only to students but also to working adults.","Гэтай сістэмай могуць карыстацца не толькі студэнты, але і працоўныя."],"nominarazu":["He can speak not only English but also Chinese.","Ён размаўляе не толькі па-англійску, але і па-кітайску."],"bakari_ka":["Not only did he fail to apologize, but he also started blaming the other person.","Ён не толькі не папрасіў прабачэння, але і пачаў вінаваціць суразмоўцу."],"wa_motoyori":["This facility is open to the general public as well as specialists.","Гэтая ўстанова адкрыта не толькі для спецыялістаў, але і для шырокай публікі."],"ue_ni":["This shop is inexpensive, and what's more, it is close to the station.","Гэты магазін не толькі танны, але і знаходзіцца недалёка ад станцыі."],"ni_kanshite":["There are three points I would like to confirm regarding the contract.","Я хацеў бы ўдакладніць тры моманты, якія датычацца кантракта."],"wo_megutte":["Residents are divided over the new development plan.","Меркаванні жыхароў наконт новага плана забудовы падзяліліся."],"ni_kakete":["When it comes to cooking, no one can match her.","Калі гаворка ідзе пра кулінарыю, ёй няма роўных."],"ni_taishite":["My older brother is cautious, whereas my younger brother is quite bold.","Мой старэйшы брат асцярожны, у адрозненне ад малодшага, які даволі смелы."],"ni_kotaete":["In response to residents' requests, the library's opening hours were extended.","У адказ на просьбы жыхароў гадзіны працы бібліятэкі павялічылі."],"wo_moto":["This film was made based on an actual incident.","Гэты фільм зняты на аснове рэальнай падзеі."],"ni_motozuki":["Measures were decided based on the survey results.","Меры вызначылі на падставе вынікаў апытання."],"ni_sotte":["Please proceed with the work according to the plan.","Калі ласка, выконвайце працу ў адпаведнасці з планам."],"no_moto":["The experiment was conducted under the guidance of an expert.","Эксперымент правялі пад кіраўніцтвам спецыяліста."],"mukeda":["This learning material was designed for intermediate learners.","Гэты навучальны матэрыял прызначаны для вучняў сярэдняга ўзроўню."]};
Object.entries(EXAMPLES_EN_BE).forEach(([id,pair])=>{EXAMPLES[id]=EXAMPLES[id]||Array(9).fill("");while(EXAMPLES[id].length<9)EXAMPLES[id].push("");EXAMPLES[id].push(pair[0],pair[1]);});

Object.assign(UI.en,{"pageTitle":"N631 Final Exam Review · N2 Grammar","brandTitle":"Final Exam Review","brandSubtitle":"N631 class · 9 December 2026","home":"Home","homeEyebrow":"9 December 2026 · Final exam","homeTitleA":"Make Japanese","homeTitleB":"your own.","homeLede":"Learn, practise and make steady progress.","metaGrammar":"Grammar review","metaLanguages":"11 explanation languages","metaHistory":"Study history","stepOne":"STEP 1","languageHeading":"Choose your explanation language","languagePrompt":"Questions and answer choices remain in Japanese.","languageLabel":"Explanation language","prepareHome":"Next: choose a subject","savedHeading":"Saved study sessions","savedIntro":"Your learning history saved in this browser.","footerCourse":"N631 · Final exam review","creatorCredit":"Created by Kenta","homePandaCaption":"Let's study together!","subjectStep":"STEP 2","subjectHeading":"Choose a subject","subjectIntro":"Select the subject you want to review.","subjectGrammar":"N2 Grammar","subjectDescription":"Shin Kanzen Master · Chapters 1–8","chapterLabel":"Chapter","grammarItems":"grammar points","questionCount":"Question","questionOf":"of","reminder":"Reminder","jumpLabel":"Go to question","jump":"Go","saveProgress":"Save progress","dontKnow":"I don't know","whyContext":"The grammar pattern fits the meaning and relationship expressed in this sentence.","translationUnavailable":"A translation is not available for this language.","notAnswered":"Not answered","translation":"Translation","whyTitle":"Why is this answer correct?","yourAnswer":"Your answer","restartWarningTitle":"Before restarting","restartWarningHeading":"Your current progress will be deleted.","restartWarningText":"If you restart without saving, these answers will be lost and this session will not have a results summary.","restartSave":"Save and restart","restartDiscard":"Restart without saving","restartCancel":"Cancel","fiftyUsed":"50/50 uses","unanswered":"Unanswered","notCounted":"Not counted as incorrect","returnQuiz":"Return to quiz"});Object.assign(UI.be,{"pageTitle":"N631 · Падрыхтоўка да выніковага экзамену · Граматыка N2","brandTitle":"Падрыхтоўка да выніковага экзамену","brandSubtitle":"Клас N631 · 9 снежня 2026 года","home":"Галоўная","homeEyebrow":"9 снежня 2026 · Выніковы экзамен","homeTitleA":"Зрабі японскую мову","homeTitleB":"сваёй сілай.","homeLede":"Вучыся, практыкуйся і паступова рухайся наперад.","metaGrammar":"Паўтарэнне граматыкі","metaLanguages":"11 моў тлумачэнняў","metaHistory":"Гісторыя навучання","stepOne":"КРОК 1","languageHeading":"Выберы мову тлумачэнняў","languagePrompt":"Пытанні і варыянты адказаў застаюцца на японскай мове.","languageLabel":"Мова тлумачэнняў","prepareHome":"Далей: выбраць прадмет","savedHeading":"Захаваныя навучальныя сесіі","savedIntro":"Гісторыя навучання, захаваная ў гэтым браўзеры.","footerCourse":"N631 · Падрыхтоўка да выніковага экзамену","creatorCredit":"Стварыў Кента","homePandaCaption":"Давай вучыцца разам!","subjectStep":"КРОК 2","subjectHeading":"Выберы прадмет","subjectIntro":"Выберы прадмет для паўтарэння.","subjectGrammar":"Граматыка","subjectDescription":"Shin Kanzen Master · Раздзелы 1–8","chapterLabel":"Раздзел","grammarItems":"граматычных тэм","questionCount":"Пытанне","questionOf":"з","reminder":"Нагадванне","jumpLabel":"Перайсці да пытання","jump":"Перайсці","saveProgress":"Захаваць прагрэс","dontKnow":"Не ведаю","whyContext":"Гэтая граматычная форма адпавядае сэнсу і сувязі, выражаным у сказе.","translationUnavailable":"Пераклад на гэтую мову пакуль недаступны.","notAnswered":"Без адказу","translation":"Пераклад","whyTitle":"Чаму гэты адказ правільны?","yourAnswer":"Твой адказ","restartWarningTitle":"Перад паўторным пачаткам","restartWarningHeading":"Бягучы прагрэс будзе выдалены.","restartWarningText":"Калі пачаць нанова без захавання, гэтыя адказы будуць страчаны, а вынікі гэтай сесіі не будуць захаваны.","restartSave":"Захаваць і пачаць нанова","restartDiscard":"Пачаць нанова без захавання","restartCancel":"Скасаваць","fiftyUsed":"Выкарыстанні 50/50","unanswered":"Без адказу","notCounted":"Не лічацца памылкамі","returnQuiz":"Вярнуцца да тэста"});
const LANGUAGE_NAMES_NATIVE={"vi":"Tiếng Việt","zh-CN":"简体中文","zh-TW":"繁體中文（台灣）","ko":"한국어","es":"Español (Chile)","it":"Italiano","ne":"नेपाली","my":"မြန်မာ","fr":"Français","en":"English","be":"Беларуская"};

Object.entries({"始業":["start of classes or work","пачатак заняткаў або працы"],"負担":["burden; responsibility","цяжар; абавязак"],"商店街":["shopping street","гандлёвая вуліца"],"衰退":["decline; downturn","заняпад; спад"],"責任者":["person in charge","адказная асоба"],"応募条件":["application requirements","умовы падачы заяўкі"],"経験の有無":["whether someone has experience","наяўнасць або адсутнасць досведу"],"専門知識":["specialist knowledge","спецыяльныя веды"],"実務経験":["practical work experience","практычны досвед працы"],"消費電力":["power consumption","спажыванне электраэнергіі"],"条例":["ordinance; local regulation","пастанова; мясцовы нарматыўны акт"],"交渉":["negotiation","перамовы"],"主張":["claim; assertion","сцвярджэнне; пазіцыя"],"審査":["screening; examination","праверка; экспертыза"],"合意":["agreement; consensus","згода; кансэнсус"],"民話":["folk tale","народная казка"],"流暢":["fluent; fluency","свабодны; беглы"],"管理体制":["management system","сістэма кіравання"]}).forEach(([word,meanings])=>{if(PANDA_VOCAB[word]){PANDA_VOCAB[word].meaning.en=meanings[0];PANDA_VOCAB[word].meaning.be=meanings[1];}});
PANDA_EXTRA.en=["Take your time to think.","Which expression connects these two ideas?","The context often points to the answer.","Notice what changes in the sentence.","This pattern has a specific nuance.","Let's compare the choices one by one."];
PANDA_EXTRA.be=["Не спяшайся, падумай спакойна.","Які выраз звязвае гэтыя дзве думкі?","Кантэкст часта падказвае адказ.","Звярні ўвагу на тое, што змяняецца ў сказе.","Гэтая форма мае пэўнае адценне значэння.","Давай параўнаем варыянты адзін за адным."];
Object.assign(UI.en,RESULT_UI.en);Object.assign(UI.be,RESULT_UI.be);

// Complete the interface dictionaries for every selectable language.
const UI_PATCHES = {"vi":{"pageTitle":"Ôn tập thi cuối kỳ N631 · Ngữ pháp N2","brandTitle":"Ôn tập thi cuối kỳ","brandSubtitle":"Lớp N631 · ngày 9 tháng 12 năm 2026","homeEyebrow":"Ngày 9 tháng 12 năm 2026 · Thi cuối kỳ","homeTitleA":"Biến tiếng Nhật","homeTitleB":"thành thế mạnh của bạn.","homeLede":"Học, luyện tập và tiến bộ từng bước.","metaGrammar":"Ôn tập ngữ pháp","metaLanguages":"Giải thích bằng 11 ngôn ngữ","metaHistory":"Lịch sử học tập","stepOne":"BƯỚC 1","languageHeading":"Chọn ngôn ngữ giải thích","languagePrompt":"Câu hỏi và các lựa chọn vẫn bằng tiếng Nhật.","languageLabel":"Ngôn ngữ giải thích","prepareHome":"Tiếp theo: chọn môn học","savedHeading":"Các buổi học đã lưu","savedIntro":"Lịch sử học tập được lưu trong trình duyệt này.","footerCourse":"N631 · Ôn tập thi cuối kỳ","creatorCredit":"Được tạo bởi Kenta","homePandaCaption":"Cùng ôn tập nhé!","subjectStep":"BƯỚC 2","subjectHeading":"Chọn môn học","subjectIntro":"Chọn môn bạn muốn ôn tập.","subjectGrammar":"Ngữ pháp N2","subjectName":"Ngữ pháp N2","subjectDescription":"Shin Kanzen Master · Bài 1–8","chapterLabel":"Bài {n}","grammarItems":"{n} điểm ngữ pháp","questionCount":"Câu","questionOf":"trên","reminder":"Ghi nhớ","jumpLabel":"Đến câu hỏi","jump":"Đến","viewScore":"Xem kết quả","saveProgress":"Lưu tiến độ","dontKnow":"Tôi không biết","pausedEyebrow":"ĐÃ LƯU TIẾN ĐỘ","progressReviewEyebrow":"KẾT QUẢ TẠM THỜI","progressReviewTitle":"Tổng kết tạm thời","scoreHeadline":"Tổng kết buổi học","scoreSubline":"Kết quả chi tiết theo từng bài.","answerUnavailable":"Không có thông tin","chooseContinuation":"Chọn phần tiếp theo của câu","chooseGrammar":"Chọn đáp án đúng","wrongAnswer":"Câu trả lời của bạn","notAnswered":"Chưa trả lời","translation":"Bản dịch","translationUnavailable":"Chưa có bản dịch cho ngôn ngữ này.","whyTitle":"Tại sao đáp án này đúng?","whyContext":"Mẫu ngữ pháp này phù hợp với ý nghĩa và mối quan hệ được thể hiện trong câu.","yourAnswer":"Câu trả lời của bạn","restartWarningTitle":"Trước khi làm lại","restartWarningHeading":"Tiến độ hiện tại sẽ bị xóa.","restartWarningText":"Nếu bạn làm lại mà không lưu, các câu trả lời này sẽ bị mất và bạn sẽ không có kết quả cho phiên này.","restartSave":"Lưu và làm lại","restartDiscard":"Làm lại mà không lưu","restartCancel":"Hủy","fiftyUsed":"Số lần dùng 50/50","unanswered":"Chưa trả lời","notCounted":"Không tính là câu sai","returnQuiz":"Quay lại bài kiểm tra","reviewTitle":"Ôn tập ngữ pháp · Bài 1–8","reviewIntro":"Ôn lại các mẫu ngữ pháp và cách sử dụng trong cả tám bài trước khi bắt đầu.","referenceNote":"Các mẫu ngữ pháp xuất hiện trong câu hỏi và lựa chọn."},"zh-CN":{"pageTitle":"N631期末考试复习 · N2语法","brandTitle":"期末考试复习","brandSubtitle":"N631班 · 2026年12月9日","homeEyebrow":"2026年12月9日 · 期末考试","homeTitleA":"把日语变成","homeTitleB":"自己的实力。","homeLede":"学习、练习，一步一步进步。","metaGrammar":"语法复习","metaLanguages":"11种语言讲解","metaHistory":"学习记录","stepOne":"步骤 1","languageHeading":"请选择讲解语言","languagePrompt":"题目和选项均使用日语。","languageLabel":"讲解语言","prepareHome":"下一步：选择科目","savedHeading":"已保存的学习记录","savedIntro":"保存在此浏览器中的学习记录。","footerCourse":"N631 · 期末考试复习","creatorCredit":"制作：Kenta","homePandaCaption":"一起复习吧！","subjectStep":"步骤 2","subjectHeading":"请选择科目","subjectIntro":"选择要复习的科目。","subjectGrammar":"N2语法","subjectName":"N2语法","subjectDescription":"新完全マスター · 第1–8课","chapterLabel":"第{n}课","grammarItems":"{n}个语法项目","questionCount":"题目","questionOf":"/","reminder":"语法提示","jumpLabel":"跳转至题目","jump":"跳转","viewScore":"查看成绩","saveProgress":"保存进度","dontKnow":"不知道","pausedEyebrow":"进度已保存","progressReviewEyebrow":"阶段性结果","progressReviewTitle":"阶段总结","scoreHeadline":"本次学习总结","scoreSubline":"查看各章节的详细成绩。","answerUnavailable":"暂无信息","chooseContinuation":"选择正确的后续句子","chooseGrammar":"选择正确的语法形式","wrongAnswer":"你的答案","notAnswered":"未作答","translation":"翻译","translationUnavailable":"暂未提供此语言的翻译。","whyTitle":"为什么这个答案正确？","whyContext":"该语法形式符合句子所表达的意思及关系。","yourAnswer":"你的答案","restartWarningTitle":"重新开始之前","restartWarningHeading":"当前进度将被删除。","restartWarningText":"如果不保存就重新开始，这些答案将会丢失，也不会保留本次学习的成绩总结。","restartSave":"保存并重新开始","restartDiscard":"不保存，直接重新开始","restartCancel":"取消","fiftyUsed":"50/50使用次数","unanswered":"未作答","notCounted":"不计为答错","returnQuiz":"返回测验","reviewTitle":"语法复习 · 第1–8课","reviewIntro":"开始测验前，请先复习全部八课的语法形式和用法。","referenceNote":"题目和选项中出现的语法形式。"},"zh-TW":{"pageTitle":"N631期末考試複習 · N2文法","brandTitle":"期末考試複習","brandSubtitle":"N631班 · 2026年12月9日","homeEyebrow":"2026年12月9日 · 期末考試","homeTitleA":"把日文變成","homeTitleB":"自己的實力。","homeLede":"學習、練習，一步一步進步。","metaGrammar":"文法複習","metaLanguages":"11種語言解說","metaHistory":"學習紀錄","stepOne":"步驟 1","languageHeading":"請選擇解說語言","languagePrompt":"題目和選項皆使用日文。","languageLabel":"解說語言","prepareHome":"下一步：選擇科目","savedHeading":"已儲存的學習紀錄","savedIntro":"儲存在此瀏覽器中的學習紀錄。","footerCourse":"N631 · 期末考試複習","creatorCredit":"製作：Kenta","homePandaCaption":"一起複習吧！","subjectStep":"步驟 2","subjectHeading":"請選擇科目","subjectIntro":"選擇想要複習的科目。","subjectGrammar":"N2文法","subjectName":"N2文法","subjectDescription":"新完全マスター · 第1–8課","chapterLabel":"第{n}課","grammarItems":"{n}個文法項目","questionCount":"題目","questionOf":"/","reminder":"文法提示","jumpLabel":"跳至題目","jump":"前往","viewScore":"查看成績","saveProgress":"儲存進度","dontKnow":"不知道","pausedEyebrow":"進度已儲存","progressReviewEyebrow":"階段性結果","progressReviewTitle":"階段總結","scoreHeadline":"本次學習總結","scoreSubline":"查看各課的詳細成績。","answerUnavailable":"暫無資料","chooseContinuation":"選擇正確的後續句子","chooseGrammar":"選擇正確的文法形式","wrongAnswer":"你的答案","notAnswered":"未作答","translation":"翻譯","translationUnavailable":"目前沒有此語言的翻譯。","whyTitle":"為什麼這個答案正確？","whyContext":"此文法形式符合句子所表達的意思與關係。","yourAnswer":"你的答案","restartWarningTitle":"重新開始之前","restartWarningHeading":"目前的進度將會被刪除。","restartWarningText":"若未儲存就重新開始，這些答案將會遺失，也不會保留本次學習的結果。","restartSave":"儲存並重新開始","restartDiscard":"不儲存，直接重新開始","restartCancel":"取消","fiftyUsed":"50/50使用次數","unanswered":"未作答","notCounted":"不列為答錯","returnQuiz":"返回測驗","reviewTitle":"文法複習 · 第1–8課","reviewIntro":"開始測驗前，請先複習全部八課的文法形式與用法。","referenceNote":"題目和選項中出現的文法形式。"},"ko":{"pageTitle":"N631 기말시험 대비 · N2 문법","brandTitle":"기말시험 대비","brandSubtitle":"N631 반 · 2026년 12월 9일","homeEyebrow":"2026년 12월 9일 · 기말시험","homeTitleA":"일본어를","homeTitleB":"나만의 실력으로.","homeLede":"배우고 연습하며 한 걸음씩 나아가요.","metaGrammar":"문법 복습","metaLanguages":"11개 언어 해설","metaHistory":"학습 기록","stepOne":"1단계","languageHeading":"해설 언어를 선택하세요","languagePrompt":"문제와 선택지는 일본어로 표시됩니다.","languageLabel":"해설 언어","prepareHome":"다음: 과목 선택","savedHeading":"저장된 학습 기록","savedIntro":"이 브라우저에 저장된 학습 기록입니다.","footerCourse":"N631 · 기말시험 대비","creatorCredit":"제작: Kenta","homePandaCaption":"함께 복습해요!","subjectStep":"2단계","subjectHeading":"과목을 선택하세요","subjectIntro":"복습할 과목을 선택하세요.","subjectGrammar":"N2 문법","subjectName":"N2 문법","subjectDescription":"新完全マスター · 1~8과","chapterLabel":"제{n}과","grammarItems":"문법 항목 {n}개","questionCount":"문제","questionOf":"/","reminder":"문법 정리","jumpLabel":"문제 번호로 이동","jump":"이동","viewScore":"결과 보기","saveProgress":"진행 상황 저장","dontKnow":"모르겠어요","pausedEyebrow":"진행 상황 저장됨","progressReviewEyebrow":"중간 결과","progressReviewTitle":"중간 학습 결과","scoreHeadline":"학습 결과 요약","scoreSubline":"각 과의 자세한 결과를 확인하세요.","answerUnavailable":"정보 없음","chooseContinuation":"문장에 이어질 알맞은 표현을 고르세요","chooseGrammar":"알맞은 문법 표현을 고르세요","wrongAnswer":"내 답","notAnswered":"미응답","translation":"번역","translationUnavailable":"이 언어의 번역은 아직 제공되지 않습니다.","whyTitle":"이 답이 맞는 이유","whyContext":"이 문법 표현은 문장에 담긴 의미와 관계에 가장 잘 맞습니다.","yourAnswer":"내 답","restartWarningTitle":"다시 시작하기 전에","restartWarningHeading":"현재 진행 상황이 삭제됩니다.","restartWarningText":"저장하지 않고 다시 시작하면 지금까지의 답변이 사라지고 이 세션의 결과도 남지 않습니다.","restartSave":"저장하고 다시 시작","restartDiscard":"저장하지 않고 다시 시작","restartCancel":"취소","fiftyUsed":"50/50 사용 횟수","unanswered":"미응답","notCounted":"오답으로 계산되지 않음","returnQuiz":"퀴즈로 돌아가기","reviewTitle":"문법 복습 · 1~8과","reviewIntro":"퀴즈를 시작하기 전에 8개 과의 문법 형태와 사용법을 복습하세요.","referenceNote":"문제와 선택지에 등장하는 문법 표현."},"es":{"pageTitle":"Repaso del examen final N631 · Gramática N2","brandTitle":"Repaso del examen final","brandSubtitle":"Clase N631 · 9 de diciembre de 2026","homeEyebrow":"9 de diciembre de 2026 · Examen final","homeTitleA":"Convierte el japonés","homeTitleB":"en tu propia fortaleza.","homeLede":"Aprende, practica y avanza paso a paso.","metaGrammar":"Repaso de gramática","metaLanguages":"Explicaciones en 11 idiomas","metaHistory":"Historial de estudio","stepOne":"PASO 1","languageHeading":"Elige el idioma de las explicaciones","languagePrompt":"Las preguntas y las opciones siguen estando en japonés.","languageLabel":"Idioma de las explicaciones","prepareHome":"Siguiente: elegir una materia","savedHeading":"Sesiones de estudio guardadas","savedIntro":"Tu historial de aprendizaje guardado en este navegador.","footerCourse":"N631 · Repaso del examen final","creatorCredit":"Creado por Kenta","homePandaCaption":"¡Vamos a repasar juntos!","subjectStep":"PASO 2","subjectHeading":"Elige una materia","subjectIntro":"Selecciona la materia que quieres repasar.","subjectGrammar":"Gramática N2","subjectName":"Gramática N2","subjectDescription":"Shin Kanzen Master · capítulos 1–8","chapterLabel":"Capítulo {n}","grammarItems":"{n} puntos gramaticales","questionCount":"Pregunta","questionOf":"de","reminder":"Recordatorio","jumpLabel":"Ir a la pregunta","jump":"Ir","viewScore":"Ver resultados","saveProgress":"Guardar el progreso","dontKnow":"No lo sé","pausedEyebrow":"PROGRESO GUARDADO","progressReviewEyebrow":"RESULTADOS PROVISIONALES","progressReviewTitle":"Resumen provisional","scoreHeadline":"Resumen de la sesión","scoreSubline":"Consulta tus resultados detallados por capítulo.","answerUnavailable":"No disponible","chooseContinuation":"Elige la continuación correcta de la frase","chooseGrammar":"Elige la forma gramatical correcta","wrongAnswer":"Tu respuesta","notAnswered":"Sin responder","translation":"Traducción","translationUnavailable":"La traducción a este idioma no está disponible.","whyTitle":"¿Por qué es correcta esta respuesta?","whyContext":"Esta estructura gramatical encaja con el significado y la relación expresados en la frase.","yourAnswer":"Tu respuesta","restartWarningTitle":"Antes de volver a empezar","restartWarningHeading":"Se eliminará tu progreso actual.","restartWarningText":"Si vuelves a empezar sin guardar, perderás estas respuestas y no tendrás un resumen de esta sesión.","restartSave":"Guardar y volver a empezar","restartDiscard":"Volver a empezar sin guardar","restartCancel":"Cancelar","fiftyUsed":"Usos del 50/50","unanswered":"Sin responder","notCounted":"No cuentan como errores","returnQuiz":"Volver al cuestionario","reviewTitle":"Repaso de gramática · capítulos 1–8","reviewIntro":"Repasa las estructuras gramaticales y sus usos en los ocho capítulos antes de empezar.","referenceNote":"Estructuras gramaticales que aparecen en las preguntas y opciones."},"it":{"pageTitle":"Ripasso dell'esame finale N631 · Grammatica N2","brandTitle":"Ripasso dell'esame finale","brandSubtitle":"Classe N631 · 9 dicembre 2026","homeEyebrow":"9 dicembre 2026 · Esame finale","homeTitleA":"Trasforma il giapponese","homeTitleB":"in una tua capacità.","homeLede":"Studia, esercitati e migliora un passo alla volta.","metaGrammar":"Ripasso di grammatica","metaLanguages":"Spiegazioni in 11 lingue","metaHistory":"Cronologia dello studio","stepOne":"PASSO 1","languageHeading":"Scegli la lingua delle spiegazioni","languagePrompt":"Le domande e le opzioni restano in giapponese.","languageLabel":"Lingua delle spiegazioni","prepareHome":"Avanti: scegli una materia","savedHeading":"Sessioni di studio salvate","savedIntro":"La cronologia di apprendimento salvata in questo browser.","footerCourse":"N631 · Ripasso dell'esame finale","creatorCredit":"Creato da Kenta","homePandaCaption":"Ripassiamo insieme!","subjectStep":"PASSO 2","subjectHeading":"Scegli una materia","subjectIntro":"Seleziona la materia da ripassare.","subjectGrammar":"Grammatica N2","subjectName":"Grammatica N2","subjectDescription":"Shin Kanzen Master · capitoli 1–8","chapterLabel":"Capitolo {n}","grammarItems":"{n} punti grammaticali","questionCount":"Domanda","questionOf":"di","reminder":"Promemoria","jumpLabel":"Vai alla domanda","jump":"Vai","viewScore":"Vedi i risultati","saveProgress":"Salva i progressi","dontKnow":"Non lo so","pausedEyebrow":"PROGRESSI SALVATI","progressReviewEyebrow":"RISULTATI PARZIALI","progressReviewTitle":"Riepilogo provvisorio","scoreHeadline":"Riepilogo della sessione","scoreSubline":"Consulta i risultati dettagliati per ogni capitolo.","answerUnavailable":"Non disponibile","chooseContinuation":"Scegli la continuazione corretta della frase","chooseGrammar":"Scegli la forma grammaticale corretta","wrongAnswer":"La tua risposta","notAnswered":"Senza risposta","translation":"Traduzione","translationUnavailable":"La traduzione in questa lingua non è disponibile.","whyTitle":"Perché questa risposta è corretta?","whyContext":"Questa struttura grammaticale corrisponde al significato e alla relazione espressi nella frase.","yourAnswer":"La tua risposta","restartWarningTitle":"Prima di ricominciare","restartWarningHeading":"I progressi attuali verranno eliminati.","restartWarningText":"Se ricominci senza salvare, queste risposte andranno perse e non avrai un riepilogo di questa sessione.","restartSave":"Salva e ricomincia","restartDiscard":"Ricomincia senza salvare","restartCancel":"Annulla","fiftyUsed":"Utilizzi del 50/50","unanswered":"Senza risposta","notCounted":"Non vengono conteggiate come errori","returnQuiz":"Torna al quiz","reviewTitle":"Ripasso di grammatica · capitoli 1–8","reviewIntro":"Prima di iniziare, ripassa le strutture grammaticali e i loro usi in tutti e otto i capitoli.","referenceNote":"Strutture grammaticali presenti nelle domande e nelle opzioni."},"ne":{"pageTitle":"N631 अन्तिम परीक्षाको तयारी · N2 व्याकरण","brandTitle":"अन्तिम परीक्षाको तयारी","brandSubtitle":"N631 कक्षा · ९ डिसेम्बर २०२६","homeEyebrow":"९ डिसेम्बर २०२६ · अन्तिम परीक्षा","homeTitleA":"जापानी भाषालाई","homeTitleB":"आफ्नो सीप बनाऔँ।","homeLede":"सिक्नुहोस्, अभ्यास गर्नुहोस् र बिस्तारै अगाडि बढ्नुहोस्।","metaGrammar":"व्याकरणको पुनरावृत्ति","metaLanguages":"११ भाषामा व्याख्या","metaHistory":"अध्ययन इतिहास","stepOne":"चरण १","languageHeading":"व्याख्याको भाषा छान्नुहोस्","languagePrompt":"प्रश्न र उत्तरका विकल्प जापानी भाषामै रहनेछन्।","languageLabel":"व्याख्याको भाषा","prepareHome":"अर्को: विषय छान्नुहोस्","savedHeading":"सुरक्षित गरिएका अध्ययन सत्रहरू","savedIntro":"यस ब्राउजरमा सुरक्षित गरिएको तपाईंको अध्ययन इतिहास।","footerCourse":"N631 · अन्तिम परीक्षाको तयारी","creatorCredit":"Kenta द्वारा तयार","homePandaCaption":"सँगै अभ्यास गरौँ!","subjectStep":"चरण २","subjectHeading":"विषय छान्नुहोस्","subjectIntro":"पुनरावृत्ति गर्न चाहेको विषय छान्नुहोस्।","subjectGrammar":"N2 व्याकरण","subjectName":"N2 व्याकरण","subjectDescription":"Shin Kanzen Master · पाठ १–८","chapterLabel":"पाठ {n}","grammarItems":"{n} व्याकरण बुँदाहरू","questionCount":"प्रश्न","questionOf":"मध्ये","reminder":"स्मरण","jumpLabel":"प्रश्नमा जानुहोस्","jump":"जानुहोस्","viewScore":"नतिजा हेर्नुहोस्","saveProgress":"प्रगति सुरक्षित गर्नुहोस्","dontKnow":"मलाई थाहा छैन","pausedEyebrow":"प्रगति सुरक्षित गरियो","progressReviewEyebrow":"अन्तरिम नतिजा","progressReviewTitle":"अन्तरिम सारांश","scoreHeadline":"अध्ययन सत्रको सारांश","scoreSubline":"प्रत्येक पाठको विस्तृत नतिजा हेर्नुहोस्।","answerUnavailable":"उपलब्ध छैन","chooseContinuation":"वाक्यको सही निरन्तरता छान्नुहोस्","chooseGrammar":"सही व्याकरणिक रूप छान्नुहोस्","wrongAnswer":"तपाईंको उत्तर","notAnswered":"उत्तर नदिइएको","translation":"अनुवाद","translationUnavailable":"यो भाषामा अनुवाद उपलब्ध छैन।","whyTitle":"यो उत्तर किन सही छ?","whyContext":"यो व्याकरणिक संरचना वाक्यमा व्यक्त अर्थ र सम्बन्धसँग मेल खान्छ।","yourAnswer":"तपाईंको उत्तर","restartWarningTitle":"फेरि सुरु गर्नुअघि","restartWarningHeading":"तपाईंको हालको प्रगति मेटिनेछ।","restartWarningText":"सुरक्षित नगरी फेरि सुरु गर्नुभयो भने यी उत्तरहरू हराउनेछन् र यस सत्रको नतिजा पनि रहनेछैन।","restartSave":"सुरक्षित गरेर फेरि सुरु गर्नुहोस्","restartDiscard":"सुरक्षित नगरी फेरि सुरु गर्नुहोस्","restartCancel":"रद्द गर्नुहोस्","fiftyUsed":"50/50 प्रयोगको संख्या","unanswered":"उत्तर नदिइएका","notCounted":"गलत उत्तरका रूपमा गणना हुँदैन","returnQuiz":"प्रश्नोत्तरीमा फर्कनुहोस्","reviewTitle":"व्याकरणको पुनरावृत्ति · पाठ १–८","reviewIntro":"सुरु गर्नुअघि सबै आठ पाठका व्याकरणिक रूप र प्रयोग दोहोर्‍याउनुहोस्।","referenceNote":"प्रश्न र विकल्पमा देखिने व्याकरणिक संरचनाहरू।"},"my":{"pageTitle":"N631 နောက်ဆုံးစာမေးပွဲ ပြင်ဆင်မှု · N2 သဒ္ဒါ","brandTitle":"နောက်ဆုံးစာမေးပွဲ ပြင်ဆင်မှု","brandSubtitle":"N631 အတန်း · ၂၀၂၆ ဒီဇင်ဘာ ၉ ရက်","homeEyebrow":"၂၀၂၆ ဒီဇင်ဘာ ၉ ရက် · နောက်ဆုံးစာမေးပွဲ","homeTitleA":"ဂျပန်ဘာသာကို","homeTitleB":"ကိုယ့်ရဲ့ အရည်အချင်းဖြစ်အောင်။","homeLede":"လေ့လာပါ၊ လေ့ကျင့်ပါ၊ တစ်ဆင့်ချင်း တိုးတက်ပါ။","metaGrammar":"သဒ္ဒါ ပြန်လည်လေ့လာခြင်း","metaLanguages":"ဘာသာစကား ၁၁ မျိုးဖြင့် ရှင်းလင်းချက်","metaHistory":"လေ့လာမှုမှတ်တမ်း","stepOne":"အဆင့် ၁","languageHeading":"ရှင်းလင်းချက်ဘာသာစကားကို ရွေးပါ","languagePrompt":"မေးခွန်းများနှင့် အဖြေရွေးချယ်စရာများကို ဂျပန်ဘာသာဖြင့်သာ ပြသပါမည်။","languageLabel":"ရှင်းလင်းချက်ဘာသာစကား","prepareHome":"နောက်တစ်ဆင့် - ဘာသာရပ်ရွေးရန်","savedHeading":"သိမ်းထားသော လေ့လာမှုအစီအစဉ်များ","savedIntro":"ဤဘရောက်ဆာတွင် သိမ်းဆည်းထားသော သင်၏လေ့လာမှုမှတ်တမ်း။","footerCourse":"N631 · နောက်ဆုံးစာမေးပွဲ ပြင်ဆင်မှု","creatorCredit":"Kenta မှ ဖန်တီးသည်","homePandaCaption":"အတူတူ ပြန်လေ့လာကြရအောင်။","subjectStep":"အဆင့် ၂","subjectHeading":"ဘာသာရပ်ကို ရွေးပါ","subjectIntro":"ပြန်လည်လေ့လာလိုသော ဘာသာရပ်ကို ရွေးပါ။","subjectGrammar":"N2 သဒ္ဒါ","subjectName":"N2 သဒ္ဒါ","subjectDescription":"Shin Kanzen Master · အခန်း ၁–၈","chapterLabel":"အခန်း {n}","grammarItems":"သဒ္ဒါအချက် {n} ခု","questionCount":"မေးခွန်း","questionOf":"ခုအနက်","reminder":"သတိပြုရန်","jumpLabel":"မေးခွန်းသို့ သွားရန်","jump":"သွားရန်","viewScore":"ရလဒ်ကြည့်ရန်","saveProgress":"တိုးတက်မှုကို သိမ်းဆည်းရန်","dontKnow":"မသိပါ","pausedEyebrow":"တိုးတက်မှုကို သိမ်းဆည်းပြီးပါပြီ","progressReviewEyebrow":"ယာယီရလဒ်","progressReviewTitle":"ယာယီအနှစ်ချုပ်","scoreHeadline":"လေ့လာမှုအစီအစဉ် အနှစ်ချုပ်","scoreSubline":"အခန်းတစ်ခန်းချင်းစီ၏ အသေးစိတ်ရလဒ်ကို ကြည့်ပါ။","answerUnavailable":"မရရှိနိုင်ပါ","chooseContinuation":"ဝါကျ၏ မှန်ကန်သော နောက်ဆက်တွဲကို ရွေးပါ","chooseGrammar":"မှန်ကန်သော သဒ္ဒါပုံစံကို ရွေးပါ","wrongAnswer":"သင်၏အဖြေ","notAnswered":"မဖြေဆိုရသေးပါ","translation":"ဘာသာပြန်ချက်","translationUnavailable":"ဤဘာသာစကားအတွက် ဘာသာပြန်ချက် မရရှိသေးပါ။","whyTitle":"ဤအဖြေသည် ဘာကြောင့် မှန်ကန်သနည်း။","whyContext":"ဤသဒ္ဒါပုံစံသည် ဝါကျတွင် ဖော်ပြထားသော အဓိပ္ပာယ်နှင့် ဆက်စပ်မှုနှင့် ကိုက်ညီသည်။","yourAnswer":"သင်၏အဖြေ","restartWarningTitle":"ပြန်လည်မစတင်မီ","restartWarningHeading":"လက်ရှိတိုးတက်မှုကို ဖျက်ပစ်မည်။","restartWarningText":"မသိမ်းဆည်းဘဲ ပြန်လည်စတင်ပါက ယခုအဖြေများ ပျောက်ဆုံးသွားပြီး ဤအစီအစဉ်၏ ရလဒ်အနှစ်ချုပ်လည်း မရှိတော့ပါ။","restartSave":"သိမ်းဆည်းပြီး ပြန်စရန်","restartDiscard":"မသိမ်းဘဲ ပြန်စရန်","restartCancel":"မလုပ်တော့ပါ","fiftyUsed":"50/50 အသုံးပြုမှုအကြိမ်ရေ","unanswered":"မဖြေဆိုရသေးသောမေးခွန်းများ","notCounted":"အမှားအဖြစ် မတွက်ပါ","returnQuiz":"မေးခွန်းစာမေးပွဲသို့ ပြန်သွားရန်","reviewTitle":"သဒ္ဒါ ပြန်လည်လေ့လာခြင်း · အခန်း ၁–၈","reviewIntro":"မစတင်မီ အခန်းရှစ်ခန်းလုံးရှိ သဒ္ဒါပုံစံများနှင့် အသုံးပြုပုံများကို ပြန်လည်လေ့လာပါ။","referenceNote":"မေးခွန်းနှင့် ရွေးချယ်စရာများတွင် ပါဝင်သော သဒ္ဒါပုံစံများ။"},"fr":{"pageTitle":"Révisions de l’examen final N631 · Grammaire N2","brandTitle":"Révisions de l’examen final","brandSubtitle":"Classe N631 · 9 décembre 2026","homeEyebrow":"9 décembre 2026 · Examen final","homeTitleA":"Fais du japonais","homeTitleB":"ta propre force.","homeLede":"Apprends, entraîne-toi et progresse pas à pas.","metaGrammar":"Révision de grammaire","metaLanguages":"Explications en 11 langues","metaHistory":"Historique des révisions","stepOne":"ÉTAPE 1","languageHeading":"Choisis la langue des explications","languagePrompt":"Les questions et les choix de réponse restent en japonais.","languageLabel":"Langue des explications","prepareHome":"Suivant : choisir une matière","savedHeading":"Sessions de révision enregistrées","savedIntro":"Ton historique d’apprentissage est enregistré dans ce navigateur.","footerCourse":"N631 · Révisions de l’examen final","creatorCredit":"Créé par Kenta","homePandaCaption":"Révisons ensemble !","subjectStep":"ÉTAPE 2","subjectHeading":"Choisis une matière","subjectIntro":"Sélectionne la matière que tu souhaites réviser.","subjectGrammar":"Grammaire","subjectName":"Grammaire N2","subjectDescription":"Shin Kanzen Master · chapitres 1 à 8","chapterLabel":"Chapitre {n}","grammarItems":"{n} points de grammaire","questionCount":"Question","questionOf":"sur","reminder":"Rappel","jumpLabel":"Aller à la question","jump":"Aller","viewScore":"Voir le bilan","saveProgress":"Sauvegarder la progression","dontKnow":"Je ne sais pas","pausedEyebrow":"PROGRESSION SAUVEGARDÉE","progressReviewEyebrow":"BILAN INTERMÉDIAIRE","progressReviewTitle":"Bilan provisoire","scoreHeadline":"Bilan de la session","scoreSubline":"Tes résultats détaillés, chapitre par chapitre.","answerUnavailable":"Non disponible","chooseContinuation":"Choisis la suite de la phrase","chooseGrammar":"Choisis la bonne réponse","wrongAnswer":"Ta réponse","notAnswered":"Sans réponse","translation":"Traduction","translationUnavailable":"La traduction n’est pas disponible dans cette langue.","whyTitle":"Pourquoi cette réponse est-elle correcte ?","whyContext":"Cette structure grammaticale correspond au sens et à la relation exprimés dans cette phrase.","yourAnswer":"Ta réponse","restartWarningTitle":"Avant de recommencer","restartWarningHeading":"Ta progression actuelle va être supprimée.","restartWarningText":"Si tu recommences sans sauvegarder, ces réponses seront perdues et tu n’auras pas de bilan pour cette session.","restartSave":"Sauvegarder et recommencer","restartDiscard":"Recommencer sans sauvegarder","restartCancel":"Annuler","fiftyUsed":"Utilisations du 50/50","unanswered":"Non répondues","notCounted":"Ne comptent pas comme des erreurs","returnQuiz":"Retour au quiz","reviewTitle":"Révision grammaticale · chapitres 1 à 8","reviewIntro":"Révise les formes grammaticales et leurs usages dans les huit chapitres avant de commencer.","referenceNote":"Formes grammaticales présentes dans les questions et les propositions."},"en":{"answerUnavailable":"Not available","chooseContinuation":"Choose the correct continuation of the sentence","chooseGrammar":"Choose the correct grammatical form","pausedEyebrow":"PROGRESS SAVED","progressReviewEyebrow":"PROGRESS RESULTS","progressReviewTitle":"Progress summary","subjectName":"N2 Grammar","viewScore":"View results","wrongAnswer":"Your answer","reviewTitle":"Grammar review · Chapters 1–8","reviewIntro":"Review the grammar forms and their uses across all eight chapters before starting.","referenceNote":"Grammar patterns appearing in the questions and answer choices."},"be":{"answerUnavailable":"Недаступна","chooseContinuation":"Выберы правільнае працягванне сказа","chooseGrammar":"Выберы правільную граматычную форму","pausedEyebrow":"ПРАГРЭС ЗАХАВАНЫ","progressReviewEyebrow":"ПРАМЕЖКАВЫЯ ВЫНІКІ","progressReviewTitle":"Прамежкавы вынік","subjectName":"Граматыка N2","viewScore":"Паглядзець вынікі","wrongAnswer":"Твой адказ","reviewTitle":"Паўтарэнне граматыкі · Раздзелы 1–8","reviewIntro":"Перад пачаткам паўтары граматычныя формы і іх ужыванне ва ўсіх васьмі раздзелах.","referenceNote":"Граматычныя формы, якія сустракаюцца ў пытаннях і варыянтах адказаў."}};
Object.entries(UI_PATCHES).forEach(([lang,translations])=>Object.assign(UI[lang],translations));
const UI_ACCESSIBILITY_PATCHES = {"vi":{"jumpInvalid":"Vui lòng nhập số từ 1 đến 100.","questionBankError":"Không thể tải bộ câu hỏi. Vui lòng tải lại trang.","homePandaAlt":"Chú gấu trúc pixel chào đón người học.","pandaAlt":"Nhân vật gấu trúc pixel."},"zh-CN":{"jumpInvalid":"请输入1到100之间的数字。","questionBankError":"题库无法使用，请重新加载页面。","homePandaAlt":"欢迎学习者的像素风熊猫。","pandaAlt":"像素风熊猫角色。"},"zh-TW":{"jumpInvalid":"請輸入1到100之間的數字。","questionBankError":"題庫無法使用，請重新載入頁面。","homePandaAlt":"歡迎學習者的像素風熊貓。","pandaAlt":"像素風熊貓角色。"},"ko":{"jumpInvalid":"1부터 100 사이의 숫자를 입력하세요.","questionBankError":"문제 은행을 불러올 수 없습니다. 페이지를 새로고침하세요.","homePandaAlt":"학습자를 반기는 픽셀 아트 판다.","pandaAlt":"픽셀 아트 판다 캐릭터."},"es":{"jumpInvalid":"Introduce un número del 1 al 100.","questionBankError":"No se puede cargar el banco de preguntas. Recarga la página.","homePandaAlt":"Panda pixelado que da la bienvenida a los estudiantes.","pandaAlt":"Personaje de panda en pixel art."},"it":{"jumpInvalid":"Inserisci un numero da 1 a 100.","questionBankError":"La banca dati delle domande non è disponibile. Ricarica la pagina.","homePandaAlt":"Panda in pixel art che dà il benvenuto agli studenti.","pandaAlt":"Mascotte panda in pixel art."},"ne":{"jumpInvalid":"कृपया १ देखि १०० सम्मको सङ्ख्या लेख्नुहोस्।","questionBankError":"प्रश्नहरूको सूची उपलब्ध छैन। कृपया पृष्ठ फेरि लोड गर्नुहोस्।","homePandaAlt":"विद्यार्थीहरूलाई स्वागत गर्ने पिक्सेल कला पाण्डा।","pandaAlt":"पिक्सेल कला पाण्डा पात्र।"},"my":{"jumpInvalid":"၁ မှ ၁၀၀ အတွင်း နံပါတ်တစ်ခု ထည့်ပါ။","questionBankError":"မေးခွန်းစာရင်းကို ဖွင့်မရပါ။ စာမျက်နှာကို ပြန်ဖွင့်ပါ။","homePandaAlt":"သင်ယူသူများကို ကြိုဆိုနေသော pixel art ပန်ဒါ။","pandaAlt":"Pixel art ပန်ဒါဇာတ်ကောင်။"},"fr":{"jumpInvalid":"Entre un numéro entre 1 et 100.","questionBankError":"La banque de questions est indisponible. Recharge la page.","homePandaAlt":"Petit panda en pixel art qui accueille les élèves.","pandaAlt":"Mascotte panda en pixel art."},"en":{"jumpInvalid":"Enter a number from 1 to 100.","questionBankError":"The question bank is unavailable. Please reload the page.","homePandaAlt":"Pixel-art panda welcoming learners.","pandaAlt":"Pixel-art panda mascot."},"be":{"jumpInvalid":"Увядзі лік ад 1 да 100.","questionBankError":"Банк пытанняў недаступны. Калі ласка, перазагрузі старонку.","homePandaAlt":"Панда ў піксельным стылі, якая вітае вучняў.","pandaAlt":"Панда-маскот у піксельным стылі."}};
Object.entries(UI_ACCESSIBILITY_PATCHES).forEach(([lang,translations])=>Object.assign(UI[lang],translations));

$("dashboard-language-select").value=localStorage.getItem(LANGUAGE_PREF_KEY)||"fr";
setExperienceMode(getExperienceMode());
translateUi();
migrateLegacySave();

renderReview();
renderSaves();
updateHomePandaLine();
screen(!localStorage.getItem(LANGUAGE_PREF_KEY)?"onboarding-language":(!player.setupComplete?"onboarding-intro":"dashboard"));
renderDashboard();
renderTraining();
console.info("N631 N2 grammar practice ready",DATA.questions.length,"questions");


// The quiz panda makes one brief movement every 15 seconds, not continuously.
(function(){
  const stage=$("mascot-stage");
  if(!stage)return;
  const reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(reduced)return;
  stage.addEventListener("animationend",event=>{
    if(event.target===stage)stage.classList.remove("panda-tick");
  });
  window.setInterval(()=>{
    if(!$("screen-quiz").classList.contains("active"))return;
    stage.classList.remove("panda-tick");
    void stage.offsetWidth;
    stage.classList.add("panda-tick");
  },15000);
})();

// Tap the small corner panda for a random, playful reaction.
(function(){
  const button=$("mascot-prank-button");
  if(!button)return;
  const moves=["hop","spin","dance","wiggle","flop"];
  let previous="";
  button.addEventListener("click",()=>{
    const choices=moves.filter(move=>move!==previous);
    const move=choices[Math.floor(Math.random()*choices.length)];
    previous=move;
    button.classList.remove(...moves.map(name=>"mascot-prank-"+name));
    void button.offsetWidth;
    button.classList.add("mascot-prank-"+move);
  });
  button.addEventListener("animationend",event=>{
    if(event.target===button.querySelector("span"))button.classList.remove(...moves.map(name=>"mascot-prank-"+name));
  });
})();
