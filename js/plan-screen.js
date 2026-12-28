/* RNJoy Prep: My Study Plan on screen: setup, today's tasks, the days ahead, "Catch me up", the printable plan, and the lines shown
 * in Today's study shift on Home. The plan itself is worked out in js/study-plan.js. */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26000); }, 1000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

var PLAN_LOCK_NOTE = 'Tasks with a lock are Premium extras. They don’t count toward your day, and your plan is complete without them.';   /* also on the printed plan */
function planTitle(it){ return it.label + ': ' + it.sub; }
function planTime(min){ return min >= 120 ? 'up to about 4 hours' : '~' + min + ' min'; }
function planCount(name){ if (typeof rnjoyCount === 'function') rnjoyCount(name); }   /* anonymous daily tally (js/tally.js) */

/* Warm, honest encouragement (never a promise about the result). */
var PLAN_CHEERS = ['Small steps every day add up.', 'Showing up is the hardest part, and you’re doing it.', 'One task at a time. You’ve got this.', 'A question you miss today is one you can learn from before the test.', 'Rest counts too. A steady pace beats cramming.'];
function planCheer(){ var n = parseDay(today()); return PLAN_CHEERS[(n.getDate() + n.getMonth()) % PLAN_CHEERS.length]; }

/* Setup, and "Change date or minutes": what the test is, its date, minutes a day. Also shown after a Readiness Check. */
function PlanSetup(props){
  var cur = props.data.studyPlan, mine = examList(props.data).filter(function(x){ return x.id === PLAN_EXAM_ID; })[0];
  var others = upcomingExams(props.data).filter(function(x){ return x.id !== PLAN_EXAM_ID; });
  var s1 = useState(mine && daysUntil(mine.date) >= 0 ? mine.date : ''); var exam = s1[0], setExam = s1[1];
  var s2 = useState(cur ? cur.mins : 30); var mins = s2[0], setMins = s2[1];
  var s3 = useState(mine && mine.kind === 'school' ? 'school' : semPN() ? 'pn' : 'rn'); var kind = s3[0], setKind = s3[1];
  var s4 = useState(mine && mine.kind === 'school' ? mine.course : 'all'); var course = s4[0], setCourse = s4[1];
  var n = exam ? daysUntil(exam) : null, bad = exam && !(n >= 0);
  var switching = kind !== 'school' && !!(props.data.semester && props.data.semester.sem) && (kind === 'pn') !== semPN();
  return e('div', {className:'panel plan-form'},
    e('h2', null, cur ? 'Change my plan' : 'Build my plan'),
    props.rebuilt ? e('p', {className:'verdict good'}, '✓ Your study plan has been updated from this check.') : null,
    e('div', {className:'plan-field'}, e('span', {className:'eyebrow', id:'plan-kind'}, 'What are you studying for?'),
      e('div', {className:'chips', role:'group', 'aria-labelledby':'plan-kind'}, [['rn', 'NCLEX-RN'], ['pn', 'NCLEX-PN'], ['school', 'A school exam']].map(function(o){
        return e('button', {key:o[0], className:'chip', 'aria-pressed':kind === o[0], onClick:function(){ setKind(o[0]); }}, o[1]);
      })),
      switching ? e('span', {className:'small muted'}, 'This also switches RNJoy Prep to ' + (kind === 'pn' ? 'LPN / PN' : 'RN') + ' questions. You can switch back in Me › Settings.') : null),
    kind === 'school' ? e('label', {className:'plan-field'}, e('span', {className:'eyebrow'}, 'Course'),
      e('select', {className:'prog-select', value:course, onChange:function(ev){ setCourse(ev.target.value); }},
        planCourseOptions().map(function(o){ return e('option', {key:o.id, value:o.id}, o.id === 'all' ? 'Several courses' : o.name); }))) : null,
    e('label', {className:'plan-field'}, e('span', {className:'eyebrow'}, 'Test date'),
      e('input', {type:'date', className:'prog-input', value:exam, min:today(), onChange:function(ev){ setExam(ev.target.value); }}),
      bad ? e('span', {className:'small bad-text'}, 'Choose today or a future date.')
        : exam ? e('span', {className:'small muted'}, countdownText(n) + ' · ' + niceDate(exam, true) + (n >= PLAN_MAX_DAYS ? ' · the plan shows the next ' + PLAN_MAX_DAYS + ' days' : ''))
        : e('span', {className:'small muted'}, others.length ? 'No date here? Your plan runs up to your other exams.' : 'No date yet? Leave it empty for a ' + PLAN_DAYS_DEFAULT + '-day plan, and add it later.')),
    exam ? e('button', {className:'link-btn', style:{alignSelf:'flex-start'}, onClick:function(){ setExam(''); }}, 'Clear the date') : null,
    others.length ? e('p', {className:'small muted'}, 'Also in your plan: ' + others.map(function(x){ return x.name + ' (' + niceDate(x.date) + ')'; }).join(', ') + '.') : null,
    e('div', {className:'plan-field'}, e('span', {className:'eyebrow', id:'plan-mins'}, 'Minutes a day'),
      e('div', {className:'chips', role:'group', 'aria-labelledby':'plan-mins'}, PLAN_MINUTES.map(function(m){
        return e('button', {key:'m' + m, className:'chip', 'aria-pressed':mins === m, onClick:function(){ setMins(m); }}, m + ' min');
      })),
      e('span', {className:'small muted'}, 'Pick what you can do on a normal day, not your best day. You can change it any time.')),
    e('button', {className:'btn btn-primary btn-block btn-main', disabled:!!bad, onClick:function(){ props.onBuild(exam, mins, {kind:kind === 'school' ? 'school' : 'nclex', prog:kind === 'school' ? null : kind, course:kind === 'school' ? course : 'all'}); }}, cur ? 'Update my plan' : 'Build my plan'),
    cur && props.onCancel ? e('button', {className:'btn btn-ghost btn-block', onClick:props.onCancel}, 'Cancel') : null,
    e('p', {className:'small muted', style:{margin:0}}, 'A plan helps you practice steadily. It can’t promise a result.'));
}

