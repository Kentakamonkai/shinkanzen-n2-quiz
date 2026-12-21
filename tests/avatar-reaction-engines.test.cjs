"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const read=name=>fs.readFileSync(path.join(__dirname,"..",name),"utf8");
const reactions=read("avatar-reactions.js");
const engines=["app.js","n3.js","theme-betsu.js","kanji-study.js"].map(read);

test("all four study engines emit the approved avatar answer and completion events",()=>{
 const [n2,n3,theme,kanji]=engines;
 assert.ok(n2.includes("kimatsu:avatar-reaction"));
 assert.ok(n2.includes("kimatsu:avatar-session-completed"));
 assert.ok(n2.includes("subject:state.subjectId||\"\""));
 assert.ok(n3.includes('createTracker?.({subject:"文法N3"})'));
 assert.ok(theme.includes('setContext?.({subject:"テーマ別"})'));
 assert.ok(kanji.includes('createTracker?.({subject:"漢字"})'));
 for(const source of [n3,theme,kanji]){
  assert.ok(source.includes("KIMATSUAvatarReactions?.createTracker"));
  assert.ok(source.includes("avatarTracker?.answer"));
  assert.ok(source.includes("avatarTracker?.complete"));
  assert.ok(source.includes("avatarTracker?.reset"));
 }
});

test("the shared tracker maps consecutive answers and completion to approved reactions",()=>{
 const events=[];
 const window={addEventListener(){},dispatchEvent(event){events.push(event);}};
 const document={getElementById(){return null;},querySelector(){return null;}};
 const localStorage={getItem(key){return key==="n2-player-profile-v1"?JSON.stringify({avatarId:123}):null;}};
 class CustomEvent{constructor(type,options){this.type=type;this.detail=options?.detail||{};}}
 vm.runInNewContext(reactions,{window,document,localStorage,CustomEvent,console,Math});
 const tracker=window.KIMATSUAvatarReactions.createTracker({subject:"文法N3"});
 assert.equal(tracker.answer(false).expression,"sad");
 assert.equal(tracker.answer(false).expression,"sad");
 const third=tracker.answer(false);
 assert.equal(third.expression,"angry");
 assert.equal(third.wrongStreak,3);
 assert.equal(third.avatarId,123);
 assert.equal(third.context,"anger");
 assert.equal(third.subject,"文法N3");
 const comeback=tracker.answer(true);
 assert.equal(comeback.expression,"happy");
 assert.equal(comeback.context,"comeback");
 assert.equal(comeback.correctStreak,1);
 assert.equal(tracker.getWrongStreak(),0);
 assert.equal(tracker.getProgress().answerCount,4);
 tracker.reset();
 assert.equal(tracker.getWrongStreak(),0);
 tracker.reset(2);
 assert.equal(tracker.answer(false).expression,"angry");
 assert.equal(tracker.getWrongStreak(),3);
 tracker.reset();
 const completed=tracker.complete();
 assert.equal(completed.expression,"cheering");
 assert.equal(completed.message,"頑張って");
 assert.deepEqual(events.map(event=>event.type),[
  "kimatsu:avatar-reaction","kimatsu:avatar-reaction","kimatsu:avatar-reaction","kimatsu:avatar-reaction",
  "kimatsu:avatar-session-started","kimatsu:avatar-session-started","kimatsu:avatar-reaction",
  "kimatsu:avatar-session-started","kimatsu:avatar-session-completed"
 ]);
 assert.deepEqual(events.filter(event=>event.type==="kimatsu:avatar-session-started").map(event=>event.detail.wrongStreak),[0,2,0]);
});

test("Kanji writing-mode self-ratings emit exactly one avatar reaction",()=>{
 const kanji=engines[3];
 assert.match(kanji,/if\(writingMode\)\{const wasCorrect=v!=="again";recordSessionAnswer\(current,wasCorrect,v==="again"\?tr\(\)\.again:""\);\}/);
 assert.match(kanji,/avatarWrongStreak:avatarTracker\?\.getWrongStreak\?\.\(\)\|\|0/);
 assert.match(kanji,/avatarTracker\?\.reset\(Number\(record\.avatarWrongStreak\)\|\|0\)/);
});

test("N3 resume reconstructs the trailing incorrect-answer streak",()=>{
 const n3=engines[1];
 assert.match(n3,/let resumedWrongStreak=0;/);
 assert.match(n3,/avatarTracker\?\.reset\(resumedWrongStreak\)/);
});
