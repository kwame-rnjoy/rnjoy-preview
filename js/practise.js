/* RNJoy Prep: Practice tab: hub, Custom Quiz Builder (with Exam mode and missed questions), Results page, quizzes and quiz results. */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26000); }, 1000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

/* ================= PRACTICE ================= */
function topicCourse(t){ var c = COURSES.filter(function(co){ return co.topics.indexOf(t) !== -1; })[0]; return c ? c.id : null; }
function courseStats(d, c){
  var a = 0, k = 0;
  c.topics.forEach(function(t){ var v = d.topicStats[t]; if (v) { a += v.a; k += v.c; } });
  return {a:a, c:k};
}
function HubCard(props){
  return e('button', {className:'hub-card' + (props.big ? ' hub-main' : ''), onClick:props.onClick},
    props.pic || (props.icon3 ? e(Icon3, {name:props.icon3}) : e('span', {className:'arcade-icon', 'aria-hidden':'true'}, props.icon)),
    e('span', {className:'grow-text'}, props.tag ? e('span', {className:'eyebrow hub-tag'}, props.tag) : null, e('b', null, props.title, props.locked ? ' ' : null, lockMark(props.locked)), e('span', {className:'small muted'}, props.sub), props.extra || null),
    e('span', {className:'chev', 'aria-hidden':'true'}, '›'));
}

function PractiseHome(props){
  var d = props.data;
  var answered = 0, correct = 0;
  Object.keys(d.topicStats).forEach(function(k){ answered += d.topicStats[k].a; correct += d.topicStats[k].c; });
  var last = (d.readiness || [])[0];
  return e(React.Fragment, null,
    e(Heading, {eyebrow:'Practice', title:'NCLEX-style questions', sub:'Build your own quiz, check your readiness, and see your scores by course and sub-topic.'}),
    e(HubCard, {big:true, icon3:'practice-questions', title:'Custom Quiz Builder', sub:'Pick courses, sub-topics and how many questions. Explanations for every option.', onClick:function(){ props.go('builder'); }}),
    typeof ThinkHubCard !== 'undefined' && THINK_IDS.length ? e(ThinkHubCard, {data:d, onClick:props.openThink}) : null,
    e(HubCard, {big:true, icon3:'exam-topics', title:'Quiz me on my exam topics', sub:'Add the topics on your school exam blueprint and get a quiz from just those topics, a fresh set each time.', onClick:function(){ props.go('mytopics'); }}),
    e(HubCard, {big:true, icon3:'readiness-check', title:'Readiness Check', sub:READINESS_N + ' questions across every course, with a readiness score, your weakest courses and a study plan.',
      extra:last ? e('span', {className:'pill ' + readinessBand(last.pct).tone}, 'Last check: ' + last.pct + '% · ' + readinessBand(last.pct).name) : null, onClick:props.openReadiness}),
    e(HubCard, {big:true, icon3:'results', title:'Results', sub:answered ? answered + (answered === 1 ? ' question answered · ' : ' questions answered · ') + pct(correct, answered) + '% overall. Scores by NCLEX area, course and sub-topic.' : 'Your scores by NCLEX area, course and sub-topic will appear here.', onClick:function(){ props.go('scores'); }}),
    e('h2', null, 'More practice'),
    e('div', {className:'hub-list'},
      e(PilesCard, {data:d, onOpen:props.openPiles}),
      e(HubCard, {icon3:'teas', title:'TEAS Prep', locked:featureLocked('teas'), sub:'For pre-nursing students: Reading, Math, Science and English, with a full timed practice test', onClick:props.openTeas}),
      e(HubCard, {icon3:'exit-exam', title:'Exit Exam Prep', locked:featureLocked('exit'), sub:d.exitRun ? 'You have a practice exam in progress. Tap to resume.' : '3 timed 75-question practice exams in HESI and ATI style', onClick:props.openExit}),
      e(HubCard, {icon3:'next-gen', title:'Next Gen NCLEX Case Studies', sub:'Read a patient chart, then answer 6 clinical judgment questions', onClick:function(){ props.go('ngn'); }}),
      e(HubCard, {icon3:'dosage-steps', tag:'Learn it', title:'Dosage Math, Step by Step', sub:'10 short lessons from decimals to drip rates, each with a worked example and practice. Lessons 1 and 2 are free.', onClick:props.openDoseLessons}),
      e(HubCard, {icon3:'dosage-arcade', tag:'Practice it', title:'Dosage Math Arcade', sub:'15 timed levels, plus an endless Practice mode that adapts to you', onClick:function(){ props.go('arcade'); }}),
      props.openPriority && typeof PriorityHubCard !== 'undefined' ? e(PriorityHubCard, {data:d, onClick:props.openPriority}) : null));
}

