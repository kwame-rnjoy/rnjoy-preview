/* RNJoy Prep: Priority Trainer, “Who do you see first?” (Practice › More practice, next to Dosage Math).
 * Each drill is a short report on 4 fictional clients (data/priority.js). The student picks who to see first, or ranks all 4 in
 * the ranking drills, then sees the right order with the reason for each client, the ways of thinking that decide it (ABCs,
 * Maslow, acute vs chronic, stable vs unstable, expected vs unexpected, safety) and a one-line takeaway.
 * Separate RN and PN sets: the student's program (Pick your semester) chooses which one opens, and the other is one tap away.
 * Free: the first PRIO_FREE drills of each set. Premium: the rest.
 * d.prio = {done: {drill id: {ok: ever got it right, n: tries, last: right on the latest try}}}, synced with the rest of the progress. */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26000); }, 1000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

var PRIO = RNJOY.PRIORITY || {rn:[], pn:[]};
var PRIO_TAGS = RNJOY.PRIO_TAGS || {};
var PRIO_FREE = 5;
var PRIO_BY = {};
['rn', 'pn'].forEach(function(s){ (PRIO[s] || []).forEach(function(x, i){ x.set = s; x.n = i; PRIO_BY[x.id] = x; }); });
PREMIUM_FEATURES.prioAll = {name:'Every Priority Trainer drill', what:'All ' + (PRIO.rn.length + PRIO.pn.length) + ' “Who do you see first?” drills, RN and PN, each with the full ranking explained.'};
function prioFree(x){ return isPremium() || !!(x && x.n < PRIO_FREE); }

/* The ways of thinking, in the order they are applied. */
var PRIO_RULES = {
  abc:{name:'ABCs', text:'Airway, then breathing, then circulation. A threat to the airway beats everything else.'},
  safety:{name:'Safety', text:'An immediate risk of harm (a seizure, a fall about to happen, suicide, an infection spreading to others) is acted on right away.'},
  unstable:{name:'Unstable before stable', text:'A client whose vital signs or condition are changing or getting worse comes before one whose condition is steady.'},
  acute:{name:'Acute before chronic', text:'A new problem or a sudden change comes before a long-standing one the client lives with.'},
  unexpected:{name:'Unexpected before expected', text:'A finding that doesn’t fit the client’s condition is a red flag. A finding that is normal for their condition can wait.'},
  maslow:{name:'Maslow', text:'Physiological needs (oxygen, glucose, circulation, pain) come first, then safety, then psychosocial needs and teaching.'}
};
var PRIO_RULE_ORDER = ['abc', 'safety', 'unstable', 'acute', 'unexpected', 'maslow'];
var PRIO_ORD = ['1st', '2nd', '3rd', '4th'];

function cleanPrio(s){
  var out = {done:{}};
  if (s && typeof s === 'object' && s.done && typeof s.done === 'object' && !Array.isArray(s.done)) Object.keys(s.done).forEach(function(k){
    var r = s.done[k];
    if (r && typeof r === 'object' && typeof r.n === 'number') out.done[k] = {ok:!!r.ok, n:r.n, last:!!r.last};
  });
  return out;
}
function prioRecord(d, x, ok){
  var p = cleanPrio(d.prio), cur = p.done[x.id] || {ok:false, n:0, last:false};
  p.done[x.id] = {ok:cur.ok || ok, n:cur.n + 1, last:ok};
  return Object.assign({}, d, {prio:p});
}

/* A stable shuffle for one try of a drill, so the right answer isn't always in the same place. */
function prioOrder(x, run){
  var s = 0; (x.id + ':' + run).split('').forEach(function(c){ s = (s * 31 + c.charCodeAt(0)) >>> 0; });
  function rnd(){ s = (s * 1103515245 + 12345) >>> 0; return (s >>> 8) / 16777216; }
  var idx = x.pts.map(function(p, i){ return i; });
  for (var i = idx.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)); var t = idx[i]; idx[i] = idx[j]; idx[j] = t; }
  return idx;
}

