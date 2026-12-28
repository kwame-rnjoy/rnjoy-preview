/* RNJoy Prep: Career: Dream Job Planner, interview practice, resume builder, license checklist and new grad tips. */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 25000); }, 2000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

/* ================= CAREER ================= */
var SPECIALTIES = RNJOY.SPECIALTIES;           /* content: data/career.js */
var HOSPITAL_TYPES = RNJOY.HOSPITAL_TYPES;     /* content: data/career.js */
var PLAN_BASE = RNJOY.PLAN_BASE;               /* content: data/career.js */
var PLAN_PHASES = RNJOY.PLAN_PHASES;           /* content: data/career.js */
var STAR_GUIDE = RNJOY.STAR_GUIDE;             /* content: data/career.js */
var INTERVIEW_QS = RNJOY.INTERVIEW_QS;         /* content: data/career.js */
var INTERVIEW_GROUPS = RNJOY.INTERVIEW_GROUPS; /* content: data/career.js */
var LICENCE_CHECKLIST = RNJOY.LICENCE_CHECKLIST; /* content: data/career.js */
var NEWGRAD_TIPS = RNJOY.NEWGRAD_TIPS;         /* content: data/career.js */
var RESUME_EXAMPLE = RNJOY.RESUME_EXAMPLE;     /* content: data/career.js */
var INTERVIEW_ASK = RNJOY.INTERVIEW_ASK, INTERVIEW_ASK_TIPS = RNJOY.INTERVIEW_ASK_TIPS;   /* content: data/career.js */
var INTERVIEW_DAY = RNJOY.INTERVIEW_DAY, THANK_YOU_NOTE = RNJOY.THANK_YOU_NOTE;          /* content: data/career.js */
var PRACTICE_SECS = 120;   /* Practice mode: 2 minutes to answer out loud */

/* Print just one part of the page (the resume, the plan or the clinical prep sheet). Whenever a .print-area is on screen,
 * the print styles (css/styles.css) hide everything else, so nothing is switched on or off around window.print():
 * Android Chrome returns from print() and fires afterprint before the page is captured. */
function printArea(){
  try { window.print(); } catch (err) {}
}
/* Samsung Internet's own dark mode can print these pages dark, whatever the app does. A tip next to each Print button,
 * shown only in Samsung Internet and never printed (no-print). The cheat sheet print page (cheat.html) has the same tip. */
function isSamsungInternet(){ return /SamsungBrowser/i.test(navigator.userAgent || ''); }
function SamsungPrintTip(){
  if (!isSamsungInternet()) return null;
  return e('p', {className:'samsung-tip no-print', role:'note'},
    'Using Samsung Internet? If the printout looks dark, tap the menu (☰), then tap ', e('b', null, 'Light sites'), ', and print again.');
}
/* Try the modern clipboard first; if the browser blocks it (for example on a local file), fall back to the older method. */
function copyText(text){
  if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(text).catch(function(){ return copyFallback(text); });
  return copyFallback(text);
}
function copyFallback(text){
  return new Promise(function(resolve, reject){
    var ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy') ? resolve() : reject(); } catch (err) { reject(err); }
    document.body.removeChild(ta);
  });
}

