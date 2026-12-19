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
const PANDA_LINES={
  vi:{
    neutral:["Sẵn sàng thử sức chưa?","Câu này có đúng trình độ của bạn không nhỉ?","Cùng xem bạn xử lý câu này thế nào nhé!","Bình tĩnh nào, đọc kỹ một chút nhé.","Bạn có cảm giác về câu này không?","Thử thách tiếp theo đây!","Mình tin bạn làm được!","Nào, tập trung nào!"],
    thinking:["Hãy nhìn vào phần đứng trước chỗ trống nhé.","Từ nối này đang chỉ quan hệ gì?","Đọc cả câu rồi mới chọn nhé.","Có manh mối ngay trong ngữ cảnh đấy.","Thử loại những đáp án không hợp nghĩa.","Đừng vội, hãy kiểm tra sắc thái.","Hãy để ý thời điểm của hành động.","Nghĩ xem câu đang bổ sung hay đối lập nhé."],
    happy:["Chính xác! Bạn làm tốt lắm!","Đúng rồi, tuyệt vời!","Quá chuẩn!","Bạn bắt đúng sắc thái rồi!","Một câu rất đẹp!","Tuyệt! Tiếp tục phát huy nhé.","Mình biết bạn làm được mà!","Bạn xứng đáng tự hào về câu trả lời này!"],
    sad:["Câu này không dễ chút nào!","Ôi, đáp án này hơi đánh lừa đấy.","Không sao, mình cùng xem lại nhé.","Lần sau bạn sẽ nhận ra dấu hiệu này.","Sai một câu cũng là một cách học.","Câu này khá hóc búa!","Đừng nản, cứ tiếp tục nhé.","Hãy xem vì sao đáp án kia phù hợp hơn."],
    focus:["Đã thu hẹp còn hai lựa chọn!","Giờ hãy so sánh sắc thái nhé.","Bạn đã tiến gần hơn rồi.","Còn một bước suy luận nữa thôi.","Tập trung vào phần ngữ pháp nhé.","Hai đáp án này khác nhau ở điểm nào?","Bạn đang tiến bộ từng bước!","Sắp tìm ra rồi!"],
    skip:["Không sao, cùng xem đáp án nhé.","Bỏ qua cũng là một lựa chọn học tập.","Mình sẽ giải thích câu này cho bạn.","Đừng lo, ta học từ câu này nhé.","Câu tiếp theo đang chờ bạn!","Không biết cũng không sao đâu."]
  },
  "zh-CN":{
    neutral:["准备好挑战这一题了吗？","这道题你有把握吗？","来看看你能不能拿下这一题！","别着急，先仔细读一遍。","这题会不会正好难住你呢？","下一道挑战来啦！","我相信你可以的！","集中精神，我们开始吧！"],
    thinking:["先看看空格前面的部分。","这个连接形式表达了什么关系？","读完整句话再选择吧。","语境里藏着提示哦。","试着排除意思不合适的选项。","别急，注意语气和细微差别。","想想动作发生的时间。","看看句子是在补充还是对比。"],
    happy:["答对啦！太棒了！","完全正确！","漂亮的一题！","你抓住语感了！","这题答得真好！","太厉害了，继续加油！","我就知道你可以！","这道题答得很出色！"],
    sad:["这题可不简单！","哎呀，这个选项有点迷惑性。","没关系，我们一起看看。","下次你就能认出这个线索了。","答错也是学习的一部分。","这题确实有点难！","别灰心，继续努力。","看看另一个答案为什么更合适。"],
    focus:["现在只剩两个选项了！","比较一下它们的语气吧。","你已经更接近答案了。","再推理一步就好。","把注意力放在语法上。","这两个选项的区别是什么？","继续保持这个节奏！","快找到答案啦！"],
    skip:["没关系，我们一起看答案。","跳过也是一种学习方式。","让我给你解释这一题吧。","别担心，从这一题继续学习。","下一题还在等你！","不知道也没关系。"]
  },
  "zh-TW":{
    neutral:["準備好挑戰這一題了嗎？","這題你有把握嗎？","來看看你能不能解開這一題！","別急，先仔細讀一遍。","這題會不會剛好難倒你呢？","下一個挑戰來囉！","我相信你做得到！","集中精神，我們開始吧！"],
    thinking:["先看看空格前面的部分。","這個連接形式表達什麼關係？","讀完整個句子再選吧。","語境裡藏著線索喔。","試著排除意思不合的選項。","別急，注意語氣和細微差異。","想想動作發生的時間。","看看句子是在補充還是在對比。"],
    happy:["答對了！太棒了！","完全正確！","漂亮的一題！","你抓到語感了！","這題答得真好！","太厲害了，繼續加油！","我就知道你可以！","這題答得非常出色！"],
    sad:["這題可不簡單！","哎呀，這個選項有點會騙人。","沒關係，我們一起看看。","下次你就能認出這個線索了。","答錯也是學習的一部分。","這題真的有點難！","別灰心，繼續努力。","看看另一個答案為什麼更合適。"],
    focus:["現在只剩兩個選項了！","比較一下它們的語氣吧。","你已經更接近答案了。","再推理一步就好。","把注意力放在文法上。","這兩個選項差在哪裡呢？","繼續保持這個節奏！","快找到答案囉！"],
    skip:["沒關係，我們一起看答案。","跳過也是一種學習方式。","讓我來解釋這一題吧。","別擔心，從這題繼續學習。","下一題還在等你！","不知道也沒關係。"]
  },
  ko:{
    neutral:["이 문제에 도전할 준비 됐나요?","이 문제, 실력으로 풀 수 있겠어요?","어떻게 풀지 한번 볼까요?","서두르지 말고 차근차근 읽어요.","이번 문제는 조금 어려울지도 몰라요.","다음 도전이 왔어요!","당신이라면 할 수 있어요!","자, 집중해 볼까요?"],
    thinking:["빈칸 앞부분을 먼저 살펴보세요.","이 연결 표현은 어떤 관계를 나타낼까요?","문장 전체를 읽고 선택하세요.","문맥 속에 단서가 숨어 있어요.","의미가 맞지 않는 선택지를 지워 보세요.","서두르지 말고 뉘앙스를 살펴보세요.","동작이 일어나는 시점을 생각해 보세요.","문장이 추가인지 대조인지 살펴보세요."],
    happy:["정답이에요! 정말 잘했어요!","완벽해요!","멋진 답이에요!","문형의 뉘앙스를 잘 잡았어요!","아주 훌륭해요!","대단해요, 계속 가 봐요!","역시 해낼 줄 알았어요!","정말 뿌듯한 답이에요!"],
    sad:["이 문제 쉽지 않았어요!","앗, 꽤 헷갈리는 선택지였어요.","괜찮아요, 함께 살펴봐요.","다음에는 이 단서를 알아챌 거예요.","틀리는 것도 배움의 일부예요.","이번 문제는 꽤 까다로웠어요!","기운 내고 다음으로 가요.","다른 답이 왜 더 맞는지 확인해 봐요."],
    focus:["이제 두 개로 좁혀졌어요!","뉘앙스를 비교해 보세요.","정답에 한 걸음 가까워졌어요.","한 번만 더 생각해 봐요.","문법 표현에 집중하세요.","두 선택지는 무엇이 다를까요?","한 걸음씩 실력이 늘고 있어요!","거의 다 왔어요!"],
    skip:["괜찮아요, 함께 정답을 살펴봐요.","건너뛰는 것도 학습 방법이에요.","이 문제를 설명해 드릴게요.","걱정하지 말고 여기서 배워 봐요.","다음 문제가 기다리고 있어요!","모르겠어도 괜찮아요."]
  },
  es:{
    neutral:["¿Preparado para este reto?","¿Estás al nivel de esta pregunta?","A ver cómo te desenvuelves con esta.","Sin prisa: léela con atención.","Esta quizá sea un poco difícil…","¡Aquí llega el siguiente desafío!","¡Confío en ti!","Vamos, concéntrate un poquito."],
    thinking:["Fíjate primero en lo que aparece antes del hueco.","¿Qué relación expresa esta conexión?","Lee la frase completa antes de elegir.","La pista está escondida en el contexto.","Prueba a descartar las opciones que no encajan.","No te precipites: observa el matiz.","Piensa en el momento en que ocurre la acción.","¿La frase añade información o establece un contraste?"],
    happy:["¡Correcto! ¡Muy bien!","¡Exactamente!","¡Qué buena respuesta!","Has captado el matiz.","¡Una respuesta impecable!","¡Genial, sigue así!","¡Sabía que podías!","¡Puedes sentirte orgulloso de esta respuesta!"],
    sad:["¡Esta no era nada fácil!","Vaya, esa opción era engañosa.","No pasa nada, vamos a revisarla.","La próxima vez reconocerás esta pista.","Equivocarse también forma parte del aprendizaje.","¡Esta sí que tenía truco!","Ánimo, sigue adelante.","Veamos por qué la otra opción encaja mejor."],
    focus:["¡Ya solo quedan dos opciones!","Compara sus matices.","Estás más cerca de la respuesta.","Solo falta un último razonamiento.","Concéntrate en la estructura gramatical.","¿En qué se diferencian estas dos opciones?","¡Vas avanzando paso a paso!","¡Ya casi lo tienes!"],
    skip:["No pasa nada, veamos juntos la respuesta.","Saltar una pregunta también es válido.","Te explico esta pregunta.","No te preocupes: aprendamos de ella.","¡La siguiente pregunta te espera!","No saberlo está bien."]
  },
  it:{
    neutral:["Pronto per questa sfida?","Sei all'altezza di questa domanda?","Vediamo come te la cavi con questa.","Con calma: leggila bene.","Questa potrebbe essere un po' difficile…","Ecco la prossima sfida!","Credo in te!","Forza, concentrati un attimo."],
    thinking:["Guarda prima la parte che precede lo spazio.","Che rapporto esprime questa connessione?","Leggi tutta la frase prima di scegliere.","L'indizio è nascosto nel contesto.","Prova a eliminare le opzioni che non tornano.","Non avere fretta: osserva la sfumatura.","Pensa al momento in cui avviene l'azione.","La frase aggiunge un'informazione o crea un contrasto?"],
    happy:["Esatto! Ben fatto!","Proprio così!","Ottima risposta!","Hai colto la sfumatura!","Una risposta perfetta!","Fantastico, continua così!","Sapevo che ce l'avresti fatta!","Puoi essere fiero di questa risposta!"],
    sad:["Questa non era per niente facile!","Ops, quell'opzione era ingannevole.","Non importa, rivediamola insieme.","La prossima volta riconoscerai l'indizio.","Anche gli errori fanno parte dello studio.","Questa era proprio insidiosa!","Coraggio, vai avanti.","Vediamo perché l'altra risposta è più adatta."],
    focus:["Ora restano solo due opzioni!","Confronta le loro sfumature.","Sei più vicino alla risposta.","Manca solo un ultimo ragionamento.","Concentrati sulla struttura grammaticale.","Qual è la differenza tra queste due opzioni?","Stai facendo progressi, passo dopo passo!","Ci sei quasi!"],
    skip:["Non importa, guardiamo insieme la risposta.","Saltare una domanda va bene.","Ti spiego questa domanda.","Non preoccuparti, impariamo da questa.","La prossima domanda ti aspetta!","Non sapere la risposta va bene."]
  },
  ne:{
    neutral:["यो प्रश्नका लागि तयार हुनुहुन्छ?","के तपाईं यो प्रश्नको स्तरमा हुनुहुन्छ?","यो प्रश्न कसरी हल गर्नुहुन्छ, हेरौँ।","हतार नगरी ध्यान दिएर पढ्नुहोस्।","यो अलि गाह्रो हुन सक्छ…","अर्को चुनौती आयो!","मलाई तपाईंमाथि विश्वास छ!","ल, ध्यान केन्द्रित गरौँ।"],
    thinking:["खाली ठाउँअघिको भाग पहिले हेर्नुहोस्।","यो जोड्ने रूपले कस्तो सम्बन्ध देखाउँछ?","छान्नुअघि पूरा वाक्य पढ्नुहोस्।","संकेत वाक्यको सन्दर्भमै छ।","अर्थ नमिल्ने विकल्प हटाएर हेर्नुहोस्।","हतार नगर्नुहोस्, सूक्ष्म अर्थ हेर्नुहोस्।","कार्य कहिले हुन्छ भन्ने सोच्नुहोस्।","वाक्यले थपेको हो कि तुलना गरेको हो, हेर्नुहोस्।"],
    happy:["सही उत्तर! धेरै राम्रो!","एकदम ठीक!","उत्कृष्ट उत्तर!","तपाईंले सूक्ष्म अर्थ बुझ्नुभयो!","धेरै राम्रो गर्नुभयो!","शानदार, यसरी नै अघि बढ्नुहोस्!","तपाईंले सक्नुहुन्छ भन्ने थाहा थियो!","तपाईंले उत्कृष्ट उत्तर दिनुभयो!"],
    sad:["यो प्रश्न सजिलो थिएन!","अहो, त्यो विकल्प झुक्याउने खालको थियो।","केही छैन, सँगै हेरौँ।","अर्को पटक यो संकेत चिन्नुहुनेछ।","गल्ती पनि सिकाइको भाग हो।","यो प्रश्न अलि जटिल थियो!","निराश नहुनुहोस्, अघि बढ्नुहोस्।","अर्को उत्तर किन उपयुक्त छ हेरौँ।"],
    focus:["अब दुईवटा विकल्प मात्र बाँकी छन्!","तिनको अर्थ तुलना गर्नुहोस्।","तपाईं उत्तरको नजिक पुग्नुभयो।","अझ एक पटक सोच्नुहोस्।","व्याकरणमा ध्यान दिनुहोस्।","यी दुई विकल्पमा के फरक छ?","तपाईंको प्रगति स्पष्ट देखिन्छ!","उत्तर भेटिनै लाग्यो!"],
    skip:["केही छैन, सँगै उत्तर हेरौँ।","प्रश्न छोड्नु पनि ठीक छ।","म यो प्रश्न बुझाइदिन्छु।","चिन्ता नगर्नुहोस्, यसबाट सिकौँ।","अर्को प्रश्नले पर्खिरहेको छ!","थाहा नभए पनि ठीक छ।"]
  },
  my:{
    neutral:["ဒီမေးခွန်းကို စမ်းဖြေဖို့ အဆင်သင့်ပဲလား။","ဒီမေးခွန်းက သင့်အဆင့်နဲ့ ကိုက်ညီသလား။","ဒီတစ်ခုကို ဘယ်လိုဖြေမလဲ ကြည့်ရအောင်။","အလျင်မလိုပါနဲ့၊ သေချာဖတ်ပါ။","ဒီမေးခွန်းက နည်းနည်းခက်နိုင်တယ်နော်။","နောက်ထပ် စိန်ခေါ်မှုလာပြီ။","သင်လုပ်နိုင်မယ်လို့ ယုံကြည်တယ်။","ကဲ၊ အာရုံစိုက်ကြရအောင်။"],
    thinking:["ကွက်လပ်မတိုင်ခင် အပိုင်းကို အရင်ကြည့်ပါ။","ဒီဆက်စပ်ပုံစံက ဘယ်လိုဆက်နွယ်မှုကို ပြသသလဲ။","မရွေးခင် ဝါကျတစ်ခုလုံးကို ဖတ်ပါ။","အရိပ်အမြွက်က အကြောင်းအရာထဲမှာ ရှိနေတယ်။","အဓိပ္ပာယ်မကိုက်တဲ့ အဖြေတွေကို ဖယ်ကြည့်ပါ။","မလောပါနဲ့၊ အဓိပ္ပာယ်ကွဲပြားမှုကို သတိပြုပါ။","လုပ်ဆောင်မှု ဖြစ်ပွားတဲ့အချိန်ကို စဉ်းစားပါ။","ဝါကျက ထပ်ဖြည့်တာလား၊ နှိုင်းယှဉ်တာလား ကြည့်ပါ။"],
    happy:["မှန်ပါတယ်! အရမ်းကောင်းတယ်။","တိတိကျကျ မှန်ပါတယ်။","အဖြေကောင်းပါပဲ။","သဒ္ဒါရဲ့ အဓိပ္ပာယ်ကွဲပြားမှုကို ဖမ်းမိတယ်။","အလွန်ကောင်းပါတယ်။","အံ့ဩစရာပဲ၊ ဆက်ကြိုးစားပါ။","သင်လုပ်နိုင်မယ်လို့ သိနေတယ်။","ဒီအဖြေက တကယ်ကောင်းပါတယ်။"],
    sad:["ဒီမေးခွန်းက မလွယ်ဘူးနော်။","အဲဒီရွေးချယ်မှုက လှည့်စားတတ်တယ်။","ကိစ္စမရှိပါဘူး၊ အတူပြန်ကြည့်ရအောင်။","နောက်တစ်ခါ ဒီအရိပ်အမြွက်ကို သိလာမယ်။","မှားတာလည်း သင်ယူမှုရဲ့ အစိတ်အပိုင်းပါ။","ဒီတစ်ခုက တကယ်ခက်တယ်။","စိတ်ဓာတ်မကျပါနဲ့၊ ဆက်သွားပါ။","အခြားအဖြေက ဘာကြောင့် ပိုသင့်တော်လဲ ကြည့်ရအောင်။"],
    focus:["အခု ရွေးချယ်စရာ နှစ်ခုပဲ ကျန်တော့တယ်။","သူတို့ရဲ့ အဓိပ္ပာယ်ကွာခြားချက်ကို နှိုင်းယှဉ်ပါ။","အဖြေနဲ့ ပိုနီးလာပြီ။","နောက်တစ်ဆင့်ပဲ စဉ်းစားပါ။","သဒ္ဒါပုံစံကို အာရုံစိုက်ပါ။","ဒီနှစ်ခု ဘာကွာသလဲ။","တစ်ဆင့်ချင်း တိုးတက်လာနေပါတယ်။","အဖြေကို ရတော့မယ်။"],
    skip:["ကိစ္စမရှိပါဘူး၊ အတူအဖြေကို ကြည့်ရအောင်။","မဖြေဘဲ ကျော်သွားလည်း ရပါတယ်။","ဒီမေးခွန်းကို ရှင်းပြပေးမယ်။","စိတ်မပူပါနဲ့၊ ဒီကနေ သင်ယူကြရအောင်။","နောက်မေးခွန်းက စောင့်နေတယ်။","မသိတာလည်း အဆင်ပြေပါတယ်။"]
  },
  fr:{
    neutral:["Alors, prêt à relever le défi ?","Tu es au niveau pour cette question ?","Voyons si tu peux dompter celle-ci…","Tu la sens, cette question ?","On y va tranquillement, sans se précipiter.","Prêt à faire chauffer tes neurones ?","La prochaine pourrait te surprendre…","Concentre-toi, je crois en toi !"],
    thinking:["Regarde bien ce qui précède le trou.","Quel lien cette expression établit-elle ?","Lis toute la phrase avant de choisir.","L'indice se cache dans le contexte.","Élimine d'abord les réponses qui ne collent pas au sens.","Prends le temps de comparer les nuances.","À quel moment l'action se déroule-t-elle ?","La phrase ajoute-t-elle une idée ou marque-t-elle un contraste ?"],
    happy:["Exact ! Bien joué !","Bravo, tu as trouvé !","Très bonne réponse !","Tu as bien saisi la nuance !","Un sans-faute sur celle-ci !","Excellent, continue comme ça !","Je savais que tu pouvais y arriver !","Tu peux être fier de cette réponse !"],
    sad:["Pas simple, celle-là !","Ouh, cette proposition était piégeuse…","Ce n'est pas grave, regardons ensemble.","La prochaine fois, tu reconnaîtras cet indice.","Une erreur, c'est aussi une occasion d'apprendre.","Celle-ci était vraiment subtile !","Courage, tu progresses à chaque question.","Voyons pourquoi l'autre réponse convient mieux."],
    focus:["Il ne reste que deux possibilités !","Compare bien leurs nuances.","Tu te rapproches de la bonne réponse.","Encore un petit effort de raisonnement.","Concentre-toi sur la construction grammaticale.","Quelle différence entre ces deux propositions ?","Tu avances à chaque question !","Tu y es presque !"],
    skip:["Pas de souci, regardons la réponse ensemble.","Passer une question, ça arrive.","Je vais t'expliquer celle-ci.","Ne t'inquiète pas, on apprend aussi comme ça.","La prochaine question t'attend !","Ce n'est pas grave de ne pas savoir."]
  }
};
Object.keys(PANDA_LINES).forEach(lang=>Object.values(PANDA_LINES[lang]).forEach(lines=>lines.forEach(line=>{})));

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
  const homePanda=$("home-panda-image"),quizPanda=$("panda-image"),pausePanda=$("pause-panda-image");
  if(homePanda)homePanda.alt=t("homePandaAlt");
  if(quizPanda)quizPanda.alt=t("pandaAlt");
  if(pausePanda)pausePanda.alt=t("pandaAlt");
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
  updateHomePandaLine();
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
  state={lang:lang,experienceMode:getExperienceMode(),subjectId:isRandomAll?"random-all":(isSmartReview?"smart-review":(isBossMixed?"boss-mix":(isVocabulary?"vocabulary":"grammar-n2"))),subjectLabel:isRandomAll?(bank._timeAttackLabel||mixedModeCopy("randomAll",lang)):(isSmartReview?mixedModeCopy("smartReview",lang):(isBossMixed?mixedModeCopy("bossMix",lang):(isVocabulary?(window.ACTIVE_VOCABULARY_LABEL||((window.VOCABULARY_UI_LABELS&&window.VOCABULARY_UI_LABELS[lang]&&window.VOCABULARY_UI_LABELS[lang].subject)||"語彙")):"文法N2"))),smartQuestionBank:isSmartReview?bank.questions:null,randomAllQuestionBank:isRandomAll?bank.questions.slice():null,bossQuestionBank:isBossMixed?bank.questions.slice():null,boss:isBossMixed?{hp:70,maxHp:70,hearts:3,maxHearts:3,won:false,lost:false,skipped:[],expired:[],subjects:{grammar:{correct:0,total:0},vocabulary:{correct:0,total:0},kanji:{correct:0,total:0}}}:null,order:order,vocabularyCategory:isVocabulary?(window.ACTIVE_VOCABULARY_CATEGORY||"all"):null,mode:mode,modeLabel:mixedModeLabel(mode,lang),index:0,answers:{},fifties:0,usedFifty:{},pandaBags:{},paused:false,completed:false,sessionId:"session-"+Date.now()+"-"+Math.random().toString(36).slice(2,7),createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()};
  if(mode==="timed"){state.timeRemainingMs=300000;state.timeDeadline=Date.now()+state.timeRemainingMs;}
  saveSession();renderQuestion();screen("quiz");setMascot("neutral");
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
  else setMascot("neutral");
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
"管理体制":{reading:"かんりたいせい",meaning:{"fr":"organisation de la gestion et du contrôle","vi":"hệ thống quản lý và kiểm soát","zh-CN":"管理制度","zh-TW":"管理體制","ko":"관리 체계","es":"sistema de gestión y control","it":"sistema di gestione e controllo","ne":"व्यवस्थापन तथा नियन्त्रण प्रणाली","my":"စီမံခန့်ခွဲမှုနှင့် ထိန်းချုပ်မှုစနစ်"}},
"快適な暮らし":{reading:"かいてきなくらし",meaning:{"fr":"vie confortable et agréable","en":"a comfortable and pleasant life","vi":"cuộc sống thoải mái và dễ chịu","zh-CN":"舒适的生活","zh-TW":"舒適的生活","ko":"쾌적하고 편안한 생활","es":"una vida cómoda y agradable","it":"una vita confortevole e piacevole","ne":"आरामदायी र सुखद जीवन","my":"သက်သောင့်သက်သာရှိပြီး သာယာသောဘဝ","be":"камфортнае і прыемнае жыццё"}},
"快適な":{reading:"かいてきな",meaning:{"fr":"confortable, agréable ; dans un état où l’on se sent bien","en":"comfortable; pleasant; providing a sense of ease","vi":"thoải mái, dễ chịu","zh-CN":"舒适的，惬意的","zh-TW":"舒適的，愜意的","ko":"쾌적한, 편안한","es":"cómodo, agradable","it":"confortevole, piacevole","ne":"आरामदायी, सुखद","my":"သက်သောင့်သက်သာရှိသော၊ သာယာသော","be":"камфортны, прыемны"}}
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
  "水が容器や管の外へ漏れ出る。": {fr:"Se dit de l’eau qui s’échappe d’un récipient ou d’une canalisation.", en:"Water leaking out of a container or pipe.",vi:"Nước rò rỉ ra ngoài bình chứa hoặc đường ống.","zh-CN":"水从容器或管道中漏出来。","zh-TW":"水從容器或管線中漏出來。",ko:"물이 용기나 관 밖으로 새어 나오다.",es:"El agua se filtra y sale de un recipiente o una tubería.",it:"L’acqua fuoriesce da un recipiente o da una tubatura.",ne:"पानी भाँडो वा पाइपबाट बाहिर चुहिनु।",my:"ရေသည် ဘူး သို့မဟုတ် ပိုက်ထဲမှ အပြင်သို့ ယိုထွက်ခြင်း။",be:"Woda wycieka z pojemnika lub rury."},
  "水を外へ漏らしてしまう。": {fr:"Laisser échapper de l’eau hors d’un récipient ou d’une canalisation.", en:"To cause water to leak out of a container or pipe.",vi:"Để nước rò rỉ ra ngoài.","zh-CN":"使水漏到外面。","zh-TW":"使水漏到外面。",ko:"물을 밖으로 새게 하다.",es:"Dejar que el agua se salga o se filtre.",it:"Far fuoriuscire l’acqua da un contenitore o da una tubatura.",ne:"पानी बाहिर चुहिन दिनु।",my:"ရေကို အပြင်သို့ ယိုထွက်စေခြင်း။",be:"Spowodować wyciek wody na zewnątrz."},
  "秘密の情報が他人に知られてしまう。": {fr:"Se dit d’une information confidentielle qui finit par être connue d’autres personnes.", en:"Confidential information becoming known to other people.",vi:"Thông tin bí mật bị người khác biết được.","zh-CN":"秘密信息被别人知道。","zh-TW":"秘密資訊被別人知道。",ko:"비밀 정보가 다른 사람에게 알려지다.",es:"Una información confidencial llega a conocimiento de otras personas.",it:"Un’informazione riservata viene a conoscenza di altre persone.",ne:"गोप्य जानकारी अरूले थाहा पाउनु।",my:"လျှို့ဝှက်အချက်အလက်ကို အခြားသူများ သိရှိသွားခြင်း။",be:"Poufna informacja wychodzi na jaw."},
  "秘密を他人に話してしまう。": {fr:"Révéler une information confidentielle à quelqu’un.", en:"To let a secret slip to someone.",vi:"Lỡ tiết lộ bí mật cho người khác.","zh-CN":"把秘密告诉别人。","zh-TW":"把秘密告訴別人。",ko:"비밀을 다른 사람에게 말해 버리다.",es:"Revelar un secreto a otra persona.",it:"Rivelare un segreto a qualcun altro.",ne:"अरूलाई गोप्य कुरा बताइदिनु।",my:"လျှို့ဝှက်ချက်ကို အခြားသူအား ပြောပြမိခြင်း။",be:"Wygadać komuś sekret."},
  "液体などが容器から外に出てしまう。": {fr:"Se dit d’un liquide qui déborde ou sort de son contenant.", en:"A liquid spilling or overflowing out of its container.",vi:"Chất lỏng tràn hoặc chảy ra khỏi vật chứa.","zh-CN":"液体等从容器中流到外面。","zh-TW":"液體等從容器中流到外面。",ko:"액체 등이 용기 밖으로 흘러나오다.",es:"Un líquido se derrama o sale de su recipiente.",it:"Un liquido fuoriesce o trabocca dal suo contenitore.",ne:"तरल पदार्थ भाँडोबाट बाहिर पोखिनु।",my:"အရည်သည် ဘူးထဲမှ အပြင်သို့ ဖိတ်ကျခြင်း။",be:"Ciecz wylewa się z pojemnika."},
  "訪問してきた人を歓迎する表現。": {fr:"Expression utilisée pour souhaiter la bienvenue à une personne qui vient rendre visite.", en:"An expression used to welcome someone who has come to visit.",vi:"Cách nói dùng để chào đón người đến thăm.","zh-CN":"欢迎来访者时使用的表达。","zh-TW":"歡迎來訪者時使用的說法。",ko:"방문한 사람을 환영하는 표현.",es:"Expresión para dar la bienvenida a alguien que viene de visita.",it:"Espressione usata per dare il benvenuto a chi viene in visita.",ne:"भेट्न आएको व्यक्तिलाई स्वागत गर्दा प्रयोग गरिने अभिव्यक्ति।",my:"လာရောက်လည်ပတ်သူကို ကြိုဆိုရာတွင် သုံးသော အသုံးအနှုန်း။",be:"Wyrażenie używane na powitanie osoby przybyłej z wizytą."},
  "家に招いた人に、部屋へ入るよう勧める表現。": {fr:"Expression invitant poliment une personne reçue chez soi à entrer.", en:"A polite expression inviting a guest into one's home.",vi:"Cách nói lịch sự mời khách được đón tại nhà vào phòng.","zh-CN":"礼貌地邀请来家里的客人进屋时使用的表达。","zh-TW":"禮貌地邀請來家裡的客人進屋時使用的說法。",ko:"집에 초대한 손님에게 방으로 들어오라고 권하는 표현.",es:"Expresión cortés para invitar a entrar a alguien recibido en casa.",it:"Espressione cortese per invitare a entrare un ospite accolto in casa.",ne:"घरमा निम्त्याइएको पाहुनालाई भित्र आउन आग्रह गर्ने अभिव्यक्ति।",my:"အိမ်သို့ ဖိတ်ခေါ်ထားသော ဧည့်သည်ကို အခန်းထဲဝင်ရန် ယဉ်ကျေးစွာ ဖိတ်ခေါ်သော အသုံးအနှုန်း။",be:"Uprzejme wyrażenie zachęcające gościa do wejścia do domu."},
  "人の家を訪問するときに言う挨拶。": {fr:"Formule de politesse prononcée lorsqu’on entre chez quelqu’un.", en:"A greeting said when entering someone else's home.",vi:"Lời chào nói khi đến thăm nhà người khác.","zh-CN":"拜访别人家时说的问候语。","zh-TW":"拜訪別人家時說的問候語。",ko:"남의 집을 방문할 때 하는 인사.",es:"Saludo que se dice al visitar la casa de otra persona.",it:"Saluto pronunciato quando si entra in casa di un’altra persona.",ne:"अरूको घरमा जाँदा भनिने अभिवादन।",my:"အခြားသူ၏အိမ်သို့ လာရောက်လည်ပတ်သည့်အခါ ပြောသော နှုတ်ဆက်စကား။",be:"Powitanie wypowiadane podczas wizyty w czyimś domu."},
  "長い間会っていなかった相手に使う丁寧な挨拶。": {fr:"Salutation polie adressée à une personne que l’on n’a pas vue depuis longtemps.", en:"A polite greeting for someone one has not seen for a long time.",vi:"Lời chào lịch sự dùng với người đã lâu không gặp.","zh-CN":"对很久没见的人使用的礼貌问候语。","zh-TW":"對很久沒見的人使用的禮貌問候語。",ko:"오랫동안 만나지 못했던 사람에게 쓰는 정중한 인사.",es:"Saludo cortés dirigido a alguien a quien no se ha visto durante mucho tiempo.",it:"Saluto cortese rivolto a una persona che non si vede da molto tempo.",ne:"लामो समयदेखि नभेटेको व्यक्तिलाई गरिने विनम्र अभिवादन।",my:"အချိန်ကြာမြင့်စွာ မတွေ့ခဲ့ရသူအား ပြောသော ယဉ်ကျေးသည့် နှုတ်ဆက်စကား။",be:"Uprzejme powitanie osoby, której nie widziało się od dawna."},
  "久しぶりに会った相手の健康や近況を尋ねる表現。": {fr:"Expression servant à demander à une personne que l’on retrouve après longtemps comment elle va.", en:"An expression used to ask how someone has been after a long time apart.",vi:"Cách nói hỏi thăm sức khỏe và tình hình gần đây của người lâu ngày mới gặp.","zh-CN":"询问久未见面的对方身体状况和近况的表达。","zh-TW":"詢問久未見面的對方健康狀況和近況的說法。",ko:"오랜만에 만난 상대의 건강이나 근황을 묻는 표현.",es:"Expresión para preguntar por la salud y las novedades de alguien a quien se vuelve a ver después de mucho tiempo.",it:"Espressione per chiedere della salute e delle novità di una persona che si rivede dopo tanto tempo.",ne:"धेरै समयपछि भेटिएको व्यक्तिको स्वास्थ्य वा हालखबर सोध्ने अभिव्यक्ति।",my:"အချိန်ကြာပြီးမှ ပြန်တွေ့သူ၏ ကျန်းမာရေးနှင့် လတ်တလောအခြေအနေကို မေးမြန်းသော အသုံးအနှုန်း။",be:"Wyrażenie służące do zapytania o zdrowie i samopoczucie osoby spotkanej po długim czasie."},
  "相手の気遣いに対し、元気であると丁寧に答える表現。": {fr:"Réponse polie indiquant que l’on va bien, en remerciant l’autre de son attention.", en:"A polite reply saying one is well and thanking the other person for asking.",vi:"Cách đáp lịch sự rằng mình vẫn khỏe để cảm ơn sự quan tâm của đối phương.","zh-CN":"礼貌地回答自己很好，并感谢对方关心的表达。","zh-TW":"禮貌地回答自己很好，並感謝對方關心的說法。",ko:"상대의 배려에 대해 건강하게 잘 지낸다고 정중히 답하는 표현.",es:"Expresión cortés para responder que uno está bien y agradecer el interés de la otra persona.",it:"Espressione cortese per rispondere che si sta bene e ringraziare per l’interessamento.",ne:"अर्काको चासोप्रति आफू सन्चै रहेको विनम्र जवाफ दिने अभिव्यक्ति।",my:"တစ်ဖက်လူ၏ စိတ်ပူပန်ပေးမှုကို တုံ့ပြန်၍ မိမိကျန်းမာကြောင်း ယဉ်ကျေးစွာ ဖြေဆိုသော အသုံးအနှုန်း။",be:"Uprzejma odpowiedź informująca, że wszystko w porządku, z podziękowaniem za troskę."},
  "贈り物を渡すときに、へりくだって添える表現。": {fr:"Formule humble que l’on ajoute en offrant un cadeau.", en:"A humble expression used when presenting a gift.",vi:"Cách nói khiêm nhường dùng kèm lúc trao quà.","zh-CN":"赠送礼物时谦逊地附带使用的表达。","zh-TW":"贈送禮物時謙遜地附帶使用的說法。",ko:"선물을 건넬 때 겸손하게 덧붙이는 표현.",es:"Expresión humilde que se añade al entregar un regalo.",it:"Espressione umile che si accompagna alla consegna di un regalo.",ne:"उपहार दिँदा नम्रतापूर्वक भनिने अभिव्यक्ति।",my:"လက်ဆောင်ပေးသည့်အခါ နှိမ့်ချစွာ ထည့်ပြောသော အသုံးအနှုန်း။",be:"Skromne wyrażenie dodawane przy wręczaniu prezentu."},
  "感謝を伝える基本的な表現。": {fr:"Expression courante permettant d’exprimer sa gratitude.", en:"A basic expression used to show gratitude.",vi:"Cách diễn đạt cơ bản để bày tỏ lòng biết ơn.","zh-CN":"表达感谢的基本说法。","zh-TW":"表達感謝的基本說法。",ko:"감사를 전하는 기본적인 표현.",es:"Expresión básica para expresar agradecimiento.",it:"Espressione fondamentale per esprimere gratitudine.",ne:"कृतज्ञता व्यक्त गर्ने आधारभूत अभिव्यक्ति।",my:"ကျေးဇူးတင်ကြောင်း ဖော်ပြသည့် အခြေခံအသုံးအနှုန်း။",be:"Podstawowe wyrażenie służące do okazania wdzięczności."},
  "相手の好意を受けて、気兼ねせずに食べると伝える表現。": {fr:"Expression indiquant que l’on accepte volontiers de manger ce que l’on nous offre.", en:"An expression indicating that one will gladly accept and eat what is offered.",vi:"Cách nói cho biết mình vui vẻ nhận lời và sẽ ăn món được mời mà không ngại ngùng.","zh-CN":"接受对方的好意，并表示会不客气地享用食物的表达。","zh-TW":"接受對方的好意，並表示會不客氣地享用食物的說法。",ko:"상대의 호의를 받아 부담 없이 먹겠다고 전하는 표현.",es:"Expresión para aceptar amablemente lo que alguien ofrece y decir que se comerá sin reparos.",it:"Espressione per accettare volentieri ciò che viene offerto e dire che si mangerà senza formalità.",ne:"अर्काको सद्भाव स्वीकार गरी अप्ठ्यारो नमानी खाने बताउने अभिव्यक्ति।",my:"တစ်ဖက်လူ၏ စေတနာကို လက်ခံပြီး အားနာမနေဘဲ စားမည်ဟု ပြောသော အသုံးအနှုန်း။",be:"Wyrażenie oznaczające przyjęcie poczęstunku i zapewnienie, że zje się bez skrępowania."},
  "食事を急がず楽しんで食べるよう勧める丁寧な表現。": {fr:"Formule polie invitant quelqu’un à savourer son repas sans se presser.", en:"A polite expression inviting someone to enjoy their meal without rushing.",vi:"Cách nói lịch sự khuyên ai đó thưởng thức bữa ăn thong thả, không vội vàng.","zh-CN":"礼貌地劝对方不要着急、慢慢享用饭菜的表达。","zh-TW":"禮貌地勸對方不要著急、慢慢享用餐點的說法。",ko:"식사를 서두르지 말고 즐기며 먹으라고 권하는 정중한 표현.",es:"Expresión cortés para animar a alguien a disfrutar de la comida sin prisa.",it:"Espressione cortese per invitare qualcuno a gustare il pasto senza fretta.",ne:"हतार नगरी खाना रमाइलोसँग खान आग्रह गर्ने विनम्र अभिव्यक्ति।",my:"အလျင်မလိုဘဲ အစားအစာကို အရသာခံစား၍ စားရန် ယဉ်ကျေးစွာ တိုက်တွန်းသော အသုံးအနှုန်း။",be:"Uprzejme wyrażenie zachęcające do spokojnego delektowania się posiłkiem."},
  "友人に自宅へ来てもらう。": {fr:"Inviter un ami à venir chez soi.", en:"To invite a friend to one's home.",vi:"Mời bạn bè đến nhà mình.","zh-CN":"邀请朋友来自己家。","zh-TW":"邀請朋友來自己家。",ko:"친구를 자기 집에 오게 하다.",es:"Invitar a un amigo a venir a casa.",it:"Invitare un amico a casa propria.",ne:"साथीलाई आफ्नो घरमा बोलाउनु।",my:"သူငယ်ချင်းကို မိမိအိမ်သို့ လာရန် ဖိတ်ခေါ်ခြင်း။",be:"Zaprosić przyjaciela do siebie do domu."},
  "座ったときに快適に感じるソファー。": {fr:"Canapé sur lequel on est confortablement assis.", en:"A sofa that feels comfortable to sit on.",vi:"Ghế sofa tạo cảm giác thoải mái khi ngồi.","zh-CN":"坐上去感觉舒适的沙发。","zh-TW":"坐上去感覺舒適的沙發。",ko:"앉았을 때 편안하게 느껴지는 소파.",es:"Sofá en el que uno se siente cómodo al sentarse.",it:"Divano sul quale ci si sente comodi quando si è seduti.",ne:"बस्दा आरामदायी महसुस हुने सोफा।",my:"ထိုင်သည့်အခါ သက်သောင့်သက်သာရှိသော ဆိုဖာ။",be:"Sofa, na której wygodnie się siedzi."},
  "寝たときに快適に感じるベッド。": {fr:"Lit sur lequel on dort confortablement.", en:"A bed that feels comfortable to sleep in.",vi:"Giường tạo cảm giác thoải mái khi nằm ngủ.","zh-CN":"躺上去感觉舒适的床。","zh-TW":"躺上去感覺舒適的床。",ko:"누웠을 때 편안하게 느껴지는 침대.",es:"Cama en la que uno se siente cómodo al acostarse.",it:"Letto sul quale ci si sente comodi quando ci si sdraia.",ne:"सुत्दा आरामदायी महसुस हुने ओछ्यान।",my:"လှဲအိပ်သည့်အခါ သက်သောင့်သက်သာရှိသော အိပ်ရာ။",be:"Łóżko, na którym wygodnie się leży."},
  "その場所にいると快適で落ち着ける家。": {fr:"Maison dans laquelle on se sent bien et détendu.", en:"A home in which one feels comfortable and at ease.",vi:"Ngôi nhà khiến người ở cảm thấy thoải mái và thư thái.","zh-CN":"待在其中会感到舒适、安心的家。","zh-TW":"待在其中會感到舒適、安心的家。",ko:"그곳에 있으면 편안하고 마음이 놓이는 집.",es:"Casa en la que uno se siente cómodo y tranquilo.",it:"Casa in cui ci si sente a proprio agio e rilassati.",ne:"त्यहाँ हुँदा आराम र शान्ति महसुस हुने घर।",my:"ထိုနေရာတွင် နေထိုင်ရသည့်အခါ သက်သောင့်သက်သာနှင့် စိတ်အေးချမ်းမှုရသော အိမ်။",be:"Dom, w którym człowiek czuje się komfortowo i spokojnie."},
  "外へ出ず、自宅で時間を使う。": {fr:"Passer du temps chez soi sans sortir.", en:"To spend time at home rather than going out.",vi:"Dành thời gian ở nhà mà không ra ngoài.","zh-CN":"不出门，在自己家里度过时间。","zh-TW":"不出門，在自己家裡度過時間。",ko:"밖에 나가지 않고 집에서 시간을 보내다.",es:"Pasar tiempo en casa sin salir.",it:"Trascorrere del tempo a casa senza uscire.",ne:"बाहिर नगई घरमै समय बिताउनु।",my:"အပြင်မထွက်ဘဲ အိမ်တွင် အချိန်ကုန်ဆုံးခြင်း။",be:"Spędzać czas w domu, nie wychodząc na zewnątrz."},
  "急がず、落ち着いて時間を過ごす。": {fr:"Prendre son temps et passer un moment tranquillement.", en:"To take one's time and spend time calmly.",vi:"Dành thời gian một cách bình tĩnh, không vội vàng.","zh-CN":"不着急，悠闲地度过时间。","zh-TW":"不著急，悠閒地度過時間。",ko:"서두르지 않고 차분하게 시간을 보내다.",es:"Pasar el tiempo con tranquilidad y sin prisas.",it:"Trascorrere il tempo con calma e senza fretta.",ne:"हतार नगरी शान्तसँग समय बिताउनु।",my:"မလောမပင် အေးအေးဆေးဆေး အချိန်ကုန်ဆုံးခြင်း။",be:"Spędzać czas spokojnie, bez pośpiechu."},
  "気持ちに余裕を持って、ゆったり過ごす。": {fr:"Passer un moment sans stress, à son rythme et sans se presser.", en:"To relax and take things easy, without feeling rushed.",vi:"Thư thả tận hưởng thời gian với tâm trạng thoải mái, không căng thẳng.","zh-CN":"心情从容地悠闲度过时光。","zh-TW":"心情從容地悠閒度過時光。",ko:"마음의 여유를 가지고 느긋하게 지내다.",es:"Disfrutar del tiempo con calma y sin sentirse presionado.",it:"Trascorrere il tempo con serenità e senza fretta.",ne:"मनमा फुर्सद राखेर आरामसँग समय बिताउनु।",my:"စိတ်အေးလက်အေးဖြင့် အေးအေးဆေးဆေး အချိန်ကုန်ဆုံးခြင်း။",be:"Spędzać czas swobodnie, bez napięcia i pośpiechu."},
  "緊張を解いて、リラックスする。": {fr:"Se détendre en relâchant la tension.", en:"To unwind and relax.",vi:"Thư giãn bằng cách giải tỏa căng thẳng.","zh-CN":"消除紧张，放松下来。","zh-TW":"消除緊張，放鬆下來。",ko:"긴장을 풀고 편안하게 쉬다.",es:"Liberarse de la tensión y relajarse.",it:"Sciogliere la tensione e rilassarsi.",ne:"तनाव हटाएर आराम गर्नु।",my:"တင်းမာမှုကို ဖြေလျှော့ပြီး အနားယူခြင်း။",be:"Rozluźnić napięcie i odpocząć."},
  "不便や不快さが少ない状態で生活する。": {fr:"Vivre dans de bonnes conditions, avec peu de désagréments ou d’inconfort.", en:"To live comfortably, with little inconvenience or discomfort.",vi:"Sống trong điều kiện ít bất tiện và khó chịu.","zh-CN":"在不太不方便、不难受的状态下生活。","zh-TW":"在不太不方便、不難受的狀態下生活。",ko:"불편함이나 불쾌함이 적은 상태로 생활하다.",es:"Vivir en condiciones con pocas molestias o incomodidades.",it:"Vivere in condizioni con pochi disagi o fastidi.",ne:"असुविधा वा असहजता कम भएको अवस्थामा जीवन बिताउनु।",my:"အဆင်မပြေမှုနှင့် မသက်မသာဖြစ်မှု နည်းပါးသော အခြေအနေတွင် နေထိုင်ခြင်း။",be:"Żyć w warunkach, w których jest niewiele niedogodności i dyskomfortu."},
  "通常の価格の半分で販売する特売。": {fr:"Promotion durant laquelle un article est vendu à la moitié de son prix habituel.", en:"A sale in which an item is sold for half its usual price.",vi:"Đợt giảm giá bán sản phẩm với một nửa giá thông thường.","zh-CN":"以通常价格的一半出售商品的特价促销。","zh-TW":"以通常價格的一半販售商品的特價促銷。",ko:"정상 가격의 절반으로 판매하는 특가 행사.",es:"Oferta especial en la que se vende algo a mitad de su precio habitual.",it:"Offerta speciale in cui un prodotto viene venduto a metà del prezzo abituale.",ne:"सामान्य मूल्यको आधा मूल्यमा बेचिने विशेष बिक्री।",my:"ပုံမှန်ဈေးနှုန်း၏ တစ်ဝက်ဖြင့် ရောင်းချသော အထူးလျှော့ဈေး။",be:"Wyprzedaż, podczas której produkt kosztuje połowę zwykłej ceny."},
  "高すぎず、買いやすい価格。": {fr:"Prix raisonnable, qui reste abordable.", en:"A reasonable, affordable price.",vi:"Mức giá không quá cao, dễ mua.","zh-CN":"不太贵、容易购买的价格。","zh-TW":"不太貴、容易購買的價格。",ko:"너무 비싸지 않아 사기 쉬운 가격.",es:"Precio asequible, que no es demasiado alto.",it:"Prezzo accessibile, non troppo elevato.",ne:"धेरै महँगो नभएको र किन्न सजिलो मूल्य।",my:"အလွန်ဈေးမကြီးဘဲ ဝယ်ယူရလွယ်ကူသော ဈေးနှုန်း။",be:"Cena przystępna, niezbyt wysoka."},
  "掃除や洗濯、料理など家庭内の仕事をする。": {fr:"Effectuer les tâches domestiques comme le ménage, la lessive ou la cuisine.", en:"To do household chores such as cleaning, laundry, and cooking.",vi:"Làm các công việc nhà như dọn dẹp, giặt giũ và nấu ăn.","zh-CN":"做打扫、洗衣、做饭等家务。","zh-TW":"做打掃、洗衣、煮飯等家事。",ko:"청소, 빨래, 요리 등 집안일을 하다.",es:"Hacer las tareas domésticas, como limpiar, lavar la ropa y cocinar.",it:"Svolgere le faccende domestiche, come pulire, fare il bucato e cucinare.",ne:"घर सफा गर्ने, लुगा धुने र खाना पकाउने जस्ता घरायसी काम गर्नु।",my:"သန့်ရှင်းရေး၊ အဝတ်လျှော်ခြင်း၊ ချက်ပြုတ်ခြင်း စသည့် အိမ်မှုကိစ္စများ လုပ်ဆောင်ခြင်း။",be:"Wykonywać prace domowe, takie jak sprzątanie, pranie i gotowanie."},
  "食事の後、テーブルの上の物を整理する。": {fr:"Ranger ce qui se trouve sur la table après le repas.", en:"To clear and tidy the table after a meal.",vi:"Dọn dẹp những thứ trên bàn sau bữa ăn.","zh-CN":"饭后收拾桌上的东西。","zh-TW":"飯後整理桌上的東西。",ko:"식사 후 식탁 위의 물건을 정리하다.",es:"Recoger y ordenar las cosas de la mesa después de comer.",it:"Riordinare le cose sul tavolo dopo il pasto.",ne:"खाना खाइसकेपछि टेबलमाथिका सामान मिलाउनु।",my:"အစာစားပြီးနောက် စားပွဲပေါ်ရှိ ပစ္စည်းများကို သိမ်းဆည်းခြင်း။",be:"Posprzątać rzeczy ze stołu po posiłku."},
  "食べ物の汚れが付いた皿や茶碗など。": {fr:"Assiettes, bols et autres ustensiles portant des restes ou des traces de nourriture.", en:"Plates, bowls, and other dishes with food residue on them.",vi:"Đĩa, bát và đồ dùng khác còn dính thức ăn.","zh-CN":"沾有食物污渍的盘子、碗等餐具。","zh-TW":"沾有食物污漬的盤子、碗等餐具。",ko:"음식물 찌꺼기가 묻은 접시나 밥그릇 등.",es:"Platos, cuencos y otros utensilios con restos de comida.",it:"Piatti, ciotole e altre stoviglie sporchi di residui di cibo.",ne:"खानाको दाग वा अवशेष लागेको थाल, कचौरा आदि।",my:"အစားအစာအကြွင်းအကျန် ကပ်နေသော ပန်းကန်၊ ခွက် စသည်တို့။",be:"Talerze, miski i inne naczynia z resztkami jedzenia."},
  "子どもを育てる。": {fr:"Élever un enfant.", en:"To raise a child.",vi:"Nuôi dạy trẻ em.","zh-CN":"养育孩子。","zh-TW":"養育孩子。",ko:"아이를 기르다.",es:"Criar a un niño.",it:"Crescere un bambino.",ne:"बच्चा हुर्काउनु।",my:"ကလေးကို ပြုစုပျိုးထောင်ခြင်း။",be:"Wychowywać dziecko."},
  "子どもを愛情を持って大切にする。": {fr:"Traiter un enfant avec affection et attention.", en:"To cherish and care for a child affectionately.",vi:"Yêu thương và chăm sóc trẻ chu đáo.","zh-CN":"充满爱意地疼爱和照顾孩子。","zh-TW":"充滿愛意地疼愛和照顧孩子。",ko:"아이를 사랑으로 소중히 돌보다.",es:"Cuidar y tratar a un niño con cariño.",it:"Prendersi cura di un bambino con affetto.",ne:"बच्चालाई माया र स्नेहका साथ हेरचाह गर्नु।",my:"ကလေးကို ချစ်ခင်ကြင်နာစွာ တန်ဖိုးထားစောင့်ရှောက်ခြင်း။",be:"Otaczać dziecko miłością i troską."},
  "必要以上にわがままを許してしまう。": {fr:"Céder excessivement aux caprices de quelqu’un, notamment d’un enfant.", en:"To indulge someone's whims excessively, especially a child's.",vi:"Chiều theo tính đòi hỏi của ai đó quá mức cần thiết.","zh-CN":"过分纵容别人的任性。","zh-TW":"過分縱容別人的任性。",ko:"필요 이상으로 제멋대로 행동하는 것을 받아 주다.",es:"Consentir los caprichos de alguien más de lo necesario.",it:"Assecondare i capricci di qualcuno più del dovuto.",ne:"आवश्यकताभन्दा बढी कसैको जिद्दी वा मनपरी सहनु।",my:"လိုအပ်သည်ထက် ပို၍ တစ်ဖက်လူ၏ အလိုလိုက်မှုကို ခွင့်ပြုခြင်း။",be:"Nadmiernie pobłażać czyimś zachciankom."},
  "子どもに生活上の規則や礼儀を教える。": {fr:"Apprendre à un enfant les règles de vie et les bonnes manières.", en:"To teach a child rules of conduct and good manners.",vi:"Dạy trẻ các quy tắc sinh hoạt và phép lịch sự.","zh-CN":"教孩子生活规则和礼貌礼节。","zh-TW":"教孩子生活規則和禮貌禮節。",ko:"아이에게 생활 규칙과 예절을 가르치다.",es:"Enseñar a un niño las normas de convivencia y los buenos modales.",it:"Insegnare a un bambino le regole di vita e le buone maniere.",ne:"बच्चालाई जीवनका नियम र शिष्टाचार सिकाउनु।",my:"ကလေးအား နေထိုင်မှုစည်းကမ်းများနှင့် ယဉ်ကျေးမှုကို သင်ကြားပေးခြင်း။",be:"Uczyć dziecko zasad życia codziennego i dobrych manier."},
  "尻を手などで打つ。": {fr:"Frapper les fesses avec la main ou un autre objet.", en:"To hit someone's buttocks with a hand or another object.",vi:"Đánh vào mông bằng tay hoặc vật khác.","zh-CN":"用手等拍打臀部。","zh-TW":"用手等拍打臀部。",ko:"엉덩이를 손 등으로 때리다.",es:"Golpear las nalgas con la mano u otro objeto.",it:"Colpire il sedere con la mano o un altro oggetto.",ne:"हात वा अन्य वस्तुले नितम्बमा हिर्काउनु।",my:"လက် သို့မဟုတ် အခြားပစ္စည်းဖြင့် တင်ပါးကို ရိုက်ခြင်း။",be:"Uderzyć kogoś w pośladki ręką lub innym przedmiotem."},
  "していることをやめる。": {fr:"Cesser ce que l’on est en train de faire.", en:"To stop doing what one is doing.",vi:"Ngừng việc đang làm.","zh-CN":"停止正在做的事情。","zh-TW":"停止正在做的事情。",ko:"하고 있는 일을 그만두다.",es:"Dejar de hacer lo que se está haciendo.",it:"Smettere di fare ciò che si sta facendo.",ne:"गरिरहेको काम रोक्नु।",my:"လုပ်နေသောအရာကို ရပ်တန့်ခြင်း။",be:"Przestać robić to, co się robi."},
  "おなかに子どもを宿す。": {fr:"Porter un enfant dans son ventre ; être enceinte.", en:"To conceive and carry a child; to become pregnant.",vi:"Mang thai; có em bé trong bụng.","zh-CN":"怀上孩子；怀孕。","zh-TW":"懷上孩子；懷孕。",ko:"아이를 배다.",es:"Quedarse embarazada; llevar un hijo en el vientre.",it:"Aspettare un bambino; essere incinta.",ne:"गर्भमा बच्चा धारण गर्नु।",my:"ကိုယ်ဝန်ဆောင်ခြင်း။",be:"Zajść w ciążę; nosić dziecko w łonie."},
  "母親が赤ちゃんを出産する。": {fr:"Mettre un bébé au monde.", en:"For a mother to give birth to a baby.",vi:"Người mẹ sinh em bé.","zh-CN":"母亲生下婴儿。","zh-TW":"母親生下嬰兒。",ko:"어머니가 아기를 낳다.",es:"Una madre da a luz a un bebé.",it:"Una madre dà alla luce un bambino.",ne:"आमाले बच्चा जन्माउनु।",my:"မိခင်က ကလေးမွေးဖွားခြင်း။",be:"Matka rodzi dziecko."},
  "赤ちゃんを背中に乗せて抱える。": {fr:"Porter un bébé sur son dos.", en:"To carry a baby on one's back.",vi:"Cõng em bé trên lưng.","zh-CN":"把婴儿背在背上。","zh-TW":"把嬰兒背在背上。",ko:"아기를 등에 업다.",es:"Llevar a un bebé a la espalda.",it:"Portare un neonato sulla schiena.",ne:"बच्चालाई ढाडमा बोकेर राख्नु।",my:"ကလေးကို ကျောပေါ်တွင် ပိုးထားခြင်း။",be:"Nosić niemowlę na plecach."},
  "赤ちゃんのおむつを新しいものにする。": {fr:"Remplacer la couche d’un bébé par une couche propre.", en:"To change a baby's diaper for a clean one.",vi:"Thay tã sạch cho em bé.","zh-CN":"给婴儿换上新的尿布。","zh-TW":"幫嬰兒換上新的尿布。",ko:"아기의 기저귀를 새것으로 갈다.",es:"Cambiar el pañal del bebé por uno limpio.",it:"Cambiare il pannolino del bambino con uno pulito.",ne:"बच्चाको पुरानो न्यापी फेरेर नयाँ लगाउनु।",my:"ကလေး၏ ဒိုင်ပါကို အသစ်လဲပေးခြင်း။",be:"Zmienić dziecku pieluchę na czystą."},
  "赤ちゃんにおむつを付ける。": {fr:"Mettre une couche à un bébé.", en:"To put a diaper on a baby.",vi:"Mặc tã cho em bé.","zh-CN":"给婴儿穿上尿布。","zh-TW":"幫嬰兒穿上尿布。",ko:"아기에게 기저귀를 채우다.",es:"Ponerle un pañal al bebé.",it:"Mettere il pannolino al bambino.",ne:"बच्चालाई न्यापी लगाइदिनु।",my:"ကလေးကို ဒိုင်ပါဝတ်ပေးခြင်း။",be:"Założyć dziecku pieluchę."},
  "食事を作ることなど、台所で行う仕事。": {fr:"Travaux effectués dans la cuisine, notamment la préparation des repas.", en:"Kitchen work, including preparing meals.",vi:"Công việc trong bếp như chuẩn bị bữa ăn.","zh-CN":"在厨房进行的工作，例如做饭。","zh-TW":"在廚房進行的工作，例如煮飯。",ko:"식사를 만드는 일 등 부엌에서 하는 일.",es:"Trabajos que se realizan en la cocina, como preparar la comida.",it:"Lavori svolti in cucina, come preparare i pasti.",ne:"खाना पकाउने जस्ता भान्सामा गरिने काम।",my:"အစားအစာပြင်ဆင်ချက်ပြုတ်ခြင်းကဲ့သို့ မီးဖိုချောင်တွင် လုပ်ဆောင်သော အလုပ်များ။",be:"Prace wykonywane w kuchni, takie jak przygotowywanie posiłków."},
  "食器を台所のシンクまで運ぶ。": {fr:"Apporter la vaisselle jusqu’à l’évier de la cuisine.", en:"To carry the dishes to the kitchen sink.",vi:"Mang bát đĩa đến bồn rửa trong bếp.","zh-CN":"把餐具拿到厨房的水槽边。","zh-TW":"把餐具拿到廚房的水槽旁。",ko:"식기를 부엌 싱크대까지 나르다.",es:"Llevar los platos y utensilios hasta el fregadero de la cocina.",it:"Portare le stoviglie fino al lavello della cucina.",ne:"भाँडाकुँडा भान्साको सिङ्कसम्म लैजानु।",my:"ပန်းကန်ခွက်ယောက်များကို မီးဖိုချောင်ရှိ စင့်ခ်သို့ သယ်သွားခြင်း။",be:"Zanieść naczynia do zlewu w kuchni."},
  "子どもを育て、世話をすること。": {fr:"Fait d’élever un enfant et de s’en occuper au quotidien.", en:"The act of raising and caring for a child.",vi:"Việc nuôi dạy và chăm sóc trẻ em.","zh-CN":"养育和照顾孩子。","zh-TW":"養育和照顧孩子。",ko:"아이를 키우고 돌보는 것.",es:"El acto de criar y cuidar a un niño.",it:"L’atto di crescere e accudire un bambino.",ne:"बच्चा हुर्काउने र हेरचाह गर्ने काम।",my:"ကလေးကို ပြုစုပျိုးထောင်ပြီး စောင့်ရှောက်ခြင်း။",be:"Wychowywanie i opiekowanie się dzieckiem."},
  "子どもが親などに頼り、わがままを言ったり寄り添ったりする。": {fr:"Se dit d’un enfant qui recherche l’attention et la proximité d’un parent, parfois en faisant des caprices.", en:"A child seeking a parent's affection and attention, sometimes by acting clingy or demanding.",vi:"Trẻ bám lấy cha mẹ hoặc người thân, làm nũng hoặc tìm cách ở gần họ.","zh-CN":"孩子依赖父母等人，撒娇或黏着对方。","zh-TW":"孩子依賴父母等人，撒嬌或黏著對方。",ko:"아이가 부모 등에게 의지해 어리광을 부리거나 곁에 붙어 있으려 하다.",es:"Un niño busca la atención y cercanía de sus padres, a veces con mimos o exigencias.",it:"Un bambino cerca l’attenzione e la vicinanza dei genitori, talvolta facendo i capricci.",ne:"बच्चाले अभिभावकमा भर परी लाडिने वा नजिकै टाँसिएर बस्ने।",my:"ကလေးက မိဘစသည်တို့ကို မှီခို၍ နွဲ့ဆိုးခြင်း သို့မဟုတ် အနားတွင် ကပ်နေခြင်း။",be:"Dziecko szuka bliskości rodzica, bywa przylepne lub zachowuje się kapryśnie."},
  "礼儀や生活習慣を身につけさせること。": {fr:"Action d’inculquer à un enfant les bonnes manières et les habitudes de vie.", en:"Teaching someone manners and everyday habits.",vi:"Việc rèn luyện cho trẻ phép lịch sự và thói quen sinh hoạt.","zh-CN":"让孩子养成礼貌和生活习惯。","zh-TW":"讓孩子養成禮貌和生活習慣。",ko:"예절이나 생활 습관을 몸에 익히게 하는 것.",es:"Enseñar a alguien buenos modales y hábitos cotidianos.",it:"Wychowywać w zakresie dobrych manier i codziennych nawyków.",ne:"शिष्टाचार र जीवनशैलीका बानीहरू सिकाउनु।",my:"ယဉ်ကျေးမှုနှင့် နေ့စဉ်နေထိုင်မှုအလေ့အကျင့်များကို သင်ကြားပေးခြင်း။",be:"Wyrabianie w kimś dobrych manier i codziennych nawyków."},
  "人や動物が母親の体から出てくる。": {fr:"Venir au monde, pour un être humain ou un animal.", en:"For a person or animal to be born.",vi:"Con người hoặc động vật chào đời từ cơ thể người mẹ.","zh-CN":"人或动物从母体中出生。","zh-TW":"人或動物從母體中出生。",ko:"사람이나 동물이 어머니의 몸에서 태어나다.",es:"Una persona o un animal viene al mundo del cuerpo de su madre.",it:"Una persona o un animale viene al mondo dal corpo della madre.",ne:"मानिस वा जनावर आमाको शरीरबाट जन्मनु।",my:"လူ သို့မဟုတ် တိရစ္ဆာန်သည် မိခင်၏ ခန္ဓာကိုယ်မှ မွေးဖွားလာခြင်း။",be:"Człowiek lub zwierzę przychodzi na świat z ciała matki."},
  "赤ちゃんなどを腕の中に抱える。": {fr:"Tenir un bébé ou une autre personne dans ses bras.", en:"To hold a baby or someone in one's arms.",vi:"Bế em bé hoặc người khác trong vòng tay.","zh-CN":"把婴儿等抱在怀里。","zh-TW":"把嬰兒等抱在懷裡。",ko:"아기 등을 팔로 안다.",es:"Sostener a un bebé o a otra persona en brazos.",it:"Tenere in braccio un neonato o un’altra persona.",ne:"बच्चा वा अरू व्यक्तिलाई काखमा लिनु।",my:"ကလေး သို့မဟုတ် အခြားသူကို လက်နှစ်ဖက်ဖြင့် ပွေ့ချီခြင်း။",be:"Trzymać niemowlę lub kogoś innego w ramionach."},
  "使い捨てできる紙製のおむつ。": {fr:"Couche jetable en papier ou en matière absorbante.", en:"A disposable paper-based diaper.",vi:"Tã giấy dùng một lần.","zh-CN":"一次性纸尿裤。","zh-TW":"一次性紙尿褲。",ko:"일회용 종이 기저귀.",es:"Pañal desechable de papel o material absorbente.",it:"Pannolino monouso di carta o materiale assorbente.",ne:"एकपटक प्रयोग गरेर फाल्न मिल्ने कागजी न्यापी।",my:"တစ်ခါသုံး စက္ကူဒိုင်ပါ။",be:"Jednorazowa pielucha papierowa lub chłonna."},
  "元気でいたずら好きな子ども。": {fr:"Enfant plein d’énergie et qui aime faire des bêtises.", en:"An energetic, mischievous child.",vi:"Đứa trẻ năng động và thích nghịch ngợm.","zh-CN":"精力充沛、爱恶作剧的孩子。","zh-TW":"精力充沛、愛惡作劇的孩子。",ko:"활발하고 장난을 좋아하는 아이.",es:"Niño lleno de energía y aficionado a las travesuras.",it:"Bambino vivace e monello.",ne:"फुर्तिलो र बदमासी गर्न मन पराउने बच्चा।",my:"တက်ကြွပြီး ဆော့ကစားနောက်ပြောင်တတ်သော ကလေး။",be:"Energiczne dziecko, które lubi psoty."},
  "人を困らせたり驚かせたりする行動をする。": {fr:"Faire quelque chose pour embêter ou surprendre quelqu’un.", en:"To play a prank or do something that troubles or surprises someone.",vi:"Làm điều gì đó để chọc phá hoặc khiến người khác bất ngờ.","zh-CN":"做出让别人为难或吃惊的行为。","zh-TW":"做出讓別人困擾或吃驚的行為。",ko:"사람을 곤란하게 하거나 놀라게 하는 행동을 하다.",es:"Hacer algo para molestar o sorprender a alguien.",it:"Fare qualcosa per infastidire o sorprendere qualcuno.",ne:"अरूलाई अप्ठ्यारोमा पार्ने वा चकित पार्ने काम गर्नु।",my:"အခြားသူကို အနှောင့်အယှက်ဖြစ်စေခြင်း သို့မဟုတ် အံ့အားသင့်စေခြင်း။",be:"Zachowywać się tak, by kogoś zaniepokoić lub zaskoczyć."},
  "大きな声を出したり騒々しくしたりする。": {fr:"Faire du bruit, parler fort ou provoquer de l’agitation.", en:"To make a loud noise or behave noisily.",vi:"Nói lớn tiếng hoặc gây ồn ào.","zh-CN":"大声说话或制造吵闹声。","zh-TW":"大聲說話或製造吵鬧聲。",ko:"큰 소리를 내거나 시끄럽게 하다.",es:"Hablar en voz alta o hacer mucho ruido.",it:"Alzare la voce o fare chiasso.",ne:"ठूलो स्वर निकाल्नु वा होहल्ला गर्नु।",my:"အသံကျယ်ကျယ်ပြောခြင်း သို့မဟုတ် ဆူညံအောင်လုပ်ခြင်း။",be:"Krzyczeć lub hałasować."},
  "音や声が多く、落ち着かない。": {fr:"Bruyant, avec beaucoup de sons ou de voix, et peu propice au calme.", en:"Noisy, with many sounds or voices and little peace.",vi:"Ồn ào với nhiều âm thanh hoặc tiếng nói, khó yên tĩnh.","zh-CN":"声音或人声很多，令人无法安静。","zh-TW":"聲音或人聲很多，令人無法安靜。",ko:"소리나 목소리가 많아 조용하지 않다.",es:"Ruidoso, con muchos sonidos o voces y sin tranquilidad.",it:"Rumoroso, con molti suoni o voci e poca tranquillità.",ne:"धेरै आवाज वा स्वर भएर शान्त नभएको।",my:"အသံများစွာရှိ၍ ငြိမ်သက်မှုမရှိသော။",be:"Głośny, pełen dźwięków i głosów, niespokojny."},
  "非常に騒がしく、落ち着かない。": {fr:"Très bruyant et agité.", en:"Extremely noisy and rowdy.",vi:"Rất ồn ào và náo động.","zh-CN":"非常吵闹，令人不得安宁。","zh-TW":"非常吵鬧，令人不得安寧。",ko:"매우 시끄럽고 어수선하다.",es:"Muy ruidoso y alborotado.",it:"Molto rumoroso e caotico.",ne:"अत्यन्तै होहल्लायुक्त र अशान्त।",my:"အလွန်ဆူညံပြီး ရှုပ်ထွေးသော။",be:"Bardzo hałaśliwy i niespokojny."},
  "音や声がうるさい。": {fr:"Se dit d’un bruit ou d’une voix particulièrement gênants.", en:"Describes noise or voices that are annoyingly loud.",vi:"Âm thanh hoặc giọng nói gây khó chịu vì quá ồn.","zh-CN":"声音或人声很吵。","zh-TW":"聲音或人聲很吵。",ko:"소리나 목소리가 시끄럽다.",es:"Se dice de un sonido o una voz que resulta molesto por su volumen.",it:"Si dice di un suono o di una voce fastidiosamente rumorosi.",ne:"आवाज वा स्वर चर्को भएर झर्को लाग्ने।",my:"အသံ သို့မဟုတ် စကားသံက ဆူညံ၍ စိတ်အနှောင့်အယှက်ဖြစ်စေသော။",be:"O dźwięku lub głosie: uciążliwie głośny."},
  "人や音が多く、活気がある。": {fr:"Animé, avec beaucoup de monde et de bruit ; vivant.", en:"Lively and bustling, with many people and sounds.",vi:"Đông người, nhiều âm thanh và đầy sức sống.","zh-CN":"人多、声音多，充满活力。","zh-TW":"人多、聲音多，充滿活力。",ko:"사람과 소리가 많아 활기가 있다.",es:"Animado y bullicioso, con mucha gente y actividad.",it:"Vivace e animato, con molte persone e rumori.",ne:"धेरै मानिस र आवाज भएको, जीवन्त।",my:"လူများနှင့် အသံများစွာရှိပြီး စည်ကားသော။",be:"Tętniący życiem, pełen ludzi i dźwięków."},
  "壁などに勝手に文字や絵を書く。": {fr:"Écrire ou dessiner sans autorisation sur un mur ou une autre surface.", en:"To write or draw on a wall or other surface without permission.",vi:"Tự ý viết chữ hoặc vẽ hình lên tường hay bề mặt khác.","zh-CN":"擅自在墙壁等处写字或画画。","zh-TW":"擅自在牆壁等處寫字或畫畫。",ko:"벽 등에 마음대로 글씨나 그림을 쓰다.",es:"Escribir o dibujar sin permiso en una pared u otra superficie.",it:"Scrivere o disegnare senza permesso su un muro o un’altra superficie.",ne:"भित्तामा अनुमति बिना अक्षर वा चित्र कोर्नु।",my:"နံရံစသည်တို့တွင် ခွင့်ပြုချက်မရှိဘဲ စာရေးခြင်း သို့မဟုတ် ပုံဆွဲခြင်း။",be:"Pisać lub rysować bez pozwolenia na ścianie lub innej powierzchni."},
  "激しく動き回り、周囲を困らせる。": {fr:"Bouger violemment et sans contrôle, en dérangeant les personnes autour.", en:"To move around wildly and cause trouble for others nearby.",vi:"Di chuyển lung tung một cách dữ dội, gây phiền toái cho người xung quanh.","zh-CN":"剧烈地四处乱动，给周围的人添麻烦。","zh-TW":"劇烈地四處亂動，給周圍的人添麻煩。",ko:"심하게 뛰어다니며 주위 사람들을 곤란하게 하다.",es:"Moverse violentamente de un lado a otro y molestar a quienes están alrededor.",it:"Muoversi freneticamente e disturbare le persone intorno.",ne:"जथाभावी तीव्र रूपमा यताउता दौडेर वरपरका मानिसलाई दुःख दिनु।",my:"ပြင်းပြင်းထန်ထန် ဟိုဟိုဒီဒီ လှုပ်ရှား၍ ပတ်ဝန်းကျင်ကို အနှောင့်အယှက်ပေးခြင်း။",be:"Gwałtownie biegać i przeszkadzać osobom w pobliżu."},
  "頭を何かに強く当てる。": {fr:"Se cogner violemment la tête contre quelque chose.", en:"To bang one's head against something.",vi:"Đập mạnh đầu vào vật gì đó.","zh-CN":"头部用力撞到某物上。","zh-TW":"頭部用力撞到某物上。",ko:"머리를 무언가에 세게 부딪치다.",es:"Golpearse la cabeza fuertemente contra algo.",it:"Battere violentemente la testa contro qualcosa.",ne:"टाउको कुनै वस्तुमा जोडले ठोक्काउनु।",my:"ခေါင်းကို တစ်စုံတစ်ခုနှင့် ပြင်းပြင်းထန်ထန် တိုက်မိခြင်း။",be:"Mocno uderzyć głową o coś."},
  "拳などで相手の顔を打つ。": {fr:"Frapper le visage de quelqu’un avec le poing ou autre chose.", en:"To hit someone in the face with a fist or similar.",vi:"Đấm vào mặt người khác bằng nắm tay hoặc vật tương tự.","zh-CN":"用拳头等击打对方的脸。","zh-TW":"用拳頭等擊打對方的臉。",ko:"주먹 등으로 상대의 얼굴을 때리다.",es:"Golpear a alguien en la cara con el puño u otro objeto.",it:"Colpire il viso di qualcuno con un pugno o altro.",ne:"मुक्काले वा अन्य वस्तुले अर्को व्यक्तिको अनुहारमा हिर्काउनु।",my:"လက်သီးစသည်ဖြင့် တစ်ဖက်လူ၏ မျက်နှာကို ရိုက်ခြင်း။",be:"Uderzyć kogoś w twarz pięścią lub czymś podobnym."},
  "足を使って物を強く押し出す。": {fr:"Frapper ou pousser fortement quelque chose avec le pied.", en:"To kick something forcefully.",vi:"Dùng chân đá hoặc đẩy mạnh một vật.","zh-CN":"用脚用力踢或推某物。","zh-TW":"用腳用力踢或推某物。",ko:"발을 사용해 물건을 세게 밀어내다.",es:"Empujar o golpear algo con fuerza usando el pie.",it:"Spingere o colpire con forza qualcosa usando il piede.",ne:"खुट्टाले कुनै वस्तुलाई जोडले धकेल्नु वा हिर्काउनु।",my:"ခြေထောက်ဖြင့် ပစ္စည်းတစ်ခုကို ပြင်းပြင်းထန်ထန် တွန်းထုတ်ခြင်း။",be:"Mocno odepchnąć coś lub kopnąć stopą."},
  "猫の耳をつかんで強く引く。": {fr:"Saisir l’oreille d’un chat et tirer dessus avec force.", en:"To grab and pull a cat's ear forcefully.",vi:"Nắm tai mèo và kéo mạnh.","zh-CN":"抓住猫的耳朵用力拉。","zh-TW":"抓住貓的耳朵用力拉。",ko:"고양이의 귀를 잡고 세게 잡아당기다.",es:"Agarrar la oreja de un gato y tirar con fuerza.",it:"Afferrare l’orecchio di un gatto e tirare con forza.",ne:"बिरालोको कान समातेर जोडले तान्नु।",my:"ကြောင်၏ နားကို ကိုင်၍ ပြင်းပြင်းထန်ထန် ဆွဲခြင်း။",be:"Chwycić kota za ucho i mocno pociągnąć."},
  "動物に意地悪をしたり、苦しめたりする。": {fr:"Maltraiter un animal ou lui faire subir des actes cruels.", en:"To mistreat or torment an animal.",vi:"Ngược đãi hoặc hành hạ động vật.","zh-CN":"欺负或折磨动物。","zh-TW":"欺負或折磨動物。",ko:"동물을 괴롭히거나 학대하다.",es:"Maltratar o atormentar a un animal.",it:"Maltrattare o tormentare un animale.",ne:"जनावरलाई दुःख दिनु वा सताउनु।",my:"တိရစ္ဆာန်ကို ညှဉ်းပန်းနှိပ်စက်ခြင်း သို့မဟုတ် မကောင်းပြုခြင်း။",be:"Źle traktować lub dręczyć zwierzę."},
  "海で泳いだり遊んだりするために行く。": {fr:"Aller à la mer pour se baigner ou s’amuser dans l’eau.", en:"To go to the sea to swim or play in the water.",vi:"Đi biển để bơi hoặc vui chơi dưới nước.","zh-CN":"去海边游泳或玩水。","zh-TW":"去海邊游泳或玩水。",ko:"바다에서 수영하거나 놀기 위해 가다.",es:"Ir al mar para nadar o jugar en el agua.",it:"Andare al mare per nuotare o giocare in acqua.",ne:"समुद्रमा पौडी खेल्न वा रमाइलो गर्न जानु।",my:"ပင်လယ်တွင် ရေကူးရန် သို့မဟုတ် ကစားရန် သွားခြင်း။",be:"Jechać nad morze, żeby pływać lub bawić się w wodzie."},
  "太陽の光を浴びて過ごす。": {fr:"Passer du temps en s’exposant à la lumière du soleil.", en:"To spend time basking in the sunlight.",vi:"Dành thời gian tắm nắng.","zh-CN":"晒着太阳度过时间。","zh-TW":"曬著太陽度過時間。",ko:"햇빛을 쬐며 시간을 보내다.",es:"Pasar tiempo tomando el sol.",it:"Trascorrere del tempo al sole.",ne:"घाम ताप्दै समय बिताउनु।",my:"နေရောင်ခံရင်း အချိန်ကုန်ဆုံးခြင်း။",be:"Spędzać czas, wygrzewając się na słońcu."},
  "太陽からの光を体や物に受ける。": {fr:"Recevoir la lumière émise par le soleil.", en:"To be exposed to sunlight.",vi:"Đón ánh sáng từ mặt trời chiếu vào cơ thể hoặc vật thể.","zh-CN":"身体或物体受到太阳光照射。","zh-TW":"身體或物體受到陽光照射。",ko:"태양에서 나오는 빛을 몸이나 물체에 받다.",es:"Recibir la luz del sol sobre el cuerpo o un objeto.",it:"Ricevere la luce del sole sul corpo o su un oggetto.",ne:"शरीर वा वस्तुमा सूर्यको प्रकाश पर्नु।",my:"ကိုယ်ခန္ဓာ သို့မဟုတ် ပစ္စည်းပေါ်သို့ နေရောင်ကျရောက်ခြင်း။",be:"Otrzymywać światło słoneczne na ciele lub przedmiocie."},
  "太陽の光で肌の色が濃くなる。": {fr:"Avoir la peau qui fonce sous l’effet du soleil ; bronzer.", en:"For one's skin to darken from exposure to the sun; to tan.",vi:"Da sẫm màu hơn do tiếp xúc với ánh nắng; rám nắng.","zh-CN":"皮肤因阳光照射而变深；晒黑。","zh-TW":"皮膚因陽光照射而變深；曬黑。",ko:"햇빛 때문에 피부색이 짙어지다.",es:"La piel se oscurece por la exposición al sol; broncearse.",it:"La pelle si scurisce a causa del sole; abbronzarsi.",ne:"घामका कारण छालाको रङ गाढा हुनु; घामले डढ्नु।",my:"နေရောင်ကြောင့် အသားအရောင် ပိုမိုညိုမည်းလာခြင်း။",be:"Skóra ciemnieje pod wpływem słońca; opalać się."},
  "肌が非常に黒くなる。": {fr:"Se dit d’une peau qui devient très foncée.", en:"For the skin to become very dark.",vi:"Da trở nên rất sẫm màu.","zh-CN":"皮肤变得非常黑。","zh-TW":"皮膚變得非常黑。",ko:"피부가 매우 검게 되다.",es:"La piel se vuelve muy oscura.",it:"La pelle diventa molto scura.",ne:"छाला निकै कालो हुनु।",my:"အသားအရေ အလွန်မည်းလာခြင်း။",be:"Skóra staje się bardzo ciemna."},
  "目にかけているサングラスを取る。": {fr:"Enlever les lunettes de soleil que l’on porte.", en:"To take off the sunglasses one is wearing.",vi:"Tháo kính râm đang đeo.","zh-CN":"摘下戴着的太阳镜。","zh-TW":"摘下戴著的太陽眼鏡。",ko:"쓰고 있는 선글라스를 벗다.",es:"Quitarse las gafas de sol que se llevan puestas.",it:"Togliersi gli occhiali da sole che si indossano.",ne:"लगाइरहेको सनग्लास खोल्नु।",my:"တပ်ထားသော နေကာမျက်မှန်ကို ချွတ်ခြင်း။",be:"Zdjąć noszone okulary przeciwsłoneczne."},
  "サングラスで日光が遮られた部分の跡が肌に残っている。": {fr:"Avoir sur la peau la marque laissée par les zones protégées du soleil par les lunettes.", en:"To have a tan line on the skin where sunglasses blocked the sun.",vi:"Trên da còn lại vết rám nắng do kính râm che ánh mặt trời.","zh-CN":"皮肤上留下了被太阳镜遮挡部位的痕迹。","zh-TW":"皮膚上留下了被太陽眼鏡遮擋部位的痕跡。",ko:"선글라스가 햇빛을 가린 부분의 자국이 피부에 남아 있다.",es:"Queda en la piel la marca de la zona protegida del sol por las gafas.",it:"Sulla pelle resta il segno della zona protetta dal sole dagli occhiali.",ne:"सनग्लासले घाम छेकेको भागको दाग छालामा रहनु।",my:"နေကာမျက်မှန်ဖြင့် နေရောင်မထိသော အပိုင်း၏ အရာသည် အသားပေါ်တွင် ကျန်ရှိခြင်း။",be:"Na skórze pozostaje ślad po miejscu osłoniętym okularami przeciwsłonecznymi."},
  "体から汗が出る。": {fr:"Transpirer ; produire de la sueur.", en:"To sweat; to perspire.",vi:"Cơ thể tiết mồ hôi.","zh-CN":"身体出汗。","zh-TW":"身體流汗。",ko:"몸에서 땀이 나다.",es:"El cuerpo produce sudor; sudar.",it:"Il corpo produce sudore; sudare.",ne:"शरीरबाट पसिना निस्कनु।",my:"ခန္ဓာကိုယ်မှ ချွေးထွက်ခြင်း။",be:"Ciało wydziela pot; pocić się."},
  "水面の下へ入る。": {fr:"Descendre sous la surface de l’eau.", en:"To go beneath the surface of the water.",vi:"Đi xuống dưới mặt nước.","zh-CN":"进入水面以下。","zh-TW":"進入水面以下。",ko:"수면 아래로 들어가다.",es:"Meterse debajo de la superficie del agua.",it:"Andare sotto la superficie dell’acqua.",ne:"पानीको सतहमुनि जानु।",my:"ရေမျက်နှာပြင်အောက်သို့ ဝင်သွားခြင်း။",be:"Zanurzyć się pod powierzchnią wody."},
  "水中で息ができなくなり、沈みそうになる。": {fr:"Être en difficulté dans l’eau, ne plus pouvoir respirer et risquer de couler.", en:"To be unable to breathe in water and be at risk of drowning.",vi:"Không thể thở dưới nước và có nguy cơ bị chìm.","zh-CN":"在水中无法呼吸，眼看就要沉下去。","zh-TW":"在水中無法呼吸，眼看就要沉下去。",ko:"물속에서 숨을 쉬지 못해 가라앉을 것처럼 되다.",es:"No poder respirar bajo el agua y estar a punto de hundirse.",it:"Non riuscire a respirare sott’acqua e rischiare di affondare.",ne:"पानीमुनि सास फेर्न नसकेर डुब्न लाग्नु।",my:"ရေအောက်တွင် အသက်မရှူနိုင်တော့ဘဲ နစ်မြုပ်လုနီးပါး ဖြစ်ခြင်း။",be:"Nie móc oddychać pod wodą i być bliskim utonięcia."},
  "綱を手でしっかり握る。": {fr:"Saisir fermement une corde avec la main.", en:"To grip a rope firmly with one's hand.",vi:"Nắm chặt sợi dây bằng tay.","zh-CN":"用手紧紧抓住绳子。","zh-TW":"用手緊緊抓住繩子。",ko:"밧줄을 손으로 꽉 잡다.",es:"Agarrar firmemente una cuerda con la mano.",it:"Afferrare saldamente una corda con la mano.",ne:"हातले डोरीलाई बलियोसँग समात्नु।",my:"ကြိုးကို လက်ဖြင့် မြဲမြံစွာ ကိုင်ထားခြင်း။",be:"Mocno chwycić linę ręką."},
  "魚を逃げないように取る。": {fr:"Capturer un poisson pour l’empêcher de s’échapper.", en:"To catch a fish so that it cannot escape.",vi:"Bắt cá để cá không thể trốn thoát.","zh-CN":"抓住鱼，不让它逃走。","zh-TW":"抓住魚，不讓牠逃走。",ko:"물고기가 도망가지 못하게 잡다.",es:"Capturar un pez para que no pueda escapar.",it:"Catturare un pesce per impedirgli di scappare.",ne:"माछा भाग्न नपाउने गरी समात्नु।",my:"ငါးမလွတ်မြောက်စေရန် ဖမ်းယူခြင်း။",be:"Złapać rybę, żeby nie uciekła."},
  "釣り針などを使って魚を取る。": {fr:"Attraper un poisson à l’aide d’un hameçon ou d’un autre matériel de pêche.", en:"To catch a fish using a hook or other fishing equipment.",vi:"Bắt cá bằng lưỡi câu hoặc dụng cụ câu cá khác.","zh-CN":"用鱼钩等工具捕鱼。","zh-TW":"用魚鉤等工具捕魚。",ko:"낚싯바늘 등을 사용해 물고기를 잡다.",es:"Atrapar peces con un anzuelo u otro equipo de pesca.",it:"Pescare usando un amo o un’altra attrezzatura da pesca.",ne:"माछा मार्ने काँडो आदि प्रयोग गरेर माछा समात्नु।",my:"ငါးမျှားချိတ် စသည်တို့ကို အသုံးပြု၍ ငါးဖမ်းခြင်း။",be:"Łowić ryby za pomocą haczyka lub innego sprzętu wędkarskiego."},
  "魚が網に絡まって、抜けられなくなる。": {fr:"Se dit d’un poisson qui se retrouve pris dans un filet et ne peut plus s’en dégager.", en:"For a fish to become entangled in a net and unable to get free.",vi:"Cá bị mắc vào lưới và không thể thoát ra.","zh-CN":"鱼缠在网上，无法脱身。","zh-TW":"魚纏在網上，無法脫身。",ko:"물고기가 그물에 걸려 빠져나오지 못하다.",es:"Un pez queda enredado en una red y no puede soltarse.",it:"Un pesce rimane impigliato in una rete e non riesce a liberarsi.",ne:"माछा जालमा अल्झिएर निस्कन नसक्नु।",my:"ငါးသည် ပိုက်ကွန်တွင် ငြိတွယ်ပြီး မလွတ်မြောက်နိုင်ခြင်း။",be:"Ryba zaplątuje się w sieć i nie może się uwolnić."},
  "シャワーの水を体に当てて洗う。": {fr:"Se laver en faisant couler l’eau de la douche sur son corps.", en:"To wash by letting shower water run over one's body.",vi:"Tắm bằng cách để nước vòi sen chảy lên cơ thể.","zh-CN":"让淋浴水冲洗身体。","zh-TW":"讓淋浴水沖洗身體。",ko:"샤워 물을 몸에 맞으며 씻다.",es:"Lavarse dejando que el agua de la ducha caiga sobre el cuerpo.",it:"Lavarsi lasciando scorrere l’acqua della doccia sul corpo.",ne:"शावरको पानी शरीरमा खसालेर नुहाउनु।",my:"ရေချိုးခန်းရေပန်းမှ ရေကို ကိုယ်ပေါ်ကျစေ၍ ဆေးကြောခြင်း။",be:"Myć się, polewając ciało wodą z prysznica."},
  "光がまったくなく、非常に暗い部屋。": {fr:"Pièce extrêmement sombre, où il n’y a aucune lumière.", en:"A very dark room with no light at all.",vi:"Căn phòng rất tối, hoàn toàn không có ánh sáng.","zh-CN":"完全没有光线、非常黑暗的房间。","zh-TW":"完全沒有光線、非常黑暗的房間。",ko:"빛이 전혀 없어 매우 어두운 방.",es:"Habitación muy oscura, sin nada de luz.",it:"Stanza molto buia, senza alcuna luce.",ne:"प्रकाश बिल्कुल नभएको अत्यन्त अँध्यारो कोठा।",my:"အလင်းရောင် လုံးဝမရှိဘဲ အလွန်မှောင်မိုက်သော အခန်း။",be:"Bardzo ciemny pokój, w którym nie ma wcale światła."},
  "服のボタンを留めた状態から外す。": {fr:"Défaire les boutons d’un vêtement.", en:"To unbutton a piece of clothing.",vi:"Cởi hoặc tháo các cúc áo đang cài.","zh-CN":"解开衣服上扣好的纽扣。","zh-TW":"解開衣服上扣好的鈕扣。",ko:"옷의 단추를 풀다.",es:"Desabrochar los botones de una prenda.",it:"Sbottonare un indumento.",ne:"लुगामा लगाइएका टाँक खोल्नु।",my:"အဝတ်အစား၏ ကြယ်သီးများကို ဖြုတ်ခြင်း။",be:"Rozpiąć guziki ubrania."},
  "ロープを握って体を支える。": {fr:"S’agripper à une corde pour soutenir son corps.", en:"To hold onto a rope for support.",vi:"Nắm dây thừng để đỡ cơ thể.","zh-CN":"抓住绳子支撑身体。","zh-TW":"抓住繩子支撐身體。",ko:"로프를 잡고 몸을 지탱하다.",es:"Sostener el cuerpo agarrándose a una cuerda.",it:"Sostenere il corpo aggrappandosi a una corda.",ne:"डोरी समातेर शरीरलाई अड्याउनु।",my:"ကြိုးကို ကိုင်၍ ကိုယ်ခန္ဓာကို ထိန်းထားခြင်း။",be:"Podtrzymywać ciało, trzymając się liny."},
  "警察などに取り押さえられる。": {fr:"Être maîtrisé et arrêté par la police ou une autre autorité.", en:"To be apprehended or restrained by the police or another authority.",vi:"Bị cảnh sát hoặc cơ quan chức năng khống chế và bắt giữ.","zh-CN":"被警察等制服并抓获。","zh-TW":"被警察等制伏並逮捕。",ko:"경찰 등에게 제압당해 붙잡히다.",es:"Ser reducido y detenido por la policía u otra autoridad.",it:"Essere immobilizzato e fermato dalla polizia o da un’altra autorità.",ne:"प्रहरी आदिद्वारा नियन्त्रणमा लिएर पक्राउ पर्नु।",my:"ရဲတပ်ဖွဲ့စသည်တို့က ထိန်းချုပ်ဖမ်းဆီးခြင်းခံရခြင်း။",be:"Zostać obezwładnionym i zatrzymanym przez policję lub inne służby."},
  "棚を上から吊り下げて設置する。": {fr:"Installer une étagère en la suspendant par le haut.", en:"To install a shelf by suspending it from above.",vi:"Lắp đặt kệ bằng cách treo từ phía trên xuống.","zh-CN":"从上方悬挂安装架子。","zh-TW":"從上方懸掛安裝架子。",ko:"선반을 위에서 매달아 설치하다.",es:"Instalar un estante colgándolo desde arriba.",it:"Installare una mensola sospendendola dall’alto.",ne:"माथिबाट झुन्ड्याएर र्‍याक स्थापना गर्नु।",my:"စင်ကို အပေါ်မှ ချိတ်ဆွဲ၍ တပ်ဆင်ခြင်း။",be:"Zamontować półkę, podwieszając ją od góry."},
  "だましの手口にだまされる。": {fr:"Se faire tromper par une escroquerie ou une ruse.", en:"To fall for a scam or trick.",vi:"Bị lừa bởi một mánh khóe hoặc thủ đoạn gian dối.","zh-CN":"被欺骗手段或骗局所骗。","zh-TW":"被欺騙手法或詐騙所騙。",ko:"속임수나 사기 수법에 속다.",es:"Caer en una estafa o un engaño.",it:"Farsi ingannare da una truffa o da un raggiro.",ne:"छल वा ठगीको तरिकाबाट झुक्किनु।",my:"လှည့်ဖြားသည့် နည်းလမ်း သို့မဟုတ် လိမ်လည်မှုကြောင့် အလိမ်ခံရခြင်း။",be:"Dać się oszukać podstępowi lub sztuczce."},
  "物を何かに掛けたり、絡ませたりする。": {fr:"Accrocher ou enchevêtrer un objet à quelque chose.", en:"To hook or snag something onto another object.",vi:"Móc hoặc làm vướng một vật vào thứ gì đó.","zh-CN":"把东西挂在某物上或缠绕起来。","zh-TW":"把東西掛在某物上或纏繞起來。",ko:"물건을 무언가에 걸거나 얽히게 하다.",es:"Enganchar o enredar un objeto en algo.",it:"Appendere o impigliare un oggetto a qualcosa.",ne:"कुनै वस्तुलाई अर्को वस्तुमा झुन्ड्याउनु वा अल्झाउनु।",my:"ပစ္စည်းတစ်ခုကို အခြားအရာတွင် ချိတ်ဆွဲခြင်း သို့မဟုတ် ငြိတွယ်စေခြင်း။",be:"Zaczepić lub zaplątać coś o inny przedmiot."},
  "オールを使ってボートを進める。": {fr:"Faire avancer un bateau à l’aide de rames.", en:"To propel a boat using oars.",vi:"Dùng mái chèo để đẩy thuyền tiến về phía trước.","zh-CN":"用船桨使小船前进。","zh-TW":"用船槳使小船前進。",ko:"노를 사용해 보트를 나아가게 하다.",es:"Hacer avanzar una barca utilizando remos.",it:"Far avanzare una barca usando i remi.",ne:"चप्पु प्रयोग गरेर डुङ्गा अघि बढाउनु।",my:"လှော်တက်ကို အသုံးပြု၍ လှေကို ရှေ့သို့ မောင်းနှင်ခြင်း။",be:"Napędzać łódź za pomocą wioseł."},
  "ボートが上下逆さまになる。": {fr:"Se dit d’un bateau qui se retourne, quille vers le haut.", en:"For a boat to capsize and turn upside down.",vi:"Thuyền bị lật úp.","zh-CN":"小船翻转，底朝上。","zh-TW":"小船翻覆，底朝上。",ko:"보트가 뒤집혀 거꾸로 되다.",es:"Una barca vuelca y queda boca abajo.",it:"Una barca si capovolge.",ne:"डुङ्गा उल्टो पल्टिनु।",my:"လှေသည် ဇောက်ထိုးလှန်တက်သွားခြင်း။",be:"Łódź wywraca się do góry dnem."},
  "ボートがどこへ行ったか、現在どこにあるか。": {fr:"La direction prise par un bateau ou l’endroit où il se trouve actuellement.", en:"Where a boat has gone or where it is currently located.",vi:"Thuyền đã đi đâu hoặc hiện đang ở đâu.","zh-CN":"船去了哪里，或者现在在哪里。","zh-TW":"船去了哪裡，或者現在在哪裡。",ko:"보트가 어디로 갔는지, 현재 어디에 있는지.",es:"Adónde ha ido una embarcación o dónde se encuentra ahora.",it:"Dove è andata una barca o dove si trova attualmente.",ne:"डुङ्गा कहाँ गयो वा अहिले कहाँ छ भन्ने कुरा।",my:"လှေသည် မည်သည့်နေရာသို့ သွားခဲ့သည် သို့မဟုတ် ယခု မည်သည့်နေရာတွင် ရှိသည်။",be:"Dokąd odpłynęła łódź lub gdzie obecnie się znajduje."},
  "ペダルを足で踏んで自転車を進める。": {fr:"Faire avancer un vélo en appuyant sur les pédales avec les pieds.", en:"To move a bicycle forward by pedaling.",vi:"Đạp bàn đạp bằng chân để xe đạp di chuyển.","zh-CN":"用脚踩踏板使自行车前进。","zh-TW":"用腳踩踏板使自行車前進。",ko:"페달을 발로 밟아 자전거를 움직이다.",es:"Hacer avanzar una bicicleta pisando los pedales con los pies.",it:"Far avanzare una bicicletta premendo i pedali con i piedi.",ne:"खुट्टाले पेडल थिचेर साइकल अघि बढाउनु।",my:"ခြေထောက်ဖြင့် ပက်ဒယ်ကို နင်း၍ စက်ဘီးကို ရှေ့သို့ ရွှေ့ခြင်း။",be:"Napędzać rower, naciskając pedały stopami."},
  "物の上下や表裏を逆にする。": {fr:"Retourner un objet pour en inverser le haut et le bas ou l’endroit et l’envers.", en:"To turn something upside down or inside out.",vi:"Lật ngược trên dưới hoặc mặt trái phải của một vật.","zh-CN":"把物品的上下或正反面颠倒过来。","zh-TW":"把物品的上下或正反面顛倒過來。",ko:"물건의 위아래나 앞뒤를 거꾸로 하다.",es:"Dar la vuelta a un objeto, invirtiendo su parte superior e inferior o su anverso y reverso.",it:"Capovolgere un oggetto, invertendone l’alto e il basso o il diritto e il rovescio.",ne:"वस्तुको माथि-तल वा अगाडि-पछाडि उल्टो पार्नु।",my:"ပစ္စည်းတစ်ခု၏ အပေါ်အောက် သို့မဟုတ် အတွင်းအပြင်ကို ပြောင်းပြန်လှန်ခြင်း။",be:"Odwrócić przedmiot do góry nogami lub na drugą stronę."},
  "どこにいるのか分からなくなること。": {fr:"Fait de ne plus savoir où se trouve une personne ou une chose.", en:"The state of not knowing where someone or something is.",vi:"Việc không còn biết một người hoặc vật đang ở đâu.","zh-CN":"不知道某人或某物在哪里。","zh-TW":"不知道某人或某物在哪裡。",ko:"어디에 있는지 알 수 없게 되는 것.",es:"El hecho de dejar de saber dónde está alguien o algo.",it:"Il fatto di non sapere più dove si trova qualcuno o qualcosa.",ne:"कोही वा कुनै वस्तु कहाँ छ भन्ने थाहा नहुनु।",my:"တစ်စုံတစ်ဦး သို့မဟုတ် ပစ္စည်းတစ်ခု မည်သည့်နေရာတွင် ရှိသည်ကို မသိတော့ခြင်း။",be:"Sytuacja, w której nie wiadomo, gdzie ktoś lub coś się znajduje."},
  "サメがこちらの近くへ移動してくる。": {fr:"Un requin se déplace pour s’approcher de nous.", en:"A shark moves closer to us.",vi:"Cá mập di chuyển đến gần phía chúng ta.","zh-CN":"鲨鱼向我们这边靠近。","zh-TW":"鯊魚向我們這邊靠近。",ko:"상어가 이쪽 가까이로 다가오다.",es:"Un tiburón se acerca hacia nosotros.",it:"Uno squalo si avvicina a noi.",ne:"सार्क हामीतिर नजिक आउनु।",my:"ငါးမန်းသည် ကျွန်ုပ်တို့အနီးသို့ ရွေ့လျားလာခြင်း။",be:"Rekin zbliża się w naszym kierunku."},
  "いろいろな場所へ行く。": {fr:"Se rendre dans différents endroits.", en:"To go to various places.",vi:"Đi đến nhiều nơi khác nhau.","zh-CN":"去各种各样的地方。","zh-TW":"去各式各樣的地方。",ko:"여러 곳에 가다.",es:"Ir a distintos lugares.",it:"Andare in luoghi diversi.",ne:"विभिन्न ठाउँहरूमा जानु।",my:"နေရာအမျိုးမျိုးသို့ သွားခြင်း။",be:"Odwiedzać różne miejsca."},
  "さまざまな場所。": {fr:"Différents endroits ; une variété de lieux.", en:"Various places; a range of locations.",vi:"Nhiều địa điểm khác nhau.","zh-CN":"各种各样的地方。","zh-TW":"各式各樣的地方。",ko:"여러 가지 장소.",es:"Diversos lugares.",it:"Luoghi diversi e vari.",ne:"विभिन्न ठाउँहरू।",my:"နေရာအမျိုးမျိုး။",be:"Różne miejsca."},
  "焼却できる種類のごみ。": {fr:"Déchets qui peuvent être incinérés.", en:"Waste that can be incinerated.",vi:"Loại rác có thể đem đi đốt.","zh-CN":"可以焚烧的垃圾种类。","zh-TW":"可以焚燒的垃圾種類。",ko:"소각할 수 있는 종류의 쓰레기.",es:"Tipo de residuos que se pueden incinerar.",it:"Tipo di rifiuti che possono essere inceneriti.",ne:"जलाउन सकिने प्रकारको फोहोर।",my:"မီးရှို့ဖျက်ဆီးနိုင်သော အမှိုက်အမျိုးအစား။",be:"Rodzaj odpadów, które można spalać."},
  "焼却に適さない種類のごみ。": {fr:"Déchets qui ne conviennent pas à l’incinération.", en:"Waste that is unsuitable for incineration.",vi:"Loại rác không thích hợp để đốt.","zh-CN":"不适合焚烧的垃圾种类。","zh-TW":"不適合焚燒的垃圾種類。",ko:"소각하기에 적합하지 않은 종류의 쓰레기.",es:"Tipo de residuos que no son adecuados para incinerar.",it:"Tipo di rifiuti non adatti all’incenerimento.",ne:"जलाउन उपयुक्त नभएको प्रकारको फोहोर।",my:"မီးရှို့ရန် မသင့်လျော်သော အမှိုက်အမျိုးအစား။",be:"Rodzaj odpadów, które nie nadają się do spalania."},
  "調理や食事の際に出る、食べ物に関係するごみ。": {fr:"Déchets alimentaires produits lors de la préparation ou de la consommation des repas.", en:"Food waste produced when preparing or eating meals.",vi:"Rác thải thực phẩm phát sinh khi chế biến hoặc ăn uống.","zh-CN":"烹饪或用餐时产生的食物垃圾。","zh-TW":"烹調或用餐時產生的食物垃圾。",ko:"요리나 식사할 때 나오는 음식물 쓰레기.",es:"Residuos alimentarios que se producen al cocinar o comer.",it:"Rifiuti alimentari prodotti durante la preparazione o il consumo dei pasti.",ne:"खाना पकाउँदा वा खाँदा निस्कने खाद्य फोहोर।",my:"ချက်ပြုတ်ခြင်း သို့မဟုတ် အစာစားခြင်းမှ ထွက်လာသော အစားအစာအမှိုက်။",be:"Odpady spożywcze powstające podczas przygotowywania lub jedzenia posiłków."},
  "家具など、大きくて通常の収集袋に入らないごみ。": {fr:"Déchets volumineux, comme les meubles, qui ne rentrent pas dans les sacs de collecte ordinaires.", en:"Bulky waste, such as furniture, that does not fit in regular collection bags.",vi:"Rác cồng kềnh như đồ nội thất, không vừa túi thu gom thông thường.","zh-CN":"家具等体积较大、无法装入普通垃圾袋的垃圾。","zh-TW":"家具等體積較大、無法裝入一般垃圾袋的垃圾。",ko:"가구처럼 크기가 커서 일반 수거 봉투에 들어가지 않는 쓰레기.",es:"Residuos voluminosos, como muebles, que no caben en las bolsas habituales.",it:"Rifiuti ingombranti, come i mobili, che non entrano nei normali sacchi di raccolta.",ne:"फर्निचरजस्ता ठूला फोहोर, जुन सामान्य फोहोरको झोलामा अटाउँदैनन्।",my:"ပုံမှန်အမှိုက်အိတ်ထဲ မဆံ့သော ပရိဘောဂကဲ့သို့ အရွယ်အစားကြီးသည့် အမှိုက်။",be:"Odpady wielkogabarytowe, takie jak meble, które nie mieszczą się w zwykłych workach."},
  "リサイクルできる材料を含むごみ。": {fr:"Déchets contenant des matériaux pouvant être recyclés.", en:"Waste containing recyclable materials.",vi:"Rác có chứa vật liệu có thể tái chế.","zh-CN":"含有可回收材料的垃圾。","zh-TW":"含有可回收材料的垃圾。",ko:"재활용할 수 있는 재료가 포함된 쓰레기.",es:"Residuos que contienen materiales reciclables.",it:"Rifiuti che contengono materiali riciclabili.",ne:"पुनः प्रयोग गर्न सकिने सामग्री भएको फोहोर।",my:"ပြန်လည်အသုံးပြုနိုင်သော ပစ္စည်းများ ပါဝင်သည့် အမှိုက်။",be:"Odpady zawierające materiały nadające się do recyklingu."},
  "お茶を相手のところへ運ぶと申し出る表現。": {fr:"Expression par laquelle on propose d’apporter du thé à quelqu’un.", en:"An expression offering to bring tea to someone.",vi:"Cách nói đề nghị mang trà đến cho đối phương.","zh-CN":"表示主动把茶送到对方那里去的表达。","zh-TW":"表示主動把茶送到對方那裡去的說法。",ko:"상대에게 차를 가져다주겠다고 제안하는 표현.",es:"Expresión para ofrecerse a llevarle té a alguien.",it:"Espressione con cui ci si offre di portare il tè a qualcuno.",ne:"अर्कालाई चिया ल्याइदिने प्रस्ताव गर्ने अभिव्यक्ति।",my:"တစ်ဖက်လူထံ လက်ဖက်ရည် ယူလာပေးမည်ဟု ကမ်းလှမ်းသော အသုံးအနှုန်း။",be:"Wyrażenie, w którym oferuje się przyniesienie komuś herbaty."},
  "相手に気を使ったり世話をしたりしなくてよいと伝える表現。": {fr:"Expression indiquant à son hôte qu’il n’est pas nécessaire de se donner du mal pour nous.", en:"An expression telling a host not to go to any trouble.",vi:"Cách nói để đối phương biết rằng họ không cần phải bận tâm hay chăm sóc mình.","zh-CN":"告诉对方不必费心照顾自己的表达。","zh-TW":"告訴對方不必費心照顧自己的說法。",ko:"상대에게 신경 쓰거나 돌봐 주지 않아도 된다고 전하는 표현.",es:"Expresión para decirle a alguien que no hace falta que se preocupe ni se moleste.",it:"Espressione per dire a qualcuno che non deve preoccuparsi né darsi da fare.",ne:"अर्कालाई आफ्नो चिन्ता वा हेरचाह गर्न आवश्यक छैन भनेर बताउने अभिव्यक्ति।",my:"တစ်ဖက်လူအနေဖြင့် စိတ်ပူပန်ပေးရန် သို့မဟုတ် ဂရုစိုက်ပေးရန် မလိုကြောင်း ပြောသော အသုံးအနှုန်း။",be:"Wyrażenie informujące kogoś, że nie musi się trudzić ani nami zajmować."},
  "急がず、時間を過ごしていくよう勧める表現。": {fr:"Expression invitant quelqu’un à prendre son temps et à rester tranquillement.", en:"An expression inviting someone to take their time and relax.",vi:"Cách nói khuyên ai đó cứ thong thả, không cần vội vàng.","zh-CN":"劝对方不要着急、慢慢度过时间的表达。","zh-TW":"勸對方不要著急、慢慢度過時間的說法。",ko:"서두르지 말고 천천히 시간을 보내라고 권하는 표현.",es:"Expresión para animar a alguien a tomarse su tiempo y estar tranquilo.",it:"Espressione per invitare qualcuno a prendersela comoda e a non avere fretta.",ne:"हतार नगरी आरामसँग समय बिताउन आग्रह गर्ने अभिव्यक्ति।",my:"အလျင်မလိုဘဲ အေးအေးဆေးဆေး အချိန်ကုန်ဆုံးရန် တိုက်တွန်းသော အသုံးအနှုန်း။",be:"Wyrażenie zachęcające kogoś, by się nie spieszył i spokojnie spędził czas."},
  "大きな声で相手を叱ったり言ったりする。": {fr:"Parler très fort pour gronder quelqu’un ou lui crier dessus.", en:"To shout loudly at someone, often to scold them.",vi:"Nói lớn tiếng để mắng hoặc quát ai đó.","zh-CN":"大声责骂或训斥对方。","zh-TW":"大聲責罵或訓斥對方。",ko:"큰 소리로 상대를 꾸짖거나 야단치다.",es:"Gritarle a alguien, a menudo para regañarlo.",it:"Gridare contro qualcuno, spesso per rimproverarlo.",ne:"ठूलो स्वरमा कसैलाई गाली गर्नु वा हप्काउनु।",my:"အသံကျယ်ကျယ်ဖြင့် တစ်ဖက်လူကို ဆူပူကြိမ်းမောင်းခြင်း။",be:"Krzyczeć na kogoś, często w celu skarcenia go."},
  "船を陸地のすぐ近くまで進める。": {fr:"Amener un bateau tout près du rivage.", en:"To bring a boat close to shore.",vi:"Đưa thuyền tiến sát gần bờ.","zh-CN":"把船驶到离陆地很近的地方。","zh-TW":"把船駛到離陸地很近的地方。",ko:"배를 육지 바로 가까이까지 나아가게 하다.",es:"Acercar una embarcación hasta muy cerca de la orilla.",it:"Portare un’imbarcazione molto vicino alla riva.",ne:"डुङ्गालाई जमिनको नजिकसम्म लैजानु।",my:"လှေကို ကမ်းမြေနှင့် အလွန်နီးသောနေရာအထိ မောင်းနှင်ခြင်း။",be:"Doprowadzić łódź bardzo blisko brzegu."},
  "魚が食べたくなりそうに見える餌。": {fr:"Appât qui semble appétissant pour un poisson.", en:"Bait that looks appealing or tasty to a fish.",vi:"Mồi trông có vẻ hấp dẫn đối với cá.","zh-CN":"看起来很吸引鱼、让鱼想吃的鱼饵。","zh-TW":"看起來很吸引魚、讓魚想吃的魚餌。",ko:"물고기가 먹고 싶어 할 것처럼 보이는 미끼.",es:"Cebo que parece apetecible para un pez.",it:"Eschetta che sembra appetitosa per un pesce.",ne:"माछालाई खान मन लाग्ने जस्तो देखिने चारो।",my:"ငါးစားချင်စရာကောင်းသည့် ငါးစာ။",be:"Przynęta, która wygląda na apetyczną dla ryby."},
  "おいしくなさそうに見える。": {fr:"Avoir l’air peu appétissant ou ne pas sembler bon au goût.", en:"To look unappetizing or as if it would not taste good.",vi:"Trông có vẻ không ngon.","zh-CN":"看起来不好吃。","zh-TW":"看起來不好吃。",ko:"맛없어 보이다.",es:"Parecer poco apetitoso.",it:"Sembrare poco appetitoso.",ne:"स्वादिलो नदेखिनु।",my:"အရသာမရှိသလို မြင်ရခြင်း။",be:"Wyglądać na niesmaczne."},
  "銀行口座から現金を取り出す。": {fr:"Retirer de l’argent liquide de son compte bancaire.", en:"To withdraw cash from a bank account.",vi:"Rút tiền mặt từ tài khoản ngân hàng.","zh-CN":"从银行账户中取出现金。","zh-TW":"從銀行帳戶中提取現金。",ko:"은행 계좌에서 현금을 인출하다.",es:"Retirar dinero en efectivo de una cuenta bancaria.",it:"Prelevare contanti da un conto bancario.",ne:"बैंक खाताबाट नगद झिक्नु।",my:"ဘဏ်အကောင့်မှ ငွေသားထုတ်ယူခြင်း။",be:"Wypłacić gotówkę z konta bankowego."},
  "銀行にお金を預けたり出し入れしたりするための口座。": {fr:"Compte bancaire utilisé pour déposer et retirer de l’argent.", en:"A bank account used to deposit and withdraw money.",vi:"Tài khoản dùng để gửi tiền vào ngân hàng và rút tiền ra.","zh-CN":"用于在银行存取款的账户。","zh-TW":"用於在銀行存提款的帳戶。",ko:"은행에 돈을 예금하거나 입출금하기 위한 계좌.",es:"Cuenta bancaria para ingresar y retirar dinero.",it:"Conto bancario per depositare e prelevare denaro.",ne:"बैंकमा पैसा जम्मा गर्न र झिक्न प्रयोग गरिने खाता।",my:"ဘဏ်တွင် ငွေသွင်းငွေထုတ်ပြုလုပ်ရန် အသုံးပြုသော အကောင့်။",be:"Konto bankowe służące do wpłacania i wypłacania pieniędzy."},
  "決まった日に口座から自動的にお金が差し引かれる。": {fr:"Une somme est automatiquement prélevée du compte à une date fixée.", en:"Money is automatically deducted from an account on a set date.",vi:"Tiền tự động được trừ khỏi tài khoản vào một ngày cố định.","zh-CN":"在指定日期自动从账户中扣款。","zh-TW":"在指定日期自動從帳戶中扣款。",ko:"정해진 날짜에 계좌에서 자동으로 돈이 빠져나가다.",es:"El dinero se descuenta automáticamente de la cuenta en una fecha determinada.",it:"Il denaro viene addebitato automaticamente sul conto in una data prestabilita.",ne:"तोकिएको दिन खाताबाट स्वतः पैसा काटिनु।",my:"သတ်မှတ်ထားသောနေ့တွင် အကောင့်မှ ငွေကို အလိုအလျောက် ဖြတ်တောက်ခြင်း။",be:"Pieniądze są automatycznie pobierane z konta w określonym dniu."},
  "授業を受けるための費用を指定の方法で支払う。": {fr:"Payer les frais nécessaires pour suivre les cours, selon la méthode indiquée.", en:"To pay tuition or class fees using the specified method.",vi:"Thanh toán học phí theo phương thức được chỉ định.","zh-CN":"按照指定方式支付上课所需的费用。","zh-TW":"按照指定方式支付上課所需的費用。",ko:"수업을 받기 위한 비용을 지정된 방법으로 지불하다.",es:"Pagar las tasas de las clases mediante el método indicado.",it:"Pagare le tasse per frequentare le lezioni con il metodo indicato.",ne:"कक्षा लिन लाग्ने शुल्क तोकिएको तरिकाले तिर्नु।",my:"သင်တန်းတက်ရန် ကုန်ကျစရိတ်ကို သတ်မှတ်ထားသော နည်းလမ်းဖြင့် ပေးချေခြင်း။",be:"Opłacić zajęcia w określony sposób."},
  "家賃を銀行口座から相手の口座へ送金する。": {fr:"Virer le loyer de son compte bancaire vers le compte du destinataire.", en:"To transfer rent from one's bank account to the recipient's account.",vi:"Chuyển tiền thuê nhà từ tài khoản ngân hàng của mình sang tài khoản của người nhận.","zh-CN":"将房租从自己的银行账户汇入对方账户。","zh-TW":"將房租從自己的銀行帳戶匯入對方帳戶。",ko:"집세를 은행 계좌에서 상대방 계좌로 송금하다.",es:"Transferir el alquiler de la propia cuenta bancaria a la cuenta del destinatario.",it:"Trasferire l’affitto dal proprio conto bancario al conto del destinatario.",ne:"आफ्नो बैंक खाताबाट घरभाडा अर्को व्यक्तिको खातामा पठाउनु।",my:"အိမ်ငှားခကို မိမိဘဏ်အကောင့်မှ တစ်ဖက်လူ၏ အကောင့်သို့ လွှဲပို့ခြင်း။",be:"Przelać czynsz ze swojego konta bankowego na konto odbiorcy."},
  "電気・ガス・水道などの料金を払う。": {fr:"Payer les factures d’électricité, de gaz, d’eau, etc.", en:"To pay utility bills such as electricity, gas, and water.",vi:"Thanh toán tiền điện, gas, nước và các tiện ích khác.","zh-CN":"支付电费、燃气费、水费等。","zh-TW":"支付電費、瓦斯費、水費等。",ko:"전기, 가스, 수도 등의 요금을 내다.",es:"Pagar las facturas de electricidad, gas, agua, etc.",it:"Pagare le bollette di elettricità, gas, acqua e simili.",ne:"बिजुली, ग्यास, पानी आदिको शुल्क तिर्नु।",my:"လျှပ်စစ်၊ ဓာတ်ငွေ့၊ ရေ စသည့် အသုံးစရိတ်များ ပေးချေခြင်း။",be:"Płacić rachunki za prąd, gaz, wodę itp."},
  "サービスを利用するための料金が必要になる。": {fr:"Le recours à un service entraîne des frais.", en:"A fee is required to use a service.",vi:"Cần trả phí để sử dụng dịch vụ.","zh-CN":"使用服务需要支付费用。","zh-TW":"使用服務需要支付費用。",ko:"서비스를 이용하기 위해 요금이 필요하다.",es:"Se requiere una tarifa para utilizar un servicio.",it:"È necessario pagare una tariffa per usufruire di un servizio.",ne:"सेवा प्रयोग गर्न शुल्क लाग्नु।",my:"ဝန်ဆောင်မှုကို အသုံးပြုရန် အခကြေးငွေ လိုအပ်ခြင်း။",be:"Korzystanie z usługi wymaga opłaty."},
  "仕事などによって入ってくるお金。": {fr:"Argent perçu grâce à son travail ou à une autre activité ; revenus.", en:"Money received from work or other activities; income.",vi:"Tiền kiếm được từ công việc hoặc hoạt động khác; thu nhập.","zh-CN":"通过工作等获得的钱；收入。","zh-TW":"透過工作等獲得的錢；收入。",ko:"일 등을 통해 들어오는 돈; 수입.",es:"Dinero que se recibe por el trabajo u otras actividades; ingresos.",it:"Denaro che si riceve dal lavoro o da altre attività; entrate.",ne:"काम आदिबाट प्राप्त हुने पैसा; आम्दानी।",my:"အလုပ်စသည်တို့မှ ရရှိလာသော ငွေကြေး၊ ဝင်ငွေ။",be:"Pieniądze otrzymywane z pracy lub innych działań; dochód."},
  "収入より支出が多い状態。": {fr:"Situation dans laquelle les dépenses dépassent les revenus.", en:"A situation in which expenses exceed income.",vi:"Tình trạng chi tiêu nhiều hơn thu nhập.","zh-CN":"支出多于收入的状态。","zh-TW":"支出多於收入的狀態。",ko:"수입보다 지출이 많은 상태.",es:"Situación en la que los gastos superan los ingresos.",it:"Situazione in cui le spese superano le entrate.",ne:"आम्दानीभन्दा खर्च बढी भएको अवस्था।",my:"ဝင်ငွေထက် အသုံးစရိတ် ပိုများနေသော အခြေအနေ။",be:"Sytuacja, w której wydatki przewyższają dochody."},
  "家で作らず、店で食事をする。": {fr:"Prendre un repas dans un restaurant ou un commerce plutôt que de le préparer chez soi.", en:"To eat at a restaurant or shop instead of cooking at home.",vi:"Ăn tại quán hoặc nhà hàng thay vì tự nấu ở nhà.","zh-CN":"不在家做饭，而是在店里吃饭。","zh-TW":"不在家煮飯，而是在店裡用餐。",ko:"집에서 요리하지 않고 가게에서 식사하다.",es:"Comer en un restaurante o establecimiento en lugar de cocinar en casa.",it:"Mangiare in un locale invece di preparare il pasto a casa.",ne:"घरमा नपकाई पसल वा रेस्टुरेन्टमा खाना खानु।",my:"အိမ်တွင် မချက်ပြုတ်ဘဲ ဆိုင်တွင် အစားအစာစားခြင်း။",be:"Jeść w lokalu zamiast przygotowywać posiłek w domu."},
  "結果として予想以上に費用がかかる。": {fr:"Au final, coûter plus cher que prévu.", en:"To end up costing more than expected.",vi:"Cuối cùng tốn kém hơn dự kiến.","zh-CN":"结果花费比预想的更多。","zh-TW":"結果花費比預期更多。",ko:"결과적으로 예상보다 비용이 더 들다.",es:"Acabar costando más de lo previsto.",it:"Finire per costare più del previsto.",ne:"अन्त्यमा सोचेभन्दा बढी खर्च लाग्नु।",my:"နောက်ဆုံးတွင် မျှော်မှန်းထားသည်ထက် ပိုမိုကုန်ကျခြင်း။",be:"Ostatecznie kosztować więcej, niż przewidywano."},
  "必要な栄養素の種類や量が一方に片寄る。": {fr:"Les types ou les quantités de nutriments nécessaires sont déséquilibrés.", en:"The types or amounts of necessary nutrients are unbalanced.",vi:"Các loại hoặc lượng chất dinh dưỡng cần thiết bị mất cân đối.","zh-CN":"所需营养素的种类或数量偏向某一方面。","zh-TW":"所需營養素的種類或數量偏向某一方面。",ko:"필요한 영양소의 종류나 양이 한쪽으로 치우치다.",es:"Los tipos o las cantidades de nutrientes necesarios están desequilibrados.",it:"I tipi o le quantità di nutrienti necessari sono sbilanciati.",ne:"आवश्यक पोषक तत्त्वको प्रकार वा मात्रा असन्तुलित हुनु।",my:"လိုအပ်သော အာဟာရဓာတ် အမျိုးအစား သို့မဟုတ် ပမာဏ မညီမျှခြင်း။",be:"Rodzaje lub ilości niezbędnych składników odżywczych są niezrównoważone."},
  "必要な栄養素を適切に含む食事。": {fr:"Repas qui contient les nutriments nécessaires dans des proportions adaptées.", en:"A meal containing the necessary nutrients in appropriate proportions.",vi:"Bữa ăn có đầy đủ chất dinh dưỡng cần thiết với tỷ lệ phù hợp.","zh-CN":"适当含有必要营养素的膳食。","zh-TW":"適當含有必要營養素的餐點。",ko:"필요한 영양소를 적절히 포함한 식사.",es:"Comida que contiene los nutrientes necesarios en proporciones adecuadas.",it:"Pasto che contiene i nutrienti necessari nelle giuste proporzioni.",ne:"आवश्यक पोषक तत्त्व उचित मात्रामा भएको भोजन।",my:"လိုအပ်သော အာဟာရဓာတ်များကို သင့်လျော်စွာ ပါဝင်သော အစားအစာ။",be:"Posiłek zawierający odpowiednie ilości niezbędnych składników odżywczych."},
  "自分の物やお金を他人・機関に任せて保管してもらう。": {fr:"Confier ses biens ou son argent à une personne ou à un organisme pour qu’ils soient gardés.", en:"To entrust one's belongings or money to a person or institution for safekeeping.",vi:"Giao tài sản hoặc tiền bạc của mình cho người hay tổ chức khác giữ hộ.","zh-CN":"把自己的物品或钱交给他人或机构保管。","zh-TW":"把自己的物品或金錢交給他人或機構保管。",ko:"자신의 물건이나 돈을 다른 사람이나 기관에 맡겨 보관하게 하다.",es:"Confiar los bienes o el dinero propios a una persona o institución para que los guarde.",it:"Affidare i propri beni o il proprio denaro a una persona o a un’istituzione perché li custodisca.",ne:"आफ्नो सामान वा पैसा अरू व्यक्ति वा संस्थालाई सुरक्षित राख्न जिम्मा दिनु।",my:"မိမိပစ္စည်း သို့မဟုတ် ငွေကို အခြားသူ သို့မဟုတ် အဖွဲ့အစည်းထံ အပ်နှံထိန်းသိမ်းစေခြင်း။",be:"Powierzyć swoje rzeczy lub pieniądze osobie albo instytucji na przechowanie."},
  "銀行口座から別の口座へお金を送ること。": {fr:"Action de transférer de l’argent d’un compte bancaire vers un autre.", en:"The act of transferring money from one bank account to another.",vi:"Việc chuyển tiền từ tài khoản ngân hàng này sang tài khoản khác.","zh-CN":"从一个银行账户向另一个账户汇款。","zh-TW":"從一個銀行帳戶向另一個帳戶匯款。",ko:"은행 계좌에서 다른 계좌로 돈을 보내는 것.",es:"El acto de transferir dinero de una cuenta bancaria a otra.",it:"L’atto di trasferire denaro da un conto bancario a un altro.",ne:"एउटा बैंक खाताबाट अर्को खातामा पैसा पठाउने काम।",my:"ဘဏ်အကောင့်တစ်ခုမှ အခြားအကောင့်တစ်ခုသို့ ငွေလွှဲခြင်း။",be:"Przelewanie pieniędzy z jednego konta bankowego na inne."},
  "商品やサービスの代金を払うこと。": {fr:"Action de payer le prix d’un produit ou d’un service.", en:"The act of paying for a product or service.",vi:"Việc thanh toán tiền cho hàng hóa hoặc dịch vụ.","zh-CN":"支付商品或服务的费用。","zh-TW":"支付商品或服務的費用。",ko:"상품이나 서비스의 대금을 지불하는 것.",es:"El acto de pagar por un producto o servicio.",it:"L’atto di pagare un prodotto o un servizio.",ne:"वस्तु वा सेवाको मूल्य तिर्ने काम।",my:"ကုန်ပစ္စည်း သို့မဟုတ် ဝန်ဆောင်မှုအတွက် ငွေပေးချေခြင်း။",be:"Płacenie za produkt lub usługę."},
  "外へ出ていくお金。": {fr:"Argent qui sort du budget ; dépenses.", en:"Money going out of a budget; expenses.",vi:"Tiền đi ra khỏi ngân sách; các khoản chi.","zh-CN":"流出的钱；支出。","zh-TW":"流出的錢；支出。",ko:"밖으로 나가는 돈; 지출.",es:"Dinero que sale del presupuesto; gastos.",it:"Denaro che esce dal bilancio; spese.",ne:"बाहिर जाने पैसा; खर्च।",my:"အပြင်သို့ ထွက်သွားသော ငွေ၊ အသုံးစရိတ်။",be:"Pieniądze wypływające z budżetu; wydatki."},
  "収入が支出を上回っている状態。": {fr:"Situation dans laquelle les revenus sont supérieurs aux dépenses.", en:"A situation in which income exceeds expenses.",vi:"Tình trạng thu nhập cao hơn chi tiêu.","zh-CN":"收入超过支出的状态。","zh-TW":"收入超過支出的狀態。",ko:"수입이 지출을 웃도는 상태.",es:"Situación en la que los ingresos superan los gastos.",it:"Situazione in cui le entrate superano le spese.",ne:"खर्चभन्दा आम्दानी बढी भएको अवस्था।",my:"အသုံးစရိတ်ထက် ဝင်ငွေ ပိုများနေသော အခြေအနေ။",be:"Sytuacja, w której dochody przewyższają wydatki."},
  "自分で料理を作って食事をする。": {fr:"Préparer soi-même son repas et le manger.", en:"To cook one's own meal and eat it.",vi:"Tự nấu ăn và dùng bữa.","zh-CN":"自己做饭吃。","zh-TW":"自己煮飯吃。",ko:"직접 요리를 해서 식사하다.",es:"Preparar uno mismo la comida y comerla.",it:"Preparare da sé il pasto e mangiarlo.",ne:"आफैँ खाना पकाएर खानु।",my:"မိမိကိုယ်တိုင် ချက်ပြုတ်ပြီး စားသောက်ခြင်း။",be:"Samodzielnie przygotować i zjeść posiłek."},
  "暮らしに必要なお金が足りなくなる。": {fr:"Ne plus avoir assez d’argent pour couvrir les besoins de la vie quotidienne.", en:"To run short of money needed for everyday living.",vi:"Không còn đủ tiền để trang trải cuộc sống hằng ngày.","zh-CN":"生活所需的钱变得不够。","zh-TW":"生活所需的錢變得不夠。",ko:"생활에 필요한 돈이 부족해지다.",es:"Quedarse sin dinero suficiente para cubrir las necesidades cotidianas.",it:"Non avere più abbastanza denaro per le necessità quotidiane.",ne:"जीवनयापनका लागि आवश्यक पैसा अपुग हुनु।",my:"နေ့စဉ်ဘဝအတွက် လိုအပ်သော ငွေ မလုံလောက်တော့ခြင်း။",be:"Zabraknąć pieniędzy na codzienne utrzymanie."},
  "食べ物に使うお金を少なくする。": {fr:"Réduire la somme dépensée pour la nourriture.", en:"To spend less money on food.",vi:"Giảm số tiền chi cho thực phẩm.","zh-CN":"减少用于食物的钱。","zh-TW":"減少用於食物的錢。",ko:"음식에 쓰는 돈을 줄이다.",es:"Reducir el dinero que se gasta en comida.",it:"Ridurre il denaro speso per il cibo.",ne:"खानामा खर्च गर्ने पैसा घटाउनु।",my:"အစားအစာအတွက် သုံးစွဲသော ငွေကို လျှော့ချခြင်း။",be:"Ograniczyć wydatki na żywność."},
  "旅行に使える時間やお金のゆとりがない。": {fr:"Ne pas disposer d’assez de temps ou d’argent pour voyager.", en:"To lack the time or money available for travel.",vi:"Không có đủ thời gian hoặc tiền bạc để đi du lịch.","zh-CN":"没有足够的时间或余钱去旅行。","zh-TW":"沒有足夠的時間或餘錢去旅行。",ko:"여행에 쓸 시간이나 돈의 여유가 없다.",es:"No disponer de tiempo ni dinero suficientes para viajar.",it:"Non avere abbastanza tempo o denaro a disposizione per viaggiare.",ne:"यात्राका लागि समय वा पैसा छुट्याउने सुविधा नहुनु।",my:"ခရီးသွားရန် အချိန် သို့မဟုတ် ငွေကြေး အပိုမရှိခြင်း။",be:"Nie mieć wystarczająco dużo czasu ani pieniędzy na podróż."},
  "入ってくるお金に見合った暮らし。": {fr:"Mode de vie adapté au niveau de ses revenus.", en:"A lifestyle suited to one's income.",vi:"Lối sống phù hợp với mức thu nhập của mình.","zh-CN":"与收入水平相称的生活方式。","zh-TW":"與收入水準相稱的生活方式。",ko:"들어오는 수입에 맞는 생활.",es:"Un estilo de vida acorde con los ingresos propios.",it:"Uno stile di vita adeguato alle proprie entrate.",ne:"आफ्नो आम्दानीअनुसारको जीवनशैली।",my:"आफ्नो आम्दानीअनुसारको जीवनशैली।",be:"Styl życia dostosowany do własnych dochodów."},
  "必要以上にお金を使って、豊かな気分を楽しむ。": {fr:"Dépenser plus que nécessaire pour profiter d’une impression d’aisance ou de luxe.", en:"To spend more than necessary to enjoy a feeling of abundance or luxury.",vi:"Tiêu tiền nhiều hơn mức cần thiết để tận hưởng cảm giác sung túc hoặc xa hoa.","zh-CN":"花费超过必要的金额，享受富裕或奢华的感觉。","zh-TW":"花費超過必要的金額，享受富裕或奢華的感覺。",ko:"필요 이상으로 돈을 써서 풍족한 기분을 즐기다.",es:"Gastar más de lo necesario para disfrutar de una sensación de abundancia o lujo.",it:"Spendere più del necessario per godersi una sensazione di ricchezza o lusso.",ne:"आवश्यकताभन्दा बढी पैसा खर्च गरेर सम्पन्नताको अनुभूति लिनु।",my:"လိုအပ်သည်ထက် ပိုမိုငွေသုံး၍ ကြွယ်ဝချမ်းသာသည့် ခံစားချက်ကို ခံစားခြင်း။",be:"Wydawać więcej, niż potrzeba, by cieszyć się poczuciem dostatku lub luksusu."},
  "必要のないことにお金を使う。": {fr:"Dépenser de l’argent pour des choses inutiles.", en:"To spend money on unnecessary things.",vi:"Tiêu tiền vào những việc không cần thiết.","zh-CN":"把钱花在不必要的事情上。","zh-TW":"把錢花在不必要的事情上。",ko:"필요 없는 일에 돈을 쓰다.",es:"Gastar dinero en cosas innecesarias.",it:"Spendere denaro per cose non necessarie.",ne:"अनावश्यक कुरामा पैसा खर्च गर्नु।",my:"မလိုအပ်သောအရာများအတွက် ငွေသုံးခြင်း။",be:"Wydawać pieniądze na niepotrzebne rzeczy."},
  "必要のない部分を取り除く。": {fr:"Retirer la partie qui n’est pas nécessaire.", en:"To remove the part that is unnecessary.",vi:"Loại bỏ phần không cần thiết.","zh-CN":"去掉不必要的部分。","zh-TW":"去掉不必要的部分。",ko:"필요 없는 부분을 제거하다.",es:"Eliminar la parte innecesaria.",it:"Eliminare la parte non necessaria.",ne:"अनावश्यक भाग हटाउनु।",my:"မလိုအပ်သော အပိုင်းကို ဖယ်ရှားခြင်း။",be:"Usunąć niepotrzebną część."},
  "別の職場や会社へ仕事を変える。": {fr:"Changer d’emploi pour travailler dans une autre entreprise ou un autre lieu de travail.", en:"To change jobs and move to another workplace or company.",vi:"Đổi việc để chuyển sang nơi làm việc hoặc công ty khác.","zh-CN":"换工作，转到其他工作单位或公司。","zh-TW":"換工作，轉到其他工作單位或公司。",ko:"다른 직장이나 회사로 직장을 옮기다.",es:"Cambiar de trabajo para ir a otra empresa o lugar de trabajo.",it:"Cambiare lavoro passando a un’altra azienda o sede.",ne:"अर्को कार्यस्थल वा कम्पनीमा काम परिवर्तन गर्नु।",my:"အခြားလုပ်ငန်းခွင် သို့မဟုတ် ကုမ္ပဏီသို့ အလုပ်ပြောင်းခြင်း။",be:"Zmienić pracę i przejść do innego miejsca lub firmy."},
  "会社から解雇される。": {fr:"Être licencié par son entreprise.", en:"To be dismissed or fired by one's company.",vi:"Bị công ty sa thải.","zh-CN":"被公司解雇。","zh-TW":"被公司解僱。",ko:"회사에서 해고당하다.",es:"Ser despedido por la empresa.",it:"Essere licenziato dall’azienda.",ne:"कम्पनीबाट बर्खास्त हुनु।",my:"ကုမ္ပဏီမှ အလုပ်ထုတ်ခံရခြင်း။",be:"Zostać zwolnionym z firmy."},
  "会社の人員整理によって職を失う。": {fr:"Perdre son emploi à la suite d’une restructuration ou d’une réduction des effectifs.", en:"To lose one's job due to company downsizing or restructuring.",vi:"Mất việc do công ty cắt giảm nhân sự hoặc tái cơ cấu.","zh-CN":"因公司裁员或重组而失去工作。","zh-TW":"因公司裁員或重組而失去工作。",ko:"회사의 인원 감축으로 일자리를 잃다.",es:"Perder el empleo debido a una reducción de plantilla o reestructuración de la empresa.",it:"Perdere il lavoro a causa di una riduzione del personale o di una ristrutturazione aziendale.",ne:"कम्पनीको कर्मचारी कटौतीका कारण जागिर गुमाउनु।",my:"ကုမ္ပဏီ၏ ဝန်ထမ်းလျှော့ချမှုကြောင့် အလုပ်ဆုံးရှုံးခြင်း။",be:"Stracić pracę wskutek redukcji zatrudnienia lub restrukturyzacji firmy."},
  "勤めている会社を辞める。": {fr:"Quitter l’entreprise dans laquelle on travaille.", en:"To leave or resign from the company one works for.",vi:"Nghỉ việc tại công ty mình đang làm.","zh-CN":"辞去目前任职的公司。","zh-TW":"辭去目前任職的公司。",ko:"다니고 있는 회사를 그만두다.",es:"Dejar la empresa en la que se trabaja.",it:"Lasciare l’azienda per cui si lavora.",ne:"आफू काम गरिरहेको कम्पनी छोड्नु।",my:"မိမိအလုပ်လုပ်နေသော ကုမ္ပဏီမှ အလုပ်ထွက်ခြင်း။",be:"Odejść z firmy, w której się pracuje."},
  "仕事を失い、職がない状態になる。": {fr:"Perdre son travail et se retrouver sans emploi.", en:"To lose one's job and become unemployed.",vi:"Mất việc và rơi vào tình trạng thất nghiệp.","zh-CN":"失去工作，变成没有职业的状态。","zh-TW":"失去工作，變成沒有職業的狀態。",ko:"일자리를 잃고 실업 상태가 되다.",es:"Perder el trabajo y quedarse desempleado.",it:"Perdere il lavoro e rimanere disoccupato.",ne:"काम गुमाएर बेरोजगार हुनु।",my:"အလုပ်ဆုံးရှုံးပြီး အလုပ်လက်မဲ့ဖြစ်ခြင်း။",be:"Stracić pracę i zostać bezrobotnym."},
  "文書や画像を紙に印刷する機械。": {fr:"Appareil qui imprime des documents ou des images sur papier.", en:"A machine that prints documents or images on paper.",vi:"Máy in tài liệu hoặc hình ảnh lên giấy.","zh-CN":"将文档或图像打印到纸上的机器。","zh-TW":"將文件或圖像列印到紙上的機器。",ko:"문서나 이미지를 종이에 인쇄하는 기계.",es:"Máquina que imprime documentos o imágenes en papel.",it:"Macchina che stampa documenti o immagini su carta.",ne:"कागजमा कागजात वा चित्र छाप्ने मेसिन।",my:"စာရွက်ပေါ်တွင် စာရွက်စာတမ်း သို့မဟုတ် ပုံများကို ပုံနှိပ်သော စက်။",be:"Urządzenie drukujące dokumenty lub obrazy na papierze."},
  "パソコンの映像や情報を表示する画面。": {fr:"Écran qui affiche les images et les informations d’un ordinateur.", en:"A screen that displays a computer's images and information.",vi:"Màn hình hiển thị hình ảnh và thông tin từ máy tính.","zh-CN":"显示电脑图像和信息的屏幕。","zh-TW":"顯示電腦影像和資訊的螢幕。",ko:"컴퓨터의 영상이나 정보를 표시하는 화면.",es:"Pantalla que muestra las imágenes y la información de un ordenador.",it:"Schermo che visualizza immagini e informazioni di un computer.",ne:"कम्प्युटरका चित्र र जानकारी देखाउने पर्दा।",my:"ကွန်ပျူတာ၏ ပုံရိပ်နှင့် အချက်အလက်များကို ပြသသော မျက်နှာပြင်။",be:"Ekran wyświetlający obrazy i informacje z komputera."},
  "コンピューターの中心となる機器。": {fr:"Équipement principal qui constitue le cœur d’un ordinateur.", en:"The main hardware unit at the core of a computer.",vi:"Thiết bị phần cứng chính, đóng vai trò trung tâm của máy tính.","zh-CN":"构成电脑核心的主要设备。","zh-TW":"構成電腦核心的主要設備。",ko:"컴퓨터의 중심이 되는 장치.",es:"Equipo principal que constituye el núcleo de un ordenador.",it:"Dispositivo principale che costituisce il nucleo di un computer.",ne:"कम्प्युटरको मुख्य भाग बन्ने उपकरण।",my:"ကွန်ပျူတာ၏ အဓိကဗဟိုဖြစ်သော စက်ပစ္စည်း။",be:"Główne urządzenie stanowiące centralną część komputera."},
  "画面上でマウスの位置を示す印。": {fr:"Repère affiché à l’écran qui indique la position de la souris.", en:"An on-screen marker showing the mouse's position.",vi:"Dấu hiệu trên màn hình cho biết vị trí của chuột.","zh-CN":"屏幕上表示鼠标位置的标记。","zh-TW":"螢幕上表示滑鼠位置的標記。",ko:"화면에서 마우스의 위치를 나타내는 표시.",es:"Marca en la pantalla que indica la posición del ratón.",it:"Segno sullo schermo che indica la posizione del mouse.",ne:"स्क्रिनमा माउसको स्थान देखाउने चिह्न।",my:"မျက်နှာပြင်ပေါ်တွင် မောက်စ်၏ တည်နေရာကို ပြသသော အမှတ်အသား။",be:"Znacznik na ekranie wskazujący położenie myszy."},
  "手で動かしてポインターを操作する入力装置。": {fr:"Périphérique d’entrée que l’on déplace avec la main pour contrôler le pointeur.", en:"An input device moved by hand to control the pointer.",vi:"Thiết bị nhập liệu được di chuyển bằng tay để điều khiển con trỏ.","zh-CN":"用手移动以控制指针的输入设备。","zh-TW":"用手移動以控制指標的輸入裝置。",ko:"손으로 움직여 포인터를 조작하는 입력 장치.",es:"Dispositivo de entrada que se mueve con la mano para controlar el puntero.",it:"Dispositivo di input che si muove con la mano per controllare il puntatore.",ne:"हातले चलाएर पोइन्टर नियन्त्रण गर्ने इनपुट उपकरण।",my:"လက်ဖြင့် ရွှေ့၍ ပွိုင့်တာကို ထိန်းချုပ်သော အဝင်ကိရိယာ။",be:"Urządzenie wejściowe przesuwane ręką w celu sterowania wskaźnikiem."},
  "画面上に表示されるアプリや書類の作業領域。": {fr:"Zone de travail affichée à l’écran pour une application ou un document.", en:"An on-screen work area for an application or document.",vi:"Khu vực làm việc của ứng dụng hoặc tài liệu hiển thị trên màn hình.","zh-CN":"屏幕上显示的应用程序或文档的工作区域。","zh-TW":"螢幕上顯示的應用程式或文件的工作區域。",ko:"화면에 표시되는 앱이나 문서의 작업 영역.",es:"Área de trabajo de una aplicación o documento que aparece en la pantalla.",it:"Area di lavoro di un’applicazione o di un documento visualizzata sullo schermo.",ne:"स्क्रिनमा देखिने एप वा कागजातको कार्यक्षेत्र।",my:"မျက်နှာပြင်ပေါ်တွင် ပြသသော အက်ပ် သို့မဟုတ် စာရွက်စာတမ်း၏ လုပ်ငန်းခွင်။",be:"Obszar roboczy aplikacji lub dokumentu wyświetlany na ekranie."},
  "文字や記号を入力するためのキーが並んだ装置。": {fr:"Périphérique composé de touches servant à saisir des lettres et des symboles.", en:"A device with keys used to enter letters and symbols.",vi:"Thiết bị có các phím dùng để nhập chữ và ký hiệu.","zh-CN":"排列着用于输入文字和符号的按键的设备。","zh-TW":"排列著用於輸入文字和符號的按鍵的裝置。",ko:"문자나 기호를 입력하기 위한 키가 배열된 장치.",es:"Dispositivo con teclas para introducir letras y símbolos.",it:"Dispositivo con tasti per inserire lettere e simboli.",ne:"अक्षर र चिह्न प्रविष्ट गर्नका लागि कुञ्जीहरू भएको उपकरण।",my:"စာလုံးနှင့် သင်္ကေတများ ရိုက်ထည့်ရန် ခလုတ်များပါသော ကိရိယာ။",be:"Urządzenie z klawiszami służącymi do wprowadzania liter i symboli."},
  "パソコンを使って、必要な作業を行う。": {fr:"Effectuer les tâches nécessaires à l’aide d’un ordinateur.", en:"To use a computer to carry out the required tasks.",vi:"Dùng máy tính để thực hiện các công việc cần thiết.","zh-CN":"使用电脑完成必要的工作。","zh-TW":"使用電腦完成必要的工作。",ko:"컴퓨터를 사용해 필요한 작업을 하다.",es:"Realizar las tareas necesarias utilizando un ordenador.",it:"Svolgere le attività necessarie usando un computer.",ne:"कम्प्युटर प्रयोग गरेर आवश्यक काम गर्नु।",my:"ကွန်ပျူတာကို အသုံးပြု၍ လိုအပ်သော အလုပ်များကို လုပ်ဆောင်ခြင်း။",be:"Wykonywać potrzebne zadania za pomocą komputera."},
  "基本的な知識や技術を十分に身につける。": {fr:"Acquérir solidement les connaissances et les compétences fondamentales.", en:"To thoroughly acquire basic knowledge and skills.",vi:"Nắm vững kiến thức và kỹ năng cơ bản.","zh-CN":"充分掌握基本知识和技能。","zh-TW":"充分掌握基本知識和技能。",ko:"기본적인 지식과 기술을 충분히 익히다.",es:"Adquirir plenamente los conocimientos y las habilidades básicas.",it:"Acquisire pienamente le conoscenze e le competenze fondamentali.",ne:"आधारभूत ज्ञान र सीप पर्याप्त रूपमा हासिल गर्नु।",my:"အခြေခံအသိပညာနှင့် ကျွမ်းကျင်မှုများကို ပြည့်စုံစွာ သင်ယူတတ်မြောက်ခြင်း။",be:"Dobrze opanować podstawową wiedzę i umiejętności."},
  "電源を入れてパソコンを使える状態にする。": {fr:"Allumer l’ordinateur et le rendre prêt à l’emploi.", en:"To turn on a computer and make it ready to use.",vi:"Bật nguồn máy tính để đưa máy vào trạng thái sẵn sàng sử dụng.","zh-CN":"打开电源，使电脑进入可使用状态。","zh-TW":"開啟電源，使電腦進入可使用狀態。",ko:"전원을 켜서 컴퓨터를 사용할 수 있는 상태로 만들다.",es:"Encender el ordenador y dejarlo listo para usar.",it:"Accendere il computer e renderlo pronto all’uso.",ne:"कम्प्युटरको पावर खोलेर प्रयोग गर्न मिल्ने अवस्थामा ल्याउनु।",my:"ပါဝါဖွင့်၍ ကွန်ပျူတာကို အသုံးပြုနိုင်သော အခြေအနေသို့ လုပ်ဆောင်ခြင်း။",be:"Włączyć komputer, aby był gotowy do użycia."},
  "パソコンをいったん終了させ、もう一度起動する。": {fr:"Éteindre ou arrêter l’ordinateur, puis le redémarrer.", en:"To shut down or stop a computer and start it again.",vi:"Tắt hoặc kết thúc hoạt động của máy tính rồi khởi động lại.","zh-CN":"先关闭电脑，然后重新启动。","zh-TW":"先關閉電腦，然後重新啟動。",ko:"컴퓨터를 일단 종료한 다음 다시 시작하다.",es:"Apagar o cerrar el ordenador y volver a iniciarlo.",it:"Spegnere o arrestare il computer e poi riavviarlo.",ne:"कम्प्युटर बन्द गरेर फेरि सुरु गर्नु।",my:"ကွန်ပျူတာကို ပိတ်ပြီးနောက် ပြန်လည်စတင်ခြင်း။",be:"Zamknąć komputer, a następnie uruchomić go ponownie."},
  "次のページや画面をモニターに出す。": {fr:"Afficher la page ou l’écran suivant sur le moniteur.", en:"To display the next page or screen on the monitor.",vi:"Hiển thị trang hoặc màn hình tiếp theo trên màn hình máy tính.","zh-CN":"在显示器上显示下一页或下一个画面。","zh-TW":"在螢幕上顯示下一頁或下一個畫面。",ko:"다음 페이지나 화면을 모니터에 표시하다.",es:"Mostrar la página o pantalla siguiente en el monitor.",it:"Visualizzare la pagina o la schermata successiva sul monitor.",ne:"अर्को पृष्ठ वा स्क्रिन मनिटरमा देखाउनु।",my:"နောက်စာမျက်နှာ သို့မဟုတ် မျက်နှာပြင်ကို မော်နီတာပေါ်တွင် ပြသခြင်း။",be:"Wyświetlić następną stronę lub ekran na monitorze."},
  "インターネット接続サービスを提供する会社と契約する。": {fr:"Souscrire un abonnement auprès d’une entreprise qui fournit un accès à Internet.", en:"To sign up with a company that provides internet access.",vi:"Đăng ký hợp đồng với công ty cung cấp dịch vụ kết nối Internet.","zh-CN":"与提供互联网接入服务的公司签订合同。","zh-TW":"與提供網際網路連線服務的公司簽約。",ko:"인터넷 접속 서비스를 제공하는 회사와 계약하다.",es:"Contratar los servicios de una empresa que proporciona acceso a Internet.",it:"Stipulare un contratto con un’azienda che fornisce l’accesso a Internet.",ne:"इन्टरनेट जडान सेवा दिने कम्पनीसँग सम्झौता गर्नु।",my:"အင်တာနက်ချိတ်ဆက်မှု ဝန်ဆောင်မှုပေးသော ကုမ္ပဏီနှင့် စာချုပ်ချုပ်ဆိုခြင်း။",be:"Zawrzeć umowę z firmą świadczącą usługi dostępu do Internetu."},
  "ネットワークを通じてインターネットを利用できる状態にする。": {fr:"Établir une connexion réseau permettant d’utiliser Internet.", en:"To connect to a network so that the internet can be used.",vi:"Kết nối mạng để có thể sử dụng Internet.","zh-CN":"通过网络连接，使其能够使用互联网。","zh-TW":"透過網路連線，使其能夠使用網際網路。",ko:"네트워크를 통해 인터넷을 이용할 수 있는 상태로 만들다.",es:"Establecer una conexión de red que permita utilizar Internet.",it:"Stabilire una connessione di rete che consenta di usare Internet.",ne:"नेटवर्कमार्फत इन्टरनेट प्रयोग गर्न सकिने अवस्था बनाउनु।",my:"ကွန်ရက်မှတစ်ဆင့် အင်တာနက် အသုံးပြုနိုင်သော အခြေအနေဖြစ်အောင် ချိတ်ဆက်ခြင်း။",be:"Nawiązać połączenie sieciowe umożliwiające korzystanie z Internetu."},
  "ネット上で情報を探す。": {fr:"Rechercher des informations sur Internet.", en:"To search for information online.",vi:"Tìm kiếm thông tin trên Internet.","zh-CN":"在网上搜索信息。","zh-TW":"在網路上搜尋資訊。",ko:"인터넷에서 정보를 찾다.",es:"Buscar información en Internet.",it:"Cercare informazioni su Internet.",ne:"इन्टरनेटमा जानकारी खोज्नु।",my:"အင်တာနက်ပေါ်တွင် အချက်အလက်ရှာဖွေခြင်း။",be:"Wyszukiwać informacje w Internecie."},
  "ウェブサイトを見て必要な情報を手に入れる。": {fr:"Consulter un site Web pour obtenir les informations nécessaires.", en:"To visit a website and obtain the information needed.",vi:"Truy cập trang web để lấy thông tin cần thiết.","zh-CN":"浏览网站并获取所需信息。","zh-TW":"瀏覽網站並取得所需資訊。",ko:"웹사이트를 보고 필요한 정보를 얻다.",es:"Consultar un sitio web para obtener la información necesaria.",it:"Visitare un sito web per ottenere le informazioni necessarie.",ne:"वेबसाइट हेरेर आवश्यक जानकारी प्राप्त गर्नु।",my:"ဝဘ်ဆိုက်ကို ကြည့်ရှုပြီး လိုအပ်သော အချက်အလက်များ ရယူခြင်း။",be:"Odwiedzić stronę internetową, aby uzyskać potrzebne informacje."},
  "ネット上のデータを自分の端末へ取り込み始める。": {fr:"Commencer à transférer des données d’Internet vers son propre appareil.", en:"To start downloading data from the internet to one's device.",vi:"Bắt đầu tải dữ liệu trên mạng về thiết bị của mình.","zh-CN":"开始将网上的数据下载到自己的设备。","zh-TW":"開始將網路上的資料下載到自己的裝置。",ko:"인터넷상의 데이터를 자신의 기기로 다운로드하기 시작하다.",es:"Empezar a descargar datos de Internet en el propio dispositivo.",it:"Iniziare a scaricare dati da Internet sul proprio dispositivo.",ne:"इन्टरनेटको डाटा आफ्नो उपकरणमा डाउनलोड गर्न सुरु गर्नु।",my:"အင်တာနက်ပေါ်ရှိ ဒေတာများကို မိမိစက်ထဲသို့ ဒေါင်းလုဒ်စတင်ခြင်း။",be:"Rozpocząć pobieranie danych z Internetu na własne urządzenie."},
  "ソフトウェアを端末に導入して使えるようにする。": {fr:"Installer un logiciel sur un appareil afin de pouvoir l’utiliser.", en:"To install software on a device so it can be used.",vi:"Cài đặt phần mềm vào thiết bị để có thể sử dụng.","zh-CN":"将软件安装到设备上，使其能够使用。","zh-TW":"將軟體安裝到裝置上，使其能夠使用。",ko:"소프트웨어를 기기에 설치해 사용할 수 있게 하다.",es:"Instalar un programa en un dispositivo para poder utilizarlo.",it:"Installare un software su un dispositivo per poterlo utilizzare.",ne:"उपकरणमा सफ्टवेयर स्थापना गरेर प्रयोग गर्न मिल्ने बनाउनु।",my:"စက်ပစ္စည်းတွင် ဆော့ဖ်ဝဲကို ထည့်သွင်း၍ အသုံးပြုနိုင်အောင် လုပ်ဆောင်ခြင်း။",be:"Zainstalować oprogramowanie na urządzeniu, aby można było z niego korzystać."},
  "スタートボタンをマウスで押す。": {fr:"Cliquer sur le bouton Démarrer avec la souris.", en:"To click the Start button with the mouse.",vi:"Nhấp vào nút Start bằng chuột.","zh-CN":"用鼠标点击开始按钮。","zh-TW":"用滑鼠點擊開始按鈕。",ko:"마우스로 시작 버튼을 클릭하다.",es:"Hacer clic en el botón Inicio con el ratón.",it:"Fare clic sul pulsante Start con il mouse.",ne:"माउसले स्टार्ट बटन क्लिक गर्नु।",my:"မောက်စ်ဖြင့် Start ခလုတ်ကို နှိပ်ခြင်း။",be:"Kliknąć myszą przycisk Start."},
  "パソコンやソフトが動かなくなる。": {fr:"Un ordinateur ou un logiciel cesse de fonctionner ou ne répond plus.", en:"A computer or software stops working or becomes unresponsive.",vi:"Máy tính hoặc phần mềm ngừng hoạt động hoặc không phản hồi.","zh-CN":"电脑或软件停止运行、失去响应。","zh-TW":"電腦或軟體停止運作或沒有回應。",ko:"컴퓨터나 소프트웨어가 작동하지 않게 되다.",es:"Un ordenador o un programa deja de funcionar o no responde.",it:"Un computer o un software smette di funzionare o non risponde.",ne:"कम्प्युटर वा सफ्टवेयर चल्न बन्द हुनु।",my:"ကွန်ပျူတာ သို့မဟုတ် ဆော့ဖ်ဝဲ အလုပ်မလုပ်တော့ခြင်း။",be:"Komputer lub program przestaje działać albo nie odpowiada."},
  "OSなどのシステムを新しい状態にする。": {fr:"Mettre à jour le système d’exploitation ou un autre système.", en:"To update an operating system or another system.",vi:"Cập nhật hệ điều hành hoặc hệ thống khác lên phiên bản mới.","zh-CN":"将操作系统等更新到新状态。","zh-TW":"將作業系統等更新到新版本。",ko:"운영 체제 등의 시스템을 새로운 상태로 업데이트하다.",es:"Actualizar el sistema operativo u otro sistema.",it:"Aggiornare il sistema operativo o un altro sistema.",ne:"अपरेटिङ सिस्टम आदि प्रणालीलाई नयाँ अवस्थामा अद्यावधिक गर्नु।",my:"OS စသည့် စနစ်များကို ဗားရှင်းအသစ်သို့ အပ်ဒိတ်လုပ်ခြင်း။",be:"Zaktualizować system operacyjny lub inny system."},
  "使う人にとって役に立つ働きや仕組み。": {fr:"Fonction ou mécanisme utile à la personne qui l’utilise.", en:"A function or feature that is useful to the user.",vi:"Chức năng hoặc cơ chế hữu ích đối với người sử dụng.","zh-CN":"对使用者有帮助的功能或机制。","zh-TW":"對使用者有幫助的功能或機制。",ko:"사용자에게 도움이 되는 기능이나 구조.",es:"Función o mecanismo útil para el usuario.",it:"Funzione o meccanismo utile per l’utente.",ne:"प्रयोगकर्ताका लागि उपयोगी कार्य वा प्रणाली।",my:"အသုံးပြုသူအတွက် အသုံးဝင်သော လုပ်ဆောင်ချက် သို့မဟုတ် စနစ်။",be:"Funkcja lub mechanizm przydatny dla użytkownika."},
  "メールを送ったり受け取ったりして連絡する。": {fr:"Communiquer en envoyant et en recevant des courriels.", en:"To communicate by sending and receiving emails.",vi:"Liên lạc bằng cách gửi và nhận email.","zh-CN":"通过发送和接收电子邮件进行联系。","zh-TW":"透過傳送和接收電子郵件聯絡。",ko:"이메일을 보내거나 받아 연락하다.",es:"Comunicarse enviando y recibiendo correos electrónicos.",it:"Comunicare inviando e ricevendo email.",ne:"इमेल पठाएर र प्राप्त गरेर सम्पर्क गर्नु।",my:"အီးမေးလ်များ ပေးပို့ခြင်းနှင့် လက်ခံခြင်းဖြင့် ဆက်သွယ်ခြင်း။",be:"Kontaktować się, wysyłając i odbierając wiadomości e-mail."},
  "メールアドレスなどを文字で打ち込む、または登録する。": {fr:"Saisir ou enregistrer une adresse e-mail ou d’autres informations au clavier.", en:"To type in or register an email address or other information.",vi:"Nhập bằng bàn phím hoặc đăng ký địa chỉ email và các thông tin khác.","zh-CN":"输入或登记电子邮件地址等文字信息。","zh-TW":"輸入或登錄電子郵件地址等文字資訊。",ko:"이메일 주소 등을 문자로 입력하거나 등록하다.",es:"Escribir o registrar una dirección de correo electrónico u otros datos.",it:"Digitare o registrare un indirizzo email o altre informazioni.",ne:"इमेल ठेगाना आदि टाइप गर्नु वा दर्ता गर्नु।",my:"အီးမေးလ်လိပ်စာစသည်တို့ကို စာလုံးဖြင့် ရိုက်ထည့်ခြင်း သို့မဟုတ် မှတ်ပုံတင်ခြင်း။",be:"Wpisać lub zarejestrować adres e-mail i inne informacje."},
  "動いているソフトや作業を終わらせる。": {fr:"Mettre fin à un logiciel en cours d’exécution ou à une opération.", en:"To end a running program or an ongoing task.",vi:"Kết thúc phần mềm đang chạy hoặc công việc đang tiến hành.","zh-CN":"结束正在运行的软件或正在进行的操作。","zh-TW":"結束正在執行的軟體或正在進行的作業。",ko:"실행 중인 소프트웨어나 작업을 종료하다.",es:"Finalizar un programa en ejecución o una tarea en curso.",it:"Terminare un programma in esecuzione o un’attività in corso.",ne:"चलिरहेको सफ्टवेयर वा काम बन्द गर्नु।",my:"လည်ပတ်နေသော ဆော့ဖ်ဝဲ သို့မဟုတ် လုပ်ငန်းကို အဆုံးသတ်ခြင်း။",be:"Zakończyć działanie uruchomionego programu lub wykonywanej czynności."},
  "作業や手続きが最後まで終わる。": {fr:"Une tâche ou une procédure arrive à son terme.", en:"A task or procedure is completed.",vi:"Công việc hoặc thủ tục được hoàn tất đến cùng.","zh-CN":"工作或手续全部完成。","zh-TW":"工作或手續全部完成。",ko:"작업이나 절차가 끝까지 완료되다.",es:"Una tarea o un procedimiento llega a completarse.",it:"Un’attività o una procedura viene portata a termine.",ne:"काम वा प्रक्रिया अन्त्यसम्म पूरा हुनु।",my:"လုပ်ငန်း သို့မဟုတ် လုပ်ထုံးလုပ်နည်း အဆုံးထိ ပြီးဆုံးခြင်း။",be:"Zadanie lub procedura zostaje ukończona."},
  "書類を新しく作る。": {fr:"Créer un nouveau document.", en:"To create a new document.",vi:"Tạo một tài liệu mới.","zh-CN":"新建一份文件。","zh-TW":"新建一份文件。",ko:"문서를 새로 만들다.",es:"Crear un documento nuevo.",it:"Creare un nuovo documento.",ne:"नयाँ कागजात तयार गर्नु।",my:"စာရွက်စာတမ်းအသစ်တစ်ခု ဖန်တီးခြင်း။",be:"Utworzyć nowy dokument."},
  "入力したひらがななどを漢字に直す。": {fr:"Convertir les hiragana saisis en kanji.", en:"To convert entered hiragana into kanji.",vi:"Chuyển hiragana đã nhập thành kanji.","zh-CN":"将输入的平假名等转换为汉字。","zh-TW":"將輸入的平假名等轉換為漢字。",ko:"입력한 히라가나 등을 한자로 변환하다.",es:"Convertir los hiragana introducidos en kanji.",it:"Convertire gli hiragana inseriti in kanji.",ne:"टाइप गरिएको हिरागाना आदिलाई कान्जीमा रूपान्तरण गर्नु।",my:"ရိုက်ထည့်ထားသော ဟီရာဂနာကို ကန်ဂျီအဖြစ် ပြောင်းလဲခြင်း။",be:"Zamienić wpisaną hiraganę na znaki kanji."},
  "不要な文字を消す。": {fr:"Effacer les caractères inutiles.", en:"To delete unnecessary characters.",vi:"Xóa các ký tự không cần thiết.","zh-CN":"删除不需要的字符。","zh-TW":"刪除不需要的字元。",ko:"불필요한 문자를 지우다.",es:"Borrar los caracteres innecesarios.",it:"Cancellare i caratteri non necessari.",ne:"अनावश्यक अक्षर हटाउनु।",my:"မလိုအပ်သော စာလုံးများကို ဖျက်ခြင်း။",be:"Usunąć niepotrzebne znaki."},
  "文章の途中で次の行に移る。": {fr:"Passer à la ligne suivante au milieu d’un texte.", en:"To move to the next line within a text.",vi:"Chuyển sang dòng tiếp theo ở giữa đoạn văn.","zh-CN":"在文章中途换到下一行。","zh-TW":"在文章中途換到下一行。",ko:"글의 중간에서 다음 줄로 넘어가다.",es:"Pasar a la línea siguiente en medio de un texto.",it:"Passare alla riga successiva nel mezzo di un testo.",ne:"लेखको बीचमा अर्को पङ्क्तिमा जानु।",my:"စာသားအလယ်တွင် နောက်တစ်ကြောင်းသို့ ရွှေ့ခြင်း။",be:"Przejść do następnego wiersza w środku tekstu."},
  "文字の大きさを決める。": {fr:"Définir la taille des caractères.", en:"To set the font size.",vi:"Chọn kích thước chữ.","zh-CN":"设定文字大小。","zh-TW":"設定文字大小。",ko:"글자 크기를 정하다.",es:"Determinar el tamaño de los caracteres.",it:"Impostare la dimensione dei caratteri.",ne:"अक्षरको आकार निर्धारण गर्नु।",my:"စာလုံးအရွယ်အစား သတ်မှတ်ခြင်း။",be:"Ustalić rozmiar czcionki."},
  "文字の書体を別のものに変える。": {fr:"Changer la police de caractères pour une autre.", en:"To change the typeface or font to another one.",vi:"Đổi kiểu phông chữ sang kiểu khác.","zh-CN":"将字体更换为另一种。","zh-TW":"將字體更換為另一種。",ko:"글꼴을 다른 것으로 바꾸다.",es:"Cambiar el tipo de letra por otro.",it:"Cambiare il carattere tipografico con un altro.",ne:"अक्षरको फन्ट अर्कोमा परिवर्तन गर्नु।",my:"စာလုံးပုံစံကို အခြားတစ်မျိုးသို့ ပြောင်းလဲခြင်း။",be:"Zmienić krój pisma na inny."},
  "文字入力位置を別の場所へ動かす。": {fr:"Déplacer le point d’insertion du texte vers un autre endroit.", en:"To move the text insertion point to another location.",vi:"Di chuyển vị trí nhập văn bản đến nơi khác.","zh-CN":"将文字输入位置移动到其他地方。","zh-TW":"將文字輸入位置移動到其他地方。",ko:"문자 입력 위치를 다른 곳으로 옮기다.",es:"Mover el punto de inserción de texto a otro lugar.",it:"Spostare il punto di inserimento del testo in un’altra posizione.",ne:"अक्षर टाइप गर्ने स्थान अर्को ठाउँमा सार्नु।",my:"စာသားရိုက်ထည့်သည့် နေရာကို အခြားနေရာသို့ ရွှေ့ခြင်း။",be:"Przenieść punkt wstawiania tekstu w inne miejsce."},
  "操作する部分を指定する。": {fr:"Désigner la partie sur laquelle on souhaite effectuer une opération.", en:"To specify the part to be manipulated.",vi:"Chỉ định phần cần thao tác.","zh-CN":"指定要操作的部分。","zh-TW":"指定要操作的部分。",ko:"조작할 부분을 지정하다.",es:"Seleccionar la parte sobre la que se va a realizar una operación.",it:"Specificare la parte su cui eseguire un’operazione.",ne:"काम गर्ने भाग निर्दिष्ट गर्नु।",my:"လုပ်ဆောင်မည့် အပိုင်းကို သတ်မှတ်ခြင်း။",be:"Wskazać część, na której ma zostać wykonana operacja."},
  "会社などに入って仕事を始める。": {fr:"Entrer dans une entreprise ou un organisme et commencer à y travailler.", en:"To join a company or organization and start working there.",vi:"Gia nhập công ty hoặc tổ chức và bắt đầu làm việc.","zh-CN":"进入公司等单位并开始工作。","zh-TW":"進入公司等單位並開始工作。",ko:"회사 등에 들어가 일을 시작하다.",es:"Entrar en una empresa u organización y empezar a trabajar.",it:"Entrare in un’azienda o organizzazione e iniziare a lavorare.",ne:"कम्पनी वा संस्थामा प्रवेश गरी काम सुरु गर्नु।",my:"ကုမ္ပဏီ သို့မဟုတ် အဖွဲ့အစည်းတွင် ဝင်ရောက်၍ အလုပ်စတင်ခြင်း။",be:"Rozpocząć pracę w firmie lub organizacji."},
  "仕事に就くために会社を探し、応募する活動。": {fr:"Démarches consistant à rechercher un emploi et à postuler auprès d’entreprises.", en:"The activity of looking for jobs and applying to companies.",vi:"Hoạt động tìm công ty và ứng tuyển để có việc làm.","zh-CN":"为了就业而寻找公司并应聘的活动。","zh-TW":"為了就業而尋找公司並應徵的活動。",ko:"취업하기 위해 회사를 찾고 지원하는 활동.",es:"Actividad de buscar empresas y presentar candidaturas para conseguir trabajo.",it:"Attività di ricerca di aziende e candidatura per trovare lavoro.",ne:"रोजगारीका लागि कम्पनी खोज्ने र आवेदन दिने गतिविधि।",my:"အလုပ်ရရှိရန် ကုမ္ပဏီရှာဖွေပြီး လျှောက်ထားသော လုပ်ဆောင်မှု။",be:"Poszukiwanie firm i składanie podań o pracę."},
  "会社が人を募集する際の条件や仕事内容などの情報。": {fr:"Informations sur les conditions de recrutement, les tâches et le poste proposé par une entreprise.", en:"Information about a company's hiring requirements, duties, and job openings.",vi:"Thông tin về điều kiện tuyển dụng và nội dung công việc mà công ty đưa ra.","zh-CN":"公司招聘时的条件、工作内容等信息。","zh-TW":"公司招募時的條件、工作內容等資訊。",ko:"회사가 사람을 모집할 때의 조건이나 업무 내용 등의 정보.",es:"Información sobre los requisitos de contratación y las funciones del puesto que ofrece una empresa.",it:"Informazioni sui requisiti di assunzione e sulle mansioni offerte da un’azienda.",ne:"कम्पनीले कर्मचारी भर्ना गर्दा तोक्ने सर्त र कामको विवरण आदि।",my:"ကုမ္ပဏီက ဝန်ထမ်းခေါ်ယူရာတွင် သတ်မှတ်သော အခြေအနေများနှင့် အလုပ်တာဝန်ဆိုင်ရာ အချက်အလက်များ။",be:"Informacje o warunkach rekrutacji i obowiązkach na danym stanowisku."},
  "応募者の経歴や資格などを記した書類を作る。": {fr:"Préparer un document présentant le parcours, les qualifications et les compétences d’un candidat.", en:"To prepare a document listing an applicant's background and qualifications.",vi:"Chuẩn bị tài liệu ghi lại quá trình học tập, kinh nghiệm và bằng cấp của ứng viên.","zh-CN":"制作记载应聘者经历和资格等内容的文件。","zh-TW":"製作記載應徵者經歷和資格等內容的文件。",ko:"지원자의 경력이나 자격 등을 적은 서류를 작성하다.",es:"Preparar un documento que recoja la trayectoria y las cualificaciones del candidato.",it:"Preparare un documento che riporti il percorso e le qualifiche del candidato.",ne:"आवेदकको अनुभव र योग्यता उल्लेख गरिएको कागजात तयार गर्नु।",my:"လျှောက်ထားသူ၏ အတွေ့အကြုံနှင့် အရည်အချင်းများကို ဖော်ပြသော စာရွက်စာတမ်း ပြုလုပ်ခြင်း။",be:"Przygotować dokument opisujący doświadczenie i kwalifikacje kandydata."},
  "応募できる年齢の範囲が決められている。": {fr:"La tranche d’âge des personnes autorisées à postuler est fixée.", en:"The age range of eligible applicants is specified.",vi:"Độ tuổi được phép ứng tuyển đã được quy định.","zh-CN":"规定了可以应聘的年龄范围。","zh-TW":"規定了可以應徵的年齡範圍。",ko:"지원할 수 있는 연령 범위가 정해져 있다.",es:"Se establece un rango de edad para poder presentar una candidatura.",it:"È stabilita una fascia d’età per potersi candidare.",ne:"आवेदन दिन पाउने उमेरको दायरा तोकिएको हुन्छ।",my:"လျှောက်ထားနိုင်သော အသက်အရွယ်အပိုင်းအခြား သတ်မှတ်ထားခြင်း။",be:"Określony jest przedział wiekowy osób mogących aplikować."},
  "仕事の経験があるかどうかを条件にしない。": {fr:"Ne pas exiger que le candidat ait déjà une expérience professionnelle.", en:"Not to require applicants to have previous work experience.",vi:"Không đặt điều kiện về việc ứng viên có kinh nghiệm làm việc hay không.","zh-CN":"不把是否有工作经验作为条件。","zh-TW":"不把是否有工作經驗作為條件。",ko:"업무 경험이 있는지 여부를 조건으로 하지 않다.",es:"No exigir como requisito que el candidato tenga experiencia laboral.",it:"Non richiedere come requisito che il candidato abbia esperienza lavorativa.",ne:"कामको अनुभव छ कि छैन भन्ने कुरालाई सर्त नबनाउनु।",my:"အလုပ်အတွေ့အကြုံရှိမရှိကို သတ်မှတ်ချက်အဖြစ် မထားခြင်း။",be:"Nie wymagać wcześniejszego doświadczenia zawodowego."},
  "働く人を雇い入れる。": {fr:"Embaucher une personne pour qu’elle travaille dans une entreprise.", en:"To hire someone to work for an organization.",vi:"Tuyển dụng một người vào làm việc.","zh-CN":"雇用人员。","zh-TW":"僱用人員。",ko:"일할 사람을 고용하다.",es:"Contratar a una persona para que trabaje.",it:"Assumere una persona per farla lavorare.",ne:"कामदारलाई रोजगारीमा राख्नु।",my:"အလုပ်လုပ်မည့်သူကို အလုပ်ခန့်ခြင်း။",be:"Zatrudnić osobę do pracy."},
  "仕事をする人の数が足りない。": {fr:"Le nombre de personnes disponibles pour travailler est insuffisant.", en:"There are not enough people available to do the work.",vi:"Số lượng người làm việc không đủ.","zh-CN":"工作人员数量不足。","zh-TW":"工作人員數量不足。",ko:"일하는 사람의 수가 부족하다.",es:"No hay suficientes personas para realizar el trabajo.",it:"Il numero di persone disponibili per lavorare non è sufficiente.",ne:"काम गर्ने मानिसको संख्या पर्याप्त नहुनु।",my:"အလုပ်လုပ်မည့်သူ အရေအတွက် မလုံလောက်ခြင်း။",be:"Brakuje osób do wykonywania pracy."},
  "期間を定めず雇用する社員を募る。": {fr:"Recruter des salariés en contrat à durée indéterminée.", en:"To recruit employees for permanent positions.",vi:"Tuyển nhân viên làm việc không xác định thời hạn.","zh-CN":"招聘无固定期限合同的员工。","zh-TW":"招募無固定期限契約的員工。",ko:"기간을 정하지 않고 고용하는 직원을 모집하다.",es:"Reclutar empleados para puestos permanentes.",it:"Reclutare dipendenti con contratto a tempo indeterminato.",ne:"निश्चित अवधि नतोकिएको रोजगारीका लागि कर्मचारी भर्ना गर्नु।",my:"သတ်မှတ်ကာလမရှိသော အလုပ်ခန့်ထားမှုအတွက် ဝန်ထမ်းခေါ်ယူခြင်း။",be:"Rekrutować pracowników na stałe stanowiska."},
  "派遣会社に登録し、派遣先で働けるようにする。": {fr:"S’inscrire auprès d’une agence d’intérim afin de pouvoir travailler dans une entreprise cliente.", en:"To register with a staffing agency and become eligible to work at a client company.",vi:"Đăng ký với công ty phái cử để có thể làm việc tại nơi được cử đến.","zh-CN":"在派遣公司登记，以便到派遣单位工作。","zh-TW":"在派遣公司登記，以便到派遣單位工作。",ko:"파견 회사에 등록해 파견된 곳에서 일할 수 있게 하다.",es:"Registrarse en una agencia de trabajo temporal para poder trabajar en una empresa cliente.",it:"Registrarsi presso un’agenzia interinale per poter lavorare presso un’azienda cliente.",ne:"कामदार पठाउने कम्पनीमा दर्ता गरी पठाइएको स्थानमा काम गर्न सक्ने बनाउनु।",my:"အလုပ်သမားစေလွှတ်ရေးကုမ္ပဏီတွင် စာရင်းသွင်း၍ စေလွှတ်သည့်နေရာတွင် အလုပ်လုပ်နိုင်ရန် ပြုလုပ်ခြင်း။",be:"Zarejestrować się w agencji pracy tymczasowej, aby móc pracować u jej klienta."},
  "会社に質問して情報を確かめる。": {fr:"Poser des questions à une entreprise afin de vérifier ou d’obtenir des informations.", en:"To ask a company questions to check or obtain information.",vi:"Hỏi công ty để xác nhận hoặc thu thập thông tin.","zh-CN":"向公司提问以确认信息。","zh-TW":"向公司提問以確認資訊。",ko:"회사에 질문해 정보를 확인하다.",es:"Preguntar a una empresa para confirmar u obtener información.",it:"Porre domande a un’azienda per verificare o ottenere informazioni.",ne:"कम्पनीलाई प्रश्न सोधेर जानकारी पुष्टि गर्नु।",my:"ကုမ္ပဏီထံ မေးမြန်း၍ အချက်အလက်များကို အတည်ပြုခြင်း။",be:"Zapytać firmę, aby uzyskać lub potwierdzić informacje."},
  "堅苦しく考えず、簡単に質問する。": {fr:"Poser une question simplement, sans se montrer trop formel ou guindé.", en:"To ask a question casually without being overly formal.",vi:"Đặt câu hỏi đơn giản, không quá câu nệ hay khách sáo.","zh-CN":"不要想得太拘谨，简单地提问。","zh-TW":"不要想得太拘謹，簡單地提問。",ko:"너무 딱딱하게 생각하지 말고 편하게 질문하다.",es:"Hacer una pregunta de forma sencilla, sin ser demasiado formal.",it:"Fare una domanda in modo semplice, senza essere troppo formali.",ne:"धेरै औपचारिक नभई सजिलै प्रश्न सोध्नु।",my:"အလွန်တင်းကျပ်စွာ မတွေးဘဲ ရိုးရိုးရှင်းရှင်း မေးမြန်းခြင်း။",be:"Zadać pytanie swobodnie, bez nadmiernej formalności."},
  "面接の場で不安や硬さを感じる。": {fr:"Se sentir nerveux ou raide pendant un entretien.", en:"To feel nervous or stiff during an interview.",vi:"Cảm thấy lo lắng hoặc căng cứng trong buổi phỏng vấn.","zh-CN":"在面试时感到不安或拘谨。","zh-TW":"在面試時感到不安或拘謹。",ko:"면접 자리에서 불안하거나 긴장된 느낌을 받다.",es:"Sentirse nervioso o tenso durante una entrevista.",it:"Sentirsi ansiosi o rigidi durante un colloquio.",ne:"अन्तर्वार्ताको समयमा चिन्ता वा तनाव महसुस गर्नु।",my:"အင်တာဗျူးတွင် စိုးရိမ်မှု သို့မဟုတ် တင်းမာမှု ခံစားရခြင်း။",be:"Odczuwać niepokój lub napięcie podczas rozmowy kwalifikacyjnej."},
  "面接の場に適した服や身だしなみ。": {fr:"Tenue et présentation adaptées à un entretien d’embauche.", en:"Clothing and appearance appropriate for a job interview.",vi:"Trang phục và diện mạo phù hợp với buổi phỏng vấn.","zh-CN":"适合面试场合的服装和仪容。","zh-TW":"適合面試場合的服裝和儀容。",ko:"면접 자리에 적합한 옷차림과 몸가짐.",es:"Ropa y aspecto adecuados para una entrevista.",it:"Abbigliamento e aspetto adeguati a un colloquio.",ne:"अन्तर्वार्ताका लागि उपयुक्त लुगा र व्यक्तिगत सजावट।",my:"အင်တာဗျူးအတွက် သင့်လျော်သော အဝတ်အစားနှင့် အသွင်အပြင်။",be:"Strój i wygląd odpowiednie na rozmowę kwalifikacyjną."},
  "一日に8時間働く勤務形態。": {fr:"Régime de travail consistant à travailler huit heures par jour.", en:"A work arrangement involving eight hours of work per day.",vi:"Chế độ làm việc tám tiếng mỗi ngày.","zh-CN":"每天工作八小时的工作形式。","zh-TW":"每天工作八小時的工作型態。",ko:"하루에 8시간 일하는 근무 형태.",es:"Modalidad laboral que consiste en trabajar ocho horas al día.",it:"Modalità di lavoro che prevede otto ore di lavoro al giorno.",ne:"दिनमा आठ घण्टा काम गर्ने कार्य प्रणाली।",my:"တစ်နေ့လျှင် ရှစ်နာရီ အလုပ်လုပ်သော အလုပ်ပုံစံ။",be:"System pracy obejmujący osiem godzin dziennie."},
  "一時間あたりの賃金を受け取って働く。": {fr:"Travailler en étant rémunéré à l’heure.", en:"To work for an hourly wage.",vi:"Làm việc và nhận tiền công tính theo giờ.","zh-CN":"按小时领取工资工作。","zh-TW":"按小時領取薪資工作。",ko:"시간당 임금을 받고 일하다.",es:"Trabajar cobrando un salario por hora.",it:"Lavorare ricevendo una paga oraria.",ne:"प्रति घण्टाको ज्याला लिएर काम गर्नु।",my:"တစ်နာရီနှုန်းဖြင့် လုပ်ခရရှိကာ အလုပ်လုပ်ခြင်း။",be:"Pracować za wynagrodzeniem godzinowym."},
  "通勤に必要な費用を会社などが支払う。": {fr:"L’entreprise ou l’employeur prend en charge les frais nécessaires aux trajets domicile-travail.", en:"The employer pays the necessary commuting expenses.",vi:"Công ty hoặc người sử dụng lao động chi trả chi phí đi lại cần thiết.","zh-CN":"公司等支付上下班所需的交通费用。","zh-TW":"公司等支付通勤所需的交通費。",ko:"통근에 필요한 비용을 회사 등이 지불하다.",es:"La empresa o el empleador paga los gastos necesarios para desplazarse al trabajo.",it:"L’azienda o il datore di lavoro paga le spese necessarie per il pendolarismo.",ne:"कार्यालय आउजाउ गर्न लाग्ने आवश्यक खर्च कम्पनीले तिर्नु।",my:"အလုပ်သို့ အသွားအပြန်အတွက် လိုအပ်သော ကုန်ကျစရိတ်ကို ကုမ္ပဏီက ပေးချေခြင်း။",be:"Firma lub pracodawca pokrywa niezbędne koszty dojazdu do pracy."},
  "働くなどしてお金を得る。": {fr:"Gagner de l’argent en travaillant ou par une autre activité.", en:"To earn money by working or through another activity.",vi:"Kiếm tiền bằng cách làm việc hoặc hoạt động khác.","zh-CN":"通过工作等获得钱财。","zh-TW":"透過工作等賺取金錢。",ko:"일 등을 해서 돈을 벌다.",es:"Ganar dinero trabajando o mediante otra actividad.",it:"Guadagnare denaro lavorando o svolgendo altre attività.",ne:"काम गरेर वा अन्य गतिविधिबाट पैसा कमाउनु।",my:"အလုပ်လုပ်ခြင်း သို့မဟုတ် အခြားလုပ်ဆောင်မှုများမှ ငွေရှာခြင်း။",be:"Zarabiać pieniądze dzięki pracy lub innej działalności."},
  "商売などによって利益を得る。": {fr:"Réaliser un bénéfice grâce à une activité commerciale ou autre.", en:"To make a profit through business or another activity.",vi:"Thu được lợi nhuận từ kinh doanh hoặc hoạt động khác.","zh-CN":"通过做生意等获得利润。","zh-TW":"透過做生意等獲得利潤。",ko:"장사 등을 통해 이익을 얻다.",es:"Obtener beneficios mediante un negocio u otra actividad.",it:"Ottenere un profitto attraverso un’attività commerciale o altro.",ne:"व्यापार आदि गरेर नाफा कमाउनु।",my:"စီးပွားရေးလုပ်ငန်းစသည်တို့မှ အမြတ်ရရှိခြင်း။",be:"Osiągać zysk dzięki działalności handlowej lub innej."},
  "店の売り上げが増え、利益が出る。": {fr:"Les ventes du magasin augmentent et celui-ci réalise des bénéfices.", en:"A shop's sales increase and it makes a profit.",vi:"Doanh số cửa hàng tăng và có lợi nhuận.","zh-CN":"店铺销售额增加并获得利润。","zh-TW":"店鋪銷售額增加並獲得利潤。",ko:"가게의 매출이 늘어 이익이 나다.",es:"Las ventas de la tienda aumentan y generan beneficios.",it:"Le vendite del negozio aumentano e producono un profitto.",ne:"पसलको बिक्री बढेर नाफा हुनु।",my:"ဆိုင်၏ ရောင်းအားတိုးလာပြီး အမြတ်ရရှိခြင်း။",be:"Sprzedaż sklepu rośnie i przynosi zysk."},
  "自分より上の立場にいる職場の人。": {fr:"Personne occupant une position hiérarchique supérieure à la sienne au travail.", en:"A person who holds a higher position than oneself at work.",vi:"Người có vị trí cấp trên mình tại nơi làm việc.","zh-CN":"职场中职位高于自己的人。","zh-TW":"職場中職位高於自己的人。",ko:"자신보다 직급이 높은 직장 사람.",es:"Persona del trabajo que ocupa un puesto superior al propio.",it:"Persona sul lavoro che ricopre una posizione superiore alla propria.",ne:"आफूभन्दा माथिल्लो पदमा रहेको सहकर्मी।",my:"မိမိထက် ရာထူးမြင့်သော လုပ်ငန်းခွင်ရှိသူ။",be:"Osoba zajmująca w pracy wyższe stanowisko niż my."},
  "会社の部の責任者。": {fr:"Responsable d’un département ou d’une division dans une entreprise.", en:"The head of a department or division in a company.",vi:"Người phụ trách một phòng ban trong công ty.","zh-CN":"公司的部门负责人。","zh-TW":"公司的部門主管。",ko:"회사의 부서 책임자.",es:"Responsable de un departamento de una empresa.",it:"Responsabile di un reparto aziendale.",ne:"कम्पनीको विभाग प्रमुख।",my:"ကုမ္ပဏီ၏ ဌာနတစ်ခုကို တာဝန်ယူသူ။",be:"Kierownik działu w firmie."},
  "会社の課の責任者。": {fr:"Responsable d’une section ou d’une équipe dans une entreprise.", en:"The head of a section or unit in a company.",vi:"Người phụ trách một tổ hoặc ban nhỏ trong công ty.","zh-CN":"公司的科室或课的负责人。","zh-TW":"公司的課級單位主管。",ko:"회사의 과 책임자.",es:"Responsable de una sección de una empresa.",it:"Responsabile di una sezione aziendale.",ne:"कम्पनीको शाखा वा उपविभाग प्रमुख।",my:"ကုမ္ပဏီ၏ အဖွဲ့ငယ် သို့မဟုတ် ဌာနခွဲတာဝန်ခံ။",be:"Kierownik sekcji w firmie."},
  "自分より先にその学校や会社などに入った人。": {fr:"Personne qui est entrée dans la même école ou entreprise avant soi ; ancien.", en:"Someone who joined the same school or company before oneself; a senior.",vi:"Người vào trường học hoặc công ty trước mình; tiền bối.","zh-CN":"比自己更早进入同一所学校或公司的人。","zh-TW":"比自己更早進入同一所學校或公司的人。",ko:"자신보다 먼저 학교나 회사 등에 들어간 사람.",es:"Persona que entró en la misma escuela o empresa antes que uno; senior.",it:"Persona entrata nella stessa scuola o azienda prima di sé; senior.",ne:"आफूभन्दा पहिले त्यही विद्यालय वा कम्पनीमा प्रवेश गरेको व्यक्ति।",my:"မိမိထက် စောစွာ ထိုကျောင်း သို့မဟုတ် ကုမ္ပဏီသို့ ဝင်ရောက်ခဲ့သူ။",be:"Osoba, która wcześniej dołączyła do tej samej szkoły lub firmy."},
  "同じ職場で働く仲間。": {fr:"Personne qui travaille dans le même lieu ou la même équipe que soi ; collègue.", en:"Someone who works at the same workplace; a colleague.",vi:"Người cùng làm việc tại một nơi; đồng nghiệp.","zh-CN":"在同一工作场所工作的伙伴；同事。","zh-TW":"在同一工作場所工作的夥伴；同事。",ko:"같은 직장에서 일하는 동료.",es:"Compañero que trabaja en el mismo lugar de trabajo.",it:"Collega che lavora nello stesso posto di lavoro.",ne:"एउटै कार्यस्थलमा काम गर्ने साथी।",my:"တူညီသော လုပ်ငန်းခွင်တွင် အလုပ်လုပ်သော လုပ်ဖော်ကိုင်ဖက်။",be:"Osoba pracująca w tym samym miejscu; współpracownik."},
  "規模の大きい会社に入社する。": {fr:"Entrer dans une grande entreprise pour y travailler.", en:"To join a large company as an employee.",vi:"Gia nhập một công ty có quy mô lớn.","zh-CN":"进入规模较大的公司工作。","zh-TW":"進入規模較大的公司工作。",ko:"규모가 큰 회사에 입사하다.",es:"Entrar a trabajar en una empresa grande.",it:"Entrare a lavorare in una grande azienda.",ne:"ठूलो आकारको कम्पनीमा जागिर सुरु गर्नु।",my:"အရွယ်အစားကြီးသော ကုမ္ပဏီတွင် အလုပ်ဝင်ခြင်း။",be:"Rozpocząć pracę w dużej firmie."},
  "4月に会社へ入り、社員として働き始める。": {fr:"Commencer à travailler comme salarié dans une entreprise au mois d’avril.", en:"To join a company as an employee in April.",vi:"Gia nhập công ty vào tháng Tư và bắt đầu làm nhân viên.","zh-CN":"四月份进入公司，开始作为员工工作。","zh-TW":"四月份進入公司，開始以員工身分工作。",ko:"4월에 회사에 들어가 사원으로 일하기 시작하다.",es:"Incorporarse a una empresa en abril y empezar a trabajar como empleado.",it:"Entrare in azienda ad aprile e iniziare a lavorare come dipendente.",ne:"अप्रिलमा कम्पनीमा प्रवेश गरी कर्मचारीका रूपमा काम सुरु गर्नु।",my:"ဧပြီလတွင် ကုမ္ပဏီသို့ ဝင်ရောက်ပြီး ဝန်ထမ်းအဖြစ် အလုပ်စတင်ခြင်း။",be:"Rozpocząć pracę w firmie jako pracownik w kwietniu."},
  "自分の会社で働く女性の社員。": {fr:"Employée de sexe féminin travaillant dans sa propre entreprise.", en:"A female employee working at one's company.",vi:"Nhân viên nữ làm việc tại công ty của mình.","zh-CN":"在自己公司工作的女性员工。","zh-TW":"在自己公司工作的女性員工。",ko:"자신의 회사에서 일하는 여성 직원.",es:"Empleada que trabaja en la propia empresa.",it:"Dipendente donna che lavora nella propria azienda.",ne:"आफ्नो कम्पनीमा काम गर्ने महिला कर्मचारी।",my:"မိမိကုမ္ပဏီတွင် အလုပ်လုပ်သော အမျိုးသမီးဝန်ထမ်း။",be:"Pracownica zatrudniona we własnej firmie."},
  "自分より経験のある人から教えてもらう。": {fr:"Recevoir des conseils ou une formation d’une personne plus expérimentée que soi.", en:"To be taught or guided by someone with more experience.",vi:"Được người có nhiều kinh nghiệm hơn chỉ dạy.","zh-CN":"接受比自己有经验的人指导。","zh-TW":"接受比自己有經驗的人指導。",ko:"자신보다 경험이 많은 사람에게 가르침을 받다.",es:"Recibir enseñanza o consejos de alguien con más experiencia.",it:"Ricevere insegnamenti o consigli da una persona più esperta.",ne:"आफूभन्दा बढी अनुभव भएको व्यक्तिबाट सिक्नु।",my:"မိမိထက် အတွေ့အကြုံပိုရှိသူထံမှ သင်ယူခြင်း။",be:"Uczyć się od osoby bardziej doświadczonej."},
  "優れた人の行動や方法を手本にする。": {fr:"Prendre pour modèle les actions ou les méthodes d’une personne remarquable.", en:"To use the actions or methods of an outstanding person as a model.",vi:"Lấy hành động hoặc phương pháp của người xuất sắc làm hình mẫu.","zh-CN":"以优秀人士的行为或方法为榜样。","zh-TW":"以優秀人士的行為或方法為榜樣。",ko:"뛰어난 사람의 행동이나 방법을 본보기로 삼다.",es:"Tomar como modelo las acciones o métodos de una persona destacada.",it:"Prendere come modello le azioni o i metodi di una persona eccellente.",ne:"उत्कृष्ट व्यक्तिको व्यवहार वा तरिकालाई नमुना मान्नु।",my:"ထူးချွန်သူ၏ လုပ်ဆောင်ပုံ သို့မဟုတ် နည်းလမ်းကို စံနမူနာယူခြင်း။",be:"Brać za wzór działania lub metody wybitnej osoby."},
  "予定の時刻より早く仕事を終えて帰る。": {fr:"Terminer le travail et rentrer avant l’heure prévue.", en:"To finish work and go home earlier than scheduled.",vi:"Kết thúc công việc và về nhà sớm hơn giờ dự định.","zh-CN":"比预定时间更早结束工作并回家。","zh-TW":"比預定時間更早結束工作並回家。",ko:"예정된 시간보다 일찍 일을 마치고 돌아가다.",es:"Terminar el trabajo y volver a casa antes de la hora prevista.",it:"Finire il lavoro e tornare a casa prima dell’orario previsto.",ne:"तोकिएको समयभन्दा पहिले काम सकेर घर फर्कनु।",my:"သတ်မှတ်ထားသော အချိန်ထက် စော၍ အလုပ်ပြီးဆုံးကာ အိမ်ပြန်ခြင်း။",be:"Skończyć pracę i wrócić do domu wcześniej, niż planowano."},
  "仕事などを一時中断して休む。": {fr:"Interrompre temporairement son travail ou une activité pour se reposer.", en:"To pause work or another activity temporarily to rest.",vi:"Tạm dừng công việc hoặc hoạt động khác để nghỉ ngơi.","zh-CN":"暂时中断工作等活动以休息。","zh-TW":"暫時中斷工作等活動以休息。",ko:"일 등을 잠시 중단하고 쉬다.",es:"Interrumpir temporalmente el trabajo u otra actividad para descansar.",it:"Interrompere temporaneamente il lavoro o un’altra attività per riposare.",ne:"काम आदि केही समय रोकेर आराम गर्नु।",my:"အလုပ်စသည်တို့ကို ခေတ္တရပ်နား၍ အနားယူခြင်း။",be:"Przerwać na chwilę pracę lub inną czynność, aby odpocząć."},
  "仕事や学校を休む日を確保する。": {fr:"S’assurer d’avoir un jour de congé au travail ou à l’école.", en:"To secure a day off from work or school.",vi:"Sắp xếp để có một ngày nghỉ làm hoặc nghỉ học.","zh-CN":"确保安排工作或学校的休息日。","zh-TW":"確保安排工作或學校的休假日。",ko:"직장이나 학교에서 쉴 날을 확보하다.",es:"Asegurarse de tener un día libre del trabajo o de la escuela.",it:"Assicurarsi di avere un giorno libero dal lavoro o dalla scuola.",ne:"काम वा विद्यालयबाट बिदा लिने दिन निश्चित गर्नु।",my:"အလုပ် သို့မဟုတ် ကျောင်းမှ နားရက်တစ်ရက် ရရှိအောင် စီစဉ်ခြင်း။",be:"Zapewnić sobie dzień wolny od pracy lub szkoły."},
  "自分の席やその場から一時的に離れる。": {fr:"S’éloigner temporairement de son siège ou de l’endroit où l’on se trouve.", en:"To leave one's seat or current place temporarily.",vi:"Tạm thời rời khỏi chỗ ngồi hoặc nơi mình đang ở.","zh-CN":"暂时离开自己的座位或所在位置。","zh-TW":"暫時離開自己的座位或所在位置。",ko:"자신의 자리나 그 장소에서 잠시 떠나다.",es:"Alejarse temporalmente del asiento o del lugar en el que uno se encuentra.",it:"Allontanarsi temporaneamente dal proprio posto o dal luogo in cui ci si trova.",ne:"आफ्नो सिट वा स्थानबाट केही समयका लागि टाढा जानु।",my:"မိမိထိုင်ခုံ သို့မဟုတ် ရှိနေသောနေရာမှ ခေတ္တခွာသွားခြင်း။",be:"Tymczasowo oddalić się od swojego miejsca lub stanowiska."},
  "達成感や価値を感じられる仕事。": {fr:"Travail dans lequel on éprouve un sentiment d’accomplissement et trouve de la valeur.", en:"Work that provides a sense of achievement and feels meaningful.",vi:"Công việc mang lại cảm giác thành tựu và ý nghĩa.","zh-CN":"能让人感到成就感和价值的工作。","zh-TW":"能讓人感到成就感和價值的工作。",ko:"성취감과 가치를 느낄 수 있는 일.",es:"Trabajo que proporciona una sensación de logro y de valor.",it:"Lavoro in cui si prova un senso di realizzazione e di valore.",ne:"उपलब्धि र मूल्य महसुस गर्न सकिने काम।",my:"အောင်မြင်မှုနှင့် တန်ဖိုးရှိမှုကို ခံစားနိုင်သော အလုပ်။",be:"Praca dająca poczucie spełnienia i wartości."},
  "休む時間がほとんどない。": {fr:"Avoir très peu de temps pour se reposer.", en:"To have almost no time to rest.",vi:"Hầu như không có thời gian nghỉ ngơi.","zh-CN":"几乎没有休息时间。","zh-TW":"幾乎沒有休息時間。",ko:"쉴 시간이 거의 없다.",es:"Tener casi nada de tiempo para descansar.",it:"Avere pochissimo tempo per riposare.",ne:"आराम गर्ने समय लगभग नहुनु।",my:"အနားယူရန် အချိန်မရှိသလောက် ဖြစ်ခြင်း။",be:"Mieć prawie wcale czasu na odpoczynek."},
  "体力が続かず、健康を保てなくなる。": {fr:"Ne plus avoir assez d’endurance et ne pas parvenir à préserver sa santé.", en:"To run out of stamina and become unable to maintain one's health.",vi:"Không còn đủ sức lực và không thể duy trì sức khỏe.","zh-CN":"体力无法持续，变得难以保持健康。","zh-TW":"體力無法持續，變得難以維持健康。",ko:"체력이 지속되지 않아 건강을 유지할 수 없게 되다.",es:"Quedarse sin resistencia física y no poder mantener la salud.",it:"Non avere più abbastanza resistenza fisica e non riuscire a mantenersi in salute.",ne:"शारीरिक शक्ति नपुगेर स्वास्थ्य कायम राख्न नसक्नु।",my:"ကိုယ်ခံအား မလုံလောက်တော့ဘဲ ကျန်းမာရေးကို ထိန်းသိမ်းမထားနိုင်ခြင်း။",be:"Stracić wytrzymałość i nie być w stanie utrzymać dobrego zdrowia."},
  "何かをしようとする意欲がない。": {fr:"Ne pas avoir la motivation ou l’envie de faire quelque chose.", en:"To have no motivation or desire to do something.",vi:"Không có động lực hoặc mong muốn làm điều gì đó.","zh-CN":"没有做某事的积极性或意愿。","zh-TW":"沒有做某事的積極性或意願。",ko:"무언가를 하려는 의욕이 없다.",es:"No tener ganas ni motivación para hacer algo.",it:"Non avere la voglia o la motivazione di fare qualcosa.",ne:"केही गर्न इच्छा वा प्रेरणा नहुनु।",my:"တစ်စုံတစ်ခုလုပ်ရန် စိတ်အားထက်သန်မှု မရှိခြင်း။",be:"Nie mieć motywacji ani chęci do zrobienia czegoś."},
  "自分より下の立場にいる職場の人。": {fr:"Personne occupant une position hiérarchique inférieure à la sienne au travail.", en:"A person who holds a lower position than oneself at work.",vi:"Người có vị trí cấp dưới mình tại nơi làm việc.","zh-CN":"职场中职位低于自己的人。","zh-TW":"職場中職位低於自己的人。",ko:"자신보다 직급이 낮은 직장 사람.",es:"Persona del trabajo que ocupa un puesto inferior al propio.",it:"Persona sul lavoro che ricopre una posizione inferiore alla propria.",ne:"आफूभन्दा तल्लो पदमा रहेको कार्यस्थलको व्यक्ति।",my:"မိမိထက် ရာထူးနိမ့်သော လုပ်ငန်းခွင်ရှိသူ။",be:"Osoba zajmująca w pracy niższe stanowisko niż my."},
  "自分より後に学校や会社などに入った人。": {fr:"Personne entrée dans la même école ou entreprise après soi ; junior.", en:"Someone who joined the same school or company after oneself; a junior.",vi:"Người vào trường học hoặc công ty sau mình; hậu bối.","zh-CN":"比自己晚进入同一所学校或公司的人。","zh-TW":"比自己晚進入同一所學校或公司的人。",ko:"자신보다 나중에 학교나 회사 등에 들어간 사람.",es:"Persona que entró en la misma escuela o empresa después de uno; junior.",it:"Persona entrata nella stessa scuola o azienda dopo di sé; junior.",ne:"आफूभन्दा पछि विद्यालय वा कम्पनीमा प्रवेश गरेको व्यक्ति।",my:"မိမိထက် နောက်ကျ၍ ကျောင်း သို့မဟုတ် ကုမ္ပဏီသို့ ဝင်ရောက်ခဲ့သူ။",be:"Osoba, która dołączyła do tej samej szkoły lub firmy później niż my."},
  "新しく会社に入った社員。": {fr:"Employé qui vient d’entrer dans une entreprise.", en:"An employee who has just joined a company.",vi:"Nhân viên mới gia nhập công ty.","zh-CN":"刚进入公司的员工。","zh-TW":"剛進入公司的員工。",ko:"새로 회사에 들어온 사원.",es:"Empleado que acaba de incorporarse a una empresa.",it:"Dipendente appena entrato in un’azienda.",ne:"भर्खरै कम्पनीमा प्रवेश गरेको कर्मचारी।",my:"ကုမ္ပဏီသို့ အသစ်ဝင်လာသော ဝန်ထမ်း။",be:"Pracownik, który niedawno dołączył do firmy."},
  "決められた時刻に遅れて到着する。": {fr:"Arriver après l’heure fixée ; être en retard.", en:"To arrive after the appointed time; to be late.",vi:"Đến muộn hơn giờ đã định.","zh-CN":"迟于规定时间到达。","zh-TW":"遲於規定時間抵達。",ko:"정해진 시간보다 늦게 도착하다.",es:"Llegar después de la hora fijada; llegar tarde.",it:"Arrivare dopo l’orario stabilito; essere in ritardo.",ne:"तोकिएको समयमा भन्दा ढिलो आइपुग्नु।",my:"သတ်မှတ်ထားသော အချိန်ထက် နောက်ကျမှ ရောက်ရှိခြင်း။",be:"Przybyć po wyznaczonej godzinie; spóźnić się."},
  "給料を受け取りながら取得できる休暇。": {fr:"Congé que l’on peut prendre tout en continuant à percevoir son salaire.", en:"Leave that can be taken while continuing to receive one's salary.",vi:"Kỳ nghỉ được hưởng trong khi vẫn nhận lương.","zh-CN":"休假期间仍可领取工资的假期。","zh-TW":"休假期間仍可領取薪水的假期。",ko:"급여를 받으면서 사용할 수 있는 휴가.",es:"Permiso que se puede disfrutar mientras se sigue cobrando el salario.",it:"Ferie o permesso che si può prendere continuando a ricevere lo stipendio.",ne:"तलब पाइरहँदा लिन सकिने बिदा।",my:"လစာဆက်လက်ရရှိနေစဉ် အသုံးပြုနိုင်သော ခွင့်ရက်။",be:"Urlop, podczas którego nadal otrzymuje się wynagrodzenie."},
  "仕事に人生の喜びや生きる意味を感じている。": {fr:"Trouver dans son travail une joie de vivre ou un sens à son existence.", en:"To find joy in life or a sense of purpose through one's work.",vi:"Cảm nhận niềm vui sống hoặc ý nghĩa cuộc đời thông qua công việc.","zh-CN":"从工作中感受到人生的快乐或生活的意义。","zh-TW":"從工作中感受到人生的快樂或生活的意義。",ko:"일에서 삶의 기쁨이나 살아가는 의미를 느끼다.",es:"Sentir alegría por la vida o encontrarle sentido a través del trabajo.",it:"Trovare gioia di vivere o un senso alla propria esistenza nel lavoro.",ne:"कामबाट जीवनको आनन्द वा बाँच्नुको अर्थ महसुस गर्नु।",my:"အလုပ်မှတစ်ဆင့် ဘဝ၏ ပျော်ရွှင်မှု သို့မဟုတ် ရှင်သန်ရခြင်း၏ အဓိပ္ပာယ်ကို ခံစားခြင်း။",be:"Odczuwać radość życia lub sens istnienia dzięki pracy."},
  "何かをする意欲が湧いてこない。": {fr:"Ne pas parvenir à trouver la motivation de faire quelque chose.", en:"To be unable to summon the motivation to do something.",vi:"Không nảy sinh động lực để làm điều gì đó.","zh-CN":"提不起做某事的积极性。","zh-TW":"提不起做某事的積極性。",ko:"무언가를 하려는 의욕이 생기지 않다.",es:"No encontrar la motivación para hacer algo.",it:"Non riuscire a trovare la motivazione per fare qualcosa.",ne:"केही गर्न प्रेरणा जाग्न नसक्नु।",my:"တစ်စုံတစ်ခုလုပ်ရန် စိတ်အားမတက်လာခြင်း။",be:"Nie móc wzbudzić w sobie motywacji do zrobienia czegoś."},
  "すべき仕事をまじめにせず、さぼる。": {fr:"Ne pas accomplir sérieusement le travail à faire et le négliger.", en:"To shirk one's duties instead of doing the required work properly.",vi:"Không nghiêm túc làm công việc phải làm và trốn tránh nhiệm vụ.","zh-CN":"不认真做应该做的工作，偷懒。","zh-TW":"不認真做應該做的工作，偷懶。",ko:"해야 할 일을 성실히 하지 않고 게으름을 피우다.",es:"Descuidar el trabajo que se debe hacer y escaquearse.",it:"Trascurare il lavoro da svolgere e battere la fiacca.",ne:"गर्नुपर्ने काम इमानदारीपूर्वक नगरी अल्छी गर्नु।",my:"လုပ်သင့်သောအလုပ်ကို အလေးအနက်မလုပ်ဘဲ ပျင်းရိခြင်း။",be:"Uchylać się od obowiązków zamiast rzetelnie wykonywać pracę."},
  "仕事上で間違いや失敗をする。": {fr:"Commettre une erreur ou un échec dans son travail.", en:"To make a mistake or fail at work.",vi:"Mắc lỗi hoặc thất bại trong công việc.","zh-CN":"在工作中犯错或失败。","zh-TW":"在工作中犯錯或失敗。",ko:"업무상 실수나 실패를 하다.",es:"Cometer un error o fracasar en el trabajo.",it:"Commettere un errore o fallire sul lavoro.",ne:"काममा गल्ती वा असफलता गर्नु।",my:"အလုပ်တွင် အမှား သို့မဟုတ် ကျရှုံးမှု ဖြစ်စေခြင်း။",be:"Popełnić błąd lub ponieść porażkę w pracy."},
  "遅刻した理由を述べて、自分を正当化しようとする。": {fr:"Donner une raison à son retard pour essayer de se justifier.", en:"To give a reason for being late in an attempt to justify oneself.",vi:"Nêu lý do đến muộn để cố biện minh cho bản thân.","zh-CN":"说明迟到的理由，试图为自己辩解。","zh-TW":"說明遲到的理由，試圖為自己辯解。",ko:"지각한 이유를 말하며 자신을 정당화하려고 하다.",es:"Dar una razón del retraso para intentar justificarse.",it:"Dare una ragione del ritardo per cercare di giustificarsi.",ne:"ढिलो आएको कारण बताएर आफूलाई सही ठहराउन खोज्नु।",my:"နောက်ကျရသည့် အကြောင်းပြချက်ကို ပြော၍ မိမိကိုယ်ကို တရားမျှတအောင် ကြိုးစားခြင်း။",be:"Podać powód spóźnienia, próbując się usprawiedliwić."},
  "気に入られるために、必要以上にお世辞を言う。": {fr:"Flatter quelqu’un excessivement pour se faire bien voir.", en:"To flatter someone excessively in order to gain their favor.",vi:"Nịnh nọt quá mức để được người khác yêu thích.","zh-CN":"为了讨人喜欢而过分说奉承话。","zh-TW":"為了討人喜歡而過分說奉承話。",ko:"마음에 들기 위해 필요 이상으로 아첨하다.",es:"Adular excesivamente a alguien para ganarse su favor.",it:"Adulare eccessivamente qualcuno per ingraziarselo.",ne:"मन जित्न आवश्यकताभन्दा बढी चापलुसी गर्नु।",my:"နှစ်သက်ခံရရန် လိုအပ်သည်ထက် ပို၍ မြှောက်ပင့်ပြောဆိုခြင်း။",be:"Nadmiernie schlebiać komuś, aby zyskać jego przychylność."},
  "非常に忙しい。": {fr:"Être extrêmement occupé ; avoir énormément de travail.", en:"To be extremely busy.",vi:"Rất bận rộn.","zh-CN":"非常忙碌。","zh-TW":"非常忙碌。",ko:"매우 바쁘다.",es:"Estar muy ocupado.",it:"Essere molto impegnato.",ne:"अत्यन्त व्यस्त हुनु।",my:"အလွန်အလုပ်များခြင်း။",be:"Być bardzo zajętym."},
  "働くことを嫌がり、楽をしようとする人。": {fr:"Personne qui n’aime pas travailler et cherche à éviter les efforts.", en:"A person who dislikes working and tries to avoid effort.",vi:"Người không thích làm việc và luôn tìm cách tránh vất vả.","zh-CN":"不喜欢工作、总想偷懒的人。","zh-TW":"不喜歡工作、總想偷懶的人。",ko:"일하기 싫어하고 편하게만 지내려는 사람.",es:"Persona a la que no le gusta trabajar y que intenta evitar el esfuerzo.",it:"Persona a cui non piace lavorare e cerca di evitare la fatica.",ne:"काम गर्न मन नपराउने र सजिलो बाटो खोज्ने व्यक्ति।",my:"အလုပ်လုပ်ရခြင်းကို မကြိုက်ဘဲ အလွယ်တကူနေလိုသူ။",be:"Osoba, która nie lubi pracować i unika wysiłku."},
  "よく働き、仕事を熱心にする人。": {fr:"Personne qui travaille beaucoup et avec application.", en:"A person who works hard and diligently.",vi:"Người chăm chỉ và nhiệt tình làm việc.","zh-CN":"勤奋工作、认真做事的人。","zh-TW":"勤奮工作、認真做事的人。",ko:"열심히 일하고 성실하게 업무를 하는 사람.",es:"Persona que trabaja mucho y con dedicación.",it:"Persona che lavora molto e con impegno.",ne:"मेहनतपूर्वक र लगनशील भएर काम गर्ने व्यक्ति।",my:"ကြိုးစားအားထုတ်၍ အလုပ်ကို စိတ်အားထက်သန်စွာ လုပ်ကိုင်သူ။",be:"Osoba pracowita i sumiennie wykonująca swoje obowiązki."},
  "相手を喜ばせるために、実際以上にほめる。": {fr:"Faire des compliments exagérés à quelqu’un pour lui faire plaisir.", en:"To praise someone more than is warranted in order to please them.",vi:"Khen ngợi ai đó quá mức thực tế để làm họ vui.","zh-CN":"为了让对方高兴而过分夸奖。","zh-TW":"為了讓對方高興而過分稱讚。",ko:"상대를 기쁘게 하려고 실제보다 더 많이 칭찬하다.",es:"Elogiar a alguien exageradamente para hacerlo feliz.",it:"Lodare qualcuno più del dovuto per farlo contento.",ne:"अर्कालाई खुसी पार्न वास्तविकताभन्दा बढी प्रशंसा गर्नु।",my:"တစ်ဖက်လူကို ပျော်ရွှင်စေရန် အမှန်ထက် ပိုမိုချီးကျူးခြင်း။",be:"Przesadnie kogoś chwalić, aby sprawić mu przyjemność."},
  "会議が予定より長い時間続く。": {fr:"Une réunion se prolonge au-delà de la durée prévue.", en:"A meeting continues longer than scheduled.",vi:"Cuộc họp kéo dài hơn dự kiến.","zh-CN":"会议持续的时间比预定更长。","zh-TW":"會議持續的時間比預定更長。",ko:"회의가 예정된 시간보다 오래 계속되다.",es:"Una reunión dura más tiempo del previsto.",it:"Una riunione dura più a lungo del previsto.",ne:"बैठक तोकिएको समयभन्दा लामो समयसम्म चल्नु।",my:"အစည်းအဝေးသည် သတ်မှတ်ထားသောအချိန်ထက် ပိုကြာမြင့်ခြင်း။",be:"Spotkanie trwa dłużej, niż planowano."},
  "複数の人が集まり、議題について話し合うこと。": {fr:"Réunion de plusieurs personnes pour discuter de sujets à l’ordre du jour.", en:"A gathering of several people to discuss agenda items.",vi:"Nhiều người tập hợp để thảo luận về các vấn đề trong chương trình nghị sự.","zh-CN":"多人聚集并讨论议题。","zh-TW":"多人聚集並討論議題。",ko:"여러 사람이 모여 의제에 대해 논의하는 것.",es:"Reunión de varias personas para debatir los temas del orden del día.",it:"Riunione di più persone per discutere gli argomenti all’ordine del giorno.",ne:"धेरै मानिस भेला भएर छलफलका विषयमा कुरा गर्नु।",my:"လူအများ စုဝေး၍ ဆွေးနွေးရမည့် အကြောင်းအရာများကို ဆွေးနွေးခြင်း။",be:"Spotkanie kilku osób w celu omówienia punktów porządku obrad."},
  "仕事などについて集まって話し合うこと。": {fr:"Se réunir pour discuter du travail ou d’un autre sujet.", en:"To gather and discuss work or another topic.",vi:"Tập hợp lại để thảo luận về công việc hoặc chủ đề khác.","zh-CN":"聚在一起讨论工作等事情。","zh-TW":"聚在一起討論工作等事情。",ko:"일 등에 대해 모여서 의논하는 것.",es:"Reunirse para hablar sobre el trabajo u otro tema.",it:"Riunirsi per discutere del lavoro o di un altro argomento.",ne:"काम आदिबारे छलफल गर्न भेला हुनु।",my:"အလုပ်စသည်တို့အကြောင်း ဆွေးနွေးရန် စုဝေးခြင်း။",be:"Zebrać się, aby omówić pracę lub inny temat."},
  "会議が始まる前に必要な作業を整える。": {fr:"Effectuer les préparatifs nécessaires avant le début d’une réunion.", en:"To make the necessary preparations before a meeting begins.",vi:"Chuẩn bị những việc cần thiết trước khi cuộc họp bắt đầu.","zh-CN":"在会议开始前做好必要的准备工作。","zh-TW":"在會議開始前做好必要的準備工作。",ko:"회의가 시작되기 전에 필요한 작업을 준비하다.",es:"Preparar lo necesario antes de que empiece una reunión.",it:"Preparare il necessario prima dell’inizio di una riunione.",ne:"बैठक सुरु हुनुअघि आवश्यक तयारी गर्नु।",my:"အစည်းအဝေးမစမီ လိုအပ်သောအရာများကို ပြင်ဆင်ခြင်း။",be:"Przygotować niezbędne rzeczy przed rozpoczęciem spotkania."},
  "自分の考えや判断を言葉にして伝える。": {fr:"Exprimer ses idées ou son jugement avec des mots.", en:"To put one's thoughts or judgment into words and communicate them.",vi:"Diễn đạt và truyền đạt suy nghĩ hoặc nhận định của mình bằng lời.","zh-CN":"用语言表达并传达自己的想法或判断。","zh-TW":"用語言表達並傳達自己的想法或判斷。",ko:"자신의 생각이나 판단을 말로 표현해 전달하다.",es:"Expresar y comunicar con palabras las propias ideas o juicios.",it:"Esprimere e comunicare a parole le proprie idee o valutazioni.",ne:"आफ्नो विचार वा निर्णयलाई शब्दमा व्यक्त गरेर बताउनु।",my:"မိမိ၏ အတွေးအမြင် သို့မဟုတ် ဆုံးဖြတ်ချက်ကို စကားလုံးများဖြင့် ဖော်ပြခြင်း။",be:"Wyrazić i przekazać słowami własne przemyślenia lub ocenę."},
  "複数の考えを整理して一つに整理する。": {fr:"Organiser plusieurs idées et les réunir en une seule synthèse.", en:"To organize several ideas and bring them together into one summary.",vi:"Sắp xếp nhiều ý kiến và tổng hợp chúng thành một.","zh-CN":"整理多个想法并归纳成一个整体。","zh-TW":"整理多個想法並歸納成一個整體。",ko:"여러 가지 생각을 정리해 하나로 종합하다.",es:"Organizar varias ideas y reunirlas en una síntesis.",it:"Organizzare più idee e riunirle in una sintesi.",ne:"धेरै विचारहरू मिलाएर एउटै निष्कर्षमा ल्याउनु।",my:"အတွေးအမြင်များစွာကို စုစည်း၍ တစ်ခုတည်းအဖြစ် အနှစ်ချုပ်ခြင်း။",be:"Uporządkować kilka pomysłów i połączyć je w jedną całość."},
  "相手に考えや判断を聞く。": {fr:"Demander à quelqu’un son opinion ou son jugement.", en:"To ask someone for their thoughts or judgment.",vi:"Hỏi ý kiến hoặc nhận định của đối phương.","zh-CN":"询问对方的想法或判断。","zh-TW":"詢問對方的想法或判斷。",ko:"상대방에게 생각이나 판단을 묻다.",es:"Preguntar a alguien su opinión o juicio.",it:"Chiedere a qualcuno il suo parere o giudizio.",ne:"अर्काको विचार वा निर्णय सोध्नु।",my:"တစ်ဖက်လူ၏ အတွေးအမြင် သို့မဟုတ် ဆုံးဖြတ်ချက်ကို မေးမြန်းခြင်း။",be:"Zapytać kogoś o opinię lub ocenę."},
  "実行方法がはっきりした提案を示す。": {fr:"Présenter une proposition dont la méthode de mise en œuvre est clairement définie.", en:"To present a proposal with a clear method of implementation.",vi:"Đưa ra đề xuất có phương pháp thực hiện rõ ràng.","zh-CN":"提出实施方法明确的提案。","zh-TW":"提出執行方法明確的提案。",ko:"실행 방법이 분명한 제안을 제시하다.",es:"Presentar una propuesta cuyo método de ejecución esté claro.",it:"Presentare una proposta con un metodo di attuazione ben definito.",ne:"कार्यान्वयन गर्ने तरिका स्पष्ट भएको प्रस्ताव प्रस्तुत गर्नु।",my:"အကောင်အထည်ဖော်မည့် နည်းလမ်း ရှင်းလင်းသော အဆိုပြုချက်ကို တင်ပြခြင်း။",be:"Przedstawić propozycję z jasno określonym sposobem realizacji."},
  "新しい考えや工夫を提案する。": {fr:"Proposer une idée nouvelle ou une manière ingénieuse de faire quelque chose.", en:"To suggest a new idea or an innovative approach.",vi:"Đề xuất ý tưởng mới hoặc cách làm sáng tạo.","zh-CN":"提出新的想法或巧妙的方案。","zh-TW":"提出新的想法或巧妙的方案。",ko:"새로운 생각이나 아이디어를 제안하다.",es:"Proponer una idea nueva o una solución ingeniosa.",it:"Proporre una nuova idea o un accorgimento creativo.",ne:"नयाँ विचार वा सिर्जनात्मक उपाय प्रस्ताव गर्नु।",my:"အတွေးအခေါ်အသစ် သို့မဟုတ် တီထွင်ဖန်တီးထားသော နည်းလမ်းကို အဆိုပြုခြင်း။",be:"Zaproponować nowy pomysł lub innowacyjne rozwiązanie."},
  "話し合いや考察の結果が決まる。": {fr:"Le résultat d’une discussion ou d’un examen est arrêté.", en:"The outcome of a discussion or consideration is decided.",vi:"Kết quả của cuộc thảo luận hoặc xem xét được quyết định.","zh-CN":"讨论或研究的结果确定下来。","zh-TW":"討論或研究的結果確定下來。",ko:"논의나 검토의 결과가 결정되다.",es:"Se decide el resultado de una discusión o deliberación.",it:"Si decide il risultato di una discussione o di una valutazione.",ne:"छलफल वा विचारविमर्शको नतिजा निश्चित हुनु।",my:"ဆွေးနွေးမှု သို့မဟုတ် သုံးသပ်မှု၏ ရလဒ်ကို ဆုံးဖြတ်ခြင်း။",be:"Zostaje ustalony wynik dyskusji lub rozważań."},
  "説明や検討に使う書類を各人に渡す。": {fr:"Distribuer à chaque personne les documents nécessaires à l’explication ou à l’examen d’un sujet.", en:"To hand out to each person documents used for explanation or discussion.",vi:"Phát cho mỗi người tài liệu dùng để giải thích hoặc xem xét.","zh-CN":"把用于说明或讨论的文件发给每个人。","zh-TW":"把用於說明或討論的文件發給每個人。",ko:"설명이나 검토에 사용할 서류를 각자에게 나누어 주다.",es:"Entregar a cada persona los documentos necesarios para explicar o examinar un tema.",it:"Distribuire a ciascuno i documenti da usare per una spiegazione o una valutazione.",ne:"व्याख्या वा छलफलका लागि प्रयोग हुने कागजात प्रत्येक व्यक्तिलाई दिनु।",my:"ရှင်းလင်းချက် သို့မဟုတ် သုံးသပ်မှုအတွက် အသုံးပြုမည့် စာရွက်စာတမ်းများကို လူတိုင်းအား ဝေငှခြင်း။",be:"Rozdać każdej osobie dokumenty potrzebne do wyjaśnienia lub omówienia tematu."},
  "印刷した紙を一人ずつに渡す。": {fr:"Distribuer les feuilles imprimées à chaque personne.", en:"To distribute printed sheets to each person.",vi:"Phát giấy đã in cho từng người.","zh-CN":"把打印好的纸张逐一发给每个人。","zh-TW":"把列印好的紙張逐一發給每個人。",ko:"인쇄한 종이를 한 사람씩 나누어 주다.",es:"Repartir las hojas impresas a cada persona.",it:"Distribuire i fogli stampati a ciascuna persona.",ne:"छापिएका कागजहरू प्रत्येक व्यक्तिलाई बाँड्नु।",my:"ပုံနှိပ်ထားသော စာရွက်များကို တစ်ဦးချင်းစီအား ဝေငှခြင်း။",be:"Rozdać wydrukowane kartki każdej osobie."},
  "忘れないように要点を書き留める。": {fr:"Noter les points essentiels pour ne pas les oublier.", en:"To write down key points so they will not be forgotten.",vi:"Ghi lại những điểm chính để không quên.","zh-CN":"为了不忘记而记下要点。","zh-TW":"為了不忘記而記下重點。",ko:"잊지 않도록 요점을 적어 두다.",es:"Anotar los puntos clave para no olvidarlos.",it:"Annotare i punti essenziali per non dimenticarli.",ne:"नबिर्सियोस् भनेर मुख्य बुँदाहरू टिपोट गर्नु।",my:"မမေ့စေရန် အဓိကအချက်များကို မှတ်သားထားခြင်း။",be:"Zapisać najważniejsze punkty, aby ich nie zapomnieć."},
  "意欲を持って、はりきって行動する。": {fr:"Agir avec motivation et enthousiasme.", en:"To act with motivation and enthusiasm.",vi:"Hành động với động lực và sự nhiệt tình.","zh-CN":"带着积极性和干劲行动。","zh-TW":"帶著積極性和幹勁行動。",ko:"의욕을 가지고 의기양양하게 행동하다.",es:"Actuar con motivación y entusiasmo.",it:"Agire con motivazione ed entusiasmo.",ne:"उत्साह र इच्छाशक्तिका साथ काम गर्नु।",my:"စိတ်အားထက်သန်မှုဖြင့် တက်ကြွစွာ လုပ်ဆောင်ခြင်း။",be:"Działać z motywacją i entuzjazmem."},
  "頼まれた仕事を自分が担当すると受け入れる。": {fr:"Accepter de prendre en charge le travail que l’on nous a demandé d’effectuer.", en:"To accept responsibility for a task one has been asked to do.",vi:"Chấp nhận đảm nhận công việc được nhờ.","zh-CN":"接受别人委托的工作，由自己负责。","zh-TW":"接受別人委託的工作，由自己負責。",ko:"부탁받은 일을 자신이 맡겠다고 받아들이다.",es:"Aceptar hacerse cargo del trabajo que le han pedido a uno.",it:"Accettare di occuparsi del lavoro che è stato affidato.",ne:"अनुरोध गरिएको काम आफूले जिम्मा लिने भनेर स्वीकार गर्नु।",my:"တောင်းဆိုခံရသော အလုပ်ကို မိမိတာဝန်ယူမည်ဟု လက်ခံခြင်း။",be:"Zgodzić się wziąć odpowiedzialność za powierzone zadanie."},
  "仕事の進め方や内容を事前に相談する。": {fr:"Discuter à l’avance de la manière de procéder et du contenu du travail.", en:"To consult in advance about how to proceed with work and what it involves.",vi:"Trao đổi trước về cách tiến hành và nội dung công việc.","zh-CN":"事先商量工作的推进方式和内容。","zh-TW":"事先商量工作的進行方式和內容。",ko:"일의 진행 방법이나 내용을 미리 상의하다.",es:"Consultar de antemano cómo proceder con el trabajo y cuál será su contenido.",it:"Consultarsi in anticipo sul modo di procedere e sul contenuto del lavoro.",ne:"काम कसरी गर्ने र त्यसको विषयवस्तुबारे पहिले नै सल्लाह गर्नु।",my:"အလုပ်လုပ်ဆောင်မည့် နည်းလမ်းနှင့် အကြောင်းအရာကို ကြိုတင်တိုင်ပင်ခြင်း။",be:"Omówić wcześniej sposób wykonania i zakres pracy."},
  "予定を順序よく計画する。": {fr:"Organiser un programme ou un calendrier dans un ordre logique.", en:"To plan a schedule in an orderly sequence.",vi:"Lập kế hoạch lịch trình theo trình tự hợp lý.","zh-CN":"有条理地安排计划或日程。","zh-TW":"有條理地安排計畫或行程。",ko:"일정을 순서에 맞게 계획하다.",es:"Planificar un programa o calendario de forma ordenada.",it:"Pianificare un programma o un calendario in modo ordinato.",ne:"कार्यतालिका वा योजना क्रमबद्ध रूपमा बनाउनु।",my:"အစီအစဉ် သို့မဟုတ် အချိန်ဇယားကို အစီအစဉ်တကျ ရေးဆွဲခြင်း။",be:"Zaplanować harmonogram w uporządkowanej kolejności."},
  "仕事を問題なく、手際よく処理する。": {fr:"Traiter le travail efficacement et sans difficulté.", en:"To handle work smoothly and efficiently.",vi:"Xử lý công việc suôn sẻ và hiệu quả, không gặp trở ngại.","zh-CN":"顺利而熟练地处理工作。","zh-TW":"順利而俐落地處理工作。",ko:"일을 문제없이 능숙하게 처리하다.",es:"Gestionar el trabajo con eficacia y sin problemas.",it:"Svolgere il lavoro in modo efficiente e senza problemi.",ne:"कामलाई समस्या बिना कुशलतापूर्वक सम्हाल्नु।",my:"အလုပ်ကို ပြဿနာမရှိဘဲ ကျွမ်းကျင်ထိရောက်စွာ ဆောင်ရွက်ခြင်း။",be:"Sprawnie i bez problemów wykonywać pracę."},
  "内容が一般的で、具体的な形がはっきりしない。": {fr:"Dont le contenu reste général et dont la forme concrète n’est pas clairement définie.", en:"General in content, without a clearly defined concrete form.",vi:"Nội dung mang tính chung chung và hình thức cụ thể không rõ ràng.","zh-CN":"内容笼统，具体形式不明确。","zh-TW":"內容籠統，具體形式不明確。",ko:"내용이 일반적이고 구체적인 형태가 분명하지 않다.",es:"El contenido es general y no tiene una forma concreta claramente definida.",it:"Il contenuto è generico e la forma concreta non è chiaramente definita.",ne:"विषयवस्तु सामान्य छ र ठोस रूप स्पष्ट छैन।",my:"အကြောင်းအရာသည် ယေဘုယျဆန်ပြီး တိကျသော ပုံစံ မရှင်းလင်းခြင်း။",be:"Treść jest ogólna, a konkretna forma nie jest jasno określona."},
  "事前に相談して、内容や予定を決める。": {fr:"Se concerter à l’avance afin de décider du contenu ou du programme.", en:"To consult beforehand and decide on the content or schedule.",vi:"Trao đổi trước để quyết định nội dung hoặc lịch trình.","zh-CN":"事先商量并决定内容或日程。","zh-TW":"事先商量並決定內容或行程。",ko:"미리 상의하여 내용이나 일정을 정하다.",es:"Consultar de antemano para decidir el contenido o el calendario.",it:"Consultarsi in anticipo per decidere il contenuto o il programma.",ne:"पहिले नै सल्लाह गरेर विषयवस्तु वा तालिका तय गर्नु।",my:"အကြောင်းအရာ သို့မဟုတ် အချိန်ဇယားကို ဆုံးဖြတ်ရန် ကြိုတင်တိုင်ပင်ခြင်း။",be:"Skonsultować się wcześniej, aby ustalić treść lub harmonogram."},
  "かかってきた電話を担当者などにつなぐ。": {fr:"Transférer un appel entrant à la personne responsable ou à un autre interlocuteur.", en:"To transfer an incoming call to the person in charge or another staff member.",vi:"Chuyển cuộc gọi đến cho người phụ trách hoặc nhân viên liên quan.","zh-CN":"把打进来的电话转接给负责人等。","zh-TW":"把打進來的電話轉接給負責人等。",ko:"걸려 온 전화를 담당자 등에게 연결하다.",es:"Pasar una llamada entrante a la persona responsable u otro empleado.",it:"Trasferire una chiamata in arrivo alla persona responsabile o a un altro addetto.",ne:"आएको फोन सम्बन्धित जिम्मेवार व्यक्तिसँग जोडिदिनु।",my:"ဝင်လာသော ဖုန်းခေါ်ဆိုမှုကို တာဝန်ရှိသူထံ လွှဲပေးခြင်း။",be:"Przekazać połączenie przychodzące osobie odpowiedzialnej lub innemu pracownikowi."},
  "電話を別の番号や部署へつなぎ直す。": {fr:"Rediriger un appel téléphonique vers un autre numéro ou service.", en:"To redirect a phone call to another number or department.",vi:"Chuyển cuộc gọi sang số điện thoại hoặc bộ phận khác.","zh-CN":"将电话重新转接到其他号码或部门。","zh-TW":"將電話重新轉接到其他號碼或部門。",ko:"전화를 다른 번호나 부서로 다시 연결하다.",es:"Redirigir una llamada a otro número o departamento.",it:"Reindirizzare una telefonata a un altro numero o reparto.",ne:"फोनलाई अर्को नम्बर वा विभागमा पुनः जोड्नु।",my:"ဖုန်းခေါ်ဆိုမှုကို အခြားနံပါတ် သို့မဟုတ် ဌာနသို့ ပြန်လည်လွှဲပြောင်းခြင်း။",be:"Przekierować rozmowę na inny numer lub do innego działu."},
  "通話を一時的に止め、相手に待ってもらう。": {fr:"Mettre temporairement un appel en attente et demander à l’interlocuteur de patienter.", en:"To put a call on hold temporarily and ask the other person to wait.",vi:"Tạm giữ cuộc gọi và yêu cầu người bên kia chờ.","zh-CN":"暂时停止通话，让对方等待。","zh-TW":"暫時保留通話，請對方稍候。",ko:"통화를 잠시 보류하고 상대방에게 기다려 달라고 하다.",es:"Poner una llamada en espera temporalmente y pedir al interlocutor que espere.",it:"Mettere temporaneamente in attesa una chiamata e chiedere all’interlocutore di aspettare.",ne:"फोनलाई केही समय होल्डमा राखेर अर्को व्यक्तिलाई पर्खन भन्नु।",my:"ဖုန်းခေါ်ဆိုမှုကို ခေတ္တဆိုင်းငံ့ပြီး တစ်ဖက်လူအား စောင့်ခိုင်းခြင်း။",be:"Tymczasowo zawiesić rozmowę i poprosić rozmówcę o zaczekanie."},
  "決められた勤務時間を超えて働く。": {fr:"Travailler au-delà des horaires de travail prévus.", en:"To work beyond the scheduled working hours.",vi:"Làm việc vượt quá thời gian làm việc đã quy định.","zh-CN":"超过规定的工作时间工作。","zh-TW":"超過規定的工作時間工作。",ko:"정해진 근무 시간을 초과해 일하다.",es:"Trabajar más allá del horario laboral establecido.",it:"Lavorare oltre l’orario di lavoro previsto.",ne:"तोकिएको काम गर्ने समयभन्दा बढी काम गर्नु।",my:"သတ်မှတ်ထားသော အလုပ်ချိန်ထက် ကျော်လွန်၍ အလုပ်လုပ်ခြင်း။",be:"Pracować dłużej niż przewidują ustalone godziny pracy."},
  "仕事で遠くの場所へ行く機会が多い。": {fr:"Avoir souvent l’occasion de se rendre dans des lieux éloignés pour le travail.", en:"To frequently travel to distant places for work.",vi:"Thường xuyên có dịp đi công tác đến những nơi xa.","zh-CN":"经常有机会因工作前往较远的地方。","zh-TW":"經常有機會因工作前往較遠的地方。",ko:"일 때문에 먼 곳에 갈 기회가 많다.",es:"Tener muchas ocasiones de viajar a lugares lejanos por trabajo.",it:"Avere spesso l’occasione di recarsi in luoghi lontani per lavoro.",ne:"कामका लागि टाढाका ठाउँमा जाने अवसर धेरै हुनु।",my:"အလုပ်ကြောင့် ဝေးလံသောနေရာများသို့ သွားရသည့် အခွင့်အရေး များခြင်း။",be:"Często wyjeżdżać służbowo do odległych miejsc."},
  "会社などで地位や役職が上がる。": {fr:"Obtenir un poste ou un rang supérieur dans une entreprise ou une organisation.", en:"To be promoted to a higher position or rank in a company or organization.",vi:"Được nâng cao địa vị hoặc chức vụ trong công ty hay tổ chức.","zh-CN":"在公司等组织中地位或职位得到提升。","zh-TW":"在公司等組織中地位或職位獲得提升。",ko:"회사 등에서 지위나 직책이 올라가다.",es:"Ascender de puesto o rango en una empresa u organización.",it:"Ottenere una posizione o un grado superiore in un’azienda o organizzazione.",ne:"कम्पनी वा संस्थामा पद वा हैसियत बढ्नु।",my:"ကုမ္ပဏီ သို့မဟုတ် အဖွဲ့အစည်းတွင် ရာထူး သို့မဟုတ် အဆင့်တိုးမြှင့်ခံရခြင်း။",be:"Awansować na wyższe stanowisko lub rangę w firmie."},
  "職場で役職や地位が上がる。": {fr:"Être promu à un poste ou à un rang supérieur sur son lieu de travail.", en:"To be promoted to a higher position at work.",vi:"Được thăng chức hoặc nâng cao vị trí tại nơi làm việc.","zh-CN":"在职场中职位或地位得到提升。","zh-TW":"在職場中職位或地位獲得提升。",ko:"직장에서 직책이나 지위가 올라가다.",es:"Ser ascendido a un puesto o rango superior en el trabajo.",it:"Essere promosso a una posizione o a un grado superiore sul lavoro.",ne:"कार्यस्थलमा पद वा हैसियत बढ्नु।",my:"လုပ်ငန်းခွင်တွင် ရာထူး သို့မဟုတ် အဆင့် တိုးမြှင့်ခံရခြင်း။",be:"Awansować na wyższe stanowisko w pracy."},
  "勤務地が変わり、本社で働くことになる。": {fr:"Le lieu de travail change et l’on doit désormais travailler au siège de l’entreprise.", en:"The work location changes, and one is to work at the company's head office.",vi:"Nơi làm việc thay đổi và phải làm việc tại trụ sở chính.","zh-CN":"工作地点变更，转到总公司工作。","zh-TW":"工作地點變更，轉到總公司工作。",ko:"근무지가 바뀌어 본사에서 일하게 되다.",es:"Cambiar el lugar de trabajo y pasar a trabajar en la sede central.",it:"Cambiare sede di lavoro e andare a lavorare presso la sede centrale.",ne:"काम गर्ने स्थान परिवर्तन भई मुख्य कार्यालयमा काम गर्नुपर्ने हुनु।",my:"အလုပ်နေရာပြောင်းလဲပြီး ရုံးချုပ်တွင် အလုပ်လုပ်ရခြင်း။",be:"Zmienić miejsce pracy i rozpocząć pracę w centrali firmy."},
  "必要な場所に正確に位置を調整する。": {fr:"Ajuster précisément la position à l’endroit nécessaire.", en:"To adjust the position precisely to the required place.",vi:"Điều chỉnh vị trí chính xác đến nơi cần thiết.","zh-CN":"将位置准确调整到所需的位置。","zh-TW":"將位置精確調整到所需的位置。",ko:"필요한 위치에 정확하게 맞추다.",es:"Ajustar la posición con precisión al lugar necesario.",it:"Regolare con precisione la posizione nel punto necessario.",ne:"आवश्यक स्थानमा सही रूपमा स्थिति मिलाउनु।",my:"လိုအပ်သောနေရာတွင် တိကျစွာ နေရာချိန်ညှိခြင်း။",be:"Precyzyjnie ustawić pozycję w wymaganym miejscu."},
  "文字列を中央の位置に配置する。": {fr:"Placer une chaîne de caractères au centre.", en:"To align a string of text in the center.",vi:"Căn chuỗi ký tự vào chính giữa.","zh-CN":"将文字串放置在中央位置。","zh-TW":"將文字串置於中央位置。",ko:"문자열을 가운데에 배치하다.",es:"Colocar una cadena de texto en el centro.",it:"Posizionare una stringa di testo al centro.",ne:"अक्षरहरूको शृङ्खलालाई बीचमा राख्नु।",my:"စာလုံးအစီအစဉ်ကို အလယ်ဗဟိုတွင် နေရာချခြင်း။",be:"Umieścić ciąg znaków na środku."},
  "文字や図を右側に配置する。": {fr:"Placer du texte ou une image sur le côté droit.", en:"To position text or an image on the right.",vi:"Đặt văn bản hoặc hình ảnh ở phía bên phải.","zh-CN":"将文字或图形放置在右侧。","zh-TW":"將文字或圖形放置在右側。",ko:"문자나 그림을 오른쪽에 배치하다.",es:"Colocar texto o una imagen en el lado derecho.",it:"Posizionare il testo o un’immagine sul lato destro.",ne:"अक्षर वा चित्रलाई दायाँपट्टि राख्नु।",my:"စာသား သို့မဟုတ် ပုံကို ညာဘက်တွင် နေရာချခြင်း။",be:"Umieścić tekst lub obraz po prawej stronie."},
  "文字の下に線を引く。": {fr:"Tracer une ligne sous des caractères.", en:"To draw a line underneath text.",vi:"Kẻ một đường bên dưới chữ.","zh-CN":"在文字下方画一条线。","zh-TW":"在文字下方畫一條線。",ko:"글자 아래에 선을 긋다.",es:"Trazar una línea debajo del texto.",it:"Tracciare una linea sotto il testo.",ne:"अक्षरको तल रेखा कोर्नु।",my:"စာသားအောက်တွင် မျဉ်းတစ်ကြောင်း ဆွဲခြင်း။",be:"Narysować linię pod tekstem."},
  "文字の下に線を付けて強調する。": {fr:"Souligner du texte pour le mettre en évidence.", en:"To underline text for emphasis.",vi:"Gạch chân văn bản để nhấn mạnh.","zh-CN":"在文字下方加线以示强调。","zh-TW":"在文字下方加線以示強調。",ko:"글자 아래에 선을 그어 강조하다.",es:"Subrayar un texto para destacarlo.",it:"Sottolineare il testo per metterlo in evidenza.",ne:"जोड दिन अक्षरमुनि रेखा तान्नु।",my:"စာသားကို အလေးပေးရန် အောက်တွင် မျဉ်းသားခြင်း။",be:"Podkreślić tekst, aby go wyróżnić."},
  "特別な意味を表す符号を入力する。": {fr:"Saisir un symbole ou un signe représentant une signification particulière.", en:"To enter a symbol or character that represents a special meaning.",vi:"Nhập ký hiệu biểu thị một ý nghĩa đặc biệt.","zh-CN":"输入表示特殊含义的符号。","zh-TW":"輸入表示特殊意義的符號。",ko:"특별한 의미를 나타내는 기호를 입력하다.",es:"Introducir un símbolo que representa un significado especial.",it:"Inserire un simbolo che rappresenta un significato particolare.",ne:"विशेष अर्थ जनाउने चिह्न टाइप गर्नु।",my:"အထူးအဓိပ္ပာယ်ကို ဖော်ပြသော သင်္ကေတကို ရိုက်ထည့်ခြင်း။",be:"Wprowadzić symbol oznaczający szczególne znaczenie."},
  "文書などの中に図や画像を入れる。": {fr:"Insérer un dessin ou une image dans un document.", en:"To insert a diagram or image into a document.",vi:"Chèn hình vẽ hoặc hình ảnh vào tài liệu.","zh-CN":"在文档等内容中插入图表或图片。","zh-TW":"在文件等內容中插入圖表或圖片。",ko:"문서 등에 도형이나 이미지를 넣다.",es:"Insertar un dibujo o una imagen en un documento.",it:"Inserire un disegno o un’immagine in un documento.",ne:"कागजातभित्र चित्र वा तस्बिर राख्नु।",my:"စာရွက်စာတမ်းထဲသို့ ပုံကြမ်း သို့မဟုတ် ရုပ်ပုံ ထည့်သွင်းခြင်း။",be:"Wstawić rysunek lub obraz do dokumentu."},
  "図や画像を大きくする。": {fr:"Agrandir un dessin ou une image.", en:"To enlarge a diagram or image.",vi:"Phóng to hình vẽ hoặc hình ảnh.","zh-CN":"放大图形或图片。","zh-TW":"放大圖形或圖片。",ko:"그림이나 이미지를 크게 하다.",es:"Ampliar un dibujo o una imagen.",it:"Ingrandire un disegno o un’immagine.",ne:"चित्र वा तस्बिर ठूलो बनाउनु।",my:"ပုံကြမ်း သို့မဟုတ် ရုပ်ပုံကို ကြီးအောင် ပြုလုပ်ခြင်း။",be:"Powiększyć rysunek lub obraz."},
  "間違いや不適切な部分を直す。": {fr:"Corriger les erreurs ou les parties inappropriées.", en:"To correct mistakes or inappropriate parts.",vi:"Sửa lỗi hoặc những phần không phù hợp.","zh-CN":"修改错误或不恰当的部分。","zh-TW":"修正錯誤或不恰當的部分。",ko:"잘못되거나 부적절한 부분을 고치다.",es:"Corregir errores o partes inadecuadas.",it:"Correggere errori o parti inappropriate.",ne:"गल्ती वा अनुपयुक्त भाग सच्याउनु।",my:"အမှားများ သို့မဟုတ် မသင့်လျော်သော အပိုင်းများကို ပြင်ဆင်ခြင်း။",be:"Poprawić błędy lub niewłaściwe fragmenty."},
  "文章の内容や構成を整える。": {fr:"Réviser le contenu et la structure d’un texte pour les améliorer.", en:"To edit and organize the content and structure of a text.",vi:"Chỉnh sửa nội dung và bố cục của văn bản.","zh-CN":"整理文章的内容和结构。","zh-TW":"整理文章的內容和結構。",ko:"글의 내용이나 구성을 다듬다.",es:"Revisar y mejorar el contenido y la estructura de un texto.",it:"Rivedere e sistemare il contenuto e la struttura di un testo.",ne:"लेखको विषयवस्तु र संरचना मिलाउनु।",my:"စာသား၏ အကြောင်းအရာနှင့် ဖွဲ့စည်းပုံကို ပြင်ဆင်ညှိနှိုင်းခြင်း။",be:"Zredagować treść i strukturę tekstu."},
  "大きさや規模を小さくする。": {fr:"Réduire la taille ou l’ampleur de quelque chose.", en:"To make something smaller or reduce its scale.",vi:"Thu nhỏ kích thước hoặc quy mô.","zh-CN":"缩小大小或规模。","zh-TW":"縮小大小或規模。",ko:"크기나 규모를 작게 하다.",es:"Reducir el tamaño o la escala de algo.",it:"Ridurre le dimensioni o la portata di qualcosa.",ne:"आकार वा परिमाण घटाउनु।",my:"အရွယ်အစား သို့မဟုတ် ပမာဏကို လျှော့ချခြင်း။",be:"Zmniejszyć rozmiar lub skalę czegoś."},
  "変更前の状態に戻す。": {fr:"Rétablir l’état antérieur à une modification.", en:"To restore the state from before a change.",vi:"Khôi phục trạng thái trước khi thay đổi.","zh-CN":"恢复到更改前的状态。","zh-TW":"恢復到變更前的狀態。",ko:"변경하기 전 상태로 되돌리다.",es:"Restaurar el estado anterior a un cambio.",it:"Ripristinare lo stato precedente a una modifica.",ne:"परिवर्तन गर्नुअघिको अवस्थामा फर्काउनु।",my:"ပြောင်းလဲမှုမပြုမီ အခြေအနေသို့ ပြန်လည်ရောက်ရှိစေခြင်း။",be:"Przywrócić stan sprzed wprowadzenia zmiany."},
  "図形を複製して、別の場所でも使えるようにする。": {fr:"Dupliquer une forme afin de pouvoir l’utiliser à un autre endroit.", en:"To duplicate a shape so it can be used elsewhere.",vi:"Sao chép hình dạng để có thể sử dụng ở nơi khác.","zh-CN":"复制图形，以便在其他位置使用。","zh-TW":"複製圖形，以便在其他位置使用。",ko:"도형을 복제해 다른 곳에서도 사용할 수 있게 하다.",es:"Duplicar una forma para poder utilizarla en otro lugar.",it:"Duplicare una forma per poterla usare altrove.",ne:"आकृति प्रतिलिपि गरी अर्को ठाउँमा पनि प्रयोग गर्न मिल्ने बनाउनु।",my:"ပုံသဏ္ဌာန်ကို မိတ္တူကူး၍ အခြားနေရာတွင် အသုံးပြုနိုင်အောင် ပြုလုပ်ခြင်း။",be:"Powielić kształt, aby można go było wykorzystać w innym miejscu."},
  "選んだ部分を取り除き、別の場所へ移せるようにする。": {fr:"Retirer la partie sélectionnée afin de pouvoir la déplacer ailleurs.", en:"To remove the selected part so it can be moved elsewhere.",vi:"Cắt bỏ phần đã chọn để có thể di chuyển nó đến nơi khác.","zh-CN":"移除选中的部分，以便将其移动到其他位置。","zh-TW":"移除選取的部分，以便將其移動到其他位置。",ko:"선택한 부분을 잘라 내어 다른 곳으로 옮길 수 있게 하다.",es:"Quitar la parte seleccionada para poder moverla a otro lugar.",it:"Rimuovere la parte selezionata per poterla spostare altrove.",ne:"छानिएको भाग हटाएर अर्को ठाउँमा सार्न मिल्ने बनाउनु।",my:"ရွေးချယ်ထားသော အပိုင်းကို ဖယ်ရှား၍ အခြားနေရာသို့ ရွှေ့နိုင်အောင် ပြုလုပ်ခြင်း။",be:"Usunąć zaznaczony fragment, aby można go było przenieść w inne miejsce."},
  "コピーまたは切り取った内容を別の場所に置く。": {fr:"Placer à un autre endroit le contenu copié ou coupé.", en:"To place copied or cut content somewhere else.",vi:"Dán nội dung đã sao chép hoặc cắt vào một vị trí khác.","zh-CN":"将复制或剪切的内容放到其他位置。","zh-TW":"將複製或剪下的內容放到其他位置。",ko:"복사하거나 잘라 낸 내용을 다른 곳에 붙여 넣다.",es:"Colocar en otro lugar el contenido copiado o cortado.",it:"Inserire in un altro punto il contenuto copiato o tagliato.",ne:"प्रतिलिपि वा काटिएको सामग्री अर्को ठाउँमा राख्नु।",my:"ကူးယူထားသော သို့မဟုတ် ဖြတ်ထားသော အကြောင်းအရာကို အခြားနေရာတွင် ထည့်သွင်းခြင်း။",be:"Umieścić w innym miejscu skopiowaną lub wyciętą zawartość."},
  "外部の機器などから画像データを読み込む。": {fr:"Importer des données d’image depuis un appareil externe ou un autre support.", en:"To import image data from an external device or another source.",vi:"Nhập dữ liệu hình ảnh từ thiết bị bên ngoài hoặc nguồn khác.","zh-CN":"从外部设备等读取图像数据。","zh-TW":"從外部設備等讀取影像資料。",ko:"외부 장치 등에서 이미지 데이터를 불러오다.",es:"Importar datos de imagen desde un dispositivo externo u otra fuente.",it:"Importare dati immagine da un dispositivo esterno o da un’altra fonte.",ne:"बाह्य उपकरणबाट चित्रसम्बन्धी डाटा आयात गर्नु।",my:"ပြင်ပကိရိယာမှ ရုပ်ပုံဒေတာများကို ဖတ်ယူထည့်သွင်းခြင်း။",be:"Wczytać dane obrazu z urządzenia zewnętrznego lub innego źródła."},
  "作成した文章をファイルとして残す。": {fr:"Enregistrer le texte créé sous forme de fichier.", en:"To save the text that has been created as a file.",vi:"Lưu văn bản đã tạo thành một tệp.","zh-CN":"将创建的文章保存为文件。","zh-TW":"將建立的文章儲存為檔案。",ko:"작성한 문장을 파일로 저장하다.",es:"Guardar el texto creado como un archivo.",it:"Salvare il testo creato come file.",ne:"तयार गरिएको लेखलाई फाइलको रूपमा सुरक्षित गर्नु।",my:"ဖန်တီးထားသော စာသားကို ဖိုင်အဖြစ် သိမ်းဆည်းခြင်း။",be:"Zapisać utworzony tekst jako plik."},
  "メールなどにファイルを付けて送る。": {fr:"Envoyer un fichier en pièce jointe d’un courriel ou d’un autre message.", en:"To send a file as an attachment to an email or other message.",vi:"Gửi tệp đính kèm trong email hoặc tin nhắn khác.","zh-CN":"在邮件等信息中附加文件并发送。","zh-TW":"在電子郵件等訊息中附加檔案並傳送。",ko:"이메일 등에 파일을 첨부해서 보내다.",es:"Enviar un archivo adjunto en un correo electrónico u otro mensaje.",it:"Inviare un file allegato a un’email o a un altro messaggio.",ne:"इमेल आदिमा फाइल संलग्न गरेर पठाउनु।",my:"အီးမေးလ်စသည်တို့တွင် ဖိုင်တွဲ၍ ပေးပို့ခြင်း။",be:"Wysłać plik jako załącznik do wiadomości e-mail lub innej wiadomości."},
  "失敗した作業をもう一度する。": {fr:"Effectuer de nouveau une opération qui a échoué.", en:"To repeat an operation that failed.",vi:"Thực hiện lại công việc đã thất bại.","zh-CN":"再次进行失败的操作。","zh-TW":"再次進行失敗的操作。",ko:"실패한 작업을 다시 하다.",es:"Volver a realizar una operación que ha fallado.",it:"Ripetere un’operazione non riuscita.",ne:"असफल भएको काम फेरि गर्नु।",my:"မအောင်မြင်ခဲ့သော လုပ်ဆောင်မှုကို ထပ်မံပြုလုပ်ခြင်း။",be:"Ponownie wykonać nieudaną czynność."},
  "既存のファイルに変更後の内容を保存する。": {fr:"Enregistrer le contenu modifié dans un fichier existant.", en:"To save the modified content to an existing file.",vi:"Lưu nội dung đã chỉnh sửa vào tệp hiện có.","zh-CN":"将修改后的内容保存到现有文件中。","zh-TW":"將修改後的內容儲存到現有檔案中。",ko:"기존 파일에 변경한 내용을 저장하다.",es:"Guardar el contenido modificado en un archivo existente.",it:"Salvare il contenuto modificato in un file esistente.",ne:"पहिलेदेखिको फाइलमा परिवर्तन गरिएको सामग्री सुरक्षित गर्नु।",my:"ပြင်ဆင်ထားသော အကြောင်းအရာကို ရှိပြီးသားဖိုင်တွင် သိမ်းဆည်းခြင်း။",be:"Zapisać zmienioną zawartość w istniejącym pliku."},
  "変換候補を選び、その表記に決める。": {fr:"Choisir une proposition de conversion et valider cette graphie.", en:"To select a conversion candidate and confirm that written form.",vi:"Chọn gợi ý chuyển đổi và xác nhận cách viết đó.","zh-CN":"选择转换候选项并确定使用该写法。","zh-TW":"選擇轉換候選項並確定使用該寫法。",ko:"변환 후보를 선택하고 그 표기로 확정하다.",es:"Elegir una opción de conversión y confirmar esa forma escrita.",it:"Selezionare una proposta di conversione e confermare quella grafia.",ne:"रूपान्तरणका विकल्पमध्ये एउटा छानेर त्यसैलाई निश्चित गर्नु।",my:"ပြောင်းလဲရန် အကြံပြုချက်ကို ရွေးချယ်ပြီး ထိုစာလုံးပေါင်းကို အတည်ပြုခြင်း။",be:"Wybrać propozycję konwersji i zatwierdzić daną pisownię."},
  "プリンターを使って文書などを紙に出す。": {fr:"Imprimer un document ou un autre contenu sur papier à l’aide d’une imprimante.", en:"To print a document or other content on paper using a printer.",vi:"In tài liệu hoặc nội dung khác ra giấy bằng máy in.","zh-CN":"使用打印机将文档等打印到纸上。","zh-TW":"使用印表機將文件等列印到紙上。",ko:"프린터를 사용해 문서 등을 종이에 인쇄하다.",es:"Imprimir documentos u otros contenidos en papel con una impresora.",it:"Stampare documenti o altri contenuti su carta usando una stampante.",ne:"प्रिन्टर प्रयोग गरेर कागजात आदि कागजमा छाप्नु।",my:"ပရင်တာဖြင့် စာရွက်စာတမ်းများကို စက္ကူပေါ် ပုံနှိပ်ခြင်း။",be:"Wydrukować dokument lub inną treść na papierze za pomocą drukarki."},
  "プリンターに入っている紙がなくなる。": {fr:"Il n’y a plus de papier dans l’imprimante.", en:"The printer runs out of paper.",vi:"Máy in hết giấy.","zh-CN":"打印机里的纸用完了。","zh-TW":"印表機裡的紙用完了。",ko:"프린터에 들어 있는 종이가 떨어지다.",es:"La impresora se queda sin papel.",it:"La stampante esaurisce la carta.",ne:"प्रिन्टरमा भएको कागज सकिनु।",my:"ပရင်တာထဲရှိ စက္ကူကုန်သွားခြင်း။",be:"W drukarce kończy się papier."},
  "印刷に使うインクやトナーが残っていない状態になる。": {fr:"L’imprimante n’a plus d’encre ou de toner pour imprimer.", en:"The printer runs out of ink or toner.",vi:"Máy in hết mực hoặc toner dùng để in.","zh-CN":"打印所用的墨水或碳粉用完。","zh-TW":"列印所用的墨水或碳粉用完。",ko:"인쇄에 사용하는 잉크나 토너가 남아 있지 않게 되다.",es:"La impresora se queda sin tinta o tóner.",it:"La stampante rimane senza inchiostro o toner.",ne:"छपाइका लागि प्रयोग हुने मसी वा टोनर सकिनु।",my:"ပုံနှိပ်ရန် အသုံးပြုသော မင် သို့မဟုတ် တိုနာ ကုန်သွားခြင်း။",be:"W drukarce kończy się tusz lub toner."},
  "印刷するページや部分を選んで決める。": {fr:"Sélectionner et définir les pages ou les parties à imprimer.", en:"To select and specify which pages or sections to print.",vi:"Chọn và xác định những trang hoặc phần cần in.","zh-CN":"选择并确定要打印的页面或部分。","zh-TW":"選擇並確定要列印的頁面或部分。",ko:"인쇄할 페이지나 부분을 선택해 정하다.",es:"Seleccionar las páginas o partes que se van a imprimir.",it:"Selezionare le pagine o le parti da stampare.",ne:"छाप्नुपर्ने पृष्ठ वा भाग छानेर निश्चित गर्नु।",my:"ပုံနှိပ်မည့် စာမျက်နှာ သို့မဟုတ် အပိုင်းကို ရွေးချယ်သတ်မှတ်ခြင်း။",be:"Wybrać strony lub fragmenty do wydrukowania."},
  "用紙を縦向き・横向きのどちらにするか確かめる。": {fr:"Vérifier si l’orientation du papier doit être verticale ou horizontale.", en:"To check whether the paper should be in portrait or landscape orientation.",vi:"Kiểm tra xem giấy cần đặt theo chiều dọc hay chiều ngang.","zh-CN":"确认纸张应采用纵向还是横向。","zh-TW":"確認紙張應採用直向或橫向。",ko:"용지를 세로 방향으로 할지 가로 방향으로 할지 확인하다.",es:"Comprobar si el papel debe estar en orientación vertical u horizontal.",it:"Verificare se la carta deve essere in orientamento verticale o orizzontale.",ne:"कागज ठाडो वा तेर्सो कुन दिशामा राख्ने भनेर जाँच्नु।",my:"စက္ကူကို ဒေါင်လိုက် သို့မဟုတ် အလျားလိုက် မည်သည့်ဘက်ထားမည်ကို စစ်ဆေးခြင်း။",be:"Sprawdzić, czy papier ma być ustawiony pionowo, czy poziomo."},
  "ページの上下左右にある空白部分を広げる。": {fr:"Augmenter les marges blanches en haut, en bas, à gauche et à droite de la page.", en:"To increase the blank margins at the top, bottom, left, and right of a page.",vi:"Tăng khoảng trắng ở lề trên, dưới, trái và phải của trang.","zh-CN":"扩大页面上下左右的空白边距。","zh-TW":"加大頁面上下左右的空白邊界。",ko:"페이지의 위아래와 좌우에 있는 여백을 넓히다.",es:"Aumentar los márgenes en la parte superior, inferior y los lados de la página.",it:"Aumentare i margini superiore, inferiore, destro e sinistro della pagina.",ne:"पृष्ठको माथि, तल, दायाँ र बायाँको खाली किनारा बढाउनु।",my:"စာမျက်နှာ၏ အပေါ်၊ အောက်၊ ဘယ်၊ ညာရှိ အလွတ်အနားသတ်များကို ချဲ့ခြင်း။",be:"Zwiększyć marginesy u góry, u dołu oraz po bokach strony."},
  "一般的に使われる決まった大きさの紙。": {fr:"Format de papier de dimensions normalisées et couramment utilisé.", en:"A commonly used standard paper size.",vi:"Loại giấy có kích thước tiêu chuẩn được sử dụng phổ biến.","zh-CN":"通常使用的固定尺寸纸张。","zh-TW":"一般常用的標準尺寸紙張。",ko:"일반적으로 사용되는 정해진 크기의 종이.",es:"Papel de tamaño estándar que se utiliza habitualmente.",it:"Carta di formato standard comunemente utilizzato.",ne:"सामान्यतया प्रयोग हुने निश्चित आकारको कागज।",my:"ပုံမှန်အသုံးပြုသော သတ်မှတ်အရွယ်အစားရှိသည့် စက္ကူ။",be:"Papier o ustalonym, powszechnie stosowanym rozmiarze."},
  "印刷された内容の位置が正しい場所から外れる。": {fr:"Le contenu imprimé est décalé et ne se trouve pas à l’emplacement prévu.", en:"The printed content is shifted away from its correct position.",vi:"Vị trí nội dung được in bị lệch khỏi chỗ chính xác.","zh-CN":"打印内容的位置偏离了正确位置。","zh-TW":"列印內容的位置偏離了正確位置。",ko:"인쇄된 내용의 위치가 올바른 곳에서 벗어나다.",es:"El contenido impreso queda desplazado de su posición correcta.",it:"Il contenuto stampato risulta spostato rispetto alla posizione corretta.",ne:"छापिएको सामग्रीको स्थान सही ठाउँबाट सर्नु।",my:"ပုံနှိပ်ထားသော အကြောင်းအရာသည် မှန်ကန်သောနေရာမှ ရွေ့လျားနေခြင်း။",be:"Wydrukowana treść jest przesunięta względem właściwego położenia."},
  "作業に時間や労力が必要になる。": {fr:"Une tâche demande du temps ou des efforts.", en:"A task requires time or effort.",vi:"Công việc đòi hỏi thời gian hoặc công sức.","zh-CN":"工作需要花费时间或精力。","zh-TW":"工作需要花費時間或精力。",ko:"작업에 시간이나 노력이 필요하다.",es:"Una tarea requiere tiempo o esfuerzo.",it:"Un’attività richiede tempo o fatica.",ne:"काम गर्न समय वा मेहनत आवश्यक पर्नु।",my:"လုပ်ငန်းတစ်ခုအတွက် အချိန် သို့မဟုတ် အားထုတ်မှု လိုအပ်ခြင်း။",be:"Wykonanie zadania wymaga czasu lub wysiłku."},
  "面倒な作業や労力を減らす。": {fr:"Réduire les tâches pénibles ou les efforts nécessaires.", en:"To reduce troublesome tasks or the amount of effort required.",vi:"Giảm bớt công việc phiền phức hoặc công sức cần thiết.","zh-CN":"减少麻烦的工作或所需的精力。","zh-TW":"減少麻煩的工作或所需的精力。",ko:"번거로운 작업이나 노력을 줄이다.",es:"Reducir las tareas molestas o el esfuerzo necesario.",it:"Ridurre le attività complicate o la fatica necessaria.",ne:"झन्झटिलो काम वा आवश्यक मेहनत घटाउनु।",my:"ရှုပ်ထွေးသော လုပ်ငန်းများ သို့မဟုတ် လိုအပ်သော အားထုတ်မှုကို လျှော့ချခြင်း။",be:"Ograniczyć uciążliwe czynności lub potrzebny wysiłek."},
  "画面に出す形式やモードを別のものに変える。": {fr:"Changer le format ou le mode d’affichage à l’écran.", en:"To change the display format or mode on the screen.",vi:"Thay đổi định dạng hoặc chế độ hiển thị trên màn hình.","zh-CN":"将屏幕上的显示格式或模式更改为其他形式。","zh-TW":"將螢幕上的顯示格式或模式變更為其他形式。",ko:"화면에 표시하는 형식이나 모드를 다른 것으로 바꾸다.",es:"Cambiar el formato o el modo de visualización en la pantalla.",it:"Cambiare il formato o la modalità di visualizzazione sullo schermo.",ne:"स्क्रिनमा देखाउने ढाँचा वा मोड अर्कोमा परिवर्तन गर्नु।",my:"မျက်နှာပြင်ပေါ်ရှိ ပြသမှုပုံစံ သို့မဟုတ် မုဒ်ကို အခြားတစ်မျိုးသို့ ပြောင်းခြင်း။",be:"Zmienić format lub tryb wyświetlania na ekranie."},
  "保存していた情報がなくなる。": {fr:"Les informations qui avaient été enregistrées disparaissent ou sont perdues.", en:"Previously saved information disappears or is lost.",vi:"Thông tin đã lưu bị mất.","zh-CN":"保存的信息消失。","zh-TW":"儲存的資訊消失。",ko:"저장해 두었던 정보가 없어지다.",es:"La información guardada desaparece o se pierde.",it:"Le informazioni salvate scompaiono o vanno perse.",ne:"सुरक्षित राखिएको जानकारी हराउनु।",my:"သိမ်းဆည်းထားသော အချက်အလက်များ ပျောက်ဆုံးသွားခြင်း။",be:"Zapisane informacje znikają lub zostają utracone."},
  "データや情報を完全に消す。": {fr:"Effacer complètement des données ou des informations.", en:"To erase data or information completely.",vi:"Xóa hoàn toàn dữ liệu hoặc thông tin.","zh-CN":"彻底删除数据或信息。","zh-TW":"完全刪除資料或資訊。",ko:"데이터나 정보를 완전히 지우다.",es:"Borrar completamente datos o información.",it:"Cancellare completamente dati o informazioni.",ne:"डाटा वा जानकारी पूर्ण रूपमा मेटाउनु।",my:"ဒေတာ သို့မဟုတ် အချက်အလက်များကို လုံးဝဖျက်ပစ်ခြင်း။",be:"Całkowicie usunąć dane lub informacje."},
  "受信者が望んでいない広告や不審なメール。": {fr:"Courriel publicitaire non sollicité ou message suspect que le destinataire ne souhaite pas recevoir.", en:"Unwanted advertising or suspicious email that the recipient did not ask for.",vi:"Email quảng cáo không mong muốn hoặc email đáng ngờ.","zh-CN":"收件人不想收到的广告邮件或可疑邮件。","zh-TW":"收件者不想收到的廣告郵件或可疑郵件。",ko:"수신자가 원하지 않는 광고나 수상한 이메일.",es:"Correo publicitario no solicitado o correo sospechoso.",it:"Email pubblicitario indesiderato o messaggio sospetto.",ne:"प्रापकले नचाहेको विज्ञापन वा शंकास्पद इमेल।",my:"လက်ခံသူ မလိုလားသော ကြော်ငြာအီးမေးလ် သို့မဟုတ် သံသယဖြစ်ဖွယ် အီးမေးလ်။",be:"Niechciana wiadomość reklamowa lub podejrzany e-mail."},
  "メールなどを受け取らないようにする。": {fr:"Empêcher la réception de courriels ou d’autres messages.", en:"To prevent emails or other messages from being received.",vi:"Ngăn không cho nhận email hoặc tin nhắn khác.","zh-CN":"设置为不接收邮件等信息。","zh-TW":"設定為不接收電子郵件等訊息。",ko:"이메일 등을 받지 않도록 하다.",es:"Impedir que se reciban correos electrónicos u otros mensajes.",it:"Impedire la ricezione di email o altri messaggi.",ne:"इमेल आदि प्राप्त नहुने बनाउनु।",my:"အီးမေးလ်စသည်တို့ကို လက်ခံမရရှိစေရန် ပြုလုပ်ခြင်း။",be:"Zablokować odbieranie wiadomości e-mail lub innych wiadomości."},
  "氏名や住所など、個人を特定できる情報を不正に取られる。": {fr:"Des informations permettant d’identifier une personne, comme son nom ou son adresse, sont obtenues frauduleusement.", en:"Personally identifying information, such as a name or address, is obtained unlawfully.",vi:"Thông tin nhận dạng cá nhân như tên và địa chỉ bị lấy cắp trái phép.","zh-CN":"姓名、住址等可识别个人身份的信息被非法获取。","zh-TW":"姓名、住址等可識別個人身分的資訊遭到非法取得。",ko:"이름이나 주소 등 개인을 식별할 수 있는 정보가 부정하게 빼내어지다.",es:"Obtener ilegalmente datos que identifican a una persona, como su nombre o dirección.",it:"Ottenere illegalmente informazioni che identificano una persona, come nome e indirizzo.",ne:"नाम र ठेगाना जस्ता व्यक्तिको पहिचान खुल्ने जानकारी गैरकानुनी रूपमा लिनु।",my:"အမည်နှင့် လိပ်စာကဲ့သို့ လူတစ်ဦးကို ခွဲခြားသိရှိနိုင်သော အချက်အလက်များကို တရားမဝင် ရယူခြင်း။",be:"Nielegalnie pozyskać dane umożliwiające identyfikację osoby, takie jak imię i adres."},
  "悪意のあるプログラムがコンピューターに入り込む。": {fr:"Un programme malveillant pénètre dans un ordinateur.", en:"A malicious program infiltrates a computer.",vi:"Chương trình độc hại xâm nhập vào máy tính.","zh-CN":"恶意程序侵入电脑。","zh-TW":"惡意程式入侵電腦。",ko:"악성 프로그램이 컴퓨터에 침입하다.",es:"Un programa malicioso se introduce en un ordenador.",it:"Un programma dannoso penetra in un computer.",ne:"हानिकारक प्रोग्राम कम्प्युटरमा प्रवेश गर्नु।",my:"အန္တရာယ်ရှိသော ပရိုဂရမ်တစ်ခု ကွန်ပျူတာအတွင်းသို့ ဝင်ရောက်ခြင်း။",be:"Złośliwy program przedostaje się do komputera."},
  "新たに発生したウイルスへの対策を行う。": {fr:"Prendre des mesures contre un nouveau virus informatique.", en:"To take measures against a newly emerging computer virus.",vi:"Thực hiện biện pháp đối phó với virus máy tính mới xuất hiện.","zh-CN":"采取措施应对新出现的病毒。","zh-TW":"採取措施因應新出現的病毒。",ko:"새로 발생한 바이러스에 대한 대책을 세우다.",es:"Tomar medidas contra un virus recién aparecido.",it:"Adottare misure contro un virus appena comparso.",ne:"नयाँ देखा परेको भाइरसविरुद्ध उपाय अपनाउनु।",my:"အသစ်ပေါ်ပေါက်လာသော ဗိုင်းရပ်စ်ကို ကာကွယ်ရန် အစီအမံများ ပြုလုပ်ခြင်း။",be:"Podjąć środki zaradcze przeciwko nowemu wirusowi."},
  "インターネット上でリアルタイムに会話する。": {fr:"Converser en temps réel sur Internet.", en:"To chat in real time over the internet.",vi:"Trò chuyện theo thời gian thực trên Internet.","zh-CN":"在互联网上实时聊天。","zh-TW":"在網際網路上即時聊天。",ko:"인터넷상에서 실시간으로 대화하다.",es:"Conversar en tiempo real por Internet.",it:"Conversare in tempo reale su Internet.",ne:"इन्टरनेटमा वास्तविक समयमा कुराकानी गर्नु।",my:"အင်တာနက်ပေါ်တွင် အချိန်နှင့်တပြေးညီ စကားပြောခြင်း။",be:"Rozmawiać w czasie rzeczywistym przez Internet."},
  "人と情報や気持ちを伝え合うことを楽しむ。": {fr:"Prendre plaisir à échanger des informations et des sentiments avec d’autres personnes.", en:"To enjoy exchanging information and feelings with other people.",vi:"Thích thú việc trao đổi thông tin và cảm xúc với người khác.","zh-CN":"享受与他人交流信息和感受。","zh-TW":"享受與他人交流資訊和感受。",ko:"사람들과 정보나 감정을 주고받는 것을 즐기다.",es:"Disfrutar del intercambio de información y sentimientos con otras personas.",it:"Divertirsi a scambiare informazioni e sentimenti con gli altri.",ne:"अरूसँग जानकारी र भावना आदानप्रदान गर्न रमाउनु।",my:"အခြားသူများနှင့် အချက်အလက်နှင့် ခံစားချက်များ ဖလှယ်ရခြင်းကို နှစ်သက်ခြင်း။",be:"Czerpać przyjemność z wymiany informacji i uczuć z innymi."},
  "ネット上の掲示板に文章などを投稿する。": {fr:"Publier un texte ou un autre contenu sur un forum en ligne.", en:"To post text or other content on an online message board.",vi:"Đăng văn bản hoặc nội dung khác lên diễn đàn trực tuyến.","zh-CN":"在网上论坛发布文章等内容。","zh-TW":"在網路論壇張貼文章等內容。",ko:"온라인 게시판에 글 등을 올리다.",es:"Publicar textos u otros contenidos en un foro de Internet.",it:"Pubblicare testi o altri contenuti su un forum online.",ne:"अनलाइन सन्देश बोर्डमा लेख आदि पोस्ट गर्नु।",my:"အွန်လိုင်းဆွေးနွေးခန်းတွင် စာသားစသည်တို့ကို တင်ခြင်း။",be:"Publikować tekst lub inne treści na forum internetowym."},
  "インターネット上で入札・販売を行う仕組み。": {fr:"Système permettant de faire des offres et de vendre des articles sur Internet.", en:"An online system for bidding on and selling items.",vi:"Hệ thống đấu giá và bán hàng trên Internet.","zh-CN":"在互联网上进行竞标和销售的系统。","zh-TW":"在網際網路上進行競標和銷售的系統。",ko:"인터넷상에서 입찰과 판매를 하는 시스템.",es:"Sistema para pujar y vender productos en Internet.",it:"Sistema per fare offerte e vendere prodotti su Internet.",ne:"इन्टरनेटमा बोलकबोल र बिक्री गर्ने प्रणाली।",my:"အင်တာနက်ပေါ်တွင် လေလံဆွဲခြင်းနှင့် ရောင်းချခြင်း ပြုလုပ်သော စနစ်။",be:"System licytowania i sprzedaży w Internecie."},
  "物を販売したり購入したりする。": {fr:"Vendre ou acheter des articles.", en:"To sell or purchase goods.",vi:"Bán hoặc mua hàng hóa.","zh-CN":"销售或购买物品。","zh-TW":"販售或購買物品。",ko:"물건을 판매하거나 구입하다.",es:"Vender o comprar artículos.",it:"Vendere o acquistare beni.",ne:"वस्तुहरू बेच्नु वा किन्नु।",my:"ပစ္စည်းများကို ရောင်းချခြင်း သို့မဟုတ် ဝယ်ယူခြင်း။",be:"Sprzedawać lub kupować towary."},
  "インターネットにつないでゲームをする。": {fr:"Jouer à un jeu en se connectant à Internet.", en:"To play a game while connected to the internet.",vi:"Chơi trò chơi khi kết nối Internet.","zh-CN":"连接互联网玩游戏。","zh-TW":"連接網際網路玩遊戲。",ko:"인터넷에 연결해 게임을 하다.",es:"Jugar a un juego conectado a Internet.",it:"Giocare a un gioco connessi a Internet.",ne:"इन्टरनेटमा जोडिएर खेल खेल्नु।",my:"အင်တာနက်ချိတ်ဆက်၍ ဂိမ်းကစားခြင်း။",be:"Grać w grę po połączeniu z Internetem."},
  "必要な物の在庫をなくしてしまう。": {fr:"Se retrouver à court du stock d’un article nécessaire.", en:"To run out of stock of an item that is needed.",vi:"Để hết hàng tồn kho của món đồ cần thiết.","zh-CN":"把所需物品的库存用完。","zh-TW":"把所需物品的庫存用完。",ko:"필요한 물건의 재고를 다 써 버리다.",es:"Agotar las existencias de un artículo necesario.",it:"Esaurire le scorte di un articolo necessario.",ne:"आवश्यक वस्तुको मौज्दात सकिनु।",my:"လိုအပ်သော ပစ္စည်း၏ လက်ကျန်ကုန်သွားခြင်း။",be:"Wyczerpać zapas potrzebnego produktu."},
  "位置や時刻などを少し移動させる。": {fr:"Déplacer légèrement une position, une heure ou un autre élément.", en:"To shift a position, time, or other item slightly.",vi:"Dịch chuyển nhẹ vị trí, thời gian hoặc yếu tố khác.","zh-CN":"稍微移动位置或时间等。","zh-TW":"稍微移動位置或時間等。",ko:"위치나 시각 등을 조금 이동시키다.",es:"Desplazar ligeramente una posición, una hora u otro elemento.",it:"Spostare leggermente una posizione, un orario o un altro elemento.",ne:"स्थान वा समय आदि अलिकति सार्नु।",my:"တည်နေရာ သို့မဟုတ် အချိန်စသည်တို့ကို အနည်းငယ် ရွှေ့ပြောင်းခြင်း။",be:"Nieznacznie przesunąć pozycję, godzinę lub inny element."},
  "文脈に合う性格・人物の特徴を選ぶ。": {fr:"Choisir le mot décrivant un caractère ou un trait de personnalité qui convient au contexte.", en:"Choose the word describing a personality or personal trait that fits the context.",vi:"Chọn từ mô tả tính cách hoặc đặc điểm con người phù hợp với ngữ cảnh.","zh-CN":"选择符合语境的性格或人物特征表达。","zh-TW":"選擇符合語境的個性或人物特徵表達。",ko:"문맥에 맞는 성격이나 인물의 특징을 나타내는 표현을 고르다.",es:"Elegir una expresión que describa un carácter o rasgo de personalidad adecuado al contexto.",it:"Scegliere un’espressione che descriva un carattere o un tratto personale adatto al contesto.",ne:"सन्दर्भअनुसार मिल्ने स्वभाव वा व्यक्तिको विशेषता जनाउने शब्द छान्नु।",my:"အကြောင်းအရာနှင့် ကိုက်ညီသော စရိုက်လက္ခဏာ သို့မဟုတ် လူတစ်ဦး၏ အင်္ဂါရပ်ကို ရွေးချယ်ခြင်း။",be:"Wybrać określenie charakteru lub cechy osoby pasujące do kontekstu."},
  "文脈に合う様子・状態を表す表現を選ぶ。": {fr:"Choisir l’expression décrivant une apparence ou un état qui convient au contexte.", en:"Choose the expression describing a condition or state that fits the context.",vi:"Chọn cách diễn đạt trạng thái hoặc tình huống phù hợp với ngữ cảnh.","zh-CN":"选择符合语境的状态或情形表达。","zh-TW":"選擇符合語境的狀態或情形表達。",ko:"문맥에 맞는 모습이나 상태를 나타내는 표현을 고르다.",es:"Elegir una expresión que describa un estado o una situación adecuada al contexto.",it:"Scegliere un’espressione che descriva una condizione o uno stato adatto al contesto.",ne:"सन्दर्भअनुसार मिल्ने अवस्था वा स्थिति जनाउने अभिव्यक्ति छान्नु।",my:"အကြောင်းအရာနှင့် ကိုက်ညီသော အခြေအနေ သို့မဟုတ် အနေအထားကို ဖော်ပြသည့် အသုံးအနှုန်းကို ရွေးချယ်ခြင်း။",be:"Wybrać wyrażenie opisujące stan lub sytuację pasującą do kontekstu."},
  "動作や体の動きを表す表現を選ぶ。": {fr:"Choisir l’expression qui décrit une action ou un mouvement du corps.", en:"Choose the expression describing an action or body movement.",vi:"Chọn cách diễn đạt mô tả hành động hoặc chuyển động cơ thể.","zh-CN":"选择表示动作或身体运动的表达。","zh-TW":"選擇表示動作或身體動作的表達。",ko:"동작이나 몸의 움직임을 나타내는 표현을 고르다.",es:"Elegir una expresión que describa una acción o un movimiento corporal.",it:"Scegliere un’espressione che descriva un’azione o un movimento del corpo.",ne:"कार्य वा शरीरको चाल जनाउने अभिव्यक्ति छान्नु।",my:"လုပ်ဆောင်ချက် သို့မဟုတ် ကိုယ်ခန္ဓာလှုပ်ရှားမှုကို ဖော်ပြသော အသုံးအနှုန်းကို ရွေးချယ်ခြင်း။",be:"Wybrać wyrażenie opisujące czynność lub ruch ciała."},
  "気持ちや態度を表す表現を選ぶ。": {fr:"Choisir l’expression qui décrit un sentiment ou une attitude.", en:"Choose the expression describing a feeling or attitude.",vi:"Chọn cách diễn đạt cảm xúc hoặc thái độ.","zh-CN":"选择表示心情或态度的表达。","zh-TW":"選擇表示心情或態度的表達。",ko:"기분이나 태도를 나타내는 표현을 고르다.",es:"Elegir una expresión que describa un sentimiento o una actitud.",it:"Scegliere un’espressione che descriva un sentimento o un atteggiamento.",ne:"भावना वा मनोवृत्ति जनाउने अभिव्यक्ति छान्नु।",my:"ခံစားချက် သို့မဟုတ် သဘောထားကို ဖော်ပြသော အသုံးအနှုန်းကို ရွေးချယ်ခြင်း။",be:"Wybrać wyrażenie opisujące uczucie lub postawę."},
  "人との関係や態度を表す表現を選ぶ。": {fr:"Choisir l’expression décrivant une relation avec autrui ou une attitude envers les autres.", en:"Choose the expression describing relationships with others or one's attitude toward them.",vi:"Chọn cách diễn đạt mối quan hệ với người khác hoặc thái độ đối với họ.","zh-CN":"选择表示人际关系或对他人态度的表达。","zh-TW":"選擇表示人際關係或對他人態度的表達。",ko:"사람과의 관계나 태도를 나타내는 표현을 고르다.",es:"Elegir una expresión que describa las relaciones con otras personas o la actitud hacia ellas.",it:"Scegliere un’espressione che descriva i rapporti con gli altri o il proprio atteggiamento nei loro confronti.",ne:"अरूसँगको सम्बन्ध वा उनीहरूप्रतिको व्यवहार जनाउने अभिव्यक्ति छान्नु।",my:"အခြားသူများနှင့် ဆက်ဆံရေး သို့မဟုတ် ၎င်းတို့အပေါ် သဘောထားကို ဖော်ပြသော အသုံးအနှုန်းကို ရွေးချယ်ခြင်း။",be:"Wybrać wyrażenie opisujące relacje z innymi lub postawę wobec nich."},
  "体調や健康に関する表現を選ぶ。": {fr:"Choisir l’expression qui concerne l’état physique ou la santé.", en:"Choose the expression relating to physical condition or health.",vi:"Chọn cách diễn đạt liên quan đến tình trạng cơ thể hoặc sức khỏe.","zh-CN":"选择与身体状况或健康有关的表达。","zh-TW":"選擇與身體狀況或健康有關的表達。",ko:"몸 상태나 건강에 관한 표현을 고르다.",es:"Elegir una expresión relacionada con el estado físico o la salud.",it:"Scegliere un’espressione relativa alle condizioni fisiche o alla salute.",ne:"शारीरिक अवस्था वा स्वास्थ्यसम्बन्धी अभिव्यक्ति छान्नु।",my:"ကိုယ်ခန္ဓာအခြေအနေ သို့မဟုတ် ကျန်းမာရေးနှင့် သက်ဆိုင်သော အသုံးအနှုန်းကို ရွေးချယ်ခြင်း။",be:"Wybrać wyrażenie związane ze stanem fizycznym lub zdrowiem."},
  "指輪をはめることが多い、手の薬指を指す。": {fr:"Désigne l’annulaire, le doigt auquel on porte souvent une alliance.", en:"Refers to the ring finger, which is commonly used to wear a ring.",vi:"Chỉ ngón áp út, ngón tay thường đeo nhẫn.","zh-CN":"指无名指，通常用来戴戒指的手指。","zh-TW":"指無名指，通常用來戴戒指的手指。",ko:"반지를 자주 끼는 약지를 가리킨다.",es:"Se refiere al dedo anular, donde suele llevarse el anillo.",it:"Indica l’anulare, il dito sul quale si porta spesso l’anello.",ne:"औँठी लगाउने औँलालाई जनाउँछ।",my:"လက်စွပ်ဝတ်လေ့ရှိသော လက်သူကြွယ်ကို ဆိုလိုသည်။",be:"Абазначае безназоўны палец, на якім часта носяць пярсцёнак."},
  "人差し指と薬指の間にある、手の中央の指。": {fr:"Doigt situé au milieu de la main, entre l’index et l’annulaire : le majeur.", en:"The middle finger, located between the index finger and the ring finger.",vi:"Ngón giữa, nằm giữa ngón trỏ và ngón áp út.","zh-CN":"位于食指和无名指之间的手指，即中指。","zh-TW":"位於食指和無名指之間的手指，也就是中指。",ko:"검지와 약지 사이에 있는 손가락인 중지를 가리킨다.",es:"El dedo situado entre el índice y el anular: el dedo medio.",it:"Il dito al centro della mano, tra indice e anulare: il medio.",ne:"चोर औँला र औँठी लगाउने औँलाको बीचमा पर्ने माझी औँला।",my:"လက်ညှိုးနှင့် လက်သူကြွယ်ကြားရှိ လက်ခလယ်ကို ဆိုလိုသည်။",be:"Сярэдні палец, размешчаны паміж указальным і безназоўным."},
};

function localizedVocabularyDefinition(question){
  if(question?._sourceSubject==="theme-betsu-vocab"&&state.lang==="fr"&&typeof question.meaning==="string"&&question.meaning.trim())return question.meaning.trim();
  const term=String(question&&question.term||"");
  const aliases=term.split(/[／/｜]/).map(value=>value.trim()).filter(Boolean);
  const entry=(typeof PANDA_VOCAB!=="undefined"&&aliases.map(alias=>PANDA_VOCAB[alias]).find(Boolean))||null;
  if(entry&&entry.meaning&&entry.meaning[state.lang])return entry.meaning[state.lang];
  const hint=String(question&&question.hint||"");
  const genericHint=/文脈に合う性格・人物の特徴|文脈に合う様子・状態|動作や体の動き|気持ちや態度|人との関係や態度|体調や健康に関する表現/.test(hint);
  if(!genericHint){const hintEntry=VOCABULARY_HINT_DEFINITIONS[hint];if(hintEntry&&hintEntry[state.lang])return hintEntry[state.lang];}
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
  const message=didSkip?pickLocalizedPanda("skip"):(correct?pickLocalizedPanda("happy"):pickLocalizedPanda("sad"));
  const detailParts=[];
  detailParts.push('<strong class="feedback-emotion">'+escapeHtml(message)+'</strong>');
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
  $("language-select").value=state.lang;translateUi();updateHomePandaLine();renderSaves();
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
  $("language-select").value=state.lang;translateUi();updateHomePandaLine();renderSaves();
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

Object.entries({"始業":["start of classes or work","пачатак заняткаў або працы"],"負担":["burden; responsibility","цяжар; абавязак"],"商店街":["shopping street","гандлёвая вуліца"],"衰退":["decline; downturn","заняпад; спад"],"責任者":["person in charge","адказная асоба"],"応募条件":["application requirements","умовы падачы заяўкі"],"経験の有無":["whether someone has experience","наяўнасць або адсутнасць досведу"],"専門知識":["specialist knowledge","спецыяльныя веды"],"実務経験":["practical work experience","практычны досвед працы"],"消費電力":["power consumption","спажыванне электраэнергіі"],"条例":["ordinance; local regulation","пастанова; мясцовы нарматыўны акт"],"交渉":["negotiation","перамовы"],"主張":["claim; assertion","сцвярджэнне; пазіцыя"],"審査":["screening; examination","праверка; экспертыза"],"合意":["agreement; consensus","згода; кансэнсус"],"民話":["folk tale","народная казка"],"流暢":["fluent; fluency","свабодны; беглы"],"管理体制":["management system","сістэма кіравання"]}).forEach(([word,meanings])=>{if(PANDA_VOCAB[word]){PANDA_VOCAB[word].meaning.en=meanings[0];PANDA_VOCAB[word].meaning.be=meanings[1];}});
PANDA_EXTRA.en=["Take your time to think.","Which expression connects these two ideas?","The context often points to the answer.","Notice what changes in the sentence.","This pattern has a specific nuance.","Let's compare the choices one by one."];
PANDA_EXTRA.be=["Не спяшайся, падумай спакойна.","Які выраз звязвае гэтыя дзве думкі?","Кантэкст часта падказвае адказ.","Звярні ўвагу на тое, што змяняецца ў сказе.","Гэтая форма мае пэўнае адценне значэння.","Давай параўнаем варыянты адзін за адным."];
Object.assign(UI.en,RESULT_UI.en);Object.assign(UI.be,RESULT_UI.be);

// Complete the interface dictionaries for every selectable language.
const UI_PATCHES = {"vi":{"pageTitle":"Ôn tập thi cuối kỳ 赤門会 · Ngữ pháp N2","brandTitle":"Ôn tập thi cuối kỳ","brandSubtitle":"Lớp 赤門会 · ngày 9 tháng 12 năm 2026","homeEyebrow":"Ngày 9 tháng 12 năm 2026 · Thi cuối kỳ","homeTitleA":"Biến tiếng Nhật","homeTitleB":"thành thế mạnh của bạn.","homeLede":"Học, luyện tập và tiến bộ từng bước.","metaGrammar":"Ôn tập ngữ pháp","metaLanguages":"Giải thích bằng 11 ngôn ngữ","metaHistory":"Lịch sử học tập","stepOne":"BƯỚC 1","languageHeading":"Chọn ngôn ngữ giải thích","languagePrompt":"Câu hỏi và các lựa chọn vẫn bằng tiếng Nhật.","languageLabel":"Ngôn ngữ giải thích","prepareHome":"Tiếp theo: chọn môn học","savedHeading":"Các buổi học đã lưu","savedIntro":"Lịch sử học tập được lưu trong trình duyệt này.","footerCourse":"赤門会 · Ôn tập thi cuối kỳ","creatorCredit":"Được tạo bởi Kenta","homePandaCaption":"Cùng ôn tập nhé!","subjectStep":"BƯỚC 2","subjectHeading":"Chọn môn học","subjectIntro":"Chọn môn bạn muốn ôn tập.","subjectGrammar":"Ngữ pháp N2","subjectName":"Ngữ pháp N2","subjectDescription":"Shin Kanzen Master · Bài 1–8","chapterLabel":"Bài {n}","grammarItems":"{n} điểm ngữ pháp","questionCount":"Câu","questionOf":"trên","reminder":"Ghi nhớ","jumpLabel":"Đến câu hỏi","jump":"Đến","viewScore":"Xem kết quả","saveProgress":"Lưu tiến độ","dontKnow":"Tôi không biết","pausedEyebrow":"ĐÃ LƯU TIẾN ĐỘ","progressReviewEyebrow":"KẾT QUẢ TẠM THỜI","progressReviewTitle":"Tổng kết tạm thời","scoreHeadline":"Tổng kết buổi học","scoreSubline":"Kết quả chi tiết theo từng bài.","answerUnavailable":"Không có thông tin","chooseContinuation":"Chọn phần tiếp theo của câu","chooseGrammar":"Chọn đáp án đúng","wrongAnswer":"Câu trả lời của bạn","notAnswered":"Chưa trả lời","translation":"Bản dịch","translationUnavailable":"Chưa có bản dịch cho ngôn ngữ này.","whyTitle":"Tại sao đáp án này đúng?","whyContext":"Mẫu ngữ pháp này phù hợp với ý nghĩa và mối quan hệ được thể hiện trong câu.","yourAnswer":"Câu trả lời của bạn","restartWarningTitle":"Trước khi làm lại","restartWarningHeading":"Tiến độ hiện tại sẽ bị xóa.","restartWarningText":"Nếu bạn làm lại mà không lưu, các câu trả lời này sẽ bị mất và bạn sẽ không có kết quả cho phiên này.","restartSave":"Lưu và làm lại","restartDiscard":"Làm lại mà không lưu","restartCancel":"Hủy","fiftyUsed":"Số lần dùng 50/50","unanswered":"Chưa trả lời","notCounted":"Không tính là câu sai","returnQuiz":"Quay lại bài kiểm tra","reviewTitle":"Ôn tập ngữ pháp · Bài 1–8","reviewIntro":"Ôn lại các mẫu ngữ pháp và cách sử dụng trong cả tám bài trước khi bắt đầu.","referenceNote":"Các mẫu ngữ pháp xuất hiện trong câu hỏi và lựa chọn."},"zh-CN":{"pageTitle":"赤門会期末考试复习 · N2语法","brandTitle":"期末考试复习","brandSubtitle":"赤門会班 · 2026年12月9日","homeEyebrow":"2026年12月9日 · 期末考试","homeTitleA":"把日语变成","homeTitleB":"自己的实力。","homeLede":"学习、练习，一步一步进步。","metaGrammar":"语法复习","metaLanguages":"11种语言讲解","metaHistory":"学习记录","stepOne":"步骤 1","languageHeading":"请选择讲解语言","languagePrompt":"题目和选项均使用日语。","languageLabel":"讲解语言","prepareHome":"下一步：选择科目","savedHeading":"已保存的学习记录","savedIntro":"保存在此浏览器中的学习记录。","footerCourse":"赤門会 · 期末考试复习","creatorCredit":"制作：Kenta","homePandaCaption":"一起复习吧！","subjectStep":"步骤 2","subjectHeading":"请选择科目","subjectIntro":"选择要复习的科目。","subjectGrammar":"N2语法","subjectName":"N2语法","subjectDescription":"新完全マスター · 第1–8课","chapterLabel":"第{n}课","grammarItems":"{n}个语法项目","questionCount":"题目","questionOf":"/","reminder":"语法提示","jumpLabel":"跳转至题目","jump":"跳转","viewScore":"查看成绩","saveProgress":"保存进度","dontKnow":"不知道","pausedEyebrow":"进度已保存","progressReviewEyebrow":"阶段性结果","progressReviewTitle":"阶段总结","scoreHeadline":"本次学习总结","scoreSubline":"查看各章节的详细成绩。","answerUnavailable":"暂无信息","chooseContinuation":"选择正确的后续句子","chooseGrammar":"选择正确的语法形式","wrongAnswer":"你的答案","notAnswered":"未作答","translation":"翻译","translationUnavailable":"暂未提供此语言的翻译。","whyTitle":"为什么这个答案正确？","whyContext":"该语法形式符合句子所表达的意思及关系。","yourAnswer":"你的答案","restartWarningTitle":"重新开始之前","restartWarningHeading":"当前进度将被删除。","restartWarningText":"如果不保存就重新开始，这些答案将会丢失，也不会保留本次学习的成绩总结。","restartSave":"保存并重新开始","restartDiscard":"不保存，直接重新开始","restartCancel":"取消","fiftyUsed":"50/50使用次数","unanswered":"未作答","notCounted":"不计为答错","returnQuiz":"返回测验","reviewTitle":"语法复习 · 第1–8课","reviewIntro":"开始测验前，请先复习全部八课的语法形式和用法。","referenceNote":"题目和选项中出现的语法形式。"},"zh-TW":{"pageTitle":"赤門会期末考試複習 · N2文法","brandTitle":"期末考試複習","brandSubtitle":"赤門会班 · 2026年12月9日","homeEyebrow":"2026年12月9日 · 期末考試","homeTitleA":"把日文變成","homeTitleB":"自己的實力。","homeLede":"學習、練習，一步一步進步。","metaGrammar":"文法複習","metaLanguages":"11種語言解說","metaHistory":"學習紀錄","stepOne":"步驟 1","languageHeading":"請選擇解說語言","languagePrompt":"題目和選項皆使用日文。","languageLabel":"解說語言","prepareHome":"下一步：選擇科目","savedHeading":"已儲存的學習紀錄","savedIntro":"儲存在此瀏覽器中的學習紀錄。","footerCourse":"赤門会 · 期末考試複習","creatorCredit":"製作：Kenta","homePandaCaption":"一起複習吧！","subjectStep":"步驟 2","subjectHeading":"請選擇科目","subjectIntro":"選擇想要複習的科目。","subjectGrammar":"N2文法","subjectName":"N2文法","subjectDescription":"新完全マスター · 第1–8課","chapterLabel":"第{n}課","grammarItems":"{n}個文法項目","questionCount":"題目","questionOf":"/","reminder":"文法提示","jumpLabel":"跳至題目","jump":"前往","viewScore":"查看成績","saveProgress":"儲存進度","dontKnow":"不知道","pausedEyebrow":"進度已儲存","progressReviewEyebrow":"階段性結果","progressReviewTitle":"階段總結","scoreHeadline":"本次學習總結","scoreSubline":"查看各課的詳細成績。","answerUnavailable":"暫無資料","chooseContinuation":"選擇正確的後續句子","chooseGrammar":"選擇正確的文法形式","wrongAnswer":"你的答案","notAnswered":"未作答","translation":"翻譯","translationUnavailable":"目前沒有此語言的翻譯。","whyTitle":"為什麼這個答案正確？","whyContext":"此文法形式符合句子所表達的意思與關係。","yourAnswer":"你的答案","restartWarningTitle":"重新開始之前","restartWarningHeading":"目前的進度將會被刪除。","restartWarningText":"若未儲存就重新開始，這些答案將會遺失，也不會保留本次學習的結果。","restartSave":"儲存並重新開始","restartDiscard":"不儲存，直接重新開始","restartCancel":"取消","fiftyUsed":"50/50使用次數","unanswered":"未作答","notCounted":"不列為答錯","returnQuiz":"返回測驗","reviewTitle":"文法複習 · 第1–8課","reviewIntro":"開始測驗前，請先複習全部八課的文法形式與用法。","referenceNote":"題目和選項中出現的文法形式。"},"ko":{"pageTitle":"赤門会 기말시험 대비 · N2 문법","brandTitle":"기말시험 대비","brandSubtitle":"赤門会 반 · 2026년 12월 9일","homeEyebrow":"2026년 12월 9일 · 기말시험","homeTitleA":"일본어를","homeTitleB":"나만의 실력으로.","homeLede":"배우고 연습하며 한 걸음씩 나아가요.","metaGrammar":"문법 복습","metaLanguages":"11개 언어 해설","metaHistory":"학습 기록","stepOne":"1단계","languageHeading":"해설 언어를 선택하세요","languagePrompt":"문제와 선택지는 일본어로 표시됩니다.","languageLabel":"해설 언어","prepareHome":"다음: 과목 선택","savedHeading":"저장된 학습 기록","savedIntro":"이 브라우저에 저장된 학습 기록입니다.","footerCourse":"赤門会 · 기말시험 대비","creatorCredit":"제작: Kenta","homePandaCaption":"함께 복습해요!","subjectStep":"2단계","subjectHeading":"과목을 선택하세요","subjectIntro":"복습할 과목을 선택하세요.","subjectGrammar":"N2 문법","subjectName":"N2 문법","subjectDescription":"新完全マスター · 1~8과","chapterLabel":"제{n}과","grammarItems":"문법 항목 {n}개","questionCount":"문제","questionOf":"/","reminder":"문법 정리","jumpLabel":"문제 번호로 이동","jump":"이동","viewScore":"결과 보기","saveProgress":"진행 상황 저장","dontKnow":"모르겠어요","pausedEyebrow":"진행 상황 저장됨","progressReviewEyebrow":"중간 결과","progressReviewTitle":"중간 학습 결과","scoreHeadline":"학습 결과 요약","scoreSubline":"각 과의 자세한 결과를 확인하세요.","answerUnavailable":"정보 없음","chooseContinuation":"문장에 이어질 알맞은 표현을 고르세요","chooseGrammar":"알맞은 문법 표현을 고르세요","wrongAnswer":"내 답","notAnswered":"미응답","translation":"번역","translationUnavailable":"이 언어의 번역은 아직 제공되지 않습니다.","whyTitle":"이 답이 맞는 이유","whyContext":"이 문법 표현은 문장에 담긴 의미와 관계에 가장 잘 맞습니다.","yourAnswer":"내 답","restartWarningTitle":"다시 시작하기 전에","restartWarningHeading":"현재 진행 상황이 삭제됩니다.","restartWarningText":"저장하지 않고 다시 시작하면 지금까지의 답변이 사라지고 이 세션의 결과도 남지 않습니다.","restartSave":"저장하고 다시 시작","restartDiscard":"저장하지 않고 다시 시작","restartCancel":"취소","fiftyUsed":"50/50 사용 횟수","unanswered":"미응답","notCounted":"오답으로 계산되지 않음","returnQuiz":"퀴즈로 돌아가기","reviewTitle":"문법 복습 · 1~8과","reviewIntro":"퀴즈를 시작하기 전에 8개 과의 문법 형태와 사용법을 복습하세요.","referenceNote":"문제와 선택지에 등장하는 문법 표현."},"es":{"pageTitle":"Repaso del examen final 赤門会 · Gramática N2","brandTitle":"Repaso del examen final","brandSubtitle":"Clase 赤門会 · 9 de diciembre de 2026","homeEyebrow":"9 de diciembre de 2026 · Examen final","homeTitleA":"Convierte el japonés","homeTitleB":"en tu propia fortaleza.","homeLede":"Aprende, practica y avanza paso a paso.","metaGrammar":"Repaso de gramática","metaLanguages":"Explicaciones en 11 idiomas","metaHistory":"Historial de estudio","stepOne":"PASO 1","languageHeading":"Elige el idioma de las explicaciones","languagePrompt":"Las preguntas y las opciones siguen estando en japonés.","languageLabel":"Idioma de las explicaciones","prepareHome":"Siguiente: elegir una materia","savedHeading":"Sesiones de estudio guardadas","savedIntro":"Tu historial de aprendizaje guardado en este navegador.","footerCourse":"赤門会 · Repaso del examen final","creatorCredit":"Creado por Kenta","homePandaCaption":"¡Vamos a repasar juntos!","subjectStep":"PASO 2","subjectHeading":"Elige una materia","subjectIntro":"Selecciona la materia que quieres repasar.","subjectGrammar":"Gramática N2","subjectName":"Gramática N2","subjectDescription":"Shin Kanzen Master · capítulos 1–8","chapterLabel":"Capítulo {n}","grammarItems":"{n} puntos gramaticales","questionCount":"Pregunta","questionOf":"de","reminder":"Recordatorio","jumpLabel":"Ir a la pregunta","jump":"Ir","viewScore":"Ver resultados","saveProgress":"Guardar el progreso","dontKnow":"No lo sé","pausedEyebrow":"PROGRESO GUARDADO","progressReviewEyebrow":"RESULTADOS PROVISIONALES","progressReviewTitle":"Resumen provisional","scoreHeadline":"Resumen de la sesión","scoreSubline":"Consulta tus resultados detallados por capítulo.","answerUnavailable":"No disponible","chooseContinuation":"Elige la continuación correcta de la frase","chooseGrammar":"Elige la forma gramatical correcta","wrongAnswer":"Tu respuesta","notAnswered":"Sin responder","translation":"Traducción","translationUnavailable":"La traducción a este idioma no está disponible.","whyTitle":"¿Por qué es correcta esta respuesta?","whyContext":"Esta estructura gramatical encaja con el significado y la relación expresados en la frase.","yourAnswer":"Tu respuesta","restartWarningTitle":"Antes de volver a empezar","restartWarningHeading":"Se eliminará tu progreso actual.","restartWarningText":"Si vuelves a empezar sin guardar, perderás estas respuestas y no tendrás un resumen de esta sesión.","restartSave":"Guardar y volver a empezar","restartDiscard":"Volver a empezar sin guardar","restartCancel":"Cancelar","fiftyUsed":"Usos del 50/50","unanswered":"Sin responder","notCounted":"No cuentan como errores","returnQuiz":"Volver al cuestionario","reviewTitle":"Repaso de gramática · capítulos 1–8","reviewIntro":"Repasa las estructuras gramaticales y sus usos en los ocho capítulos antes de empezar.","referenceNote":"Estructuras gramaticales que aparecen en las preguntas y opciones."},"it":{"pageTitle":"Ripasso dell'esame finale 赤門会 · Grammatica N2","brandTitle":"Ripasso dell'esame finale","brandSubtitle":"Classe 赤門会 · 9 dicembre 2026","homeEyebrow":"9 dicembre 2026 · Esame finale","homeTitleA":"Trasforma il giapponese","homeTitleB":"in una tua capacità.","homeLede":"Studia, esercitati e migliora un passo alla volta.","metaGrammar":"Ripasso di grammatica","metaLanguages":"Spiegazioni in 11 lingue","metaHistory":"Cronologia dello studio","stepOne":"PASSO 1","languageHeading":"Scegli la lingua delle spiegazioni","languagePrompt":"Le domande e le opzioni restano in giapponese.","languageLabel":"Lingua delle spiegazioni","prepareHome":"Avanti: scegli una materia","savedHeading":"Sessioni di studio salvate","savedIntro":"La cronologia di apprendimento salvata in questo browser.","footerCourse":"赤門会 · Ripasso dell'esame finale","creatorCredit":"Creato da Kenta","homePandaCaption":"Ripassiamo insieme!","subjectStep":"PASSO 2","subjectHeading":"Scegli una materia","subjectIntro":"Seleziona la materia da ripassare.","subjectGrammar":"Grammatica N2","subjectName":"Grammatica N2","subjectDescription":"Shin Kanzen Master · capitoli 1–8","chapterLabel":"Capitolo {n}","grammarItems":"{n} punti grammaticali","questionCount":"Domanda","questionOf":"di","reminder":"Promemoria","jumpLabel":"Vai alla domanda","jump":"Vai","viewScore":"Vedi i risultati","saveProgress":"Salva i progressi","dontKnow":"Non lo so","pausedEyebrow":"PROGRESSI SALVATI","progressReviewEyebrow":"RISULTATI PARZIALI","progressReviewTitle":"Riepilogo provvisorio","scoreHeadline":"Riepilogo della sessione","scoreSubline":"Consulta i risultati dettagliati per ogni capitolo.","answerUnavailable":"Non disponibile","chooseContinuation":"Scegli la continuazione corretta della frase","chooseGrammar":"Scegli la forma grammaticale corretta","wrongAnswer":"La tua risposta","notAnswered":"Senza risposta","translation":"Traduzione","translationUnavailable":"La traduzione in questa lingua non è disponibile.","whyTitle":"Perché questa risposta è corretta?","whyContext":"Questa struttura grammaticale corrisponde al significato e alla relazione espressi nella frase.","yourAnswer":"La tua risposta","restartWarningTitle":"Prima di ricominciare","restartWarningHeading":"I progressi attuali verranno eliminati.","restartWarningText":"Se ricominci senza salvare, queste risposte andranno perse e non avrai un riepilogo di questa sessione.","restartSave":"Salva e ricomincia","restartDiscard":"Ricomincia senza salvare","restartCancel":"Annulla","fiftyUsed":"Utilizzi del 50/50","unanswered":"Senza risposta","notCounted":"Non vengono conteggiate come errori","returnQuiz":"Torna al quiz","reviewTitle":"Ripasso di grammatica · capitoli 1–8","reviewIntro":"Prima di iniziare, ripassa le strutture grammaticali e i loro usi in tutti e otto i capitoli.","referenceNote":"Strutture grammaticali presenti nelle domande e nelle opzioni."},"ne":{"pageTitle":"赤門会 अन्तिम परीक्षाको तयारी · N2 व्याकरण","brandTitle":"अन्तिम परीक्षाको तयारी","brandSubtitle":"赤門会 कक्षा · ९ डिसेम्बर २०२६","homeEyebrow":"९ डिसेम्बर २०२६ · अन्तिम परीक्षा","homeTitleA":"जापानी भाषालाई","homeTitleB":"आफ्नो सीप बनाऔँ।","homeLede":"सिक्नुहोस्, अभ्यास गर्नुहोस् र बिस्तारै अगाडि बढ्नुहोस्।","metaGrammar":"व्याकरणको पुनरावृत्ति","metaLanguages":"११ भाषामा व्याख्या","metaHistory":"अध्ययन इतिहास","stepOne":"चरण १","languageHeading":"व्याख्याको भाषा छान्नुहोस्","languagePrompt":"प्रश्न र उत्तरका विकल्प जापानी भाषामै रहनेछन्।","languageLabel":"व्याख्याको भाषा","prepareHome":"अर्को: विषय छान्नुहोस्","savedHeading":"सुरक्षित गरिएका अध्ययन सत्रहरू","savedIntro":"यस ब्राउजरमा सुरक्षित गरिएको तपाईंको अध्ययन इतिहास।","footerCourse":"赤門会 · अन्तिम परीक्षाको तयारी","creatorCredit":"Kenta द्वारा तयार","homePandaCaption":"सँगै अभ्यास गरौँ!","subjectStep":"चरण २","subjectHeading":"विषय छान्नुहोस्","subjectIntro":"पुनरावृत्ति गर्न चाहेको विषय छान्नुहोस्।","subjectGrammar":"N2 व्याकरण","subjectName":"N2 व्याकरण","subjectDescription":"Shin Kanzen Master · पाठ १–८","chapterLabel":"पाठ {n}","grammarItems":"{n} व्याकरण बुँदाहरू","questionCount":"प्रश्न","questionOf":"मध्ये","reminder":"स्मरण","jumpLabel":"प्रश्नमा जानुहोस्","jump":"जानुहोस्","viewScore":"नतिजा हेर्नुहोस्","saveProgress":"प्रगति सुरक्षित गर्नुहोस्","dontKnow":"मलाई थाहा छैन","pausedEyebrow":"प्रगति सुरक्षित गरियो","progressReviewEyebrow":"अन्तरिम नतिजा","progressReviewTitle":"अन्तरिम सारांश","scoreHeadline":"अध्ययन सत्रको सारांश","scoreSubline":"प्रत्येक पाठको विस्तृत नतिजा हेर्नुहोस्।","answerUnavailable":"उपलब्ध छैन","chooseContinuation":"वाक्यको सही निरन्तरता छान्नुहोस्","chooseGrammar":"सही व्याकरणिक रूप छान्नुहोस्","wrongAnswer":"तपाईंको उत्तर","notAnswered":"उत्तर नदिइएको","translation":"अनुवाद","translationUnavailable":"यो भाषामा अनुवाद उपलब्ध छैन।","whyTitle":"यो उत्तर किन सही छ?","whyContext":"यो व्याकरणिक संरचना वाक्यमा व्यक्त अर्थ र सम्बन्धसँग मेल खान्छ।","yourAnswer":"तपाईंको उत्तर","restartWarningTitle":"फेरि सुरु गर्नुअघि","restartWarningHeading":"तपाईंको हालको प्रगति मेटिनेछ।","restartWarningText":"सुरक्षित नगरी फेरि सुरु गर्नुभयो भने यी उत्तरहरू हराउनेछन् र यस सत्रको नतिजा पनि रहनेछैन।","restartSave":"सुरक्षित गरेर फेरि सुरु गर्नुहोस्","restartDiscard":"सुरक्षित नगरी फेरि सुरु गर्नुहोस्","restartCancel":"रद्द गर्नुहोस्","fiftyUsed":"50/50 प्रयोगको संख्या","unanswered":"उत्तर नदिइएका","notCounted":"गलत उत्तरका रूपमा गणना हुँदैन","returnQuiz":"प्रश्नोत्तरीमा फर्कनुहोस्","reviewTitle":"व्याकरणको पुनरावृत्ति · पाठ १–८","reviewIntro":"सुरु गर्नुअघि सबै आठ पाठका व्याकरणिक रूप र प्रयोग दोहोर्‍याउनुहोस्।","referenceNote":"प्रश्न र विकल्पमा देखिने व्याकरणिक संरचनाहरू।"},"my":{"pageTitle":"赤門会 နောက်ဆုံးစာမေးပွဲ ပြင်ဆင်မှု · N2 သဒ္ဒါ","brandTitle":"နောက်ဆုံးစာမေးပွဲ ပြင်ဆင်မှု","brandSubtitle":"赤門会 အတန်း · ၂၀၂၆ ဒီဇင်ဘာ ၉ ရက်","homeEyebrow":"၂၀၂၆ ဒီဇင်ဘာ ၉ ရက် · နောက်ဆုံးစာမေးပွဲ","homeTitleA":"ဂျပန်ဘာသာကို","homeTitleB":"ကိုယ့်ရဲ့ အရည်အချင်းဖြစ်အောင်။","homeLede":"လေ့လာပါ၊ လေ့ကျင့်ပါ၊ တစ်ဆင့်ချင်း တိုးတက်ပါ။","metaGrammar":"သဒ္ဒါ ပြန်လည်လေ့လာခြင်း","metaLanguages":"ဘာသာစကား ၁၁ မျိုးဖြင့် ရှင်းလင်းချက်","metaHistory":"လေ့လာမှုမှတ်တမ်း","stepOne":"အဆင့် ၁","languageHeading":"ရှင်းလင်းချက်ဘာသာစကားကို ရွေးပါ","languagePrompt":"မေးခွန်းများနှင့် အဖြေရွေးချယ်စရာများကို ဂျပန်ဘာသာဖြင့်သာ ပြသပါမည်။","languageLabel":"ရှင်းလင်းချက်ဘာသာစကား","prepareHome":"နောက်တစ်ဆင့် - ဘာသာရပ်ရွေးရန်","savedHeading":"သိမ်းထားသော လေ့လာမှုအစီအစဉ်များ","savedIntro":"ဤဘရောက်ဆာတွင် သိမ်းဆည်းထားသော သင်၏လေ့လာမှုမှတ်တမ်း။","footerCourse":"赤門会 · နောက်ဆုံးစာမေးပွဲ ပြင်ဆင်မှု","creatorCredit":"Kenta မှ ဖန်တီးသည်","homePandaCaption":"အတူတူ ပြန်လေ့လာကြရအောင်။","subjectStep":"အဆင့် ၂","subjectHeading":"ဘာသာရပ်ကို ရွေးပါ","subjectIntro":"ပြန်လည်လေ့လာလိုသော ဘာသာရပ်ကို ရွေးပါ။","subjectGrammar":"N2 သဒ္ဒါ","subjectName":"N2 သဒ္ဒါ","subjectDescription":"Shin Kanzen Master · အခန်း ၁–၈","chapterLabel":"အခန်း {n}","grammarItems":"သဒ္ဒါအချက် {n} ခု","questionCount":"မေးခွန်း","questionOf":"ခုအနက်","reminder":"သတိပြုရန်","jumpLabel":"မေးခွန်းသို့ သွားရန်","jump":"သွားရန်","viewScore":"ရလဒ်ကြည့်ရန်","saveProgress":"တိုးတက်မှုကို သိမ်းဆည်းရန်","dontKnow":"မသိပါ","pausedEyebrow":"တိုးတက်မှုကို သိမ်းဆည်းပြီးပါပြီ","progressReviewEyebrow":"ယာယီရလဒ်","progressReviewTitle":"ယာယီအနှစ်ချုပ်","scoreHeadline":"လေ့လာမှုအစီအစဉ် အနှစ်ချုပ်","scoreSubline":"အခန်းတစ်ခန်းချင်းစီ၏ အသေးစိတ်ရလဒ်ကို ကြည့်ပါ။","answerUnavailable":"မရရှိနိုင်ပါ","chooseContinuation":"ဝါကျ၏ မှန်ကန်သော နောက်ဆက်တွဲကို ရွေးပါ","chooseGrammar":"မှန်ကန်သော သဒ္ဒါပုံစံကို ရွေးပါ","wrongAnswer":"သင်၏အဖြေ","notAnswered":"မဖြေဆိုရသေးပါ","translation":"ဘာသာပြန်ချက်","translationUnavailable":"ဤဘာသာစကားအတွက် ဘာသာပြန်ချက် မရရှိသေးပါ။","whyTitle":"ဤအဖြေသည် ဘာကြောင့် မှန်ကန်သနည်း။","whyContext":"ဤသဒ္ဒါပုံစံသည် ဝါကျတွင် ဖော်ပြထားသော အဓိပ္ပာယ်နှင့် ဆက်စပ်မှုနှင့် ကိုက်ညီသည်။","yourAnswer":"သင်၏အဖြေ","restartWarningTitle":"ပြန်လည်မစတင်မီ","restartWarningHeading":"လက်ရှိတိုးတက်မှုကို ဖျက်ပစ်မည်။","restartWarningText":"မသိမ်းဆည်းဘဲ ပြန်လည်စတင်ပါက ယခုအဖြေများ ပျောက်ဆုံးသွားပြီး ဤအစီအစဉ်၏ ရလဒ်အနှစ်ချုပ်လည်း မရှိတော့ပါ။","restartSave":"သိမ်းဆည်းပြီး ပြန်စရန်","restartDiscard":"မသိမ်းဘဲ ပြန်စရန်","restartCancel":"မလုပ်တော့ပါ","fiftyUsed":"50/50 အသုံးပြုမှုအကြိမ်ရေ","unanswered":"မဖြေဆိုရသေးသောမေးခွန်းများ","notCounted":"အမှားအဖြစ် မတွက်ပါ","returnQuiz":"မေးခွန်းစာမေးပွဲသို့ ပြန်သွားရန်","reviewTitle":"သဒ္ဒါ ပြန်လည်လေ့လာခြင်း · အခန်း ၁–၈","reviewIntro":"မစတင်မီ အခန်းရှစ်ခန်းလုံးရှိ သဒ္ဒါပုံစံများနှင့် အသုံးပြုပုံများကို ပြန်လည်လေ့လာပါ။","referenceNote":"မေးခွန်းနှင့် ရွေးချယ်စရာများတွင် ပါဝင်သော သဒ္ဒါပုံစံများ။"},"fr":{"pageTitle":"Révisions de l’examen final 赤門会 · Grammaire N2","brandTitle":"Révisions de l’examen final","brandSubtitle":"Classe 赤門会 · 9 décembre 2026","homeEyebrow":"9 décembre 2026 · Examen final","homeTitleA":"Fais du japonais","homeTitleB":"ta propre force.","homeLede":"Apprends, entraîne-toi et progresse pas à pas.","metaGrammar":"Révision de grammaire","metaLanguages":"Explications en 11 langues","metaHistory":"Historique des révisions","stepOne":"ÉTAPE 1","languageHeading":"Choisis la langue des explications","languagePrompt":"Les questions et les choix de réponse restent en japonais.","languageLabel":"Langue des explications","prepareHome":"Suivant : choisir une matière","savedHeading":"Sessions de révision enregistrées","savedIntro":"Ton historique d’apprentissage est enregistré dans ce navigateur.","footerCourse":"赤門会 · Révisions de l’examen final","creatorCredit":"Créé par Kenta","homePandaCaption":"Révisons ensemble !","subjectStep":"ÉTAPE 2","subjectHeading":"Choisis une matière","subjectIntro":"Sélectionne la matière que tu souhaites réviser.","subjectGrammar":"Grammaire","subjectName":"Grammaire N2","subjectDescription":"Shin Kanzen Master · chapitres 1 à 8","chapterLabel":"Chapitre {n}","grammarItems":"{n} points de grammaire","questionCount":"Question","questionOf":"sur","reminder":"Rappel","jumpLabel":"Aller à la question","jump":"Aller","viewScore":"Voir le bilan","saveProgress":"Sauvegarder la progression","dontKnow":"Je ne sais pas","pausedEyebrow":"PROGRESSION SAUVEGARDÉE","progressReviewEyebrow":"BILAN INTERMÉDIAIRE","progressReviewTitle":"Bilan provisoire","scoreHeadline":"Bilan de la session","scoreSubline":"Tes résultats détaillés, chapitre par chapitre.","answerUnavailable":"Non disponible","chooseContinuation":"Choisis la suite de la phrase","chooseGrammar":"Choisis la bonne réponse","wrongAnswer":"Ta réponse","notAnswered":"Sans réponse","translation":"Traduction","translationUnavailable":"La traduction n’est pas disponible dans cette langue.","whyTitle":"Pourquoi cette réponse est-elle correcte ?","whyContext":"Cette structure grammaticale correspond au sens et à la relation exprimés dans cette phrase.","yourAnswer":"Ta réponse","restartWarningTitle":"Avant de recommencer","restartWarningHeading":"Ta progression actuelle va être supprimée.","restartWarningText":"Si tu recommences sans sauvegarder, ces réponses seront perdues et tu n’auras pas de bilan pour cette session.","restartSave":"Sauvegarder et recommencer","restartDiscard":"Recommencer sans sauvegarder","restartCancel":"Annuler","fiftyUsed":"Utilisations du 50/50","unanswered":"Non répondues","notCounted":"Ne comptent pas comme des erreurs","returnQuiz":"Retour au quiz","reviewTitle":"Révision grammaticale · chapitres 1 à 8","reviewIntro":"Révise les formes grammaticales et leurs usages dans les huit chapitres avant de commencer.","referenceNote":"Formes grammaticales présentes dans les questions et les propositions."},"en":{"answerUnavailable":"Not available","chooseContinuation":"Choose the correct continuation of the sentence","chooseGrammar":"Choose the correct grammatical form","pausedEyebrow":"PROGRESS SAVED","progressReviewEyebrow":"PROGRESS RESULTS","progressReviewTitle":"Progress summary","subjectName":"N2 Grammar","viewScore":"View results","wrongAnswer":"Your answer","reviewTitle":"Grammar review · Chapters 1–8","reviewIntro":"Review the grammar forms and their uses across all eight chapters before starting.","referenceNote":"Grammar patterns appearing in the questions and answer choices."},"be":{"answerUnavailable":"Недаступна","chooseContinuation":"Выберы правільнае працягванне сказа","chooseGrammar":"Выберы правільную граматычную форму","pausedEyebrow":"ПРАГРЭС ЗАХАВАНЫ","progressReviewEyebrow":"ПРАМЕЖКАВЫЯ ВЫНІКІ","progressReviewTitle":"Прамежкавы вынік","subjectName":"Граматыка N2","viewScore":"Паглядзець вынікі","wrongAnswer":"Твой адказ","reviewTitle":"Паўтарэнне граматыкі · Раздзелы 1–8","reviewIntro":"Перад пачаткам паўтары граматычныя формы і іх ужыванне ва ўсіх васьмі раздзелах.","referenceNote":"Граматычныя формы, якія сустракаюцца ў пытаннях і варыянтах адказаў."}};
Object.entries(UI_PATCHES).forEach(([lang,translations])=>Object.assign(UI[lang],translations));
const UI_ACCESSIBILITY_PATCHES = {"vi":{"jumpInvalid":"Vui lòng nhập số từ 1 đến 100.","questionBankError":"Không thể tải bộ câu hỏi. Vui lòng tải lại trang.","homePandaAlt":"Chú gấu trúc pixel chào đón người học.","pandaAlt":"Nhân vật gấu trúc pixel."},"zh-CN":{"jumpInvalid":"请输入1到100之间的数字。","questionBankError":"题库无法使用，请重新加载页面。","homePandaAlt":"欢迎学习者的像素风熊猫。","pandaAlt":"像素风熊猫角色。"},"zh-TW":{"jumpInvalid":"請輸入1到100之間的數字。","questionBankError":"題庫無法使用，請重新載入頁面。","homePandaAlt":"歡迎學習者的像素風熊貓。","pandaAlt":"像素風熊貓角色。"},"ko":{"jumpInvalid":"1부터 100 사이의 숫자를 입력하세요.","questionBankError":"문제 은행을 불러올 수 없습니다. 페이지를 새로고침하세요.","homePandaAlt":"학습자를 반기는 픽셀 아트 판다.","pandaAlt":"픽셀 아트 판다 캐릭터."},"es":{"jumpInvalid":"Introduce un número del 1 al 100.","questionBankError":"No se puede cargar el banco de preguntas. Recarga la página.","homePandaAlt":"Panda pixelado que da la bienvenida a los estudiantes.","pandaAlt":"Personaje de panda en pixel art."},"it":{"jumpInvalid":"Inserisci un numero da 1 a 100.","questionBankError":"La banca dati delle domande non è disponibile. Ricarica la pagina.","homePandaAlt":"Panda in pixel art che dà il benvenuto agli studenti.","pandaAlt":"Mascotte panda in pixel art."},"ne":{"jumpInvalid":"कृपया १ देखि १०० सम्मको सङ्ख्या लेख्नुहोस्।","questionBankError":"प्रश्नहरूको सूची उपलब्ध छैन। कृपया पृष्ठ फेरि लोड गर्नुहोस्।","homePandaAlt":"विद्यार्थीहरूलाई स्वागत गर्ने पिक्सेल कला पाण्डा।","pandaAlt":"पिक्सेल कला पाण्डा पात्र।"},"my":{"jumpInvalid":"၁ မှ ၁၀၀ အတွင်း နံပါတ်တစ်ခု ထည့်ပါ။","questionBankError":"မေးခွန်းစာရင်းကို ဖွင့်မရပါ။ စာမျက်နှာကို ပြန်ဖွင့်ပါ။","homePandaAlt":"သင်ယူသူများကို ကြိုဆိုနေသော pixel art ပန်ဒါ။","pandaAlt":"Pixel art ပန်ဒါဇာတ်ကောင်။"},"fr":{"jumpInvalid":"Entre un numéro entre 1 et 100.","questionBankError":"La banque de questions est indisponible. Recharge la page.","homePandaAlt":"Petit panda en pixel art qui accueille les élèves.","pandaAlt":"Mascotte panda en pixel art."},"en":{"jumpInvalid":"Enter a number from 1 to 100.","questionBankError":"The question bank is unavailable. Please reload the page.","homePandaAlt":"Pixel-art panda welcoming learners.","pandaAlt":"Pixel-art panda mascot."},"be":{"jumpInvalid":"Увядзі лік ад 1 да 100.","questionBankError":"Банк пытанняў недаступны. Калі ласка, перазагрузі старонку.","homePandaAlt":"Панда ў піксельным стылі, якая вітае вучняў.","pandaAlt":"Панда-маскот у піксельным стылі."}};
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
updateHomePandaLine();
screen(!localStorage.getItem(LANGUAGE_PREF_KEY)?"onboarding-language":(!player.setupComplete?"onboarding-intro":"dashboard"));
renderDashboard();
renderTraining();
console.info("赤門会 N2 grammar practice ready",DATA.questions.length,"questions");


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
