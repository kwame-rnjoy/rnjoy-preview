/* RNJoy Prep: "Save this patient: no sign-up". Patient #1 of "Your Patient Is Crashing" (then #2 and #3, the other free ones, from its
 * end screen's "Play Patient #2" / "Play Patient #3"), played in a panel on the landing page, so it
 * also works inside TikTok's and Instagram's browsers, where the app (app.html) can't open. Loaded only when the button is tapped
 * (js/landing.js), together with css/crash-try.css and js/crashing.js. No libraries, no account.
 * The sounds, the timing, the 10-second countdown and the small rules (which vital is the dangerous one, and so on) are the app's own:
 * CrashSound, CRASH_TIMING, crashDanger, crashHr, crashReduced, crashVibrate and CRASH_NOTE in js/crashing.js. The patients below are
 * copied word for word from data/crashing.js (the published site doesn't have that file); tests/check-landing.js fails if they differ.
 * Counts (js/tally.js, the name only): landing_crash_start and landing_crash_finish (Patient #1 only), with _inapp in an app's browser;
 * each at most once per page load, so a replay doesn't count again. landing_crash_p2_tap and landing_crash_p3_tap: "Play Patient #2"
 * or "#3" tapped on an end screen (every tap). */
"use strict";
window.RNJOY = window.RNJOY || {};
var CRASH_TRY_PATIENTS =
/*PATIENTS*/[
  {n:1, danger:'SpO2',
    scene:'Your patient is post-op day 1 after a hip replacement. Suddenly he’s short of breath and says his chest hurts.',
    alert:'⚠ CAN’T BREATHE',
    vitals:[['HR', '124 bpm', 'up'], ['BP', '98/60 mmHg', 'down'], ['RR', '30 /min', 'up'], ['SpO2', '86%', 'down'], ['Temp', '98.8°F (37.1°C)', '']],
    options:['Call the provider', 'Sit him up and apply oxygen', 'Give his PRN pain med', 'Document the vitals'],
    answer:'B',
    rationale:'This looks like a pulmonary embolism (a clot in the lung) after hip surgery. Breathing comes first: sit him up, put oxygen on, stay with him, then call the rapid response team.',
    wrong:{A:'Calling matters, but it doesn’t get oxygen to him. Help him breathe first, then call rapid response while you stay with him.',
      C:'Pain medicine doesn’t fix low oxygen, and an opioid can slow his breathing even more.',
      D:'Documenting can wait. He needs oxygen right now.'},
    rule:'BREATHING FIRST. THEN CALL.',
    stableHr:102},
  {n:2, danger:'Glucose',
    scene:'Your patient has type 1 diabetes. He’s sweaty, shaky and confused, but he’s awake and can swallow.',
    alert:'⚠ SHAKY & CONFUSED',
    vitals:[['HR', '112 bpm', 'up'], ['BP', '128/78 mmHg', ''], ['RR', '18 /min', ''], ['Temp', '98.2°F (36.8°C)', ''], ['Glucose', '52 mg/dL', 'down']],
    options:['Give his scheduled insulin', 'Give 15 g of fast-acting carbs', 'Call the provider', 'Recheck his sugar in an hour'],
    answer:'B',
    rationale:'His blood sugar is dangerously low. Because he’s awake and can swallow, give 15 g of fast-acting carbs (for example 4 oz of juice) and recheck in 15 minutes. If he couldn’t swallow, give nothing by mouth: expect glucagon or IV dextrose per order.',
    wrong:{A:'Insulin lowers blood sugar even more. Hold it while his sugar is low.',
      C:'Treat the low sugar first. You can let the provider know once he’s safe.',
      D:'An hour is far too long. Low blood sugar can quickly lead to seizures or loss of consciousness.'},
    rule:'THE 15-15 RULE',
    stableHr:88},
  {n:3, danger:'BP',
    scene:'Ten minutes into the first dose of an IV antibiotic, your patient says her throat feels tight. She’s wheezing and covered in hives.',
    alert:'⚠ THROAT CLOSING',
    vitals:[['HR', '128 bpm', 'up'], ['BP', '82/50 mmHg', 'down'], ['RR', '28 /min', 'up']],
    options:['Give diphenhydramine', 'Stop the infusion', 'Call her family', 'Slow the drip'],
    answer:'B',
    rationale:'This is anaphylaxis. Remove the cause first: stop the infusion. Then give epinephrine, support her airway, and call the rapid response team.',
    wrong:{A:'Diphenhydramine helps the itching and hives, but it doesn’t open the airway or raise blood pressure. Epinephrine is the drug for anaphylaxis, after you stop the drug that caused it.',
      C:'Her family can be updated later. She needs you to act now.',
      D:'A slower drip still sends the drug causing the reaction into her vein. Stop it completely.'},
    rule:'STOP THE CAUSE FIRST',
    stableHr:104}]/*END*/;
