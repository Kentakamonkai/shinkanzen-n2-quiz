(function(){
"use strict";
const $=id=>document.getElementById(id);
const STORE="kimatsu-design-lab-favorites-v1";
const actions=[["◉","Profil"],["↗","Stats"],["▤","Sessions"],["✎","Erreurs"]];
const variants=[
{id:"01",name:"Split signature",note:"Avatar à gauche, identité au centre, actions en bandeau.",layout:"split"},
{id:"02",name:"Level insignia",note:"Niveau traité comme un insigne indépendant.",layout:"insignia"},
{id:"03",name:"Identity first",note:"Pseudo dominant, avatar réduit à une signature.",layout:"identity"},
{id:"04",name:"Gold index",note:"Accent doré vertical et hiérarchie éditoriale.",layout:"gold"},
{id:"05",name:"Command strip",note:"Actions réunies dans une barre technique compacte.",layout:"command"},
{id:"06",name:"Open frame",note:"Pas de grosse carte : seulement des lignes et des repères.",layout:"open"},
{id:"07",name:"Electric cut",note:"Composition asymétrique avec tranche bleue.",layout:"cut"},
{id:"08",name:"Glass panel",note:"Superposition translucide et contours froids.",layout:"glass"},
{id:"09",name:"Metallic minimal",note:"Très sobre, or réservé au niveau et à l’XP.",layout:"metal"},
{id:"10",name:"Compact console",note:"Identité et progression sur une ligne, commandes dessous.",layout:"console"}
];
const escapeHtml=v=>String(v??"").replace(/[&<>\"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function profile(){
 let p={};try{p=JSON.parse(localStorage.getItem("n2-player-profile-v1")||"{}")||{};}catch(e){}
 let xp=Math.max(0,Number(p.xp)||0),level=1,needed=15;
 while(xp>=needed){xp-=needed;level++;needed=15+(level-1)*2;}
 const avatarId=Number.isInteger(Number(p.avatarId))?Number(p.avatarId):4;
 const avatar=(window.AVATAR_CATALOG||[]).find(x=>Number(x.id)===avatarId);
 return {name:p.name||"KENTA",title:p.title||"Débutant",level,within:xp,needed,avatar:avatar?.emoji||"🐼"};
}
function favorites(){try{return JSON.parse(localStorage.getItem(STORE)||"[]");}catch(e){return [];}}
function saveFavorites(v){try{localStorage.setItem(STORE,JSON.stringify(v));}catch(e){}}
function countdown(){return '<div class="lab-countdown"><span class="lab-countdown-mark">◷</span><span>COMPTE À REBOURS</span><b>ACCÈS INDÉPENDANT</b></div>';}
function actionsMarkup(layout){
 return '<div class="lab-actions lab-actions-'+layout+'">'+actions.map(([icon,label])=>'<span class="lab-action"><i aria-hidden="true">'+icon+'</i><small>'+label+'</small></span>').join("")+'</div>';
}
function cardMarkup(v,p){
 const percent=Math.round(p.within/p.needed*100);
 const identity='<div class="lab-identity"><small class="lab-kicker">PLAYER / 赤門会</small><strong class="lab-name">'+escapeHtml(p.name)+'</strong><span class="lab-title">'+escapeHtml(p.title)+'</span></div>';
 const avatar='<div class="lab-avatar" aria-hidden="true">'+escapeHtml(p.avatar)+'</div>';
 const level='<div class="lab-level"><b>'+p.level+'</b><small>LEVEL</small></div>';
 const xp='<div class="lab-xp"><div><span>EXP</span><b>'+p.within+' / '+p.needed+' XP</b></div><i><em style="width:'+percent+'%"></em></i></div>';
 let body="";
 switch(v.layout){
 case "split": body='<div class="lab-card-main">'+avatar+identity+level+'</div>'+xp+actionsMarkup(v.layout);break;
 case "insignia": body='<div class="lab-card-main">'+avatar+identity+'<div class="lab-insignia">'+level+'<span>RANK</span></div></div>'+xp+actionsMarkup(v.layout);break;
 case "identity": body='<div class="lab-card-main lab-identity-first">'+identity+avatar+'</div><div class="lab-inline-meta">'+level+xp+'</div>'+actionsMarkup(v.layout);break;
 case "gold": body='<div class="lab-card-main">'+avatar+identity+'</div><div class="lab-gold-line">'+level+xp+'</div>'+actionsMarkup(v.layout);break;
 case "command": body='<div class="lab-card-main">'+avatar+identity+'<div class="lab-level-compact">LV.<b>'+p.level+'</b></div></div>'+xp+actionsMarkup(v.layout);break;
 case "open": body='<div class="lab-card-main">'+avatar+identity+level+'</div>'+xp+actionsMarkup(v.layout);break;
 case "cut": body='<div class="lab-cut-top"><span>PLAYER ID / 0'+v.id+'</span><b>赤門会</b></div><div class="lab-card-main">'+avatar+identity+level+'</div>'+xp+actionsMarkup(v.layout);break;
 case "glass": body='<div class="lab-card-main">'+avatar+identity+level+'</div>'+xp+actionsMarkup(v.layout);break;
 case "metal": body='<div class="lab-card-main">'+identity+level+'</div><div class="lab-metal-bottom">'+avatar+xp+'</div>'+actionsMarkup(v.layout);break;
 case "console": body='<div class="lab-console-top">'+avatar+identity+level+'</div>'+xp+actionsMarkup(v.layout);break;
 }
 return '<article class="lab-experiment"><header><div><small>PROTOTYPE '+v.id+'</small><h3>'+v.name+'</h3><p>'+v.note+'</p></div><button class="lab-favorite" type="button" data-favorite="'+v.id+'" aria-pressed="false">☆ À garder</button></header><div class="lab-preview lab-'+v.layout+'"><div class="lab-player-card">'+body+'</div>'+countdown()+'</div></article>';
}
function render(){
 const el=$("admin-player-card-experiments");if(!el)return;
 const p=profile(),saved=favorites();
 el.innerHTML=variants.map(v=>cardMarkup(v,p)).join("");
 el.querySelectorAll("[data-favorite]").forEach(btn=>{
  const id=btn.dataset.favorite,active=saved.includes(id);
  btn.classList.toggle("is-saved",active);btn.setAttribute("aria-pressed",String(active));btn.textContent=active?"★ Gardée":"☆ À garder";
 });
 el.onclick=e=>{
  const btn=e.target.closest("[data-favorite]");if(!btn)return;
  const id=btn.dataset.favorite,now=favorites(),next=now.includes(id)?now.filter(x=>x!==id):[...now,id];
  saveFavorites(next);btn.classList.toggle("is-saved",next.includes(id));btn.setAttribute("aria-pressed",String(next.includes(id)));btn.textContent=next.includes(id)?"★ Gardée":"☆ À garder";
 };
}
function openLab(){
 const main=$("admin-main-view"),lab=$("admin-lab-view");
 if(!main||!lab)return;
 main.classList.add("hidden");lab.classList.remove("hidden");render();window.scrollTo({top:0,behavior:"smooth"});
}
function closeLab(){
 $("admin-lab-view")?.classList.add("hidden");$("admin-main-view")?.classList.remove("hidden");window.scrollTo({top:0,behavior:"smooth"});
}
$("admin-lab-open")?.addEventListener("click",openLab);
$("admin-lab-back")?.addEventListener("click",closeLab);
window.addEventListener("storage",e=>{if(e.key==="n2-player-profile-v1"&&!$("admin-lab-view")?.classList.contains("hidden"))render();});
})();