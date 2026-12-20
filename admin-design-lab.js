(function(){
"use strict";
const $=id=>document.getElementById(id);
const STORE="kimatsu-design-lab-favorites-v1";
const tr=(key,fallback)=>window.adminTranslate?.(key)||fallback;
const actions=[["◉",tr("profile","Profile")],["↗",tr("stats","Stats")],["▤",tr("sessions","Sessions")],["✎",tr("errors","Errors")]];
const variants=[
{id:"11",name:"Royal filigree",note:"La référence conservée : cadre royal fin et cartouche doré ouvragé.",layout:"split",frame:"11"},
{id:"12",name:"Liquid gold",note:"Or liquide dégradé, reflet lumineux et relief métallique.",layout:"split",frame:"11"},
{id:"13",name:"Royal emboss",note:"Plaque dorée en relief, avec ombre profonde et bords ciselés.",layout:"split",frame:"11"},
{id:"14",name:"Gilded ribbon",note:"Ruban d’honneur doré, élégant et légèrement incurvé.",layout:"split",frame:"11"},
{id:"15",name:"Gold aura",note:"Lettres dorées lumineuses avec halo discret.",layout:"split",frame:"11"},
{id:"16",name:"Imperial seal",note:"Insigne royal compact, serti d’un double filet.",layout:"split",frame:"11"},
{id:"17",name:"Laurel crown",note:"Titre encadré de lauriers, comme une distinction officielle.",layout:"split",frame:"11"},
{id:"18",name:"Black gold",note:"Plaque noire laquée et typographie or champagne.",layout:"split",frame:"11"},
{id:"19",name:"Engraved gold",note:"Effet gravure dans le métal, avec contraste clair-obscur.",layout:"split",frame:"11"},
{id:"20",name:"Diamond crest",note:"Cartouche géométrique et éclat de pierre précieuse.",layout:"split",frame:"11"},
{id:"21",name:"Gold foil",note:"Feuille d’or texturée, reflets chauds et finition premium.",layout:"split",frame:"11"},
{id:"22",name:"Sovereign type",note:"Lettres capitales dorées, espacées et très sculpturales.",layout:"split",frame:"11"},
{id:"23",name:"Medallion",note:"Médaillon doré miniature intégré au titre.",layout:"split",frame:"11"},
{id:"24",name:"Double halo",note:"Double contour or et lueur extérieure maîtrisée.",layout:"split",frame:"11"},
{id:"25",name:"Champagne satin",note:"Or champagne satiné, doux mais très contrasté.",layout:"split",frame:"11"},
{id:"26",name:"Crown jewel",note:"Titre serti d’un petit joyau et d’un cadre de prestige.",layout:"split",frame:"11"}
]
const escapeHtml=v=>String(v??"").replace(/[&<>\"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function profile(){
 let p={};try{p=JSON.parse(localStorage.getItem("n2-player-profile-v1")||"{}")||{};}catch(e){}
 let xp=Math.max(0,Number(p.xp)||0),level=1,needed=15;
 while(xp>=needed){xp-=needed;level++;needed=15+(level-1)*2;}
 const avatarId=Number.isInteger(Number(p.avatarId))?Number(p.avatarId):4;
 return {name:p.name||"KENTA",title:p.title||"Débutant",level,within:xp,needed,avatarId};
}
function favorites(){try{return JSON.parse(localStorage.getItem(STORE)||"[]");}catch(e){return [];}}
function saveFavorites(v){try{localStorage.setItem(STORE,JSON.stringify(v));}catch(e){}}
function countdown(){return '<div class="lab-countdown"><span class="lab-countdown-mark">◷</span><span>'+tr("countdown","COUNTDOWN")+'</span><b>'+tr("independentAccess","INDEPENDENT ACCESS")+'</b></div>';}
function actionsMarkup(layout){
 return '<div class="lab-actions lab-actions-'+layout+'">'+actions.map(([icon,label])=>'<span class="lab-action"><i aria-hidden="true">'+icon+'</i><small>'+label+'</small></span>').join("")+'</div>';
}
function cardMarkup(v,p){
 const percent=Math.round(p.within/p.needed*100);
 const identity='<div class="lab-identity"><small class="lab-kicker">PLAYER / 赤門会</small><strong class="lab-name">'+escapeHtml(p.name)+'</strong><span class="lab-title">'+escapeHtml(p.title)+'</span></div>';
 const avatar='<div class="lab-avatar" aria-hidden="true">'+(p.avatarId>=100&&p.avatarId<=144?'<span class="new-gen-avatar-art" data-new-gen-avatar-id="'+p.avatarId+'"></span>':'<span>New Gen</span>')+'</div>';
 const level='<div class="lab-level"><b>'+p.level+'</b><small>'+tr("level","LEVEL")+'</small></div>';
 const xp='<div class="lab-xp"><div><span>'+tr("exp","EXP")+'</span><b>'+p.within+' / '+p.needed+' XP</b></div><i><em style="width:'+percent+'%"></em></i></div>';
 let body="";
 switch(v.layout){
 case "split": body='<div class="lab-card-main">'+avatar+identity+level+'</div>'+xp+actionsMarkup(v.layout);break;
 case "insignia": body='<div class="lab-card-main">'+avatar+identity+'<div class="lab-insignia">'+level+'<span>'+tr("rank","RANK")+'</span></div></div>'+xp+actionsMarkup(v.layout);break;
 case "identity": body='<div class="lab-card-main lab-identity-first">'+identity+avatar+'</div><div class="lab-inline-meta">'+level+xp+'</div>'+actionsMarkup(v.layout);break;
 case "gold": body='<div class="lab-card-main">'+avatar+identity+'</div><div class="lab-gold-line">'+level+xp+'</div>'+actionsMarkup(v.layout);break;
 case "command": body='<div class="lab-card-main">'+avatar+identity+'<div class="lab-level-compact">LV.<b>'+p.level+'</b></div></div>'+xp+actionsMarkup(v.layout);break;
 case "open": body='<div class="lab-card-main">'+avatar+identity+level+'</div>'+xp+actionsMarkup(v.layout);break;
 case "cut": body='<div class="lab-cut-top"><span>'+tr("playerId","PLAYER ID")+' / 0'+v.id+'</span><b>赤門会</b></div><div class="lab-card-main">'+avatar+identity+level+'</div>'+xp+actionsMarkup(v.layout);break;
 case "glass": body='<div class="lab-card-main">'+avatar+identity+level+'</div>'+xp+actionsMarkup(v.layout);break;
 case "metal": body='<div class="lab-card-main">'+identity+level+'</div><div class="lab-metal-bottom">'+avatar+xp+'</div>'+actionsMarkup(v.layout);break;
 case "console": body='<div class="lab-console-top">'+avatar+identity+level+'</div>'+xp+actionsMarkup(v.layout);break;
 }
 return '<article class="lab-experiment"><header><div><small>'+tr("prototype","PROTOTYPE")+' '+v.id+'</small><h3>'+v.name+'</h3><p>'+v.note+'</p></div><button class="lab-favorite" type="button" data-favorite="'+v.id+'" aria-pressed="false">'+tr("keep","Save")+'</button></header><div class="lab-preview lab-split lab-variant-'+v.id+'"><div class="lab-player-card lab-frame-'+(v.frame||v.id)+'">'+body+'</div>'+countdown()+'</div></article>';
}
function render(){
 const el=$("admin-player-card-experiments");if(!el)return;
 const p=profile(),saved=favorites();
 el.innerHTML=variants.map(v=>cardMarkup(v,p)).join("");
 window.NewGenAvatarRuntime?.hydrate?.(el);
 el.querySelectorAll("[data-favorite]").forEach(btn=>{
  const id=btn.dataset.favorite,active=saved.includes(id);
  btn.classList.toggle("is-saved",active);btn.setAttribute("aria-pressed",String(active));btn.textContent=active?"★ "+tr("kept","Saved"):"☆ "+tr("keep","Save");
 });
 el.onclick=e=>{
  const btn=e.target.closest("[data-favorite]");if(!btn)return;
  const id=btn.dataset.favorite,now=favorites(),next=now.includes(id)?now.filter(x=>x!==id):[...now,id];
  saveFavorites(next);btn.classList.toggle("is-saved",next.includes(id));btn.setAttribute("aria-pressed",String(next.includes(id)));btn.textContent=next.includes(id)?"★ "+tr("kept","Saved"):"☆ "+tr("keep","Save");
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