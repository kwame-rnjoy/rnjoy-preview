/* RNJoy Prep: "Dosage Math, Step by Step" (Practice tab: the "Learn it" card above the Dosage Math Arcade) and the
 * "Show me how" button on calculation questions in quizzes. Content: data/dosage-lessons.js. Lessons 1–2 are free (FREE.doseLessons in js/plan.js).
 * Every worked answer is shown in the same 3 labeled steps (What do we know? / What are we finding? / Do the math), then
 * "Does it make sense?". Lessons can be read aloud with the same voice, setting and controls as Explain It (js/eli5.js). */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 25000); }, 2000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

var DOSE_LESSONS = RNJOY.DOSE_LESSONS || [];
var SHOW_HOW = RNJOY.SHOW_HOW || {};

/* Finished lessons (all 3 practice questions answered) are kept in progress (data.doseLessons), so they sync to the account
 * like the rest of the student's progress. Before that they were kept on the device under this key: the App moves them over once. */
var DOSE_DONE_OLD_KEY = 'rnjoy.doseLessons';
function doseDoneOld(){ try { var o = JSON.parse(localStorage.getItem(DOSE_DONE_OLD_KEY) || '{}'); return o && typeof o === 'object' && !Array.isArray(o) ? o : {}; } catch (err) { return {}; } }
function clearDoseDoneOld(){ try { localStorage.removeItem(DOSE_DONE_OLD_KEY); } catch (err) {} }

function doseNum(n){ return (+n).toLocaleString('en-US', {maximumFractionDigits:6}); }
function doseUnit(n, unit){ return Math.abs(n - 1) < 1e-9 || Math.abs(n - 0.5) < 1e-9 ? unit.replace(/^tablets$/, 'tablet') : unit; }

/* A content line is a string, or [shown text, spoken text] when the shown text has symbols that don't read out well. */
function dTxt(x){ return Array.isArray(x) ? x[0] : x; }
function dSpoken(x){ return doseSay(Array.isArray(x) ? x[1] : x); }

/* ---------- read aloud: units in full words, math symbols as words ----------
 * "500 mg ÷ 250 mg = 2 tablets" is read "500 milligrams divided by 250 milligrams equals 2 tablets", and
 * "20 mg/kg/day" is read "20 milligrams per kilogram per day". tests/check-content.js checks no symbols or short units are left. */
var DOSE_WORDS = {mg:['milligram', 'milligrams'], mcg:['microgram', 'micrograms'], g:['gram', 'grams'], kg:['kilogram', 'kilograms'],
  mL:['milliliter', 'milliliters'], L:['liter', 'liters'], lb:['pound', 'pounds'], gtt:['drop', 'drops'], drops:['drop', 'drops'],
  kcal:['kilocalorie', 'kilocalories'], units:['unit', 'units'], hr:['hour', 'hours'], h:['hour', 'hours'], hour:['hour', 'hours'],
  min:['minute', 'minutes'], day:['day', 'days'], dose:['dose', 'doses']};
