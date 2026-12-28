/* RNJoy Prep: Deep dives: deeper explanations of the hardest high-yield topics (10 per course), shown after a wrong answer
 * in practice quizzes, in Study › Deep dives, and as personal weak spots in Progress (built from the "questions I got wrong" list).
 * Content: data/deep-dives/<course>.js. */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 25000); }, 2000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

/* ================= DEEP DIVES ================= */
var DEEP_DIVES = RNJOY.DEEP_DIVES || [];
var DIVE = {}; DEEP_DIVES.forEach(function(d){ DIVE[d.id] = d; });
var diveQMap = null;   /* question id → deep dive id, built on first use */

function qText(q){ return (q.q + ' ' + (q.o ? q.o.map(function(o){ return o[0]; }).join(' ') : '')).toLowerCase(); }
/* A question belongs to a deep dive if the question names it (dive:'dd-…'), or the dive lists it, or else if it is in the
 * same course and mentions the dive’s key words (the dive with the most key words found wins). */
function buildDiveMap(){
  diveQMap = {};
  QUESTIONS.forEach(function(q){ if (q.dive && DIVE[q.dive]) diveQMap[q.id] = q.dive; });
  DEEP_DIVES.forEach(function(d){ (d.questions || []).forEach(function(id){ if (!diveQMap[id]) diveQMap[id] = d.id; }); });
  var byCourse = {}; DEEP_DIVES.forEach(function(d){ (byCourse[d.course] = byCourse[d.course] || []).push(d); });
  QUESTIONS.forEach(function(q){
    if (diveQMap[q.id]) return;
    var c = topicCourse(q.topic), ds = byCourse[c]; if (!ds) return;
    var t = qText(q), best = null, top = 0;
    ds.forEach(function(d){ var n = (d.match || []).filter(function(k){ return t.indexOf(k) !== -1; }).length; if (n > top) { top = n; best = d; } });
    if (best) diveQMap[q.id] = best.id;
  });
}
function diveFor(q){ if (!q || !DEEP_DIVES.length) return null; if (!diveQMap) buildDiveMap(); return DIVE[diveQMap[q.id]] || null; }
function divePool(d){ if (!diveQMap) buildDiveMap(); return QUESTIONS.filter(function(q){ return diveQMap[q.id] === d.id; }); }
/* 10 questions on a deep dive’s topic: the ones the student got wrong first, then others. */
function divePractice(d, data, n){
  var w = (data && data.wrongQs) || {}, pool = divePool(d);
  var wrong = shuffle(pool.filter(function(q){ return w[q.id]; })), rest = shuffle(pool.filter(function(q){ return !w[q.id]; }));
  var out = wrong.concat(rest).slice(0, n || 10);
  if (out.length < (n || 10)) {   /* a small topic: top up from the same sub-topic */
    var have = {}; out.forEach(function(q){ have[q.id] = 1; });
    out = out.concat(shuffle(QUESTIONS.filter(function(q){ return q.topic === d.deck && !have[q.id]; })).slice(0, (n || 10) - out.length));
  }
  return out.map(function(q){ return q.id; });
}
/* The student’s weakest deep-dive topics: questions still on their “got wrong” list, counted by topic. Ties go to the topic
 * with the lower accuracy in its sub-topic. */
function weakDives(data, n){
  var w = data.wrongQs || {}, count = {};
  if (!diveQMap) buildDiveMap();
  Object.keys(w).forEach(function(id){ var dv = diveQMap[id]; if (dv) count[dv] = (count[dv] || 0) + 1; });
  function acc(d){ var s = data.topicStats[d.deck]; return s && s.a ? s.c / s.a : 1; }
  return Object.keys(count).map(function(id){ return {d:DIVE[id], wrong:count[id]}; })
    .sort(function(a, b){ return b.wrong - a.wrong || acc(a.d) - acc(b.d); }).slice(0, n || 5);
}

