/* RNJoy Prep: Mistake Coach. After a wrong answer the student can tap why they missed it (optional, with Skip).
 * Timed exit exams, Exam mode quizzes and RNJoy Practice NCLEX ask in the end-of-exam review instead. The Me tab shows the reasons over time, coaching tips
 * for the most common one, and a "Fix my weak spots" quiz built from the most-missed sub-topics. */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26000); }, 1000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

/* ================= MISTAKE COACH ================= */
var MISTAKE_TYPES = [
  {id:'misread', icon:'👀', name:'Misread the question', short:'Misread it',
    tips:['Slow down: read the whole stem before you look at the options.', 'Underline (or jot down) key words such as first, priority, best, initial and further teaching.', 'Reread the last sentence of the stem. It tells you exactly what is being asked.', 'Watch for negative stems ("needs further teaching", "should question"): the answer is the incorrect or unsafe statement.', 'Before choosing, say the question back to yourself in your own words.']},
  {id:'knowledge', icon:'📚', name:'Didn’t know the content', short:'Didn’t know it',
    tips:['A knowledge gap is the easiest mistake to fix: review the topic, then test yourself again.', 'Study the flashcards for the sub-topics below, then try a quick quiz on them.', 'After each question, read the reason for every option, including the right one.', 'Little and often beats cramming: a few cards a day builds lasting memory.']},
  {id:'priority', icon:'🚦', name:'Picked the wrong priority', short:'Wrong priority',
    tips:['ABCs: airway, then breathing, then circulation.', 'Maslow: physiological needs come before safety, then love and belonging, then esteem.', 'Safety first: protect the client from immediate harm.', 'Acute before chronic, unstable before stable, unexpected before expected, actual before potential.', 'Assess before you act, unless the client is clearly in danger.']},
  {id:'changed', icon:'🔁', name:'Changed my answer', short:'Changed answer',
    tips:['Trust your first reasoned choice: if you picked it for a clear clinical reason, keep it.', 'Change an answer only when you spot something you misread, or remember a specific fact that proves it wrong.', 'Don’t change because of a vague feeling, or because you have picked the same letter several times.', 'On the NCLEX you can’t go back, so practice committing to an answer and moving on.']}
];
var MISTAKE_BY = {}; MISTAKE_TYPES.forEach(function(m){ MISTAKE_BY[m.id] = m; });
var MISTAKE_MAX = 1000;

/* The App provides {on, get(key), record(key, reason, topic)}; quizzes and exam reviews read it. */
var CoachCtx = React.createContext(null);

function cleanMistakes(list){
  if (!Array.isArray(list)) return [];
  return list.filter(function(m){ return m && typeof m.k === 'string' && MISTAKE_BY[m.r] && typeof m.topic === 'string' && typeof m.d === 'string'; }).slice(0, MISTAKE_MAX);
}
function mistakeCounts(list, sinceDays){
  var from = sinceDays ? addDays(today(), -sinceDays + 1) : '';
  var c = {}; MISTAKE_TYPES.forEach(function(m){ c[m.id] = 0; });
  list.forEach(function(m){ if (!from || m.d >= from) c[m.r]++; });
  return c;
}
function topMistake(list){
  var c = mistakeCounts(list), best = null;
  MISTAKE_TYPES.forEach(function(m){ if (c[m.id] && (!best || c[m.id] > c[best])) best = m.id; });
  return best;
}
/* Sub-topics with the most missed questions (all quizzes and exams), most misses first. */
function weakSpotTopics(d, n){
  var ts = d.topicStats || {};
  return Object.keys(ts).filter(function(t){ return DECK[t] && ts[t].a - ts[t].c > 0 && QUESTIONS.some(function(q){ return q.topic === t; }); })
    .sort(function(a, b){ return (ts[b].a - ts[b].c) - (ts[a].a - ts[a].c) || pct(ts[a].c, ts[a].a) - pct(ts[b].c, ts[b].a); })
    .slice(0, n || 4);
}
/* Sub-topics the student most often tagged as "didn't know the content". */
function knowledgeTopics(list){
  var c = {};
  list.forEach(function(m){ if (m.r === 'knowledge' && DECK[m.topic]) c[m.topic] = (c[m.topic] || 0) + 1; });
  return Object.keys(c).sort(function(a, b){ return c[b] - c[a]; }).slice(0, 5);
}
var KEYWORD_RX = /\b(first|priority|best|initial|initially|most appropriate|further teaching|more teaching|contraindicated|question the|immediate|immediately)\b/i;
var PRIORITY_RX = /\b(first|priority|prioriti[sz]e|most important|immediate|immediately|see first|most urgent)\b/i;
var PRIORITY_TOPICS = ['prior', 'lmdeleg', 'fdsafety'];
function keywordQuestions(){ return shuffle(QUESTIONS.filter(function(q){ return KEYWORD_RX.test(q.q); })).slice(0, 10).map(function(q){ return q.id; }); }
function priorityQuestions(){
  var core = QUESTIONS.filter(function(q){ return PRIORITY_TOPICS.indexOf(q.topic) !== -1; });
  var more = QUESTIONS.filter(function(q){ return PRIORITY_TOPICS.indexOf(q.topic) === -1 && PRIORITY_RX.test(q.q); });
  return shuffle(core).slice(0, 6).concat(shuffle(more).slice(0, 4)).map(function(q){ return q.id; });
}

