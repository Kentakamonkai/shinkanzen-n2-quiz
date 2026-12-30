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
  secondScreen.className = 'screen dashboard-screen dashboard-screen--shared dashboard-screen--chuukyu2';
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
    if (clone.id === 'chuukyu2-mini-game-dialog') return;
    clone.querySelectorAll('#chuukyu2-mini-game-dialog').forEach(dialog => dialog.remove());
    clone.querySelectorAll('button,input,select,textarea').forEach(control => {
      const originalId = control.id.replace(/^chuukyu2-/, '');
      if (['dashboard-progress-btn','dashboard-sessions-btn','dashboard-mistakes-btn'].includes(originalId)) {
        control.disabled = false;
        control.removeAttribute('aria-disabled');
        control.title = '中級2のデータと統計';
        const destination = {
          'dashboard-progress-btn': 'progress',
          'dashboard-sessions-btn': 'sessions',
          'dashboard-mistakes-btn': 'mistakes'
        }[originalId];
        control.addEventListener('click', event => {
          event.preventDefault();
          event.stopPropagation();
          window.KIMATSU_ACTIVE_COURSE = '2';
          localStorage.setItem('kimatsu-active-course', '2');
          if (typeof screen === 'function') screen(destination);
        });
      } else if ([
        'dashboard-courses-btn','dashboard-tests-btn','random-all-start'
      ].includes(originalId)) {
        control.disabled = false;
        control.removeAttribute('aria-disabled');
        control.addEventListener('click', event => {
          event.preventDefault();
          event.stopPropagation();
          window.KIMATSU_ACTIVE_COURSE = '2';
          localStorage.setItem('kimatsu-active-course', '2');
          document.getElementById(originalId)?.click();
        });
      } else if (control.hasAttribute('data-random-count') || control.matches('.game-card[data-mode]')) {
        control.disabled = false;
        control.removeAttribute('aria-disabled');
      } else {
        control.disabled = true;
        control.setAttribute('aria-disabled', 'true');
        if (control.tagName === 'BUTTON') control.title = 'この機能は中級2ではまだ利用できません';
      }
    });
    clone.classList.add('chuukyu2-home-copy');
    secondScreen.append(clone);
  });

  // Keep one shared arcade dialog outside both dashboards so it can open above
  // the active course screen without duplicate IDs or hidden ancestors.
  const arcadeDialog = dashboard.querySelector('#mini-game-dialog');
  if (arcadeDialog) document.body.append(arcadeDialog);

  secondScreen.addEventListener('click', event => {
    const game = event.target.closest('.game-card[data-mode]');
    if (game) {
      event.preventDefault();
      event.stopPropagation();
      window.KIMATSU_ACTIVE_COURSE = '2';
      localStorage.setItem('kimatsu-active-course', '2');
      if (typeof window.KIMATSU_OPEN_MINI_GAME_DIALOG === "function") {
        window.KIMATSU_OPEN_MINI_GAME_DIALOG(game.dataset.mode);
      } else {
        dashboard.querySelector('.game-card[data-mode="' + game.dataset.mode + '"]')?.click();
      }
      return;
    }
    const count = event.target.closest('[data-random-count]');
    if (count) {
      event.preventDefault();
      event.stopPropagation();
      const value = count.dataset.randomCount;
      dashboard.querySelector('[data-random-count="' + value + '"]')?.click();
      secondScreen.querySelectorAll('[data-random-count]').forEach(button => {
        const selected = button.dataset.randomCount === value;
        button.classList.toggle('is-selected', selected);
        button.setAttribute('aria-pressed', String(selected));
      });
    }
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
  function syncPlayerSummary() {
    const source = dashboard.querySelector('.player-summary-card');
    const target = secondScreen.querySelector('.player-summary-card');
    if (!source || !target) return;
    source.querySelectorAll('[id]').forEach(node => {
      // Keep cloned shortcut-button markup intact. Replacing a button's
      // textContent removes its nested Gemini artwork and label elements.
      if (node.matches('.player-card-actions .profile-detail-btn')) return;
      const copy = target.querySelector('#chuukyu2-' + node.id);
      if (!copy) return;
      if (node.id === 'dashboard-avatar' || node.id === 'dashboard-badge-pin') {
        copy.innerHTML = node.innerHTML;
        copy.className = node.className;
        copy.setAttribute('style', node.getAttribute('style') || '');
        if (node.id === 'dashboard-avatar') {
          // Cloning innerHTML copies the canvas element but not its bitmap.
          // Re-run the New Gen renderer in the 中級2 host to paint its own canvas.
          window.NewGenAvatarRuntime?.hydrate?.(copy);
        }
      } else {
        copy.textContent = node.textContent;
        if (node.hasAttribute('hidden')) copy.setAttribute('hidden', '');
        else copy.removeAttribute('hidden');
        if (node.id === 'dashboard-xp-fill') copy.style.width = node.style.width;
      }
    });
  }
  // The avatar renderer can finish asynchronously after 中級2 has been cloned.
  // Mirror later source-avatar updates so the 中級2 medallion never stays empty.
  const sourceAvatar = dashboard.querySelector('#dashboard-avatar');
  if (sourceAvatar && typeof MutationObserver !== 'undefined') {
    const avatarObserver = new MutationObserver(() => {
      const targetAvatar = secondScreen.querySelector('#chuukyu2-dashboard-avatar');
      if (!targetAvatar) return;
      if (targetAvatar.innerHTML !== sourceAvatar.innerHTML) {
        targetAvatar.innerHTML = sourceAvatar.innerHTML;
      }
      targetAvatar.className = sourceAvatar.className;
      targetAvatar.setAttribute('style', sourceAvatar.getAttribute('style') || '');
      targetAvatar.setAttribute('aria-label', sourceAvatar.getAttribute('aria-label') || 'Player avatar');
      // Canvas pixels are not preserved by innerHTML copying; render the avatar
      // independently inside 中級2 after every source-avatar update.
      window.NewGenAvatarRuntime?.hydrate?.(targetAvatar);
    });
    avatarObserver.observe(sourceAvatar, {
      childList: true,
      subtree: true,
      attributes: true,
      characterData: true
    });
  }

  function showCourse(course) {
    window.KIMATSU_ACTIVE_COURSE = course === '2' ? '2' : '1';
    localStorage.setItem('kimatsu-active-course', window.KIMATSU_ACTIVE_COURSE);
    selectCourse(course);
    if (course === '2') syncPlayerSummary();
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
  if (window.KIMATSU_ACTIVE_COURSE === '2') {
    showCourse('2');
  } else {
    selectCourse('1');
  }

  // The main application and the dynamically-created course dashboard are
  // initialized by separate classic scripts. A later startup render can
  // reactivate the default dashboard after this module has restored 中級2.
  // Observe only screen activation; redirect a late 中級1 dashboard render
  // back to the persisted 中級2 dashboard without changing the saved choice.
  const courseRestoreObserver = new MutationObserver(() => {
    if (
      localStorage.getItem('kimatsu-active-course') === '2' &&
      dashboard.classList.contains('active')
    ) {
      showCourse('2');
    }
  });
  courseRestoreObserver.observe(document.documentElement, {
    subtree: true,
    attributes: true,
    attributeFilter: ['class']
  });
  window.addEventListener('pageshow', () => {
    if (localStorage.getItem('kimatsu-active-course') === '2') showCourse('2');
  });
})();