var BUILDER_COUNTS = [5, 10, 20, 30, 50];
var EXAM_SECS_PER_Q = 90;   /* Exam mode: 90 seconds for each question */
/* Questions the student got wrong before (and hasn't answered right since), in the chosen sub-topics. */
function wrongPool(d, topics){ var w = d.wrongQs || {}; return poolFor(topics).filter(function(q){ return w[q.id]; }); }
function QuizBuilder(props){
  var b = props.builder, set = props.setBuilder;
  var fs = useNavState('builder.filter', '', {quiet:true}); var filter = fs[0], setFilter = fs[1];
  var pk = useNavState('builder.picker', false, {overlay:true}); var picker = pk[0], setPicker = pk[1];   /* the "Choose courses" pick-list (Back closes it) */
  var ex = useNavState('builder.open', {}, {quiet:true}); var opened = ex[0], setOpened = ex[1];   /* which courses' sub-topics are open */
  function toggle(list, id){ return list.indexOf(id) !== -1 ? list.filter(function(x){ return x !== id; }) : list.concat([id]); }
  var courses = b.courses.filter(function(id){ return COURSE[id]; });
  var inCourses = courses.length ? [].concat.apply([], courses.map(function(id){ return COURSE[id].topics; })) : DECKS.map(function(dk){ return dk.id; });
  var chosen = b.topics.filter(function(t){ return inCourses.indexOf(t) !== -1; });   /* drop sub-topics outside the chosen courses */
  var topics = chosen.length ? chosen : (courses.length ? inCourses : []);
  var allWrong = wrongPool(props.data, []).length;
  var pool = (b.wrongOnly ? wrongPool(props.data, topics) : poolFor(topics)).filter(questionFree), left = questionsLeftToday(), n = Math.min(b.count, pool.length, left);
  var label = chosen.length ? quizLabel(chosen) : courses.length ? (courses.length <= 2 ? courses.map(function(id){ return COURSE[id].name; }).join(' + ') : courses.length + ' courses') : 'Mixed quiz';
  var f = filter.trim().toLowerCase();
  var groups = (courses.length ? COURSES.filter(function(c){ return courses.indexOf(c.id) !== -1; }) : COURSES).map(function(c){
    return {course:c, decks:c.topics.map(function(t){ return DECK[t]; }).filter(function(dk){ return dk && (!f || dk.name.toLowerCase().indexOf(f) !== -1 || c.name.toLowerCase().indexOf(f) !== -1); })};
  }).filter(function(g){ return g.decks.length; });
  /* the picked courses in a few words: "All courses", "Med-Surg, Pharmacology" or "Med-Surg, Pharmacology +2 more" */
  var picks = COURSES.filter(function(c){ return courses.indexOf(c.id) !== -1; }).map(function(c){ return c.name; });
  var courseSummary = !picks.length ? 'All courses' : picks.length <= 2 ? picks.join(', ') : picks.slice(0, 2).join(', ') + ' +' + (picks.length - 2) + ' more';
  return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ props.go('practise'); }, label:'Practice'}),
    e(Heading, {eyebrow:'Practice · Custom Quiz Builder', title:'Build your quiz', sub:'Choose courses, then narrow to sub-topics if you like. Leave everything unpicked for a mixed quiz.'}),
    e('div', {className:'panel'},
      e('div', {className:'row between'}, e('h3', {id:'bq-courses-h'}, '1. Courses'), courses.length ? e('button', {className:'link-btn', onClick:function(){ set({courses:[], topics:[]}); }}, 'Clear') : null),
      e('button', {type:'button', className:'pick-field', 'aria-haspopup':'dialog', 'aria-expanded':!!picker, 'aria-describedby':'bq-courses-h', onClick:function(){ setPicker(true); }},
        e('span', {className:'grow-text'}, e('span', {className:'small muted'}, 'Choose courses'), e('b', null, courseSummary)),
        e(ChevDown, null))),
    e('div', {className:'panel'},
      e('div', {className:'row between'}, e('h3', null, '2. Sub-topics'), chosen.length ? e('button', {className:'link-btn', onClick:function(){ set({topics:[]}); }}, 'Clear ' + chosen.length) : e('span', {className:'small muted'}, 'Optional')),
      e(TopicFilter, {id:'builder-filter', value:filter, onChange:setFilter}),
      groups.length ? null : e(NoTopics),
      e('div', {className:'bq-groups'}, groups.map(function(g){
        var isOpen = !!f || !!opened[g.course.id] || groups.length === 1;   /* searching, or only one course picked: open */
        var n = g.decks.filter(function(dk){ return chosen.indexOf(dk.id) !== -1; }).length;
        return e('div', {key:g.course.id, className:'bq-group'},
          e('button', {type:'button', className:'bq-head', 'aria-expanded':isOpen, 'aria-controls':'bq-' + g.course.id, disabled:!!f || groups.length === 1,
              onClick:function(){ var o = Object.assign({}, opened); if (o[g.course.id]) delete o[g.course.id]; else o[g.course.id] = true; setOpened(o); }},
            e('span', {className:'grow-text'}, e('b', null, g.course.name), e('span', {className:'small muted'}, n ? n + ' picked' : g.decks.length + ' sub-topics')),
            e(ChevDown, {up:isOpen})),
          isOpen ? e('div', {id:'bq-' + g.course.id, className:'chips bq-chips'}, g.decks.map(function(dk){
            var count = QUESTIONS.filter(function(q){ return q.topic === dk.id && questionFree(q); }).length;
            return e('button', {key:dk.id, className:'chip', 'aria-pressed':chosen.indexOf(dk.id) !== -1, 'aria-label':dk.name + ', ' + count + ' questions', onClick:function(){ set({topics:toggle(chosen, dk.id)}); }}, shortDeckName(dk) + ' (' + count + ')', count ? null : ' ', lockMark(!count));
          })) : null);
      }))),
    picker ? e(CoursePicker, {courses:courses, onAll:function(){ set({courses:[], topics:[]}); }, onToggle:function(id){ set({courses:toggle(courses, id)}); }, onClose:function(){ setPicker(false); }}) : null,
    e('div', {className:'panel'},
      e('h3', null, '3. Number of questions'),
      e('div', {className:'chips', role:'group', 'aria-label':'Number of questions'}, BUILDER_COUNTS.map(function(k){
        return e('button', {key:'n' + k, className:'chip', 'aria-pressed':b.count === k, onClick:function(){ set({count:k}); }}, String(k));
      })),
      pool.length < b.count ? e('p', {className:'small muted'}, (b.wrongOnly ? 'You have ' + pool.length + ' questions to retry in these choices' : 'Your choices have ' + pool.length + ' questions so far') + ', so the quiz uses all of them.') : null),
    e('div', {className:'panel'},
      e('h3', null, '4. Options'),
      e('div', {className:'chips', role:'group', 'aria-label':'Quiz mode'},
        e('button', {className:'chip', 'aria-pressed':!b.exam, onClick:function(){ set({exam:false}); }}, 'Practice mode'),
        e('button', {className:'chip', 'aria-pressed':!!b.exam, onClick:function(){ set({exam:true}); }}, '⏱ Exam mode')),
      e('p', {className:'small muted'}, b.exam ? 'Timed: ' + EXAM_SECS_PER_Q + ' seconds per question' + (n ? ' (' + mmss(n * EXAM_SECS_PER_Q) + ' in all)' : '') + '. No answers until the end, then a full review with explanations.'
        : 'See the answer and explanation after each question.'),
      e('div', {className:'chips', role:'group', 'aria-label':'Which questions'},
        e('button', {className:'chip', 'aria-pressed':!b.wrongOnly, onClick:function(){ set({wrongOnly:false}); }}, 'All questions'),
        e('button', {className:'chip', 'aria-pressed':!!b.wrongOnly, onClick:function(){ set({wrongOnly:true}); }}, 'Only questions I got wrong (' + allWrong + ')')),
      b.wrongOnly ? e('p', {className:'small muted'}, allWrong ? 'Questions you’ve missed before. Answer one correctly and it drops off the list.' : 'No missed questions yet. When you get a question wrong in a quiz, it appears here.') : null),
    topics.some(changesOften) ? e(GuideNote, {small:true}) : null,
    e('p', {className:'small muted builder-summary', 'aria-live':'polite'}, n + (b.wrongOnly ? ' missed questions from ' : ' questions from ') + (chosen.length ? quizLabel(chosen) : courses.length ? label : 'all ' + DECKS.length + ' sub-topics') + (b.exam ? ' · Exam mode, ' + mmss(n * EXAM_SECS_PER_Q) : '') + '.'),
    isPremium() ? null : e('p', {className:'small muted lock-note'}, e(LockIcon), ' Free plan: the first ' + FREE.questionsPerCourse + ' questions of each course and every Foundations question, ' + FREE.questionsPerDay + ' a day. ' + (left ? left + ' left today.' : 'You’ve used today’s ' + FREE.questionsPerDay + '.')),
    e('button', {className:'btn btn-primary btn-block', disabled:!n && !!left, onClick:function(){ props.startQuiz('custom', topics, (b.wrongOnly ? 'Missed questions · ' : '') + label, b.count, {exam:!!b.exam, wrongOnly:!!b.wrongOnly}); }}, left ? 'Start ' + n + (n === 1 ? ' question' : ' questions') : 'Start quiz'));
}

