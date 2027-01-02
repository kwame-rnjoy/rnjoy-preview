"use strict";
(function(){
  var q = new URLSearchParams(location.search), id = q.get('id') || '';
  var inApp = /musical_ly|Bytedance|TikTok|trill_|Instagram|FBAN|FBAV|FB_IAB|Snapchat|LinkedInApp|Pinterest/i.test(navigator.userAgent);
  var quizKey = /^[a-z0-9-]+$/i.test(q.get('quiz') || '') ? q.get('quiz') : '';
  if (quizKey && !inApp) { location.replace('app.html?quiz=' + encodeURIComponent(quizKey)); return; }
  var sheets = RNJOY.CHEAT_SHEETS || [];
  var s = sheets.filter(function(x){ return x.id === id; })[0];
  var guide = !s ? (RNJOY.SURVIVAL_GUIDES || []).filter(function(x){ return x.id === id; })[0] : null;
  var plan = q.get('plan') ? planSheet() : null;
  var main = document.getElementById('cp-sheet');
  var back = document.getElementById('cp-back'), btn = document.getElementById('cp-print'), help = document.getElementById('cp-help');
  var sent = '';
  try { sent = sessionStorage.getItem('rnjoy.cheatPrint') || ''; } catch (err) {}
  back.addEventListener('click', function(ev){
    try { if (q.get('plan')) sessionStorage.setItem('rnjoy.planBack', String(Date.now())); else if (s) sessionStorage.setItem('rnjoy.cheatBack', JSON.stringify({id:s.id, t:Date.now()})); } catch (err) {}
    if (document.referrer && new URL(document.referrer).origin === location.origin && history.length > 1) { ev.preventDefault(); history.back(); }
  });
  if (s && s.$p && sent === s.id) { try { var whole = JSON.parse(sessionStorage.getItem('rnjoy.cheatPrintSheet') || 'null'); if (whole && whole.id === s.id && !whole.$p) s = whole; else sent = ''; } catch (err) { sent = ''; } }
  if (guide) s = guide;
  if (q.get('plan') && !plan) {
    main.innerHTML = '<div class="cp-msg"><h1>Open your plan in the app first</h1><p>Go to Me › My Study Plan in RNJoy Prep and tap “Save or print my plan”.</p></div>';
    return;
  }
  if (plan) s = plan;
  if (!s || s.$p && sent !== s.id || !(guide || plan || cheatFreeByRule(sheets, s.id) || sent === s.id)) {
    main.innerHTML = '<div class="cp-msg"><h1>' + (s ? 'This cheat sheet is Premium' : 'Cheat sheet not found') + '</h1><p>' +
      (s ? 'Open it from Study › Cheat Sheets in RNJoy Prep.' : 'Go back to Study › Cheat Sheets in RNJoy Prep and pick a sheet.') + '</p></div>';
    return;
  }
  document.title = 'RNJoy Prep - ' + s.title;
  main.innerHTML = plan ? planSheetHTML(s) : guide ? guideHTML(s) : cheatSheetWithTry(s);
  if (typeof cheatVisWatch === 'function') cheatVisWatch(main);
  main.addEventListener('click', function(ev){
    var a = ev.target.closest && ev.target.closest('[data-sheet-quiz]');
    if (!a) return;
    var key = a.getAttribute('data-sheet-quiz');
    if (!inApp) { if (typeof rnjoyCount === 'function') rnjoyCount('sheet_quiz_tap'); return; }
    ev.preventDefault();
    if (typeof rnjoyCount === 'function') rnjoyCount('sheet_quiz_tap_inapp');
    showInAppMsg('try 10 free questions on ' + ((cheatQuizByKey(key) || {}).label || 'this topic'));
  });
  btn.hidden = false; help.hidden = false;
  var samsung = /SamsungBrowser/i.test(navigator.userAgent);
  if (samsung) { document.getElementById('cp-samsung').hidden = false; btn.classList.add('cp-print-big'); }
  if (inApp) { document.getElementById('cp-inapp').hidden = false; btn.hidden = true; help.hidden = true; }
  if (!plan && typeof rnjoyCount === 'function') { rnjoyCount('cheat_open'); if (inApp) rnjoyCount('cheat_open_inapp'); }
  function fitSheet(){
    var page = main.querySelector('.cs-page');
    if (!page || guide || plan || s.kind === 'endings' || s.kind === 'words') return;
    var m = page.cloneNode(true);
    m.classList.add('cs-measure');
    Array.prototype.forEach.call(m.querySelectorAll(m.querySelector('.cs-vis') ? '.cs-try, .cs-mail, .cs-vis, .cs-nclex, .cs-foot' : '.cs-try, .cs-mail'), function(x){ x.remove(); });
    main.appendChild(m);
    var limit = 10.2 * 96 * 0.96;
    function fits(pt){ m.style.fontSize = pt + 'pt'; return m.offsetHeight <= limit; }
    var lo = 7, hi = 15, best = 7;
    if (fits(hi)) best = hi;
    else {
      for (var k = 0; k < 14; k++) { var mid = (lo + hi) / 2; if (fits(mid)) { best = mid; lo = mid; } else hi = mid; }
    }
    m.remove();
    document.documentElement.style.setProperty('--cs-print-size', (Math.floor(best * 10) / 10) + 'pt');
  }
  window.addEventListener('beforeprint', fitSheet);
  var counted = false;
  function countPdf(){
    if (plan || counted || typeof rnjoyCount !== 'function') return;
    counted = true;
    if (guide) { rnjoyCount('pdf_survival_guide'); return; }
    rnjoyCount('pdf_cheat_sheet');
    if (s.kind === 'endings') rnjoyCount('pdf_drug_endings');
    if (s.kind === 'words') rnjoyCount('pdf_medical_words');
  }
  function print(){ countPdf(); try { window.print(); } catch (err) {} }
  btn.addEventListener('click', print);
  var img = main.querySelector('img');
  var ready = [document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve(), img && img.decode ? img.decode().catch(function(){}) : Promise.resolve()];
  var once = false;
  Promise.race([Promise.all(ready), new Promise(function(r){ setTimeout(r, 2500); })]).then(function(){
    if (once) return; once = true;
    fitSheet();
    if (!q.get('noprint') && !samsung && !inApp) setTimeout(print, 150);
  });
  function showInAppMsg(what){
    var ua = navigator.userAgent;
    var appName = /musical_ly|Bytedance|TikTok|trill_/i.test(ua) ? 'TikTok' : /Instagram/i.test(ua) ? 'Instagram' :
      /FBAN|FBAV|FB_IAB/i.test(ua) ? 'Facebook' : /Snapchat/i.test(ua) ? 'Snapchat' : /LinkedInApp/i.test(ua) ? 'LinkedIn' :
      /Pinterest/i.test(ua) ? 'Pinterest' : 'This browser';
    var box = document.getElementById('cp-msg-ia'), last = document.activeElement;
    if (!box) {
      box = document.createElement('div');
      box.id = 'cp-msg-ia'; box.className = 'cp-msg-ia';
      box.innerHTML = '<div class="ia-arrow" aria-hidden="true"><svg viewBox="0 0 64 64"><path d="M14 52 L50 16 M26 14 H50 V38"/></svg></div>' +
        '<div class="ia-card" role="dialog" aria-modal="true" aria-labelledby="cp-ia-text"><p id="cp-ia-text"></p><button type="button">Got it</button></div>';
      document.body.appendChild(box);
      var close = function(){ box.hidden = true; if (last && last.focus) last.focus(); };
      box.addEventListener('click', function(ev){ if (ev.target === box || ev.target.tagName === 'BUTTON') close(); });
      document.addEventListener('keydown', function(ev){ if (ev.key === 'Escape' && !box.hidden) close(); });
    }
    box.querySelector('#cp-ia-text').innerHTML = appName + ' can’t open the app here. Tap <b>•••</b> at the top right, then <b>Open in browser</b>, to ' + csEsc(what) + '.';
    box.hidden = false;
    box.querySelector('button').focus();
  }
})();
