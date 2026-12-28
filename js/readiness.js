/* RNJoy Prep: Readiness Check (30 questions, answers shown only at the end). The Study Plan built from it is in js/study-plan.js. */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26000); }, 1000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

/* ================= READINESS CHECK ================= */
var READINESS_N = 30;
var RETAKE_DAYS = 7;   /* suggest a new check this many days after the last one */
function readinessBand(p){
  return p >= 85 ? {tone:'good', name:'Strong', text:'Strong work on this check. Keep your weaker areas sharp.'}
    : p >= 75 ? {tone:'good', name:'On track', text:'A strong base. A little focused work on your lowest-scoring areas will keep you moving up.'}
    : p >= 60 ? {tone:'amber', name:'Getting there', text:'You’re getting there. Focused work on your lowest-scoring areas should lift your score.'}
    : {tone:'bad', name:'Building', text:'Every check shows you what to study next. Start with your lowest-scoring areas.'};
}
function barTone(p){ return p >= 75 ? 'good' : p >= 60 ? '' : 'amber'; }

/* 30 single-answer questions: every course gets one, then the rest go to the NCLEX Client Needs areas with the fewest so far, so the
 * results by area (js/areas.js) have about 3 questions each. A course gets 2 at most, or 3 when an area needs it. Then shuffled. */
function readinessQuestions(){
  function single(list){ return list.filter(function(q){ return !q.type && q.o && q.o.length && questionFree(q); }); }   /* Free plan: free questions only */
  var picked = [], inCourse = {}, inArea = {}, byArea = {};
  function add(q){ var c = topicCourse(q.topic), a = PX.categoryOf(q); picked.push(q); inCourse[c] = (inCourse[c] || 0) + 1; if (a) inArea[a] = (inArea[a] || 0) + 1; }
  COURSES.forEach(function(c){ shuffle(single(poolFor(c.topics))).slice(0, 1).forEach(add); });
  shuffle(single(QUESTIONS)).forEach(function(q){ var a = PX.categoryOf(q); if (a) (byArea[a] = byArea[a] || []).push(q); });
  while (picked.length < READINESS_N) {
    var next = null, areas = shuffle(Object.keys(byArea)).sort(function(x, y){ return (inArea[x] || 0) - (inArea[y] || 0); });
    for (var i = 0; i < areas.length && !next; i++) for (var most = 2; most <= 3 && !next; most++)
      next = byArea[areas[i]].filter(function(q){ return picked.indexOf(q) === -1 && (inCourse[topicCourse(q.topic)] || 0) < most; })[0];
    if (!next) break;
    add(next);
  }
  if (picked.length < READINESS_N) picked = picked.concat(shuffle(single(QUESTIONS).filter(function(q){ return picked.indexOf(q) === -1; })).slice(0, READINESS_N - picked.length));
  return shuffle(picked.slice(0, READINESS_N));
}
/* The calendar day of a saved check ("2026-11-03"). Older checks only saved a date like "Tue Nov 03 2026". */
function checkDay(r){ if (r.day) return r.day; var d = new Date(r.date); return isNaN(d) ? '' : ymd(d); }
function daysSinceCheck(d){ var r = (d.readiness || [])[0], day = r ? checkDay(r) : ''; return day ? -daysUntil(day) : null; }
function retakeDue(d){ var n = daysSinceCheck(d); return n != null && n >= RETAKE_DAYS; }
/* Per-course scores of a check, weakest first. */
function checkCourses(r){
  var by = r.by || {};
  return COURSES.filter(function(c){ return by[c.id] && by[c.id].a; }).map(function(c, i){ return {id:c.id, name:c.name, c:by[c.id].c, a:by[c.id].a, pct:pct(by[c.id].c, by[c.id].a), order:i}; })
    .sort(function(x, y){ return x.pct - y.pct || x.order - y.order; });
}

