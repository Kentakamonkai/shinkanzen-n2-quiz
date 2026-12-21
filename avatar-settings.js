(() => {
  "use strict";
  const keys = ["visible", "dialogue"];
  const copy = {
    fr: {title:"Compagnon de révision", lead:"Personnalise la présence de ton avatar.", visible:"Afficher mon compagnon", visibleHint:"Montre ou masque l’avatar pendant la révision.", dialogue:"Afficher les bulles", dialogueHint:"Autorise ou masque ses messages pendant les exercices.", saved:"Préférences enregistrées."},
    en: {title:"Study companion", lead:"Customize your avatar’s presence.", visible:"Show my companion", visibleHint:"Show or hide the avatar while studying.", dialogue:"Show dialogue bubbles", dialogueHint:"Show or hide its messages during exercises.", saved:"Preferences saved."},
    vi: {title:"Bạn đồng hành học tập", lead:"Tùy chỉnh sự hiện diện của nhân vật.", visible:"Hiển thị bạn đồng hành", visibleHint:"Hiện hoặc ẩn nhân vật khi ôn tập.", dialogue:"Hiển thị bong bóng thoại", dialogueHint:"Bật hoặc tắt lời nhắn trong lúc làm bài.", saved:"Đã lưu tùy chọn."},
    "zh-CN": {title:"学习伙伴", lead:"自定义角色的显示方式。", visible:"显示我的伙伴", visibleHint:"学习时显示或隐藏角色。", dialogue:"显示对话气泡", dialogueHint:"显示或隐藏练习时的提示语。", saved:"设置已保存。"},
    "zh-TW": {title:"學習夥伴", lead:"自訂角色的顯示方式。", visible:"顯示我的夥伴", visibleHint:"複習時顯示或隱藏角色。", dialogue:"顯示對話泡泡", dialogueHint:"顯示或隱藏練習時的訊息。", saved:"設定已儲存。"},
    ko: {title:"학습 파트너", lead:"아바타 표시 방식을 설정하세요.", visible:"파트너 표시", visibleHint:"학습 중 아바타를 표시하거나 숨깁니다.", dialogue:"말풍선 표시", dialogueHint:"문제 풀이 중 메시지를 표시하거나 숨깁니다.", saved:"설정이 저장되었습니다."},
    es: {title:"Compañero de estudio", lead:"Personaliza la presencia de tu avatar.", visible:"Mostrar mi compañero", visibleHint:"Muestra u oculta el avatar al estudiar.", dialogue:"Mostrar bocadillos", dialogueHint:"Muestra u oculta sus mensajes durante los ejercicios.", saved:"Preferencias guardadas."},
    it: {title:"Compagno di studio", lead:"Personalizza la presenza del tuo avatar.", visible:"Mostra il mio compagno", visibleHint:"Mostra o nasconde l’avatar durante lo studio.", dialogue:"Mostra i fumetti", dialogueHint:"Mostra o nasconde i suoi messaggi durante gli esercizi.", saved:"Preferenze salvate."},
    ne: {title:"अध्ययन साथी", lead:"आफ्नो अवतारको उपस्थिति मिलाउनुहोस्।", visible:"मेरो साथी देखाउनुहोस्", visibleHint:"अध्ययन गर्दा अवतार देखाउनुहोस् वा लुकाउनुहोस्।", dialogue:"संवादका बुलबुले देखाउनुहोस्", dialogueHint:"अभ्यास गर्दा सन्देश देखाउनुहोस् वा लुकाउनुहोस्।", saved:"सेटिङ सुरक्षित भयो।"},
    my: {title:"လေ့လာရေးအဖော်", lead:"သင့်ကိုယ်ပွား၏ ပြသမှုကို စိတ်ကြိုက်ပြင်ပါ။", visible:"အဖော်ကို ပြသရန်", visibleHint:"လေ့လာနေစဉ် ကိုယ်ပွားကို ပြသရန် သို့မဟုတ် ဖျောက်ရန်။", dialogue:"စကားပြောပူဖောင်းများ ပြရန်", dialogueHint:"လေ့ကျင့်ခန်းများအတွင်း စာတိုများကို ပြရန် သို့မဟုတ် ဖျောက်ရန်။", saved:"ဆက်တင်များကို သိမ်းပြီးပါပြီ။"},
    be: {title:"Партнёр для вучобы", lead:"Наладзьце паказ свайго аватара.", visible:"Паказваць майго партнёра", visibleHint:"Паказваць або хаваць аватар падчас вучобы.", dialogue:"Паказваць аблокі паведамленняў", dialogueHint:"Паказваць або хаваць паведамленні падчас практыкаванняў.", saved:"Налады захаваны."}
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
  }
  function initialize() {
    const panel = document.getElementById("avatar-settings-card");
    if (!panel) return;
    keys.forEach(key => {
      const input = document.getElementById(`avatar-setting-${key}`);
      if (!input) return;
      const saved = localStorage.getItem(`kimatsu-avatar-${key}-v1`);
      input.checked = saved === null ? true : saved === "true";
      input.addEventListener("change", () => {
        localStorage.setItem(`kimatsu-avatar-${key}-v1`, String(input.checked));
        window.dispatchEvent(new CustomEvent("kimatsu:avatar-settings-changed"));
        const status = document.getElementById("avatar-settings-status");
        if (status) status.textContent = copy[locale()].saved;
      });
    });
    applyLabels();
    document.getElementById("settings-language-select")?.addEventListener("change", applyLabels);
    window.addEventListener("kimatsu:language-changed", applyLabels);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initialize, { once: true });
  else initialize();
})();