"use strict";
(() => {
  const languageLabels = {
    fr:{definition:"Définition",fallback:"Définition en français",close:"Fermer",title:"Dictionnaire contextuel"},
    en:{definition:"Definition",fallback:"Definition in English",close:"Close",title:"Contextual dictionary"},
    vi:{definition:"Định nghĩa",fallback:"Định nghĩa bằng tiếng Anh",close:"Đóng",title:"Từ điển theo ngữ cảnh"},
    "zh-CN":{definition:"释义",fallback:"英文释义",close:"关闭",title:"语境词典"},
    "zh-TW":{definition:"釋義",fallback:"英文釋義",close:"關閉",title:"語境詞典"},
    ko:{definition:"뜻",fallback:"영어 뜻",close:"닫기",title:"문맥 사전"},
    es:{definition:"Definición",fallback:"Definición en inglés",close:"Cerrar",title:"Diccionario contextual"},
    it:{definition:"Definizione",fallback:"Definizione in inglese",close:"Chiudi",title:"Dizionario contestuale"},
    ne:{definition:"अर्थ",fallback:"अङ्ग्रेजीमा अर्थ",close:"बन्द गर्नुहोस्",title:"सन्दर्भ शब्दकोश"},
    my:{definition:"အဓိပ္ပာယ်",fallback:"အင်္ဂလိပ်ဘာသာဖြင့် အဓိပ္ပာယ်",close:"ပိတ်ရန်",title:"စကားစပ်အဘိဓာန်"},
    be:{definition:"Значэнне",fallback:"Тлумачэнне па-англійску",close:"Закрыць",title:"Кантэкстны слоўнік"}
  };
  const escape = value => String(value == null ? "" : value).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  const currentLanguage = () => {
    const selected = document.getElementById("language-select")?.value || document.getElementById("settings-language-select")?.value;
    if (selected) return selected;
    try { return typeof state !== "undefined" && state.lang ? state.lang : "fr"; } catch (_) { return "fr"; }
  };
  const source = window.CONTEXTUAL_DICTIONARY_DATA;
  const dictionary = new Map();
  (Array.isArray(source?.entries) ? source.entries : []).forEach(entry => {
    if (entry?.term && entry?.reading && entry?.definitions && typeof entry.definitions === "object") {
      dictionary.set(entry.term, {reading:entry.reading,meaning:entry.definitions});
    }
  });

  let modal, activeTerm = "", previousFocus = null;
  function renderDefinition() {
    if (!modal || modal.hidden || !activeTerm) return;
    const entry = dictionary.get(activeTerm);
    if (!entry) return;
    const lang = currentLanguage(), labels = languageLabels[lang] || languageLabels.en;
    const translated = String(entry.meaning[lang] || "");
    const fallback = translated || String(entry.meaning.en || entry.meaning.fr || "");
    const definition = modal.querySelector(".context-dictionary-definition");
    definition.innerHTML = '<span class="context-dictionary-label">' + escape(translated ? labels.definition : labels.fallback) + '</span><p>' + escape(fallback || "—") + '</p>';
    const closeButton = modal.querySelector(".context-dictionary-close");
    closeButton.setAttribute("aria-label", labels.close);
    modal.querySelector(".context-dictionary-kicker").textContent = labels.title;
  }
  function ensureModal() {
    if (modal) return modal;
    modal = document.createElement("div");
    modal.className = "context-dictionary-backdrop";
    modal.hidden = true;
    modal.innerHTML = '<section class="context-dictionary-dialog" role="dialog" aria-modal="true" aria-labelledby="context-dictionary-term"><button class="context-dictionary-close" type="button">×</button><p class="context-dictionary-kicker"></p><h2 id="context-dictionary-term"></h2><p class="context-dictionary-reading"></p><div class="context-dictionary-definition"></div></section>';
    const initialLabels = languageLabels[currentLanguage()] || languageLabels.en;
    modal.querySelector(".context-dictionary-close").setAttribute("aria-label", initialLabels.close);
    modal.querySelector(".context-dictionary-kicker").textContent = initialLabels.title;
    document.body.appendChild(modal);
    modal.addEventListener("click", event => {
      if (event.target === modal || event.target.closest?.(".context-dictionary-close")) close();
    });
    modal.addEventListener("keydown", event => {
      if (event.key !== "Tab") return;
      const focusable = [...modal.querySelectorAll('button:not([disabled]),[href],input:not([disabled]),[tabindex]:not([tabindex="-1"])')];
      if (!focusable.length) return;
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    });
    document.addEventListener("keydown", event => { if (event.key === "Escape" && !modal.hidden) close(); });
    ["language-select","settings-language-select"].forEach(id => {
      document.getElementById(id)?.addEventListener("change", renderDefinition);
    });
    return modal;
  }
  function close() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("context-dictionary-open");
    activeTerm = "";
    const focusTarget = previousFocus;
    previousFocus = null;
    if (focusTarget?.isConnected) focusTarget.focus();
  }
  function open(term, trigger) {
    const entry = dictionary.get(term);
    if (!entry) return;
    const dialog = ensureModal();
    activeTerm = term;
    if (trigger?.isConnected) previousFocus = trigger;
    dialog.querySelector("#context-dictionary-term").textContent = term;
    dialog.querySelector(".context-dictionary-reading").textContent = entry.reading;
    dialog.hidden = false;
    renderDefinition();
    document.body.classList.add("context-dictionary-open");
    dialog.querySelector(".context-dictionary-close").focus();
  }
  const normalize = value => String(value == null ? "" : value).normalize("NFKC");
  function matches(text, options = {}) {
    if (options.disabled) return [];
    const sourceText = String(text || "");
    if (!sourceText) return [];
    const excluded = (Array.isArray(options.excludeTerms) ? options.excludeTerms : [])
      .filter(value => value != null && String(value).trim())
      .map(normalize);
    const found = [];
    for (const [term, entry] of dictionary) {
      if (term.length < 2 || /[～〜（）()]/.test(term)) continue;
      if (excluded.some(value => value.includes(term))) continue;
      let from = 0, at;
      while ((at = sourceText.indexOf(term, from)) !== -1) {
        found.push({term,entry,start:at,end:at+term.length});
        from = at + 1;
      }
    }
    found.sort((a,b) => (b.term.length-a.term.length) || (a.start-b.start) || a.term.localeCompare(b.term));
    const chosen = [];
    for (const item of found) {
      if (chosen.some(other => item.start < other.end && item.end > other.start)) continue;
      chosen.push(item);
    }
    return chosen.sort((a,b)=>a.start-b.start);
  }
  function render(text, options = {}) {
    const sourceText = String(text || ""), hits = matches(sourceText, options);
    if (!hits.length) return escape(sourceText);
    let html = "", cursor = 0;
    hits.forEach(hit => {
      html += escape(sourceText.slice(cursor,hit.start));
      html += '<button type="button" class="context-dictionary-word" data-context-dictionary-term="' + escape(hit.term) + '" aria-label="' + escape(hit.term + " " + hit.entry.reading) + '">' + escape(hit.term) + '</button>';
      cursor = hit.end;
    });
    return html + escape(sourceText.slice(cursor));
  }
  document.addEventListener("click", event => {
    const target = event.target instanceof Element ? event.target.closest("[data-context-dictionary-term]") : null;
    if (target) open(target.getAttribute("data-context-dictionary-term"), target);
  });
  window.contextualDictionary = {render, matches, open, close, has:term=>dictionary.has(term), size:dictionary.size};
})();