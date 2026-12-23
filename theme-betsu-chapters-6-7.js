"use strict";
(function (root) {
  const D = root && root.THEME_BETSU_DATA;
  if (!D) throw new Error("THEME_BETSU_DATA must load before chapter 6–7 data");
  const vocabulary = [
    [6,"むし暑い","むしあつい","lourd et humide (temps)"],
    [6,"残業する","ざんぎょうする","faire des heures supplémentaires"],
    [6,"別","べつ","différent ; autre"],
    [6,"料金","りょうきん","tarif ; frais"],
    [6,"特急","とっきゅう","train express limité"],
    [6,"車内","しゃない","intérieur d'un véhicule"],
    [6,"乗車する","じょうしゃする","monter dans un véhicule"],
    [6,"券","けん","billet ; ticket"],
    [6,"必要","ひつよう","nécessaire"],
    [6,"間違う","まちがう","se tromper"],
    [6,"アナウンスする","","faire une annonce"],
    [6,"ちょっとした","","petit ; léger ; anodin"],
    [6,"気にかかる","きにかかる","préoccuper ; rester à l'esprit"],
    [6,"敬語","けいご","langage honorifique"],
    [6,"気に入る","きにいる","plaire ; apprécier"],
    [6,"感じる","かんじる","ressentir ; éprouver"],
    [6,"～について","","au sujet de ; concernant"],
    [6,"投書する","とうしょする","envoyer une lettre à un journal"],
    [6,"残す","のこす","laisser ; garder"],
    [6,"～とか","","des choses comme… ; par exemple…"],
    [6,"できるだけ","","autant que possible"],
    [6,"離れる","はなれる","s'éloigner ; être séparé"],
    [6,"命令する","めいれいする","ordonner ; donner un ordre"],
    [6,"禁止する","きんしする","interdire"],
    [6,"うんざりする","","en avoir assez ; être écœuré"],
    [6,"目にする","めにする","voir ; apercevoir"],
    [6,"～といっても","","même si l'on dit que…"],
    [6,"思いやり","おもいやり","considération ; attention envers autrui"],
    [6,"伝わる","つたわる","être transmis ; parvenir"],
    [6,"もの","","chose ; élément"],
    [6,"つもり","","intention ; conviction d'avoir fait"],
    [6,"たしかに","","certainement ; il est vrai que"],
    [7,"外見","がいけん","apparence extérieure"],
    [7,"化粧する","けしょうする","se maquiller"],
    [7,"ポスター","","affiche"],
    [7,"気にする","きにする","se soucier de ; faire attention à"],
    [7,"地味な","じみな","sobre ; discret ; peu voyant"],
    [7,"理由","りゆう","raison ; motif"],
    [7,"～によって","","selon ; par ; à cause de"],
    [7,"もちろん","","bien sûr ; naturellement"],
    [7,"無視する","むしする","ignorer"],
    [7,"同時に","どうじに","en même temps ; simultanément"],
    [7,"中身","なかみ","contenu ; intérieur"],
    [7,"化粧品","けしょうひん","produit cosmétique"],
    [7,"まるで","","comme si ; tout à fait comme"],
    [7,"影響する","えいきょうする","avoir une influence sur"],
    [7,"話題","わだい","sujet de conversation ; sujet d'actualité"],
    [7,"名刺","めいし","carte de visite"],
    [7,"安心する","あんしんする","être rassuré"],
    [7,"とはいえ","","cela dit ; bien que"],
    [7,"など","","etc. ; et autres"],
    [7,"努力する","どりょくする","faire des efforts"],
    [7,"判断する","はんだんする","juger ; décider"],
    [7,"売れる","うれる","se vendre ; être populaire"],
    [7,"スター","","vedette ; star"],
    [7,"表す","あらわす","exprimer ; représenter"],
    [7,"進学する","しんがくする","poursuivre ses études"],
    [7,"会社名","かいしゃめい","nom de l'entreprise"],
    [7,"部長","ぶちょう","chef de service ; directeur de département"],
    [7,"人間","にんげん","être humain"],
    [7,"理想","りそう","idéal"],
    [7,"手術する","しゅじゅつする","opérer ; subir une opération"],
    [7,"選挙する","せんきょする","organiser/participer à une élection"],
    [7,"首をかしげる","くびをかしげる","pencher la tête, perplexe"],
    [7,"制服","せいふく","uniforme"],
    [7,"決める","きめる","décider ; fixer"],
    [7,"肩書き","かたがき","titre ; fonction professionnelle"],
    [7,"信頼する","しんらいする","faire confiance à"],
    [7,"突然","とつぜん","soudainement"],
    [7,"せっかく","","puisque l'occasion se présente ; après avoir fait l'effort de"]
  ];
  const grammar = [
    [6,"～とか～とか","citer des exemples représentatifs, sans énumération exhaustive","N / V forme simple + とか、N / V forme simple + とか",[
      "週末は映画を見るとか、友達と食事をするとかして過ごします。",
      "日本語を上手に話すために、ニュースを聞くとか、本を読むとかしています。",
      "旅行に行くときは、パスポートを確認するとか、ホテルを予約するとか、準備が必要です。"
    ]],
    [6,"～といっても","nuancer une affirmation : la réalité est moins importante ou différente de ce que l'on imagine","N / V forme simple + といっても",[
      "日本に住んでいるといっても、まだ来て三か月しかたっていません。",
      "料理ができるといっても、簡単なものしか作れません。",
      "旅行するといっても、近くの町へ日帰りで行くだけです。"
    ]],
    [6,"～ものだ","exprimer une généralité, une caractéristique ou une règle communément admise","V forme simple / adjectif + ものだ",[
      "人の話を聞くときは、最後まで静かに聞くものです。",
      "困っている人がいたら、できるだけ助けてあげたいものです。",
      "初めて会う人には、丁寧な言葉を使うものです。"
    ]],
    [6,"～ものではない","exprimer une conduite à ne pas adopter ; reproche ou interdiction morale","V dictionnaire + ものではない",[
      "相手の気持ちを考えずに、ひどいことを言うものではありません。",
      "人の話を最後まで聞かずに、途中で決めつけるものではありません。",
      "公共の場所で、大きな声で人をからかうものではありません。"
    ]],
    [6,"～たつもり","exprimer la conviction d'avoir fait quelque chose, parfois différente de la réalité","Vた + つもり",[
      "相手に説明したつもりだったが、内容がうまく伝わっていなかった。",
      "鍵をかばんに入れたつもりだったのに、家に置いたままだった。",
      "みんなに連絡したつもりだったが、一人に伝えるのを忘れていた。"
    ]],
    [7,"～まで","indiquer une limite ou une étendue, d'un point de départ jusqu'à un point final","N から N まで",[
      "この店は子どもから大人まで、幅広い年齢の人に人気がある。",
      "駅から学校まで歩いても、十分ぐらいしかかかりません。",
      "彼は朝から夜遅くまで、休まずに働いていた。"
    ]],
    [7,"～によって（手段・方法）","indiquer le moyen ou la méthode par lesquels on obtient un résultat","N / V dictionnaire + こと + によって",[
      "毎日声に出して練習することによって、発音が少しずつよくなった。",
      "インターネットによって、世界中の情報を簡単に集められる。",
      "外国語を学ぶことによって、違う文化や考え方を知ることができる。"
    ]],
    [7,"～によって（原因）","indiquer la cause ou l'origine d'un événement ou d'un changement","N + によって",[
      "台風によって、電車や飛行機などの交通機関に大きな影響が出た。",
      "新しい道路の開発によって、町の様子が大きく変わった。",
      "電気代が上がったことによって、商品の値段も少し高くなった。"
    ]],
    [7,"せっかく","souligner qu'une occasion ou un effort particulier mérite d'être valorisé et ne devrait pas être gâché","せっかく + N / V ; せっかく～のに",[
      "せっかく日本に来たのだから、いろいろな町を見てみたい。",
      "せっかく早く準備したのに、電車が遅れてしまった。",
      "せっかく友達が作ってくれた料理なので、全部食べたい。"
    ]],
    [7,"～ことだ","donner un conseil ou indiquer ce qu'il convient de faire","V dictionnaire / Vない + ことだ",[
      "日本語が上手になりたければ、毎日少しずつ声に出して練習することです。",
      "分からない言葉があったら、そのままにしないで辞書で調べることです。",
      "試験でよい結果を出したければ、早めに準備を始めることです。"
    ]]
  ];
  const kanji = [
    [6,"残業","ざんぎょう","A"],[6,"特急","とっきゅう","A"],[6,"感じる","かんじる","A"],
    [6,"別","べつ","A"],[6,"必要","ひつよう","A"],[6,"若い","わかい","A"],
    [6,"払う","はらう","A"],[6,"間違う","まちがう","A"],[6,"投書","とうしょ","A"],
    [6,"我慢","がまん","B"],[6,"敬語","けいご","B"],[6,"一日中","いちにちじゅう","B"],
    [6,"乗車","じょうしゃ","B"],[6,"残す","のこす","B"],[6,"命令","めいれい","B"],
    [6,"券","けん","B"],[6,"離れる","はなれる","B"],[6,"禁止","きんし","B"],
    [7,"判断","はんだん","A"],[7,"突然","とつぜん","A"],[7,"負ける","まける","A"],
    [7,"制服","せいふく","A"],[7,"無視","むし","A"],[7,"努力","どりょく","A"],
    [7,"決める","きめる","A"],[7,"理想","りそう","A"],
    [7,"判断","はんだん","B"],[7,"選挙","せんきょ","B"],[7,"地味な","じみ","B"],
    [7,"肩書き","かたがき","B"],[7,"確か","たしか","B"],[7,"手術","しゅじゅつ","B"],
    [7,"影響","えいきょう","B"],[7,"進学","しんがく","B"],[7,"安心","あんしん","B"],
    [7,"人間","にんげん","B"],[7,"化粧","けしょう","B"],[7,"表す","あらわす","B"],
    [7,"名刺","めいし","B"],[7,"信頼","しんらい","B"],[7,"無視","むし","B"]
  ];
  const usageSentences = {
    "むし暑い":"今日は湿度が高くて、とても（　）ので、冷房をつけた。",
    "残業する":"締め切りに間に合わせるため、今夜は会社で（　）ことになった。",
    "別":"この二つの言葉は似ているが、意味はまったく（　）だ。",
    "料金":"このホテルは一泊の（　）に朝食代も含まれている。",
    "特急":"急いでいたので、普通電車ではなく（　）に乗った。",
    "車内":"電車の（　）では、携帯電話で大きな声で話さないでください。",
    "乗車する":"切符を確認してから、指定された電車に（　）。",
    "券":"駅で新幹線の（　）を買ってから、改札に向かった。",
    "必要":"申請するには、身分証明書が（　）です。",
    "間違う":"住所を（　）と、荷物が届かないことがある。",
    "アナウンスする":"次の駅に着く前に、車掌が乗り換えについて（　）。",
    "ちょっとした":"相手を思う（　）一言が、人を安心させることもある。",
    "気にかかる":"彼が最後に言った言葉が、どうしても（　）。",
    "敬語":"目上の人と話すときは、正しい（　）を使うようにしましょう。",
    "気に入る":"店で見つけたかばんがとても（　）ので、買うことにした。",
    "感じる":"相手の表情を見て、何か困っているのではないかと（　）。",
    "～について":"先生は、日本の敬語の使い方（　）説明してくれた。",
    "投書する":"駅の案内表示について意見があり、新聞社に（　）ことにした。",
    "残す":"大切な書類なので、コピーを一枚（　）ことにした。",
    "～とか":"休日は本を読む（　）、映画を見たりして過ごします。",
    "できるだけ":"相手に誤解されないように、（　）分かりやすく説明したい。",
    "離れる":"危険ですから、黄色い線から十分に（　）ようにしてください。",
    "命令する":"上司が部下に一方的に（　）だけでは、よい関係は作れない。",
    "禁止する":"管理者は、安全のためにこの場所で火を使うことを（　）。",
    "うんざりする":"同じ説明を何度も聞かされて、彼はその作業に（　）ようになった。",
    "目にする":"最近、駅で外国語の案内表示を（　）機会が増えた。",
    "～といっても":"日本語が話せる（　）、難しい話が全部分かるわけではない。",
    "思いやり":"相手の立場を考えて行動することは、（　）の表れだ。",
    "伝わる":"気持ちを込めて話さなければ、本当の思いは相手に（　）ない。",
    "もの":"机の上に置いてある（　）を、箱の中に片づけてください。",
    "つもり":"冗談の（　）で言ったのに、相手を怒らせてしまった。",
    "たしかに":"（　）その意見には賛成できるが、別の考え方もある。",

    "外見":"人と初めて会うとき、まず相手の（　）に目が行くことがある。",
    "中身":"箱のデザインだけでなく、（　）も確認してから買いたい。",
    "判断する":"見た目だけで人の性格を（　）のはよくない。",
    "手術する":"医師は患者の病気を治すために、明日（　）予定だ。",
    "化粧する":"彼女は出かける前に、いつも丁寧に（　）。",
    "化粧品":"肌に合う（　）を選ぶために、成分をよく確認した。",
    "選挙する":"来月、市長を決めるために市民が（　）予定だ。",
    "ポスター":"駅の壁に、新しい映画の（　）が何枚も貼ってある。",
    "まるで":"彼は日本に十年住んでいたので、（　）日本人のように話す。",
    "売れる":"この店のパンはとても人気があり、毎朝すぐに（　）。",
    "首をかしげる":"説明を聞いても納得できず、彼は不思議そうに（　）。",
    "気にする":"周りの人の評価をあまり（　）すぎないほうがいい。",
    "同時に":"二つの仕事を（　）進めるのは簡単ではない。",
    "影響する":"睡眠不足は、次の日の集中力に大きく（　）。",
    "スター":"その俳優は若い人たちの間で人気のある（　）だ。",
    "制服":"この学校では、学生は毎日同じ（　）を着ている。",
    "地味な":"彼女は派手な服より、色が落ち着いた（　）服が好きだ。",
    "表す":"このマークは、危険を（　）ものだ。",
    "話題":"新しい映画は、公開されてからずっと（　）になっている。",
    "進学する":"高校を卒業した後、大学に（　）ことを決めた。",
    "決める":"進路について家族とよく相談してから、最終的に（　）ことにした。",
    "理由":"彼が会議に来なかった（　）を、あとで本人に聞いた。",
    "名刺":"初めて取引先の人に会ったので、まず自分の（　）を渡した。",
    "会社名":"書類には、住所だけでなく正しい（　）も記入してください。",
    "肩書き":"名刺には名前だけでなく、会社での（　）も書かれている。",
    "～によって":"毎日の練習（　）、発音を少しずつ改善できた。",
    "安心する":"無事に家に着いたという連絡を受けて、家族は（　）。",
    "部長":"この部署の責任者は田中（　）です。",
    "信頼する":"約束を守る人だから、私は彼を（　）ことにした。",
    "もちろん":"説明を聞けば、（　）誰でもすぐに理解できるとは限らない。",
    "とはいえ":"経験が少ない。（　）、この仕事に挑戦してみたい。",
    "人間":"人は一人で生きていけない、社会的な（　）だ。",
    "突然":"会議の途中で、（　）停電になった。",
    "無視する":"相手が話しているのに、返事をせずに（　）のは失礼だ。",
    "など":"鉛筆やノート（　）、必要な物を持ってきてください。",
    "理想":"彼女は、仕事と生活のバランスが取れた暮らしを（　）としている。",
    "せっかく":"（　）日本に来たのだから、いろいろな場所を訪ねてみたい。",
    "努力する":"目標を達成するために、毎日少しずつ（　）ことが大切だ。"
  };
  const gapTargets = {
    "～とか～とか":["映画を見るとか","ニュースを聞くとか","確認するとか"],
    "～といっても":["住んでいるといっても","できるといっても","旅行するといっても"],
    "～ものだ":["聞くものです","助けてあげたいものです","使うものです"],
    "～ものではない":["言うものではありません","決めつけるものではありません","からかうものではありません"],
    "～たつもり":["説明したつもり","入れたつもり","連絡したつもり"],
    "～まで":["子どもから大人まで","駅から学校まで","朝から夜遅くまで"],
    "～によって（手段・方法）":["練習することによって","インターネットによって","学ぶことによって"],
    "～によって（原因）":["台風によって","開発によって","上がったことによって"],
    "せっかく":["せっかく日本に来たのだから","せっかく早く準備したのに","せっかく友達が作ってくれた料理"],
    "～ことだ":["練習することです","調べることです","始めることです"]
  };
  const grammarMeanings = Object.fromEntries(grammar.map(row => [row[1], row[2]]));
  vocabulary.forEach(row => D.vocabulary.push(row));
  grammar.forEach(row => D.grammar.push(row));
  kanji.forEach(row => D.kanji.push(row));

  // Chapter 6–7 feedback translations are drafted from the Japanese terms,
  // grammar patterns and Japanese example sentences (not via the French UI).
  const localeOrder = ["vi","zh-CN","zh-TW","ko","es","it","ne","my","en","be"];
  const vocabularyTranslations = [
    ["oi nóng ẩm","闷热潮湿","悶熱潮濕","무덥고 습하다","caluroso y húmedo","afoso e umido","उमसिलो र तातो","ပူအိုက်စိုစွတ်သော","hot and humid","душны і вільготны"],
    ["làm thêm giờ","加班","加班","야근하다","hacer horas extra","fare gli straordinari","अतिरिक्त समय काम गर्नु","အချိန်ပိုလုပ်သည်","to work overtime","працаваць звышурочна"],
    ["khác; riêng biệt","不同；另外","不同；另外","다르다; 별개","diferente; aparte","diverso; separato","फरक; छुट्टै","ကွဲပြားသော၊ သီးခြား","different; separate","іншы; асобны"],
    ["phí; lệ phí","费用；收费","費用；收費","요금; 비용","tarifa; cargo","tariffa; costo","शुल्क; भाडा","အခကြေးငွေ၊ ကုန်ကျစရိတ်","fee; charge","плата; кошт"],
    ["tàu tốc hành đặc biệt","特快列车","特快列車","특급열차","tren expreso limitado","treno espresso limitato","सीमित द्रुत रेल","အမြန်ရထား","limited express train","экспрэсны цягнік"],
    ["bên trong phương tiện","车内；车厢内","車內；車廂內","차량 내부","interior del vehículo","interno del veicolo","सवारीसाधनको भित्री भाग","ယာဉ်အတွင်းပိုင်း","inside a vehicle","унутры транспартнага сродку"],
    ["lên xe; lên tàu","乘车；上车","乘車；上車","승차하다","subir a un vehículo","salire su un mezzo","सवारीमा चढ्नु","ယာဉ်ပေါ်တက်သည်","to board a vehicle","сесці ў транспарт"],
    ["vé; phiếu","票；券","票；券","표; 권","billete; vale","biglietto; tagliando","टिकट; कुपन","လက်မှတ်","ticket; pass","квіток; талон"],
    ["cần thiết","必要","必要","필요하다","necesario","necessario","आवश्यक","လိုအပ်သော","necessary","неабходны"],
    ["nhầm; mắc lỗi","弄错；犯错","弄錯；犯錯","틀리다; 실수하다","equivocarse; cometer un error","sbagliare; commettere un errore","गल्ती गर्नु","မှားယွင်းသည်","to make a mistake","памыліцца"],
    ["thông báo; phát thông báo","播报；发布通知","播報；發布通知","안내 방송을 하다","hacer un anuncio","fare un annuncio","सूचना प्रसारण गर्नु","ကြေညာချက်ထုတ်ပြန်သည်","to make an announcement","зрабіць аб'яву"],
    ["nhỏ; không đáng kể","小小的；轻微的","小小的；輕微的","사소한; 약간의","pequeño; leve; menor","piccolo; lieve; modesto","सानो; हल्का; सामान्य","သေးငယ်သော၊ အနည်းငယ်သော","small; slight; minor","невялікі; нязначны"],
    ["bận tâm; canh cánh trong lòng","挂心；在意","掛心；在意","마음에 걸리다","preocupar; quedarse en la mente","preoccupare; restare in mente","मनमा खट्किनु; चिन्ता लाग्नु","စိတ်ထဲစွဲနေသည်၊ စိုးရိမ်စေသည်","to be on one's mind; to worry","не выходзіць з галавы; турбаваць"],
    ["ngôn ngữ kính ngữ","敬语","敬語","경어; 높임말","lenguaje honorífico","linguaggio onorifico","आदरार्थी भाषा","ယဉ်ကျေးသုံးနှုန်းသော ဘာသာစကား","honorific language","ганаровая мова"],
    ["thích; ưng ý","喜欢；中意","喜歡；中意","마음에 들다","gustar; agradar","piacere; essere gradito","मन पर्नु","နှစ်သက်သည်","to like; to appeal to","падабацца"],
    ["cảm nhận; cảm thấy","感受；感觉","感受；感覺","느끼다","sentir; percibir","sentire; percepire","महसुस गर्नु","ခံစားသည်","to feel; to sense","адчуваць"],
    ["về; liên quan đến","关于；有关","關於；有關","~에 관하여","sobre; acerca de","riguardo a; circa","बारेमा; सम्बन्धमा","နှင့်ပတ်သက်၍","about; regarding","пра; адносна"],
    ["gửi thư góp ý cho báo","向报社投稿","向報社投稿","신문에 투고하다","enviar una carta a un periódico","inviare una lettera a un giornale","पत्रिकामा पत्र पठाउनु","သတင်းစာသို့ စာပို့သည်","to write to a newspaper","напісаць у газету"],
    ["để lại; giữ lại","留下；保留","留下；保留","남기다; 보존하다","dejar; conservar","lasciare; conservare","छोड्नु; जोगाएर राख्नु","ချန်ထားသည်၊ သိမ်းထားသည်","to leave; to keep","пакінуць; захаваць"],
    ["như là…; chẳng hạn như…","……之类；例如……","……之類；例如……","~라든가; ~같은 것","cosas como…; por ejemplo…","cose come…; per esempio…","जस्तै…; उदाहरणका लागि…","…စသည်တို့၊ ဥပမာ…","things like…; for example…","напрыклад…; такія рэчы, як…"],
    ["càng nhiều càng tốt; hết sức có thể","尽可能","盡可能","가능한 한","en la medida de lo posible","per quanto possibile","सकेसम्म","တတ်နိုင်သမျှ","as much as possible","наколькі магчыма"],
    ["rời xa; cách xa","离开；远离","離開；遠離","떨어지다; 멀어지다","alejarse; separarse","allontanarsi; separarsi","टाढा हुनु; अलग हुनु","ခွာသွားသည်၊ ဝေးကွာသည်","to move away; to be separated","адысці; аддаліцца"],
    ["ra lệnh; chỉ thị","命令","命令","명령하다","ordenar; dar instrucciones","ordinare; impartire istruzioni","आदेश दिनु","အမိန့်ပေးသည်","to order; to command","загадаць; аддаць загад"],
    ["cấm; nghiêm cấm","禁止","禁止","금지하다","prohibir","vietare","निषेध गर्नु","တားမြစ်သည်","to prohibit; to ban","забараніць"],
    ["chán ngấy; phát ngán","厌烦；受够了","厭煩；受夠了","진저리가 나다","estar harto; estar cansado de","essere stufo; esserne esasperato","दिक्क हुनु; वाक्क हुनु","စိတ်ကုန်သည်၊ ငြီးငွေ့သည်","to be fed up; to be sick of","надакучыць; быць па горла"],
    ["nhìn thấy; bắt gặp","看到；目睹","看到；目睹","눈에 띄다; 보다","ver; encontrarse con","vedere; imbattersi in","देख्नु; नजर पर्नु","မြင်တွေ့သည်","to see; to come across","убачыць; натрапіць на"],
    ["dù nói là…; tuy bảo rằng…","虽说……；即使说……","雖說……；即使說……","~라고 해도","aunque se diga que…","anche se si dice che…","भने पनि; भनिए तापनि","…လို့ဆိုပေမဲ့","even though one says…","хоць і кажуць, што…"],
    ["sự quan tâm; lòng trắc ẩn","体贴；关怀","體貼；關懷","배려; 사려","consideración; empatía","premura; considerazione","विचारशीलता; सहानुभूति","စာနာထောက်ထားမှု","consideration; compassion","увага; спачуванне"],
    ["được truyền đạt; đến được","传达；传递","傳達；傳遞","전해지다; 전달되다","transmitirse; comunicarse","essere trasmesso; arrivare","पुग्नु; सञ्चार हुनु","ပေးပို့ရောက်ရှိသည်","to be conveyed; to get across","перадавацца; даходзіць"],
    ["đồ vật; thứ","东西；事物","東西；事物","것; 물건","cosa; objeto","cosa; oggetto","वस्तु; कुरा","အရာဝတ္ထု၊ အရာ","thing; object","рэч; прадмет"],
    ["ý định; cho rằng mình đã làm","打算；自以为已经做过","打算；自以為已經做過","의도; 했다고 생각함","intención; creer que se ha hecho algo","intenzione; credere di aver fatto qualcosa","इरादा; आफूले गरिसकेको ठान्नु","ရည်ရွယ်ချက်၊ လုပ်ပြီးပြီဟု ထင်ခြင်း","intention; thinking one has done something","намер; лічыць, што ўжо зрабіў"],
    ["quả thật; đúng là","确实；的确","確實；的確","확실히; 정말로","ciertamente; en efecto","certamente; in effetti","निश्चय नै; वास्तवमै","အမှန်ပင်၊ တကယ်တော့","certainly; indeed","сапраўды; безумоўна"],
    ["vẻ ngoài; ngoại hình","外表；外貌","外表；外貌","외모; 겉모습","apariencia; aspecto exterior","aspetto; apparenza esteriore","बाहिरी रूप; देखावट","အပြင်ပန်းအသွင်အပြင်","appearance; outward looks","знешні выгляд; аблічча"],
    ["trang điểm","化妆","化妝","화장하다","maquillarse","truccarsi","श्रृङ्गार गर्नु","မိတ်ကပ်လိမ်းသည်","to put on makeup","рабіць макіяж"],
    ["áp phích; poster","海报","海報","포스터","cartel; póster","manifesto; poster","पोस्टर","ပိုစတာ","poster","плакат"],
    ["để ý; bận tâm đến","在意；介意","在意；介意","신경 쓰다","preocuparse por; fijarse en","preoccuparsi di; fare attenzione a","चासो राख्नु; वास्ता गर्नु","ဂရုစိုက်သည်၊ စိတ်ထဲထားသည်","to care about; to mind","турбавацца пра; зважаць на"],
    ["đơn giản; kín đáo; không nổi bật","朴素的；不起眼的","樸素的；不起眼的","수수한; 눈에 띄지 않는","sobrio; discreto; poco llamativo","sobrio; discreto; poco appariscente","साधारण; शान्त; नचम्किने","ရိုးရှင်းသော၊ မထင်ရှားသော","plain; subdued; inconspicuous","сціплы; непрыкметны"],
    ["lý do; nguyên nhân","理由；原因","理由；原因","이유; 까닭","razón; motivo","ragione; motivo","कारण; वजह","အကြောင်းရင်း","reason; cause","прычына; падстава"],
    ["tùy theo; bởi; do","根据；通过；由于","根據；透過；由於","~에 따라; ~에 의해","según; por; debido a","a seconda di; per mezzo di; a causa di","अनुसार; द्वारा; कारणले","အပေါ်မူတည်၍၊ ကြောင့်","depending on; by; due to","у залежнасці ад; з дапамогай; з-за"],
    ["tất nhiên; dĩ nhiên","当然","當然","물론","por supuesto; desde luego","naturalmente; ovviamente","अवश्य; पक्कै","သေချာပေါက်၊ ဟုတ်တာပေါ့","of course; certainly","вядома; безумоўна"],
    ["phớt lờ; làm ngơ","无视；忽略","無視；忽略","무시하다","ignorar; hacer caso omiso","ignorare; non tenere conto di","बेवास्ता गर्नु","လျစ်လျူရှုသည်","to ignore; to disregard","ігнараваць; не звяртаць увагі"],
    ["đồng thời; cùng lúc","同时","同時","동시에","al mismo tiempo; simultáneamente","allo stesso tempo; simultaneamente","एकै समयमा","တစ်ချိန်တည်းမှာ","at the same time; simultaneously","адначасова"],
    ["bên trong; nội dung","内容；里面","內容；裡面","내용물; 속","contenido; interior","contenuto; interno","भित्री भाग; सामग्री","အတွင်းပါဝင်သည့်အရာ","contents; inside","змесціва; унутраная частка"],
    ["mỹ phẩm","化妆品","化妝品","화장품","cosméticos","cosmetici","प्रसाधन सामग्री","အလှကုန်ပစ္စည်း","cosmetics","касметыка"],
    ["y như thể; hoàn toàn như","仿佛；简直像","彷彿；簡直像","마치 ~처럼","como si; exactamente como","come se; proprio come","मानौँ; ठ्याक्कै जस्तै","…သကဲ့သို့၊ တကယ်ပဲ…လို","as if; just like","нібы; зусім як"],
    ["ảnh hưởng; tác động","影响","影響","영향을 주다","influir; afectar","influenzare; avere effetto su","प्रभाव पार्नु","သက်ရောက်မှုရှိသည်","to influence; to affect","уплываць; аказваць уздзеянне"],
    ["chủ đề; đề tài","话题；主题","話題；主題","화제; 주제","tema; asunto de conversación","argomento; tema di conversazione","विषय; चर्चाको विषय","ဆွေးနွေးစရာအကြောင်းအရာ","topic; subject of conversation","тэма; прадмет размовы"],
    ["danh thiếp","名片","名片","명함","tarjeta de visita","biglietto da visita","व्यवसायिक कार्ड","စီးပွားရေးကတ်","business card","візітная картка"],
    ["cảm thấy yên tâm; nhẹ nhõm","放心；安心","放心；安心","안심하다","sentirse aliviado; tranquilizarse","sentirsi sollevato; rassicurarsi","ढुक्क हुनु; आश्वस्त हुनु","စိတ်အေးသွားသည်","to feel relieved; to feel at ease","супакоіцца; адчуць палёгку"],
    ["tuy vậy; nói thế nhưng","话虽如此；尽管如此","話雖如此；儘管如此","그렇기는 하지만","dicho esto; aun así","ciò detto; tuttavia","त्यसो भए पनि; तैपनि","သို့သော်လည်း","that said; nevertheless","тым не менш; аднак"],
    ["vân vân; chẳng hạn như","等等；诸如","等等；諸如","등; 따위","etc.; tales como","ecc.; come ad esempio","आदि; जस्तै","စသည်တို့","etc.; and so on","і гэтак далей; напрыклад"],
    ["nỗ lực; cố gắng","努力；付出努力","努力；付出努力","노력하다","esforzarse; hacer esfuerzos","impegnarsi; fare sforzi","प्रयास गर्नु; मेहनत गर्नु","ကြိုးစားအားထုတ်သည်","to make an effort; to strive","старацца; прыкладаць намаганні"],
    ["đánh giá; phán đoán","判断；判断","判斷；判斷","판단하다","juzgar; decidir","giudicare; decidere","निर्णय गर्नु; मूल्याङ्कन गर्नु","ဆုံးဖြတ်သုံးသပ်သည်","to judge; to make a decision","меркаваць; прымаць рашэнне"],
    ["bán chạy; được ưa chuộng","畅销；受欢迎","暢銷；受歡迎","잘 팔리다; 인기가 있다","venderse bien; ser popular","vendere bene; essere popolare","राम्रोसँग बिक्री हुनु; लोकप्रिय हुनु","ရောင်းကောင်းသည်၊ လူကြိုက်များသည်","to sell well; to be popular","добра прадавацца; быць папулярным"],
    ["ngôi sao; người nổi tiếng","明星；名人","明星；名人","스타; 유명인","estrella; celebridad","star; celebrità","तारा; प्रसिद्ध व्यक्ति","ကြယ်ပွင့်၊ နာမည်ကြီးသူ","star; celebrity","зорка; знакамітасць"],
    ["biểu thị; thể hiện","表示；表达","表示；表達","나타내다; 표현하다","expresar; representar","esprimere; rappresentare","व्यक्त गर्नु; प्रतिनिधित्व गर्नु","ဖော်ပြသည်၊ ကိုယ်စားပြုသည်","to express; to represent","выражаць; прадстаўляць"],
    ["học lên bậc cao hơn","升学；继续深造","升學；繼續深造","진학하다","continuar los estudios; acceder a estudios superiores","proseguire gli studi; iscriversi all'università","उच्च शिक्षाका लागि अघि बढ्नु","အဆင့်မြင့်ပညာ ဆက်လက်သင်ယူသည်","to go on to higher education","працягнуць навучанне ў вышэйшай установе"],
    ["tên công ty","公司名称","公司名稱","회사명","nombre de la empresa","nome dell'azienda","कम्पनीको नाम","ကုမ္ပဏီအမည်","company name","назва кампаніі"],
    ["trưởng phòng; trưởng bộ phận","部门经理；部长","部門經理；部長","부장","jefe de departamento","capo reparto; direttore di dipartimento","विभाग प्रमुख","ဌာနမှူး","department manager; head of department","начальнік аддзела"],
    ["con người; loài người","人类；人","人類；人","인간; 사람","ser humano; persona","essere umano; persona","मानव; मानिस","လူသား","human being; person","чалавек; чалавечая істота"],
    ["lý tưởng; điều lý tưởng","理想","理想","이상; 이상적인 것","ideal; lo ideal","ideale","आदर्श","စံပြ","ideal","ідэал"],
    ["phẫu thuật; mổ","做手术","做手術","수술하다","operar; someterse a una operación","operare; sottoporsi a un intervento","शल्यक्रिया गर्नु; शल्यक्रिया गराउनु","ခွဲစိတ်ကုသသည်","to perform surgery; to undergo surgery","аперыраваць; перанесці аперацыю"],
    ["tổ chức bầu cử; bầu chọn","举行选举；投票选举","舉行選舉；投票選舉","선거하다; 선출하다","celebrar elecciones; elegir","tenere elezioni; eleggere","निर्वाचन गर्नु; चुन्‍नु","ရွေးကောက်ပွဲကျင်းပသည်၊ ရွေးချယ်သည်","to hold an election; to elect","правесці выбары; абраць"],
    ["nghiêng đầu tỏ vẻ thắc mắc","歪着头；疑惑地偏头","歪著頭；疑惑地偏頭","고개를 갸웃하다","inclinar la cabeza con perplejidad","inclinare la testa perplessi","अचम्म मानेर टाउको ढल्काउनु","သံသယဖြင့် ခေါင်းစောင်းသည်","to tilt one's head in puzzlement","здзіўлена схіліць галаву"],
    ["đồng phục","制服","制服","교복; 제복","uniforme","uniforme","पोशाक; वर्दी","ယူနီဖောင်း","uniform","форма; уніформа"],
    ["quyết định; ấn định","决定；确定","決定；確定","정하다; 결정하다","decidir; fijar","decidere; stabilire","निर्णय गर्नु; निश्चित गर्नु","ဆုံးဖြတ်သည်၊ သတ်မှတ်သည်","to decide; to determine","вырашыць; вызначыць"],
    ["chức danh; chức vụ","头衔；职位","頭銜；職位","직함; 직위","título; cargo profesional","titolo; qualifica professionale","पदनाम; पेशागत पद","ရာထူးအမည်","title; professional position","званне; службовая пасада"],
    ["tin tưởng; tín nhiệm","信任；信赖","信任；信賴","신뢰하다; 믿다","confiar en; tener confianza en","fidarsi di; avere fiducia in","विश्वास गर्नु","ယုံကြည်သည်","to trust; to have confidence in","давяраць"],
    ["đột nhiên; bất ngờ","突然","突然","갑자기","de repente; súbitamente","all'improvviso; improvvisamente","अचानक","ရုတ်တရက်","suddenly; unexpectedly","раптоўна; нечакана"],
    ["đã cất công; nhân dịp hiếm có","难得；特意；好不容易","難得；特意；好不容易","모처럼; 어렵게 얻은 기회에","ya que se ha hecho el esfuerzo; aprovechando la ocasión","visto lo sforzo fatto; già che se ne ha l'occasione","यति प्रयास गरेर; राम्रो अवसर भएकाले","အခွင့်အရေးရခိုက်၊ အားထုတ်ထားသည့်အတွက်","since one has taken the trouble; making the most of an opportunity","раз ужо прыклаў намаганні; скарыстаўшыся нагодай"]
  ];
  const grammarTranslations = [
    ["nêu ví dụ tiêu biểu mà không liệt kê hết","列举代表性例子，不作穷尽列举","列舉代表性例子，不作窮盡列舉","예를 들지만 전부 열거하지는 않음","citar ejemplos representativos sin enumerarlos todos","citare esempi rappresentativi senza elencarli tutti","सबै नसमेटी प्रतिनिधिमूलक उदाहरण दिनु","အားလုံးမဟုတ်ဘဲ ကိုယ်စားပြုဥပမာများ ဖော်ပြခြင်း","to give representative examples without listing everything","прыводзіць тыповыя прыклады без поўнага пераліку"],
    ["làm dịu một khẳng định: thực tế ít hơn hoặc khác với điều người ta hình dung","缓和前述说法：实际情况没有想象中那么重要或有所不同","緩和前述說法：實際情況沒有想像中那麼重要或有所不同","앞선 말을 완화하여 실제는 생각보다 덜하거나 다름을 나타냄","matizar una afirmación: la realidad es menos importante o distinta de lo que se imagina","attenuare un'affermazione: la realtà è meno importante o diversa da quanto si immagina","कथनलाई सीमित गर्दै वास्तविकता सोचेजस्तो महत्त्वपूर्ण वा फरक नभएको जनाउनु","ပြောဆိုချက်ကို လျှော့ပေါ့၍ အမှန်တကယ်အခြေအနေသည် ထင်ထားသည်ထက် နည်းသည် သို့မဟုတ် ကွဲပြားသည်ဟု ဖော်ပြခြင်း","to qualify a statement: reality is less significant or different from what one imagines","удакладніць сцвярджэнне: рэальнасць менш значная або адрозніваецца ад уяўлення"],
    ["diễn tả điều khái quát, đặc điểm hoặc quy tắc thường được thừa nhận","表示普遍事实、特征或公认的规则","表示普遍事實、特徵或公認的規則","일반적인 사실이나 특징, 널리 인정되는 규칙을 나타냄","expresar una generalidad, una característica o una regla comúnmente aceptada","esprimere una generalità, una caratteristica o una regola comunemente riconosciuta","सामान्य सत्य, विशेषता वा सर्वमान्य नियम व्यक्त गर्नु","ယေဘုယျအချက်၊ လက္ခဏာ သို့မဟုတ် အများလက်ခံထားသော စည်းမျဉ်းကို ဖော်ပြခြင်း","to express a general truth, characteristic, or commonly accepted rule","выказваць агульную ісціну, характарыстыку або агульнапрынятае правіла"],
    ["diễn tả hành vi không nên làm; lời trách móc hoặc cấm đoán về mặt đạo đức","表示不应采取的行为；带有责备或道德禁止的语气","表示不應採取的行為；帶有責備或道德禁止的語氣","해서는 안 되는 행동이나 도덕적인 비난·금지를 나타냄","expresar una conducta que no debe adoptarse; reproche o prohibición moral","esprimere un comportamento da evitare; rimprovero o divieto morale","गर्न नहुने व्यवहार, आलोचना वा नैतिक निषेध व्यक्त गर्नु","မပြုလုပ်သင့်သော အပြုအမူ၊ အပြစ်တင်ခြင်း သို့မဟုတ် ကိုယ်ကျင့်တရားဆိုင်ရာ တားမြစ်ချက်ကို ဖော်ပြခြင်း","to express conduct one should not engage in; a reproach or moral prohibition","выказваць недапушчальныя паводзіны, папрок або маральную забарону"],
    ["diễn tả niềm tin rằng mình đã làm một việc, đôi khi khác với thực tế","表示自己确信做过某事，但有时与实际情况不同","表示自己確信做過某事，但有時與實際情況不同","어떤 일을 했다고 생각하거나 확신하지만 실제와 다를 수 있음을 나타냄","expresar la convicción de haber hecho algo, aunque a veces no coincida con la realidad","esprimere la convinzione di aver fatto qualcosa, talvolta diversa dalla realtà","केही गरिसकेको विश्वास, जुन कहिलेकाहीँ वास्तविकतासँग फरक हुन्छ, व्यक्त गर्नु","တစ်စုံတစ်ရာကို လုပ်ပြီးပြီဟု ယုံကြည်ခြင်း၊ တစ်ခါတစ်ရံ အမှန်တရားနှင့် ကွဲပြားခြင်းကို ဖော်ပြခြင်း","to express the belief that one has done something, sometimes contrary to reality","выказваць упэўненасць, што нешта зрабіў, хоць гэта можа не адпавядаць рэчаіснасці"],
    ["chỉ giới hạn hoặc phạm vi từ điểm bắt đầu đến điểm kết thúc","表示从起点到终点的界限或范围","表示從起點到終點的界限或範圍","시작점부터 끝점까지의 한계나 범위를 나타냄","indicar un límite o una extensión desde un punto inicial hasta uno final","indicare un limite o un'estensione da un punto di partenza a uno finale","सुरु बिन्दुदेखि अन्तिम बिन्दुसम्मको सीमा वा दायरा जनाउनु","အစမှ အဆုံးအထိ ကန့်သတ်ချက် သို့မဟုတ် အကျယ်အဝန်းကို ဖော်ပြခြင်း","to indicate a limit or range from a starting point to an endpoint","абазначаць мяжу або дыяпазон ад пачатковага да канчатковага пункта"],
    ["chỉ phương tiện hoặc phương pháp giúp đạt được kết quả","表示取得某种结果所使用的手段或方法","表示取得某種結果所使用的手段或方法","결과를 얻기 위한 수단이나 방법을 나타냄","indicar el medio o método por el que se obtiene un resultado","indicare il mezzo o il metodo con cui si ottiene un risultato","नतिजा प्राप्त गर्ने साधन वा तरिका जनाउनु","ရလဒ်ရရှိရန် အသုံးပြုသော နည်းလမ်း သို့မဟုတ် ကိရိယာကို ဖော်ပြခြင်း","to indicate the means or method by which a result is achieved","абазначаць сродак або спосаб дасягнення выніку"],
    ["chỉ nguyên nhân hoặc nguồn gốc của một sự việc hay thay đổi","表示事件或变化的原因或来源","表示事件或變化的原因或來源","사건이나 변화의 원인 또는 출처를 나타냄","indicar la causa u origen de un suceso o cambio","indicare la causa o l'origine di un evento o cambiamento","घटना वा परिवर्तनको कारण वा स्रोत जनाउनु","ဖြစ်ရပ် သို့မဟုတ် ပြောင်းလဲမှု၏ အကြောင်းရင်း သို့မဟုတ် မူလကို ဖော်ပြခြင်း","to indicate the cause or origin of an event or change","абазначаць прычыну або паходжанне падзеі ці змены"],
    ["nhấn mạnh rằng một cơ hội hoặc nỗ lực đặc biệt đáng được trân trọng và không nên bị lãng phí","强调难得的机会或付出的努力值得珍惜，不应白白浪费","強調難得的機會或付出的努力值得珍惜，不應白白浪費","특별한 기회나 노력을 소중히 여기고 헛되이 하지 말아야 함을 강조함","subrayar que una ocasión o un esfuerzo especial merece valorarse y no desperdiciarse","sottolineare che un'occasione o uno sforzo particolare va apprezzato e non sprecato","विशेष अवसर वा प्रयासको कदर गर्नुपर्छ र खेर जान दिनु हुँदैन भन्ने जोड दिनु","အထူးအခွင့်အရေး သို့မဟုတ် ကြိုးစားအားထုတ်မှုကို တန်ဖိုးထားပြီး အလဟဿမဖြစ်စေရန် အလေးပေးခြင်း","to emphasize that a special opportunity or effort should be valued and not wasted","падкрэсліваць, што асаблівую магчымасць або намаганне трэба цаніць і не марнаваць"],
    ["đưa ra lời khuyên hoặc chỉ điều nên làm","提出建议或说明适当的做法","提出建議或說明適當的做法","조언하거나 해야 할 일을 나타냄","dar un consejo o indicar lo que conviene hacer","dare un consiglio o indicare cosa è opportuno fare","सल्लाह दिनु वा के गर्नु उपयुक्त हुन्छ भन्ने जनाउनु","အကြံပေးခြင်း သို့မဟုတ် ပြုလုပ်သင့်သည့်အရာကို ဖော်ပြခြင်း","to give advice or indicate what one should do","даваць параду або ўказваць, што варта зрабіць"]
  ];
  if (vocabularyTranslations.length !== vocabulary.length || grammarTranslations.length !== grammar.length) {
    throw new Error("Theme-betsu localization inventory mismatch for chapters 6–7");
  }
  const vocabularyOffset = D.vocabulary.length - vocabulary.length;
  const grammarOffset = D.grammar.length - grammar.length;

  // French grammar feedback uses the French gloss already present beside each
  // Japanese grammar pattern; this remains distinct from sentence translation.
  for (let index = 0; index < grammarOffset; index++) {
    const row = D.grammar[index];
    row[4].forEach((_, exampleIndex) => {
      const sourceId = "grammar-" + row[0] + "-" + (index + 1) + "-example-" + (exampleIndex + 1);
      const entry = D.localizedMeanings[sourceId];
      if (entry && typeof row[2] === "string" && row[2].trim()) {
        entry.translations = { ...entry.translations, fr: row[2] };
        entry.frenchSourceField = "theme-betsu-data.js / French grammar gloss";
      }
    });
  }
  function localizedEntry(values, source, frenchValue) {
    if (values.length !== localeOrder.length || values.some(value => typeof value !== "string" || !value.trim())) {
      throw new Error("Incomplete chapter 6–7 localized meaning: " + source);
    }
    const translations = Object.fromEntries(localeOrder.map((locale, index) => [locale, values[index]]));
    if (typeof frenchValue === "string" && frenchValue.trim()) translations.fr = frenchValue;
    return {
      status: "needs_review",
      sourceField: source,
      ...(typeof frenchValue === "string" && frenchValue.trim()
        ? { frenchSourceField: "theme-betsu-chapters-6-7.js / French grammar gloss" }
        : {}),
      translations
    };
  }
  vocabularyTranslations.forEach((values, index) => {
    const row = vocabulary[index];
    const sourceId = "vocabulary-" + row[0] + "-" + (vocabularyOffset + index + 1);
    D.localizedMeanings[sourceId] = localizedEntry(values, "ja.term + ja.usageSentence");
  });
  grammarTranslations.forEach((values, index) => {
    const row = grammar[index];
    const grammarIndex = grammarOffset + index + 1;
    row[4].forEach((_, exampleIndex) => {
      const sourceId = "grammar-" + row[0] + "-" + grammarIndex + "-example-" + (exampleIndex + 1);
      D.localizedMeanings[sourceId] = localizedEntry(values, "ja.grammarPattern + ja.examples", row[2]);
    });
  });

  root.THEME_BETSU_CHAPTERS_6_7 = Object.freeze({usageSentences, gapTargets, grammarMeanings, vocabulary, grammar, kanji});
})(typeof window !== "undefined" ? window : globalThis);
