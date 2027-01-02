"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; window.rnjoyAuto = function(){    try { var t = +sessionStorage.getItem('rnjoy.autoAt') || 0, now = Date.now(); if (t && now - t >= 0 && now - t < 30000) return false; sessionStorage.setItem('rnjoy.autoAt', String(now)); return sessionStorage.getItem('rnjoy.autoAt') === String(now); } catch (err) { return false; } }; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 1 && window.rnjoyAuto()) location.reload(); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26500); }, 500); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }
var FREE = {
  course:'c-found',
  cardsPerCourse:20,
  questionsPerCourse:10,
  questionsPerDay:20,
  simsPerCourse:1,
  ngnPerCourse:1,
  cheatPerCourse:1,
  arcadeLevels:5,
  readinessChecks:1,
  practiceExams:1,
  crashPatients:3,
  thinkCases:100,
  retestsPerDay:1,
  doseLessons:2
};
function isPremium(){
  var p = Account.plan();
  if (p !== 'premium' && p !== 'lifetime') return false;
  if (typeof RNJOY_PACKS !== 'undefined' && RNJOY_PACKS.protected && !RNJOY_PACKS.ready) return false;
  return true;
}
var FREE_SETS = (function(){
  var cards = {}, questions = {}, cases = {}, ngn = {}, cheat = {};
  var topicCourseId = {};
  COURSES.forEach(function(co){ co.topics.forEach(function(t){ if (!topicCourseId[t]) topicCourseId[t] = co.id; }); });
  COURSES.forEach(function(co){
    var all = co.id === FREE.course;
    var cs = [], qs = [];
    co.topics.forEach(function(t){
      CARDS.forEach(function(c){ if (c.deck === t) cs.push(c.id); });
      QUESTIONS.forEach(function(q){ if (q.topic === t) qs.push(q.id); });
    });
    (all ? cs : cs.slice(0, FREE.cardsPerCourse)).forEach(function(id){ cards[id] = true; });
    (all ? qs : qs.slice(0, FREE.questionsPerCourse)).forEach(function(id){ questions[id] = true; });
    var sims = CASES.filter(function(c){ return CASE_COURSE[c.id] === co.id; });
    (all ? sims : sims.slice(0, FREE.simsPerCourse)).forEach(function(c){ cases[c.id] = true; });
    var ng = NGN_CASES.filter(function(c){ return NGN_COURSE[c.id] === co.id; });
    (all ? ng : ng.slice(0, FREE.ngnPerCourse)).forEach(function(c){ ngn[c.id] = true; });
    var sh = (RNJOY.CHEAT_SHEETS || []).filter(function(c){ return c.course === co.id && !c.free; });
    (all ? sh : sh.slice(0, FREE.cheatPerCourse)).forEach(function(c){ cheat[c.id] = true; });
  });
  (RNJOY.CHEAT_SHEETS || []).forEach(function(c){ if (c.free) cheat[c.id] = true; });
  return {cards:cards, questions:questions, cases:cases, ngn:ngn, cheat:cheat, topicCourse:topicCourseId};
})();
function cardFree(c){ return isPremium() || !!(c && FREE_SETS.cards[c.id]); }
function questionFree(q){ return isPremium() || !!(q && FREE_SETS.questions[q.id]); }
function caseFree(id){ return isPremium() || !!FREE_SETS.cases[id]; }
function ngnFree(id){ return isPremium() || !!FREE_SETS.ngn[id]; }
function cheatFree(id){ return isPremium() || !!FREE_SETS.cheat[id]; }
function arcadeLevelFree(n){ return isPremium() || n <= FREE.arcadeLevels; }
function doseLessonFree(n){ return isPremium() || n <= FREE.doseLessons; }
var THINK_PLACE = {}; (RNJOY.THINK_SETS || []).reduce(function(a, s){ return a.concat(s); }, []).forEach(function(id, i){ THINK_PLACE[id] = i; });
function thinkFree(id){ return isPremium() || THINK_PLACE[id] < FREE.thinkCases; }
function crashFree(n){ return isPremium() || n <= FREE.crashPatients; }
function readinessLeft(d){ return isPremium() ? Infinity : Math.max(0, FREE.readinessChecks - ((d && d.readiness) || []).length); }
var PLAN_QS = {prem:null, src:null, list:null};
function planQuestions(){
  var p = isPremium();
  if (!PLAN_QS.list || PLAN_QS.prem !== p || PLAN_QS.src !== QUESTIONS) PLAN_QS = {prem:p, src:QUESTIONS, list:p ? QUESTIONS : QUESTIONS.filter(questionFree)};
  return PLAN_QS.list;
}
function cardsKnown(d){
  if (isPremium()) return {known:Object.keys(d.mastered).length, total:CARDS.length};
  var open = CARDS.filter(cardFree);
  return {known:open.filter(function(c){ return d.mastered[c.id]; }).length, total:open.length};
}
function deckFreeCount(deckId){ return CARDS.filter(function(c){ return c.deck === deckId && cardFree(c); }).length; }
var FREE_DAY_KEY = 'rnjoy.freeday.v1';
function freeDay(){
  try { var s = JSON.parse(localStorage.getItem(FREE_DAY_KEY) || 'null'); if (s && s.day === today() && typeof s.n === 'number') return s; } catch (err) {}
  return {day:today(), n:0};
}
function questionsLeftToday(){ return Infinity; }   /* test copy: no daily limit */
function countQuestionAnswered(){
  if (isPremium()) return;
  var s = freeDay(); s.n++;
  try { localStorage.setItem(FREE_DAY_KEY, JSON.stringify(s)); } catch (err) {}
}
var PREMIUM_FEATURES = {
  coach:{name:'Mistake Coach', what:'See why you miss questions, with tips and quizzes on your weak spots.'},
  exit:{name:'Exit Exam Prep', what:'5 timed practice exams: four with 75 questions and one with 150.'},
  teas:{name:'TEAS Prep', what:'Reading, Math, Science and English practice, with full timed tests.'},
  teasflash:{name:'TEAS Prep', what:'Reading, Math, Science and English practice, with full timed tests.'},
  program:{name:'My Program', what:'Your courses by semester, with the cards, quizzes and cases for each.'},
  career:{name:'Career', what:'Dream job plan, interview practice, resume builder and license checklist.'},
  grow:{name:'Grow', what:'Family quiz, Confidence Coach, calm breathing and the International track.'},
  h2t:{name:'Head-to-Toe Assessment', what:'A step-by-step guide by body system, a practice run checklist and a quiz.'},
  careplans:{name:'Care Plans', what:'Care plans through the nursing process, then build each one yourself.'},
  audio:{name:'Audio Mode', what:'Listen to cards and questions hands-free.'},
  dives:{name:'Deep dives', what:'The hardest topics explained, with exam traps and memory tricks.'},
  lessons:{name:'Audio lessons', what:'Short spoken lessons on the highest-yield topics.'},
  rescue:{name:'Night-before rescue', what:'A 30-minute session for your exam tomorrow.'},
  prep:{name:'Clinical Prep Buddy', what:'Build a prep sheet for your clinical day.'},
  document:{name:'Document', what:'Charting lessons, Chart Detective and the SBAR challenge.'},
  bodymap:{name:'Body Map', what:'Conditions by body system, with a quiz for each.'},
  shifts:{name:'Shift Mode', what:'Start a shift with 4 patients and decide who to see first.'},
  stories:{name:'Patients You Follow', what:'Follow patients through connected chapters. Your choices carry forward.'},
  storiesAll:{name:'Every patient you follow', what:'All the patients in Patients You Follow, 5 connected chapters each. Your choices carry forward.'},
  doseLessons:{name:'Dosage Math, Step by Step: lessons 3–10', what:'The formula method, ratio and proportion, dimensional analysis, weight-based doses, pediatric safe dose ranges, IV flow and drip rates, and the safety check, each with a worked example and practice.'},
  arcadePractice:{name:'Dosage Math Arcade: Practice mode and levels 6 and up', what:'Endless practice that adapts to you, and every advanced level.'},
  crashShift:{name:'Your Patient Is Crashing: Shift mode', what:'5 patients in a row, with a shift score.'},
  crashAll:{name:'Every crashing patient', what:'All 175 patients, not just #1–#3.'},
  pxMore:{name:'More RNJoy CAT-Style Practice NCLEX exams', what:'Take as many adaptive practice exams as you like, with questions you haven’t seen first each time.'},
  readinessMore:{name:'More Readiness Checks', what:'Take the check again as often as you like, and rebuild your study plan.'},
  thinkCases:{name:'Every Think it through case', what:'All the cases, not just the first ' + FREE.thinkCases + ', plus unlimited practice questions and every other tool.'},
  thinkRetests:{name:'Retests any time', what:'Retest a thinking skill as often as you like, with cases from different body systems. The Free plan has one retest a day.'},
  thinkProfile:{name:'My thinking profile', what:'Your 6 thinking skills, with the ones that are strong and the one to work on next.'},
  thinkWeek:{name:'My week', what:'What was behind your misses each week, judgment or facts, and what to do next.'},
  questions:{name:'Unlimited practice questions', what:'Every question in every course, with no daily limit.'},
  cards:{name:'Every flashcard', what:'All the flashcards in every course.'},
  sims:{name:'Every patient case', what:'All the patient cases in every course.'},
  ngnAll:{name:'Every NGN-style case study', what:'All the case studies in every course.'}
};
function featureLocked(key){ return !isPremium() && !!PREMIUM_FEATURES[key]; }
var PlanCtx = React.createContext({openAccount:function(){}, showLocked:function(){}});
function LockIcon(props){
  return e('svg', {className:'lock-ic' + (props.className ? ' ' + props.className : ''), viewBox:'0 0 24 24', width:16, height:16, fill:'none', stroke:'currentColor', strokeWidth:2, strokeLinecap:'round', strokeLinejoin:'round', role:'img', 'aria-label':'Premium'},
    e('rect', {x:5, y:11, width:14, height:10, rx:2}), e('path', {d:'M8 11V7.5a4 4 0 0 1 8 0V11'}));
}
function lockMark(locked){ return locked ? e(LockIcon) : null; }
var PLAN_OFFERS = [
  {id:'monthly', name:'Monthly', price:'$9.99', per:'/month', note:'Billed monthly. Cancel anytime.'},
  {id:'quarterly', name:'3 months', price:'$24.99', per:'/3 months', note:'Billed every 3 months. Cancel anytime.', save:'Save 17%'},
  {id:'founding', name:'Founding Member', price:'$6.99', per:'/month', note:'Monthly only. Limited founding spots. Your price stays while your subscription stays active.'}
];
function UpgradeCard(props){
  var ctx = React.useContext(PlanCtx), acct = useAccount(), online = useOnline();
  var sp = useState(null); var spots = sp[0], setSpots = sp[1];
  var bs = useState(null); var busy = bs[0], setBusy = bs[1];
  var ms = useState(null); var msg = ms[0], setMsg = ms[1];
  useEffect(function(){
    var alive = true;
    if (online) Account.foundingSpots().then(function(s){ if (alive) setSpots(s); }, function(){});
    return function(){ alive = false; };
  }, [online]);
  var signedIn = !!acct.session;
  function choose(plan){
    setMsg(null);
    if (!signedIn) { try { sessionStorage.setItem(ACCOUNT_KEYS.wantPlan, plan); } catch (err) {} ctx.openAccount('signup'); return; }
    setBusy(plan);
    Account.checkout(plan).catch(function(er){ setBusy(null); setMsg({bad:true, text:er.message}); });
  }
  var full = !!spots && spots.open === false;
  if (!FEATURES.upgrades) return e('div', {className:'panel upgrade stack'},
    e('div', {className:'row upgrade-head'}, e(LockIcon), e('h2', {style:{margin:0}}, props.title || 'Unlock everything with Premium')),
    props.text ? e('p', {style:{margin:0}}, props.text) : null,
    e('p', {style:{margin:0}}, e('b', null, 'Premium is coming soon.'), ' Everything on the Free plan stays free.'),
    e('ul', {className:'small acc-list'}, PLAN_OFFERS.map(function(o){ return e('li', {key:o.id}, e('b', null, o.name), ': ' + o.price + ' ' + o.per + (o.save ? ' (' + o.save + ')' : '')); })),
    !signedIn ? e('p', {className:'small muted', style:{margin:0}}, 'Create your free account now, and you’ll be ready to upgrade the day Premium opens.') : null,
    !signedIn ? e('button', {className:'btn btn-primary btn-block', onClick:function(){ ctx.openAccount('signup'); }}, 'Sign up free') : null);
  return e('div', {className:'panel upgrade stack'},
    e('div', {className:'row upgrade-head'}, e(LockIcon), e('h2', {style:{margin:0}}, props.title || 'Unlock everything with Premium')),
    props.text ? e('p', {style:{margin:0}}, props.text) : null,
    e('p', {className:'small muted', style:{margin:0}}, signedIn
      ? 'Every course, card, question and case, plus all the tools. Cancel anytime.'
      : 'First create your free account (it takes a minute), then pick a plan. Free forever if you don’t upgrade.'),
    e('div', {className:'stack upgrade-plans'}, PLAN_OFFERS.map(function(o){
      if (o.id === 'founding' && full) return e('p', {key:o.id, className:'small muted', style:{margin:0}}, 'Founding spots are full.');
      if (o.id === 'founding' && acct.profile && acct.profile.had_founding) return e('p', {key:o.id, className:'small muted', style:{margin:0}}, 'The Founding Member price ended with your earlier subscription.');
      var btn = e('button', {key:o.id, className:'btn ' + (o.id === 'quarterly' ? 'btn-primary btn-main' : 'btn-ghost') + ' btn-block upgrade-plan', disabled:!!busy || !online, onClick:function(){ choose(o.id); },
          'aria-describedby':o.id === 'founding' ? 'founding-limited' : null},
        e('span', {className:'upgrade-name'}, o.name, o.save ? e('span', {className:'pill good'}, o.save) : null),
        e('span', {className:'upgrade-price num'}, busy === o.id ? 'Opening…' : [o.price, e('span', {key:'p', className:'upgrade-per'}, o.per)]));
      if (o.id !== 'founding') return btn;
      return e('div', {key:o.id, className:'founding-opt'}, btn, e('p', {id:'founding-limited', className:'small muted founding-limited'}, 'Limited founding spots'));
    })),
    !online ? e('div', {className:'verdict amber-v', role:'status'}, 'You’re offline. Upgrading needs the internet.') : null,
    e(Msg, {msg:msg}),
    IN_APP && signedIn && !msg ? e('p', {className:'small muted', style:{margin:0}}, inAppName() + ' may block the secure payment page. If it doesn’t open, tap ••• (top right), then Open in browser, and log in to pay there.') : null,
    !signedIn ? e('button', {className:'link-btn', onClick:function(){ ctx.openAccount('login'); }}, 'Already have an account? Log in') : null);
}
function LockedScreen(props){
  var f = PREMIUM_FEATURES[props.feature] || {name:'Premium', what:''};
  var backName = {learn:'Study', practise:'Practice', simulate:'Simulate', me:'Me', home:'Home', strategies:'Strategies', favorites:'Favorites', readiness:'Readiness Check', course:'View all', ngn:'Case studies', arcade:'Arcade', crash:'Crashing', studyplan:'Study plan', results:'Results', scores:'Results', progress:'Progress', builder:'Quiz Builder', home2:'Home', eli5:'Explain It', skills:'Skills', videos:'Learn videos', tracks:'Topic Tracks', tips:'Quick Tips', cheats:'Cheat Sheets', survival:'Survival Guide', dosemath:'Dosage lessons', priority:'Priority Trainer', think:'Think it through', coach:'Mistake Coach'}[props.back] || 'Back';
  return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ props.go(props.back || 'home'); }, label:backName}),
    e(Heading, {eyebrow:'Premium', title:props.title || f.name, sub:props.text || f.what}),
    typeof PremiumPacks !== 'undefined' && PremiumPacks.waiting() ? e(PremiumPacksNote, {screen:props.screen}) : e(UpgradeCard, {title:props.title ? 'Unlock everything with Premium' : 'Unlock ' + f.name}),
    props.feature === 'careplans' && !props.title ? e('p', {className:'small'}, e('a', {href:'care-plans/'}, 'Free to read now: 10 written care plans')) : null);
}
