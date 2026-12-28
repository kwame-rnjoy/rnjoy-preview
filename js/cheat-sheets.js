/* RNJoy Prep: Cheat Sheets and the Nursing School Survival Guide (both in Study).
 * Cheat sheets: one-page summaries built only from facts already checked in the app (data/cheat-sheets.js names the source of
 * every box), plus Drug Endings Made Simple: several pages, free for everyone (free:true), shown first under "Free for everyone". "Download PDF" opens the sheet in its own light-only print page (cheat.html) and the browser's print screen
 * (Save as PDF), so it works offline with no server and no extra library. Free plan: every Foundations sheet, every free:true sheet, plus the first sheet in
 * each other course (FREE.cheatPerCourse and cheatFree() in js/plan.js); Premium: all of them.
 * Survival Guide: short guides for nursing school life (data/survival.js), free for everyone. */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26000); }, 1000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

var CHEAT_SHEETS = RNJOY.CHEAT_SHEETS || [];
var SURVIVAL = RNJOY.SURVIVAL_GUIDES || [];
var CS_FREE_COUNT = CHEAT_SHEETS.filter(function(s){ return !!FREE_SETS.cheat[s.id]; }).length;
var CS_OPEN_TO_ALL = CHEAT_SHEETS.filter(function(s){ return s.free; });   /* free for everyone, listed first (Drug Endings Made Simple) */
/* "Free for everyone" at the top: the 7 free sheets on the landing page (index.html), in the same order, so a student sent here
   from TikTok finds the sheet they saw. The 5 that belong to a course stay in their course section too. Any other free:true
   sheet comes after them. Only sheets the Free plan opens are listed. */
var CS_FEATURED = ['cs-labs', 'cs-abg', 'cs-endings', 'cs-words', 'cs-vitals', 'cs-priority', 'cs-heartfailure'].map(function(id){
  return CHEAT_SHEETS.filter(function(s){ return s.id === id; })[0];
}).filter(function(s){ return s && (s.free || FREE_SETS.cheat[s.id]); });
CS_OPEN_TO_ALL.forEach(function(s){ if (CS_FEATURED.indexOf(s) === -1) CS_FEATURED.push(s); });
/* "Normal Lab Values, ABGs Step by Step, … and Who Comes First? Prioritization": the Free for everyone list, in words */
function csFreeNames(){
  var t = CS_FEATURED.map(function(s){ return s.title; });
  return t.length > 1 ? t.slice(0, -1).join(', ') + ' and ' + t[t.length - 1] : t.join('');
}
PREMIUM_FEATURES.cheatAll = {name:'Every cheat sheet', what:'All ' + CHEAT_SHEETS.length + ' printable cheat sheets, each one ready to download as a PDF.'};
REPORT_KIND.cheat = 'Cheat sheet';
REPORT_KIND.guide = 'Survival Guide';

/* The sheet's HTML (cheatSheetHTML) is in js/cheat-render.js, shared with the print page cheat.html. */

/* ---------- "Test yourself on this" (CHEAT_QUIZ in js/cheat-render.js) ----------
 * The questions for one sheet's set: its topics, plus questions from any topic whose wording matches. startQuiz('sheet', [key])
 * in js/app.js draws 10 from it, with the Free plan's usual rules (free questions only, the 20-a-day limit). QUESTIONS is the
 * student's own list (LPN / PN students don't get RN-only questions). */
function sheetQuizPool(key){
  var z = cheatQuizByKey(key);
  return z ? QUESTIONS.filter(function(q){ return hasText(q) && cheatQuizMatch(z, q); }) : [];   /* hasText: ?try10 can start before the other questions' wording is in */
}
/* Free plan: the set's free questions, plus its on-topic top-up questions (free inside this set only). */
function sheetQuizFree(key, q){ return questionFree(q) || cheatQuizTopUp(cheatQuizByKey(key), q); }
function sheetQuizLabel(key){ var z = cheatQuizByKey(key); return z ? 'Test yourself: ' + z.label : 'Test yourself'; }
/* The sheet's "Try 10 free questions" link, inside the sheet HTML: in the app it starts the set right here. */
function cheatTryClick(ev, startQuiz){
  var a = ev.target && ev.target.closest && ev.target.closest('[data-sheet-quiz]');
  if (!a) return;
  ev.preventDefault();
  if (typeof rnjoyCount === 'function') rnjoyCount('sheet_quiz_tap');
  startQuiz('sheet', [a.getAttribute('data-sheet-quiz')], null, 10);
}