/* One task: a checkbox with its name and time, and a button that opens the right screen. */
function PlanTask(props){
  var it = props.item, on = props.on, kd = React.useContext(KnowCtx);
  var pile = it.pile && kd && knowSum(kd, it.topics).learnQ > 0;   /* the misses may have been cleared since the plan was made */
  return e('div', {className:'plan-item plan-task' + (on ? ' on' : '')},
    e('label', null,
      e('input', {type:'checkbox', checked:on, onChange:function(){ props.onTick(!on); }}),
      e('span', {className:'grow'}, e('b', null, planTitle(it)),
        e('span', {className:'small muted'}, planTime(it.min) + (it.kind === 'cards' && it.n ? ' · about ' + it.n + ' cards' : '') + (it.kind === 'think' ? ' · ' + it.n + (it.n === 1 ? ' case' : ' cases') + ', picked from your thinking profile' : '') + (pile ? ' · starts with your Learning pile' : '') + (it.catchup ? ' · catching up' : props.from ? ' · from ' + niceDate(props.from) : '')))),
    props.onStart ? e('button', {className:'btn btn-ghost btn-sm', onClick:function(){ props.onStart(it); }}, on ? 'Open' : 'Start', e('span', {className:'sr-only'}, ' ' + planTitle(it))) : null);
}
function PlanLocked(props){
  var it = props.item, ctx = React.useContext(PlanCtx);
  return e('button', {className:'plan-item plan-lock', onClick:function(){
      ctx.showLocked(it.feature, 'studyplan', 'This task is a Premium extra', 'Your plan works without it. With Premium, your plan can also pick from all the questions, flashcards and cases, and add more Practice NCLEX exams.'); }},
    e(LockIcon), e('span', {className:'grow'}, e('b', null, planTitle(it)), e('span', {className:'small muted'}, planTime(it.min) + ' · Premium extra, doesn’t count toward your day')));
}