/* ---------- 1. Dream Job Planner ---------- */
function DreamPlanner(props){
  var c = props.career, plan = c.plan || {}, spec = SPECIALTIES.filter(function(s){ return s.id === plan.spec; })[0], hosp = HOSPITAL_TYPES.filter(function(h){ return h.id === plan.hosp; })[0];
  /* semesters from Pick your semester (js/semester.js); the last plan phase covers the final semesters (4th and 5th) */
  var prog = semProgram(props.data.semester), lastPhase = PLAN_PHASES.filter(function(p){ return p[0] !== 'after'; }).length - 1;
  function phaseSems(i){ return i < lastPhase ? prog.semesters.slice(i, i + 1) : prog.semesters.slice(i); }
  function setPlan(k, v){ var p = Object.assign({}, plan); p[k] = v; props.save({plan:p}); }
  function focusCourses(i){
    if (!spec) return [];
    var out = [];
    phaseSems(i).forEach(function(sem){ sem.courses.forEach(function(e){ if (e.use.some(function(u){ return spec.courses.indexOf(u) !== -1; }) && out.indexOf(e.name) === -1) out.push(e.name); }); });
    return out;
  }
  return e(React.Fragment, null,
    e(BackBtn, {onClick:props.onBack, label:'Career'}),
    e(Heading, {eyebrow:'Career · Dream Job Planner', title:'Plan your path to your dream job', sub:'Pick a specialty and the kind of hospital you’d like to work in. You’ll get a step-by-step plan for each semester and after graduation.'}),
    e(GuideNote),
    e('div', {className:'panel'},
      e('h3', null, '1. Your dream specialty'),
      e('div', {className:'chips'}, SPECIALTIES.map(function(s){ return e('button', {key:s.id, className:'chip', 'aria-pressed':plan.spec === s.id, onClick:function(){ setPlan('spec', s.id); }}, s.name); })),
      spec ? e('p', {className:'small muted'}, spec.blurb) : null),
    e('div', {className:'panel'},
      e('h3', null, '2. Type of hospital or setting'),
      e('div', {className:'chips'}, HOSPITAL_TYPES.map(function(h){ return e('button', {key:h.id, className:'chip', 'aria-pressed':plan.hosp === h.id, onClick:function(){ setPlan('hosp', h.id); }}, h.name); })),
      hosp ? e('p', {className:'small muted'}, hosp.blurb) : null),
    !spec || !hosp ? e('p', {className:'muted'}, 'Choose both to see your plan.') : e('div', {className:'stack print-area plan-print'},
      e('div', {className:'row between'},
        e('h2', null, 'Your plan: ' + spec.name + ', ' + hosp.name.toLowerCase()),
        e('button', {className:'btn btn-ghost btn-sm no-print', onClick:printArea}, 'Print plan')),
      e(SamsungPrintTip),
      e('div', {className:'panel'},
        e('span', {className:'eyebrow'}, 'Certifications to plan for'),
        e('div', {className:'chips'}, spec.certs.map(function(x){ return e('span', {key:x, className:'pill'}, x); }))),
      PLAN_PHASES.map(function(ph, i){
        var sems = ph[0] !== 'after' ? phaseSems(i) : [];
        var semName = !sems.length ? ph[1] : sems.length === 1 ? sems[0].name : sems.map(function(x){ return x.name.replace(' semester', ''); }).join(' and ') + ' semesters';
        var focus = ph[0] !== 'after' ? focusCourses(i) : [];
        var items = PLAN_BASE[ph[0]].map(function(t){ return ['Every student', t]; })
          .concat((spec.plan[ph[0]] || []).map(function(t){ return [spec.name, t]; }))
          .concat((hosp.plan[ph[0]] || []).map(function(t){ return [hosp.name, t]; }));
        return e('div', {key:ph[0], className:'panel plan-phase'},
          e('h3', null, semName),
          focus.length ? e('p', {className:'small'}, e('b', null, 'Courses that matter most this semester: '), focus.join(', ')) : null,
          e('ul', {className:'plan-list'}, items.map(function(it, k){
            return e('li', {key:'p' + k}, e('span', {className:'pill plan-tag' + (it[0] === 'Every student' ? '' : ' amber')}, it[0] === 'Every student' ? 'Everyone' : it[0] === spec.name ? 'Specialty' : 'Setting'), ' ', it[1]);
          })));
      }),
      e('p', {className:'small muted'}, 'Plans are general guidance. Requirements vary by school, state and employer, so check with your faculty and the employers you’re interested in.')));
}

