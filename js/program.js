/* RNJoy Prep: My Program: all content organized by semester. It reads the student's Pick your semester choice (js/semester.js),
 * the one semester setting in the app: their semester comes first with the courses they ticked, then the other semesters with the
 * usual courses from data/semester.js. Changing it here, on Home or in Me › Settings changes it everywhere. */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 25000); }, 2000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

/* ================= MY PROGRAM ================= */
var CASE_COURSE = RNJOY.CASE_COURSE;   /* content: data/program.js */
var NGN_COURSE = RNJOY.NGN_COURSE;     /* content: data/program.js */

/* One program entry per app course: {id, name, use:[course id]} (the shape the course screens use). */
function progEntry(id){ return {id:id, name:COURSE[id].name, use:[id]}; }
/* The 5 semesters, built from the saved choice: the student's own semester uses the courses they ticked.
 * An LPN / PN program student gets their program as their own block, then the RN semesters for reference. */
function semProgram(choice){
  var s = choice && choice.sem ? choice : null;
  return {semesters:SEM_CHOICES.filter(function(c){ return SEM_NUMBERED.indexOf(c[0]) !== -1 || (c[0] === 'pn' && s && s.sem === 'pn'); }).map(function(c){
    var mine = !!(s && s.sem === c[0]);
    return {id:'s' + c[0], key:c[0], name:semName(c[0]), mine:mine, courses:(mine ? s.courses : semGuess(c[0])).map(progEntry)};
  })};
}
function progTopics(entry){ var t = []; entry.use.forEach(function(id){ t = t.concat(COURSE[id].topics); }); return t; }
function progCards(entry){ var t = progTopics(entry); return CARDS.filter(function(c){ return t.indexOf(c.deck) !== -1; }); }
function progCases(entry){ return CASES.filter(function(c){ return entry.use.indexOf(CASE_COURSE[c.id]) !== -1; }); }
function progNgn(entry){ return NGN_CASES.filter(function(c){ return entry.use.indexOf(NGN_COURSE[c.id]) !== -1; }); }
function progName(s, fallback){ return s && s.trim() ? s : fallback; }
function progUnused(prog){
  var used = {};
  prog.semesters.forEach(function(s){ s.courses.forEach(function(c){ c.use.forEach(function(id){ used[id] = true; }); }); });
  return COURSES.filter(function(c){ return !used[c.id]; });
}

function ProgramEntry(props){
  var entry = props.entry, d = props.data;
  var cards = progCards(entry), m = cards.filter(function(c){ return d.mastered[c.id]; }).length;
  var qn = poolFor(progTopics(entry)).length, cn = progCases(entry).length + progNgn(entry).length;
  var bits = [m + '/' + cards.length + ' cards known', qn + ' questions'];
  if (cn) bits.push(cn + (cn === 1 ? ' case' : ' cases'));
  return e('button', {className:'li', onClick:props.onOpen},
    e('span', {className:'grow'},
      e('span', {className:'row between'}, e('b', null, progName(entry.name, 'Untitled course')), e('span', {className:'chev', 'aria-hidden':'true'}, '›')),
      entry.use.length ? e('span', {className:'small muted num'}, bits.join(' · ')) : e('span', {className:'small muted'}, 'No content linked yet'),
      entry.use.length ? e(Bar, {value:pct(m, cards.length), tone:cards.length && m === cards.length ? 'good' : ''}) : null));
}

