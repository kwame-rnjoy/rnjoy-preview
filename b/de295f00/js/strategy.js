"use strict";
var STRATEGIES = RNJOY.STRATEGIES;
var STRAT = {};
STRATEGIES.forEach(function(s){ STRAT[s.id] = s; });
var Q_TIPS = RNJOY.Q_TIPS || {};
function qStrategy(q){
  var t = q && Q_TIPS[q.id];
  return t && STRAT[t[0]] ? {id:t[0], tip:t[1], s:STRAT[t[0]]} : null;
}
function stratPool(id){ return QUESTIONS.filter(function(q){ var t = Q_TIPS[q.id]; return t && t[0] === id; }); }
function addStrat(stats, q, ok){
  var st = qStrategy(q);
  if (!st) return stats;
  var s = Object.assign({}, stats || {}), cur = s[st.id] || {c:0, a:0};
  s[st.id] = {c:cur.c + (ok ? 1 : 0), a:cur.a + 1};
  return s;
}
function hintFor(q){
  var st = qStrategy(q);
  if (!st) return null;
  if (q.type === 'matrix') return {name:'Sorting grid', lines:RNJOY.GRID_HINT};
  var skip = (st.s.hintSkip || {})[q.id];
  return {name:st.s.name, lines:st.s.hint.filter(function(x){ return x !== skip; }).map(function(x){ return typeof x === 'number' ? st.s.how[x] : x; })};
}
function hookTip(tip){
  var l = String(tip || '').split('\n');
  return l.length < 2 ? null : {hook:l[0], why:l[1], not:l.slice(2).map(function(x){ var i = x.indexOf(': '); return [x.slice(2, i), x.slice(i + 2)]; })};
}
function HookTip(props){
  var h = hookTip(props.tip);
  return e(React.Fragment, null,
    e('p', {className:'tip-hook'}, h.hook),
    e('p', null, h.why),
    h.not.length ? e('ul', {className:'tip-not', 'aria-label':'Why not'}, h.not.map(function(x, i){
      return e('li', {key:'n' + i}, e('b', null, 'Why not “' + x[0] + '”? '), x[1]); })) : null);
}
function StrategyTip(props){
  var st = qStrategy(props.q), teas = props.q && props.q.teasTip;
  if (!st && !teas) return null;
  return e('div', {className:'strat-tip' + (props.small ? ' small' : ''), role:'note'},
    e('span', {className:'eyebrow'}, 'How to think about this'),
    hookTip(st ? st.tip : teas.tip) ? e(HookTip, {tip:st ? st.tip : teas.tip})
      : st ? e('p', null, e('b', null, st.s.name + (st.id === 'sata' ? ': ' : ' question: ')), st.tip)
      : e('p', null, e('b', null, teas.name + ' question: '), teas.tip));
}
function HintBtn(props){
  var hs = useState(false); var open = hs[0], setOpen = hs[1];
  var h = hintFor(props.q);
  if (!h) return null;
  if (open) return e('div', {className:'strat-tip', role:'note'},
    e('span', {className:'eyebrow'}, 'Hint · ' + h.name),
    e('ul', {className:'hint-list'}, h.lines.map(function(t, i){ return e('li', {key:'h' + i}, t); })));
  return e('button', {className:'chip hint-btn', onClick:function(){ setOpen(true); }}, e('span', {'aria-hidden':'true'}, '💡 '), 'Hint');
}
function StrategyGuide(props){
  var d = props.data, stats = d.stratStats || {};
  var extra = (RNJOY.EXAM_STRATEGY || []).filter(function(s){ return /eliminat/i.test(s.h); });
  return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ props.go('learn'); }, label:'Study'}),
    e(Heading, {eyebrow:'Study · Strategies', title:'Test-taking strategies', sub:'Every NCLEX-style question in the quizzes has a strategy type. Learn how each one works, then practice questions of that type. Tap Hint in a practice quiz for a nudge on how to approach a question. The full reasoning shows after you answer.'}),
    STRATEGIES.map(function(s){
      var n = stratPool(s.id).length, x = stats[s.id];
      return e('div', {key:s.id, className:'panel strat-card'},
        e('div', {className:'row between'}, e('h2', {style:{margin:0}}, s.name), e('span', {className:'small muted num'}, x && x.a ? pct(x.c, x.a) + '% of ' + x.a + ' right' : n + ' questions')),
        e('p', null, s.what),
        e('ul', {className:'debrief'}, s.how.map(function(t, i){ return e('li', {key:'h' + i}, t); })),
        e('div', {className:'strat-ex'},
          e('span', {className:'eyebrow'}, 'Example'),
          e('p', null, s.ex.q),
          e('p', null, e('b', null, 'How to think: '), s.ex.think)),
        n ? e('button', {className:'btn btn-primary btn-block', onClick:function(){ props.startQuiz('strategy', [s.id], 'Strategy · ' + s.name, 10); }}, 'Practice this strategy') : null);
    }),
    extra.map(function(s){
      return e('div', {key:s.h, className:'panel'},
        e('h2', {style:{margin:0}}, s.h),
        e('p', null, s.p),
        e('ul', {className:'debrief'}, s.tips.map(function(t, i){ return e('li', {key:'t' + i}, t); })));
    }),
    e('p', {className:'note'}, 'Every item is fact-checked against current US nursing references. Always follow your school’s teaching and your facility’s policies. All clients in RNJoy Prep are fictional.'));
}
function StrategyStats(props){
  var stats = props.data.stratStats || {};
  var rows = STRATEGIES.filter(function(s){ return stats[s.id] && stats[s.id].a; }).map(function(s){ var x = stats[s.id]; return {s:s, c:x.c, a:x.a, p:pct(x.c, x.a)}; })
    .sort(function(a, b){ return a.p - b.p; });
  return e('div', {className:'stack'},
    e('h2', null, 'Accuracy by question type'),
    rows.length
      ? e(React.Fragment, null,
          e('p', {className:'small muted'}, 'Weakest first, so you can see which kind of question trips you up.'),
          e('div', {className:'panel'}, rows.map(function(r){
            return e('div', {key:r.s.id, className:'toprow'},
              e('span', null, r.s.name), e('span', {className:'small muted num'}, r.p + '% · ' + r.c + '/' + r.a),
              e(Bar, {value:r.p, tone:r.p >= 75 ? 'good' : r.p >= 60 ? '' : 'amber'}));
          })))
      : e('p', {className:'small muted'}, 'Answer some quiz questions and your accuracy for each type (priority, delegation and so on) shows here.'),
    e('button', {className:'btn btn-ghost btn-block', onClick:props.openGuide}, 'Test-taking strategies guide'));
}
