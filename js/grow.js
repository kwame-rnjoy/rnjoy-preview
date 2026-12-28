/* RNJoy Prep: Grow: Family Study Mode, Confidence Coach, International Nurse Track. */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26000); }, 1000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

/* ================= GROW: Family Study Mode, Confidence Coach, International Nurse Track ================= */
var INTL_CARDS = RNJOY.INTL_CARDS;   /* content: data/grow.js */

var COACH_LINES = RNJOY.COACH_LINES;   /* content: data/grow.js */

function FamilyMode(props){
  var c = useState(''); var course = c[0], setCourse = c[1];
  var s = useState(null); var cards = s[0], setCards = s[1];
  var i = useState(0); var idx = i[0], setIdx = i[1];
  var sh = useState(false); var shown = sh[0], setShown = sh[1];
  var r = useState([]); var results = r[0], setResults = r[1];

  function start(){
    var pool = course ? CARDS.filter(function(cd){ return COURSE[course].topics.indexOf(cd.deck) !== -1; }) : CARDS;
    setCards(shuffle(pool).slice(0, 10)); setIdx(0); setShown(false); setResults([]);
  }
  function mark(ok){
    var res = results.concat([{card:cards[idx], ok:ok}]);
    setResults(res); setShown(false);
    if (idx + 1 >= cards.length) { props.onDone(); setIdx(cards.length); }
    else setIdx(idx + 1);
    try { window.scrollTo(0, 0); } catch (err) {}
  }

  if (!cards) return e(React.Fragment, null,
    e(BackBtn, {onClick:props.onBack, label:'Grow'}),
    e(Heading, {eyebrow:'Grow · Family Study Mode', title:'Quiz me, please!', sub:'Hand your phone to a family member or friend. They don’t need any nursing knowledge: they read the question, you answer out loud, and they check the answer on screen.'}),
    e('div', {className:'panel'},
      e('h3', null, 'Which topics?'),
      e('div', {className:'chips', role:'group', 'aria-label':'Topics for family quiz'},
        e('button', {className:'chip', 'aria-pressed':!course, onClick:function(){ setCourse(''); }}, 'Everything'),
        COURSES.map(function(co){ return e('button', {key:co.id, className:'chip', 'aria-pressed':course === co.id, onClick:function(){ setCourse(co.id); }}, co.name); }))),
    e('div', {className:'panel family-howto'},
      e('h3', null, 'For the quizzer'),
      e('ol', {className:'steps'},
        e('li', null, 'Read the question out loud.'),
        e('li', null, 'Let them answer in their own words.'),
        e('li', null, 'Tap "Show answer" and compare. Close enough counts!'),
        e('li', null, 'Tap "Got it" or "Missed it".'))),
    e('button', {className:'btn btn-primary btn-block family-big-btn', onClick:start}, 'Start 10 questions'));

  if (idx >= cards.length) {
    var got = results.filter(function(x){ return x.ok; }).length;
    var missed = results.filter(function(x){ return !x.ok; });
    return e(React.Fragment, null,
      e(BackBtn, {onClick:props.onBack, label:'Grow'}),
      e('div', {className:'panel family-card'},
        e('span', {className:'eyebrow'}, 'Family Study Mode · Finished'),
        e('div', {className:'big num'}, got + '/' + cards.length),
        e('p', {className:'family-a'}, got >= 8 ? 'Brilliant! Give them a high five.' : got >= 5 ? 'Nice work! A few more to practice.' : 'Every miss is something new learned. Try again soon!')),
      missed.length ? e('div', {className:'stack'},
        e('h2', null, 'Worth another look'),
        e('div', {className:'list'}, missed.map(function(x, k){
          return e('div', {key:'m' + k, className:'li review'}, e('span', {className:'grow'}, e('b', null, x.card.front), e('span', {className:'small muted prewrap'}, x.card.back)));
        }))) : null,
      e('div', {className:'btn-pair'},
        e('button', {className:'btn btn-ghost', onClick:function(){ setCards(null); }}, 'Change topics'),
        e('button', {className:'btn btn-primary', onClick:start}, 'Quiz me again')));
  }

  var cd = cards[idx];
  var topicName = DECK[cd.deck] ? DECK[cd.deck].name : '';
  return e(React.Fragment, null,
    e('div', {className:'row between'},
      e(BackBtn, {onClick:function(){ setCards(null); }, label:'Stop'}),
      e('span', {className:'family-count num'}, 'Question ' + (idx + 1) + ' of ' + cards.length)),
    e('div', {className:'progress-line'}, e('i', {style:{width:pct(idx, cards.length) + '%'}})),
    e('div', {className:'panel family-card'},
      e('span', {className:'eyebrow'}, 'Read this out loud · ' + topicName),
      e('p', {className:'family-q'}, cd.front)),
    shown
      ? e(React.Fragment, null,
          e('div', {className:'panel family-card answer'},
            e('span', {className:'eyebrow'}, 'The answer'),
            e('p', {className:'family-a prewrap'}, cd.back)),
          e('p', {className:'family-hint'}, 'Did they get the main idea?'),
          e('div', {className:'btn-pair'},
            e('button', {className:'btn btn-review family-big-btn', onClick:function(){ mark(false); }}, '✕ Missed it'),
            e('button', {className:'btn btn-good family-big-btn', onClick:function(){ mark(true); }}, '✓ Got it')))
      : e('button', {className:'btn btn-primary btn-block family-big-btn', onClick:function(){ setShown(true); }}, 'Show answer'));
}

