/* RNJoy Prep: Learning, Reviewing, Mastered. One status for every question and flashcard, and the "My piles" screen.
 *
 * The rules (the same for questions and cards)
 *   Not started: no answer saved yet (status 'new'). It isn't one of the three piles: it shows as a small gray count after them.
 *   Learning:  missed the last time.
 *   Reviewing: right the last time, but not proven over time yet.
 *   Mastered:  right on KNOW_DAYS different days, spread over KNOW_SPREAD days or more, with no miss in between. A card must also have
 *              climbed to the 14-day step of its review schedule (SRS_WELL, js/review.js), so "Hard" every day never gets there.
 *   A miss moves an item back to Learning. Getting it right twice on the same day counts once.
 *
 * What is saved
 *   A record is {n: right days in a row, f: the first of them, d: the last day answered, t: the last answer in seconds}. Days are
 *   counted in whole days (knowDayN), so they compare as numbers.
 *   - Flashcards: the record sits inside the card's schedule, d.srs[id] = {k, due, n, f, d, t}. The schedule itself is unchanged.
 *   - Questions (and TEAS cards, which have no schedule): d.know[id]. d.wrongQs stays the "questions I got wrong" list: being on it
 *     always means Learning.
 *   Progress from before this existed is kept: knowSeed() reads past Practice NCLEX exams and Questions of the Day, and knowFromSrs()
 *   gives credit for a card's schedule.
 * Counts cover only what the student's plan can open. TEAS Prep and exit exams have their own questions: those get the tag, but they
 * aren't in the counts by course and area.
 * A status says what to practice next. It never says a student is ready to pass. Checked by tests/learning-test.js. */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26000); }, 1000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

var KNOW_DAYS = 3, KNOW_SPREAD = 7;
var PILE_N = 10, PILE_CARDS = 20;      /* questions in one set, cards in one review */
var PILE_PLAN_MIN = 3;                 /* a Study Plan quiz starts with the Learning pile when this many of its questions were missed */
var KNOW_NAME = {'new':'Not started', learning:'Learning', reviewing:'Reviewing', mastered:'Mastered'};

/* ---------- the record ---------- */
function knowDayN(day){ var p = day.split('-'); return Math.round(Date.UTC(+p[0], +p[1] - 1, +p[2]) / 864e5); }
/* at: when it was answered, in milliseconds (left out = now) */
function knowNext(cur, ok, at){
  var day = knowDayN(at ? ymd(new Date(at)) : today()), t = Math.floor((at || Date.now()) / 1000);
  if (!ok) return {n:0, f:0, d:day, t:t};
  if (!cur || !cur.n) return {n:1, f:day, d:day, t:t};
  if (day <= cur.d) return {n:cur.n, f:cur.f, d:cur.d, t:t};
  return {n:Math.min(99, cur.n + 1), f:cur.f, d:day, t:t};
}
function knowProven(r){ return !!r && r.n >= KNOW_DAYS && r.d - r.f >= KNOW_SPREAD; }
function knowOk(r){ return !!r && typeof r === 'object' && [r.n, r.f, r.d, r.t].every(function(x){ return typeof x === 'number' && isFinite(x) && x >= 0; }); }
function knowPick(r){ return {n:r.n, f:r.f, d:r.d, t:r.t}; }
function cleanKnow(s){
  var out = {};
  if (s && typeof s === 'object' && !Array.isArray(s)) Object.keys(s).forEach(function(id){ if (knowOk(s[id])) out[id] = knowPick(s[id]); });
  return out;
}
function knowMark(d, id, ok, at){
  if (!id) return d;
  var k = Object.assign({}, d.know); k[id] = knowNext(k[id], ok, at);
  return Object.assign({}, d, {know:k});
}
/* A card rated before records existed: its schedule shows when it was last rated. On the 14-day step or later it gets credit for 2 right
 * days a week apart, so one more right answer makes it Mastered; on an earlier step, for 1. */
function knowFromSrs(x){
  if (!x || x.k < 0) return null;
  if (knowOk(x)) return knowPick(x);
  var d = Math.min(knowDayN(x.due) - SRS_DAYS[x.k], knowDayN(today())), well = x.k >= SRS_WELL;
  return {n:well ? KNOW_DAYS - 1 : 1, f:well ? d - KNOW_SPREAD : d, d:d, t:0};
}
/* The first time only: questions the app already knows about, from past Practice NCLEX exams and the Question of the Day.
 * A miss that is no longer on the "got wrong" list was answered right later, so it counts as right once. Answers from before a reset are
 * left out. */
