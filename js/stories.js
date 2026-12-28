/* RNJoy Prep: Patients You Follow (connected stories). */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26000); }, 1000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

/* ================= PATIENTS YOU FOLLOW: connected stories (fictional) =================
 * Content: data/stories.js (Mr. Johnson and Ms. Brown, chapters 1–3, in the simulator-case format) and data/stories/*.js
 * (new chapters and patients). A chapter has tasks: "choice" decisions (kind: decision, sbar, teach or delegate) and Next Gen
 * items (highlight, matrix, dropdown, multi, bowtie), a chart that grows chapter by chapter, and "carry" rules: a flag set by a
 * choice in an earlier chapter changes a later one ("Because earlier you…").
 * Saved progress: storyBest[chapter id] = best % (as before) and storyLast[chapter id] = the latest run (flags, turning points). */
var STORY_CASES = RNJOY.STORY_CASES;   /* the original chapters: also playable as cases (favorites, search) */
STORY_CASES.forEach(function(c){ CASE[c.id] = c; });
var STORIES = RNJOY.STORIES;
var STORY_CH = {};
STORY_CASES.concat(RNJOY.STORY_CHAPTERS || []).forEach(function(c){ STORY_CH[c.id] = c; });
/* Charts and flags for the original chapters, kept apart so their content stays as it was */
Object.keys(RNJOY.STORY_CHARTS || {}).forEach(function(id){ if (STORY_CH[id]) STORY_CH[id].chart = RNJOY.STORY_CHARTS[id]; });
Object.keys(RNJOY.STORY_FLAGS || {}).forEach(function(id){
  var c = STORY_CH[id]; if (!c) return;
  RNJOY.STORY_FLAGS[id].forEach(function(f){   /* [step index, start of the option text, flag, turning point] */
    var st = c.steps[f[0]], o = st && st.o.filter(function(x){ return x.t.indexOf(f[1]) === 0; })[0];
    if (o) { o.flag = f[2]; if (f[3]) o.turn = f[3]; }
  });
});
var STORY_KIND = {decision:'Decision', sbar:'SBAR call', teach:'Teaching moment', delegate:'Delegation'};
var storyResume = null;   /* the story to reopen after visiting a linked flashcard, deep dive or quiz */

/* While the switch (js/features.js) is OFF, students see only the original stories: the chapters that are in the original format (STORY_CASES),
 * so nothing added later (new chapters, new patients) shows. */
var CLASSIC_STORIES = STORIES.map(function(st){ return Object.assign({}, st, {chapters:st.chapters.filter(function(id){ return STORY_CASES.some(function(c){ return c.id === id; }); })}); }).filter(function(st){ return st.chapters.length; });
function storyList(){ return FEATURES.patientsYouFollow ? STORIES : CLASSIC_STORIES; }

/* Free plan: Mr. Johnson's story (all 5 chapters). Every other patient uses the Premium lock. */
var STORY_FREE = 'johnson';
function storyFree(story){ return isPremium() || !story || story.id === STORY_FREE; }
function storyLockMsg(){ return 'Mr. Johnson’s story is free, all 5 chapters. Premium unlocks all ' + STORIES.length + ' patients, with 5 connected chapters each.'; }

function storyRating(p){ return p >= 80 ? 'Strong, safe care' : p >= 50 ? 'Safe, with some gaps' : 'Unsafe: worth replaying'; }
function storyById(id){ return STORIES.filter(function(x){ return x.id === id; })[0]; }
/* The chapter's tasks: new chapters list them in tasks; the original chapters' steps are choice tasks */
function chTasks(c){ return c.tasks || c.steps.map(function(s){ return Object.assign({type:'choice'}, s); }); }
/* Flags from the latest run of every earlier chapter in the story */
function storyFlags(story, chId, last){
  var flags = {};
  story.chapters.slice(0, story.chapters.indexOf(chId)).forEach(function(id){ ((last[id] || {}).flags || []).forEach(function(f){ flags[f] = true; }); });
  return flags;
}
function carriedFor(c, flags){ return (c.carry || []).filter(function(r){ return flags[r.if]; }); }