/* A line chevron (opens a list or a pick-list); up when it's open */
function ChevDown(props){
  return e('svg', {className:'pick-chev' + (props && props.up ? ' up' : ''), viewBox:'0 0 24 24', width:20, height:20, fill:'none', stroke:'currentColor', strokeWidth:2, strokeLinecap:'round', strokeLinejoin:'round', 'aria-hidden':'true', focusable:'false'}, e('path', {d:'m6 9 6 6 6-6'}));
}
/* Quiz Builder: "Choose courses" pick-list with a checkbox for each course. All courses (nothing picked) is the default. */
function CoursePicker(props){
  var picked = props.courses;
  useEffect(function(){
    var first = document.querySelector('.pick-sheet input'); if (first) first.focus();
    function onKey(ev){ if (ev.key === 'Escape' || ev.key === 'Esc') props.onClose(); }
    document.addEventListener('keydown', onKey);
    return function(){ document.removeEventListener('keydown', onKey); };
  }, []);
  function row(id, label, on, change, sub){
    return e('label', {key:id, className:'pick-row'},
      e('input', {type:'checkbox', checked:on, onChange:change}),
      e('span', {className:'pick-box', 'aria-hidden':'true'}, on ? '✓' : ''),
      e('span', {className:'grow-text'}, e('span', null, label), sub ? e('span', {className:'small muted'}, sub) : null));
  }
  return e('div', {className:'sheet-backdrop', onClick:function(ev){ if (ev.target === ev.currentTarget) props.onClose(); }},
    e('div', {className:'pick-sheet', role:'dialog', 'aria-modal':'true', 'aria-labelledby':'pick-h'},
      e('div', {className:'row between pick-top'}, e('h2', {id:'pick-h'}, 'Choose courses'), e('span', {className:'small muted'}, picked.length ? picked.length + ' picked' : 'All')),
      e('div', {className:'pick-list'},
        row('all', 'All courses', !picked.length, function(){ props.onAll(); }, 'A mixed quiz from every course'),
        COURSES.map(function(c){ return row(c.id, c.name, picked.indexOf(c.id) !== -1, function(){ props.onToggle(c.id); }); })),
      e('button', {className:'btn btn-primary btn-block', onClick:props.onClose}, 'Done')));
}

