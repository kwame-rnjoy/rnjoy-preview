/* RNJoy Prep: Next Gen NCLEX case studies. */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26000); }, 1000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

/* ================= NEXT GEN NCLEX CASE STUDIES (fictional clients) ================= */
var NGN_STEPS = ['Recognize cues', 'Analyze cues', 'Prioritize hypotheses', 'Generate solutions', 'Take action', 'Evaluate outcomes'];
var NGN_TYPE = {highlight:'Highlight', matrix:'Matrix grid', dropdown:'Drop-down sentence', multi:'Multiple select', bowtie:'Bowtie'};
var NGN_RULE = {
  highlight:'+1 for each correct highlight, −1 for each incorrect one. Your score can’t go below 0.',
  multi:'+1 for each correct choice, −1 for each incorrect one. Your score can’t go below 0.',
  matrix:'1 point for each row you get right.',
  dropdown:'1 point for each blank you get right.',
  bowtie:'1 point for each correct choice: 1 condition, 2 actions and 2 parameters.'
};

var NGN_CASES = RNJOY.NGN_CASES;   /* content: data/ngn-cases.js */
var NGN = {};
NGN_CASES.forEach(function(c){ NGN[c.id] = c; });

function ngnMax(q, cs){
  if (q.type === 'highlight') return cs.chart.notes[q.note].segs.filter(function(s){ return s[1]; }).length;
  if (q.type === 'multi') return q.opts.filter(function(o){ return o[1]; }).length;
  if (q.type === 'matrix') return q.rows.length;
  if (q.type === 'dropdown') return q.parts.filter(function(p){ return typeof p !== 'string'; }).length;
  if (q.type === 'bowtie') return 5;
  return 0;
}
function ngnBlankList(q){ return q.parts.filter(function(p){ return typeof p !== 'string'; }); }
/* a = the answer object for this question */
function ngnScore(q, cs, a){
  a = a || {};
  var max = ngnMax(q, cs), pts = 0;
  if (q.type === 'highlight' || q.type === 'multi') {
    var items = q.type === 'highlight' ? cs.chart.notes[q.note].segs : q.opts;
    var good = 0, bad = 0;
    (a.sel || []).forEach(function(i){ if (items[i] && items[i][1]) good++; else bad++; });
    pts = Math.max(0, good - bad);
  } else if (q.type === 'matrix') {
    q.rows.forEach(function(r, i){ if ((a.m || {})[i] === r[1]) pts++; });
  } else if (q.type === 'dropdown') {
    ngnBlankList(q).forEach(function(b, i){ if ((a.d || {})[i] === b.a) pts++; });
  } else if (q.type === 'bowtie') {
    [['c', q.conditions], ['a', q.actions], ['p', q.params]].forEach(function(g){
      (a[g[0]] || []).forEach(function(i){ if (g[1][i] && g[1][i][1]) pts++; });
    });
  }
  return {pts:Math.min(pts, max), max:max};
}
function ngnReady(q, a){
  a = a || {};
  if (q.type === 'highlight' || q.type === 'multi') return (a.sel || []).length > 0;
  if (q.type === 'matrix') return q.rows.every(function(r, i){ return (a.m || {})[i] != null; });
  if (q.type === 'dropdown') return ngnBlankList(q).every(function(b, i){ return (a.d || {})[i] != null; });
  if (q.type === 'bowtie') return (a.c || []).length === 1 && (a.a || []).length === 2 && (a.p || []).length === 2;
  return false;
}
function ngnTotalMax(cs){ if (cs.$p) return cs.points || 0; return cs.qs.reduce(function(s, q){ return s + ngnMax(q, cs); }, 0); }   /* $p: a locked case's stub on the protected site carries its points */

