/* RNJoy Prep: landing page (index.html): the playable question, the Founding Member spots and the sign-up / log-in links. No libraries.
 * When accounts and payments go live, the three SITE settings below are the only things to change. */
"use strict";
var SITE = {
  signupUrl: 'app.html?account=signup',   /* sign-up and plan buttons: open Me → Account in the app on the Sign up form */
  loginUrl: 'app.html?account=login',     /* "Log in" */
  /* Founding Member: are spots still open? Supabase's founding_spots() answers only {"open": true} or {"open": false}, never a number.
     The page never shows how many spots there are or are left. The key in it is the public publishable key, the same one the app uses. */
  spotsUrl: 'https://sctvrpgxbfnyavnoumic.supabase.co/rest/v1/rpc/founding_spots?apikey=sb_publishable_emE4FY0uOcBgd-iSdYw4kw_VIcZHrJi',
  /* The plan buttons. false = they say "Premium coming soon" (sign-up still works). Set to true at go-live, together with
     FEATURES.upgrades in js/features.js. To test in your own browser: localStorage.setItem('rnjoy.features', '{"upgrades":true}'). */
  upgradesOpen: true
};
try { var _f = JSON.parse(localStorage.getItem('rnjoy.features') || '{}'); if (_f && typeof _f.upgrades === 'boolean') SITE.upgradesOpen = _f.upgrades; } catch (err) {}

