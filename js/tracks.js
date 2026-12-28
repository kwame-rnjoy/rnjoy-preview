/* RNJoy Prep: Topic Tracks. A guided 5-step path through one big topic, so students always know what to study next.
 * Every track links existing, already-checked items by id (data/tracks.js). The only new writing is the short “Don’t fall for this” traps.
 * Progress is saved in the student’s data as d.tracks[trackId][stepKey] = the day the step was done (so it’s in Export/Import).
 * Free plan: the first track (Heart Failure) is free, and the items it links open from inside the track (the daily question limit still applies).
 * The other tracks are Premium. */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26000); }, 1000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

var TRACKS = RNJOY.TRACKS || [];
var TRACK_BY = {};
TRACKS.forEach(function(t, i){ t.n = i; TRACK_BY[t.id] = t; });
var TRACK_STEPS = [
  {k:'how', name:'How it works', sub:'The big idea in plain words, then the deep dive'},
  {k:'signs', name:'Signs and symptoms', sub:'Flashcards on how it shows up'},
  {k:'meds', name:'Meds', sub:'Flashcards on the medicines'},
  {k:'traps', name:'Emergencies and NCLEX traps', sub:'Don’t fall for these'},
  {k:'final', name:'Final test', sub:'Questions on the whole topic'}
];
var TRACK_FREE = 1;   /* the first track is free */
function trackFree(t){ return isPremium() || !!(t && t.n < TRACK_FREE); }
function trackPass(t){ return !isPremium() && !!(t && t.n < TRACK_FREE); }   /* the free track opens its linked Premium items */
function trackProg(d, id){ return ((d && d.tracks) || {})[id] || {}; }
function trackCount(d, id){ var p = trackProg(d, id); return TRACK_STEPS.filter(function(s){ return p[s.k]; }).length; }
function trackComplete(d, id){ return trackCount(d, id) === TRACK_STEPS.length; }
function trackNext(d, id){ var p = trackProg(d, id); for (var i = 0; i < TRACK_STEPS.length; i++) if (!p[TRACK_STEPS[i].k]) return i; return -1; }
/* the track to suggest: the one started most recently and not finished, or null */
function trackCurrent(d){
  var best = null, when = '';
  TRACKS.forEach(function(t){
    var p = trackProg(d, t.id), n = trackCount(d, t.id);
    if (!n || n === TRACK_STEPS.length) return;
    var last = Object.keys(p).map(function(k){ return String(p[k]); }).sort().pop() || '';
    if (!best || last > when) { best = t; when = last; }
  });
  return best;
}
/* Saved progress: only known tracks and steps, each with a date string. */
function cleanTracks(s){
  var out = {};
  if (!s || typeof s !== 'object' || Array.isArray(s)) return out;
  Object.keys(s).forEach(function(id){
    var p = s[id];
    if (!p || typeof p !== 'object' || Array.isArray(p)) return;
    var q = {};
    TRACK_STEPS.forEach(function(st){ if (typeof p[st.k] === 'string' && p[st.k]) q[st.k] = p[st.k]; });
    if (Object.keys(q).length) out[id] = q;
  });
  return out;
}

PREMIUM_FEATURES.tracksAll = {name:'Every Topic Track', what:'All ' + TRACKS.length + ' guided tracks: how it works, signs, meds, NCLEX traps and a final test for each big topic.'};

/* One badge per finished track. */
var TRACK_TONES = ['coral', 'teal', 'blue', 'gold', 'violet'];
TRACKS.forEach(function(t, i){
  var b = {id:'track-' + t.id, name:t.badge, icon:t.icon, tone:TRACK_TONES[i % TRACK_TONES.length], desc:'Finished all 5 steps of the ' + t.title + ' Topic Track.',
    test:function(d){ return trackComplete(d, t.id); }, hint:function(d){ return trackCount(d, t.id) + '/5 steps of the ' + t.title + ' track'; }};
  BADGES.push(b); BADGE_BY[b.id] = b;
});

function trackLocked(t, ctx){ ctx.showLocked('tracksAll', 'tracks', 'This track is Premium', 'On the Free plan the ' + TRACKS[0].title + ' track is yours, with every step. Premium unlocks all ' + TRACKS.length + ' tracks.'); }

