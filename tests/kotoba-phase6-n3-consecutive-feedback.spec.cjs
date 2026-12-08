const { test, expect } = require("@playwright/test");
const locales=["fr","en","vi","zh-CN","zh-TW","ko","es","it","ne","my","be"];
async function prepare(page){
 await page.addInitScript(()=>{localStorage.setItem("shinkanzenN2Language","fr");localStorage.setItem("n2-experience-mode-v1","personalized");if(!localStorage.getItem("n2-player-profile-v1"))localStorage.setItem("n2-player-profile-v1",JSON.stringify({name:"KOToba Phase 6 QA",avatarId:4,xp:0,xpByDay:{},completed:[],earned:[],title:"Débutant",setupComplete:true}));});
 await page.goto("/",{waitUntil:"domcontentloaded"});
 await expect(page.locator("#screen-dashboard")).toHaveClass(/active/,{timeout:20000});
 await page.locator("#dashboard-n3-open").click();
 await expect(page.locator("#screen-n3-world")).toHaveClass(/active/);
}
test("two consecutive generated N3 questions keep their own sentence and rule translations in all 11 locales",async({page})=>{
 await prepare(page);
 const targets=await page.evaluate(locales=>{
  const bank=window.N3_QUIZ_DATA?.questions||[];
  const usable=bank.filter(q=>q.source==="new"&&q.block==="1"&&Array.isArray(q.choices)&&q.choices.length>1&&Number.isInteger(q.answer)&&locales.every(locale=>typeof q.promptTranslations?.[locale]==="string"&&q.promptTranslations[locale].trim()&&typeof q.ruleTranslations?.[locale]==="string"&&q.ruleTranslations[locale].trim()&&typeof q.contextTranslations?.[locale]==="string"&&q.contextTranslations[locale].trim()));
  if(usable.length<2)throw new Error("Two generated N3 questions with complete sentence, rule and context translations in all 11 locales are required");
  return usable.slice(0,2).map(q=>({id:q.id,block:q.block,prompt:q.prompt,wrong:(q.answer+1)%q.choices.length}));
 },locales);
 for(const locale of locales){
  await page.evaluate(({locale,targets})=>{
   if(!window.setAppLanguage?.(locale)||window.getAppLanguage()!==locale)throw new Error("Could not switch application locale to "+locale);
   window.__kotobaN3ActiveQuestions=[];
   window.studyQuestionSelection={selectQuestions(pool){
    const selected=targets.map(target=>pool.find(q=>q.id===target.id));
    if(selected.some(q=>!q))throw new Error("A deterministic N3 fixture was not selected");
    window.__kotobaN3ActiveQuestions=selected;
    return selected;
   }};
   window.N3Study.toggleBlock("1");
   window.N3Study.translate();
  },{locale,targets});
  const expected=await page.evaluate(locale=>window.__kotobaN3ActiveQuestions.map(q=>({
   prompt:q.promptTranslations[locale],rule:q.ruleTranslations[locale],context:q.contextTranslations[locale]
  })),locale);
  await page.evaluate(()=>window.N3Study.startSession());
  await expect(page.locator("#screen-n3-quiz")).toHaveClass(/active/);
  for(let i=0;i<2;i++){
   await expect(page.locator("#n3-question-prompt")).toContainText(targets[i].prompt);
   await page.locator("#n3-question-choices button").nth(targets[i].wrong).click();
   const feedback=page.locator("#n3-question-feedback");
   await expect(feedback).toBeVisible();
   const sections=feedback.locator(".n3-feedback-section");
   await expect(sections).toHaveCount(3);
   await expect(sections.nth(0).locator("p")).toHaveText(expected[i].prompt);
   await expect(sections.nth(1).locator("p")).toHaveText(expected[i].rule);
   await expect(sections.nth(2).locator("p")).toHaveText(expected[i].context);
   if(i===0)await page.locator("#n3-question-next").click();
  }
  if(locale!==locales[locales.length-1]){
   await page.reload({waitUntil:"domcontentloaded"});
   await expect(page.locator("#screen-dashboard")).toHaveClass(/active/,{timeout:20000});
   await page.locator("#dashboard-n3-open").click();
   await expect(page.locator("#screen-n3-world")).toHaveClass(/active/);
  }
 }
});
