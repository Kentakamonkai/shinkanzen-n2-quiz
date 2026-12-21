(() => {
  "use strict";
  // Japanese is the pedagogical source. Every locale is translated directly from Japanese.
  const source = {
    happy: ["やった！正解だね！", "いい調子！その調子でいこう！", "ちゃんと身についてきたね！"],
    sad: ["惜しい！次はきっといけるよ。", "大丈夫、間違いも大事な一歩だよ。", "一緒にもう一度考えてみよう！"],
    angry: ["この問題、手ごわすぎるよ！！", "ちょっと待って、この問題は難しすぎない？！", "うーん、この問題には負けたくないね！！"],
    cheering: ["今日もよく頑張ったね！", "最後までやりきったね！お疲れさま！", "一歩ずつ前進！次も一緒に頑張ろう！"]
  };
  const translations = {
    fr: {
      happy: ["Bien joué ! Bonne réponse !", "Tu es sur une bonne lancée ! Continue !", "Tes efforts commencent à payer !"],
      sad: ["Pas loin ! La prochaine sera la bonne.", "Ce n'est pas grave, chaque erreur fait avancer.", "Reprenons ensemble, tranquillement."],
      angry: ["Cette question est beaucoup trop difficile !!", "Attends, elle n'est pas un peu trop dure, cette question ?!", "Hors de question de se laisser battre par cette question !!"],
      cheering: ["Tu as encore bien travaillé aujourd'hui !", "Tu es allé jusqu'au bout. Bravo !", "On avance pas à pas. On continue ensemble !"]
    },
    en: {
      happy: ["Yes! That's correct!", "You're on a roll. Keep going!", "Your hard work is paying off!"],
      sad: ["So close! You'll get the next one.", "It's okay. Every mistake helps you improve.", "Let's work through it together."],
      angry: ["This question is way too hard!!", "Hold on, isn't this question a little too difficult?!", "We're not letting this question beat us!!"],
      cheering: ["You worked hard today!", "You made it to the end. Well done!", "One step at a time. Let's keep going together!"]
    },
    vi: {
      happy: ["Hay lắm! Bạn trả lời đúng rồi!", "Bạn đang tiến bộ đấy, tiếp tục nhé!", "Nỗ lực của bạn đang được đền đáp!"],
      sad: ["Suýt đúng rồi! Câu tiếp theo sẽ làm được thôi.", "Không sao đâu, mỗi lỗi sai đều giúp bạn tiến bộ.", "Chúng ta cùng xem lại nhé."],
      angry: ["Câu hỏi này khó quá đi mất!!", "Khoan đã, câu này khó quá mức rồi đấy?!", "Chúng ta không thể để câu hỏi này đánh bại mình!!"],
      cheering: ["Hôm nay bạn đã rất cố gắng!", "Bạn đã hoàn thành đến cuối cùng. Giỏi lắm!", "Từng bước một. Cùng tiếp tục nhé!"]
    },
    "zh-CN": {
      happy: ["太棒了！答对了！", "状态不错，继续加油！", "你的努力开始有成果了！"],
      sad: ["差一点！下一题一定可以。", "没关系，每次错误都是进步的一步。", "我们一起再想一想吧。"],
      angry: ["这道题也太难了吧！！", "等一下，这道题是不是太难了？！", "我们可不能输给这道题！！"],
      cheering: ["今天也非常努力呢！", "坚持到了最后，做得好！", "一步一步向前，我们继续一起努力！"]
    },
    "zh-TW": {
      happy: ["太棒了！答對了！", "狀態很好，繼續加油！", "你的努力開始有成果了！"],
      sad: ["差一點！下一題一定可以。", "沒關係，每次錯誤都是進步的一步。", "我們一起再想一想吧。"],
      angry: ["這題也太難了吧！！", "等一下，這題是不是太難了？！", "我們可不能輸給這題！！"],
      cheering: ["今天也非常努力呢！", "堅持到最後了，做得好！", "一步一步向前，我們繼續一起努力！"]
    },
    ko: {
      happy: ["좋아! 정답이야!", "좋은 흐름이야. 계속 가 보자!", "노력이 결실을 맺고 있어!"],
      sad: ["아깝다! 다음 문제는 할 수 있어.", "괜찮아. 실수도 성장의 한 걸음이야.", "우리 함께 다시 생각해 보자!"],
      angry: ["이 문제 너무 어렵잖아!!", "잠깐, 이 문제 너무 어려운 거 아니야?!", "이 문제한테 질 수는 없어!!"],
      cheering: ["오늘도 정말 열심히 했어!", "끝까지 해냈어. 수고했어!", "한 걸음씩 나아가자. 다음에도 함께 힘내자!"]
    },
    es: {
      happy: ["¡Muy bien! ¡Has acertado!", "¡Vas por buen camino! ¡Sigue así!", "¡Tu esfuerzo está dando frutos!"],
      sad: ["¡Casi! La próxima seguro que sale.", "No pasa nada: cada error te ayuda a avanzar.", "Vamos a pensarlo juntos otra vez."],
      angry: ["¡¡Esta pregunta es demasiado difícil!!", "Un momento, ¿no es demasiado difícil esta pregunta?!", "¡¡No vamos a dejar que esta pregunta nos gane!!"],
      cheering: ["¡Hoy también te has esforzado mucho!", "¡Has llegado hasta el final! ¡Muy bien!", "Paso a paso. ¡Sigamos avanzando juntos!"]
    },
    it: {
      happy: ["Grande! Risposta corretta!", "Stai andando alla grande. Continua così!", "I tuoi sforzi stanno dando i loro frutti!"],
      sad: ["C'eri quasi! La prossima andrà meglio.", "Non importa: ogni errore ti aiuta a migliorare.", "Ragioniamoci ancora insieme."],
      angry: ["Ma questa domanda è troppo difficile!!", "Aspetta, questa domanda non è un po' troppo difficile?!", "Non possiamo lasciare che questa domanda ci batta!!"],
      cheering: ["Anche oggi ti sei impegnato tanto!", "Sei arrivato fino alla fine. Complimenti!", "Un passo alla volta. Continuiamo insieme!"]
    },
    ne: {
      happy: ["वाह! सही उत्तर!", "राम्रो गर्दैछौ, यसरी नै अघि बढौँ!", "तिम्रो मेहनतको फल मिल्दैछ!"],
      sad: ["अलिकति मात्रै! अर्को पटक पक्कै हुन्छ।", "चिन्ता नगर, हरेक गल्तीले सुधार्न मद्दत गर्छ।", "फेरि सँगै सोचौँ है।"],
      angry: ["यो प्रश्न त अति नै गाह्रो छ!!", "एकछिन, यो प्रश्न अलि धेरै नै गाह्रो भएन र?!", "यो प्रश्नसँग हामी हार मान्दैनौँ!!"],
      cheering: ["आज पनि निकै मेहनत गर्‍यौ!", "अन्त्यसम्म पूरा गर्‍यौ, शाबास!", "एकएक पाइला अघि बढौँ, फेरि सँगै प्रयास गरौँ!"]
    },
    my: {
      happy: ["ကောင်းလိုက်တာ! မှန်ပါတယ်!", "အရှိန်ကောင်းနေပြီ၊ ဆက်ကြိုးစားရအောင်!", "ကြိုးစားမှုရဲ့ရလဒ်တွေ ပေါ်လာပြီ!"],
      sad: ["နည်းနည်းလေးပဲ လွဲသွားတာပါ! နောက်တစ်ခါ ရမှာပါ။", "ရပါတယ်၊ အမှားတိုင်းက တိုးတက်မှုအတွက်ပါ။", "အတူတူ ပြန်စဉ်းစားကြရအောင်။"],
      angry: ["ဒီမေးခွန်းက အရမ်းခက်လွန်းတယ်!!", "ခဏလေး၊ ဒီမေးခွန်းက အရမ်းမခက်လွန်းဘူးလား?!", "ဒီမေးခွန်းကို ငါတို့ အနိုင်မပေးဘူး!!"],
      cheering: ["ဒီနေ့လည်း အရမ်းကြိုးစားခဲ့တယ်!", "အဆုံးထိ လုပ်နိုင်ခဲ့ပြီ၊ တော်တယ်!", "တစ်လှမ်းချင်း ရှေ့ဆက်ကြမယ်၊ အတူတူ ကြိုးစားရအောင်!"]
    },
    be: {
      happy: ["Выдатна! Правільны адказ!", "Добры тэмп! Так трымаць!", "Твае намаганні даюць вынік!"],
      sad: ["Амаль! Наступны раз абавязкова атрымаецца.", "Нічога страшнага: кожная памылка дапамагае расці.", "Давай падумаем яшчэ раз разам."],
      angry: ["Гэтае пытанне занадта складанае!!", "Пачакай, гэтае пытанне не занадта цяжкае?!", "Мы не дазволім гэтаму пытанню перамагчы нас!!"],
      cheering: ["Сёння ты таксама выдатна папрацаваў!", "Ты дайшоў да канца. Малайчына!", "Крок за крокам. Працягнем разам!"]
    }
  };
  const supported = ["fr", "en", "vi", "zh-CN", "zh-TW", "ko", "es", "it", "ne", "my", "be"];
  let previous = Object.create(null);
  function getLines(expression, locale) {
    const lang = supported.includes(locale) ? locale : "fr";
    const lines = (translations[lang] && translations[lang][expression]) || translations.fr[expression];
    return Array.isArray(lines) ? lines.slice() : [];
  }
  const contextualLineIndex = {
    happy: { "first-correct": 0, comeback: 1, streak: 2 },
    sad: { "first-error": 0, skipped: 1, timeout: 2 }
  };
  function getRandom(expression, locale, context) {
    const lang = supported.includes(locale) ? locale : "fr";
    const lines = getLines(expression, lang);
    if (!lines.length) return "";
    const key = lang + ":" + expression;
    const preferredIndex = contextualLineIndex[expression]?.[context];
    let index = Number.isInteger(preferredIndex) ? preferredIndex : Math.floor(Math.random() * lines.length);
    if (lines.length > 1 && index === previous[key]) index = (index + 1) % lines.length;
    previous[key] = index;
    return lines[index];
  }
  window.KIMATSUAvatarDialogueLibrary = Object.freeze({
    getRandom,
    getLines,
    supportedLocales: Object.freeze(supported.slice()),
    supportedExpressions: Object.freeze(Object.keys(source)),
    sourceLocale: "ja",
    // Exposed read-only so automated QA can compare every translation against its Japanese source.
    sourceLines: Object.freeze(Object.fromEntries(Object.entries(source).map(([key, lines]) => [key, Object.freeze(lines.slice())]))),
    counts: Object.freeze(Object.fromEntries(Object.entries(source).map(([key, lines]) => [key, lines.length])))
  });
})();