/* ---------- chart with tabs ---------- */
var NGN_TABS = [['notes', 'Nurse’s notes'], ['vitals', 'Vital signs'], ['labs', 'Lab results'], ['orders', 'Orders']];
function NgnChart(props){
  var cs = props.cs, tab = props.tab;
  var c = cs.chart, content;
  if (tab === 'notes') content = e('div', {className:'ngn-notes'}, c.notes.map(function(n, i){
    return e('div', {key:'n' + i, className:'ngn-note'}, e('b', {className:'num'}, n.time), e('p', null, n.segs.map(function(s){ return s[0]; }).join(' ')));
  }));
  else if (tab === 'vitals') content = e('div', {className:'ngn-scroll'}, e('table', {className:'ngn-table num'},
    e('thead', null, e('tr', null, e('th', null, 'Vital sign'), c.vitals.cols.map(function(t){ return e('th', {key:t}, t); }))),
    e('tbody', null, c.vitals.rows.map(function(r){
      var flag = r[c.vitals.cols.length + 1] === true;
      return e('tr', {key:r[0], className:flag ? 'flag' : ''}, e('th', {scope:'row'}, r[0]),
        c.vitals.cols.map(function(t, j){ return e('td', {key:t}, r[j + 1]); }));
    }))));
  else if (tab === 'labs') content = e('div', {className:'ngn-scroll'}, e('table', {className:'ngn-table num'},
    e('thead', null, e('tr', null, e('th', null, 'Test'), e('th', null, 'Result'), e('th', null, 'Reference range'))),
    e('tbody', null, c.labs.map(function(r){
      return e('tr', {key:r[0], className:r[3] ? 'flag' : ''}, e('th', {scope:'row'}, r[0]), e('td', null, r[1], r[3] ? e('span', {className:'ngn-hl-tag'}, ' Abnormal') : null), e('td', null, r[2]));
    }))));
  else content = e('ul', {className:'ngn-orders'}, c.orders.map(function(o, i){ return e('li', {key:'o' + i}, o); }));
  return e('div', {className:'ngn-chart'},
    e('div', {className:'ngn-chart-head'},
      e('span', null, e('b', null, cs.client), e('span', {className:'small muted'}, ' · ' + cs.setting)),
      e('button', {className:'ngn-toggle small', 'aria-expanded':props.open ? 'true' : 'false', onClick:props.onToggle}, props.open ? 'Hide chart' : 'Show chart')),
    props.open ? e(React.Fragment, null,
      e('div', {className:'ngn-tabs', role:'tablist', 'aria-label':'Patient chart'}, NGN_TABS.map(function(t){
        return e('button', {key:t[0], role:'tab', 'aria-selected':tab === t[0] ? 'true' : 'false', className:'ngn-tab' + (tab === t[0] ? ' on' : ''), onClick:function(){ props.setTab(t[0]); }}, t[1]);
      })),
      e('div', {className:'ngn-pane', role:'tabpanel'}, content)) : null);
}

/* ---------- trend table: the same measures over time, shown with a trend item ---------- */
function NgnTrend(props){
  var t = props.trend;
  return e('div', {className:'ngn-trend stack'},
    e('span', {className:'small muted'}, t.title),
    e('div', {className:'ngn-scroll'}, e('table', {className:'ngn-table num'},
      e('thead', null, e('tr', null, e('th', null, 'Measure'), t.cols.map(function(c){ return e('th', {key:c}, c); }))),
      e('tbody', null, t.rows.map(function(r){
        var flag = r[t.cols.length + 1] === true;
        return e('tr', {key:r[0], className:flag ? 'flag' : ''}, e('th', {scope:'row'}, r[0]),
          t.cols.map(function(c, j){ return e('td', {key:c}, r[j + 1]); }));
      })))));
}
function ngnTypes(q){ return NGN_TYPE[q.type] + (q.trend ? ' · Trend' : ''); }

/* ---------- question inputs ---------- */
function ngnMark(ok){ return e('span', {className:'ngn-mark ' + (ok ? 'ok' : 'no'), 'aria-hidden':'true'}, ok ? '✓' : '✗'); }

