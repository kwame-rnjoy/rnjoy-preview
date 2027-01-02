/* RNJoy Prep: My Study Plan: a day-by-day plan up to the student's test, made only from what the app already has.
 *
 * How it works
 *   studyPlan = {v, start, since, mins, done, log, queue, caught, at}, saved with the rest of the progress (d.studyPlan); test dates are in
 *   d.exams (js/planner.js). Nothing is planned on a server, so it all works offline.
 *   - planGen() works out any run of days from the student's dates, minutes and results. Days ahead are worked out fresh each time, so
 *     they follow the latest results.
 *   - planLive() keeps TODAY's list still once it has been shown (log[date]) and remembers the days that passed, so missed tasks are known.
 *   - planCatchUp() puts missed tasks in a queue; planGen() gives each coming normal day at most ONE of them.
 *   - Before there are results (no Readiness Check and under 20 answers) the 8 NCLEX Client Needs areas take turns. After that the
 *     weakest courses get more days, and the 1 or 2 areas in "Focus here next" (areaFocus, js/areas.js) get every sixth day each (until the
 *     last week, when they join the mixed sets). day.extra names the area a day is for, day.mixIn the areas added to its mixed set.
 *   - The last week is mixed review with a Practice NCLEX 5 days before; the last days are light; test day has no tasks.
 *   - Premium: when a thinking skill says "Focus here" (js/think-coach.js), a normal day gets one short thinking task, at most every third day. It takes
 *     the place of a short read and a few questions, so the day isn't longer. Never on a light, long or test day, or a day with a catch-up task.
 *   - Free plan: every day is planned, from free content only. One Premium extra a day may show with a lock; it never counts.
 * Checked by tests/study-plan-test.js. */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; window.rnjoyAuto = function(){    try { var t = +sessionStorage.getItem('rnjoy.autoAt') || 0, now = Date.now(); if (t && now - t >= 0 && now - t < 30000) return false; sessionStorage.setItem('rnjoy.autoAt', String(now)); return sessionStorage.getItem('rnjoy.autoAt') === String(now); } catch (err) { return false; } }; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 1 && window.rnjoyAuto()) location.reload(); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26500); }, 500); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

var PLAN_MINUTES = [15, 30, 45, 60, 90];
var PLAN_DAYS_DEFAULT = 14;      /* no test date: a 14-day plan */
var PLAN_MAX_DAYS = 120;
var PLAN_EXAM_ID = 'sp-exam';    /* the test date chosen in the plan's own setup */
var PLAN_RESULTS_MIN = 20;       /* this many answered questions (or a Readiness Check) count as results */
var PLAN_LOG_DAYS = 14;          /* how many past days are remembered, and how far back "Catch me up" looks */
var PLAN_CATCH_DAYS = 10;        /* missed work is spread over at most this many days */
var PLAN_CASE_GAP = 7;           /* the same case doesn't come back sooner than this many days */
var PLAN_PX_DAY = 5;             /* the last Practice NCLEX: this many days before the test */
var PLAN_MIXED = 'Mixed review, to practice switching between topics.';
var PLAN_ID_NOTE = ' Taking the NCLEX? Check your ID this week: it must not be expired, and your first and last name must match your registration exactly.';   /* a week before; nclex.com/acceptable-id.page */
var PLAN_LONG = {px:1, check:1}; /* long tasks: they get a day of their own */

function planQMin(n){ return Math.round(n * 1.2); }   /* about 1.2 minutes a question, reasons included */
function daysBetween(a, b){ return Math.round((parseDay(b) - parseDay(a)) / 86400000); }
function newStudyPlan(old, mins){
  old = old || {};
  return Object.assign({}, old, {v:2, start:today(), since:old.since || old.start || today(), mins:PLAN_MINUTES.indexOf(mins) !== -1 ? mins : old.mins || 30, done:old.done || {}, at:Date.now()});
}

/* ---------- the saved plan: cleaning and merging ---------- */
function planItemOk(it){
  if (!it || typeof it !== 'object' || typeof it.key !== 'string' || typeof it.kind !== 'string' || typeof it.label !== 'string' || typeof it.sub !== 'string') return false;
  if (it.kind === 'cards') return !!DECK[it.topic];
  if (it.kind === 'quiz') return Array.isArray(it.topics) && it.count > 0;
  if (it.kind === 'case') return !!CASE[it.caseId];
  if (it.kind === 'think') return typeof it.skill === 'string' && it.n > 0;
  return true;
}
function planObj(x){ return !!x && typeof x === 'object' && !Array.isArray(x); }
/* The newer parts of a saved plan (js/core.js mergePlans checks the rest): anything the wrong shape is dropped. */
function planClean(sp){
  var out = {};
  if (!planObj(sp)) return out;
  if (parseDay(sp.since)) out.since = sp.since;
  if (typeof sp.at === 'number') out.at = sp.at;
  if (parseDay(sp.caught)) out.caught = sp.caught;
  if (Array.isArray(sp.queue)) out.queue = sp.queue.filter(planItemOk).slice(0, PLAN_CATCH_DAYS);
  if (planObj(sp.log)) {
    out.log = {};
    Object.keys(sp.log).forEach(function(day){
      var r = sp.log[day];
      if (parseDay(day) && planObj(r) && Array.isArray(r.items)) out.log[day] = {sig:String(r.sig || ''), type:String(r.type || 'normal'), text:String(r.text || ''), items:r.items.filter(planItemOk)};
      if (out.log[day] && typeof r.area === 'string' && typeof r.focus === 'string') { out.log[day].area = r.area; out.log[day].focus = r.focus; }
    });
  }
  return out;
}
/* Two devices: the plan's settings come from the copy whose settings changed last; ticks from both are kept; each remembered day
 * comes from the copy with more done that day (js/sync.js). */