/* ---------- Download PDF ----------
 * Opens the sheet in its own light-only print page (cheat.html), which opens the print screen by itself. That page loads
 * none of the app's styles or dark theme, so the PDF is light even when Android Chrome's dark mode darkens the app.
 * The app has already checked the plan: it passes the sheet id in sessionStorage so cheat.html also opens Premium sheets.
 * (Printing straight from the app still works too: body.cheat-open makes the print styles show only the sheet.) */
function cheatPrint(s){
  if (window.rnjoyAppHere) { rnjoyAppHere.noPdf(); return; }   /* TikTok and other apps' browsers can't open the print page or save a PDF (js/inapp.js) */
  try { sessionStorage.setItem('rnjoy.cheatPrint', s.id); sessionStorage.setItem('rnjoy.cheatPrintSheet', JSON.stringify(s)); } catch (err) {}   /* the whole sheet: on the protected site the print page has only free sheets */
  location.href = 'cheat.html?id=' + encodeURIComponent(s.id);
}
/* Coming back from cheat.html: reopen the same sheet (once, and only within 30 minutes). */
function cheatBackId(){
  try {
    var b = JSON.parse(sessionStorage.getItem('rnjoy.cheatBack') || 'null');
    sessionStorage.removeItem('rnjoy.cheatBack');
    return b && b.id && Date.now() - b.t < 30 * 60 * 1000 ? b.id : null;
  } catch (err) { return null; }
}
function useCheatOpen(s){
  useEffect(function(){
    if (!s) return;
    var oldTitle = document.title;
    document.title = 'RNJoy Prep - ' + s.title;
    document.body.classList.add('cheat-open');
    return function(){ document.body.classList.remove('cheat-open'); document.title = oldTitle; };
  }, [s && s.id]);
}

/* ---------- Read aloud for the long free sheets (Drug Endings, Medical Words) ----------
 * The same voice, speed and Play / Pause / Stop controls as Explain It (js/eli5.js useEli5Reader, Eli5Voice). It starts only when
 * the student turns it on, reads the sheet top to bottom, and stops when the student leaves the sheet. */
function cheatSayPart(p){ return String(p).replace(/\/o\b/g, 'o').replace(/\/e\b/g, 'e').replace(/\s*\/\s*/g, ', ').replace(/-/g, '').replace(/\s{2,}/g, ' ').trim(); }
function cheatSegments(s){
  var out = [], k = 0;
  function add(text){ e5Sentences(text).forEach(function(x){ out.push({pid:'p' + k, text:x}); }); k++; }
  add(s.title + '.'); add(s.top);
  s.groups.forEach(function(g){
    add(g.h + '.');
    g.items.forEach(function(it){
      if (s.kind === 'words') add(cheatSayPart(it.p) + '. ' + {end:'Ending', pre:'Prefix', root:'Root'}[it.t] + '. Means: ' + it.m + '. Example: ' + it.w + ', ' + it.wm + '.' + (it.n ? ' Nursing: ' + it.n : ''));
      else add('Ending ' + cheatSayPart(it.end) + '. ' + it.cls + '. Examples: ' + it.ex + '. ' + it.does + ' ' + it.checks.join(' ') + (it.note ? ' Watch out: ' + it.note : ''));
    });
    if (g.note) add('Breaks the pattern: ' + g.note);
  });
  if (s.watch && s.watch.length) {
    add(s.kind === 'words' ? 'Watch out: look-alikes.' : 'Watch out: drugs that break the rule.');
    s.watch.forEach(function(w){ add(cheatSayPart(w.name) + '. Looks like: ' + w.looks + ' Really: ' + w.really + ' Nursing check: ' + w.check); });
  }
  add('How NCLEX tests it. ' + s.nclex); add(s.bottom);
  return out;
}
function CheatReadAloud(props){
  var segs = React.useMemo(function(){ return cheatSegments(props.sheet); }, [props.sheet.id]);
  var reader = useEli5Reader(segs);
  var vo = useState(false); var on = vo[0], setOn = vo[1];
  if (typeof audioSupported !== 'function' || !audioSupported()) return null;
  return e(Eli5Voice, {on:on, reader:reader, onToggle:function(){ var x = !on; setOn(x); if (x) reader.play(0); else reader.stop(); }});
}

/* ---------- Study: the ways in ---------- */
function CheatTile(props){
  return e('button', {className:'arcade-entry', onClick:props.onClick},
    e(Icon3, {name:'cheat-sheets'}),
    e('span', {className:'grow-text'}, e('b', null, 'Cheat Sheets', ' ', lockMark(!isPremium())),
      e('span', {className:'small muted'}, CHEAT_SHEETS.length + ' printable PDF summaries' + (isPremium() ? '' : ' · ' + CS_FREE_COUNT + ' free'))),
    e('span', {className:'chev', 'aria-hidden':'true'}, '›'));
}
function SurvivalTile(props){
  return e('button', {className:'arcade-entry', onClick:props.onClick},
    e(Icon3, {name:'survival-guide'}),
    e('span', {className:'grow-text'}, e('b', null, 'Nursing School Survival Guide'),
      e('span', {className:'small muted'}, SURVIVAL.length + ' practical guides · Free')),
    e('span', {className:'chev', 'aria-hidden':'true'}, '›'));
}

