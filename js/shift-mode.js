/* RNJoy Prep: Shift Mode. */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 25000); }, 2000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

/* ================= SHIFT MODE: prioritize 4 fictional patients ================= */
var SHIFTS = RNJOY.SHIFTS;   /* content: data/shifts.js */
var SHIFT_MAX = 6;   /* 3 scored choices × 2 points (the last patient is the only one left) */

function hhmm(min){ var h = Math.floor(min / 60) % 24, m = min % 60; return (h < 10 ? '0' : '') + h + ':' + (m < 10 ? '0' : '') + m; }
function shiftInit(shift){
  return {pts:shift.patients.map(function(p){ return {id:p.id, v:Object.assign({}, p.v), p:p.p, tags:p.tags, why:p.why, seenText:p.seen, update:null, worsened:false, seen:false, seenAt:null}; }),
    visits:0, clock:shift.start, log:[], feedback:null};
}
function shiftRemaining(st){
  return st.pts.map(function(x, i){ return {x:x, i:i}; }).filter(function(o){ return !o.x.seen; })
    .sort(function(a, b){ return (a.x.p - b.x.p) || (a.i - b.i); }).map(function(o){ return o.x; });
}
function shiftVisit(st, shift, id){
  var def = {}; shift.patients.forEach(function(p){ def[p.id] = p; });
  var rem = shiftRemaining(st);
  var chosen = rem.filter(function(x){ return x.id === id; })[0];
  var scored = rem.length > 1;
  /* "Close" (1 point) only when the patient left waiting isn't unstable: making an unstable or deteriorating patient wait delays essential care, so it scores 0 */
  var urgent = rem[0].worsened || (rem[0].tags || []).some(function(t){ return /^Unstable|^Time-critical/.test(t); });
  var pts = !scored ? 0 : chosen.p === rem[0].p ? 2 : (!urgent && rem.length > 1 && chosen.p === rem[1].p ? 1 : 0);
  var best = rem[0];
  var next = JSON.parse(JSON.stringify(st));
  var me = next.pts.filter(function(x){ return x.id === id; })[0];
  me.seen = true; me.seenAt = st.clock;
  next.visits = st.visits + 1; next.clock = st.clock + 20;
  var alerts = [];
  next.pts.forEach(function(x){
    var w = def[x.id].worsen;
    if (!x.seen && w && !x.worsened && next.visits >= w.after) {
      x.worsened = true; x.p = w.p; x.tags = w.tags; x.why = w.why; x.seenText = w.seen; x.update = w.update;
      Object.keys(w.v).forEach(function(k){ x.v[k] = w.v[k]; });
      alerts.push({id:x.id, name:def[x.id].name, text:w.update, unexpected:!!w.unexpected});
    }
  });
  var entry = {id:id, name:def[id].name, scored:scored, pts:pts, why:chosen.why, tags:chosen.tags,
    bestId:best.id, bestName:def[best.id].name, bestWhy:best.why, bestTags:best.tags, seenText:chosen.seenText, at:st.clock, worsenedBefore:chosen.worsened};
  next.log = st.log.concat([entry]);
  next.feedback = {entry:entry, alerts:alerts};
  return next;
}
function shiftIdeal(shift){
  var st = shiftInit(shift), order = [], worse = [];
  while (shiftRemaining(st).length) {
    var pick = shiftRemaining(st)[0];
    st = shiftVisit(st, shift, pick.id);
    order.push(st.feedback.entry.name);
    st.feedback.alerts.forEach(function(a){ worse.push(a.name); });
  }
  return {order:order, worse:worse};
}

function VitalsLine(props){
  var v = props.v;
  var items = [['HR', v.hr, flagOf('hr', v.hr, v)], ['BP', v.sbp + '/' + v.dbp, flagOf('bp', 1, v)], ['RR', v.rr, flagOf('rr', v.rr, v)],
    ['SpO₂', v.spo2 + '%', flagOf('spo2', v.spo2, v)], ['T', tempText(v.temp), flagOf('temp', v.temp, v)]];
  if (v.glu != null) items.push(['Glu', v.glu, flagOf('glu', v.glu, v)]);
  return e('span', {className:'vline num'}, items.map(function(it){
    return e('span', {key:it[0], className:'vchip' + (it[2] ? ' flag' : '')}, e('small', null, it[0] + ' '), String(it[1]));
  }));
}