/* The deep dive itself. inline: shown inside a quiz, so the links (which leave the quiz) are left out. */
function DeepDiveBody(props){
  var d = props.dive;
  return e('div', {className:'stack dd-body'},
    e('p', {className:'dd-summary'}, d.summary),
    e('section', null, e('h3', null, 'Why it happens'), d.why.map(function(p, i){ return e('p', {key:'w' + i}, p); })),
    e('section', null, e('h3', null, 'How it shows up'), e('ul', null, d.shows.map(function(p, i){ return e('li', {key:'s' + i}, p); }))),
    e('section', null, e('h3', null, 'What the nurse does'), e('ol', null, d.nurse.map(function(p, i){ return e('li', {key:'n' + i}, p); }))),
    e('section', null, e('h3', null, 'Exam traps'), e('div', {className:'dd-traps'}, d.traps.map(function(t, i){
      return e('div', {key:'t' + i, className:'dd-trap'}, e('p', null, e('b', null, '⚠ Trap: '), t[0]), e('p', null, e('b', null, '✓ Avoid it: '), t[1]));
    }))),
    d.memory ? e('section', {className:'dd-memory'}, e('h3', null, '💡 Memory trick'), e('p', null, d.memory)) : null,
    changesOften(d.deck) ? e(GuideNote, {small:true}) : null);
}
function DeepDiveLinks(props){
  var d = props.dive, lesson = d.lesson && typeof LESSON !== 'undefined' ? LESSON[d.lesson] : null;
  var nQ = divePool(d).length + QUESTIONS.filter(function(q){ return q.topic === d.deck; }).length;
  return e('section', {className:'stack'},
    e('h3', null, 'Keep going'),
    e('div', {className:'stack', style:{gap:'8px'}},
      e('button', {className:'btn btn-primary btn-block', disabled:!nQ, onClick:function(){ props.startQuiz('dive', divePractice(d, props.data, 10), 'Deep dive · ' + d.title); }}, '✎ Practice 10 questions on this topic'),
      d.cards.length ? e('button', {className:'btn btn-ghost btn-block', onClick:function(){ props.openCards(d.cards, 'dives'); }}, '📇 ' + d.cards.length + ' related flashcards') : null,
      d.questions.length ? e('button', {className:'btn btn-ghost btn-block', onClick:function(){ props.startQuiz('dive', d.questions.slice(), 'Deep dive · ' + d.title + ' (key questions)'); }}, '❓ ' + d.questions.length + ' key quiz questions') : null,
      lesson ? e('button', {className:'btn btn-ghost btn-block', onClick:function(){ props.openLesson(lesson.id); }}, '🎧 Audio lesson: ' + lesson.title) : null));
}

/* After a wrong answer in a practice quiz: offer the deep dive for the question’s topic, opened right there. */
function DeepDiveBtn(props){
  var d = diveFor(props.q);
  var os = useState(false); var open = os[0], setOpen = os[1];
  if (!d) return null;
  return e('div', {className:'dd-inline'},
    e('button', {className:'btn btn-ghost btn-block dd-btn', 'aria-expanded':open, onClick:function(){ setOpen(!open); }},
      (open ? '▾ ' : '▸ ') + 'Deep dive: ' + d.title),
    open ? e('div', {className:'panel dd-panel'}, e(DeepDiveBody, {dive:d}),
      e('p', {className:'small muted'}, 'Flashcards, practice questions and the audio lesson for this topic are in Study › Deep dives.'),
      e(ReportLink, {kind:'dive', id:d.id, title:d.title})) : null);
}

