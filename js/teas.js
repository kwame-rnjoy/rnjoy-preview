"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; window.rnjoyAuto = function(){    try { var t = +sessionStorage.getItem('rnjoy.autoAt') || 0, now = Date.now(); if (t && now - t >= 0 && now - t < 30000) return false; sessionStorage.setItem('rnjoy.autoAt', String(now)); return sessionStorage.getItem('rnjoy.autoAt') === String(now); } catch (err) { return false; } }; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 1 && window.rnjoyAuto()) location.reload(); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26500); }, 500); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }
var TEAS_NOTE = 'Practice only, not affiliated with the maker of the TEAS. TEAS is a trademark of its owner. Questions are original and written for RNJoy Prep.';
var TEAS_SECTIONS = [
  {id:'read', name:'Reading', icon:'📖', n:45, mins:55, blurb:'Main ideas, inferences, author’s purpose and reading graphics'},
  {id:'math', name:'Math', icon:'➗', n:38, mins:57, blurb:'Fractions, decimals, percentages, ratios, conversions, algebra and charts'},
  {id:'sci', name:'Science', icon:'🔬', n:50, mins:60, blurb:'Anatomy and physiology, biology, chemistry and scientific reasoning'},
  {id:'eng', name:'English and Language Usage', icon:'✍️', n:37, mins:37, blurb:'Grammar, punctuation, spelling, sentence structure and vocabulary'}
];
var TEAS_SEC = {};
TEAS_SECTIONS.forEach(function(s){ TEAS_SEC[s.id] = s; });
var TEAS_QUIZ_N = 10;
function teasTopic(id){ return 'teas-' + id; }
var TEAS = {};
TEAS_SECTIONS.forEach(function(s){
  var c = (RNJOY.TEAS || {})[s.id] || {}, passages = c.passages || {}, tips = c.tips || {};
  DECK[teasTopic(s.id)] = {id:teasTopic(s.id), name:'TEAS ' + s.name};
  TEAS[s.id] = {
    notes:c.notes || [],
    cards:(c.cards || []).map(function(x){ return {id:x.id, deck:teasTopic(s.id), front:x.front, back:x.back}; }),
    questions:(c.questions || []).filter(function(q){ return q.o && q.o.length >= 2; }).map(function(q){
      return {id:q.id, test:q.test || 0, topic:teasTopic(s.id), skill:q.skill, q:q.q, o:q.o, passage:q.p ? passages[q.p] || null : null, pid:q.p || null,
        teasTip:tips[q.id] ? {name:s.name.split(' ')[0], tip:tips[q.id]} : null};
    })
  };
  TEAS[s.id].fixed = TEAS[s.id].questions.filter(function(q){ return q.test; });
  TEAS[s.id].questions = TEAS[s.id].questions.filter(function(q){ return !q.test; });
});
function teasDraw(sec, n){
  var groups = {}, order = [];
  shuffle(TEAS[sec].questions).forEach(function(q){ var k = q.pid || q.id; if (!groups[k]) { groups[k] = []; order.push(k); } groups[k].push(q); });
  var out = [];
  order.forEach(function(k){ groups[k].forEach(function(q){ out.push(q); }); });
  return n ? out.slice(0, n) : out;
}
var TEAS_TESTS = [1, 2].filter(function(n){ return TEAS_SECTIONS.every(function(s){ return TEAS[s.id].fixed.some(function(q){ return q.test === n; }); }); });
function teasTestName(n){ return n ? 'TEAS Practice Test ' + n : 'Mixed practice test'; }
function teasTestQuestions(sec, test){ return test ? TEAS[sec].fixed.filter(function(q){ return q.test === test; }) : teasDraw(sec, TEAS_SEC[sec].n); }
function teasScore(answers){ var c = answers.filter(function(a){ return a.ok; }).length; return {c:c, n:answers.length}; }
function teasBand(p){ return p >= 80 ? {tone:'good', name:'Strong'} : p >= 65 ? {tone:'good', name:'Solid'} : p >= 50 ? {tone:'amber', name:'Developing'} : {tone:'bad', name:'Keep building'}; }
function teasOverall(rec){
  var c = 0, n = 0;
  Object.keys(rec.secs || {}).forEach(function(k){ c += rec.secs[k].c; n += rec.secs[k].n; });
  return {c:c, n:n, pct:pct(c, n)};
}
function TeasNoteBox(){ return e('p', {className:'guide-note small', role:'note'}, e('span', {'aria-hidden':'true'}, 'ⓘ'), e('span', null, TEAS_NOTE)); }
function TeasTile(props){
  return e('button', {className:'arcade-entry', onClick:props.onClick},
    e(Icon3, {name:'teas'}),
    e('span', {className:'grow-text'}, e('b', null, 'TEAS Prep', ' ', lockMark(featureLocked('teas'))), e('span', {className:'small muted'}, 'For pre-nursing: notes, cards and a timed test')),
    e('span', {className:'chev', 'aria-hidden':'true'}, '›'));
}
function TeasHome(props){
  var d = props.data, t = d.teas || {}, tests = (t.tests || []).filter(function(r){ return r.full; }), ts = d.topicStats || {};
  return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ props.go(props.back || 'home'); }, label:props.back === 'practise' ? 'Practice' : props.back === 'learn' ? 'Study' : 'Home'}),
    e(Heading, {eyebrow:'TEAS Prep', title:'Get ready for the TEAS', sub:'Study notes, flashcards and practice questions for the four sections of the TEAS 7 entrance exam, plus full timed practice tests.'}),
    e(TeasNoteBox),
    e('div', {className:'list'}, TEAS_SECTIONS.map(function(s){
      var st = ts[teasTopic(s.id)], m = TEAS[s.id].cards.filter(function(c){ return (t.mastered || {})[c.id]; }).length;
      return e('button', {key:s.id, className:'li', onClick:function(){ props.setView({view:'section', sec:s.id}); }},
        e('span', {className:'arcade-icon', 'aria-hidden':'true'}, s.icon),
        e('span', {className:'grow'},
          e('span', {className:'row between'}, e('b', null, s.name), e('span', {className:'small muted num'}, st && st.a ? pct(st.c, st.a) + '% correct' : 'Not started')),
          e('span', {className:'small muted'}, s.blurb),
          e('span', {className:'small muted num'}, TEAS[s.id].questions.length + ' questions · ' + TEAS[s.id].cards.length + ' flashcards (' + m + ' known) · test: ' + s.n + ' in ' + s.mins + ' min')),
        e('span', {className:'chev', 'aria-hidden':'true'}, '›'));
    })),
    e('div', {className:'panel'},
      e('h2', {style:{margin:0}}, 'Full practice tests'),
      e('p', null, 'All four sections, timed like the real test: ' + TEAS_SECTIONS.map(function(s){ return s.name + ' ' + s.n + ' questions in ' + s.mins + ' minutes'; }).join(', ') + '. About 3 hours 30 minutes in all.'),
      e('p', {className:'small muted'}, 'Answers are shown at the end, with a score for each section and a full review. You can take a short break between sections. Stay on the test screen: leaving it ends the test.'),
      e('div', {className:'list'}, TEAS_TESTS.concat(0).map(function(n){
        var mine = tests.filter(function(r){ return (r.test || 0) === n; }), best = mine.reduce(function(m, r){ return Math.max(m, teasOverall(r).pct); }, -1);
        return e('div', {key:n, className:'li review'}, e('span', {className:'grow'},
          e('b', null, teasTestName(n)),
          e('span', {className:'small muted'}, n ? 'Its own 170 questions, used only in this test.' : 'A new mix each time from the practice questions.'),
          e('span', {className:'small muted num'}, mine.length ? 'Last: ' + teasOverall(mine[0]).pct + '% · Best: ' + best + '% · ' + mine[0].date : 'Not taken yet'),
          e('span', {className:'row'}, e('button', {className:'btn btn-primary btn-sm', 'aria-label':(mine.length ? 'Retake ' : 'Start ') + teasTestName(n), onClick:function(){ props.startTest(n); }}, mine.length ? 'Retake' : 'Start'))));
      }))),
    (t.tests || []).length ? e('p', {className:'small muted'}, 'Your TEAS scores are in Me · Progress.') : null,
    e('p', {className:'note'}, 'Every item is fact-checked. Check your school’s TEAS requirements and the official test details before you book.'));
}
function TeasSection(props){
  var s = TEAS_SEC[props.sec], c = TEAS[props.sec], d = props.data, st = (d.topicStats || {})[teasTopic(s.id)];
  var so = useState(-1); var open = so[0], setOpen = so[1];
  var m = c.cards.filter(function(x){ return ((d.teas || {}).mastered || {})[x.id]; }).length;
  var best = ((d.teas || {}).tests || []).filter(function(r){ return r.secs && r.secs[s.id]; })[0];
  var label = 'TEAS ' + s.name;
  return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ props.setView({view:'home'}); }, label:'TEAS Prep'}),
    e(Heading, {eyebrow:'TEAS Prep · ' + s.name, title:s.icon + ' ' + s.name, sub:s.blurb + '. On the test: ' + s.n + ' questions in ' + s.mins + ' minutes.'}),
    e('div', {className:'stats num'},
      e('div', {className:'stat'}, e('b', null, st && st.a ? pct(st.c, st.a) + '%' : '–'), e('span', null, 'practice accuracy')),
      e('div', {className:'stat'}, e('b', null, m + '/' + c.cards.length), e('span', null, 'cards known')),
      e('div', {className:'stat'}, e('b', null, best ? pct(best.secs[s.id].c, best.secs[s.id].n) + '%' : '–'), e('span', null, 'last timed score'))),
    e('div', {className:'tool-grid'},
      e('button', {className:'tool', onClick:function(){ props.startCards(s.id); }}, e('span', {className:'tool-ic', 'aria-hidden':'true'}, '🃏'),
        e('span', {className:'tool-text'}, e('b', null, 'Flashcards'), e('span', {className:'small muted'}, c.cards.length + ' cards'))),
      e('button', {className:'tool', onClick:function(){ props.startQuiz('teas', [s.id], label + ' · practice', TEAS_QUIZ_N); }}, e('span', {className:'tool-ic', 'aria-hidden':'true'}, '✎'),
        e('span', {className:'tool-text'}, e('b', null, 'Practice quiz'), e('span', {className:'small muted'}, TEAS_QUIZ_N + ' questions, answers as you go'))),
      e('button', {className:'tool', onClick:function(){ props.startQuiz('teas', [s.id], label + ' · timed section', s.n, {exam:true, secs:s.mins * 60, name:label}); }}, e('span', {className:'tool-ic', 'aria-hidden':'true'}, '⏱'),
        e('span', {className:'tool-text'}, e('b', null, 'Timed section'), e('span', {className:'small muted'}, Math.min(s.n, c.questions.length) + ' questions in ' + s.mins + ' minutes')))),
    e('h2', null, 'Study notes'),
    e('div', {className:'stack', style:{gap:'8px'}}, c.notes.map(function(n, i){
      var isOpen = open === i;
      return e('div', {key:'n' + i, className:'panel h2t-sys'},
        e('button', {className:'h2t-head', 'aria-expanded':isOpen, onClick:function(){ setOpen(isOpen ? -1 : i); }},
          e('span', {className:'grow-text'}, e('b', null, n.h)),
          e('span', {className:'chev' + (isOpen ? ' open' : ''), 'aria-hidden':'true'}, '›')),
        isOpen ? e('div', {className:'stack h2t-body'}, e('p', {style:{margin:0}}, n.p),
          n.tips && n.tips.length ? e('ul', {className:'debrief'}, n.tips.map(function(x, j){ return e('li', {key:j}, x); })) : null) : null);
    })),
    s.id === 'math' ? e('p', {className:'small muted'}, 'More conversion and dosage practice: Practice · Dosage Math Arcade.') : null,
    s.id === 'sci' ? e('p', {className:'small muted'}, 'More anatomy and physiology: the Anatomy & Physiology course in Study.') : null,
    e(TeasNoteBox),
    e('p', {className:'note'}, 'Every item is fact-checked.'));
}
function TeasTest(props){
  var sv = useState(function(){ return {si:0, started:false, key:String(Date.now()), qs:TEAS_SECTIONS.map(function(s){ return teasTestQuestions(s.id, props.test); }), res:{}}; });
  var st = sv[0], setSt = sv[1];
  var test = useTestHold(st.si < TEAS_SECTIONS.length, props.onQuit);
  function quit(){ test.ask(props.onQuit); }
  if (st.si >= TEAS_SECTIONS.length) return e(TeasResults, {result:st, test:props.test, onBack:props.onQuit, onRetake:props.onRetake});
  var s = TEAS_SEC[TEAS_SECTIONS[st.si].id], qs = st.qs[st.si];
  if (!st.started) return e(React.Fragment, null,
    e(BackBtn, {onClick:quit, label:'Leave test'}),
    e('span', {className:'eyebrow'}, teasTestName(props.test) + ' · Section ' + (st.si + 1) + ' of ' + TEAS_SECTIONS.length),
    e('h1', null, s.icon + ' ' + s.name),
    e('div', {className:'panel'},
      e('p', null, qs.length + ' questions · ' + s.mins + ' minutes'),
      e('p', {className:'small muted'}, 'The timer starts when you press Start. Answers are shown at the end of the whole test. You can go back within this section until time runs out.'),
      st.si > 0 ? e('p', {className:'small'}, '✓ ' + TEAS_SEC[TEAS_SECTIONS[st.si - 1].id].name + ' is done. Take a short break if you need one.') : null),
    e('button', {className:'btn btn-primary btn-block', onClick:function(){ setSt(Object.assign({}, st, {started:true})); }}, 'Start ' + s.name),
    e(TeasNoteBox));
  return e(ExamQuiz, {key:st.key + '-' + st.si, session:{questions:qs, key:st.key, opts:{exam:true, secs:s.mins * 60, name:'TEAS ' + s.name}},
    onAnswer:props.onAnswer, onExit:props.onQuit,
    onFinish:function(answers){
      var res = Object.assign({}, st.res); res[s.id] = answers;
      var next = Object.assign({}, st, {si:st.si + 1, started:false, res:res});
      setSt(next);
      if (next.si >= TEAS_SECTIONS.length) props.onDone(next.res, props.test);
      try { window.scrollTo(0, 0); } catch (err) {}
    }});
}
function TeasResults(props){
  var res = props.result.res, seed = +props.result.key % 100000;
  var so = useState(null); var open = so[0], setOpen = so[1];
  var sm = useState(false); var onlyMissed = sm[0], setOnlyMissed = sm[1];
  var secs = TEAS_SECTIONS.map(function(s){ var sc = teasScore(res[s.id] || []); return {s:s, c:sc.c, n:sc.n, pct:pct(sc.c, sc.n)}; });
  var c = secs.reduce(function(a, x){ return a + x.c; }, 0), n = secs.reduce(function(a, x){ return a + x.n; }, 0), p = pct(c, n), band = teasBand(p);
  var shown = open ? (res[open] || []).map(function(a, i){ return Object.assign({k:i + 1}, a); }).filter(function(a){ return !onlyMissed || !a.ok; }) : [];
  return e(React.Fragment, null,
    e(BackBtn, {onClick:props.onBack, label:'TEAS Prep'}),
    e('div', {className:'panel'},
      e('span', {className:'eyebrow'}, teasTestName(props.test) + ' · Results'),
      e('div', {className:'row between'}, e('div', {className:'big num'}, p + '%'), e('span', {className:'pill ' + band.tone}, band.name)),
      e('p', {className:'muted num'}, c + ' of ' + n + ' correct'),
      e('p', {className:'small muted'}, 'This is a practice score, not an official TEAS score or prediction. Schools set their own required scores.')),
    e('h2', null, 'Score by section'),
    e('div', {className:'panel'}, secs.map(function(x){
      return e('div', {key:x.s.id, className:'toprow'}, e('span', null, x.s.icon + ' ' + x.s.name), e('span', {className:'small muted num'}, x.c + '/' + x.n + ' · ' + x.pct + '%'),
        e(Bar, {value:x.pct, tone:x.pct >= 65 ? 'good' : x.pct >= 50 ? '' : 'amber'}));
    })),
    e('h2', null, 'Review your answers'),
    e('div', {className:'chips', role:'group', 'aria-label':'Section to review'}, secs.map(function(x){
      return e('button', {key:x.s.id, className:'chip', 'aria-pressed':open === x.s.id, onClick:function(){ setOpen(open === x.s.id ? null : x.s.id); }}, x.s.name + ' (' + (x.n - x.c) + ' missed)');
    })),
    open ? e('label', {className:'check-item check-toggle' + (onlyMissed ? ' on' : '')},
      e('input', {type:'checkbox', checked:onlyMissed, onChange:function(){ setOnlyMissed(!onlyMissed); }}), e('span', null, 'Show only the questions I missed')) : e('p', {className:'small muted'}, 'Pick a section to see every question with the correct answer and the reason for each option.'),
    shown.map(function(a){
      var it = examItem(a.q);
      return e('div', {key:a.q.id, className:'panel ready-review'},
        e('div', {className:'row between'}, e('span', {className:'pill'}, 'Q' + a.k + (a.q.skill ? ' · ' + a.q.skill : '')), e('span', {className:'pill ' + (a.ok ? 'good' : 'bad')}, a.ok ? '✓ Correct' : a.a ? '✕ Missed' : 'Not answered')),
        a.q.passage ? e(Passage, {text:a.q.passage}) : null,
        e('p', {className:'stem'}, a.q.q),
        e(StrategyTip, {q:a.q, small:true}),
        e(ExitItem, {it:it, a:a.a || {}, set:function(){}, seed:seed, done:true}));
    }),
    open && !shown.length ? e('p', {className:'muted'}, 'No missed questions in this section. Great work.') : null,
    e('div', {className:'btn-pair'},
      e('button', {className:'btn btn-ghost', onClick:props.onBack}, 'TEAS Prep'),
      e('button', {className:'btn btn-primary', onClick:props.onRetake}, props.test ? 'Take this test again' : 'New mixed test')),
    e(TeasNoteBox),
    e('p', {className:'note'}, 'Every item is fact-checked.'));
}
function TeasPrep(props){
  var v = props.view, setView = function(x){ props.setView(x); try { window.scrollTo(0, 0); } catch (err) {} };
  if (v.view === 'test') return e(TeasTest, {key:'test-' + v.run, test:v.test || 0, onAnswer:props.onAnswer, onDone:props.onTestDone,
    onQuit:function(){ setView({view:'home'}); }, onRetake:function(){ setView({view:'test', test:v.test || 0, run:Date.now()}); }});
  if (v.view === 'section' && TEAS_SEC[v.sec]) return e(TeasSection, {sec:v.sec, data:props.data, setView:setView, startQuiz:props.startQuiz, startCards:props.startCards});
  return e(TeasHome, {data:props.data, go:props.go, back:props.back, setView:setView, startTest:function(n){ setView({view:'test', test:n || 0, run:Date.now()}); }});
}
function TeasProgress(props){
  var d = props.data, t = d.teas || {}, tests = t.tests || [], ts = d.topicStats || {};
  var any = tests.length || TEAS_SECTIONS.some(function(s){ var x = ts[teasTopic(s.id)]; return x && x.a; }) || Object.keys(t.mastered || {}).length;
  if (!any) return null;
  var full = tests.filter(function(r){ return r.full; });
  return e('div', {className:'stack'},
    e('h2', null, 'TEAS Prep'),
    e('div', {className:'panel'}, TEAS_SECTIONS.map(function(s){
      var x = ts[teasTopic(s.id)], m = TEAS[s.id].cards.filter(function(c){ return (t.mastered || {})[c.id]; }).length, p = x && x.a ? pct(x.c, x.a) : 0;
      return e('div', {key:s.id, className:'toprow'}, e('span', null, s.icon + ' ' + s.name),
        e('span', {className:'small muted num'}, (x && x.a ? p + '% of ' + x.a + ' answered' : 'No questions yet') + ' · ' + m + '/' + TEAS[s.id].cards.length + ' cards'),
        e(Bar, {value:p, tone:x && x.a ? (p >= 65 ? 'good' : p >= 50 ? '' : 'amber') : ''}));
    })),
    tests.length ? e('div', {className:'list'}, tests.slice(0, 10).map(function(r, k){
      var o = teasOverall(r);
      return e('div', {key:'t' + k, className:'li review'}, e('span', {className:'grow'},
        e('span', {className:'row between'}, e('b', null, (r.full ? teasTestName(r.test) : 'Timed ' + TEAS_SEC[Object.keys(r.secs)[0]].name) + ' · ' + r.date), e('span', {className:'num'}, o.c + '/' + o.n + ' · ' + o.pct + '%')),
        r.full ? e('span', {className:'small muted num'}, TEAS_SECTIONS.map(function(s){ var x = r.secs[s.id]; return x ? s.name.split(' ')[0] + ' ' + pct(x.c, x.n) + '%' : null; }).filter(Boolean).join(' · ')) : null));
    })) : null,
    full.length > 1 ? e('p', {className:'small'}, (function(){ var ch = teasOverall(full[0]).pct - teasOverall(full[1]).pct; return ch > 0 ? 'Up ' + ch + ' points since your previous full test.' : ch < 0 ? 'Down ' + (-ch) + ' points since your previous full test.' : 'The same as your previous full test.'; })()) : null,
    e('button', {className:'btn btn-ghost btn-block', onClick:props.openTeas}, 'Open TEAS Prep'),
    e('p', {className:'small muted'}, TEAS_NOTE));
}