function ProgramCourse(props){
  var entry = props.entry, d = props.data;
  var topics = progTopics(entry), cards = progCards(entry), cases = progCases(entry), ngns = progNgn(entry);
  var m = cards.filter(function(c){ return d.mastered[c.id]; }).length;
  var qn = Math.min(10, poolFor(topics).length);
  var best = d.simBest || {}, nbest = d.ngnBest || {};
  return e(React.Fragment, null,
    e(BackBtn, {onClick:props.onBack, label:'My Program'}),
    e(Heading, {eyebrow:'My Program · ' + progName(props.semName, 'Semester'), title:progName(entry.name, 'Untitled course'),
      sub:entry.use.length ? 'Includes: ' + entry.use.map(function(id){ return COURSE[id].name; }).join(', ') : null}),
    !entry.use.length ? e('div', {className:'panel'},
      e('p', null, 'This course isn’t linked to any app content yet.'),
      e('button', {className:'btn btn-primary', onClick:props.onEdit}, 'Edit My Program')) : null,
    entry.use.length ? e('div', {className:'btn-pair'},
      e('button', {className:'btn btn-ghost', disabled:!cards.length, onClick:function(){ props.onCards(null); }}, 'All flashcards (' + cards.length + ')'),
      e('button', {className:'btn btn-primary', disabled:!qn, onClick:function(){ props.startQuiz('program', topics, progName(entry.name, 'My Program')); }}, 'Quiz: ' + qn + ' questions')) : null,
    entry.use.length ? e('div', {className:'stack'},
      e('h2', null, 'Topics'),
      e('p', {className:'small muted num'}, m + ' of ' + cards.length + ' cards known. Tap a topic to study its flashcards.'),
      e('div', {className:'list'}, topics.map(function(t){
        var cs = CARDS.filter(function(c){ return c.deck === t; });
        var dm = cs.filter(function(c){ return d.mastered[c.id]; }).length;
        var st = d.topicStats[t];
        return e('button', {key:t, className:'li', disabled:!cs.length, onClick:function(){ props.onCards(t); }},
          e('span', {className:'grow'},
            e('span', {className:'row between'}, e('b', null, DECK[t].name), e('span', {className:'small muted num'}, dm + '/' + cs.length)),
            e(Bar, {value:pct(dm, cs.length), tone:cs.length && dm === cs.length ? 'good' : ''}),
            st && st.a ? e('span', {className:'small muted num'}, 'Quiz accuracy: ' + pct(st.c, st.a) + '% (' + st.a + ' answered)') : null,
            changesOften(t) ? e(GuideNote, {small:true}) : null));
      }))) : null,
    cases.length ? e('div', {className:'stack'},
      e('h2', null, 'Simulator cases'),
      e('div', {className:'list'}, cases.map(function(c){
        return e('button', {key:c.id, className:'li', onClick:function(){ props.onCase(c.id); }},
          e('span', {className:'grow'},
            e('span', {className:'row between'}, e('b', null, c.title), e('span', {className:'pill'}, c.topic)),
            e('span', {className:'small muted'}, c.patient + ' · ' + c.blurb),
            e('span', {className:'small muted num'}, best[c.id] != null ? 'Best score: ' + best[c.id] + '%' : 'Not tried yet')));
      }))) : null,
    ngns.length ? e('div', {className:'stack'},
      e('h2', null, 'Next Gen NCLEX case studies'),
      e('div', {className:'list'}, ngns.map(function(c){
        return e('button', {key:c.id, className:'li', onClick:function(){ props.onNgn(c.id); }},
          e('span', {className:'grow'},
            e('b', null, c.title),
            e('span', {className:'small muted'}, c.client + ' · ' + c.setting),
            e('span', {className:'small muted num'}, nbest[c.id] != null ? 'Best score: ' + nbest[c.id] + '%' : 'Not tried yet')));
      }))) : null);
}

/* Two-step remove button: the first tap asks, the second removes. */
function ConfirmBtn(props){
  var s = useState(false); var asking = s[0], setAsking = s[1];
  if (!asking) return e('button', {className:'btn btn-ghost btn-sm', onClick:function(){ setAsking(true); }}, props.label);
  return e('span', {className:'prog-confirm'},
    e('span', {className:'small'}, props.question),
    e('button', {className:'btn btn-review btn-sm', onClick:function(){ setAsking(false); props.onYes(); }}, props.yes),
    e('button', {className:'btn btn-ghost btn-sm', onClick:function(){ setAsking(false); }}, 'Cancel'));
}