function mergeStudyPlan(a, b, aNewer){
  if (!planObj(a)) return planObj(b) ? b : a;
  if (!planObj(b)) return a;
  var ta = a.at || 0, tb = b.at || 0, base = ta !== tb ? (ta > tb ? a : b) : aNewer ? a : b, other = base === a ? b : a;
  var out = Object.assign({}, base), done = {}, log = Object.assign({}, other.log || {});
  [other.done, base.done].forEach(function(m){ Object.keys(m || {}).forEach(function(day){ if (planObj(m[day])) done[day] = Object.assign({}, done[day], m[day]); }); });
  function n(p, day){ return Object.keys((p.done || {})[day] || {}).length; }
  Object.keys(base.log || {}).forEach(function(day){ if (!log[day] || n(base, day) >= n(other, day)) log[day] = base.log[day]; });
  out.done = done; out.log = log;
  return out;
}

/* ---------- what the student is weak in ---------- */
/* Weaker courses get many more turns: a 0% course gets 17 for every 5 of a 50% course and 1 of a 100% course,
 * so the weakest come first and repeat before strong courses appear. A smooth weighted round-robin spreads the repeats out. */
function planSequence(courses, n){
  var w = courses.map(function(c){ var x = (100 - c.pct) / 25; return 1 + Math.round(x * x); });
  var total = w.reduce(function(a, b){ return a + b; }, 0), cur = w.map(function(){ return 0; }), out = [];
  for (var i = 0; i < n; i++) {
    var best = 0;
    for (var j = 0; j < w.length; j++) { cur[j] += w[j]; if (cur[j] > cur[best]) best = j; }
    cur[best] -= total; out.push(courses[best].id);
  }
  return out;
}
/* Extra weak spots: sub-topics the student missed, counted from the Mistake Coach (newest 60 tagged mistakes) and the
 * latest RNJoy Practice NCLEX (every question not fully right). */
var PLAN_Q_TOPIC = null;
function planQTopic(id){ if (!PLAN_Q_TOPIC) { PLAN_Q_TOPIC = {}; RNJOY.QUESTIONS.forEach(function(q){ PLAN_Q_TOPIC[q.id] = q.topic; }); } return PLAN_Q_TOPIC[id]; }
function planMisses(d){
  var t = {};
  (d.mistakes || []).slice(0, 60).forEach(function(m){ if (m && m.topic && DECK[m.topic]) t[m.topic] = (t[m.topic] || 0) + 1; });
  var px = (d.pxExams || [])[0];
  if (px && Array.isArray(px.items)) px.items.forEach(function(it){ if (it && it[1] < 1) { var tp = planQTopic(it[0]); if (tp && DECK[tp]) t[tp] = (t[tp] || 0) + 1; } });
  return t;
}
/* Sub-topics weakest first (js/planner.js weakestTopics), with each recent miss pulling a sub-topic further up. */
function planWeakTopics(d, course, misses){
  misses = misses || planMisses(d);
  return weakestTopics(d, course).map(function(x){ return Object.assign({}, x, {score:x.score - Math.min(0.3, 0.06 * (misses[x.topic] || 0))}); })
    .sort(function(a, b){ return a.score - b.score || a.order - b.order; });
}
/* Courses, weakest first: from the last Readiness Check, or from quiz scores until there's a check (not tried counts as fairly weak).
 * Recent misses in the Mistake Coach and the latest Practice NCLEX lower a course's score (3 points a miss, up to 15). */
function planCourseOrder(d){
  var rec = (d.readiness || [])[0], list = rec ? checkCourses(rec) : [];
  if (!list.length) list = COURSES.map(function(c, i){ var s = courseStats(d, c); return {id:c.id, name:c.name, pct:s.a ? pct(s.c, s.a) : 40, order:i}; });
  var misses = planMisses(d), byCourse = {};
  Object.keys(misses).forEach(function(t){ var c = FREE_SETS.topicCourse[t]; if (c) byCourse[c] = (byCourse[c] || 0) + misses[t]; });
  return list.map(function(c, i){ return Object.assign({}, c, {pct:c.pct - Math.min(15, 3 * (byCourse[c.id] || 0)), order:c.order != null ? c.order : i}); })
    .sort(function(x, y){ return x.pct - y.pct || x.order - y.order; });
}
/* Enough results to weight the plan? topics: only these sub-topics (a school exam in one course). */
function planHasResults(d, topics){
  if (!topics && (d.readiness || []).length) return true;
  var n = 0, st = d.topicStats || {};
  Object.keys(st).forEach(function(t){ if (st[t] && (!topics || topics.indexOf(t) !== -1)) n += st[t].a || 0; });
  return n >= PLAN_RESULTS_MIN;
}
/* The 8 Client Needs areas (the same map RNJoy Practice NCLEX uses): [{id, name, topics}] for this student's program. */
function planAreas(){
  var prog = semPN() ? 'pn' : 'rn', map = RNJOY.PN_TOPIC_CATEGORY || {};
  return PX.cats(prog).map(function(c){
    return {id:c, name:PX.catName(prog, c), topics:Object.keys(map).filter(function(t){ return DECK[t] && PX.categoryOf({topic:t}) === c; })};
  });
}