function knowSeed(d){
  var list = [], out = {}, reset = (d.resets || []).reduce(function(a, r){ return r.kind === 'cards' || r.kind === 'px' ? a : Math.max(a, r.at); }, 0);
  (d.pxExams || []).forEach(function(x){ var at = x && (x.end || x.start); if (at && Array.isArray(x.items)) x.items.forEach(function(p){ if (Array.isArray(p) && typeof p[0] === 'string') list.push({id:p[0], ok:p[1] >= 1, at:at}); }); });
  var log = d.qotd && d.qotd.log || {};
  Object.keys(log).forEach(function(day){ var p = day.split('-'); list.push({id:log[day].id, ok:!!log[day].ok, at:new Date(+p[0], +p[1] - 1, +p[2], 12).getTime()}); });
  list.sort(function(a, b){ return a.at - b.at; }).forEach(function(x){ if (x.at > reset && x.at <= Date.now() + 864e5) out[x.id] = knowNext(out[x.id], x.ok || !(d.wrongQs || {})[x.id], x.at); });
  return out;
}

/* ---------- two devices (js/sync.js): for each item, the copy answered last wins ---------- */
function knowLater(a, b){
  var ta = a && a.t || 0, tb = b && b.t || 0;
  return ta !== tb ? (ta > tb ? a : b) : (a.n || 0) <= (b.n || 0) ? a : b;
}
/* out = the copies already merged the general way; a and b = the two copies. */
function mergeKnow(out, a, b){
  var ka = cleanKnow(a.know), kb = cleanKnow(b.know), know = Object.assign({}, kb);
  Object.keys(ka).forEach(function(id){ know[id] = kb[id] ? knowLater(ka[id], kb[id]) : ka[id]; });
  if (a.know || b.know) out.know = know;
  var sa = a.srs || {}, sb = b.srs || {}, srs = Object.assign({}, out.srs), mastered = Object.assign({}, out.mastered);
  Object.keys(srs).forEach(function(id){
    var x = sa[id], y = sb[id];
    if (x && y && (x.t || y.t)) srs[id] = knowLater(x, y);
    if (srs[id] && srs[id].t) { if (srs[id].k < 0) delete mastered[id]; else mastered[id] = true; }   /* "Again" on one device isn't undone by the other */
  });
  if (out.srs) out.srs = srs;
  if (out.mastered) out.mastered = mastered;
  if (out.wrongQs) {   /* missed on one device, then right on the other: it's off the list */
    var w = Object.assign({}, out.wrongQs);
    Object.keys(w).forEach(function(id){ if (know[id] && know[id].n && typeof w[id] === 'string' && knowDayN(w[id]) <= know[id].d) delete w[id]; });
    out.wrongQs = w;
  }
  return out;
}

/* ---------- status ---------- */
function questionStatus(d, id){
  var r = (d.know || {})[id];
  if ((d.wrongQs || {})[id] || r && !r.n) return 'learning';
  return !r ? 'new' : knowProven(r) ? 'mastered' : 'reviewing';
}
function cardStatus(d, id){
  var x = (d.srs || {})[id], s;
  if (!x) {   /* no schedule: not started, or a TEAS card (those known from before records existed count as right once) */
    s = questionStatus(d, id);
    return s === 'new' && ((d.teas || {}).mastered || {})[id] ? 'reviewing' : s;
  }
  if (x.k < 0) return 'learning';
  return x.k >= SRS_WELL && knowProven(x) ? 'mastered' : 'reviewing';
}

/* Counts by sub-topic, worked out once per change of progress: only items the student's plan can open.
 * fresh = not started; learnQ/learnC = missed questions/cards (together: Learning); freshQ = questions not started. */