function LineChart(props){
  var pts = props.values, W = 320, H = 170, L = 34, R = 12, T = 12, B = 28;
  var n = pts.length, iw = W - L - R, ih = H - T - B;
  var maxY = props.max || 100;
  function x(i){ return L + (n === 1 ? iw / 2 : iw * i / (n - 1)); }
  function y(v){ return T + ih - ih * v / maxY; }
  var path = pts.map(function(v, i){ return (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(v).toFixed(1); }).join(' ');
  var area = n > 1 ? path + ' L' + x(n - 1).toFixed(1) + ' ' + (T + ih) + ' L' + x(0).toFixed(1) + ' ' + (T + ih) + ' Z' : '';
  var ticks = props.ticks || [0, 50, 100];
  return e('svg', {className:'chart', viewBox:'0 0 ' + W + ' ' + H, role:'img', 'aria-label':props.label},
    ticks.map(function(tk){ return e('g', {key:'t' + tk},
      e('line', {x1:L, x2:W - R, y1:y(tk), y2:y(tk), className:'grid'}),
      e('text', {x:L - 6, y:y(tk) + 4, textAnchor:'end', className:'axis'}, tk + (props.unit || ''))); }),
    props.target != null ? e('g', null,
      e('line', {x1:L, x2:W - R, y1:y(props.target), y2:y(props.target), className:'target'}),
      e('text', {x:L + 4, y:y(props.target) - 5, textAnchor:'start', className:'axis target-label'}, props.targetLabel)) : null,
    area ? e('path', {d:area, className:'area'}) : null,
    e('path', {d:path, className:'line', fill:'none'}),
    pts.map(function(v, i){ return e('circle', {key:'p' + i, cx:x(i), cy:y(v), r:i === n - 1 ? 5 : 3.5, className:i === n - 1 ? 'dot last' : 'dot'}); }),
    e('text', {x:x(0), y:H - 8, textAnchor:n === 1 ? 'middle' : 'start', className:'axis'}, props.firstLabel),
    n > 1 ? e('text', {x:x(n - 1), y:H - 8, textAnchor:'end', className:'axis'}, props.lastLabel) : null);
}

var BREATH_TOTAL = 120, BREATH_CYCLE = [['Breathe in', 4], ['Hold', 2], ['Breathe out', 6]];
function Breathing(){
  var r = useState(false); var running = r[0], setRunning = r[1];
  var a = useState(0); var acc = a[0], setAcc = a[1];          /* ms finished before the current run */
  var st = useState(0); var startAt = st[0], setStartAt = st[1];
  var n = useState(0); var now = n[0], setNow = n[1];
  useEffect(function(){
    if (!running) return;
    var id = setInterval(function(){ setNow(Date.now()); }, 200);
    return function(){ clearInterval(id); };
  }, [running]);
  var elapsed = Math.min(BREATH_TOTAL, (acc + (running ? Math.max(0, now - startAt) : 0)) / 1000);
  var finished = elapsed >= BREATH_TOTAL;
  useEffect(function(){ if (finished && running) { setRunning(false); setAcc(BREATH_TOTAL * 1000); } }, [finished, running]);
  var inCycle = elapsed % 12, phase = 0, into = inCycle;
  if (inCycle >= 4 && inCycle < 6) { phase = 1; into = inCycle - 4; } else if (inCycle >= 6) { phase = 2; into = inCycle - 6; }
  var left = Math.ceil(BREATH_CYCLE[phase][1] - into) || BREATH_CYCLE[phase][1];
  var scale = phase === 0 ? 0.6 + 0.4 * (into / 4) : phase === 1 ? 1 : 1 - 0.4 * (into / 6);
  if (!running && elapsed === 0) scale = 0.6;
  var remain = Math.ceil(BREATH_TOTAL - elapsed);
  function start(){ var t = Date.now(); setStartAt(t); setNow(t); setRunning(true); }
  function pause(){ setAcc(acc + Math.max(0, Date.now() - startAt)); setRunning(false); }
  function reset(){ setRunning(false); setAcc(0); setNow(0); setStartAt(0); }
  return e('div', {className:'panel breathing'},
    e('h3', null, '2-minute calm breathing'),
    e('p', {className:'small muted'}, 'Use this before an exam or whenever your mind races. Breathe in for 4, hold for 2, and breathe out slowly for 6. A long breath out helps your body calm down.'),
    e('div', {className:'breath-stage', 'aria-live':'polite'},
      e('div', {className:'breath-circle', style:{transform:'scale(' + scale.toFixed(3) + ')'}}),
      e('div', {className:'breath-text'},
        finished ? e('b', null, 'Well done') : running || elapsed > 0 ? e(React.Fragment, null, e('b', null, BREATH_CYCLE[phase][0]), e('span', {className:'num'}, String(left))) : e('b', null, 'Ready'))),
    e('p', {className:'small muted num', style:{textAlign:'center'}}, finished ? 'Notice how your shoulders and jaw feel now. You’ve got this.' : Math.floor(remain / 60) + ':' + ('0' + (remain % 60)).slice(-2) + ' left'),
    e('div', {className:'btn-pair'},
      finished || (!running && elapsed > 0)
        ? e('button', {className:'btn btn-ghost', onClick:reset}, 'Start over')
        : e('button', {className:'btn btn-ghost', onClick:reset, disabled:!running && elapsed === 0}, 'Reset'),
      finished ? e('button', {className:'btn btn-primary', onClick:function(){ reset(); setTimeout(start, 0); }}, 'Go again')
        : running ? e('button', {className:'btn btn-primary', onClick:pause}, 'Pause')
        : e('button', {className:'btn btn-primary', onClick:start}, elapsed > 0 ? 'Resume' : 'Start')));
}

function Coach(props){
  var d = props.data;
  var hist = d.history.slice(0, 12).reverse();               /* oldest first */
  var pcts = hist.map(function(h){ return pct(h.c, h.n); });
  var days = Object.keys(d.days || {}).sort().slice(-14);
  var mastered = Object.keys(d.mastered).length;
  var answered = 0, correct = 0;
  Object.keys(d.topicStats).forEach(function(k){ answered += d.topicStats[k].a; correct += d.topicStats[k].c; });
  var line = useMemo(function(){ return pick(COACH_LINES); }, []);
  function avg(a){ return a.length ? Math.round(a.reduce(function(s, x){ return s + x; }, 0) / a.length) : 0; }
  var trendMsg = null;
  if (pcts.length >= 2) {
    var k = Math.min(3, Math.floor(pcts.length / 2));
    var change = avg(pcts.slice(-k)) - avg(pcts.slice(0, k));
    trendMsg = change > 0 ? 'Your recent quiz scores are ' + change + ' points higher than when you started. That’s real progress.'
      : change === 0 ? 'Your quiz scores are holding steady. Try a weak topic next to push them higher.'
      : 'Your scores dipped a little, which often happens when you take on harder topics. Keep going: dips come before jumps.';
  }
  var topics = DECKS.filter(function(dk){ return d.topicStats[dk.id] && d.topicStats[dk.id].a >= 3; })
    .map(function(dk){ return {name:dk.name, p:pct(d.topicStats[dk.id].c, d.topicStats[dk.id].a)}; })
    .sort(function(a, b){ return b.p - a.p; });
  var bestSim = Object.keys(d.simBest || {}).length, bestArc = Object.keys(d.arcadeBest || {}).length, bestShift = Object.keys(d.shiftBest || {}).length;

  return e(React.Fragment, null,
    e(BackBtn, {onClick:props.onBack, label:'Grow'}),
    e(Heading, {eyebrow:'Grow · Confidence Coach', title:'Look how far you’ve come', sub:line}),
    e('div', {className:'stats num'},
      e('div', {className:'stat'}, e('b', null, String(mastered)), e('span', null, 'cards known')),
      e('div', {className:'stat'}, e('b', null, answered ? pct(correct, answered) + '%' : '–'), e('span', null, 'quiz accuracy')),
      e('div', {className:'stat'}, e('b', null, String(currentStreak(d))), e('span', null, 'day streak')),
      e('div', {className:'stat'}, e('b', null, String(bestSim + bestArc + bestShift)), e('span', null, 'cases, levels and shifts completed'))),
    e('div', {className:'panel'},
      e('h3', null, 'Quiz scores over time'),
      pcts.length
        ? e(React.Fragment, null,
            e(LineChart, {values:pcts, label:'Quiz scores over your last ' + pcts.length + ' quizzes', unit:'%', target:70, targetLabel:'70% goal', firstLabel:pcts.length > 1 ? 'Oldest' : 'Your first quiz', lastLabel:'Latest'}),
            e('p', {className:'small'}, trendMsg || 'Your first score is on the chart. Take another quiz to start seeing your trend.'))
        : e('div', {className:'empty'},
            e('p', null, 'Your chart will appear here after your first quiz.'),
            e('button', {className:'btn btn-primary', onClick:function(){ props.go('practise'); }}, 'Take a quiz'))),
    e('div', {className:'panel'},
      e('h3', null, 'Cards known by day'),
      days.length >= 2
        ? e(React.Fragment, null,
            e(LineChart, {values:days.map(function(k){ return d.days[k].m; }), max:Math.max(10, Math.ceil(Math.max.apply(null, days.map(function(k){ return d.days[k].m; })) / 10) * 10),
              ticks:(function(){ var mx = Math.max(10, Math.ceil(Math.max.apply(null, days.map(function(k){ return d.days[k].m; })) / 10) * 10); return [0, mx / 2, mx]; })(),
              label:'Cards known on each study day', firstLabel:days[0].slice(5).replace('-', '/'), lastLabel:'Today'}),
            e('p', {className:'small'}, 'Cards known: ' + d.days[days[0]].m + ' on the first day in this chart, ' + mastered + ' today.'))
        : e('div', {className:'empty'},
            e('p', null, mastered ? 'You know ' + mastered + (mastered === 1 ? ' card' : ' cards') + ' today. Come back on another day and this chart will show your growth.' : 'Learn a few flashcards and come back tomorrow to watch this grow.'),
            mastered ? null : e('button', {className:'btn btn-primary', onClick:function(){ props.go('learn'); }}, 'Open flashcards'))),
    topics.length ? e('div', {className:'panel'},
      e('h3', null, 'Your strengths'),
      e('p', {className:'small'}, 'Strongest: ' + topics[0].name + ' (' + topics[0].p + '%).' + (topics.length > 1 ? ' Most room to grow: ' + topics[topics.length - 1].name + ' (' + topics[topics.length - 1].p + '%).' : ''))) : null,
    e(Breathing, null));
}

function IntlTrack(props){
  var st = useState(false); var studying = st[0], setStudying = st[1];
  var m = props.data.intlMastered || {};
  var count = INTL_CARDS.filter(function(cd){ return m[cd.id]; }).length;
  if (studying) return e(Flashcards, {key:'intl', deckId:'intl', cards:INTL_CARDS, title:'International Nurse Track', onExit:function(){ setStudying(false); }, onGot:props.onGot, onReview:props.onReview});
  return e(React.Fragment, null,
    e(BackBtn, {onClick:props.onBack, label:'Grow'}),
    e(Heading, {eyebrow:'Grow · International Nurse Track', title:'Nursing in the US', sub:'For internationally educated nurses: units, abbreviations, medicine names, care team roles and NCLEX question style.'}),
    e('div', {className:'panel'},
      e('div', {className:'row between'}, e('b', null, INTL_CARDS.length + ' flashcards'), e('span', {className:'small muted num'}, count + '/' + INTL_CARDS.length + ' known')),
      e(Bar, {value:pct(count, INTL_CARDS.length), tone:count === INTL_CARDS.length ? 'good' : ''}),
      e('ul', {className:'debrief small'},
        e('li', null, 'Units: pounds, Fahrenheit, inches, ounces and mg/dL'),
        e('li', null, 'Dates, times and common US abbreviations'),
        e('li', null, 'US medicine names and care team roles'),
        e('li', null, 'NCLEX format, key words and select-all-that-apply'))),
    e('button', {className:'btn btn-primary btn-block', onClick:function(){ setStudying(true); }}, 'Start flashcards'),
    e('p', {className:'note'}, 'NCLEX details were last checked against NCSBN’s published rules in December 2026. NCSBN can update its rules, so check its official website before you book.'));
}

function Grow(props){
  var v = useNavState('grow.view', 'home'); var view = v[0], setView = v[1];
  function go(x){ setView(x); try { window.scrollTo(0, 0); } catch (err) {} }
  if (view === 'family') return e(FamilyMode, {onBack:function(){ go('home'); }, onDone:props.onFamilyDone});
  if (view === 'coach') return e(Coach, {data:props.data, go:props.go, onBack:function(){ go('home'); }});
  if (view === 'intl') return e(IntlTrack, {data:props.data, onBack:function(){ go('home'); }, onGot:props.onIntlGot, onReview:props.onIntlReview});
  return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ props.go('me'); }, label:'Me'}),
    e(Heading, {eyebrow:'Grow', title:'Study together, build confidence', sub:'Get your family involved, see your progress, calm your nerves, and get ready for nursing in the US.'}),
    e('div', {className:'list'},
      e('button', {className:'li', onClick:function(){ go('family'); }},
        e('span', {className:'grow'}, e('b', null, 'Family Study Mode'), e('span', {className:'small muted'}, 'A big, simple quiz screen anyone can use to test you'))),
      e('button', {className:'li', onClick:function(){ go('coach'); }},
        e('span', {className:'grow'}, e('b', null, 'Confidence Coach'), e('span', {className:'small muted'}, 'See your progress over time, plus a 2-minute breathing exercise'))),
      e('button', {className:'li', onClick:function(){ go('intl'); }},
        e('span', {className:'grow'}, e('b', null, 'International Nurse Track'), e('span', {className:'small muted'}, INTL_CARDS.length + ' flashcards on US units, abbreviations and NCLEX style')))));
}
