"use strict";
(() => {
  const bank = window.GRAMMAR_QUIZ_DATA;
  if (!bank || !Array.isArray(bank.questions)) return;

  const corrections = {
    "n2-extra-02-032": {
      prompt: "食事の（　　　）だった。停電が起きた。",
      choices: ["うち", "一方", "としている", "最中"]
    },
    "n2-extra-02-033": {
      prompt: "試験の（　　　）だった。火災報知器が鳴った。",
      choices: ["一方", "としている", "最中", "うち"]
    },
    "n2-extra-02-034": {
      prompt: "引っ越しの（　　　）だった。友人が手伝いに来てくれた。",
      choices: ["としている", "最中", "うち", "一方"]
    },
    "n2-extra-02-035": {
      prompt: "説明の（　　　）だったので、質問をするのは控えてください。",
      choices: ["最中", "うち", "一方", "としている"]
    },
    "n2-extra-08-235": {
      prompt: "この教材は中級者（　　　）作られている。",
      choices: ["向けに", "をもとに", "に基づいて", "に沿って"]
    },
    "n2-extra-08-236": {
      prompt: "この本は子ども（　　　）書かれている。",
      choices: ["をもとに", "に基づいて", "に沿って", "向けに"]
    },
    "n2-extra-08-238": {
      prompt: "このサービスは旅行者（　　　）用意された。",
      choices: ["に沿って", "向けに", "をもとに", "に基づいて"]
    },
    "n2-extra-08-240": {
      prompt: "この部屋は学生（　　　）設計されている。",
      choices: ["をもとに", "に基づいて", "に沿って", "向けに"]
    },
    "n2-extra-06-171": {
      choices: ["ばかりか", "はもとより", "に限って", "のみならず"]
    },
    "n2-extra-04-094": {
      prompt: "この会社では、若い社員（　　　）、多くの人が新しい企画に参加している。",
      translations: {
        fr: "Dans cette entreprise, de nombreuses personnes, à commencer par les jeunes employés, participent à de nouveaux projets.",
        en: "At this company, many people, starting with the younger employees, take part in new projects.",
        vi: "Tại công ty này, nhiều người, bắt đầu từ các nhân viên trẻ, tham gia vào những dự án mới.",
        "zh-CN": "在这家公司，包括年轻员工在内的许多人都参与了新项目。",
        "zh-TW": "在這家公司，包括年輕員工在內的許多人都參與了新企劃。",
        ko: "이 회사에서는 젊은 사원을 비롯해 많은 사람이 새로운 기획에 참여하고 있다.",
        es: "En esta empresa, muchas personas, empezando por los empleados jóvenes, participan en nuevos proyectos.",
        it: "In questa azienda, molte persone, a partire dai giovani dipendenti, partecipano a nuovi progetti.",
        ne: "यस कम्पनीमा युवा कर्मचारीहरू लगायत धेरै मानिसहरू नयाँ परियोजनामा सहभागी भइरहेका छन्।",
        my: "ဤကုမ္ပဏီတွင် လူငယ်ဝန်ထမ်းများအပါအဝင် လူအများအပြားသည် စီမံကိန်းအသစ်များတွင် ပါဝင်နေကြသည်။",
        be: "У гэтай кампаніі многія людзі, пачынаючы з маладых супрацоўнікаў, удзельнічаюць у новых праектах."
      }
    },
    "n2-extra-04-120": {
      prompt: "好きな（　　　）取ってください。",
      translations: {
        fr: "Prenez-en autant que vous le souhaitez.",
        en: "Please take as much as you like.",
        vi: "Xin hãy lấy bao nhiêu tùy thích.",
        "zh-CN": "请随意取用。",
        "zh-TW": "請隨意取用。",
        ko: "원하는 만큼 가져가세요.",
        es: "Tome todo lo que quiera.",
        it: "Ne prenda quanto desidera.",
        ne: "आफूलाई मनपर्ने जति लिनुहोस्।",
        my: "နှစ်သက်သလောက် ယူပါ။",
        be: "Бярыце столькі, колькі хочаце."
      }
    },
    "n2-extra-07-197": {
      prompt: "計算の速さ（　　　）、彼はクラスで一番だ。",
      translations: {
        fr: "En matière de rapidité de calcul, il est le meilleur de la classe.",
        en: "When it comes to calculation speed, he is the best in the class.",
        vi: "Xét về tốc độ tính toán, cậu ấy là người giỏi nhất lớp.",
        "zh-CN": "论计算速度，他在班里是最出色的。",
        "zh-TW": "論計算速度，他在班上是最出色的。",
        ko: "계산 속도에 관해서는 그가 반에서 가장 뛰어나다.",
        es: "En cuanto a la rapidez de cálculo, él es el mejor de la clase.",
        it: "Per quanto riguarda la velocità di calcolo, è il migliore della classe.",
        ne: "हिसाब गर्ने गतिका हिसाबले उनी कक्षामा सबैभन्दा उत्कृष्ट छन्।",
        my: "တွက်ချက်မှုအမြန်နှုန်းအရ သူသည် အတန်းထဲတွင် အတော်ဆုံးဖြစ်သည်။",
        be: "Што да хуткасці вылічэнняў, ён найлепшы ў класе."
      }
    }
  };

  for (const [id, correction] of Object.entries(corrections)) {
    const question = bank.questions.find(item => item.id === id);
    if (!question) {
      console.error("[N2 extra corrections] Missing question:", id);
      continue;
    }
    if (Array.isArray(correction.choices) && Array.isArray(question.choices)) {
      question.choices = correction.choices.slice();
    }
    if (typeof correction.prompt === "string") question.prompt = correction.prompt;
    if (correction.translations && typeof correction.translations === "object") {
      question.translations = correction.translations;
    }
  }
  window.N2_EXTRA_QUESTION_CORRECTIONS = Object.keys(corrections).filter(id => corrections[id].translations);
})();
