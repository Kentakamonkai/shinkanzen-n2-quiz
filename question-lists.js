(function () {
  "use strict";

  const STORAGE_KEY = "shinkanzen-personal-question-lists-v1";

  function clone(value) { return JSON.parse(JSON.stringify(value)); }

  function createQuestionListStore(storage, key) {
    const store = storage;
    const storageKey = key || STORAGE_KEY;
    const normalizeQuestion = question => ({
      key: String(question.key || "").slice(0, 300),
      subject: String(question.subject || "grammar-n2").slice(0, 80),
      prompt: String(question.prompt || ""),
      choices: Array.isArray(question.choices) ? question.choices.map(String) : [],
      correctAnswer: String(question.correctAnswer || ""),
      translation: String(question.translation || ""),
      explanation: String(question.explanation || ""),
      sourceData: question.sourceData && typeof question.sourceData === "object" ? clone(question.sourceData) : null,
      savedAt: question.savedAt || new Date().toISOString()
    });
    function persist() { store.setItem(storageKey, JSON.stringify(state)); }
    function read() {
      try {
        const raw = store.getItem(storageKey);
        if (!raw) return { version: 2, favorites: [], collections: [] };
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.favorites) && Array.isArray(parsed.collections)) {
          const favorites = parsed.favorites.filter(q => q && typeof q.key === "string").map(normalizeQuestion);
          const keys = new Set(favorites.map(q => q.key));
          return {
            version: 2,
            favorites,
            collections: parsed.collections.filter(x => x && typeof x.id === "string" && typeof x.name === "string")
              .map(x => ({ id:x.id, name:x.name.slice(0,60), questionKeys:Array.isArray(x.questionKeys) ? [...new Set(x.questionKeys.filter(k => keys.has(k)))] : [] }))
          };
        }
        if (!parsed || !Array.isArray(parsed.lists)) throw new Error("Invalid legacy favorites data");
        const byKey = new Map();
        parsed.lists.forEach(list => (Array.isArray(list.questions) ? list.questions : []).forEach(question => {
          if (question && question.key && !byKey.has(question.key)) byKey.set(question.key, normalizeQuestion(question));
        }));
        const favorites = [...byKey.values()];
        const keys = new Set(favorites.map(q => q.key));
        const collections = parsed.lists
          .filter(list => list && typeof list.id === "string" && typeof list.name === "string" && !(list.id === "list-default" && list.name === "À revoir"))
          .map(list => ({
            id:list.id,
            name:list.name.slice(0,60),
            questionKeys:[...new Set((Array.isArray(list.questions) ? list.questions : []).map(q => q && q.key).filter(k => keys.has(k)))]
          }));
        return { version:2, favorites, collections };
      } catch (error) {
        return { version:2, favorites:[], collections:[] };
      }
    }
    let state = read();
    try { if (!store.getItem(storageKey) || JSON.parse(store.getItem(storageKey)).version !== 2) persist(); } catch (error) { try { persist(); } catch (_) {} }
    function findCollection(id) { return state.collections.find(item => item.id === id); }
    function createList(name) {
      const label = String(name || "").trim().replace(/\s+/g," ").slice(0,60);
      if (!label || state.collections.some(item => item.name.toLocaleLowerCase() === label.toLocaleLowerCase())) return null;
      const id = "collection-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2,8);
      state.collections.push({ id, name:label, questionKeys:[] }); persist(); return id;
    }
    function renameList(id,name) {
      const item=findCollection(id), label=String(name||"").trim().replace(/\s+/g," ").slice(0,60);
      if (!item || !label || state.collections.some(x=>x.id!==id && x.name.toLocaleLowerCase()===label.toLocaleLowerCase())) return false;
      item.name=label; persist(); return true;
    }
    function deleteList(id) {
      const before=state.collections.length; state.collections=state.collections.filter(x=>x.id!==id);
      if(state.collections.length===before)return false; persist(); return true;
    }
    function addFavorite(question) {
      if(!question || !String(question.key||"").trim() || state.favorites.some(q=>q.key===question.key))return false;
      state.favorites.push(normalizeQuestion(question)); persist(); return true;
    }
    function removeFavorite(key) {
      const before=state.favorites.length; state.favorites=state.favorites.filter(q=>q.key!==key);
      if(before===state.favorites.length)return false;
      state.collections.forEach(collection=>{collection.questionKeys=collection.questionKeys.filter(k=>k!==key);});
      persist(); return true;
    }
    function addToCollection(id,key) {
      const collection=findCollection(id);
      if(!collection || !state.favorites.some(q=>q.key===key) || collection.questionKeys.includes(key))return false;
      collection.questionKeys.push(key); persist(); return true;
    }
    function removeFromCollection(id,key) {
      const collection=findCollection(id); if(!collection)return false;
      const before=collection.questionKeys.length; collection.questionKeys=collection.questionKeys.filter(k=>k!==key);
      if(before===collection.questionKeys.length)return false; persist(); return true;
    }
    function addQuestion(id,question) {
      const added=addFavorite(question);
      return addToCollection(id,question && question.key) || added;
    }
    function removeQuestion(id,key) { return removeFromCollection(id,key); }
    return { getState:()=>clone(state), createList, renameList, deleteList, addQuestion, removeQuestion, addFavorite, removeFavorite, addToCollection, removeFromCollection, isFavorite:key=>state.favorites.some(q=>q.key===key) };
  }

  if (typeof module === "object" && module.exports) {
    module.exports = { createQuestionListStore };
    return;
  }

  const copy = {
    fr: { nav:"Mes listes de questions", title:"Mes listes de questions", intro:"Garde les questions importantes ici et revois-les à ton rythme, en dehors des quiz.", createPlaceholder:"Nom de la nouvelle liste…", create:"Créer une liste", add:"Ajouter à une liste", report:"Signaler un problème", addTitle:"Conserver cette question pour la revoir plus tard", reportTitle:"Envoyer un signalement sur cette question", modalTitle:"Ajouter cette question à une liste", modalIntro:"Choisis une ou plusieurs listes. Tu pourras retrouver cette question ici, en dehors des quiz.", modalCreate:"Créer et ajouter", save:"Ajouter la question", cancel:"Annuler", emptyLists:"Aucune liste pour le moment. Crée une liste pour commencer.", emptyList:"Cette liste est vide. Tu peux y ajouter des questions depuis n’importe quel quiz.", reveal:"Afficher la réponse", hide:"Masquer la réponse", answer:"Réponse attendue", translation:"Traduction / sens", explanation:"Explication", remove:"Retirer de la liste", rename:"Renommer", delete:"Supprimer", back:"← Retour à l’accueil", count:"question(s)", saved:"Question ajoutée à la liste.", duplicate:"Cette question est déjà dans cette liste.", choose:"Sélectionne au moins une liste.", duplicateName:"Ce nom de liste existe déjà.", deleteConfirm:"Supprimer cette liste et toutes les questions qu’elle contient ?", createError:"Saisis un nom de liste." },
    en: { nav:"My question lists", title:"My question lists", intro:"Keep important questions here and review them at your own pace, outside quizzes.", createPlaceholder:"New list name…", create:"Create a list", add:"Add to a list", report:"Report a problem", addTitle:"Save this question to review it later", reportTitle:"Send a report about this question", modalTitle:"Add this question to a list", modalIntro:"Choose one or more lists. You can review this question here, outside quizzes.", modalCreate:"Create and add", save:"Add question", cancel:"Cancel", emptyLists:"No lists yet. Create a list to get started.", emptyList:"This list is empty. You can add questions from any quiz.", reveal:"Show answer", hide:"Hide answer", answer:"Correct answer", translation:"Translation / meaning", explanation:"Explanation", remove:"Remove from list", rename:"Rename", delete:"Delete", back:"← Back to home", count:"question(s)", saved:"Question added to the list.", duplicate:"This question is already in this list.", choose:"Select at least one list.", duplicateName:"A list with this name already exists.", deleteConfirm:"Delete this list and all its questions?", createError:"Enter a list name." },
    vi: { nav:"Danh sách câu hỏi", title:"Danh sách câu hỏi của tôi", intro:"Lưu những câu hỏi quan trọng và ôn lại theo tốc độ của bạn, ngoài các bài kiểm tra.", createPlaceholder:"Tên danh sách mới…", create:"Tạo danh sách", add:"Thêm vào danh sách", report:"Báo lỗi câu hỏi", addTitle:"Lưu câu hỏi này để ôn lại sau", reportTitle:"Gửi báo cáo về câu hỏi này", modalTitle:"Thêm câu hỏi vào danh sách", modalIntro:"Chọn một hoặc nhiều danh sách để xem lại câu hỏi ngoài bài kiểm tra.", modalCreate:"Tạo và thêm", save:"Thêm câu hỏi", cancel:"Hủy", emptyLists:"Chưa có danh sách. Hãy tạo danh sách đầu tiên.", emptyList:"Danh sách này đang trống. Bạn có thể thêm câu hỏi từ mọi bài kiểm tra.", reveal:"Hiện đáp án", hide:"Ẩn đáp án", answer:"Đáp án đúng", translation:"Bản dịch / ý nghĩa", explanation:"Giải thích", remove:"Xóa khỏi danh sách", rename:"Đổi tên", delete:"Xóa", back:"← Về trang chủ", count:"câu hỏi", saved:"Đã thêm câu hỏi vào danh sách.", duplicate:"Câu hỏi này đã có trong danh sách.", choose:"Hãy chọn ít nhất một danh sách.", duplicateName:"Tên danh sách này đã tồn tại.", deleteConfirm:"Xóa danh sách này và tất cả câu hỏi bên trong?", createError:"Hãy nhập tên danh sách." },
    "zh-CN": { nav:"我的题目清单", title:"我的题目清单", intro:"把重要题目保存在这里，离开测验后也能按自己的节奏复习。", createPlaceholder:"新清单名称…", create:"创建清单", add:"添加到清单", report:"报告题目问题", addTitle:"保存这道题，方便稍后复习", reportTitle:"提交这道题的问题报告", modalTitle:"将题目添加到清单", modalIntro:"可选择一个或多个清单，在测验之外随时复习。", modalCreate:"创建并添加", save:"添加题目", cancel:"取消", emptyLists:"还没有清单。创建一个清单即可开始。", emptyList:"此清单为空。你可以从任何测验中添加题目。", reveal:"显示答案", hide:"隐藏答案", answer:"正确答案", translation:"翻译 / 含义", explanation:"说明", remove:"从清单中移除", rename:"重命名", delete:"删除", back:"← 返回首页", count:"道题", saved:"题目已添加到清单。", duplicate:"这道题已在此清单中。", choose:"请至少选择一个清单。", duplicateName:"清单名称已存在。", deleteConfirm:"删除此清单及其中的所有题目？", createError:"请输入清单名称。" },
    "zh-TW": { nav:"我的題目清單", title:"我的題目清單", intro:"把重要題目保存在這裡，離開測驗後也能按照自己的步調複習。", createPlaceholder:"新清單名稱…", create:"建立清單", add:"加入清單", report:"回報題目問題", addTitle:"儲存這道題目，方便稍後複習", reportTitle:"提交這道題目的問題回報", modalTitle:"將題目加入清單", modalIntro:"可選擇一個或多個清單，在測驗之外隨時複習。", modalCreate:"建立並加入", save:"加入題目", cancel:"取消", emptyLists:"目前沒有清單。建立清單即可開始。", emptyList:"此清單目前是空的。你可以從任何測驗加入題目。", reveal:"顯示答案", hide:"隱藏答案", answer:"正確答案", translation:"翻譯 / 意思", explanation:"說明", remove:"從清單移除", rename:"重新命名", delete:"刪除", back:"← 返回首頁", count:"題", saved:"題目已加入清單。", duplicate:"這道題目已在此清單中。", choose:"請至少選擇一個清單。", duplicateName:"清單名稱已存在。", deleteConfirm:"刪除此清單及其中所有題目？", createError:"請輸入清單名稱。" },
    ko: { nav:"내 질문 목록", title:"내 질문 목록", intro:"중요한 문제를 저장하고 퀴즈 밖에서도 원하는 속도로 복습하세요.", createPlaceholder:"새 목록 이름…", create:"목록 만들기", add:"목록에 추가", report:"문항 오류 신고", addTitle:"나중에 복습할 수 있도록 이 문제 저장", reportTitle:"이 문항에 대한 문제 신고 보내기", modalTitle:"문제를 목록에 추가", modalIntro:"하나 이상의 목록을 선택하면 퀴즈가 끝난 뒤에도 복습할 수 있습니다.", modalCreate:"만들고 추가", save:"문제 추가", cancel:"취소", emptyLists:"아직 목록이 없습니다. 새 목록을 만들어 보세요.", emptyList:"목록이 비어 있습니다. 모든 퀴즈에서 문제를 추가할 수 있습니다.", reveal:"정답 보기", hide:"정답 숨기기", answer:"정답", translation:"번역 / 의미", explanation:"설명", remove:"목록에서 삭제", rename:"이름 변경", delete:"삭제", back:"← 홈으로", count:"문항", saved:"목록에 문제가 추가되었습니다.", duplicate:"이미 이 목록에 있는 문제입니다.", choose:"목록을 하나 이상 선택하세요.", duplicateName:"이미 존재하는 목록 이름입니다.", deleteConfirm:"이 목록과 포함된 모든 문제를 삭제할까요?", createError:"목록 이름을 입력하세요." },
    es: { nav:"Mis listas de preguntas", title:"Mis listas de preguntas", intro:"Guarda aquí las preguntas importantes y repásalas a tu ritmo, fuera de los cuestionarios.", createPlaceholder:"Nombre de la nueva lista…", create:"Crear una lista", add:"Añadir a una lista", report:"Informar de un problema", addTitle:"Guardar esta pregunta para repasarla más tarde", reportTitle:"Enviar un aviso sobre esta pregunta", modalTitle:"Añadir esta pregunta a una lista", modalIntro:"Elige una o varias listas para repasar la pregunta fuera de los cuestionarios.", modalCreate:"Crear y añadir", save:"Añadir pregunta", cancel:"Cancelar", emptyLists:"Todavía no hay listas. Crea una para empezar.", emptyList:"Esta lista está vacía. Puedes añadir preguntas desde cualquier cuestionario.", reveal:"Mostrar respuesta", hide:"Ocultar respuesta", answer:"Respuesta correcta", translation:"Traducción / significado", explanation:"Explicación", remove:"Quitar de la lista", rename:"Renombrar", delete:"Eliminar", back:"← Volver al inicio", count:"pregunta(s)", saved:"Pregunta añadida a la lista.", duplicate:"Esta pregunta ya está en la lista.", choose:"Selecciona al menos una lista.", duplicateName:"Ya existe una lista con ese nombre.", deleteConfirm:"¿Eliminar esta lista y todas sus preguntas?", createError:"Escribe un nombre para la lista." },
    it: { nav:"Le mie liste di domande", title:"Le mie liste di domande", intro:"Conserva qui le domande importanti e ripassale con calma, fuori dai quiz.", createPlaceholder:"Nome della nuova lista…", create:"Crea una lista", add:"Aggiungi a una lista", report:"Segnala un problema", addTitle:"Salva questa domanda per ripassarla più tardi", reportTitle:"Invia una segnalazione su questa domanda", modalTitle:"Aggiungi la domanda a una lista", modalIntro:"Scegli una o più liste per ripassare la domanda fuori dai quiz.", modalCreate:"Crea e aggiungi", save:"Aggiungi domanda", cancel:"Annulla", emptyLists:"Non ci sono ancora liste. Creane una per iniziare.", emptyList:"Questa lista è vuota. Puoi aggiungere domande da qualsiasi quiz.", reveal:"Mostra la risposta", hide:"Nascondi la risposta", answer:"Risposta corretta", translation:"Traduzione / significato", explanation:"Spiegazione", remove:"Rimuovi dalla lista", rename:"Rinomina", delete:"Elimina", back:"← Torna alla home", count:"domanda/e", saved:"Domanda aggiunta alla lista.", duplicate:"Questa domanda è già nella lista.", choose:"Seleziona almeno una lista.", duplicateName:"Esiste già una lista con questo nome.", deleteConfirm:"Eliminare questa lista e tutte le domande contenute?", createError:"Inserisci il nome della lista." },
    ne: { nav:"मेरा प्रश्न सूची", title:"मेरा प्रश्न सूची", intro:"महत्त्वपूर्ण प्रश्नहरू यहाँ सुरक्षित राख्नुहोस् र क्विजबाहिर आफ्नै गतिमा दोहोर्‍याउनुहोस्।", createPlaceholder:"नयाँ सूचीको नाम…", create:"सूची बनाउनुहोस्", add:"सूचीमा थप्नुहोस्", report:"प्रश्नको समस्या रिपोर्ट गर्नुहोस्", addTitle:"पछि दोहोर्‍याउन यो प्रश्न सुरक्षित गर्नुहोस्", reportTitle:"यो प्रश्नबारे समस्या रिपोर्ट पठाउनुहोस्", modalTitle:"यो प्रश्न सूचीमा थप्नुहोस्", modalIntro:"क्विजबाहिर पुनरावलोकन गर्न एक वा धेरै सूची छान्नुहोस्।", modalCreate:"बनाउनुहोस् र थप्नुहोस्", save:"प्रश्न थप्नुहोस्", cancel:"रद्द गर्नुहोस्", emptyLists:"अहिलेसम्म सूची छैन। सुरु गर्न नयाँ सूची बनाउनुहोस्।", emptyList:"यो सूची खाली छ। कुनै पनि क्विजबाट प्रश्न थप्न सक्नुहुन्छ।", reveal:"उत्तर देखाउनुहोस्", hide:"उत्तर लुकाउनुहोस्", answer:"सही उत्तर", translation:"अनुवाद / अर्थ", explanation:"व्याख्या", remove:"सूचीबाट हटाउनुहोस्", rename:"नाम परिवर्तन", delete:"मेटाउनुहोस्", back:"← गृहपृष्ठमा फर्कनुहोस्", count:"प्रश्न", saved:"प्रश्न सूचीमा थपियो।", duplicate:"यो प्रश्न पहिले नै सूचीमा छ।", choose:"कम्तीमा एउटा सूची छान्नुहोस्।", duplicateName:"यो सूची नाम पहिले नै छ।", deleteConfirm:"यो सूची र यसका सबै प्रश्न मेटाउने?", createError:"सूचीको नाम लेख्नुहोस्।" },
    my: { nav:"မေးခွန်းစာရင်းများ", title:"ကျွန်ုပ်၏ မေးခွန်းစာရင်းများ", intro:"အရေးကြီးသော မေးခွန်းများကို သိမ်းဆည်းပြီး quiz ပြင်ပတွင် မိမိအရှိန်အတိုင်း ပြန်လည်လေ့လာပါ။", createPlaceholder:"စာရင်းအသစ်အမည်…", create:"စာရင်းဖန်တီးရန်", add:"စာရင်းထဲသို့ ထည့်ရန်", report:"မေးခွန်းပြဿနာကို တိုင်ကြားရန်", addTitle:"နောက်မှ ပြန်လေ့လာရန် ဤမေးခွန်းကို သိမ်းဆည်းပါ", reportTitle:"ဤမေးခွန်းအကြောင်း တိုင်ကြားချက်ပို့ရန်", modalTitle:"ဤမေးခွန်းကို စာရင်းထဲထည့်ရန်", modalIntro:"Quiz ပြင်ပတွင် ပြန်လည်လေ့လာရန် စာရင်းတစ်ခု သို့မဟုတ် အများအပြားကို ရွေးပါ။", modalCreate:"ဖန်တီးပြီး ထည့်ရန်", save:"မေးခွန်းထည့်ရန်", cancel:"မလုပ်တော့ပါ", emptyLists:"စာရင်းမရှိသေးပါ။ စတင်ရန် စာရင်းအသစ်ဖန်တီးပါ။", emptyList:"ဤစာရင်းတွင် မေးခွန်းမရှိသေးပါ။ မည်သည့် quiz မှမဆို ထည့်နိုင်သည်။", reveal:"အဖြေပြရန်", hide:"အဖြေဖျောက်ရန်", answer:"မှန်ကန်သောအဖြေ", translation:"ဘာသာပြန် / အဓိပ္ပာယ်", explanation:"ရှင်းလင်းချက်", remove:"စာရင်းမှဖယ်ရှားရန်", rename:"အမည်ပြောင်းရန်", delete:"ဖျက်ရန်", back:"← ပင်မစာမျက်နှာသို့", count:"မေးခွန်း", saved:"မေးခွန်းကို စာရင်းထဲထည့်ပြီးပါပြီ။", duplicate:"ဤမေးခွန်းသည် စာရင်းထဲတွင် ရှိပြီးသားဖြစ်သည်။", choose:"အနည်းဆုံး စာရင်းတစ်ခု ရွေးပါ။", duplicateName:"ဤစာရင်းအမည် ရှိပြီးသားဖြစ်သည်။", deleteConfirm:"ဤစာရင်းနှင့် မေးခွန်းအားလုံးကို ဖျက်မလား။", createError:"စာရင်းအမည် ထည့်ပါ။" },
    be: { nav:"Мае спісы пытанняў", title:"Мае спісы пытанняў", intro:"Захоўвай тут важныя пытанні і паўтарай іх у сваім тэмпе па-за тэстамі.", createPlaceholder:"Назва новага спісу…", create:"Стварыць спіс", add:"Дадаць у спіс", report:"Паведаміць пра праблему", addTitle:"Захаваць пытанне для паўтору пазней", reportTitle:"Адправіць паведамленне пра праблему ў пытанні", modalTitle:"Дадаць пытанне ў спіс", modalIntro:"Выберы адзін або некалькі спісаў, каб паўтараць пытанне па-за тэстамі.", modalCreate:"Стварыць і дадаць", save:"Дадаць пытанне", cancel:"Скасаваць", emptyLists:"Пакуль няма спісаў. Ствары першы спіс.", emptyList:"Гэты спіс пусты. Можна дадаваць пытанні з любога тэсту.", reveal:"Паказаць адказ", hide:"Схаваць адказ", answer:"Правільны адказ", translation:"Пераклад / значэнне", explanation:"Тлумачэнне", remove:"Выдаліць са спісу", rename:"Перайменаваць", delete:"Выдаліць", back:"← На галоўную", count:"пытанне(ў)", saved:"Пытанне дададзена ў спіс.", duplicate:"Гэтае пытанне ўжо ёсць у спісе.", choose:"Выберы хаця б адзін спіс.", duplicateName:"Спіс з такой назвай ужо існуе.", deleteConfirm:"Выдаліць гэты спіс і ўсе пытанні ў ім?", createError:"Увядзі назву спісу." }
  };

  const pageCopy = {
    fr: { eyebrow:"TON CARNET PERSONNEL", listNameLabel:"Nom de la nouvelle liste", defaultList:"À revoir" },
    en: { eyebrow:"YOUR PERSONAL NOTEBOOK", listNameLabel:"New list name", defaultList:"To review" },
    vi: { eyebrow:"SỔ TAY CÁ NHÂN", listNameLabel:"Tên danh sách mới", defaultList:"Cần ôn tập" },
    "zh-CN": { eyebrow:"你的个人题库", listNameLabel:"新清单名称", defaultList:"待复习" },
    "zh-TW": { eyebrow:"你的個人題庫", listNameLabel:"新清單名稱", defaultList:"待複習" },
    ko: { eyebrow:"나만의 문제 노트", listNameLabel:"새 목록 이름", defaultList:"복습할 문제" },
    es: { eyebrow:"TU CUADERNO PERSONAL", listNameLabel:"Nombre de la nueva lista", defaultList:"Para repasar" },
    it: { eyebrow:"IL TUO QUADERNO PERSONALE", listNameLabel:"Nome della nuova lista", defaultList:"Da ripassare" },
    ne: { eyebrow:"तपाईंको व्यक्तिगत नोटबुक", listNameLabel:"नयाँ सूचीको नाम", defaultList:"पुनरावलोकन गर्नुपर्ने" },
    my: { eyebrow:"သင့်ကိုယ်ပိုင် မှတ်စုစာအုပ်", listNameLabel:"စာရင်းအသစ်အမည်", defaultList:"ပြန်လည်လေ့လာရန်" },
    be: { eyebrow:"ТВОЙ АСАБІСТЫ НАТАТНІК", listNameLabel:"Назва новага спісу", defaultList:"Паўтарыць" }
  };
  const currentLanguage = () => window.getAppLanguage?.() || localStorage.getItem("shinkanzenN2Language") || document.documentElement.lang || "fr";
  const uiCopy = {
    fr:{nav:"Mes favoris",title:"Mes favoris",intro:"Retrouve tes questions enregistrées et organise-les dans tes collections.",createPlaceholder:"Nom de la collection…",create:"Créer une collection",add:"Ajouter aux favoris",modalTitle:"Enregistrer dans mes favoris",modalIntro:"Cette question sera ajoutée à tes favoris. Tu peux aussi la classer dans une ou plusieurs collections.",save:"Enregistrer le favori",all:"Tous mes favoris",collections:"Mes collections",search:"Rechercher dans mes favoris…",subject:"Toutes les matières",sortRecent:"Plus récents",sortOld:"Plus anciens",empty:"Aucun favori pour le moment. Enregistre une question depuis un quiz pour la retrouver ici.",emptyCollection:"Cette collection ne contient aucune question.",manage:"Organiser les collections",collection:"Collection",recent:"Ajouté le",editCollections:"Organiser",remove:"Retirer des favoris",deleteConfirm:"Supprimer cette collection ? Les questions resteront dans tes favoris.",emptySearch:"Aucun résultat. Essaie une autre recherche ou réinitialise les filtres.",reset:"Réinitialiser",noCollections:"Aucune collection. Tu peux en créer une pour organiser tes favoris."},
    en:{nav:"My favorites",title:"My favorites",intro:"Find your saved questions and organize them into collections.",createPlaceholder:"Collection name…",create:"Create collection",add:"Add to favorites",modalTitle:"Save to my favorites",modalIntro:"This question will be saved to your favorites. You can also add it to one or more collections.",save:"Save favorite",all:"All favorites",collections:"My collections",search:"Search my favorites…",subject:"All subjects",sortRecent:"Newest first",sortOld:"Oldest first",empty:"No favorites yet. Save a question from a quiz and it will appear here.",emptyCollection:"This collection has no questions yet.",manage:"Manage collections",collection:"Collection",recent:"Added",editCollections:"Organize",remove:"Remove from favorites",deleteConfirm:"Delete this collection? Its questions will remain in your favorites.",emptySearch:"No results. Try another search or reset the filters.",reset:"Reset",noCollections:"No collections yet. Create one to organize your favorites."},
    vi:{nav:"Yêu thích",title:"Câu hỏi yêu thích",intro:"Tìm lại câu hỏi đã lưu và sắp xếp chúng vào các bộ sưu tập.",createPlaceholder:"Tên bộ sưu tập…",create:"Tạo bộ sưu tập",add:"Thêm vào yêu thích",modalTitle:"Lưu vào mục yêu thích",modalIntro:"Câu hỏi sẽ được lưu vào mục yêu thích. Bạn cũng có thể thêm vào một hoặc nhiều bộ sưu tập.",save:"Lưu yêu thích",all:"Tất cả yêu thích",collections:"Bộ sưu tập",search:"Tìm trong mục yêu thích…",subject:"Tất cả môn học",sortRecent:"Mới nhất",sortOld:"Cũ nhất",empty:"Chưa có câu hỏi yêu thích. Hãy lưu câu hỏi từ bài kiểm tra.",emptyCollection:"Bộ sưu tập này chưa có câu hỏi.",manage:"Quản lý bộ sưu tập",collection:"Bộ sưu tập",recent:"Đã thêm",editCollections:"Sắp xếp",remove:"Bỏ yêu thích",deleteConfirm:"Xóa bộ sưu tập? Câu hỏi vẫn được giữ trong mục yêu thích.",emptySearch:"Không tìm thấy kết quả. Hãy thử tìm kiếm khác hoặc đặt lại bộ lọc.",reset:"Đặt lại",noCollections:"Chưa có bộ sưu tập. Hãy tạo một bộ sưu tập để sắp xếp yêu thích."},
    "zh-CN":{nav:"我的收藏",title:"我的收藏",intro:"找回已收藏的题目，并将它们整理到不同的收藏夹中。",createPlaceholder:"收藏夹名称…",create:"创建收藏夹",add:"加入收藏",modalTitle:"保存到我的收藏",modalIntro:"此题将保存到收藏中。你也可以将它归入一个或多个收藏夹。",save:"保存收藏",all:"全部收藏",collections:"我的收藏夹",search:"搜索收藏…",subject:"全部科目",sortRecent:"最新优先",sortOld:"最早优先",empty:"还没有收藏题目。请在测验中收藏题目。",emptyCollection:"此收藏夹暂无题目。",manage:"管理收藏夹",collection:"收藏夹",recent:"添加于",editCollections:"整理",remove:"取消收藏",deleteConfirm:"删除此收藏夹？其中的题目仍会保留在收藏中。",emptySearch:"没有找到结果。请尝试其他搜索或重置筛选。",reset:"重置",noCollections:"还没有收藏夹。创建一个来整理收藏吧。"},
    "zh-TW":{nav:"我的收藏",title:"我的收藏",intro:"找回已收藏的題目，並將它們整理到不同的收藏夾。",createPlaceholder:"收藏夾名稱…",create:"建立收藏夾",add:"加入收藏",modalTitle:"儲存到我的收藏",modalIntro:"此題會儲存到收藏中。你也可以將它歸入一個或多個收藏夾。",save:"儲存收藏",all:"全部收藏",collections:"我的收藏夾",search:"搜尋收藏…",subject:"全部科目",sortRecent:"最新優先",sortOld:"最早優先",empty:"目前沒有收藏題目。請在測驗中收藏題目。",emptyCollection:"此收藏夾目前沒有題目。",manage:"管理收藏夾",collection:"收藏夾",recent:"加入於",editCollections:"整理",remove:"取消收藏",deleteConfirm:"刪除此收藏夾？其中的題目仍會保留在收藏中。",emptySearch:"找不到結果。請嘗試其他搜尋或重設篩選。",reset:"重設",noCollections:"目前沒有收藏夾。建立一個來整理收藏吧。"},
    ko:{nav:"즐겨찾기",title:"내 즐겨찾기",intro:"저장한 문제를 다시 찾고 컬렉션으로 정리하세요.",createPlaceholder:"컬렉션 이름…",create:"컬렉션 만들기",add:"즐겨찾기에 추가",modalTitle:"즐겨찾기에 저장",modalIntro:"이 문제는 즐겨찾기에 저장됩니다. 하나 이상의 컬렉션에 분류할 수도 있습니다.",save:"즐겨찾기 저장",all:"전체 즐겨찾기",collections:"내 컬렉션",search:"즐겨찾기 검색…",subject:"모든 과목",sortRecent:"최신순",sortOld:"오래된 순",empty:"아직 즐겨찾기가 없습니다. 퀴즈에서 문제를 저장해 보세요.",emptyCollection:"이 컬렉션에는 아직 문제가 없습니다.",manage:"컬렉션 관리",collection:"컬렉션",recent:"추가 날짜",editCollections:"정리",remove:"즐겨찾기에서 제거",deleteConfirm:"컬렉션을 삭제할까요? 문제는 즐겨찾기에 남아 있습니다.",emptySearch:"결과가 없습니다. 검색어나 필터를 바꿔 보세요.",reset:"초기화",noCollections:"컬렉션이 없습니다. 즐겨찾기를 정리할 컬렉션을 만들어 보세요."},
    es:{nav:"Mis favoritos",title:"Mis favoritos",intro:"Encuentra tus preguntas guardadas y organízalas en colecciones.",createPlaceholder:"Nombre de la colección…",create:"Crear colección",add:"Añadir a favoritos",modalTitle:"Guardar en mis favoritos",modalIntro:"La pregunta se guardará en favoritos. También puedes clasificarla en una o varias colecciones.",save:"Guardar favorito",all:"Todos mis favoritos",collections:"Mis colecciones",search:"Buscar en favoritos…",subject:"Todas las materias",sortRecent:"Más recientes",sortOld:"Más antiguos",empty:"Todavía no tienes favoritos. Guarda una pregunta desde un cuestionario.",emptyCollection:"Esta colección aún no contiene preguntas.",manage:"Organizar colecciones",collection:"Colección",recent:"Añadido",editCollections:"Organizar",remove:"Quitar de favoritos",deleteConfirm:"¿Eliminar esta colección? Las preguntas seguirán en tus favoritos.",emptySearch:"No hay resultados. Prueba otra búsqueda o restablece los filtros.",reset:"Restablecer",noCollections:"Aún no hay colecciones. Crea una para organizar tus favoritos."},
    it:{nav:"I miei preferiti",title:"I miei preferiti",intro:"Ritrova le domande salvate e organizzale in raccolte.",createPlaceholder:"Nome della raccolta…",create:"Crea raccolta",add:"Aggiungi ai preferiti",modalTitle:"Salva nei preferiti",modalIntro:"La domanda verrà salvata nei preferiti. Puoi anche inserirla in una o più raccolte.",save:"Salva preferito",all:"Tutti i preferiti",collections:"Le mie raccolte",search:"Cerca nei preferiti…",subject:"Tutte le materie",sortRecent:"Più recenti",sortOld:"Più vecchi",empty:"Non hai ancora preferiti. Salva una domanda da un quiz.",emptyCollection:"Questa raccolta non contiene ancora domande.",manage:"Organizza raccolte",collection:"Raccolta",recent:"Aggiunto",editCollections:"Organizza",remove:"Rimuovi dai preferiti",deleteConfirm:"Eliminare questa raccolta? Le domande resteranno nei preferiti.",emptySearch:"Nessun risultato. Prova un'altra ricerca o azzera i filtri.",reset:"Reimposta",noCollections:"Non ci sono raccolte. Creane una per organizzare i preferiti."},
    ne:{nav:"मनपर्ने",title:"मेरा मनपर्ने प्रश्नहरू",intro:"सुरक्षित प्रश्नहरू फेला पार्नुहोस् र सङ्ग्रहहरूमा व्यवस्थित गर्नुहोस्।",createPlaceholder:"सङ्ग्रहको नाम…",create:"सङ्ग्रह बनाउनुहोस्",add:"मनपर्नेमा थप्नुहोस्",modalTitle:"मनपर्नेमा सुरक्षित गर्नुहोस्",modalIntro:"यो प्रश्न मनपर्नेमा सुरक्षित हुनेछ। यसलाई एक वा धेरै सङ्ग्रहमा पनि राख्न सक्नुहुन्छ।",save:"सुरक्षित गर्नुहोस्",all:"सबै मनपर्ने",collections:"मेरा सङ्ग्रहहरू",search:"मनपर्नेमा खोज्नुहोस्…",subject:"सबै विषय",sortRecent:"नयाँ पहिले",sortOld:"पुराना पहिले",empty:"अहिलेसम्म मनपर्ने छैनन्। क्विजबाट प्रश्न सुरक्षित गर्नुहोस्।",emptyCollection:"यो सङ्ग्रहमा प्रश्न छैन।",manage:"सङ्ग्रह व्यवस्थापन",collection:"सङ्ग्रह",recent:"थपिएको",editCollections:"व्यवस्थित",remove:"मनपर्नेबाट हटाउनुहोस्",deleteConfirm:"यो सङ्ग्रह मेटाउने? प्रश्नहरू मनपर्नेमा रहनेछन्।",emptySearch:"नतिजा भेटिएन। अर्को खोज वा फिल्टर रिसेट गर्नुहोस्।",reset:"रिसेट",noCollections:"सङ्ग्रह छैन। मनपर्ने व्यवस्थित गर्न एउटा बनाउनुहोस्।"},
    my:{nav:"Kegemaran saya",title:"Soalan kegemaran saya",intro:"Cari semula soalan yang disimpan dan susunkannya dalam koleksi.",createPlaceholder:"Nama koleksi…",create:"Cipta koleksi",add:"Tambah ke kegemaran",modalTitle:"Simpan ke kegemaran",modalIntro:"Soalan ini akan disimpan dalam kegemaran. Anda juga boleh menyusunnya dalam satu atau beberapa koleksi.",save:"Simpan kegemaran",all:"Semua kegemaran",collections:"Koleksi saya",search:"Cari dalam kegemaran…",subject:"Semua subjek",sortRecent:"Terbaharu",sortOld:"Terlama",empty:"Belum ada kegemaran. Simpan soalan daripada kuiz.",emptyCollection:"Koleksi ini belum mempunyai soalan.",manage:"Urus koleksi",collection:"Koleksi",recent:"Ditambah",editCollections:"Susun",remove:"Buang daripada kegemaran",deleteConfirm:"Padam koleksi ini? Soalan akan kekal dalam kegemaran.",emptySearch:"Tiada hasil. Cuba carian lain atau tetapkan semula penapis.",reset:"Tetapkan semula",noCollections:"Belum ada koleksi. Cipta satu untuk menyusun kegemaran."},
    be:{nav:"Абранае",title:"Маё абранае",intro:"Знаходзь захаваныя пытанні і ўпарадкоўвай іх у калекцыі.",createPlaceholder:"Назва калекцыі…",create:"Стварыць калекцыю",add:"Дадаць у абранае",modalTitle:"Захаваць у абранае",modalIntro:"Пытанне будзе захавана ў абраным. Таксама можна дадаць яго ў адну або некалькі калекцый.",save:"Захаваць",all:"Усё абранае",collections:"Мае калекцыі",search:"Пошук у абраным…",subject:"Усе прадметы",sortRecent:"Спачатку новыя",sortOld:"Спачатку старыя",empty:"Пакуль няма абранага. Захавай пытанне з тэсту.",emptyCollection:"У гэтай калекцыі пакуль няма пытанняў.",manage:"Кіраванне калекцыямі",collection:"Калекцыя",recent:"Дададзена",editCollections:"Упарадкаваць",remove:"Выдаліць з абранага",deleteConfirm:"Выдаліць калекцыю? Пытанні застануцца ў абраным.",emptySearch:"Нічога не знойдзена. Змяні пошук або скінь фільтры.",reset:"Скінуць",noCollections:"Пакуль няма калекцый. Ствары калекцыю для арганізацыі абранага."}
  };
  const subjectLabelCopy = {fr:"Matière",en:"Subject",vi:"Môn học","zh-CN":"科目","zh-TW":"科目",ko:"과목",es:"Materia",it:"Materia",ne:"विषय",my:"Subjek",be:"Прадмет"};
  const removeCollectionCopy = {fr:"Retirer de la collection",en:"Remove from collection",vi:"Xóa khỏi bộ sưu tập","zh-CN":"从收藏夹移除","zh-TW":"從收藏夾移除",ko:"컬렉션에서 제거",es:"Quitar de la colección",it:"Rimuovi dalla raccolta",ne:"सङ्ग्रहबाट हटाउनुहोस्",my:"Buang daripada koleksi",be:"Выдаліць з калекцыі"};
  const labels = () => ({ ...(copy[currentLanguage()] || copy.fr), ...(uiCopy[currentLanguage()] || uiCopy.en), subjectLabel:subjectLabelCopy[currentLanguage()] || subjectLabelCopy.en, removeFromCollection:removeCollectionCopy[currentLanguage()] || removeCollectionCopy.en });
  const pageLabels = () => pageCopy[currentLanguage()] || pageCopy.fr;
  const escapeHtml = value => String(value == null ? "" : value).replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[char]));
  const store = createQuestionListStore(window.localStorage, STORAGE_KEY);
  const currentQuestions = Object.create(null);
  let activeListId = null;
  let activeSource = null;
  const revealed = new Set();

  function subjectFilterKey(subject) {
    const value = String(subject || "").toLowerCase();
    if (value.includes("n3")) return "grammar-n3";
    if (value.includes("kanji")) return "kanji";
    if (value.includes("vocab")) return "vocabulary";
    if (value.includes("theme-betsu")) return "theme-betsu";
    if (value.includes("grammar") || value.includes("n2")) return "grammar-n2";
    return value;
  }
  function subjectName(subject) {
    const value = String(subject || "");
    if (value.includes("n3")) return "文法N3";
    if (value.includes("kanji")) return "漢字";
    if (value.includes("vocab")) return "語彙";
    if (value.includes("theme-betsu")) return "テーマ別";
    if (value.includes("grammar")) return "文法N2";
    return value || "Question";
  }

  function updateActionButtons(language) {
    const text = labels();
    document.querySelectorAll(".question-list-add-btn").forEach(button => {
      button.textContent = "＋ " + text.add;
      button.title = text.addTitle;
      button.setAttribute("aria-label", text.addTitle);
    });
    document.querySelectorAll(".question-report-btn").forEach(button => {
      button.textContent = "⚑ " + text.report;
      button.title = text.reportTitle;
      button.setAttribute("aria-label", text.report);
    });
  }

  function setCurrent(source, question) {
    if (!source || !question) return;
    const sourceData = {};
    [
      "schemaVersion", "translations", "kind", "translation", "promptTranslations",
      "sentenceTranslations", "explanations", "grammar", "id", "explanation",
      "hint", "rule", "meaning", "category", "word", "kanji", "term", "step",
      "translationIndex"
    ].forEach(key => {
      if (question[key] !== undefined) sourceData[key] = question[key];
    });
    sourceData._sourceSubject = String(question._sourceSubject || question.subject || "");
    currentQuestions[source] = {
      key: String(question.key || ""),
      subject: String(question.subject || ""),
      prompt: String(question.prompt || ""),
      choices: Array.isArray(question.choices) ? question.choices.map(value => String(value)) : [],
      correctAnswer: String(question.correctAnswer || ""),
      translation: String(question.translation || ""),
      explanation: String(question.explanation || ""),
      sourceData
    };
  }

  function renderModal() {
    const modal=document.getElementById("question-list-modal"); if(!modal)return;
    const text=labels(),state=store.getState(),question=currentQuestions[activeSource];
    const selected=new Set(Array.from(modal.querySelectorAll("[data-question-list-choice]:checked")).map(input=>input.value));
    const existing=question ? new Set(state.collections.filter(x=>x.questionKeys.includes(question.key)).map(x=>x.id)) : new Set();
    const useExisting=modal.dataset.selectionInitialized!=="true";
    modal.dataset.selectionInitialized="true";
    modal.querySelector("#question-list-modal-options").innerHTML=state.collections.length ? state.collections.map(collection=>{
      const checked=selected.has(collection.id)||(useExisting&&existing.has(collection.id));
      return '<label class="question-list-modal-option"><input type="checkbox" data-question-list-choice value="'+escapeHtml(collection.id)+'"'+(checked?" checked":"")+'><span>'+escapeHtml(collection.name)+'</span><small>'+collection.questionKeys.length+'</small></label>';
    }).join("") : '<p class="favorites-modal-no-collections">'+escapeHtml(text.noCollections)+'</p>';
    modal.querySelector("#question-list-modal-title").textContent=text.modalTitle;
    modal.querySelector("#question-list-modal-intro").textContent=text.modalIntro;
    modal.querySelector("#question-list-modal-new-name").placeholder=text.createPlaceholder;
    modal.querySelector("#question-list-modal-create").textContent=text.create;
    modal.querySelector("#question-list-modal-save").textContent=text.save;
    modal.querySelector("#question-list-modal-cancel").textContent=text.cancel;
  }

  function openAddModal(source) {
    if (!currentQuestions[source] || !currentQuestions[source].key) return;
    activeSource = source;
    const modal = document.getElementById("question-list-modal");
    modal.hidden = false;
    modal.style.display = "grid";
    modal.dataset.selectionInitialized = "false";
    modal.querySelector("#question-list-modal-status").textContent = "";
    modal.querySelector("#question-list-modal-new-name").value = "";
    renderModal();
    modal.querySelector("#question-list-modal-new-name").focus();
  }

  function closeModal() {
    const modal = document.getElementById("question-list-modal");
    if (modal) {
      modal.hidden = true;
      modal.style.display = "none";
    }
  }

  const reviewCopy = {"fr":{"reviewAll":"Réviser mes favoris","reviewCollection":"Réviser cette collection","reviewSession":"Révision des favoris","count":"favoris","intro":"Retrouve rapidement les questions que tu as enregistrées."},"en":{"reviewAll":"Review my favorites","reviewCollection":"Review this collection","reviewSession":"Favorites review","count":"favorites","intro":"Quickly find the questions you have saved."},"vi":{"reviewAll":"Ôn tập yêu thích","reviewCollection":"Ôn tập bộ sưu tập","reviewSession":"Ôn tập câu hỏi yêu thích","count":"mục yêu thích","intro":"Nhanh chóng tìm lại những câu hỏi bạn đã lưu."},"zh-CN":{"reviewAll":"复习我的收藏","reviewCollection":"复习此收藏夹","reviewSession":"收藏题目复习","count":"个收藏","intro":"快速找回你保存的题目。"},"zh-TW":{"reviewAll":"複習我的收藏","reviewCollection":"複習此收藏夾","reviewSession":"收藏題目複習","count":"個收藏","intro":"快速找回你儲存的題目。"},"ko":{"reviewAll":"즐겨찾기 복습","reviewCollection":"이 컬렉션 복습","reviewSession":"즐겨찾기 복습","count":"개 즐겨찾기","intro":"저장한 문제를 빠르게 다시 찾아보세요."},"es":{"reviewAll":"Repasar mis favoritos","reviewCollection":"Repasar esta colección","reviewSession":"Repaso de favoritos","count":"favoritos","intro":"Encuentra rápidamente las preguntas que has guardado."},"it":{"reviewAll":"Ripassa i preferiti","reviewCollection":"Ripassa questa raccolta","reviewSession":"Ripasso dei preferiti","count":"preferiti","intro":"Ritrova rapidamente le domande che hai salvato."},"ne":{"reviewAll":"मनपर्ने दोहोर्‍याउनुहोस्","reviewCollection":"यो सङ्ग्रह दोहोर्‍याउनुहोस्","reviewSession":"मनपर्ने प्रश्नको अभ्यास","count":"मनपर्ने","intro":"तपाईंले सुरक्षित गरेका प्रश्नहरू छिट्टै फेला पार्नुहोस्।"},"my":{"reviewAll":"Kaji semula kegemaran","reviewCollection":"Kaji semula koleksi ini","reviewSession":"Ulang kaji kegemaran","count":"kegemaran","intro":"Cari semula soalan yang telah anda simpan dengan cepat."},"be":{"reviewAll":"Паўтарыць абранае","reviewCollection":"Паўтарыць гэтую калекцыю","reviewSession":"Паўтор абраных пытанняў","count":"абранае","intro":"Хутка знаходзь захаваныя пытанні."}};
  function startFavoritesReview(questions) {
    if (!questions.length || typeof window.startSession !== "function") return;
    const prepared = questions.map(question => {
      const choices = Array.isArray(question.choices) ? question.choices.slice() : [];
      const source = String(question.subject || "grammar-n2");
      const sourceSubject = source.includes("n3") ? "n3" : source.includes("kanji") ? "kanji" : source.includes("vocab") ? "vocabulary" : source.includes("theme-betsu") ? "theme-betsu-grammar" : "grammar";
      return { ...question, id: question.key, answer: Math.max(0, choices.indexOf(question.correctAnswer)), _sourceSubject: sourceSubject };
    });
    const copy = reviewCopy[currentLanguage()] || reviewCopy.en;
    window.ACTIVE_QUIZ_DATA = { questions: prepared, _randomAll: true, _timeAttackLabel: copy.reviewSession };
    window.startSession("classic", prepared.map((_, index) => index), prepared.length);
  }
  function renderPage() {
    const text = labels(), copy = reviewCopy[currentLanguage()] || reviewCopy.en;
    const page = document.getElementById("screen-question-lists"); if (!page) return;
    document.getElementById("question-lists-title").textContent = text.title;
    document.getElementById("question-lists-intro").textContent = copy.intro;
    document.getElementById("question-lists-back").textContent = text.back;
    const state = store.getState(), favorites = state.favorites, collections = state.collections;
    if (activeListId && !collections.some(item => item.id === activeListId)) activeListId = null;
    const active = collections.find(item => item.id === activeListId);
    document.getElementById("favorites-total").textContent = String(favorites.length);
    document.getElementById("favorites-total-label").textContent = copy.count;
    document.getElementById("favorites-collections-heading").textContent = text.collections;
    document.getElementById("favorites-collections-count").textContent = String(collections.length);
    document.getElementById("favorites-search").placeholder = text.search;
    document.querySelector("#favorites-subject-filter option[value='']").textContent = text.subject;
    const subjectLabel = document.getElementById("favorites-subject-filter-label");
    if (subjectLabel) subjectLabel.textContent = text.subjectLabel;
    const allButton = document.getElementById("question-list-all-favorites");
    allButton.classList.toggle("is-active", !activeListId);
    allButton.querySelector("[data-count]").textContent = String(favorites.length);
    allButton.querySelector("[data-favorites-all-label]").textContent = text.all;
    const manager = document.getElementById("question-lists-manager");
    manager.innerHTML = collections.length ? collections.map(collection =>
      '<div class="favorites-collection-row' + (collection.id === activeListId ? ' is-active' : '') + '">' +
      '<button type="button" class="favorites-collection-select" data-question-list-select="' + escapeHtml(collection.id) + '"><span>' + escapeHtml(collection.name) + '</span><small>' + collection.questionKeys.length + '</small></button>' +
      '<button type="button" class="favorites-collection-rename" data-question-list-rename="' + escapeHtml(collection.id) + '" aria-label="' + escapeHtml(text.rename) + '">···</button></div>'
    ).join("") : '<p class="favorites-no-collections">' + escapeHtml(text.noCollections) + '</p>';
    document.getElementById("question-list-create-name").placeholder = text.createPlaceholder;
    document.getElementById("question-list-create-submit").querySelector("span:last-child").textContent = text.create;
    const search = document.getElementById("favorites-search"), subject = document.getElementById("favorites-subject-filter");
    const query = (search.value || "").trim().toLocaleLowerCase(), subjectValue = subject.value || "";
    let visible = favorites.filter(question => {
      const inCollection = !activeListId || !!active?.questionKeys.includes(question.key);
      const haystack = [question.prompt, question.translation, question.explanation, question.correctAnswer, ...(question.choices || [])].join(" ").toLocaleLowerCase();
      return inCollection && (!subjectValue || subjectFilterKey(question.subject) === subjectValue) && (!query || haystack.includes(query));
    });
    visible.sort((a,b) => new Date(b.savedAt || 0) - new Date(a.savedAt || 0));
    const activeHeader = document.getElementById("question-list-active-header"), entries = document.getElementById("question-list-entries");
    activeHeader.innerHTML = active
      ? '<div class="favorites-active-heading"><div><h2>' + escapeHtml(active.name) + '</h2><span>' + visible.length + ' / ' + active.questionKeys.length + '</span></div><div class="favorites-active-actions"><button type="button" data-question-list-rename="' + escapeHtml(active.id) + '">' + escapeHtml(text.rename) + '</button><button type="button" class="is-danger" data-question-list-delete="' + escapeHtml(active.id) + '">' + escapeHtml(text.delete) + '</button></div></div>'
      : '<div class="favorites-active-heading"><h2>' + escapeHtml(text.all) + '</h2><span>' + visible.length + ' / ' + favorites.length + '</span></div>';
    const reviewButton = document.getElementById("favorites-review-btn");
    reviewButton.disabled = visible.length === 0;
    reviewButton.textContent = activeListId ? copy.reviewCollection : copy.reviewAll;
    if (!favorites.length) entries.innerHTML = '<div class="favorites-empty-state"><h3>' + escapeHtml(text.empty) + '</h3></div>';
    else if (!visible.length) entries.innerHTML = '<div class="favorites-empty-state"><h3>' + escapeHtml(active ? text.emptyCollection : text.emptySearch) + '</h3><button type="button" data-favorites-reset>' + escapeHtml(text.reset) + '</button></div>';
    else entries.innerHTML = visible.map(question => {
      const open = revealed.has("favorites|" + question.key);
      const choices = question.choices?.length ? '<ol class="favorites-question-choices">' + question.choices.map(choice => '<li>' + escapeHtml(choice) + '</li>').join("") + '</ol>' : "";
      const sourceData = question.sourceData && typeof question.sourceData === "object" ? question.sourceData : null;
      const localizedTranslation = sourceData && typeof localizedTranslation === "function"
        ? localizedTranslation(sourceData, sourceData.translationIndex)
        : question.translation;
      const localizedExplanation = sourceData && typeof questionExplanation === "function"
        ? questionExplanation(sourceData)
        : question.explanation;
      const answer = open ? '<div class="favorites-answer"><strong>' + escapeHtml(text.answer) + ' : ' + escapeHtml(question.correctAnswer || "—") + '</strong>' + (localizedTranslation ? '<p><b>' + escapeHtml(text.translation) + ' :</b> ' + escapeHtml(localizedTranslation) + '</p>' : "") + (localizedExplanation ? '<p><b>' + escapeHtml(text.explanation) + ' :</b> ' + escapeHtml(localizedExplanation) + '</p>' : "") + '</div>' : "";
      const tags = collections.filter(collection => collection.questionKeys.includes(question.key)).map(collection => '<span class="favorites-collection-tag">' + escapeHtml(collection.name) + '</span>').join("");
      return '<article class="favorites-question-card"><div class="favorites-question-top"><span class="favorites-subject-tag">' + escapeHtml(subjectName(question.subject)) + '</span></div><h3>' + escapeHtml(question.prompt || "—") + '</h3>' + choices + answer + '<div class="favorites-question-bottom"><div class="favorites-question-tags">' + tags + '</div><div class="favorites-question-actions"><button type="button" data-question-list-reveal="' + escapeHtml(question.key) + '">' + escapeHtml(open ? text.hide : text.reveal) + '</button><button type="button" data-question-list-edit-collections="' + escapeHtml(question.key) + '">' + escapeHtml(text.editCollections) + '</button><button type="button" class="is-danger" data-question-list-remove="' + escapeHtml(question.key) + '">' + escapeHtml(activeListId ? text.removeFromCollection : text.remove) + '</button></div></div></article>';
    }).join("");
    const nav = document.getElementById("dashboard-question-lists-btn");
    if (nav) { const label = nav.querySelector(".player-shortcut-label"); if (label) label.textContent = text.nav; nav.setAttribute("aria-label", text.nav); nav.title = text.nav; }
    updateActionButtons(currentLanguage());
    const modal = document.getElementById("question-list-modal"); if (modal && !modal.hidden) renderModal();
  }

  function createListFromInput(input, selectNew) {
    const text = labels();
    const name = input.value.trim();
    if (!name) return null;
    const id = store.createList(name);
    if (!id) {
      const status = document.getElementById("question-list-modal-status");
      if (status) status.textContent = text.duplicateName;
      return null;
    }
    if (selectNew) activeListId = id;
    input.value = "";
    renderPage();
    renderModal();
    return id;
  }

  function init() {
    const modal = document.createElement("div");
    modal.id = "question-list-modal";
    modal.className = "question-list-modal";
    modal.hidden = true;
    modal.innerHTML = '<div class="question-list-dialog" role="dialog" aria-modal="true" aria-labelledby="question-list-modal-title"><h2 id="question-list-modal-title"></h2><p id="question-list-modal-intro"></p><div id="question-list-modal-options" class="question-list-modal-options"></div><form id="question-list-modal-create-form" class="question-list-modal-create"><input id="question-list-modal-new-name" type="text" maxlength="60" autocomplete="off"><button id="question-list-modal-create" type="submit" class="secondary-btn"></button></form><p id="question-list-modal-status" class="question-list-modal-status" role="status"></p><div class="question-list-modal-actions"><button id="question-list-modal-cancel" type="button" class="secondary-btn"></button><button id="question-list-modal-save" type="button" class="primary-btn"></button></div></div>';
    document.body.appendChild(modal);

    document.getElementById("question-list-create-form").addEventListener("submit", event => {
      event.preventDefault();
      const input = document.getElementById("question-list-create-name");
      const id = store.createList(input.value);
      if (!id) return;
      activeListId = id;
      input.value = "";
      renderPage();
    });

    document.getElementById("question-lists-back").addEventListener("click", () => screen("dashboard"));
    document.getElementById("question-list-all-favorites").addEventListener("click", () => { activeListId = null; renderPage(); });
    document.getElementById("favorites-review-btn").addEventListener("click", () => {
      const state = store.getState(), collection = state.collections.find(item => item.id === activeListId);
      const search = document.getElementById("favorites-search").value.trim().toLocaleLowerCase();
      const subject = document.getElementById("favorites-subject-filter").value;
      const questions = state.favorites.filter(question => {
        const inCollection = !activeListId || !!collection?.questionKeys.includes(question.key);
        const haystack = [question.prompt, question.translation, question.explanation, question.correctAnswer, ...(question.choices || [])].join(" ").toLocaleLowerCase();
        return inCollection && (!subject || subjectFilterKey(question.subject) === subject) && (!search || haystack.includes(search));
      }).sort((a,b) => new Date(b.savedAt || 0) - new Date(a.savedAt || 0));
      startFavoritesReview(questions);
    });
    ["favorites-search","favorites-subject-filter"].forEach(id => document.getElementById(id).addEventListener(id === "favorites-search" ? "input" : "change", renderPage));
    document.getElementById("dashboard-question-lists-btn").addEventListener("click", () => {
      renderPage();
      screen("question-lists");
    });

    modal.addEventListener("click", event => {
      if (event.target === modal || event.target.closest("#question-list-modal-cancel")) closeModal();
      const reveal = event.target.closest("#question-list-modal-save");
      if (reveal) {
        const text = labels();
        const selected = Array.from(modal.querySelectorAll("[data-question-list-choice]:checked")).map(input => input.value);
        const question = currentQuestions[activeSource];
        if (!question || !question.key) return;
        store.addFavorite(question);
        const state = store.getState();
        if (activeSource === "favorite") {
          state.collections.forEach(collection => {
            const shouldContain = selected.includes(collection.id);
            const hasIt = collection.questionKeys.includes(question.key);
            if (shouldContain && !hasIt) store.addToCollection(collection.id, question.key);
            if (!shouldContain && hasIt) store.removeFromCollection(collection.id, question.key);
          });
        } else {
          selected.forEach(id => store.addToCollection(id, question.key));
        }
        closeModal();
        modal.querySelector("#question-list-modal-status").textContent = text.saved;
        renderPage();
      }
    });

    modal.querySelector("#question-list-modal-create-form").addEventListener("submit", event => {
      event.preventDefault();
      const input = modal.querySelector("#question-list-modal-new-name");
      const id = createListFromInput(input, false);
      if (id) {
        const status = modal.querySelector("#question-list-modal-status");
        if (status) status.textContent = "";
        renderModal();
        const checkbox = Array.from(modal.querySelectorAll("[data-question-list-choice]")).find(item => item.value === id);
        if (checkbox) checkbox.checked = true;
      }
    });

    document.addEventListener("click", event => {
      const add = event.target.closest("[data-question-list-add]");
      if (add) {
        openAddModal(add.dataset.questionListAdd);
        return;
      }
      const reset = event.target.closest("[data-favorites-reset]");
      if (reset) {
        const search=document.getElementById("favorites-search"), subject=document.getElementById("favorites-subject-filter");
        if(search) search.value=""; if(subject) subject.value="";
        renderPage(); return;
      }
      const editCollections = event.target.closest("[data-question-list-edit-collections]");
      if (editCollections) {
        const question=store.getState().favorites.find(item=>item.key===editCollections.dataset.questionListEditCollections);
        if(question){currentQuestions.favorite=question;activeSource="favorite";const modal=document.getElementById("question-list-modal");modal.hidden=false;modal.style.display="grid";modal.dataset.selectionInitialized="false";modal.querySelector("#question-list-modal-status").textContent="";modal.querySelector("#question-list-modal-new-name").value="";renderModal();}
        return;
      }
      const select = event.target.closest("[data-question-list-select]");
      if (select) { activeListId=select.dataset.questionListSelect; revealed.clear(); renderPage(); return; }
      const reveal = event.target.closest("[data-question-list-reveal]");
      if (reveal) {
        const key = "favorites|" + reveal.dataset.questionListReveal;
        if (revealed.has(key)) revealed.delete(key); else revealed.add(key);
        renderPage();
        return;
      }
      const remove = event.target.closest("[data-question-list-remove]");
      if (remove) {
        if(activeListId) store.removeFromCollection(activeListId,remove.dataset.questionListRemove);
        else store.removeFavorite(remove.dataset.questionListRemove);
        revealed.delete("favorites|" + remove.dataset.questionListRemove);
        renderPage();
        return;
      }
      const rename = event.target.closest("[data-question-list-rename]");
      if (rename) {
        const list = store.getState().collections.find(item => item.id === rename.dataset.questionListRename);
        const name = window.prompt(labels().rename + " :", list ? list.name : "");
        if (name !== null) store.renameList(rename.dataset.questionListRename, name);
        renderPage();
        return;
      }
      const removeList = event.target.closest("[data-question-list-delete]");
      if (removeList) {
        if (window.confirm(labels().deleteConfirm)) {
          store.deleteList(removeList.dataset.questionListDelete);
          activeListId = null;
          renderPage();
        }
      }
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") closeModal();
    });
    renderPage();
  }

  window.questionLists = { setCurrent, updateActionButtons, render: renderPage, openAddModal, store };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();