function Scores(props){
  var d = props.data;
  var op = useState(null); var open = op[0], setOpen = op[1];
  var answered = 0, correct = 0;
  Object.keys(d.topicStats).forEach(function(k){ answered += d.topicStats[k].a; correct += d.topicStats[k].c; });
  var rd = (d.readiness || [])[0];
  var exitBest = EXIT_EXAMS.map(function(x){ var r = (d.exitResults || {})[x.id]; return r && r.length ? {title:x.title, pct:r[0].pct, date:r[0].date} : null; }).filter(Boolean);
  return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ props.go('practise'); }, label:'Practice'}),
    e(Heading, {eyebrow:'Practice · Results', title:'Your scores', sub:'Every quiz answer counts here: Practice, Body Map, Audio Mode, rescue sessions and exit exams.'}),
    e('div', {className:'stats num'},
      e('div', {className:'stat'}, e('b', null, String(answered)), e('span', null, 'questions answered')),
      e('div', {className:'stat'}, e('b', null, answered ? pct(correct, answered) + '%' : '–'), e('span', null, 'overall accuracy')),
      e('div', {className:'stat'}, e('b', null, String(d.history.length)), e('span', null, 'recent quizzes')),
      e('div', {className:'stat'}, e('b', null, rd ? rd.pct + '%' : '–'), e('span', null, 'last readiness check'))),
    e(PilesCard, {data:d, onOpen:props.openPiles}),
    e(AreaResults, {data:d, from:'scores', main:true, startQuiz:props.startQuiz, startCards:props.startCards}),
    e('h2', null, 'By course'),
    e('p', {className:'small muted'}, 'Tap a course to see its sub-topics.'),
    e('div', {className:'list'}, COURSES.map(function(c){
      var cs = courseStats(d, c), p = pct(cs.c, cs.a), isOpen = open === c.id;
      return e('div', {key:c.id, className:'score-course'},
        e('button', {className:'li', 'aria-expanded':isOpen, onClick:function(){ setOpen(isOpen ? null : c.id); }},
          e('span', {className:'grow'},
            e('span', {className:'row between'}, e('b', null, c.name), e('span', {className:'small muted num'}, cs.a ? p + '% · ' + cs.c + '/' + cs.a : 'Not tried yet')),
            e(Bar, {value:p, tone:cs.a ? (p >= 80 ? 'good' : p >= 60 ? '' : 'amber') : ''})),
          e('span', {className:'chev' + (isOpen ? ' open' : ''), 'aria-hidden':'true'}, '›')),
        isOpen ? e('div', {className:'panel score-topics'},
          c.topics.map(function(t){
            var v = d.topicStats[t], tp = v ? pct(v.c, v.a) : 0;
            return e('div', {key:t, className:'toprow'},
              e('span', null, DECK[t].name),
              e('span', {className:'small muted num'}, v ? tp + '% · ' + v.c + '/' + v.a : 'Not tried yet'),
              e(Bar, {value:tp, tone:v ? (tp >= 80 ? 'good' : tp >= 60 ? '' : 'amber') : ''}),
              e('span', {className:'row', style:{gridColumn:'1/-1'}},
                e('button', {className:'chip', onClick:function(){ props.startQuiz('custom', [t], DECK[t].name, 10); }}, 'Quiz me'),
                e('button', {className:'chip', onClick:function(){ props.startCards(t, 'scores'); }}, 'Flashcards')));
          })) : null);
    })),
    d.history.length ? e('div', {className:'stack'},
      e('h2', null, 'Recent quizzes'),
      e('div', {className:'list'}, d.history.slice(0, 10).map(function(h, k){
        return e('div', {key:'h' + k, className:'li review'},
          e('span', {className:'grow'},
            e('span', {className:'row between'}, e('b', null, h.label), e('span', {className:'num'}, h.c + '/' + h.n)),
            e('span', {className:'small muted'}, h.date)));
      }))) : null,
    exitBest.length ? e('div', {className:'stack'},
      e('h2', null, 'Exit exams'),
      e('div', {className:'list'}, exitBest.map(function(x){
        return e('button', {key:x.title, className:'li', onClick:props.openExit},
          e('span', {className:'grow'}, e('span', {className:'row between'}, e('b', null, x.title), e('span', {className:'num'}, x.pct + '%')), e('span', {className:'small muted'}, 'Latest attempt · ' + x.date)));
      }))) : null);
}

