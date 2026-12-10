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


test("n2-base-016 through n2-base-020 localized prompts preserve the grammar gap", () => {
  const expectedLocales = ["fr","en","vi","zh-CN","zh-TW","ko","es","it","ne","my","be"];
  const expected = {"n2-base-016":{"fr":"Dans cette ville, la population est un sujet de préoccupation.","en":"The town's population is a matter of concern.","vi":"Dân số của thị trấn này là một vấn đề đáng quan tâm.","zh-CN":"这个城镇的人口问题值得关注。","zh-TW":"這個城鎮的人口問題值得關注。","ko":"이 마을의 인구는 관심을 기울여야 할 문제이다.","es":"La población de esta localidad es motivo de preocupación.","it":"La popolazione di questa città è motivo di preoccupazione.","ne":"यस सहरको जनसङ्ख्या चासोको विषय हो।","my":"ဤမြို့၏ လူဦးရေသည် စိုးရိမ်ဖွယ်ရာကိစ္စတစ်ခုဖြစ်သည်။","be":"Насельніцтва гэтага горада выклікае занепакоенасць."},"n2-base-017":{"fr":"Le train est à quai.","en":"The train is at the platform.","vi":"Tàu đang ở sân ga.","zh-CN":"列车停在站台上。","zh-TW":"列車停在月台上。","ko":"열차가 승강장에 서 있다.","es":"El tren está en el andén.","it":"Il treno è al binario.","ne":"रेल प्लेटफर्ममा छ।","my":"ရထားသည် ပလက်ဖောင်းပေါ်တွင် ရှိနေသည်။","be":"Цягнік знаходзіцца на платформе."},"n2-base-018":{"fr":"La rue commerçante de cette région connaît des changements.","en":"The shopping street in this region is undergoing changes.","vi":"Khu phố mua sắm ở địa phương này đang có những thay đổi.","zh-CN":"当地的商业街出现了一些变化。","zh-TW":"當地的商業街出現了一些變化。","ko":"이 지역의 상점가에는 변화가 나타나고 있다.","es":"La zona comercial de esta región está experimentando cambios.","it":"La zona commerciale di questa regione sta attraversando dei cambiamenti.","ne":"यस क्षेत्रको बजार क्षेत्रमा केही परिवर्तन भइरहेका छन्।","my":"ဤဒေသရှိ ဈေးဝယ်လမ်းတွင် အပြောင်းအလဲများ ဖြစ်ပေါ်နေသည်။","be":"На мясцовай гандлёвай вуліцы адбываюцца змены."},"n2-base-019":{"fr":"Il a repensé à son échec. Il a ensuite élaboré le projet suivant.","en":"He reflected on his failure. He then planned his next project.","vi":"Anh ấy suy ngẫm về thất bại của mình. Sau đó, anh ấy lập kế hoạch tiếp theo.","zh-CN":"他反思了自己的失败。随后，他制定了下一个计划。","zh-TW":"他反思了自己的失敗。隨後，他制定了下一個計畫。","ko":"그는 자신의 실패를 되돌아보았다. 그 후 다음 계획을 세웠다.","es":"Reflexionó sobre su fracaso. Después preparó el siguiente proyecto.","it":"Rifletté sul proprio fallimento. In seguito preparò il progetto successivo.","ne":"उनले आफ्नो असफलताबारे समीक्षा गरे। त्यसपछि अर्को योजना बनाए।","my":"သူသည် မိမိ၏ရှုံးနိမ့်မှုကို ပြန်လည်သုံးသပ်ခဲ့သည်။ ထို့နောက် နောက်အစီအစဉ်ကို ရေးဆွဲခဲ့သည်။","be":"Ён прааналізаваў сваю няўдачу. Пасля гэтага ён падрыхтаваў наступны праект."},"n2-base-020":{"fr":"Nous écoutions les explications ; …","en":"We were listening to the explanation; …","vi":"Chúng tôi đang nghe phần giải thích thì…","zh-CN":"我们正在听说明，……","zh-TW":"我們正在聽說明，……","ko":"우리는 설명을 듣고 있었다. …","es":"Estábamos escuchando la explicación; …","it":"Stavamo ascoltando la spiegazione; …","ne":"हामी व्याख्या सुनिरहेका थियौँ; …","my":"ကျွန်ုပ်တို့သည် ရှင်းလင်းချက်ကို နားထောင်နေခဲ့သည်။ …","be":"Мы слухалі тлумачэнне; …"}};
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


test("n2-base-021 through n2-base-025 localized prompts preserve the grammar gap", () => {
  const expectedLocales = ["fr","en","vi","zh-CN","zh-TW","ko","es","it","ne","my","be"];
  const expected = {"n2-base-021":{"fr":"L'enfant dormait. J'ai terminé les préparatifs du dîner.","en":"The child was asleep. I finished preparing dinner.","vi":"Đứa trẻ đang ngủ. Tôi đã chuẩn bị xong bữa tối.","zh-CN":"孩子睡着了。我把晚饭准备好了。","zh-TW":"孩子睡著了。我把晚飯準備好了。","ko":"아이는 잠들어 있었다. 나는 저녁 준비를 마쳤다.","es":"El niño dormía. Terminé de preparar la cena.","it":"Il bambino dormiva. Ho terminato di preparare la cena.","ne":"बच्चा सुतिरहेको थियो। मैले बेलुकाको खाना तयार पारेँ।","my":"ကလေး အိပ်ပျော်နေသည်။ ညစာပြင်ဆင်မှုကို ပြီးစီးစေခဲ့သည်။","be":"Дзіця спала. Я скончыў рыхтаваць вячэру."},"n2-base-022":{"fr":"Le coût de la vie est élevé et les ménages ressentent une forte pression financière.","en":"The cost of living is high, and households are under considerable financial pressure.","vi":"Chi phí sinh hoạt cao và các hộ gia đình chịu áp lực tài chính lớn.","zh-CN":"生活成本较高，家庭承受着较大的经济压力。","zh-TW":"生活成本較高，家庭承受著較大的經濟壓力。","ko":"생활비가 높아 가계가 큰 경제적 부담을 느끼고 있다.","es":"El coste de la vida es elevado y los hogares soportan una gran presión económica.","it":"Il costo della vita è elevato e le famiglie sentono una forte pressione economica.","ne":"जीवनयापनको खर्च उच्च छ र परिवारहरू ठूलो आर्थिक दबाबमा छन्।","my":"လူနေမှုစရိတ် မြင့်မားပြီး အိမ်ထောင်စုများသည် ငွေကြေးဖိအားများစွာ ခံစားနေရသည်။","be":"Кошт жыцця высокі, і хатнія гаспадаркі адчуваюць значны фінансавы ціск."},"n2-base-023":{"fr":"Elle a hésité. Finalement, elle n'a rien dit.","en":"She hesitated. In the end, she said nothing.","vi":"Cô ấy do dự. Cuối cùng, cô ấy không nói gì.","zh-CN":"她犹豫了一下。最后什么也没说。","zh-TW":"她猶豫了一下。最後什麼也沒說。","ko":"그녀는 망설였다. 결국 아무 말도 하지 않았다.","es":"Ella dudó. Al final, no dijo nada.","it":"Esitò. Alla fine non disse nulla.","ne":"उनी हिचकिचाइन्। अन्ततः केही बोलिनन्।","my":"သူမ တွန့်ဆုတ်ခဲ့သည်။ နောက်ဆုံးတွင် ဘာမျှမပြောခဲ့ပါ။","be":"Яна завагалася. Урэшце нічога не сказала."},"n2-base-024":{"fr":"La technologie et les méthodes traditionnelles sont toutes deux à prendre en considération.","en":"Both technology and traditional methods deserve consideration.","vi":"Cả công nghệ và các phương pháp truyền thống đều cần được cân nhắc.","zh-CN":"技术和传统方法都值得考虑。","zh-TW":"技術和傳統方法都值得考慮。","ko":"기술과 전통적인 방법 모두 고려할 필요가 있다.","es":"Tanto la tecnología como los métodos tradicionales merecen consideración.","it":"Sia la tecnologia sia i metodi tradizionali meritano di essere presi in considerazione.","ne":"प्रविधि र परम्परागत विधि दुवैलाई विचार गर्नुपर्छ।","my":"နည်းပညာနှင့် ရိုးရာနည်းလမ်းများကို နှစ်မျိုးစလုံး ထည့်သွင်းစဉ်းစားသင့်သည်။","be":"Варта ўлічваць як тэхналогіі, так і традыцыйныя метады."},"n2-base-025":{"fr":"J'ai comparé les documents, puis j'ai pris la décision finale.","en":"I compared the documents and then made the final decision.","vi":"Tôi đã so sánh các tài liệu rồi đưa ra quyết định cuối cùng.","zh-CN":"我比较了资料，然后作出了最终决定。","zh-TW":"我比較了資料，然後作出了最終決定。","ko":"자료를 비교한 다음 최종 결정을 내렸다.","es":"Comparé los documentos y después tomé la decisión definitiva.","it":"Ho confrontato i documenti e poi ho preso la decisione finale.","ne":"मैले कागजातहरू तुलना गरेँ र त्यसपछि अन्तिम निर्णय गरेँ।","my":"စာရွက်စာတမ်းများကို နှိုင်းယှဉ်ပြီးနောက် နောက်ဆုံးဆုံးဖြတ်ချက်ကို ချခဲ့သည်။","be":"Я параўнаў дакументы, а потым прыняў канчатковае рашэнне."}};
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


test("n2-base-026 through n2-base-030 localized prompts preserve the grammar gap", () => {
 const expectedLocales=["fr","en","vi","zh-CN","zh-TW","ko","es","it","ne","my","be"]; const expected={"n2-base-026":{"fr":"La floraison des cerisiers est magnifique. Allons les admirer.","en":"The cherry blossoms are beautiful. Let's go and see them.","vi":"Hoa anh đào đang rất đẹp. Chúng ta hãy đi ngắm hoa.","zh-CN":"樱花开得很美。我们去赏花吧。","zh-TW":"櫻花開得很美。我們去賞花吧。","ko":"벚꽃이 아름답게 피었다. 꽃구경을 가자.","es":"Los cerezos están preciosos. Vamos a contemplarlos.","it":"I ciliegi sono splendidi. Andiamo ad ammirarli.","ne":"चेरीका फूल निकै राम्रा छन्। फूल हेर्न जाऔँ।","my":"ချယ်ရီပန်းများ လှပစွာ ပွင့်နေသည်။ သွားကြည့်ကြစို့။","be":"Сакуры цудоўна цвітуць. Давайце палюбуемся імі."},"n2-base-027":{"fr":"Mon frère aîné est sociable. Mon cadet a du mal à parler devant les gens.","en":"My older brother is sociable. My younger brother finds it difficult to speak in front of people.","vi":"Anh trai tôi hòa đồng. Em trai tôi gặp khó khăn khi nói trước mọi người.","zh-CN":"哥哥很善于交际。弟弟不擅长在人前讲话。","zh-TW":"哥哥很善於交際。弟弟不擅長在人前講話。","ko":"형은 사교적이다. 남동생은 사람들 앞에서 말하는 것을 어려워한다.","es":"Mi hermano mayor es sociable. Al menor le cuesta hablar delante de la gente.","it":"Mio fratello maggiore è socievole. Il minore fatica a parlare davanti agli altri.","ne":"दाइ मिलनसार हुनुहुन्छ। भाइलाई मानिसहरूका अगाडि बोल्न गाह्रो हुन्छ।","my":"အစ်ကိုသည် ပေါင်းသင်းဆက်ဆံရေးကောင်းသည်။ ညီသည် လူရှေ့တွင် စကားပြောရန် အခက်အခဲရှိသည်။","be":"Мой старэйшы брат таварыскі. Малодшаму цяжка размаўляць перад людзьмі."},"n2-base-028":{"fr":"J'ai vécu à l'étranger. J'ai remarqué les qualités de ma propre culture.","en":"I lived abroad. I noticed the good points of my own culture.","vi":"Tôi đã sống ở nước ngoài. Tôi nhận ra những điểm tốt đẹp trong văn hóa của mình.","zh-CN":"我曾在国外生活。我注意到了自己文化的优点。","zh-TW":"我曾在國外生活。我注意到了自己文化的優點。","ko":"해외에서 생활했다. 자국 문화의 장점을 깨달았다.","es":"Viví en el extranjero. Me di cuenta de las virtudes de mi propia cultura.","it":"Ho vissuto all'estero. Ho notato i pregi della mia cultura.","ne":"म विदेशमा बसेँ। मैले आफ्नै संस्कृतिका राम्रा पक्षहरू थाहा पाएँ।","my":"နိုင်ငံခြားတွင် နေထိုင်ခဲ့သည်။ မိမိယဉ်ကျေးမှု၏ ကောင်းမွန်သောအချက်များကို သတိပြုမိခဲ့သည်။","be":"Я жыў за мяжой. Я заўважыў вартасці ўласнай культуры."},"n2-base-029":{"fr":"J'ai examiné attentivement le contenu. Je voudrais décider si nous concluons le contrat.","en":"I carefully examined the details. I would like to decide whether to sign the contract.","vi":"Tôi đã xem xét kỹ nội dung. Tôi muốn quyết định có ký hợp đồng hay không.","zh-CN":"我仔细研究了内容。我想决定是否签订合同。","zh-TW":"我仔細研究了內容。我想決定是否簽訂合同。","ko":"내용을 충분히 검토했다. 계약을 체결할지 결정하고 싶다.","es":"He examinado detenidamente el contenido. Quiero decidir si firmamos el contrato.","it":"Ho esaminato attentamente il contenuto. Vorrei decidere se stipulare il contratto.","ne":"मैले विषयवस्तु ध्यानपूर्वक जाँचेँ। सम्झौता गर्ने कि नगर्ने निर्णय गर्न चाहन्छु।","my":"အကြောင်းအရာကို သေချာစွာ စစ်ဆေးခဲ့သည်။ စာချုပ်ချုပ်ဆိုမည်၊ မဆိုမည်ကို ဆုံးဖြတ်လိုသည်။","be":"Я ўважліва вывучыў змест. Я хацеў бы вырашыць, ці заключаць кантракт."},"n2-base-030":{"fr":"Je vous informerai. Les résultats seront bientôt disponibles.","en":"I will inform you. The results will be available.","vi":"Tôi sẽ thông báo cho bạn. Kết quả sẽ có.","zh-CN":"我会通知您。结果将会公布。","zh-TW":"我會通知您。結果將會公布。","ko":"알려 드리겠습니다. 결과가 나올 예정입니다.","es":"Se lo comunicaré. Los resultados estarán disponibles.","it":"La informerò. I risultati saranno disponibili.","ne":"म तपाईंलाई जानकारी दिनेछु। नतिजा उपलब्ध हुनेछ।","my":"အသိပေးပါမည်။ ရလဒ်များကို ရရှိနိုင်မည်ဖြစ်သည်။","be":"Я паведамлю вам. Вынікі будуць вядомыя."}};
 for(const [id,byLocale] of Object.entries(expected)){const question=bank.find(item=>item.id===id);assert.ok(question,id+" must exist");assert.deepEqual(Object.keys(question.translations).sort(),[...expectedLocales].sort());for(const locale of expectedLocales){assert.equal(question.translations[locale].prompt,byLocale[locale],id+" "+locale+" prompt must preserve the answer boundary");assert.equal(question.translations[locale].status,"needs_review",id+" "+locale+" must remain pending human review");}}
});
