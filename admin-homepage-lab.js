(function(){
"use strict";
const $=id=>document.getElementById(id);
let rendered=false;
function esc(value){return String(value).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;");}
function renderRealHomepage(){
 const host=$("admin-homepage-experiments"),source=$("screen-dashboard");
 if(!host||!source||rendered)return;
 const dashboard=source.cloneNode(true);
 dashboard.classList.remove("screen","active","hidden");
 dashboard.classList.add("admin-real-homepage-screen");
 dashboard.querySelectorAll("button,input,select,textarea").forEach(el=>{el.disabled=true;el.tabIndex=-1;});
 dashboard.querySelectorAll("a").forEach(el=>{el.removeAttribute("href");el.tabIndex=-1;});
 const avatar=dashboard.querySelector("#dashboard-avatar");
 const newGenAvatar="assets/Avatars New Gen/Sixth Poses/yeti-sixth-pose.png";
 const avatarImage=()=>'<img data-new-gen-avatar="yeti" src="'+esc(newGenAvatar)+'" alt="Avatar New Gen : Yeti">';
 // This preview deliberately uses a registered New Gen asset instead of the
 // legacy emoji stored in the current player profile.
 if(avatar) avatar.innerHTML=avatarImage();
 const floating=document.createElement("div");
 floating.className="admin-home-floating-avatar";
 floating.setAttribute("aria-label","Avatar New Gen Yeti affiché en bas à droite");
 floating.innerHTML=avatarImage();
 dashboard.append(floating);
 const styles=[...document.querySelectorAll('link[rel="stylesheet"]')].map(link=>'<link rel="stylesheet" href="'+esc(link.href)+'">').join("");
 const custom='<style>html,body{margin:0;min-height:100%;overflow-x:hidden}body{padding:18px!important;background:var(--page-bg,#0b1220)!important}.grain,.topbar,.sticky-actions{display:none!important}.shell{width:min(100% - 24px,1200px)!important;margin:0 auto!important;padding:0!important}.admin-real-homepage-screen{display:block!important;visibility:visible!important;position:relative!important;width:100%!important;max-width:none!important;margin:0!important;opacity:1!important;transform:none!important}.admin-real-homepage-screen [disabled]{cursor:default!important;pointer-events:none!important}.admin-home-floating-avatar{position:fixed;right:22px;bottom:20px;z-index:9999;width:112px;height:132px;display:flex;align-items:flex-end;justify-content:center;pointer-events:none;filter:drop-shadow(0 8px 12px #0008)}.admin-home-floating-avatar>*{max-width:100%;max-height:100%;object-fit:contain}.admin-home-floating-avatar img{width:100%;height:100%;object-fit:contain}.admin-home-floating-avatar canvas{max-width:100%;max-height:100%}</style>';
 const doc='<!doctype html><html lang="'+esc(document.documentElement.lang||"fr")+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><base href="'+esc(document.baseURI)+'">'+styles+custom+'</head><body data-theme="'+esc(document.body.getAttribute("data-theme")||"day")+'"><main class="shell">'+dashboard.outerHTML+'</main></body></html>';
 const frame=document.createElement("iframe");
 frame.className="admin-homepage-preview-frame";
 frame.title="Aperçu de la véritable page principale avec avatar en bas à droite";
 frame.setAttribute("sandbox","allow-same-origin");
 frame.srcdoc=doc;
 host.replaceChildren(frame);
 rendered=true;
}
function category(name){
 const home=name==="homepage",onboarding=name==="onboarding";
 $("admin-homepage-lab-panel")?.classList.toggle("hidden",!home);
 $("admin-onboarding-lab-panel")?.classList.toggle("hidden",!onboarding);
 document.querySelectorAll("[data-lab-category]").forEach(button=>{
  const active=button.dataset.labCategory===name;
  button.classList.toggle("is-active",active);
  button.setAttribute("aria-pressed",String(active));
 });
 if(home)renderRealHomepage();
 if(onboarding)window.renderOnboardingLab?.();
}
document.querySelector(".admin-lab-categories")?.addEventListener("click",event=>{
 const button=event.target.closest("[data-lab-category]");
 if(button)category(button.dataset.labCategory);
});
})();
