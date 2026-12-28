/* RNJoy Prep: "Your Patient Is Crashing". A fictional patient crashes, the vitals pop in, and the student has 10 seconds to choose what to do FIRST.
 * Patients: data/crashing.js (Patient #N = video episode #N). Video links: data/crashing-videos.js. www.rnjoyprep.com/#crash-N opens Patient #N.
 * All sounds are made here with the Web Audio API (no audio files, works offline) and only start after a tap. Each sound and timing has a
 * name in CRASH_SOUND and CRASH_TIMING below. Narration ("Read aloud") is optional and off by default.
 * Saves on this device only: patients saved, accuracy, save streak and badges (rnjoy.crash.v1), and sound settings (rnjoy.crash.prefs). */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26000); }, 1000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

var CRASH = (RNJOY.CRASH_PATIENTS || []).filter(function(p){
  return p && typeof p.n === 'number' && p.scene && p.alert && Array.isArray(p.vitals) && (p.$p || Array.isArray(p.options) && p.options.length === 4 && 'ABCD'.indexOf(p.answer) !== -1 && p.rule);   /* $p: a locked patient's stub on the protected site (teaser only) */
}).sort(function(a, b){ return a.n - b.n; });
var CRASH_BY = {};
CRASH.forEach(function(p){ CRASH_BY[p.n] = p; });
var CRASH_SHIFT_N = 5;   /* patients in a shift */
var CRASH_BADGES = [{n:5, name:'First Responder', icon:'⭐'}, {n:10, name:'Rapid Responder', icon:'🚑'}, {n:25, name:'Calm in the Crash', icon:'💚'}, {n:50, name:'Crash Cart Hero', icon:'🏆'}];
var CRASH_LETTERS = ['A', 'B', 'C', 'D'];
var CRASH_NOTE = 'For study purposes only. All patients are fictional; never enter real patient information. Always follow your facility’s protocols and your provider’s orders.';

/* Free and Premium: patients #1–#3 are free with unlimited replays; every other patient and Shift mode are Premium.
 * The rules (crashFree, featureLocked, isPremium) are in js/plan.js. */