/* Study › Deep dives: every deep dive, grouped by course. */
function DeepDivesHome(props){
  var fs = useNavState('dives.filter', '', {quiet:true}); var filter = fs[0], setFilter = fs[1];
  var f = filter.trim().toLowerCase();
  var groups = COURSES.map(function(c){
    var ds = DEEP_DIVES.filter(function(d){ return d.course === c.id && (!f || c.name.toLowerCase().indexOf(f) !== -1 || d.title.toLowerCase().indexOf(f) !== -1 || (d.match || []).some(function(k){ return k.indexOf(f) !== -1; })); });
    return {c:c, ds:ds};
  }).filter(function(g){ return g.ds.length; });
  var weak = weakDives(props.data, 5);
  return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ props.go(props.back || 'learn'); }, label:props.back === 'progress' ? 'Progress' : props.back === 'simulate' ? 'Simulate' : 'Study'}),
    e(Heading, {eyebrow:'Study · Deep dives', title:'Deep dives', sub:DEEP_DIVES.length + ' deeper explanations of the topics students find hardest: why it happens, how it shows up, what the nurse does, exam traps and memory tricks.'}),
    weak.length ? e('div', {className:'panel'}, e('span', {className:'eyebrow'}, 'Your weak spots'), e('div', {className:'chips'}, weak.map(function(x){
      return e('button', {key:x.d.id, className:'chip', onClick:function(){ props.open(x.d.id); }}, x.d.title);
    }))) : null,
    e('div', {className:'search topic-filter'},
      e('label', {className:'sr-only', htmlFor:'dd-filter'}, 'Search deep dives'),
      e('span', {className:'search-ic', 'aria-hidden':'true'}, e(NavIcon, {name:'search', className:'search-svg'})),
      e('input', {id:'dd-filter', type:'search', className:'search-input', placeholder:'Search deep dives', autoComplete:'off', value:filter, onChange:function(ev){ setFilter(ev.target.value); }})),
    groups.length ? null : e('p', {className:'small muted'}, DEEP_DIVES.length ? 'No deep dives match. Try a shorter word.' : 'Deep dives are coming soon.'),
    groups.map(function(g){
      return e('section', {key:g.c.id, className:'stack'},
        e('h2', null, g.c.name),
        e('div', {className:'list'}, g.ds.map(function(d){
          return e('button', {key:d.id, className:'li', onClick:function(){ props.open(d.id); }},
            e('span', {className:'grow'}, e('b', null, d.title), e('span', {className:'small muted'}, DECK[d.deck] ? DECK[d.deck].name : '')),
            e('span', {className:'chev', 'aria-hidden':'true'}, '›'));
        })));
    }));
}
function DeepDiveScreen(props){
  var d = DIVE[props.id];
  return e(React.Fragment, null,
    e(BackBtn, {onClick:props.onExit, label:props.backLabel || 'Deep dives'}),
    e(Heading, {eyebrow:'Deep dive · ' + COURSE[d.course].name + (DECK[d.deck] ? ' · ' + DECK[d.deck].name : ''), title:d.title, sub:null}),
    e('div', {className:'panel'}, e(DeepDiveBody, {dive:d})),
    e(DeepDiveLinks, {dive:d, data:props.data, startQuiz:props.startQuiz, openCards:props.openCards, openLesson:props.openLesson}),
    e(ReportLink, {kind:'dive', id:d.id, title:d.title}),
    e('p', {className:'note'}, 'For study purposes only. Always follow your course materials, current guidelines, provider orders and facility policy. All clients are fictional.'));
}

/* Progress: the 5 topics with the most questions still on the student’s “got wrong” list. */
function WeakSpots(props){
  if (!DEEP_DIVES.length) return null;
  var weak = weakDives(props.data, 5);
  return e('div', {className:'stack'},
    e('h2', null, 'Your weak spots'),
    weak.length
      ? e(React.Fragment, null,
          e('p', {className:'small muted'}, 'The topics behind the questions you’ve got wrong and haven’t answered right since. Answer them right later and they drop off.'),
          e('div', {className:'list'}, weak.map(function(x){
            return e('div', {key:x.d.id, className:'li'}, e('span', {className:'grow'},
              e('span', {className:'row between'}, e('b', null, x.d.title), e('span', {className:'small muted num'}, x.wrong + (x.wrong === 1 ? ' question' : ' questions') + ' to fix')),
              e('span', {className:'small muted'}, COURSE[x.d.course].name),
              e('span', {className:'row'},
                e('button', {className:'chip', onClick:function(){ props.openDive(x.d.id); }}, '🔍 Deep dive'),
                e('button', {className:'chip', onClick:function(){ props.startQuiz('dive', divePractice(x.d, props.data, 10), 'Weak spot · ' + x.d.title); }}, '✎ Practice 10 questions'))));
          })))
      : e('p', {className:'small muted'}, 'Answer some practice questions. The topics you miss most will show here, each with a deep dive and a 10-question practice set.'),
    e('button', {className:'btn btn-ghost btn-block', onClick:props.openDives}, 'All deep dives'));
}