/* "Catch me up": shown when tasks from earlier days are still open. */
function PlanCatchUp(props){
  var missed = planMissed(props.data);
  if (props.note) return e('div', {className:'verdict good', role:'status'}, props.note);
  if (!missed.length) return null;
  var one = missed.length === 1;
  return e('section', {className:'panel plan-catch', 'aria-labelledby':'catch-h'},
    e('h2', {id:'catch-h'}, one ? 'One task slipped by' : missed.length + ' tasks slipped by'),
    e('p', null, 'It happens. We can spread ' + (one ? 'it' : 'them') + ' over your next days: one extra task a day at most, and nothing added to today. Long question sets get shorter.'),
    e('div', {className:'btn-pair'},
      e('button', {className:'btn btn-ghost', onClick:props.onLetGo}, one ? 'Let it go' : 'Let them go'),
      e('button', {className:'btn btn-primary', onClick:props.onCatchUp}, 'Catch me up')),
    e('details', null, e('summary', null, 'Already did one? Check it off'),
      e('div', {className:'plan-items'}, missed.slice(-12).map(function(m){
        return e(PlanTask, {key:m.date + m.item.key, item:m.item, on:false, from:m.date, onTick:function(v){ props.onTick(m.date, m.item.key, v); }});
      }))));
}

/* A day ahead: one line, opens to its tasks. */
function PlanAhead(props){
  var day = props.day, min = planMinutes(day);
  return e('details', {className:'plan-ahead plan-' + day.type},
    e('summary', null,
      e('span', {className:'plan-date num'}, e('b', null, parseDay(day.date).getDate()), e('small', null, WEEKDAYS[parseDay(day.date).getDay()].slice(0, 3))),
      e('span', {className:'grow'}, e('b', null, planHead(day)), e('span', {className:'small muted'}, day.items.length ? day.items.length + (day.items.length === 1 ? ' task · ' : ' tasks · ') + planTime(min) : 'No study tasks')),
      e('span', {className:'chev', 'aria-hidden':'true'}, '›')),
    e('div', {className:'plan-ahead-in'},
      planHead(day) !== day.text ? e('p', {className:'small'}, day.text) : null,
      day.items.length ? e('ul', {className:'plan-ahead-list'}, day.items.map(function(it){ return e('li', {key:it.key}, e('span', null, planTitle(it)), e('span', {className:'small muted num'}, planTime(it.min))); })) : null,
      day.locked ? e('p', {className:'small muted row', style:{gap:'6px', margin:0}}, e(LockIcon), planTitle(day.locked)) : null));
}
var PLAN_TYPE_NAME = {long:'One longer task', light:'Light review', eve:'The day before', test:'Test day'};
function planHead(day){ return PLAN_TYPE_NAME[day.type] || (/^Mixed review,/.test(day.text) ? 'Mixed review' : day.text); }   /* a day's short title */

/* ---------- save or print: the plan on its own light page (cheat.html?plan=1, js/plan-print.js) ---------- */
function planPrintData(d){
  var days = studyDays(d), next = upcomingExams(d)[0];
  return {title:'My Study Plan', sub:(next ? next.name + ' · ' + niceDate(next.date, true) + ' · ' : '') + d.studyPlan.mins + ' minutes a day', t:Date.now(), lockNote:days.some(function(day){ return !!day.locked; }) ? PLAN_LOCK_NOTE : '',
    days:days.map(function(day){ var dd = (d.studyPlan.done || {})[day.date] || {};
      return {date:day.date, name:niceDate(day.date), type:day.type, text:day.left === 7 ? day.text : planHead(day), items:day.items.map(function(it){ return {t:planTitle(it), m:planTime(it.min), on:!!dd[it.key]}; }), lock:day.locked ? {t:planTitle(day.locked), m:planTime(day.locked.min)} : null}; })};
}
function planPrint(d){
  if (window.rnjoyAppHere) { rnjoyAppHere.noPdf('plan'); return; }   /* TikTok, Instagram: PDFs can't be saved there (js/inapp.js) */
  try { sessionStorage.setItem('rnjoy.planPrint', JSON.stringify(planPrintData(d))); } catch (err) { return; }
  location.href = 'cheat.html?plan=1';
}
/* Coming back from that page: open the plan again (once, within 30 minutes). */
function planBackHere(){
  try { var t = +sessionStorage.getItem('rnjoy.planBack'); sessionStorage.removeItem('rnjoy.planBack'); return !!t && Date.now() - t < 30 * 60 * 1000; } catch (err) { return false; }
}