function crashVideo(p){ var u = p.video || (RNJOY.CRASH_VIDEOS || {})[p.n] || ''; return /^https?:\/\//.test(u) ? u : ''; }
function crashReduced(){ try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (err) { return false; } }
function crashNextN(n){ var i = CRASH.indexOf(CRASH_BY[n]); return CRASH[(i + 1) % CRASH.length].n; }
/* The next patient this student can play: on the Free plan it cycles through #1–#3. */
function crashFreeList(){ return CRASH.filter(function(p){ return crashFree(p.n); }); }
function crashNextPlayable(n){
  var list = crashFreeList(); if (!list.length) return crashNextN(n);
  var i = list.indexOf(CRASH_BY[n]); return list[(i + 1) % list.length].n;
}
function crashQueue(len){   /* a shift: shuffled patients, repeated when there are fewer patients than the shift needs */
  var q = [];
  while (q.length < len) {
    var s = shuffle(CRASH.map(function(p){ return p.n; }));
    if (q.length && s.length > 1 && s[0] === q[q.length - 1]) s.push(s.shift());
    q = q.concat(s);
  }
  return q.slice(0, len);
}

/* ================= saved stats and settings (this device only) ================= */
var CRASH_KEY = 'rnjoy.crash.v1', CRASH_PREFS = 'rnjoy.crash.prefs';
function crashEmpty(){ return {saved:0, lost:0, streak:0, best:0, byN:{}, badges:{}, day:'', dayN:0, shifts:0, bestShift:0}; }
function crashLoad(){
  var d = crashEmpty();
  try {
    var s = JSON.parse(localStorage.getItem(CRASH_KEY) || 'null');
    if (s && typeof s === 'object') Object.keys(d).forEach(function(k){ if (typeof s[k] === typeof d[k] && s[k] !== null) d[k] = s[k]; });
  } catch (err) {}
  return d;
}
function crashStore(d){ try { localStorage.setItem(CRASH_KEY, JSON.stringify(d)); } catch (err) {} }
function crashLoadPrefs(){
  var p = {muted:false, vol:70, voice:false};
  try {
    var s = JSON.parse(localStorage.getItem(CRASH_PREFS) || 'null');
    if (s && typeof s === 'object') {
      if (typeof s.muted === 'boolean') p.muted = s.muted;
      if (typeof s.vol === 'number' && s.vol >= 0 && s.vol <= 100) p.vol = s.vol;
      if (typeof s.voice === 'boolean') p.voice = s.voice;
    }
  } catch (err) {}
  return p;
}
function crashPlayedToday(st){ return st.day === today() ? st.dayN : 0; }
/* One answered patient: returns the new stats and any badges just earned. */
function crashRecord(st, n, ok){
  var d = Object.assign({}, st, {byN:Object.assign({}, st.byN), badges:Object.assign({}, st.badges)});
  if (ok) { d.saved++; d.streak++; d.best = Math.max(d.best, d.streak); } else { d.lost++; d.streak = 0; }
  var was = d.byN[n] || {s:0, l:0};
  d.byN[n] = {s:was.s + (ok ? 1 : 0), l:was.l + (ok ? 0 : 1), last:ok ? 'saved' : 'lost'};
  d.dayN = crashPlayedToday(d) + 1; d.day = today();
  var fresh = CRASH_BADGES.filter(function(b){ return d.saved >= b.n && !d.badges[b.n]; });
  fresh.forEach(function(b){ d.badges[b.n] = today(); });
  return {stats:d, fresh:fresh};
}

/* ================= sound and timing settings =================
 * Every sound in this mode has a name here, so it can be changed by name. vol is its loudness (0 = silent); levels are kept
 * well below 1 and everything passes through a soft limiter, so nothing clips. After changing a number, bump CACHE in sw.js. */
var CRASH_SOUND = {
  coldOpenBoom:  {vol:0.7},                 /* the low cinematic boom at the very start */
  coldOpenRiser: {vol:0.16, secs:1.1},      /* the deep rising swell after the boom (secs = how long it rises) */
  alarm:         {vol:0.2},                 /* the two-tone alarm before the title */
  titleSlam:     {vol:0.6},                 /* the hit as "YOUR PATIENT IS CRASHING #N" slams in */
  monitorBeep:   {vol:0.06, pitch:960},     /* the background heartbeat beep, at the patient's real heart rate */
  drone:         {vol:0.05, riseVol:0.11},  /* the low ambient drone under the patient; riseVol = how loud it gets by the end of the countdown */
  keystroke:     {vol:0.05},                /* soft ticks as the scene types out */
  warningHit:    {vol:0.26},                /* the sharp hit as the alert banner drops in */
  vitalNormal:   {vol:0.16},                /* the clean monitor beep for a normal vital */
  vitalAbnormal: {vol:0.14},                /* the tense two-tone alert for an abnormal vital */
  vitalWhoosh:   {vol:0.07},                /* the short whoosh with an abnormal vital */
  vitalDanger:   {vol:0.5},                 /* the heavier impact for the most dangerous vital (the red box) */
  optionTick:    {vol:0.06},                /* light ticks as the 4 options slide in */
  questionHit:   {vol:0.45},                /* the dramatic hit with "What do you do FIRST?" */
  clockTick:     {vol:0.12},                /* the ticking clock during the countdown */
  resolveChord:  {vol:0.13, comboStep:1, comboMax:12},   /* the warm chord on a save; it rises comboStep semitones for each save in a row, up to comboMax */
  flatlineDrone: {vol:0.14},                /* the low drone on a wrong answer or time out (not a real flatline tone) */
  thud:          {vol:0.45},                /* the thud after it */
  stamp:         {vol:0.4},                 /* the rule card landing */
  victorySting:  {vol:0.15},                /* the end of a 5-patient shift */
  scoreTick:     {vol:0.08}                 /* ticks as the shift score counts up */
};
var CRASH_TIMING = {   /* milliseconds, unless the name says secs */
  titleAlarmAt:1300, titleSlamAt:2300, titleHold:1300,     /* cold open: boom and riser, alarm, title slam, then the patient */
  typePerChar:45,                                          /* the scene typing out */
  bannerToVitals:1200, vitalGap:900, vitalsToOptions:1200, /* the reveal (no narration) */
  optionGap:700, optionsToQuestion:1500,                   /* options sliding in one by one, then "What do you do FIRST?" */
  questionToCountdown:2000,                                /* reading time before the countdown starts (no narration) */
  narrationRate:0.9, narrationPause:400,                   /* Read aloud: speaking speed (1 = normal), and the pause between the scene, each vital and each option */
  countdownSecs:10,                                        /* always 10; it never gets shorter */
  countdownHeartRise:1.5,                                  /* the heartbeat speeds up to this times the patient's heart rate by 0 */
  silenceBeat:450,                                         /* the silence before the "resolve" chord on a save */
  settleSecs:2.4, bedAfterSave:5000,                       /* the heartbeat slowing to normal, and how long it keeps going */
  verdictToRationale:900, rationaleToRule:800, ruleToNext:450,
  scoreTickGap:300                                         /* the shift score counting up */
};

/* ================= sounds (Web Audio API) and read-aloud ================= */
var CrashSound = (function(){
  var ctx = null, out = null, master = null, noise = null, bed = null, prefs = crashLoadPrefs(), S = CRASH_SOUND;
  function apply(){ if (master) master.gain.setTargetAtTime(prefs.muted ? 0 : Math.pow(prefs.vol / 100, 1.5), ctx.currentTime, 0.03); }
  function ready(){ return ctx && !prefs.muted && prefs.vol > 0; }
  function now(){ return ctx.currentTime; }
  function midi(m){ return 440 * Math.pow(2, (m - 69) / 12); }
  function env(g, t, peak, att, dur){ g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(peak, 0.0002), t + att); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); }
  /* one note: {f, f2 (glide to), at, dur, type, vol, att (attack), lp / lp2 (a softening filter and where it moves to), detune} */
  function tone(o){
    var t = now() + Math.max(0, o.at || 0), osc = ctx.createOscillator(), g = ctx.createGain(), last = osc;
    osc.type = o.type || 'sine'; osc.frequency.setValueAtTime(o.f, t);
    if (o.f2) osc.frequency.exponentialRampToValueAtTime(o.f2, t + o.dur);
    if (o.detune) osc.detune.value = o.detune;
    if (o.lp) { var fl = ctx.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.setValueAtTime(o.lp, t); if (o.lp2) fl.frequency.exponentialRampToValueAtTime(o.lp2, t + o.dur); osc.connect(fl); last = fl; }
    env(g, t, o.vol, o.att || 0.008, o.dur);
    last.connect(g); g.connect(out); osc.start(t); osc.stop(t + o.dur + 0.05);
  }
  function noiseBuf(){
    if (!noise) { noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate); var d = noise.getChannelData(0); for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    return noise;
  }
  /* filtered noise: {at, dur, vol, type, f, f2, q, att} */
  function hiss(o){
    var t = now() + Math.max(0, o.at || 0), src = ctx.createBufferSource(), fl = ctx.createBiquadFilter(), g = ctx.createGain();
    src.buffer = noiseBuf(); fl.type = o.type || 'lowpass'; fl.frequency.setValueAtTime(o.f, t);
    if (o.f2) fl.frequency.exponentialRampToValueAtTime(o.f2, t + o.dur);
    fl.Q.value = o.q || 0.8;
    env(g, t, o.vol, o.att || 0.005, o.dur);
    src.connect(fl); fl.connect(g); g.connect(out); src.start(t, Math.random()); src.stop(t + o.dur + 0.05);
  }
  function impact(vol, at){ tone({f:110, f2:38, dur:0.6, vol:vol, at:at, att:0.004}); hiss({f:900, f2:120, dur:0.35, vol:vol * 0.4, at:at}); }
  function play(fn){ if (!ready()) return; try { if (ctx.state === 'suspended') ctx.resume(); fn(); } catch (err) {} }
  /* the background bed: monitor beeps at a heart rate that can speed up or slow down, over a low drone */
  function bedHr(){ var b = bed, t = now(); return t >= b.t1 ? b.h1 : t <= b.t0 ? b.h0 : b.h0 + (b.h1 - b.h0) * (t - b.t0) / (b.t1 - b.t0); }
  function bedTick(){
    if (!bed) return;
    try {
      while (bed.next < now() + 0.12) {
        if (ready()) tone({f:S.monitorBeep.pitch, dur:0.08, vol:S.monitorBeep.vol * bed.level, at:bed.next - now(), att:0.004});
        bed.next += 60 / Math.max(30, bedHr());
      }
    } catch (err) {}
  }
  function ramp(param, to, secs){ var t = now(); param.cancelScheduledValues(t); param.setValueAtTime(param.value, t); param.linearRampToValueAtTime(to, t + secs); }
  return {
    /* call from a tap: browsers only allow sound after the student has tapped. RNJOY_AC: the landing page (js/landing.js) makes the
       sound engine on the tap itself, because this file is still loading then; the app never sets it. */
    unlock:function(){
      try {
        if (!ctx) {
          var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
          ctx = window.RNJOY_AC || new AC(); out = ctx.createGain(); master = ctx.createGain();
          var lim = ctx.createDynamicsCompressor();   /* a soft limiter, so stacked sounds never clip */
          lim.threshold.value = -14; lim.knee.value = 12; lim.ratio.value = 4; lim.attack.value = 0.004; lim.release.value = 0.2;
          out.connect(lim); lim.connect(master); master.connect(ctx.destination); apply();
        }
        if (ctx.state === 'suspended') ctx.resume();
      } catch (err) {}
    },
    prefs:function(){ return prefs; },
    setPrefs:function(p){ prefs = p; apply(); try { localStorage.setItem(CRASH_PREFS, JSON.stringify(p)); } catch (err) {} },
    coldOpen:function(){ play(function(){
      var r = S.coldOpenRiser;
      tone({f:80, f2:32, dur:1.6, vol:S.coldOpenBoom.vol, att:0.006}); hiss({f:300, f2:60, dur:1.2, vol:S.coldOpenBoom.vol * 0.35});
      tone({f:55, f2:220, dur:r.secs, vol:r.vol, att:r.secs * 0.9, at:0.3, type:'sawtooth', lp:200, lp2:1800});
      hiss({type:'highpass', f:400, f2:4000, dur:r.secs, vol:r.vol * 0.3, att:r.secs * 0.9, at:0.3});
    }); },
    alarm:function(){ play(function(){ for (var i = 0; i < 2; i++) { tone({f:880, at:i * 0.45, dur:0.2, type:'triangle', vol:S.alarm.vol, lp:3000}); tone({f:660, at:i * 0.45 + 0.22, dur:0.2, type:'triangle', vol:S.alarm.vol, lp:3000}); } }); },
    titleSlam:function(){ play(function(){ var v = S.titleSlam.vol; impact(v); tone({f:220, dur:0.5, type:'sawtooth', vol:v * 0.2, lp:1200, lp2:300}); hiss({type:'highpass', f:2500, dur:0.12, vol:v * 0.25}); }); },
    keystroke:function(){ play(function(){ hiss({type:'bandpass', f:2500 + Math.random() * 1500, q:2, dur:0.025, vol:S.keystroke.vol}); }); },
    warningHit:function(){ play(function(){ var v = S.warningHit.vol; tone({f:1318.5, dur:0.12, type:'triangle', vol:v}); tone({f:987.8, at:0.1, dur:0.18, type:'triangle', vol:v}); hiss({type:'highpass', f:3000, dur:0.06, vol:v * 0.5}); impact(v * 0.4); }); },
    vital:function(kind){ play(function(){   /* kind: 'normal', 'abnormal' or 'danger' */
      if (kind === 'normal') { tone({f:1046.5, dur:0.12, vol:S.vitalNormal.vol}); return; }
      tone({f:740, dur:0.1, type:'triangle', vol:S.vitalAbnormal.vol, lp:3500}); tone({f:987.8, at:0.11, dur:0.14, type:'triangle', vol:S.vitalAbnormal.vol, lp:3500});
      hiss({type:'bandpass', f:300, f2:2600, q:1.2, dur:0.35, att:0.2, vol:S.vitalWhoosh.vol});
      if (kind === 'danger') impact(S.vitalDanger.vol, 0.02);
    }); },
    beep:function(){ this.vital('normal'); },
    optionTick:function(i){ play(function(){ tone({f:1400 + i * 120, dur:0.035, vol:S.optionTick.vol, att:0.003}); }); },
    questionHit:function(){ play(function(){ var v = S.questionHit.vol; impact(v); [45, 52, 57].forEach(function(m){ tone({f:midi(m), dur:0.9, type:'sawtooth', vol:v * 0.14, lp:1400, lp2:350}); }); hiss({type:'highpass', f:2000, dur:0.15, vol:v * 0.2}); }); },
    clockTick:function(tock){ play(function(){ hiss({type:'bandpass', f:tock ? 1800 : 2600, q:4, dur:0.04, vol:S.clockTick.vol}); tone({f:tock ? 1500 : 2000, dur:0.025, vol:S.clockTick.vol * 0.4, att:0.002}); }); },
    resolve:function(combo){ play(function(){
      var c = S.resolveChord, up = Math.min(c.comboMax, Math.max(0, (combo || 1) - 1) * c.comboStep);
      [60, 64, 67, 72].forEach(function(m, i){ tone({f:midi(m + up), at:i * 0.06, dur:2.2, att:0.08, vol:c.vol}); tone({f:midi(m + up), at:i * 0.06, dur:2.2, att:0.08, vol:c.vol * 0.4, type:'triangle', detune:6}); });
      tone({f:midi(48 + up), dur:2.5, att:0.1, vol:c.vol * 0.6});
    }); },
    flatline:function(){ play(function(){ var v = S.flatlineDrone.vol; tone({f:98, dur:2.4, att:0.25, vol:v, lp:400}); tone({f:98.7, dur:2.4, att:0.25, vol:v, lp:400}); tone({f:196, dur:2, att:0.3, vol:v * 0.25}); }); },
    thud:function(at){ play(function(){ var v = S.thud.vol; tone({f:90, f2:40, dur:0.4, vol:v, at:at, att:0.004}); hiss({f:400, f2:80, dur:0.25, vol:v * 0.5, at:at}); }); },
    stamp:function(){ play(function(){ var v = S.stamp.vol; tone({f:140, f2:60, dur:0.16, vol:v, att:0.003}); hiss({type:'bandpass', f:1200, q:1, dur:0.09, vol:v * 0.6}); tone({f:2400, dur:0.02, type:'triangle', vol:v * 0.12, att:0.002}); }); },
    victory:function(){ play(function(){
      var v = S.victorySting.vol;
      [67, 72, 76, 79].forEach(function(m, i){ tone({f:midi(m), at:i * 0.1, dur:0.5, type:'triangle', vol:v, lp:4000}); });
      [72, 76, 79, 84].forEach(function(m){ tone({f:midi(m), at:0.45, dur:1.6, att:0.02, vol:v * 0.8}); tone({f:midi(m), at:0.45, dur:1.6, att:0.02, vol:v * 0.3, type:'triangle', detune:5}); });
    }); },
    scoreTick:function(i){ play(function(){ tone({f:900 + i * 80, dur:0.05, vol:S.scoreTick.vol, att:0.003}); }); },
    bedStart:function(hr, drone, level){
      if (!ctx) return;
      this.bedStop(0.05);
      bed = {h0:hr, h1:hr, t0:0, t1:0, next:now() + 0.2, level:level == null ? 1 : level, timer:setInterval(bedTick, 30)};
      if (drone) {
        try {
          var g = ctx.createGain(), f = ctx.createBiquadFilter(), o1 = ctx.createOscillator(), o2 = ctx.createOscillator(), t = now();
          o1.type = o2.type = 'sawtooth'; o1.frequency.value = 55; o2.frequency.value = 55.6;
          f.type = 'lowpass'; f.frequency.value = 240; f.Q.value = 0.7;
          g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(S.drone.vol * bed.level, t + 2);
          o1.connect(f); o2.connect(f); f.connect(g); g.connect(out); o1.start(t); o2.start(t);
          bed.drone = {g:g, f:f, o:[o1, o2]};
        } catch (err) {}
      }
    },
    bedRate:function(hr, secs){ if (!bed) return; bed.h0 = bedHr(); bed.h1 = hr; bed.t0 = now(); bed.t1 = now() + secs; },
    droneRise:function(secs){
      if (!bed || !bed.drone) return;
      var d = bed.drone;
      try { d.o.forEach(function(o){ ramp(o.frequency, o.frequency.value * 1.5, secs); }); ramp(d.f.frequency, 900, secs); ramp(d.g.gain, S.drone.riseVol * bed.level, secs); } catch (err) {}
    },
    bedStop:function(fade){
      if (!bed) return;
      var b = bed; bed = null; clearInterval(b.timer);
      if (b.drone) try { var t = now(), f = fade || 0.05; ramp(b.drone.g.gain, 0, f); b.drone.o.forEach(function(o){ o.stop(t + f + 0.05); }); } catch (err) {}
    }
  };
})();
function crashVibrate(pattern){ try { if (navigator.vibrate && !(navigator.userActivation && !navigator.userActivation.hasBeenActive)) navigator.vibrate(pattern); } catch (err) {} }   /* only after a real tap */
function crashSpeakText(t){ return String(t).replace(/[⚠💚]/g, '').replace(/(\d+) g\b/g, '$1 grams').replace(/(\d+) oz\b/g, '$1 ounces').replace(/\bmin\b/g, 'minutes'); }
function crashSpeak(text){
  var p = CrashSound.prefs();
  if (!p.voice || p.muted || !audioSupported()) return;
  try {
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(crashSpeakText(text));
    u.lang = 'en-US'; u.rate = CRASH_TIMING.narrationRate; u.volume = Math.max(0.1, p.vol / 100);
    crashUseVoice(u);
    window.speechSynthesis.speak(u);
  } catch (err) {}
}
/* The student's chosen voice (Me › Settings › Voice), or the most natural US English one: the same as Explain It and Audio. */
function crashUseVoice(u){ try { var v = typeof audioVoice === 'function' ? audioVoice() : null; if (v) { u.voice = v; u.lang = v.lang; } } catch (err) {} }
function crashPrimeVoice(){   /* from a tap: phones only allow speech that a tap started */
  if (!crashVoiceOn()) return;
  try { var u = new SpeechSynthesisUtterance(' '); u.volume = 0; window.speechSynthesis.speak(u); } catch (err) {}
}
function crashHush(){ try { if (audioSupported()) window.speechSynthesis.cancel(); } catch (err) {} }

