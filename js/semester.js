/* RNJoy Prep: Pick your semester. A card on Home (and Me › Settings) asks which semester the student is in and which courses they're
 * taking, then the Study tab, Topic Tracks, Quick Tips and Explain It show those courses first. NCLEX prep shows every course in
 * NCLEX test plan order, and My Program (js/program.js) builds its semesters from it: this is the app's one semester setting.
 * It only changes the ORDER: nothing is hidden or locked, and the Free/Premium rules are unchanged.
 * The guesses and orders are in data/semester.js. The choice is saved with the rest of the progress as d.semester
 * ({sem:'2', courses:[...]} or {skipped:true}), so it's in Export/Import.
 * LPN / PN: "LPN / PN program" (sem 'pn', with ticked courses) and "NCLEX-PN prep" (sem 'pnclex', every course in NCLEX-PN test plan
 * order) are choices in this same setting. For them, the RN-only items in data/pn.js are left out of quizzes, the Readiness Check,
 * the simulator and My Program (pnApply below), and RN-level tools are marked "RN-level, optional". */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26000); }, 1000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

var SEM_GUESS = RNJOY.SEMESTER_GUESS || {};
var NCLEX_ORDER = RNJOY.NCLEX_ORDER || [];
var COURSE_SHORT = RNJOY.COURSE_SHORT || {};
var TRACK_COURSES = RNJOY.TRACK_COURSES || {};
var SEM_CHOICES = [['1', '1st'], ['2', '2nd'], ['3', '3rd'], ['4', '4th'], ['5', '5th'], ['nclex', 'NCLEX-RN prep'], ['pn', 'LPN / PN program'], ['pnclex', 'NCLEX-PN prep']];
var SEM_NUMBERED = ['1', '2', '3', '4', '5'];   /* the RN semesters My Program lists */
var PN_NCLEX_ORDER = RNJOY.PN_NCLEX_ORDER || NCLEX_ORDER;
var PN_SCOPE_NOTE = RNJOY.PN_SCOPE_NOTE || '';
var RN_ONLY = RNJOY.RN_ONLY || {};
var RN_ONLY_Q = {}, RN_ONLY_CASE = {}, RN_ONLY_EXIT = {};
['delegateToLpn', 'chargeNurse', 'management'].forEach(function(k){ (RN_ONLY[k] || []).forEach(function(id){ RN_ONLY_Q[id] = true; }); });
(RN_ONLY.cases || []).forEach(function(id){ RN_ONLY_CASE[id] = true; });
(RN_ONLY.exit || []).forEach(function(id){ RN_ONLY_EXIT[id] = true; });

/* The saved choice, set by the App every time it draws, so any screen can order its lists without extra props. */
var semNow = null;
function semSync(d){ semNow = d && d.semester && d.semester.sem ? d.semester : null; pnApply(); }

/* The picker shows the choices in two labeled groups. */
var SEM_GROUPS = [['rn', 'RN: nursing school or NCLEX prep', ['1', '2', '3', '4', '5', 'nclex']], ['pn', 'LPN / PN: school or NCLEX prep', ['pn', 'pnclex']]];

/* LPN / PN. semPN(): the student picked LPN / PN program or NCLEX-PN prep. */
function semPN(){ return !!(semNow && (semNow.sem === 'pn' || semNow.sem === 'pnclex')); }
function rnOnlyQuestion(q){ return !!(q && RN_ONLY_Q[q.id]); }
function rnOnlyCase(id){ return !!RN_ONLY_CASE[id]; }
function rnOnlyExit(it){ return !!(it && RN_ONLY_EXIT[it.id]); }
function rnOnlyTool(id){ return (RN_ONLY.tools || []).indexOf(id) !== -1; }
/* The question, flashcard and simulator lists every screen reads (QUESTIONS, CARDS, CASES) are views of the full lists:
 *   LPN / PN students: everything except the RN-only items (data/pn.js);
 *   everyone else: everything except the LPN/LVN-role items (pnOnly:true in data/pn-content.js).
 * The full lists are kept here; lookups by id (favorites, saved progress) and the Free/Premium sets (js/plan.js, worked out
 * once at load from the full lists) are unchanged. */
var PN_FULL = null, pnOn = null;
function pnOnlyItem(x){ return !!(x && x.pnOnly); }
function pnApply(){
  if (typeof QUESTIONS === 'undefined' || typeof CARDS === 'undefined' || typeof CASES === 'undefined') return;
  if (!PN_FULL) PN_FULL = {
    pnQuestions:QUESTIONS.filter(function(q){ return !rnOnlyQuestion(q); }), rnQuestions:QUESTIONS.filter(function(q){ return !pnOnlyItem(q); }),
    pnCards:CARDS.slice(), rnCards:CARDS.filter(function(c){ return !pnOnlyItem(c); }),
    pnCases:CASES.filter(function(c){ return !rnOnlyCase(c.id); }), rnCases:CASES};
  var want = semPN();
  if (want === pnOn) return;
  pnOn = want;
  QUESTIONS = want ? PN_FULL.pnQuestions : PN_FULL.rnQuestions;
  CARDS = want ? PN_FULL.pnCards : PN_FULL.rnCards;
  CASES = want ? PN_FULL.pnCases : PN_FULL.rnCases;
}
/* A small "RN-level, optional" mark for PN students (exit exam items and RN-level tools). */
function RnLevel(){ return semPN() ? e('span', {className:'pill amber rn-level'}, 'RN-level, optional') : null; }
/* The state-scope reminder PN students see on Home, in Settings and in My Program. */
function PnScopeNote(){ return semPN() && PN_SCOPE_NOTE ? e('span', {className:'small muted pn-note', role:'note'}, PN_SCOPE_NOTE) : null; }