/* The Study Plan screen (Home and Me both open it). */
function StudyPlan(props){
  var d = props.data, sp = d.studyPlan, premium = isPremium(), acct = useAccount();
  var sa = useState(false); var all = sa[0], setAll = sa[1];
  var sn = useState(null); var note = sn[0], setNote = sn[1];
  var sv = useState({view:'plan', id:null}); var st = sv[0], setSt = sv[1];
  function view(v, id){ setSt({view:v, id:id || null}); try { window.scrollTo(0, 0); } catch (err) {} }
  var list = examList(d), exam = st.id ? list.filter(function(x){ return x.id === st.id; })[0] : null;
  function upsert(x){
    var found = false;
    var l = list.map(function(y){ if (y.id !== x.id) return y; found = true; return Object.assign({}, y, x, {example:false}); });
    props.onExams(found ? l : l.concat([x])); view('plan');
  }
  function remove(id){ props.onExams(list.filter(function(y){ return y.id !== id; })); view('plan'); }
  if (st.view === 'add') return e(ExamForm, {key:'add', onSave:upsert, onCancel:function(){ view('plan'); }});
  if (st.view === 'edit' && exam) return e(ExamForm, {key:'edit-' + exam.id, exam:exam, onSave:upsert, onDelete:remove, onCancel:function(){ view('plan'); }});

  var back = e(BackBtn, {onClick:function(){ props.go(props.back || 'home'); }, label:{me:'Me'}[props.back] || 'Home'});
  var last = (d.readiness || [])[0];
  if (!sp) return e(React.Fragment, null, back,
    e(Heading, {eyebrow:'Study plan', title:'My Study Plan', sub:'Pick your test date and your minutes. Get a short list of tasks for every day until then.'}),
    e(PlanSetup, {data:d, onBuild:props.onBuild}),
    e('ul', {className:'small muted plan-how'},
      e('li', null, last || planHasResults(d) ? 'For the NCLEX, your weakest courses and areas get more days, based on your results.' : 'For the NCLEX, the 8 Client Needs areas take turns. Once you have results, your weakest courses and areas get more days.'),
      e('li', null, 'Miss a day? “Catch me up” spreads the work out.'),
      e('li', null, 'The last days before the test are light on purpose.')));
  if (st.view === 'setup') return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ view('plan'); }, label:'Study plan'}),
    e(PlanSetup, {data:d, onBuild:function(a, b, c){ props.onBuild(a, b, c); view('plan'); }, onCancel:function(){ view('plan'); }}));

  var days = studyDays(d), now = days[0] && days[0].date === today() ? days[0] : null, ahead = now ? days.slice(1) : days;
  var dd = now ? (sp.done || {})[now.date] || {} : {}, nDone = now ? planDone(d, now) : 0, next = now ? now.items.filter(function(it){ return !dd[it.key]; })[0] : null;
  var up = upcomingExams(d), ids = up.map(function(x){ return x.id; }), past = list.filter(function(x){ return ids.indexOf(x.id) === -1; });
  var test = up[0], n = test ? daysUntil(test.date) : null, p = planProgress(d), shown = all ? ahead : ahead.slice(0, 7);
  return e(React.Fragment, null, back,
    e('section', {className:'shift plan-hero'},
      e('span', {className:'eyebrow'}, 'My Study Plan'),
      e('h1', null, test ? test.name : now ? PLAN_DAYS_DEFAULT + '-day plan' : 'Plan finished'),
      test ? e('div', {className:'plan-big num'}, n >= 1 ? n + (n === 1 ? ' day to go' : ' days to go') : 'Test day') : null,
      e('p', null, (test ? niceDate(test.date, true) + ' · ' : '') + sp.mins + ' min a day'),
      p ? e(Bar, {value:Math.round(p.day / p.total * 100)}) : null,
      p && p.studied ? e('p', {className:'small'}, 'You’ve studied on ' + p.studied + (p.studied === 1 ? ' day' : ' days') + ' so far. ' + planCheer()) : e('p', {className:'small'}, planCheer())),
    planWaiting() ? e(PremiumPacksNote) : null,
    now ? e(PlanCatchUp, {data:d, note:note, onTick:props.onTick,
      onCatchUp:function(){ var r = planCatchUp(d); props.onCatchUp();
        setNote(r.moved ? '✓ Done. ' + (r.moved === 1 ? '1 task is added to one of your next days.' : r.moved + ' tasks are spread over your next days, at most one a day.') + (r.dropped ? ' We kept the most useful ones and let the rest go.' : '') : 'There’s no room left for the older tasks, so we let them go. Just follow your plan from here.'); },
      onLetGo:function(){ props.onLetGo(); setNote('✓ Fresh start. Today’s tasks are all you need.'); }}) : null,
    now ? e('section', {className:'panel plan-day today', 'aria-labelledby':'plan-today'},
      e('div', {className:'row between'}, e('h2', {id:'plan-today'}, 'Today'),
        now.items.length ? e('span', {className:'pill num' + (nDone === now.items.length ? ' good' : '')}, nDone + ' of ' + now.items.length + ' done') : null),
      e('p', {className:'small muted'}, niceDate(now.date) + (now.items.length && planMinutes(now) < 120 ? ' · ~' + planMinutes(now) + ' min' : '')),
      now.text ? e('p', null, now.type === 'normal' && !(now.left <= 7 && now.left != null) ? e(React.Fragment, null, 'Focus: ', e('b', null, now.text)) : now.text) : null,
      e('div', {className:'plan-items'}, now.items.map(function(it){
        return e(PlanTask, {key:it.key, item:it, on:!!dd[it.key], onTick:function(v){ props.onTick(now.date, it.key, v); }, onStart:function(x){ props.onStart(now.date, x); }});
      }), now.locked ? e(PlanLocked, {key:'locked', item:now.locked}) : null),
      next ? e('button', {className:'btn btn-primary btn-block btn-main', onClick:function(){ props.onStart(now.date, next); }}, (nDone ? 'Next: ' : 'Start: ') + next.label)
        : now.items.length && now.type !== 'test' ? e('p', {className:'verdict good', role:'status'}, now.type === 'eve' ? '✓ That’s today done. Nice work. Now rest.' : '✓ That’s today done. Nice work. Rest, or do a little extra.') : null)
      : e('div', {className:'panel'},
        e('h2', null, 'This plan is finished'),
        e('p', null, 'Have another test coming up? Add its date and build the next plan.'),
        e('button', {className:'btn btn-primary btn-block btn-main', onClick:function(){ view('setup'); }}, 'Build my next plan')),
    ahead.length ? e('section', {className:'stack', 'aria-labelledby':'plan-next'},
      e('h2', {id:'plan-next'}, 'Coming up'),
      e('div', {className:'plan-ahead-all'}, shown.map(function(day, i){
        var m = parseDay(day.date), prev = i ? parseDay(shown[i - 1].date) : parseDay(today()), head = !i || m.getMonth() !== prev.getMonth();
        return e(React.Fragment, {key:day.date}, head ? e('h3', {className:'eyebrow plan-month'}, MONTHS[m.getMonth()] + ' ' + m.getFullYear()) : null, e(PlanAhead, {day:day}));
      })),
      ahead.length > 7 ? e('button', {className:'btn btn-ghost btn-block', onClick:function(){ setAll(!all); }}, all ? 'Show the next 7 days only' : 'Show all ' + ahead.length + ' days') : null) : null,
    now && !premium && !planWaiting() ? e('p', {className:'small muted', style:{margin:0}}, e(LockIcon), ' ' + PLAN_LOCK_NOTE) : null,
    e('div', {className:'stack'},
      now ? e('button', {className:'btn btn-ghost btn-block', onClick:function(){ planPrint(d); }}, '⤓ Save or print my plan') : null,
      now ? e('button', {className:'btn btn-ghost btn-block', onClick:function(){ view('setup'); }}, 'Change test date or minutes') : null,
      e('button', {className:'btn btn-ghost btn-block', onClick:props.openCheck}, retakeDue(d) ? 'Time for a new Readiness Check' : last ? 'New Readiness Check' : 'Take the Readiness Check')),
    e('details', {className:'panel'}, e('summary', null, e('b', null, 'My tests'), up.length ? ' (' + up.length + ')' : ''),
      up.length ? e('div', {className:'list'}, up.map(function(x){ return e(ExamRow, {key:x.id, exam:x, onOpen:function(){ view('edit', x.id); }}); }))
        : e('p', {className:'small muted'}, 'No test dates yet.'),
      e('button', {className:'link-btn', onClick:function(){ view('add'); }}, '+ Add another test'),
      past.length ? e('div', {className:'list'}, past.map(function(x){
        var c = planCourse(x.course);
        return e('div', {key:x.id, className:'li review'},
          e('span', {className:'grow'}, e('b', null, x.name), e('span', {className:'small muted'}, (c ? c.name : 'Course removed') + ' · ' + niceDate(x.date, true))),
          e(ConfirmBtn, {label:'Remove', question:'Remove it?', yes:'Remove', onYes:function(){ remove(x.id); }}));
      })) : null),
    e('p', {className:'note'}, 'Days ahead follow your latest results, so they can change; today’s list stays put. Quizzes, cases, checks and exams check themselves off when you finish them, and cards, reads and drills when you open them. Times are estimates. ' + (acct.session ? 'Your plan syncs to your account.' : 'Log in to keep your plan on all your devices.') + ' Always follow your school’s teaching.'));
}

