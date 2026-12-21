(() => {
  "use strict";
  const copy = {
    fr: {title:"Compagnon de révision", lead:"Ton compagnon reste présent pendant tes révisions et partage ses encouragements."},
    en: {title:"Study companion", lead:"Your companion stays with you while you study and shares encouragement."},
    vi: {title:"Bạn đồng hành học tập", lead:"Người bạn đồng hành luôn ở bên bạn khi ôn tập và gửi lời động viên."},
    "zh-CN": {title:"学习伙伴", lead:"学习时伙伴会一直陪伴你，并为你加油。"},
    "zh-TW": {title:"學習夥伴", lead:"複習時夥伴會一直陪伴你，並為你加油。"},
    ko: {title:"학습 파트너", lead:"학습하는 동안 파트너가 함께하며 응원의 메시지를 전합니다."},
    es: {title:"Compañero de estudio", lead:"Tu compañero te acompaña mientras estudias y te anima."},
    it: {title:"Compagno di studio", lead:"Il tuo compagno resta con te durante lo studio e ti incoraggia."},
    ne: {title:"अध्ययन साथी", lead:"अध्ययन गर्दा तपाईंको साथी सधैँ साथमा रहन्छ र हौसला दिन्छ।"},
    my: {title:"လေ့လာရေးအဖော်", lead:"စာလေ့လာနေစဉ် သင့်အဖော်က အမြဲအတူရှိပြီး အားပေးစကားပြောပေးမည်။"},
    be: {title:"Партнёр для вучобы", lead:"Твой партнёр застаецца побач падчас вучобы і падтрымлівае цябе."}
  };

  const pickerCopy = {
    fr:{pickerTitle:"Changer de personnage",pickerLead:"Choisis un autre compagnon parmi les 58 personnages New Gen.",pickerSaved:"Ton personnage a été mis à jour.",pickerUnavailable:"Le catalogue des personnages est momentanément indisponible."},
    en:{pickerTitle:"Change your character",pickerLead:"Choose another companion from the 58 New Gen characters.",pickerSaved:"Your character has been updated.",pickerUnavailable:"The character catalog is temporarily unavailable."},
    vi:{pickerTitle:"Đổi nhân vật",pickerLead:"Chọn bạn đồng hành khác trong số 58 nhân vật New Gen.",pickerSaved:"Nhân vật của bạn đã được cập nhật.",pickerUnavailable:"Danh mục nhân vật hiện không khả dụng."},
    "zh-CN":{pickerTitle:"更换角色",pickerLead:"从 58 个 New Gen 角色中选择新的伙伴。",pickerSaved:"角色已更新。",pickerUnavailable:"角色目录暂时无法使用。"},
    "zh-TW":{pickerTitle:"更換角色",pickerLead:"從 58 個 New Gen 角色中選擇新的夥伴。",pickerSaved:"角色已更新。",pickerUnavailable:"角色目錄暫時無法使用。"},
    ko:{pickerTitle:"캐릭터 변경",pickerLead:"58개의 New Gen 캐릭터 중 새로운 파트너를 선택하세요.",pickerSaved:"캐릭터가 업데이트되었습니다.",pickerUnavailable:"캐릭터 목록을 일시적으로 사용할 수 없습니다."},
    es:{pickerTitle:"Cambiar de personaje",pickerLead:"Elige otro compañero entre los 58 personajes New Gen.",pickerSaved:"Tu personaje se ha actualizado.",pickerUnavailable:"El catálogo de personajes no está disponible temporalmente."},
    it:{pickerTitle:"Cambia personaggio",pickerLead:"Scegli un altro compagno tra i 58 personaggi New Gen.",pickerSaved:"Il tuo personaggio è stato aggiornato.",pickerUnavailable:"Il catalogo dei personaggi non è momentaneamente disponibile."},
    ne:{pickerTitle:"पात्र परिवर्तन गर्नुहोस्",pickerLead:"४५ New Gen पात्रमध्ये अर्को साथी छान्नुहोस्।",pickerSaved:"तपाईंको पात्र अद्यावधिक भयो।",pickerUnavailable:"पात्र सूची अहिले उपलब्ध छैन।"},
    my:{pickerTitle:"ဇာတ်ကောင်ပြောင်းရန်",pickerLead:"New Gen ဇာတ်ကောင် ၄၅ ခုထဲမှ အဖော်အသစ်တစ်ဦးကို ရွေးပါ။",pickerSaved:"သင့်ဇာတ်ကောင်ကို အပ်ဒိတ်လုပ်ပြီးပါပြီ။",pickerUnavailable:"ဇာတ်ကောင်စာရင်းကို ယာယီအသုံးမပြုနိုင်ပါ။"},
    be:{pickerTitle:"Змяніць персанажа",pickerLead:"Выберы іншага партнёра сярод 58 персанажаў New Gen.",pickerSaved:"Твой персанаж абноўлены.",pickerUnavailable:"Каталог персанажаў часова недаступны."}
  };

  function locale() {
    const value = localStorage.getItem("shinkanzenN2Language") || "fr";
    return copy[value] ? value : "fr";
  }
  function applyLabels() {
    const text = copy[locale()];
    document.querySelectorAll("[data-avatar-setting]").forEach(node => {
      const key = node.dataset.avatarSetting;
      if (text[key]) node.textContent = text[key];
    });
    const picker = pickerCopy[locale()] || pickerCopy.fr;
    document.querySelectorAll("[data-avatar-picker]").forEach(node => {
      const key = node.dataset.avatarPicker;
      if (picker[key]) node.textContent = picker[key];
    });
  }
  function initialize() {
    const panel = document.getElementById("avatar-settings-card");
    if (!panel) return;
    applyLabels();
    document.getElementById("settings-language-select")?.addEventListener("change", applyLabels);
    window.addEventListener("kimatsu:language-changed", applyLabels);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initialize, { once: true });
  else initialize();
})();