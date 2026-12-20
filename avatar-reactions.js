(() => {
  "use strict";
  const angryCopy = {
    fr: ["Mais cette question est trop dure !!", "C'est quoi cette question ?!", "Même moi, je ne comprends pas cette question !!"],
    en: ["This question is way too hard!!", "What kind of question is this?!", "Even I can't figure this question out!!"],
    vi: ["Câu này khó quá đi mất!!", "Câu hỏi gì mà khó thế này?!", "Đến mình cũng không hiểu câu này!!"],
    "zh-CN": ["这道题也太难了吧！！", "这是什么题目啊？！", "连我都看不懂这道题！！"],
    "zh-TW": ["這題也太難了吧！！", "這是什麼題目啊？！", "連我都看不懂這題！！"],
    ko: ["이 문제 너무 어렵잖아!!", "대체 이런 문제가 어디 있어?!", "나도 이 문제는 이해가 안 돼!!"],
    es: ["¡¡Esta pregunta es demasiado difícil!!", "¿¡Pero qué clase de pregunta es esta!?", "¡¡Ni yo entiendo esta pregunta!!"],
    it: ["Ma questa domanda è troppo difficile!!", "Ma che domanda è questa?!", "Neanche io riesco a capire questa domanda!!"],
    ne: ["यो प्रश्न त अति नै गाह्रो छ!!", "कस्तो प्रश्न हो यो?!", "मलाई पनि यो प्रश्न बुझिएन!!"],
    my: ["ဒီမေးခွန်းက အရမ်းခက်လွန်းတယ်!!", "ဒါ ဘယ်လိုမေးခွန်းမျိုးလဲ?!", "ဒီမေးခွန်းကို ငါတောင် နားမလည်ဘူး!!"],
    be: ["Гэтае пытанне занадта складанае!!", "Што гэта за пытанне такое?!", "Нават я не разумею гэтага пытання!!"]
  };
  let lastReaction = null;
  function language() {
    return localStorage.getItem("shinkanzenN2Language") || document.documentElement.lang || "fr";
  }
  function phrase() {
    const lines = angryCopy[language()] || angryCopy.fr;
    return lines[Math.floor(Math.random() * lines.length)];
  }
  function createPortrait(avatarId, expression, message) {
    if (!Number.isInteger(avatarId) || avatarId < 100 || !window.NewGenAvatarRuntime) return null;
    const wrap = document.createElement("div");
    wrap.className = "kimatsu-avatar-reaction";
    wrap.dataset.expression = expression;
    const art = document.createElement("span");
    art.className = "kimatsu-avatar-reaction-art new-gen-avatar-art";
    art.dataset.newGenAvatarId = String(avatarId);
    wrap.appendChild(art);
    if (message) {
      const bubble = document.createElement("span");
      bubble.className = "kimatsu-avatar-reaction-bubble";
      bubble.textContent = message;
      wrap.appendChild(bubble);
    }
    window.NewGenAvatarRuntime.renderInto(art, avatarId, { eager: true, expression });
    return wrap;
  }
  function showAnswerReaction(event) {
    const detail = event.detail || {};
    const feedback = document.getElementById("feedback");
    if (!feedback) return;
    feedback.querySelector(".kimatsu-avatar-reaction")?.remove();
    const angry = detail.expression === "angry";
    const portrait = createPortrait(detail.avatarId, detail.expression || "neutral", angry ? phrase() : "");
    if (portrait) feedback.prepend(portrait);
    lastReaction = detail;
  }
  function showSessionReaction(event) {
    const detail = event.detail || {};
    const heading = document.querySelector("#screen-result .result-heading");
    if (!heading) return;
    heading.querySelector(".kimatsu-avatar-reaction")?.remove();
    const portrait = createPortrait(detail.avatarId, "cheering", detail.message || "頑張って");
    if (portrait) heading.appendChild(portrait);
    lastReaction = detail;
  }

  function selectedAvatarId() {
    try { const profile=JSON.parse(localStorage.getItem("n2-player-profile-v1")||"{}");const id=Number(profile.avatarId);return Number.isInteger(id)&&id>=100&&id<=144?id:null; }
    catch(error){return null;}
  }
  function createTracker(options={}) {
    let wrongStreak=0,correctStreak=0,answerCount=0;
    let subject=typeof options.subject==="string"?options.subject:"";
    function setContext(context={}) {
      if(typeof context.subject==="string")subject=context.subject;
      return {subject};
    }
    return {
      setContext,
      reset(value=0,context){
        wrongStreak=Number.isInteger(value)&&value>0?Math.min(value,100):0;
        correctStreak=0;answerCount=0;
        if(context&&typeof context==="object")setContext(context);
        window.dispatchEvent(new CustomEvent("kimatsu:avatar-session-started",{detail:{avatarId:selectedAvatarId(),wrongStreak,subject}}));
      },
      answer(correct,kind){
        const previousWrongStreak=wrongStreak;
        wrongStreak=correct?0:wrongStreak+1;
        correctStreak=correct?correctStreak+1:0;
        answerCount++;
        const answerKind=kind||(correct?"correct":"incorrect");
        const expression=!correct&&wrongStreak>=3?"angry":(correct?"happy":"sad");
        let context=null;
        if(correct){
          if(answerCount===1)context="first-correct";
          else if(previousWrongStreak>0)context="comeback";
          else if(correctStreak>=5&&correctStreak%5===0)context="streak";
        }else if(answerKind==="skipped"||answerKind==="timeout")context=answerKind;
        else if(wrongStreak===1)context="first-error";
        else if(expression==="angry")context="anger";
        const detail={avatarId:selectedAvatarId(),expression,wrongStreak,correctStreak,answerCount,kind:answerKind,context,subject};
        window.dispatchEvent(new CustomEvent("kimatsu:avatar-reaction",{detail}));return detail;
      },
      complete(){const detail={avatarId:selectedAvatarId(),expression:"cheering",message:"頑張って",subject};window.dispatchEvent(new CustomEvent("kimatsu:avatar-session-completed",{detail}));return detail;},
      getWrongStreak(){return wrongStreak;},
      getProgress(){return {answerCount,correctStreak,wrongStreak,subject};}
    };
  }
  window.addEventListener("kimatsu:avatar-reaction", showAnswerReaction);
  window.addEventListener("kimatsu:avatar-session-completed", showSessionReaction);
  window.KIMATSUAvatarReactions = { getLastReaction: () => lastReaction, createTracker };
})();