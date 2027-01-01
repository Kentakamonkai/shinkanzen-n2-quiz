"use strict";
(()=>{
const D=window.THEME_BETSU_DATA;if(!D)return;const TB2=window.THEME_BETSU_CHUUKYU2_DATA||null;
const EXTRA={
fr:{all:"Tout sélectionner",format:"FORMAT DE SESSION",count:"Nombre de questions",length:"Choisis la longueur de ton entraînement.",selected:"chapitres sélectionnés",start:"Commencer"},
en:{all:"Select all",format:"SESSION FORMAT",count:"Number of questions",length:"Choose your practice length.",selected:"chapters selected",start:"Start"},
vi:{all:"Chọn tất cả",format:"ĐỊNH DẠNG BUỔI HỌC",count:"Số câu hỏi",length:"Chọn độ dài bài luyện tập.",selected:"bài đã chọn",start:"Bắt đầu"},
"zh-CN":{all:"全选",format:"练习设置",count:"题目数量",length:"选择练习题量。",selected:"课已选择",start:"开始"},
"zh-TW":{all:"全選",format:"練習設定",count:"題目數量",length:"選擇練習題量。",selected:"課已選擇",start:"開始"},
ko:{all:"모두 선택",format:"학습 설정",count:"문제 수",length:"연습할 문제 수를 선택하세요.",selected:"개 과 선택됨",start:"시작"},
es:{all:"Seleccionar todo",format:"FORMATO DE SESIÓN",count:"Número de preguntas",length:"Elige la duración de tu práctica.",selected:"capítulos seleccionados",start:"Comenzar"},
it:{all:"Seleziona tutto",format:"FORMATO DELLA SESSIONE",count:"Numero di domande",length:"Scegli la durata dell'esercizio.",selected:"capitoli selezionati",start:"Inizia"},
ne:{all:"सबै छान्नुहोस्",format:"अभ्यासको ढाँचा",count:"प्रश्न संख्या",length:"अभ्यासको लम्बाइ छान्नुहोस्।",selected:"पाठ चयन गरियो",start:"सुरु"},
my:{all:"အားလုံးရွေးရန်",format:"လေ့ကျင့်မှု ပုံစံ",count:"မေးခွန်းအရေအတွက်",length:"လေ့ကျင့်မည့် မေးခွန်းအရေအတွက်ကို ရွေးပါ။",selected:"သင်ခန်းစာ ရွေးထားသည်",start:"စတင်"},
be:{all:"Выбраць усё",format:"ФАРМАТ СЕСІІ",count:"Колькасць пытанняў",length:"Выберы працягласць практыкавання.",selected:"урокаў выбрана",start:"Пачаць"}
};
const E=()=>EXTRA[lang()]||EXTRA.en;
const SENTENCE_TRANSLATION_UNAVAILABLE={
fr:"Traduction de la phrase indisponible dans cette langue.",
en:"Sentence translation is unavailable in this language.",
vi:"Bản dịch câu hỏi hiện không có trong ngôn ngữ này.",
"zh-CN":"此语言暂无该句子的翻译。",
"zh-TW":"此語言目前沒有這個句子的翻譯。",
ko:"이 언어로 된 문장 번역을 사용할 수 없습니다.",
es:"La traducción de la frase no está disponible en este idioma.",
it:"La traduzione della frase non è disponibile in questa lingua.",
ne:"यस भाषामा वाक्यको अनुवाद उपलब्ध छैन।",
my:"ဤဘာသာစကားဖြင့် ဝါကျဘာသာပြန် မရရှိနိုင်ပါ။",
be:"Пераклад сказа на гэтай мове недаступны."
};
function sentenceTranslationForFeedback(question,locale){
const maps=[question?.promptTranslations,question?.sentenceTranslations];
for(const map of maps){const value=map?.[locale];if(typeof value==="string"&&value.trim())return value;}
return SENTENCE_TRANSLATION_UNAVAILABLE[locale]||SENTENCE_TRANSLATION_UNAVAILABLE.en;
}
const REVIEW_LOCATION_LABEL={fr:"À réviser dans",en:"Review in",vi:"Ôn tập tại","zh-CN":"复习位置","zh-TW":"複習位置",ko:"복습 위치",es:"Repasar en",it:"Ripassa in",ne:"पुनरावृत्ति गर्ने स्थान",my:"ပြန်လည်လေ့လာရန်",be:"Паўтарыць у"};
const LANG={
fr:{intro:"Choisis une catégorie, puis un chapitre.",vocab:"新しい言葉 · Vocabulaire",grammar:"使いましょう · Grammaire",kanji:"漢字を練習しましょう · Kanji",vocabNote:"Une phrase à trou par mot : choisis le mot qui convient au contexte.",grammarNote:"Questions construites à partir des exemples disponibles.",kanjiNote:"Écris la lecture en hiragana. A = lecture et écriture ; B = lecture seule.",chapter:"Chapitre",start:"Commencer",back:"Retour",check:"Vérifier",next:"Question suivante",finish:"Terminer",correct:"Correct !",wrong:"Pas tout à fait.",answer:"Réponse attendue",write:"Écris la lecture en hiragana",read:"Choisis la bonne lecture.",meaning:"Choisis le sens correct.",identify:"Choisis le mot correspondant à cette lecture.",grammarPrompt:"Quelle notion grammaticale est illustrée par cette phrase ?",progress:"Question",done:"Exercice terminé",score:"Résultat",retry:"Recommencer",all:"第1～7課",A:"A · Lecture et écriture",B:"B · Lecture seulement",kanjiPrompt:"Écris en hiragana la lecture de ce mot :",empty:"Saisis ta réponse avant de vérifier.",vocabBlankLabel:"Complète avec le bon mot :",grammarBlankLabel:"Choisis l’expression qui complète correctement la phrase :",hint:"Les petites différences de ponctuation et d'espacement ne comptent pas.",pageTitle:"テーマ別",chooseCategory:"Choisis une catégorie pour commencer.",vocabCategory:"Vocabulaire",grammarCategory:"Grammaire",kanjiCategory:"Kanji",allChapters:"Tous les chapitres (1–7)"},
en:{intro:"Choose a category, then a chapter.",vocab:"新しい言葉 · Vocabulary",grammar:"使いましょう · Grammar",kanji:"漢字を練習しましょう · Kanji",vocabNote:"One gap-fill sentence per word: choose the word that fits the context.",grammarNote:"Questions are based on the available examples.",kanjiNote:"Type the reading in hiragana. A = read and write; B = reading only.",chapter:"Chapter",start:"Start",back:"Back",check:"Check",next:"Next question",finish:"Finish",correct:"Correct!",wrong:"Not quite.",answer:"Expected answer",write:"Type the reading in hiragana",read:"Choose the correct reading.",meaning:"Choose the correct meaning.",identify:"Choose the word matching this reading.",grammarPrompt:"Which grammar point is illustrated by this sentence?",progress:"Question",done:"Practice complete",score:"Result",retry:"Try again",all:"第1～7課",A:"A · Reading and writing",B:"B · Reading only",kanjiPrompt:"Type this word's reading in hiragana:",empty:"Enter an answer before checking.",vocabBlankLabel:"Choose the word that completes the sentence:",grammarBlankLabel:"Choose the expression that correctly completes the sentence:",hint:"Minor punctuation and spacing differences are ignored.",pageTitle:"テーマ別",chooseCategory:"Choose a category to begin.",vocabCategory:"Vocabulary",grammarCategory:"Grammar",kanjiCategory:"Kanji",allChapters:"All chapters (1–7)"},
vi:{intro:"Chọn danh mục rồi chọn bài.",vocab:"新しい言葉 · Từ mới",grammar:"使いましょう · Ngữ pháp",kanji:"漢字を練習しましょう · Kanji",vocabNote:"Mỗi từ có một câu điền khuyết: hãy chọn từ phù hợp với ngữ cảnh.",grammarNote:"Câu hỏi được tạo dựa trên các ví dụ hiện có.",kanjiNote:"Nhập cách đọc bằng hiragana. A = đọc và viết; B = chỉ đọc.",chapter:"Bài",start:"Bắt đầu",back:"Quay lại",check:"Kiểm tra",next:"Câu tiếp theo",finish:"Hoàn tất",correct:"Chính xác!",wrong:"Chưa đúng.",answer:"Đáp án",write:"Nhập cách đọc bằng hiragana",read:"Chọn cách đọc đúng.",meaning:"Chọn nghĩa đúng.",identify:"Chọn từ tương ứng với cách đọc này.",grammarPrompt:"Câu này minh họa điểm ngữ pháp nào?",progress:"Câu",done:"Hoàn thành",score:"Kết quả",retry:"Làm lại",all:"第1～7課",A:"A · Đọc và viết",B:"B · Chỉ đọc",kanjiPrompt:"Nhập cách đọc hiragana của từ này:",empty:"Hãy nhập câu trả lời.",vocabBlankLabel:"Chọn từ phù hợp để điền vào câu:",grammarBlankLabel:"Chọn cách diễn đạt phù hợp để hoàn thành câu:",hint:"Không tính khác biệt nhỏ về dấu câu và khoảng trắng.",pageTitle:"テーマ別",chooseCategory:"Chọn danh mục để bắt đầu.",vocabCategory:"Từ vựng",grammarCategory:"Ngữ pháp",kanjiCategory:"Kanji",allChapters:"Tất cả bài (1–7)"},
"zh-CN":{intro:"选择类别，再选择课文。",vocab:"新しい言葉 · 新词",grammar:"使いましょう · 语法",kanji:"漢字を練習しましょう · 汉字",vocabNote:"每个词对应一个填空句子：请选择符合语境的词语。",grammarNote:"题目根据现有例句生成。",kanjiNote:"请用平假名输入读音。A＝读写；B＝只读。",chapter:"课",start:"开始",back:"返回",check:"确认",next:"下一题",finish:"完成",correct:"正确！",wrong:"不太正确。",answer:"正确答案",write:"用平假名输入读音",read:"选择正确读音。",meaning:"选择正确词义。",identify:"选择与该读音对应的词语。",grammarPrompt:"这句话体现了哪个语法点？",progress:"题目",done:"练习完成",score:"结果",retry:"重做",all:"第1～7課",A:"A · 读写",B:"B · 只读",kanjiPrompt:"请用平假名输入这个词的读音：",empty:"请先输入答案。",vocabBlankLabel:"选择填入句子空格的正确词语：",grammarBlankLabel:"选择最适合填入句子的语法表达：",hint:"忽略标点和空格的小差异。",pageTitle:"テーマ別",chooseCategory:"请选择一个类别开始。",vocabCategory:"词汇",grammarCategory:"语法",kanjiCategory:"汉字",allChapters:"全部课次（第1–7课）"},
"zh-TW":{intro:"選擇類別，再選擇課文。",vocab:"新しい言葉 · 新詞",grammar:"使いましょう · 文法",kanji:"漢字を練習しましょう · 漢字",vocabNote:"每個詞都有一個填空句子：請選擇符合語境的詞語。",grammarNote:"題目依據現有例句出題。",kanjiNote:"請用平假名輸入讀音。A＝讀寫；B＝只讀。",chapter:"課",start:"開始",back:"返回",check:"確認",next:"下一題",finish:"完成",correct:"正確！",wrong:"不太正確。",answer:"正確答案",write:"用平假名輸入讀音",read:"選擇正確讀音。",meaning:"選擇正確詞義。",identify:"選擇與該讀音相符的詞語。",grammarPrompt:"這句話呈現哪個文法項目？",progress:"題目",done:"練習完成",score:"結果",retry:"重做",all:"第1～7課",A:"A · 讀寫",B:"B · 只讀",kanjiPrompt:"請用平假名輸入這個詞的讀音：",empty:"請先輸入答案。",vocabBlankLabel:"選擇填入句子空格的正確詞語：",grammarBlankLabel:"選擇最適合填入句子的文法表達：",hint:"忽略標點和空格的小差異。",pageTitle:"テーマ別",chooseCategory:"請選擇類別開始。",vocabCategory:"詞彙",grammarCategory:"文法",kanjiCategory:"漢字",allChapters:"全部課次（第1–7課）"},
ko:{intro:"범주를 선택한 다음 과를 선택하세요.",vocab:"新しい言葉 · 새 단어",grammar:"使いましょう · 문법",kanji:"漢字を練習しましょう · 한자",vocabNote:"단어마다 빈칸 문장이 하나씩 나옵니다. 문맥에 맞는 단어를 고르세요.",grammarNote:"문항은 제공된 예문을 바탕으로 구성됩니다.",kanjiNote:"히라가나로 읽기를 입력하세요. A=읽기와 쓰기, B=읽기만.",chapter:"과",start:"시작",back:"뒤로",check:"확인",next:"다음 문제",finish:"완료",correct:"정답!",wrong:"다시 확인하세요.",answer:"정답",write:"히라가나로 읽기를 입력하세요",read:"올바른 읽기를 고르세요.",meaning:"올바른 의미를 고르세요.",identify:"이 읽기에 해당하는 단어를 고르세요.",grammarPrompt:"이 문장에 해당하는 문법 항목은 무엇인가요?",progress:"문제",done:"연습 완료",score:"결과",retry:"다시 하기",all:"第1～7課",A:"A · 읽기와 쓰기",B:"B · 읽기만",kanjiPrompt:"이 단어의 읽기를 히라가나로 입력하세요:",empty:"답을 입력하세요.",vocabBlankLabel:"문장의 빈칸에 들어갈 알맞은 단어를 고르세요:",grammarBlankLabel:"문장의 빈칸에 들어갈 알맞은 문법 표현을 고르세요:",hint:"구두점과 공백의 작은 차이는 무시합니다.",pageTitle:"テーマ別",chooseCategory:"시작할 범주를 선택하세요.",vocabCategory:"어휘",grammarCategory:"문법",kanjiCategory:"한자",allChapters:"전체 과（1–7과）"},
es:{intro:"Elige una categoría y después una lección.",vocab:"新しい言葉 · Vocabulario",grammar:"使いましょう · Gramática",kanji:"漢字を練習しましょう · Kanji",vocabNote:"Una frase con hueco por palabra: elige la palabra adecuada según el contexto.",grammarNote:"Las preguntas se basan en los ejemplos disponibles.",kanjiNote:"Escribe la lectura en hiragana. A = leer y escribir; B = solo leer.",chapter:"Lección",start:"Empezar",back:"Volver",check:"Comprobar",next:"Siguiente pregunta",finish:"Terminar",correct:"¡Correcto!",wrong:"No es correcto.",answer:"Respuesta correcta",write:"Escribe la lectura en hiragana",read:"Elige la lectura correcta.",meaning:"Elige el significado correcto.",identify:"Elige la palabra correspondiente a esta lectura.",grammarPrompt:"¿Qué punto gramatical ilustra esta frase?",progress:"Pregunta",done:"Práctica terminada",score:"Resultado",retry:"Repetir",all:"第1～7課",A:"A · Leer y escribir",B:"B · Solo lectura",kanjiPrompt:"Escribe en hiragana la lectura de esta palabra:",empty:"Escribe una respuesta.",vocabBlankLabel:"Elige la palabra que completa la frase:",grammarBlankLabel:"Elige la expresión gramatical que completa la frase:",hint:"Se ignoran pequeñas diferencias de puntuación y espacios.",pageTitle:"テーマ別",chooseCategory:"Elige una categoría para empezar.",vocabCategory:"Vocabulario",grammarCategory:"Gramática",kanjiCategory:"Kanji",allChapters:"Todos los capítulos (1–7)"},
it:{intro:"Scegli una categoria e poi un capitolo.",vocab:"新しい言葉 · Vocabolario",grammar:"使いましょう · Grammatica",kanji:"漢字を練習しましょう · Kanji",vocabNote:"Una frase con spazio vuoto per ogni parola: scegli quella adatta al contesto.",grammarNote:"Le domande si basano sugli esempi disponibili.",kanjiNote:"Scrivi la lettura in hiragana. A = leggere e scrivere; B = solo leggere.",chapter:"Capitolo",start:"Inizia",back:"Indietro",check:"Verifica",next:"Domanda successiva",finish:"Termina",correct:"Corretto!",wrong:"Non proprio.",answer:"Risposta corretta",write:"Scrivi la lettura in hiragana",read:"Scegli la lettura corretta.",meaning:"Scegli il significato corretto.",identify:"Scegli la parola corrispondente a questa lettura.",grammarPrompt:"Quale punto grammaticale è illustrato da questa frase?",progress:"Domanda",done:"Esercizio completato",score:"Risultato",retry:"Riprova",all:"第1～7課",A:"A · Lettura e scrittura",B:"B · Solo lettura",kanjiPrompt:"Scrivi in hiragana la lettura di questa parola:",empty:"Inserisci una risposta.",vocabBlankLabel:"Scegli la parola che completa la frase:",grammarBlankLabel:"Scegli l’espressione grammaticale che completa la frase:",hint:"Le piccole differenze di punteggiatura e spaziatura non contano.",pageTitle:"テーマ別",chooseCategory:"Scegli una categoria per iniziare.",vocabCategory:"Vocabolario",grammarCategory:"Grammatica",kanjiCategory:"Kanji",allChapters:"Tutti i capitoli (1–7)"},
ne:{intro:"पहिले श्रेणी र त्यसपछि पाठ छान्नुहोस्।",vocab:"新しい言葉 · नयाँ शब्द",grammar:"使いましょう · व्याकरण",kanji:"漢字を練習しましょう · कान्जी",vocabNote:"प्रत्येक शब्दका लागि एउटा खाली ठाउँ भएको वाक्य छ: प्रसङ्गअनुसार मिल्ने शब्द छान्नुहोस्।",grammarNote:"प्रश्नहरू उपलब्ध उदाहरणका आधारमा तयार गरिएका छन्।",kanjiNote:"हिरागानामा पढाइ लेख्नुहोस्। A = पढ्ने र लेख्ने; B = पढ्ने मात्र।",chapter:"पाठ",start:"सुरु",back:"पछाडि",check:"जाँच",next:"अर्को प्रश्न",finish:"समाप्त",correct:"सही!",wrong:"मिलेको छैन।",answer:"सही उत्तर",write:"हिरागानामा पढाइ लेख्नुहोस्",read:"सही पढाइ छान्नुहोस्।",meaning:"सही अर्थ छान्नुहोस्।",identify:"यो पढाइसँग मिल्ने शब्द छान्नुहोस्।",grammarPrompt:"यो वाक्यले कुन व्याकरण बुँदा देखाउँछ?",progress:"प्रश्न",done:"अभ्यास पूरा",score:"नतिजा",retry:"फेरि गर्नुहोस्",all:"第1～7課",A:"A · पढ्ने र लेख्ने",B:"B · पढ्ने मात्र",kanjiPrompt:"यो शब्दको पढाइ हिरागानामा लेख्नुहोस्:",empty:"उत्तर लेख्नुहोस्।",vocabBlankLabel:"वाक्य पूरा गर्ने सही शब्द छान्नुहोस्:",grammarBlankLabel:"वाक्य पूरा गर्ने सही व्याकरणिक अभिव्यक्ति छान्नुहोस्:",hint:"विरामचिह्न र खाली ठाउँका साना फरकलाई बेवास्ता गरिन्छ।",pageTitle:"テーマ別",chooseCategory:"सुरु गर्न एउटा श्रेणी छान्नुहोस्।",vocabCategory:"शब्दावली",grammarCategory:"व्याकरण",kanjiCategory:"कान्जी",allChapters:"सबै पाठ (१–७)"},
my:{intro:"အမျိုးအစားကိုရွေးပြီး သင်ခန်းစာကိုရွေးပါ။",vocab:"新しい言葉 · ဝေါဟာရ",grammar:"使いましょう · သဒ္ဒါ",kanji:"漢字を練習しましょう · ခန်းဂျိ",vocabNote:"စကားလုံးတစ်လုံးစီအတွက် ကွက်လပ်ပါသော ဝါကျတစ်ကြောင်းရှိသည်။ အကြောင်းအရာနှင့် ကိုက်ညီသော စကားလုံးကို ရွေးပါ။",grammarNote:"မေးခွန်းများကို ရရှိနိုင်သော ဥပမာဝါကျများအပေါ် အခြေခံထားသည်။",kanjiNote:"ဟီရာဂနဖြင့် ဖတ်ပုံကို ရိုက်ပါ။ A = ဖတ်/ရေး၊ B = ဖတ်ရန်သာ။",chapter:"သင်ခန်းစာ",start:"စတင်",back:"နောက်သို့",check:"စစ်ဆေး",next:"နောက်မေးခွန်း",finish:"ပြီးဆုံး",correct:"မှန်ကန်သည်!",wrong:"မမှန်သေးပါ။",answer:"အဖြေမှန်",write:"ဟီရာဂနဖြင့် ဖတ်ပုံရေးပါ",read:"ဖတ်ပုံမှန်ကို ရွေးပါ။",meaning:"အဓိပ္ပာယ်မှန်ကို ရွေးပါ။",identify:"ဤဖတ်ပုံနှင့်ကိုက်ညီသော စကားလုံးကို ရွေးပါ။",grammarPrompt:"ဤဝါကျတွင် မည်သည့်သဒ္ဒါအချက်ကို ပြထားသနည်း?",progress:"မေးခွန်း",done:"လေ့ကျင့်မှု ပြီးဆုံး",score:"ရလဒ်",retry:"ပြန်လုပ်ရန်",all:"第1～7課",A:"A · ဖတ်/ရေး",B:"B · ဖတ်ရန်သာ",kanjiPrompt:"ဤစကားလုံး၏ ဖတ်ပုံကို ဟီရာဂနဖြင့် ရိုက်ပါ:",empty:"အဖြေထည့်ပါ။",vocabBlankLabel:"ဝါကျကို ပြည့်စုံစေမည့် စကားလုံးကို ရွေးပါ:",grammarBlankLabel:"ဝါကျကို ပြည့်စုံစေမည့် သဒ္ဒါအသုံးအနှုန်းကို ရွေးပါ:",hint:"ပုဒ်ဖြတ်ပုဒ်ရပ်နှင့် နေရာလွတ် အနည်းငယ်ကွာခြားမှုကို လက်ခံသည်။",pageTitle:"テーマ別",chooseCategory:"စတင်ရန် အမျိုးအစားတစ်ခုကို ရွေးပါ။",vocabCategory:"ဝေါဟာရ",grammarCategory:"သဒ္ဒါ",kanjiCategory:"ခန်းဂျိ",allChapters:"သင်ခန်းစာအားလုံး (၁–၅)"},
be:{intro:"Выберы катэгорыю, а затым урок.",vocab:"新しい言葉 · Слоўнік",grammar:"使いましょう · Граматыка",kanji:"漢字を練習しましょう · Кандзі",vocabNote:"Для кожнага слова ёсць сказ з пропускам: выберы слова, якое падыходзіць паводле кантэксту.",grammarNote:"Пытанні складзены на аснове наяўных прыкладаў.",kanjiNote:"Увядзі чытанне хіраганай. A = чытаць і пісаць; B = толькі чытаць.",chapter:"Урок",start:"Пачаць",back:"Назад",check:"Праверыць",next:"Наступнае пытанне",finish:"Завяршыць",correct:"Правільна!",wrong:"Не зусім.",answer:"Правільны адказ",write:"Увядзі чытанне хіраганай",read:"Выберы правільнае чытанне.",meaning:"Выберы правільнае значэнне.",identify:"Выберы слова для гэтага чытання.",grammarPrompt:"Якая граматычная тэма паказана ў гэтым сказе?",progress:"Пытанне",done:"Практыка завершана",score:"Вынік",retry:"Паўтарыць",all:"第1～7課",A:"A · Чытанне і пісьмо",B:"B · Толькі чытанне",kanjiPrompt:"Увядзі чытанне гэтага слова хіраганай:",empty:"Увядзі адказ.",vocabBlankLabel:"Выберы слова, якое дапоўніць сказ:",grammarBlankLabel:"Выберы граматычны выраз, які правільна дапоўніць сказ:",hint:"Невялікія адрозненні ў знаках прыпынку і прабелах не ўлічваюцца.",pageTitle:"テーマ別",chooseCategory:"Выберы катэгорыю, каб пачаць.",vocabCategory:"Лексіка",grammarCategory:"Граматыка",kanjiCategory:"Кандзі",allChapters:"Усе ўрокі (1–7)"}
};
let courseLevel="",category="",chapter=1,questions=[],pos=0,correct=0,checked=false,themeSessionId="",themeSessionCreatedAt="",themeBank=[],themeAnswers={};
const avatarTracker=window.KIMATSUAvatarReactions?.createTracker?.()||null;
const $=id=>document.getElementById(id);
const lang=()=>$( "language-select")?.value||$("settings-language-select")?.value||"fr";
const L=()=>LANG[lang()]||LANG.fr;
const shuffle=a=>a.map(x=>[Math.random(),x]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const selectedChapters=new Set();let questionCount=25;
const chaptersForLevel=()=>courseLevel==="chuukyu2"?[8,9,10,11,12,13]:[1,2,3,4,5,6,7];
const chapterRangeLabel=()=>courseLevel==="chuukyu2"?"第8～13課":"第1～7課";
const levelCopy=()=>({
fr:{chooseLevel:"Choisis un niveau pour commencer.",chooseCategory:"Choisis une catégorie pour ce niveau.",back:"Changer de niveau"},
en:{chooseLevel:"Choose a level to begin.",chooseCategory:"Choose a category for this level.",back:"Change level"},
vi:{chooseLevel:"Chọn cấp độ để bắt đầu.",chooseCategory:"Chọn danh mục cho cấp độ này.",back:"Đổi cấp độ"},
"zh-CN":{chooseLevel:"请选择学习级别。",chooseCategory:"请选择此级别的学习类别。",back:"更改级别"},
"zh-TW":{chooseLevel:"請選擇學習級別。",chooseCategory:"請選擇此級別的學習類別。",back:"更改級別"},
ko:{chooseLevel:"학습 레벨을 선택하세요.",chooseCategory:"이 레벨의 학습 분야를 선택하세요.",back:"레벨 변경"},
es:{chooseLevel:"Elige un nivel para empezar.",chooseCategory:"Elige una categoría para este nivel.",back:"Cambiar de nivel"},
it:{chooseLevel:"Scegli un livello per iniziare.",chooseCategory:"Scegli una categoria per questo livello.",back:"Cambia livello"},
ne:{chooseLevel:"सुरु गर्न स्तर छान्नुहोस्।",chooseCategory:"यो स्तरका लागि श्रेणी छान्नुहोस्।",back:"स्तर बदल्नुहोस्"},
my:{chooseLevel:"စတင်ရန် အဆင့်ကို ရွေးပါ။",chooseCategory:"ဤအဆင့်အတွက် အမျိုးအစားကို ရွေးပါ။",back:"အဆင့်ပြောင်းရန်"},
be:{chooseLevel:"Выберы ўзровень, каб пачаць.",chooseCategory:"Выберы катэгорыю для гэтага ўзроўню.",back:"Змяніць узровень"}
})[lang()]||{chooseLevel:"Choose a level to begin.",chooseCategory:"Choose a category for this level.",back:"Change level"};
const kanjiWritingInstruction=()=>({
fr:"Écris en kanji le mot correspondant à cette lecture :",
en:"Write the kanji corresponding to this reading:",
vi:"Viết kanji tương ứng với cách đọc này:",
"zh-CN":"请写出与此读音对应的汉字：",
"zh-TW":"請寫出與此讀音對應的漢字：",
ko:"이 읽기에 해당하는 한자를 쓰세요:",
es:"Escribe el kanji correspondiente a esta lectura:",
it:"Scrivi il kanji corrispondente a questa lettura:",
ne:"यस पढाइसँग मिल्ने कान्जी लेख्नुहोस्:",
my:"ဤဖတ်ပုံနှင့် ကိုက်ညီသော ကန်ဂျိကို ရေးပါ။",
be:"Напішы кандзі, якое адпавядае гэтаму чытанню:"
})[lang()]||"Write the kanji corresponding to this reading:";
function renderCategorySelection(){
 const copy=levelCopy();
 const categories=[["vocab",L().vocabCategory,L().vocabNote],["grammar",L().grammarCategory,L().grammarNote],["kanji",L().kanjiCategory,L().kanjiNote]];
 $("theme-category-grid").innerHTML='<button class="theme-category-card theme-level-back" type="button" data-theme-category-back><span>← '+esc(copy.back)+'</span></button>'+categories.map(([id,title,note])=>'<div class="theme-category-card-wrap" style="display:grid;grid-template-columns:minmax(0,1fr) 42px;gap:7px;align-items:stretch"><button class="theme-category-card theme-category-open" type="button" data-theme-cat="'+id+'"><span>'+esc(title)+'</span><span aria-hidden="true">→</span></button><button class="theme-category-info" type="button" data-theme-info="'+id+'" aria-label="'+esc(title)+' : afficher le contenu" aria-expanded="false" aria-controls="theme-info-'+id+'" style="display:grid;place-content:center;gap:4px;border:1px solid currentColor;background:transparent;border-radius:12px;min-width:42px;cursor:pointer"><span style="display:block;width:17px;height:2px;background:currentColor"></span><span style="display:block;width:17px;height:2px;background:currentColor"></span><span style="display:block;width:17px;height:2px;background:currentColor"></span></button><p id="theme-info-'+id+'" class="theme-category-info-panel hidden" style="grid-column:1/-1;margin:0;padding:12px 15px;border:1px solid var(--line);border-radius:10px;font-size:13px;line-height:1.6">'+esc(note)+'</p></div>').join("");
 $("theme-intro").textContent=L().chooseCategory;
 const eyebrow=document.querySelector(".subject-page-hero-copy .eyebrow");if(eyebrow)eyebrow.textContent="テーマ別 · "+(courseLevel==="chuukyu2"?"中級2 · 第8課〜第13課":"中級1 · 第1課〜第7課");
}
function open(){courseLevel=window.KIMATSU_ACTIVE_COURSE==="2"?"chuukyu2":"chuukyu1";if(courseLevel==="chuukyu2"&&!TB2){console.error("テーマ別 中級2 data bank is unavailable; refusing to fall back to 中級1.");return false;}category="";selectedChapters.clear();questionCount=25;$("theme-back").classList.remove("hidden");$("theme-heading").textContent=L().pageTitle;$("theme-back").textContent="戻る";renderCategorySelection();$("theme-category-grid").classList.remove("hidden");$("theme-chapter-panel").classList.add("hidden");$("theme-practice-panel").classList.add("hidden");screen("theme-betsu");}
function choose(id){category=id;selectedChapters.clear();$("theme-category-title").textContent=({vocab:L().vocabCategory,grammar:L().grammarCategory,kanji:L().kanjiCategory})[id];renderChapterSelection();$("theme-category-grid").classList.add("hidden");$("theme-chapter-panel").classList.remove("hidden");$("theme-practice-panel").classList.add("hidden");}
function returnToThemeCategories(){category="";selectedChapters.clear();$("theme-chapter-panel").classList.add("hidden");$("theme-practice-panel").classList.add("hidden");$("theme-category-grid").classList.remove("hidden");$("theme-intro").textContent=L().chooseCategory;}
function renderChapterSelection(){
 const chapters=chaptersForLevel(),grid=$("theme-chapter-grid"),e=E();
 grid.innerHTML='<button class="theme-chapter-card theme-all-chapters" type="button" data-theme-ch="all"><span>'+chapterRangeLabel()+'</span></button>'+chapters.map(ch=>'<button class="theme-chapter-card'+(selectedChapters.has(ch)?" selected":"")+'" type="button" data-theme-ch="'+ch+'" aria-pressed="'+selectedChapters.has(ch)+'"><span>第'+ch+'課</span></button>').join("");
 let controls=$("theme-session-controls");if(!controls){controls=document.createElement("div");controls.id="theme-session-controls";controls.className="n2-session-panel";$("theme-chapter-panel").appendChild(controls);}
 controls.innerHTML='<div class="n2-session-copy"><p class="n2-section-kicker">'+esc(e.format)+'</p><h2>'+esc(e.count)+'</h2><p>'+esc(e.length)+'</p></div><div class="n2-size-options">'+[25,50,75,100].map(n=>'<button type="button" data-theme-size="'+n+'" class="'+(questionCount===n?"selected":"")+'"><strong>'+n+'</strong></button>').join("")+'</div><div class="n2-selection-footer"><p>'+selectedChapters.size+' / '+chapters.length+' '+esc(e.selected)+'</p><button id="theme-selection-start" class="n2-start-btn" type="button" '+(selectedChapters.size?"":"disabled")+'>'+esc(e.start)+' · '+questionCount+' '+esc(L().progress.toLowerCase())+' →</button></div>';
}
function grammarExamplePrompt(){return ({fr:"Choisis une phrase qui illustre cette notion :",en:"Choose a sentence that illustrates this grammar point:",vi:"Chọn câu minh họa điểm ngữ pháp này:", "zh-CN":"选择一个体现该语法点的句子：","zh-TW":"選擇一個呈現此文法項目的句子：",ko:"이 문법 항목을 보여 주는 문장을 고르세요:",es:"Elige una frase que ilustre este punto gramatical:",it:"Scegli una frase che illustri questo punto grammaticale:",ne:"यो व्याकरण बुँदा देखाउने वाक्य छान्नुहोस्:",my:"ဤသဒ္ဒါအချက်ကို ဖော်ပြသော ဝါကျကို ရွေးပါ:",be:"Выберы сказ, які ілюструе гэтую граматычную тэму:"})[lang()]||"Choose a sentence that illustrates this grammar point:";}
function grammarSelectPrompt(){return ({fr:"Quelle phrase correspond à cette notion ?",en:"Which sentence matches this grammar point?",vi:"Câu nào phù hợp với điểm ngữ pháp này?","zh-CN":"哪句话符合这个语法点？","zh-TW":"哪個句子符合這個文法項目？",ko:"어느 문장이 이 문법 항목에 해당하나요?",es:"¿Qué frase corresponde a este punto gramatical?",it:"Quale frase corrisponde a questo punto grammaticale?",ne:"कुन वाक्य यो व्याकरण बुँदासँग मिल्छ?",my:"မည်သည့်ဝါကျသည် ဤသဒ္ဒါအချက်နှင့် ကိုက်ညီသနည်း?",be:"Які сказ адпавядае гэтай граматычнай тэме?"})[lang()]||"Which sentence matches this grammar point?";}
function grammarIdentifyPrompt(){return ({fr:"Identifie la notion grammaticale utilisée :",en:"Identify the grammar point used:",vi:"Xác định điểm ngữ pháp được sử dụng:","zh-CN":"指出这里使用的语法点：","zh-TW":"指出這裡使用的文法項目：",ko:"사용된 문법 항목을 고르세요:",es:"Identifica el punto gramatical utilizado:",it:"Individua il punto grammaticale utilizzato:",ne:"प्रयोग गरिएको व्याकरण बुँदा पहिचान गर्नुहोस्:",my:"အသုံးပြုထားသော သဒ္ဒါအချက်ကို ဖော်ထုတ်ပါ:",be:"Вызнач граматычную тэму, якая тут выкарыстоўваецца:"})[lang()]||"Identify the grammar point used:";}
function choiceSet(answer,distractors){const values=[...new Set([answer,...shuffle(distractors).filter(x=>x&&x!==answer)])].slice(0,4);return values.length===4?shuffle(values):[];}
const GAP_TARGETS={
"～ようになる／～なくなる":["ようになりました","読めなくなってきました","運動するようになりました"],
"～がる":["会いたがっています","ほしがっていた"],
"～ては／といけない":["引いては／引くといけない","さびしがっては／さびしがるといけない"],
"～ないで／ずにいる":["寝ないで／寝ずにいる","持てずにいます"],
"～と、～た":["食べると","言うと"],
"～ことにする／した":["起きることにします","いることにしました"],
"～ことにしている／していた":["食べないことにしています","勉強することにしていた"],
"～ながら（同時）":["歌いながら","歩きながら"],
"～ながら（逆接）":["行こうと思いながら","会っていながら"],
"～うちに":["温かいうちに","読んでいるうちに"],
"～うちは":["朝のうちは","若いうちは"],
"～(さ)せてあげる／やる":["使わせてあげました","習わせてやりたい"],
"～としか～ない":["やったとしか言えません","入ったとしか考えられない"],
"～ほど～はない／いない":["ケーキほどおいしい物はありません","チンさんほどよく勉強する学生はいないでしょう"],
"～ほど（程度）":["猫の手も借りたいほど","痛くなるほど"],
"～て／ないでほしい":["手伝ってほしい","帰らないでほしい"],
"～とは思えない":["住めるようになるとは思えません","してくれるとは思えません"],
"～たばかり":["来たばかり","習ったばかり"],
"～て／でたまらない":["痛くてたまらなかった","帰りたくてたまらなくなりました"],
"～(よ)うともしない":["あやまろうともせずに","読もうともしない"],
"～なんて":["会社員なんて","忘れるなんて"]
};
Object.assign(GAP_TARGETS, window.THEME_BETSU_CHAPTERS_6_7?.gapTargets || {});
const JAPANESE_MEANINGS={"それでも":"それにもかかわらず","いけない":"してはいけない、よくない","～だって":"～も、～でも","なぞなぞ":"答えを考える遊びの質問","そこで":"その時、そのため","おしゃべり":"話すこと、よく話す人","～ことにする":"自分で決めて～する","はっきりする":"明確である、はっきりしている","ときどき":"時々、たまに","にっこりする":"うれしそうに笑う","ほっとする":"安心する","～うち":"～している間に","あふれる":"中に入りきらず外に出る","バランス":"つり合い","なつかしい":"昔のことを思い出して親しみを感じる","ことわざ":"昔から言い伝えられている短い教訓の言葉","それほど～ない":"そんなに～ではない","のんびりする":"ゆっくり気楽に過ごす","つい":"うっかり、思わず","また":"もう一度","～にたとえる":"～と似ているものとして説明する","うまい":"おいしい、または上手だ","ずっと":"長い間、またははるかに","きっと":"間違いなく","ぜひ":"どうしても、強くすすめる","～たばかり":"ちょうど～したところ","ころ":"ある時期、時分","がまんする":"つらいことを耐える","ふしぎ":"理由がわからず不思議に感じる","～てたまらない":"とても～で我慢できない","なんて":"～とは、驚きや軽視を表す","あきれる":"驚いたり困ったりして言葉が出ない","じっとする":"動かずにいる"};
const USAGE_SENTENCES={
  "始める": "試験が近いので、今日から毎日漢字の勉強を（　）ことにした。",
  "心配する": "帰りが遅くなると、母はいつも私のことを（　）。",
  "それでも": "何度説明しても分からなかった。（　）、彼はあきらめずに質問した。",
  "親": "私が困ったとき、いつも相談に乗ってくれるのは（　）だ。",
  "口を出す": "本人が決めることだから、周りの人が何でも（　）べきではない。",
  "いけない": "人の悪口を言ってはいけない。そんなことをしては（　）。",
  "ある日": "いつもと同じ道を歩いていたら、（　）不思議な店を見つけた。",
  "～だって": "子ども（　）、自分の意見を持っている。",
  "なぞなぞ": "答えを当てるのが楽しくて、休み時間に友達と（　）を出し合った。",
  "手を止める": "料理をしていたが、電話が鳴ったのでいったん（　）ことにした。",
  "場面": "映画の中で、主人公が家族と再会する（　）が一番感動的だった。",
  "口々に": "試合に勝った選手たちは、インタビューで（　）喜びの声を上げた。",
  "そこで": "道に迷ってしまった。（　）、近くの人に駅への行き方を聞いた。",
  "相手": "会話では、自分だけ話すのではなく、（　）の話もよく聞くことが大切だ。",
  "文化": "国によって食事のマナーや習慣が違う。それぞれの（　）を尊重したい。",
  "学ぶ": "日本で生活しながら、言葉だけでなく日本の習慣も（　）ことができた。",
  "広げる": "新しい友達を作ると、自分の世界を（　）ことができる。",
  "楽しみ": "来月の旅行が今からとても（　）だ。",
  "交通機関": "この町は電車やバスなどの（　）が発達していて、車がなくても生活できる。",
  "便利": "駅の近くにスーパーができて、買い物がとても（　）になった。",
  "おしゃべり": "授業が始まっても、学生たちは友達と（　）を続けていた。",
  "通う": "妹は毎週土曜日、ピアノを習うために音楽教室へ（　）。",
  "利用する": "図書館のパソコンは、調べ物をしたい人なら誰でも（　）ことができる。",
  "この間": "（　）、駅で高校時代の友達に偶然会った。",
  "先": "この道をまっすぐ進むと、少し（　）に郵便局があります。",
  "動く": "この時計は電池を交換したら、また正しく（　）ようになった。",
  "耳に入る": "人のうわさは、思いがけないところから自然に（　）。",
  "～ことにする": "健康のために、これから毎朝歩く（　）。",
  "方向": "地図を見ても、目的地がどの（　）にあるのか分からなかった。",
  "はっきりする": "説明を聞けば、彼の考えが（　）。",
  "迷う": "初めて来た駅で出口が分からず、どこへ行けばいいか（　）。",
  "見当をつける": "地図がないので、太陽の位置から目的地がどちらにあるか（　）ことにした。",
  "横": "銀行の（　）にある建物が、新しい郵便局です。",
  "見つける": "長い間探していた鍵を、ついに（　）ことができた。",
  "宣伝する": "新しい商品のことを多くの人に知ってもらうため、テレビで（　）。",
  "ときどき": "毎日ではないが、仕事の帰りに（　）この店でコーヒーを飲む。",
  "にっこりする": "赤ちゃんは母親の顔を見ると、（　）。",
  "会釈する": "先生に会うと、私は相手に軽く（　）。",
  "気が進まない": "疲れていて、外出するのは（　）が、友達に誘われて出かけた。",
  "画面": "スマートフォンの（　）が割れてしまい、文字が読みにくい。",
  "～に目をやる": "先生の話を聞きながら、私は時計（　）と、もう授業の終わる時間だった。",
  "ほっとする": "試験に合格したと聞いて、ようやく（　）ことができた。",
  "済ます": "時間がないので、昼ご飯は簡単に（　）つもりだ。",
  "習い事": "学校の勉強以外にも、子どものころから続けているピアノなどの（　）がある。",
  "～うち": "若い（　）に、いろいろな国を旅行してみたい。",
  "準備する": "明日の発表に必要な資料を、今夜のうちに（　）。",
  "温める": "冷めてしまったスープは、電子レンジで（　）とおいしくなる。",
  "変わる": "季節が（　）と、山の景色も少しずつ違って見える。",
  "変化する": "この町の様子は、十年前と比べて大きく（　）と感じる。",
  "風景": "電車の窓から見える田んぼや山の（　）が美しかった。",
  "声を上げる": "驚いたとき、思わず（　）ことがある。",
  "囲む": "家族全員でテーブルを（　）、夕食を食べた。",
  "姿": "駅で手を振る友達の（　）が、電車の窓から見えなくなった。",
  "昔": "この町には、（　）から続いている古いお祭りがある。",
  "遊び疲れる": "子どもたちは公園で一日中走り回ると、すぐに（　）。",
  "あふれる": "大雨が続くと、この川は水が（　）危険がある。",
  "栄養": "健康を保つためには、食事から必要な（　）を取ることが大切だ。",
  "バランス": "肉だけでなく野菜も食べて、食事の（　）を考えましょう。",
  "商品": "この店では、地元で作られた新しい（　）を販売している。",
  "時間をかける": "この料理を作るときは、味がしみるように（　）。",
  "なつかしい": "子どものころの写真を見ると、学生時代が（　）。",
  "ことわざ": "「急がば回れ」は、急いでいるときほど慎重に行動しようという意味の（　）だ。",
  "目が回る": "仕事が多すぎて、（　）ほど忙しい。",
  "手を借りる": "一人では荷物を運べなかったので、友達に（　）ことにした。",
  "それほど～ない": "この店の料理は高いと思っていたが、（　）高くなかった。",
  "役に立つ": "この辞書は例文が多いので、日本語の勉強にとても（　）。",
  "のんびりする": "休日は予定を入れず、家で音楽を聞きながら（　）ことにした。",
  "昼寝": "昼食のあと、少しだけ（　）をしたら頭がすっきりした。",
  "つい": "ダイエット中なのに、ケーキがおいしそうで（　）食べてしまった。",
  "口に出す": "心の中で思っているだけでは伝わらないので、感謝の気持ちを（　）ことにした。",
  "また": "一度読んだ本が面白かったので、最初から（　）読むことにした。",
  "額": "暑くて、（　）に汗がたくさん出てきた。",
  "～にたとえる": "先生は人生を長い旅（　）。",
  "小判": "昔の日本では、金で作られた（　）がお金として使われていた。",
  "手にする": "長い間努力して、ついに念願の賞を（　）ことができた。",
  "価値": "この絵はとても古く、歴史的な（　）が高い。",
  "手に入れる": "何軒も店を探して、ようやく限定品を（　）ことができた。",
  "うまい": "このレストランの料理は本当に（　）。また食べに来たい。",
  "ずっと": "東京は便利だが、私の町より（　）人が多い。",
  "使い続ける": "このかばんは丈夫なので、修理しながら長く（　）つもりだ。",
  "きっと": "毎日練習しているのだから、彼は（　）試合に勝つだろう。",
  "ぜひ": "日本に来たら、（　）この温泉に行ってみてください。",
  "難しさ": "実際に問題を解いてみて、説明を読むだけでは分からない（　）を知った。",
  "中でも": "この店には多くの料理があるが、（　）カレーが一番人気だ。",
  "社会": "学校を卒業したら、仕事を通して（　）の一員として生活していく。",
  "様子": "教室の外から見ると、学生たちが楽しそうに話している（　）が分かった。",
  "場所": "待ち合わせをするときは、駅のどの出口か、正確な（　）を決めておこう。",
  "～たばかり": "日本に来（　）なので、まだ電車の乗り方に慣れていない。",
  "ころ": "子どもの（　）、よくこの公園で遊んでいた。",
  "満員": "朝の電車は人が多く、乗るのも難しいほど（　）だった。",
  "がまんする": "痛みがあったが、試合を続けるために少し（　）ことにした。",
  "ふしぎ": "誰も触っていないのにドアが開いたので、とても（　）に思った。",
  "～てたまらない": "久しぶりに家族に会いたく（　）。",
  "眠る": "昨夜は疲れていたので、ベッドに入るとすぐに（　）ことができた。",
  "会社員": "父は銀行で（　）として働いている。",
  "この前": "（　）、駅前に新しい本屋ができたので行ってみた。",
  "席を取る": "映画が始まる前に、友達の分も含めて三人分の（　）ことにした。",
  "取り出す": "会計の前に、かばんから財布を（　）。",
  "大声": "図書館では、周りの人の迷惑になるので（　）で話してはいけない。",
  "途中": "家へ帰る（　）で雨が降り始めたので、コンビニで傘を買った。",
  "お年寄り": "電車で席が空いていたら、（　）に譲るようにしている。",
  "夢中": "弟はゲームに（　）で、何度呼んでも返事をしなかった。",
  "礼儀正しい": "彼は誰に会っても丁寧にあいさつをする、とても（　）人だ。",
  "なんて": "こんな簡単な約束を忘れる（　）、信じられない。",
  "あきれる": "何度注意しても同じ失敗をするので、私は彼に（　）ことがある。",
  "手を貸す": "重い荷物を運んでいる人がいたので、少し（　）ことにした。",
  "じっとする": "病院では、名前を呼ばれるまで（　）ことにした。",
  "列": "店の前には、開店を待つ人たちの長い（　）ができていた。",
  "信じる": "彼は約束を守る人だから、私は彼の言葉を（　）。"
};
Object.assign(USAGE_SENTENCES, window.THEME_BETSU_CHAPTERS_6_7?.usageSentences || {});
let themeCanonicalAdapter=null,themeCanonicalInitialization=null;
async function ensureThemeCanonicalAdapter(){if(themeCanonicalAdapter)return true;if(themeCanonicalInitialization)return themeCanonicalInitialization;const bootstrap=window.KOTOBA_CANONICAL_BROWSER_BOOTSTRAP,api=window.KOTOBA_THEME_BETSU_ADAPTER_API;if(!bootstrap||typeof bootstrap.initializeCanonicalBanks!=="function"||!api||typeof api.createThemeBetsuAdapter!=="function")return false;themeCanonicalInitialization=(async()=>{try{const result=await bootstrap.initializeCanonicalBanks();themeCanonicalAdapter=api.createThemeBetsuAdapter(result.index,result.banks[5]);return true}catch(error){console.warn("[KOTOBA-01] Canonical テーマ別 adapter unavailable; keeping legacy questions",error);return false}finally{themeCanonicalInitialization=null}})();return themeCanonicalInitialization}
function themeQuestionHash(q,category,discriminator=""){
 const raw=[category,q.chapter,q.prompt,q.answer,q.term,q.grammarName].join("|")+(discriminator?"|"+discriminator:"");let hash=0;for(let i=0;i<raw.length;i++)hash=((hash<<5)-hash+raw.charCodeAt(i))|0;return "theme-"+category+"-"+q.chapter+"-"+Math.abs(hash).toString(36);
}
function buildThemeQuestionPool(sourceQuestions,category){
 const legacyIds=sourceQuestions.map(q=>typeof courseLevel!=="undefined"&&courseLevel==="chuukyu2"&&q.id?String(q.id):themeQuestionHash(q,category));
 const counts=new Map();legacyIds.forEach(id=>counts.set(id,(counts.get(id)||0)+1));
 const seen=new Set();
 return sourceQuestions.map((q,index)=>{
  const legacyId=legacyIds[index];let id=legacyId;
  if(counts.get(legacyId)>1&&category==="kanji"&&q.group==="A")id=themeQuestionHash(q,category,"group:A");
  if(seen.has(id))id=themeQuestionHash(q,category,"group:"+String(q.group||""));
  if(seen.has(id))throw new Error("Duplicate テーマ別 question identity: "+legacyId);
  seen.add(id);
  return {...q,id,_sourceSubject:"theme-betsu-"+category,ch:q.chapter||0};
 });
}
function chapterNumber(value){const match=String(value||"").match(/\d+/);return match?Number(match[0]):0;}
function makeChuukyu2Questions(){
 if(!TB2)return [];
 if(category==="vocab"){
  return shuffle((TB2.vocabulary_questions||[]).filter(row=>selectedChapters.has(chapterNumber(row.chapter))).map(row=>{
   const keys=Object.keys(row.options||{}).sort(),choices=keys.map(key=>row.options[key]),answer=row.options?.[row.correct_answer];
   return {id:row.id,type:"choice",prompt:row.question,label:L().vocabBlankLabel,answer,choices,term:row.vocabulary_item,meaning:row.explanation_fr||"",chapter:chapterNumber(row.chapter),_canonicalSourceId:row.id};
  }).filter(q=>q.prompt&&q.answer&&q.choices.length===4));
 }
 if(category==="grammar"){
  return shuffle((TB2.questions||[]).filter(row=>selectedChapters.has(chapterNumber(row.chapter))).map(row=>{
   const keys=Object.keys(row.options||{}).sort(),choices=keys.map(key=>row.options[key]),answer=row.options?.[row.correct_answer];
   return {id:row.id,type:"choice",prompt:row.question,label:L().grammarBlankLabel,answer,choices,grammarName:row.grammar_point,meaning:row.explanation_fr||"",chapter:chapterNumber(row.chapter),_canonicalSourceId:row.id};
  }).filter(q=>q.prompt&&q.answer&&q.choices.length===4));
 }
 const all=(TB2.kanji_questions||[]).flatMap(group=>(group.questions||[]).map(q=>({...q,chapter:group.chapter})));
 return shuffle(all.filter(q=>selectedChapters.has(chapterNumber(q.chapter))).map(q=>{
  const writing=q.type==="kanji_writing",answer=q.expected_answer||"",reading=q.target||"",sentence=q.sentence||"";
  const prompt=writing?(sentence.includes(answer)?sentence.replace(answer,"（"+reading+"）"):"「"+reading+"」を漢字で書きなさい。"):(q.sentence_masked||sentence||q.target||"");
  return {id:q.id,type:"text",prompt,answer,label:"",group:q.source_category==="B_reading_only"?"B":"A",answerForm:writing?"writing":"reading",chapter:chapterNumber(q.chapter),_canonicalSourceId:q.id};
 }).filter(q=>q.prompt&&q.answer));
}
function makeQuestions(){
 if(courseLevel==="chuukyu2")return makeChuukyu2Questions();
 if(category==="vocab"){const words=D.vocabulary.filter(x=>selectedChapters.has(x[0]));return shuffle(words.map(w=>{const answer=w[1]==="それほど～ない"?"それほど":w[1].replace(/^～/,"");const choices=choiceSet(answer,words.filter(x=>x!==w).map(x=>x[1]==="それほど～ない"?"それほど":x[1].replace(/^～/,"")));return {type:"choice",prompt:USAGE_SENTENCES[w[1]],label:L().vocabBlankLabel,answer,choices,term:w[1],meaning:w[3]||"",chapter:w[0],_canonicalSourceId:"vocabulary-"+w[0]+"-"+(D.vocabulary.indexOf(w)+1)};}).filter(q=>q.choices.length===4));}
 if(category==="grammar"){
 const gs=D.grammar.filter(x=>selectedChapters.has(x[0])),out=[];
 gs.forEach(g=>{
 const grammarIndex=D.grammar.indexOf(g)+1;
 const targets=GAP_TARGETS[g[1]]||[];
 const examples=g[4].map((sentence,i)=>({sentence,target:targets[i]||""})).filter(x=>x.target&&x.sentence.includes(x.target));
 if(!examples.length)return;
 for(const source of examples){
 const target=source.target;
 const choices=choiceSet(target,gs.filter(x=>x!==g).flatMap(x=>GAP_TARGETS[x[1]]||[]));if(choices.length!==4)return;out.push({type:"choice",prompt:source.sentence.replace(target,"（　）"),label:L().grammarBlankLabel,answer:target,choices,grammarName:g[1],meaning:g[2],form:g[3],example:source.sentence,chapter:g[0],_canonicalSourceId:"grammar-"+g[0]+"-"+grammarIndex+"-example-"+(g[4].indexOf(source.sentence)+1)});
 }
 });
 return shuffle(out);
 }
 return shuffle(D.kanji.filter(x=>selectedChapters.has(x[0])).map(k=>({type:"text",prompt:k[1],answer:k[2],label:"",group:k[3],chapter:k[0],_canonicalSourceId:"kanji-"+(D.kanji.indexOf(k)+1)})));
}
window.getThemeBetsuQuestionCount=()=>{
 const previousLevel=courseLevel,previousCategory=category,previousChapters=[...selectedChapters];let total=0;
 try{
  for(const level of (TB2?["chuukyu1","chuukyu2"]:["chuukyu1"])){
   courseLevel=level;
   for(const value of ["vocab","grammar","kanji"]){category=value;selectedChapters.clear();chaptersForLevel().forEach(number=>selectedChapters.add(number));total+=makeQuestions().length;}
  }
  return total;
 }finally{courseLevel=previousLevel;category=previousCategory;selectedChapters.clear();previousChapters.forEach(number=>selectedChapters.add(number));}
};
async function begin(){
if(courseLevel!=="chuukyu2"&&!themeCanonicalAdapter)await ensureThemeCanonicalAdapter();
const sourcePool=makeQuestions();
let projectedPool=sourcePool;
if(courseLevel!=="chuukyu2"&&themeCanonicalAdapter){try{projectedPool=sourcePool.map(q=>themeCanonicalAdapter.toDisplayQuestion(q,category)||q);}catch(error){console.warn("[KOTOBA-01] Canonical テーマ別 projection mismatch; keeping the complete legacy question pool",error);projectedPool=sourcePool;}}
const pool=buildThemeQuestionPool(projectedPool,category);
questions=window.studyQuestionSelection?window.studyQuestionSelection.selectQuestions(pool,"theme-betsu-"+category,questionCount):shuffle(pool).slice(0,questionCount);
pos=0;correct=0;checked=false;themeAnswers={};chapter=[...selectedChapters][0]||0;avatarTracker?.setContext?.({subject:"テーマ別"});avatarTracker?.reset();themeBank=questions.map(q=>({id:q.id,type:q.type,group:q.group||"",_canonicalQuestionId:q._canonicalQuestionId||q.canonicalId||null,term:category==="vocab"?(q.term||q.answer):"",grammar:category==="grammar"?(q.grammarName||""):"",grammarName:q.grammarName||"",kanji:category==="kanji"?q.prompt:"",prompt:q.prompt,choices:q.type==="choice"?q.choices.slice():[q.answer,"","",""],answer:q.type==="choice"?q.choices.indexOf(q.answer):0,ch:q.chapter||0,kind:category==="kanji"?"kanji":"blank",meaning:q.meaning||"",form:q.form||"",example:q.example||"",courseLevel,promptTranslations:q.promptTranslations||null,sentenceTranslations:q.sentenceTranslations||null,_canonicalSourceId:q._canonicalSourceId||"",_sourceSubject:"theme-betsu-"+category}));
themeSessionId="theme-"+courseLevel+"-"+Date.now()+"-"+Math.random().toString(36).slice(2,8);themeSessionCreatedAt=new Date().toISOString();persistThemeSession(false);
$("theme-practice-panel").classList.remove("hidden");$("theme-chapter-panel").classList.add("hidden");$("theme-back").classList.add("hidden");render();
}
const THEME_REPORT_LABELS={"vi":["Báo lỗi câu hỏi","Hãy mô tả vấn đề bạn gặp phải trong câu hỏi này:","Đã gửi báo cáo. Cảm ơn bạn!","Không thể gửi báo cáo. Vui lòng thử lại sau."],"zh-CN":["报告题目问题","请描述这道题存在的问题：","问题已提交，感谢反馈！","提交失败，请稍后重试。"],"zh-TW":["回報題目問題","請描述這道題目的問題：","問題已送出，感謝回報！","無法送出，請稍後再試。"],"ko":["문항 오류 신고","이 문항의 문제를 설명해 주세요:","신고가 접수되었습니다. 감사합니다!","신고를 전송하지 못했습니다. 나중에 다시 시도해 주세요."],"es":["Informar de un problema","Describe el problema de esta pregunta:","Informe enviado. ¡Gracias!","No se pudo enviar. Inténtalo más tarde."],"it":["Segnala un problema","Descrivi il problema di questa domanda:","Segnalazione inviata. Grazie!","Invio non riuscito. Riprova più tardi."],"ne":["प्रश्नको समस्या रिपोर्ट गर्नुहोस्","यस प्रश्नमा भएको समस्या वर्णन गर्नुहोस्:","रिपोर्ट पठाइयो। धन्यवाद!","रिपोर्ट पठाउन सकिएन। पछि फेरि प्रयास गर्नुहोस्।"],"my":["မေးခွန်းပြဿနာကို တိုင်ကြားရန်","ဤမေးခွန်းတွင် တွေ့ရသော ပြဿနာကို ဖော်ပြပါ။","တိုင်ကြားချက် ပေးပို့ပြီးပါပြီ။ ကျေးဇူးတင်ပါသည်။","မပို့နိုင်ပါ။ နောက်မှ ထပ်ကြိုးစားပါ။"],"fr":["Signaler un problème","Décris le problème rencontré dans cette question :","Signalement envoyé. Merci !","Impossible d’envoyer le signalement. Réessaie plus tard."],"en":["Report a problem","Describe the problem with this question:","Report sent. Thank you!","Could not send the report. Please try again later."],"be":["Паведаміць пра праблему","Апішы праблему ў гэтым пытанні:","Паведамленне адпраўлена. Дзякуй!","Не ўдалося адправіць. Паспрабуй пазней."]};
function reportThemeQuestion(){
 const q=questions[pos];if(!q)return;
 const copy=THEME_REPORT_LABELS[lang()]||THEME_REPORT_LABELS.en;
 const details=window.prompt(copy[1]);if(details===null)return;
 if(!details.trim()){window.alert(copy[1]);return;}
 const button=$("theme-report-question-btn");if(button)button.disabled=true;
 const bankQuestion=themeBank[pos],selected=themeAnswers[pos];
 const selectedAnswer=selected===undefined?"":(selected===-1?"(non répondu)":(bankQuestion.choices?.[selected]||""));
 const translation=typeof q.translations==="object"?(q.translations[lang()]||""):(q.translation||"");
 const payload={subject_id:"theme-betsu-"+category,question_key:bankQuestion.id||("theme:"+category+":"+chapter+":"+pos),question_prompt:q.prompt||"",question_choices:q.choices||[q.answer],correct_answer:q.answer||"",selected_answer:selectedAnswer,translation,language:lang(),question_number:pos+1,session_id:themeSessionId||"",issue_details:details.trim(),browser_info:navigator.userAgent||""};
 Promise.resolve(window.collectiveSync?.reportQuestion?.(payload)).then(ok=>window.alert(ok?copy[2]:copy[3])).catch(()=>window.alert(copy[3])).finally(()=>{if(button)button.disabled=false;});
}
function render(){const q=questions[pos];if(!q){finish();return;}window.dispatchEvent(new CustomEvent("kimatsu:avatar-question-started"));checked=false;
if(window.questionLists){
 const choices=Array.isArray(q.choices)?q.choices:[];
 window.questionLists.setCurrent("theme-betsu",{
  key:"theme-betsu-"+category+":"+(q.id||q.prompt||pos),
  subject:"theme-betsu-"+category,
  prompt:q.prompt||"",
  choices,
  correctAnswer:q.answer||"",
  translation:typeof q.translations==="object"?(q.translations[lang()]||""):(q.translation||""),
  explanation:q.meaning||q.rule||""
 });
 window.questionLists.updateActionButtons(lang());
}
const reportButton=$("theme-report-question-btn");if(reportButton){const reportCopy=THEME_REPORT_LABELS[lang()]||THEME_REPORT_LABELS.en;reportButton.title=reportCopy[0];reportButton.setAttribute("aria-label",reportCopy[0]);reportButton.disabled=false;}$("theme-question-count").textContent=L().progress+" "+(pos+1)+" / "+questions.length;$("theme-question-type").textContent=category==="kanji"?(q.group==="A"?L().A:L().B):category==="vocab"?L().vocabCategory:L().grammarCategory;$("theme-progress-fill").style.width=(pos/questions.length*100)+"%";const prompt=$("theme-question-prompt");if(prompt){const protectedTerms=[...(q.choices||[]),q.answer,q.term,q.word,q.grammar,q.grammarName,q.label].filter(Boolean);const dictionaryDisabled=category==="kanji"||category==="vocab";prompt.innerHTML=!dictionaryDisabled&&window.contextualDictionary?window.contextualDictionary.render(q.prompt,{excludeTerms:protectedTerms}):esc(q.prompt);}$("theme-question-extra").textContent=q.label;$("theme-feedback").className="feedback hidden";$("theme-feedback").textContent="";$("theme-next").classList.add("hidden");$("theme-check").classList.add("hidden");$("theme-check").textContent=L().check;
if(q.type==="text"){const answerInstruction=q.answerForm==="writing"?kanjiWritingInstruction():L().kanjiPrompt,answerPlaceholder=q.answerForm==="writing"?"漢字":"ひらがな";$("theme-answer-area").innerHTML='<label class="theme-answer-label" for="theme-text-answer">'+esc(answerInstruction)+'</label><div class="theme-reading-entry"><input id="theme-text-answer" class="theme-text-answer" type="text" lang="ja" autocomplete="off" autocapitalize="off" placeholder="'+answerPlaceholder+'" /><button id="theme-inline-check" class="primary-btn theme-inline-check" type="button">'+esc(L().check)+'</button></div>';$("theme-inline-check").onclick=check;$("theme-text-answer").onkeydown=e=>{if(e.key==="Enter")check();};}else{$("theme-answer-area").innerHTML='<div class="theme-options">'+q.choices.map((c,i)=>'<button type="button" class="theme-option" data-theme-option="'+i+'">'+esc(c)+'</button>').join("")+'</div>';}}
function normalize(s){return String(s||"").normalize("NFKC").replace(/[\s、。・,\.]/g,"").toLowerCase();}
function check(){if(checked)return;const q=questions[pos];let value="";if(q.type==="text"){value=$("theme-text-answer").value.trim();if(!value){$("theme-feedback").textContent=L().empty;$("theme-feedback").className="feedback";return;}}else{const active=document.querySelector(".theme-option.selected");if(!active)return;value=q.choices[Number(active.dataset.themeOption)];}
const ok=normalize(value)===normalize(q.answer);if(ok)correct++;checked=true;avatarTracker?.answer(ok,ok?"correct":"incorrect");if(window.themeBetsuBridge?.recordAttempt)window.themeBetsuBridge.recordAttempt(q,"theme-betsu-"+category,ok);if(window.themeBetsuBridge?.awardAnswerXP)window.themeBetsuBridge.awardAnswerXP();
const bankQuestion=themeBank[pos];if(q.type==="text"){bankQuestion.choices=[q.answer,value,"",""];bankQuestion.answer=0;themeAnswers[pos]=ok?0:1;}else{bankQuestion.choices=q.choices.slice();bankQuestion.answer=q.choices.indexOf(q.answer);themeAnswers[pos]=q.choices.indexOf(value);}
const inlineCheck=$("theme-inline-check");if(inlineCheck){inlineCheck.disabled=true;inlineCheck.classList.add("hidden");}$("theme-feedback").className="feedback "+(ok?"correct":"incorrect");const localizedEntry=D.localizedMeanings?.[q._canonicalSourceId];const localized=courseLevel==="chuukyu2"?(lang()==="fr"?(q.meaning||""):""):(localizedEntry?.translations?.[lang()]||(category==="grammar"?sentenceTranslationForFeedback(q,lang()):category==="vocab"?(typeof window.localizedVocabularyDefinition==="function"?window.localizedVocabularyDefinition({_sourceSubject:"theme-betsu-vocab",term:q.term,meaning:q.meaning}):(lang()==="fr"?q.meaning:"")):(typeof q.translations==="object"?(q.translations[lang()]||""):q.translation)));
const localizedClass=category==="vocab"?"theme-vocabulary-definition":"theme-sentence-translation";
$("theme-feedback").innerHTML="<strong>"+esc((ok?L().correct:L().wrong)+" "+L().answer+" : "+q.answer)+"</strong>"+(localized?"<p class=\""+localizedClass+"\">"+esc(localized)+"</p>":"");
const reviewParts=["テーマ別",courseLevel==="chuukyu2"?"中級2":"中級1"];
if(Number(q.chapter)>0)reviewParts.push(L().chapter+" "+q.chapter);
if(category==="grammar"&&q.grammarName)reviewParts.push(q.grammarName);
if(category==="kanji"&&q.group)reviewParts.push(q.group);
$("theme-feedback").innerHTML+='<section class="feedback-review-location"><b>'+esc(REVIEW_LOCATION_LABEL[lang()]||REVIEW_LOCATION_LABEL.en)+'</b><p>'+esc(reviewParts.join(" · "))+'</p></section>';
if(q.type==="choice")document.querySelectorAll(".theme-option").forEach(b=>{b.disabled=true;if(b.textContent===q.answer)b.classList.add("is-correct");if(b.classList.contains("selected")&&!ok)b.classList.add("is-incorrect");});else{$("theme-text-answer").disabled=true;$("theme-text-answer").classList.toggle("is-incorrect",!ok);$("theme-text-answer").classList.toggle("is-correct",ok);}
persistThemeSession(false);$("theme-check").classList.add("hidden");$("theme-next").classList.remove("hidden");$("theme-next").textContent=pos===questions.length-1?L().finish:L().next;}
function persistThemeSession(completed){
if(!themeSessionId||!window.themeBetsuBridge)return;
window.themeBetsuBridge.save({sessionId:themeSessionId,createdAt:themeSessionCreatedAt,updatedAt:new Date().toISOString(),courseLevel,chapters:[...selectedChapters],category,chapter,questions:themeBank,answers:{...themeAnswers},completed:!!completed,score:correct,answered:Object.keys(themeAnswers).length});
}
function finish(){avatarTracker?.complete();persistThemeSession(true);if(questions.length>0&&correct===questions.length)window.showPerfectPetals?.();$("theme-question-count").textContent=L().done;$("theme-question-type").textContent=L().score;$("theme-progress-fill").style.width="100%";$("theme-question-prompt").textContent=correct+" / "+questions.length;$("theme-question-extra").textContent="";$("theme-answer-area").innerHTML='<button id="theme-retry" class="primary-btn">'+esc(L().retry)+'</button><button id="theme-return-chapters" class="secondary-btn">'+esc(L().back)+'</button>';$("theme-feedback").className="feedback hidden";$("theme-check").classList.add("hidden");$("theme-next").classList.add("hidden");$("theme-retry").onclick=begin;$("theme-return-chapters").onclick=()=>{window.dispatchEvent(new CustomEvent("kimatsu:avatar-session-exited"));$("theme-practice-panel").classList.add("hidden");$("theme-chapter-panel").classList.remove("hidden");$("theme-back").classList.remove("hidden");};}
document.addEventListener("click",e=>{if(e.target.closest("#theme-report-question-btn")){reportThemeQuestion();return;}if(e.target.closest("[data-theme-category-back]")){screen("tests");return;}if(e.target.closest("#theme-category-page-back")){returnToThemeCategories();return;}const info=e.target.closest("[data-theme-info]");if(info){const panel=$("theme-info-"+info.dataset.themeInfo),expanded=info.getAttribute("aria-expanded")==="true";info.setAttribute("aria-expanded",String(!expanded));panel.classList.toggle("hidden",expanded);return;}const cat=e.target.closest("[data-theme-cat]");if(cat){choose(cat.dataset.themeCat);return;}const ch=e.target.closest("[data-theme-ch]");if(ch){if(ch.dataset.themeCh==="all"){chaptersForLevel().forEach(n=>selectedChapters.add(n));}else{const n=Number(ch.dataset.themeCh);selectedChapters.has(n)?selectedChapters.delete(n):selectedChapters.add(n);}renderChapterSelection();return;}const sz=e.target.closest("[data-theme-size]");if(sz){questionCount=Number(sz.dataset.themeSize);renderChapterSelection();return;}if(e.target.closest("#theme-selection-start")){if(selectedChapters.size)begin();return;}const op=e.target.closest("[data-theme-option]");if(op&&!checked){document.querySelectorAll(".theme-option").forEach(b=>b.classList.remove("selected"));op.classList.add("selected");check();}});
$("language-select")?.addEventListener("change",()=>{if(!$("theme-chapter-panel").classList.contains("hidden"))renderChapterSelection();});
 $("dashboard-theme-betsu")?.addEventListener("click",open);$("theme-back")?.addEventListener("click",()=>{if(!$("theme-practice-panel").classList.contains("hidden")){return;}else screen("tests");});$("theme-check")?.addEventListener("click",check);$("theme-next")?.addEventListener("click",()=>{pos++;render();});

function resumeSavedThemeSession(session){
 if(!session||!Array.isArray(session.themeQuestionBank)||!["vocab","grammar","kanji"].includes(session.themeCategory))return false;
 const requestedCourseLevel=session.themeCourseLevel==="chuukyu2"||String(session.courseId)==="2"?"chuukyu2":"chuukyu1";
 if(requestedCourseLevel==="chuukyu2"&&!TB2)return false;
 courseLevel=requestedCourseLevel;
 category=session.themeCategory;
 chapter=Number(session.themeChapter)||0;
 selectedChapters.clear();
 const savedChapters=Array.isArray(session.themeChapters)?session.themeChapters:[chapter];
 savedChapters.forEach(value=>{const n=Number(value);if(Number.isInteger(n)&&n>0)selectedChapters.add(n);});
 themeSessionId=String(session.sessionId||"");
 themeSessionCreatedAt=session.createdAt||new Date().toISOString();
 themeBank=session.themeQuestionBank.map(question=>({...question,choices:Array.isArray(question.choices)?question.choices.slice():[]}));
 themeAnswers={...(session.answers||{})};
 correct=Number(session.score)||0;
 questions=themeBank.map(question=>{
  const choices=Array.isArray(question.choices)?question.choices.slice():[];
  const answerIndex=Number(question.answer);
  const answer=Number.isInteger(answerIndex)?(choices[answerIndex]??choices[0]??""):String(question.answer||"");
  return {...question,type:question.type==="text"||category==="kanji"?"text":"choice",choices:question.type==="text"||category==="kanji"?[]:choices,answer,chapter:Number(question.ch||question.chapter)||chapter};
 });
 if(!questions.length)return false;
 questionCount=questions.length;
 const answeredCount=Object.keys(themeAnswers).length;
 const storedIndex=Number.isInteger(Number(session.index))?Number(session.index):0;
 pos=Math.max(0,Math.min(questions.length-1,Math.max(storedIndex,answeredCount)));
 checked=false;
 window.KIMATSU_ACTIVE_COURSE=courseLevel==="chuukyu2"?"2":"1";
 localStorage.setItem("kimatsu-active-course",window.KIMATSU_ACTIVE_COURSE);
 $("theme-heading").textContent=L().pageTitle;
 renderCategorySelection();
 renderChapterSelection();
 $("theme-category-grid").classList.add("hidden");
 $("theme-category-title").textContent=({vocab:L().vocabCategory,grammar:L().grammarCategory,kanji:L().kanjiCategory})[category];
 avatarTracker?.setContext?.({subject:"テーマ別"});
 avatarTracker?.reset();
 screen("theme-betsu");
 $("theme-practice-panel").classList.remove("hidden");
 $("theme-chapter-panel").classList.add("hidden");
 $("theme-back").classList.add("hidden");
 render();
 return true;
}
window.ThemeBetsu={resume:resumeSavedThemeSession};
})();