/* ---------- how much content each sub-topic has for this student (counted once) ---------- */
var PLAN_COUNT = {key:null};
function planCounts(){
  var p = isPremium();
  if (PLAN_COUNT.cards !== CARDS || PLAN_COUNT.qs !== QUESTIONS || PLAN_COUNT.p !== p) {
    PLAN_COUNT = {cards:CARDS, qs:QUESTIONS, p:p, c:{}, q:{}};
    CARDS.forEach(function(x){ if (cardFree(x)) PLAN_COUNT.c[x.deck] = (PLAN_COUNT.c[x.deck] || 0) + 1; });
    QUESTIONS.forEach(function(x){ if (questionFree(x)) PLAN_COUNT.q[x.topic] = (PLAN_COUNT.q[x.topic] || 0) + 1; });
  }
  return PLAN_COUNT;
}
function planCardN(t){ return planCounts().c[t] || 0; }
function planQN(topics){ var q = planCounts().q; return topics.reduce(function(n, t){ return n + (q[t] || 0); }, 0); }

/* ---------- making the tasks ---------- */
/* What a normal day holds: questions, minutes of flashcards, minutes for a case, a short read, a second set. */
function planMix(mins, idx, free){
  var odd = idx % 2 === 1;
  if (mins <= 15) return odd ? {q:8, learn:1} : {q:8, cards:5};
  if (mins <= 30) return odd ? {q:15, cards:5, learn:1} : {q:10, cards:5, big:10};
  if (mins <= 45) return {q:15, cards:10, big:10, learn:1};
  if (mins <= 60) return {q:20, cards:10, big:15, learn:1};
  return {q:20, cards:10, big:15, learn:1, q2:free ? 0 : 15};
}
/* Least used first (ties keep the list's order), so the same case or read doesn't come straight back. */
function planFresh(list, kind, idOf, used){
  var best = null, bn = Infinity;
  list.forEach(function(x){ var n = used[kind + ':' + idOf(x)] || 0; if (n < bn) { bn = n; best = x; } });
  if (best) used[kind + ':' + idOf(best)] = bn + 1;
  return best;
}
function planQuizItem(key, topics, n, sub){
  topics = topics.filter(function(t){ return planQN([t]) > 0; });
  var c = Math.min(n, planQN(topics));
  return c ? {key:key, kind:'quiz', label:c + (c === 1 ? ' question' : ' questions'), sub:sub, topics:topics, count:c, min:planQMin(c)} : null;
}
/* A quiz whose sub-topics hold questions the student missed starts with their Learning pile (pileDraw, js/learning.js). */
function planPile(d, it){ if (it.kind === 'quiz' && typeof knowSum === 'function' && knowSum(d, it.topics).learnQ >= PILE_PLAN_MIN) it.pile = true; return it; }
function planCardsItem(key, t, min){ return t && planCardN(t) ? {key:key, kind:'cards', label:'Flashcards', sub:DECK[t].name, topic:t, n:Math.min(planCardN(t), min * 2), min:min} : null; }
function planCaseItem(d, cid, room, used, done, date){
  var c = planCourse(cid), pnOk = {}; CASES.forEach(function(x){ pnOk[x.id] = 1; });
  var sims = c ? planCases(d, c).filter(function(id){ return pnOk[id] && caseFree(id) && !(done && (d.simBest || {})[id] != null); }) : [];
  var ngn = room < 15 ? [] : NGN_CASES.filter(function(x){ return NGN_COURSE[x.id] === cid && ngnFree(x.id) && !(done && (d.ngnBest || {})[x.id] != null); }).map(function(x){ return x.id; });
  var all = [], i; for (i = 0; i < Math.max(sims.length, ngn.length); i++) { if (sims[i]) all.push('c:' + sims[i]); if (ngn[i]) all.push('n:' + ngn[i]); }
  all = all.filter(function(x){ var last = used['last:' + x]; return !last || daysBetween(last, date) >= PLAN_CASE_GAP; });
  var id = planFresh(all, 'big', function(x){ return x; }, used);
  if (!id) return null;
  used['last:' + id] = date;
  var k = id.slice(2);
  if (id.charAt(0) === 'c') return {key:'case', kind:'case', label:'Patient case', sub:CASE[k].title, caseId:k, min:10};
  return {key:'ngn', kind:'ngn', label:'NGN-style case', sub:NGN[k].title, ngnId:k, min:15};
}
/* One short read or drill a day, taking turns: an Explain It topic, a cheat sheet, a Priority Trainer drill. */
function planLearnItem(d, cid, idx, used, kinds){
  kinds = kinds || ['eli5', 'cheat', 'prio'];
  for (var k = 0; k < kinds.length; k++) {
    var kind = kinds[(idx + k) % kinds.length], x;
    if (kind === 'eli5' && typeof ELI5 !== 'undefined') {
      var ts = ELI5.filter(function(t){ return t.course === cid && eli5Free(t); });
      if (!ts.length) ts = ELI5.filter(eli5Free);
      x = planFresh(ts, 'eli5', function(t){ return t.id; }, used);
      if (x) return {key:'eli5', kind:'eli5', label:'Explain It', sub:x.title, eli5Id:x.id, min:5};
    }
    if (kind === 'cheat') {
      var cs = (RNJOY.CHEAT_SHEETS || []).filter(function(t){ return (t.course === cid || kinds.length === 1) && cheatFree(t.id); });
      x = planFresh(cs, 'cheat', function(t){ return t.id; }, used);
      if (x) return {key:'cheat', kind:'cheat', label:'Cheat sheet', sub:x.title, cheatId:x.id, min:5};
    }
    if (kind === 'prio' && typeof PRIO !== 'undefined') {
      var dn = cleanPrio(d.prio).done, list = (PRIO[semPN() ? 'pn' : 'rn'] || []).filter(prioFree), todo = list.filter(function(t){ return !dn[t.id]; });
      x = planFresh(todo.length ? todo : list, 'prio', function(t){ return t.id; }, used);
      if (x) return {key:'prio', kind:'prio', label:'Priority Trainer', sub:'Drill ' + (x.n + 1), prioId:x.id, min:5};
    }
  }
  return null;
}
/* Free plan: one Premium extra for the day's course, shown with a lock. It never counts toward the day. */
function planLockedItem(cid, idx){
  var sims = CASES.filter(function(c){ return CASE_COURSE[c.id] === cid && !caseFree(c.id); }), ngn = NGN_CASES.filter(function(c){ return NGN_COURSE[c.id] === cid && !ngnFree(c.id); });
  var useN = ngn.length && (!sims.length || idx % 2 === 1), list = useN ? ngn : sims;
  if (!list.length) return null;
  var x = list[Math.floor(idx / 2) % list.length];
  return {key:'locked', kind:'locked', feature:useN ? 'ngnAll' : 'sims', label:useN ? 'NGN-style case' : 'Patient case', sub:x.title, min:useN ? 15 : 10};
}
/* A missed task placed on a later day: the same task, never longer than half of a normal day. */
function planCarry(it, mins){
  var x = Object.assign({}, it, {key:'catchup', catchup:true});
  if (x.kind === 'quiz') { x.count = Math.min(x.count, Math.max(5, Math.floor(mins / 2 / 1.2)), 10); x.label = x.count + (x.count === 1 ? ' question' : ' questions'); x.min = planQMin(x.count); }
  return x;
}
/* The Practice NCLEX belongs in plans for the NCLEX, not a school exam. */
function planIsNclex(x){ return !!x && x.course === 'all' && x.kind !== 'school'; }
function planExams(d, from){
  return examList(d).filter(function(x){ return parseDay(x.date) && x.date >= from && planCourse(x.course); })
    .sort(function(a, b){ return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; });
}
function planLastDay(d, sp, exams){
  var start = sp.start || today(), past = examList(d).filter(function(x){ return parseDay(x.date) && x.date >= start && x.date < today(); }).map(function(x){ return x.date; }).sort();
  /* no test ahead: the plan ends with the test that just passed, or runs 14 days when there was none */
  var last = exams.length ? exams[exams.length - 1].date : past.length ? past[past.length - 1] : addDays(start, PLAN_DAYS_DEFAULT - 1), cap = addDays(today(), PLAN_MAX_DAYS - 1);
  return last > cap ? cap : last;
}
function planPxDay(d){ var x = (d.pxExams || [])[0], t = x && (x.end || x.start); return t ? ymd(new Date(t)) : ''; }

