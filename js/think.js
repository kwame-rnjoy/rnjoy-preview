/* RNJoy Prep: Think it through. One "what first" question at a time, the way a nurse thinks: tap the clues, pick the rule,
 * cross out and choose, then see the thinking. Content: data/think.js (by question id); the question, its choices and its key always come
 * from the question bank. Plan: THINK-IT-THROUGH-PLAN.md. Status: THINK-STATUS.md.
 * Each answered question is saved as one small record in data.thinkLog (newest first, the latest 600). */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26000); }, 1000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

var THINK_MAX = 600;
var THINK_SKILLS = {
  clue:{n:'Spot the urgent clue', err:'Missed the most urgent clue', tip:'Before you choose, ask: which clue could hurt this client soonest?'},
  waited:{n:'Know when to act', err:'Waited when it was time to act', tip:'If the client shows a clear danger sign, start safe care and call for help right away. Don’t wait for more signs.'},
  before:{n:'Check before you act', err:'Acted before checking', tip:'When a reading doesn’t fit how the client looks, check the client for distress. If there’s none, recheck the reading before you act on it.'},
  normal:{n:'Tell normal from danger', err:'Took a danger sign for normal', tip:'Ask: is this new, and would I expect it? If it’s new or not expected, treat it as a warning.'},
  sign:{n:'Treat the cause', err:'Treated the sign, not the cause', tip:'Ask: what is causing this sign? When you can, pick the step that helps with the cause.'},
  role:{n:'Stay safe and in your role', err:'Took an unsafe step or stepped outside the nurse’s role', tip:'Ask: is the client safe, and does this step need an order I don’t have?'},
  fact:{n:'A fact to learn', err:'A fact to learn', tip:''}
};
/* The 7 rules. Five have their own 3D picture in images/think/ (pic); the other two use the main 3D set (icon3). Airway shows only the
 * windpipe, so it can't be mixed up with the lungs on Breathing. */
var THINK_RULES = {
  airway:{n:'Airway', s:'Is it open?', pic:'windpipe'},
  breathing:{n:'Breathing', s:'Is air moving?', pic:'lungs'},
  circulation:{n:'Circulation', s:'Pulse, BP, bleeding', pic:'heart'},
  safety:{n:'Safety', s:'Could harm happen?', pic:'shield'},
  sudden:{n:'New or worse', s:'Acute before chronic', icon3:'quick-tips'},
  maslow:{n:'Body needs', s:'Maslow’s first step', pic:'pyramid'},
  check:{n:'Check first', s:'Something doesn’t add up. Check the client before you act.', icon3:'deep-dives'}
};
var THINK_LINES = {
  clue:'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM15.5 15.5l5 5M10.5 7.500v6M7.500 10.500h6', rule:'M12 3v18M12 5h7l2 2.500L19 10h-7M12 11H5l-2 2.500L5 16h7', pick:'M4 4h16v16H4zM8 12l3 3 5-6',
  x:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM9 9l6 6m0-6-6 6', undo:'M4 9h10a6 6 0 0 1 0 12H8M4 9l4-4M4 9l4 4', ok:'m4 12 5 5L20 6', down:'m6 9 6 6 6-6', left:'M20 12H4M10 6l-6 6 6 6', right:'M4 12h16M14 6l6 6-6 6',
  petals:'M12 12c-3-3-3-6 0-9 3 3 3 6 0 9zM12 12c3-3 6-3 9 0-3 3-6 3-9 0zM12 12c3 3 3 6 0 9-3-3-3-6 0-9zM12 12c-3 3-6 3-9 0 3-3 6-3 9 0z', week:'M4 6h16v14H4zM4 10.500h16M8 3v5M16 3v5M8 16l2.500-2.500 2 2 3.500-3'
};
function ThinkLine(props){ return e('svg', {viewBox:'0 0 24 24', className:props.className || null, fill:'none', stroke:'currentColor', strokeWidth:2, strokeLinecap:'round', strokeLinejoin:'round', 'aria-hidden':'true', focusable:'false'}, e('path', {d:THINK_LINES[props.name]})); }
/* A picture from images/think/: WebP, with a PNG for browsers that can't show WebP. The pyramid is a code drawing (SVG) with Maslow's five levels. The words next to it always say what it is, so
 * screen readers skip the picture. The files are saved for offline use (CORE in sw.js). */
function ThinkPic(props){ var u = 'images/think/' + props.name; if (props.name === 'pyramid') return e('span', {className:'ti-pic'}, e('img', {src:u + '.svg', alt:'', width:52, height:52, draggable:false})); return e('picture', {className:'ti-pic'}, e('source', {srcSet:u + '.webp', type:'image/webp'}), e('img', {src:u + '.png', alt:'', width:52, height:52, draggable:false})); }
function ThinkRuleIcon(props){ var r = THINK_RULES[props.rule]; return r.pic ? e(ThinkPic, {name:r.pic}) : e(Icon3, {name:r.icon3}); }

/* ---------- content joined to the question bank ---------- */
/* The set lists (data/think-sets.js) come with the app. The content (data/think.js) is loaded when a student opens Think it through.
 * The first FREE.thinkCases cases are free, the rest are Premium (thinkFree in js/plan.js). On the published site data/think.js holds only the free
 * ones; the Premium ones come with the Premium packs, as RNJOY.THINK_MORE (js/premium-boot.js), so a free account never has them on its device. */
