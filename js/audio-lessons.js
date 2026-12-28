/* RNJoy Prep: Audio lessons: short spoken lessons (5 per course) read aloud with the browser's built-in text-to-speech,
 * with the transcript highlighted sentence by sentence and 3 quick check questions at the end.
 * Content: data/audio-lessons/<course>.js. Uses speakable(), speechChunks(), audioVoice() and the listening settings from js/audio.js. */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 25000); }, 2000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

/* ================= AUDIO LESSONS ================= */
var AUDIO_LESSONS = RNJOY.AUDIO_LESSONS || [];
var LESSON = {}; AUDIO_LESSONS.forEach(function(l){ LESSON[l.id] = l; });
var LESSON_SPEEDS = [0.75, 1, 1.25, 1.5];
var LESSON_WPM = 150;   /* words a minute at 1× (typical text-to-speech pace), for time estimates */
var LESSON_THINK = 6000;   /* thinking time after each quick check question */
var LESSON_SKIP = 15;   /* seconds for the skip back and forward buttons */

function lessonsFor(course){ return AUDIO_LESSONS.filter(function(l){ return l.course === course; }); }
function wordCount(t){ return String(t).split(/\s+/).filter(function(w){ return /[A-Za-z0-9]/.test(w); }).length; }
function lessonWords(l){ return wordCount(l.text.join(' ')); }
function lessonMins(l){ return Math.max(1, Math.round(lessonWords(l) / LESSON_WPM)); }
function splitSentences(p){ return p.replace(/([.?!][”’]?)\s+(?=[“A-Z0-9])/g, '$1\n').split('\n').map(function(s){ return s.trim(); }).filter(Boolean); }

/* The lesson as a list of segments, played one at a time: transcript sentences, then the quick check.
 * opts: each check's options, already shuffled ({text, why, correct}). */
function lessonSegments(l, opts){
  var segs = [];
  l.text.forEach(function(p, pi){ splitSentences(p).forEach(function(s){ segs.push({kind:'text', para:pi, say:s}); }); });
  segs.push({kind:'cue', say:'Quick check. Three questions. Tap your answer, or answer in your head.'});
  l.checks.forEach(function(c, k){
    segs.push({kind:'q', k:k, say:'Question ' + (k + 1) + '. ' + c.q + ' ' + opts[k].map(function(o, j){ return AUDIO_LETTERS[j] + '. ' + o.text + '.'; }).join(' ')});
    segs.push({kind:'wait', k:k});
    var r = 0; opts[k].forEach(function(o, j){ if (o.correct) r = j; });
    segs.push({kind:'a', k:k, say:'The answer is ' + AUDIO_LETTERS[r] + '. ' + opts[k][r].text + '. ' + opts[k][r].why});
  });
  return segs;
}
function segSecs(seg, rate){ return seg.kind === 'wait' ? LESSON_THINK / 1000 : wordCount(seg.say) * 60 / (LESSON_WPM * rate); }
function firstCheckSeg(segs){ for (var i = 0; i < segs.length; i++) if (segs[i].kind === 'cue') return i; return segs.length; }

/* Plays segments with speech. Pause cancels the speech and remembers the segment, so Play restarts that sentence cleanly
 * (browsers’ own speech pause and resume are unreliable). */