function ShiftRun(props){
  var shift = props.shift;
  var def = {}; shift.patients.forEach(function(p){ def[p.id] = p; });
  var s = useState(function(){ return shiftInit(shift); }); var st = s[0], setSt = s[1];
  var d = useState(false); var done = d[0], setDone = d[1];
  var rem = shiftRemaining(st);
  var fb = st.feedback;

  function choose(id){ if (fb || done) return; setSt(shiftVisit(st, shift, id)); }
  function next(){
    var clear = Object.assign({}, st, {feedback:null});
    if (!shiftRemaining(st).length) {
      var score = st.log.reduce(function(a, l){ return a + l.pts; }, 0);
      props.onDone(shift.id, score);
      setDone(true);
    }
    setSt(clear);
    try { window.scrollTo(0, 0); } catch (err) {}
  }

  if (done) {
    var score = st.log.reduce(function(a, l){ return a + l.pts; }, 0);
    var ideal = shiftIdeal(shift);
    var worsened = st.pts.filter(function(x){ return x.worsened; });
    var rating = score === SHIFT_MAX ? 'Excellent prioritization' : score >= 4 ? 'Good, with some gaps' : 'Review the priority principles below';
    return e(React.Fragment, null,
      e(BackBtn, {onClick:props.onExit, label:'Shifts'}),
      e('div', {className:'panel'},
        e('span', {className:'eyebrow'}, 'Shift Mode · ' + shift.title),
        e('div', {className:'big num'}, score + '/' + SHIFT_MAX),
        e('p', {className:'muted'}, rating),
        worsened.length ? e('p', {className:'small'}, worsened.map(function(x){ return def[x.id].name.split(',')[0] + (def[x.id].worsen.unexpected ? ' deteriorated unexpectedly' : ' got worse while waiting'); }).join('. ') + '.') : e('p', {className:'small'}, 'No patient got worse while waiting.')),
      e('div', {className:'stack'},
        e('h2', null, 'Your order'),
        e('div', {className:'list'}, st.log.map(function(l, i){
          return e('div', {key:'y' + i, className:'li review'},
            e('span', {className:'level-badge num'}, i + 1),
            e('span', {className:'grow'},
              e('span', {className:'row between'}, e('b', null, l.name), l.scored
                ? e('span', {className:'pill' + (l.pts === 2 ? ' good' : l.pts === 1 ? ' amber' : ' bad')}, l.pts === 2 ? 'Right priority' : l.pts === 1 ? 'Close' : 'Not the priority')
                : e('span', {className:'pill'}, 'Last patient')),
              e('span', {className:'small muted num'}, 'Seen at ' + hhmm(l.at))));
        }))),
      e('div', {className:'stack'},
        e('h2', null, 'Ideal order'),
        e('div', {className:'panel'},
          e('ol', {className:'steps'}, ideal.order.map(function(n, i){ return e('li', {key:'i' + i}, n); })),
          ideal.worse.length ? e('p', {className:'small muted'}, 'Even in the ideal order, ' + ideal.worse.map(function(n){ return n.split(',')[0]; }).join(' and ') + ' deteriorated unexpectedly, so priorities had to change mid-shift.') : null)),
      e('div', {className:'panel key-points'},
        e('h3', null, 'Priority principles'),
        e('ul', {className:'debrief'},
          e('li', null, 'ABCs first: Airway, then Breathing, then Circulation.'),
          e('li', null, 'Maslow: physiological needs first, then safety, then love and belonging, and esteem.'),
          e('li', null, 'Unstable before stable, unexpected changes before expected findings, and acute before chronic.'),
          e('li', null, 'Re-prioritize every time something changes.'),
          e('li', null, 'Delegate stable, routine tasks so you can reach the sickest clients.'))),
      e('div', {className:'btn-pair'},
        e('button', {className:'btn btn-ghost', onClick:props.onExit}, 'Other shifts'),
        e('button', {className:'btn btn-primary', onClick:props.onRestart}, 'Try again')));
  }

  var lastOne = !fb && rem.length === 1;
  return e(React.Fragment, null,
    e('div', {className:'row between'},
      e(BackBtn, {onClick:props.onExit, label:'Shifts'}),
      e('span', {className:'small muted num'}, '🕒 ' + hhmm(st.clock) + ' · Visit ' + Math.min(st.visits + (fb ? 0 : 1), 4) + ' of 4')),
    e('div', {className:'stack', style:{gap:'4px'}},
      e('span', {className:'eyebrow'}, 'Shift Mode · ' + shift.title),
      e('p', {className:'stem'}, fb ? 'Visit ' + st.visits + ' done.' : st.visits === 0 ? 'Handover is done. Who will you see first?' : lastOne ? 'One patient left.' : 'Who will you see next?')),
    fb ? e('div', {className:'verdict ' + (!fb.entry.scored || fb.entry.pts === 2 ? 'good' : fb.entry.pts === 1 ? 'amber-v' : 'bad'), role:'status'},
      e('span', {className:'stack', style:{gap:'8px'}},
        e('b', null, !fb.entry.scored ? 'Last patient: ' + fb.entry.name.split(',')[0] : fb.entry.pts === 2 ? '✓ Right priority: ' + fb.entry.name.split(',')[0] : fb.entry.pts === 1 ? 'Close, but not first' : '✕ Not the priority'),
        e('span', {className:'tagrow'}, fb.entry.tags.map(function(tg){ return e('span', {key:tg, className:'tag'}, tg); })),
        e('span', {className:'small'}, fb.entry.why),
        fb.entry.scored && fb.entry.pts < 2 ? e('span', {className:'small'}, e('b', null, 'More urgent: ' + fb.entry.bestName.split(',')[0] + '. '), fb.entry.bestWhy) : null,
        e('span', {className:'small muted'}, 'At the bedside: ' + fb.entry.seenText))) : null,
    fb && fb.alerts.length ? e('div', {className:'alert-box', role:'alert'}, fb.alerts.map(function(a){
      return e('p', {key:a.id}, e('b', null, '⚠ ' + hhmm(st.clock) + ' update: ' + a.name.split(',')[0] + '. '), a.text);
    })) : null,
    fb ? e('button', {className:'btn btn-primary btn-block', onClick:next}, shiftRemaining(st).length ? 'Next decision' : 'See shift summary') : null,
    e('div', {className:'list'}, st.pts.map(function(x){
      var p = def[x.id];
      return e('button', {key:x.id, className:'li shift-pt' + (x.seen ? ' seen' : '') + (x.worsened && !x.seen ? ' worse' : ''), disabled:x.seen || !!fb, onClick:function(){ choose(x.id); }},
        e('span', {className:'grow'},
          e('span', {className:'row between'}, e('b', null, p.name), e('span', {className:'small muted'}, x.seen ? 'Seen ' + hhmm(x.seenAt) : p.bed)),
          e('span', {className:'small'}, p.report),
          x.seen ? e('span', {className:'small muted'}, '✓ ' + x.seenText) : null,
          !x.seen && x.update ? e('span', {className:'small update-line'}, '⚠ Update: ' + x.update) : null,
          x.seen ? null : e(VitalsLine, {v:x.v})));
    })));
}