/* ================= share image ================= */
function crashWrap(cx, text, x, y, maxW, lineH){
  var words = text.split(' '), line = '', lines = [];
  words.forEach(function(w){ var t = line ? line + ' ' + w : w; if (cx.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t; });
  if (line) lines.push(line);
  lines.forEach(function(l, i){ cx.fillText(l, x, y + i * lineH); });
  return lines.length;
}
function crashLogo(){
  return fetch('logo.svg').then(function(r){ return r.text(); }).then(function(svg){
    return new Promise(function(res){
      var img = new Image();
      img.onload = function(){ res(img); }; img.onerror = function(){ res(null); };
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.replace('<svg ', '<svg width="240" height="240" '));
    });
  }).catch(function(){ return null; });
}
/* opts: {big:'4/5', line:'I saved 4/5 patients on RNJoy Prep 💚', sub:'patients saved'} */
function crashImage(opts){
  var fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('600 80px Lexend'), document.fonts.load('600 40px "Source Sans 3"')]).catch(function(){}) : Promise.resolve();
  return Promise.all([crashLogo(), fonts]).then(function(r){
    var logo = r[0], W = 1080, H = 1080, c = document.createElement('canvas');
    c.width = W; c.height = H;
    var cx = c.getContext('2d');
    var g = cx.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#0B5E5A'); g.addColorStop(1, '#0E7470');
    cx.fillStyle = g; cx.fillRect(0, 0, W, H);
    cx.strokeStyle = 'rgba(232,85,61,.35)'; cx.lineWidth = 8; cx.lineJoin = 'round'; cx.lineCap = 'round';   /* the logo’s heartbeat line, across the card */
    cx.beginPath(); cx.moveTo(0, 682); cx.lineTo(380, 682); cx.lineTo(420, 646); cx.lineTo(470, 722); cx.lineTo(520, 660); cx.lineTo(550, 682); cx.lineTo(W, 682); cx.stroke();
    var head = 'Lexend, "Source Sans 3", system-ui, sans-serif', body = '"Source Sans 3", system-ui, sans-serif';
    if (logo) cx.drawImage(logo, 80, 80, 120, 120);
    cx.textBaseline = 'middle'; cx.textAlign = 'left'; cx.font = '600 64px ' + head;
    var x = logo ? 230 : 80;
    [['RN', '#FFFFFF'], ['Joy', '#FFB3A1'], [' Prep', 'rgba(255,255,255,.8)']].forEach(function(p){ cx.fillStyle = p[1]; cx.fillText(p[0], x, 142); x += cx.measureText(p[0]).width; });
    cx.textAlign = 'center'; cx.textBaseline = 'alphabetic';
    cx.fillStyle = '#FFB3A1'; cx.font = '700 40px ' + body; cx.fillText('YOUR PATIENT IS CRASHING', W / 2, 330);
    cx.fillStyle = '#FFFFFF'; cx.font = '600 210px ' + head; cx.fillText(opts.big, W / 2, 540);
    cx.font = '600 40px ' + body; cx.fillStyle = 'rgba(255,255,255,.85)'; cx.fillText(opts.sub, W / 2, 600);
    cx.fillStyle = '#FFFFFF'; cx.font = '600 56px ' + head;
    var n = crashWrap(cx, opts.line, W / 2, 790, W - 160, 70);
    cx.fillStyle = '#FFE58A'; cx.font = '600 56px ' + head; cx.fillText('Can you beat me?', W / 2, 790 + n * 70 + 20);
    cx.fillStyle = '#FFFFFF'; cx.font = '700 44px ' + body; cx.fillText('rnjoyprep.com', W / 2, H - 70);
    cx.fillStyle = 'rgba(255,255,255,.7)'; cx.font = '400 26px ' + body; cx.fillText('Fictional patients. For study purposes only.', W / 2, H - 28);
    return new Promise(function(res, rej){ c.toBlob(function(b){ if (b) res(b); else rej(new Error('no image')); }, 'image/png'); });
  });
}
/* Phones get the share menu; desktops (or phones without image sharing) download the picture. Resolves 'shared', 'cancelled' or 'downloaded'. */
function crashShare(opts){
  return crashImage(opts).then(function(blob){
    var text = opts.line + ' Can you beat me?', file = null;
    try { file = new File([blob], 'rnjoy-prep-crashing.png', {type:'image/png'}); } catch (err) {}
    var phone = false;
    try { phone = window.matchMedia('(pointer: coarse)').matches; } catch (err) {}
    if (phone && file && navigator.canShare && navigator.share && navigator.canShare({files:[file]})) {
      return navigator.share({files:[file], title:'RNJoy Prep', text:text + ' ' + opts.url}).then(function(){ return 'shared'; }, function(err){ return err && err.name === 'AbortError' ? 'cancelled' : crashDownload(blob); });
    }
    return crashDownload(blob);
  });
}
function crashDownload(blob){
  var url = URL.createObjectURL(blob), a = document.createElement('a');
  a.href = url; a.download = 'rnjoy-prep-crashing.png';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(function(){ URL.revokeObjectURL(url); }, 4000);
  return 'downloaded';
}
function CrashShareBtn(props){
  var s = useState(''); var msg = s[0], setMsg = s[1];
  function go(){
    setMsg('Making your image…');
    crashShare(props.share).then(function(r){ setMsg(r === 'downloaded' ? 'Image saved to your downloads.' : r === 'shared' ? 'Shared. Thanks for spreading the word! 💚' : ''); },
      function(){ setMsg('Sorry, the image couldn’t be made on this device.'); });
  }
  return e('div', {className:'stack', style:{gap:'8px'}},
    e('button', {className:'btn btn-ghost btn-block', onClick:go}, '📤 Share your result'),
    msg ? e('p', {className:'small muted', role:'status', style:{textAlign:'center'}}, msg) : null);
}
function crashShareFor(results){
  var saved = results.filter(function(r){ return r.ok; }).length;
  if (results.length === 1) {
    var n = results[0].n;
    return {big:'#' + n, sub:saved ? 'patient saved 💚' : 'patient lost this time', line:saved ? 'I saved Patient #' + n + ' on RNJoy Prep 💚' : 'Patient #' + n + ' crashed on me on RNJoy Prep.', url:'https://www.rnjoyprep.com/patient/' + n + '/'};   /* a plain link: Instagram can cut what comes after # (scripts/build-links.js) */
  }
  return {big:saved + '/' + results.length, sub:'patients saved', line:'I saved ' + saved + '/' + results.length + ' patients on RNJoy Prep 💚', url:'https://www.rnjoyprep.com/'};
}