/* Home: a small card. */
function TrackTile(props){
  var cur = trackCurrent(props.data);
  var n = cur ? trackCount(props.data, cur.id) : 0;
  return e('button', {className:'arcade-entry track-tile', onClick:props.onClick},
    e('span', {className:'arcade-icon', 'aria-hidden':'true'}, '🧭'),
    e('span', {className:'grow-text'},
      e('b', null, 'Topic Tracks'),
      cur ? e('span', {className:'small muted'}, 'Continue ' + cur.title + ': step ' + (n + 1) + ' of 5') : e('span', {className:'small muted'}, TRACKS.length + ' guided tracks, 5 steps each, so you always know what to study next' + (isPremium() ? '' : '. ' + TRACKS[0].title + ' is free.')),
      cur ? e(Bar, {value:pct(n, 5)}) : null),
    e('span', {className:'chev', 'aria-hidden':'true'}, '›'));
}

function TrackRow(props){
  var ctx = React.useContext(PlanCtx);
  var t = props.track, n = trackCount(props.data, t.id), free = trackFree(t), done = n === TRACK_STEPS.length;
  return e('button', {className:'li track-row', onClick:function(){ if (free) props.open(t.id); else trackLocked(t, ctx); }, 'aria-label':t.title + ', ' + n + ' of 5 steps' + (done ? ', complete' : '') + (free ? '' : ', Premium')},
    e('span', {className:'track-ic', 'aria-hidden':'true'}, e(NavIcon, {name:'tracks'})),
    e('span', {className:'grow'},
      e('span', {className:'row between'}, e('b', null, t.title, ' ', lockMark(!free)), e('span', {className:'small muted num'}, done ? '✓ Done' : n + '/5')),
      e('span', {className:'small muted'}, t.sub),
      e(Bar, {value:pct(n, 5), tone:done ? 'good' : null})));
}

/* Study tab: its own section, the 3 most relevant tracks and a link to all of them. */
function TracksSection(props){
  var d = props.data, cur = trackCurrent(d);
  var order = TRACKS.slice().sort(function(a, b){
    function rank(t){ return t === cur ? 0 : trackComplete(d, t.id) ? 3 : trackCount(d, t.id) ? 1 : trackFree(t) ? 1.5 : 2; }
    /* Pick your semester: among the rest, tracks from the student's courses (or NCLEX test plan order) come first */
    function sem(t){ return typeof semRank === 'function' && semNow ? semRank(trackCourses(t)) : 0; }
    function r2(t){ var r = rank(t); return r >= 1.5 && r < 3 ? 1.5 : r; }
    if (typeof semNow !== 'undefined' && semNow) return r2(a) - r2(b) || sem(a) - sem(b) || rank(a) - rank(b) || a.n - b.n;
    return rank(a) - rank(b) || a.n - b.n;
  }).slice(0, 3);
  return e('section', {className:'stack track-section', 'aria-labelledby':'tracks-h'},
    e('div', {className:'row between'},
      e('span', null, e('h2', {id:'tracks-h'}, 'Topic Tracks'), e('span', {className:'small muted'}, 'A guided 5-step path through one big topic')),
      e('button', {className:'view-all', onClick:props.openAll}, 'All ' + TRACKS.length + ' ›')),
    e('div', {className:'list'}, order.map(function(t){ return e(TrackRow, {key:t.id, track:t, data:d, open:props.open}); })));
}

function TracksHome(props){
  var d = props.data;
  var done = TRACKS.filter(function(t){ return trackComplete(d, t.id); }).length;
  return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ props.go(props.back); }, label:props.back === 'home' ? 'Home' : 'Study'}),
    e(Heading, {eyebrow:'Study', title:'Topic Tracks', sub:'Pick a big topic and follow the 5 steps: how it works, signs and symptoms, meds, NCLEX traps, then a final test. Finish a track to earn its badge.'}),
    isPremium() ? null : e('p', {className:'small muted lock-note'}, e(LockIcon), ' Free plan: the ' + TRACKS[0].title + ' track is yours, with every step. Premium unlocks all ' + TRACKS.length + '.'),
    e('p', {className:'small muted num'}, done + ' of ' + TRACKS.length + ' tracks finished'),
    trackLists(d, props.open));
}
/* All tracks, with Pick your semester's order: the student's courses first under their own label, or NCLEX test plan order. */
function trackLists(d, open){
  function list(ts){ return e('div', {className:'list'}, ts.map(function(t){ return e(TrackRow, {key:t.id, track:t, data:d, open:open}); })); }
  if (typeof semNow === 'undefined' || !semNow) return list(TRACKS);
  var sorted = semSort(TRACKS, trackCourses);
  if (semNclex()) return e(React.Fragment, null, e(SemLabel, null, semOrderLabel()), list(sorted));
  var mine = sorted.filter(function(t){ return semMine(trackCourses(t)); }), rest = sorted.filter(function(t){ return !semMine(trackCourses(t)); });
  return e(React.Fragment, null,
    mine.length ? e(SemLabel, null, 'Your courses') : null, mine.length ? list(mine) : null,
    rest.length ? e(SemLabel, null, mine.length ? 'All other tracks' : 'All tracks') : null, rest.length ? list(rest) : null);
}

