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
fr:{introKicker:"期末テスト · 中級1",introTitle:"Prépare ton examen de fin de semestre",introLead:"Akamonkai Japanese Language School · 中級1",overviewExam:"Akamonkai · 中級1",overviewExamSub:"期末テスト — révisions du semestre",n3Sub:"Grammaire vue en cours",kanjiSub:"漢字 à connaître pour le test",themeSub:"Grammaire et vocabulaire par thème",continue:"Continuer",avatarKicker:"CRÉATION DU JOUEUR",avatarTitle:"Choisis ton personnage",avatarLead:"Choisis un personnage et donne-lui un pseudo.",avatarPreview:"Ton futur compagnon de révision",nickname:"Pseudo",avatarLocked:"Attention : le personnage ne pourra plus être changé.",createPlayer:"Créer mon personnage",playerCardLabel:"FICHE JOUEUR",playerDetails:"Ma fiche",studyLabel:"ZONE DE RÉVISION",revisionTitle:"Révisions",revisionSub:"OBJECTIF : 期末テスト",available:"Disponible →",classReview:"Grammaire des cours",comingSoon:"Bientôt disponible",testKanji:"漢字 du test",gameTitle:"MINI-JEUX",gameLead:"Passe en mode joueur. Gagne de l'XP en relevant les défis.",bossDesc:"undefined",bossXp:"Bonus de défi : +15 XP",survivalDesc:"Continue jusqu'à ta première erreur.",survivalXp:"Bonus de série selon tes bonnes réponses",smartDesc:"En maintenance.",smartXp:"Disponible prochainement.",timedDesc:"10 questions. 5 minutes. À toi de jouer.",timedXp:"Bonus de performance : +15 XP",xpRule:"+8 XP par bonne réponse",settingsKicker:"PERSONNALISATION",settingsTitle:"Paramètres",settingsLead:"Change ta langue et ton pseudo. Ton personnage reste le même.",languageSetting:"Langue",saveSettings:"Enregistrer",experienceMode:"Expérience du site",experienceModeDesc:"Tu peux revenir à l'interface originale à tout moment.",personalizedMode:"Expérience personnalisée",personalizedDesc:"Personnage, progression, récompenses et statistiques.",classicMode:"Mode classique",classicDesc:"Interface originale, sans personnage ni gamification.",back:"Retour",saved:"Modifications enregistrées.",playerDefault:"Joueur",trainingTitle:"Mini-jeux",trainingLead:"Choisis ton défi.",progressTitle:"Progression",profileTitle:"Fiche personnage",profileLead:"Ton niveau, tes statistiques et tes badges.",badgesLabel:"Badges",titlesLabel:"Titres honorifiques",titlesHint:"Débloque des titres en progressant et choisis celui qui représente ton parcours.",badgePinHint:"Choisis un badge débloqué pour l’épingler sur ton avatar. Appuie à nouveau pour le retirer.",equippedTitleLabel:"TITRE ÉQUIPÉ",titleEquipped:"Équipé",titleUnlocked:"Débloqué",titleLocked:"Verrouillé",titlesUnlockedCount:"débloqués",calendarLabel:"Calendrier d'activité",journalLabel:"Journal d'entraînement",sessionsLabel:"Sessions terminées",accuracyLabel:"Réussite globale",answersLabel:"Réponses données",levelLabel:"Niveau",defaultTitle:"Débutant",classicTrainingDesc:"Les 100 questions des huit chapitres.",navHome:"Accueil",navTraining:"Mini-jeux",navProgress:"Progression",navProfile:"Personnage",smartLocked:"Verrouillé · 3 sessions + 30 réponses requises"},
en:{introKicker:"期末テスト · 中級1",introTitle:"Get ready for your end-of-term test",introLead:"Akamonkai Japanese Language School · 中級1",overviewExam:"Akamonkai · 中級1",overviewExamSub:"期末テスト — semester revision",n3Sub:"Grammar studied in class",kanjiSub:"漢字 required for the test",themeSub:"Theme-based grammar and vocabulary",continue:"Continue",avatarKicker:"PLAYER CREATION",avatarTitle:"Choose your character",avatarLead:"Pick a character and give it a nickname.",avatarPreview:"Your new study companion",nickname:"Nickname",avatarLocked:"Your character cannot be changed later.",createPlayer:"Create my character",playerCardLabel:"PLAYER CARD",playerDetails:"My profile",studyLabel:"STUDY ZONE",revisionTitle:"Revision",revisionSub:"GOAL: 期末テスト",available:"Available →",classReview:"Class grammar",comingSoon:"Coming soon",testKanji:"Test 漢字",gameTitle:"MINI GAMES",gameLead:"Enter player mode. Earn XP by taking on challenges.",bossDesc:"undefined",bossXp:"Challenge bonus: +15 XP",survivalDesc:"Keep going until your first mistake.",survivalXp:"Streak bonus for correct answers",smartDesc:"Under maintenance.",smartXp:"Coming later.",timedDesc:"10 questions. 5 minutes. Go!",timedXp:"Performance bonus: +15 XP",xpRule:"+8 XP per correct answer",settingsKicker:"PERSONALIZATION",settingsTitle:"Settings",settingsLead:"Change your language and nickname. Your character stays the same.",languageSetting:"Language",saveSettings:"Save changes",experienceMode:"Site experience",experienceModeDesc:"You can return to the original interface at any time.",personalizedMode:"Personalized experience",personalizedDesc:"Character, progress, rewards and statistics.",classicMode:"Classic mode",classicDesc:"Original interface, without character or gamification.",back:"Back",saved:"Changes saved.",playerDefault:"Player",trainingTitle:"Mini games",trainingLead:"Choose your challenge.",progressTitle:"Progress",profileTitle:"Player profile",profileLead:"Your level, statistics and badges.",badgesLabel:"Badges",titlesLabel:"Honorary titles",titlesHint:"Unlock titles as you progress, then choose the one that represents your journey.",badgePinHint:"Choose an unlocked badge to pin it to your avatar. Select it again to remove it.",equippedTitleLabel:"EQUIPPED TITLE",titleEquipped:"Equipped",titleUnlocked:"Unlocked",titleLocked:"Locked",titlesUnlockedCount:"unlocked",calendarLabel:"Activity calendar",journalLabel:"Training journal",sessionsLabel:"Completed sessions",accuracyLabel:"Overall accuracy",answersLabel:"Answers given",levelLabel:"Level",defaultTitle:"Beginner",classicTrainingDesc:"All 100 questions across eight chapters.",navHome:"Home",navTraining:"Mini games",navProgress:"Progress",navProfile:"Character",smartLocked:"Locked · 3 sessions + 30 answers required"},
vi:{introKicker:"期末テスト · 中級1",introTitle:"Chuẩn bị cho kỳ thi cuối kỳ",introLead:"Trường Nhật ngữ Akamonkai · 中級1",overviewExam:"Akamonkai · 中級1",overviewExamSub:"期末テスト — ôn tập học kỳ",n3Sub:"Ngữ pháp đã học trên lớp",kanjiSub:"漢字 cần biết cho bài thi",themeSub:"Ngữ pháp và từ vựng theo chủ đề",continue:"Tiếp tục",avatarKicker:"TẠO NHÂN VẬT",avatarTitle:"Chọn nhân vật của bạn",avatarLead:"Chọn một nhân vật và đặt biệt danh.",avatarPreview:"Người bạn đồng hành học tập",nickname:"Biệt danh",avatarLocked:"Bạn sẽ không thể đổi nhân vật sau này.",createPlayer:"Tạo nhân vật",playerCardLabel:"HỒ SƠ NGƯỜI CHƠI",playerDetails:"Hồ sơ",studyLabel:"KHU VỰC ÔN TẬP",revisionTitle:"Ôn tập",revisionSub:"MỤC TIÊU: 期末テスト",available:"Có sẵn →",classReview:"Ngữ pháp trên lớp",comingSoon:"Sắp ra mắt",testKanji:"漢字 trong bài thi",gameTitle:"TRÒ CHƠI MINI",gameLead:"Vào chế độ người chơi và kiếm XP qua thử thách.",bossDesc:"undefined",bossXp:"Thưởng thử thách: +15 XP",survivalDesc:"Tiếp tục cho đến câu sai đầu tiên.",survivalXp:"Thưởng chuỗi trả lời đúng",smartDesc:"Đang bảo trì.",smartXp:"Sẽ sớm ra mắt.",timedDesc:"10 câu hỏi. 5 phút. Bắt đầu!",timedXp:"Thưởng thành tích: +15 XP",xpRule:"+8 XP cho mỗi câu trả lời đúng",settingsKicker:"CÁ NHÂN HÓA",settingsTitle:"Cài đặt",settingsLead:"Đổi ngôn ngữ và biệt danh. Nhân vật sẽ giữ nguyên.",languageSetting:"Ngôn ngữ",saveSettings:"Lưu thay đổi",experienceMode:"Trải nghiệm trang web",experienceModeDesc:"Bạn có thể quay lại giao diện ban đầu bất cứ lúc nào.",personalizedMode:"Trải nghiệm cá nhân hóa",personalizedDesc:"Nhân vật, tiến độ, phần thưởng và thống kê.",classicMode:"Chế độ cổ điển",classicDesc:"Giao diện ban đầu, không có nhân vật hay trò chơi.",back:"Quay lại",saved:"Đã lưu thay đổi.",playerDefault:"Người chơi",trainingTitle:"Trò chơi mini",trainingLead:"Chọn thử thách.",progressTitle:"Tiến độ",profileTitle:"Hồ sơ nhân vật",profileLead:"Cấp độ, thống kê và huy hiệu.",badgesLabel:"Huy hiệu",titlesLabel:"Danh hiệu",titlesHint:"Mở khóa danh hiệu khi tiến bộ và chọn danh hiệu thể hiện hành trình của bạn.",badgePinHint:"Chọn huy hiệu đã mở khóa để ghim lên ảnh đại diện. Chọn lại để gỡ ghim.",equippedTitleLabel:"DANH HIỆU ĐANG DÙNG",titleEquipped:"Đang dùng",titleUnlocked:"Đã mở khóa",titleLocked:"Chưa mở khóa",titlesUnlockedCount:"đã mở khóa",calendarLabel:"Lịch hoạt động",journalLabel:"Nhật ký luyện tập",sessionsLabel:"Buổi đã hoàn thành",accuracyLabel:"Tỷ lệ chính xác",answersLabel:"Câu đã trả lời",levelLabel:"Cấp độ",defaultTitle:"Người mới",classicTrainingDesc:"100 câu hỏi thuộc 8 bài.",navHome:"Trang chủ",navTraining:"Trò chơi",navProgress:"Tiến độ",navProfile:"Nhân vật",smartLocked:"Đã khóa · cần 3 buổi và 30 câu trả lời"},
"zh-CN":{introKicker:"期末テスト · 中級1",introTitle:"准备迎接期末考试",introLead:"赤门会日本语学校 · 中級1",overviewExam:"赤门会 · 中級1",overviewExamSub:"期末テスト — 学期复习",n3Sub:"课堂学习的语法",kanjiSub:"考试需要掌握的汉字",themeSub:"主题语法与词汇",continue:"继续",avatarKicker:"创建玩家",avatarTitle:"选择你的角色",avatarLead:"选择一个角色并设置昵称。",avatarPreview:"你的学习伙伴",nickname:"昵称",avatarLocked:"角色创建后不能更换。",createPlayer:"创建角色",playerCardLabel:"玩家资料",playerDetails:"个人资料",studyLabel:"复习区",revisionTitle:"复习内容",revisionSub:"目标：期末テスト",available:"可以开始 →",classReview:"课堂语法复习",comingSoon:"即将开放",testKanji:"考试汉字",gameTitle:"迷你游戏",gameLead:"进入玩家模式，通过挑战获得 XP。",bossDesc:"undefined",bossXp:"挑战奖励：+15 XP",survivalDesc:"持续答题，直到第一次答错。",survivalXp:"连续答对可获得奖励",smartDesc:"维护中。",smartXp:"稍后开放。",timedDesc:"10 道题，5 分钟。开始挑战！",timedXp:"表现奖励：+15 XP",xpRule:"每答对一题 +8 XP",settingsKicker:"个性化",settingsTitle:"设置",settingsLead:"更改语言和昵称。角色不会改变。",languageSetting:"语言",saveSettings:"保存",experienceMode:"网站体验",experienceModeDesc:"你可以随时切换回原始界面。",personalizedMode:"个性化体验",personalizedDesc:"角色、进度、奖励和统计。",classicMode:"经典模式",classicDesc:"原始界面，不包含角色和游戏化功能。",back:"返回",saved:"已保存更改。",playerDefault:"玩家",trainingTitle:"迷你游戏",trainingLead:"选择挑战。",progressTitle:"学习进度",profileTitle:"角色资料",profileLead:"等级、统计和徽章。",badgesLabel:"徽章",titlesLabel:"荣誉称号",titlesHint:"随着学习进度解锁称号，并选择最能代表你的称号。",badgePinHint:"选择一个已解锁的徽章，将它别在角色头像上。再次选择即可取消。",equippedTitleLabel:"当前佩戴称号",titleEquipped:"已佩戴",titleUnlocked:"已解锁",titleLocked:"未解锁",titlesUnlockedCount:"已解锁",calendarLabel:"学习日历",journalLabel:"练习记录",sessionsLabel:"已完成练习",accuracyLabel:"总体正确率",answersLabel:"已答题目",levelLabel:"等级",defaultTitle:"新手",classicTrainingDesc:"涵盖八课的100道题。",navHome:"首页",navTraining:"迷你游戏",navProgress:"进度",navProfile:"角色",smartLocked:"未解锁 · 需要 3 次练习和 30 道题"},
"zh-TW":{introKicker:"期末テスト · 中級1",introTitle:"準備迎接期末考試",introLead:"赤門會日本語學校 · 中級1",overviewExam:"赤門會 · 中級1",overviewExamSub:"期末テスト — 學期複習",n3Sub:"課堂學習的文法",kanjiSub:"考試需要掌握的漢字",themeSub:"主題文法與詞彙",continue:"繼續",avatarKicker:"建立玩家",avatarTitle:"選擇你的角色",avatarLead:"選擇一個角色並設定暱稱。",avatarPreview:"你的學習夥伴",nickname:"暱稱",avatarLocked:"角色建立後不能更換。",createPlayer:"建立角色",playerCardLabel:"玩家資料",playerDetails:"個人資料",studyLabel:"複習區",revisionTitle:"複習內容",revisionSub:"目標：期末テスト",available:"可以開始 →",classReview:"課堂文法複習",comingSoon:"即將開放",testKanji:"考試漢字",gameTitle:"迷你遊戲",gameLead:"進入玩家模式，透過挑戰獲得 XP。",bossDesc:"undefined",bossXp:"挑戰獎勵：+15 XP",survivalDesc:"持續作答，直到第一次答錯。",survivalXp:"連續答對可獲得獎勵",smartDesc:"維護中。",smartXp:"稍後開放。",timedDesc:"10 題，5 分鐘。開始挑戰！",timedXp:"表現獎勵：+15 XP",xpRule:"每答對一題 +8 XP",settingsKicker:"個人化",settingsTitle:"設定",settingsLead:"更改語言和暱稱。角色不會改變。",languageSetting:"語言",saveSettings:"儲存",experienceMode:"網站體驗",experienceModeDesc:"你可以隨時切換回原始介面。",personalizedMode:"個人化體驗",personalizedDesc:"角色、進度、獎勵和統計。",classicMode:"經典模式",classicDesc:"原始介面，不包含角色和遊戲化功能。",back:"返回",saved:"已儲存變更。",playerDefault:"玩家",trainingTitle:"迷你遊戲",trainingLead:"選擇挑戰。",progressTitle:"學習進度",profileTitle:"角色資料",profileLead:"等級、統計和徽章。",badgesLabel:"成就與徽章",titlesLabel:"榮譽稱號",titlesHint:"隨著學習進度解鎖稱號，並選擇最能代表你的稱號。",badgePinHint:"選擇已解鎖的徽章，別在角色頭像上。再次選擇即可取消。",equippedTitleLabel:"目前佩戴稱號",titleEquipped:"已佩戴",titleUnlocked:"已解鎖",titleLocked:"未解鎖",titlesUnlockedCount:"已解鎖",calendarLabel:"學習日曆",journalLabel:"練習紀錄",sessionsLabel:"已完成練習",accuracyLabel:"整體正確率",answersLabel:"已作答題目",levelLabel:"等級",defaultTitle:"新手",classicTrainingDesc:"涵蓋八課的100道題。",navHome:"首頁",navTraining:"迷你遊戲",navProgress:"進度",navProfile:"角色",smartLocked:"未解鎖 · 需要 3 次練習和 30 題"},
ko:{introKicker:"期末テスト · 中級1",introTitle:"학기말 시험을 준비하세요",introLead:"아카몬카이 일본어학교 · 中級1",overviewExam:"아카몬카이 · 中級1",overviewExamSub:"期末テスト — 학기말 복습",n3Sub:"수업에서 배운 문법",kanjiSub:"시험에 필요한 한자",themeSub:"주제별 문법과 어휘",continue:"계속",avatarKicker:"플레이어 만들기",avatarTitle:"캐릭터를 선택하세요",avatarLead:"캐릭터를 고르고 닉네임을 정하세요.",avatarPreview:"나의 학습 파트너",nickname:"닉네임",avatarLocked:"캐릭터는 나중에 변경할 수 없습니다.",createPlayer:"캐릭터 만들기",playerCardLabel:"플레이어 카드",playerDetails:"내 프로필",studyLabel:"학습 구역",revisionTitle:"복습",revisionSub:"목표: 期末テスト",available:"학습 가능 →",classReview:"수업 문법 복습",comingSoon:"준비 중",testKanji:"시험 한자",gameTitle:"미니 게임",gameLead:"플레이어 모드로 도전하고 XP를 획득하세요.",bossDesc:"undefined",bossXp:"도전 보너스: +15 XP",survivalDesc:"처음 틀릴 때까지 계속하세요.",survivalXp:"정답 연속 보너스",smartDesc:"점검 중입니다.",smartXp:"추후 공개됩니다.",timedDesc:"10문제, 5분. 도전하세요!",timedXp:"성적 보너스: +15 XP",xpRule:"정답 1개당 +8 XP",settingsKicker:"개인 설정",settingsTitle:"설정",settingsLead:"언어와 닉네임을 변경하세요. 캐릭터는 그대로 유지됩니다.",languageSetting:"언어",saveSettings:"저장",experienceMode:"사이트 모드",experienceModeDesc:"언제든 원래 인터페이스로 돌아갈 수 있습니다.",personalizedMode:"개인화 모드",personalizedDesc:"캐릭터, 진행 상황, 보상 및 통계.",classicMode:"클래식 모드",classicDesc:"캐릭터와 게임화 기능이 없는 기존 인터페이스.",back:"뒤로",saved:"변경 사항을 저장했습니다.",playerDefault:"플레이어",trainingTitle:"미니 게임",trainingLead:"도전을 선택하세요.",progressTitle:"진행 상황",profileTitle:"캐릭터 프로필",profileLead:"레벨, 통계 및 배지.",badgesLabel:"배지",titlesLabel:"명예 칭호",titlesHint:"학습을 진행하며 칭호를 해제하고 나를 가장 잘 나타내는 칭호를 선택하세요.",badgePinHint:"해제한 배지를 선택해 아바타에 고정하세요. 다시 선택하면 해제됩니다.",equippedTitleLabel:"장착한 칭호",titleEquipped:"장착됨",titleUnlocked:"해제됨",titleLocked:"잠김",titlesUnlockedCount:"해제됨",calendarLabel:"활동 달력",journalLabel:"학습 기록",sessionsLabel:"완료한 학습",accuracyLabel:"전체 정답률",answersLabel:"답변한 문제",levelLabel:"레벨",defaultTitle:"초보자",classicTrainingDesc:"8개 단원의 100문제.",navHome:"홈",navTraining:"미니 게임",navProgress:"진행",navProfile:"캐릭터",smartLocked:"잠김 · 3회 학습 및 30문제 필요"},
es:{introKicker:"期末テスト · 中級1",introTitle:"Prepárate para el examen de fin de semestre",introLead:"Escuela de japonés Akamonkai · 中級1",overviewExam:"Akamonkai · 中級1",overviewExamSub:"期末テスト — repaso del semestre",n3Sub:"Gramática vista en clase",kanjiSub:"漢字 necesarios para el examen",themeSub:"Gramática y vocabulario por temas",continue:"Continuar",avatarKicker:"CREAR JUGADOR",avatarTitle:"Elige tu personaje",avatarLead:"Elige un personaje y ponle un apodo.",avatarPreview:"Tu compañero de estudio",nickname:"Apodo",avatarLocked:"No podrás cambiar el personaje más adelante.",createPlayer:"Crear personaje",playerCardLabel:"FICHA DEL JUGADOR",playerDetails:"Mi ficha",studyLabel:"ZONA DE ESTUDIO",revisionTitle:"Repaso",revisionSub:"OBJETIVO: 期末テスト",available:"Disponible →",classReview:"Gramática de clase",comingSoon:"Próximamente",testKanji:"漢字 del examen",gameTitle:"MINIJUEGOS",gameLead:"Entra en modo jugador y gana XP superando desafíos.",bossDesc:"undefined",bossXp:"Bonus del desafío: +15 XP",survivalDesc:"Continúa hasta tu primer error.",survivalXp:"Bonus por racha de aciertos",smartDesc:"En mantenimiento.",smartXp:"Disponible más adelante.",timedDesc:"10 preguntas. 5 minutos. ¡Adelante!",timedXp:"Bonus de rendimiento: +15 XP",xpRule:"+8 XP por cada respuesta correcta",settingsKicker:"PERSONALIZACIÓN",settingsTitle:"Ajustes",settingsLead:"Cambia el idioma y el apodo. Tu personaje no cambiará.",languageSetting:"Idioma",saveSettings:"Guardar",experienceMode:"Experiencia del sitio",experienceModeDesc:"Puedes volver a la interfaz original cuando quieras.",personalizedMode:"Experiencia personalizada",personalizedDesc:"Personaje, progreso, recompensas y estadísticas.",classicMode:"Modo clásico",classicDesc:"Interfaz original, sin personaje ni gamificación.",back:"Volver",saved:"Cambios guardados.",playerDefault:"Jugador",trainingTitle:"Minijuegos",trainingLead:"Elige tu desafío.",progressTitle:"Progreso",profileTitle:"Ficha del personaje",profileLead:"Tu nivel, estadísticas y medallas.",badgesLabel:"Medallas",titlesLabel:"Títulos honoríficos",titlesHint:"Desbloquea títulos mientras avanzas y elige el que mejor represente tu recorrido.",badgePinHint:"Elige una medalla desbloqueada para fijarla en tu avatar. Vuelve a seleccionarla para quitarla.",equippedTitleLabel:"TÍTULO EQUIPADO",titleEquipped:"Equipado",titleUnlocked:"Desbloqueado",titleLocked:"Bloqueado",titlesUnlockedCount:"desbloqueados",calendarLabel:"Calendario de actividad",journalLabel:"Diario de estudio",sessionsLabel:"Sesiones completadas",accuracyLabel:"Acierto global",answersLabel:"Respuestas dadas",levelLabel:"Nivel",defaultTitle:"Principiante",classicTrainingDesc:"Las 100 preguntas de los ocho capítulos.",navHome:"Inicio",navTraining:"Minijuegos",navProgress:"Progreso",navProfile:"Personaje",smartLocked:"Bloqueado · se requieren 3 sesiones y 30 respuestas"},
it:{introKicker:"期末テスト · 中級1",introTitle:"Preparati per l'esame di fine semestre",introLead:"Scuola di lingua giapponese Akamonkai · 中級1",overviewExam:"Akamonkai · 中級1",overviewExamSub:"期末テスト — ripasso del semestre",n3Sub:"Grammatica studiata a lezione",kanjiSub:"漢字 da conoscere per l'esame",themeSub:"Grammatica e vocaboli per tema",continue:"Continua",avatarKicker:"CREA IL GIOCATORE",avatarTitle:"Scegli il tuo personaggio",avatarLead:"Scegli un personaggio e dagli un nickname.",avatarPreview:"Il tuo compagno di studio",nickname:"Nickname",avatarLocked:"Non potrai cambiare personaggio in seguito.",createPlayer:"Crea personaggio",playerCardLabel:"SCHEDA GIOCATORE",playerDetails:"La mia scheda",studyLabel:"AREA DI STUDIO",revisionTitle:"Ripasso",revisionSub:"OBIETTIVO: 期末テスト",available:"Disponibile →",classReview:"Grammatica studiata in classe",comingSoon:"In arrivo",testKanji:"漢字 dell'esame",gameTitle:"MINI-GIOCHI",gameLead:"Entra in modalità giocatore e guadagna XP superando le sfide.",bossDesc:"undefined",bossXp:"Bonus sfida: +15 XP",survivalDesc:"Continua fino al primo errore.",survivalXp:"Bonus per la serie di risposte corrette",smartDesc:"In manutenzione.",smartXp:"Disponibile più avanti.",timedDesc:"10 domande. 5 minuti. Si parte!",timedXp:"Bonus prestazione: +15 XP",xpRule:"+8 XP per ogni risposta corretta",settingsKicker:"PERSONALIZZAZIONE",settingsTitle:"Impostazioni",settingsLead:"Cambia lingua e nickname. Il personaggio resterà lo stesso.",languageSetting:"Lingua",saveSettings:"Salva",experienceMode:"Esperienza del sito",experienceModeDesc:"Puoi tornare all'interfaccia originale in qualsiasi momento.",personalizedMode:"Esperienza personalizzata",personalizedDesc:"Personaggio, progressi, premi e statistiche.",classicMode:"Modalità classica",classicDesc:"Interfaccia originale, senza personaggio né gamification.",back:"Indietro",saved:"Modifiche salvate.",playerDefault:"Giocatore",trainingTitle:"Mini-giochi",trainingLead:"Scegli la tua sfida.",progressTitle:"Progressi",profileTitle:"Scheda personaggio",profileLead:"Livello, statistiche e medaglie.",badgesLabel:"Distintivi",titlesLabel:"Titoli onorifici",titlesHint:"Sblocca nuovi titoli con i tuoi progressi e scegli quello che rappresenta il tuo percorso.",badgePinHint:"Scegli un distintivo sbloccato da appuntare sul tuo avatar. Selezionalo di nuovo per rimuoverlo.",equippedTitleLabel:"TITOLO EQUIPAGGIATO",titleEquipped:"In uso",titleUnlocked:"Sbloccato",titleLocked:"Bloccato",titlesUnlockedCount:"sbloccati",calendarLabel:"Calendario attività",journalLabel:"Diario di studio",sessionsLabel:"Sessioni completate",accuracyLabel:"Precisione complessiva",answersLabel:"Risposte date",levelLabel:"Livello",defaultTitle:"Principiante",classicTrainingDesc:"Le 100 domande degli otto capitoli.",navHome:"Home",navTraining:"Mini-giochi",navProgress:"Progressi",navProfile:"Personaggio",smartLocked:"Bloccato · servono 3 sessioni e 30 risposte"},
ne:{introKicker:"期末テスト · 中級1",introTitle:"अन्तिम परीक्षाको तयारी गर्नुहोस्",introLead:"अकामोनकाइ जापानी भाषा विद्यालय · 中級1",overviewExam:"अकामोनकाइ · 中級1",overviewExamSub:"期末テスト — सेमेस्टर दोहोर्‍याउने",n3Sub:"कक्षामा सिकेको व्याकरण",kanjiSub:"परीक्षाका लागि आवश्यक 漢字",themeSub:"विषयअनुसार व्याकरण र शब्दावली",continue:"अगाडि बढ्नुहोस्",avatarKicker:"खेलाडी बनाउनुहोस्",avatarTitle:"आफ्नो पात्र छान्नुहोस्",avatarLead:"एउटा पात्र छानेर उपनाम राख्नुहोस्।",avatarPreview:"तपाईंको अध्ययन साथी",nickname:"उपनाम",avatarLocked:"पछि पात्र परिवर्तन गर्न मिल्दैन।",createPlayer:"पात्र बनाउनुहोस्",playerCardLabel:"खेलाडी प्रोफाइल",playerDetails:"मेरो प्रोफाइल",studyLabel:"अध्ययन क्षेत्र",revisionTitle:"पुनरावृत्ति",revisionSub:"लक्ष्य: 期末テスト",available:"उपलब्ध →",classReview:"कक्षाको व्याकरण",comingSoon:"चाँडै आउँदैछ",testKanji:"परीक्षाका 漢字",gameTitle:"मिनी खेलहरू",gameLead:"खेलाडी मोडमा जानुहोस् र चुनौती पूरा गरेर XP कमाउनुहोस्।",bossDesc:"undefined",bossXp:"चुनौती बोनस: +15 XP",survivalDesc:"पहिलो गल्ती नभएसम्म जारी राख्नुहोस्।",survivalXp:"सही उत्तरको शृङ्खलामा बोनस",smartDesc:"मर्मतसम्भारमा छ।",smartXp:"पछि उपलब्ध हुनेछ।",timedDesc:"१० प्रश्न। ५ मिनेट। सुरु गर्नुहोस्!",timedXp:"प्रदर्शन बोनस: +15 XP",xpRule:"प्रत्येक सही उत्तरमा +8 XP",settingsKicker:"व्यक्तिगत सेटिङ",settingsTitle:"सेटिङ",settingsLead:"भाषा र उपनाम बदल्नुहोस्। पात्र उस्तै रहनेछ।",languageSetting:"भाषा",saveSettings:"सुरक्षित गर्नुहोस्",experienceMode:"वेबसाइट अनुभव",experienceModeDesc:"जुनसुकै बेला पुरानो इन्टरफेसमा फर्कन सक्नुहुन्छ।",personalizedMode:"व्यक्तिगत अनुभव",personalizedDesc:"पात्र, प्रगति, पुरस्कार र तथ्याङ्क।",classicMode:"क्लासिक मोड",classicDesc:"पात्र र गेमिफिकेसन बिनाको पुरानो इन्टरफेस।",back:"फर्कनुहोस्",saved:"परिवर्तन सुरक्षित भयो।",playerDefault:"खेलाडी",trainingTitle:"मिनी खेल",trainingLead:"चुनौती छान्नुहोस्।",progressTitle:"प्रगति",profileTitle:"पात्र प्रोफाइल",profileLead:"तपाईंको स्तर, तथ्याङ्क र ब्याज।",badgesLabel:"ब्याज",titlesLabel:"सम्मानजनक उपाधि",titlesHint:"प्रगति गर्दै उपाधि खोल्नुहोस् र आफ्नो यात्रालाई जनाउने उपाधि छान्नुहोस्।",badgePinHint:"आफ्नो अवतारमा पिन गर्न अनलक भएको ब्याज छान्नुहोस्। हटाउन फेरि छान्नुहोस्।",equippedTitleLabel:"लगाइएको उपाधि",titleEquipped:"प्रयोगमा",titleUnlocked:"खोलिएको",titleLocked:"बन्द",titlesUnlockedCount:"खोलिएका",calendarLabel:"गतिविधि पात्रो",journalLabel:"अध्ययन डायरी",sessionsLabel:"पूरा भएका सत्र",accuracyLabel:"समग्र शुद्धता",answersLabel:"दिइएका उत्तर",levelLabel:"स्तर",defaultTitle:"शुरुआती",classicTrainingDesc:"८ पाठका १०० प्रश्न।",navHome:"गृह",navTraining:"मिनी खेल",navProgress:"प्रगति",navProfile:"पात्र",smartLocked:"लक गरिएको · ३ सत्र र ३० उत्तर आवश्यक"},
my:{introKicker:"期末テスト · 中級1",introTitle:"စာသင်နှစ်ဝက်ဆုံး စာမေးပွဲအတွက် ပြင်ဆင်ပါ",introLead:"အကာမွန်ကိုင် ဂျပန်ဘာသာကျောင်း · 中級1",overviewExam:"အကာမွန်ကိုင် · 中級1",overviewExamSub:"期末テスト — သင်ခန်းစာပြန်လည်လေ့လာခြင်း",n3Sub:"အတန်းတွင် သင်ယူခဲ့သော သဒ္ဒါ",kanjiSub:"စာမေးပွဲအတွက် လိုအပ်သော 漢字",themeSub:"ခေါင်းစဉ်အလိုက် သဒ္ဒါနှင့် ဝေါဟာရ",continue:"ဆက်လုပ်ရန်",avatarKicker:"ကစားသမားဖန်တီးရန်",avatarTitle:"ဇာတ်ကောင်ရွေးပါ",avatarLead:"ဇာတ်ကောင်တစ်ခုရွေးပြီး အမည်ပြောင်ပေးပါ။",avatarPreview:"သင်၏လေ့လာရေးအဖော်",nickname:"အမည်ပြောင်",avatarLocked:"နောက်ပိုင်းတွင် ဇာတ်ကောင်ကို မပြောင်းနိုင်ပါ။",createPlayer:"ဇာတ်ကောင်ဖန်တီးရန်",playerCardLabel:"ကစားသမားကတ်",playerDetails:"ကိုယ်ရေးအချက်အလက်",studyLabel:"လေ့လာရေးနေရာ",revisionTitle:"ပြန်လည်လေ့လာရန်",revisionSub:"ရည်မှန်းချက်: 期末テスト",available:"ရနိုင်သည် →",classReview:"အတန်းသဒ္ဒါ",comingSoon:"မကြာမီ",testKanji:"စာမေးပွဲ 漢字",gameTitle:"မီနီဂိမ်းများ",gameLead:"ကစားသမားမုဒ်သို့ဝင်ပြီး စိန်ခေါ်မှုများမှ XP ရယူပါ။",bossDesc:"undefined",bossXp:"စိန်ခေါ်မှုဆု: +15 XP",survivalDesc:"ပထမဆုံးမှားသည့်အထိ ဆက်ဖြေပါ။",survivalXp:"အဖြေမှန်ဆက်တိုက်အတွက် ဆု",smartDesc:"ပြုပြင်ထိန်းသိမ်းနေသည်။",smartXp:"နောက်မှရရှိနိုင်ပါမည်။",timedDesc:"မေးခွန်း ၁၀ ခု။ ၅ မိနစ်။ စလိုက်ပါ!",timedXp:"စွမ်းဆောင်ရည်ဆု: +15 XP",xpRule:"အဖြေမှန်တစ်ခုလျှင် +8 XP",settingsKicker:"ကိုယ်ပိုင်ပြင်ဆင်မှု",settingsTitle:"ဆက်တင်များ",settingsLead:"ဘာသာစကားနှင့် အမည်ပြောင်ကို ပြောင်းနိုင်သည်။ ဇာတ်ကောင်က မပြောင်းပါ။",languageSetting:"ဘာသာစကား",saveSettings:"သိမ်းရန်",experienceMode:"ဝဘ်ဆိုက်ပုံစံ",experienceModeDesc:"မူရင်းမျက်နှာပြင်သို့ အချိန်မရွေး ပြန်နိုင်သည်။",personalizedMode:"ကိုယ်ပိုင်ပုံစံ",personalizedDesc:"ဇာတ်ကောင်၊ တိုးတက်မှု၊ ဆုများနှင့် စာရင်းအင်းများ။",classicMode:"ရိုးရိုးမုဒ်",classicDesc:"ဇာတ်ကောင်နှင့် ဂိမ်းစနစ်မပါသော မူရင်းမျက်နှာပြင်။",back:"နောက်သို့",saved:"ပြောင်းလဲမှုများ သိမ်းပြီးပါပြီ။",playerDefault:"ကစားသမား",trainingTitle:"မီနီဂိမ်းများ",trainingLead:"စိန်ခေါ်မှုကို ရွေးပါ။",progressTitle:"တိုးတက်မှု",profileTitle:"ဇာတ်ကောင်အချက်အလက်",profileLead:"အဆင့်၊ စာရင်းအင်းနှင့် တံဆိပ်များ။",badgesLabel:"တံဆိပ်များ",titlesLabel:"ဂုဏ်ထူးဆောင်ခေါင်းစဉ်များ",titlesHint:"တိုးတက်လာသည်နှင့်အမျှ ခေါင်းစဉ်များကို ဖွင့်ပြီး သင့်ခရီးစဉ်ကို ကိုယ်စားပြုသည့် ခေါင်းစဉ်ကို ရွေးချယ်ပါ။",badgePinHint:"သင့်ကိုယ်ပွားပေါ်တွင် ပင်ထိုးရန် ဖွင့်ထားသော တံဆိပ်ကို ရွေးပါ။ ဖြုတ်ရန် ထပ်မံရွေးပါ။",equippedTitleLabel:"တပ်ဆင်ထားသော ခေါင်းစဉ်",titleEquipped:"တပ်ဆင်ထားသည်",titleUnlocked:"ဖွင့်ပြီး",titleLocked:"ပိတ်ထားသည်",titlesUnlockedCount:"ဖွင့်ပြီး",calendarLabel:"လှုပ်ရှားမှု ပြက္ခဒိန်",journalLabel:"လေ့ကျင့်မှုမှတ်တမ်း",sessionsLabel:"ပြီးဆုံးသော အကြိမ်များ",accuracyLabel:"စုစုပေါင်း မှန်ကန်မှု",answersLabel:"ဖြေဆိုထားသော မေးခွန်းများ",levelLabel:"အဆင့်",defaultTitle:"အစပြုသူ",classicTrainingDesc:"သင်ခန်းစာ ၈ ခုမှ မေးခွန်း ၁၀၀။",navHome:"ပင်မ",navTraining:"ဂိမ်းများ",navProgress:"တိုးတက်မှု",navProfile:"ဇာတ်ကောင်",smartLocked:"ပိတ်ထားသည် · လေ့ကျင့်မှု ၃ ကြိမ်နှင့် အဖြေ ၃၀ လိုအပ်"},
be:{introKicker:"期末テスト · 中級1",introTitle:"Падрыхтуйся да семестравага экзамену",introLead:"Моўная школа Akamonkai · 中級1",overviewExam:"Akamonkai · 中級1",overviewExamSub:"期末テスト — паўтарэнне за семестр",n3Sub:"Граматыка з заняткаў",kanjiSub:"漢字, патрэбныя для тэсту",themeSub:"Граматыка і лексіка па тэмах",continue:"Працягнуць",avatarKicker:"СТВАРЭННЕ ГУЛЬЦА",avatarTitle:"Выберы свайго персанажа",avatarLead:"Выберы персанажа і прыдумай яму мянушку.",avatarPreview:"Твой напарнік у вучобе",nickname:"Мянушка",avatarLocked:"Пазней змяніць персанажа будзе нельга.",createPlayer:"Стварыць персанажа",playerCardLabel:"КАРТКА ГУЛЬЦА",playerDetails:"Мая картка",studyLabel:"ЗОНА НАВУЧАННЯ",revisionTitle:"Паўтарэнне",revisionSub:"МЭТА: 期末テスト",available:"Даступна →",classReview:"Граматыка з заняткаў",comingSoon:"Хутка",testKanji:"漢字 для тэсту",gameTitle:"МІНІ-ГУЛЬНІ",gameLead:"Пераходзь у рэжым гульца і атрымлівай XP за выкананне задач.",bossDesc:"undefined",bossXp:"Бонус за выклік: +15 XP",survivalDesc:"Працягвай, пакуль не памылішся ўпершыню.",survivalXp:"Бонус за серыю правільных адказаў",smartDesc:"На тэхнічным абслугоўванні.",smartXp:"Будзе даступны пазней.",timedDesc:"10 пытанняў. 5 хвілін. Наперад!",timedXp:"Бонус за вынік: +15 XP",xpRule:"+8 XP за кожны правільны адказ",settingsKicker:"ПЕРСАНАЛІЗАЦЫЯ",settingsTitle:"Налады",settingsLead:"Змяняй мову і мянушку. Персанаж застанецца ранейшым.",languageSetting:"Мова",saveSettings:"Захаваць",experienceMode:"Рэжым сайта",experienceModeDesc:"Ты можаш у любы час вярнуцца да арыгінальнага інтэрфейсу.",personalizedMode:"Персаналізаваны рэжым",personalizedDesc:"Персанаж, прагрэс, узнагароды і статыстыка.",classicMode:"Класічны рэжым",classicDesc:"Арыгінальны інтэрфейс без персанажа і гульнявых элементаў.",back:"Назад",saved:"Змены захаваны.",playerDefault:"Гулец",trainingTitle:"Міні-гульні",trainingLead:"Выберы выклік.",progressTitle:"Прагрэс",profileTitle:"Картка персанажа",profileLead:"Твой узровень, статыстыка і значкі.",badgesLabel:"Значкі",titlesLabel:"Ганаровыя тытулы",titlesHint:"Адкрывай тытулы па меры прагрэсу і выбірай той, які адлюстроўвае твой шлях.",badgePinHint:"Выберы адкрыты значок, каб прышпіліць яго да аватара. Націсні яшчэ раз, каб зняць.",equippedTitleLabel:"АБРАНЫ ТЫТУЛ",titleEquipped:"Абраны",titleUnlocked:"Адкрыты",titleLocked:"Закрыты",titlesUnlockedCount:"адкрыта",calendarLabel:"Каляндар актыўнасці",journalLabel:"Журнал навучання",sessionsLabel:"Завершаныя сесіі",accuracyLabel:"Агульная дакладнасць",answersLabel:"Адказы",levelLabel:"Узровень",defaultTitle:"Пачатковец",classicTrainingDesc:"Усе 100 пытанняў з васьмі раздзелаў.",navHome:"Галоўная",navTraining:"Міні-гульні",navProgress:"Прагрэс",navProfile:"Персанаж",smartLocked:"Заблакавана · патрэбны 3 сесіі і 30 адказаў"}
};

