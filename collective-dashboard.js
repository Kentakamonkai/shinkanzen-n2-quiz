"use strict";
(function(){
 const $=id=>document.getElementById(id);
 const T={
 fr:{launchTitle:"Progression de la classe",launchLead:"Fais avancer toute la classe grâce à tes réponses.",open:"Voir les statistiques",title:"Progression collective",intro:"Les statistiques sont partagées avec la classe et ne révèlent pas les résultats individuels.",loading:"Connexion aux statistiques…",participants:"Participants",answers:"Réponses données",accuracy:"Réussite collective",sessions:"Sessions terminées",milestones:"Objectifs de la classe",weakTitle:"Points à retravailler",weakLead:"Les questions qui ont posé le plus de difficultés à la classe.",refresh:"Actualiser",back:"Retour au tableau de bord",empty:"Pas encore assez de réponses pour faire ressortir des points faibles.",failed:"Impossible de charger les statistiques. Les réponses restent enregistrées sur cet appareil.",attempts:"tentatives",errors:"erreurs",m0:"100 bonnes réponses pour débloquer le premier objectif.",m1:"Premier objectif atteint : 100 bonnes réponses !",m2:"Objectif atteint : 500 bonnes réponses !",m3:"Objectif atteint : 1 000 bonnes réponses !"},
 en:{launchTitle:"Class progress",launchLead:"Move the whole class forward with every answer.",open:"View statistics",title:"Collective progress",intro:"These statistics are shared with the class and do not reveal individual results.",loading:"Connecting to class statistics…",participants:"Participants",answers:"Answers submitted",accuracy:"Collective accuracy",sessions:"Completed sessions",milestones:"Class milestones",weakTitle:"Topics to revisit",weakLead:"Questions that have been difficult for the class.",refresh:"Refresh",back:"Back to dashboard",empty:"Not enough answers yet to identify weak points.",failed:"Could not load statistics. Your answers remain saved on this device.",attempts:"attempts",errors:"errors",m0:"100 correct answers to unlock the first milestone.",m1:"First milestone reached: 100 correct answers!",m2:"Milestone reached: 500 correct answers!",m3:"Milestone reached: 1,000 correct answers!"},
 ja:{launchTitle:"クラス全体の進捗",launchLead:"一つ一つの回答でクラス全体の学習を進めよう。",open:"統計を見る",title:"クラス全体の進捗",intro:"統計はクラスで共有されます。個人の成績は公開されません。",loading:"統計に接続しています…",participants:"参加者",answers:"回答数",accuracy:"クラス全体の正答率",sessions:"完了したセッション",milestones:"クラスの目標",weakTitle:"復習が必要な項目",weakLead:"クラスで間違いが多かった問題です。",refresh:"更新",back:"ダッシュボードに戻る",empty:"弱点を表示するには、まだ回答数が足りません。",failed:"統計を読み込めません。回答はこの端末に保存されています。",attempts:"回",errors:"回の誤答",m0:"最初の目標まで正解100回。",m1:"最初の目標達成！正解100回！",m2:"目標達成！正解500回！",m3:"目標達成！正解1,000回！"}
 };
 function language(){return ($("language-select")&&$("language-select").value)||"fr"}
 function tr(k){return (T[language()]||T.fr)[k]||T.fr[k]||k}
 function labels(){document.querySelectorAll("[data-collective]").forEach(el=>el.textContent=tr(el.dataset.collective))}
 function number(n){return (Number(n)||0).toLocaleString(language()==="ja"?"ja-JP":language()==="en"?"en-US":"fr-FR")}
 function escapeHtml(v){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
 function questionName(key){
  const match=String(key||"").match(/^(grammar|vocabulary):(.*)$/);
  const source=match?match[1]:"";
  const raw=match?match[2]:String(key||"");
  if(source==="grammar"||!source){
   const bank=window.GRAMMAR_QUIZ_DATA;
   const grammar=bank&&bank.grammar&&bank.grammar.find(item=>String(item.id||"")===raw);
   if(grammar&&grammar.name)return grammar.name;
   const question=bank&&bank.questions&&bank.questions.find(item=>String(item.grammar||"")===raw);
   if(question&&question.grammar){
    const matched=bank.grammar&&bank.grammar.find(item=>item.id===question.grammar);
    if(matched&&matched.name)return matched.name;
   }
  }
  if(source==="vocabulary"||!source){
   const bank=window.VOCABULARY_QUIZ_DATA;
   const question=bank&&bank.questions&&bank.questions.find(item=>String(item.id||"")===raw);
   if(question)return question.term||question.word||question.name||raw;
  }
  return raw;
 }
 async function load(){
  labels();const status=$("collective-status"),stats=$("collective-stats"),weak=$("collective-weak-points");
  status.hidden=false;status.classList.remove("error");status.textContent=tr("loading");stats.hidden=true;
  try{
   const sync=window.collectiveSync;if(!sync||!(await sync.ready))throw new Error("Anonymous connection unavailable");
   const [o,p]=await Promise.all([sync.getOverview(),sync.getWeakPoints(10)]);
   const total=Number(o.total_answers)||0,correct=Number(o.correct_answers)||0;
   $("collective-participants").textContent=number(o.participants);$("collective-answers").textContent=number(total);$("collective-accuracy").textContent=(total?Math.round(correct/total*100):0)+" %";$("collective-sessions").textContent=number(o.completed_sessions);
   const level=correct>=1000?3:correct>=500?2:correct>=100?1:0;$("collective-milestone").textContent=tr("m"+level);
   weak.innerHTML=p.length?p.map(x=>{const rate=Math.max(0,Math.min(100,Number(x.error_rate)||0));return '<article class="collective-weak-item"><strong>'+escapeHtml(questionName(x.question_key))+'</strong><small>'+number(x.wrong_answers)+' '+tr("errors")+' / '+number(x.attempts)+' '+tr("attempts")+' · '+rate.toLocaleString(language()==="fr"?"fr-FR":"en-US")+' %</small><span class="collective-weak-track"><i style="width:'+rate+'%"></i></span></article>'}).join(""):'<p class="muted">'+tr("empty")+'</p>';
   stats.hidden=false;status.hidden=true;
  }catch(e){console.warn("[Collective dashboard]",e);status.classList.add("error");status.textContent=tr("failed")}
 }
 function switchScreen(name){document.querySelectorAll(".screen").forEach(el=>el.classList.remove("active"));const target=$("screen-"+name);if(target)target.classList.add("active");window.scrollTo({top:0,behavior:"smooth"});}
 document.addEventListener("DOMContentLoaded",()=>{
  $("dashboard-collective-btn")?.addEventListener("click",()=>{switchScreen("collective");load()});
  $("collective-refresh")?.addEventListener("click",load);
  $("collective-back")?.addEventListener("click",()=>switchScreen("dashboard"));
  $("language-select")?.addEventListener("change",labels);
 });
 window.collectiveDashboard={refresh:load};
})();