/* ================= small pieces ================= */
function CrashControls(props){
  var p = props.prefs;
  function set(v){ props.setPrefs(Object.assign({}, p, v)); }
  var c = props.compact;   /* compact: icons only, one row (while a patient is on screen) */
  return e('div', {className:'crash-controls' + (c ? ' compact' : ''), role:'group', 'aria-label':'Sound settings'},
    e('button', {className:'chip', 'aria-pressed':p.muted, 'aria-label':c ? 'Mute sound' : null, onClick:function(){ CrashSound.unlock(); set({muted:!p.muted}); if (!p.muted) crashHush(); }},
      e('span', {'aria-hidden':'true'}, p.muted ? '🔇' : '🔊'), c ? null : p.muted ? ' Muted' : ' Sound on'),
    e('label', {className:'crash-vol'}, e('span', {className:'sr-only'}, 'Volume'),
      e('input', {type:'range', min:0, max:100, step:5, value:p.vol, disabled:p.muted, 'aria-label':'Volume',
        onChange:function(ev){ CrashSound.unlock(); set({vol:+ev.target.value}); }, onPointerUp:function(){ CrashSound.beep(); }, onKeyUp:function(){ CrashSound.beep(); }})),
    audioSupported() ? e('button', {className:'chip', 'aria-pressed':p.voice, 'aria-label':c ? 'Read aloud' : null, onClick:function(){ if (p.voice) crashHush(); set({voice:!p.voice}); }},
      e('span', {'aria-hidden':'true'}, '🗣'), c ? (p.voice ? ' On' : ' Off') : p.voice ? ' Read aloud: On' : ' Read aloud: Off') : null);
}
function CrashNote(){ return e('p', {className:'note'}, CRASH_NOTE); }
function CrashRule(props){
  return e('div', {className:'crash-rule'}, e('span', {className:'eyebrow'}, 'Rule card'), e('b', null, props.rule));
}
function CrashVital(props){
  var v = props.v, flag = v[2], m = /^(\S+)\s+(.+)$/.exec(v[1]);   /* '98/60 mmHg': the number big, the unit small */
  return e('div', {className:'crash-vital' + (flag ? ' off' : '') + (props.danger ? ' danger' : '')},
    e('span', {className:'crash-vk'}, v[0]),
    e('b', {className:'num'}, m ? m[1] : v[1], flag ? e('span', {'aria-hidden':'true'}, flag === 'up' ? ' ↑' : ' ↓') : null, m ? e('span', {className:'crash-unit'}, ' ' + m[2]) : null),
    flag ? e('span', {className:'sr-only'}, flag === 'up' ? ' (high)' : ' (low)') : null);
}
function CrashVideo(props){
  var u = crashVideo(props.patient);
  return u ? e('a', {className:'crash-video small', href:u, target:'_blank', rel:'noopener noreferrer'}, '▶ Watch the episode') : null;
}

