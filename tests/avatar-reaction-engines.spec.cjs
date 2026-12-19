const {test,expect}=require("@playwright/test");

test("shared avatar tracker drives the real New Gen dashboard through answer and session reactions",async({page})=>{
 await page.addInitScript(()=>{
  localStorage.setItem("shinkanzenN2Language","fr");
  localStorage.setItem("n2-experience-mode-v1","personalized");
  localStorage.setItem("n2-player-profile-v1",JSON.stringify({name:"Avatar Reaction QA",avatarId:100,xp:0,xpByDay:{},completed:[],earned:[],title:"Débutant",setupComplete:true}));
 });
 await page.goto("/",{waitUntil:"domcontentloaded"});
 const companion=page.locator("#kimatsu-avatar-companion");
 await expect(page.locator("#screen-dashboard")).toHaveClass(/active/);
 await expect(companion).toBeVisible({timeout:15000});
 const result=await page.evaluate(()=>{
  const tracker=window.KIMATSUAvatarReactions?.createTracker?.();
  if(!tracker)throw new Error("Shared avatar tracker did not initialize");
  const events=[];
  window.addEventListener("kimatsu:avatar-reaction",event=>events.push({...event.detail}));
  window.addEventListener("kimatsu:avatar-session-completed",event=>events.push({...event.detail}));
  return {tracker,events};
 });
 const expressions=[];
 for(let i=0;i<3;i++){
  expressions.push(await page.evaluate(()=>window.__avatarTracker.answer(false).expression));
 }
 await expect(companion).toHaveAttribute("data-expression","angry");
 await page.evaluate(()=>window.__avatarTracker.answer(true));
 await expect(companion).toHaveAttribute("data-expression","happy");
 await page.evaluate(()=>window.__avatarTracker.complete());
 await expect(companion).toHaveAttribute("data-expression","cheering");
 const message=await page.evaluate(()=>window.__avatarTracker.complete().message);
 expect(expressions).toEqual(["sad","sad","angry"]);
 expect(message).toBe("頑張って");
});
