/* RNJoy Prep: RNJoy Practice NCLEX (Simulate tab). An adaptive full-length practice exam on the NCLEX-RN or NCLEX-PN test plan
 * (from the student's program setting), using only the app's existing questions. The engine is js/practice-nclex-engine.js (PX);
 * this file has the screens: the start screen with past attempts, the disclaimer, the exam itself, breaks, results and the review.
 * The exam in progress is saved after every answer as d.pxRun and finished attempts as d.pxExams, so both sync to the account
 * and a Study mode exam can be resumed on any device. Background: PRACTICE-NCLEX-STATUS.md. */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 25000); }, 2000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

var PX_DISCLAIMER = 'RNJoy Practice NCLEX follows the real exam’s adaptive format with original RNJoy Prep questions. It is not the official NCLEX, does not use real NCLEX questions, and is not affiliated with or endorsed by NCSBN. Your result shows where you’re strong and what to study next, but it’s an estimate and can’t predict your official NCLEX result.';
var PX_DISCLAIMER_SHORT = 'A practice estimate with original questions. Not the official NCLEX, not affiliated with NCSBN, and it can’t predict your official result.';
var PX_BAND = {
  ready:{name:'Strong result', tone:'good', text:'This is a strong result on this practice exam. Right answers bring harder questions, and you kept reaching them. Keep your weaker categories sharp.'},
  borderline:{name:'Mixed result', tone:'amber', text:'Your result landed in the middle on this practice exam. Work on your weakest categories below, then try again.'},
  keep:{name:'Keep practicing', tone:'bad', text:'This practice exam found some gaps to work on. Start with your weakest categories below. Every exam shows you what to study next.'}
};

/* The full question bank by id (QUESTIONS is the student's view of it; the exam pool is worked out by PX.pool from the full bank). */
var pxById = null;
function pxQ(id){ if (!pxById) { pxById = {}; RNJOY.QUESTIONS.forEach(function(q){ pxById[q.id] = q; }); } return pxById[id] || null; }
function pxProg(){ return semPN() ? 'pn' : 'rn'; }
function pxPool(prog){ return PX.pool(prog, planQuestions(), RN_ONLY_Q); }   /* Free plan: free questions only (js/plan.js) */
function pxLeft(d){ return PX.attemptsLeft(d, isPremium(), FREE.practiceExams); }
function pxExamName(prog){ return prog === 'pn' ? 'NCLEX-PN' : 'NCLEX-RN'; }
function pxDate(ms){ return new Date(ms).toLocaleDateString(undefined, {day:'numeric', month:'short', year:'numeric'}); }
function pxHm(secs){ secs = Math.max(0, Math.round(secs || 0)); var h = Math.floor(secs / 3600), m = Math.floor(secs % 3600 / 60); return h ? h + ' h ' + m + ' min' : m + ' min'; }
function pxClock(secs){ secs = Math.max(0, Math.round(secs)); var h = Math.floor(secs / 3600), m = Math.floor(secs % 3600 / 60), s = secs % 60; return h + ':' + pad(m) + ':' + pad(s); }
/* Topics in a category, for "Practice this category". */
function pxCatTopics(c){ return Object.keys(RNJOY.PN_TOPIC_CATEGORY).filter(function(t){ return PX.categoryOf({topic:t}) === c && DECK[t]; }); }

