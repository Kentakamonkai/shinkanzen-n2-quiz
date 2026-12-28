(() => {
"use strict";
const SUBJECTS=[
 {id:"n2",button:"dashboard-start",name:"文法N2",icon:"文"},
 {id:"n3",button:"dashboard-n3-open",name:"文法N3",icon:"学"},
 {id:"vocab",button:"dashboard-vocabulary",name:"語彙",icon:"語"},
 {id:"kanji",button:"dashboard-kanji",name:"漢字",icon:"漢"},
 {id:"theme",button:"dashboard-theme-betsu",name:"テーマ別",icon:"複"}
];
const COPY={
 fr:{speech:"Hé ! Et si on s’attaquait à {subject} ? Je t’ai préparé une petite session !",cta:"C’est parti !",close:"Fermer",trigger:"Découvrir ma suggestion",description:"Clique pour découvrir la révision que je te propose",dialog:"Suggestion de révision"},
 en:{speech:"Hey! How about a little {subject} practice? I’ve picked a session for you!",cta:"Let’s go!",close:"Close",trigger:"Discover my suggestion",description:"Click to discover your suggested review",dialog:"Review suggestion"},
 vi:{speech:"Này! Mình cùng luyện {subject} nhé? Mình đã chuẩn bị một buổi ôn tập cho bạn rồi!",cta:"Bắt đầu thôi!",close:"Đóng",trigger:"Xem gợi ý của mình",description:"Nhấn để khám phá bài ôn tập được đề xuất",dialog:"Gợi ý ôn tập"},
 "zh-CN":{speech:"嘿！来做一组{subject}练习怎么样？我已经为你挑好内容啦！",cta:"出发！",close:"关闭",trigger:"看看我的建议",description:"点击查看推荐的复习内容",dialog:"复习建议"},
 "zh-TW":{speech:"嘿！來做一組{subject}練習怎麼樣？我已經幫你挑好內容囉！",cta:"出發！",close:"關閉",trigger:"看看我的建議",description:"點擊查看推薦的複習內容",dialog:"複習建議"},
 ko:{speech:"있지! {subject} 연습 같이 해 볼래요? 딱 맞는 복습을 골라 뒀어요!",cta:"시작해요!",close:"닫기",trigger:"내 추천 보기",description:"클릭해서 추천 복습을 확인하세요",dialog:"복습 추천"},
 es:{speech:"¡Oye! ¿Practicamos un poco de {subject}? ¡Ya he elegido una sesión para ti!",cta:"¡Vamos!",close:"Cerrar",trigger:"Descubrir mi sugerencia",description:"Haz clic para descubrir el repaso que te propongo",dialog:"Sugerencia de repaso"},
 it:{speech:"Ehi! Che ne dici di esercitarci un po’ con {subject}? Ho già scelto una sessione per te!",cta:"Andiamo!",close:"Chiudi",trigger:"Scopri il mio suggerimento",description:"Clicca per scoprire il ripasso che ti propongo",dialog:"Suggerimento di ripasso"},
 ne:{speech:"ए! {subject} को अलि अभ्यास गरौँ न? मैले तिम्रो लागि एउटा सत्र छानेको छु!",cta:"सुरु गरौँ!",close:"बन्द गर्नुहोस्",trigger:"मेरो सुझाव हेर्नुहोस्",description:"सुझाइएको अभ्यास हेर्न क्लिक गर्नुहोस्",dialog:"अभ्यासको सुझाव"},
 my:{speech:"ဟေး! {subject} ကို အတူတူ လေ့ကျင့်ကြမလား။ မင်းအတွက် လေ့ကျင့်ခန်းတစ်ခု ရွေးထားတယ်!",cta:"စလိုက်ရအောင်!",close:"ပိတ်ရန်",trigger:"အကြံပြုချက်ကို ကြည့်ရန်",description:"အကြံပြုထားသော လေ့ကျင့်ခန်းကို ကြည့်ရန် နှိပ်ပါ",dialog:"လေ့ကျင့်ရန် အကြံပြုချက်"},
 be:{speech:"Гэй! Можа, крыху папрактыкуемся ў {subject}? Я ўжо выбраў для цябе занятак!",cta:"Пачынаем!",close:"Закрыць",trigger:"Паглядзець маю прапанову",description:"Націсні, каб убачыць прапанаванае паўтарэнне",dialog:"Прапанова паўтарэння"}
};
const modal=document.getElementById("avatar-suggestions-dialog");if(!modal)return;
const closeButton=document.getElementById("avatar-suggestions-close");
const actionButton=document.getElementById("avatar-suggestion-action");
const speech=modal.querySelector("#avatar-suggestion-speech");
const cta=modal.querySelector("[data-suggestion-copy='cta']");
const subjectName=modal.querySelector("#avatar-suggestion-subject");
const subjectIcon=modal.querySelector("#avatar-suggestion-icon");
let previousFocus=null,selected=null,previousExpression=null,expressionChanged=false;
function locale(){const value=localStorage.getItem("shinkanzenN2Language")||document.documentElement.lang||"fr";return COPY[value]?value:"fr";}
function copy(){return COPY[locale()];}
function triggerLabel(){return copy().trigger;}
function triggerDescription(){return copy().description;}
function choose(){
 const courseTwo=localStorage.getItem("kimatsu-active-course")==="2"||window.KIMATSU_ACTIVE_COURSE==="2";
 const available=courseTwo?SUBJECTS.filter(subject=>subject.id!=="n3"&&subject.id!=="vocab"):SUBJECTS;
 return available[Math.floor(Math.random()*available.length)];
}
function renderCopy(){
 const words=copy();
 speech.textContent=words.speech.replace("{subject}",selected?.name||"");
 cta.textContent=words.cta;
 closeButton.setAttribute("aria-label",words.close);
 modal.querySelector("[role='dialog']").setAttribute("aria-label",words.dialog);
 if(selected){
  subjectName.textContent=selected.name;subjectIcon.textContent=selected.icon;
  actionButton.setAttribute("aria-label",words.cta+" : "+selected.name);
 }
}
function setSuggestionExpression(){
 const manager=window.KIMATSUAvatarManager;
 const state=manager?.getState?.();
 previousExpression=state?.expression||"neutral";
 const next=Math.random()<.5?"happy":"cheering";
 expressionChanged=Boolean(manager&&typeof manager.setExpression==="function");
 if(expressionChanged)manager.setExpression(next);
}
function restoreExpression(){
 if(expressionChanged&&previousExpression)window.KIMATSUAvatarManager?.setExpression?.(previousExpression);
 previousExpression=null;expressionChanged=false;
}
function open(){
 previousFocus=document.activeElement;selected=choose();setSuggestionExpression();renderCopy();
 modal.hidden=false;document.body.classList.add("avatar-suggestions-open");
 actionButton.focus();return true;
}
function close(){
 modal.hidden=true;document.body.classList.remove("avatar-suggestions-open");restoreExpression();
 if(previousFocus?.isConnected)previousFocus.focus();
}
modal.addEventListener("click",event=>{
 if(event.target===modal){close();return;}
 if(event.target.closest("#avatar-suggestion-action")&&selected){
  const button=document.getElementById(selected.button);close();button?.click();
 }
});
closeButton.addEventListener("click",close);
document.addEventListener("keydown",event=>{
 if(modal.hidden)return;
 if(event.key==="Escape"){close();return;}
 if(event.key==="Tab"){
  const focusable=[closeButton,actionButton];
  const first=focusable[0],last=focusable[focusable.length-1];
  if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
  else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
 }
});
window.addEventListener("kimatsu:language-changed",()=>{if(!modal.hidden)renderCopy();});
document.getElementById("settings-language-select")?.addEventListener("change",()=>{if(!modal.hidden)renderCopy();});
window.KIMATSUAvatarSuggestions={open,close,getSelected:()=>selected?.id||null,getTriggerLabel:triggerLabel,getTriggerDescription:triggerDescription,refresh:()=>{if(!modal.hidden)renderCopy();}};
})();