/* Practice › More practice: the way in. */
function PriorityHubCard(props){
  var set = semPN() ? 'pn' : 'rn', done = cleanPrio(props.data.prio).done;
  var n = PRIO[set].filter(function(x){ return done[x.id] && done[x.id].ok; }).length;
  return e(HubCard, {icon3:'priority-trainer', tag:'Who do you see first?', title:'Priority Trainer',
    sub:PRIO[set].length + ' ' + (set === 'pn' ? 'LPN / PN' : 'RN') + ' drills: 4 clients, pick who to see first or rank them all, then see the reasoning. The first ' + PRIO_FREE + ' are free.',
    extra:n ? e('span', {className:'pill good'}, n + ' of ' + PRIO[set].length + ' right') : null, onClick:props.onClick});
}

function PriorityScreen(props){
  var v = props.view, setView = props.setView;
  var set = v.set || (semPN() ? 'pn' : 'rn');
  var x = v.id ? PRIO_BY[v.id] : null;
  if (x && prioFree(x)) return e(PriorityDrill, {key:x.id + ':' + (v.run || 0), x:x, run:v.run || 0, data:props.data, onDone:props.onDone,
    onBack:function(){ setView({set:x.set, id:null}); }, open:function(id){ setView({set:x.set, id:id, run:(v.run || 0) + 1}); }});
  return e(PriorityList, {set:set, data:props.data, go:props.go, setSet:function(s){ setView({set:s, id:null}); }, open:function(id){ setView({set:set, id:id, run:(v.run || 0) + 1}); }});
}

function PriorityList(props){
  var ctx = React.useContext(PlanCtx), set = props.set, list = PRIO[set] || [], done = cleanPrio(props.data.prio).done;
  var right = list.filter(function(x){ return done[x.id] && done[x.id].ok; }).length;
  function open(x){
    if (!prioFree(x)) { ctx.showLocked('prioAll', 'priority', 'This drill is Premium', 'On the Free plan you get the first ' + PRIO_FREE + ' drills in each set.'); return; }
    props.open(x.id);
  }
  var next = list.filter(function(x){ return !(done[x.id] && done[x.id].ok) && prioFree(x); })[0];
  return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ props.go('practise'); }, label:'Practice'}),
    e(Heading, {eyebrow:'Practice · Priority Trainer', title:'Who do you see first?', sub:'Each drill gives you a short report on 4 clients. Pick who to see first, or rank all 4 in the ranking drills. Then see the right order and why, using the ABCs, Maslow and the other ways nurses decide.'}),
    e('div', {className:'chips', role:'group', 'aria-label':'Which set'},
      e('button', {className:'chip', 'aria-pressed':set === 'rn', onClick:function(){ props.setSet('rn'); }}, 'RN set (' + PRIO.rn.length + ')'),
      e('button', {className:'chip', 'aria-pressed':set === 'pn', onClick:function(){ props.setSet('pn'); }}, 'LPN / PN set (' + PRIO.pn.length + ')')),
    set === 'pn' ? e('p', {className:'small muted'}, 'Written for the LPN/LVN role: collect data, act on what you find, and report to the RN. ' + (RNJOY.PN_SCOPE_NOTE || '')) : null,
    e('div', {className:'panel prio-sum'},
      e('div', {className:'row between'}, e('b', null, right + ' of ' + list.length + ' drills right'), e('span', {className:'small muted num'}, pct(right, list.length) + '%')),
      e(Bar, {value:pct(right, list.length), tone:right === list.length ? 'good' : null}),
      next ? e('button', {className:'btn btn-primary btn-block btn-main', onClick:function(){ open(next); }}, right ? 'Next drill: #' + (next.n + 1) : 'Start drill #1') : null),
    isPremium() ? null : e('p', {className:'small muted lock-note'}, e(LockIcon), ' Free plan: drills 1–' + PRIO_FREE + ' in each set. Premium unlocks all ' + list.length + '.'),
    e('div', {className:'list'}, list.map(function(x){
      var r = done[x.id], locked = !prioFree(x);
      return e('button', {key:x.id, className:'li prio-li', onClick:function(){ open(x); }},
        e('span', {className:'prio-num num', 'aria-hidden':'true'}, String(x.n + 1)),
        e('span', {className:'grow'},
          e('b', null, x.place, locked ? ' ' : null, lockMark(locked)),
          e('span', {className:'small muted'}, (x.mode === 'rank' ? 'Rank all 4' : 'Pick who goes first') + (r ? ' · ' + (r.ok ? '✓ Got it right' : 'Tried ' + r.n + (r.n === 1 ? ' time' : ' times')) : ''))),
        e('span', {className:'chev', 'aria-hidden':'true'}, '›'));
    })));
}