var KNOW_MEMO = {}, KNOW_ZERO = {learning:0, reviewing:0, mastered:0, fresh:0, learnQ:0, learnC:0, freshQ:0, reviewC:0, againQ:0};
function knowCounts(d){
  var m = KNOW_MEMO, p = isPremium(), t = today();
  if (m.out && m.k === d.know && m.s === d.srs && m.w === d.wrongQs && m.c === CARDS && m.q === QUESTIONS && m.p === p && m.t === t) return m.out;
  var out = {}, now = knowDayN(t);
  function row(topic){ return out[topic] || (out[topic] = Object.assign({}, KNOW_ZERO)); }
  CARDS.forEach(function(c){
    if (!cardFree(c)) return;
    var s = cardStatus(d, c.id), r = row(c.deck); r[s === 'new' ? 'fresh' : s]++;
    if (s === 'reviewing') r.reviewC++; else if (s === 'learning') r.learnC++;
  });
  QUESTIONS.forEach(function(q){
    if (!questionFree(q)) return;
    var s = questionStatus(d, q.id), r = row(q.topic); r[s === 'new' ? 'fresh' : s]++;
    if (s === 'learning') r.learnQ++;
    else if (s === 'new') r.freshQ++;
    else if (s === 'reviewing' && d.know[q.id].d < now) r.againQ++;
  });
  KNOW_MEMO = {k:d.know, s:d.srs, w:d.wrongQs, c:CARDS, q:QUESTIONS, p:p, t:t, out:out};
  return out;
}
/* topics: a list of sub-topics, or nothing for all of them */
function knowSum(d, topics){
  var all = knowCounts(d), o = Object.assign({}, KNOW_ZERO);
  (topics || Object.keys(all)).forEach(function(t){ if (all[t]) Object.keys(o).forEach(function(k){ o[k] += all[t][k]; }); });
  return o;
}
function knowText(x){ return 'Learning ' + x.learning.toLocaleString() + ' · Reviewing ' + x.reviewing.toLocaleString() + ' · Mastered ' + x.mastered.toLocaleString(); }

/* ---------- what to practice ---------- */
/* Questions for one set. what 'learning': only ones the student missed, the oldest miss first. 'reviewing': right before today, the longest
 * ago first. 'new': not started, from sub-topics already begun first. fill (Study Plan quizzes): add others when there aren't enough. */
function pileDraw(d, topics, n, what, fill){
  var w = d.wrongQs || {}, k = d.know || {}, st = d.topicStats || {}, now = knowDayN(today()), G = {learning:[], 'new':[], reviewing:[], rest:[]};
  function last(q){ return k[q.id] ? k[q.id].d : w[q.id] ? knowDayN(w[q.id]) : 0; }
  shuffle(poolFor(topics).filter(questionFree)).forEach(function(q){
    var s = questionStatus(d, q.id);
    G[s === 'mastered' || s === 'reviewing' && last(q) >= now ? 'rest' : s].push(q);
  });
  function byLast(a, b){ return last(a) - last(b); }
  G.learning.sort(byLast); G.reviewing.sort(byLast); G.rest.sort(byLast);
  G['new'] = G['new'].filter(function(q){ return st[q.topic]; }).concat(G['new'].filter(function(q){ return !st[q.topic]; }));
  var order = [what || 'learning'];
  if (fill) order = order.concat(['learning', 'new', 'reviewing', 'rest'].filter(function(k){ return k !== order[0]; }));
  return order.reduce(function(a, k){ return a.concat(G[k]); }, []).slice(0, n);
}
/* Reviewing cards for one review: the ones due first, then the ones due soonest. */
function pileCards(d, topics){
  var srs = d.srs || {};
  return shuffle(CARDS.filter(function(c){ return (!topics || topics.indexOf(c.deck) !== -1) && cardFree(c) && srs[c.id] && cardStatus(d, c.id) === 'reviewing'; }))
    .sort(function(a, b){ return srs[a.id].due < srs[b.id].due ? -1 : srs[a.id].due > srs[b.id].due ? 1 : 0; }).slice(0, PILE_CARDS);
}

