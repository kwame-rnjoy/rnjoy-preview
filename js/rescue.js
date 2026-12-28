/* RNJoy Prep: Night-Before Rescue. */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26000); }, 1000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

/* ================= NIGHT-BEFORE RESCUE: 30-minute guided session ================= */
var MUST_KNOW = RNJOY.MUST_KNOW;   /* content: data/rescue.js */

var EXAM_TIPS = RNJOY.EXAM_TIPS;   /* content: data/rescue.js */

function rescueTopics(pick){ return pick.type === 'course' ? COURSE[pick.id].topics : [pick.id]; }
function rescueName(pick){ return pick.type === 'course' ? COURSE[pick.id].name : DECK[pick.id].name; }
function roundRobin(lists, n){
  var out = [], i = 0, any = true;
  while (out.length < n && any) { any = false; lists.forEach(function(l){ if (out.length < n && l[i] !== undefined) { out.push(l[i]); any = true; } }); i++; }
  return out;
}
/* A topic's must-know facts, topped up from its flashcards (question plus first line of the answer) so every topic has 10. */
function topicFacts(t){
  var facts = (MUST_KNOW[t] || []).slice();
  CARDS.forEach(function(c){ if (facts.length < 10 && c.deck === t) facts.push(c.front + ' ' + c.back.split('\n')[0]); });
  return facts;
}
function rescueFacts(pick){ return roundRobin(rescueTopics(pick).map(topicFacts), 10); }
function rescueCards(pick){ return roundRobin(rescueTopics(pick).map(function(t){ return CARDS.filter(function(c){ return c.deck === t; }); }), 10); }
function rescueQuestions(pick){
  var ts = rescueTopics(pick);
  return shuffle(QUESTIONS.filter(function(q){ return ts.indexOf(q.topic) !== -1; })).slice(0, 10);
}

var RESCUE_PARTS = [['Must-know', 8], ['Flashcards', 10], ['Final quiz', 12]];
function RescueHeader(props){
  var mins = Math.floor(props.elapsed / 60), secs = props.elapsed % 60;
  return e('div', {className:'stack', style:{gap:'12px'}},
    e('div', {className:'row between'},
      props.onBack ? e(BackBtn, {onClick:props.onBack, label:props.backLabel || 'Topics'}) : e('span', null),
      e('span', {className:'small muted num'}, '🌙 ' + mins + ':' + ('0' + secs).slice(-2) + ' of 30:00')),
    e('div', {className:'rescue-steps'}, RESCUE_PARTS.map(function(p, i){
      return e('span', {key:p[0], className:'rescue-step' + (i + 1 === props.part ? ' now' : i + 1 < props.part ? ' done' : '')},
        e('b', null, i + 1 < props.part ? '✓' : String(i + 1)), ' ' + p[0]);
    })));
}