/* Saved (or imported) choice: a known semester and real course ids, or "skipped", or nothing. */
function cleanSemester(s){
  if (!s || typeof s !== 'object' || Array.isArray(s)) return null;
  if (s.skipped === true) return {skipped:true};
  if (!SEM_CHOICES.some(function(c){ return c[0] === s.sem; })) return null;
  if (s.sem === 'nclex' || s.sem === 'pnclex') return {sem:s.sem, courses:[]};
  var ids = Array.isArray(s.courses) ? COURSES.map(function(c){ return c.id; }).filter(function(id){ return s.courses.indexOf(id) !== -1; }) : [];
  return ids.length ? {sem:s.sem, courses:ids} : null;
}
function semGuess(sem){ return COURSES.map(function(c){ return c.id; }).filter(function(id){ return (SEM_GUESS[sem] || []).indexOf(id) !== -1; }); }
function semCourses(){ return semNow && !semNclex() ? semNow.courses : null; }
/* NCLEX-RN prep or NCLEX-PN prep: every course, in that exam's test plan order. */
function semNclex(){ return !!(semNow && (semNow.sem === 'nclex' || semNow.sem === 'pnclex')); }
function semOrder(){ return semNow && semNow.sem === 'pnclex' ? PN_NCLEX_ORDER : NCLEX_ORDER; }
function semOrderLabel(){ return semNow && semNow.sem === 'pnclex' ? 'In NCLEX-PN test plan order' : 'In NCLEX test plan order'; }
function semMine(ids){
  var mine = semCourses();
  if (!mine) return false;
  return [].concat(ids || []).some(function(id){ return mine.indexOf(id) !== -1; });
}
/* Lower comes first: 0 for the student's courses, 1 for the rest; with NCLEX prep, the course's place in the test plan order. */
function semRank(ids){
  ids = [].concat(ids || []);
  var order = semOrder();
  if (semNclex()) return Math.min.apply(null, ids.map(function(id){ var i = order.indexOf(id); return i === -1 ? order.length : i; }).concat([order.length]));
  return semCourses() && !semMine(ids) ? 1 : 0;
}
/* A stable sort: items keep their usual order inside each rank. */
function semSort(list, idsOf){
  if (!semNow) return list;
  return list.map(function(x, i){ return {x:x, i:i, r:semRank(idsOf(x))}; }).sort(function(a, b){ return a.r - b.r || a.i - b.i; }).map(function(o){ return o.x; });
}
function trackCourses(t){ return TRACK_COURSES[t.id] || []; }
function semName(sem){ var c = SEM_CHOICES.filter(function(x){ return x[0] === sem; })[0]; return !c ? '' : SEM_NUMBERED.indexOf(sem) === -1 ? c[1] : c[1] + ' semester'; }
/* "2nd semester · Med-Surg, Pharm" */
function semLabel(s){
  if (!s || !s.sem) return '';
  if (s.sem === 'nclex') return 'NCLEX-RN prep · every course, by test plan weight';
  if (s.sem === 'pnclex') return 'NCLEX-PN prep · every course, by test plan weight (Coordinated Care first)';
  return semName(s.sem) + ' · ' + s.courses.map(function(id){ return COURSE_SHORT[id] || COURSE[id].name; }).join(', ');
}

/* A small label above a group of a list ("Your courses" / "All courses"). */
function SemLabel(props){ return e('p', {className:'eyebrow sem-label'}, props.children); }