/* The chart so far: notes and vitals from every chapter up to this one, labs as a trend, and the current medicines and orders */
function storyChart(story, chId, carried){
  var upto = story.chapters.slice(0, story.chapters.indexOf(chId) + 1).map(function(id){ return STORY_CH[id]; }).filter(function(c){ return c.chart; });
  var notes = [], vcols = [], vrows = {}, vorder = [], lcols = [], lrows = {}, lorder = [], meds = [], orders = [];
  function table(t, cols, rows, order){
    if (!t) return;
    var base = cols.length;
    t.cols.forEach(function(x){ cols.push(x); });
    t.rows.forEach(function(r){
      if (!rows[r[0]]) { rows[r[0]] = {vals:{}, flag:false}; order.push(r[0]); }
      t.cols.forEach(function(x, j){ rows[r[0]].vals[base + j] = r[j + 1]; });
      rows[r[0]].flag = r[t.cols.length + 1] === true;   /* flag from the latest chapter that has this row */
    });
  }
  upto.forEach(function(c){
    var ch = c.chart;
    (ch.notes || []).forEach(function(n){ notes.push({time:n.time, text:n.segs.map(function(s){ return s[0]; }).join(' '), ch:c.chapter}); });
    table(ch.vitals, vcols, vrows, vorder);
    table(ch.labs, lcols, lrows, lorder);
    if (ch.meds) meds = ch.meds;
    if (ch.orders) orders = ch.orders;
  });
  (carried || []).forEach(function(r){ if (r.chartNote) notes.push({time:r.chartNote[0], text:r.chartNote[1], ch:STORY_CH[chId].chapter, carry:true}); });
  function rowsOf(cols, rows, order){ return order.map(function(k){ return [k].concat(cols.map(function(x, j){ return rows[k].vals[j] == null ? '–' : rows[k].vals[j]; })).concat([rows[k].flag]); }); }
  return {notes:notes, vitals:{cols:vcols, rows:rowsOf(vcols, vrows, vorder)}, labs:{cols:lcols, rows:rowsOf(lcols, lrows, lorder)}, meds:meds, orders:orders};
}

var STORY_TABS = [['notes', 'Nurse’s notes'], ['vitals', 'Vital signs'], ['labs', 'Labs'], ['meds', 'Medicines'], ['orders', 'Orders']];
function StoryChart(props){
  var c = props.chart, tab = props.tab, content;
  function grid(t, first){
    if (!t.cols.length) return e('p', {className:'small muted'}, 'Nothing recorded yet.');
    return e('div', {className:'ngn-scroll'}, e('table', {className:'ngn-table num'},
      e('thead', null, e('tr', null, e('th', null, first), t.cols.map(function(x, j){ return e('th', {key:'h' + j}, x); }))),
      e('tbody', null, t.rows.map(function(r){
        var flag = r[t.cols.length + 1] === true;
        return e('tr', {key:r[0], className:flag ? 'flag' : ''}, e('th', {scope:'row'}, r[0]), t.cols.map(function(x, j){ return e('td', {key:'c' + j}, r[j + 1]); }));
      }))));
  }
  if (tab === 'notes') content = e('div', {className:'ngn-notes'}, c.notes.slice().reverse().map(function(n, i){   /* newest first */
    return e('div', {key:'n' + i, className:'ngn-note'}, e('b', {className:'num'}, 'Chapter ' + n.ch + ' · ' + n.time), e('p', null, n.carry ? e('span', {className:'ngn-hl-tag'}, 'Because of earlier care: ') : null, n.text));
  }));
  else if (tab === 'vitals') content = grid(c.vitals, 'Vital sign');
  else if (tab === 'labs') content = grid(c.labs, 'Test');
  else if (tab === 'meds') content = c.meds.length ? e('div', {className:'ngn-scroll'}, e('table', {className:'ngn-table'},
    e('thead', null, e('tr', null, e('th', null, 'Medicine'), e('th', null, 'Dose and route'), e('th', null, 'Notes'))),
    e('tbody', null, c.meds.map(function(m, i){ return e('tr', {key:'m' + i}, e('th', {scope:'row'}, m[0]), e('td', null, m[1]), e('td', null, m[2] || '')); })))) : e('p', {className:'small muted'}, 'No medicines recorded yet.');
  else content = c.orders.length ? e('ul', {className:'ngn-orders'}, c.orders.map(function(o, i){ return e('li', {key:'o' + i}, o); })) : e('p', {className:'small muted'}, 'No orders recorded yet.');
  return e('div', {className:'ngn-chart'},
    e('div', {className:'ngn-chart-head'},
      e('span', null, e('b', null, props.client), e('span', {className:'small muted'}, ' · ' + props.setting)),
      e('button', {className:'ngn-toggle small', 'aria-expanded':props.open ? 'true' : 'false', onClick:props.onToggle}, props.open ? 'Hide chart' : 'Show chart')),
    props.open ? e(React.Fragment, null,
      e('div', {className:'ngn-tabs story-tabs', role:'tablist', 'aria-label':'Patient chart'}, STORY_TABS.map(function(t){
        return e('button', {key:t[0], role:'tab', 'aria-selected':tab === t[0] ? 'true' : 'false', className:'ngn-tab' + (tab === t[0] ? ' on' : ''), onClick:function(){ props.setTab(t[0]); }}, t[1]);
      })),
      e('div', {className:'ngn-pane', role:'tabpanel'}, content)) : null);
}

