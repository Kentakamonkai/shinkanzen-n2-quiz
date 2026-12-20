"use strict";
const DATA=window.GRAMMAR_QUIZ_DATA, STORE_KEY="shinkanzen-n2-quiz-v1";
function getBossQuizData(){const questions=window.randomAllQuiz?.collectQuestions?.()||[];return {questions,_bossMixed:true};}
const LANGS=["vi","zh-CN","zh-TW","ko","es","it","ne","my","fr","en","be"];
const UI={
vi:{eyebrow:"Biến ngữ pháp thành kỹ năng.",subtitle:"新完全マスター文法 · Bài 1–8",step1:"ステップ 01",chooseLanguage:"Chọn ngôn ngữ giải thích",languageNote:"Câu hỏi và lựa chọn luôn bằng tiếng Nhật.",language:"Ngôn ngữ",prepare:"Xem bảng ôn tập",savedProgress:"Tìm thấy phiên học đã lưu.",resume:"Tiếp tục",step2:"ステップ 02",reviewTitle:"Ôn tập ngữ pháp · Bài 6–8",reviewIntro:"Xem lại cấu trúc, cách dùng và sắc thái trước khi bắt đầu.",back:"Quay lại",startQuiz:"Bắt đầu bài kiểm tra",practice:"LUYỆN TẬP",pause:"Tạm dừng",restart:"Làm lại",fifty:"50/50",next:"Câu tiếp theo",quickReference:"TRA CỨU NHANH",referenceNote:"Bài 6–8 · cấu trúc trong các lựa chọn",paused:"Đã tạm dừng",pauseText:"Tiến độ đã được lưu trên thiết bị này.",continueQuiz:"Tiếp tục",home:"Trang chủ",finished:"HOÀN THÀNH",resultTitle:"Tổng kết buổi học",score:"Điểm",completed:"Câu đã làm",outOf:"trên 100",chapterResults:"Kết quả theo bài",reviewMistakes:"Nội dung cần ôn lại",missedQuestions:"Câu trả lời sai",retry:"Làm lại 100 câu",correct:"Chính xác!",incorrect:"Chưa chính xác",correctAnswer:"Đáp án đúng",fiftyDone:"Đã loại hai phương án sai.",allCorrect:"Tuyệt vời! Không có câu sai.",noMistakes:"Không có lỗi lặp lại đáng chú ý.",noMisses:"Không có câu sai.",reason:"Đây là cấu trúc phù hợp nhất với ngữ cảnh.",restartConfirm:"Xóa tiến độ hiện tại và bắt đầu lại?" },
"zh-CN":{eyebrow:"把语法变成真正的能力。",subtitle:"新完全マスター文法 · 第1–8课",step1:"ステップ 01",chooseLanguage:"选择讲解语言",languageNote:"题目和选项均为日语。",language:"语言",prepare:"查看复习资料",savedProgress:"发现已保存的答题进度。",resume:"继续",step2:"ステップ 02",reviewTitle:"语法复习 · 第6–8课",reviewIntro:"开始答题前，先复习语法形式、用法和语感。",back:"返回",startQuiz:"开始测验",practice:"练习模式",pause:"暂停",restart:"重新开始",fifty:"二选一",next:"下一题",quickReference:"快速查阅",referenceNote:"第6–8课 · 选项中的语法",paused:"已暂停",pauseText:"进度已保存在这台设备上。",continueQuiz:"继续测验",home:"首页",finished:"已完成",resultTitle:"本次学习总结",score:"得分",completed:"已完成题目",outOf:"共100题",chapterResults:"各课成绩",reviewMistakes:"需要复习的内容",missedQuestions:"答错的题目",retry:"重新做100题",correct:"回答正确！",incorrect:"回答错误",correctAnswer:"正确答案",fiftyDone:"已排除两个错误选项。",noMistakes:"没有明显重复出现的错误。",noMisses:"没有答错的题目。",reason:"该语法形式最符合句子的语境。",restartConfirm:"要删除当前进度并重新开始吗？"},
"zh-TW":{eyebrow:"把文法轉化為真正的能力。",subtitle:"新完全マスター文法 · 第1–8課",step1:"ステップ 01",chooseLanguage:"選擇解說語言",languageNote:"題目和選項皆為日文。",language:"語言",prepare:"查看複習資料",savedProgress:"找到已儲存的作答進度。",resume:"繼續",step2:"ステップ 02",reviewTitle:"文法複習 · 第6–8課",reviewIntro:"開始作答前，先複習文法形式、用法與語感。",back:"返回",startQuiz:"開始測驗",practice:"練習模式",pause:"暫停",restart:"重新開始",fifty:"二選一",next:"下一題",quickReference:"快速查閱",referenceNote:"第6–8課 · 選項中的文法",paused:"已暫停",pauseText:"進度已儲存在這台裝置上。",continueQuiz:"繼續測驗",home:"首頁",finished:"已完成",resultTitle:"本次學習總結",score:"得分",completed:"已完成題目",outOf:"共100題",chapterResults:"各課成績",reviewMistakes:"需要複習的內容",missedQuestions:"答錯的題目",retry:"重新作答100題",correct:"回答正確！",incorrect:"回答錯誤",correctAnswer:"正確答案",fiftyDone:"已排除兩個錯誤選項。",noMistakes:"沒有明顯重複出現的錯誤。",noMisses:"沒有答錯的題目。",reason:"此文法形式最符合句子的語境。",restartConfirm:"要刪除目前進度並重新開始嗎？"},
ko:{eyebrow:"문법을 실력으로.",subtitle:"新完全マスター文法 · 1~8과",step1:"ステップ 01",chooseLanguage:"해설 언어 선택",languageNote:"문제와 선택지는 일본어로 제공됩니다.",language:"언어",prepare:"복습 자료 보기",savedProgress:"저장된 학습 기록을 찾았습니다.",resume:"이어하기",step2:"ステップ 02",reviewTitle:"문법 복습 · 6~8과",reviewIntro:"퀴즈를 시작하기 전에 문형, 용법, 뉘앙스를 복습하세요.",back:"뒤로",startQuiz:"퀴즈 시작",practice:"연습 모드",pause:"일시 정지",restart:"다시 시작",fifty:"50:50",next:"다음 문제",quickReference:"빠른 문법 참조",referenceNote:"6~8과 · 선택지에 등장하는 문형",paused:"일시 정지됨",pauseText:"진행 상황이 이 기기에 저장되었습니다.",continueQuiz:"퀴즈 계속하기",home:"홈",finished:"완료",resultTitle:"학습 결과",score:"점수",completed:"완료한 문제",outOf:"총 100문제",chapterResults:"과별 결과",reviewMistakes:"복습할 내용",missedQuestions:"틀린 문제",retry:"100문제 다시 풀기",correct:"정답입니다!",incorrect:"오답입니다",correctAnswer:"정답",fiftyDone:"오답 두 개를 제외했습니다.",noMistakes:"반복적으로 틀린 문형이 없습니다.",noMisses:"틀린 문제가 없습니다.",reason:"이 문법 형식이 문맥에 가장 잘 맞습니다.",restartConfirm:"현재 진행 상황을 지우고 다시 시작할까요?"},
es:{eyebrow:"Convierte la gramática en una habilidad.",subtitle:"新完全マスター文法 · Capítulos 1–8",step1:"ステップ 01",chooseLanguage:"Elige el idioma de las explicaciones",languageNote:"Las preguntas y las alternativas están en japonés.",language:"Idioma",prepare:"Ver el material de repaso",savedProgress:"Se encontró una sesión guardada.",resume:"Continuar",step2:"ステップ 02",reviewTitle:"Repaso de gramática · capítulos 6–8",reviewIntro:"Repasa las formas, sus usos y matices antes de empezar.",back:"Volver",startQuiz:"Comenzar la prueba",practice:"MODO DE PRÁCTICA",pause:"Pausa",restart:"Reiniciar",fifty:"50/50",next:"Siguiente pregunta",quickReference:"CONSULTA RÁPIDA",referenceNote:"Capítulos 6–8 · formas en las alternativas",paused:"Sesión en pausa",pauseText:"Tu avance quedó guardado en este dispositivo.",continueQuiz:"Seguir con la prueba",home:"Inicio",finished:"SESIÓN COMPLETADA",resultTitle:"Resumen de la sesión",score:"Puntaje",completed:"Preguntas respondidas",outOf:"de 100",chapterResults:"Resultados por capítulo",reviewMistakes:"Contenidos que conviene repasar",missedQuestions:"Preguntas incorrectas",retry:"Volver a responder las 100 preguntas",correct:"¡Correcto!",incorrect:"Respuesta incorrecta",correctAnswer:"Respuesta correcta",fiftyDone:"Se eliminaron dos alternativas incorrectas.",noMistakes:"No se observan errores repetidos.",noMisses:"No hay respuestas incorrectas.",reason:"Esta estructura gramatical es la que mejor calza con el contexto.",restartConfirm:"¿Quieres borrar el avance actual y comenzar de nuevo?"},
it:{eyebrow:"Trasforma la grammatica in abilità.",subtitle:"新完全マスター文法 · Capitoli 1–8",step1:"ステップ 01",chooseLanguage:"Scegli la lingua delle spiegazioni",languageNote:"Domande e risposte sono in giapponese.",language:"Lingua",prepare:"Apri la scheda di ripasso",savedProgress:"È stata trovata una sessione salvata.",resume:"Riprendi",step2:"ステップ 02",reviewTitle:"Ripasso grammaticale · capitoli 6–8",reviewIntro:"Ripassa forme, usi e sfumature prima di iniziare il quiz.",back:"Indietro",startQuiz:"Inizia il quiz",practice:"MODALITÀ ESERCIZIO",pause:"Pausa",restart:"Ricomincia",fifty:"50/50",next:"Domanda successiva",quickReference:"CONSULTAZIONE RAPIDA",referenceNote:"Capitoli 6–8 · forme nelle opzioni",paused:"Sessione in pausa",pauseText:"I tuoi progressi sono salvati su questo dispositivo.",continueQuiz:"Continua il quiz",home:"Home",finished:"SESSIONE COMPLETATA",resultTitle:"Riepilogo della sessione",score:"Punteggio",completed:"Domande completate",outOf:"su 100",chapterResults:"Risultati per capitolo",reviewMistakes:"Argomenti da ripassare",missedQuestions:"Domande sbagliate",retry:"Rifai le 100 domande",correct:"Corretto!",incorrect:"Non corretto",correctAnswer:"Risposta corretta",fiftyDone:"Sono state eliminate due opzioni errate.",noMistakes:"Non emergono errori ricorrenti.",noMisses:"Nessuna risposta errata.",reason:"Questa forma grammaticale è la più adatta al contesto.",restartConfirm:"Cancellare i progressi attuali e ricominciare?"},
ne:{eyebrow:"व्याकरणलाई सीपमा बदल्नुहोस्।",subtitle:"新完全マスター文法 · पाठ १–८",step1:"ステップ 01",chooseLanguage:"व्याख्याको भाषा छान्नुहोस्",languageNote:"प्रश्न र विकल्प जापानी भाषामा छन्।",language:"भाषा",prepare:"पुनरावृत्ति सामग्री हेर्नुहोस्",savedProgress:"सुरक्षित गरिएको अभ्यास भेटियो।",resume:"जारी राख्नुहोस्",step2:"ステップ 02",reviewTitle:"व्याकरण पुनरावृत्ति · पाठ ६–८",reviewIntro:"क्विज सुरु गर्नुअघि रूप, प्रयोग र सूक्ष्म अर्थ पुनरावलोकन गर्नुहोस्।",back:"पछाडि",startQuiz:"क्विज सुरु गर्नुहोस्",practice:"अभ्यास मोड",pause:"रोक्नुहोस्",restart:"फेरि सुरु गर्नुहोस्",fifty:"५०/५०",next:"अर्को प्रश्न",quickReference:"छिटो सन्दर्भ",referenceNote:"पाठ ६–८ · विकल्पमा आएका व्याकरण रूप",paused:"अभ्यास रोकिएको छ",pauseText:"तपाईंको प्रगति यही उपकरणमा सुरक्षित छ।",continueQuiz:"क्विज जारी राख्नुहोस्",home:"मुखपृष्ठ",finished:"सत्र पूरा भयो",resultTitle:"सत्रको नतिजा",score:"अङ्क",completed:"पूरा गरिएका प्रश्न",outOf:"१०० मध्ये",chapterResults:"पाठअनुसार नतिजा",reviewMistakes:"पुनरावृत्ति गर्नुपर्ने विषय",missedQuestions:"गलत उत्तर भएका प्रश्न",retry:"१०० प्रश्न फेरि गर्नुहोस्",correct:"सही!",incorrect:"गलत उत्तर",correctAnswer:"सही उत्तर",fiftyDone:"दुईवटा गलत विकल्प हटाइयो।",noMistakes:"बारम्बार दोहोरिएका गल्ती भेटिएनन्।",noMisses:"गलत उत्तर छैन।",reason:"यो व्याकरण रूप वाक्यको सन्दर्भसँग सबैभन्दा उपयुक्त छ।",restartConfirm:"हालको प्रगति मेटाएर फेरि सुरु गर्ने?"},
my:{eyebrow:"သဒ္ဒါကို ကျွမ်းကျင်မှုအဖြစ် ပြောင်းလဲပါ။",subtitle:"新完全マスター文法 · အခန်း ၁–၈",step1:"ステップ 01",chooseLanguage:"ရှင်းလင်းချက်ဘာသာစကား ရွေးပါ",languageNote:"မေးခွန်းနှင့် ရွေးချယ်စရာများသည် ဂျပန်ဘာသာဖြစ်သည်။",language:"ဘာသာစကား",prepare:"ပြန်လည်လေ့လာရန် ဖွင့်ပါ",savedProgress:"သိမ်းထားသော လေ့ကျင့်မှုကို တွေ့ရှိသည်။",resume:"ဆက်လုပ်ရန်",step2:"ステップ 02",reviewTitle:"သဒ္ဒါ ပြန်လည်လေ့လာခြင်း · အခန်း ၆–၈",reviewIntro:"စတင်မဖြေဆိုမီ ပုံစံနှင့် အသုံးပြုပုံကို ပြန်ဖတ်ပါ။",back:"နောက်သို့",startQuiz:"မေးခွန်းစတင်ရန်",practice:"လေ့ကျင့်မှု",pause:"ခဏရပ်ရန်",restart:"ပြန်စရန်",fifty:"၅၀/၅၀",next:"နောက်မေးခွန်း",quickReference:"အမြန်ကိုးကားရန်",referenceNote:"အခန်း ၆–၈ · ရွေးချယ်စရာများရှိ သဒ္ဒါပုံစံများ",paused:"ခဏရပ်ထားသည်",pauseText:"သင်၏တိုးတက်မှုကို ဤစက်တွင် သိမ်းထားသည်။",continueQuiz:"ဆက်လက်ဖြေဆိုရန်",home:"ပင်မစာမျက်နှာ",finished:"ပြီးဆုံးပါပြီ",resultTitle:"လေ့လာမှုရလဒ်",score:"ရမှတ်",completed:"ဖြေဆိုပြီးသော မေးခွန်း",outOf:"၁၀၀ ခုအနက်",chapterResults:"အခန်းအလိုက် ရလဒ်",reviewMistakes:"ပြန်လည်လေ့လာရန်",missedQuestions:"မှားယွင်းသော မေးခွန်းများ",retry:"မေးခွန်း ၁၀၀ ကို ပြန်ဖြေပါ",correct:"မှန်ကန်ပါသည်!",incorrect:"မမှန်ပါ",correctAnswer:"အဖြေမှန်",fiftyDone:"မမှန်သော ရွေးချယ်စရာနှစ်ခုကို ဖယ်ရှားထားသည်။",noMistakes:"ထပ်ခါတလဲလဲ မှားသော ပုံစံမတွေ့ပါ။",noMisses:"မှားသောအဖြေ မရှိပါ။",reason:"ဤသဒ္ဒါပုံစံသည် ဝါကျအခြေအနေနှင့် အကိုက်ညီဆုံးဖြစ်သည်။",restartConfirm:"လက်ရှိတိုးတက်မှုကို ဖျက်ပြီး ပြန်စမလား။"},
fr:{eyebrow:"Fais de la grammaire une compétence active.",subtitle:"新完全マスター文法 · Chapitres 1–8",step1:"ステップ 01",chooseLanguage:"Choisis la langue des explications",languageNote:"Les questions et les propositions sont en japonais.",language:"Langue",prepare:"Afficher la fiche de révision",savedProgress:"Une session sauvegardée a été trouvée.",resume:"Reprendre",step2:"ステップ 02",reviewTitle:"Révision grammaticale · chapitres 6 à 8",reviewIntro:"Relis les formes, leurs usages et leurs nuances avant de commencer.",back:"Retour",startQuiz:"Commencer le quiz",practice:"MODE ENTRAÎNEMENT",pause:"Pause",restart:"Recommencer",fifty:"50/50",next:"Question suivante",quickReference:"RÉFÉRENCE RAPIDE",referenceNote:"Chapitres 6 à 8 · formes présentes dans les propositions",paused:"Session en pause",pauseText:"Ta progression est sauvegardée sur cet appareil.",continueQuiz:"Reprendre le quiz",home:"Accueil",finished:"SESSION TERMINÉE",resultTitle:"Bilan de ta session",score:"Score",completed:"Questions terminées",outOf:"sur 100",chapterResults:"Résultats par chapitre",reviewMistakes:"Points à revoir",missedQuestions:"Questions ratées",retry:"Recommencer les 100 questions",correct:"Bonne réponse !",incorrect:"Ce n'est pas la bonne réponse",correctAnswer:"Bonne réponse",fiftyDone:"Deux propositions incorrectes ont été éliminées.",noMistakes:"Aucune erreur récurrente notable.",noMisses:"Aucune réponse incorrecte.",reason:"Cette forme grammaticale est celle qui convient le mieux au contexte.",restartConfirm:"Effacer la progression actuelle et recommencer ?"}
};

UI.en={eyebrow:"Turn grammar into a skill.",subtitle:"新完全マスター文法 · Chapters 1–8",step1:"ステップ 01",chooseLanguage:"Choose the explanation language",languageNote:"Questions and answer choices are in Japanese.",language:"Language",prepare:"Open the review guide",savedProgress:"A saved session was found.",resume:"Resume",step2:"ステップ 02",reviewTitle:"Grammar review · Chapters 1–8",reviewIntro:"Review the forms, usage and nuances before starting.",back:"Back",startQuiz:"Start the quiz",practice:"PRACTICE MODE",pause:"Pause",restart:"Restart",fifty:"50/50",next:"Next question",quickReference:"REMINDER",referenceNote:"Grammar patterns appearing in the question and choices",paused:"Paused",pauseText:"Your progress has been saved on this device.",continueQuiz:"Continue",home:"Home",finished:"SESSION COMPLETE",resultTitle:"Session summary",score:"Score",completed:"Questions answered",outOf:"out of 100",chapterResults:"Results by chapter",reviewMistakes:"Topics to review",missedQuestions:"Incorrect answers",retry:"Retry all 100 questions",correct:"Correct!",incorrect:"Not quite",correctAnswer:"Correct answer",fiftyDone:"Two incorrect options have been removed.",allCorrect:"Excellent! No incorrect answers.",noMistakes:"No recurring mistakes found.",noMisses:"No incorrect answers.",reason:"This grammar pattern best fits the context.",restartConfirm:"Clear the current progress and start again?"};
UI.be={eyebrow:"Ператвары японскую граматыку ў навык.",subtitle:"新完全マスター文法 · Раздзелы 1–8",step1:"ステップ 01",chooseLanguage:"Выберы мову тлумачэнняў",languageNote:"Пытанні і варыянты адказаў пададзены па-японску.",language:"Мова",prepare:"Адкрыць матэрыялы для паўтарэння",savedProgress:"Знойдзена захаваная сесія.",resume:"Працягнуць",step2:"ステップ 02",reviewTitle:"Паўтарэнне граматыкі · раздзелы 1–8",reviewIntro:"Паўтары формы, ужыванне і адценні значэння перад пачаткам.",back:"Назад",startQuiz:"Пачаць тэст",practice:"ТРЭНІРОЎКА",pause:"Паўза",restart:"Пачаць нанова",fifty:"50/50",next:"Наступнае пытанне",quickReference:"НАГАДВАННЕ",referenceNote:"Граматычныя формы з пытання і варыянтаў адказу",paused:"Паўза",pauseText:"Твой прагрэс захаваны на гэтай прыладзе.",continueQuiz:"Працягнуць тэст",home:"Галоўная",finished:"СЕСІЯ ЗАВЕРШАНА",resultTitle:"Вынікі сесіі",score:"Вынік",completed:"Адказана пытанняў",outOf:"са 100",chapterResults:"Вынікі па раздзелах",reviewMistakes:"Што трэба паўтарыць",missedQuestions:"Памылковыя адказы",retry:"Паўтарыць усе 100 пытанняў",correct:"Правільна!",incorrect:"Няправільна",correctAnswer:"Правільны адказ",fiftyDone:"Два няправільныя варыянты выключаны.",allCorrect:"Выдатна! Няма памылковых адказаў.",noMistakes:"Паўтаральных памылак не выяўлена.",noMisses:"Няма памылковых адказаў.",reason:"Гэтая граматычная форма найлепш адпавядае кантэксту.",restartConfirm:"Ачысціць бягучы прагрэс і пачаць нанова?"};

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
const STEP_THREE={"vi":"ステップ 03","zh-CN":"ステップ 03","zh-TW":"ステップ 03","ko":"ステップ 03","es":"ステップ 03","it":"ステップ 03","ne":"ステップ 03","my":"ステップ 03","fr":"ステップ 03"};
Object.keys(STEP_THREE).forEach(lang=>{UI[lang].step2=STEP_THREE[lang];});
Object.keys(UI).forEach(lang=>{UI[lang].step1="ステップ 01";if(!STEP_THREE[lang])UI[lang].step2="ステップ 02";});



const FEATURE_UI={
  vi:{subjectName:"文法N2",saveProgress:"Lưu tiến độ",chooseGrammar:"Chọn mẫu ngữ pháp phù hợp",chooseContinuation:"Chọn phần tiếp nối phù hợp",quickReference:"Trợ giúp đặc biệt · Bài 6–7–8",translation:"Bản dịch",whyTitle:"Vì sao đáp án này phù hợp?",yourAnswer:"Câu trả lời của bạn",wrongAnswer:"Câu bạn đã chọn",restartWarningTitle:"Trước khi bắt đầu lại",restartWarningHeading:"Tiến độ hiện tại sẽ bị xóa",restartWarningText:"Nếu bắt đầu lại mà không lưu, các câu trả lời này sẽ mất và bạn sẽ không có bảng tổng kết cho lượt làm bài này.",restartSave:"Lưu rồi bắt đầu lại",restartDiscard:"Bắt đầu lại và xóa tiến độ",restartCancel:"Hủy",whyContext:"Trong câu này, cấu trúc được dùng đúng với ý nghĩa và quan hệ thể hiện trong câu.",translationUnavailable:"Bản dịch cho ngôn ngữ này chưa có sẵn.",notAnswered:"Không trả lời"},
  "zh-CN":{subjectName:"文法N2",saveProgress:"保存学习进度",chooseGrammar:"选择合适的语法形式",chooseContinuation:"选择合适的后半句",quickReference:"第6、7、8课特别辅助",translation:"翻译",whyTitle:"为什么这个答案符合语境？",yourAnswer:"你的答案",wrongAnswer:"你选择的答案",restartWarningTitle:"重新开始前",restartWarningHeading:"当前进度将被删除",restartWarningText:"如果不先保存就重新开始，这些答案将会丢失，而且本次练习不会生成总结报告。",restartSave:"保存后重新开始",restartDiscard:"不保存，直接重新开始",restartCancel:"取消",whyContext:"在这句话中，这个语法形式表达的含义与句子的具体关系相符。",translationUnavailable:"暂时没有此语言的句子翻译。",notAnswered:"未作答"},
  "zh-TW":{subjectName:"文法N2",saveProgress:"儲存學習進度",chooseGrammar:"選擇合適的文法形式",chooseContinuation:"選擇合適的後半句",quickReference:"第6、7、8課特別輔助",translation:"翻譯",whyTitle:"為什麼這個答案符合語境？",yourAnswer:"你的答案",wrongAnswer:"你選擇的答案",restartWarningTitle:"重新開始前",restartWarningHeading:"目前的進度將會被刪除",restartWarningText:"如果不先儲存就重新開始，這些答案將會遺失，而且這次練習不會產生總結報告。",restartSave:"儲存後重新開始",restartDiscard:"不儲存，直接重新開始",restartCancel:"取消",whyContext:"在這個句子中，此文法形式表達的意思符合句子的具體關係。",translationUnavailable:"目前沒有這個語言的句子翻譯。",notAnswered:"未作答"},
  ko:{subjectName:"文法N2",saveProgress:"학습 진행 상황 저장",chooseGrammar:"알맞은 문형을 고르세요",chooseContinuation:"알맞은 뒷부분을 고르세요",quickReference:"6·7·8과 특별 도움말",translation:"번역",whyTitle:"왜 이 답이 문맥에 맞을까요?",yourAnswer:"내 답",wrongAnswer:"선택한 답",restartWarningTitle:"다시 시작하기 전에",restartWarningHeading:"현재 진행 상황이 삭제됩니다",restartWarningText:"저장하지 않고 다시 시작하면 지금까지의 답변이 사라지고 이번 학습의 결과 요약도 받을 수 없습니다.",restartSave:"저장하고 다시 시작",restartDiscard:"저장하지 않고 다시 시작",restartCancel:"취소",whyContext:"이 문장에서는 해당 문형이 문맥에 나타난 의미와 관계를 정확하게 표현합니다.",translationUnavailable:"이 언어의 문장 번역은 아직 제공되지 않습니다.",notAnswered:"미응답"},
  es:{subjectName:"文法N2",saveProgress:"Guardar el progreso",chooseGrammar:"Elige la forma gramatical adecuada",chooseContinuation:"Elige la continuación adecuada",quickReference:"Ayuda especial · capítulos 6, 7 y 8",translation:"Traducción",whyTitle:"¿Por qué encaja esta respuesta aquí?",yourAnswer:"Tu respuesta",wrongAnswer:"Respuesta elegida",restartWarningTitle:"Antes de volver a empezar",restartWarningHeading:"Se eliminará el progreso actual",restartWarningText:"Si reinicias sin guardar, perderás estas respuestas y no tendrás un balance final de esta sesión.",restartSave:"Guardar y volver a empezar",restartDiscard:"Reiniciar sin guardar",restartCancel:"Cancelar",whyContext:"En esta frase, la estructura expresa la relación concreta que muestra el contexto.",translationUnavailable:"La traducción de la frase aún no está disponible en este idioma.",notAnswered:"Sin responder"},
  it:{subjectName:"文法N2",saveProgress:"Salva i progressi",chooseGrammar:"Scegli la forma grammaticale adatta",chooseContinuation:"Scegli la continuazione adatta",quickReference:"Aiuto speciale · capitoli 6, 7 e 8",translation:"Traduzione",whyTitle:"Perché questa risposta è adatta al contesto?",yourAnswer:"La tua risposta",wrongAnswer:"Risposta scelta",restartWarningTitle:"Prima di ricominciare",restartWarningHeading:"I progressi attuali verranno eliminati",restartWarningText:"Se ricominci senza salvare, perderai queste risposte e non avrai il riepilogo finale di questa sessione.",restartSave:"Salva e ricomincia",restartDiscard:"Ricomincia senza salvare",restartCancel:"Annulla",whyContext:"In questa frase, la struttura esprime il rapporto specifico indicato dal contesto.",translationUnavailable:"La traduzione della frase non è ancora disponibile in questa lingua.",notAnswered:"Senza risposta"},
  ne:{subjectName:"文法N2",saveProgress:"अध्ययन प्रगति सुरक्षित गर्नुहोस्",chooseGrammar:"उपयुक्त व्याकरण रूप छान्नुहोस्",chooseContinuation:"उपयुक्त पछिल्लो वाक्यांश छान्नुहोस्",quickReference:"विशेष सहायता · पाठ ६, ७ र ८",translation:"अनुवाद",whyTitle:"यो उत्तर यहाँ किन मिल्छ?",yourAnswer:"तपाईंको उत्तर",wrongAnswer:"तपाईंले छानेको उत्तर",restartWarningTitle:"फेरि सुरु गर्नुअघि",restartWarningHeading:"हालको प्रगति मेटिनेछ",restartWarningText:"सुरक्षित नगरी फेरि सुरु गर्नुभयो भने यी उत्तरहरू हराउनेछन् र यस सत्रको अन्तिम नतिजा पनि पाउनुहुने छैन।",restartSave:"सुरक्षित गरेर फेरि सुरु गर्नुहोस्",restartDiscard:"सुरक्षित नगरी फेरि सुरु गर्नुहोस्",restartCancel:"रद्द गर्नुहोस्",whyContext:"यस वाक्यमा यो व्याकरण रूपले प्रसङ्गमा देखिएको अर्थ र सम्बन्धलाई ठीकसँग व्यक्त गर्छ।",translationUnavailable:"यो भाषामा वाक्यको अनुवाद अझै उपलब्ध छैन।",notAnswered:"उत्तर नदिइएको"},
  my:{subjectName:"文法N2",saveProgress:"လေ့လာမှုတိုးတက်မှုကို သိမ်းဆည်းရန်",chooseGrammar:"သင့်လျော်သော သဒ္ဒါပုံစံကို ရွေးပါ",chooseContinuation:"သင့်လျော်သော နောက်ဆက်တွဲကို ရွေးပါ",quickReference:"အခန်း ၆၊ ၇၊ ၈ အတွက် အထူးအကူအညီ",translation:"ဘာသာပြန်",whyTitle:"ဤအဖြေသည် ဤနေရာတွင် အဘယ်ကြောင့် သင့်လျော်သနည်း။",yourAnswer:"သင့်အဖြေ",wrongAnswer:"သင်ရွေးချယ်ခဲ့သောအဖြေ",restartWarningTitle:"ပြန်မစတင်မီ",restartWarningHeading:"လက်ရှိတိုးတက်မှုကို ဖျက်ပစ်မည်",restartWarningText:"မသိမ်းဆည်းဘဲ ပြန်စတင်ပါက ယခုအဖြေများ ပျောက်ဆုံးသွားမည်ဖြစ်ပြီး ဤအစီအစဉ်၏ နောက်ဆုံးရလဒ်ကိုလည်း ရရှိမည်မဟုတ်ပါ။",restartSave:"သိမ်းဆည်းပြီး ပြန်စတင်ရန်",restartDiscard:"မသိမ်းဘဲ ပြန်စတင်ရန်",restartCancel:"မလုပ်တော့ပါ",whyContext:"ဤဝါကျတွင် ဤသဒ္ဒါပုံစံသည် အကြောင်းအရာအရ ဖော်ပြထားသော အဓိပ္ပာယ်နှင့် ဆက်နွယ်မှုကို မှန်ကန်စွာ ဖော်ပြသည်။",translationUnavailable:"ဤဘာသာစကားအတွက် ဝါကျဘာသာပြန် မရရှိသေးပါ။",notAnswered:"မဖြေဆိုရသေး"},
  fr:{subjectName:"文法N2",saveProgress:"Sauvegarder la progression",chooseGrammar:"Choisis la forme grammaticale adaptée",chooseContinuation:"Choisis la suite qui convient",quickReference:"Aide spéciale pour les chapitres 6–7–8",translation:"Traduction",whyTitle:"Pourquoi cette réponse convient-elle ici ?",yourAnswer:"Ta réponse",wrongAnswer:"Réponse choisie",restartWarningTitle:"Avant de recommencer",restartWarningHeading:"Ta progression actuelle va être supprimée.",restartWarningText:"Si tu recommences sans sauvegarder, ces réponses seront perdues et tu n'auras pas de bilan pour cette session.",restartSave:"Sauvegarder et recommencer",restartDiscard:"Recommencer sans sauvegarder",restartCancel:"Annuler",whyContext:"Ici, la construction exprime précisément la relation décrite dans la phrase.",translationUnavailable:"La traduction de cette phrase n'est pas encore disponible dans cette langue.",notAnswered:"Non répondu"}
};
Object.keys(FEATURE_UI).forEach(lang=>Object.assign(UI[lang],FEATURE_UI[lang]));
const MIXED_MODE_COPY={
  fr:{randomMix:"Mix aléatoire",randomAll:"Mix aléatoire · toutes les matières",bossMix:"Boss · mélange des cinq matières",kanji:"Kanji",classic:"Révision classique",boss:"Boss",survival:"Survie",smartReview:"Révision intelligente",timeAttack:"Time Attack",vocabGame:"Mini-jeu de vocabulaire",randomChallenge:"Mix aléatoire · défi"},
  en:{randomMix:"Random mix",randomAll:"Random mix · all subjects",bossMix:"Boss · all five subjects",kanji:"Kanji",classic:"Classic review",boss:"Boss",survival:"Survival",smartReview:"Smart Review",timeAttack:"Time Attack",vocabGame:"Vocabulary mini-game",randomChallenge:"Random mix · challenge"},
  vi:{randomMix:"Trộn ngẫu nhiên",randomAll:"Trộn ngẫu nhiên · tất cả môn",bossMix:"Boss · cả năm môn học",kanji:"Kanji",classic:"Ôn tập thường",boss:"Boss",survival:"Sinh tồn",smartReview:"Ôn tập thông minh",timeAttack:"Thử thách tính giờ",vocabGame:"Trò chơi từ vựng",randomChallenge:"Trộn ngẫu nhiên · thử thách"},
  "zh-CN":{randomMix:"随机混合",randomAll:"随机混合 · 全部科目",bossMix:"Boss · 五门科目混合",kanji:"汉字",classic:"常规复习",boss:"Boss",survival:"生存模式",smartReview:"智能复习",timeAttack:"限时挑战",vocabGame:"词汇小游戏",randomChallenge:"随机混合 · 挑战"},
  "zh-TW":{randomMix:"隨機混合",randomAll:"隨機混合 · 所有科目",bossMix:"Boss · 五個科目混合",kanji:"漢字",classic:"一般複習",boss:"Boss",survival:"生存模式",smartReview:"智慧複習",timeAttack:"限時挑戰",vocabGame:"詞彙小遊戲",randomChallenge:"隨機混合 · 挑戰"},
  ko:{randomMix:"랜덤 믹스",randomAll:"랜덤 믹스 · 모든 과목",bossMix:"Boss · 5개 과목 혼합",kanji:"한자",classic:"일반 복습",boss:"Boss",survival:"생존 모드",smartReview:"스마트 복습",timeAttack:"시간 제한 도전",vocabGame:"어휘 미니 게임",randomChallenge:"랜덤 믹스 · 도전"},
  es:{randomMix:"Mezcla aleatoria",randomAll:"Mezcla aleatoria · todas las materias",bossMix:"Boss · mezcla de las cinco materias",kanji:"Kanji",classic:"Repaso clásico",boss:"Boss",survival:"Supervivencia",smartReview:"Repaso inteligente",timeAttack:"Desafío contrarreloj",vocabGame:"Minijuego de vocabulario",randomChallenge:"Mezcla aleatoria · desafío"},
  it:{randomMix:"Mix casuale",randomAll:"Mix casuale · tutte le materie",bossMix:"Boss · mix di tutte e cinque le materie",kanji:"Kanji",classic:"Ripasso classico",boss:"Boss",survival:"Sopravvivenza",smartReview:"Ripasso intelligente",timeAttack:"Sfida a tempo",vocabGame:"Minigioco di vocaboli",randomChallenge:"Mix casuale · sfida"},
  ne:{randomMix:"अनियमित मिश्रण",randomAll:"अनियमित मिश्रण · सबै विषय",bossMix:"Boss · पाँचै विषयको मिश्रण",kanji:"कान्जी",classic:"सामान्य पुनरावृत्ति",boss:"Boss",survival:"जीवित रहने मोड",smartReview:"स्मार्ट पुनरावृत्ति",timeAttack:"समयबद्ध चुनौती",vocabGame:"शब्दावलीको सानो खेल",randomChallenge:"अनियमित मिश्रण · चुनौती"},
  my:{randomMix:"ကျပန်းရောစပ်",randomAll:"ကျပန်းရောစပ် · ဘာသာရပ်အားလုံး",bossMix:"Boss · ဘာသာရပ်ငါးခုလုံး ရောနှောထားသည်",kanji:"ခန်းဂျီ",classic:"ပုံမှန်ပြန်လည်လေ့ကျင့်",boss:"Boss",survival:"ရှင်သန်မှုမုဒ်",smartReview:"စမတ်ပြန်လည်လေ့ကျင့်",timeAttack:"အချိန်ကန့်သတ်စိန်ခေါ်မှု",vocabGame:"ဝေါဟာရဂိမ်းအသေးစား",randomChallenge:"ကျပန်းရောစပ် · စိန်ခေါ်မှု"},
  be:{randomMix:"Выпадковая сумесь",randomAll:"Выпадковая сумесь · усе прадметы",bossMix:"Boss · сумесь усіх пяці прадметаў",kanji:"Кандзі",classic:"Звычайнае паўтарэнне",boss:"Boss",survival:"Рэжым выжывання",smartReview:"Разумнае паўтарэнне",timeAttack:"Заданне на час",vocabGame:"Міні-гульня са словамі",randomChallenge:"Выпадковая сумесь · выклік"}
};
function mixedModeCopy(key,locale){const language=locale||state.lang;return (MIXED_MODE_COPY[language]||MIXED_MODE_COPY.en)[key]||MIXED_MODE_COPY.en[key]||"";}
function mixedModeLabel(mode,locale){const keys={classic:"classic",boss:"boss",survival:"survival",smart:"smartReview",timed:"timeAttack","vocab-game":"vocabGame","random-all":"randomChallenge"};return mixedModeCopy(keys[mode]||"classic",locale);}
function localizedSessionModeLabel(session){const mode=String(session?.mode||"");return mode&&mode!=="classic"?mixedModeLabel(mode,state.lang):(MIXED_MODE_COPY[state.lang]||MIXED_MODE_COPY.en).classic;}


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
const LANGUAGE_PREF_KEY="shinkanzenN2Language";
let savedLanguagePreference="fr";
try{const storedLanguage=localStorage.getItem(LANGUAGE_PREF_KEY);if(LANGS.includes(storedLanguage))savedLanguagePreference=storedLanguage;}catch(error){}
let state = {lang:savedLanguagePreference,order:[],index:0,answers:{},usedFifty:{},paused:false};
let savesUseJapanese = false;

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
function saveText(){return SAVE_UI[state.lang]||SAVE_UI.fr;}


const FEEDBACK_I18N={"fr":{"link":"Avis","eyebrow":"VOTRE AVIS","title":"Avis et suggestions","intro":"Une erreur dans une question ? Une idée pour améliorer le site ? Vous pouvez me le signaler ici.","privacy":"Le site utilise Google Analytics pour mesurer les visites et la langue choisie. Google peut utiliser des identifiants de navigateur pour établir les statistiques de fréquentation.","back":"Retour au site"},"en":{"link":"Feedback","eyebrow":"YOUR FEEDBACK","title":"Feedback and suggestions","intro":"Found an error in a question or have an idea to improve the site? Let me know here.","privacy":"This site uses Google Analytics to measure visits and selected languages. Google may use browser identifiers to compile visitor statistics.","back":"Back to the site"},"vi":{"link":"Góp ý","eyebrow":"Ý KIẾN CỦA BẠN","title":"Góp ý và đề xuất","intro":"Bạn phát hiện lỗi trong câu hỏi hoặc có ý tưởng cải thiện trang web? Hãy gửi cho tôi tại đây.","privacy":"Trang web sử dụng Google Analytics để thống kê lượt truy cập và ngôn ngữ được chọn. Google có thể sử dụng mã định danh trình duyệt để lập thống kê.","back":"Quay lại trang web"},"zh-CN":{"link":"反馈","eyebrow":"您的反馈","title":"意见与建议","intro":"发现题目有错误，或有改进网站的想法？欢迎在这里告诉我。","privacy":"本网站使用 Google Analytics 统计访问量和所选语言。Google 可能会使用浏览器标识符来生成访问统计。","back":"返回网站"},"zh-TW":{"link":"意見回饋","eyebrow":"您的意見","title":"意見與建議","intro":"發現題目有錯誤，或有改善網站的想法嗎？歡迎在這裡告訴我。","privacy":"本網站使用 Google Analytics 統計造訪次數及所選語言。Google 可能會使用瀏覽器識別碼來產生造訪統計。","back":"返回網站"},"ko":{"link":"의견","eyebrow":"여러분의 의견","title":"의견 및 제안","intro":"문제에 오류가 있거나 사이트를 개선할 아이디어가 있나요? 여기에서 알려 주세요.","privacy":"이 사이트는 방문 횟수와 선택한 언어를 측정하기 위해 Google Analytics를 사용합니다. Google은 방문 통계를 위해 브라우저 식별자를 사용할 수 있습니다.","back":"사이트로 돌아가기"},"es":{"link":"Opiniones","eyebrow":"TU OPINIÓN","title":"Opiniones y sugerencias","intro":"¿Has encontrado un error en una pregunta o tienes una idea para mejorar la web? Cuéntamelo aquí.","privacy":"Este sitio utiliza Google Analytics para medir las visitas y los idiomas seleccionados. Google puede utilizar identificadores del navegador para elaborar estadísticas de visitas.","back":"Volver al sitio"},"it":{"link":"Feedback","eyebrow":"LA TUA OPINIONE","title":"Opinioni e suggerimenti","intro":"Hai trovato un errore in una domanda o hai un'idea per migliorare il sito? Segnalamelo qui.","privacy":"Questo sito utilizza Google Analytics per misurare le visite e le lingue selezionate. Google può utilizzare identificatori del browser per elaborare statistiche sulle visite.","back":"Torna al sito"},"ne":{"link":"सुझाव","eyebrow":"तपाईंको प्रतिक्रिया","title":"प्रतिक्रिया र सुझाव","intro":"प्रश्नमा त्रुटि भेट्नुभयो वा वेबसाइट सुधार गर्ने कुनै विचार छ? यहाँ जानकारी दिनुहोस्।","privacy":"यो वेबसाइटले भ्रमण र चयन गरिएको भाषा मापन गर्न Google Analytics प्रयोग गर्छ। Google ले भ्रमणसम्बन्धी तथ्याङ्क बनाउन ब्राउजर पहिचानकर्ता प्रयोग गर्न सक्छ।","back":"वेबसाइटमा फर्कनुहोस्"},"my":{"link":"အကြံပြုချက်","eyebrow":"သင့်အမြင်","title":"အကြံပြုချက်များ","intro":"မေးခွန်းတစ်ခုမှာ အမှားတွေ့ပါသလား၊ ဝဘ်ဆိုက်ကို ပိုကောင်းအောင်လုပ်ဖို့ အကြံရှိပါသလား။ ဒီမှာ ပြောပြနိုင်ပါတယ်။","privacy":"ဤဝဘ်ဆိုက်သည် လာရောက်ကြည့်ရှုမှုနှင့် ရွေးချယ်ထားသော ဘာသာစကားကို တိုင်းတာရန် Google Analytics ကို အသုံးပြုသည်။ Google သည် စာရင်းအင်းပြုလုပ်ရန် ဘရောက်ဇာအမှတ်အသားများကို အသုံးပြုနိုင်သည်။","back":"ဝဘ်ဆိုက်သို့ ပြန်သွားရန်"},"be":{"link":"Водгук","eyebrow":"ВАШ ВОДГУК","title":"Водгукі і прапановы","intro":"Знайшлі памылку ў пытанні або маеце ідэю, як палепшыць сайт? Напішыце тут.","privacy":"Сайт выкарыстоўвае Google Analytics для падліку наведванняў і выбраных моў. Google можа выкарыстоўваць ідэнтыфікатары браўзера для стварэння статыстыкі наведванняў.","back":"Вярнуцца на сайт"}};
function trackAnalytics(eventName,parameters){if(typeof window.gtag==="function")window.gtag("event",eventName,parameters||{});}
function canonicalSubjectName(subjectId,fallback=""){
 const id=String(subjectId||"");
 if(id==="grammar-n2"||id==="n2-grammar")return "文法N2";
 if(id==="n3-grammar")return "文法N3";
 if(id==="vocabulary")return "語彙";
 if(id==="kanji")return "漢字";
 if(id==="theme-betsu"||id.startsWith("theme-betsu-"))return "テーマ別";
 return fallback||id;
}
function t(key){const value=(UI[state.lang]&&UI[state.lang][key])||UI.fr[key]||UI.en[key];if(value)return value;console.warn("Missing interface translation",state.lang,key);return "";}
function pt(key){return typeof window.pageText==="function"?window.pageText(key):t(key);}
function escapeHtml(value){
  return String(value==null?"":value).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
}
const ANSWER_FURIGANA = {"危険":"きけん","危機":"きき","危ない":"あぶない","危うい":"あやうい","禁止":"きんし","険しい":"けわしい","下降":"かこう","降りる":"おりる","降ろす":"おろす","降る":"ふる","〜氏":"し","氏名":"しめい","困難":"こんなん","困る":"こまる","寝台":"しんだい","寝る":"ねる","寝間着":"ねまき","昼寝":"ひるね","疲労":"ひろう","疲れる":"つかれる","疲れ":"つかれ","〜費":"ひ","費用":"ひよう","消費":"しょうひ","無理":"むり","無料":"むりょう","無事":"ぶじ","御無沙汰":"ごぶさた","無い":"ない","無し":"なし","無くなる":"なくなる","無くす":"なくす","郵送":"ゆうそう","郵便":"ゆうびん","暗記":"あんき","暗い":"くらい","以上":"いじょう","以外":"いがい","以降":"いこう","以来":"いらい","〜位":"い","地位":"ちい","位":"くらい","意外":"いがい","意志":"いし","意思":"いし","意地悪":"いじわる","生意気":"なまいき","違反":"いはん","違う":"ちがう","違いない":"ちがいない","間違える":"まちがえる","教育":"きょういく","育てる":"そだてる","引用":"いんよう","引く":"ひく","引き受ける":"ひきうける","引き返す":"ひきかえす","引き止める":"ひきとめる","長引く":"ながびく","雲海":"うんかい","雲":"くも","水泳":"すいえい","泳ぐ":"およぐ","泳ぎ":"およぎ","英語":"えいご","英文":"えいぶん","英和":"えいわ","営業":"えいぎょう","営む":"いとなむ","王様":"おうさま","王国":"おうこく","中央":"ちゅうおう","横断":"おうだん","横":"よこ","横切る":"よこぎる","億":"おく","温室":"おんしつ","温かい":"あたたかい","温める":"あたためる","温まる":"あたたまる","加速":"かそく","加える":"くわえる","可":"か","不可":"ふか","不可能":"ふかのう","果実":"かじつ","果たす":"はたす","果たして":"はたして","果物":"くだもの","過去":"かこ","過半数":"かはんすう","通過":"つうか","過ぎる":"すぎる","〜過ぎ":"すぎ","〜過ぎる":"すぎる","通り過ぎる":"とおりすぎる","過ごす":"すごす","課":"か","課長":"かちょう","日課":"にっか","改正":"かいせい","改める":"あらためる","改めて":"あらためて","絵画":"かいが","絵":"え","貝":"かい","理解":"りかい","解決":"かいけつ","解放":"かいほう","解ける":"とける","各〜":"かく","各自":"かくじ","各地":"かくち","各々":"おのおの","角度":"かくど","死角":"しかく","方角":"ほうがく","角":"かど","格好":"かっこう","性格":"せいかく","活気":"かっき","活動":"かつどう","活力":"かつりょく","完全":"かんぜん","完璧":"かんぺき","寒帯":"かんたい","寒い":"さむい","〜感":"かん","感じる":"かんじる","感じ":"かんじ","感心":"かんしん","感動":"かんどう","関する":"かんする","関係":"かんけい","関心":"かんしん","溶岩":"ようがん","岩":"いわ","願書":"がんしょ","願う":"ねがう","願い":"ねがい","記入":"きにゅう","日記":"にっき","歓喜":"かんき","喜ぶ":"よろこぶ","喜び":"よろこび","〜期":"き","期待":"きたい","長期":"ちょうき","定期":"ていき","器用":"きよう","楽器":"がっき","器":"うつわ","洗濯機":"せんたくき","機会":"きかい","機関車":"きかんしゃ","議員":"ぎいん","議会":"ぎかい","不思議":"ふしぎ","客":"きゃく","客間":"きゃくま","乗客":"じょうきゃく","研究":"けんきゅう","究明":"きゅうめい","号泣":"ごうきゅう","泣く":"なく","高級":"こうきゅう","上級":"じょうきゅう","地球":"ちきゅう","電球":"でんきゅう","球":"たま","共通":"きょうつう","共同":"きょうどう","公共":"こうきょう","共に":"ともに","歩道橋":"ほどうきょう","橋":"はし","〜業":"ぎょう","休業":"きゅうぎょう","局":"きょく","薬局":"やっきょく","郵便局":"ゆうびんきょく","玉露":"ぎょくろ","玉":"だま","具":"ぐ","具合":"ぐあい","家具":"かぐ","軍":"ぐん","図形":"ずけい","人形":"にんぎょう","形":"かたち","経営":"けいえい","経験":"けいけん","軽食":"けいしょく","軽い":"かるい","欠点":"けってん","欠ける":"かける","血液":"けつえき","血":"ち","鼻血":"はなぢ","決心":"けっしん","決定":"けってい","決して":"けっして","決める":"きめる","結果":"けっか","結局":"けっきょく","結論":"けつろん","結ぶ":"むすぶ","事件":"じけん","研ぐ":"とぐ","限界":"げんかい","無限":"むげん","原料":"げんりょう","野原":"のはら","現金":"げんきん","現代":"げんだい","現れる":"あらわれる","加減":"かげん","減る":"へる","減らす":"へらす","個人":"こじん","日光":"にっこう","観光":"かんこう","光る":"ひかる","光":"ひかり","方向":"ほうこう","向く":"むく","向き":"むき","〜向け":"むけ","向こう":"むこう","効果":"こうか","有効":"ゆうこう","効く":"きく","航空":"こうくう","黄身":"きみ","黄色い":"きいろい","〜港":"こう","空港":"くうこう","港":"みなと","合格":"ごうかく","合計":"ごうけい","集合":"しゅうごう","都合":"つごう","合う":"あう","話し合う":"はなしあう","広告":"こうこく","報告":"ほうこく","大根":"だいこん","根":"ね","屋根":"やね","婚約":"こんやく","結婚":"けっこん","調査":"ちょうさ","差":"さ","差す":"さす","差し上げる":"さしあげる","差し支え":"さしつかえ","座席":"ざせき","座る":"すわる","才能":"さいのう","経済":"けいざい","〜済み":"ずみ","済む":"すむ","済ませる":"すませる","繊細":"せんさい","細い":"ほそい","細かい":"こまかい","最〜":"さい","最中":"さいちゅう","最も":"もっとも","際":"さい","交際":"こうさい","国際":"こくさい","在学":"ざいがく","現在":"げんざい","在る":"ある","一昨日":"いっさくじつ","一昨年":"いっさくねん","昨日":"きのう","〜産":"さん","産業":"さんぎょう","産地":"さんち","原産":"げんさん","(お)土産":"みやげ","計算":"けいさん","引き算":"ひきざん","予算":"よさん","残念":"ざんねん","残る":"のこる","残す":"のこす","残らず":"のこらず","残り":"のこり","世界史":"せかいし","歴史":"れきし","死体":"したい","死ぬ":"しぬ","指定":"してい","指す":"さす","目指す":"めざす","医師":"いし","教師":"きょうし","試合":"しあい","試験":"しけん","試す":"ためす","資本":"しほん","資料":"しりょう","指示":"しじ","掲示":"けいじ","示す":"しめす","政治":"せいじ","自治":"じち","治める":"おさめる","治る":"なおる","〜式":"しき","形式":"けいしき","公式":"こうしき","正式":"せいしき","失業":"しつぎょう","失敗":"しっぱい","失う":"うしなう","実に":"じつに","実は":"じつは","実感":"じっかん","実現":"じつげん","実行":"じっこう","実際":"じっさい","現実":"げんじつ","実":"み","実る":"みのる","写真":"しゃしん","写生":"しゃせい","写す":"うつす","若干":"じゃっかん","若い":"わかい","若々しい":"わかわかしい","日本酒":"にほんしゅ","(お)酒":"さけ","酒屋":"さかや","種類":"しゅるい","種":"たね","収入":"しゅうにゅう","収める":"おさめる","宿題":"しゅくだい","下宿":"げしゅく","宿":"やど","手術":"しゅじゅつ","美術館":"びじゅつかん","初級":"しょきゅう","初歩":"しょほ","初め":"はじめ","初めて":"はじめて","暑中":"しょちゅう","暑い":"あつい","援助":"えんじょ","助ける":"たすける","苦笑":"くしょう","笑う":"わらう","笑い":"わらい","笑顔":"えがお","商売":"しょうばい","商い":"あきない","優勝":"ゆうしょう","勝つ":"かつ","勝手":"かって","感情":"かんじょう","苦情":"くじょう","事情":"じじょう","職":"しょく","職業":"しょくぎょう","職人":"しょくにん","申請":"しんせい","申す":"もうす","申し込む":"もうしこむ","信じる":"しんじる","自信":"じしん","通信":"つうしん","身体":"しんたい","自身":"じしん","心身":"しんしん","身":"み","身分":"みぶん","中身":"なかみ","神経":"しんけい","神社":"じんじゃ","神":"かみ","真空":"しんくう","真っ先":"まっさき","真っ赤":"まっか","真っ青":"まっさお","深夜":"しんや","深い":"ふかい","深める":"ふかめる","進学":"しんがく","進歩":"しんぽ","進む":"すすむ","少数":"しょうすう","無数":"むすう","人数":"にんずう","数":"かず","数える":"かぞえる","成長":"せいちょう","成立":"せいりつ","完成":"かんせい","作成":"さくせい","成る":"なる","制限":"せいげん","制作":"せいさく","性":"せい","個性":"こせい","星座":"せいざ","星":"ほし","冷静":"れいせい","静か":"しずか","静まる":"しずまる","骨折":"こっせつ","折角":"せっかく","折れる":"おれる","設計":"せっけい","建設":"けんせつ","設備":"せつび","積雪":"せきせつ","雪":"ゆき","吹雪":"ふぶき","説":"せつ","説明":"せつめい","洗面":"せんめん","洗う":"あらう","〜船":"せん","風船":"ふうせん","船":"ふね","船便":"ふなびん","〜戦":"せん","戦う":"たたかう","選手":"せんしゅ","選挙":"せんきょ","選ぶ":"えらぶ","自然":"しぜん","全然":"ぜんぜん","偶然":"ぐうぜん","突然":"とつぜん","天然":"てんねん","組織":"そしき","組み立てる":"くみたてる","組合":"くみあい","番組":"ばんぐみ","戦争":"せんそう","競争":"きょうそう","争う":"あらそう","相談":"そうだん","相続":"そうぞく","相当":"そうとう","首相":"しゅしょう","相手":"あいて","相撲":"すもう","雑草":"ざっそう","草":"くさ","草取り":"くさとり","増加":"ぞうか","増減":"ぞうげん","増大":"ぞうだい","増す":"ます","増える":"ふえる","急速":"きゅうそく","高速":"こうそく","早速":"さっそく","時速":"じそく","速い":"はやい","続々":"ぞくぞく","続く":"つづく","手続き":"てつづき","卒業":"そつぎょう","その他":"そのほか","他人":"たにん","他":"ほか","強打":"きょうだ","打つ":"うつ","打ち合わせ":"うちあわせ","太陽":"たいよう","太い":"ふとい","太る":"ふとる","対":"たい","対立":"たいりつ","応対":"おうたい","対照":"たいしょう","対象":"たいしょう","退院":"たいいん","引退":"いんたい","早退":"そうたい","退く":"しりぞく","第〜":"だい","次第":"しだい","次第に":"しだいに","落第":"らくだい","題名":"だいめい","問題":"もんだい","話題":"わだい","(お)宅":"たく","帰宅":"きたく","自宅":"じたく","住宅":"じゅうたく","達する":"たっする","上達":"じょうたつ","速達":"そくたつ","単語":"たんご","単なる":"たんなる","温暖":"おんだん","暖かい":"あたたかい","暖める":"あたためる","電池":"でんち","池":"いけ","遅刻":"ちこく","遅れる":"おくれる","遅い":"おそい","位置":"いち","置く":"おく","竹林":"ちくりん","竹":"たけ","昆虫":"こんちゅう","虫":"むし","虫歯":"むしば","注意":"ちゅうい","注目":"ちゅうもく","注文":"ちゅうもん","注ぐ":"そそぐ","調子":"ちょうし","調べる":"しらべる","率直":"そっちょく","正直":"しょうじき","直ちに":"ただちに","直る":"なおる","見直す":"みなおす","追加":"ついか","追う":"おう","追い掛ける":"おいかける","追い越す":"おいこす","底辺":"ていへん","底":"そこ","家庭":"かてい","庭":"にわ","積極的":"せっきょくてき","目的":"もくてき","点数":"てんすう","弱点":"じゃくてん","伝記":"でんき","伝える":"つたえる","手伝う":"てつだう","当時":"とうじ","当日":"とうじつ","当然":"とうぜん","見当":"けんとう","当たる":"あたる","当てる":"あてる","当たり前":"あたりまえ","心当たり":"こころあたり","日当たり":"ひあたり","投書":"とうしょ","投げる":"なげる","列島":"れっとう","島":"しま","登場":"とうじょう","登山":"とざん","登る":"のぼる","等分":"とうぶん","上等":"じょうとう","等しい":"ひとしい","先頭":"せんとう","頭痛":"ずつう","頭":"あたま","得意":"とくい","得る":"える","心得る":"こころえる","有り得る":"ありえる","有難い":"ありがたい","難しい":"むずかしい","熱":"ねつ","熱心":"ねっしん","熱中":"ねっちゅう","熱する":"ねっする","熱い":"あつい","記念":"きねん","能力":"のうりょく","機能":"きのう","知能":"ちのう","農家":"のうか","農業":"のうぎょう","農産物":"のうさんぶつ","競馬":"けいば","馬":"うま","配達":"はいたつ","気配":"けはい","心配":"しんぱい","配る":"くばる","倍":"ばい","倍率":"ばいりつ","畑":"はたけ","田畑":"たはた","発音":"はつおん","発見":"はっけん","発行":"はっこう","発車":"はっしゃ","反する":"はんする","反映":"はんえい","反対":"はんたい","比較":"ひかく","比較的":"ひかくてき","比べる":"くらべる","彼岸":"ひがん","彼":"かれ","彼女":"かのじょ","飛行機":"ひこうき","飛ぶ":"とぶ","飛び込む":"とびこむ","飛び出す":"とびだす","悲劇":"ひげき","悲しい":"かなしい","美人":"びじん","美しい":"うつくしい","備える":"そなえる","必死":"ひっし","必ず":"かならず","必ずしも":"かならずしも","表":"おもて","表す":"あらわす","夫人":"ふじん","工夫":"くふう","夫":"おっと","付近":"ふきん","付く":"つく","付ける":"つける","〜付き":"つき","付き合う":"つきあう","思い付く":"おもいつく","気付く":"きづく","言い付ける":"いいつける","政府":"せいふ","〜府":"ふ","勝負":"しょうぶ","負ける":"まける","負う":"おう","婦人":"ふじん","主婦":"しゅふ","夫婦":"ふうふ","普通":"ふつう","普段":"ふだん","平気":"へいき","不平":"ふへい","平等":"びょうどう","平ら":"たいら","並列":"へいれつ","並":"なみ","並木":"なみき","並べる":"ならべる","変":"へん","変わる":"かわる","放す":"はなす","法":"ほう","情報":"じょうほう","訪問":"ほうもん","訪ねる":"たずねる","訪れる":"おとずれる","多忙":"たぼう","忙しい":"いそがしい","忘年会":"ぼうねんかい","忘れる":"わすれる","予防":"よぼう","防ぐ":"ふせぐ","希望":"きぼう","望む":"のぞむ","〜枚":"まい","枚数":"まいすう","月末":"げつまつ","末":"すえ","未来":"みらい","住民":"じゅうみん","公務員":"こうむいん","務める":"つとめる","命令":"めいれい","命":"いのち","悲鳴":"ひめい","鳴く":"なく","鳴る":"なる","画面":"がめん","面白い":"おもしろい","毛布":"もうふ","毛":"け","分野":"ぶんや","役":"やく","役目":"やくめ","役立つ":"やくだつ","経由":"けいゆ","理由":"りゆう","石油":"せきゆ","油断":"ゆだん","油":"あぶら","遊園地":"ゆうえんち","遊ぶ":"あそぶ","予約":"よやく","予習":"よしゅう","預金":"よきん","預ける":"あずける","預かる":"あずかる","要するに":"ようするに","必要":"ひつよう","要る":"いる","紅葉":"こうよう","葉":"は","落ちる":"おちる","落ち着く":"おちつく","落ち込む":"おちこむ","落とす":"おとす","〜流":"りゅう","流行":"りゅうこう","合流":"ごうりゅう","流す":"ながす","流れる":"ながれる","留学":"りゅうがく","留守":"るす","留める":"とめる","両方":"りょうほう","両替":"りょうがえ","良好":"りょうこう","良心":"りょうしん","仲良し":"なかよし","納涼":"のうりょう","涼しい":"すずしい","涼む":"すずむ","(お)礼":"おれい","失礼":"しつれい","例":"れい","例える":"たとえる","例えば":"たとえば","歴代":"れきだい","履歴書":"りれきしょ","関連":"かんれん","連れる":"つれる","練習":"れんしゅう","訓練":"くんれん","練る":"ねる","道路":"どうろ","老後":"ろうご","論じる":"ろんじる","和服":"わふく","和解":"わかい","窓口":"まどぐち","部署":"ぶしょ","異動":"いどう","関係者":"かんけいしゃ","記者会見":"きしゃかいけん","衰退":"すいたい","物価":"ぶっか","家計":"かけい","負担":"ふたん","審査":"しんさ","必要書類":"ひつようしょるい","提出":"ていしゅつ","担当者":"たんとうしゃ","専門知識":"せんもんちしき","実務経験":"じつむけいけん","安全性":"あんぜんせい","消費電力":"しょうひでんりょく","応募条件":"おうぼじょうけん","有無":"うむ","条例":"じょうれい","議論":"ぎろん","交渉":"こうしょう","双方":"そうほう","主張":"しゅちょう","批判":"ひはん","基準":"きじゅん","合意":"ごうい","規定":"きてい","管理体制":"かんりたいせい","配分":"はいぶん","監督":"かんとく","運用":"うんよう","生活費":"せいかつひ","誤解":"ごかい","通行止め":"つうこうどめ","自動化":"じどうか","労働":"ろうどう","特徴":"とくちょう","不注意":"ふちゅうい","後片付け":"あとかたづけ","発電":"はつでん","満足":"まんぞく","豊か":"ゆたか"};
const ANSWER_FURIGANA_TERMS = Object.keys(ANSWER_FURIGANA).sort((a,b)=>b.length-a.length);
function answerRubyHtml(value){
  const text=String(value==null?"":value);
  let output="",cursor=0;
  while(cursor<text.length){
    let match="";
    for(const term of ANSWER_FURIGANA_TERMS){
      if(text.startsWith(term,cursor)){match=term;break;}
    }
    if(match){
      output+='<ruby class="answer-furigana">'+escapeHtml(match)+'<rt>'+escapeHtml(ANSWER_FURIGANA[match])+'</rt></ruby>';
      cursor+=match.length;
    }else{
      output+=escapeHtml(text[cursor]);
      cursor++;
    }
  }
  return output;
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
  if(answeredEl)answeredEl.textContent=answered+"/"+(state.order||[]).length;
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
let settingsReturnScreen="dashboard";
function openSettings(){
  const activeScreen=document.querySelector(".screen.active");
  const current=activeScreen?.id?.startsWith("screen-")?activeScreen.id.slice(7):"";
  if(current&&current!=="settings")settingsReturnScreen=current;
  screen("settings");
}
function returnFromSettings(){
  const target=document.getElementById("screen-"+settingsReturnScreen)?settingsReturnScreen:currentHomeScreen();
  screen(target);
}


const PLAYER_KEY="n2-player-profile-v1";
const PLAYER_DEFAULT={name:"Player",avatarId:4,avatarCatalogVersion:null,xp:0,xpByDay:{},completed:[],earned:[],title:"Débutant",setupComplete:false};
function loadPlayer(){try{return {...PLAYER_DEFAULT,...JSON.parse(localStorage.getItem(PLAYER_KEY)||"{}")};}catch(error){window.errorMonitor?.capture("player_profile_error",error?.name||"ProfileStorageError");return {...PLAYER_DEFAULT};}}
let player=loadPlayer(),activeMode="classic",modeTimer=null,bossTimer=null,avatarMotionIndex=0;
function savePlayer(){try{localStorage.setItem(PLAYER_KEY,JSON.stringify(player));}catch(error){window.errorMonitor?.capture("player_profile_error",error?.name||"ProfileStorageError");}if(player.setupComplete&&window.collectiveSync?.setPlayerNickname)void window.collectiveSync.setPlayerNickname(player.name||"",player.avatarId,player.avatarCatalogVersion||"legacy-unknown");}
window.addEventListener("collective-sync-ready",()=>{if(player.setupComplete&&window.collectiveSync?.setPlayerNickname)void window.collectiveSync.setPlayerNickname(player.name||"",player.avatarId,player.avatarCatalogVersion||"legacy-unknown");});
function playerLevel(){let level=1,xp=Math.max(0,Number(player.xp)||0),needed=15;while(xp>=needed){xp-=needed;level++;needed=15+(level-1)*2;}return {level,within:xp,needed};}
function avatarMarkup(size="large"){
 const id=Number.isInteger(Number(player.avatarId))?Number(player.avatarId):4;
 const item=(window.AVATAR_CATALOG||[]).find(entry=>entry.id===id);
 const newGen=id>=100&&id<=144;
 const fallback=id===9?{emoji:"🤖",name:"Robot"}:{emoji:"🐼",name:"Panda"};
 const emoji=item?item.emoji:fallback.emoji;
 const label=newGen?(window.NewGenAvatarRuntime?.getEntry?.(id)?.key||"New Gen avatar"):(item?item.name:fallback.name);
 const badgeSource=typeof window.getAchievementListV2==="function"?window.getAchievementListV2():(typeof achievementList==="function"?achievementList():[]);
 const pinned=badgeSource.find(b=>b.id===player.pinnedBadge&&b.ok);
 const pin=pinned?'<span class="avatar-badge-pin" aria-hidden="true">'+pinned.icon+'</span>':"";
 const art=newGen?'<span class="new-gen-avatar-art" data-new-gen-avatar-id="'+id+'"></span>':'<span class="avatar-emoji">'+emoji+'</span>';
 return '<div class="avatar-3d avatar-3d-'+id+' '+size+'" role="img" aria-label="'+label+(pinned?' · badge '+pinned.name:"")+'">'+art+pin+'</div>';
}
const AVATAR_MOTIONS=["float","hop","spin","wiggle","pulse","tilt","bounce","wave","sway","spark"];
function updateAvatar(){
 const motion=AVATAR_MOTIONS[avatarMotionIndex%AVATAR_MOTIONS.length];avatarMotionIndex++;
 ["profile-avatar","dashboard-avatar"].forEach(id=>{const el=$(id);if(el){el.innerHTML=avatarMarkup();window.NewGenAvatarRuntime?.hydrate?.(el);const avatar=el.querySelector(".avatar-3d");if(avatar)avatar.classList.add("avatar-motion-"+motion);}});
}
window.addEventListener("new-gen-avatar-catalog-ready",()=>{if(Number(player.avatarId)>=100)updateAvatar();});
function playAvatarClickMotion(container){
 if(!container)return;
 const avatar=container.querySelector(".avatar-3d");
 if(!avatar)return;
 const motion=AVATAR_MOTIONS[avatarMotionIndex%AVATAR_MOTIONS.length];avatarMotionIndex++;
 avatar.classList.remove("avatar-click-replay",...AVATAR_MOTIONS.map(name=>"avatar-motion-"+name));
 void avatar.offsetWidth;
 avatar.classList.add("avatar-motion-"+motion,"avatar-click-replay");
 const finish=()=>{avatar.classList.remove("avatar-click-replay","avatar-motion-"+motion);};
 avatar.addEventListener("animationend",finish,{once:true});
}
function showPerfectPetals(){
 const layer=document.createElement("div");layer.className="perfect-petal-rain";layer.setAttribute("aria-hidden","true");
 const petals=["✿","❀","✾","❁"];
 for(let i=0;i<54;i++){
  const petal=document.createElement("span");petal.className="perfect-petal";petal.textContent=petals[i%petals.length];
  petal.style.setProperty("--petal-left",(Math.random()*100).toFixed(2)+"%");
  petal.style.setProperty("--petal-delay",(Math.random()*1.7).toFixed(2)+"s");
  petal.style.setProperty("--petal-duration",(3.2+Math.random()*2.2).toFixed(2)+"s");
  petal.style.setProperty("--petal-drift",((Math.random()-.5)*260).toFixed(0)+"px");
  petal.style.setProperty("--petal-rotation",((Math.random()-.5)*900).toFixed(0)+"deg");
  layer.appendChild(petal);
 }
 document.body.appendChild(layer);setTimeout(()=>layer.remove(),6200);
}
window.showPerfectPetals=showPerfectPetals;
function addExperience(amount){
 const awarded=Math.max(0,Math.floor(Number(amount)||0));
 if(awarded>0)player.xp=(Number(player.xp)||0)+awarded;
 return awarded;
}
window.hasCollectiveRewardClaim=id=>Array.isArray(player.collectiveRewards)&&player.collectiveRewards.includes(String(id||""));
window.claimCollectiveReward=(id,amount)=>{
 const rewardId=String(id||"").trim(),xp=Math.max(0,Math.floor(Number(amount)||0));
 if(!rewardId||!xp||window.hasCollectiveRewardClaim(rewardId))return false;
 if(!Array.isArray(player.collectiveRewards))player.collectiveRewards=[];
 player.collectiveRewards.push(rewardId);addExperience(xp);savePlayer();renderDashboard();
 if(typeof window.renderProfile==="function"&&$("screen-profile")?.classList.contains("active"))window.renderProfile();
 return true;
};
function awardThemeAnswerXP(){addExperience(1);savePlayer();renderDashboard();}
const QUESTION_REVIEW_DAY=24*60*60*1000;
const REPEAT_QUESTION_COPY={"fr":{"why":"Cette question revient parce que tu t’es trompé la dernière fois.","never":"Ne plus jamais revoir cette question","title":"Pourquoi ne souhaites-tu plus revoir cette question ?","error":"Cette question comporte une erreur","other":"Autre","cancel":"Annuler","saved":"Cette question ne sera plus proposée.","failed":"Impossible d’enregistrer ce choix. Réessaie."},"en":{"why":"This question is appearing again because you answered it incorrectly last time.","never":"Never show this question again","title":"Why don’t you want to see this question again?","error":"This question contains an error","other":"Other","cancel":"Cancel","saved":"This question will no longer be shown.","failed":"Could not save this choice. Please try again."},"vi":{"why":"Câu hỏi này xuất hiện lại vì lần trước bạn đã trả lời sai.","never":"Không bao giờ hiển thị lại câu hỏi này","title":"Tại sao bạn không muốn xem lại câu hỏi này?","error":"Câu hỏi này có lỗi","other":"Lý do khác","cancel":"Hủy","saved":"Câu hỏi này sẽ không xuất hiện nữa.","failed":"Không thể lưu lựa chọn. Vui lòng thử lại."},"zh-CN":{"why":"这道题再次出现，是因为你上次答错了。","never":"不再显示这道题","title":"为什么不想再看到这道题？","error":"这道题有错误","other":"其他原因","cancel":"取消","saved":"这道题将不再出现。","failed":"无法保存此选择，请重试。"},"zh-TW":{"why":"這道題再次出現，是因為你上次答錯了。","never":"不再顯示這道題","title":"為什麼不想再看到這道題？","error":"這道題有錯誤","other":"其他原因","cancel":"取消","saved":"這道題將不再出現。","failed":"無法儲存此選擇，請再試一次。"},"ko":{"why":"이 문제가 다시 나온 이유는 지난번에 틀렸기 때문입니다.","never":"이 문제를 다시 표시하지 않기","title":"왜 이 문제를 다시 보고 싶지 않나요?","error":"이 문제에 오류가 있습니다","other":"기타","cancel":"취소","saved":"이 문제는 더 이상 표시되지 않습니다.","failed":"선택을 저장하지 못했습니다. 다시 시도해 주세요."},"es":{"why":"Esta pregunta vuelve a aparecer porque la respondiste mal la última vez.","never":"No volver a mostrar esta pregunta","title":"¿Por qué no quieres volver a ver esta pregunta?","error":"Esta pregunta contiene un error","other":"Otro motivo","cancel":"Cancelar","saved":"Esta pregunta ya no volverá a mostrarse.","failed":"No se pudo guardar la opción. Inténtalo de nuevo."},"it":{"why":"Questa domanda ricompare perché l’ultima volta hai risposto in modo errato.","never":"Non mostrare mai più questa domanda","title":"Perché non vuoi più vedere questa domanda?","error":"Questa domanda contiene un errore","other":"Altro","cancel":"Annulla","saved":"Questa domanda non verrà più mostrata.","failed":"Impossibile salvare la scelta. Riprova."},"ne":{"why":"यो प्रश्न फेरि आएको हो किनकि तपाईंले अघिल्लो पटक गलत उत्तर दिनुभयो।","never":"यो प्रश्न फेरि कहिल्यै नदेखाउनुहोस्","title":"तपाईं यो प्रश्न फेरि किन हेर्न चाहनुहुन्न?","error":"यो प्रश्नमा त्रुटि छ","other":"अन्य","cancel":"रद्द गर्नुहोस्","saved":"यो प्रश्न अब देखाइने छैन।","failed":"यो विकल्प सुरक्षित गर्न सकिएन। फेरि प्रयास गर्नुहोस्।"},"my":{"why":"ယခင်တစ်ကြိမ်က မှားဖြေခဲ့သောကြောင့် ဤမေးခွန်းကို ထပ်မံပြသထားပါသည်။","never":"ဤမေးခွန်းကို နောက်တစ်ကြိမ် မပြသပါနှင့်","title":"ဤမေးခွန်းကို ဘာကြောင့် ထပ်မမြင်ချင်ပါသလဲ။","error":"ဤမေးခွန်းတွင် အမှားရှိသည်","other":"အခြားအကြောင်းရင်း","cancel":"မလုပ်တော့ပါ","saved":"ဤမေးခွန်းကို နောက်တစ်ကြိမ် ပြသတော့မည်မဟုတ်ပါ။","failed":"ရွေးချယ်မှုကို သိမ်းဆည်း၍မရပါ။ ထပ်ကြိုးစားပါ။"},"be":{"why":"Гэтае пытанне з’явілася зноў, бо мінулы раз ты адказаў няправільна.","never":"Больш ніколі не паказваць гэтае пытанне","title":"Чаму ты больш не хочаш бачыць гэтае пытанне?","error":"У гэтым пытанні ёсць памылка","other":"Іншая прычына","cancel":"Скасаваць","saved":"Гэтае пытанне больш не будзе паказвацца.","failed":"Не ўдалося захаваць выбар. Паспрабуй яшчэ раз."}};
function repeatQuestionCopy(key){return (REPEAT_QUESTION_COPY[state.lang]||REPEAT_QUESTION_COPY.en)[key];}
function renderRepeatQuestionCopy(){
 const labels={vi:"CÂU HỎI","zh-CN":"题目","zh-TW":"題目",ko:"문항",es:"PREGUNTA",it:"DOMANDA",ne:"प्रश्न",my:"မေးခွန်း",fr:"QUESTION",en:"QUESTION",be:"ПЫТАННЕ"};
 const link=$("question-repeat-link"),action=$("question-repeat-never");
 if(link)link.textContent=repeatQuestionCopy("why");
 if(action)action.textContent=repeatQuestionCopy("never");
 const title=$("repeat-question-reason-title"),error=document.querySelector('[data-repeat-reason="question_error"]'),other=document.querySelector('[data-repeat-reason="other"]'),cancel=$("repeat-question-cancel"),eyebrow=document.querySelector("#repeat-question-reason .eyebrow");
 if(title)title.textContent=repeatQuestionCopy("title");
 if(error)error.textContent=repeatQuestionCopy("error");
 if(other)other.textContent=repeatQuestionCopy("other");
 if(cancel)cancel.textContent=repeatQuestionCopy("cancel");
 if(eyebrow)eyebrow.textContent=labels[state.lang]||labels.en;
}
function questionIsExcluded(question,subjectId){return !!subjectId&&!!getQuestionReviewHistory(question,subjectId)?.neverShowAgain;}
function questionRunKey(question){
 if(!question||typeof question!=="object")return "";
 const normalize=value=>String(value==null?"":value).normalize("NFKC").replace(/\s+/g," ").trim();
 const prompt=normalize(question.prompt||question.term||question.word||question.kanji||"");
 const choices=Array.isArray(question.choices)?question.choices.map(normalize).filter(Boolean):[];
 const answer=Number.isInteger(question.answer)&&choices.length?normalize(choices[question.answer]):normalize(question.answer!=null?question.answer:(question.reading||question.correct||""));
 if(!prompt&&!answer&&!question.id)return "";
 const identity=prompt||("id:"+normalize(question.id||""));
 const identityDiscriminator=normalize(question._sourceSubject)==="theme-betsu-kanji"?normalize(question.group||""):"";
 return JSON.stringify([identity,answer,normalize(question.kind||question.type||""),choices.slice().sort(),identityDiscriminator]);
}
function questionReviewKey(question,subjectId){
 const hasSemanticPrompt=!!(question&&(question.prompt||question.term||question.word||question.kanji));
 const fingerprint=questionRunKey(question);
 if(fingerprint&&hasSemanticPrompt)return "review:"+fingerprint;
 return legacyQuestionReviewKey(question,subjectId);
}
function legacyQuestionReviewKey(question,subjectId){
 let source=String(question&&question._sourceSubject||"");
 if(source==="grammar")source="grammar-n2";
 if(!source){
  const subject=String(subjectId||"");
  source=subject==="vocabulary"?"vocabulary":(subject.startsWith("theme-betsu-")?subject:(subject==="kanji"?"kanji":(subject==="n3-grammar"?"n3-grammar":"grammar-n2")));
 }
 const identity=String(question&&(question.id||question.term||question.prompt)||"unknown").normalize("NFKC").trim();
 return source+":"+identity;
}
function normalizeQuestionReviewEntry(history){
 if(!history)return null;
 if(Number(history.scheduleVersion)===2)return history;
 const correct=Number(history.correct)||0,incorrect=Number(history.incorrect)||0;
 const lastCorrect=history.lastCorrect===true;
 const repetitions=lastCorrect?Math.max(1,Math.min(3,correct)):0;
 const intervalDays=lastCorrect?(repetitions===1?1:(repetitions===2?3:7)):0;
 const updatedAt=Number(history.updatedAt)||0;
 history.repetitions=repetitions;
 history.intervalDays=intervalDays;
 history.easeFactor=Number.isFinite(Number(history.easeFactor))?Math.max(1.3,Number(history.easeFactor)):2.5;
 history.lapses=Number(history.lapses)||incorrect;
 history.shadowScore=Number.isFinite(Number(history.shadowScore))?Math.max(0,Math.min(100,Number(history.shadowScore))):Math.max(0,Math.min(100,correct*15-incorrect*25));
 history.dueAt=lastCorrect?updatedAt+intervalDays*QUESTION_REVIEW_DAY:0;
 history.scheduleVersion=2;
 return history;
}
function getQuestionReviewHistory(question,subjectId){
 const history=player.questionHistory||{},key=questionReviewKey(question,subjectId);
 const legacyKey=legacyQuestionReviewKey(question,subjectId);
 return normalizeQuestionReviewEntry(history[key]||history[legacyKey]||null);
}
function updateQuestionReviewEntry(entry,wasCorrect,now){
 entry.seen=(Number(entry.seen)||0)+1;
 entry.correct=Number(entry.correct)||0;entry.incorrect=Number(entry.incorrect)||0;
 entry.wrongStreak=Number.isFinite(Number(entry.wrongStreak))?Number(entry.wrongStreak):(entry.lastCorrect===false?1:0);
 entry.easeFactor=Number.isFinite(Number(entry.easeFactor))?Math.max(1.3,Number(entry.easeFactor)):2.5;
 entry.repetitions=Number(entry.repetitions)||0;
 entry.intervalDays=Number(entry.intervalDays)||0;
 entry.lapses=Number(entry.lapses)||0;
 if(wasCorrect){
  entry.correct++;entry.lastCorrect=true;entry.wrongStreak=0;entry.repetitions++;
  entry.shadowScore=Math.min(100,(Number(entry.shadowScore)||0)+15);
  entry.intervalDays=entry.repetitions===1?1:(entry.repetitions===2?3:(entry.repetitions===3?7:Math.max(1,Math.round(entry.intervalDays*entry.easeFactor))));
  entry.easeFactor=Math.min(3,entry.easeFactor+0.05);
  entry.dueAt=now+entry.intervalDays*QUESTION_REVIEW_DAY;
 }else{
  entry.incorrect++;entry.lastCorrect=false;entry.wrongStreak++;entry.repetitions=0;entry.intervalDays=0;
  entry.easeFactor=Math.max(1.3,entry.easeFactor-0.2);entry.lapses++;entry.shadowScore=Math.max(0,(Number(entry.shadowScore)||0)-25);entry.dueAt=now;
 }
 entry.scheduleVersion=2;entry.updatedAt=now;
 return entry;
}
function recordQuestionAttempt(question,subjectId,wasCorrect){
 if(!question)return;
 if(!player.questionHistory||typeof player.questionHistory!=="object")player.questionHistory={};
 const key=questionReviewKey(question,subjectId),legacyKey=legacyQuestionReviewKey(question,subjectId);
 const previous=normalizeQuestionReviewEntry(player.questionHistory[key]||player.questionHistory[legacyKey]||{seen:0,correct:0,incorrect:0,wrongStreak:0});
 updateQuestionReviewEntry(previous,!!wasCorrect,Date.now());
 player.questionHistory[key]=previous;
 const source=String(question._sourceSubject||"");
 const subject=String(subjectId||"");
 let progressBucket="";
 if(subject==="n3-grammar"||source==="n3-grammar")progressBucket="n3";
 else if(subject==="vocabulary"||source==="vocabulary")progressBucket="vocab";
 else if(subject==="kanji"||source==="kanji")progressBucket="kanji";
 else if(subject.startsWith("theme-betsu-")||source.startsWith("theme-betsu-"))progressBucket="theme";
 else if(subject==="grammar-n2"||subject==="grammar"||source==="grammar"||source==="grammar-n2")progressBucket="n2";
 if(progressBucket){
  if(!player.testsSeenQuestions||typeof player.testsSeenQuestions!=="object")player.testsSeenQuestions={};
  if(!player.testsSeenQuestions[progressBucket]||typeof player.testsSeenQuestions[progressBucket]!=="object")player.testsSeenQuestions[progressBucket]={};
  const progressIdentity=String(question._canonicalQuestionId||question.id||questionRunKey(question)||"");
  if(progressIdentity)player.testsSeenQuestions[progressBucket][progressIdentity]=true;
 }
 savePlayer();
}
window.getTestsPageSeenQuestions=()=>player.testsSeenQuestions||{};
function questionReviewRank(history,now=Date.now()){
 if(!history)return -500000000;
 const entry=normalizeQuestionReviewEntry(history);
 if(entry.lastCorrect===false)return -1000000000-(Number(entry.wrongStreak)||0)*1000-(Number(entry.incorrect)||0);
 const mastery=Math.max(0,Math.min(100,Number(entry.shadowScore)||0));
 if((Number(entry.dueAt)||0)<=now)return -200000000+(Number(entry.dueAt)||0)/100000+mastery*1000;
 return 100000000+Math.min(3650,Math.max(0,(Number(entry.dueAt)-now)/QUESTION_REVIEW_DAY))*100+mastery*1000+(Number(entry.repetitions)||0);
}
function uniqueQuestionEntries(entries,subjectId){
 const seen=new Set(),unique=[];
 entries.forEach(entry=>{if(questionIsExcluded(entry.question,subjectId))return;const key=questionRunKey(entry.question)||("id:"+String(entry.question&&entry.question.id||""));if(!key||seen.has(key))return;seen.add(key);unique.push(entry);});
 return unique;
}
function prioritizeQuestionIndices(indices,questions,subjectId,limit){
 const unique=uniqueQuestionEntries(indices.map(index=>({index,question:questions[index]})),subjectId);
 return shuffle(unique).sort((a,b)=>{
  const ha=getQuestionReviewHistory(a.question,subjectId),hb=getQuestionReviewHistory(b.question,subjectId);
  return questionReviewRank(ha)-questionReviewRank(hb);
 }).slice(0,limit).map(item=>item.index);
}
window.studyQuestionSelection={
 questionKey:questionRunKey,
 reviewKey:questionReviewKey,
 getReviewState(question,subjectId){return getQuestionReviewHistory(question,subjectId);},
 reviewRank:questionReviewRank,
 uniqueIndices(indices,questions,subjectId){return uniqueQuestionEntries(indices.map(index=>({index,question:questions[index]})),subjectId).map(item=>item.index);},
 uniqueQuestions(pool,subjectId){return uniqueQuestionEntries(pool.map((question,index)=>({question,index})),subjectId).map(item=>item.question);},
 selectQuestions(pool,subjectId,limit){const indexed=uniqueQuestionEntries(pool.map((question,index)=>({question,index})),subjectId);return shuffle(indexed).sort((a,b)=>{
  return questionReviewRank(getQuestionReviewHistory(a.question,subjectId))-questionReviewRank(getQuestionReviewHistory(b.question,subjectId));
 }).slice(0,limit).map(item=>item.question);},
 recordAttempt:recordQuestionAttempt
};


function allSessions(){return loadSessions();}
function initializeQuestionHistory(){
 if(Number(player.questionHistorySchemaVersion)===2)return;
 const history={...(player.questionHistory||{})};
 const sessions=loadSessions().slice().sort((a,b)=>new Date(a.createdAt||0)-new Date(b.createdAt||0));
 sessions.forEach(session=>{
  const bank=sessionQuizBank(session),questions=bank.questions||[],order=session.order||[];
  Object.entries(session.answers||{}).sort((a,b)=>Number(a[0])-Number(b[0])).forEach(([position,value])=>{
   const q=questions[order[Number(position)]];if(!q)return;
   const key=questionReviewKey(q,session.subjectId),existing=history[key];
   const entry=normalizeQuestionReviewEntry(existing||{seen:0,correct:0,incorrect:0,wrongStreak:0});
   if(!existing){
    const correct=Number(value)>=0&&Number(value)===Number(q.answer);
    updateQuestionReviewEntry(entry,correct,new Date(session.updatedAt||session.createdAt||Date.now()).getTime());
   }
   history[key]=entry;
  });
 });
 player.questionHistory=history;player.questionHistoryInitialized=true;player.questionHistorySchemaVersion=2;savePlayer();
}
window.themeBetsuBridge={
 awardAnswerXP:awardThemeAnswerXP,
 recordAttempt:recordQuestionAttempt,
 syncedAnswers:new Set(),syncedSessions:new Set(),
 save(payload){
  try{
   const category=String(payload.category||"");
   if(!["vocab","grammar","kanji"].includes(category)||!Array.isArray(payload.questions))return false;
   const subjectId="theme-betsu-"+category;
   const subjectLabel="テーマ別";
   const session={sessionId:String(payload.sessionId),createdAt:payload.createdAt||new Date().toISOString(),updatedAt:payload.updatedAt||new Date().toISOString(),subjectId,subjectLabel,themeCategory:category,themeChapter:payload.chapter==null?1:Number(payload.chapter),themeQuestionBank:payload.questions,order:payload.questions.map((_,i)=>i),answers:payload.answers||{},index:Math.max(0,Object.keys(payload.answers||{}).length-1),mode:"classic",modeLabel:"テーマ別",experienceMode:"classic",completed:!!payload.completed,paused:false,fifties:0,usedFifty:{}};
   const sessions=loadSessions(),index=sessions.findIndex(item=>item.sessionId===session.sessionId);
   if(index>=0)sessions[index]=session;else sessions.unshift(session);
   sessions.sort((a,b)=>new Date(b.createdAt||0)-new Date(a.createdAt||0));
   localStorage.setItem(SESSIONS_KEY,JSON.stringify(sessions.filter(item=>item.subjectId!=="kanji")));
   mistakeNotebookItemsCache=null;renderSaves();renderProgress();renderMistakeNotebook(true);
   const sync=window.collectiveSync;
   if(sync){
    Promise.resolve().then(async ()=>{
     for(const [position,selected] of Object.entries(session.answers)){
      const syncKey=session.sessionId+":"+position;if(this.syncedAnswers.has(syncKey))continue;
      const q=session.themeQuestionBank[Number(position)];if(q){this.syncedAnswers.add(syncKey);const saved=await sync.recordAnswer(q,selected,{sessionId:session.sessionId,subjectId:session.subjectId});if(!saved)this.syncedAnswers.delete(syncKey);}
     }
     if(session.completed&&!this.syncedSessions.has(session.sessionId)){
      const result=sessionSnapshot(session);this.syncedSessions.add(session.sessionId);
      const saved=await sync.recordSession({sessionId:session.sessionId,subjectId:session.subjectId},{answered:result.answered,score:result.score});if(!saved)this.syncedSessions.delete(session.sessionId);
     }
    }).catch(error=>console.warn("[Theme Betsu sync]",error));
   }
   return true;
  }catch(error){console.warn("[Theme Betsu history]",error);return false;}
 }
};


const kanjiSyncedAnswers=new Set(),kanjiSyncedSessions=new Set();
function syncKanjiStudyRecord(record){
 const session=kanjiRecordAsSession(record);if(!session)return;
 const sessions=loadSessions(),index=sessions.findIndex(item=>item.sessionId===session.sessionId);
 if(index>=0)sessions[index]=session;else sessions.unshift(session);
 /* Kanji history stays compact in its dedicated store; only quiz sessions are duplicated here. */
 mistakeNotebookItemsCache=null;
 renderSaves();
 if($("screen-progress")?.classList.contains("active"))renderProgress();
 if($("screen-mistakes")?.classList.contains("active"))renderMistakeNotebook(true);
 if($("screen-dashboard")?.classList.contains("active"))renderDashboard();
 const sync=window.collectiveSync;
 if(sync)Promise.resolve().then(async ()=>{
  for(const [position,selected] of Object.entries(session.answers||{})){
   const syncKey=session.sessionId+":"+position;if(kanjiSyncedAnswers.has(syncKey))continue;
   const question=session.kanjiQuestionBank[Number(position)];if(!question)continue;
   kanjiSyncedAnswers.add(syncKey);
   const saved=await sync.recordAnswer(question,selected,{sessionId:session.sessionId,subjectId:"kanji"});
   if(!saved)kanjiSyncedAnswers.delete(syncKey);
  }
  if(session.completed&&!kanjiSyncedSessions.has(session.sessionId)){
   kanjiSyncedSessions.add(session.sessionId);
   const result=sessionSnapshot(session);
   const saved=await sync.recordSession({sessionId:session.sessionId,subjectId:"kanji"},{answered:result.answered,score:result.score});
   if(!saved)kanjiSyncedSessions.delete(session.sessionId);
  }
 }).catch(error=>console.warn("[Kanji collective sync]",error));
 if(session.completed){
  const done=Array.isArray(player.completed)?player.completed:[];
  if(!done.includes(session.sessionId)){const result=sessionSnapshot(session);addExperience(result.score);player.completed=[...done,session.sessionId];savePlayer();}
 }
 if($("screen-dashboard")?.classList.contains("active"))renderDashboard();
 if($("screen-profile")?.classList.contains("active"))renderProfile();
}
window.kanjiStudyBridge={save:syncKanjiStudyRecord};
window.addEventListener("kanji-study-session-saved",event=>syncKanjiStudyRecord(event.detail));

function completedSessions(){return allSessions().filter(s=>s.completed&&s.result&&s.experienceMode!=="classic");}
function smartUnlocked(){return collectMistakeNotebook(false).filter(item=>item.count>=2).length>=3;}
function smartTopicKey(session,question){
 const isKanji=session.subjectId==="kanji"||question._sourceSubject==="kanji"||question.kind==="kanji"||question.category==="kanji";
 const isVocab=!isKanji&&(session.subjectId==="vocabulary"||session.subjectId==="theme-betsu-vocab"||isVocabularyQuestion(question)||question._sourceSubject==="vocabulary"||question._sourceSubject==="theme-betsu-vocab");
 const type=isKanji?"kanji":(isVocab?"vocabulary":"grammar");
 const concept=type==="grammar"?(question.grammarName||question.grammar||question.term||question.id||"notion inconnue"):(type==="vocabulary"?(question.term||question.id||"mot inconnu"):(session.subjectId==="kanji"?(question.term||question.word||question.kanji||question.character||question.prompt||question.id||"kanji inconnu"):(question.kanji||question.character||question.term||question.prompt||question.id||"kanji inconnu")));
 const sourceLabel=session.subjectId==="n3-grammar"||question._sourceSubject==="n3-grammar"?"N3":((String(session.subjectId||"").startsWith("theme-betsu-")||String(question._sourceSubject||"").startsWith("theme-betsu-"))?"テーマ別":((session.subjectId==="vocabulary"||((session.subjectId==="smart-review"||session.subjectId==="boss-mix")&&type==="vocabulary"))?"語彙":((session.subjectId==="kanji"||((session.subjectId==="smart-review"||session.subjectId==="boss-mix")&&type==="kanji"))?"漢字":"N2")));
 return sourceLabel+":"+type+":"+String(concept).normalize("NFKC").trim().toLocaleLowerCase();
}
function createSmartReviewBank(){
 const weak=collectMistakeNotebook(false).filter(item=>item.count>=2).sort((a,b)=>b.count-a.count).slice(0,5);
 if(!weak.length)return null;
 const selected=new Set(weak.map(item=>item.key)),pool=[],seen=new Set();
 allSessions().forEach(session=>{
  const bank=sessionQuizBank(session);
  (bank.questions||[]).forEach((question,index)=>{
   const key=smartTopicKey(session,question),choices=question.choices;
   if(!selected.has(key)||!Array.isArray(choices)||choices.length!==4||!Number.isInteger(question.answer))return;
   const source=question._sourceSubject||(session.subjectId==="vocabulary"?"vocabulary":session.subjectId==="kanji"?"kanji":"grammar");
   const unique=source+":"+(question.id||question.prompt||index)+":"+JSON.stringify(choices);
   if(seen.has(unique))return;seen.add(unique);
   pool.push({...question,_sourceSubject:source});
  });
 });
 if(!pool.length)return null;
 const questions=window.studyQuestionSelection?.uniqueQuestions(pool)||pool;
 return {questions:window.studyQuestionSelection?.selectQuestions(questions,"smart-review",25)||shuffle(questions).slice(0,25)};
}
function localDateKey(date){return date.getFullYear()+"-"+String(date.getMonth()+1).padStart(2,"0")+"-"+String(date.getDate()).padStart(2,"0");}
function renderDashboard(){
 const today=localDateKey(new Date()),sessions=allSessions().filter(s=>s.experienceMode!=="classic"&&s.createdAt&&localDateKey(new Date(s.createdAt))===today);
 const answered=sessions.reduce((n,s)=>n+Object.keys(s.answers||{}).length,0),goal=Math.min(10,answered);
 // Récompense le défi des 10 réponses une seule fois par jour, dans la limite quotidienne.
 if(goal>=10&&player.dailyMissionRewardDate!==today){player.dailyMissionRewardAmount=addExperience(20);player.dailyMissionRewardDate=today;savePlayer();}
 
 const level=playerLevel();$("dashboard-greeting").textContent=player.name||"Player";const honor=$("dashboard-honorary-title");if(honor)honor.textContent=player.title||"Débutant";const notebookButton=$("dashboard-mistakes-btn"),notebookCopy=MISTAKE_NOTEBOOK_COPY[state.lang]||MISTAKE_NOTEBOOK_COPY.fr,frequentMistakesLabel=({fr:"Erreurs fréquentes",en:"Frequent mistakes",vi:"Lỗi thường gặp","zh-CN":"常见错误","zh-TW":"常見錯誤",ko:"자주 하는 실수",es:"Errores frecuentes",it:"Errori frequenti",ne:"बारम्बार हुने गल्तीहरू",my:"မကြာခဏမှားသောအချက်များ",be:"Частыя памылкі"})[state.lang]||"Frequent mistakes";if(notebookButton){const label=notebookButton.querySelector(".player-shortcut-label");if(label)label.textContent=frequentMistakesLabel;}document.querySelectorAll("[data-mistake-nav]").forEach(node=>node.textContent=notebookCopy.nav);
 updateMobileNavLabels();$("dashboard-level").textContent=appCopy("level",{level:level.level});$("dashboard-xp").textContent=player.xp+" XP";const xpFill=$("dashboard-xp-fill");if(xpFill)xpFill.style.width=(level.within/level.needed*100)+"%";updateAvatar();
 $("daily-mission-count").textContent=goal+"/10";$("daily-mission-fill").style.width=(goal*10)+"%";$("daily-mission-status").textContent=goal>=10?(player.dailyMissionRewardAmount>0?appCopy("dailyDoneReward",{xp:player.dailyMissionRewardAmount}):appCopy("dailyDone")):appCopy("dailyRemaining",{count:10-goal});
 renderSmartReviewStatus();
 renderDecemberExamMessage();
}
function renderDecemberExamMessage(){
 const panel=$("december-exam-message");if(!panel)return;
 const parts=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Tokyo",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",hourCycle:"h23"}).formatToParts(new Date());
 const value=Object.fromEntries(parts.map(part=>[part.type,part.value]));
 const show=value.year==="2026"&&value.month==="12"&&value.day==="09"&&Number(value.hour)>=5&&Number(value.hour)<12;
 panel.hidden=!show;panel.classList.toggle("hidden",!show);if(!show)return;
 const copy={fr:["Aujourd’hui, c’est le grand jour.","Respire, fais confiance à tout le travail accompli et donne le meilleur de toi-même. 頑張って！"],en:["Today is the day.","Take a breath, trust the work you’ve put in, and give it your best. 頑張って！"],vi:["Hôm nay là ngày quan trọng!","Hãy bình tĩnh, tin vào những nỗ lực của mình và cố gắng hết sức nhé. 頑張って！"],"zh-CN":["今天就是考试日！","深呼吸，相信自己一直以来的努力，发挥出最好的水平。頑張って！"],"zh-TW":["今天就是考試日！","深呼吸，相信自己一路以來的努力，盡力發揮吧。頑張って！"],ko:["오늘은 시험 당일!","심호흡하고 지금까지의 노력을 믿으며 최선을 다하세요. 頑張って！"],es:["Hoy es el gran día.","Respira, confía en todo el trabajo que has hecho y da lo mejor de ti. 頑張って！"],it:["Oggi è il grande giorno.","Respira, fidati del lavoro che hai fatto e dai il meglio di te. 頑張って！"],ne:["आज ठूलो दिन हो!","शान्त रहनुहोस्, अहिलेसम्म गरेको मेहनतमा विश्वास गर्नुहोस् र आफ्नो उत्कृष्ट प्रयास गर्नुहोस्। 頑張って！"],my:["ဒီနေ့က အရေးကြီးတဲ့နေ့ပါ!","အသက်ကိုဖြည်းဖြည်းရှူပြီး ကြိုးစားထားသမျှကို ယုံကြည်ကာ အကောင်းဆုံးလုပ်ဆောင်ပါ။ 頑張って！"],be:["Сёння важны дзень!","Зрабі глыбокі ўдых, павер у сваю працу і пакажы ўсё, на што здольны. 頑張って！"]};
 const text=copy[state.lang]||copy.en;$("december-exam-title").textContent=text[0];$("december-exam-copy").textContent=text[1];
}
const SMART_REVIEW_COPY={
 fr:{ready:"25 questions ciblées sur tes thèmes les plus ratés.",locked:"Débloqué après 3 notions ratées au moins deux fois chacune.",count:"notions récurrentes à retravailler",status:"Verrouillé · 3 notions récurrentes requises."},
 en:{ready:"25 questions focused on your most frequently missed topics.",locked:"Unlock after missing at least 3 topics twice each.",count:"recurring topics to review",status:"Locked · 3 recurring topics required."},
 vi:{ready:"25 câu hỏi tập trung vào những chủ điểm bạn thường trả lời sai nhất.",locked:"Mở khóa sau khi bạn trả lời sai ít nhất 3 chủ điểm, mỗi chủ điểm từ 2 lần trở lên.",count:"chủ điểm lặp lại cần ôn tập",status:"Đã khóa · Cần có 3 chủ điểm sai lặp lại."},
 "zh-CN":{ready:"25道题，重点练习你最常答错的知识点。",locked:"至少有3个知识点各答错2次后即可解锁。",count:"个反复出错、需要复习的知识点",status:"已锁定 · 需要3个反复出错的知识点。"},
 "zh-TW":{ready:"25題，重點練習你最常答錯的知識點。",locked:"至少有3個知識點各答錯2次後即可解鎖。",count:"個反覆答錯、需要複習的知識點",status:"已鎖定 · 需要3個反覆答錯的知識點。"},
 ko:{ready:"가장 자주 틀린 주제를 집중적으로 연습하는 25문제입니다.",locked:"주제 3개 이상을 각각 2회 이상 틀리면 잠금이 해제됩니다.",count:"개의 반복 오답 주제를 복습할 수 있습니다",status:"잠김 · 반복 오답 주제 3개가 필요합니다."},
 es:{ready:"25 preguntas centradas en los temas que más sueles fallar.",locked:"Se desbloquea al fallar al menos 3 temas dos veces cada uno.",count:"temas recurrentes para repasar",status:"Bloqueado · Se necesitan 3 temas con errores recurrentes."},
 it:{ready:"25 domande mirate sugli argomenti che sbagli più spesso.",locked:"Si sblocca dopo aver sbagliato almeno 3 argomenti per 2 volte ciascuno.",count:"argomenti ricorrenti da ripassare",status:"Bloccato · Servono 3 argomenti con errori ricorrenti."},
 ne:{ready:"तपाईंले सबैभन्दा धेरै गल्ती गरेका विषयमा केन्द्रित २५ प्रश्न।",locked:"कम्तीमा ३ वटा विषयमा प्रत्येकमा २ पटक गल्ती गरेपछि खुल्छ।",count:"पुनरावृत्ति भएका विषयहरू दोहोर्‍याउन बाँकी छन्",status:"बन्द छ · ३ वटा दोहोरिएका गल्ती भएका विषय आवश्यक छन्।"},
 my:{ready:"မကြာခဏ မှားလေ့ရှိသော အကြောင်းအရာများကို အဓိကထားသည့် မေးခွန်း ၂၅ ခု။",locked:"အကြောင်းအရာ အနည်းဆုံး ၃ ခုစီတွင် ၂ ကြိမ်စီ မှားပြီးနောက် ဖွင့်နိုင်ပါမည်။",count:"ထပ်ခါတလဲလဲ မှားသော အကြောင်းအရာများကို ပြန်လည်လေ့ကျင့်ရန်",status:"လော့ခ်ချထားသည် · ထပ်ခါတလဲလဲ မှားသော အကြောင်းအရာ ၃ ခု လိုအပ်သည်။"},
 be:{ready:"25 пытанняў па тэмах, у якіх ты часцей за ўсё памыляешся.",locked:"Адкрыецца пасля двух памылак у кожнай з як мінімум 3 тэм.",count:"тэм з паўторнымі памылкамі для паўтарэння",status:"Заблакавана · Патрэбныя 3 тэмы з паўторнымі памылкамі."}
};
function renderSmartReviewStatus(){
 const repeated=collectMistakeNotebook(false).filter(item=>item.count>=2),ready=repeated.length>=3;
 const copy=SMART_REVIEW_COPY[state.lang]||SMART_REVIEW_COPY.en;
 const lock=$("smart-lock"),desc=$("smart-mode-description"),status=$("dashboard-smart-status");
 document.querySelectorAll("[data-mode=smart]").forEach(button=>{button.classList.toggle("is-locked",!ready);button.setAttribute("aria-disabled",String(!ready));});
 if(lock)lock.textContent=ready?"›":"🔒";
 if(desc)desc.textContent=ready?copy.ready:copy.locked;
 if(status)status.textContent=ready?repeated.length+" "+copy.count:copy.status;
}

const MINI_GAME_DIALOG_COPY={
 fr:{start:"Lancer le défi",back:"Retour",locked:"Conditions non remplies",modes:{
 boss:["Boss Battle","20 questions · 3 cœurs","Un mélange de toutes les matières : grammaire N2 et N3, vocabulaire, thèmes et kanji. Chaque bonne réponse rapproche le Boss de sa défaite.","Objectif : vaincre le Boss avant de perdre tes 3 cœurs.","Bonus de défi : +15 XP"],
 survival:["Survival","100 questions · 1 seule vie","Enchaîne jusqu’à 100 questions. Une seule mauvaise réponse met immédiatement fin à la partie.","Objectif : terminer les 100 questions sans aucune erreur.","Une série parfaite rapporte un bonus exceptionnel."],
 smart:["Smart Review","Révision adaptative","Le système sélectionne les notions à retravailler à partir de tes réponses et de tes erreurs précédentes.","Déblocage : 3 sessions terminées et 30 réponses enregistrées.","Les questions ciblent tes points faibles."],
 timed:["Time Attack","05:00 · contre la montre","Réponds au plus grand nombre de questions possible avant la fin du chrono.","Choisis ensuite une matière ou mélange les cinq matières.","Bonus de performance : jusqu’à +15 XP"]}},
 en:{start:"Start challenge",back:"Back",locked:"Requirements not met",modes:{boss:["Boss Battle","20 questions · 3 hearts","A mixed challenge combining N2 grammar, vocabulary and kanji. Every correct answer brings you closer to defeating the Boss.","Goal: defeat the Boss before losing all 3 hearts.","Challenge bonus: +15 XP"],survival:["Survival","100 questions · 1 life","Keep answering up to 100 questions. One wrong answer ends the run immediately.","Goal: complete all 100 questions without a mistake.","A perfect run earns an exceptional bonus."],smart:["Smart Review","Adaptive revision","Questions are selected from the topics you need to review, based on your previous answers and mistakes.","Unlock: 3 completed sessions and 30 recorded answers.","Questions target your weak points."],timed:["Time Attack","05:00 · against the clock","Answer as many questions as possible before time runs out.","Next, choose one subject or mix all five subjects.","Performance bonus: up to +15 XP"]}},
 vi:{start:"Bắt đầu thử thách",back:"Quay lại",locked:"Chưa đủ điều kiện",modes:{boss:["Boss Battle","20 câu hỏi · 3 mạng","Thử thách kết hợp ngữ pháp N2, từ vựng và kanji.","Mục tiêu: đánh bại Boss trước khi mất cả 3 mạng.","Thưởng thử thách: +15 XP"],survival:["Survival","100 câu hỏi · 1 mạng","Trả lời tối đa 100 câu. Một câu sai sẽ kết thúc lượt chơi.","Mục tiêu: hoàn thành 100 câu không sai.","Chuỗi hoàn hảo nhận thưởng đặc biệt."],smart:["Smart Review","Ôn tập thích ứng","Câu hỏi tập trung vào những nội dung bạn cần ôn lại.","Mở khóa: 3 lượt học và 30 câu trả lời.","Luyện tập theo điểm yếu."],timed:["Time Attack","05:00 · tính giờ","Trả lời càng nhiều câu càng tốt trước khi hết giờ.","Sau đó chọn một môn hoặc trộn cả năm môn.","Thưởng hiệu suất: tối đa +15 XP"]}},
 "zh-CN":{start:"开始挑战",back:"返回",locked:"尚未满足解锁条件",modes:{boss:["Boss Battle","20题 · 3颗心","混合N2语法、词汇和汉字的挑战。答对题目即可削弱Boss。","目标：在失去3颗心之前击败Boss。","挑战奖励：+15 XP"],survival:["Survival","100题 · 仅1次机会","最多连续回答100题。答错一题，挑战立即结束。","目标：100题全部答对。","完美通关可获得特别奖励。"],smart:["Smart Review","智能复习","根据之前的答题和错误，优先练习需要加强的内容。","解锁条件：完成3次学习并记录30个答案。","针对薄弱环节进行练习。"],timed:["Time Attack","05:00 · 限时挑战","在倒计时结束前尽可能回答更多问题。","接下来选择一个科目，或混合全部五个科目。","表现奖励：最高+15 XP"]}},
 "zh-TW":{start:"開始挑戰",back:"返回",locked:"尚未符合解鎖條件",modes:{boss:["Boss Battle","20題 · 3顆心","結合N2文法、詞彙與漢字的混合挑戰。答對即可削弱Boss。","目標：失去3顆心之前擊敗Boss。","挑戰獎勵：+15 XP"],survival:["Survival","100題 · 僅1次機會","最多連續回答100題。答錯一題，挑戰立即結束。","目標：100題全部答對。","完美通關可獲得特別獎勵。"],smart:["Smart Review","智慧複習","依照先前的答案與錯誤，優先練習需要加強的內容。","解鎖條件：完成3次學習並記錄30個答案。","針對弱點進行練習。"],timed:["Time Attack","05:00 · 限時挑戰","在倒數結束前盡可能回答更多問題。","接著選擇一個科目，或混合全部五個科目。","表現獎勵：最高+15 XP"]}},
 ko:{start:"도전 시작",back:"뒤로",locked:"잠금 해제 조건 미충족",modes:{boss:["Boss Battle","20문항 · 하트 3개","N2 문법, 어휘, 한자를 섞은 도전 모드입니다.","목표: 하트 3개를 모두 잃기 전에 보스를 물리치세요.","도전 보너스: +15 XP"],survival:["Survival","100문항 · 목숨 1개","최대 100문항에 도전합니다. 한 번 틀리면 즉시 종료됩니다.","목표: 100문항을 모두 맞히세요.","완벽한 기록에는 특별 보너스가 있습니다."],smart:["Smart Review","맞춤형 복습","이전 답변과 오답을 바탕으로 복습이 필요한 문제를 선택합니다.","잠금 해제: 세션 3회 완료 및 답변 30개 기록.","취약한 부분에 집중합니다."],timed:["Time Attack","05:00 · 시간 제한","시간이 끝나기 전에 최대한 많은 문제에 답하세요.","다음 단계에서 한 과목 또는 전체 과목을 선택하세요.","성과 보너스: 최대 +15 XP"]}},
 es:{start:"Iniciar desafío",back:"Volver",locked:"Aún no cumples los requisitos",modes:{boss:["Boss Battle","20 preguntas · 3 corazones","Un desafío mixto de gramática N2, vocabulario y kanji.","Objetivo: vencer al jefe antes de perder los 3 corazones.","Bonus: +15 XP"],survival:["Survival","100 preguntas · 1 vida","Responde hasta 100 preguntas. Un solo error termina la partida.","Objetivo: completar las 100 preguntas sin errores.","Una partida perfecta obtiene una bonificación especial."],smart:["Smart Review","Repaso adaptativo","Practica los contenidos que necesitas reforzar según tus respuestas anteriores.","Desbloqueo: 3 sesiones y 30 respuestas registradas.","Se centra en tus puntos débiles."],timed:["Time Attack","05:00 · contrarreloj","Responde tantas preguntas como puedas antes de que termine el tiempo.","Después, elige una materia o mezcla las cinco.","Bonus de rendimiento: hasta +15 XP"]}},
 it:{start:"Inizia la sfida",back:"Indietro",locked:"Requisiti non soddisfatti",modes:{boss:["Boss Battle","20 domande · 3 cuori","Una sfida mista con grammatica N2, vocabolario e kanji.","Obiettivo: sconfiggere il Boss prima di perdere i 3 cuori.","Bonus sfida: +15 XP"],survival:["Survival","100 domande · 1 vita","Rispondi fino a 100 domande. Un solo errore termina la partita.","Obiettivo: completare tutte le 100 domande senza errori.","Una partita perfetta ottiene un bonus speciale."],smart:["Smart Review","Ripasso adattivo","Esercitati sugli argomenti da ripassare in base alle risposte e agli errori precedenti.","Sblocco: 3 sessioni completate e 30 risposte registrate.","Si concentra sui tuoi punti deboli."],timed:["Time Attack","05:00 · contro il tempo","Rispondi al maggior numero possibile di domande prima dello scadere.","Poi scegli una materia o mescola tutte e cinque.","Bonus prestazione: fino a +15 XP"]}},
 ne:{start:"चुनौती सुरु गर्नुहोस्",back:"फर्कनुहोस्",locked:"आवश्यक सर्त पूरा भएको छैन",modes:{boss:["Boss Battle","२० प्रश्न · ३ जीवन","N2 व्याकरण, शब्दावली र कान्जी मिसिएको चुनौती।","लक्ष्य: ३ जीवन सकिनुअघि Boss लाई हराउनुहोस्।","+15 XP बोनस"],survival:["Survival","१०० प्रश्न · १ जीवन","१०० प्रश्नसम्म उत्तर दिनुहोस्। एउटा गल्तीले खेल समाप्त हुन्छ।","लक्ष्य: सबै १०० प्रश्न सही गर्नुहोस्।","पूर्ण खेलमा विशेष बोनस।"],smart:["Smart Review","अनुकूलित पुनरावृत्ति","अघिल्ला उत्तर र गल्तीका आधारमा आवश्यक विषय अभ्यास गर्नुहोस्।","खोल्न: ३ सत्र र ३० उत्तर।","कमजोर पक्षमा केन्द्रित।"],timed:["Time Attack","०५:०० · समय सीमा","समय सकिनुअघि सकेसम्म धेरै प्रश्नको उत्तर दिनुहोस्।","त्यसपछि एउटा विषय वा पाँचै विषय छान्नुहोस्।","कार्यसम्पादन बोनस: +15 XP सम्म"]}},
 my:{start:"စိန်ခေါ်မှု စတင်ရန်",back:"နောက်သို့",locked:"လိုအပ်ချက် မပြည့်မီသေးပါ",modes:{boss:["Boss Battle","မေးခွန်း ၂၀ · အသက် ၃ ခု","N2 သဒ္ဒါ၊ ဝေါဟာရနှင့် ခန်းဂျိ ပေါင်းစပ်စိန်ခေါ်မှု။","ရည်မှန်းချက်: အသက် ၃ ခု မကုန်မီ Boss ကို အနိုင်ယူပါ။","+15 XP ဘောနပ်စ်"],survival:["Survival","မေးခွန်း ၁၀၀ · အသက် ၁ ခု","မေးခွန်း ၁၀၀ အထိ ဖြေပါ။ တစ်ကြိမ်မှားလျှင် ဂိမ်းဆုံးမည်။","ရည်မှန်းချက်: မေးခွန်း ၁၀၀ လုံး မှန်အောင်ဖြေပါ။","အပြည့်အဝအောင်မြင်မှုအတွက် အထူးဘောနပ်စ်။"],smart:["Smart Review","လိုက်လျောညီထွေ ပြန်လည်လေ့ကျင့်မှု","ယခင်အဖြေများနှင့် အမှားများအပေါ် အခြေခံ၍ လိုအပ်သည့်အကြောင်းအရာများကို လေ့ကျင့်ပါ။","ဖွင့်ရန်: စာသင်ချိန် ၃ ကြိမ်နှင့် အဖြေ ၃၀ ခု။","အားနည်းချက်များကို အဓိကထားသည်။"],timed:["Time Attack","05:00 · အချိန်ကန့်သတ်","အချိန်မကုန်မီ မေးခွန်းများကို အများဆုံးဖြေပါ။","နောက်တစ်ဆင့်တွင် ဘာသာရပ်တစ်ခု သို့မဟုတ် အားလုံးကို ရွေးပါ။","+15 XP အထိ"]}},
 be:{start:"Пачаць выклік",back:"Назад",locked:"Умовы разблакіроўкі не выкананы",modes:{boss:["Boss Battle","20 пытанняў · 3 жыцці","Змешаны выклік з граматыкі N2, лексікі і кандзі.","Мэта: перамагчы Boss, пакуль не скончыліся 3 жыцці.","Бонус: +15 XP"],survival:["Survival","100 пытанняў · 1 жыццё","Адкажы на 100 пытанняў. Адна памылка адразу завяршае гульню.","Мэта: адказаць правільна на ўсе 100 пытанняў.","За ідэальны вынік — асаблівы бонус."],smart:["Smart Review","Адаптыўнае паўтарэнне","Паўтарай тэмы, якія патрабуюць увагі, з улікам папярэдніх адказаў і памылак.","Разблакіроўка: 3 сесіі і 30 адказаў.","Засяроджваецца на слабых месцах."],timed:["Time Attack","05:00 · на хуткасць","Адкажы на як мага большую колькасць пытанняў да заканчэння часу.","Потым выберы адзін прадмет або ўсе пяць.","Бонус за вынік: да +15 XP"]}}
};
const BOSS_MIX_DESCRIPTION={
 fr:"Un mélange de toutes les matières : grammaire N2 et N3, vocabulaire, thèmes et kanji.",
 en:"A mix of every subject: N2 and N3 grammar, vocabulary, themed topics and kanji.",
 vi:"Kết hợp tất cả môn học: ngữ pháp N2 và N3, từ vựng, chủ đề và kanji.",
 "zh-CN":"混合所有科目：N2和N3语法、词汇、主题内容与汉字。",
 "zh-TW":"混合所有科目：N2與N3文法、詞彙、主題內容及漢字。",
 ko:"N2·N3 문법, 어휘, 테마별 학습, 한자를 모두 섞은 모드입니다.",
 es:"Una mezcla de todas las materias: gramática N2 y N3, vocabulario, temas y kanji.",
 it:"Un mix di tutte le materie: grammatica N2 e N3, vocabolario, temi e kanji.",
 ne:"सबै विषयको मिश्रण: N2 र N3 व्याकरण, शब्दावली, विषयगत सामग्री र कान्जी।",
 my:"ဘာသာရပ်အားလုံး ပေါင်းစပ်ထားသည်: N2/N3 သဒ္ဒါ၊ ဝေါဟာရ၊ ခေါင်းစဉ်အလိုက် အကြောင်းအရာနှင့် ခန်းဂျိ။",
 be:"Змешаны рэжым: граматыка N2 і N3, лексіка, тэматычныя матэрыялы і кандзі."
};
let activeMiniGameDialogMode=null;
function openMiniGameDialog(mode){
 const copy=MINI_GAME_DIALOG_COPY[state.lang]||MINI_GAME_DIALOG_COPY.en,entry=copy.modes[mode];if(!entry)return;
 activeMiniGameDialogMode=mode;
 const dialog=$("mini-game-dialog"),card=document.querySelector('.game-card[data-mode="'+mode+'"]');
 $("mini-game-dialog-kicker").textContent="ARCADE MODE";
 $("mini-game-dialog-symbol").textContent=card?.querySelector(".game-icon")?.textContent||"✦";
 $("mini-game-dialog-title").textContent=entry[0];
 $("mini-game-dialog-description").textContent=mode==="boss"?(BOSS_MIX_DESCRIPTION[state.lang]||BOSS_MIX_DESCRIPTION.en):entry[2];
 $("mini-game-dialog-rules").replaceChildren(...entry.slice(3).map((line,index)=>{const row=document.createElement("p");row.className="arcade-rule-line";row.innerHTML='<span class="arcade-rule-marker" aria-hidden="true">◆</span><b></b>';row.querySelector("b").textContent=line;return row;}));
 $("mini-game-dialog-cancel").textContent=copy.back;
 const start=$("mini-game-dialog-start"),unlocked=mode!=="smart"||smartUnlocked();
 start.disabled=!unlocked;start.innerHTML="";const label=document.createElement("span");label.textContent=unlocked?copy.start:copy.locked;const arrow=document.createElement("b");arrow.textContent="→";start.append(label,arrow);
 dialog.hidden=false;document.body.classList.add("arcade-dialog-open");$("mini-game-dialog-close").focus();
}
function closeMiniGameDialog(){const dialog=$("mini-game-dialog");if(dialog)dialog.hidden=true;document.body.classList.remove("arcade-dialog-open");activeMiniGameDialogMode=null;}

function renderTraining(){renderSmartReviewStatus();}

const TIME_ATTACK_COPY={
 fr:{all:"Toutes les matières",title:"Choisir les matières",lead:"Sélectionne une matière ou mélange-les toutes. 5 minutes · 10 questions tirées au hasard.",back:"Retour",unavailable:"Cette matière ne contient pas assez de questions pour lancer le Time Attack.",failed:"Impossible de charger les questions du Time Attack."},
 en:{all:"All subjects",title:"Choose subjects",lead:"Choose one subject or mix them all. 5 minutes · 10 random questions.",back:"Back",unavailable:"There are not enough questions in this subject to start Time Attack.",failed:"Unable to load Time Attack questions."},
 vi:{all:"Tất cả môn học",title:"Chọn môn học",lead:"Chọn một môn hoặc trộn tất cả. 5 phút · 10 câu hỏi ngẫu nhiên.",back:"Quay lại",unavailable:"Không đủ câu hỏi trong môn này để bắt đầu.",failed:"Không thể tải câu hỏi."},
 "zh-CN":{all:"全部科目",title:"选择科目",lead:"选择一个科目或混合全部科目。5分钟 · 随机抽取10题。",back:"返回",unavailable:"该科目的题目不足，无法开始。",failed:"无法加载限时挑战题目。"},
 "zh-TW":{all:"所有科目",title:"選擇科目",lead:"選擇一個科目或混合所有科目。5分鐘 · 隨機抽取10題。",back:"返回",unavailable:"此科目的題目不足，無法開始。",failed:"無法載入限時挑戰題目。"},
 ko:{all:"모든 과목",title:"과목 선택",lead:"한 과목을 선택하거나 모든 과목을 섞으세요. 5분 · 무작위 10문항.",back:"뒤로",unavailable:"이 과목은 시작하기에 문제가 부족합니다.",failed:"문제를 불러올 수 없습니다."},
 es:{all:"Todas las materias",title:"Elegir materias",lead:"Elige una materia o mézclalas todas. 5 minutos · 10 preguntas aleatorias.",back:"Volver",unavailable:"No hay suficientes preguntas en esta materia.",failed:"No se pudieron cargar las preguntas."},
 it:{all:"Tutte le materie",title:"Scegli le materie",lead:"Scegli una materia o mescolale tutte. 5 minuti · 10 domande casuali.",back:"Indietro",unavailable:"Non ci sono abbastanza domande in questa materia.",failed:"Impossibile caricare le domande."},
 ne:{all:"सबै विषय",title:"विषय छान्नुहोस्",lead:"एउटा विषय छान्नुहोस् वा सबै मिसाउनुहोस्। ५ मिनेट · १० अनियमित प्रश्न।",back:"फर्कनुहोस्",unavailable:"यस विषयमा पर्याप्त प्रश्न छैनन्।",failed:"प्रश्नहरू लोड गर्न सकिएन।"},
 my:{all:"ဘာသာရပ်အားလုံး",title:"ဘာသာရပ်ရွေးပါ",lead:"ဘာသာရပ်တစ်ခု သို့မဟုတ် အားလုံးကို ရွေးပါ။ ၅ မိနစ် · ကျပန်းမေးခွန်း ၁၀ ခု။",back:"နောက်သို့",unavailable:"ဤဘာသာရပ်တွင် မေးခွန်းမလုံလောက်ပါ။",failed:"မေးခွန်းများကို မဖွင့်နိုင်ပါ။"},
 be:{all:"Усе прадметы",title:"Выберы прадметы",lead:"Выберы адзін прадмет або змяшай усе. 5 хвілін · 10 выпадковых пытанняў.",back:"Назад",unavailable:"У гэтым прадмеце недастаткова пытанняў.",failed:"Не ўдалося загрузіць пытанні."}
};
function renderTimeAttackSubjectSelection(){
 const copy=TIME_ATTACK_COPY[state.lang]||TIME_ATTACK_COPY.en;
 const title=$("time-attack-title"),lead=$("time-attack-lead"),back=$("time-attack-back"),grid=$("time-attack-subject-grid");
 if(title)title.textContent=copy.title;if(lead)lead.textContent=copy.lead;if(back)back.textContent=copy.back;
 if(!grid)return;
 const subjects=[
  {id:"all",symbol:"全",label:copy.all,detail:"文法N2 · 文法N3 · テーマ別 · 語彙 · 漢字",all:true},
  {id:"文法N2",symbol:"N2",label:"文法N2"},
  {id:"文法N3",symbol:"N3",label:"文法N3"},
  {id:"テーマ別",symbol:"話",label:"テーマ別"},
  {id:"語彙",symbol:"語",label:"語彙"},
  {id:"漢字",symbol:"漢",label:"漢字"}
 ];
 grid.replaceChildren(...subjects.map(subject=>{
  const button=document.createElement("button");
  button.type="button";button.className="time-attack-subject-card"+(subject.all?" time-attack-all":"");
  button.dataset.timeAttackSubject=subject.id;
  const symbol=document.createElement("span");symbol.className="time-attack-subject-symbol";symbol.textContent=subject.symbol;
  const label=document.createElement("strong");label.textContent=subject.label;
  button.append(symbol,label);
  if(subject.detail){const detail=document.createElement("small");detail.textContent=subject.detail;button.append(detail);}
  const arrow=document.createElement("b");arrow.setAttribute("aria-hidden","true");arrow.textContent="›";button.append(arrow);
  return button;
 }));
}
function startTimeAttackForSubject(subject){
 const copy=TIME_ATTACK_COPY[state.lang]||TIME_ATTACK_COPY.en;
 const all=window.randomAllQuiz?.collectQuestions?.();
 if(!Array.isArray(all)||!all.length){alert(copy.failed);return;}
 const selectedPool=subject==="all"?all:all.filter(question=>question._randomSubject===subject);
 if(selectedPool.length<10){alert(copy.unavailable);return;}
 let chosen;
 if(subject==="all"){
  chosen=window.randomAllQuiz?.selectBalancedQuestions?.(selectedPool,10)||shuffle(selectedPool).slice(0,10);
 }else{
  chosen=window.studyQuestionSelection?.selectQuestions?.(selectedPool,"time-attack",10)||shuffle(selectedPool).slice(0,10);
 }
 if(!Array.isArray(chosen)||chosen.length<10){alert(copy.unavailable);return;}
 const subjectLabel=subject==="all"?copy.all:subject;
 window.ACTIVE_QUIZ_DATA={questions:chosen,_randomAll:true,_timeAttackLabel:subjectLabel+" · Time Attack"};
 startSession("timed",chosen.map((_,i)=>i),10);
}

function sessionQuizBank(session){
 if(session.subjectId==="random-all")return {questions:Array.isArray(session.randomAllQuestionBank)?session.randomAllQuestionBank:[],_randomAll:true};
 if(String(session.subjectId||"").startsWith("theme-betsu-"))return {questions:Array.isArray(session.themeQuestionBank)?session.themeQuestionBank:[]};
 if(session.subjectId==="smart-review")return {questions:Array.isArray(session.smartQuestionBank)?session.smartQuestionBank:[]};
 if(session.subjectId==="boss-mix"&&Array.isArray(session.bossQuestionBank))return {questions:session.bossQuestionBank};
 if(session.subjectId==="boss-mix")return getBossQuizData();
 if(session.subjectId==="vocabulary")return window.VOCABULARY_QUIZ_DATA||DATA;
 if(session.subjectId==="n3-grammar"&&Array.isArray(session.n3QuestionBank))return {questions:session.n3QuestionBank};
 if(session.subjectId==="kanji"&&Array.isArray(session.kanjiQuestionBank))return {questions:session.kanjiQuestionBank};
 if(session.subjectId==="kanji"&&window.KANJI_QUIZ_DATA)return window.KANJI_QUIZ_DATA;
 return window.GRAMMAR_QUIZ_DATA||DATA;
}
function sessionSnapshot(session){
 if(session.subjectId==="random-all"&&(!Array.isArray(session.randomAllQuestionBank)||!session.randomAllQuestionBank.length))return {score:0,accuracy:0,answered:0,unanswered:0,fifties:0,chapters:[],errors:[],missed:[],subjects:[]};
 if(session.subjectId==="n3-grammar"){
  const questions=sessionQuizBank(session).questions||[],order=session.order||questions.map((_,i)=>i),answers=session.answers||{},chapters=new Map(),errors={},missed=[];let score=0,answered=0;
  order.forEach((questionIndex,position)=>{const q=questions[questionIndex]||{},block=String(q.block||"1"),label=block==="J"?progressCopy().supplement+" J":progressCopy().chapter+" "+block;if(!chapters.has(block))chapters.set(block,{ch:block,label,total:0,answered:0,correct:0});const chapter=chapters.get(block);chapter.total++;if(!Object.prototype.hasOwnProperty.call(answers,String(position)))return;const selected=Number(answers[position]);answered++;chapter.answered++;if(selected===Number(q.answer)){score++;chapter.correct++;return;}const key=String(q.id||q.prompt||"Question N3");errors[key]=(errors[key]||0)+1;missed.push({position:position+1,questionIndex,prompt:q.prompt||"",sentence:q.prompt||"",wrong:q.choices?.[selected]??null,correct:q.choices?.[q.answer]??null,grammar:q.prompt||q.id||"N3",skipped:false,subject:"n3-grammar",why:q.explanation||"",translation:""});});
  return {score,accuracy:answered?Math.round(score/answered*100):0,answered,unanswered:order.length-answered,fifties:0,chapters:Array.from(chapters.values()),errors:Object.entries(errors).map(([id,count])=>({id,count})).sort((a,b)=>b.count-a.count),missed,subjects:[]};
 }
 const previous=state,previousBank=window.ACTIVE_QUIZ_DATA;
 try{state={...session};window.ACTIVE_QUIZ_DATA=sessionQuizBank(session);const result=calculateResults();
  if(session.subjectId==="kanji"&&session.kanjiStudyData){result.missed=(session.kanjiStudyData.errors||[]).map(item=>{const question=window.ACTIVE_QUIZ_DATA.questions[Number(item.questionIndex)||0]||{};return {...item,questionIndex:Number(item.questionIndex)||0,position:Number(item.position)||((Number(item.questionIndex)||0)+1),grammar:item.grammar||question.kanji||question.word||question.term,correct:item.correct||question.word||question.term,sentence:item.sentence||question.example||"",prompt:item.prompt||question.word||question.term,why:item.why||question.reading||""};});const counts={};result.missed.forEach(item=>{const question=window.ACTIVE_QUIZ_DATA.questions[item.questionIndex]||{},key=String(question.term||question.word||question.kanji||"kanji");counts[key]=(counts[key]||0)+1;});result.errors=Object.entries(counts).map(([id,count])=>({id,count})).sort((a,b)=>b.count-a.count);
   const steps=new Map();(session.order||[]).forEach((questionIndex,position)=>{const question=window.ACTIVE_QUIZ_DATA.questions[questionIndex]||{},step=Number(question.step)||1,number=Number(question.number)||0,label=step===1?"ステップ 1":("ステップ 2 · "+(number<=50?"1–50":number<=100?"51–100":number<=150?"101–150":number<=200?"151–200":"201–250"));if(!steps.has(label))steps.set(label,{label,total:0,answered:0,correct:0});const row=steps.get(label);row.total++;if(Object.prototype.hasOwnProperty.call(session.answers||{},String(position))){row.answered++;if(Number(session.answers[position])===0)row.correct++;}});result.chapters=Array.from(steps.values()).map((row,index)=>({...row,ch:index+1}));}
  return result;
 }finally{state=previous;window.ACTIVE_QUIZ_DATA=previousBank;}
}
function collectMistakeNotebook(completedOnly=false){
 const grouped=new Map();
 allSessions().filter(session=>!completedOnly||(session.completed&&session.experienceMode!=="classic")).forEach(session=>{
  const bank=sessionQuizBank(session),result=sessionSnapshot(session);
  (result.missed||[]).forEach(missed=>{
   const question=bank.questions[missed.questionIndex]||{};
   const isThemeKanji=session.subjectId==="theme-betsu-kanji"||question._sourceSubject==="theme-betsu-kanji";
   const isThemeVocab=session.subjectId==="theme-betsu-vocab"||question._sourceSubject==="theme-betsu-vocab";
   const isKanji=isThemeKanji||session.subjectId==="kanji"||question._sourceSubject==="kanji"||question.kind==="kanji"||question.category==="kanji";
   const isVocab=!isKanji&&(isThemeVocab||session.subjectId==="vocabulary"||isVocabularyQuestion(question));
   const type=isKanji?"kanji":(isVocab?"vocabulary":"grammar");
   const concept=type==="grammar"?(question.grammarName||question.grammar||missed.grammar||question.term||question.id||"notion inconnue"):(type==="vocabulary"?(question.term||missed.grammar||question.id||"mot inconnu"):(question.kanji||question.character||question.term||question.prompt||question.id||"kanji inconnu"));
   const sourceLabel=session.subjectId==="n3-grammar"||question._sourceSubject==="n3-grammar"?"N3":((String(session.subjectId||"").startsWith("theme-betsu-")||String(question._sourceSubject||"").startsWith("theme-betsu-"))?"テーマ別":((session.subjectId==="vocabulary"||((session.subjectId==="smart-review"||session.subjectId==="boss-mix")&&type==="vocabulary"))?"語彙":((session.subjectId==="kanji"||((session.subjectId==="smart-review"||session.subjectId==="boss-mix")&&type==="kanji"))?"漢字":"N2")));
   const key=sourceLabel+":"+type+":"+String(concept).normalize("NFKC").trim().toLocaleLowerCase();
   let item=grouped.get(key);
   if(!item){
    const grammar=type==="grammar"?getGrammar(concept):null;
    const grammarExplanation=grammar?(window.N2_QUESTION_EXPLANATIONS?.[state.lang]?.[grammar.id]||window.N2_QUESTION_EXPLANATIONS?.fr?.[grammar.id]||grammar.meaning||missed.why||""):"";
    const detail=type==="grammar"?(question.meaning||question.explanation||grammarExplanation):(type==="vocabulary"?(question.meaning||localizedVocabularyDefinition(question)):(question.meaning||question.hint||""));
    item={key,id:String(concept),type,sourceLabel,title:type==="grammar"?(question.grammarName||grammar?.name||String(concept)):String(concept),detail,form:question.form||grammar?.form||(type==="kanji"?(question.reading||question.kunyomi||question.onyomi||""):""),example:question.example||grammar?.example||"",count:0,sessions:new Set(),lastDate:"",lastWrong:null,lastCorrect:null,lastSentence:"",lastWhy:"",occurrences:[]};
    grouped.set(key,item);
   }
   item.count++;item.sessions.add(session.sessionId||session.createdAt||"session");
   const date=session.createdAt||session.updatedAt||"";
   if(!item.lastDate||new Date(date).getTime()>=new Date(item.lastDate).getTime()){
    item.lastDate=date;item.lastWrong=missed.wrong;item.lastCorrect=missed.correct;item.lastSentence=missed.sentence||missed.prompt||"";item.lastWhy=item.type==="grammar"?item.detail:(missed.why||item.detail);
   }
   item.occurrences.push({sessionId:session.sessionId||"",date,wrong:missed.wrong,correct:missed.correct,sentence:missed.sentence||missed.prompt||"",skipped:!!missed.skipped});
  });
 });
 try{
  const progress=JSON.parse(localStorage.getItem("kanji-study-progress-v1")||"{}"),rows=Array.isArray(window.KANJI_STUDY_DATA)?window.KANJI_STUDY_DATA:[];
  const legacyCounts=new Map(),samples=new Map();
  rows.forEach((question,index)=>{
   const id=String(question.id||question.__studyId||("kanji-row-"+index)),legacy=[question.step,question.number,question.word,question.example].join("|"),saved=progress[id]||progress[legacy]||{},count=Math.max(0,Number(saved.mistakes)||0);
   if(!count)return;
   const concept=String(question.word||question.kanji||id),key="漢字:kanji:"+concept.normalize("NFKC").trim().toLocaleLowerCase();
   legacyCounts.set(key,(legacyCounts.get(key)||0)+count);if(!samples.has(key))samples.set(key,question);
  });
  legacyCounts.forEach((count,key)=>{
   let item=grouped.get(key);const question=samples.get(key)||{};
   if(!item){item={key,id:String(question.word||question.kanji||key),type:"kanji",sourceLabel:"漢字",title:String(question.word||question.kanji||key),detail:question.meaning||"",form:question.reading||"",example:question.example||"",count:0,sessions:new Set(),lastDate:"",lastWrong:"—",lastCorrect:question.word||question.kanji||"",lastSentence:question.example||"",lastWhy:question.reading||"",occurrences:[]};grouped.set(key,item);}
   item.count=Math.max(item.count,count);
  });
 }catch(error){}
 return Array.from(grouped.values()).map(item=>({...item,sessions:item.sessions.size})).sort((a,b)=>b.count-a.count||new Date(b.lastDate||0)-new Date(a.lastDate||0));
}
window.getMistakeNotebookData=options=>collectMistakeNotebook(!!(options&&options.completedOnly));
const MISTAKE_NOTEBOOK_COPY={
 fr:{nav:"Erreurs",reviewLabel:"À revoir",totalLabel:"Erreurs cumulées",eyebrow:"TON CARNET DE RÉVISION",title:"Mes erreurs",intro:"Retrouve les notions, kanji et mots qui t’ont posé problème. Chaque erreur est conservée ici pour préparer les prochaines révisions.",all:"Tout",grammar:"Grammaire",kanji:"Kanji",vocabulary:"語彙 · Vocabulaire",search:"Rechercher une notion, un kanji ou un mot…",errors:"erreurs",topics:"notions à revoir",emptyTitle:"Aucune erreur pour le moment",emptyText:"Tes réponses incorrectes apparaîtront ici automatiquement après tes sessions.",noResults:"Aucun résultat pour ces filtres.",attempts:"erreurs",sessions:"sessions",meaning:"À retenir",form:"Construction",example:"Exemple",last:"Dernière erreur",wrong:"Ta réponse",correct:"Bonne réponse",skipped:"Question passée",unknown:"Explication non disponible.",back:"Retour à l’accueil",date:"Dernier essai",history:"Toutes tes erreurs",historyUnavailable:"Le détail de ces anciennes erreurs n’a pas été conservé."},
 en:{nav:"Mistakes",reviewLabel:"To review",totalLabel:"Total mistakes",eyebrow:"YOUR REVIEW NOTEBOOK",title:"My mistakes",intro:"Review the grammar, kanji and vocabulary that gave you trouble. Every mistake is kept here to guide your next study sessions.",all:"All",grammar:"Grammar",kanji:"Kanji",vocabulary:"Vocabulary",search:"Search a topic, kanji or word…",errors:"mistakes",topics:"items to review",emptyTitle:"No mistakes yet",emptyText:"Incorrect answers will appear here automatically after your sessions.",noResults:"No results for these filters.",attempts:"mistakes",sessions:"sessions",meaning:"Key point",form:"Pattern",example:"Example",last:"Latest mistake",wrong:"Your answer",correct:"Correct answer",skipped:"Skipped question",unknown:"Explanation unavailable.",back:"Back to home",date:"Last attempt",history:"All your mistakes",historyUnavailable:"Details for these older mistakes were not retained."},
 vi:{nav:"Lỗi sai",reviewLabel:"Cần ôn tập",totalLabel:"Tổng số lỗi",eyebrow:"SỔ TAY ÔN TẬP",title:"Lỗi cần xem lại",intro:"Xem lại ngữ pháp, kanji và từ vựng bạn từng trả lời sai. Mọi lỗi đều được lưu để hỗ trợ các buổi ôn tập tiếp theo.",all:"Tất cả",grammar:"Ngữ pháp",kanji:"Kanji",vocabulary:"Từ vựng",search:"Tìm chủ điểm, kanji hoặc từ…",errors:"lỗi",topics:"mục cần ôn",emptyTitle:"Chưa có lỗi nào",emptyText:"Các câu trả lời sai sẽ tự động xuất hiện tại đây sau mỗi buổi học.",noResults:"Không có kết quả phù hợp.",attempts:"lỗi",sessions:"buổi học",meaning:"Điểm cần nhớ",form:"Cấu trúc",example:"Ví dụ",last:"Lỗi gần nhất",wrong:"Câu trả lời của bạn",correct:"Đáp án đúng",skipped:"Đã bỏ qua",unknown:"Chưa có giải thích.",back:"Về trang chủ",date:"Lần gần nhất",history:"Tất cả lỗi đã mắc",historyUnavailable:"Chi tiết các lỗi cũ này không được lưu lại."},
 "zh-CN":{nav:"错题",reviewLabel:"待复习",totalLabel:"错误总数",eyebrow:"你的复习笔记",title:"错题整理",intro:"集中查看曾经答错的语法、汉字和词汇，为之后的针对性复习做好准备。",all:"全部",grammar:"语法",kanji:"汉字",vocabulary:"词汇",search:"搜索语法点、汉字或词语…",errors:"次错误",topics:"个待复习项目",emptyTitle:"目前没有错题",emptyText:"每次练习中的错误答案都会自动保存在这里。",noResults:"没有符合筛选条件的结果。",attempts:"次错误",sessions:"次练习",meaning:"重点",form:"接续形式",example:"例句",last:"最近一次错误",wrong:"你的答案",correct:"正确答案",skipped:"已跳过",unknown:"暂无说明。",back:"返回首页",date:"最近练习",history:"所有错误记录",historyUnavailable:"未保存这些历史错误的详细记录。"},
 "zh-TW":{nav:"錯題",reviewLabel:"待複習",totalLabel:"錯誤總數",eyebrow:"你的複習筆記",title:"錯題整理",intro:"集中查看曾經答錯的文法、漢字與詞彙，為之後的針對性複習做好準備。",all:"全部",grammar:"文法",kanji:"漢字",vocabulary:"詞彙",search:"搜尋文法項目、漢字或詞語…",errors:"次錯誤",topics:"個待複習項目",emptyTitle:"目前沒有錯題",emptyText:"每次練習中的錯誤答案都會自動保存在這裡。",noResults:"沒有符合篩選條件的結果。",attempts:"次錯誤",sessions:"次練習",meaning:"重點",form:"接續形式",example:"例句",last:"最近一次錯誤",wrong:"你的答案",correct:"正確答案",skipped:"已跳過",unknown:"暫無說明。",back:"返回首頁",date:"最近練習",history:"所有錯誤紀錄",historyUnavailable:"未保存這些歷史錯誤的詳細紀錄。"},
 ko:{nav:"오답",reviewLabel:"복습할 항목",totalLabel:"전체 오답",eyebrow:"나의 복습 노트",title:"오답 노트",intro:"틀렸던 문법, 한자, 어휘를 한곳에서 확인하고 다음 복습에 활용하세요.",all:"전체",grammar:"문법",kanji:"한자",vocabulary:"어휘",search:"문법 항목, 한자 또는 단어 검색…",errors:"회 오답",topics:"개 복습 항목",emptyTitle:"아직 오답이 없습니다",emptyText:"학습 중 틀린 답은 자동으로 여기에 저장됩니다.",noResults:"검색 결과가 없습니다.",attempts:"회 오답",sessions:"회 학습",meaning:"핵심 내용",form:"접속 형태",example:"예문",last:"최근 오답",wrong:"내 답",correct:"정답",skipped:"건너뜀",unknown:"설명이 없습니다.",back:"홈으로",date:"최근 학습",history:"모든 오답 기록",historyUnavailable:"이전 오답의 상세 내용은 저장되지 않았습니다."},
 es:{nav:"Errores",reviewLabel:"Por repasar",totalLabel:"Errores totales",eyebrow:"TU CUADERNO DE REPASO",title:"Mis errores",intro:"Revisa la gramática, los kanji y el vocabulario que te han resultado difíciles. Cada error queda guardado para orientar tus próximos repasos.",all:"Todo",grammar:"Gramática",kanji:"Kanji",vocabulary:"Vocabulario",search:"Buscar tema, kanji o palabra…",errors:"errores",topics:"elementos por repasar",emptyTitle:"Todavía no hay errores",emptyText:"Tus respuestas incorrectas aparecerán aquí automáticamente después de cada sesión.",noResults:"No hay resultados para estos filtros.",attempts:"errores",sessions:"sesiones",meaning:"Idea clave",form:"Estructura",example:"Ejemplo",last:"Último error",wrong:"Tu respuesta",correct:"Respuesta correcta",skipped:"Pregunta omitida",unknown:"Explicación no disponible.",back:"Volver al inicio",date:"Último intento",history:"Todos tus errores",historyUnavailable:"No se conservaron los detalles de estos errores anteriores."},
 it:{nav:"Errori",reviewLabel:"Da ripassare",totalLabel:"Errori totali",eyebrow:"IL TUO QUADERNO DI RIPASSO",title:"I miei errori",intro:"Rivedi grammatica, kanji e vocaboli che ti hanno messo in difficoltà. Ogni errore viene conservato per guidare i prossimi ripassi.",all:"Tutto",grammar:"Grammatica",kanji:"Kanji",vocabulary:"Vocabolario",search:"Cerca un argomento, un kanji o una parola…",errors:"errori",topics:"elementi da ripassare",emptyTitle:"Nessun errore per ora",emptyText:"Le risposte errate appariranno qui automaticamente dopo le sessioni.",noResults:"Nessun risultato con questi filtri.",attempts:"errori",sessions:"sessioni",meaning:"Punto chiave",form:"Struttura",example:"Esempio",last:"Ultimo errore",wrong:"La tua risposta",correct:"Risposta corretta",skipped:"Domanda saltata",unknown:"Spiegazione non disponibile.",back:"Torna alla home",date:"Ultimo tentativo",history:"Tutti i tuoi errori",historyUnavailable:"I dettagli di questi errori precedenti non sono stati conservati."},
 ne:{nav:"गल्ती",reviewLabel:"पुनरावलोकन गर्नुपर्ने",totalLabel:"जम्मा गल्ती",eyebrow:"तपाईंको पुनरावलोकन नोटबुक",title:"मेरा गल्तीहरू",intro:"गल्ती भएका व्याकरण, कान्जी र शब्दावली फेरि हेर्नुहोस्। आगामी अभ्यासलाई लक्षित बनाउन सबै गल्ती यहाँ सुरक्षित हुन्छन्।",all:"सबै",grammar:"व्याकरण",kanji:"कान्जी",vocabulary:"शब्दावली",search:"विषय, कान्जी वा शब्द खोज्नुहोस्…",errors:"गल्ती",topics:"पुनरावलोकनका विषय",emptyTitle:"अहिलेसम्म गल्ती छैन",emptyText:"अभ्यासपछि गलत उत्तरहरू यहाँ स्वतः देखिनेछन्।",noResults:"यी फिल्टरमा कुनै नतिजा छैन।",attempts:"गल्ती",sessions:"सत्र",meaning:"मुख्य कुरा",form:"बनोट",example:"उदाहरण",last:"पछिल्लो गल्ती",wrong:"तपाईंको उत्तर",correct:"सही उत्तर",skipped:"छोडिएको प्रश्न",unknown:"व्याख्या उपलब्ध छैन।",back:"गृहपृष्ठमा फर्कनुहोस्",date:"पछिल्लो प्रयास",history:"तपाईंका सबै गल्तीहरू",historyUnavailable:"यी पुराना गल्तीहरूको विस्तृत विवरण सुरक्षित गरिएको थिएन।"},
 my:{nav:"အမှားများ",reviewLabel:"ပြန်လေ့လာရန်",totalLabel:"အမှားစုစုပေါင်း",eyebrow:"ပြန်လည်လေ့လာရန် မှတ်စု",title:"ကျွန်ုပ်၏ အမှားများ",intro:"မှားခဲ့သော သဒ္ဒါ၊ ကန်ဂျီနှင့် ဝေါဟာရများကို ပြန်လည်ကြည့်ရှုပါ။ နောက်တစ်ကြိမ် လေ့လာမှုအတွက် အမှားတိုင်းကို သိမ်းဆည်းထားသည်။",all:"အားလုံး",grammar:"သဒ္ဒါ",kanji:"ကန်ဂျီ",vocabulary:"ဝေါဟာရ",search:"သဒ္ဒါ၊ ကန်ဂျီ သို့မဟုတ် စကားလုံး ရှာရန်…",errors:"ကြိမ် မှား",topics:"ပြန်လေ့လာရန်",emptyTitle:"အမှားမရှိသေးပါ",emptyText:"လေ့ကျင့်မှုအပြီး မှားသောအဖြေများကို ဤနေရာတွင် အလိုအလျောက် သိမ်းဆည်းမည်။",noResults:"ဤစစ်ထုတ်မှုအတွက် ရလဒ်မရှိပါ။",attempts:"ကြိမ် မှား",sessions:"ကြိမ် လေ့လာ",meaning:"အဓိကအချက်",form:"ပုံစံ",example:"ဥပမာ",last:"နောက်ဆုံးအမှား",wrong:"သင့်အဖြေ",correct:"အဖြေမှန်",skipped:"ကျော်သွားသောမေးခွန်း",unknown:"ရှင်းလင်းချက် မရှိပါ။",back:"ပင်မစာမျက်နှာသို့",date:"နောက်ဆုံးကြိုးစားမှု",history:"အမှားမှတ်တမ်းအားလုံး",historyUnavailable:"ဤအမှားဟောင်းများ၏ အသေးစိတ်ကို သိမ်းဆည်းမထားပါ။"},
 be:{nav:"Памылкі",reviewLabel:"Для паўтарэння",totalLabel:"Усяго памылак",eyebrow:"ТВОЙ СЛОЎНІК ПАМЫЛАК",title:"Мае памылкі",intro:"Паўтарай граматыку, кандзі і лексіку, у якіх дапускаў памылкі. Усе памылкі захоўваюцца для наступных заняткаў.",all:"Усё",grammar:"Граматыка",kanji:"Кандзі",vocabulary:"Лексіка",search:"Пошук тэмы, кандзі або слова…",errors:"памылак",topics:"тэм для паўтарэння",emptyTitle:"Памылак пакуль няма",emptyText:"Няправільныя адказы будуць аўтаматычна з'яўляцца тут пасля заняткаў.",noResults:"Па гэтых фільтрах нічога не знойдзена.",attempts:"памылак",sessions:"заняткаў",meaning:"Галоўнае",form:"Канструкцыя",example:"Прыклад",last:"Апошняя памылка",wrong:"Твой адказ",correct:"Правільны адказ",skipped:"Пытанне прапушчана",unknown:"Тлумачэнне недаступнае.",back:"На галоўную",date:"Апошняя спроба",history:"Усе твае памылкі",historyUnavailable:"Падрабязнасці гэтых старых памылак не захаваліся."}
};
let mistakeNotebookFilter="all",mistakeNotebookSearch="",mistakeNotebookItemsCache=null;
function renderMistakeNotebook(refresh=false){
 const copy=MISTAKE_NOTEBOOK_COPY[state.lang]||MISTAKE_NOTEBOOK_COPY.fr;
 if(refresh||!mistakeNotebookItemsCache)mistakeNotebookItemsCache=collectMistakeNotebook(false);
 const items=mistakeNotebookItemsCache,host=$("mistake-notebook-list"),search=$("mistake-notebook-search");
 if(!host)return;
 const setText=(id,value)=>{const node=$(id);if(node)node.textContent=value;};
 setText("mistake-notebook-eyebrow",copy.eyebrow);setText("mistake-notebook-title",copy.title);setText("mistake-notebook-intro",copy.intro);setText("mistakes-back",copy.back);
 document.querySelectorAll("[data-mistake-nav]").forEach(node=>node.textContent=copy.nav);
 const topicHead=document.querySelector("[data-mistake-topic-head]"),errorHead=document.querySelector("[data-mistake-error-head]"),topicLabel=document.querySelector("[data-mistake-topic-label]"),errorLabel=document.querySelector("[data-mistake-error-label]");
 if(topicHead)topicHead.textContent=copy.reviewLabel;if(errorHead)errorHead.textContent=copy.totalLabel;if(topicLabel)topicLabel.textContent=copy.topics;if(errorLabel)errorLabel.textContent=copy.errors;
 const themeLabel="テーマ別",filterLabels={all:copy.all,grammar:copy.grammar,kanji:copy.kanji,vocabulary:copy.vocabulary,"theme-betsu":themeLabel};
 document.querySelectorAll("[data-mistake-filter]").forEach(button=>{const filter=button.dataset.mistakeFilter;button.textContent=filterLabels[filter]||filter;button.classList.toggle("active",filter===mistakeNotebookFilter);button.setAttribute("aria-pressed",String(filter===mistakeNotebookFilter));});
 if(search){search.placeholder=copy.search;search.setAttribute("aria-label",copy.search);}
 const totalErrors=items.reduce((sum,item)=>sum+item.count,0),topicCount=$("mistake-notebook-topic-count"),errorCount=$("mistake-notebook-error-count");
 if(topicCount)topicCount.textContent=items.length;if(errorCount)errorCount.textContent=totalErrors;
 const query=mistakeNotebookSearch.trim().toLocaleLowerCase();
 const filtered=items.filter(item=>(mistakeNotebookFilter==="all"||(mistakeNotebookFilter==="theme-betsu"?String(item.sourceLabel||"").startsWith("テーマ別"):item.type===mistakeNotebookFilter&&item.sourceLabel!=="テーマ別"))&&(!query||[item.title,item.detail,item.form,item.lastSentence,item.lastWrong,item.lastCorrect].join(" ").toLocaleLowerCase().includes(query)));
 if(!filtered.length){host.innerHTML=items.length?'<div class="mistake-notebook-empty"><strong>'+escapeHtml(copy.noResults)+'</strong></div>':'<div class="mistake-notebook-empty"><span class="mistake-empty-mark">✓</span><strong>'+escapeHtml(copy.emptyTitle)+'</strong><p>'+escapeHtml(copy.emptyText)+'</p></div>';return;}
 host.innerHTML=filtered.map((item,index)=>{
  const typeLabel=filterLabels[item.type]||item.type,category=String(item.sourceLabel||"N2"),detail=item.detail||copy.unknown;
  const form=item.form?'<div class="mistake-notebook-form"><small>'+escapeHtml(copy.form)+'</small><code>'+escapeHtml(item.form)+'</code></div>':"";
  const example=item.example?'<div class="mistake-notebook-example"><small>'+escapeHtml(copy.example)+'</small><p>'+escapeHtml(item.example)+'</p></div>':"";
  const occurrences=Array.isArray(item.occurrences)?item.occurrences:[];
  const history=occurrences.length?'<ol class="mistake-notebook-history">'+occurrences.map((occurrence,occurrenceIndex)=>{
   const date=occurrence.date?new Date(occurrence.date).toLocaleString(state.lang==="zh-CN"||state.lang==="zh-TW"?"zh-CN":state.lang):"";
   const sentence=occurrence.sentence||item.lastSentence||item.title,wrong=occurrence.wrong==null?copy.skipped:occurrence.wrong;
   return '<li class="mistake-notebook-error"><div class="mistake-notebook-error-heading"><strong>#'+(occurrenceIndex+1)+'</strong><time>'+escapeHtml(date)+'</time></div><p class="mistake-notebook-error-question">'+escapeHtml(sentence)+'</p><div class="mistake-notebook-answers"><p><small>'+escapeHtml(copy.wrong)+'</small><strong>'+escapeHtml(wrong)+'</strong></p><p><small>'+escapeHtml(copy.correct)+'</small><strong>'+escapeHtml(occurrence.correct||"—")+'</strong></p></div></li>';
  }).join("")+'</ol>':'<p class="mistake-notebook-history-empty">'+escapeHtml(copy.historyUnavailable||copy.unknown)+'</p>';
  return '<details class="mistake-notebook-accordion" style="--card-index:'+Math.min(index,12)+'"><summary class="mistake-notebook-summary"><span class="mistake-notebook-summary-title">'+escapeHtml(item.title)+'</span><span class="mistake-notebook-summary-meta"><span class="mistake-notebook-category">'+escapeHtml(category)+'</span><span class="mistake-notebook-subcategory '+item.type+'">'+escapeHtml(typeLabel)+'</span><span class="mistake-count-tag">'+item.count+'× '+escapeHtml(copy.attempts)+'</span></span><span class="mistake-notebook-chevron" aria-hidden="true">⌄</span></summary><div class="mistake-notebook-expanded"><p class="mistake-notebook-detail">'+escapeHtml(detail)+'</p>'+form+example+'<section class="mistake-notebook-history-section"><h3>'+escapeHtml(copy.history||copy.last)+'</h3>'+history+'</section></div></details>';
 }).join("");
}
const PROGRESS_COPY={
fr:{accuracyTitle:"Évolution du taux de réussite",accuracyLead:"Chaque point représente une session. Observe la tendance générale, pas une seule séance.",sessionsTitle:"Réussite par session",sessionsLead:"Chaque barre montre la part de bonnes réponses et d’erreurs pour une session.",chapter:"Chapitre",correct:"Bonnes réponses",wrong:"Erreurs",session:"Session",noChart:"Pas encore assez de réponses pour afficher une tendance.",recent:"Dernières sessions",noSession:"Aucune session avec des réponses enregistrées.",totalQuestions:"Questions traitées",totalCorrect:"Bonnes réponses",totalWrong:"Erreurs",n2:"文法N2"},
en:{accuracyTitle:"Accuracy over time",accuracyLead:"Each point represents a study session. Focus on the overall trend.",sessionsTitle:"Accuracy by session",sessionsLead:"Each bar shows the share of correct and incorrect answers in one session.",chapter:"Chapter",correct:"Correct answers",wrong:"Mistakes",session:"Session",noChart:"Not enough recorded answers to show a trend yet.",recent:"Recent sessions",noSession:"No sessions with recorded answers yet.",totalQuestions:"Questions answered",totalCorrect:"Correct answers",totalWrong:"Mistakes",n2:"文法N2"},
vi:{accuracyTitle:"Diễn biến tỷ lệ chính xác",accuracyLead:"Mỗi điểm tương ứng với một buổi ôn tập. Hãy theo dõi xu hướng tổng thể.",sessionsTitle:"Độ chính xác theo buổi",sessionsLead:"Mỗi thanh thể hiện tỷ lệ câu đúng và sai trong một buổi học.",chapter:"Bài",correct:"Câu đúng",wrong:"Lỗi",session:"Buổi",noChart:"Chưa đủ câu trả lời để hiển thị xu hướng.",recent:"Các buổi gần đây",noSession:"Chưa có buổi nào lưu câu trả lời.",totalQuestions:"Câu đã trả lời",totalCorrect:"Câu đúng",totalWrong:"Lỗi",n2:"Ngữ pháp N2"},
"zh-CN":{accuracyTitle:"正确率变化趋势",accuracyLead:"每个点代表一次学习。关注整体趋势，而不是单次成绩。",sessionsTitle:"每次学习的成绩",sessionsLead:"按时间顺序显示正确答案和错误。",chapter:"第",correct:"正确答案",wrong:"错误",session:"学习",noChart:"记录的答题数量还不足以显示趋势。",recent:"最近的学习记录",noSession:"暂无已记录答案的学习记录。",totalQuestions:"已答题数",totalCorrect:"正确答案",totalWrong:"错误",n2:"N2语法"},
"zh-TW":{accuracyTitle:"正確率變化趨勢",accuracyLead:"每個點代表一次學習。請觀察整體趨勢。",sessionsTitle:"每次學習的成績",sessionsLead:"依時間順序顯示正確答案與錯誤。",chapter:"第",correct:"正確答案",wrong:"錯誤",session:"學習",noChart:"目前記錄的作答數不足，無法顯示趨勢。",recent:"最近的學習紀錄",noSession:"尚無已記錄答案的學習紀錄。",totalQuestions:"已作答題數",totalCorrect:"正確答案",totalWrong:"錯誤",n2:"文法N2"},
ko:{accuracyTitle:"정답률 변화",accuracyLead:"각 점은 한 번의 학습 세션을 나타냅니다. 전체 추세를 확인하세요.",sessionsTitle:"세션별 결과",sessionsLead:"시간순으로 정답과 오답을 표시합니다.",chapter:"챕터",correct:"정답",wrong:"오답",session:"세션",noChart:"추세를 표시할 만큼 답변이 아직 충분하지 않습니다.",recent:"최근 세션",noSession:"기록된 답변이 있는 세션이 없습니다.",totalQuestions:"답변한 문항",totalCorrect:"정답",totalWrong:"오답",n2:"N2 문법"},
es:{accuracyTitle:"Evolución de la tasa de aciertos",accuracyLead:"Cada punto representa una sesión. Observa la tendencia general.",sessionsTitle:"Resultados por sesión",sessionsLead:"Aciertos y errores en orden cronológico.",chapter:"Capítulo",correct:"Aciertos",wrong:"Errores",session:"Sesión",noChart:"Todavía no hay suficientes respuestas para mostrar una tendencia.",recent:"Sesiones recientes",noSession:"No hay sesiones con respuestas guardadas.",totalQuestions:"Preguntas respondidas",totalCorrect:"Aciertos",totalWrong:"Errores",n2:"文法N2"},
it:{accuracyTitle:"Andamento delle risposte corrette",accuracyLead:"Ogni punto rappresenta una sessione. Osserva l’andamento generale.",sessionsTitle:"Risultati per sessione",sessionsLead:"Risposte corrette ed errori in ordine cronologico.",chapter:"Capitolo",correct:"Risposte corrette",wrong:"Errori",session:"Sessione",noChart:"Non ci sono ancora abbastanza risposte per mostrare una tendenza.",recent:"Sessioni recenti",noSession:"Nessuna sessione con risposte registrate.",totalQuestions:"Domande svolte",totalCorrect:"Risposte corrette",totalWrong:"Errori",n2:"Grammatica N2"},
ne:{accuracyTitle:"सही उत्तरको दरमा परिवर्तन",accuracyLead:"प्रत्येक बिन्दुले एउटा अध्ययन सत्र देखाउँछ। समग्र प्रवृत्ति हेर्नुहोस्।",sessionsTitle:"प्रत्येक सत्रको नतिजा",sessionsLead:"समयअनुसार सही उत्तर र गल्तीहरू।",chapter:"अध्याय",correct:"सही उत्तर",wrong:"गल्ती",session:"सत्र",noChart:"प्रवृत्ति देखाउन पर्याप्त उत्तरहरू छैनन्।",recent:"हालका सत्रहरू",noSession:"उत्तर सुरक्षित गरिएका सत्रहरू छैनन्।",totalQuestions:"उत्तर दिएका प्रश्न",totalCorrect:"सही उत्तर",totalWrong:"गल्ती",n2:"N2 व्याकरण"},
my:{accuracyTitle:"အဖြေမှန်နှုန်း ပြောင်းလဲမှု",accuracyLead:"အမှတ်တစ်ခုစီသည် လေ့လာမှုတစ်ကြိမ်ကို ကိုယ်စားပြုသည်။",sessionsTitle:"လေ့လာမှုတစ်ကြိမ်ချင်း ရလဒ်",sessionsLead:"အချိန်အစဉ်အတိုင်း အဖြေမှန်နှင့် အမှားများ။",chapter:"အခန်း",correct:"အဖြေမှန်",wrong:"အမှား",session:"အကြိမ်",noChart:"လမ်းကြောင်းပြရန် မှတ်တမ်းအဖြေ မလုံလောက်သေးပါ။",recent:"နောက်ဆုံးလေ့လာမှုများ",noSession:"အဖြေမှတ်တမ်းရှိသော လေ့လာမှု မရှိသေးပါ။",totalQuestions:"ဖြေဆိုပြီးမေးခွန်း",totalCorrect:"အဖြေမှန်",totalWrong:"အမှား",n2:"N2 သဒ္ဒါ"},
be:{accuracyTitle:"Змяненне долі правільных адказаў",accuracyLead:"Кожны пункт паказвае адну вучэбную сесію. Глядзі на агульную тэндэнцыю.",sessionsTitle:"Вынікі кожнай сесіі",sessionsLead:"Правільныя адказы і памылкі ў храналагічным парадку.",chapter:"Раздзел",correct:"Правільныя адказы",wrong:"Памылкі",session:"Сесія",noChart:"Пакуль недастаткова адказаў для адлюстравання тэндэнцыі.",recent:"Апошнія сесіі",noSession:"Няма сесій з захаванымі адказамі.",totalQuestions:"Адказана пытанняў",totalCorrect:"Правільныя адказы",totalWrong:"Памылкі",n2:"Граматыка N2"}
};
const PROGRESS_COPY_EXTRA={
 fr:{grammar:"Grammaire",vocabulary:"Vocabulaire",chapterBreakdown:"Répartition par chapitre",stepBreakdown:"Progression par ステップ",week:"Semaine",supplement:"Supplément"},
 en:{grammar:"Grammar",vocabulary:"Vocabulary",chapterBreakdown:"Chapter breakdown",stepBreakdown:"Progress by ステップ",week:"Week",supplement:"Supplement"},
 vi:{grammar:"Ngữ pháp",vocabulary:"Từ vựng",chapterBreakdown:"Phân tích theo bài",stepBreakdown:"Tiến độ theo ステップ",week:"Tuần",supplement:"Bổ sung"},
 "zh-CN":{grammar:"语法",vocabulary:"词汇",chapterBreakdown:"按章节统计",stepBreakdown:"按ステップ查看进度",week:"周",supplement:"补充"},
 "zh-TW":{grammar:"文法",vocabulary:"詞彙",chapterBreakdown:"依章節統計",stepBreakdown:"依ステップ查看進度",week:"週",supplement:"補充"},
 ko:{grammar:"문법",vocabulary:"어휘",chapterBreakdown:"단원별 분석",stepBreakdown:"ステップ별 진행 상황",week:"주차",supplement:"보충"},
 es:{grammar:"Gramática",vocabulary:"Vocabulario",chapterBreakdown:"Desglose por capítulo",stepBreakdown:"Progreso por ステップ",week:"Semana",supplement:"Suplemento"},
 it:{grammar:"Grammatica",vocabulary:"Vocabolario",chapterBreakdown:"Ripartizione per capitolo",stepBreakdown:"Progressi per ステップ",week:"Settimana",supplement:"Supplemento"},
 ne:{grammar:"व्याकरण",vocabulary:"शब्दावली",chapterBreakdown:"अध्यायअनुसार विवरण",stepBreakdown:"ステップअनुसार प्रगति",week:"हप्ता",supplement:"पूरक"},
 my:{grammar:"သဒ္ဒါ",vocabulary:"ဝေါဟာရ",chapterBreakdown:"အခန်းအလိုက် ခွဲခြမ်းစိတ်ဖြာမှု",stepBreakdown:"ステップအလိုက် တိုးတက်မှု",week:"ပတ်",supplement:"ဖြည့်စွက်"},
 be:{grammar:"Граматыка",vocabulary:"Лексіка",chapterBreakdown:"Разбіўка па раздзелах",stepBreakdown:"Прагрэс па ステップ",week:"Тыдзень",supplement:"Дадатак"}
};
Object.keys(PROGRESS_COPY_EXTRA).forEach(lang=>Object.assign(PROGRESS_COPY[lang],PROGRESS_COPY_EXTRA[lang]));
const progressCopy=()=>PROGRESS_COPY[state.lang]||PROGRESS_COPY.en;
function renderProgress(){
 const rows=allSessions().map(session=>({session,result:sessionSnapshot(session)})).filter(row=>row.result.answered>0||row.session.subjectId==="kanji").sort((a,b)=>new Date(a.session.createdAt||0)-new Date(b.session.createdAt||0));
 const total=rows.reduce((n,row)=>n+row.result.answered,0),correct=rows.reduce((n,row)=>n+row.result.score,0);
 const accuracy=total?Math.round(correct/total*100):0,completed=rows.filter(row=>row.session.completed).length,active=rows.length-completed,wrong=total-correct,pc=progressCopy();
 $("progress-overview").innerHTML='<div class="progress-kpis"><article><span>'+pt("kpiAccuracy")+'</span><strong>'+accuracy+'%</strong><small>'+correct+' / '+total+' '+pc.totalQuestions.toLowerCase()+'</small></article><article><span>'+pt("kpiCompleted")+'</span><strong>'+completed+'</strong><small>'+rows.length+' '+pt("progressStartedSuffix")+'</small></article><article><span>'+pc.totalQuestions+'</span><strong>'+total+'</strong><small>'+pc.totalCorrect+' : '+correct+'</small></article><button id="progress-errors-link" class="progress-kpi-error" type="button"><span>'+pc.totalWrong+'</span><strong>'+wrong+'</strong><small>'+(total?Math.round(wrong/total*100):0)+'% · '+({fr:"Voir les erreurs",en:"View mistakes",vi:"Xem lỗi","zh-CN":"查看错误","zh-TW":"查看錯誤",ko:"오류 보기",es:"Ver errores",it:"Vedi errori",ne:"गल्तीहरू हेर्नुहोस्",my:"အမှားများကိုကြည့်ရန်",be:"Паглядзець памылкі"}[state.lang]||"View mistakes")+'</small></button><article><span>'+pt("kpiActive")+'</span><strong>'+active+'</strong><small>'+pt("kpiActiveSub")+'</small></article><article><span>'+pt("kpiXp")+'</span><strong>'+Number(player.xp||0)+'</strong><small>'+pt("kpiXpSub")+'</small></article></div>';
 const errorsLink=$("progress-errors-link");if(errorsLink)errorsLink.addEventListener("click",()=>screen("mistakes")); 
 const chartRows=rows.filter(row=>row.result.answered>0),accuracyTrendRows=chartRows.filter(row=>window.ProgressChartUtils?.shouldIncludeAccuracyTrendSession(row.result)!==false),chartHost=$("progress-accuracy-chart"),sessionHost=$("progress-session-chart"),recentHost=$("progress-recent-sessions");
 const chartDate=value=>{const date=new Date(value||0);return Number.isNaN(date.getTime())?"—":date.toLocaleDateString(state.lang==="zh-CN"||state.lang==="zh-TW"?"zh-CN":state.lang,{day:"2-digit",month:"short"});};
 const setChartText=(id,value)=>{const node=$(id);if(node)node.textContent=value;};
 setChartText("progress-heading",pt("dashboardProgress"));setChartText("progress-eyebrow",pt("progressEyebrow"));setChartText("progress-intro",pt("progressIntro"));setChartText("progress-subjects-heading",pt("progressSubjects"));setChartText("progress-modes-heading",pt("progressModes"));setChartText("progress-accuracy-title",pc.accuracyTitle);setChartText("progress-accuracy-lead",pc.accuracyLead);setChartText("progress-session-title",pc.sessionsTitle);setChartText("progress-session-lead",pc.sessionsLead);
 if(chartHost){
  if(accuracyTrendRows.length<2)chartHost.innerHTML='<p class="progress-chart-empty">'+escapeHtml(pc.noChart)+'</p>';
  else{
   const W=680,H=230,L=42,R=18,T=16,B=35,innerW=W-L-R,innerH=H-T-B;
   const points=accuracyTrendRows.map((row,i)=>({x:L+(accuracyTrendRows.length===1?innerW/2:i*innerW/(accuracyTrendRows.length-1)),y:T+(100-(row.result.accuracy||0))*innerH/100,value:row.result.accuracy||0,row}));
   const path=points.map((p,i)=>(i?"L":"M")+p.x.toFixed(1)+" "+p.y.toFixed(1)).join(" ");
   const grid=[0,50,100].map(v=>{const y=T+(100-v)*innerH/100;return '<line x1="'+L+'" y1="'+y+'" x2="'+(W-R)+'" y2="'+y+'" class="progress-chart-gridline"/><text x="'+(L-9)+'" y="'+(y+4)+'" text-anchor="end" class="progress-chart-axis">'+v+'%</text>';}).join("");
   const dots=points.map((p,i)=>'<circle cx="'+p.x+'" cy="'+p.y+'" r="5" class="progress-chart-dot"><title>'+escapeHtml(pc.session+" "+(i+1)+" · "+chartDate(p.row.session.createdAt)+" · "+p.value+"% · "+p.row.result.score+"/"+p.row.result.answered)+'</title></circle>').join("");
   const labels=points.filter((p,i)=>i===0||i===points.length-1||i===Math.floor(points.length/2)).map(p=>'<text x="'+p.x+'" y="'+(H-10)+'" text-anchor="middle" class="progress-chart-axis">'+escapeHtml(chartDate(p.row.session.createdAt))+'</text>').join("");
   chartHost.innerHTML='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+escapeHtml(pc.accuracyTitle)+'"><title>'+escapeHtml(pc.accuracyTitle)+'</title>'+grid+'<path d="'+path+'" class="progress-chart-line"/>'+dots+labels+'</svg>';
  }
 }
 if(sessionHost){
  const recent=chartRows.slice(-10).reverse(),W=680,L=8,labelW=126,barW=365,metaX=610,rowH=39,T=10,H=Math.max(90,T+recent.length*rowH+8);
  if(!recent.length)sessionHost.innerHTML='<p class="progress-chart-empty">'+escapeHtml(pc.noSession)+'</p>';
  else{
   const rowsSvg=recent.map((row,i)=>{const y=T+i*rowH,total=Math.max(1,row.result.answered),good=Math.max(0,row.result.score),bad=Math.max(0,row.result.answered-good),goodW=barW*good/total,badW=barW-goodW,number=chartRows.length-i,rate=row.result.accuracy||0,label=pc.session+" "+number+" · "+chartDate(row.session.createdAt);return '<g><text x="'+L+'" y="'+(y+17)+'" class="progress-chart-axis">'+escapeHtml(label)+'</text><rect x="'+labelW+'" y="'+(y+5)+'" width="'+barW+'" height="15" rx="7" class="progress-chart-track"/><rect x="'+labelW+'" y="'+(y+5)+'" width="'+goodW.toFixed(1)+'" height="15" rx="7" class="progress-bar-correct"><title>'+escapeHtml(good+" "+pc.correct)+'</title></rect><rect x="'+(labelW+goodW)+'" y="'+(y+5)+'" width="'+badW.toFixed(1)+'" height="15" class="progress-bar-wrong"><title>'+escapeHtml(bad+" "+pc.wrong)+'</title></rect><text x="'+metaX+'" y="'+(y+17)+'" class="progress-chart-value">'+rate+'% · '+good+'/'+row.result.answered+'</text></g>';}).join("");
   sessionHost.innerHTML='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+escapeHtml(pc.sessionsTitle)+'"><title>'+escapeHtml(pc.sessionsTitle)+'</title>'+rowsSvg+'</svg><div class="progress-chart-legend"><span><i class="correct"></i>'+escapeHtml(pc.correct)+'</span><span><i class="wrong"></i>'+escapeHtml(pc.wrong)+'</span></div>';
  }
 }
 if(recentHost){
  const recent=chartRows.slice(-12).reverse();
  recentHost.innerHTML=recent.length?'<details class="progress-recent-accordion"><summary><span>'+escapeHtml(pc.recent)+'</span><b>'+recent.length+'</b></summary><div class="progress-recent-list">'+recent.map((row,i)=>{const session=row.session,modeLabel=pt(({classic:"modeClassicTitle",boss:"modeBossTitle",survival:"modeSurvivalTitle",smart:"modeSmartTitle",timed:"modeTimedTitle","vocab-game":"modeVocabTitle"})[session.mode]||"modeClassicTitle"),label=canonicalSubjectName(session.subjectId,session.subjectLabel)||"—",rate=row.result.accuracy||0;return '<article class="progress-recent-row"><div><strong>'+escapeHtml(pc.session+" "+(chartRows.length-i)+" · "+label)+'</strong><small>'+escapeHtml(chartDate(session.createdAt))+' · '+escapeHtml(modeLabel)+'</small></div><b>'+rate+'%</b><span>'+row.result.score+'/'+row.result.answered+'</span></article>';}).join("")+'</div></details>':'<p class="progress-chart-empty">'+escapeHtml(pc.noSession)+'</p>';
 }
 const lang=state.lang||localStorage.getItem(LANGUAGE_PREF_KEY)||"fr";
 const vocabLabels=window.VOCABULARY_UI_LABELS?.[lang];
 const categoryLabel=(session)=>vocabLabels?.categories?.[session.vocabularyCategory||"all"]||(session.vocabularyCategory?.includes("-")?vocabLabels?.custom:null)||session.vocabularyCategory||"All weeks";
 const makeStats=(items)=>items.reduce((acc,row)=>{acc.answers+=row.result.answered;acc.correct+=row.result.score;acc.sessions++;if(row.session.completed)acc.completed++;acc.best=Math.max(acc.best,row.result.accuracy||0);return acc;},{answers:0,correct:0,sessions:0,completed:0,best:0});
 const pct=item=>item.answers?Math.round(item.correct/item.answers*100):0;
 const statsLine=(label,item,extraClass="")=>'<div class="progress-stat-line '+extraClass+'"><span>'+escapeHtml(label)+'</span><strong>'+pct(item)+'%</strong><small>'+item.sessions+' '+pt("progressSessionUnit")+' · '+item.correct+'/'+item.answers+'</small></div>';
 const unstartedLabel=({fr:"Pas encore travaillé",en:"Not studied yet",vi:"Chưa học","zh-CN":"尚未学习","zh-TW":"尚未學習",ko:"아직 학습하지 않음",es:"Aún no estudiado",it:"Non ancora studiato",ne:"अझै अध्ययन गरिएको छैन",my:"မလေ့လာရသေးပါ",be:"Яшчэ не вывучана"})[state.lang]||"Not studied yet";
 const statsAccordion=(label,item,extraClass="")=>'<details class="progress-stat-accordion"><summary class="progress-stat-line '+extraClass+'"><span>'+escapeHtml(label)+'</span><strong>'+pct(item)+'%</strong><small>'+item.sessions+' '+pt("progressSessionUnit")+' · '+item.correct+'/'+item.answers+'</small></summary><div class="progress-stat-accordion-body">'+(item.sessions?'<span>'+item.correct+' / '+item.answers+' '+escapeHtml(pc.totalQuestions.toLowerCase())+'</span>':'<span class="progress-unstarted">'+escapeHtml(unstartedLabel)+'</span>')+'</div></details>';
 const subjectGroups={};
 rows.forEach(row=>{
  const session=row.session,subjectId=session.subjectId||"grammar-n2",isTheme=subjectId.startsWith("theme-betsu-"),isMixed=subjectId==="boss-mix"||subjectId==="smart-review",id=isTheme?"theme-betsu":(isMixed?"mixed-practice":subjectId);
  if(!subjectGroups[id])subjectGroups[id]={id,label:id==="vocabulary"?"語彙":(id==="n3-grammar"?"文法N3":(id==="grammar-n2"||id==="n2-grammar"?"文法N2":(id==="kanji"?"漢字":(id==="theme-betsu"?"テーマ別":(id==="mixed-practice"?(state.lang==="fr"?"Mini-jeux mixtes":state.lang==="en"?"Mixed practice":({vi:"Luyện tập kết hợp","zh-CN":"混合练习","zh-TW":"混合練習",ko:"혼합 학습",es:"Práctica mixta",it:"Esercizi misti",ne:"मिश्रित अभ्यास",my:"ရောနှောလေ့ကျင့်မှု",be:"Змешаная практыка"}[state.lang]||"Mixed practice")):"—"))))),rows:[],children:{}};
  const parent=subjectGroups[id];parent.rows.push(row);
  if(isMixed){
   const questions=sessionQuizBank(session).questions||[],order=session.order||[],answers=session.answers||{},buckets=new Map();
   order.forEach((questionIndex,position)=>{
    if(!Object.prototype.hasOwnProperty.call(answers,String(position)))return;
    const q=questions[questionIndex]||{},source=q._sourceSubject||(isVocabularyQuestion(q)?"vocabulary":"grammar"),category=source==="vocabulary"?"vocabulary":source==="kanji"?"kanji":"grammar";
    if(!buckets.has(category))buckets.set(category,{answered:0,correct:0,chapters:new Map()});
    const bucket=buckets.get(category);bucket.answered++;if(Number(answers[position])===Number(q.answer))bucket.correct++;
    const sub=category==="grammar"?String(q.ch||q.chapter||"1"):(category==="vocabulary"?String(q.week||"all"):String(q.step||"1"));
    if(!bucket.chapters.has(sub))bucket.chapters.set(sub,{answered:0,correct:0});
    const detail=bucket.chapters.get(sub);detail.answered++;if(Number(answers[position])===Number(q.answer))detail.correct++;
   });
   const labels={grammar:"文法N2",vocabulary:"語彙",kanji:"漢字"};
   buckets.forEach((bucket,category)=>{
    if(!parent.children[category])parent.children[category]={label:labels[category],rows:[],chapters:{}};
    const child=parent.children[category],result={answered:bucket.answered,score:bucket.correct,accuracy:Math.round(bucket.correct/bucket.answered*100)};
    child.rows.push({session,result});
    bucket.chapters.forEach((counts,sub)=>{
     const subLabel=category==="grammar"?progressCopy().chapter+" "+sub:(category==="vocabulary"?progressCopy().week+" "+sub:"ステップ "+sub);
     if(!child.chapters[sub])child.chapters[sub]={label:subLabel,rows:[]};
     child.chapters[sub].rows.push({session,result:{answered:counts.answered,score:counts.correct,accuracy:Math.round(counts.correct/counts.answered*100)}});
    });
   });
  }else if(id==="vocabulary"){
   const key=session.vocabularyCategory||"all";
   if(!parent.children[key])parent.children[key]={label:categoryLabel(session),rows:[]};
   parent.children[key].rows.push(row);
  }else if(subjectId==="grammar-n2"||subjectId==="n2-grammar"){
   if(!parent.children.n2)parent.children.n2={label:progressCopy().chapterBreakdown,rows:[],chapters:{}};
   const child=parent.children.n2;child.rows.push(row);
   const questions=sessionQuizBank(session).questions||[],order=session.order||[],answers=session.answers||{},byChapter=new Map();
   order.forEach((questionIndex,position)=>{const q=questions[questionIndex]||{},chapter=String(q.ch||q.chapter||"1");if(!byChapter.has(chapter))byChapter.set(chapter,{answered:0,correct:0});if(Object.prototype.hasOwnProperty.call(answers,String(position))){const item=byChapter.get(chapter);item.answered++;if(Number(answers[position])===Number(q.answer))item.correct++;}});
   byChapter.forEach((counts,chapter)=>{const label=progressCopy().chapter+" "+chapter;if(!child.chapters[chapter])child.chapters[chapter]={label,rows:[]};child.chapters[chapter].rows.push({session,result:{answered:counts.answered,score:counts.correct,accuracy:counts.answered?Math.round(counts.correct/counts.answered*100):0}});});
  }else if(subjectId==="kanji"){
   if(!parent.children.steps)parent.children.steps={label:progressCopy().stepBreakdown,rows:[],chapters:{}};
   const child=parent.children.steps;child.rows.push(row);
   (row.result.chapters||[]).forEach(chapter=>{
    const label=chapter.label||chapter.name||String(chapter.ch||"");
    const key=String(chapter.ch||chapter.label||label);
    if(!child.chapters[key])child.chapters[key]={label,rows:[]};
    child.chapters[key].rows.push({session,result:{answered:Number(chapter.answered)||0,score:Number(chapter.correct)||0,accuracy:chapter.answered?Math.round(Number(chapter.correct||0)/Number(chapter.answered)*100):0}});
   });
  }else if(subjectId==="n3-grammar"){
   if(!parent.children.n3)parent.children.n3={label:progressCopy().chapterBreakdown,rows:[],chapters:{}};
   const child=parent.children.n3;child.rows.push(row);
   const questions=sessionQuizBank(session).questions||[],order=session.order||[],answers=session.answers||{},byBlock=new Map();
   order.forEach((questionIndex,position)=>{const q=questions[questionIndex]||{},block=String(q.block||"1");if(!byBlock.has(block))byBlock.set(block,{answered:0,correct:0});if(Object.prototype.hasOwnProperty.call(answers,String(position))){const item=byBlock.get(block);item.answered++;if(Number(answers[position])===Number(q.answer))item.correct++;}});
   byBlock.forEach((counts,block)=>{const chapterLabel=block==="J"?progressCopy().supplement+" J":progressCopy().chapter+" "+block;if(!child.chapters[block])child.chapters[block]={label:chapterLabel,rows:[]};const result={answered:counts.answered,score:counts.correct,accuracy:counts.answered?Math.round(counts.correct/counts.answered*100):0};child.chapters[block].rows.push({session,result});});
  }else if(isTheme){
   const category=session.themeCategory||subjectId.replace("theme-betsu-",""),chapter=session.themeChapter==null?1:Number(session.themeChapter);
   const categoryNames={vocab:"言葉",grammar:"文法",kanji:"漢字"};
   if(!parent.children[category])parent.children[category]={label:categoryNames[category]||"テーマ別",rows:[],chapters:{}};
   const categoryGroup=parent.children[category];categoryGroup.rows.push(row);
   if(!categoryGroup.chapters[chapter])categoryGroup.chapters[chapter]={label:chapter===0?"全課":"第"+chapter+"課",rows:[]};
   categoryGroup.chapters[chapter].rows.push(row);
  }
 });
 const subjectNames={"grammar-n2":"文法N2","n2-grammar":"文法N2","n3-grammar":"文法N3",vocabulary:"語彙",kanji:"漢字","theme-betsu":"テーマ別","mixed-practice":({fr:"Mini-jeux mixtes",en:"Mixed practice",vi:"Luyện tập kết hợp","zh-CN":"混合练习","zh-TW":"混合練習",ko:"혼합 학습",es:"Práctica mixta",it:"Esercizi misti",ne:"मिश्रित अभ्यास",my:"ရောနှောလေ့ကျင့်မှု",be:"Змешаная практыка"}[state.lang]||"Mixed practice")};
 Object.entries(subjectNames).forEach(([id,label])=>{if(!subjectGroups[id])subjectGroups[id]={id,label,rows:[],children:{}};});
 if(!subjectGroups["theme-betsu"].children.vocab)subjectGroups["theme-betsu"].children.vocab={label:"テーマ別",rows:[]};
 if(!subjectGroups["theme-betsu"].children.grammar)subjectGroups["theme-betsu"].children.grammar={label:"テーマ別",rows:[]};
 if(!subjectGroups["theme-betsu"].children.kanji)subjectGroups["theme-betsu"].children.kanji={label:"テーマ別",rows:[]};
 $("subject-stat-list").innerHTML=Object.values(subjectGroups).map(group=>{
  const summary=makeStats(group.rows),children=Object.values(group.children);
  const childHtml=children.length?'<div class="subject-stat-sublist">'+children.map(child=>child.chapters?'<div class="progress-stat-nested-group">'+statsAccordion(child.label,makeStats(child.rows),"nested")+'<div class="progress-stat-subnested">'+Object.values(child.chapters).map(ch=>statsAccordion(ch.label,makeStats(ch.rows),"nested")).join("")+'</div></div>':statsAccordion(child.label,makeStats(child.rows),"nested")).join("")+'</div>':"";
  let masteryHtml="",summaryRate=summary.answers?pct(summary)+"%":"—";
  if(group.id==="kanji"){
   const rows=window.KANJI_STUDY_DATA||[];let mastered=0,needsReview=0,learning=0,progress={};
   try{progress=JSON.parse(localStorage.getItem("kanji-study-progress-v1")||"{}");}catch(error){}
   rows.forEach((question,index)=>{const id=String(question.id||question.__studyId||("kanji-row-"+index)),legacy=[question.step,question.number,question.word,question.example].join("|"),saved=progress[id]||progress[legacy]||{},stage=saved.stage||"new";if(stage==="mastered")mastered++;else if(Number(saved.mistakes)>0||stage==="again")needsReview++;else if(stage!=="new")learning++;});
   const copy=({fr:{mastered:"Maîtrisés",review:"À revoir",learning:"En cours"},en:{mastered:"Mastered",review:"To review",learning:"In progress"},vi:{mastered:"Đã thuộc",review:"Cần ôn",learning:"Đang học"},"zh-CN":{mastered:"已掌握",review:"待复习",learning:"学习中"},"zh-TW":{mastered:"已熟悉",review:"待複習",learning:"學習中"},ko:{mastered:"숙달",review:"복습 필요",learning:"학습 중"},es:{mastered:"Dominados",review:"Por repasar",learning:"En curso"},it:{mastered:"Memorizzati",review:"Da ripassare",learning:"In corso"},ne:{mastered:"सिकेका",review:"दोहोर्‍याउनुपर्ने",learning:"सिक्दै"},my:{mastered:"ကျွမ်းကျင်",review:"ပြန်လေ့လာရန်",learning:"လေ့လာနေဆဲ"},be:{mastered:"Вывучана",review:"Паўтарыць",learning:"У працэсе"}})[state.lang]||{mastered:"Mastered",review:"To review",learning:"In progress"};
   masteryHtml='<div class="kanji-mastery-stats"><div><strong>'+mastered+'/'+rows.length+'</strong><small>'+copy.mastered+'</small></div><div><strong>'+needsReview+'</strong><small>'+copy.review+'</small></div><div><strong>'+learning+'</strong><small>'+copy.learning+'</small></div></div>';
  }
  const subjectMeta=summary.sessions?summary.sessions+' '+pt("progressSessionUnit")+' · '+summary.completed+' '+pt("progressCompletedUnit"):unstartedLabel;
  return '<details class="subject-stat-card subject-stat-accordion"><summary class="subject-stat-top"><div><h3>'+escapeHtml(group.label)+'</h3><small>'+escapeHtml(subjectMeta)+'</small></div><strong>'+summaryRate+'</strong></summary><div class="subject-stat-card-body"><div class="subject-stat-track"><i style="width:'+pct(summary)+'%"></i></div><div class="subject-stat-foot"><span>'+summary.correct+' / '+summary.answers+' '+pt("progressAnswers")+'</span><span>'+pt("progressBest")+' : '+summary.best+'%</span></div>'+masteryHtml+childHtml+'</div></details>';
 }).join("")||'<p class="muted">'+pt("progressNoData")+'</p>';
 const modeGroups=[{id:"classic",label:pt("modeClassicTitle"),modes:["classic"]},{id:"mini-games",label:({fr:"Mini-jeux",en:"Mini-games",vi:"Trò chơi","zh-CN":"小游戏","zh-TW":"小遊戲",ko:"미니 게임",es:"Minijuegos",it:"Minigiochi",ne:"मिनी खेल",my:"မီနီဂိမ်းများ",be:"Міні-гульні"})[state.lang]||"Mini-games",modes:["boss","survival","smart","timed","vocab-game"]}];
 $("mode-stat-list").innerHTML=modeGroups.map(group=>{
  const groupRows=rows.filter(row=>group.modes.includes(row.session.mode));
  const groupStats=makeStats(groupRows);
  const modes=[...new Set(groupRows.map(row=>row.session.mode))];
  const children=modes.map(mode=>{
   const modeRows=groupRows.filter(row=>row.session.mode===mode),modeStats=makeStats(modeRows);
   const modeLabel=pt(({classic:"modeClassicTitle",boss:"modeBossTitle",survival:"modeSurvivalTitle",smart:"modeSmartTitle",timed:"modeTimedTitle","vocab-game":"modeVocabTitle"})[mode]||"modeBossTitle");
   const subjects=[...new Set(modeRows.map(row=>row.session.subjectId||"grammar-n2"))];
   const subjectBreakdown=subjects.map(subjectId=>{
    const subjectRows=modeRows.filter(row=>(row.session.subjectId||"grammar-n2")===subjectId);
    const subjectLabel=canonicalSubjectName(subjectId,subjectRows[0]?.session.subjectLabel);
    if(subjectId!=="vocabulary")return statsLine(subjectLabel,makeStats(subjectRows),"nested");
    const categories=[...new Set(subjectRows.map(row=>row.session.vocabularyCategory||"all"))];
    return '<div class="progress-stat-nested-group">'+statsLine(subjectLabel,makeStats(subjectRows),"nested")+'<div class="progress-stat-subnested">'+categories.map(category=>{const subset=subjectRows.filter(row=>(row.session.vocabularyCategory||"all")===category);return statsLine(categoryLabel(subset[0].session),makeStats(subset),"nested");}).join("")+'</div></div>';
   }).join("");
   return '<details class="mode-stat-accordion"><summary><span>'+escapeHtml(modeLabel)+'</span><strong>'+pct(modeStats)+'%</strong><small>'+modeStats.sessions+' '+pt("progressSessionUnit")+' · '+modeStats.correct+'/'+modeStats.answers+'</small></summary><div class="mode-stat-children">'+subjectBreakdown+'</div></details>';
  }).join("");
  return '<details class="mode-stat-category"><summary><span>'+escapeHtml(group.label)+'</span><strong>'+pct(groupStats)+'%</strong><small>'+groupStats.sessions+' '+pt("progressSessionUnit")+' · '+groupStats.correct+'/'+groupStats.answers+'</small></summary><div class="mode-stat-category-content">'+(children||'<p class="muted">'+pt("progressNoData")+'</p>')+'</div></details>';
 }).join("");
}
function achievementList(){
 const done=completedSessions(),total=done.reduce((n,s)=>n+Object.keys(s.answers||{}).length,0),correct=done.reduce((n,s)=>n+(s.result?.score||0),0),perfect=done.some(s=>s.result?.score===Object.keys(s.answers||{}).length&&Object.keys(s.answers||{}).length>=10),chapters=new Set(done.filter(s=>s.subjectId!=="kanji").flatMap(s=>(s.result?.chapters||[]).filter(c=>c.answered>0).map(c=>c.ch))),modes=new Set(done.map(s=>s.mode));
 const daySet=new Set(done.map(s=>{const d=new Date(s.createdAt||s.updatedAt||Date.now());return localDateKey(d);}));
 const streak=(()=>{let n=0,d=new Date();while(daySet.has(localDateKey(d))){n++;d.setDate(d.getDate()-1);}return n;})();
 return [
 {id:"first",name:"Premier pas",desc:"Terminer une première session",ok:done.length>=1,icon:"🌟"},
 {id:"hundred",name:"Centenaire",desc:"Répondre à 100 questions",ok:total>=100,icon:"💯"},
 {id:"perfect",name:"Sans faute",desc:"Réussir une session parfaite (10 questions ou plus)",ok:perfect,icon:"🏅"},
 {id:"boss-perfect",name:"Sans une égratignure",desc:"Vaincre le Boss sans perdre de cœur",ok:done.some(s=>s.mode==="boss"&&s.boss?.won&&s.boss?.hearts===3),icon:"🛡️"},
 {id:"explorer",name:"Explorateur",desc:"Travailler les 8 chapitres",ok:chapters.size===8,icon:"📚"},
 {id:"regular",name:"Régulier",desc:"Terminer 5 sessions",ok:done.length>=5,icon:"🗓️"},
 {id:"veteran",name:"Vétéran",desc:"Répondre à 500 questions",ok:total>=500,icon:"🛡️"},
  {id:"level2",name:"Niveau 2",desc:"Atteindre le niveau 2",ok:playerLevel().level>=2,icon:"⬆️"},
  {id:"level3",name:"Niveau 3",desc:"Atteindre le niveau 3",ok:playerLevel().level>=3,icon:"🌱"},
  {id:"level7",name:"Niveau 7",desc:"Atteindre le niveau 7",ok:playerLevel().level>=7,icon:"⭐"},
 {id:"accurate",name:"Précision",desc:"Cumuler 100 bonnes réponses",ok:correct>=100,icon:"🎯"},
 {id:"arcade",name:"Joueur complet",desc:"Essayer les quatre mini-jeux",ok:["boss","survival","smart","timed"].every(mode=>modes.has(mode)),icon:"👑"},
 {id:"streak3",name:"Série de 3 jours",desc:"Étudier trois jours de suite",ok:streak>=3,icon:"🔥"},
 {id:"streak7",name:"Série de 7 jours",desc:"Étudier sept jours de suite",ok:streak>=7,icon:"🏆"}
 ];
}
function updateMobileNavLabels(){
 const copy=MISTAKE_NOTEBOOK_COPY[state.lang]||MISTAKE_NOTEBOOK_COPY.fr;
 const mistakeLabel=$("mobile-nav-mistakes-label");
 if(mistakeLabel)mistakeLabel.textContent=copy.nav;
}
function renderProfile(){if(typeof window.renderProfileV2==="function")window.renderProfileV2();}
function grantSessionRewards(){
 const s=state;if(!s.completed||!s.sessionId||s.experienceMode==="classic")return;
 const done=player.completed||[];if(done.includes(s.sessionId))return;
 const answered=Object.keys(s.answers||{}).length,correct=s.result?.score||0,mode=s.mode||"classic";
 const modeBonus=mode==="boss"?(s.boss?.won?15:0):({smart:15,timed:correct>=Math.ceil(answered*.7)?15:0,survival:Math.min(20,Math.floor(correct/5)*2),"vocab-game":0}[mode]||0);
 const completionBonus=mode==="boss"?0:(answered>=10?5:0),perfectBonus=mode==="boss"?0:(answered>=10&&correct===answered?10:0);
 // Clear parfait de Survival : les 100 questions dans l'ordre de la session, toutes justes.
 // Ce bonus exceptionnel de +100 XP est garanti en plus des XP habituels.
 const survivalClearBonus=mode==="survival"&&s.order?.length===100&&answered===100&&correct===100?100:0;
 if(mode==="classic")return; // XP is earned through the mini-games only.
 const earned=addExperience(correct*8+modeBonus+completionBonus+perfectBonus);
 if(survivalClearBonus>0)player.xp=(Number(player.xp)||0)+survivalClearBonus;
 player.lastSessionXP=earned+survivalClearBonus;player.lastSessionBonus=survivalClearBonus;player.completed=[...done,s.sessionId];savePlayer();
}
function startTimeAttackClock(){if(modeTimer)clearInterval(modeTimer);if(!state.timeDeadline&&state.timeRemainingMs)state.timeDeadline=Date.now()+state.timeRemainingMs;modeTimer=setInterval(()=>{const remaining=Math.max(0,(state.timeDeadline||Date.now())-Date.now());const el=$("question-count");if(el)el.textContent=mixedModeCopy("timeAttack",state.lang)+" · "+Math.floor(remaining/60000)+":"+String(Math.ceil((remaining%60000)/1000)).padStart(2,"0");if(remaining<=0){clearInterval(modeTimer);modeTimer=null;finish();}},250);}
async function startSelectedMode(mode){
 activeMode=mode||"classic";
 window.ACTIVE_QUIZ_DATA=window.GRAMMAR_QUIZ_DATA;
 if(activeMode==="smart"){if(!smartUnlocked()){renderSmartReviewStatus();return;}const smartBank=createSmartReviewBank();if(!smartBank){alert(appCopy("smartNoErrors"));return;}window.ACTIVE_QUIZ_DATA=smartBank;startSession("smart",shuffle(smartBank.questions.map((_,i)=>i)).slice(0,25));return;}
 if(activeMode==="boss"){
  const mixedPool=window.randomAllQuiz?.collectQuestions?.()||[];
  let selected=window.randomAllQuiz?.selectBalancedQuestions?.(mixedPool,20)||shuffle(mixedPool).slice(0,20);
  if(!Array.isArray(selected)||selected.length<20){alert(appCopy("bossNotEnough"));return;}
  window.ACTIVE_QUIZ_DATA={questions:selected,_bossMixed:true};
  try{
   const bootstrap=window.KOTOBA_CANONICAL_BROWSER_BOOTSTRAP,api=window.KOTOBA_RANDOM_ALL_ADAPTER_API;
   if(bootstrap&&typeof bootstrap.initializeCanonicalBanks==="function"&&api&&typeof api.createRandomAllAdapter==="function"){
    const result=await bootstrap.initializeCanonicalBanks();
    const adapter=api.createRandomAllAdapter(result.index,result.banks);
    selected=selected.map(question=>adapter.toDisplayQuestion(question)||question);
    window.KOTOBA_RANDOM_ALL_ADAPTER=adapter;
   }
  }catch(error){console.warn("[KOToba-01] Boss mixed canonical adapter unavailable; retaining legacy question bank",error);}
  window.ACTIVE_QUIZ_DATA.questions=selected;
  startSession("boss",selected.map((_,i)=>i));
}
 else if(activeMode==="timed"){renderTimeAttackSubjectSelection();screen("timed-select");}
 else startSession(activeMode,shuffle(DATA.questions.map((_,i)=>i)));
}

function screen(name){
  if(name==="home")name=currentHomeScreen();
  if(getExperienceMode()==="personalized"&&!localStorage.getItem(LANGUAGE_PREF_KEY)&&!["onboarding-language","settings"].includes(name))name="onboarding-language";
  if(getExperienceMode()==="personalized"&&localStorage.getItem(LANGUAGE_PREF_KEY)&&!player.setupComplete&&!["profile","settings","onboarding-language","onboarding-intro","onboarding-avatar"].includes(name))name="onboarding-intro";
  document.querySelectorAll(".screen").forEach(el=>el.classList.remove("active"));
  $("screen-"+name).classList.add("active");
  window.scrollTo({top:0,behavior:"smooth"});
  document.body.classList.remove("show-mascot-prank");
  document.body.classList.toggle("personalized-mode",getExperienceMode()==="personalized");
  document.body.classList.toggle("n2-quiz-clean",state.subjectId==="grammar-n2"&&(name==="quiz"||name==="result"));
  if(name==="home"){}
  if(name==="pause"){renderPauseSummary();if(modeTimer){clearInterval(modeTimer);modeTimer=null;}if(state.mode==="timed"&&state.timeDeadline)state.timeRemainingMs=Math.max(0,state.timeDeadline-Date.now());if(state.mode==="boss"&&state.boss?.deadline){if(state.boss.timeRemainingMs==null)state.boss.timeRemainingMs=Math.max(0,state.boss.deadline-Date.now());stopBossClock();}}
  if(name==="quiz"&&state.mode==="timed")startTimeAttackClock();
  if(name==="quiz"&&state.mode==="boss")startBossClock();
  if(name==="dashboard")renderDashboard();
  if(name==="training")renderTraining();
  if(name==="progress")renderProgress();
  if(name==="sessions")renderSaves();
  if(name==="mistakes")renderMistakeNotebook(true);
  if(name==="profile")renderProfile();
  if(name==="never-shown")window.renderNeverShownQuestions?.();
  if(typeof applyOnboardingTranslations==="function")applyOnboardingTranslations();
  updateMobileNavLabels();
  document.querySelectorAll("#mobile-nav button").forEach(button=>button.classList.toggle("active",button.dataset.screen===name));
  const nav=$("mobile-nav");if(nav)nav.classList.toggle("visible",getExperienceMode()==="personalized"&&["dashboard","training","sessions","progress","mistakes","profile","agenda"].includes(name));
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
  if(typeof updateAvatarAccessibilityLabels==="function")updateAvatarAccessibilityLabels();
  window.N3Study?.translate?.();
}
function setAppLanguage(code){
  if(!LANGS.includes(code))return false;
  if(code!==state.lang){player.languageChanges=(Number(player.languageChanges)||0)+1;savePlayer();}
  state.lang=code;
  renderRepeatQuestionCopy();
  try{localStorage.setItem(LANGUAGE_PREF_KEY,code);}catch(error){}
  const selector=$("language-select");if(selector)selector.value=code;
  savesUseJapanese=false;
  translateUi();
  window.collectiveDashboard?.translate?.();
  window.questionLists?.render?.();
  window.randomAllQuiz?.translate?.();
  if(activeMiniGameDialogMode)openMiniGameDialog(activeMiniGameDialogMode);
  updateMobileNavLabels();
  if(typeof window.applyOnboardingTranslations==="function")window.applyOnboardingTranslations();
  renderSaves();
  if($("screen-mistakes")?.classList.contains("active"))renderMistakeNotebook(true);
  if($("screen-progress")?.classList.contains("active"))renderProgress();
  trackAnalytics("language_select",{language:code});
  return true;
}
window.setAppLanguage=setAppLanguage;
window.getAppLanguage=()=>state.lang;

function dateLabel(value){
  const labels=saveText();
  if(!value)return labels.legacyDate;
  const date=new Date(value);
  if(Number.isNaN(date.getTime()))return labels.unknownDate;
  return date.toLocaleString(labels.locale,{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"});
}
function n3RecordAsSession(record){
 if(!record||!record.id||!Array.isArray(record.questions))return null;
 const questions=record.questions.map((question,index)=>({...question,id:String(question.id||"n3-"+index),_sourceSubject:"n3-grammar"}));
 const answers=record.answers&&typeof record.answers==="object"?{...record.answers}:{},completed=!!(record.completed||record.completedAt);
 return {sessionId:String(record.id),subjectId:"n3-grammar",subjectLabel:"文法N3",createdAt:record.startedAt||record.updatedAt||new Date().toISOString(),updatedAt:record.updatedAt||record.completedAt||record.startedAt||new Date().toISOString(),completed,mode:"classic",modeLabel:"文法N3",experienceMode:"n3",n3Blocks:Array.isArray(record.blocks)?record.blocks:[],order:questions.map((_,index)=>index),answers,n3QuestionBank:questions,fifties:0,usedFifty:{}};
}
function syncN3StudyRecord(record){
 const session=n3RecordAsSession(record);if(!session)return;
 const sessions=loadSessions(),index=sessions.findIndex(item=>item.sessionId===session.sessionId);
 if(index>=0)sessions[index]=session;else sessions.unshift(session);
 sessions.sort((a,b)=>new Date(b.createdAt||0)-new Date(a.createdAt||0));
 try{localStorage.setItem(SESSIONS_KEY,JSON.stringify(sessions.filter(item=>item.subjectId!=="kanji")));}catch(error){}
 mistakeNotebookItemsCache=null;renderSaves();
 if($("screen-progress")?.classList.contains("active"))renderProgress();
 if($("screen-mistakes")?.classList.contains("active"))renderMistakeNotebook(true);
}
window.addEventListener("n3-study-session-saved",event=>syncN3StudyRecord(event.detail));
function kanjiRecordAsSession(record){
 if(!record||!record.id)return null;
 const sourceRows=Array.isArray(window.KANJI_STUDY_DATA)?window.KANJI_STUDY_DATA:[];
 const questions=(Array.isArray(record.questions)?record.questions:[]).map((stored,index)=>{
  const id=String(typeof stored==="string"?stored:(stored.id||stored.__studyId||("kanji-"+index)));
  const base=sourceRows.find((item,rowIndex)=>String(item.id||item.__studyId||("kanji-row-"+rowIndex))===id)||{};
  const question={...base,...(typeof stored==="object"?stored:{}),id,__studyId:id,_sourceSubject:"kanji",answer:0};
  const canonical=window.KOTOBA_KANJI_STUDY_ADAPTER?.resolve(base);if(canonical)question._canonicalQuestionId=canonical.id;
  const errors=(record.errors||[]).filter(item=>Number(item.questionIndex)===index);
  question.choices=[question.term||question.word||question.kanji||"漢字",errors[0]?.wrong||pt("reviewMistakes")];
  return question;
 });
 const answers=record.answers&&typeof record.answers==="object"?{...record.answers}:{};
 const answered=Object.keys(answers).length,correct=Object.values(answers).filter(value=>Number(value)===0).length;
 const completed=!!(record.completed||record.completedAt);
 return {sessionId:String(record.id),subjectId:"kanji",subjectLabel:"漢字",createdAt:record.startedAt||record.updatedAt||new Date().toISOString(),updatedAt:record.updatedAt||record.completedAt||record.startedAt||new Date().toISOString(),completed,mode:"classic",modeLabel:"漢字",experienceMode:"kanji",kanjiSessionType:record.type||"selected",order:questions.map((_,index)=>index),answers,kanjiQuestionBank:questions,kanjiStudyData:{errors:Array.isArray(record.errors)?record.errors:[],reviewed:Number(record.reviewed)||answered,total:Number(record.total)||questions.length,legacy:!Array.isArray(record.questions)||record.questions.length===0},result:{score:correct,answered,accuracy:answered?Math.round(correct/answered*100):0,chapters:[],errors:[],missed:[]},fifties:0,usedFifty:{}};
}
function loadSessions(){
 let sessions=[];try{const value=JSON.parse(localStorage.getItem(SESSIONS_KEY)||"[]");sessions=Array.isArray(value)?value:[];}catch(error){}
 try{const history=JSON.parse(localStorage.getItem("shinkanzen-n3-study-v1")||"{}").sessions||[];if(Array.isArray(history))history.forEach(record=>{const converted=n3RecordAsSession(record);if(!converted)return;const index=sessions.findIndex(item=>item.sessionId===converted.sessionId);if(index>=0){if(new Date(converted.updatedAt)>new Date(sessions[index].updatedAt||0))sessions[index]=converted;}else sessions.push(converted);});}catch(error){}
  try{const history=JSON.parse(localStorage.getItem("kanji-study-sessions-v1")||"[]");if(Array.isArray(history))history.forEach(record=>{
  const converted=kanjiRecordAsSession(record);if(!converted)return;
  const index=sessions.findIndex(item=>item.sessionId===converted.sessionId);
  if(index>=0){if(new Date(converted.updatedAt)>new Date(sessions[index].updatedAt||0))sessions[index]=converted;}else sessions.push(converted);
 });}catch(error){}
 return sessions.sort((a,b)=>new Date(b.createdAt||0)-new Date(a.createdAt||0));
}
function saveSession(){
  if(!state.sessionId)return;
  mistakeNotebookItemsCache=null;
  state.updatedAt=new Date().toISOString();
  try{
    const sessions=loadSessions();
    const index=sessions.findIndex(item=>item.sessionId===state.sessionId);
    const copy=JSON.parse(JSON.stringify(state));
    if(index>=0)sessions[index]=copy;else sessions.unshift(copy);
    sessions.sort((a,b)=>new Date(b.createdAt||0)-new Date(a.createdAt||0));
    localStorage.setItem(SESSIONS_KEY,JSON.stringify(sessions.filter(item=>item.subjectId!=="kanji")));
    renderSaves();
  }catch(error){console.warn("Could not save the session",error);}
}

function migrateLegacySave(){
  const raw=localStorage.getItem(STORE_KEY);
  if(!raw||loadSessions().length)return;
  try{
    const legacy=JSON.parse(raw);
    if(legacy&&Array.isArray(legacy.order)&&legacy.order.length===100){
      legacy.sessionId="legacy-"+Date.now();legacy.subjectId=legacy.subjectId||"grammar-n2";legacy.subjectLabel=legacy.subjectLabel||"文法N2";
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
  const labels=saveText(),sessions=loadSessions();
  const page={
    fr:{title:"Sessions enregistrées",description:"Toutes tes sessions, avec leur type, leur sous-type et leurs résultats.",list:"Toutes les sessions",stats:"Statistiques par catégorie",completed:"terminées",active:"en cours",accuracy:"Réussite",empty:"Aucune session enregistrée pour le moment."},
    en:{title:"Saved sessions",description:"All sessions, with their type, subtype and results.",list:"All sessions",stats:"Statistics by category",completed:"completed",active:"in progress",accuracy:"Accuracy",empty:"No saved sessions yet."},
    vi:{title:"Phiên đã lưu",description:"Tất cả phiên học cùng loại, nội dung phụ và kết quả.",list:"Tất cả phiên học",stats:"Thống kê theo danh mục",completed:"đã hoàn thành",active:"đang học",accuracy:"Tỷ lệ đúng",empty:"Chưa có phiên học nào được lưu."},
    "zh-CN":{title:"已保存的学习记录",description:"所有学习记录及其类型、子类型和成绩。",list:"全部记录",stats:"分类统计",completed:"已完成",active:"进行中",accuracy:"正确率",empty:"目前没有已保存的记录。"},
    "zh-TW":{title:"已儲存的學習紀錄",description:"所有學習紀錄及其類型、子類型與成績。",list:"全部紀錄",stats:"分類統計",completed:"已完成",active:"進行中",accuracy:"正確率",empty:"目前沒有已儲存的紀錄。"},
    ko:{title:"저장된 학습 기록",description:"모든 학습 기록의 유형, 세부 유형 및 결과입니다.",list:"전체 학습 기록",stats:"유형별 통계",completed:"완료",active:"진행 중",accuracy:"정답률",empty:"저장된 학습 기록이 없습니다."},
    es:{title:"Sesiones guardadas",description:"Todas las sesiones, con su tipo, subtipo y resultados.",list:"Todas las sesiones",stats:"Estadísticas por categoría",completed:"completadas",active:"en curso",accuracy:"Aciertos",empty:"Todavía no hay sesiones guardadas."},
    it:{title:"Sessioni salvate",description:"Tutte le sessioni, con tipo, sottotipo e risultati.",list:"Tutte le sessioni",stats:"Statistiche per categoria",completed:"completate",active:"in corso",accuracy:"Precisione",empty:"Non ci sono ancora sessioni salvate."},
    ne:{title:"सुरक्षित सत्रहरू",description:"सबै सत्रका प्रकार, उपप्रकार र नतिजाहरू।",list:"सबै सत्रहरू",stats:"वर्गअनुसार तथ्याङ्क",completed:"पूरा",active:"जारी",accuracy:"सही उत्तर",empty:"अहिलेसम्म कुनै सत्र सुरक्षित गरिएको छैन।"},
    my:{title:"သိမ်းဆည်းထားသော လေ့ကျင့်မှုများ",description:"လေ့ကျင့်မှုအမျိုးအစား၊ အမျိုးအစားခွဲနှင့် ရလဒ်များ။",list:"လေ့ကျင့်မှုအားလုံး",stats:"အမျိုးအစားအလိုက် စာရင်း",completed:"ပြီးဆုံး",active:"လုပ်ဆောင်ဆဲ",accuracy:"မှန်ကန်မှု",empty:"သိမ်းဆည်းထားသော လေ့ကျင့်မှု မရှိသေးပါ။"},
    be:{title:"Захаваныя сесіі",description:"Усе сесіі з іх тыпам, падтыпам і вынікамі.",list:"Усе сесіі",stats:"Статыстыка па катэгорыях",completed:"завершана",active:"у працэсе",accuracy:"Дакладнасць",empty:"Пакуль няма захаваных сесій."}
  }[state.lang]||{title:"Sessions enregistrées",description:"Toutes tes sessions.",list:"Toutes les sessions",stats:"Statistiques par catégorie",completed:"terminées",active:"en cours",accuracy:"Réussite",empty:"Aucune session enregistrée."};
  const eyebrow=$("save-section-eyebrow"),heading=$("save-section-title"),description=$("save-section-intro");
  if(eyebrow)eyebrow.textContent=labels.eyebrow||"Historique";
  if(heading)heading.textContent=page.title;
  if(description)description.textContent=page.description;
  if(!sessions.length){host.innerHTML='<p class="no-saves">'+escapeHtml(page.empty)+'</p>';return;}
  const modeNames={
    fr:{classic:"Révision classique",boss:"Boss",survival:"Survival",smart:"Smart Review",timed:"Time Attack","vocab-game":"Mini-jeu"},
    en:{classic:"Classic review",boss:"Boss",survival:"Survival",smart:"Smart Review",timed:"Time Attack","vocab-game":"Mini-game"},
    vi:{classic:"Ôn tập",boss:"Boss",survival:"Sinh tồn",smart:"Ôn tập thông minh",timed:"Tăng tốc","vocab-game":"Trò chơi"},
    "zh-CN":{classic:"常规复习",boss:"Boss模式",survival:"生存模式",smart:"智能复习",timed:"限时挑战","vocab-game":"小游戏"},
    "zh-TW":{classic:"一般複習",boss:"Boss模式",survival:"生存模式",smart:"智慧複習",timed:"限時挑戰","vocab-game":"小遊戲"},
    ko:{classic:"일반 복습",boss:"보스",survival:"서바이벌",smart:"스마트 복습",timed:"타임 어택","vocab-game":"미니 게임"},
    es:{classic:"Repaso clásico",boss:"Boss",survival:"Supervivencia",smart:"Repaso inteligente",timed:"Contrarreloj","vocab-game":"Minijuego"},
    it:{classic:"Ripasso classico",boss:"Boss",survival:"Sopravvivenza",smart:"Ripasso intelligente",timed:"A tempo","vocab-game":"Minigioco"},
    ne:{classic:"सामान्य अभ्यास",boss:"बोस",survival:"सर्भाइभल",smart:"स्मार्ट अभ्यास",timed:"समय चुनौती","vocab-game":"मिनी खेल"},
    my:{classic:"ပုံမှန်လေ့ကျင့်မှု",boss:"Boss",survival:"Survival",smart:"Smart Review",timed:"Time Attack","vocab-game":"မီနီဂိမ်း"},
    be:{classic:"Звычайнае паўтарэнне",boss:"Бос",survival:"Выжыванне",smart:"Разумнае паўтарэнне",timed:"На час","vocab-game":"Міні-гульня"}
  };
  const modes=modeNames[state.lang]||modeNames.fr;
  const categoryNames=(window.VOCABULARY_UI_LABELS&&window.VOCABULARY_UI_LABELS[state.lang])||{};
  const fallback=categoryNames.categories||{w1:"Week 1",w2:"Week 2",w3:"Week 3",w12:"Weeks 1 + 2",w23:"Weeks 2 + 3",all:"All weeks"};
  const groups={
    n2:{title:"N2",subs:new Map()},
    n3:{title:"N3",subs:new Map()},
    vocabulary:{title:categoryNames.subject||"Vocabulary",subs:new Map()},
    kanji:{title:"漢字",subs:new Map()},
    theme:{title:"テーマ別",subs:new Map()},
    games:{title:"Mini-jeu",subs:new Map()}
  };
  const add=(groupKey,subKey,session,answered,correct)=>{
    const group=groups[groupKey];if(!group)return;
    const key=String(subKey||"Général");
    if(!group.subs.has(key))group.subs.set(key,{title:key,sessions:new Set(),completed:0,active:0,answers:0,correct:0});
    const item=group.subs.get(key);
    if(!item.sessions.has(session.sessionId)){item.sessions.add(session.sessionId);if(session.completed)item.completed++;else item.active++;}
    item.answers+=answered;item.correct+=correct;
  };
  sessions.forEach(session=>{
    const bank=sessionQuizBank(session),questions=bank.questions||[],order=session.order||[],answers=session.answers||{};
    const isTheme=String(session.subjectId||"").startsWith("theme-betsu-");
    const isN3=session.subjectId==="n3-grammar";
    const isVocabulary=session.subjectId==="vocabulary";
    const isGame=!isTheme&&!isN3&&(session.subjectId==="boss-mix"||session.subjectId==="smart-review"||(!!session.mode&&session.mode!=="classic"));
    const groupKey=isTheme?"theme":(isN3?"n3":(session.subjectId==="kanji"?"kanji":(isGame?"games":(isVocabulary?"vocabulary":"n2"))));
    const perSub=new Map();
    order.forEach((questionIndex,position)=>{
      const q=questions[questionIndex]||{};
      let sub="Général";
      if(groupKey==="n2")sub=q.ch?"第"+q.ch+"課":"N2";
      else if(groupKey==="n3")sub=q.block==="J"?progressCopy().supplement+" J":progressCopy().chapter+" "+String(q.block||"1");
      else if(groupKey==="vocabulary"){
        const week=Number(q.week)||0;
        sub=week?((categoryNames.week||"Week")+" "+week):(categoryNames.categories?.[session.vocabularyCategory||"all"]||(session.vocabularyCategory?.includes("-")?categoryNames.custom:null)||fallback[session.vocabularyCategory||"all"]||categoryNames.subject||"Vocabulary");
      }else if(groupKey==="kanji"){
        const step=Number(q.step)||1,number=Number(q.number)||0;sub=step===1?"ステップ 1":("ステップ 2 · "+(number<=50?"1–50":number<=100?"51–100":number<=150?"101–150":number<=200?"151–200":"201–250"));
      }else if(groupKey==="theme"){
        const cat=({vocab:"言葉",grammar:"文法",kanji:"漢字"})[session.themeCategory||String(session.subjectId).replace("theme-betsu-","")]||"";
        const chapter=Number(session.themeChapter);
        sub=cat+" · "+(chapter===0?"第1～5課":(chapter?"第"+chapter+"課":"全課"));
      }else sub=localizedSessionModeLabel(session);
      if(!perSub.has(sub))perSub.set(sub,{answered:0,correct:0});
      if(Object.prototype.hasOwnProperty.call(answers,position)){
        const selected=Number(answers[position]),entry=perSub.get(sub);entry.answered++;
        if(selected>=0&&selected===Number(q.answer))entry.correct++;
      }
    });
    if(!perSub.size)perSub.set(groupKey==="games"?(localizedSessionModeLabel(session)):(groupKey==="kanji"?"Historique précédent":"Général"),{answered:0,correct:0});
    perSub.forEach((counts,sub)=>add(groupKey,sub,session,counts.answered,counts.correct));
  });
  const summary='<section class="sessions-category-summary"><h2>'+escapeHtml(page.stats)+'</h2><div class="sessions-category-grid">'+Object.values(groups).map(group=>{
    const entries=[...group.subs.values()].sort((a,b)=>a.title.localeCompare(b.title,"ja"));
    if(!entries.length)return '<details class="sessions-category-card"><summary><span class="sessions-category-heading"><h3>'+escapeHtml(group.title)+'</h3><small>0 '+escapeHtml(labels.group?.sessions||"sessions")+'</small></span><strong>—</strong><span class="sessions-category-chevron" aria-hidden="true">⌄</span></summary><div class="sessions-category-content"><p>'+escapeHtml(page.empty)+'</p></div></details>';
    const total=entries.reduce((n,item)=>n+item.answers,0),correct=entries.reduce((n,item)=>n+item.correct,0),pct=total?Math.round(correct/total*100):0;
    const sessionCount=new Set(entries.flatMap(item=>[...item.sessions])).size;
    return '<details class="sessions-category-card"><summary><span class="sessions-category-heading"><h3>'+escapeHtml(group.title)+'</h3><small>'+sessionCount+' '+escapeHtml(labels.group?.sessions||"sessions")+'</small></span><strong>'+pct+'%</strong><span class="sessions-category-chevron" aria-hidden="true">⌄</span></summary><div class="sessions-category-content"><div class="sessions-category-subgroups">'+entries.map(item=>{
      const rate=item.answers?Math.round(item.correct/item.answers*100):0;
      return '<div class="sessions-category-subgroup"><h4>'+escapeHtml(item.title)+'</h4><p>'+item.sessions.size+' session(s) · '+item.completed+' '+escapeHtml(page.completed)+' · '+item.active+' '+escapeHtml(page.active)+'</p><div class="subject-stat-track"><i style="width:'+rate+'%"></i></div><small>'+escapeHtml(page.accuracy)+' : '+rate+'% · '+item.correct+'/'+item.answers+'</small></div>';
    }).join("")+'</div><small class="sessions-category-total">'+escapeHtml(page.accuracy)+' globale : '+pct+'% · '+correct+'/'+total+'</small></div></details>';
  }).join("")+'</div></section>';
  const cards=sessions.map(session=>{
    const snap=sessionSnapshot(session),legacyKanji=session.subjectId==="kanji"&&session.kanjiStudyData?.legacy,answered=legacyKanji?Number(session.kanjiStudyData.reviewed)||0:snap.answered,total=legacyKanji?Number(session.kanjiStudyData.total)||0:((session.order||[]).length||100);
    const completed=!!session.completed,pct=answered&&total?Math.round(answered/total*100):0;
    const status=completed?labels.completed:labels.inProgress;
    const subtype=String(session.subjectId||"").startsWith("theme-betsu-")?(({vocab:"言葉",grammar:"文法",kanji:"漢字"})[session.themeCategory]||"")+" · "+(Number(session.themeChapter)===0?"第1～5課":"第"+(Number(session.themeChapter)||1)+"課"):(session.subjectId==="n3-grammar"?(session.n3Blocks||[]).map(block=>block==="J"?progressCopy().supplement+" J":progressCopy().chapter+" "+block).join(" · "):(session.subjectId==="vocabulary"?(categoryNames.categories?.[session.vocabularyCategory||"all"]||(session.vocabularyCategory?.includes("-")?categoryNames.custom:null)||fallback[session.vocabularyCategory||"all"]||categoryNames.subject||"Vocabulary"):(session.subjectId==="kanji"?(session.kanjiSessionType==="errors"?"間違えた漢字":"選択した範囲"):"")));
    const sessionTitle=String(session.subjectId||"").startsWith("theme-betsu-")?"テーマ別":(session.subjectId==="n3-grammar"?"文法N3":(session.subjectId==="grammar-n2"||session.subjectId==="n2-grammar"?"文法N2":(session.subjectId==="kanji"?"漢字":(session.subjectId==="vocabulary"?progressCopy().vocabulary:(session.subjectId==="boss-mix"||session.subjectId==="smart-review"||session.mode!=="classic"?(state.lang==="fr"?"Mini-jeu":state.lang==="en"?"Mini-game":({vi:"Trò chơi mini","zh-CN":"小游戏","zh-TW":"小遊戲",ko:"미니 게임",es:"Minijuego",it:"Minigioco",ne:"मिनी खेल",my:"မီနီဂိမ်း",be:"Міні-гульня"}[state.lang]||"Mini-game")):"N2")))));
    const mode=session.subjectId==="kanji"?"漢字":(session.mode&&session.mode!=="classic"?localizedSessionModeLabel(session):modes.classic);
    const score=legacyKanji?"—":(snap.score+"/"+snap.answered+" · "+snap.accuracy+"%");
    const buttons='<button data-action="view-details" data-id="'+escapeHtml(session.sessionId)+'">'+escapeHtml(labels.viewDetails||labels.viewResults)+'</button>'+(completed||session.subjectId==="kanji"?"":'<button data-action="resume" data-id="'+escapeHtml(session.sessionId)+'">'+escapeHtml(labels.resume)+'</button>')+'<button class="delete-save" data-action="delete" data-id="'+escapeHtml(session.sessionId)+'">'+escapeHtml(labels.delete)+'</button>';
    return '<details class="saved-session sessions-flat-item"><summary><div class="save-summary-main"><strong>'+escapeHtml(dateLabel(session.createdAt))+'</strong><small>'+escapeHtml(sessionTitle)+(subtype?' · '+escapeHtml(subtype):'')+' · '+escapeHtml(mode)+' · '+escapeHtml(status)+' · '+escapeHtml(answered+'/'+total)+'</small></div><span class="save-summary-score">'+escapeHtml(score)+'</span><span class="save-summary-arrow">＋</span></summary><div class="save-session-body"><div class="save-progress"><div><span>'+escapeHtml(labels.answerCount)+'</span><b>'+answered+'/'+total+'</b></div><i><b style="width:'+pct+'%"></b></i><small>'+escapeHtml(page.accuracy)+' · '+snap.accuracy+'% · 50/50 · '+Number(session.fifties||0)+'</small></div><div class="save-actions">'+buttons+'</div></div></details>';
  }).join("");
  host.innerHTML=summary+'<section class="sessions-flat-list"><h2>'+escapeHtml(page.list)+'</h2>'+cards+'</section>';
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
function ensureCanonicalMainConsumer(){
  if(window.KOTOBA_MAIN_CONSUMER_INIT_PROMISE||window.KOTOBA_MAIN_CONSUMER_ADAPTER)return;
  const bootstrap=window.KOTOBA_CANONICAL_BROWSER_BOOTSTRAP;
  const api=window.KOTOBA_MAIN_CONSUMER_ADAPTER_API;
  const legacyAdapter=window.KOTOBA_CANONICAL_LEGACY_ADAPTER;
  if(!bootstrap||!api||!legacyAdapter)return;
  const pending=bootstrap.initializeCanonicalBanks().then(result=>{
    window.KOTOBA_MAIN_CONSUMER_ADAPTER=api.createMainConsumerAdapter(result.index,result.banks,legacyAdapter);
    console.info("[KOToba-01] Shared N2 consumer connected to canonical IDs",window.KOTOBA_MAIN_CONSUMER_ADAPTER.size);
    return window.KOTOBA_MAIN_CONSUMER_ADAPTER;
  }).catch(error=>{
    console.warn("[KOToba-01] Canonical N2 adapter unavailable; retaining the legacy question view",error);
    window.KOTOBA_MAIN_CONSUMER_INIT_PROMISE=null;
    return null;
  });
  window.KOTOBA_MAIN_CONSUMER_INIT_PROMISE=pending;
}
function canonicalMainQuestionForDisplay(question){
  const adapter=window.KOTOBA_MAIN_CONSUMER_ADAPTER;
  if(!adapter)return question;
  try{
    const view=adapter.toDisplayQuestion(question);
    if(!view)return question;
    return {...question,prompt:view.prompt,choices:view.choices.slice(),answer:view.answer,_canonicalQuestionId:view.canonicalId};
  }catch(error){
    console.error("[KOToba-01] Canonical N2 identity mismatch; refusing canonical projection",error);
    return question;
  }
}
function hasCanonicalMainQuestion(bank){
  return !!(bank&&Array.isArray(bank.questions)&&bank.questions.some(question=>
    Number.isInteger(question&&question.translationIndex)||
    String(question&&question.id||"").startsWith("n2-extra-")
  ));
}
function startSession(mode="classic",customOrder=null,customSize=null){
  stopBossClock();
  const bank=window.ACTIVE_QUIZ_DATA||DATA;
  if(hasCanonicalMainQuestion(bank))ensureCanonicalMainConsumer();
  if(bank===DATA&&(!Array.isArray(bank.questions)||bank.questions.length<100)){alert(t("questionBankError"));return;}
  if(bank!==DATA&&!bank.questions.length){alert(t("questionBankError"));return;}
  const isVocabulary=bank===window.VOCABULARY_QUIZ_DATA;
  const isRandomAll=!!bank._randomAll;
  const isBossMixed=mode==="boss"||!!bank._bossMixed;
  const isSmartReview=mode==="smart";
  const previousVocabularyCategory=state.vocabularyCategory||window.ACTIVE_VOCABULARY_CATEGORY||"all";
  const vocabularyWeeks=({w1:[1],w2:[2],w3:[3],w12:[1,2],w23:[2,3],all:[1,2,3]})[previousVocabularyCategory]||[1,2,3];
  const vocabularyPool=isVocabulary?bank.questions.map((item,index)=>index).filter(index=>vocabularyWeeks.includes(bank.questions[index].week)):[];
  const lang=state.lang;
  const pool=customOrder|| (isVocabulary?vocabularyPool:bank.questions.map((item,index)=>index));
  const sessionSize=isVocabulary?(Number.isInteger(customSize)?customSize:50):(Number.isInteger(customSize)?customSize:(mode==="classic"?25:pool.length));
  const order=prioritizeQuestionIndices(pool,bank.questions,isRandomAll?"random-all":(isVocabulary?"vocabulary":(isBossMixed?"boss-mix":(isSmartReview?"smart-review":"grammar-n2"))),sessionSize);

  if(mode==="timed"){state.timeRemainingMs=300000;state.timeDeadline=Date.now()+state.timeRemainingMs;}

}
function current(){return (window.ACTIVE_QUIZ_DATA||DATA).questions[state.order[state.index]];}
function isVocabularyQuestion(question){return !!question&&(question._sourceSubject==="vocabulary"||question._sourceSubject==="theme-betsu-vocab"||(/^w[1-3]d[1-6]_/.test(question.id||"")&&Number.isInteger(question.week)));}
function matchGrammars(source){
  const normalized=String(source||"").replace(/[～〜]/g,"").replace(/[（）()]/g,"");
  return DATA.grammar.filter(grammar=>{
    
    const variants=grammar.name.replace(/[～〜]/g,"").split(/[・／]/).map(variant=>variant.replace(/[（）()]/g,""));
    return variants.some(variant=>variant.length>=2&&normalized.includes(variant));
  });
}
function renderQuick(question){
  if(isVocabularyQuestion(question)){$("quick-reference-panel").classList.add("hidden");$("side-card").classList.add("hidden");return;}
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
const QUESTION_REPORT_UI={"vi":{"label":"Báo lỗi câu hỏi","prompt":"Hãy mô tả vấn đề bạn gặp phải trong câu hỏi này:","ok":"Đã gửi báo cáo. Cảm ơn bạn!","fail":"Không thể gửi báo cáo. Vui lòng thử lại sau."},"zh-CN":{"label":"报告题目问题","prompt":"请描述这道题存在的问题：","ok":"问题已提交，感谢反馈！","fail":"提交失败，请稍后重试。"},"zh-TW":{"label":"回報題目問題","prompt":"請描述這道題目的問題：","ok":"問題已送出，感謝回報！","fail":"無法送出，請稍後再試。"},"ko":{"label":"문항 오류 신고","prompt":"이 문항의 문제를 설명해 주세요:","ok":"신고가 접수되었습니다. 감사합니다!","fail":"신고를 전송하지 못했습니다. 나중에 다시 시도해 주세요."},"es":{"label":"Informar de un problema","prompt":"Describe el problema de esta pregunta:","ok":"Informe enviado. ¡Gracias!","fail":"No se pudo enviar. Inténtalo más tarde."},"it":{"label":"Segnala un problema","prompt":"Descrivi il problema di questa domanda:","ok":"Segnalazione inviata. Grazie!","fail":"Invio non riuscito. Riprova più tardi."},"ne":{"label":"प्रश्नको समस्या रिपोर्ट गर्नुहोस्","prompt":"यस प्रश्नमा भएको समस्या वर्णन गर्नुहोस्:","ok":"रिपोर्ट पठाइयो। धन्यवाद!","fail":"रिपोर्ट पठाउन सकिएन। पछि फेरि प्रयास गर्नुहोस्।"},"my":{"label":"မေးခွန်းပြဿနာကို တိုင်ကြားရန်","prompt":"ဤမေးခွန်းတွင် တွေ့ရသော ပြဿနာကို ဖော်ပြပါ။","ok":"တိုင်ကြားချက် ပေးပို့ပြီးပါပြီ။ ကျေးဇူးတင်ပါသည်။","fail":"မပို့နိုင်ပါ။ နောက်မှ ထပ်ကြိုးစားပါ။"},"fr":{"label":"Signaler un problème","prompt":"Décris le problème rencontré dans cette question :","ok":"Signalement envoyé. Merci !","fail":"Impossible d’envoyer le signalement. Réessaie plus tard."},"en":{"label":"Report a problem","prompt":"Describe the problem with this question:","ok":"Report sent. Thank you!","fail":"Could not send the report. Please try again later."},"be":{"label":"Паведаміць пра праблему","prompt":"Апішы праблему ў гэтым пытанні:","ok":"Паведамленне адпраўлена. Дзякуй!","fail":"Не ўдалося адправіць. Паспрабуй пазней."}};
function currentQuestionReportPayload(question,reportType,details){
 const index=state.order[state.index],selected=Object.prototype.hasOwnProperty.call(state.answers,state.index)?state.answers[state.index]:null;
 return {report_type:reportType||"problem",subject_id:state.subjectId||"grammar-n2",question_key:(question._sourceSubject||"grammar")+":"+(question.id||question.grammar||question.translationIndex),question_prompt:question.prompt||"",question_choices:question.choices||[],correct_answer:question.choices?.[question.answer]??"",selected_answer:selected===null?"":(selected===-1?"(non répondu)":(question.choices?.[selected]??"")),translation:localizedTranslation(question,question.translationIndex),language:state.lang||"fr",question_number:Number.isInteger(index)?index+1:null,session_id:state.sessionId||"",issue_details:details,browser_info:navigator.userAgent||""};
}
function saveNeverShowQuestion(reason){
 const question=current();if(!question)return Promise.resolve(false);
 if(!player.questionHistory||typeof player.questionHistory!=="object")player.questionHistory={};
 const key=questionReviewKey(question,state.subjectId),legacyKey=legacyQuestionReviewKey(question,state.subjectId);
 const entry=normalizeQuestionReviewEntry(player.questionHistory[key]||player.questionHistory[legacyKey]||{seen:0,correct:0,incorrect:0,wrongStreak:0});
 entry.neverShowAgain=true;entry.neverShowReason=reason;entry.neverShowAt=Date.now();entry.neverShowSubjectId=state.subjectId||"";entry.neverShowQuestion={prompt:String(question.prompt||question.term||question.word||question.kanji||""),choices:Array.isArray(question.choices)?question.choices.map(String):[],correctAnswer:Number.isInteger(question.answer)&&Array.isArray(question.choices)?String(question.choices[question.answer]||""):"",translation:String(localizedTranslation(question,question.translationIndex)||question.translation||question.meaning||""),subject:String(question._randomSubject||""),subcategory:String(question._randomSubcategory||""),chapter:question._randomChapter||question.ch||question.chapter||null};player.questionHistory[key]=entry;savePlayer();
 if(reason==="question_error")return Promise.resolve(window.collectiveSync?.reportQuestion?.(currentQuestionReportPayload(question,"question_error","L’utilisateur indique que cette question comporte une erreur."))).then(Boolean);
 return Promise.resolve(true);
}

window.getNeverShownQuestionEntries=()=>{const history=player.questionHistory&&typeof player.questionHistory==="object"?player.questionHistory:{},excluded=Object.entries(history).filter(([,entry])=>entry&&entry.neverShowAgain===true);if(!excluded.length)return [];const candidates=excluded.some(([,entry])=>!entry.neverShowQuestion)?(window.randomAllQuiz?.collectQuestions?.()||[]):[];return excluded.map(([key,entry])=>{let question=entry.neverShowQuestion||null;if(!question){const subjectId=entry.neverShowSubjectId||"",match=candidates.find(candidate=>questionReviewKey(candidate,subjectId)===key||legacyQuestionReviewKey(candidate,subjectId)===key);if(match)question={prompt:String(match.prompt||match.term||match.word||match.kanji||""),choices:Array.isArray(match.choices)?match.choices.map(String):[],correctAnswer:Number.isInteger(match.answer)&&Array.isArray(match.choices)?String(match.choices[match.answer]||""):"",translation:String(localizedTranslation(match,match.translationIndex)||match.translation||match.meaning||""),subject:String(match._randomSubject||""),subcategory:String(match._randomSubcategory||""),chapter:match._randomChapter||match.ch||match.chapter||null};}return {key,question,reason:entry.neverShowReason||"other",savedAt:Number(entry.neverShowAt)||0,subjectId:entry.neverShowSubjectId||""};}).sort((x,y)=>y.savedAt-x.savedAt);};
window.restoreNeverShownQuestion=key=>{const entry=player.questionHistory&&player.questionHistory[String(key)];if(!entry||entry.neverShowAgain!==true)return false;delete entry.neverShowAgain;delete entry.neverShowReason;delete entry.neverShowAt;delete entry.neverShowQuestion;delete entry.neverShowSubjectId;savePlayer();return true;};
function closeRepeatQuestionReason(){const panel=$("repeat-question-reason");if(panel){panel.classList.add("hidden");panel.setAttribute("aria-hidden","true");}}
function handleNeverShowQuestion(reason){
 const buttons=document.querySelectorAll("[data-repeat-reason]");buttons.forEach(button=>button.disabled=true);
 saveNeverShowQuestion(reason).then(ok=>{if(ok){closeRepeatQuestionReason();$("question-repeat-note")?.classList.add("hidden");window.alert(repeatQuestionCopy("saved"));}else window.alert(repeatQuestionCopy("failed"));}).finally(()=>buttons.forEach(button=>button.disabled=false));
}
function reportCurrentQuestion(){
 const question=current();if(!question)return;
 const copy=QUESTION_REPORT_UI[state.lang]||QUESTION_REPORT_UI.en,details=window.prompt(copy.prompt);
 if(details===null)return;if(!details.trim()){window.alert(copy.prompt);return;}
 const button=$("report-question-btn");if(button)button.disabled=true;
 Promise.resolve(window.collectiveSync?.reportQuestion?.(currentQuestionReportPayload(question,"problem",details.trim()))).then(ok=>window.alert(ok?copy.ok:copy.fail)).catch(()=>window.alert(copy.fail)).finally(()=>{if(button)button.disabled=false;});
}
function renderQuestion(){
  if(!state.order.length)return;
  const bossHud=document.getElementById("boss-hud"),bossPlayerHud=document.getElementById("boss-player-hud");
  const isBossMode=state.mode==="boss";
  if(bossHud)bossHud.classList.toggle("hidden",!isBossMode);
  if(bossPlayerHud)bossPlayerHud.classList.toggle("hidden",!isBossMode);
  if(isBossMode)updateBossHud();
  const question=canonicalMainQuestionForDisplay(current()),answered=Object.prototype.hasOwnProperty.call(state.answers,state.index);
  if(window.questionLists){
    const source=question._sourceSubject||state.subjectId||"grammar-n2";
    const choices=Array.isArray(question.choices)?question.choices:[];
    const answerIndex=Number(question.answer);
    window.questionLists.setCurrent("main",{
      ...question,
      key:source+":"+(question.id||question.grammar||question.translationIndex||question.prompt||state.index),
      subject:source,
      prompt:question.prompt||"",
      choices,
      correctAnswer:Number.isInteger(answerIndex)?(choices[answerIndex]??""):(question.answer||""),
      translation:localizedTranslation(question,question.translationIndex)||"",
      explanation:question.explanation||question.rule||question.why||""
    });
    window.questionLists.updateActionButtons(state.lang);
  }
  const repeatNote=$("question-repeat-note");
  const repeatHistory=getQuestionReviewHistory(question,state.subjectId),isWrongRepeat=!!repeatHistory&&repeatHistory.lastCorrect===false&&!answered;
  if(repeatNote)repeatNote.classList.toggle("hidden",!isWrongRepeat);
  renderRepeatQuestionCopy();
  const survivalNotice=document.getElementById("survival-life-notice");
  const survivalNoticeCopy={fr:"⚠ UNE SEULE VIE · 1 ERREUR = FIN",en:"⚠ ONE LIFE · 1 MISTAKE = GAME OVER",vi:"⚠ CHỈ 1 MẠNG · SAI 1 LẦN = KẾT THÚC", "zh-CN":"⚠ 仅有一次机会 · 答错即结束","zh-TW":"⚠ 只有一次機會 · 答錯即結束",ko:"⚠ 목숨은 단 하나 · 한 번 틀리면 종료",es:"⚠ UNA SOLA VIDA · 1 ERROR = FIN",it:"⚠ UNA SOLA VITA · 1 ERRORE = FINE",ne:"⚠ एउटा मात्र जीवन · एक गल्तीमै समाप्त",my:"⚠ အသက်တစ်ခုပဲ · တစ်ကြိမ်မှားလျှင် ပြီးဆုံး",be:"⚠ ТОЛЬКІ АДНО ЖЫЦЦЁ · ПАМЫЛКА = КАНЕЦ"};
  if(survivalNotice){survivalNotice.textContent=survivalNoticeCopy[state.lang]||survivalNoticeCopy.en;survivalNotice.classList.toggle("hidden",state.mode!=="survival");}
  $("question-count").textContent=state.mode==="timed"?"TIME ATTACK":t("questionCount")+" "+String(state.index+1).padStart(2,"0")+" "+t("questionOf")+ " "+state.order.length;
  if(state.mode==="boss"){$("question-count").textContent=mixedModeCopy("boss",state.lang)+" · "+String(state.index+1).padStart(2,"0")+" / "+state.order.length;const source=current()._sourceSubject;const names={grammar:"文法N2",n3:"文法N3",vocabulary:"語彙",kanji:"漢字","theme-betsu-grammar":"テーマ別","theme-betsu-kanji":"テーマ別","theme-betsu-vocab":"テーマ別"};document.querySelectorAll("#screen-quiz .question-meta [data-i18n=\"subjectName\"],#screen-quiz .quiz-top [data-i18n=\"subjectName\"]").forEach(el=>el.textContent=names[source]||mixedModeCopy("boss",state.lang));}
  const reportButton=$("report-question-btn");if(reportButton){const reportCopy=QUESTION_REPORT_UI[state.lang]||QUESTION_REPORT_UI.en;reportButton.title=reportCopy.label;reportButton.setAttribute("aria-label",reportCopy.label);reportButton.disabled=false;}
  document.querySelectorAll('#screen-quiz [data-i18n="subjectName"]').forEach(el=>el.textContent=state.subjectId==="random-all"?mixedModeCopy("randomMix",state.lang):(state.subjectId==="boss-mix"?mixedModeCopy("bossMix",state.lang):(state.subjectId==="kanji"?mixedModeCopy("kanji",state.lang):(state.subjectId==="vocabulary"?((window.VOCABULARY_UI_LABELS&&window.VOCABULARY_UI_LABELS[state.lang]&&window.VOCABULARY_UI_LABELS[state.lang].subject)||"語彙"):t("subjectName")))));
  const jumpInput=$("jump-input");if(jumpInput)jumpInput.max=String(state.order.length);
  $("progress-fill").style.width=((state.index+1)/state.order.length*100)+"%";
  const promptNode=$("question-prompt");if(promptNode){promptNode.dataset.questionId=String(question.id||"");promptNode.dataset.translationIndex=Number.isInteger(question.translationIndex)?String(question.translationIndex):"";promptNode.dataset.canonicalQuestionId=String(question._canonicalQuestionId||"");const isVocabContext=state.subjectId==="vocabulary"||isVocabularyQuestion(question)||question._sourceSubject==="vocabulary";const protectedTerms=[...(question.choices||[]),question.choices?.[question.answer],question.term,question.word,question.grammar,question.grammarName,question.answerText].filter(Boolean);const dictionaryOptions={disabled:isVocabContext||question._sourceSubject==="kanji"||state.subjectId==="kanji",excludeTerms:protectedTerms};promptNode.innerHTML=window.contextualDictionary&&!dictionaryOptions.disabled?window.contextualDictionary.render(question.prompt,dictionaryOptions):rubyHtml(question.prompt);}
  $("options").innerHTML=question.choices.map((choice,index)=>'<button class="option-btn" data-choice="'+index+'" '+(answered?"disabled":"")+'><span class="letter">'+ "ABCD"[index] +'</span><span>'+rubyHtml(choice)+'</span></button>').join("");
  document.querySelectorAll(".option-btn").forEach(button=>button.addEventListener("click",()=>answer(Number(button.dataset.choice))));
  $("feedback").className="feedback hidden";$("feedback").innerHTML="";
  $("next-btn").classList.toggle("hidden",!answered);
  $("fifty-btn").disabled=!!state.usedFifty[state.index]||answered;
  $("dont-know-btn").disabled=answered;
  $("jump-input").value="";const jumpAllowed=state.mode==="classic"&&state.subjectId!=="vocabulary",jumpControl=document.querySelector(".jump-control");if(jumpControl)jumpControl.classList.toggle("hidden",!jumpAllowed);$("jump-input").disabled=!jumpAllowed;$("jump-btn").disabled=!jumpAllowed;
  if(state.usedFifty[state.index])applyFifty();
  if(answered)showAnswer(state.answers[state.index],true);

  renderQuick(question);renderScoreAccess();saveSession();
  if(state.mode==="boss"&&!answered)startBossClock();
}
const BOSS_UI={
fr:{player:"TES CŒURS",caption:"Protège tes 3 vies pour gagner le combat",name:"♛ PROFESSEUR MALEFIQUE",phase1:"PHASE 1 · Sans limite",phase2:"PHASE 2 · 30 s",hp:"PV",arena:"Arène du combat contre le professeur maléfique",alt:"Professeur de japonais maléfique",tagline:"Affronte le professeur maléfique !",intro:"Alors… voyons si tu maîtrises vraiment le japonais.",hit:"Quoi ?! Tu as réussi à me toucher ?",attack:"Tu vas devoir faire mieux que ça !",defeat:"Impossible… battu par un simple élève…",victory:"Ha ha ! Tu as encore beaucoup à apprendre !",hearts:"cœurs restants"},
en:{player:"YOUR HEARTS",caption:"Protect all 3 lives to win the battle",name:"♛ THE EVIL PROFESSOR",phase1:"PHASE 1 · No time limit",phase2:"PHASE 2 · 30 s",hp:"HP",arena:"Battle arena against the evil professor",alt:"Evil Japanese teacher",tagline:"Defeat the evil professor!",intro:"Well then… let's see what your Japanese is worth.",hit:"What?! You actually hit me?",attack:"You'll have to do better than that!",defeat:"Impossible… defeated by a mere student…",victory:"Ha ha! You still have much to learn!",hearts:"hearts remaining"},
vi:{player:"MẠNG CỦA BẠN",caption:"Bảo vệ cả 3 mạng để chiến thắng",name:"♛ GIÁO VIÊN HẮC ÁM",phase1:"GIAI ĐOẠN 1 · Không giới hạn",phase2:"GIAI ĐOẠN 2 · 30 giây",hp:"HP",arena:"Đấu trường với giáo viên hắc ám",alt:"Giáo viên tiếng Nhật hắc ám",tagline:"Đánh bại giáo viên hắc ám!",intro:"Nào… hãy cho ta thấy năng lực tiếng Nhật của ngươi.",hit:"Cái gì?! Ngươi đánh trúng ta sao?",attack:"Ngươi phải cố gắng hơn thế!",defeat:"Không thể nào… ta lại thua một học sinh…",victory:"Ha ha! Ngươi còn phải học nhiều lắm!",hearts:"mạng còn lại"},
"zh-CN":{player:"你的生命",caption:"保护好 3 颗心，赢得战斗",name:"♛ 邪恶的日语教师",phase1:"第一阶段 · 无时间限制",phase2:"第二阶段 · 30 秒",hp:"生命值",arena:"与邪恶教师的战斗场地",alt:"邪恶的日语教师",tagline:"打败邪恶的教师！",intro:"那么……让我看看你的日语实力。",hit:"什么？！你竟然打中了我？",attack:"这点本事可不够！",defeat:"不可能……我竟然败给了学生……",victory:"哈哈！你还有很多要学的！",hearts:"颗心剩余"},
"zh-TW":{player:"你的生命",caption:"保護好 3 顆心，贏得戰鬥",name:"♛ 邪惡的日語教師",phase1:"第一階段 · 無時間限制",phase2:"第二階段 · 30 秒",hp:"生命值",arena:"與邪惡教師的戰鬥場地",alt:"邪惡的日語教師",tagline:"打敗邪惡的教師！",intro:"那麼……讓我看看你的日語實力。",hit:"什麼？！你竟然打中了我？",attack:"這點本事可不夠！",defeat:"不可能……我竟然敗給了學生……",victory:"哈哈！你還有很多要學的！",hearts:"顆心剩餘"},
ko:{player:"남은 하트",caption:"하트 3개를 지켜 전투에서 승리하세요",name:"♛ 사악한 일본어 선생",phase1:"1단계 · 시간 제한 없음",phase2:"2단계 · 30초",hp:"HP",arena:"사악한 선생과의 전투장",alt:"사악한 일본어 선생",tagline:"사악한 선생을 물리치세요!",intro:"자… 네 일본어 실력을 보여 주겠나?",hit:"뭐라고?! 나를 공격했다고?",attack:"이 정도로는 어림없다!",defeat:"말도 안 돼… 학생에게 지다니…",victory:"하하! 아직 배울 것이 많구나!",hearts:"개 남음"},
es:{player:"TUS CORAZONES",caption:"Protege tus 3 vidas para ganar el combate",name:"♛ PROFESOR MALVADO",phase1:"FASE 1 · Sin límite de tiempo",phase2:"FASE 2 · 30 s",hp:"PV",arena:"Arena de combate contra el profesor malvado",alt:"Profesor de japonés malvado",tagline:"¡Derrota al profesor malvado!",intro:"Veamos… demuéstrame cuánto sabes de japonés.",hit:"¡¿Qué?! ¿Has conseguido golpearme?",attack:"¡Tendrás que esforzarte más!",defeat:"Imposible… ¿derrotado por un alumno…?",victory:"¡Ja, ja! ¡Aún tienes mucho que aprender!",hearts:"corazones restantes"},
it:{player:"I TUOI CUORI",caption:"Proteggi tutte e 3 le vite per vincere",name:"♛ PROFESSORE MALVAGIO",phase1:"FASE 1 · Nessun limite",phase2:"FASE 2 · 30 s",hp:"PV",arena:"Arena di battaglia contro il professore malvagio",alt:"Professore di giapponese malvagio",tagline:"Sconfiggi il professore malvagio!",intro:"Vediamo… mostrami quanto conosci il giapponese.",hit:"Cosa?! Sei riuscito a colpirmi?",attack:"Dovrai fare molto meglio!",defeat:"Impossibile… sconfitto da uno studente…",victory:"Ah ah! Hai ancora molto da imparare!",hearts:"cuori rimasti"},
ne:{player:"तपाईंका मुटु",caption:"लडाइँ जित्न तीनै जीवन जोगाउनुहोस्",name:"♛ दुष्ट जापानी शिक्षक",phase1:"चरण १ · समय सीमा छैन",phase2:"चरण २ · ३० सेकेन्ड",hp:"HP",arena:"दुष्ट शिक्षकसँगको युद्धस्थल",alt:"दुष्ट जापानी शिक्षक",tagline:"दुष्ट शिक्षकलाई हराउनुहोस्!",intro:"ल… आफ्नो जापानी भाषा कति राम्रो छ देखाऊ।",hit:"के?! मलाई प्रहार गर्‍यौ?",attack:"यति मात्रले पुग्दैन!",defeat:"असम्भव… एउटा विद्यार्थीसँग हारें…",victory:"हा हा! तिमीले अझै धेरै सिक्न बाँकी छ!",hearts:"मुटु बाँकी"},
my:{player:"သင့်အသက်",caption:"တိုက်ပွဲအနိုင်ရရန် အသက် ၃ ခုလုံးကို ကာကွယ်ပါ",name:"♛ မကောင်းဆိုးဝါး ဆရာ",phase1:"အဆင့် ၁ · အချိန်ကန့်သတ်မရှိ",phase2:"အဆင့် ၂ · ၃၀ စက္ကန့်",hp:"HP",arena:"မကောင်းဆိုးဝါးဆရာနှင့် တိုက်ပွဲကွင်း",alt:"မကောင်းဆိုးဝါး ဂျပန်စာဆရာ",tagline:"မကောင်းဆိုးဝါးဆရာကို အနိုင်ယူပါ!",intro:"ကဲ… မင်းရဲ့ ဂျပန်စာစွမ်းရည်ကို ပြပါဦး။",hit:"ဘာ?! ငါ့ကို ထိအောင်တိုက်နိုင်တယ်လား?",attack:"ဒီလောက်နဲ့ မလုံလောက်သေးဘူး!",defeat:"မဖြစ်နိုင်ဘူး… ကျောင်းသားတစ်ယောက်ကို ရှုံးတယ်…",victory:"ဟားဟား! မင်းသင်ယူစရာတွေ အများကြီးကျန်သေးတယ်!",hearts:"အသက်ကျန်"},
be:{player:"ВАШЫЯ СЭРЦЫ",caption:"Беражыце ўсе 3 жыцці, каб перамагчы",name:"♛ ЗЛЫ ВЫКЛАДЧЫК",phase1:"ФАЗА 1 · Без абмежавання",phase2:"ФАЗА 2 · 30 с",hp:"АЧКІ",arena:"Арэна бітвы са злым выкладчыкам",alt:"Злы выкладчык японскай мовы",tagline:"Пераможце злога выкладчыка!",intro:"Ну што ж… пакажы, на што здольная твая японская мова.",hit:"Што?! Ты здолеў мяне параніць?",attack:"Гэтага недастаткова!",defeat:"Немагчыма… прайграць звычайнаму вучню…",victory:"Ха-ха! Табе яшчэ шмат чаму трэба навучыцца!",hearts:"сэрцаў засталося"},
ja:{player:"あなたのハート",caption:"3つのライフを守り、勝利をつかもう",name:"♛ 邪悪な日本語教師",phase1:"フェーズ1 · 時間制限なし",phase2:"フェーズ2 · 30秒",hp:"HP",arena:"邪悪な教師とのバトルアリーナ",alt:"邪悪な日本語教師",tagline:"邪悪な教師を倒せ！",intro:"さあ…君の日本語の実力を見せてもらおう。",hit:"何だと？！私に一撃を与えただと？",attack:"まだまだだ！",defeat:"ば、馬鹿な…生徒に負けるとは…",victory:"フハハ！まだまだ修行が足りぬ！",hearts:"個のハートが残っています"}
};
function bossCopy(){return BOSS_UI[state.lang]||BOSS_UI.fr;}
function updateBossStaticText(){
 const x=bossCopy(),put=(id,value)=>{const el=document.getElementById(id);if(el)el.textContent=value;};
 put("boss-player-label",x.player);put("boss-player-caption",x.caption);put("boss-name",x.name);
 const hpTrack=document.querySelector("#boss-hud .boss-hp-track");if(hpTrack)hpTrack.setAttribute("aria-label",x.name+" · "+x.hp);
 const hearts=document.getElementById("boss-hearts");if(hearts)hearts.setAttribute("aria-label",hearts.textContent.replace(/[♥♡]/g,"").trim()+" "+x.hearts);
}
function playBossAnimation(kind){}
function updateBossHud(){
 const hud=document.getElementById("boss-hud"),playerHud=document.getElementById("boss-player-hud");if(!hud)return;const b=state.boss||{hp:70,hearts:3};
 hud.classList.toggle("hidden",state.mode!=="boss");if(playerHud)playerHud.classList.toggle("hidden",state.mode!=="boss");if(state.mode!=="boss")return;
 updateBossStaticText();
 const x=bossCopy(),hp=Math.max(0,Number(b.hp)||0),hearts=Math.max(0,Number(b.hearts)||0),phase=hp<=50?2:1;const track=hud.querySelector(".boss-hp-track"),fill=hud.querySelector(".boss-hp-fill");if(fill)fill.style.width=(hp/70*100)+"%";if(track){track.setAttribute("aria-valuenow",String(hp));track.setAttribute("aria-valuetext",hp+" / 70 "+bossCopy().hp);}
 const hpText=document.getElementById("boss-hp-text");if(hpText)hpText.textContent=hp+" / 70 "+x.hp;const heartText=document.getElementById("boss-hearts");if(heartText){heartText.textContent="♥".repeat(hearts)+"♡".repeat(3-hearts);heartText.setAttribute("aria-label",hearts+" "+x.hearts);}
 const phaseText=document.getElementById("boss-phase");if(phaseText)phaseText.textContent=phase===2?x.phase2:x.phase1;const timer=document.getElementById("boss-timer");if(timer){timer.classList.toggle("hidden",phase!==2||Object.prototype.hasOwnProperty.call(state.answers,state.index));if(b.deadline)timer.textContent="⏱ "+Math.ceil(Math.max(0,b.deadline-Date.now())/1000)+" s";}
 if(!b.introPlayed){b.introPlayed=true;playBossAnimation("intro");}
}
function stopBossClock(){if(bossTimer){clearInterval(bossTimer);bossTimer=null;}}
function bossTimeout(){if(state.mode!=="boss"||Object.prototype.hasOwnProperty.call(state.answers,state.index))return;stopBossClock();answer(-2);}
function startBossClock(){if(state.mode!=="boss"||!state.boss||state.boss.hp>50||Object.prototype.hasOwnProperty.call(state.answers,state.index)||state.paused)return;const b=state.boss;if(b.timerQuestionIndex!==state.index){b.timerQuestionIndex=state.index;b.deadline=Date.now()+30000;b.timeRemainingMs=null;saveSession();}if(!b.deadline)b.deadline=Date.now()+30000;stopBossClock();bossTimer=setInterval(()=>{if(state.mode!=="boss"||state.paused){stopBossClock();return;}const remaining=Math.max(0,state.boss.deadline-Date.now());updateBossHud();if(remaining<=0)bossTimeout();},200);updateBossHud();}
function completedSentence(question){
  if(question&&question._sourceSubject==="kanji")return question.prompt||question.word||"";
  const answer=question.choices[question.answer];
  return question.kind==="blank"?question.prompt.replace(/（[　\s]*）/,answer):question.prompt+answer;
}
function answer(choice){
  if(Object.prototype.hasOwnProperty.call(state.answers,state.index))return;
  const selected=Number(choice);
  if(!Number.isInteger(selected)||selected< -2||selected>3)return;
  if(state.mode==="boss"){
    stopBossClock();const correct=selected>=0&&selected===Number(current().answer),skipped=selected===-1,expired=selected===-2;
    state.boss=state.boss||{hp:70,hearts:3,skipped:[],expired:[]};
    if(correct)state.boss.hp=Math.max(0,state.boss.hp-5);else if(!skipped)state.boss.hearts=Math.max(0,state.boss.hearts-1);
    if(skipped&&!state.boss.skipped.includes(state.index))state.boss.skipped.push(state.index);
    if(expired&&!state.boss.expired.includes(state.index))state.boss.expired.push(state.index);
    state.boss.won=state.boss.hp<=0;state.boss.lost=state.boss.hearts<=0;
    playBossAnimation(state.boss.won?"victory":(state.boss.lost?"defeat":(correct?"hit":(skipped?"":"attack"))));
    const source=current()._sourceSubject||"grammar";state.boss.subjects=state.boss.subjects||{};state.boss.subjects[source]=state.boss.subjects[source]||{correct:0,total:0};state.boss.subjects[source].total++;if(correct)state.boss.subjects[source].correct++;
    updateBossHud();
  }
  const answeredQuestion=current();
  let wrongStreak=0;
  if(selected===-2||(selected>=0&&selected!==Number(answeredQuestion.answer))){
    for(let i=state.index-1;i>=0;i--){
      if(!Object.prototype.hasOwnProperty.call(state.answers,i))break;
      const previousChoice=Number(state.answers[i]);
      if(previousChoice===-1)break;
      const previousQuestion=window.ACTIVE_QUIZ_DATA?.questions?.[state.order[i]];
      if(previousChoice===-2||(previousQuestion&&previousChoice>=0&&previousChoice!==Number(previousQuestion.answer)))wrongStreak++;
      else break;
    }
    wrongStreak++;
  }
  state.answers[state.index]=selected;
  state.answerTimestamps=state.answerTimestamps||{};
  state.answerTimestamps[String(state.index)]=new Date().toISOString();
  if(selected!==-1)recordQuestionAttempt(current(),state.subjectId,selected>=0&&selected===Number(current().answer));
  if(state.mode==="classic"&&selected>=0){addExperience(1);savePlayer();}
  if(window.collectiveSync&&typeof window.collectiveSync.recordAnswer==="function"){
    void window.collectiveSync.recordAnswer(canonicalMainQuestionForDisplay(current()),selected===-2?-1:selected,state);
  }
  saveSession();showAnswer(selected,false);
  window.dispatchEvent(new CustomEvent("kimatsu:avatar-reaction",{detail:{
    avatarId:Number(player.avatarId),expression:selected===-1?"neutral":(wrongStreak>=3?"angry":(selected>=0&&selected===Number(answeredQuestion.answer)?"happy":"sad")),
    wrongStreak,kind:selected===-1?"skipped":(selected===-2?"timeout":(selected===Number(answeredQuestion.answer)?"correct":"incorrect"))
  }}));
}

const WHY_FR={
  sai:"Dans ces phrases, 際（に） situe une consigne ou une démarche au moment précis d’une occasion : utiliser un service, partir ou rentrer. C’est une tournure plutôt formelle.",
  ni_sai:"La phrase annonce une action importante qui accompagne le lancement ou le changement d'une étape. に際して／にあたって introduit le moment où cette nouvelle étape commence.",
  totan:"La seconde action se produit brusquement juste après la première. たとたんに insiste sur cette succession immédiate et inattendue.",
  ka_to_omou:"La phrase décrit deux événements observés qui se succèdent presque sans intervalle. かと思うと présente ce changement rapide.",
  ka_nai:"Le deuxième événement commence avant même que le premier soit entièrement achevé. か～ないかのうちに souligne qu'ils se produisent quasiment au même moment.",
  saichu:"La personne ne peut pas répondre au téléphone parce qu’elle est en pleine réunion ; dans l’autre phrase, l’alarme retentit au milieu des explications. 最中（に） désigne précisément le plein déroulement d’une activité.",
  uchini:"On profite d'un état temporaire — la chaleur, le sommeil ou la floraison — avant qu'il ne change. うちに signifie qu'il faut agir pendant que cette occasion existe encore.",
  bakari_ippou:"La situation évolue continuellement dans la même direction, ici une hausse ou une baisse qui se poursuit. 一方だ met l'accent sur cette tendance qui s'accentue.",
  you_to:"Le sujet est sur le point d'agir ou s'apprête à le faire, mais l'action n'est pas encore achevée. ようとしている exprime cette imminence ou cette tentative.",
  tsutsu_aru:"La situation change progressivement au fil du temps. つつある présente une évolution en cours, et non une action simplement en train de se dérouler à cet instant.",
  tsutsu:"Les deux actions sont menées en parallèle : réfléchir tout en préparant, ou comparer tout en décidant. つつ exprime cette simultanéité dans un registre plutôt écrit.",
  te_hajimete:"La compréhension apparaît seulement après l'expérience mentionnée. てはじめて marque le moment où l'on découvre ou comprend quelque chose pour la première fois grâce à cette expérience.",
  ue_de:"La première étape doit être accomplie avant de prendre la décision ou de lancer l'étape suivante. た上で indique que la décision vient après l'examen ou la vérification.",
  shidai:"La seconde action est prévue dès que l'information ou l'arrivée attendue devient effective. 次第 annonce une action qui suivra immédiatement, souvent dans un contexte professionnel.",
  te_irai:"La phrase indique qu’une situation se poursuit depuis un point de départ passé : l’obtention du diplôme ou le début de la fréquentation du magasin. て以来 marque ce point de départ.",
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
  const source=String(question&&question._sourceSubject||"");
  if(source==="n3"){
    if(state.lang==="fr")return question.explanation||t("translationUnavailable");
    return question.explanations?.[state.lang]||window.N3_GENERATED_EXPLANATIONS_I18N?.[question.explanation]?.[state.lang]||t("translationUnavailable");
  }
  if(source==="kanji"){const explanation=question.explanations?.[state.lang]||question.translations?.[state.lang];return typeof explanation==="string"&&explanation.trim()?explanation:t("translationUnavailable");}
  if(source.startsWith("theme-betsu-"))return question.explanations?.[state.lang]||(state.lang==="fr"?question.meaning:t("translationUnavailable"))||t("translationUnavailable");
  const id=question.grammar;
  if(isVocabularyQuestion(question))return localizedVocabularyDefinition(question);
  const explanations=window.N2_QUESTION_EXPLANATIONS&&window.N2_QUESTION_EXPLANATIONS[state.lang];
  if(String(question?.id||"").startsWith("n2-extra-")){
    return (explanations&&explanations[id])||(state.lang==="fr"?(WHY_FR[id]||question.hint||"Le sens de la phrase correspond à cette construction grammaticale."):t("whyContext")+" "+localizedGloss(id)+".");
  }
  if(state.lang==="fr")return WHY_FR[id]||question.hint||(explanations&&explanations[id])||"Le sens de la phrase correspond à cette construction grammaticale.";
  return (explanations&&explanations[id])||t("whyContext")+" "+localizedGloss(id)+".";
}
function canonicalQuestionTranslation(question,locale,unavailable){
  if(!question||question.schemaVersion!==1)return null;
  const translation=question.translations&&question.translations[locale];
  if(!translation||translation.status!=="verified")return unavailable;
  const value=question.kind==="flashcard"?translation.definition:translation.prompt;
  return typeof value==="string"&&value.trim()?value:unavailable;
}
function localizedTranslation(question,questionIndex){
  const canonical=canonicalQuestionTranslation(question,state.lang,t("translationUnavailable"));
  if(canonical!==null)return canonical;
  const source=String(question&&question._sourceSubject||"");
  if(source==="n3"||source==="n3-grammar"){const prompt=question.promptTranslations?.[state.lang];if(typeof prompt==="string"&&prompt.trim())return prompt;return question.translations?.[state.lang]||question.translation?.[state.lang]||(state.lang==="fr"?question.translation:"")||t("translationUnavailable");}
  if(source==="kanji"){const translated=question.translations?.[state.lang]||question.translation?.[state.lang];return typeof translated==="string"&&translated.trim()?translated:t("translationUnavailable");}
  if(source==="theme-betsu-vocab")return localizedVocabularyDefinition(question);
  if(source.startsWith("theme-betsu-")){
    const translated=question.promptTranslations?.[state.lang]||question.sentenceTranslations?.[state.lang];
    return typeof translated==="string"&&translated.trim()?translated:t("translationUnavailable");
  }
  if(String(question?.id||"").startsWith("n2-extra-")){
    const dedicated=question.translations?.[state.lang];
    if(typeof dedicated==="string"&&dedicated.trim())return dedicated;
    return t("translationUnavailable");
  }
  if(isVocabularyQuestion(question))return localizedVocabularyDefinition(question);
  const index=Number.isInteger(question?.translationIndex)?question.translationIndex:null;
  if(index===null)return t("translationUnavailable");
  const bank=window.N2_QUESTION_TRANSLATIONS||{};
  const translated=bank[state.lang]&&bank[state.lang][index];
  return translated||t("translationUnavailable");
}
const REVIEW_LOCATION_COPY={"fr":{"where":"À réviser dans","chapter":"Chapitre","supplement":"Supplément J","week":"Semaine","day":"Jour","step":"ステップ"},"en":{"where":"Review in","chapter":"Chapter","supplement":"Supplement J","week":"Week","day":"Day","step":"ステップ"},"vi":{"where":"Ôn tập tại","chapter":"Bài","supplement":"Phần bổ sung J","week":"Tuần","day":"Ngày","step":"ステップ"},"zh-CN":{"where":"复习位置","chapter":"第","supplement":"补充 J","week":"第","day":"第","step":"ステップ"},"zh-TW":{"where":"複習位置","chapter":"第","supplement":"補充 J","week":"第","day":"第","step":"ステップ"},"ko":{"where":"복습 위치","chapter":"제","supplement":"보충 J","week":"주차","day":"일차","step":"ステップ"},"es":{"where":"Repasar en","chapter":"Capítulo","supplement":"Suplemento J","week":"Semana","day":"Día","step":"ステップ"},"it":{"where":"Ripassa in","chapter":"Capitolo","supplement":"Supplemento J","week":"Settimana","day":"Giorno","step":"ステップ"},"ne":{"where":"पुनरावृत्ति गर्ने स्थान","chapter":"पाठ","supplement":"पूरक J","week":"हप्ता","day":"दिन","step":"ステップ"},"my":{"where":"ပြန်လည်လေ့လာရန်","chapter":"အခန်း","supplement":"ဖြည့်စွက် J","week":"အပတ်","day":"ရက်","step":"ステップ"},"be":{"where":"Паўтарыць у","chapter":"Раздзел","supplement":"Дадатак J","week":"Тыдзень","day":"Дзень","step":"ステップ"}};
function getQuestionReviewLocation(question){
  const locale=REVIEW_LOCATION_COPY[state.lang]||REVIEW_LOCATION_COPY.en;
  const source=String(question?._sourceSubject||"");
  const parts=[];
  if(source==="kanji"||question?.kind==="kanji"||question?.category==="kanji"){
    parts.push("漢字");
    const step=Number(question?.step);
    if(Number.isFinite(step)&&step>0)parts.push(locale.step+" "+step);
  }else if(source.startsWith("theme-betsu-")){
    parts.push("テーマ別");
    const chapter=Number(question?.chapter||question?.ch);
    if(chapter>0)parts.push(locale.chapter+" "+chapter);
    const subtopic=String(question?.grammarName||question?.group||"").trim();
    if(subtopic)parts.push(subtopic);
  }else if(source==="vocabulary"||isVocabularyQuestion(question)){
    parts.push("語彙");
    const week=Number(question?.week),day=Number(question?.day);
    if(week>0)parts.push(locale.week+" "+week);
    if(day>0)parts.push(locale.day+" "+day);
  }else if(source==="n3"||source==="n3-grammar"){
    parts.push("文法N3");
    const block=String(question?.block||question?.ch||"");
    if(block)parts.push(block==="J"?locale.supplement:locale.chapter+" "+block);
    const subtopic=String(question?.grammarName||question?.grammar||"").trim();
    if(subtopic)parts.push(subtopic);
  }else{
    parts.push("文法N2");
    const grammar=typeof getGrammar==="function"?getGrammar(question?.grammar):null;
    const chapter=Number(grammar?.ch||question?.ch||question?.chapter);
    if(chapter>0)parts.push(locale.chapter+" "+chapter);
    const subtopic=String(grammar?.name||question?.grammarName||"").trim();
    if(subtopic)parts.push(subtopic);
  }
  return parts.join(" · ");
}
function showAnswer(choice,restoring){
  const question=current(),timedOut=choice===-2,didSkip=choice===-1,correct=choice===question.answer;
  if(state.mode==="boss")updateBossHud();
  document.querySelectorAll(".option-btn").forEach((button,index)=>{
    button.disabled=true;
    if(index===question.answer)button.classList.add(didSkip?"revealed-answer":"correct");
    else if(index===choice&&!didSkip)button.classList.add("incorrect");
  });
  const vocabularyQuestion=isVocabularyQuestion(question);
  const grammar=vocabularyQuestion?null:getGrammar(question.grammar);
  const selected=timedOut?appCopy("timedOut"):(didSkip?t("notAnswered"):question.choices[choice]);
  const right=question.choices[question.answer];
  const detailParts=[];
  if(correct||didSkip){
    detailParts.push('<div class="answer-compare answer-compare-single"><div class="answer-chip answer-chip-correct"><small>'+escapeHtml(t("correctAnswer"))+'</small><strong>'+answerRubyHtml(right)+'</strong></div></div>');
  }else{
    detailParts.push('<div class="answer-compare"><div class="answer-chip answer-chip-correct"><small>'+escapeHtml(t("correctAnswer"))+'</small><strong>'+answerRubyHtml(right)+'</strong></div><div class="answer-chip answer-chip-user"><small>'+escapeHtml(t("yourAnswer"))+'</small><strong>'+answerRubyHtml(selected)+'</strong></div></div>');
  }
  if(vocabularyQuestion){detailParts.push('<section class="feedback-explanation"><b>'+escapeHtml(vocabularyDefinitionLabel(state.lang))+'</b><p class="feedback-translation">'+escapeHtml(localizedVocabularyDefinition(question))+'</p><small class="feedback-grammar">'+escapeHtml(question.term||"") +'</small></section>');}else{detailParts.push('<section class="feedback-explanation"><b>'+escapeHtml(t("translation"))+'</b><p class="feedback-translation">'+escapeHtml(localizedTranslation(question))+'</p><b>'+escapeHtml(t("whyTitle"))+'</b><p>'+escapeHtml(questionExplanation(question))+'</p><small class="feedback-grammar">'+escapeHtml(grammar?grammar.name:(question.term||""))+'</small></section>');}
  const reviewLocation=getQuestionReviewLocation(question);
  if(reviewLocation)detailParts.push('<section class="feedback-review-location"><b>'+escapeHtml((REVIEW_LOCATION_COPY[state.lang]||REVIEW_LOCATION_COPY.en).where)+'</b><p>'+escapeHtml(reviewLocation)+'</p></section>');
  $("feedback").className="feedback"+(!correct&&!didSkip?" wrong":"");
  $("feedback").innerHTML=detailParts.join("");
  $("next-btn").classList.remove("hidden");
  $("fifty-btn").disabled=true;$("dont-know-btn").disabled=true;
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
}
function nextQuestion(){
  if(!Object.prototype.hasOwnProperty.call(state.answers,state.index))return;
  if(state.mode==="boss"&&(state.boss?.won||state.boss?.lost||state.index>=state.order.length-1)){finish();return;}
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
  const randomAllReport=state.subjectId==="random-all"&&window.randomAllReport?window.randomAllReport.buildReport({questions:bank.questions,order:order,answers:storedAnswers}):null;
  const selectedAt=position=>{
    if(!Object.prototype.hasOwnProperty.call(storedAnswers,String(position)))return null;
    const raw=storedAnswers[position];
    if(raw===-1||raw==="-1")return -1;
    if(raw===-2||raw==="-2")return -2;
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
    const errorKey=isVocabularyQuestion(question)?"vocab-"+(question.week||1)+"-"+(question.day||1):(question.grammar||question.term||"vocabulary");errors[errorKey]=(errors[errorKey]||0)+1;
    missed.push({
      position:position+1,
      questionIndex:questionIndex,
      prompt:question.prompt||"",
      sentence:completedSentence(question),
      wrong:selected===-1?null:(selected===-2?appCopy("timedOut"):(question.choices&&question.choices[selected]!=null?question.choices[selected]:null)),
      correct:question.choices&&question.choices[question.answer]!=null?question.choices[question.answer]:null,
      grammar:question.grammar||question.term,
      skipped:selected===-1&&!(state.boss?.expired||[]).includes(position),
      subject:question._sourceSubject||"grammar",
      randomSubject:randomAllReport?window.randomAllReport.subjectOf(question):null,
      randomUnit:randomAllReport?window.randomAllReport.unitOf(question,window.randomAllReport.subjectOf(question)):null,
      why:questionExplanation(question),
      translation:localizedTranslation(question,questionIndex)
    });
  });
  const ranked=Object.entries(errors).sort((a,b)=>b[1]-a[1]).map(row=>({id:row[0],count:row[1]}));
  const fifties=Number.isFinite(state.fifties)?state.fifties:Object.keys(state.usedFifty||{}).filter(key=>state.usedFifty[key]).length;
  const subjects=state.mode==="boss"?Object.entries(state.boss?.subjects||{}).map(([id,stats])=>({id,label:({grammar:progressCopy().grammar,n3:"文法N3",vocabulary:progressCopy().vocabulary,kanji:"漢字","theme-betsu-grammar":"テーマ別 · 文法","theme-betsu-kanji":"テーマ別 · 漢字","theme-betsu-vocab":"テーマ別 · 語彙"})[id]||id,...stats})):[];
  return {score:score,accuracy:answered?Math.round(score/answered*100):0,answered:answered,unanswered:order.length-answered,fifties:fifties,chapters:chapters,errors:ranked,missed:missed,subjects:subjects,randomAllReport:randomAllReport,boss:state.boss||null};
}

const RANDOM_ALL_RESULT_COPY={
  fr:{chapter:"Chapitre",supplement:"Complément",week:"Semaine",day:"jour",results:"Résultats par matière"},
  en:{chapter:"Chapter",supplement:"Supplement",week:"Week",day:"day",results:"Results by subject"},
  vi:{chapter:"Chương",supplement:"Bổ sung",week:"Tuần",day:"ngày",results:"Kết quả theo môn"},
  "zh-CN":{chapter:"第",supplement:"补充",week:"第",day:"第",results:"按科目查看结果"},
  "zh-TW":{chapter:"第",supplement:"補充",week:"第",day:"第",results:"按科目查看結果"},
  ko:{chapter:"챕터",supplement:"보충",week:"주차",day:"일차",results:"과목별 결과"},
  es:{chapter:"Capítulo",supplement:"Suplemento",week:"Semana",day:"día",results:"Resultados por materia"},
  it:{chapter:"Capitolo",supplement:"Supplemento",week:"Settimana",day:"giorno",results:"Risultati per materia"},
  ne:{chapter:"अध्याय",supplement:"पूरक",week:"हप्ता",day:"दिन",results:"विषयअनुसार नतिजा"},
  my:{chapter:"အခန်း",supplement:"ဖြည့်စွက်",week:"အပတ်",day:"ရက်",results:"ဘာသာရပ်အလိုက် ရလဒ်များ"},
  be:{chapter:"Раздзел",supplement:"Дадатак",week:"Тыдзень",day:"дзень",results:"Вынікі па прадметах"}
};
function randomAllCopy(){return RANDOM_ALL_RESULT_COPY[state.lang]||RANDOM_ALL_RESULT_COPY.en;}
function randomAllCategoryLabel(category){
  return ({vocab:"語彙",vocabulary:"語彙",kanji:"漢字",grammar:"文法"})[String(category||"").toLowerCase()]||String(category||"");
}
function randomAllUnitLabel(unit){
  if(!unit)return "";
  const copy=randomAllCopy();
  if(unit.type==="chapter")return copy.chapter+" "+unit.value;
  if(unit.type==="block")return unit.value==="J"?copy.supplement+" J":copy.chapter+" "+unit.value;
  if(unit.type==="week-day"){
    if(state.lang==="zh-CN"||state.lang==="zh-TW")return copy.week+unit.week+"周"+(unit.day==null?"":" · "+copy.day+unit.day+"天");
    return copy.week+" "+unit.week+(unit.day==null?"":" · "+copy.day+" "+unit.day);
  }
  if(unit.type==="theme-chapter"){
    const category=randomAllCategoryLabel(unit.category);
    const chapter=String(unit.value)==="0"||unit.value==="全課"?"全課":copy.chapter+" "+unit.value;
    return (category?category+" · ":"")+chapter;
  }
  if(unit.type==="step")return "ステップ "+unit.value;
  return unit.label||"";
}
function renderRandomAllChapterStats(report){
  return report.subjects.filter(subject=>subject.total>0).map(subject=>{
    const accuracy=subject.answered?Math.round(subject.correct/subject.answered*100):0;
    const units=subject.units.map(unit=>{
      const rate=unit.answered?Math.round(unit.correct/unit.answered*100):0;
      return '<div class="chapter-row"><div class="chapter-row-head"><strong>'+escapeHtml(randomAllUnitLabel(unit))+'</strong><span>'+unit.correct+'/'+unit.answered+' · '+rate+'%</span></div><div class="chapter-bar"><i style="width:'+rate+'%"></i></div><small>'+escapeHtml(t("chapterAnswered"))+' '+unit.answered+'/'+unit.total+'</small></div>';
    }).join("");
    return '<section class="random-result-subject" data-subject="'+escapeHtml(subject.subject)+'"><div class="random-result-subject-head"><strong>'+escapeHtml(subject.subject)+'</strong><span>'+subject.correct+'/'+subject.answered+' · '+accuracy+'%</span></div>'+units+'</section>';
  }).join("")||'<p class="success-note">'+escapeHtml(t("noData"))+'</p>';
}
function renderRandomAllReview(report){
  if(!report.reviewPoints.length)return '<p class="success-note">'+escapeHtml(t("noMistakes"))+'</p>';
  return report.reviewPoints.map(group=>{
    const items=group.items.map(item=>{
      const context=group.subject+" · "+randomAllUnitLabel(item.unit);
      return '<article class="mistake-row"><div><strong>'+escapeHtml(item.label)+'</strong><small class="random-review-context">'+escapeHtml(context)+'</small></div><span class="mistake-count">'+item.count+'×</span></article>';
    }).join("");
    return '<section class="random-review-subject" data-subject="'+escapeHtml(group.subject)+'"><h3>'+escapeHtml(group.subject)+'</h3>'+items+'</section>';
  }).join("");
}

function renderResult(result){
  const partial=!state.completed;
  const bossSummary=document.getElementById("boss-result-summary");if(bossSummary){bossSummary.classList.toggle("hidden",state.mode!=="boss");if(state.mode==="boss"){const b=state.boss||{};bossSummary.innerHTML="<strong>"+(b.won?appCopy("bossDefeated"):appCopy("battleFinished"))+"</strong><span>"+appCopy("bossLabel")+" : "+Math.max(0,b.hp??70)+"/70 HP</span><span>"+appCopy("heartsLabel")+" : "+(b.hearts??3)+"/3</span><span>"+(b.won?appCopy("bossVictoryReward"):appCopy("bossNoVictoryReward"))+"</span>";}}
  $("result-page-eyebrow").textContent=partial?t("progressReviewEyebrow"):t("finished");
  $("result-page-title").textContent=state.subjectId==="n3-grammar"?(partial?appCopy("n3PartialTitle"):appCopy("n3FinalTitle")):(state.subjectId==="kanji"?appCopy("kanjiResultTitle"):(state.subjectId==="vocabulary"?(partial?(window.VOCABULARY_UI_LABELS?.[state.lang]?.partialResultTitle||"Interim vocabulary results"):(window.VOCABULARY_UI_LABELS?.[state.lang]?.resultTitle||"Vocabulary results")):(state.subjectId==="boss-mix"?(partial?appCopy("bossPartialTitle"):appCopy("bossFinalTitle")):(partial?t("progressReviewTitle"):t("resultTitle")))));
  const chapterHeading=document.querySelector("#screen-result .result-panel h2");if(chapterHeading&&state.subjectId==="random-all")chapterHeading.textContent=randomAllCopy().results;else if(chapterHeading&&state.subjectId==="kanji")chapterHeading.textContent=appCopy("kanjiStepResults");else if(chapterHeading&&state.subjectId==="n3-grammar")chapterHeading.textContent=appCopy("n3ChapterResults");else if(chapterHeading&&state.subjectId==="vocabulary")chapterHeading.textContent=window.VOCABULARY_UI_LABELS?.[state.lang]?.resultsByWeek||"Results by week";else if(chapterHeading&&state.subjectId==="boss-mix")chapterHeading.textContent=appCopy("bossSubjectResults");
  if(state.subjectId==="vocabulary")$("result-restart").textContent=(window.VOCABULARY_UI_LABELS&&window.VOCABULARY_UI_LABELS[state.lang]&&window.VOCABULARY_UI_LABELS[state.lang].restart)||"Recommencer la session";
  if(state.subjectId==="grammar-n2")$("result-restart").textContent=({fr:"Refaire 25 questions",en:"Retry 25 questions",vi:"Làm lại 25 câu hỏi","zh-CN":"重新答25道题","zh-TW":"重新作答25題",ko:"25문제 다시 풀기",es:"Repetir 25 preguntas",it:"Ripeti 25 domande",ne:"२५ प्रश्न फेरि गर्नुहोस्",my:"မေးခွန်း ၂၅ ခု ပြန်ဖြေပါ",be:"Паўтарыць 25 пытанняў"})[state.lang]||"Retry 25 questions";
  const retryCount=state.order.length||0;
  const retryLabels={
    fr:{boss:"Rejouer le Boss",random:"Relancer un défi aléatoire",count:n=>"Refaire "+n+" questions"},
    en:{boss:"Replay the Boss",random:"Start a new random challenge",count:n=>"Retry "+n+" questions"},
    vi:{boss:"Đấu lại Boss",random:"Bắt đầu thử thách ngẫu nhiên mới",count:n=>"Làm lại "+n+" câu hỏi"},
    "zh-CN":{boss:"再次挑战 Boss",random:"开始新的随机挑战",count:n=>"重新答"+n+"道题"},
    "zh-TW":{boss:"再次挑戰 Boss",random:"開始新的隨機挑戰",count:n=>"重新作答"+n+"題"},
    ko:{boss:"보스 다시 도전",random:"새 랜덤 챌린지 시작",count:n=>n+"문제 다시 풀기"},
    es:{boss:"Volver a luchar contra el jefe",random:"Iniciar otro reto aleatorio",count:n=>"Repetir "+n+" preguntas"},
    it:{boss:"Sfida di nuovo il Boss",random:"Avvia una nuova sfida casuale",count:n=>"Ripeti "+n+" domande"},
    ne:{boss:"बोससँग फेरि लड्नुहोस्",random:"नयाँ अनियमित चुनौती सुरु गर्नुहोस्",count:n=>n+" प्रश्न फेरि गर्नुहोस्"},
    my:{boss:"Boss ကို ပြန်လည်စိန်ခေါ်ရန်",random:"ကျပန်းစိန်ခေါ်မှုအသစ် စတင်ရန်",count:n=>n+" ခု ပြန်ဖြေပါ"},
    be:{boss:"Зноў пазмагацца з босам",random:"Пачаць новае выпадковае заданне",count:n=>"Паўтарыць "+n+" пытанняў"}
  };
  const retryCopy=retryLabels[state.lang]||retryLabels.en;
  if(state.mode==="boss")$("result-restart").textContent=retryCopy.boss;
  else if(state.subjectId==="random-all")$("result-restart").textContent=retryCopy.random;
  else $("result-restart").textContent=retryCopy.count(retryCount);
  $("final-score").textContent=state.completed?result.score+"/"+result.answered:result.score+"/"+result.answered;
  $("fifty-total").textContent=result.fifties||0;
  $("completed-total").textContent=result.answered;
  $("unanswered-total").textContent=result.unanswered;
  $("score-caption").textContent=(result.accuracy||0)+"%";
  $("score-progress-fill").style.width=(result.accuracy||0)+"%";
  $("result-continue").classList.toggle("hidden",!partial||state.subjectId==="n3-grammar");
  $("result-restart").classList.toggle("hidden",partial||state.subjectId==="n3-grammar");
  const resultChapters=state.subjectId==="vocabulary"?result.chapters.filter(row=>row.total>0):result.chapters;
  $("chapter-stats").innerHTML=state.subjectId==="random-all"&&result.randomAllReport?renderRandomAllChapterStats(result.randomAllReport):(state.mode==="boss"?(result.subjects||[]).map(row=>{const percent=row.total?Math.round(row.correct/row.total*100):0;return '<div class="chapter-row"><div class="chapter-row-head"><strong>'+escapeHtml(row.label)+'</strong><span>'+row.correct+'/'+row.total+' · '+percent+'%</span></div><div class="chapter-bar"><i style="width:'+percent+'%"></i></div></div>';}).join(""):resultChapters.map(row=>{
    const percent=row.answered?Math.round(row.correct/row.answered*100):0;
    const chapterName=state.subjectId==="n3-grammar"?(row.label||progressCopy().chapter+" "+row.ch):(state.subjectId==="kanji"?"ステップ "+(row.label||row.ch):(state.subjectId==="vocabulary"?progressCopy().week+" "+(row.label||row.ch):t("chapterShort")+" "+(row.label||row.ch)));return '<div class="chapter-row"><div class="chapter-row-head"><strong>'+escapeHtml(chapterName)+'</strong><span>'+row.correct+'/'+row.answered+' · '+percent+'%</span></div><div class="chapter-bar"><i style="width:'+percent+'%"></i></div><small>'+escapeHtml(t("chapterAnswered"))+' '+row.answered+'/'+row.total+'</small></div>';
  }).join(""));
  $("mistake-summary").innerHTML=state.subjectId==="random-all"&&result.randomAllReport?renderRandomAllReview(result.randomAllReport):(result.errors.length?result.errors.slice(0,8).map(row=>{
    if(state.subjectId==="kanji")return '<article class="mistake-row"><div><strong>'+escapeHtml(row.id)+'</strong></div><span class="mistake-count">'+row.count+'×</span></article>';
    if(state.subjectId==="vocabulary"||row.id.startsWith("vocab-")){
      const bank=window.ACTIVE_QUIZ_DATA||window.VOCABULARY_QUIZ_DATA;
      const parts=String(row.id).match(/^vocab-(\d+)-(\d+)$/);
      const item=parts&&bank?bank.questions.find(question=>Number(question.week)===Number(parts[1])&&Number(question.day)===Number(parts[2])):null;
      const weeks={fr:"Semaine",en:"Week",vi:"Tuần","zh-CN":"第","zh-TW":"第",ko:"주차",es:"Semana",it:"Settimana",ne:"हप्ता",my:"အပတ်",be:"Тыдзень"};
      const days={fr:"jour",en:"day",vi:"ngày","zh-CN":"周","zh-TW":"週",ko:"일차",es:"día",it:"giorno",ne:"दिन",my:"ရက်",be:"дзень"};
      const lang=state.lang||"fr",week=item&&item.week,day=item&&item.day;
      const label=item?(lang==="zh-CN"||lang==="zh-TW"?weeks[lang]+week+" · "+days[lang]+day:weeks[lang]+" "+week+" · "+days[lang]+" "+day):row.id;
      return '<article class="mistake-row"><div><strong>'+escapeHtml(label)+'</strong></div><span class="mistake-count">'+row.count+'×</span></article>';
    }
    const grammar=getGrammar(row.id)||{},detail=questionExplanation({grammar:row.id});
    return '<article class="mistake-row"><div><strong>'+escapeHtml(grammar.name||row.id)+'</strong><p>'+escapeHtml(detail)+'</p></div><span class="mistake-count">'+row.count+'×</span></article>';
  }).join(""):'<p class="success-note">'+escapeHtml(t("noMistakes"))+'</p>');
  const missedQuestions=state.mode==="boss"?result.missed.filter(item=>!item.skipped):result.missed;
  const bossReview=result.missed.filter(item=>item.skipped);
  const bossReviewHost=document.getElementById("boss-review-list");if(bossReviewHost){bossReviewHost.classList.toggle("hidden",state.mode!=="boss"||!bossReview.length);bossReviewHost.innerHTML=bossReview.map(item=>'<article class="missed-item"><div class="missed-heading"><span>Q'+item.position+'</span><strong>'+escapeHtml(item.grammar||"漢字")+' · '+escapeHtml(t("reviewMistakes"))+'</strong></div><p class="missed-japanese">'+rubyHtml(item.sentence||item.prompt)+'</p><p><b>'+escapeHtml(t("correctAnswer"))+' :</b> '+escapeHtml(item.correct||"—")+'</p><p>'+escapeHtml(item.why||"")+"</p></article>").join("");}
  $("missed-list").innerHTML=missedQuestions.length?missedQuestions.map(item=>{
    const grammar=getGrammar(item.grammar)||{};
    const wrong=item.skipped?t("notAnswered"):(item.wrong==null||String(item.wrong).trim()===""?t("answerUnavailable"):String(item.wrong));
    const correct=item.correct==null||String(item.correct).trim()===""?t("answerUnavailable"):String(item.correct);
    const why=item.why||questionExplanation({grammar:item.grammar});
    const translation=item.translation||localizedTranslation((window.ACTIVE_QUIZ_DATA||DATA).questions[item.questionIndex],item.questionIndex);
    const missedTitle=state.subjectId==="random-all"&&item.randomSubject?item.randomSubject+(item.randomUnit?" · "+randomAllUnitLabel(item.randomUnit):"")+(item.grammar?" · "+item.grammar:""):(grammar.name||item.grammar);
    return '<article class="missed-item"><div class="missed-heading"><span>Q'+item.position+'</span><strong>'+escapeHtml(missedTitle)+'</strong></div><p class="missed-japanese">'+rubyHtml(item.sentence||item.prompt)+'</p><div class="missed-answers"><p><b>'+escapeHtml(t("wrongAnswer"))+' :</b> '+escapeHtml(wrong)+'</p><p><b>'+escapeHtml(t("correctAnswer"))+' :</b> '+escapeHtml(correct)+'</p></div><div class="missed-explanation"><b>'+escapeHtml(t("whyTitle"))+'</b><p>'+escapeHtml(why)+'</p><b>'+escapeHtml(t("translation"))+'</b><p>'+escapeHtml(translation)+'</p></div></article>';
  }).join(""):'<p class="success-note">'+escapeHtml(t("noMisses"))+'</p>';
}
function finish(){
  if(modeTimer){clearInterval(modeTimer);modeTimer=null;}stopBossClock();
  if(state.completed)return;
  state.completed=true;state.paused=false;
  const result=calculateResults();state.result=result;
  if(window.collectiveSync&&typeof window.collectiveSync.recordSession==="function"){
    void window.collectiveSync.recordSession(state,result);
  }
  saveSession();grantSessionRewards();renderResult(result);screen("result");
  window.dispatchEvent(new CustomEvent("kimatsu:avatar-session-completed",{detail:{avatarId:Number(player.avatarId),expression:"cheering",message:"頑張って"}}));
  if(result.answered>0&&result.unanswered===0&&result.score===result.answered)showPerfectPetals();
}
function showProgressResults(){
  if(Object.keys(state.answers||{}).length<10)return;
  const result=calculateResults();state.result=result;saveSession();
  renderResult(result);screen("result");
}
function returnToQuiz(){
  state.paused=false;
  if(state.mode==="timed"&&state.timeRemainingMs)state.timeDeadline=Date.now()+state.timeRemainingMs;
  if(state.mode==="boss"&&state.boss?.timeRemainingMs!=null){state.boss.deadline=Date.now()+state.boss.timeRemainingMs;state.boss.timeRemainingMs=null;}
  state.result=null;saveSession();
  screen("quiz");renderQuestion();
}
function viewSessionResults(id){
  const session=loadSessions().find(item=>item.sessionId===id);
  if(!session)return;
  const selectedLanguage=state.lang||$("language-select").value||"fr";
  const restoredBank=sessionQuizBank(session);
  if(hasCanonicalMainQuestion(restoredBank))ensureCanonicalMainConsumer();
  if(session.subjectId==="random-all"&&!restoredBank.questions.length){alert(t("questionBankError"));return;}
  window.ACTIVE_QUIZ_DATA=restoredBank;
  state={...session,lang:selectedLanguage};savesUseJapanese=false;

  const result=sessionSnapshot(session);state.result=result;
  if(session.subjectId!=="kanji"&&session.subjectId!=="n3-grammar")saveSession();
  renderResult(result);screen("result");
}
function resumeSession(id){
  const session=loadSessions().find(item=>item.sessionId===id);
  if(!session)return;
  const selectedLanguage=state.lang||$("language-select").value||"fr";
  const restoredBank=sessionQuizBank(session);
  if(session.subjectId==="random-all"&&!restoredBank.questions.length){alert(t("questionBankError"));return;}
  window.ACTIVE_QUIZ_DATA=restoredBank;
  window.ACTIVE_VOCABULARY_CATEGORY=session.vocabularyCategory||"all";
  window.ACTIVE_VOCABULARY_LABEL="語彙";
  state={...session,lang:selectedLanguage};
  if(state.subjectId==="vocabulary")state.subjectLabel="語彙";
  savesUseJapanese=false;

  if(state.completed){const result=calculateResults();state.result=result;saveSession();renderResult(result);screen("result");return;}
  renderQuestion();screen(state.paused?"pause":"quiz");
}

const AVATAR_ACCESSIBILITY_COPY={
 fr:{label:"Animer l’avatar du joueur",title:"Clique pour animer ton avatar"},
 en:{label:"Animate player avatar",title:"Click to animate your avatar"},
 vi:{label:"Tạo hoạt ảnh cho nhân vật",title:"Nhấn để tạo hoạt ảnh cho nhân vật"},
 "zh-CN":{label:"播放玩家角色动画",title:"点击播放角色动画"},
 "zh-TW":{label:"播放玩家角色動畫",title:"點擊播放角色動畫"},
 ko:{label:"플레이어 캐릭터 애니메이션",title:"클릭하여 캐릭터 애니메이션 재생"},
 es:{label:"Animar el avatar del jugador",title:"Haz clic para animar tu avatar"},
 it:{label:"Anima l'avatar del giocatore",title:"Fai clic per animare il tuo avatar"},
 ne:{label:"खेलाडीको अवतार चलाउनुहोस्",title:"अवतार चलाउन क्लिक गर्नुहोस्"},
 my:{label:"ကစားသမားရုပ်ပုံကို လှုပ်ရှားစေပါ",title:"ရုပ်ပုံကို လှုပ်ရှားစေရန် နှိပ်ပါ"},
 be:{label:"Анімаваць аватар гульца",title:"Націсніце, каб анімаваць аватар"}
};
function updateAvatarAccessibilityLabels(){
 const copy=AVATAR_ACCESSIBILITY_COPY[state.lang]||AVATAR_ACCESSIBILITY_COPY.fr;
 ["dashboard-avatar","profile-avatar"].forEach(id=>{
  const container=$(id);if(!container)return;
  container.setAttribute("aria-label",copy.label);
  container.setAttribute("title",copy.title);
 });
}
["dashboard-avatar","profile-avatar"].forEach(id=>{
 const container=$(id);if(!container)return;
 container.classList.add("avatar-interactive");
 container.setAttribute("role","button");
 container.setAttribute("tabindex","0");
 container.addEventListener("click",()=>playAvatarClickMotion(container));
 container.addEventListener("keydown",event=>{
  if(event.key==="Enter"||event.key===" "){event.preventDefault();playAvatarClickMotion(container);}
 });
});
updateAvatarAccessibilityLabels();
/* N3 study world: selection and quiz are managed by n3.js. */
const n3SelectedBlocks=new Set();
function renderN3Selection(){if(window.N3Study)window.N3Study.renderSelection();}
function openN3World(){renderN3Selection();screen("n3-world");}
$("dashboard-n3-open")?.addEventListener("click",openN3World);
$("n3-world-back")?.addEventListener("click",()=>screen("tests"));
$("n3-chapter-grid")?.addEventListener("click",event=>{const card=event.target.closest("[data-n3-block]");if(!card)return;if(window.N3Study)window.N3Study.toggleBlock(card.dataset.n3Block);});

$("dashboard-countdown-btn")?.addEventListener("click",()=>screen("agenda"));
$("dashboard-courses-btn")?.addEventListener("click",()=>screen("courses"));
$("dashboard-tests-btn")?.addEventListener("click",()=>screen("tests"));
$("agenda-back")?.addEventListener("click",()=>screen("dashboard"));
$("courses-back")?.addEventListener("click",()=>screen("dashboard"));
$("tests-back")?.addEventListener("click",()=>screen("dashboard"));
$("settings-open").addEventListener("click",openSettings);
$("settings-never-shown-open")?.addEventListener("click",()=>screen("never-shown"));
$("never-shown-back")?.addEventListener("click",()=>screen("settings"));
$("settings-back").addEventListener("click",returnFromSettings);
 $("settings-back-language").addEventListener("click",returnFromSettings);
$("dashboard-start").addEventListener("click",()=>{
  state.lang=localStorage.getItem(LANGUAGE_PREF_KEY)||state.lang||"fr";
  $("language-select").value=state.lang;
  translateUi();savesUseJapanese=false;renderSaves();
  if(window.N2Study)window.N2Study.open();else screen("subject");
});
$("dashboard-training").addEventListener("click",()=>screen("training"));
$("dashboard-question-lists-btn")?.addEventListener("click",()=>screen("question-lists"));
$("daily-mission-start").addEventListener("click",()=>screen("training"));
document.querySelectorAll("#mobile-nav button").forEach(button=>button.addEventListener("click",()=>screen(button.dataset.screen)));
$("mistakes-back").addEventListener("click",()=>screen("dashboard"));
$("mistake-notebook-filters").addEventListener("click",event=>{const button=event.target.closest("[data-mistake-filter]");if(!button)return;mistakeNotebookFilter=button.dataset.mistakeFilter;renderMistakeNotebook();});
$("mistake-notebook-search").addEventListener("input",event=>{mistakeNotebookSearch=event.target.value||"";renderMistakeNotebook();});
$("training-back").addEventListener("click",()=>screen("dashboard"));
document.querySelectorAll(".game-card").forEach(button=>button.addEventListener("click",()=>openMiniGameDialog(button.dataset.mode)));
$("mini-game-dialog-close").addEventListener("click",closeMiniGameDialog);
$("mini-game-dialog-cancel").addEventListener("click",closeMiniGameDialog);
$("mini-game-dialog").addEventListener("click",event=>{if(event.target.id==="mini-game-dialog")closeMiniGameDialog();});
$("mini-game-dialog-start").addEventListener("click",()=>{const mode=activeMiniGameDialogMode;if(!mode||$("mini-game-dialog-start").disabled)return;closeMiniGameDialog();startSelectedMode(mode);});
document.addEventListener("keydown",event=>{if(event.key==="Escape"&&!$("mini-game-dialog").hidden)closeMiniGameDialog();});
document.querySelectorAll(".mode-card").forEach(button=>button.addEventListener("click",()=>{const mode=button.dataset.mode;if(mode==="classic"){state.lang=$("dashboard-language-select").value||"fr";$("language-select").value=state.lang;translateUi();screen("subject");}else startSelectedMode(mode);}));
$("time-attack-back")?.addEventListener("click",()=>screen("training"));
$("time-attack-subject-grid")?.addEventListener("click",event=>{const button=event.target.closest("[data-time-attack-subject]");if(button)startTimeAttackForSubject(button.dataset.timeAttackSubject);});
$("title-gallery").addEventListener("click",event=>{const button=event.target.closest("[data-title]");if(!button||button.disabled)return;player.title=button.dataset.title;savePlayer();renderProfile();});
$("achievement-gallery").addEventListener("click",event=>{const button=event.target.closest("[data-badge]");if(!button||button.disabled)return;player.pinnedBadge=String(player.pinnedBadge||"")===String(button.dataset.badge)?null:String(button.dataset.badge);savePlayer();updateAvatar();renderProfile();});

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
$("review-start-top").addEventListener("click",startSession);
$("next-btn").addEventListener("click",nextQuestion);
$("fifty-btn").addEventListener("click",useFifty);
$("dont-know-btn").addEventListener("click",()=>answer(-1));
$("jump-btn").addEventListener("click",jumpToQuestion);
$("jump-input").addEventListener("keydown",event=>{if(event.key==="Enter")jumpToQuestion();});
$("pause-btn").addEventListener("click",()=>{state.paused=true;if(state.mode==="timed"&&state.timeDeadline)state.timeRemainingMs=Math.max(0,state.timeDeadline-Date.now());if(state.mode==="boss"&&state.boss?.deadline){state.boss.timeRemainingMs=Math.max(0,state.boss.deadline-Date.now());stopBossClock();}saveSession();screen("pause");});
$("continue-btn").addEventListener("click",returnToQuiz);
$("progress-score-btn").addEventListener("click",showProgressResults);
$("global-home-btn").addEventListener("click",()=>{if(state.mode==="boss"&&!state.completed){state.paused=true;if(state.boss?.deadline)state.boss.timeRemainingMs=Math.max(0,state.boss.deadline-Date.now());stopBossClock();}if(state.sessionId)saveSession();screen("home");});
function openRestartDialog(){$("restart-dialog").classList.remove("hidden");}
function closeRestartDialog(){$("restart-dialog").classList.add("hidden");}
function removeCurrentSession(){
  const id=state.sessionId;
  if(!id)return;
  const deleted=loadSessions().find(item=>item.sessionId===id),sessions=loadSessions().filter(item=>item.sessionId!==id);
  localStorage.setItem(SESSIONS_KEY,JSON.stringify(sessions.filter(item=>item.subjectId!=="kanji")));
  if(deleted?.subjectId==="kanji"){try{const history=JSON.parse(localStorage.getItem("kanji-study-sessions-v1")||"[]");localStorage.setItem("kanji-study-sessions-v1",JSON.stringify(history.filter(item=>item.id!==id)));}catch(error){}}
  renderSaves();renderProgress();renderMistakeNotebook(true);
}
function restartCurrentSession(){
  const mode=state.mode||"classic";
  if(mode==="classic"){startSession();return;}
  const order=Array.isArray(state.order)?shuffle(state.order.slice()):null;
  startSession(mode,order,order?order.length:null);
}
$("restart-btn").addEventListener("click",openRestartDialog);
$("restart-save").addEventListener("click",()=>{
  state.paused=true;saveSession();closeRestartDialog();restartCurrentSession();
});
$("restart-discard").addEventListener("click",()=>{
  removeCurrentSession();closeRestartDialog();restartCurrentSession();
});
$("restart-cancel").addEventListener("click",closeRestartDialog);
$("restart-dialog").addEventListener("click",event=>{if(event.target===$("restart-dialog"))closeRestartDialog();});
document.addEventListener("keydown",event=>{if(event.key==="Escape"&&!$("restart-dialog").classList.contains("hidden"))closeRestartDialog();});
$("result-continue").addEventListener("click",returnToQuiz);
$("result-restart").addEventListener("click",restartCurrentSession);
$("language-select").addEventListener("change",event=>setAppLanguage(event.target.value));
$("sessions-list").addEventListener("click",event=>{
  const button=event.target.closest("button[data-action]");
  if(!button)return;
  const id=button.dataset.id,action=button.dataset.action;
  if(action==="resume"){const saved=loadSessions().find(item=>item.sessionId===id);if(saved?.subjectId==="n3-grammar"){window.N3Study?.resumeSession?.(id);return;}resumeSession(id);return;}
  if(action==="view"||action==="view-details"){viewSessionResults(id);return;}
  if(action==="delete"){
    if(!confirm(saveText().deleteConfirm))return;
    const deleted=loadSessions().find(item=>item.sessionId===id),sessions=loadSessions().filter(item=>item.sessionId!==id);
    localStorage.setItem(SESSIONS_KEY,JSON.stringify(sessions.filter(item=>item.subjectId!=="kanji")));if(deleted?.subjectId==="n3-grammar"){try{const history=JSON.parse(localStorage.getItem("shinkanzen-n3-study-v1")||"{}");history.sessions=(history.sessions||[]).filter(item=>item.id!==id);localStorage.setItem("shinkanzen-n3-study-v1",JSON.stringify(history));}catch(error){}}if(deleted?.subjectId==="kanji"){try{const history=JSON.parse(localStorage.getItem("kanji-study-sessions-v1")||"[]");localStorage.setItem("kanji-study-sessions-v1",JSON.stringify(history.filter(item=>item.id!==id)));}catch(error){}}renderSaves();renderProgress();renderMistakeNotebook(true);
  }
});



const EXAMPLES_EN_BE={"sai":["Please contact reception when you leave.","Калі будзеце сыходзіць, калі ласка, звярніцеся да адміністратара."],"ni_sai":["An information session was held when the new system was introduced.","З нагоды ўвядзення новай сістэмы правялі інфармацыйную сустрэчу."],"totan":["The moment I opened the window, a cold wind blew in.","Як толькі я адчыніў акно, у пакой уварваўся халодны вецер."],"ka_to_omou":["Just when I thought the child was crying, they suddenly burst out laughing.","Не паспелі мы падумаць, што дзіця плача, як яно раптам засмяялася."],"ka_nai":["The students left the classroom before the bell had even finished ringing.","Вучні выйшлі з класа яшчэ да таго, як званок паспеў адзвінець."],"saichu":["I'm in the middle of a meeting, so I'll call you later.","Я зараз на нарадзе, таму патэлефаную пазней."],"uchini":["Please enjoy it while it is still warm.","Калі ласка, з'ешце гэта, пакуль яно яшчэ цёплае."],"bakari_ippou":["The population in this area keeps declining.","Насельніцтва гэтага раёна працягвае змяншацца."],"you_to":["The train is just about to leave the station.","Цягнік вось-вось адправіцца са станцыі."],"tsutsu_aru":["The economy is gradually recovering.","Эканоміка паступова аднаўляецца."],"tsutsu":["I revised the plan while checking the issues.","Я змяніў план, адначасова правяраючы праблемныя моманты."],"te_hajimete":["Only after living alone did I understand how hard my parents had worked.","Толькі пачаўшы жыць самастойна, я зразумеў, як шмат працавалі мае бацькі."],"ue_de":["Please check the details before submitting your application.","Калі ласка, праверце змест перад падачай заяўкі."],"shidai":["I will contact you as soon as the details become clear.","Я звяжуся з вамі, як толькі стануць вядомыя падрабязнасці."],"te_irai":["I have been using Japanese every day since I came to Japan.","З таго часу, як я прыехаў у Японію, я штодня карыстаюся японскай мовай."],"te_kara":["You cannot enter this room unless you obtain permission first.","У гэты пакой нельга ўваходзіць, пакуль не атрымаеце дазвол."],"wo_hajime":["Redevelopment is progressing in many cities, starting with Tokyo.","У многіх гарадах, пачынаючы з Токіо, працягваецца рэканструкцыя."],"kara_shite":["Just from the way he speaks, you can tell he is experienced.","Ужо па яго манеры гаварыць зразумела, што ён мае вялікі досвед."],"ni_watatte":["The survey was conducted throughout the country.","Апытанне правялі па ўсёй краіне."],"wo_tsuujite":["Tourists visit this shop throughout the year.","На працягу ўсяго года гэты магазін наведваюць турысты."],"kagiri":["As far as I know, that story is not true.","Наколькі мне вядома, гэтая гісторыя не адпавядае рэчаіснасці."],"dake":["Let's do everything we can.","Давайце зробім усё, што ў нашых сілах."],"ni_kagiri":["Admission is free today only.","Толькі сёння ўваход бясплатны."],"kagiri_wa":["As long as you live here, you must follow these rules.","Пакуль вы жывяце тут, вы павінны выконваць гэтыя правілы."],"kagiri_dewa":["As far as I have checked, no problems were found.","Наколькі мне ўдалося праверыць, праблем не выяўлена."],"ni_kagitte":["The train is always late on the very days I'm in a hurry.","Менавіта ў тыя дні, калі я спяшаюся, цягнік заўсёды спазняецца."],"ni_kagirazu":["This system is available not only to students but also to working adults.","Гэтай сістэмай могуць карыстацца не толькі студэнты, але і працоўныя."],"nominarazu":["He can speak not only English but also Chinese.","Ён размаўляе не толькі па-англійску, але і па-кітайску."],"bakari_ka":["Not only did he fail to apologize, but he also started blaming the other person.","Ён не толькі не папрасіў прабачэння, але і пачаў вінаваціць суразмоўцу."],"wa_motoyori":["This facility is open to the general public as well as specialists.","Гэтая ўстанова адкрыта не толькі для спецыялістаў, але і для шырокай публікі."],"ue_ni":["This shop is inexpensive, and what's more, it is close to the station.","Гэты магазін не толькі танны, але і знаходзіцца недалёка ад станцыі."],"ni_kanshite":["There are three points I would like to confirm regarding the contract.","Я хацеў бы ўдакладніць тры моманты, якія датычацца кантракта."],"wo_megutte":["Residents are divided over the new development plan.","Меркаванні жыхароў наконт новага плана забудовы падзяліліся."],"ni_kakete":["When it comes to cooking, no one can match her.","Калі гаворка ідзе пра кулінарыю, ёй няма роўных."],"ni_taishite":["My older brother is cautious, whereas my younger brother is quite bold.","Мой старэйшы брат асцярожны, у адрозненне ад малодшага, які даволі смелы."],"ni_kotaete":["In response to residents' requests, the library's opening hours were extended.","У адказ на просьбы жыхароў гадзіны працы бібліятэкі павялічылі."],"wo_moto":["This film was made based on an actual incident.","Гэты фільм зняты на аснове рэальнай падзеі."],"ni_motozuki":["Measures were decided based on the survey results.","Меры вызначылі на падставе вынікаў апытання."],"ni_sotte":["Please proceed with the work according to the plan.","Калі ласка, выконвайце працу ў адпаведнасці з планам."],"no_moto":["The experiment was conducted under the guidance of an expert.","Эксперымент правялі пад кіраўніцтвам спецыяліста."],"mukeda":["This learning material was designed for intermediate learners.","Гэты навучальны матэрыял прызначаны для вучняў сярэдняга ўзроўню."]};
Object.entries(EXAMPLES_EN_BE).forEach(([id,pair])=>{EXAMPLES[id]=EXAMPLES[id]||Array(9).fill("");while(EXAMPLES[id].length<9)EXAMPLES[id].push("");EXAMPLES[id].push(pair[0],pair[1]);});

Object.assign(UI.en,{"pageTitle":"赤門会 Final Exam Review · N2 Grammar","brandTitle":"Final Exam Review","brandSubtitle":"赤門会 class · 9 December 2026","home":"Home","homeEyebrow":"9 December 2026 · Final exam","homeTitleA":"Make Japanese","homeTitleB":"your own.","homeLede":"Learn, practise and make steady progress.","metaGrammar":"Grammar review","metaLanguages":"11 explanation languages","metaHistory":"Study history","stepOne":"STEP 1","languageHeading":"Choose your explanation language","languagePrompt":"Questions and answer choices remain in Japanese.","languageLabel":"Explanation language","prepareHome":"Next: choose a subject","savedHeading":"Saved study sessions","savedIntro":"Your learning history saved in this browser.","footerCourse":"赤門会 · Final exam review","creatorCredit":"Created by Kenta","homePandaCaption":"Let's study together!","subjectStep":"STEP 2","subjectHeading":"Choose a subject","subjectIntro":"Select the subject you want to review.","subjectGrammar":"N2 Grammar","subjectDescription":"Shin Kanzen Master · Chapters 1–8","chapterLabel":"Chapter","grammarItems":"grammar points","questionCount":"Question","questionOf":"of","reminder":"Reminder","jumpLabel":"Go to question","jump":"Go","saveProgress":"Save progress","dontKnow":"I don't know","whyContext":"The grammar pattern fits the meaning and relationship expressed in this sentence.","translationUnavailable":"A translation is not available for this language.","notAnswered":"Not answered","translation":"Translation","whyTitle":"Why is this answer correct?","yourAnswer":"Your answer","restartWarningTitle":"Before restarting","restartWarningHeading":"Your current progress will be deleted.","restartWarningText":"If you restart without saving, these answers will be lost and this session will not have a results summary.","restartSave":"Save and restart","restartDiscard":"Restart without saving","restartCancel":"Cancel","fiftyUsed":"50/50 uses","unanswered":"Unanswered","notCounted":"Not counted as incorrect","returnQuiz":"Return to quiz"});Object.assign(UI.be,{"pageTitle":"赤門会 · Падрыхтоўка да выніковага экзамену · Граматыка N2","brandTitle":"Падрыхтоўка да выніковага экзамену","brandSubtitle":"Клас 赤門会 · 9 снежня 2026 года","home":"Галоўная","homeEyebrow":"9 снежня 2026 · Выніковы экзамен","homeTitleA":"Зрабі японскую мову","homeTitleB":"сваёй сілай.","homeLede":"Вучыся, практыкуйся і паступова рухайся наперад.","metaGrammar":"Паўтарэнне граматыкі","metaLanguages":"11 моў тлумачэнняў","metaHistory":"Гісторыя навучання","stepOne":"КРОК 1","languageHeading":"Выберы мову тлумачэнняў","languagePrompt":"Пытанні і варыянты адказаў застаюцца на японскай мове.","languageLabel":"Мова тлумачэнняў","prepareHome":"Далей: выбраць прадмет","savedHeading":"Захаваныя навучальныя сесіі","savedIntro":"Гісторыя навучання, захаваная ў гэтым браўзеры.","footerCourse":"赤門会 · Падрыхтоўка да выніковага экзамену","creatorCredit":"Стварыў Кента","homePandaCaption":"Давай вучыцца разам!","subjectStep":"КРОК 2","subjectHeading":"Выберы прадмет","subjectIntro":"Выберы прадмет для паўтарэння.","subjectGrammar":"Граматыка","subjectDescription":"Shin Kanzen Master · Раздзелы 1–8","chapterLabel":"Раздзел","grammarItems":"граматычных тэм","questionCount":"Пытанне","questionOf":"з","reminder":"Нагадванне","jumpLabel":"Перайсці да пытання","jump":"Перайсці","saveProgress":"Захаваць прагрэс","dontKnow":"Не ведаю","whyContext":"Гэтая граматычная форма адпавядае сэнсу і сувязі, выражаным у сказе.","translationUnavailable":"Пераклад на гэтую мову пакуль недаступны.","notAnswered":"Без адказу","translation":"Пераклад","whyTitle":"Чаму гэты адказ правільны?","yourAnswer":"Твой адказ","restartWarningTitle":"Перад паўторным пачаткам","restartWarningHeading":"Бягучы прагрэс будзе выдалены.","restartWarningText":"Калі пачаць нанова без захавання, гэтыя адказы будуць страчаны, а вынікі гэтай сесіі не будуць захаваны.","restartSave":"Захаваць і пачаць нанова","restartDiscard":"Пачаць нанова без захавання","restartCancel":"Скасаваць","fiftyUsed":"Выкарыстанні 50/50","unanswered":"Без адказу","notCounted":"Не лічацца памылкамі","returnQuiz":"Вярнуцца да тэста"});
const LANGUAGE_NAMES_NATIVE={"vi":"Tiếng Việt","zh-CN":"简体中文","zh-TW":"繁體中文（台灣）","ko":"한국어","es":"Español (Chile)","it":"Italiano","ne":"नेपाली","my":"မြန်မာ","fr":"Français","en":"English","be":"Беларуская"};

Object.assign(UI.en,RESULT_UI.en);Object.assign(UI.be,RESULT_UI.be);

// Complete the interface dictionaries for every selectable language.
const UI_PATCHES = {"vi":{"pageTitle":"Ôn tập thi cuối kỳ 赤門会 · Ngữ pháp N2","brandTitle":"Ôn tập thi cuối kỳ","brandSubtitle":"Lớp 赤門会 · ngày 9 tháng 12 năm 2026","homeEyebrow":"Ngày 9 tháng 12 năm 2026 · Thi cuối kỳ","homeTitleA":"Biến tiếng Nhật","homeTitleB":"thành thế mạnh của bạn.","homeLede":"Học, luyện tập và tiến bộ từng bước.","metaGrammar":"Ôn tập ngữ pháp","metaLanguages":"Giải thích bằng 11 ngôn ngữ","metaHistory":"Lịch sử học tập","stepOne":"BƯỚC 1","languageHeading":"Chọn ngôn ngữ giải thích","languagePrompt":"Câu hỏi và các lựa chọn vẫn bằng tiếng Nhật.","languageLabel":"Ngôn ngữ giải thích","prepareHome":"Tiếp theo: chọn môn học","savedHeading":"Các buổi học đã lưu","savedIntro":"Lịch sử học tập được lưu trong trình duyệt này.","footerCourse":"赤門会 · Ôn tập thi cuối kỳ","creatorCredit":"Được tạo bởi Kenta","homePandaCaption":"Cùng ôn tập nhé!","subjectStep":"BƯỚC 2","subjectHeading":"Chọn môn học","subjectIntro":"Chọn môn bạn muốn ôn tập.","subjectGrammar":"Ngữ pháp N2","subjectName":"Ngữ pháp N2","subjectDescription":"Shin Kanzen Master · Bài 1–8","chapterLabel":"Bài {n}","grammarItems":"{n} điểm ngữ pháp","questionCount":"Câu","questionOf":"trên","reminder":"Ghi nhớ","jumpLabel":"Đến câu hỏi","jump":"Đến","viewScore":"Xem kết quả","saveProgress":"Lưu tiến độ","dontKnow":"Tôi không biết","pausedEyebrow":"ĐÃ LƯU TIẾN ĐỘ","progressReviewEyebrow":"KẾT QUẢ TẠM THỜI","progressReviewTitle":"Tổng kết tạm thời","scoreHeadline":"Tổng kết buổi học","scoreSubline":"Kết quả chi tiết theo từng bài.","answerUnavailable":"Không có thông tin","chooseContinuation":"Chọn phần tiếp theo của câu","chooseGrammar":"Chọn đáp án đúng","wrongAnswer":"Câu trả lời của bạn","notAnswered":"Chưa trả lời","translation":"Bản dịch","translationUnavailable":"Chưa có bản dịch cho ngôn ngữ này.","whyTitle":"Tại sao đáp án này đúng?","whyContext":"Mẫu ngữ pháp này phù hợp với ý nghĩa và mối quan hệ được thể hiện trong câu.","yourAnswer":"Câu trả lời của bạn","restartWarningTitle":"Trước khi làm lại","restartWarningHeading":"Tiến độ hiện tại sẽ bị xóa.","restartWarningText":"Nếu bạn làm lại mà không lưu, các câu trả lời này sẽ bị mất và bạn sẽ không có kết quả cho phiên này.","restartSave":"Lưu và làm lại","restartDiscard":"Làm lại mà không lưu","restartCancel":"Hủy","fiftyUsed":"Số lần dùng 50/50","unanswered":"Chưa trả lời","notCounted":"Không tính là câu sai","returnQuiz":"Quay lại bài kiểm tra","reviewTitle":"Ôn tập ngữ pháp · Bài 1–8","reviewIntro":"Ôn lại các mẫu ngữ pháp và cách sử dụng trong cả tám bài trước khi bắt đầu.","referenceNote":"Các mẫu ngữ pháp xuất hiện trong câu hỏi và lựa chọn."},"zh-CN":{"pageTitle":"赤門会期末考试复习 · N2语法","brandTitle":"期末考试复习","brandSubtitle":"赤門会班 · 2026年12月9日","homeEyebrow":"2026年12月9日 · 期末考试","homeTitleA":"把日语变成","homeTitleB":"自己的实力。","homeLede":"学习、练习，一步一步进步。","metaGrammar":"语法复习","metaLanguages":"11种语言讲解","metaHistory":"学习记录","stepOne":"步骤 1","languageHeading":"请选择讲解语言","languagePrompt":"题目和选项均使用日语。","languageLabel":"讲解语言","prepareHome":"下一步：选择科目","savedHeading":"已保存的学习记录","savedIntro":"保存在此浏览器中的学习记录。","footerCourse":"赤門会 · 期末考试复习","creatorCredit":"制作：Kenta","homePandaCaption":"一起复习吧！","subjectStep":"步骤 2","subjectHeading":"请选择科目","subjectIntro":"选择要复习的科目。","subjectGrammar":"N2语法","subjectName":"N2语法","subjectDescription":"新完全マスター · 第1–8课","chapterLabel":"第{n}课","grammarItems":"{n}个语法项目","questionCount":"题目","questionOf":"/","reminder":"语法提示","jumpLabel":"跳转至题目","jump":"跳转","viewScore":"查看成绩","saveProgress":"保存进度","dontKnow":"不知道","pausedEyebrow":"进度已保存","progressReviewEyebrow":"阶段性结果","progressReviewTitle":"阶段总结","scoreHeadline":"本次学习总结","scoreSubline":"查看各章节的详细成绩。","answerUnavailable":"暂无信息","chooseContinuation":"选择正确的后续句子","chooseGrammar":"选择正确的语法形式","wrongAnswer":"你的答案","notAnswered":"未作答","translation":"翻译","translationUnavailable":"暂未提供此语言的翻译。","whyTitle":"为什么这个答案正确？","whyContext":"该语法形式符合句子所表达的意思及关系。","yourAnswer":"你的答案","restartWarningTitle":"重新开始之前","restartWarningHeading":"当前进度将被删除。","restartWarningText":"如果不保存就重新开始，这些答案将会丢失，也不会保留本次学习的成绩总结。","restartSave":"保存并重新开始","restartDiscard":"不保存，直接重新开始","restartCancel":"取消","fiftyUsed":"50/50使用次数","unanswered":"未作答","notCounted":"不计为答错","returnQuiz":"返回测验","reviewTitle":"语法复习 · 第1–8课","reviewIntro":"开始测验前，请先复习全部八课的语法形式和用法。","referenceNote":"题目和选项中出现的语法形式。"},"zh-TW":{"pageTitle":"赤門会期末考試複習 · N2文法","brandTitle":"期末考試複習","brandSubtitle":"赤門会班 · 2026年12月9日","homeEyebrow":"2026年12月9日 · 期末考試","homeTitleA":"把日文變成","homeTitleB":"自己的實力。","homeLede":"學習、練習，一步一步進步。","metaGrammar":"文法複習","metaLanguages":"11種語言解說","metaHistory":"學習紀錄","stepOne":"步驟 1","languageHeading":"請選擇解說語言","languagePrompt":"題目和選項皆使用日文。","languageLabel":"解說語言","prepareHome":"下一步：選擇科目","savedHeading":"已儲存的學習紀錄","savedIntro":"儲存在此瀏覽器中的學習紀錄。","footerCourse":"赤門会 · 期末考試複習","creatorCredit":"製作：Kenta","homePandaCaption":"一起複習吧！","subjectStep":"步驟 2","subjectHeading":"請選擇科目","subjectIntro":"選擇想要複習的科目。","subjectGrammar":"N2文法","subjectName":"N2文法","subjectDescription":"新完全マスター · 第1–8課","chapterLabel":"第{n}課","grammarItems":"{n}個文法項目","questionCount":"題目","questionOf":"/","reminder":"文法提示","jumpLabel":"跳至題目","jump":"前往","viewScore":"查看成績","saveProgress":"儲存進度","dontKnow":"不知道","pausedEyebrow":"進度已儲存","progressReviewEyebrow":"階段性結果","progressReviewTitle":"階段總結","scoreHeadline":"本次學習總結","scoreSubline":"查看各課的詳細成績。","answerUnavailable":"暫無資料","chooseContinuation":"選擇正確的後續句子","chooseGrammar":"選擇正確的文法形式","wrongAnswer":"你的答案","notAnswered":"未作答","translation":"翻譯","translationUnavailable":"目前沒有此語言的翻譯。","whyTitle":"為什麼這個答案正確？","whyContext":"此文法形式符合句子所表達的意思與關係。","yourAnswer":"你的答案","restartWarningTitle":"重新開始之前","restartWarningHeading":"目前的進度將會被刪除。","restartWarningText":"若未儲存就重新開始，這些答案將會遺失，也不會保留本次學習的結果。","restartSave":"儲存並重新開始","restartDiscard":"不儲存，直接重新開始","restartCancel":"取消","fiftyUsed":"50/50使用次數","unanswered":"未作答","notCounted":"不列為答錯","returnQuiz":"返回測驗","reviewTitle":"文法複習 · 第1–8課","reviewIntro":"開始測驗前，請先複習全部八課的文法形式與用法。","referenceNote":"題目和選項中出現的文法形式。"},"ko":{"pageTitle":"赤門会 기말시험 대비 · N2 문법","brandTitle":"기말시험 대비","brandSubtitle":"赤門会 반 · 2026년 12월 9일","homeEyebrow":"2026년 12월 9일 · 기말시험","homeTitleA":"일본어를","homeTitleB":"나만의 실력으로.","homeLede":"배우고 연습하며 한 걸음씩 나아가요.","metaGrammar":"문법 복습","metaLanguages":"11개 언어 해설","metaHistory":"학습 기록","stepOne":"1단계","languageHeading":"해설 언어를 선택하세요","languagePrompt":"문제와 선택지는 일본어로 표시됩니다.","languageLabel":"해설 언어","prepareHome":"다음: 과목 선택","savedHeading":"저장된 학습 기록","savedIntro":"이 브라우저에 저장된 학습 기록입니다.","footerCourse":"赤門会 · 기말시험 대비","creatorCredit":"제작: Kenta","homePandaCaption":"함께 복습해요!","subjectStep":"2단계","subjectHeading":"과목을 선택하세요","subjectIntro":"복습할 과목을 선택하세요.","subjectGrammar":"N2 문법","subjectName":"N2 문법","subjectDescription":"新完全マスター · 1~8과","chapterLabel":"제{n}과","grammarItems":"문법 항목 {n}개","questionCount":"문제","questionOf":"/","reminder":"문법 정리","jumpLabel":"문제 번호로 이동","jump":"이동","viewScore":"결과 보기","saveProgress":"진행 상황 저장","dontKnow":"모르겠어요","pausedEyebrow":"진행 상황 저장됨","progressReviewEyebrow":"중간 결과","progressReviewTitle":"중간 학습 결과","scoreHeadline":"학습 결과 요약","scoreSubline":"각 과의 자세한 결과를 확인하세요.","answerUnavailable":"정보 없음","chooseContinuation":"문장에 이어질 알맞은 표현을 고르세요","chooseGrammar":"알맞은 문법 표현을 고르세요","wrongAnswer":"내 답","notAnswered":"미응답","translation":"번역","translationUnavailable":"이 언어의 번역은 아직 제공되지 않습니다.","whyTitle":"이 답이 맞는 이유","whyContext":"이 문법 표현은 문장에 담긴 의미와 관계에 가장 잘 맞습니다.","yourAnswer":"내 답","restartWarningTitle":"다시 시작하기 전에","restartWarningHeading":"현재 진행 상황이 삭제됩니다.","restartWarningText":"저장하지 않고 다시 시작하면 지금까지의 답변이 사라지고 이 세션의 결과도 남지 않습니다.","restartSave":"저장하고 다시 시작","restartDiscard":"저장하지 않고 다시 시작","restartCancel":"취소","fiftyUsed":"50/50 사용 횟수","unanswered":"미응답","notCounted":"오답으로 계산되지 않음","returnQuiz":"퀴즈로 돌아가기","reviewTitle":"문법 복습 · 1~8과","reviewIntro":"퀴즈를 시작하기 전에 8개 과의 문법 형태와 사용법을 복습하세요.","referenceNote":"문제와 선택지에 등장하는 문법 표현."},"es":{"pageTitle":"Repaso del examen final 赤門会 · Gramática N2","brandTitle":"Repaso del examen final","brandSubtitle":"Clase 赤門会 · 9 de diciembre de 2026","homeEyebrow":"9 de diciembre de 2026 · Examen final","homeTitleA":"Convierte el japonés","homeTitleB":"en tu propia fortaleza.","homeLede":"Aprende, practica y avanza paso a paso.","metaGrammar":"Repaso de gramática","metaLanguages":"Explicaciones en 11 idiomas","metaHistory":"Historial de estudio","stepOne":"PASO 1","languageHeading":"Elige el idioma de las explicaciones","languagePrompt":"Las preguntas y las opciones siguen estando en japonés.","languageLabel":"Idioma de las explicaciones","prepareHome":"Siguiente: elegir una materia","savedHeading":"Sesiones de estudio guardadas","savedIntro":"Tu historial de aprendizaje guardado en este navegador.","footerCourse":"赤門会 · Repaso del examen final","creatorCredit":"Creado por Kenta","homePandaCaption":"¡Vamos a repasar juntos!","subjectStep":"PASO 2","subjectHeading":"Elige una materia","subjectIntro":"Selecciona la materia que quieres repasar.","subjectGrammar":"Gramática N2","subjectName":"Gramática N2","subjectDescription":"Shin Kanzen Master · capítulos 1–8","chapterLabel":"Capítulo {n}","grammarItems":"{n} puntos gramaticales","questionCount":"Pregunta","questionOf":"de","reminder":"Recordatorio","jumpLabel":"Ir a la pregunta","jump":"Ir","viewScore":"Ver resultados","saveProgress":"Guardar el progreso","dontKnow":"No lo sé","pausedEyebrow":"PROGRESO GUARDADO","progressReviewEyebrow":"RESULTADOS PROVISIONALES","progressReviewTitle":"Resumen provisional","scoreHeadline":"Resumen de la sesión","scoreSubline":"Consulta tus resultados detallados por capítulo.","answerUnavailable":"No disponible","chooseContinuation":"Elige la continuación correcta de la frase","chooseGrammar":"Elige la forma gramatical correcta","wrongAnswer":"Tu respuesta","notAnswered":"Sin responder","translation":"Traducción","translationUnavailable":"La traducción a este idioma no está disponible.","whyTitle":"¿Por qué es correcta esta respuesta?","whyContext":"Esta estructura gramatical encaja con el significado y la relación expresados en la frase.","yourAnswer":"Tu respuesta","restartWarningTitle":"Antes de volver a empezar","restartWarningHeading":"Se eliminará tu progreso actual.","restartWarningText":"Si vuelves a empezar sin guardar, perderás estas respuestas y no tendrás un resumen de esta sesión.","restartSave":"Guardar y volver a empezar","restartDiscard":"Volver a empezar sin guardar","restartCancel":"Cancelar","fiftyUsed":"Usos del 50/50","unanswered":"Sin responder","notCounted":"No cuentan como errores","returnQuiz":"Volver al cuestionario","reviewTitle":"Repaso de gramática · capítulos 1–8","reviewIntro":"Repasa las estructuras gramaticales y sus usos en los ocho capítulos antes de empezar.","referenceNote":"Estructuras gramaticales que aparecen en las preguntas y opciones."},"it":{"pageTitle":"Ripasso dell'esame finale 赤門会 · Grammatica N2","brandTitle":"Ripasso dell'esame finale","brandSubtitle":"Classe 赤門会 · 9 dicembre 2026","homeEyebrow":"9 dicembre 2026 · Esame finale","homeTitleA":"Trasforma il giapponese","homeTitleB":"in una tua capacità.","homeLede":"Studia, esercitati e migliora un passo alla volta.","metaGrammar":"Ripasso di grammatica","metaLanguages":"Spiegazioni in 11 lingue","metaHistory":"Cronologia dello studio","stepOne":"PASSO 1","languageHeading":"Scegli la lingua delle spiegazioni","languagePrompt":"Le domande e le opzioni restano in giapponese.","languageLabel":"Lingua delle spiegazioni","prepareHome":"Avanti: scegli una materia","savedHeading":"Sessioni di studio salvate","savedIntro":"La cronologia di apprendimento salvata in questo browser.","footerCourse":"赤門会 · Ripasso dell'esame finale","creatorCredit":"Creato da Kenta","homePandaCaption":"Ripassiamo insieme!","subjectStep":"PASSO 2","subjectHeading":"Scegli una materia","subjectIntro":"Seleziona la materia da ripassare.","subjectGrammar":"Grammatica N2","subjectName":"Grammatica N2","subjectDescription":"Shin Kanzen Master · capitoli 1–8","chapterLabel":"Capitolo {n}","grammarItems":"{n} punti grammaticali","questionCount":"Domanda","questionOf":"di","reminder":"Promemoria","jumpLabel":"Vai alla domanda","jump":"Vai","viewScore":"Vedi i risultati","saveProgress":"Salva i progressi","dontKnow":"Non lo so","pausedEyebrow":"PROGRESSI SALVATI","progressReviewEyebrow":"RISULTATI PARZIALI","progressReviewTitle":"Riepilogo provvisorio","scoreHeadline":"Riepilogo della sessione","scoreSubline":"Consulta i risultati dettagliati per ogni capitolo.","answerUnavailable":"Non disponibile","chooseContinuation":"Scegli la continuazione corretta della frase","chooseGrammar":"Scegli la forma grammaticale corretta","wrongAnswer":"La tua risposta","notAnswered":"Senza risposta","translation":"Traduzione","translationUnavailable":"La traduzione in questa lingua non è disponibile.","whyTitle":"Perché questa risposta è corretta?","whyContext":"Questa struttura grammaticale corrisponde al significato e alla relazione espressi nella frase.","yourAnswer":"La tua risposta","restartWarningTitle":"Prima di ricominciare","restartWarningHeading":"I progressi attuali verranno eliminati.","restartWarningText":"Se ricominci senza salvare, queste risposte andranno perse e non avrai un riepilogo di questa sessione.","restartSave":"Salva e ricomincia","restartDiscard":"Ricomincia senza salvare","restartCancel":"Annulla","fiftyUsed":"Utilizzi del 50/50","unanswered":"Senza risposta","notCounted":"Non vengono conteggiate come errori","returnQuiz":"Torna al quiz","reviewTitle":"Ripasso di grammatica · capitoli 1–8","reviewIntro":"Prima di iniziare, ripassa le strutture grammaticali e i loro usi in tutti e otto i capitoli.","referenceNote":"Strutture grammaticali presenti nelle domande e nelle opzioni."},"ne":{"pageTitle":"赤門会 अन्तिम परीक्षाको तयारी · N2 व्याकरण","brandTitle":"अन्तिम परीक्षाको तयारी","brandSubtitle":"赤門会 कक्षा · ९ डिसेम्बर २०२६","homeEyebrow":"९ डिसेम्बर २०२६ · अन्तिम परीक्षा","homeTitleA":"जापानी भाषालाई","homeTitleB":"आफ्नो सीप बनाऔँ।","homeLede":"सिक्नुहोस्, अभ्यास गर्नुहोस् र बिस्तारै अगाडि बढ्नुहोस्।","metaGrammar":"व्याकरणको पुनरावृत्ति","metaLanguages":"११ भाषामा व्याख्या","metaHistory":"अध्ययन इतिहास","stepOne":"चरण १","languageHeading":"व्याख्याको भाषा छान्नुहोस्","languagePrompt":"प्रश्न र उत्तरका विकल्प जापानी भाषामै रहनेछन्।","languageLabel":"व्याख्याको भाषा","prepareHome":"अर्को: विषय छान्नुहोस्","savedHeading":"सुरक्षित गरिएका अध्ययन सत्रहरू","savedIntro":"यस ब्राउजरमा सुरक्षित गरिएको तपाईंको अध्ययन इतिहास।","footerCourse":"赤門会 · अन्तिम परीक्षाको तयारी","creatorCredit":"Kenta द्वारा तयार","homePandaCaption":"सँगै अभ्यास गरौँ!","subjectStep":"चरण २","subjectHeading":"विषय छान्नुहोस्","subjectIntro":"पुनरावृत्ति गर्न चाहेको विषय छान्नुहोस्।","subjectGrammar":"N2 व्याकरण","subjectName":"N2 व्याकरण","subjectDescription":"Shin Kanzen Master · पाठ १–८","chapterLabel":"पाठ {n}","grammarItems":"{n} व्याकरण बुँदाहरू","questionCount":"प्रश्न","questionOf":"मध्ये","reminder":"स्मरण","jumpLabel":"प्रश्नमा जानुहोस्","jump":"जानुहोस्","viewScore":"नतिजा हेर्नुहोस्","saveProgress":"प्रगति सुरक्षित गर्नुहोस्","dontKnow":"मलाई थाहा छैन","pausedEyebrow":"प्रगति सुरक्षित गरियो","progressReviewEyebrow":"अन्तरिम नतिजा","progressReviewTitle":"अन्तरिम सारांश","scoreHeadline":"अध्ययन सत्रको सारांश","scoreSubline":"प्रत्येक पाठको विस्तृत नतिजा हेर्नुहोस्।","answerUnavailable":"उपलब्ध छैन","chooseContinuation":"वाक्यको सही निरन्तरता छान्नुहोस्","chooseGrammar":"सही व्याकरणिक रूप छान्नुहोस्","wrongAnswer":"तपाईंको उत्तर","notAnswered":"उत्तर नदिइएको","translation":"अनुवाद","translationUnavailable":"यो भाषामा अनुवाद उपलब्ध छैन।","whyTitle":"यो उत्तर किन सही छ?","whyContext":"यो व्याकरणिक संरचना वाक्यमा व्यक्त अर्थ र सम्बन्धसँग मेल खान्छ।","yourAnswer":"तपाईंको उत्तर","restartWarningTitle":"फेरि सुरु गर्नुअघि","restartWarningHeading":"तपाईंको हालको प्रगति मेटिनेछ।","restartWarningText":"सुरक्षित नगरी फेरि सुरु गर्नुभयो भने यी उत्तरहरू हराउनेछन् र यस सत्रको नतिजा पनि रहनेछैन।","restartSave":"सुरक्षित गरेर फेरि सुरु गर्नुहोस्","restartDiscard":"सुरक्षित नगरी फेरि सुरु गर्नुहोस्","restartCancel":"रद्द गर्नुहोस्","fiftyUsed":"50/50 प्रयोगको संख्या","unanswered":"उत्तर नदिइएका","notCounted":"गलत उत्तरका रूपमा गणना हुँदैन","returnQuiz":"प्रश्नोत्तरीमा फर्कनुहोस्","reviewTitle":"व्याकरणको पुनरावृत्ति · पाठ १–८","reviewIntro":"सुरु गर्नुअघि सबै आठ पाठका व्याकरणिक रूप र प्रयोग दोहोर्‍याउनुहोस्।","referenceNote":"प्रश्न र विकल्पमा देखिने व्याकरणिक संरचनाहरू।"},"my":{"pageTitle":"赤門会 နောက်ဆုံးစာမေးပွဲ ပြင်ဆင်မှု · N2 သဒ္ဒါ","brandTitle":"နောက်ဆုံးစာမေးပွဲ ပြင်ဆင်မှု","brandSubtitle":"赤門会 အတန်း · ၂၀၂၆ ဒီဇင်ဘာ ၉ ရက်","homeEyebrow":"၂၀၂၆ ဒီဇင်ဘာ ၉ ရက် · နောက်ဆုံးစာမေးပွဲ","homeTitleA":"ဂျပန်ဘာသာကို","homeTitleB":"ကိုယ့်ရဲ့ အရည်အချင်းဖြစ်အောင်။","homeLede":"လေ့လာပါ၊ လေ့ကျင့်ပါ၊ တစ်ဆင့်ချင်း တိုးတက်ပါ။","metaGrammar":"သဒ္ဒါ ပြန်လည်လေ့လာခြင်း","metaLanguages":"ဘာသာစကား ၁၁ မျိုးဖြင့် ရှင်းလင်းချက်","metaHistory":"လေ့လာမှုမှတ်တမ်း","stepOne":"အဆင့် ၁","languageHeading":"ရှင်းလင်းချက်ဘာသာစကားကို ရွေးပါ","languagePrompt":"မေးခွန်းများနှင့် အဖြေရွေးချယ်စရာများကို ဂျပန်ဘာသာဖြင့်သာ ပြသပါမည်။","languageLabel":"ရှင်းလင်းချက်ဘာသာစကား","prepareHome":"နောက်တစ်ဆင့် - ဘာသာရပ်ရွေးရန်","savedHeading":"သိမ်းထားသော လေ့လာမှုအစီအစဉ်များ","savedIntro":"ဤဘရောက်ဆာတွင် သိမ်းဆည်းထားသော သင်၏လေ့လာမှုမှတ်တမ်း။","footerCourse":"赤門会 · နောက်ဆုံးစာမေးပွဲ ပြင်ဆင်မှု","creatorCredit":"Kenta မှ ဖန်တီးသည်","homePandaCaption":"အတူတူ ပြန်လေ့လာကြရအောင်။","subjectStep":"အဆင့် ၂","subjectHeading":"ဘာသာရပ်ကို ရွေးပါ","subjectIntro":"ပြန်လည်လေ့လာလိုသော ဘာသာရပ်ကို ရွေးပါ။","subjectGrammar":"N2 သဒ္ဒါ","subjectName":"N2 သဒ္ဒါ","subjectDescription":"Shin Kanzen Master · အခန်း ၁–၈","chapterLabel":"အခန်း {n}","grammarItems":"သဒ္ဒါအချက် {n} ခု","questionCount":"မေးခွန်း","questionOf":"ခုအနက်","reminder":"သတိပြုရန်","jumpLabel":"မေးခွန်းသို့ သွားရန်","jump":"သွားရန်","viewScore":"ရလဒ်ကြည့်ရန်","saveProgress":"တိုးတက်မှုကို သိမ်းဆည်းရန်","dontKnow":"မသိပါ","pausedEyebrow":"တိုးတက်မှုကို သိမ်းဆည်းပြီးပါပြီ","progressReviewEyebrow":"ယာယီရလဒ်","progressReviewTitle":"ယာယီအနှစ်ချုပ်","scoreHeadline":"လေ့လာမှုအစီအစဉ် အနှစ်ချုပ်","scoreSubline":"အခန်းတစ်ခန်းချင်းစီ၏ အသေးစိတ်ရလဒ်ကို ကြည့်ပါ။","answerUnavailable":"မရရှိနိုင်ပါ","chooseContinuation":"ဝါကျ၏ မှန်ကန်သော နောက်ဆက်တွဲကို ရွေးပါ","chooseGrammar":"မှန်ကန်သော သဒ္ဒါပုံစံကို ရွေးပါ","wrongAnswer":"သင်၏အဖြေ","notAnswered":"မဖြေဆိုရသေးပါ","translation":"ဘာသာပြန်ချက်","translationUnavailable":"ဤဘာသာစကားအတွက် ဘာသာပြန်ချက် မရရှိသေးပါ။","whyTitle":"ဤအဖြေသည် ဘာကြောင့် မှန်ကန်သနည်း။","whyContext":"ဤသဒ္ဒါပုံစံသည် ဝါကျတွင် ဖော်ပြထားသော အဓိပ္ပာယ်နှင့် ဆက်စပ်မှုနှင့် ကိုက်ညီသည်။","yourAnswer":"သင်၏အဖြေ","restartWarningTitle":"ပြန်လည်မစတင်မီ","restartWarningHeading":"လက်ရှိတိုးတက်မှုကို ဖျက်ပစ်မည်။","restartWarningText":"မသိမ်းဆည်းဘဲ ပြန်လည်စတင်ပါက ယခုအဖြေများ ပျောက်ဆုံးသွားပြီး ဤအစီအစဉ်၏ ရလဒ်အနှစ်ချုပ်လည်း မရှိတော့ပါ။","restartSave":"သိမ်းဆည်းပြီး ပြန်စရန်","restartDiscard":"မသိမ်းဘဲ ပြန်စရန်","restartCancel":"မလုပ်တော့ပါ","fiftyUsed":"50/50 အသုံးပြုမှုအကြိမ်ရေ","unanswered":"မဖြေဆိုရသေးသောမေးခွန်းများ","notCounted":"အမှားအဖြစ် မတွက်ပါ","returnQuiz":"မေးခွန်းစာမေးပွဲသို့ ပြန်သွားရန်","reviewTitle":"သဒ္ဒါ ပြန်လည်လေ့လာခြင်း · အခန်း ၁–၈","reviewIntro":"မစတင်မီ အခန်းရှစ်ခန်းလုံးရှိ သဒ္ဒါပုံစံများနှင့် အသုံးပြုပုံများကို ပြန်လည်လေ့လာပါ။","referenceNote":"မေးခွန်းနှင့် ရွေးချယ်စရာများတွင် ပါဝင်သော သဒ္ဒါပုံစံများ။"},"fr":{"pageTitle":"Révisions de l’examen final 赤門会 · Grammaire N2","brandTitle":"Révisions de l’examen final","brandSubtitle":"Classe 赤門会 · 9 décembre 2026","homeEyebrow":"9 décembre 2026 · Examen final","homeTitleA":"Fais du japonais","homeTitleB":"ta propre force.","homeLede":"Apprends, entraîne-toi et progresse pas à pas.","metaGrammar":"Révision de grammaire","metaLanguages":"Explications en 11 langues","metaHistory":"Historique des révisions","stepOne":"ÉTAPE 1","languageHeading":"Choisis la langue des explications","languagePrompt":"Les questions et les choix de réponse restent en japonais.","languageLabel":"Langue des explications","prepareHome":"Suivant : choisir une matière","savedHeading":"Sessions de révision enregistrées","savedIntro":"Ton historique d’apprentissage est enregistré dans ce navigateur.","footerCourse":"赤門会 · Révisions de l’examen final","creatorCredit":"Créé par Kenta","homePandaCaption":"Révisons ensemble !","subjectStep":"ÉTAPE 2","subjectHeading":"Choisis une matière","subjectIntro":"Sélectionne la matière que tu souhaites réviser.","subjectGrammar":"Grammaire","subjectName":"Grammaire N2","subjectDescription":"Shin Kanzen Master · chapitres 1 à 8","chapterLabel":"Chapitre {n}","grammarItems":"{n} points de grammaire","questionCount":"Question","questionOf":"sur","reminder":"Rappel","jumpLabel":"Aller à la question","jump":"Aller","viewScore":"Voir le bilan","saveProgress":"Sauvegarder la progression","dontKnow":"Je ne sais pas","pausedEyebrow":"PROGRESSION SAUVEGARDÉE","progressReviewEyebrow":"BILAN INTERMÉDIAIRE","progressReviewTitle":"Bilan provisoire","scoreHeadline":"Bilan de la session","scoreSubline":"Tes résultats détaillés, chapitre par chapitre.","answerUnavailable":"Non disponible","chooseContinuation":"Choisis la suite de la phrase","chooseGrammar":"Choisis la bonne réponse","wrongAnswer":"Ta réponse","notAnswered":"Sans réponse","translation":"Traduction","translationUnavailable":"La traduction n’est pas disponible dans cette langue.","whyTitle":"Pourquoi cette réponse est-elle correcte ?","whyContext":"Cette structure grammaticale correspond au sens et à la relation exprimés dans cette phrase.","yourAnswer":"Ta réponse","restartWarningTitle":"Avant de recommencer","restartWarningHeading":"Ta progression actuelle va être supprimée.","restartWarningText":"Si tu recommences sans sauvegarder, ces réponses seront perdues et tu n’auras pas de bilan pour cette session.","restartSave":"Sauvegarder et recommencer","restartDiscard":"Recommencer sans sauvegarder","restartCancel":"Annuler","fiftyUsed":"Utilisations du 50/50","unanswered":"Non répondues","notCounted":"Ne comptent pas comme des erreurs","returnQuiz":"Retour au quiz","reviewTitle":"Révision grammaticale · chapitres 1 à 8","reviewIntro":"Révise les formes grammaticales et leurs usages dans les huit chapitres avant de commencer.","referenceNote":"Formes grammaticales présentes dans les questions et les propositions."},"en":{"answerUnavailable":"Not available","chooseContinuation":"Choose the correct continuation of the sentence","chooseGrammar":"Choose the correct grammatical form","pausedEyebrow":"PROGRESS SAVED","progressReviewEyebrow":"PROGRESS RESULTS","progressReviewTitle":"Progress summary","subjectName":"N2 Grammar","viewScore":"View results","wrongAnswer":"Your answer","reviewTitle":"Grammar review · Chapters 1–8","reviewIntro":"Review the grammar forms and their uses across all eight chapters before starting.","referenceNote":"Grammar patterns appearing in the questions and answer choices."},"be":{"answerUnavailable":"Недаступна","chooseContinuation":"Выберы правільнае працягванне сказа","chooseGrammar":"Выберы правільную граматычную форму","pausedEyebrow":"ПРАГРЭС ЗАХАВАНЫ","progressReviewEyebrow":"ПРАМЕЖКАВЫЯ ВЫНІКІ","progressReviewTitle":"Прамежкавы вынік","subjectName":"Граматыка N2","viewScore":"Паглядзець вынікі","wrongAnswer":"Твой адказ","reviewTitle":"Паўтарэнне граматыкі · Раздзелы 1–8","reviewIntro":"Перад пачаткам паўтары граматычныя формы і іх ужыванне ва ўсіх васьмі раздзелах.","referenceNote":"Граматычныя формы, якія сустракаюцца ў пытаннях і варыянтах адказаў."}};
Object.entries(UI_PATCHES).forEach(([lang,translations])=>Object.assign(UI[lang],translations));
const UI_ACCESSIBILITY_PATCHES = {"vi":{"jumpInvalid":"Vui lòng nhập số từ 1 đến 100.","questionBankError":"Không thể tải bộ câu hỏi. Vui lòng tải lại trang."},"zh-CN":{"jumpInvalid":"请输入1到100之间的数字。","questionBankError":"题库无法使用，请重新加载页面。"},"zh-TW":{"jumpInvalid":"請輸入1到100之間的數字。","questionBankError":"題庫無法使用，請重新載入頁面。"},"ko":{"jumpInvalid":"1부터 100 사이의 숫자를 입력하세요.","questionBankError":"문제 은행을 불러올 수 없습니다. 페이지를 새로고침하세요."},"es":{"jumpInvalid":"Introduce un número del 1 al 100.","questionBankError":"No se puede cargar el banco de preguntas. Recarga la página."},"it":{"jumpInvalid":"Inserisci un numero da 1 a 100.","questionBankError":"La banca dati delle domande non è disponibile. Ricarica la pagina."},"ne":{"jumpInvalid":"कृपया १ देखि १०० सम्मको सङ्ख्या लेख्नुहोस्।","questionBankError":"प्रश्नहरूको सूची उपलब्ध छैन। कृपया पृष्ठ फेरि लोड गर्नुहोस्।"},"my":{"jumpInvalid":"၁ မှ ၁၀၀ အတွင်း နံပါတ်တစ်ခု ထည့်ပါ။","questionBankError":"မေးခွန်းစာရင်းကို ဖွင့်မရပါ။ စာမျက်နှာကို ပြန်ဖွင့်ပါ။"},"fr":{"jumpInvalid":"Entre un numéro entre 1 et 100.","questionBankError":"La banque de questions est indisponible. Recharge la page."},"en":{"jumpInvalid":"Enter a number from 1 to 100.","questionBankError":"The question bank is unavailable. Please reload the page."},"be":{"jumpInvalid":"Увядзі лік ад 1 да 100.","questionBankError":"Банк пытанняў недаступны. Калі ласка, перазагрузі старонку."}};
Object.entries(UI_ACCESSIBILITY_PATCHES).forEach(([lang,translations])=>Object.assign(UI[lang],translations));



// Runtime copy for dashboard missions, game alerts and mixed-mode results.
const APP_RUNTIME_COPY={
  "fr": {
    "level": "Niveau {level}",
    "dailyDoneReward": "Défi terminé · +{xp} XP gagnés",
    "dailyDone": "Défi terminé.",
    "dailyRemaining": "Encore {count} réponse(s) pour terminer ton défi.",
    "smartNoErrors": "Aucune erreur personnelle n’a encore été enregistrée. Termine une session avec quelques réponses incorrectes pour activer Smart Review.",
    "bossNotEnough": "Il n’y a pas assez de questions disponibles pour lancer le Boss.",
    "timedOut": "Temps écoulé",
    "bossDefeated": "Boss vaincu !",
    "battleFinished": "Combat terminé",
    "bossLabel": "Boss",
    "heartsLabel": "Cœurs",
    "bossVictoryReward": "+15 XP de défi",
    "bossNoVictoryReward": "Bonus de victoire non obtenu",
    "kanjiResultTitle": "Bilan de la session 漢字",
    "kanjiStepResults": "Résultats par étape",
    "n3PartialTitle": "N3 · Bilan provisoire",
    "n3FinalTitle": "N3 · Bilan de la session",
    "n3ChapterResults": "Résultats par chapitre",
    "bossPartialTitle": "Bilan provisoire du Boss mode",
    "bossFinalTitle": "Bilan du Boss mode",
    "bossSubjectResults": "Résultats par matière"
  },
  "en": {
    "level": "Level {level}",
    "dailyDoneReward": "Challenge complete · +{xp} XP earned",
    "dailyDone": "Challenge complete.",
    "dailyRemaining": "{count} more answer(s) to complete your challenge.",
    "smartNoErrors": "No personal mistakes have been recorded yet. Complete a session with a few incorrect answers to unlock Smart Review.",
    "bossNotEnough": "There are not enough questions available to start the Boss challenge.",
    "timedOut": "Time is up",
    "bossDefeated": "Boss defeated!",
    "battleFinished": "Battle finished",
    "bossLabel": "Boss",
    "heartsLabel": "Hearts",
    "bossVictoryReward": "+15 challenge XP",
    "bossNoVictoryReward": "Victory bonus not earned",
    "kanjiResultTitle": "漢字 session summary",
    "kanjiStepResults": "Results by step",
    "n3PartialTitle": "N3 · Interim results",
    "n3FinalTitle": "N3 · Session results",
    "n3ChapterResults": "Results by chapter",
    "bossPartialTitle": "Boss mode · Interim results",
    "bossFinalTitle": "Boss mode · Results",
    "bossSubjectResults": "Results by subject"
  },
  "vi": {
    "level": "Cấp độ {level}",
    "dailyDoneReward": "Hoàn thành thử thách · nhận +{xp} XP",
    "dailyDone": "Đã hoàn thành thử thách.",
    "dailyRemaining": "Còn {count} câu trả lời nữa để hoàn thành thử thách.",
    "smartNoErrors": "Chưa ghi nhận lỗi cá nhân nào. Hãy hoàn thành một buổi học với một vài câu trả lời sai để mở khóa Smart Review.",
    "bossNotEnough": "Không đủ câu hỏi để bắt đầu thử thách Boss.",
    "timedOut": "Hết giờ",
    "bossDefeated": "Đã đánh bại Boss!",
    "battleFinished": "Trận đấu kết thúc",
    "bossLabel": "Boss",
    "heartsLabel": "Tim",
    "bossVictoryReward": "+15 XP thử thách",
    "bossNoVictoryReward": "Chưa nhận được thưởng chiến thắng",
    "kanjiResultTitle": "Tổng kết buổi học 漢字",
    "kanjiStepResults": "Kết quả theo bước",
    "n3PartialTitle": "N3 · Kết quả tạm thời",
    "n3FinalTitle": "N3 · Tổng kết buổi học",
    "n3ChapterResults": "Kết quả theo bài",
    "bossPartialTitle": "Boss mode · Kết quả tạm thời",
    "bossFinalTitle": "Boss mode · Kết quả",
    "bossSubjectResults": "Kết quả theo môn"
  },
  "zh-CN": {
    "level": "等级 {level}",
    "dailyDoneReward": "挑战完成 · 获得 +{xp} XP",
    "dailyDone": "挑战已完成。",
    "dailyRemaining": "还需回答 {count} 题即可完成挑战。",
    "smartNoErrors": "目前还没有记录到个人错题。完成一次包含几道错题的练习，即可启用 Smart Review。",
    "bossNotEnough": "可用题目不足，无法开始 Boss 挑战。",
    "timedOut": "时间到",
    "bossDefeated": "击败 Boss！",
    "battleFinished": "战斗结束",
    "bossLabel": "Boss",
    "heartsLabel": "生命",
    "bossVictoryReward": "+15 挑战 XP",
    "bossNoVictoryReward": "未获得胜利奖励",
    "kanjiResultTitle": "漢字学习总结",
    "kanjiStepResults": "各阶段结果",
    "n3PartialTitle": "N3 · 阶段性结果",
    "n3FinalTitle": "N3 · 本次学习总结",
    "n3ChapterResults": "各课成绩",
    "bossPartialTitle": "Boss 模式 · 阶段性结果",
    "bossFinalTitle": "Boss 模式 · 结果",
    "bossSubjectResults": "各科目结果"
  },
  "zh-TW": {
    "level": "等級 {level}",
    "dailyDoneReward": "挑戰完成 · 獲得 +{xp} XP",
    "dailyDone": "挑戰已完成。",
    "dailyRemaining": "還需回答 {count} 題即可完成挑戰。",
    "smartNoErrors": "目前尚未記錄個人錯題。完成一場包含幾題錯題的練習，即可啟用 Smart Review。",
    "bossNotEnough": "可用題目不足，無法開始 Boss 挑戰。",
    "timedOut": "時間到",
    "bossDefeated": "擊敗 Boss！",
    "battleFinished": "戰鬥結束",
    "bossLabel": "Boss",
    "heartsLabel": "生命",
    "bossVictoryReward": "+15 挑戰 XP",
    "bossNoVictoryReward": "未獲得勝利獎勵",
    "kanjiResultTitle": "漢字學習總結",
    "kanjiStepResults": "各階段結果",
    "n3PartialTitle": "N3 · 階段性結果",
    "n3FinalTitle": "N3 · 本次學習總結",
    "n3ChapterResults": "各課成績",
    "bossPartialTitle": "Boss 模式 · 階段性結果",
    "bossFinalTitle": "Boss 模式 · 結果",
    "bossSubjectResults": "各科目結果"
  },
  "ko": {
    "level": "레벨 {level}",
    "dailyDoneReward": "도전 완료 · +{xp} XP 획득",
    "dailyDone": "도전을 완료했습니다.",
    "dailyRemaining": "도전을 완료하려면 {count}개 답변이 더 필요합니다.",
    "smartNoErrors": "아직 기록된 개인 오답이 없습니다. 몇 문제를 틀린 학습 세션을 완료하면 Smart Review가 활성화됩니다.",
    "bossNotEnough": "Boss 도전을 시작하기에 문제가 부족합니다.",
    "timedOut": "시간 종료",
    "bossDefeated": "Boss를 물리쳤습니다!",
    "battleFinished": "전투 종료",
    "bossLabel": "Boss",
    "heartsLabel": "하트",
    "bossVictoryReward": "도전 보너스 +15 XP",
    "bossNoVictoryReward": "승리 보너스를 획득하지 못했습니다",
    "kanjiResultTitle": "漢字 학습 결과",
    "kanjiStepResults": "단계별 결과",
    "n3PartialTitle": "N3 · 중간 결과",
    "n3FinalTitle": "N3 · 학습 결과",
    "n3ChapterResults": "과별 결과",
    "bossPartialTitle": "Boss 모드 · 중간 결과",
    "bossFinalTitle": "Boss 모드 · 결과",
    "bossSubjectResults": "과목별 결과"
  },
  "es": {
    "level": "Nivel {level}",
    "dailyDoneReward": "Reto completado · +{xp} XP obtenidos",
    "dailyDone": "Reto completado.",
    "dailyRemaining": "Te faltan {count} respuesta(s) para completar el reto.",
    "smartNoErrors": "Todavía no se han registrado errores personales. Completa una sesión con algunas respuestas incorrectas para activar Smart Review.",
    "bossNotEnough": "No hay suficientes preguntas para iniciar el reto del Boss.",
    "timedOut": "Se acabó el tiempo",
    "bossDefeated": "¡Boss derrotado!",
    "battleFinished": "Combate terminado",
    "bossLabel": "Boss",
    "heartsLabel": "Corazones",
    "bossVictoryReward": "+15 XP de desafío",
    "bossNoVictoryReward": "No se obtuvo la bonificación por victoria",
    "kanjiResultTitle": "Resumen de la sesión 漢字",
    "kanjiStepResults": "Resultados por etapa",
    "n3PartialTitle": "N3 · Resultados provisionales",
    "n3FinalTitle": "N3 · Resumen de la sesión",
    "n3ChapterResults": "Resultados por capítulo",
    "bossPartialTitle": "Boss mode · Resultados provisionales",
    "bossFinalTitle": "Boss mode · Resultados",
    "bossSubjectResults": "Resultados por materia"
  },
  "it": {
    "level": "Livello {level}",
    "dailyDoneReward": "Sfida completata · +{xp} XP ottenuti",
    "dailyDone": "Sfida completata.",
    "dailyRemaining": "Ti mancano {count} risposte per completare la sfida.",
    "smartNoErrors": "Non sono ancora stati registrati errori personali. Completa una sessione con alcune risposte errate per attivare Smart Review.",
    "bossNotEnough": "Non ci sono abbastanza domande per avviare la sfida Boss.",
    "timedOut": "Tempo scaduto",
    "bossDefeated": "Boss sconfitto!",
    "battleFinished": "Combattimento terminato",
    "bossLabel": "Boss",
    "heartsLabel": "Cuori",
    "bossVictoryReward": "+15 XP sfida",
    "bossNoVictoryReward": "Bonus vittoria non ottenuto",
    "kanjiResultTitle": "Riepilogo della sessione 漢字",
    "kanjiStepResults": "Risultati per fase",
    "n3PartialTitle": "N3 · Risultati provvisori",
    "n3FinalTitle": "N3 · Riepilogo della sessione",
    "n3ChapterResults": "Risultati per capitolo",
    "bossPartialTitle": "Boss mode · Risultati provvisori",
    "bossFinalTitle": "Boss mode · Risultati",
    "bossSubjectResults": "Risultati per materia"
  },
  "ne": {
    "level": "स्तर {level}",
    "dailyDoneReward": "चुनौती पूरा भयो · +{xp} XP प्राप्त",
    "dailyDone": "चुनौती पूरा भयो।",
    "dailyRemaining": "चुनौती पूरा गर्न अझै {count} उत्तर चाहिन्छ।",
    "smartNoErrors": "अहिलेसम्म व्यक्तिगत गल्तीहरू रेकर्ड भएका छैनन्। Smart Review खोल्न केही गलत उत्तरसहितको अभ्यास सत्र पूरा गर्नुहोस्।",
    "bossNotEnough": "Boss चुनौती सुरु गर्न पर्याप्त प्रश्नहरू उपलब्ध छैनन्।",
    "timedOut": "समय सकियो",
    "bossDefeated": "Boss पराजित भयो!",
    "battleFinished": "लडाइँ समाप्त भयो",
    "bossLabel": "Boss",
    "heartsLabel": "मुटु",
    "bossVictoryReward": "+15 चुनौती XP",
    "bossNoVictoryReward": "जितको बोनस प्राप्त भएन",
    "kanjiResultTitle": "漢字 अध्ययन सत्रको सारांश",
    "kanjiStepResults": "चरणअनुसार नतिजा",
    "n3PartialTitle": "N3 · अन्तरिम नतिजा",
    "n3FinalTitle": "N3 · अध्ययन सत्रको नतिजा",
    "n3ChapterResults": "पाठअनुसार नतिजा",
    "bossPartialTitle": "Boss मोड · अन्तरिम नतिजा",
    "bossFinalTitle": "Boss मोड · नतिजा",
    "bossSubjectResults": "विषयअनुसार नतिजा"
  },
  "my": {
    "level": "အဆင့် {level}",
    "dailyDoneReward": "စိန်ခေါ်မှု ပြီးဆုံးပါပြီ · +{xp} XP ရရှိ",
    "dailyDone": "စိန်ခေါ်မှု ပြီးဆုံးပါပြီ။",
    "dailyRemaining": "စိန်ခေါ်မှု ပြီးဆုံးရန် အဖြေ {count} ခု ထပ်လိုပါသည်။",
    "smartNoErrors": "ကိုယ်ပိုင်အမှားများကို မမှတ်တမ်းတင်ရသေးပါ။ Smart Review ကို ဖွင့်ရန် အဖြေမှားအချို့ပါဝင်သော လေ့ကျင့်မှုတစ်ခုကို ပြီးဆုံးပါ။",
    "bossNotEnough": "Boss စိန်ခေါ်မှု စတင်ရန် မေးခွန်း မလုံလောက်ပါ။",
    "timedOut": "အချိန်ကုန်သွားပါပြီ",
    "bossDefeated": "Boss ကို အနိုင်ယူပြီးပါပြီ!",
    "battleFinished": "တိုက်ပွဲပြီးဆုံးပါပြီ",
    "bossLabel": "Boss",
    "heartsLabel": "အသက်",
    "bossVictoryReward": "+15 စိန်ခေါ်မှု XP",
    "bossNoVictoryReward": "အနိုင်ရဆု မရရှိပါ",
    "kanjiResultTitle": "漢字 လေ့လာမှုအနှစ်ချုပ်",
    "kanjiStepResults": "အဆင့်အလိုက်ရလဒ်",
    "n3PartialTitle": "N3 · ကြားဖြတ်ရလဒ်",
    "n3FinalTitle": "N3 · လေ့လာမှုအနှစ်ချုပ်",
    "n3ChapterResults": "အခန်းအလိုက်ရလဒ်",
    "bossPartialTitle": "Boss မုဒ် · ကြားဖြတ်ရလဒ်",
    "bossFinalTitle": "Boss မုဒ် · ရလဒ်",
    "bossSubjectResults": "ဘာသာရပ်အလိုက်ရလဒ်"
  },
  "be": {
    "level": "Узровень {level}",
    "dailyDoneReward": "Заданне выканана · атрымана +{xp} XP",
    "dailyDone": "Заданне выканана.",
    "dailyRemaining": "Каб выканаць заданне, трэба адказаць яшчэ на {count} пытанняў.",
    "smartNoErrors": "Асабістыя памылкі пакуль не запісаныя. Каб адкрыць Smart Review, завяршы сесію з некалькімі няправільнымі адказамі.",
    "bossNotEnough": "Недастаткова пытанняў, каб пачаць выпрабаванне з Босам.",
    "timedOut": "Час скончыўся",
    "bossDefeated": "Бос пераможаны!",
    "battleFinished": "Бітва завершана",
    "bossLabel": "Бос",
    "heartsLabel": "Жыцці",
    "bossVictoryReward": "+15 XP за выпрабаванне",
    "bossNoVictoryReward": "Бонус за перамогу не атрыманы",
    "kanjiResultTitle": "Вынік занятку 漢字",
    "kanjiStepResults": "Вынікі па этапах",
    "n3PartialTitle": "N3 · Прамежкавыя вынікі",
    "n3FinalTitle": "N3 · Вынік занятку",
    "n3ChapterResults": "Вынікі па раздзелах",
    "bossPartialTitle": "Рэжым Боса · Прамежкавыя вынікі",
    "bossFinalTitle": "Рэжым Боса · Вынікі",
    "bossSubjectResults": "Вынікі па прадметах"
  }
};
function appCopy(key,values={}){
 const language=APP_RUNTIME_COPY[state.lang]||APP_RUNTIME_COPY.en;
 const template=language[key]||APP_RUNTIME_COPY.en[key]||key;
 return String(template).replace(/\{(\w+)\}/g,(_,name)=>String(values[name]??""));
}
$("report-question-btn")?.addEventListener("click",reportCurrentQuestion);
$("question-repeat-link")?.addEventListener("click",()=>{const actions=$("question-repeat-actions"),link=$("question-repeat-link");if(!actions||!link)return;const expanded=actions.classList.toggle("hidden")===false;link.setAttribute("aria-expanded",String(expanded));});
$("question-repeat-never")?.addEventListener("click",()=>{renderRepeatQuestionCopy();$("repeat-question-reason")?.classList.remove("hidden");$("repeat-question-reason")?.setAttribute("aria-hidden","false");});
$("repeat-question-cancel")?.addEventListener("click",closeRepeatQuestionReason);
document.querySelectorAll("[data-repeat-reason]").forEach(button=>button.addEventListener("click",()=>handleNeverShowQuestion(button.dataset.repeatReason)));
$("dashboard-language-select").value=localStorage.getItem(LANGUAGE_PREF_KEY)||"fr";
setExperienceMode(getExperienceMode());
translateUi();
migrateLegacySave();
initializeQuestionHistory();

renderReview();
renderSaves();
screen(!localStorage.getItem(LANGUAGE_PREF_KEY)?"onboarding-language":(!player.setupComplete?"onboarding-intro":"dashboard"));
renderDashboard();
renderTraining();
console.info("赤門会 N2 grammar practice ready",DATA.questions.length,"questions");


})();



// UPDATE-01: persist and resume the active learning session across an explicit app reload.
window.addEventListener("app-update-before-reload",()=>{
  try{
    if(state&&state.sessionId&&(document.getElementById("screen-quiz")?.classList.contains("active")||document.getElementById("screen-pause")?.classList.contains("active"))){
      saveSession();
      sessionStorage.setItem("akamonkai-update-resume",JSON.stringify({kind:"main",id:state.sessionId}));
    }
  }catch(error){console.warn("[UPDATE-01] Could not save the active N2 session",error);}
});
window.addEventListener("load",()=>{
  let pending=null;
  try{pending=JSON.parse(sessionStorage.getItem("akamonkai-update-resume")||"null");}catch(error){}
  if(!pending)return;
  try{sessionStorage.removeItem("akamonkai-update-resume");}catch(error){}
  if(pending.kind==="main"&&pending.id)resumeSession(pending.id);
  else if(pending.kind==="n3"&&pending.id)window.N3Study?.resumeSession(pending.id);
  else if(pending.kind==="kanji"&&pending.id)window.KanjiStudy?.resumeSession(pending.id);
},{once:true});
