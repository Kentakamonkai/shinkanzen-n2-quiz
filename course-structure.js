(() => {
  'use strict';

  const ACCESS_KEY = '0705';
  const SESSION_KEY = 'chukyu2-unlocked';
  const dashboard = document.getElementById('screen-dashboard');
  if (!dashboard || dashboard.dataset.courseStructureReady === 'true') return;
  dashboard.dataset.courseStructureReady = 'true';

  let unlocked = false;
  try { unlocked = sessionStorage.getItem(SESSION_KEY) === '1'; } catch (_) {}

  const nav = document.createElement('section');
  nav.className = 'course-switcher';
  nav.setAttribute('aria-label', 'コース選択');
  nav.innerHTML = `
    <div class="course-switcher-heading">
      <span class="course-switcher-kicker">COURSE SELECT</span>
      <strong>学習コース</strong>
    </div>
    <div class="course-switcher-options">
      <button type="button" class="course-option is-active" data-course="1" aria-pressed="true">
        <span class="course-option-number">01</span>
        <span class="course-option-copy"><strong>中級１</strong><small>現在の学期 · CURRENT</small></span>
        <span class="course-option-state">学習する →</span>
      </button>
      <button type="button" class="course-option course-option-locked" data-course="2" aria-pressed="false">
        <span class="course-option-number">02</span>
        <span class="course-option-copy"><strong>中級2</strong><small>次の学期 · NEXT SEMESTER</small></span>
        <span class="course-option-state" data-course-lock-label>🔒 コードで解錠</span>
      </button>
    </div>`;
  const playerCard = dashboard.querySelector(".player-summary-card");
  if (playerCard) dashboard.insertBefore(nav, playerCard); else dashboard.prepend(nav);

  const existingSections = [...dashboard.children].filter(el => el !== nav && el !== playerCard);
  const placeholder = document.createElement('section');
  placeholder.className = 'course-coming-soon hidden';
  placeholder.innerHTML = `
    <div class="course-coming-card">
      <span class="course-coming-mark">02</span>
      <p class="course-switcher-kicker">NEXT SEMESTER · 2027</p>
      <h1>中級2</h1>
      <p class="course-coming-lead">次の学期の学習スペース</p>
      <div class="course-coming-divider"></div>
      <p>このコースは現在準備中です。</p>
      <p class="course-coming-detail">2027年1月から、教材・科目・問題・学習機能を一緒に作っていきます。</p>
      <button type="button" class="secondary-btn" data-course-back>中級１に戻る</button>
    </div>`;
  if (playerCard) playerCard.after(placeholder); else dashboard.append(placeholder);

  const modal = document.createElement('div');
  modal.className = 'course-code-overlay hidden';
  modal.innerHTML = `
    <form class="course-code-dialog" novalidate>
      <button class="course-code-close" type="button" aria-label="閉じる">×</button>
      <span class="course-coming-mark">02</span>
      <p class="course-switcher-kicker">RESTRICTED ACCESS</p>
      <h2>中級2</h2>
      <p>このコースに入るにはアクセスコードが必要です。</p>
      <label for="course-access-code">アクセスコード</label>
      <input id="course-access-code" type="password" inputmode="numeric" autocomplete="off" maxlength="4" pattern="[0-9]{4}" placeholder="••••" required>
      <p class="course-code-error" role="alert" aria-live="polite"></p>
      <button class="primary-btn" type="submit">解錠する →</button>
    </form>`;
  document.body.appendChild(modal);

  const lockLabel = nav.querySelector('[data-course-lock-label]');
  const secondButton = nav.querySelector('[data-course="2"]');
  const firstButton = nav.querySelector('[data-course="1"]');
  const input = modal.querySelector('#course-access-code');
  const error = modal.querySelector('.course-code-error');

  function setUnlocked(value) {
    unlocked = value;
    secondButton.classList.toggle('course-option-locked', !value);
    lockLabel.textContent = value ? '✓ 解錠済み' : '🔒 コードで解錠';
  }
  setUnlocked(unlocked);

  function showCourse(course) {
    const second = course === '2';
    existingSections.forEach(el => el.classList.toggle('hidden', second));
    placeholder.classList.toggle('hidden', !second);
    firstButton.classList.toggle('is-active', !second);
    secondButton.classList.toggle('is-active', second);
    firstButton.setAttribute('aria-pressed', String(!second));
    secondButton.setAttribute('aria-pressed', String(second));
    if (second) dashboard.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function openCodeDialog() {
    error.textContent = '';
    input.value = '';
    modal.classList.remove('hidden');
    window.setTimeout(() => input.focus(), 30);
  }
  function closeCodeDialog() { modal.classList.add('hidden'); }

  firstButton.addEventListener('click', () => showCourse('1'));
  secondButton.addEventListener('click', () => {
    if (unlocked) showCourse('2');
    else openCodeDialog();
  });
  placeholder.querySelector('[data-course-back]').addEventListener('click', () => showCourse('1'));
  modal.querySelector('.course-code-close').addEventListener('click', closeCodeDialog);
  modal.addEventListener('click', event => { if (event.target === modal) closeCodeDialog(); });
  modal.querySelector('form').addEventListener('submit', event => {
    event.preventDefault();
    if (input.value.trim() !== ACCESS_KEY) {
      error.textContent = 'コードが正しくありません。もう一度入力してください。';
      input.select();
      return;
    }
    try { sessionStorage.setItem(SESSION_KEY, '1'); } catch (_) {}
    setUnlocked(true);
    closeCodeDialog();
    showCourse('2');
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !modal.classList.contains('hidden')) closeCodeDialog();
  });
})();