function NgnHighlight(props){
  var q = props.q, segs = props.cs.chart.notes[q.note].segs, sel = (props.a.sel || []), done = props.done;
  function toggle(i){ props.set({sel:sel.indexOf(i) !== -1 ? sel.filter(function(x){ return x !== i; }) : sel.concat([i])}); }
  return e('div', {className:'stack'},
    e('div', {className:'ngn-hl-box'},
      e('span', {className:'small muted num'}, 'Nurse’s note · ' + props.cs.chart.notes[q.note].time),
      e('p', null, segs.map(function(s, i){
        var on = sel.indexOf(i) !== -1, cls = 'ngn-hl';
        if (!done) cls += on ? ' on' : '';
        else cls += s[1] ? (on ? ' hit' : ' missed') : (on ? ' wrong' : '');
        /* a span (not a button) so long phrases wrap inline like real text */
        return e(React.Fragment, {key:'s' + i}, e('span', {className:cls + (done ? ' locked' : ''), role:'button', tabIndex:done ? -1 : 0, 'aria-pressed':on ? 'true' : 'false', 'aria-disabled':done ? 'true' : 'false',
          onClick:function(){ if (!done) toggle(i); },
          onKeyDown:function(ev){ if (!done && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); toggle(i); } }}, s[0]), ' ');
      }))),
    done ? e('div', {className:'ngn-explain'}, segs.map(function(s, i){
      var on = sel.indexOf(i) !== -1;
      return e('div', {key:'x' + i, className:'ngn-x'}, ngnMark(on === s[1]),
        e('div', null, e('b', null, s[0]), e('span', {className:'small'}, (s[1] ? 'Needs follow-up. ' : 'No immediate follow-up. ') + s[2] + (on && !s[1] ? ' (−1)' : on && s[1] ? ' (+1)' : !on && s[1] ? ' (missed)' : ''))));
    })) : e('p', {className:'small muted'}, 'Tap a phrase to highlight it. Tap again to remove the highlight.'));
}

function NgnMulti(props){
  var q = props.q, sel = (props.a.sel || []), done = props.done;
  function toggle(i){ props.set({sel:sel.indexOf(i) !== -1 ? sel.filter(function(x){ return x !== i; }) : sel.concat([i])}); }
  return e('div', {className:'opts'}, q.opts.map(function(o, i){
    var on = sel.indexOf(i) !== -1;
    var cls = 'ngn-check' + (on ? ' on' : '') + (done ? (o[1] ? (on ? ' good' : ' miss') : (on ? ' bad' : ' plain')) : '');
    return e('button', {key:'m' + i, className:cls, 'aria-pressed':on ? 'true' : 'false', disabled:done, onClick:function(){ toggle(i); }},
      e('span', {className:'ngn-box', 'aria-hidden':'true'}, on ? '✓' : ''),
      e('span', {className:'ngn-check-text'}, e('span', null, o[0]),
        done ? e('span', {className:'small ngn-why'}, e('b', null, (o[1] ? 'Correct choice. ' : 'Not correct. ') + (on ? (o[1] ? '(+1) ' : '(−1) ') : (o[1] ? '(missed) ' : ''))), o[2]) : null));
  }));
}

function NgnMatrix(props){
  var q = props.q, m = props.a.m || {}, done = props.done;
  function pick(r, c){ var n = Object.assign({}, m); n[r] = c; props.set({m:n}); }
  return e('div', {className:'ngn-matrix'}, q.rows.map(function(r, i){
    var ch = m[i];
    return e('div', {key:'r' + i, className:'ngn-row' + (done ? (ch === r[1] ? ' good' : ' bad') : '')},
      e('div', {className:'ngn-row-q'}, done ? ngnMark(ch === r[1]) : null, e('span', null, r[0])),
      e('div', {className:'ngn-cols c' + q.cols.length, role:'radiogroup', 'aria-label':r[0]}, q.cols.map(function(c, j){
        var cls = 'ngn-col' + (ch === j ? ' on' : '') + (done && j === r[1] ? ' right' : '') + (done && ch === j && j !== r[1] ? ' wrongpick' : '');
        return e('button', {key:'c' + j, role:'radio', 'aria-checked':ch === j ? 'true' : 'false', className:cls, disabled:done, onClick:function(){ pick(i, j); }}, c);
      })),
      done ? e('p', {className:'small ngn-why'}, e('b', null, 'Answer: ' + q.cols[r[1]] + '. '), r[2]) : null);
  }));
}