function Quiz(props){
  var questions = props.session.questions;
  var s1 = useState(0); var idx = s1[0], setIdx = s1[1];
  var s2 = useState(-1); var picked = s2[0], setPicked = s2[1];
  var s3 = useState([]); var answers = s3[0], setAnswers = s3[1];
  var q = questions[idx];
  var opts = useMemo(function(){
    return q.o ? shuffle(q.o.map(function(o, j){ return {text:o[0], why:o[1], correct:j === 0}; })) : [];
  }, [q.id]);
  var s4 = useState({}); var ans = s4[0], setAns = s4[1];   /* Next Gen answer, e.g. {sel:[...]} or {m:{...}} */
  var s5 = useState(false); var submitted = s5[0], setSubmitted = s5[1];

  /* Next Gen questions (select all, matrix, drop-down, highlight, bowtie) reuse the exit exam components and scoring. */
  if (q.type) {
    var sc = submitted ? ngnScore(exitNgnQ(q), exitCs(q), ans) : null, full = sc && sc.pts === sc.max;
    var submit = function(){
      var ok = ngnScore(exitNgnQ(q), exitCs(q), ans); ok = ok.pts === ok.max;
      setSubmitted(true); setAnswers(answers.concat([{topic:q.topic, ok:ok}])); props.onAnswer(q.topic, ok, q.id);
    };
    var nextNgn = function(){
      if (idx + 1 >= questions.length) { props.onFinish(answers); return; }
      setIdx(idx + 1); setPicked(-1); setAns({}); setSubmitted(false);
      try { window.scrollTo(0, 0); } catch (err) {}
    };
    return e(React.Fragment, null,
      e('div', {className:'q-top'}, e('div', {className:'row between'},
        e(BackBtn, {onClick:props.onExit, label:'Quit'}),
        e('span', {className:'small muted num'}, 'Question ' + (idx + 1) + ' of ' + questions.length)),
      e('div', {className:'progress-line'}, e('i', {style:{width:pct(idx + (submitted ? 1 : 0), questions.length) + '%'}})),
      e('div', {className:'row between'},
        e('span', {className:'row'}, e('span', {className:'pill'}, DECK[q.topic].name), e('span', {className:'pill amber'}, 'Next Gen · ' + EXIT_TYPE[q.type])),
        e('span', {className:'row'}, e('span', {className:'small muted'}, props.session.label), e(StarBtn, {type:'question', id:q.id}), e(ReportLink, {kind:'question', id:q.id, title:q.q.slice(0, 120)}))),
      q.passage ? e(Passage, {text:q.passage}) : null,
      e('p', {className:'stem'}, q.q)),
      changesOften(q.topic) ? e(GuideNote) : null,
      submitted ? e(StrategyTip, {q:q}) : e(HintBtn, {key:'hint-' + q.id, q:q}),
      e(ExitItem, {key:q.id, it:q, a:ans, set:submitted ? function(){} : setAns, seed:1, done:submitted}),
      submitted ? e('div', {className:'verdict ' + (full ? 'good' : 'bad')}, full ? '✓ Correct. Every part right.'
        : sc.pts ? '◐ Partly right: ' + sc.pts + ' of ' + sc.max + ' points. Read the reasons above, then keep going.' : '✕ Not quite. Read the reasons above, then keep going.') : null,
      submitted ? e(TopicFig, {key:'fig-' + q.id, kind:'q', id:q.id}) : null,
      submitted ? e(StatusNote, {id:q.id}) : null,
      submitted && !full ? e(CoachAsk, {key:'coach-' + q.id, qkey:'q:' + props.session.key + ':' + q.id, topic:q.topic}) : null,
      submitted && !full ? e(DeepDiveBtn, {key:'dd-' + q.id, q:q}) : null,
      submitted ? e('button', {className:'btn btn-primary btn-block', onClick:nextNgn}, idx + 1 >= questions.length ? 'See my results' : 'Next question')
        : e('button', {className:'btn btn-primary btn-block', disabled:!ngnReady(exitNgnQ(q), ans), onClick:submit}, 'Submit answer'));
  }

  function choose(k){
    if (picked !== -1) return;
    setPicked(k);
    var ok = opts[k].correct;
    setAnswers(answers.concat([{topic:q.topic, ok:ok}]));
    props.onAnswer(q.topic, ok, q.id);
  }
  function next(){
    if (idx + 1 >= questions.length) { props.onFinish(answers); return; }
    setIdx(idx + 1); setPicked(-1); setAns({}); setSubmitted(false);
    try { window.scrollTo(0, 0); } catch (err) {}
  }
  var shown = picked !== -1;
  var right = shown && opts[picked].correct;
  var letters = ['A','B','C','D'];

  return e(React.Fragment, null,
    e('div', {className:'q-top'}, e('div', {className:'row between'},
      e(BackBtn, {onClick:props.onExit, label:'Quit'}),
      e('span', {className:'small muted num'}, 'Question ' + (idx + 1) + ' of ' + questions.length)),
    e('div', {className:'progress-line'}, e('i', {style:{width:pct(idx + (shown ? 1 : 0), questions.length) + '%'}})),
    e('div', {className:'row between'},
      e('span', {className:'pill'}, DECK[q.topic].name),
      e('span', {className:'row'}, e('span', {className:'small muted'}, props.session.label), e(StarBtn, {type:'question', id:q.id}), e(ReportLink, {kind:'question', id:q.id, title:q.q.slice(0, 120)}))),
    q.passage ? e(Passage, {text:q.passage}) : null,
    e('p', {className:'stem'}, q.q)),
    changesOften(q.topic) ? e(GuideNote) : null,
    shown ? e(StrategyTip, {q:q}) : e(HintBtn, {key:'hint-' + q.id, q:q}),
    /* a wrong answer: name the student's own choice above the options; its reason shows once, under that option */
    shown && !right ? e('p', {className:'chose-why', role:'status'},
      e('span', {className:'chose-letter', 'aria-hidden':'true'}, '✕'),
      e('span', null, e('b', null, 'You chose ' + letters[picked] + '.'), ' Why it’s wrong is under that answer below.')) : null,
    e('div', {className:'opts'}, opts.map(function(o, k){
      var cls = 'opt';
      if (shown) cls += o.correct ? ' correct' : (k === picked ? ' wrong' : ' dim');
      return e('button', {key:q.id + '-' + k, className:cls, disabled:shown, onClick:function(){ choose(k); }},
        e('span', {className:'opt-top'},
          e('span', {className:'letter'}, shown && o.correct ? '✓' : (shown && k === picked ? '✕' : letters[k])),
          e('span', null, o.text)),
        shown ? e('span', {className:'why'},
          e('b', {className:o.correct ? 'ok' : 'no'}, o.correct ? 'Right: ' : 'Not this one: '),
          o.why) : null);
    })),
    shown ? e('div', {className:'verdict ' + (right ? 'good' : 'bad')}, right ? '✓ Correct. Nice clinical reasoning.' : '✕ Not quite. Read the reasons above, then keep going.') : null,
    shown ? e(TopicFig, {key:'fig-' + q.id, kind:'q', id:q.id}) : null,   /* one simple picture and the Key takeaway (js/topic-figs.js) */
    shown ? e(StatusNote, {id:q.id}) : null,
    shown ? e(ShowMeHow, {key:'how-' + q.id, q:q}) : null,
    shown && !right ? e(CoachAsk, {key:'coach-' + q.id, qkey:'q:' + props.session.key + ':' + q.id, topic:q.topic}) : null,
    shown && !right ? e(DeepDiveBtn, {key:'dd-' + q.id, q:q}) : null,
    shown ? e('button', {className:'btn btn-primary btn-block', onClick:next}, idx + 1 >= questions.length ? 'See my results' : 'Next question') : null);
}

/* "Try 10 more" after a free 10-question set from the landing page (normal browsers; in TikTok and Instagram the landing page's own
 * panel does the same, js/landing.js): the next of the 7 free topics, in the landing page's card order, that this browser tab hasn't
 * finished yet. Finished sets are kept for this visit only (sessionStorage). Counts: landing_more_tap, and landing_more_finish when
 * a set started here is finished (js/app.js onFinish). */
