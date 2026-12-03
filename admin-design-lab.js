(function(){
"use strict";
const $=id=>document.getElementById(id);
const STORE="kimatsu-design-lab-favorites-v1";
const actions=[["◉","Profil"],["↗","Stats"],["▤","Sessions"],["✎","Erreurs"]];
const variants=[
{id:"01",name:"Signature frame",note:"Version de référence : cadre fin, nom ciselé et titre doré.",layout:"split"},
{id:"02",name:"Double contour",note:"Double liseré bleu froid avec angles dorés discrets.",layout:"split"},
{id:"03",name:"Obsidian crest",note:"Cadre sombre profond, plaque de titre façon insigne.",layout:"split"},
{id:"04",name:"Electric corners",note:"Coins lumineux électriques et titre blanc gravé.",layout:"split"},
{id:"05",name:"Gold rail",note:"Montant doré latéral, titre traité comme une distinction.",layout:"split"},
{id:"06",name:"Titanium edge",note:"Bordure métallique froide, relief subtil et titre compact.",layout:"split"},
{id:"07",name:"Royal seal",note:"Encadrement cérémoniel fin, cartouche de titre.",layout:"split"},
{id:"08",name:"Neon inset",note:"Cadre intérieur lumineux et titre souligné au bleu.",layout:"split"},
{id:"09",name:"Cutline",note:"Cadre asymétrique taillé en diagonale, titre en capitales.",layout:"split"},
{id:"10",name:"Black label",note:"Carte très nette, plaque supérieure et titre façon signature.",layout:"split"},
{id:"11",name:"Royal filigree",note:"Le sceau royal devient plus ouvragé, avec des filets dorés gravés.",layout:"split"},
{id:"12",name:"Crownline",note:"Une ligne de couronne souligne le haut de la carte, sans l’alourdir.",layout:"split"},
{id:"13",name:"Imperial double",note:"Double encadrement d’or patiné et profondeur plus cérémonielle.",layout:"split"},
{id:"14",name:"Laurel insignia",note:"Un emblème de laurier discret encadre le titre comme une distinction.",layout:"split"},
{id:"15",name:"Velvet regalia",note:"Bleu nuit velours, or doux et contraste blanc froid.",layout:"split"},
{id:"16",name:"Royal side seal",note:"Sceau vertical sur le côté, pour une silhouette plus singulière.",layout:"split"},
{id:"17",name:"Gilded corners",note:"Angles ouvragés et cadre minimal, avec des accents dorés précis.",layout:"split"},
{id:"18",name:"Sovereign plaque",note:"Cartouche central plus affirmé, comme une plaque d’honneur.",layout:"split"},
{id:"19",name:"Heritage engraving",note:"Traits fins façon gravure et titre doré plus solennel.",layout:"split"},
{id:"20",name:"Midnight crest",note:"Blason lumineux très discret sur un fond bleu presque noir.",layout:"split"}
]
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
 return '<article class="lab-experiment"><header><div><small>PROTOTYPE '+v.id+'</small><h3>'+v.name+'</h3><p>'+v.note+'</p></div><button class="lab-favorite" type="button" data-favorite="'+v.id+'" aria-pressed="false">☆ À garder</button></header><div class="lab-preview lab-split lab-variant-'+v.id+'"><div class="lab-player-card lab-frame-'+v.id+'">'+body+'</div>'+countdown()+'</div></article>';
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