function NgnDropdown(props){
  var q = props.q, d = props.a.d || {}, done = props.done, bi = -1;
  function pick(i, v){ var n = Object.assign({}, d); n[i] = v === '' ? null : Number(v); props.set({d:n}); }
  var blanks = ngnBlankList(q);
  return e('div', {className:'stack'},
    e('p', {className:'ngn-sentence'}, q.parts.map(function(p, k){
      if (typeof p === 'string') return e(React.Fragment, {key:'t' + k}, p);
      bi++; var i = bi, val = d[i];
      return e('select', {key:'b' + k, className:'ngn-select' + (done ? (val === p.a ? ' good' : ' bad') : ''), value:val == null ? '' : String(val), disabled:done, 'aria-label':'Blank ' + (i + 1), onChange:function(ev){ pick(i, ev.target.value); }},
        e('option', {value:''}, 'Select…'),
        p.opts.map(function(o, j){ return e('option', {key:'o' + j, value:String(j)}, o[0]); }));
    })),
    done ? e('div', {className:'ngn-explain'}, blanks.map(function(b, i){
      return e('div', {key:'e' + i, className:'ngn-blank'},
        e('div', {className:'ngn-x'}, ngnMark(d[i] === b.a), e('b', null, 'Blank ' + (i + 1) + ': ' + b.opts[b.a][0])),
        e('ul', {className:'ngn-optwhy'}, b.opts.map(function(o, j){
          return e('li', {key:'w' + j, className:j === b.a ? 'ok' : (d[i] === j ? 'no' : '')}, e('b', null, o[0] + (d[i] === j ? ' (your choice)' : '') + ': '), o[1]);
        })));
    })) : null);
}

var BOW_GROUPS = [['c', 'conditions', 'Condition most likely', 1, 'Middle of the bowtie'], ['a', 'actions', 'Actions to take', 2, 'Left side of the bowtie'], ['p', 'params', 'Parameters to monitor', 2, 'Right side of the bowtie']];
/* picks = {c:[i], a:[i,i], p:[i,i]}; mode 'answer' (student picks, tap a slot to clear it) or 'key' (the correct answer) */
function BowtieDiagram(props){
  var q = props.q, picks = props.picks, done = props.done, key = props.mode === 'key';
  function slot(k, list, n){
    var i = (picks[k] || [])[n];
    var filled = i != null;
    var cls = 'ngn-slot' + (k === 'c' ? ' knot' : '') + (filled ? ' filled' : '') + ((done || key) && filled ? (list[i][1] ? ' good' : ' bad') : '');
    var label = filled ? list[i][0] : (k === 'c' ? 'Choose the condition' : k === 'a' ? 'Choose an action' : 'Choose a parameter');
    if (filled && !done && !key) return e('button', {key:k + n, className:cls, title:'Tap to remove', 'aria-label':label + '. Tap to remove.', onClick:function(){ props.onClear(k, i); }}, label);
    return e('div', {key:k + n, className:cls}, label);
  }
  return e('div', {className:'ngn-bow-wrap' + (key ? ' key' : ''), role:'group', 'aria-label':key ? 'Correct bowtie' : 'Bowtie diagram'},
    e('div', {className:'ngn-bow-heads', 'aria-hidden':'true'}, e('span', null, 'Actions to take'), e('span', null, 'Condition'), e('span', null, 'Parameters to monitor')),
    e('div', {className:'ngn-bow'},
      e('svg', {className:'ngn-bow-art', viewBox:'0 0 300 200', preserveAspectRatio:'none', 'aria-hidden':'true'},
        e('polygon', {className:'wing', points:'2,62 150,100 2,138'}),
        e('polygon', {className:'wing', points:'298,62 150,100 298,138'}),
        e('line', {className:'tie', x1:'60', y1:'42', x2:'130', y2:'100'}),
        e('line', {className:'tie', x1:'60', y1:'158', x2:'130', y2:'100'}),
        e('line', {className:'tie', x1:'240', y1:'42', x2:'170', y2:'100'}),
        e('line', {className:'tie', x1:'240', y1:'158', x2:'170', y2:'100'})),
      e('div', {className:'ngn-bow-side'}, slot('a', q.actions, 0), slot('a', q.actions, 1)),
      e('div', {className:'ngn-bow-mid'}, slot('c', q.conditions, 0)),
      e('div', {className:'ngn-bow-side'}, slot('p', q.params, 0), slot('p', q.params, 1))));
}
function NgnBowtie(props){
  var q = props.q, a = props.a, done = props.done;
  function toggle(key, i, limit){
    var cur = a[key] || [];
    var n;
    if (cur.indexOf(i) !== -1) n = cur.filter(function(x){ return x !== i; });
    else if (limit === 1) n = [i];
    else if (cur.length >= limit) return;
    else n = cur.concat([i]);
    var out = Object.assign({}, a); out[key] = n; props.set(out);
  }
  function clear(key, i){ var out = Object.assign({}, a); out[key] = (a[key] || []).filter(function(x){ return x !== i; }); props.set(out); }
  function right(list){ return list.map(function(o, i){ return o[1] ? i : -1; }).filter(function(i){ return i !== -1; }); }
  var perfect = done && ngnScore(q, null, a).pts === 5;
  return e('div', {className:'stack'},
    e(BowtieDiagram, {q:q, picks:a, done:done, onClear:clear}),
    !done ? e('p', {className:'small muted'}, 'Pick from the three lists below. Your choices fill the bowtie: the condition in the middle, actions on the left and parameters on the right. Tap a filled box to remove it.') : null,
    done && !perfect ? e('div', {className:'stack'}, e('h3', null, 'The correct bowtie'), e(BowtieDiagram, {q:q, picks:{c:right(q.conditions), a:right(q.actions), p:right(q.params)}, mode:'key'})) : null,
    BOW_GROUPS.map(function(g){
      var list = q[g[1]], cur = a[g[0]] || [];
      return e('div', {key:g[0], className:'stack ngn-bank'},
        e('div', {className:'row between'},
          e('span', {className:'grow-text'}, e('h3', null, g[2]), e('span', {className:'small muted'}, g[4] + ' · choose ' + g[3])),
          e('span', {className:'small muted num'}, cur.length + ' of ' + g[3] + ' chosen')),
        e('div', {className:'opts'}, list.map(function(o, i){
          var on = cur.indexOf(i) !== -1;
          var full = !on && g[3] > 1 && cur.length >= g[3];
          var cls = 'ngn-check' + (on ? ' on' : '') + (done ? (o[1] ? (on ? ' good' : ' miss') : (on ? ' bad' : ' plain')) : '');
          return e('button', {key:g[0] + i, className:cls, 'aria-pressed':on ? 'true' : 'false', disabled:done || full, onClick:function(){ toggle(g[0], i, g[3]); }},
            e('span', {className:'ngn-box' + (g[3] === 1 ? ' round' : ''), 'aria-hidden':'true'}, on ? '✓' : ''),
            e('span', {className:'ngn-check-text'}, e('span', null, o[0]),
              done ? e('span', {className:'small ngn-why'}, e('b', null, o[1] ? (on ? 'Correct (+1). ' : 'Correct answer you missed. ') : (on ? 'Not correct (0). ' : 'Not correct. ')), o[2]) : null));
        })));
    }));
}