/* ---------- 2. Interview practice ---------- */
function InterviewPractice(props){
  var c = props.career, practised = c.practised || {}, drafts = c.drafts || {};
  var s = useState({id:null, group:null, show:false}); var st = s[0], setSt = s[1];
  var sm = useNavState('career.ivMode', 'list'); var mode = sm[0], setMode = sm[1];   /* list, practice, star or day */
  var list = INTERVIEW_QS.filter(function(q){ return !st.group || q.cat === st.group; });
  var done = INTERVIEW_QS.filter(function(q){ return practised[q.id]; }).length;
  function open(id){ setSt(Object.assign({}, st, {id:id, show:false})); try { window.scrollTo(0, 0); } catch (err) {} }
  if (st.id) {
    var q = INTERVIEW_QS.filter(function(x){ return x.id === st.id; })[0], i = list.indexOf(q);
    return e(React.Fragment, null,
      e('div', {className:'row between'},
        e(BackBtn, {onClick:function(){ setSt(Object.assign({}, st, {id:null})); }, label:'All questions'}),
        e('span', {className:'small muted num'}, (i + 1) + ' of ' + list.length)),
      e('span', {className:'pill'}, q.cat + (q.star ? ' · Use STAR' : '')),
      e('h1', null, q.q),
      e('p', {className:'muted'}, e('b', null, 'Why they ask: '), q.why),
      q.star ? e('div', {className:'star-row'}, STAR_GUIDE.map(function(g){ return e('span', {key:g[0], className:'star-chip', title:g[2]}, e('b', null, g[0]), ' ' + g[1]); })) : null,
      e('label', {className:'small muted', htmlFor:'draft-' + q.id}, 'Your answer (practice out loud, then jot down your key points)'),
      e('textarea', {id:'draft-' + q.id, className:'prog-input career-textarea', rows:5, value:drafts[q.id] || '', placeholder:q.star ? 'Situation… Task… Action… Result…' : 'Your key points…',
        onChange:function(ev){ var dr = Object.assign({}, drafts); dr[q.id] = ev.target.value; props.save({drafts:dr}); }}),
      !st.show ? e('button', {className:'btn btn-primary btn-block', onClick:function(){ setSt(Object.assign({}, st, {show:true})); }}, 'Show a sample strong answer')
        : e('div', {className:'stack'},
          e('div', {className:'panel'}, e('span', {className:'eyebrow'}, 'Sample strong answer'), e('p', null, q.sample)),
          e('div', {className:'panel'}, e('span', {className:'eyebrow'}, 'Tips'), e('ul', {className:'debrief'}, q.tips.map(function(t, k){ return e('li', {key:'t' + k}, t); })))),
      e('button', {className:'btn ' + (practised[q.id] ? 'btn-good' : 'btn-ghost') + ' btn-block', 'aria-pressed':!!practised[q.id],
        onClick:function(){ var p = Object.assign({}, practised); if (p[q.id]) delete p[q.id]; else p[q.id] = true; props.save({practised:p}); }}, practised[q.id] ? '✓ Practiced' : 'Mark as practiced'),
      e('div', {className:'btn-pair'},
        e('button', {className:'btn btn-ghost', disabled:i <= 0, onClick:function(){ open(list[i - 1].id); }}, '‹ Previous'),
        e('button', {className:'btn btn-ghost', disabled:i >= list.length - 1, onClick:function(){ open(list[i + 1].id); }}, 'Next ›')));
  }
  var modes = e('div', {className:'chips', role:'group', 'aria-label':'Interview practice tools'},
    [['list', 'Questions'], ['practice', '⏱ Practice mode'], ['star', '★ STAR builder'], ['day', '✓ Interview day']].map(function(m){
      return e('button', {key:m[0], className:'chip', 'aria-pressed':mode === m[0], onClick:function(){ setMode(m[0]); try { window.scrollTo(0, 0); } catch (err) {} }}, m[1]);
    }));
  var head = function(sub){ return e(React.Fragment, null,
    e(BackBtn, {onClick:props.onBack, label:'Career'}),
    e(Heading, {eyebrow:'Career · Interview practice', title:'Practice for your new grad interview', sub:sub}), modes); };
  var foot = e('p', {className:'note'}, 'Every item is fact-checked against current US nursing references. Always follow your school’s teaching and your facility’s policies. All students and patients in the sample answers are fictional.');
  if (mode === 'practice') return e(React.Fragment, null, head('A random question and 2 minutes to answer out loud. Then compare with the tips and a sample answer.'), e(PracticeMode, {career:c, save:props.save}), foot);
  if (mode === 'star') return e(React.Fragment, null, head('Build your own STAR stories, saved on this device, ready for "Tell me about a time…" questions.'), e(StarBuilder, {career:c, save:props.save}), foot);
  if (mode === 'day') return e(React.Fragment, null, head('Questions to ask the interviewer, a checklist for the day, and a thank-you note to send afterward.'), e(InterviewDay, {career:c, save:props.save}), foot);
  return e(React.Fragment, null,
    head('30 common questions with a sample strong answer and tips. No AI: practice out loud, jot down your points, then compare.'),
    e('div', {className:'panel'},
      e('h3', null, 'The STAR method'),
      e('p', {className:'small'}, 'For "Tell me about a time…" questions, answer in four parts:'),
      e('div', {className:'list'}, STAR_GUIDE.map(function(g){
        return e('div', {key:g[0], className:'li'}, e('span', {className:'sbar-letter'}, g[0]), e('span', {className:'grow'}, e('b', null, g[1]), e('span', {className:'small muted'}, g[2])));
      }))),
    e('div', {className:'stack'},
      e('div', {className:'row between'}, e('h2', null, 'Questions'), e('span', {className:'small muted num'}, done + ' of ' + INTERVIEW_QS.length + ' practiced')),
      e(Bar, {value:pct(done, INTERVIEW_QS.length), tone:done === INTERVIEW_QS.length ? 'good' : ''}),
      e('div', {className:'chips'},
        e('button', {className:'chip', 'aria-pressed':!st.group, onClick:function(){ setSt({id:null, group:null, show:false}); }}, 'All'),
        INTERVIEW_GROUPS.map(function(g){ return e('button', {key:g, className:'chip', 'aria-pressed':st.group === g, onClick:function(){ setSt({id:null, group:g, show:false}); }}, g); })),
      e('div', {className:'list'}, list.map(function(q){
        return e('button', {key:q.id, className:'li', onClick:function(){ open(q.id); }},
          e('span', {className:'grow'},
            e('span', {className:'row between'}, e('b', null, q.q), practised[q.id] ? e('span', {className:'pill good'}, '✓ Practiced') : null),
            e('span', {className:'small muted'}, q.cat + (q.star ? ' · STAR' : '') + (drafts[q.id] ? ' · Draft saved' : ''))));
      }))),
    foot);
}

