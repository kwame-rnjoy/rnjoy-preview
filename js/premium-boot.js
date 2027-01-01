"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; window.rnjoyAuto = function(){    try { var t = +sessionStorage.getItem('rnjoy.autoAt') || 0, now = Date.now(); if (t && now - t >= 0 && now - t < 30000) return false; sessionStorage.setItem('rnjoy.autoAt', String(now)); return sessionStorage.getItem('rnjoy.autoAt') === String(now); } catch (err) { return false; } }; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 1 && window.rnjoyAuto()) location.reload(); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26500); }, 500); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }
var RNJOY_PACKS = {protected:true, ready:false, missing:[], error:null, stored:false};
var RNJOY_TEXT = (function(){
  var T = {ready:false, failed:false}, subs = [], busy = false, tries = 0, got = {}, base = window.RNJOY_BASE || '';
  function tell(){ subs.slice().forEach(function(f){ f(); }); }
  function fill(){
    var text = RNJOY.TEXT; if (!text) return;
    Object.keys(text).forEach(function(set){
      var v = RNJOY[set], t = text[set];
      if (Array.isArray(t)) v.forEach(function(x, i){ if (x.$t) { Object.assign(x, t[i]); x.$t = 0; } });
      else Object.keys(t).forEach(function(k){ if (!(k in v)) v[k] = t[k]; });
    });
    RNJOY.TEXT = null;
  }
  function file(src){
    if (got[src]) return Promise.resolve();
    return new Promise(function(ok, no){
      var s = document.createElement('script'), slow = setTimeout(function(){ s.remove(); no(new Error('slow')); }, 90000);
      s.src = base + src; s.setAttribute('data-later', '1');
      s.onload = function(){ clearTimeout(slow); got[src] = 1; if (/rnjoy-text\.js$/.test(src)) fill(); ok(); };
      s.onerror = function(){ clearTimeout(slow); s.remove(); no(new Error('not loaded')); };
      document.body.appendChild(s);
    });
  }
  T.start = function(){
    if (T.ready || busy) return;
    busy = true; if (T.failed) { T.failed = false; tell(); }
    (window.RNJOY_LATER || []).reduce(function(p, src){ return p.then(function(){ return file(src); }); }, Promise.resolve()).then(function(){
      busy = false; T.ready = true; var all = subs; subs = []; all.forEach(function(f){ f(); });
    }, function(){
      busy = false;
      if (tries < 3) setTimeout(T.start, [2000, 5000, 10000][tries++]); else { T.failed = true; tell(); }
    });
  };
  T.on = function(f){ if (!T.ready) subs.push(f); return function(){ subs = subs.filter(function(g){ return g !== f; }); }; };
  T.wait = function(f){ if (T.ready) { f(); return; } var off = T.on(function(){ if (T.ready) { off(); f(); } }); };
  window.addEventListener('online', function(){ if (T.failed) T.start(); });
  return T;
})();
(function(){
  var DB = 'rnjoy-premium', STORE = 'packs';
  var P = RNJOY.PREMIUM || {packs:[], plan:{}};
  function savedPlanPremium(){
    try {
      var session = JSON.parse(localStorage.getItem('rnjoy.session.v1') || 'null'), p = JSON.parse(localStorage.getItem('rnjoy.profile.v1') || 'null');
      if (!session || !p || !p.plan) return false;
      if (p.plan === 'lifetime') return true;
      if (p.plan !== 'premium') return false;
      var live = ['active', 'trialing', 'past_due'].indexOf(p.subscription_status) !== -1;
      return !p.promo_until || new Date(p.promo_until).getTime() > Date.now() || live;
    } catch (err) { return false; }
  }
  function openDb(){
    return new Promise(function(ok, no){
      if (!window.indexedDB) { no(new Error('no IndexedDB')); return; }
      var r = indexedDB.open(DB, 1);
      r.onupgradeneeded = function(){ if (!r.result.objectStoreNames.contains(STORE)) r.result.createObjectStore(STORE, {keyPath:'id'}); };
      r.onsuccess = function(){ ok(r.result); };
      r.onerror = function(){ no(r.error); };
    });
  }
  function allPacks(db){
    return new Promise(function(ok, no){
      var out = {}, r = db.transaction(STORE, 'readonly').objectStore(STORE).openCursor();
      r.onsuccess = function(){ var c = r.result; if (c) { out[c.value.id] = c.value; c.continue(); } else ok(out); };
      r.onerror = function(){ no(r.error); };
    });
  }
  function merge(saved){
    var bySet = {};
    P.packs.forEach(function(p){ var sets = saved[p.id].sets; Object.keys(sets).forEach(function(set){
      bySet[set] = bySet[set] || {}; var items = sets[set]; Object.keys(items).forEach(function(k){ bySet[set][k] = items[k]; }); }); });
    Object.keys(bySet).forEach(function(set){
      var plan = P.plan[set] || {}, items = bySet[set], v = RNJOY[set];
      function put(x){ return x && x.$p && items[String(x[plan.key])] !== undefined ? items[String(x[plan.key])] : x; }
      if (plan.mode === 'premium') RNJOY[set] = items.$all;
      else if (plan.mode === 'later') RNJOY[set + '_MORE'] = Object.keys(items).map(function(k){ return items[k]; });
      else if (plan.mode === 'split') RNJOY[set] = v.map(put);
      else if (plan.mode === 'splitLists') Object.keys(v).forEach(function(l){ v[l] = v[l].map(put); });
      else if (plan.mode === 'splitMap') Object.keys(items).forEach(function(k){ v[k] = items[k]; });
    });
  }
  function start(){
    var list = (window.RNJOY_APP_SCRIPTS || []).slice(), last = list.pop(), left = list.length, base = window.RNJOY_BASE || '';
    function add(src, done){ var s = document.createElement('script'); s.src = base + src; s.async = false; s.onload = done; document.body.appendChild(s); }
    function open(){
      if (!window.React || !window.ReactDOM) { if (window.rnjoyRefresh) window.rnjoyRefresh(); return; }
      add(last, function(){ if (base) try { sessionStorage.removeItem('rnjoy.refreshes'); } catch (err) {} });
    }
    if (!left) open();
    list.forEach(function(src){ add(src, function(){ if (!--left) open(); }); });
  }
  if (!savedPlanPremium()) {
    RNJOY_PACKS.missing = P.packs.map(function(p){ return p.id; });
    start();
    openDb().then(function(db){ db.transaction(STORE, 'readwrite').objectStore(STORE).clear(); }).catch(function(){});
    return;
  }
  openDb().then(allPacks).then(function(saved){
    RNJOY_PACKS.stored = Object.keys(saved).length > 0;
    RNJOY_PACKS.missing = P.packs.filter(function(p){ var s = saved[p.id]; return !s || s.hash !== p.hash; }).map(function(p){ return p.id; });
    if (!RNJOY_PACKS.missing.length) { merge(saved); RNJOY_PACKS.ready = true; }
  }).catch(function(err){
    RNJOY_PACKS.error = String(err && err.message || err);
    RNJOY_PACKS.missing = P.packs.map(function(p){ return p.id; });
  }).then(start);
})();
