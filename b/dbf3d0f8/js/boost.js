/* RNJoy Prep: "Need a boost? 💚" on Home. Free for everyone, and only when the student taps it: no boost message is ever shown
 * on its own (not after quizzes or exams). Each tap shows one of the 100 messages in data/boost.js that the student hasn't seen
 * in this round; after all 100, a new round starts. What's been seen is d.boost = {cycle, seen:{index:true}}, in synced progress
 * (js/sync.js keeps the newer round when two devices differ). */
"use strict";

var BOOST = RNJOY.BOOST || [];
/* The next message: a random one not seen this round (never the one just shown). Returns {i, boost} with the updated record. */
function boostNext(boost, n, rand, last){
  rand = rand || Math.random;
  var b = boost && typeof boost.cycle === 'number' && boost.seen ? boost : {cycle:0, seen:{}};
  var left = [];
  for (var i = 0; i < n; i++) if (!b.seen[i]) left.push(i);
  if (!left.length) {   /* all seen: start a new round */
    b = {cycle:b.cycle + 1, seen:{}};
    for (var j = 0; j < n; j++) if (j !== last) left.push(j);
  }
  var pickI = left[Math.floor(rand() * left.length)], seen = Object.assign({}, b.seen);
  seen[pickI] = true;
  return {i:pickI, boost:{cycle:b.cycle, seen:seen}};
}

function BoostButton(props){
  var s = useState(null); var shown = s[0], setShown = s[1];
  function next(){
    if (!BOOST.length) return;
    var r = boostNext(props.boost, BOOST.length, null, shown);
    props.onSeen(r.boost);
    setShown(r.i);
  }
  useEffect(function(){ if (shown != null) { var el = document.getElementById('boost-msg'); if (el) el.focus(); } }, [shown]);
  if (shown == null) return e('button', {className:'boost-btn', onClick:next}, e('span', {className:'boost-ic', 'aria-hidden':'true'}, e(NavIcon, {name:'heart'})), 'Need a boost?');
  return e('div', {className:'panel boost-card', role:'region', 'aria-label':'A boost for you'},
    e('span', {className:'eyebrow'}, 'A boost for you'),
    e('p', {id:'boost-msg', className:'boost-text', tabIndex:-1, 'aria-live':'polite'}, BOOST[shown]),
    e('div', {className:'btn-pair'},
      e('button', {className:'btn btn-ghost', onClick:function(){ setShown(null); }}, 'Close'),
      e('button', {className:'btn btn-primary', onClick:next}, 'One more')));
}