const PAGE_TEXT={
fr:{
dashboardProgress:"Progression et stats",dashboardSessions:"Sessions enregistrées",dashboardCountdown:"Compte à rebours",
progressEyebrow:"TON PARCOURS",progressIntro:"Une vue claire de tes résultats par matière et de tes habitudes de révision.",progressSubjects:"Résultats par matière",progressModes:"Répartition par mode de jeu",progressChapters:"Grammaire N2 · résultats par chapitre",
sessionsEyebrow:"TON HISTORIQUE",sessionsTitle:"Sessions enregistrées",sessionsIntro:"Toutes tes sessions, terminées ou en cours, avec les scores et le détail de chaque erreur.",
countdownEyebrow:"MISSION // 期末テスト",countdownTitle:"Le compte à rebours final",countdownSubtitle:"中級1 · Mercredi 9 décembre 2026 · 13:30 (Japon)",days:"JOURS",hours:"HEURES",minutes:"MINUTES",seconds:"SECONDES",countdownMotivation:"Chaque minute compte. Révise intelligemment, pas dans la panique.",countdownBack:"Retour à l'accueil",countdownDone:"L'heure de l'examen est arrivée.",countdownGoodLuck:"Bonne chance !",
navMain:"Navigation principale",navSessions:"Sessions",navStats:"Stats",
kpiAccuracy:"Réussite globale",kpiCorrect:"bonnes réponses sur",kpiCompleted:"Sessions terminées",kpiStarted:"sur les sessions commencées",kpiActive:"En cours",kpiActiveSub:"Sessions non terminées",kpiXp:"XP accumulés",kpiXpSub:"XP gagnés avec les mini-jeux",progressSessionUnit:"session(s)",progressCompletedUnit:"terminée(s)",progressAnswers:"bonnes réponses",progressBest:"Meilleur résultat",progressNoData:"Tes résultats apparaîtront après tes premières réponses.",progressChapterEmpty:"Les résultats par chapitre apparaîtront après tes premières sessions de grammaire N2.",
gameExplainKicker:"GAGNE DE L’XP · C’EST SIMPLE",gameXpRules:"Chaque bonne réponse : +8 XP",
modeClassicTitle:"Révision classique",modeBossTitle:"Boss",modeSurvivalTitle:"Survival",modeSmartTitle:"Smart Review",modeTimedTitle:"Time Attack",
modeClassicDesc:"Réponds aux 100 questions de grammaire N2. Tu peux avancer à ton rythme et consulter les explications.",modeBossDesc:"Un mélange aléatoire de toutes les notions de grammaire N2.",modeSurvivalDesc:"Le Survival contient 100 questions et s’arrête à ta première mauvaise réponse ou question passée. Pour un perfect clear, réussis les 100 questions sans erreur ni passage : bonus spécial garanti de +100 XP, en plus des XP habituels. Le bonus de série vaut +2 XP toutes les 5 bonnes réponses (maximum +20 XP).",modeSmartDesc:"Une sélection de questions basée sur les notions qui te posent le plus de difficultés.",modeSmartLocked:"Ce mode cible tes points faibles. Il se débloque après 3 sessions terminées et 30 réponses.",modeTimedDesc:"Tu disposes de 5 minutes pour répondre au maximum de questions.",
gameChooseContent:"Choisis le contenu",gameMixed:"Tout mélangé",gameGrammarN2:"Grammaire N2",gameN3Coming:"Grammaire N3 — bientôt disponible",gameVocabComing:"Vocabulaire",gameKanjiComing:"漢字 — bientôt disponible",gameBack:"Retour",gameStart:"Commencer",smartLockedAlert:"Smart Review se débloque après 3 sessions terminées et 30 réponses.",smartMoreSessionsAlert:"Continue quelques sessions pour identifier tes points faibles.",gameChooseChallenge:"Choisis ton défi.",
sessionsErrorTitle:"Erreurs détaillées",sessionsNotAnswered:"Non répondu",sessionsUnavailable:"Réponse indisponible",sessionsYourAnswer:"Ta réponse :",sessionsCorrectAnswer:"Bonne réponse :",sessionsNoErrors:"Aucune erreur dans cette session.",sessionsProvisional:"score provisoire",sessionsAccuracyProvisional:"de réussite provisoire",sessionsQuestions:"questions",sessionsPerfect:"Session parfaite"
},
en:{
dashboardProgress:"Progress & stats",dashboardSessions:"Saved sessions",dashboardCountdown:"Countdown",
progressEyebrow:"YOUR PROGRESS",progressIntro:"A clear overview of your results by subject and your study habits.",progressSubjects:"Results by subject",progressModes:"Results by game mode",progressChapters:"N2 grammar · results by chapter",
sessionsEyebrow:"YOUR HISTORY",sessionsTitle:"Saved sessions",sessionsIntro:"All your sessions, completed or in progress, with scores and details of each mistake.",
countdownEyebrow:"MISSION // 期末テスト",countdownTitle:"The final countdown",countdownSubtitle:"中級1 · Wednesday, December 9, 2026 · 1:30 PM (Japan)",days:"DAYS",hours:"HOURS",minutes:"MINUTES",seconds:"SECONDS",countdownMotivation:"Every minute counts. Study smart, not in a panic.",countdownBack:"Back to home",countdownDone:"Exam time has arrived.",countdownGoodLuck:"Good luck!",
navMain:"Main navigation",navSessions:"Sessions",navStats:"Stats",
kpiAccuracy:"Overall accuracy",kpiCorrect:"correct answers out of",kpiCompleted:"Completed sessions",kpiStarted:"of sessions started",kpiActive:"In progress",kpiActiveSub:"Unfinished sessions",kpiXp:"Total XP",kpiXpSub:"XP earned in mini-games",progressSessionUnit:"session(s)",progressCompletedUnit:"completed",progressAnswers:"correct answers",progressBest:"Best result",progressNoData:"Your results will appear after your first answers.",progressChapterEmpty:"Chapter results will appear after your first N2 grammar sessions.",
gameExplainKicker:"EARN XP · IT’S SIMPLE",gameXpRules:"Every correct answer: +8 XP",
modeClassicTitle:"Classic review",modeBossTitle:"Boss",modeSurvivalTitle:"Survival",modeSmartTitle:"Smart Review",modeTimedTitle:"Time Attack",
modeClassicDesc:"Answer all 100 N2 grammar questions at your own pace and check the explanations.",modeBossDesc:"A random mix of all N2 grammar topics.",modeSurvivalDesc:"Survival has 100 questions and ends at your first incorrect or skipped answer. Answer all 100 correctly without skipping for a guaranteed special +100 XP perfect-clear bonus, on top of the usual XP. The streak bonus is +2 XP for every 5 correct answers (up to +20 XP).",modeSmartDesc:"A set of questions selected from the topics you find most difficult.",modeSmartLocked:"This mode targets your weak points. It unlocks after 3 completed sessions and 30 answers.",modeTimedDesc:"You have 5 minutes to answer as many questions as possible.",
gameChooseContent:"Choose your content",gameMixed:"Mixed questions",gameGrammarN2:"N2 grammar",gameN3Coming:"N3 grammar — coming soon",gameVocabComing:"Vocabulary",gameKanjiComing:"漢字 — coming soon",gameBack:"Back",gameStart:"Start",smartLockedAlert:"Smart Review unlocks after 3 completed sessions and 30 answers.",smartMoreSessionsAlert:"Complete a few more sessions to identify your weak points.",gameChooseChallenge:"Choose your challenge.",
sessionsErrorTitle:"Detailed errors",sessionsNotAnswered:"Not answered",sessionsUnavailable:"Answer unavailable",sessionsYourAnswer:"Your answer:",sessionsCorrectAnswer:"Correct answer:",sessionsNoErrors:"No mistakes in this session.",sessionsProvisional:"provisional score",sessionsAccuracyProvisional:"provisional accuracy",sessionsQuestions:"questions",sessionsPerfect:"Perfect session"
},
vi:{
dashboardProgress:"Tiến độ và thống kê",dashboardSessions:"Các buổi đã lưu",dashboardCountdown:"Đếm ngược",
progressEyebrow:"TIẾN ĐỘ CỦA BẠN",progressIntro:"Tổng quan kết quả theo môn học và thói quen ôn tập.",progressSubjects:"Kết quả theo môn học",progressModes:"Kết quả theo chế độ chơi",progressChapters:"Ngữ pháp N2 · kết quả theo bài",
sessionsEyebrow:"LỊCH SỬ CỦA BẠN",sessionsTitle:"Các buổi học đã lưu",sessionsIntro:"Tất cả buổi học đã hoàn thành hoặc đang thực hiện, kèm điểm số và chi tiết lỗi.",
countdownEyebrow:"NHIỆM VỤ // 期末テスト",countdownTitle:"Đếm ngược đến kỳ thi",countdownSubtitle:"中級1 · Thứ Tư, ngày 9 tháng 12 năm 2026 · 13:30 (Nhật Bản)",days:"NGÀY",hours:"GIỜ",minutes:"PHÚT",seconds:"GIÂY",countdownMotivation:"Mỗi phút đều quan trọng. Hãy ôn tập thông minh, đừng hoảng loạn.",countdownBack:"Về trang chủ",countdownDone:"Đã đến giờ thi.",countdownGoodLuck:"Chúc may mắn!",
navMain:"Điều hướng chính",navSessions:"Lịch sử",navStats:"Thống kê",
kpiAccuracy:"Tỷ lệ chính xác",kpiCorrect:"câu đúng trên tổng số",kpiCompleted:"Buổi đã hoàn thành",kpiStarted:"trên tổng số buổi",kpiActive:"Đang thực hiện",kpiActiveSub:"Buổi chưa hoàn thành",kpiXp:"Tổng XP",kpiXpSub:"XP kiếm được từ trò chơi",progressSessionUnit:"buổi",progressCompletedUnit:"đã hoàn thành",progressAnswers:"câu đúng",progressBest:"Kết quả tốt nhất",progressNoData:"Kết quả sẽ xuất hiện sau khi bạn trả lời câu hỏi.",progressChapterEmpty:"Kết quả theo bài sẽ xuất hiện sau những buổi ngữ pháp N2 đầu tiên.",
gameExplainKicker:"KIẾM XP · THẬT ĐƠN GIẢN",gameXpRules:"Mỗi câu trả lời đúng: +8 XP",
modeClassicTitle:"Ôn tập cổ điển",modeBossTitle:"Boss",modeSurvivalTitle:"Survival",modeSmartTitle:"Smart Review",modeTimedTitle:"Time Attack",
modeClassicDesc:"Trả lời 100 câu ngữ pháp N2 theo tốc độ của bạn và xem phần giải thích.",modeBossDesc:"Kết hợp ngẫu nhiên tất cả các chủ điểm ngữ pháp N2.",modeSurvivalDesc:"Survival có 100 câu và kết thúc khi bạn trả lời sai hoặc bỏ qua câu đầu tiên. Trả lời đúng cả 100 câu, không bỏ qua câu nào để nhận chắc chắn thưởng đặc biệt +100 XP, ngoài XP thông thường. Thưởng chuỗi: +2 XP mỗi 5 câu đúng, tối đa +20 XP.",modeSmartDesc:"Các câu hỏi được chọn dựa trên những phần bạn còn yếu.",modeSmartLocked:"Chế độ này tập trung vào điểm yếu của bạn. Mở khóa sau 3 buổi hoàn thành và 30 câu trả lời.",modeTimedDesc:"Bạn có 5 phút để trả lời càng nhiều câu càng tốt.",
gameChooseContent:"Chọn nội dung",gameMixed:"Trộn tất cả",gameGrammarN2:"Ngữ pháp N2",gameN3Coming:"Ngữ pháp N3 — sắp ra mắt",gameVocabComing:"Từ vựng",gameKanjiComing:"漢字 — sắp ra mắt",gameBack:"Quay lại",gameStart:"Bắt đầu",smartLockedAlert:"Smart Review mở khóa sau 3 buổi hoàn thành và 30 câu trả lời.",smartMoreSessionsAlert:"Hãy hoàn thành thêm vài buổi để xác định điểm yếu.",gameChooseChallenge:"Chọn thử thách của bạn.",
sessionsErrorTitle:"Chi tiết lỗi",sessionsNotAnswered:"Chưa trả lời",sessionsUnavailable:"Không có câu trả lời",sessionsYourAnswer:"Câu trả lời của bạn:",sessionsCorrectAnswer:"Đáp án đúng:",sessionsNoErrors:"Không có lỗi trong buổi này.",sessionsProvisional:"điểm tạm tính",sessionsAccuracyProvisional:"tỷ lệ đúng tạm tính",sessionsQuestions:"câu hỏi",sessionsPerfect:"Buổi hoàn hảo"
},
"zh-CN":{
dashboardProgress:"学习进度与统计",dashboardSessions:"已保存的练习",dashboardCountdown:"考试倒计时",
progressEyebrow:"学习进度",progressIntro:"清晰查看各科成绩和复习习惯。",progressSubjects:"各科成绩",progressModes:"各游戏模式成绩",progressChapters:"N2语法 · 各课成绩",
sessionsEyebrow:"学习记录",sessionsTitle:"已保存的练习",sessionsIntro:"查看所有已完成或进行中的练习、分数以及错误详情。",
countdownEyebrow:"任务 // 期末テスト",countdownTitle:"期末考试倒计时",countdownSubtitle:"中級1 · 2026年12月9日 星期三 · 13:30（日本时间）",days:"天",hours:"小时",minutes:"分钟",seconds:"秒",countdownMotivation:"每一分钟都很重要。合理复习，不必慌张。",countdownBack:"返回首页",countdownDone:"考试时间到了。",countdownGoodLuck:"祝你好运！",
navMain:"主导航",navSessions:"记录",navStats:"统计",
kpiAccuracy:"总体正确率",kpiCorrect:"道题答对，共",kpiCompleted:"已完成练习",kpiStarted:"次练习中",kpiActive:"进行中",kpiActiveSub:"尚未完成的练习",kpiXp:"累计 XP",kpiXpSub:"通过迷你游戏获得的 XP",progressSessionUnit:"次",progressCompletedUnit:"已完成",progressAnswers:"道正确题目",progressBest:"最佳成绩",progressNoData:"开始答题后，这里会显示你的成绩。",progressChapterEmpty:"完成最初的 N2 语法练习后，这里会显示各课成绩。",
gameExplainKicker:"赚取 XP · 规则很简单",gameXpRules:"每答对一题：+8 XP",
modeClassicTitle:"经典复习",modeBossTitle:"Boss挑战",modeSurvivalTitle:"生存模式",modeSmartTitle:"智能复习",modeTimedTitle:"限时挑战",
modeClassicDesc:"按照自己的节奏完成全部 100 道 N2 语法题，并查看讲解。",modeBossDesc:"随机混合所有 N2 语法知识点。",modeSurvivalDesc:"生存模式共 100 题，第一次答错或跳过题目时结束。若 100 题全部答对且没有跳题，即可保证额外获得 +100 XP 完美通关奖励。连续答对奖励为每 5 题 +2 XP，最多 +20 XP。",modeSmartDesc:"根据你较薄弱的语法知识点选择题目。",modeSmartLocked:"此模式针对薄弱项目。完成 3 次练习并回答 30 题后解锁。",modeTimedDesc:"你有 5 分钟时间，尽可能多地回答问题。",
gameChooseContent:"选择题目内容",gameMixed:"混合题目",gameGrammarN2:"N2语法",gameN3Coming:"N3语法 — 即将开放",gameVocabComing:"词汇",gameKanjiComing:"漢字 — 即将开放",gameBack:"返回",gameStart:"开始",smartLockedAlert:"完成 3 次练习并回答 30 题后即可解锁 Smart Review。",smartMoreSessionsAlert:"再完成几次练习，以便识别你的薄弱点。",gameChooseChallenge:"选择挑战。",
sessionsErrorTitle:"错误详情",sessionsNotAnswered:"未作答",sessionsUnavailable:"无法获取答案",sessionsYourAnswer:"你的答案：",sessionsCorrectAnswer:"正确答案：",sessionsNoErrors:"本次练习没有错误。",sessionsProvisional:"暂时得分",sessionsAccuracyProvisional:"暂时正确率",sessionsQuestions:"题",sessionsPerfect:"完美练习"
},
"zh-TW":{
dashboardProgress:"學習進度與統計",dashboardSessions:"已儲存的練習",dashboardCountdown:"考試倒數",
progressEyebrow:"學習進度",progressIntro:"清楚查看各科成績與複習習慣。",progressSubjects:"各科成績",progressModes:"各遊戲模式成績",progressChapters:"N2文法 · 各課成績",
sessionsEyebrow:"學習紀錄",sessionsTitle:"已儲存的練習",sessionsIntro:"查看所有已完成或進行中的練習、分數及錯誤詳情。",
countdownEyebrow:"任務 // 期末テスト",countdownTitle:"期末考試倒數",countdownSubtitle:"中級1 · 2026年12月9日 星期三 · 13:30（日本時間）",days:"天",hours:"小時",minutes:"分鐘",seconds:"秒",countdownMotivation:"每一分鐘都很重要。聰明複習，不必慌張。",countdownBack:"返回首頁",countdownDone:"考試時間到了。",countdownGoodLuck:"祝你好運！",
navMain:"主要導覽",navSessions:"紀錄",navStats:"統計",
kpiAccuracy:"整體正確率",kpiCorrect:"題答對，共",kpiCompleted:"已完成練習",kpiStarted:"次練習中",kpiActive:"進行中",kpiActiveSub:"尚未完成的練習",kpiXp:"累積 XP",kpiXpSub:"透過迷你遊戲獲得的 XP",progressSessionUnit:"次",progressCompletedUnit:"已完成",progressAnswers:"題答對",progressBest:"最佳成績",progressNoData:"開始作答後，這裡會顯示你的成績。",progressChapterEmpty:"完成最初的 N2 文法練習後，這裡會顯示各課成績。",
gameExplainKicker:"賺取 XP · 規則很簡單",gameXpRules:"每答對一題：+8 XP",
modeClassicTitle:"經典複習",modeBossTitle:"Boss挑戰",modeSurvivalTitle:"生存模式",modeSmartTitle:"智慧複習",modeTimedTitle:"限時挑戰",
modeClassicDesc:"按照自己的步調完成全部 100 道 N2 文法題，並查看解說。",modeBossDesc:"隨機混合所有 N2 文法項目。",modeSurvivalDesc:"生存模式共 100 題，第一次答錯或跳過題目時結束。若 100 題全部答對且沒有跳題，即可保證額外獲得 +100 XP 完美通關獎勵。連續答對獎勵為每 5 題 +2 XP，最多 +20 XP。",modeSmartDesc:"根據你較弱的文法項目挑選題目。",modeSmartLocked:"此模式針對弱項。完成 3 次練習並回答 30 題後解鎖。",modeTimedDesc:"你有 5 分鐘時間，盡可能回答更多題目。",
gameChooseContent:"選擇題目內容",gameMixed:"混合題目",gameGrammarN2:"N2文法",gameN3Coming:"N3文法 — 即將開放",gameVocabComing:"詞彙",gameKanjiComing:"漢字 — 即將開放",gameBack:"返回",gameStart:"開始",smartLockedAlert:"完成 3 次練習並回答 30 題後即可解鎖 Smart Review。",smartMoreSessionsAlert:"再完成幾次練習，以便找出你的弱項。",gameChooseChallenge:"選擇你的挑戰。",
sessionsErrorTitle:"錯誤詳情",sessionsNotAnswered:"未作答",sessionsUnavailable:"無法取得答案",sessionsYourAnswer:"你的答案：",sessionsCorrectAnswer:"正確答案：",sessionsNoErrors:"本次練習沒有錯誤。",sessionsProvisional:"暫時計分",sessionsAccuracyProvisional:"暫時正確率",sessionsQuestions:"題",sessionsPerfect:"完美練習"
},
ko:{
dashboardProgress:"학습 진행 및 통계",dashboardSessions:"저장된 학습 기록",dashboardCountdown:"시험 카운트다운",
progressEyebrow:"학습 진행 상황",progressIntro:"과목별 결과와 학습 습관을 한눈에 확인하세요.",progressSubjects:"과목별 결과",progressModes:"게임 모드별 결과",progressChapters:"N2 문법 · 단원별 결과",
sessionsEyebrow:"학습 기록",sessionsTitle:"저장된 학습 기록",sessionsIntro:"완료했거나 진행 중인 모든 학습 세션과 점수 및 오답 세부 정보를 확인하세요.",
countdownEyebrow:"미션 // 期末テスト",countdownTitle:"시험 카운트다운",countdownSubtitle:"中級1 · 2026년 12월 9일 수요일 · 13:30 (일본)",days:"일",hours:"시간",minutes:"분",seconds:"초",countdownMotivation:"매 순간이 중요합니다. 조급해하지 말고 현명하게 복습하세요.",countdownBack:"홈으로 돌아가기",countdownDone:"시험 시간이 되었습니다.",countdownGoodLuck:"행운을 빕니다!",
navMain:"주요 메뉴",navSessions:"세션",navStats:"통계",
kpiAccuracy:"전체 정답률",kpiCorrect:"개 정답 / 전체",kpiCompleted:"완료한 세션",kpiStarted:"시작한 세션 중",kpiActive:"진행 중",kpiActiveSub:"완료되지 않은 세션",kpiXp:"누적 XP",kpiXpSub:"미니 게임으로 획득한 XP",progressSessionUnit:"회",progressCompletedUnit:"완료",progressAnswers:"개 정답",progressBest:"최고 결과",progressNoData:"문제에 답하면 결과가 여기에 표시됩니다.",progressChapterEmpty:"N2 문법 학습을 시작하면 단원별 결과가 여기에 표시됩니다.",
gameExplainKicker:"XP 획득 · 간단한 규칙",gameXpRules:"정답 하나당 +8 XP",
modeClassicTitle:"클래식 복습",modeBossTitle:"Boss",modeSurvivalTitle:"Survival",modeSmartTitle:"Smart Review",modeTimedTitle:"Time Attack",
modeClassicDesc:"원하는 속도로 N2 문법 100문제에 답하고 해설을 확인하세요.",modeBossDesc:"모든 N2 문법 항목을 무작위로 섞어 출제합니다.",modeSurvivalDesc:"Survival은 100문제로 구성되며 처음 오답을 내거나 문제를 건너뛰면 종료됩니다. 100문제를 모두 맞히고 건너뛰지 않으면 일반 XP 외에 특별 보너스 +100 XP를 확정으로 받습니다. 연속 정답 보너스는 5문제마다 +2 XP, 최대 +20 XP입니다.",modeSmartDesc:"어려움을 느끼는 문법 항목을 중심으로 문제를 선택합니다.",modeSmartLocked:"약점을 집중 연습하는 모드입니다. 세션 3회 완료 및 30문제 답변 후 잠금 해제됩니다.",modeTimedDesc:"5분 동안 최대한 많은 문제에 답하세요.",
gameChooseContent:"문제 범위를 선택하세요",gameMixed:"전체 혼합",gameGrammarN2:"N2 문법",gameN3Coming:"N3 문법 — 준비 중",gameVocabComing:"어휘",gameKanjiComing:"漢字 — 준비 중",gameBack:"뒤로",gameStart:"시작",smartLockedAlert:"세션 3회 완료 및 30문제 답변 후 Smart Review가 잠금 해제됩니다.",smartMoreSessionsAlert:"약점을 파악할 수 있도록 몇 개의 세션을 더 완료하세요.",gameChooseChallenge:"도전을 선택하세요.",
sessionsErrorTitle:"오답 세부 정보",sessionsNotAnswered:"미응답",sessionsUnavailable:"답변을 확인할 수 없음",sessionsYourAnswer:"내 답변:",sessionsCorrectAnswer:"정답:",sessionsNoErrors:"이 세션에는 오답이 없습니다.",sessionsProvisional:"임시 점수",sessionsAccuracyProvisional:"임시 정답률",sessionsQuestions:"문항",sessionsPerfect:"완벽한 세션"
},
es:{
dashboardProgress:"Progreso y estadísticas",dashboardSessions:"Sesiones guardadas",dashboardCountdown:"Cuenta atrás",
progressEyebrow:"TU PROGRESO",progressIntro:"Consulta claramente tus resultados por materia y tus hábitos de estudio.",progressSubjects:"Resultados por materia",progressModes:"Resultados por modo de juego",progressChapters:"Gramática N2 · resultados por capítulo",
sessionsEyebrow:"TU HISTORIAL",sessionsTitle:"Sesiones guardadas",sessionsIntro:"Todas tus sesiones, terminadas o en curso, con puntuaciones y detalles de cada error.",
countdownEyebrow:"MISIÓN // 期末テスト",countdownTitle:"La cuenta atrás final",countdownSubtitle:"中級1 · Miércoles 9 de diciembre de 2026 · 13:30 (Japón)",days:"DÍAS",hours:"HORAS",minutes:"MINUTOS",seconds:"SEGUNDOS",countdownMotivation:"Cada minuto cuenta. Repasa con inteligencia y sin agobios.",countdownBack:"Volver al inicio",countdownDone:"Ha llegado la hora del examen.",countdownGoodLuck:"¡Buena suerte!",
navMain:"Navegación principal",navSessions:"Sesiones",navStats:"Estadísticas",
kpiAccuracy:"Acierto global",kpiCorrect:"respuestas correctas de",kpiCompleted:"Sesiones completadas",kpiStarted:"del total de sesiones iniciadas",kpiActive:"En curso",kpiActiveSub:"Sesiones sin terminar",kpiXp:"XP acumulados",kpiXpSub:"XP ganados en los minijuegos",progressSessionUnit:"sesión(es)",progressCompletedUnit:"completada(s)",progressAnswers:"respuestas correctas",progressBest:"Mejor resultado",progressNoData:"Tus resultados aparecerán después de tus primeras respuestas.",progressChapterEmpty:"Los resultados por capítulo aparecerán después de tus primeras sesiones de gramática N2.",
gameExplainKicker:"GANA XP · ASÍ DE FÁCIL",gameXpRules:"Cada respuesta correcta: +8 XP",
modeClassicTitle:"Repaso clásico",modeBossTitle:"Boss",modeSurvivalTitle:"Survival",modeSmartTitle:"Smart Review",modeTimedTitle:"Time Attack",
modeClassicDesc:"Responde a las 100 preguntas de gramática N2 a tu ritmo y consulta las explicaciones.",modeBossDesc:"Una mezcla aleatoria de todos los temas de gramática N2.",modeSurvivalDesc:"Survival tiene 100 preguntas y termina al primer error o pregunta omitida. Si aciertas las 100 sin omitir ninguna, recibirás un bonus especial garantizado de +100 XP, además del XP habitual. El bonus de racha es de +2 XP cada 5 aciertos, hasta +20 XP.",modeSmartDesc:"Preguntas seleccionadas a partir de los temas que más te cuestan.",modeSmartLocked:"Este modo trabaja tus puntos débiles. Se desbloquea tras 3 sesiones completadas y 30 respuestas.",modeTimedDesc:"Tienes 5 minutos para responder tantas preguntas como puedas.",
gameChooseContent:"Elige el contenido",gameMixed:"Todo mezclado",gameGrammarN2:"Gramática N2",gameN3Coming:"Gramática N3 — próximamente",gameVocabComing:"Vocabulario",gameKanjiComing:"漢字 — próximamente",gameBack:"Volver",gameStart:"Empezar",smartLockedAlert:"Smart Review se desbloquea tras 3 sesiones completadas y 30 respuestas.",smartMoreSessionsAlert:"Completa algunas sesiones más para identificar tus puntos débiles.",gameChooseChallenge:"Elige tu desafío.",
sessionsErrorTitle:"Errores detallados",sessionsNotAnswered:"Sin responder",sessionsUnavailable:"Respuesta no disponible",sessionsYourAnswer:"Tu respuesta:",sessionsCorrectAnswer:"Respuesta correcta:",sessionsNoErrors:"No hay errores en esta sesión.",sessionsProvisional:"puntuación provisional",sessionsAccuracyProvisional:"aciertos provisionales",sessionsQuestions:"preguntas",sessionsPerfect:"Sesión perfecta"
},
it:{
dashboardProgress:"Progressi e statistiche",dashboardSessions:"Sessioni salvate",dashboardCountdown:"Conto alla rovescia",
progressEyebrow:"I TUOI PROGRESSI",progressIntro:"Una panoramica chiara dei risultati per materia e delle tue abitudini di studio.",progressSubjects:"Risultati per materia",progressModes:"Risultati per modalità di gioco",progressChapters:"Grammatica N2 · risultati per capitolo",
sessionsEyebrow:"LA TUA CRONOLOGIA",sessionsTitle:"Sessioni salvate",sessionsIntro:"Tutte le sessioni, completate o in corso, con punteggi e dettagli di ogni errore.",
countdownEyebrow:"MISSIONE // 期末テスト",countdownTitle:"Il conto alla rovescia finale",countdownSubtitle:"中級1 · Mercoledì 9 dicembre 2026 · 13:30 (Giappone)",days:"GIORNI",hours:"ORE",minutes:"MINUTI",seconds:"SECONDI",countdownMotivation:"Ogni minuto conta. Ripassa con metodo, senza farti prendere dal panico.",countdownBack:"Torna alla home",countdownDone:"È arrivato il momento dell'esame.",countdownGoodLuck:"In bocca al lupo!",
navMain:"Navigazione principale",navSessions:"Sessioni",navStats:"Statistiche",
kpiAccuracy:"Precisione complessiva",kpiCorrect:"risposte corrette su",kpiCompleted:"Sessioni completate",kpiStarted:"sul totale delle sessioni iniziate",kpiActive:"In corso",kpiActiveSub:"Sessioni non completate",kpiXp:"XP totali",kpiXpSub:"XP ottenuti con i minigiochi",progressSessionUnit:"sessione/i",progressCompletedUnit:"completata/e",progressAnswers:"risposte corrette",progressBest:"Miglior risultato",progressNoData:"I risultati appariranno dopo le tue prime risposte.",progressChapterEmpty:"I risultati per capitolo appariranno dopo le prime sessioni di grammatica N2.",
gameExplainKicker:"GUADAGNA XP · È SEMPLICE",gameXpRules:"Ogni risposta corretta: +8 XP",
modeClassicTitle:"Ripasso classico",modeBossTitle:"Boss",modeSurvivalTitle:"Survival",modeSmartTitle:"Smart Review",modeTimedTitle:"Time Attack",
modeClassicDesc:"Rispondi alle 100 domande di grammatica N2 al tuo ritmo e consulta le spiegazioni.",modeBossDesc:"Un mix casuale di tutti gli argomenti di grammatica N2.",modeSurvivalDesc:"Survival contiene 100 domande e termina al primo errore o alla prima domanda saltata. Se rispondi correttamente a tutte e 100 senza saltarne nessuna, ricevi un bonus speciale garantito di +100 XP, oltre agli XP abituali. Bonus serie: +2 XP ogni 5 risposte corrette, fino a +20 XP.",modeSmartDesc:"Domande selezionate in base agli argomenti che trovi più difficili.",modeSmartLocked:"Questa modalità si concentra sui tuoi punti deboli. Si sblocca dopo 3 sessioni completate e 30 risposte.",modeTimedDesc:"Hai 5 minuti per rispondere al maggior numero possibile di domande.",
gameChooseContent:"Scegli il contenuto",gameMixed:"Tutto misto",gameGrammarN2:"Grammatica N2",gameN3Coming:"Grammatica N3 — prossimamente",gameVocabComing:"Vocabolario",gameKanjiComing:"漢字 — prossimamente",gameBack:"Indietro",gameStart:"Inizia",smartLockedAlert:"Smart Review si sblocca dopo 3 sessioni completate e 30 risposte.",smartMoreSessionsAlert:"Completa qualche altra sessione per individuare i tuoi punti deboli.",gameChooseChallenge:"Scegli la tua sfida.",
sessionsErrorTitle:"Errori dettagliati",sessionsNotAnswered:"Senza risposta",sessionsUnavailable:"Risposta non disponibile",sessionsYourAnswer:"La tua risposta:",sessionsCorrectAnswer:"Risposta corretta:",sessionsNoErrors:"Nessun errore in questa sessione.",sessionsProvisional:"punteggio provvisorio",sessionsAccuracyProvisional:"precisione provvisoria",sessionsQuestions:"domande",sessionsPerfect:"Sessione perfetta"
},
ne:{
dashboardProgress:"प्रगति र तथ्याङ्क",dashboardSessions:"सुरक्षित सत्रहरू",dashboardCountdown:"परीक्षा काउन्टडाउन",
progressEyebrow:"तपाईंको प्रगति",progressIntro:"विषयअनुसार नतिजा र अध्ययन गर्ने बानीको स्पष्ट अवलोकन।",progressSubjects:"विषयअनुसार नतिजा",progressModes:"खेल मोडअनुसार नतिजा",progressChapters:"N2 व्याकरण · पाठअनुसार नतिजा",
sessionsEyebrow:"तपाईंको इतिहास",sessionsTitle:"सुरक्षित सत्रहरू",sessionsIntro:"पूरा भएका वा जारी रहेका सबै सत्र, अङ्क र गल्तीहरूको विवरण।",
countdownEyebrow:"मिसन // 期末テスト",countdownTitle:"अन्तिम परीक्षा काउन्टडाउन",countdownSubtitle:"中級1 · बुधबार, ९ डिसेम्बर २०२६ · १३:३० (जापान)",days:"दिन",hours:"घण्टा",minutes:"मिनेट",seconds:"सेकेन्ड",countdownMotivation:"हरेक मिनेट महत्त्वपूर्ण छ। आत्तिनु होइन, योजनाबद्ध रूपमा पढ्नुहोस्।",countdownBack:"गृहपृष्ठमा फर्कनुहोस्",countdownDone:"परीक्षाको समय आएको छ।",countdownGoodLuck:"शुभकामना!",
navMain:"मुख्य नेभिगेसन",navSessions:"सत्रहरू",navStats:"तथ्याङ्क",
kpiAccuracy:"समग्र शुद्धता",kpiCorrect:"मध्ये सही उत्तर",kpiCompleted:"पूरा भएका सत्र",kpiStarted:"सुरु गरिएका सत्रमध्ये",kpiActive:"जारी",kpiActiveSub:"पूरा नभएका सत्र",kpiXp:"कुल XP",kpiXpSub:"मिनी-गेमबाट कमाएको XP",progressSessionUnit:"सत्र",progressCompletedUnit:"पूरा",progressAnswers:"सही उत्तर",progressBest:"उत्कृष्ट नतिजा",progressNoData:"पहिलो प्रश्नको उत्तर दिएपछि नतिजा यहाँ देखिनेछ।",progressChapterEmpty:"N2 व्याकरणका पहिलो सत्रपछि पाठअनुसारका नतिजा यहाँ देखिनेछन्।",
gameExplainKicker:"XP कमाउनुहोस् · सजिलो नियम",gameXpRules:"प्रत्येक सही उत्तर: +8 XP",
modeClassicTitle:"सामान्य अभ्यास",modeBossTitle:"Boss",modeSurvivalTitle:"Survival",modeSmartTitle:"Smart Review",modeTimedTitle:"Time Attack",
modeClassicDesc:"आफ्नो गतिमा N2 व्याकरणका सबै 100 प्रश्नको उत्तर दिनुहोस् र व्याख्या हेर्नुहोस्।",modeBossDesc:"N2 व्याकरणका सबै विषयहरूबाट अनियमित मिश्रण।",modeSurvivalDesc:"Survival मा 100 प्रश्न छन् र पहिलो गलत वा छोडिएको उत्तरपछि समाप्त हुन्छ। सबै 100 प्रश्न सही र कुनै नछोडी पूरा गरेमा सामान्य XP का अतिरिक्त निश्चित +100 XP बोनस पाइन्छ। प्रत्येक 5 सही उत्तरमा +2 XP, अधिकतम +20 XP।",modeSmartDesc:"तपाईंलाई कठिन लागेका विषयका प्रश्नहरू छानिन्छन्।",modeSmartLocked:"यो मोड कमजोर पक्षमा केन्द्रित छ। 3 सत्र पूरा गरी 30 उत्तर दिएपछि खुल्छ।",modeTimedDesc:"5 मिनेटमा सकेसम्म धेरै प्रश्नको उत्तर दिनुहोस्।",
gameChooseContent:"सामग्री छान्नुहोस्",gameMixed:"सबै मिसाएर",gameGrammarN2:"N2 व्याकरण",gameN3Coming:"N3 व्याकरण — चाँडै आउँदैछ",gameVocabComing:"शब्दावली",gameKanjiComing:"漢字 — चाँडै आउँदैछ",gameBack:"पछाडि",gameStart:"सुरु गर्नुहोस्",smartLockedAlert:"3 सत्र पूरा गरी 30 उत्तर दिएपछि Smart Review खुल्छ।",smartMoreSessionsAlert:"कमजोर पक्ष पत्ता लगाउन केही थप सत्र पूरा गर्नुहोस्।",gameChooseChallenge:"आफ्नो चुनौती छान्नुहोस्।",
sessionsErrorTitle:"गल्तीहरूको विवरण",sessionsNotAnswered:"उत्तर नदिएको",sessionsUnavailable:"उत्तर उपलब्ध छैन",sessionsYourAnswer:"तपाईंको उत्तर:",sessionsCorrectAnswer:"सही उत्तर:",sessionsNoErrors:"यस सत्रमा कुनै गल्ती छैन।",sessionsProvisional:"अस्थायी अङ्क",sessionsAccuracyProvisional:"अस्थायी शुद्धता",sessionsQuestions:"प्रश्न",sessionsPerfect:"पूर्ण सत्र"
},
my:{
dashboardProgress:"တိုးတက်မှုနှင့် စာရင်းအင်း",dashboardSessions:"သိမ်းထားသော လေ့လာမှုများ",dashboardCountdown:"စာမေးပွဲအချိန်ရေတွက်",
progressEyebrow:"သင်၏တိုးတက်မှု",progressIntro:"ဘာသာရပ်အလိုက် ရလဒ်များနှင့် လေ့လာမှုအလေ့အထများကို ရှင်းလင်းစွာကြည့်ပါ။",progressSubjects:"ဘာသာရပ်အလိုက် ရလဒ်",progressModes:"ဂိမ်းမုဒ်အလိုက် ရလဒ်",progressChapters:"N2 သဒ္ဒါ · အခန်းအလိုက် ရလဒ်",
sessionsEyebrow:"သင်၏မှတ်တမ်း",sessionsTitle:"သိမ်းထားသော လေ့လာမှုများ",sessionsIntro:"ပြီးဆုံးပြီး သို့မဟုတ် ဆက်လက်လုပ်ဆောင်နေသော လေ့လာမှုများ၊ ရမှတ်များနှင့် အမှားအသေးစိတ်များ။",
countdownEyebrow:"မစ်ရှင် // 期末テスト",countdownTitle:"စာမေးပွဲအတွက် အချိန်ရေတွက်",countdownSubtitle:"中級1 · ၂၀၂၆ ဒီဇင်ဘာ ၉ ရက် ဗုဒ္ဓဟူးနေ့ · ၁၃:၃၀ (ဂျပန်)",days:"ရက်",hours:"နာရီ",minutes:"မိနစ်",seconds:"စက္ကန့်",countdownMotivation:"မိနစ်တိုင်း အရေးကြီးသည်။ စိတ်မပူဘဲ စနစ်တကျ ပြန်လည်လေ့လာပါ။",countdownBack:"ပင်မစာမျက်နှာသို့",countdownDone:"စာမေးပွဲအချိန် ရောက်ပါပြီ။",countdownGoodLuck:"ကံကောင်းပါစေ!",
navMain:"အဓိက လမ်းညွှန်",navSessions:"လေ့လာမှုများ",navStats:"စာရင်းအင်း",
kpiAccuracy:"စုစုပေါင်း မှန်ကန်မှု",kpiCorrect:"ခုအနက် မှန်ကန်သောအဖြေ",kpiCompleted:"ပြီးဆုံးသော လေ့လာမှုများ",kpiStarted:"စတင်ထားသော လေ့လာမှုများအနက်",kpiActive:"လုပ်ဆောင်ဆဲ",kpiActiveSub:"မပြီးဆုံးသေးသော လေ့လာမှုများ",kpiXp:"စုစုပေါင်း XP",kpiXpSub:"မီနီဂိမ်းများမှ ရရှိသော XP",progressSessionUnit:"ကြိမ်",progressCompletedUnit:"ပြီးဆုံး",progressAnswers:"အဖြေမှန်",progressBest:"အကောင်းဆုံးရလဒ်",progressNoData:"မေးခွန်းများကို စတင်ဖြေဆိုပြီးနောက် ရလဒ်များကို ဤနေရာတွင် ပြသပါမည်။",progressChapterEmpty:"N2 သဒ္ဒါကို စတင်လေ့လာပြီးနောက် အခန်းအလိုက် ရလဒ်များကို ပြသပါမည်။",
gameExplainKicker:"XP ရယူရန် · လွယ်ကူသောစည်းမျဉ်း",gameXpRules:"အဖြေမှန်တစ်ခုလျှင် +8 XP",
modeClassicTitle:"ပုံမှန်ပြန်လည်လေ့လာခြင်း",modeBossTitle:"Boss",modeSurvivalTitle:"Survival",modeSmartTitle:"Smart Review",modeTimedTitle:"Time Attack",
modeClassicDesc:"ကိုယ့်အရှိန်အတိုင်း N2 သဒ္ဒါမေးခွန်း 100 ခုလုံးကို ဖြေပြီး ရှင်းလင်းချက်များကို ကြည့်ပါ။",modeBossDesc:"N2 သဒ္ဒါအကြောင်းအရာအားလုံးကို ကျပန်းရောနှောထားသည်။",modeSurvivalDesc:"Survival တွင် မေးခွန်း 100 ခုရှိပြီး ပထမဆုံးမှားခြင်း သို့မဟုတ် ကျော်ခြင်းတွင် ရပ်သည်။ 100 ခုလုံးကို မမှားဘဲ မကျော်ဘဲ ဖြေဆိုပါက ပုံမှန် XP အပြင် အပို +100 XP ရရှိမည်။ အဖြေမှန် 5 ခုတိုင်း +2 XP၊ အများဆုံး +20 XP။",modeSmartDesc:"သင့်အတွက် ခက်ခဲသော သဒ္ဒါအကြောင်းအရာများမှ မေးခွန်းများကို ရွေးထားသည်။",modeSmartLocked:"ဤမုဒ်သည် အားနည်းသောအပိုင်းများကို လေ့ကျင့်ပေးသည်။ လေ့လာမှု 3 ကြိမ်ပြီး အဖြေ 30 ခုဖြေပြီးနောက် ဖွင့်မည်။",modeTimedDesc:"5 မိနစ်အတွင်း မေးခွန်းများကို တတ်နိုင်သမျှ ဖြေဆိုပါ။",
gameChooseContent:"အကြောင်းအရာကို ရွေးပါ",gameMixed:"အားလုံးရောနှော",gameGrammarN2:"N2 သဒ္ဒါ",gameN3Coming:"N3 သဒ္ဒါ — မကြာမီ",gameVocabComing:"ဝေါဟာရ",gameKanjiComing:"漢字 — မကြာမီ",gameBack:"နောက်သို့",gameStart:"စတင်ရန်",smartLockedAlert:"လေ့လာမှု 3 ကြိမ်ပြီး အဖြေ 30 ခုဖြေပြီးနောက် Smart Review ဖွင့်မည်။",smartMoreSessionsAlert:"အားနည်းသောအပိုင်းများကို သိရှိရန် လေ့လာမှုအချို့ ထပ်လုပ်ပါ။",gameChooseChallenge:"စိန်ခေါ်မှုကို ရွေးပါ။",
sessionsErrorTitle:"အမှားအသေးစိတ်",sessionsNotAnswered:"မဖြေဆိုရသေး",sessionsUnavailable:"အဖြေမရနိုင်ပါ",sessionsYourAnswer:"သင်၏အဖြေ:",sessionsCorrectAnswer:"အဖြေမှန်:",sessionsNoErrors:"ဤလေ့လာမှုတွင် အမှားမရှိပါ။",sessionsProvisional:"ယာယီရမှတ်",sessionsAccuracyProvisional:"ယာယီမှန်ကန်မှု",sessionsQuestions:"မေးခွန်း",sessionsPerfect:"ပြီးပြည့်စုံသော လေ့လာမှု"
},
be:{
dashboardProgress:"Прагрэс і статыстыка",dashboardSessions:"Захаваныя сесіі",dashboardCountdown:"Адлік да экзамену",
progressEyebrow:"ТВОЙ ПРАГРЭС",progressIntro:"Агляд вынікаў па прадметах і звычак паўтарэння.",progressSubjects:"Вынікі па прадметах",progressModes:"Вынікі па гульнявых рэжымах",progressChapters:"Граматыка N2 · вынікі па раздзелах",
sessionsEyebrow:"ТВАЯ ГІСТОРЫЯ",sessionsTitle:"Захаваныя сесіі",sessionsIntro:"Усе завершаныя і бягучыя сесіі, вынікі і падрабязнасці памылак.",
countdownEyebrow:"МІСІЯ // 期末テスト",countdownTitle:"Фінальны адлік",countdownSubtitle:"中級1 · Серада, 9 снежня 2026 г. · 13:30 (Японія)",days:"ДЗЁН",hours:"ГАДЗІН",minutes:"ХВІЛІН",seconds:"СЕКУНД",countdownMotivation:"Кожная хвіліна важная. Паўтарай разумна і без панікі.",countdownBack:"Вярнуцца на галоўную",countdownDone:"Час экзамену настаў.",countdownGoodLuck:"Поспехаў!",
navMain:"Галоўная навігацыя",navSessions:"Сесіі",navStats:"Статыстыка",
kpiAccuracy:"Агульная дакладнасць",kpiCorrect:"правільных адказаў з",kpiCompleted:"Завершаныя сесіі",kpiStarted:"ад усіх пачатых сесій",kpiActive:"У працэсе",kpiActiveSub:"Незавершаныя сесіі",kpiXp:"Усяго XP",kpiXpSub:"XP, атрыманыя ў міні-гульнях",progressSessionUnit:"сесій",progressCompletedUnit:"завершана",progressAnswers:"правільных адказаў",progressBest:"Найлепшы вынік",progressNoData:"Вынікі з'явяцца пасля першых адказаў.",progressChapterEmpty:"Вынікі па раздзелах з'явяцца пасля першых заняткаў граматыкай N2.",
gameExplainKicker:"ZDOBYWAJ XP · TO PROSTE",gameXpRules:"За кожны правільны адказ: +8 XP",
modeClassicTitle:"Класічнае паўтарэнне",modeBossTitle:"Boss",modeSurvivalTitle:"Survival",modeSmartTitle:"Smart Review",modeTimedTitle:"Time Attack",
modeClassicDesc:"Адкажы на ўсе 100 пытанняў граматыкі N2 у сваім тэмпе і праглядзі тлумачэнні.",modeBossDesc:"Выпадковая сумесь усіх тэм граматыкі N2.",modeSurvivalDesc:"У Survival 100 пытанняў; рэжым завяршаецца пасля першай памылкі або прапуску. Калі правільна адказаць на ўсе 100 і нічога не прапусціць, гарантавана атрымаеш дадатковыя +100 XP. Бонус серыі: +2 XP за кожныя 5 правільных адказаў, максімум +20 XP.",modeSmartDesc:"Пытанні выбіраюцца з тэм, якія даюцца табе найцяжэй.",modeSmartLocked:"Гэты рэжым дапамагае прапрацаваць слабыя месцы. Адкрыецца пасля 3 завершаных сесій і 30 адказаў.",modeTimedDesc:"За 5 хвілін адкажы на як мага большую колькасць пытанняў.",
gameChooseContent:"Выберы змест",gameMixed:"Усё разам",gameGrammarN2:"Граматыка N2",gameN3Coming:"Граматыка N3 — хутка",gameVocabComing:"Слоўнік",gameKanjiComing:"漢字 — хутка",gameBack:"Назад",gameStart:"Пачаць",smartLockedAlert:"Smart Review адкрыецца пасля 3 завершаных сесій і 30 адказаў.",smartMoreSessionsAlert:"Завяршы яшчэ некалькі сесій, каб вызначыць слабыя месцы.",gameChooseChallenge:"Выберы свой выклік.",
sessionsErrorTitle:"Падрабязнасці памылак",sessionsNotAnswered:"Без адказу",sessionsUnavailable:"Адказ недаступны",sessionsYourAnswer:"Твой адказ:",sessionsCorrectAnswer:"Правільны адказ:",sessionsNoErrors:"У гэтай сесіі няма памылак.",sessionsProvisional:"папярэдні вынік",sessionsAccuracyProvisional:"папярэдняя дакладнасць",sessionsQuestions:"пытанняў",sessionsPerfect:"Ідэальная сесія"
}
};
const PAGE_TEXT_EXTRA={
fr:{trainingEyebrow:"APPRENTISSAGE",progressStartedSuffix:"sessions commencées",chapterPrefix:"Chapitre",sessionsQuestion:"Question",arcadeKicker:"ARCADE · SYSTÈME XP"},
en:{trainingEyebrow:"TRAINING",progressStartedSuffix:"sessions started",chapterPrefix:"Chapter",sessionsQuestion:"Question",arcadeKicker:"ARCADE · XP SYSTEM"},
vi:{trainingEyebrow:"LUYỆN TẬP",progressStartedSuffix:"buổi đã bắt đầu",chapterPrefix:"Bài",sessionsQuestion:"Câu hỏi",arcadeKicker:"TRÒ CHƠI · HỆ THỐNG XP"},
"zh-CN":{trainingEyebrow:"练习",progressStartedSuffix:"次已开始的练习",chapterPrefix:"第",sessionsQuestion:"题目",arcadeKicker:"游戏区 · XP 系统"},
"zh-TW":{trainingEyebrow:"練習",progressStartedSuffix:"次已開始的練習",chapterPrefix:"第",sessionsQuestion:"題目",arcadeKicker:"遊戲區 · XP 系統"},
ko:{trainingEyebrow:"학습",progressStartedSuffix:"개의 시작한 세션",chapterPrefix:"제",sessionsQuestion:"문항",arcadeKicker:"아케이드 · XP 시스템"},
es:{trainingEyebrow:"ENTRENAMIENTO",progressStartedSuffix:"sesiones iniciadas",chapterPrefix:"Capítulo",sessionsQuestion:"Pregunta",arcadeKicker:"ARCADE · SISTEMA DE XP"},
it:{trainingEyebrow:"ALLENAMENTO",progressStartedSuffix:"sessioni iniziate",chapterPrefix:"Capitolo",sessionsQuestion:"Domanda",arcadeKicker:"ARCADE · SISTEMA XP"},
ne:{trainingEyebrow:"अभ्यास",progressStartedSuffix:"सुरु भएका सत्र",chapterPrefix:"पाठ",sessionsQuestion:"प्रश्न",arcadeKicker:"आर्केड · XP प्रणाली"},
my:{trainingEyebrow:"လေ့ကျင့်မှု",progressStartedSuffix:"စတင်ထားသော လေ့လာမှုများ",chapterPrefix:"အခန်း",sessionsQuestion:"မေးခွန်း",arcadeKicker:"ဂိမ်းဇုန် · XP စနစ်"},
be:{trainingEyebrow:"НАВУЧАННЕ",progressStartedSuffix:"пачатых сесій",chapterPrefix:"Раздзел",sessionsQuestion:"Пытанне",arcadeKicker:"АРКАДА · СІСТЭМА XP"}
};
Object.keys(PAGE_TEXT_EXTRA).forEach(lang=>Object.assign(PAGE_TEXT[lang],PAGE_TEXT_EXTRA[lang]));
function pageText(key){const lang=PAGE_TEXT[state.lang]||PAGE_TEXT.en;return lang[key]||PAGE_TEXT.en[key]||key;}
window.pageText=pageText;