function TrackScreen(props){
  var ctx = React.useContext(PlanCtx);
  var t = TRACK_BY[props.id], d = props.data;
  var p = trackProg(d, t.id), n = trackCount(d, t.id), next = trackNext(d, t.id), done = n === TRACK_STEPS.length;
  var pass = trackPass(t);
  useEffect(function(){ window.scrollTo(0, 0); }, [props.id]);
  if (!trackFree(t)) return e(React.Fragment, null,
    e(BackBtn, {onClick:props.onBack, label:'Topic Tracks'}),
    e(Heading, {eyebrow:'Topic Track · Premium', title:t.title, sub:t.sub}),
    e(UpgradeCard, {title:'Unlock all ' + TRACKS.length + ' Topic Tracks'}));
  var eli5 = (t.eli5 || []).filter(function(id){ return ELI5_BY[id]; });
  var dives = (t.dives || []).filter(function(id){ return DIVE[id]; });
  var signs = (t.signs || []).filter(function(id){ return favItem('card', id); });
  var meds = (t.meds || []).filter(function(id){ return favItem('card', id); });
  var final = (t.final || []).filter(function(id){ return favItem('question', id); });
  var crash = t.crash && typeof CRASH_BY !== 'undefined' && CRASH_BY[t.crash] ? CRASH_BY[t.crash] : null;
  function stepBtn(s){
    var on = !!p[s.k];
    return e('button', {className:'chip track-check' + (on ? ' on' : ''), 'aria-pressed':on, onClick:function(){ props.onStep(t.id, s.k, !on); }}, on ? '✓ Done' : 'Mark as done');
  }
  function body(s){
    if (s.k === 'how') return e('div', {className:'stack', style:{gap:'8px'}},
      eli5.map(function(id){ return e('button', {key:id, className:'btn btn-ghost btn-block', onClick:function(){ props.openSub({type:'eli5', id:id}); }}, '💡 Explain It: ' + ELI5_BY[id].title); }),
      dives.map(function(id){ return e('button', {key:id, className:'btn btn-ghost btn-block', onClick:function(){ props.openSub({type:'dive', id:id}); }}, '🔍 Deep dive: ' + DIVE[id].title); }));
    if (s.k === 'signs' || s.k === 'meds') {
      var ids = s.k === 'signs' ? signs : meds;
      return e('button', {className:'btn btn-ghost btn-block', onClick:function(){ props.openSub({type:'cards', ids:ids, step:s.k}); }}, '📇 Study ' + ids.length + ' flashcards');
    }
    if (s.k === 'traps') return e('ul', {className:'track-traps'}, (t.traps || []).map(function(x, i){
      return e('li', {key:i}, e('p', {className:'track-trap'}, e('b', null, 'Don’t fall for this: '), x.trap), e('p', null, x.truth));
    }));
    return e('div', {className:'stack', style:{gap:'8px'}},
      e('button', {className:'btn btn-primary btn-block', onClick:function(){ props.startQuiz('track', final.slice(), 'Track · ' + t.title, null, {track:t.id, pass:pass}); }}, '✎ Take the ' + final.length + '-question test'),
      crash ? e('button', {className:'btn btn-ghost btn-block', onClick:function(){ props.openCrash(crash.n, pass); }}, '🚨 Bonus: Your Patient Is Crashing #' + crash.n) : null,
      e('p', {className:'small muted', style:{margin:0}}, 'Finishing the test checks this step off.'));
  }
  return e(React.Fragment, null,
    e(BackBtn, {onClick:props.onBack, label:props.backLabel}),
    e(Heading, {eyebrow:'Topic Track', title:t.icon + ' ' + t.title, sub:t.sub}),
    e('div', {className:'panel stack track-progress'},
      e('div', {className:'row between'}, e('b', null, done ? 'Track complete' : next === 0 ? 'Start with step 1' : 'Up next: step ' + (next + 1)), e('span', {className:'small muted num'}, n + ' of 5 steps')),
      e(Bar, {value:pct(n, 5), tone:done ? 'good' : null}),
      done && BADGE_BY['track-' + t.id] ? e('div', {className:'row track-badge'}, e(Medal, {badge:BADGE_BY['track-' + t.id]}), e('span', null, e('b', null, t.badge), e('span', {className:'small muted', style:{display:'block'}}, 'Badge earned. It’s in Me · Badges.'))) : null),
    TRACK_STEPS.map(function(s, i){
      var on = !!p[s.k];
      return e('section', {key:s.k, className:'panel stack track-step' + (on ? ' done' : '') + (i === next ? ' next' : '')},
        e('div', {className:'row track-step-head'},
          e('span', {className:'track-num num', 'aria-hidden':'true'}, on ? '✓' : String(i + 1)),
          e('span', {className:'grow'}, e('h2', null, s.name), e('span', {className:'small muted'}, i === next ? 'Up next · ' + s.sub : s.sub)),
          stepBtn(s)),
        body(s));
    }),
    pass ? e('p', {className:'small muted lock-note'}, e(LockIcon), ' Free plan: everything in this track is open to you. Practice questions count toward your ' + FREE.questionsPerDay + ' a day.') : null,
    e(ReportLink, {kind:'track', id:t.id, title:t.title}),
    e('p', {className:'note'}, 'Every step uses the app’s checked flashcards, questions and lessons. For study purposes only. All clients are fictional.'));
}
REPORT_KIND.track = 'Topic Track';

