(function(root,factory){
"use strict";
const api=factory();
if(typeof module!=="undefined"&&module.exports)module.exports=api;
if(root)root.NewGenAvatarSpriteGeometry=api;
})(typeof window!=="undefined"?window:null,function(){
"use strict";
function nominalBoundaries(width,count){
 return Array.from({length:count+1},(_,index)=>Math.round(index*width/count));
}
function smoothedAt(occupancy,x){
 let total=0,samples=0;
 for(let offset=-2;offset<=2;offset++){
  const at=x+offset;
  if(at<0||at>=occupancy.length)continue;
  total+=occupancy[at];samples++;
 }
 return samples?total/samples:0;
}
function findFrameBoundaries(occupancy,height,count){
 const width=occupancy&&occupancy.length;
 if(!width||!Number.isInteger(count)||count<1||!Number.isFinite(height)||height<1)return [];
 if(count===1)return [0,width];
 const fallback=nominalBoundaries(width,count);
 if(width<count*2)return fallback;
 const boundaries=[0],cellWidth=width/count;
 for(let frame=1;frame<count;frame++){
  const nominal=fallback[frame];
  const radius=Math.max(8,Math.floor(cellWidth*.22));
  const low=Math.max(boundaries[boundaries.length-1]+Math.floor(cellWidth*.55),nominal-radius);
  const high=Math.min(width-Math.floor((count-frame)*cellWidth*.55),nominal+radius);
  if(high<low){boundaries.push(nominal);continue;}
  let best=nominal,bestScore=Infinity,bestDistance=Infinity;
  for(let x=low;x<=high;x++){
   const score=smoothedAt(occupancy,x),distance=Math.abs(x-nominal);
   if(score<bestScore||(score===bestScore&&distance<bestDistance)){
    best=x;bestScore=score;bestDistance=distance;
   }
  }
  if(bestScore>height*.03){boundaries.push(nominal);continue;}
  const valleyLimit=bestScore+Math.max(1,height*.008);
  let valleyLeft=best,valleyRight=best;
  while(valleyLeft>low&&smoothedAt(occupancy,valleyLeft-1)<=valleyLimit)valleyLeft--;
  while(valleyRight<high&&smoothedAt(occupancy,valleyRight+1)<=valleyLimit)valleyRight++;
  const centered=Math.round((valleyLeft+valleyRight)/2);
  const minAllowed=boundaries[boundaries.length-1]+Math.floor(cellWidth*.55);
  const maxAllowed=width-Math.floor((count-frame)*cellWidth*.55);
  boundaries.push(Math.max(minAllowed,Math.min(maxAllowed,centered)));
 }
 boundaries.push(width);
 return boundaries;
}

/*
 * Extract 4-connected alpha components from a single frame region. Isolated
 * pixels and neighboring-frame remnants remain separate instead of expanding
 * the character's bounding box to the edge of the cell.
 */
function findAlphaComponents(alpha,width,height,threshold=32){
 if(!alpha||!Number.isInteger(width)||!Number.isInteger(height)||width<1||height<1||alpha.length!==width*height)return [];
 const visited=new Uint8Array(alpha.length),stack=new Int32Array(alpha.length),components=[];
 for(let start=0;start<alpha.length;start++){
  if(visited[start])continue;
  visited[start]=1;
  if(alpha[start]<=threshold)continue;
  let top=0;stack[top++]=start;
  let minX=width,minY=height,maxX=-1,maxY=-1,area=0,sumX=0,sumY=0;
  while(top){
   const index=stack[--top],x=index%width,y=(index/width)|0;
   area++;sumX+=x;sumY+=y;
   if(x<minX)minX=x;if(x>maxX)maxX=x;
   if(y<minY)minY=y;if(y>maxY)maxY=y;
   if(x>0&&!visited[index-1]){visited[index-1]=1;if(alpha[index-1]>threshold)stack[top++]=index-1;}
   if(x+1<width&&!visited[index+1]){visited[index+1]=1;if(alpha[index+1]>threshold)stack[top++]=index+1;}
   if(y>0&&!visited[index-width]){visited[index-width]=1;if(alpha[index-width]>threshold)stack[top++]=index-width;}
   if(y+1<height&&!visited[index+width]){visited[index+width]=1;if(alpha[index+width]>threshold)stack[top++]=index+width;}
  }
  components.push({x:minX,y:minY,width:maxX-minX+1,height:maxY-minY+1,area,centerX:sumX/area,centerY:sumY/area});
 }
 return components.sort((a,b)=>b.area-a.area);
}
function gapBetween(a,b){
 // Bounds accumulated during segmentation store right/bottom, while raw
 // components store width/height. Normalize both shapes before measuring.
 const aRight=Number.isFinite(a.right)?a.right:a.x+a.width-1;
 const bRight=Number.isFinite(b.right)?b.right:b.x+b.width-1;
 const aBottom=Number.isFinite(a.bottom)?a.bottom:a.y+a.height-1;
 const bBottom=Number.isFinite(b.bottom)?b.bottom:b.y+b.height-1;
 const dx=Math.max(0,a.x-bRight-1,b.x-aRight-1);
 const dy=Math.max(0,a.y-bBottom-1,b.y-aBottom-1);
 return Math.hypot(dx,dy);
}
/*
 * Keep the dominant character component plus substantial nearby components
 * (hands, ears, tails, accessories). Distant sparkles and tiny edge noise are
 * excluded. The thresholds are relative to the measured subject, not the
 * image dimensions alone.
 */
function findCharacterBounds(alpha,width,height,threshold=32){
 const components=findAlphaComponents(alpha,width,height,threshold).filter(item=>item.area>=12);
 if(!components.length)return null;
 const primary=components[0];
 let bounds={x:primary.x,y:primary.y,right:primary.x+primary.width-1,bottom:primary.y+primary.height-1,area:primary.area};
 const included=new Set([primary]);
 const minArea=Math.max(12,Math.ceil(primary.area*.0025));
 const maxGap=Math.max(18,Math.min(width,height)*.045);
 let changed=true;
 while(changed){
  changed=false;
  for(const component of components){
   if(included.has(component)||component.area<minArea)continue;
   const candidate={x:component.x,y:component.y,right:component.x+component.width-1,bottom:component.y+component.height-1};
   if(gapBetween(bounds,candidate)>maxGap)continue;
   included.add(component);bounds.x=Math.min(bounds.x,candidate.x);bounds.y=Math.min(bounds.y,candidate.y);
   bounds.right=Math.max(bounds.right,candidate.right);bounds.bottom=Math.max(bounds.bottom,candidate.bottom);
   bounds.area+=component.area;changed=true;
  }
 }
 return {x:bounds.x,y:bounds.y,width:bounds.right-bounds.x+1,height:bounds.bottom-bounds.y+1,area:bounds.area,componentCount:included.size,primaryArea:primary.area};
}
return Object.freeze({findFrameBoundaries,nominalBoundaries,findAlphaComponents,findCharacterBounds});
});
