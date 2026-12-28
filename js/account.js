/* RNJoy Prep: accounts (Supabase Auth): sign up, log in, log out, forgot password, the Account screen in Me, and deleting an account.
 * No libraries: it talks to Supabase with fetch. Studying never needs an account or the internet; only signing in and upgrading do.
 * Study progress always stays in this browser: logging out and deleting an account never remove it. While signed in, js/sync.js also keeps a copy in the account. */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 25000); }, 2000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

/* The Supabase project "rnjoyprep". Both values are public by design (they are in every visitor's browser);
 * the database rules from Stage 1 decide what they can do. The secret service key is never put here. */
var SUPABASE = {
  url: 'https://sctvrpgxbfnyavnoumic.supabase.co',             /* Project URL */
  key: 'sb_publishable_emE4FY0uOcBgd-iSdYw4kw_VIcZHrJi'        /* publishable key (public by design) */
};
/* For testing on this computer only: localStorage 'rnjoy.supabase.dev' = '{"url":"…","key":"…"}' points the app at a test server. */
(function(){
  if (!/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) return;
  try { var dev = JSON.parse(localStorage.getItem('rnjoy.supabase.dev') || 'null'); if (dev && dev.url) SUPABASE = dev; } catch (err) {}
})();

var ACCOUNT_KEYS = {session:'rnjoy.session.v1', profile:'rnjoy.profile.v1', flag:'rnjoy.auth.v1', wantPlan:'rnjoy.wantPlan'};
var PASSWORD_MIN = 8;
/* TikTok, Instagram, Facebook and other apps' built-in browsers (the same check as js/landing.js). There the sign-up form is a panel on
 * the landing page and the app opens on that same page (js/inapp.js), because TikTok blocks a move to app.html. */
var IN_APP = !!(window.RNJOY_INAPP || /musical_ly|Bytedance|TikTok|trill_|Instagram|FBAN|FBAV|FB_IAB|Snapchat|LinkedInApp|Pinterest/i.test(navigator.userAgent));
function inAppName(){
  var ua = navigator.userAgent;
  return /musical_ly|Bytedance|TikTok|trill_/i.test(ua) ? 'TikTok' : /Instagram/i.test(ua) ? 'Instagram' : /FBAN|FBAV|FB_IAB/i.test(ua) ? 'Facebook' :
    /Snapchat/i.test(ua) ? 'Snapchat' : /LinkedInApp/i.test(ua) ? 'LinkedIn' : /Pinterest/i.test(ua) ? 'Pinterest' : 'This app';
}

/* Catches common typing slips in an email's ending and gives back the likely address, or '' if it looks fine: gmial.com, gmail.co,
 * yaho.com, hotmial.con, school.eud. Only ever a suggestion: the student chooses (both sign-up forms, here and in js/inapp.js). */
function emailFix(email){
  var m = /^([^@\s]+)@([^@\s]+)$/.exec(String(email || '').trim()); if (!m) return '';
  var dom = m[2].toLowerCase().replace(/\.+$/, ''), dot = dom.indexOf('.'); if (dot < 1) return '';
  var name = dom.slice(0, dot), end = dom.slice(dot + 1);
  var REAL = ['ymail', 'mail', 'email', 'gmx'];   /* real mail services one letter away from a bigger one */
  var big = ['gmail', 'yahoo', 'hotmail', 'outlook', 'icloud'].filter(function(b){ return name === b || REAL.indexOf(name) === -1 && oneSlip(name, b); })[0];
  if (big) {
    name = big;
    if (/^(gmail|icloud)$/.test(big) || /^(co|cm|om|cmo|ocm|c|com\.com)$/.test(end)) end = 'com';   /* Gmail and iCloud only end in .com; the others also have yahoo.co.uk, hotmail.fr... */
  } else if (/^(aol|live|msn|ymail)$/.test(name) && /^(co|cm|om)$/.test(end)) end = 'com';
  end = end.replace(/(^|\.)(con|cim|vom|xom|cpm|comm|coom|cmo|ocm|conm|comn)$/, '$1com').replace(/(^|\.)(eud|edi|edy|eduu|ude)$/, '$1edu');   /* no such endings exist */
  var fixed = name + '.' + end;
  return fixed === dom ? '' : m[1] + '@' + fixed;
}
/* One letter missing, extra, wrong, or two neighbors swapped */
function oneSlip(a, b){
  if (Math.abs(a.length - b.length) > 1) return false;
  var i = 0; while (i < a.length && a[i] === b[i]) i++;
  var x = a.slice(i), y = b.slice(i);
  return x.slice(1) === y || x === y.slice(1) || x.slice(1) === y.slice(1) || x[0] === y[1] && x[1] === y[0] && x.slice(2) === y.slice(2);
}

/* The plan a profile really has right now. Premium from a time-limited code (promo_until) counts as Free as soon as its time is up,
 * unless the student is also paying, so access ends on time even before the server's hourly clean-up sets the plan back to Free. */
var LIVE_SUB = ['active', 'trialing', 'past_due'];
function promoActive(p){ return !!(p && p.plan === 'premium' && p.promo_until && new Date(p.promo_until).getTime() > Date.now()); }
function planOf(p){
  if (!p || !p.plan) return 'free';
  if (p.plan === 'premium' && p.promo_until && !promoActive(p) && LIVE_SUB.indexOf(p.subscription_status) === -1) return 'free';
  return p.plan;
}

/* ---------- Devices: up to 2 per account (supabase/migrations/20261116000003_devices.sql) ----------
 * Each browser keeps one random device ID. On log-in, on opening and while syncing, the app checks in: the server says
 * ok, limit (2 other devices are signed in: pick one to sign out) or signed_out (another device signed this one out). */
var DEVICE_KEY = 'rnjoy.device.v1', DEVICE_MAX = 2, DEVICE_CHECK_MS = 60000;
var deviceIdNow = null;
function deviceId(){
  if (deviceIdNow) return deviceIdNow;
  try { deviceIdNow = localStorage.getItem(DEVICE_KEY); } catch (err) {}
  if (!deviceIdNow || !/^[A-Za-z0-9-]{8,64}$/.test(deviceIdNow)) {
    var hex = '';
    try { var a = new Uint8Array(16); crypto.getRandomValues(a); for (var i = 0; i < a.length; i++) hex += (a[i] < 16 ? '0' : '') + a[i].toString(16); }
    catch (err) { for (var j = 0; j < 32; j++) hex += Math.floor(Math.random() * 16).toString(16); }
    deviceIdNow = 'd-' + hex;
    try { localStorage.setItem(DEVICE_KEY, deviceIdNow); } catch (err) {}
  }
  return deviceIdNow;
}
/* "iPhone Safari", "Mac Chrome", "Android phone Chrome", "Windows Edge (app)" */
function deviceName(){
  var ua = (typeof navigator !== 'undefined' && navigator.userAgent) || '', touch = typeof navigator !== 'undefined' && navigator.maxTouchPoints > 1;
  var os = /iPad/.test(ua) || /Macintosh/.test(ua) && touch ? 'iPad' : /iPhone|iPod/.test(ua) ? 'iPhone' : /Android/.test(ua) ? (/Mobile/.test(ua) ? 'Android phone' : 'Android tablet')
    : /CrOS/.test(ua) ? 'Chromebook' : /Windows/.test(ua) ? 'Windows' : /Macintosh/.test(ua) ? 'Mac' : /Linux/.test(ua) ? 'Linux' : 'Device';
  var br = IN_APP && inAppName() !== 'This app' ? inAppName() : /Edg(e|A|iOS)?\//.test(ua) ? 'Edge' : /SamsungBrowser/.test(ua) ? 'Samsung Internet' : /OPR\/|Opera/.test(ua) ? 'Opera' : /Firefox|FxiOS/.test(ua) ? 'Firefox'
    : /CriOS|Chrome/.test(ua) ? 'Chrome' : /Safari/.test(ua) ? 'Safari' : '';
  var app = false; try { app = window.matchMedia && matchMedia('(display-mode: standalone)').matches || navigator.standalone === true; } catch (err) {}
  return (os + (br ? ' ' + br : '') + (app ? ' (app)' : '')).slice(0, 60);
}
/* "just now", "5 minutes ago", "3 hours ago", "yesterday", "4 days ago", or the date */
function deviceAgo(iso){
  var t = new Date(iso).getTime(); if (!isFinite(t)) return '';
  var m = Math.max(0, Math.round((Date.now() - t) / 60000));
  if (m < 2) return 'just now';
  if (m < 60) return m + ' minutes ago';
  var h = Math.round(m / 60); if (h < 24) return h === 1 ? '1 hour ago' : h + ' hours ago';
  var d = Math.round(h / 24); if (d === 1) return 'yesterday'; if (d < 30) return d + ' days ago';
  return 'on ' + fmtDate(iso);
}
var SIGNED_OUT_ELSEWHERE = 'You were signed out because this account was used on another device. Log in again to use your account here. Your study progress on this device is still saved.';