function LessonEngine(onChange){
  this.segs = []; this.i = 0; this.playing = false; this.rate = 1; this.token = 0; this.timer = null; this.utt = null; this.lock = null;
  this.onChange = onChange; this.onEnd = null;
}
LessonEngine.prototype.emit = function(){ this.onChange({i:this.i, playing:this.playing}); };
LessonEngine.prototype.halt = function(){
  this.token++;
  if (this.timer) { clearTimeout(this.timer); this.timer = null; }
  try { window.speechSynthesis.cancel(); } catch (err) {}
};
LessonEngine.prototype.keepAwake = AudioEngine.prototype.keepAwake;   /* keeps the screen on while playing (js/audio.js) */
LessonEngine.prototype.play = function(){ if (this.i >= this.segs.length) this.i = 0; this.playing = true; this.keepAwake(true); this.run(); };
LessonEngine.prototype.stop = function(){ this.playing = false; this.halt(); this.keepAwake(false); this.emit(); };
LessonEngine.prototype.seek = function(i){ this.halt(); this.i = Math.max(0, Math.min(this.segs.length - 1, i)); if (this.playing) this.run(); else this.emit(); };
/* Skip about 15 seconds: whole sentences, using the estimated time of each at the current speed. */
LessonEngine.prototype.skip = function(dir){
  var t = 0, j = this.i;
  if (dir > 0) { while (j < this.segs.length - 1 && t < LESSON_SKIP) { t += segSecs(this.segs[j], this.rate); j++; } }
  else { while (j > 0 && t < LESSON_SKIP) { j--; t += segSecs(this.segs[j], this.rate); } }
  this.seek(j);
};
LessonEngine.prototype.restart = function(){ if (this.playing) { this.halt(); this.run(); } };
LessonEngine.prototype.run = function(){
  var self = this, tok = ++this.token, seg = this.segs[this.i];
  if (!seg) { this.playing = false; this.keepAwake(false); this.emit(); if (this.onEnd) this.onEnd(); return; }
  this.emit();
  if (seg.kind === 'wait') { this.timer = setTimeout(function(){ if (tok === self.token) { self.i++; self.run(); } }, LESSON_THINK); return; }
  var chunks = speechChunks(seg.say), n = 0;
  function sayNext(){
    if (tok !== self.token) return;
    if (n >= chunks.length) { self.i++; self.run(); return; }
    var u = new SpeechSynthesisUtterance(chunks[n++]);
    u.rate = self.rate; u.lang = 'en-US';
    var v = audioVoice(); if (v) { u.voice = v; u.lang = v.lang; }
    u.onend = function(){ if (tok === self.token) setTimeout(sayNext, 120); };
    u.onerror = function(ev){ if (tok === self.token && ev.error !== 'interrupted' && ev.error !== 'canceled') setTimeout(sayNext, 120); };
    self.utt = u;   /* hold a reference: some browsers drop the end event otherwise */
    try { window.speechSynthesis.speak(u); } catch (err) { self.stop(); }
  }
  sayNext();
};

/* English voices the device offers (they can load a moment after the page). */
function useVoices(){
  var vs = useState(function(){ return englishVoices(); }); var voices = vs[0], setVoices = vs[1];
  useEffect(function(){
    if (!audioSupported()) return;
    function upd(){ setVoices(englishVoices()); }
    upd();
    try { window.speechSynthesis.addEventListener('voiceschanged', upd); } catch (err) {}
    return function(){ try { window.speechSynthesis.removeEventListener('voiceschanged', upd); } catch (err) {} };
  }, []);
  return voices;
}
/* US voices first, better-quality voices first, then the rest by name; novelty voices left out. */
function englishVoices(){
  try {
    return (window.speechSynthesis.getVoices() || []).filter(function(v){ return /^en/i.test(v.lang) && !VOICE_NOVELTY.test(v.name || ''); })
      .sort(function(a, b){ return (isUsVoice(b) ? 1 : 0) - (isUsVoice(a) ? 1 : 0) || voiceScore(b) - voiceScore(a) || a.name.localeCompare(b.name); });
  } catch (err) { return []; }
}
/* Me › Settings: one voice for everything read aloud, remembered (it travels with the listening settings). */
function VoiceSetting(){
  var voices = useVoices();
  var ps = useState(loadAudioPrefs); var prefs = ps[0], setPrefs = ps[1];
  if (!audioSupported()) return null;
  var best = bestVoice(voices);
  var have = !prefs.voice || voices.some(function(v){ return v.voiceURI === prefs.voice; });
  function pick(uri){ var p = Object.assign({}, loadAudioPrefs(), {voice:uri}); saveAudioPrefs(p); setPrefs(p); if (typeof Sync !== 'undefined') Sync.changed(); }
  function sample(){
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance('Hi! 500 milligrams divided by 250 milligrams equals 2 tablets.');
      u.lang = 'en-US'; u.rate = typeof e5Rate === 'function' ? e5Rate() : 1;
      var v = audioVoice(); if (v) { u.voice = v; u.lang = v.lang; }
      window.speechSynthesis.speak(u);
    } catch (err) {}
  }
  return e('div', {className:'stack', style:{gap:'8px'}},
    e('label', {htmlFor:'voice-pick'}, e('b', null, 'Voice')),
    voices.length ? e('div', {className:'row voice-row'},
      e('select', {id:'voice-pick', className:'prog-select grow', value:have ? prefs.voice : '', onChange:function(ev){ pick(ev.target.value); }},
        e('option', {value:''}, 'Best available' + (best ? ' (' + best.name + ')' : ' (device default)')),
        voices.map(function(v){ return e('option', {key:v.voiceURI, value:v.voiceURI}, v.name + (isUsVoice(v) ? '' : ' (' + v.lang + ')')); })),
      e('button', {type:'button', className:'btn btn-ghost', onClick:sample}, '▶ Try it')) : null,
    e('span', {className:'small muted'}, voices.length
      ? 'Used when Explain It, Dosage Math lessons, Audio and Your Patient Is Crashing read aloud. Read aloud stays off until you turn it on.'
      : 'This device hasn’t listed its voices yet. Read aloud will use its default voice.'));
}