/* ---------- one case, start to finish ---------- */
function NgnRun(props){
  var cs = props.cs;
  var s = useState({qi:0, answers:{}, done:{}, finished:false}); var st = s[0], setSt = s[1];
  var t = useState('notes'); var tab = t[0], setTab = t[1];
  var o = useState(true); var open = o[0], setOpen = o[1];
  var total = ngnTotalMax(cs);
  function scoreOf(i){ return ngnScore(cs.qs[i], cs, st.answers[i]); }
  if (st.finished) {
    var got = cs.qs.reduce(function(sum, q, i){ return sum + scoreOf(i).pts; }, 0);
    var pct = Math.round(got / total * 100);
    return e('div', {className:'stack'},
      e(BackBtn, {onClick:props.onExit, label:props.exitLabel || 'Case studies'}),
      e(Heading, {eyebrow:'Case study complete · ' + cs.client, title:got + ' of ' + total + ' points', sub:pct >= 80 ? 'Strong clinical judgment. You picked out what mattered and acted on it.' : pct >= 60 ? 'Good work. Review the steps below where you lost points.' : 'Every case teaches something. Look at the explanations, then try again.'}),
      e('div', {className:'panel'},
        e('div', {className:'row between'}, e('h3', null, 'Score'), e('span', {className:'num'}, pct + '%')),
        e(Bar, {value:pct, tone:pct >= 80 ? 'good' : pct >= 60 ? 'amber' : 'bad'})),
      e('div', {className:'list'}, cs.qs.map(function(q, i){
        var sc = scoreOf(i);
        return e('div', {key:'q' + i, className:'li ngn-sum'},
          e('span', {className:'level-badge num'}, i + 1),
          e('span', {className:'grow'},
            e('span', {className:'row between'}, e('b', null, NGN_STEPS[i]), e('span', {className:'num small'}, sc.pts + '/' + sc.max)),
            e('span', {className:'small muted'}, ngnTypes(q)),
            e(Bar, {value:sc.max ? sc.pts / sc.max * 100 : 0, tone:sc.pts === sc.max ? 'good' : sc.pts > 0 ? 'amber' : 'bad'})));
      })),
      e('div', {className:'panel'}, e('h3', null, 'Key takeaway'), e('p', null, cs.takeaway)),
      e('div', {className:'btn-pair'},
        e('button', {className:'btn btn-ghost', onClick:props.onExit}, props.otherLabel || 'All case studies'),
        e('button', {className:'btn btn-primary', onClick:props.onRestart}, 'Try again')));
  }
  var qi = st.qi, q = cs.qs[qi], a = st.answers[qi] || {}, done = !!st.done[qi];
  function set(v){ var n = Object.assign({}, st.answers); n[qi] = v; setSt(Object.assign({}, st, {answers:n})); }
  function submit(){ var d = Object.assign({}, st.done); d[qi] = true; setSt(Object.assign({}, st, {done:d})); }
  function next(){
    if (qi === cs.qs.length - 1) {
      var got = cs.qs.reduce(function(sum, q2, i){ return sum + scoreOf(i).pts; }, 0);
      props.onDone(cs.id, Math.round(got / total * 100));
      setSt(Object.assign({}, st, {finished:true}));
    } else setSt(Object.assign({}, st, {qi:qi + 1}));
    try { window.scrollTo(0, 0); } catch (err) {}
  }
  var sc = done ? ngnScore(q, cs, a) : null;
  var input = q.type === 'highlight' ? NgnHighlight : q.type === 'multi' ? NgnMulti : q.type === 'matrix' ? NgnMatrix : q.type === 'dropdown' ? NgnDropdown : NgnBowtie;
  return e('div', {className:'stack'},
    e('div', {className:'row between'},
      e(BackBtn, {onClick:props.onExit, label:props.exitLabel || 'Case studies'}),
      e('span', {className:'small muted num'}, 'Question ' + (qi + 1) + ' of ' + cs.qs.length)),
    e('div', {className:'progress-line'}, e('i', {style:{width:((qi + (done ? 1 : 0)) / cs.qs.length * 100) + '%'}})),
    e(NgnChart, {cs:cs, tab:tab, setTab:setTab, open:open, onToggle:function(){ setOpen(!open); }}),
    e(ReportLink, {kind:'ngn', id:cs.id + ' question ' + (qi + 1), title:cs.title}),
    e('div', {className:'panel'},
      e('div', {className:'row'}, e('span', {className:'pill'}, 'Step ' + (qi + 1) + ' · ' + NGN_STEPS[qi]), e('span', {className:'pill amber'}, NGN_TYPE[q.type]), q.trend ? e('span', {className:'pill'}, 'Trend') : null),
      e('h2', {className:'ngn-prompt'}, q.prompt),
      q.trend ? e(NgnTrend, {trend:q.trend}) : null,
      e(input, {key:'in' + qi, q:q, cs:cs, a:a, set:set, done:done}),
      e('p', {className:'small muted'}, 'Scoring: ' + NGN_RULE[q.type]),
      done ? e('div', {className:'verdict ' + (sc.pts === sc.max ? 'good' : sc.pts > 0 ? 'amber-v' : 'bad')},
        e('span', {className:'num'}, sc.pts + ' of ' + sc.max + ' points'),
        e('span', null, sc.pts === sc.max ? '· Full marks' : sc.pts > 0 ? '· Partial credit' : '· No points this time')) : null,
      done
        ? e('button', {className:'btn btn-primary btn-block', onClick:next}, qi === cs.qs.length - 1 ? 'See my results' : 'Next question')
        : e('button', {className:'btn btn-primary btn-block', disabled:!ngnReady(q, a), onClick:submit}, 'Submit answer'),
      !done && q.type === 'bowtie' && !ngnReady(q, a) ? e('p', {className:'small muted'}, 'Choose 1 condition, 2 actions and 2 parameters to submit.') : null));
}