var Account = (function(){
  function read(k){ try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (err) { return null; } }
  function write(k, v){ try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch (err) {} }

  /* deviceGate: null, {checking:true} while a log-in is being checked, or {devices:[...]} when 2 other devices are signed in.
   * kicked: true right after another device signed this one out. */
  var state = {session:read(ACCOUNT_KEYS.session), profile:read(ACCOUNT_KEYS.profile), recovery:false, notice:null, deviceGate:null, kicked:false};
  var listeners = [], openOnLoad = null;

  function emit(){ listeners.slice().forEach(function(fn){ fn(state); }); }
  function set(patch){
    state = Object.assign({}, state, patch);
    if ('session' in patch) {
      write(ACCOUNT_KEYS.session, state.session);
      /* the landing page sends anyone with this key straight to the app */
      try { if (state.session) localStorage.setItem(ACCOUNT_KEYS.flag, '1'); else localStorage.removeItem(ACCOUNT_KEYS.flag); } catch (err) {}
    }
    if ('profile' in patch) write(ACCOUNT_KEYS.profile, state.profile);
    emit();
  }
  function configured(){ return !!(SUPABASE.url && SUPABASE.key); }
  function redirectUrl(){ return location.origin + location.pathname.replace(/[^/]*$/, '') + 'app.html'; }
  /* Back from Stripe: app.html, or in TikTok and other apps' browsers the landing page, which opens the app by itself (js/landing.js) */
  function returnUrl(){ return IN_APP ? location.origin + location.pathname.replace(/[^/]*$/, '') : redirectUrl(); }
  /* Go to Stripe's page. TikTok and other apps' browsers may block it: still on this page after 8 seconds means it didn't open, so say why
   * and how to pay in a real browser. (In a real browser nothing changes: the page simply leaves.) */
  function leaveFor(url, todo){
    location.href = url;
    if (!IN_APP) return null;
    return new Promise(function(ok, no){
      setTimeout(function(){ no(new Error(inAppName() + ' didn’t open the secure payment page. Tap ••• (top right), then Open in browser, log in and ' + todo + ' there.')); }, 8000);
    });
  }

  /* Friendly words for the errors people actually hit. */
  function friendly(body, status){
    var code = body && (body.error_code || body.code || body.error) || '', msg = body && (body.msg || body.message || body.error_description) || '';
    if (code === 'otp_expired' || /expired|link is invalid/i.test(msg)) return 'That link has expired or was already used. Log in below, or tap “Forgot your password?” to get a new link.';
    if (code === 'invalid_credentials' || code === 'invalid_grant' && /credential|password/i.test(msg)) return 'That email and password don’t match. Check them and try again.';
    if (code === 'email_not_confirmed' || /not confirmed/i.test(msg)) return 'Please confirm your email first: open the link we sent you, then log in.';
    if (code === 'user_already_exists' || code === 'email_exists' || /already registered/i.test(msg)) return 'There’s already an account with this email. Log in instead.';
    if (code === 'weak_password' || /password/i.test(msg) && /least|weak|short/i.test(msg)) return 'Choose a stronger password: at least ' + PASSWORD_MIN + ' characters.';
    if (code === 'same_password') return 'Your new password must be different from your old one.';
    if (code === 'email_address_invalid' || /invalid.*email address|email address.*invalid/i.test(msg)) return 'That email address doesn’t look right.';
    if (/rate|too many/i.test(code + ' ' + msg) || status === 429) return 'Too many tries in a short time. Wait a minute, then try again.';
    if (status >= 500) return 'Our server had a problem. Please try again in a minute.';
    return msg || 'Something went wrong. Please try again.';
  }
  function offlineError(){ var er = new Error('You’re offline. Signing in needs the internet, but you can keep studying.'); er.offline = true; return er; }

  var CALL_WAIT_MS = 20000;
  function slowError(){ return new Error('This is taking too long. Check your connection and try again.'); }

  /* ownWords: our own server functions write messages for people, so show them as they are */
  function call(path, opts){
    opts = opts || {};
    if (!configured()) return Promise.reject(new Error('Accounts aren’t switched on yet.'));
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return Promise.reject(offlineError());
    var headers = Object.assign({apikey:SUPABASE.key, 'Content-Type':'application/json'}, opts.headers || {});
    if (opts.token) headers.Authorization = 'Bearer ' + opts.token;
    /* A connection that hangs: stop waiting for an answer, so no button or sync waits forever. A big save on a slow phone gets longer. Once the answer has
       started to arrive (a Premium pack can be large) it isn't cut off. */
    var body = opts.body ? JSON.stringify(opts.body) : undefined, stop = typeof AbortController === 'function' ? new AbortController() : null, late = false, t = null;
    var wait = new Promise(function(ok, no){ t = setTimeout(function(){ late = true; no(slowError()); if (stop) stop.abort(); }, CALL_WAIT_MS + (body ? body.length / 10 : 0)); });
    return Promise.race([wait, fetch(SUPABASE.url.replace(/\/$/, '') + path, Object.assign({method:opts.method || 'GET', headers:headers, body:body, cache:'no-store'}, stop ? {signal:stop.signal} : {}))])
      .then(function(res){ clearTimeout(t); return res; }, function(){ clearTimeout(t); throw late ? slowError() : offlineError(); })
      .then(function(res){
        return res.text().then(function(t){
          var body = null; try { body = t ? JSON.parse(t) : null; } catch (err) { body = {message:t}; }
          if (!res.ok) { var er = new Error(opts.ownWords && body && body.message || friendly(body, res.status)); er.status = res.status; er.body = body; throw er; }
          return body;
        });
      });
  }

  function keepSession(d){
    if (!d || !d.access_token) return null;
    var exp = Number(d.expires_at) || Math.floor(Date.now() / 1000) + (Number(d.expires_in) || 3600);
    var user = d.user || (state.session && state.session.user) || {};
    return {access_token:d.access_token, refresh_token:d.refresh_token, expires_at:exp, user:{id:user.id, email:user.email}};
  }
  function clearLocal(){ set({session:null, profile:null, recovery:false, notice:null, deviceGate:null}); }
  /* Log out on this device only (scope=local), so the account's other devices stay signed in. */
  function serverLogout(s){
    if (s && configured() && navigator.onLine !== false) fetch(SUPABASE.url.replace(/\/$/, '') + '/auth/v1/logout?scope=local', {method:'POST', headers:{apikey:SUPABASE.key, Authorization:'Bearer ' + s.access_token}}).catch(function(){});
  }
  function rpc(name, body, t){ return call('/rest/v1/rpc/' + name, {method:'POST', token:t, body:body}); }

  /* ---------- the 2-device limit ---------- */
  var lastCheck = 0, checking = null;
  /* login = true right after logging in (a device signed out earlier may then register again). Offline, or before the
   * Supabase step is done, the check quietly does nothing and studying carries on. */
  function checkIn(login){
    if (!state.session || !configured() || navigator.onLine === false) { if (state.deviceGate && state.deviceGate.checking) set({deviceGate:null}); return Promise.resolve(null); }
    if (checking) return checking;
    if (!login && !state.deviceGate && Date.now() - lastCheck < DEVICE_CHECK_MS - 10000) return Promise.resolve(null);
    lastCheck = Date.now();
    checking = token().then(function(t){ return rpc('device_check_in', {p_device:deviceId(), p_name:deviceName(), p_login:!!login}, t); })
      .then(function(r){
        var st = r && r.status;
        if (st === 'limit') set({deviceGate:{devices:Array.isArray(r.devices) ? r.devices : []}});
        else if (st === 'signed_out') kick();
        else if (state.deviceGate) set({deviceGate:null});
        return st || null;
      }, function(){ if (state.deviceGate && state.deviceGate.checking) set({deviceGate:null}); return null; })
      .then(function(st){ checking = null; return st; });
    return checking;
  }
  /* Another device chose to sign this one out. */
  function kick(){
    var s = state.session;
    clearLocal();
    serverLogout(s);
    set({kicked:true, notice:{bad:false, text:SIGNED_OUT_ELSEWHERE}});
  }

  /* A fresh access token, refreshed a minute before it runs out. Offline, the saved session is kept as it is. */
  var refreshing = null, spotsAsk = null;
  function token(){
    var s = state.session;
    if (!s) return Promise.reject(new Error('Please log in first.'));
    if (s.expires_at - 60 > Date.now() / 1000) return Promise.resolve(s.access_token);
    if (fromOtherTab()) return token();   /* each key works once: another tab may already have the next one */
    if (!refreshing) refreshing = call('/auth/v1/token?grant_type=refresh_token', {method:'POST', body:{refresh_token:s.refresh_token}})
      .then(function(d){ var ns = keepSession(d); set({session:ns}); return ns.access_token; })
      .catch(function(er){ if (er.status === 400 || er.status === 401) { if (fromOtherTab() && state.session) { refreshing = null; return token(); } clearLocal(); throw new Error('You were logged out. Please log in again.'); } throw er; })
      .then(function(t){ refreshing = null; return t; }, function(er){ refreshing = null; throw er; });
    return refreshing;
  }

  /* RNJoy Prep open in two tabs: a log-in, a log-out or a new key in the other tab counts here too. True when this tab took something. */
  function fromOtherTab(){
    var raw = null; try { raw = localStorage.getItem(ACCOUNT_KEYS.session); } catch (err) { return false; }
    var s = read(ACCOUNT_KEYS.session), was = state.session;
    if (!s) { if (raw || !was) return false; state = Object.assign({}, state, {session:null, profile:null, recovery:false, deviceGate:null}); emit(); return true; }
    if (!s.user || was && was.refresh_token === s.refresh_token) return false;
    var same = !!was && was.user.id === s.user.id;
    state = Object.assign({}, state, {session:s, profile:read(ACCOUNT_KEYS.profile)}, same ? {} : {recovery:false, kicked:false, deviceGate:{checking:true}}); emit();
    if (!same) { refreshProfile().catch(function(){}); checkIn(false); }
    return true;
  }
  if (typeof window !== 'undefined' && window.addEventListener) window.addEventListener('storage', function(ev){
    if (ev.key === ACCOUNT_KEYS.session) fromOtherTab();
    else if (ev.key === ACCOUNT_KEYS.profile && state.session) { var p = read(ACCOUNT_KEYS.profile); if (p && p.id === state.session.user.id && JSON.stringify(p) !== JSON.stringify(state.profile)) { state = Object.assign({}, state, {profile:p}); emit(); } }
  });

  function refreshProfile(){
    if (!state.session) return Promise.resolve(null);
    return token().then(function(t){
      return call('/rest/v1/profiles?select=*&id=eq.' + encodeURIComponent(state.session.user.id), {token:t});
    }).then(function(rows){
      var p = rows && rows[0] || null;
      set({profile:p});
      return p;
    });
  }

  function afterSignIn(d){
    var s = keepSession(d);
    if (!s) throw new Error('Something went wrong. Please try again.');
    set({session:s, recovery:false, kicked:false, deviceGate:{checking:true}});   /* nothing syncs until this device is checked in */
    if (typeof tourSetPending === 'function') tourSetPending();   /* first sign-up or log-in here: the app tour shows on Home (js/tour.js) */
    return Promise.all([refreshProfile().catch(function(){ return null; }), checkIn(true)]).then(function(){ return s; });
  }

  /* Links from Supabase emails come back as app.html#access_token=…&type=signup|recovery (or #error=…). Read them once, then tidy the address. */
  /* A plan picked on the landing page before signing up: after logging in, Account shows it so they can finish upgrading. */
  function wantsPlan(){ try { return !!sessionStorage.getItem(ACCOUNT_KEYS.wantPlan) && typeof FEATURES !== 'undefined' && FEATURES.upgrades; } catch (err) { return false; } }
  function readRedirect(){
    var h = location.hash || '';
    if (!/^#(access_token|error)=|[#&](access_token|error_description)=/.test(h)) {
      var back = /[?&](checkout|portal)=(success|cancel|done)\b/.exec(location.search || '');
      if (back) {   /* back from Stripe Checkout (Home, with the message on top) or the Customer Portal (Account, where it was opened) */
        openOnLoad = back[1] === 'checkout' ? 'home' : 'account';
        try { history.replaceState(history.state, '', location.pathname + h); } catch (err) {}
        if (back[2] === 'success') { try { sessionStorage.removeItem(ACCOUNT_KEYS.wantPlan); } catch (err) {} set({notice:{bad:false, text:'Thank you! Your payment went through. Premium is switching on…'}, waitingForPremium:true}); }
        else if (back[2] === 'cancel') set({notice:{bad:false, text:'No payment was taken. You’re still on the Free plan, and you can upgrade any time.'}});
        return;
      }
      var q = /[?&]account=(signup|login)\b/.exec(location.search || ''), plan = /[?&]plan=(monthly|quarterly|founding)\b/.exec(location.search || '');
      if (plan) { try { sessionStorage.setItem(ACCOUNT_KEYS.wantPlan, plan[1]); } catch (err) {} }
      if (q || plan) {
        openOnLoad = q ? q[1] : 'signup';
        try { history.replaceState(history.state, '', location.pathname + h); } catch (err) {}
      }
      return;
    }
    var p = {};
    h.slice(1).split('&').forEach(function(kv){ var i = kv.indexOf('='); if (i > 0) p[decodeURIComponent(kv.slice(0, i))] = decodeURIComponent(kv.slice(i + 1).replace(/\+/g, ' ')); });
    try { history.replaceState(history.state, '', location.pathname + location.search); } catch (err) {}
    openOnLoad = p.type === 'recovery' || wantsPlan() ? 'account' : 'home';   /* logged in from an email link: Home (Account only to choose a new password or finish a plan) */
    if (p.error || p.error_description) { openOnLoad = 'login'; set({notice:{bad:true, text:friendly({error_code:p.error_code, msg:p.error_description || p.error})}}); return; }
    var s = keepSession(p);
    if (p.type !== 'recovery' && typeof tourSetPending === 'function') tourSetPending();   /* confirmed by email link: the app tour shows on Home */
    set({session:s, recovery:p.type === 'recovery', kicked:false, deviceGate:{checking:true},
      notice:p.type === 'recovery' ? null : {bad:false, text:p.type === 'signup' ? 'Your email is confirmed and you’re logged in. Welcome to RNJoy Prep!' : 'You’re logged in.'}});
    call('/auth/v1/user', {token:s.access_token}).then(function(u){
      set({session:Object.assign({}, state.session, {user:{id:u.id, email:u.email}})});
      return Promise.all([refreshProfile(), checkIn(true)]);
    }).catch(function(){ if (state.deviceGate && state.deviceGate.checking) set({deviceGate:null}); });
  }

  return {
    configured:configured,
    get:function(){ return state; },
    subscribe:function(fn){ listeners.push(fn); return function(){ listeners = listeners.filter(function(x){ return x !== fn; }); }; },
    readRedirect:readRedirect,
    wantsPlan:wantsPlan,
    dropPlan:function(){ try { sessionStorage.removeItem(ACCOUNT_KEYS.wantPlan); } catch (err) {} },   /* "Skip for now": forget a plan picked on the landing page */
    takeOpen:function(){ var o = openOnLoad; openOnLoad = null; return o; },
    openAt:function(o){ openOnLoad = o; },   /* js/inapp.js: the screen the app opens on ('signup', 'login', 'account', 'home' or 'think') */
    clearNotice:function(){ if (state.notice) set({notice:null}); },
    setNotice:function(n){ set({notice:n, waitingForPremium:false}); },
    signedIn:function(){ return !!state.session; },
    /* While this device is waiting to be let in (2 other devices signed in), it gets no Premium and doesn't sync. */
    blocked:function(){ return !!state.deviceGate; },
    plan:function(){ return state.session && !state.deviceGate ? planOf(state.profile) : 'free'; },
    /* Signing up starts on the Free plan. If the project asks people to confirm their email, there's no session yet. */
    signUp:function(email, password, optIn){
      /* program: 'rn' or 'pn' if the student already picked one in the app (for the owner's sign-up report; nothing else) */
      var meta = {email_opt_in:!!optIn};
      try { if (typeof semNow !== 'undefined' && semNow && semNow.sem && typeof semPN === 'function') meta.program = semPN() ? 'pn' : 'rn'; } catch (err) {}
      return call('/auth/v1/signup?redirect_to=' + encodeURIComponent(redirectUrl()), {method:'POST', body:{email:email, password:password, data:meta}})
        .then(function(d){
          var u = d && (d.user || d);
          /* Supabase hides whether an email is already registered: a reply with no identities means it was */
          if (!(d && d.access_token) && u && Array.isArray(u.identities) && u.identities.length === 0) throw new Error(friendly({error_code:'user_already_exists'}));
          if (typeof rnjoyCount === 'function') { rnjoyCount('signup_form_created'); if (IN_APP) rnjoyCount('signup_form_created_inapp'); }   /* the names only (js/tally.js); _inapp: the ones made inside TikTok, Instagram or another app's browser */
          if (d && d.access_token) return afterSignIn(d).then(function(){ return {signedIn:true}; });
          return {confirm:true};
        });
    },
    signIn:function(email, password){
      return call('/auth/v1/token?grant_type=password', {method:'POST', body:{email:email, password:password}}).then(afterSignIn);
    },
    /* Log out on this device (it leaves the account's device list, freeing its place). Progress saved in this browser stays. */
    signOut:function(){
      var s = state.session;
      if (s && configured() && navigator.onLine !== false && s.expires_at - 5 > Date.now() / 1000) rpc('device_forget', {p_device:deviceId()}, s.access_token).catch(function(){});
      clearLocal();
      serverLogout(s);
      return Promise.resolve();
    },
    checkIn:checkIn,
    deviceId:deviceId,
    /* This account's signed-in devices, most recently used first (Me › Settings › Your devices). */
    devices:function(){
      return token().then(function(t){ return call('/rest/v1/user_devices?select=device_id,name,last_seen&signed_out_at=is.null&order=last_seen.desc', {token:t}); });
    },
    /* Sign out one of your devices: it logs out the next time it checks in. From the 2-device screen, this device then checks in again. */
    signOutDevice:function(id){
      return token().then(function(t){ return rpc('device_sign_out', {p_device:id}, t); })
        .then(function(){ if (state.deviceGate) { lastCheck = 0; return checkIn(true); } return null; });
    },
    recover:function(email){
      return call('/auth/v1/recover?redirect_to=' + encodeURIComponent(redirectUrl()), {method:'POST', body:{email:email}});
    },
    updatePassword:function(password){
      return token().then(function(t){ return call('/auth/v1/user', {method:'PUT', token:t, body:{password:password}}); })
        .then(function(){ set({recovery:false, notice:{bad:false, text:'Your new password is saved.'}}); });
    },
    refreshProfile:refreshProfile,
    userId:function(){ return state.session && state.session.user && state.session.user.id || null; },
    /* A signed-in request to the database (used by cloud sync, js/sync.js). */
    rest:function(path, opts){ return token().then(function(t){ return call(path, Object.assign({token:t}, opts || {})); }); },
    setEmailOptIn:function(on){
      return token().then(function(t){
        return call('/rest/v1/profiles?id=eq.' + encodeURIComponent(state.session.user.id), {method:'PATCH', token:t, headers:{Prefer:'return=representation'}, body:{email_opt_in:!!on}});
      }).then(function(rows){ if (rows && rows[0]) set({profile:rows[0]}); });
    },
    /* Cancels any active subscription first, then deletes the account and its saved data (the server does both). */
    deleteAccount:function(){
      return token().then(function(t){ return call('/functions/v1/delete-account', {method:'POST', token:t, body:{confirm:true}, ownWords:true}); })
        .then(function(){ clearLocal(); set({notice:{bad:false, text:'Your account has been deleted. Your study progress is still saved in this browser; you can keep studying on the Free plan without an account.'}}); });
    },
    /* Founding Member: are spots still open? The server answers only {open:true} or {open:false} (no numbers, which the app never shows).
     * An older server answered with counts; only "any left or not" is kept from it. Asked once per visit. */
    foundingSpots:function(){
      if (!spotsAsk) spotsAsk = call('/rest/v1/rpc/founding_spots', {method:'POST', body:{}}).then(function(d){
        if (d && typeof d.open === 'boolean') return {open:d.open};
        var r = Number(d && d.remaining);
        if (!(r >= 0)) throw new Error('bad answer');
        return {open:r > 0};
      }).catch(function(er){ spotsAsk = null; throw er; });
      return spotsAsk;
    },
    /* Explain It Like I’m 5: "What should we explain next?" Saved to the topic_requests table (signed-in students only, 3 a day;
     * the server checks both, and nobody can read requests back from the app). Setup: supabase/migrations/20261109000001_topic_requests.sql */
    requestTopic:function(text){
      var topic = String(text || '').trim().slice(0, 200);
      if (!topic) return Promise.reject(new Error('Type a topic first.'));
      return token().then(function(t){ return call('/rest/v1/topic_requests', {method:'POST', token:t, headers:{Prefer:'return=minimal'}, body:{topic:topic}}); })
        .catch(function(er){
          var b = er.body || {};
          if (/daily_limit/.test(b.message || '')) throw new Error('You’ve sent 3 requests today. Thank you! You can send more tomorrow.');
          if (b.code === '42P01' || b.code === 'PGRST205' || er.status === 404) throw new Error('Topic requests aren’t switched on yet. Please try again soon.');
          throw er;
        });
    },
    /* Stripe Checkout for a plan (monthly, quarterly or founding), connected in Stage 4. */
    checkout:function(plan){
      return token().then(function(t){ return call('/functions/v1/create-checkout', {method:'POST', token:t, body:{plan:plan, return_url:returnUrl()}, ownWords:true}); })
        .then(function(d){ if (d && d.url) return leaveFor(d.url, 'choose your plan'); else throw new Error('Upgrading isn’t open yet. Please check back soon.'); },
          function(er){ if (er.status === 404) throw new Error('Upgrading isn’t open yet. Please check back soon.'); throw er; });
    },
    /* A code: the server checks it, uses it up and sets the plan (lifetime, or Premium until a date for a time-limited code). */
    redeem:function(code){
      return token().then(function(t){ return call('/functions/v1/redeem-code', {method:'POST', token:t, body:{code:code}, ownWords:true}); })
        .then(function(d){ return refreshProfile().catch(function(){}).then(function(){ return d && d.message; }); },
          function(er){ if (er.status === 404 && !(er.body && er.body.result)) throw new Error('Codes can’t be redeemed yet. Please check back soon.'); throw er; });
    },
    /* Stripe's page for changing or cancelling a subscription (connected in Stage 4). */
    openPortal:function(){
      return token().then(function(t){ return call('/functions/v1/customer-portal', {method:'POST', token:t, body:{return_url:returnUrl()}, ownWords:true}); })
        .then(function(d){ if (d && d.url) return leaveFor(d.url, 'manage your subscription'); else throw new Error('Subscription management isn’t available yet.'); });
    }
  };
})();
Account.readRedirect();
/* Devices: check in when the app opens, every minute while it's on screen, and when it comes back to the front. */
if (Account.signedIn() && !Account.blocked()) Account.checkIn(false);
setInterval(function(){ if (document.visibilityState !== 'hidden') Account.checkIn(false); }, DEVICE_CHECK_MS);
window.addEventListener('focus', function(){ Account.checkIn(false); });
/* Check the plan once when the app opens (quietly; offline, the saved plan is used). */
if (Account.signedIn() && navigator.onLine !== false) Account.refreshProfile().catch(function(){});
/* Just paid: Stripe tells our server a moment later, so check a few times until Premium shows up. */
if (Account.get().waitingForPremium) (function(){
  var tries = 0;
  (function again(){
    Account.refreshProfile().catch(function(){}).then(function(p){
      var on = p && (planOf(p) === 'premium' || planOf(p) === 'lifetime');
      if (on) { Account.setNotice({bad:false, text:'Premium is on. Everything is unlocked. Enjoy!'}); return; }
      if (++tries < 15) setTimeout(again, 2000);
      else Account.setNotice({bad:false, text:'Your payment went through, but Premium is taking longer than usual to switch on. Reopen the app in a minute; if it still says Free, email hello@rnjoyprep.com.'});
    });
  })();
})();

