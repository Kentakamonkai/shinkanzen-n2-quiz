"use strict";
(() => {
 const $=id=>document.getElementById(id);
 const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 let data=null,selected=11,loading=false;
 const lang=()=>window.getAppLanguage?.()||$("language-select")?.value||"ja";
 const fr=()=>lang()==="fr";
 function renderList(){
  const root=$("n2-course-lesson-list");if(!root||!data)return;
  root.innerHTML=data.lessons.map(l=>'<button type="button" class="n2-course-lesson-button'+(l.lesson_number===selected?' is-active':'')+'" data-lesson="'+l.lesson_number+'" aria-pressed="'+(l.lesson_number===selected)+'"><span class="n2-course-lesson-number">第'+l.lesson_number+'課</span><strong>'+esc(fr()?l.title_fr:l.title_ja)+'</strong><small>'+l.grammar_points.length+(fr()?' points':'項目')+'</small></button>').join("");
  root.querySelectorAll("[data-lesson]").forEach(b=>b.addEventListener("click",()=>{selected=Number(b.dataset.lesson);render();}));
 }
 function renderDetail(){
  const root=$("n2-course-lesson-detail");if(!root||!data)return;
  const l=data.lessons.find(x=>x.lesson_number===selected);if(!l)return;
  root.innerHTML='<header class="n2-course-lesson-heading"><p class="eyebrow">JLPT N2 · 第'+l.lesson_number+'課</p><h2>'+esc(fr()?l.title_fr:l.title_ja)+'</h2><span>'+l.grammar_points.length+(fr()?' points de grammaire':'文法項目')+'</span></header>'+l.grammar_points.map((p,i)=>'<section class="n2-grammar-point" id="'+esc(p.id)+'"><div class="n2-grammar-point-top"><span>'+String(i+1).padStart(2,"0")+'</span><h3>'+esc(p.pattern)+'</h3></div>'+(fr()?'<p class="n2-grammar-meaning">'+esc(p.meaning_fr)+'</p><p class="n2-grammar-explanation">'+esc(p.explanation_fr)+'</p><p class="n2-grammar-formation"><strong>Formation :</strong> '+esc(p.formation)+'</p>':'<p class="n2-grammar-formation">'+esc(p.formation)+'</p>')+'<div class="n2-grammar-examples">'+p.examples.map(e=>'<div class="n2-grammar-example"><p lang="ja">'+esc(e.japanese)+'</p>'+(fr()?'<span>'+esc(e.translation_fr)+'</span>':'')+'</div>').join("")+'</div>'+(fr()&&p.nuance_fr?'<p class="n2-grammar-nuance"><strong>Nuance :</strong> '+esc(p.nuance_fr)+'</p>':'')+'</section>').join("");
  const note=$("n2-course-locale-note");if(note){note.hidden=fr();note.textContent=fr()?"":"この教材の翻訳は現在フランス語のみです。日本語の原文を表示しています。";}
 }
 function render(){renderList();renderDetail();}
 async function open(){
  if(!data&&!loading){loading=true;try{const res=await fetch("./courses/n2-lessons-11-20.json",{cache:"no-cache"});if(!res.ok)throw Error("HTTP "+res.status);const d=await res.json();const count=d.lessons?.reduce((n,l)=>n+(l.grammar_points?.length||0),0);if(d.project!=="KIMATSU"||d.course!=="N2"||d.destination!=="Cours > N2"||d.lessons?.length!==10||count!==62)throw Error("Invalid N2 course data");data=d;}catch(e){console.error("[KIMATSU N2 course]",e);const root=$("n2-course-lesson-detail");if(root)root.innerHTML='<p class="n2-course-error">Impossible de charger le cours. Actualise la page et réessaie.</p>';}finally{loading=false;}}
  if(data)render();
 }
 $("course-n2-open")?.addEventListener("click",()=>{screen("course-n2");open();});
 $("course-n2-back")?.addEventListener("click",()=>screen("courses"));
 $("language-select")?.addEventListener("change",()=>{if(data&&$("screen-course-n2")?.classList.contains("active"))render();});
 window.KIMATSU_N2_COURSE={open,getData:()=>data};
})();