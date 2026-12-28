/* RNJoy Prep: Home screen. */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 25000); }, 2000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

/* ================= HOME ================= */
/* A calm Home: header and search, Today's study shift (one main button), Question of the Day, Daily review, one Quick start grid.
 * TEAS Prep, Night-before rescue, Quick Tip and Deep dives live in Study; Your program, Need a boost, exam countdown and the
 * install card live in Me. The only streak shown on Home is the one in Today's study shift. */
function Home(props){
  var d = props.data;
  var known = cardsKnown(d);
  var answered = 0, correct = 0;
  Object.keys(d.topicStats).forEach(function(k){ answered += d.topicStats[k].a; correct += d.topicStats[k].c; });
  var cheer = useMemo(function(){ return pick(CHEERS); }, []);
  var streak = currentStreak(d);
  var topbar = e('div', {className:'topbar'}, e(Brand));
  var searching = !!props.search.trim();
  var last = (d.readiness || [])[0];
  var quick = [
    ['practice-questions', 'Custom quiz', 'Pick your topics', function(){ props.go('builder'); }],
    ['flashcards', 'Flashcards', 'Study by course', function(){ props.go('learn'); }],
    props.openCrash ? ['patient-crashing', 'Patient Is Crashing', 'What do you do first?', props.openCrash] : null,
    props.openTracks && typeof TRACKS !== 'undefined' && TRACKS.length ? ['topic-tracks', 'Topic Tracks', 'Know what’s next', props.openTracks] : null,
    props.openEli5 && typeof ELI5 !== 'undefined' ? ['eli5', 'Explain It Like I’m\u00a05', 'Plain words first', props.openEli5] : null,
    ['readiness-check', 'Readiness Check', last ? 'Last score ' + last.pct + '%' : 'Get your score', props.openReadiness]
  ].filter(Boolean);
  /* The search box stays in the same place on the page with and without a search word. If it moved, React would throw it away and make a
   * new one at the first letter: the cursor is lost and a phone's keyboard closes (tests/search-typing-test.py). While searching, the rest
   * of the header is only hidden (css/styles.css .searching), and the results take the place of everything below it. */
  return e('div', {className:'home' + (searching ? ' searching' : '')},
    e('header', {className:'home-head'},
      e('div', {className:'home-brand'}, topbar, e('p', {className:'home-tagline'}, 'Study smarter. Pass with joy.')),
      !d.semester && props.onSemester ? e(RnPnCard, {onSave:props.onSemester}) : null,
      e(AccountNotice),
      props.startFree ? e(StartFree, {go:props.go, startFree:props.startFree}) : null,
      typeof PremiumPacksNote !== 'undefined' ? e(PremiumPacksNote) : null,
      e(SearchBar, {query:props.search, setQuery:props.setSearch})),
    searching ? e(SearchResults, {query:props.search, openCards:props.openCards, openCase:props.openCase, openQuestions:props.openQuestions, openDeck:props.openDeck, openCourse:props.openCourse})
    : e(React.Fragment, null,
    e('section', {className:'shift', 'aria-labelledby':'shift-h'},
      e('div', {className:'stack', style:{gap:'4px'}},
        e('span', {className:'eyebrow'}, 'Today’s study shift'),
        e('h1', {id:'shift-h'}, d.streakLast === today() ? 'Nice work today.' : 'Ready when you are.'),
        e('p', null, cheer)),
      e('div', {className:'shift-grid num'},
        e('div', {className:'shift-cell'}, e('b', null, known.known + '/' + known.total), e('span', null, 'cards known')),
        e('div', {className:'shift-cell'}, e('b', null, answered ? pct(correct, answered) + '%' : '–'), e('span', null, 'quiz accuracy')),
        e('div', {className:'shift-cell'}, e('b', null, String(streak)), e('span', null, 'day streak'))),
      e(ShiftGoal, {data:d}),
      typeof ShiftPlan !== 'undefined' ? e(ShiftPlan, {data:d, openPlan:props.onPlanner}) : null,
      e(ShiftButton, {data:d, onStart:props.startPlanItem, openPlan:props.onPlanner})),
    props.onQotd && typeof QotdCard !== 'undefined' ? e(QotdCard, {data:d, onAnswer:props.onQotd}) : null,
    e(DailyReviewCard, {data:d, onStart:props.startReview, home:true}),
    e(PilesLine, {data:d, onOpen:props.openPiles}),
    e('section', {className:'quick-start', 'aria-labelledby':'qs-h'},
      e('h2', {id:'qs-h', className:'home-h'}, 'Quick start'),
      e('div', {className:'tool-grid'}, quick.map(function(t){
        return e('button', {key:t[1], className:'tool', onClick:t[3]},
          e(Icon3, {name:t[0]}),
          e('span', {className:'tool-text'}, e('b', null, t[1]), e('span', {className:'small muted'}, t[2])));
      }))),
    e('p', {className:'home-note'}, 'Every item is fact-checked against current US nursing references. Always follow your school’s teaching and your facility’s policies. All clients in RNJoy Prep are fictional; never enter real patient information.'))
  );
}

/* New students only (no program saved yet, and not skipped): RN or PN in one tap. Saved as the existing NCLEX-RN prep or NCLEX-PN
 * prep choice (js/semester.js), so PN students get the PN question set right away; the exact semester can be set any time in
 * Me › Settings. Once saved, the card never shows again. */
