(function(){
"use strict";
const MANIFEST_URL="./assets/Avatars%20New%20Gen/avatar-catalog.new-gen.json";
let manifest=null,loadPromise=null;
const byId=new Map();
function load(){
 if(loadPromise)return loadPromise;
 loadPromise=fetch(MANIFEST_URL,{cache:"force-cache"}).then(response=>{
  if(!response.ok)throw new Error("Avatar New Gen catalog unavailable: "+response.status);
  return response.json();
 }).then(data=>{
  if(!Array.isArray(data.entries)||data.entries.length!==45)throw new Error("Avatar New Gen catalog must contain 45 entries");
  manifest=data;byId.clear();data.entries.forEach(entry=>byId.set(Number(entry.id),entry));
  window.dispatchEvent(new CustomEvent("new-gen-avatar-catalog-ready",{detail:{count:byId.size,version:data.catalogVersion}}));
  hydrate(document);return data;
 });
 return loadPromise;
}
function getEntry(id){return byId.get(Number(id))||null;}
function getEntries(){return manifest?.entries||[];}
function getVersion(){return manifest?.catalogVersion||null;}
function assetUrl(path){return "./"+String(path||"").split("/").map(encodeURIComponent).join("/");}
function renderInto(host,id,options={}){
 const entry=getEntry(id);if(!host||!entry)return false;
 const key=String(entry.id);
 if(host.dataset.newGenRenderedId===key&&host.querySelector("canvas[data-new-gen-avatar-ready]"))return true;
 host.dataset.newGenAvatarId=key;host.dataset.newGenRenderedId=key;
 host.classList.add("new-gen-avatar-art");host.replaceChildren();
 const canvas=document.createElement("canvas");
 canvas.setAttribute("role","img");
 canvas.setAttribute("aria-label",String(entry.key||"New Gen avatar").replace(/-/g," "));
 canvas.className="new-gen-avatar-canvas";host.appendChild(canvas);
 const source=document.createElement("img");
 source.className="new-gen-avatar-source";source.alt="";source.decoding="async";source.loading="eager";host.appendChild(source);
 const beginLoad=()=>{if(!source.src)source.src=assetUrl(entry.asset);};
 if(options.eager===false&&"IntersectionObserver" in window){
  const observer=new IntersectionObserver(records=>{if(records.some(record=>record.isIntersecting)){observer.disconnect();beginLoad();}},{rootMargin:"180px"});
  observer.observe(host);
 }else beginLoad();
 const fail=()=>{host.classList.add("new-gen-avatar-error");canvas.setAttribute("aria-label","Avatar indisponible");};
 const draw=()=>{
  const columns=(entry.expressions||[]).filter(expression=>expression.source==="sprite-sheet").length;
  const width=Math.floor(source.naturalWidth/columns),height=source.naturalHeight;
  const top=Math.round(height*.12),bottom=Math.round(height*.88);
  if(!source.naturalWidth||!height||![5,6].includes(columns)||width<1||bottom<=top){fail();return;}
  canvas.width=width*2;canvas.height=(bottom-top)*2;
  const context=canvas.getContext("2d");if(!context){fail();return;}
  try{context.drawImage(source,0,top,width,bottom-top,0,0,canvas.width,canvas.height);}catch(error){fail();return;}
  canvas.dataset.newGenAvatarReady="true";host.classList.remove("new-gen-avatar-error");
 };
 source.addEventListener("load",draw,{once:true});source.addEventListener("error",fail,{once:true});
 if(source.complete){if(source.naturalWidth)draw();else fail();}
 return true;
}
function hydrate(root=document){
 if(!manifest||!root)return;
 const nodes=[];
 if(root.matches?.("[data-new-gen-avatar-id]"))nodes.push(root);
 root.querySelectorAll?.("[data-new-gen-avatar-id]").forEach(node=>nodes.push(node));
 nodes.forEach(node=>renderInto(node,node.dataset.newGenAvatarId,{eager:!node.closest("#avatar-catalog")}));
}
window.NewGenAvatarRuntime={load,getEntry,getEntries,getVersion,renderInto,hydrate};
load().catch(error=>{window.dispatchEvent(new CustomEvent("new-gen-avatar-catalog-error",{detail:{message:error.message}}));});
})();