function copy(){const base=D[state.lang]||D.en;const labels={fr:["Titres honorifiques","Collection de titres"],en:["Honorary titles","Title collection"],vi:["Danh hiệu","Bộ sưu tập danh hiệu"],"zh-CN":["荣誉称号","称号收藏"],"zh-TW":["榮譽稱號","稱號收藏"],ko:["명예 칭호","칭호 컬렉션"],es:["Títulos honoríficos","Colección de títulos"],it:["Titoli onorifici","Collezione di titoli"],ne:["मानार्थ उपाधिहरू","उपाधि सङ्ग्रह"],my:["ဂုဏ်ထူးဆောင် ဘွဲ့များ","ဘွဲ့စုဆောင်းမှု"],be:["Ганаровыя тытулы","Калекцыя тытулаў"]};const pair=labels[state.lang]||labels.en;return {...base,badgesLabel:pair[0],titlesLabel:pair[1]};}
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

 const setText=(selector,key)=>{const el=document.querySelector(selector);if(el)el.textContent=pageText(key);};
 const setButtonLabel=(id,key)=>{const el=$(id);if(!el)return;const span=el.querySelector("span");if(span)span.textContent=pageText(key);else if(el.firstChild&&el.firstChild.nodeType===3)el.firstChild.nodeValue=pageText(key)+" ";};
 setButtonLabel("dashboard-progress-btn","dashboardProgress");setButtonLabel("dashboard-sessions-btn","dashboardSessions");setButtonLabel("dashboard-countdown-btn","dashboardCountdown");
 setText("#screen-training .section-heading .eyebrow","trainingEyebrow");setText(".game-kicker","arcadeKicker");const trainingBack=$("training-back"),sessionsBack=$("sessions-back");if(trainingBack)trainingBack.textContent=tr("back");if(sessionsBack)sessionsBack.textContent=tr("back");
 setText("#screen-progress .section-heading .eyebrow","progressEyebrow");setText("#screen-progress .section-heading .muted","progressIntro");
 const progressPanels=document.querySelectorAll("#screen-progress .progress-panel h2");[pageText("progressSubjects"),pageText("progressModes"),pageText("progressChapters")].forEach((value,i)=>{if(progressPanels[i])progressPanels[i].textContent=value;});
 setText("#screen-sessions .section-heading .eyebrow","sessionsEyebrow");setText("#screen-sessions .section-heading h1","sessionsTitle");setText("#screen-sessions .section-heading .muted","sessionsIntro");
 setText("#screen-countdown .countdown-content .eyebrow","countdownEyebrow");setText("#screen-countdown .countdown-content h1","countdownTitle");setText("#screen-countdown .countdown-subtitle","countdownSubtitle");setText("#screen-countdown .countdown-motivation","countdownMotivation");setText("#countdown-back","countdownBack");
 ["days","hours","minutes","seconds"].forEach(key=>{const el=document.querySelector('[data-countdown="'+key+'"]');if(el&&el.nextElementSibling)el.nextElementSibling.textContent=pageText(key);});
 const navRoot=$("mobile-nav");if(navRoot)navRoot.setAttribute("aria-label",pageText("navMain"));

 const greeting=$("dashboard-greeting");if(greeting)greeting.textContent=player.name||tr("playerDefault");
 const smart=$("dashboard-smart-status");if(smart)smart.textContent=smartUnlocked()?tr("smartDesc"):tr("smartLocked");
 const title=$("training-heading");if(title)title.textContent=tr("trainingTitle");
 const intro=$("training-intro");if(intro)intro.textContent=tr("trainingLead");
 const progress=$("progress-heading");if(progress)progress.textContent=tr("progressTitle");
 const profile=$("profile-heading");if(profile)profile.textContent=tr("profileTitle");
 const profileIntro=$("profile-intro");if(profileIntro)profileIntro.textContent=tr("profileLead");
 const nav=document.querySelectorAll("#mobile-nav button small");
 [tr("navHome"),tr("navTraining"),pageText("navSessions"),pageText("navStats"),tr("navProfile")].forEach((v,i)=>{if(nav[i])nav[i].textContent=v;});
 const gear=$("settings-open");if(gear){gear.setAttribute("aria-label",tr("settingsTitle"));gear.title=tr("settingsTitle");}
 document.documentElement.lang=state.lang==="es"?"es-CL":state.lang;
 const active=document.querySelector(".screen.active");document.body.classList.toggle("onboarding-flow",!!active&&active.id.startsWith("screen-onboarding-"));
 const dashLevel=$("dashboard-level");if(dashLevel)dashLevel.textContent=tr("levelLabel")+" "+playerLevel().level;
 const profileLevel=$("profile-level");if(profileLevel)profileLevel.textContent=tr("levelLabel")+" "+playerLevel().level;
 const profileTitle=$("profile-title");if(profileTitle&&player.title==="Débutant")profileTitle.textContent=tr("defaultTitle");
 const progressHeadings=document.querySelectorAll("#screen-progress .progress-panel h2");[pageText("progressSubjects"),pageText("progressModes"),pageText("progressChapters")].forEach((value,i)=>{if(progressHeadings[i])progressHeadings[i].textContent=value;});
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
 if(code!==state.lang){player.languageChanges=(Number(player.languageChanges)||0)+1;savePlayer();}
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
 if(code!==state.lang){player.languageChanges=(Number(player.languageChanges)||0)+1;savePlayer();}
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
 ["Polyglotte","Changer la langue de l'interface cinq fois",Number(player.languageChanges||0)>=5],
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
 const titleOrnaments=["✦","王","文","♛","月","盾","蓮","龍","星","冠","⚔","∞","桜","☼","◆","羽","鏡","⚜","鳥","花","稲","波","宝","☯","剣","翼","珠","光","炎","紋","扇"];
 const titleStyles=["title-style-0","title-style-1","title-style-2","title-style-3","title-style-4","title-style-5","title-style-6","title-style-7","title-style-8","title-style-9","title-style-10","title-style-11"];
 return titles.map(([name,desc,ok],index)=>({name,desc,ok,style:titleStyles[index%titleStyles.length],ornament:titleOrnaments[index%titleOrnaments.length],index}));
}
const REWARD_BADGE_NAMES={"fr":{"first":"Premier pas","hundred":"Centenaire","perfect":"Sans faute","explorer":"Explorateur","regular":"Régulier","veteran":"Vétéran","level2":"Niveau 2","level3":"Niveau 3","level7":"Niveau 7","accurate":"Précision","arcade":"Joueur complet","streak3":"Série de 3 jours","streak7":"Série de 7 jours"},"en":{"first":"First steps","hundred":"Century","perfect":"Flawless","explorer":"Explorer","regular":"Regular","veteran":"Veteran","level2":"Level 2","level3":"Level 3","level7":"Level 7","accurate":"Accuracy","arcade":"All-rounder","streak3":"3-day streak","streak7":"7-day streak"},"vi":{"first":"Bước đầu tiên","hundred":"Trăm câu hỏi","perfect":"Không sai sót","explorer":"Nhà thám hiểm","regular":"Chăm chỉ","veteran":"Cựu binh","level2":"Cấp độ 2","level3":"Cấp độ 3","level7":"Cấp độ 7","accurate":"Chính xác","arcade":"Người chơi toàn diện","streak3":"Chuỗi 3 ngày","streak7":"Chuỗi 7 ngày"},"zh-CN":{"first":"迈出第一步","hundred":"百题达人","perfect":"完美无误","explorer":"探索者","regular":"坚持不懈","veteran":"资深玩家","level2":"等级 2","level3":"等级 3","level7":"等级 7","accurate":"精准","arcade":"全能玩家","streak3":"连续学习 3 天","streak7":"连续学习 7 天"},"zh-TW":{"first":"踏出第一步","hundred":"百題達人","perfect":"完美無誤","explorer":"探索者","regular":"持之以恆","veteran":"資深玩家","level2":"等級 2","level3":"等級 3","level7":"等級 7","accurate":"精準","arcade":"全能玩家","streak3":"連續學習 3 天","streak7":"連續學習 7 天"},"ko":{"first":"첫걸음","hundred":"백 문제 달성","perfect":"완벽","explorer":"탐험가","regular":"꾸준함","veteran":"베테랑","level2":"레벨 2","level3":"레벨 3","level7":"레벨 7","accurate":"정확도","arcade":"올라운더","streak3":"3일 연속 학습","streak7":"7일 연속 학습"},"es":{"first":"Primeros pasos","hundred":"Centenario","perfect":"Impecable","explorer":"Explorador","regular":"Constante","veteran":"Veterano","level2":"Nivel 2","level3":"Nivel 3","level7":"Nivel 7","accurate":"Precisión","arcade":"Jugador completo","streak3":"Racha de 3 días","streak7":"Racha de 7 días"},"it":{"first":"Primi passi","hundred":"Centenario","perfect":"Senza errori","explorer":"Esploratore","regular":"Costante","veteran":"Veterano","level2":"Livello 2","level3":"Livello 3","level7":"Livello 7","accurate":"Precisione","arcade":"Giocatore completo","streak3":"Serie di 3 giorni","streak7":"Serie di 7 giorni"},"ne":{"first":"पहिलो पाइला","hundred":"सय प्रश्न","perfect":"पूर्ण सही","explorer":"अन्वेषक","regular":"नियमित","veteran":"अनुभवी","level2":"स्तर २","level3":"स्तर ३","level7":"स्तर ७","accurate":"शुद्धता","arcade":"बहुमुखी खेलाडी","streak3":"३ दिन लगातार","streak7":"७ दिन लगातार"},"my":{"first":"ပထမခြေလှမ်း","hundred":"မေးခွန်း ၁၀၀","perfect":"အမှားမရှိ","explorer":"စူးစမ်းသူ","regular":"ပုံမှန်လေ့လာသူ","veteran":"ကျွမ်းကျင်သူ","level2":"အဆင့် ၂","level3":"အဆင့် ၃","level7":"အဆင့် ၇","accurate":"တိကျမှု","arcade":"ဘက်စုံကစားသမား","streak3":"၃ ရက်ဆက်တိုက်","streak7":"၇ ရက်ဆက်တိုက်"},"be":{"first":"Першыя крокі","hundred":"Сто пытанняў","perfect":"Без памылак","explorer":"Даследчык","regular":"Старанны","veteran":"Ветэран","level2":"Узровень 2","level3":"Узровень 3","level7":"Узровень 7","accurate":"Дакладнасць","arcade":"Універсальны гулец","streak3":"3 дні запар","streak7":"7 дзён запар"}};
function localizedBadge(badge){const dict=REWARD_BADGE_NAMES[state.lang]||REWARD_BADGE_NAMES.en;return {...badge,name:dict[badge.id]||badge.name};}
function renderProfile(){
 const level=playerLevel();
 $("profile-heading").textContent="Fiche personnage";$("profile-intro").textContent="Ton personnage, tes récompenses et tes titres.";
 $("profile-name").textContent=player.name||"Apprenant";$("profile-level").textContent="Niveau "+level.level;$("profile-title").textContent=player.title||"Débutant";
 $("profile-xp-text").textContent=level.within+" / "+level.needed+" XP";$("profile-xp-bar").style.width=(level.within/level.needed*100)+"%";updateAvatar();
 const esc=value=>String(value??"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
 const achievements=achievementList().map(localizedBadge),unlockedBadges=achievements.filter(x=>x.ok);
 const count=$("achievement-count");if(count)count.textContent=unlockedBadges.length+" / "+achievements.length+" débloqués";
 $("achievement-gallery").innerHTML=achievements.map(x=>'<button type="button" class="achievement '+(x.ok?"earned":"locked")+(player.pinnedBadge===x.id?" pinned":"")+'" data-badge="'+esc(x.id)+'" '+(!x.ok?"disabled":"")+' aria-pressed="'+(player.pinnedBadge===x.id)+'"><span class="achievement-icon">'+esc(x.icon)+'</span><strong>'+esc(x.name)+'</strong><small>'+esc(x.desc)+'</small><em class="achievement-pin-state">'+(x.ok?(player.pinnedBadge===x.id?"Épinglé sur l’avatar":"Épingler sur l’avatar"):"À débloquer")+'</em></button>').join("");
 const titles=honoraryTitles(),unlockedTitles=titles.filter(x=>x.ok);
 if(!titles.some(x=>x.name===player.title&&x.ok)){player.title=unlockedTitles[0]?.name||"Débutant";savePlayer();}
 const selected=titles.find(x=>x.name===player.title&&x.ok)||unlockedTitles[0];
 const titleCount=$("title-count");if(titleCount)titleCount.textContent=unlockedTitles.length+" / "+titles.length+" "+tr("titlesUnlockedCount");
 const featured=$("featured-title-card");
 if(featured&&selected){featured.className="featured-title-card "+selected.style;featured.innerHTML='<span class="featured-title-ornament" aria-hidden="true">'+esc(selected.ornament)+'</span><div class="featured-title-copy"><small>'+esc(tr("equippedTitleLabel"))+'</small><strong>'+esc(selected.name)+'</strong><span>'+esc(selected.desc)+'</span></div><span class="featured-title-seal" aria-hidden="true">称号</span>';}
 $("title-gallery").innerHTML=titles.map(x=>'<button type="button" class="title-chip '+x.style+' '+(x.ok?"unlocked":"locked")+(player.title===x.name?" selected":"")+'" data-title="'+esc(x.name)+'" '+(!x.ok?"disabled":"")+' aria-pressed="'+(player.title===x.name)+'" title="'+esc(x.desc)+'"><span class="title-chip-mark" aria-hidden="true">'+esc(x.ornament)+'</span><span class="title-chip-copy"><strong>'+esc(x.name)+'</strong><small>'+esc(x.desc)+'</small></span><span class="title-chip-state">'+(x.ok?(player.title===x.name?tr("titleEquipped"):tr("titleUnlocked")):tr("titleLocked"))+'</span></button>').join("");
 const floating=document.getElementById("floating-player-avatar");if(floating){const avatar=AVATARS.find(x=>x.id===Number(player.avatarId))||AVATARS[4];floating.textContent=avatar.emoji;}
}
window.renderProfile=renderProfile;


/* V2 interactions: mode explainer, countdown, player avatar and stats shortcut */
function showGameExplanation(mode){
  if(mode==="smart")return;
  const names={classic:pageText("modeClassicTitle"),boss:pageText("modeBossTitle"),survival:pageText("modeSurvivalTitle"),smart:pageText("modeSmartTitle"),timed:pageText("modeTimedTitle")};
  const details={classic:pageText("modeClassicDesc"),boss:pageText("modeBossDesc"),survival:pageText("modeSurvivalDesc"),smart:pageText("modeSmartDesc"),timed:pageText("modeTimedDesc")};
  let backdrop=document.getElementById("game-explain-backdrop");
  if(!backdrop){backdrop=document.createElement("div");backdrop.id="game-explain-backdrop";backdrop.className="game-explain-backdrop";backdrop.innerHTML='<section class="game-explain-card" role="dialog" aria-modal="true" aria-labelledby="game-explain-title"><p class="eyebrow" id="game-explain-kicker"></p><h2 id="game-explain-title"></h2><p id="game-explain-desc"></p><div id="time-subject-wrap"></div><div class="game-xp-detail" id="game-explain-xp"></div><div class="game-explain-actions"><button type="button" class="secondary-btn" id="game-explain-cancel"></button><button type="button" class="primary-btn" id="game-explain-start"></button></div></section>';document.body.appendChild(backdrop);}
  backdrop.querySelector("#game-explain-kicker").textContent=pageText("gameExplainKicker");
  backdrop.querySelector("#game-explain-title").textContent=names[mode]||mode;
  backdrop.querySelector("#game-explain-desc").textContent=details[mode]||pageText("gameChooseChallenge");
  backdrop.querySelector("#game-explain-xp").textContent=pageText("gameXpRules");
  backdrop.querySelector("#game-explain-cancel").textContent=pageText("gameBack");
  backdrop.querySelector("#game-explain-start").textContent=pageText("gameStart");
  const wrap=backdrop.querySelector("#time-subject-wrap");
  wrap.innerHTML=mode==="timed"?'<label>'+pageText("gameChooseContent")+'<select id="time-subject"><option value="grammar-n2">'+pageText("gameGrammarN2")+'</option><option value="vocabulary">'+pageText("gameVocabComing")+'</option></select></label>':"";
  backdrop.classList.remove("hidden");
  backdrop.querySelector("#game-explain-cancel").onclick=()=>backdrop.classList.add("hidden");
  backdrop.querySelector("#game-explain-start").onclick=()=>{
   backdrop.classList.add("hidden");
   if(mode==="boss"){
    window.ACTIVE_QUIZ_DATA=window.GRAMMAR_QUIZ_DATA;
    window.ACTIVE_VOCABULARY_CATEGORY=null;
    window.ACTIVE_VOCABULARY_LABEL="文法 N2";
    startSession("boss",shuffle(DATA.questions.map((_,i)=>i)).slice(0,20));
   }else if(mode==="timed"){
    const subject=backdrop.querySelector("#time-subject")?.value||"grammar-n2";
    const vocabulary=subject==="vocabulary",bank=vocabulary?window.VOCABULARY_QUIZ_DATA:window.GRAMMAR_QUIZ_DATA;
    if(!bank||!Array.isArray(bank.questions)||!bank.questions.length){alert("Aucune question disponible pour ce contenu.");return;}
    window.ACTIVE_QUIZ_DATA=bank;
    window.ACTIVE_VOCABULARY_CATEGORY=vocabulary?"all":null;
    window.ACTIVE_VOCABULARY_LABEL=vocabulary?((window.VOCABULARY_UI_LABELS?.[state.lang]?.subject)||"語彙"):"文法 N2";
    state.vocabularyCategory=vocabulary?"all":null;
    const order=shuffle(bank.questions.map((_,i)=>i));
    startSession("timed",order);
   }else if(mode==="classic"){window.ACTIVE_QUIZ_DATA=window.GRAMMAR_QUIZ_DATA;startSession("classic");}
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
 const box=document.getElementById("exam-countdown");if(box&&remaining<=0)box.innerHTML="<strong>"+pageText("countdownDone")+"</strong><p>"+pageText("countdownGoodLuck")+"</p>";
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
 fr:["Les mini-jeux sont le moyen de gagner de l'XP et de faire monter ton niveau.","Un mélange aléatoire de toutes les notions de grammaire N2.","5 minutes pour répondre au maximum de questions."],
 en:["Play mini-games to earn XP and level up.","A random mix of all N2 grammar topics.","5 minutes to answer as many questions as possible."],
 vi:["Chơi mini-game để kiếm XP và lên cấp.","Kết hợp ngẫu nhiên tất cả các chủ điểm ngữ pháp N2.","5 phút để trả lời nhiều câu hỏi nhất có thể."],
 "zh-CN":["通过迷你游戏获得 XP 并提升等级。","随机混合所有 N2 语法知识点。","用 5 分钟尽可能多地回答问题。"],
 "zh-TW":["透過迷你遊戲獲得 XP 並提升等級。","隨機混合所有 N2 文法項目。","用 5 分鐘盡可能回答更多題目。"],
 ko:["미니 게임을 플레이해 XP를 얻고 레벨을 올리세요.","모든 N2 문법 항목을 무작위로 섞어 출제합니다.","5분 동안 최대한 많은 문제에 답하세요."],
 es:["Juega a los minijuegos para ganar XP y subir de nivel.","Una mezcla aleatoria de todos los temas de gramática N2.","Tienes 5 minutos para responder la mayor cantidad de preguntas posible."],
 it:["Gioca ai minigiochi per ottenere XP e salire di livello.","Un mix casuale di tutti gli argomenti di grammatica N2.","5 minuti per rispondere al maggior numero possibile di domande."],
 ne:["XP कमाउन र स्तर बढाउन मिनी-गेम खेल्नुहोस्।","N2 व्याकरणका सबै विषयहरूबाट अनियमित मिश्रण।","५ मिनेटमा सकेसम्म धेरै प्रश्नको उत्तर दिनुहोस्।"],
 my:["XP ရယူပြီး အဆင့်တက်ရန် မီနီဂိမ်းများ ကစားပါ။","N2 သဒ္ဒါအကြောင်းအရာအားလုံးကို ကျပန်းရောနှောထားသည်။","၅ မိနစ်အတွင်း မေးခွန်းများကို အများဆုံးဖြေပါ။"],
 be:["Гуляй у міні-гульні, каб зарабляць XP і павышаць узровень.","Выпадковая сумесь усіх тэм граматыкі N2.","5 хвілін, каб адказаць на як мага большую колькасць пытанняў."]
 };
 const values=copy[state.lang]||copy.fr;
 const lead=document.querySelector('[data-onboarding="gameLead"]'),boss=document.querySelector('[data-onboarding="bossDesc"]'),timed=document.querySelector('[data-onboarding="timedDesc"]');
 if(lead)lead.textContent=values[0];if(boss)boss.textContent=values[1];if(timed)timed.textContent=values[2];
}
const originalApplyV2=window.applyOnboardingTranslations;
window.applyOnboardingTranslations=function(){if(typeof originalApplyV2==="function")originalApplyV2();syncV2GameCopy();};
syncV2GameCopy();

})();