/* React hook: the account state, re-rendering when it changes. */
function useAccount(){
  var s = useState(Account.get()); var st = s[0], setSt = s[1];
  useEffect(function(){ return Account.subscribe(setSt); }, []);
  return st;
}
function useOnline(){
  var s = useState(navigator.onLine !== false); var on = s[0], setOn = s[1];
  useEffect(function(){
    function up(){ setOn(true); } function down(){ setOn(false); }
    window.addEventListener('online', up); window.addEventListener('offline', down);
    return function(){ window.removeEventListener('online', up); window.removeEventListener('offline', down); };
  }, []);
  return on;
}

var PLAN_NAMES = {free:'Free', premium:'Premium', lifetime:'Lifetime'};
function planLabel(p){
  if (!p) return 'Free';
  var plan = planOf(p);
  return (PLAN_NAMES[plan] || 'Free') + (plan === 'premium' && p.founding_member ? ' · Founding Member' : '') + (plan === 'premium' && promoActive(p) ? ' · from a code' : '');
}
function fmtDate(iso){
  var d = new Date(iso); if (isNaN(d)) return '';
  return d.toLocaleDateString('en-US', {month:'long', day:'numeric', year:'numeric'});
}

/* Short line for the Account card in Me. */
function accountSummary(st){
  if (!st.session) return 'Keep your progress in sync';
  return (st.session.user.email || 'Signed in') + ' · ' + planLabel(st.profile) + ' plan';
}

