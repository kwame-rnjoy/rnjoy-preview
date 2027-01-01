"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; window.rnjoyAuto = function(){    try { var t = +sessionStorage.getItem('rnjoy.autoAt') || 0, now = Date.now(); if (t && now - t >= 0 && now - t < 30000) return false; sessionStorage.setItem('rnjoy.autoAt', String(now)); return sessionStorage.getItem('rnjoy.autoAt') === String(now); } catch (err) { return false; } }; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 1 && window.rnjoyAuto()) location.reload(); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26500); }, 500); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }
var STRATEGIES = RNJOY.STRATEGIES;
var STRAT = {};
STRATEGIES.forEach(function(s){ STRAT[s.id] = s; });
var Q_TIPS = RNJOY.Q_TIPS || {};
function qStrategy(q){
  var t = q && Q_TIPS[q.id];
  return t && STRAT[t[0]] ? {id:t[0], tip:t[1], s:STRAT[t[0]]} : null;
}
function stratPool(id){ return QUESTIONS.filter(function(q){ var t = Q_TIPS[q.id]; return t && t[0] === id; }); }
function addStrat(stats, q, ok){
  var st = qStrategy(q);
  if (!st) return stats;
  var s = Object.assign({}, stats || {}), cur = s[st.id] || {c:0, a:0};
  s[st.id] = {c:cur.c + (ok ? 1 : 0), a:cur.a + 1};
  return s;
}
function hintFor(q){
  var st = qStrategy(q);
  if (!st) return null;
  if (q.type === 'matrix') return {name:'Sorting grid', lines:RNJOY.GRID_HINT};
  var skip = (st.s.hintSkip || {})[q.id];
  return {name:st.s.name, lines:st.s.hint.filter(function(x){ return x !== skip; }).map(function(x){ return typeof x === 'number' ? st.s.how[x] : x; })};
}
function hookTip(tip){
  var l = String(tip || '').split('\n');
  return l.length < 2 ? null : {hook:l[0], why:l[1], not:l.slice(2).map(function(x){ var i = x.indexOf(': '); return [x.slice(2, i), x.slice(i + 2)]; })};
}
function HookTip(props){
  var h = hookTip(props.tip);
  return e(React.Fragment, null,
    e('p', {className:'tip-hook'}, h.hook),
    e('p', null, h.why),
    h.not.length ? e('ul', {className:'tip-not', 'aria-label':'Why not'}, h.not.map(function(x, i){
      return e('li', {key:'n' + i}, e('b', null, 'Why not “' + x[0] + '”? '), x[1]); })) : null);
}
function StrategyTip(props){
  var st = qStrategy(props.q), teas = props.q && props.q.teasTip;
  if (!st && !teas) return null;
  return e('div', {className:'strat-tip' + (props.small ? ' small' : ''), role:'note'},
    e('span', {className:'eyebrow'}, 'How to think about this'),
    hookTip(st ? st.tip : teas.tip) ? e(HookTip, {tip:st ? st.tip : teas.tip})
      : st ? e('p', null, e('b', null, st.s.name + (st.id === 'sata' ? ': ' : ' question: ')), st.tip)
      : e('p', null, e('b', null, teas.name + ' question: '), teas.tip));
}
function HintBtn(props){
  var hs = useState(false); var open = hs[0], setOpen = hs[1];
  var h = hintFor(props.q);
  if (!h) return null;
  if (open) return e('div', {className:'strat-tip', role:'note'},
    e('span', {className:'eyebrow'}, 'Hint · ' + h.name),
    e('ul', {className:'hint-list'}, h.lines.map(function(t, i){ return e('li', {key:'h' + i}, t); })));
  return e('button', {className:'chip hint-btn', onClick:function(){ setOpen(true); }}, e('span', {'aria-hidden':'true'}, '💡 '), 'Hint');
}
function StrategyGuide(props){
  var d = props.data, stats = d.stratStats || {};
  var extra = (RNJOY.EXAM_STRATEGY || []).filter(function(s){ return /eliminat/i.test(s.h); });
  return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ props.go('learn'); }, label:'Study'}),
    e(Heading, {eyebrow:'Study · Strategies', title:'Test-taking strategies', sub:'Every NCLEX-style question in the quizzes has a strategy type. Learn how each one works, then practice questions of that type. Tap Hint in a practice quiz for a nudge on how to approach a question. The full reasoning shows after you answer.'}),
    STRATEGIES.map(function(s){
      var n = stratPool(s.id).length, x = stats[s.id];
      return e('div', {key:s.id, className:'panel strat-card'},
        e('div', {className:'row between'}, e('h2', {style:{margin:0}}, s.name), e('span', {className:'small muted num'}, x && x.a ? pct(x.c, x.a) + '% of ' + x.a + ' right' : n + ' questions')),
        e('p', null, s.what),
        e('ul', {className:'debrief'}, s.how.map(function(t, i){ return e('li', {key:'h' + i}, t); })),
        e('div', {className:'strat-ex'},
          e('span', {className:'eyebrow'}, 'Example'),
          e('p', null, s.ex.q),
          e('p', null, e('b', null, 'How to think: '), s.ex.think)),
        n ? e('button', {className:'btn btn-primary btn-block', onClick:function(){ props.startQuiz('strategy', [s.id], 'Strategy · ' + s.name, 10); }}, 'Practice this strategy') : null);
    }),
    extra.map(function(s){
      return e('div', {key:s.h, className:'panel'},
        e('h2', {style:{margin:0}}, s.h),
        e('p', null, s.p),
        e('ul', {className:'debrief'}, s.tips.map(function(t, i){ return e('li', {key:'t' + i}, t); })));
    }),
    e('p', {className:'note'}, 'Every item is fact-checked against current US nursing references. Always follow your school’s teaching and your facility’s policies. All clients in RNJoy Prep are fictional.'));
}
function StrategyStats(props){
  var stats = props.data.stratStats || {};
  var rows = STRATEGIES.filter(function(s){ return stats[s.id] && stats[s.id].a; }).map(function(s){ var x = stats[s.id]; return {s:s, c:x.c, a:x.a, p:pct(x.c, x.a)}; })
    .sort(function(a, b){ return a.p - b.p; });
  return e('div', {className:'stack'},
    e('h2', null, 'Accuracy by question type'),
    rows.length
      ? e(React.Fragment, null,
          e('p', {className:'small muted'}, 'Weakest first, so you can see which kind of question trips you up.'),
          e('div', {className:'panel'}, rows.map(function(r){
            return e('div', {key:r.s.id, className:'toprow'},
              e('span', null, r.s.name), e('span', {className:'small muted num'}, r.p + '% · ' + r.c + '/' + r.a),
              e(Bar, {value:r.p, tone:r.p >= 75 ? 'good' : r.p >= 60 ? '' : 'amber'}));
          })))
      : e('p', {className:'small muted'}, 'Answer some quiz questions and your accuracy for each type (priority, delegation and so on) shows here.'),
    e('button', {className:'btn btn-ghost btn-block', onClick:props.openGuide}, 'Test-taking strategies guide'));
}
