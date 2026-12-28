/* RNJoy Prep: Audio Mode: flashcards and quiz questions read aloud with the browser's built-in text-to-speech. */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 25000); }, 2000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

/* ================= AUDIO MODE ================= */
var AUDIO_KEY = 'rnjoy.audio.v1';   /* listening settings, kept separate from study progress */
var AUDIO_SPEEDS = [0.75, 1, 1.25, 1.5, 2];
var AUDIO_PAUSES = [3, 5, 8];
var AUDIO_DEFAULTS = {kind:'cards', rate:1, pause:5, auto:false, shuffle:true, speak:false, voice:'', lrate:1, lauto:true};   /* voice, lrate, lauto: chosen voice, and audio lesson speed and autoplay (js/audio-lessons.js) */
var AUDIO_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

function audioSupported(){ return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined'; }
function loadAudioPrefs(){
  var p = Object.assign({}, AUDIO_DEFAULTS);
  try {
    var s = JSON.parse(localStorage.getItem(AUDIO_KEY) || 'null');
    if (s && typeof s === 'object') {
      if (s.kind === 'cards' || s.kind === 'quiz') p.kind = s.kind;
      if (AUDIO_SPEEDS.indexOf(s.rate) !== -1) p.rate = s.rate;
      if (AUDIO_PAUSES.indexOf(s.pause) !== -1) p.pause = s.pause;
      if (typeof s.auto === 'boolean') p.auto = s.auto;
      if (typeof s.shuffle === 'boolean') p.shuffle = s.shuffle;
      if (typeof s.speak === 'boolean') p.speak = s.speak;
      if (typeof s.voice === 'string') p.voice = s.voice;
      if ([0.75, 1, 1.25, 1.5].indexOf(s.lrate) !== -1) p.lrate = s.lrate;
      if (typeof s.lauto === 'boolean') p.lauto = s.lauto;
    }
  } catch (err) {}
  return p;
}
function saveAudioPrefs(p){ try { localStorage.setItem(AUDIO_KEY, JSON.stringify(p)); } catch (err) {} }

/* Turn symbols and units into words so they are read naturally. */
function speakable(t){
  return String(t || '')
    .replace(/[₀-₉]/g, function(c){ return String(c.charCodeAt(0) - 8320); })
    .replace(/(\d)\s?°F/g, '$1 degrees Fahrenheit').replace(/(\d)\s?°C/g, '$1 degrees Celsius')
    .replace(/(\d)\s?[–-]\s?(\d)/g, '$1 to $2')
    .replace(/(\d)\s?mmHg/g, '$1 millimeters of mercury')
    .replace(/(\d)\s?mg\/dL/g, '$1 milligrams per deciliter')
    .replace(/(\d)\s?mEq\/L/g, '$1 milliequivalents per liter')
    .replace(/(\d)\s?mg\/kg/g, '$1 milligrams per kilogram')
    .replace(/(\d)\s?mL\/hr?\b/g, '$1 milliliters per hour')
    .replace(/(\d)\s?\/mm³/g, '$1 per cubic millimeter')
    .replace(/(\d)\s?mcg\b/g, '$1 micrograms').replace(/(\d)\s?mg\b/g, '$1 milligrams').replace(/(\d)\s?mL\b/g, '$1 milliliters')
    .replace(/(\d)\s?kg\b/g, '$1 kilograms').replace(/(\d)\s?bpm\b/g, '$1 beats per minute')
    .replace(/→/g, ', then ').replace(/≥/g, ' at least ').replace(/≤/g, ' at most ')
    .replace(/\s>\s?/g, ' more than ').replace(/\s<\s?/g, ' less than ')
    .replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/±/g, ' plus or minus ')
    .replace(/\be\.g\./g, 'for example').replace(/\bi\.e\./g, 'that is')
    .replace(/[()]/g, ', ').replace(/\s+,/g, ',').replace(/,\s*,/g, ',').replace(/,\s*([.!?;:])/g, '$1').replace(/[ \t]{2,}/g, ' ');
}
/* Short chunks: some browsers stop long utterances part-way, and short ones are easy to restart. */
function speechChunks(t){
  var out = [];
  speakable(t).replace(/([.!?:;])\s+/g, '$1\n').split('\n').forEach(function(line){
    line = line.trim();
    while (line.length > 220) {
      var cut = line.lastIndexOf(', ', 220);
      if (cut < 60) cut = line.lastIndexOf(' ', 220);
      if (cut < 1) cut = 220;
      out.push(line.slice(0, cut + 1).trim()); line = line.slice(cut + 1).trim();
    }
    if (!line) return;
    if (out.length && out[out.length - 1].length < 30) out[out.length - 1] += ' ' + line;   /* keep "Question." with its sentence */
    else out.push(line);
  });
  return out;
}

