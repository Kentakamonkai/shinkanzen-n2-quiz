"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const bank = JSON.parse(fs.readFileSync(
  path.join(__dirname, "..", "data", "kotoba-n2-base.v1.json"),
  "utf8"
));
const question = bank.find(item => item.id === "n2-base-004");

test("n2-base-004 localized prompts do not reveal the answer choice", () => {
  assert.ok(question, "canonical question must exist");
  assert.equal(question.source.prompt, "空が急に暗くなったかと思うと、");
  assert.equal(question.choices.find(choice => choice.id === question.answer.choiceId).text, "雨が降り始めた。");
  const expectedLocales = ["fr", "en", "vi", "zh-CN", "zh-TW", "ko", "es", "it", "ne", "my", "be"];
  assert.deepEqual(Object.keys(question.translations).sort(), [...expectedLocales].sort());
  for (const locale of expectedLocales) {
    const prompt = question.translations[locale].prompt;
    assert.ok(typeof prompt === "string" && prompt.trim(), locale + " prompt must exist");
    assert.ok(!/雨が降り始めた|雨就开始下了|雨就開始下了|began to rain|started to rain|empieza a llover|cominciato a piovere|मौसम.*पानी पर्न थाल्यो|မိုးစတင်ရွာလာ|почаўся дождж|mưa bắt đầu rơi/i.test(prompt),
      locale + " prompt must not disclose that it started raining");
  }
});


test("n2-base-008 localized prompts do not reveal the answer choice", () => {
  const question = bank.find(item => item.id === "n2-base-008");
  assert.ok(question, "canonical question must exist");
  assert.equal(question.source.prompt, "彼は椅子に座ったかと思ったら、");
  assert.equal(question.choices.find(choice => choice.id === question.answer.choiceId).text, "もう眠ってしまった。");
  const expectedLocales = ["fr","en","vi","zh-CN","zh-TW","ko","es","it","ne","my","be"];
  assert.deepEqual(Object.keys(question.translations).sort(), [...expectedLocales].sort());
  for (const locale of expectedLocales) {
    const prompt = question.translations[locale].prompt;
    assert.ok(typeof prompt === "string" && prompt.trim(), locale + " prompt must exist");
    assert.ok(!/眠ってしまった|fell asleep|se durmió|se quedó dormido|addormentat|निदायो|အိပ်ပျော်သွား|заснуў|ngủ thiếp đi|睡着了|잠들어 버렸다/i.test(prompt),
      locale + " prompt must not disclose that the character fell asleep");
    assert.equal(question.translations[locale].status, "needs_review", locale + " must remain pending human review");
  }
});


test("n2-base-011 through n2-base-015 localized prompts preserve the grammar gap", () => {
  const expectedLocales = ["fr","en","vi","zh-CN","zh-TW","ko","es","it","ne","my","be"];
  const expected = {"n2-base-011":{"fr":"À l'occasion de commencer un nouvel emploi, …","en":"When starting a new job, …","vi":"Khi bắt đầu công việc mới, …","zh-CN":"开始新工作时，……","zh-TW":"開始新工作時，……","ko":"새 일을 시작할 때, …","es":"Al comenzar un nuevo trabajo, …","it":"Quando si inizia un nuovo lavoro, …","ne":"नयाँ काम सुरु गर्ने क्रममा, …","my":"အလုပ်အသစ် စတင်သည့်အခါ၊ …","be":"Прыступаючы да новай працы, …"},"n2-base-012":{"fr":"Veuillez rendre la clé à l'accueil (　　　).","en":"Please return the key to reception (　　　).","vi":"Vui lòng trả chìa khóa tại quầy lễ tân (　　　).","zh-CN":"请在前台归还钥匙（　　　）。","zh-TW":"請在前台歸還鑰匙（　　　）。","ko":"열쇠를 접수처에 반납해 주세요 (　　　).","es":"Devuelva la llave en recepción (　　　).","it":"Restituisca la chiave alla reception (　　　).","ne":"कृपया चाबी स्वागत कक्षमा बुझाउनुहोस् (　　　)।","my":"ကျေးဇူးပြု၍ ဧည့်ကြိုကောင်တာတွင် သော့ကို ပြန်အပ်ပါ (　　　)။","be":"Калі ласка, вярніце ключ на стойку рэгістрацыі (　　　)."},"n2-base-013":{"fr":"On a appelé son nom ; il s'est levé.","en":"His name was called; he stood up.","vi":"Tên anh ấy được gọi; anh ấy đứng dậy.","zh-CN":"有人叫了他的名字，他站了起来。","zh-TW":"有人叫了他的名字，他站了起來。","ko":"그의 이름이 불렸다. 그는 자리에서 일어섰다.","es":"Lo llamaron por su nombre; se levantó.","it":"Qualcuno pronunciò il suo nome; lui si alzò.","ne":"उनको नाम बोलाइयो; उनी उठे।","my":"သူ့အမည်ကို ခေါ်ခဲ့သည်။ သူ မတ်တပ်ရပ်လိုက်သည်။","be":"Назвалі яго імя; ён устаў."},"n2-base-014":{"fr":"Je ne peux pas répondre au téléphone en ce moment : j'ai une réunion.","en":"I can't answer the phone right now; I have a meeting.","vi":"Hiện giờ tôi không thể nghe điện thoại; tôi có cuộc họp.","zh-CN":"我现在不能接电话；我有一个会议。","zh-TW":"我現在不能接電話；我有一個會議。","ko":"지금은 전화를 받을 수 없습니다. 회의가 있습니다.","es":"Ahora no puedo atender el teléfono; tengo una reunión.","it":"Al momento non posso rispondere al telefono; ho una riunione.","ne":"अहिले म फोन उठाउन सक्दिनँ; मेरो बैठक छ।","my":"အခု ဖုန်းမဖြေနိုင်ပါ။ အစည်းအဝေးရှိသည်။","be":"Зараз я не магу адказаць на тэлефанаванне; у мяне нарада."},"n2-base-015":{"fr":"Le plat est encore chaud. Veuillez le déguster.","en":"The dish is still hot. Please enjoy it.","vi":"Món ăn vẫn còn nóng. Mời bạn thưởng thức.","zh-CN":"菜还热着。请慢慢享用。","zh-TW":"菜還熱著。請慢慢享用。","ko":"음식이 아직 따뜻합니다. 맛있게 드세요.","es":"El plato todavía está caliente. Por favor, disfrútelo.","it":"Il piatto è ancora caldo. La prego, lo assaggi.","ne":"खाना अझै तातो छ। कृपया खानुहोस्।","my":"အစားအစာက ပူနေသေးသည်။ သုံးဆောင်ပါ။","be":"Страва яшчэ гарачая. Калі ласка, частуйцеся."}};
  for (const [id, byLocale] of Object.entries(expected)) {
    const question = bank.find(item => item.id === id);
    assert.ok(question, id + " must exist");
    assert.deepEqual(Object.keys(question.translations).sort(), [...expectedLocales].sort());
    for (const locale of expectedLocales) {
      assert.equal(question.translations[locale].prompt, byLocale[locale], id + " " + locale + " prompt must preserve the answer boundary");
      assert.equal(question.translations[locale].status, "needs_review", id + " " + locale + " must remain pending human review");
    }
  }
});
