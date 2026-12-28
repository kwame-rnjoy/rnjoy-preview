/* RNJoy Prep: Me tab: your progress, plans, saved items, career and wellbeing tools. */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26000); }, 1000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

/* ================= ME ================= */
/* The first thing on Me while signed out. Its Sign in button is the only coral one on the screen. */
function SignInCard(props){
  useEffect(function(){ formCount('me_card_shown' + (IN_APP ? '_inapp' : '')); }, []);   /* anonymous, once per browser tab (js/account.js) */
  return e('section', {className:'panel signin-card', 'aria-labelledby':'signin-h'},
    e('h2', {id:'signin-h'}, 'Save your progress'),
    e('p', null, 'Sign in or create a free account to keep your progress on any device.'),
    e('button', {className:'btn btn-primary btn-main btn-block', onClick:function(){ countWhere('me_card_signin'); props.open('login'); }}, 'Sign in'),
    e('button', {className:'link-btn', onClick:function(){ countWhere('me_card_signup'); props.open('signup'); }}, 'Create free account'));
}
function MeHome(props){
  var d = props.data;
  var m = Object.keys(d.mastered).length;
  var answered = 0, correct = 0;
  Object.keys(d.topicStats).forEach(function(k){ answered += d.topicStats[k].a; correct += d.topicStats[k].c; });
  var nFav = favCount(d.favs), nBadges = Object.keys(d.badges || {}).length, up = upcomingExams(d);
  var top = topMistake(d.mistakes || []), nWeak = weakSpotTopics(d, 4).length;
  var acct = useAccount();
  return e(React.Fragment, null,
    e(Heading, {eyebrow:'Me', title:'Your study space', sub:acct.session ? 'Your progress, exam plans, saved items and career tools. Saved in this browser and synced to your account.' : 'Your progress, exam plans, saved items and career tools. Everything is saved in this browser only.'}),
    !acct.session && Account.configured() ? e(SignInCard, {open:props.openAccount}) : null,
    e('button', {className:'me-summary', onClick:function(){ props.go('progress'); }},
      e('span', {className:'stats num'},
        e('span', {className:'stat'}, e('b', null, String(m)), e('span', null, 'cards known')),
        e('span', {className:'stat'}, e('b', null, answered ? pct(correct, answered) + '%' : '–'), e('span', null, 'quiz accuracy')),
        e('span', {className:'stat'}, e('b', null, String(currentStreak(d))), e('span', null, 'day streak')),
        e('span', {className:'stat'}, e('b', null, String(nBadges)), e('span', null, 'badges earned'))),
      e('span', {className:'small me-more'}, 'See your progress and badges ›')),
    props.onBoost && typeof BoostButton !== 'undefined' ? e(BoostButton, {boost:d.boost, onSeen:props.onBoost}) : null,
    typeof ExamCountdown !== 'undefined' ? e(ExamCountdown, {data:d, open:props.openPlan}) : null,
    typeof InstallTip !== 'undefined' ? e(InstallTip) : null,
    e('div', {className:'hub-list'},
      e(HubCard, {icon:e(NavIcon, {name:'me'}), title:acct.session ? 'Account' : 'Sign up or log in', sub:accountSummary(acct), onClick:function(){ props.go('account'); }}),
      e(InstallRow, {openAbout:function(){ props.go('about'); }}),
      e(HubCard, {icon:e(NavIcon, {name:'plan'}), title:'My Study Plan', sub:up.length ? up.length + (up.length === 1 ? ' upcoming exam' : ' upcoming exams') + ' and your daily plan' : d.studyPlan ? 'Your daily plan' : 'Add exam dates, get a daily plan', onClick:props.openPlan}),
      e(HubCard, {icon:e(NavIcon, {name:'coach'}), title:'Mistake Coach', locked:featureLocked('coach'), sub:top ? 'Most common: ' + MISTAKE_BY[top].name.toLowerCase() : 'See why you miss questions', onClick:function(){ props.go('coach'); }}),
      e(HubCard, {icon:e(NavIcon, {name:'star'}), title:'Favorites', sub:nFav ? nFav + ' saved ' + (nFav === 1 ? 'item' : 'items') : 'Star items to find them here', onClick:function(){ props.go('favorites'); }}),
      e(HubCard, {icon:e(NavIcon, {name:'career'}), title:'Career', locked:featureLocked('career'), sub:'Job plan, interviews, resume, license', onClick:props.openCareer}),
      e(HubCard, {icon:e(NavIcon, {name:'grow'}), title:'Grow', locked:featureLocked('grow'), sub:'Family quiz and calm breathing', onClick:function(){ props.go('grow'); }}),
      e(HubCard, {icon:e(NavIcon, {name:'backup'}), title:'Back up your progress', sub:'Export or import your progress', onClick:function(){ props.go('backup'); }}),
      e(HubCard, {icon:e(NavIcon, {name:'flag'}), title:'My reports', sub:(d.reports || []).length ? (d.reports || []).length + ' problem' + ((d.reports || []).length === 1 ? '' : 's') + ' you reported' : 'Problems you’ve reported', onClick:function(){ props.go('reports'); }}),
      props.openTour && typeof AppTour !== 'undefined' ? e(HubCard, {icon:e(NavIcon, {name:'tour'}), title:'Show app tour', sub:'A quick look around the app', onClick:props.openTour}) : null,
      e(HubCard, {icon:e(NavIcon, {name:'info'}), title:'About RNJoy Prep', sub:'Study notice, privacy and install help', onClick:function(){ props.go('about'); }})),
    e('div', {className:'panel'}, e('h2', {style:{margin:0}}, 'Settings'),
      e('div', {className:'stack', style:{gap:'8px'}},
        e('b', {id:'theme-label'}, 'Appearance'),
        e('div', {className:'seg', role:'group', 'aria-labelledby':'theme-label'}, [['light', '☀︎', 'Light'], ['dark', '☾', 'Dark'], ['auto', '◐', 'Auto']].map(function(o){
          var on = (d.theme || 'auto') === o[0];
          return e('button', {key:o[0], 'aria-pressed':on, onClick:function(){ props.setTheme(o[0]); }}, e('span', {'aria-hidden':'true'}, o[1]), o[2]);
        })),
        e('span', {className:'small muted'}, 'Auto follows your device’s light or dark setting.')),
      e('div', {className:'stack', style:{gap:'8px'}},
        e('b', {id:'goal-label'}, 'Daily goal'),
        e(GoalPicker, {labelId:'goal-label', value:dailyGoal(d), onPick:props.setGoal}),
        e('span', {className:'small muted'}, 'Cards or questions a day. Meeting it adds a day to your streak.')),
      typeof ReminderSetting !== 'undefined' ? e(ReminderSetting) : null,
      typeof VoiceSetting !== 'undefined' ? e(VoiceSetting) : null,
      typeof SyncSetting !== 'undefined' ? e(SyncSetting, {openAccount:props.openAccount}) : null,
      typeof YourDevices !== 'undefined' ? e(YourDevices) : null,
      e('div', {className:'stack', style:{gap:'8px'}},
        e('b', {id:'newcards-label'}, 'New cards a day in Daily review'),
        e('div', {className:'seg seg-5', role:'group', 'aria-labelledby':'newcards-label'}, NEW_PER_DAY.map(function(n){
          var on = newPerDay(d) === n;
          return e('button', {key:n, className:'num', 'aria-pressed':on, onClick:function(){ props.setNewPerDay(n); }}, String(n));
        })),
        e('span', {className:'small muted'}, 'Cards due for review always show. This only limits brand-new cards.')),
      props.setSemester && typeof SemesterSetting !== 'undefined' ? e(SemesterSetting, {data:d, onSave:props.setSemester}) : null,
      e(CoachToggle, {on:!d.coachOff, setOn:props.setCoachOn}),
      typeof ResetRow !== 'undefined' ? e(ResetRow, {go:props.go}) : null,
      e(AppVersion)),
    e('p', {className:'note'}, 'Every item is fact-checked against current US nursing references. Always follow your school’s teaching and your facility’s policies. All clients in RNJoy Prep are fictional; never enter real patient information.'));
}