function PriorityDrill(props){
  var x = props.x, rank = x.mode === 'rank';
  var order = useMemo(function(){ return prioOrder(x, props.run); }, [x.id, props.run]);   /* screen position -> index in x.pts (0 = see first) */
  var ps = useState([]); var picks = ps[0], setPicks = ps[1];   /* indexes into x.pts, in the order the student chose */
  var ds = useState(false); var done = ds[0], setDone = ds[1];
  var need = rank ? x.pts.length : 1;
  var list = PRIO[x.set], next = list[x.n + 1];
  function tap(i){
    if (done) return;
    if (!rank) { setPicks([i]); return; }
    setPicks(function(cur){ return cur.indexOf(i) !== -1 ? cur.filter(function(p){ return p !== i; }) : cur.concat([i]); });
  }
  var placed = picks.filter(function(p, k){ return p === k; }).length;
  var ok = rank ? placed === x.pts.length : picks[0] === 0;
  function submit(){ setDone(true); props.onDone(x, ok); try { var h = document.getElementById('prio-result'); if (h) setTimeout(function(){ h.scrollIntoView({behavior:'smooth', block:'start'}); }, 50); } catch (err) {} }
  function letter(i){ return 'ABCD'[order.indexOf(i)]; }
  var ctx = React.useContext(PlanCtx);
  function goNext(){
    if (!next) { props.onBack(); return; }
    if (!prioFree(next)) { props.onBack(); ctx.showLocked('prioAll', 'priority', 'The next drill is Premium', 'On the Free plan you get the first ' + PRIO_FREE + ' drills in each set.'); return; }
    props.open(next.id);
  }
  return e(React.Fragment, null,
    e('div', {className:'row between'},
      e(BackBtn, {onClick:props.onBack, label:'All drills'}),
      e('span', {className:'small muted num'}, 'Drill ' + (x.n + 1) + ' of ' + list.length + ' · ' + (x.set === 'pn' ? 'LPN / PN' : 'RN'))),
    e('span', {className:'eyebrow'}, 'Priority Trainer · ' + x.place),
    e('h1', {className:'prio-q'}, rank ? 'Rank all 4: who do you see first, second, third and last?' : 'Who do you see first?'),
    e('p', {className:'small muted'}, done ? 'Here’s the right order and why.' : rank ? 'Tap the clients in the order you’d see them. Tap again to undo.' : 'Read all 4 reports, then tap the client you’d see first.'),
    e('div', {className:'prio-pts'}, order.map(function(i, pos){
      var p = x.pts[i], k = picks.indexOf(i), cls = 'prio-pt';
      if (!done && k !== -1) cls += ' picked';
      if (done) cls += (rank ? (k === i ? ' correct' : ' wrong') : (i === 0 ? ' correct' : k === 0 ? ' wrong' : ' dim'));
      return e('button', {key:x.id + '-' + i, className:cls, disabled:done, 'aria-pressed':!done ? k !== -1 : undefined, onClick:function(){ tap(i); }},
        e('span', {className:'prio-pt-top'},
          e('span', {className:'letter'}, rank && k !== -1 ? String(k + 1) : done ? (i === 0 ? '✓' : k === 0 ? '✕' : 'ABCD'[pos]) : k !== -1 ? '✓' : 'ABCD'[pos]),
          e('b', null, p.who)),
        e('span', {className:'prio-rep'}, p.rep),
        done ? e('span', {className:'small prio-mark'}, rank ? (k === i ? '✓ You ranked this ' + PRIO_ORD[k] : '✕ You put this ' + PRIO_ORD[k] + ' · it goes ' + PRIO_ORD[i]) : i === 0 ? '✓ See first' : k === 0 ? '✕ Your pick · this one can wait' : 'Can wait') : null);
    })),
    !done ? e('div', {className:'btn-pair'},
      rank ? e('button', {className:'btn btn-ghost', disabled:!picks.length, onClick:function(){ setPicks([]); }}, 'Clear') : null,
      e('button', {className:'btn btn-primary' + (rank ? '' : ' btn-block'), disabled:picks.length < need, onClick:submit}, rank ? (picks.length < need ? 'Ranked ' + picks.length + ' of 4' : 'Check my ranking') : 'Check my answer')) : null,
    done ? e('div', {id:'prio-result', className:'verdict ' + (ok ? 'good' : 'bad')},
      ok ? (rank ? '✓ Perfect ranking. That’s how a nurse thinks.' : '✓ Correct. ' + x.pts[0].who.split(',')[0] + ' comes first.')
        : rank ? (picks[0] === 0 ? '◐ You picked the right client first, and ' + placed + ' of 4 are in the right place. Read why below.' : '✕ ' + placed + ' of 4 in the right place. Read why below, then try it again.')
        : '✕ Not quite. ' + x.pts[0].who.split(',')[0] + ' comes first. Read why below.') : null,
    done ? e('section', {className:'panel prio-why', 'aria-label':'The right order'},
      e('h2', null, rank ? 'The right order' : 'Who goes first, and why the others can wait'),
      e('ol', {className:'prio-order'}, x.pts.map(function(p, i){
        return e('li', {key:'w' + i},
          e('span', {className:'prio-rank num' + (i === 0 ? ' first' : '')}, rank ? PRIO_ORD[i] : i === 0 ? '1st' : 'Wait'),
          e('div', {className:'grow'},
            e('b', null, p.who + ' (' + letter(i) + ')'),
            e('div', {className:'prio-tags'}, (p.tags || []).map(function(t){ return e('span', {key:t, className:'pill' + (/^(a|b|c|d|un|sf)$/.test(t) ? ' amber' : '')}, PRIO_TAGS[t] || t); })),
            e('p', null, p.why)));
      }))) : null,
    done ? e('section', {className:'panel prio-rules', 'aria-label':'How to think about it'},
      e('h2', null, 'How to think about it'),
      e('ul', {className:'debrief'}, PRIO_RULE_ORDER.filter(function(r){ return x.rules.indexOf(r) !== -1; }).map(function(r){
        return e('li', {key:r}, e('b', null, PRIO_RULES[r].name + ': '), PRIO_RULES[r].text);
      }))) : null,
    done ? e('div', {className:'strat-tip', role:'note'}, e('span', {className:'eyebrow'}, 'Takeaway'), e('p', null, e('b', null, x.take))) : null,
    done && x.set === 'pn' && RNJOY.PN_SCOPE_NOTE ? e('p', {className:'small muted pn-note', role:'note'}, RNJOY.PN_SCOPE_NOTE) : null,
    done ? e('div', {className:'btn-pair'},
      e('button', {className:'btn btn-ghost', onClick:function(){ props.open(x.id); }}, 'Try again'),
      e('button', {className:'btn btn-primary', onClick:goNext}, next ? 'Next drill' : 'All drills')) : null,
    e('p', {className:'note'}, 'All clients are fictional. For study purposes only.'));
}
