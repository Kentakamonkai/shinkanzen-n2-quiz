"use strict";
(function(){
const AVATARS=[
{id:0,emoji:"🎅",name:"サンタ",tone:"red"},{id:1,emoji:"🌵",name:"サボテン",tone:"green"},{id:2,emoji:"🐿️",name:"リス",tone:"amber"},{id:3,emoji:"👽",name:"エイリアン",tone:"violet"},
{id:4,emoji:"🐼",name:"パンダ",tone:"blue"},{id:5,emoji:"🦊",name:"キツネ",tone:"orange"},{id:6,emoji:"🐱",name:"忍者ネコ",tone:"indigo"},{id:7,emoji:"🐧",name:"ペンギン",tone:"navy"},
{id:8,emoji:"🐉",name:"ドラゴン",tone:"cyan"},{id:9,emoji:"🤖",name:"ロボット",tone:"steel"},{id:10,emoji:"👻",name:"ゴースト",tone:"lilac"},{id:11,emoji:"🐸",name:"カエル王",tone:"lime"},
{id:12,emoji:"🦝",name:"タヌキ",tone:"sand"},{id:13,emoji:"🧙",name:"魔法使い",tone:"purple"},{id:14,emoji:"🥷",name:"サムライ",tone:"crimson"},{id:15,emoji:"🚀",name:"宇宙飛行士",tone:"ice"},
{id:16,emoji:"🐙",name:"タコ",tone:"pink"},{id:17,emoji:"🦖",name:"恐竜",tone:"grass"},{id:18,emoji:"⛄",name:"雪だるま",tone:"frost"},{id:19,emoji:"🍜",name:"ラーメン",tone:"noodle"}
];
window.AVATAR_CATALOG=AVATARS;
const LANGS=["vi","zh-CN","zh-TW","ko","es","it","ne","my","fr","en","be"];
const FLAGS={"vi":"🇻🇳","zh-CN":"🇨🇳","zh-TW":"🇹🇼","ko":"🇰🇷","es":"🇨🇱","it":"🇮🇹","ne":"🇳🇵","my":"🇲🇲","fr":"🇫🇷","en":"🇬🇧","be":"🇧🇾"};
const NAMES={"vi":"Tiếng Việt","zh-CN":"简体中文","zh-TW":"繁體中文（台灣）","ko":"한국어","es":"Español (Chile)","it":"Italiano","ne":"नेपाली","my":"မြန်မာ","fr":"Français","en":"English","be":"Беларуская"};
const D={
fr:{introKicker:"期末テスト · 中級1",introTitle:"Prépare ton examen de fin de semestre",introLead:"Akamonkai Japanese Language School · 中級1",overviewExam:"Akamonkai · 中級1",overviewExamSub:"期末テスト — révisions du semestre",n3Sub:"Grammaire vue en cours",kanjiSub:"漢字 à connaître pour le test",themeSub:"Grammaire et vocabulaire par thème",continue:"Continuer",avatarKicker:"CRÉATION DU JOUEUR",avatarTitle:"Choisis ton personnage",avatarLead:"Choisis un personnage et donne-lui un pseudo.",avatarPreview:"Ton futur compagnon de révision",nickname:"Pseudo",avatarLocked:"Attention : le personnage ne pourra plus être changé.",createPlayer:"Créer mon personnage",playerCardLabel:"FICHE JOUEUR",playerDetails:"Ma fiche",studyLabel:"ZONE DE RÉVISION",revisionTitle:"Révisions",revisionSub:"OBJECTIF : 期末テスト",available:"Disponible →",classReview:"Grammaire des cours",comingSoon:"Bientôt disponible",testKanji:"漢字 du test",gameTitle:"MINI-JEUX",gameLead:"Passe en mode joueur. Gagne de l'XP en relevant les défis.",bossDesc:"20 questions mélangées. Le grand défi.",bossXp:"Bonus de défi : +15 XP",survivalDesc:"Continue jusqu'à ta première erreur.",survivalXp:"Bonus de série selon tes bonnes réponses",smartDesc:"Entraîne-toi sur tes points faibles.",smartXp:"Débloqué après 3 sessions et 30 réponses",timedDesc:"10 questions. 5 minutes. À toi de jouer.",timedXp:"Bonus de performance : +15 XP",xpRule:"+8 XP par bonne réponse · bonus de mode · aucun retrait pour les indices · limite de 250 XP par jour.",settingsKicker:"PERSONNALISATION",settingsTitle:"Paramètres",settingsLead:"Change ta langue et ton pseudo. Ton personnage reste le même.",languageSetting:"Langue",saveSettings:"Enregistrer",experienceMode:"Expérience du site",experienceModeDesc:"Tu peux revenir à l'interface originale à tout moment.",personalizedMode:"Expérience personnalisée",personalizedDesc:"Personnage, progression, récompenses et statistiques.",classicMode:"Mode classique",classicDesc:"Interface originale, sans personnage ni gamification.",back:"Retour",saved:"Modifications enregistrées.",playerDefault:"Joueur",trainingTitle:"Mini-jeux",trainingLead:"Choisis ton défi.",progressTitle:"Progression",profileTitle:"Fiche personnage",profileLead:"Ton niveau, tes statistiques et tes badges.",badgesLabel:"Succès et badges",titlesLabel:"Titres honorifiques",calendarLabel:"Calendrier d'activité",journalLabel:"Journal d'entraînement",sessionsLabel:"Sessions terminées",accuracyLabel:"Réussite globale",answersLabel:"Réponses données",levelLabel:"Niveau",defaultTitle:"Débutant",classicTrainingDesc:"Les 100 questions des huit chapitres.",navHome:"Accueil",navTraining:"Mini-jeux",navProgress:"Progression",navProfile:"Personnage",smartLocked:"Verrouillé · 3 sessions + 30 réponses requises"},
en:{introKicker:"期末テスト · 中級1",introTitle:"Get ready for your end-of-term test",introLead:"Akamonkai Japanese Language School · 中級1",overviewExam:"Akamonkai · 中級1",overviewExamSub:"期末テスト — semester revision",n3Sub:"Grammar studied in class",kanjiSub:"漢字 required for the test",themeSub:"Theme-based grammar and vocabulary",continue:"Continue",avatarKicker:"PLAYER CREATION",avatarTitle:"Choose your character",avatarLead:"Pick a character and give it a nickname.",avatarPreview:"Your new study companion",nickname:"Nickname",avatarLocked:"Your character cannot be changed later.",createPlayer:"Create my character",playerCardLabel:"PLAYER CARD",playerDetails:"My profile",studyLabel:"STUDY ZONE",revisionTitle:"Revision",revisionSub:"GOAL: 期末テスト",available:"Available →",classReview:"Class grammar",comingSoon:"Coming soon",testKanji:"Test 漢字",gameTitle:"MINI GAMES",gameLead:"Enter player mode. Earn XP by taking on challenges.",bossDesc:"20 mixed questions. The big challenge.",bossXp:"Challenge bonus: +15 XP",survivalDesc:"Keep going until your first mistake.",survivalXp:"Streak bonus for correct answers",smartDesc:"Focus on your weakest points.",smartXp:"Unlock after 3 sessions and 30 answers",timedDesc:"10 questions. 5 minutes. Go!",timedXp:"Performance bonus: +15 XP",xpRule:"+8 XP per correct answer · mode bonuses · no hint penalty · 250 XP daily cap.",settingsKicker:"PERSONALIZATION",settingsTitle:"Settings",settingsLead:"Change your language and nickname. Your character stays the same.",languageSetting:"Language",saveSettings:"Save changes",experienceMode:"Site experience",experienceModeDesc:"You can return to the original interface at any time.",personalizedMode:"Personalized experience",personalizedDesc:"Character, progress, rewards and statistics.",classicMode:"Classic mode",classicDesc:"Original interface, without character or gamification.",back:"Back",saved:"Changes saved.",playerDefault:"Player",trainingTitle:"Mini games",trainingLead:"Choose your challenge.",progressTitle:"Progress",profileTitle:"Player profile",profileLead:"Your level, statistics and badges.",badgesLabel:"Achievements and badges",titlesLabel:"Honorary titles",calendarLabel:"Activity calendar",journalLabel:"Training journal",sessionsLabel:"Completed sessions",accuracyLabel:"Overall accuracy",answersLabel:"Answers given",levelLabel:"Level",defaultTitle:"Beginner",classicTrainingDesc:"All 100 questions across eight chapters.",navHome:"Home",navTraining:"Mini games",navProgress:"Progress",navProfile:"Character",smartLocked:"Locked · 3 sessions + 30 answers required"},
vi:{introKicker:"期末テスト · 中級1",introTitle:"Chuẩn bị cho kỳ thi cuối kỳ",introLead:"Trường Nhật ngữ Akamonkai · 中級1",overviewExam:"Akamonkai · 中級1",overviewExamSub:"期末テスト — ôn tập học kỳ",n3Sub:"Ngữ pháp đã học trên lớp",kanjiSub:"漢字 cần biết cho bài thi",themeSub:"Ngữ pháp và từ vựng theo chủ đề",continue:"Tiếp tục",avatarKicker:"TẠO NHÂN VẬT",avatarTitle:"Chọn nhân vật của bạn",avatarLead:"Chọn một nhân vật và đặt biệt danh.",avatarPreview:"Người bạn đồng hành học tập",nickname:"Biệt danh",avatarLocked:"Bạn sẽ không thể đổi nhân vật sau này.",createPlayer:"Tạo nhân vật",playerCardLabel:"HỒ SƠ NGƯỜI CHƠI",playerDetails:"Hồ sơ",studyLabel:"KHU VỰC ÔN TẬP",revisionTitle:"Ôn tập",revisionSub:"MỤC TIÊU: 期末テスト",available:"Có sẵn →",classReview:"Ngữ pháp trên lớp",comingSoon:"Sắp ra mắt",testKanji:"漢字 trong bài thi",gameTitle:"TRÒ CHƠI MINI",gameLead:"Vào chế độ người chơi và kiếm XP qua thử thách.",bossDesc:"20 câu hỏi trộn lẫn. Thử thách lớn.",bossXp:"Thưởng thử thách: +15 XP",survivalDesc:"Tiếp tục cho đến câu sai đầu tiên.",survivalXp:"Thưởng chuỗi trả lời đúng",smartDesc:"Ôn tập những điểm còn yếu.",smartXp:"Mở khóa sau 3 buổi và 30 câu trả lời",timedDesc:"10 câu hỏi. 5 phút. Bắt đầu!",timedXp:"Thưởng thành tích: +15 XP",xpRule:"+8 XP cho mỗi câu đúng · thưởng theo chế độ · không trừ điểm gợi ý · tối đa 250 XP/ngày.",settingsKicker:"CÁ NHÂN HÓA",settingsTitle:"Cài đặt",settingsLead:"Đổi ngôn ngữ và biệt danh. Nhân vật sẽ giữ nguyên.",languageSetting:"Ngôn ngữ",saveSettings:"Lưu thay đổi",experienceMode:"Trải nghiệm trang web",experienceModeDesc:"Bạn có thể quay lại giao diện ban đầu bất cứ lúc nào.",personalizedMode:"Trải nghiệm cá nhân hóa",personalizedDesc:"Nhân vật, tiến độ, phần thưởng và thống kê.",classicMode:"Chế độ cổ điển",classicDesc:"Giao diện ban đầu, không có nhân vật hay trò chơi.",back:"Quay lại",saved:"Đã lưu thay đổi.",playerDefault:"Người chơi",trainingTitle:"Trò chơi mini",trainingLead:"Chọn thử thách.",progressTitle:"Tiến độ",profileTitle:"Hồ sơ nhân vật",profileLead:"Cấp độ, thống kê và huy hiệu.",badgesLabel:"Thành tích và huy hiệu",titlesLabel:"Danh hiệu",calendarLabel:"Lịch hoạt động",journalLabel:"Nhật ký luyện tập",sessionsLabel:"Buổi đã hoàn thành",accuracyLabel:"Tỷ lệ chính xác",answersLabel:"Câu đã trả lời",levelLabel:"Cấp độ",defaultTitle:"Người mới",classicTrainingDesc:"100 câu hỏi thuộc 8 bài.",navHome:"Trang chủ",navTraining:"Trò chơi",navProgress:"Tiến độ",navProfile:"Nhân vật",smartLocked:"Đã khóa · cần 3 buổi và 30 câu trả lời"},
"zh-CN":{introKicker:"期末テスト · 中級1",introTitle:"准备迎接期末考试",introLead:"赤门会日本语学校 · 中級1",overviewExam:"赤门会 · 中級1",overviewExamSub:"期末テスト — 学期复习",n3Sub:"课堂学习的语法",kanjiSub:"考试需要掌握的汉字",themeSub:"主题语法与词汇",continue:"继续",avatarKicker:"创建玩家",avatarTitle:"选择你的角色",avatarLead:"选择一个角色并设置昵称。",avatarPreview:"你的学习伙伴",nickname:"昵称",avatarLocked:"角色创建后不能更换。",createPlayer:"创建角色",playerCardLabel:"玩家资料",playerDetails:"个人资料",studyLabel:"复习区",revisionTitle:"复习内容",revisionSub:"目标：期末テスト",available:"可以开始 →",classReview:"课堂语法复习",comingSoon:"即将开放",testKanji:"考试汉字",gameTitle:"迷你游戏",gameLead:"进入玩家模式，通过挑战获得 XP。",bossDesc:"20 道混合题目，挑战综合实力。",bossXp:"挑战奖励：+15 XP",survivalDesc:"持续答题，直到第一次答错。",survivalXp:"连续答对可获得奖励",smartDesc:"针对薄弱知识点进行练习。",smartXp:"完成 3 次练习并回答 30 题后解锁",timedDesc:"10 道题，5 分钟。开始挑战！",timedXp:"表现奖励：+15 XP",xpRule:"每答对一题 +8 XP · 模式奖励 · 提示不扣分 · 每日最多 250 XP。",settingsKicker:"个性化",settingsTitle:"设置",settingsLead:"更改语言和昵称。角色不会改变。",languageSetting:"语言",saveSettings:"保存",experienceMode:"网站体验",experienceModeDesc:"你可以随时切换回原始界面。",personalizedMode:"个性化体验",personalizedDesc:"角色、进度、奖励和统计。",classicMode:"经典模式",classicDesc:"原始界面，不包含角色和游戏化功能。",back:"返回",saved:"已保存更改。",playerDefault:"玩家",trainingTitle:"迷你游戏",trainingLead:"选择挑战。",progressTitle:"学习进度",profileTitle:"角色资料",profileLead:"等级、统计和徽章。",badgesLabel:"成就与徽章",titlesLabel:"荣誉称号",calendarLabel:"学习日历",journalLabel:"练习记录",sessionsLabel:"已完成练习",accuracyLabel:"总体正确率",answersLabel:"已答题目",levelLabel:"等级",defaultTitle:"新手",classicTrainingDesc:"涵盖八课的100道题。",navHome:"首页",navTraining:"迷你游戏",navProgress:"进度",navProfile:"角色",smartLocked:"未解锁 · 需要 3 次练习和 30 道题"},
"zh-TW":{introKicker:"期末テスト · 中級1",introTitle:"準備迎接期末考試",introLead:"赤門會日本語學校 · 中級1",overviewExam:"赤門會 · 中級1",overviewExamSub:"期末テスト — 學期複習",n3Sub:"課堂學習的文法",kanjiSub:"考試需要掌握的漢字",themeSub:"主題文法與詞彙",continue:"繼續",avatarKicker:"建立玩家",avatarTitle:"選擇你的角色",avatarLead:"選擇一個角色並設定暱稱。",avatarPreview:"你的學習夥伴",nickname:"暱稱",avatarLocked:"角色建立後不能更換。",createPlayer:"建立角色",playerCardLabel:"玩家資料",playerDetails:"個人資料",studyLabel:"複習區",revisionTitle:"複習內容",revisionSub:"目標：期末テスト",available:"可以開始 →",classReview:"課堂文法複習",comingSoon:"即將開放",testKanji:"考試漢字",gameTitle:"迷你遊戲",gameLead:"進入玩家模式，透過挑戰獲得 XP。",bossDesc:"20 道混合題目，挑戰綜合實力。",bossXp:"挑戰獎勵：+15 XP",survivalDesc:"持續作答，直到第一次答錯。",survivalXp:"連續答對可獲得獎勵",smartDesc:"針對較弱的知識點練習。",smartXp:"完成 3 次練習並回答 30 題後解鎖",timedDesc:"10 題，5 分鐘。開始挑戰！",timedXp:"表現獎勵：+15 XP",xpRule:"每答對一題 +8 XP · 模式獎勵 · 提示不扣分 · 每日最多 250 XP。",settingsKicker:"個人化",settingsTitle:"設定",settingsLead:"更改語言和暱稱。角色不會改變。",languageSetting:"語言",saveSettings:"儲存",experienceMode:"網站體驗",experienceModeDesc:"你可以隨時切換回原始介面。",personalizedMode:"個人化體驗",personalizedDesc:"角色、進度、獎勵和統計。",classicMode:"經典模式",classicDesc:"原始介面，不包含角色和遊戲化功能。",back:"返回",saved:"已儲存變更。",playerDefault:"玩家",trainingTitle:"迷你遊戲",trainingLead:"選擇挑戰。",progressTitle:"學習進度",profileTitle:"角色資料",profileLead:"等級、統計和徽章。",badgesLabel:"成就與徽章",titlesLabel:"榮譽稱號",calendarLabel:"學習日曆",journalLabel:"練習紀錄",sessionsLabel:"已完成練習",accuracyLabel:"整體正確率",answersLabel:"已作答題目",levelLabel:"等級",defaultTitle:"新手",classicTrainingDesc:"涵蓋八課的100道題。",navHome:"首頁",navTraining:"迷你遊戲",navProgress:"進度",navProfile:"角色",smartLocked:"未解鎖 · 需要 3 次練習和 30 題"},
ko:{introKicker:"期末テスト · 中級1",introTitle:"학기말 시험을 준비하세요",introLead:"아카몬카이 일본어학교 · 中級1",overviewExam:"아카몬카이 · 中級1",overviewExamSub:"期末テスト — 학기말 복습",n3Sub:"수업에서 배운 문법",kanjiSub:"시험에 필요한 한자",themeSub:"주제별 문법과 어휘",continue:"계속",avatarKicker:"플레이어 만들기",avatarTitle:"캐릭터를 선택하세요",avatarLead:"캐릭터를 고르고 닉네임을 정하세요.",avatarPreview:"나의 학습 파트너",nickname:"닉네임",avatarLocked:"캐릭터는 나중에 변경할 수 없습니다.",createPlayer:"캐릭터 만들기",playerCardLabel:"플레이어 카드",playerDetails:"내 프로필",studyLabel:"학습 구역",revisionTitle:"복습",revisionSub:"목표: 期末テスト",available:"학습 가능 →",classReview:"수업 문법 복습",comingSoon:"준비 중",testKanji:"시험 한자",gameTitle:"미니 게임",gameLead:"플레이어 모드로 도전하고 XP를 획득하세요.",bossDesc:"20개의 혼합 문제로 실력을 시험하세요.",bossXp:"도전 보너스: +15 XP",survivalDesc:"처음 틀릴 때까지 계속하세요.",survivalXp:"정답 연속 보너스",smartDesc:"취약한 문법을 집중 복습하세요.",smartXp:"3회 학습 및 30문제 후 잠금 해제",timedDesc:"10문제, 5분. 도전하세요!",timedXp:"성적 보너스: +15 XP",xpRule:"정답 1개당 +8 XP · 모드 보너스 · 힌트 감점 없음 · 하루 최대 250 XP.",settingsKicker:"개인 설정",settingsTitle:"설정",settingsLead:"언어와 닉네임을 변경하세요. 캐릭터는 그대로 유지됩니다.",languageSetting:"언어",saveSettings:"저장",experienceMode:"사이트 모드",experienceModeDesc:"언제든 원래 인터페이스로 돌아갈 수 있습니다.",personalizedMode:"개인화 모드",personalizedDesc:"캐릭터, 진행 상황, 보상 및 통계.",classicMode:"클래식 모드",classicDesc:"캐릭터와 게임화 기능이 없는 기존 인터페이스.",back:"뒤로",saved:"변경 사항을 저장했습니다.",playerDefault:"플레이어",trainingTitle:"미니 게임",trainingLead:"도전을 선택하세요.",progressTitle:"진행 상황",profileTitle:"캐릭터 프로필",profileLead:"레벨, 통계 및 배지.",badgesLabel:"업적 및 배지",titlesLabel:"명예 칭호",calendarLabel:"활동 달력",journalLabel:"학습 기록",sessionsLabel:"완료한 학습",accuracyLabel:"전체 정답률",answersLabel:"답변한 문제",levelLabel:"레벨",defaultTitle:"초보자",classicTrainingDesc:"8개 단원의 100문제.",navHome:"홈",navTraining:"미니 게임",navProgress:"진행",navProfile:"캐릭터",smartLocked:"잠김 · 3회 학습 및 30문제 필요"},
es:{introKicker:"期末テスト · 中級1",introTitle:"Prepárate para el examen de fin de semestre",introLead:"Escuela de japonés Akamonkai · 中級1",overviewExam:"Akamonkai · 中級1",overviewExamSub:"期末テスト — repaso del semestre",n3Sub:"Gramática vista en clase",kanjiSub:"漢字 necesarios para el examen",themeSub:"Gramática y vocabulario por temas",continue:"Continuar",avatarKicker:"CREAR JUGADOR",avatarTitle:"Elige tu personaje",avatarLead:"Elige un personaje y ponle un apodo.",avatarPreview:"Tu compañero de estudio",nickname:"Apodo",avatarLocked:"No podrás cambiar el personaje más adelante.",createPlayer:"Crear personaje",playerCardLabel:"FICHA DEL JUGADOR",playerDetails:"Mi ficha",studyLabel:"ZONA DE ESTUDIO",revisionTitle:"Repaso",revisionSub:"OBJETIVO: 期末テスト",available:"Disponible →",classReview:"Gramática de clase",comingSoon:"Próximamente",testKanji:"漢字 del examen",gameTitle:"MINIJUEGOS",gameLead:"Entra en modo jugador y gana XP superando desafíos.",bossDesc:"20 preguntas mezcladas. El gran desafío.",bossXp:"Bonus del desafío: +15 XP",survivalDesc:"Continúa hasta tu primer error.",survivalXp:"Bonus por racha de aciertos",smartDesc:"Practica tus puntos débiles.",smartXp:"Se desbloquea tras 3 sesiones y 30 respuestas",timedDesc:"10 preguntas. 5 minutos. ¡Adelante!",timedXp:"Bonus de rendimiento: +15 XP",xpRule:"+8 XP por respuesta correcta · bonus por modo · sin penalización por pistas · máximo 250 XP al día.",settingsKicker:"PERSONALIZACIÓN",settingsTitle:"Ajustes",settingsLead:"Cambia el idioma y el apodo. Tu personaje no cambiará.",languageSetting:"Idioma",saveSettings:"Guardar",experienceMode:"Experiencia del sitio",experienceModeDesc:"Puedes volver a la interfaz original cuando quieras.",personalizedMode:"Experiencia personalizada",personalizedDesc:"Personaje, progreso, recompensas y estadísticas.",classicMode:"Modo clásico",classicDesc:"Interfaz original, sin personaje ni gamificación.",back:"Volver",saved:"Cambios guardados.",playerDefault:"Jugador",trainingTitle:"Minijuegos",trainingLead:"Elige tu desafío.",progressTitle:"Progreso",profileTitle:"Ficha del personaje",profileLead:"Tu nivel, estadísticas y medallas.",badgesLabel:"Logros y medallas",titlesLabel:"Títulos honoríficos",calendarLabel:"Calendario de actividad",journalLabel:"Diario de estudio",sessionsLabel:"Sesiones completadas",accuracyLabel:"Acierto global",answersLabel:"Respuestas dadas",levelLabel:"Nivel",defaultTitle:"Principiante",classicTrainingDesc:"Las 100 preguntas de los ocho capítulos.",navHome:"Inicio",navTraining:"Minijuegos",navProgress:"Progreso",navProfile:"Personaje",smartLocked:"Bloqueado · se requieren 3 sesiones y 30 respuestas"},
it:{introKicker:"期末テスト · 中級1",introTitle:"Preparati per l'esame di fine semestre",introLead:"Scuola di lingua giapponese Akamonkai · 中級1",overviewExam:"Akamonkai · 中級1",overviewExamSub:"期末テスト — ripasso del semestre",n3Sub:"Grammatica studiata a lezione",kanjiSub:"漢字 da conoscere per l'esame",themeSub:"Grammatica e vocaboli per tema",continue:"Continua",avatarKicker:"CREA IL GIOCATORE",avatarTitle:"Scegli il tuo personaggio",avatarLead:"Scegli un personaggio e dagli un nickname.",avatarPreview:"Il tuo compagno di studio",nickname:"Nickname",avatarLocked:"Non potrai cambiare personaggio in seguito.",createPlayer:"Crea personaggio",playerCardLabel:"SCHEDA GIOCATORE",playerDetails:"La mia scheda",studyLabel:"AREA DI STUDIO",revisionTitle:"Ripasso",revisionSub:"OBIETTIVO: 期末テスト",available:"Disponibile →",classReview:"Grammatica studiata in classe",comingSoon:"In arrivo",testKanji:"漢字 dell'esame",gameTitle:"MINI-GIOCHI",gameLead:"Entra in modalità giocatore e guadagna XP superando le sfide.",bossDesc:"20 domande miste. La grande sfida.",bossXp:"Bonus sfida: +15 XP",survivalDesc:"Continua fino al primo errore.",survivalXp:"Bonus per la serie di risposte corrette",smartDesc:"Esercitati sui tuoi punti deboli.",smartXp:"Si sblocca dopo 3 sessioni e 30 risposte",timedDesc:"10 domande. 5 minuti. Si parte!",timedXp:"Bonus prestazione: +15 XP",xpRule:"+8 XP per ogni risposta corretta · bonus modalità · nessuna penalità per gli aiuti · massimo 250 XP al giorno.",settingsKicker:"PERSONALIZZAZIONE",settingsTitle:"Impostazioni",settingsLead:"Cambia lingua e nickname. Il personaggio resterà lo stesso.",languageSetting:"Lingua",saveSettings:"Salva",experienceMode:"Esperienza del sito",experienceModeDesc:"Puoi tornare all'interfaccia originale in qualsiasi momento.",personalizedMode:"Esperienza personalizzata",personalizedDesc:"Personaggio, progressi, premi e statistiche.",classicMode:"Modalità classica",classicDesc:"Interfaccia originale, senza personaggio né gamification.",back:"Indietro",saved:"Modifiche salvate.",playerDefault:"Giocatore",trainingTitle:"Mini-giochi",trainingLead:"Scegli la tua sfida.",progressTitle:"Progressi",profileTitle:"Scheda personaggio",profileLead:"Livello, statistiche e medaglie.",badgesLabel:"Obiettivi e distintivi",titlesLabel:"Titoli onorifici",calendarLabel:"Calendario attività",journalLabel:"Diario di studio",sessionsLabel:"Sessioni completate",accuracyLabel:"Precisione complessiva",answersLabel:"Risposte date",levelLabel:"Livello",defaultTitle:"Principiante",classicTrainingDesc:"Le 100 domande degli otto capitoli.",navHome:"Home",navTraining:"Mini-giochi",navProgress:"Progressi",navProfile:"Personaggio",smartLocked:"Bloccato · servono 3 sessioni e 30 risposte"},
ne:{introKicker:"期末テスト · 中級1",introTitle:"अन्तिम परीक्षाको तयारी गर्नुहोस्",introLead:"अकामोनकाइ जापानी भाषा विद्यालय · 中級1",overviewExam:"अकामोनकाइ · 中級1",overviewExamSub:"期末テスト — सेमेस्टर दोहोर्‍याउने",n3Sub:"कक्षामा सिकेको व्याकरण",kanjiSub:"परीक्षाका लागि आवश्यक 漢字",themeSub:"विषयअनुसार व्याकरण र शब्दावली",continue:"अगाडि बढ्नुहोस्",avatarKicker:"खेलाडी बनाउनुहोस्",avatarTitle:"आफ्नो पात्र छान्नुहोस्",avatarLead:"एउटा पात्र छानेर उपनाम राख्नुहोस्।",avatarPreview:"तपाईंको अध्ययन साथी",nickname:"उपनाम",avatarLocked:"पछि पात्र परिवर्तन गर्न मिल्दैन।",createPlayer:"पात्र बनाउनुहोस्",playerCardLabel:"खेलाडी प्रोफाइल",playerDetails:"मेरो प्रोफाइल",studyLabel:"अध्ययन क्षेत्र",revisionTitle:"पुनरावृत्ति",revisionSub:"लक्ष्य: 期末テスト",available:"उपलब्ध →",classReview:"कक्षाको व्याकरण",comingSoon:"चाँडै आउँदैछ",testKanji:"परीक्षाका 漢字",gameTitle:"मिनी खेलहरू",gameLead:"खेलाडी मोडमा जानुहोस् र चुनौती पूरा गरेर XP कमाउनुहोस्।",bossDesc:"२० मिश्रित प्रश्न। ठूलो चुनौती।",bossXp:"चुनौती बोनस: +15 XP",survivalDesc:"पहिलो गल्ती नभएसम्म जारी राख्नुहोस्।",survivalXp:"सही उत्तरको शृङ्खलामा बोनस",smartDesc:"कमजोर विषयमा अभ्यास गर्नुहोस्।",smartXp:"३ सत्र र ३० उत्तरपछि खुल्छ",timedDesc:"१० प्रश्न। ५ मिनेट। सुरु गर्नुहोस्!",timedXp:"प्रदर्शन बोनस: +15 XP",xpRule:"प्रत्येक सही उत्तरमा +8 XP · मोड बोनस · संकेत प्रयोगमा कटौती छैन · दैनिक अधिकतम 250 XP।",settingsKicker:"व्यक्तिगत सेटिङ",settingsTitle:"सेटिङ",settingsLead:"भाषा र उपनाम बदल्नुहोस्। पात्र उस्तै रहनेछ।",languageSetting:"भाषा",saveSettings:"सुरक्षित गर्नुहोस्",experienceMode:"वेबसाइट अनुभव",experienceModeDesc:"जुनसुकै बेला पुरानो इन्टरफेसमा फर्कन सक्नुहुन्छ।",personalizedMode:"व्यक्तिगत अनुभव",personalizedDesc:"पात्र, प्रगति, पुरस्कार र तथ्याङ्क।",classicMode:"क्लासिक मोड",classicDesc:"पात्र र गेमिफिकेसन बिनाको पुरानो इन्टरफेस।",back:"फर्कनुहोस्",saved:"परिवर्तन सुरक्षित भयो।",playerDefault:"खेलाडी",trainingTitle:"मिनी खेल",trainingLead:"चुनौती छान्नुहोस्।",progressTitle:"प्रगति",profileTitle:"पात्र प्रोफाइल",profileLead:"तपाईंको स्तर, तथ्याङ्क र ब्याज।",badgesLabel:"उपलब्धि र ब्याज",titlesLabel:"सम्मानजनक उपाधि",calendarLabel:"गतिविधि पात्रो",journalLabel:"अध्ययन डायरी",sessionsLabel:"पूरा भएका सत्र",accuracyLabel:"समग्र शुद्धता",answersLabel:"दिइएका उत्तर",levelLabel:"स्तर",defaultTitle:"शुरुआती",classicTrainingDesc:"८ पाठका १०० प्रश्न।",navHome:"गृह",navTraining:"मिनी खेल",navProgress:"प्रगति",navProfile:"पात्र",smartLocked:"लक गरिएको · ३ सत्र र ३० उत्तर आवश्यक"},
my:{introKicker:"期末テスト · 中級1",introTitle:"စာသင်နှစ်ဝက်ဆုံး စာမေးပွဲအတွက် ပြင်ဆင်ပါ",introLead:"အကာမွန်ကိုင် ဂျပန်ဘာသာကျောင်း · 中級1",overviewExam:"အကာမွန်ကိုင် · 中級1",overviewExamSub:"期末テスト — သင်ခန်းစာပြန်လည်လေ့လာခြင်း",n3Sub:"အတန်းတွင် သင်ယူခဲ့သော သဒ္ဒါ",kanjiSub:"စာမေးပွဲအတွက် လိုအပ်သော 漢字",themeSub:"ခေါင်းစဉ်အလိုက် သဒ္ဒါနှင့် ဝေါဟာရ",continue:"ဆက်လုပ်ရန်",avatarKicker:"ကစားသမားဖန်တီးရန်",avatarTitle:"ဇာတ်ကောင်ရွေးပါ",avatarLead:"ဇာတ်ကောင်တစ်ခုရွေးပြီး အမည်ပြောင်ပေးပါ။",avatarPreview:"သင်၏လေ့လာရေးအဖော်",nickname:"အမည်ပြောင်",avatarLocked:"နောက်ပိုင်းတွင် ဇာတ်ကောင်ကို မပြောင်းနိုင်ပါ။",createPlayer:"ဇာတ်ကောင်ဖန်တီးရန်",playerCardLabel:"ကစားသမားကတ်",playerDetails:"ကိုယ်ရေးအချက်အလက်",studyLabel:"လေ့လာရေးနေရာ",revisionTitle:"ပြန်လည်လေ့လာရန်",revisionSub:"ရည်မှန်းချက်: 期末テスト",available:"ရနိုင်သည် →",classReview:"အတန်းသဒ္ဒါ",comingSoon:"မကြာမီ",testKanji:"စာမေးပွဲ 漢字",gameTitle:"မီနီဂိမ်းများ",gameLead:"ကစားသမားမုဒ်သို့ဝင်ပြီး စိန်ခေါ်မှုများမှ XP ရယူပါ။",bossDesc:"ရောနှောထားသော မေးခွန်း ၂၀။ အဓိကစိန်ခေါ်မှု။",bossXp:"စိန်ခေါ်မှုဆု: +15 XP",survivalDesc:"ပထမဆုံးမှားသည့်အထိ ဆက်ဖြေပါ။",survivalXp:"အဖြေမှန်ဆက်တိုက်အတွက် ဆု",smartDesc:"အားနည်းသောအပိုင်းများကို လေ့ကျင့်ပါ။",smartXp:"သင်ခန်းစာ ၃ ကြိမ်နှင့် အဖြေ ၃၀ ပြီးလျှင် ဖွင့်မည်",timedDesc:"မေးခွန်း ၁၀ ခု။ ၅ မိနစ်။ စလိုက်ပါ!",timedXp:"စွမ်းဆောင်ရည်ဆု: +15 XP",xpRule:"အဖြေမှန်တစ်ခုလျှင် +8 XP · မုဒ်ဆု · အကူအညီသုံးလျှင် အမှတ်မလျှော့ · တစ်နေ့အများဆုံး 250 XP။",settingsKicker:"ကိုယ်ပိုင်ပြင်ဆင်မှု",settingsTitle:"ဆက်တင်များ",settingsLead:"ဘာသာစကားနှင့် အမည်ပြောင်ကို ပြောင်းနိုင်သည်။ ဇာတ်ကောင်က မပြောင်းပါ။",languageSetting:"ဘာသာစကား",saveSettings:"သိမ်းရန်",experienceMode:"ဝဘ်ဆိုက်ပုံစံ",experienceModeDesc:"မူရင်းမျက်နှာပြင်သို့ အချိန်မရွေး ပြန်နိုင်သည်။",personalizedMode:"ကိုယ်ပိုင်ပုံစံ",personalizedDesc:"ဇာတ်ကောင်၊ တိုးတက်မှု၊ ဆုများနှင့် စာရင်းအင်းများ။",classicMode:"ရိုးရိုးမုဒ်",classicDesc:"ဇာတ်ကောင်နှင့် ဂိမ်းစနစ်မပါသော မူရင်းမျက်နှာပြင်။",back:"နောက်သို့",saved:"ပြောင်းလဲမှုများ သိမ်းပြီးပါပြီ။",playerDefault:"ကစားသမား",trainingTitle:"မီနီဂိမ်းများ",trainingLead:"စိန်ခေါ်မှုကို ရွေးပါ။",progressTitle:"တိုးတက်မှု",profileTitle:"ဇာတ်ကောင်အချက်အလက်",profileLead:"အဆင့်၊ စာရင်းအင်းနှင့် တံဆိပ်များ။",badgesLabel:"အောင်မြင်မှုနှင့် တံဆိပ်များ",titlesLabel:"ဂုဏ်ထူးဆောင်ခေါင်းစဉ်များ",calendarLabel:"လှုပ်ရှားမှု ပြက္ခဒိန်",journalLabel:"လေ့ကျင့်မှုမှတ်တမ်း",sessionsLabel:"ပြီးဆုံးသော အကြိမ်များ",accuracyLabel:"စုစုပေါင်း မှန်ကန်မှု",answersLabel:"ဖြေဆိုထားသော မေးခွန်းများ",levelLabel:"အဆင့်",defaultTitle:"အစပြုသူ",classicTrainingDesc:"သင်ခန်းစာ ၈ ခုမှ မေးခွန်း ၁၀၀။",navHome:"ပင်မ",navTraining:"ဂိမ်းများ",navProgress:"တိုးတက်မှု",navProfile:"ဇာတ်ကောင်",smartLocked:"ပိတ်ထားသည် · လေ့ကျင့်မှု ၃ ကြိမ်နှင့် အဖြေ ၃၀ လိုအပ်"},
be:{introKicker:"期末テスト · 中級1",introTitle:"Падрыхтуйся да семестравага экзамену",introLead:"Моўная школа Akamonkai · 中級1",overviewExam:"Akamonkai · 中級1",overviewExamSub:"期末テスト — паўтарэнне за семестр",n3Sub:"Граматыка з заняткаў",kanjiSub:"漢字, патрэбныя для тэсту",themeSub:"Граматыка і лексіка па тэмах",continue:"Працягнуць",avatarKicker:"СТВАРЭННЕ ГУЛЬЦА",avatarTitle:"Выберы свайго персанажа",avatarLead:"Выберы персанажа і прыдумай яму мянушку.",avatarPreview:"Твой напарнік у вучобе",nickname:"Мянушка",avatarLocked:"Пазней змяніць персанажа будзе нельга.",createPlayer:"Стварыць персанажа",playerCardLabel:"КАРТКА ГУЛЬЦА",playerDetails:"Мая картка",studyLabel:"ЗОНА НАВУЧАННЯ",revisionTitle:"Паўтарэнне",revisionSub:"МЭТА: 期末テスト",available:"Даступна →",classReview:"Граматыка з заняткаў",comingSoon:"Хутка",testKanji:"漢字 для тэсту",gameTitle:"МІНІ-ГУЛЬНІ",gameLead:"Пераходзь у рэжым гульца і атрымлівай XP за выкананне задач.",bossDesc:"20 змешаных пытанняў. Вялікі выклік.",bossXp:"Бонус за выклік: +15 XP",survivalDesc:"Працягвай, пакуль не памылішся ўпершыню.",survivalXp:"Бонус за серыю правільных адказаў",smartDesc:"Працуй над сваімі слабымі месцамі.",smartXp:"Адкрыецца пасля 3 сесій і 30 адказаў",timedDesc:"10 пытанняў. 5 хвілін. Наперад!",timedXp:"Бонус за вынік: +15 XP",xpRule:"+8 XP за кожны правільны адказ · бонусы рэжымаў · падказкі не зніжаюць XP · максімум 250 XP у дзень.",settingsKicker:"ПЕРСАНАЛІЗАЦЫЯ",settingsTitle:"Налады",settingsLead:"Змяняй мову і мянушку. Персанаж застанецца ранейшым.",languageSetting:"Мова",saveSettings:"Захаваць",experienceMode:"Рэжым сайта",experienceModeDesc:"Ты можаш у любы час вярнуцца да арыгінальнага інтэрфейсу.",personalizedMode:"Персаналізаваны рэжым",personalizedDesc:"Персанаж, прагрэс, узнагароды і статыстыка.",classicMode:"Класічны рэжым",classicDesc:"Арыгінальны інтэрфейс без персанажа і гульнявых элементаў.",back:"Назад",saved:"Змены захаваны.",playerDefault:"Гулец",trainingTitle:"Міні-гульні",trainingLead:"Выберы выклік.",progressTitle:"Прагрэс",profileTitle:"Картка персанажа",profileLead:"Твой узровень, статыстыка і значкі.",badgesLabel:"Дасягненні і значкі",titlesLabel:"Ганаровыя тытулы",calendarLabel:"Каляндар актыўнасці",journalLabel:"Журнал навучання",sessionsLabel:"Завершаныя сесіі",accuracyLabel:"Агульная дакладнасць",answersLabel:"Адказы",levelLabel:"Узровень",defaultTitle:"Пачатковец",classicTrainingDesc:"Усе 100 пытанняў з васьмі раздзелаў.",navHome:"Галоўная",navTraining:"Міні-гульні",navProgress:"Прагрэс",navProfile:"Персанаж",smartLocked:"Заблакавана · патрэбны 3 сесіі і 30 адказаў"}
};
function copy(){return D[state.lang]||D.en;}
function tr(key){return copy()[key]||D.en[key]||key;}
 const FLAG_CODES={"vi":"vn","zh-CN":"cn","zh-TW":"tw","ko":"kr","es":"cl","it":"it","ne":"np","my":"mm","fr":"fr","en":"gb","be":"by"};
 function updateLanguageFlag(code){
  const flag=$("settings-language-flag");if(!flag)return;
  flag.src="https://flagcdn.com/w40/"+(FLAG_CODES[code]||"fr")+".png";
  flag.alt=(NAMES[code]||code)+" flag";
 }
function applyOnboardingTranslations(){
 const dict=copy();
 document.querySelectorAll("[data-onboarding]").forEach(el=>{const key=el.dataset.onboarding;if(dict[key])el.textContent=dict[key];});
 const greeting=$("dashboard-greeting");if(greeting)greeting.textContent=player.name||tr("playerDefault");
 const smart=$("dashboard-smart-status");if(smart)smart.textContent=smartUnlocked()?tr("smartDesc"):tr("smartLocked");
 const title=$("training-heading");if(title)title.textContent=tr("trainingTitle");
 const intro=$("training-intro");if(intro)intro.textContent=tr("trainingLead");
 const progress=$("progress-heading");if(progress)progress.textContent=tr("progressTitle");
 const profile=$("profile-heading");if(profile)profile.textContent=tr("profileTitle");
 const profileIntro=$("profile-intro");if(profileIntro)profileIntro.textContent=tr("profileLead");
 const nav=document.querySelectorAll("#mobile-nav button small");
 const sessionsLabels={fr:"Sessions",en:"Sessions",vi:"Lịch sử","zh-CN":"记录","zh-TW":"紀錄",ko:"기록",es:"Sesiones",it:"Sessioni",ne:"सत्रहरू",my:"မှတ်တမ်း",be:"Сесіі"};
 [tr("navHome"),tr("navTraining"),sessionsLabels[state.lang]||"Sessions",tr("navProgress"),tr("navProfile")].forEach((v,i)=>{if(nav[i])nav[i].textContent=v;});
 const gear=$("settings-open");if(gear){gear.setAttribute("aria-label",tr("settingsTitle"));gear.title=tr("settingsTitle");}
 document.documentElement.lang=state.lang==="es"?"es-CL":state.lang;
 const active=document.querySelector(".screen.active");document.body.classList.toggle("onboarding-flow",!!active&&active.id.startsWith("screen-onboarding-"));
 const dashLevel=$("dashboard-level");if(dashLevel)dashLevel.textContent=tr("levelLabel")+" "+playerLevel().level;
 const profileLevel=$("profile-level");if(profileLevel)profileLevel.textContent=tr("levelLabel")+" "+playerLevel().level;
 const profileTitle=$("profile-title");if(profileTitle&&player.title==="Débutant")profileTitle.textContent=tr("defaultTitle");
 const progressHeadings=document.querySelectorAll("#screen-progress .progress-panel h2");if(progressHeadings[0])progressHeadings[0].textContent=tr("calendarLabel");if(progressHeadings[1])progressHeadings[1].textContent=tr("journalLabel");
 const profileHeadings=document.querySelectorAll("#screen-profile .progress-panel h2");if(profileHeadings[1])profileHeadings[1].textContent=tr("badgesLabel");if(profileHeadings[2])profileHeadings[2].textContent=tr("titlesLabel");
 const stats=document.querySelectorAll("#progress-overview .progress-stats article small");[tr("sessionsLabel"),tr("accuracyLabel"),tr("answersLabel")].forEach((v,i)=>{if(stats[i])stats[i].textContent=v;});
 const smartGame=document.querySelector('.game-card[data-mode="smart"]');if(smartGame)smartGame.disabled=false;
 const modeCards=document.querySelectorAll(".mode-card");const modeTexts={classic:[tr("revisionTitle"),tr("classicTrainingDesc")],boss:["Boss",tr("bossDesc")],survival:["Survival",tr("survivalDesc")],smart:["Smart Review",smartUnlocked()?tr("smartDesc"):tr("smartLocked")],timed:["Time Attack",tr("timedDesc")]};
 modeCards.forEach(card=>{const data=modeTexts[card.dataset.mode];if(!data)return;const strong=card.querySelector("strong"),small=card.querySelector("small");if(strong)strong.textContent=data[0];if(small)small.textContent=data[1];});
}
window.applyOnboardingTranslations=applyOnboardingTranslations;
function buildLanguageOptions(){
 const grid=$("onboarding-language-grid"),select=$("settings-language-select");
 const flag=code=>'<img class="lang-flag" src="https://flagcdn.com/w40/'+(FLAG_CODES[code]||"fr")+'.png" alt="'+(NAMES[code]||code)+' flag" loading="lazy">';
 if(grid)grid.innerHTML=LANGS.map(code=>'<button class="language-choice" type="button" data-onboarding-lang="'+code+'"><span>'+flag(code)+'</span><strong>'+NAMES[code]+'</strong><b>→</b></button>').join("");
 if(select)select.innerHTML=LANGS.map(code=>'<option value="'+code+'">'+NAMES[code]+'</option>').join("");
  updateLanguageFlag(select?.value||state.lang);
}
function renderAvatarCatalog(){
 const host=$("avatar-catalog");if(!host)return;
 host.innerHTML=AVATARS.map(item=>'<button type="button" class="avatar-choice" data-avatar-id="'+item.id+'" aria-pressed="false"><span class="avatar-choice-art tone-'+item.tone+'">'+item.emoji+'</span><small>'+item.name+'</small></button>').join("");
}
function selectAvatar(id){
 const item=AVATARS.find(x=>x.id===Number(id));if(!item)return;
 document.querySelectorAll(".avatar-choice").forEach(el=>{const selected=Number(el.dataset.avatarId)===item.id;el.classList.toggle("selected",selected);el.setAttribute("aria-pressed",String(selected));});
 const preview=$("avatar-preview");if(preview)preview.innerHTML='<span class="avatar-emoji">'+item.emoji+'</span>';
 const name=$("avatar-preview-name");if(name)name.textContent=$("onboarding-name").value.trim()||tr("playerDefault");
 const confirm=$("avatar-create-confirm");if(confirm)confirm.disabled=false;
 window.selectedAvatarId=item.id;
}
function renderSettingsValues(){
 const select=$("settings-language-select"),name=$("settings-name-input");
 if(select)select.value=localStorage.getItem(LANGUAGE_PREF_KEY)||state.lang;
  updateLanguageFlag(select?.value||state.lang);
 if(name)name.value=player.name||"";
}
function chooseLanguage(code){
 if(!LANGS.includes(code))return;
 state.lang=code;try{localStorage.setItem(LANGUAGE_PREF_KEY,code);}catch(e){}
 $("language-select").value=code;translateUi();applyOnboardingTranslations();trackAnalytics("language_select",{language:code});savesUseJapanese=false;renderSaves();
 screen(player.setupComplete?"dashboard":"onboarding-intro");
}
document.addEventListener("click",event=>{
 const lang=event.target.closest("[data-onboarding-lang]");if(lang){chooseLanguage(lang.dataset.onboardingLang);return;}
 const avatar=event.target.closest("[data-avatar-id]");if(avatar){selectAvatar(avatar.dataset.avatarId);return;}
 const game=event.target.closest(".game-card[data-mode]");if(game){const mode=game.dataset.mode;if(mode==="smart"&&!smartUnlocked())return;startSelectedMode(mode);return;}
});
$("language-open").addEventListener("click",()=>{$("onboarding-language-grid").classList.toggle("hidden");$("language-open").classList.toggle("opened");});
$("onboarding-intro-next").addEventListener("click",()=>{renderAvatarCatalog();selectAvatar(window.selectedAvatarId??4);screen("onboarding-avatar");});
$("onboarding-name").addEventListener("input",()=>{const name=$("onboarding-name").value.trim()||tr("playerDefault");$("avatar-preview-name").textContent=name;});
$("avatar-create-confirm").addEventListener("click",()=>{
 if(!Number.isInteger(window.selectedAvatarId))return;
 const name=$("onboarding-name").value.trim().slice(0,18)||tr("playerDefault");
 player.name=name;player.avatarId=window.selectedAvatarId;player.setupComplete=true;savePlayer();renderDashboard();screen("dashboard");
});
$("dashboard-profile-btn").addEventListener("click",()=>screen("profile"));
$("settings-language-select").addEventListener("change",event=>{
 const code=event.target.value;if(!LANGS.includes(code))return;
  updateLanguageFlag(code);
 state.lang=code;try{localStorage.setItem(LANGUAGE_PREF_KEY,code);}catch(e){}
 $("language-select").value=code;translateUi();applyOnboardingTranslations();renderSettingsValues();trackAnalytics("language_select",{language:code});
});
$("settings-save-profile").addEventListener("click",()=>{
 const input=$("settings-name-input"),name=(input.value.trim()||tr("playerDefault")).slice(0,18);
 player.name=name;savePlayer();renderDashboard();applyOnboardingTranslations();
 const button=$("settings-save-profile"),original=button.textContent;button.textContent=tr("saved");setTimeout(()=>{button.textContent=tr("saveSettings");},1800);
});
const oldProfileEdit=$("avatar-edit-toggle");if(oldProfileEdit)oldProfileEdit.classList.add("hidden");
buildLanguageOptions();
$("settings-open").addEventListener("click",renderSettingsValues);
if(localStorage.getItem(LANGUAGE_PREF_KEY)&&LANGS.includes(localStorage.getItem(LANGUAGE_PREF_KEY)))state.lang=localStorage.getItem(LANGUAGE_PREF_KEY);
else state.lang="fr";
translateUi();applyOnboardingTranslations();renderSettingsValues();updateAvatar();
const firstScreen=!localStorage.getItem(LANGUAGE_PREF_KEY)?"onboarding-language":(!player.setupComplete?"onboarding-intro":"dashboard");
screen(firstScreen);

function achievementList(){
 const done=completedSessions(),total=done.reduce((n,s)=>n+Object.keys(s.answers||{}).length,0),correct=done.reduce((n,s)=>n+(s.result?.score||0),0);
 const modes=new Set(done.map(s=>s.mode)),chapters=new Set(done.flatMap(s=>(s.result?.chapters||[]).filter(c=>c.answered>0).map(c=>c.ch)));
 const streakDays=new Set(done.map(s=>localDateKey(new Date(s.createdAt||s.updatedAt||Date.now()))));
 const streak=(()=>{let n=0,d=new Date();while(streakDays.has(localDateKey(d))){n++;d.setDate(d.getDate()-1);}return n;})();
 const perfect=done.filter(s=>s.result?.score===Object.keys(s.answers||{}).length&&Object.keys(s.answers||{}).length>=10).length;
 const xp=Number(player.xp||0), level=playerLevel().level;
 const countMode=m=>done.filter(s=>s.mode===m).length;
 const specs=[
 ["first","Premier pas","Terminer 1 session",done.length>=1,"✦"],
 ["three","Routine installée","Terminer 3 sessions",done.length>=3,"日"],
 ["five","Habitude solide","Terminer 5 sessions",done.length>=5,"🌱"],
 ["ten","Dix séances","Terminer 10 sessions",done.length>=10,"🏅"],
 ["twenty","Persévérance","Terminer 20 sessions",done.length>=20,"🏆"],
 ["hundred","Centenaire","Répondre à 100 questions",total>=100,"百"],
 ["threehundred","Mémoire active","Répondre à 300 questions",total>=300,"📚"],
 ["fivehundred","Vétéran","Répondre à 500 questions",total>=500,"盾"],
 ["thousand","Bibliothèque vivante","Répondre à 1 000 questions",total>=1000,"📖"],
 ["accuracy100","Cent bonnes réponses","Cumuler 100 bonnes réponses",correct>=100,"◎"],
 ["accuracy300","Précision confirmée","Cumuler 300 bonnes réponses",correct>=300,"🎯"],
 ["perfect1","Sans faute","Au moins 10 réponses comptabilisées, toutes justes, sans question passée",perfect>=1,"★"],
 ["perfect5","Perfectionniste","Réussir 5 sessions parfaites",perfect>=5,"💎"],
 ["chapters4","Demi-parcours","Travailler 4 chapitres différents",chapters.size>=4,"🧭"],
 ["chapters8","Explorateur","Travailler les 8 chapitres",chapters.size>=8,"🗺️"],
 ["boss1","Premier Boss","Terminer 1 Boss",countMode("boss")>=1,"♛"],
 ["boss5","Briseur de Boss","Terminer 5 Boss",countMode("boss")>=5,"⚔️"],
 ["survival1","Survivant","Terminer 1 Survival",countMode("survival")>=1,"∞"],
 ["survival5","Inarrêtable","Terminer 5 Survival",countMode("survival")>=5,"🔥"],
 ["smart1","Esprit stratégique","Terminer 1 Smart Review",countMode("smart")>=1,"◎"],
 ["smart5","Analyste","Terminer 5 Smart Review",countMode("smart")>=5,"🧠"],
 ["timed1","Contre-la-montre","Terminer 1 Time Attack",countMode("timed")>=1,"⏱️"],
 ["timed5","Éclair","Terminer 5 Time Attack",countMode("timed")>=5,"⚡"],
 ["arcade","Joueur complet","Terminer chacun des 4 mini-jeux",["boss","survival","smart","timed"].every(m=>modes.has(m)),"🎮"],
 ["streak3","Série de 3 jours","Étudier 3 jours consécutifs",streak>=3,"🔥"],
 ["streak7","Série de 7 jours","Étudier 7 jours consécutifs",streak>=7,"🌟"],
 ["streak14","Discipline de fer","Étudier 14 jours consécutifs",streak>=14,"🛡️"],
 ["xp500","Collectionneur d'XP","Gagner 500 XP",xp>=500,"✨"],
 ["xp1500","Réserve d'énergie","Gagner 1 500 XP",xp>=1500,"🔋"],
 ["level2","Premier palier","Atteindre le niveau 2",level>=2,"⬆️"],
  ["level3","En route","Atteindre le niveau 3",level>=3,"🌱"],
  ["level5","En progression","Atteindre le niveau 5",level>=5,"🏅"],
  ["level7","Régulier","Atteindre le niveau 7",level>=7,"⭐"],
  ["level10","Niveau 10","Atteindre le niveau 10",level>=10,"👑"],
  ["level15","Niveau 15","Atteindre le niveau 15",level>=15,"💎"],
  ["level20","Niveau 20","Atteindre le niveau 20",level>=20,"🏆"],
 ["twentyfive","Assidu","Répondre à 25 questions dans une session",done.some(s=>Object.keys(s.answers||{}).length>=25),"📅"],
 ["fivehundredxp","Premier cap XP","Gagner 2 500 XP",xp>=2500,"💠"],
 ["boss10","Maître du Boss","Terminer 10 Boss",countMode("boss")>=10,"♜"],
 ["survival10","Dernier debout","Terminer 10 Survival",countMode("survival")>=10,"🧱"],
 ["smart10","Esprit affûté","Terminer 10 Smart Review",countMode("smart")>=10,"🔎"],
 ["timed10","Chronométreur","Terminer 10 Time Attack",countMode("timed")>=10,"⌛"],
 ["perfect10","Précision absolue","Réussir 10 sessions parfaites",perfect>=10,"💯"],
 ["chapters100","Chapitre maîtrisé","Atteindre 100 % sur un chapitre",done.some(s=>(s.result?.chapters||[]).some(c=>c.answered>0&&c.correct===c.answered)),"📗"],
 ["sessions50","Grand parcours","Terminer 50 sessions",done.length>=50,"🏵️"]
 ];
 return specs.map(([id,name,desc,ok,icon])=>({id,name,desc,ok,icon}));
}
function honoraryTitles(){
 const done=completedSessions(),total=done.reduce((n,s)=>n+Object.keys(s.answers||{}).length,0),modes=new Set(done.map(s=>s.mode)),xp=Number(player.xp||0),level=playerLevel().level;
 const titles=[
 ["Débutant","Titre de départ",true],
  ["Curieux","Atteindre le niveau 2",level>=2],["Apprenti","Atteindre le niveau 3",level>=3],["Confirmé","Atteindre le niveau 5",level>=5],["Éclaireur","Atteindre le niveau 7",level>=7],["Grand maître","Atteindre le niveau 15",level>=15],["Légende","Atteindre le niveau 20",level>=20],
  ["Apprenti studieux","Terminer 3 sessions",done.length>=3],
 ["Chasseur de grammaire","Répondre à 100 questions",total>=100],["Gardien du N2","Terminer 5 sessions",done.length>=5],
 ["Maître des chapitres","Explorer les 8 chapitres",new Set(done.flatMap(s=>(s.result?.chapters||[]).map(c=>c.ch))).size>=8],
 ["Roi du Boss","Terminer 5 Boss",done.filter(s=>s.mode==="boss").length>=5],
 ["Survivant légendaire","Terminer 5 Survival",done.filter(s=>s.mode==="survival").length>=5],
 ["Stratège","Terminer 5 Smart Review",done.filter(s=>s.mode==="smart").length>=5],
 ["As du chrono","Terminer 5 Time Attack",done.filter(s=>s.mode==="timed").length>=5],
 ["Polyglotte","Choisir une langue d'interface autre que le français",state.lang!=="fr"],
 ["Collectionneur d'XP","Gagner 500 XP",xp>=500],["Expert","Atteindre le niveau 10",level>=10],
 ["Sans-faute","Au moins 10 réponses comptabilisées, toutes justes, sans question passée",done.some(s=>s.result?.score===Object.keys(s.answers||{}).length&&Object.keys(s.answers||{}).length>=10)],
 ["Régulier","Terminer 10 sessions",done.length>=10],["Légende de la classe","Atteindre le niveau 20",level>=20],
 ["Maître de la régularité","Terminer 25 sessions",done.length>=25],["Spécialiste du Boss","Terminer 10 Boss",done.filter(s=>s.mode==="boss").length>=10],["Survivant ultime","Terminer 10 Survival",done.filter(s=>s.mode==="survival").length>=10],["Chrono d’élite","Terminer 10 Time Attack",done.filter(s=>s.mode==="timed").length>=10],["Architecte de mémoire","Terminer 10 Smart Review",done.filter(s=>s.mode==="smart").length>=10],["Œil de lynx","Réussir 5 sessions parfaites",done.filter(s=>s.result?.score===Object.keys(s.answers||{}).length&&Object.keys(s.answers||{}).length>=10).length>=5],["Marathonien","Répondre à 1 000 questions",total>=1000],["Collectionneur de chapitres","Travailler les 8 chapitres",new Set(done.flatMap(s=>(s.result?.chapters||[]).map(c=>c.ch))).size>=8],["Maître du niveau","Atteindre le niveau 15",level>=15],["Étoile montante","Gagner 2 500 XP",xp>=2500]
 ];
 const cultural={
  vi:["Amateur de phở","Clin d'œil bonus lié à la langue vietnamienne"],
  "zh-CN":["探索中华美食","Titre bonus associé à l'interface en chinois simplifié"],
  "zh-TW":["夜市探險家","Titre bonus associé à l'interface en chinois traditionnel"],
  ko:["김치 탐험가","Titre bonus associé à l'interface coréenne"],
  es:["Fan del completo","Clin d'œil bonus associé à l'interface espagnole du Chili"],
  it:["Maestro della pasta","Clin d'œil bonus associé à l'interface italienne"],
  ne:["मोमो प्रेमी","Titre bonus associé à l'interface népalaise"],
  my:["လက်ဖက်ရည်ချစ်သူ","Titre bonus associé à l'interface birmane"],
  en:["Tea Time Scholar","Titre bonus associé à l'interface anglaise"],
  be:["Аматар дранікаў","Titre bonus associé à l'interface biélorusse"],
  fr:["Fan de crêpes","Clin d'œil bonus associé à l'interface française"]
 };
 const bonus=cultural[state.lang]||cultural.fr;titles.push([bonus[0],bonus[1]+" · bonus de langue",true]);
 return titles.map(([name,desc,ok])=>({name,desc,ok}));
}
function renderProfile(){
 const level=playerLevel();
 $("profile-heading").textContent="Fiche personnage";$("profile-intro").textContent="Ton personnage, tes récompenses et tes titres.";
 $("profile-name").textContent=player.name||"Apprenant";$("profile-level").textContent="Niveau "+level.level;$("profile-title").textContent=player.title||"Débutant";
 $("profile-xp-text").textContent=level.within+" / "+level.needed+" XP";$("profile-xp-bar").style.width=(level.within/level.needed*100)+"%";updateAvatar();
 const achievements=achievementList();$("achievement-count").textContent=achievements.filter(x=>x.ok).length+" / "+achievements.length+" débloqués";
 $("achievement-gallery").innerHTML=achievements.map(x=>'<article class="achievement '+(x.ok?"earned":"locked")+'"><span>'+x.icon+'</span><strong>'+x.name+'</strong><small>'+x.desc+(x.ok?" · Débloqué":" · À débloquer")+'</small></article>').join("");
 const titles=honoraryTitles();$("title-gallery").innerHTML=titles.map(x=>'<button class="title-chip '+(player.title===x.name?"selected":"")+'" data-title="'+x.name.replace(/"/g,"&quot;")+'" '+(!x.ok?"disabled":"")+' title="'+x.desc.replace(/"/g,"&quot;")+'">'+x.name+'<small>'+x.desc+'</small></button>').join("");
 const floating=document.getElementById("floating-player-avatar");if(floating){const avatar=AVATARS.find(x=>x.id===Number(player.avatarId))||AVATARS[4];floating.textContent=avatar.emoji;}
}
window.renderProfile=renderProfile;


/* V2 interactions: mode explainer, countdown, player avatar and stats shortcut */
function showGameExplanation(mode){
 const names={classic:"Révision classique",boss:"Boss",survival:"Survival",smart:"Smart Review",timed:"Time Attack"};
 const details={
 classic:"Réponds aux 100 questions de grammaire N2. Tu peux avancer à ton rythme et consulter les explications.",
 boss:"Un défi qui mélange plusieurs matières dans un seul test. Pour le moment, la banque disponible est la grammaire N2.",
 survival:"Le Survival contient 100 questions et s’arrête à ta première mauvaise réponse ou question passée. Pour un perfect clear, tu dois réussir les 100 questions sans erreur ni passage : tu gagnes alors un bonus spécial garanti de +100 XP, en plus des XP habituels. Le bonus de série vaut +2 XP toutes les 5 bonnes réponses (maximum +20 XP).",
 smart:smartUnlocked()?"Une sélection de questions basée sur les notions qui te posent le plus de difficultés.":"Ce mode cible tes points faibles. Il se débloque après 3 sessions terminées et 30 réponses.",
 timed:"Tu disposes de 5 minutes pour répondre au maximum de questions. Choisis une matière ou le mode tout mélangé. Les matières N3, vocabulaire et kanji seront activées quand leurs banques seront disponibles."
 };
 let backdrop=document.getElementById("game-explain-backdrop");
 if(!backdrop){backdrop=document.createElement("div");backdrop.id="game-explain-backdrop";backdrop.className="game-explain-backdrop";backdrop.innerHTML='<section class="game-explain-card" role="dialog" aria-modal="true" aria-labelledby="game-explain-title"><p class="eyebrow">MODE DE JEU // RÈGLES XP</p><h2 id="game-explain-title"></h2><p id="game-explain-desc"></p><div id="time-subject-wrap"></div><p class="game-xp-detail">XP : +8 par bonne réponse. Boss et Smart Review : +15 XP. Time Attack : +15 XP si tu atteins 70 % de bonnes réponses. Survival : +2 XP par tranche de 5 bonnes réponses (maximum +20 XP). Perfect clear Survival : +100 XP garantis si les 100 questions sont réussies sans erreur ni passage ; ce bonus spécial s’ajoute au plafond quotidien standard. Bonus de fin : +5 XP à partir de 10 réponses comptabilisées. Bonus « session parfaite » : +10 XP si tu as au moins 10 réponses, toutes justes et aucune question passée. Aucun XP n’est retiré pour les indices ou le 50/50. Plafond standard : 250 XP par jour, hors bonus spécial de perfect clear Survival. Les niveaux commencent à 50 XP, puis chaque palier demande 25 XP de plus que le précédent.</p><div class="game-explain-actions"><button type="button" class="secondary-btn" id="game-explain-cancel">Retour</button><button type="button" class="primary-btn" id="game-explain-start">Commencer</button></div></section>';
  document.body.appendChild(backdrop);
 }
 backdrop.querySelector("#game-explain-title").textContent=names[mode]||mode;
 backdrop.querySelector("#game-explain-desc").textContent=details[mode]||"Choisis ton défi.";
 const wrap=backdrop.querySelector("#time-subject-wrap");
 wrap.innerHTML=mode==="timed"||mode==="boss"?'<label>Choisis ton contenu<select id="time-subject"><option value="mixed">Tout mélangé</option><option value="grammar-n2">Grammaire N2</option><option disabled>Grammaire N3 — bientôt disponible</option><option disabled>Vocabulaire — bientôt disponible</option><option disabled>漢字 — bientôt disponible</option></select></label>':"";
 backdrop.classList.remove("hidden");
 backdrop.querySelector("#game-explain-cancel").onclick=()=>backdrop.classList.add("hidden");
 backdrop.querySelector("#game-explain-start").onclick=()=>{
  backdrop.classList.add("hidden");
  if(mode==="smart"){
   if(!smartUnlocked()){alert("Smart Review se débloque après 3 sessions terminées et 30 réponses.");return;}
   const weak=getWeakGrammar(),subset=DATA.questions.map((q,i)=>weak.includes(q.grammar)?i:-1).filter(i=>i>=0);
   if(!subset.length){alert("Continue quelques sessions pour identifier tes points faibles.");return;}startSession("smart",subset);
  }else if(mode==="boss")startSession("boss",shuffle(DATA.questions.map((_,i)=>i)).slice(0,20));
  else if(mode==="timed")startSession("timed",shuffle(DATA.questions.map((_,i)=>i)));
  else if(mode==="classic")startSession("classic");
  else startSession(mode,shuffle(DATA.questions.map((_,i)=>i)));
 };
}
document.addEventListener("click",event=>{
 const game=event.target.closest(".game-card[data-mode],.mode-card[data-mode]");
 if(game){event.preventDefault();event.stopImmediatePropagation();showGameExplanation(game.dataset.mode);}
},true);
function updateExamCountdown(){
 const target=new Date("2026-12-09T13:30:00+09:00").getTime(),remaining=target-Date.now();
 const values={days:Math.floor(Math.max(0,remaining)/86400000),hours:Math.floor(Math.max(0,remaining)%86400000/3600000),minutes:Math.floor(Math.max(0,remaining)%3600000/60000),seconds:Math.floor(Math.max(0,remaining)%60000/1000)};
 Object.entries(values).forEach(([key,value])=>{const el=document.querySelector('[data-countdown="'+key+'"]');if(el)el.textContent=String(value).padStart(2,"0");});
 const box=document.getElementById("exam-countdown");if(box&&remaining<=0)box.innerHTML="<strong>TEST TIME</strong><p>Bonne chance !</p>";
}
updateExamCountdown();setInterval(updateExamCountdown,1000);
$("dashboard-progress-btn").addEventListener("click",()=>screen("progress"));
$("dashboard-sessions-btn").addEventListener("click",()=>screen("sessions"));
$("sessions-back").addEventListener("click",()=>screen("dashboard"));
$("dashboard-countdown-btn").addEventListener("click",()=>screen("countdown"));
$("countdown-back").addEventListener("click",()=>screen("dashboard"));
function syncFloatingAvatar(){
 const el=document.getElementById("floating-player-avatar");if(!el)return;
 const avatar=AVATARS.find(x=>x.id===Number(player.avatarId))||AVATARS[4];el.textContent=avatar.emoji;
 const button=document.getElementById("mascot-prank-button");if(button)button.setAttribute("aria-label","Faire réagir "+avatar.name);
}
syncFloatingAvatar();setInterval(syncFloatingAvatar,1200);


function syncV2GameCopy(){
 const copy={
 fr:["Les mini-jeux sont le moyen de gagner de l'XP et de faire monter ton niveau.","Un mélange de plusieurs matières dans un seul test.","5 minutes pour répondre au maximum de questions."],
 en:["Play mini-games to earn XP and level up.","A mix of several subjects in one test.","5 minutes to answer as many questions as possible."],
 vi:["Chơi mini-game để kiếm XP và lên cấp.","Bài kiểm tra kết hợp nhiều môn học.","5 phút để trả lời nhiều câu hỏi nhất có thể."],
 "zh-CN":["通过迷你游戏获得 XP 并提升等级。","在一次测试中混合多门科目。","用 5 分钟尽可能多地回答问题。"],
 "zh-TW":["透過迷你遊戲獲得 XP 並提升等級。","在一次測驗中混合多個科目。","用 5 分鐘盡可能回答更多題目。"],
 ko:["미니 게임을 플레이해 XP를 얻고 레벨을 올리세요.","여러 과목을 한 번의 테스트에서 섞어 출제합니다.","5분 동안 최대한 많은 문제에 답하세요."],
 es:["Juega a los minijuegos para ganar XP y subir de nivel.","Una mezcla de varias asignaturas en una sola prueba.","Tienes 5 minutos para responder la mayor cantidad de preguntas posible."],
 it:["Gioca ai minigiochi per ottenere XP e salire di livello.","Un mix di più materie in un unico test.","5 minuti per rispondere al maggior numero possibile di domande."],
 ne:["XP कमाउन र स्तर बढाउन मिनी-गेम खेल्नुहोस्।","एउटै परीक्षामा विभिन्न विषयहरूको मिश्रण।","५ मिनेटमा सकेसम्म धेरै प्रश्नको उत्तर दिनुहोस्।"],
 my:["XP ရယူပြီး အဆင့်တက်ရန် မီနီဂိမ်းများ ကစားပါ။","စာမေးပွဲတစ်ခုထဲတွင် ဘာသာရပ်များစွာ ရောနှောထားသည်။","၅ မိနစ်အတွင်း မေးခွန်းများကို အများဆုံးဖြေပါ။"],
 be:["Гуляй у міні-гульні, каб зарабляць XP і павышаць узровень.","Спалучэнне некалькіх прадметаў у адным тэставанні.","5 хвілін, каб адказаць на як мага большую колькасць пытанняў."]
 };
 const values=copy[state.lang]||copy.fr;
 const lead=document.querySelector('[data-onboarding="gameLead"]'),boss=document.querySelector('[data-onboarding="bossDesc"]'),timed=document.querySelector('[data-onboarding="timedDesc"]');
 if(lead)lead.textContent=values[0];if(boss)boss.textContent=values[1];if(timed)timed.textContent=values[2];
}
const originalApplyV2=window.applyOnboardingTranslations;
window.applyOnboardingTranslations=function(){if(typeof originalApplyV2==="function")originalApplyV2();syncV2GameCopy();};
syncV2GameCopy();

})();