/* ---------- on screen ---------- */
var KnowCtx = React.createContext(null);   /* the App provides the progress, so a tag needs no extra props */
function StatusTag(props){
  var d = React.useContext(KnowCtx);
  if (!d || !props.id) return null;
  var s = props.card ? cardStatus(d, props.id) : questionStatus(d, props.id);
  return e('span', {className:'pill know-tag know-' + s}, e('span', {className:'sr-only'}, 'Status: '), KNOW_NAME[s]);
}
/* Under an answered question: the tag and what comes next. */
function knowNote(d, id){
  var s = questionStatus(d, id), r = (d.know || {})[id] || {n:0, d:0, f:0};
  if (s === 'new') return '';
  if (s === 'learning') return QUESTIONS.some(function(q){ return q.id === id && questionFree(q); }) ? 'It’s in your Learning pile, ready to practice again.'
    : 'Read the reasons before you move on.';   /* TEAS, exit exam and locked questions aren't in the piles */
  if (s === 'mastered') return 'You’ve been right on ' + r.n + ' different days. That’s real progress.';
  if (r.n < KNOW_DAYS) return 'Right on ' + r.n + (r.n === 1 ? ' day' : ' days') + ' so far. ' + KNOW_DAYS + ' days over a week or more makes it Mastered.';
  var left = KNOW_SPREAD - (r.d - r.f);
  return 'Right on ' + r.n + ' days so far. Get it right again ' + left + ' or more days after your last right answer to master it.';
}
function StatusNote(props){
  var d = React.useContext(KnowCtx);
  if (!d || !props.id || questionStatus(d, props.id) === 'new') return null;   /* answered before records existed: nothing to say */
  return e('p', {className:'know-note small'}, e(StatusTag, {id:props.id}), e('span', null, knowNote(d, props.id)));
}
/* The three piles with one bar (only what the student has started), then a quiet count of what isn't started. */
function knowStarted(x){ return x.learning + x.reviewing + x.mastered; }
function StatusBar(props){
  var x = props.counts;
  return e('div', {className:'know-counts'},
    e('div', {className:'know-bar', 'aria-hidden':'true'}, ['learning', 'reviewing', 'mastered'].map(function(k){ return x[k] ? e('i', {key:k, className:'know-' + k, style:{flexGrow:x[k]}}) : null; })),
    knowStarted(x) ? e('span', {className:'num know-legend'}, ['learning', 'reviewing', 'mastered'].map(function(k){
      return e('span', {key:k}, e('i', {className:'know-dot know-' + k, 'aria-hidden':'true'}), KNOW_NAME[k] + ' ' + x[k].toLocaleString());
    })) : null,
    x.fresh ? e('span', {className:'num know-fresh'}, x.fresh.toLocaleString() + ' not started yet') : null);
}
/* Home: one small line, once there is something in it. */
function PilesLine(props){
  var x = knowSum(props.data);
  if (!x.reviewing && !x.mastered) return null;
  return e('button', {className:'link-btn piles-line num', onClick:props.onOpen}, 'My piles: Reviewing ' + x.reviewing.toLocaleString() + ' · Mastered ' + x.mastered.toLocaleString() + ' ›');
}
/* The way in from Practice, Results and Progress. */
function PilesCard(props){
  var x = knowSum(props.data);
  return e(HubCard, {icon3:'flashcards', title:'My piles', sub:knowStarted(x) ? knowText(x) : 'See what to practice next', onClick:props.onOpen});
}
/* One course or NCLEX area: its counts; tap it for practice buttons and (courses) its sub-topics. */
function PileRow(props){
  var x = knowSum(props.data, props.topics), open = props.open, id = 'pile-' + props.id;
  if (!(knowStarted(x) + x.fresh)) return null;
  return e('li', {className:'pile-row'},
    e('button', {type:'button', className:'pile-head', 'aria-expanded':open, 'aria-controls':id, onClick:props.onToggle},
      e('span', {className:'grow-text'}, e('b', null, props.name), e(StatusBar, {counts:x})),
      e('span', {className:'chev' + (open ? ' open' : ''), 'aria-hidden':'true'}, '›')),
    open ? e('div', {id:id, className:'pile-in stack'},
      e('div', {className:'row'},
        x.learnQ ? e('button', {className:'chip', onClick:function(){ props.startPile('learning', props.topics, props.name); }}, 'Practice Learning questions')
          : x.freshQ ? e('button', {className:'chip', onClick:function(){ props.startPile('new', props.topics, props.name); }}, 'Start new questions') : null,
        x.reviewC ? e('button', {className:'chip', onClick:function(){ props.startPileCards(props.topics, props.name); }}, 'Review Reviewing cards') : null),
      props.subs ? props.topics.filter(function(t){ return DECK[t] && knowCounts(props.data)[t]; }).map(function(t){
        return e('div', {key:t, className:'pile-sub'}, e('span', null, shortDeckName(DECK[t])), e(StatusBar, {counts:knowSum(props.data, [t])}));
      }) : null) : null);
}
function MyPiles(props){
  var d = props.data, x = knowSum(d), left = questionsLeftToday(), nQ = Math.min(PILE_N, x.learnQ, left), nC = Math.min(PILE_CARDS, x.reviewC), nA = Math.min(PILE_N, x.againQ, left), nF = Math.min(PILE_N, x.freshQ, left);
  var vs = useNavState('piles.by', 'course', {quiet:true}); var by = vs[0], setBy = vs[1];
  var os = useNavState('piles.open', null, {quiet:true}); var open = os[0], setOpen = os[1];
  var rows = by === 'area' ? planAreas() : COURSES;
  return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ props.go(props.back); }, label:{home:'Home', scores:'Results', progress:'Progress'}[props.back] || 'Practice'}),
    e(Heading, {eyebrow:'My piles', title:'What to practice next', sub:'Your course questions and flashcards move into three piles as you answer them.'}),
    e('section', {className:'panel stack', 'aria-label':'All your piles'},
      e(StatusBar, {counts:x}),
      e('p', {className:'small muted num'}, x.learning ? 'Learning holds ' + [[x.learnQ, 'question'], [x.learnC, 'flashcard']].filter(function(p){ return p[0]; }).map(function(p){ return p[0].toLocaleString() + ' ' + p[1] + (p[0] === 1 ? '' : 's'); }).join(' and ') + ' you missed.' + (x.learnC ? ' Missed flashcards come back in your Daily review.' : '')
        : knowStarted(x) ? 'Nothing in Learning right now. If you miss something, it goes there so you can practice it again.' : 'Answer a question or rate a flashcard, and your piles start here.'),
      nQ ? e('button', {className:'btn btn-primary btn-block btn-main', onClick:function(){ props.startPile('learning', null); }}, 'Practice my Learning pile')
        : nF ? e('button', {className:'btn btn-primary btn-block btn-main', onClick:function(){ props.startPile('new', null); }}, nF === 1 ? 'Start 1 new question' : 'Start ' + nF + ' new questions') : null,
      nQ ? e('p', {className:'small muted num'}, nQ === 1 ? '1 question you missed.' : nQ + ' questions you missed, oldest first.') : null,
      left ? null : e('p', {className:'small muted'}, 'You’ve used today’s free questions. More tomorrow.'),
      nC ? e('button', {className:'btn btn-ghost btn-block', onClick:function(){ props.startPileCards(null); }}, 'Review my Reviewing cards (' + nC + ')')
        : e('p', {className:'small muted'}, 'Cards you get right move to Reviewing, and you can review them here.'),
      nA ? e('button', {className:'link-btn', onClick:function(){ props.startPile('reviewing', null); }}, 'Try ' + nA + ' Reviewing ' + (nA === 1 ? 'question' : 'questions') + ' again ›') : null),
    e('details', {className:'panel piles-what'}, e('summary', null, e('b', null, 'What the piles mean'), e('span', {className:'chev', 'aria-hidden':'true'}, '›')),
      e('p', null, e('b', null, 'Learning: '), 'you missed it last time. Practice these first.'),
      e('p', null, e('b', null, 'Reviewing: '), 'you got it right last time. Now see if it sticks.'),
      e('p', null, e('b', null, 'Mastered: '), 'right on ' + KNOW_DAYS + ' different days, spread over a week or more, with no misses in between. Cards also need to reach a 2-week review gap. On cards, Hard, Good and Easy all count as right.'),
      e('p', null, e('b', null, 'Not started: '), 'no answer saved yet. These aren’t in a pile, and the bar leaves them out. Some may be questions you answered before My piles was added.'),
      e('p', null, 'Miss something? It goes back to Learning. That’s normal, and it’s how you find what to study.'),
      e('p', {className:'small muted'}, 'Why separate days? Recalling something after a break helps it last. Mastered means you know that one item well. It can’t predict a test result.')),
    e('div', {className:'seg seg-2', role:'group', 'aria-label':'Show piles by'}, [['course', 'By course'], ['area', 'By NCLEX area']].map(function(o){
      return e('button', {key:o[0], 'aria-pressed':by === o[0], onClick:function(){ setBy(o[0]); setOpen(null); }}, o[1]);
    })),
    by === 'area' ? e('p', {className:'small muted'}, 'Anatomy, most pathophysiology, medical word parts, research and NCLEX review support every area, so they’re only in the list by course.') : null,
    e('ul', {className:'panel pile-list'}, rows.map(function(r){
      return e(PileRow, {key:r.id, id:r.id, name:r.name, topics:r.topics, subs:by === 'course', data:d, open:open === r.id, onToggle:function(){ setOpen(open === r.id ? null : r.id); }, startPile:props.startPile, startPileCards:props.startPileCards});
    })),
    isPremium() ? null : e('p', {className:'small muted lock-note'}, e(LockIcon), ' These counts cover the questions and flashcards on the Free plan.'));
}