/* Voice picker, shown when the device offers more than one English voice (also used in Audio Mode). */
function VoicePick(props){
  var voices = useVoices();
  if (voices.length < 2) return null;
  return e('label', {className:'chip-group'},
    e('span', {className:'eyebrow'}, 'Voice'),
    e('select', {className:'prog-select', value:props.prefs.voice, onChange:function(ev){ props.set({voice:ev.target.value}); }},
      e('option', {value:''}, 'Best available'),
      voices.map(function(v){ return e('option', {key:v.voiceURI, value:v.voiceURI}, v.name + ' (' + v.lang + ')'); })));
}
function LessonSettings(props){
  var p = props.prefs;
  return e('div', {className:'stack', style:{gap:'12px'}},
    e('div', {className:'chip-group'},
      e('span', {className:'eyebrow', id:'lesson-speed'}, 'Speed'),
      e('div', {className:'chips', role:'group', 'aria-labelledby':'lesson-speed'}, LESSON_SPEEDS.map(function(r){
        return e('button', {key:'r' + r, className:'chip', 'aria-pressed':p.lrate === r, onClick:function(){ props.set({lrate:r}); }}, r + '×');
      }))),
    e(VoicePick, {prefs:p, set:props.set}),
    e('label', {className:'check-item' + (p.lauto ? ' on' : '')},
      e('input', {type:'checkbox', checked:p.lauto, onChange:function(){ props.set({lauto:!p.lauto}); }}),
      e('span', null, e('b', null, 'Autoplay the next lesson'), e('br'), e('span', {className:'small'}, 'When a lesson ends, the next one in the course starts on its own.'))));
}