/* ---------- the coaching report: words for the saved report (PX.coach builds it from ids and numbers) ---------- */
var pxIdx = null;
function pxIndex(){ return pxIdx || (pxIdx = PX.contentIndex(RNJOY)); }
function pxNum(x){ return String(Math.round(x * 10) / 10); }
/* What each category covers, in plain words. care differs for RN and PN. */
var PX_CAT_WHAT = {
  care:{rn:'Management of Care is about organizing safe care: setting priorities, delegating and assigning, advocating, consent and your legal duties.',
    pn:'Coordinated Care is about working safely within your role: setting priorities, assigning tasks, advocating, consent and your legal duties.'},
  pharm:{rn:'This area is about giving medicines and IV therapy safely: what each drug is for, what to check first, side effects to watch for and what to teach.',
    pn:'This area is about giving medicines safely: what each drug is for, what to check first, side effects to watch for and what to teach.'},
  safety:'This area is about keeping clients safe: preventing falls and errors, using equipment safely and stopping the spread of infection.',
  rrp:'Reduction of Risk Potential is about spotting problems early: lab values, vital signs, tests and procedures, and changes after surgery.',
  phys:'Physiological Adaptation is about caring for clients with acute, chronic or life-threatening illness, and recognizing when someone is getting worse.',
  psych:'Psychosocial Integrity is about mental health, therapeutic communication, coping, crisis and keeping clients safe from harm.',
  hpm:'Health Promotion and Maintenance is about growth and development, pregnancy and newborn care, screening, immunizations and teaching healthy habits.',
  basic:'Basic Care and Comfort is about everyday care done well: nutrition, elimination, mobility, rest, hygiene and comfort.'
};
/* Study tips for each area: how to approach the questions and what to review. Strategy only, no new medical facts. */
var PX_CAT_TIPS = {
  care:{rn:['When a question asks who to see first, rank the options: airway, breathing and circulation, then safety, then anything new or unexpected.',
    'For delegation questions, ask: is the client stable, and is the task routine? Keep assessment, teaching and judgment calls with the nurse.',
    'Redo your missed questions below and read why each wrong option is wrong. That’s where these questions are won.'],
    pn:['When a question asks who to see first, rank the options: airway, breathing and circulation, then safety, then anything new or unexpected.',
    'For assignment questions, ask: is the client stable, and is the task routine? Remember that LPN/LVN scope varies by state.',
    'Redo your missed questions below and read why each wrong option is wrong. That’s where these questions are won.']},
  pharm:['Learn each drug you missed by its class first. Drugs in a class share most uses, side effects and teaching points.',
    'Before choosing an answer, ask yourself: what would I check before giving this, and what would I report after?',
    'A few minutes of flashcards every day beats one long session for medicines.'],
  safety:['Ask “What could hurt this client right now?” The option that removes the most immediate danger is usually the best.',
    'For infection questions, first name how the germ spreads, then match the precautions to it.',
    'Read the reason for every option in your missed questions, not just the right one.'],
  rrp:['When you see a lab value or vital sign, decide first: is it normal, a little off, or dangerous?',
    'Link each finding to the client’s condition and medicines before you choose an action.',
    'A change from the client’s baseline usually matters more than a single number.'],
  phys:['Look for the cue that shows the client is getting worse, and pick the action that deals with it first.',
    'Picture the body system involved and what happens when it stops working well, then ask which option fixes the most urgent problem.',
    'Use the Topic Track or Explain It topic below to connect the signs, the cause and the care.'],
  psych:['For communication questions, choose the answer that focuses on the client’s feelings and keeps them talking.',
    'Safety comes first: any risk of harm to self or others outranks other needs.',
    'Rule out answers that argue, give advice, falsely reassure or ask “why”.'],
  hpm:['Ask whether the finding is expected for the client’s age or stage, or a warning sign.',
    'Make a one-page sheet of the milestones, screenings and schedules you missed, and look at it each day.',
    'For teaching questions, choose the answer the client can actually act on.'],
  basic:['Think about what helps the client eat, move, rest and stay comfortable, safely.',
    'Before you choose, ask: what is the simplest safe step to try first?',
    'Use the flashcards below for the sub-topics you missed.']
};
function pxCatText(map, c, prog){ var v = map[c]; return v && !Array.isArray(v) && typeof v === 'object' ? v[prog] : v; }
var PX_TYPE_NAME = {multi:'Select-all-that-apply', matrix:'Matrix grid', bowtie:'Bowtie', dropdown:'Drop-down', highlight:'Highlight'};
var PX_TYPE_TIP = {multi:'Treat each option as its own true-or-false question, instead of looking for a set that fits together.',
  matrix:'Go row by row and decide each row on its own before moving to the next.',
  bowtie:'Start in the middle with the condition, then choose the actions and the things to monitor that match it.',
  dropdown:'Read the whole sentence with your choice in place before moving on.',
  highlight:'Highlight only the findings that matter for the question asked, not every finding that looks abnormal.'};
function pxPatternText(p){
  if (p.k === 'priority') return 'Priority and first-action questions were tougher for you than other questions at the same level: you earned ' + pxNum(p.got) + ' of ' + p.n + ' points on them. These ask what to do first, so practice ranking the options: airway, breathing and circulation, then safety.';
  if (p.k === 'type') return PX_TYPE_NAME[p.type] + ' questions were tougher for you than others at the same level: ' + pxNum(p.got) + ' of ' + p.n + ' points. ' + PX_TYPE_TIP[p.type];
  if (p.k === 'calc') return 'Dosage calculations slipped: ' + pxNum(p.got) + ' of ' + p.n + ' points. Set each one up the same way every time, and finish with a quick “does this amount make sense?” check.';
  if (p.k === 'late') return (p.a - p.b >= 10 ? 'Your accuracy dropped later in the exam: ' + p.a + '% of points in the first third, ' + p.b + '% in the last third.'
      : 'Later in the exam you missed more than the question level would suggest: the last third had easier questions (level ' + p.lb + ' of 5, compared with ' + p.la + ' at the start), but you earned ' + p.b + '% of points, compared with ' + p.a + '% at the start.')
    + ' A short reset every 25 to 30 questions (a deep breath, a stretch) can help, and timed practice builds stamina.';
  if (p.k === 'slow') return 'You slowed down later in the exam: about ' + p.a + ' seconds a question in the first third, and ' + p.b + ' in the last third. Timed practice can help you keep a steady pace.';
  return '';
}

