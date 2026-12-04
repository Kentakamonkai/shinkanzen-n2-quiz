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
function renderOverview(o){const total=Number(o?.total_answers||0),correct=Number(o?.correct_answers||0);const rate=total?Math.round(correct/total*100):0;const data=[["Participants anonymes",o?.participants||0],["Réponses enregistrées",total],["Taux de réussite",rate," %"],["Sessions terminées",o?.completed_sessions||0]];$("admin-kpis").innerHTML=data.map(([l,v,suffix=""])=>'<article class="admin-kpi"><small>'+esc(l)+'</small><strong>'+esc(fmt(v)+suffix)+'</strong></article>').join("");}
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
function renderAvatarReport(rows){
 const el=$("admin-avatar-report");if(!el)return;
 const currentVersion="2026-12-pack-v1",catalogSize=20;
 if(!rows?.length){el.textContent="Aucun profil synchronisé pour le moment.";return;}
 const current=rows.filter(x=>x.avatar_catalog_version===currentVersion&&Number.isInteger(Number(x.avatar_id))&&Number(x.avatar_id)>=0&&Number(x.avatar_id)<catalogSize);
 const different=rows.filter(x=>x.avatar_catalog_version&&x.avatar_catalog_version!=="legacy-unknown"&&x.avatar_catalog_version!==currentVersion);
 const unverified=rows.filter(x=>x.avatar_id!==null&&x.avatar_id!==undefined&&(!x.avatar_catalog_version||x.avatar_catalog_version==="legacy-unknown"));
 const waiting=rows.filter(x=>x.avatar_id===null||x.avatar_id===undefined);
 const invalid=rows.filter(x=>x.avatar_id!==null&&x.avatar_id!==undefined&&(!Number.isInteger(Number(x.avatar_id))||Number(x.avatar_id)<0||Number(x.avatar_id)>=catalogSize));
 const status=x=>{
  if(x.avatar_id===null||x.avatar_id===undefined)return "En attente de remontée";
  if(!Number.isInteger(Number(x.avatar_id))||Number(x.avatar_id)<0||Number(x.avatar_id)>=catalogSize)return "ID hors catalogue actuel · #"+x.avatar_id;
  if(x.avatar_catalog_version===currentVersion)return "Pack actuel confirmé · #"+x.avatar_id;
  if(x.avatar_catalog_version&&x.avatar_catalog_version!=="legacy-unknown")return "Autre version · "+x.avatar_catalog_version+" · #"+x.avatar_id;
  return "Pack non vérifié · #"+x.avatar_id;
 };
 el.innerHTML='<div class="admin-avatar-summary"><span><b>'+fmt(current.length)+'</b><small>Pack actuel confirmé</small></span><span><b>'+fmt(unverified.length)+'</b><small>Pack non vérifié</small></span><span><b>'+fmt(different.length+invalid.length)+'</b><small>Autre pack / ID hors catalogue</small></span><span><b>'+fmt(waiting.length)+'</b><small>En attente de remontée</small></span></div><div class="admin-usernames-list">'+rows.map(x=>'<article class="admin-player-card"><div class="admin-player-heading"><strong>'+esc(x.nickname||"Joueur")+'</strong><span>'+esc(status(x))+'</span></div><div class="admin-player-footer"><span>Dernière synchronisation</span><time>'+esc(x.updated_at?new Date(x.updated_at).toLocaleString("fr-FR"):"Inconnue")+'</time></div></article>').join("")+'</div>';
}
function renderClientErrors(rows){
 const el=$("admin-client-errors");if(!el)return;
 if(!rows?.length){el.innerHTML='<p class="admin-monitor-empty">Aucun incident technique signalé sur les 7 derniers jours. Cela ne garantit pas l’absence d’erreurs : seules les erreurs détectables après le chargement du module sont remontées.</p>';return;}
 const critical=rows.filter(x=>x.severity==="critical").length,warning=rows.filter(x=>x.severity==="warning").length;
 const summary='<div class="admin-monitor-summary"><span><b>'+fmt(rows.reduce((n,x)=>n+Number(x.occurrences||0),0))+'</b><small>Événements · 7 jours</small></span><span><b>'+fmt(critical)+'</b><small>Incidents critiques</small></span><span><b>'+fmt(warning)+'</b><small>Alertes</small></span></div>';
 const cards=rows.map(x=>{
  const severity=["critical","warning","info"].includes(x.severity)?x.severity:"info";
  const last=x.last_seen?new Date(x.last_seen).toLocaleString("fr-FR"):"Date inconnue";
  const status=x.http_status?" · HTTP "+fmt(x.http_status):"";
  const resource=x.resource?'<small>Ressource : '+esc(x.resource)+'</small>':"";
  return '<article class="admin-client-error '+severity+'"><div class="admin-client-error-heading"><strong>'+esc(x.event_type)+' · '+esc(x.error_name)+'</strong><span>'+esc(severity==="critical"?"CRITIQUE":severity==="warning"?"À SURVEILLER":"INFO")+'</span></div><p>'+esc(x.page)+status+'</p>'+resource+'<div class="admin-client-error-meta"><span>'+fmt(x.occurrences)+' occurrence(s) · '+fmt(x.recent_15m)+' / 15 min</span><span>'+esc(x.browser)+' · '+esc(x.device)+'</span><span>Version '+esc(x.app_version)+'</span><span>Dernière occurrence : '+esc(last)+'</span></div></article>';
 }).join("");
 el.innerHTML=summary+'<div class="admin-client-error-list">'+cards+'</div>';
}
async function refresh(){renderAdminChangelog();const status=$("admin-last-updated"),error=$("admin-data-error");status.textContent="Actualisation…";error.textContent="";const api=window.collectiveSync;if(!api){error.textContent="Service de statistiques indisponible.";return;}const jobs=[["overview",()=>api.getOverview()],["weak",()=>api.getWeakPoints(50)],["subjects",()=>api.getSubjectStats()],["daily",()=>api.getDailyStats(90)],["activity",()=>api.getRecentActivity(30)],["users",()=>api.getPlayerStats("0705")],["reports",()=>api.getQuestionReports("0705")],["avatars",()=>typeof api.getPlayerAvatars==="function"?api.getPlayerAvatars("0705"):[]],["errors",()=>api.getAdminClientErrors()]];const results=await Promise.all(jobs.map(async([key,load])=>{try{return {key,data:await load()};}catch(e){return {key,error:e};}}));const errors=[];for(const x of results){if(x.error){errors.push(x.key+": "+(x.error.message||"indisponible"));continue;}if(x.key==="overview")renderOverview(x.data);if(x.key==="weak")renderWeak(x.data);if(x.key==="subjects")renderSubjects(x.data);if(x.key==="daily")renderDaily(x.data);if(x.key==="activity")renderActivity(x.data);if(x.key==="users")renderUsers(x.data);if(x.key==="reports")renderQuestionReports(x.data);if(x.key==="avatars")renderAvatarReport(x.data);if(x.key==="errors")renderClientErrors(x.data);}if(errors.length)error.textContent="Données indisponibles. Vérifie que la migration SQL admin a été exécutée dans Supabase. "+errors.join(" · ");status.textContent="Mis à jour à "+new Date().toLocaleTimeString("fr-FR")+" · actualisation toutes les 30 s";}
function lock(){unlocked=false;showAdminHome();if(timer){clearInterval(timer);timer=null;}$("admin-dashboard").classList.add("hidden");$("admin-login-panel").classList.remove("hidden");$("admin-password").value="";$("admin-login-error").textContent="";const surprise=$("admin-panda-surprise");if(surprise){surprise.hidden=true;surprise.classList.remove("is-visible","panda-jumpscare");$("admin-login-panel")?.classList.remove("panda-shake");}}
$("admin-open")?.addEventListener("click",()=>{lock();show("admin");});
$("admin-login-form")?.addEventListener("submit",e=>{e.preventDefault();if($("admin-password").value===CODE){unlocked=true;$("admin-login-panel").classList.add("hidden");$("admin-dashboard").classList.remove("hidden");refresh();if(timer)clearInterval(timer);timer=setInterval(()=>{if(unlocked&&$("screen-admin").classList.contains("active"))refresh();},30000);}else{$("admin-login-error").textContent="Mot de passe incorrect.";const surprise=$("admin-panda-surprise");if(surprise){surprise.querySelector("span").textContent=adminPandaLine();surprise.hidden=false;surprise.classList.remove("is-visible","panda-jumpscare");const panel=$("admin-login-panel");panel?.classList.remove("panda-shake");void surprise.offsetWidth;requestAnimationFrame(()=>{surprise.classList.add("is-visible","panda-jumpscare");panel?.classList.add("panda-shake");});setTimeout(()=>panel?.classList.remove("panda-shake"),650);}$("admin-password").select();}});

