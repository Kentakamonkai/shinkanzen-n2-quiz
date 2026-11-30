"use strict";
(() => {
  const data=window.N3_QUIZ_DATA;
  if(!data||!Array.isArray(data.questions))return;
  const $=id=>document.getElementById(id);
  const STORE="shinkanzen-n3-study-v1";
  let sessionQuestions=[],index=0,answers=[],selected=false,lastBlocks=[];
  const shuffle=items=>{const copy=items.slice();for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]];}return copy;};
  const blockLabel=id=>id==="J"?"SUPPLÉMENT J":"CHAPITRE "+id;
  function renderSelection(){
    const grid=$("n3-chapter-grid");if(!grid)return;
    grid.querySelectorAll("[data-n3-block]").forEach(card=>{
      const id=card.dataset.n3Block,active=n3SelectedBlocks.has(id);
      card.classList.toggle("selected",active);card.setAttribute("aria-pressed",String(active));
      const mark=card.querySelector(".n3-card-check");if(mark)mark.textContent=active?"✓":"＋";
      const count=data.questions.filter(q=>!q.reviewRequired&&(q.blocks||[q.block]).includes(id)).length;
      const small=card.querySelector("small");if(small)small.textContent=active?count+" questions disponibles":(id==="J"?"Supplément · "+count+" questions":"Bloc · "+count+" questions");
    });
    const count=n3SelectedBlocks.size;
    $("n3-selected-count").textContent=String(count);
    $("n3-selection-hint").textContent=count?count+" bloc"+(count>1?"s":"")+" sélectionné"+(count>1?"s":"")+" · "+Array.from(n3SelectedBlocks).map(blockLabel).join(" · "):"Choisis au moins un bloc pour préparer ton parcours.";
    const start=$("n3-start-test");start.disabled=count===0;
    start.innerHTML=count?'Commencer · 25 questions <span>→</span>':'Choisis un bloc <span>→</span>';
    const note=document.querySelector(".n3-world-note p");
    if(note){const pending=data.questions.filter(q=>q.reviewRequired).length;note.textContent="Chaque session contient 25 phrases à compléter, tirées au hasard sans répétition parmi les blocs sélectionnés. Les questions inédites sont identifiées séparément des exercices du manuel."+(pending?" "+pending+" questions originales sont conservées dans la banque mais temporairement exclues du tirage, car plusieurs réponses semblent possibles.":"");}
  }
  function toggleBlock(id){if(n3SelectedBlocks.has(id))n3SelectedBlocks.delete(id);else n3SelectedBlocks.add(id);renderSelection();}
  function startSession(){
    if(!n3SelectedBlocks.size)return;
    lastBlocks=Array.from(n3SelectedBlocks);
    const pool=data.questions.filter(q=>!q.reviewRequired&&(q.blocks||[q.block]).some(id=>n3SelectedBlocks.has(id)));
    if(pool.length<25){$("n3-selection-hint").textContent="Il faut au moins 25 questions disponibles pour lancer une session.";return;}
    const balancedPool=pool.map(q=>{if(q.source!=="new")return q;const order=shuffle(q.choices.map((_,i)=>i));return {...q,choices:order.map(i=>q.choices[i]),answer:order.indexOf(q.answer)};});
    sessionQuestions=shuffle(balancedPool).slice(0,25);index=0;answers=[];selected=false;
    renderQuestion();screen("n3-quiz");
  }
  function renderQuestion(){
    const q=sessionQuestions[index],total=sessionQuestions.length;
    $("n3-quiz-progress").textContent=String(index+1).padStart(2,"0")+" / "+total;
    $("n3-quiz-progress-fill").style.width=((index/total)*100)+"%";
    $("n3-question-block").textContent=blockLabel(q.block);
    $("n3-question-origin").textContent=q.source==="manual"?"EXERCICE DU MANUEL":"QUESTION INÉDITE";
    $("n3-question-prompt").textContent=q.prompt;
    $("n3-question-feedback").classList.add("hidden");
    const next=$("n3-question-next");next.disabled=true;next.textContent=index===total-1?"Voir le bilan →":"Question suivante →";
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
    const q=sessionQuestions[index],correct=choiceIndex===q.answer;
    answers[index]={choice:choiceIndex,correct};
    const options=$("n3-question-choices").querySelectorAll("button");
    options.forEach((button,i)=>{
      button.disabled=true;
      if(i===q.answer)button.classList.add("is-correct");
      else if(i===choiceIndex)button.classList.add("is-wrong");
    });
    const feedback=$("n3-question-feedback");
    feedback.className="n3-question-feedback "+(correct?"feedback-correct":"feedback-wrong");
    const title=document.createElement("strong");title.textContent=correct?"正解 · Bonne réponse":"不正解 · À revoir";
    const explanation=document.createElement("p");explanation.textContent=q.explanation;
    const answer=document.createElement("p");answer.textContent="Réponse : "+q.choices[q.answer];
    feedback.replaceChildren(title,explanation,answer);feedback.classList.remove("hidden");
    $("n3-question-next").disabled=false;
    try{
      const stats=JSON.parse(localStorage.getItem(STORE)||"{}");
      stats.attempts=stats.attempts||{};
      const entry=stats.attempts[q.id]||{seen:0,correct:0,incorrect:0};
      entry.seen++;if(correct)entry.correct++;else entry.incorrect++;
      entry.lastCorrect=correct;entry.updatedAt=Date.now();stats.attempts[q.id]=entry;
      localStorage.setItem(STORE,JSON.stringify(stats));
    }catch(error){console.warn("[N3 study history]",error);}
  }
  function nextQuestion(){if(!selected)return;if(index<sessionQuestions.length-1){index++;selected=false;renderQuestion();}else finishSession();}
  function finishSession(){
    const score=answers.filter(a=>a&&a.correct).length;
    const mistakes=sessionQuestions.map((q,i)=>({q,a:answers[i]})).filter(item=>!item.a.correct);
    $("n3-quiz-progress-fill").style.width="100%";
    $("n3-result-score").textContent=score+" / "+sessionQuestions.length;
    $("n3-result-message").textContent=score===25?"Excellent ! Toutes les réponses sont correctes.":score>=18?"Très bon travail. Revois les quelques points ci-dessous.":"Continue à t’entraîner : les explications sont là pour t’aider à progresser.";
    const list=$("n3-result-mistakes");list.innerHTML="";
    if(!mistakes.length){const p=document.createElement("p");p.textContent="Aucune erreur dans cette session.";list.appendChild(p);}
    mistakes.forEach(({q,a})=>{
      const card=document.createElement("article");card.className="n3-mistake-item";
      const prompt=document.createElement("strong");prompt.textContent=q.prompt;
      const chosen=document.createElement("p");chosen.textContent="Ta réponse : "+q.choices[a.choice];
      const correct=document.createElement("p");correct.textContent="Bonne réponse : "+q.choices[q.answer];
      const why=document.createElement("small");why.textContent=q.explanation;
      card.append(prompt,chosen,correct,why);list.appendChild(card);
    });
    try{
      const stats=JSON.parse(localStorage.getItem(STORE)||"{}");
      stats.sessions=stats.sessions||[];
      stats.sessions.unshift({date:new Date().toISOString(),blocks:lastBlocks,score,total:sessionQuestions.length,errors:mistakes.length});
      stats.sessions=stats.sessions.slice(0,50);localStorage.setItem(STORE,JSON.stringify(stats));
    }catch(error){console.warn("[N3 session history]",error);}
    screen("n3-result");
  }
  function backToWorld(){screen("n3-world");renderSelection();}
  $("n3-start-test")?.addEventListener("click",startSession);
  $("n3-question-next")?.addEventListener("click",nextQuestion);
  $("n3-quiz-back")?.addEventListener("click",backToWorld);
  $("n3-result-back")?.addEventListener("click",backToWorld);
  $("n3-result-retry")?.addEventListener("click",startSession);
  window.N3Study={renderSelection,toggleBlock,startSession};
  renderSelection();
})();