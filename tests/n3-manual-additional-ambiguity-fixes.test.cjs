"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const legacyContext = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, "n3-manual-data.js"), "utf8"), legacyContext);
const frenchContext = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, "n3-manual-prompt-translations-fr.js"), "utf8"), frenchContext);
const canonical = JSON.parse(fs.readFileSync(path.join(root, "data", "kotoba-n3.v1.json"), "utf8"));

const cases = {
  "n3-manual-012": {
    prompt: "この虫は地方によって呼び方が( )そうだ。同じ虫でも、地域ごとに別々の名前で呼ばれている。",
    choices: ["違う", "同じだ", "似ている", "どれも適切ではない"],
    answer: 0
  },
  "n3-manual-014": {
    prompt: "彼女はデートのたびに( )。待ち合わせの時間を過ぎてから来るのだ。",
    choices: ["元気がない", "遅れてくる", "忙しそうだ", "どれも適切ではない"],
    answer: 1
  },
  "n3-manual-020": {
    prompt: "先生の説明を聞いている( )だんだんわかってきた。",
    choices: ["うちに", "ながら", "ところを", "どれも適切ではない"],
    answer: 0
  },
  "n3-manual-030": {
    prompt: "きのうは本当に寒くて、体が( )くらいだった。",
    choices: ["凍らせた", "凍るかと思う", "凍るかどうか", "どれも適切ではない"],
    answer: 1
  },
  "n3-manual-033": {
    prompt: "( )くらいなら、今の生活レベルでがまんしよう。",
    choices: ["いい仕事がなければ", "仕事がほしい", "きつい仕事をする", "どれも適切ではない"],
    answer: 2
  },
  "n3-manual-038": {
    prompt: "旧製品は長い間よく売れているのに対して、この新製品は発売後も( )。",
    choices: ["あした発売になる", "あまり人気がない", "すぐに売り切れた", "どれも適切ではない"],
    answer: 1
  },
  "n3-manual-040": {
    prompt: "自動化は人の労働を減らしてくれる一方で、人の工夫する能力を( )。自分で考える機会が減るためだ。",
    choices: ["伸ばしてくれる", "高くしてくれる", "低くしてしまう", "どれも適切ではない"],
    answer: 2
  },
  "n3-manual-080": {
    prompt: "そんなにほめ言葉を言われては、かえって恥ずかしくて( )。",
    choices: ["困ります", "うれしいです", "安心します", "どれも適切ではない"],
    answer: 0,
    french: "Recevoir autant de compliments me met au contraire mal à l’aise."
  },
  "n3-manual-089": {
    prompt: "専門家の予測では、この地域の土地の値段は今後もあまり高く( )という。",
    choices: ["なりません", "ならなかった", "ならないだろう", "どれも適切ではない"],
    answer: 2,
    french: "Selon les prévisions des spécialistes, le prix des terrains dans cette région ne devrait pas beaucoup augmenter à l’avenir."
  },
  "n3-manual-099": {
    prompt: "石田さんの奥さんが医師から聞いた話では、石田さんはあした退院する( )。",
    choices: ["とのことです", "と言いました", "と言われています", "どれも適切ではない"],
    answer: 0,
    french: "D’après ce que l’épouse de M. Ishida a appris du médecin, M. Ishida sortira de l’hôpital demain."
  },
  "n3-manual-100": {
    prompt: "アンケートの回答を実際に数えてみると、ほとんどの人がこの商品に満足している( )。",
    choices: ["と言われている", "とのことだ", "ことがわかる", "どれも適切ではない"],
    answer: 2,
    french: "En comptant directement les réponses au questionnaire, on constate que la plupart des personnes sont satisfaites de ce produit."
  },
  "n3-manual-103": {
    prompt: "仕事がたくさんあるが、あしたまでに( )。必要な作業時間は確保できている。でも、ミスが出ないか心配だ。",
    choices: ["できることはできる", "できるはずがない", "できると限らない", "どれも適切ではない"],
    answer: 0,
    french: "J’ai beaucoup de travail, mais je devrais pouvoir le terminer d’ici demain : j’ai suffisamment de temps pour cela. Cependant, je crains de faire des erreurs."
  },
  "n3-manual-104": {
    prompt: "わたしはよくこの店でパンを買うが、この店が特に( )ない。",
    choices: ["好きのわけでは", "好きなわけでは", "好きとのことでは", "どれも適切ではない"],
    answer: 1
  },
  "n3-manual-041": {
    prompt: "山口君は( )一方で、静かに本を読むのも好きだと言う。",
    choices: ["図書館で静かに過ごす", "サッカーに夢中になる", "本をたくさん読む", "どれも適切ではない"],
    answer: 1
  },
  "n3-manual-042": {
    prompt: "今日は急に気温が下がって、( )というより寒かった。",
    choices: ["涼しい", "涼しく", "涼しくて", "どれも適切ではない"],
    answer: 0
  },
  "n3-manual-059": {
    prompt: "自転車の事故が増えたことから、警察は取り締まりを( )。",
    choices: ["強めた", "気をつけよう", "自転車には乗りたくない", "どれも適切ではない"],
    answer: 0,
    french: "À la suite de l’augmentation des accidents de vélo, la police a renforcé les contrôles."
  },
  "n3-manual-065": {
    prompt: "体の調子が悪くては( )。",
    choices: ["仕事が進まないだろう", "仕事が順調に進むだろう", "仕事が早く終わるだろう", "どれも適切ではない"],
    answer: 0
  },
  "n3-manual-073": {
    prompt: "今日は( )、早く家に帰りたい。",
    choices: ["疲れたせいに", "疲れたのでは", "疲れたから", "どれも適切ではない"],
    answer: 2
  },
  "n3-manual-076": {
    prompt: "ひろしは絵を( )、デザインの仕事に興味を持ったようだ。",
    choices: ["ほめられたからといって", "ほめられたことから", "ほめられさえすれば", "どれも適切ではない"],
    answer: 1
  },
  "n3-manual-053": {
    prompt: "年を取ると覚える力は弱くなる( )、深く考えられるようになる。",
    choices: ["の反面", "反面", "ながら", "どれも適切ではない"],
    answer: 1
  },
  "n3-manual-056": {
    prompt: "先月の台風15号によって、( )。",
    choices: ["橋が流された", "明日は大雨だろう", "明日は外出したくない", "どれも適切ではない"],
    answer: 0
  },
  "n3-manual-067": {
    prompt: "ハンドルさえ直せばこの自転車は( )だろう。ほかの部分に問題はないからだ。",
    choices: ["もう使えない", "まだ使える", "使いにくい", "どれも適切ではない"],
    answer: 1
  },
  "n3-manual-068": {
    prompt: "たとえどんなに( )、賛成する人が少なければ実行できない。",
    choices: ["いい案だったら", "いい案でも", "案がなかったら", "どれも適切ではない"],
    answer: 1
  }
};