var THINK = [], THINK_IDS = (RNJOY.THINK_SETS || []).reduce(function(a, s){ return a.concat(s); }, []).filter(function(id){ return Q_BY_THINK(id); });
var thinkLoading = null;
function thinkLoad(){
  if (THINK.length) return Promise.resolve();
  if (!thinkLoading) thinkLoading = new Promise(function(ok, no){
    if (RNJOY.THINK) { ok(); return; }
    var s = document.createElement('script'), slow = setTimeout(function(){ no(new Error('slow')); }, 20000);
    s.src = (window.RNJOY_BASE || '') + 'data/think.js'; s.setAttribute('data-later', '1');   /* data-later: if it doesn't arrive, the app carries on (scripts/page-guard.js) */
    s.onload = function(){ clearTimeout(slow); if (RNJOY.THINK) { ok(); thinkKeep(s.src); } else no(new Error('empty')); };
    s.onerror = function(){ clearTimeout(slow); s.remove(); no(new Error('not loaded')); };
    document.head.appendChild(s);
  }).then(function(){ THINK = RNJOY.THINK.concat(RNJOY.THINK_MORE || []).filter(function(x){ return Q_BY_THINK(x.id); }); }, function(err){ thinkLoading = null; throw err; });
  return thinkLoading;
}
/* Keeps a copy with the app's saved files, so Think it through opens offline from now on (sw.js carries it over to the next version). */
function thinkKeep(url){
  if (!window.caches) return;
  caches.keys().then(function(ks){ return Promise.all(ks.filter(function(k){ return /^rnjoy-prep-/.test(k); }).map(function(k){
    return caches.open(k).then(function(c){ return c.match(url).then(function(hit){ return hit || c.add(url); }); });
  })); }).catch(function(){});
}
function Q_BY_THINK(id){ return favItem('question', id); }
/* The question in pieces: plain words, and clue phrases that can be tapped. ask = the question sentence at the end. */
function thinkParts(x){
  var q = Q_BY_THINK(x.id), m = /\s(What [^?]*\?)$/.exec(q.q), ask = m ? m[1] : '', text = m ? q.q.slice(0, m.index) : q.q, segs = [], at = 0;
  x.clues.forEach(function(c, i){
    var k = text.indexOf(c[0], at); if (k === -1) return;
    if (k > at) segs.push(text.slice(at, k));
    segs.push({t:c[0], i:i}); at = k + c[0].length;
  });
  if (at < text.length) segs.push(text.slice(at));
  /* punctuation that touches a clue stays on the clue's line: pre and post are the characters right before and after it, up to a space */
  segs.forEach(function(s, k){
    if (typeof s === 'string') return;
    var b = segs[k - 1], n = segs[k + 1], m1 = typeof b === 'string' ? /[^\s]*$/.exec(b)[0] : '', m2 = typeof n === 'string' ? /^[^\s]*/.exec(n)[0] : '';
    if (m1) segs[k - 1] = b.slice(0, b.length - m1.length);
    if (m2) segs[k + 1] = n.slice(m2.length);
    s.pre = m1; s.post = m2;
  });
  return {segs:segs, ask:ask};
}
function thinkCap(t){ return t.charAt(0).toUpperCase() + t.slice(1); }
function thinkSets(){ return (RNJOY.THINK_SETS || []).map(function(ids, i){ return {n:i + 1, ids:ids.filter(function(id){ return Q_BY_THINK(id); }), locked:ids.some(function(id){ return !thinkFree(id); })}; }).filter(function(s){ return s.ids.length; }); }

/* ---------- saved records: {id, q, t (topic), at, c (clues tapped), r (rule), f (first choice), p (final choice), s (how sure 0-2), o (crossed out)} ----------
 * rp:1 = a replay (one question of a finished set, played again from the set's list). Only the newest replay of a question is kept (and the newest retest of it, for each skill), it is shown in that
 * list and nowhere else: anything that looks at how a student thinks (scores, the set's result, a profile, a week) must leave replays out.
 * rt:'waited' = answered as a retest of that skill, not as part of its set (js/think-coach.js). When there are too many records, replays go first, so a
 * set that was finished stays finished. */
function cleanThink(l){
  function ints(a, max){ return Array.isArray(a) ? a.filter(function(n){ return typeof n === 'number' && n >= 0 && n <= max; }).slice(0, max + 1) : []; }
  var rp = {}, out = (Array.isArray(l) ? l : []).filter(function(r){ return r && typeof r === 'object' && typeof r.id === 'string' && typeof r.q === 'string' && typeof r.at === 'number' && typeof r.p === 'number' && r.p >= 0 && r.p <= 3; }).map(function(r){
    var o = {id:r.id, q:r.q, t:typeof r.t === 'string' ? r.t : '', at:r.at, c:ints(r.c, 9), r:THINK_RULES[r.r] ? r.r : null, f:typeof r.f === 'number' ? r.f : r.p, p:r.p, s:r.s === 0 || r.s === 1 || r.s === 2 ? r.s : null, o:ints(r.o, 3)};
    if (r.rp) o.rp = 1;
    if (THINK_SKILLS[r.rt] && r.rt !== 'fact') o.rt = r.rt;
    return o;
  }).sort(function(a, b){ return b.at - a.at; }).filter(function(r){ if (!r.rp) return true; var k = r.q + ' ' + (r.rt || ''); if (rp[k]) return false; rp[k] = 1; return true; }), over = out.length - THINK_MAX;
  for (var i = out.length - 1; i >= 0 && over > 0; i--) if (out[i].rp) { out.splice(i, 1); over--; }
  return out.slice(0, THINK_MAX);
}
function thinkRecord(d, rec){ return Object.assign({}, d, {thinkLog:cleanThink([rec].concat(d.thinkLog || []))}); }
/* one record a question: the first try (the oldest, when a case was saved twice, for example on two devices), or with replays the newest replay */
function thinkNewest(d, replays){ var o = {}; (d.thinkLog || []).forEach(function(r){ if (!r.rp === !replays && !(r.rp && r.rt) && (!o[r.q] || (replays ? r.at > o[r.q].at : r.at < o[r.q].at))) o[r.q] = r; }); return o; }
function thinkLatest(d){ return thinkNewest(d, false); }   /* each question's result (replays left out) */
/* Where a student is in a set: done = answered, left = still to answer, at = the last answer. Read from the saved answers, so it survives closing the
 * app, a refresh or a phone call. A set is played in order once; after that its questions are played one at a time (replays). */