function Readiness(props){
  var d = props.data, list = d.readiness || [], last = list[0];
  var band = last ? readinessBand(last.pct) : null, since = daysSinceCheck(d);
  return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ props.go(props.back || 'practise'); }, label:{home:'Home', studyplan:'Study plan'}[props.back] || 'Practice'}),
    e(Heading, {eyebrow:'Readiness Check', title:'How ready are you?', sub:READINESS_N + ' questions across every course. There’s no time limit, and you’ll see the answers and explanations at the end. Then build a study plan from your results.'}),
    last ? e('div', {className:'panel readiness-last'},
      e('span', {className:'eyebrow'}, 'Your last check · ' + last.date),
      e('div', {className:'row between'}, e('div', {className:'big num'}, last.pct + '%'), e('span', {className:'pill ' + band.tone}, band.name)),
      e('p', null, band.text),
      e(Bar, {value:last.pct, tone:barTone(last.pct)}),
      since != null && since >= RETAKE_DAYS ? e('p', {className:'small'}, 'It’s been ' + since + ' days since your last check. A new one will rebuild your study plan.') : null) : null,
    e('div', {className:'panel'},
      e('h3', null, 'How it’s rated'),
      e('ul', {className:'debrief'},
        e('li', null, e('b', null, '85% or more: '), 'Strong'),
        e('li', null, e('b', null, '75–84%: '), 'On track'),
        e('li', null, e('b', null, '60–74%: '), 'Getting there'),
        e('li', null, e('b', null, 'Under 60%: '), 'Building'))),
    e('button', {className:'btn btn-primary btn-block', onClick:props.onStart}, last ? 'Take another check' : 'Start the Readiness Check', readinessLeft(d) ? null : ' ', lockMark(!readinessLeft(d))),
    !isPremium() && readinessLeft(d) ? e('p', {className:'small muted', style:{margin:0}}, 'The Free plan includes one Readiness Check.') : null,
    list.length ? e('p', {className:'small muted'}, 'Your past checks and your trend are in Me · Progress.') : null,
    e('p', {className:'note'}, 'Your readiness score shows your progress and what to study next, but it can’t predict your NCLEX or school exam result. Always follow your school’s teaching and your facility’s policies.'));
}

/* The check itself: pick an answer, move on. Nothing is marked until the end, and you can go back and change answers. */
function ReadinessRun(props){
  var qs = props.questions;
  var orders = useMemo(function(){ return qs.map(function(q){ return shuffle(q.o.map(function(o, j){ return j; })); }); }, [qs]);
  var s1 = useState(0); var idx = s1[0], setIdx = s1[1];
  var s2 = useState({}); var picks = s2[0], setPicks = s2[1];   /* question index -> original option index */
  var q = qs[idx], order = orders[idx], chosen = picks[idx];
  var letters = ['A','B','C','D','E','F'];
  function move(n){ setIdx(n); try { window.scrollTo(0, 0); } catch (err) {} }
  function finish(){ props.onDone(qs.map(function(x, i){ return {q:x, topic:x.topic, pick:picks[i], ok:picks[i] === 0}; })); }
  var last = idx + 1 >= qs.length;
  return e(React.Fragment, null,
    e('div', {className:'row between'},
      e(BackBtn, {onClick:props.onQuit, label:'Quit'}),
      e('span', {className:'small muted num'}, 'Question ' + (idx + 1) + ' of ' + qs.length)),
    e('div', {className:'progress-line'}, e('i', {style:{width:pct(Object.keys(picks).length, qs.length) + '%'}})),
    e('div', {className:'row between'},
      e('span', {className:'pill'}, DECK[q.topic] ? DECK[q.topic].name : 'Mixed'),
      e('span', {className:'small muted'}, 'Readiness Check · not timed')),
    e('p', {className:'stem'}, q.q),
    changesOften(q.topic) ? e(GuideNote) : null,
    e('div', {className:'opts', role:'group', 'aria-label':'Answer options'}, order.map(function(j, k){
      var on = chosen === j;
      return e('button', {key:q.id + '-' + j, className:'opt' + (on ? ' picked' : ''), 'aria-pressed':on, onClick:function(){ var p = Object.assign({}, picks); p[idx] = j; setPicks(p); }},
        e('span', {className:'opt-top'}, e('span', {className:'letter'}, letters[k]), e('span', null, q.o[j][0])));
    })),
    e('p', {className:'small muted'}, 'Answers and explanations are shown at the end.'),
    e('div', {className:'btn-pair'},
      e('button', {className:'btn btn-ghost', disabled:idx === 0, onClick:function(){ move(idx - 1); }}, '‹ Previous'),
      last ? e('button', {className:'btn btn-primary', disabled:chosen == null || Object.keys(picks).length < qs.length, onClick:finish}, 'See my results')
        : e('button', {className:'btn btn-primary', disabled:chosen == null, onClick:function(){ move(idx + 1); }}, 'Next question')),
    last && chosen != null && Object.keys(picks).length < qs.length ? e('p', {className:'small bad-text'}, 'Some questions are still unanswered. Go back with Previous to answer them.') : null);
}