/* One link or plan item: its words, minutes and what it opens. */
function pxItem(x, prog, props){
  var o = props.open || {};
  function topicsOf(cs){ return [].concat.apply([], (cs || []).map(pxCatTopics)); }
  function names(cs){ return (cs || []).map(function(c){ return PX.catName(prog, c); }).join(', '); }
  if (x.k === 'cards' && DECK[x.topic]) return {label:DECK[x.topic].name + ' flashcards' + (x.n ? ': about ' + x.n + ' cards' : ''), icon:'🗂', locked:!deckFreeCount(x.topic), go:function(){ props.startCards(x.topic, 'pxexam'); }};
  if (x.k === 'eli5' && typeof ELI5_BY !== 'undefined' && ELI5_BY[x.id]) return {label:'Explain It: ' + ELI5_BY[x.id].title, icon:'💡', locked:!eli5Free(ELI5_BY[x.id]), go:function(){ o.eli5(x.id); }};
  if (x.k === 'track' && typeof TRACK_BY !== 'undefined' && TRACK_BY[x.id]) return {label:'Topic Track: ' + TRACK_BY[x.id].title, icon:'🧭', locked:!trackFree(TRACK_BY[x.id]), go:function(){ o.track(x.id); }};
  if (x.k === 'lesson' && typeof LESSON !== 'undefined' && LESSON[x.id]) return {label:'Audio lesson: ' + LESSON[x.id].title, icon:'🎧', locked:featureLocked('lessons'), go:function(){ o.lesson(x.id); }};
  if (x.k === 'dive' && typeof DIVE !== 'undefined' && DIVE[x.id]) return {label:'Deep dive: ' + DIVE[x.id].title, icon:'🔍', locked:featureLocked('dives'), go:function(){ o.dive(x.id); }};
  if (x.k === 'redo') {   /* the Free plan opens only its free questions (js/plan.js), so say how many */
    var nFree = isPremium() ? x.ids.length : x.ids.filter(function(id){ return questionFree(pxQ(id)); }).length;
    return {label:'Redo your ' + x.ids.length + ' missed ' + PX.catName(prog, x.c) + ' questions' + (nFree < x.ids.length ? ' (' + nFree + ' open on the Free plan)' : ''), icon:'↺', locked:!nFree, go:function(){ props.startQuiz('pxmiss', x.ids, 'Your missed questions · ' + PX.catName(prog, x.c), x.ids.length); }};
  }
  if (x.k === 'quiz') return {label:x.n + ' practice questions: ' + names(x.cs), icon:'✎', go:function(){ props.startQuiz('pxcat', topicsOf(x.cs), 'Practice · ' + names(x.cs), x.n); }};
  if (x.k === 'timed') return {label:'Timed practice: ' + x.n + ' questions, 90 seconds each', icon:'⏱', go:function(){ props.startQuiz('pxcat', topicsOf(x.cs), 'Timed practice', x.n, {exam:true}); }};
  if (x.k === 'strat' && typeof STRAT !== 'undefined' && STRAT[x.id]) return {label:x.n + ' ' + STRAT[x.id].name + ' questions, with tips', icon:'✓', go:function(){ props.startQuiz('strategy', [x.id], null, x.n); }};
  if (x.k === 'guide') return {label:'Read the test-taking strategies', icon:'✓', go:function(){ props.go('strategies'); }};
  if (x.k === 'doselessons') return {label:'Dosage Math, Step by Step', icon:'🧮', go:function(){ o.doseLessons(); }};
  if (x.k === 'dose') return {label:'Dosage Math Arcade practice', icon:'🎯', go:function(){ o.dose(); }};
  if (x.k === 'next') return {label:'When you feel ready, take another practice exam', icon:'✚', go:null};
  return null;
}
function PxLink(props){
  var it = pxItem(props.x, props.prog, props.ctx);
  if (!it) return null;
  if (!it.go) return e('div', {className:'px-plan-item'}, e('span', {'aria-hidden':'true'}, it.icon), e('span', {className:'grow small'}, it.label));
  return e('button', {className:'px-plan-item', onClick:it.go},
    e('span', {'aria-hidden':'true'}, it.icon),
    e('span', {className:'grow'}, it.label, it.locked ? ' ' : null, lockMark(it.locked)),
    props.x.min ? e('span', {className:'small muted num'}, props.x.min + ' min') : null,
    e('span', {className:'chev', 'aria-hidden':'true'}, '›'));
}