/* ================= screens ================= */
function CrashLobby(props){
  var st = props.stats, played = st.saved + st.lost, link = props.link != null ? CRASH_BY[props.link] : null;
  useEffect(function(){   /* back from a patient picked in the list: scroll to that patient */
    if (props.scrollN == null) return;
    var el = document.getElementById('crash-li-' + props.scrollN);
    if (el) { try { el.scrollIntoView({block:'center'}); } catch (err) {} try { el.focus({preventScroll:true}); } catch (err) {} }
  }, []);
  return e(React.Fragment, null,
    e(BackBtn, {label:props.backLabel, onClick:props.onExit}),
    e('section', {className:'crash-hero'},
      e('span', {className:'eyebrow'}, 'Simulate · Emergency drill'),
      e('h1', null, 'Your Patient Is Crashing'),
      e('p', null, 'A patient is going downhill fast. Read the vitals, then choose what you do FIRST. You have 10 seconds.')),
    props.link != null ? e('div', {className:'panel crash-link'},
      link ? e(React.Fragment, null,
        e('span', {className:'eyebrow'}, 'From the video'),
        e('h2', null, 'Patient #' + link.n + ' is crashing'),
        e('button', {className:'btn btn-primary btn-block', onClick:function(){ props.startOne(link.n); }}, '🚨 Start Patient #' + link.n))
      : e('p', null, 'Patient #' + props.link + ' isn’t here yet. Try one of the patients below.'),
      link && !crashFree(link.n) && link.n !== props.pass ? e('p', {className:'small muted lock-note', style:{margin:0}}, e(LockIcon), ' A Premium patient: watch it start, then unlock it. Patients #1–#' + FREE.crashPatients + ' are free.') : null) : null,
    e('div', {className:'stack', style:{gap:'12px'}},
      e('button', {className:'btn btn-primary btn-block btn-main crash-start', onClick:props.startShift}, '🚨 Start shift', e('span', {className:'small'}, ' · ' + CRASH_SHIFT_N + ' patients'), featureLocked('crashShift') ? ' ' : null, lockMark(featureLocked('crashShift'))),
      e('button', {className:'btn btn-ghost btn-block', onClick:function(){ props.startOne(null); }}, 'Just one patient')),
    e(CrashControls, {prefs:props.prefs, setPrefs:props.setPrefs}),
    e('div', {className:'arcade-hud num'},
      e('div', {className:'hud-cell'}, e('span', null, 'Saved'), e('b', null, String(st.saved))),
      e('div', {className:'hud-cell'}, e('span', null, 'Accuracy'), e('b', null, played ? pct(st.saved, played) + '%' : '–')),
      e('div', {className:'hud-cell'}, e('span', null, 'Save streak'), e('b', null, String(st.streak)), st.best ? e('span', {className:'crash-best'}, 'Best ' + st.best) : null)),
    e('div', {className:'panel'},
      e('span', {className:'eyebrow'}, 'Badges'),
      e('div', {className:'crash-badges'}, CRASH_BADGES.map(function(b){
        var got = !!st.badges[b.n];
        return e('div', {key:b.n, className:'crash-badge' + (got ? ' got' : '')},
          e('span', {className:'crash-badge-ic', 'aria-hidden':'true'}, got ? b.icon : '🔒'),
          e('b', null, b.name), e('span', {className:'small muted'}, got ? 'Earned' : b.n + ' saves'));
      }))),
    e('div', {className:'stack', style:{gap:'8px'}},
      e('h2', null, 'Pick a patient'),
      e('p', {className:'muted'}, 'Patient #N matches video episode #N.' + (isPremium() ? '' : ' On the Free plan, patients #1–#' + FREE.crashPatients + ' are yours to replay as often as you like.'))),
    e('div', {className:'list'}, CRASH.map(function(p){
      var b = st.byN[p.n];
      return e('button', {key:p.n, id:'crash-li-' + p.n, className:'li', onClick:function(){ props.startOne(p.n, 'list'); }},
        e('span', {className:'crash-num', 'aria-hidden':'true'}, '#' + p.n),
        e('span', {className:'grow'},
          e('span', {className:'row between'}, e('b', null, 'Patient #' + p.n, ' ', lockMark(!crashFree(p.n))), b ? e('span', {className:'pill ' + (b.last === 'saved' ? 'good' : 'bad')}, b.last === 'saved' ? 'Saved' : 'Missed') : null),
          e('span', {className:'small muted'}, p.alert)));
    })),
    e(CrashNote));
}

/* Cold open: boom and riser, the alarm, then the title slams in. A tap skips ahead. */
function CrashTitle(props){
  var s = useState(false); var shown = s[0], setShown = s[1];
  useEffect(function(){
    var T = CRASH_TIMING, t = [];
    CrashSound.coldOpen();
    t.push(setTimeout(function(){ CrashSound.alarm(); }, T.titleAlarmAt));
    t.push(setTimeout(function(){ setShown(true); CrashSound.titleSlam(); }, T.titleSlamAt));
    t.push(setTimeout(props.onDone, T.titleSlamAt + T.titleHold));
    return function(){ t.forEach(clearTimeout); };
  }, []);
  return e('button', {className:'crash-title' + (shown ? ' slam' : ''), onClick:props.onDone, 'aria-label':'Your patient is crashing, number ' + props.n},
    e('span', {className:'crash-title-in'},
      e('span', {className:'crash-title-top'}, 'YOUR PATIENT IS CRASHING'),
      e('span', {className:'crash-title-n num'}, '#' + props.n),
      props.label ? e('span', {className:'crash-title-sub'}, props.label) : null));
}

/* Read-aloud for a patient: the scene, each vital, the 4 options, then "What do you do first?". */
var CRASH_SAY = {HR:'Heart rate', BP:'Blood pressure', RR:'Respiratory rate', SpO2:'Oxygen saturation', Temp:'Temperature', Glucose:'Blood glucose', FHR:'Fetal heart rate', aPTT:'A P T T', INR:'I N R'};
function crashSayVital(v){
  var t = v[1].replace(/(\d+)\/(\d+)/, '$1 over $2').replace('bpm', 'beats per minute').replace(' mmHg', '').replace('/min', 'per minute').replace('%', ' percent')
    .replace(/°F/g, ' degrees Fahrenheit').replace(/°C/g, ' degrees Celsius').replace('mg/dL', 'milligrams per deciliter').replace('mEq/L', 'milliequivalents per liter').replace(/ sec$/, ' seconds');
  return (CRASH_SAY[v[0]] || v[0]) + ', ' + t + (v[2] ? ', ' + (v[2] === 'up' ? 'high' : 'low') : '') + '.';
}
function crashVoiceOn(){ var p = CrashSound.prefs(); return p.voice && !p.muted && audioSupported(); }
function crashUtter(text){
  try { var u = new SpeechSynthesisUtterance(crashSpeakText(text)); u.lang = 'en-US'; u.rate = CRASH_TIMING.narrationRate; u.volume = Math.max(0.1, CrashSound.prefs().vol / 100); crashUseVoice(u); return u; } catch (err) { return null; }
}
function crashDanger(p){   /* the label of the most dangerous vital (the red box) */
  var d = p.vitals.filter(function(v){ return v[0] === p.danger && v[2]; })[0] || p.vitals.filter(function(v){ return v[2]; })[0];
  return d ? d[0] : null;
}
function crashHr(p){ var v = p.vitals.filter(function(x){ return x[0] === 'HR'; })[0]; return v ? parseInt(v[1], 10) || 80 : 80; }

/* Stages: 0 = the scene typing out, 1 = the alert banner, 2…V+1 = the vitals, then the 4 options one by one, then "What do you do FIRST?", then the countdown.
 * No narration: each part comes in on a timer (CRASH_TIMING), and the countdown starts 2 seconds after the question shows.
 * Narration on: each vital, each option and the question appear as they start being read, with a short pause between them, and the countdown starts when
 * "What do you do first?" has finished (its end event). If speech fails or never starts, it switches to the no-narration timing.
 * The options can be tapped as soon as they show; a tap stops the speech and goes straight to the result. */