/* The two questions. value: the saved choice (or null). onSave(choice); onSkip (first time only); onCancel (when changing). */
function SemesterPicker(props){
  var cur = props.value && props.value.sem ? props.value : null;
  var ss = useState(null); var sem = ss[0], setSem = ss[1];
  var cs = useState([]); var ticked = cs[0], setTicked = cs[1];
  var headRef = useRef(null);
  useEffect(function(){ if (sem && headRef.current) headRef.current.focus(); }, [sem]);
  function choose(s){
    if (s === 'nclex' || s === 'pnclex') { props.onSave({sem:s, courses:[]}); return; }
    setTicked(cur && cur.sem === s ? cur.courses.slice() : semGuess(s));
    setSem(s);
  }
  function toggle(id){ setTicked(function(t){ return t.indexOf(id) !== -1 ? t.filter(function(x){ return x !== id; }) : t.concat([id]); }); }
  if (!sem) return e('div', {className:'stack sem-step'},
    e('h2', {className:'sem-q'}, 'What semester or program are you in?'),
    e('p', {className:'small muted'}, 'Your courses will show first in Study, My Program, Topic Tracks, Quick Tips and Explain It. LPN / PN choices also leave RN-only questions out of your quizzes.'),
    SEM_GROUPS.map(function(g){
      return e('div', {key:g[0], className:'sem-group'},
        e('p', {className:'sem-group-label', id:'sem-group-' + g[0]}, g[1]),
        e('div', {className:'sem-grid' + (g[2].length === 2 ? ' sem-grid-half' : ''), role:'group', 'aria-labelledby':'sem-group-' + g[0]}, SEM_CHOICES.filter(function(c){ return g[2].indexOf(c[0]) !== -1; }).map(function(c){
          return e('button', {key:c[0], className:'btn btn-ghost sem-btn', 'aria-pressed':!!(cur && cur.sem === c[0]), onClick:function(){ choose(c[0]); }}, c[1]);
        })));
    }),
    props.onSkip ? e('button', {className:'link-btn sem-skip', onClick:props.onSkip}, 'Skip') : null,
    props.onCancel ? e('button', {className:'link-btn sem-skip', onClick:props.onCancel}, 'Cancel') : null);
  var guessed = !(cur && cur.sem === sem);
  return e('div', {className:'stack sem-step'},
    e('h2', {className:'sem-q', tabIndex:-1, ref:headRef}, 'What are you taking right now?'),
    e('p', {className:'small muted'}, (guessed ? 'We ticked the usual courses for ' + semName(sem) + '. ' : '') + 'Tick or untick anything that’s different at your school.'),
    e('fieldset', {className:'sem-checks'},
      e('legend', {className:'sr-only'}, 'Courses you’re taking'),
      COURSES.map(function(c){
        var on = ticked.indexOf(c.id) !== -1;
        return e('label', {key:c.id, className:'sem-check' + (on ? ' on' : '')},
          e('input', {type:'checkbox', checked:on, onChange:function(){ toggle(c.id); }}),
          e('span', null, c.name));
      })),
    ticked.length ? null : e('p', {className:'small muted', role:'status'}, 'Tick at least one course.'),
    e('div', {className:'btn-pair'},
      e('button', {className:'btn btn-ghost', onClick:function(){ setSem(null); }}, '‹ Back'),
      e('button', {className:'btn btn-primary', disabled:!ticked.length, onClick:function(){ props.onSave({sem:sem, courses:ticked}); }}, 'Looks right')));
}

/* Home: the questions the first time, then a one-line summary with Change. Hidden after Skip (Me › Settings still has it). */
function SemesterHome(props){
  var s = props.data.semester;
  var es = useState(false); var editing = es[0], setEditing = es[1];
  if (s && s.skipped && !editing) return null;
  if (!s || editing) return e('section', {className:'panel sem-card', 'aria-label':'Pick your program'},
    e('span', {className:'eyebrow'}, 'Pick your program'),
    e(SemesterPicker, {value:s, onSave:function(v){ props.onSave(v); setEditing(false); },
      onSkip:!s ? function(){ props.onSave({skipped:true}); } : null, onCancel:s ? function(){ setEditing(false); } : null}));
  return e('section', {className:'panel sem-summary row', 'aria-label':'Your program'},
    e('span', {className:'sem-ic', 'aria-hidden':'true'}, e(NavIcon, {name:'cap'})),
    e('span', {className:'grow'}, e('span', {className:'eyebrow'}, 'Your program'), e('b', {className:'sem-text'}, semLabel(s)), e(PnScopeNote)),
    e('button', {className:'btn btn-ghost sem-change', onClick:function(){ setEditing(true); }, 'aria-label':'Change your program and courses'}, 'Change'));
}

/* Me › Settings: the same, always available. */
function SemesterSetting(props){
  var s = props.data.semester;
  var es = useState(false); var editing = es[0], setEditing = es[1];
  var set = s && s.sem;
  return e('div', {className:'stack', style:{gap:'8px'}},
    e('b', null, 'Your program and courses'),
    editing ? e('div', {className:'sem-inline'}, e(SemesterPicker, {value:s, onSave:function(v){ props.onSave(v); setEditing(false); }, onCancel:function(){ setEditing(false); }})) : e(React.Fragment, null,
      e('div', {className:'row between sem-setting'},
        e('span', {className:set ? '' : 'muted'}, set ? semLabel(s) : 'Not set'),
        e('button', {className:'btn btn-ghost sem-change', onClick:function(){ setEditing(true); }}, set ? 'Change' : 'Pick')),
      e('span', {className:'small muted'}, semPN() ? 'Your courses show first in Study, My Program, Topic Tracks, Quick Tips and Explain It. RN-only questions (like the RN assigning work to an LPN/LVN) and the charge nurse simulator case are left out of your quizzes.' : 'Your courses show first in Study, My Program, Topic Tracks, Quick Tips and Explain It. Nothing is hidden.'),
      e(PnScopeNote)));
}