function NgnHome(props){
  var plan = React.useContext(PlanCtx);
  var s = useState({id:props.open ? props.open.id : null, run:0}); var st = s[0], setSt = s[1];   /* open: a case started from the study plan */
  var best = props.data.ngnBest || {};
  if (st.id && NGN[st.id] && !ngnFree(st.id)) return e(LockedScreen, {feature:'ngnAll', back:'practise', go:props.go});
  if (st.id && NGN[st.id]) return e(NgnRun, {key:st.id + '-' + st.run, cs:NGN[st.id], onDone:props.onNgnDone,
    onExit:function(){ if (props.onBack) { props.onBack(); return; } setSt({id:null, run:st.run + 1}); try { window.scrollTo(0, 0); } catch (err) {} },
    onRestart:function(){ setSt({id:st.id, run:st.run + 1}); try { window.scrollTo(0, 0); } catch (err) {} },
    exitLabel:props.onBack ? 'Study plan' : null, otherLabel:props.onBack ? 'Back to your plan' : null});
  function card(c){
    var bow = c.qs.map(function(q){ return q.type; }).indexOf('bowtie'), trend = c.qs.some(function(q){ return q.trend; });
    return e('button', {key:c.id, className:'li', onClick:function(){
        if (!ngnFree(c.id)) { plan.showLocked('ngnAll', 'ngn', 'This case study is Premium', 'On the Free plan you get one Next Gen case study in each course, and every Foundations case study.'); return; }
        setSt({id:c.id, run:st.run + 1}); try { window.scrollTo(0, 0); } catch (err) {} }},
      e('span', {className:'grow'},
        e('span', {className:'row between'}, e('b', null, c.title, ' ', lockMark(!ngnFree(c.id))), e('span', {className:'small muted num'}, ngnTotalMax(c) + ' points')),
        e('span', {className:'small muted'}, c.client + ' · ' + c.setting),
        e('span', {className:'small'}, c.blurb),
        bow !== -1 ? e('span', {className:'small muted'}, 'Includes a bowtie question (question ' + (bow + 1) + ')' + (trend ? ' and a trend question' : '')) : null,
        e('span', {className:'small num'}, best[c.id] != null ? '★ Best score: ' + best[c.id] + '%' : 'Not tried yet')),
      e('span', {className:'chev', 'aria-hidden':'true'}, '›'));
  }
  /* cases grouped by course, in course order; any case without a course goes last */
  var groups = COURSES.map(function(co){ return {course:co, cases:NGN_CASES.filter(function(c){ return NGN_COURSE[c.id] === co.id; })}; })
    .filter(function(g){ return g.cases.length; });
  var rest = NGN_CASES.filter(function(c){ return !groups.some(function(g){ return g.course.id === NGN_COURSE[c.id]; }); });
  if (rest.length) groups.push({course:{id:'other', name:'More cases'}, cases:rest});
  return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ props.go('practise'); }, label:'Practice'}),
    e(Heading, {eyebrow:'Practice · Next Gen NCLEX', title:'Case studies', sub:'Read a patient’s chart, then answer 6 questions that build on the chart. You get partial credit, and every answer is explained.'}),
    e('ol', {className:'ngn-steps'}, NGN_STEPS.map(function(n, i){ return e('li', {key:n}, e('span', {className:'level-badge num'}, i + 1), e('span', {className:'grow-text'}, e('span', null, n))); })),
    e('p', {className:'small muted'}, 'Question types include highlight, matrix grid, drop-down sentence, multiple select, bowtie and trend items.'),
    groups.map(function(g){
      return e('div', {key:g.course.id, className:'stack'}, e('span', {className:'eyebrow'}, g.course.name + ' · ' + g.cases.length + (g.cases.length === 1 ? ' case' : ' cases')),
        e('div', {className:'list'}, g.cases.map(card)));
    }),
    e('p', {className:'note'}, 'All clients are made up. Question styles are modeled on the Next Generation NCLEX for practice and aren’t official exam items.'));
}
