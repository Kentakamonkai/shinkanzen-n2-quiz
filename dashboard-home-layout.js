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
      const label = course === '1' ? '中級1' : (locked ? '中級2 · code requis' : '中級2 · 解錠済み');
      button.setAttribute('aria-label', label);
      button.title = label;
    };
    updateCourseAccessLabel();
    if (course === '2' && window.MutationObserver) {
      new MutationObserver(updateCourseAccessLabel).observe(button, { attributes: true, attributeFilter: ['class'] });
    }
  });

  const openProfile = () => {
    if (typeof screen === 'function') screen('profile');
  };

  const avatar = document.getElementById('dashboard-avatar');
  if (avatar) {
    avatar.setAttribute('aria-label', 'Ouvrir la fiche personnage');
    avatar.setAttribute('title', 'Ouvrir la fiche personnage');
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
    honoraryTitle.setAttribute('aria-label', 'Ouvrir la fiche personnage');
    honoraryTitle.setAttribute('title', 'Ouvrir la fiche personnage');
    honoraryTitle.addEventListener('click', openProfile);
    honoraryTitle.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openProfile();
      }
    });
  }
})();