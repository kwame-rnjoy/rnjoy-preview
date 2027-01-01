/* RNJoy Prep: Shared setup: helpers, courses, saved progress and small building blocks. */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; window.rnjoyAuto = function(){    try { var t = +sessionStorage.getItem('rnjoy.autoAt') || 0, now = Date.now(); if (t && now - t >= 0 && now - t < 30000) return false; sessionStorage.setItem('rnjoy.autoAt', String(now)); return sessionStorage.getItem('rnjoy.autoAt') === String(now); } catch (err) { return false; } }; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 1 && window.rnjoyAuto()) location.reload(); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26500); }, 500); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

var e = React.createElement;
var useState = React.useState, useEffect = React.useEffect, useMemo = React.useMemo, useRef = React.useRef;

/* ================= CONTENT (fictional clients; study use only) ================= */
var DECKS = RNJOY.DECKS;   /* content: data/topics.js */
var DECK = {};
DECKS.forEach(function(d){ DECK[d.id] = d; });
/* Mental Health was one sub-topic ("mental") before it was split; keep the old id readable for saved progress. Critical Care, Gerontology, Community, Leadership, Law, Nutrition, Professional, Research, Complex and NCLEX too. */
if (!DECK.mental) DECK.mental = {id:'mental', name:'Mental Health Nursing'};
if (!DECK.crit) DECK.crit = {id:'crit', name:'Critical Care'};
[['gero','Gerontology'],['comm','Community and Public Health'],['lead','Leadership and Management'],['law','Nursing Law and Ethics'],['nutr','Nutrition'],['prof','Professional Nursing'],['ebp','Research and Evidence-Based Practice'],['complex','Complex Adult Health'],['nclex','Capstone and NCLEX review']].forEach(function(x){ if (!DECK[x[0]]) DECK[x[0]] = {id:x[0], name:x[1]}; });

var CARDS = RNJOY.CARDS;   /* content: data/flashcards.js */

var QUESTIONS = RNJOY.QUESTIONS;   /* content: data/quiz-questions.js */

var CHEERS = RNJOY.CHEERS;   /* content: data/messages.js */

