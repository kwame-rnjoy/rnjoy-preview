/* RNJoy Prep: Exit Exam Prep: full-length timed practice exams, results breakdown and a strategy guide. */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26000); }, 1000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

/* ================= EXIT EXAM PREP ================= */
var EXIT_EXAMS = RNJOY.EXIT_EXAMS;         /* content: data/exit-exams.js */
var EXAM_STRATEGY = RNJOY.EXAM_STRATEGY;   /* content: data/exit-exams.js */
var EXIT_BY = {};
EXIT_EXAMS.forEach(function(x){ EXIT_BY[x.id] = x; });
var EXIT_MINUTES = 90;
var EXIT_TYPE = {mc:'Multiple choice', multi:'Select all that apply', order:'Ordered response', calc:'Calculation', matrix:'Matrix grid', dropdown:'Drop-down', highlight:'Highlight', bowtie:'Bowtie'};

/* A small seeded random number generator, so a saved exam reopens with the same order. */
function seededRandom(seed){ var s = seed >>> 0; return function(){ s = (s + 0x6D2B79F5) >>> 0; var t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function seededShuffle(list, seed){ var r = seededRandom(seed), b = list.slice(); for (var i = b.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var t = b[i]; b[i] = b[j]; b[j] = t; } return b; }
function range(n){ var a = []; for (var i = 0; i < n; i++) a.push(i); return a; }
function examOrder(exam, seed){ return seededShuffle(range(exam.items.length), seed); }
function itemOrder(it, seed, n){ return seededShuffle(range(n), seed + 7919 * (it.id.length + n)); }

/* Highlight items reuse the Next Gen components, which read the text from a chart note. */
function exitNgnQ(it){ return it.type === 'highlight' ? Object.assign({note:0}, it) : it; }
function exitCs(it){ return it.type === 'highlight' ? {chart:{notes:[{time:it.time, segs:it.segs}]}} : null; }

/* Every item is worth 1: partial credit on Next Gen items follows the same rules as the case studies. */
function exitScore(it, a){
  a = a || {};
  if (it.type === 'mc') return a.o === 0 ? 1 : 0;
  if (it.type === 'order') return a.order && a.order.every(function(v, i){ return v === i; }) ? 1 : 0;
  if (it.type === 'calc') { var v = parseAnswer(a.v || ''); return v !== null && Math.abs(v - it.ans) < 1e-6 ? 1 : 0; }
  var s = ngnScore(exitNgnQ(it), exitCs(it), a);
  return s.max ? s.pts / s.max : 0;
}
function exitReady(it, a){
  a = a || {};
  if (it.type === 'mc') return a.o != null;
  if (it.type === 'order') return true;
  if (it.type === 'calc') return parseAnswer(a.v || '') !== null;
  return ngnReady(exitNgnQ(it), a);
}
var TOPIC_COURSE = {};
COURSES.forEach(function(c){ c.topics.forEach(function(t){ TOPIC_COURSE[t] = c.id; }); });

function examResults(exam, answers){
  var byC = {}, byT = {}, got = 0;
  exam.items.forEach(function(it){
    var s = exitScore(it, answers[it.id]); got += s;
    var c = TOPIC_COURSE[it.topic];
    byC[c] = byC[c] || {id:c, n:0, got:0}; byC[c].n++; byC[c].got += s;
    byT[it.topic] = byT[it.topic] || {id:it.topic, n:0, got:0}; byT[it.topic].n++; byT[it.topic].got += s;
  });
  function list(o){ return Object.keys(o).map(function(k){ var x = o[k]; x.p = Math.round(100 * x.got / x.n); return x; }); }
  var courses = list(byC).sort(function(a, b){ return COURSES.indexOf(COURSE[a.id]) - COURSES.indexOf(COURSE[b.id]); });
  var topics = list(byT).sort(function(a, b){ return a.p - b.p || b.n - a.n; });
  return {got:got, n:exam.items.length, pct:Math.round(100 * got / exam.items.length), courses:courses, topics:topics,
    weak:topics.filter(function(t){ return t.p < 70; }).slice(0, 6)};
}
function mmss(secs){ secs = Math.max(0, Math.round(secs)); var m = Math.floor(secs / 60), s = secs % 60; return m + ':' + (s < 10 ? '0' : '') + s; }

/* ---------- answering one item ---------- */
function ExitOrder(props){
  var it = props.it, order = props.a.order || itemOrder(it, props.seed, it.steps.length), done = props.done;
  function move(i, by){ var j = i + by; if (j < 0 || j >= order.length) return; var n = order.slice(); var t = n[i]; n[i] = n[j]; n[j] = t; props.set({order:n}); }
  return e('div', {className:'stack'},
    e('ol', {className:'exit-order'}, order.map(function(si, i){
      var ok = done && si === i;
      return e('li', {key:'o' + si, className:'exit-step' + (done ? (ok ? ' good' : ' bad') : '')},
        e('span', {className:'exit-step-n num'}, i + 1),
        e('span', {className:'grow'}, it.steps[si]),
        done ? null : e('span', {className:'exit-step-btns'},
          e('button', {className:'btn btn-ghost btn-sm', disabled:i === 0, 'aria-label':'Move up', onClick:function(){ move(i, -1); }}, '↑'),
          e('button', {className:'btn btn-ghost btn-sm', disabled:i === order.length - 1, 'aria-label':'Move down', onClick:function(){ move(i, 1); }}, '↓')));
    })),
    done ? null : e('p', {className:'small muted'}, 'Use the arrows to put the steps in order, first at the top.'));
}
function ExitMC(props){
  var it = props.it, order = itemOrder(it, props.seed, it.o.length), pickd = props.a.o, done = props.done, letters = ['A','B','C','D'];
  return e('div', {className:'opts'}, order.map(function(oi, k){
    var cls = 'opt' + (!done && pickd === oi ? ' picked' : '');
    if (done) cls += oi === 0 ? ' correct' : (pickd === oi ? ' wrong' : ' dim');
    return e('button', {key:'o' + oi, className:cls, disabled:done, 'aria-pressed':pickd === oi, onClick:function(){ props.set({o:oi}); }},
      e('span', {className:'opt-top'}, e('span', {className:'letter'}, letters[k]), e('span', null, it.o[oi][0])),
      done && (oi === 0 || pickd === oi) ? e('span', {className:'why'}, e('b', {className:oi === 0 ? 'ok' : 'no'}, oi === 0 ? 'Right: ' : 'Not this one: '), it.o[oi][1]) : null);
  }));
}
function ExitCalc(props){
  var it = props.it, v = props.a.v || '', done = props.done;
  return e('div', {className:'stack'},
    e('p', {className:'small muted'}, ROUND_TXT[it.dp]),
    e('div', {className:'arcade-form'},
      e('label', {className:'sr-only', htmlFor:'calc-' + it.id}, 'Your answer'),
      e('input', {id:'calc-' + it.id, className:'arcade-input num', type:'text', inputMode:'decimal', autoComplete:'off', placeholder:'Your answer', value:v, disabled:done,
        onChange:function(ev){ props.set({v:ev.target.value}); }}),
      e('span', {className:'arcade-unit'}, it.unit)));
}
function ExitItem(props){
  var it = props.it, a = props.a || {}, done = !!props.done;
  if (it.type === 'mc') return e(ExitMC, props);
  if (it.type === 'order') return e(ExitOrder, props);
  if (it.type === 'calc') return e(ExitCalc, props);
  var q = exitNgnQ(it), cs = exitCs(it), p = {q:q, cs:cs, a:a, set:props.set, done:done};
  if (it.type === 'multi') return e(NgnMulti, p);
  if (it.type === 'matrix') return e(NgnMatrix, p);
  if (it.type === 'dropdown') return e(NgnDropdown, p);
  if (it.type === 'highlight') return e(NgnHighlight, p);
  return e(NgnBowtie, p);
}
/* The model answer for item types whose components don’t explain themselves. */
function ExitWhy(props){
  var it = props.it;
  if (it.type === 'order') return e('div', {className:'panel'}, e('b', null, 'Correct order'), e('ol', {className:'steps'}, it.steps.map(function(s, i){ return e('li', {key:'s' + i}, s); })), e('p', {className:'small'}, it.why));
  if (it.type === 'calc') return e('div', {className:'panel'}, e('b', null, 'Answer: ' + fmtN(it.ans) + ' ' + it.unit), e('p', {className:'small'}, it.why));
  return null;
}

/* ---------- taking an exam ---------- */
function ExitRun(props){
  var run = props.run, exam = EXIT_BY[run.exam];
  var order = useMemo(function(){ return examOrder(exam, run.seed); }, [run.exam, run.seed]);
  var n = useState(Date.now()); var now = n[0], setNow = n[1];
  var left = Math.max(0, Math.round((run.endsAt - now) / 1000));
  useEffect(function(){ var id = setInterval(function(){ setNow(Date.now()); }, 1000); return function(){ clearInterval(id); }; }, []);
  useEffect(function(){ if (left <= 0) props.onFinish(true); }, [left <= 0]);
  var it = exam.items[order[run.idx]], a = run.answers[it.id] || {};
  function set(v){ var ans = Object.assign({}, run.answers); ans[it.id] = v; props.onRun(Object.assign({}, run, {answers:ans})); }
  function next(){
    var ans = run.answers;
    if (it.type === 'order' && !(ans[it.id] && ans[it.id].order)) { ans = Object.assign({}, ans); ans[it.id] = {order:itemOrder(it, run.seed, it.steps.length)}; }
    if (run.idx + 1 >= order.length) { props.onRun(Object.assign({}, run, {answers:ans})); props.onFinish(false, ans); return; }
    props.onRun(Object.assign({}, run, {answers:ans, idx:run.idx + 1}));
    try { window.scrollTo(0, 0); } catch (err) {}
  }
  var last = run.idx + 1 >= order.length;
  return e(React.Fragment, null,
    e('div', {className:'row between'},
      e(BackBtn, {onClick:props.onLeave, label:'Exit Exam Prep'}),
      e('span', {className:'exit-timer num' + (left <= 300 ? ' hurry' : ''), role:'timer', 'aria-label':'Time left ' + mmss(left)}, '⏱ ' + mmss(left))),
    e('div', {className:'row between'},
      e('span', {className:'small muted num'}, exam.title + ' · Question ' + (run.idx + 1) + ' of ' + order.length),
      e('span', {className:'row', style:{gap:'8px'}}, rnOnlyExit(it) ? e(RnLevel) : null, e('span', {className:'pill'}, EXIT_TYPE[it.type]))),
    e('div', {className:'progress-line'}, e('i', {style:{width:pct(run.idx, order.length) + '%'}})),
    e('p', {className:'stem'}, it.q),
    changesOften(it.topic) ? e(GuideNote) : null,
    e(ExitItem, {key:it.id, it:it, a:a, set:set, seed:run.seed}),
    e('button', {className:'btn btn-primary btn-block', disabled:!exitReady(it, a), onClick:next}, last ? 'Finish exam' : 'Next question'),
    e('div', {className:'row between'},
      e('span', {className:'small muted'}, 'You can’t go back to earlier questions.'),
      e(ConfirmBtn, {label:'Finish early', question:'Finish now? Unanswered questions score 0.', yes:'Finish', onYes:function(){ props.onFinish(false); }})));
}

/* ---------- results ---------- */
function ExitResults(props){
  var exam = EXIT_BY[props.examId], rec = props.rec;
  var r = useMemo(function(){ return examResults(exam, rec.answers); }, [rec]);
  var sa = useState(false); var allTopics = sa[0], setAll = sa[1];
  var op = useState(null); var open = op[0], setOpen = op[1];
  var coach = React.useContext(CoachCtx);   /* timed exams don't interrupt: Mistake Coach asks here, in the review */
  var order = examOrder(exam, rec.seed);
  var band = r.pct >= 80 ? 'Strong result on this practice exam. Keep your weak spots sharp.' : r.pct >= 70 ? 'Good base. Focused work on the areas below should lift your score.' : 'Keep building. Start with the "Study these next" list below.';
  var shown = allTopics ? r.topics : r.topics.slice(0, 8);
  return e(React.Fragment, null,
    e(BackBtn, {onClick:props.onBack, label:'Exit Exam Prep'}),
    e('div', {className:'panel'},
      e('span', {className:'eyebrow'}, exam.title + ' · Results'),
      e('div', {className:'big num'}, r.pct + '%'),
      e('p', {className:'muted num'}, (Math.round(r.got * 10) / 10) + ' of ' + r.n + ' points · time used ' + mmss(rec.secs) + ' · ' + rec.date),
      e('p', null, band),
      e('p', {className:'small muted'}, 'Practice scores show your progress but can’t predict your HESI, ATI or NCLEX result.')),
    e('div', {className:'stack'},
      e('h2', null, 'Study these next'),
      r.weak.length ? e('div', {className:'list'}, r.weak.map(function(t){
        var nCards = CARDS.filter(function(c){ return c.deck === t.id; }).length, nQs = QUESTIONS.filter(function(q){ return q.topic === t.id; }).length;
        return e('div', {key:t.id, className:'li review'},
          e('span', {className:'grow'},
            e('span', {className:'row between'}, e('b', null, DECK[t.id].name), e('span', {className:'small muted num'}, t.p + '% · ' + t.n + (t.n === 1 ? ' question' : ' questions'))),
            e('span', {className:'small muted'}, COURSE[TOPIC_COURSE[t.id]].name),
            e(Bar, {value:t.p, tone:'amber'}),
            e('span', {className:'row'},
              nCards ? e('button', {className:'chip', onClick:function(){ props.startCards(t.id); }}, 'Flashcards (' + nCards + ')') : null,
              nQs ? e('button', {className:'chip', onClick:function(){ props.startQuiz('custom', [t.id], DECK[t.id].name); }}, 'Quick quiz') : null)));
      })) : e('p', {className:'muted'}, 'No sub-topic scored below 70%. Great work: retake another exam to keep improving.')),
    e('div', {className:'stack'},
      e('h2', null, 'By course'),
      e('div', {className:'panel'}, r.courses.map(function(c){
        return e('div', {key:c.id, className:'toprow'},
          e('span', null, COURSE[c.id].name),
          e('span', {className:'small muted num'}, c.p + '% · ' + c.n + (c.n === 1 ? ' question' : ' questions')),
          e(Bar, {value:c.p, tone:c.p >= 80 ? 'good' : c.p >= 70 ? '' : 'amber'}));
      }))),
    e('div', {className:'stack'},
      e('h2', null, 'By sub-topic, weakest first'),
      e('div', {className:'panel'}, shown.map(function(t){
        return e('div', {key:t.id, className:'toprow'},
          e('span', null, DECK[t.id].name),
          e('span', {className:'small muted num'}, t.p + '% · ' + t.n),
          e(Bar, {value:t.p, tone:t.p >= 80 ? 'good' : t.p >= 70 ? '' : 'amber'}));
      })),
      r.topics.length > 8 ? e('button', {className:'btn btn-ghost btn-sm', onClick:function(){ setAll(!allTopics); }}, allTopics ? 'Show fewer' : 'Show all ' + r.topics.length + ' sub-topics') : null),
    e('div', {className:'stack'},
      e('h2', null, 'Review your answers'),
      e('p', {className:'small muted'}, coach && coach.on ? 'Tap a question to see the correct answer and the reasons. For questions you missed, Mistake Coach asks why, so you can spot your patterns.' : 'Tap a question to see the correct answer and the reasons.'),
      e('div', {className:'list'}, order.map(function(ix, k){
        var it = exam.items[ix], s = exitScore(it, rec.answers[it.id]), isOpen = open === it.id;
        var mark = s === 1 ? ['good', 'Correct'] : s > 0 ? ['amber', Math.round(s * 100) + '%'] : ['bad', rec.answers[it.id] ? 'Incorrect' : 'Not answered'];
        var ckey = 'x:' + props.examId + ':' + rec.seed + ':' + it.id, missed = s < 1 && !!rec.answers[it.id], tag = missed && coach && coach.on ? coach.get(ckey) : null;
        return e('div', {key:it.id, className:'exit-review' + (isOpen ? ' open' : '')},
          e('button', {className:'li', 'aria-expanded':isOpen, onClick:function(){ setOpen(isOpen ? null : it.id); }},
            e('span', {className:'grow'},
              e('span', {className:'row between'}, e('b', null, 'Q' + (k + 1) + ' · ' + EXIT_TYPE[it.type]), e('span', {className:'pill ' + mark[0]}, mark[1])),
              e('span', {className:'small muted clamp2'}, it.q),
              e('span', {className:'small muted'}, DECK[it.topic].name + (tag ? ' · ' + MISTAKE_BY[tag].icon + ' ' + MISTAKE_BY[tag].short : '')))),
          isOpen ? e('div', {className:'exit-review-body stack'},
            e('p', {className:'stem'}, it.q),
            e(ExitItem, {it:it, a:rec.answers[it.id] || {}, set:function(){}, seed:rec.seed, done:true}),
            e(ExitWhy, {it:it}),
            rec.answers[it.id] ? e(StatusNote, {id:it.id}) : null,
            missed ? e(CoachAsk, {qkey:ckey, topic:it.topic, compact:true}) : null) : null);
      }))),
    e('div', {className:'btn-pair'},
      e('button', {className:'btn btn-ghost', onClick:props.onBack}, 'All exams'),
      e('button', {className:'btn btn-primary', onClick:props.onRetake}, 'Retake this exam')));
}

/* ---------- strategy guide ---------- */
function ExitStrategy(props){
  return e(React.Fragment, null,
    e(BackBtn, {onClick:props.onBack, label:'Exit Exam Prep'}),
    e(Heading, {eyebrow:'Exit Exam Prep · Strategy', title:'Test-taking strategies', sub:'Use these to choose the best answer when more than one option looks right.'}),
    EXAM_STRATEGY.map(function(s){
      return e('div', {key:s.h, className:'panel'},
        e('h3', null, s.h),
        e('p', null, s.p),
        e('ul', {className:'debrief'}, s.tips.map(function(t, i){ return e('li', {key:'t' + i}, t); })));
    }),
    e('button', {className:'btn btn-primary btn-block', onClick:props.onBack}, 'Back to the exams'));
}

/* ---------- main screen ---------- */
function ExitPrep(props){
  var d = props.data, st = props.view, setSt = props.setView, run = d.exitRun;
  function go(v){ setSt(Object.assign({}, v)); try { window.scrollTo(0, 0); } catch (err) {} }
  var results = d.exitResults || {};
  function start(id){ var t = Date.now(); props.onRun({exam:id, seed:t % 1000000007, idx:0, answers:{}, started:t, endsAt:t + EXIT_MINUTES * 60000}); go({view:'run'}); }
  function finish(timedOut, answersNow){
    var r = d.exitRun; if (!r) return;
    var answers = answersNow || r.answers, exam = EXIT_BY[r.exam];
    var res = examResults(exam, answers);
    var rec = {date:new Date().toLocaleDateString(undefined, {day:'numeric', month:'short', year:'numeric'}), seed:r.seed, answers:answers,
      secs:Math.min(EXIT_MINUTES * 60, Math.round((Date.now() - r.started) / 1000)), pct:res.pct, timedOut:!!timedOut};
    var per = exam.items.map(function(it){ return {topic:it.topic, ok:exitScore(it, answers[it.id]) === 1, id:answers[it.id] ? it.id : null}; });
    props.onDone(r.exam, rec, per);
    go({view:'results', exam:r.exam, at:0});
  }
  if (st.view === 'strategy') return e(ExitStrategy, {onBack:function(){ go({view:'home'}); }});
  if (st.view === 'intro' && EXIT_BY[st.exam]) {
    var x = EXIT_BY[st.exam], counts = {};
    x.items.forEach(function(it){ counts[it.type] = (counts[it.type] || 0) + 1; });
    return e(React.Fragment, null,
      e(BackBtn, {onClick:function(){ go({view:'home'}); }, label:'Exit Exam Prep'}),
      e(Heading, {eyebrow:'Exit Exam Prep', title:x.title, sub:x.items.length + ' questions mixed across all courses, in the style of HESI and ATI exit exams. All questions are original.'}),
      e('div', {className:'panel'},
        e('h3', null, 'Before you start'),
        e('ul', {className:'debrief'},
          e('li', null, 'You have ' + EXIT_MINUTES + ' minutes. The timer keeps running even if you leave this screen.'),
          e('li', null, 'Questions come one at a time and you can’t go back, as on many exit exams.'),
          e('li', null, 'Your answers are saved as you go, so you can return if the page closes.'),
          e('li', null, 'Unanswered questions score 0 when time runs out.'),
          e('li', null, 'Next Gen items give partial credit, as in the case studies.'))),
      e('div', {className:'panel'},
        e('h3', null, 'Question types'),
        e('div', {className:'chips'}, Object.keys(EXIT_TYPE).filter(function(k){ return counts[k]; }).map(function(k){ return e('span', {key:k, className:'pill'}, EXIT_TYPE[k] + ' × ' + counts[k]); }))),
      e('button', {className:'btn btn-ghost btn-block', onClick:function(){ go({view:'strategy'}); }}, 'Read the strategy guide first'),
      e('button', {className:'btn btn-primary btn-block', onClick:function(){ start(x.id); }}, 'Start the ' + EXIT_MINUTES + '-minute exam'));
  }
  if (st.view === 'run' && run && EXIT_BY[run.exam]) return e(ExitRun, {key:run.exam + '-' + run.seed, run:run, onRun:props.onRun, onFinish:finish, onLeave:function(){ go({view:'home'}); }});
  if (st.view === 'results' && results[st.exam] && results[st.exam][st.at || 0]) return e(ExitResults, {key:st.exam + '-' + (st.at || 0), examId:st.exam, rec:results[st.exam][st.at || 0],
    startCards:props.startCards, startQuiz:props.startQuiz, onBack:function(){ go({view:'home'}); }, onRetake:function(){ go({view:'intro', exam:st.exam}); }});

  var runLeft = run ? Math.round((run.endsAt - Date.now()) / 1000) : 0;
  return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ props.go('practise'); }, label:'Practice'}),
    e(Heading, {eyebrow:'Practice · Exit Exam Prep', title:'Exit Exam Prep', sub:'75-question timed practice exams with original questions, styled after HESI and ATI exit exams. Each covers every course and mixes classic and Next Gen NCLEX question types.'}),
    e('button', {className:'arcade-entry', onClick:function(){ go({view:'strategy'}); }},
      e('span', {className:'arcade-icon', 'aria-hidden':'true'}, '✓'),
      e('span', {className:'grow-text'}, e('b', null, 'Test-taking strategy guide'), e('span', {className:'small muted'}, 'ABCs, Maslow, safety first and how to eliminate wrong answers')),
      e('span', {className:'chev', 'aria-hidden':'true'}, '›')),
    e('div', {className:'list'}, EXIT_EXAMS.map(function(x){
      var hist = results[x.id] || [], best = hist.reduce(function(m, h){ return Math.max(m, h.pct); }, -1);
      var mine = run && run.exam === x.id, other = run && run.exam !== x.id;
      return e('div', {key:x.id, className:'li review'},
        e('span', {className:'grow'},
          e('span', {className:'row between'}, e('b', null, x.title), e('span', {className:'small muted num'}, x.items.length + ' questions · ' + EXIT_MINUTES + ' min')),
          e('span', {className:'small muted num'}, hist.length ? 'Last: ' + hist[0].pct + '% · Best: ' + best + '% · ' + hist.length + (hist.length === 1 ? ' attempt' : ' attempts') : 'Not taken yet'),
          mine ? e('span', {className:'small num'}, 'In progress: question ' + (run.idx + 1) + ' of ' + x.items.length + ' · ' + (runLeft > 0 ? mmss(runLeft) + ' left' : 'time is up')) : null,
          e('span', {className:'row'},
            mine ? e('button', {className:'btn btn-primary btn-sm', onClick:function(){ go({view:'run'}); }}, runLeft > 0 ? 'Resume' : 'See results')
              : e('button', {className:'btn btn-primary btn-sm', disabled:!!other, onClick:function(){ go({view:'intro', exam:x.id}); }}, hist.length ? 'Retake' : 'Start'),
            hist.length ? e('button', {className:'btn btn-ghost btn-sm', onClick:function(){ go({view:'results', exam:x.id, at:0}); }}, 'Last results') : null),
          other ? e('span', {className:'small muted'}, 'Finish the exam in progress first.') : null));
    })),
    e('p', {className:'note'}, 'All questions and clients are original and fictional. Practice scores show your progress but can’t predict your HESI, ATI or NCLEX result.'));
}