function RnPnCard(props){
  return e('section', {className:'panel rnpn-card', 'aria-labelledby':'rnpn-h'},
    e('h2', {id:'rnpn-h', className:'home-h'}, 'Studying for RN or PN?'),
    e('div', {className:'btn-pair'},
      e('button', {className:'btn btn-ghost', onClick:function(){ props.onSave({sem:'nclex', courses:[]}); }}, 'RN'),
      e('button', {className:'btn btn-ghost', onClick:function(){ props.onSave({sem:'pnclex', courses:[]}); }}, 'LPN / PN')),
    e('span', {className:'small muted'}, 'Change it or pick your semester any time in Me\u00a0›\u00a0Settings.'));
}

/* Today's study shift: today's goal in one line (the streak number above is the only streak on Home). */
function ShiftGoal(props){
  var d = props.data, goal = dailyGoal(d), done = Math.min(doneToday(d), goal);
  return e('div', {className:'shift-goal'},
    e('div', {className:'row between small num'}, e('span', null, 'Today’s goal'), e('span', null, done + ' / ' + goal)),
    e(Bar, {value:pct(done, goal), tone:d.streakLast === today() ? 'good' : null}),
    e('span', {className:'small', role:'status'}, goalMessage(d).replace(/\s*🎉/, '')));
}
/* Today's study shift: one main button. Starts the next item of today's plan, or opens the plan. */
function ShiftButton(props){
  var d = props.data, day = d.studyPlan ? todayPlan(d) : null;
  if (day) {
    var dd = (d.studyPlan.done || {})[day.date] || {};
    var next = day.items.filter(function(it){ return !dd[it.key]; })[0];
    if (next) return e('button', {className:'btn btn-block shift-btn', onClick:function(){ props.onStart(day.date, next); }},
      'Start: ' + next.label, e('span', {className:'sr-only'}, ', ' + next.sub));
    return e('button', {className:'btn btn-block shift-btn', onClick:props.openPlan}, day.items.length ? '✓ Today’s plan is done · See plan' : 'See my plan');
  }
  return e('button', {className:'btn btn-block shift-btn', onClick:props.openPlan}, d.studyPlan ? 'Open my study plan' : 'Plan today’s study');
}

/* On top of Home right after "Skip for now: explore free" on the sign-up form (js/account.js): where to start without an account. */
function StartFree(props){
  var sf = props.startFree;
  function open(s){ sf.close(); props.go(s); }
  useEffect(function(){ var h = document.getElementById('sf-h'); if (h) h.focus(); }, []);
  return e('section', {className:'panel start-free', 'aria-labelledby':'sf-h'},
    e('button', {type:'button', className:'install-x sf-x', 'aria-label':'Close', onClick:sf.close}, '✕'),
    e('h2', {id:'sf-h', tabIndex:-1}, 'You’re in. Start free:'),
    e('button', {className:'btn btn-primary btn-block', onClick:function(){ sf.close(); sf.quiz(); }}, 'Try 10 free questions'),
    e('div', {className:'btn-pair'},
      e('button', {className:'btn btn-ghost', onClick:function(){ open('simulate'); }}, 'Simulate'),
      e('button', {className:'btn btn-ghost', onClick:function(){ open('cheats'); }}, 'Cheat sheets')),
    e('p', {className:'small muted'}, 'Your progress is saved in this browser. You can create a free account any time in Me.'));
}

/* Streak and daily goal. A streak day counts once the daily goal (cards or questions) is met. Kind words only: a missed day
 * just starts a fresh streak, with no guilt. */
function goalMessage(d){
  var goal = dailyGoal(d), done = doneToday(d), streak = currentStreak(d), left = Math.max(0, goal - done);
  if (d.streakLast === today()) return 'Goal met for today. Nice work! 🎉';
  if (done) return left + ' more ' + (left === 1 ? 'card or question' : 'cards or questions') + ' to reach today’s goal.';
  if (streak) return 'Do ' + goal + ' cards or questions today to keep your streak going.';
  if (d.streakN) return 'Welcome back! Every day is a fresh start. Do ' + goal + ' cards or questions to start a new streak.';
  return 'Do ' + goal + ' cards or questions in a day to start your streak.';
}
function GoalPicker(props){
  return e('div', {className:'seg seg-5', role:'group', 'aria-labelledby':props.labelId}, GOAL_OPTIONS.map(function(n){
    return e('button', {key:n, className:'num', 'aria-pressed':props.value === n, onClick:function(){ props.onPick(n); }}, String(n));
  }));
}
/* Messages from logging in or paying (for example “You’re logged in.” or “Thank you! Your payment went through.”), shown on Home
 * until the student closes them or leaves Home. */
function AccountNotice(){
  var st = useAccount(), n = st.notice;
  useEffect(function(){ return function(){ Account.clearNotice(); }; }, []);
  if (!n) return null;
  return e('div', {className:'verdict home-notice ' + (n.bad ? 'bad' : 'good'), role:n.bad ? 'alert' : 'status'},
    e('span', null, n.text),
    e('button', {type:'button', className:'home-notice-x', 'aria-label':'Close message', onClick:function(){ Account.clearNotice(); }}, '✕'));
}
