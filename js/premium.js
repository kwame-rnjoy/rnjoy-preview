/* RNJoy Prep: Premium packs on this device (Premium protection). Does nothing on the normal site, where every content file is
 * loaded directly; it works only on the protected site (js/premium-boot.js sets RNJOY_PACKS.protected), and only for an
 * account with Premium. Free accounts and visitors never reach any of this.
 *
 * A Premium account whose packs aren't on this device yet:
 *   1. plan check: asks the server for the account's plan first (a phone's saved "Premium" can be out of date)
 *   2. storage check: makes sure this browser can save files (IndexedDB). Some private windows and the built-in browsers of
 *      other apps (TikTok, Instagram, Facebook and Messenger, Snapchat...) can't, or throw the files away when closed.
 *   3. downloads only the packs not saved yet, one at a time. Each pack is tried up to 3 times. If it still can't finish, the
 *      download pauses and carries on by itself: when the app is back on screen, when the phone is back online, and every
 *      2 minutes while the app is open. Packs already saved are never downloaded again.
 *   4. offers "Open it now" (a reload puts the packs into the app).
 * An account that isn't Premium (signed out, Free, a code that has ended): any saved packs are removed from this device.
 * While the packs aren't in, Premium screens show a short note (below) instead of an upgrade offer.
 *
 * Anonymous counts for the 8 AM summary (js/tally.js: the event name only, on the real site only, nothing about the account
 * or device): premium_ready (finished), premium_resumed (finished after a pause), and the reason a download paused or
 * stopped: premium_failed_interrupted (app in the background or closed), _network, _server, _missing (pack not on the
 * server), _notpremium (server says the plan isn't Premium), _signin (signed out), _storage (browser can't save).
 * Each reason is counted at most once per app session. */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 25000); }, 2000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