function CrashCase(props){
  var p = props.patient, T = CRASH_TIMING, V = p.vitals.length, BANNER = 1, OPTS = V + 2, ASK = V + 6, COUNT = V + 7, total = T.countdownSecs * 1000;
  var reduced = crashReduced(), danger = crashDanger(p), hr = crashHr(p);
  var sg = useState(0); var stage = sg[0], setStage = sg[1];
  var md = useState(crashVoiceOn() && !props.teaser ? 'voice' : 'timer'); var mode = md[0], setMode = md[1];
  var ty = useState(reduced ? p.scene.length : 0); var typed = ty[0], setTyped = ty[1];
  var lf = useState(total); var left = lf[0], setLeft = lf[1];
  var done = useRef(false), alive = useRef(true), run = useRef(0), utters = useRef([]), qRef = useRef(null), prev = useRef(0), later = useRef([]);
  function finish(letter){ if (done.current) return; done.current = true; run.current = 0; crashHush(); props.onAnswer(letter); }
  function fallback(){ if (!alive.current || done.current || !run.current) return; run.current = 0; crashHush(); setMode('timer'); }
  function reveal(s){ setStage(function(cur){ return Math.max(cur, s); }); }
  useEffect(function(){   /* the background bed plays through the whole patient; leaving the screen stops it and any speech */
    CrashSound.bedStart(hr, true, mode === 'voice' ? 0.6 : 1);
    return function(){ alive.current = false; run.current = 0; crashHush(); CrashSound.bedStop(0.08); later.current.forEach(clearTimeout); };
  }, []);
  useEffect(function(){   /* the scene types out with soft keystroke ticks (paced by the clock, so it doesn't drift), then the banner drops in */
    if (typed >= p.scene.length) { reveal(BANNER); return; }
    var start = Date.now(), shown = typed;
    var iv = setInterval(function(){
      var n = Math.min(p.scene.length, typed + Math.floor((Date.now() - start) / T.typePerChar));
      if (n > shown) { if (p.scene.slice(shown, n).trim()) CrashSound.keystroke(); shown = n; setTyped(n); }
    }, 15);
    return function(){ clearInterval(iv); };
  }, [typed >= p.scene.length]);
  useEffect(function(){   /* a sound for each part as it appears */
    for (var s = prev.current + 1; s <= stage; s++) {
      if (s === BANNER) CrashSound.warningHit();
      else if (s > BANNER && s < OPTS) { var v = p.vitals[s - 2]; CrashSound.vital(!v[2] ? 'normal' : v[0] === danger ? 'danger' : 'abnormal'); }
      else if (s >= OPTS && s < ASK) CrashSound.optionTick(s - OPTS);
      else if (s === ASK) CrashSound.questionHit();
    }
    prev.current = stage;
    if (stage === ASK) try { if (qRef.current) qRef.current.focus({preventScroll:true}); } catch (err) {}
  }, [stage]);
  useEffect(function(){   /* narration on */
    if (mode !== 'voice') return;
    var me = run.current = Date.now(), wd = null, gap = null;
    var parts = [{t:p.scene + ' ' + p.alert, s:0}]
      .concat(p.vitals.map(function(v, i){ return {t:crashSayVital(v), s:i + 2}; }))
      .concat(p.options.map(function(o, i){ return {t:CRASH_LETTERS[i] + ': ' + o + '.', s:OPTS + i}; }))
      .concat([{t:'What do you do first?', s:ASK}]);
    function live(){ return alive.current && !done.current && run.current === me; }
    function say(i){
      if (!live()) return;
      if (i >= parts.length) { clearTimeout(wd); reveal(COUNT); return; }
      var part = parts[i], started = false, u = crashUtter(part.t);
      if (!u) { fallback(); return; }
      utters.current.push(u);   /* kept so the browser doesn't drop the utterance before its end event */
      u.onstart = function(){ if (!live()) return; started = true; reveal(part.s); clearTimeout(wd); wd = setTimeout(fallback, 5000 + part.t.length * 120); };
      u.onend = function(){ if (!live()) return; clearTimeout(wd); if (i + 1 < parts.length) gap = setTimeout(function(){ say(i + 1); }, T.narrationPause); else say(i + 1); };
      u.onerror = function(){ if (live()) fallback(); };
      clearTimeout(wd); wd = setTimeout(function(){ if (!started) fallback(); }, 3000);   /* no voice, or speech blocked: use the no-narration timing */
      try { window.speechSynthesis.speak(u); } catch (err) { fallback(); }
    }
    try { window.speechSynthesis.cancel(); } catch (err) {}
    say(0);
    return function(){ clearTimeout(wd); clearTimeout(gap); };
  }, [mode]);
  useEffect(function(){   /* no narration (or speech failed): each part on a timer; the scene typing brings in the banner */
    if (mode !== 'timer' || stage < BANNER || stage >= COUNT) return;
    if (props.teaser) { var tt = setTimeout(props.onTeaserEnd, T.bannerToVitals + 1000); return function(){ clearTimeout(tt); }; }   /* a Premium patient's teaser: the title, scene and alert banner, then the upgrade card */
    var wait = stage === BANNER ? T.bannerToVitals : stage < OPTS - 1 ? T.vitalGap : stage === OPTS - 1 ? T.vitalsToOptions : stage < ASK - 1 ? T.optionGap : stage === ASK - 1 ? T.optionsToQuestion : T.questionToCountdown;
    var t = setTimeout(function(){ reveal(stage + 1); }, wait);
    return function(){ clearTimeout(t); };
  }, [mode, stage]);
  useEffect(function(){   /* the countdown: ticking clock, the heartbeat speeding up and the drone rising */
    if (stage < COUNT) return;
    var end = Date.now() + total, shown = T.countdownSecs + 1;
    CrashSound.bedRate(hr * T.countdownHeartRise, T.countdownSecs); CrashSound.droneRise(T.countdownSecs);
    function step(){
      var l = Math.max(0, end - Date.now()), sec = Math.ceil(l / 1000);
      setLeft(l);
      if (sec < shown && sec > 0) { shown = sec; CrashSound.clockTick(sec % 2 === 0); }
      if (l <= 0) { clearInterval(iv); finish(null); }
    }
    var iv = setInterval(step, 50); step();
    return function(){ clearInterval(iv); };
  }, [stage >= COUNT]);
  var counting = stage >= COUNT, secsLeft = Math.ceil(left / 1000), hurry = counting && secsLeft <= 3;
  return e(React.Fragment, null,
    e('div', {className:'row between'},
      e(BackBtn, {label:'Stop', onClick:props.onExit}),
      e('span', {className:'pill num'}, props.label || 'Patient #' + p.n)),
    e('div', {className:'crash-alert' + (stage >= BANNER ? ' in' : ''), role:stage >= BANNER ? 'alert' : null, 'aria-hidden':stage >= BANNER ? null : 'true'}, p.alert),
    e('p', {className:'crash-scene'}, e('span', {className:'sr-only'}, p.scene), e('span', {'aria-hidden':'true'}, p.scene.slice(0, typed), typed < p.scene.length ? e('span', {className:'crash-caret'}, '▍') : null)),
    e('div', {className:'crash-vitals', 'aria-label':'Vital signs'}, p.vitals.slice(0, Math.max(0, Math.min(stage - 1, V))).map(function(v, i){ return e(CrashVital, {key:i, v:v, danger:v[0] === danger}); })),
    stage >= OPTS ? e('div', {className:'stack crash-ask'},
      e('div', {className:'row between crash-q' + (stage >= ASK ? ' in' : ''), 'aria-hidden':stage >= ASK ? null : 'true'},   /* space kept, so the options don’t move when the question appears */
        e('h2', {ref:qRef, tabIndex:-1}, 'What do you do FIRST?'),
        e('span', {key:counting ? secsLeft : 'wait', className:'crash-count num' + (counting ? ' on' : '') + (hurry ? ' hurry' : ''), 'aria-label':secsLeft + ' seconds left'}, secsLeft)),
      e('div', {className:'crash-timer' + (hurry ? ' hurry' : ''), 'aria-hidden':'true', style:stage >= ASK ? null : {visibility:'hidden'}}, e('i', {style:{width:(left / total * 100) + '%'}})),
      e('div', {className:'opts'}, p.options.slice(0, stage - OPTS + 1).map(function(o, i){   /* each option appears on its own beat */
        return e('button', {key:i, className:'opt crash-opt', onClick:function(){ finish(CRASH_LETTERS[i]); }},
          e('span', {className:'opt-top'}, e('span', {className:'letter'}, CRASH_LETTERS[i]), e('span', null, o)));
      }))) : null,
    e(CrashNote));
}

/* The heart rate on the monitor settling toward a safer number after a correct first action (the bed's beeps slow with it). */
function CrashSettle(props){
  var from = props.from, to = props.to, dur = CRASH_TIMING.settleSecs * 1000;
  var s = useState(crashReduced() ? to : from); var hr = s[0], setHr = s[1];
  useEffect(function(){
    if (crashReduced() || from === to) { setHr(to); return; }
    var start = null, raf = 0;
    function step(ts){
      if (start == null) start = ts;
      var k = Math.min(1, (ts - start) / dur), ease = 1 - Math.pow(1 - k, 3);
      setHr(Math.round(from + (to - from) * ease));
      if (k < 1) raf = requestAnimationFrame(step);
    }
    raf = requestAnimationFrame(step);
    return function(){ cancelAnimationFrame(raf); };
  }, []);
  return e('div', {className:'crash-settle' + (hr === to ? ' calm' : '')},
    e('span', {className:'crash-heart', 'aria-hidden':'true'}, '♥'),
    e('span', null, e('span', {className:'crash-vk'}, 'HR'), e('b', {className:'num'}, hr, ' bpm')),
    e('span', {className:'sr-only', role:'status'}, 'Heart rate settling to ' + to + ' beats per minute'));
}

/* Correct: silence for a beat, the "resolve" chord, the heartbeat slowing, "Patient stabilized" glowing in, then the rationale.
 * Wrong or time out: a low drone and a thud, then why. Then the rule card stamps down, then the Next button. */