function StoryTip(props){
  var t = props.task;
  if (!t.st || !t.tip || !STRAT[t.st]) return null;
  return e('div', {className:'strat-tip', role:'note'}, e('span', {className:'eyebrow'}, 'How to think about this'),
    e('p', null, e('b', null, STRAT[t.st].name + (t.st === 'sata' ? ': ' : ' question: ')), t.tip));
}
function BecauseNote(props){
  return e('div', {className:'panel prev-panel because'}, e('span', {className:'eyebrow'}, 'Because earlier you…'), props.items.map(function(r, i){ return e('p', {key:'b' + i}, r.note); }));
}

/* One chapter, from intro to debrief */
function StoryRun(props){
  var story = props.story, c = STORY_CH[props.chId];
  var carried = useMemo(function(){ return carriedFor(c, props.flags); }, []);
  var tasks = useMemo(function(){
    var list = chTasks(c).slice();
    carried.forEach(function(r){ if (r.task) list.splice(Math.min(r.at == null ? 0 : r.at, list.length), 0, Object.assign({because:r.note}, r.task)); });
    return list;
  }, []);
  var start = useMemo(function(){ return carried.reduce(function(v, r){ return r.v || r.set ? applyVitals(v, {v:r.v, set:r.set}, c.limits) : v; }, c.vitals); }, []);
  var chart = useMemo(function(){ return c.chart ? storyChart(story, c.id, carried) : null; }, []);
  var looks = carried.filter(function(r){ return r.looks; }).map(function(r){ return r.looks; }).pop() || c.looks;
  var s = useState({phase:'intro', idx:0, picked:-1, ngn:{}, done:false, vitals:start, prev:null, status:looks, hist:[]}); var st = s[0], setSt = s[1];
  var tb = useState('notes'); var tab = tb[0], setTab = tb[1];
  var op = useState(false); var chartOpen = op[0], setChartOpen = op[1];
  var task = tasks[st.idx];
  var opts = useMemo(function(){ return task && task.type === 'choice' ? shuffle(task.o) : []; }, [st.idx]);
  var cs = {chart:{notes:(c.chart && c.chart.notes) || []}};   /* for highlight items: this chapter's own notes */
  function top(){ try { window.scrollTo(0, 0); } catch (err) {} }
  function upd(x){ setSt(Object.assign({}, st, x)); }

  var chartEl = chart ? e(StoryChart, {chart:chart, client:c.patient, setting:c.setting || c.topic, tab:tab, setTab:setTab, open:chartOpen, onToggle:function(){ setChartOpen(!chartOpen); }}) : null;
  var head = e('div', {className:'row between'}, e(BackBtn, {onClick:props.onExit, label:story.name}),
    st.phase === 'task' ? e('span', {className:'small muted num'}, 'Task ' + (st.idx + 1) + ' of ' + tasks.length) : e(ReportLink, {kind:'case', id:c.id, title:c.title}));

  if (st.phase === 'intro') {
    return e(React.Fragment, null, head,
      e('div', {className:'stack', style:{gap:'8px'}},
        e('span', {className:'eyebrow'}, story.name + ' · Chapter ' + c.chapter + (c.setting ? ' · ' + c.setting : '')),
        e('h1', null, c.title),
        e('p', {className:'muted'}, c.patient + ' (fictional)' + (c.time ? ' · ' + c.time : ''))),
      props.previously ? e('div', {className:'panel prev-panel'}, e('span', {className:'eyebrow'}, props.previously.title), e('p', null, props.previously.text), props.previously.result ? e('p', {className:'small num'}, props.previously.result) : null) : null,
      carried.length ? e(BecauseNote, {items:carried}) : null,
      e('div', {className:'panel'}, e('h3', null, props.previously ? 'Today' : 'The story'), e('p', null, c.story)),
      e('div', {className:'panel'}, e('h3', null, 'How the patient looks'), e('p', null, looks)),
      e('div', {className:'stack'}, e('h3', null, 'Vital signs'), e(VitalsPanel, {vitals:st.vitals, prev:null, extra:c.extra, norms:c.norms})),
      chartEl,
      e('button', {className:'btn btn-primary btn-block', onClick:function(){ upd({phase:'task'}); top(); }}, 'Begin the chapter'));
  }

  if (st.phase === 'end') {
    var pts = st.hist.reduce(function(sum, h){ return sum + h.score; }, 0), p = Math.round(pts / tasks.length * 100);
    var outcome = p >= 80 ? c.outcome.good : p >= 50 ? c.outcome.mid : c.outcome.bad;
    return e(React.Fragment, null, head,
      e('div', {className:'panel'},
        e('span', {className:'eyebrow'}, c.title + ' · Debrief'),
        e('div', {className:'big num'}, p + '%'),
        e('p', {className:'muted'}, storyRating(p)),
        e('p', null, outcome)),
      carried.length ? e(BecauseNote, {items:carried}) : null,
      e('div', {className:'stack'}, e('h3', null, 'Final vital signs'), e(VitalsPanel, {vitals:st.vitals, prev:start, extra:c.extra, norms:c.norms})),
      e('div', {className:'stack'}, e('h2', null, 'What a strong nurse would do'),
        e('div', {className:'panel'}, e('ul', {className:'debrief'}, c.debrief.map(function(d, i){ return e('li', {key:'d' + i}, d); })))),
      e('div', {className:'stack'}, e('h2', null, 'Your choices, task by task'),
        e('div', {className:'list'}, st.hist.map(function(h, i){
          return e('div', {key:'h' + i, className:'li review'}, e('span', {className:'grow'},
            e('span', {className:'row between'}, e('b', null, 'Task ' + (i + 1) + ' · ' + h.kind), e('span', {className:'pill' + (h.score === 1 ? ' good' : h.score > 0 ? ' amber' : ' bad')}, h.score === 1 ? 'Best choice' : h.score > 0 ? 'Partly right' : h.ngn ? 'No points' : 'Unsafe')),
            e('span', {className:'small muted'}, h.q),
            h.chose ? e('span', null, 'You chose: ' + h.chose) : e('span', {className:'num'}, h.ngn),
            h.chose && h.score < 1 ? e('span', {className:'small'}, e('b', null, 'Best choice: '), h.best + '. ' + h.bestFb) : h.fb ? e('span', {className:'small'}, h.fb) : null));
        }))),
      e('div', {className:'btn-pair'},
        e('button', {className:'btn btn-ghost', onClick:props.onExit}, 'Back to story'),
        e('button', {className:props.onNext ? 'btn btn-ghost' : 'btn btn-primary', onClick:props.onRestart}, 'Try again')),
      props.onNext ? e('button', {className:'btn btn-primary btn-block', onClick:props.onNext}, props.nextLabel) : null);
  }

  function finish(hist){
    var score = hist.reduce(function(sum, h){ return sum + h.score; }, 0), p = Math.round(score / tasks.length * 100);
    var flags = [], turns = [];
    hist.forEach(function(h){ if (h.flag) flags.push(h.flag); if (h.turn) turns.push(h.turn); });
    carried.forEach(function(r){ turns.unshift(r.note); });
    props.onDone(c.id, p, {p:p, flags:flags, turns:turns, at:today()});
  }
  function next(){
    if (st.idx + 1 >= tasks.length) { finish(st.hist); upd({phase:'end'}); }
    else upd({idx:st.idx + 1, picked:-1, ngn:{}, done:false});
    top();
  }
  var kind = task.type === 'choice' ? (STORY_KIND[task.kind] || 'Decision') : NGN_TYPE[task.type];
  var body;
  if (task.type === 'choice') {
    var shown = st.picked !== -1, letters = ['A', 'B', 'C', 'D', 'E'], lastP = shown ? opts[st.picked].p : -1;
    var choose = function(k){
      if (shown) return;
      var o = opts[k], best = task.o.reduce(function(m, x){ return x.p > m.p ? x : m; }, task.o[0]);
      upd({picked:k, prev:st.vitals, vitals:applyVitals(st.vitals, o, c.limits), status:o.s || st.status,
        hist:st.hist.concat([{kind:kind, q:task.q, chose:o.t, score:o.p / 2, fb:o.fb, best:best.t, bestFb:best.fb, flag:o.flag, turn:o.turn}])});
    };
    body = e(React.Fragment, null,
      e(VitalsPanel, {vitals:st.vitals, prev:shown ? st.prev : null, extra:c.extra, norms:c.norms}),
      chartEl,
      st.status ? e('p', {className:'status small'}, st.status) : null,
      task.because ? e(BecauseNote, {items:[{note:task.because}]}) : null,
      e('div', {className:'row'}, e('span', {className:'pill amber'}, kind), shown ? e('span', {className:'pill' + (lastP === 2 ? ' good' : lastP === 1 ? ' amber' : ' bad')}, lastP === 2 ? 'Improving' : lastP === 1 ? 'Holding' : 'Getting worse') : null),
      e('p', {className:'stem'}, task.q),
      e('div', {className:'opts'}, opts.map(function(o, k){
        var cls = 'opt';
        if (shown) cls += k === st.picked ? (o.p === 2 ? ' correct' : o.p === 1 ? ' partial' : ' wrong') : ' dim';
        return e('button', {key:'s' + st.idx + '-' + k, className:cls, disabled:shown, onClick:function(){ choose(k); }},
          e('span', {className:'opt-top'}, e('span', {className:'letter'}, letters[k]), e('span', null, o.t)),
          shown && k === st.picked ? e('span', {className:'why'}, e('b', {className:o.p === 2 ? 'ok' : 'no'}, o.p === 2 ? 'Good call: ' : o.p === 1 ? 'Partly right: ' : 'Unsafe: '), o.fb) : null);
      })),
      shown ? e(StoryTip, {task:task}) : null,
      shown ? e('button', {className:'btn btn-primary btn-block', onClick:next}, st.idx + 1 >= tasks.length ? 'See the debrief' : 'Next task') : null);
  } else {
    var input = task.type === 'highlight' ? NgnHighlight : task.type === 'multi' ? NgnMulti : task.type === 'matrix' ? NgnMatrix : task.type === 'dropdown' ? NgnDropdown : NgnBowtie;
    var sc = st.done ? ngnScore(task, cs, st.ngn) : null;
    var submit = function(){
      var r = ngnScore(task, cs, st.ngn), score = r.max ? r.pts / r.max : 0;
      var flag = score === 1 ? task.flagGood : score < 0.5 ? task.flagBad : null;
      var turn = score === 1 ? task.turnGood : score < 0.5 ? task.turnBad : null;
      upd({done:true, hist:st.hist.concat([{kind:kind, q:task.prompt, ngn:r.pts + ' of ' + r.max + ' points', score:score, fb:task.fb, flag:flag, turn:turn}])});
    };
    body = e(React.Fragment, null,
      chartEl,
      task.because ? e(BecauseNote, {items:[{note:task.because}]}) : null,
      e('div', {className:'panel'},
        e('div', {className:'row'}, e('span', {className:'pill'}, 'Next Gen'), e('span', {className:'pill amber'}, kind)),
        e('h2', {className:'ngn-prompt'}, task.prompt),
        task.trend ? e(NgnTrend, {trend:task.trend}) : null,
        e(input, {key:'in' + st.idx, q:task, cs:cs, a:st.ngn, set:function(v){ upd({ngn:v}); }, done:st.done}),
        e('p', {className:'small muted'}, 'Scoring: ' + NGN_RULE[task.type]),
        st.done ? e('div', {className:'verdict ' + (sc.pts === sc.max ? 'good' : sc.pts > 0 ? 'amber-v' : 'bad')},
          e('span', {className:'num'}, sc.pts + ' of ' + sc.max + ' points'), e('span', null, sc.pts === sc.max ? '· Full marks' : sc.pts > 0 ? '· Partial credit' : '· No points this time')) : null,
        st.done && task.fb ? e('p', {className:'small'}, task.fb) : null,
        st.done ? e(StoryTip, {task:task}) : null,
        st.done ? e('button', {className:'btn btn-primary btn-block', onClick:next}, st.idx + 1 >= tasks.length ? 'See the debrief' : 'Next task')
          : e('button', {className:'btn btn-primary btn-block', disabled:!ngnReady(task, st.ngn), onClick:submit}, 'Submit answer'),
        !st.done && task.type === 'bowtie' && !ngnReady(task, st.ngn) ? e('p', {className:'small muted'}, 'Choose 1 condition, 2 actions and 2 parameters to submit.') : null));
  }
  return e(React.Fragment, null, head,
    e('div', {className:'progress-line'}, e('i', {style:{width:pct(st.idx + (st.picked !== -1 || st.done ? 1 : 0), tasks.length) + '%'}})),
    e('div', {className:'row between'}, e('span', {className:'pill'}, c.patient), e(ReportLink, {kind:'case', id:c.id + ' task ' + (st.idx + 1), title:c.title})),
    body);
}