var DOSE_UNITS_RE = 'mg|mcg|kg|mL|lb|gtt|kcal|g|L';
function doseSay(t){
  var s = String(t || '');
  s = s.replace(/[✓⚠]/g, '').replace(/[“”"]/g, '').replace(/1½/g, '1 and a half').replace(/½/g, ' and a half').replace(/…/g, '');
  s = s.replace(/\/%TBSA/g, ' per percent of body surface burned').replace(/%TBSA/g, 'percent of total body surface area');
  /* mg/kg/day → milligrams per kilogram per day */
  s = s.replace(/\b(mg|mcg|g|kg|mL|L|lb|gtt|drops|kcal|units)((?:\/(?:mg|mcg|g|kg|mL|L|hr|h|hour|min|day|dose))+)\b/g, function(m, top, rest){
    return DOSE_WORDS[top][1] + rest.split('/').slice(1).map(function(u){ return ' per ' + DOSE_WORDS[u][0]; }).join('');
  });
  /* one of a unit: "1 mL", "per mL", "each mg" → singular (not "0.1 mg" or "21 mL") */
  s = s.replace(new RegExp('(^|[^\\d.,])\\b(per|each|1|one) (' + DOSE_UNITS_RE + ')\\b', 'g'), function(m, pre, w, u){ return pre + w + ' ' + DOSE_WORDS[u][0]; });
  s = s.replace(new RegExp('\\b(' + DOSE_UNITS_RE + ')\\b', 'g'), function(m, u){ return DOSE_WORDS[u][1]; });
  s = s.replace(/\bIV\b/g, 'I V').replace(/\bIM\b/g, 'I M');
  s = s.replace(/(\d)\s?–\s?(\d)/g, '$1 to $2').replace(/–/g, ', ');
  s = s.replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/=/g, ' equals ').replace(/−/g, ' minus ').replace(/\+/g, ' plus ')
    .replace(/→/g, ', then ').replace(/%/g, ' percent').replace(/\//g, ' per ');
  s = s.replace(/(^|\s)\.(\d)/g, '$1point $2');   /* the "never .5 mg" teaching example: "point 5" */
  return s.replace(/[()]/g, ', ').replace(/\s+([,.:;?!])(?!\d)/g, '$1').replace(/,(\s*,)+/g, ',').replace(/,\s*([.:;?!])/g, '$1')
    .replace(/([.!?]),\s*/g, '$1 ').replace(/^[,\s]+/, '').replace(/[,\s]+$/, '').replace(/\s{2,}/g, ' ').trim();
}
/* What read aloud says on a lesson, top to bottom. pid matches the data-e5 mark on the part being read. */
function doseLessonSpeech(L, n){
  var out = [], ex = L.example;
  function add(pid, lead, x){ out.push({pid:pid, text:(lead ? lead + ' ' : '') + dSpoken(x)}); }
  add('title', '', 'Lesson ' + n + '. ' + L.title + (/[.?!]$/.test(L.title) ? '' : '.'));
  L.intro.forEach(function(x, k){ add('i' + k, '', x); });
  (L.points || []).forEach(function(x, k){ add('p' + k, k === 0 ? 'Key points.' : '', x); });
  add('exq', 'Worked example.', ex.q);
  ex.know.forEach(function(x, k){ add('know', k === 0 ? 'Step 1. What do we know?' : '', x); });
  add('find', 'Step 2. What are we finding?', ex.find);
  ex.steps.forEach(function(x, k){ add('m' + k, k === 0 ? 'Step 3. Do the math.' : '', x); });
  add('check', 'Does it make sense?', ex.check);
  add('mistake', 'Common mistake.', L.mistake);
  return out;
}

/* ---------- the 3 labeled steps ----------
 * Shown in parts: 1 = What do we know?, 2 = What are we finding?, then one math line at a time, then Does it make sense?
 * n: how many parts to show (all when missing). mark(pid): the read-aloud mark and highlight for a part. */
function doseParts(it){ return (it.steps || []).length + 3; }
function doseCls(){ return [].slice.call(arguments).filter(Boolean).join(' ') || null; }
function DoseWorking(props){
  var it = props.item, total = doseParts(it), n = props.n == null ? total : props.n;
  var mk = props.mark || function(){ return {}; };
  function m(pid, cls){ var o = mk(pid); return Object.assign({}, o, {className:doseCls(cls, o.className)}); }
  var shown = Math.max(0, Math.min(it.steps.length, n - 2)), fresh = props.fresh ? n : 0;
  function head(num, t){ return e('p', {className:'dose-h'}, e('span', {className:'dose-n', 'aria-hidden':'true'}, num), e('span', null, e('span', {className:'sr-only'}, 'Step ' + num + ': '), t)); }
  return e('div', {className:'dose-work', 'aria-live':props.fresh ? 'polite' : null},
    e('div', {className:'dose-sec'}, head('1', 'What do we know?'),
      e('ul', m('know', 'dose-know'), it.know.map(function(t, k){ return e('li', {key:'k' + k}, dTxt(t)); }))),
    n >= 2 ? e('div', {className:doseCls('dose-sec', fresh === 2 && 'step-new')}, head('2', 'What are we finding?'), e('p', m('find', 'dose-find'), dTxt(it.find))) : null,
    n >= 3 ? e('div', {className:'dose-sec'}, head('3', 'Do the math'),
      e('ol', {className:'steps dose-math'}, it.steps.slice(0, shown).map(function(t, k){ return e('li', Object.assign({key:'m' + k}, m('m' + k, fresh === k + 3 ? 'step-new' : null)), dTxt(t)); }))) : null,
    n >= total ? e('div', m('check', doseCls('dose-sense', fresh === total && 'step-new')), e('b', null, '✓ Does it make sense? '), dTxt(it.check)) : null);
}

/* Working shown one part at a time: "Next step" adds a part, "Show all steps" shows the rest. */
function StepReveal(props){
  var total = doseParts(props.item), s = useState(Math.min(total, props.start || 1)); var n = s[0], setN = s[1];
  var more = n < total;
  return e('div', {className:'panel working step-reveal'},
    e('span', {className:'eyebrow'}, props.label || 'Step by step'),
    e(DoseWorking, {item:props.item, n:n, fresh:n > 1}),
    more ? e('div', {className:'row step-btns'},
      e('button', {type:'button', className:'btn btn-primary', onClick:function(){ setN(n + 1); }}, 'Next step'),
      e('button', {type:'button', className:'link-btn', onClick:function(){ setN(total); }}, 'Show all steps')) : null);
}

/* Quizzes: after answering a calculation question, "Show me how" walks through the math. */
function ShowMeHow(props){
  var how = props.q && SHOW_HOW[props.q.id], s = useState(false); var open = s[0], setOpen = s[1];
  if (!how) return null;
  if (!open) return e('button', {type:'button', className:'btn btn-ghost btn-block show-how-btn', onClick:function(){ setOpen(true); }}, '🧮 Show me how');
  return e(StepReveal, {item:how, label:'Show me how'});
}

/* One practice question: type the answer, check it, then see the working. */
function DosePractice(props){
  var p = props.p;
  var s1 = useState(''); var input = s1[0], setInput = s1[1];
  var s2 = useState(null); var res = s2[0], setRes = s2[1];
  function done(r){ setRes(r); props.onDone(); }
  function check(ev){
    ev.preventDefault();
    var v = parseAnswer(input); if (v === null) return;
    done({ok:Math.abs(v - p.ans) < 1e-9, val:v, leadingZero:/^\s*\./.test(input)});
  }
  return e('div', {className:'panel stack dose-q'},
    e('span', {className:'eyebrow'}, 'Practice ' + props.n + ' of 3'),
    e('p', {className:'stem'}, p.q),
    !res ? e('form', {className:'arcade-form', onSubmit:check},
      e('label', {className:'sr-only', htmlFor:'dose-a-' + props.n}, 'Your answer'),
      e('input', {id:'dose-a-' + props.n, className:'arcade-input num', type:'text', inputMode:'decimal', autoComplete:'off', placeholder:'Your answer', value:input, onChange:function(ev){ setInput(ev.target.value); }}),
      e('span', {className:'arcade-unit'}, p.unit),
      e('button', {type:'submit', className:'btn btn-primary', disabled:parseAnswer(input) === null}, 'Check')) : null,
    !res ? e('button', {type:'button', className:'link-btn', onClick:function(){ done({shown:true}); }}, 'Just show me the answer') : null,
    res && !res.shown ? e('div', {className:'verdict ' + (res.ok ? 'good' : 'bad'), role:'status'},
      res.ok ? '✓ Correct: ' + doseNum(p.ans) + ' ' + doseUnit(p.ans, p.unit)
        : '✕ Not quite. You answered ' + doseNum(res.val) + '. The answer is ' + doseNum(p.ans) + ' ' + doseUnit(p.ans, p.unit) + '. Let’s walk through it together.') : null,
    res && res.leadingZero ? e('p', {className:'small muted'}, 'Tip: always write a leading zero (0.5, not .5) so the decimal point can’t be missed.') : null,
    res ? e(StepReveal, {item:p, label:'Step-by-step answer', start:res.ok ? doseParts(p) : 1}) : null);
}

function DoseLessonsHome(props){
  var plan = React.useContext(PlanCtx), done = props.done || {};
  return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ props.go('practise'); }, label:'Practice'}),
    e(Heading, {eyebrow:'Practice · Learn it', title:'Dosage Math, Step by Step', sub:'10 short lessons, easiest first. Each one explains the idea, works an example line by line, warns you about the common mistake, then gives you 3 to try.'}),
    e('div', {className:'list'}, DOSE_LESSONS.map(function(L, i){
      var free = doseLessonFree(i + 1);
      return e('button', {key:L.id, className:'li' + (free ? '' : ' locked'), 'aria-label':free ? null : L.title + ', Premium',
        onClick:function(){ if (!free) { plan.showLocked('doseLessons', 'dosemath'); return; } props.open(L.id); }},
        e('span', {className:'level-badge num'}, free ? (done[L.id] ? '✓' : i + 1) : '🔒'),
        e('span', {className:'grow'},
          e('b', null, L.title),
          e('span', {className:'small muted'}, L.blurb),
          !free ? e('span', {className:'small'}, 'Premium') : null));
    })),
    e('button', {className:'arcade-entry', onClick:function(){ props.go('arcade'); }},
      e('span', {className:'arcade-icon', 'aria-hidden':'true'}, '÷'),
      e('span', {className:'grow'}, e('span', {className:'eyebrow'}, 'Practice it'), e('br'), e('b', null, 'Dosage Math Arcade'), e('br'), e('span', {className:'small muted'}, 'Timed levels and endless practice once you know the steps.')),
      e('span', {className:'chev', 'aria-hidden':'true'}, '›')),
    e('p', {className:'note'}, 'For study purposes only. Orders here are made-up practice amounts, not real drug doses, and all clients are fictional. Always follow your facility’s policies and double-check high-alert medicines with a second nurse.'));
}