/* The quick tap question. Optional: Skip hides it, and the student can switch it off in Me › Settings. */
function CoachAsk(props){
  var ctx = React.useContext(CoachCtx);
  var sk = useState(false); var skipped = sk[0], setSkipped = sk[1];
  if (!ctx || !ctx.on) return null;
  var chosen = ctx.get(props.qkey);
  if (skipped && !chosen) return null;
  return e('div', {className:'coach-ask' + (props.compact ? ' compact' : ''), role:'group', 'aria-label':'Why did you miss it?'},
    e('div', {className:'row between'},
      e('b', null, props.compact ? 'Why did you miss this one?' : 'Mistake Coach: why do you think you missed it?'),
      chosen ? null : e('button', {className:'btn btn-ghost btn-sm', onClick:function(){ setSkipped(true); }}, 'Skip')),
    e('div', {className:'coach-opts'}, MISTAKE_TYPES.map(function(m){
      var on = chosen === m.id;
      return e('button', {key:m.id, className:'chip coach-chip', 'aria-pressed':on, onClick:function(){ ctx.record(props.qkey, on ? null : m.id, props.topic); }},
        e('span', {'aria-hidden':'true'}, m.icon + ' '), m.name);
    })),
    chosen ? e('p', {className:'small coach-tip'}, '✓ Noted. Tip: ' + MISTAKE_BY[chosen].tips[0]) : null,
    !props.compact && !chosen ? e('p', {className:'small muted'}, 'Optional. You can turn this off in Me › Settings.') : null);
}

function CoachToggle(props){
  return e('label', {className:'check-item check-toggle' + (props.on ? ' on' : '')},
    e('input', {type:'checkbox', checked:props.on, onChange:function(){ props.setOn(!props.on); }}),
    e('span', null, e('b', null, 'Mistake Coach'), e('span', {className:'small muted'}, ' · after a wrong answer, ask why I missed it (in timed exams and practice NCLEX exams, ask in the review at the end)')));
}