/* Each item is a list of steps: say something, or wait (the thinking pause). */
function audioCardItem(c){
  return {id:c.id, type:'card', topic:c.deck, front:c.front, back:c.back,
    steps:[{part:'q', say:'Question. ' + c.front}, {part:'wait'}, {part:'a', say:'Answer. ' + c.back}]};
}
function audioQuizItem(q, speak){
  var opts = shuffle(q.o.map(function(o, j){ return {text:o[0], why:o[1], correct:j === 0}; }));
  var k = 0; opts.forEach(function(o, j){ if (o.correct) k = j; });
  var item = {id:q.id, type:'question', topic:q.topic, q:q.q, opts:opts, correct:k};
  item.steps = audioQuizSteps(item, speak);
  return item;
}
function audioQuizSteps(item, speak){
  var q = item, opts = item.opts, k = item.correct;
  var steps = [{part:'q', say:'Question. ' + q.q}];
  opts.forEach(function(o, j){ steps.push({part:'opt', say:'Option ' + AUDIO_LETTERS[j] + '. ' + o.text}); });
  var right = AUDIO_LETTERS[k] + '. ' + opts[k].text + '. ' + opts[k].why;
  if (speak) {   /* "Speak your answer": ask, listen (or wait for a tap), then say whether it was right */
    steps.push({part:'cue', say:'Your answer?'});
    steps.push({part:'ask'});
    steps.push({part:'a', say:function(it){
      return it.picked === k ? 'Correct! The answer is ' + right
        : it.picked != null ? 'Not quite. You chose ' + AUDIO_LETTERS[it.picked] + '. The correct answer is ' + right
        : 'No answer heard. The correct answer is ' + right;
    }});
  } else {
    steps.push({part:'wait'});
    steps.push({part:'a', say:'The correct answer is ' + right});
  }
  return steps;
}