RNJOY.CRASH_PATIENTS = RNJOY.CRASH_PATIENTS || CRASH_TRY_PATIENTS;   /* js/crashing.js reads its patient list when it loads */

/* crashTryOpen({count:function(name), opener:element}) */
var crashTryOpen = (function(){
  var P = CRASH_TRY_PATIENTS[0], panel = null, body = null, mark = 0, timers = [], opts = null, counted = {};
  function el(tag, cls, text){ var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function hid(n){ n.setAttribute('aria-hidden', 'true'); return n; }
  function btn(cls, text, fn){ var b = el('button', cls, text); b.type = 'button'; b.addEventListener('click', fn); return b; }
  function focus(n){ try { n.focus({preventScroll:true}); } catch (err) { n.focus(); } }
  function later(ms, fn){ var id = setTimeout(fn, ms); timers.push(function(){ clearTimeout(id); }); }
  function every(ms, fn){ var id = setInterval(fn, ms), stop = function(){ clearInterval(id); }; timers.push(stop); return stop; }
  function quiet(){ timers.forEach(function(stop){ stop(); }); timers = []; }
  function once(name){ if (counted[name]) return; counted[name] = true; opts.count(name); }
  function clear(){ quiet(); body.textContent = ''; panel.scrollTop = 0; }

  /* which patient plays: the panel's title and label follow it */
  function pick(n){
    P = CRASH_TRY_PATIENTS.filter(function(p){ return p.n === n; })[0] || CRASH_TRY_PATIENTS[0];
    panel.querySelector('.iq-title').textContent = 'Patient #' + P.n;
    panel.setAttribute('aria-label', 'Your Patient Is Crashing, Patient #' + P.n);
  }
  /* the cold open: boom and riser, the alarm, then the title slams in. A tap skips ahead. */
  function title(){
    var T = CRASH_TIMING, t = btn('ct-title', null, scene);
    clear(); CrashSound.bedStop(0.05); CrashSound.unlock();
    t.setAttribute('aria-label', 'Your patient is crashing, number ' + P.n + '. Tap to start.');
    var inn = el('span', 'ct-title-in');
    inn.appendChild(el('span', 'ct-title-top', 'YOUR PATIENT IS CRASHING')); inn.appendChild(el('span', 'ct-title-n', '#' + P.n));
    t.appendChild(inn); body.appendChild(t); focus(t);
    if (P.n === 1) once('landing_crash_start');
    CrashSound.coldOpen();
    later(T.titleAlarmAt, function(){ CrashSound.alarm(); });
    later(T.titleSlamAt, function(){ t.classList.add('slam'); CrashSound.titleSlam(); });
    later(T.titleSlamAt + T.titleHold, scene);
  }

  function vital(v, danger){
    var flag = v[2], m = /^(\S+)\s+(.+)$/.exec(v[1]), d = el('div', 'ct-vital' + (flag ? ' off' : '') + (v[0] === danger ? ' danger' : ''));
    d.appendChild(el('span', 'ct-vk', v[0]));
    var b = el('b', null, m ? m[1] : v[1]);
    if (flag) b.appendChild(hid(el('span', null, flag === 'up' ? ' ↑' : ' ↓')));
    if (m) b.appendChild(el('span', 'ct-unit', ' ' + m[2]));
    d.appendChild(b);
    if (flag) d.appendChild(el('span', 'sr-only', flag === 'up' ? ' (high)' : ' (low)'));
    return d;
  }

  /* the patient: the scene types out, then the alert, the vitals, the 4 choices, "What do you do FIRST?" and the 10-second countdown.
     The choices work as soon as they show. */
  function scene(){
    var T = CRASH_TIMING, hr = crashHr(P), danger = crashDanger(P), done = false;
    clear();
    var alertBox = el('div', 'ct-alert'), text = el('p', 'ct-scene'), shownText = hid(el('span')), vitals = el('div', 'ct-vitals');
    alertBox.setAttribute('role', 'alert');
    vitals.setAttribute('role', 'group'); vitals.setAttribute('aria-label', 'Vital signs');
    text.appendChild(el('span', 'sr-only', P.scene)); text.appendChild(shownText); text.tabIndex = -1;
    body.appendChild(alertBox); body.appendChild(text); body.appendChild(vitals);
    var ask = el('div', 'ct-ask'), q = el('div', 'ct-q'), h = el('h2', null, 'What do you do FIRST?'), clock = hid(el('span', 'ct-count', T.countdownSecs)), bar = hid(el('div', 'ct-timer')), fill = el('i'), list = el('div', 'opts');
    h.tabIndex = -1; h.id = 'ct-q'; q.appendChild(h); q.appendChild(clock); bar.appendChild(fill);
    list.setAttribute('role', 'group'); list.setAttribute('aria-labelledby', 'ct-q');
    ask.appendChild(q); ask.appendChild(bar); ask.appendChild(list); ask.hidden = true; body.appendChild(ask);
    body.appendChild(el('p', 'ct-note', CRASH_NOTE));
    focus(text);
    CrashSound.bedStart(hr, true, 1);
    function finish(letter){ if (done) return; done = true; result(letter); }

    var n = crashReduced() ? P.scene.length : 0, start = Date.now();
    shownText.textContent = P.scene.slice(0, n);
    var stopTyping = every(15, function(){
      var to = n >= P.scene.length ? n : Math.min(P.scene.length, Math.floor((Date.now() - start) / T.typePerChar));
      if (to > n) { if (P.scene.slice(n, to).trim()) CrashSound.keystroke(); n = to; shownText.textContent = P.scene.slice(0, n); }
      if (n >= P.scene.length) { stopTyping(); reveal(); }
    });
    function reveal(){
      var at = 0;
      alertBox.textContent = P.alert; alertBox.classList.add('in'); CrashSound.warningHit();
      P.vitals.forEach(function(v, i){
        at += i ? T.vitalGap : T.bannerToVitals;
        later(at, function(){ vitals.appendChild(vital(v, danger)); CrashSound.vital(!v[2] ? 'normal' : v[0] === danger ? 'danger' : 'abnormal'); });
      });
      P.options.forEach(function(o, i){
        at += i ? T.optionGap : T.vitalsToOptions;
        later(at, function(){
          var b = btn('opt ct-opt', null, function(){ finish(CRASH_LETTERS[i]); });
          b.appendChild(hid(el('span', 'ltr', CRASH_LETTERS[i]))); b.appendChild(el('span', null, o));
          ask.hidden = false; list.appendChild(b); CrashSound.optionTick(i); inView(b);
        });
      });
      at += T.optionsToQuestion; later(at, function(){ ask.classList.add('in'); CrashSound.questionHit(); focus(h); });
      at += T.questionToCountdown; later(at, countdown);
    }
    /* short screens (TikTok's window is shorter than the phone): keep every choice on screen for the countdown, with the question still above them */
    function inView(b){
      var top = panel.querySelector('.iq-bar').offsetHeight + 8, y = panel.scrollTop, over = b.getBoundingClientRect().bottom - panel.getBoundingClientRect().bottom + 12;
      if (over <= 0) return;
      y += Math.min(over, Math.max(0, ask.getBoundingClientRect().top - panel.getBoundingClientRect().top - top));
      try { panel.scrollTo({top:y, behavior:crashReduced() ? 'auto' : 'smooth'}); } catch (err) { panel.scrollTop = y; }
    }
    function countdown(){
      var total = T.countdownSecs * 1000, end = Date.now() + total, last = T.countdownSecs + 1;
      clock.classList.add('on');
      CrashSound.bedRate(hr * T.countdownHeartRise, T.countdownSecs); CrashSound.droneRise(T.countdownSecs);
      every(50, function(){
        var l = Math.max(0, end - Date.now()), sec = Math.ceil(l / 1000);
        fill.style.width = (l / total * 100) + '%';
        if (sec < last && sec > 0) { last = sec; clock.textContent = sec; CrashSound.clockTick(sec % 2 === 0); if (sec <= 3) ask.classList.add('hurry'); }
        if (l <= 0) finish(null);
      });
    }
  }

  function part(cls, head, text){ var d = el('div'); d.appendChild(el('span', 'eyebrow' + (cls ? ' ' + cls : ''), head)); d.appendChild(el('p', null, text)); return d; }

  /* saved, or not the first move / time's up; always the right answer and why, the rule card, then what to do next */
  function result(pick){
    var T = CRASH_TIMING, ok = pick === P.answer, opt = function(l){ return P.options[CRASH_LETTERS.indexOf(l)]; }, hr = crashHr(P), at = ok ? T.silenceBeat : 0;
    clear();
    if (P.n === 1) once('landing_crash_finish');
    CrashSound.bedStop(ok ? 0.05 : 0.15);
    later(at, function(){
      var v = el('p', 'ct-verdict ' + (ok ? 'good' : 'bad'), ok ? 'Patient stabilized 💚' : pick ? '⚠ Not the first move' : '⏱ Time’s up');
      v.tabIndex = -1; body.appendChild(v); focus(v);
      if (ok) {
        body.appendChild(settle(hr, P.stableHr));
        CrashSound.resolve(1); crashVibrate(60); CrashSound.bedStart(hr, false, 0.8); CrashSound.bedRate(P.stableHr, T.settleSecs);
        later(T.bedAfterSave, function(){ CrashSound.bedStop(1); });
      } else { CrashSound.flatline(); CrashSound.thud(0.25); crashVibrate([90, 60, 90]); }
    });
    at += T.verdictToRationale;
    later(at, function(){
      var why = el('div', 'ct-why');
      if (!ok) why.appendChild(pick ? part('', 'You chose ' + pick + ': ' + opt(pick), P.wrong[pick]) : el('p', null, 'When a patient is crashing, waiting counts as a miss. Decide fast, then act.'));
      why.appendChild(part('good', 'Right first action: ' + P.answer + ' · ' + opt(P.answer), P.rationale));
      body.appendChild(why);
    });
    at += T.rationaleToRule;
    later(at, function(){
      var r = el('div', 'ct-rule'); r.appendChild(el('span', 'eyebrow', 'Rule card')); r.appendChild(el('b', null, P.rule));
      body.appendChild(r); CrashSound.stamp();
    });
    later(at + T.ruleToNext, function(){ next(ok); });
  }
  function settle(from, to){
    var d = el('div', 'ct-settle'), t = el('span'), b = el('b');
    d.appendChild(hid(el('span', 'ct-heart', '♥'))); t.appendChild(el('span', 'ct-vk', 'HR')); t.appendChild(b); d.appendChild(t);
    var start = Date.now(), dur = crashReduced() ? 0 : CRASH_TIMING.settleSecs * 1000;
    var stop = every(40, step);
    function step(){
      var k = dur ? Math.min(1, (Date.now() - start) / dur) : 1;
      b.textContent = Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3))) + ' bpm';
      if (k >= 1) { d.classList.add('calm'); stop(); }
    }
    step();
    return d;
  }
  /* the links are handled by the page (js/landing.js): in TikTok and Instagram "Create free account" opens the form on this page,
     and the 10 questions open in their own panel over this one */
  /* "Play Patient #2" / "#3": the other free patients, played right here in the same panel (in TikTok and Instagram too) */
  function play(n){ quiet(); CrashSound.bedStop(0.05); opts.count('landing_crash_p' + n + '_tap'); pick(n); title(); }
  function next(ok){
    var c = el('div', 'ct-next'), others = CRASH_TRY_PATIENTS.filter(function(p){ return p.n !== P.n && p.n !== 1; });
    var her = /\b(she|her)\b/i.test(P.scene);
    c.appendChild(el('h2', null, ok ? 'You saved ' + (her ? 'her' : 'him') + '. Ready for the next one?' : 'Now you know the rule. Ready for the next one?'));
    var row = el('div', 'ct-play');
    others.forEach(function(p, i){ row.appendChild(btn('btn btn-block ' + (i ? 'btn-ghost' : 'btn-primary'), 'Play Patient #' + p.n, function(){ play(p.n); })); });
    if (others.length) c.appendChild(row);
    c.appendChild(el('p', null, 'Free to play, no sign-up. Create a free account to save your study progress.'));
    var up = el('a', 'btn btn-ghost btn-block', 'Create free account'); up.href = 'app.html?account=signup'; up.setAttribute('data-cta', 'signup');
    up.addEventListener('click', function(){ opts.count('landing_signup_tap'); opts.count('signup_tap_patient'); });
    var q = el('a', 'linkish ct-quiz', 'Try 10 free questions'); q.id = 'ct-quiz'; q.href = 'app.html?quiz=medications';
    q.setAttribute('data-sheet-quiz', 'medications'); q.setAttribute('data-quiz-label', 'drug families and endings');
    q.addEventListener('click', function(){ CrashSound.bedStop(0.2); opts.count('landing_quiz_tap'); });
    c.appendChild(up); c.appendChild(el('p', 'ct-fine', 'Free forever · No credit card')); c.appendChild(q);
    body.appendChild(c);
    body.appendChild(btn('linkish ct-again', 'Play this patient again', title));
    body.appendChild(el('p', 'ct-note', CRASH_NOTE));
  }

  function close(fromHistory){
    if (!panel || panel.hidden) return;
    quiet(); CrashSound.bedStop(0.1);
    panel.hidden = true; body.textContent = '';
    document.documentElement.classList.remove('ia-sheet-open');
    if (!fromHistory && history.state && history.state.rnjoyCrash === mark) history.back();
    if (window.rnjoySpot) window.rnjoySpot.back(opts.opener); else if (opts.opener) focus(opts.opener);   /* the page goes back to the same spot (js/landing.js) */
  }
  function build(){
    panel = el('div', 'ia-quiz ct-panel'); panel.id = 'crash-try';
    panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-modal', 'true'); panel.setAttribute('aria-label', 'Your Patient Is Crashing, Patient #1');
    var bar = el('div', 'iq-bar'); bar.appendChild(el('p', 'iq-title', 'Patient #1'));
    var mute = btn('ct-mute', null, function(){ var p = CrashSound.prefs(); CrashSound.unlock(); CrashSound.setPrefs(Object.assign({}, p, {muted:!p.muted})); paint(); });
    function paint(){ var m = CrashSound.prefs().muted; mute.textContent = m ? '🔇' : '🔊'; mute.setAttribute('aria-label', 'Mute sound'); mute.setAttribute('aria-pressed', m ? 'true' : 'false'); }
    paint(); bar.appendChild(mute); bar.appendChild(btn('ia-close', '✕ Close', function(){ close(false); }));
    body = el('div', 'iq-body ct-body'); panel.appendChild(bar); panel.appendChild(body); document.body.appendChild(panel);
    window.addEventListener('popstate', function(){ if (!(history.state && history.state.rnjoyCrash === mark)) close(true); });   /* the phone's back button */
    window.addEventListener('pagehide', function(){ if (!panel.hidden) CrashSound.bedStop(0.05); });
    /* Escape closes the top layer only. Capture: decide before the page's own Escape handler closes the quiz or the message on top. */
    document.addEventListener('keydown', function(ev){
      if ((ev.key !== 'Escape' && ev.key !== 'Esc') || panel.hidden) return;
      var top = document.querySelector('.ia-msg:not([hidden]), .ia-quiz:not([hidden]):not(.ct-panel)');
      if (!top) close(false);
    }, true);
  }
  return function(o){
    opts = o;
    if (window.rnjoySpot) window.rnjoySpot.keep();
    if (!panel) build();
    pick(1);
    panel.hidden = false; document.documentElement.classList.add('ia-sheet-open');
    mark = Date.now();
    try { history.pushState(Object.assign({}, history.state, {rnjoyCrash:mark}), ''); } catch (err) {}   /* the address doesn't change: the back gesture closes the panel */
    title();
  };
})();