/* The report under the results breakdown. */
function PxCoach(props){
  var x = props.rec, r = props.report, prog = x.prog;
  var rank = ['a great place to start', 'a good next step', 'worth a little time too'];
  return e('div', {className:'stack px-coach'},
    e('div', {className:'stack', style:{gap:'8px'}},
      e('span', {className:'eyebrow'}, 'Your coaching report'),
      e('h2', null, 'Your 3 focus areas'),
      e('p', {className:'small muted'}, x.band === 'ready' ? 'You did well. These are the areas where a little more work will keep you sharp.' : 'Every exam shows you where to grow. Here’s where to spend your time first.')),
    r.focus.map(function(f, i){
      return e('div', {key:'f' + f.c, className:'panel stack'},
        e('div', {className:'row between'}, e('h3', null, (i + 1) + '. ' + PX.catName(prog, f.c)), e('span', {className:'pill amber num'}, f.p + '%')),
        e('p', null, pxCatText(PX_CAT_WHAT, f.c, prog) + ' You earned ' + pxNum(f.got) + ' of ' + f.n + ' points here, so it’s ' + rank[i] + '.'),
        f.topics.length ? e('p', {className:'small muted'}, 'Missed most: ' + f.topics.filter(function(t){ return DECK[t]; }).map(function(t){ return DECK[t].name; }).join(', ') + '.') : null);
    }),
    e('h2', null, 'Patterns we noticed'),
    r.patterns.length ? e('div', {className:'panel'}, e('ul', {className:'debrief'}, r.patterns.map(function(p, i){ return e('li', {key:'p' + i}, pxPatternText(p)); })))
      : e('p', {className:'muted'}, 'No clear patterns stood out this time. That’s a good sign: your misses were spread out, not stuck on one kind of question.'),
    e('h2', null, 'Tips for each focus area'),
    r.focus.map(function(f){
      return e('div', {key:'t' + f.c, className:'panel stack'},
        e('h3', null, PX.catName(prog, f.c)),
        e('ul', {className:'debrief'}, (pxCatText(PX_CAT_TIPS, f.c, prog) || []).map(function(t, i){ return e('li', {key:'tip' + i}, t); })),
        f.links.length ? e('div', {className:'px-plan-items'}, f.links.map(function(l, i){ return e(PxLink, {key:'l' + i, x:l, prog:prog, ctx:props}); })) : null,
        f.redo.length ? e(PxLink, {x:{k:'redo', c:f.c, ids:f.redo}, prog:prog, ctx:props}) : null);
    }),
    e('h2', null, 'Your 7-day plan'),
    e('p', {className:'small muted'}, 'About 20 to 30 minutes a day, built from your missed questions and focus areas. Tap any item to start it.'),
    r.plan.map(function(day, i){
      var mins = day.reduce(function(t, it){ return t + (it.min || 0); }, 0);
      return e('div', {key:'d' + i, className:'panel stack px-day'},
        e('div', {className:'row between'}, e('h3', null, 'Day ' + (i + 1)), e('span', {className:'small muted num'}, 'about ' + mins + ' min')),
        e('div', {className:'px-plan-items'}, day.map(function(it, k){ return e(PxLink, {key:'i' + k, x:it, prog:prog, ctx:props}); })));
    }),
    e('p', {className:'small muted'}, 'You’ve got this. Small steps every day add up.'));
}

