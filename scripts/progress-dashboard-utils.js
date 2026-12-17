"use strict";
(function(root){
  const SUBJECTS=[
    {id:"grammar-n2",label:"文法N2",color:"#438CFF"},
    {id:"n3-grammar",label:"文法N3",color:"#A98BFF"},
    {id:"theme-betsu",label:"テーマ別",color:"#FF8B72"},
    {id:"vocabulary",label:"語彙",color:"#B9F36A"},
    {id:"kanji",label:"漢字",color:"#35D6C5"}
  ];
  function subjectId(session){
    const id=String(session&&session.subjectId||"");
    if(id==="grammar-n2"||id==="n2-grammar")return "grammar-n2";
    if(id==="n3-grammar")return "n3-grammar";
    if(id==="vocabulary")return "vocabulary";
    if(id==="kanji")return "kanji";
    if(id.startsWith("theme-betsu"))return "theme-betsu";
    return null;
  }
  function summarize(rows){
    const result={answered:0,correct:0,sessions:0,bySubject:{},byDay:{}};
    SUBJECTS.forEach(s=>result.bySubject[s.id]={...s,answered:0,correct:0,sessions:0,accuracy:null});
    rows.forEach(row=>{
      const answered=Math.max(0,Number(row.result&&row.result.answered)||0);
      const correct=Math.min(answered,Math.max(0,Number(row.result&&row.result.score)||0));
      if(!answered)return;
      result.answered+=answered;result.correct+=correct;result.sessions++;
      const id=subjectId(row.session),group=id&&result.bySubject[id];
      if(group){group.answered+=answered;group.correct+=correct;group.sessions++;}
      const date=new Date(row.session&&row.session.createdAt||0);
      if(!Number.isNaN(date.getTime())){
        const key=[date.getFullYear(),String(date.getMonth()+1).padStart(2,"0"),String(date.getDate()).padStart(2,"0")].join("-");
        if(!result.byDay[key])result.byDay[key]={answered:0,correct:0,sessions:0};
        result.byDay[key].answered+=answered;result.byDay[key].correct+=correct;result.byDay[key].sessions++;
      }
    });
    Object.values(result.bySubject).forEach(s=>s.accuracy=s.answered?Math.round(s.correct/s.answered*100):null);
    result.accuracy=result.answered?Math.round(result.correct/result.answered*100):null;
    result.wrong=result.answered-result.correct;
    return result;
  }
  function filterByPeriod(rows,period,now){
    if(period==="all")return rows.slice();
    const reference=new Date(now||Date.now());
    if(period==="24h"){const cutoff=new Date(reference.getTime()-24*60*60*1000);return rows.filter(row=>{const d=new Date(row.session&&row.session.createdAt||0);return !Number.isNaN(d.getTime())&&d>=cutoff&&d<=reference;});}
    const days=Number(period)||7,cutoff=new Date(reference);
    cutoff.setHours(0,0,0,0);cutoff.setDate(cutoff.getDate()-(days-1));
    return rows.filter(row=>{const d=new Date(row.session&&row.session.createdAt||0);return !Number.isNaN(d.getTime())&&d>=cutoff;});
  }
  function radarValues(summary){
    return SUBJECTS.map(subject=>{
      const accuracy=summary&&summary.bySubject&&summary.bySubject[subject.id]&&summary.bySubject[subject.id].accuracy;
      return accuracy===null||accuracy===undefined?0:Math.max(0,Math.min(100,Number(accuracy)||0))/100;
    });
  }
  function calculateStreaks(events){
    const ordered=(Array.isArray(events)?events:[]).slice().sort((a,b)=>Number(a.timestamp||0)-Number(b.timestamp||0));
    let current=0,best=0;
    ordered.forEach(event=>{
      if(event&&event.correct===true){current++;best=Math.max(best,current);}
      else current=0;
    });
    return {current,best};
  }
  const api={SUBJECTS,subjectId,summarize,filterByPeriod,radarValues,calculateStreaks};
  if(typeof module==="object"&&module.exports)module.exports=api;
  if(root)root.ProgressDashboardUtils=api;
})(typeof window!=="undefined"?window:globalThis);