var TRY10_KEY = 'medications';   /* the set ?try10 opens: the same one as the landing page's main button (#hero-quiz, index.html) */
var MORE_ORDER = ['medications', 'labs', 'abgs', 'medical-terms', 'vitals', 'priority', 'heart-failure'], MORE_SAVE = 'rnjoy.moreDone';
function moreDone(){ try { return JSON.parse(sessionStorage.getItem(MORE_SAVE) || '[]') || []; } catch (err) { return []; } }
function moreMark(key){ try { var d = moreDone(); if (d.indexOf(key) === -1) sessionStorage.setItem(MORE_SAVE, JSON.stringify(d.concat([key]))); } catch (err) {} }
function moreNext(key){
  var done = moreDone(), at = MORE_ORDER.indexOf(key);
  for (var s = 1; s <= MORE_ORDER.length; s++) {
    var k = MORE_ORDER[(at + s) % MORE_ORDER.length];
    if (k !== key && done.indexOf(k) === -1 && typeof cheatQuizByKey === 'function' && cheatQuizByKey(k)) return k;
  }
  return '';
}
function TryMore(props){
  var next = moreNext(props.k), z = next && cheatQuizByKey(next);
  var guest = typeof Account !== 'undefined' && Account.configured() && !Account.signedIn();
  return e('section', {className:'panel more-card', 'aria-labelledby':'more-h'},
    e('h2', {id:'more-h', className:'invite-h'}, next ? 'Keep going: try a new topic' : 'You’ve tried all 7 free topics'),
    next ? e('button', {className:'btn btn-primary btn-block more-btn', onClick:function(){
      if (typeof rnjoyCount === 'function') rnjoyCount('landing_more_tap');
      props.startQuiz('sheet', [next], null, 10, {more:true});
    }}, e('span', null, 'Try 10 more'), e('small', null, 'Next topic: ' + z.label)) : e('p', {style:{margin:0}}, 'A free account saves your progress. Every course has free questions to practice in Study.'),
    guest ? e(SaveProgressBtn, {main:!next}) : null);
}
/* After every free 10-question set, for someone without an account: the sign-up offer first, by itself. "Skip for now" shows what was
 * there before ("Try 10 more"). The landing page's quiz panel does the same (js/landing.js quizEnd). */
var offerSeen = {};   /* a finished set's key: 'shown', then 'skipped'. Coming Back to the same results doesn't count or ask again. */
function SetOffer(props){
  var plan = React.useContext(PlanCtx);
  React.useLayoutEffect(function(){ props.onOffer(true); return function(){ props.onOffer(false); }; }, []);
  useEffect(function(){ if (!offerSeen[props.k]) { offerSeen[props.k] = 'shown'; countWhere('quiz_offer_shown'); } }, []);
  return e('section', {className:'panel more-card', 'aria-labelledby':'offer-h'},
    e('h2', {id:'offer-h', className:'invite-h'}, 'Nice work! Save your score and keep going'),
    e('button', {className:'btn btn-primary btn-block more-btn', onClick:function(){ countWhere('signup_tap_quizend'); plan.openAccount('signup'); }}, 'Create free account'),
    e('p', {className:'muted', style:{margin:0, textAlign:'center'}}, 'Free, no credit card'),
    e('button', {className:'link-btn', style:{alignSelf:'center'}, onClick:function(){ offerSeen[props.k] = 'skipped'; countWhere('quiz_offer_skip'); props.onSkip(); }}, 'Skip for now'));
}
/* The sign-up button at the end of every free 10-question set. Its count, signup_tap_quizend, is shared with the landing page's quiz panel. */
function SaveProgressBtn(props){
  var plan = React.useContext(PlanCtx);
  if (typeof Account === 'undefined' || !Account.configured() || Account.signedIn()) return null;
  return e('button', {className:'btn btn-block ' + (props.main ? 'btn-primary' : 'btn-ghost'), onClick:function(){
    countWhere('signup_tap_quizend');
    plan.openAccount('signup');
  }}, 'Save your progress: create a free account');
}