/* ---------- Study › Cheat Sheets ---------- */
function CheatSheetsScreen(props){
  var ctx = React.useContext(PlanCtx);
  var v = props.view;
  function setV(x){ props.setView(function(o){ return Object.assign({}, o, x); }); }
  var ps = useState(''); var msg = ps[0], setMsg = ps[1];
  useEffect(function(){ window.scrollTo(0, 0); setMsg(''); }, [v.open]);
  function locked(){ ctx.showLocked('cheatAll', 'cheats', 'This cheat sheet is Premium', 'On the Free plan you get ' + CS_FREE_COUNT + ' cheat sheets, including ' + csFreeNames() + ', plus every Foundations sheet and the first sheet in each other course. Premium unlocks all ' + CHEAT_SHEETS.length + '.'); }
  var courses = COURSES.filter(function(c){ return CHEAT_SHEETS.some(function(s){ return s.course === c.id && !s.free; }); });
  if (typeof semSort === 'function') courses = semSort(courses, function(c){ return c.id; });   /* Pick your semester: the student's courses first */
  var s = v.open && CHEAT_SHEETS.filter(function(x){ return x.id === v.open; })[0];
  useCheatOpen(s && cheatFree(s.id) ? s : null);
  /* the sheet's diagrams (js/cheat-visuals.js) draw in once as they scroll into view */
  useEffect(function(){ if (s && typeof cheatVisWatch === 'function') cheatVisWatch(document.querySelector('.cs-body')); }, [s && s.id]);
  if (s) {
    if (!cheatFree(s.id)) { setTimeout(locked, 0); return null; }
    /* the sheet's header goes in the dark band at the top of the screen, like the tabs; the rest follows under Download PDF.
       Both parts are .cs-screen, so printing from the app still shows the whole sheet. */
    var html = cheatSheetWithTry(s), cut = html.indexOf('</header>') + 9, open = html.slice(0, html.indexOf('>') + 1);
    return e(React.Fragment, null,
      e('div', {className:'page-top cs-band'},
        e(BackBtn, {onClick:function(){ setV({open:null}); }, label:'Cheat Sheets'}),
        e('div', {className:'cs-screen', dangerouslySetInnerHTML:{__html:html.slice(0, cut) + '</article>'}})),
      e('div', {className:'cs-actions'},
        e('button', {className:'btn btn-primary btn-block', onClick:function(){
          cheatPrint(s);
        }}, '⤓ Download PDF'),
        e('p', {className:'small muted', style:{margin:0}}, 'Opens a print-ready page and your device’s print screen. Choose “Save as PDF” (on iPhone, tap Share, then Save to Files). US Letter or A4, always light.'),
        msg ? e('p', {className:'small', role:'status', style:{margin:0}}, msg) : null),
      s.kind === 'endings' || s.kind === 'words' ? e(CheatReadAloud, {key:s.id, sheet:s}) : null,
      e('div', {className:'cs-screen cs-body', onClick:function(ev){ cheatTryClick(ev, props.startQuiz); }, dangerouslySetInnerHTML:{__html:open + html.slice(cut)}}),
      e(TopicFig, {key:'fig-' + s.id, kind:'s', id:s.id, noTake:true}),   /* on the screen only: the PDF keeps its own See it page */
      e(ReportLink, {kind:'cheat', id:s.id, title:s.title}));
  }
  return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ props.go(v.back || 'learn'); }, label:v.back === 'studyplan' ? 'Study plan' : 'Study'}),
    e(Heading, {eyebrow:'Study', title:'Cheat Sheets', sub:CHEAT_SHEETS.length + ' printable summaries of key topics for nursing exams and the NCLEX. Read them here, or download a clean PDF to print or keep on your phone.'}),
    /* free for everyone, first on the list (students coming from the TikTok drug-endings videos find it at once) */
    CS_FEATURED.length ? e('section', {className:'stack', style:{gap:'8px'}},
      e('h2', null, 'Free for everyone'),
      e('div', {className:'list cs-featured'}, CS_FEATURED.map(function(x){
        return e('button', {key:x.id, className:'li', onClick:function(){ setV({open:x.id}); }},
          e('span', {className:'grow'}, e('b', null, x.title, e('span', {className:'cs-free-tag'}, 'Free')), e('span', {className:'small muted'}, x.sub)),
          e('span', {className:'chev', 'aria-hidden':'true'}, '›'));
      }))) : null,
    isPremium() ? null : e('p', {className:'small muted lock-note'}, e(LockIcon), ' Free plan: ' + CS_FREE_COUNT + ' cheat sheets, including every Foundations sheet and the first sheet in each course. Premium unlocks all ' + CHEAT_SHEETS.length + '.'),
    courses.map(function(c){
      return e('section', {key:c.id, className:'stack', style:{gap:'8px'}},
        e('h2', null, c.name),
        e('div', {className:'list'}, CHEAT_SHEETS.filter(function(x){ return x.course === c.id && !x.free; }).map(function(x){
          var free = cheatFree(x.id);
          return e('button', {key:x.id, className:'li', onClick:function(){ if (free) setV({open:x.id}); else locked(); }, 'aria-label':x.title + (free ? '' : ', Premium')},
            e('span', {className:'grow'}, e('b', null, x.title, ' ', lockMark(!free)), e('span', {className:'small muted'}, x.sub)),
            e('span', {className:'chev', 'aria-hidden':'true'}, '›'));
        })));
    }),
    e('p', {className:'note'}, 'Every fact on these sheets matches content in the app. Every item is fact-checked against current US nursing references. Guidelines change, so always follow your school’s teaching and your facility’s policies.'));
}