/* Practice mode: a random question, a 2-minute countdown while the student answers out loud, then tips and a sample. */
function PracticeMode(props){
  var c = props.career, practised = c.practised || {};
  var sg = useState(null); var group = sg[0], setGroup = sg[1];
  function pick(g, not){ var pool = INTERVIEW_QS.filter(function(q){ return (!g || q.cat === g) && q.id !== not; }); return pick0(pool.length ? pool : INTERVIEW_QS); }
  function pick0(pool){ return pool[Math.floor(Math.random() * pool.length)].id; }
  var sq = useState(function(){ return pick(null); }); var qid = sq[0], setQid = sq[1];
  var sp = useState({phase:'ready', start:0}); var ph = sp[0], setPh = sp[1];   /* ready, talk or review */
  var sn = useState(Date.now()); var now = sn[0], setNow = sn[1];
  useEffect(function(){
    if (ph.phase !== 'talk') return;
    var id = setInterval(function(){ setNow(Date.now()); }, 250);
    return function(){ clearInterval(id); };
  }, [ph.phase]);
  var left = ph.phase === 'talk' ? Math.max(0, PRACTICE_SECS - Math.floor((now - ph.start) / 1000)) : PRACTICE_SECS;
  useEffect(function(){ if (ph.phase === 'talk' && left <= 0) setPh({phase:'review', start:ph.start, timeUp:true}); }, [left <= 0, ph.phase]);
  var q = INTERVIEW_QS.filter(function(x){ return x.id === qid; })[0];
  function next(g){ setQid(pick(g === undefined ? group : g, qid)); setPh({phase:'ready', start:0}); }
  return e(React.Fragment, null,
    e('div', {className:'chips', role:'group', 'aria-label':'Question group'},
      e('button', {className:'chip', 'aria-pressed':!group, onClick:function(){ setGroup(null); next(null); }}, 'Any question'),
      INTERVIEW_GROUPS.map(function(g){ return e('button', {key:g, className:'chip', 'aria-pressed':group === g, onClick:function(){ setGroup(g); next(g); }}, g); })),
    e('div', {className:'panel practice-q'},
      e('span', {className:'pill'}, q.cat + (q.star ? ' · Use STAR' : '')),
      e('h2', {style:{margin:0}}, q.q),
      ph.phase === 'ready' ? e('p', {className:'small muted'}, 'Read the question, take a breath, then start the timer and answer out loud as if you were in the interview. Aim for 1–2 minutes.') : null,
      q.star && ph.phase !== 'review' ? e('div', {className:'star-row'}, STAR_GUIDE.map(function(g){ return e('span', {key:g[0], className:'star-chip', title:g[2]}, e('b', null, g[0]), ' ' + g[1]); })) : null,
      ph.phase === 'talk' ? e('div', {className:'practice-timer num' + (left <= 20 ? ' hurry' : ''), role:'timer', 'aria-label':'Time left ' + mmss(left)}, mmss(left)) : null),
    ph.phase === 'ready' ? e('div', {className:'btn-pair'},
      e('button', {className:'btn btn-ghost', onClick:function(){ next(); }}, 'Different question'),
      e('button', {className:'btn btn-primary', onClick:function(){ var t = Date.now(); setNow(t); setPh({phase:'talk', start:t}); }}, '▶ Start 2-minute timer')) : null,
    ph.phase === 'talk' ? e('button', {className:'btn btn-primary btn-block', onClick:function(){ setPh({phase:'review', start:ph.start, secs:Math.round((Date.now() - ph.start) / 1000)}); }}, 'I’m done') : null,
    ph.phase === 'review' ? e(React.Fragment, null,
      e('p', {className:'verdict ' + (ph.timeUp ? 'amber-v' : 'good')}, ph.timeUp ? '⏱ Time’s up. In a real interview, aim to wrap up in about 2 minutes.' : '✓ You answered in ' + mmss(ph.secs || 0) + '.'),
      e('div', {className:'panel'}, e('span', {className:'eyebrow'}, 'What they’re looking for'), e('p', null, q.why)),
      e('div', {className:'panel'}, e('span', {className:'eyebrow'}, 'Tips'), e('ul', {className:'debrief'}, q.tips.map(function(t, k){ return e('li', {key:'t' + k}, t); }))),
      e('div', {className:'panel'}, e('span', {className:'eyebrow'}, 'Sample strong answer'), e('p', null, q.sample)),
      e('button', {className:'btn ' + (practised[q.id] ? 'btn-good' : 'btn-ghost') + ' btn-block', 'aria-pressed':!!practised[q.id],
        onClick:function(){ var p = Object.assign({}, practised); if (p[q.id]) delete p[q.id]; else p[q.id] = true; props.save({practised:p}); }}, practised[q.id] ? '✓ Practiced' : 'Mark as practiced'),
      e('div', {className:'btn-pair'},
        e('button', {className:'btn btn-ghost', onClick:function(){ setPh({phase:'ready', start:0}); }}, 'Try it again'),
        e('button', {className:'btn btn-primary', onClick:function(){ next(); }}, 'Next random question'))) : null);
}

