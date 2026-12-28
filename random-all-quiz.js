"use strict";
(() => {
  const $ = id => document.getElementById(id);
  const copy = {
    fr:{kicker:"LUCKY MIX · ぜんぶランダム",title:"Le grand mélange",lead:"Toutes les matières dans un seul défi surprise !",label:"Combien de questions ?",hint:"Un nouveau tirage à chaque partie.",start:"Lancer le défi",note:"Questions mélangées de toutes les matières",notEnough:"Seules {n} questions sont disponibles pour le moment.",unavailable:"Impossible de démarrer le quiz pour le moment."},
    en:{kicker:"LUCKY MIX · ぜんぶランダム",title:"The big mix",lead:"Every subject in one happy surprise challenge!",label:"How many questions?",hint:"A fresh draw every time.",start:"Start the challenge",note:"Questions mixed from every subject",notEnough:"Only {n} questions are currently available.",unavailable:"The quiz could not be started. Please try again."},
    vi:{kicker:"LUCKY MIX · ぜんぶランダム",title:"Thử thách trộn ngẫu nhiên",lead:"Tất cả môn học trong một thử thách bất ngờ!",label:"Bạn muốn bao nhiêu câu?",hint:"Mỗi lần chơi là một lượt chọn mới.",start:"Bắt đầu thử thách",note:"Câu hỏi được trộn từ mọi môn",notEnough:"Hiện chỉ có {n} câu hỏi khả dụng.",unavailable:"Không thể bắt đầu bài kiểm tra lúc này. Vui lòng thử lại."},
    "zh-CN":{kicker:"LUCKY MIX · ぜんぶランダム",title:"随机大混合",lead:"所有科目合在一起，开启惊喜挑战！",label:"想做多少道题？",hint:"每次都会重新随机抽题。",start:"开始挑战",note:"题目来自所有科目",notEnough:"目前只有 {n} 道题可用。",unavailable:"暂时无法开始测验，请重试。"},
    "zh-TW":{kicker:"LUCKY MIX · ぜんぶランダム",title:"隨機大混合",lead:"所有科目一起來，開啟驚喜挑戰！",label:"想做幾題？",hint:"每次都會重新隨機抽題。",start:"開始挑戰",note:"題目來自所有科目",notEnough:"目前只有 {n} 題可用。",unavailable:"目前無法開始測驗，請稍後再試。"},
    ko:{kicker:"LUCKY MIX · ぜんぶランダム",title:"랜덤 믹스 챌린지",lead:"모든 과목을 한 번에 즐기는 깜짝 도전!",label:"몇 문제를 풀까요?",hint:"시작할 때마다 새롭게 뽑아요.",start:"도전 시작",note:"모든 과목에서 무작위 출제",notEnough:"현재 사용할 수 있는 문제는 {n}개뿐입니다.",unavailable:"퀴즈를 시작할 수 없습니다. 다시 시도해 주세요."},
    es:{kicker:"LUCKY MIX · ぜんぶランダム",title:"La gran mezcla",lead:"¡Todas las materias en un reto sorpresa!",label:"¿Cuántas preguntas?",hint:"Una selección nueva cada vez.",start:"Empezar el reto",note:"Preguntas mezcladas de todas las materias",notEnough:"Por ahora solo hay {n} preguntas disponibles.",unavailable:"No se pudo iniciar el cuestionario. Inténtalo de nuevo."},
    it:{kicker:"LUCKY MIX · ぜんぶランダム",title:"Il grande mix",lead:"Tutte le materie in una sfida a sorpresa!",label:"Quante domande?",hint:"Una nuova selezione ogni volta.",start:"Inizia la sfida",note:"Domande mescolate da tutte le materie",notEnough:"Al momento sono disponibili solo {n} domande.",unavailable:"Impossibile avviare il quiz. Riprova."},
    ne:{kicker:"LUCKY MIX · ぜんぶランダム",title:"र्‍यान्डम मिक्स चुनौती",lead:"सबै विषय एकै रमाइलो चुनौतीमा!",label:"कति प्रश्न चाहनुहुन्छ?",hint:"हरेक पटक नयाँ प्रश्न छनोट हुन्छ।",start:"चुनौती सुरु गर्नुहोस्",note:"सबै विषयबाट मिसाइएका प्रश्नहरू",notEnough:"अहिले {n} वटा प्रश्न मात्र उपलब्ध छन्।",unavailable:"अहिले क्विज सुरु गर्न सकिएन। फेरि प्रयास गर्नुहोस्।"},
    my:{kicker:"LUCKY MIX · ぜんぶランダム",title:"ကျပန်း မစ်စ် စိန်ခေါ်မှု",lead:"ဘာသာရပ်အားလုံးကို စိန်ခေါ်မှုတစ်ခုထဲမှာ!",label:"မေးခွန်း ဘယ်နှခု?",hint:"တစ်ကြိမ်စီမှာ အသစ်ပြန်ရွေးပါတယ်။",start:"စိန်ခေါ်မှု စတင်ရန်",note:"ဘာသာရပ်အားလုံးမှ မေးခွန်းများ",notEnough:"လက်ရှိတွင် မေးခွန်း {n} ခုသာ ရရှိနိုင်ပါသည်။",unavailable:"မေးခွန်းဖြေဆိုမှုကို စတင်၍မရပါ။ ထပ်မံကြိုးစားပါ။"},
    be:{kicker:"LUCKY MIX · ぜんぶランダム",title:"Вялікая выпадковая сумесь",lead:"Усе прадметы ў адным сюрпрызным заданні!",label:"Колькі пытанняў?",hint:"Кожны раз — новая выбарка.",start:"Пачаць заданне",note:"Пытанні з усіх прадметаў",notEnough:"Зараз даступна толькі {n} пытанняў.",unavailable:"Не ўдалося пачаць тэст. Паспрабуй яшчэ раз."}
  };
  let count = 30;
  const shuffle = list => {
    const result = list.slice();
    for(let i=result.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[result[i],result[j]]=[result[j],result[i]];}
    return result;
  };
  function language(){
    const supported=new Set(Object.keys(copy));
    try{
      const saved=localStorage.getItem("shinkanzenN2Language");
      if(saved&&supported.has(saved))return saved;
    }catch(error){}
    const locale=(navigator.languages&&navigator.languages[0])||navigator.language||"en";
    const normalized=String(locale).toLowerCase();
    if(normalized.startsWith("zh"))return /tw|hk|mo|hant/.test(normalized)?"zh-TW":"zh-CN";
    if(normalized.startsWith("vi"))return "vi";
    if(normalized.startsWith("ko"))return "ko";
    if(normalized.startsWith("es"))return "es";
    if(normalized.startsWith("it"))return "it";
    if(normalized.startsWith("ne"))return "ne";
    if(normalized.startsWith("my"))return "my";
    if(normalized.startsWith("be"))return "be";
    if(normalized.startsWith("fr"))return "fr";
    return "en";
  }
  function tr(){return copy[language()]||{};}
  function updateLabels(){
    const c=tr();
    ["kicker","title","lead","label","hint","start","note"].forEach(key=>{
      const el=$("random-all-"+key);if(el)el.textContent=c[key];
    });
    document.querySelectorAll("[data-random-count]").forEach(button=>{
      button.setAttribute("aria-pressed",String(Number(button.dataset.randomCount)===count));
      button.classList.toggle("is-selected",Number(button.dataset.randomCount)===count);
    });
  }
  function choicesWithAnswer(correct, distractors, seed){
    const candidates=shuffle([...new Set(distractors.filter(x=>x&&x!==correct).map(String))]).slice(0,3);
    if(candidates.length<3)return null;
    const list=shuffle([...candidates,String(correct)]);
    return {choices:list,answer:list.indexOf(String(correct))};
  }
  const SMALL_KANA=new Set(Array.from("ゃゅょぁぃぅぇぉゎ"));
  const LOOKALIKE_KANJI_GROUPS=["未末","土士","待持","口日目","右石","休体","友反","千干","牛午","大太犬","貝見","己已巳","晴清精","問間"];
  function okuriganaSuffix(word){
    const normalized=String(word||"").replace(/〜/g,"").replace(/（お）|\(お\)/g,"");
    return (normalized.match(/[ぁ-ゖー]+$/u)||[""])[0];
  }
  function moraUnits(value){
    const chars=Array.from(String(value||""));
    const units=[];
    for(let i=0;i<chars.length;i++){
      if(SMALL_KANA.has(chars[i])&&units.length)units[units.length-1]+=chars[i];
      else units.push(chars[i]);
    }
    return units;
  }
  function editDistance(left,right){
    const a=moraUnits(left),b=moraUnits(right);
    let previous=Array.from({length:b.length+1},(_,i)=>i);
    for(let i=1;i<=a.length;i++){
      const current=[i];
      for(let j=1;j<=b.length;j++)current[j]=Math.min(current[j-1]+1,previous[j]+1,previous[j-1]+(a[i-1]===b[j-1]?0:1));
      previous=current;
    }
    return previous[b.length];
  }
  function sharesLookalikeKanji(targetWord,candidateWord){
    const target=Array.from(String(targetWord||"")).filter(char=>/[一-龯々]/u.test(char));
    const candidate=new Set(Array.from(String(candidateWord||"")).filter(char=>/[一-龯々]/u.test(char)));
    return LOOKALIKE_KANJI_GROUPS.some(group=>Array.from(group).some(char=>target.includes(char))&&Array.from(group).some(char=>candidate.has(char)));
  }
  function kanjiReadingChoices(word,correct,pool,kanji){
    const answer=String(correct||"").normalize("NFKC");
    const suffix=okuriganaSuffix(word);
    const suffixUnits=moraUnits(suffix).length;
    const candidates=new Map();
    (Array.isArray(pool)?pool:[]).forEach(item=>{
      const candidateWord=String(item&&item.word||"");
      const reading=String(item&&item.reading||"").normalize("NFKC");
      if(!candidateWord||!reading||reading===answer||candidateWord===word)return;
      if(suffix){
        const candidateSuffix=okuriganaSuffix(candidateWord);
        if(candidateSuffix!==suffix||!reading.endsWith(suffix))return;
        if(moraUnits(reading).length<=suffixUnits)return;
      }
      if(!suffix&&reading===answer)return;
      const key=reading;
      if(!candidates.has(key))candidates.set(key,{word:candidateWord,reading,kanji:String(item.kanji||"")});
    });
    const answerBase=suffix&&answer.endsWith(suffix)?answer.slice(0,-suffix.length):answer;
    const ranked=Array.from(candidates.values()).map(item=>{
      const candidateBase=suffix?item.reading.slice(0,-suffix.length):item.reading;
      const distance=editDistance(answerBase,candidateBase);
      const lengthGap=Math.abs(moraUnits(answerBase).length-moraUnits(candidateBase).length);
      const sameKanji=!!(kanji&&item.kanji&&String(kanji)===item.kanji);
      const lookalike=sharesLookalikeKanji(word,item.word);
      const sameStart=!!(moraUnits(answerBase)[0]&&moraUnits(answerBase)[0]===moraUnits(candidateBase)[0]);
      return {...item,score:(sameKanji?-5:0)+(lookalike?-3:0)+distance*3+lengthGap*2+(sameStart?0:1)};
    }).sort((a,b)=>a.score-b.score||a.reading.localeCompare(b.reading,"ja"));
    if(ranked.length<3)return null;
    const shortlist=ranked.slice(0,Math.min(12,ranked.length));
    const distractors=shuffle(shortlist).slice(0,3).map(item=>item.reading);
    const choices=shuffle([...distractors,answer]);
    return {choices,answer:choices.indexOf(answer)};
  }
  function activeCourseTwo(){
    return localStorage.getItem("kimatsu-active-course")==="2"||window.KIMATSU_ACTIVE_COURSE==="2";
  }
  function activeSubjectOrder(){
    return activeCourseTwo()?["文法N2","テーマ別","漢字"]:SUBJECT_ORDER;
  }
  function collectQuestions(){
    const courseTwo=activeCourseTwo();
    const out=[],seen=new Set();
    function add(q){
      if(!q||!q.prompt||!Array.isArray(q.choices)||q.choices.length!==4||!Number.isInteger(q.answer)||q.answer<0||q.answer>3)return;
      const key=window.studyQuestionSelection?.questionKey(q)||String(q.prompt).normalize("NFKC").replace(/\\s+/g," ").trim()+"|"+String(q.answer);
      if(seen.has(key))return;seen.add(key);
      out.push({...q,choices:q.choices.map(String),_sourceSubject:q._sourceSubject||"grammar",_randomSubject:q._randomSubject||"文法N2"});
    }
    const n2=window.GRAMMAR_QUIZ_DATA?.questions||[];
    n2.forEach((q,i)=>add({...q,id:"mix-n2-"+(q.id||i),_sourceSubject:"grammar",_randomSubject:"文法N2",_randomChapter:q.ch||q.chapter||null}));
    if(!courseTwo){
      const n3=window.N3_QUIZ_DATA?.questions||[];
      n3.forEach((q,i)=>add({...q,id:"mix-n3-"+(q.id||i),_canonicalSourceId:q.id||null,_sourceSubject:"n3",_randomSubject:"文法N3",_randomChapter:q.block||q.ch||q.chapter||null,kind:q.kind||"blank"}));
      const vocab=window.VOCABULARY_QUIZ_DATA?.questions||[];
      vocab.forEach((q,i)=>add({...q,id:"mix-vocab-"+(q.id||i),_canonicalSourceId:q.id||null,_sourceSubject:"vocabulary",_randomSubject:"語彙",_randomChapter:q.week?{week:q.week,day:q.day||null}:null}));
    }

    let themeKanjiPool=[];
    if(courseTwo){
      const theme2=window.THEME_BETSU_CHUUKYU2_DATA;
      (theme2?.vocabulary_questions||[]).forEach(row=>{
        const keys=Object.keys(row.options||{}).sort(),choices=keys.map(key=>String(row.options[key]));
        const answer=keys.indexOf(String(row.correct_answer));
        if(answer>=0)add({id:"mix-tb2-vocab-"+row.id,prompt:row.question,kind:"blank",choices,answer,_sourceSubject:"theme-betsu-vocab",_randomSubject:"テーマ別",_randomSubcategory:"語彙",_randomChapter:row.chapter||null,_canonicalSourceId:row.id,term:row.vocabulary_item,meaning:row.explanation_fr||"",hint:"テーマ別 · 語彙"});
      });
      (theme2?.questions||[]).forEach(row=>{
        const keys=Object.keys(row.options||{}).sort(),choices=keys.map(key=>String(row.options[key]));
        const answer=keys.indexOf(String(row.correct_answer));
        if(answer>=0)add({id:"mix-tb2-grammar-"+row.id,prompt:row.question,kind:"blank",choices,answer,_sourceSubject:"theme-betsu-grammar",_randomSubject:"テーマ別",_randomSubcategory:"文法",_randomChapter:row.chapter||null,_canonicalSourceId:row.id,grammarName:row.grammar_point,meaning:row.explanation_fr||"",hint:"テーマ別 · 文法"});
      });
      const theme2Kanji=(theme2?.kanji_questions||[]).flatMap(group=>(group.questions||[]).map(question=>({...question,chapter:group.chapter}))).filter(question=>question.type==="kanji_reading");
      themeKanjiPool=theme2Kanji.map(question=>({word:String(question.target||""),reading:String(question.expected_answer||""),kanji:String(question.target||"")}));
      theme2Kanji.forEach((question,index)=>{
        const word=String(question.target||""),reading=String(question.expected_answer||"");
        if(!word||!reading)return;
        const options=kanjiReadingChoices(word,reading,themeKanjiPool);
        if(options)add({id:"mix-tb2-kanji-"+question.id,prompt:"「"+word+"」の読み方は？",kind:"reading",choices:options.choices,answer:options.answer,_sourceSubject:"theme-betsu-kanji",_randomSubject:"テーマ別",_randomSubcategory:"漢字",_randomChapter:question.chapter||null,_canonicalSourceId:question.id,word,hint:"テーマ別 · 漢字"});
      });
    }else{
      const theme=window.THEME_BETSU_DATA;
      const themeVocab=theme?.vocabulary||[];
      const readings=themeVocab.map((row,sourceIndex)=>({chapter:row[0]||null,word:String(row[1]||""),reading:String(row[2]||""),meaning:String(row[3]||""),_canonicalSourceId:"vocabulary-"+row[0]+"-"+(sourceIndex+1)})).filter(row=>row.word&&row.reading);
      readings.forEach((row,i)=>{
        const options=choicesWithAnswer(row.reading,readings.map(x=>x.reading),"theme-vocab");
        if(options)add({id:"mix-theme-vocab-"+i,prompt:"「"+row.word+"」の読み方は？",kind:"reading",choices:options.choices,answer:options.answer,_sourceSubject:"theme-betsu-vocab",_randomSubject:"テーマ別",_randomSubcategory:"語彙",_randomChapter:row.chapter||null,_canonicalSourceId:row._canonicalSourceId,term:row.word,meaning:row.meaning,translation:row.meaning,hint:"テーマ別 · 語彙"});
      });
      const themeKanji=theme?.kanji||[];
      themeKanjiPool=themeKanji.map(row=>({word:String(row[1]||""),reading:String(row[2]||""),kanji:""}));
      themeKanji.forEach((row,i)=>{
        const word=String(row[1]||""),reading=String(row[2]||"");
        if(!word||!reading)return;
        const options=kanjiReadingChoices(word,reading,themeKanjiPool);
        if(options)add({id:"mix-theme-kanji-"+i,prompt:"「"+word+"」の読み方は？",kind:"reading",choices:options.choices,answer:options.answer,_sourceSubject:"theme-betsu-kanji",_randomSubject:"テーマ別",_randomSubcategory:"漢字",_randomChapter:row[0]||null,_canonicalSourceId:"kanji-"+row[0]+"-"+(themeKanji.indexOf(row)+1),word:word,hint:"テーマ別 · 漢字"});
      });
      const grammar=theme?.grammar||[];
      const grammarNames=grammar.map(row=>String(row[1]||"")).filter(Boolean);
      grammar.forEach((row,i)=>{
        const pattern=String(row[1]||""),examples=Array.isArray(row[4])?row[4]:[];
        examples.forEach((example,j)=>{
          const options=choicesWithAnswer(pattern,grammarNames,"theme-grammar");
          if(options)add({id:"mix-theme-grammar-"+i+"-"+j,prompt:"次の文で使われている文型はどれですか？\\n"+String(example),kind:"continuation",choices:options.choices,answer:options.answer,_sourceSubject:"theme-betsu-grammar",_randomSubject:"テーマ別",_randomSubcategory:"文法",_randomChapter:row[0]||null,_canonicalSourceId:"grammar-"+row[0]+"-"+(i+1)+"-example-"+(examples.indexOf(example)+1),meaning:row[2]||"",grammarName:pattern,form:row[3]||"",example:String(example),hint:"テーマ別 · 文法"});
        });
      });
    }
    const kanji=window.KANJI_STUDY_DATA||[];
    const hash64=value=>{let hash=14695981039346656037n;const mask=(1n<<64n)-1n;for(let index=0;index<value.length;index++){hash^=BigInt(value.charCodeAt(index));hash=(hash*1099511628211n)&mask;}return hash.toString(16).padStart(16,"0");};
    const uniqueKanji=[...new Map(kanji.filter(row=>row.word&&row.reading).map(row=>[row.word+"|"+row.reading,row])).values()];
    const kanjiReadingPool=[
      ...uniqueKanji.map(row=>({word:String(row.word),reading:String(row.reading),kanji:String(row.kanji||"")})),
      ...themeKanjiPool
    ];
    uniqueKanji.forEach((row,i)=>{
      const options=kanjiReadingChoices(String(row.word),String(row.reading),kanjiReadingPool,String(row.kanji||""));
      if(options)add({id:"mix-kanji-study-"+i,prompt:"「"+String(row.word)+"」の読み方は？",kind:"reading",choices:options.choices,answer:options.answer,_sourceSubject:"kanji",_randomSubject:"漢字",_randomChapter:row.step||null,_randomNumber:row.number||null,example:row.example||"",term:row.word,word:row.word,kanji:row.kanji||row.word,reading:row.reading,_canonicalSourceId:"legacy-"+hash64(JSON.stringify([row.step,row.number,row.kanji,row.word,row.reading,row.example])),hint:"漢字"});
    });
    return out;
  }
  const SUBJECT_ORDER=["文法N2","文法N3","語彙","テーマ別","漢字"];
  function isReadingQuestion(question){
    return !!question&&(question.kind==="reading"||/読み方は[？?]/.test(String(question.prompt||"")));
  }
  function selectBalancedQuestions(all,limit){
    if(!all.some(question=>question._randomSubject))return null;
    const readingQuestions=all.filter(isReadingQuestion);
    const nonReadingQuestions=all.filter(question=>!isReadingQuestion(question));
    const targetNonReading=Math.min(nonReadingQuestions.length,readingQuestions.length?Math.max(0,limit-1):limit);
    const chosen=[],chosenKeys=new Set();
    const keyOf=question=>window.studyQuestionSelection?.questionKey(question)||String(question.id||question.prompt||"");
    activeSubjectOrder().forEach(subject=>{
      const regular=nonReadingQuestions.filter(question=>question._randomSubject===subject);
      const group=regular.length?regular:readingQuestions.filter(question=>question._randomSubject===subject);
      if(!group.length||chosen.length>=limit)return;
      const candidates=window.studyQuestionSelection?.selectQuestions(group,"random-all",1)||shuffle(group).slice(0,1);
      const picked=candidates.find(question=>!chosenKeys.has(keyOf(question)));
      if(picked){chosen.push(picked);chosenKeys.add(keyOf(picked));}
    });
    const chosenNonReading=chosen.filter(question=>!isReadingQuestion(question)).length;
    const remaining=nonReadingQuestions.filter(question=>!chosenKeys.has(keyOf(question)));
    const slots=Math.max(0,targetNonReading-chosenNonReading);
    const rest=slots?(window.studyQuestionSelection?.selectQuestions(remaining,"random-all",slots)||shuffle(remaining).slice(0,slots)):[];
    const selected=[...chosen,...rest];
    // If the available non-reading pool is smaller than the requested session,
    // fill the remaining slots rather than shortening the quiz.
    const remainingReadings=shuffle(readingQuestions.filter(question=>!chosenKeys.has(keyOf(question))));
    while(selected.length<limit&&remainingReadings.length)selected.push(remainingReadings.shift());
    return shuffle(selected).slice(0,limit);
  }
  function subjectCounts(questions){
    return Object.fromEntries(activeSubjectOrder().map(subject=>[subject,questions.filter(question=>question._randomSubject===subject).length]));
  }
  window.randomAllQuiz={collectQuestions,selectBalancedQuestions,subjectCounts,get subjectOrder(){return activeSubjectOrder().slice();},kanjiReadingChoices,okuriganaSuffix,editDistance,sharesLookalikeKanji,translate:updateLabels};
  function start(){
    const all=collectQuestions();
    if(all.length<count){alert(tr().notEnough.replace("{n}",String(all.length)));return;}
    const chosen=selectBalancedQuestions(all,count)||window.studyQuestionSelection?.selectQuestions(all,"random-all",count)||shuffle(all).slice(0,count);
    const bank={questions:chosen,_randomAll:true};
    window.ACTIVE_QUIZ_DATA=bank;
    if(typeof window.startSession!=="function"){alert(tr().unavailable);return;}
    window.startSession("random-all",chosen.map((_,i)=>i),count);
  }
  $("random-all-counts")?.addEventListener("click",event=>{
    const button=event.target.closest("[data-random-count]");if(!button)return;
    count=Number(button.dataset.randomCount)||30;updateLabels();
  });
  $("random-all-start")?.addEventListener("click",start);
  $("language-select")?.addEventListener("change",updateLabels);
  $("settings-language-select")?.addEventListener("change",updateLabels);
  updateLabels();
})();
