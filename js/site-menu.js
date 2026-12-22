/* RNJoy Prep: the ☰ menu on the public pages (index.html, how-questions-are-made.html, the legal pages, learn/ and care-plans/).
 * Each page has only the button (.menu-btn in the header); the list is made here, so every page shows the same one.
 * - Labels and order were approved by Kwame, December 14, 2026.
 * - TikTok, Instagram and other in-app browsers can't open the app, so the three items that live only in the app (Question of the
 *   Day, Readiness Check, Survival Guide) are left out there. The rest work: on the landing page js/landing.js runs the 10
 *   questions and Patient #1 in its panels, and Start free / Log in open the sign-up / log-in form there (js/inapp.js). On the other
 *   pages the links go to the landing page, which then does the same (#menu-quiz, #menu-start...: see the end of this file).
 * - Counts (js/tally.js; the name only, bots skipped, ?nocount=1 respected): menu_open and one name per item, with _inapp in an
 *   app's browser. A menu tap never adds to the older button counts (landing_quiz_tap, landing_signup_tap, sheet_quiz_tap). */
"use strict";
(function(){
  var btn = document.querySelector('.menu-btn'); if (!btn) return;
  var ua = navigator.userAgent;
  var INAPP = !!(window.RNJOY_INAPP || /musical_ly|Bytedance|TikTok|trill_|Instagram|FBAN|FBAV|FB_IAB|Snapchat|LinkedInApp|Pinterest/i.test(ua));   /* the same check as js/landing.js */
  var LANDING = !!document.getElementById('hero-quiz'), HOME = LANDING ? '' : '/?landing';
  function count(name){
    if (typeof rnjoyCount !== 'function' || typeof rnjoyVisitSource !== 'function' || rnjoyVisitSource(ua, navigator.webdriver === true) === 'bot') return;
    rnjoyCount(name + (INAPP ? '_inapp' : ''));
  }
  if (/\/think-it-through\/(?:index\.html)?$/.test(location.pathname)) count('visit_think_page');   /* the public Think it through page opened */
  /* [count name, label, small note, link, only in the app] */
  var ITEMS = [
    ['menu_quiz', 'Try 10 free questions', 'no sign-up', INAPP && !LANDING ? '/?landing#menu-quiz' : '/app.html?quiz=medications'],
    ['menu_patient', 'Save this patient', '', LANDING ? '/app.html#crash-1' : '/?landing#menu-patient'],
    ['menu_cheats', 'Free cheat sheets', '', HOME + '#free-sheets'],
    ['menu_qotd', 'Question of the Day', '', '/app.html#question-of-the-day', true],
    ['menu_readiness', 'Readiness Check', '', '/app.html#readiness-check', true],
    ['menu_guide', 'Survival Guide', '', '/app.html#survival-guide', true],
    ['menu_pricing', 'Pricing', '', HOME + '#pricing'],
    ['menu_login', 'Log in', '', INAPP && !LANDING ? '/?landing#menu-login' : '/app.html?account=login']
  ];
  var panel = null, mark = 0;   /* mark: the menu's own history step, so the phone's back gesture closes it */

  function link(cls, id, label, note, href){
    var a = document.createElement('a');
    a.className = cls; a.href = href; a.setAttribute('data-menu', id);
    var t = document.createElement('span'); t.textContent = label; a.appendChild(t);
    if (note) { var s = document.createElement('small'); s.textContent = note; t.appendChild(document.createTextNode(' ')); t.appendChild(s); }
    return a;
  }
  function build(){
    panel = document.createElement('div');
    panel.className = 'site-menu'; panel.id = 'site-menu'; panel.hidden = true;
    panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-modal', 'true'); panel.setAttribute('aria-label', 'Menu');
    panel.innerHTML = '<div class="sm-bar"><div class="wrap"><span class="sm-title">Menu</span>' +
      '<button type="button" class="menu-btn sm-close" aria-label="Close menu"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6L18 18M18 6L6 18"/></svg></button></div></div>' +
      '<nav class="wrap sm-nav" aria-label="Site menu"><ul></ul></nav>';
    var nav = panel.querySelector('nav'), ul = panel.querySelector('ul');
    nav.insertBefore(link('btn btn-primary btn-block', 'menu_start', 'Start free', '', INAPP && !LANDING ? '/?landing#menu-start' : '/app.html?account=signup'), ul);
    ITEMS.forEach(function(x){
      if (x[4] && INAPP) return;
      var li = document.createElement('li'), a = link('sm-item', x[0], x[1], x[2], x[3]);
      if (x[0] === 'menu_quiz' && LANDING) { a.setAttribute('data-sheet-quiz', 'medications'); a.setAttribute('data-quiz-label', 'drug families and endings'); }   /* the same set as the main button */
      if (x[0] === 'menu_login') a.setAttribute('data-cta', 'login');
      li.appendChild(a); ul.appendChild(li);
    });
    document.body.appendChild(panel);
    panel.querySelector('.sm-close').addEventListener('click', function(){ close(); });
    window.addEventListener('popstate', function(){ if (!(history.state && history.state.rnjoyMenu === mark)) close('history'); });
    panel.addEventListener('click', function(ev){
      var a = ev.target.closest && ev.target.closest('a[data-menu]');
      if (!a) return;
      var id = a.getAttribute('data-menu');
      if (ev.isTrusted !== false) count(id);
      if (ev.metaKey || ev.ctrlKey || ev.shiftKey) return;   /* opened in a new tab: leave the menu as it is */
      close('item');
      if (id === 'menu_patient' && LANDING) { ev.preventDefault(); patient(); }
    });
    /* Tab stays inside the open menu */
    panel.addEventListener('keydown', function(ev){
      if (ev.key !== 'Tab') return;
      var f = panel.querySelectorAll('a[href],button'), first = f[0], last = f[f.length - 1];
      if (ev.shiftKey && document.activeElement === first) { ev.preventDefault(); last.focus(); }
      else if (!ev.shiftKey && document.activeElement === last) { ev.preventDefault(); first.focus(); }
    });
  }
  function open(){
    if (!panel) build();
    if (!panel.hidden) return;
    panel.hidden = false; panel.scrollTop = 0;
    document.documentElement.classList.add('menu-open');
    mark = Date.now();
    try { history.pushState(Object.assign({}, history.state, {rnjoyMenu:mark}), ''); } catch (err) {}
    btn.setAttribute('aria-expanded', 'true');
    panel.querySelector('.sm-close').focus();
    count('menu_open');
  }
  /* how: 'history' (the back gesture already took the step), 'item' (a menu item opens something else: the step stays for it,
     without the menu), or nothing (Close, Escape: one step back) */
  function close(how){
    if (!panel || panel.hidden) return;
    panel.hidden = true;
    var ours = history.state && history.state.rnjoyMenu === mark;
    if (ours && how === 'item') { try { var st = Object.assign({}, history.state); delete st.rnjoyMenu; history.replaceState(st, ''); } catch (err) {} }
    else if (ours && how !== 'history') { try { history.back(); } catch (err) {} }
    document.documentElement.classList.remove('menu-open');
    btn.setAttribute('aria-expanded', 'false');
    try { btn.focus({preventScroll:true}); } catch (err) { btn.focus(); }
  }
  btn.addEventListener('click', open);
  document.addEventListener('keydown', function(ev){
    if ((ev.key === 'Escape' || ev.key === 'Esc') && panel && !panel.hidden) { ev.stopImmediatePropagation(); close(); }
  }, true);

  /* "Save this patient" on the landing page: the same as tapping that button (its loading and error words show on it) */
  function patient(){
    if (typeof window.rnjoyCrashTry === 'function') { window.rnjoyCrashTry(); return; }   /* js/landing.js: Patient #1 in a panel */
    var b = document.getElementById('hero-crash'); if (!b) return;
    b.scrollIntoView({block:'center', behavior:'instant'});
    b.click();
  }
  /* the landing page, opened from this menu on another page: start what was tapped (already counted there) */
  if (LANDING && !window.RNJOY_LEAVING) {
    var go = /^#menu-(quiz|patient|start|login)$/.exec(location.hash);
    if (go) {
      try { history.replaceState(history.state, '', location.pathname + location.search); } catch (err) {}
      if (go[1] === 'patient') patient();
      else { build(); panel.querySelector('[data-menu="menu_' + go[1] + '"]').click(); }
    }
  }
})();