function DoseLesson(props){
  var i = DOSE_LESSONS.map(function(L){ return L.id; }).indexOf(props.id), L = DOSE_LESSONS[i], ex = L.example;
  var s = useState({}); var answered = s[0], setAnswered = s[1];
  var next = DOSE_LESSONS[i + 1];
  function onDone(k){ var a = Object.assign({}, answered); a[k] = true; setAnswered(a); if (Object.keys(a).length >= L.practice.length) props.onDone(L.id); }
  /* read aloud: the same voice, on/off setting (off at first) and Play / Pause / Stop as Explain It */
  var segs = useMemo(function(){
    var out = [];
    doseLessonSpeech(L, i + 1).forEach(function(p){ e5Sentences(p.text).forEach(function(x){ out.push({pid:p.pid, text:x}); }); });
    return out;
  }, [props.id]);
  var reader = useEli5Reader(segs);
  var vo = useState(e5VoiceOn); var voiceOn = vo[0], setVoiceOn = vo[1];
  useEffect(function(){ if (voiceOn && audioSupported()) reader.play(0); }, []);   /* read-aloud on: start reading as the lesson opens */
  useEffect(function(){   /* keep the part being read in view */
    if (!reader.pid || reader.status !== 'playing') return;
    var el = document.querySelector('[data-e5="' + reader.pid + '"]');
    if (el && el.scrollIntoView) try { el.scrollIntoView({block:'nearest', behavior:'smooth'}); } catch (err) {}
  }, [reader.pid]);
  function toggleVoice(){ var on = !voiceOn; setVoiceOn(on); e5SetVoice(on); if (on) reader.play(0); else reader.stop(); }
  function mark(pid){ return {'data-e5':pid, className:reader.pid === pid ? 'e5-reading' : null}; }
  function marked(pid, cls){ var o = mark(pid); return Object.assign({}, o, {className:doseCls(cls, o.className)}); }
  return e(React.Fragment, null,
    e(BackBtn, {onClick:props.onExit, label:'All lessons'}),
    e(Heading, {eyebrow:'Dosage Math · Lesson ' + (i + 1) + ' of ' + DOSE_LESSONS.length, title:L.title}),
    e(Eli5Voice, {on:voiceOn, reader:reader, onToggle:toggleVoice}),
    e('div', {className:'panel stack'},
      L.intro.map(function(t, k){ return e('p', Object.assign({key:'i' + k, style:{margin:0}}, mark('i' + k)), dTxt(t)); }),
      L.points && L.points.length ? e('ul', {className:'dose-points'}, L.points.map(function(t, k){ return e('li', Object.assign({key:'p' + k}, mark('p' + k)), dTxt(t)); })) : null),
    e('h2', null, 'Worked example'),
    e('div', {className:'panel working stack'},
      e('p', marked('exq', 'stem'), ex.q),
      e(DoseWorking, {item:ex, mark:mark})),
    e('div', marked('mistake', 'verdict amber-v dose-mistake'), e('span', {'aria-hidden':'true'}, '⚠'), e('span', null, e('b', null, 'Common mistake: '), dTxt(L.mistake))),
    e('h2', null, 'Your turn'),
    L.practice.map(function(p, k){ return e(DosePractice, {key:L.id + '-' + k, p:p, n:k + 1, onDone:function(){ onDone(k); }}); }),
    e('button', {className:'btn btn-primary btn-block', onClick:function(){ props.openDose(L.arcade); }}, 'Practice this in the Arcade'),
    next ? e('button', {className:'btn btn-ghost btn-block', onClick:function(){ props.open(next.id); }}, 'Next lesson: ' + next.title + (doseLessonFree(i + 2) ? '' : ' (Premium)') + ' ›') : null,
    e('p', {className:'note'}, 'For study purposes only. Orders here are made-up practice amounts, not real drug doses, and all clients are fictional.'));
}
