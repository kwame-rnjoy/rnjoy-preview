"use strict";
var BOOST = RNJOY.BOOST || [];
function boostNext(boost, n, rand, last){
  rand = rand || Math.random;
  var b = boost && typeof boost.cycle === 'number' && boost.seen ? boost : {cycle:0, seen:{}};
  var left = [];
  for (var i = 0; i < n; i++) if (!b.seen[i]) left.push(i);
  if (!left.length) {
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