/* STAR builder: the student's own Situation, Task, Action, Result stories, saved in d.career.stars on this device. */
var STAR_MAX = 30;
function starText(x){ return (x.title ? x.title + '\n' : '') + STAR_GUIDE.map(function(g){ return g[1] + ': ' + (x[g[0].toLowerCase()] || '').trim(); }).join('\n'); }
function StarBuilder(props){
  var c = props.career, stars = c.stars || [];
  var se = useState(null); var edit = se[0], setEdit = se[1];   /* the story being written or edited */
  var sc = useState(''); var msg = sc[0], setMsg = sc[1];
  var starQs = INTERVIEW_QS.filter(function(q){ return q.star; });
  function blank(){ return {id:'st' + Date.now().toString(36), title:'', qid:'', s:'', t:'', a:'', r:''}; }
  function save(){
    var x = Object.assign({}, edit, {saved:new Date().toLocaleDateString(undefined, {day:'numeric', month:'short', year:'numeric'})}), found = false;
    var l = stars.map(function(y){ if (y.id !== x.id) return y; found = true; return x; });
    props.save({stars:(found ? l : [x].concat(l)).slice(0, STAR_MAX)}); setEdit(null); try { window.scrollTo(0, 0); } catch (err) {}
  }
  if (edit) {
    var empty = !STAR_GUIDE.some(function(g){ return (edit[g[0].toLowerCase()] || '').trim(); });
    return e(React.Fragment, null,
      e('div', {className:'panel plan-form'},
        e('h2', {style:{margin:0}}, stars.some(function(y){ return y.id === edit.id; }) ? 'Edit your STAR story' : 'New STAR story'),
        e('label', {className:'plan-field'}, e('span', {className:'eyebrow'}, 'Name your story'),
          e('input', {className:'prog-input', value:edit.title, maxLength:80, placeholder:'e.g. Spotting a patient getting worse', onChange:function(ev){ setEdit(Object.assign({}, edit, {title:ev.target.value})); }})),
        e('label', {className:'plan-field'}, e('span', {className:'eyebrow'}, 'Which question does it answer? (optional)'),
          e('select', {className:'prog-select', value:edit.qid, onChange:function(ev){ setEdit(Object.assign({}, edit, {qid:ev.target.value})); }},
            e('option', {value:''}, 'Any "Tell me about a time…" question'),
            starQs.map(function(q){ return e('option', {key:q.id, value:q.id}, q.q); }))),
        STAR_GUIDE.map(function(g){
          var k = g[0].toLowerCase();
          return e('label', {key:k, className:'plan-field'},
            e('span', {className:'row', style:{gap:'8px', alignItems:'center'}}, e('span', {className:'sbar-letter now'}, g[0]), e('b', null, g[1])),
            e('span', {className:'small muted'}, g[2]),
            e('textarea', {className:'prog-input career-textarea', rows:k === 'a' ? 5 : 3, value:edit[k], maxLength:1500, onChange:function(ev){ var x = Object.assign({}, edit); x[k] = ev.target.value; setEdit(x); }}));
        }),
        e('p', {className:'small muted'}, 'Use a real experience from clinical, work or school, and leave out anything that could identify a patient. Your stories are saved on this device only.')),
      e('div', {className:'btn-pair'},
        e('button', {className:'btn btn-ghost', onClick:function(){ setEdit(null); }}, 'Cancel'),
        e('button', {className:'btn btn-primary', disabled:empty, onClick:save}, 'Save story')));
  }
  return e(React.Fragment, null,
    e('div', {className:'panel'},
      e('h3', null, 'The STAR method'),
      e('div', {className:'list'}, STAR_GUIDE.map(function(g){
        return e('div', {key:g[0], className:'li'}, e('span', {className:'sbar-letter'}, g[0]), e('span', {className:'grow'}, e('b', null, g[1]), e('span', {className:'small muted'}, g[2])));
      })),
      e('p', {className:'small muted'}, 'Keep the Situation and Task short. Spend most of your answer on the Action: what you did. End with the Result and what you learned.')),
    e('button', {className:'btn btn-primary btn-block', disabled:stars.length >= STAR_MAX, onClick:function(){ setEdit(blank()); }}, '+ Write a STAR story'),
    stars.length >= STAR_MAX ? e('p', {className:'small muted'}, 'You can save up to ' + STAR_MAX + ' stories. Delete one to add another.') : null,
    msg ? e('p', {className:'small', role:'status'}, msg) : null,
    stars.length ? e('div', {className:'stack'}, stars.map(function(x){
      var q = x.qid ? INTERVIEW_QS.filter(function(y){ return y.id === x.qid; })[0] : null;
      return e('div', {key:x.id, className:'panel star-story'},
        e('div', {className:'row between'}, e('b', null, x.title || 'Untitled story'), e('span', {className:'small muted'}, x.saved || '')),
        q ? e('span', {className:'small muted'}, 'For: ' + q.q) : null,
        STAR_GUIDE.map(function(g){ var v = (x[g[0].toLowerCase()] || '').trim(); return v ? e('p', {key:g[0], className:'small', style:{margin:0}}, e('b', null, g[1] + ': '), v) : null; }),
        e('div', {className:'row', style:{flexWrap:'wrap'}},
          e('button', {className:'btn btn-ghost btn-sm', onClick:function(){ setEdit(Object.assign({}, x)); }}, '✎ Edit'),
          e('button', {className:'btn btn-ghost btn-sm', onClick:function(){ copyText(starText(x)).then(function(){ setMsg('Copied to clipboard'); }, function(){ setMsg('Couldn’t copy. Select the text instead.'); }); setTimeout(function(){ setMsg(''); }, 3000); }}, 'Copy'),
          e(ConfirmBtn, {label:'Delete', question:'Delete this story?', yes:'Delete', onYes:function(){ props.save({stars:stars.filter(function(y){ return y.id !== x.id; })}); }})));
    })) : e('p', {className:'muted'}, 'No stories yet. Most new grads need 4–6: a patient getting worse, a mistake, a conflict, teamwork, a busy shift, and going above and beyond.'));
}