var PremiumPacks = (function(){
  var on = typeof RNJOY_PACKS !== 'undefined' && !!RNJOY_PACKS.protected;
  var DB = 'rnjoy-premium', STORE = 'packs', P = RNJOY.PREMIUM || {packs:[]};
  var TRIES = 3, BACKOFF = [1500, 4000], RETRY_MS = 120000, DB_WAIT_MS = 6000;
  /* phase: idle, checking, downloading, paused (reason: interrupted, network, server, missing), offline, signin, storage,
   * downloaded, ready */
  var state = {phase:on && RNJOY_PACKS.ready ? 'ready' : 'idle', done:0, total:P.packs.length, reason:null, inApp:false};
  var listeners = [], running = false, timer = null, hiddenDuring = false, hadPause = false, counted = {}, anyway = false;
  function set(patch){ state = Object.assign({}, state, patch); listeners.slice().forEach(function(fn){ fn(state); }); }
  function planPremium(){ var p = typeof Account !== 'undefined' ? Account.plan() : 'free'; return p === 'premium' || p === 'lifetime'; }
  function count(ev){ try { if (typeof rnjoyCount === 'function') rnjoyCount(ev); } catch (err) {} }
  function countOnce(reason){ if (counted[reason]) return; counted[reason] = 1; count('premium_failed_' + reason); }

  /* The built-in browser of another app (they often can't keep saved files). Messages on iPhone and Android open links in
   * Safari or Chrome, so they are fine; Facebook Messenger has its own browser (FBAN). */
  function inAppBrowser(ua){
    return /FBAN|FBAV|FB_IAB|FBIOS|Instagram|musical_ly|Bytedance|BytedanceWebview|TikTok|Snapchat|LinkedInApp|\bLine\/|MicroMessenger|Pinterest|Twitter/i
      .test(ua == null ? (navigator.userAgent || '') : ua);
  }

  function openDb(){
    return new Promise(function(ok, no){
      var done = false, t = setTimeout(function(){ if (!done) { done = true; no(new Error('storage: no answer')); } }, DB_WAIT_MS);
      try {
        var r = indexedDB.open(DB, 1);
        r.onupgradeneeded = function(){ if (!r.result.objectStoreNames.contains(STORE)) r.result.createObjectStore(STORE, {keyPath:'id'}); };
        r.onsuccess = function(){ if (done) return; done = true; clearTimeout(t); ok(r.result); };
        r.onerror = r.onblocked = function(){ if (done) return; done = true; clearTimeout(t); no(r.error || new Error('storage: blocked')); };
      } catch (err) { done = true; clearTimeout(t); no(err); }
    });
  }
  /* Can this browser save? Write and remove a tiny record. */
  function storageCheck(){
    return openDb().then(function(db){
      return new Promise(function(ok, no){
        var t = db.transaction(STORE, 'readwrite'), s = t.objectStore(STORE);
        s.put({id:'__check', hash:'', sets:{}}); s.delete('__check');
        t.oncomplete = function(){ ok(db); }; t.onerror = t.onabort = function(){ no(t.error || new Error('storage: write failed')); };
      });
    });
  }
  function savedHashes(db){
    return new Promise(function(ok){
      var out = {}, r = db.transaction(STORE, 'readonly').objectStore(STORE).openCursor();
      r.onsuccess = function(){ var c = r.result; if (c) { out[c.value.id] = c.value.hash; c.continue(); } else ok(out); };
      r.onerror = function(){ ok(out); };
    });
  }
  function save(db, pack){
    return new Promise(function(ok, no){
      var t = db.transaction(STORE, 'readwrite'); t.objectStore(STORE).put(pack);
      t.oncomplete = ok; t.onerror = t.onabort = function(){ var er = t.error || new Error('storage: save failed'); er.storage = true; no(er); };
    });
  }
  function clearAll(){
    return openDb().then(function(db){ return new Promise(function(ok){ var t = db.transaction(STORE, 'readwrite'); t.objectStore(STORE).clear(); t.oncomplete = ok; t.onerror = ok; }); }).catch(function(){});
  }

  /* Why a pack didn't come: offline, interrupted (the app went to the background), signin, server, missing or network. */
  function reasonOf(err){
    if (err && err.storage) return 'storage';
    if (err && err.kind === 'missing') return 'missing';
    if (navigator.onLine === false) return 'offline';
    if (hiddenDuring || document.visibilityState === 'hidden') return 'interrupted';
    if (err && (err.status === 401 || err.status === 403)) return 'signin';
    if (typeof Account !== 'undefined' && !Account.signedIn()) return 'signin';
    if (err && (err.status >= 500 || err.status === 429)) return 'server';
    return 'network';
  }
  function getPack(p){
    hiddenDuring = document.visibilityState === 'hidden';
    return Account.rest('/rest/v1/premium_packs?select=data&version=eq.' + encodeURIComponent(P.version) + '&id=eq.' + encodeURIComponent(p.id))
      .then(function(rows){
        var d = rows && rows[0] && rows[0].data;
        if (!d || !d.sets) { var er = new Error('missing'); er.kind = 'missing'; throw er; }
        return d;
      });
  }
  /* One pack, up to TRIES times (short waits between). Gives up straight away when offline, signed out or in the background. */
  function getPackTries(p, n){
    return getPack(p).catch(function(err){
      var why = reasonOf(err);
      if (n + 1 >= TRIES || why === 'offline' || why === 'interrupted' || why === 'signin' || why === 'storage') { err.reason = why; throw err; }
      return new Promise(function(r){ setTimeout(r, BACKOFF[n] || 4000); }).then(function(){ return getPackTries(p, n + 1); });
    });
  }
  function later(){ clearTimeout(timer); timer = setTimeout(function(){ start(); }, RETRY_MS); }

  /* Pause (or stop) with a reason, and count it. */
  function pause(why){
    running = false;
    if (why === 'offline') { set({phase:'offline', reason:null}); hadPause = true; return; }   /* not counted: the count couldn't be sent */
    if (why === 'notpremium') { countOnce('notpremium'); set({phase:'idle', reason:null}); return; }   /* the server says Free: nothing to wait for */
    countOnce(why);
    hadPause = true;
    if (why === 'signin') { set({phase:'signin', reason:null}); return; }
    if (why === 'storage') { set({phase:'storage', reason:null}); return; }
    set({phase:'paused', reason:why});
    if (why !== 'interrupted') later();   /* interrupted: carries on when the app is back on screen */
  }

  function start(){
    clearTimeout(timer);
    if (!on || running || RNJOY_PACKS.ready || state.phase === 'downloaded' || !planPremium()) return;
    if (navigator.onLine === false) { pause('offline'); return; }
    if (inAppBrowser() && !anyway) { set({inApp:true}); pause('storage'); return; }
    running = true;
    set({phase:'checking', reason:null});
    /* 1. plan check with the server */
    Account.refreshProfile().then(function(){
      if (!planPremium()) return pause('notpremium');
      /* 2. storage check */
      return storageCheck().then(function(db){
        return savedHashes(db).then(function(saved){
          var want = P.packs.filter(function(p){ return saved[p.id] !== p.hash; });
          var done = P.packs.length - want.length;
          set({phase:'downloading', done:done, total:P.packs.length});
          /* 3. only the packs not saved yet, one at a time */
          return want.reduce(function(chain, p){
            return chain.then(function(){
              return getPackTries(p, 0).then(function(d){ return save(db, {id:p.id, hash:p.hash, version:P.version, sets:d.sets}); })
                .then(function(){ done++; set({done:done}); });
            });
          }, Promise.resolve()).then(function(){
            running = false;
            set({phase:'downloaded', reason:null});
            count('premium_ready'); if (hadPause) count('premium_resumed');
          });
        });
      }, function(err){ if (err && (err.storage || /storage/.test(err.message || ''))) { err.storage = true; } else { err = err || {}; err.storage = true; } throw err; });
    }).catch(function(err){
      if (!running) return;   /* already paused (plan check said not Premium) */
      var why = err && err.reason || reasonOf(err);
      /* an empty answer: is the plan still Premium on the server? If not, it's not a missing pack */
      if (why === 'missing') return Account.refreshProfile().then(function(){ pause(planPremium() ? 'missing' : 'notpremium'); }, function(){ pause('missing'); });
      pause(why);
    });
  }

  /* Follow the account: Premium without packs downloads them; not Premium removes them. */
  function check(){
    if (!on || typeof Account === 'undefined') return;
    if (planPremium()) { if (!RNJOY_PACKS.ready && state.phase === 'idle') start(); }
    else {
      clearTimeout(timer);
      if (state.phase !== 'idle' && state.phase !== 'ready') set({phase:'idle', reason:null});
      if (RNJOY_PACKS.stored || RNJOY_PACKS.ready || state.phase === 'downloaded') { RNJOY_PACKS.stored = false; clearAll(); }
    }
  }
  function resumable(){ return state.phase === 'paused' || state.phase === 'offline' || state.phase === 'signin'; }
  if (on) {
    setTimeout(function(){ if (typeof Account !== 'undefined' && Account.subscribe) Account.subscribe(check); check(); }, 0);
    window.addEventListener('online', function(){ if (resumable()) start(); });
    document.addEventListener('visibilitychange', function(){
      if (document.visibilityState === 'hidden') { if (running) hiddenDuring = true; return; }
      if (resumable()) start();   /* back on screen: carry on where it stopped */
    });
  }
  return {
    on:function(){ return on; },
    /* true when this account has Premium but its content isn't on this device yet */
    waiting:function(){ return on && planPremium() && !RNJOY_PACKS.ready; },
    state:function(){ return state; },
    subscribe:function(fn){ listeners.push(fn); return function(){ listeners = listeners.filter(function(f){ return f !== fn; }); }; },
    retry:function(){ if (state.phase === 'storage') anyway = true; start(); },
    open:function(){ location.reload(); },
    inAppBrowser:inAppBrowser
  };
})();

