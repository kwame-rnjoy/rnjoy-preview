/* RNJoy Practice NCLEX: the adaptive engine (no screens, no React), so tests/practice-nclex-test.js can run it without a browser.
 * The screens are in js/practice-nclex.js. How it works, and how question difficulty is estimated: PRACTICE-NCLEX-STATUS.md.
 *
 *  - Every question in the exam pool gets an estimated difficulty from 1 (easy) to 5 (hard), worked out from its type, its wording,
 *    its sub-topic and whether it has a deep dive (difficultyOf below).
 *  - The exam starts at level 3 (medium). A right answer moves the next question up a level, a wrong one down a level (to 1–5).
 *  - Ability is estimated after every answer (a simple Rasch model over a grid, with a gentle prior around medium), with how sure
 *    the app is that the student is above the passing line. It stops at 85–150 questions, once it is 95% sure either way.
 *  - Each next question comes from the test plan category furthest below its share, prefers questions the student hasn't seen in
 *    earlier practice exams, and keeps about 30% Next Gen style items. Nothing repeats within an exam, and there's no going back.
 * All of it is plain functions of saved data, so a saved exam can carry on on any device. */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 25000); }, 2000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

var PX = (function(){
  var MIN_Q = 85, MAX_Q = 150, SURE = 0.95;
  var REAL_SECS = 5 * 3600;                 /* Real exam mode: 5 hours, breaks included, like test day */
  var BREAKS = [2 * 3600, 3.5 * 3600];      /* optional breaks offered after about 2 and 3.5 hours */
  var BREAK_MINS = 10;
  var LEVEL_B = {1:-1.6, 2:-0.8, 3:0, 4:0.8, 5:1.6};   /* each difficulty level on the ability scale (logits) */
  var CUT = 0.4;                            /* the passing line: a student here gets about 60% of medium (level 3) questions right */
  var NGN_SHARE = 0.3;                      /* about 3 in 10 questions are Next Gen style (select all, matrix, drop-down, highlight, bowtie) */
  var FRESH_COST = {unseen:0, missed:7, seen:14}, LEVEL_COST = 3, TYPE_COST = 1.5;

  /* The 8 test plan categories. Shares are the official ranges: NCLEX-RN (data/semester.js) and the 2026 NCLEX-PN plan (data/pn.js,
   * RNJOY.PN_MIN_SHARE holds the same low ends). The exam aims at the middle of each range. */
  var CAT_KEY = {'Coordinated Care':'care', 'Pharmacological Therapies':'pharm', 'Safety and Infection Prevention and Control':'safety',
    'Psychosocial Integrity':'psych', 'Reduction of Risk Potential':'rrp', 'Basic Care and Comfort':'basic', 'Physiological Adaptation':'phys',
    'Health Promotion and Maintenance':'hpm'};
  var PLAN = {
    rn:{care:['Management of Care', 15, 21], pharm:['Pharmacological and Parenteral Therapies', 13, 19], phys:['Physiological Adaptation', 11, 17],
      safety:['Safety and Infection Prevention and Control', 10, 16], rrp:['Reduction of Risk Potential', 9, 15], psych:['Psychosocial Integrity', 6, 12],
      hpm:['Health Promotion and Maintenance', 6, 12], basic:['Basic Care and Comfort', 6, 12]},
    pn:{care:['Coordinated Care', 18, 24], pharm:['Pharmacological Therapies', 10, 16], safety:['Safety and Infection Prevention and Control', 10, 16],
      psych:['Psychosocial Integrity', 9, 15], rrp:['Reduction of Risk Potential', 9, 15], basic:['Basic Care and Comfort', 7, 13],
      phys:['Physiological Adaptation', 7, 13], hpm:['Health Promotion and Maintenance', 6, 12]}
  };
  function cats(prog){ return Object.keys(PLAN[prog]); }
  function catName(prog, c){ return PLAN[prog][c] ? PLAN[prog][c][0] : c; }
  function target(prog, c){ var p = PLAN[prog][c]; return (p[1] + p[2]) / 2 / 100; }

  /* ---------- estimated difficulty (1–5) ---------- */
  var HARD_TOPICS = {}, BASIC_TOPICS = {};
  'ccshock ccresp cccard cctrauma cxcrisis cxcardmet cxmulti ekg labs phcv phneuro phonc phblood phendo mshem msrenal msneuro endo pdcardhem'.split(' ').forEach(function(t){ HARD_TOPICS[t] = 1; });
  'fdbasic fdcomf fdmob fdskin fdsense fdvital asbasic nulife pdmile pdgrowth infect grchange fdcomm'.split(' ').forEach(function(t){ BASIC_TOPICS[t] = 1; });
  var TYPE_RAW = {multi:1, matrix:1, dropdown:0.5, highlight:0.5, bowtie:1.5};
  var PRIORITY = /\b(first|priority|prioriti[sz]e|most important|most urgent|immediate(ly)?|highest|best (response|action|explains|indicates)|most appropriate|most concerning|of greatest concern|most likely|needs? to be seen|requires? follow-up|report to the (provider|RN|charge))\b/i;
  var NEGATIVE = /\b(further (teaching|education|instruction)|needs? (more|additional) teaching|need for (more )?teaching|contraindicated|except|avoid|incorrect|not appropriate|least|would question|should question|unsafe)\b/i;
  var RECALL = /\b(normal (range|value|level)|is (called|known as|defined as)|stands for|definition of|which (term|word)|what is the (name|normal|usual)|the purpose of|is the function of|the medical term)\b/i;
  function optText(q){ return (q.o || []).map(function(o){ return o[0] || ''; }); }
  function rawDifficulty(q){
    var t = q.q || '', r = TYPE_RAW[q.type] || 0;
    if (PRIORITY.test(t)) r += 1;          /* prioritizing and "best/first" questions ask for clinical judgment */
    if (NEGATIVE.test(t)) r += 0.5;        /* negatively worded stems ("needs more teaching") are easier to misread */
    if (RECALL.test(t)) r -= 1;            /* straight recall of a fact or definition */
    if (t.length > 220) r += 0.5; else if (t.length < 90) r -= 0.5;   /* long scenarios carry more cues to weigh */
    if (HARD_TOPICS[q.topic]) r += 0.5; if (BASIC_TOPICS[q.topic]) r -= 0.5;
    if (q.dive) r += 0.5;                  /* linked to a deep dive: the app's list of hardest topics */
    var opts = optText(q);
    if (opts.length && opts.join('').length / opts.length > 70) r += 0.5;   /* long, similar-length options */
    if (q.type === 'multi' && (q.opts || []).filter(function(o){ return o[1] === true; }).length >= 4) r += 0.5;
    return r;
  }
  function hash(s){ var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  var LEVEL_SHARE = [0.15, 0.40, 0.70, 0.90, 1];   /* cumulative: 15% level 1, 25% level 2, 30% level 3, 20% level 4, 10% level 5 */
  var levelMap = null;
  /* Levels are given by rank across the whole bank (RN and PN together), so a question has the same level for every student. */
  function levels(all){
    if (levelMap) return levelMap;
    var list = all.filter(function(q){ return categoryOf(q); }).map(function(q){ return {id:q.id, r:rawDifficulty(q), h:hash(String(q.id))}; });
    list.sort(function(a, b){ return a.r - b.r || a.h - b.h; });
    levelMap = {};
    list.forEach(function(x, i){ var f = (i + 0.5) / list.length, lv = 1; while (f > LEVEL_SHARE[lv - 1]) lv++; levelMap[x.id] = lv; });
    return levelMap;
  }
  function categoryOf(q){ var name = (typeof RNJOY !== 'undefined' && RNJOY.PN_TOPIC_CATEGORY || {})[q.topic]; return name ? CAT_KEY[name] : null; }
  function isNgn(q){ return !!q.type; }

  /* The exam pool for a program: every question mapped to a test plan category (A&P, pathophysiology, research and the NCLEX review
   * sub-topics support every category and aren't in the test plan, so they're left out). RN students: no LPN/LVN-role items.
   * PN students: no RN-only items (data/pn.js). all = the full bank (RNJOY.QUESTIONS), rnOnly = {id:true}. */
  var poolCache = {};
  function pool(prog, all, rnOnly){
    if (poolCache[prog]) return poolCache[prog];
    var lv = levels(all), out = [];
    all.forEach(function(q){
      var c = categoryOf(q); if (!c) return;
      if (prog === 'pn' ? rnOnly[q.id] : q.pnOnly) return;
      out.push({id:q.id, c:c, lv:lv[q.id], ngn:isNgn(q)});
    });
    return (poolCache[prog] = out);
  }

  /* ---------- ability estimate ---------- */
  var GRID = []; for (var g = -4; g <= 4.0001; g += 0.1) GRID.push(Math.round(g * 10) / 10);
  var PRIOR_SD = 1.5;
  /* items: [{lv, s}] where s is the credit 0–1 (Next Gen items give partial credit). Returns the estimate, its spread and
   * how sure the app is that the student is above the passing line. */
  function estimate(items){
    var lp = GRID.map(function(t){ return -t * t / (2 * PRIOR_SD * PRIOR_SD); });
    items.forEach(function(it){
      var b = LEVEL_B[it.lv] || 0, s = Math.max(0, Math.min(1, it.s));
      for (var i = 0; i < GRID.length; i++) { var p = 1 / (1 + Math.exp(-(GRID[i] - b))); lp[i] += s * Math.log(p) + (1 - s) * Math.log(1 - p); }
    });
    var mx = Math.max.apply(null, lp), w = lp.map(function(v){ return Math.exp(v - mx); }), tot = w.reduce(function(a, b){ return a + b; }, 0);
    var mean = 0, above = 0;
    for (var i = 0; i < GRID.length; i++) { mean += GRID[i] * w[i] / tot; if (GRID[i] > CUT) above += w[i] / tot; else if (GRID[i] === CUT) above += w[i] / tot / 2; }
    var v = 0; for (var j = 0; j < GRID.length; j++) v += (GRID[j] - mean) * (GRID[j] - mean) * w[j] / tot;
    return {theta:Math.round(mean * 100) / 100, se:Math.round(Math.sqrt(v) * 100) / 100, pAbove:above};
  }
  /* Stop after this answer? 'sure' (95% sure either way, 85+ questions), 'max' (150), or null to keep going. */
  function stopReason(items){
    var n = items.length;
    if (n >= MAX_Q) return 'max';
    if (n < MIN_Q) return null;
    var est = estimate(items);
    return est.pAbove >= SURE || est.pAbove <= 1 - SURE ? 'sure' : null;
  }
  /* The result band. Never pass or fail, and never "ready": Strong result (saved as 'ready'), Mixed result (saved as 'borderline') or Keep practicing. */
  function band(items, why){
    var est = estimate(items);
    if (items.length < MIN_Q) return 'keep';   /* ended or timed out before 85: not enough for an estimate */
    if (est.pAbove >= SURE) return 'ready';
    if (est.pAbove <= 1 - SURE) return 'keep';
    return 'borderline';
  }

  /* ---------- picking the next question ---------- */
  function rng(seed){ var s = seed >>> 0; return function(){ s = (s + 0x6D2B79F5) >>> 0; var t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  /* The level for the next question: start at 3, up one after a right answer (full credit, or at least half on Next Gen), down one after a wrong one. */
  function nextLevel(items){
    var lv = 3;
    items.forEach(function(it){ lv = Math.max(1, Math.min(5, (it.lv || 3) + (it.s >= 0.5 ? 1 : -1))); });
    return items.length ? lv : 3;
  }
  /* history = {seen:{id:true}, missed:{id:true}} from earlier practice exams (see history below). */
  function pick(run, poolList, history){
    var items = run.items, used = {}, count = {}, n = items.length, ngnN = 0;
    items.forEach(function(it){ used[it.id] = 1; count[it.c] = (count[it.c] || 0) + 1; if (it.ngn) ngnN++; });
    if (run.cur) used[run.cur.id] = 1;
    var byCat = {};
    poolList.forEach(function(x){ if (!used[x.id]) (byCat[x.c] = byCat[x.c] || []).push(x); });
    var cs = cats(run.prog).filter(function(c){ return byCat[c] && byCat[c].length; });
    if (!cs.length) return null;
    /* the category furthest below its share (ties: the bigger category) */
    var c = cs.sort(function(a, b){ return (target(run.prog, b) * (n + 1) - (count[b] || 0)) - (target(run.prog, a) * (n + 1) - (count[a] || 0)) || target(run.prog, b) - target(run.prog, a); })[0];
    var lv = nextLevel(items), wantNgn = ngnN + 1 <= NGN_SHARE * (n + 1) + 1e-9, r = rng((run.seed || 1) + n * 7919), seen = history.seen || {}, missed = history.missed || {};
    var best = null, bestCost = Infinity;
    byCat[c].forEach(function(x){
      var cost = (seen[x.id] ? (missed[x.id] ? FRESH_COST.missed : FRESH_COST.seen) : FRESH_COST.unseen) + LEVEL_COST * Math.abs(x.lv - lv) + (x.ngn !== wantNgn ? TYPE_COST : 0) + r() * 0.5;
      if (cost < bestCost) { bestCost = cost; best = x; }
    });
    return {id:best.id, c:best.c, lv:best.lv, ngn:best.ngn, at:Date.now()};
  }

  /* What the student has seen in earlier practice exams (and the one in progress), synced with their progress.
   * A question counts as missed if the last time it came up they didn't get full credit. */
  function history(exams, run){
    var seen = {}, missed = {};
    (exams || []).slice().sort(function(a, b){ return (a.start || 0) - (b.start || 0); }).forEach(function(x){
      (x.items || []).forEach(function(p){ seen[p[0]] = 1; if (p[1] < 1) missed[p[0]] = 1; else delete missed[p[0]]; });
    });
    if (run) (run.items || []).forEach(function(it){ seen[it.id] = 1; if (it.s < 1) missed[it.id] = 1; else delete missed[it.id]; });
    return {seen:seen, missed:missed};
  }

  /* ---------- a run (the exam in progress) ---------- */
  function newRun(prog, mode, now, seed){
    return {id:'px' + now.toString(36), v:1, prog:prog === 'pn' ? 'pn' : 'rn', mode:mode === 'real' ? 'real' : 'study', seed:seed >>> 0, start:now,
      endsAt:mode === 'real' ? now + REAL_SECS * 1000 : null, secs:0, items:[], cur:null, breaks:[]};
  }
  /* Record an answer (s = credit 0–1, a = the answer, kept only when it wasn't fully right, for the review). Study mode counts
   * the time on each question, up to 10 minutes, so time away doesn't count. */
  function answer(run, s, a, now){
    var cur = run.cur, it = {id:cur.id, c:cur.c, lv:cur.lv, s:Math.round(s * 1000) / 1000, t:Math.min(600, Math.max(0, Math.round((now - (cur.at || now)) / 1000)))};
    if (cur.ngn) it.ngn = true;
    if (s < 1 && a) it.a = a;
    var secs = run.secs + (run.mode === 'study' ? Math.min(600, Math.max(0, Math.round((now - (cur.at || now)) / 1000))) : 0);
    return Object.assign({}, run, {items:run.items.concat([it]), cur:null, secs:secs});
  }
  function timeLeft(run, now){ return run.mode === 'real' ? Math.max(0, Math.round((run.endsAt - now) / 1000)) : null; }
  function timeUsed(run, now){ return run.mode === 'real' ? Math.min(REAL_SECS, Math.round(((run.end || now) - run.start) / 1000)) : run.secs; }
  /* Real exam mode: the optional break due now (0 or 1), or -1. */
  function breakDue(run, now){
    if (run.mode !== 'real') return -1;
    var el = (now - run.start) / 1000;
    for (var i = 0; i < BREAKS.length; i++) if (el >= BREAKS[i] && (run.breaks || []).indexOf(i) === -1) return i;
    return -1;
  }
  /* The saved attempt (Me's progress over time and the results screen). Only the missed answers are kept in full, for the review. */
  function finish(run, why, now){
    var items = run.items, est = estimate(items), byCat = {};
    items.forEach(function(it){ var b = byCat[it.c] = byCat[it.c] || {n:0, got:0}; b.n++; b.got = Math.round((b.got + it.s) * 1000) / 1000; });
    var miss = {}; items.forEach(function(it){ if (it.s < 1 && it.a) miss[it.id] = it.a; });
    var last = items.slice(-20), reached = last.length ? Math.round(last.reduce(function(t, it){ return t + it.lv; }, 0) / last.length * 10) / 10 : 0;
    return {id:run.id, prog:run.prog, mode:run.mode, start:run.start, end:now, secs:timeUsed(Object.assign({}, run, {end:now}), now), n:items.length,
      band:band(items, why), why:why, theta:est.theta, se:est.se, reached:reached, cats:byCat, seed:run.seed,
      items:items.map(function(it){ return typeof it.t === 'number' ? [it.id, it.s, it.lv, it.t] : [it.id, it.s, it.lv]; }), miss:miss};
  }

  /* ---------- the coaching report (saved with each attempt as rec.report) ----------
   * Built from the attempt and the app's existing content (contentIndex). The words are added by the screens (js/practice-nclex.js);
   * the report itself keeps only ids and numbers, so a past report always opens the same way.
   *  - focus: the 3 weakest test plan categories (same order as the results breakdown), with the sub-topics missed most,
   *    links to existing flashcards, Explain It topics, Topic Tracks, audio lessons and deep dives, and the missed question ids.
   *  - patterns: up to 3, only when the answers clearly show them. Question levels differ, so each group is compared with what
   *    the student's own ability estimate predicts at those levels (a gap of 15–25 points or more, with enough questions).
   *  - plan: 7 days of about 20–30 minutes, from the focus areas, the missed questions and the strongest pattern. */
  var PRI_RE = /\b(first|priority|prioriti[sz]e|most urgent|immediate(ly)?|see first|attend to first)\b/i;
  var CALC_RE = /\b(calculate|how many (mL|milliliters|tablets|capsules|units|mg|mcg|drops)|mL\/(h|hr|hour)|gtt\/min|drops per minute|mL per hour)\b/i;
  var COACH_TYPES = ['multi', 'matrix', 'bowtie', 'dropdown', 'highlight'];
  /* An index of the existing content by test plan category, built once from RNJOY (the full lists, not a student's view). */
  function contentIndex(R){
    var qById = {}; (R.QUESTIONS || []).forEach(function(q){ qById[q.id] = q; });
    function majority(ids){
      var n = {}, best = null;
      (ids || []).forEach(function(id){ var q = qById[id], c = q ? categoryOf(q) : null; if (c) n[c] = (n[c] || 0) + 1; });
      Object.keys(n).forEach(function(c){ if (!best || n[c] > n[best]) best = c; });
      return best;
    }
    var cards = {}; (R.CARDS || []).forEach(function(c){ cards[c.deck] = (cards[c.deck] || 0) + 1; });
    return {
      q:function(id){ return qById[id] || null; },
      cards:cards,
      eli5:(R.ELI5 || []).map(function(t){ return {id:t.id, c:majority(t.questions), qs:t.questions || []}; }).filter(function(x){ return x.c; }),
      tracks:(R.TRACKS || []).map(function(t){ return {id:t.id, c:majority(t.final), qs:t.final || []}; }).filter(function(x){ return x.c; }),
      lessons:(R.AUDIO_LESSONS || []).map(function(L){ return {id:L.id, topic:L.deck, c:categoryOf({topic:L.deck})}; }).filter(function(x){ return x.c; }),
      dives:(R.DEEP_DIVES || []).map(function(d){ return {id:d.id, topic:d.deck, c:categoryOf({topic:d.deck}), qs:d.questions || []}; }).filter(function(x){ return x.c; }),
      tips:R.Q_TIPS || {}, showHow:R.SHOW_HOW || {}
    };
  }
  function isPriorityQ(q, idx){ var t = idx.tips[q.id]; return (t && (t[0] === 'priority' || t[0] === 'first')) || PRI_RE.test(q.q || ''); }
  function isCalcQ(q, idx){ return !!idx.showHow[q.id] || CALC_RE.test(q.q || ''); }
  function median(a){ var b = a.slice().sort(function(x, y){ return x - y; }), m = Math.floor(b.length / 2); return b.length ? (b.length % 2 ? b[m] : (b[m - 1] + b[m]) / 2) : 0; }
  function coach(rec, idx){
    var theta = rec.theta || 0;
    var items = (rec.items || []).map(function(p){ var q = idx.q(p[0]); return q ? {id:p[0], s:p[1], lv:p[2] || 3, t:p[3], q:q, c:categoryOf(q)} : null; }).filter(function(x){ return x && x.c; });
    function expect(it){ return 1 / (1 + Math.exp(-(theta - LEVEL_B[it.lv]))); }
    function gap(list){ return list.length ? list.reduce(function(t, it){ return t + it.s - expect(it); }, 0) / list.length : 0; }
    function pts(list){ return Math.round(list.reduce(function(t, it){ return t + it.s; }, 0) * 10) / 10; }
    function rawPct(list){ return list.length ? Math.round(100 * pts(list) / list.length) : 0; }
    var missedIds = {}; items.forEach(function(it){ if (it.s < 1) missedIds[it.id] = 1; });
    function touches(qs){ return (qs || []).some(function(id){ return missedIds[id]; }); }

    /* 1. focus areas: weakest first, like the breakdown */
    var focus = cats(rec.prog).map(function(c){ var v = (rec.cats || {})[c] || {n:0, got:0}; return {c:c, n:v.n, got:v.got, p:v.n ? Math.round(100 * v.got / v.n) : 0}; })
      .filter(function(x){ return x.n; }).sort(function(a, b){ return a.p - b.p || b.n - a.n; }).slice(0, 3).map(function(f){
        var miss = items.filter(function(it){ return it.c === f.c && it.s < 1; }), w = {};
        miss.forEach(function(it){ w[it.q.topic] = (w[it.q.topic] || 0) + 1 - it.s; });
        var topics = Object.keys(w).sort(function(a, b){ return w[b] - w[a] || (a < b ? -1 : 1); });
        function prefer(list){ var mine = list.filter(function(x){ return x.c === f.c; }); return (mine.filter(function(x){ return touches(x.qs) || topics.indexOf(x.topic) !== -1; })[0] || mine[0] || null); }
        var links = [];
        topics.filter(function(t){ return idx.cards[t]; }).slice(0, 2).forEach(function(t){ links.push({k:'cards', topic:t}); });
        var el = prefer(idx.eli5), tr = prefer(idx.tracks), le = prefer(idx.lessons);
        var dv = idx.dives.filter(function(x){ return x.c === f.c && (touches(x.qs) || topics.indexOf(x.topic) !== -1); })[0];
        if (el) links.push({k:'eli5', id:el.id}); if (tr) links.push({k:'track', id:tr.id}); if (le) links.push({k:'lesson', id:le.id}); if (dv) links.push({k:'dive', id:dv.id});
        return {c:f.c, n:f.n, got:f.got, p:f.p, topics:topics.slice(0, 3), links:links, redo:miss.map(function(it){ return it.id; }).slice(0, 15)};
      });

    /* 2. patterns, strongest first, only when clear */
    var pats = [];
    var pri = items.filter(function(it){ return isPriorityQ(it.q, idx); }), notPri = items.filter(function(it){ return !isPriorityQ(it.q, idx); });
    if (pri.length >= 8 && gap(pri) <= -0.15 && gap(pri) <= gap(notPri) - 0.1) pats.push({k:'priority', n:pri.length, got:pts(pri), w:-gap(pri)});
    var worstType = null;
    COACH_TYPES.forEach(function(t){
      var list = items.filter(function(it){ return it.q.type === t; });
      if (list.length >= 5 && gap(list) <= -0.2 && (!worstType || gap(list) < worstType.g)) worstType = {k:'type', type:t, n:list.length, got:pts(list), g:gap(list), w:-gap(list)};
    });
    if (worstType) { delete worstType.g; pats.push(worstType); }
    var calc = items.filter(function(it){ return isCalcQ(it.q, idx); });
    if (calc.length >= 3 && calc.filter(function(it){ return it.s < 1; }).length >= 2 && gap(calc) <= -0.25) pats.push({k:'calc', n:calc.length, got:pts(calc), w:-gap(calc)});
    if (items.length >= 60) {
      var third = Math.floor(items.length / 3), first = items.slice(0, third), last = items.slice(-third);
      function avgLv(list){ return Math.round(list.reduce(function(t, it){ return t + it.lv; }, 0) / list.length * 10) / 10; }
      /* compared with what the question levels predict, since the levels drop after misses */
      if (gap(last) <= gap(first) - 0.25) pats.push({k:'late', a:rawPct(first), b:rawPct(last), la:avgLv(first), lb:avgLv(last), w:gap(first) - gap(last)});
      var tf = first.filter(function(it){ return typeof it.t === 'number'; }).map(function(it){ return it.t; }), tl = last.filter(function(it){ return typeof it.t === 'number'; }).map(function(it){ return it.t; });
      if (tf.length >= third * 0.8 && tl.length >= third * 0.8) {
        var ma = median(tf), mb = median(tl);
        if (ma > 0 && mb >= ma * 1.5 && mb - ma >= 20) pats.push({k:'slow', a:Math.round(ma), b:Math.round(mb), w:Math.min(0.5, (mb - ma) / ma / 2)});
      }
    }
    pats.sort(function(a, b){ return b.w - a.w; });
    pats = pats.slice(0, 3).map(function(p){ var o = Object.assign({}, p); o.w = Math.round(p.w * 100) / 100; return o; });

    /* 3. the 7-day plan: about 20–30 minutes a day */
    function learn(f){   /* one short "understand it" item for a focus area */
      var l = f.links.filter(function(x){ return x.k === 'eli5'; })[0] || f.links.filter(function(x){ return x.k === 'lesson'; })[0] || f.links.filter(function(x){ return x.k === 'track'; })[0];
      return l ? Object.assign({min:l.k === 'eli5' ? 5 : l.k === 'lesson' ? 8 : 15}, l) : null;
    }
    function areaDay(f){
      var out = [], card = f.links.filter(function(x){ return x.k === 'cards'; })[0];
      if (card) out.push({k:'cards', topic:card.topic, min:10});
      if (f.redo.length >= 3) out.push({k:'redo', c:f.c, ids:f.redo.slice(0, 12), min:Math.min(15, Math.ceil(f.redo.slice(0, 12).length * 1.25))});
      else out.push({k:'quiz', cs:[f.c], n:10, min:12});
      var m = out.reduce(function(t, x){ return t + x.min; }, 0), l = learn(f);
      if (m < 20 && l) out.push(l);
      if (out.reduce(function(t, x){ return t + x.min; }, 0) < 20) out.push({k:'quiz', cs:[f.c], n:8, min:10});
      return out;
    }
    var fc = focus.map(function(f){ return f.c; }), plan = [];
    focus.forEach(function(f){ plan.push(areaDay(f)); });
    while (plan.length < 3) plan.push([{k:'quiz', cs:fc.length ? fc : cats(rec.prog), n:20, min:25}]);
    var p0 = pats[0];
    if (p0 && p0.k === 'priority') plan.push([{k:'guide', min:5}, {k:'strat', id:'priority', n:10, min:12}, {k:'strat', id:'first', n:8, min:10}]);
    else if (p0 && p0.k === 'type') plan.push([{k:'guide', min:5}, {k:'strat', id:p0.type === 'multi' ? 'sata' : 'cues', n:15, min:18}]);
    else if (p0 && p0.k === 'calc') plan.push([{k:'doselessons', min:15}, {k:'dose', min:10}]);
    else if (p0 && (p0.k === 'late' || p0.k === 'slow')) plan.push([{k:'timed', cs:fc, n:20, min:30}]);
    else plan.push([{k:'guide', min:5}, {k:'quiz', cs:fc, n:15, min:18}]);   /* no clear pattern: test-taking strategy and a mixed quiz */
    plan.push([learn(focus[0] || {links:[]}), {k:'quiz', cs:fc.slice(0, 1), n:15, min:18}].filter(Boolean));
    plan.push([learn(focus[1] || {links:[]}), learn(focus[2] || {links:[]}), {k:'quiz', cs:fc.slice(1, 3).length ? fc.slice(1, 3) : fc, n:12, min:15}].filter(Boolean));
    plan.push([{k:'quiz', cs:fc, n:20, min:25}, {k:'next', min:0}]);
    return {v:1, focus:focus, patterns:pats, plan:roundPlan(plan)};
  }
  /* Each day of the plan comes to exactly 20, 25 or 30 minutes (the nearest), by changing how many questions (about 1.2 minutes each,
   * 1.5 when timed) or flashcards (about 2 a minute) one item has. Questions are adjusted first; a "redo your missed questions" item
   * keeps its questions. Safe to run again on a plan that's already rounded (saved reports are rounded when they're opened). */
  var Q_MIN = {quiz:1.2, strat:1.2, timed:1.5};
  function roundPlan(plan){
    return (plan || []).map(function(day){
      day = day.map(function(x){ var o = Object.assign({}, x); if (o.k === 'cards' && !o.n) o.n = (o.min || 10) * 2; return o; });
      var total = day.reduce(function(t, x){ return t + (x.min || 0); }, 0);
      var want = Math.max(20, Math.min(30, Math.round(total / 5) * 5)), diff = want - total;
      if (!diff) return day;
      var adj = day.filter(function(x){ return Q_MIN[x.k]; }).concat(day.filter(function(x){ return x.k === 'cards'; }))
        .filter(function(x){ return x.min + diff >= 3; })[0];
      if (!adj) return day;
      adj.min += diff;
      if (Q_MIN[adj.k]) adj.n = Math.max(3, Math.round(adj.min / Q_MIN[adj.k]));
      else adj.n = adj.min * 2;
      return day;
    });
  }

  /* ---------- saved data: cleaning, merging, the free limit ---------- */
  function isObj(v){ return !!v && typeof v === 'object' && !Array.isArray(v); }
  function cleanRun(r){
    if (!isObj(r) || typeof r.id !== 'string' || !PLAN[r.prog] || (r.mode !== 'study' && r.mode !== 'real') || !Array.isArray(r.items) || typeof r.start !== 'number') return null;
    var items = r.items.filter(function(it){ return isObj(it) && (typeof it.id === 'string' || typeof it.id === 'number') && typeof it.s === 'number' && PLAN[r.prog][it.c] && LEVEL_B[it.lv] != null; });
    var cur = isObj(r.cur) && (typeof r.cur.id === 'string' || typeof r.cur.id === 'number') && PLAN[r.prog][r.cur.c] && LEVEL_B[r.cur.lv] != null ? r.cur : null;
    return Object.assign({}, r, {items:items.slice(0, MAX_Q), cur:cur, secs:typeof r.secs === 'number' ? r.secs : 0, seed:typeof r.seed === 'number' ? r.seed : 1,
      breaks:Array.isArray(r.breaks) ? r.breaks.filter(function(b){ return b === 0 || b === 1; }) : [], breakUntil:typeof r.breakUntil === 'number' ? r.breakUntil : null, endsAt:r.mode === 'real' && typeof r.endsAt === 'number' ? r.endsAt : r.mode === 'real' ? r.start + REAL_SECS * 1000 : null});
  }
  function cleanExams(list){
    if (!Array.isArray(list)) return [];
    return list.filter(function(x){ return isObj(x) && typeof x.id === 'string' && /^(ready|borderline|keep)$/.test(x.band) && PLAN[x.prog] && Array.isArray(x.items); })
      .sort(function(a, b){ return (b.start || 0) - (a.start || 0); }).slice(0, 100);
  }
  /* Two devices' exams in progress (sync): a finished exam is never reopened; the same exam keeps the copy with more answers;
   * two different exams keep the one started last. */
  function mergeRun(a, b, exams, aNewer){
    var done = {}; (exams || []).forEach(function(x){ if (x && x.id) done[x.id] = 1; });
    a = a && !done[a.id] ? a : null; b = b && !done[b.id] ? b : null;
    if (!a || !b) return a || b || null;
    if (a.id === b.id) { var na = (a.items || []).length, nb = (b.items || []).length; return na !== nb ? (na > nb ? a : b) : (aNewer ? a : b); }
    return (a.start || 0) >= (b.start || 0) ? a : b;
  }
  var FREE_EXAMS = 1;
  /* How many new practice exams can be started (Free: 1 in all, counting one in progress; Premium: no limit). */
  function attemptsLeft(d, premium, limit){
    if (premium) return Infinity;
    /* finished exams are counted from d.pxDone too, which no reset clears, so resetting the history doesn't give a new free exam */
    var done = Math.max(((d && d.pxExams) || []).length, Object.keys((d && d.pxDone) || {}).length);
    return Math.max(0, (typeof limit === 'number' ? limit : FREE_EXAMS) - done - (d && d.pxRun ? 1 : 0));
  }

  return {MIN_Q:MIN_Q, MAX_Q:MAX_Q, SURE:SURE, CUT:CUT, REAL_SECS:REAL_SECS, BREAKS:BREAKS, BREAK_MINS:BREAK_MINS, LEVEL_B:LEVEL_B, NGN_SHARE:NGN_SHARE, PLAN:PLAN, FREE_EXAMS:FREE_EXAMS,
    cats:cats, catName:catName, target:target, rawDifficulty:rawDifficulty, levels:levels, categoryOf:categoryOf, pool:pool,
    estimate:estimate, stopReason:stopReason, contentIndex:contentIndex, coach:coach, roundPlan:roundPlan, isPriorityQ:isPriorityQ, isCalcQ:isCalcQ, band:band, nextLevel:nextLevel, pick:pick, history:history,
    newRun:newRun, answer:answer, timeLeft:timeLeft, timeUsed:timeUsed, breakDue:breakDue, finish:finish,
    cleanRun:cleanRun, cleanExams:cleanExams, mergeRun:mergeRun, attemptsLeft:attemptsLeft,
    _reset:function(){ levelMap = null; poolCache = {}; }};
})();