/* Every day from `from` to `to`: {date, exam, left, type, text, items, locked}.
 * type: normal, long (a Practice NCLEX or Readiness Check has the day to itself), light, eve or test.
 * queue: missed tasks still to place (one per normal day, in order). Nothing here is random. */
function planGen(d, from, to, queue){
  var sp = d.studyPlan, mins = sp.mins || 30, free = !isPremium(), start = sp.start && sp.start <= from ? sp.start : from;
  var exams = planExams(d, from), misses = planMisses(d), results = planHasResults(d), areas = planAreas(), days = [], used = {};
  queue = (queue || []).slice();
  var allTopics = areas.reduce(function(a, x){ return a.concat(x.topics); }, []);
  var order = planCourseOrder(d), seq = planSequence(order, daysBetween(start, to) + 1), turns = {};
  var weakMix = order.slice(0, 3).reduce(function(a, c){ return a.concat(COURSE[c.id].topics); }, []);
  var weakAreas = results ? areaFocus(d).filter(function(x){ return x.why !== 'strong'; }) : [];
  var gap = weakAreas.length > 1 ? 3 : 6;   /* two areas take turns every third day; one area gets every sixth */
  weakAreas.forEach(function(x){ x.topics.forEach(function(t){ if (weakMix.indexOf(t) === -1) weakMix.push(t); }); });
  /* what recent days used, and when the long tasks last came up */
  var lastPx = planPxDay(d), rec = (d.readiness || [])[0], lastCheck = rec ? checkDay(rec) : '', checks = (d.readiness || []).length;
  var log = sp.log || {}, lastThink = '', think = !free && typeof thinkTask === 'function' ? thinkTask(d) : null;
  Object.keys(log).sort().forEach(function(day){
    if (day >= from) return;
    if (log[day].area) used['area:' + log[day].area] = (used['area:' + log[day].area] || 0) + 1;
    if (log[day].focus) used['focus:' + log[day].focus] = (used['focus:' + log[day].focus] || 0) + 1;
    log[day].items.forEach(function(it){
      var k = it.kind === 'case' ? 'big:c:' + it.caseId : it.kind === 'ngn' ? 'big:n:' + it.ngnId : it.eli5Id ? 'eli5:' + it.eli5Id : it.cheatId ? 'cheat:' + it.cheatId : it.prioId ? 'prio:' + it.prioId : null;
      if (k) used[k] = (used[k] || 0) + 1;
      if (k && k.slice(0, 4) === 'big:') used['last:' + k.slice(4)] = day;
      if (it.kind === 'check' && day > lastCheck) lastCheck = day;
      if (it.kind === 'think') lastThink = day;
    });
  });
  var pxLeftN = typeof pxLeft === 'function' ? pxLeft(d) : 0, checksLeft = free ? Math.max(0, FREE.readinessChecks - checks) : Infinity;
  for (var date = from; date <= to; date = addDays(date, 1)) {
    var idx = daysBetween(start, date), exam = exams.filter(function(x){ return x.date >= date; })[0] || null, left = exam ? daysBetween(date, exam.date) : null;
    var course = exam ? planCourse(exam.course) : null, one = course && course.id !== 'all' ? course : null, nclex = !exam || planIsNclex(exam);
    var day = {date:date, exam:exam, left:left, type:'normal', text:'', items:[], locked:null};
    days.push(day);
    if (left === 0) { day.type = 'test'; day.text = 'Test day: ' + exam.name + '. No study tasks. Eat, breathe, and trust the work you’ve done.'; continue; }
    var isRun = !!d.pxRun && date === today();

    /* 1. long tasks: the Practice NCLEX (two weeks out, then 5 days before), or a Readiness Check */
    if (exam && nclex && left >= 3) {
      var since = lastPx ? daysBetween(lastPx, date) : 999;
      var lastOne = left <= PLAN_PX_DAY && since >= 5, early = left <= 14 && left >= 12 && since >= 7 && pxLeftN > 1;
      if (lastOne || early) {
        if (isRun || pxLeftN > 0) {
          day.type = 'long'; day.text = lastOne ? 'A Practice NCLEX before your test. Pick a time you can sit down without rushing.' : 'A full practice exam, to see what to work on next.';
          day.items.push({key:'px', kind:'px', label:'Practice NCLEX', sub:isRun ? 'finish the exam you started' : '85 to 150 questions', min:240});
          pxLeftN--; lastPx = date; continue;
        }
        if (free && lastOne) { day.locked = {key:'locked', kind:'locked', feature:'pxMore', label:'Practice NCLEX', sub:'another full practice exam', min:240}; lastPx = date; }
      }
    }
    if (nclex && mins >= 30 && checksLeft > 0 && (lastCheck ? daysBetween(lastCheck, date) >= RETAKE_DAYS && (left == null || left > 14) : left == null || left >= 6)) {
      day.type = 'long'; day.text = checks || lastCheck ? 'See where you stand now. Your plan updates from the result.' : 'Find your starting point. Your plan then gives more days to your weak courses.';
      if (exam && left === 7) day.text += PLAN_ID_NOTE;
      day.items.push({key:'check', kind:'check', label:'Readiness Check', sub:READINESS_N + ' questions, every course', min:planQMin(READINESS_N)});
      checksLeft--; lastCheck = date; continue;
    }

    /* 2. what the day is about: an area, a course, or one course's sub-topics */
    var focus, name, qTopics, cid, mixed = exam && left <= 7, mixName, weak, own = null;   /* own: an area day's sub-topics */
    if (one) {
      weak = planWeakTopics(d, one, misses).filter(function(x){ return planCardN(x.topic) || planQN([x.topic]); });
      if (!weak.length) weak = planWeakTopics(d, one, misses);
      var known = planHasResults(d, one.topics), span = !known ? weak.length : Math.max(1, Math.min(weak.length, weak.length <= 6 ? 3 : Math.min(6, Math.ceil(weak.length / 2))));
      focus = weak[idx % span].topic; name = DECK[focus].name; cid = COURSE[one.id] ? one.id : FREE_SETS.topicCourse[focus];
      qTopics = [focus];
      for (var w = 1; planQN(qTopics) < 10 && w < weak.length; w++) qTopics.push(weak[(idx % span + w) % weak.length].topic);
      if (qTopics.length > 1) name = DECK[focus].name;
      mixName = one.name + ' review'; if (mixed) qTopics = one.topics;
      one = {name:qTopics.length > 1 && !mixed ? name + ' and more' : name, id:one.id, arcade:one.arcade};
    } else if (!results) {
      var area = planFresh(areas, 'area', function(a){ return a.id; }, used), open = area.topics.filter(function(t){ return planCardN(t) > 0; });
      if (!open.length) open = area.topics;
      focus = planFresh(open, 'focus', function(t){ return t; }, used); day.area = area.id; day.focus = focus; cid = FREE_SETS.topicCourse[focus]; name = area.name; qTopics = mixed ? allTopics : area.topics; mixName = 'all 8 Client Needs areas';
    } else if (weakAreas.length && !mixed && idx % gap === 1) {
      var nth = Math.floor(idx / gap), wa = weakAreas[nth % weakAreas.length]; own = wa.topics;
      weak = planWeakTopics(d, {topics:own}, misses).filter(function(s){ return planCardN(s.topic); });
      focus = weak.length ? weak[Math.floor(nth / weakAreas.length) % Math.min(weak.length, 3)].topic : null;
      cid = FREE_SETS.topicCourse[focus || own[0]]; name = wa.name; qTopics = own; day.extra = [wa.id];
    } else {
      var turn = weakAreas.length ? idx - Math.floor((idx + gap - 2) / gap) : idx;   /* area days don't use up a course's turn */
      if (mixed) day.mixIn = weakAreas.map(function(x){ return x.id; });
      cid = seq[turn] || order[0].id; turns[cid] = turns[cid] == null ? seq.slice(0, turn).filter(function(x){ return x === cid; }).length : turns[cid] + 1;
      weak = planWeakTopics(d, {topics:COURSE[cid].topics}, misses).filter(function(s){ return planCardN(s.topic); });
      focus = weak.length ? weak[turns[cid] % Math.min(weak.length, 3)].topic : null;
      name = COURSE[cid].name; qTopics = mixed ? weakMix : COURSE[cid].topics; mixName = weakAreas.length ? 'your weakest courses and areas' : 'your weakest courses';
    }

    /* 3. the last days: light on purpose */
    var eve = exam && nclex && left === 1, light = exam && (nclex ? left === 2 || left === 3 : left <= 2);
    if (eve) {
      delete day.mixIn;   /* one short read, no mixed set */
      day.type = 'eve'; day.text = 'The day before: one short read, then rest. Get your ID and your route ready, and go to bed on time.';
      var rd = planLearnItem(d, cid, 0, used, ['cheat']) || planLearnItem(d, cid, idx, used, ['eli5']);
      if (rd) day.items.push(rd);
      continue;
    }
    if (light) {
      day.type = 'light'; day.text = left === 1 ? 'The day before: a light review, then rest.' : 'Light on purpose. A short review keeps things fresh, and cramming can cost you the sleep you need.';
      [planQuizItem('quiz', qTopics, mins <= 15 ? 5 : 10, 'mixed, ' + mixName), planCardsItem('cards', focus, 5)].forEach(function(x){ if (x) day.items.push(planPile(d, x)); });
      continue;
    }

    /* 4. a normal day */
    var mix = planMix(mins, idx, free), carry = null;
    if (queue.length) carry = planCarry(queue.shift(), mins);
    if (carry && (carry.caseId || carry.ngnId)) used['last:' + (carry.caseId ? 'c:' + carry.caseId : 'n:' + carry.ngnId)] = date;
    /* a thinking task takes the place of the short read (or the flashcards, on days without one) and 3 or more questions */
    var thinkNow = think && !one && !carry && (!lastThink || daysBetween(lastThink, date) >= THINK_TASK_GAP) ? think : null;
    if (thinkNow) { mix = Object.assign({}, mix, {q:mix.q - 3}, mix.learn ? {learn:0} : {cards:0}); lastThink = date; }
    var qMax = free ? FREE.questionsPerDay - (carry && carry.kind === 'quiz' ? carry.count : 0) : 99;   /* the Free plan's 20 questions a day */
    var add = function(x){ if (x) day.items.push(planPile(d, x)); return !!x; };
    add(planQuizItem('quiz', qTopics, Math.min(mix.q, qMax), mixed ? 'mixed, ' + mixName : one ? one.name : name));
    if (thinkNow) add(Object.assign({}, thinkNow));
    var gotCards = mix.cards ? add(planCardsItem('cards', focus, mix.cards)) : true;
    if (one && one.arcade) { var lvl = weakestArcade(d); if (lvl && arcadeLevelFree(lvl.n)) add({key:'arcade', kind:'arcade', label:'Dosage Math Arcade', sub:'Level ' + lvl.n + ', ' + lvl.name, min:5}); }
    var gotBig = mix.big ? add(planCaseItem(d, one ? one.id : cid, mix.big, used, free, date)) : true, gotLearn = false;
    if (mix.learn || !gotBig || !gotCards) gotLearn = add(planLearnItem(d, cid, idx, used));
    if (mix.q2) { var ar2 = areas[(idx + 3) % areas.length]; add(one ? planQuizItem('quiz2', one.id && planCourse(one.id) ? planCourse(one.id).topics : qTopics, mix.q2, 'mixed review') : planQuizItem('quiz2', ar2.topics, mix.q2, ar2.name)); }
    var room = mins - planMinutes(day);   /* time left: a second sub-topic, the next one in the same area or course */
    if (mins > 15 && room >= 5) {
      var pool = (one ? weak.map(function(x){ return x.topic; }) : own || (mixed || results ? COURSE[cid].topics : area.topics)).filter(function(t){ return t !== focus && planCardN(t); });
      if (pool.length) add(planCardsItem('cards2', pool[idx % pool.length], room >= 10 ? 10 : 5));
    }
    if (carry) day.items.push(carry);
    if (free && !day.locked) day.locked = planLockedItem(cid, idx);
    day.text = mixed ? PLAN_MIXED + (nclex && left === 7 ? PLAN_ID_NOTE : '') : name;
  }
  days.queue = queue;   /* what did not fit */
  return days;
}

