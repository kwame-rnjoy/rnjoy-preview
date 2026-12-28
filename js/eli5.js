/* RNJoy Prep: Explain It Like I’m 5. Hard nursing concepts in plain everyday words, then in nurse words, with NCLEX points
 * and links to the app’s related flashcards, questions and deep dive. Content: data/eli5.js.
 * Free plan: the first ELI5_FREE topics (in the order of data/eli5.js), plus every Foundations topic (course FREE.course in
 * js/plan.js), because all of Foundations is free; the rest use the Premium lock.
 * At the bottom of the list, signed-in students can ask for a new topic (Account.requestTopic, stored in Supabase). */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26000); }, 1000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

var ELI5 = RNJOY.ELI5 || [];
var ELI5_BY = {}; ELI5.forEach(function(t, i){ t.n = i; ELI5_BY[t.id] = t; });
var ELI5_FREE = 5;
var ELI5_MAX_REQUEST = 200;
function eli5OnFree(t){ return !!(t && (t.n < ELI5_FREE || t.course === FREE.course)); }   /* open on the Free plan */
function eli5Free(t){ return isPremium() || eli5OnFree(t); }
var ELI5_FREE_N = ELI5.filter(eli5OnFree).length;   /* how many topics the Free plan opens */
/* Topics in the full format (added or deepened November 18, 2026) also have: see (What you’ll see), does (What the nurse does),
 * mixup (Don’t mix it up: {title, a:[name, text], b:[name, text], tip}), clues (NCLEX clue words) and practice (3–4 question ids,
 * shown on the topic page with why every option is right or wrong). */
function e5Full(t){ return !!(t && (t.see || []).length); }
var E5_Q = {}; (RNJOY.QUESTIONS || []).forEach(function(q){ E5_Q[q.id] = q; });
/* the Free plan sentence used on the locked screens: "The first 5 Explain It topics, plus all 13 Foundations topics, are free." */
function eli5FreeText(){ var x = ELI5_FREE_N - ELI5_FREE; return 'The first ' + ELI5_FREE + ' Explain It topics' + (x > 0 ? ', plus all ' + x + ' Foundations topic' + (x === 1 ? '' : 's') + ',' : '') + ' are free.'; }
REPORT_KIND.eli5 = 'Explain It topic';
PREMIUM_FEATURES.eli5All = {name:'Explain It Like I’m 5', what:'All ' + ELI5.length + ' hard topics in plain, everyday words.'};

/* Home and Study: the way in. */
function Eli5Tile(props){
  return e('button', {className:'arcade-entry', onClick:props.onClick},
    e(Icon3, {name:'eli5'}),
    e('span', {className:'grow-text'}, e('b', null, 'Explain It Like I’m\u00a05'),
      e('span', {className:'small muted'}, ELI5.length + ' hard topics in plain words' + (isPremium() ? '' : ' · ' + ELI5_FREE_N + ' free'))),
    e('span', {className:'chev', 'aria-hidden':'true'}, '›'));
}

function eli5Locked(t, ctx){
  ctx.showLocked('eli5All', 'eli5', 'This topic is Premium', eli5FreeText() + ' Premium unlocks all ' + ELI5.length + ', plus every course, card and question.');
}