/* ---------- Study › Nursing School Survival Guide ---------- */
function SurvivalScreen(props){
  var v = props.view;
  function setV(x){ props.setView(function(o){ return Object.assign({}, o, x); }); }
  useEffect(function(){ window.scrollTo(0, 0); }, [v.open]);
  var g = v.open && SURVIVAL.filter(function(x){ return x.id === v.open; })[0];
  if (g) {
    var i = SURVIVAL.indexOf(g), next = SURVIVAL[i + 1];
    return e(React.Fragment, null,
      e(BackBtn, {onClick:function(){ setV({open:null}); }, label:'Survival Guide'}),
      e(Heading, {eyebrow:'Survival Guide · ' + (i + 1) + ' of ' + SURVIVAL.length, title:g.title}),
      e('div', {className:'cs-actions'},
        e('button', {className:'btn btn-ghost btn-block', onClick:function(){ if (window.rnjoyAppHere) { rnjoyAppHere.noPdf(); return; } location.href = 'cheat.html?id=' + encodeURIComponent(g.id); }}, '⤓ Download PDF'),
        e('p', {className:'small muted', style:{margin:0}}, 'Opens a print-ready page and your device’s print screen. Choose “Save as PDF”. Always light, US Letter or A4.')),
      e('p', {className:'sg-intro'}, g.intro),
      g.parts.map(function(p){
        return e('section', {key:p.h, className:'panel stack sg-part'},
          e('h2', {style:{margin:0}}, p.h),
          p.list ? e('ul', {className:'debrief'}, p.list.map(function(t, j){ return e('li', {key:'l' + j}, t); })) : e('p', {style:{margin:0}}, p.p));
      }),
      g.nclex ? e('div', {className:'strat-tip', role:'note'}, e('span', {className:'eyebrow'}, 'How this shows up on the NCLEX'), e('p', null, g.nclex)) : null,
      g.tip ? e('div', {className:'panel stack sg-tip'},
        e('p', {style:{margin:0}}, e('b', null, 'RNJoy tip: '), g.tip.text),
        e('button', {className:'btn btn-ghost btn-block', onClick:function(){ props.openScreen(g.tip.go); }}, g.tip.label)) : null,
      next ? e('button', {className:'btn btn-primary btn-block', onClick:function(){ setV({open:next.id}); }}, 'Next: ' + next.title) : null,
      e(ReportLink, {kind:'guide', id:g.id, title:g.title}));
  }
  return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ props.go(v.back || 'learn'); }, label:'Study'}),
    e(Heading, {eyebrow:'Study · Free', title:'Nursing School Survival Guide', sub:'Short, practical guides for the parts of nursing school nobody teaches you. Each one takes about 3 minutes to read.'}),
    e('div', {className:'list'}, SURVIVAL.map(function(x){
      return e('button', {key:x.id, className:'li', onClick:function(){ setV({open:x.id}); }},
        e('span', {className:'qt-li-ic', 'aria-hidden':'true'}, x.icon),
        e('span', {className:'grow'}, e('b', null, x.title), e('span', {className:'small muted'}, x.blurb)),
        e('span', {className:'chev', 'aria-hidden':'true'}, '›'));
    })),
    e('p', {className:'note'}, 'General study and wellbeing guidance for students. Always follow your school’s own rules and your instructors.'));
}