/* ================= helpers ================= */
function shuffle(a){ var b = a.slice(); for (var i = b.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = b[i]; b[i] = b[j]; b[j] = t; } return b; }
function pad(n){ return (n < 10 ? '0' : '') + n; }
function ymd(d){ return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
function today(){ return ymd(new Date()); }
function yesterday(){ var d = new Date(); d.setDate(d.getDate() - 1); return ymd(d); }
function pct(a, b){ return b ? Math.round(a / b * 100) : 0; }
function pick(a){ return a[Math.floor(Math.random() * a.length)]; }

var COURSES = RNJOY.COURSES;   /* content: data/topics.js */
var COURSE = {};
COURSES.forEach(function(c){ COURSE[c.id] = c; });
function decksFor(course){
  if (!course || !COURSE[course]) return DECKS;
  return DECKS.filter(function(d){ return COURSE[course].topics.indexOf(d.id) !== -1; });
}
function CourseFilter(props){
  return e('div', {className:'panel course-filter'},
    e('span', {className:'eyebrow'}, 'Course'),
    e('div', {className:'chips', role:'group', 'aria-label':'Filter by course'},
      e('button', {className:'chip', 'aria-pressed':!props.course, onClick:function(){ props.setCourse(null); }}, 'All courses'),
      COURSES.map(function(c){
        return e('button', {key:c.id, className:'chip', 'aria-pressed':props.course === c.id, onClick:function(){ props.setCourse(c.id); }}, c.name);
      })));
}

/* Topics grouped under their courses (or one course), optionally filtered by a typed word. */
function deckGroups(course, filter){
  var f = (filter || '').trim().toLowerCase();
  var list = course && COURSE[course] ? [COURSE[course]] : COURSES;
  return list.map(function(c){
    var match = !f || c.name.toLowerCase().indexOf(f) !== -1;
    return {course:c, decks:c.topics.map(function(t){ return DECK[t]; }).filter(function(d){ return d && (match || d.name.toLowerCase().indexOf(f) !== -1); })};
  }).filter(function(g){ return g.decks.length; });
}
/* The ✕ in a search box: pressing it doesn't take the cursor out of the box, so a phone's keyboard stays open for the next word. */
function keepCursor(ev){ ev.preventDefault(); }
function TopicFilter(props){
  return e('div', {className:'search topic-filter'},
    e('label', {className:'sr-only', htmlFor:props.id}, 'Filter sub-topics'),
    e('span', {className:'search-ic', 'aria-hidden':'true'}, e(NavIcon, {name:'search', className:'search-svg'})),
    e('input', {id:props.id, type:'search', className:'search-input', placeholder:'Filter sub-topics', autoComplete:'off', value:props.value, onChange:function(ev){ props.onChange(ev.target.value); }}),
    props.value ? e('button', {type:'button', className:'search-clear', 'aria-label':'Clear filter', onMouseDown:keepCursor, onClick:function(){ props.onChange(''); }}, '✕') : null);
}
function NoTopics(){ return e('p', {className:'small muted'}, 'No sub-topics match. Try a shorter word.'); }

/* Topics whose guidelines change often or vary by state (changes:true in data/topics.js) carry this note. */
var GUIDE_NOTE = 'Guidelines change. Always check your state board, school or the official source for current details.';
function changesOften(topic){ return !!(DECK[topic] && DECK[topic].changes); }
function GuideNote(props){
  return e('p', {className:'guide-note' + (props && props.small ? ' small' : ''), role:'note'}, e('span', {'aria-hidden':'true'}, 'ⓘ'), e('span', null, GUIDE_NOTE));
}

var MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

function poolFor(topics){
  if (!topics || !topics.length) return QUESTIONS;
  return QUESTIONS.filter(function(q){ return topics.indexOf(q.topic) !== -1; });
}
/* All the answer text in a question, whatever its type (used by search). */
function questionWords(q){
  var out = [];
  function add(list){ (list || []).forEach(function(o){ if (typeof o === 'string') out.push(o); else if (Array.isArray(o)) out.push(o[0]); else if (o && o.opts) add(o.opts); }); }
  add(q.o); add(q.opts); add(q.rows); add(q.parts); add(q.conditions); add(q.actions); add(q.params); add(q.segs);
  return out.join(' ');
}
function quizLabel(topics){
  if (!topics || !topics.length) return 'Mixed quiz';
  if (topics.length <= 2) return topics.map(function(t){ return DECK[t].name; }).join(' + ');
  return topics.length + ' topics';
}

/* Daily goal: cards or questions a day (Home and Me › Settings). A streak day counts when the goal is met. */
var DAILY_GOAL = 10, GOAL_OPTIONS = [5, 10, 20, 30, 50];
var KEY = 'shiftready.simple.v1';   /* storage key kept from the old name so saved progress is not lost */
function emptyData(){ return {thinkLog:[], mastered:{}, topicStats:{}, history:[], streakN:0, streakLast:'', simBest:{}, arcadeBest:{}, shiftBest:{}, intlMastered:{}, days:{}, storyBest:{}, storyLast:{}, badges:{}, detectivePerfect:false, arcadeCleared:{}, ngnBest:{}, program:null, favs:{cards:{}, questions:{}, cases:{}}, exitRun:null, exitResults:{}, career:{}, exams:null, readiness:[], studyPlan:null, wrongQs:{}, teas:{mastered:{}, tests:[]}, prepSheets:[], mistakes:[], coachOff:false, theme:'auto', srs:{}, know:{}, srsNew:null, newPerDay:20, stratStats:{}, dosePrac:{}, doseLessons:{}, lessons:{}, reports:[], tracks:{}, semester:null, goal:DAILY_GOAL, goalDay:null, pxRun:null, pxExams:[], pxDone:{}, resets:[], boost:{cycle:0, seen:{}}, qotd:null, prio:{done:{}}, myTopics:null, lastCards:null}; }
function loadData(){
  var s = null;
  try { var raw = localStorage.getItem(KEY); if (raw) s = JSON.parse(raw); savedRaw = raw; } catch (err) {}
  return dataFrom(s);
}
/* Builds clean progress from saved (or imported) data: anything missing or the wrong shape falls back to the default. */
function dataFrom(s){
  var d = emptyData();
  try {
    if (s) {
      if (s && typeof s === 'object' && !Array.isArray(s)) {
        if (s.mastered && typeof s.mastered === 'object') d.mastered = s.mastered;
        if (s.topicStats && typeof s.topicStats === 'object') d.topicStats = s.topicStats;
        if (Array.isArray(s.history)) d.history = s.history;
        if (typeof s.streakN === 'number') d.streakN = s.streakN;
        if (typeof s.streakLast === 'string') d.streakLast = s.streakLast;
        if (s.simBest && typeof s.simBest === 'object') d.simBest = s.simBest;
        if (s.arcadeBest && typeof s.arcadeBest === 'object') d.arcadeBest = s.arcadeBest;
        if (s.shiftBest && typeof s.shiftBest === 'object') d.shiftBest = s.shiftBest;
        if (s.intlMastered && typeof s.intlMastered === 'object') d.intlMastered = s.intlMastered;
        if (s.storyBest && typeof s.storyBest === 'object') d.storyBest = s.storyBest;
        if (s.storyLast && typeof s.storyLast === 'object' && !Array.isArray(s.storyLast)) {   /* the latest run of each story chapter */
          d.storyLast = {};
          Object.keys(s.storyLast).forEach(function(k){ var r = s.storyLast[k];
            if (r && typeof r === 'object' && typeof r.p === 'number') d.storyLast[k] = {p:r.p, flags:Array.isArray(r.flags) ? r.flags.filter(function(x){ return typeof x === 'string'; }) : [], turns:Array.isArray(r.turns) ? r.turns.filter(function(x){ return typeof x === 'string'; }) : [], at:typeof r.at === 'string' ? r.at : ''}; });
        }
        if (s.badges && typeof s.badges === 'object') d.badges = s.badges;
        if (s.detectivePerfect === true) d.detectivePerfect = true;
        if (s.arcadeCleared && typeof s.arcadeCleared === 'object') d.arcadeCleared = s.arcadeCleared;
        if (s.days && typeof s.days === 'object' && !Array.isArray(s.days)) d.days = s.days;
        if (s.ngnBest && typeof s.ngnBest === 'object' && !Array.isArray(s.ngnBest)) d.ngnBest = s.ngnBest;
        if (s.program && Array.isArray(s.program.semesters)) d.program = s.program;
        if (s.career && typeof s.career === 'object' && !Array.isArray(s.career)) {
          d.career = Object.assign({}, s.career);
          /* Interview practice: STAR stories and interview-day ticks must be a list of stories and a map, or they're dropped */
          if (d.career.stars !== undefined) d.career.stars = Array.isArray(d.career.stars) ? d.career.stars.filter(function(x){ return x && typeof x === 'object' && typeof x.id === 'string'; }) : [];
          if (d.career.dayChecks !== undefined && (!d.career.dayChecks || typeof d.career.dayChecks !== 'object' || Array.isArray(d.career.dayChecks))) d.career.dayChecks = {};
        }
        if (Array.isArray(s.exams)) d.exams = s.exams.filter(function(x){ return x && typeof x.id === 'string' && typeof x.date === 'string' && typeof x.course === 'string'; })
          .map(function(x){ return Object.assign({}, x, {name:typeof x.name === 'string' ? x.name : 'Exam', done:x.done && typeof x.done === 'object' && !Array.isArray(x.done) ? x.done : {}}); })   /* null = never edited, so the example shows */
          .map(function(x){   /* an older example used someone's name: saved copies take the generic name */
            var old = x.course === 'dosage' && /’s dosage calculation exam$/i.test(x.name);
            return x.example || old ? Object.assign({}, x, x.example ? {id:RNJOY.EXAM_EXAMPLE.id} : {}, {name:RNJOY.EXAM_EXAMPLE.name}) : x;
          });
        if (s.exitRun && typeof s.exitRun === 'object' && s.exitRun.exam && s.exitRun.answers) d.exitRun = s.exitRun;
        if (s.exitResults && typeof s.exitResults === 'object' && !Array.isArray(s.exitResults)) d.exitResults = s.exitResults;
        if (Array.isArray(s.mistakes)) d.mistakes = cleanMistakes(s.mistakes);   /* Mistake Coach reasons */
        if (s.coachOff === true) d.coachOff = true;
        if (s.theme === 'light' || s.theme === 'dark') d.theme = s.theme;   /* Light / Dark / Auto (Auto follows the device) */
        if (Array.isArray(s.prepSheets)) d.prepSheets = cleanPrepSheets(s.prepSheets);   /* Clinical Prep Buddy: diagnosis and medicine ids only */
        if (Array.isArray(s.readiness)) d.readiness = s.readiness.filter(function(r){ return r && typeof r.pct === 'number'; });   /* Readiness Check attempts: date, day, score and per-course scores (by) */
        d.studyPlan = mergePlans(s.studyPlan, d);   /* the one Study Plan: minutes a day, when it started, and ticks */
        if (s.teas && typeof s.teas === 'object') d.teas = {mastered:s.teas.mastered && typeof s.teas.mastered === 'object' && !Array.isArray(s.teas.mastered) ? s.teas.mastered : {},
          tests:Array.isArray(s.teas.tests) ? s.teas.tests.filter(function(r){ return r && r.secs && typeof r.secs === 'object'; }) : []};   /* TEAS Prep: cards mastered and practice test scores */
        if (s.wrongQs && typeof s.wrongQs === 'object' && !Array.isArray(s.wrongQs)) d.wrongQs = s.wrongQs;
        else d.wrongQs = wrongFromMistakes(d.mistakes);   /* first time: start the list from questions already tagged in Mistake Coach */
        if (s.srs && typeof s.srs === 'object') d.srs = s.srs;
        if (typeof cleanKnow === 'function' && s.know && typeof s.know === 'object') d.know = cleanKnow(s.know);   /* Learning / Reviewing / Mastered: the record of each question (js/learning.js) */
        if (s.stratStats && typeof s.stratStats === 'object' && !Array.isArray(s.stratStats)) d.stratStats = s.stratStats;   /* quiz accuracy by strategy type (js/strategy.js) */
        if (s.dosePrac && typeof s.dosePrac === 'object' && !Array.isArray(s.dosePrac)) d.dosePrac = s.dosePrac;   /* Dosage Math Arcade Practice mode: accuracy and level for each problem type */
        if (s.doseLessons && typeof s.doseLessons === 'object' && !Array.isArray(s.doseLessons)) d.doseLessons = s.doseLessons;   /* Dosage Math, Step by Step: lessons finished (all 3 practice questions answered) */
        if (s.lessons && typeof s.lessons === 'object' && !Array.isArray(s.lessons)) d.lessons = s.lessons;   /* Audio lessons: where the student stopped, finished, quick check score */
        if (NEW_PER_DAY.indexOf(s.newPerDay) !== -1) d.newPerDay = s.newPerDay;   /* Daily review: new cards a day (Me › Settings) */
        if (s.srsNew && typeof s.srsNew.day === 'string' && typeof s.srsNew.n === 'number') d.srsNew = {day:s.srsNew.day, n:s.srsNew.n};
        if (Array.isArray(s.reports)) d.reports = s.reports.filter(function(r){ return r && typeof r === 'object' && typeof r.id === 'string' && typeof r.itemId === 'string'; }).slice(0, 200);   /* Report a problem: the student's own list */
        if (s.tracks && typeof cleanTracks === 'function') d.tracks = cleanTracks(s.tracks);   /* Topic Tracks: steps done (js/tracks.js) */
        if (s.semester && typeof cleanSemester === 'function') d.semester = cleanSemester(s.semester);   /* Pick your semester: the semester and courses, or skipped (js/semester.js) */
        if (GOAL_OPTIONS.indexOf(s.goal) !== -1) d.goal = s.goal;   /* daily goal */
        if (s.goalDay && typeof s.goalDay.day === 'string' && typeof s.goalDay.n === 'number' && s.goalDay.n >= 0) d.goalDay = {day:s.goalDay.day, n:s.goalDay.n};   /* cards and questions done today */
        if (typeof PX !== 'undefined') { d.pxRun = PX.cleanRun(s.pxRun); d.pxExams = PX.cleanExams(s.pxExams); }
        if (s.pxDone && typeof s.pxDone === 'object' && !Array.isArray(s.pxDone)) d.pxDone = s.pxDone;   /* every practice exam ever finished (for the Free limit; never reset) */
        if (Array.isArray(s.resets)) d.resets = s.resets.filter(cleanResetRec).slice(0, RESET_KEEP_N);   /* Reset progress: what was reset and when, so sync doesn't bring it back */
        if (s.boost && typeof s.boost === 'object' && typeof s.boost.cycle === 'number' && s.boost.seen && typeof s.boost.seen === 'object' && !Array.isArray(s.boost.seen)) d.boost = {cycle:s.boost.cycle, seen:s.boost.seen};   /* Need a boost?: messages seen this round */   /* RNJoy Practice NCLEX: the exam in progress and past attempts (js/practice-nclex-engine.js) */
        if (s.qotd && typeof cleanQotd === 'function') d.qotd = cleanQotd(s.qotd);   /* Question of the Day: streak and answers (js/qotd.js) */
        if (s.prio && typeof cleanPrio === 'function') d.prio = cleanPrio(s.prio);   /* Priority Trainer: drills tried and got right (js/priority.js) */
        if (typeof cleanThink === 'function' && s.thinkLog) d.thinkLog = cleanThink(s.thinkLog);   /* Think it through: one record per answered question (js/think.js) */
        if (s.myTopics && typeof s.myTopics === 'object' && typeof mtClean === 'function') d.myTopics = mtClean({myTopics:s.myTopics});   /* My exam topics: the list, sets taken, questions used (js/mytopics.js) */
        if (s.lastCards && typeof s.lastCards.id === 'string' && typeof s.lastCards.at === 'number') d.lastCards = {id:s.lastCards.id, at:s.lastCards.at};   /* Study: the topic opened last */
        if (s.favs && typeof s.favs === 'object') ['cards','questions','cases'].forEach(function(k){ if (s.favs[k] && typeof s.favs[k] === 'object' && !Array.isArray(s.favs[k])) d.favs[k] = s.favs[k]; });
      }
    }
    if (s && typeof s === 'object' && !s.know && typeof knowSeed === 'function') d.know = knowSeed(d);   /* first time: from past Practice NCLEX exams and the Question of the Day */
  } catch (err) {}
  d.srs = cleanSrs(d.srs, d.mastered);   /* spaced repetition schedules (js/review.js); mastered cards without one get a first review */
  return d;
}
/* ================= RESET PROGRESS (Me › Settings › Your data, js/reset.js) =================
 * Four choices. applyReset(d, r) is the one place that says what each one erases; the App uses it, and sync (js/sync.js) uses it too:
 * a device that hasn't seen a reset yet has the same reset applied to its copy before the two are merged, so the old progress
 * can't come back from another device or the account. Each reset is kept in d.resets as {id, kind, course, at}. */
var RESET_KEEP = ['program', 'favs', 'career', 'exams', 'studyPlan', 'myTopics', 'prepSheets', 'coachOff', 'theme', 'newPerDay', 'reports', 'semester', 'goal', 'resets', 'boost', 'pxDone'];
var RESET_KEEP_N = 30;
function cleanResetRec(r){ return !!r && typeof r === 'object' && typeof r.id === 'string' && typeof r.at === 'number' && /^(all|course|cards|px)$/.test(r.kind) && (r.kind !== 'course' || typeof r.course === 'string'); }
function applyReset(d, r){
  d = d || {};
  if (r.kind === 'all') { var keep = {}; RESET_KEEP.forEach(function(k){ if (k in d) keep[k] = d[k]; }); return Object.assign(emptyData(), keep); }
  if (r.kind === 'cards') return Object.assign({}, d, {mastered:{}, srs:{}, srsNew:null, lastCards:null});
  if (r.kind === 'px') return Object.assign({}, d, {pxRun:null, pxExams:[]});
  if (r.kind === 'course') {
    var co = (RNJOY.COURSES || []).filter(function(c){ return c.id === r.course; })[0];
    if (!co) return d;
    var tp = {}; co.topics.forEach(function(t){ tp[t] = 1; });
    function without(obj, test){ var o = {}; Object.keys(obj || {}).forEach(function(k){ if (!test(k)) o[k] = obj[k]; }); return o; }
    var cardIn = {}, qIn = {};
    (RNJOY.CARDS || []).forEach(function(c){ if (tp[c.deck]) cardIn[c.id] = 1; });
    (RNJOY.QUESTIONS || []).forEach(function(q){ if (tp[q.topic]) qIn[q.id] = 1; });
    (RNJOY.EXIT_EXAMS || []).forEach(function(x){ (x.items || []).forEach(function(it){ if (tp[it.topic]) qIn[it.id] = 1; }); });   /* no items without Premium: the app has only the exam's name */
    var lc = d.lastCards && d.lastCards.id;
    return Object.assign({}, d, {
      lastCards:lc && (lc === 'course:' + co.id || tp[lc]) ? null : d.lastCards || null,
      know:without(d.know, function(k){ return qIn[k]; }),
      mastered:without(d.mastered, function(k){ return cardIn[k]; }), srs:without(d.srs, function(k){ return cardIn[k]; }),
      topicStats:without(d.topicStats, function(k){ return tp[k]; }), wrongQs:without(d.wrongQs, function(k){ return qIn[k]; }),
      thinkLog:(d.thinkLog || []).filter(function(r){ return !(r && tp[r.t]); }),
      mistakes:(d.mistakes || []).filter(function(m){ return !(m && tp[m.topic]); })});
  }
  return d;
}
/* Apply to d every reset in `from` that d hasn't had yet (oldest first). Used when merging two copies. */
function catchUpResets(d, from){
  var seen = {}; ((d && d.resets) || []).forEach(function(r){ if (r && r.id) seen[r.id] = 1; });
  var todo = (from || []).filter(function(r){ return cleanResetRec(r) && !seen[r.id]; }).sort(function(a, b){ return a.at - b.at; });
  todo.forEach(function(r){ d = applyReset(d, r); });
  return d;
}

/* The Exam Countdown Planner and the Study Plan used to be separate. Saved data from either one becomes the single Study Plan:
 * the old Study Plan's exam date becomes an all-courses exam in the exam list, its minutes a day and start date are kept,
 * and ticks from both are combined. Exams stay in d.exams as before. */
function mergePlans(old, d){
  function okDone(m){ return m && typeof m === 'object' && !Array.isArray(m); }
  var done = {};
  function add(m){ if (okDone(m)) Object.keys(m).forEach(function(day){ if (okDone(m[day])) done[day] = Object.assign({}, done[day], m[day]); }); }
  var mins = old && [15, 30, 45, 60, 90].indexOf(old.mins) !== -1 ? old.mins : 30;
  if (old && old.v === 2) { add(old.done); return Object.assign({v:2, start:typeof old.start === 'string' ? old.start : today(), mins:mins, done:done}, typeof planClean === 'function' ? planClean(old) : {}); }
  var mine = Array.isArray(d.exams) && d.exams.some(function(x){ return !x.example; });
  if (!old && !mine) return null;
  if (Array.isArray(d.exams)) d.exams.forEach(function(x){ add(x.done); });
  if (old) {
    add(old.done);
    if (typeof old.exam === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(old.exam)) {
      var list = Array.isArray(d.exams) ? d.exams : [RNJOY.EXAM_EXAMPLE];
      if (!list.some(function(x){ return x.id === 'sp-exam'; })) d.exams = list.concat([{id:'sp-exam', name:'My exam', date:old.exam, course:'all', done:{}}]);
    }
  }
  return {v:2, start:old && typeof old.made === 'string' ? old.made : today(), mins:mins, done:done};
}
/* Quiz Builder "Only questions I got wrong": question id -> the day it was last missed. A right answer removes it. */
function wrongFromMistakes(list){
  var w = {};
  (list || []).forEach(function(m){ if (m.k.indexOf('q:') === 0) { var id = m.k.split(':').slice(2).join(':'); if (id) w[id] = m.d; } });
  return w;
}
/* Every answer to a main-bank question comes through here. at: when it was answered, if not now (milliseconds). */
function markAnswer(d, id, ok, at){
  if (!id) return d;
  if (typeof knowMark === 'function') d = knowMark(d, id, ok, at);   /* its Learning / Reviewing / Mastered record */
  var w = d.wrongQs || {};
  if (ok ? !w[id] : w[id] === today()) return d;
  w = Object.assign({}, w);
  if (ok) delete w[id]; else w[id] = today();
  return Object.assign({}, d, {wrongQs:w});
}
/* Light and dark set data-theme on <html>; Auto removes it so the CSS follows the device setting. index.html applies the saved choice before the page draws. */
function applyTheme(t){
  var root = document.documentElement;
  if (t === 'light' || t === 'dark') root.setAttribute('data-theme', t); else root.removeAttribute('data-theme');
}
/* A link that opens one place in the app (app.html?think, ?try10, ?quiz=<key>, ?account=signup, #crash-3, #drug-endings...). The app reads it
 * once and tidies the address, so a refresh used to forget it and land on Home. The app refreshes by itself when a new version arrives
 * (js/launch.js, sw.js), often seconds after a link was opened. So the link is kept for this browser tab until the student leaves the place it opened (done(), called in
 * js/app.js), and after a refresh it is put back in the address before anything reads it. Runs as this file loads: before js/account.js and
 * js/app.js. js/inapp.js writes the same note when it opens the app inside the landing page.
 * An app's browser may open the page again in a new window, and "Open in
 * Chrome" takes the address as it is now. So ?think, ?try10 and ?quiz stay in the address while the student is on that screen (show()), and the note is also kept
 * for a new window for one minute (localStorage). */
var LinkKeep = (function(){
  var K = 'rnjoy.link', OVER = 'rnjoy.linkDone', SOON = 30000, NEW = 60000, LONG = 30 * 60000, link = '', at = Date.now(), again = false;
  function read(store){ try { var n = JSON.parse(store.getItem(K) || 'null'); return n && typeof n.to === 'string' && n.t <= Date.now() ? n : null; } catch (err) { return null; } }
  function write(){ var n = JSON.stringify({to:link, t:at}); try { sessionStorage.setItem(K, n); sessionStorage.removeItem(OVER); } catch (err) {} try { localStorage.setItem(K, n); } catch (err) {} }
  function forget(){ try { sessionStorage.removeItem(K); } catch (err) {} try { localStorage.removeItem(K); } catch (err) {} }
  function find(q, h){   /* the part of an address that says where to go */
    var a = (q || '').replace(/^\?/, '').split('&').filter(function(x){ return /^(think|try10)(=|$)|^quiz=[a-z0-9-]+$|^account=(signup|login)$|^plan=(monthly|quarterly|founding)$/i.test(x); });
    var b = (/^#(crash-\d+|drug-endings|medical-words|question-of-the-day|readiness-check|survival-guide)$/i.exec(h || '') || [''])[0];
    return (a.length ? '?' + a.join('&') : '') + b;
  }
  function put(search, hash){ try { history.replaceState(history.state, '', location.pathname + search + hash); } catch (err) {} }
  function plain(q){ var l = (q || '').replace(/^\?/, '').split('&').filter(function(x){ return x && !/^(think|try10|quiz)(=|$)/i.test(x); }); return l.length ? '?' + l.join('&') : ''; }
  function add(q){ return location.search + (location.search ? '&' : '?') + q; }
  function done(){   /* the student moved on: the link leaves the address, and a refresh or Back doesn't follow it again */
    var was = link; link = ''; forget();
    if (!was) return;
    try { sessionStorage.setItem(OVER, was); } catch (err) {}
    if (plain(location.search) !== location.search) put(plain(location.search), location.hash);
  }
  function show(){ var q = (/^\?(think|try10|quiz)(=[^&#]*)?/i.exec(link) || [''])[0]; if (q && /\/app\.html$/.test(location.pathname) && !find(location.search, '')) put(add(q.slice(1)), location.hash); }
  function start(){
    if (typeof location === 'undefined' || typeof sessionStorage === 'undefined') return;
    if (/[?&](checkout|portal)=|[#&](access_token|error)=/.test(location.search + location.hash)) { forget(); return; }   /* back from a payment or an email link: js/account.js decides */
    var how = ''; try { how = (performance.getEntriesByType('navigation')[0] || {}).type || ''; } catch (err) {}
    var here = read(sessionStorage), n = here, over = ''; try { over = sessionStorage.getItem(OVER) || ''; if (!n && !over) n = read(localStorage); } catch (err) {}
    var age = n ? Date.now() - n.t : 0, fresh = !!n && (age < (here ? SOON : NEW) || !!here && how === 'reload' && age < LONG);   /* refreshed; or opened again by sw.js after an update, or by the app's browser in a new window: neither counts as a refresh */
    link = find(location.search, location.hash);
    if (link) {
      if (over === link && (how === 'reload' || how === 'back_forward')) { link = ''; put(plain(location.search), location.hash); return; }
      if (fresh && n.to === link) { at = n.t; again = true; }
      write(); return;
    }
    var to = n && /^(\?[^#]*)?(#.*)?$/.exec(n.to);
    if (!to || !fresh) { forget(); return; }
    link = n.to; at = n.t; again = true; write();
    put(to[1] ? add(to[1].slice(1)) : location.search, to[2] || location.hash);
  }
  start();
  if (typeof window !== 'undefined' && window.addEventListener) window.addEventListener('popstate', function(){ if (!link && plain(location.search) !== location.search) put(plain(location.search), location.hash); });
  return {on:function(){ return !!link; }, since:function(){ return at; }, again:function(){ return again; }, at:function(){ return link; }, home:function(){ return /^#question-of-the-day$/i.test(link); }, show:show, done:done, find:find};
})();

/* The published app opens before the long wording of its content has arrived (RNJOY_TEXT in js/premium-boot.js). textReady: it is all here.
 * hasText: this one item is whole. useText: draws the screen again when it arrives. Without js/premium-boot.js everything is loaded from the start. */
function textReady(){ return typeof RNJOY_TEXT === 'undefined' || RNJOY_TEXT.ready; }
function hasText(x){ return !!x && !x.$t; }
function useText(){
  var s = useState(0), set = s[1];
  useEffect(function(){ if (textReady()) return; return RNJOY_TEXT.on(function(){ set(function(n){ return n + 1; }); }); }, []);
  return textReady();
}
/* Shown in place of a screen, or a part of one, that needs the wording. Try again refreshes the page: if the app was updated while it was open, that gets the new version. */
function TextWait(props){
  useText();
  if (textReady() || !RNJOY_TEXT.failed) return e('p', {className:'muted', role:'status'}, props.text || 'Getting your questions ready…');
  return e('section', {className:'panel', role:'alert'}, e('h2', null, 'This didn’t load'), e('p', null, 'Your progress is safe. Check your connection, then try again.'),
    e('button', {className:'btn btn-primary btn-block', onClick:function(){ if (navigator.onLine === false) RNJOY_TEXT.start(); else location.reload(); }}, 'Try again'));
}

/* Answers given on the landing page before the app was opened (kept by rnjoyKeep in js/daily-q.js). takeLandingAnswers hands them over
 * once and forgets them; addLandingAnswers counts them like any practice question: Results, the "got wrong" list and, for today's, the
 * daily goal. They don't use the Free plan's 20 a day. Older than 30 days: dropped. */
var LANDING_KEY = 'rnjoy.landingAnswers';
function landingAnswers(){
  try {
    var s = JSON.parse(localStorage.getItem(LANDING_KEY) || 'null'), since = Date.now() - 30 * 864e5;
    if (!s) return null;
    var list = (Array.isArray(s.list) ? s.list : []).filter(function(x){ return x && typeof x.id === 'string' && typeof x.ok === 'boolean' && x.t > since; });
    var sets = (Array.isArray(s.sets) ? s.sets : []).filter(function(x){ return x && typeof x.label === 'string' && x.n > 0 && x.n <= 10 && x.c >= 0 && x.c <= x.n && x.t > since; });
    return list.length || sets.length ? {list:list, sets:sets, dq:s.dq} : null;
  } catch (err) { return null; }
}
function takeLandingAnswers(){
  var s = landingAnswers(); if (!s) return null;
  try { localStorage.setItem(LANDING_KEY, JSON.stringify({dq:s.dq})); } catch (err) { return null; }   /* can't be forgotten, so don't add them again and again */
  return s;
}
function addLandingAnswers(d, s){
  var ts = Object.assign({}, d.topicStats), ss = d.stratStats, next, now = 0, day = new Date().toDateString(), done = [];
  s.list.forEach(function(x){
    var q = favItem('question', x.id); if (!q) return;   /* a question that has left the bank */
    var cur = ts[q.topic] || {c:0, a:0};
    ts[q.topic] = {c:cur.c + (x.ok ? 1 : 0), a:cur.a + 1};
    ss = addStrat(ss, q, x.ok); done.push(x);
    if (new Date(x.t).toDateString() === day) now++;
  });
  var sets = s.sets.map(function(x){ return {label:x.label, c:x.c, n:x.n, date:new Date(x.t).toDateString()}; }).reverse();
  next = Object.assign({}, d, {topicStats:ts, stratStats:ss, history:sets.concat(d.history).slice(0, 20)});
  done.forEach(function(x){ next = markAnswer(next, x.id, x.ok, x.t); });
  return bumpStreak(next, now);
}
/* RNJoy Prep can be open in two tabs (a video link opens a second one). savedRaw is the copy this tab last read or wrote: anything else in
 * localStorage was saved by another tab. The App takes that copy as soon as it appears (otherTabData), so this tab never saves an old one over it. */
var savedRaw = null;
function saveData(d){ try { var raw = JSON.stringify(d); if (raw !== savedRaw) { localStorage.setItem(KEY, raw); savedRaw = raw; } } catch (err) {} }
function otherTabData(){   /* what another tab saved since this one last looked, or null */
  try { var raw = localStorage.getItem(KEY); if (!raw || raw === savedRaw) return null; var s = JSON.parse(raw); savedRaw = raw; return s && typeof s === 'object' ? dataFrom(s) : null; } catch (err) { return null; }
}
function currentStreak(d){ return (d.streakLast === today() || d.streakLast === yesterday()) ? d.streakN : 0; }
function dailyGoal(d){ return GOAL_OPTIONS.indexOf(d.goal) !== -1 ? d.goal : DAILY_GOAL; }
function doneToday(d){ return d.goalDay && d.goalDay.day === today() ? d.goalDay.n : 0; }
/* n = flashcards or questions just done (0 for other study). They count toward today's goal; the day joins the streak once the goal is met. */
function bumpStreak(d, n){
  var t = today(), done = doneToday(d) + (n > 0 ? n : 0);
  var next = n > 0 ? Object.assign({}, d, {goalDay:{day:t, n:done}}) : d;
  if (d.streakLast === t || done < dailyGoal(d)) return next;
  return Object.assign({}, next, {streakN:d.streakLast === yesterday() ? d.streakN + 1 : 1, streakLast:t});
}

/* ================= small components ================= */
/* Favorites: the App provides {favs, toggle}; any screen can show a star without extra props. */
var FavCtx = React.createContext(null);
var FAV_TYPE = {card:'cards', question:'questions', case:'cases'};
var favMaps = null;
function favItem(type, id){
  if (!favMaps) {   /* built on first use, once every content file has loaded */
    favMaps = {cards:{}, questions:{}, cases:{}};
    CARDS.forEach(function(c){ favMaps.cards[c.id] = c; });
    QUESTIONS.concat(BODY_QUESTIONS).forEach(function(q){ favMaps.questions[q.id] = q; });
    CASES.forEach(function(c){ favMaps.cases[c.id] = c; });
  }
  return favMaps[FAV_TYPE[type]][id] || null;
}
function StarBtn(props){
  var ctx = React.useContext(FavCtx);
  if (!ctx || !favItem(props.type, props.id)) return null;
  var on = !!ctx.favs[FAV_TYPE[props.type]][props.id];
  return e('button', {className:'star-btn', 'aria-pressed':on, 'aria-label':on ? 'Remove from favorites' : 'Add to favorites',
    onClick:function(ev){ ev.stopPropagation(); ctx.toggle(props.type, props.id); }},
    e('span', {'aria-hidden':'true'}, on ? '★' : '☆'), props.compact ? null : (on ? ' Saved' : ' Save'));
}
/* The app logo (logo.svg) with the "RNJoy Prep" wordmark: RN in teal, Joy in coral, Prep in gray. */
function Brand(props){
  return e('div', {className:props.className || 'brand', role:'img', 'aria-label':'RNJoy Prep'},
    e('img', {className:'logo', src:'logo.svg', alt:'', width:32, height:32}),
    e('span', {className:'wordmark', 'aria-hidden':'true'}, e('span', {className:'wm-rn'}, 'RN'), e('span', {className:'wm-joy'}, 'Joy'), ' ', e('span', {className:'wm-prep'}, 'Prep')));
}
/* Crash safety net: if a screen throws while drawing, show a friendly message instead of a blank app.
 * It only replaces what's on screen; saved progress is never touched. */
function ScreenGuard(props){ React.Component.call(this, props); this.state = {failed:false}; }
ScreenGuard.prototype = Object.create(React.Component.prototype);
ScreenGuard.prototype.constructor = ScreenGuard;
ScreenGuard.getDerivedStateFromError = function(){ return {failed:true}; };
ScreenGuard.prototype.componentDidCatch = function(err){ try { console.error('RNJoy Prep: a screen crashed', err); } catch (x) {} };
ScreenGuard.prototype.render = function(){
  if (!this.state.failed) return this.props.children;
  return e('div', {className:'panel screen-error', role:'alert'},
    e('span', {className:'arcade-icon', 'aria-hidden':'true'}, '⚠'),
    e('h1', null, 'Something went wrong on this screen. Your progress is safe.'),
    e('p', {className:'muted'}, 'Go back to Home and try again. If it keeps happening, refreshing the page can help.'),
    e('button', {className:'btn btn-primary btn-block', onClick:this.props.onHome}, 'Back to Home'));
};

/* Timed tests (Exam mode, TEAS timed sections and the full TEAS test) hold the test while they're open, so tapping
 * a tab, Back or the browser's Back button asks first, and refreshing or closing the page gets the browser's own
 * "Leave site?" warning. hold(id, on, exit) marks a test open or closed (exit is how the test is left after the
 * browser's Back button); ask(leave) shows "Leave the test?" and runs leave() only if the student chooses Leave.
 * The App provides it. */
var TestCtx = React.createContext({hold:function(){}, ask:function(leave){ leave(); }});
function useTestHold(on, exit){
  var ctx = React.useContext(TestCtx), id = useRef('t' + Math.random().toString(36).slice(2));
  var ex = useRef(exit); ex.current = exit;
  useEffect(function(){ ctx.hold(id.current, on, function(){ if (ex.current) ex.current(); }); return function(){ ctx.hold(id.current, false); }; }, [on]);
  return ctx;
}
function LeaveDialog(props){
  useEffect(function(){ var b = document.getElementById('leave-stay'); if (b) b.focus(); }, []);
  return e('div', {className:'celebrate-backdrop', role:'dialog', 'aria-modal':'true', 'aria-labelledby':'leave-title'},
    e('div', {className:'celebrate-card leave-card'},
      e('h2', {id:'leave-title'}, props.title || 'Leave the test?'),
      e('p', {className:'muted'}, props.text || 'Your answers so far won’t be saved.'),
      e('div', {className:'btn-pair'},
        e('button', {id:'leave-stay', className:'btn btn-primary', onClick:props.onStay}, 'Keep going'),
        e('button', {className:'btn btn-ghost', onClick:props.onLeave}, 'Leave'))));
}
function BackBtn(props){ return e('button', {className:'back-btn', onClick:props.onClick}, '‹ ' + props.label); }
function Bar(props){
  var w = Math.max(0, Math.min(100, props.value)) + '%';
  return e('div', {className:'bar' + (props.tone ? ' ' + props.tone : '')}, e('i', {style:{width:w}}));
}
function Heading(props){
  return e('div', {className:'stack page-top', style:{gap:'8px'}},
    e('span', {className:'eyebrow'}, props.eyebrow),
    e('h1', null, props.title),
    props.sub ? e('p', {className:'muted'}, props.sub) : null);
}
