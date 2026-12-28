/* RNJoy Prep inside TikTok, Instagram, Facebook and other apps' built-in browsers: sign up, log in and use the app on the landing page.
 *
 * Why: TikTok blocks a move from the landing page to app.html, even after a tap (phone tests, December 2026). So nothing here moves to
 * another page:
 *   1. rnjoyInapp.open('signup' | 'login', plan) shows the form as a panel. It uses the app's own account code (js/account.js), so the
 *      rules, the messages and the counts are the same as in the app.
 *   2. rnjoyInapp.app(screen) starts the app right here: it reads app.html, puts the app's styles in place of this page and runs the
 *      app's scripts in the same order. The address stays the same.
 * Progress is kept in the account by js/sync.js, exactly as in a real browser, so it is there later in Chrome or Safari.
 *
 * Confirming the email: the link in it opens in the phone's own browser, not here. So after signing up, the form waits: when the
 * visitor comes back it tries to log in by itself. The password is held in memory only (never saved), and forgotten once logged in.
 * If "Confirm email" is turned off in Supabase, signing up logs in straight away and none of that shows.
 *
 * Loaded by js/landing.js, only in apps' browsers. Styles: css/inapp.css. */
"use strict";

var rnjoyInapp = (function(){
  var OPEN_KEY = 'rnjoy.appHere';   /* sessionStorage: the app was open here, so a refresh opens it again (js/landing.js) */
  var ready = null, panel = null, body = null, mark = 0, opener = null, view = 'signup', email = '', optIn = false, plan = '';
  var pending = null, trying = null, lastTry = 0, starting = false;

  function el(tag, cls, text){ var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function button(cls, text, fn){ var b = el('button', cls, text); b.type = 'button'; b.addEventListener('click', fn); return b; }
  function focus(n){ try { n.focus({preventScroll:true}); } catch (err) { n.focus(); } }
  function script(src){ return new Promise(function(ok, no){ var s = document.createElement('script'); s.src = src; s.async = false; s.onload = ok; s.onerror = function(){ s.remove(); no(new Error(src)); }; document.head.appendChild(s); }); }
  /* the app's account code (and the tour's, which it tells about a first log-in) */
  function load(){
    if (typeof Account !== 'undefined') return Promise.resolve();
    if (!ready) { ready = script('js/tour.js').then(function(){ return script('js/account.js'); }); ready.catch(function(){ ready = null; }); }
    return ready;
  }

  /* ---------- a short message over the page ---------- */
  function say(html){
    var back = document.activeElement, box = el('div', 'ih-say'), card = el('div'), p = el('p');
    box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Message');
    p.innerHTML = html; card.appendChild(p);
    function done(){ box.remove(); if (back && back.focus) focus(back); }
    var ok = button('ih-btn', 'Got it', done); card.appendChild(ok); box.appendChild(card);
    box.addEventListener('click', function(ev){ if (ev.target === box) done(); });
    box.addEventListener('keydown', function(ev){ if (ev.key === 'Escape') { ev.stopPropagation(); done(); } else if (ev.key === 'Tab') ev.preventDefault(); });
    document.body.appendChild(box); focus(ok);
  }
  var HOW = 'tap <b>•••</b> at the top right, then <b>Open in browser</b>';

  /* ---------- the panel ---------- */
  function build(){
    panel = el('div', 'ih'); panel.id = 'ih-panel'; panel.hidden = true;
    panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-modal', 'true'); panel.setAttribute('aria-labelledby', 'ih-h');
    var bar = el('div', 'ih-bar'); bar.appendChild(el('p', null, 'RNJoy Prep')); bar.appendChild(button('ih-close', '✕ Close', function(){ close(false); }));
    body = el('div', 'ih-body'); panel.appendChild(bar); panel.appendChild(body); document.body.appendChild(panel);
    window.addEventListener('popstate', function(){ if (!(history.state && history.state.rnjoyForm === mark)) close(true); });   /* the phone's back gesture */
    /* Capture: Escape closes this panel only, not the ones under it */
    document.addEventListener('keydown', function(ev){
      if (!panel || panel.hidden || document.querySelector('.ih-say')) return;
      if (ev.key === 'Escape' || ev.key === 'Esc') { ev.stopImmediatePropagation(); close(false); return; }
      if (ev.key !== 'Tab') return;
      var f = Array.prototype.filter.call(panel.querySelectorAll('a[href],button:not([disabled]),input'), function(x){ return x.offsetParent; }), a = f[0], z = f[f.length - 1];
      if (ev.shiftKey && document.activeElement === a) { ev.preventDefault(); z.focus(); } else if (!ev.shiftKey && document.activeElement === z) { ev.preventDefault(); a.focus(); }
    }, true);
  }
  function close(fromHistory){
    if (!panel || panel.hidden || starting) return;
    panel.hidden = true; document.documentElement.classList.remove('ih-open');
    if (!fromHistory && history.state && history.state.rnjoyForm === mark) history.back();
    if (window.rnjoySpot) window.rnjoySpot.back(opener); else if (opener) focus(opener);
  }
  function open(which, wantPlan){
    if (!panel) build();
    opener = document.activeElement; if (window.rnjoySpot) window.rnjoySpot.keep();
    plan = wantPlan || '';
    view = which === 'login' ? 'login' : 'signup';
    if (panel.hidden) {
      mark = Date.now();
      try { history.pushState(Object.assign({}, history.state, {rnjoyForm:mark}), ''); } catch (err) {}   /* the address doesn't change: the back gesture closes the panel */
    }
    panel.hidden = false; panel.scrollTop = 0; document.documentElement.classList.add('ih-open');
    if (pending) waiting(); else form();   /* signed up a moment ago, email not confirmed yet */
    load().then(function(){
      if (plan) { try { sessionStorage.setItem(ACCOUNT_KEYS.wantPlan, plan); } catch (err) {} }
      if (Account.signedIn()) { opening(plan ? 'account' : 'home'); return; }
      shown();
    }, function(){});   /* offline: the form says so when it's sent */
  }
  /* already logged in here: straight to the app */
  function opening(screen){
    body.textContent = ''; var h = heading('Opening RNJoy Prep…'), msg = note(), b = button('ih-btn', 'Try again', function(){ opening(screen); }); b.hidden = true;
    body.appendChild(h); body.appendChild(msg.box); body.appendChild(b); focus(h);
    app(screen).catch(function(er){ h.textContent = 'RNJoy Prep'; msg.set(er.message, true); b.hidden = false; });
  }
  function shown(){ if (view === 'signup' && !pending && !panel.hidden && typeof formCount === 'function') formCount('signup_form_shown'); }

  function heading(text){ var h = el('h2', null, text); h.id = 'ih-h'; h.tabIndex = -1; return h; }
  function field(id, label, attrs, hint){
    var f = el('div', 'ih-field'), l = el('label', null, label), i = el('input'); l.htmlFor = i.id = id;
    Object.keys(attrs).forEach(function(k){ i.setAttribute(k, attrs[k]); });
    f.appendChild(l);
    if (attrs.type === 'password') {
      var w = el('div', 'ih-pw'), sh = button('ih-show', 'Show', function(){ var on = i.type === 'password'; i.type = on ? 'text' : 'password'; sh.textContent = on ? 'Hide' : 'Show'; sh.setAttribute('aria-label', (on ? 'Hide' : 'Show') + ' password'); sh.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      sh.setAttribute('aria-label', 'Show password'); sh.setAttribute('aria-pressed', 'false');
      w.appendChild(i); w.appendChild(sh); f.appendChild(w);
    } else f.appendChild(i);
    if (hint) { var s = el('span', 'ih-small', hint); s.id = id + '-hint'; i.setAttribute('aria-describedby', s.id); f.appendChild(s); }
    return {box:f, input:i};
  }
  function note(){
    var n = el('div', 'ih-msg'); n.hidden = true;
    return {box:n, set:function(text, bad){ n.hidden = !text; n.className = 'ih-msg' + (bad ? ' bad' : ''); n.setAttribute('role', bad ? 'alert' : 'status'); n.textContent = text || ''; if (text && n.scrollIntoView) n.scrollIntoView({block:'nearest'}); }};
  }
  /* "Open in browser" is only a small choice here: everything works without it */
  function browserLink(){ return button('ih-link sm', 'Prefer Safari or Chrome? Open in browser', function(){ say('To use RNJoy Prep in your own browser, ' + HOW + '.'); }); }

  function form(){
    var up = view === 'signup', reset = view === 'reset';
    body.textContent = '';
    if (!reset) {
      var seg = el('div', 'ih-seg'); seg.setAttribute('role', 'group'); seg.setAttribute('aria-label', 'Sign up or log in');
      [['signup', 'Sign up'], ['login', 'Log in']].forEach(function(x){
        var b = button('', x[1], function(){ if (view === x[0]) return; view = x[0]; form(); shown(); }); b.setAttribute('aria-pressed', view === x[0] ? 'true' : 'false'); seg.appendChild(b);
      });
      body.appendChild(seg);
    }
    var h = heading(up ? 'Create your free account' : reset ? 'Forgot your password?' : 'Log in'); body.appendChild(h);
    var names = {monthly:'Monthly', quarterly:'3 months', founding:'Founding Member'};
    body.appendChild(el('p', null, up ? (names[plan] ? 'You picked ' + names[plan] + '. Make your free account first, then finish your plan.' : 'Free forever. No credit card. Your progress is saved to your account, on any phone or computer.')
      : reset ? 'We’ll email you a link. It opens in your phone’s own browser: choose a new password there, then come back here and log in.'
      : 'Your progress comes with you.'));
    var f = el('form'); f.noValidate = true;
    var em = field('ih-email', 'Email', {type:'email', name:'email', autocomplete:'email', inputmode:'email', autocapitalize:'none', autocorrect:'off', spellcheck:'false'});
    em.input.value = email; em.input.addEventListener('input', function(){ email = em.input.value; });
    f.appendChild(em.box);
    var pw = reset ? null : field('ih-pw', 'Password', {type:'password', name:'password', autocomplete:up ? 'new-password' : 'current-password', autocapitalize:'none'}, up ? 'At least 8 characters.' : null);
    if (pw) f.appendChild(pw.box);
    if (up) {
      var c = el('label', 'ih-check'), cb = el('input'); cb.type = 'checkbox'; cb.checked = optIn; cb.addEventListener('change', function(){ optIn = cb.checked; });
      c.appendChild(cb); c.appendChild(el('span', null, 'Email me study tips and RNJoy Prep news (optional)')); f.appendChild(c);
    }
    var msg = note(); f.appendChild(msg.box);
    var label = up ? 'Create my free account' : reset ? 'Email me a reset link' : 'Log in';
    var go = el('button', 'ih-btn', label); go.type = 'submit'; f.appendChild(go);
    f.addEventListener('submit', function(ev){
      ev.preventDefault();
      if (go.disabled) return;
      var mail = em.input.value.trim(), pass = pw ? pw.input.value : '';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) { msg.set('Enter your email address, like name@example.com.', true); em.input.focus(); return; }
      if (pw && !pass) { msg.set('Enter your password.', true); pw.input.focus(); return; }
      if (up && pass.length < 8) { msg.set('Choose a password with at least 8 characters.', true); pw.input.focus(); return; }
      if (!up) { send(mail); return; }
      msg.set('');
      load().then(function(){ check(mail, emailFix(mail)); }, function(){ msg.set('That didn’t load. Check your connection and try again.', true); });
      function send(mail){
        go.disabled = true; go.textContent = 'Please wait…'; msg.set('');
        function again(){ go.disabled = false; go.textContent = label; }
        load().catch(function(){ throw new Error('That didn’t load. Check your connection and try again.'); }).then(function(){
          return up ? Account.signUp(mail, pass, optIn) : reset ? Account.recover(mail) : Account.signIn(mail, pass);
        }).then(function(r){
          if (reset) { again(); msg.set('If there’s an account for ' + mail + ', we’ve emailed it a link. It can take a minute; check your spam folder too.'); return; }
          if (up && r.confirm) { pending = {email:mail, password:pass}; listen(); waiting(); return; }
          return app(plan ? 'account' : 'home', up ? 'Your account is ready. Welcome to RNJoy Prep! Your progress saves to it automatically.' : 'You’re logged in. Your progress syncs to your account automatically.');
        }).catch(function(er){
          if (typeof Account !== 'undefined' && Account.signedIn()) { opening(plan ? 'account' : 'home'); return; }   /* the account is fine, only the app didn't load */
          again(); msg.set(er.message, true);
        });
      }
      /* "Is this right?" before the account is made, so a typo can't lock anyone out (the same step as in js/account.js). The form stays
         underneath, so "Change it" and any error come back to it with everything still filled in. */
      function check(mail, fix){
        var kids = Array.prototype.slice.call(body.children), box = el('div', 'ih-check-mail');
        kids.forEach(function(k){ k.hidden = true; }); h.id = '';
        function back(){ box.remove(); h.id = 'ih-h'; kids.forEach(function(k){ k.hidden = false; }); }
        function use(m){ back(); em.input.value = email = m; send(m); }
        var t = heading(fix ? 'Check your email address' : 'Is this right?'); box.appendChild(t);
        var p = el('p', 'ih-mail'); if (fix) p.appendChild(document.createTextNode('You typed ')); p.appendChild(el('b', null, mail));
        if (fix) { p.appendChild(document.createTextNode('. Did you mean ')); p.appendChild(el('b', null, fix)); p.appendChild(document.createTextNode('?')); }
        box.appendChild(p); box.appendChild(el('p', 'ih-small', 'You’ll use it to log in and to reset your password.'));
        box.appendChild(button('ih-btn', fix ? 'Yes, use ' + fix : 'Yes, create my account', function(){ use(fix || mail); }));
        if (fix) box.appendChild(button('ih-btn ghost', 'No, keep ' + mail, function(){ use(mail); }));
        box.appendChild(button('ih-link', 'Change it', function(){ back(); em.input.focus(); }));
        body.appendChild(box); panel.scrollTop = 0; focus(t);
      }
    });
    body.appendChild(f);
    if (view === 'login') body.appendChild(button('ih-link', 'Forgot your password?', function(){ view = 'reset'; form(); }));
    if (reset) body.appendChild(button('ih-link', '‹ Back to log in', function(){ view = 'login'; form(); }));
    if (up) {
      var t = el('p', 'ih-small'); t.innerHTML = 'By creating an account you agree to the <a href="terms.html">Terms</a> and <a href="privacy.html">Privacy Policy</a>.'; body.appendChild(t);
      body.appendChild(button('ih-link', 'Skip for now: explore free', function(){
        load().then(function(){ if (typeof formSeen === 'function' && formSeen('signup_form_shown')) formCount('signup_form_skip'); Account.dropPlan(); return app('home'); })
          .catch(function(er){ msg.set(er.message || 'That didn’t load. Check your connection and try again.', true); });
      }));
    }
    body.appendChild(browserLink());
    focus(h);
  }

  /* ---------- waiting for the email to be confirmed ---------- */
  function waiting(){
    body.textContent = '';
    var h = heading('One step left: check your email'); body.appendChild(h);
    var p = el('p'); p.appendChild(document.createTextNode('We sent a link to ')); p.appendChild(el('b', null, pending.email)); p.appendChild(document.createTextNode('. Tap it to confirm your account, then come back to ' + inAppName() + '. You’ll be logged in here by itself.')); body.appendChild(p);
    body.appendChild(el('p', 'ih-small', 'The link opens in your phone’s own browser. That’s normal. No email after a minute? Check your spam folder.'));
    var msg = note(); body.appendChild(msg.box);
    var b = button('ih-btn', 'I confirmed it: log me in', function(){
      b.disabled = true; b.textContent = 'Checking…';
      tryLogin(true).catch(function(er){ b.disabled = false; b.textContent = 'I confirmed it: log me in'; msg.set(er.message, true); });
    });
    body.appendChild(b);
    body.appendChild(button('ih-btn ghost', 'Start studying while I wait', function(){
      app('home', 'One step left: tap the link we emailed to ' + pending.email + ', then come back here. Your progress is saved to your account once you’re logged in.').catch(function(er){ msg.set(er.message, true); });
    }));
    body.appendChild(button('ih-link', 'Wrong email? Go back', function(){ pending = null; view = 'signup'; form(); }));
    focus(h);
  }
  function tryLogin(tapped){
    if (!pending) return Promise.resolve(false);
    if (Account.signedIn()) { pending = null; return Promise.resolve(false); }
    if (trying) return trying;
    if (!tapped && Date.now() - lastTry < 4000) return Promise.resolve(false);
    lastTry = Date.now();
    var who = pending;
    trying = Account.signIn(who.email, who.password).then(function(){
      trying = null; pending = null;
      var text = 'Your email is confirmed and you’re logged in. Welcome to RNJoy Prep!';
      if (window.rnjoyAppHere) { setTimeout(function(){ Account.setNotice({bad:false, text:text}); }, 60); return true; }
      return app(plan ? 'account' : 'home', text);
    }, function(er){
      trying = null;
      var code = er.body && (er.body.error_code || er.body.code);
      if (code === 'email_not_confirmed' || /confirm your email/i.test(er.message)) throw new Error('Not confirmed yet. Open the link in the email we sent to ' + who.email + ', then try again.');
      if (code === 'invalid_credentials') pending = null;   /* the password was changed meanwhile: log in by hand */
      throw er;
    });
    return trying;
  }
  function look(){ if (document.visibilityState !== 'hidden' && pending) tryLogin(false).catch(function(){}); }
  var listening = false;
  function listen(){ if (listening) return; listening = true; document.addEventListener('visibilitychange', look); window.addEventListener('focus', look); window.addEventListener('pageshow', look); }

  /* ---------- the app, on this page ---------- */
  function app(screen, notice){
    if (starting) return Promise.resolve();
    starting = true;
    return load().then(function(){ return Promise.race([fetch('app.html', {cache:'no-cache'}), new Promise(function(ok, no){ setTimeout(function(){ no(new Error('slow')); }, 25000); })]); }).then(function(r){ if (!r.ok) throw new Error('app'); return r.text(); }).then(function(html){
      var d = new DOMParser().parseFromString(html, 'text/html');
      if (!d.getElementById('root')) throw new Error('app');
      if (screen) Account.openAt(screen);
      /* The app opens where the tap said, not where the page's own address points (a ?try10 or ?quiz link stays there while its panel is open).
         A #crash link stays for someone who signs up from it, but never wins over a tap on Think it through. The note is what a refresh reads (LinkKeep, js/core.js). */
      if (screen) {
        try { history.replaceState(history.state, '', location.pathname + location.search.replace(/([?&])(try10|quiz|think)(=[^&]*)?(?=&|$)/gi, '$1').replace(/&{2,}/g, '&').replace('?&', '?').replace(/[?&]$/, '') + (screen === 'think' ? '' : location.hash)); } catch (err) {}
        try { if (screen === 'think') sessionStorage.setItem('rnjoy.link', JSON.stringify({to:'?think', t:Date.now()})); else sessionStorage.removeItem('rnjoy.link'); } catch (err) {}
      }
      if (notice) Account.setNotice({bad:false, text:notice});
      try { sessionStorage.setItem(OPEN_KEY, '1'); } catch (err) {}
      start(d);
    }).catch(function(){ starting = false; throw new Error('RNJoy Prep didn’t open. Check your connection and try again.'); });
  }
  function start(d){
    var scripts = Array.prototype.slice.call(d.querySelectorAll('script')), head = '';
    Array.prototype.forEach.call(d.head.children, function(n){ if (/^(META|TITLE|LINK)$/.test(n.tagName)) head += n.outerHTML; });
    /* A fresh document on the same address: the landing page, its styles and its tap handlers are gone, and only the app is left */
    document.open();
    document.write('<!doctype html><html lang="en"><head>' + head + '<link rel="stylesheet" href="css/inapp.css"></head><body><div id="root"><div class="ih-splash" role="status"><img src="icons/icon-192.png" alt=""><p>Opening RNJoy Prep…</p><div class="ih-track" aria-hidden="true"><i></i></div></div></div></body></html>');
    document.close();
    panel = body = null; listening = false;
    window.rnjoyAppHere = {noPdf:function(what){ say(what === 'plan' ? inAppName() + ' can’t save PDFs. To save or print your plan, ' + HOW + ', log in, and open My Study Plan there.' + (typeof Account !== 'undefined' && Account.signedIn() ? '' : ' Log in here too, so your plan comes with you.') : inAppName() + ' can’t save PDFs. You can read every free sheet here. To save one as a PDF, ' + HOW + ', log in, and open the sheet there.'); }};
    if (pending) listen();
    document.addEventListener('click', links, true);
    var total = scripts.length, at = 0, failed = false;
    function bar(p){ var i = document.querySelector('.ih-track i'); if (i) i.style.width = Math.max(4, Math.round(p * 100)) + '%'; }
    function fail(){
      if (failed || !document.querySelector('.ih-splash')) return; failed = true;
      var s = document.querySelector('.ih-splash'); s.textContent = ''; s.appendChild(el('p', null, 'RNJoy Prep didn’t finish loading. Check your connection.'));
      s.appendChild(button('ih-btn', 'Try again', function(){ location.reload(); }));
    }
    function next(){
      bar(at / total * 0.7);
      if (at >= total) { left(); return; }
      var from = scripts[at++], src = from.getAttribute('src'), s = document.createElement('script');
      if (!src) {
        s.textContent = from.textContent; document.body.appendChild(s);
        /* the published app.html lists its scripts for js/premium-boot.js. The account code is already running here, and a second copy would
           refresh the same log-in twice, so it is left out. */
        if (window.RNJOY_APP_SCRIPTS) window.RNJOY_APP_SCRIPTS = window.RNJOY_APP_SCRIPTS.filter(function(x){ return x !== 'js/account.js'; });
        next(); return;
      }
      if (src === 'js/account.js') { next(); return; }
      s.src = src; s.onload = next; s.onerror = fail; document.body.appendChild(s);
    }
    /* js/premium-boot.js loads the rest by itself: watch until the app has drawn over the "Opening" screen */
    function left(){
      var t0 = Date.now();
      (function watch(){ if (!document.querySelector('.ih-splash')) { starting = false; return; } bar(0.7 + Math.min(0.28, (Date.now() - t0) / 30000)); if (Date.now() - t0 > 45000) { fail(); return; } setTimeout(watch, 200); })();
    }
    next();
  }

  /* Links to our other pages (Terms, Privacy...) would leave this page, and TikTok blocks that: show the page here instead */
  function links(ev){
    var a = ev.target.closest && ev.target.closest('a[href]'); if (!a || a.target === '_blank') return;
    var url; try { url = new URL(a.getAttribute('href'), location.href); } catch (err) { return; }
    if (url.origin !== location.origin) return;
    var m = /\/(terms|privacy|refund|how-questions-are-made)\.html$/.exec(url.pathname);
    if (m) { ev.preventDefault(); ev.stopPropagation(); read(m[1] + '.html'); }
    else if (/\/cheat\.html$/.test(url.pathname) && window.rnjoyAppHere) { ev.preventDefault(); ev.stopPropagation(); rnjoyAppHere.noPdf(); }
  }
  function read(page){
    var back = document.activeElement, box = el('div', 'ih'), bar = el('div', 'ih-bar'), b = el('div', 'ih-body'), my = Date.now();
    box.style.zIndex = 125; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'RNJoy Prep');
    function shut(){ box.remove(); document.removeEventListener('keydown', keys, true); if (back && back.focus) focus(back); }
    function keys(ev){ if (ev.key === 'Escape') { ev.stopImmediatePropagation(); shut(); } }
    var x = button('ih-close', '✕ Close', shut);
    bar.appendChild(el('p', null, 'RNJoy Prep')); bar.appendChild(x); b.appendChild(el('p', null, 'Loading…')); box.appendChild(bar); box.appendChild(b); document.body.appendChild(box);
    document.addEventListener('keydown', keys, true); focus(x);
    fetch(page).then(function(r){ if (!r.ok) throw 0; return r.text(); }).then(function(html){
      var art = new DOMParser().parseFromString(html, 'text/html').querySelector('article, main'); if (!art) throw 0;
      b.textContent = ''; b.appendChild(document.importNode(art, true));
    }).catch(function(){ b.textContent = ''; b.appendChild(el('p', null, 'That page didn’t load. Check your connection and try again.')); });
  }
  document.addEventListener('click', function(ev){ if (panel && !panel.hidden && panel.contains(ev.target) || ev.target.closest && ev.target.closest('.ih')) links(ev); }, true);

  load().catch(function(){});   /* ready before the first tap */
  return {open:open, app:app, say:say, load:load, OPEN_KEY:OPEN_KEY, signedIn:function(){ return typeof Account !== 'undefined' && Account.signedIn(); }};
})();
