(function(){
"use strict";
const $=id=>document.getElementById(id), STORE="kimatsu-homepage-design-lab-favorites-v1";
const variants=[
["01","Crimson / Cobalt","Équilibre symétrique, deux cartes jumelles et hiérarchie nette","balanced"],
["02","Dual ignition","Deux panneaux inclinés, rouge et bleu très contrastés","angled"],
["03","Neon frame","Cadres lumineux et reflets sur les boutons principaux","neon"],
["04","Editorial split","Grand titre à gauche, deux cartes compactes à droite","editorial"],
["05","Metallic panels","Cartes métalliques, lignes fines et détails techniques","metal"],
["06","Twin portals","Deux grands portails visuels avec kanji en filigrane","portals"],
["07","Redline / Blueline","Deux bandes colorées horizontales, composition très large","stripes"],
["08","Glass interface","Verre fumé, transparence et halos doux","glass"],
["09","Arc reactor","Cercles et arcs électriques autour des accès Cours et Tests","reactor"],
["10","Tokyo terminal","Interface de terminal premium, repères japonais et grille","terminal"],
["11","Diagonal energy","Découpes diagonales et éclats lumineux","diagonal"],
["12","Minimal prestige","Très épuré, typographie forte et grands espaces","minimal"],
["13","Double horizon","Deux cartes horizontales avec illustration abstraite en arrière-plan","horizon"],
["14","Control deck","Panneaux façon console de pilotage, boutons denses","control"],
["15","Red × Blue fusion","Composition asymétrique rouge-bleu, effets combinés","fusion"]];
const dict={
fr:["Cours","Tests","Révisions principales","Mini-jeux","Grand Mix","Progression de la classe","Progression et stats","Sessions","Mes listes","Erreurs"],
en:["Lessons","Tests","Main revisions","Mini-games","Grand Mix","Class progress","Progress & stats","Sessions","My lists","Mistakes"],
ja:["授業","試験","主要な復習","ミニゲーム","グランドミックス","クラスの進捗","進捗・統計","セッション","マイリスト","間違い"],
vi:["Bài học","Bài kiểm tra","Ôn tập chính","Mini game","Trộn tổng hợp","Tiến độ lớp","Tiến độ & thống kê","Phiên học","Danh sách","Lỗi"],
"zh-CN":["课程","测试","主要复习","小游戏","综合混合","班级进度","进度与统计","学习记录","我的列表","错题"],
"zh-TW":["課程","測驗","主要複習","小遊戲","綜合混合","班級進度","進度與統計","學習紀錄","我的列表","錯題"],
ko:["수업","시험","주요 복습","미니 게임","종합 믹스","반 전체 진도","진도 및 통계","학습 기록","내 목록","오답"],
es:["Cursos","Tests","Repaso principal","Minijuegos","Gran mezcla","Progreso de clase","Progreso y estadísticas","Sesiones","Mis listas","Errores"],
it:["Lezioni","Test","Ripasso principale","Minigiochi","Mix totale","Progressi della classe","Progressi e statistiche","Sessioni","Le mie liste","Errori"],
ne:["पाठ","परीक्षा","मुख्य पुनरावृत्ति","मिनी खेल","मिश्रित अभ्यास","कक्षाको प्रगति","प्रगति र तथ्याङ्क","सत्रहरू","सूचीहरू","गल्तीहरू"],
my:["သင်ခန်းစာ","စာမေးပွဲ","အဓိက ပြန်လည်လေ့လာမှု","မီနီဂိမ်း","ပေါင်းစပ်မုဒ်","အတန်းတိုးတက်မှု","တိုးတက်မှုနှင့် စာရင်း","လေ့လာမှုများ","စာရင်းများ","အမှားများ"],
be:["Урокі","Тэсты","Асноўнае паўтарэнне","Міні-гульні","Вялікі мікс","Прагрэс класа","Прагрэс і статыстыка","Сесіі","Мае спісы","Памылкі"]};
function labels(){const lang=$("language-select")?.value||"fr";return dict[lang]||dict.fr}
function favs(){try{return JSON.parse(localStorage.getItem(STORE)||"[]")}catch(_){return[]}}
function preview(v){const w=labels();return '<div class="home-lab-screen home-lab-'+v[3]+'"><div class="home-lab-player"><div class="home-lab-avatar">健</div><div class="home-lab-player-copy"><small>PLAYER CARD</small><strong>Kenta <span>LV. 28</span></strong><i>████████░░　2,840 XP</i></div><div class="home-lab-shortcuts"><span>◈</span><span>▤</span><span>▣</span><span>⌁</span></div></div><div class="home-lab-main"><div class="home-lab-main-heading"><span>01 / STUDY CORE</span><h4>'+w[2]+'</h4><i>学習 · 復習</i></div><div class="home-lab-primary"><div class="home-lab-primary-card course"><span class="home-lab-kanji">授業</span><b>'+w[0]+'</b><small>文法N2 · 文法N3 · 語彙 · 漢字 · テーマ別</small><em>↗</em></div><div class="home-lab-primary-card tests"><span class="home-lab-kanji">試験</span><b>'+w[1]+'</b><small>文法N2 · 文法N3 · 語彙 · 漢字 · テーマ別</small><em>↗</em></div></div></div><div class="home-lab-lower"><div class="home-lab-mini"><small>02 / PLAY</small><b>'+w[3]+'</b><span>文法N2　語彙　漢字</span></div><div class="home-lab-mix"><small>03 / ALL SUBJECTS</small><b>'+w[4]+'</b><span>ぜんぶランダム　→</span></div></div><div class="home-lab-collective"><span>赤門会 / '+w[5]+'</span><b>↗</b></div><div class="home-lab-footer"><span>'+w[6]+'</span><span>'+w[7]+'</span><span>'+w[8]+'</span><span>'+w[9]+'</span></div></div>'}
function render(){const el=$("admin-homepage-experiments");if(!el)return;const saved=favs();el.innerHTML=variants.map(v=>'<article class="home-lab-experiment home-lab-variant-'+v[3]+'"><header><div><small>PROPOSITION '+v[0]+'</small><h3>'+v[1]+'</h3><p>'+v[2]+'</p></div><button class="lab-favorite '+(saved.includes(v[0])?'is-saved':'')+'" type="button" data-home-favorite="'+v[0]+'" aria-pressed="'+saved.includes(v[0])+'">'+(saved.includes(v[0])?'★ Enregistré':'☆ Favori')+'</button></header>'+preview(v)+'</article>').join("")}

function renderAvatarHomepages(){
 const host=$("admin-homepage-experiments");if(!host||host.querySelector(".avatar-homepage-lab"))return;
 fetch("./assets/Avatars%20New%20Gen/avatar-catalog.new-gen.json").then(r=>{if(!r.ok)throw new Error("Catalogue indisponible ("+r.status+")");return r.json()}).then(catalog=>{
  if(!host.isConnected||host.querySelector(".avatar-homepage-lab"))return;
  const entries=Array.isArray(catalog.entries)?catalog.entries:[];
  const label=key=>String(key||"").replace(/-expressions$/,"").replace(/-/g," ").replace(/\b\w/g,c=>c.toUpperCase());
  const sheetColumns=entry=>entry.expressions.filter(p=>p.source==="sprite-sheet").length;
  const src=entry=>"./"+String(entry.asset||"").split("/").map(encodeURIComponent).join("/");
  const portraitMarkup=(entry,extraClass="",eager=false)=>{
   const columns=sheetColumns(entry);
   return "<div class='avatar-homepage-art "+extraClass+"' data-avatar-key='"+entry.key+"' data-columns='"+columns+"'><canvas aria-label='"+label(entry.key)+" — expression neutre'></canvas><img "+(eager?"":"loading='lazy'")+" decoding='async' src='"+src(entry)+"' alt='' data-avatar-source></div>";
  };
  const tiles=entries.map(entry=>"<article class='avatar-homepage-tile' data-avatar-key='"+entry.key+"'>"+portraitMarkup(entry)+"<strong>"+label(entry.key)+"</strong><small>Portrait individuel · 1 expression</small></article>").join("");
  const featured=entries[0];
  const section=document.createElement("section");section.className="avatar-homepage-lab";
  section.innerHTML="<div class='avatar-homepage-heading'><div><span>AVATAR NEW GEN / 45 DESIGNS</span><h3>Les avatars dans la page principale</h3><p>Chaque carte affiche une seule expression du personnage. Les planches originales restent intactes ; le portrait est isolé à l’affichage.</p></div><b>45 personnages</b></div><div class='avatar-homepage-mockups'><article class='avatar-homepage-mockup'><header>KIMATSU <span>ホーム</span></header><div class='avatar-homepage-profile'>"+portraitMarkup(featured,"avatar-homepage-feature",true)+"<div class='avatar-homepage-player-copy'><small>PLAYER / 赤門会</small><h4>Kenta <i>LV. 28</i></h4><p>今日も一歩ずつ。</p><div class='avatar-homepage-progress'></div></div></div><div class='avatar-homepage-actions'><b>COURS</b><b>TESTS</b></div><small class='avatar-homepage-caption'>A · Un avatar dans la carte joueur</small></article><article class='avatar-homepage-mockup avatar-homepage-welcome'><header>KIMATSU <span>ホーム</span></header><div class='avatar-homepage-welcome-body'><div><small>赤門会 · 中級1</small><h4>今日の学習を<br>始めよう！</h4><p>Ton compagnon t’accompagne dans tes révisions.</p></div>"+portraitMarkup(featured,"avatar-homepage-feature",true)+"</div><div class='avatar-homepage-actions'><b>COURS</b><b>TESTS</b></div><small class='avatar-homepage-caption'>B · Un avatar dans l’accueil</small></article><article class='avatar-homepage-mockup avatar-homepage-gallery-mockup'><header>KIMATSU <span>AVATAR SELECT</span></header><h4>Choisis ton compagnon</h4><p>45 personnages · un portrait par carte</p><small class='avatar-homepage-caption'>C · Galerie individuelle</small><div class='avatar-homepage-gallery-grid'>"+tiles+"</div></article></div>";
  host.append(section);
  const drawPortrait=container=>{
   const img=container.querySelector("img[data-avatar-source]"),canvas=container.querySelector("canvas");
   if(!img||!canvas||canvas.dataset.ready==="true")return;
   const fail=()=>{container.classList.add("avatar-homepage-art--error");canvas.setAttribute("aria-label","Portrait indisponible : "+container.dataset.avatarKey)};
   const draw=()=>{
    const columns=Number(container.dataset.columns),height=img.naturalHeight;
    if(!img.naturalWidth||!height||!Number.isInteger(columns)||columns<5||columns>6){fail();return}
    const left=0,right=Math.floor(img.naturalWidth/columns),width=right-left;
    const top=Math.round(height*.12),bottom=Math.round(height*.88),cropHeight=bottom-top;
    if(width<1||cropHeight<1){fail();return}
    canvas.width=Math.round(width*2);canvas.height=Math.round(cropHeight*2);
    const ctx=canvas.getContext("2d");if(!ctx){fail();return}
    try{ctx.drawImage(img,left,top,width,cropHeight,0,0,canvas.width,canvas.height)}catch(error){fail();return}
    canvas.dataset.ready="true";container.classList.add("avatar-homepage-art--ready");
   };
   img.addEventListener("load",draw,{once:true});img.addEventListener("error",fail,{once:true});
   if(img.complete){if(img.naturalWidth)draw();else fail()}
  };
  section.querySelectorAll(".avatar-homepage-art").forEach(drawPortrait);
 }).catch(error=>{const p=document.createElement("p");p.className="avatar-homepage-error";p.textContent="Catalogue d’avatars indisponible : "+error.message;host.append(p)});
}

function category(name){const isHome=name==="homepage",isOnboarding=name==="onboarding";$("admin-player-card-lab-panel")?.classList.toggle("hidden",isHome||isOnboarding);$("admin-homepage-lab-panel")?.classList.toggle("hidden",!isHome);$("admin-onboarding-lab-panel")?.classList.toggle("hidden",!isOnboarding);document.querySelectorAll("[data-lab-category]").forEach(b=>{const on=b.dataset.labCategory===name;b.classList.toggle("is-active",on);b.setAttribute("aria-pressed",String(on))});if(isHome){render();renderAvatarHomepages();}if(isOnboarding)window.renderOnboardingLab?.()}
document.querySelector(".admin-lab-categories")?.addEventListener("click",e=>{const b=e.target.closest("[data-lab-category]");if(b)category(b.dataset.labCategory)});
$("admin-homepage-experiments")?.addEventListener("click",e=>{const b=e.target.closest("[data-home-favorite]");if(!b)return;const id=b.dataset.homeFavorite,old=favs(),next=old.includes(id)?old.filter(x=>x!==id):[...old,id];localStorage.setItem(STORE,JSON.stringify(next));b.classList.toggle("is-saved",next.includes(id));b.setAttribute("aria-pressed",String(next.includes(id)));b.textContent=next.includes(id)?"★ Enregistré":"☆ Favori"});
$("language-select")?.addEventListener("change",()=>{if(!$("admin-homepage-lab-panel")?.classList.contains("hidden")){render();renderAvatarHomepages()}});
})();