/* Interview day: questions to ask, a checklist (ticks saved in d.career.dayChecks) and a thank-you note. */
function InterviewDay(props){
  var c = props.career, checks = c.dayChecks || {};
  var sc = useState(''); var msg = sc[0], setMsg = sc[1];
  var total = 0, done = 0;
  INTERVIEW_DAY.forEach(function(g){ g.items.forEach(function(t, i){ total++; if (checks[g.id + ':' + i]) done++; }); });
  function tick(k){ var x = Object.assign({}, checks); if (x[k]) delete x[k]; else x[k] = true; props.save({dayChecks:x}); }
  return e(React.Fragment, null,
    e('h2', null, 'Questions to ask the interviewer'),
    e('div', {className:'panel'},
      INTERVIEW_ASK.map(function(g){ return e('div', {key:g.h, className:'stack', style:{gap:'4px'}}, e('h3', {style:{margin:0}}, g.h), e('ul', {className:'debrief'}, g.qs.map(function(t, i){ return e('li', {key:i}, t); }))); }),
      e('span', {className:'eyebrow'}, 'Tips'), e('ul', {className:'debrief'}, INTERVIEW_ASK_TIPS.map(function(t, i){ return e('li', {key:i}, t); }))),
    e('div', {className:'row between'}, e('h2', null, 'Interview-day checklist'), e('span', {className:'small muted num'}, done + ' of ' + total)),
    e(Bar, {value:pct(done, total), tone:done === total ? 'good' : ''}),
    INTERVIEW_DAY.map(function(g){
      return e('div', {key:g.id, className:'panel'}, e('h3', null, g.h),
        e('div', {className:'stack', style:{gap:'8px'}}, g.items.map(function(t, i){
          var k = g.id + ':' + i, on = !!checks[k];
          return e('label', {key:k, className:'check-item' + (on ? ' on' : '')}, e('input', {type:'checkbox', checked:on, onChange:function(){ tick(k); }}), e('span', null, t));
        })));
    }),
    done ? e('button', {className:'link-btn', onClick:function(){ props.save({dayChecks:{}}); }}, 'Clear the checklist for your next interview') : null,
    e('h2', null, 'Thank-you note'),
    e('div', {className:'panel'},
      e('p', {className:'small muted'}, 'Send it within 24 hours. Replace the words in [brackets] and mention something specific from your conversation.'),
      e('div', {className:'passage'}, THANK_YOU_NOTE),
      e('button', {className:'btn btn-ghost btn-block', onClick:function(){ copyText(THANK_YOU_NOTE).then(function(){ setMsg('Copied to clipboard'); }, function(){ setMsg('Couldn’t copy. Select the text instead.'); }); setTimeout(function(){ setMsg(''); }, 3000); }}, 'Copy the template'),
      msg ? e('p', {className:'small', role:'status'}, msg) : null));
}

