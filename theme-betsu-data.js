"use strict";
window.THEME_BETSU_DATA=(()=>{
const V=[
[1,"始める","はじめる","commencer"],[1,"心配する","しんぱいする","s'inquiéter de, se faire du souci pour"],[1,"それでも","","malgré tout, et pourtant"],[1,"親","おや","parents"],[1,"口を出す","くちをだす","s'immiscer, mettre son grain de sel"],[1,"いけない","","il ne faut pas, pas bien"],[1,"ある日","あるひ","un certain jour"],[1,"～だって","","même, aussi (familier)"],[1,"なぞなぞ","","devinette"],[1,"手を止める","てをとめる","arrêter ce qu'on fait"],[1,"場面","ばめん","scène, situation"],[1,"口々に","くちぐちに","tous en même temps, chacun à sa façon"],[1,"そこで","","alors, c'est pourquoi"],[1,"相手","あいて","interlocuteur, partenaire"],[1,"文化","ぶんか","culture"],[1,"学ぶ","まなぶ","apprendre, étudier"],[1,"広げる","ひろげる","élargir, étendre"],[1,"楽しみ","たのしみ","plaisir, chose attendue"],
[2,"交通機関","こうつうきかん","moyens de transport"],[2,"便利","べんり","pratique"],[2,"おしゃべり","","bavardage ; bavarder"],[2,"通う","かよう","aller régulièrement"],[2,"利用する","りようする","utiliser"],[2,"この間","このあいだ","l'autre jour"],[2,"先","さき","plus loin, devant"],[2,"動く","うごく","bouger, fonctionner"],[2,"耳に入る","みみにはいる","parvenir aux oreilles"],[2,"～ことにする","","décider de"],[2,"方向","ほうこう","direction"],[2,"はっきりする","","être clair, net"],[2,"迷う","まよう","se perdre, hésiter"],[2,"見当をつける","けんとうをつける","faire une estimation"],[2,"横","よこ","côté"],[2,"見つける","みつける","trouver, découvrir"],[2,"宣伝する","せんでんする","faire de la publicité"],[2,"ときどき","","parfois"],[2,"にっこりする","","sourire franchement"],[2,"会釈する","えしゃくする","saluer d'un signe de tête"],[2,"気が進まない","きがすすまない","ne pas avoir envie"],
[3,"画面","がめん","écran"],[3,"～に目をやる","めをやる","jeter un regard vers"],[3,"ほっとする","","être soulagé"],[3,"済ます","すます","finir, régler"],[3,"習い事","ならいごと","activité, cours"],[3,"～うち","","pendant que, tant que (dans une période limitée)"],[3,"準備する","じゅんびする","préparer"],[3,"温める","あたためる","réchauffer"],[3,"変わる","かわる","changer"],[3,"変化する","へんかする","évoluer, subir un changement"],[3,"風景","ふうけい","paysage, scène"],[3,"声を上げる","こえをあげる","pousser un cri, élever la voix"],[3,"囲む","かこむ","entourer, se réunir autour"],[3,"姿","すがた","silhouette, apparence"],[3,"昔","むかし","autrefois"],[3,"遊び疲れる","あそびつかれる","être fatigué d'avoir joué"],[3,"あふれる","","déborder"],[3,"栄養","えいよう","nutrition"],[3,"バランス","","équilibre"],[3,"商品","しょうひん","produit, marchandise"],[3,"時間をかける","じかんをかける","consacrer du temps"],[3,"なつかしい","","nostalgique, qui rappelle de bons souvenirs"],
[4,"ことわざ","","proverbe"],[4,"目が回る","めがまわる","avoir la tête qui tourne, être débordé"],[4,"手を借りる","てをかりる","demander de l'aide"],[4,"それほど～ない","","pas tellement"],[4,"役に立つ","やくにたつ","être utile"],[4,"のんびりする","","se détendre"],[4,"昼寝","ひるね","sieste"],[4,"つい","","sans le vouloir, par mégarde"],[4,"口に出す","くちにだす","dire à voix haute"],[4,"また","","de nouveau"],[4,"額","ひたい","front"],[4,"～にたとえる","","comparer à"],[4,"小判","こばん","ancienne pièce d'or japonaise"],[4,"手にする","てにする","prendre en main, obtenir"],[4,"価値","かち","valeur"],[4,"手に入れる","てにいれる","obtenir, se procurer"],[4,"うまい","","délicieux, habile"],[4,"ずっと","","tout le temps, bien plus"],[4,"使い続ける","つかいつづける","continuer à utiliser"],[4,"きっと","","sûrement"],[4,"ぜひ","","absolument, vraiment"],
[5,"難しさ","むずかしさ","difficulté"],[5,"中でも","なかでも","parmi eux, surtout"],[5,"社会","しゃかい","société"],[5,"様子","ようす","état, apparence"],[5,"場所","ばしょ","lieu"],[5,"～たばかり","","venir juste de"],[5,"ころ","","époque, moment"],[5,"満員","まんいん","complet, bondé"],[5,"がまんする","","supporter, se retenir"],[5,"ふしぎ","","étrange, mystérieux"],[5,"～てたまらない","","exprimer une sensation ou un sentiment extrêmement fort, impossible à contenir"],[5,"眠る","ねむる","dormir"],[5,"会社員","かいしゃいん","employé de bureau"],[5,"この前","このまえ","l'autre fois"],[5,"席を取る","せきをとる","prendre, réserver une place"],[5,"取り出す","とりだす","sortir quelque chose"],[5,"大声","おおごえ","voix forte"],[5,"途中","とちゅう","en chemin, en cours de route"],[5,"お年寄り","おとしより","personnes âgées"],[5,"夢中","むちゅう","absorbé, passionné"],[5,"礼儀正しい","れいぎただしい","poli, bien élevé"],[5,"なんて","","quelle idée de, des choses comme"],[5,"あきれる","","être stupéfait, consterné"],[5,"手を貸す","てをかす","donner un coup de main"],[5,"じっとする","","rester immobile, sans bouger"],[5,"列","れつ","file, rangée"],[5,"信じる","しんじる","croire, faire confiance"]
];
const G=[
[1,"～ようになる／～なくなる","changement d'état : en arriver à, se mettre à / ne plus","V dictionnaire ou potentiel + ようになる ; Vない → なくなる",["友だちに教えてもらって、自転車にのれるようになりました。","最近小さい字が読めなくなってきました。","父は仕事をやめてから、運動するようになりました。"]],
[1,"～がる","sentiment visible d'une tierce personne","adjectif sans い/な + がる ; ほしい→ほしがる ; ～たい→～たがる",["ランさんはご両親に会いたがっています。","子供がゲームをほしがっていたので、買ってやりました。"]],
[1,"～ては／といけない","précaution : il ne faut pas que, pour éviter que","Vて + はいけない ; V dictionnaire + といけない",["かぜを引いては／引くといけないから、暖かい服を着たほうがいい。","子供がさびしがっては／さびしがるといけないと思って、おもちゃで遊ばせました。"]],
[1,"～ないで／ずにいる","rester sans faire, ne pas faire","Vないでいる ; Vない (sans ない) + ずにいる ; する→せずに",["人は何日も寝ないで／寝ずにいることはできません。","忙しくて、家族と話す時間も持てずにいます。"]],
[2,"～と、～た","quand / dès que ; découverte ou résultat immédiat","V dictionnaire + と、phrase au passé",["弟は昼ごはんを食べると、片づけもせずに出かけてしまった。","私が「ごめん」と言うと、友達は「あやまるのはぼくのほうだ」と言った。"]],
[2,"～ことにする／した","décider volontairement de faire","V dictionnaire / Vない + ことにする（した）",["あしたからはもっと早く起きることにします。","今年は日本にいることにしました。"]],
[2,"～ことにしている／していた","avoir pour règle ou habitude décidée de","V dictionnaire / Vない + ことにしている",["体のために、あまい物は食べないことにしています。","学生時代には、毎日図書館で勉強することにしていた。"]],
[2,"～ながら（同時）","deux actions simultanées par le même sujet ; action principale en second","Vます sans ます + ながら",["歌いながら、料理を作っています。","歩きながら携帯電話を使うのはよくないです。"]],
[2,"～ながら（逆接）","contraste : tout en sachant / pensant quelque chose, pourtant…","Vます sans ます / Vてい + ながら",["行こうと思いながら、時間がなくて行けません。","毎日会っていながら、ゆっくり話す時間がありません。"]],
[3,"～うちに","tant que / avant que ; ou changement progressif inconscient","Vる・Vている・Vない / adjい / adjな + な / Nの + うちに",["温かいうちに、召し上がってください。","本を読んでいるうちに、寝てしまった。"]],
[3,"～うちは","tant que l'état dure, avec opposition à la période suivante","mêmes formes que うちに + は",["朝のうちは涼しいが、昼になると暑くなる。","若いうちはわからないが、年を取ると時間が早く感じる。"]],
[3,"～(さ)せてあげる／やる","laisser / faire faire pour le bien de quelqu'un","forme causative + てあげる／てやる",["友達に辞書を使わせてあげました。","子供たちにいろいろなことを習わせてやりたい。"]],
[3,"～としか～ない","on ne peut que dire / penser ; seule interprétation possible","forme simple + としか + négation",["今はいっしょうけんめいやったとしか言えません。","だれかが入ったとしか考えられない。"]],
[4,"～ほど～はない／いない","rien / personne n'est aussi… ; superlatif","N + ほど + adj + N + はない／いない",["母の作るケーキほどおいしい物はありません。","チンさんほどよく勉強する学生はいないでしょう。"]],
[4,"～ほど（程度）","à tel point que ; degré très élevé","V forme simple / adj + ほど",["猫の手も借りたいほど忙しいです。","おなかが痛くなるほど笑った。"]],
[4,"～て／ないでほしい","je voudrais que quelqu'un fasse / ne fasse pas","Vて + ほしい ; Vないで + ほしい ; personne + に",["ちょっと手伝ってほしいのですが、今時間がありますか。","まだ帰らないでほしいと言われました。"]],
[4,"～とは思えない","ne pas arriver à croire que / ne pas penser que","V / adjectif forme simple + とは思えない",["すぐに月に住めるようになるとは思えません。","あの人がこの仕事をしてくれるとは思えません。"]],
[5,"～たばかり","venir juste de ; ressenti subjectif de récence","Vた + ばかり",["日本に来たばかりなので、まだ携帯電話を持っていません。","習ったばかりなのに、もう読み方を忘れました。"]],
[5,"～て／でたまらない","être extrêmement ; sensation ou émotion insupportable","adjい→くて / adjな→で / Vたい→たくて + たまらない",["腰が痛くてたまらなかった。","家に帰りたくてたまらなくなりました。"]],
[5,"～(よ)うともしない","ne même pas essayer de ; aucune intention","forme volitive + ともしない／ともせずに",["あやまろうともせずに、おりて行ってしまった。","新聞や本を読もうともしない人が増えている。"]],
[5,"～なんて","dénigrement / minimisation ; surprise, incrédulité ou réprobation","N + なんて ; phrase + なんて、信じられない",["会社員なんて人に使われるだけで、面白くない。","結婚記念日を忘れるなんて、信じられない。"]]
];
const K=[
[1,"子供","こども","A"],[1,"始める","はじめる","A"],[1,"私","わたし","A"],[1,"心配","しんぱい","A"],[1,"親","おや","A"],[1,"洗う","あらう","A"],[1,"初め","はじめ","A"],[1,"生徒","せいと","A"],[1,"相手","あいて","A"],[1,"文化","ぶんか","A"],[1,"難しい","むずかしい","B"],[1,"今日","きょう","B"],[1,"お母さん","おかあさん","B"],[1,"寝る","ねる","B"],[1,"お父さん","おとうさん","B"],[1,"歯","は","B"],[1,"学ぶ","まなぶ","B"],[1,"場面","ばめん","B"],
[2,"便利","べんり","A"],[2,"困る","こまる","A"],[2,"笑う","わらう","A"],[2,"進む","すすむ","A"],[2,"友達","ともだち","A"],[2,"疲れる","つかれる","A"],[2,"乗る","のる","A"],[2,"遊ぶ","あそぶ","A"],[2,"宣伝","せんでん","A"],[2,"景色","けしき","A"],[2,"通う","かよう","B"],[2,"見当","けんとう","B"],[2,"宣伝","せんでん","B"],[2,"周り","まわり","B"],[2,"咲く","さく","B"],[2,"会釈","えしゃく","B"],[2,"方向","ほうこう","B"],[2,"横","よこ","B"],[2,"景色","けしき","B"],
[3,"準備","じゅんび","A"],[3,"姿","すがた","A"],[3,"忙しい","いそがしい","A"],[3,"温める","あたためる","A"],[3,"昔","むかし","A"],[3,"簡単","かんたん","A"],[3,"変わる","かわる","A"],[3,"囲む","かこむ","A"],[3,"晩","ばん","B"],[3,"変化","へんか","B"],[3,"並ぶ","ならぶ","B"],[3,"ご飯","ごはん","B"],[3,"風景","ふうけい","B"],[3,"喜ぶ","よろこぶ","B"],[3,"今夜","こんや","B"],[3,"栄養","えいよう","B"],
[4,"面白い","おもしろい","A"],[4,"借りる","かりる","A"],[4,"価値","かち","A"],[4,"紹介","しょうかい","A"],[4,"役","やく","A"],[4,"続ける","つづける","A"],[4,"回る","まわる","A"],[4,"小判","こばん","A"],[4,"猫","ねこ","B"],[4,"働く","はたらく","B"],[4,"狭い","せまい","B"],[4,"皆さん","みなさん","B"],[4,"誰","だれ","B"],[4,"庭","にわ","B"],[4,"小判","こばん","B"],[4,"手伝う","てつだう","B"],[4,"額","ひたい","B"],[4,"普通","ふつう","B"],
[5,"様子","ようす","A"],[5,"誰","だれ","A"],[5,"夢中","むちゅう","A"],[5,"信じる","しんじる","A"],[5,"満員","まんいん","A"],[5,"静か","しずか","A"],[5,"列","れつ","A"],[5,"眠る","ねむる","A"],[5,"途中","とちゅう","A"],[5,"並ぶ","ならぶ","A"],[5,"留学","りゅうがく","B"],[5,"大人","おとな","B"],[5,"礼儀正しい","れいぎただしい","B"],[5,"違う","ちがう","B"],[5,"携帯","けいたい","B"],[5,"様子","ようす","B"],[5,"お年寄り","おとしより","B"]
];
return {vocabulary:V,grammar:G,kanji:K,localizedMeanings:{
  "vocabulary-1-1": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "bắt đầu",
      "zh-CN": "开始",
      "zh-TW": "開始",
      "ko": "시작하다",
      "es": "empezar",
      "it": "iniziare",
      "ne": "सुरु गर्नु",
      "my": "စတင်သည်",
      "en": "to begin, to start",
      "be": "пачынаць"
    }
  },
  "vocabulary-1-2": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "lo lắng cho, bận tâm về",
      "zh-CN": "担心，挂念",
      "zh-TW": "擔心，掛念",
      "ko": "걱정하다",
      "es": "preocuparse por",
      "it": "preoccuparsi per",
      "ne": "चिन्ता गर्नु",
      "my": "စိတ်ပူသည်",
      "en": "to worry about",
      "be": "хвалявацца за, турбавацца пра"
    }
  },
  "vocabulary-1-3": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "dù vậy, vậy mà",
      "zh-CN": "尽管如此，即便这样",
      "zh-TW": "儘管如此，即便這樣",
      "ko": "그래도, 그럼에도 불구하고",
      "es": "a pesar de todo, y sin embargo",
      "it": "nonostante tutto, eppure",
      "ne": "तैपनि, यद्यपि",
      "my": "ဒါတောင်မှ၊ ဒါပေမဲ့",
      "en": "even so, and yet",
      "be": "нягледзячы на ўсё, і ўсё ж"
    }
  },
  "vocabulary-1-4": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "cha mẹ",
      "zh-CN": "父母",
      "zh-TW": "父母",
      "ko": "부모",
      "es": "padres",
      "it": "genitori",
      "ne": "आमाबुबा",
      "my": "မိဘ",
      "en": "parents",
      "be": "бацькі"
    }
  },
  "vocabulary-1-5": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "xen vào, can thiệp vào chuyện của người khác",
      "zh-CN": "插嘴，多管闲事",
      "zh-TW": "插嘴，多管閒事",
      "ko": "참견하다, 말참견하다",
      "es": "meterse, entrometerse",
      "it": "intromettersi, mettere bocca",
      "ne": "अरूको कुरामा हस्तक्षेप गर्नु, मुख हाल्नु",
      "my": "ဝင်ပါသည်၊ ဝင်ပြောသည်",
      "en": "to interfere, to butt in",
      "be": "умешвацца, ўстаўляць сваё слова"
    }
  },
  "vocabulary-1-6": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "không được, không tốt",
      "zh-CN": "不行，不可以",
      "zh-TW": "不行，不可以",
      "ko": "안 된다, 좋지 않다",
      "es": "no se debe, está mal",
      "it": "non si deve, non va bene",
      "ne": "हुँदैन, राम्रो होइन",
      "my": "မဖြစ်ဘူး၊ မကောင်းဘူး",
      "en": "must not, not good",
      "be": "нельга, дрэнна"
    }
  },
  "vocabulary-1-7": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "một ngày nọ",
      "zh-CN": "有一天",
      "zh-TW": "有一天",
      "ko": "어느 날",
      "es": "un cierto día",
      "it": "un certo giorno",
      "ne": "एक दिन",
      "my": "တစ်နေ့",
      "en": "one day, a certain day",
      "be": "аднойчы, у адзін дзень"
    }
  },
  "vocabulary-1-8": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "ngay cả, cũng (khẩu ngữ)",
      "zh-CN": "就连，也（口语）",
      "zh-TW": "就連，也（口語）",
      "ko": "~도, ~조차 (구어체)",
      "es": "incluso, también (coloquial)",
      "it": "anche, persino (colloquiale)",
      "ne": "पनि, समेत (बोलचालको)",
      "my": "လည်း၊ တောင် (စကားပြောပုံစံ)",
      "en": "even, also (casual)",
      "be": "нават, таксама (гутарковае)"
    }
  },
  "vocabulary-1-9": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "câu đố",
      "zh-CN": "谜语",
      "zh-TW": "謎語",
      "ko": "수수께끼",
      "es": "adivinanza",
      "it": "indovinello",
      "ne": "पहेली",
      "my": "ပဟေဠိ",
      "en": "riddle",
      "be": "загадка"
    }
  },
  "vocabulary-1-10": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "dừng tay, ngừng việc đang làm",
      "zh-CN": "停下手中的事",
      "zh-TW": "停下手邊的事",
      "ko": "하던 일을 멈추다",
      "es": "dejar de hacer lo que se está haciendo",
      "it": "interrompere ciò che si sta facendo",
      "ne": "गरिरहेको काम रोक्नु",
      "my": "လုပ်နေသောအလုပ်ကို ရပ်လိုက်သည်",
      "en": "to stop what one is doing",
      "be": "спыніць тое, што робіш"
    }
  },
  "vocabulary-1-11": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "cảnh, tình huống",
      "zh-CN": "场面，情景",
      "zh-TW": "場面，情景",
      "ko": "장면, 상황",
      "es": "escena, situación",
      "it": "scena, situazione",
      "ne": "दृश्य, परिस्थिति",
      "my": "မြင်ကွင်း၊ အခြေအနေ",
      "en": "scene, situation",
      "be": "сцэна, сітуацыя"
    }
  },
  "vocabulary-1-12": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "mỗi người một câu, đồng loạt nói",
      "zh-CN": "七嘴八舌地，纷纷",
      "zh-TW": "七嘴八舌地，紛紛",
      "ko": "저마다 한마디씩, 입을 모아",
      "es": "todos a la vez, cada uno a su manera",
      "it": "tutti insieme, ciascuno a modo suo",
      "ne": "सबैजना एकैसाथ, आआफ्नै तरिकाले",
      "my": "လူတိုင်း တပြိုင်နက်၊ တစ်ယောက်စီ ကိုယ်ပိုင်ပုံစံဖြင့်",
      "en": "all at once, each in their own way",
      "be": "усе адначасова, кожны па-свойму"
    }
  },
  "vocabulary-1-13": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "vì vậy, thế nên",
      "zh-CN": "于是，因此",
      "zh-TW": "於是，因此",
      "ko": "그래서",
      "es": "entonces, por eso",
      "it": "allora, perciò",
      "ne": "त्यसैले, त्यसपछि",
      "my": "ဒါကြောင့်၊ ထို့ကြောင့်",
      "en": "so, therefore",
      "be": "таму, вось чаму"
    }
  },
  "vocabulary-1-14": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "đối phương, người đối thoại",
      "zh-CN": "对方，交谈对象",
      "zh-TW": "對方，交談對象",
      "ko": "상대방, 대화 상대",
      "es": "interlocutor, compañero",
      "it": "interlocutore, partner",
      "ne": "अर्को पक्ष, कुराकानीको साथी",
      "my": "တစ်ဖက်လူ၊ စကားပြောဖော်",
      "en": "the other person, partner",
      "be": "суразмоўца, партнёр"
    }
  },
  "vocabulary-1-15": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "văn hóa",
      "zh-CN": "文化",
      "zh-TW": "文化",
      "ko": "문화",
      "es": "cultura",
      "it": "cultura",
      "ne": "संस्कृति",
      "my": "ယဉ်ကျေးမှု",
      "en": "culture",
      "be": "культура"
    }
  },
  "vocabulary-1-16": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "học, học hỏi",
      "zh-CN": "学习",
      "zh-TW": "學習",
      "ko": "배우다, 공부하다",
      "es": "aprender, estudiar",
      "it": "imparare, studiare",
      "ne": "सिक्नु, अध्ययन गर्नु",
      "my": "သင်ယူသည်၊ လေ့လာသည်",
      "en": "to learn, to study",
      "be": "вучыцца, вывучаць"
    }
  },
  "vocabulary-1-17": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "mở rộng",
      "zh-CN": "扩大，拓展",
      "zh-TW": "擴大，拓展",
      "ko": "넓히다, 확장하다",
      "es": "ampliar, extender",
      "it": "ampliare, allargare",
      "ne": "फराकिलो बनाउनु, विस्तार गर्नु",
      "my": "ချဲ့ထွင်သည်၊ ကျယ်ပြန့်စေသည်",
      "en": "to broaden, to expand",
      "be": "пашыраць, пашырыць"
    }
  },
  "vocabulary-1-18": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "niềm mong đợi, điều đáng mong chờ",
      "zh-CN": "期待，乐趣",
      "zh-TW": "期待，樂趣",
      "ko": "기대되는 것, 즐거움",
      "es": "ilusión, algo que se espera con gusto",
      "it": "piacere, cosa attesa con gioia",
      "ne": "आनन्द, प्रतीक्षित कुरा",
      "my": "ပျော်ရွှင်စရာ၊ မျှော်လင့်စရာ",
      "en": "something to look forward to, pleasure",
      "be": "радасць, тое, чаго чакаюць з нецярпеннем"
    }
  },
  "vocabulary-2-19": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "phương tiện giao thông",
      "zh-CN": "交通设施，交通工具",
      "zh-TW": "交通設施，交通工具",
      "ko": "교통수단",
      "es": "medios de transporte",
      "it": "mezzi di trasporto",
      "ne": "यातायातका साधन",
      "my": "သယ်ယူပို့ဆောင်ရေးစနစ်များ",
      "en": "means of transportation",
      "be": "транспартныя сродкі"
    }
  },
  "vocabulary-2-20": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "tiện lợi",
      "zh-CN": "方便",
      "zh-TW": "方便",
      "ko": "편리하다",
      "es": "práctico",
      "it": "pratico, comodo",
      "ne": "सुविधाजनक",
      "my": "အဆင်ပြေသည်",
      "en": "convenient",
      "be": "зручны"
    }
  },
  "vocabulary-2-21": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "chuyện trò, tán gẫu; nói chuyện phiếm",
      "zh-CN": "闲聊；聊天",
      "zh-TW": "閒聊；聊天",
      "ko": "수다; 수다를 떨다",
      "es": "charla; charlar",
      "it": "chiacchiere; chiacchierare",
      "ne": "गफ; गफ गर्नु",
      "my": "စကားပြောခြင်း၊ စကားများခြင်း",
      "en": "chatter; to chat",
      "be": "балбатня; балбатаць"
    }
  },
  "vocabulary-2-22": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "đi đến đều đặn",
      "zh-CN": "定期去，经常去",
      "zh-TW": "定期去，經常去",
      "ko": "다니다, 정기적으로 가다",
      "es": "ir regularmente",
      "it": "frequentare, andare regolarmente",
      "ne": "नियमित रूपमा जानु",
      "my": "ပုံမှန်သွားသည်",
      "en": "to go regularly, to attend",
      "be": "рэгулярна хадзіць"
    }
  },
  "vocabulary-2-23": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "sử dụng",
      "zh-CN": "利用，使用",
      "zh-TW": "利用，使用",
      "ko": "이용하다",
      "es": "utilizar",
      "it": "utilizzare",
      "ne": "प्रयोग गर्नु",
      "my": "အသုံးပြုသည်",
      "en": "to use",
      "be": "карыстацца"
    }
  },
  "vocabulary-2-24": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "hôm nọ, mấy hôm trước",
      "zh-CN": "前几天",
      "zh-TW": "前幾天",
      "ko": "일전에, 며칠 전에",
      "es": "el otro día",
      "it": "l'altro giorno",
      "ne": "अस्ति, केही दिनअघि",
      "my": "မကြာသေးမီရက်က",
      "en": "the other day",
      "be": "днямі, нядаўна"
    }
  },
  "vocabulary-2-25": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "phía trước, xa hơn",
      "zh-CN": "前方，更远处",
      "zh-TW": "前方，更遠處",
      "ko": "앞, 더 앞쪽",
      "es": "más adelante, más allá",
      "it": "più avanti, più in là",
      "ne": "अगाडि, अलि पर",
      "my": "ရှေ့ဘက်၊ ပိုဝေးသောနေရာ",
      "en": "farther ahead",
      "be": "далей, наперадзе"
    }
  },
  "vocabulary-2-26": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "chuyển động, hoạt động",
      "zh-CN": "动，运转",
      "zh-TW": "動，運轉",
      "ko": "움직이다, 작동하다",
      "es": "moverse, funcionar",
      "it": "muoversi, funzionare",
      "ne": "चल्नु, काम गर्नु",
      "my": "လှုပ်ရှားသည်၊ အလုပ်လုပ်သည်",
      "en": "to move, to work (function)",
      "be": "рухацца, працаваць"
    }
  },
  "vocabulary-2-27": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "lọt vào tai, đến tai",
      "zh-CN": "传入耳中，听到",
      "zh-TW": "傳入耳中，聽到",
      "ko": "귀에 들어오다",
      "es": "llegar a los oídos",
      "it": "arrivare alle orecchie",
      "ne": "कानमा पर्नु",
      "my": "နားထဲ ရောက်လာသည်",
      "en": "to reach one's ears, to be heard",
      "be": "даходзіць да вушэй"
    }
  },
  "vocabulary-2-28": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "quyết định (làm)",
      "zh-CN": "决定（做）",
      "zh-TW": "決定（做）",
      "ko": "~하기로 하다",
      "es": "decidir (hacer)",
      "it": "decidere di",
      "ne": "गर्ने निर्णय गर्नु",
      "my": "...ရန် ဆုံးဖြတ်သည်",
      "en": "to decide to",
      "be": "вырашыць (зрабіць)"
    }
  },
  "vocabulary-2-29": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "phương hướng",
      "zh-CN": "方向",
      "zh-TW": "方向",
      "ko": "방향",
      "es": "dirección",
      "it": "direzione",
      "ne": "दिशा",
      "my": "ဦးတည်ရာ၊ ဘက်",
      "en": "direction",
      "be": "напрамак"
    }
  },
  "vocabulary-2-30": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "rõ ràng, trở nên rõ",
      "zh-CN": "清楚，明确",
      "zh-TW": "清楚，明確",
      "ko": "분명하다, 뚜렷하다",
      "es": "estar claro, ser nítido",
      "it": "essere chiaro, netto",
      "ne": "स्पष्ट हुनु",
      "my": "ရှင်းလင်းသည်၊ ထင်ရှားသည်",
      "en": "to be clear, to become clear",
      "be": "быць ясным, выразным"
    }
  },
  "vocabulary-2-31": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "lạc đường, phân vân",
      "zh-CN": "迷路，犹豫",
      "zh-TW": "迷路，猶豫",
      "ko": "길을 잃다, 망설이다",
      "es": "perderse, dudar",
      "it": "perdersi, esitare",
      "ne": "हराउनु, दोधार हुनु",
      "my": "လမ်းပျောက်သည်၊ ဇဝေဇဝါဖြစ်သည်",
      "en": "to get lost, to hesitate",
      "be": "заблукаць, вагацца"
    }
  },
  "vocabulary-2-32": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "ước chừng, phỏng đoán",
      "zh-CN": "估计，大致判断",
      "zh-TW": "估計，大致判斷",
      "ko": "짐작하다, 어림잡다",
      "es": "hacer una estimación",
      "it": "fare una stima",
      "ne": "अनुमान गर्नु",
      "my": "ခန့်မှန်းသည်",
      "en": "to make an estimate, to take a guess",
      "be": "прыкідваць, зрабіць ацэнку"
    }
  },
  "vocabulary-2-33": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "bên cạnh, cạnh",
      "zh-CN": "旁边",
      "zh-TW": "旁邊",
      "ko": "옆",
      "es": "lado",
      "it": "lato, fianco",
      "ne": "छेउ, बगल",
      "my": "ဘေး၊ ဘေးဘက်",
      "en": "side, beside",
      "be": "бок, побач"
    }
  },
  "vocabulary-2-34": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "tìm thấy, phát hiện",
      "zh-CN": "找到，发现",
      "zh-TW": "找到，發現",
      "ko": "찾아내다, 발견하다",
      "es": "encontrar, descubrir",
      "it": "trovare, scoprire",
      "ne": "भेट्टाउनु, पत्ता लगाउनु",
      "my": "ရှာတွေ့သည်၊ တွေ့ရှိသည်",
      "en": "to find, to discover",
      "be": "знаходзіць, выяўляць"
    }
  },
  "vocabulary-2-35": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "quảng cáo",
      "zh-CN": "做广告，宣传",
      "zh-TW": "做廣告，宣傳",
      "ko": "광고하다, 선전하다",
      "es": "hacer publicidad",
      "it": "fare pubblicità",
      "ne": "विज्ञापन गर्नु",
      "my": "ကြော်ငြာသည်",
      "en": "to advertise",
      "be": "рэкламаваць"
    }
  },
  "vocabulary-2-36": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "thỉnh thoảng",
      "zh-CN": "有时，偶尔",
      "zh-TW": "有時，偶爾",
      "ko": "가끔, 때때로",
      "es": "a veces",
      "it": "a volte",
      "ne": "कहिलेकाहीँ",
      "my": "တခါတလေ",
      "en": "sometimes",
      "be": "часам"
    }
  },
  "vocabulary-2-37": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "mỉm cười tươi",
      "zh-CN": "嫣然一笑，露出笑容",
      "zh-TW": "嫣然一笑，露出笑容",
      "ko": "생긋 웃다",
      "es": "sonreír abiertamente",
      "it": "sorridere apertamente",
      "ne": "मुस्कुराउनु, हाँस्नु",
      "my": "ပြုံးပြသည်",
      "en": "to smile broadly",
      "be": "шчыра ўсміхацца"
    }
  },
  "vocabulary-2-38": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "gật đầu chào",
      "zh-CN": "点头致意",
      "zh-TW": "點頭致意",
      "ko": "가볍게 목례하다",
      "es": "saludar con un gesto de la cabeza",
      "it": "salutare con un cenno del capo",
      "ne": "टाउको हल्का निहुराएर अभिवादन गर्नु",
      "my": "ခေါင်းညိတ်၍ နှုတ်ဆက်သည်",
      "en": "to greet with a nod",
      "be": "вітаць кіўком галавы"
    }
  },
  "vocabulary-2-39": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "không muốn, không hứng thú",
      "zh-CN": "不想做，提不起兴致",
      "zh-TW": "不想做，提不起興致",
      "ko": "내키지 않다",
      "es": "no tener ganas",
      "it": "non avere voglia",
      "ne": "मन नलाग्नु",
      "my": "စိတ်မပါပါ",
      "en": "to not feel like it",
      "be": "не хацецца, няма жадання"
    }
  },
  "vocabulary-3-40": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "màn hình",
      "zh-CN": "屏幕",
      "zh-TW": "螢幕",
      "ko": "화면",
      "es": "pantalla",
      "it": "schermo",
      "ne": "स्क्रिन",
      "my": "ဖန်သားပြင်",
      "en": "screen",
      "be": "экран"
    }
  },
  "vocabulary-3-41": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "liếc nhìn về phía",
      "zh-CN": "瞥向，看一眼",
      "zh-TW": "瞥向，看一眼",
      "ko": "~에 눈길을 주다",
      "es": "echar una mirada hacia",
      "it": "gettare uno sguardo verso",
      "ne": "तिर नजर लगाउनु",
      "my": "...ကို ကြည့်လိုက်သည်",
      "en": "to glance at",
      "be": "кінуць позірк на"
    }
  },
  "vocabulary-3-42": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "nhẹ nhõm",
      "zh-CN": "松了一口气",
      "zh-TW": "鬆了一口氣",
      "ko": "안심하다",
      "es": "sentirse aliviado",
      "it": "sentirsi sollevato",
      "ne": "ढुक्क हुनु, राहत पाउनु",
      "my": "စိတ်သက်သာရာရသည်",
      "en": "to be relieved",
      "be": "адчуць палёгку"
    }
  },
  "vocabulary-3-43": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "làm xong, giải quyết cho xong",
      "zh-CN": "完成，对付过去",
      "zh-TW": "完成，對付過去",
      "ko": "끝내다, 때우다",
      "es": "terminar, resolver",
      "it": "sbrigare, concludere",
      "ne": "सक्नु, टार्नु",
      "my": "အဆုံးသတ်သည်၊ ပြီးအောင်လုပ်သည်",
      "en": "to finish, to settle",
      "be": "скончыць, абыйсціся"
    }
  },
  "vocabulary-3-44": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "lớp học thêm, hoạt động ngoại khóa",
      "zh-CN": "课外学习，兴趣班",
      "zh-TW": "課外學習，才藝班",
      "ko": "배우는 활동, 수업",
      "es": "actividad, clase",
      "it": "attività, corso",
      "ne": "कक्षा, सिकाइका गतिविधि",
      "my": "သင်တန်း၊ သင်ယူသည့်လုပ်ငန်း",
      "en": "activity, lessons",
      "be": "заняткі, гурток"
    }
  },
  "vocabulary-3-45": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "trong khi, trong lúc (còn trong khoảng thời gian giới hạn)",
      "zh-CN": "趁着，在……期间（有限的时间内）",
      "zh-TW": "趁著，在……期間（有限的時間內）",
      "ko": "~하는 동안, ~할 때 (한정된 기간 안에)",
      "es": "mientras, mientras dure (en un período limitado)",
      "it": "mentre, finché (in un periodo limitato)",
      "ne": "भइरहँदा, ...नै बेला (सीमित अवधिभित्र)",
      "my": "...နေစဉ်၊ ...နေတုန်း (အကန့်အသတ်ရှိသောကာလအတွင်း)",
      "en": "while, as long as (within a limited period)",
      "be": "пакуль, у той час як (у межах абмежаванага перыяду)"
    }
  },
  "vocabulary-3-46": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "chuẩn bị",
      "zh-CN": "准备",
      "zh-TW": "準備",
      "ko": "준비하다",
      "es": "preparar",
      "it": "preparare",
      "ne": "तयारी गर्नु",
      "my": "ပြင်ဆင်သည်",
      "en": "to prepare",
      "be": "рыхтаваць, падрыхтаваць"
    }
  },
  "vocabulary-3-47": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "hâm nóng, làm ấm",
      "zh-CN": "加热，温热",
      "zh-TW": "加熱，溫熱",
      "ko": "데우다",
      "es": "calentar",
      "it": "scaldare, riscaldare",
      "ne": "तताउनु",
      "my": "ပြန်နွေးသည်",
      "en": "to warm up, to reheat",
      "be": "сагрэць, падаграваць"
    }
  },
  "vocabulary-3-48": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "thay đổi, đổi",
      "zh-CN": "变，改变",
      "zh-TW": "變，改變",
      "ko": "바뀌다, 변하다",
      "es": "cambiar",
      "it": "cambiare",
      "ne": "बदलिनु",
      "my": "ပြောင်းလဲသည်",
      "en": "to change",
      "be": "мяняцца"
    }
  },
  "vocabulary-3-49": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "biến đổi, thay đổi",
      "zh-CN": "变化，发生变化",
      "zh-TW": "變化，發生變化",
      "ko": "변화하다",
      "es": "evolucionar, experimentar un cambio",
      "it": "evolvere, subire un cambiamento",
      "ne": "परिवर्तन हुनु, बदलिनु",
      "my": "ပြောင်းလဲသွားသည်၊ အပြောင်းအလဲဖြစ်သည်",
      "en": "to change, to undergo change",
      "be": "змяняцца, мець змены"
    }
  },
  "vocabulary-3-50": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "phong cảnh, cảnh vật",
      "zh-CN": "风景，景色",
      "zh-TW": "風景，景色",
      "ko": "풍경, 경치",
      "es": "paisaje, escena",
      "it": "paesaggio, scena",
      "ne": "दृश्य, परिदृश्य",
      "my": "ရှုခင်း၊ မြင်ကွင်း",
      "en": "scenery, landscape",
      "be": "краявід, пейзаж"
    }
  },
  "vocabulary-3-51": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "kêu lên, cất tiếng",
      "zh-CN": "发出叫声，提高嗓门",
      "zh-TW": "發出叫聲，提高嗓門",
      "ko": "소리를 지르다, 목소리를 높이다",
      "es": "dar un grito, alzar la voz",
      "it": "lanciare un grido, alzare la voce",
      "ne": "चिच्याउनु, आवाज उठाउनु",
      "my": "အသံထွက်လိုက်သည်၊ အော်သည်",
      "en": "to cry out, to raise one's voice",
      "be": "крыкнуць, павысіць голас"
    }
  },
  "vocabulary-3-52": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "bao quanh, quây quần",
      "zh-CN": "围，围绕",
      "zh-TW": "圍，圍繞",
      "ko": "둘러싸다, 둘러앉다",
      "es": "rodear, reunirse alrededor",
      "it": "circondare, riunirsi attorno",
      "ne": "घेर्नु, वरिपरि जम्मा हुनु",
      "my": "ဝိုင်းသည်၊ ဝန်းရံသည်",
      "en": "to surround, to gather around",
      "be": "акружаць, збірацца вакол"
    }
  },
  "vocabulary-3-53": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "dáng hình, bóng dáng",
      "zh-CN": "身影，姿态",
      "zh-TW": "身影，姿態",
      "ko": "모습, 자태",
      "es": "silueta, aspecto",
      "it": "figura, aspetto",
      "ne": "आकृति, रूप",
      "my": "ပုံသဏ္ဌာန်၊ ပုံရိပ်",
      "en": "figure, appearance",
      "be": "сілуэт, выгляд"
    }
  },
  "vocabulary-3-54": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "ngày xưa",
      "zh-CN": "从前，过去",
      "zh-TW": "從前，過去",
      "ko": "옛날",
      "es": "antiguamente",
      "it": "un tempo, anticamente",
      "ne": "पहिले, पुरानो समय",
      "my": "ရှေးအချိန်၊ ယခင်က",
      "en": "long ago, in the past",
      "be": "даўней"
    }
  },
  "vocabulary-3-55": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "mệt vì chơi nhiều",
      "zh-CN": "玩累",
      "zh-TW": "玩累",
      "ko": "놀다 지치다",
      "es": "estar cansado de tanto jugar",
      "it": "stancarsi per aver giocato",
      "ne": "खेलेर थाक्नु",
      "my": "ဆော့ပြီးပင်ပန်းသည်",
      "en": "to be tired out from playing",
      "be": "стаміцца ад гульні"
    }
  },
  "vocabulary-3-56": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "tràn ra, tràn đầy",
      "zh-CN": "溢出，充满",
      "zh-TW": "溢出，充滿",
      "ko": "넘치다",
      "es": "desbordar",
      "it": "traboccare",
      "ne": "छचल्किनु, भरिनु",
      "my": "လျှံသည်၊ ပြည့်လျှံသည်",
      "en": "to overflow",
      "be": "пераліваць, пераліцца цераз край"
    }
  },
  "vocabulary-3-57": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "dinh dưỡng",
      "zh-CN": "营养",
      "zh-TW": "營養",
      "ko": "영양",
      "es": "nutrición",
      "it": "nutrizione",
      "ne": "पोषण",
      "my": "အာဟာရ",
      "en": "nutrition",
      "be": "харчаванне, пажыўныя рэчывы"
    }
  },
  "vocabulary-3-58": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "sự cân bằng",
      "zh-CN": "平衡",
      "zh-TW": "平衡",
      "ko": "균형",
      "es": "equilibrio",
      "it": "equilibrio",
      "ne": "सन्तुलन",
      "my": "ဟန်ချက်ညီမျှမှု",
      "en": "balance",
      "be": "баланс"
    }
  },
  "vocabulary-3-59": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "sản phẩm, hàng hóa",
      "zh-CN": "商品",
      "zh-TW": "商品",
      "ko": "상품",
      "es": "producto, mercancía",
      "it": "prodotto, merce",
      "ne": "उत्पादन, सामान",
      "my": "ကုန်ပစ္စည်း",
      "en": "product, goods",
      "be": "тавар, прадукт"
    }
  },
  "vocabulary-3-60": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "dành thời gian",
      "zh-CN": "花时间",
      "zh-TW": "花時間",
      "ko": "시간을 들이다",
      "es": "dedicar tiempo",
      "it": "dedicare tempo",
      "ne": "समय दिनु, समय लगाउनु",
      "my": "အချိန်ပေးသည်၊ အချိန်ယူသည်",
      "en": "to devote time, to take time",
      "be": "траціць час, удзяляць час"
    }
  },
  "vocabulary-3-61": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "hoài niệm, gợi nhớ những kỷ niệm đẹp",
      "zh-CN": "怀念的，令人想起美好回忆的",
      "zh-TW": "懷念的，令人想起美好回憶的",
      "ko": "그립다, 좋은 추억을 떠올리게 하는",
      "es": "nostálgico, que recuerda buenos recuerdos",
      "it": "nostalgico, che richiama bei ricordi",
      "ne": "सम्झना आउने, राम्रा सम्झना जगाउने",
      "my": "ပြန်လွမ်းစရာ၊ အကောင်းဆုံးအမှတ်တရများကို သတိရစေသော",
      "en": "nostalgic, bringing back fond memories",
      "be": "настальгічны, які выклікае добрыя ўспаміны"
    }
  },
  "vocabulary-4-62": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "tục ngữ",
      "zh-CN": "谚语",
      "zh-TW": "諺語",
      "ko": "속담",
      "es": "proverbio",
      "it": "proverbio",
      "ne": "उखान",
      "my": "စကားပုံ",
      "en": "proverb",
      "be": "прыказка"
    }
  },
  "vocabulary-4-63": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "chóng mặt, bận tối mày tối mặt",
      "zh-CN": "头晕目眩，忙得不可开交",
      "zh-TW": "頭暈目眩，忙得不可開交",
      "ko": "정신이 없다, 눈코 뜰 새 없이 바쁘다",
      "es": "marearse, estar desbordado",
      "it": "avere il capogiro, essere sommerso dal lavoro",
      "ne": "टाउको घुम्नु, कामले भ्याइनभ्याइ हुनु",
      "my": "မျက်စိလည်သည်၊ အလုပ်များ၍ ဇောကပ်နေသည်",
      "en": "to feel dizzy, to be swamped",
      "be": "круціцца галава, быць загружаным да немагчымасці"
    }
  },
  "vocabulary-4-64": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "nhờ giúp đỡ",
      "zh-CN": "求助，请人帮忙",
      "zh-TW": "求助，請人幫忙",
      "ko": "도움을 청하다",
      "es": "pedir ayuda",
      "it": "chiedere aiuto",
      "ne": "सहयोग माग्नु",
      "my": "အကူအညီတောင်းသည်",
      "en": "to ask for help",
      "be": "прасіць дапамогі"
    }
  },
  "vocabulary-4-65": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "không...lắm",
      "zh-CN": "不怎么，并不太",
      "zh-TW": "不怎麼，並不太",
      "ko": "그다지 ~ 않다",
      "es": "no tanto",
      "it": "non molto, non tanto",
      "ne": "त्यति ... छैन",
      "my": "အဲဒီလောက် ... မဟုတ်ပါ",
      "en": "not so much",
      "be": "не вельмі, не так ужо"
    }
  },
  "vocabulary-4-66": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "có ích, hữu ích",
      "zh-CN": "有用，有帮助",
      "zh-TW": "有用，有幫助",
      "ko": "도움이 되다",
      "es": "ser útil",
      "it": "essere utile",
      "ne": "काम लाग्नु, उपयोगी हुनु",
      "my": "အသုံးဝင်သည်",
      "en": "to be useful",
      "be": "быць карысным"
    }
  },
  "vocabulary-4-67": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "thư giãn, thong thả",
      "zh-CN": "悠闲，放松",
      "zh-TW": "悠閒，放鬆",
      "ko": "느긋하게 지내다, 쉬다",
      "es": "relajarse",
      "it": "rilassarsi",
      "ne": "आराम गर्नु, फुर्सदमा हुनु",
      "my": "အေးအေးဆေးဆေးနေသည်၊ အနားယူသည်",
      "en": "to relax, to take it easy",
      "be": "расслабіцца, адпачываць"
    }
  },
  "vocabulary-4-68": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "giấc ngủ trưa",
      "zh-CN": "午睡",
      "zh-TW": "午睡",
      "ko": "낮잠",
      "es": "siesta",
      "it": "pisolino, siesta",
      "ne": "दिउँसोको निद्रा",
      "my": "နေ့လည်အိပ်ခြင်း",
      "en": "nap",
      "be": "дзённы сон, сіеста"
    }
  },
  "vocabulary-4-69": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "lỡ, vô tình",
      "zh-CN": "不由自主地，不小心",
      "zh-TW": "不由自主地，不小心",
      "ko": "그만, 무심코",
      "es": "sin querer, por descuido",
      "it": "senza volerlo, per distrazione",
      "ne": "बिनासोचे, अनजानमै",
      "my": "မရည်ရွယ်ဘဲ၊ အမှတ်တမဲ့",
      "en": "unintentionally, without meaning to",
      "be": "міжвольна, ненаўмысна"
    }
  },
  "vocabulary-4-70": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "nói thành lời",
      "zh-CN": "说出口",
      "zh-TW": "說出口",
      "ko": "말로 하다, 입 밖에 내다",
      "es": "decir en voz alta",
      "it": "dire ad alta voce",
      "ne": "बोलेर भन्नु",
      "my": "ပါးစပ်မှ ပြောထုတ်သည်",
      "en": "to say out loud",
      "be": "сказаць уголас"
    }
  },
  "vocabulary-4-71": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "lại, một lần nữa",
      "zh-CN": "又，再",
      "zh-TW": "又，再",
      "ko": "또, 다시",
      "es": "de nuevo",
      "it": "di nuovo",
      "ne": "फेरि, पुनः",
      "my": "ထပ်၍၊ ထပ်မံ",
      "en": "again",
      "be": "зноў, яшчэ раз"
    }
  },
  "vocabulary-4-72": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "trán",
      "zh-CN": "额头",
      "zh-TW": "額頭",
      "ko": "이마",
      "es": "frente",
      "it": "fronte",
      "ne": "निधार",
      "my": "နဖူး",
      "en": "forehead",
      "be": "лоб"
    }
  },
  "vocabulary-4-73": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "ví như, so sánh với",
      "zh-CN": "比作，比喻为",
      "zh-TW": "比作，比喻為",
      "ko": "~에 비유하다",
      "es": "comparar a",
      "it": "paragonare a, paragonare con",
      "ne": "...सँग तुलना गर्नु, ... जस्तै भन्नु",
      "my": "...နှင့် ဥပမာပြုသည်",
      "en": "to compare to, to liken to",
      "be": "параўноўваць з"
    }
  },
  "vocabulary-4-74": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "tiền vàng xưa của Nhật (koban)",
      "zh-CN": "日本古代的金币（小判）",
      "zh-TW": "日本古代的金幣（小判）",
      "ko": "옛 일본의 금화 (고반)",
      "es": "antigua moneda de oro japonesa (koban)",
      "it": "antica moneta d'oro giapponese (koban)",
      "ne": "जापानको पुरानो सुनको सिक्का (कोबान)",
      "my": "ဂျပန်ရှေးဟောင်းရွှေဒင်္ဂါး (ကိုဘန်)",
      "en": "old Japanese gold coin (koban)",
      "be": "старажытная японская залатая манета (кобан)"
    }
  },
  "vocabulary-4-75": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "cầm lấy, đạt được",
      "zh-CN": "拿到手，获得",
      "zh-TW": "拿到手，獲得",
      "ko": "손에 넣다, 얻다",
      "es": "tomar en la mano, obtener",
      "it": "prendere in mano, ottenere",
      "ne": "हातमा लिनु, प्राप्त गर्नु",
      "my": "လက်ထဲရသည်၊ ရရှိသည်",
      "en": "to take in hand, to obtain",
      "be": "узяць у рукі, атрымаць"
    }
  },
  "vocabulary-4-76": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "giá trị",
      "zh-CN": "价值",
      "zh-TW": "價值",
      "ko": "가치",
      "es": "valor",
      "it": "valore",
      "ne": "मूल्य",
      "my": "တန်ဖိုး",
      "en": "value",
      "be": "каштоўнасць, значнасць"
    }
  },
  "vocabulary-4-77": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "có được, kiếm được",
      "zh-CN": "得到，弄到手",
      "zh-TW": "得到，弄到手",
      "ko": "손에 넣다, 구하다",
      "es": "obtener, conseguir",
      "it": "ottenere, procurarsi",
      "ne": "प्राप्त गर्नु, जुटाउनु",
      "my": "ရယူသည်၊ ရအောင်ရှာသည်",
      "en": "to obtain, to get hold of",
      "be": "дастаць, здабыць"
    }
  },
  "vocabulary-4-78": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "ngon, giỏi",
      "zh-CN": "好吃，高明",
      "zh-TW": "好吃，高明",
      "ko": "맛있다, 능숙하다",
      "es": "delicioso, hábil",
      "it": "delizioso, abile",
      "ne": "मिठो, दक्ष",
      "my": "အရသာရှိသည်၊ ကျွမ်းကျင်သည်",
      "en": "delicious, skillful",
      "be": "смачны, умелы"
    }
  },
  "vocabulary-4-79": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "suốt, hơn nhiều",
      "zh-CN": "一直，……得多",
      "zh-TW": "一直，……得多",
      "ko": "훨씬, 줄곧",
      "es": "todo el tiempo, mucho más",
      "it": "sempre, molto di più",
      "ne": "सधैँ, धेरै बढी",
      "my": "တလျှောက်လုံး၊ အများကြီးပို၍",
      "en": "all the time, much more",
      "be": "заўсёды, значна больш"
    }
  },
  "vocabulary-4-80": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "tiếp tục sử dụng",
      "zh-CN": "继续使用",
      "zh-TW": "繼續使用",
      "ko": "계속 사용하다",
      "es": "seguir usando",
      "it": "continuare a usare",
      "ne": "प्रयोग गरिरहनु",
      "my": "ဆက်လက်အသုံးပြုသည်",
      "en": "to continue using",
      "be": "працягваць карыстацца"
    }
  },
  "vocabulary-4-81": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "chắc chắn",
      "zh-CN": "一定，肯定",
      "zh-TW": "一定，肯定",
      "ko": "틀림없이, 분명히",
      "es": "seguramente",
      "it": "sicuramente",
      "ne": "पक्कै",
      "my": "သေချာပေါက်",
      "en": "surely, certainly",
      "be": "напэўна"
    }
  },
  "vocabulary-4-82": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "nhất định, thật sự",
      "zh-CN": "务必，一定",
      "zh-TW": "務必，一定",
      "ko": "꼭, 반드시",
      "es": "absolutamente, realmente",
      "it": "assolutamente, davvero",
      "ne": "अवश्य, साँच्चै",
      "my": "မဖြစ်မနေ၊ အမှန်တကယ်",
      "en": "by all means, absolutely",
      "be": "абавязкова, сапраўды"
    }
  },
  "vocabulary-5-83": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "độ khó, sự khó khăn",
      "zh-CN": "难度，困难",
      "zh-TW": "難度，困難",
      "ko": "어려움",
      "es": "dificultad",
      "it": "difficoltà",
      "ne": "कठिनाइ",
      "my": "ခက်ခဲမှု",
      "en": "difficulty",
      "be": "цяжкасць"
    }
  },
  "vocabulary-5-84": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "trong số đó, nhất là",
      "zh-CN": "其中，尤其",
      "zh-TW": "其中，尤其",
      "ko": "그중에서도, 특히",
      "es": "entre ellos, sobre todo",
      "it": "tra questi, soprattutto",
      "ne": "तिनीहरूमध्ये, विशेषतः",
      "my": "ထိုအထဲတွင်၊ အထူးသဖြင့်",
      "en": "among them, especially",
      "be": "сярод іх, асабліва"
    }
  },
  "vocabulary-5-85": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "xã hội",
      "zh-CN": "社会",
      "zh-TW": "社會",
      "ko": "사회",
      "es": "sociedad",
      "it": "società",
      "ne": "समाज",
      "my": "လူ့အဖွဲ့အစည်း",
      "en": "society",
      "be": "грамадства"
    }
  },
  "vocabulary-5-86": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "tình trạng, vẻ bề ngoài",
      "zh-CN": "样子，情形",
      "zh-TW": "樣子，情形",
      "ko": "상태, 모습",
      "es": "estado, apariencia",
      "it": "stato, aspetto",
      "ne": "अवस्था, रूपरङ्ग",
      "my": "အခြေအနေ၊ ပုံပန်းသဏ္ဌာန်",
      "en": "state, appearance",
      "be": "стан, выгляд"
    }
  },
  "vocabulary-5-87": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "địa điểm, nơi",
      "zh-CN": "地点，场所",
      "zh-TW": "地點，場所",
      "ko": "장소",
      "es": "lugar",
      "it": "luogo",
      "ne": "ठाउँ",
      "my": "နေရာ",
      "en": "place",
      "be": "месца"
    }
  },
  "vocabulary-5-88": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "vừa mới",
      "zh-CN": "刚刚",
      "zh-TW": "剛剛",
      "ko": "막 ~한 참이다",
      "es": "acabar de",
      "it": "appena",
      "ne": "भर्खर ... गरेको",
      "my": "...ပြီးကာစ",
      "en": "to have just done",
      "be": "толькі што"
    }
  },
  "vocabulary-5-89": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "thời, lúc",
      "zh-CN": "时候，时期",
      "zh-TW": "時候，時期",
      "ko": "때, 시절",
      "es": "época, momento",
      "it": "epoca, periodo",
      "ne": "बेला, समय",
      "my": "အချိန်၊ ကာလ",
      "en": "time, period",
      "be": "час, пара"
    }
  },
  "vocabulary-5-90": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "đầy ắp, chật kín",
      "zh-CN": "满员，挤满",
      "zh-TW": "滿員，擠滿",
      "ko": "만원, 붐비는",
      "es": "completo, abarrotado",
      "it": "pieno, affollato",
      "ne": "खचाखच भरिएको",
      "my": "လူပြည့်နေသည်၊ ကြပ်ညပ်နေသည်",
      "en": "full, crowded",
      "be": "поўны, перапоўнены"
    }
  },
  "vocabulary-5-91": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "chịu đựng, kìm nén",
      "zh-CN": "忍耐，忍住",
      "zh-TW": "忍耐，忍住",
      "ko": "참다, 견디다",
      "es": "soportar, aguantarse",
      "it": "sopportare, trattenersi",
      "ne": "सहनु, आफूलाई थाम्नु",
      "my": "ခံသည်၊ ထိန်းသည်",
      "en": "to endure, to hold back",
      "be": "цярпець, стрымлівацца"
    }
  },
  "vocabulary-5-92": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "kỳ lạ, bí ẩn",
      "zh-CN": "奇怪，不可思议",
      "zh-TW": "奇怪，不可思議",
      "ko": "이상하다, 신기하다",
      "es": "extraño, misterioso",
      "it": "strano, misterioso",
      "ne": "अनौठो, रहस्यमय",
      "my": "ထူးဆန်းသည်၊ ဆန်းကြယ်သည်",
      "en": "strange, mysterious",
      "be": "дзіўны, загадкавы"
    }
  },
  "vocabulary-5-93": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "diễn tả cảm giác hay cảm xúc cực kỳ mạnh, không thể kìm nén",
      "zh-CN": "表示感觉或情感极其强烈，无法抑制",
      "zh-TW": "表示感覺或情感極其強烈，無法抑制",
      "ko": "억누를 수 없을 만큼 매우 강한 감각이나 감정을 나타냄",
      "es": "expresa una sensación o un sentimiento extremadamente fuerte, imposible de contener",
      "it": "esprime una sensazione o un sentimento estremamente forte, impossibile da trattenere",
      "ne": "थाम्न नसकिने अत्यन्तै तीव्र अनुभूति वा भावना व्यक्त गर्छ",
      "my": "ထိန်းမနိုင်လောက်အောင် အလွန်ပြင်းထန်သော ခံစားမှု သို့မဟုတ် စိတ်ခံစားမှုကို ဖော်ပြသည်",
      "en": "expresses an extremely strong sensation or feeling that cannot be contained",
      "be": "выражае надзвычай моцнае пачуццё або адчуванне, якое немагчыма стрымаць"
    }
  },
  "vocabulary-5-94": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "ngủ",
      "zh-CN": "睡，入睡",
      "zh-TW": "睡，入睡",
      "ko": "자다, 잠들다",
      "es": "dormir",
      "it": "dormire",
      "ne": "सुत्नु",
      "my": "အိပ်သည်",
      "en": "to sleep",
      "be": "спаць"
    }
  },
  "vocabulary-5-95": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "nhân viên công ty",
      "zh-CN": "公司职员",
      "zh-TW": "公司職員",
      "ko": "회사원",
      "es": "empleado de oficina",
      "it": "impiegato",
      "ne": "कार्यालयको कर्मचारी",
      "my": "ရုံးဝန်ထမ်း",
      "en": "office worker",
      "be": "служачы"
    }
  },
  "vocabulary-5-96": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "lần trước",
      "zh-CN": "上次，前些时候",
      "zh-TW": "上次，前些時候",
      "ko": "지난번, 일전에",
      "es": "la otra vez",
      "it": "l'altra volta",
      "ne": "अघिल्लो पटक",
      "my": "လွန်ခဲ့သောတစ်ကြိမ်",
      "en": "the other time, last time",
      "be": "нядаўна, мінулым разам"
    }
  },
  "vocabulary-5-97": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "giữ chỗ, đặt chỗ",
      "zh-CN": "占座，订座",
      "zh-TW": "佔座，訂座",
      "ko": "자리를 잡다, 좌석을 예약하다",
      "es": "coger, reservar un asiento",
      "it": "prendere, prenotare un posto",
      "ne": "सिट लिनु, सिट आरक्षण गर्नु",
      "my": "နေရာယူသည်၊ ထိုင်ခုံကြိုတင်မှာသည်",
      "en": "to take, to reserve a seat",
      "be": "заняць, забраніраваць месца"
    }
  },
  "vocabulary-5-98": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "lấy ra",
      "zh-CN": "拿出，取出",
      "zh-TW": "拿出，取出",
      "ko": "꺼내다",
      "es": "sacar algo",
      "it": "tirare fuori qualcosa",
      "ne": "बाहिर निकाल्नु",
      "my": "ထုတ်ယူသည်",
      "en": "to take something out",
      "be": "даставаць, выймаць"
    }
  },
  "vocabulary-5-99": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "tiếng to",
      "zh-CN": "大声",
      "zh-TW": "大聲",
      "ko": "큰 소리",
      "es": "voz fuerte",
      "it": "voce alta",
      "ne": "ठूलो स्वर",
      "my": "အသံကျယ်",
      "en": "loud voice",
      "be": "гучны голас"
    }
  },
  "vocabulary-5-100": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "giữa đường, trên đường",
      "zh-CN": "途中，半路",
      "zh-TW": "途中，半路",
      "ko": "도중, 가는 길",
      "es": "en el camino, a mitad de camino",
      "it": "per strada, lungo il percorso",
      "ne": "बाटोमा, बीचमा",
      "my": "လမ်းခုလတ်၊ ကြားမှာ",
      "en": "on the way, midway",
      "be": "па дарозе, у пуці"
    }
  },
  "vocabulary-5-101": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "người cao tuổi",
      "zh-CN": "老年人",
      "zh-TW": "老年人",
      "ko": "노인",
      "es": "personas mayores",
      "it": "anziani",
      "ne": "वृद्धवृद्धा",
      "my": "သက်ကြီးရွယ်အို",
      "en": "elderly people",
      "be": "пажылыя людзі"
    }
  },
  "vocabulary-5-102": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "say mê, mải mê",
      "zh-CN": "入迷，沉迷",
      "zh-TW": "入迷，沉迷",
      "ko": "몰두, 열중",
      "es": "absorto, apasionado",
      "it": "assorbito, appassionato",
      "ne": "तल्लीन, मग्न",
      "my": "အာရုံစူးစိုက်နေသည်၊ စွဲလမ်းနေသည်",
      "en": "absorbed, engrossed",
      "be": "захоплены, паглынуты"
    }
  },
  "vocabulary-5-103": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "lễ phép, có giáo dục",
      "zh-CN": "彬彬有礼，有礼貌",
      "zh-TW": "彬彬有禮，有禮貌",
      "ko": "예의 바르다",
      "es": "educado, cortés",
      "it": "educato, cortese",
      "ne": "शिष्ट, विनम्र",
      "my": "ယဉ်ကျေးသိမ်မွေ့သည်၊ ယဉ်ကျေးသည်",
      "en": "polite, well-mannered",
      "be": "ветлівы, добра выхаваны"
    }
  },
  "vocabulary-5-104": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "thật là, những chuyện như",
      "zh-CN": "居然，竟然（这种事）",
      "zh-TW": "居然，竟然（這種事）",
      "ko": "~하다니, ~ 따위",
      "es": "qué idea de, cosas como",
      "it": "che idea, cose come",
      "ne": "कस्तो कुरा, ... जस्ता कुरा",
      "my": "...တဲ့၊ ... ဆိုတာမျိုး",
      "en": "what a thing to..., things like",
      "be": "якая ідэя, такія рэчы як"
    }
  },
  "vocabulary-5-105": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "sửng sốt, ngán ngẩm",
      "zh-CN": "目瞪口呆，无语",
      "zh-TW": "目瞪口呆，無言",
      "ko": "어이없다, 기가 막히다",
      "es": "quedarse atónito, consternado",
      "it": "restare sbalordito, sconcertato",
      "ne": "छक्क पर्नु, निरास हुनु",
      "my": "အံ့အားသင့်သည်၊ စိတ်ပျက်လက်ပျက်ဖြစ်သည်",
      "en": "to be stunned, appalled",
      "be": "дзівіцца, быць агаломшаным"
    }
  },
  "vocabulary-5-106": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "giúp một tay",
      "zh-CN": "帮一把",
      "zh-TW": "幫一把",
      "ko": "도와주다",
      "es": "echar una mano",
      "it": "dare una mano",
      "ne": "सहयोग गर्नु, सहायता गर्नु",
      "my": "လက်တွဲကူညီသည်၊ အကူအညီပေးသည်",
      "en": "to lend a hand",
      "be": "дапамагчы, падаць руку"
    }
  },
  "vocabulary-5-107": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "đứng yên, ngồi yên không cử động",
      "zh-CN": "一动不动，静静待着",
      "zh-TW": "一動不動，靜靜待著",
      "ko": "가만히 있다",
      "es": "quedarse quieto, sin moverse",
      "it": "stare fermo, senza muoversi",
      "ne": "चुपचाप बस्नु, नहल्लिनु",
      "my": "တည်ငြိမ်စွာနေသည်၊ မလှုပ်ဘဲနေသည်",
      "en": "to stay still, without moving",
      "be": "заставацца нерухомым"
    }
  },
  "vocabulary-5-108": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "hàng, dãy",
      "zh-CN": "队伍，行列",
      "zh-TW": "隊伍，行列",
      "ko": "줄, 행렬",
      "es": "fila, hilera",
      "it": "fila, coda",
      "ne": "लाइन, पङ्क्ति",
      "my": "တန်းစီမှု၊ တန်း",
      "en": "line, row",
      "be": "чарга, шэраг"
    }
  },
  "vocabulary-5-109": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "tin, tin tưởng",
      "zh-CN": "相信，信任",
      "zh-TW": "相信，信任",
      "ko": "믿다, 신뢰하다",
      "es": "creer, confiar",
      "it": "credere, fidarsi",
      "ne": "विश्वास गर्नु",
      "my": "ယုံသည်၊ ယုံကြည်သည်",
      "en": "to believe, to trust",
      "be": "верыць, давяраць"
    }
  },
  "grammar-1-1-example-1": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "thay đổi trạng thái: trở nên, bắt đầu… / không còn…",
      "zh-CN": "状态的变化：变得……，开始…… / 不再……",
      "zh-TW": "狀態的變化：變得……，開始…… / 不再……",
      "ko": "상태의 변화: ~하게 되다, ~하기 시작하다 / 더 이상 ~하지 않게 되다",
      "es": "cambio de estado: llegar a, empezar a / ya no",
      "it": "cambiamento di stato: arrivare a, mettersi a / non più",
      "ne": "अवस्थामा परिवर्तन: ...ने हुनु, ...न थाल्नु / अब ... नहुनु",
      "my": "အခြေအနေပြောင်းလဲမှု: ...လာသည်၊ ...စလုပ်လာသည် / မ...နိုင်တော့ပါ",
      "en": "change of state: to come to, to start to / to no longer",
      "be": "змена стану: дайсці да таго, што…, пачаць… / больш не…",
      "fr": "changement d'état : en arriver à, se mettre à / ne plus"
    },
    "frenchSourceField": "theme-betsu-data.js / Japanese grammar pattern and legacy French gloss"
  },
  "grammar-1-1-example-2": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "thay đổi trạng thái: trở nên, bắt đầu… / không còn…",
      "zh-CN": "状态的变化：变得……，开始…… / 不再……",
      "zh-TW": "狀態的變化：變得……，開始…… / 不再……",
      "ko": "상태의 변화: ~하게 되다, ~하기 시작하다 / 더 이상 ~하지 않게 되다",
      "es": "cambio de estado: llegar a, empezar a / ya no",
      "it": "cambiamento di stato: arrivare a, mettersi a / non più",
      "ne": "अवस्थामा परिवर्तन: ...ने हुनु, ...न थाल्नु / अब ... नहुनु",
      "my": "အခြေအနေပြောင်းလဲမှု: ...လာသည်၊ ...စလုပ်လာသည် / မ...နိုင်တော့ပါ",
      "en": "change of state: to come to, to start to / to no longer",
      "be": "змена стану: дайсці да таго, што…, пачаць… / больш не…",
      "fr": "changement d'état : en arriver à, se mettre à / ne plus"
    },
    "frenchSourceField": "theme-betsu-data.js / Japanese grammar pattern and legacy French gloss"
  },
  "grammar-1-1-example-3": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "thay đổi trạng thái: trở nên, bắt đầu… / không còn…",
      "zh-CN": "状态的变化：变得……，开始…… / 不再……",
      "zh-TW": "狀態的變化：變得……，開始…… / 不再……",
      "ko": "상태의 변화: ~하게 되다, ~하기 시작하다 / 더 이상 ~하지 않게 되다",
      "es": "cambio de estado: llegar a, empezar a / ya no",
      "it": "cambiamento di stato: arrivare a, mettersi a / non più",
      "ne": "अवस्थामा परिवर्तन: ...ने हुनु, ...न थाल्नु / अब ... नहुनु",
      "my": "အခြေအနေပြောင်းလဲမှု: ...လာသည်၊ ...စလုပ်လာသည် / မ...နိုင်တော့ပါ",
      "en": "change of state: to come to, to start to / to no longer",
      "be": "змена стану: дайсці да таго, што…, пачаць… / больш не…",
      "fr": "changement d'état : en arriver à, se mettre à / ne plus"
    },
    "frenchSourceField": "theme-betsu-data.js / Japanese grammar pattern and legacy French gloss"
  },
  "grammar-1-2-example-1": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "cảm xúc của người thứ ba được biểu lộ ra bên ngoài",
      "zh-CN": "第三者外在表现出来的感情",
      "zh-TW": "第三者外顯的情感",
      "ko": "제삼자의 겉으로 드러나는 감정",
      "es": "sentimiento visible de una tercera persona",
      "it": "sentimento visibile di una terza persona",
      "ne": "तेस्रो व्यक्तिको देखिने भावना",
      "my": "တတိယလူတစ်ဦး၏ အပြင်ပန်းတွင် မြင်သာသော ခံစားမှု",
      "en": "an outwardly visible feeling of a third person",
      "be": "бачнае вонкі пачуццё трэцяй асобы",
      "fr": "sentiment visible d'une tierce personne"
    },
    "frenchSourceField": "theme-betsu-data.js / Japanese grammar pattern and legacy French gloss"
  },
  "grammar-1-2-example-2": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "cảm xúc của người thứ ba được biểu lộ ra bên ngoài",
      "zh-CN": "第三者外在表现出来的感情",
      "zh-TW": "第三者外顯的情感",
      "ko": "제삼자의 겉으로 드러나는 감정",
      "es": "sentimiento visible de una tercera persona",
      "it": "sentimento visibile di una terza persona",
      "ne": "तेस्रो व्यक्तिको देखिने भावना",
      "my": "တတိယလူတစ်ဦး၏ အပြင်ပန်းတွင် မြင်သာသော ခံစားမှု",
      "en": "an outwardly visible feeling of a third person",
      "be": "бачнае вонкі пачуццё трэцяй асобы",
      "fr": "sentiment visible d'une tierce personne"
    },
    "frenchSourceField": "theme-betsu-data.js / Japanese grammar pattern and legacy French gloss"
  },
  "grammar-1-3-example-1": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "đề phòng: không được để…, để tránh việc…",
      "zh-CN": "预防：不要让……，以免……",
      "zh-TW": "預防：不要讓……，以免……",
      "ko": "주의·예방: ~하면 안 되니까, ~하지 않도록",
      "es": "precaución: no debe ocurrir que, para evitar que",
      "it": "precauzione: non bisogna che, per evitare che",
      "ne": "सावधानी: ...नहोस् भनेर, ...नहोस् भन्ने हेतुले",
      "my": "ကြိုတင်ကာကွယ်မှု: ...မဖြစ်စေရ၊ ...မဖြစ်အောင်",
      "en": "precaution: must not, so as to avoid (something happening)",
      "be": "засцярога: нельга дапусціць, каб…; каб пазбегнуць таго, што…",
      "fr": "précaution : il ne faut pas que, pour éviter que"
    },
    "frenchSourceField": "theme-betsu-data.js / Japanese grammar pattern and legacy French gloss"
  },
  "grammar-1-3-example-2": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "đề phòng: không được để…, để tránh việc…",
      "zh-CN": "预防：不要让……，以免……",
      "zh-TW": "預防：不要讓……，以免……",
      "ko": "주의·예방: ~하면 안 되니까, ~하지 않도록",
      "es": "precaución: no debe ocurrir que, para evitar que",
      "it": "precauzione: non bisogna che, per evitare che",
      "ne": "सावधानी: ...नहोस् भनेर, ...नहोस् भन्ने हेतुले",
      "my": "ကြိုတင်ကာကွယ်မှု: ...မဖြစ်စေရ၊ ...မဖြစ်အောင်",
      "en": "precaution: must not, so as to avoid (something happening)",
      "be": "засцярога: нельга дапусціць, каб…; каб пазбегнуць таго, што…",
      "fr": "précaution : il ne faut pas que, pour éviter que"
    },
    "frenchSourceField": "theme-betsu-data.js / Japanese grammar pattern and legacy French gloss"
  },
  "grammar-1-4-example-1": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "cứ không làm, ở trong trạng thái không làm",
      "zh-CN": "一直不做，保持不做的状态",
      "zh-TW": "一直不做，維持不做的狀態",
      "ko": "하지 않은 채로 있다, 하지 않고 지내다",
      "es": "permanecer sin hacer, no hacer",
      "it": "restare senza fare, non fare",
      "ne": "नगरीकन बस्नु, नगर्नु",
      "my": "မလုပ်ဘဲနေသည်၊ မလုပ်ခြင်း",
      "en": "to remain without doing, to not do",
      "be": "заставацца, не робячы; не рабіць",
      "fr": "rester sans faire, ne pas faire"
    },
    "frenchSourceField": "theme-betsu-data.js / Japanese grammar pattern and legacy French gloss"
  },
  "grammar-1-4-example-2": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "cứ không làm, ở trong trạng thái không làm",
      "zh-CN": "一直不做，保持不做的状态",
      "zh-TW": "一直不做，維持不做的狀態",
      "ko": "하지 않은 채로 있다, 하지 않고 지내다",
      "es": "permanecer sin hacer, no hacer",
      "it": "restare senza fare, non fare",
      "ne": "नगरीकन बस्नु, नगर्नु",
      "my": "မလုပ်ဘဲနေသည်၊ မလုပ်ခြင်း",
      "en": "to remain without doing, to not do",
      "be": "заставацца, не робячы; не рабіць",
      "fr": "rester sans faire, ne pas faire"
    },
    "frenchSourceField": "theme-betsu-data.js / Japanese grammar pattern and legacy French gloss"
  },
  "grammar-2-5-example-1": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "khi / ngay khi; phát hiện hoặc kết quả xảy ra ngay",
      "zh-CN": "一……就……；发现或立即出现的结果",
      "zh-TW": "一……就……；發現或立即出現的結果",
      "ko": "~하면 / ~하자마자; 발견이나 즉각적인 결과",
      "es": "cuando / en cuanto; descubrimiento o resultado inmediato",
      "it": "quando / appena; scoperta o risultato immediato",
      "ne": "...गर्दा / ...गर्नेबित्तिकै; खोज वा तत्कालको नतिजा",
      "my": "...သောအခါ / ...လျှင်ချက်ချင်း၊ ရှာဖွေတွေ့ရှိမှု သို့မဟုတ် ချက်ချင်းရလဒ်",
      "en": "when / as soon as; discovery or immediate result",
      "be": "калі / як толькі; адкрыццё або імгненны вынік",
      "fr": "quand / dès que ; découverte ou résultat immédiat"
    },
    "frenchSourceField": "theme-betsu-data.js / Japanese grammar pattern and legacy French gloss"
  },
  "grammar-2-5-example-2": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "khi / ngay khi; phát hiện hoặc kết quả xảy ra ngay",
      "zh-CN": "一……就……；发现或立即出现的结果",
      "zh-TW": "一……就……；發現或立即出現的結果",
      "ko": "~하면 / ~하자마자; 발견이나 즉각적인 결과",
      "es": "cuando / en cuanto; descubrimiento o resultado inmediato",
      "it": "quando / appena; scoperta o risultato immediato",
      "ne": "...गर्दा / ...गर्नेबित्तिकै; खोज वा तत्कालको नतिजा",
      "my": "...သောအခါ / ...လျှင်ချက်ချင်း၊ ရှာဖွေတွေ့ရှိမှု သို့မဟုတ် ချက်ချင်းရလဒ်",
      "en": "when / as soon as; discovery or immediate result",
      "be": "калі / як толькі; адкрыццё або імгненны вынік",
      "fr": "quand / dès que ; découverte ou résultat immédiat"
    },
    "frenchSourceField": "theme-betsu-data.js / Japanese grammar pattern and legacy French gloss"
  },
  "grammar-2-6-example-1": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "tự mình quyết định làm",
      "zh-CN": "主动决定做某事",
      "zh-TW": "主動決定做某事",
      "ko": "자발적으로 ~하기로 결정하다",
      "es": "decidir voluntariamente hacer algo",
      "it": "decidere volontariamente di fare",
      "ne": "स्वेच्छाले गर्ने निर्णय गर्नु",
      "my": "ကိုယ်တိုင်ဆန္ဒအလျောက် လုပ်ရန် ဆုံးဖြတ်ခြင်း",
      "en": "to decide of one's own will to do",
      "be": "добраахвотна вырашыць зрабіць",
      "fr": "décider volontairement de faire"
    },
    "frenchSourceField": "theme-betsu-data.js / Japanese grammar pattern and legacy French gloss"
  },
  "grammar-2-6-example-2": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "tự mình quyết định làm",
      "zh-CN": "主动决定做某事",
      "zh-TW": "主動決定做某事",
      "ko": "자발적으로 ~하기로 결정하다",
      "es": "decidir voluntariamente hacer algo",
      "it": "decidere volontariamente di fare",
      "ne": "स्वेच्छाले गर्ने निर्णय गर्नु",
      "my": "ကိုယ်တိုင်ဆန္ဒအလျောက် လုပ်ရန် ဆုံးဖြတ်ခြင်း",
      "en": "to decide of one's own will to do",
      "be": "добраахвотна вырашыць зрабіць",
      "fr": "décider volontairement de faire"
    },
    "frenchSourceField": "theme-betsu-data.js / Japanese grammar pattern and legacy French gloss"
  },
  "grammar-2-7-example-1": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "có quy tắc hoặc thói quen đã quyết định là…",
      "zh-CN": "已定下规矩或习惯：一直……",
      "zh-TW": "已定下規矩或習慣：一直……",
      "ko": "~하기로 정해 두고 지키는 규칙이나 습관이 있다",
      "es": "tener como regla o hábito decidido",
      "it": "avere come regola o abitudine stabilita di",
      "ne": "...गर्ने नियम वा बानी तोकिएको हुनु",
      "my": "...ရန် စည်းကမ်း သို့မဟုတ် အကျင့်အဖြစ် ဆုံးဖြတ်ထားခြင်း",
      "en": "to have it as a decided rule or habit to",
      "be": "мець за правіла або ўсталяваную звычку",
      "fr": "avoir pour règle ou habitude décidée de"
    },
    "frenchSourceField": "theme-betsu-data.js / Japanese grammar pattern and legacy French gloss"
  },
  "grammar-2-7-example-2": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "có quy tắc hoặc thói quen đã quyết định là…",
      "zh-CN": "已定下规矩或习惯：一直……",
      "zh-TW": "已定下規矩或習慣：一直……",
      "ko": "~하기로 정해 두고 지키는 규칙이나 습관이 있다",
      "es": "tener como regla o hábito decidido",
      "it": "avere come regola o abitudine stabilita di",
      "ne": "...गर्ने नियम वा बानी तोकिएको हुनु",
      "my": "...ရန် စည်းကမ်း သို့မဟုတ် အကျင့်အဖြစ် ဆုံးဖြတ်ထားခြင်း",
      "en": "to have it as a decided rule or habit to",
      "be": "мець за правіла або ўсталяваную звычку",
      "fr": "avoir pour règle ou habitude décidée de"
    },
    "frenchSourceField": "theme-betsu-data.js / Japanese grammar pattern and legacy French gloss"
  },
  "grammar-2-8-example-1": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "hai hành động đồng thời của cùng một chủ thể; hành động chính ở vế sau",
      "zh-CN": "同一主语同时进行两个动作；主要动作在后",
      "zh-TW": "同一主語同時進行兩個動作；主要動作在後",
      "ko": "같은 주어가 두 동작을 동시에 함; 주된 동작은 뒤에 옴",
      "es": "dos acciones simultáneas del mismo sujeto; la acción principal va en segundo lugar",
      "it": "due azioni simultanee dello stesso soggetto; l'azione principale è la seconda",
      "ne": "एउटै कर्ताले एकैसाथ दुई काम गर्नु; मुख्य काम पछि आउँछ",
      "my": "တူညီသော ကတ္တားက လုပ်ငန်းနှစ်ခုကို တစ်ပြိုင်နက်လုပ်ခြင်း၊ အဓိကလုပ်ငန်းသည် နောက်တွင်ရှိသည်",
      "en": "two simultaneous actions by the same subject; the main action comes second",
      "be": "два адначасовыя дзеянні аднаго суб'екта; галоўнае дзеянне — другое",
      "fr": "deux actions simultanées par le même sujet ; action principale en second"
    },
    "frenchSourceField": "theme-betsu-data.js / Japanese grammar pattern and legacy French gloss"
  },
  "grammar-2-8-example-2": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "hai hành động đồng thời của cùng một chủ thể; hành động chính ở vế sau",
      "zh-CN": "同一主语同时进行两个动作；主要动作在后",
      "zh-TW": "同一主語同時進行兩個動作；主要動作在後",
      "ko": "같은 주어가 두 동작을 동시에 함; 주된 동작은 뒤에 옴",
      "es": "dos acciones simultáneas del mismo sujeto; la acción principal va en segundo lugar",
      "it": "due azioni simultanee dello stesso soggetto; l'azione principale è la seconda",
      "ne": "एउटै कर्ताले एकैसाथ दुई काम गर्नु; मुख्य काम पछि आउँछ",
      "my": "တူညီသော ကတ္တားက လုပ်ငန်းနှစ်ခုကို တစ်ပြိုင်နက်လုပ်ခြင်း၊ အဓိကလုပ်ငန်းသည် နောက်တွင်ရှိသည်",
      "en": "two simultaneous actions by the same subject; the main action comes second",
      "be": "два адначасовыя дзеянні аднаго суб'екта; галоўнае дзеянне — другое",
      "fr": "deux actions simultanées par le même sujet ; action principale en second"
    },
    "frenchSourceField": "theme-betsu-data.js / Japanese grammar pattern and legacy French gloss"
  },
  "grammar-2-9-example-1": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "đối lập: dù biết / nghĩ điều gì đó, vậy mà…",
      "zh-CN": "转折：虽然知道/想着某事，却……",
      "zh-TW": "轉折：雖然知道/想著某事，卻……",
      "ko": "대조: ~을 알면서도/생각하면서도, 그런데도…",
      "es": "contraste: aun sabiendo / pensando algo, sin embargo…",
      "it": "contrasto: pur sapendo / pensando qualcosa, tuttavia…",
      "ne": "विरोधाभास: कुनै कुरा थाहा पाउँदा / सोच्दा पनि, तैपनि…",
      "my": "ဆန့်ကျင်ဘက်: တစ်ခုခုကို သိနေပါလျက် / ထင်နေပါလျက်၊ သို့ပေသည့်…",
      "en": "contrast: while knowing / thinking something, and yet…",
      "be": "кантраст: ведаючы / думаючы нешта, і ўсё ж…",
      "fr": "contraste : tout en sachant / pensant quelque chose, pourtant…"
    },
    "frenchSourceField": "theme-betsu-data.js / Japanese grammar pattern and legacy French gloss"
  },
  "grammar-2-9-example-2": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "đối lập: dù biết / nghĩ điều gì đó, vậy mà…",
      "zh-CN": "转折：虽然知道/想着某事，却……",
      "zh-TW": "轉折：雖然知道/想著某事，卻……",
      "ko": "대조: ~을 알면서도/생각하면서도, 그런데도…",
      "es": "contraste: aun sabiendo / pensando algo, sin embargo…",
      "it": "contrasto: pur sapendo / pensando qualcosa, tuttavia…",
      "ne": "विरोधाभास: कुनै कुरा थाहा पाउँदा / सोच्दा पनि, तैपनि…",
      "my": "ဆန့်ကျင်ဘက်: တစ်ခုခုကို သိနေပါလျက် / ထင်နေပါလျက်၊ သို့ပေသည့်…",
      "en": "contrast: while knowing / thinking something, and yet…",
      "be": "кантраст: ведаючы / думаючы нешта, і ўсё ж…",
      "fr": "contraste : tout en sachant / pensant quelque chose, pourtant…"
    },
    "frenchSourceField": "theme-betsu-data.js / Japanese grammar pattern and legacy French gloss"
  },
  "grammar-3-10-example-1": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "trong khi còn / trước khi; hoặc sự thay đổi dần dần không hay biết",
      "zh-CN": "趁着……/在……之前；或在不知不觉中逐渐发生的变化",
      "zh-TW": "趁著……/在……之前；或在不知不覺中逐漸發生的變化",
      "ko": "~하는 동안에 / ~하기 전에; 또는 모르는 사이에 점차 일어나는 변화",
      "es": "mientras / antes de que; o cambio progresivo e inconsciente",
      "it": "finché / prima che; oppure cambiamento graduale e inconsapevole",
      "ne": "...सम्म / ...अघि; वा अनजानमै क्रमशः हुने परिवर्तन",
      "my": "...နေတုန်း / ...မပြီးမီ၊ သို့မဟုတ် မသိလိုက်ဘဲ တဖြည်းဖြည်းဖြစ်လာသော အပြောင်းအလဲ",
      "en": "while / before; or a gradual, unconscious change",
      "be": "пакуль / перш чым; або паступовая няўсвядомленая змена",
      "fr": "tant que / avant que ; ou changement progressif inconscient"
    },
    "frenchSourceField": "theme-betsu-data.js / Japanese grammar pattern and legacy French gloss"
  },
  "grammar-3-10-example-2": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "trong khi còn / trước khi; hoặc sự thay đổi dần dần không hay biết",
      "zh-CN": "趁着……/在……之前；或在不知不觉中逐渐发生的变化",
      "zh-TW": "趁著……/在……之前；或在不知不覺中逐漸發生的變化",
      "ko": "~하는 동안에 / ~하기 전에; 또는 모르는 사이에 점차 일어나는 변화",
      "es": "mientras / antes de que; o cambio progresivo e inconsciente",
      "it": "finché / prima che; oppure cambiamento graduale e inconsapevole",
      "ne": "...सम्म / ...अघि; वा अनजानमै क्रमशः हुने परिवर्तन",
      "my": "...နေတုန်း / ...မပြီးမီ၊ သို့မဟုတ် မသိလိုက်ဘဲ တဖြည်းဖြည်းဖြစ်လာသော အပြောင်းအလဲ",
      "en": "while / before; or a gradual, unconscious change",
      "be": "пакуль / перш чым; або паступовая няўсвядомленая змена",
      "fr": "tant que / avant que ; ou changement progressif inconscient"
    },
    "frenchSourceField": "theme-betsu-data.js / Japanese grammar pattern and legacy French gloss"
  },
  "grammar-3-11-example-1": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "chừng nào trạng thái còn kéo dài, đối lập với giai đoạn sau",
      "zh-CN": "在状态持续期间，与之后的时期形成对比",
      "zh-TW": "在狀態持續期間，與之後的時期形成對比",
      "ko": "그 상태가 이어지는 동안은, 뒤따르는 시기와 대조됨",
      "es": "mientras dure el estado, en oposición al período siguiente",
      "it": "finché lo stato dura, in contrasto con il periodo successivo",
      "ne": "अवस्था रहेसम्म, पछिको अवधिसँग विपरीत हुने गरी",
      "my": "အခြေအနေတည်ရှိနေသမျှ ကာလတွင်၊ နောက်ကာလနှင့် ဆန့်ကျင်ဘက်ဖြစ်ခြင်း",
      "en": "as long as the state lasts, in contrast with the following period",
      "be": "пакуль стан працягваецца, у процівагу наступнаму перыяду",
      "fr": "tant que l'état dure, avec opposition à la période suivante"
    },
    "frenchSourceField": "theme-betsu-data.js / Japanese grammar pattern and legacy French gloss"
  },
  "grammar-3-11-example-2": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "chừng nào trạng thái còn kéo dài, đối lập với giai đoạn sau",
      "zh-CN": "在状态持续期间，与之后的时期形成对比",
      "zh-TW": "在狀態持續期間，與之後的時期形成對比",
      "ko": "그 상태가 이어지는 동안은, 뒤따르는 시기와 대조됨",
      "es": "mientras dure el estado, en oposición al período siguiente",
      "it": "finché lo stato dura, in contrasto con il periodo successivo",
      "ne": "अवस्था रहेसम्म, पछिको अवधिसँग विपरीत हुने गरी",
      "my": "အခြေအနေတည်ရှိနေသမျှ ကာလတွင်၊ နောက်ကာလနှင့် ဆန့်ကျင်ဘက်ဖြစ်ခြင်း",
      "en": "as long as the state lasts, in contrast with the following period",
      "be": "пакуль стан працягваецца, у процівагу наступнаму перыяду",
      "fr": "tant que l'état dure, avec opposition à la période suivante"
    },
    "frenchSourceField": "theme-betsu-data.js / Japanese grammar pattern and legacy French gloss"
  },
  "grammar-3-12-example-1": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "cho phép / để ai làm việc gì vì lợi ích của người đó",
      "zh-CN": "为了某人的好处而让其做……",
      "zh-TW": "為了某人的好處而讓其做……",
      "ko": "상대를 위해 ~하게 해 주다",
      "es": "dejar / hacer hacer algo por el bien de alguien",
      "it": "lasciare / far fare qualcosa per il bene di qualcuno",
      "ne": "कसैको भलाइका लागि गर्न दिनु / लगाउनु",
      "my": "တစ်စုံတစ်ဦး၏ အကျိုးအတွက် လုပ်ခွင့်ပေးခြင်း / လုပ်စေခြင်း",
      "en": "to let / have someone do something for their benefit",
      "be": "дазволіць / даць магчымасць зрабіць нешта дзеля чыёсьці карысці",
      "fr": "laisser / faire faire pour le bien de quelqu'un"
    },
    "frenchSourceField": "theme-betsu-data.js / Japanese grammar pattern and legacy French gloss"
  },
  "grammar-3-12-example-2": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "cho phép / để ai làm việc gì vì lợi ích của người đó",
      "zh-CN": "为了某人的好处而让其做……",
      "zh-TW": "為了某人的好處而讓其做……",
      "ko": "상대를 위해 ~하게 해 주다",
      "es": "dejar / hacer hacer algo por el bien de alguien",
      "it": "lasciare / far fare qualcosa per il bene di qualcuno",
      "ne": "कसैको भलाइका लागि गर्न दिनु / लगाउनु",
      "my": "တစ်စုံတစ်ဦး၏ အကျိုးအတွက် လုပ်ခွင့်ပေးခြင်း / လုပ်စေခြင်း",
      "en": "to let / have someone do something for their benefit",
      "be": "дазволіць / даць магчымасць зрабіць нешта дзеля чыёсьці карысці",
      "fr": "laisser / faire faire pour le bien de quelqu'un"
    },
    "frenchSourceField": "theme-betsu-data.js / Japanese grammar pattern and legacy French gloss"
  },
  "grammar-3-13-example-1": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "chỉ có thể nói / nghĩ là…; chỉ có một cách hiểu duy nhất",
      "zh-CN": "只能说/只能认为……；唯一可能的解释",
      "zh-TW": "只能說/只能認為……；唯一可能的解釋",
      "ko": "~라고밖에 말할 수/생각할 수 없다; 유일하게 가능한 해석",
      "es": "solo se puede decir / pensar; única interpretación posible",
      "it": "si può solo dire / pensare; unica interpretazione possibile",
      "ne": "...भन्न/सोच्न मात्र सकिन्छ; एकमात्र सम्भव व्याख्या",
      "my": "...ဟုသာ ပြောနိုင်သည်/ တွေးနိုင်သည်၊ ဖြစ်နိုင်သည့် တစ်ခုတည်းသောအဓိပ္ပါယ်ဖွင့်ဆိုချက်",
      "en": "can only say / think that…; the only possible interpretation",
      "be": "можна толькі сказаць / падумаць; адзіна магчымае тлумачэнне",
      "fr": "on ne peut que dire / penser ; seule interprétation possible"
    },
    "frenchSourceField": "theme-betsu-data.js / Japanese grammar pattern and legacy French gloss"
  },
  "grammar-3-13-example-2": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "chỉ có thể nói / nghĩ là…; chỉ có một cách hiểu duy nhất",
      "zh-CN": "只能说/只能认为……；唯一可能的解释",
      "zh-TW": "只能說/只能認為……；唯一可能的解釋",
      "ko": "~라고밖에 말할 수/생각할 수 없다; 유일하게 가능한 해석",
      "es": "solo se puede decir / pensar; única interpretación posible",
      "it": "si può solo dire / pensare; unica interpretazione possibile",
      "ne": "...भन्न/सोच्न मात्र सकिन्छ; एकमात्र सम्भव व्याख्या",
      "my": "...ဟုသာ ပြောနိုင်သည်/ တွေးနိုင်သည်၊ ဖြစ်နိုင်သည့် တစ်ခုတည်းသောအဓိပ္ပါယ်ဖွင့်ဆိုချက်",
      "en": "can only say / think that…; the only possible interpretation",
      "be": "можна толькі сказаць / падумаць; адзіна магчымае тлумачэнне",
      "fr": "on ne peut que dire / penser ; seule interprétation possible"
    },
    "frenchSourceField": "theme-betsu-data.js / Japanese grammar pattern and legacy French gloss"
  },
  "grammar-4-14-example-1": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "không có gì / ai … bằng; so sánh nhất",
      "zh-CN": "没有什么/没有谁比得上……；最高级",
      "zh-TW": "沒有什麼/沒有誰比得上……；最高級",
      "ko": "~만큼 …한 것은/사람은 없다; 최상급",
      "es": "nada / nadie es tan…; superlativo",
      "it": "niente / nessuno è così…; superlativo",
      "ne": "...जत्तिको कुनै कुरा/व्यक्ति छैन; उत्कृष्ट अवस्था",
      "my": "...ကဲ့သို့ ... သည့် အရာ/လူ မရှိ၊ အကောင်းဆုံးအဆင့်",
      "en": "nothing / no one is as … as; superlative",
      "be": "няма нічога / нікога такога, як…; найвышэйшая ступень",
      "fr": "rien / personne n'est aussi… ; superlatif"
    },
    "frenchSourceField": "theme-betsu-data.js / Japanese grammar pattern and legacy French gloss"
  },
  "grammar-4-14-example-2": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "không có gì / ai … bằng; so sánh nhất",
      "zh-CN": "没有什么/没有谁比得上……；最高级",
      "zh-TW": "沒有什麼/沒有誰比得上……；最高級",
      "ko": "~만큼 …한 것은/사람은 없다; 최상급",
      "es": "nada / nadie es tan…; superlativo",
      "it": "niente / nessuno è così…; superlativo",
      "ne": "...जत्तिको कुनै कुरा/व्यक्ति छैन; उत्कृष्ट अवस्था",
      "my": "...ကဲ့သို့ ... သည့် အရာ/လူ မရှိ၊ အကောင်းဆုံးအဆင့်",
      "en": "nothing / no one is as … as; superlative",
      "be": "няма нічога / нікога такога, як…; найвышэйшая ступень",
      "fr": "rien / personne n'est aussi… ; superlatif"
    },
    "frenchSourceField": "theme-betsu-data.js / Japanese grammar pattern and legacy French gloss"
  },
  "grammar-4-15-example-1": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "đến mức…; mức độ rất cao",
      "zh-CN": "到……的程度；程度很高",
      "zh-TW": "到……的程度；程度很高",
      "ko": "~할 정도로; 매우 높은 정도",
      "es": "hasta tal punto que; grado muy elevado",
      "it": "a tal punto che; grado molto elevato",
      "ne": "...सम्म; अत्यन्त उच्च मात्रा",
      "my": "...လောက်အထိ၊ အလွန်မြင့်မားသော အတိုင်းအတာ",
      "en": "to the extent that; very high degree",
      "be": "да такой ступені, што…; вельмі высокая ступень",
      "fr": "à tel point que ; degré très élevé"
    },
    "frenchSourceField": "theme-betsu-data.js / Japanese grammar pattern and legacy French gloss"
  },
  "grammar-4-15-example-2": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "đến mức…; mức độ rất cao",
      "zh-CN": "到……的程度；程度很高",
      "zh-TW": "到……的程度；程度很高",
      "ko": "~할 정도로; 매우 높은 정도",
      "es": "hasta tal punto que; grado muy elevado",
      "it": "a tal punto che; grado molto elevato",
      "ne": "...सम्म; अत्यन्त उच्च मात्रा",
      "my": "...လောက်အထိ၊ အလွန်မြင့်မားသော အတိုင်းအတာ",
      "en": "to the extent that; very high degree",
      "be": "да такой ступені, што…; вельмі высокая ступень",
      "fr": "à tel point que ; degré très élevé"
    },
    "frenchSourceField": "theme-betsu-data.js / Japanese grammar pattern and legacy French gloss"
  },
  "grammar-4-16-example-1": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "tôi muốn ai đó làm / không làm…",
      "zh-CN": "希望某人做/不做某事",
      "zh-TW": "希望某人做/不做某事",
      "ko": "누군가가 ~해 주었으면/하지 않았으면 좋겠다",
      "es": "quisiera que alguien haga / no haga",
      "it": "vorrei che qualcuno faccia / non faccia",
      "ne": "कसैले ...गरोस् / नगरोस् भन्ने चाहना",
      "my": "တစ်စုံတစ်ယောက် လုပ်စေချင်သည် / မလုပ်စေချင်ပါ",
      "en": "I'd like someone to do / not to do something",
      "be": "я хацеў бы, каб нехта зрабіў / не рабіў",
      "fr": "je voudrais que quelqu'un fasse / ne fasse pas"
    },
    "frenchSourceField": "theme-betsu-data.js / Japanese grammar pattern and legacy French gloss"
  },
  "grammar-4-16-example-2": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "tôi muốn ai đó làm / không làm…",
      "zh-CN": "希望某人做/不做某事",
      "zh-TW": "希望某人做/不做某事",
      "ko": "누군가가 ~해 주었으면/하지 않았으면 좋겠다",
      "es": "quisiera que alguien haga / no haga",
      "it": "vorrei che qualcuno faccia / non faccia",
      "ne": "कसैले ...गरोस् / नगरोस् भन्ने चाहना",
      "my": "တစ်စုံတစ်ယောက် လုပ်စေချင်သည် / မလုပ်စေချင်ပါ",
      "en": "I'd like someone to do / not to do something",
      "be": "я хацеў бы, каб нехта зрабіў / не рабіў",
      "fr": "je voudrais que quelqu'un fasse / ne fasse pas"
    },
    "frenchSourceField": "theme-betsu-data.js / Japanese grammar pattern and legacy French gloss"
  },
  "grammar-4-17-example-1": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "không thể tin là… / không nghĩ là…",
      "zh-CN": "无法相信……/不认为……",
      "zh-TW": "無法相信……/不認為……",
      "ko": "~라고는 믿기지 않는다/생각되지 않는다",
      "es": "no llegar a creer que / no pensar que",
      "it": "non riuscire a credere che / non pensare che",
      "ne": "...हुन्छ भनेर विश्वास गर्न नसक्नु / सोच्न नसक्नु",
      "my": "...ဟု မယုံနိုင်ခြင်း / မထင်ခြင်း",
      "en": "can't believe that / don't think that",
      "be": "не магчы паверыць, што… / не думаць, што…",
      "fr": "ne pas arriver à croire que / ne pas penser que"
    },
    "frenchSourceField": "theme-betsu-data.js / Japanese grammar pattern and legacy French gloss"
  },
  "grammar-4-17-example-2": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "không thể tin là… / không nghĩ là…",
      "zh-CN": "无法相信……/不认为……",
      "zh-TW": "無法相信……/不認為……",
      "ko": "~라고는 믿기지 않는다/생각되지 않는다",
      "es": "no llegar a creer que / no pensar que",
      "it": "non riuscire a credere che / non pensare che",
      "ne": "...हुन्छ भनेर विश्वास गर्न नसक्नु / सोच्न नसक्नु",
      "my": "...ဟု မယုံနိုင်ခြင်း / မထင်ခြင်း",
      "en": "can't believe that / don't think that",
      "be": "не магчы паверыць, што… / не думаць, што…",
      "fr": "ne pas arriver à croire que / ne pas penser que"
    },
    "frenchSourceField": "theme-betsu-data.js / Japanese grammar pattern and legacy French gloss"
  },
  "grammar-5-18-example-1": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "vừa mới…; cảm giác chủ quan là mới xảy ra",
      "zh-CN": "刚刚……；主观上觉得是不久前的事",
      "zh-TW": "剛剛……；主觀上覺得是不久前的事",
      "ko": "막 ~했다; 최근이라는 주관적인 느낌",
      "es": "acabar de; sensación subjetiva de algo reciente",
      "it": "appena; percezione soggettiva di recente",
      "ne": "भर्खर ...गरेको; हालै भएको जस्तो लाग्ने व्यक्तिगत अनुभूति",
      "my": "ယခုမှ ... ပြီးကာစ၊ မကြာသေးဟု ခံစားရသည့် ကိုယ်ပိုင်ခံစားမှု",
      "en": "to have just done; subjective feeling of recency",
      "be": "толькі што зрабіць; суб'ектыўнае адчуванне нядаўнасці",
      "fr": "venir juste de ; ressenti subjectif de récence"
    },
    "frenchSourceField": "theme-betsu-data.js / Japanese grammar pattern and legacy French gloss"
  },
  "grammar-5-18-example-2": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "vừa mới…; cảm giác chủ quan là mới xảy ra",
      "zh-CN": "刚刚……；主观上觉得是不久前的事",
      "zh-TW": "剛剛……；主觀上覺得是不久前的事",
      "ko": "막 ~했다; 최근이라는 주관적인 느낌",
      "es": "acabar de; sensación subjetiva de algo reciente",
      "it": "appena; percezione soggettiva di recente",
      "ne": "भर्खर ...गरेको; हालै भएको जस्तो लाग्ने व्यक्तिगत अनुभूति",
      "my": "ယခုမှ ... ပြီးကာစ၊ မကြာသေးဟု ခံစားရသည့် ကိုယ်ပိုင်ခံစားမှု",
      "en": "to have just done; subjective feeling of recency",
      "be": "толькі што зрабіць; суб'ектыўнае адчуванне нядаўнасці",
      "fr": "venir juste de ; ressenti subjectif de récence"
    },
    "frenchSourceField": "theme-betsu-data.js / Japanese grammar pattern and legacy French gloss"
  },
  "grammar-5-19-example-1": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "cực kỳ…; cảm giác hoặc cảm xúc không chịu nổi",
      "zh-CN": "极其……；难以忍受的感觉或情绪",
      "zh-TW": "極其……；難以忍受的感覺或情緒",
      "ko": "몹시 ~하다; 견딜 수 없는 감각이나 감정",
      "es": "ser extremadamente; sensación o emoción insoportable",
      "it": "essere estremamente; sensazione o emozione insopportabile",
      "ne": "अत्यन्त ...हुनु; असह्य अनुभूति वा भावना",
      "my": "အလွန်အမင်း...ခြင်း၊ ခံနိုင်ရည်မရှိသော ခံစားမှု သို့မဟုတ် စိတ်ခံစားမှု",
      "en": "to be extremely…; unbearable sensation or emotion",
      "be": "быць надзвычай…; нясцерпнае адчуванне або эмоцыя",
      "fr": "être extrêmement ; sensation ou émotion insupportable"
    },
    "frenchSourceField": "theme-betsu-data.js / Japanese grammar pattern and legacy French gloss"
  },
  "grammar-5-19-example-2": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "cực kỳ…; cảm giác hoặc cảm xúc không chịu nổi",
      "zh-CN": "极其……；难以忍受的感觉或情绪",
      "zh-TW": "極其……；難以忍受的感覺或情緒",
      "ko": "몹시 ~하다; 견딜 수 없는 감각이나 감정",
      "es": "ser extremadamente; sensación o emoción insoportable",
      "it": "essere estremamente; sensazione o emozione insopportabile",
      "ne": "अत्यन्त ...हुनु; असह्य अनुभूति वा भावना",
      "my": "အလွန်အမင်း...ခြင်း၊ ခံနိုင်ရည်မရှိသော ခံစားမှု သို့မဟုတ် စိတ်ခံစားမှု",
      "en": "to be extremely…; unbearable sensation or emotion",
      "be": "быць надзвычай…; нясцерпнае адчуванне або эмоцыя",
      "fr": "être extrêmement ; sensation ou émotion insupportable"
    },
    "frenchSourceField": "theme-betsu-data.js / Japanese grammar pattern and legacy French gloss"
  },
  "grammar-5-20-example-1": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "thậm chí không thử…; không có ý định gì",
      "zh-CN": "连试都不试……；毫无意愿",
      "zh-TW": "連試都不試……；毫無意願",
      "ko": "~하려고조차 하지 않다; 전혀 의도가 없음",
      "es": "ni siquiera intentar; ninguna intención",
      "it": "non provare nemmeno a; nessuna intenzione",
      "ne": "प्रयास पनि नगर्नु; कुनै इरादा नहुनु",
      "my": "...ရန် ကြိုးစားခြင်းပင် မရှိခြင်း၊ ဆန္ဒလုံးဝမရှိခြင်း",
      "en": "to not even try to; no intention at all",
      "be": "нават не спрабаваць; ніякага намеру",
      "fr": "ne même pas essayer de ; aucune intention"
    },
    "frenchSourceField": "theme-betsu-data.js / Japanese grammar pattern and legacy French gloss"
  },
  "grammar-5-20-example-2": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "thậm chí không thử…; không có ý định gì",
      "zh-CN": "连试都不试……；毫无意愿",
      "zh-TW": "連試都不試……；毫無意願",
      "ko": "~하려고조차 하지 않다; 전혀 의도가 없음",
      "es": "ni siquiera intentar; ninguna intención",
      "it": "non provare nemmeno a; nessuna intenzione",
      "ne": "प्रयास पनि नगर्नु; कुनै इरादा नहुनु",
      "my": "...ရန် ကြိုးစားခြင်းပင် မရှိခြင်း၊ ဆန္ဒလုံးဝမရှိခြင်း",
      "en": "to not even try to; no intention at all",
      "be": "нават не спрабаваць; ніякага намеру",
      "fr": "ne même pas essayer de ; aucune intention"
    },
    "frenchSourceField": "theme-betsu-data.js / Japanese grammar pattern and legacy French gloss"
  },
  "grammar-5-21-example-1": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "coi thường / hạ thấp; ngạc nhiên, không tin nổi hoặc phản đối",
      "zh-CN": "轻视/贬低；惊讶、难以置信或不赞同",
      "zh-TW": "輕視/貶低；驚訝、難以置信或不贊同",
      "ko": "깎아내림/경시; 놀람, 믿기지 않음 또는 비난",
      "es": "desprecio / minimización; sorpresa, incredulidad o reprobación",
      "it": "denigrazione / minimizzazione; sorpresa, incredulità o riprovazione",
      "ne": "होच्याउनु / कम आँक्नु; आश्चर्य, अविश्वास वा अस्वीकृति",
      "my": "အထင်အမြင်သေးခြင်း / လျှော့တွက်ခြင်း၊ အံ့ဩခြင်း၊ မယုံနိုင်ခြင်း သို့မဟုတ် မကျေနပ်ခြင်း",
      "en": "disparagement / downplaying; surprise, disbelief or disapproval",
      "be": "прыніжэнне / паніжэнне значнасці; здзіўленне, неверагоднасць або асуджэнне",
      "fr": "dénigrement / minimisation ; surprise, incrédulité ou réprobation"
    },
    "frenchSourceField": "theme-betsu-data.js / Japanese grammar pattern and legacy French gloss"
  },
  "grammar-5-21-example-2": {
    "status": "needs_review",
    "sourceField": "fr.definition",
    "translations": {
      "vi": "coi thường / hạ thấp; ngạc nhiên, không tin nổi hoặc phản đối",
      "zh-CN": "轻视/贬低；惊讶、难以置信或不赞同",
      "zh-TW": "輕視/貶低；驚訝、難以置信或不贊同",
      "ko": "깎아내림/경시; 놀람, 믿기지 않음 또는 비난",
      "es": "desprecio / minimización; sorpresa, incredulidad o reprobación",
      "it": "denigrazione / minimizzazione; sorpresa, incredulità o riprovazione",
      "ne": "होच्याउनु / कम आँक्नु; आश्चर्य, अविश्वास वा अस्वीकृति",
      "my": "အထင်အမြင်သေးခြင်း / လျှော့တွက်ခြင်း၊ အံ့ဩခြင်း၊ မယုံနိုင်ခြင်း သို့မဟုတ် မကျေနပ်ခြင်း",
      "en": "disparagement / downplaying; surprise, disbelief or disapproval",
      "be": "прыніжэнне / паніжэнне значнасці; здзіўленне, неверагоднасць або асуджэнне",
      "fr": "dénigrement / minimisation ; surprise, incrédulité ou réprobation"
    },
    "frenchSourceField": "theme-betsu-data.js / Japanese grammar pattern and legacy French gloss"
  }
}};
})();