function usePremiumPacks(){
  var st = useState(PremiumPacks.state()); var s = st[0], setS = st[1];
  useEffect(function(){ return PremiumPacks.subscribe(setS); }, []);
  useAccount();
  return s;
}

/* A short panel: on Home, and in place of the upgrade offer while a Premium account's content isn't in yet. */
function PremiumPacksNote(props){
  var s = usePremiumPacks(), ctx = React.useContext(PlanCtx);
  if (!PremiumPacks.waiting()) return null;
  var pct = s.total ? Math.round(100 * s.done / s.total) + '%' : '', text, more = null, action = null;
  function btn(label, fn, primary){ return e('button', {className:'btn btn-sm ' + (primary ? 'btn-primary' : 'btn-ghost'), onClick:fn}, label); }
  if (s.phase === 'downloaded') { text = 'Your Premium content is ready.'; action = btn('Open it now', PremiumPacks.open, true); }
  else if (s.phase === 'paused' && s.reason === 'interrupted') {
    text = 'The download paused while RNJoy Prep was in the background (' + pct + ' done). It carries on by itself when you’re back.';
    action = btn('Continue now', PremiumPacks.retry); }
  else if (s.phase === 'paused') {
    text = (s.reason === 'missing' ? 'Your Premium content isn’t available on our server right now'
      : s.reason === 'server' ? 'Our server is busy, so the download paused'
      : 'The connection dropped, so the download paused') + ' (' + pct + ' done). It will try again by itself in a couple of minutes.';
    action = btn('Try now', PremiumPacks.retry); }
  else if (s.phase === 'offline') text = 'You’re offline. Your Premium content will finish downloading by itself when you’re back online. Free content works offline.';
  else if (s.phase === 'signin') { text = 'Please log in again to finish downloading your Premium content.'; action = btn('Log in', function(){ ctx.openAccount(); }, true); }
  else if (s.phase === 'storage') {
    text = 'This browser can’t save your Premium content. Open RNJoy Prep in Safari or Chrome.';
    more = s.inApp ? 'You’re in another app’s built-in browser (like TikTok, Instagram or Messenger). Tap ⋯ or the share button, then choose Open in browser (or Open in Safari / Chrome).'
      : 'Private or incognito windows often can’t save files either: use a regular window.';
    action = btn(s.inApp ? 'Try here anyway' : 'Try again', PremiumPacks.retry); }
  else {
    text = 'Getting your Premium content ready on this device…' + (s.phase === 'downloading' && pct ? ' ' + pct : '');
    more = 'Keep RNJoy Prep open for a minute while your Premium content downloads.'; }
  return e('div', {className:'panel stack' + (props && props.className ? ' ' + props.className : ''), role:'status', style:{gap:'8px'}},
    e('p', {style:{margin:0}}, e('b', null, 'Premium'), ' · ', text),
    more ? e('p', {className:'small muted', style:{margin:0}}, more) : null,
    action);
}
