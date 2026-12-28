/* RNJoy Prep: Care Plans (Simulate tab): 6 worked care plans that follow the nursing process, and "Build it yourself",
 * where students pick the cues, diagnosis, interventions and evaluation and get feedback on each choice. */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26000); }, 1000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

/* ================= CARE PLANS ================= */
var CARE_PLANS = RNJOY.CARE_PLANS;   /* content: data/care-plans.js */
var CARE_BY = {};
CARE_PLANS.forEach(function(c){ CARE_BY[c.id] = c; });
/* The four choice steps. many: pick every correct option; otherwise pick one. */
var CARE_STEPS = [
  {k:'cues', name:'Cues', ask:'Which cues matter for this client’s main problem? Pick all that apply.', many:true},
  {k:'dx', name:'Nursing diagnosis', ask:'Which nursing diagnosis fits these cues best?', many:false},
  {k:'ints', name:'Interventions', ask:'Which interventions belong in the plan? Pick all that apply.', many:true},
  {k:'eval', name:'Evaluation', ask:'Which statement best shows the goals were met?', many:false}
];
/* Score for one step: right picks minus wrong picks (never below 0), out of the number of right options. */
function careStepScore(opts, picked){
  var right = opts.filter(function(o){ return o[1]; }).length, got = 0;
  opts.forEach(function(o, i){ if (picked[i]) got += o[1] ? 1 : -1; });
  return {got:Math.max(0, got), max:right};
}

function CareSection(props){
  return e('div', {className:'panel'}, e('span', {className:'eyebrow'}, props.step), e('h2', {style:{margin:0}}, props.title), props.children);
}

function CarePlanRead(props){
  var c = props.plan;
  return e(React.Fragment, null,
    e(CareSection, {step:'1 · Assessment', title:'Cues'},
      e('h3', null, 'Subjective (what the client says)'), e('ul', {className:'debrief'}, c.subj.map(function(t, i){ return e('li', {key:i}, t); })),
      e('h3', null, 'Objective (what you see and measure)'), e('ul', {className:'debrief'}, c.obj.map(function(t, i){ return e('li', {key:i}, t); }))),
    e(CareSection, {step:'2 · Diagnosis', title:'Nursing diagnosis'}, e('p', null, c.dx)),
    e(CareSection, {step:'3 · Planning', title:'Goals'}, e('ul', {className:'debrief'}, c.goals.map(function(t, i){ return e('li', {key:i}, t); }))),
    e(CareSection, {step:'4 · Implementation', title:'Interventions and reasons'},
      e('ol', {className:'care-ints'}, c.ints.map(function(x, i){ return e('li', {key:i}, e('b', null, x[0]), e('span', {className:'small muted'}, 'Why: ' + x[1])); }))),
    e(CareSection, {step:'5 · Evaluation', title:'Evaluation'}, e('ul', {className:'debrief'}, c.evals.map(function(t, i){ return e('li', {key:i}, t); }))),
    e('button', {className:'btn btn-primary btn-block', onClick:props.onBuild}, 'Now build it yourself'));
}