/* ---------- 3. Resume builder ---------- */
var RESUME_FIELDS = [
  ['name', 'Full name', 'input', ''], ['credentials', 'Title or credentials', 'input', 'e.g. Student Nurse, BSN Candidate, or RN, BSN'],
  ['location', 'City and state', 'input', ''], ['phone', 'Phone', 'input', ''], ['email', 'Email', 'input', ''], ['link', 'LinkedIn or portfolio (optional)', 'input', ''],
  ['summary', 'Professional summary', 'textarea', '2–3 sentences: who you are, your strengths and the role you want.'],
  ['education', 'Education', 'textarea', 'One line per degree. Add honors or GPA on the next line if strong.'],
  ['licences', 'Licenses and certifications', 'textarea', 'One per line, e.g. BLS Provider, American Heart Association (expires 2028).'],
  ['clinical', 'Clinical experience', 'textarea', 'One line per rotation (unit, facility, hours). Start detail lines with "- ".'],
  ['work', 'Work experience', 'textarea', 'One line per job (title, employer, dates). Start detail lines with "- ".'],
  ['skills', 'Skills', 'textarea', 'Separate with commas.'],
  ['activities', 'Leadership and volunteering (optional)', 'textarea', ''],
  ['languages', 'Languages (optional)', 'input', '']
];
var RESUME_SECTIONS = [['summary', 'Professional summary'], ['education', 'Education'], ['licences', 'Licenses and certifications'], ['clinical', 'Clinical experience'], ['work', 'Work experience'], ['skills', 'Skills'], ['activities', 'Leadership and volunteering'], ['languages', 'Languages']];
function resumeLines(text){ return String(text || '').split('\n').map(function(l){ return l.trim(); }).filter(Boolean); }
function resumeText(r){
  var out = [r.name || '', [r.credentials, r.location, r.phone, r.email, r.link].filter(Boolean).join(' | '), ''];
  RESUME_SECTIONS.forEach(function(s){
    if (!String(r[s[0]] || '').trim()) return;
    out.push(s[1].toUpperCase());
    if (s[0] === 'skills') out.push(r.skills.split(',').map(function(x){ return x.trim(); }).filter(Boolean).join(' • '));
    else resumeLines(r[s[0]]).forEach(function(l){ out.push(l.indexOf('- ') === 0 ? '  • ' + l.slice(2) : l); });
    out.push('');
  });
  return out.join('\n').trim() + '\n';
}
function ResumeSection(props){
  var k = props.k, val = props.r[k];
  if (!String(val || '').trim()) return null;
  var body;
  if (k === 'summary' || k === 'languages') body = e('p', null, val);
  else if (k === 'skills') body = e('p', null, val.split(',').map(function(x){ return x.trim(); }).filter(Boolean).join(' • '));
  else {
    var blocks = [], cur = null;
    resumeLines(val).forEach(function(l){
      if (l.indexOf('- ') === 0) { if (!cur) { cur = {head:null, bullets:[]}; blocks.push(cur); } cur.bullets.push(l.slice(2)); }
      else { cur = {head:l, bullets:[]}; blocks.push(cur); }
    });
    body = blocks.map(function(b, i){
      return e('div', {key:'b' + i, className:'rs-block'}, b.head ? e('p', {className:'rs-head'}, b.head) : null,
        b.bullets.length ? e('ul', null, b.bullets.map(function(x, j){ return e('li', {key:'l' + j}, x); })) : null);
    });
  }
  return e('section', {className:'rs-section'}, e('h3', null, props.title), body);
}
function ResumeBuilder(props){
  var r = Object.assign({}, props.career.resume || {});
  var cs = useState(''); var copied = cs[0], setCopied = cs[1];
  var empty = !RESUME_FIELDS.some(function(f){ return String(r[f[0]] || '').trim(); });
  function set(k, v){ var n = Object.assign({}, r); n[k] = v; props.save({resume:n}); }
  return e(React.Fragment, null,
    e(BackBtn, {onClick:props.onBack, label:'Career'}),
    e(Heading, {eyebrow:'Career · Resume builder', title:'Build your nursing resume', sub:'Fill in the form and your resume appears below, ready to copy or print. It’s saved in this browser only.'}),
    e('div', {className:'prog-row'},
      empty ? e('button', {className:'btn btn-ghost btn-sm', onClick:function(){ props.save({resume:Object.assign({}, RESUME_EXAMPLE)}); }}, 'Fill with an example')
        : e(ConfirmBtn, {label:'Fill with an example', question:'Replace what you’ve typed with the example?', yes:'Replace', onYes:function(){ props.save({resume:Object.assign({}, RESUME_EXAMPLE)}); }}),
      empty ? null : e(ConfirmBtn, {label:'Clear all', question:'Clear every field?', yes:'Clear', onYes:function(){ props.save({resume:{}}); }})),
    e('div', {className:'panel resume-form'}, RESUME_FIELDS.map(function(f){
      var id = 'rf-' + f[0];
      return e('div', {key:f[0], className:'stack', style:{gap:'4px'}},
        e('label', {htmlFor:id, className:'small'}, e('b', null, f[1])),
        f[2] === 'input'
          ? e('input', {id:id, className:'prog-input', value:r[f[0]] || '', placeholder:f[3], autoComplete:'off', onChange:function(ev){ set(f[0], ev.target.value); }})
          : e('textarea', {id:id, className:'prog-input career-textarea', rows:f[0] === 'clinical' || f[0] === 'work' ? 5 : 3, value:r[f[0]] || '', placeholder:f[3], onChange:function(ev){ set(f[0], ev.target.value); }}));
    })),
    e('div', {className:'row between'},
      e('h2', null, 'Preview'),
      e('span', {className:'row'},
        e('button', {className:'btn btn-ghost btn-sm', disabled:empty, onClick:function(){ copyText(resumeText(r)).then(function(){ setCopied('Copied to clipboard'); }, function(){ setCopied('Couldn’t copy. Select the text in the preview instead.'); }); setTimeout(function(){ setCopied(''); }, 3000); }}, 'Copy as text'),
        e('button', {className:'btn btn-primary btn-sm', disabled:empty, onClick:printArea}, 'Print / save as PDF'))),
    copied ? e('p', {className:'small', role:'status'}, copied) : null,
    empty ? null : e(SamsungPrintTip),
    empty ? e('p', {className:'muted'}, 'Start typing above, or fill with the example to see how it looks.')
      : e('div', {className:'resume-sheet print-area'},
        e('header', {className:'rs-top'},
          e('h1', null, r.name || 'Your name'),
          e('p', null, [r.credentials, r.location, r.phone, r.email, r.link].filter(Boolean).join(' · '))),
        RESUME_SECTIONS.map(function(s){ return e(ResumeSection, {key:s[0], k:s[0], title:s[1], r:r}); })),
    e('p', {className:'note'}, 'Tip: to save as a PDF, choose "Save as PDF" as the printer. Keep your resume to one page as a new graduate.'));
}

