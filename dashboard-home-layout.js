(() => {
  'use strict';

  const dashboard = document.getElementById('screen-dashboard');
  if (!dashboard) return;
  const dashboards = [dashboard, document.getElementById('screen-dashboard-chuukyu2')].filter(Boolean);
  const scopedId = (screen, id) => screen.id === 'screen-dashboard' ? id : 'chuukyu2-' + id;

  // Keep the existing course access logic and button listeners, but reduce the
  // visible selector to two clear course labels.
  const courseButtons = dashboards.flatMap(screen => [...screen.querySelectorAll('.course-switcher [data-course]')]);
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

  const revisionCaptions = {
    fr: ['Révise les cours', 'Entraînement aux examens'],
    en: ['Review lessons', 'Exam practice'],
    vi: ['Ôn tập bài học', 'Luyện thi'],
    'zh-CN': ['复习课程', '考试练习'],
    'zh-TW': ['複習課程', '考試練習'],
    ko: ['수업 복습', '시험 연습'],
    es: ['Repasa las lecciones', 'Práctica de exámenes'],
    it: ['Ripassa le lezioni', 'Esercitati per gli esami'],
    ne: ['पाठहरू दोहोर्‍याउनुहोस्', 'परीक्षा अभ्यास'],
    my: ['သင်ခန်းစာများ ပြန်လည်လေ့လာပါ', 'စာမေးပွဲ လေ့ကျင့်ခန်း'],
    be: ['Паўтарыць урокі', 'Падрыхтоўка да экзаменаў']
  };
  const updateRevisionCaptions = () => {
    const captions = revisionCaptions[currentLanguage] || revisionCaptions.fr;
    dashboards.forEach(screen => {
      const courses = screen.querySelector('#' + scopedId(screen, 'main-revision-courses-caption'));
      const tests = screen.querySelector('#' + scopedId(screen, 'main-revision-tests-caption'));
      if (courses) courses.textContent = captions[0];
      if (tests) tests.textContent = captions[1];
    });
  };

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
  let currentLanguage = window.getAppLanguage?.() || document.getElementById('language-select')?.value || document.getElementById('settings-language-select')?.value || 'fr';
  const profileLabel = () => profileLabels[currentLanguage] || profileLabels.fr;
  updateRevisionCaptions();
  const updateProfileLabels = () => {
    const label = profileLabel();
    dashboards.forEach(screen => {
      const element = screen.querySelector('#' + scopedId(screen, 'dashboard-honorary-title'));
      if (!element) return;
      element.setAttribute('aria-label', label);
      element.setAttribute('title', label);
    });
  };
  const openProfile = () => {
    if (typeof screen === 'function') screen('profile');
  };

  dashboards.forEach(screen => {
    const honoraryTitle = screen.querySelector('#' + scopedId(screen, 'dashboard-honorary-title'));
    if (!honoraryTitle || honoraryTitle.dataset.profileTriggerReady === 'true') return;
    honoraryTitle.dataset.profileTriggerReady = 'true';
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
  });
  ['language-select', 'settings-language-select'].forEach(id => {
    document.getElementById(id)?.addEventListener('change', event => {
      currentLanguage = event.target.value || currentLanguage;
      updateProfileLabels();
      updateRevisionCaptions();
      updatePlayerShortcutCaptions();
    });
  });
  // Keep these captions synchronized when the app language is changed from settings.
  if (typeof window.setAppLanguage === 'function' && !window.setAppLanguage.__revisionCaptionWrapped) {
    const setAppLanguage = window.setAppLanguage;
    const localizedSetAppLanguage = function (code) {
      const result = setAppLanguage(code);
      if (result) {
        currentLanguage = code;
        updateProfileLabels();
        updateRevisionCaptions();
        updatePlayerShortcutCaptions();
      }
      return result;
    };
    localizedSetAppLanguage.__revisionCaptionWrapped = true;
    window.setAppLanguage = localizedSetAppLanguage;
  }


  // Brief, localized captions teach the three icon-only player shortcuts on entry.
  const playerShortcutCaptions = {
    fr: ['Stats', 'Sessions', 'Erreurs'],
    en: ['Stats', 'Sessions', 'Errors'],
    vi: ['Thống kê', 'Phiên học', 'Lỗi'],
    'zh-CN': ['统计', '学习记录', '错题'],
    'zh-TW': ['統計', '學習紀錄', '錯題'],
    ko: ['통계', '학습 기록', '오답'],
    es: ['Estadísticas', 'Sesiones', 'Errores'],
    it: ['Statistiche', 'Sessioni', 'Errori'],
    ne: ['तथ्याङ्क', 'सत्रहरू', 'गल्तीहरू'],
    my: ['စာရင်းအင်း', 'လေ့လာမှုများ', 'အမှားများ'],
    be: ['Статыстыка', 'Сесіі', 'Памылкі']
  };
  const playerShortcutIds = [
    'dashboard-progress-btn',
    'dashboard-sessions-btn',
    'dashboard-mistakes-btn'
  ];
  const updatePlayerShortcutCaptions = () => {
    const captions = playerShortcutCaptions[currentLanguage] || playerShortcutCaptions.fr;
    dashboards.forEach(screen => {
      playerShortcutIds.forEach((id, index) => {
        const button = screen.querySelector('#' + scopedId(screen, id));
        if (!button) return;
        let wrapper = button.closest('.player-shortcut-item');
        if (!wrapper) {
          wrapper = document.createElement('div');
          wrapper.className = 'player-shortcut-item';
          button.parentNode.insertBefore(wrapper, button);
          wrapper.appendChild(button);
        }
        let caption = wrapper.querySelector('.player-shortcut-hint');
        if (!caption) {
          caption = document.createElement('span');
          caption.className = 'player-shortcut-hint';
          caption.setAttribute('aria-hidden', 'true');
          wrapper.appendChild(caption);
        }
        caption.textContent = captions[index];
      });
    });
  };

  updatePlayerShortcutCaptions();
  if (window.MutationObserver) {
    dashboards.forEach(screen => {
      new MutationObserver(() => {
        if (screen.classList.contains('active')) updatePlayerShortcutCaptions();
      }).observe(screen, { attributes: true, attributeFilter: ['class'] });
    });
  }

})();