function ReadinessResults(props){
  var r = props.result, rec = r.rec, band = readinessBand(rec.pct), courses = checkCourses(rec);
  var so = useState(false); var showAll = so[0], setShowAll = so[1];
  var review = showAll ? r.answers : r.answers.filter(function(a){ return !a.ok; });
  return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ props.go('home'); }, label:'Home'}),
    e('div', {className:'panel'},
      e('span', {className:'eyebrow'}, 'Readiness Check · ' + rec.date),
      e('div', {className:'row between'}, e('div', {className:'big num'}, rec.pct + '%'), e('span', {className:'pill ' + band.tone}, band.name)),
      e('p', {className:'muted num'}, rec.c + ' of ' + rec.n + ' correct'),
      e(Bar, {value:rec.pct, tone:barTone(rec.pct)}),
      e('p', null, band.text)),
    e(AreaResults, {data:props.data, check:rec.areas, from:'readyresults', startQuiz:props.startQuiz, startCards:props.startCards}),
    e('details', {className:'panel area-courses'}, e('summary', null, e('b', null, 'Your score by course'), e('span', {className:'chev', 'aria-hidden':'true'}, '›')),
      e('p', {className:'small muted'}, 'This check only, weakest first. Each course had 1 to 3 questions, so treat these as a guide to where to start.'),
      courses.map(function(c){
        return e('div', {key:c.id, className:'toprow'}, e('span', null, c.name), e('span', {className:'small muted num'}, c.c + '/' + c.a + ' · ' + c.pct + '%'), e(Bar, {value:c.pct, tone:barTone(c.pct)}));
      })),
    e(PlanSetup, {data:props.data, rebuilt:r.rebuilt, onBuild:props.onBuild, openPlan:props.openPlan}),
    e('div', {className:'row between'},
      e('h2', null, showAll ? 'Review every question' : 'Review what you missed'),
      e('button', {className:'link-btn', onClick:function(){ setShowAll(!showAll); }}, showAll ? 'Only missed' : 'Show all ' + r.answers.length)),
    review.length ? null : e('p', {className:'muted'}, 'You got every question right. Great work.'),
    review.map(function(a){
      var q = a.q, right = q.o[0], mine = a.pick != null ? q.o[a.pick] : null;
      return e('div', {key:q.id, className:'panel ready-review'},
        e('div', {className:'row between'}, e('span', {className:'pill'}, DECK[q.topic] ? DECK[q.topic].name : 'Mixed'), e('span', {className:'pill ' + (a.ok ? 'good' : 'bad')}, a.ok ? '✓ Correct' : '✕ Missed')),
        e('p', {className:'stem'}, q.q),
        e(StrategyTip, {q:q, small:true}),
        a.ok ? null : e('div', {className:'opt wrong'}, e('span', {className:'opt-top'}, e('span', {className:'letter'}, '✕'), e('span', null, e('b', null, 'Your answer: '), mine ? mine[0] : 'Not answered')),
          mine ? e('span', {className:'why'}, mine[1]) : null),
        e('div', {className:'opt correct'}, e('span', {className:'opt-top'}, e('span', {className:'letter'}, '✓'), e('span', null, e('b', null, 'Correct answer: '), right[0])),
          e('span', {className:'why'}, right[1])),
        e(TopicFig, {kind:'q', id:q.id, small:true}),
        e(ShowMeHow, {q:q}),
        mine ? e(StatusNote, {id:q.id}) : null,
        changesOften(q.topic) ? e(GuideNote, {small:true}) : null);
    }),
    e('div', {className:'btn-pair'},
      e('button', {className:'btn btn-ghost', onClick:function(){ props.go('progress'); }}, 'Past checks'),
      e('button', {className:'btn btn-primary', onClick:props.openPlan}, 'Open my study plan')),
    e('p', {className:'note'}, 'Every item is fact-checked against current US nursing references. Always follow your school’s teaching and your facility’s policies. All clients are fictional.'));
}

