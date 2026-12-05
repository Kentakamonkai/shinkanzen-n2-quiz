"use strict";
(() => {
  const SONGS = {
    fr: {title:"Frère Jacques",artist:"Traditionnel",line:"Frère Jacques, Frère Jacques, ____-vous ?",options:["Dormez","Chantez","Partez","Dansez"],answer:"Dormez"},
    en: {title:"Twinkle, Twinkle, Little Star",artist:"Traditional",line:"Twinkle, twinkle, little star, how I ____ what you are.",options:["wonder","remember","imagine","believe"],answer:"wonder"},
    vi: {title:"Bắc kim thang",artist:"Dân ca Nam Bộ · traditionnel",line:"Bắc kim thang cà ____ bí rợ.",options:["lang","chanh","dừa","mía"],answer:"lang"},
    "zh-CN": {title:"茉莉花",artist:"中国民歌 · traditionnel",line:"好一朵美丽的____。",options:["茉莉花","牡丹花","玫瑰花","桃花"],answer:"茉莉花"},
    "zh-TW": {title:"茉莉花",artist:"中國民歌 · 傳統民謠",line:"好一朵美麗的____。",options:["茉莉花","牡丹花","玫瑰花","桃花"],answer:"茉莉花"},
    ko: {title:"아리랑",artist:"한국 민요 · traditionnel",line:"아리랑 아리랑 ____.",options:["아라리요","도라지","진달래","한라산"],answer:"아라리요"},
    es: {title:"La Cucaracha",artist:"Canción popular mexicana",line:"La cucaracha, la cucaracha, ya no puede ____.",options:["caminar","cantar","bailar","dormir"],answer:"caminar"},
    it: {title:"Santa Lucia",artist:"Tradizionale napoletana",line:"Sul mare luccica l'astro d'____.",options:["argento","oro","amore","estate"],answer:"argento"},
    ne: {title:"रेशम फिरिरी",artist:"नेपाली लोकगीत · परम्परागत",line:"रेशम फिरिरी, रेशम ____।",options:["फिरिरी","डाँडा","हावा","माया"],answer:"फिरिरी"},
    my: {title:"ကမ္ဘာမကျေ",artist:"Saya Tin · နိုင်ငံတော်သီချင်း",line:"တရားမျှတ ____ နဲ့မသွေ။",options:["လွတ်လပ်ခြင်း","ငြိမ်းချမ်းရေး","ညီညွတ်ခြင်း","ချစ်ခြင်း"],answer:"လွတ်လပ်ခြင်း"},
    be: {title:"Купалінка",artist:"Беларуская народная песня",line:"Купалінка, купалінка, цёмная ____.",options:["ночка","раніца","зорка","вясна"],answer:"ночка"}
  };
  const COPY = {
    fr:{label:"Défi musical",prompt:"Complète la parole :",correct:"Bonne réponse !",wrong:"Pas tout à fait. La réponse était :",hint:"Question bonus · sans effet sur ton score"},
    en:{label:"Music challenge",prompt:"Complete the lyric:",correct:"Correct!",wrong:"Not quite. The answer was:",hint:"Bonus question · does not affect your score"},
    vi:{label:"Thử thách âm nhạc",prompt:"Điền từ còn thiếu:",correct:"Chính xác!",wrong:"Chưa đúng. Đáp án là:",hint:"Câu hỏi thưởng · không ảnh hưởng điểm số"},
    "zh-CN":{label:"音乐挑战",prompt:"补全歌词：",correct:"回答正确！",wrong:"不完全正确。正确答案是：",hint:"额外题目 · 不影响测验成绩"},
    "zh-TW":{label:"音樂挑戰",prompt:"填入缺少的歌詞：",correct:"答對了！",wrong:"不太正確。正確答案是：",hint:"額外題目 · 不影響測驗成績"},
    ko:{label:"음악 퀴즈",prompt:"가사의 빈칸을 채우세요:",correct:"정답입니다!",wrong:"아쉽습니다. 정답은:",hint:"보너스 문제 · 점수에 반영되지 않습니다"},
    es:{label:"Reto musical",prompt:"Completa la letra:",correct:"¡Correcto!",wrong:"No exactamente. La respuesta era:",hint:"Pregunta extra · no afecta a tu puntuación"},
    it:{label:"Sfida musicale",prompt:"Completa il verso:",correct:"Esatto!",wrong:"Non proprio. La risposta era:",hint:"Domanda bonus · non influisce sul punteggio"},
    ne:{label:"सङ्गीत चुनौती",prompt:"गीतको खाली ठाउँ भर्नुहोस्:",correct:"सही उत्तर!",wrong:"ठीक भएन। सही उत्तर:",hint:"थप प्रश्न · अङ्कमा असर गर्दैन"},
    my:{label:"ဂီတစိန်ခေါ်မှု",prompt:"သီချင်းစာသားကို ဖြည့်ပါ။",correct:"မှန်ပါတယ်။",wrong:"မမှန်သေးပါ။ အဖြေမှာ —",hint:"အပိုမေးခွန်း · အမှတ်မသက်ရောက်ပါ"},
    be:{label:"Музычная віктарына",prompt:"Дапоўні радок песні:",correct:"Правільна!",wrong:"Не зусім. Правільны адказ:",hint:"Дадатковае пытанне · не ўплывае на вынік"}
  };
  const LANG_IDS = ["fr","en","vi","zh-CN","zh-TW","ko","es","it","ne","my","be"];
  const language = () => {
    const selected = document.getElementById("language-select")?.value;
    if (LANG_IDS.includes(selected)) return selected;
    try {
      const saved = localStorage.getItem("shinkanzen-language");
      if (LANG_IDS.includes(saved)) return saved;
    } catch (_) {}
    return "fr";
  };
  const specs = [
    ["#n2-chapter-grid", "[data-n2-block]", el => "n2-" + el.dataset.n2Block],
    ["#n3-chapter-grid", "[data-n3-block]", el => "n3-" + el.dataset.n3Block],
    ["#theme-category-grid", "[data-theme-cat]", el => "theme-category-" + el.dataset.themeCat],
    ["#theme-chapter-grid", "[data-theme-ch]", el => "theme-" + el.dataset.themeCh],
    ["#vocabulary-day-selector", "[data-vocab-day]", el => "vocab-" + el.dataset.vocabDay],
    ["#kanji-range-grid", "[data-range]", el => "kanji-" + el.dataset.range]
  ];
  const make = (tag, cls, value) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (value !== undefined) el.textContent = value;
    return el;
  };
  function renderChallenge(details, lang) {
    const song = SONGS[lang] || SONGS.fr, copy = COPY[lang] || COPY.fr;
    details.dataset.musicLang = lang;
    details.replaceChildren();
    const summary = make("summary", "music-challenge-summary");
    summary.append(make("span", "music-note", "♪"), make("span", "", copy.label), make("small", "", copy.hint));
    details.append(summary);
    const body = make("div", "music-challenge-body");
    body.append(make("p", "music-challenge-prompt", copy.prompt));
    body.append(make("p", "music-challenge-lyric", song.line));
    const choices = make("div", "music-challenge-choices");
    const feedback = make("p", "music-challenge-feedback");
    feedback.setAttribute("role", "status");
    feedback.setAttribute("aria-live", "polite");
    feedback.hidden = true;
    song.options.forEach(option => {
      const button = make("button", "music-challenge-choice", option);
      button.type = "button";
      button.addEventListener("click", event => {
        event.preventDefault();
        event.stopPropagation();
        if (details.dataset.answered === "true") return;
        details.dataset.answered = "true";
        const ok = option === song.answer;
        choices.querySelectorAll("button").forEach(choice => {
          choice.disabled = true;
          if (choice.textContent === song.answer) choice.classList.add("is-correct");
          else if (choice === button && !ok) choice.classList.add("is-wrong");
        });
        feedback.hidden = false;
        feedback.className = "music-challenge-feedback " + (ok ? "is-correct" : "is-wrong");
        feedback.textContent = (ok ? copy.correct : copy.wrong) + " " + song.answer + " · " + song.title + " — " + song.artist;
      });
      choices.append(button);
    });
    body.append(choices, feedback);
    details.append(body);
    details.dataset.answered = "false";
  }
  function decorate() {
    const lang = language();
    specs.forEach(([gridSelector, cardSelector, keyOf]) => {
      const grid = document.querySelector(gridSelector);
      if (!grid) return;
      grid.querySelectorAll(cardSelector).forEach(card => {
        if (card.closest(".music-block-wrap")) return;
        const parent = card.parentElement;
        if (!parent) return;
        const wrap = make("div", "music-block-wrap");
        parent.insertBefore(wrap, card);
        wrap.append(card);
        const details = make("details", "music-mini-challenge");
        details.dataset.musicBlock = keyOf(card);
        details.addEventListener("click", event => event.stopPropagation());
        renderChallenge(details, lang);
        wrap.append(details);

        // Hidden Easter egg: tap/click the same block five times quickly.
        let taps = 0, tapReset;
        card.addEventListener("click", () => {
          taps += 1;
          clearTimeout(tapReset);
          if (taps >= 5) {
            taps = 0;
            wrap.classList.add("is-music-revealed");
            details.open = true;
          } else {
            tapReset = setTimeout(() => { taps = 0; }, 2500);
          }
        });
      });
    });
  }
  function refresh() {
    const lang = language();
    document.querySelectorAll(".music-mini-challenge").forEach(details => {
      const wasOpen = details.open;
      renderChallenge(details, lang);
      details.open = wasOpen;
    });
  }
  document.getElementById("language-select")?.addEventListener("change", refresh);
  const observer = new MutationObserver(() => decorate());
  const start = () => {
    decorate();
    observer.observe(document.body, {childList:true, subtree:true});
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start, {once:true});
  else start();
  window.MusicChallenges = {refresh, decorate};
})();