function AccField(props){
  return e('div', {className:'acc-field'},
    e('label', {className:'acc-label', htmlFor:props.input.id}, props.label),
    e('input', Object.assign({className:'prog-input'}, props.input)),
    props.hint ? e('span', {className:'small muted'}, props.hint) : null);
}

function PasswordField(props){
  var s = useState(false); var show = s[0], setShow = s[1];
  return e('div', {className:'acc-field'},
    e('label', {className:'acc-label', htmlFor:props.id}, props.label),
    e('div', {className:'acc-pw'},
      e('input', {id:props.id, className:'prog-input', type:show ? 'text' : 'password', autoComplete:props.autoComplete, required:true, minLength:props.min || null, value:props.value, onChange:function(ev){ props.onChange(ev.target.value); }}),
      e('button', {type:'button', className:'link-btn acc-show', 'aria-pressed':show, 'aria-label':show ? 'Hide password' : 'Show password', onClick:function(){ setShow(!show); }}, show ? 'Hide' : 'Show')),
    props.hint ? e('span', {className:'small muted'}, props.hint) : null);
}

function Msg(props){
  if (!props.msg) return null;
  return e('div', {className:'verdict ' + (props.msg.bad ? 'bad' : 'good'), role:props.msg.bad ? 'alert' : 'status'}, props.msg.text);
}

