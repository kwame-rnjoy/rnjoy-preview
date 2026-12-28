/* RNJoy Prep: Exams for the Study Plan: the exam list, the add/edit form, weakest sub-topics, and the home-screen countdown.
 * The daily plan itself is worked out in study-plan.js and shown by plan-screen.js. */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 25000); }, 2000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

/* ================= STUDY PLAN: EXAMS ================= */
var EXAM_EXAMPLE = RNJOY.EXAM_EXAMPLE;               /* content: data/planner.js */
var PLAN_EXTRA = RNJOY.PLAN_EXTRA_COURSES;
var PLAN_CASE_FALLBACK = RNJOY.PLAN_CASE_FALLBACK;
var WEEKDAYS = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];

/* The saved list, or the example until the student changes anything (then an empty list stays empty). */
function examList(d){ return Array.isArray(d.exams) ? d.exams : daysUntil(EXAM_EXAMPLE.date) >= 0 ? [EXAM_EXAMPLE] : []; }   /* the example goes once its date has passed */
var PLAN_ALL = {id:'all', name:'All courses'};   /* an exam that covers everything, e.g. the NCLEX */
function planCourse(id){
  if (id === 'all') return {id:'all', name:PLAN_ALL.name, topics:DECKS.map(function(dk){ return dk.id; })};
  var x = PLAN_EXTRA.filter(function(c){ return c.id === id; })[0];
  if (x) return x;
  return COURSE[id] ? {id:id, name:COURSE[id].name, topics:COURSE[id].topics} : null;
}
function planCourseOptions(){ return [{id:'all', name:'All courses (NCLEX or a general exam)'}].concat(COURSES.map(function(c){ return {id:c.id, name:c.name}; }).concat(PLAN_EXTRA.map(function(c){ return {id:c.id, name:c.name}; }))); }

/* Dates are kept as "2026-11-02" and compared as local calendar days. */
function parseDay(s){ var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ''); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; }
function addDays(s, n){ var d = parseDay(s); d.setDate(d.getDate() + n); return ymd(d); }
function daysUntil(s){ var d = parseDay(s); return d ? Math.round((d - parseDay(today())) / 86400000) : null; }
function niceDate(s, withYear){ var d = parseDay(s); return d ? WEEKDAYS[d.getDay()] + ', ' + MONTHS[d.getMonth()] + ' ' + d.getDate() + (withYear ? ', ' + d.getFullYear() : '') : ''; }
function countdownText(n){ return n === 0 ? 'Today' : n === 1 ? 'Tomorrow' : n > 1 ? 'In ' + n + ' days' : 'Done'; }
function upcomingExams(d){
  return examList(d).filter(function(x){ var n = daysUntil(x.date); return n != null && n >= 0 && planCourse(x.course); })
    .sort(function(a, b){ return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; });
}

/* How strong a sub-topic is: quiz accuracy counts most, then cards mastered. Not quizzed yet counts as fairly weak. */
var CARDS_IN = {src:null, by:{}};   /* cards by sub-topic, sorted once (the plan asks for every sub-topic of every day) */
function cardsIn(t){
  if (CARDS_IN.src !== CARDS) { CARDS_IN = {src:CARDS, by:{}}; CARDS.forEach(function(c){ (CARDS_IN.by[c.deck] = CARDS_IN.by[c.deck] || []).push(c); }); }
  return CARDS_IN.by[t] || [];
}
function topicStrength(d, t){
  var cs = cardsIn(t);
  var m = cs.filter(function(c){ return d.mastered[c.id]; }).length;
  var st = d.topicStats[t], acc = st && st.a ? st.c / st.a : null;
  return {topic:t, score:0.6 * (acc == null ? 0.4 : acc) + 0.4 * (cs.length ? m / cs.length : 0), acc:acc, answered:st ? st.a : 0, m:m, n:cs.length};
}
function weakestTopics(d, course){
  return course.topics.filter(function(t){ return DECK[t]; }).map(function(t, i){ var s = topicStrength(d, t); s.order = i; return s; })
    .sort(function(a, b){ return a.score - b.score || a.order - b.order; });
}
function planCases(d, course){
  var ids = course.cases || CASES.filter(function(c){ return CASE_COURSE[c.id] === course.id; }).map(function(c){ return c.id; });
  if (!ids.length) ids = PLAN_CASE_FALLBACK[course.id] || [];
  var best = d.simBest || {};
  return ids.filter(function(id){ return CASE[id]; }).sort(function(a, b){ return (best[a] || 0) - (best[b] || 0); });   /* untried and low scores first */
}
function weakestArcade(d){
  var best = d.arcadeBest || {};
  return ARC_LEVELS.filter(function(L){ return arcUnlocked(L.n, d.arcadeCleared); }).sort(function(a, b){ return (best[a.n] || 0) - (best[b.n] || 0) || a.n - b.n; })[0];
}

