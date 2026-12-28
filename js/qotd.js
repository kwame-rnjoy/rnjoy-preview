/* RNJoy Prep: Question of the Day 💡. A free card on Home for everyone (Free and Premium, every program).
 * Everyone in a program gets the same question each day, by the date in US Eastern time: RN students the rn list, LPN / PN students
 * the pn list (data/qotd.js). Day N shows item N, so nothing repeats for a full cycle (400 days).
 * After answering: why the right answer is right, why each wrong answer is wrong, and the NCLEX tip (data/strategy-tips.js).
 * It doesn't use up the Free plan's 20 questions a day, but it does count toward the daily goal and Results like any question.
 * d.qotd = {n: QOTD streak, last: the last Eastern date answered, best, log: {date: {id, k (the option picked, 0 = right), ok}}}.
 * Synced with the rest of the progress (js/sync.js merges the streak the same way as the main streak). Share copies the question
 * and its options (never the answer) with a link to the site. */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26000); }, 1000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

var QOTD = RNJOY.QOTD || {rn:[], pn:[]};
var QOTD_START = Date.UTC(2026, 10, 18) / 864e5;   /* November 18, 2026 shows item 0 */
var QOTD_LOG_KEEP = 60;
var qotdById = null;
function qotdQuestion(id){
  if (!qotdById) { qotdById = {}; RNJOY.QUESTIONS.forEach(function(q){ qotdById[q.id] = q; }); }
  return qotdById[id] || null;
}

/* Today's date in US Eastern time, as {key:'2026-11-18', num: days since 1970, label}. */
function qotdDay(){
  var y, m, d, now = new Date();
  try {
    var parts = {};
    new Intl.DateTimeFormat('en-US', {timeZone:'America/New_York', year:'numeric', month:'numeric', day:'numeric'}).formatToParts(now)
      .forEach(function(p){ parts[p.type] = p.value; });
    y = +parts.year; m = +parts.month; d = +parts.day;
  } catch (err) {}
  if (!y || !m || !d) { y = now.getFullYear(); m = now.getMonth() + 1; d = now.getDate(); }
  var num = Math.round(Date.UTC(y, m - 1, d) / 864e5);
  return {key:y + '-' + pad(m) + '-' + pad(d), num:num, label:MONTHS[m - 1] + ' ' + d + ', ' + y};
}
function qotdKey(num){ var t = new Date(num * 864e5); return t.getUTCFullYear() + '-' + pad(t.getUTCMonth() + 1) + '-' + pad(t.getUTCDate()); }
function qotdProgram(){ return typeof semPN === 'function' && semPN() ? 'pn' : 'rn'; }
/* The question for a day and program (the same for everyone). */
function qotdFor(day, prog){
  var list = (QOTD[prog] || []).filter(function(id){ return qotdQuestion(id); });
  if (!list.length) return null;
  var i = ((day.num - QOTD_START) % list.length + list.length) % list.length;
  return qotdQuestion(list[i]);
}
/* The options in the same order for everyone that day: a shuffle seeded by the date. */
function qotdOptions(q, day){
  var s = (day.num * 2654435761) >>> 0;
  function rnd(){ s = (s * 1103515245 + 12345) >>> 0; return (s >>> 8) / 16777216; }
  var o = q.o.map(function(x, k){ return {text:x[0], why:x[1], correct:k === 0, k:k}; });
  for (var i = o.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)); var t = o[i]; o[i] = o[j]; o[j] = t; }
  return o;
}