/* Anonymous counts for the sign-up form (names only, js/tally.js), each at most once per browser tab: signup_form_shown when the Sign up
 * form is really on screen (not while the welcome message covers it), and signup_form_skip for "Skip for now: explore free".
 * A skip only counts where the form was counted, so the two can be compared. signup_form_created is counted in Account.signUp. */
var formCounted = {};
function formSeen(name){ try { return !!formCounted[name] || sessionStorage.getItem('rnjoy.' + name) === '1'; } catch (err) { return !!formCounted[name]; } }
function formCount(name){
  if (formSeen(name)) return;
  formCounted[name] = true;
  try { sessionStorage.setItem('rnjoy.' + name, '1'); } catch (err) {}
  if (typeof rnjoyCount === 'function') rnjoyCount(name);
}

/* The same kind of count, every time, with _inapp added inside TikTok, Instagram or another app's browser. */
function countWhere(name){ if (typeof rnjoyCount === 'function') rnjoyCount(name + (IN_APP ? '_inapp' : '')); }

/* Sign up / Log in / Forgot password, for someone who isn't signed in. */
function AccountSignedOut(props){
  var online = props.online;
  var vs = useState(props.start === 'login' ? 'login' : props.start === 'reset' ? 'reset' : 'signup'); var view = vs[0], setView = vs[1];
  var es = useState(''); var email = es[0], setEmail = es[1];
  var ps = useState(''); var pw = ps[0], setPw = ps[1];
  var os = useState(false); var optIn = os[0], setOptIn = os[1];
  var bs = useState(false); var busy = bs[0], setBusy = bs[1];
  var ms = useState(null); var msg = ms[0], setMsg = ms[1];
  var ds = useState(false); var sent = ds[0], setSent = ds[1];   /* account made, waiting for them to confirm the email */
  var cs = useState(null); var check = cs[0], setCheck = cs[1];   /* {email, fix}: "Is this right?" before the account is made, so a typo can't lock anyone out */
  useEffect(function(){ if (view === 'signup' && !props.covered) formCount('signup_form_shown'); }, [view, props.covered]);
  function skip(){ if (!sent && formSeen('signup_form_shown')) formCount('signup_form_skip'); props.onSkip(!sent); }
  function switchTo(v){ setView(v); setMsg(null); setPw(''); }
  function run(p, ok){
    setBusy(true); setMsg(null); Account.clearNotice();
    p.then(function(r){ setBusy(false); if (ok) ok(r); }, function(er){ setBusy(false); setMsg({bad:true, text:er.message}); });
  }
  function submit(ev){
    ev.preventDefault();
    var em = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) { setMsg({bad:true, text:'Enter your email address, like name@example.com.'}); return; }
    if (view !== 'reset' && !pw) { setMsg({bad:true, text:'Enter your password.'}); return; }
    if (view === 'signup') {
      if (pw.length < PASSWORD_MIN) { setMsg({bad:true, text:'Choose a password with at least ' + PASSWORD_MIN + ' characters.'}); return; }
      setMsg(null); setCheck({email:em, fix:emailFix(em)});
    } else if (view === 'login') run(Account.signIn(em, pw));
    else run(Account.recover(em), function(){ setMsg({bad:false, text:'If there’s an account for ' + em + ', we’ve emailed it a link to choose a new password. It can take a minute; check your spam folder too.'}); });
  }
  function create(em){
    setEmail(em); setCheck(null);
    run(Account.signUp(em, pw, optIn), function(r){
      if (r.confirm) { setSent(true); setPw(''); setMsg({bad:false, text:'Almost done! We sent an email to ' + em + '. Open the link in it to confirm your account, and you’ll be logged in.'}); }
    });
  }
  if (check) return e('div', {className:'panel stack', role:'group', 'aria-labelledby':'acc-check-h'},
    e('h2', {id:'acc-check-h', tabIndex:-1, style:{margin:0}, ref:function(n){ if (n && !n.dataset.seen) { n.dataset.seen = '1'; n.focus(); } }}, check.fix ? 'Check your email address' : 'Is this right?'),
    e('p', {style:{margin:0, overflowWrap:'anywhere'}}, check.fix ? 'You typed ' : '', e('b', null, check.email), check.fix ? '. Did you mean ' : '', check.fix ? e('b', null, check.fix) : null, check.fix ? '?' : ''),
    e('p', {className:'small muted', style:{margin:0}}, 'You’ll use it to log in and to reset your password.'),
    e('button', {type:'button', className:'btn btn-primary btn-block btn-main', style:{overflowWrap:'anywhere'}, onClick:function(){ create(check.fix || check.email); }}, check.fix ? 'Yes, use ' + check.fix : 'Yes, create my account'),
    check.fix ? e('button', {type:'button', className:'btn btn-ghost btn-block', style:{overflowWrap:'anywhere'}, onClick:function(){ create(check.email); }}, 'No, keep ' + check.email) : null,
    e('button', {type:'button', className:'link-btn', onClick:function(){ setCheck(null); setTimeout(function(){ var n = document.getElementById('acc-email'); if (n) n.focus(); }, 0); }}, 'Change it'));
  var title = view === 'signup' ? 'Create your free account' : view === 'login' ? 'Log in' : 'Forgot your password?';
  return e('div', {className:'stack'},
    props.onSkip && view !== 'reset' ? e('button', {type:'button', id:'acc-skip', className:'btn btn-ghost btn-block acc-skip', onClick:skip}, sent ? 'Explore free while you wait →' : 'Skip for now: explore free →') : null,
    view !== 'reset' ? e('div', {className:'seg', role:'group', 'aria-label':'Sign up or log in', style:{gridTemplateColumns:'1fr 1fr'}},
      e('button', {type:'button', 'aria-pressed':view === 'signup', onClick:function(){ switchTo('signup'); }}, 'Sign up'),
      e('button', {type:'button', 'aria-pressed':view === 'login', onClick:function(){ switchTo('login'); }}, 'Log in')) : null,
    e('form', {className:'panel stack', onSubmit:submit, noValidate:true},
      e('h2', {style:{margin:0}}, title),
      view === 'signup' ? e('p', {className:'small muted', style:{margin:0}}, 'Free forever. No credit card. Your progress already on this device stays as it is.') : null,
      view === 'reset' ? e('p', {className:'small muted', style:{margin:0}}, 'Enter your account email and we’ll send you a link to choose a new password.') : null,
      e(AccField, {label:'Email', input:{id:'acc-email', type:'email', autoComplete:'email', required:true, inputMode:'email', value:email, onChange:function(ev){ setEmail(ev.target.value); }}}),
      view !== 'reset' ? e(PasswordField, {id:'acc-pw', label:'Password', value:pw, onChange:setPw, min:view === 'signup' ? PASSWORD_MIN : null,
        autoComplete:view === 'signup' ? 'new-password' : 'current-password', hint:view === 'signup' ? 'At least ' + PASSWORD_MIN + ' characters.' : null}) : null,
      view === 'signup' ? e('label', {className:'check-item check-toggle' + (optIn ? ' on' : '')},
        e('input', {type:'checkbox', checked:optIn, onChange:function(){ setOptIn(!optIn); }}),
        e('span', null, 'Email me study tips and RNJoy Prep news. ', e('span', {className:'small muted'}, 'Optional. You can change this any time in Me → Account.'))) : null,
      !online ? e('div', {className:'verdict amber-v', role:'status'}, 'You’re offline. Signing in needs the internet, but you can keep studying.') : null,
      e(Msg, {msg:msg}),
      e('button', {type:'submit', className:'btn btn-primary btn-block btn-main', disabled:busy || !online},
        busy ? 'Please wait…' : view === 'signup' ? 'Create my free account' : view === 'login' ? 'Log in' : 'Email me a reset link'),
      view === 'login' ? e('button', {type:'button', className:'link-btn', onClick:function(){ switchTo('reset'); }}, 'Forgot your password?') : null,
      view === 'reset' ? e('button', {type:'button', className:'link-btn', onClick:function(){ switchTo('login'); }}, '‹ Back to log in') : null),
    e('p', {className:'small muted', style:{margin:0}}, 'Have an access code? Sign up or log in first, then choose Redeem a code.'),
    view === 'signup' ? e('p', {className:'small muted'}, 'By creating an account you agree to the ', e('a', {href:'terms.html'}, 'Terms'), ' and ', e('a', {href:'privacy.html'}, 'Privacy Policy'), '.') : null);
}

