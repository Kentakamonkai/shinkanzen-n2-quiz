/* Tests page progress — counts distinct questions actually answered. */
(() => {
  "use strict";
  const CARD_IDS={n3:"dashboard-n3-open",n2:"dashboard-start",vocab:"dashboard-vocabulary",kanji:"dashboard-kanji",theme:"dashboard-theme-betsu"};
  const normalizeBucket=(subject,question={})=>{
    const id=String(subject||"");
    const source=String(question._sourceSubject||"");
    if(id==="n3-grammar"||source==="n3-grammar")return "n3";
    if(id==="vocabulary"||source==="vocabulary")return "vocab";
    if(id==="kanji"||source==="kanji")return "kanji";
    if(id.startsWith("theme-betsu-")||source.startsWith("theme-betsu-"))return "theme";
    if(id==="grammar-n2"||id==="grammar"||source==="grammar"||source==="grammar-n2")return "n2";
    return "";
  };
  const identity=question=>String(question?._canonicalQuestionId||question?.id||[
    question?.prompt||question?.term||question?.word||question?.kanji||"",
    question?.answer??question?.reading??"",
    question?.kind||question?.type||"",
    Array.isArray(question?.choices)?question.choices.slice().sort().join("|"):""
  ].join("::"));
  const getTotals=()=>{
    const theme=window.THEME_BETSU_DATA||{};
    const totalTheme=["vocabulary","grammar","kanji"].reduce((sum,key)=>sum+(Array.isArray(theme[key])?theme[key].length:0),0);
    return {
      n2:window.GRAMMAR_QUIZ_DATA?.questions?.length||window.GRAMMAR_QUIZ_DATA?.length||0,
      n3:window.N3_QUIZ_DATA?.questions?.length||0,
      vocab:window.VOCABULARY_QUIZ_DATA?.questions?.length||0,
      kanji:Array.isArray(window.KANJI_STUDY_DATA)?window.KANJI_STUDY_DATA.length:0,
      theme:totalTheme
    };
  };
  const mergeSavedSessions=seen=>{
    try{
      const sessions=typeof window.loadSessions==="function"?window.loadSessions():[];
      sessions.forEach(session=>{
        const bucket=normalizeBucket(session.subjectId);
        if(!bucket)return;
        const bank=typeof window.sessionQuizBank==="function"?window.sessionQuizBank(session):null;
        const questions=Array.isArray(bank?.questions)?bank.questions:[];
        const order=Array.isArray(session.order)?session.order:questions.map((_,index)=>index);
        const answers=session.answers&&typeof session.answers==="object"?session.answers:{};
        Object.keys(answers).forEach(positionKey=>{
          const position=Number(positionKey);
          if(!Number.isInteger(position)||position<0||position>=order.length)return;
          const question=questions[order[position]];
          if(!question)return;
          const key=identity(question);
          if(key)seen[bucket][key]=true;
        });
      });
    }catch(error){console.warn("Tests progress history could not be reconstructed.",error);}
  };
  const render=()=>{
    const totals=getTotals();
    const saved=typeof window.getTestsPageSeenQuestions==="function"?window.getTestsPageSeenQuestions():{};
    const seen={n2:{...(saved.n2||{})},n3:{...(saved.n3||{})},vocab:{...(saved.vocab||{})},kanji:{...(saved.kanji||{})},theme:{...(saved.theme||{})}};
    mergeSavedSessions(seen);
    if(typeof window.saveTestsPageSeenQuestions==="function")window.saveTestsPageSeenQuestions(seen);
    Object.entries(CARD_IDS).forEach(([bucket,id])=>{
      const card=document.getElementById(id);
      if(!card)return;
      const count=Object.keys(seen[bucket]||{}).length;
      const total=Number(totals[bucket])||0;
      const safeCount=total?Math.min(count,total):count;
      const value=card.querySelector("[data-tests-progress-value]");
      const fill=card.querySelector("[data-tests-progress-fill]");
      if(value)value.textContent=total?safeCount.toLocaleString()+" / "+total.toLocaleString():safeCount.toLocaleString()+" / —";
      if(fill)fill.style.width=(total?Math.min(100,safeCount/total*100):0)+"%";
      card.dataset.testsProgress=String(safeCount);
    });
  };
  const start=()=>{
    const screen=document.getElementById("screen-tests");
    if(!screen)return;
    render();
    const observer=new MutationObserver(()=>{if(screen.classList.contains("active"))render();});
    observer.observe(screen,{attributes:true,attributeFilter:["class"]});
    document.getElementById("language-select")?.addEventListener("change",render);
    document.addEventListener("visibilitychange",()=>{if(!document.hidden&&screen.classList.contains("active"))render();});
    window.addEventListener("n3-study-session-saved",()=>{if(screen.classList.contains("active"))render();});
  };
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start,{once:true});else start();
})();
