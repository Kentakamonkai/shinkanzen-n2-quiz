(() => {
  'use strict';
  const dashboard = document.getElementById('screen-dashboard');
  window.KIMATSU_ACTIVE_COURSE = localStorage.getItem('kimatsu-active-course') === '2' ? '2' : '1';
  if (!dashboard || dashboard.dataset.courseStructureReady === 'true') return;
  dashboard.dataset.courseStructureReady = 'true';

  const makeSwitch = () => {
    const nav = document.createElement('nav');
    nav.className = 'course-switcher';
    nav.setAttribute('aria-label', 'コース選択');
    nav.innerHTML = `<div class="course-switcher-heading"><span class="course-switcher-kicker">COURSE SELECT</span><strong>学習コース</strong></div><div class="course-switcher-options"><button type="button" class="course-option is-active" data-course="1" aria-pressed="true">中級1</button><button type="button" class="course-option" data-course="2" aria-pressed="false">中級2</button></div>`;
    return nav;
  };

  const firstSwitch = makeSwitch();
  const playerCard = dashboard.querySelector('.player-summary-card');
  if (playerCard) dashboard.insertBefore(firstSwitch, playerCard);
  else dashboard.prepend(firstSwitch);

  const secondScreen = document.createElement('section');
  secondScreen.id = 'screen-dashboard-chuukyu2';
  secondScreen.className = 'screen dashboard-screen dashboard-screen--chuukyu2';
  secondScreen.setAttribute('aria-label', '中級2 ホーム');

  const header = document.createElement('header');
  header.className = 'chuukyu2-home-header';
  header.innerHTML = '<div class="chuukyu2-home-heading"><p class="course-switcher-kicker">AKAMONKAI · STUDY SPACE 02</p><h1>中級2</h1><p>中級2の学習スペース</p></div>';
  const secondSwitch = makeSwitch();
  secondSwitch.classList.add('course-switcher--inside-page');
  header.append(secondSwitch);
  secondScreen.append(header);

  const originals = [...dashboard.children].filter(el => el !== firstSwitch);
  originals.forEach(source => {
    const clone = source.cloneNode(true);
    const idMap = new Map();
    if (clone.id) { idMap.set(clone.id, 'chuukyu2-' + clone.id); clone.id = idMap.get(source.id); }
    clone.querySelectorAll('[id]').forEach(el => {
      const oldId = el.id;
      const newId = 'chuukyu2-' + oldId;
      idMap.set(oldId, newId);
      el.id = newId;
    });
    [clone, ...clone.querySelectorAll('*')].forEach(el => {
      ['for','aria-labelledby','aria-describedby','aria-controls','aria-owns'].forEach(attr => {
        const value = el.getAttribute(attr);
        if (value) el.setAttribute(attr, value.split(/\\s+/).map(id => idMap.get(id) || ('chuukyu2-' + id)).join(' '));
      });
      const href = el.getAttribute('href');
      if (href && href.startsWith('#')) el.setAttribute('href', '#chuukyu2-' + href.slice(1));
    });
    clone.querySelectorAll('button,input,select,textarea').forEach(control => {
      const originalId = control.id.replace(/^chuukyu2-/, '');
      if (['dashboard-progress-btn','dashboard-sessions-btn','dashboard-mistakes-btn'].includes(originalId)) {
        control.disabled = false;
        control.removeAttribute('aria-disabled');
        control.title = '中級2のデータと統計';
        control.addEventListener('click', event => {
          event.preventDefault();
          event.stopPropagation();
          window.KIMATSU_ACTIVE_COURSE = '2';
          localStorage.setItem('kimatsu-active-course', '2');
          document.getElementById(originalId)?.click();
        });
      } else {
        control.disabled = true;
        control.setAttribute('aria-disabled', 'true');
        if (control.tagName === 'BUTTON') control.title = '中級2の cours et tests seront raccordés ultérieurement';
      }
    });
    clone.classList.add('chuukyu2-home-copy');
    secondScreen.append(clone);
  });

  const footer = document.createElement('div');
  footer.className = 'chuukyu2-home-footer';
  footer.innerHTML = '<button type="button" class="secondary-btn" data-course-back>← 中級1に戻る</button>';
  secondScreen.append(footer);
  dashboard.after(secondScreen);

  function selectCourse(course) {
    [firstSwitch, secondSwitch].forEach(nav => nav.querySelectorAll('[data-course]').forEach(button => {
      const active = button.dataset.course === course;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    }));
  }
  function showCourse(course) {
    window.KIMATSU_ACTIVE_COURSE = course === '2' ? '2' : '1';
    localStorage.setItem('kimatsu-active-course', window.KIMATSU_ACTIVE_COURSE);
    selectCourse(course);
    if (typeof screen === 'function') screen(course === '2' ? 'dashboard-chuukyu2' : 'dashboard');
    else {
      document.querySelectorAll('.screen').forEach(el => el.classList.remove('active'));
      (course === '2' ? secondScreen : dashboard).classList.add('active');
      window.scrollTo({top:0,behavior:'smooth'});
    }
  }
  [firstSwitch, secondSwitch].forEach(nav => nav.addEventListener('click', event => {
    const button = event.target.closest('[data-course]');
    if (button) showCourse(button.dataset.course);
  }));
  footer.querySelector('[data-course-back]').addEventListener('click', () => showCourse('1'));
})();