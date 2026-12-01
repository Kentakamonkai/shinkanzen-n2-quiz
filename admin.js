(function(){
"use strict";
const $=id=>document.getElementById(id),CODE="0705";
let unlocked=false,timer=null;
const names={"grammar-n2":"N2 · 文法","vocabulary":"語彙","boss-mix":"N2 + 語彙","kanji":"漢字","smart-review":"Smart Review","theme-betsu-vocab":"テーマ別 · 言葉","theme-betsu-grammar":"テーマ別 · 文法","theme-betsu-kanji":"テーマ別 · 漢字"};
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt=v=>Number(v||0).toLocaleString("fr-FR");
const subject=id=>names[id]||id||"Inconnue";
const ADMIN_PANDA_LINES={"vi":"Thử cũng khá đấy!","zh-CN":"试得不错！","zh-TW":"試得不錯！","ko":"제법인데요!","es":"¡Buen intento!","it":"Bel tentativo!","ne":"राम्रो प्रयास!","my":"ကြိုးစားမှုကောင်းပါတယ်!","fr":"Bien essayé !","en":"Nice try!","be":"ভালো চেষ্টা!"};
function adminPandaLine(){let lang="fr";try{lang=localStorage.getItem("shinkanzenN2Language")||"fr";}catch(e){}return ADMIN_PANDA_LINES[lang]||ADMIN_PANDA_LINES.fr;}
function show(name){document.querySelectorAll(".screen").forEach(x=>x.classList.remove("active"));$("screen-"+name).classList.add("active");const nav=$("mobile-nav");if(nav)nav.classList.toggle("visible",name==="dashboard"&&document.body.classList.contains("personalized-mode"));if(name==="dashboard")document.querySelectorAll("#mobile-nav button").forEach(b=>b.classList.toggle("active",b.dataset.screen==="dashboard"));window.scrollTo({top:0,behavior:"smooth"});}
function renderOverview(o){const total=Number(o?.total_answers||0),correct=Number(o?.correct_answers||0);const data=[["Participants anonymes",o?.participants||0],["Réponses enregistrées",total],["Taux de réussite", (total?Math.round(correct/total*100):0)+" %"],["Sessions terminées",o?.completed_sessions||0]];$("admin-kpis").innerHTML=data.map(([l,v])=>'<article class="admin-kpi"><small>'+esc(l)+'</small><strong>'+esc(fmt(v))+'</strong></article>').join("");}
function renderDaily(rows){const el=$("admin-daily-chart");const counts=new Map((rows||[]).map(x=>[String(x.day).slice(0,10),Number(x.answers||0)]));const start=new Date("2026-11-29T12:00:00");const end=new Date();end.setHours(12,0,0,0);const days=[];for(const d=new Date(start);d<=end;d.setDate(d.getDate()+1)){const key=[d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");days.push({key,date:new Date(d),answers:counts.get(key)||0});}if(!days.length){el.textContent="Aucune activité disponible depuis le 29 novembre.";return;}const max=Math.max(1,...days.map(x=>x.answers));el.innerHTML=days.map(x=>{const h=x.answers?Math.max(4,x.answers/max*100):0;return '<div class="admin-day-bar" title="'+esc(x.date.toLocaleDateString("fr-FR")+": "+fmt(x.answers)+" réponses")+'"><span class="admin-day-value">'+fmt(x.answers)+'</span><i style="height:'+h+'%"></i><small>'+esc(x.date.toLocaleDateString("fr-FR",{day:"2-digit",month:"2-digit"}))+'</small></div>';}).join("");}
function renderSubjects(rows){const el=$("admin-subject-stats");if(!rows?.length){el.textContent="Aucune statistique par matière.";return;}el.innerHTML=rows.map(x=>{const r=Number(x.error_rate||0);return '<div class="admin-subject-row"><strong>'+esc(subject(x.subject_id))+'</strong><span>'+fmt(x.attempts)+' réponses</span><span>'+fmt(x.participants)+' participants</span><span>'+r.toFixed(1)+' % erreurs</span><div class="admin-rate-track"><i style="width:'+Math.max(0,Math.min(100,r))+'%"></i></div></div>';}).join("");}
function questionLookup(){
 const map=new Map();
 const add=(source,q)=>{
  if(!q)return;
  const theme=String(source||"").startsWith("theme-betsu-");
  const key=theme?(q.term||q.grammar||q.kanji||q.prompt||q.id):(q.id||q.grammar||q.term);
  if(key)map.set(source+":"+String(key).slice(0,180),q);
 };
 const grammar=window.GRAMMAR_QUIZ_DATA?.questions||[];
 const vocab=window.VOCABULARY_QUIZ_DATA?.questions||[];
 const kanji=window.KANJI_QUIZ_DATA?.questions||[];
 grammar.forEach(q=>add(q._sourceSubject||"grammar",q));
 vocab.forEach(q=>add(q._sourceSubject||"vocabulary",q));
 kanji.forEach(q=>add(q._sourceSubject||"kanji",q));
 const theme=window.THEME_BETSU_DATA||{};
 (theme.vocabulary||[]).forEach(q=>add("theme-betsu-vocab",{term:q[1],prompt:q[1]+"（"+(q[2]||"") +"）",meaning:q[3]}));
 (theme.grammar||[]).forEach(q=>add("theme-betsu-grammar",{grammar:q[1],prompt:q[1]+" — "+q[2],meaning:q[2]}));
 (theme.kanji||[]).forEach(q=>add("theme-betsu-kanji",{kanji:q[1],prompt:q[1]+"（"+(q[2]||"") +"）"}));
 return map;
}
function renderWeak(rows){
 const el=$("admin-weak-questions");
 if(!rows?.length){el.textContent="Aucune erreur collective enregistrée.";return;}
 const lookup=questionLookup();
 el.innerHTML=rows.map(x=>{
  const r=Number(x.error_rate||0),q=lookup.get(String(x.question_key||""));
  const label=q?.prompt||q?.grammarName||q?.grammar||q?.term||q?.kanji||"Question non retrouvée dans la banque actuelle";
  const detail=q?.meaning||q?.form||"";
  return '<article class="admin-question-row"><div class="admin-question-main"><strong>'+esc(label)+'</strong>'+(detail?'<small>'+esc(detail)+'</small>':"")+'<small class="admin-question-id">'+esc(subject(x.subject_id))+'</small></div><span>'+fmt(x.wrong_answers)+' erreurs</span><span>'+fmt(x.attempts)+' tentatives</span><span>'+r.toFixed(1)+' %</span><div class="admin-rate-track"><i style="width:'+Math.max(0,Math.min(100,r))+'%"></i></div></article>';
 }).join("");
}
function renderQuestionReports(rows){
 const el=$("admin-question-reports");if(!el)return;
 if(!rows||!rows.length){el.textContent="Aucun signalement reçu pour le moment.";return;}
 el.innerHTML=rows.map(x=>{
  const date=x.created_at?new Date(x.created_at).toLocaleString("fr-FR"):"Date inconnue";
  const choices=Array.isArray(x.question_choices)?x.question_choices:[];
  const choicesHtml=choices.map((v,i)=>esc("ABCD"[i]+". "+v)).join("<br>");
  return '<details class="admin-report-card"><summary><strong>'+esc(x.issue_details||"Signalement")+'</strong><small>'+esc(subject(x.subject_id))+' · '+esc(date)+'</small></summary><div class="admin-report-detail"><p><b>Question</b><br>'+esc(x.question_prompt)+'</p><p><b>Choix</b><br>'+choicesHtml+'</p><p><b>Bonne réponse</b><br>'+esc(x.correct_answer)+'</p><p><b>Réponse sélectionnée</b><br>'+esc(x.selected_answer)+'</p><p><b>Traduction affichée</b><br>'+esc(x.translation)+'</p><p><b>Langue / position</b><br>'+esc(x.language)+' · '+esc(x.question_number)+'</p><p><b>Identifiant</b><br>'+esc(x.question_key)+'</p><p><b>Session</b><br>'+esc(x.session_id)+'</p><p><b>Navigateur</b><br>'+esc(x.browser_info)+'</p></div></details>';
 }).join("");
}
function renderUsers(rows){
 const el=$("admin-usernames");if(!el)return;
 if(!rows?.length){el.textContent="Aucun pseudo synchronisé pour le moment.";return;}
 const sortedRows=[...rows].sort((a,b)=>Number(b?.total_answers||0)-Number(a?.total_answers||0));
 el.innerHTML='<div class="admin-usernames-list">'+sortedRows.map(x=>{
  const nickname=typeof x==="string"?x:(x.nickname||"Joueur");
  const total=Number(x.total_answers||0),correct=Number(x.correct_answers||0),wrong=Number(x.incorrect_answers||0);
  const rate=total?Math.round(correct/total*100):0;
  const sessions=Number(x.completed_sessions||0);
  const last=x.last_activity?new Date(x.last_activity).toLocaleString("fr-FR"):"Aucune activité";
  return '<article class="admin-player-card"><div class="admin-player-heading"><strong>'+esc(nickname)+'</strong><span>'+rate+' % de réussite</span></div><div class="admin-player-stats"><span><b>'+fmt(total)+'</b><small>Questions répondues</small></span><span><b>'+fmt(correct)+'</b><small>Correctes</small></span><span><b>'+fmt(wrong)+'</b><small>Incorrectes</small></span><span><b>'+fmt(sessions)+'</b><small>Sessions terminées</small></span></div><div class="admin-player-footer"><span>Dernière activité</span><time>'+esc(last)+'</time></div><p class="admin-player-note">Niveau et XP : non synchronisés</p></article>';
 }).join("")+'</div>';
}
function renderActivity(rows){const el=$("admin-recent-activity");if(!rows?.length){el.textContent="Aucune réponse récente enregistrée.";return;}el.innerHTML=rows.map(x=>{const d=new Date(x.created_at),result=x.is_correct?'<strong class="admin-correct">Correcte</strong>':'<strong class="admin-wrong">Incorrecte</strong>';return '<div class="admin-activity-row"><span>'+esc(d.toLocaleString("fr-FR"))+'</span><span>'+esc(subject(x.subject_id))+' · '+esc(x.question_key||"")+'</span>'+result+'</div>';}).join("");}
async function refresh(){const status=$("admin-last-updated"),error=$("admin-data-error");status.textContent="Actualisation…";error.textContent="";const api=window.collectiveSync;if(!api){error.textContent="Service de statistiques indisponible.";return;}const jobs=[["overview",api.getOverview()],["weak",api.getWeakPoints(50)],["subjects",api.getSubjectStats()],["daily",api.getDailyStats(90)],["activity",api.getRecentActivity(30)],["users",api.getPlayerStats("0705")],["reports",api.getQuestionReports("0705")]];const results=await Promise.all(jobs.map(async([key,p])=>{try{return {key,data:await p};}catch(e){return {key,error:e};}}));const errors=[];for(const x of results){if(x.error){errors.push(x.key+": "+(x.error.message||"indisponible"));continue;}if(x.key==="overview")renderOverview(x.data);if(x.key==="weak")renderWeak(x.data);if(x.key==="subjects")renderSubjects(x.data);if(x.key==="daily")renderDaily(x.data);if(x.key==="activity")renderActivity(x.data);if(x.key==="users")renderUsers(x.data);if(x.key==="reports")renderQuestionReports(x.data);}if(errors.length)error.textContent="Données indisponibles. Vérifie que la migration SQL admin a été exécutée dans Supabase. "+errors.join(" · ");status.textContent="Mis à jour à "+new Date().toLocaleTimeString("fr-FR")+" · actualisation toutes les 30 s";}
function lock(){unlocked=false;if(timer){clearInterval(timer);timer=null;}$("admin-dashboard").classList.add("hidden");$("admin-login-panel").classList.remove("hidden");$("admin-password").value="";$("admin-login-error").textContent="";const surprise=$("admin-panda-surprise");if(surprise){surprise.hidden=true;surprise.classList.remove("is-visible","panda-jumpscare");$("admin-login-panel")?.classList.remove("panda-shake");}}
$("admin-open")?.addEventListener("click",()=>{lock();show("admin");});
$("admin-login-form")?.addEventListener("submit",e=>{e.preventDefault();if($("admin-password").value===CODE){unlocked=true;$("admin-login-panel").classList.add("hidden");$("admin-dashboard").classList.remove("hidden");refresh();if(timer)clearInterval(timer);timer=setInterval(()=>{if(unlocked&&$("screen-admin").classList.contains("active"))refresh();},30000);}else{$("admin-login-error").textContent="Mot de passe incorrect.";const surprise=$("admin-panda-surprise");if(surprise){surprise.querySelector("span").textContent=adminPandaLine();surprise.hidden=false;surprise.classList.remove("is-visible","panda-jumpscare");const panel=$("admin-login-panel");panel?.classList.remove("panda-shake");void surprise.offsetWidth;requestAnimationFrame(()=>{surprise.classList.add("is-visible","panda-jumpscare");panel?.classList.add("panda-shake");});setTimeout(()=>panel?.classList.remove("panda-shake"),650);}$("admin-password").select();}});
document.querySelectorAll(".admin-menu a").forEach(link=>link.addEventListener("click",()=>{const target=document.getElementById(String(link.getAttribute("href")||"").slice(1));if(target instanceof HTMLDetailsElement)target.open=true;}));
$("admin-refresh")?.addEventListener("click",refresh);
$("admin-lock")?.addEventListener("click",lock);
$("admin-back")?.addEventListener("click",()=>{lock();show("dashboard");});
const updatePushPreview=()=>{
 const title=$("admin-push-title"),body=$("admin-push-body");
 const previewTitle=$("admin-push-preview-title"),previewBody=$("admin-push-preview-body");
 if(previewTitle)previewTitle.textContent=title?.value.trim()||"Titre de l’annonce";
 if(previewBody)previewBody.textContent=body?.value.trim()||"Le message apparaîtra ici.";
};
$("admin-push-title")?.addEventListener("input",updatePushPreview);
$("admin-push-body")?.addEventListener("input",updatePushPreview);
updatePushPreview();
$("admin-push-form")?.addEventListener("submit",async event=>{
 event.preventDefault();
 const result=$("admin-push-result"),button=$("admin-push-send");
 if(!unlocked){result.textContent="Déverrouille d’abord l’Admin.";return;}
 const title=$("admin-push-title").value.trim(),body=$("admin-push-body").value.trim(),adminToken=$("admin-push-token").value;
 if(!title||!body||!adminToken){result.textContent="Complète les trois champs.";return;}
 if(!window.confirm("Envoyer cette annonce à tous les appareils abonnés qui n’ont pas bloqué les notifications ?"))return;
 button.disabled=true;button.textContent="Envoi en cours…";result.textContent="";
 try{
  const response=await window.collectiveSync.invokePush("send",{title,body,adminToken});
  result.textContent="Envoi terminé : "+Number(response.sent||0)+" envoyé(s) sur "+Number(response.total||0)+" appareil(s) ciblé(s), "+Number(response.failed||0)+" échec(s), "+Number(response.removed||0)+" abonnement(s) expiré(s) supprimé(s).";
  if(response.sent>0){$("admin-push-title").value="";$("admin-push-body").value="";}
 }catch(error){
  result.textContent="Échec de l’envoi : "+(error?.message||"service indisponible")+". Vérifie les secrets et le déploiement Supabase.";
 }finally{$("admin-push-token").value="";button.disabled=false;button.textContent="Envoyer l’annonce maintenant";}
});
})();