/* TEST SITE ONLY (added to the end of js/teas.js by scripts/make-preview.sh, never part of the real app): "Try the samples" for the new exams.
 * Kwame answers a few questions from each new exam and sees the reasons and the tip right away. Only ids here; the questions come from the Premium packs. */
var SAMPLES = {
  exit:[['Practice Exam 4', ['exit4-28', 'exit4-73', 'exit4-127', 'exit4-22', 'exit4-30']], ['Practice Exam 5', ['exit5-41', 'exit5-5', 'exit5-21', 'exit5-3', 'exit5-75']]],
  teas:[['TEAS Practice Test 1', 1], ['TEAS Practice Test 2', 2]]
};
function sampleList(kind, pick){
  if (kind === 'exit') return EXIT_EXAMS.reduce(function(a, x){ return a.concat(x.items || []); }, []).filter(function(q){ return pick.indexOf(q.id) >= 0; });
  return ['read', 'math', 'sci', 'sci', 'eng'].map(function(s, i){ return teasTestQuestions(s, pick)[i === 3 ? 7 : 2]; }).filter(Boolean);
}
function SampleRun(props){
  var s1 = useState(0), i = s1[0], s2 = useState({}), a = s2[0], s3 = useState(false), done = s3[0], it = examItem(props.list[i]);
  function next(){ s1[1](i + 1); s2[1]({}); s3[1](false); window.scrollTo(0, 0); }
  return e('div', {className:'stack'},
    e(BackBtn, {onClick:props.onBack, label:'Back'}),
    e('span', {className:'eyebrow'}, props.name + ' · sample ' + (i + 1) + ' of ' + props.list.length),
    it.passage ? e(Passage, {text:it.passage}) : null,
    e('p', {className:'stem'}, it.q),
    e(ExitItem, {key:it.id, it:it, a:a, set:s2[1], seed:7, done:done}),
    done ? e(React.Fragment, null, e(ExitWhy, {it:it}), e(StrategyTip, {q:it})) : null,
    !done ? e('button', {className:'btn btn-primary btn-block', disabled:!exitReady(it, a), onClick:function(){ s3[1](true); }}, 'Check my answer')
      : e('button', {className:'btn btn-primary btn-block', onClick:i + 1 < props.list.length ? next : props.onBack}, i + 1 < props.list.length ? 'Next sample' : 'Finish'));
}
function withSamples(kind, Screen){
  return function(props){
    var s = useState(null), run = s[0], list = SAMPLES[kind].map(function(x){ return [x[0], sampleList(kind, x[1])]; }).filter(function(x){ return x[1].length; });
    if (run) return e(SampleRun, {name:run[0], list:run[1], onBack:function(){ s[1](null); window.scrollTo(0, 0); }});
    return e(React.Fragment, null, list.length && (!props.view || !props.view.view || props.view.view === 'home') ? e('div', {className:'panel'}, e('b', null, 'Test site only: samples'), e('p', {className:'small muted'}, 'Answer 5 questions from each new exam. Reasons and tips show right away.'),
      list.map(function(x){ return e('button', {key:x[0], className:'btn btn-primary btn-block', style:{marginTop:'8px'}, onClick:function(){ s[1](x); window.scrollTo(0, 0); }}, 'Try 5 from ' + x[0]); })) : null, e(Screen, props));
  };
}
TeasHome = withSamples('teas', TeasHome);
ExitPrep = withSamples('exit', ExitPrep);