/* ---------- saved progress ---------- */
function cleanQotd(s){
  if (!s || typeof s !== 'object' || Array.isArray(s)) return null;
  var out = {n:typeof s.n === 'number' && s.n >= 0 ? s.n : 0, last:typeof s.last === 'string' ? s.last : '', best:typeof s.best === 'number' ? s.best : 0, log:{}};
  if (s.log && typeof s.log === 'object' && !Array.isArray(s.log)) Object.keys(s.log).sort().slice(-QOTD_LOG_KEEP).forEach(function(k){
    var r = s.log[k];
    if (/^\d{4}-\d{2}-\d{2}$/.test(k) && r && typeof r.id === 'string' && typeof r.k === 'number') out.log[k] = {id:r.id, k:r.k, ok:!!r.ok};
  });
  out.best = Math.max(out.best, out.n);
  return out;
}
/* The streak shown now: it's still alive if the last answer was today or yesterday (Eastern time). */
function qotdStreak(d){
  var s = d.qotd;
  if (!s || !s.last) return 0;
  var t = qotdDay();
  return s.last === t.key || s.last === qotdKey(t.num - 1) ? s.n : 0;
}
/* Records today's answer. Answering on back-to-back days builds the streak; a missed day just starts a fresh one. */
function qotdRecord(d, day, q, k, ok){
  var s = cleanQotd(d.qotd) || {n:0, last:'', best:0, log:{}};
  if (s.log[day.key]) return d;
  var y = qotdKey(day.num - 1);
  var n = s.last === day.key ? s.n : s.last === y ? s.n + 1 : 1;
  var log = Object.assign({}, s.log); log[day.key] = {id:q.id, k:k, ok:ok};
  return Object.assign({}, d, {qotd:cleanQotd({n:n, last:day.key, best:Math.max(s.best, n), log:log})});
}
/* Sync: the copy with the later answer day keeps its streak; the same day keeps the longer one. Logs are combined. */
function mergeQotd(a, b){
  a = cleanQotd(a); b = cleanQotd(b);
  if (!a || !b) return a || b || null;
  var w = a.last === b.last ? (a.n >= b.n ? a : b) : (a.last > b.last ? a : b);
  var log = Object.assign({}, b.log, a.log), n = w.n;
  /* one device answered yesterday and the other today: walk back through the combined answers and join the two streaks */
  var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(w.last);
  if (m) {
    var num = Math.round(Date.UTC(+m[1], +m[2] - 1, +m[3]) / 864e5), steps = 0;
    while (log[qotdKey(num - steps)] && steps < 400) {
      steps++;
      var k = qotdKey(num - steps);
      [a, b].forEach(function(c){ if (c.last === k) n = Math.max(n, steps + c.n); });
    }
  }
  return cleanQotd({n:n, last:w.last, best:Math.max(a.best, b.best, n), log:log});
}

/* ---------- share: copy the question and options (never the answer) ---------- */
function qotdShareText(q, opts, day, prog){
  var L = ['A', 'B', 'C', 'D'];
  return 'Question of the Day 💡 (' + (prog === 'pn' ? 'NCLEX-PN' : 'NCLEX-RN') + ', ' + day.label + ')\n\n' + q.q + '\n\n' +
    opts.map(function(o, i){ return L[i] + '. ' + o.text; }).join('\n') + '\n\nTry it on RNJoy Prep: rnjoyprep.com';
}
function copyText(text){
  if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(text).then(function(){ return true; }, function(){ return copyOld(text); });
  return Promise.resolve(copyOld(text));
}
function copyOld(text){   /* older browsers and some in-app browsers */
  try {
    var t = document.createElement('textarea');
    t.value = text; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0';
    document.body.appendChild(t); t.select(); t.setSelectionRange(0, text.length);
    var ok = document.execCommand('copy'); t.remove(); return !!ok;
  } catch (err) { return false; }
}