/* After a password-reset link: choose the new password. */
function AccountNewPassword(props){
  var ps = useState(''); var pw = ps[0], setPw = ps[1];
  var bs = useState(false); var busy = bs[0], setBusy = bs[1];
  var ms = useState(null); var msg = ms[0], setMsg = ms[1];
  function submit(ev){
    ev.preventDefault();
    if (pw.length < PASSWORD_MIN) { setMsg({bad:true, text:'Choose a password with at least ' + PASSWORD_MIN + ' characters.'}); return; }
    setBusy(true); setMsg(null);
    Account.updatePassword(pw).catch(function(er){ setBusy(false); setMsg({bad:true, text:er.message}); });
  }
  return e('form', {className:'panel stack', onSubmit:submit, noValidate:true},
    e('h2', {style:{margin:0}}, 'Choose a new password'),
    e(PasswordField, {id:'acc-newpw', label:'New password', value:pw, onChange:setPw, min:PASSWORD_MIN, autoComplete:'new-password', hint:'At least ' + PASSWORD_MIN + ' characters.'}),
    !props.online ? e('div', {className:'verdict amber-v', role:'status'}, 'You’re offline. Connect to the internet to save a new password.') : null,
    e(Msg, {msg:msg}),
    e('button', {type:'submit', className:'btn btn-primary btn-block', disabled:busy || !props.online}, busy ? 'Saving…' : 'Save my new password'));
}

