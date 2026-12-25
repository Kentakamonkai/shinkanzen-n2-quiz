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
  if(!Array.isArray(data.entries)||data.entries.length!==58)throw new Error("Avatar New Gen catalog must contain 58 entries");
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
 const x0=Math.max(0,Math.floor(left)),x1=Math.min(source.naturalWidth,Math.ceil(right));
 const width=x1-x0,height=source.naturalHeight;
 if(width<1||height<1)return null;
 const scratch=document.createElement("canvas");scratch.width=width;scratch.height=height;
 const context=scratch.getContext("2d",{willReadFrequently:true});if(!context)return null;
 context.drawImage(source,x0,0,width,height,0,0,width,height);
 let pixels;try{pixels=context.getImageData(0,0,width,height).data;}catch(error){return null;}
 let minX=width,minY=height,maxX=-1,maxY=-1,visible=0,transparentPixels=0,perimeterTransparent=0,perimeterSamples=0;
 const edgeSamples={left:new Uint8Array(height),right:new Uint8Array(height),top:new Uint8Array(width),bottom:new Uint8Array(width)};
 for(let y=0;y<height;y++){
  for(let x=0;x<width;x++){
   const alpha=pixels[(y*width+x)*4+3];
   if(alpha<250){transparentPixels++;if(x===0||x===width-1||y===0||y===height-1)perimeterTransparent++;}
   if(x===0||x===width-1||y===0||y===height-1)perimeterSamples++;
   if(alpha<=32)continue;
   if(x===0)edgeSamples.left[y]=1;
   if(x===width-1)edgeSamples.right[y]=1;
   if(y===0)edgeSamples.top[x]=1;
   if(y===height-1)edgeSamples.bottom[x]=1;
   visible++;
   if(x<minX)minX=x;if(x>maxX)maxX=x;
   if(y<minY)minY=y;if(y>maxY)maxY=y;
  }
 }
 if(visible<500||maxX<minX||maxY<minY)return null;
 const transparencyRatio=transparentPixels/(width*height);
 const perimeterTransparencyRatio=perimeterSamples?perimeterTransparent/perimeterSamples:0;
 const hasTransparentCanvas=transparencyRatio>0.01&&perimeterTransparencyRatio>0.08;
 // A single edge pixel can be a sparkle or antialiasing. Treat only a substantial
 // contiguous run of visible artwork on an edge as evidence of a cut silhouette.
 const geometry=window.NewGenAvatarSpriteGeometry;
 const edgeRuns=geometry?.edgeContactRuns?geometry.edgeContactRuns(edgeSamples):{
  left:0,right:0,top:0,bottom:0
 };
 const edgeThreshold=Math.max(12,Math.ceil(Math.min(width,height)*0.04));
 const edgeClipped=hasTransparentCanvas&&(geometry?.hasSignificantEdgeContact
  ?geometry.hasSignificantEdgeContact(edgeRuns,edgeThreshold)
  :Object.values(edgeRuns).some(length=>length>=edgeThreshold));
 const pad=10;
 const bounds={x:x0+minX,y:minY,width:maxX-minX+1,height:maxY-minY+1,edgeClipped,diagnostic:{transparencyRatio,perimeterTransparencyRatio,minX,minY,maxX,maxY,width,height,edgeRuns,edgeThreshold}};
 bounds.x=Math.max(x0,bounds.x-pad);bounds.y=Math.max(0,bounds.y-pad);
 bounds.width=Math.min(x1-bounds.x,bounds.width+pad*2);
 bounds.height=Math.min(source.naturalHeight-bounds.y,bounds.height+pad*2);
 return bounds;
}
const spriteBoundsCache=new WeakMap();
function spriteFrameBounds(source,count){
 let cached=spriteBoundsCache.get(source);
 if(cached?.has(count))return cached.get(count);
 const width=source.naturalWidth,height=source.naturalHeight;
 const scratch=document.createElement("canvas");scratch.width=width;scratch.height=height;
 const context=scratch.getContext("2d",{willReadFrequently:true});
 if(!context)return Array.from({length:count+1},(_,i)=>Math.round(i*width/count));
 context.drawImage(source,0,0,width,height);
 let pixels;try{pixels=context.getImageData(0,0,width,height).data;}catch(error){return Array.from({length:count+1},(_,i)=>Math.round(i*width/count));}
 const occupancy=new Uint32Array(width);
 for(let y=0;y<height;y++){
  const row=y*width*4;
  for(let x=0;x<width;x++)if(pixels[row+x*4+3]>32)occupancy[x]++;
 }
 const geometry=window.NewGenAvatarSpriteGeometry;
 const boundaries=geometry?geometry.findFrameBoundaries(occupancy,height,count):Array.from({length:count+1},(_,i)=>Math.round(i*width/count));
 if(!cached){cached=new Map();spriteBoundsCache.set(source,cached);}
 cached.set(count,boundaries);
 return boundaries;
}
function expressionSource(entry,expression){
 return expression.source==="standalone-pose"?expression.asset:entry.asset;
}
function expressionBounds(entry,expression,source){
 if(expression.id==="neutral"&&entry.portraitCrop)return {...entry.portraitCrop,edgeClipped:false};
 if(expression.source==="standalone-pose")return largestAlphaBounds(source,0,source.naturalWidth);
 const spriteExpressions=(entry.expressions||[]).filter(item=>item.source==="sprite-sheet");
 const columns=spriteExpressions.length,index=Number(expression.visualOrder);
 if(!columns||!Number.isInteger(index)||index<0||index>=columns)return null;
 const boundaries=spriteFrameBounds(source,columns);
 const left=boundaries[index],right=boundaries[index+1];
 const crop=largestAlphaBounds(source,left,right);
 if(crop)crop.frameBounds=[left,right];
 return crop;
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
  state.canvas.dataset.newGenAvatarSourceCrop=[crop.x,crop.y,crop.width,crop.height].join(",");
  state.canvas.dataset.newGenAvatarCropEdgeClipped=String(Boolean(crop.edgeClipped));
  if(crop.diagnostic)state.canvas.dataset.newGenAvatarCropDiagnostic=JSON.stringify(crop.diagnostic);
  if(crop.frameBounds)state.canvas.dataset.newGenAvatarFrameBounds=crop.frameBounds.join(",");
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