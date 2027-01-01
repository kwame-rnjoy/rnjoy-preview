"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; window.rnjoyAuto = function(){    try { var t = +sessionStorage.getItem('rnjoy.autoAt') || 0, now = Date.now(); if (t && now - t >= 0 && now - t < 30000) return false; sessionStorage.setItem('rnjoy.autoAt', String(now)); return sessionStorage.getItem('rnjoy.autoAt') === String(now); } catch (err) { return false; } }; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 1 && window.rnjoyAuto()) location.reload(); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26500); }, 500); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }
var AREA_MIN = 10;
var AREA_STRONG = 85;
var AREA_OK = 60;
var AREA_QUIZ_N = 10;
function areaLabel(x){
  if (x.a < AREA_MIN) return null;
  return x.pct >= AREA_STRONG ? {id:'strong', name:'Strong', tone:'good'} : x.pct >= AREA_OK ? {id:'getting', name:'Getting there', tone:''} : {id:'focus', name:'Focus here', tone:'amber'};
}
function areaStats(d){
  var st = d.topicStats || {};
  return planAreas().map(function(ar){
    var a = 0, c = 0;
    ar.topics.forEach(function(t){ if (st[t]) { a += st[t].a || 0; c += st[t].c || 0; } });
    var x = {id:ar.id, name:ar.name, topics:ar.topics, a:a, c:c, pct:pct(c, a)};
    x.label = areaLabel(x);
    return x;
  });
}
function areaTotals(d){ var o = {}; areaStats(d).forEach(function(x){ if (x.a) o[x.id] = [x.c, x.a]; }); return o; }
function areaCount(answers){
  var o = {};
  answers.forEach(function(x){ var id = PX.categoryOf({topic:x.topic}); if (!id) return; o[id] = o[id] || {c:0, a:0}; o[id].a++; if (x.ok) o[id].c++; });
  return o;
}
function areaFocus(d){
  var list = areaStats(d).filter(function(x){ return x.a; }).map(function(x, i){ return Object.assign({}, x, {why:x.label ? x.label.id : 'early', score:(x.c + 7) / (x.a + 10), order:i}); });
  function rank(x, y){ return (y.why === 'focus') - (x.why === 'focus') || (x.why === 'focus' && y.why === 'focus' ? x.pct - y.pct : x.score - y.score) || x.order - y.order; }
  var weak = list.filter(function(x){ return x.why !== 'strong' && x.c < x.a; }).sort(rank);
  if (weak.length) return weak.slice(0, 2);
  return list.filter(function(x){ return x.why === 'strong' && x.c < x.a; }).sort(function(x, y){ return x.pct - y.pct || x.order - y.order; }).slice(0, 1);
}
function areaCards(d, x){
  var st = d.topicStats || {}, open = x.topics.filter(function(t){ return planCardN(t) > 0; });
  var missed = open.filter(function(t){ return st[t] && st[t].c < st[t].a; }).sort(function(p, q){ return (st[q].a - st[q].c) - (st[p].a - st[p].c) || st[p].c / st[p].a - st[q].c / st[q].a; });
  if (missed.length) return missed[0];
  var weak = planWeakTopics(d, {topics:open});
  return weak.length ? weak[0].topic : null;
}
function areaInPlan(d){
  var o = {};
  if (d.studyPlan) studyDays(d).forEach(function(day){ if (day.date <= today()) return; (day.extra || []).forEach(function(id){ o[id] = 'days'; }); (day.mixIn || []).forEach(function(id){ o[id] = o[id] || 'mixed'; }); });
  return o;
}
function areaBefore(d, x){
  var r = (d.readiness || [])[1], v = r && r.all && r.all[x.id];
  if (!Array.isArray(v) || !(v[1] >= AREA_MIN) || !(x.a > v[1])) return null;
  return {pct:pct(v[0], v[1]), day:checkDay(r)};
}
function areaDay(s){ var x = parseDay(s); return x ? MONTHS[x.getMonth()].slice(0, 3) + ' ' + x.getDate() : 'your last check'; }
function areaTrend(d){
  var l = d.readiness || [], now = l[0], was = l[1];
  if (!now || !was) return '';
  var diff = now.pct - was.pct, pts = Math.abs(diff) === 1 ? ' point' : ' points';
  return 'Your last two Readiness Checks: ' + was.pct + '% on ' + areaDay(checkDay(was)) + ', then ' + now.pct + '% on ' + areaDay(checkDay(now)) + '. ' +
    (diff > 0 ? 'That’s up ' + diff + pts + '.' : diff < 0 ? 'That’s down ' + (-diff) + pts + '. Scores move up and down between checks, so keep going.' : 'That’s the same score.');
}
function AreaRow(props){
  var x = props.area, L = x.label, was = areaBefore(props.data, x), here = props.check && props.check[x.id], left = AREA_MIN - x.a;
  return e('li', {className:'area-row'},
    e('b', null, x.name),
    e('div', {className:'row between'},
      e('span', {className:'small muted num'}, x.a ? x.a + (x.a === 1 ? ' question · ' : ' questions · ') + x.pct + '% correct' : 'No questions answered'),
      e('span', {className:'pill ' + (L ? L.tone : 'none')}, L ? L.name : 'Not enough questions yet')),
    x.a ? e(Bar, {value:x.pct, tone:L ? L.tone : 'none'}) : null,
    here && here.a < x.a ? e('span', {className:'small muted num'}, 'This check: ' + here.c + ' of ' + here.a + ' correct') : null,
    !L && x.a ? e('span', {className:'small muted num'}, left + (left === 1 ? ' more question' : ' more questions') + ' to get a label') : null,
    was && was.pct !== x.pct ? e('span', {className:'small num'}, (x.pct > was.pct ? '↑ Up from ' : '↓ Down from ') + was.pct + '% on ' + areaDay(was.day)) : null);
}
var AREA_WHY = {
  focus:'This area needs more practice. Read the reason for every answer, even the ones you get right.',
  getting:'You’re building a good base. A little more practice here will fill in the gaps.',
  early:'That’s too few questions to judge, but it’s a good place to start.',
  strong:'This is your lowest score so far, and it’s still strong. A short set keeps it fresh.'
};
function AreaFocus(props){
  var d = props.data, list = areaFocus(d), inPlan = useMemo(function(){ return areaInPlan(d); }, [d]), prog = pxProg();
  if (!list.length) return null;
  return e('section', {className:'stack', 'aria-labelledby':'area-next'},
    e('h2', {id:'area-next'}, 'Focus here next'),
    list.map(function(x, i){
      var t = areaCards(d, x), n = Math.min(AREA_QUIZ_N, planQN(x.topics)), left = questionsLeftToday(), go = left ? Math.min(n, left) : n;
      return e('div', {key:x.id, className:'panel stack area-next'},
        e('h3', null, x.name),
        e('p', null, e('b', {className:'num'}, x.c + ' of ' + x.a + ' correct so far. '), AREA_WHY[x.why]),
        e('p', {className:'small muted'}, pxCatText(PX_CAT_WHAT, x.id, prog)),
        n ? e('button', {className:'btn btn-block btn-primary' + (props.main && !i ? ' btn-main' : ''), onClick:function(){ props.startQuiz('area', x.topics, x.name, AREA_QUIZ_N); }}, 'Start ' + go + (go === 1 ? ' question' : ' questions'), e('span', {className:'sr-only'}, ' in ' + x.name)) : null,
        t ? e('button', {className:'link-btn', onClick:function(){ props.startCards(t, props.from); }}, 'Review flashcards: ' + DECK[t].name + ' ›') : null,
        inPlan[x.id] ? e('p', {className:'small area-plan'}, inPlan[x.id] === 'days' ? '✓ Your study plan will give this more time.' : '✓ Your study plan’s mixed sets include this area.') : null);
    }));
}
function AreaResults(props){
  var d = props.data, list = areaStats(d), any = list.some(function(x){ return x.a; }), trend = areaTrend(d);
  return e(React.Fragment, null,
    e('section', {className:'stack', 'aria-labelledby':'area-h'},
      e('h2', {id:'area-h'}, 'By NCLEX area'),
      e('p', {className:'small muted'}, any ? 'The NCLEX groups its questions into 8 Client Needs areas. ' + 'These scores add up your quiz, practice exam and Readiness Check answers so far' + (props.check ? ', including this check.' : '.')
        : 'The NCLEX groups its questions into 8 Client Needs areas. Answer some questions, and your score in each one shows here.'),
      trend ? e('p', {className:'small'}, trend) : null,
      any ? e('ul', {className:'panel area-list'}, list.map(function(x){ return e(AreaRow, {key:x.id, area:x, data:d, check:props.check}); })) : null,
      any ? e('p', {className:'small muted'}, e('b', null, 'What the labels mean: '), 'Strong is ' + AREA_STRONG + '% or more correct, Getting there is ' + AREA_OK + '–' + (AREA_STRONG - 1) + '%, and Focus here is under ' + AREA_OK + '%. An area gets a label after ' + AREA_MIN + ' questions.' + (props.check ? ' Your overall score above has its own scale.' : '')) : null,
      any ? e('p', {className:'small muted'}, 'Labels show what to study next. They can’t predict a test result.' + ((d.pxExams || []).length || d.pxRun ? ' Your Practice NCLEX answers count here too. Those questions adjust to your level, so about half right on them is normal.' : '')) : null,
      any ? e('p', {className:'small muted'}, 'Anatomy, pathophysiology, medical word parts, research and NCLEX review questions support every area, so they’re not in this list. You’ll see them in your scores by course.') : null),
    e(AreaFocus, props));
}