test("N3 manual additional ambiguity fixes stay synchronized across legacy and canonical sources", () => {
  for (const [id, expected] of Object.entries(cases)) {
    const legacy = legacyContext.window.N3_MANUAL_QUESTIONS.find(question => question.id === id);
    const canonicalQuestion = canonical.find(question => question.id === id);
    assert.ok(legacy, id + " legacy question exists");
    assert.ok(canonicalQuestion, id + " canonical question exists");
    assert.equal(legacy.prompt, expected.prompt, id + " legacy prompt");
    assert.equal(canonicalQuestion.source.prompt, expected.prompt, id + " canonical prompt");
    assert.deepEqual(Array.from(legacy.choices), expected.choices, id + " legacy choices");
    assert.deepEqual(canonicalQuestion.choices.map(choice => choice.text), expected.choices, id + " canonical choices");
    assert.equal(legacy.answer, expected.answer, id + " legacy answer");
    assert.equal(canonicalQuestion.answer.choiceId, id + ":choice:0" + (expected.answer + 1), id + " canonical answer");
    if (expected.french) {
      assert.equal(frenchContext.window.N3_MANUAL_PROMPT_TRANSLATIONS_FR[id], expected.french, id + " French prompt");
      assert.equal(canonicalQuestion.translations.fr.prompt, expected.french, id + " canonical French prompt");
    }
  }
});


test("all 107 N3 manual prompts, choices, answers and French prompts are synchronized", () => {
  const manual = legacyContext.window.N3_MANUAL_QUESTIONS.filter(question => question.id.startsWith("n3-manual-"));
  assert.equal(manual.length, 107);

  for (const question of manual) {
    const canonicalQuestion = canonical.find(item => item.id === question.id);
    assert.ok(canonicalQuestion, question.id + " canonical question exists");
    assert.equal(canonicalQuestion.source.prompt, question.prompt, question.id + " Japanese prompt");
    assert.deepEqual(canonicalQuestion.choices.map(choice => choice.text), Array.from(question.choices), question.id + " choices");
    assert.equal(
      canonicalQuestion.answer.choiceId,
      question.id + ":choice:" + String(question.answer + 1).padStart(2, "0"),
      question.id + " answer"
    );
    assert.equal(
      frenchContext.window.N3_MANUAL_PROMPT_TRANSLATIONS_FR[question.id],
      canonicalQuestion.translations.fr.prompt,
      question.id + " French prompt"
    );
  }
});