/* The end-of-story summary: total score, timeline, turning points and related study links */
function StorySummary(props){
  var story = props.story, best = props.best, last = props.last;
  var scores = story.chapters.map(function(id){ return last[id] ? last[id].p : best[id]; });
  var total = Math.round(scores.reduce(function(s, x){ return s + (x || 0); }, 0) / story.chapters.length);
  var turns = [];
  story.chapters.forEach(function(id, i){ ((last[id] || {}).turns || []).forEach(function(t){ turns.push({ch:i + 1, t:t}); }); });
  var L = story.links || {}, cards = (L.cards || []).filter(function(id){ return favItem('card', id); });
  var dives = (L.dives || []).filter(function(id){ return typeof DIVE !== 'undefined' && DIVE[id]; });
  var qs = (L.questions || []).filter(function(id){ return favItem('question', id); });
  return e('div', {className:'stack'},
    e('div', {className:'panel'},
      e('span', {className:'eyebrow'}, 'Story summary'),
      e('div', {className:'big num'}, total + '%'),
      e('p', {className:'muted'}, storyRating(total) + ' · your latest result in each chapter')),
    e('h2', null, story.name + '’s journey'),
    e('ol', {className:'story-timeline'}, story.chapters.map(function(id, i){
      var c = STORY_CH[id], p = scores[i];
      return e('li', {key:id},
        e('span', {className:'small muted num'}, (c.setting || c.topic) + (c.time ? ' · ' + c.time : '')),
        e('b', null, c.title),
        e('span', {className:'small'}, p >= 80 ? c.outcome.good : p >= 50 ? c.outcome.mid : c.outcome.bad),
        e('span', {className:'small num'}, p + '% · ' + storyRating(p)));
    })),
    e('h2', null, 'Turning points'),
    turns.length ? e('ul', {className:'debrief'}, turns.map(function(x, i){ return e('li', {key:'t' + i}, e('b', null, 'Chapter ' + x.ch + ': '), x.t); }))
      : e('p', {className:'small muted'}, 'Replay a chapter to see how your key choices shaped the story.'),
    (cards.length || dives.length || qs.length) ? e('div', {className:'stack'},
      e('h2', null, 'Keep studying'),
      e('div', {className:'stack', style:{gap:'8px'}},
        dives.map(function(id){ return e('button', {key:id, className:'btn btn-ghost btn-block', onClick:function(){ storyResume = story.id; props.openDive(id); }}, '🔍 Deep dive: ' + DIVE[id].title); }),
        cards.length ? e('button', {className:'btn btn-ghost btn-block', onClick:function(){ storyResume = story.id; props.openCards(cards); }}, '📇 ' + cards.length + ' related flashcards') : null,
        qs.length ? e('button', {className:'btn btn-primary btn-block', onClick:function(){ storyResume = story.id; props.startQuiz('story', qs, story.name + '’s story · quiz'); }}, '✎ ' + qs.length + ' related quiz questions') : null)) : null);
}