function CarePlanBuild(props){
  var c = props.plan;
  var ss = useState(0); var si = ss[0], setSi = ss[1];   /* step index; CARE_STEPS.length = summary */
  var sp = useState({}); var picks = sp[0], setPicks = sp[1];   /* step key -> {option index: true} */
  var sc = useState({}); var checked = sc[0], setChecked = sc[1];   /* step key -> true once checked */
  function top(){ try { window.scrollTo(0, 0); } catch (err) {} }
  if (si >= CARE_STEPS.length) {
    var tot = CARE_STEPS.map(function(s){ return careStepScore(c.build[s.k], picks[s.k] || {}); });
    var got = tot.reduce(function(a, x){ return a + x.got; }, 0), max = tot.reduce(function(a, x){ return a + x.max; }, 0);
    return e(React.Fragment, null,
      e('div', {className:'panel'},
        e('span', {className:'eyebrow'}, 'Build it yourself · Results'),
        e('div', {className:'big num'}, got + '/' + max),
        e('p', null, pct(got, max) >= 80 ? 'Strong clinical reasoning. Your plan matches the key parts of the nursing process.' : pct(got, max) >= 50 ? 'A good start. Read the feedback on the steps you missed, then compare with the full plan.' : 'Keep practicing. Read the full plan, then try building it again.')),
      e('div', {className:'panel'}, CARE_STEPS.map(function(s, i){
        return e('div', {key:s.k, className:'toprow'}, e('span', null, s.name), e('span', {className:'small muted num'}, tot[i].got + '/' + tot[i].max), e(Bar, {value:pct(tot[i].got, tot[i].max), tone:tot[i].got === tot[i].max ? 'good' : 'amber'}));
      })),
      e('div', {className:'btn-pair'},
        e('button', {className:'btn btn-ghost', onClick:props.onRead}, 'See the full plan'),
        e('button', {className:'btn btn-primary', onClick:function(){ setSi(0); setPicks({}); setChecked({}); top(); }}, 'Try again')));
  }
  var step = CARE_STEPS[si], opts = c.build[step.k], p = picks[step.k] || {}, done = !!checked[step.k];
  var any = Object.keys(p).length > 0, sco = done ? careStepScore(opts, p) : null;
  function pick(i){
    if (done) return;
    setPicks(function(cur){   /* from the latest picks, so quick taps all count */
      var was = cur[step.k] || {}, n = step.many ? Object.assign({}, was) : {};
      if (was[i]) delete n[i]; else n[i] = true;
      var all = Object.assign({}, cur); all[step.k] = n; return all;
    });
  }
  return e(React.Fragment, null,
    e('div', {className:'progress-line'}, e('i', {style:{width:pct(si + (done ? 1 : 0), CARE_STEPS.length) + '%'}})),
    e('span', {className:'small muted num'}, 'Step ' + (si + 1) + ' of ' + CARE_STEPS.length + ' · ' + step.name),
    si === 0 ? e('div', {className:'panel'}, e('p', {className:'small'}, c.story),
      e('p', {className:'small muted'}, 'Subjective: ' + c.subj.join(' ')),
      e('p', {className:'small muted'}, 'Objective: ' + c.obj.join('; ') + '.')) : null,
    si > 0 ? e('p', {className:'small muted'}, e('b', null, 'Diagnosis: '), si > 1 ? c.dx : 'choose one below.') : null,
    e('p', {className:'stem'}, step.ask),
    e('div', {className:'opts', role:'group', 'aria-label':step.name}, opts.map(function(o, i){
      var on = !!p[i], cls = 'opt';
      if (!done && on) cls += ' picked';
      if (done) cls += o[1] ? (on ? ' correct' : ' partial') : (on ? ' wrong' : ' dim');
      return e('button', {key:c.id + step.k + i, className:cls, disabled:done, 'aria-pressed':on, onClick:function(){ pick(i); }},
        e('span', {className:'opt-top'}, e('span', {className:'letter'}, done ? (o[1] ? (on ? '✓' : '!') : (on ? '✕' : '·')) : (step.many ? (on ? '✓' : '') : String.fromCharCode(65 + i))), e('span', null, o[0])),
        done && (on || o[1]) ? e('span', {className:'why'}, o[1] && !on ? e('b', {className:'ok'}, 'You missed this one. ') : null, o[2]) : null);   /* the feedback text starts with its own "Yes:" or "Not quite:" */
    })),
    done ? e('div', {className:'verdict ' + (sco.got === sco.max ? 'good' : sco.got ? 'amber-v' : 'bad')},
      sco.got === sco.max ? '✓ All correct.' : step.many ? '◐ ' + sco.got + ' of ' + sco.max + ' points. Read the feedback on each option.' : '✕ Not the best choice. Read why above.') : null,
    done ? e('button', {className:'btn btn-primary btn-block', onClick:function(){ setSi(si + 1); top(); }}, si + 1 >= CARE_STEPS.length ? 'See my results' : 'Next step')
      : e('button', {className:'btn btn-primary btn-block', disabled:!any, onClick:function(){ var x = Object.assign({}, checked); x[step.k] = true; setChecked(x); }}, 'Check my answer'),
    step.many && !done ? e('p', {className:'small muted'}, 'Wrong picks take a point off, so choose carefully.') : null);
}