/* Home: today's plan inside "Today's study shift": one line, a bar, and a nudge when tasks slipped by. */
function ShiftPlan(props){
  var d = props.data, day = d.studyPlan ? todayPlan(d) : null;
  if (!day) return null;
  var up = upcomingExams(d)[0], left = up ? daysUntil(up.date) : null, nDone = planDone(d, day), n = day.items.length, missed = planMissed(d).length;
  var toGo = day.items.filter(function(it){ return !((d.studyPlan.done || {})[day.date] || {})[it.key]; }).reduce(function(a, it){ return a + it.min; }, 0);
  return e('div', {className:'shift-goal shift-plan'},
    e('div', {className:'row between small num'}, e('span', null, 'Today’s plan' + (left > 0 ? ' · ' + left + (left === 1 ? ' day to go' : ' days to go') : '')), n ? e('span', null, nDone + ' of ' + n + ' done') : null),
    n ? e(Bar, {value:pct(nDone, n), tone:nDone === n ? 'good' : null}) : null,
    e('span', {className:'small'}, !n ? day.text : nDone === n ? 'All checked off. Rest counts too.' : (toGo >= 120 ? 'One longer task today' : '~' + toGo + ' min left') + (day.type === 'normal' ? ' · ' + planHead(day) : '')),
    missed ? e('button', {className:'link-btn shift-catch', onClick:props.openPlan}, missed + (missed === 1 ? ' task' : ' tasks') + ' slipped by. Catch me up ›') : null);
}
