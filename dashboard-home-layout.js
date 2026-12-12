(() => {
  'use strict';

  const dashboard = document.getElementById('screen-dashboard');
  if (!dashboard) return;

  // Keep the existing course access logic and button listeners, but reduce the
  // visible selector to two clear course labels.
  const courseButtons = dashboard.querySelectorAll('.course-switcher [data-course]');
  courseButtons.forEach(button => {
    const course = button.dataset.course;
    button.textContent = course === '1' ? '中級1' : '中級2';
    const updateCourseAccessLabel = () => {
      const locked = course === '2' && button.classList.contains('course-option-locked');
      const label = course === '1' ? '中級1' : (locked ? '中級2・コードが必要' : '中級2・解錠済み');
      button.setAttribute('aria-label', label);
      button.title = label;
    };
    updateCourseAccessLabel();
    if (course === '2' && window.MutationObserver) {
      new MutationObserver(updateCourseAccessLabel).observe(button, { attributes: true, attributeFilter: ['class'] });
    }
  });

  const profileLabels = {
    fr: 'Ouvrir la fiche personnage',
    en: 'Open character profile',
    vi: 'Mở hồ sơ nhân vật',
    'zh-CN': '打开角色资料',
    'zh-TW': '開啟角色資料',
    ko: '캐릭터 프로필 열기',
    es: 'Abrir perfil del personaje',
    it: 'Apri il profilo del personaggio',
    ne: 'खेलाडीको प्रोफाइल खोल्नुहोस्',
    my: 'ဇာတ်ကောင်ပရိုဖိုင်ကို ဖွင့်ပါ',
    be: 'Адкрыць профіль персанажа'
  };
  let currentLanguage = document.getElementById('language-select')?.value || document.getElementById('settings-language-select')?.value || 'fr';
  const profileLabel = () => profileLabels[currentLanguage] || profileLabels.fr;
  const updateProfileLabels = () => {
    const label = profileLabel();
    [document.getElementById('dashboard-avatar'), document.getElementById('dashboard-honorary-title')].forEach(element => {
      if (!element) return;
      element.setAttribute('aria-label', label);
      element.setAttribute('title', label);
    });
  };
  const openProfile = () => {
    if (typeof screen === 'function') screen('profile');
  };

  const avatar = document.getElementById('dashboard-avatar');
  if (avatar) {
    avatar.setAttribute('aria-label', profileLabel());
    avatar.setAttribute('title', profileLabel());
    avatar.addEventListener('click', openProfile);
    avatar.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openProfile();
      }
    });
  }

  const honoraryTitle = document.getElementById('dashboard-honorary-title');
  if (honoraryTitle) {
    honoraryTitle.classList.add('dashboard-profile-trigger');
    honoraryTitle.setAttribute('role', 'button');
    honoraryTitle.setAttribute('tabindex', '0');
    honoraryTitle.setAttribute('aria-label', profileLabel());
    honoraryTitle.setAttribute('title', profileLabel());
    honoraryTitle.addEventListener('click', openProfile);
    honoraryTitle.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openProfile();
      }
    });
  }
  ['language-select', 'settings-language-select'].forEach(id => {
    document.getElementById(id)?.addEventListener('change', event => {
      currentLanguage = event.target.value || currentLanguage;
      updateProfileLabels();
    });
  });
})();