/* Past checks and the trend, shown in Me · Progress. */
function ReadinessHistory(props){
  var list = props.data.readiness || [];
  if (!list.length) return e('div', {className:'stack'},
    e('h2', null, 'Readiness Checks'),
    e(HubCard, {icon:'◎', title:'No checks yet', sub:READINESS_N + ' questions across every course, with a score, a band and a study plan.', onClick:props.openCheck}));
  var last = list[0], prev = list[1], change = prev ? last.pct - prev.pct : null;
  var trend = change == null ? 'Take another check to see your trend.'
    : change > 0 ? 'Up ' + change + ' points since your previous check.' : change < 0 ? 'Down ' + (-change) + ' points since your previous check. Keep going: it varies from check to check.' : 'The same as your previous check.';
  var oldest = list[list.length - 1];
  var chrono = list.slice(0, 12).reverse();
  return e('div', {className:'stack'},
    e('h2', null, 'Readiness Checks'),
    e('div', {className:'panel'},
      e('div', {className:'row between'}, e('span', {className:'eyebrow'}, 'Trend · ' + list.length + (list.length === 1 ? ' check' : ' checks')), e('span', {className:'pill ' + readinessBand(last.pct).tone}, last.pct + '% · ' + readinessBand(last.pct).name)),
      e('p', null, trend + (list.length > 2 ? ' From ' + oldest.pct + '% on your first check to ' + last.pct + '% now.' : '')),
      e('div', {className:'ready-trend', role:'img', 'aria-label':'Readiness scores, oldest to newest: ' + chrono.map(function(r){ return r.pct + '%'; }).join(', ')},
        chrono.map(function(r, i){
          return e('span', {key:'t' + i, className:'ready-col'},
            e('span', {className:'ready-stick'}, e('i', {className:readinessBand(r.pct).tone, style:{height:Math.max(4, r.pct) + '%'}})),
            e('span', {className:'small muted num'}, r.pct + '%'));
        }))),
    e('div', {className:'list'}, list.map(function(r, k){
      var bd = readinessBand(r.pct), cs = checkCourses(r);
      return e('div', {key:'r' + k, className:'li review'}, e('span', {className:'grow'},
        e('span', {className:'row between'}, e('b', null, r.date), e('span', {className:'num'}, r.c + '/' + r.n + ' · ' + r.pct + '%')),
        e('span', {className:'small muted'}, bd.name + (cs.length ? ' · Weakest: ' + cs.slice(0, 2).map(function(c){ return c.name + ' ' + c.pct + '%'; }).join(', ') : ''))));
    })),
    e('button', {className:'btn btn-ghost btn-block', onClick:props.openCheck}, retakeDue(props.data) ? 'Time for a new check' : 'Take a Readiness Check'));
}

/* Home: the Readiness Check card above Quick Start. (The exam countdown is the card above it.) */
function ReadinessCard(props){
  var d = props.data, last = (d.readiness || [])[0], band = last ? readinessBand(last.pct) : null;
  var since = daysSinceCheck(d), due = retakeDue(d);
  return e('div', {className:'panel ready-card'},
    e('div', {className:'row between'},
      e('span', {className:'eyebrow'}, 'Readiness Check'),
      last ? e('span', {className:'pill ' + band.tone}, last.pct + '% · ' + band.name) : null),
    e('p', {className:'small muted'}, !last ? READINESS_N + ' questions across every course. Get a readiness score, see your weakest courses, and build a day-by-day study plan.'
      : due ? 'It’s been ' + since + ' days since your last check. Retake it to update your study plan.'
      : 'Last check ' + (since === 0 ? 'today' : since === 1 ? 'yesterday' : since + ' days ago') + '. Retake it every ' + RETAKE_DAYS + ' days to track your progress.'),
    e('div', {className:'btn-pair'},
      e('button', {className:'btn btn-ghost', onClick:props.openPlan}, d.studyPlan ? 'My study plan' : 'Plan my study'),
      e('button', {className:'btn ' + (!last || due ? 'btn-primary' : 'btn-ghost'), onClick:props.openCheck}, !last ? 'Start the check' : due ? 'Retake now' : 'Retake')));
}
