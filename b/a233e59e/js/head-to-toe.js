/* RNJoy Prep: Head-to-Toe Assessment guide (Study tab): the guide by body system, and a Practice run checklist with a short quiz. */
"use strict";

/* ================= HEAD-TO-TOE ================= */
var H2T = RNJOY.H2T;   /* content: data/head-to-toe.js */
var H2T_QUIZ_TOPICS = COURSE['c-assess'].topics.concat(['fdvital']);   /* the end-of-run quiz uses the Health Assessment questions */
var H2T_QUIZ_N = 5;

function H2tList(props){
  return e('ul', {className:'debrief h2t-list' + (props.tone ? ' ' + props.tone : '')}, props.items.map(function(t, i){ return e('li', {key:i}, t); }));
}

function H2tSystem(props){
  var s = props.sys, open = props.open;
  return e('div', {className:'panel h2t-sys'},
    e('button', {className:'h2t-head', 'aria-expanded':open, onClick:props.toggle},
      e('span', {className:'h2t-ic', 'aria-hidden':'true'}, s.icon),
      e('span', {className:'grow-text'}, e('span', {className:'eyebrow'}, 'Step ' + (props.n + 1) + ' of ' + H2T.length), e('b', null, s.name)),
      e('span', {className:'chev' + (open ? ' open' : ''), 'aria-hidden':'true'}, '›')),
    open ? e('div', {className:'stack h2t-body'},
      e('h3', null, 'What to check'), e(H2tList, {items:s.check}),
      e('h3', null, 'Normal findings'), e(H2tList, {items:s.normal, tone:'good'}),
      e('h3', null, 'Abnormal findings to report'), e(H2tList, {items:s.report, tone:'bad'}),
      e('p', {className:'h2t-tip'}, e('b', null, '💡 Tip: '), s.tip),
      s.body ? e('button', {className:'link-btn', style:{alignSelf:'flex-start'}, onClick:props.openBody}, 'More on the Body Map ›') : null) : null);
}

function HeadToToe(props){
  /* mode and ticks live in the App, so a practice run is still there after the quiz */
  var v = props.view, mode = v.mode, ticks = v.ticks;   /* ticks: "systemId:stepIndex" -> true */
  function setMode(m){ props.setView(function(cur){ return Object.assign({}, cur, {mode:m}); }); }
  function setTicks(t){ props.setView(function(cur){ return Object.assign({}, cur, {ticks:t}); }); }
  var so = useState({}); var open = so[0], setOpen = so[1];
  var total = H2T.reduce(function(a, s){ return a + s.check.length; }, 0), nDone = Object.keys(ticks).length;
  var allOpen = H2T.every(function(s){ return open[s.id]; });
  function tick(k){ props.setView(function(cur){ var t = Object.assign({}, cur.ticks); if (t[k]) delete t[k]; else t[k] = true; return Object.assign({}, cur, {ticks:t}); }); }
  var quiz = function(){ props.startQuiz('h2t', H2T_QUIZ_TOPICS, 'Head-to-Toe quiz', H2T_QUIZ_N); };
  return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ props.go('learn'); }, label:'Study'}),
    e(Heading, {eyebrow:'Study · Head-to-Toe Assessment', title:'Head-to-toe, step by step', sub:'A full adult assessment by body system: what to check, what’s normal, and what to report.'}),
    e('div', {className:'chips', role:'group', 'aria-label':'Mode'},
      e('button', {className:'chip', 'aria-pressed':mode === 'guide', onClick:function(){ setMode('guide'); }}, 'Guide'),
      e('button', {className:'chip', 'aria-pressed':mode === 'run', onClick:function(){ setMode('run'); }}, '✓ Practice run')),
    mode === 'guide' ? e(React.Fragment, null,
      e('div', {className:'row between'},
        e('span', {className:'small muted'}, H2T.length + ' body systems, in order'),
        e('button', {className:'link-btn', onClick:function(){ var o = {}; if (!allOpen) H2T.forEach(function(s){ o[s.id] = true; }); setOpen(o); }}, allOpen ? 'Close all' : 'Open all')),
      H2T.map(function(s, i){
        return e(H2tSystem, {key:s.id, sys:s, n:i, open:!!open[s.id], toggle:function(){ var o = Object.assign({}, open); o[s.id] = !o[s.id]; setOpen(o); }, openBody:function(){ props.go('bodymap'); }});
      }),
      e('button', {className:'btn btn-primary btn-block', onClick:function(){ setMode('run'); try { window.scrollTo(0, 0); } catch (err) {} }}, 'Start a practice run'))
    : e(React.Fragment, null,
      e('div', {className:'panel'},
        e('p', null, 'Work through a full assessment on a classmate or manikin. Tick each step as you do it, then take a ' + H2T_QUIZ_N + '-question quiz.'),
        e('div', {className:'row between'}, e('b', {className:'num'}, nDone + ' of ' + total + ' steps done'), nDone ? e('button', {className:'link-btn', onClick:function(){ setTicks({}); }}, 'Start again') : null),
        e(Bar, {value:pct(nDone, total), tone:nDone === total ? 'good' : ''})),
      H2T.map(function(s, i){
        var n = s.check.filter(function(x, j){ return ticks[s.id + ':' + j]; }).length;
        return e('div', {key:s.id, className:'panel'},
          e('div', {className:'row between'}, e('h3', null, s.icon + ' ' + (i + 1) + '. ' + s.name), e('span', {className:'pill' + (n === s.check.length ? ' good' : '')}, n === s.check.length ? '✓' : n + '/' + s.check.length)),
          e('div', {className:'stack', style:{gap:'8px'}}, s.check.map(function(c, j){
            var k = s.id + ':' + j, on = !!ticks[k];
            return e('label', {key:k, className:'check-item' + (on ? ' on' : '')},
              e('input', {type:'checkbox', checked:on, onChange:function(){ tick(k); }}), e('span', null, c));
          })),
          e('p', {className:'small muted'}, e('b', null, 'Report: '), s.report[0]));
      }),
      nDone === total ? e('p', {className:'verdict good'}, '✓ Full assessment done. Remember to document and report anything abnormal.') : null,
      e('button', {className:'btn btn-primary btn-block', onClick:quiz}, nDone === total ? 'Take the ' + H2T_QUIZ_N + '-question quiz' : 'Finish and take the quiz'),
      nDone < total ? e('p', {className:'small muted'}, (total - nDone) + ' steps aren’t ticked yet. You can still take the quiz.') : null),
    e('p', {className:'note'}, 'Every item is fact-checked against current US nursing references. Always follow your school’s teaching and your facility’s policies. Normal ranges are for adults and can vary by facility; always follow your school’s assessment format.'));
}