function CarePlans(props){
  var v = props.view, setView = props.setView;
  function go(x){ setView(Object.assign({run:(v.run || 0) + 1}, x)); try { window.scrollTo(0, 0); } catch (err) {} }
  var c = v.id ? CARE_BY[v.id] : null;
  if (c) return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ go({id:null}); }, label:'Care plans'}),
    e('section', {className:'shift plan-hero'},
      e('span', {className:'eyebrow'}, 'Care plan · ' + c.setting),
      e('h1', null, c.icon + ' ' + c.title),
      e('p', null, c.patient)),
    e('div', {className:'chips', role:'group', 'aria-label':'Mode'},
      e('button', {className:'chip', 'aria-pressed':v.mode !== 'build', onClick:function(){ go({id:c.id, mode:'read'}); }}, 'Read the plan'),
      e('button', {className:'chip', 'aria-pressed':v.mode === 'build', onClick:function(){ go({id:c.id, mode:'build'}); }}, '✎ Build it yourself')),
    v.mode === 'build' ? e(CarePlanBuild, {key:c.id + '-' + v.run, plan:c, onRead:function(){ go({id:c.id, mode:'read'}); }})
      : e(React.Fragment, null, e('p', null, c.story), e(CarePlanRead, {plan:c, onBuild:function(){ go({id:c.id, mode:'build'}); }})),
    e('div', {className:'stack'},
      e('h2', null, 'Keep practicing'),
      e('div', {className:'row', style:{flexWrap:'wrap'}},
        c.caseId && CASE[c.caseId] ? e('button', {className:'chip', onClick:function(){ props.openCase(c.caseId); }}, 'Patient case: ' + CASE[c.caseId].title) : null,
        c.prep && PREP_DXBY[c.prep] ? e('button', {className:'chip', onClick:function(){ props.openPrep(c.prep); }}, 'Prep sheet: ' + PREP_DXBY[c.prep].name) : null,
        c.topic && DECK[c.topic] ? e('button', {className:'chip', onClick:function(){ props.startCards(c.topic); }}, 'Flashcards: ' + DECK[c.topic].name) : null)),
    e('p', {className:'note'}, 'Every item is fact-checked against current US nursing references. Always follow your school’s teaching and your facility’s policies. All clients are fictional. Follow your school’s care plan format.'));
  return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ props.go('simulate'); }, label:'Simulate'}),
    e(Heading, {eyebrow:'Simulate · Care Plans', title:'Care plans, step by step', sub:'Six fictional clients, each worked through the nursing process: cues, nursing diagnosis, goals, interventions with reasons, and evaluation. Then build each one yourself.'}),
    semPN() && rnOnlyTool('careplans') ? e('div', {className:'panel stack', style:{gap:'8px'}}, e(RnLevel),
      e('p', {className:'small', style:{margin:0}}, 'The RN develops the plan of care. LPN/LVNs contribute to it and update it with the data they collect. Working through these is optional practice for you.'), e(PnScopeNote)) : null,
    e('ol', {className:'steps small muted'}, ['Assessment: cues', 'Diagnosis', 'Planning: goals', 'Implementation: interventions and reasons', 'Evaluation'].map(function(t){ return e('li', {key:t}, t); })),
    e('div', {className:'list'}, CARE_PLANS.map(function(x){
      return e('button', {key:x.id, className:'li', onClick:function(){ go({id:x.id, mode:'read'}); }},
        e('span', {className:'arcade-icon', 'aria-hidden':'true'}, x.icon),
        e('span', {className:'grow'}, e('b', null, x.title), e('span', {className:'small muted'}, x.patient + ' · ' + x.setting)),
        e('span', {className:'chev', 'aria-hidden':'true'}, '›'));
    })),
    e('p', {className:'note'}, 'Every item is fact-checked against current US nursing references. Always follow your school’s teaching and your facility’s policies. All clients are fictional. Clinical Prep Buddy also gives a short care plan outline for each diagnosis you pick.'),
    e('p', {className:'small'}, e('a', {href:'care-plans/'}, 'More care plans: 10 free written plans')));   /* the public pages (scripts/build-learn.js), same window like the About links */
}