/* ---------- speech recognition: understanding a spoken answer ---------- */
function audioRecognizer(){ return typeof window !== 'undefined' ? (window.SpeechRecognition || window.webkitSpeechRecognition || null) : null; }
function normSpeech(t){ return String(t || '').toLowerCase().replace(/[–-]/g, ' ').replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim(); }
var SPOKEN_LETTERS = {a:0, ay:0, eh:0, hey:0, b:1, be:1, bee:1, c:2, see:2, sea:2, cee:2, si:2, d:3, dee:3, de:3, di:3, e:4, f:5};
var SPEECH_STOP = {the:1, an:1, to:1, of:1, and:1, or:1, is:1, it:1, in:1, on:1, for:1, with:1, that:1, this:1, be:1, as:1, at:1, by:1, from:1, would:1, will:1, should:1, its:1, your:1, you:1, my:1, me:1, their:1, them:1, they:1, answer:1, option:1, think:1, say:1};
/* "B", "option B", "I think it's C", "letter D" → the letter's position, or -1. */
function spokenLetter(t, n){
  var w = normSpeech(t), lead = /^(i think|i ll say|i say|i choose|i ll go with|my answer is|the answer is|it s|it is|its|is|option|letter|choice|answer)\s+/;
  while (lead.test(w)) w = w.replace(lead, '');
  if (SPOKEN_LETTERS.hasOwnProperty(w) && SPOKEN_LETTERS[w] < n) return SPOKEN_LETTERS[w];
  var ord = /\b(first|second|third|fourth|fifth|sixth)\b/.exec(w);   /* "the second one" */
  if (ord && w.split(' ').length <= 6) { var k = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth'].indexOf(ord[1]); if (k < n) return k; }
  return -1;
}
function speechWords(t){ return normSpeech(t).split(' ').filter(function(w){ return (w.length > 1 || /\d/.test(w)) && !SPEECH_STOP[w]; }); }
/* The answer said in words: the option whose key words were mostly said, and clearly more than any other. */
function spokenOption(t, opts){
  var said = speechWords(t); if (!said.length) return -1;
  function hit(w){ return said.some(function(s){ return s === w || (w.length > 4 && s.length > 4 && s.slice(0, 5) === w.slice(0, 5)); }); }
  var scores = opts.map(function(o){ var ow = speechWords(o.text); return ow.length ? ow.filter(hit).length / ow.length : 0; });
  var best = -1, top = 0, second = 0;
  scores.forEach(function(sc, j){ if (sc > top) { second = top; top = sc; best = j; } else if (sc > second) second = sc; });
  return top >= 0.5 && top - second >= 0.25 ? best : -1;
}
function matchSpoken(alts, opts){
  for (var i = 0; i < alts.length; i++) { var k = spokenLetter(alts[i], opts.length); if (k !== -1) return k; }
  for (var j = 0; j < alts.length; j++) { var m = spokenOption(alts[j], opts); if (m !== -1) return m; }
  return -1;
}
function audioTopics(pick){ return !pick ? DECKS.map(function(d){ return d.id; }) : pick.type === 'course' ? COURSE[pick.id].topics : [pick.id]; }
function audioName(pick){ return !pick ? 'All courses' : pick.type === 'course' ? COURSE[pick.id].name : DECK[pick.id].name; }
function audioPool(kind, pick){
  var ts = audioTopics(pick);
  return kind === 'quiz' ? QUESTIONS.filter(function(q){ return q.o && ts.indexOf(q.topic) !== -1; })   /* Next Gen questions need the screen, so they're skipped */
    : CARDS.filter(function(c){ return ts.indexOf(c.deck) !== -1; });
}

/* Plays the steps one at a time. Pause cancels speech and remembers the step, so Play restarts that step cleanly. */
function AudioEngine(onChange){
  this.items = []; this.i = 0; this.s = 0; this.playing = false; this.done = false;
  this.rate = 1; this.pause = 5; this.auto = false;
  this.token = 0; this.timer = null; this.waitEnd = 0; this.utt = null; this.lock = null;
  this.ask = null; this.rec = null; this.onPick = null;   /* ask: {mode:'listen'|'tap', why, heard} while waiting for an answer */
  this.onChange = onChange;
}
AudioEngine.prototype.emit = function(){ this.onChange({i:this.i, s:this.s, playing:this.playing, done:this.done, waitEnd:this.waitEnd, ask:this.ask}); };
AudioEngine.prototype.halt = function(){
  this.token++;
  if (this.timer) { clearTimeout(this.timer); this.timer = null; }
  this.waitEnd = 0; this.ask = null;
  if (this.rec) { try { this.rec.abort(); } catch (err) {} this.rec = null; }
  try { window.speechSynthesis.cancel(); } catch (err) {}
};
/* Listen for one answer for AUDIO_LISTEN_MS, counted from when the microphone is actually on (not while Chrome's
 * "Allow microphone?" prompt is open). Chrome's recognizer often stops by itself after a short silence, so it is
 * restarted until the time is up. Anything that goes wrong falls back to tapping. */
var AUDIO_LISTEN_MS = 8000;
AudioEngine.prototype.listen = function(tok){
  var self = this, item = this.items[this.i], R = audioRecognizer();
  var micOn = false, over = false, heard = '', restarts = 0;
  if (!R) { this.tapMode(tok, 'unsupported'); return; }
  function live(){ return tok === self.token && !over; }
  function fail(why){ if (!live()) return; over = true; self.tapMode(tok, why, heard); }
  function timeUp(){
    if (!live()) return;
    over = true;
    var k = heard ? matchSpoken([heard], item.opts) : -1;
    if (k !== -1) self.answer(k); else self.tapMode(tok, heard ? 'nomatch' : 'silent', heard);
  }
  function startRec(){
    var rec;
    try { rec = new R(); } catch (err) { fail('unsupported'); return; }
    rec.lang = 'en-US'; rec.continuous = true; rec.interimResults = true; rec.maxAlternatives = 5;
    rec.onaudiostart = function(){
      if (!live() || micOn) return;
      micOn = true;
      if (self.timer) clearTimeout(self.timer);
      self.waitEnd = Date.now() + AUDIO_LISTEN_MS;
      self.timer = setTimeout(timeUp, AUDIO_LISTEN_MS);
      self.ask = {mode:'listen', heard:heard};
      self.emit();
    };
    rec.onresult = function(ev){
      if (!live()) return;
      var interim = '';
      for (var r = ev.resultIndex; r < ev.results.length; r++) {
        var res = ev.results[r];
        if (res.isFinal) {
          var alts = []; for (var a = 0; a < res.length; a++) alts.push(res[a].transcript);
          heard = alts[0].trim();
          var k = matchSpoken(alts, item.opts);
          if (k !== -1) { over = true; self.answer(k); return; }
        } else interim += res[0].transcript;
      }
      if (interim.trim()) heard = interim.trim();
      self.ask = {mode:'listen', heard:heard};
      self.emit();
    };
    rec.onerror = function(ev){
      if (!live()) return;
      try { console.warn('RNJoy Prep: speech recognition error:', ev.error); } catch (err) {}
      if (ev.error === 'not-allowed' || ev.error === 'service-not-allowed') fail('blocked');
      else if (ev.error === 'audio-capture') fail('nomic');
      else if (ev.error === 'network') fail('network');
      /* "no-speech" and "aborted" are handled by onend below */
    };
    rec.onend = function(){
      if (!live()) return;
      if (micOn && Date.now() < self.waitEnd - 700 && restarts < 8) { restarts++; startRec(); }   /* stopped early: keep listening */
      else if (micOn) timeUp();
      else fail('error');
    };
    self.rec = rec;
    try { rec.start(); } catch (err) { fail('error'); }
  }
  this.ask = {mode:'starting'}; this.waitEnd = 0;
  this.timer = setTimeout(function(){ if (!micOn) fail('nostart'); }, 20000);   /* the microphone never came on */
  this.emit();
  startRec();
};
/* Ask for the microphone as soon as Start is tapped, so Chrome's prompt appears straight away, not mid-question. */
function warmUpMic(done){
  try {
    navigator.mediaDevices.getUserMedia({audio:true}).then(function(stream){
      stream.getTracks().forEach(function(t){ t.stop(); }); done('ok');
    }).catch(function(err){ done(err && (err.name === 'NotAllowedError' || err.name === 'SecurityError') ? 'blocked' : 'nomic'); });
  } catch (err) { done('unknown'); }
}
/* Show the options as buttons. With auto-play on, move on after the thinking time so hands-free use never gets stuck. */
AudioEngine.prototype.tapMode = function(tok, why, heard){
  var self = this;
  if (tok !== this.token) return;
  if (this.timer) { clearTimeout(this.timer); this.timer = null; }
  if (this.rec) { var r = this.rec; this.rec = null; try { r.abort(); } catch (err) {} }
  this.waitEnd = 0;
  this.ask = {mode:'tap', why:why, heard:heard || ''};
  if (this.auto) {
    this.waitEnd = Date.now() + this.pause * 1000;
    this.timer = setTimeout(function(){ if (tok !== self.token) return; self.items[self.i].picked = null; self.ask = null; self.waitEnd = 0; self.s++; self.run(); }, this.pause * 1000);
  }
  this.emit();
};
/* A spoken or tapped answer for the current question. */
AudioEngine.prototype.answer = function(k){
  var item = this.items[this.i], at = -1;
  if (!item) return;
  item.steps.forEach(function(st, j){ if (st.part === 'ask') at = j; });
  if (at === -1 || this.s > at) return;   /* taps count any time before the answer is read */
  this.halt();
  this.done = false;
  item.picked = k;
  if (this.onPick) this.onPick(item, k);
  this.s = at + 1;
  if (!this.playing) { this.playing = true; this.keepAwake(true); }
  this.run();
};
AudioEngine.prototype.keepAwake = function(on){
  var self = this;
  if (on && !this.lock && navigator.wakeLock) {   /* keeps the screen on so the phone doesn't stop the speech */
    navigator.wakeLock.request('screen').then(function(l){ if (self.playing) self.lock = l; else l.release(); }).catch(function(){});
  } else if (!on && this.lock) { try { this.lock.release(); } catch (err) {} this.lock = null; }
};
AudioEngine.prototype.play = function(){
  if (!this.items.length) return;
  var ended = this.s >= this.items[this.i].steps.length;
  if (this.done || (ended && this.i + 1 >= this.items.length)) { this.i = 0; this.s = 0; this.done = false; }
  else if (ended) { this.i++; this.s = 0; }
  this.playing = true; this.keepAwake(true); this.run();
};
AudioEngine.prototype.stop = function(){ this.playing = false; this.halt(); this.keepAwake(false); this.emit(); };
AudioEngine.prototype.go = function(i){
  this.halt(); this.done = false;
  this.i = Math.max(0, Math.min(this.items.length - 1, i)); this.s = 0;
  if (this.items[this.i]) this.items[this.i].picked = undefined;
  if (this.playing) this.run(); else this.emit();
};
AudioEngine.prototype.next = function(){
  if (this.i + 1 >= this.items.length) { this.halt(); this.playing = false; this.done = true; this.keepAwake(false); this.emit(); return; }
  this.go(this.i + 1);
};
AudioEngine.prototype.replay = function(){ this.halt(); this.done = false; this.s = 0; this.items[this.i].picked = undefined; this.playing = true; this.keepAwake(true); this.run(); };
/* Switch "Speak your answer" mid-quiz: rebuild the steps of every question not yet past its answer choices. */
AudioEngine.prototype.setSpeak = function(speak){
  var self = this;
  this.items.forEach(function(it, j){
    if (it.type !== 'question') return;
    var lastOpt = 0; it.steps.forEach(function(st, n){ if (st.part === 'opt') lastOpt = n; });
    if (j === self.i && self.s > lastOpt) return;
    it.steps = audioQuizSteps(it, speak);
  });
  this.emit();
};
AudioEngine.prototype.restartStep = function(){ if (this.playing) { this.halt(); this.run(); } };
AudioEngine.prototype.run = function(){
  var self = this, tok = ++this.token, item = this.items[this.i];
  if (!item) return;
  if (this.s >= item.steps.length) {   /* finished this item */
    if (this.auto && this.i + 1 < this.items.length) {
      this.timer = setTimeout(function(){ if (tok !== self.token) return; self.i++; self.s = 0; self.run(); }, 1500);
      this.emit(); return;
    }
    if (this.i + 1 >= this.items.length) this.done = true;
    this.playing = false; this.keepAwake(false); this.emit(); return;
  }
  var step = item.steps[this.s];
  if (step.part === 'wait') {
    this.waitEnd = Date.now() + this.pause * 1000;
    this.timer = setTimeout(function(){ if (tok !== self.token) return; self.waitEnd = 0; self.s++; self.run(); }, this.pause * 1000);
    this.emit(); return;
  }
  if (step.part === 'ask') { this.listen(tok); return; }
  this.emit();
  var chunks = speechChunks(typeof step.say === 'function' ? step.say(item) : step.say), n = 0;
  function sayNext(){
    if (tok !== self.token) return;
    if (n >= chunks.length) { self.s++; self.run(); return; }
    var u = new SpeechSynthesisUtterance(chunks[n++]);
    u.rate = self.rate; u.lang = 'en-US';
    var v = audioVoice(); if (v) { u.voice = v; u.lang = v.lang; }   /* the student's chosen voice (Me › Settings › Voice), or the most natural US English one */
    u.onend = function(){ if (tok === self.token) setTimeout(sayNext, 150); };
    u.onerror = function(ev){ if (tok === self.token && ev.error !== 'interrupted' && ev.error !== 'canceled') setTimeout(sayNext, 150); };
    self.utt = u;   /* hold a reference: some browsers drop the end event otherwise */
    try { window.speechSynthesis.speak(u); } catch (err) { self.stop(); }
  }
  sayNext();
};
/* The voice for everything read aloud (Audio Mode, Audio lessons, Explain It, Dosage Math lessons): the one the student
 * picked (Me › Settings › Voice, or in Audio lessons) if this device still has it; otherwise the most natural US English voice. */
function audioVoice(){
  try {
    var vs = window.speechSynthesis.getVoices() || [], want = loadAudioPrefs().voice;
    var chosen = want ? vs.filter(function(v){ return v.voiceURI === want; })[0] : null;
    return chosen || bestVoice(vs);
  } catch (err) { return null; }
}
/* Novelty voices some devices list as US English (singing, whispering, robots): never picked on their own. */
var VOICE_NOVELTY = /\b(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Deranged|Good News|Hysterical|Jester|Junior|Organ|Pipe Organ|Ralph|Fred|Kathy|Princess|Superstar|Trinoids|Whisper|Wobble|Zarvox)\b/i;
/* How natural a voice is likely to sound: names with Premium / Enhanced / Natural / Google are the better-quality voices. */
function voiceScore(v){
  var n = v.name || '';
  return /Premium/i.test(n) ? 4 : /Enhanced|Natural|Neural/i.test(n) ? 3 : /Google/i.test(n) ? 2 : 0;
}
function isUsVoice(v){ return /^en[-_]US/i.test(v.lang || ''); }
/* Best US English voice: a better-quality one first, then the device's own US voice, then any US voice; none = the device default.
 * Offline, voices that need the internet (like Google's in Chrome) are skipped so read aloud still works. */
function bestVoice(vs){
  var offline = typeof navigator !== 'undefined' && navigator.onLine === false;
  var us = (vs || []).filter(function(v){ return isUsVoice(v) && !VOICE_NOVELTY.test(v.name || '') && (!offline || v.localService !== false); });
  if (!us.length) return null;
  var top = us.slice().sort(function(a, b){ return voiceScore(b) - voiceScore(a) || (b['default'] ? 1 : 0) - (a['default'] ? 1 : 0) || (b.localService ? 1 : 0) - (a.localService ? 1 : 0); })[0];
  return top || null;
}

function AudioSettings(props){
  var p = props.prefs;
  return e('div', {className:'stack', style:{gap:'12px'}},
    e('div', {className:'chip-group'},
      e('span', {className:'eyebrow', id:'audio-speed'}, 'Reading speed'),
      e('div', {className:'chips', role:'group', 'aria-labelledby':'audio-speed'}, AUDIO_SPEEDS.map(function(r){
        return e('button', {key:'r' + r, className:'chip', 'aria-pressed':p.rate === r, onClick:function(){ props.set({rate:r}); }}, r + '×');
      }))),
    e(VoicePick, {prefs:p, set:props.set}),
    e('div', {className:'chip-group'},
      e('span', {className:'eyebrow', id:'audio-pause'}, 'Thinking time before the answer'),
      e('div', {className:'chips', role:'group', 'aria-labelledby':'audio-pause'}, AUDIO_PAUSES.map(function(s){
        return e('button', {key:'p' + s, className:'chip', 'aria-pressed':p.pause === s, onClick:function(){ props.set({pause:s}); }}, s + ' seconds');
      }))),
    e('label', {className:'check-item' + (p.auto ? ' on' : '')},
      e('input', {type:'checkbox', checked:p.auto, onChange:function(){ props.set({auto:!p.auto}); }}),
      e('span', null, e('b', null, 'Hands-free auto-play'), e('br'), e('span', {className:'small'}, 'Keeps going to the next ' + (p.kind === 'quiz' ? 'question' : 'card') + ' on its own until the end. Good for driving.'))));
}

function AudioMode(props){
  var ps = useState(loadAudioPrefs); var prefs = ps[0], setPrefs = ps[1];
  var pk = useState(null); var pick = pk[0], setPick = pk[1];
  var fs = useState(''); var filter = fs[0], setFilter = fs[1];
  var ss = useState(null); var session = ss[0], setSession = ss[1];
  var st = useState({i:0, s:0, playing:false, done:false, waitEnd:0}); var pos = st[0], setPos = st[1];
  var nw = useState(0); var now = nw[0], setNow = nw[1];
  var engine = useRef(null);
  if (!engine.current) engine.current = new AudioEngine(function(v){ setPos(v); });
  var eng = engine.current;
  var ok = audioSupported(), canListen = !!audioRecognizer();
  var mc = useState(''); var mic = mc[0], setMic = mc[1];   /* result of asking for the microphone: '', 'ok', 'blocked', 'nomic' */

  useEffect(function(){ return function(){ eng.stop(); }; }, []);   /* stop talking when leaving the screen */
  useEffect(function(){
    eng.auto = prefs.auto; eng.pause = prefs.pause;
    if (eng.rate !== prefs.rate) { eng.rate = prefs.rate; eng.restartStep(); }
    saveAudioPrefs(prefs);
  }, [prefs]);
  useEffect(function(){   /* ticks the thinking-time countdown */
    if (!pos.waitEnd) return;
    setNow(Date.now());
    var id = setInterval(function(){ setNow(Date.now()); }, 250);
    return function(){ clearInterval(id); };
  }, [pos.waitEnd]);
  useEffect(function(){ if (pos.ask && pos.ask.mode === 'listen' && mic !== 'ok') setMic('ok'); }, [pos.ask && pos.ask.mode]);   /* the mic works now */
  function set(v){ setPrefs(function(p){ return Object.assign({}, p, v); }); }
  function top(){ try { window.scrollTo(0, 0); } catch (err) {} }

  var pool = audioPool(prefs.kind, pick);
  var noun = prefs.kind === 'quiz' ? 'questions' : 'flashcards';
  function start(){
    var list = prefs.shuffle ? shuffle(pool) : pool.slice();
    var speak = prefs.kind === 'quiz' && prefs.speak;
    var items = list.map(function(x){ return prefs.kind === 'quiz' ? audioQuizItem(x, speak) : audioCardItem(x); });
    eng.onPick = function(it, k){ if (props.onAnswer) props.onAnswer(it.topic, k === it.correct, it.id); };   /* answered questions count toward quiz accuracy */
    eng.stop(); eng.items = items; eng.i = 0; eng.s = 0; eng.done = false;
    setSession({kind:prefs.kind, name:audioName(pick), items:items});
    if (speak && canListen) warmUpMic(setMic);
    top();
    eng.play();   /* started from a tap, so browsers allow the speech */
  }
  function leave(){ eng.stop(); setSession(null); top(); }
  function toggleSpeak(){
    var v = !prefs.speak; set({speak:v});
    if (session && session.kind === 'quiz') { eng.setSpeak(v); if (v && canListen && mic !== 'ok') warmUpMic(setMic); }
  }

  if (!session) {
    var groups = deckGroups(null, filter);
    return e(React.Fragment, null,
      e(BackBtn, {onClick:function(){ props.go('learn'); }, label:'Study'}),
      e(Heading, {eyebrow:'Audio Mode', title:'Listen and learn', sub:'Pick a course or sub-topic and the app reads it aloud: the question, a few seconds to think, then the answer. Good for commutes, chores and walks.'}),
      ok ? null : e('div', {className:'verdict bad'}, 'This browser can’t read text aloud. Try a recent version of Chrome, Safari or Edge.'),
      props.openLessons ? e('button', {className:'arcade-entry', onClick:props.openLessons},
        e('span', {className:'arcade-icon', 'aria-hidden':'true'}, '🎧'),
        e('span', {className:'grow-text'}, e('b', null, 'Audio lessons'), e('span', {className:'small muted'}, 'Short spoken lessons, 5 for each course, with a transcript and a quick check')),
        e('span', {className:'chev', 'aria-hidden':'true'}, '›')) : null,
      e('div', {className:'panel'},
        e('h3', null, '1. What to listen to'),
        e('div', {className:'btn-pair', role:'group', 'aria-label':'What to listen to'},
          e('button', {className:'btn ' + (prefs.kind === 'cards' ? 'btn-primary' : 'btn-ghost'), 'aria-pressed':prefs.kind === 'cards', onClick:function(){ set({kind:'cards'}); }}, 'Flashcards'),
          e('button', {className:'btn ' + (prefs.kind === 'quiz' ? 'btn-primary' : 'btn-ghost'), 'aria-pressed':prefs.kind === 'quiz', onClick:function(){ set({kind:'quiz'}); }}, 'Audio quiz')),
        e('p', {className:'small muted'}, prefs.kind === 'quiz'
          ? 'Reads each question and its answer choices, pauses so you can pick, then reads the correct answer and why.'
          : 'Reads the question on each card, pauses so you can answer in your head, then reads the answer.'),
        prefs.kind === 'quiz' ? e('label', {className:'check-item' + (prefs.speak ? ' on' : '')},
          e('input', {type:'checkbox', checked:prefs.speak, onChange:toggleSpeak}),
          e('span', null, e('b', null, '🎤 Speak your answer'), e('br'), e('span', {className:'small'}, canListen
            ? 'After the choices, the app listens. Say a letter like “B”, “the second one”, or the answer itself. It tells you if you’re right, then reads why. You can also tap your answer. Your browser will ask to use the microphone the first time.'
            : 'This browser can’t listen for speech, so you’ll tap your answer instead. The app still tells you if you’re right, then reads why.'))) : null),
      e('div', {className:'panel'},
        e('h3', null, '2. Choose a course or sub-topic'),
        e('div', {className:'chips', role:'group', 'aria-label':'Courses'},
          e('button', {className:'chip', 'aria-pressed':!pick, onClick:function(){ setPick(null); }}, 'All courses'),
          COURSES.map(function(c){
            return e('button', {key:c.id, className:'chip', 'aria-pressed':!!pick && pick.type === 'course' && pick.id === c.id, onClick:function(){ setPick({type:'course', id:c.id}); }}, c.name);
          })),
        e('span', {className:'eyebrow'}, 'Or one sub-topic'),
        e(TopicFilter, {id:'audio-filter', value:filter, onChange:setFilter}),
        groups.length ? null : e(NoTopics),
        groups.map(function(g){
          return e('div', {key:g.course.id, className:'chip-group'}, e('span', {className:'eyebrow'}, g.course.name),
            e('div', {className:'chips'}, g.decks.map(function(d){
              return e('button', {key:d.id, className:'chip', 'aria-pressed':!!pick && pick.type === 'topic' && pick.id === d.id, onClick:function(){ setPick({type:'topic', id:d.id}); }}, d.name);
            })));
        })),
      e('div', {className:'panel'},
        e('h3', null, '3. Settings'),
        e(AudioSettings, {prefs:prefs, set:set}),
        e('label', {className:'check-item' + (prefs.shuffle ? ' on' : '')},
          e('input', {type:'checkbox', checked:prefs.shuffle, onChange:function(){ set({shuffle:!prefs.shuffle}); }}),
          e('span', null, 'Shuffle the order'))),
      e('p', {className:'small muted audio-summary', 'aria-live':'polite'}, pool.length + ' ' + noun + ' from ' + audioName(pick) + '.'),
      e('button', {className:'btn btn-primary btn-block', disabled:!ok || !pool.length, onClick:start}, '▶ Start listening'),
      e('p', {className:'note'}, 'Driving? Set everything up and start before you set off, then keep your eyes on the road. Keep this screen open: some phones stop reading when the screen locks or you switch apps.'));
  }

  var items = session.items, item = items[pos.i] || items[0], total = items.length;
  var secs = pos.waitEnd ? Math.max(1, Math.ceil((pos.waitEnd - now) / 1000)) : 0;
  var waitIdx = 0, askIdx = -1; item.steps.forEach(function(s, k){ if (s.part === 'wait' || s.part === 'ask') waitIdx = k; if (s.part === 'ask') askIdx = k; });
  var revealed = pos.done || pos.s > waitIdx;
  var canTap = askIdx !== -1 && !revealed;   /* Speak your answer: options are buttons until the answer is read */
  var ask = pos.ask, picked = item.picked;
  var fromFile = location.protocol === 'file:';
  var askMsg = !ask ? '' : ask.mode === 'listen' ? 'Listening… say your answer'
    : ask.mode === 'starting' ? 'Turning on the microphone… If Chrome asks, choose Allow.'
    : ask.why === 'nomatch' ? 'I heard “' + ask.heard + '” but couldn’t match it to a choice. Tap your answer.'
    : ask.why === 'silent' ? 'I didn’t hear an answer. Tap your answer.'
    : ask.why === 'blocked' ? 'The microphone is blocked. Tap your answer.'
    : ask.why === 'nomic' ? 'No microphone was found. Tap your answer.'
    : ask.why === 'network' ? 'Chrome needs an internet connection to understand speech. Tap your answer.'
    : ask.why === 'nostart' ? 'The microphone didn’t turn on. Tap your answer.'
    : ask.why === 'unsupported' ? 'Tap your answer.'
    : 'Speech recognition isn’t working right now. Tap your answer.';
  var micHelp = (ask && ask.why === 'blocked') || (mic === 'blocked' && !(ask && ask.mode === 'listen'))
    ? (fromFile ? 'Chrome doesn’t allow the microphone when the app is opened straight from a file. Close this tab and double-click “Open RNJoy Prep.command” in the app folder instead, then allow the microphone.'
      : 'To answer out loud, click the icon at the left of the address bar, set Microphone to Allow, then reload the page.')
    : mic === 'nomic' ? 'No microphone was found. Check one is connected and not in use by another app.' : '';
  var listening = ask && ask.mode === 'listen' && step0() === 'ask';
  function step0(){ var st0 = item.steps[pos.s]; return st0 ? st0.part : ''; }
  if (ask && ask.mode === 'tap' && pos.waitEnd) askMsg += ' Moving on in ' + secs + '…';
  var step = item.steps[pos.s];
  var finishedItem = pos.s >= item.steps.length;
  var status = pos.done ? 'Finished. That’s every ' + (session.kind === 'quiz' ? 'question' : 'card') + ' in this set.'
    : !pos.playing ? (finishedItem ? 'Done. Tap Play for the next one.' : 'Paused')
    : finishedItem ? 'Next one coming up…'
    : step.part === 'wait' ? 'Thinking time: ' + secs + (secs === 1 ? ' second' : ' seconds')
    : step.part === 'ask' ? (askMsg || 'Tap your answer.')
    : step.part === 'cue' ? 'Your answer?'
    : step.part === 'opt' ? 'Reading the answer choices…'
    : step.part === 'a' ? 'Reading the answer…' : 'Reading the question…';
  var playLabel = pos.playing ? 'Pause' : pos.done ? 'Start again' : finishedItem ? 'Play next' : 'Play';

  return e(React.Fragment, null,
    e('div', {className:'row between'},
      e(BackBtn, {onClick:leave, label:'Audio Mode'}),
      e('span', {className:'small muted num'}, (session.kind === 'quiz' ? 'Question ' : 'Card ') + (pos.i + 1) + ' of ' + total)),
    e('div', {className:'progress-line'}, e('i', {style:{width:pct(pos.i + (finishedItem || pos.done ? 1 : 0), total) + '%'}})),
    e('p', {className:'audio-status' + (step && (step.part === 'wait' || step.part === 'ask') && pos.playing ? ' waiting' : ''), role:'status', 'aria-live':'polite'}, status),
    e('div', {className:'audio-controls'},
      e('button', {className:'btn btn-ghost audio-btn', disabled:pos.i === 0, 'aria-label':'Previous', onClick:function(){ eng.go(pos.i - 1); }}, e('span', {'aria-hidden':'true'}, '⏮'), e('span', {className:'small'}, 'Back')),
      e('button', {className:'btn btn-primary audio-btn audio-play', onClick:function(){ if (pos.playing) eng.stop(); else eng.play(); }},
        e('span', {'aria-hidden':'true'}, pos.playing ? '⏸' : '▶'), e('span', null, playLabel)),
      e('button', {className:'btn btn-ghost audio-btn', disabled:pos.done, 'aria-label':'Skip', onClick:function(){ eng.next(); }}, e('span', {'aria-hidden':'true'}, '⏭'), e('span', {className:'small'}, 'Skip'))),
    listening ? e('div', {className:'audio-listen', role:'status', 'aria-live':'assertive'},
      e('span', {className:'audio-mic', 'aria-hidden':'true'}, '🎤'),
      e('span', {className:'grow'},
        e('b', null, 'Listening…'),
        e('span', {className:'small'}, 'Say A, B, C or D, or the answer itself.'),
        ask.heard ? e('span', {className:'small audio-heard'}, 'Heard: “' + ask.heard + '”') : null),
      e('span', {className:'audio-count num', 'aria-label':secs + ' seconds left'}, secs)) : null,
    micHelp ? e('div', {className:'verdict bad audio-mic-help'}, micHelp) : null,
    e('div', {className:'fc-meta'},
      e('span', {className:'pill'}, DECK[item.topic] ? DECK[item.topic].name : session.name),
      e('span', {className:'row'}, e(StarBtn, {type:item.type, id:item.id}), e(ReportLink, {kind:item.type, id:item.id, title:item.type === 'card' ? item.front : item.q}))),
    e('div', {className:'panel audio-card'},
      e('span', {className:'eyebrow'}, 'Question'),
      e('p', {className:'stem'}, item.type === 'card' ? item.front : item.q),
      item.type === 'question' ? e('ol', {className:'audio-opts'}, item.opts.map(function(o, k){
        var cls = revealed && k === item.correct ? 'right' : revealed && k === picked ? 'wrong' : '';
        return e('li', {key:'o' + k, className:cls}, canTap
          ? e('button', {className:'audio-opt-btn', onClick:function(){ eng.answer(k); }}, e('b', null, AUDIO_LETTERS[k] + '. '), o.text)
          : [e('b', {key:'l'}, AUDIO_LETTERS[k] + '. '), o.text]);
      })) : null,
      revealed && askIdx !== -1 ? e('div', {className:'verdict ' + (picked === item.correct ? 'good' : 'bad')},
        picked === item.correct ? '✓ Correct!' : picked != null ? '✕ Not quite. You chose ' + AUDIO_LETTERS[picked] + '.' : 'No answer heard.') : null,
      revealed ? e('div', {className:'audio-answer'},
        e('span', {className:'eyebrow'}, 'Answer'),
        item.type === 'card' ? e('p', {className:'a'}, item.back)
          : e('p', null, e('b', null, AUDIO_LETTERS[item.correct] + '. ' + item.opts[item.correct].text + '. '), item.opts[item.correct].why)) : null),
    changesOften(item.topic) ? e(GuideNote) : null,
    e('button', {className:'btn btn-ghost btn-block', onClick:function(){ eng.replay(); }}, '↺ Replay this ' + (session.kind === 'quiz' ? 'question' : 'card')),
    e('div', {className:'panel'}, e(AudioSettings, {prefs:Object.assign({}, prefs, {kind:session.kind}), set:set}),
      session.kind === 'quiz' ? e('label', {className:'check-item' + (prefs.speak ? ' on' : '')},
        e('input', {type:'checkbox', checked:prefs.speak, onChange:toggleSpeak}),
        e('span', null, e('b', null, '🎤 Speak your answer'), e('br'), e('span', {className:'small'}, canListen ? 'Answer out loud after each question. You have 8 seconds.' : 'This browser can’t listen, so you’ll tap your answer.'))) : null),
    e('p', {className:'note'}, 'Driving? Use auto-play and keep your eyes on the road. Pause or skip only when it’s safe.'));
}
