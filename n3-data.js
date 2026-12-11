"use strict";
window.N3_QUIZ_DATA = (() => {
  const blocks = {
    "1": {title:"Chapitre 1 · ～とき", points:["～うちに","～間・～間に","～てからでないと","～ところだ"], templates:[
      ["日本にいる（　）、いろいろな町を旅行したい。",["うちに","ところに","たびに","ついでに"],0,"うちに indique une occasion limitée : profiter du séjour avant qu’il ne se termine."],
      ["若い（　）、外国で働いてみたい。",["うちに","ところ","たびに","ために"],0,"うちに indique qu’il faut agir avant que l’état « être jeune » ne change."],
      ["母が料理をしている（　）、子どもたちは宿題をした。",["間","ところ","たび","ついで"],0,"間 décrit deux actions qui durent pendant la même période."],
      ["留守の（　）、友だちから電話があった。",["間に","ところで","たびに","とおり"],0,"間に indique qu’un événement ponctuel survient pendant une période."],
      ["説明書を読んで（　）、この機械を使わないでください。",["からでないと","からには","うちに","たびに"],0,"～てからでないと indique qu’une étape préalable est obligatoire."],
      ["会員登録をして（　）、サービスを利用できません。",["からでなければ","間に","ところで","うちに"],0,"La phrase négative exprime une condition préalable."],
      ["電車はまもなく出発する（　）です。",["ところ","間","うち","たび"],0,"Verbe au dictionnaire + ところ : être sur le point de faire."],
      ["今、昼ご飯を食べている（　）です。",["ところ","うち","間に","たび"],0,"ている + ところ : être en train de faire."],
      ["駅に着いた（　）、友人から電話が来た。",["ところに","ところを","ところで","ところ"],0,"た形 + ところに : un événement survient juste au moment où l’action vient d’être faite."],
      ["彼は寝ている（　）大きな音がした。",["ところを","ところに","ところで","ところだ"],1,"ところに marque l’arrivée d’un événement pendant une action."],
      ["忘れない（　）、聞いたことをメモしておこう。",["うちに","間に","たびに","ところ"],0,"うちに indique qu’il faut agir avant d’oublier."],
      ["母が料理をしている（　）、私は皿を洗っていた。",["間","ところ","たび","ついで"],0,"間 décrit deux actions qui durent pendant la même période."],
      ["先生に確認して（　）、予定を決められない。",["からでないと","うちに","ところで","間"],0,"La vérification est une condition préalable."],
      ["母は今、夕食を作り始める（　）だ。",["ところ","間","うち","たび"],0,"辞書形 + ところだ : imminence."],
      ["本を読んでいる（　）、友人から電話があった。",["間に","ところを","たびに","ついでに"],0,"間に marque un événement ponctuel survenu pendant une période."],
    ], variants:[["仕事","資料"],["雨","傘"],["試験","結果"]]},
    "2": {title:"Chapitre 2 · ～と関係して",points:["～とおり","～によって","～たびに","～ほど","～ついでに"],templates:[
      ["先生に教えてもらった（　）に書けば、間違いません。",["とおり","どおり","ようで","ため"],0,"動詞のた形 + とおりに : conformément à ce qui a été expliqué."],
      ["説明書（　）に、部品を組み立ててください。",["とおり","どおり","よう","ため"],1,"名詞 + どおりに : conformément aux instructions."],
      ["国（　）食事の習慣が違う。",["によって","に対して","のたびに","に限って"],0,"によって exprime une variation selon un facteur."],
      ["場合（　）、予定を変更することがあります。",["に対して","によっては","たびに","とおり"],1,"によっては sélectionne certains cas parmi plusieurs possibilités."],
      ["この歌を聞く（　）、学生時代を思い出す。",["たびに","ついでに","ほど","とおり"],0,"たびに indique qu’un même événement se répète à chaque occurrence."],
      ["会う（　）に、彼は日本語が上手になっている。",["たび","ほど","ついで","とおり"],0,"名詞の／辞書形 + たびに."],
      ["練習すればする（　）、自信がついてくる。",["ほど","たびに","ついでに","とおり"],0,"Plus l’action augmente, plus le résultat augmente : ～ば～ほど."],
      ["この町は静かなら静かな（　）、住みやすい。",["ほど","たびに","とおり","ついで"],0,"～ば～ほど : plus le degré augmente, plus le résultat augmente."],
      ["銀行へ行った（　）、郵便局にも寄った。",["ついでに","たびに","ほど","によって"],0,"ついでに : profiter d’une occasion pour faire une action secondaire."],
      ["買い物の（　）、図書館で本を返した。",["ついでに","たびに","とおり","ほど"],0,"名詞 + のついでに."],
      ["先生が書いた（　）、ノートにまとめてください。",["とおりに","どおりに","たび","ほど"],0,"動詞のた形 + とおりに : suivre exactement ce qui a été écrit."],
      ["人（　）考え方が違う。",["によって","とおり","たびに","ついでに"],0,"によって exprime une variation selon un facteur."],
      ["この曲を聞く（　）、故郷を思い出す。",["たびに","ほど","とおり","ついでに"],0,"たびに indique que le même souvenir revient à chaque écoute."],
      ["考えれば考える（　）、分からなくなった。",["ほど","たびに","とおり","ついで"],0,"Construction corrélative ～ば～ほど."],
      ["病院へ行った（　）、薬を受け取ってきた。",["ついでに","たびに","ほど","によって"],0,"ついでに : profiter d’une occasion pour faire une action secondaire."],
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
      ["高い物を買う（　）、必要な物だけ買いたい。",["くらいなら","ほど","に限る","たびに"],0,"くらいなら compare une option indésirable à une meilleure alternative."],
      ["旅行先で困ったときは、地元の人に聞く（　）。",["に限る","くらいなら","ほど","たびに"],0,"～に限る exprime la meilleure solution selon le locuteur."],
      ["日本語の勉強（　）面白いものはない。",["ほど","くらいなら","に限る","たびに"],0,"～ほど…はない exprime un jugement subjectif de supériorité."],
      ["彼の演奏はプロかと思う（　）すばらしい。",["くらい","に限る","ほどはない","くらいなら"],0,"くらい peut suivre une proposition pour exprimer l’intensité."],
      ["遠くまで歩く（　）、近くの店で買い物をしよう。",["くらいなら","ほど","に限る","たびに"],0,"～くらいなら : mieux vaut choisir l’alternative."],
    ],variants:[["一人で全部食べる","少し残す"],["毎日徹夜する","早く寝る"],["高い物を買う","必要な物だけ買う"]]},
    "4": {title:"Chapitre 4 · ～とは違って",points:["～に対して","～反面","～一方で","～というより","～かわりに"],templates:[
      ["兄が外で遊ぶの（　）、弟は家で本を読む。",["に対して","反面","というより","かわりに"],0,"に対して oppose clairement deux personnes ou deux situations."],
      ["{{A}}は料理が得意なの（　）、{{B}}は料理が苦手だ。",["に対して","反面","一方で","というより"],0,"On met deux profils en contraste."],
      ["この仕事は給料が高い（　）、休みが少ない。",["反面","に対して","というより","ついでに"],0,"反面 présente deux aspects opposés d’une même chose."],
      ["都会は便利な（　）、生活費が高い。",["反面","に対して","というより","ついでに"],0,"Un avantage est accompagné d’un inconvénient."],
      ["彼女は教師をする（　）、作家としても活動している。",["一方で","に対して","というより","くらいなら"],0,"一方で présente une autre facette ou une activité parallèle."],
      ["仕事を進める（　）、後輩の相談にも乗っている。",["一方で","に関して","に対して","ほど"],0,"Deux actions ou facettes coexistent."],
      ["この町は観光地（　）、静かな住宅街だ。",["というより","に対して","反面","かわりに"],0,"というより corrige la formulation précédente."],
      ["この店はレストラン（　）、カフェに近い。",["というより","反面","かわりに","に対して"],0,"On propose une formulation plus appropriée."],
      ["私は家で料理をする（　）、友人は外食することが多い。",["一方で","に対して","というより","くらいなら"],0,"一方で présente deux situations ou activités en parallèle."],
      ["彼が料理を作る（　）、私は皿を洗った。",["かわりに","というより","反面","に対して"],0,"かわりに indique ici un échange ou une répartition des tâches."],
      ["{{A}}は外で働く（　）、{{B}}は家で働いている。",["のに対して","に関して","にかけては","かわりに"],0,"のに対して oppose clairement deux situations."],
      ["都会の生活は便利な（　）、生活費が高い。",["反面","に対して","というより","ついでに"],0,"反面 présente deux aspects opposés d’une même chose."],
      ["彼は会社で働く（　）、大学院で研究もしている。",["一方で","に関して","に対して","くらいなら"],0,"一方で présente deux activités ou facettes coexistantes."],
      ["彼は怒っている（　）、悲しんでいるようだ。",["というより","に関して","にかけては","かわりに"],0,"というより corrige la formulation précédente."],
      ["車で行く（　）、電車で行きましょう。",["かわりに","反面","に対して","というより"],0,"かわりに indique qu’on choisit une action à la place d’une autre."],
    ],variants:[["父","母"],["兄","弟"],["姉","妹"]]},
    "5": {title:"Chapitre 5 · ～だから",points:["～ため","～によって","～から・ことから","～おかげ・せい","～のだから"],templates:[
      ["事故の（　）、道路が通行止めになった。",["ため","おかげ","せい","のだから"],0,"ため exprime une cause dans un registre plutôt formel."],
      ["工事の（　）、この道は通れません。",["ため","ことから","おかげ","せい"],0,"名詞 + のため : cause."],
      ["地震（　）、多くの建物が壊れた。",["によって","によると","によれば","に対して"],0,"によって indique ici la cause d’un résultat."],
      ["新しい技術（　）問題を解決した。",["によって","によると","によれば","のため"],0,"によって indique le moyen utilisé."],
      ["小さな誤解（　）、二人はけんかになった。",["から","おかげで","せいで","のだから"],0,"から indique le point de départ causal."],
      ["彼はいつも笑顔でいる（　）、人気がある。",["ことから","ために","せいで","のだから"],0,"ことから permet de tirer une conclusion à partir d’un fait."],
      ["先生のお（　）で、合格できました。",["かげ","せい","ため","こと"],0,"おかげで exprime une cause positive."],
      ["寝不足の（　）で、授業に集中できなかった。",["せい","かげ","ための","こと"],0,"せいで exprime une cause négative."],
      ["約束した（　）、時間を守ってください。",["のだから","ために","ことから","によって"],0,"のだから s’appuie sur un fait connu pour tirer une conséquence ou une demande."],
      ["もう大人な（　）、自分で決めなさい。",["のだから","ため","せい","おかげ"],0,"On rappelle un fait censé être connu de l’interlocuteur."],
      ["大雪の（　）、電車が止まってしまった。",["ため","おかげ","せい","のだから"],0,"ため exprime une cause dans un registre plutôt formel."],
      ["新しい技術（　）、作業が簡単になった。",["によって","によると","によれば","に対して"],0,"によって indique ici le moyen utilisé."],
      ["彼が毎日勉強していること（　）、努力家だと分かる。",["から","おかげで","せいで","のだから"],0,"ことから permet de tirer une conclusion à partir d’un fait."],
      ["友人のお（　）で、問題を解決できた。",["かげ","せい","ため","こと"],0,"おかげで exprime une cause positive."],
      ["不注意の（　）で、コップを割ってしまった。",["せい","かげ","ための","こと"],0,"せいで exprime une cause négative."],
    ],variants:[["事故","会議"],["努力","試験"],["雨","試合"]]},
    "6": {title:"Chapitre 6 · もし、…",points:["～(の)なら","～ては・～のでは","～さえ～ば","たとえ～ても","～ば・～たら"],templates:[
      ["もし旅行に行く（　）、京都にも行ってみたい。",["のなら","ので","のに","のが"],0,"のなら reprend une information ou une situation connue pour formuler une réaction."],
      ["もし時間がない（　）、タクシーで行きましょう。",["のなら","ので","のに","のが"],0,"On réagit à l’information selon laquelle il n’y a pas de temps."],
      ["そんなに高く（　）、誰も買わないでしょう。",["ては","てから","たら","なら"],0,"ては présente une condition qui entraîne un résultat négatif."],
      ["今から出発する（　）、間に合わない。",["のでは","のなら","のに","のが"],0,"のでは exprime une hypothèse avec conséquence négative."],
      ["住所さえ分かれ（　）、手紙を送れます。",["ば","たら","なら","ても"],0,"さえ～ば marque la condition minimale."],
      ["住所さえ分かれ（　）、荷物を送れます。",["ば","ても","なら","たら"],0,"さえ～ば indique la condition minimale nécessaire."],
      ["たとえ雨が降っ（　）、試合は行います。",["ても","たら","なら","ので"],0,"たとえ～ても : même si, indépendamment de l’hypothèse."],
      ["たとえ反対され（　）、計画を続けます。",["ても","たら","なら","ので"],0,"La décision reste valable même si l’opposition survient."],
      ["もっと勉強してい（　）、合格できたのに。",["たら","なら","ば","ても"],0,"たら peut exprimer une condition irréelle passée avec regret."],
      ["早く起きてい（　）、朝ご飯を食べられたのに。",["たら","ても","なら","ので"],0,"たら exprime ici une condition irréelle passée."],
      ["もし明日出発する（　）、早く寝たほうがいい。",["のなら","ので","のに","のが"],0,"のなら reprend une situation envisagée pour formuler un conseil."],
      ["値段が高く（　）、この商品は買えない。",["ては","てから","なら","ので"],0,"ては présente une condition qui entraîne un résultat négatif."],
      ["名前さえ書け（　）、申し込めます。",["ば","ても","なら","たら"],0,"さえ～ば indique la condition minimale nécessaire."],
      ["たとえ忙しく（　）、毎日少しは勉強します。",["ても","たら","なら","ので"],0,"たとえ～ても indique que l’action continue même si l’on est occupé."],
      ["あのとき相談してい（　）、問題は解決しただろう。",["たら","ても","なら","ので"],0,"Condition irréelle passée."]
    ],variants:[["明日","身分証"],["値段","その商品"],["少し時間","夕食"]]},
    "7": {title:"Chapitre 7 · ～だそうだ",points:["～ということだ・とのことだ","～と言われている","～とか","～って","～という"],templates:[
      ["天気予報に（　）、明日は雪だそうです。",["よると","よって","よればの","対して"],0,"によると introduit la source d’une information rapportée."],
      ["田中さんからの連絡では、会議は中止だ（　）。",["とのことです","と言われています","とか","って"],0,"とのことだ rapporte une information transmise par une personne."],
      ["この町は昔、港として栄えていた（　）。",["と言われている","と言っている","と言わせている","と言われたら"],0,"と言われている exprime une opinion ou une information généralement admise."],
      ["彼女は来年海外へ行く（　）。まだ本当か分からないけど。",["とか","と言われている","ということだ","とのことだ"],0,"とか rapporte une information non confirmée ou une rumeur."],
      ["山田さん、今日は休む（　）言ってたよ。",["って","とは限らない","わけではない","という"],0,"って est une forme orale familière de と."],
      ["駅の前に新しい店ができたんだ（　）。",["って","とのこと","と言われて","ということ"],0,"って peut être employé seul à l’oral pour rapporter une nouvelle."],
      ["この祭りは江戸時代から続いている（　）。",["という","ので","のに","のが"],0,"という est une forme plutôt écrite de l’information rapportée."],
      ["彼は来年帰国する（　）話だ。",["という","ので","のに","のが"],0,"という introduit ici une information rapportée dans un style écrit et s’emploie naturellement devant 話."],
      ["ニュース（　）、新しい駅が建設されるそうだ。",["によると","によって","に対して","のたびに"],0,"によると précise la source de l’information."],
      ["この薬はよく効く（　）ため、多くの医師が勧めている。",["と言われている","とか","って","とのことだ"],0,"と言われている présente l’efficacité comme une opinion généralement admise ; ため relie cette réputation à la recommandation des médecins."],
      ["新聞（　）、新しい制度が始まるそうです。",["によると","によって","に対して","のたびに"],0,"によると introduit la source d’une information rapportée."],
      ["先生から連絡があり、授業は休みだ（　）。",["とのことです","と言われています","とか","って"],0,"とのことだ rapporte une information transmise par une personne."],
      ["納豆は体にいい（　）。",["と言われている","と言っている","と言わせている","と言うのに"],0,"と言われている exprime une opinion généralement admise."],
      ["彼は来月結婚する（　）。まだ本当か分からないけど。",["とか","と言われている","ということだ","とのことだ"],0,"とか rapporte une information non confirmée ou une rumeur."],
      ["この地方には昔、大きな城があった（　）。",["という","っている","と言われて","とかで"],0,"Forme écrite et relativement soutenue."]
    ],variants:[["新聞","新しい制度が始まる"],["先生","授業は休みになる"],["友だち","店が閉店する"]]},
    "8": {title:"Chapitre 8 · 絶対～ない・必ず～とは言えない",points:["～はずがない・～わけがない","～とは限らない","～わけではない","～ないことはない","～ことは～が"],templates:[
      ["彼がそんなうそを言う（　）。",["はずがない","とは限らない","わけではない","ことはない"],0,"はずがない exprime une forte conviction que quelque chose est impossible."],
      ["こんな難しい問題、子どもに分かる（　）。",["わけがない","とは限らない","わけではない","ことはない"],0,"わけがない est une négation forte."],
      ["高い物が必ずいい物だ（　）。",["とは限らない","はずがない","わけがない","ことはない"],0,"とは限らない signifie que ce n’est pas toujours le cas."],
      ["有名な店でも、いつもおいしい（　）。",["とは限らない","はずがない","わけではない","ことはない"],0,"On ne peut pas généraliser à tous les cas."],
      ["魚が嫌いな（　）が、刺身は苦手です。",["わけではない","はずがない","とは限らない","ことはない"],0,"わけではない nie seulement l’idée supposée."],
      ["忙しいからといって、手伝えない（　）。",["わけではない","はずがない","とは限らない","ことはない"],0,"La phrase signifie que ce n’est pas forcément impossible."],
      ["このカレーは食べられない（　）が、少し水が必要だ。",["ことはない","はずがない","わけがない","とは限らない"],0,"ないことはない atténue une affirmation par une double négation."],
      ["彼の説明は分からない（　）が、もう一度聞きたいです。",["ことはない","はずがない","わけがない","とは限らない"],0,"ないことはない : ce n’est pas totalement incompréhensible."],
      ["この店の料理は高い（　）、味はすばらしい。",["ことは高いが","はずがない","とは限らない","わけではない"],0,"～ことは～が reconnaît un fait avant d’ajouter une réserve."],
      ["彼は料理ができる（　）、プロほどではありません。",["ことはできるが","わけがない","とは限らない","ないことはない"],0,"On reconnaît la capacité, puis on en limite la portée."],
      ["彼がそんなことをする（　）。",["わけがない","とは限らない","わけではない","ことはない"],0,"わけがない exprime une forte certitude négative."],
      ["値段が高いからといって、必ず品質が高い（　）。",["とは限らない","はずがない","わけがない","ことはない"],0,"とは限らない réfute une généralisation."],
      ["日本料理が嫌いな（　）が、毎日は食べません。",["わけではない","はずがない","とは限らない","ことはない"],0,"わけではない nie l’idée supposée, pas toute la phrase."],
      ["この料理は食べられない（　）が、少し辛いです。",["ことはない","はずがない","わけがない","とは限らない"],0,"ないことはない atténue une affirmation par une double négation."],
      ["この本は高い（　）、とても役に立ちます。",["ことは高いが","はずがない","とは限らない","わけではない"],0,"～ことは～が reconnaît un fait avant d’ajouter une réserve."],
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
      ["本を読み（　）、机に置いた。",["かけて","きって","通して","出して"],0,"～かける décrit une action commencée mais non terminée."],
      ["マラソンを最後まで走り（　）ことができなかった。",["きる","かける","出す","通す"],0,"～きる insiste sur l’accomplissement complet d’une action."],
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
      ["子どもたちは突然笑い（　）。",["出した","通した","きった","かけた"],0,"Début soudain de l’action."],
      ["この子は大人（　）話す。",["みたいに","らしい","っぽい","だらけ"],0,"みたいに exprime une ressemblance dans la manière d’agir ou de parler."]
    ],variants:[["本","宿題"],["仕事","料理"],["子ども","友だち"]]}
  };
  const questions=[];
  for(const [block,entry] of Object.entries(blocks)){
    entry.templates.forEach((t,index)=>{
      const variants=entry.variants||[["仕事","資料"],["雨","傘"],["試験","結果"]];
      for(let v=0;v<3;v++){
        const replacement=variants[v%variants.length];
        let prompt=t[0].replaceAll("{{A}}",replacement[0]).replaceAll("{{B}}",replacement[1]);
        if(v===1)prompt=prompt.replaceAll("彼女","田中さん").replaceAll("彼","山田さん").replaceAll("母",block==="4"?"母":"父").replaceAll("先生","山田先生").replaceAll("昨日","先週").replaceAll("今日","今週").replaceAll("駅","空港").replaceAll("日本","フランス").replaceAll("この","その");
        if(v===2)prompt=prompt.replaceAll("彼女","妹").replaceAll("彼","弟").replaceAll("母",block==="4"?"母":"姉").replaceAll("先生","友人").replaceAll("昨日","先月").replaceAll("今日","最近").replaceAll("駅","病院").replaceAll("日本","イタリア").replaceAll("この","あの");
        questions.push({id:"n3-"+block+"-new-"+String(index*3+v+1).padStart(2,"0"),block,source:"new",prompt,choices:t[1].slice(),answer:t[2],explanation:t[3]});
      }
    });
  }
  questions.push(...(window.N3_MANUAL_QUESTIONS||[]));
  const seenQuestions=new Set();
  const uniqueQuestions=questions.filter(q=>{
    const key=JSON.stringify([q.prompt,q.choices,q.answer]);
    if(seenQuestions.has(key))return false;
    seenQuestions.add(key);
    return true;
  });
  return {blocks,questions:uniqueQuestions};
})();