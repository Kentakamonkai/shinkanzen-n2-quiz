"use strict";
window.N3_QUIZ_DATA = (() => {
  const blocks = {
    "1": {title:"Chapitre 1 · ～とき", points:["～うちに","～間・～間に","～てからでないと","～ところだ"], templates:[
      ["日本にいる（　）、いろいろな町を旅行したい。",["うちに","間に","たびに","ところに"],0,"うちに exprime une occasion limitée : profiter du séjour avant qu’il ne se termine."],
      ["若い（　）、外国で働いてみたい。",["間","うちに","ところ","たびに"],1,"うちに indique qu’il faut agir avant que l’état « être jeune » ne change."],
      ["母が料理をしている（　）、子どもたちは宿題をした。",["間","間に","ところへ","うちに"],0,"間 décrit deux actions qui durent pendant la même période."],
      ["留守の（　）、友だちから電話があった。",["間","間に","うちに","ところで"],1,"間に indique qu’un événement ponctuel survient à un moment de la période."],
      ["説明書を読んで（　）、この機械を使わないでください。",["からでないと","からには","うちに","たびに"],0,"～てからでないと indique qu’une étape préalable est obligatoire."],
      ["会員登録をして（　）、サービスを利用できません。",["からでなければ","間に","ところで","うちに"],0,"La phrase négative exprime une condition préalable."],
      ["電車はまもなく出発する（　）です。",["ところ","間","うち","たび"],0,"Verbe au dictionnaire + ところ : être sur le point de faire."],
      ["今、昼ご飯を食べている（　）です。",["ところ","うち","間に","たび"],0,"ている + ところ : être en train de faire."],
      ["駅に着いた（　）、友人から電話が来た。",["ところに","ところを","ところで","ところ"],0,"た形 + ところに : un événement survient juste au moment où l’action vient d’être faite."],
      ["彼は寝ている（　）大きな音がした。",["ところを","ところに","ところで","ところだ"],1,"ところに marque l’arrivée d’un événement pendant une action."],
      ["{{A}}が来る（　）、{{B}}を準備しておこう。",["うちに","間に","たびに","ところ"],0,"On profite de la période avant le changement pour agir."],
      ["{{A}}が出かけている（　）、{{B}}が部屋を掃除した。",["間","間に","ところ","うち"],1,"Un événement ponctuel se produit pendant une période."],
      ["{{A}}に確認して（　）、{{B}}を決められない。",["からでないと","うちに","ところで","間"],0,"La vérification est une condition préalable."],
      ["{{A}}は今、{{B}}を始める（　）だ。",["ところ","間","うち","たび"],0,"辞書形 + ところだ : imminence."],
      ["{{A}}を読んでいる（　）、{{B}}から連絡があった。",["ところに","ところを","間","うち"],2,"間 : une autre situation se déroule pendant toute cette durée."]
    ], variants:[["仕事","資料"],["雨","傘"],["試験","結果"]]},
    "2": {title:"Chapitre 2 · ～と関係して",points:["～とおり","～によって","～たびに","～ほど","～ついでに"],templates:[
      ["先生に教えてもらった（　）に書けば、間違いません。",["とおり","どおり","ようで","ため"],0,"動詞のた形 + とおりに : conformément à ce qui a été expliqué."],
      ["説明書の（　）に、部品を組み立ててください。",["とおり","どおり","ように","ため"],1,"名詞 + どおりに."],
      ["国（　）食事の習慣が違う。",["によって","に対して","のたびに","に限って"],0,"によって exprime une variation selon un facteur."],
      ["場合（　）は、予定を変更することがあります。",["によって","によっては","たびに","とおり"],1,"によっては sélectionne certains cas parmi plusieurs possibilités."],
      ["この歌を聞く（　）、学生時代を思い出す。",["たびに","ついでに","ほど","とおり"],0,"たびに indique qu’un même événement se répète à chaque occurrence."],
      ["会う（　）に、彼は日本語が上手になっている。",["たび","ほど","ついで","とおり"],0,"名詞の／辞書形 + たびに."],
      ["練習すればする（　）、自信がついてくる。",["ほど","たびに","ついでに","とおり"],0,"Plus l’action augmente, plus le résultat augmente : ～ば～ほど."],
      ["この町は静かな（　）、住みやすい。",["ほど","たびに","とおり","ついで"],0,"ほど marque ici le degré."],
      ["銀行へ行った（　）、郵便局にも寄った。",["ついでに","たびに","ほど","によって"],0,"ついでに : profiter d’une occasion pour faire une action secondaire."],
      ["買い物の（　）、図書館で本を返した。",["ついでに","たびに","とおり","ほど"],0,"名詞 + のついでに."],
      ["{{A}}の（　）に、{{B}}を並べてください。",["とおり","どおり","たびに","ほど"],0,"On suit exactement le modèle indiqué."],
      ["{{A}}（　）値段が大きく違う。",["によって","によっては","たびに","ついでに"],0,"La variation dépend de {{A}}."],
      ["{{A}}を見る（　）、{{B}}を思い出す。",["たびに","ほど","ついでに","とおり"],0,"Répétition systématique à chaque fois."],
      ["考えれば考える（　）、分からなくなった。",["ほど","たびに","とおり","ついで"],0,"Construction corrélative ～ば～ほど."],
      ["{{A}}へ行く（　）、{{B}}も買ってきた。",["ついでに","たびに","ほど","によって"],0,"Une action secondaire est réalisée à l’occasion de la principale."]
    ],variants:[["駅","切符"],["病院","薬"],["スーパー","牛乳"]]},
    "3": {title:"Chapitre 3 · 比べれば…・～がいちばん",points:["～くらい・～ほど","～ほど…はない","～くらいなら","～に限る"],templates:[
      ["昨日は声が出ない（　）疲れていた。",["ほど","くらいなら","に限って","に対して"],0,"ほど indique un degré très élevé : au point de."],
      ["彼女は泣きたい（　）悔しがっていた。",["くらい","に限る","ほどはない","ついでに"],0,"くらい peut exprimer l’intensité."],
      ["家族と過ごす時間（　）大切なものはない。",["ほど","くらいなら","に限る","たびに"],0,"～ほど…はない : rien n’est aussi… que."],
      ["健康（　）大事なものはないと思う。",["ほど","くらいなら","に限って","ついでに"],0,"On exprime un jugement subjectif de supériorité."],
      ["そんなに嫌な仕事を続ける（　）、辞めたほうがいい。",["くらいなら","ほど","に限る","たびに"],0,"くらいなら compare une situation indésirable à une meilleure alternative."],
      ["人に迷惑をかける（　）、自分でやります。",["くらいなら","ほど","に限る","によって"],0,"Plutôt que de faire l’action négative, on choisit l’autre option."],
      ["疲れた日は早く寝る（　）。",["に限る","くらいなら","ほど","たびに"],0,"～に限る exprime la meilleure solution selon le locuteur."],
      ["風邪をひいたときは、無理をしない（　）。",["に限る","ほど","くらいなら","とおり"],0,"La meilleure chose à faire est de ne pas forcer."],
      ["彼の話は信じられない（　）面白かった。",["くらい","ほどはない","に限る","くらいなら"],0,"くらい indique ici le degré."],
      ["日本の春（　）美しい季節はない。",["ほど","くらいなら","に限る","たびに"],0,"～ほど…はない : superlatif subjectif."],
      ["{{A}}を我慢する（　）、{{B}}を選びたい。",["くらいなら","ほど","に限る","たびに"],0,"On préfère {{B}} plutôt que de subir {{A}}."],
      ["{{A}}のときは、{{B}}に限る。",["疲れた","疲れる","疲れて","疲れ"],1,"辞書形 + に限る recommande une action."],
      ["{{A}}ほど、{{B}}なものはない。",["家族","家族に","家族を","家族で"],0,"Le nom sert de référence au jugement."],
      ["{{A}}と思う（　）、彼の演奏はすばらしい。",["くらい","に限る","ほどはない","くらいなら"],0,"くらい peut suivre une proposition pour exprimer l’intensité."],
      ["{{A}}に行く（　）、家で休んだほうがいい。",["くらいなら","ほど","に限る","たびに"],0,"～くらいなら : mieux vaut l’alternative."]
    ],variants:[["一人で全部食べる","少し残す"],["毎日徹夜する","早く寝る"],["高い物を買う","必要な物だけ買う"]]},
    "4": {title:"Chapitre 4 · ～とは違って",points:["～に対して","～反面","～一方で","～というより","～かわりに"],templates:[
      ["兄が外で遊ぶの（　）、弟は家で本を読む。",["に対して","反面","というより","かわりに"],0,"に対して oppose clairement deux personnes ou deux situations."],
      ["父は料理が得意なの（　）、母は料理が苦手だ。",["に対して","反面","一方で","というより"],0,"On met deux profils en contraste."],
      ["この仕事は給料が高い（　）、休みが少ない。",["反面","に対して","というより","かわりに"],0,"反面 présente deux aspects opposés d’une même chose."],
      ["都会は便利な（　）、生活費が高い。",["反面","に対して","というより","ついでに"],0,"Un avantage est accompagné d’un inconvénient."],
      ["彼女は教師をする（　）、作家としても活動している。",["一方で","に対して","というより","くらいなら"],0,"一方で présente une autre facette ou une activité parallèle."],
      ["仕事を進める（　）、後輩の相談にも乗っている。",["一方で","反面","に対して","ほど"],0,"Deux actions ou facettes coexistent."],
      ["彼は怒っている（　）、悲しんでいるようだ。",["というより","に対して","反面","一方で"],0,"というより corrige la formulation précédente."],
      ["この店はレストラン（　）、カフェに近い。",["というより","反面","かわりに","に対して"],0,"On propose une formulation plus appropriée."],
      ["車で行く（　）、電車で行きましょう。",["かわりに","反面","に対して","というより"],0,"かわりに peut indiquer une action faite à la place d’une autre."],
      ["彼は料理を作る（　）、私は皿を洗った。",["かわりに","というより","反面","に対して"],0,"Une personne fait une action en échange de l’autre."],
      ["{{A}}が好きなの（　）、{{B}}はあまり好きではない。",["に対して","反面","一方で","かわりに"],0,"Contraste direct entre deux sujets."],
      ["{{A}}は便利な（　）、{{B}}という問題もある。",["反面","に対して","というより","ついでに"],0,"La même chose présente un avantage et un inconvénient."],
      ["{{A}}を勉強する（　）、{{B}}の仕事もしている。",["一方で","反面","に対して","くらいなら"],0,"Deux activités menées en parallèle."],
      ["{{A}}という（　）、{{B}}という感じだ。",["より","反面","一方で","かわりに"],0,"La structure fixe est ～というより."],
      ["{{A}}に行く（　）、{{B}}へ行くことにした。",["かわりに","反面","に対して","というより"],0,"On remplace une option par une autre."]
    ],variants:[["姉","弟"],["都会","田舎"],["料理","掃除"]]},
    "5": {title:"Chapitre 5 · ～だから",points:["～ため","～によって","～から・ことから","～おかげ・せい","～のだから"],templates:[
      ["大雪の（　）、電車が止まってしまった。",["ため","おかげ","せい","のだから"],0,"ために exprime une cause dans un registre plutôt formel."],
      ["工事の（　）、この道は通れません。",["ため","ことから","おかげ","せい"],0,"名詞 + のため : cause."],
      ["地震（　）、多くの建物が壊れた。",["によって","によると","によれば","に対して"],0,"によって indique ici la cause d’un résultat."],
      ["新しい技術（　）問題を解決した。",["によって","によると","によれば","のため"],0,"によって indique le moyen utilisé."],
      ["小さな誤解（　）、二人はけんかになった。",["から","おかげで","せいで","のだから"],0,"から indique le point de départ causal."],
      ["彼はいつも笑顔でいる（　）、人気がある。",["ことから","ために","せいで","のだから"],0,"ことから permet de tirer une conclusion à partir d’un fait."],
      ["先生のお（　）で、合格できました。",["かげ","せい","ため","こと"],0,"おかげで exprime une cause positive."],
      ["寝不足の（　）で、授業に集中できなかった。",["せい","かげ","ための","こと"],0,"せいで exprime une cause négative."],
      ["約束した（　）、時間を守ってください。",["のだから","ために","ことから","によって"],0,"のだから s’appuie sur un fait connu pour tirer une conséquence ou une demande."],
      ["もう大人な（　）、自分で決めなさい。",["のだから","ため","せい","おかげ"],0,"On rappelle un fait censé être connu de l’interlocuteur."],
      ["{{A}}の（　）、{{B}}が遅れた。",["ため","おかげ","のだから","ことから"],0,"Cause suivie d’un résultat."],
      ["{{A}}（　）新しい方法を見つけた。",["によって","によると","によれば","に対して"],0,"Le nom précédent indique le moyen."],
      ["{{A}}こと（　）、彼は経験者だと分かった。",["から","おかげで","せいで","のだから"],0,"Un fait sert d’indice pour conclure."],
      ["{{A}}のお（　）で、{{B}}に成功した。",["かげ","せい","ため","こと"],0,"Résultat favorable : おかげ."],
      ["{{A}}の（　）で、{{B}}ができなかった。",["せい","かげ","ための","こと"],0,"Résultat défavorable : せい."]
    ],variants:[["事故","会議"],["努力","試験"],["雨","試合"]]},
    "6": {title:"Chapitre 6 · もし、…",points:["～(の)なら","～ては・～のでは","～さえ～ば","たとえ～ても","～ば・～たら"],templates:[
      ["旅行に行く（　）、京都にも行ってみたい。",["のなら","ので","のに","のが"],0,"のなら reprend une information ou une situation connue pour formuler une réaction."],
      ["時間がない（　）、タクシーで行きましょう。",["のなら","ので","のに","のが"],0,"On réagit à l’information selon laquelle il n’y a pas de temps."],
      ["そんなに高く（　）、誰も買わないでしょう。",["ては","ても","たら","なら"],0,"ては présente une condition qui entraîne un résultat négatif."],
      ["今から出発する（　）、間に合わない。",["のでは","のなら","のに","のが"],0,"のでは exprime une hypothèse avec conséquence négative."],
      ["住所さえ分かれ（　）、手紙を送れます。",["ば","たら","なら","ても"],0,"さえ～ば marque la condition minimale."],
      ["名前さえ書け（　）、申し込めます。",["ば","たら","ても","なら"],0,"La seule condition nécessaire est d’écrire son nom."],
      ["たとえ雨が降っ（　）、試合は行います。",["ても","たら","なら","ので"],0,"たとえ～ても : même si, indépendamment de l’hypothèse."],
      ["たとえ反対され（　）、計画を続けます。",["ても","たら","なら","ので"],0,"La décision reste valable même si l’opposition survient."],
      ["もっと勉強してい（　）、合格できたのに。",["たら","なら","ば","ても"],0,"たら peut exprimer une condition irréelle passée avec regret."],
      ["早く起きれ（　）、朝ご飯を食べられたのに。",["ば","たら","なら","ても"],1,"La phrase exprime un résultat irréel passé ; ～たら est naturel ici."],
      ["{{A}}へ行く（　）、{{B}}を持っていってください。",["のなら","ので","のに","のが"],0,"On formule un conseil en réaction à la situation."],
      ["{{A}}が高く（　）、{{B}}は買えない。",["ては","ても","なら","ので"],0,"Condition négative."],
      ["{{A}}さえあれ（　）、{{B}}を作れます。",["ば","ても","なら","たら"],0,"Condition minimale avec さえ."],
      ["たとえ{{A}}でも、{{B}}を続けます。",["忙しく","忙しい","忙しさ","忙しくて"],0,"Adjectif en い : 忙しくても / 忙しくても; ici たとえ忙しくても."],
      ["あのとき相談してい（　）、問題は解決しただろう。",["たら","ても","なら","ので"],0,"Condition irréelle passée."]
    ],variants:[["明日","身分証"],["値段","その商品"],["少し時間","夕食"]]},
    "7": {title:"Chapitre 7 · ～だそうだ",points:["～ということだ・とのことだ","～と言われている","～とか","～って","～という"],templates:[
      ["天気予報に（　）、明日は雪だそうです。",["よると","よって","よればの","対して"],0,"によると introduit la source d’une information rapportée."],
      ["田中さんからの連絡では、会議は中止だ（　）。",["とのことです","と言われています","とか","って"],0,"とのことだ rapporte une information transmise par une personne."],
      ["この町は昔、港として栄えていた（　）。",["と言われている","ということだ","とのことだ","って"],0,"と言われている exprime une opinion ou une information généralement admise."],
      ["彼は来月結婚する（　）。まだ本当か分からないけど。",["とか","と言われている","ということだ","とのことだ"],0,"とか rapporte une rumeur ou une information non confirmée."],
      ["山田さん、今日は休む（　）言ってたよ。",["って","とは限らない","わけではない","という"],0,"って est une forme orale familière de と."],
      ["駅の前に新しい店ができたんだ（　）。",["って","とのこと","と言われて","ということ"],0,"って peut être employé seul à l’oral pour rapporter une nouvelle."],
      ["この祭りは江戸時代から続いている（　）。",["という","って","とか","とのこと"],0,"という est une forme plutôt écrite de l’information rapportée."],
      ["彼は来年帰国する（　）話だ。",["という","って","とか","と言われている"],0,"という peut introduire une information rapportée dans un style écrit."],
      ["ニュース（　）、新しい駅が建設されるそうだ。",["によると","によって","に対して","のたびに"],0,"によると précise la source de l’information."],
      ["この薬はよく効く（　）。多くの医師がそう話している。",["と言われている","とか","って","とのことだ"],0,"On rapporte une opinion largement répandue."],
      ["{{A}}によると、{{B}}そうです。",["天気予報","天気予報を","天気予報で","天気予報の"],0,"La source est introduite par によると."],
      ["{{A}}さんから、{{B}}とのことです。",["連絡があり","連絡をし","連絡なら","連絡して"],0,"とのこと rapporte le contenu d’une communication."],
      ["{{A}}は体にいい（　）。",["と言われている","と言っている","と言わせている","と言うのに"],0,"Opinion générale : と言われている."],
      ["{{A}}が優勝したんだ（　）。",["って","とのこと","と言われて","という"],0,"Forme familière de discours rapporté."],
      ["この地方には昔、大きな城があった（　）。",["という","っている","と言われて","とかで"],0,"Forme écrite et relativement soutenue."]
    ],variants:[["新聞","新しい制度が始まる"],["先生","授業は休みになる"],["友だち","店が閉店する"]]},
    "8": {title:"Chapitre 8 · 絶対～ない・必ず～とは言えない",points:["～はずがない・～わけがない","～とは限らない","～わけではない","～ないことはない","～ことは～が"],templates:[
      ["彼がそんなうそを言う（　）。",["はずがない","とは限らない","わけではない","ことはない"],0,"はずがない exprime une forte conviction que quelque chose est impossible."],
      ["こんな難しい問題、子どもに分かる（　）。",["わけがない","とは限らない","わけではない","ことはない"],0,"わけがない est une négation forte."],
      ["高い物が必ずいい物だ（　）。",["とは限らない","はずがない","わけがない","ことはない"],0,"とは限らない signifie que ce n’est pas toujours le cas."],
      ["有名な店でも、いつもおいしい（　）。",["とは限らない","はずがない","わけではない","ことはない"],0,"On ne peut pas généraliser à tous les cas."],
      ["日本料理が嫌いな（　）が、毎日は食べません。",["わけではない","はずがない","とは限らない","ことはない"],0,"わけではない nie seulement l’idée « être complètement opposé à »."],
      ["忙しいからといって、手伝えない（　）。",["わけではない","はずがない","とは限らない","ことはない"],0,"La phrase signifie que ce n’est pas forcément impossible."],
      ["この料理は食べられない（　）が、少し辛いです。",["ことはない","はずがない","とは限らない","わけがない"],0,"ないことはない est une double négation qui atténue l’affirmation."],
      ["彼の説明は分からない（　）が、もう一度聞きたいです。",["ことはない","はずがない","わけがない","とは限らない"],0,"ないことはない : ce n’est pas totalement incompréhensible."],
      ["この本は高い（　）、とても役に立ちます。",["ことは高いが","はずがない","とは限らない","わけではない"],0,"～ことは～が reconnaît un fait avant d’ajouter une réserve."],
      ["彼は料理ができる（　）、プロほどではありません。",["ことはできるが","わけがない","とは限らない","ないことはない"],0,"On reconnaît la capacité, puis on en limite la portée."],
      ["{{A}}がそんなことをする（　）。",["わけがない","とは限らない","わけではない","ことはない"],0,"Négation forte fondée sur la conviction du locuteur."],
      ["{{A}}が多いからといって、必ず{{B}}とは限らない。",["人","人を","人に","人の"],0,"とは限らない réfute une généralisation."],
      ["{{A}}が嫌いなわけではないが、{{B}}は食べません。",["魚","魚を","魚に","魚で"],0,"わけではない nie l’idée supposée, pas toute la phrase."],
      ["{{A}}ないことはないが、{{B}}。",["でき","できる","できて","できた"],0,"ないことはない s’ajoute à la forme négative."],
      ["{{A}}ことは{{A}}が、{{B}}。",["難しい","難しく","難しさ","難し"],0,"Répétition de la même forme : 難しいことは難しいが."]
    ],variants:[["彼","彼が約束を忘れる"],["値段","品質が高い"],["納豆","朝は食べない"]]},
    "J": {title:"Supplément J · 動詞や名詞の意味を広げる文法形式",points:["～かける・～かけだ","～きる","～通す","～出す","～やすい","～にくい","～づらい","～すぎる","～がちだ","～らしい","～っぽい","～のようだ・～みたいだ","～だらけだ"],templates:[
      ["彼は何か言い（　）、急に黙ってしまった。",["かけて","きって","通して","出して"],0,"～かける décrit une action commencée mais inachevée."],
      ["読み（　）の本を机の上に置いた。",["かけ","きり","通し","出し"],0,"読みかけ : livre commencé mais pas terminé."],
      ["長いマラソンを最後まで走り（　）。",["きった","かけた","出した","やすかった"],0,"～きる insiste sur l’accomplissement complet."],
      ["彼は何を聞かれても最後まで黙り（　）。",["通した","きった","かけた","出した"],0,"～通す : maintenir une action ou une attitude jusqu’au bout."],
      ["赤ちゃんが急に泣き（　）。",["出した","きった","かけた","通した"],0,"～出す indique le début soudain d’une action."],
      ["この説明書は簡単で分かり（　）。",["やすい","にくい","づらい","すぎる"],0,"～やすい : facile à faire ou à comprendre."],
      ["この肉は硬くて食べ（　）。",["にくい","やすい","らしい","っぽい"],0,"～にくい exprime une difficulté objective."],
      ["個人的なことなので、先生には頼み（　）。",["づらい","やすい","きる","出す"],0,"～づらい exprime une difficulté gênante ou inconfortable."],
      ["昨日は食べ（　）て、おなかが痛くなった。",["すぎ","かけ","きり","通し"],0,"～すぎる exprime un excès."],
      ["彼は最近、学校を休み（　）だ。",["がち","らしい","っぽい","だらけ"],0,"～がちだ exprime une tendance souvent indésirable."],
      ["今日は暖かくて春（　）天気だ。",["らしい","っぽい","がち","だらけ"],0,"～らしい signifie typique de / conforme à l’image de."],
      ["弟は飽き（　）くて、何でも途中でやめる。",["っぽ","らし","がち","だらけ"],0,"～っぽい peut exprimer une tendance ou un trait de caractère."],
      ["ここからの景色は絵の（　）だ。",["よう","みたい","らしい","っぽい"],0,"名詞 + のようだ : ressembler à."],
      ["テストは間違い（　）だった。",["だらけ","っぽい","らしい","がち"],0,"～だらけ indique une grande quantité de choses souvent négatives."],
      ["この紙は薄くて破れ（　）から、気をつけて。",["やすい","にくい","づらい","すぎる"],0,"～やすい exprime la facilité avec laquelle l’action se produit."],
      ["{{A}}を読み（　）、机に置いた。",["かけて","きって","通して","出して"],0,"Action commencée puis interrompue."],
      ["{{A}}を全部食べ（　）ことができなかった。",["きる","かける","出す","通す"],0,"La forme négative avec きる indique qu’on ne peut pas tout achever."],
      ["彼女は最後まで自分の意見を言い（　）。",["通した","かけた","出した","やすかった"],0,"Persistance jusqu’à la fin."],
      ["雨が急に降り（　）。",["出した","かけた","きった","通した"],0,"Début soudain d’un phénomène."],
      ["この道は広くて歩き（　）。",["やすい","にくい","づらい","すぎる"],0,"Facile à parcourir."],
      ["字が小さくて読み（　）。",["にくい","やすい","らしい","っぽい"],0,"Difficulté liée à la lisibilité."],
      ["こんなことは本人には聞き（　）。",["づらい","やすい","きる","出す"],0,"Difficulté sociale ou émotionnelle à demander."],
      ["このコーヒーは熱（　）て飲めない。",["すぎ","かけ","きり","通し"],0,"い形容詞 sans い + すぎる."],
      ["彼は忘れ物をし（　）なので、確認が必要だ。",["がち","らしい","っぽい","だらけ"],0,"Tendance à oublier fréquemment."],
      ["今日は秋（　）空がきれいだ。",["らしい","っぽい","がち","だらけ"],0,"Caractéristique typique de l’automne."],
      ["子ども（　）考え方をしないでください。",["っぽい","らしい","がち","だらけ"],0,"子どもっぽい : qui a un comportement enfantin."],
      ["夢の（　）景色を見た。",["ような","みたい","らしい","っぽい"],0,"名詞 + のような + nom."],
      ["この壁は傷（　）だ。",["だらけ","っぽい","らしい","がち"],0,"Couvert de défauts ou d’éléments indésirables."],
      ["彼は一度始めた仕事を最後までやり（　）。",["きった","かけた","出した","やすかった"],0,"～きる marque l’achèvement complet."],
      ["子どもたちは突然笑い（　）。",["出した","通した","きった","かけた"],0,"Début soudain de l’action."]
    ],variants:[["本","宿題"],["仕事","料理"],["子ども","友だち"]]}
  };
  const questions=[];
  for(const [block,entry] of Object.entries(blocks)){
    entry.templates.forEach((t,index)=>{
      const variants=entry.variants||[["仕事","資料"],["雨","傘"],["試験","結果"]];
      for(let v=0;v<3;v++){
        const replacement=variants[v%variants.length];
        let prompt=t[0].replaceAll("{{A}}",replacement[0]).replaceAll("{{B}}",replacement[1]);
        if(v===1)prompt=prompt.replaceAll("彼女","田中さん").replaceAll("彼","山田さん").replaceAll("母","父").replaceAll("先生","山田先生").replaceAll("昨日","先週").replaceAll("今日","今週").replaceAll("駅","空港").replaceAll("日本","フランス").replaceAll("この","その");
        if(v===2)prompt=prompt.replaceAll("彼女","妹").replaceAll("彼","弟").replaceAll("母","姉").replaceAll("先生","友人").replaceAll("昨日","先月").replaceAll("今日","先週").replaceAll("駅","会社").replaceAll("日本","海外").replaceAll("この","あの");
        if(v>0&&prompt===t[0])prompt=(v===1?"例えば、":"この場合、")+prompt;
        questions.push({id:"n3-"+block+"-new-"+String(index*3+v+1).padStart(2,"0"),block,source:"new",prompt,choices:t[1].slice(),answer:t[2],explanation:t[3]});
      }
    });
  }
  questions.push(...(window.N3_MANUAL_QUESTIONS||[]));
  return {blocks,questions};
})();