/* The list of lessons, by course. */
function LessonsHome(props){
  var d = props.data, done = d.lessons || {};
  var cs = useState(props.course || COURSES[0].id); var course = cs[0], setCourse = cs[1];
  var list = lessonsFor(course);
  var resume = lessonResume(d);
  var mins = Math.round(AUDIO_LESSONS.reduce(function(a, l){ return a + lessonWords(l); }, 0) / LESSON_WPM);
  var time = mins < 60 ? mins + ' minutes' : Math.floor(mins / 60) + (mins >= 120 ? ' hours' : ' hour') + (mins % 60 ? ' ' + mins % 60 + ' minutes' : '');
  return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ props.go(props.back || 'audio'); }, label:props.back === 'learn' ? 'Study' : props.back === 'progress' ? 'Progress' : 'Audio Mode'}),
    e(Heading, {eyebrow:'Audio Mode · Lessons', title:'Audio lessons', sub:AUDIO_LESSONS.length + ' short spoken lessons on the highest-yield NCLEX topics, 5 for each course, about ' + time + ' of listening at normal speed. Follow the transcript as it’s read, then answer 3 quick check questions.'}),
    audioSupported() ? null : e('div', {className:'verdict bad'}, 'This browser can’t read text aloud. Try a recent version of Chrome, Safari or Edge. You can still read the transcripts.'),
    resume ? e('button', {className:'arcade-entry', onClick:function(){ props.open(resume.id); }},
      e('span', {className:'arcade-icon', 'aria-hidden':'true'}, '▶'),
      e('span', {className:'grow-text'}, e('b', null, 'Continue where you stopped'), e('span', {className:'small muted'}, resume.title + ' · ' + COURSE[resume.course].name)),
      e('span', {className:'chev', 'aria-hidden':'true'}, '›')) : null,
    e('div', {className:'chips', role:'group', 'aria-label':'Course'}, COURSES.map(function(c){
      var n = lessonsFor(c.id).filter(function(l){ return done[l.id] && done[l.id].done; }).length, t = lessonsFor(c.id).length;
      return e('button', {key:c.id, className:'chip', 'aria-pressed':course === c.id, onClick:function(){ setCourse(c.id); }}, c.name + (t ? ' · ' + n + '/' + t : ''));
    })),
    list.length ? e('div', {className:'list'}, list.map(function(l, k){
      var st = done[l.id] || {};
      var started = !st.done && st.pos > 0;
      return e('button', {key:l.id, className:'li', onClick:function(){ props.open(l.id); }},
        e('span', {className:'level-badge num'}, st.done ? '✓' : k + 1),
        e('span', {className:'grow'},
          e('span', {className:'row between'}, e('b', null, l.title), e('span', {className:'small muted num'}, '~' + lessonMins(l) + ' min')),
          e('span', {className:'small muted'}, DECK[l.deck] ? DECK[l.deck].name : ''),
          st.done ? e('span', {className:'small num'}, '✓ Finished' + (st.score != null ? ' · quick check ' + st.score + '/3' : '')) : started ? e('span', {className:'small num'}, '▶ Resume where you stopped') : null));
    })) : e('p', {className:'muted'}, 'Lessons for this course are coming soon.'),
    e('p', {className:'note'}, 'Keep this screen open while you listen: most phones stop the speech when the screen locks or you switch apps. The app keeps the screen awake while a lesson plays where the browser allows it.'));
}
/* The most recent lesson started but not finished. */
function lessonResume(d){
  var st = d.lessons || {}, best = null;
  Object.keys(st).forEach(function(id){ var s = st[id]; if (LESSON[id] && !s.done && s.pos > 0 && (!best || (s.at || 0) > (st[best].at || 0))) best = id; });
  return best ? LESSON[best] : null;
}