function CrashResult(props){
  var p = props.patient, pick = props.pick, ok = pick === p.answer, right = p.options[CRASH_LETTERS.indexOf(p.answer)], T = CRASH_TIMING, hr = crashHr(p);
  var ph = useState(0); var phase = ph[0], setPhase = ph[1];   /* 0 silence (correct only), 1 verdict, 2 rationale, 3 rule card, 4 Next */
  useEffect(function(){
    var t = [], at = ok ? T.silenceBeat : 0;
    function later(ms, fn){ t.push(setTimeout(fn, ms)); }
    CrashSound.bedStop(ok ? 0.05 : 0.15);
    later(at, function(){
      setPhase(1);
      if (ok) { CrashSound.resolve(props.combo); crashVibrate(60); CrashSound.bedStart(hr, false, 0.8); CrashSound.bedRate(p.stableHr || 90, T.settleSecs); later(T.bedAfterSave, function(){ CrashSound.bedStop(1); }); }
      else { CrashSound.flatline(); CrashSound.thud(0.25); crashVibrate([90, 60, 90]); }
    });
    later(at + T.verdictToRationale, function(){
      setPhase(2);
      var say = ok ? 'Patient stabilized. ' + p.rationale
        : (pick ? 'Not first. ' + (p.wrong && p.wrong[pick] || '') : 'Time’s up. ') + ' The right first action: ' + right + '. ' + p.rationale;
      crashSpeak(say + ' Rule: ' + p.rule.toLowerCase());
    });
    later(at + T.verdictToRationale + T.rationaleToRule, function(){ setPhase(3); CrashSound.stamp(); });
    later(at + T.verdictToRationale + T.rationaleToRule + T.ruleToNext, function(){ setPhase(4); });
    return function(){ t.forEach(clearTimeout); CrashSound.bedStop(0.3); };
  }, []);
  return e(React.Fragment, null,
    e('div', {className:'row between'},
      e(BackBtn, {label:'Stop', onClick:props.onExit}),
      e('span', {className:'pill num'}, props.label || 'Patient #' + p.n)),
    phase < 1 ? e('div', {className:'crash-hush', 'aria-hidden':'true'}) : ok ? e('div', {className:'stack'},
      e('div', {className:'verdict good crash-verdict crash-glow', role:'status'}, 'Patient stabilized 💚'),
      e(CrashSettle, {from:hr, to:p.stableHr || 90}),
      phase >= 2 ? e('div', {className:'panel crash-fade'}, e('span', {className:'eyebrow'}, 'You chose ' + pick + ': ' + right), e('p', null, p.rationale)) : null)
    : e('div', {className:'stack'},
      e('div', {className:'verdict bad crash-verdict crash-shake', role:'status'}, pick ? '⚠ Not the first move' : '⏱ Time’s up'),
      phase >= 2 ? e('div', {className:'panel crash-why crash-fade'},
        pick ? e('div', null, e('span', {className:'eyebrow'}, 'You chose ' + pick + ': ' + p.options[CRASH_LETTERS.indexOf(pick)]), e('p', null, (p.wrong && p.wrong[pick]) || 'That isn’t the first priority here.'))
          : e('p', null, 'When a patient is crashing, waiting counts as a miss. Decide fast, then act.'),
        e('div', null, e('span', {className:'eyebrow good-text'}, 'Right first action: ' + p.answer + ' · ' + right), e('p', null, p.rationale))) : null),
    phase >= 3 ? e('div', {className:'crash-stamp'}, e(CrashRule, {rule:p.rule})) : null,
    phase >= 3 ? props.fresh.map(function(b){ return e('div', {key:b.n, className:'crash-newbadge', role:'status'}, e('span', {'aria-hidden':'true'}, b.icon), e('b', null, 'New badge: ' + b.name), e('span', {className:'small'}, b.n + ' patients saved')); }) : null,
    phase >= 4 && props.single ? e('div', {className:'panel crash-end crash-fade', role:'status'},
      e('b', {className:ok ? 'good-text' : 'bad-text'}, ok ? 'Patient stabilized 💚' : 'Patient lost'),
      e('span', {className:'small muted num'}, 'Total saves: ' + props.single.saved + ' · Save streak: ' + props.single.streak)) : null,
    phase >= 4 && props.single ? e('div', {className:'btn-pair crash-fade'},
      e('button', {className:'btn btn-primary', onClick:props.onAnother}, 'Play another'),
      e('button', {className:'btn btn-ghost', onClick:props.onBack || props.onExit}, props.backText || 'Back to menu')) : null,
    phase >= 4 && !props.single ? e('button', {className:'btn btn-primary btn-block crash-fade', onClick:props.onNext}, props.nextLabel) : null,
    phase >= 4 && props.share ? e(CrashShareBtn, {share:props.share}) : null,
    phase >= 4 ? e(CrashVideo, {patient:p}) : null,
    e(CrashNote));
}

function CrashSummary(props){
  var res = props.results, saved = res.filter(function(r){ return r.ok; }).length, missed = res.length - saved;
  var cs = useState(0); var count = cs[0], setCount = cs[1];
  var rules = [];
  res.forEach(function(r){ var rule = CRASH_BY[r.n].rule; if (rules.indexOf(rule) === -1) rules.push(rule); });
  useEffect(function(){   /* a short victory sting, then the score counts up with ticks */
    var t = [setTimeout(function(){ CrashSound.victory(); }, 200)];
    for (var i = 1; i <= saved; i++) (function(i){ t.push(setTimeout(function(){ setCount(i); CrashSound.scoreTick(i); }, 600 + i * CRASH_TIMING.scoreTickGap)); })(i);
    return function(){ t.forEach(clearTimeout); };
  }, []);
  return e(React.Fragment, null,
    e(BackBtn, {label:'Crashing', onClick:props.onLobby}),
    e('section', {className:'crash-hero'},
      e('span', {className:'eyebrow'}, 'Shift complete'),
      e('h1', {className:'num', 'aria-label':saved + ' of ' + res.length + ' patients saved'}, count + '/' + res.length + ' patients saved'),
      e('p', null, saved === res.length ? 'A perfect shift. Every patient went home. 💚' : saved >= 3 ? 'Strong shift. Review the ones you missed and go again.' : 'Tough shift. Review the misses: every rule you learn makes the next shift easier.')),
    e('div', {className:'arcade-hud num'},
      e('div', {className:'hud-cell'}, e('span', null, 'Saved'), e('b', null, String(saved))),
      e('div', {className:'hud-cell'}, e('span', null, 'Lost'), e('b', null, String(missed))),
      e('div', {className:'hud-cell'}, e('span', null, 'Save streak'), e('b', null, String(props.stats.streak)))),
    e('div', {className:'list'}, res.map(function(r, i){
      var p = CRASH_BY[r.n];
      return e('div', {key:i, className:'li'},
        e('span', {className:'crash-num', 'aria-hidden':'true'}, '#' + p.n),
        e('span', {className:'grow'}, e('b', null, 'Patient #' + p.n), e('span', {className:'small muted'}, p.alert)),
        e('span', {className:'pill ' + (r.ok ? 'good' : 'bad')}, r.ok ? 'Saved' : 'Lost'));
    })),
    e('div', {className:'panel'},
      e('span', {className:'eyebrow'}, 'Rules learned'),
      e('div', {className:'crash-rules'}, rules.map(function(r){ return e('span', {key:r, className:'crash-rule-chip'}, r); }))),
    missed ? e('button', {className:'btn btn-primary btn-block', onClick:props.onReview}, 'Review missed (' + missed + ')') : null,
    e('button', {className:missed ? 'btn btn-ghost btn-block' : 'btn btn-primary btn-block', onClick:props.onAgain}, '🚨 Start another shift'),
    e(CrashShareBtn, {share:crashShareFor(res)}),
    e(CrashNote));
}

function CrashReview(props){
  var missed = props.results.filter(function(r){ return !r.ok; });
  return e(React.Fragment, null,
    e(BackBtn, {label:'Shift summary', onClick:props.onBack}),
    e(Heading, {eyebrow:'Review missed', title:missed.length === 1 ? '1 patient to review' : missed.length + ' patients to review'}),
    missed.map(function(r, i){
      var p = CRASH_BY[r.n], right = p.options[CRASH_LETTERS.indexOf(p.answer)];
      return e('div', {key:i, className:'panel'},
        e('div', {className:'row between'}, e('b', null, 'Patient #' + p.n), e('span', {className:'pill bad'}, p.alert)),
        e('p', {className:'small muted'}, p.scene),
        e('p', null, e('b', null, 'You: '), r.pick ? r.pick + ' · ' + p.options[CRASH_LETTERS.indexOf(r.pick)] : 'Ran out of time'),
        r.pick && p.wrong && p.wrong[r.pick] ? e('p', {className:'small'}, p.wrong[r.pick]) : null,
        e('p', null, e('b', {className:'good-text'}, 'First: '), p.answer + ' · ' + right),
        e('p', {className:'small'}, p.rationale),
        e(CrashRule, {rule:p.rule}),
        e('button', {className:'btn btn-ghost btn-block', onClick:function(){ props.retry(p.n); }}, 'Try Patient #' + p.n + ' again'),
        e(CrashVideo, {patient:p}));
    }),
    e(CrashNote));
}

