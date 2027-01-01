"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; window.rnjoyAuto = function(){    try { var t = +sessionStorage.getItem('rnjoy.autoAt') || 0, now = Date.now(); if (t && now - t >= 0 && now - t < 30000) return false; sessionStorage.setItem('rnjoy.autoAt', String(now)); return sessionStorage.getItem('rnjoy.autoAt') === String(now); } catch (err) { return false; } }; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 1 && window.rnjoyAuto()) location.reload(); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26500); }, 500); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }
var BOOST = RNJOY.BOOST || [];
function boostNext(boost, n, rand, last){
  rand = rand || Math.random;
  var b = boost && typeof boost.cycle === 'number' && boost.seen ? boost : {cycle:0, seen:{}};
  var left = [];
  for (var i = 0; i < n; i++) if (!b.seen[i]) left.push(i);
  if (!left.length) {
    b = {cycle:b.cycle + 1, seen:{}};
    for (var j = 0; j < n; j++) if (j !== last) left.push(j);
  }
  var pickI = left[Math.floor(rand() * left.length)], seen = Object.assign({}, b.seen);
  seen[pickI] = true;
  return {i:pickI, boost:{cycle:b.cycle, seen:seen}};
}
function BoostButton(props){
  var s = useState(null); var shown = s[0], setShown = s[1];
  function next(){
    if (!BOOST.length) return;
    var r = boostNext(props.boost, BOOST.length, null, shown);
    props.onSeen(r.boost);
    setShown(r.i);
  }
  useEffect(function(){ if (shown != null) { var el = document.getElementById('boost-msg'); if (el) el.focus(); } }, [shown]);
  if (shown == null) return e('button', {className:'boost-btn', onClick:next}, e('span', {className:'boost-ic', 'aria-hidden':'true'}, e(NavIcon, {name:'heart'})), 'Need a boost?');
  return e('div', {className:'panel boost-card', role:'region', 'aria-label':'A boost for you'},
    e('span', {className:'eyebrow'}, 'A boost for you'),
    e('p', {id:'boost-msg', className:'boost-text', tabIndex:-1, 'aria-live':'polite'}, BOOST[shown]),
    e('div', {className:'btn-pair'},
      e('button', {className:'btn btn-ghost', onClick:function(){ setShown(null); }}, 'Close'),
      e('button', {className:'btn btn-primary', onClick:next}, 'One more')));
}
