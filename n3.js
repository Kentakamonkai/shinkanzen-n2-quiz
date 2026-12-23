"use strict";
(() => {
  const data=window.N3_QUIZ_DATA;
  if(!data||!Array.isArray(data.questions))return;
  const manualPromptTranslations=window.N3_MANUAL_PROMPT_TRANSLATIONS_FR||{};
  data.questions.forEach(q=>{
    if(q.source!=="manual")return;
    const translation=manualPromptTranslations[q.id];
    if(translation)q.promptTranslations={...(q.promptTranslations||{}),fr:translation};
  });
  const promptI18n=window.N3_PROMPT_TRANSLATIONS_I18N;
  if(promptI18n?.block1){
    const locales=["fr","en","vi","zh-CN","zh-TW","ko","es","it","ne","my","be"];
    data.questions.forEach(q=>{
      if(q.source!=="new"||q.block!=="1")return;
      const match=q.id.match(/^n3-1-new-(\d+)$/);
      if(!match)return;
      const sequence=Number(match[1])-1,templateIndex=Math.floor(sequence/3),variant=sequence%3;
      const base=promptI18n.block1[templateIndex],replacement=promptI18n.replacements[String(templateIndex+1)]||{};
      if(!base)return;
      q.promptTranslations={};
      locales.forEach((locale,localeIndex)=>{
        let sentence=base[locale]||"";
        Object.keys(replacement).filter(key=>!/[23]$/.test(key)).forEach(key=>{
          const variantKey=variant===0?key:key+String(variant+1);
          const values=replacement[variantKey]||replacement[key];
          const value=values?.[localeIndex]??values?.[0]??"";
          sentence=sentence.replaceAll("{"+key+"}",value);
        });
        q.promptTranslations[locale]=sentence;
      });
      const context=promptI18n.contextBlock1?.[templateIndex];
      if(context)q.contextTranslations=Object.fromEntries(locales.map(locale=>[locale,context[locale]||""]));
      const ruleIndex=promptI18n.ruleMap1?.[templateIndex],rule=promptI18n.ruleBlock1?.[ruleIndex];
      if(rule)q.ruleTranslations=Object.fromEntries(locales.map(locale=>[locale,rule[locale]||""]));
    });
  }
  if(promptI18n?.blocks){
    const locales=["fr","en","vi","zh-CN","zh-TW","ko","es","it","ne","my","be"];
    const contextLabels={
      fr:"La situation décrite dans cette phrase illustre cet emploi grammatical.",
      en:"The situation described in this sentence illustrates this grammatical use.",
      vi:"Tình huống được mô tả trong câu này minh họa cách dùng ngữ pháp này.",
      "zh-CN":"句子所描述的情境体现了这一语法用法。",
      "zh-TW":"句子所描述的情境體現了這個文法用法。",
      ko:"문장에 묘사된 상황이 이 문법의 쓰임을 보여 줍니다.",
      es:"La situación descrita en esta frase ilustra este uso gramatical.",
      it:"La situazione descritta in questa frase illustra questo uso grammaticale.",
      ne:"यस वाक्यमा वर्णन गरिएको अवस्थाले यो व्याकरणिक प्रयोगलाई देखाउँछ।",
      my:"ဒီဝါကျမှာ ဖော်ပြထားတဲ့ အခြေအနေက ဒီသဒ္ဒါအသုံးအနှုန်းကို ပြသပါတယ်။",
      be:"Сітуацыя, апісаная ў гэтым сказе, ілюструе гэтае граматычнае ўжыванне."
    };
    data.questions.forEach(q=>{
      if(q.source!=="new"||q.block==="1")return;
      const match=q.id.match(/^n3-([2-8]|J)-new-(\d+)$/);
      if(!match)return;
      const block=match[1],sequence=Number(match[2])-1,templateIndex=Math.floor(sequence/3),variant=sequence%3;
      const base=promptI18n.blocks[block]?.[templateIndex];
      if(!base)return;
      q.promptTranslations={};
      locales.forEach(locale=>{
        let sentence=base[locale]||"";
        const pair=promptI18n.variantAB?.[locale]?.[variant];
        if(block==="4"&&pair)sentence=sentence.replaceAll("A",pair[0]).replaceAll("B",pair[1]);
        q.promptTranslations[locale]=sentence;
      });
      const explanation=window.N3_GENERATED_EXPLANATIONS_I18N?.[q.explanation];
      if(explanation)q.ruleTranslations=Object.fromEntries(locales.map(locale=>[locale,explanation[locale]||q.explanation]));
      const contextTemplates={
        fr:(answer,sentence)=>"Le sens de la phrase (« "+sentence+" ») justifie l’emploi de « "+answer+" ». ",
        en:(answer,sentence)=>"The meaning of the sentence (“"+sentence+"”) supports using “"+answer+"”.",
        vi:(answer,sentence)=>"Ý nghĩa của câu (“"+sentence+"”) cho thấy nên dùng “"+answer+"”.",
        "zh-CN":(answer,sentence)=>"句子的意思（“"+sentence+"”）说明这里应使用“"+answer+"”。",
        "zh-TW":(answer,sentence)=>"句子的意思（「"+sentence+"」）說明這裡應使用「"+answer+"」。",
        ko:(answer,sentence)=>"문장의 의미(“"+sentence+"”)에 따라 “"+answer+"”를 사용하는 것이 알맞습니다.",
        es:(answer,sentence)=>"El sentido de la frase («"+sentence+"») justifica el uso de «"+answer+"».",
        it:(answer,sentence)=>"Il significato della frase («"+sentence+"») giustifica l'uso di «"+answer+"».",
        ne:(answer,sentence)=>"वाक्यको अर्थ (“"+sentence+"”) अनुसार “"+answer+"” प्रयोग गर्नु उपयुक्त हुन्छ।",
        my:(answer,sentence)=>"ဝါကျ၏ အဓိပ္ပာယ် (“"+sentence+"”) အရ “"+answer+"” ကို အသုံးပြုသင့်ပါတယ်။",
        be:(answer,sentence)=>"Значэнне сказа («"+sentence+"») абгрунтоўвае ўжыванне «"+answer+"»."
      };
      q.contextTranslations=Object.fromEntries(locales.map(locale=>[locale,contextTemplates[locale](q.choices[q.answer],q.promptTranslations[locale])]));
    });
  }
  const $=id=>document.getElementById(id);
  let n3QuestionCount=25;
  const avatarTracker=window.KIMATSUAvatarReactions?.createTracker?.({subject:"文法N3"})||null;
  const questionCountText=value=>String(value).replaceAll("25",String(n3QuestionCount));
  const STORE="shinkanzen-n3-study-v1";
  let canonicalN3AdapterPromise=null;
  let n3Starting=false;
  function ensureCanonicalN3Consumer(){
    if(window.KOTOBA_N3_CONSUMER_ADAPTER)return Promise.resolve(window.KOTOBA_N3_CONSUMER_ADAPTER);
    if(canonicalN3AdapterPromise)return canonicalN3AdapterPromise;
    const bootstrap=window.KOTOBA_CANONICAL_BROWSER_BOOTSTRAP;
    const api=window.KOTOBA_N3_CONSUMER_ADAPTER_API;
    if(!bootstrap||typeof bootstrap.initializeCanonicalBanks!=="function"||!api)return Promise.reject(new Error("Canonical N3 runtime or adapter is unavailable"));
    canonicalN3AdapterPromise=bootstrap.initializeCanonicalBanks(window.fetch.bind(window)).then(result=>{
      const adapter=api.createN3ConsumerAdapter(result.index,result.banks[2]);
      window.KOTOBA_N3_CONSUMER_ADAPTER=adapter;
      return adapter;
    }).catch(error=>{canonicalN3AdapterPromise=null;throw error;});
    return canonicalN3AdapterPromise;
  }
  function projectCanonicalN3Question(question){
    const adapter=window.KOTOBA_N3_CONSUMER_ADAPTER;
    if(!adapter)return {...question};
    const display=adapter.toDisplayQuestion(question);
    if(!display)return {...question};
    return {...question,prompt:display.prompt,choices:Array.from(display.choices),answer:display.answer,_canonicalQuestionId:display.canonicalId};
  }
  const LANG={
    fr:{chapter:"Chapitre",supplement:"Supplément J",doors:["Première porte","Deuxième porte","Troisième porte","Quatrième porte","Cinquième porte","Sixième porte","Septième porte","Huitième porte","Porte secrète"],blocks:"BLOCS",perSession:"QUESTIONS PAR SESSION",combinations:"COMBINAISONS",path:"TON PARCOURS",choose:"Choisis tes chapitres",selectHelp:"Sélectionne de 1 à 9 blocs. Les questions seront mélangées pour créer un test unique de 25 questions.",selected:"sélectionné",available:"questions disponibles",block:"Bloc",supplementShort:"Supplément",emptyHint:"Choisis au moins un bloc pour préparer ton parcours.",start:"Commencer · 25 questions",chooseBlock:"Choisis un bloc",note:"Chaque session contient 25 phrases à compléter, tirées au hasard parmi les blocs sélectionnés. Les questions du manuel et les questions inédites sont mélangées.",pending:" questions originales sont temporairement exclues du tirage, car plusieurs réponses semblent possibles.",back:"Retour",backChapters:"← Chapitres",source:"GRAMMAIRE N3",manual:"EXERCICE DU MANUEL",new:"QUESTION INÉDITE",next:"Question suivante →",results:"Voir le bilan →",tooFew:"Il faut au moins 25 questions disponibles pour lancer une session.",correct:"Bonne réponse",incorrect:"À revoir",answer:"Réponse :",footnote:"25 questions · 4 propositions · une seule bonne réponse",finishedKicker:"N3 // SESSION TERMINÉE",finished:"Ton parcours est terminé",review:"Réponses à revoir",retry:"Recommencer",backWorld:"Retour aux chapitres",none:"Aucune erreur dans cette session.",yourAnswer:"Ta réponse : ",rightAnswer:"Bonne réponse : ",excellent:"Excellent ! Toutes les réponses sont correctes.",veryGood:"Très bon travail. Revois les quelques points ci-dessous.",keepGoing:"Continue à t’entraîner : les explications sont là pour t’aider à progresser.",genericExplanation:"Cette explication résume le point grammatical évalué dans cette question.",heldNote:"Les questions originales ambiguës sont conservées, mais ne sont pas proposées pour éviter une correction incertaine.",sentenceTranslation:"Traduction de la phrase",translationPending:"Traduction de cette phrase non encore disponible.",grammarRule:"Règle grammaticale",contextWhy:"Pourquoi cette réponse ?",contextPending:"La justification liée au contexte n’est pas encore séparée pour cette question.",chapterExplanations:{
      "1":"Le chapitre 1 porte sur les repères temporels : うちに, 間・間に, てからでないと et ところ.",
      "2":"Le chapitre 2 étudie les relations et variations : とおり・どおり, によって, たびに, ほど et ついでに.",
      "3":"Le chapitre 3 exprime le degré, la comparaison, une alternative préférable et le meilleur choix.",
      "4":"Le chapitre 4 met en contraste deux personnes, situations, aspects ou activités.",
      "5":"Le chapitre 5 exprime les causes, les moyens et leurs conséquences.",
      "6":"Le chapitre 6 travaille les conditions, les hypothèses, les conditions minimales et les situations irréelles.",
      "7":"Le chapitre 7 rapporte des informations, des paroles, des opinions et des rumeurs.",
      "8":"Le chapitre 8 exprime une négation forte, une réserve ou une affirmation atténuée.",
      "J":"Le supplément J décrit les étapes d’une action, la facilité ou la difficulté, l’excès, les tendances et les ressemblances."
    }},
    en:{chapter:"Chapter",supplement:"Supplement J",doors:["First gate","Second gate","Third gate","Fourth gate","Fifth gate","Sixth gate","Seventh gate","Eighth gate","Secret gate"],blocks:"BLOCKS",perSession:"QUESTIONS PER SESSION",combinations:"COMBINATIONS",path:"YOUR STUDY PATH",choose:"Choose your chapters",selectHelp:"Select 1 to 9 blocks. Questions will be shuffled to create a unique 25-question test.",selected:"selected",available:"questions available",block:"Block",supplementShort:"Supplement",emptyHint:"Choose at least one block to prepare your study path.",start:"Start · 25 questions",chooseBlock:"Choose a block",note:"Each session contains 25 fill-in-the-blank questions randomly selected from your chosen blocks. Manual exercises and new questions are mixed together.",pending:" original questions are temporarily excluded because more than one answer may be possible.",back:"Back",backChapters:"← Chapters",source:"N3 GRAMMAR",manual:"TEXTBOOK EXERCISE",new:"NEW QUESTION",next:"Next question →",results:"View results →",tooFew:"At least 25 questions are required to start a session.",correct:"Correct",incorrect:"Review",answer:"Answer: ",footnote:"25 questions · 4 options · only one correct answer",finishedKicker:"N3 // SESSION COMPLETE",finished:"Your study path is complete",review:"Answers to review",retry:"Try again",backWorld:"Back to chapters",none:"No mistakes in this session.",yourAnswer:"Your answer: ",rightAnswer:"Correct answer: ",excellent:"Excellent! Every answer is correct.",veryGood:"Very good work. Review the few points below.",keepGoing:"Keep practising. The explanations will help you improve.",genericExplanation:"This explanation summarises the grammar point tested in this question.",heldNote:"Ambiguous original questions are kept in the bank but excluded to avoid uncertain grading.",sentenceTranslation:"Sentence translation",translationPending:"A translation for this sentence is not available yet.",grammarRule:"Grammar rule",contextWhy:"Why is this the correct answer?",contextPending:"The sentence-specific reasoning has not yet been separated for this question.",chapterExplanations:{"1":"Chapter 1 covers time expressions: うちに, 間・間に, てからでないと and ところ.","2":"Chapter 2 covers relationships and variation: とおり・どおり, によって, たびに, ほど and ついでに.","3":"Chapter 3 covers degree, comparison, preferable alternatives and the best choice.","4":"Chapter 4 contrasts people, situations, aspects and activities.","5":"Chapter 5 covers causes, means and their consequences.","6":"Chapter 6 covers conditions, hypotheses, minimum requirements and unreal situations.","7":"Chapter 7 covers reported information, speech, opinions and rumours.","8":"Chapter 8 covers strong negation, reservations and softened assertions.","J":"Supplement J covers stages of an action, ease and difficulty, excess, tendencies and resemblance."}},
    vi:{chapter:"Bài",supplement:"Phần bổ sung J",doors:["Cánh cửa thứ nhất","Cánh cửa thứ hai","Cánh cửa thứ ba","Cánh cửa thứ tư","Cánh cửa thứ năm","Cánh cửa thứ sáu","Cánh cửa thứ bảy","Cánh cửa thứ tám","Cánh cửa bí mật"],blocks:"CHỦ ĐỀ",perSession:"CÂU HỎI MỖI LẦN",combinations:"CÁCH KẾT HỢP",path:"LỘ TRÌNH CỦA BẠN",choose:"Chọn các bài học",selectHelp:"Chọn từ 1 đến 9 chủ đề. Câu hỏi sẽ được xáo trộn để tạo bài kiểm tra gồm 25 câu.",selected:"đã chọn",available:"câu hỏi có sẵn",block:"Chủ đề",supplementShort:"Phần bổ sung",emptyHint:"Hãy chọn ít nhất một chủ đề để bắt đầu.",start:"Bắt đầu · 25 câu hỏi",chooseBlock:"Chọn một chủ đề",note:"Mỗi lượt gồm 25 câu điền vào chỗ trống, được chọn ngẫu nhiên từ các chủ đề đã chọn. Bài tập trong sách và câu hỏi mới sẽ được trộn lẫn.",pending:" câu hỏi gốc tạm thời không được đưa vào bài kiểm tra vì có thể có nhiều đáp án đúng.",back:"Quay lại",backChapters:"← Các bài học",source:"NGỮ PHÁP N3",manual:"BÀI TẬP TRONG SÁCH",new:"CÂU HỎI MỚI",next:"Câu tiếp theo →",results:"Xem kết quả →",tooFew:"Cần ít nhất 25 câu hỏi để bắt đầu.",correct:"Chính xác",incorrect:"Cần ôn tập",answer:"Đáp án: ",footnote:"25 câu hỏi · 4 lựa chọn · chỉ có một đáp án đúng",finishedKicker:"N3 // HOÀN THÀNH",finished:"Bạn đã hoàn thành lộ trình",review:"Các câu cần ôn lại",retry:"Làm lại",backWorld:"Quay lại các bài học",none:"Không có câu trả lời sai trong lượt này.",yourAnswer:"Câu trả lời của bạn: ",rightAnswer:"Đáp án đúng: ",excellent:"Xuất sắc! Tất cả câu trả lời đều chính xác.",veryGood:"Làm tốt lắm. Hãy ôn lại một vài điểm dưới đây.",keepGoing:"Hãy tiếp tục luyện tập. Phần giải thích sẽ giúp bạn tiến bộ.",genericExplanation:"Phần giải thích này tóm tắt điểm ngữ pháp được kiểm tra trong câu hỏi.",heldNote:"Các câu hỏi gốc còn mơ hồ vẫn được lưu nhưng tạm loại khỏi bài kiểm tra để tránh chấm điểm không chắc chắn.",sentenceTranslation:"Bản dịch câu",translationPending:"Bản dịch câu này hiện chưa có.",grammarRule:"Quy tắc ngữ pháp",contextWhy:"Vì sao đây là đáp án đúng?",contextPending:"Phần giải thích gắn với ngữ cảnh của câu này chưa được tách riêng.",chapterExplanations:{"1":"Bài 1 nói về mốc thời gian: うちに, 間・間に, てからでないと và ところ.","2":"Bài 2 học về quan hệ và sự thay đổi: とおり・どおり, によって, たびに, ほど và ついでに.","3":"Bài 3 diễn đạt mức độ, so sánh, lựa chọn thay thế và phương án tốt nhất.","4":"Bài 4 đối chiếu hai người, tình huống, khía cạnh hoặc hoạt động.","5":"Bài 5 diễn đạt nguyên nhân, phương tiện và kết quả.","6":"Bài 6 học về điều kiện, giả định, điều kiện tối thiểu và tình huống trái thực tế.","7":"Bài 7 thuật lại thông tin, lời nói, ý kiến và tin đồn.","8":"Bài 8 diễn đạt phủ định mạnh, sự dè dặt và khẳng định giảm nhẹ.","J":"Phần J nói về các giai đoạn của hành động, sự dễ/khó, mức độ quá mức, xu hướng và sự tương đồng."}},
    "zh-CN":{chapter:"第",supplement:"补充 J",doors:["第一扇门","第二扇门","第三扇门","第四扇门","第五扇门","第六扇门","第七扇门","第八扇门","隐藏之门"],blocks:"个单元",perSession:"每次测验题数",combinations:"种组合",path:"你的学习路线",choose:"选择要复习的课",selectHelp:"可选择 1 至 9 个单元。系统会随机组合题目，生成一套 25 题的测验。",selected:"已选",available:"道可用题目",block:"单元",supplementShort:"补充内容",emptyHint:"请至少选择一个单元，开始准备学习路线。",start:"开始 · 25 题",chooseBlock:"请选择单元",note:"每次测验包含 25 道随机填空题，题目从所选单元中抽取。教材原题和新增题目会混合出现。",pending:" 道原题暂不参与抽题，因为可能存在多个合理答案。",back:"返回",backChapters:"← 返回各课",source:"N3 语法",manual:"教材原题",new:"新增题目",next:"下一题 →",results:"查看结果 →",tooFew:"至少需要 25 道可用题目才能开始。",correct:"回答正确",incorrect:"需要复习",answer:"答案：",footnote:"25 道题 · 4 个选项 · 只有一个正确答案",finishedKicker:"N3 // 测验结束",finished:"学习路线已完成",review:"需要复习的题目",retry:"再做一次",backWorld:"返回各课",none:"本次测验没有答错的题目。",yourAnswer:"你的答案：",rightAnswer:"正确答案：",excellent:"太棒了！所有题目都答对了。",veryGood:"做得很好。请复习下面的几个知识点。",keepGoing:"继续练习吧！解析会帮助你不断进步。",genericExplanation:"本解析概述了本题考查的语法知识点。",heldNote:"有歧义的教材原题仍保留在题库中，但暂不用于测验，以避免不确定的判分。",sentenceTranslation:"句子翻译",translationPending:"这句话的翻译暂未提供。",grammarRule:"语法规则",contextWhy:"为什么选择这个答案？",contextPending:"这道题的语境说明尚未单独整理。",chapterExplanations:{"1":"第1课学习时间表达：うちに、間・間に、てからでないと、ところ。","2":"第2课学习关系与变化：とおり・どおり、によって、たびに、ほど、ついでに。","3":"第3课学习程度、比较、更好的替代选择及最佳选择。","4":"第4课用于对比人物、情况、不同方面或活动。","5":"第5课学习原因、手段及其结果。","6":"第6课学习条件、假设、最低条件和与事实相反的情况。","7":"第7课学习转述信息、话语、观点和传闻。","8":"第8课学习强烈否定、保留意见和委婉肯定。","J":"补充 J 学习动作阶段、容易与困难、过度、倾向和相似表达。"}},
    "zh-TW":{chapter:"第",supplement:"補充 J",doors:["第一扇門","第二扇門","第三扇門","第四扇門","第五扇門","第六扇門","第七扇門","第八扇門","隱藏之門"],blocks:"個單元",perSession:"每次測驗題數",combinations:"種組合",path:"你的學習路線",choose:"選擇要複習的課",selectHelp:"可選擇 1 至 9 個單元。系統會隨機組合題目，產生一份 25 題的測驗。",selected:"已選",available:"題可作答",block:"單元",supplementShort:"補充內容",emptyHint:"請至少選擇一個單元，開始準備學習路線。",start:"開始 · 25 題",chooseBlock:"請選擇單元",note:"每次測驗包含 25 道隨機填空題，題目從所選單元中抽取。教材原題和新增題目會混合出現。",pending:" 道原題暫不參與抽題，因為可能存在多個合理答案。",back:"返回",backChapters:"← 返回各課",source:"N3 文法",manual:"教材原題",new:"新增題目",next:"下一題 →",results:"查看結果 →",tooFew:"至少需要 25 道可用題目才能開始。",correct:"回答正確",incorrect:"需要複習",answer:"答案：",footnote:"25 道題 · 4 個選項 · 只有一個正確答案",finishedKicker:"N3 // 測驗結束",finished:"學習路線已完成",review:"需要複習的題目",retry:"再做一次",backWorld:"返回各課",none:"本次測驗沒有答錯的題目。",yourAnswer:"你的答案：",rightAnswer:"正確答案：",excellent:"太棒了！所有題目都答對了。",veryGood:"做得很好。請複習以下幾個知識點。",keepGoing:"繼續練習吧！解析會幫助你不斷進步。",genericExplanation:"本解析概述了本題考查的文法知識點。",heldNote:"有歧義的教材原題仍保留在題庫中，但暫不用於測驗，以避免不確定的判分。",sentenceTranslation:"句子翻譯",translationPending:"這個句子的翻譯目前尚未提供。",grammarRule:"文法規則",contextWhy:"為什麼選擇這個答案？",contextPending:"這道題的語境說明尚未單獨整理。",chapterExplanations:{"1":"第1課學習時間表達：うちに、間・間に、てからでないと、ところ。","2":"第2課學習關係與變化：とおり・どおり、によって、たびに、ほど、ついでに。","3":"第3課學習程度、比較、更好的替代選擇及最佳選擇。","4":"第4課用於對比人物、情況、不同面向或活動。","5":"第5課學習原因、手段及其結果。","6":"第6課學習條件、假設、最低條件和與事實相反的情況。","7":"第7課學習轉述資訊、話語、觀點和傳聞。","8":"第8課學習強烈否定、保留意見和委婉肯定。","J":"補充 J 學習動作階段、容易與困難、過度、傾向和相似表達。"}},
    ko:{chapter:"제",supplement:"보충 J",doors:["첫 번째 문","두 번째 문","세 번째 문","네 번째 문","다섯 번째 문","여섯 번째 문","일곱 번째 문","여덟 번째 문","비밀의 문"],blocks:"개 단원",perSession:"회당 문제 수",combinations:"가지 조합",path:"나의 학습 경로",choose:"복습할 단원을 선택하세요",selectHelp:"1개부터 9개까지 단원을 선택할 수 있습니다. 문제를 무작위로 섞어 25문항 테스트를 만듭니다.",selected:"개 선택됨",available:"문제 이용 가능",block:"단원",supplementShort:"보충",emptyHint:"학습을 시작하려면 단원을 하나 이상 선택하세요.",start:"시작 · 25문항",chooseBlock:"단원을 선택하세요",note:"각 세션은 선택한 단원에서 무작위로 뽑은 빈칸 채우기 25문항으로 구성됩니다. 교재 문제와 새 문제가 함께 출제됩니다.",pending:"개의 원문 문제는 정답이 여러 개일 수 있어 임시로 출제에서 제외했습니다.",back:"뒤로",backChapters:"← 단원 목록",source:"N3 문법",manual:"교재 문제",new:"새 문제",next:"다음 문제 →",results:"결과 보기 →",tooFew:"세션을 시작하려면 이용 가능한 문제가 최소 25개 필요합니다.",correct:"정답",incorrect:"복습 필요",answer:"정답: ",footnote:"25문항 · 4개 선택지 · 정답은 하나",finishedKicker:"N3 // 세션 완료",finished:"학습 경로를 완료했습니다",review:"다시 복습할 문제",retry:"다시 풀기",backWorld:"단원 목록으로",none:"이번 세션에서 틀린 문제가 없습니다.",yourAnswer:"내 답: ",rightAnswer:"정답: ",excellent:"훌륭합니다! 모든 문제를 맞혔습니다.",veryGood:"아주 잘했습니다. 아래 몇 가지 항목을 복습해 보세요.",keepGoing:"계속 연습하세요. 해설이 실력 향상에 도움이 됩니다.",genericExplanation:"이 해설은 해당 문제에서 확인하는 문법 항목을 요약합니다.",heldNote:"답이 모호한 원문 문제는 문제 은행에 보관하지만, 불확실한 채점을 피하기 위해 출제하지 않습니다.",sentenceTranslation:"문장 번역",translationPending:"이 문장의 번역은 아직 제공되지 않았습니다.",grammarRule:"문법 규칙",contextWhy:"왜 이 답이 정답인가요?",contextPending:"이 문장에 맞춘 설명은 아직 별도로 정리되지 않았습니다.",chapterExplanations:{"1":"1과는 시간 표현 うちに, 間・間に, てからでないと, ところ를 다룹니다.","2":"2과는 관계와 변화 とおり・どおり, によって, たびに, ほど, ついでに를 다룹니다.","3":"3과는 정도, 비교, 더 나은 대안과 최선의 선택을 표현합니다.","4":"4과는 사람, 상황, 측면 또는 활동을 대조합니다.","5":"5과는 원인, 수단과 그 결과를 표현합니다.","6":"6과는 조건, 가정, 최소 조건과 반사실적 상황을 다룹니다.","7":"7과는 전달된 정보, 발언, 의견과 소문을 다룹니다.","8":"8과는 강한 부정, 유보 및 완곡한 긍정을 다룹니다.","J":"보충 J는 동작의 단계, 쉬움과 어려움, 과도함, 경향 및 유사성을 다룹니다."}},
    es:{chapter:"Capítulo",supplement:"Suplemento J",doors:["Primera puerta","Segunda puerta","Tercera puerta","Cuarta puerta","Quinta puerta","Sexta puerta","Séptima puerta","Octava puerta","Puerta secreta"],blocks:"BLOQUES",perSession:"PREGUNTAS POR SESIÓN",combinations:"COMBINACIONES",path:"TU RECORRIDO",choose:"Elige los capítulos",selectHelp:"Selecciona de 1 a 9 bloques. Las preguntas se mezclarán para crear una prueba única de 25 preguntas.",selected:"seleccionados",available:"preguntas disponibles",block:"Bloque",supplementShort:"Suplemento",emptyHint:"Elige al menos un bloque para preparar tu recorrido.",start:"Empezar · 25 preguntas",chooseBlock:"Elige un bloque",note:"Cada sesión contiene 25 frases para completar, seleccionadas al azar entre los bloques elegidos. Se mezclan ejercicios del manual y preguntas nuevas.",pending:" preguntas originales se excluyen temporalmente porque puede haber más de una respuesta válida.",back:"Volver",backChapters:"← Capítulos",source:"GRAMÁTICA N3",manual:"EJERCICIO DEL MANUAL",new:"PREGUNTA NUEVA",next:"Siguiente pregunta →",results:"Ver resultados →",tooFew:"Se necesitan al menos 25 preguntas disponibles para empezar.",correct:"Correcto",incorrect:"Para repasar",answer:"Respuesta: ",footnote:"25 preguntas · 4 opciones · una sola respuesta correcta",finishedKicker:"N3 // SESIÓN TERMINADA",finished:"Has completado tu recorrido",review:"Respuestas para repasar",retry:"Volver a intentarlo",backWorld:"Volver a los capítulos",none:"No has cometido ningún error en esta sesión.",yourAnswer:"Tu respuesta: ",rightAnswer:"Respuesta correcta: ",excellent:"¡Excelente! Todas las respuestas son correctas.",veryGood:"Muy buen trabajo. Repasa los pocos puntos siguientes.",keepGoing:"Sigue practicando: las explicaciones te ayudarán a mejorar.",genericExplanation:"Esta explicación resume el punto gramatical que se evalúa en esta pregunta.",heldNote:"Las preguntas originales ambiguas se conservan, pero no se incluyen en la prueba para evitar una corrección incierta.",sentenceTranslation:"Traducción de la frase",translationPending:"La traducción de esta frase aún no está disponible.",grammarRule:"Regla gramatical",contextWhy:"¿Por qué es correcta esta respuesta?",contextPending:"La explicación específica del contexto aún no se ha separado para esta pregunta.",chapterExplanations:{"1":"El capítulo 1 trata las referencias temporales: うちに, 間・間に, てからでないと y ところ.","2":"El capítulo 2 estudia relaciones y variaciones: とおり・どおり, によって, たびに, ほど y ついでに.","3":"El capítulo 3 expresa grado, comparación, alternativas preferibles y la mejor opción.","4":"El capítulo 4 contrapone personas, situaciones, aspectos y actividades.","5":"El capítulo 5 expresa causas, medios y sus consecuencias.","6":"El capítulo 6 trabaja condiciones, hipótesis, condiciones mínimas y situaciones irreales.","7":"El capítulo 7 transmite información, palabras, opiniones y rumores.","8":"El capítulo 8 expresa negación fuerte, reservas y afirmaciones atenuadas.","J":"El suplemento J trata las etapas de una acción, la facilidad y dificultad, el exceso, las tendencias y el parecido."}},
    it:{chapter:"Capitolo",supplement:"Supplemento J",doors:["Prima porta","Seconda porta","Terza porta","Quarta porta","Quinta porta","Sesta porta","Settima porta","Ottava porta","Porta segreta"],blocks:"BLOCCHI",perSession:"DOMANDE PER SESSIONE",combinations:"COMBINAZIONI",path:"IL TUO PERCORSO",choose:"Scegli i capitoli",selectHelp:"Seleziona da 1 a 9 blocchi. Le domande verranno mescolate per creare un test unico di 25 domande.",selected:"selezionati",available:"domande disponibili",block:"Blocco",supplementShort:"Supplemento",emptyHint:"Scegli almeno un blocco per preparare il tuo percorso.",start:"Inizia · 25 domande",chooseBlock:"Scegli un blocco",note:"Ogni sessione contiene 25 frasi da completare, estratte a caso dai blocchi selezionati. Gli esercizi del manuale e le nuove domande vengono mescolati.",pending:" domande originali sono temporaneamente escluse perché potrebbero avere più risposte plausibili.",back:"Indietro",backChapters:"← Capitoli",source:"GRAMMATICA N3",manual:"ESERCIZIO DEL MANUALE",new:"NUOVA DOMANDA",next:"Domanda successiva →",results:"Vedi i risultati →",tooFew:"Per iniziare servono almeno 25 domande disponibili.",correct:"Corretto",incorrect:"Da ripassare",answer:"Risposta: ",footnote:"25 domande · 4 opzioni · una sola risposta corretta",finishedKicker:"N3 // SESSIONE COMPLETATA",finished:"Hai completato il percorso",review:"Risposte da ripassare",retry:"Riprova",backWorld:"Torna ai capitoli",none:"Nessun errore in questa sessione.",yourAnswer:"La tua risposta: ",rightAnswer:"Risposta corretta: ",excellent:"Eccellente! Tutte le risposte sono corrette.",veryGood:"Ottimo lavoro. Ripassa i pochi punti qui sotto.",keepGoing:"Continua ad allenarti: le spiegazioni ti aiuteranno a migliorare.",genericExplanation:"Questa spiegazione riassume il punto grammaticale verificato dalla domanda.",heldNote:"Le domande originali ambigue restano nella banca, ma sono escluse dal test per evitare valutazioni incerte.",sentenceTranslation:"Traduzione della frase",translationPending:"La traduzione di questa frase non è ancora disponibile.",grammarRule:"Regola grammaticale",contextWhy:"Perché questa risposta è corretta?",contextPending:"La spiegazione legata al contesto non è ancora stata separata per questa domanda.",chapterExplanations:{"1":"Il capitolo 1 tratta i riferimenti temporali: うちに, 間・間に, てからでないと e ところ.","2":"Il capitolo 2 studia relazioni e variazioni: とおり・どおり, によって, たびに, ほど e ついでに.","3":"Il capitolo 3 esprime grado, confronto, alternative preferibili e la scelta migliore.","4":"Il capitolo 4 mette a confronto persone, situazioni, aspetti e attività.","5":"Il capitolo 5 esprime cause, mezzi e relative conseguenze.","6":"Il capitolo 6 tratta condizioni, ipotesi, condizioni minime e situazioni irreali.","7":"Il capitolo 7 riporta informazioni, parole, opinioni e voci.","8":"Il capitolo 8 esprime negazione forte, riserve e affermazioni attenuate.","J":"Il supplemento J tratta le fasi di un'azione, facilità e difficoltà, eccesso, tendenze e somiglianze."}},
    ne:{chapter:"पाठ",supplement:"पूरक J",doors:["पहिलो ढोका","दोस्रो ढोका","तेस्रो ढोका","चौथो ढोका","पाँचौँ ढोका","छैटौँ ढोका","सातौँ ढोका","आठौँ ढोका","गोप्य ढोका"],blocks:"एकाइ",perSession:"प्रति सत्र प्रश्न",combinations:"सम्भावित संयोजन",path:"तपाईंको अध्ययन यात्रा",choose:"पाठहरू छान्नुहोस्",selectHelp:"१ देखि ९ वटासम्म एकाइ छान्नुहोस्। २५ प्रश्नको छुट्टै परीक्षण बनाउन प्रश्नहरू मिसाइनेछन्।",selected:"छानिएको",available:"प्रश्न उपलब्ध",block:"एकाइ",supplementShort:"पूरक",emptyHint:"अध्ययन सुरु गर्न कम्तीमा एउटा एकाइ छान्नुहोस्।",start:"सुरु गर्नुहोस् · २५ प्रश्न",chooseBlock:"एउटा एकाइ छान्नुहोस्",note:"प्रत्येक सत्रमा छानिएका एकाइबाट अनियमित रूपमा छानिएका २५ रिक्तस्थान पूर्ति प्रश्न हुन्छन्। पुस्तकका अभ्यास र नयाँ प्रश्नहरू मिसाइन्छन्।",pending:" वटा मूल प्रश्नमा एकभन्दा बढी उत्तर सम्भव हुन सक्ने भएकाले अस्थायी रूपमा हटाइएको छ।",back:"फर्कनुहोस्",backChapters:"← पाठहरू",source:"N3 व्याकरण",manual:"पुस्तकको अभ्यास",new:"नयाँ प्रश्न",next:"अर्को प्रश्न →",results:"नतिजा हेर्नुहोस् →",tooFew:"सत्र सुरु गर्न कम्तीमा २५ उपलब्ध प्रश्न चाहिन्छ।",correct:"सही",incorrect:"पुनरावलोकन गर्नुहोस्",answer:"उत्तर: ",footnote:"२५ प्रश्न · ४ विकल्प · एउटा मात्र सही उत्तर",finishedKicker:"N3 // सत्र पूरा भयो",finished:"तपाईंको अध्ययन यात्रा पूरा भयो",review:"पुनरावलोकन गर्नुपर्ने उत्तरहरू",retry:"फेरि प्रयास गर्नुहोस्",backWorld:"पाठहरूमा फर्कनुहोस्",none:"यस सत्रमा कुनै गल्ती भएन।",yourAnswer:"तपाईंको उत्तर: ",rightAnswer:"सही उत्तर: ",excellent:"उत्कृष्ट! सबै उत्तर सही छन्।",veryGood:"धेरै राम्रो। तलका केही बुँदा फेरि हेर्नुहोस्।",keepGoing:"अभ्यास जारी राख्नुहोस्। व्याख्याले तपाईंलाई सुधार गर्न मद्दत गर्नेछ।",genericExplanation:"यस व्याख्याले प्रश्नमा जाँचिएको व्याकरण बुँदाको सार दिन्छ।",heldNote:"अस्पष्ट मूल प्रश्नहरू प्रश्न बैंकमा राखिएका छन्, तर अनिश्चित मूल्याङ्कनबाट बच्न परीक्षणमा समावेश गरिएका छैनन्।",sentenceTranslation:"वाक्यको अनुवाद",translationPending:"यस वाक्यको अनुवाद अझै उपलब्ध छैन।",grammarRule:"व्याकरण नियम",contextWhy:"यो उत्तर किन सही छ?",contextPending:"यस प्रश्नको सन्दर्भअनुसारको व्याख्या अझै छुट्टै तयार गरिएको छैन।",chapterExplanations:{"1":"पाठ १ मा समय जनाउने अभिव्यक्ति うちに, 間・間に, てからでないと र ところ समेटिएका छन्।","2":"पाठ २ मा सम्बन्ध र परिवर्तन जनाउने とおり・どおり, によって, たびに, ほど र ついでに समेटिएका छन्।","3":"पाठ ३ मा मात्रा, तुलना, राम्रो विकल्प र उत्तम छनोट व्यक्त गर्ने तरिका छन्।","4":"पाठ ४ मा व्यक्ति, अवस्था, पक्ष वा गतिविधिबीच तुलना गरिन्छ।","5":"पाठ ५ मा कारण, माध्यम र तिनका परिणाम व्यक्त गरिन्छ।","6":"पाठ ६ मा सर्त, अनुमान, न्यूनतम सर्त र वास्तविकताविपरीत अवस्थाहरू समेटिएका छन्।","7":"पाठ ७ मा सुनाइएको जानकारी, भनाइ, विचार र हल्ला व्यक्त गरिन्छ।","8":"पाठ ८ मा कडा निषेध, सीमितता र नरम रूपमा व्यक्त गरिएका कथन समेटिएका छन्।","J":"पूरक J मा कार्यका चरण, सजिलो वा गाह्रो हुनु, अति हुनु, प्रवृत्ति र समानता समेटिएका छन्।"}},
    my:{chapter:"အခန်း",supplement:"ဖြည့်စွက် J",doors:["ပထမတံခါး","ဒုတိယတံခါး","တတိယတံခါး","စတုတ္ထတံခါး","ပဉ္စမတံခါး","ဆဋ္ဌမတံခါး","သတ္တမတံခါး","အဋ္ဌမတံခါး","လျှို့ဝှက်တံခါး"],blocks:"အခန်း",perSession:"တစ်ကြိမ်လျှင် မေးခွန်း",combinations:"ပေါင်းစပ်နိုင်မှု",path:"သင်၏လေ့လာမှုလမ်းကြောင်း",choose:"လေ့လာမည့်အခန်းများကို ရွေးပါ",selectHelp:"အခန်း ၁ ခုမှ ၉ ခုအထိ ရွေးနိုင်သည်။ မေးခွန်း ၂၅ ခုပါ စမ်းသပ်မှုတစ်ခုဖြစ်ရန် မေးခွန်းများကို ကျပန်းစီစဉ်ပေးမည်။",selected:"ခု ရွေးထားသည်",available:"မေးခွန်း ရနိုင်သည်",block:"အခန်း",supplementShort:"ဖြည့်စွက်",emptyHint:"စတင်ရန် အနည်းဆုံး အခန်းတစ်ခုကို ရွေးပါ။",start:"စတင်မည် · မေးခွန်း ၂၅ ခု",chooseBlock:"အခန်းတစ်ခု ရွေးပါ",note:"တစ်ကြိမ်လျှင် ရွေးထားသောအခန်းများမှ ကျပန်းရွေးထားသည့် ကွက်လပ်ဖြည့်မေးခွန်း ၂၅ ခု ပါဝင်မည်။ စာအုပ်ပါလေ့ကျင့်ခန်းနှင့် မေးခွန်းအသစ်များကို ရောနှောထားမည်။",pending:" ခုသော မူရင်းမေးခွန်းများတွင် အဖြေတစ်ခုထက်ပို၍ ဖြစ်နိုင်သောကြောင့် ယာယီဖယ်ထားသည်။",back:"နောက်သို့",backChapters:"← အခန်းများ",source:"N3 သဒ္ဒါ",manual:"စာအုပ်ပါလေ့ကျင့်ခန်း",new:"မေးခွန်းအသစ်",next:"နောက်မေးခွန်း →",results:"ရလဒ်ကြည့်ရန် →",tooFew:"စတင်ရန် အသုံးပြုနိုင်သော မေးခွန်း အနည်းဆုံး ၂၅ ခု လိုအပ်သည်။",correct:"မှန်ကန်သည်",incorrect:"ပြန်လည်လေ့လာရန်",answer:"အဖြေ: ",footnote:"မေးခွန်း ၂၅ ခု · ရွေးချယ်စရာ ၄ ခု · အဖြေမှန် တစ်ခုသာ",finishedKicker:"N3 // လေ့ကျင့်မှု ပြီးဆုံး",finished:"သင်၏လေ့လာမှုလမ်းကြောင်း ပြီးဆုံးပါပြီ",review:"ပြန်လည်လေ့လာရန် အဖြေများ",retry:"ထပ်မံဖြေဆိုရန်",backWorld:"အခန်းများသို့ ပြန်သွားရန်",none:"ဤတစ်ကြိမ်တွင် အမှားမရှိပါ။",yourAnswer:"သင်၏အဖြေ: ",rightAnswer:"အဖြေမှန်: ",excellent:"အလွန်ကောင်းပါသည်။ အဖြေအားလုံး မှန်ကန်ပါသည်။",veryGood:"အလွန်ကောင်းပါသည်။ အောက်ပါအချက်အနည်းငယ်ကို ပြန်လည်လေ့လာပါ။",keepGoing:"ဆက်လက်လေ့ကျင့်ပါ။ ရှင်းလင်းချက်များက တိုးတက်စေရန် ကူညီပေးပါမည်။",genericExplanation:"ဤရှင်းလင်းချက်သည် မေးခွန်းတွင် စစ်ဆေးထားသော သဒ္ဒါအချက်ကို အကျဉ်းချုပ်ဖော်ပြသည်။",heldNote:"မရှင်းလင်းသော မူရင်းမေးခွန်းများကို ဘဏ်တွင် သိမ်းထားသော်လည်း အမှတ်ပေးမှု မသေချာခြင်းကို ရှောင်ရန် စမ်းသပ်မှုတွင် မထည့်ထားပါ။",sentenceTranslation:"ဝါကျဘာသာပြန်",translationPending:"ဤဝါကျ၏ ဘာသာပြန်ကို မရရှိသေးပါ။",grammarRule:"သဒ္ဒါစည်းမျဉ်း",contextWhy:"ဤအဖြေသည် အဘယ်ကြောင့် မှန်ကန်သနည်း။",contextPending:"ဤမေးခွန်း၏ အခြေအနေအလိုက် ရှင်းလင်းချက်ကို သီးခြားမခွဲရသေးပါ။",chapterExplanations:{"1":"အခန်း ၁ တွင် အချိန်ဆိုင်ရာအသုံးအနှုန်းများ うちに, 間・間に, てからでないと နှင့် ところ ကို လေ့လာသည်။","2":"အခန်း ၂ တွင် ဆက်နွယ်မှုနှင့် ပြောင်းလဲမှုဆိုင်ရာ とおり・どおり, によって, たびに, ほど နှင့် ついでに ကို လေ့လာသည်။","3":"အခန်း ၃ တွင် အတိုင်းအတာ၊ နှိုင်းယှဉ်မှု၊ ပိုကောင်းသောရွေးချယ်မှုနှင့် အကောင်းဆုံးရွေးချယ်မှုကို ဖော်ပြသည်။","4":"အခန်း ၄ တွင် လူ၊ အခြေအနေ၊ ရှုထောင့်နှင့် လုပ်ဆောင်ချက်များကို နှိုင်းယှဉ်ဖော်ပြသည်။","5":"အခန်း ၅ တွင် အကြောင်းရင်း၊ နည်းလမ်းနှင့် ၎င်းတို့၏ရလဒ်များကို ဖော်ပြသည်။","6":"အခန်း ၆ တွင် အခြေအနေ၊ ယူဆချက်၊ အနည်းဆုံးလိုအပ်ချက်နှင့် အမှန်တရားနှင့် ဆန့်ကျင်သောအခြေအနေများကို လေ့လာသည်။","7":"အခန်း ၇ တွင် ပြန်လည်ပြောပြသော သတင်းအချက်အလက်၊ စကား၊ ထင်မြင်ချက်နှင့် ကောလာဟလများကို ဖော်ပြသည်။","8":"အခန်း ၈ တွင် ပြင်းထန်သောငြင်းဆိုမှု၊ ချင့်ချိန်ပြောဆိုမှုနှင့် ပျော့ပြောင်းသောအတည်ပြုချက်များကို လေ့လာသည်။","J":"ဖြည့်စွက် J တွင် လုပ်ဆောင်ချက်အဆင့်များ၊ လွယ်ကူခက်ခဲမှု၊ လွန်ကဲမှု၊ သဘောထားနှင့် ဆင်တူမှုကို လေ့လာသည်။"}},
    be:{chapter:"Раздзел",supplement:"Дадатак J",doors:["Першая брама","Другая брама","Трэцяя брама","Чацвёртая брама","Пятая брама","Шостая брама","Сёмая брама","Восьмая брама","Таемная брама"],blocks:"БЛОКАЎ",perSession:"ПЫТАННЯЎ ЗА СЕСІЮ",combinations:"КАМБІНАЦЫЙ",path:"ТВОЙ МАРШРУТ",choose:"Выберы раздзелы",selectHelp:"Выберы ад 1 да 9 блокаў. Пытанні будуць перамешаны ў адзін тэст з 25 пытанняў.",selected:"абрана",available:"даступных пытанняў",block:"Блок",supplementShort:"Дадатак",emptyHint:"Выберы хаця б адзін блок, каб пачаць.",start:"Пачаць · 25 пытанняў",chooseBlock:"Выберы блок",note:"Кожная сесія змяшчае 25 пытанняў з пропускамі, выпадкова выбраных з адзначаных блокаў. Пытанні з падручніка і новыя заданні будуць змешаны.",pending:" арыгінальныя пытанні часова выключаны, бо магчымыя некалькі правільных адказаў.",back:"Назад",backChapters:"← Раздзелы",source:"ГРАМАТЫКА N3",manual:"ПРАКТЫКАВАННЕ З ПАДРУЧНІКА",new:"НОВАЕ ПЫТАННЕ",next:"Наступнае пытанне →",results:"Паглядзець вынікі →",tooFew:"Для пачатку сесіі патрэбна не менш за 25 даступных пытанняў.",correct:"Правільна",incorrect:"Паўтары",answer:"Адказ: ",footnote:"25 пытанняў · 4 варыянты · толькі адзін правільны адказ",finishedKicker:"N3 // СЕСІЯ ЗАВЕРШАНА",finished:"Ты завяршыў свой маршрут",review:"Пытанні для паўтарэння",retry:"Паспрабаваць яшчэ раз",backWorld:"Назад да раздзелаў",none:"У гэтай сесіі няма памылак.",yourAnswer:"Твой адказ: ",rightAnswer:"Правільны адказ: ",excellent:"Выдатна! Усе адказы правільныя.",veryGood:"Вельмі добра. Паўтары некалькі пунктаў ніжэй.",keepGoing:"Працягвай практыкавацца: тлумачэнні дапамогуць табе палепшыць вынікі.",genericExplanation:"Гэта тлумачэнне коратка апісвае граматычную тэму, якую правярае пытанне.",heldNote:"Неадназначныя арыгінальныя пытанні захаваны ў банку, але не трапляюць у тэст, каб пазбегнуць сумніўнай ацэнкі.",sentenceTranslation:"Пераклад сказа",translationPending:"Пераклад гэтага сказа пакуль недаступны.",grammarRule:"Граматычнае правіла",contextWhy:"Чаму гэты адказ правільны?",contextPending:"Тлумачэнне з улікам кантэксту гэтага пытання яшчэ не выдзелена асобна.",chapterExplanations:{"1":"Раздзел 1 прысвечаны часу: うちに, 間・間に, てからでないと і ところ.","2":"Раздзел 2 разглядае адносіны і змены: とおり・どおり, によって, たびに, ほど і ついでに.","3":"Раздзел 3 выражае ступень, параўнанне, пераважную альтэрнатыву і найлепшы выбар.","4":"Раздзел 4 супрацьпастаўляе людзей, сітуацыі, бакі і дзеянні.","5":"Раздзел 5 выражае прычыны, сродкі і іх наступствы.","6":"Раздзел 6 разглядае ўмовы, гіпотэзы, мінімальныя ўмовы і нерэальныя сітуацыі.","7":"Раздзел 7 перадае інфармацыю, словы, меркаванні і чуткі.","8":"Раздзел 8 выражае моцнае адмаўленне, агаворкі і змякчаныя сцвярджэнні.","J":"Дадатак J разглядае этапы дзеяння, лёгкасць і цяжкасць, празмернасць, схільнасці і падабенства."}}
  };
  const lang=()=>{const code=typeof window.getAppLanguage==="function"?window.getAppLanguage():"fr";return LANG[code]?code:"fr";};
  const tr=()=>LANG[lang()];
  let sessionQuestions=[],index=0,answers=[],selected=false,lastBlocks=[],sessionId=null,sessionStartedAt=null;
  const syncedAnswers=new Set(),syncedSessions=new Set();
  const shuffle=items=>{const copy=items.slice();for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]];}return copy;};
  function questionSessionKey(question){
    const normalize=value=>String(value??"").normalize("NFKC").replace(/\s+/g,"").trim();
    const prompt=normalize(question?.prompt||question?.question);
    if(!prompt)return String(question?.id||"");
    const choices=Array.isArray(question?.choices)?question.choices.map(normalize).sort().join("|"):"";
    const answer=Number.isInteger(question?.answer)?normalize(question.choices?.[question.answer]):normalize(question?.answer);
    return [prompt,answer,choices].join("::");
  }
  function uniqueSessionEntries(questions,answerEntries){
    const seen=new Set(),entries=[];
    questions.forEach((question,position)=>{
      const key=questionSessionKey(question);
      if(key&&seen.has(key))return;
      if(key)seen.add(key);
      entries.push({question,answer:answerEntries?.[position]??null});
    });
    return entries;
  }
  const uniqueSessionQuestions=questions=>uniqueSessionEntries(questions).map(entry=>entry.question);
  const blockLabel=id=>id==="J"?tr().supplement:tr().chapter+" "+id;
  function translate(){
    const t=tr();
    const set=(id,value)=>{const el=$(id);if(el)el.textContent=value;};
    set("n3-world-title","Le jardin des connaissances");
    const title=$("screen-n3-world")?.querySelector(".n3-world-hero h1");
    if(title)title.textContent=({fr:"Le jardin des connaissances",en:"The Garden of Knowledge",vi:"Khu vườn tri thức","zh-CN":"知识花园","zh-TW":"知識花園",ko:"지식의 정원",es:"El jardín del conocimiento",it:"Il giardino della conoscenza",ne:"ज्ञानको बगैँचा",my:"အသိပညာဥယျာဉ်",be:"Сад ведаў"})[lang()];
    const lead=({fr:"Neuf portes, neuf chemins. Choisis les chapitres que tu souhaites explorer et laisse-toi guider par les phrases.",en:"Nine gates, nine paths. Choose the chapters you want to explore and let the sentences guide you.",vi:"Chín cánh cửa, chín con đường. Hãy chọn các bài học bạn muốn khám phá và để những câu văn dẫn lối.", "zh-CN":"九扇门，九条路。选择你想探索的课程，让句子带领你前进。","zh-TW":"九扇門，九條路。選擇你想探索的課程，讓句子帶領你前進。",ko:"아홉 개의 문, 아홉 갈래 길. 탐색할 단원을 선택하고 문장을 따라가 보세요.",es:"Nueve puertas, nueve caminos. Elige los capítulos que quieras explorar y deja que las frases te guíen.",it:"Nove porte, nove percorsi. Scegli i capitoli da esplorare e lasciati guidare dalle frasi.",ne:"नौ ढोका, नौ बाटा। आफूले अध्ययन गर्न चाहेका पाठ छान्नुहोस् र वाक्यहरूले मार्ग देखाउन दिनुहोस्।",my:"တံခါးကိုးပေါက်၊ လမ်းကိုးသွယ်။ လေ့လာလိုသည့်အခန်းများကို ရွေးချယ်ပြီး စာကြောင်းများ၏ လမ်းညွှန်မှုကို လိုက်ပါ။",be:"Дзевяць брам, дзевяць шляхоў. Выберы раздзелы для вывучэння і дазволь сказам весці цябе."})[lang()];
    const heroLead=$("screen-n3-world")?.querySelector(".n3-world-lead");if(heroLead)heroLead.textContent=lead;
    const stats=$("screen-n3-world")?.querySelectorAll(".n3-world-stats span");
    if(stats?.length===3){stats[0].lastChild.textContent=" "+t.blocks;const sessionStat=stats[1].querySelector("strong");if(sessionStat)sessionStat.textContent=String(n3QuestionCount);stats[1].lastChild.textContent=" "+t.perSession;stats[2].lastChild.textContent=" "+t.combinations;}
    const heading=$("screen-n3-world")?.querySelector(".n3-selection-heading .eyebrow");if(heading)heading.textContent=t.path;
    const h2=$("screen-n3-world")?.querySelector(".n3-selection-heading h2");if(h2)h2.textContent=t.choose;
    const desc=$("screen-n3-world")?.querySelector(".n3-selection-heading p:not(.eyebrow)");if(desc)desc.textContent=questionCountText(t.selectHelp);
    const counter=$("n3-selected-count")?.nextElementSibling;if(counter)counter.textContent="/ 9 "+t.selected;
    const kicker=$("screen-n3-world")?.querySelector(".n3-world-kicker");if(kicker)kicker.textContent=({fr:"新完全マスター // 文法N3",en:"新完全マスター // 文法N3",vi:"新完全マスター // 文法N3","zh-CN":"新完全マスター // 文法N3","zh-TW":"新完全マスター // 文法N3",ko:"新完全マスター // 文法N3",es:"新完全マスター // 文法N3",it:"新完全マスター // 文法N3",ne:"新完全マスター // 文法N3",my:"新完全マスター // 文法N3",be:"新完全マスター // 文法N3"})[lang()];
    const quizSource=$("n3-quiz-source");if(quizSource)quizSource.textContent=t.source;
    const sessionTitle=$("n3-session-count-title");if(sessionTitle)sessionTitle.textContent=({fr:"Combien de questions ?",en:"How many questions?",vi:"Bạn muốn làm bao nhiêu câu?","zh-CN":"想做多少道题？","zh-TW":"想做幾道題目？",ko:"몇 문제를 풀까요?",es:"¿Cuántas preguntas?",it:"Quante domande vuoi?",ne:"कति प्रश्न चाहनुहुन्छ?",my:"မေးခွန်း ဘယ်နှစ်ခု ဖြေမလဲ?",be:"Колькі пытанняў?"})[lang()]||"How many questions?";
    const sessionHelp=$("n3-session-count-help");if(sessionHelp)sessionHelp.textContent=({fr:"Choisis la longueur de ton entraînement.",en:"Choose the length of your practice session.",vi:"Chọn độ dài của buổi luyện tập.","zh-CN":"选择本次练习的题量。","zh-TW":"選擇本次練習的題量。",ko:"연습할 문제 수를 선택하세요.",es:"Elige la duración de tu práctica.",it:"Scegli la durata del tuo allenamento.",ne:"अभ्यासको लम्बाइ छान्नुहोस्।",my:"လေ့ကျင့်မှုအတွက် မေးခွန်းအရေအတွက်ကို ရွေးပါ။",be:"Выберы працягласць практыкавання."})[lang()]||"Choose the length of your practice session.";
    const sizeWords=({fr:["Rapide","Classique","Intensif","Complet"],en:["Quick","Standard","Intensive","Complete"],vi:["Nhanh","Tiêu chuẩn","Chuyên sâu","Toàn bộ"],"zh-CN":["快速","标准","强化","完整"],"zh-TW":["快速","標準","強化","完整"],ko:["빠르게","기본","집중","전체"],es:["Rápida","Normal","Intensiva","Completa"],it:["Breve","Standard","Intensiva","Completa"],ne:["छोटो","सामान्य","गहन","पूरा"],my:["တိုတောင်း","ပုံမှန်","အထူး","အပြည့်"],be:["Кароткая","Звычайная","Інтэнсіўная","Поўная"]})[lang()]||["Quick","Standard","Intensive","Complete"];
    ["n3-size-short","n3-size-standard","n3-size-long","n3-size-full"].forEach((id,i)=>{const el=$(id);if(el)el.textContent=sizeWords[i];});
    const sizeLabel=$("n3-session-size-label");if(sizeLabel)sizeLabel.textContent=({fr:"QUESTIONS PAR SESSION",en:"QUESTIONS PER SESSION",vi:"SỐ CÂU MỖI LƯỢT","zh-CN":"每次测验题数","zh-TW":"每次測驗題數",ko:"세션당 문제 수",es:"PREGUNTAS POR SESIÓN",it:"DOMANDE PER SESSIONE",ne:"प्रति सत्र प्रश्न",my:"တစ်ကြိမ်လျှင် မေးခွန်း",be:"ПЫТАННІ ЗА СЕСІЮ"})[lang()]||"QUESTIONS PER SESSION";
    const quizBack=$("n3-quiz-back");if(quizBack)quizBack.textContent=t.backChapters;
    const next=$("n3-question-next");if(next&&!selected)next.textContent=index===sessionQuestions.length-1?t.results:t.next;
    const resultKicker=$("screen-n3-result")?.querySelector(".n3-result-hero .n3-world-kicker");if(resultKicker)resultKicker.textContent=t.finishedKicker;
    const resultTitle=$("screen-n3-result")?.querySelector(".n3-result-hero h1");if(resultTitle)resultTitle.textContent=t.finished;
    const review=$("screen-n3-result")?.querySelector(".n3-result-panel h2");if(review)review.textContent=t.review;
    const retry=$("n3-result-retry");if(retry)retry.textContent=t.retry;
    const resultBack=$("n3-result-back");if(resultBack)resultBack.textContent=t.backWorld;
    renderSelection();
  }
  function renderSelection(){
    const grid=$("n3-chapter-grid");if(!grid)return;
    const t=tr();
    grid.querySelectorAll("[data-n3-block]").forEach(card=>{
      const id=card.dataset.n3Block,active=n3SelectedBlocks.has(id),number=Number(id)-1;
      card.classList.toggle("selected",active);card.setAttribute("aria-pressed",String(active));
      const mark=card.querySelector(".n3-card-check");if(mark)mark.textContent=active?"✓":"＋";
      const count=data.questions.filter(q=>!q.reviewRequired&&(q.blocks||[q.block]).includes(id)).length;
      const points=data.blocks?.[id]?.points||[];
      const panel=card.parentElement?.querySelector("[data-n3-points-panel]");
      if(panel){panel.innerHTML="<ul>"+points.map(point=>"<li>"+String(point).replace(/[&<>\"\']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","\'":"&#39;"}[char]))+"</li>").join("")+"</ul>";}
      const strong=card.querySelector("strong");if(strong)strong.textContent=blockLabel(id);
      const small=card.querySelector("small");if(small)small.textContent=active?count+" "+t.available:(id==="J"?t.doors[8]:t.doors[number]);
    });
    const count=n3SelectedBlocks.size;
    $("n3-selected-count").textContent=String(count);
    $("n3-selection-hint").textContent=count?count+" "+t.selected+" · "+Array.from(n3SelectedBlocks).map(blockLabel).join(" · "):t.emptyHint;
    const start=$("n3-start-test");start.disabled=count===0;
    document.querySelectorAll("[data-n3-size]").forEach(button=>{const active=Number(button.dataset.n3Size)===n3QuestionCount;button.classList.toggle("selected",active);button.setAttribute("aria-pressed",String(active));});
    start.innerHTML=count?questionCountText(t.start)+' <span>→</span>':t.chooseBlock+' <span>→</span>';
    const note=document.querySelector(".n3-world-note p");
    if(note){const pending=data.questions.filter(q=>q.reviewRequired).length;note.textContent=questionCountText(t.note)+(pending?" "+pending+t.pending:"");}
    const noteBadge=document.querySelector(".n3-world-note > span");if(noteBadge)noteBadge.setAttribute("aria-label",t.heldNote);
  }
  function toggleBlock(id){if(n3SelectedBlocks.has(id))n3SelectedBlocks.delete(id);else n3SelectedBlocks.add(id);renderSelection();}
  $("n3-chapter-grid")?.addEventListener("click",event=>{const info=event.target.closest("[data-n3-points-toggle]");if(!info)return;event.stopPropagation();const wrapper=info.closest(".n3-chapter-preview-wrap"),panel=wrapper?.querySelector("[data-n3-points-panel]"),willOpen=panel?.hidden;document.querySelectorAll("[data-n3-points-panel]").forEach(item=>item.hidden=true);if(panel)panel.hidden=!willOpen;});
  document.addEventListener("click",event=>{if(!event.target.closest(".n3-chapter-preview-wrap"))document.querySelectorAll("#n3-chapter-grid [data-n3-points-panel]").forEach(item=>item.hidden=true);});
  function saveSession(completed){
    if(!sessionId||!sessionStartedAt)return;
    let stats={};try{stats=JSON.parse(localStorage.getItem(STORE)||"{}");}catch(error){}
    const answered={};answers.forEach((entry,position)=>{if(entry)answered[position]=entry.choice;});
    const score=answers.filter(entry=>entry&&entry.correct).length;
    const record={id:sessionId,startedAt:sessionStartedAt,updatedAt:new Date().toISOString(),completedAt:completed?new Date().toISOString():null,completed:!!completed,blocks:lastBlocks.slice(),score,total:sessionQuestions.length,errors:sessionQuestions.filter((q,i)=>answers[i]&&!answers[i].correct).length,questions:sessionQuestions.map(q=>({...q,_sourceSubject:"n3-grammar"})),answers:answered};
    stats.sessions=Array.isArray(stats.sessions)?stats.sessions:[];
    const oldIndex=stats.sessions.findIndex(item=>item.id===sessionId);
    if(oldIndex>=0)stats.sessions[oldIndex]=record;else stats.sessions.unshift(record);
    // Keep the complete session history: the personal mistake notebook depends on it.
    try{localStorage.setItem(STORE,JSON.stringify(stats));}catch(error){console.warn("[N3 session history]",error);}
    window.dispatchEvent(new CustomEvent("n3-study-session-saved",{detail:record}));
    const sync=window.collectiveSync;
    if(sync)Promise.resolve().then(async ()=>{
      for(const [position,choice] of Object.entries(answered)){const syncKey=sessionId+":"+position;if(syncedAnswers.has(syncKey))continue;const q=sessionQuestions[Number(position)];if(q&&await sync.recordAnswer(q,choice,{sessionId,subjectId:"n3-grammar"}))syncedAnswers.add(syncKey);}
      if(completed&&!syncedSessions.has(sessionId)&&await sync.recordSession({sessionId,subjectId:"n3-grammar"},{answered:Object.keys(answered).length,score}))syncedSessions.add(sessionId);
    }).catch(error=>console.warn("[N3 collective sync]",error));
    return record;
  }
  async function startSession(){
    if(!n3SelectedBlocks.size||n3Starting)return;
    n3Starting=true;
    try{
      try{await ensureCanonicalN3Consumer();}catch(error){console.warn("[KOToba-01 N3 canonical fallback]",error);}
      lastBlocks=Array.from(n3SelectedBlocks);
      const pool=data.questions.filter(q=>!q.reviewRequired&&(q.blocks||[q.block]).some(id=>n3SelectedBlocks.has(id)));
      if(pool.length<n3QuestionCount){$("n3-selection-hint").textContent=questionCountText(tr().tooFew);return;}
      const canonicalPool=pool.map(q=>{try{return projectCanonicalN3Question(q);}catch(error){console.warn("[KOToba-01 N3 question fallback]",q.id,error);return {...q};}});
      const balancedPool=canonicalPool.map(q=>{const copy={...q,_sourceSubject:"n3-grammar"};if(copy.source!=="new")return copy;const order=shuffle(copy.choices.map((_,i)=>i));return {...copy,choices:order.map(i=>copy.choices[i]),answer:order.indexOf(copy.answer)};});
      const selectedPool=typeof window.studyQuestionSelection?.selectQuestions==="function"
        ?window.studyQuestionSelection.selectQuestions(balancedPool,"n3-grammar",n3QuestionCount)
        :shuffle(uniqueSessionQuestions(balancedPool)).slice(0,n3QuestionCount);
      sessionQuestions=uniqueSessionQuestions(selectedPool);index=0;answers=[];selected=false;avatarTracker?.reset();
      sessionId="n3-session-"+Date.now()+"-"+Math.random().toString(36).slice(2,8);sessionStartedAt=new Date().toISOString();
      saveSession(false);renderQuestion();screen("n3-quiz");
    }finally{n3Starting=false;}
  }
  async function resumeSession(id){
    let history=[];try{history=JSON.parse(localStorage.getItem(STORE)||"{}").sessions||[];}catch(error){}
    const record=history.find(item=>item.id===id);if(!record||!Array.isArray(record.questions))return false;
    try{await ensureCanonicalN3Consumer();}catch(error){console.warn("[KOToba-01 N3 resume fallback]",error);}
    sessionId=record.id;sessionStartedAt=record.startedAt;lastBlocks=record.blocks||[];
    const resumedQuestions=record.questions.map(q=>{try{return {...projectCanonicalN3Question(q),_sourceSubject:"n3-grammar"};}catch(error){console.warn("[KOToba-01 N3 saved question fallback]",q.id,error);return {...q,_sourceSubject:"n3-grammar"};}});
    const resumedAnswers=resumedQuestions.map((question,position)=>Object.prototype.hasOwnProperty.call(record.answers||{},position)?{choice:Number(record.answers[position]),correct:Number(record.answers[position])===Number(question.answer)}:null);
    const uniqueResumed=uniqueSessionEntries(resumedQuestions,resumedAnswers);
    let resumedWrongStreak=0;
    for(let i=uniqueResumed.length-1;i>=0&&uniqueResumed[i].answer;i--){if(uniqueResumed[i].answer.correct)break;resumedWrongStreak++;}
    avatarTracker?.reset(resumedWrongStreak);
    sessionQuestions=uniqueResumed.map(entry=>entry.question);answers=uniqueResumed.map(entry=>entry.answer);
    index=answers.findIndex(entry=>!entry);if(index<0){finishSession();return true;}
    selected=false;renderQuestion();screen("n3-quiz");return true;
  }
  const REPORT_COPY={
    fr:{label:"Signaler un problème",prompt:"Décris le problème rencontré dans cette question :",ok:"Signalement envoyé. Merci !",fail:"Impossible d’envoyer le signalement. Réessaie plus tard."},
    en:{label:"Report a problem",prompt:"Describe the problem with this question:",ok:"Report sent. Thank you!",fail:"Could not send the report. Please try again later."},
    vi:{label:"Báo lỗi câu hỏi",prompt:"Hãy mô tả vấn đề bạn gặp phải trong câu hỏi này:",ok:"Đã gửi báo cáo. Cảm ơn bạn!",fail:"Không thể gửi báo cáo. Vui lòng thử lại sau."},
    "zh-CN":{label:"报告题目问题",prompt:"请描述这道题存在的问题：",ok:"问题已提交，感谢反馈！",fail:"提交失败，请稍后重试。"},
    "zh-TW":{label:"回報題目問題",prompt:"請描述這道題目的問題：",ok:"問題已送出，感謝回報！",fail:"無法送出，請稍後再試。"},
    ko:{label:"문항 오류 신고",prompt:"이 문항의 문제를 설명해 주세요:",ok:"신고가 접수되었습니다. 감사합니다!",fail:"신고를 전송하지 못했습니다. 나중에 다시 시도해 주세요."},
    es:{label:"Informar de un problema",prompt:"Describe el problema de esta pregunta:",ok:"Informe enviado. ¡Gracias!",fail:"No se pudo enviar. Inténtalo más tarde."},
    it:{label:"Segnala un problema",prompt:"Descrivi il problema di questa domanda:",ok:"Segnalazione inviata. Grazie!",fail:"Invio non riuscito. Riprova più tardi."},
    ne:{label:"प्रश्नको समस्या रिपोर्ट गर्नुहोस्",prompt:"यस प्रश्नमा भएको समस्या वर्णन गर्नुहोस्:",ok:"रिपोर्ट पठाइयो। धन्यवाद!",fail:"रिपोर्ट पठाउन सकिएन। पछि फेरि प्रयास गर्नुहोस्।"},
    my:{label:"မေးခွန်းပြဿနာကို တိုင်ကြားရန်",prompt:"ဤမေးခွန်းတွင် တွေ့ရသော ပြဿနာကို ဖော်ပြပါ။",ok:"တိုင်ကြားချက် ပေးပို့ပြီးပါပြီ။ ကျေးဇူးတင်ပါသည်။",fail:"မပို့နိုင်ပါ။ နောက်မှ ထပ်ကြိုးစားပါ။"},
    be:{label:"Паведаміць пра праблему",prompt:"Апішы праблему ў гэтым пытанні:",ok:"Паведамленне адпраўлена. Дзякуй!",fail:"Не ўдалося адправіць. Паспрабуй пазней."}
  };
  function reportN3Question(){
    const q=sessionQuestions[index];if(!q)return;
    const copy=REPORT_COPY[lang()]||REPORT_COPY.en;
    const details=window.prompt(copy.prompt);if(details===null)return;
    if(!details.trim()){window.alert(copy.prompt);return;}
    const button=$("n3-report-question-btn");if(button)button.disabled=true;
    const selectedAnswer=answers[index];
    const payload={
      subject_id:"n3-grammar",
      question_key:q.id||("n3:"+String(q.block||"")+":"+index+":"+String(q.prompt||"").slice(0,80)),
      question_prompt:q.prompt||"",
      question_choices:q.choices||[],
      correct_answer:q.choices?.[q.answer]??"",
      selected_answer:!selectedAnswer?"":(selectedAnswer.choice===undefined?"":(q.choices?.[selectedAnswer.choice]??"")),
      translation:q.translation||"",
      language:lang(),
      question_number:index+1,
      session_id:sessionId||"",
      issue_details:details.trim(),
      browser_info:navigator.userAgent||""
    };
    Promise.resolve(window.collectiveSync?.reportQuestion?.(payload)).then(ok=>window.alert(ok?copy.ok:copy.fail)).catch(()=>window.alert(copy.fail)).finally(()=>{if(button)button.disabled=false;});
  }
  function localizedExplanation(q){const selected=lang();if(selected==="fr")return q.explanation;return q.explanations?.[selected]||window.N3_GENERATED_EXPLANATIONS_I18N?.[q.explanation]?.[selected]||tr().chapterExplanations[q.block]||tr().genericExplanation;}
  function splitN3Explanation(q){
    const value=localizedExplanation(q).trim();
    if(q.source==="new"){
      const colon=value.indexOf(":");
      if(colon>0){
        const left=value.slice(0,colon).trim(),right=value.slice(colon+1).trim();
        const leftDefines=/\b(indique|exprime|marque|décrit|permet|présente|signifie|nie|insiste|introduit|reprend|peut|correspond|oppose|relie)\b/i.test(left);
        return leftDefines?{rule:left+".",context:right}:{rule:right,context:""};
      }
    }
    const parts=value.match(/^(.+?[.!?。！？])(?:\s+|$)([\s\S]*)$/);
    if(parts&&parts[2].trim())return {rule:parts[1].trim(),context:parts[2].trim()};
    return {rule:value,context:""};
  }
  function appendFeedbackSection(parent,label,value){
    const section=document.createElement("section");section.className="n3-feedback-section";
    const heading=document.createElement("strong");heading.textContent=label;
    const content=document.createElement("p");content.textContent=value;
    section.append(heading,content);parent.appendChild(section);
  }
  const REVIEW_LOCATION_LABEL={fr:"À réviser dans",en:"Review in",vi:"Ôn tập tại","zh-CN":"复习位置","zh-TW":"複習位置",ko:"복습 위치",es:"Repasar en",it:"Ripassa in",ne:"पुनरावृत्ति गर्ने स्थान",my:"ပြန်လည်လေ့လာရန်",be:"Паўтарыць у"};
  function questionReviewLocation(q){
    const block=String(q.block||"");
    const parts=["文法N3"];
    if(block)parts.push(blockLabel(block));
    const subtopic=String(q.grammarName||q.grammar||"").trim();
    if(subtopic)parts.push(subtopic);
    return parts.join(" · ");
  }
  function appendQuestionFeedback(parent,q){
    const t=tr(),locale=lang(),parts=splitN3Explanation(q);
    const translation=q.promptTranslations?.[locale]||"";
    const grammarRule=q.ruleTranslations?.[locale]||parts.rule||t.genericExplanation;
    appendFeedbackSection(parent,t.sentenceTranslation,translation||t.translationPending);
    appendFeedbackSection(parent,t.grammarRule,grammarRule);
    appendFeedbackSection(parent,REVIEW_LOCATION_LABEL[locale]||REVIEW_LOCATION_LABEL.en,questionReviewLocation(q));
  }
  function renderQuestion(){
    window.dispatchEvent(new CustomEvent("kimatsu:avatar-question-started"));
    const q=sessionQuestions[index],total=sessionQuestions.length,t=tr();
    if(window.questionLists){
      window.questionLists.setCurrent("n3",{
        key:"n3-grammar:"+(q.id||q.prompt||index),
        subject:"n3-grammar",
        prompt:q.prompt||"",
        choices:Array.isArray(q.choices)?q.choices:[],
        correctAnswer:q.choices?.[q.answer]??q.answer??"",
        translation:q.promptTranslations?.[lang()]||"",
        explanation:q.ruleTranslations?.[lang()]||q.rule||""
      });
      window.questionLists.updateActionButtons(lang());
    }
    $("n3-quiz-progress").textContent=String(index+1).padStart(2,"0")+" / "+total;
    $("n3-quiz-progress-fill").style.width=((index/total)*100)+"%";
    $("n3-question-block").textContent=blockLabel(q.block);
    $("n3-question-origin").textContent=q.source==="manual"?t.manual:t.new;
    const reportButton=$("n3-report-question-btn");if(reportButton){const reportCopy=REPORT_COPY[lang()]||REPORT_COPY.en;reportButton.title=reportCopy.label;reportButton.setAttribute("aria-label",reportCopy.label);reportButton.disabled=false;}
    const prompt=$("n3-question-prompt");if(prompt){prompt.dataset.canonicalQuestionId=q._canonicalQuestionId||"";const protectedTerms=[...(q.choices||[]),q.answer,q.term,q.word,q.grammar,q.grammarName,q.rule].filter(Boolean);prompt.innerHTML=window.contextualDictionary?window.contextualDictionary.render(q.prompt,{excludeTerms:protectedTerms}):q.prompt;}
    $("n3-question-feedback").classList.add("hidden");
    const next=$("n3-question-next");next.disabled=true;next.textContent=index===total-1?t.results:t.next;
    const choices=$("n3-question-choices");choices.innerHTML="";
    q.choices.forEach((choice,i)=>{
      const button=document.createElement("button");button.type="button";button.className="n3-answer-option";
      const letter=document.createElement("span");letter.className="n3-answer-letter";letter.textContent=String.fromCharCode(65+i);
      const label=document.createElement("span");label.textContent=choice;
      button.append(letter,label);button.addEventListener("click",()=>chooseAnswer(i));choices.appendChild(button);
    });
  }
  function chooseAnswer(choiceIndex){
    if(selected)return;selected=true;
    const q=sessionQuestions[index],correct=choiceIndex===q.answer,t=tr();
    answers[index]={choice:choiceIndex,correct};
    saveSession(false);
    avatarTracker?.answer(correct,correct?"correct":"incorrect");
    if(window.studyQuestionSelection?.recordAttempt)window.studyQuestionSelection.recordAttempt(q,"n3-grammar",correct);
    const options=$("n3-question-choices").querySelectorAll("button");
    options.forEach((button,i)=>{button.disabled=true;if(i===q.answer)button.classList.add("is-correct");else if(i===choiceIndex)button.classList.add("is-wrong");});
    const feedback=$("n3-question-feedback");feedback.className="n3-question-feedback "+(correct?"feedback-correct":"feedback-wrong");
    const title=document.createElement("strong");title.textContent=correct?"正解 · "+t.correct:"不正解 · "+t.incorrect;
    const answer=document.createElement("p");answer.className="n3-feedback-answer";answer.textContent=t.answer+q.choices[q.answer];
    feedback.replaceChildren(title,answer);appendQuestionFeedback(feedback,q);feedback.classList.remove("hidden");
    $("n3-question-next").disabled=false;
    try{const stats=JSON.parse(localStorage.getItem(STORE)||"{}");stats.attempts=stats.attempts||{};const entry=stats.attempts[q.id]||{seen:0,correct:0,incorrect:0};entry.seen++;if(correct)entry.correct++;else entry.incorrect++;entry.lastCorrect=correct;entry.updatedAt=Date.now();stats.attempts[q.id]=entry;localStorage.setItem(STORE,JSON.stringify(stats));}catch(error){console.warn("[N3 study history]",error);}
  }
  function nextQuestion(){if(!selected)return;if(index<sessionQuestions.length-1){index++;selected=false;renderQuestion();}else finishSession();}
  function finishSession(){
    avatarTracker?.complete();
    const t=tr(),score=answers.filter(a=>a&&a.correct).length;
    const mistakes=sessionQuestions.map((q,i)=>({q,a:answers[i]})).filter(item=>!item.a.correct);
    $("n3-quiz-progress-fill").style.width="100%";
    $("n3-result-score").textContent=score+" / "+sessionQuestions.length;
    $("n3-result-message").textContent=score===sessionQuestions.length?t.excellent:score>=Math.ceil(sessionQuestions.length*0.72)?t.veryGood:t.keepGoing;
    const list=$("n3-result-mistakes");list.innerHTML="";
    if(!mistakes.length){const p=document.createElement("p");p.textContent=t.none;list.appendChild(p);}
    mistakes.forEach(({q,a})=>{
      const card=document.createElement("article");card.className="n3-mistake-item";
      const prompt=document.createElement("strong");prompt.textContent=q.prompt;
      const chosen=document.createElement("p");chosen.textContent=t.yourAnswer+q.choices[a.choice];
      const correct=document.createElement("p");correct.textContent=t.rightAnswer+q.choices[q.answer];
      const details=document.createElement("div");details.className="n3-result-feedback";
      appendQuestionFeedback(details,q);
      card.append(prompt,chosen,correct,details);list.appendChild(card);
    });
    saveSession(true);
    screen("n3-result");
  }
  function backToWorld(){screen("n3-world");renderSelection();}
  $("n3-report-question-btn")?.addEventListener("click",reportN3Question);
  $("n3-start-test")?.addEventListener("click",startSession);
  document.querySelectorAll("[data-n3-size]").forEach(button=>button.addEventListener("click",()=>{const value=Number(button.dataset.n3Size);if([25,50,75,100].includes(value)){n3QuestionCount=value;translate();renderSelection();}}));
  $("n3-question-next")?.addEventListener("click",nextQuestion);
  $("n3-quiz-back")?.addEventListener("click",backToWorld);
  $("n3-result-back")?.addEventListener("click",backToWorld);
  $("n3-result-retry")?.addEventListener("click",startSession);
  window.N3Study={renderSelection,toggleBlock,startSession,resumeSession,translate,saveCurrentSession:()=>saveSession(false),getCurrentSessionId:()=>sessionId};
  window.addEventListener("app-update-before-reload",()=>{if(sessionId&&document.getElementById("screen-n3-quiz")?.classList.contains("active")){saveSession(false);try{sessionStorage.setItem("akamonkai-update-resume",JSON.stringify({kind:"n3",id:sessionId}));}catch(error){console.warn("[UPDATE-01] Could not save the active N3 session",error);}}});
  translate();
})();