/* Me › Settings: which version this device is running (the CACHE name in sw.js), so it's easy to check an update arrived.
 * "Installed" is the saved offline copy on this device; "newest" is what the server has now (online only). */
function cacheNum(name){ var m = /v(\d+)$/.exec(name || ''); return m ? +m[1] : 0; }
function AppVersion(){
  var st = useState(null); var v = st[0], setV = st[1];
  useEffect(function(){
    var alive = true;
    var mine = window.caches && caches.keys ? caches.keys().then(function(keys){
      keys = keys.filter(function(k){ return /^rnjoy-prep-v\d+$/.test(k); }).sort(function(a, b){ return cacheNum(a) - cacheNum(b); });
      return keys[keys.length - 1] || null;
    }).catch(function(){ return null; }) : Promise.resolve(null);
    var newest = fetch('sw.js', {cache:'no-cache'}).then(function(r){ return r.ok ? r.text() : ''; }).then(function(t){ var m = /var CACHE = '([^']+)'/.exec(t); return m ? m[1] : null; }).catch(function(){ return null; });
    Promise.all([mine, newest]).then(function(r){ if (alive) setV({mine:r[0], newest:r[1]}); });
    return function(){ alive = false; };
  }, []);
  var text = !v ? 'checking…' : v.mine || v.newest || 'unknown';
  var behind = v && v.mine && v.newest && cacheNum(v.newest) > cacheNum(v.mine);
  return e('div', {className:'stack app-version', style:{gap:'2px'}},
    e('span', {className:'small muted'}, 'Version: ', e('b', {className:'num'}, text), v && !v.mine && v.newest ? ' (not saved for offline yet)' : ''),
    behind ? e('span', {className:'small'}, 'A newer version (' + v.newest + ') is ready. Close the app completely and open it again to update.') : null);
}