/* ---------- the start screen ---------- */
function PxHome(props){
  var d = props.data, run = d.pxRun, list = d.pxExams || [], prog = pxProg(), left = pxLeft(d);
  var sm = useState('study'); var mode = sm[0], setMode = sm[1];
  var now = Date.now(), tl = run ? PX.timeLeft(run, now) : null;
  var chrono = list.slice(0, 12).reverse();
  return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ props.go('simulate'); }, label:'Simulate'}),
    e(Heading, {eyebrow:'Simulate · Practice exam', title:'RNJoy Practice NCLEX', sub:'An NCLEX-style CAT simulator (Computerized Adaptive Testing) on the ' + pxExamName(prog) + ' test plan. Questions get harder when you’re right and easier when you’re wrong, and the test stops anywhere from 85 to 150 questions, just like the real exam’s format.'}),
    e('p', {className:'small muted', style:{margin:0}}, 'Using the ' + pxExamName(prog) + ' test plan from your program setting' + (prog === 'pn' ? ', with RN-only questions left out' : '') + '. Change your program in Me › Settings.'),
    run ? e('div', {className:'panel stack'},
      e('div', {className:'row between'}, e('span', {className:'eyebrow'}, 'Exam in progress'), e('span', {className:'pill'}, run.mode === 'real' ? 'Real exam mode' : 'Study mode')),
      e('p', {className:'num'}, run.items.length + ' questions answered · ' + pxExamName(run.prog) + ' · started ' + pxDate(run.start)),
      run.mode === 'real' ? e('p', {className:'small num'}, tl > 0 ? pxClock(tl) + ' left on the 5-hour clock. It keeps running while you’re away.' : 'Time is up. Open it to see your results.')
        : e('p', {className:'small muted num'}, 'Time used so far: ' + pxHm(run.secs) + '. Pick up where you left off, on this device or any device you sign in on.'),
      run.prog !== prog ? e('p', {className:'small muted'}, 'This exam uses the ' + pxExamName(run.prog) + ' test plan you had when you started it.') : null,
      e('div', {className:'btn-pair'},
        e(ConfirmBtn, {label:'End exam', question:'End now and see your results?', yes:'End', onYes:props.onEnd}),
        e('button', {className:'btn btn-primary', onClick:props.onResume}, run.mode === 'real' && tl <= 0 ? 'See results' : 'Resume')))
    : e('div', {className:'panel stack'},
      e('h3', {id:'px-mode'}, 'Choose a mode'),
      e('div', {className:'chips', role:'group', 'aria-labelledby':'px-mode'},
        e('button', {className:'chip', 'aria-pressed':mode === 'study', onClick:function(){ setMode('study'); }}, 'Study mode'),
        e('button', {className:'chip', 'aria-pressed':mode === 'real', onClick:function(){ setMode('real'); }}, 'Real exam mode')),
      mode === 'study' ? e('p', {className:'small muted'}, 'No clock pressure. Pause anytime with Save and exit, and resume later on any device. Your results will note that the timing wasn’t like test day.')
        : e('p', {className:'small muted'}, 'Like test day: a 5-hour clock that keeps running, with optional breaks offered at about 2 hours and 3½ hours. No pausing otherwise.'),
      e('button', {className:'btn btn-primary btn-block btn-main', onClick:function(){ props.onStart(mode); }}, 'Start the practice exam', left ? null : ' ', lockMark(!left)),
      !isPremium() && left ? e('p', {className:'small muted', style:{margin:0}}, 'The Free plan includes ' + FREE.practiceExams + ' full practice exam.') : null),
    e('div', {className:'panel'},
      e('h3', null, 'How it works'),
      e('ul', {className:'debrief'},
        e('li', null, 'It starts at medium difficulty. A right answer makes the next question a bit harder, a wrong one a bit easier.'),
        e('li', null, 'Questions follow the ' + pxExamName(prog) + ' test plan categories and mix in Next Gen types: select all, matrix, drop-down, highlight and bowtie.'),
        e('li', null, 'It asks at least 85 questions. Then it stops once it has a clear picture of your level, or at 150 questions.'),
        e('li', null, 'No going back to earlier questions, like the real exam. Answers and explanations are shown at the end.'),
        e('li', null, 'Each exam picks questions you haven’t seen in earlier practice exams first.'),
        e('li', null, 'Your progress is saved after every answer.'))),
    list.length ? e('div', {className:'stack'},
      e('h2', null, 'Your practice exams'),
      list.length > 1 ? e('div', {className:'panel'},
        e('span', {className:'eyebrow'}, 'Question level reached, oldest to newest'),
        e('div', {className:'ready-trend', role:'img', 'aria-label':'Question level reached, oldest to newest: ' + chrono.map(function(x){ return x.reached + ' of 5'; }).join(', ')},
          chrono.map(function(x, i){
            return e('span', {key:'t' + i, className:'ready-col'},
              e('span', {className:'ready-stick'}, e('i', {className:PX_BAND[x.band].tone, style:{height:Math.max(4, x.reached / 5 * 100) + '%'}})),
              e('span', {className:'small muted num'}, x.reached));
          })),
        e('p', {className:'small muted'}, 'The average difficulty (1–5) of your last 20 questions in each exam. Higher means you were answering harder questions.')) : null,
      e('div', {className:'list'}, list.map(function(x){
        var b = PX_BAND[x.band];
        return e('button', {key:x.id, className:'li', onClick:function(){ props.openResult(x.id); }},
          e('span', {className:'grow'},
            e('span', {className:'row between'}, e('b', null, pxDate(x.start)), e('span', {className:'pill ' + b.tone}, b.name)),
            e('span', {className:'small muted num'}, x.n + ' questions · ' + pxHm(x.secs) + ' · ' + (x.mode === 'real' ? 'Real exam mode' : 'Study mode') + ' · ' + pxExamName(x.prog))));
      }))) : null,
    e('p', {className:'note'}, PX_DISCLAIMER));
}

/* ---------- the disclaimer, before every exam ---------- */
function PxDisclaimer(props){
  useEffect(function(){ var b = document.getElementById('px-agree'); if (b) b.focus(); }, []);
  return e(React.Fragment, null,
    e(BackBtn, {onClick:props.onBack, label:'Practice NCLEX'}),
    e(Heading, {eyebrow:'RNJoy Practice NCLEX · ' + (props.mode === 'real' ? 'Real exam mode' : 'Study mode'), title:'Before you start'}),
    e('div', {className:'panel stack', role:'note'},
      e('p', null, PX_DISCLAIMER)),
    e('button', {id:'px-agree', className:'btn btn-primary btn-block', onClick:props.onAgree}, 'I understand'),
    e('button', {className:'btn btn-ghost btn-block', onClick:props.onBack}, 'Not now'));
}

/* ---------- an optional break (Real exam mode) ---------- */
function PxBreak(props){
  var until = props.until;
  var n = useState(Date.now()); var now = n[0], setNow = n[1];
  useEffect(function(){ var id = setInterval(function(){ setNow(Date.now()); }, 1000); return function(){ clearInterval(id); }; }, []);
  var left = props.timeLeft;
  if (until) {
    var b = Math.max(0, Math.round((until - now) / 1000));
    return e('div', {className:'panel stack px-break', role:'status'},
      e('span', {className:'eyebrow'}, 'Break'),
      e('div', {className:'big num'}, b > 0 ? mmss(b) : 'Break over'),
      e('p', {className:'small muted num'}, 'The exam clock is still running: ' + pxClock(left) + ' left.'),
      e('button', {className:'btn btn-primary btn-block', onClick:props.onDone}, b > 0 ? 'End break and continue' : 'Continue the exam'));
  }
  return e('div', {className:'panel stack px-break'},
    e('span', {className:'eyebrow'}, 'Optional break'),
    e('h2', null, 'Take a ' + PX.BREAK_MINS + '-minute break?'),
    e('p', null, 'You’ve been testing for about ' + (props.which === 0 ? '2 hours' : '3½ hours') + '. On test day, breaks are optional and the clock keeps running during them. It does here too.'),
    e('p', {className:'small muted num'}, pxClock(left) + ' left on the clock.'),
    e('div', {className:'btn-pair'},
      e('button', {className:'btn btn-ghost', onClick:props.onDone}, 'Skip the break'),
      e('button', {className:'btn btn-primary', onClick:props.onTake}, 'Take a break')));
}