(function(){
  var $ = function(s, r){ return (r || document).querySelector(s); };
  var $$ = function(s, r){ return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  /* Panels (cheat sheet, quiz, features, Patient #1): closing one, with Close or the phone's back gesture, puts the page back at
     the same spot. The page remembers it when the first panel opens; focus goes back to the button without scrolling. */
  try { if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; } catch (err) {}
  var pageSpot = null;
  window.rnjoySpot = {
    keep:function(){ if (pageSpot == null) pageSpot = window.scrollY; },
    back:function(el){
      if (el && el.focus) { try { el.focus({preventScroll:true}); } catch (err) { el.focus(); } }
      if (document.querySelector('.ia-sheet:not([hidden]), .ia-quiz:not([hidden]), #all-features.is-panel:not([hidden])')) return;   /* another panel is still open */
      if (pageSpot == null) return;
      var h = document.documentElement, was = h.style.scrollBehavior, y = pageSpot; pageSpot = null;
      h.style.scrollBehavior = 'auto'; window.scrollTo(0, y); h.style.scrollBehavior = was;
    }
  };

  /* before go-live: plan buttons become "Premium coming soon" */
  if (!SITE.upgradesOpen) {
    $$('[data-cta="signup"][data-plan]').forEach(function(a){
      a.removeAttribute('href'); a.removeAttribute('data-cta'); a.setAttribute('aria-disabled', 'true'); a.classList.add('is-off'); a.textContent = 'Premium coming soon';
    });
    var lede = $('#pricing .lede'); if (lede) lede.textContent = 'Start free today. Premium opens soon: these are the prices, and everything on the Free plan stays free.';
  }
  var INAPP = !!(window.RNJOY_INAPP || /musical_ly|Bytedance|TikTok|trill_|Instagram|FBAN|FBAV|FB_IAB|Snapchat|LinkedInApp|Pinterest/i.test(navigator.userAgent));
  function count(name){ if (typeof rnjoyCount === 'function') rnjoyCount(name + (INAPP ? '_inapp' : '')); }
  /* TikTok, Instagram and other in-app browsers can show a cheat sheet but can't save it as a PDF, so tell the student how
     (the same check as js/cheat-print.js) */
  if (INAPP) {
    var fsTip = $('#fs-tip'); if (fsTip) fsTip.hidden = false;
    /* TikTok blocks app.html even after a tap (tested on a phone, December 2026): its gray "Open this link in your browser" screen.
       So Start free, Log in and the plan buttons open the sign-up / log-in form right here, and the app then runs on this same page
       (js/inapp.js). Open Patient #N still shows our own message, with an arrow to the ••• menu at the top right. Cheat sheets open
       here too: they don't need the app. */
    var ua = navigator.userAgent;
    var appName = /musical_ly|Bytedance|TikTok|trill_/i.test(ua) ? 'TikTok' : /Instagram/i.test(ua) ? 'Instagram' :
      /FBAN|FBAV|FB_IAB/i.test(ua) ? 'Facebook' : /Snapchat/i.test(ua) ? 'Snapchat' : /LinkedInApp/i.test(ua) ? 'LinkedIn' :
      /Pinterest/i.test(ua) ? 'Pinterest' : 'This browser';
    var sheet = null, lastFocus = null, msgMark = 0;
    /* the message is a history step of its own, so the phone's back gesture closes it (and not the panel under it) */
    function closeMsg(fromHistory){
      if (!sheet || sheet.hidden) return;
      sheet.hidden = true;
      if (fromHistory !== true && history.state && history.state.rnjoyMsg === msgMark) history.back();
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
    function showMsg(what, whole){   /* whole: these words instead of the "Open in browser" ones */
      if (!sheet) {
        sheet = document.createElement('div');
        sheet.className = 'ia-msg';
        sheet.innerHTML = '<div class="ia-arrow" aria-hidden="true"><svg viewBox="0 0 64 64"><path d="M14 52 L50 16 M26 14 H50 V38"/></svg></div>' +
          '<div class="ia-card" role="dialog" aria-modal="true" aria-labelledby="ia-text"><p id="ia-text"></p>' +
          '<button type="button" class="btn btn-primary">Got it</button></div>';
        document.body.appendChild(sheet);
        sheet.addEventListener('click', function(ev){ if (ev.target === sheet || ev.target.tagName === 'BUTTON') closeMsg(); });
        window.addEventListener('popstate', function(){ if (!(history.state && history.state.rnjoyMsg === msgMark)) closeMsg(true); });
      }
      sheet.querySelector('.ia-arrow').hidden = !!whole;
      sheet.querySelector('#ia-text').innerHTML = whole || appName + ' can’t open the app here. Tap <b>•••</b> at the top right, then <b>Open in browser</b>, to ' + what + '.';
      lastFocus = document.activeElement;
      if (sheet.hidden !== false || !(history.state && history.state.rnjoyMsg === msgMark)) {
        msgMark = Date.now();
        try { history.pushState(Object.assign({}, history.state, {rnjoyMsg:msgMark}), ''); } catch (err) {}   /* keeps the steps of the panels under it */
      }
      sheet.hidden = false;
      sheet.querySelector('button').focus();
    }
    /* TikTok blocks cheat.html too (phone test, December 2026), so in these browsers a cheat sheet opens right here, in a
       full-screen panel on this page: the same sheet as cheat.html (js/cheat-render.js, css/cheat-print.css), a Close button and
       the save tip. The sheet files load only when a sheet is tapped, so other visitors download nothing extra. The published
       site has the free sheets in data/cheat-public.js; without Premium protection the content files are used instead. */
    function loadScript(src){
      return new Promise(function(ok, bad){ var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = bad; document.head.appendChild(s); });
    }
    /* sign up, log in and the app, on this page */
    var formReady = null;
    function formLoad(){
      if (!formReady) {
        formReady = Promise.all([loadScript('js/inapp.js'), new Promise(function(ok, bad){ var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'css/inapp.css'; l.onload = ok; l.onerror = function(){ l.remove(); bad(); }; document.head.appendChild(l); })]);
        formReady.catch(function(){ formReady = null; });   /* offline or a failed download: try again on the next tap */
      }
      return formReady;
    }
    function openForm(which, plan){
      formLoad().then(function(){ rnjoyInapp.open(which, plan); }, function(){ showMsg('', 'The sign-up form didn’t load. Check your connection and tap again.'); });
    }
    formLoad().then(function(){
      /* back from the payment page, or a refresh while the app was open here: open the app again */
      var paid = /[?&](checkout|portal)=(success|cancel|done)\b/.test(location.search), was = '', how = '';
      try { was = sessionStorage.getItem(rnjoyInapp.OPEN_KEY) || ''; how = (performance.getEntriesByType('navigation')[0] || {}).type || ''; } catch (err) {}
      rnjoyInapp.load().then(function(){
        /* sw.js opens this page again after an update, which doesn't count as a refresh: a link opened moments ago (LinkKeep, js/core.js) says so.
           ?landing (the site menu's links) always means this page, also right after the app was open. */
        var fresh = false; try { fresh = !/[?&]landing(=|&|$)/.test(location.search) && Date.now() - (JSON.parse(sessionStorage.getItem('rnjoy.link') || '{}').t || 0) < 30000; } catch (err) {}
        if (paid || was && (how === 'reload' || fresh)) { rnjoyInapp.app(); return; }
        /* logged in here on an earlier visit: one tap back into the app */
        var go = $('#inapp-go');
        if (rnjoyInapp.signedIn() && go && go.hidden) { go.href = 'app.html'; go.setAttribute('data-cta', 'login'); go.textContent = 'Keep studying: open my RNJoy Prep'; go.hidden = false; }
      }).catch(function(){});
    }, function(){});
    var sheetsReady = null, sheetCss = null, panel = null, sheetMark = 0;
    function loadSheets(){
      if (sheetsReady) return sheetsReady;
      window.RNJOY = window.RNJOY || {};
      sheetsReady = loadScript('js/cheat-render.js').then(function(){
        return loadScript('js/cheat-visuals.js').catch(function(){});   /* the diagrams and tables (the sheet still shows without them) */
      }).then(function(){
        loadScript('js/cheat-email.js').catch(function(){});   /* "Email me this cheat sheet" under the 7 free sheets */
        return loadScript('data/cheat-public.js').catch(function(){
          return loadScript('data/cheat-sheets.js').then(function(){ return loadScript('data/medical-words.js'); });
        });
      });
      sheetsReady.catch(function(){ sheetsReady = null; });   /* offline or a failed download: try again on the next tap */
      return sheetsReady;
    }
    function closeSheet(fromHistory){
      if (!panel || panel.hidden) return;
      panel.hidden = true;
      document.documentElement.classList.remove('ia-sheet-open');
      if (sheetCss) { sheetCss.forEach(function(l){ l.remove(); }); sheetCss = null; }   /* the sheet's light-only styles apply only while it is open */
      if (!fromHistory && history.state && history.state.rnjoySheet === sheetMark) history.back();
      rnjoySpot.back(lastFocus);
    }
    function openSheet(id){
      lastFocus = document.activeElement; rnjoySpot.keep();
      if (!panel) {
        panel = document.createElement('div');
        panel.className = 'ia-sheet';
        panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-modal', 'true'); panel.setAttribute('aria-label', 'Cheat sheet');
        panel.innerHTML = '<div class="cp-bar"><button type="button" class="ia-close">✕ Close</button>' +
          '<p class="cp-inapp" role="note">To save the PDF, tap <b>•••</b> → <b>Open in browser</b>, then go to <b>Study → Cheat Sheets</b>.</p></div><main id="cp-sheet"></main>';
        document.body.appendChild(panel);
        panel.querySelector('.ia-close').addEventListener('click', function(){ closeSheet(false); });
        /* the phone's back button closes the sheet (but not when it only closes the quiz panel on top of it) */
        window.addEventListener('popstate', function(){ var st = history.state || {}; if (st.rnjoySheet !== sheetMark) closeSheet(true); });   /* the steps above it carry its mark */
      }
      var main = panel.querySelector('#cp-sheet');
      main.innerHTML = '<div class="cp-msg"><p>Loading the cheat sheet…</p></div>';
      if (!sheetCss) { sheetCss = ['css/cheat-print.css', 'css/cheat-visuals.css'].map(function(h){ var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = h; document.head.appendChild(l); return l; }); }   /* the sheet's styles and its visuals' styles */
      panel.hidden = false; panel.scrollTop = 0;
      document.documentElement.classList.add('ia-sheet-open');
      /* one history step (the address doesn't change), so the phone's back gesture closes the sheet. TikTok's ••• › Open in
         browser opens the link the visitor first tapped, whatever the address says (phone tests, v203 and v204), so the tip
         asks the student to tap the sheet again in their browser. */
      sheetMark = Date.now();   /* this sheet's own history step (an old one left by a reload doesn't count) */
      try { history.pushState(Object.assign({}, history.state, {rnjoySheet:sheetMark}), ''); } catch (err) {}
      panel.querySelector('.ia-close').focus();
      loadSheets().then(function(){
        var all = RNJOY.CHEAT_SHEETS || [], s = all.filter(function(x){ return x.id === id; })[0];
        if (!s || s.$p || !cheatFreeByRule(all, id)) { main.innerHTML = '<div class="cp-msg"><h1>Cheat sheet not found</h1><p>Close this and pick another sheet.</p></div>'; return; }
        main.innerHTML = cheatSheetWithTry(s);   /* with "Test yourself on this" under it (caught by the click handler below) */
        if (typeof cheatVisWatch === 'function') cheatVisWatch(main);   /* the diagrams draw in as they scroll into view */
        panel.setAttribute('aria-label', s.title);
        /* the same anonymous counts as cheat.html (js/cheat-print.js): opened to read, and inside an app's browser */
        if (typeof rnjoyCount === 'function') { rnjoyCount('cheat_open'); rnjoyCount('cheat_open_inapp'); }
      }, function(){
        main.innerHTML = '<div class="cp-msg"><h1>The sheet didn’t load</h1><p>Check your connection, close this and tap the sheet again.</p></div>';
      });
    }
    /* ---------- "Try 10 free questions" in a panel (TikTok, Instagram) ----------
       The app (app.html) and the print page (cheat.html) can't open in these browsers, and "Open in browser" opens the first link
       the visitor tapped (phone test, v211), so the sheet's 10 free questions run right here, over the sheet. The questions come
       from js/sheet-quiz/<key>.js (made by scripts/build-sheet-quiz.js): the same free pool the app uses for that sheet, free
       questions only. Like the app, 10 are picked at random and answer choices are shuffled. One question at a time: tap an
       answer (or tick every right one and tap Check answer), see right / wrong with the reason under each choice, then Next.
       The visitor's place is kept for this visit (sessionStorage), so closing and reopening the panel carries on. No accounts. */
    var QUIZ_N = 10, QUIZ_SAVE = 'rnjoy.iaQuiz';
    /* "Try 10 more" on the end screen: the next of the 7 free topics (the cheat sheet cards' order on the page) that this visit hasn't
       finished yet, after the one just done. Its words ("lab values") come from the card's own 10 questions button. */
    var MORE_ORDER = ['medications', 'labs', 'abgs', 'medical-terms', 'vitals', 'priority', 'heart-failure'];
    function quizTopicLabel(key){ var a = $('[data-row-quiz="' + key + '"]'); return a ? a.getAttribute('data-quiz-label') : ''; }
    function quizNextKey(){
      var all = quizStates(), at = MORE_ORDER.indexOf(quizKey);
      for (var s = 1; s <= MORE_ORDER.length; s++) {
        var k = MORE_ORDER[(at + s) % MORE_ORDER.length], done = (all[k] || quizMem[k] || {}).done;
        if (k !== quizKey && !done && quizTopicLabel(k)) return k;
      }
      return '';
    }
    var quizPanel = null, quizKey = '', quizSel = [], quizReady = {}, quizMem = {}, quizMark = 0, quizFrom = null;   /* quizFrom: the button that opened the panel */
    function quizLoad(key){
      if (!quizReady[key]) {
        quizReady[key] = loadScript('js/sheet-quiz/' + key + '.js');
        quizReady[key].catch(function(){ delete quizReady[key]; });   /* offline: try again next time */
      }
      return quizReady[key];
    }
    function quizStates(){ try { return JSON.parse(sessionStorage.getItem(QUIZ_SAVE) || '{}') || {}; } catch (err) { return quizMem; } }
    function quizSave(key, st){
      quizMem[key] = st;
      try { var all = quizStates(); all[key] = st; sessionStorage.setItem(QUIZ_SAVE, JSON.stringify(all)); } catch (err) {}
    }
    function shuffled(n){ var a = []; for (var i = 0; i < n; i++) a.push(i); for (var j = n - 1; j > 0; j--) { var k = Math.floor(Math.random() * (j + 1)), t = a[j]; a[j] = a[k]; a[k] = t; } return a; }
    /* the visitor's set for this sheet: picked once per visit, or a fresh one if the questions changed since */
    function quizState(key, data, easy){   /* easy: the boost link's set, which starts with data.first (TRY10_FIRST, js/cheat-render.js) */
      var byId = {}; data.questions.concat(data.first || []).forEach(function(q){ byId[q.id] = q; });
      var st = quizStates()[key] || quizMem[key];
      if (st && st.ids && st.ids.every(function(id){ return byId[id]; })) return {st:st, byId:byId, fresh:false};
      var pick = shuffled(data.questions.length).map(function(i){ return data.questions[i]; });
      if (easy && data.first) pick.unshift(data.first);
      pick = pick.slice(0, QUIZ_N);
      st = {ids:pick.map(function(q){ return q.id; }), order:pick.map(function(q){ return q.type === 'multi' ? null : shuffled(q.o.length); }),
        ans:pick.map(function(){ return null; }), i:0, done:false};
      quizSave(key, st);
      return {st:st, byId:byId, fresh:true};
    }
    function el(tag, cls, text){ var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
    function quizRight(q, st, i){
      var a = st.ans[i];
      if (a == null) return false;
      if (q.type === 'multi') { var want = []; q.opts.forEach(function(o, j){ if (o[1]) want.push(j); }); return a.length === want.length && want.every(function(j){ return a.indexOf(j) !== -1; }); }
      return a === 0;   /* in the content the right answer is always listed first */
    }
    /* the app adds these to the student's progress the next time it opens here (rnjoyKeep, js/daily-q.js) */
    function quizKeep(q, st, i){ if (typeof rnjoyKeep === 'function') rnjoyKeep(function(s){ s.list.push({id:q.id, ok:quizRight(q, st, i), t:Date.now()}); }); }
    function quizKeepSet(label, st, byId){
      if (typeof rnjoyKeep === 'function') rnjoyKeep(function(s){ s.sets.push({label:'Test yourself: ' + label, c:st.ids.filter(function(id, i){ return quizRight(byId[id], st, i); }).length, n:st.ids.length, t:Date.now()}); });
    }
    /* where students stop in a set (set10_ and daily_set_ in js/tally.js). st.drop: a set of 10 started since these counts exist */
    function quizStep(st, step){ if (step === 'answered' && st.try10 && typeof rnjoyTry10Step === 'function') rnjoyTry10Step('q1_answered'); if (!st.drop) return; count('set10_' + step); if (st.daily) count('daily_set_' + step); }
    /* the strip at the top: the boost link's set has the logo, "10 free questions · no sign-up" and a small X; every other set its topic and Close */
    function quizBar(st){
      var b = quizPanel.querySelector('.iq-bar'), t = b.querySelector('.iq-title'), x = b.querySelector('.ia-close'), on = !!(st && st.try10);
      b.classList.toggle('iq-boost', on); b.querySelector('.iq-brand').hidden = !on;
      t.textContent = on ? '10 free questions' + (st.done ? '' : ' · no sign-up') : quizPanel.getAttribute('aria-label');
      x.textContent = on ? '✕' : '✕ Close'; x.setAttribute('aria-label', 'Close');
    }
    function quizRender(focusTop){
      var data = (window.RNJOY_SHEET_QUIZ || {})[quizKey], body = quizPanel.querySelector('.iq-body');
      body.textContent = '';
      if (!data) return;
      var r = quizState(quizKey, data), st = r.st;
      quizBar(st);
      if (st.done) return quizEnd(body, data, st, r.byId);
      var i = st.i, q = r.byId[st.ids[i]], answered = st.ans[i] != null, multi = q.type === 'multi';
      var count = el('div', 'iq-count'), bar = el('div', 'iq-progress');
      count.appendChild(el('span', null, 'Question ' + (i + 1) + ' of ' + st.ids.length));
      var fill = el('i'); fill.style.width = Math.round((i + (answered ? 1 : 0)) / st.ids.length * 100) + '%';
      bar.appendChild(fill); bar.setAttribute('aria-hidden', 'true'); count.appendChild(bar);
      var top = el('div', 'iq-top'); body.appendChild(top);   /* the dark band with the heartbeat progress line, like the app's question screen */
      top.appendChild(count);
      if (q.passage) top.appendChild(el('p', 'iq-passage', q.passage));
      var qh = el('p', 'iq-q', q.q); qh.id = 'iq-q'; qh.tabIndex = -1; top.appendChild(qh);
      if (multi && !answered) body.appendChild(el('p', 'iq-hint', 'Tick every answer that’s right, then tap Check answer.'));
      /* the test-taking tip, only after answering: the same place and words as in the app (StrategyTip, js/strategy.js) */
      if (answered && q.tip) {
        var tip = el('div', 'iq-tip'), tp = el('p'), lines = q.tip[1].split('\n'); tip.setAttribute('role', 'note');
        tip.appendChild(el('span', 'eyebrow', 'How to think about this'));
        if (lines.length > 1) {   /* a hook tip: hook, why, then "- Choice: why not" lines (hookTip, js/strategy.js) */
          tip.appendChild(el('p', 'tip-hook', lines[0])); tip.appendChild(el('p', null, lines[1]));
          if (lines.length > 2) {
            var nots = el('ul', 'tip-not'); nots.setAttribute('aria-label', 'Why not');
            lines.slice(2).forEach(function(x){
              var at = x.indexOf(': '), li = el('li'); li.appendChild(el('b', null, 'Why not “' + x.slice(2, at) + '”? ')); li.appendChild(document.createTextNode(x.slice(at + 2))); nots.appendChild(li);
            });
            tip.appendChild(nots);
          }
        } else { tp.appendChild(el('b', null, q.tip[0] + ': ')); tp.appendChild(document.createTextNode(q.tip[1])); tip.appendChild(tp); }
        body.appendChild(tip);
      }
      var opts = el('div', 'opts'); opts.setAttribute('role', 'group'); opts.setAttribute('aria-labelledby', 'iq-q');
      body.appendChild(opts);
      if (multi) {
        var mine = answered ? st.ans[i] : quizSel;
        q.opts.forEach(function(o, j){
          var on = mine.indexOf(j) !== -1;
          var b = el('button', 'opt' + (answered ? (o[1] ? (on ? ' correct' : ' correct missed') : (on ? ' wrong' : ' dim')) : (on ? ' picked' : '')));
          b.type = 'button'; b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.disabled = answered;
          b.appendChild(el('span', 'ltr', on ? '✓' : '')).setAttribute('aria-hidden', 'true');
          var t = el('span', 'otext'); t.appendChild(el('span', null, o[0]));
          if (answered) { var w = el('span', 'owhy'); w.appendChild(el('b', null, o[1] ? (on ? 'Correct choice. ' : 'Correct choice, missed. ') : (on ? 'Not correct. ' : 'Not correct. '))); w.appendChild(document.createTextNode(o[2])); t.appendChild(w); }
          b.appendChild(t);
          if (!answered) b.addEventListener('click', function(){
            quizSel = on ? quizSel.filter(function(x){ return x !== j; }) : quizSel.concat([j]);
            quizRender(false);
            var again = quizPanel.querySelectorAll('.opts .opt')[j]; if (again) again.focus();
          });
          opts.appendChild(b);
        });
        if (!answered) {
          var chk = el('button', 'btn btn-primary btn-block', 'Check answer'); chk.type = 'button'; chk.disabled = !quizSel.length;
          chk.addEventListener('click', function(){ st.ans[i] = quizSel.slice().sort(); quizSel = []; quizSave(quizKey, st); quizKeep(q, st, i); if (i === 0) quizStep(st, 'answered'); quizRender(false); quizAfter(); });
          body.appendChild(chk);
        }
      } else {
        st.order[i].forEach(function(j, n){
          var o = q.o[j], picked = st.ans[i] === j;
          var b = el('button', 'opt' + (answered ? (j === 0 ? ' correct' : picked ? ' wrong' : ' dim') : ''));
          b.type = 'button'; b.disabled = answered;
          if (answered) b.setAttribute('aria-pressed', picked ? 'true' : 'false');
          b.appendChild(el('span', 'ltr', 'ABCDEF'.charAt(n))).setAttribute('aria-hidden', 'true');
          var t = el('span', 'otext'); t.appendChild(el('span', null, o[0]));
          if (answered) { var w = el('span', 'owhy'); w.appendChild(el('b', null, j === 0 ? 'Right: ' : 'Not this one: ')); w.appendChild(document.createTextNode(o[1])); t.appendChild(w); }
          b.appendChild(t);
          if (!answered) b.addEventListener('click', function(){ st.ans[i] = j; quizSave(quizKey, st); quizKeep(q, st, i); if (i === 0) quizStep(st, 'answered'); quizRender(false); quizAfter(); });
          opts.appendChild(b);
        });
      }
      if (answered) {
        var ok = quizRight(q, st, i), v = el('p', 'iq-verdict ' + (ok ? 'ok' : 'no'));
        v.id = 'iq-verdict'; v.tabIndex = -1; v.setAttribute('role', 'status');
        v.appendChild(el('span', 'mk', ok ? '✓ ' : '✕ '));
        v.appendChild(document.createTextNode(ok ? 'Correct. Nice clinical reasoning.' : 'Not quite.'));
        var right = multi ? q.opts.filter(function(o){ return o[1]; }).map(function(o){ return o[0]; }).join('; ') : q.o[0][0];
        v.appendChild(el('span', 'sub', ok ? 'The reason under each answer shows why.' : (multi ? 'The right answers: ' : 'The right answer: ') + right + '. The reason under each answer shows why.'));
        body.appendChild(v);
        var last = i === st.ids.length - 1, nx = el('button', 'btn btn-primary btn-block iq-next', last ? 'See my score' : 'Next question');
        nx.type = 'button';
        nx.addEventListener('click', function(){
          if (last) { st.done = true; if (!st.counted) { st.counted = true; quizKeepSet(data.label, st, r.byId); quizStep(st, 'finished'); if (typeof rnjoyCount === 'function') { rnjoyCount('quiz_finished'); rnjoyCount('sheet_quiz_finish'); if (st.more) rnjoyCount('landing_more_finish' + (INAPP ? '_inapp' : '')); if (st.try10) { rnjoyCount('try10_finish' + (INAPP ? '_inapp' : '')); if (typeof rnjoyBoost === 'function') rnjoyBoost('finish'); } } } }   /* st.more: a set started with "Try 10 more" (count() isn't used here: in this function count is the question counter) */
          else { st.i = i + 1; if (st.i === 4) quizStep(st, 'q5'); }
          quizSel = []; quizSave(quizKey, st); quizRender(true);
        });
        body.appendChild(nx);
      }
      if (focusTop) { quizPanel.scrollTop = 0; try { qh.focus({preventScroll:true}); } catch (err) { qh.focus(); } }
    }
    /* after an answer: keep the reasons in view and put the verdict where a screen reader hears it */
    function quizAfter(){ var v = quizPanel.querySelector('#iq-verdict'); if (v) { try { v.focus({preventScroll:true}); } catch (err) { v.focus(); } } }
    function quizEnd(body, data, st, byId){
      var right = st.ids.filter(function(id, i){ return quizRight(byId[id], st, i); }).length;
      var end = el('div', 'iq-end'); end.style.display = 'flex'; end.style.flexDirection = 'column'; end.style.gap = '14px';
      var sc = el('p', 'iq-score', 'You got ' + right + ' of ' + st.ids.length); sc.tabIndex = -1; sc.id = 'iq-score';
      end.appendChild(sc);
      /* first the sign-up offer, by itself, after every finished set. "Skip for now" opens the rest of this screen ("Try 10 more"). */
      if (!st.skipped && !(window.rnjoyInapp && rnjoyInapp.signedIn())) {
        if (!st.offered) { st.offered = true; quizSave(quizKey, st); count('quiz_offer_shown'); }   /* once per set */
        end.appendChild(el('h2', null, (right >= 8 ? 'Nice work!' : right >= 5 ? 'Good effort!' : 'Every miss is a lesson.') + ' Save your score and keep going'));   /* out of 10; the same words as SetOffer in js/practise.js */
        var join = el('a', 'btn btn-primary btn-block iq-more', 'Create free account'); join.href = 'app.html?account=signup'; join.setAttribute('data-cta', 'signup');
        join.addEventListener('click', function(){ count('landing_signup_tap'); count('signup_tap_quizend'); });
        end.appendChild(join);
        end.appendChild(el('p', 'iq-fine', 'Free, no credit card'));
        var skip = el('button', 'linkish iq-back', 'Skip for now'); skip.type = 'button';
        skip.addEventListener('click', function(){ st.skipped = true; quizSave(quizKey, st); count('quiz_offer_skip'); body.textContent = ''; quizEnd(body, data, st, byId); });
        end.appendChild(skip);
        return quizEndShow(body, end, sc);
      }
      var bank = $('[data-count="questions"]'), next = quizNextKey();   /* the question count the landing page shows (8,400) */
      end.appendChild(el('h2', null, 'Keep going: ' + (bank ? bank.textContent : '8,400') + '+ more questions like these'));
      if (next) {
        var nextLabel = quizTopicLabel(next), more = el('button', 'btn btn-primary btn-block iq-more'); more.type = 'button';
        more.appendChild(el('span', null, 'Try 10 more'));
        more.appendChild(el('small', null, 'Next topic: ' + nextLabel));
        more.addEventListener('click', function(){ count('landing_more_tap'); openQuiz(next, nextLabel, true); });
        end.appendChild(more);
      } else end.appendChild(el('p', null, 'You’ve tried all 7 free topics. Every course has more free questions in the app, up to 20 a day.'));
      /* the page's own click handler opens the sign-up form for this link (js/inapp.js) */
      var up = el('a', 'btn btn-block ' + (next ? 'btn-ghost' : 'btn-primary'), 'Save your progress: create a free account'); up.href = 'app.html?account=signup'; up.setAttribute('data-cta', 'signup');
      up.addEventListener('click', function(){ count('landing_signup_tap'); count('signup_tap_quizend'); });
      end.appendChild(up);
      end.appendChild(el('p', null, 'Free forever, no credit card. You can sign up right here and keep going.'));
      var fromSheet = panel && !panel.hidden, fromCrash = $('#crash-try:not([hidden])');   /* opened from a cheat sheet, or from the landing page's main button */
      var back = el('button', 'btn btn-ghost iq-back', fromSheet ? 'Back to the cheat sheet' : fromCrash ? 'Back to the patient' : 'Back to the page'); back.type = 'button';
      back.addEventListener('click', function(){ closeQuiz(false); });
      end.appendChild(back);
      quizEndShow(body, end, sc);
    }
    function quizEndShow(body, end, sc){
      body.appendChild(end);
      quizPanel.scrollTop = 0;
      try { sc.focus({preventScroll:true}); } catch (err) { sc.focus(); }
    }
    function linkTidy(){   /* the ?try10 or ?quiz link that opened the panel leaves the address */
      if (!/[?&](try10|quiz)(=|&|$)/i.test(location.search)) return;
      setTimeout(function(){ try { history.replaceState(history.state, '', location.pathname + location.search.replace(/([?&])(try10|quiz)(=[^&]*)?(?=&|$)/gi, '$1').replace(/&{2,}/g, '&').replace('?&', '?').replace(/[?&]$/, '') + location.hash); } catch (err) {} }, 300);   /* after the step back below */
    }
    function closeQuiz(fromHistory){
      if (!quizPanel || quizPanel.hidden) return;
      linkTidy();
      quizPanel.hidden = true; quizSel = [];
      if (!fromHistory && history.state && history.state.rnjoyQuiz === quizMark) history.back();
      var b = panel && !panel.hidden ? panel.querySelector('[data-sheet-quiz]') : $('#crash-try:not([hidden]) #ct-quiz') || (quizFrom && quizFrom.hasAttribute('data-dq') ? quizFrom : null) || $('#hero-quiz');
      rnjoySpot.back(b);
    }
    /* more: started with "Try 10 more" on the end screen. It swaps the set in the panel that's already open (no new history step). */
    function openQuiz(key, fallbackLabel, more, try10, daily){
      if (!/^[a-z0-9-]+$/.test(key)) return;
      var wasOpen = !!(quizPanel && !quizPanel.hidden);
      rnjoySpot.keep();
      if (!quizPanel) {
        quizPanel = el('div', 'ia-quiz');
        quizPanel.setAttribute('role', 'dialog'); quizPanel.setAttribute('aria-modal', 'true');
        quizPanel.innerHTML = '<div class="iq-bar"><span class="iq-brand" hidden><img src="logo.svg" alt="" width="26" height="26"><b>RNJoy Prep</b></span><p class="iq-title"></p><button type="button" class="ia-close">✕ Close</button></div><div class="iq-body"></div>';
        document.body.appendChild(quizPanel);
        quizPanel.querySelector('.ia-close').addEventListener('click', function(){ closeQuiz(false); });
        window.addEventListener('popstate', function(){ if (!(history.state && history.state.rnjoyQuiz === quizMark)) closeQuiz(true); });   /* the phone's back button */
      }
      quizKey = key; quizSel = [];
      var z = typeof cheatQuizByKey === 'function' && cheatQuizByKey(key), label = z ? z.label : fallbackLabel || 'this topic';   /* the landing page's main button names its topic itself */
      quizPanel.setAttribute('aria-label', 'Test yourself: ' + label);
      quizBar({try10:try10});
      var body = quizPanel.querySelector('.iq-body');
      body.innerHTML = '<p class="iq-hint">Loading 10 free questions…</p>';
      quizPanel.hidden = false; quizPanel.scrollTop = 0;
      if (!wasOpen) {
        quizMark = Date.now();
        try { history.pushState(Object.assign({}, history.state, {rnjoyQuiz:quizMark}), ''); } catch (err) {}   /* the address doesn't change: the back gesture closes the panel */
      }
      quizPanel.querySelector('.ia-close').focus();
      quizLoad(key).then(function(){
        if (quizPanel.hidden || quizKey !== key) return;
        var data = (window.RNJOY_SHEET_QUIZ || {})[key];
        if (!data || !data.questions || !data.questions.length) { body.innerHTML = '<p class="iq-hint">These questions aren’t here. Close this and pick another sheet.</p>'; return; }
        var r = quizState(key, data, try10);
        if (r.fresh && typeof rnjoyCount === 'function') rnjoyCount('sheet_quiz_start');   /* a new set, not a return to one */
        if (r.fresh && r.st.ids.length === QUIZ_N) { r.st.drop = true; quizSave(key, r.st); }
        if (daily && r.st.drop && r.st.ans[0] == null) { r.st.daily = true; quizSave(key, r.st); }   /* opened from the question of the day, before anything in it was answered */
        if (more && !r.st.more) { r.st.more = true; quizSave(key, r.st); }   /* its finish also counts landing_more_finish */
        if (try10 && !r.st.try10 && !r.st.done) { r.st.try10 = true; quizSave(key, r.st); }   /* its finish also counts try10_finish */
        quizRender(true);
        if (try10 && r.st.try10 && r.st.i === 0 && r.st.ans[0] == null && typeof rnjoyTry10Seen === 'function') rnjoyTry10Seen('.ia-quiz .iq-q', '.ia-quiz .opts .opt');
      }, function(){
        if (quizKey === key) body.innerHTML = '<p class="iq-hint">The questions didn’t load. Check your connection, close this and tap the button again.</p>';
      });
    }
    /* Escape closes the top layer only: the message, then the quiz, then the sheet */
    document.addEventListener('keydown', function(ev){
      if (ev.key !== 'Escape' && ev.key !== 'Esc') return;
      if (sheet && !sheet.hidden) closeMsg();
      else if (quizPanel && !quizPanel.hidden) closeQuiz(false);
      else if (panel && !panel.hidden) closeSheet(false);
    });
    document.addEventListener('click', function(ev){
      var a = ev.target.closest && ev.target.closest('a[href]');
      if (!a || ev.defaultPrevented) return;
      var url; try { url = new URL(a.getAttribute('href'), location.href); } catch (err) { return; }
      if (url.origin !== location.origin) return;
      if (/\/cheat\.html$/.test(url.pathname) && url.searchParams.get('id')) { ev.preventDefault(); openSheet(url.searchParams.get('id')); return; }
      /* "Try 10 free questions" under a sheet: the app can't open here, so the 10 questions run in a panel on this page. */
      var tapKey = a.getAttribute('data-sheet-quiz');
      if (tapKey) {
        ev.preventDefault();
        if (a.id !== 'hero-quiz' && a.id !== 'ct-quiz' && !a.hasAttribute('data-menu') && !a.hasAttribute('data-dq') && typeof rnjoyCount === 'function') rnjoyCount('sheet_quiz_tap_inapp');   /* the main button and the one after Patient #1 have their own count (landing_quiz_tap_inapp), and so do the ☰ menu (menu_quiz_inapp, js/site-menu.js) and the question of the day's "Try 10 more like this" (daily_q_more_tap_inapp, js/daily-q.js) */
        quizFrom = a;
        openQuiz(tapKey, a.getAttribute('data-quiz-label'), false, false, a.hasAttribute('data-dq'));
        return;
      }
      /* the Think it through banner: the app opens right here, on Think it through (TikTok blocks a move to app.html) */
      if (a.hasAttribute('data-think')) {
        ev.preventDefault();
        formLoad().then(function(){ return rnjoyInapp.app('think'); }).catch(function(){ showMsg('', 'Think it through didn’t open. Check your connection and tap again.'); });
        return;
      }
      if (!/\/app\.html$/.test(url.pathname)) return;
      ev.preventDefault();
      var m2 = /^#crash-(\d+)$/i.exec(url.hash);
      if (m2) showMsg('open Patient #' + m2[1]);
      else openForm(a.getAttribute('data-cta') === 'login' || url.searchParams.get('account') === 'login' ? 'login' : 'signup', url.searchParams.get('plan') || '');
    });
    /* Links straight to 10 free questions (a real browser has already gone to the app, index.html): /?try10 (ads and boosted posts: the main button's set) and
       /?quiz=<key> open the panel with nothing to tap. The link stays in the address while the panel is open, so a refresh comes back to the
       same question; closing the panel removes it. */
    var toQuiz = /[?&]try10(=|&|$)/i.test(location.search) ? 'try10' : (/[?&]quiz=([a-z0-9-]+)/i.exec(location.search) || [])[1];
    if (toQuiz) {
      var hero = $('#hero-quiz'), isTry = toQuiz === 'try10';
      quizFrom = hero;
      openQuiz(isTry ? hero.getAttribute('data-sheet-quiz') : toQuiz.toLowerCase(), isTry ? hero.getAttribute('data-quiz-label') : quizTopicLabel(toQuiz.toLowerCase()), false, isTry);
      if (isTry && typeof rnjoyTry10 === 'function') rnjoyTry10(); else if (isTry) window.addEventListener('load', function(){ if (typeof rnjoyTry10 === 'function') rnjoyTry10(); });
    }
    /* video links: the page didn't jump to the app (index.html), so offer the same place as a button to tap. The two free
       sheets open on the cheat sheet page, so they don't need the app at all. */
    /* (#crash-1 plays right here: Patient #1 in a panel, below.) */
    var go = $('#inapp-go'), h = location.hash, m = /^#crash-(\d+)$/i.exec(h);
    var target = m ? ['app.html#crash-' + m[1], 'Open Patient #' + m[1] + ': Your Patient Is Crashing'] :
      /^#drug-endings$/i.test(h) ? ['cheat.html?id=cs-endings', 'Open Drug Endings Made Simple (free)'] :
      /^#medical-words$/i.test(h) ? ['cheat.html?id=cs-words', 'Open Medical Words Made Simple (free)'] : null;
    if (go && target) { go.setAttribute('href', target[0]); go.textContent = target[1]; go.hidden = false; }
  }
  /* the main "Try 10 free questions: no sign-up" button has its own count, apart from the button under each cheat sheet:
     landing_quiz_tap in a real browser (then the app's set counts sheet_quiz_start), landing_quiz_tap_inapp in TikTok,
     Instagram and other app browsers (where the set runs in the panel above). */
  var heroQuiz = $('#hero-quiz');
  if (heroQuiz) heroQuiz.addEventListener('click', function(){ count('landing_quiz_tap'); });
  /* Patient #1 of Your Patient Is Crashing in a panel on this page (js/crash-try.js, loaded on the first tap so other visitors download
     nothing extra). It counts landing_crash_start and landing_crash_finish. The page has no button for it any more (Dec 2026 redesign);
     it plays from an app's browser's #crash-1 video link button (#inapp-go) and from the ☰ menu's "Save this patient"
     (js/site-menu.js calls window.rnjoyCrashTry). In a real browser #crash-1 links go straight to the app (index.html). */
  var crashBtns = [].concat(INAPP && /^#crash-1$/i.test(location.hash) ? [$('#inapp-go')] : []).filter(Boolean), crashReady = null;
  function crashFile(tag, attrs){
    return new Promise(function(ok, bad){ var n = document.createElement(tag); n.onload = ok; n.onerror = function(){ n.remove(); bad(); }; Object.keys(attrs).forEach(function(k){ n[k] = attrs[k]; }); document.head.appendChild(n); });
  }
  function crashLoad(){
    if (!crashReady) {
      crashReady = Promise.all([crashFile('link', {rel:'stylesheet', href:'css/crash-try.css'}),
        crashFile('script', {charset:'utf-8', src:'js/crash-try.js'}).then(function(){ return crashFile('script', {charset:'utf-8', src:'js/crashing.js'}); })]);
      crashReady.catch(function(){ crashReady = null; });   /* offline or a failed download: try again on the next tap */
    }
    return crashReady;
  }
  function crashOpen(b, words){
      if (b && b.getAttribute('aria-busy')) return;
      /* phones allow sound only if it starts on the tap itself, so the sound engine is made now, before the files arrive */
      try { var AC = window.AudioContext || window.webkitAudioContext; if (AC) { window.RNJOY_AC = window.RNJOY_AC || new AC(); window.RNJOY_AC.resume(); } } catch (err) {}
      if (b) { b.setAttribute('aria-busy', 'true'); b.textContent = 'Loading your patient…'; }
      crashLoad().then(function(){
        if (b) { b.removeAttribute('aria-busy'); b.innerHTML = words; }
        crashTryOpen({count:count, opener:b || document.activeElement});
      }, function(){ if (b) { b.removeAttribute('aria-busy'); b.textContent = 'Couldn’t load. Check your connection and tap again.'; } });
  }
  window.rnjoyCrashTry = function(opener){ crashOpen(null); };   /* the ☰ menu's "Save this patient" (js/site-menu.js) */
  crashBtns.forEach(function(b){
    var words = b.innerHTML;
    b.addEventListener('click', function(ev){
      if (ev.metaKey || ev.ctrlKey || ev.shiftKey) return;
      ev.preventDefault();
      crashOpen(b, words);
    });
  });

  /* "See all features": the full list opens as a panel over the page; Close, Escape and the phone's back gesture close it. */
  (function(){
    var box = $('#all-features'), open = $('#all-features-btn'); if (!box || !open) return;
    var mark = 0;
    box.classList.add('is-panel'); box.hidden = true;
    box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
    function close(fromHistory){
      if (box.hidden) return;
      box.hidden = true; document.documentElement.classList.remove('af-open'); open.setAttribute('aria-expanded', 'false');
      if (!fromHistory && history.state && history.state.rnjoyFeatures === mark) history.back();
      rnjoySpot.back(open);
    }
    open.addEventListener('click', function(){
      if (box.hidden) { count('landing_features_tap'); rnjoySpot.keep(); }   /* "See all features" tapped: landing_features_tap, or _inapp in an app's browser */
      box.hidden = false; box.scrollTop = 0; document.documentElement.classList.add('af-open'); open.setAttribute('aria-expanded', 'true');
      mark = Date.now(); try { history.pushState(Object.assign({}, history.state, {rnjoyFeatures:mark}), ''); } catch (err) {}
      $('.af-close', box).focus();
    });
    $('.af-close', box).addEventListener('click', function(){ close(false); });
    window.addEventListener('popstate', function(){ if (!(history.state && history.state.rnjoyFeatures === mark)) close(true); });
    document.addEventListener('keydown', function(ev){ if ((ev.key === 'Escape' || ev.key === 'Esc') && !box.hidden) close(false); });
  })();
  /* the Think it through banner: "Try it free" and "How it works" */
  $$('.tit-band a').forEach(function(a){ a.addEventListener('click', function(){ count(a.hasAttribute('data-think') ? 'landing_think_tap' : 'landing_think_how'); }); });
  /* every sign-up button on this page (Start free, Create free account, the plan buttons): landing_signup_tap, or
     landing_signup_tap_inapp in an app's browser, where the tap opens the form on this page (js/inapp.js). Each tap also counts its
     spot (data-spot): signup_tap_top, _hero, _dailyq, _pricing, _plans or _final; the quiz end and the patient's end count their own. */
  $$('[data-cta="signup"]').forEach(function(a){ a.addEventListener('click', function(){ if (a.getAttribute('data-cta') !== 'signup') return; count('landing_signup_tap'); if (a.getAttribute('data-spot')) count('signup_tap_' + a.getAttribute('data-spot')); }); });
  /* sign-up and log-in links (the HTML already points at the app, so the page works without this script) */
  $$('[data-cta="signup"]').forEach(function(a){
    var url = SITE.signupUrl, plan = a.getAttribute('data-plan');
    if (plan) url += (url.indexOf('?') === -1 ? '?' : '&') + 'plan=' + encodeURIComponent(plan);
    a.setAttribute('href', url);
  });
  $$('[data-cta="login"]').forEach(function(a){ a.setAttribute('href', SITE.loginUrl); });

  /* Founding Member spots: the card always says "Limited founding spots" (no numbers anywhere). When the server says they're all
     taken, the Founding option is hidden and the card says "Founding spots are full", so nobody can pick it. The checkout server
     enforces the real limit as well. */
  (function(){
    var box = $('#spots'); if (!box || !SITE.spotsUrl || !window.fetch) return;
    fetch(SITE.spotsUrl, {cache:'no-store'}).then(function(r){ return r.json(); }).then(function(d){
      var open = d && typeof d.open === 'boolean' ? d.open : d && isFinite(Number(d.remaining)) ? Number(d.remaining) > 0 : true;
      if (open) return;
      $('b', box).textContent = 'Founding spots are full';
      var card = box.closest ? box.closest('.plan') : null;
      if (card) { card.classList.add('is-full'); $$('.price, ul, .tag', card).forEach(function(x){ x.hidden = true; }); }
      var fb = $('#founding-btn');
      if (fb) fb.hidden = true;
    }).catch(function(){});
  })();

  /* the playable question */
  var demo = $('#demo'); if (!demo) return;
  var BASE = {hr:124, sys:98, dia:60, rr:30, spo2:86};
  var OUT = {
    A: {ok:false, head:'Not the first move.', text:'The provider does need to know, but don’t leave him to call. Start breathing support first, then call the rapid response team.', v:{hr:126, sys:98, dia:60, rr:30, spo2:85}},
    B: {ok:true,  head:'Correct. Breathing first.', text:'', v:{hr:114, sys:104, dia:64, rr:26, spo2:92}},
    C: {ok:false, head:'Not now.', text:'Pain medicine doesn’t fix low oxygen, and it can lower his blood pressure and slow his breathing.', v:{hr:130, sys:88, dia:52, rr:32, spo2:83}},
    D: {ok:false, head:'Not now.', text:'Charting can wait. With an SpO₂ of 86% and a racing heart, every minute counts. Act first, then document.', v:{hr:130, sys:96, dia:58, rr:32, spo2:82}}
  };
  var RATIONALE = 'Sudden shortness of breath after surgery, think pulmonary embolism. Breathing first: sit him up, oxygen on, stay with him, then call the rapid response team.';
  var opts = $$('.opt', demo), why = $('#why'), act = $('#demo-actions'), live = $('#why-live');

  function flagged(k, v){ return k === 'hr' ? (v.hr < 60 || v.hr > 100) : k === 'bp' ? (v.sys < 90 || v.sys > 160 || v.dia > 100) : k === 'rr' ? (v.rr < 12 || v.rr > 20) : k === 'spo2' ? v.spo2 < 94 : false; }
  function delta(k, v){
    var d = k === 'bp' ? v.sys - BASE.sys : v[k] - BASE[k];
    if (!d) return '';
    var better = (k === 'spo2' || k === 'bp') ? d > 0 : d < 0;
    return '<span class="vd' + (better ? '' : ' worse') + '">' + (d > 0 ? '▲' : '▼') + Math.abs(d) + '</span>';
  }
  function vitals(v){
    ['hr', 'bp', 'rr', 'spo2'].forEach(function(k){
      var tile = $('[data-v="' + k + '"]', demo); if (!tile) return;
      var val = k === 'bp' ? v.sys + '/' + v.dia : v[k], unit = {hr:'bpm', bp:'mmHg', rr:'/min', spo2:'%'}[k];
      $('.vv', tile).innerHTML = val + '<small>' + unit + '</small>';
      $('.vd-slot', tile).innerHTML = delta(k, v);
      tile.classList.toggle('flag', flagged(k, v));
    });
  }
  function answer(key){
    var o = OUT[key];
    opts.forEach(function(b){
      var k = b.getAttribute('data-k'); b.disabled = true;
      if (k === 'B') b.classList.add('correct');
      else if (k === key) b.classList.add('wrong');
      else b.classList.add('dim');
      b.setAttribute('aria-pressed', k === key ? 'true' : 'false');
    });
    vitals(o.v);
    $('.res', why).textContent = o.head; $('.res', why).className = 'res ' + (o.ok ? 'ok' : 'no');
    $('.txt', why).textContent = o.text; $('.txt', why).hidden = !o.text;
    $('.rat', why).textContent = (o.ok ? '' : 'Best answer: B, sit him up and apply oxygen. ') + RATIONALE;
    why.classList.add('show'); act.hidden = false;
    live.textContent = o.head + ' ' + o.text + ' ' + RATIONALE;
  }
  function reset(){
    opts.forEach(function(b){ b.disabled = false; b.className = 'opt'; b.removeAttribute('aria-pressed'); });
    vitals(BASE); why.classList.remove('show'); act.hidden = true; live.textContent = '';
    opts[0].focus();
  }
  opts.forEach(function(b){ b.addEventListener('click', function(){ answer(b.getAttribute('data-k')); }); });
  $('#demo-reset').addEventListener('click', reset);
})();

/* Testimonial: show Nancy's first sentence, with "Read her full review" for the rest of her words.
   Without JavaScript the full quote simply shows. The words themselves live only in index.html. */
(function(){
  var fig = document.getElementById('quote-nancy'); if (!fig) return;
  var more = document.getElementById('quote-more'), btn = fig.querySelector('.q-toggle');
  function set(open){
    more.hidden = !open; fig.classList.toggle('is-short', !open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.textContent = open ? 'Show less' : 'Read her full review';
  }
  btn.hidden = false; set(false);
  btn.addEventListener('click', function(){ set(more.hidden); });
})();