/* ---------- today stays still, and past days are remembered ---------- */
/* What today's list was made for. When one of these changes, the tasks not done yet are made again. */
function planSig(d){
  var x = planExams(d, today())[0];
  return [d.studyPlan.mins, isPremium() ? 1 : 0, semPN() ? 'pn' : 'rn', x ? x.date + x.course + (x.kind || '') : '-'].join('|');
}
/* A Premium account whose content is still downloading: wait, so the day isn't made from free content only. */
function planWaiting(){ return typeof PremiumPacks !== 'undefined' && PremiumPacks.waiting(); }
/* A day is only "One longer task" while it holds one (PLAN_LONG). After a change of minutes the long task may not fit next to what's done:
 * then the day keeps its subject's name. */
function planTrueType(day, was){
  if (day.type !== 'long' || day.items.some(function(it){ return PLAN_LONG[it.kind]; })) return day;
  var q = day.items.filter(function(it){ return it.kind === 'quiz'; })[0] || day.items[0] || {}, sub = String(q.sub || '');
  var text = was && was.type === 'normal' && was.text ? was.text : /^mixed/.test(sub) ? PLAN_MIXED : sub;
  text = text.replace(PLAN_ID_NOTE, '') + (day.left === 7 && planIsNclex(day.exam) ? PLAN_ID_NOTE : '');   /* the test date may have moved */
  return Object.assign({}, day, {type:'normal', text:text}, was && was.area ? {area:was.area, focus:was.focus} : {});
}
function planRec(day, sig){ return Object.assign({sig:sig, type:day.type, text:day.text, items:day.items}, day.area ? {area:day.area, focus:day.focus} : {}); }
/* Returns the same progress with today's list (and any days missed since the last visit) written down, or d itself if nothing changed. */
function planLive(d){
  var sp = d && d.studyPlan;
  if (!sp || planWaiting()) return d;
  var t = today(), log = sp.log || {}, sig = planSig(d), cur = log[t];
  if (cur && cur.sig === sig) return d;
  var next = Object.assign({}, log), queue = (sp.queue || []).slice(), end = planLastDay(d, sp, planExams(d, t));
  var past = Object.keys(log).filter(function(k){ return k < t; }).sort(), lastSeen = past[past.length - 1];
  if (cur) {   /* a setting changed today: keep what's done, make the rest again */
    var done = (sp.done || {})[t] || {}, keep = cur.items.filter(function(it){ return done[it.key]; }), have = {}, sum = 0;
    if (t > end) return d;
    var made = planGen(d, t, t, [])[0];
    keep.forEach(function(it){ have[it.key] = 1; sum += it.min || 0; });
    var fresh = made.items.filter(function(it){ if (have[it.key]) return false; if (keep.length && sum + it.min > sp.mins) return false; sum += it.min; return true; });
    var open = cur.items.filter(function(it){ return it.catchup && !done[it.key]; }), carry = made.type === 'normal' ? open : [];
    if (!carry.length) queue = open.concat(queue);   /* no room for the extra task today: it goes back to the front of the line */
    if (cur.type === 'long' && keep.some(function(it){ return PLAN_LONG[it.kind]; })) made = Object.assign({}, made, {type:'long', text:cur.text});   /* the long task is already done */
    next[t] = planRec(planTrueType(Object.assign({}, made, {items:keep.concat(fresh, carry)}), cur), sig);
  } else {
    var from = lastSeen ? addDays(lastSeen, 1) : t, oldest = addDays(t, -PLAN_LOG_DAYS);
    if (from < oldest) from = oldest;
    if (from > t) from = t;
    if (from < t) {   /* days since the last visit, then today knowing about them */
      var gapEnd = planLastDay(d, sp, planExams(d, from)), gap = planGen(d, from, addDays(t, -1), queue);
      gap.forEach(function(day){ if (day.date <= gapEnd) next[day.date] = planRec(day, sig); });
      queue = gap.queue;
    }
    if (t <= end) {
      var now = planGen(Object.assign({}, d, {studyPlan:Object.assign({}, sp, {log:next})}), t, t, queue);
      next[t] = planRec(now[0], sig); queue = now.queue;
    }
  }
  Object.keys(next).forEach(function(k){ if (k < addDays(t, -PLAN_LOG_DAYS)) delete next[k]; });
  if (!next[t] && Object.keys(next).length === Object.keys(log).length && queue.length === (sp.queue || []).length) return d;
  return Object.assign({}, d, {studyPlan:Object.assign({}, sp, {log:next, queue:queue})});
}
/* The plan from today to its last day. Worked out once per change of progress. */
var PLAN_MEMO = {};
function studyDays(d){
  var sp = d.studyPlan; if (!sp) return [];
  var t = today(), p = isPremium();
  if (PLAN_MEMO.d === d && PLAN_MEMO.t === t && PLAN_MEMO.p === p && PLAN_MEMO.q === QUESTIONS) return PLAN_MEMO.out;
  var live = planLive(d), exams = planExams(live, t), last = planLastDay(live, live.studyPlan, exams), out = [];
  if (last >= t) {
    var rec = (live.studyPlan.log || {})[t], now = planGen(live, t, t, [])[0];
    out = [rec ? planTrueType(Object.assign({}, now, {type:rec.type, text:rec.text, items:rec.items})) : now];
    /* days ahead are made as if today's list is done, so a long task today isn't planned again tomorrow */
    if (last > t) {
      var asLog = Object.assign({}, live.studyPlan.log || {}); if (!asLog[t]) asLog[t] = planRec(now, '');
      var view = Object.assign({}, live, {studyPlan:Object.assign({}, live.studyPlan, {log:asLog})});
      if (out[0].items.some(function(it){ return it.kind === 'px'; })) view = Object.assign({}, view, {pxExams:[{id:'planned', start:Date.now()}].concat(view.pxExams || [])});
      out = out.concat(planGen(view, addDays(t, 1), last, live.studyPlan.queue));
    }
  }
  PLAN_MEMO = {d:d, t:t, p:p, q:QUESTIONS, out:out};
  return out;
}
function todayPlan(d){ var x = studyDays(d)[0]; return x && x.date === today() ? x : null; }
function planMinutes(day){ return day.items.reduce(function(a, it){ return a + (it.min || 0); }, 0); }
function planDone(d, day){ var dd = (d.studyPlan.done || {})[day.date] || {}; return day.items.filter(function(it){ return dd[it.key]; }).length; }
function planAllDone(d, day){ return day.items.length > 0 && planDone(d, day) === day.items.length; }

