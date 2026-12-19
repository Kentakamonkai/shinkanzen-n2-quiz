(function(){
"use strict";
const MANIFEST_URL="./assets/Avatars%20New%20Gen/avatar-catalog.new-gen.json";
let manifest=null,loadPromise=null;
const byId=new Map();
const states=new WeakMap();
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
function largestAlphaBounds(source,left,right){
 const x0=Math.max(0,Math.floor(left)-12),x1=Math.min(source.naturalWidth,Math.ceil(right)+12);
 const width=x1-x0,height=source.naturalHeight;
 if(width<1||height<1)return null;
 const scratch=document.createElement("canvas");scratch.width=width;scratch.height=height;
 const context=scratch.getContext("2d",{willReadFrequently:true});if(!context)return null;
 context.drawImage(source,x0,0,width,height,0,0,width,height);
 let pixels;try{pixels=context.getImageData(0,0,width,height).data;}catch(error){return null;}
 const total=width*height,visited=new Uint8Array(total),stack=new Int32Array(total);
 let bestArea=0,best=null;
 for(let start=0;start<total;start++){
  if(visited[start]||pixels[start*4+3]<=32)continue;
  let top=height,leftEdge=width,rightEdge=0,bottom=0,area=0,sp=0;
  stack[sp++]=start;visited[start]=1;
  while(sp){
   const index=stack[--sp],x=index%width,y=(index/width)|0;
   area++;if(x<leftEdge)leftEdge=x;if(x>rightEdge)rightEdge=x;
   if(y<top)top=y;if(y>bottom)bottom=y;
   let next;
   if(x>0&&(next=index-1)>=0&&!visited[next]&&pixels[next*4+3]>32){visited[next]=1;stack[sp++]=next;}
   if(x+1<width&&(next=index+1)<total&&!visited[next]&&pixels[next*4+3]>32){visited[next]=1;stack[sp++]=next;}
   if(y>0&&(next=index-width)>=0&&!visited[next]&&pixels[next*4+3]>32){visited[next]=1;stack[sp++]=next;}
   if(y+1<height&&(next=index+width)<total&&!visited[next]&&pixels[next*4+3]>32){visited[next]=1;stack[sp++]=next;}
  }
  if(area>bestArea){bestArea=area;best={x:x0+leftEdge,y:top,width:rightEdge-leftEdge+1,height:bottom-top+1};}
 }
 if(!best||bestArea<500)return null;
 const pad=8;
 best.x=Math.max(0,best.x-pad);best.y=Math.max(0,best.y-pad);
 best.width=Math.min(source.naturalWidth-best.x,best.width+pad*2);
 best.height=Math.min(source.naturalHeight-best.y,best.height+pad*2);
 return best;
}
function expressionSource(entry,expression){
 return expression.source==="standalone-pose"?expression.asset:entry.asset;
}
function expressionBounds(entry,expression,source){
 if(expression.id==="neutral"&&entry.portraitCrop)return entry.portraitCrop;
 if(expression.source==="standalone-pose")return largestAlphaBounds(source,0,source.naturalWidth);
 const spriteExpressions=(entry.expressions||[]).filter(item=>item.source==="sprite-sheet");
 const columns=spriteExpressions.length,index=Number(expression.visualOrder);
 if(!columns||!Number.isInteger(index)||index<0||index>=columns)return null;
 const left=Math.round(index*source.naturalWidth/columns);
 const right=Math.round((index+1)*source.naturalWidth/columns);
 return largestAlphaBounds(source,left,right);
}
function renderExpression(state,expressionId){
 const expression=state.entry.expressions.find(item=>item.id===expressionId);
 if(!expression)return false;
 state.expression=expression.id;
 state.host.dataset.newGenAvatarExpression=expression.id;
 const sourcePath=expressionSource(state.entry,expression),url=assetUrl(sourcePath);
 const token=++state.token;
 const fail=()=>{
  if(token!==state.token)return;
  state.host.classList.add("new-gen-avatar-error");
  state.canvas.setAttribute("aria-label","Avatar indisponible");
 };
 const draw=()=>{
  if(token!==state.token||!state.source.naturalWidth)return;
  const crop=expressionBounds(state.entry,expression,state.source);
  if(!crop||![crop.x,crop.y,crop.width,crop.height].every(Number.isInteger)||
     crop.x<0||crop.y<0||crop.width<1||crop.height<1||
     crop.x+crop.width>state.source.naturalWidth||crop.y+crop.height>state.source.naturalHeight){fail();return;}
  const targetWidth=state.entry.portraitCrop.width*2,targetHeight=state.entry.portraitCrop.height*2;
  state.canvas.width=targetWidth;state.canvas.height=targetHeight;
  const context=state.canvas.getContext("2d");if(!context){fail();return;}
  const scale=Math.min(targetWidth/crop.width,targetHeight/crop.height);
  const width=crop.width*scale,height=crop.height*scale;
  const x=(targetWidth-width)/2,y=(targetHeight-height)/2;
  try{context.clearRect(0,0,targetWidth,targetHeight);context.drawImage(state.source,crop.x,crop.y,crop.width,crop.height,x,y,width,height);}catch(error){fail();return;}
  state.canvas.dataset.newGenAvatarReady="true";
  state.canvas.dataset.newGenAvatarReadyExpression=expression.id;
  state.host.classList.remove("new-gen-avatar-error");
  state.canvas.setAttribute("aria-label",String(state.entry.key||"New Gen avatar").replace(/-/g," ")+" — "+expression.id);
 };
 if(state.source.dataset.assetUrl===url&&state.source.complete&&state.source.naturalWidth){draw();return true;}
 state.source.dataset.assetUrl=url;
 state.source.onload=draw;state.source.onerror=fail;state.source.src=url;
 if(state.source.complete&&state.source.naturalWidth)draw();
 return true;
}
function renderInto(host,id,options={}){
 const entry=getEntry(id);if(!host||!entry)return false;
 let state=states.get(host);
 if(state&&state.entry.id===entry.id){
  if(options.expression)renderExpression(state,options.expression);
  return true;
 }
 host.dataset.newGenAvatarId=String(entry.id);
 host.dataset.newGenRenderedId=String(entry.id);
 host.classList.add("new-gen-avatar-art");host.replaceChildren();
 const canvas=document.createElement("canvas");
 canvas.setAttribute("role","img");canvas.className="new-gen-avatar-canvas";
 host.appendChild(canvas);
 const source=document.createElement("img");
 source.className="new-gen-avatar-source";source.alt="";source.decoding="async";source.loading="eager";host.appendChild(source);
 state={entry,host,canvas,source,token:0,expression:"neutral"};
 states.set(host,state);
 const beginLoad=()=>renderExpression(state,options.expression||"neutral");
 if(options.eager===false&&"IntersectionObserver" in window){
  const observer=new IntersectionObserver(records=>{if(records.some(record=>record.isIntersecting)){observer.disconnect();beginLoad();}},{rootMargin:"180px"});
  observer.observe(host);
 }else beginLoad();
 return true;
}
function setExpression(host,expressionId){
 const state=host&&states.get(host);
 if(!state)return false;
 return renderExpression(state,expressionId);
}
function hydrate(root=document){
 if(!manifest||!root)return;
 const nodes=[];
 if(root.matches?.("[data-new-gen-avatar-id]"))nodes.push(root);
 root.querySelectorAll?.("[data-new-gen-avatar-id]").forEach(node=>nodes.push(node));
 nodes.forEach(node=>renderInto(node,node.dataset.newGenAvatarId,{eager:!node.closest("#avatar-catalog")}));
}
window.NewGenAvatarRuntime={load,getEntry,getEntries,getVersion,renderInto,setExpression,hydrate};
load().catch(error=>{window.dispatchEvent(new CustomEvent("new-gen-avatar-catalog-error",{detail:{message:error.message}}));});
})();