/* The list: every topic, grouped by course, with the request box at the bottom. */
function Eli5Home(props){
  var ctx = React.useContext(PlanCtx);
  var fs = useNavState('eli5.filter', '', {quiet:true}); var filter = fs[0], setFilter = fs[1];
  var f = filter.trim().toLowerCase();
  /* courses in the order their first topic appears in data/eli5.js, so the free topics are at the top */
  var order = []; ELI5.forEach(function(t){ if (order.indexOf(t.course) === -1 && COURSE[t.course]) order.push(t.course); });
  if (typeof semSort === 'function') order = semSort(order, function(id){ return id; });   /* Pick your semester: the student's courses first */
  var groups = order.map(function(id){
    return {c:COURSE[id], ts:ELI5.filter(function(t){ return t.course === id && (!f || (t.title + ' ' + t.big + ' ' + (t.tags || '')).toLowerCase().indexOf(f) !== -1); })};
  }).filter(function(g){ return g.ts.length; });
  return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ props.go(props.back || 'learn'); }, label:props.back === 'home' ? 'Home' : props.back === 'studyplan' ? 'Study plan' : props.back === 'mytopics' ? 'My exam topics' : 'Study'}),
    e(Heading, {eyebrow:'Study · Explain It Like I’m 5', title:'Explain It Like I’m 5', sub:'Hard nursing concepts in plain, everyday words first, then the nurse words, the NCLEX points and practice. ' + ELI5.length + ' topics.'}),
    isPremium() ? null : e('p', {className:'small muted lock-note'}, e(LockIcon), ' Free plan: ' + eli5FreeText().replace(/^The first/, 'the first').replace(' Explain It topics', ' topics') + ' Premium unlocks all ' + ELI5.length + '.'),
    e('div', {className:'search topic-filter'},
      e('label', {className:'sr-only', htmlFor:'eli5-filter'}, 'Search topics'),
      e('span', {className:'search-ic', 'aria-hidden':'true'}, e(NavIcon, {name:'search', className:'search-svg'})),
      e('input', {id:'eli5-filter', type:'search', className:'search-input', placeholder:'Search topics', autoComplete:'off', value:filter, onChange:function(ev){ setFilter(ev.target.value); }})),
    groups.length ? null : e('p', {className:'small muted'}, 'No topics match. Try a shorter word, or ask for it below.'),
    groups.map(function(g, i){
      var label = typeof semMine !== 'function' ? null : semNclex() ? (i === 0 ? semOrderLabel() : null)
        : semCourses() ? (i === 0 && semMine(g.c.id) ? 'Your courses' : !semMine(g.c.id) && (i === 0 || semMine(groups[i - 1].c.id)) ? 'All courses' : null) : null;
      return e('section', {key:g.c.id, className:'stack'},
        label ? e(SemLabel, null, label) : null,
        e('h2', null, g.c.name),
        e('div', {className:'list'}, g.ts.map(function(t){
          var free = eli5Free(t);
          return e('button', {key:t.id, className:'li', onClick:function(){ if (free) props.open(t.id); else eli5Locked(t, ctx); }, 'aria-label':t.title + (free ? '' : ', Premium')},
            e('span', {className:'grow'}, e('b', null, t.title, ' ', lockMark(!free)), e('span', {className:'small muted'}, t.big)),
            e('span', {className:'chev', 'aria-hidden':'true'}, '›'));
        })));
    }),
    e(Eli5Request),
    e('p', {className:'note'}, 'For study purposes only. Everyday comparisons simplify things; the “nurse words” section is the version to learn for exams. All clients are fictional.'));
}

/* One topic. */
/* ---------- Read aloud: the browser's own voice, the same settings as Your Patient Is Crashing (works offline) ----------
 * The speaker button turns it on or off; the choice is remembered on this device (off at first). It reads the topic top to bottom,
 * one sentence at a time, with Pause and Stop, and stops as soon as the student leaves the topic. */
