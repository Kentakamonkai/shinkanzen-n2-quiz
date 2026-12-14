(function(){
"use strict";
const $=id=>document.getElementById(id);
const screens=[
 {id:"screen-onboarding-language",title:"01 · Écran de bienvenue",detail:"Tout premier écran affiché lors de la première ouverture."},
 {id:"screen-onboarding-intro",title:"02 · Présentation initiale",detail:"Présentation des matières et de l’application."},
 {id:"screen-onboarding-avatar",title:"03 · Création du personnage",detail:"Choix du pseudo, du compagnon et aperçu de l’espace d’étude."},
 {id:"screen-home",title:"04 · Choix de la langue",detail:"Sélection de la langue des explications avant l’accès au tableau de bord."}
];
let rendered=false;
function escapeAttr(value){return String(value).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;");}
function frameSource(section){
 const clone=section.cloneNode(true);
 clone.classList.remove("screen","active","hidden");
 clone.classList.add("admin-onboarding-preview-screen");
 clone.querySelectorAll("button,input,select,textarea").forEach(control=>{control.setAttribute("disabled","disabled");control.setAttribute("tabindex","-1");});
 clone.querySelectorAll("a").forEach(link=>{link.removeAttribute("href");link.setAttribute("tabindex","-1");});
 const styles=[...document.querySelectorAll('link[rel="stylesheet"]')].map(link=>'<link rel="stylesheet" href="'+escapeAttr(link.href)+'">').join("");
 const theme=document.body.getAttribute("data-theme")||"day";
 const custom='<style>html,body{margin:0;min-height:100%;overflow-x:hidden}body{padding:18px 0!important;background:var(--page-bg,#0b1220)!important}.grain,.topbar,.sticky-actions{display:none!important}.shell{width:min(100% - 24px,1120px)!important;margin:0 auto!important;padding:0!important}.admin-onboarding-preview-screen{display:block!important;visibility:visible!important;position:relative!important;width:100%!important;max-width:none!important;margin:0!important;opacity:1!important;transform:none!important}.admin-onboarding-preview-screen [disabled]{cursor:default!important;pointer-events:none!important}</style>';
 return '<!doctype html><html lang="'+escapeAttr(document.documentElement.lang||"fr")+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><base href="'+escapeAttr(document.baseURI)+'">'+styles+custom+'</head><body data-theme="'+escapeAttr(theme)+'"><main class="shell">'+clone.outerHTML+'</main></body></html>';
}
function render(){
 const host=$("admin-onboarding-previews");if(!host||rendered)return;
 const cards=[];
 screens.forEach(item=>{
  const section=$(item.id);if(!section)return;
  const card=document.createElement("article");card.className="admin-onboarding-preview";
  const heading=document.createElement("div");heading.className="admin-onboarding-preview-heading";
  const title=document.createElement("strong");title.textContent=item.title;
  const detail=document.createElement("span");detail.textContent=item.detail;
  heading.append(title,detail);
  const frame=document.createElement("iframe");frame.title=item.title+" — aperçu visuel";frame.loading="lazy";frame.setAttribute("sandbox","allow-same-origin");frame.srcdoc=frameSource(section);
  card.append(heading,frame);cards.push(card);
 });
 if(!cards.length){host.textContent="Les écrans initiaux n’ont pas pu être chargés.";return;}
 host.replaceChildren(...cards);rendered=true;
}
window.renderOnboardingLab=render;
})();