function thinkSpot(set, d){
  var latest = thinkLatest(d), done = set.ids.filter(function(id){ return latest[id]; });
  /* a case answered as a retest counts as done, but doesn't mean the student started this set */
  var own = done.filter(function(id){ return !latest[id].rt; });
  return {done:done, left:set.ids.filter(function(id){ return !latest[id]; }), mid:own.length > 0 && done.length < set.ids.length, at:Math.max.apply(null, [0].concat(own.map(function(id){ return latest[id].at; })))};
}
/* the set to offer next: the one left partway most recently, then one not started; null when every set this plan can open is done */
function thinkNextSet(d){
  var sets = thinkSets().filter(function(s){ return !s.locked; }).map(function(s){ return {n:s.n, ids:s.ids, spot:thinkSpot(s, d)}; });
  return sets.filter(function(s){ return s.spot.mid; }).sort(function(a, b){ return b.spot.at - a.spot.at; })[0] || sets.filter(function(s){ return s.spot.left.length; })[0] || null;
}
function ThinkHubCard(props){
  var done = thinkLatest(props.data), open = THINK_IDS.filter(thinkFree), n = open.filter(function(id){ return done[id]; }).length, next = thinkNextSet(props.data), mid = next && next.spot.mid;
  return e(HubCard, {big:true, pic:e(ThinkPic, {name:'pyramid'}), tag:'New', title:'Think it through', sub:mid ? 'Pick up where you left off: set ' + next.n + ', question ' + (next.spot.done.length + 1) + ' of ' + next.ids.length + '.' : 'Learn how to think in “what first” questions, one step at a time.' + (n ? ' ' + n + ' of ' + open.length + ' done.' : ' 5 questions a set.'), onClick:props.onClick});
}

/* ---------- start screen, and the end of a set ---------- */
/* Shows Think it through once its content is here. Opening it offline before it was ever saved gets a kind message, never a broken screen. */
function ThinkGate(props){
  var s = useState(THINK.length ? 'ok' : 'wait'); var st = s[0], setSt = s[1];
  var alive = useRef(true), tries = useRef(0);
  function load(){ setSt('wait'); tries.current++; thinkLoad().then(function(){ if (alive.current) setSt('ok'); }, function(){ if (!alive.current) return; if (tries.current > 1 && navigator.onLine !== false) location.reload(); else setSt('no'); }); }   /* the app was updated while it was open: the refresh gets the new version */
  useEffect(function(){ alive.current = true; if (st !== 'ok') load(); return function(){ alive.current = false; }; }, []);
  if (st === 'ok') return props.render();
  return e(React.Fragment, null,
    e(ThinkBand, {back:function(){ props.go('practise'); }, backLabel:'Practice', eyebrow:'Practice', title:'Think it through', sub:'You know more than you think. Let’s practice how to use it.'}),
    st === 'wait' ? e('p', {className:'muted', role:'status'}, 'Getting your questions ready…') :
      e('section', {className:'panel', role:'alert'}, e('h2', null, 'These questions didn’t load'), e('p', null, 'Your progress is safe. Check your connection, then try again. After they load once, they can open offline too.'),
        e('button', {className:'btn btn-primary btn-block', onClick:load}, 'Try again')));
}
function ThinkBand(props){   /* the dark band with the heartbeat line, with the back button inside it */
  return e('div', {className:'stack page-top ti-band', style:{gap:'8px'}}, e(BackBtn, {onClick:props.back, label:props.backLabel}), e('span', {className:'eyebrow'}, props.eyebrow), e('h1', null, props.title), e('p', {className:'muted'}, props.sub));
}
function ThinkHome(props){
  var v = props.view, done = thinkLatest(props.data), sets = thinkSets(), next = thinkNextSet(props.data);
  if (v.mode === 'done') return e(ThinkDone, props);
  if (v.mode === 'set') return e(ThinkSet, props);
  function row(icon, t, s){ return e('li', {key:t}, icon === 'pyramid' ? e(ThinkPic, {name:icon}) : e(Icon3, {name:icon}), e('span', {className:'ti-tx'}, e('b', null, t), e('span', {className:'muted'}, s))); }
  return e(React.Fragment, null,
    e(ThinkBand, {back:function(){ props.go('practise'); }, backLabel:'Practice', eyebrow:'Practice', title:'Think it through', sub:'You know more than you think. Let’s practice how to use it.'}),
    e('section', {className:'panel'}, e('h2', null, 'How each question works'),
      e('ol', {className:'ti-ol'},
        row('deep-dives', 'Tap the clues', 'Find the 2 or 3 details that matter most.'),
        row('pyramid', 'Pick the rule', 'ABCs, safety, or check first?'),
        row('strategies', 'Choose, then lock it in', 'Cross out what’s unsafe and say how sure you are.'),
        row('eli5', 'See the thinking', 'A map and a patient card show why it matters.'))),
    next ? e('button', {className:'btn btn-primary btn-block', onClick:function(){ props.start(next.n); }}, next.spot.mid ? 'Keep going with set ' + next.n : 'Start set ' + next.n) :
      e('p', {className:'panel'}, (sets.some(function(s){ return s.locked; }) ? 'You’ve finished every free set.' : 'You’ve finished every set.') + ' Open any set to play a question again.'),
    e('p', {className:'muted'}, 'There’s no timer. You can skip to the choices any time.'),
    e(ThinkPatternCard, {data:props.data, retest:props.retest}),
    e('div', {className:'hub-list'},
      e(HubCard, {icon:e(ThinkLine, {name:'petals'}), title:'My thinking profile', locked:featureLocked('thinkProfile'), sub:'Your 6 thinking skills at a glance', onClick:props.openProfile}),
      e(HubCard, {icon:e(ThinkLine, {name:'week'}), title:'My week', locked:featureLocked('thinkWeek'), sub:'Judgment or facts, and what to do next', onClick:props.openWeek})),
    e('h2', null, 'Sets'),
    e('div', {className:'list'}, sets.map(function(s){
      var n = thinkSpot(s, props.data).done.length, ok = s.ids.filter(function(id){ return done[id] && done[id].p === 0; }).length;
      if (s.locked) return e('button', {key:s.n, className:'li', onClick:function(){ props.start(s.n); }},   /* Premium: opens the lock screen (startThink in js/app.js) */
        e('span', {className:'grow'}, e('b', null, 'Set ' + s.n), e('span', {className:'small muted'}, n ? n + ' of ' + s.ids.length + ' done' : s.ids.length + (s.ids.length === 1 ? ' question' : ' questions'))),
        e('span', {className:'pill ti-prem'}, e('span', {'aria-hidden':'true'}, e(LockIcon)), 'Premium'), e('span', {className:'chev', 'aria-hidden':'true'}, '›'));
      return e('button', {key:s.n, className:'li', onClick:function(){ if (n === s.ids.length) props.setView({mode:'set', set:s.n}); else props.start(s.n); }},
        e('span', {className:'grow'}, e('b', null, 'Set ' + s.n), e('span', {className:'small muted'}, n === 0 ? s.ids.length + ' questions' : n < s.ids.length ? n + ' of ' + s.ids.length + ' done. Tap to keep going.' : 'Done. ' + ok + ' of ' + s.ids.length + ' right. Tap to see the questions.')),
        e('span', {className:'chev', 'aria-hidden':'true'}, '›'));
    })),
    e('p', {className:'note'}, 'All clients are fictional. For study purposes only.'));
}
/* ---------- a Premium case, for someone without Premium ----------
 * Every way in ends here: the list, a replay, a saved step (Back) and a retest (js/app.js checks thinkShut before it shows a case). */