var E5_VOICE_KEY = 'rnjoy.eli5.voice';
function e5VoiceOn(){ try { return localStorage.getItem(E5_VOICE_KEY) === '1'; } catch (err) { return false; } }
function e5SetVoice(on){ try { localStorage.setItem(E5_VOICE_KEY, on ? '1' : '0'); } catch (err) {} }
function e5Rate(){ return typeof CRASH_TIMING !== 'undefined' ? CRASH_TIMING.narrationRate : 0.9; }
function e5Pause(){ return typeof CRASH_TIMING !== 'undefined' ? CRASH_TIMING.narrationPause : 400; }
function e5Volume(){ try { return Math.max(0.1, CrashSound.prefs().vol / 100); } catch (err) { return 0.7; } }
/* Say symbols and units the way a nurse would read them out. */
function e5SpeakText(t){
  var s = typeof crashSpeakText === 'function' ? crashSpeakText(t) : String(t);
  return s.replace(/\b(\d{2,3})\/(\d{2,3})\b/g, '$1 over $2').replace(/(\d)\s?–\s?(\d)/g, '$1 to $2').replace(/ – /g, ', ')
    .replace(/°F/g, ' degrees Fahrenheit').replace(/°C/g, ' degrees Celsius').replace(/°/g, ' degrees')
    .replace(/mEq\/L/g, 'milliequivalents per liter').replace(/mg\/dL/g, 'milligrams per deciliter').replace(/mmHg/g, 'millimeters of mercury')
    .replace(/mL\/kg\/hour/g, 'milliliters per kilogram per hour').replace(/mL\/hour/g, 'milliliters per hour').replace(/\bmL\b/g, 'milliliters')
    .replace(/\bkg\b/g, 'kilograms').replace(/\bmg\b/g, 'milligrams').replace(/\bmcg\b/g, 'micrograms').replace(/\/mm³/g, ' per cubic millimeter')
    .replace(/₂/g, '2').replace(/₃/g, '3').replace(/⁻/g, '').replace(/×/g, ' times ').replace(/≥/g, ' at least ').replace(/≤/g, ' at most ')
    .replace(/</g, ' less than ').replace(/>/g, ' more than ').replace(/→/g, ', then ').replace(/\be\.g\./g, 'for example').replace(/\bvs\.?\b/g, 'versus')
    .replace(/[“”"]/g, '').replace(/\s{2,}/g, ' ').trim();
}
function e5Sentences(p){ return String(p).replace(/([.!?])\s+(?=[A-Z0-9“(])/g, '$1\u0001').split('\u0001').filter(function(x){ return x.trim(); }); }
/* Everything on the topic page, in reading order. pid matches the data-e5 mark on the paragraph being read. */
function e5Segments(t){
  var out = [];
  function add(pid, lead, text){ e5Sentences(text).forEach(function(x, i){ out.push({pid:pid, text:(i === 0 && lead ? lead + ' ' : '') + x}); }); }
  add('title', '', t.title + '.');
  add('big', 'The big idea.', t.big);
  t.simple.forEach(function(x, i){ add('s' + i, i === 0 ? (e5Full(t) ? 'What’s happening.' : 'The simple version.') : '', x); });
  if (t.breaks) add('breaks', 'Where the comparison breaks down.', t.breaks);
  (t.see || []).forEach(function(x, i){ add('see' + i, i === 0 ? 'What you’ll see.' : '', x); });
  (t.does || []).forEach(function(x, i){ add('do' + i, i === 0 ? 'What the nurse does.' : '', x); });
  if (t.mixup) add('mix', 'Don’t mix it up. ' + t.mixup.title + '.', t.mixup.a[0] + ': ' + t.mixup.a[1] + ' ' + t.mixup.b[0] + ': ' + t.mixup.b[1] + (t.mixup.tip ? ' ' + t.mixup.tip : ''));
  t.nurse.forEach(function(x, i){ add('n' + i, i === 0 ? 'Now in nurse words.' : '', x); });
  t.nclex.forEach(function(x, i){ add('x' + i, i === 0 ? 'Why it matters on the NCLEX.' : '', x); });
  if (t.memory) add('memory', 'Memory trick.', t.memory);
  if ((t.clues || []).length) add('clues', 'NCLEX clue words.', t.clues.join(', ') + '.');
  return out;
}
/* status: 'idle' | 'playing' | 'paused'. Pause stops the voice and remembers the sentence, because phones handle the browser's own pause badly. */
function useEli5Reader(segs){
  var st = useState({status:'idle', i:0}); var r = st[0], setR = st[1];
  var run = useRef(0), timer = useRef(null), at = useRef(0);
  function hush(){ run.current++; clearTimeout(timer.current); try { window.speechSynthesis.cancel(); } catch (err) {} }
  function speakAt(i, token, first){
    if (token !== run.current) return;
    if (i >= segs.length) { at.current = 0; setR({status:'idle', i:0}); return; }
    at.current = i; setR({status:'playing', i:i});
    var seg = segs[i], started = false;
    try {
      var u = new SpeechSynthesisUtterance(e5SpeakText(seg.text));
      u.lang = 'en-US'; u.rate = e5Rate(); u.volume = e5Volume();
      var v = audioVoice(); if (v) { u.voice = v; u.lang = v.lang; }   /* the student's chosen voice, or the most natural US English one */
      u.onstart = function(){ started = true; };
      u.onend = function(){ if (token !== run.current) return; var next = segs[i + 1]; timer.current = setTimeout(function(){ speakAt(i + 1, token); }, next && next.pid === seg.pid ? 120 : e5Pause()); };
      u.onerror = function(ev){ if (token !== run.current || ev.error === 'interrupted' || ev.error === 'canceled') return; hush(); setR({status:'paused', i:i}); };   /* blocked or no voice on this device: wait for Play instead of skipping ahead */
      window.speechSynthesis.speak(u);
      /* a phone that blocks speech not started by a tap: show Play instead of a silent "playing" */
      if (first) setTimeout(function(){ if (!started && token === run.current && !window.speechSynthesis.speaking) { hush(); setR({status:'paused', i:i}); } }, 2500);
    } catch (err) { setR({status:'idle', i:0}); }
  }
  function play(from){ hush(); var token = run.current; speakAt(from == null ? at.current : from, token, true); }
  function pause(){ hush(); setR({status:'paused', i:at.current}); }
  function stop(){ hush(); at.current = 0; setR({status:'idle', i:0}); }
  useEffect(function(){ return function(){ hush(); }; }, []);   /* leaving the topic stops the voice */
  return {status:r.status, pid:r.status === 'idle' ? null : (segs[r.i] || {}).pid, play:play, pause:pause, stop:stop};
}
function Eli5Voice(props){
  var rd = props.reader, on = props.on;
  if (!audioSupported()) return null;
  return e('div', {className:'row e5-voice', role:'group', 'aria-label':'Read aloud'},
    e('button', {className:'chip e5-voice-toggle', 'aria-pressed':on, onClick:props.onToggle}, on ? '🔊 Read aloud: on' : '🔈 Read aloud: off'),
    on ? (rd.status === 'playing'
      ? e('button', {className:'chip', onClick:rd.pause}, '⏸ Pause')
      : e('button', {className:'chip', onClick:function(){ rd.play(); }}, rd.status === 'paused' ? '▶ Resume' : '▶ Play')) : null,
    on && rd.status !== 'idle' ? e('button', {className:'chip', onClick:rd.stop}, '■ Stop') : null,
    e('span', {className:'sr-only', role:'status'}, rd.status === 'playing' ? 'Reading aloud' : rd.status === 'paused' ? 'Paused' : ''));
}

function Eli5Topic(props){
  var ctx = React.useContext(PlanCtx);
  var t = ELI5_BY[props.id];
  var course = COURSE[t.course];
  var prev = ELI5[t.n - 1], next = ELI5[t.n + 1];
  var cards = (t.cards || []).filter(function(id){ return favItem('card', id); });
  var qs = (t.questions || []).filter(function(id){ return favItem('question', id); });
  var dive = t.dive && DIVE[t.dive] ? DIVE[t.dive] : null;
  var full = e5Full(t);
  var practice = (t.practice || []).map(function(id){ return E5_Q[id]; }).filter(Boolean);
  function go(x){ if (!x) return; if (eli5Free(x)) props.open(x.id); else eli5Locked(x, ctx); }
  useEffect(function(){ window.scrollTo(0, 0); }, [props.id]);
  var segs = useMemo(function(){ return e5Segments(t); }, [props.id]);
  var reader = useEli5Reader(segs);
  var vo = useState(e5VoiceOn); var voiceOn = vo[0], setVoiceOn = vo[1];
  useEffect(function(){ if (voiceOn && audioSupported()) reader.play(0); }, []);   /* read-aloud on: start reading as the topic opens */
  useEffect(function(){   /* keep the paragraph being read in view */
    if (!reader.pid || reader.status !== 'playing') return;
    var el = document.querySelector('[data-e5="' + reader.pid + '"]');
    if (el && el.scrollIntoView) try { el.scrollIntoView({block:'nearest', behavior:'smooth'}); } catch (err) {}
  }, [reader.pid]);
  function toggleVoice(){ var on = !voiceOn; setVoiceOn(on); e5SetVoice(on); if (on) reader.play(0); else reader.stop(); }
  function mark(pid){ return {'data-e5':pid, className:reader.pid === pid ? 'e5-reading' : null}; }
  return e(React.Fragment, null,
    e(BackBtn, {onClick:props.onExit, label:props.backLabel || 'Explain It'}),
    e(Heading, {eyebrow:'Explain It Like I’m 5 · ' + (course ? course.name : ''), title:t.title, sub:null}),
    e(Eli5Voice, {on:voiceOn, reader:reader, onToggle:toggleVoice}),
    e('div', {className:'eli5-big' + (reader.pid === 'big' ? ' e5-reading' : ''), 'data-e5':'big'}, e('span', {className:'eyebrow'}, 'The big idea'), e('p', null, t.big)),
    e('section', {className:'panel stack'},
      e('h2', null, full ? 'What’s happening' : 'The simple version'),
      t.simple.map(function(p, i){ return e('p', Object.assign({key:i}, mark('s' + i)), p); }),
      t.breaks ? e('div', {className:'eli5-break' + (reader.pid === 'breaks' ? ' e5-reading' : ''), 'data-e5':'breaks'}, e('p', null, e('b', null, 'Where the comparison breaks down: '), t.breaks)) : null),
    e(TopicFig, {kind:'e', id:t.id, fig:t.fig}),   /* its own picture (data/eli5-figs.js), or the big topic's (data/topic-figs.js) */
    full ? e('section', {className:'panel stack'},
      e('h2', null, 'What you’ll see'),
      e('ul', {className:'eli5-points'}, t.see.map(function(p, i){ return e('li', Object.assign({key:i}, mark('see' + i)), p); }))) : null,
    full && (t.does || []).length ? e('section', {className:'panel stack'},
      e('h2', null, 'What the nurse does'),
      e('ul', {className:'eli5-points'}, t.does.map(function(p, i){ return e('li', Object.assign({key:i}, mark('do' + i)), p); }))) : null,
    t.mixup ? e('section', Object.assign({className:'panel stack e5-mix' + (reader.pid === 'mix' ? ' e5-reading' : '')}, {'data-e5':'mix'}),
      e('h2', null, 'Don’t mix it up'),
      e('p', {className:'small muted', style:{margin:0}}, t.mixup.title),
      e('div', {className:'e5-mix-grid'},
        [t.mixup.a, t.mixup.b].map(function(x, i){ return e('div', {key:i, className:'e5-mix-col'}, e('b', null, x[0]), e('p', null, x[1])); })),
      t.mixup.tip ? e('p', {style:{margin:0}}, e('b', null, 'How to tell: '), t.mixup.tip) : null) : null,
    e('section', {className:'panel stack'},
      e('h2', null, 'Now in nurse words'),
      t.nurse.map(function(p, i){ return e('p', Object.assign({key:i}, mark('n' + i)), p); })),
    e('section', {className:'panel stack'},
      e('h2', null, 'Why it matters on the NCLEX'),
      e('ul', {className:'eli5-points'}, t.nclex.map(function(p, i){ return e('li', Object.assign({key:i}, mark('x' + i)), p); })),
      t.memory ? e('div', {className:'dd-memory' + (reader.pid === 'memory' ? ' e5-reading' : ''), 'data-e5':'memory'}, e('p', null, e('b', null, '💡 Memory trick: '), t.memory)) : null,
      (t.clues || []).length ? e('div', Object.assign({className:'e5-clues'}, mark('clues')),
        e('b', null, '🔎 NCLEX clue words'),
        e('ul', {className:'e5-clue-list'}, t.clues.map(function(c, i){ return e('li', {key:i}, c); }))) : null),
    practice.length ? e(Eli5Practice, {key:t.id, qs:practice}) : null,
    cards.length || qs.length || dive ? e('section', {className:'stack'},
      e('h2', null, 'Practice this'),
      e('div', {className:'stack', style:{gap:'8px'}},
        qs.length ? e('button', {className:'btn btn-primary btn-block', onClick:function(){ props.startQuiz('eli5', qs.slice(), 'Explain It · ' + t.title); }}, '✎ ' + qs.length + ' related quiz questions') : null,
        cards.length ? e('button', {className:'btn btn-ghost btn-block', onClick:function(){ props.openCards(cards); }}, '📇 ' + cards.length + ' related flashcards') : null,
        dive ? e('button', {className:'btn btn-ghost btn-block', onClick:function(){ props.openDive(dive.id); }}, '🔍 Deep dive: ' + dive.title, ' ', lockMark(featureLocked('dives'))) : null)) : null,
    e('div', {className:'eli5-nav'},
      prev ? e('button', {className:'btn btn-ghost', onClick:function(){ go(prev); }, 'aria-label':'Previous topic: ' + prev.title}, '‹ ', prev.title, ' ', lockMark(!eli5Free(prev))) : null,
      next ? e('button', {className:'btn btn-ghost', onClick:function(){ go(next); }, 'aria-label':'Next topic: ' + next.title}, next.title, ' ', lockMark(!eli5Free(next)), ' ›') : null),
    e(ReportLink, {kind:'eli5', id:t.id, title:t.title}),
    e('p', {className:'note'}, 'For study purposes only. Everyday comparisons simplify things; learn the “nurse words” version for exams. All clients are fictional.'));
}

/* Check yourself: the topic's 3 practice questions, answered right on the page. Tap an option to see why every option is right or wrong.
 * The correct option is listed first in the data; options are shuffled once when the topic opens. */
function Eli5Practice(props){
  var qs = props.qs;
  var os = useState(function(){ return qs.map(function(q){ return shuffle(q.o.map(function(o, j){ return {text:o[0], why:o[1], correct:j === 0}; })); }); }); var opts = os[0];
  var ps = useState({}); var picked = ps[0], setPicked = ps[1];
  var got = qs.filter(function(q, i){ return picked[i] != null && opts[i][picked[i]].correct; }).length, done = Object.keys(picked).length;
  return e('section', {className:'panel stack e5-practice'},
    e('h2', null, 'Check yourself: ' + qs.length + ' practice questions'),
    e('p', {className:'small muted', style:{margin:0}}, 'Pick an answer to see why every option is right or wrong.'),
    qs.map(function(q, qi){
      var p = picked[qi], answered = p != null;
      return e('div', {key:q.id, className:'stack e5-pq'},
        e('p', {className:'stem'}, e('span', {className:'small muted num'}, (qi + 1) + ' of ' + qs.length + ' · '), q.q),
        e('div', {className:'opts', role:'group', 'aria-label':'Question ' + (qi + 1) + ' options'}, opts[qi].map(function(o, i){
          var cls = 'opt' + (answered ? (o.correct ? ' correct' : i === p ? ' wrong' : ' dim') : '');
          return e('button', {key:i, className:cls, disabled:answered, 'aria-pressed':i === p, onClick:function(){ var x = Object.assign({}, picked); x[qi] = i; setPicked(x); }},
            e('span', {className:'opt-top'}, e('span', {className:'letter'}, answered ? (o.correct ? '✓' : i === p ? '✕' : '·') : String.fromCharCode(65 + i)), e('span', null, o.text)),
            answered ? e('span', {className:'why'}, e('b', null, o.correct ? 'Right: ' : 'Wrong: '), o.why) : null);
        })),
        answered ? e('div', {className:'verdict ' + (opts[qi][p].correct ? 'good' : 'bad'), role:'status'}, opts[qi][p].correct ? '✓ Correct.' : '✕ Not the best answer. Read why under each option.') : null);
    }),
    done === qs.length ? e('p', {className:'small', role:'status', style:{margin:0}}, e('b', null, 'You got ' + got + ' of ' + qs.length + '.'), got === qs.length ? ' Nice work.' : ' Reread “What you’ll see” and “What the nurse does”, then try the related quiz questions below.') : null);
}

/* "What should we explain next?" Signed-in students only; the server allows 3 a day. */
function Eli5Request(){
  var ctx = React.useContext(PlanCtx), acct = useAccount(), online = useOnline();
  var ts = useState(''); var text = ts[0], setText = ts[1];
  var bs = useState(false); var busy = bs[0], setBusy = bs[1];
  var ms = useState(null); var msg = ms[0], setMsg = ms[1];
  var signedIn = !!acct.session;
  function send(ev){
    ev.preventDefault();
    var v = text.trim();
    if (!v || busy) return;
    setBusy(true); setMsg(null);
    Account.requestTopic(v).then(function(){
      setBusy(false); setText('');
      setMsg({bad:false, text:'Thanks! We’ll add the most-requested topics first.'});
    }, function(er){ setBusy(false); setMsg({bad:true, text:er.message}); });
  }
  return e('section', {className:'panel stack eli5-req'},
    e('h2', null, 'What should we explain next?'),
    signedIn
      ? e('form', {className:'stack', onSubmit:send},
          e('label', {htmlFor:'eli5-ask', className:'small muted'}, 'Name a topic you’d like explained simply (up to 3 a day).'),
          e('textarea', {id:'eli5-ask', className:'prog-input eli5-ask', rows:3, maxLength:ELI5_MAX_REQUEST, value:text, placeholder:'For example: how dialysis works', onChange:function(ev){ setText(ev.target.value.slice(0, ELI5_MAX_REQUEST)); if (msg && !msg.bad) setMsg(null); }}),
          e('div', {className:'row eli5-req-foot'},
            e('span', {className:'small muted num', 'aria-live':'polite'}, text.length + '/' + ELI5_MAX_REQUEST),
            e('button', {type:'submit', className:'btn btn-primary', disabled:busy || !online || !text.trim()}, busy ? 'Sending…' : 'Send')),
          !online ? e('div', {className:'verdict amber-v', role:'status'}, 'You’re offline. Sending a request needs the internet.') : null,
          e(Msg, {msg:msg}))
      : e(React.Fragment, null,
          e('p', {className:'small muted', style:{margin:0}}, 'Sign up or log in (it’s free) to ask for a topic.'),
          e('button', {className:'btn btn-ghost btn-block', onClick:function(){ ctx.openAccount('login'); }}, 'Log in or sign up')));
}