/* Me → Account → Redeem a code (lifetime access, or Premium for a set number of months). */
function RedeemCode(props){
  var os = useState(false); var open = os[0], setOpen = os[1];
  var cs = useState(''); var code = cs[0], setCode = cs[1];
  var bs = useState(false); var busy = bs[0], setBusy = bs[1];
  var ms = useState(null); var msg = ms[0], setMsg = ms[1];
  if (!open) return e('button', {className:'btn btn-ghost btn-block', onClick:function(){ setOpen(true); setMsg(null); }}, 'Redeem a code');
  function submit(ev){
    ev.preventDefault();
    if (!code.trim()) { setMsg({bad:true, text:'Type your code first.'}); return; }
    setBusy(true); setMsg(null);
    Account.redeem(code.trim()).then(function(text){ setBusy(false); setCode(''); setOpen(false); Account.setNotice({bad:false, text:text || 'Your code is on.'}); try { window.scrollTo(0, 0); } catch (err) {} },
      function(er){ setBusy(false); setMsg({bad:true, text:er.message}); });
  }
  return e('form', {className:'panel stack', onSubmit:submit, noValidate:true},
    e('h2', {style:{margin:0}}, 'Redeem a code'),
    e('p', {className:'small muted', style:{margin:0}}, 'Have a lifetime or Premium access code? Enter it here. Each code works once.'),
    e(AccField, {label:'Code', input:{id:'acc-code', type:'text', autoComplete:'off', autoCapitalize:'characters', spellCheck:false, value:code, onChange:function(ev){ setCode(ev.target.value); }}}),
    !props.online ? e('div', {className:'verdict amber-v', role:'status'}, 'You’re offline. Connect to the internet to redeem a code.') : null,
    e(Msg, {msg:msg}),
    e('div', {className:'btn-pair'},
      e('button', {type:'button', className:'btn btn-ghost', disabled:busy, onClick:function(){ setOpen(false); setCode(''); setMsg(null); }}, 'Cancel'),
      e('button', {type:'submit', className:'btn btn-primary', disabled:busy || !props.online}, busy ? 'Checking…' : 'Redeem')));
}

/* Delete my account, with a clear confirmation step. */
function DeleteAccount(props){
  var os = useState(false); var open = os[0], setOpen = os[1];
  var ts = useState(''); var typed = ts[0], setTyped = ts[1];
  var bs = useState(false); var busy = bs[0], setBusy = bs[1];
  var ms = useState(null); var msg = ms[0], setMsg = ms[1];
  var p = props.profile || {};
  var paying = p.plan === 'premium' && p.subscription_status && !/^(canceled|incomplete_expired)$/.test(p.subscription_status);
  if (!open) return e('button', {className:'btn btn-ghost btn-block acc-danger', onClick:function(){ setOpen(true); setMsg(null); }}, 'Delete my account');
  var ready = typed.trim().toUpperCase() === 'DELETE';
  return e('div', {className:'panel import-confirm stack', role:'alertdialog', 'aria-labelledby':'del-q'},
    e('b', {id:'del-q'}, 'Delete your account?'),
    e('ul', {className:'small acc-list'},
      paying ? e('li', null, e('b', null, 'Your subscription will be canceled now'), ' and you won’t be charged again. Premium access ends right away; there’s no refund for the rest of the period (see the Refund policy for your first 7 days).') : null,
      e('li', null, 'Your account, email address, plan and email choice are deleted from our server. This can’t be undone.'),
      e('li', null, 'Your study progress in this browser is not deleted. To remove it too, clear this site’s data in your browser settings.')),
    e(AccField, {label:'Type DELETE to confirm', input:{id:'del-type', type:'text', autoComplete:'off', autoCapitalize:'characters', value:typed, onChange:function(ev){ setTyped(ev.target.value); }}}),
    !props.online ? e('div', {className:'verdict amber-v', role:'status'}, 'You’re offline. Connect to the internet to delete your account.') : null,
    e(Msg, {msg:msg}),
    e('div', {className:'btn-pair'},
      e('button', {className:'btn btn-ghost', disabled:busy, onClick:function(){ setOpen(false); setTyped(''); setMsg(null); }}, 'Cancel'),
      e('button', {className:'btn btn-danger', disabled:!ready || busy || !props.online, onClick:function(){
        setBusy(true); setMsg(null);
        Account.deleteAccount().catch(function(er){ setBusy(false); setMsg({bad:true, text:er.message + ' Your account has not been deleted.'}); });
      }}, busy ? 'Deleting…' : 'Delete my account')));
}

function AccountSignedIn(props){
  var st = props.st, p = st.profile, online = props.online;
  var bs = useState(false); var busy = bs[0], setBusy = bs[1];
  var ms = useState(null); var msg = ms[0], setMsg = ms[1];
  useEffect(function(){ if (online) Account.refreshProfile().catch(function(){}); }, [online]);
  var promo = p && promoActive(p);
  var renew = p && p.current_period_end && planOf(p) === 'premium' && !promo ? fmtDate(p.current_period_end) : '';
  var wanted = null; try { wanted = sessionStorage.getItem(ACCOUNT_KEYS.wantPlan); } catch (err) {}
  var rows = [['Email', st.session.user.email || '–'], ['Plan', planLabel(p)]];
  if (renew) rows.push([p.cancel_at_period_end ? 'Access until' : 'Renews on', renew]);
  if (p && p.plan === 'lifetime') rows.push(['Renews', 'Never: lifetime access']);
  if (promo) rows.push(['Premium until', fmtDate(p.promo_until) + '. Then back to Free on its own. No card, never charged.']);
  return e('div', {className:'stack'},
    e('div', {className:'panel stack'},
      e('h2', {style:{margin:0}}, 'Your account'),
      e('dl', {className:'acc-rows'}, rows.map(function(r){ return e('div', {key:r[0]}, e('dt', null, r[0]), e('dd', null, r[1])); })),
      p && p.subscription_status === 'past_due' ? e('div', {className:'verdict amber-v', role:'status'}, 'Your last payment didn’t go through. Update your card in Manage subscription to keep Premium.') : null,
      !p && online ? e('p', {className:'small muted', style:{margin:0}}, 'Loading your plan…') : null,
      !p && !online ? e('p', {className:'small muted', style:{margin:0}}, 'You’re offline, so your plan can’t be checked right now.') : null,
      p && p.stripe_subscription_id ? e('button', {className:'btn btn-primary btn-block', disabled:busy || !online, onClick:function(){
        setBusy(true); setMsg(null);
        Account.openPortal().catch(function(er){ setBusy(false); setMsg({bad:true, text:er.message}); });
      }}, busy ? 'Opening…' : 'Manage subscription') : null,
      e(Msg, {msg:msg}),
      p ? e('label', {className:'check-item check-toggle' + (p.email_opt_in ? ' on' : '')},
        e('input', {type:'checkbox', checked:!!p.email_opt_in, disabled:!online, onChange:function(){
          setMsg(null);
          Account.setEmailOptIn(!p.email_opt_in).catch(function(er){ setMsg({bad:true, text:er.message}); });
        }}),
        e('span', null, 'Email me study tips and RNJoy Prep news')) : null,
      e('button', {className:'btn btn-ghost btn-block', onClick:function(){ Account.signOut(); }}, 'Log out'),
      e('p', {className:'small muted', style:{margin:0}}, 'Logging out keeps your study progress in this browser.')),
    p && p.plan !== 'lifetime' ? e(RedeemCode, {online:online}) : null,
    p && planOf(p) === 'free' ? e(UpgradeCard, {title:'Upgrade to Premium', text:wanted && FEATURES.upgrades ? 'You picked ' + ({monthly:'Monthly', quarterly:'3 months', founding:'Founding Member'}[wanted]) + '. Choose it below to finish upgrading.' : null}) : null,
    e(DeleteAccount, {profile:p, online:online}));
}