function showAdminHome(){const home=$("admin-home-view");if(!home)return;home.classList.remove("hidden");document.querySelectorAll("#admin-main-view .admin-subview").forEach(view=>view.classList.add("hidden"));window.scrollTo({top:0,behavior:"smooth"});}
function showAdminSubpage(key){if(key==="lab"){$("admin-lab-open")?.click();return;}const home=$("admin-home-view");if(!home)return;home.classList.add("hidden");document.querySelectorAll("#admin-main-view .admin-subview").forEach(view=>view.classList.add("hidden"));const target=$("admin-section-"+key);if(target){target.classList.remove("hidden");window.scrollTo({top:0,behavior:"smooth"});}}
$("admin-main-view")?.addEventListener("click",event=>{const open=event.target.closest("[data-admin-open]");if(open){showAdminSubpage(open.dataset.adminOpen);return;}if(event.target.closest("[data-admin-back]"))showAdminHome();});
function renderAdminChangelog(){
 const host=$("admin-changelog-list"),count=$("admin-changelog-count"),search=$("admin-changelog-search");
 if(!host||!count)return;
 const entries=Array.isArray(window.ADMIN_CHANGELOG)?window.ADMIN_CHANGELOG:[];
 const render=()=>{
  const term=String(search?.value||"").trim().toLocaleLowerCase("fr");
  const visible=entries.filter(entry=>!term||[entry.title,entry.summary,entry.date,String(entry.number||"")].join(" ").toLocaleLowerCase("fr").includes(term));
  count.textContent=visible.length+" / "+entries.length+" mises à jour documentées";
  if(!visible.length){host.innerHTML='<p class="admin-changelog-empty">Aucune mise à jour ne correspond à cette recherche.</p>';return;}
  host.innerHTML=visible.slice().reverse().map(entry=>{
   const current=entry.number===null||entry.number===undefined;
   const date=new Date(entry.date+"T12:00:00").toLocaleDateString("fr-FR",{day:"2-digit",month:"long",year:"numeric"});
   const link=current?"":'<a href="https://github.com/Kentakamonkai/shinkanzen-n2-quiz/pull/'+Number(entry.number)+'" target="_blank" rel="noopener noreferrer">Pull request #'+Number(entry.number)+' ↗</a>';
   return '<article class="admin-changelog-entry'+(current?' admin-changelog-current':'')+'"><div class="admin-changelog-date"><b>'+date+'</b><span>'+(current?'Version actuelle':'Mise à jour fusionnée')+'</span></div><div class="admin-changelog-body"><h3>'+esc(entry.title)+'</h3><p>'+esc(entry.summary)+'</p>'+link+'</div></article>';
  }).join("");
 };
 if(search&&!search.dataset.bound){search.addEventListener("input",render);search.dataset.bound="1";}
 render();
}

$("admin-refresh")?.addEventListener("click",refresh);
$("admin-lock")?.addEventListener("click",lock);
$("admin-back")?.addEventListener("click",()=>{lock();show("dashboard");});

})();