/* The whole Topic Tracks screen: the list, one track, or an item opened from a track (Explain It, a deep dive or flashcards). */
function TracksScreen(props){
  var v = props.view, t = v.id ? TRACK_BY[v.id] : null;
  function setV(x){ props.setView(function(old){ return Object.assign({}, old, x, {run:old.run + 1}); }); }
  function back(){ if (v.listed) setV({id:null, sub:null}); else props.go(v.back); }
  if (!t) return e(TracksHome, {data:props.data, go:props.go, back:v.back, open:function(id){ setV({id:id, sub:null, listed:true}); }});
  var pass = trackPass(t);
  var toTrack = function(){ setV({sub:null}); };
  var sub = v.sub;
  /* practice launched from inside a track comes back to the track */
  function practice(kind, ids, label){ props.startQuiz('track', ids, label, null, {track:t.id, pass:pass, practice:true}); }
  function cards(ids){ setV({sub:{type:'cards', ids:ids}}); }
  if (sub && sub.type === 'eli5' && ELI5_BY[sub.id]) return e(Eli5Topic, {key:'tr-e5-' + sub.id + v.run, id:sub.id, open:props.openEli5Topic, startQuiz:practice, openCards:cards,
    openDive:function(id){ setV({sub:{type:'dive', id:id}}); }, onExit:toTrack, backLabel:'Topic Track'});
  if (sub && sub.type === 'dive' && DIVE[sub.id]) return e(DeepDiveScreen, {key:'tr-dd-' + sub.id + v.run, id:sub.id, data:props.data, startQuiz:practice, openCards:cards,
    openLesson:props.openLesson, backLabel:'Topic Track', onExit:toTrack});
  if (sub && sub.type === 'cards') return e(Flashcards, {key:'tr-fc-' + v.run, deckId:'item', allFree:pass, cards:sub.ids.map(function(id){ return favItem('card', id); }).filter(Boolean),
    title:t.title + (sub.step ? ' · ' + (sub.step === 'signs' ? 'Signs and symptoms' : 'Meds') : ''), backLabel:'Topic Track', doneLabel:sub.step ? 'Check off this step' : 'Back to the track',
    onExit:toTrack, onDone:function(){ if (sub.step) props.onStep(t.id, sub.step, true); toTrack(); }, onGot:props.onGot, onReview:props.onReview, onRate:props.onRate, srs:props.data.srs});
  return e(TrackScreen, {key:'tr-' + t.id, id:t.id, data:props.data, onBack:back, backLabel:v.listed ? 'Topic Tracks' : v.back === 'home' ? 'Home' : v.back === 'pxexam' ? 'Practice NCLEX' : 'Study',
    openSub:function(s){ setV({sub:s}); }, onStep:props.onStep, startQuiz:props.startQuiz, openCrash:props.openCrash});
}