/* ---------- 4. License and certification checklist ---------- */
function LicenceChecklist(props){
  var c = props.career, checks = c.checks || {}, dates = c.dates || {};
  var total = 0, ticked = 0;
  LICENCE_CHECKLIST.forEach(function(g){ g.items.forEach(function(it){ total++; if (checks[it[0]]) ticked++; }); });
  function toggle(id){ var n = Object.assign({}, checks); if (n[id]) delete n[id]; else n[id] = true; props.save({checks:n}); }
  function daysTo(v){ if (!v) return null; var t = new Date(v + 'T00:00:00'); if (isNaN(t)) return null; return Math.round((t - new Date(today() + 'T00:00:00')) / 86400000); }
  return e(React.Fragment, null,
    e(BackBtn, {onClick:props.onBack, label:'Career'}),
    e(Heading, {eyebrow:'Career · License and certifications', title:'License and certification checklist', sub:'Tick off each step as you go. Your ticks and dates are saved in this browser.'}),
    e(GuideNote),
    e('div', {className:'panel'},
      e('div', {className:'row between'}, e('b', null, 'Overall progress'), e('span', {className:'small muted num'}, ticked + ' of ' + total + ' steps')),
      e(Bar, {value:pct(ticked, total), tone:ticked === total ? 'good' : ''})),
    LICENCE_CHECKLIST.map(function(g){
      var gt = g.items.filter(function(it){ return checks[it[0]]; }).length, dd = daysTo(dates[g.id]);
      return e('div', {key:g.id, className:'panel'},
        e('div', {className:'row between'}, e('h3', null, g.name), e('span', {className:'small muted num'}, gt + '/' + g.items.length)),
        e('p', {className:'small muted'}, g.blurb),
        e('div', {className:'check-list'}, g.items.map(function(it){
          var on = !!checks[it[0]];
          return e('label', {key:it[0], className:'check-item' + (on ? ' on' : '')},
            e('input', {type:'checkbox', checked:on, onChange:function(){ toggle(it[0]); }}),
            e('span', null, it[1]));
        })),
        g.date ? e('div', {className:'prog-row'},
          e('label', {htmlFor:'date-' + g.id, className:'small'}, g.date + ':'),
          e('input', {id:'date-' + g.id, type:'date', className:'prog-input check-date', value:dates[g.id] || '', onChange:function(ev){ var n = Object.assign({}, dates); n[g.id] = ev.target.value; props.save({dates:n}); }}),
          dd == null ? null : e('span', {className:'pill' + (dd < 0 ? ' bad' : dd <= 90 ? ' amber' : '')}, dd < 0 ? (g.id === 'nclex' ? 'Date has passed' : 'Expired') : dd === 0 ? 'Today' : dd + ' days to go')) : null);
    }),
    e('p', {className:'note'}, 'Fees, steps and timings vary by state and change over time. Always follow your state board of nursing, NCSBN and the certifying organization.'));
}

/* ---------- 5. New grad tips ---------- */
function NewGradTips(props){
  return e(React.Fragment, null,
    e(BackBtn, {onClick:props.onBack, label:'Career'}),
    e(Heading, {eyebrow:'Career · New grad tips', title:'Thriving in your first year', sub:'Practical tips from the move from student to RN.'}),
    NEWGRAD_TIPS.map(function(s){
      return e('div', {key:s.h, className:'panel'}, e('h3', null, s.h), e('ul', {className:'debrief'}, s.tips.map(function(t, i){ return e('li', {key:'t' + i}, t); })));
    }));
}

/* ---------- main screen ---------- */
function Career(props){
  var st = props.view, career = props.data.career || {};
  function go(v){ props.setView({view:v}); try { window.scrollTo(0, 0); } catch (err) {} }
  var back = function(){ go('home'); }, common = {data:props.data, career:career, save:props.onCareer, onBack:back};
  if (st.view === 'plan') return e(DreamPlanner, common);
  if (st.view === 'interview') return e(InterviewPractice, common);
  if (st.view === 'resume') return e(ResumeBuilder, common);
  if (st.view === 'licence') return e(LicenceChecklist, common);
  if (st.view === 'tips') return e(NewGradTips, common);
  var practised = Object.keys(career.practised || {}).length, checks = Object.keys(career.checks || {}).length, totalChecks = 0;
  LICENCE_CHECKLIST.forEach(function(g){ totalChecks += g.items.length; });
  var planName = career.plan && career.plan.spec ? (SPECIALTIES.filter(function(s){ return s.id === career.plan.spec; })[0] || {}).name : null;
  var tools = [
    ['plan', '★', 'Dream Job Planner', planName ? 'Your plan: ' + planName : 'Pick a specialty and hospital type for a semester-by-semester plan'],
    ['interview', '?', 'Interview practice', practised + ' of ' + INTERVIEW_QS.length + ' questions practiced · sample answers, a 2-minute practice mode, STAR builder and interview-day checklist'],
    ['resume', '✎', 'Resume builder', career.resume && career.resume.name ? 'Resume for ' + career.resume.name + ' · copy or print' : 'Fill in a form to create a clean resume to copy or print'],
    ['licence', '✓', 'License and certification checklist', checks + ' of ' + totalChecks + ' steps done · NCLEX, state license, BLS and ACLS'],
    ['tips', '☀', 'New grad tips', 'Your first 90 days, organizing your shift, self-care and more']
  ];
  return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ props.go('me'); }, label:'Me'}),
    e(Heading, {eyebrow:'Career', title:'Get ready for your first nursing job', sub:'Plan your path, practice interviews, build your resume and track your license and certifications.'}),
    e('div', {className:'list'}, tools.map(function(t){
      return e('button', {key:t[0], className:'li', onClick:function(){ go(t[0]); }},
        e('span', {className:'arcade-icon', 'aria-hidden':'true'}, t[1]),
        e('span', {className:'grow'}, e('b', null, t[2]), e('span', {className:'small muted'}, t[3])),
        e('span', {className:'chev', 'aria-hidden':'true'}, '›'));
    })),
    e('div', {className:'panel muted-panel'},
      e('span', {className:'row between'}, e('b', null, 'Job board'), e('span', {className:'soon'}, 'Coming later')),
      e('p', {className:'small muted'}, 'A place to find new grad jobs and residencies is planned for a future update.')));
}