/* ---------- the exam ---------- */
function PxRun(props){
  var run = props.run, cur = run.cur, q = cur ? pxQ(cur.id) : null, it = q ? examItem(q) : null;
  var sa = useState({}); var ans = sa[0], setAns = sa[1];
  var n = useState(Date.now()); var now = n[0], setNow = n[1];
  var real = run.mode === 'real', left = PX.timeLeft(run, now), brk = PX.breakDue(run, now);
  useEffect(function(){ if (!real) return; var id = setInterval(function(){ setNow(Date.now()); }, 1000); return function(){ clearInterval(id); }; }, [real]);
  useEffect(function(){ if (real && left <= 0) props.onFinish(run, 'time'); }, [real && left <= 0]);
  useEffect(function(){ if ((!cur || !q) && !(real && left <= 0)) props.onNext(run); }, [cur ? cur.id : null]);   /* resumed without a current question (or it was removed): pick one */
  useEffect(function(){ setAns({}); try { window.scrollTo(0, 0); } catch (err) {} }, [cur ? cur.id : null]);
  if (!cur || !q || (real && left <= 0)) return e('p', {className:'muted', role:'status'}, 'Loading…');
  /* a break in progress is saved with the exam (breakUntil), so closing the app during it doesn't offer it again */
  if (real && (brk !== -1 || run.breakUntil)) return e(React.Fragment, null,
    e(BackBtn, {onClick:props.onLeave, label:'Leave (clock keeps running)'}),
    e(PxBreak, {key:'b' + brk, which:brk, until:run.breakUntil || null, timeLeft:left,
      onTake:function(){ props.onRun(Object.assign({}, run, {breaks:(run.breaks || []).concat([brk]), breakUntil:Date.now() + PX.BREAK_MINS * 60000})); },
      onDone:function(){ props.onRun(Object.assign({}, run, {breaks:brk === -1 || (run.breaks || []).indexOf(brk) !== -1 ? run.breaks || [] : (run.breaks || []).concat([brk]), breakUntil:null})); }}));
  var ready = exitReady(it, ans);
  function submit(){
    var a = ans;
    if (it.type === 'order' && !(a && a.order)) a = {order:itemOrder(it, run.seed, it.steps.length)};
    props.onAnswer(run, q, exitScore(it, a), a);
  }
  return e(React.Fragment, null,
    e('div', {className:'row between'},
      real ? e(BackBtn, {onClick:props.onLeave, label:'Leave (clock keeps running)'}) : e(BackBtn, {onClick:props.onLeave, label:'Save and exit'}),
      real ? e('span', {className:'exit-timer num' + (left <= 600 ? ' hurry' : ''), role:'timer', 'aria-label':'Time left ' + pxClock(left)}, '⏱ ' + pxClock(left))
        : e('span', {className:'small muted'}, 'Study mode')),
    e('div', {className:'row between'},
      e('span', {className:'small muted num'}, 'Question ' + (run.items.length + 1) + ' · 85 to 150'),
      q.type ? e('span', {className:'pill amber'}, 'Next Gen · ' + EXIT_TYPE[q.type]) : null),
    e('div', {className:'progress-line'}, e('i', {style:{width:Math.min(100, pct(run.items.length, PX.MIN_Q)) + '%'}})),
    e('p', {className:'stem'}, q.q),
    changesOften(q.topic) ? e(GuideNote) : null,
    e(ExitItem, {key:q.id, it:it, a:ans, set:setAns, seed:run.seed}),
    e('button', {className:'btn btn-primary btn-block', disabled:!ready, onClick:submit}, 'Submit answer'),
    e('p', {className:'small muted'}, 'You can’t go back to earlier questions. Answers and explanations are shown at the end. Your progress is saved after every answer.'),
    e('div', {className:'row between'},
      e('span', {className:'small muted'}, real ? 'The clock keeps running if you leave.' : 'Save and exit keeps your place.'),
      e(ConfirmBtn, {label:'End exam', question:'End now and see results?', yes:'End', onYes:function(){ props.onFinish(run, 'ended'); }})));
}