function Rescue(props){
  var p = useState(null); var pick = p[0], setPick = p[1];
  var pt = useState(0); var part = pt[0], setPart = pt[1];            /* 0 overview, 1 facts, 2 cards, 3 quiz, 4 end */
  var ss = useState(null); var session = ss[0], setSession = ss[1];
  var rs = useState(null); var result = rs[0], setResult = rs[1];
  var st = useState(0); var startAt = st[0], setStartAt = st[1];
  var nw = useState(0); var now = nw[0], setNow = nw[1];
  var fs = useState(''); var filter = fs[0], setFilter = fs[1];
  var groups = deckGroups(null, filter);
  var running = !!pick && part >= 1 && part <= 3;
  useEffect(function(){
    if (!running) return;
    var id = setInterval(function(){ setNow(Date.now()); }, 1000);
    return function(){ clearInterval(id); };
  }, [running]);
  var elapsed = startAt ? Math.max(0, Math.floor((now - startAt) / 1000)) : 0;
  function top(){ try { window.scrollTo(0, 0); } catch (err) {} }
  function go(n){ setPart(n); top(); }
  function begin(){ var t = Date.now(); setStartAt(t); setNow(t); go(1); }
  function startQuiz(){ setSession({questions:rescueQuestions(pick), label:'Rescue · ' + rescueName(pick), kind:'rescue2', key:'r' + Date.now()}); go(3); }

  if (!pick) return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ props.go('learn'); }, label:'Study'}),
    e(Heading, {eyebrow:'Night-before rescue', title:'What’s your exam on?', sub:'Pick a course or a single topic. You’ll get a 30-minute session: must-know facts, 10 key flashcards and a 10-question final quiz.'}),
    e('div', {className:'panel'},
      e('h3', null, 'By course'),
      e('div', {className:'chips'}, COURSES.map(function(c){
        return e('button', {key:c.id, className:'chip', onClick:function(){ setPick({type:'course', id:c.id}); setPart(0); top(); }}, c.name);
      }))),
    e('div', {className:'panel'},
      e('h3', null, 'By topic'),
      e(TopicFilter, {id:'rescue-filter', value:filter, onChange:setFilter}),
      groups.length ? null : e(NoTopics),
      groups.map(function(g){
        return e('div', {key:g.course.id, className:'chip-group'}, e('span', {className:'eyebrow'}, g.course.name),
          e('div', {className:'chips'}, g.decks.map(function(d){
            return e('button', {key:d.id, className:'chip', onClick:function(){ setPick({type:'topic', id:d.id}); setPart(0); top(); }}, d.name);
          })));
      })));

  var name = rescueName(pick);
  function back(){ setPick(null); setPart(0); setStartAt(0); setResult(null); top(); }

  if (part === 0) return e(React.Fragment, null,
    e(BackBtn, {onClick:back, label:'Topics'}),
    e('div', {className:'stack', style:{gap:'8px'}},
      e('span', {className:'eyebrow'}, 'Night-before rescue'),
      e('h1', null, name),
      e('p', {className:'muted'}, 'Thirty focused minutes is enough to sharpen what you already know. Find a quiet spot, silence your phone notifications, and let’s go.')),
    e('div', {className:'list'}, RESCUE_PARTS.map(function(rp, i){
      return e('div', {key:rp[0], className:'li review'},
        e('span', {className:'level-badge num'}, i + 1),
        e('span', {className:'grow'},
          e('span', {className:'row between'}, e('b', null, rp[0] === 'Must-know' ? 'Must-know summary' : rp[0] === 'Flashcards' ? 'Top flashcards' : 'Final quiz'), e('span', {className:'small muted num'}, '~' + rp[1] + ' min')),
          e('span', {className:'small muted'}, i === 0 ? 'The 10 most important facts on ' + name + '.' : i === 1 ? '10 key cards. Mark "Review again" and they come back.' : '10 questions with an explanation for every option.')));
    })),
    e('button', {className:'btn btn-primary btn-block', onClick:begin}, 'Start my 30-minute rescue'));

  if (part === 1) {
    var facts = rescueFacts(pick);
    return e(React.Fragment, null,
      e(RescueHeader, {part:1, elapsed:elapsed, onBack:back}),
      e('div', {className:'stack', style:{gap:'8px'}},
        e('span', {className:'eyebrow'}, 'Part 1 · Must-know summary'),
        e('h1', null, name),
        e('p', {className:'muted'}, 'Read each fact slowly. Say it in your own words before moving on.')),
      e('ol', {className:'fact-list'}, facts.map(function(f, i){ return e('li', {key:'f' + i}, f); })),
      rescueTopics(pick).some(changesOften) ? e(GuideNote) : null,
      e('button', {className:'btn btn-primary btn-block', onClick:function(){ go(2); }}, 'Next: top flashcards'));
  }

  if (part === 2) return e(React.Fragment, null,
    e(RescueHeader, {part:2, elapsed:elapsed}),
    e(Flashcards, {key:'rescue-cards', deckId:'rescue', cards:rescueCards(pick), title:'Rescue · ' + name, backLabel:'Summary', doneLabel:'Next: final quiz',
      onExit:function(){ go(1); }, onDone:startQuiz, onGot:props.onGot, onReview:props.onReview, onRate:props.onRate, srs:props.srs}));

  if (part === 3 && session) return e(React.Fragment, null,
    e(RescueHeader, {part:3, elapsed:elapsed}),
    e(Quiz, {key:session.key, session:session, onAnswer:props.onAnswer, onExit:function(){ go(2); },
      onFinish:function(answers){ setResult({answers:answers, mins:Math.max(1, Math.round(elapsed / 60))}); props.onRescueDone(session.label, answers); go(4); }}));

  var answers = result ? result.answers : [];
  var correct = answers.filter(function(a){ return a.ok; }).length, total = answers.length || 10;
  var weak = {};
  answers.forEach(function(a){ if (!a.ok) weak[a.topic] = (weak[a.topic] || 0) + 1; });
  var weakNames = Object.keys(weak).map(function(t){ return DECK[t].name; });
  var p100 = pct(correct, total);
  var cheer = p100 >= 80 ? 'Strong work tonight. You know more than you think.'
    : p100 >= 60 ? 'Solid work. You have a strong base. Now get some rest.'
    : 'Tonight was about finding gaps, and you found them. A good night’s sleep will help this stick more than more cramming.';
  return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ props.go('learn'); }, label:'Study'}),
    e('div', {className:'panel rescue-end'},
      e('span', {className:'eyebrow'}, 'Night-before rescue · ' + name),
      e('h1', null, 'Rescue complete'),
      e('div', {className:'big num'}, correct + '/' + total),
      e('p', {className:'muted num'}, 'Final quiz · about ' + (result ? result.mins : 30) + ' minutes'),
      e('p', null, cheer),
      weakNames.length ? e('p', {className:'small'}, 'If you have 5 minutes in the morning, glance at: ' + weakNames.join(', ') + '. Then stop and trust your preparation.') : null),
    e('div', {className:'stack'},
      e('h2', null, 'Tips for exam day'),
      e('div', {className:'list'}, EXAM_TIPS.map(function(tp, i){
        return e('div', {key:'t' + i, className:'li review'}, e('span', {className:'grow'}, e('b', null, tp[0]), e('span', {className:'small'}, tp[1])));
      }))),
    e('div', {className:'btn-pair'},
      e('button', {className:'btn btn-ghost', onClick:function(){ props.go('grow'); }}, 'Calm breathing'),
      e('button', {className:'btn btn-primary', onClick:back}, 'Another topic')),
    e('p', {className:'note'}, 'Good luck tomorrow. You’ve put in the work. For study purposes only: always follow your course materials and current guidelines.'));
}