function Results(props){
  var answers = props.result.answers;
  var correct = answers.filter(function(a){ return a.ok; }).length;
  var total = answers.length;
  var p = pct(correct, total);
  var byTopic = {};
  answers.forEach(function(a){
    if (!byTopic[a.topic]) byTopic[a.topic] = {c:0, a:0};
    byTopic[a.topic].a++; if (a.ok) byTopic[a.topic].c++;
  });
  var weak = Object.keys(byTopic).filter(function(t){ return pct(byTopic[t].c, byTopic[t].a) < 70; });
  var msg = p >= 80 ? 'Excellent shift. That’s strong thinking.' : p >= 60 ? 'Solid result. A quick review of the weak spots will lift it further.' : 'Every miss shows you exactly what to study next. Review and try again.';

  var kind = props.result.kind, moreKey = kind === 'sheet' && MORE_ORDER.indexOf((props.result.topics || [])[0]) !== -1 ? props.result.topics[0] : '';
  if (moreKey) moreMark(moreKey);   /* this free topic is done for this visit */
  var sk = useState(offerSeen[props.result.key] === 'skipped'), offer = kind === 'sheet' && !sk[0] && typeof Account !== 'undefined' && Account.configured() && !Account.signedIn();
  var back = {program:['program', 'My Program'], favorites:['favorites', 'Favorites'], search:['home', 'Search'],
    custom:['builder', 'Quiz Builder'], mytopics:['mytopics', 'My exam topics'], area:['scores', 'Results'], pile:['piles', 'My piles'], pxcat:['pxexam', 'Practice NCLEX'], pxmiss:['pxexam', 'Practice NCLEX'], dive:['dives', 'Deep dives'], story:['simulate', 'Patients You Follow'], body:['bodymap', 'Body Map'], prep:['prep', 'Prep sheet'], coach:['coach', 'Mistake Coach'], coachq:['coach', 'Mistake Coach'], studyplan:['studyplan', 'Study plan'], h2t:['h2t', 'Head-to-Toe'], teas:['teas', 'TEAS Prep'], strategy:['strategies', 'Strategies'], track:['tracks', 'Topic Track'], unit:['units', 'Study by unit']}[kind] || ['practise', 'Practice'];
  return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ props.go(back[0], kind === 'search'); }, label:back[1]}),
    e('div', {className:'panel'},
      e('span', {className:'eyebrow'}, props.result.label + ' · Results'),
      e('div', {className:'big num'}, correct + '/' + total),
      e('p', {className:'muted num'}, p + '% correct'),
      e('p', null, msg)),
    offer ? e(SetOffer, {k:props.result.key, onOffer:props.onOffer, onSkip:function(){ sk[1](true); }}) : moreKey ? e(TryMore, {k:moreKey, startQuiz:props.startQuiz}) : kind === 'sheet' ? e(SaveProgressBtn) : typeof SignupInvite === 'function' ? e(SignupInvite) : null,
    e('div', {className:'stack'},
      e('h2', null, weak.length ? 'Study these next' : 'No weak topics this time'),
      weak.length
        ? e('div', {className:'list'}, weak.map(function(t){
            return e('div', {key:t, className:'li'},
              e('span', {className:'grow'},
                e('span', {className:'row between'}, e('b', null, DECK[t].name), e('span', {className:'small muted num'}, byTopic[t].c + '/' + byTopic[t].a + ' correct')),
                e(Bar, {value:pct(byTopic[t].c, byTopic[t].a), tone:'amber'}),
                e('span', {className:'row'}, e('button', {className:'chip', onClick:function(){ props.startCards(t, 'results'); }}, 'Study ' + DECK[t].name + ' flashcards'))));
          }))
        : e('p', {className:'muted'}, 'You scored 70% or more in every topic. Great work.')),
    e('div', {className:'btn-pair'},
      e('button', {className:'btn btn-ghost', onClick:function(){ props.go('scores'); }}, 'All results'),
      kind === 'pile' && !props.pileLeft ? e('button', {className:'btn btn-primary', onClick:function(){ props.go('piles'); }}, 'Open My piles')
        : kind === 'mytopics' ? e('button', {className:'btn btn-primary', onClick:function(){ props.go('mytopics'); }}, 'Next set')
        : e('button', {className:'btn ' + (offer || moreKey ? 'btn-ghost' : 'btn-primary'), onClick:function(){ props.startQuiz(kind, props.result.topics, props.result.label, props.result.count, props.result.opts && props.result.opts.more ? Object.assign({}, props.result.opts, {more:false}) : props.result.opts); }}, kind === 'pile' ? 'Next set' : 'Try again')));
}

/* Exam mode (Quiz Builder): a countdown of 90 seconds per question, no answers until the end. Uses the exit exam
 * answer pieces, so Next Gen questions work too. You can go back and change answers until time runs out. */
/* A reading passage, table or experiment shown above a question (TEAS Prep). */
function Passage(props){ return e('div', {className:'passage', tabIndex:0, role:'region', 'aria-label':'Passage'}, props.text); }
function examItem(q){ return q.type ? q : Object.assign({type:'mc'}, q); }
function ExamQuiz(props){
  var qs = props.session.questions, seed = +props.session.key % 100000;
  var total = props.session.opts && props.session.opts.secs || qs.length * EXAM_SECS_PER_Q;   /* TEAS sections set their own time */
  var st = useRef(Date.now());
  var s1 = useState(0); var idx = s1[0], setIdx = s1[1];
  var s2 = useState({}); var ans = s2[0], setAns = s2[1];
  var s3 = useState(Date.now()); var now = s3[0], setNow = s3[1];
  var doneRef = useRef(false);
  var test = useTestHold(true, props.onExit);   /* tapping a tab, Quit or the browser's Back asks "Leave the test?" */
  var left = Math.max(0, total - Math.round((now - st.current) / 1000));
  useEffect(function(){ var id = setInterval(function(){ setNow(Date.now()); }, 1000); return function(){ clearInterval(id); }; }, []);
  function finish(timedOut){
    if (doneRef.current) return; doneRef.current = true;
    var answers = qs.map(function(q){
      var it = examItem(q), a = ans[q.id], ok = !!a && exitScore(it, a) === 1;
      if (a) props.onAnswer(q.topic, ok, q.id);   /* unanswered questions score 0 but don't change your stats */
      return {topic:q.topic, ok:ok, q:q, a:a || null};
    });
    props.onFinish(answers.map(function(x){ return Object.assign(x, {timedOut:!!timedOut, secs:Math.min(total, Math.round((Date.now() - st.current) / 1000)), total:total}); }));
  }
  useEffect(function(){ if (left <= 0) finish(true); }, [left <= 0]);
  var q = qs[idx], it = examItem(q), a = ans[q.id] || {};
  function set(v){ var x = Object.assign({}, ans); x[q.id] = v; setAns(x); }
  function move(n){ setIdx(n); try { window.scrollTo(0, 0); } catch (err) {} }
  var nDone = qs.filter(function(x){ return ans[x.id] && exitReady(examItem(x), ans[x.id]); }).length, last = idx + 1 >= qs.length;
  return e(React.Fragment, null,
    e('div', {className:'q-top'}, e('div', {className:'row between'},
      e(BackBtn, {onClick:function(){ test.ask(props.onExit); }, label:'Quit'}),
      e('span', {className:'exit-timer num' + (left <= 60 ? ' hurry' : ''), role:'timer', 'aria-label':'Time left ' + mmss(left)}, '⏱ ' + mmss(left))),
    e('div', {className:'row between'},
      e('span', {className:'small muted num'}, (props.session.opts && props.session.opts.name || 'Exam mode') + ' · Question ' + (idx + 1) + ' of ' + qs.length),
      e('span', {className:'row'}, e('span', {className:'pill'}, DECK[q.topic].name), e(ReportLink, {kind:'question', id:q.id, title:q.q.slice(0, 120)}))),
    e('div', {className:'progress-line'}, e('i', {style:{width:pct(nDone, qs.length) + '%'}})),
    q.passage ? e(Passage, {text:q.passage}) : null,
    e('p', {className:'stem'}, q.q)),
    changesOften(q.topic) ? e(GuideNote) : null,
    e(ExitItem, {key:q.id, it:it, a:a, set:set, seed:seed}),
    e('p', {className:'small muted'}, 'Answers and explanations are shown at the end.'),
    e('div', {className:'btn-pair'},
      e('button', {className:'btn btn-ghost', disabled:idx === 0, onClick:function(){ move(idx - 1); }}, '‹ Previous'),
      last ? e('button', {className:'btn btn-primary btn-main', onClick:function(){ finish(false); }}, 'Finish exam')
        : e('button', {className:'btn btn-primary btn-main', onClick:function(){ move(idx + 1); }}, 'Next question')),
    e('div', {className:'row between'},
      e('span', {className:'small muted num'}, nDone + ' of ' + qs.length + ' answered'),
      last ? null : e(ConfirmBtn, {label:'Finish early', question:'Finish now? Unanswered questions score 0.', yes:'Finish', onYes:function(){ finish(false); }})));
}