function StoryMode(props){
  var ctx = React.useContext(PlanCtx);
  var s = useNavState('story.view', {story:storyResume && storyFree(storyById(storyResume)) ? storyResume : null, ch:null, run:0}); var st = s[0], setSt = s[1];
  storyResume = null;
  function locked(){ ctx.showLocked('storiesAll', 'simulate', 'This patient is Premium', storyLockMsg()); }
  var best = props.data.storyBest || {}, last = props.data.storyLast || {};
  function open(story){ setSt({story:story, ch:null, run:st.run + 1}); try { window.scrollTo(0, 0); } catch (err) {} }

  if (st.story && st.ch) {
    var sto = storyById(st.story);
    var idx = sto.chapters.indexOf(st.ch);
    var prevId = idx > 0 ? sto.chapters[idx - 1] : null;
    var nextId = idx + 1 < sto.chapters.length ? sto.chapters[idx + 1] : null;
    var previously = prevId ? {title:'Previously in ' + sto.name + '’s story', text:STORY_CH[st.ch].previously,
      result:best[prevId] != null ? 'Your chapter ' + idx + ' result: ' + best[prevId] + '% · ' + storyRating(best[prevId]) : null} : null;
    return e(StoryRun, {key:st.ch + '-' + st.run, story:sto, chId:st.ch, flags:storyFlags(sto, st.ch, last), previously:previously,
      onDone:props.onDone, onExit:function(){ open(st.story); }, onRestart:function(){ setSt({story:st.story, ch:st.ch, run:st.run + 1}); },
      nextLabel:nextId ? 'Continue to chapter ' + (idx + 2) : null, onNext:nextId ? function(){ setSt({story:st.story, ch:nextId, run:st.run + 1}); } : null});
  }

  if (st.story) {
    var story = storyById(st.story);
    var done = story.chapters.filter(function(id){ return best[id] != null; }).length;
    return e(React.Fragment, null,
      e(BackBtn, {onClick:function(){ setSt({story:null, ch:null, run:st.run + 1}); }, label:'Stories'}),
      e('div', {className:'stack', style:{gap:'8px'}},
        e('span', {className:'eyebrow'}, 'Patients You Follow' + (story.course ? ' · ' + story.course : '')),
        e('h1', null, story.name + '’s story'),
        e('p', {className:'muted'}, story.patient + ' (fictional) · ' + story.blurb)),
      e('div', {className:'panel'},
        e('div', {className:'row between'}, e('b', null, 'Story progress'), e('span', {className:'small muted num'}, done + '/' + story.chapters.length + ' chapters')),
        e(Bar, {value:pct(done, story.chapters.length), tone:done === story.chapters.length ? 'good' : ''})),
      e('div', {className:'list'}, story.chapters.map(function(id, i){
        var c = STORY_CH[id];
        var unlocked = i === 0 || best[story.chapters[i - 1]] != null;
        return e('button', {key:id, className:'li chapter' + (unlocked ? '' : ' locked'), disabled:!unlocked, onClick:function(){ if (unlocked) setSt({story:story.id, ch:id, run:st.run + 1}); }},
          e('span', {className:'level-badge num'}, unlocked ? String(i + 1) : '🔒'),
          e('span', {className:'grow'},
            e('b', null, c.title),
            e('span', {className:'small muted'}, (c.setting ? c.setting + ' · ' : '') + c.blurb),
            e('span', {className:'small num'}, !unlocked ? 'Finish chapter ' + i + ' to unlock' : best[id] != null ? '★ Best: ' + best[id] + '% · ' + storyRating(best[id]) : 'Not played yet')));
      })),
      done === story.chapters.length ? e(StorySummary, {story:story, best:best, last:last, openCards:props.openCards, openDive:props.openDive, startQuiz:props.startQuiz}) : null,
      e('p', {className:'note'}, 'Your choices carry forward: what you do in one chapter can change what happens later. ' + story.patient.split(',')[0] + ' is fictional, and the story is simplified for learning. Always follow local protocols and provider orders.'));
  }

  return e(React.Fragment, null,
    e(BackBtn, {onClick:props.onExit, label:'Simulate'}),
    e(Heading, {eyebrow:'Simulate · Patients You Follow', title:'Follow a patient’s journey', sub:STORIES.length + ' patients, each with 5 connected chapters that unlock in order. Each chapter has a growing chart, Next Gen items and choices that carry forward.'}),
    isPremium() ? null : e('p', {className:'small muted lock-note'}, e(LockIcon), ' Free plan: ' + storyLockMsg()),
    e('div', {className:'list'}, STORIES.map(function(story){
      var done = story.chapters.filter(function(id){ return best[id] != null; }).length, n = story.chapters.length, free = storyFree(story);
      return e('button', {key:story.id, className:'li', onClick:function(){ if (free) open(story.id); else locked(); }},
        e('span', {className:'grow'},
          e('span', {className:'row between'}, e('b', null, story.name + '’s story', ' ', lockMark(!free)), e('span', {className:'small muted num'}, done + '/' + n + ' chapters')),
          e('span', {className:'small muted'}, (story.course ? story.course + ' · ' : '') + story.patient + ' · ' + story.blurb),
          e(Bar, {value:pct(done, n), tone:done === n ? 'good' : ''})));
    })),
    e('p', {className:'note'}, 'All patients are fictional. Their stories are simplified for learning, so always follow local protocols and provider orders.'));
}