function ExamForm(props){
  var x = props.exam || {name:'', date:addDays(today(), 7), course:'all'};
  var s1 = useState(x.name), name = s1[0], setName = s1[1];
  var s2 = useState(x.date), date = s2[0], setDate = s2[1];
  var s3 = useState(x.course), course = s3[0], setCourse = s3[1];
  var n = daysUntil(date), ok = n != null && n >= 0 && !!planCourse(course);
  var opts = planCourseOptions();
  function save(){
    if (!ok) return;
    var c = planCourse(course);
    props.onSave({id:x.id || 'x' + Date.now().toString(36), name:name.trim() || c.name + ' exam', date:date, course:course});
  }
  return e(React.Fragment, null,
    e(BackBtn, {onClick:props.onCancel, label:'Study plan'}),
    e(Heading, {eyebrow:'Study plan', title:props.exam ? 'Edit exam' : 'Add an exam', sub:'Enter the date and course. In the days before it, your plan focuses on your weakest sub-topics in that course.'}),
    e('div', {className:'panel plan-form'},
      e('label', {className:'plan-field'}, e('span', {className:'eyebrow'}, 'Exam name (optional)'),
        e('input', {className:'prog-input', value:name, placeholder:'e.g. Pharmacology midterm', maxLength:80, onChange:function(ev){ setName(ev.target.value); }})),
      e('label', {className:'plan-field'}, e('span', {className:'eyebrow'}, 'Date'),
        e('input', {type:'date', className:'prog-input', value:date, min:today(), onChange:function(ev){ setDate(ev.target.value); }}),
        n != null && n < 0 ? e('span', {className:'small bad-text'}, 'Choose today or a future date.') : n != null ? e('span', {className:'small muted'}, countdownText(n) + ' · ' + niceDate(date, true)) : null),
      e('label', {className:'plan-field'}, e('span', {className:'eyebrow'}, 'Course'),
        e('select', {className:'prog-select', value:course, onChange:function(ev){ setCourse(ev.target.value); }},
          opts.map(function(o){ return e('option', {key:o.id, value:o.id}, o.name); })))),
    e('div', {className:'btn-pair'},
      e('button', {className:'btn btn-ghost', onClick:props.onCancel}, 'Cancel'),
      e('button', {className:'btn btn-primary', disabled:!ok, onClick:save}, props.exam ? 'Save changes' : 'Add exam')),
    props.exam ? e('div', {className:'row', style:{justifyContent:'center'}},
      e(ConfirmBtn, {label:'Delete this exam', question:'Delete this exam and its plan?', yes:'Delete', onYes:function(){ props.onDelete(x.id); }})) : null);
}

function ExamRow(props){
  var x = props.exam, n = daysUntil(x.date), c = planCourse(x.course);
  return e('button', {className:'li', onClick:props.onOpen},
    e('span', {className:'plan-count num' + (n <= 1 ? ' near' : '')}, n >= 1 ? e(React.Fragment, null, e('b', null, n), e('small', null, n === 1 ? 'day' : 'days')) : e('b', null, n === 0 ? 'Today' : '✓')),
    e('span', {className:'grow'},
      e('span', {className:'row between'}, e('b', null, x.name), x.example ? e('span', {className:'pill amber'}, 'Example') : null),
      e('span', {className:'small muted'}, (c ? c.name : 'Course removed') + ' · ' + niceDate(x.date, true))),
    e('span', {className:'chev', 'aria-hidden':'true'}, '›'));
}

/* Home screen: a countdown to the next exam, with today's focus. */
function ExamCountdown(props){
  var up = upcomingExams(props.data);
  if (!up.length || !props.data.studyPlan) return null;
  var x = up[0], n = daysUntil(x.date), day = todayPlan(props.data);
  var nDone = day ? planDone(props.data, day) : 0, n2 = day ? day.items.length : 0;
  return e('button', {className:'plan-home', onClick:props.open},
    e('span', {className:'plan-count num' + (n <= 1 ? ' near' : '')}, n >= 1 ? e(React.Fragment, null, e('b', null, n), e('small', null, n === 1 ? 'day' : 'days')) : e('b', null, 'Today')),
    e('span', {className:'grow-text'},
      e('span', {className:'eyebrow'}, 'Exam countdown' + (up.length > 1 ? ' · ' + up.length + ' exams' : '')),
      e('b', null, x.name + ': ' + countdownText(n).toLowerCase()),
      e('span', {className:'small muted'}, day ? (!n2 ? '' : nDone === n2 ? '✓ Today’s plan is done. ' : 'Today: ' + nDone + ' of ' + n2 + ' done. ') + day.text : 'Open your study plan.')),
    e('span', {className:'chev', 'aria-hidden':'true'}, '›'));
}