function LessonPlayer(props){
  var l = LESSON[props.id], saved = (props.data.lessons || {})[props.id] || {};
  var ps = useState(loadAudioPrefs); var prefs = ps[0], setPrefs = ps[1];
  var opts = useState(function(){ return l.checks.map(function(c){ return shuffle(c.o.map(function(o, j){ return {text:o[0], why:o[1], correct:j === 0}; })); }); })[0];
  var segs = useMemo(function(){ return lessonSegments(l, opts); }, [l]);
  var firstCheck = firstCheckSeg(segs);
  var startAt = !saved.done && saved.pos > 0 && saved.pos < segs.length ? saved.pos : 0;
  var st = useState({i:startAt, playing:false}); var pos = st[0], setPos = st[1];
  var pk = useState({}); var picks = pk[0], setPicks = pk[1];
  var engine = useRef(null);
  if (!engine.current) { engine.current = new LessonEngine(function(v){ setPos(v); }); engine.current.segs = segs; engine.current.i = startAt; }
  var eng = engine.current;
  var nowRef = useRef(null);
  var nextL = (function(){ var ls = lessonsFor(l.course), k = ls.indexOf(l); return ls[k + 1] || null; })();
  var ok = audioSupported();

  useEffect(function(){
    if (props.autostart && ok) eng.play();
    return function(){ eng.stop(); eng.onEnd = null; };
  }, []);
  useEffect(function(){
    if (eng.rate !== prefs.lrate) { eng.rate = prefs.lrate; eng.restart(); }
    saveAudioPrefs(prefs);
  }, [prefs]);
  useEffect(function(){ eng.onEnd = function(){
    props.onPos(l.id, 0, true);
    if (prefs.lauto && nextL) setTimeout(function(){ if (eng.onEnd) props.open(nextL.id, true); }, 2500);
  }; }, [prefs.lauto, nextL]);
  useEffect(function(){   /* remember where the student is, and mark the lesson finished once the teaching part has been heard */
    if (pos.i >= firstCheck && !saved.done) props.onPos(l.id, pos.i, true);
    else if (pos.i > 0 && pos.i < segs.length) props.onPos(l.id, pos.i, false);
    if (nowRef.current && pos.playing) { try { nowRef.current.scrollIntoView({block:'nearest', behavior:'smooth'}); } catch (err) {} }
  }, [pos.i]);
  function set(v){ setPrefs(function(p){ return Object.assign({}, p, v); }); }
  function pick(k, j){
    if (picks[k] != null) return;
    setPicks(function(old){
      if (old[k] != null) return old;
      var np = Object.assign({}, old); np[k] = j;
      if (Object.keys(np).length === l.checks.length) props.onScore(l.id, l.checks.filter(function(c, m){ return opts[m][np[m]].correct; }).length);
      return np;
    });
    var cur = segs[pos.i];   /* answered during the thinking time: go straight to the answer */
    if (cur && cur.kind === 'wait' && cur.k === k) eng.seek(pos.i + 1);
  }

  var seg = segs[pos.i] || segs[segs.length - 1], ended = pos.i >= segs.length;
  var curK = seg && seg.k != null ? seg.k : -1;
  var inChecks = pos.i >= firstCheck;
  var spent = 0, total = 0; segs.forEach(function(s, j){ var t = segSecs(s, prefs.lrate); total += t; if (j < pos.i) spent += t; });
  function mmss(t){ t = Math.round(t); return Math.floor(t / 60) + ':' + ('0' + t % 60).slice(-2); }
  var status = ended ? (prefs.lauto && nextL ? 'Next lesson coming up…' : 'Lesson finished.')
    : !pos.playing ? (pos.i > 0 ? 'Paused' : 'Ready')
    : seg.kind === 'wait' ? 'Thinking time… tap your answer'
    : inChecks ? 'Quick check' : 'Playing';
  var si = 0;   /* sentence number while drawing the transcript */

  return e(React.Fragment, null,
    e('div', {className:'row between'},
      e(BackBtn, {onClick:props.onExit, label:props.backLabel || 'Lessons'}),
      e('span', {className:'small muted num'}, COURSE[l.course].name)),
    e(Heading, {eyebrow:'Audio lesson · ' + (DECK[l.deck] ? DECK[l.deck].name : ''), title:l.title, sub:null}),
    !ok ? e('div', {className:'verdict bad'}, 'This browser can’t read text aloud, but you can read the transcript below.') : null,
    e('div', {className:'progress-line'}, e('i', {style:{width:(ended ? 100 : pct(pos.i, segs.length)) + '%'}})),
    e('div', {className:'row between small muted num'}, e('span', null, mmss(ended ? total : spent)), e('span', {className:'audio-status', role:'status', 'aria-live':'polite'}, status), e('span', null, mmss(total))),
    e('div', {className:'audio-controls al-controls'},
      e('button', {className:'btn btn-ghost audio-btn', disabled:pos.i === 0 || !ok, 'aria-label':'Back 15 seconds', onClick:function(){ eng.skip(-1); }}, e('span', {'aria-hidden':'true'}, '↺'), e('span', {className:'small'}, '15 s')),
      e('button', {className:'btn btn-primary audio-btn audio-play', disabled:!ok, onClick:function(){ if (pos.playing) eng.stop(); else eng.play(); }},
        e('span', {'aria-hidden':'true'}, pos.playing ? '⏸' : '▶'), e('span', null, pos.playing ? 'Pause' : ended ? 'Play again' : pos.i > 0 ? 'Resume' : 'Play')),
      e('button', {className:'btn btn-ghost audio-btn', disabled:pos.i >= segs.length - 1 || !ok, 'aria-label':'Forward 15 seconds', onClick:function(){ eng.skip(1); }}, e('span', {'aria-hidden':'true'}, '↻'), e('span', {className:'small'}, '15 s'))),
    startAt > 0 && pos.i === startAt && !pos.playing ? e('p', {className:'small muted', style:{textAlign:'center'}}, 'You stopped here last time. ',
      e('button', {className:'link-btn', onClick:function(){ eng.seek(0); }}, 'Start from the beginning')) : null,
    e('div', {className:'panel al-transcript', 'aria-label':'Transcript'},
      e('span', {className:'eyebrow'}, 'Transcript · tap a sentence to play from there'),
      l.text.map(function(p, pi){
        return e('p', {key:'p' + pi}, splitSentences(p).map(function(s){
          var j = si++, now = j === pos.i && !ended;
          return e('span', {key:'s' + j, ref:now ? nowRef : null, className:'al-s' + (now ? ' al-now' : j < pos.i ? ' al-past' : ''), onClick:function(){ eng.seek(j); }}, s + ' ');
        }));
      })),
    e('div', {className:'stack'},
      e('h2', null, 'Quick check'),
      l.checks.map(function(c, k){
        var mine = picks[k], shown = mine != null || pos.i >= firstCheck + 3 + k * 3 || ended;   /* after the answer starts being read */
        return e('div', {key:'c' + k, className:'panel audio-card' + (curK === k && pos.playing ? ' al-current' : '')},
          e('span', {className:'eyebrow'}, 'Question ' + (k + 1)),
          e('p', {className:'stem'}, c.q),
          e('ol', {className:'audio-opts'}, opts[k].map(function(o, j){
            var cls = shown && o.correct ? 'right' : mine === j ? 'wrong' : '';
            return e('li', {key:'o' + j, className:cls}, mine == null
              ? e('button', {className:'audio-opt-btn', onClick:function(){ pick(k, j); }}, e('b', null, AUDIO_LETTERS[j] + '. '), o.text)
              : [e('b', {key:'l'}, AUDIO_LETTERS[j] + '. '), o.text]);
          })),
          shown ? e('p', {className:'small'}, mine != null ? e('b', null, opts[k][mine].correct ? '✓ Correct. ' : '✕ Not quite. ') : null, opts[k].filter(function(o){ return o.correct; })[0].why) : null);
      })),
    e('div', {className:'panel'}, e(LessonSettings, {prefs:prefs, set:set})),
    nextL ? e('button', {className:'btn btn-ghost btn-block', onClick:function(){ props.open(nextL.id, pos.playing); }}, 'Next lesson: ' + nextL.title + ' ›') : null,
    changesOften(l.deck) ? e(GuideNote) : null,
    e('p', {className:'note'}, 'For study purposes only. Always follow your course materials, current guidelines and your facility’s policies.'));
}

