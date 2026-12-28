/* RNJoy Prep: Think it through, step 2: retests, the thinking pattern, My thinking profile and My week.
 * Everything here is worked out from the saved answers (data.thinkLog, js/think.js) and the labels in data/think-sets.js, so nothing extra is
 * stored, a better rule also fixes old results, and it works offline and before data/think.js is loaded.
 *   rt:'waited' on a record = it was answered as a retest of that skill. With rp:1 as well = a case the student had seen before (30 or more days
 *   ago): it can clear a retest, but like every rp record it is left out of scores, the pattern, the profile and My week.
 * A chance at a skill = a case with a choice that carries that skill's trap, answered right, or answered with that trap. A miss for another
 * reason says nothing about the skill, so it isn't counted.
 * Free: the top pattern and one retest a day. Premium: retests any time, the profile, My week, and thinking tasks in My Study Plan. */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26000); }, 1000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

var THINK_PUZZLE = ['clue', 'waited', 'before', 'normal', 'sign', 'role'];   /* the 6 skills, in the order they are shown */
var THINK_NEED = 8, THINK_LAST = 10;     /* chances before a skill gets a label, and how many of the newest ones count */
var THINK_PATTERN_LAST = 30;             /* the pattern looks at this many of the newest cases */
var THINK_AGAIN_DAYS = 0 /* test copy: no wait */, THINK_CHECK_DAYS = 7;
var THINK_TASK_N = 4, THINK_TASK_GAP = 3;   /* a Study Plan task: up to 4 cases, at most every third day */
var THINK_LEVELS = [{n:'Not enough yet', c:'none'}, {n:'Focus here', c:'amber'}, {n:'Getting there', c:''}, {n:'Strong', c:'good'}];
var THINK_COACH = {
  clue:{you:'You tend to miss the most urgent clue.', focus:'Let’s work on finding the most urgent clue.', now:['The most urgent clue sometimes slips by.', 'You find the urgent clue more often than not.', 'You see what matters most in a busy story.'],
    ic:'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM15.5 15.5l5 5M10.5 7.500v6M7.500 10.500h6'},
  waited:{you:'You tend to wait when it’s time to act.', focus:'Let’s work on acting sooner.', now:['You sometimes wait or recheck when it’s time to help.', 'You act in time more often than not.', 'You act when the clues show danger.'],
    ic:'M13 3 5 13.500h6L10 21l8-10.500h-6z'},
  before:{you:'You tend to act before checking.', focus:'Let’s work on checking first.', now:['You sometimes act before checking the client.', 'You check first more often than not.', 'You check the client before you act.'],
    ic:'M8 4h8v3H8zM16 5.500h3V21H5V5.500h3M8.500 14l2.500 2.500 4.500-5'},
  normal:{you:'You tend to take a danger sign for normal.', focus:'Let’s work on telling normal from danger.', now:['Some danger signs look normal to you.', 'Most danger signs catch your eye.', 'You can tell normal from danger.'],
    ic:'M2.500 13H7l2.500-7 4 12 2.500-5h5.500'},
  sign:{you:'You tend to treat the sign, not the cause.', focus:'Let’s work on treating the cause.', now:['You sometimes treat the sign before the cause.', 'You go after the cause more often than not.', 'You go after the cause, not just the sign.'],
    ic:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM12 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2z'},
  role:{you:'You tend to pick a step that’s unsafe or outside the nurse’s role.', focus:'Let’s work on safe steps within your role.', now:['Unsafe steps, or steps outside your role, sometimes catch you.', 'You pick a safe step in your role more often than not.', 'You choose safe steps within your role.'],
    ic:'M9 4.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7M2.500 20a6.500 6.500 0 0 1 13 0M16 4.800a3.500 3.500 0 0 1 0 6.400M18 14.500a6.500 6.500 0 0 1 3.500 5.500'}
};

/* ---------- reading the saved answers ---------- */
function thinkDay(at){ return ymd(new Date(at)); }
function thinkTags(id){ return ((RNJOY.THINK_TAGS || {})[id] || '-').split(' '); }   /* [system, label of wrong choice 1, 2, 3] */
function thinkSys(id){ return thinkTags(id)[0]; }
function thinkSysName(s){ return (RNJOY.THINK_SYSTEMS || {})[s] || 'Another case'; }
function thinkSlip(r){ return r.p ? thinkTags(r.q)[r.p] || null : null; }           /* the label of the choice this student picked, or null when right */
function thinkHas(id, skill){ return thinkTags(id).indexOf(skill, 1) !== -1; }
/* The first try at each case, newest first: no replays, and each case once. A case can have two saved answers that aren't replays (answered on two devices
 * before they synced, or in an early test version); only the oldest one is the first try. Everything that counts answers starts here. */
function thinkReal(d){
  var first = {}; (d.thinkLog || []).forEach(function(r){ if (!r.rp && (!first[r.q] || r.at < first[r.q].at)) first[r.q] = r; });
  return (d.thinkLog || []).filter(function(r){ return first[r.q] === r && (RNJOY.THINK_TAGS || {})[r.q]; });
}

/* {n: chances, miss: misses in the newest 10, level: 0 not enough, 1 focus, 2 getting there, 3 strong} */
function thinkSkill(d, skill){
  var all = thinkReal(d).filter(function(r){ return r.p ? thinkSlip(r) === skill : thinkHas(r.q, skill); }), miss = all.slice(0, THINK_LAST).filter(function(r){ return r.p; }).length;
  return {id:skill, n:all.length, miss:miss, level:all.length < THINK_NEED ? 0 : miss >= 3 ? 1 : miss === 2 ? 2 : 3};
}
function thinkProfile(d){ return THINK_PUZZLE.map(function(k){ return thinkSkill(d, k); }); }
/* the skill to work on: "Focus here" with the most misses, unless retests have cleared it since (new answers will move its label); null when there is none */
function thinkFocus(d){ var l = thinkProfile(d).filter(function(s){ return s.level === 1 && thinkRetest(d, s.id).state === 'open'; }).sort(function(a, b){ return b.miss - a.miss; }); return l.length ? l[0].id : null; }

/* The top pattern: the same trap 3 or more times, on 2 or more days, in the newest 30 cases. A skill cleared by retests since then, or Strong by now, is left out. */
function thinkPattern(d){
  var l = thinkReal(d).slice(0, THINK_PATTERN_LAST), of = l.filter(function(r){ return r.p; }).length, best = null;
  THINK_PUZZLE.forEach(function(k){
    var m = l.filter(function(r){ return thinkSlip(r) === k; }), days = {}; m.forEach(function(r){ days[thinkDay(r.at)] = 1; });
    if (m.length < 3 || Object.keys(days).length < 2 || thinkRetest(d, k).state !== 'open' || thinkSkill(d, k).level === 3) return;
    if (!best || m.length > best.n || m.length === best.n && m[0].at > best.at) best = {id:k, n:m.length, of:of, at:m[0].at};
  });
  return best;
}

/* ---------- retests ---------- */
/* Where one skill is, counted from its newest miss: open (right in fewer than 2 other body systems since), cleared, check (a week later: one more), kept.
 * none = never missed. q = the case missed, from = its body system; ok = the systems got right since, in order. */
function thinkRetest(d, skill){
  var real = thinkReal(d), log = (d.thinkLog || []).filter(function(r){ return (RNJOY.THINK_TAGS || {})[r.q] && (r.rt === skill || real.indexOf(r) !== -1); });
  var last = log.filter(function(r){ return thinkSlip(r) === skill; })[0];
  if (!last) return {state:'none', ok:[]};
  var from = thinkSys(last.q), ok = [], at = 0, kept = false, out = {from:from, q:last.q, missed:last.at, ok:ok};
  log.filter(function(r){ return r.rt === skill && !r.p && r.at > last.at; }).reverse().forEach(function(r){
    var s = thinkSys(r.q);
    if (ok.length < 2) { if (s !== from && ok.indexOf(s) === -1) { ok.push(s); at = r.at; } }
    else if (thinkDay(r.at) >= addDays(thinkDay(at), THINK_CHECK_DAYS)) kept = true;
  });
  out.at = at; out.due = at && ok.length === 2 ? addDays(thinkDay(at), THINK_CHECK_DAYS) : null;
  out.state = ok.length < 2 ? 'open' : kept ? 'kept' : today() >= out.due ? 'check' : 'cleared';
  return out;
}
/* Cases for retesting a skill, best first: a system not used yet for it, never seen before, from the sets furthest from being played. Then cases last seen
 * 30 or more days ago, oldest first. Only cases this student's plan can open (thinkFree in js/plan.js). seen = the student has met it before. */
function thinkCases(d, skill){
  var st = thinkRetest(d, skill), skip = st.ok.concat(st.from || []), last = {}, old = addDays(today(), -THINK_AGAIN_DAYS);
  (d.thinkLog || []).forEach(function(r){ last[r.q] = Math.max(last[r.q] || 0, r.at); });
  if (st.state === 'check' || st.state === 'cleared' || st.state === 'kept') skip = st.ok.slice(-1);   /* cleared: any system but the last one */
  var newest = (d.thinkLog || []).filter(function(r){ return r.rt === skill; })[0], prev = newest ? thinkSys(newest.q) : '';
  var can = THINK_IDS.filter(function(id){ return thinkFree(id) && thinkHas(id, skill) && thinkSys(id) !== '-' && skip.indexOf(thinkSys(id)) === -1; });
  function ready(id){ return !last[id] || thinkDay(last[id]) <= old; }
  if (can.some(function(id){ return thinkSys(id) !== prev && ready(id); })) can = can.filter(function(id){ return thinkSys(id) !== prev; });   /* not the system of the last retest, while another one has a case ready */
  return can.filter(function(id){ return !last[id]; }).reverse().map(function(id){ return {id:id, seen:false}; })
    .concat(can.filter(function(id){ return last[id] && thinkDay(last[id]) <= old; }).sort(function(a, b){ return last[a] - last[b]; }).map(function(id){ return {id:id, seen:true}; }));
}
/* n cases for a Study Plan task: a different body system each time while there are enough */
function thinkTaskCases(d, skill, n){
  var all = thinkCases(d, skill), used = {}, first = [], rest = [];
  all.forEach(function(c){ var s = thinkSys(c.id); if (used[s]) rest.push(c); else { used[s] = 1; first.push(c); } });
  return first.concat(rest).slice(0, n);
}
/* My Study Plan's task (js/study-plan.js): the skill that says "Focus here", or null when no skill does or no case is ready */
function thinkTask(d){
  var k = thinkFocus(d), n = k ? thinkTaskCases(d, k, THINK_TASK_N).length : 0;
  return n ? {key:'think', kind:'think', label:'Think it through', sub:THINK_SKILLS[k].n, skill:k, n:n, min:n * 2} : null;
}
function thinkTaskDone(d, skill){ return (d.thinkLog || []).filter(function(r){ return r.rt === skill && thinkDay(r.at) === today(); }).length; }
function thinkRetestsToday(d){ return (d.thinkLog || []).filter(function(r){ return r.rt && thinkDay(r.at) === today(); }).length; }
function thinkRetestLeft(d){ return isPremium() || thinkRetestsToday(d) < FREE.retestsPerDay; }
/* The retest to offer: a check that is due, then the pattern, then the skill missed most recently. null when nothing is waiting. */
function thinkRetestNext(d){
  var l = THINK_PUZZLE.map(function(k){ return Object.assign({id:k}, thinkRetest(d, k)); }), pat = thinkPattern(d);
  var dues = l.filter(function(x){ return x.state === 'check'; }), due = dues.filter(function(x){ return thinkCases(d, x.id).length; })[0], open = l.filter(function(x){ return x.state === 'open'; }).sort(function(a, b){ return b.missed - a.missed; });
  return due || open.filter(function(x){ return pat && x.id === pat.id; })[0] || open[0] || dues[0] || null;
}

/* ---------- weeks, Sunday to Saturday ---------- */
function thinkWeekOf(day){ return addDays(day, -parseDay(day).getDay()); }
function thinkWeek(d, start){
  var end = addDays(start, 6), l = thinkReal(d).filter(function(r){ var k = thinkDay(r.at); return k >= start && k <= end; });
  var w = {start:start, end:end, n:l.length, right:0, judgment:0, facts:0, sure:[], guess:[], top:null, fact:null}, count = {};
  l.forEach(function(r){
    var t = thinkSlip(r);
    if (!t) { w.right++; if (r.s === 0) w.guess.push(r); return; }
    if (t === 'fact') { w.facts++; if (!w.fact && DECK[r.t]) w.fact = r.t; } else { w.judgment++; count[t] = (count[t] || 0) + 1; if (!w.top || count[t] > count[w.top]) w.top = t; }
    if (r.s === 2) w.sure.push(r);
  });
  return w;
}
/* the weeks that can be opened, newest first: this week, then every earlier week with an answer in it */
function thinkWeeks(d){
  var now = thinkWeekOf(today()), seen = {}; seen[now] = 1;
  thinkReal(d).forEach(function(r){ var k = thinkWeekOf(thinkDay(r.at)); if (k < now) seen[k] = 1; });
  return Object.keys(seen).sort().reverse();
}
function thinkWeekName(w){
  var a = parseDay(w.start), b = parseDay(w.end);
  return MONTHS[a.getMonth()] + ' ' + a.getDate() + ' to ' + (a.getMonth() === b.getMonth() ? '' : MONTHS[b.getMonth()] + ' ') + b.getDate();
}

/* ---------- small pieces ---------- */
function thinkLower(t){ return t.charAt(0).toLowerCase() + t.slice(1); }
function ThinkSkillIcon(props){ return e('span', {className:'ti-si' + (props.focus ? ' focus' : '')}, e('svg', {viewBox:'0 0 24 24', fill:'none', stroke:'currentColor', strokeWidth:2, strokeLinecap:'round', strokeLinejoin:'round', 'aria-hidden':'true', focusable:'false'}, e('path', {d:THINK_COACH[props.skill].ic}))); }
/* Which case the "Missed" box is about: the newest miss of this skill, from any set. Sets have their own themes ("Medicine safety"), so the set and case are
 * named, and the box is called a body system: without that, "Blood and immune system" after a medicine set looked like a mistake. */
function thinkMissedLine(st){
  var at = ''; (RNJOY.THINK_SETS || []).forEach(function(ids, i){ var k = ids.indexOf(st.q); if (k !== -1) at = 'set ' + (i + 1) + ', case ' + (k + 1); });
  return 'Your latest miss like this: ' + (at || 'an earlier case') + '.' + ((RNJOY.THINK_SYSTEMS || {})[st.from] ? ' Body system in that case: ' + thinkLower(thinkSysName(st.from)) + '.' : '');
}
/* the systems so far: the miss, what was right since, what is still to come */
function ThinkChain(props){
  var st = props.st, cells = [];
  if (st.state === 'none') return null;
  cells.push(['miss', thinkSysName(st.from), 'Missed']);
  st.ok.forEach(function(s){ cells.push(['ok', thinkSysName(s), 'Right']); });
  if (st.ok.length === 0) cells.push(['next', 'New system', 'Up next'], ['', 'New system', 'Then this']);
  if (st.ok.length === 1) cells.push(['next', 'New system', 'Up next']);
  return e(React.Fragment, null, e('p', {className:'small ti-from'}, thinkMissedLine(st)), e('ul', {className:'ti-chain'}, cells.map(function(c, i){ return e('li', {key:i, className:c[0]}, e('b', null, c[1]), e('span', null, c[2])); })));
}
/* The retest button, with an honest line when there is nothing to open today */
function ThinkRetestBtn(props){
  var d = props.data, k = props.skill, left = thinkRetestLeft(d), any = thinkCases(d, k).length, ctx = React.useContext(PlanCtx);
  if (!left) return e('div', {className:'stack', style:{gap:'4px'}}, e('p', {className:'muted'}, 'You’ve done today’s free retest. Your next one is ready tomorrow.'),
    e('button', {className:'link-btn', onClick:function(){ ctx.showLocked('thinkRetests', 'think'); }}, e(LockIcon), ' Retest as often as you like with Premium'));
  if (!any) return e('p', {className:'muted'}, 'No case is ready for this skill right now. Cases come back 30 days after you last saw them.');
  return e('button', {className:'btn ' + (props.ghost ? 'btn-ghost' : 'btn-primary') + ' btn-block' + (props.main ? ' btn-main' : ''), onClick:function(){ props.retest(k); }}, props.label || 'Retest this skill');
}
/* Your thinking pattern (free), or the retest that is waiting, or how the pattern works. Shown on the start screen, after a set and in the Mistake Coach. */
function ThinkPatternCard(props){
  var d = props.data, pat = thinkPattern(d), next = thinkRetestNext(d), any = thinkReal(d).length;
  if (!any) return null;
  if (pat && !(next && next.state === 'check' && thinkCases(d, next.id).length)) {   /* a one-week check that is due comes first */
    var st = thinkRetest(d, pat.id);
    return e('section', {className:'panel ti-pattern'}, e('span', {className:'pill amber'}, 'Your thinking pattern'), e('h2', null, THINK_COACH[pat.id].you),
      e('p', null, 'This was behind ' + pat.n + ' of your last ' + pat.of + ' misses. ', e('b', null, 'Try this: '), thinkLower(THINK_SKILLS[pat.id].tip)),
      e(ThinkChain, {st:st}), e('p', {className:'small muted'}, 'Get it right in 2 retests, in 2 other body systems, to clear it.'),
      e(ThinkRetestBtn, {data:d, skill:pat.id, retest:props.retest, main:props.main}));
  }
  if (next) return e('section', {className:'panel ti-pattern'}, e('span', {className:'pill'}, next.state === 'check' ? 'One-week check' : 'Ready to retest'), e('h2', null, THINK_SKILLS[next.id].n),
    e('p', null, next.state === 'check' ? 'You cleared this skill a week ago or more. One case shows if it stuck.' : 'You missed this in an earlier case. Try the same skill in a different body system.'),
    next.state === 'check' ? null : e(ThinkChain, {st:next}), e(ThinkRetestBtn, {data:d, skill:next.id, retest:props.retest, main:props.main}));
  return e('section', {className:'panel ti-pattern'}, e('h2', null, 'Your thinking pattern'), e('p', null, 'No pattern right now. We show one when the same slip comes up 3 times in your last 30 cases, on 2 or more days.'));
}

/* ---------- after a retest, or a Study Plan task ---------- */
function ThinkRetested(props){
  var v = props.view, d = props.data, k = v.skill, name = THINK_SKILLS[k].n, st = thinkRetest(d, k), ids = v.ids || [];
  var recs = ids.map(function(id){ return (d.thinkLog || []).filter(function(r){ return r.q === id && r.rt === k && r.at >= v.run; })[0]; }).filter(Boolean);
  var right = recs.filter(function(r){ return !r.p; }).length, one = recs.length === 1, slip = one ? thinkSlip(recs[0]) : null, title, text;
  if (!recs.length) { title = 'Nothing saved yet'; text = 'You left before locking in an answer. You can try again any time.'; }
  else if (!one) { title = 'You got ' + right + ' of ' + recs.length; text = right === recs.length ? 'Same skill, different cases, all right.' : right ? 'Every case is good practice for this skill.' : 'This skill takes practice. The tip below is a good place to start.'; }
  else if (slip) { title = 'Not this one yet'; text = slip === k ? 'It’s the same slip, and now you know what to watch for.' : slip === 'fact' ? 'This one came down to a fact to learn, not this skill.' : 'A different step got in the way: ' + thinkLower(THINK_SKILLS[slip].n) + '.'; }
  else if (st.state === 'kept') { title = 'It stuck'; text = 'You cleared this skill, and you still have it at least a week later.'; }
  else if (st.state === 'cleared' && recs[0].at === st.at) { title = 'Right again. Skill cleared.'; text = 'Same skill, two other body systems, both right.'; }
  else if (st.state === 'open' && st.ok.length === 1) { title = 'Right, in a new body system'; text = 'One more, in another body system, clears this skill.'; }
  else { title = 'That’s right'; text = 'Good practice. Keep using these steps.'; }
  return e(React.Fragment, null,
    e(ThinkBand, {back:props.back, backLabel:props.backLabel, eyebrow:v.plan ? 'Study plan task' : 'Retest', title:title, sub:text}),
    e('section', {className:'panel'}, e('h2', null, name), e(ThinkChain, {st:st}),
      st.state === 'cleared' ? e('p', null, 'We’ll offer one more check from ' + niceDate(st.due) + ', to see if it stuck.') : st.state === 'open' ? e('p', null, e('b', null, 'Try this: '), thinkLower(THINK_SKILLS[k].tip)) : null),
    v.plan ? e('button', {className:'btn btn-primary btn-block', onClick:function(){ props.go('studyplan'); }}, 'Back to my plan') :
      st.state === 'open' || st.state === 'check' ? e(ThinkRetestBtn, {data:d, skill:k, retest:props.retest, main:true, label:'Try another case'}) : null,
    v.plan ? null : e('button', {className:'btn btn-block ' + (st.state === 'open' || st.state === 'check' ? 'btn-ghost' : 'btn-primary'), onClick:props.back}, 'Back to ' + props.backLabel));
}

/* ---------- My thinking profile ---------- */
function thinkPetal(L){ var y = 136, t = y - L * .88, w = 10 + L * .26; return 'M150 ' + y + 'C' + (150 - w) + ' ' + (y - L * .25) + ' ' + (150 - w) + ' ' + (t + L * .1) + ' 150 ' + t + 'C' + (150 + w) + ' ' + (t + L * .1) + ' ' + (150 + w) + ' ' + (y - L * .25) + ' 150 ' + y + 'Z'; }
function ThinkFlower(props){   /* one petal a skill: the longer the petal, the stronger the skill */
  return e('svg', {className:'ti-flower', viewBox:'0 0 300 300', role:'img', 'aria-label':'Your 6 thinking skills. ' + props.list.map(function(s){ return THINK_SKILLS[s.id].n + ': ' + THINK_LEVELS[s.level].n; }).join('. ')},
    props.list.map(function(s, i){
      var a = i * 60, L = [0, 44, 70, 98][s.level], x = 150 + 128 * Math.sin(a * Math.PI / 180), y = 150 - 128 * Math.cos(a * Math.PI / 180);
      return e('g', {key:s.id},
        e('path', {transform:'rotate(' + a + ' 150 150)', d:thinkPetal(98), fill:'rgba(255,255,255,.05)', stroke:'rgba(165,235,219,.28)', strokeWidth:1.5, strokeDasharray:s.level ? null : '4 5'}),
        L ? e('g', {className:'ti-petal', style:{'--i':i}}, e('path', {transform:'rotate(' + a + ' 150 150)', d:thinkPetal(L), fill:['', '#E9B451', '#4DBDB2', '#A5EBDB'][s.level]})) : null,
        e('g', {transform:'translate(' + (x - 13) + ' ' + (y - 13) + ') scale(1.08)', fill:'none', stroke:s.level === 1 ? '#E9B451' : s.level ? '#D5F1EA' : '#7FA39D', strokeWidth:2, strokeLinecap:'round', strokeLinejoin:'round'}, e('path', {d:THINK_COACH[s.id].ic})));
    }), e('circle', {cx:150, cy:150, r:9, fill:'#F3FAF7'}));
}
function ThinkSplit(props){   /* judgment and facts, as one bar */
  var w = props.week;
  if (!w.judgment && !w.facts) return null;
  return e('div', {className:'ti-split', role:'img', 'aria-label':w.judgment + ' about judgment, ' + w.facts + ' about facts'},
    w.judgment ? e('span', {className:'j', style:{flex:w.judgment}}, w.judgment) : null, w.facts ? e('span', {className:'k', style:{flex:w.facts}}, w.facts) : null);
}
function ThinkKeys(){ return e('div', {className:'ti-keys'}, e('div', null, e('b', null, 'Judgment'), e('span', {className:'small muted'}, 'A thinking step went off track.')), e('div', null, e('b', null, 'Facts'), e('span', {className:'small muted'}, 'There was a fact to learn.'))); }
function ThinkProfile(props){
  var d = props.data, locked = featureLocked('thinkProfile'), list = locked ? THINK_PUZZLE.map(function(k){ return {id:k, n:0, miss:0, level:0}; }) : thinkProfile(d);
  var real = thinkReal(d), none = list.every(function(s){ return !s.level; }), pat = locked ? null : thinkPattern(d), focus = locked ? null : thinkFocus(d) || (pat ? pat.id : null), strong = list.filter(function(s){ return s.level === 3; })[0], next = thinkNextSet(d);
  var all = {judgment:real.filter(function(r){ var t = thinkSlip(r); return t && t !== 'fact'; }).length, facts:real.filter(function(r){ return thinkSlip(r) === 'fact'; }).length};
  var say = locked ? 'Your 6 thinking skills, one petal each.' : none && !focus ? 'Your flower fills in as you practice.' : focus ? (strong ? THINK_COACH[strong.id].now[2] + ' Next: ' : '') + (strong ? thinkLower(THINK_COACH[focus].focus) : THINK_COACH[focus].focus) : list.some(function(s){ return s.level === 1; }) ? 'You cleared your focus skill with retests. Keep going.' : 'No skill says “Focus here” right now. Keep going.';
  say = say.replace('Next: let’s', 'Next, let’s');
  return e(React.Fragment, null,
    e('div', {className:'stack page-top ti-band', style:{gap:'8px'}}, e(BackBtn, {onClick:props.back, label:props.backLabel}), e('h1', null, 'My thinking profile'), e(ThinkFlower, {list:list}), e('p', {className:'ti-flower-say'}, say)),
    locked ? e(UpgradeCard, {title:'See your thinking profile with Premium', text:'It shows which of the 6 skills are strong and which one to work on next. Your answers are saved as you go, and your profile is built from them.'}) : null,
    e('section', {className:'panel ti-skills'}, e('h2', {className:'sr-only'}, 'Your 6 thinking skills'), e('ul', null, list.map(function(s){
      return e('li', {key:s.id}, e(ThinkSkillIcon, {skill:s.id, focus:s.level === 1}),
        e('span', {className:'ti-tx'}, e('b', null, THINK_SKILLS[s.id].n), e('span', {className:'small muted'}, locked ? THINK_SKILLS[s.id].tip : s.level === 1 && thinkRetest(d, s.id).state !== 'open' ? 'You cleared this with retests. Right answers on new cases can move the label.' : s.level ? THINK_COACH[s.id].now[s.level - 1] : s.n ? s.n + ' of the ' + THINK_NEED + ' answers we need for a label' : 'Labels start after ' + THINK_NEED + ' answers')),
        locked ? null : e('span', {className:'pill ' + THINK_LEVELS[s.level].c}, THINK_LEVELS[s.level].n));
    }))),
    locked ? null : e(React.Fragment, null,
      all.judgment + all.facts ? e('section', {className:'panel'}, e('h2', null, 'Judgment or facts?'), e('p', null, 'What was behind your ' + (all.judgment + all.facts === 1 ? 'miss' : (all.judgment + all.facts) + ' misses') + ' so far.'), e(ThinkSplit, {week:all}), e(ThinkKeys)) : null,
      focus ? e(ThinkRetestBtn, {data:d, skill:focus, retest:props.retest, main:true, label:'Practice: ' + thinkLower(THINK_SKILLS[focus].n)}) :
        next ? e('button', {className:'btn btn-primary btn-block', onClick:function(){ props.start(next.n); }}, next.spot.mid ? 'Keep going with set ' + next.n : 'Start set ' + next.n) : null,
      e('button', {className:'btn btn-ghost btn-block', onClick:props.openWeek}, 'See my week')),
    e('p', {className:'note'}, 'Labels use your last ' + THINK_LAST + ' answers for each skill. Playing a question again doesn’t change them. This shows what to practice next. It can’t predict a test result.'));
}

/* ---------- My week ----------
 * Every number and list is about the one week on screen (thinkWeek). It opens on this week; Earlier and Later open the others. */
function ThinkWeekList(props){
  return e('details', {className:'panel ti-fold'}, e('summary', null, e('span', {className:'ti-tx'}, e('span', null, props.list.length + ' · ' + props.title), e('span', {className:'small muted'}, props.sub)), e(ThinkLine, {name:'down'})),
    e('div', {className:'ti-in'}, e('div', {className:'list'}, props.list.map(function(r){
      return e('button', {key:r.id, className:'li ti-row', onClick:function(){ props.replay(r.q); }}, e('span', {className:'grow'}, e('b', null, thinkSys(r.q) === '-' ? 'Safety and nursing care' : thinkSysName(thinkSys(r.q))), e('span', {className:'ti-peek muted'}, (Q_BY_THINK(r.q) || {}).q)), e('span', {className:'chev', 'aria-hidden':'true'}, '›'));
    }))));
}
function ThinkWeek(props){
  var d = props.data, locked = featureLocked('thinkWeek');
  if (locked) return e(React.Fragment, null,
    e(ThinkBand, {back:props.back, backLabel:props.backLabel, eyebrow:'Think it through', title:'My week', sub:'A short look back at how you were thinking.'}),
    e('section', {className:'panel'}, e('h2', null, 'What you’ll see each week'), e('ul', {className:'ti-list'},
      e('li', null, 'If your misses came from judgment or from facts'), e('li', null, 'Cases you felt sure about but missed'), e('li', null, 'Cases you got right on a guess'), e('li', null, 'What to do next, and your past weeks'))),
    e(UpgradeCard, {title:'See your week with Premium'}));
  var weeks = thinkWeeks(d), at = Math.max(0, weeks.indexOf(props.view.week)), w = thinkWeek(d, weeks[at]), miss = w.judgment + w.facts, now = at === 0, st = w.top ? thinkRetest(d, w.top) : null;
  var head = !w.n ? 'No cases this week yet' : !miss ? 'Every answer was right' : w.judgment > w.facts ? 'Most of your misses were about judgment, not facts' : w.facts > w.judgment ? 'Most of your misses were about facts, not judgment' : 'Your misses were split between judgment and facts';
  if (miss === 1) head = w.judgment ? 'Your one miss was about judgment' : 'Your one miss was about a fact';
  function move(k){ props.setView(Object.assign({}, props.view, {week:weeks[k]})); }
  function flash(){ props.startCards(w.fact, 'think'); }
  return e(React.Fragment, null,
    e(ThinkBand, {back:props.back, backLabel:props.backLabel, eyebrow:now ? 'This week' : 'Past week', title:'My week', sub:thinkWeekName(w) + (w.n ? ' · ' + w.n + (w.n === 1 ? ' case' : ' cases') + ' thought through, ' + w.right + ' right' : '')}),
    weeks.length > 1 ? e('div', {className:'ti-weeks'}, e('button', {className:'btn btn-ghost btn-sm', disabled:at === weeks.length - 1, onClick:function(){ move(at + 1); }}, '‹ Earlier'), e('button', {className:'btn btn-ghost btn-sm', disabled:now, onClick:function(){ move(at - 1); }}, 'Later ›')) : null,
    e('section', {className:'panel'}, e('h2', null, head), !w.n ? e('p', null, 'Think through a case, and your week starts here.') : null, e(ThinkSplit, {week:w}),
      miss > 1 ? e('p', {className:'muted'}, miss + ' misses: ' + w.judgment + ' judgment, ' + w.facts + (w.facts === 1 ? ' fact' : ' facts')) : null,
      miss ? e(ThinkKeys) : null),
    w.sure.length ? e(ThinkWeekList, {title:'Sure, but missed', sub:'Start here. They feel right until you see why.', list:w.sure, replay:props.replay}) : null,
    w.guess.length ? e(ThinkWeekList, {title:'Right on a guess', sub:'Play them again, so you know them for real.', list:w.guess, replay:props.replay}) : null,
    w.top || w.fact ? e('section', {className:'panel'}, e('h2', null, 'What to do next'),
      w.top ? e('p', null, e('b', null, 'For judgment: '), st.state === 'cleared' || st.state === 'kept' ? 'you’ve cleared “' + thinkLower(THINK_SKILLS[w.top].n) + '” with retests. Nice work.' : 'one retest on “' + thinkLower(THINK_SKILLS[w.top].n) + '.”') : null,
      w.fact ? e(React.Fragment, null, e('p', null, e('b', null, 'For facts: '), 'flashcards on ' + DECK[w.fact].name + '.'), e('button', {className:'link-btn', onClick:flash}, 'Open those flashcards ›')) : null) : null,
    w.top && st.state !== 'cleared' && st.state !== 'kept' ? e(ThinkRetestBtn, {data:d, skill:w.top, retest:props.retest, main:true, label:'Retest: ' + thinkLower(THINK_SKILLS[w.top].n)}) : null,
    e('p', {className:'note'}, 'Weeks run Sunday to Saturday. Only your first try at each case counts. This can’t predict a test result.'));
}