/* ================= the original Patients You Follow (used while the switch is OFF) ================= */
function StoryModeClassic(props){
  var s = useNavState('story.view', {story:null, ch:null, run:0}); var st = s[0], setSt = s[1];
  var best = props.data.storyBest || {};
  function open(story){ setSt({story:story, ch:null, run:st.run + 1}); try { window.scrollTo(0, 0); } catch (err) {} }

  if (st.story && st.ch) {
    var sto = CLASSIC_STORIES.filter(function(x){ return x.id === st.story; })[0];
    var idx = sto.chapters.indexOf(st.ch);
    var prevId = idx > 0 ? sto.chapters[idx - 1] : null;
    var nextId = idx + 1 < sto.chapters.length ? sto.chapters[idx + 1] : null;
    var previously = prevId ? {title:'Previously in ' + sto.name + '’s story', text:CASE[st.ch].previously,
      result:best[prevId] != null ? 'Your chapter ' + idx + ' result: ' + best[prevId] + '% · ' + storyRating(best[prevId]) : null} : null;
    return e(CaseRun, {key:st.ch + '-' + st.run, caseId:st.ch, previously:previously, exitLabel:sto.name, otherLabel:'Back to story',
      onDone:props.onDone, onExit:function(){ open(st.story); }, onRestart:function(){ setSt({story:st.story, ch:st.ch, run:st.run + 1}); },
      nextLabel:nextId ? 'Continue to chapter ' + (idx + 2) : null, onNext:nextId ? function(){ setSt({story:st.story, ch:nextId, run:st.run + 1}); } : null});
  }

  if (st.story) {
    var story = CLASSIC_STORIES.filter(function(x){ return x.id === st.story; })[0];
    var done = story.chapters.filter(function(id){ return best[id] != null; }).length;
    return e(React.Fragment, null,
      e(BackBtn, {onClick:function(){ setSt({story:null, ch:null, run:st.run + 1}); }, label:'Stories'}),
      e('div', {className:'stack', style:{gap:'8px'}},
        e('span', {className:'eyebrow'}, 'Patients You Follow'),
        e('h1', null, story.name + '’s story'),
        e('p', {className:'muted'}, story.patient + ' (fictional) · ' + story.blurb)),
      e('div', {className:'panel'},
        e('div', {className:'row between'}, e('b', null, 'Story progress'), e('span', {className:'small muted num'}, done + '/' + story.chapters.length + ' chapters')),
        e(Bar, {value:pct(done, story.chapters.length), tone:done === story.chapters.length ? 'good' : ''})),
      e('div', {className:'list'}, story.chapters.map(function(id, i){
        var c = CASE[id];
        var unlocked = i === 0 || best[story.chapters[i - 1]] != null;
        return e('button', {key:id, className:'li chapter' + (unlocked ? '' : ' locked'), disabled:!unlocked, onClick:function(){ if (unlocked) setSt({story:story.id, ch:id, run:st.run + 1}); }},
          e('span', {className:'level-badge num'}, unlocked ? String(i + 1) : '🔒'),
          e('span', {className:'grow'},
            e('b', null, c.title),
            e('span', {className:'small muted'}, c.blurb),
            e('span', {className:'small num'}, !unlocked ? 'Finish chapter ' + i + ' to unlock' : best[id] != null ? '★ Best: ' + best[id] + '% · ' + storyRating(best[id]) : 'Not played yet')));
      })),
      done === story.chapters.length ? e('p', {className:'note'}, 'Story complete. You followed ' + story.name + ' from admission to discharge. Replay any chapter to beat your score.') : null);
  }

  return e(React.Fragment, null,
    e(BackBtn, {onClick:props.onExit, label:'Simulate'}),
    e(Heading, {eyebrow:'Simulate · Patients You Follow', title:'Follow a patient’s journey', sub:'Each story has 3 connected chapters that unlock in order. What happens in one chapter shapes the next.'}),
    e('div', {className:'list'}, CLASSIC_STORIES.map(function(story){
      var done = story.chapters.filter(function(id){ return best[id] != null; }).length;
      return e('button', {key:story.id, className:'li', onClick:function(){ open(story.id); }},
        e('span', {className:'grow'},
          e('span', {className:'row between'}, e('b', null, story.name + '’s story'), e('span', {className:'small muted num'}, done + '/3 chapters')),
          e('span', {className:'small muted'}, story.patient + ' · ' + story.blurb),
          e(Bar, {value:pct(done, 3), tone:done === 3 ? 'good' : ''})));
    })),
    e('p', {className:'note'}, 'Both patients are fictional. Their stories are simplified for learning, so always follow local protocols and provider orders.'));
}