/* ---------- results ---------- */
function PxResults(props){
  var x = props.rec, b = PX_BAND[x.band];
  var so = useState(null); var open = so[0], setOpen = so[1];
  var total = x.items.reduce(function(t, p){ return t + p[1]; }, 0), overall = pct(total, x.items.length);
  var cs = PX.cats(x.prog).map(function(c){ var v = (x.cats || {})[c] || {n:0, got:0}; return {c:c, name:PX.catName(x.prog, c), n:v.n, got:v.got, p:pct(v.got, v.n)}; })
    .sort(function(a, b2){ return a.p - b2.p || b2.n - a.n; });
  var missed = x.items.filter(function(p){ return p[1] < 1 && pxQ(p[0]); });
  /* the sub-topic missed most in a category, for its flashcards */
  function worstTopic(c){
    var by = {};
    missed.forEach(function(p){ var q = pxQ(p[0]); if (PX.categoryOf(q) === c) by[q.topic] = (by[q.topic] || 0) + 1 - p[1]; });
    var ts = Object.keys(by).filter(function(t){ return DECK[t] && CARDS.some(function(cd){ return cd.deck === t; }); }).sort(function(a, b2){ return by[b2] - by[a]; });
    return ts[0] || null;
  }
  var early = x.n < PX.MIN_Q;
  var report = useMemo(function(){ var r = x.report && x.report.v === 1 ? x.report : PX.coach(x, pxIndex()); return Object.assign({}, r, {plan:PX.roundPlan(r.plan)}); }, [x.id]);   /* attempts saved before the report existed get one built now */
  return e(React.Fragment, null,
    e(BackBtn, {onClick:props.onBack, label:'Practice NCLEX'}),
    e('div', {className:'panel stack'},
      e('span', {className:'eyebrow'}, 'RNJoy Practice NCLEX · ' + pxExamName(x.prog) + ' plan · ' + pxDate(x.start)),
      e('div', null, e('span', {className:'pill px-band ' + b.tone}, b.name)),
      e('p', null, early ? 'You ended before 85 questions, so there wasn’t enough to estimate where you stand. Finish a full exam for an estimate. Your weakest categories so far are below.' : b.text),
      e('div', {className:'px-stats'},
        e('span', null, e('b', {className:'num'}, x.n), e('span', {className:'small muted'}, ' questions answered')),
        e('span', null, e('b', {className:'num'}, pxHm(x.secs)), e('span', {className:'small muted'}, ' time used')),
        e('span', null, e('b', {className:'num'}, x.reached + ' of 5'), e('span', {className:'small muted'}, ' question level reached'))),
      x.mode === 'study' ? e('p', {className:'small muted'}, 'Study mode: you could pause, so the timing wasn’t realistic. Try Real exam mode to practice with the 5-hour clock.')
        : x.why === 'time' ? e('p', {className:'small muted'}, 'Real exam mode: the 5-hour clock ran out.') : e('p', {className:'small muted'}, 'Real exam mode: timed like test day.'),
      e('p', {className:'small muted', role:'note'}, PX_DISCLAIMER_SHORT)),
    e('h2', null, 'By test plan category'),
    e('p', {className:'small muted'}, 'Weakest first. Questions adapt to you, so about half right is normal. Compare the categories with each other: anything below your overall ' + overall + '% is a weak area to study.'),
    e('div', {className:'panel'}, cs.map(function(c){
      var weak = c.n && c.p < overall, wt = weak ? worstTopic(c.c) : null;
      return e('div', {key:c.c, className:'toprow px-cat'},
        e('span', null, c.name),
        e('span', {className:'small muted num'}, c.n ? (Math.round(c.got * 10) / 10) + '/' + c.n + ' · ' + c.p + '%' : 'No questions'),
        e(Bar, {value:c.p, tone:weak ? 'amber' : 'good'}),
        weak ? e('span', {className:'row px-links'},
          e('button', {className:'chip', onClick:function(){ props.startQuiz('pxcat', pxCatTopics(c.c), 'Practice · ' + c.name, 10); }}, 'Practice ' + c.name),
          wt ? e('button', {className:'chip', onClick:function(){ props.startCards(wt, 'pxexam'); }}, DECK[wt].name + ' flashcards') : null) : null);
    })),
    e(PxCoach, {rec:x, report:report, go:props.go, startQuiz:props.startQuiz, startCards:props.startCards, open:props.open}),
    e('h2', null, 'Review what you missed'),
    missed.length ? e('p', {className:'small muted'}, missed.length + (missed.length === 1 ? ' question' : ' questions') + ' with less than full credit. Tap one to see the right answer and the reasons.')
      : e('p', {className:'muted'}, 'You got full credit on every question. Great work.'),
    missed.length ? e('div', {className:'list'}, missed.map(function(p){
      var q = pxQ(p[0]), it = examItem(q), isOpen = open === q.id, a = (x.miss || {})[q.id] || {};
      return e('div', {key:q.id, className:'exit-review' + (isOpen ? ' open' : '')},
        e('button', {className:'li', 'aria-expanded':isOpen, onClick:function(){ setOpen(isOpen ? null : q.id); }},
          e('span', {className:'grow'},
            e('span', {className:'row between'}, e('b', null, EXIT_TYPE[it.type]), e('span', {className:'pill ' + (p[1] > 0 ? 'amber' : 'bad')}, p[1] > 0 ? Math.round(p[1] * 100) + '%' : 'Missed')),
            e('span', {className:'small muted clamp2'}, q.q),
            e('span', {className:'small muted'}, (DECK[q.topic] ? DECK[q.topic].name : '') + ' · ' + PX.catName(x.prog, PX.categoryOf(q))))),
        isOpen ? e('div', {className:'exit-review-body stack'},
          e('p', {className:'stem'}, q.q),
          e(StrategyTip, {q:q, small:true}),
          e(ExitItem, {it:it, a:a, set:function(){}, seed:x.seed || 1, done:true}),
          e(TopicFig, {kind:'q', id:q.id, small:true}),
          e(ShowMeHow, {q:q}),
          e(StatusNote, {id:q.id}),
          e(CoachAsk, {qkey:'px:' + x.id + ':' + q.id, topic:q.topic, compact:true}),   /* Mistake Coach: why did you miss it? (free; saved with the progress) */
          changesOften(q.topic) ? e(GuideNote, {small:true}) : null) : null);
    })) : null,
    e('div', {className:'btn-pair'},
      e('button', {className:'btn btn-ghost', onClick:props.onBack}, 'All practice exams'),
      e('button', {className:'btn btn-primary', onClick:function(){ props.go('simulate'); }}, 'Back to Simulate')));
}

