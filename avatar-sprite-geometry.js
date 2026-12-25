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
function applyBoundaryOffsets(boundaries,offsets){
 if(!Array.isArray(boundaries))return [];
 const adjusted=boundaries.slice();
 if(!offsets||typeof offsets!=="object")return adjusted;
 for(const [key,value] of Object.entries(offsets)){
  const index=Number(key),offset=Number(value);
  if(!Number.isInteger(index)||index<=0||index>=adjusted.length-1||!Number.isInteger(offset))continue;
  const candidate=adjusted[index]+offset;
  if(candidate>adjusted[index-1]&&candidate<adjusted[index+1])adjusted[index]=candidate;
 }
 return adjusted;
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
  // A gutter is useful only when it is genuinely sparse; opaque or overlapping sheets keep their nominal grid.
  if(bestScore>height*.03){boundaries.push(nominal);continue;}
  // Center the crop boundary inside the whole low-alpha gutter. Picking its first pixel
  // shifts every following frame into the previous pose and clips the next pose.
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
return Object.freeze({findFrameBoundaries,nominalBoundaries,applyBoundaryOffsets});
});
