const { test, expect } = require("@playwright/test");
const locales = ["fr","en","vi","zh-CN","zh-TW","ko","es","it","ne","my","be"];
async function prepare(page) {
  await page.addInitScript(() => {
    localStorage.setItem("shinkanzenN2Language","fr");
    localStorage.setItem("n2-experience-mode-v1","personalized");
    if (!localStorage.getItem("n2-player-profile-v1")) localStorage.setItem("n2-player-profile-v1",JSON.stringify({
      name:"KOToba Phase 6 QA",avatarId:4,xp:0,xpByDay:{},completed:[],earned:[],title:"Débutant",setupComplete:true
    }));
  });
  await page.goto("/",{waitUntil:"domcontentloaded"});
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/,{timeout:20000});
}
test("N2 extra feedback keeps its locale-specific translation after a saved session is resumed",async({page})=>{
  await prepare(page);
  const fixtures=await page.evaluate(locales=>{
    const bank=window.GRAMMAR_QUIZ_DATA?.questions||[];
    const usable=bank.map((question,index)=>({question,index})).filter(({question})=>
      String(question.id||"").startsWith("n2-extra-")&&Array.isArray(question.choices)&&question.choices.length>1&&Number.isInteger(question.answer)&&
      locales.every(locale=>typeof question.translations?.[locale]==="string"&&question.translations[locale].trim())
    );
    if(usable.length<2)throw new Error("Two N2 extra questions with all 11 translations are required");
    return usable.slice(0,2).map(({question,index})=>({
      index,id:question.id,prompt:question.prompt,translations:question.translations,
      wrong:(question.answer+1)%question.choices.length
    }));
  },locales);
  for(const locale of locales){
    await page.evaluate(({locale})=>{
      if(!window.setAppLanguage?.(locale)||window.getAppLanguage()!==locale)throw new Error("Locale switch failed: "+locale);
      localStorage.setItem("shinkanzen-n2-quiz-sessions-v2","[]");
      window.ACTIVE_QUIZ_DATA=window.GRAMMAR_QUIZ_DATA;
    },{locale});
    // Start with the exact two real bank indexes for this test iteration.
    await page.evaluate(({locale,order})=>{
      if(!window.setAppLanguage?.(locale)||window.getAppLanguage()!==locale)throw new Error("Locale switch failed: "+locale);
      window.ACTIVE_QUIZ_DATA=window.GRAMMAR_QUIZ_DATA;
      window.startSession("classic",order,2);
    },{locale,order:fixtures.map(item=>item.index)});
    await expect(page.locator("#screen-quiz")).toHaveClass(/active/);
    await page.locator("#options button").nth(fixtures[0].wrong).click();
    await expect(page.locator("#feedback .feedback-translation")).toHaveText(fixtures[0].translations[locale]);
    await page.locator("#next-btn").click();
    const saved=await page.evaluate(()=>{
      const rows=JSON.parse(localStorage.getItem("shinkanzen-n2-quiz-sessions-v2")||"[]");
      const session=rows.find(item=>item.subjectId==="grammar-n2");
      if(!session)throw new Error("N2 extra session was not persisted");
      return {sessionId:session.sessionId,index:session.index,order:session.order,answers:session.answers};
    });
    expect(saved.index).toBe(1);
    await page.reload({waitUntil:"domcontentloaded"});
    await expect(page.locator("#screen-dashboard")).toHaveClass(/active/,{timeout:20000});
    await page.locator("#dashboard-sessions-btn").click();
    const card=page.locator('.saved-session:has([data-id="'+saved.sessionId+'"])');
    await expect(card).toBeVisible();
    await card.locator("summary").click();
    await card.locator('[data-action="resume"]').click();
    await expect(page.locator("#screen-quiz")).toHaveClass(/active/);
    await expect(page.locator("#question-prompt")).toHaveAttribute("data-question-id",String(fixtures[1].id));
    await page.locator("#options button").nth(fixtures[1].wrong).click();
    await expect(page.locator("#feedback")).toBeVisible();
    await expect(page.locator("#feedback .feedback-translation")).toHaveText(fixtures[1].translations[locale]);
    if(locale!==locales[locales.length-1]){
      await page.reload({waitUntil:"domcontentloaded"});
      await expect(page.locator("#screen-dashboard")).toHaveClass(/active/,{timeout:20000});
    }
  }
});