/* Progress: lessons finished, by course, and a button to carry on. */
function LessonStats(props){
  var st = props.data.lessons || {}, done = AUDIO_LESSONS.filter(function(l){ return st[l.id] && st[l.id].done; }).length;
  if (!AUDIO_LESSONS.length) return null;
  var resume = lessonResume(props.data);
  var rows = COURSES.filter(function(c){ return !props.course || c.id === props.course; })
    .map(function(c){ var ls = lessonsFor(c.id); return {c:c, t:ls.length, n:ls.filter(function(l){ return st[l.id] && st[l.id].done; }).length}; })
    .filter(function(r){ return r.t && (r.n || props.course); });
  return e('div', {className:'stack'},
    e('h2', null, 'Audio lessons'),
    e('p', {className:'small muted num'}, done + ' of ' + AUDIO_LESSONS.length + ' lessons finished.'),
    rows.length ? e('div', {className:'panel'}, rows.map(function(r){
      return e('div', {key:r.c.id, className:'toprow'}, e('span', null, r.c.name), e('span', {className:'small muted num'}, r.n + '/' + r.t), e(Bar, {value:pct(r.n, r.t), tone:r.n === r.t ? 'good' : ''}));
    })) : null,
    e('button', {className:'btn btn-ghost btn-block', onClick:function(){ resume ? props.openLesson(resume.id) : props.openLessons(); }}, resume ? '▶ Continue: ' + resume.title : 'Open audio lessons'));
}