function thinkShut(screen, v){
  if (v.mode === 'locked' || v.mode === 'set') return thinkSets().some(function(s){ return s.n === v.set && s.locked; });
  return screen === 'thinkrun' && !!v.ids && v.ids.some(function(id){ return !thinkFree(id); });
}
var thinkLockSeen = {};   /* counted once each time it is opened, not again when Back returns to it from the plans */
function ThinkLocked(props){
  var wait = typeof PremiumPacks !== 'undefined' && PremiumPacks.waiting();   /* a Premium account whose content is still downloading */
  useEffect(function(){ if (wait || thinkLockSeen[props.run]) return; thinkLockSeen[props.run] = 1; countWhere('think_lock_shown'); }, []);
  return e(React.Fragment, null,
    e('div', {className:'stack page-top ti-band', style:{gap:'8px', paddingTop:'36px'}}, e('span', {className:'eyebrow'}, 'Think it through'), e('h1', null, wait ? 'Almost ready' : 'This case is part of Premium')),
    wait ? e(PremiumPacksNote) : e('button', {className:'btn btn-primary btn-block', onClick:function(){ countWhere('think_unlock_tap'); props.unlock(); }}, 'Unlock all cases'),
    e('button', {className:'link-btn ti-lock-back', onClick:props.back}, wait ? 'Back to Think it through' : 'Back to free cases'));
}
/* A finished set: its questions with how each one went, and a tap plays one again */
function ThinkSet(props){
  var set = thinkSets().filter(function(s){ return s.n === props.view.set; })[0] || thinkSets()[0], latest = thinkLatest(props.data), again = thinkNewest(props.data, true);
  var list = set.ids.map(function(id){ return THINK.filter(function(x){ return x.id === id; })[0]; }).filter(function(x){ return x && latest[x.id]; });
  var right = list.filter(function(x){ return latest[x.id].p === 0; }).length;
  return e(React.Fragment, null,
    e(ThinkBand, {back:function(){ props.setView({mode:'home', set:null}); }, backLabel:'Think it through', eyebrow:'Think it through', title:'Set ' + set.n, sub:'You got ' + right + ' of ' + list.length + '. Tap any question to play it again.'}),
    e('div', {className:'list'}, list.map(function(x, i){
      var ok = latest[x.id].p === 0, r = again[x.id];
      return e('button', {key:x.id, className:'li ti-row', onClick:function(){ props.replay(set.n, x.id); }},
        e('span', {className:'ti-dot' + (ok ? '' : ' gap')}, e(ThinkLine, {name:ok ? 'ok' : 'x'})),
        e('span', {className:'grow'}, e('b', null, (i + 1) + '. ' + x.sys), e('span', {className:'ti-peek muted'}, Q_BY_THINK(x.id).q),
          e('span', {className:'small ti-how' + (ok ? '' : ' gap')}, (ok ? 'Right' : 'Missed') + (r ? r.p === 0 ? '. Right when you played it again.' : '. Missed when you played it again.' : ''))),
        e('span', {className:'chev', 'aria-hidden':'true'}, '›'));
    })),
    e('p', {className:'note'}, 'Playing a question again is just for practice. Your first result stays.'));
}
function ThinkDone(props){
  var latest = thinkLatest(props.data), set = thinkSets().filter(function(s){ return s.n === props.view.set; })[0] || thinkSets()[0];
  var spot = thinkSpot(set, props.data), rows = THINK.filter(function(x){ return spot.done.indexOf(x.id) !== -1; }).map(function(x){ return {x:x, r:latest[x.id]}; });
  var whole = !spot.left.length, right = rows.filter(function(y){ return y.r.p === 0; }).length, found = 0, keys = 0, count = {};
  rows.forEach(function(y){
    if (y.r.c.length) y.x.clues.forEach(function(c, i){ if (c[1] === 'key') { keys++; if (y.r.c.indexOf(i) !== -1) found++; } });
    if (y.r.p) { var t = y.x.miss[y.r.p][0]; count[t] = (count[t] || 0) + 1; }
  });
  var skills = Object.keys(count).filter(function(k){ return k !== 'fact'; }).sort(function(a, b){ return count[b] - count[a]; }), top = skills[0], next = thinkNextSet(props.data), pat = thinkPattern(props.data);
  return e(React.Fragment, null,
    e(ThinkBand, {back:function(){ props.setView({mode:'home', set:null}); }, backLabel:'Think it through', eyebrow:'Set ' + set.n, title:whole ? 'Nice work. Set done.' : 'Nice work so far.', sub:whole ? 'You got ' + right + ' of ' + rows.length + '. Here’s what your thinking shows.' : 'You’ve used today’s free questions. The rest of this set will be here tomorrow.'}),
    e('section', {className:'panel'},
      keys ? e('p', null, 'You found ', e('b', null, found + ' of ' + keys + ' key clues'), '.') : null,
      top ? e(React.Fragment, null, e('h2', null, 'Practice next: ' + THINK_SKILLS[top].n.toLowerCase()), e('p', null, THINK_SKILLS[top].tip), pat ? null : e(ThinkRetestBtn, {data:props.data, skill:top, retest:props.retest, ghost:true, label:'Try it in a new body system'})) :
        e('p', null, count.fact ? 'You have a fact or two to learn from this set. Once you know them, those choices get easier.' : rows.length && right === rows.length ? 'Every answer was right. Keep using these steps.' : 'Keep going. Each question builds the habit.')),
    pat ? e(ThinkPatternCard, {data:props.data, retest:props.retest}) : null,
    e('section', {className:'panel'}, e('h2', null, rows.length === 1 ? 'Your question' : 'Your ' + rows.length + ' questions'),
      e('ul', {className:'ti-recap'}, rows.map(function(y){
        var ok = y.r.p === 0;
        return e('li', {key:y.x.id}, e('span', {className:'ti-dot' + (ok ? '' : ' gap')}, e(ThinkLine, {name:ok ? 'ok' : 'rule'})),
          e('span', {className:'ti-tx'}, e('b', null, y.x.sys), e('span', {className:'small muted'}, ok ? 'Right' : THINK_SKILLS[y.x.miss[y.r.p][0]].err)));
      }))),
    next && whole ? e('button', {className:'btn btn-primary btn-block', onClick:function(){ props.start(next.n); }}, 'Start set ' + next.n) : e('button', {className:'btn btn-primary btn-block', onClick:function(){ props.go('practise'); }}, 'Back to Practice'),
    next && whole ? e('button', {className:'btn btn-ghost btn-block', onClick:function(){ props.go('practise'); }}, 'Back to Practice') : null);
}