function ShiftMode(props){
  var s = useNavState('shift.view', {i:-1, run:0}); var st = s[0], setSt = s[1];
  var best = props.data.shiftBest || {};
  if (st.i >= 0) return e(ShiftRun, {key:st.i + '-' + st.run, shift:SHIFTS[st.i], onDone:props.onDone,
    onExit:function(){ setSt({i:-1, run:st.run + 1}); }, onRestart:function(){ setSt({i:st.i, run:st.run + 1}); }});
  return e(React.Fragment, null,
    e(BackBtn, {onClick:props.onExit, label:'Simulate'}),
    e(Heading, {eyebrow:'Simulate · Shift Mode', title:'Who do you see first?', sub:'Each shift starts with 4 patients. Pick who to see first, then next, and so on. Each visit takes 20 minutes, and patients you haven’t seen can get worse.'}),
    e('div', {className:'list'}, SHIFTS.map(function(sh, i){
      return e('button', {key:sh.id, className:'li', onClick:function(){ setSt({i:i, run:st.run + 1}); }},
        e('span', {className:'level-badge num'}, i + 1),
        e('span', {className:'grow'},
          e('span', {className:'row between'}, e('b', null, sh.title), e('span', {className:'small muted num'}, 'Starts ' + hhmm(sh.start))),
          e('span', {className:'small muted'}, sh.patients.map(function(p){ return p.name.split(',')[0]; }).join(', ')),
          e('span', {className:'small num'}, best[sh.id] != null ? '★ Best: ' + best[sh.id] + '/' + SHIFT_MAX : 'Not played yet')));
    })),
    e('p', {className:'note'}, 'All patients are fictional. Real prioritization also depends on your setting, your team and local policy.'));
}