/* ---------- the Home card ---------- */
function QotdCard(props){
  var textOk = useText();
  var d = props.data, day = qotdDay(), prog = qotdProgram();
  var done = d.qotd && d.qotd.log ? d.qotd.log[day.key] : null;
  var q = done ? qotdQuestion(done.id) || qotdFor(day, prog) : qotdFor(day, prog);   /* already answered today: show that one, even after switching program */
  var opts = useMemo(function(){ return hasText(q) ? qotdOptions(q, day) : []; }, [q && q.id, day.key, textOk]);
  var ms = useState(''); var msg = ms[0], setMsg = ms[1];
  var os = useState(false); var opened = os[0], setOpened = os[1];   /* the options show after "Answer it" */
  var fs = useState(function(){ return !!done; }); var folded = fs[0], setFolded = fs[1];   /* answered before this visit to Home: one small line */
  if (!q) return null;
  if (!hasText(q)) return e('section', {className:'panel qotd', 'aria-labelledby':'qotd-h'},
    e('div', {className:'row qotd-head'}, e(Icon3, {name:'question-of-day'}), e('span', {className:'grow-text'}, e('h2', {id:'qotd-h', className:'home-h'}, 'Question of the Day'),
      e('span', {className:'small muted'}, (prog === 'pn' ? 'NCLEX-PN' : 'NCLEX-RN') + ' · ' + (DECK[q.topic] ? DECK[q.topic].name : '') + ' · Free'))),
    e(TextWait, {text:'Getting today’s question ready…'}));
  var picked = done && done.id === q.id ? opts.map(function(o){ return o.k; }).indexOf(done.k) : -1;
  var shown = picked !== -1, right = shown && opts[picked].correct, letters = ['A', 'B', 'C', 'D'];
  var st = typeof qStrategy === 'function' ? qStrategy(q) : null, open = opened || shown;
  function choose(i){ if (!shown) props.onAnswer(day, q, opts[i].k, opts[i].correct); }
  function share(){
    copyText(qotdShareText(q, opts, day, prog)).then(function(ok){ setMsg(ok ? 'Copied! Paste it in a chat or post. The answer stays a secret.' : 'Sorry, copying didn’t work on this device.'); });
  }
  if (shown && folded) return e('section', {className:'panel qotd qotd-folded', 'aria-label':'Question of the Day'},
    e('button', {type:'button', className:'qotd-line', 'aria-expanded':false, onClick:function(){ setFolded(false); }},
      e('span', {className:'qotd-tick ' + (right ? 'good' : 'bad'), 'aria-hidden':'true'}, right ? '✓' : '✕'),
      e('span', {className:'grow-text'}, e('b', null, 'Today’s question done'), e('span', {className:'qotd-see'}, ' · See answer')),
      e('span', {className:'chev', 'aria-hidden':'true'}, '›')));
  return e('section', {className:'panel qotd', 'aria-labelledby':'qotd-h'},
    e('div', {className:'row qotd-head'},
      e(Icon3, {name:'question-of-day'}),
      e('span', {className:'grow-text'},
        e('h2', {id:'qotd-h', className:'home-h'}, 'Question of the Day'),
        e('span', {className:'small muted'}, (prog === 'pn' ? 'NCLEX-PN' : 'NCLEX-RN') + ' · ' + (DECK[q.topic] ? DECK[q.topic].name : '') + ' · Free'))),
    e('p', {className:'stem'}, q.q),
    !open ? e('button', {className:'btn btn-primary btn-block', onClick:function(){ setOpened(true); setTimeout(function(){ var b = document.querySelector('.qotd .opt'); if (b) b.focus(); }, 0); }, 'aria-expanded':false}, 'Answer it') : null,
    open ? e(React.Fragment, null,
    shown && !right ? e('p', {className:'chose-why', role:'status'},
      e('span', {className:'chose-letter', 'aria-hidden':'true'}, '✕'),
      e('span', null, e('b', null, 'You chose ' + letters[picked] + '.'), ' Why it’s wrong is under that answer below.')) : null,
    e('div', {className:'opts'}, opts.map(function(o, k){
      var cls = 'opt';
      if (shown) cls += o.correct ? ' correct' : (k === picked ? ' wrong' : ' dim');
      return e('button', {key:q.id + '-' + k, className:cls, disabled:shown, onClick:function(){ choose(k); }},
        e('span', {className:'opt-top'},
          e('span', {className:'letter'}, shown && o.correct ? '✓' : (shown && k === picked ? '✕' : letters[k])),
          e('span', null, o.text)),
        shown ? e('span', {className:'why'}, e('b', {className:o.correct ? 'ok' : 'no'}, o.correct ? 'Why it’s right: ' : 'Why it’s wrong: '), o.why) : null);
    })),
    shown ? e('div', {className:'verdict ' + (right ? 'good' : 'bad')}, right ? '✓ Correct. Nice clinical reasoning.' : '✕ Not quite. The reasons above show why, and that’s how it sticks.') : null,
    shown && st ? e('div', {className:'strat-tip', role:'note'}, e('span', {className:'eyebrow'}, 'NCLEX tip · ' + st.s.name), e('p', null, st.tip)) : null,
    shown ? e(TopicFig, {key:'fig-' + q.id, kind:'q', id:q.id, small:true}) : null,
    shown ? e('p', {className:'small muted'}, 'A new question tomorrow. Today’s answer counts toward your daily goal.') : null,
    shown ? e(StatusNote, {id:q.id}) : null,
    e('div', {className:'row qotd-actions'},
      e('button', {className:'btn btn-ghost', onClick:share}, '↗ Share'),
      e(StarBtn, {type:'question', id:q.id}),
      e(ReportLink, {kind:'question', id:q.id, title:q.q.slice(0, 120)})),
    msg ? e('p', {className:'small muted', role:'status'}, msg) : null,
    shown ? e('button', {type:'button', className:'link-btn qotd-fold', onClick:function(){ setFolded(true); var c = document.querySelector('.qotd'); if (c && c.getBoundingClientRect().top < 0) c.scrollIntoView({block:'start'}); }}, 'Fold this card') : null) : null);
}