/* Check a task on or off. */
function planTick(d, date, key, on){
  if (!d.studyPlan) return d;
  d = planLive(d);
  var dn = Object.assign({}, d.studyPlan.done || {}), day = Object.assign({}, dn[date] || {});
  if (on) day[key] = true; else delete day[key];
  dn[date] = day;
  return Object.assign({}, d, {studyPlan:Object.assign({}, d.studyPlan, {done:dn})});
}
/* Something was finished (a case, an exam, a check): the open task for it today is checked off. Returns its key, or null. */
function planOpenKey(d, kind, id){
  if (!d.studyPlan) return null;
  var day = todayPlan(d); if (!day) return null;
  var dd = (d.studyPlan.done || {})[day.date] || {};
  var it = day.items.filter(function(x){ return x.kind === kind && !dd[x.key] && (id == null || x.caseId === id || x.ngnId === id); })[0];
  return it ? it.key : null;
}

/* ---------- catch me up ---------- */
/* Tasks from earlier days still open (not the long ones: the plan brings those back by itself). */
function planMissed(d){
  var live = planLive(d), sp = live.studyPlan; if (!sp) return [];
  var out = [], t = today(), since = addDays(t, -PLAN_LOG_DAYS);
  Object.keys(sp.log || {}).sort().forEach(function(day){
    if (day >= t || day < since || (sp.caught && day <= sp.caught)) return;
    var dd = (sp.done || {})[day] || {};
    sp.log[day].items.forEach(function(it){ if (!dd[it.key] && !PLAN_LONG[it.kind] && it.kind !== 'think') out.push({date:day, item:it});   /* a thinking task isn't caught up: the plan brings it back while the skill needs it */ });
  });
  return out;
}
var PLAN_WORTH = {quiz:0, case:1, ngn:1, cards:2, arcade:2, eli5:3, cheat:3, prio:3};
/* Spread the missed tasks over the coming normal days, one a day, starting tomorrow. Questions and cases first, repeats once.
 * Returns {d, moved, dropped}. */
