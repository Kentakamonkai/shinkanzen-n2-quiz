"use strict";
(function(){
 const STORE="kanji-study-progress-v1", $=id=>document.getElementById(id);
 const L={
 fr:{selected:"Sélectionné",select:"Sélectionner",ranges:["ステップ 1","ステップ 2 · 1–50","ステップ 2 · 51–100","ステップ 2 · 101–150","ステップ 2 · 151–200","ステップ 2 · 201–250"],blocks:"blocs sélectionnés",start:"Commencer la révision",ready:n=>"Tu vas réviser "+n+" mots. Prêt à commencer ?",errors:"間違えた漢字を復習",zero:"Aucun mot à revoir",again:"À revoir",hard:"Compliqué",easy:"Facile !",check:"Vérifier",show:"Afficher la réponse",next:"Continuer",correct:"Bonne réponse !",wrong:"Pas tout à fait. La réponse était :",write:"Écris ce mot en kanji sur une feuille, puis vérifie.",read:"Lis le mot et saisis sa lecture en hiragana.",done:"Session terminée",doneText:"Tu as terminé les mots prévus pour cette session.",quit:"Quitter la révision ?",mastered:"Mots maîtrisés",reset:"Réinitialiser",empty:"Aucun mot maîtrisé pour le moment.",words:"mots",noData:"Le contenu de révision est en cours de chargement."},
 en:{selected:"Selected",select:"Select",ranges:["ステップ 1","ステップ 2 · 1–50","ステップ 2 · 51–100","ステップ 2 · 101–150","ステップ 2 · 151–200","ステップ 2 · 201–250"],blocks:"blocks selected",start:"Start review",ready:n=>"You are about to review "+n+" words. Ready?",errors:"間違えた漢字を復習",zero:"No words to review",again:"Review",hard:"Difficult",easy:"Easy!",check:"Check",show:"Reveal answer",next:"Continue",correct:"Correct!",wrong:"Not quite. The answer was:",write:"Write this word in kanji on paper, then reveal the answer.",read:"Read the word and enter its reading in hiragana.",done:"Session complete",doneText:"You have completed this session's words.",quit:"Leave this review?",mastered:"Mastered words",reset:"Reset",empty:"No mastered words yet.",words:"words",noData:"Study content is loading."},
 vi:{selected:"Đã chọn",select:"Chọn",ranges:["ステップ 1","ステップ 2 · 1–50","ステップ 2 · 51–100","ステップ 2 · 101–150","ステップ 2 · 151–200","ステップ 2 · 201–250"],blocks:"phần đã chọn",start:"Bắt đầu ôn tập",ready:n=>"Bạn sẽ ôn "+n+" từ. Bắt đầu nhé?",errors:"間違えた漢字を復習",zero:"Chưa có từ cần ôn",again:"Ôn lại",hard:"Khó",easy:"Dễ!",check:"Kiểm tra",show:"Hiện đáp án",next:"Tiếp tục",correct:"Chính xác!",wrong:"Chưa đúng. Đáp án là:",write:"Hãy viết từ này bằng kanji ra giấy rồi kiểm tra.",read:"Đọc từ và nhập cách đọc bằng hiragana.",done:"Hoàn thành",doneText:"Bạn đã hoàn thành các từ trong buổi học.",quit:"Thoát ôn tập?",mastered:"Từ đã thuộc",reset:"Đặt lại",empty:"Chưa có từ đã thuộc.",words:"từ",noData:"Đang tải nội dung."},
 "zh-CN":{selected:"已选择",select:"选择",ranges:["ステップ 1","ステップ 2 · 1–50","ステップ 2 · 51–100","ステップ 2 · 101–150","ステップ 2 · 151–200","ステップ 2 · 201–250"],blocks:"个已选部分",start:"开始复习",ready:n=>"即将复习 "+n+" 个词语。准备好了吗？",errors:"間違えた漢字を復習",zero:"目前没有需要复习的词语",again:"需要复习",hard:"有难度",easy:"简单！",check:"检查",show:"显示答案",next:"继续",correct:"正确！",wrong:"还不正确。正确答案：",write:"请先在纸上写出这个词的汉字，然后查看答案。",read:"阅读例句，并输入该词的平假名读音。",done:"复习完成",doneText:"本次安排的词语已经复习完毕。",quit:"退出复习？",mastered:"已掌握的词语",reset:"重置",empty:"还没有已掌握的词语。",words:"个词",noData:"复习内容正在加载。"},
 "zh-TW":{selected:"已選擇",select:"選擇",ranges:["ステップ 1","ステップ 2 · 1–50","ステップ 2 · 51–100","ステップ 2 · 101–150","ステップ 2 · 151–200","ステップ 2 · 201–250"],blocks:"個已選部分",start:"開始複習",ready:n=>"即將複習 "+n+" 個詞語。準備好了嗎？",errors:"間違えた漢字を復習",zero:"目前沒有需要複習的詞語",again:"需要複習",hard:"有難度",easy:"簡單！",check:"檢查",show:"顯示答案",next:"繼續",correct:"正確！",wrong:"還不正確。正確答案：",write:"請先在紙上寫出這個詞的漢字，再查看答案。",read:"閱讀例句，並輸入該詞的平假名讀音。",done:"複習完成",doneText:"本次安排的詞語已經複習完畢。",quit:"離開複習？",mastered:"已掌握的詞語",reset:"重設",empty:"還沒有已掌握的詞語。",words:"個詞",noData:"複習內容正在載入。"},
 ko:{selected:"선택됨",select:"선택",ranges:["ステップ 1","ステップ 2 · 1–50","ステップ 2 · 51–100","ステップ 2 · 101–150","ステップ 2 · 151–200","ステップ 2 · 201–250"],blocks:"개 선택됨",start:"복습 시작",ready:n=>n+"개 단어를 복습합니다. 시작할까요?",errors:"間違えた漢字を復習",zero:"아직 복습할 단어가 없습니다",again:"다시 복습",hard:"어려움",easy:"쉬워요!",check:"확인",show:"정답 보기",next:"계속",correct:"정답입니다!",wrong:"아쉽습니다. 정답:",write:"종이에 한자로 써 본 다음 정답을 확인하세요.",read:"단어를 읽고 히라가나로 입력하세요.",done:"학습 완료",doneText:"이번 학습의 단어를 모두 확인했습니다.",quit:"복습을 종료할까요?",mastered:"마스터한 단어",reset:"초기화",empty:"아직 마스터한 단어가 없습니다.",words:"개 단어",noData:"학습 내용을 불러오는 중입니다."},
 es:{selected:"Seleccionado",select:"Seleccionar",ranges:["ステップ 1","ステップ 2 · 1–50","ステップ 2 · 51–100","ステップ 2 · 101–150","ステップ 2 · 151–200","ステップ 2 · 201–250"],blocks:"bloques seleccionados",start:"Empezar a repasar",ready:n=>"Vas a repasar "+n+" palabras. ¿Empezamos?",errors:"間違えた漢字を復習",zero:"Todavía no hay palabras que repasar",again:"Repasar",hard:"Difícil",easy:"¡Fácil!",check:"Comprobar",show:"Mostrar respuesta",next:"Continuar",correct:"¡Correcto!",wrong:"No exactamente. La respuesta era:",write:"Escribe esta palabra en kanji en un papel y después comprueba la respuesta.",read:"Lee la palabra e introduce su lectura en hiragana.",done:"Sesión completada",doneText:"Has terminado las palabras previstas.",quit:"¿Salir del repaso?",mastered:"Palabras dominadas",reset:"Reiniciar",empty:"Todavía no hay palabras dominadas.",words:"palabras",noData:"El contenido se está cargando."},
 it:{selected:"Selezionato",select:"Seleziona",ranges:["ステップ 1","ステップ 2 · 1–50","ステップ 2 · 51–100","ステップ 2 · 101–150","ステップ 2 · 151–200","ステップ 2 · 201–250"],blocks:"blocchi selezionati",start:"Inizia il ripasso",ready:n=>"Stai per ripassare "+n+" parole. Iniziamo?",errors:"間違えた漢字を復習",zero:"Non ci sono parole da ripassare",again:"Da ripassare",hard:"Difficile",easy:"Facile!",check:"Verifica",show:"Mostra la risposta",next:"Continua",correct:"Corretto!",wrong:"Non proprio. La risposta era:",write:"Scrivi questa parola in kanji su un foglio, poi mostra la risposta.",read:"Leggi la parola e inserisci la lettura in hiragana.",done:"Sessione completata",doneText:"Hai completato le parole previste.",quit:"Uscire dal ripasso?",mastered:"Parole memorizzate",reset:"Reimposta",empty:"Non ci sono parole memorizzate.",words:"parole",noData:"Contenuto in caricamento."},
 ne:{selected:"चयन गरिएको",select:"छान्नुहोस्",ranges:["ステップ 1","ステップ 2 · 1–50","ステップ 2 · 51–100","ステップ 2 · 101–150","ステップ 2 · 151–200","ステップ 2 · 201–250"],blocks:"भाग चयन",start:"अभ्यास सुरु गर्नुहोस्",ready:n=>n+" शब्द दोहोर्‍याउनुहुनेछ। सुरु गर्ने?",errors:"間違えた漢字を復習",zero:"दोहोर्‍याउनुपर्ने शब्द छैन",again:"फेरि हेर्नुहोस्",hard:"गाह्रो",easy:"सजिलो!",check:"जाँच्नुहोस्",show:"उत्तर देखाउनुहोस्",next:"अगाडि",correct:"सही!",wrong:"मिलेन। सही उत्तर:",write:"कागजमा कान्जी लेखेर उत्तर जाँच्नुहोस्।",read:"शब्द पढेर हिरागानामा लेख्नुहोस्।",done:"अभ्यास पूरा",doneText:"यस सत्रका शब्दहरू पूरा भए।",quit:"अभ्यास छोड्ने?",mastered:"सिकेका शब्दहरू",reset:"रिसेट",empty:"सिकेका शब्द छैनन्।",words:"शब्द",noData:"अभ्यास सामग्री लोड हुँदैछ।"},
 my:{selected:"ရွေးထားသည်",select:"ရွေးရန်",ranges:["ステップ 1","ステップ 2 · 1–50","ステップ 2 · 51–100","ステップ 2 · 101–150","ステップ 2 · 151–200","ステップ 2 · 201–250"],blocks:"ခု ရွေးထားသည်",start:"ပြန်လည်လေ့ကျင့်မည်",ready:n=>"စကားလုံး "+n+" လုံးကို လေ့ကျင့်ပါမည်။ စတင်မလား။",errors:"間違えた漢字を復習",zero:"ပြန်လေ့ကျင့်ရန် စကားလုံးမရှိသေးပါ",again:"ပြန်လေ့ကျင့်ရန်",hard:"ခက်ခဲသည်",easy:"လွယ်ကူသည်!",check:"စစ်ဆေးမည်",show:"အဖြေပြမည်",next:"ဆက်ရန်",correct:"မှန်ပါသည်!",wrong:"မမှန်သေးပါ။ အဖြေမှာ:",write:"စက္ကူပေါ်တွင် ကန်ဂျီဖြင့်ရေးပြီး အဖြေကိုစစ်ဆေးပါ။",read:"စကားလုံးကိုဖတ်ပြီး ဟိရဂနဖြင့် ရိုက်ထည့်ပါ။",done:"လေ့ကျင့်မှုပြီးဆုံး",doneText:"ဤအကြိမ်အတွက် စကားလုံးများအားလုံး ပြီးဆုံးပါပြီ။",quit:"လေ့ကျင့်မှုမှ ထွက်မလား။",mastered:"ကျွမ်းကျင်ပြီးသော စကားလုံးများ",reset:"ပြန်စမည်",empty:"ကျွမ်းကျင်ပြီးသော စကားလုံး မရှိသေးပါ။",words:"လုံး",noData:"အကြောင်းအရာကို ဖွင့်နေသည်။"},
 be:{selected:"Выбрана",select:"Выбраць",ranges:["ステップ 1","ステップ 2 · 1–50","ステップ 2 · 51–100","ステップ 2 · 101–150","ステップ 2 · 151–200","ステップ 2 · 201–250"],blocks:"выбраныя блокі",start:"Пачаць паўтарэнне",ready:n=>"Вы паўторыце "+n+" слоў. Пачаць?",errors:"間違えた漢字を復習",zero:"Пакуль няма слоў для паўтарэння",again:"Паўтарыць",hard:"Складана",easy:"Лёгка!",check:"Праверыць",show:"Паказаць адказ",next:"Далей",correct:"Правільна!",wrong:"Не зусім. Правільны адказ:",write:"Напішыце гэтае слова кандзі на паперы, затым праверце адказ.",read:"Прачытайце слова і ўвядзіце яго чытанне хіраганай.",done:"Сесію завершана",doneText:"Вы паўтарылі ўсе словы гэтай сесіі.",quit:"Выйсці з паўтарэння?",mastered:"Вывучаныя словы",reset:"Скінуць",empty:"Пакуль няма вывучаных слоў.",words:"слоў",noData:"Матэрыял загружаецца."}
 };
 const RANGE_DEFS=[{"step":1,"start":1,"end":6},{"step":1,"start":7,"end":11},{"step":2,"start":1,"end":8},{"step":2,"start":9,"end":16},{"step":2,"start":17,"end":24},{"step":2,"start":25,"end":32},{"step":2,"start":33,"end":40},{"step":2,"start":41,"end":48},{"step":2,"start":49,"end":55},{"step":2,"start":56,"end":65},{"step":2,"start":66,"end":75},{"step":2,"start":76,"end":82},{"step":2,"start":83,"end":88},{"step":2,"start":89,"end":95},{"step":2,"start":96,"end":105},{"step":2,"start":106,"end":115},{"step":2,"start":116,"end":122},{"step":2,"start":123,"end":129},{"step":2,"start":130,"end":135},{"step":2,"start":136,"end":145},{"step":2,"start":146,"end":155},{"step":2,"start":156,"end":165},{"step":2,"start":166,"end":175},{"step":2,"start":176,"end":185},{"step":2,"start":186,"end":195},{"step":2,"start":196,"end":202},{"step":2,"start":203,"end":209},{"step":2,"start":210,"end":215},{"step":2,"start":216,"end":225},{"step":2,"start":226,"end":235},{"step":2,"start":236,"end":242},{"step":2,"start":243,"end":250}];
 const REVIEW_LOCATION_LABEL={fr:"À réviser dans",en:"Review in",vi:"Ôn tập tại","zh-CN":"复习位置","zh-TW":"複習位置",ko:"복습 위치",es:"Repasar en",it:"Ripassa in",ne:"पुनरावृत्ति गर्ने स्थान",my:"ပြန်လည်လေ့လာရန်",be:"Паўтарыць у"};
 let selected=new Set(),deck=[],delayed=[],againQueue=[],current=null,seen=0,total=0,answered=false,currentIsReview=false,seenKeys=new Set(),sessionReviewedKeys=new Set(),sessionStartedAt=null,sessionTotal=0,sessionType="selected",sessionId=null,sessionItems=[],sessionAnswers={},sessionMistakes=[],sessionFirstAnswers=new Set(),kanjiCanonicalAdapter=null,kanjiCanonicalInitialization=null,avatarTracker=window.KIMATSUAvatarReactions?.createTracker?.({subject:"漢字"})||null;
 const lang=()=>({...((L[localStorage.getItem("shinkanzenN2Language")||document.documentElement.lang]||L.fr)),ranges:RANGE_DEFS.map(({step,start,end})=>"ステップ"+step+" : "+start+"~"+end)}), tr=()=>lang();
 function reviewLabel(){const code=localStorage.getItem("shinkanzenN2Language")||document.documentElement.lang||"fr";return ({fr:"Révision",en:"Review",vi:"Ôn tập","zh-CN":"复习","zh-TW":"複習",ko:"복습",es:"Repaso",it:"Ripasso",ne:"पुनरावृत्ति",my:"ပြန်လည်လေ့ကျင့်",be:"Паўтарэнне"})[code]||"Review"}
 function rows(){const data=Array.isArray(window.KANJI_STUDY_DATA)?window.KANJI_STUDY_DATA:[];data.forEach((x,i)=>{if(!x.__studyId)x.__studyId="kanji-row-"+i});return kanjiCanonicalAdapter?data.map(x=>kanjiCanonicalAdapter.toDisplayRow(x)||x):data}
 async function ensureCanonicalRows(){if(kanjiCanonicalAdapter)return true;if(kanjiCanonicalInitialization)return kanjiCanonicalInitialization;const bootstrap=window.KOTOBA_CANONICAL_BROWSER_BOOTSTRAP,api=window.KOTOBA_KANJI_STUDY_ADAPTER_API;if(!bootstrap||typeof bootstrap.initializeCanonicalBanks!=="function"||!api||typeof api.createKanjiStudyAdapter!=="function")return false;kanjiCanonicalInitialization=(async()=>{try{const result=await bootstrap.initializeCanonicalBanks();kanjiCanonicalAdapter=api.createKanjiStudyAdapter(result.index,result.banks[4]);window.KOTOBA_KANJI_STUDY_ADAPTER=kanjiCanonicalAdapter;return true}catch(error){console.warn("[KOTOBA-01] Canonical kanji adapter unavailable; keeping legacy study data",error);return false}finally{kanjiCanonicalInitialization=null}})();return kanjiCanonicalInitialization}
 function legacyKey(x){return [x.step,x.number,x.word,x.example].join("|")}
 function key(x){return x.id||x.__studyId||legacyKey(x)}
 function load(){try{return JSON.parse(localStorage.getItem(STORE)||"{}")}catch(e){return {}}}
 function record(x){const p=load();return p[key(x)]||p[legacyKey(x)]||{mistakes:0,stage:"new",easyCount:0}}
 function escapeHtml(value){return String(value??"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]))}
 function targetInExample(x){
  const example=String(x.example||"");if(!example||!x.word)return null;
  const word=String(x.word).replace(/〜/g,"").replace(/\(お\)/g,"");
  const trailing=(word.match(/[ぁ-ゖー]+$/)||[""])[0],core=word.slice(0,word.length-trailing.length);
  if(!core||!/[一-龯々]/.test(core))return null;
  const start=example.indexOf(core);if(start<0)return null;
  let end=start+core.length;
  // Include only the exact okurigana belonging to the vocabulary item.
  // Do not absorb following particles such as が, は, を, に, etc.
  if(trailing&&example.slice(end,end+trailing.length)===trailing)end+=trailing.length;
  let reading=String(x.reading||"");
  if(trailing&&reading.endsWith(trailing))reading=reading.slice(0,-trailing.length);
  return {start,end,surface:example.slice(start,end),kana:reading+example.slice(start+core.length,end)};
 }
 function exampleContainsWord(x){if(!x.example)return true;const target=targetInExample(x);return !!(target&&target.surface===String(x.word||"").replace(/〜/g,"").replace(/\(お\)/g,""))}
 function put(x,r){const p=load();p[key(x)]=r;localStorage.setItem(STORE,JSON.stringify(p))}
 function range(i){const block=RANGE_DEFS[i];return block?rows().filter(x=>x.step===block.step&&x.number>=block.start&&x.number<=block.end):[]}
 function home(){
  const d=tr();$("kanji-range-grid").innerHTML=d.ranges.map((n,i)=>'<button type="button" class="kanji-range-option '+(selected.has(i)?"selected":"")+'" data-range="'+i+'"><strong>'+n+'</strong><small>'+range(i).length+" "+d.words+'</small><em>'+(selected.has(i)?"✓ "+d.selected:"＋ "+d.select)+'</em></button>').join("");
  $("kanji-range-grid").querySelectorAll("[data-range]").forEach(b=>b.onclick=()=>{const n=+b.dataset.range;selected.has(n)?selected.delete(n):selected.add(n);home()});
  $("kanji-start-selected").textContent=d.start+" →";
  $("kanji-selection-count").textContent=selected.size+" "+d.blocks;
  $("kanji-start-selected").disabled=!selected.size||!rows().length;
  const errors=rows().filter(x=>record(x).mistakes>0&&record(x).stage!=="mastered"),mastered=rows().filter(x=>record(x).stage==="mastered");
  $("kanji-error-count").textContent=errors.length;$("kanji-mastered-count").textContent=mastered.length;
  $("kanji-start-errors").disabled=!errors.length;$("kanji-start-errors").textContent="間違えた漢字を復習 →";
 }
 function view(v){if(v!=="quiz"&&!$("kanji-quiz-view").classList.contains("hidden"))window.dispatchEvent(new CustomEvent("kimatsu:avatar-session-exited"));$("kanji-home-view").classList.toggle("hidden",v!=="home");$("kanji-quiz-view").classList.toggle("hidden",v!=="quiz");$("kanji-mastered-view").classList.toggle("hidden",v!=="mastered")}
 function begin(items,type){
  const active=items.filter(x=>record(x).stage!=="mastered");
  if(!active.length){alert(tr().noData);return}
  deck=active.filter(x=>!["hard","easy1"].includes(record(x).stage)).sort(()=>Math.random()-.5);
  delayed=active.filter(x=>["hard","easy1"].includes(record(x).stage)).sort(()=>Math.random()-.5);
  againQueue=[];seen=0;seenKeys=new Set();total=active.length;current=null;sessionReviewedKeys=new Set();sessionStartedAt=new Date().toISOString();sessionTotal=active.length;sessionType=type||"selected";sessionId="kanji-study-"+Date.now()+"-"+Math.random().toString(36).slice(2,8);sessionItems=active.slice();sessionAnswers={};sessionMistakes=[];sessionFirstAnswers=new Set();avatarTracker?.reset();
  const quiz=$("kanji-quiz-view");quiz.querySelectorAll(".kanji-quiz-top,.kanji-progress-track,.kanji-flashcard,.kanji-quiz-foot").forEach(el=>el.hidden=false);const done=quiz.querySelector(".kanji-session-done");if(done)done.remove();view("quiz");saveStudySession(false);next()
 }
 function next(){
  if(current&&answered){sessionReviewedKeys.add(key(current));saveStudySession(false);}
  if(!deck.length&&delayed.length){deck=delayed.splice(0).sort(()=>Math.random()-.5)}
  if(!deck.length&&againQueue.length){deck=againQueue.splice(0).map(entry=>entry.item)}
  if(!deck.length){finish();return}
  current=deck.shift();
  currentIsReview=seenKeys.has(key(current));
  againQueue.forEach(entry=>{entry.wait=Math.max(0,entry.wait-1)});
  const due=againQueue.filter(entry=>entry.wait===0);againQueue=againQueue.filter(entry=>entry.wait>0);due.forEach(entry=>deck.push(entry.item));
  seenKeys.add(key(current));seen=seenKeys.size;answered=false;draw();saveStudySession(false);
 }
 function saveStudySession(completed){
  if(!sessionStartedAt||!sessionId)return;
  const questions=sessionItems.map(x=>({id:key(x)}));
  const record={id:sessionId,startedAt:sessionStartedAt,updatedAt:new Date().toISOString(),completedAt:completed?new Date().toISOString():null,completed:!!completed,reviewed:sessionReviewedKeys.size,total:sessionTotal,type:sessionType,questions,answers:{...sessionAnswers},reviewedKeys:Array.from(sessionReviewedKeys),seenKeys:Array.from(seenKeys),currentId:current?key(current):null,currentAnswered:!!answered,currentIsReview:!!currentIsReview,deckIds:deck.map(key),delayedIds:delayed.map(key),againQueue:againQueue.map(entry=>({id:key(entry.item),wait:entry.wait})),avatarWrongStreak:avatarTracker?.getWrongStreak?.()||0,seen,errors:sessionMistakes.map(item=>({questionIndex:item.questionIndex,wrong:item.wrong})),attempts:Object.keys(sessionAnswers).length};
  try{const history=JSON.parse(localStorage.getItem("kanji-study-sessions-v1")||"[]");const index=history.findIndex(item=>item.id===sessionId);if(index>=0)history[index]=record;else history.unshift(record);localStorage.setItem("kanji-study-sessions-v1",JSON.stringify(history));}catch(e){}
  window.dispatchEvent(new CustomEvent("kanji-study-session-saved",{detail:record}));
 }
 function recordSessionAnswer(item,isCorrect,wrongAnswer){
  if(!item||!sessionId)return;
  const index=sessionItems.findIndex(x=>key(x)===key(item));if(index<0)return;
  sessionReviewedKeys.add(key(item));sessionAnswers[index]=isCorrect?0:1;
  if(!isCorrect)sessionMistakes.push({questionIndex:index,position:index+1,grammar:item.kanji||item.word,wrong:wrongAnswer||tr().again,correct:item.word,sentence:item.example||"",prompt:item.word,why:item.reading||"",skipped:false});
  if(window.studyQuestionSelection?.recordAttempt)window.studyQuestionSelection.recordAttempt({id:key(item),_sourceSubject:"kanji",kanji:item.kanji,term:item.word}, "kanji", !!isCorrect);
   avatarTracker?.answer(!!isCorrect, isCorrect ? "correct" : "incorrect");
  saveStudySession(false);
 }
 function finish(){
  avatarTracker?.complete();
  saveStudySession(true);
  const finalCorrect=Object.values(sessionAnswers).filter(value=>Number(value)===0).length;
  if(sessionTotal>0&&finalCorrect===sessionTotal)window.showPerfectPetals?.();
  const quiz=$("kanji-quiz-view");quiz.querySelectorAll(".kanji-quiz-top,.kanji-progress-track,.kanji-flashcard,.kanji-quiz-foot").forEach(el=>el.hidden=true);
  let panel=quiz.querySelector(".kanji-session-done");if(!panel){panel=document.createElement("div");panel.className="kanji-panel kanji-session-done";quiz.appendChild(panel)}
  panel.innerHTML='<p class="eyebrow">SESSION COMPLETE</p><h2>'+tr().done+'</h2><p>'+tr().doneText+'</p><strong>'+seen+' / '+total+'</strong><p><button id="kanji-finish-home" class="primary-btn" type="button">← '+tr().select+'</button></p>';
  $("kanji-finish-home").onclick=()=>{view("home");home()};
 }
 function draw(){
  window.dispatchEvent(new CustomEvent("kimatsu:avatar-question-started"));
  const x=current,target=targetInExample(x),contains=exampleContainsWord(x),d=tr(),example=String(x.example||x.word||"");
  $("kanji-quiz-view").dataset.canonicalQuestionId=x.canonicalId||"";
  const language=localStorage.getItem("shinkanzenN2Language")||document.documentElement.lang||"fr";
  const reportButton=$("kanji-report-question-btn");if(reportButton){const copy=KANJI_REPORT_COPY[language]||KANJI_REPORT_COPY.en;reportButton.disabled=false;reportButton.title=copy.label;reportButton.setAttribute("aria-label",copy.label);}
  if(window.questionLists){
    window.questionLists.setCurrent("kanji",{
      key:"kanji:"+key(x),
      subject:"kanji",
      prompt:x.example||x.word||"",
      choices:[],
      correctAnswer:(x.word||"")+" ("+(x.reading||"")+")",
      translation:x.translations?.[language]||x.meaning||"",
      explanation:x.reading||""
    });
    window.questionLists.updateActionButtons(language);
  }
  $("kanji-card-kanji").textContent=x.kanji;$("kanji-card-kanji").hidden=!contains;$("kanji-card-index").textContent=String(seen).padStart(2,"0");
  $("kanji-card-prompt").textContent=contains?d.read:d.write;
  if(target){
   const before=escapeHtml(example.slice(0,target.start)),after=escapeHtml(example.slice(target.end)),shown=escapeHtml(contains?target.surface:target.kana);
   $("kanji-example").innerHTML=before+'<mark class="kanji-target-word">'+shown+'</mark>'+after;
  }else $("kanji-example").textContent=example;
  $("kanji-feedback").className="kanji-feedback hidden";$("kanji-rating-area").className="kanji-rating-area hidden";$("kanji-next").classList.add("hidden");
  $("kanji-queue-label").textContent=currentIsReview?reviewLabel():"NEW WORDS";
  $("kanji-progress-label").textContent=seen+" / "+total+(currentIsReview?" · "+reviewLabel():"");$("kanji-progress-fill").style.width=(total?Math.min(100,seen/total*100):0)+"%";
  if(contains){$("kanji-answer-area").innerHTML='<div class="kanji-answer-row"><input id="kanji-reading-input" type="text" placeholder="ひらがな"><button id="kanji-check-answer" class="primary-btn" type="button">'+d.check+'</button></div>';$("kanji-check-answer").onclick=check;$("kanji-reading-input").onkeydown=e=>{if(e.key==="Enter")check()};$("kanji-reading-input").focus()}
  else{$("kanji-answer-area").innerHTML='<button id="kanji-reveal-answer" class="primary-btn" type="button">'+d.show+'</button>';$("kanji-reveal-answer").onclick=()=>reveal(false)}
 }
 function reveal(ok,wrongAttempt){
  if(answered)return;answered=true;const r=record(current),fb=$("kanji-feedback"),target=targetInExample(current),writingMode=!exampleContainsWord(current);if(writingMode)$("kanji-card-kanji").hidden=false;
  if(!writingMode)recordSessionAnswer(current,!!ok,wrongAttempt?$("kanji-reading-input").value.trim():"");else{sessionReviewedKeys.add(key(current));saveStudySession(false);}
  const answerWord=writingMode&&target?target.surface:current.word,answerReading=writingMode&&target?target.kana:current.reading;
  fb.className="kanji-feedback"+(wrongAttempt?" is-wrong":"");
  fb.innerHTML=(ok?tr().correct:wrongAttempt?tr().wrong:"")+'<span class="kanji-correct-answer">'+escapeHtml(answerWord)+'</span><small>'+escapeHtml(answerReading||"")+'</small>';
  const step=Number(current.step);
  if(step>0)fb.innerHTML+='<section class="feedback-review-location"><b>'+escapeHtml(REVIEW_LOCATION_LABEL[localStorage.getItem("shinkanzenN2Language")||document.documentElement.lang]||REVIEW_LOCATION_LABEL.en)+'</b><p>漢字 · ステップ '+step+'</p></section>';
  $("kanji-answer-area").innerHTML="";
  if(wrongAttempt){$("kanji-next").classList.remove("hidden");return}
  if(!writingMode&&ok&&r.mistakes===0&&r.stage==="new"){r.stage="easy1";r.easyCount=1;put(current,r);delayed.push(current);$("kanji-next").classList.remove("hidden");return}
  $("kanji-rating-area").className="kanji-rating-area";$("kanji-rating-area").innerHTML='<button data-rate="again">'+tr().again+'</button><button data-rate="hard">'+tr().hard+'</button><button data-rate="easy">'+tr().easy+'</button>';
  $("kanji-rating-area").querySelectorAll("[data-rate]").forEach(b=>b.onclick=()=>rate(b.dataset.rate));
 }
 const KANJI_REPORT_COPY={fr:{label:"Signaler un problème",prompt:"Décris le problème rencontré dans ce mot :",ok:"Signalement envoyé. Merci !",fail:"Impossible d’envoyer le signalement. Réessaie plus tard."},en:{label:"Report a problem",prompt:"Describe the problem with this kanji question:",ok:"Report sent. Thank you!",fail:"Could not send the report. Please try again later."}};
 function reportCurrentKanjiQuestion(){
  if(!current)return;
  const language=localStorage.getItem("shinkanzenN2Language")||document.documentElement.lang||"fr",copy=KANJI_REPORT_COPY[language]||KANJI_REPORT_COPY.en;
  const details=window.prompt(copy.prompt);if(details===null)return;if(!details.trim()){window.alert(copy.prompt);return}
  const button=$("kanji-report-question-btn");if(button)button.disabled=true;
  const mistake=sessionMistakes.slice().reverse().find(item=>item.grammar===(current.kanji||current.word));
  const payload={subject_id:"kanji",question_key:"kanji:"+key(current),question_prompt:current.example||current.word||"",question_choices:[current.word||"",current.reading||""],correct_answer:(current.word||"")+" ("+(current.reading||"")+")",selected_answer:mistake?.wrong||"",translation:current.translations?.[language]||current.meaning||"",language,question_number:seen,session_id:sessionId||"",issue_details:details.trim(),browser_info:navigator.userAgent||""};
  Promise.resolve(window.collectiveSync?.reportQuestion?.(payload)).then(ok=>window.alert(ok?copy.ok:copy.fail)).catch(()=>window.alert(copy.fail)).finally(()=>{if(button)button.disabled=false});
 }
 function normalizeReading(value){return String(value||"").normalize("NFKC").replace(/\s/g,"").replace(/[ァ-ン]/g,ch=>String.fromCharCode(ch.charCodeAt(0)-0x60))}
 function check(){const v=normalizeReading($("kanji-reading-input").value);if(!v)return;if(v===normalizeReading(current.reading)){reveal(true);return}const r=record(current);r.mistakes=(Number(r.mistakes)||0)+1;r.stage="again";put(current,r);if(!againQueue.some(entry=>key(entry.item)===key(current)))againQueue.push({item:current,wait:Math.max(2,10-r.mistakes*2)});reveal(false,true);home()}
 function rate(v){const r=record(current),writingMode=!exampleContainsWord(current);if(writingMode){const wasCorrect=v!=="again";recordSessionAnswer(current,wasCorrect,v==="again"?tr().again:"");}if(v==="again"){r.mistakes=(Number(r.mistakes)||0)+1;r.stage="again";againQueue.push({item:current,wait:Math.max(2,10-r.mistakes*2)})}else if(v==="hard"){r.stage="hard";delayed.push(current)}else{r.easyCount=(r.easyCount||0)+1;if(r.easyCount>=2)r.stage="mastered";else{r.stage="easy1";delayed.push(current)}}put(current,r);$("kanji-rating-area").classList.add("hidden");next()}
 function mastered(){
  const list=rows().filter(x=>record(x).stage==="mastered");$("kanji-mastered-list").innerHTML=list.length?list.map(x=>'<div class="kanji-mastered-row"><div><strong>'+x.word+'</strong><small> · '+x.kanji+' · '+(x.example||"")+'</small></div><button data-reset="'+key(x)+'">'+tr().reset+'</button></div>').join(""):"<p>"+tr().empty+"</p>";
  $("kanji-mastered-list").querySelectorAll("[data-reset]").forEach(b=>b.onclick=()=>{const x=list.find(y=>key(y)===b.dataset.reset);put(x,{mistakes:0,stage:"new",easyCount:0});mastered();home()});
 }
 function resumeSession(id){
  let history=[];try{history=JSON.parse(localStorage.getItem("kanji-study-sessions-v1")||"[]");}catch(error){}
  const record=history.find(item=>item.id===id);if(!record||!Array.isArray(record.questions))return false;avatarTracker?.reset(Number(record.avatarWrongStreak)||0);
  const byId=new Map(rows().map(item=>[key(item),item]));
  const items=record.questions.map(q=>byId.get(q.id)).filter(Boolean);
  if(!items.length)return false;
  sessionItems=items;sessionStartedAt=record.startedAt;sessionTotal=Number(record.total)||items.length;sessionType=record.type||"selected";sessionId=record.id;
  sessionAnswers={...(record.answers||{})};sessionMistakes=(record.errors||[]).map(item=>({...item}));
  sessionReviewedKeys=new Set(Array.isArray(record.reviewedKeys)?record.reviewedKeys:Object.keys(sessionAnswers).map(index=>key(items[Number(index)])).filter(Boolean));
  sessionFirstAnswers=new Set();seenKeys=new Set(Array.isArray(record.seenKeys)?record.seenKeys:sessionReviewedKeys);seen=Number(record.seen)||seenKeys.size;total=items.length;answered=!!record.currentAnswered;currentIsReview=!!record.currentIsReview;
  deck=Array.isArray(record.deckIds)?record.deckIds.map(id=>byId.get(id)).filter(Boolean):items.filter((item,index)=>!Object.prototype.hasOwnProperty.call(sessionAnswers,index));
  delayed=Array.isArray(record.delayedIds)?record.delayedIds.map(id=>byId.get(id)).filter(Boolean):[];
  againQueue=Array.isArray(record.againQueue)?record.againQueue.map(entry=>({item:byId.get(entry.id),wait:Number(entry.wait)||0})).filter(entry=>entry.item):[];
  current=record.currentId?byId.get(record.currentId)||null:null;
  const quiz=$("kanji-quiz-view");quiz.querySelectorAll(".kanji-quiz-top,.kanji-progress-track,.kanji-flashcard,.kanji-quiz-foot").forEach(el=>el.hidden=false);
  screen("kanji-study");view("quiz");if(current){draw();}else next();return true;
 }
 function init(){
  if(!$("dashboard-kanji"))return;
  $("dashboard-kanji").onclick=async()=>{await ensureCanonicalRows();selected.clear();home();view("home");screen("kanji-study")};
  $("kanji-tests-back")?.addEventListener("click",()=>screen("tests"));
  $("kanji-start-selected").onclick=()=>{const items=rows().filter(x=>record(x).stage!=="mastered"&&Array.from(selected).some(i=>range(i).some(y=>key(y)===key(x))));if(items.length&&confirm(tr().ready(items.length)))begin(items,"selected")};
  $("kanji-start-errors").onclick=()=>begin(rows().filter(x=>record(x).mistakes>0&&record(x).stage!=="mastered"),"errors");
  $("kanji-open-mastered").onclick=()=>{mastered();view("mastered")};$("kanji-mastered-back").onclick=()=>view("home");
  $("kanji-quit").onclick=()=>{if(confirm(tr().quit)){saveStudySession(false);view("home");home()}};
  $("kanji-next").onclick=()=>{$("kanji-next").classList.add("hidden");next()};
  $("language-select")?.addEventListener("change",()=>{if(!$("kanji-home-view").classList.contains("hidden"))home();if(!$("kanji-mastered-view").classList.contains("hidden"))mastered();});
 $("kanji-report-question-btn").onclick=reportCurrentKanjiQuestion;
  home();
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();

 window.addEventListener("app-update-before-reload",()=>{
   try{
     if(sessionId&&document.getElementById("screen-kanji-study")?.classList.contains("active")){
       saveStudySession(false);
       sessionStorage.setItem("akamonkai-update-resume",JSON.stringify({kind:"kanji",id:sessionId}));
     }
   }catch(error){console.warn("[UPDATE-01] Could not save the active Kanji session",error);}
 });
 window.KanjiStudy={resumeSession};

})();
