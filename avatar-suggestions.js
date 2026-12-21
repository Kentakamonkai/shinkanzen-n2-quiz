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
 fr:{kicker:"TON COMPAGNON TE PROPOSE",title:"J’ai choisi ta prochaine révision !",lead:"Aujourd’hui, je te propose de travailler :",cta:"Commencer cette révision",close:"Fermer"},
 en:{kicker:"YOUR COMPANION SUGGESTS",title:"I picked your next review!",lead:"Today, I suggest practising:",cta:"Start this review",close:"Close",trigger:"Open the suggested review",description:"Click to discover the suggested review"},
 vi:{kicker:"BẠN ĐỒNG HÀNH GỢI Ý",title:"Mình đã chọn bài ôn tiếp theo!",lead:"Hôm nay, mình đề xuất ôn:",cta:"Bắt đầu ôn tập",close:"Đóng"},
 "zh-CN":{kicker:"学习伙伴为你推荐",title:"我选好了下一项复习！",lead:"今天建议你练习：",cta:"开始复习",close:"关闭"},
 "zh-TW":{kicker:"學習夥伴為你推薦",title:"我選好了下一項複習！",lead:"今天建議你練習：",cta:"開始複習",close:"關閉"},
 ko:{kicker:"학습 파트너의 추천",title:"다음 복습을 골랐어요!",lead:"오늘은 다음 과목을 연습해 봐요:",cta:"복습 시작하기",close:"닫기"},
 es:{kicker:"TU COMPAÑERO TE SUGIERE",title:"¡He elegido tu próximo repaso!",lead:"Hoy te propongo practicar:",cta:"Empezar este repaso",close:"Cerrar"},
 it:{kicker:"IL TUO COMPAGNO TI CONSIGLIA",title:"Ho scelto il tuo prossimo ripasso!",lead:"Oggi ti propongo di esercitarti in:",cta:"Inizia il ripasso",close:"Chiudi"},
 ne:{kicker:"तपाईंको साथीको सुझाव",title:"मैले अर्को अभ्यास छानेँ!",lead:"आज यो विषय अभ्यास गरौँ:",cta:"अभ्यास सुरु गर्नुहोस्",close:"बन्द गर्नुहोस्"},
 my:{kicker:"သင့်အဖော်၏ အကြံပြုချက်",title:"နောက်ထပ်လေ့ကျင့်ခန်းကို ရွေးပြီးပါပြီ။",lead:"ဒီနေ့ ဒီဘာသာရပ်ကို လေ့ကျင့်ကြရအောင်။",cta:"စတင်လေ့ကျင့်ရန်",close:"ပိတ်ရန်"},
 be:{kicker:"ТВОЙ ПАРТНЁР РЭКАМЕНДУЕ",title:"Я выбраў наступнае паўтарэнне!",lead:"Сёння прапаную папрактыкавацца ў:",cta:"Пачаць паўтарэнне",close:"Закрыць"}
};
const modal=document.getElementById("avatar-suggestions-dialog");if(!modal)return;
const closeButton=document.getElementById("avatar-suggestions-close");
const actionButton=document.getElementById("avatar-suggestion-action");
const title=modal.querySelector("#avatar-suggestions-title");
const lead=modal.querySelector("[data-suggestion-copy='lead']");
const kicker=modal.querySelector("[data-suggestion-copy='kicker']");
const cta=modal.querySelector("[data-suggestion-copy='cta']");
const subjectName=modal.querySelector("#avatar-suggestion-subject");
const subjectIcon=modal.querySelector("#avatar-suggestion-icon");
let previousFocus=null,selected=null;
function locale(){const value=localStorage.getItem("shinkanzenN2Language")||document.documentElement.lang||"fr";return COPY[value]?value:"fr";}
function copy(){return COPY[locale()];}
function triggerLabel(){return copy().trigger||COPY.fr.trigger;}
function triggerDescription(){return copy().description||COPY.fr.description;}
function choose(){return SUBJECTS[Math.floor(Math.random()*SUBJECTS.length)];}
function renderCopy(){
 const words=copy();
 kicker.textContent=words.kicker;title.textContent=words.title;lead.textContent=words.lead;cta.textContent=words.cta;
 closeButton.setAttribute("aria-label",words.close);
 if(selected){
  subjectName.textContent=selected.name;subjectIcon.textContent=selected.icon;
  actionButton.setAttribute("aria-label",words.cta+" : "+selected.name);
 }
}
function open(){
 previousFocus=document.activeElement;selected=choose();renderCopy();
 modal.hidden=false;document.body.classList.add("avatar-suggestions-open");
 actionButton.focus();return true;
}
function close(){
 modal.hidden=true;document.body.classList.remove("avatar-suggestions-open");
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