function ExamQuizResults(props){
  var r = props.result, answers = r.answers, seed = +r.key % 100000;
  var c = answers.filter(function(x){ return x.ok; }).length, p = pct(c, answers.length), info = answers[0] || {};
  var so = useState(false); var showAll = so[0], setShowAll = so[1];
  var list = answers.map(function(x, i){ return Object.assign({n:i + 1}, x); }), review = showAll ? list : list.filter(function(x){ return !x.ok; });
  var byTopic = {};
  answers.forEach(function(x){ byTopic[x.topic] = byTopic[x.topic] || {c:0, a:0}; byTopic[x.topic].a++; if (x.ok) byTopic[x.topic].c++; });
  var weak = Object.keys(byTopic).filter(function(t){ return pct(byTopic[t].c, byTopic[t].a) < 70; });
  return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ props.go(r.kind === 'teas' ? 'teas' : 'builder'); }, label:r.kind === 'teas' ? 'TEAS Prep' : 'Quiz Builder'}),
    e('div', {className:'panel'},
      e('span', {className:'eyebrow'}, r.label + (r.kind === 'teas' ? ' · Results' : ' · Exam mode results')),
      e('div', {className:'big num'}, c + '/' + answers.length),
      e('p', {className:'muted num'}, p + '% correct · time used ' + mmss(info.secs || 0) + ' of ' + mmss(info.total || 0)),
      info.timedOut ? e('p', {className:'verdict amber-v'}, '⏱ Time ran out. Unanswered questions score 0.') : null,
      e('p', null, p >= 80 ? 'Excellent result under time pressure.' : p >= 60 ? 'Solid result. Review what you missed below.' : 'Every miss shows you what to study next. Review the explanations below.')),
    typeof SignupInvite === 'function' ? e(SignupInvite) : null,
    weak.length ? e('div', {className:'stack'},
      e('h2', null, 'Study these next'),
      e('div', {className:'list'}, weak.map(function(t){
        return e('div', {key:t, className:'li'}, e('span', {className:'grow'},
          e('span', {className:'row between'}, e('b', null, DECK[t].name), e('span', {className:'small muted num'}, byTopic[t].c + '/' + byTopic[t].a + ' correct')),
          e(Bar, {value:pct(byTopic[t].c, byTopic[t].a), tone:'amber'}),
          e('span', {className:'row'}, e('button', {className:'chip', onClick:function(){ props.startCards(t, 'results'); }}, 'Study ' + DECK[t].name + ' flashcards'))));
      }))) : null,
    e('div', {className:'row between'},
      e('h2', null, showAll ? 'Review every question' : 'Review what you missed'),
      e('button', {className:'link-btn', onClick:function(){ setShowAll(!showAll); }}, showAll ? 'Only missed' : 'Show all ' + answers.length)),
    review.length ? null : e('p', {className:'muted'}, 'You got every question right. Great work.'),
    review.map(function(x){
      var it = examItem(x.q), s = x.a ? exitScore(it, x.a) : 0;
      var mark = x.ok ? ['good', '✓ Correct'] : s > 0 ? ['amber', '◐ Partly right'] : ['bad', x.a ? '✕ Missed' : 'Not answered'];
      return e('div', {key:x.q.id, className:'panel ready-review'},
        e('div', {className:'row between'}, e('span', {className:'pill'}, 'Q' + x.n + ' · ' + DECK[x.q.topic].name), e('span', {className:'pill ' + mark[0]}, mark[1])),
        x.q.passage ? e(Passage, {text:x.q.passage}) : null,
        e('p', {className:'stem'}, x.q.q),
        e(ReportLink, {kind:'question', id:x.q.id, title:x.q.q.slice(0, 120)}),
        e(StrategyTip, {q:x.q, small:true}),
        e(ExitItem, {it:it, a:x.a || {}, set:function(){}, seed:seed, done:true}),
        e(TopicFig, {kind:'q', id:x.q.id, small:true}),
        e(ShowMeHow, {q:x.q}),
        x.a ? e(StatusNote, {id:x.q.id}) : null,
        !x.ok && x.a ? e(CoachAsk, {qkey:'q:' + r.key + ':' + x.q.id, topic:x.q.topic, compact:true}) : null,
        !x.ok ? e(DeepDiveBtn, {q:x.q}) : null,   /* exam review only: never during the timed exam */
        changesOften(x.q.topic) ? e(GuideNote, {small:true}) : null);
    }),
    e('div', {className:'btn-pair'},
      e('button', {className:'btn btn-ghost', onClick:function(){ props.go('scores'); }}, 'All results'),
      e('button', {className:'btn btn-primary', onClick:function(){ props.startQuiz(r.kind, r.topics, r.label, r.count, r.opts); }}, 'Try again')),
    e('p', {className:'note'}, 'Every item is fact-checked against current US nursing references. Always follow your school’s teaching and your facility’s policies. All clients are fictional.'));
}
