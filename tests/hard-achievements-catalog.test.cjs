const fs=require("node:fs");
const source=fs.readFileSync(require.resolve("../onboarding.js"),"utf8");
const start=source.indexOf("function achievementList(){");
const end=source.indexOf("window.getAchievementListV2=achievementList;",start);
if(start<0||end<0)throw new Error("Achievement catalog is missing");
const catalog=source.slice(start,end);
const hardIds=[...catalog.matchAll(/\["(hard-[^"]+)"/g)].map(x=>x[1]);
if(hardIds.length!==30)throw new Error(`Expected 30 new hard achievements, found ${hardIds.length}`);
if(new Set(hardIds).size!==30)throw new Error("Duplicate hard achievement IDs");
for(const id of ["first","three","five","ten","twenty","hundred","accuracy100","level2","level3","streak3","xp500","xp1500"]) {
 if(catalog.includes('"'+id+'"'))throw new Error("Easy achievement should have been retired: "+id);
}
for(const token of ["bestStreak","total>=5000","perfect>=50","done.length>=500",'countMode("boss")>=50']) {
 if(!catalog.includes(token))throw new Error("Missing long-term difficulty rule: "+token);
}
console.log("Hard achievement catalog: 30 new challenges, retired easy rewards, unique IDs.");