function MistakeCoach(props){
  var d = props.data, list = d.mistakes || [], on = !d.coachOff;
  var top = topMistake(list), weak = weakSpotTopics(d, 4);
  var all = mistakeCounts(list), wk = mistakeCounts(list, 7), mo = mistakeCounts(list, 30);
  var total = list.length, max = Math.max.apply(null, MISTAKE_TYPES.map(function(m){ return all[m.id]; }).concat([1]));
  var know = knowledgeTopics(list);
  function action(id){
    if (id === 'misread') return e('button', {className:'btn btn-primary btn-block', onClick:function(){ props.startQuiz('coachq', keywordQuestions(), 'Key-word practice'); }}, 'Practice 10 questions with key words');
    if (id === 'knowledge') {
      var ts = know.length ? know : weak;
      return ts.length ? e('div', {className:'stack', style:{gap:'8px'}},
        e('span', {className:'small muted'}, know.length ? 'Sub-topics you tagged as "didn’t know":' : 'Your most-missed sub-topics:'),
        e('div', {className:'chips'}, ts.map(function(t){ return e('button', {key:t, className:'chip', onClick:function(){ props.startCards(t, 'coach'); }}, '📇 ' + DECK[t].name); }))) : null;
    }
    if (id === 'priority') return e('div', {className:'stack', style:{gap:'8px'}},
      e('button', {className:'btn btn-primary btn-block', onClick:function(){ props.startQuiz('coachq', priorityQuestions(), 'ABCs, Maslow and safety-first practice'); }}, 'Practice ABCs, Maslow and safety-first questions'),
      e('button', {className:'chip', onClick:function(){ props.startCards('prior', 'coach'); }}, '📇 Prioritization flashcards'));
    return null;
  }
  return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ props.go('me'); }, label:'Me'}),
    e(Heading, {eyebrow:'Me · Mistake Coach', title:'Learn from your mistakes', sub:'After a wrong answer, tap why you missed it. Over time you’ll see your most common mistake type and how to fix it.'}),
    typeof ThinkPatternCard !== 'undefined' && props.thinkRetest ? e(ThinkPatternCard, {data:d, retest:props.thinkRetest}) : null,
    typeof ThinkPatternCard !== 'undefined' && props.openThinkProfile ? e(HubCard, {icon:e(ThinkLine, {name:'petals'}), title:'My thinking profile', sub:'Your 6 thinking skills, and how your week looks', onClick:props.openThinkProfile}) : null,
    e('div', {className:'panel coach-fix'},
      e('h2', {style:{margin:0}}, 'Fix my weak spots'),
      weak.length ? e('p', {className:'small muted'}, 'A 10-question quiz from your most-missed sub-topics: ' + weak.map(function(t){ return DECK[t].name; }).join(', ') + '.')
        : e('p', {className:'small muted'}, 'Answer some quiz questions first. Your most-missed sub-topics will appear here.'),
      e('button', {className:'btn btn-primary btn-block', disabled:!weak.length, onClick:function(){ props.startQuiz('coach', weak, 'Fix my weak spots', 10); }}, '🎯 Fix my weak spots')),
    total ? e('div', {className:'panel coach-top'},
      e('span', {className:'eyebrow'}, 'Your most common mistake'),
      e('h2', {style:{margin:0}}, MISTAKE_BY[top].icon + ' ' + MISTAKE_BY[top].name),
      e('p', {className:'small muted num'}, all[top] + ' of ' + total + ' tagged mistakes (' + pct(all[top], total) + '%)'),
      e('ul', {className:'debrief'}, MISTAKE_BY[top].tips.map(function(t, i){ return e('li', {key:i}, t); })),
      action(top))
      : e('div', {className:'panel'}, e('h2', {style:{margin:0}}, 'No mistakes tagged yet'),
          e('p', {className:'muted'}, on ? 'Next time you get a quiz question wrong, tap the reason under the answer. In timed exams and RNJoy Practice NCLEX, tag your misses in the review at the end.' : 'Mistake Coach is turned off. Turn it on below to start tracking why you miss questions.')),
    total ? e('div', {className:'stack'},
      e('h2', null, 'Your mistakes over time'),
      e('div', {className:'panel'},
        e('div', {className:'coach-table', role:'table', 'aria-label':'Mistakes by type over time'},
          e('div', {className:'coach-tr coach-th', role:'row'}, ['Type', '7 days', '30 days', 'All'].map(function(h){ return e('span', {key:h, role:'columnheader'}, h); })),
          MISTAKE_TYPES.map(function(m){
            return e('div', {key:m.id, className:'coach-tr', role:'row'},
              e('span', {role:'cell', className:'coach-name'}, e('span', null, m.icon + ' ' + m.short), e(Bar, {value:pct(all[m.id], max), tone:m.id === top ? 'amber' : ''})),
              e('span', {role:'cell', className:'num'}, String(wk[m.id])), e('span', {role:'cell', className:'num'}, String(mo[m.id])), e('span', {role:'cell', className:'num'}, String(all[m.id])));
          })))) : null,
    e('div', {className:'stack'},
      e('h2', null, 'Coaching tips for each mistake type'),
      MISTAKE_TYPES.filter(function(m){ return m.id !== top; }).map(function(m){
        return e('details', {key:m.id, className:'panel coach-more'},
          e('summary', null, e('b', null, m.icon + ' ' + m.name), all[m.id] ? e('span', {className:'small muted num'}, ' · ' + all[m.id]) : null),
          e('ul', {className:'debrief'}, m.tips.map(function(t, i){ return e('li', {key:i}, t); })),
          action(m.id));
      })),
    e('div', {className:'panel'}, e('h2', {style:{margin:0}}, 'Settings'), e(CoachToggle, {on:on, setOn:props.setCoachOn})),
    e('p', {className:'note'}, 'Your mistake reasons are saved with your progress, and synced to your account when you’re logged in. Resetting everything (or a course) in Me › Settings › Your data also clears them.'));
}
