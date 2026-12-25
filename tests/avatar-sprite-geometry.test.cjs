const test = require("node:test");
const assert = require("node:assert/strict");
const geometry = require("../avatar-sprite-geometry.js");
const { findFrameBoundaries } = geometry;

function alphaMask(width,height,rectangles){
 const alpha=new Uint8Array(width*height);
 for(const rect of rectangles){
  for(let y=rect.y;y<rect.y+rect.height;y++){
   for(let x=rect.x;x<rect.x+rect.width;x++)alpha[y*width+x]=rect.alpha??255;
  }
 }
 return alpha;
}

test("sprite boundaries are centered in transparent gutters instead of using the gutter's first edge", () => {
 const width=600,height=100,occupancy=new Uint32Array(width);occupancy.fill(height);
 for(let x=180;x<220;x++)occupancy[x]=0;
 for(let x=380;x<420;x++)occupancy[x]=0;
 assert.deepEqual(findFrameBoundaries(occupancy,height,3),[0,200,400,600]);
});

test("asymmetric gutters use their midpoint so neither neighboring pose is favored", () => {
 const width=600,height=100,occupancy=new Uint32Array(width);occupancy.fill(height);
 for(let x=185;x<216;x++)occupancy[x]=0;
 for(let x=389;x<414;x++)occupancy[x]=0;
 assert.deepEqual(findFrameBoundaries(occupancy,height,3),[0,200,401,600]);
});

test("opaque or overlapping sheets fall back to stable nominal boundaries", () => {
 const occupancy=new Uint32Array(600);occupancy.fill(100);
 assert.deepEqual(findFrameBoundaries(occupancy,100,3),[0,200,400,600]);
});

test("invalid geometry returns no guessed frame boundaries", () => {
 assert.deepEqual(findFrameBoundaries(new Uint32Array(0),100,3),[]);
 assert.deepEqual(findFrameBoundaries(new Uint32Array(20),100,0),[]);
});

test("alpha segmentation ignores isolated edge pixels outside the character",()=>{
 const alpha=alphaMask(80,60,[{x:20,y:10,width:30,height:42},{x:0,y:0,width:1,height:1},{x:79,y:59,width:1,height:1}]);
 const bounds=geometry.findCharacterBounds(alpha,80,60);
 assert.ok(bounds);
 assert.deepEqual({x:bounds.x,y:bounds.y,width:bounds.width,height:bounds.height},{x:20,y:10,width:30,height:42});
});

test("alpha segmentation keeps nearby detached character parts",()=>{
 const alpha=alphaMask(100,80,[{x:30,y:12,width:30,height:50},{x:18,y:35,width:10,height:12},{x:64,y:32,width:9,height:13}]);
 const bounds=geometry.findCharacterBounds(alpha,100,80);
 assert.ok(bounds);
 assert.deepEqual({x:bounds.x,y:bounds.y,width:bounds.width,height:bounds.height},{x:18,y:12,width:55,height:50});
 assert.equal(bounds.componentCount,3);
});

test("alpha segmentation excludes a distant decorative sparkle",()=>{
 const alpha=alphaMask(120,90,[{x:35,y:15,width:32,height:55},{x:5,y:4,width:3,height:3}]);
 const bounds=geometry.findCharacterBounds(alpha,120,90);
 assert.ok(bounds);
 assert.deepEqual({x:bounds.x,y:bounds.y,width:bounds.width,height:bounds.height},{x:35,y:15,width:32,height:55});
});

test("alpha segmentation does not absorb a neighboring sprite across a wide gutter",()=>{
 const alpha=alphaMask(180,80,[{x:20,y:12,width:42,height:58},{x:116,y:10,width:45,height:60}]);
 const bounds=geometry.findCharacterBounds(alpha,180,80);
 assert.ok(bounds);
 assert.deepEqual({x:bounds.x,y:bounds.y,width:bounds.width,height:bounds.height},{x:20,y:12,width:42,height:58});
});

test("five- and six-frame sheets expose monotonic frame boundaries",()=>{
 for(const count of [5,6]){
  const width=1200,occupancy=new Uint32Array(width);
  for(let x=0;x<width;x++)occupancy[x]=(x%200<4||x%200>196)?0:30;
  const boundaries=geometry.findFrameBoundaries(occupancy,756,count);
  assert.equal(boundaries.length,count+1);
  assert.equal(boundaries[0],0);
  assert.equal(boundaries.at(-1),width);
  for(let i=1;i<boundaries.length;i++)assert.ok(boundaries[i]>boundaries[i-1]);
 }
});

test("nominal single-frame geometry covers a standalone pose",()=>{
 assert.deepEqual(geometry.findFrameBoundaries(new Uint32Array(247),340,1),[0,247]);
});

test("empty alpha masks do not produce a crop",()=>{
 assert.equal(geometry.findCharacterBounds(new Uint8Array(40*40),40,40),null);
});

test("source-edge contact remains measurable as a real boundary",()=>{
 const alpha=alphaMask(50,50,[{x:0,y:5,width:20,height:40}]);
 const bounds=geometry.findCharacterBounds(alpha,50,50);
 assert.ok(bounds);
 assert.equal(bounds.x,0);
 assert.equal(bounds.width,20);
});

test("alpha threshold excludes low-opacity anti-alias noise",()=>{
 const alpha=alphaMask(60,60,[{x:15,y:12,width:30,height:40},{x:0,y:0,width:1,height:1,alpha:16}]);
 const components=geometry.findAlphaComponents(alpha,60,60,32);
 assert.equal(components.length,1);
 assert.equal(components[0].area,1200);
});