/* ---------- the screen ---------- */
function PracticeNclex(props){
  var d = props.data, st = props.view, setSt = props.setView, run = d.pxRun;
  var plan = React.useContext(PlanCtx);
  function view(v){ setSt(v); try { window.scrollTo(0, 0); } catch (err) {} }
  function start(mode){
    if (!pxLeft(d)) { plan.showLocked('pxMore', 'simulate', 'You’ve used your free practice exam', 'Your results and past exams stay in RNJoy Practice NCLEX. Upgrade to take as many practice exams as you like, with fresh questions each time.'); return; }
    view({view:'agree', mode:mode});
  }
  function begin(mode){
    var now = Date.now(), r = PX.newRun(pxProg(), mode, now, now % 1000000007);
    r = Object.assign({}, r, {cur:PX.pick(r, pxPool(r.prog), PX.history(d.pxExams, r))});
    props.onRun(r); view({view:'run'});
  }
  function next(r){ var c = PX.pick(r, pxPool(r.prog), PX.history(d.pxExams, r)); if (c) props.onRun(Object.assign({}, r, {cur:c})); else finish(r, 'empty'); }
  function finish(r, why){ var rec = PX.finish(r, why, Date.now()); if (rec.n) rec.report = PX.coach(rec, pxIndex()); props.onFinish(rec); view({view:'results', id:rec.id}); }
  function answered(r, q, s, a){
    var r2 = PX.answer(r, s, a, Date.now()), why = PX.stopReason(r2.items);
    if (!why) { var c = PX.pick(r2, pxPool(r2.prog), PX.history(d.pxExams, r2)); if (c) r2 = Object.assign({}, r2, {cur:c}); else why = 'empty'; }
    props.onAnswer(r2, q, s);   /* saved now, before anything else, so nothing is lost if the app closes */
    if (why) finish(r2, why);
  }
  if (st.view === 'agree') return e(PxDisclaimer, {mode:st.mode, onBack:function(){ view({view:'home'}); }, onAgree:function(){ begin(st.mode); }});
  if (st.view === 'run' && run) return e(PxRun, {key:run.id, run:run, onAnswer:answered, onNext:next, onFinish:finish, onRun:props.onRun,
    onLeave:function(){ view({view:'home'}); }});
  var rec = st.view === 'results' ? (d.pxExams || []).filter(function(x){ return x.id === st.id; })[0] : null;
  if (rec) return e(PxResults, {key:rec.id, rec:rec, go:props.go, startQuiz:props.startQuiz, startCards:props.startCards, open:props.open, onBack:function(){ view({view:'home'}); }});
  return e(PxHome, {data:d, go:props.go, onStart:start, onResume:function(){ view({view:'run'}); }, onEnd:function(){ if (run) finish(run, 'ended'); },
    openResult:function(id){ view({view:'results', id:id}); }});
}

/* The card in the Simulate tab. */
function PxCard(props){
  var run = props.data.pxRun, list = props.data.pxExams || [], last = list[0];
  return e('button', {className:'arcade-entry px-entry', onClick:props.onClick},
    e(Icon3, {name:'practice-nclex'}),
    e('span', {className:'grow-text'},
      e('b', null, 'RNJoy Practice NCLEX', ' ', lockMark(!run && !pxLeft(props.data))),
      e('span', {className:'small muted'}, run ? 'Exam in progress: ' + run.items.length + ' questions answered. Tap to resume.'
        : 'A full ' + pxExamName(pxProg()) + '-style practice exam.'),
      last && !run ? e('span', {className:'pill ' + PX_BAND[last.band].tone}, 'Last: ' + PX_BAND[last.band].name) : null),
    e('span', {className:'chev', 'aria-hidden':'true'}, '›'));
}