function planCatchUp(d){
  d = planLive(d);
  var missed = planMissed(d), sp = d.studyPlan, seen = {}, picks = [];
  (sp.queue || []).forEach(function(it){ seen[it.kind + it.sub] = 1; });
  missed.map(function(m, i){ return {m:m, i:i}; })
    .sort(function(a, b){ return PLAN_WORTH[a.m.item.kind] - PLAN_WORTH[b.m.item.kind] || a.i - b.i; })
    .forEach(function(x){ var it = x.m.item, k = it.kind + it.sub; if (!seen[k]) { seen[k] = 1; picks.push(it); } });
  var t = today(), last = planLastDay(d, sp, planExams(d, t)), slots = 0;
  if (last > t) planGen(d, addDays(t, 1), last, []).forEach(function(day){ if (day.type === 'normal') slots++; });
  slots = Math.min(slots, PLAN_CATCH_DAYS);
  var queue = (sp.queue || []).concat(picks), moved = Math.max(0, Math.min(queue.length, slots) - (sp.queue || []).length);
  return {d:Object.assign({}, d, {studyPlan:Object.assign({}, sp, {queue:queue.slice(0, slots), caught:yesterday(), at:Date.now()})}), moved:moved, dropped:missed.length - moved};
}
/* "Let them go": a fresh start from today. */
function planLetGo(d){ d = planLive(d); return Object.assign({}, d, {studyPlan:Object.assign({}, d.studyPlan, {caught:yesterday(), at:Date.now()})}); }

/* Progress toward the date: days gone of the whole plan, and the days the student actually studied (checked something off). */
function planProgress(d){
  var sp = d.studyPlan, next = upcomingExams(d)[0];
  if (!sp || !next) return null;
  var since = sp.since || sp.start || today(); if (since > today()) since = today();
  var total = daysBetween(since, next.date) + 1, gone = daysBetween(since, today()) + 1;
  var studied = Object.keys(sp.done || {}).filter(function(k){ return k >= since && k <= today() && Object.keys(sp.done[k] || {}).length; }).length;
  return {left:daysUntil(next.date), total:total, day:gone, studied:studied, exam:next};
}