/* ---------- Gentle sign-up invite after a quiz (Results screens in js/practise.js) ----------
 * Only for students without an account, only when accounts are switched on, and at most once every 3 days: the 3 days
 * start when the card is shown, whatever the student taps. It never blocks anything, and it never shows on the cheat
 * sheets, the print page or downloads (only the quiz results screens use it). */
var INVITE_KEY = 'rnjoy.invite.v1', INVITE_GAP_MS = 3 * 86400000;
function inviteDue(){
  try {
    if (!Account.configured() || Account.signedIn()) return false;
    return Date.now() - (+localStorage.getItem(INVITE_KEY) || 0) >= INVITE_GAP_MS;
  } catch (err) { return false; }
}
function SignupInvite(){
  var ctx = React.useContext(PlanCtx);
  var st = useState(inviteDue); var show = st[0], setShow = st[1];
  useEffect(function(){ if (show) { try { localStorage.setItem(INVITE_KEY, String(Date.now())); } catch (err) {} } }, []);
  if (!show) return null;
  return e('section', {className:'panel invite-card', 'aria-labelledby':'invite-h'},
    e('h2', {id:'invite-h', className:'invite-h'}, e('span', {'aria-hidden':'true'}, '💚 '), 'Create a free account to save your progress'),
    e('p', {style:{margin:0}}, 'Your scores, streak and progress stay safe, and you can pick up where you left off on another device.'),
    e('p', {className:'small muted', style:{margin:0}}, 'Free, no credit card. You can keep studying either way.'),
    e('div', {className:'invite-actions'},
      e('button', {className:'btn btn-primary', onClick:function(){ ctx.openAccount('signup'); }}, 'Create account'),
      e('button', {className:'btn btn-ghost', onClick:function(){ setShow(false); }}, 'Maybe later')));
}

function AccountScreen(props){
  var st = useAccount(), online = useOnline();
  useEffect(function(){ return function(){ Account.clearNotice(); }; }, []);
  var body;
  if (!Account.configured()) body = e('div', {className:'panel'}, e('p', {style:{margin:0}}, 'Accounts aren’t switched on yet. Everything in the app works without one, and your progress is saved in this browser.'));
  else if (st.session && st.recovery) body = e(AccountNewPassword, {online:online});
  else if (st.session) body = e(AccountSignedIn, {st:st, online:online});
  else body = e(AccountSignedOut, {start:props.start, online:online, covered:props.covered, onSkip:props.onSkip});
  return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ props.go('me'); }, label:'Me'}),
    e(Heading, {eyebrow:'Me · Account', title:st.session ? 'Account' : 'Sign up or log in', sub:st.session ? null : Account.wantsPlan() ? 'Upgrading to Premium needs a free account. Studying on the Free plan works without one.' : 'You don’t need an account to study. A free one saves your progress across your devices.'}),
    st.notice ? e(Msg, {msg:st.notice}) : null,
    body);
}

/* The 2-device screen: shown instead of the app when this device logs in while 2 other devices are signed in. */
function DeviceLimitScreen(){
  var st = useAccount(), online = useOnline();
  var bs = useState(null); var busy = bs[0], setBusy = bs[1];
  var ms = useState(null); var msg = ms[0], setMsg = ms[1];
  var list = st.deviceGate && st.deviceGate.devices || [];
  function pick(dv){
    setBusy(dv.device_id); setMsg(null);
    Account.signOutDevice(dv.device_id).then(function(r){
      setBusy(null);
      if (r === 'ok') Account.setNotice({bad:false, text:(dv.name || 'That device') + ' will be signed out the next time it’s used. You’re signed in here now.'});
      else if (r === 'limit') setMsg({bad:true, text:'Your account is still signed in on 2 other devices. Pick one more to sign out.'});
    }, function(er){ setBusy(null); setMsg({bad:true, text:er.message}); });
  }
  return e('div', {className:'stack device-limit'},
    e(Heading, {eyebrow:'Account', title:'You’re signed in on 2 devices', sub:'Pick one to sign out. Your account works on up to ' + DEVICE_MAX + ' devices at a time.'}),
    e('div', {className:'list'}, list.map(function(dv){
      return e('div', {key:dv.device_id, className:'li device-row'},
        e('span', {className:'device-ic', 'aria-hidden':'true'}, /iPhone|Android phone/.test(dv.name) ? '📱' : /iPad|tablet/.test(dv.name) ? '▭' : '💻'),
        e('span', {className:'grow'}, e('b', null, dv.name || 'Device'), e('span', {className:'small muted'}, 'Last used ' + deviceAgo(dv.last_seen))),
        e('button', {className:'btn btn-ghost device-out', disabled:!!busy || !online, onClick:function(){ pick(dv); }, 'aria-label':'Sign out ' + (dv.name || 'this device')}, busy === dv.device_id ? 'Signing out…' : 'Sign out'));
    })),
    !online ? e('div', {className:'verdict amber-v', role:'status'}, 'You’re offline. Connect to the internet to choose a device.') : null,
    e(Msg, {msg:msg}),
    e('p', {className:'small muted', style:{margin:0}}, 'The device you pick is signed out the next time it’s used. Its study progress stays saved on it and in your account.'),
    e('button', {className:'link-btn', onClick:function(){ Account.signOut(); }}, 'Not now: log out on this device instead'));
}

/* Me › Settings › Your devices: every device this account is signed in on, with a sign-out button for each. */
function YourDevices(){
  var st = useAccount(), online = useOnline();
  var ls = useState(null); var list = ls[0], setList = ls[1];
  var bs = useState(null); var busy = bs[0], setBusy = bs[1];
  var ms = useState(null); var msg = ms[0], setMsg = ms[1];
  var signedIn = !!st.session && !st.deviceGate;
  function load(){ Account.devices().then(function(r){ setList(Array.isArray(r) ? r : []); }, function(){ setList(null); }); }
  useEffect(function(){ if (signedIn && online) Account.checkIn(false).then(load, load); }, [signedIn, online]);
  if (!signedIn || !Account.configured()) return null;
  var me = Account.deviceId();
  return e('div', {className:'stack', style:{gap:'8px'}},
    e('b', null, 'Your devices'),
    list && list.length ? e('div', {className:'list'}, list.map(function(dv){
      var mine = dv.device_id === me;
      return e('div', {key:dv.device_id, className:'li device-row'},
        e('span', {className:'grow'}, e('b', null, (dv.name || 'Device') + (mine ? ' (this device)' : '')), e('span', {className:'small muted'}, mine ? 'In use now' : 'Last used ' + deviceAgo(dv.last_seen))),
        e('button', {className:'btn btn-ghost device-out', disabled:!!busy || !online, onClick:function(){
          if (mine) { Account.signOut(); return; }
          setBusy(dv.device_id); setMsg(null);
          Account.signOutDevice(dv.device_id).then(function(){ setBusy(null); setMsg({bad:false, text:(dv.name || 'That device') + ' will be signed out the next time it’s used.'}); load(); },
            function(er){ setBusy(null); setMsg({bad:true, text:er.message}); });
        }}, mine ? 'Log out' : busy === dv.device_id ? 'Signing out…' : 'Sign out'));
    })) : e('span', {className:'small muted'}, !online ? 'Connect to the internet to see your devices.' : list ? 'Only this device so far.' : 'Loading your devices…'),
    e(Msg, {msg:msg}),
    e('span', {className:'small muted'}, 'Your account works on up to ' + DEVICE_MAX + ' devices at a time. Devices you haven’t used for 30 days drop off on their own.'));
}
