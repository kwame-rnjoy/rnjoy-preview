"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; window.rnjoyAuto = function(){    try { var t = +sessionStorage.getItem('rnjoy.autoAt') || 0, now = Date.now(); if (t && now - t >= 0 && now - t < 30000) return false; sessionStorage.setItem('rnjoy.autoAt', String(now)); return sessionStorage.getItem('rnjoy.autoAt') === String(now); } catch (err) { return false; } }; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 1 && window.rnjoyAuto()) location.reload(); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26500); }, 500); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }
var useLayoutEffect = React.useLayoutEffect;
var Nav = (function(){
  var sid = Math.random().toString(36).slice(2);
  var stack = [];
  var pos = 0;
  var app = {key:'', snap:null, apply:null, transient:false};   /* the App's part: its key, its values, how to put them back, and
                                                                    whether this screen is one you don't come back to (a quiz in progress) */
  var comp = {};
  var compSet = {};
  var quiet = {};
  var overlay = {};
  var pending = null;
  var restoring = null, scrollLock = 0, started = false, exitArmed = 0, toastTimer = 0;
  var guard = null, onAsk = null, skipGuard = false;
  function strip(v){
    if (!v || typeof v !== 'object' || Array.isArray(v)) return v;
    var o = {}; Object.keys(v).sort().forEach(function(k){ if (k !== 'run') o[k] = v[k]; }); return o;
  }
  function compKey(){
    var o = {}; Object.keys(comp).sort().forEach(function(k){ if (!quiet[k]) o[k] = strip(comp[k]); });
    return JSON.stringify(o);
  }
  var SEP = '\u0001';
  function key(){ return app.key + SEP + compKey(); }
  function capture(){ return {app:app.snap, comp:Object.assign({}, comp)}; }
  function onlyOverlay(a, b){
    try {
      var A = JSON.parse(a.split(SEP)[1]), B = JSON.parse(b.split(SEP)[1]);
      if (a.split(SEP)[0] !== b.split(SEP)[0]) return false;
      var names = Object.keys(A).concat(Object.keys(B));
      return names.every(function(n){ return overlay[n] || JSON.stringify(A[n]) === JSON.stringify(B[n]); });
    } catch (err) { return false; }
  }
  var scrollJob = 0, touched = 0;
  function scrollTo(y){
    var job = ++scrollJob, start = Date.now();
    scrollLock = 1;
    (function again(){
      if (job !== scrollJob) return;
      if (touched > start) { scrollLock = 0; return; }
      if (Math.abs(window.scrollY - y) > 2) { try { window.scrollTo(0, y); } catch (err) {} }
      if (Date.now() - start < 400) setTimeout(again, 20);
      else { scrollLock = 0; if (stack[pos]) stack[pos].scroll = window.scrollY; }
    })();
  }
  function keepScroll(){ if (!scrollLock && started && stack[pos]) stack[pos].scroll = window.scrollY; }
  window.addEventListener('scroll', keepScroll, {passive:true});
  ['pointerdown', 'click', 'keydown'].forEach(function(t){ document.addEventListener(t, keepScroll, true); });
  ['pointerdown', 'wheel', 'touchstart', 'keydown'].forEach(function(t){ window.addEventListener(t, function(){ touched = Date.now(); }, {capture:true, passive:true}); });
  function settle(){
    if (!started) return;
    var k = key(), cur = stack[pos];
    if (restoring) {
      var y = restoring.scroll; restoring = null; pending = null;
      cur.key = k; cur.snap = capture(); cur.transient = app.transient;
      scrollTo(y);
      return;
    }
    if (k === cur.key) { cur.snap = capture(); cur.transient = app.transient; return; }
    var prev = stack[pos - 1];
    if (prev && k === prev.key) {
      pos--; prev.snap = capture();
      try { history.back(); } catch (err) {}
      scrollTo(prev.scroll || 0);
      return;
    }
    var over = onlyOverlay(cur.key, k);
    if (cur.transient && !over) {
      stack.length = pos + 1;
      stack[pos] = {key:k, snap:capture(), scroll:0, transient:app.transient};
      scrollTo(0);
      return;
    }
    stack.length = pos + 1;
    stack.push({key:k, snap:capture(), scroll:over ? window.scrollY : 0, transient:app.transient});
    pos++;
    try { history.pushState({rnjoyNav:pos, sid:sid}, ''); } catch (err) {}
    if (!over) scrollTo(0);
  }
  var queued = false;
  function settleSoon(){
    if (queued) return; queued = true;
    Promise.resolve().then(function(){ queued = false; settle(); });
  }
  function restore(i){
    var to = stack[i];
    if (!to || !to.snap) return;
    pos = i;
    restoring = {scroll:to.scroll || 0};
    pending = Object.assign({}, to.snap.comp);
    Object.keys(compSet).forEach(function(n){
      if (Object.prototype.hasOwnProperty.call(pending, n) && compSet[n]) compSet[n](pending[n]);
    });
    if (app.apply && to.snap.app) app.apply(to.snap.app);
    setTimeout(function(){ if (restoring && stack[pos] === to) settle(); }, 80);
  }
  function toast(text){
    var t = document.getElementById('nav-toast');
    if (!t) { t = document.createElement('div'); t.id = 'nav-toast'; t.className = 'nav-toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = text; t.classList.add('on');
    clearTimeout(toastTimer); toastTimer = setTimeout(function(){ t.classList.remove('on'); }, 2600);
  }
  window.addEventListener('popstate', function(ev){
    if (!started) return;
    var st = ev.state || history.state;
    if (st && st.rnjoyGuard === sid) {
      if (Date.now() - exitArmed < 3000) { try { history.back(); } catch (err) {} return; }
      try { history.pushState({rnjoyNav:0, sid:sid}, ''); } catch (err) {}
      exitArmed = Date.now();
      toast('Press back again to leave RNJoy Prep');
      return;
    }
    if (st && (st.rnjoyNav != null || st.rnjoyGuard) && st.sid !== sid) {
      try { history.back(); } catch (err) {} return;
    }
    if (!st || st.sid !== sid || typeof st.rnjoyNav !== 'number') return;
    var i = st.rnjoyNav;
    if (i === pos || !stack[i]) return;
    if (i === pos - 1 && !skipGuard && guard) {
      var ask = guard();
      if (ask) {
        try { history.pushState({rnjoyNav:pos, sid:sid}, ''); } catch (err) {}
        if (onAsk) onAsk(ask, function(){ skipGuard = true; try { history.back(); } catch (err) { skipGuard = false; } });
        return;
      }
    }
    skipGuard = false;
    restore(i);
  });
  return {
    app:function(k, snap, apply, transient){ app.key = k; app.snap = snap; app.apply = apply; app.transient = !!transient; },
    settle:function(){
      if (!started) {
        started = true;
        try {
          if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
          history.replaceState({rnjoyGuard:sid}, '');
          history.pushState({rnjoyNav:0, sid:sid}, '');
        } catch (err) {}
        stack = [{key:key(), snap:capture(), scroll:window.scrollY, transient:app.transient}]; pos = 0;
        return;
      }
      settle();
    },
    setGuard:function(g, ask){ guard = g; onAsk = ask; },
    pending:function(){ return pending; },
    _comp:comp, _compSet:compSet, _quiet:quiet, _overlay:overlay, _settleSoon:settleSoon,
    debug:function(){ return {pos:pos, keys:stack.map(function(s){ return s.key; }), scroll:stack.map(function(s){ return s.scroll; })}; }
  };
})();
function useNavState(name, init, opts){
  if (opts && opts.quiet) Nav._quiet[name] = true;
  if (opts && opts.overlay) Nav._overlay[name] = true;
  var s = useState(function(){
    var p = Nav.pending();
    if (p && Object.prototype.hasOwnProperty.call(p, name)) return p[name];
    return typeof init === 'function' ? init() : init;
  });
  var val = s[0], setVal = s[1];
  Nav._comp[name] = val;
  useLayoutEffect(function(){
    Nav._compSet[name] = setVal;
    return function(){ if (Nav._compSet[name] === setVal) { delete Nav._compSet[name]; delete Nav._comp[name]; } };
  }, []);
  useLayoutEffect(function(){ Nav._comp[name] = val; Nav._settleSoon(); }, [val]);
  return [val, setVal];
}