/* ---------- one set: 5 questions ---------- */
/* Anonymous counts (js/tally.js): a case opened, and its answer locked in. A case opened again before it is answered (Quit, then back)
 * counts as started only once each time the app is opened. */
var thinkOpened = {};
function thinkCount(what, id){
  if (what === 'start' && thinkOpened[id]) return;
  thinkOpened[id] = what === 'start';
  countWhere('think_case_' + what);
}
function ThinkRun(props){
  var list = props.list;
  var s1 = useState(0); var idx = s1[0], setIdx = s1[1];
  useEffect(function(){   /* the app's tab bar steps aside, so the one button is always in reach of a thumb */
    document.documentElement.classList.add('ti-on');
    return function(){ document.documentElement.classList.remove('ti-on'); };
  }, []);
  function next(){ if (idx + 1 >= list.length || !props.canGoOn()) props.onFinish(); else setIdx(idx + 1); }
  return e(ThinkQuestion, {key:list[idx].id, x:list[idx], n:props.offset + idx + 1, of:props.total, last:idx + 1 >= list.length, onExit:props.onExit, onAnswer:props.onAnswer, next:next, replay:props.replay, retest:props.retest, seen:!!(props.seen && props.seen[list[idx].id])});
}
var THINK_SURE = ['Guessing', 'Unsure', 'Sure'];
var THINK_SURE_LINE = {
  wrong:['You were guessing, and that’s fine while you’re learning.', 'You weren’t sure. That doubt was useful. Go back to the clues when you feel it.', 'You felt sure, so this is a good one to fix now.'],
  right:['You were guessing, so read the map below to make it stick.', 'You weren’t sure, but you got it right. The map below shows why.', 'You were sure, and you were right.']
};
function ThinkQuestion(props){
  var x = props.x, q = Q_BY_THINK(x.id), parts = useMemo(function(){ return thinkParts(x); }, [x.id]);
  var order = useMemo(function(){ return shuffle([0, 1, 2, 3]); }, [x.id]);
  var a = useState('clues'); var step = a[0], setStep = a[1];
  var b = useState([]); var tapped = b[0], setTapped = b[1];
  var c = useState(null); var rule = c[0], setRule = c[1];
  var d = useState(-1); var pick = d[0], setPick = d[1];
  var f = useState(-1); var first = f[0], setFirst = f[1];
  var g = useState([]); var off = g[0], setOff = g[1];
  var h = useState(null); var sure = h[0], setSure = h[1];
  var m = useState(''); var msg = m[0], setMsg = m[1];
  var started = useRef(false), locked = useRef(false);
  useEffect(function(){ if (!props.replay) thinkCount('start', x.id); }, []);
  useLayoutEffect(function(){   /* each step starts at the top, and screen readers hear its heading */
    try { window.scrollTo(0, 0); } catch (err) {}
    if (started.current) { var el = document.getElementById('ti-h'); if (el) el.focus({preventScroll:true}); }
    started.current = true;
  }, [step]);
  var now = useRef([]);   /* the clues picked so far, so two very quick taps both count */
  function tap(i){
    var cur = now.current, on = cur.indexOf(i) !== -1;
    if (!on && cur.length >= 3) { setMsg('3 is the most. Tap one again to let it go.'); return; }
    now.current = on ? cur.filter(function(k){ return k !== i; }) : cur.concat([i]);
    setTapped(now.current); setMsg('');
  }
  function choose(i){ setPick(i); if (first === -1) setFirst(i); setOff(off.filter(function(k){ return k !== i; })); }
  function cross(i){ if (off.indexOf(i) !== -1) setOff(off.filter(function(k){ return k !== i; })); else { setOff(off.concat([i])); if (pick === i) setPick(-1); } }
  function lock(){
    if (locked.current || pick === -1 || sure === null) return;
    locked.current = true;
    var at = Date.now();
    if (!props.replay) thinkCount('finish', x.id);
    props.onAnswer(q, {id:'ti-' + at.toString(36) + Math.random().toString(36).slice(2, 5), q:x.id, t:q.topic, at:at, c:tapped, r:rule, f:first, p:pick, s:sure, o:off});
    setStep('answer');
  }
  var stepN = {clues:1, rule:2, choose:3, answer:4}[step];
  var stem = e('p', {className:'stem ti-stem' + (step === 'clues' ? ' tap' : '')}, parts.segs.map(function(s, k){
    if (typeof s === 'string') return s;
    var on = tapped.indexOf(s.i) !== -1, kind = x.clues[s.i][1];
    if (step === 'clues') {
      var clue = e('button', {key:k, className:'ti-clue', 'aria-pressed':on, onClick:function(){ tap(s.i); }, style:s.pre || s.post ? {maxWidth:'calc(100% - ' + (s.pre.length + s.post.length) * .62 + 'em)'} : null}, s.t);
      return s.pre || s.post ? e('span', {key:k, className:'ti-glue'}, s.pre, clue, s.post) : clue;
    }
    function put(m){ return e(React.Fragment, {key:k}, s.pre, m, s.post); }
    if (step !== 'answer') return put(on ? e('mark', {className:'ti-mark hit'}, s.t) : s.t);
    if (kind === 'key') return put(e('mark', {className:'ti-mark ' + (on ? 'hit' : 'miss')}, s.t, on ? null : e('span', {className:'sr-only'}, ' (a key clue to notice)')));
    return put(on ? e('mark', {className:'ti-mark extra'}, s.t) : s.t);
  }));
  var names = ['Clues', 'Rule', 'Answer'], ids = ['clues', 'rule', 'choose'];
  var head = function(extra){ return e('div', {className:'q-top'},
    e('div', {className:'row between'}, e(BackBtn, {onClick:props.onExit, label:'Quit'}),
      step === 'answer' ? e('span', {className:'row'}, e(StarBtn, {type:'question', id:q.id}), e(ReportLink, {kind:'question', id:q.id, title:'Think it through: ' + q.q.slice(0, 100)})) : e('span', {className:'small muted num'}, props.retest && props.of === 1 ? 'Retest' : (props.replay ? 'Replay: question ' : props.retest ? 'Case ' : 'Question ') + props.n + ' of ' + props.of)),
    e('div', {className:'progress-line'}, e('i', {style:{width:[0, 12, 40, 68, 100][stepN] + '%'}})),
    step === 'answer' ? null : e('ol', {className:'ti-steps'}, names.map(function(t, i){
      var cls = i + 1 < stepN ? 'done' : i + 1 === stepN ? 'now' : '';
      return e('li', {key:t, className:cls, 'aria-current':cls === 'now' ? 'step' : null}, cls === 'done' ? e('button', {onClick:function(){ setStep(ids[i]); }, 'aria-label':'Back to ' + t}, t) : e('span', null, t));
    })),
    props.seen && step === 'clues' ? e('p', {className:'small ti-seen'}, 'You’ve seen this one before. See how you think it through now.') : null,
    stem, step === 'answer' ? null : step === 'choose' ? e('p', {className:'ti-ask'}, parts.ask) :
      /* on the Clues and Rule steps the case's question is faded, so it doesn't read as a second instruction; it is bold again on the Answer step */
      e('p', {className:'ti-ask later'}, e('span', {className:'ti-later'}, 'You’ll answer this at the end.'), ' ', e('span', {className:'ti-ask-q'}, parts.ask)), extra || null); };
  function title(t, s){ return e('div', {className:'ti-sub'}, e('h2', {id:'ti-h', tabIndex:-1}, t), s ? e('p', {className:'muted'}, s) : null); }
  var skip = e('button', {className:'link-btn ti-skip', onClick:function(){ setStep('choose'); }}, 'Skip to the choices');

  if (step === 'clues') return e(React.Fragment, null, head(), title('What puts this client at risk?', 'Tap 2 or 3 clues.'),
    e('div', {className:'ti-dock'},
      e('div', {className:'ti-say', role:'status'}, e('b', null, msg || (tapped.length ? tapped.length + (tapped.length === 1 ? ' clue picked' : ' clues picked') : 'No clues picked yet')),
        e('span', {className:'ti-dots', 'aria-hidden':'true'}, [0, 1, 2].map(function(i){ return e('i', {key:i, className:i < tapped.length ? 'on' : ''}); }))),
      e('button', {className:'btn btn-primary btn-main', disabled:tapped.length < 2, onClick:function(){ setStep('rule'); }}, 'Next: pick the rule'), skip));

  if (step === 'rule') return e(React.Fragment, null, head(), title('Which rule comes first here?', 'Pick the one that fits best. If another one works too, we’ll tell you.'),
    e('div', {className:'ti-rules', role:'group', 'aria-labelledby':'ti-h'}, Object.keys(THINK_RULES).map(function(k){
      var r = THINK_RULES[k];
      return e('button', {key:k, className:'ti-rule' + (k === 'check' ? ' wide' : ''), 'aria-pressed':rule === k, onClick:function(){ setRule(k); }}, e(ThinkRuleIcon, {rule:k}), e('span', {className:'ti-tx'}, e('b', null, r.n), e('span', {className:'small muted'}, r.s)));
    })),
    e('div', {className:'ti-dock'}, e('button', {className:'btn btn-primary btn-main', disabled:!rule, onClick:function(){ setStep('choose'); }}, 'Show the choices'), rule ? null : skip));

  if (step === 'choose') return e(React.Fragment, null, head(), title('Cross out what’s unsafe, then pick', 'Tap the ✕ to cross a choice out. Tap it again to bring it back.'),
    e('div', {className:'ti-opts'}, order.map(function(i, k){
      var on = pick === i, out = off.indexOf(i) !== -1, L = 'ABCD'[k];
      return e('div', {key:i, className:'ti-opt' + (on ? ' on' : out ? ' off' : '')},
        e('button', {className:'ti-pick', 'aria-pressed':on, onClick:function(){ choose(i); }}, e('span', {className:'letter'}, L), e('span', null, q.o[i][0], out ? e('span', {className:'sr-only'}, ' (crossed out)') : null)),
        e('button', {className:'ti-x', 'aria-pressed':out, 'aria-label':(out ? 'Bring back ' : 'Cross out ') + L, onClick:function(){ cross(i); }}, e(ThinkLine, {name:out ? 'undo' : 'x'})));
    })),
    e('div', {className:'ti-dock'},
      pick === -1 ? e('p', {className:'muted'}, 'Pick a choice to go on.') : e(React.Fragment, null, e('b', {id:'ti-sure'}, 'How sure are you?'),
        e('div', {className:'ti-conf', role:'group', 'aria-labelledby':'ti-sure'}, [2, 1, 0].map(function(v){
          return e('button', {key:v, 'aria-pressed':sure === v, onClick:function(){ setSure(v); }}, e('span', {className:'ti-bars', 'aria-hidden':'true'}, [0, 1, 2].map(function(z){ return e('i', {key:z, className:z <= v ? 'on' : ''}); })), THINK_SURE[v]);
        }))),
      e('button', {className:'btn btn-primary btn-main', disabled:pick === -1 || sure === null, onClick:lock}, 'Lock it in')));

  return e(ThinkAnswer, {x:x, q:q, head:head, order:order, tapped:tapped, rule:rule, pick:pick, first:first, sure:sure, last:props.last, next:props.next, replay:props.replay, retest:props.retest, seen:props.seen});
}