/* A Premium patient after its teaser, or Shift mode on the Free plan. Not signed in: a sign-up prompt comes first. */
function CrashLocked(props){
  var plan = React.useContext(PlanCtx), acct = useAccount();
  var title = props.feature === 'crashShift' ? 'Shift mode is Premium' : 'Patient #' + props.n + ' is a Premium patient';
  return e(React.Fragment, null,
    e(BackBtn, {label:'Crashing', onClick:props.onLobby}),
    e(Heading, {eyebrow:'Your Patient Is Crashing', title:title, sub:'Patients #1–#' + FREE.crashPatients + ' are free, with unlimited replays. Premium unlocks every patient and Shift mode.'}),
    !acct.session ? e('div', {className:'panel stack'},
      e('h2', {style:{margin:0}}, 'Create your free account'),
      e('p', {style:{margin:0}}, 'Sign up free to keep playing patients #1–#' + FREE.crashPatients + ', then upgrade whenever you’re ready to save every patient.'),
      e('button', {className:'btn btn-primary btn-block', onClick:function(){ plan.openAccount('signup'); }}, 'Sign up free')) : null,
    e(UpgradeCard, {title:props.feature === 'crashShift' ? 'Unlock Shift mode' : 'Unlock Patient #' + props.n + ' and every other patient'}),
    e('button', {className:'btn btn-ghost btn-block', onClick:props.onFree}, 'Play a free patient'),
    e(CrashNote));
}

/* ================= the mode ================= */
/* props.start: a patient number from a #crash-N link (or null). props.onExit / props.backLabel: where Back goes. */
function CrashMode(props){
  var s1 = useState(crashLoad); var stats = s1[0], setStats = s1[1];
  var s2 = useState(CrashSound.prefs); var prefs = s2[0], setPrefsState = s2[1];
  var s3 = useState({view:'lobby'}); var v = s3[0], setV = s3[1];   /* view: lobby, title, case, result, summary, review, locked */
  var s4 = useState(null); var run = s4[0], setRun = s4[1];   /* {mode:'one'|'shift', queue:[n…], i, results:[{n, pick, ok}]} */
  useEffect(function(){ crashStore(stats); }, [stats]);
  useEffect(function(){ return function(){ crashHush(); CrashSound.bedStop(0.2); }; }, []);
  function setPrefs(p){ CrashSound.setPrefs(p); setPrefsState(p); }
  function begin(r){
    CrashSound.unlock(); crashHush(); crashPrimeVoice();
    if (r.mode === 'shift' && featureLocked('crashShift')) { setRun(null); setV({view:'locked', feature:'crashShift', key:Date.now()}); return; }
    setRun(r); setV({view:'title', key:Date.now()});
    try { window.scrollTo(0, 0); } catch (err) {}
  }
  function startShift(){ begin({mode:'shift', queue:crashQueue(CRASH_SHIFT_N), i:0, results:[]}); }
  function startOne(n, from){
    var pool = crashFreeList().length ? crashFreeList() : CRASH;
    var pick = n != null && CRASH_BY[n] ? n : pool[Math.floor(Math.random() * pool.length)].n;
    begin({mode:crashFree(pick) || pick === props.pass ? 'one' : 'teaser', from:from || null, queue:[pick], i:0, results:[]});   /* pass: the free Topic Track’s bonus patient */
  }
  function onAnswer(pick){
    var n = run.queue[run.i], ok = pick === CRASH_BY[n].answer, rec = crashRecord(stats, n, ok);
    var results = run.results.concat([{n:n, pick:pick, ok:ok}]);
    var last = run.mode === 'shift' && run.i === run.queue.length - 1;
    if (last) {
      var saved = results.filter(function(r){ return r.ok; }).length;
      rec.stats.shifts++; rec.stats.bestShift = Math.max(rec.stats.bestShift, saved);
    }
    setStats(rec.stats);
    setRun(Object.assign({}, run, {results:results}));
    setV({view:'result', pick:pick, fresh:rec.fresh, combo:rec.stats.streak, key:Date.now()});
    try { window.scrollTo(0, 0); } catch (err) {}
  }
  function next(){
    CrashSound.unlock(); crashHush(); CrashSound.bedStop(0.2); crashPrimeVoice();
    if (run.mode === 'shift' && run.i === run.queue.length - 1) { setV({view:'summary'}); try { window.scrollTo(0, 0); } catch (err) {} return; }
    var q = run.mode === 'one' ? run.queue.concat([crashNextPlayable(run.queue[run.i])]) : run.queue;
    setRun(Object.assign({}, run, {queue:q, i:run.i + 1, results:run.mode === 'one' ? [] : run.results}));
    setV({view:'title', key:Date.now()});
    try { window.scrollTo(0, 0); } catch (err) {}
  }
  function toLobby(){ crashHush(); CrashSound.bedStop(0.2); setRun(null); setV({view:'lobby'}); }
  function toList(n){ crashHush(); CrashSound.bedStop(0.2); setRun(null); setV({view:'lobby', scrollN:n, key:Date.now()}); }
  var n = run ? run.queue[run.i] : null, patient = n != null ? CRASH_BY[n] : null;
  var label = run && run.mode === 'shift' ? 'Patient ' + (run.i + 1) + ' of ' + run.queue.length : null;
  var controls = e(CrashControls, {prefs:prefs, setPrefs:setPrefs, compact:true});
  var body;
  if (!CRASH.length) body = e(React.Fragment, null, e(BackBtn, {label:props.backLabel, onClick:props.onExit}), e('p', null, 'No patients yet.'));
  else if (v.view === 'title' && patient) body = e(CrashTitle, {key:v.key, n:patient.n, label:label, onDone:function(){ setV({view:'case', key:Date.now()}); }});
  else if (v.view === 'case' && patient) body = e(React.Fragment, null, controls,
    e(CrashCase, {key:v.key, patient:patient, label:label, onAnswer:onAnswer, onExit:toLobby,
      teaser:run.mode === 'teaser', onTeaserEnd:function(){ crashHush(); CrashSound.bedStop(0.2); setV({view:'locked', feature:'crashAll', n:patient.n, key:Date.now()}); try { window.scrollTo(0, 0); } catch (err) {} }}));
  else if (v.view === 'result' && patient) body = e(React.Fragment, null, controls,
    e(CrashResult, {key:v.key, patient:patient, pick:v.pick, fresh:v.fresh || [], combo:v.combo, label:label, onExit:toLobby, onNext:next,
      nextLabel:run.mode === 'shift' && run.i === run.queue.length - 1 ? 'See shift summary' : 'Next patient →',
      share:run.mode === 'one' ? crashShareFor(run.results.slice(-1)) : null,
      single:run.mode === 'one' ? {saved:stats.saved, streak:stats.streak} : null,
      onAnother:function(){ CrashSound.bedStop(0.2); startOne(crashNextPlayable(run.queue[run.i]), run.from); },
      backText:run.from === 'list' ? 'Back to list' : null,
      onBack:run.from === 'list' ? function(){ toList(run.queue[run.i]); } : null}));
  else if (v.view === 'summary' && run) body = e(CrashSummary, {results:run.results, stats:stats, onLobby:toLobby, onAgain:startShift, onReview:function(){ setV({view:'review'}); try { window.scrollTo(0, 0); } catch (err) {} }});
  else if (v.view === 'review' && run) body = e(CrashReview, {results:run.results, onBack:function(){ setV({view:'summary'}); }, retry:startOne});
  else if (v.view === 'locked') body = e(CrashLocked, {key:v.key, feature:v.feature, n:v.n, onLobby:toLobby, onFree:function(){ startOne(null); }});
  else body = e(CrashLobby, {key:v.key || 'lobby', scrollN:v.scrollN, stats:stats, prefs:prefs, setPrefs:setPrefs, link:props.start, pass:props.pass, backLabel:props.backLabel, onExit:props.onExit, startShift:startShift, startOne:startOne});
  return e('div', {className:'stack crash', style:{gap:'16px'}}, body);
}

/* The small card on Home and the entry under Simulate. */
function CrashTile(props){
  return e('button', {className:'arcade-entry crash-entry', onClick:props.onClick},
    e(Icon3, {name:'patient-crashing'}),
    e('span', {className:'grow-text'}, e('b', null, 'Your Patient Is Crashing'), e('span', {className:'small muted'}, props.sub || CRASH.length + ' patients. Vitals are dropping. What do you do FIRST? 10 seconds.')),
    e('span', {className:'chev', 'aria-hidden':'true'}, '›'));
}
