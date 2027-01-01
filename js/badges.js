"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; window.rnjoyAuto = function(){    try { var t = +sessionStorage.getItem('rnjoy.autoAt') || 0, now = Date.now(); if (t && now - t >= 0 && now - t < 30000) return false; sessionStorage.setItem('rnjoy.autoAt', String(now)); return sessionStorage.getItem('rnjoy.autoAt') === String(now); } catch (err) { return false; } }; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 1 && window.rnjoyAuto()) location.reload(); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26500); }, 500); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }
function bMastered(d){ return Object.keys(d.mastered || {}).length; }
function bCasesDone(d){ var b = d.simBest || {}; return CASES.filter(function(c){ return b[c.id] != null; }).length; }
function bBestStory(d){ var b = d.storyBest || {}; return storyList().map(function(s){ return [s.chapters.filter(function(id){ return b[id] != null; }).length, s.chapters.length]; }).sort(function(x, y){ return (y[0] / y[1]) - (x[0] / x[1]) || y[0] - x[0]; })[0]; }
var BADGES = [
  {id:'first-quiz', name:'First Quiz', icon:'✓', tone:'teal', desc:'Completed your first quiz.',
    test:function(d){ return (d.history || []).length >= 1; }, hint:function(){ return 'Finish any quiz'; }},
  {id:'perfect-quiz', name:'Perfect 10', icon:'10', tone:'gold', desc:'Scored 10 out of 10 on a quiz.',
    test:function(d){ return (d.history || []).some(function(h){ return h.n >= 10 && h.c === h.n; }); }, hint:function(){ return 'Score 10/10 on a quiz'; }},
  {id:'streak-7', name:'Week Warrior', icon:'7', tone:'coral', desc:'Studied 7 days in a row.',
    test:function(d){ return (d.streakN || 0) >= 7 && currentStreak(d) >= 7; }, hint:function(d){ return currentStreak(d) + ' of 7 days in a row'; }},
  {id:'cards-50', name:'Card Shark', icon:'50', tone:'blue', desc:'You know 50 flashcards.',
    test:function(d){ return bMastered(d) >= 50; }, hint:function(d){ return Math.min(50, bMastered(d)) + '/50 cards known'; }},
  {id:'all-cases', name:'Case Closed', icon:'♥', tone:'violet', desc:'Completed every simulator case.',
    test:function(d){ return bCasesDone(d) === CASES.length; }, hint:function(d){ return bCasesDone(d) + '/' + CASES.length + ' cases completed'; }},
  {id:'detective', name:'Sharp Eye', icon:'⌕', tone:'teal', desc:'Found every mistake in a Chart Detective note with no wrong taps.',
    test:function(d){ return !!d.detectivePerfect; }, hint:function(){ return 'Solve a Chart Detective note perfectly'; }},
  {id:'arcade-5', name:'Math Master', icon:'÷', tone:'gold', desc:'Cleared Dosage Math level 5 with 7 or more correct.',
    test:function(d){ return !!(d.arcadeCleared || {})[5]; }, hint:function(){ return 'Get 7+ correct on arcade level 5'; }},
  {id:'shift-1', name:'Shift Survivor', icon:'⚑', tone:'coral', desc:'Finished your first Shift Mode shift.',
    test:function(d){ return Object.keys(d.shiftBest || {}).length >= 1; }, hint:function(){ return 'Finish any shift in Shift Mode'; }},
  {id:'story', name:'Full Journey', icon:FEATURES.patientsYouFollow ? '➜' : '3', tone:'blue', desc:FEATURES.patientsYouFollow ? 'Followed a patient through every chapter of their story.' : 'Followed a patient through all 3 chapters of their story.',
    test:function(d){ var x = bBestStory(d); return x[0] === x[1]; }, hint:function(d){ var x = bBestStory(d); return 'Best story: ' + x[0] + '/' + x[1] + ' chapters'; }},
  {id:'rescue', name:'Night Owl', icon:'☾', tone:'violet', desc:'Completed a Night-before rescue session.',
    test:function(d){ return (d.history || []).some(function(h){ return String(h.label).indexOf('Rescue · ') === 0; }); }, hint:function(){ return 'Finish a Night-before rescue'; }}
];
var BADGE_BY = {};
BADGES.forEach(function(b){ BADGE_BY[b.id] = b; });
function Medal(props){
  var b = props.badge;
  return e('span', {className:'medal tone-' + b.tone + (props.locked ? ' locked' : '') + (props.big ? ' big' : ''), 'aria-hidden':'true'},
    e('span', {className:'medal-face'}, props.locked ? '🔒' : b.icon));
}
function BadgeGrid(props){
  var earned = props.data.badges || {};
  var n = BADGES.filter(function(b){ return earned[b.id]; }).length;
  return e('div', {className:'stack'},
    e('div', {className:'row between'}, e('h2', null, 'Badges'), e('span', {className:'small muted num'}, n + ' of ' + BADGES.length + ' earned')),
    e('div', {className:'badge-grid'}, BADGES.map(function(b){
      var got = earned[b.id];
      return e('div', {key:b.id, className:'badge-card' + (got ? ' earned' : ' locked'), 'aria-label':b.name + (got ? ', earned' : ', locked')},
        e(Medal, {badge:b, locked:!got}),
        e('b', null, b.name),
        e('span', {className:'small muted'}, got ? b.desc : b.hint(props.data)),
        got ? e('span', {className:'badge-date small num'}, 'Earned ' + got) : null);
    })));
}
var CONFETTI = ['c1','c2','c3','c4','c5','c1','c2','c3','c4','c5','c1','c2','c3','c4'];
function Celebration(props){
  var b = BADGE_BY[props.id];
  if (!b) return null;
  return e('div', {className:'celebrate-backdrop', role:'dialog', 'aria-modal':'true', 'aria-labelledby':'celebrate-title'},
    e('div', {className:'confetti', 'aria-hidden':'true'}, CONFETTI.map(function(c, i){
      return e('i', {key:'c' + i, className:c, style:{left:(4 + i * 7) + '%', animationDelay:(i % 5) * 0.12 + 's'}});
    })),
    e('div', {className:'celebrate-card'},
      e('span', {className:'eyebrow'}, 'New badge unlocked'),
      e(Medal, {badge:b, big:true}),
      e('h2', {id:'celebrate-title'}, b.name),
      e('p', {className:'muted'}, b.desc),
      props.more ? e('p', {className:'small num'}, '+' + props.more + ' more to celebrate') : null,
      e('div', {className:'btn-pair'},
        e('button', {className:'btn btn-ghost', onClick:props.onView}, 'See all badges'),
        e('button', {id:'celebrate-ok', className:'btn btn-primary', onClick:props.onClose}, props.more ? 'Next' : 'Awesome!'))));
}