/* ---------- after the answer ---------- */
function ThinkAnswer(props){
  var x = props.x, q = props.q, pick = props.pick, right = pick === 0, miss = right ? null : x.miss[pick], tag = miss ? miss[0] : null, taps = props.tapped, rule = props.rule;
  var keys = [], extra = [];
  x.clues.forEach(function(c, i){ if (c[1] === 'key') keys.push(i); else if (taps.indexOf(i) !== -1) extra.push(i); });
  var missed = keys.filter(function(i){ return taps.indexOf(i) === -1; }), hit = keys.length - missed.length;
  var ruleOk = rule === x.rule || !!(rule && x.also[rule]), ruleLine = !rule || rule === x.rule ? x.why : x.also[rule] || x.rno;
  function why(i, cls){ return e('p', {key:i, className:'small ' + cls}, e('b', null, thinkCap(x.clues[i][0]) + ': '), x.clues[i][2]); }
  var legend = e('div', {className:'ti-legend'}, hit ? e('span', null, e('i'), 'Key clue you found') : null, missed.length ? e('span', null, e('i', {className:'m'}), 'Key clue to notice') : null);
  function node(icon, name, text, state){ return e('div', {className:'ti-node ' + state}, e('span', {className:'ti-dot' + (state === 'gap' ? ' gap' : state === 'skip' ? ' skip' : '')}, e(ThinkLine, {name:state === 'ok' ? 'ok' : icon})), e('b', null, name), e('span', null, text)); }
  return e(React.Fragment, null,
    props.head(e(React.Fragment, null, legend, missed.map(function(i){ return why(i, 'ti-why-miss'); }), extra.map(function(i){ return why(i, ''); }))),
    e('section', {className:'panel ti-fix'},
      e('h2', {id:'ti-h', tabIndex:-1}, right ? 'That’s the one' : 'Not this one yet. Here’s why.'),
      right ? e('p', {className:'ti-best'}, e(ThinkLine, {name:'ok'}), e('span', null, q.o[0][0])) : e(React.Fragment, null,
        e('p', {className:'ti-chose'}, e('span', {className:'muted'}, 'You picked: '), q.o[pick][0]),
        e('div', {className:'ti-line'}, e('p', null, e('b', null, 'Why it made sense. '), miss[2])),
        e('div', {className:'ti-line go'}, e('p', null, e('b', null, 'What comes first. '), miss[3])),
        e('p', {className:'ti-best'}, e(ThinkLine, {name:'ok'}), e('span', null, e('b', null, 'Best answer: '), q.o[0][0]))),
      !right && props.first === 0 ? e('p', {className:'ti-status dn'}, 'You had the right answer first, then switched. Change an answer only when you find a clue you missed.') : null,
      right ? e('p', null, THINK_SURE_LINE.right[props.sure]) : null),
    e('section', {className:'panel', 'aria-labelledby':'ti-path-h'}, e('h2', {id:'ti-path-h'}, 'Your thinking, step by step'),
      e('div', {className:'ti-path'},
        node('clue', 'Clues', taps.length ? hit + ' of ' + keys.length + ' found' : 'Skipped', !taps.length ? 'skip' : missed.length ? 'gap' : 'ok'),
        node('rule', 'Rule', !rule ? 'Skipped' : ruleOk ? THINK_RULES[rule].n : 'Look again', !rule ? 'skip' : ruleOk ? 'ok' : 'gap'),
        node('pick', 'Answer', right ? 'Right' : THINK_SKILLS[tag].err, right ? 'ok' : 'gap')),
      e('p', null, ruleLine),
      right ? null : tag === 'fact' ? e('p', null, e('b', null, 'This one is a fact to learn. '), 'Once you know it, the choice gets easier. ' + (props.replay || props.seen ? '' : 'It’s in your Learning pile now.')) :
        e('p', null, e('b', null, 'Skill to practice: ' + THINK_SKILLS[tag].n + '. '), THINK_SURE_LINE.wrong[props.sure])),
    e('section', {className:'panel', 'aria-labelledby':'ti-map-h'}, e('h2', {id:'ti-map-h'}, 'Reasoning map'), e(ThinkMap, {map:x.map})),
    e(ThinkCard, {x:x, pick:pick}),
    e('details', {className:'panel ti-fold'}, e('summary', null, 'Why not the other choices?', e(ThinkLine, {name:'down'})),
      e('div', {className:'ti-in'}, props.order.filter(function(i){ return i; }).map(function(i){ return e('p', {key:i}, i === pick ? e('span', {className:'ti-mine'}, 'Your pick') : null, e('b', null, q.o[i][0]), e('br'), i === pick ? 'See “Why your answer wasn’t safe” below.' : thinkCap(x.miss[i][3].replace(/^But /, ''))); }))),
    right ? null : e(ThinkSafe, {x:x, q:q, pick:pick, rule:rule, missed:missed, skipped:!taps.length}),
    e('button', {className:'btn btn-primary btn-block', onClick:props.next}, props.replay ? 'Back to ' + props.replay : props.last && props.retest ? 'See how it went' : props.last ? 'See how this set went' : 'Next question'));
}
/* After a wrong answer, right above "Next question": what would go wrong with the student's own pick, then the same four steps every time. */
function ThinkSafe(props){
  var x = props.x, s = x.safe, missed = props.missed;
  /* a key clue the student missed (the most important one, if that was missed); if they found them all, the one that matters most */
  var top = x.clues[!missed.length || missed.indexOf(s.top) !== -1 ? s.top : missed[0]];
  /* the student picked another rule that was accepted: say so here too, with the same reason the rule line above gave */
  var mine = props.rule && props.rule !== x.rule ? x.also[props.rule] : null, okToo = mine ? (/^That works too\. /.test(mine) ? (props.rule === 'maslow' ? ' also fit here. ' : ' works too here. ') : ' is a fair pick here too. ') + mine.replace(/^That(?: works too|’s fair)\. /, '') : '';
  function step(n, t, body){ return e('li', {key:n}, e('span', {className:'ti-num', 'aria-hidden':'true'}, n), e('span', {className:'ti-tx'}, e('b', null, t), body)); }
  return e('section', {className:'panel ti-safe', 'aria-labelledby':'ti-safe-h'}, e('h2', {id:'ti-safe-h'}, 'Why your answer wasn’t safe'),
    e('p', {className:'ti-chose'}, e('span', {className:'muted'}, 'You picked: '), props.q.o[props.pick][0]),
    e('p', null, s.harm[props.pick]),
    e('h3', null, 'How a nurse thinks it through'),
    e('ol', {className:'ti-think'},
      step(1, missed.length ? props.skipped ? 'A key clue to notice' : 'A key clue you missed' : 'The clue that matters most', e('span', null, e('mark', null, thinkCap(top[0])), ' ', top[2])),
      step(2, 'The rule that comes first: ' + THINK_RULES[x.rule].n, e(React.Fragment, null, e('span', null, x.why.replace(/^(?:[A-Z][a-z ]+ leads?|Check first)\. /, '')), mine ? e('span', {className:'ti-also'}, e('b', null, THINK_RULES[props.rule].n), okToo) : null)),
      step(3, 'What to do instead', e('span', null, x.map.act.replace(/[.]?$/, '.'))),
      step(4, 'Remember for next time', e('span', {className:'ti-tip'}, s.tip))));
}
/* Calls fn once when the element is on screen. Straight away where the browser can't tell, or when Reduce Motion is on. */
function useThinkSeen(ref){
  var calm = useMemo(function(){ try { return typeof IntersectionObserver !== 'function' || !window.matchMedia || window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (err) { return true; } }, []);
  var s = useState(calm); var seen = s[0], setSeen = s[1];
  useEffect(function(){
    if (seen || !ref.current) return;
    var io = new IntersectionObserver(function(l){ if (l.some(function(y){ return y.isIntersecting; })) { setSeen(true); io.disconnect(); } }, {threshold:0.25});
    io.observe(ref.current);
    return function(){ io.disconnect(); };
  }, []);
  return {seen:seen, calm:calm};
}
function ThinkMap(props){
  var m = props.map, ref = useRef(null), v = useThinkSeen(ref);
  var arrow = function(k){ return e('svg', {key:k, className:'ti-arrow', viewBox:'0 0 26 34', 'aria-hidden':'true'}, e('path', {d:'M13 3v27M4 21l9 9 9-9'})); };
  return e('div', {ref:ref, className:'ti-map' + (v.calm ? '' : v.seen ? ' play' : ' wait')},
    e('div', {className:'ti-box c'}, e('span', {className:'k'}, 'The clue'), e('b', null, m.clue)), arrow('a'),
    e('div', {className:'ti-box b'}, e('span', {className:'k'}, 'What’s happening'), e('div', {dangerouslySetInnerHTML:{__html:m.art}}), e('p', null, m.body)), arrow('b'),
    e('div', {className:'ti-box a'}, e('span', {className:'k'}, 'What to do first'), e('b', null, m.act), e('span', null, m.next)));
}
/* The patient card, folded closed until it is tapped. Every scale reads the same way: Safer on the left, Worse on the right. The ring is where the client started. */
var THINK_POS = {now:54, best:12, worse:90};
function ThinkCard(props){
  var x = props.x, c = x.card, right = props.pick === 0, ref = useRef(null), v = useThinkSeen(ref);
  var alt = right ? (['1', '2', '3'].filter(function(k){ return x.miss[k][0] === 'waited'; })[0] || '3') : String(props.pick);
  var s = useState(right ? 'best' : 'worse'); var view = s[0], setView = s[1], bad = view === 'worse';
  var tabs = [['best', right ? 'Your choice' : 'Best choice'], ['worse', right ? (x.miss[alt][0] === 'waited' ? 'If you’d waited' : 'Another choice') : 'Your choice']];
  var to = v.seen ? THINK_POS[view] : THINK_POS.now, from = THINK_POS.now;
  return e('details', {className:'panel ti-fold'}, e('summary', null, 'See what happens next', e(ThinkLine, {name:'down'})), e('div', {ref:ref, className:'ti-in'},
    e('p', {className:'muted'}, c.name + ' · ' + c.where),
    e('div', {className:'ti-seg', role:'group', 'aria-label':'Show what happens with'}, tabs.map(function(t){ return e('button', {key:t[0], 'aria-pressed':view === t[0], onClick:function(){ setView(t[0]); }}, t[1]); })),
    e('p', {className:'ti-quote'}, '“' + (bad ? x.miss[alt][1] : x.short) + '”'),
    e('div', {className:'ti-vitals'}, c.rows.map(function(r){
      return e('div', {key:r[0], className:'ti-vital ' + (bad ? 'dn' : 'up')},
        e('div', {className:'ti-vt'}, e('b', null, r[0]), e('span', {className:'muted'}, 'At first: ' + r[1])),
        e('div', {className:'ti-scale', 'aria-hidden':'true'}, e('span', null, 'Safer'),
          e('div', {className:'ti-track'}, e('u', {style:{left:Math.min(from, to) + '%', width:Math.abs(to - from) + '%'}}), e('s', {style:{left:from + '%'}}), e('i', {style:{left:to + '%'}})),
          e('span', null, 'Worse')),
        e('p', {className:'ti-now'}, e(ThinkLine, {name:bad ? 'right' : 'left'}), e('span', null, (bad ? 'Worse: ' : 'Safer: ') + r[bad ? 3 : 2].charAt(0).toLowerCase() + r[bad ? 3 : 2].slice(1))));
    })),
    e('p', {className:'ti-status' + (bad ? ' dn' : ''), role:'status'}, bad ? c.worse[alt] : c.best),
    e('p', {className:'small muted'}, e('span', {className:'ti-ring', 'aria-hidden':'true'}), ' shows where the client started. This is a made-up example of what can happen.')));
}
