/* RNJoy Prep: Back navigation. Loaded right after js/core.js.
 *
 * Every step the student takes (a new screen, or a new view inside a screen such as an open patient case) gets its own
 * browser history entry, so the in-app back arrow, the phone's back button (Android) and the back swipe (iPhone) all go
 * back exactly one step, to the same screen and the same scroll position.
 *
 * How it works: the App tells Nav which of its values say "where the student is" (Nav.app, called on every render), and
 * screens keep their own "where am I" values with useNavState instead of useState. After each render Nav compares the
 * current place with the history entry it's on:
 *   - same place: nothing to do (only the saved copy is refreshed);
 *   - the place one step back (an in-app back arrow): it steps the browser back too, and puts the scroll back;
 *   - anywhere else: a new history entry, scrolled to the top.
 * The browser's own back / forward puts every saved value back as it was, then the scroll.
 *
 * Back from the first screen doesn't leave the app by surprise: the first time it shows "Press back again to leave",
 * and only a second back within a few seconds leaves. A guard (Nav.guard, set by the App) can ask first, e.g.
 * "Leave this quiz?" in the middle of a quiz. Nothing here touches saved progress. */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 25000); }, 2000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

var useLayoutEffect = React.useLayoutEffect;

var Nav = (function(){
  var sid = Math.random().toString(36).slice(2);   /* this page load: history entries from an earlier load are skipped */
  var stack = [];   /* one entry per history step: {key, snap:{app, comp}, scroll} */
  var pos = 0;
  var app = {key:'', snap:null, apply:null, transient:false};   /* the App's part: its key, its values, how to put them back, and
                                                                    whether this screen is one you don't come back to (a quiz in progress) */
  var comp = {};   /* useNavState values of the screens that are open now: name -> value */
  var compSet = {};   /* name -> the setter of the open screen that owns it */
  var quiet = {};   /* names kept with a step but not a step of their own (a list's search word, a filter) */
  var overlay = {};   /* names that open a panel over the screen: no scroll to the top */
  var pending = null;   /* while going back: the saved values screens read when they open */
  var restoring = null, scrollLock = 0, started = false, exitArmed = 0, toastTimer = 0;
  var guard = null, onAsk = null, skipGuard = false;

  function strip(v){   /* run counters only remount a screen: they don't make it a different place */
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
  function onlyOverlay(a, b){   /* the two places differ only in a panel that opens over the screen */
    try {
      var A = JSON.parse(a.split(SEP)[1]), B = JSON.parse(b.split(SEP)[1]);
      if (a.split(SEP)[0] !== b.split(SEP)[0]) return false;
      var names = Object.keys(A).concat(Object.keys(B));
      return names.every(function(n){ return overlay[n] || JSON.stringify(A[n]) === JSON.stringify(B[n]); });
    } catch (err) { return false; }
  }

  /* ---------- scroll ---------- */
  var scrollJob = 0, touched = 0;
  function scrollTo(y){
    var job = ++scrollJob, start = Date.now();
    scrollLock = 1;
    (function again(){
      if (job !== scrollJob) return;   /* a newer step took over */
      if (touched > start) { scrollLock = 0; return; }   /* the student is scrolling or tapping: leave it to them */
      if (Math.abs(window.scrollY - y) > 2) { try { window.scrollTo(0, y); } catch (err) {} }
      /* keep it there for a moment: the screen may still be drawing, or scroll itself to the top as it opens */
      if (Date.now() - start < 400) setTimeout(again, 20);
      else { scrollLock = 0; if (stack[pos]) stack[pos].scroll = window.scrollY; }
    })();
  }
  function keepScroll(){ if (!scrollLock && started && stack[pos]) stack[pos].scroll = window.scrollY; }
  window.addEventListener('scroll', keepScroll, {passive:true});
  /* also on every tap or key, before the tap changes the screen (scroll events can lag behind) */
  ['pointerdown', 'click', 'keydown'].forEach(function(t){ document.addEventListener(t, keepScroll, true); });
  ['pointerdown', 'wheel', 'touchstart', 'keydown'].forEach(function(t){ window.addEventListener(t, function(){ touched = Date.now(); }, {capture:true, passive:true}); });

  /* ---------- after every render ---------- */
  function settle(){
    if (!started) return;
    var k = key(), cur = stack[pos];
    if (restoring) {   /* the saved values are back: this is the entry's place now */
      var y = restoring.scroll; restoring = null; pending = null;
      cur.key = k; cur.snap = capture(); cur.transient = app.transient;
      scrollTo(y);
      return;
    }
    if (k === cur.key) { cur.snap = capture(); cur.transient = app.transient; return; }
    var prev = stack[pos - 1];
    if (prev && k === prev.key) {   /* an in-app back arrow went back one step: step the browser back with it */
      pos--; prev.snap = capture();
      try { history.back(); } catch (err) {}   /* its popstate finds pos already there and does nothing */
      scrollTo(prev.scroll || 0);
      return;
    }
    var over = onlyOverlay(cur.key, k);
    if (cur.transient && !over) {   /* leaving a quiz for its results: the results take the quiz's place, so Back skips the finished quiz */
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
  function settleSoon(){   /* a screen's own value changed (no App render): settle once its render is done */
    if (queued) return; queued = true;
    Promise.resolve().then(function(){ queued = false; settle(); });
  }

  /* ---------- going back (or forward) ---------- */
  function restore(i){
    var to = stack[i];
    if (!to || !to.snap) return;
    pos = i;
    restoring = {scroll:to.scroll || 0};
    pending = Object.assign({}, to.snap.comp);
    Object.keys(compSet).forEach(function(n){   /* screens that stay open get their saved value back */
      if (Object.prototype.hasOwnProperty.call(pending, n) && compSet[n]) compSet[n](pending[n]);
    });
    if (app.apply && to.snap.app) app.apply(to.snap.app);
    setTimeout(function(){ if (restoring && stack[pos] === to) settle(); }, 80);   /* nothing re-rendered: finish anyway */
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
    if (st && st.rnjoyGuard === sid) {   /* back from the first screen */
      if (Date.now() - exitArmed < 3000) { try { history.back(); } catch (err) {} return; }   /* second back: leave */
      try { history.pushState({rnjoyNav:0, sid:sid}, ''); } catch (err) {}
      exitArmed = Date.now();
      toast('Press back again to leave RNJoy Prep');
      return;
    }
    if (st && (st.rnjoyNav != null || st.rnjoyGuard) && st.sid !== sid) {   /* left over from before a refresh: keep going back */
      try { history.back(); } catch (err) {} return;
    }
    if (!st || st.sid !== sid || typeof st.rnjoyNav !== 'number') return;
    var i = st.rnjoyNav;
    if (i === pos || !stack[i]) return;
    if (i === pos - 1 && !skipGuard && guard) {
      var ask = guard();
      if (ask) {   /* "Leave this quiz?": stay on this step until the student chooses */
        try { history.pushState({rnjoyNav:pos, sid:sid}, ''); } catch (err) {}
        if (onAsk) onAsk(ask, function(){ skipGuard = true; try { history.back(); } catch (err) { skipGuard = false; } });
        return;
      }
    }
    skipGuard = false;
    restore(i);
  });

  return {
    /* the App, on every render: key = where it is, snap = its values, apply(snap) puts them back */
    app:function(k, snap, apply, transient){ app.key = k; app.snap = snap; app.apply = apply; app.transient = !!transient; },
    /* the App, after every render (layout effect) */
    settle:function(){
      if (!started) {
        started = true;
        try {
          if ('scrollRestoration' in history) history.scrollRestoration = 'manual';   /* Nav puts the scroll back itself */
          history.replaceState({rnjoyGuard:sid}, '');   /* the step before the first screen: catches back from it */
          history.pushState({rnjoyNav:0, sid:sid}, '');
        } catch (err) {}
        stack = [{key:key(), snap:capture(), scroll:window.scrollY, transient:app.transient}]; pos = 0;
        return;
      }
      settle();
    },
    /* guard() returns {title, text} when going back needs a question first; ask(q, leave) shows it and calls leave() on Leave */
    setGuard:function(g, ask){ guard = g; onAsk = ask; },
    /* while going back: the saved values of screens that open again */
    pending:function(){ return pending; },
    _comp:comp, _compSet:compSet, _quiet:quiet, _overlay:overlay, _settleSoon:settleSoon,
    debug:function(){ return {pos:pos, keys:stack.map(function(s){ return s.key; }), scroll:stack.map(function(s){ return s.scroll; })}; }
  };
})();

/* useState for "where am I" values inside a screen (an open case, a story, a list's view). name must be unique in the app.
 * opts.quiet: kept with the step and put back with it, but changing it isn't a step (a search word, a filter).
 * opts.overlay: a panel over the screen (a pick-list): a step of its own, without scrolling to the top. */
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