function MyProgram(props){
  var d = props.data, st = props.view, setSt = props.setView;
  var choice = d.semester && d.semester.sem ? d.semester : null, nclex = !!(choice && (choice.sem === 'nclex' || choice.sem === 'pnclex'));
  var pnx = !!(choice && choice.sem === 'pnclex'), pn = !!(choice && (choice.sem === 'pn' || pnx));
  var prog = semProgram(choice);
  function go(v){ setSt(Object.assign({}, st, v)); try { window.scrollTo(0, 0); } catch (err) {} }
  var entry = st.cid && COURSE[st.cid] ? progEntry(st.cid) : null;
  var toCourse = function(){ go({view:'course'}); };

  if (entry && st.view === 'cards') {
    var cards = st.deck ? CARDS.filter(function(c){ return c.deck === st.deck; }) : progCards(entry);
    return e(Flashcards, {key:'pc-' + (st.deck || 'all') + '-' + st.run, deckId:'program', cards:cards, title:st.deck ? DECK[st.deck].name : entry.name,
      backLabel:entry.name, doneLabel:'Back to ' + entry.name, onExit:toCourse, onGot:props.onGot, onReview:props.onReview, onRate:props.onRate, srs:props.srs});
  }
  if (entry && st.view === 'case' && CASE[st.caseId]) return e(CaseRun, {key:'pcase-' + st.caseId + '-' + st.run, caseId:st.caseId, onDone:props.onCaseDone,
    exitLabel:entry.name, otherLabel:'Back to course', onExit:toCourse, onRestart:function(){ go({run:st.run + 1}); }});
  if (entry && st.view === 'ngn' && NGN[st.ngnId]) return e(NgnRun, {key:'pngn-' + st.ngnId + '-' + st.run, cs:NGN[st.ngnId], onDone:props.onNgnDone, exitLabel:entry.name,
    onExit:toCourse, onRestart:function(){ go({run:st.run + 1}); }});
  if (entry && st.view === 'course') return e(ProgramCourse, {entry:entry, semName:st.semName, data:d, startQuiz:props.startQuiz,
    onBack:function(){ go({view:'home', cid:null}); }, onEdit:function(){ go({view:'home', cid:null}); },
    onCards:function(t){ go({view:'cards', deck:t, run:st.run + 1}); }, onCase:function(id){ go({view:'case', caseId:id, run:st.run + 1}); }, onNgn:function(id){ go({view:'ngn', ngnId:id, run:st.run + 1}); }});

  function semBlock(title, sub, entries, semTitle, key){
    var all = [], seen = {};
    entries.forEach(function(c){ progCards(c).forEach(function(x){ if (!seen[x.id]) { seen[x.id] = true; all.push(x); } }); });
    var m = all.filter(function(c){ return d.mastered[c.id]; }).length;
    return e('div', {key:key, className:'stack prog-semester'},
      e('div', {className:'row between'},
        e('span', null, e('h2', null, title), sub ? e('span', {className:'small muted', style:{display:'block'}}, sub) : null),
        all.length ? e('span', {className:'small muted num'}, pct(m, all.length) + '% of cards known') : null),
      entries.length
        ? e('div', {className:'list'}, entries.map(function(c){
            return e(ProgramEntry, {key:c.id, entry:c, data:d, onOpen:function(){ go({view:'course', cid:c.id, semName:semTitle}); }});
          }))
        : e('p', {className:'small muted'}, 'No courses yet.'));
  }
  var mineSem = prog.semesters.filter(function(s){ return s.mine; })[0];
  var others = prog.semesters.filter(function(s){ return !s.mine; });
  var unused = nclex ? [] : progUnused(prog);
  var skills = [
    ['÷', 'Dosage Math Arcade', 'Dosage calculation practice for every semester', 'arcade'],
    ['📋', 'Next Gen NCLEX Case Studies', 'Clinical judgment practice with full patient charts', 'ngn'],
    ['4', 'Shift Mode and Patients You Follow', 'Prioritize a full shift, or follow patients whose story builds as your choices carry forward', 'simulate'],
    ['✎', 'Document', 'Charting lessons, Chart Detective and SBAR', 'document'],
    ['♡', 'Body Map', 'Conditions, assessments and medicines by body system', 'bodymap'],
    ['☾', 'Night-before rescue', 'A 30-minute session before any exam', 'rescue']
  ];
  return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ props.go('learn'); }, label:'Study'}),
    e(Heading, {eyebrow:'My Program', title:'Your courses by semester', sub:'Everything in RNJoy Prep, organized by semester. Tap a course to study its flashcards, quizzes and cases.'}),
    e('div', {className:'panel'}, e(SemesterSetting, {data:d, onSave:props.onSemester})),
    pn ? e('div', {className:'panel'}, e('p', {className:'small', style:{margin:0}}, 'LPN / PN mode: RN-only questions (like the RN assigning work to an LPN/LVN, charge nurse assignments and nurse manager topics) and the charge nurse simulator case are left out of the counts and quizzes below.'), e(PnScopeNote)) : null,
    nclex ? semBlock(pnx ? 'NCLEX-PN prep' : 'NCLEX-RN prep', pnx ? 'Your plan: every course, in NCLEX-PN test plan order (Coordinated Care first)' : 'Your plan: every course, in NCLEX test plan order',
      semOrder().filter(function(id){ return COURSE[id]; }).map(progEntry), pnx ? 'NCLEX-PN prep' : 'NCLEX-RN prep', 'nclex') : null,
    mineSem ? semBlock(mineSem.name, mineSem.key === 'pn' ? 'Your program: the courses you ticked' : 'Your semester: the courses you ticked', mineSem.courses, mineSem.name, mineSem.id) : null,
    choice ? e(SemLabel, null, pn ? 'RN semesters (for reference)' : nclex ? 'Semesters' : 'Other semesters') : null,
    choice ? e('p', {className:'small muted', style:{margin:0}}, 'These show the usual courses for each semester.') : null,
    others.map(function(s){ return semBlock(s.name, choice ? null : 'The usual courses', s.courses, s.name, s.id); }),
    unused.length ? e('div', {className:'panel'},
      e('h3', null, 'Not in any semester'),
      e('p', {className:'small muted'}, 'Tick these under Change to add them to your semester, or study them from Study and Practice.'),
      e('div', {className:'chips'}, unused.map(function(co){ return e('span', {key:co.id, className:'pill'}, co.name); }))) : null,
    e('div', {className:'stack'},
      e('h2', null, 'Skills for every semester'),
      e('div', {className:'list'}, skills.map(function(k){
        return e('button', {key:k[3], className:'li', onClick:function(){ props.go(k[3]); }},
          e('span', {className:'arcade-icon', 'aria-hidden':'true'}, k[0]),
          e('span', {className:'grow'}, e('b', null, k[1]), e('span', {className:'small muted'}, k[2])),
          e('span', {className:'chev', 'aria-hidden':'true'}, '›'));
      }))),
    e('p', {className:'note'}, 'Your semester is saved in this browser only, along with your progress.'));
}
