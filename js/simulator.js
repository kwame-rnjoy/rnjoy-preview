/* RNJoy Prep: Simulator: vitals panel and choose-your-path cases. */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26000); }, 1000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

/* ================= SIMULATE: choose-your-path cases (fictional patients) ================= */
var CASES = RNJOY.CASES;   /* content: data/simulator-cases.js */
var CASE = {};
CASES.forEach(function(c){ CASE[c.id] = c; });

/* Temperatures are stored in °C and always shown as °F first, then °C. */
function cToF(c){ return (Math.round((c * 9 / 5 + 32) * 10) / 10).toFixed(1); }
function tempText(c){ return cToF(c) + ' °F (' + c.toFixed(1) + ' °C)'; }
var VLIMITS = {hr:[30,180], sbp:[50,220], dbp:[25,130], rr:[6,45], spo2:[70,100], temp:[34,41.5], pain:[0,10], glu:[20,400], pef:[50,800], co2:[20,110], wt:[30,200], learn:[0,100], ebl:[0,5000], hgb:[3,18], poss:[1,4], k:[2,9], crt:[1,8], gcs:[3,15], ciwa:[0,67], fhr:[50,210]};
function applyVitals(cur, opt, limits){
  var n = Object.assign({}, cur);
  var set = opt.set || {}, v = opt.v || {};
  Object.keys(set).forEach(function(k){ n[k] = set[k]; });
  Object.keys(v).forEach(function(k){
    if (n[k] == null) return;
    var x = n[k] + v[k];
    var lim = (limits && limits[k]) || VLIMITS[k];
    if (lim) x = Math.max(lim[0], Math.min(lim[1], x));
    n[k] = (k === 'temp' || k === 'hgb' || k === 'k') ? Math.round(x * 10) / 10 : Math.round(x);
  });
  return n;
}
function mapOf(v){ return Math.round((v.sbp + 2 * v.dbp) / 3); }
function flagOf(k, val, v, norms){
  if (val == null) return false;
  var nm = norms || {};
  if (k === 'hr') return nm.hr ? (val < nm.hr[0] || val > nm.hr[1]) : (val < 60 || val > 100);
  if (k === 'bp') return nm.sbp ? (v.sbp < nm.sbp[0] || v.sbp > nm.sbp[1]) : (v.sbp < 90 || v.sbp > 160 || v.dbp > 100);
  if (k === 'rr') return nm.rr ? (val < nm.rr[0] || val > nm.rr[1]) : (val < 12 || val > 20);
  if (k === 'spo2') return val < 94;
  if (k === 'temp') return val < 36 || val > 38;
  if (k === 'pain') return val >= 7;
  if (k === 'glu') return nm.glu ? (val < nm.glu[0] || val > nm.glu[1]) : (val < 70 || val > 180);   /* norms.glu: e.g. a newborn's range */
  if (k === 'map') return val < 65;
  if (k === 'pef') return v.pefBest ? val < 0.8 * v.pefBest : false;
  if (k === 'co2') return val > 45 || val < 35;
  if (k === 'ebl') return val >= 500;
  if (k === 'hgb') return val < 12;
  if (k === 'poss') return val >= 3;
  if (k === 'k') return val > 5.0 || val < 3.5;
  if (k === 'crt') return val > 2;
  if (k === 'learn') return val < 70;
  if (k === 'gcs') return val < 15;
  if (k === 'ciwa') return val >= 10;
  if (k === 'fhr') return val < 110 || val > 160;
  if (k === 'wt') return v.wtBase ? val >= v.wtBase + 1 : false;
  return false;
}

function VitalsPanel(props){
  var v = props.vitals, prev = props.prev, extra = props.extra;
  function delta(k, val){
    if (!prev || prev[k] == null || val == null) return null;
    var d = k === 'map' ? val - mapOf(prev) : val - prev[k];
    if (k === 'temp' || k === 'hgb' || k === 'k') d = Math.round(d * 10) / 10;
    if (!d) return null;
    if (k === 'temp') return e('span', {className:'vd'}, e('span', {className:'nw'}, (d > 0 ? '▲' : '▼') + (Math.round(Math.abs(d) * 18) / 10).toFixed(1) + ' °F'), ' ', e('span', {className:'nw'}, '(' + Math.abs(d).toFixed(1) + ' °C)'));
    return e('span', {className:'vd'}, (d > 0 ? '▲' : '▼') + Math.abs(d));
  }
  var items = [
    {k:'hr', label:'Heart rate', val:v.hr, unit:'bpm'},
    {k:'bp', label:'Blood pressure', val:v.sbp + '/' + v.dbp, unit:'mmHg', d:delta('sbp', v.sbp)},
    {k:'rr', label:'Resp. rate', val:v.rr, unit:'/min'},
    {k:'spo2', label:'SpO₂', val:v.spo2, unit:'%'},
    {k:'temp', label:'Temp', val:cToF(v.temp), unit:'°F', sub:'(' + v.temp.toFixed(1) + ' °C)', raw:v.temp}
  ];
  if (extra === 'pain') items.push({k:'pain', label:'Pain', val:v.pain, unit:'/10'});
  if (extra === 'map') items.push({k:'map', label:'MAP', val:mapOf(v), unit:'mmHg'});
  if (extra === 'learn') items.push({k:'learn', label:'Understanding', val:v.learn, unit:'%'});
  if (extra === 'crt') items.push({k:'crt', label:'Cap. refill', val:v.crt, unit:'sec'});
  if (extra === 'gcs') items.push({k:'gcs', label:'GCS', val:v.gcs, unit:'/15'});
  if (extra === 'fhr') items.push({k:'fhr', label:'Fetal HR', val:v.fhr, unit:'bpm'});
  if (extra === 'ciwa') items.push({k:'ciwa', label:'CIWA-Ar', val:v.ciwa, unit:'score'});
  if (extra === 'ebl') items.push({k:'ebl', label:'Blood loss', val:v.ebl, unit:'mL'});
  if (extra === 'hgb') items.push({k:'hgb', label:'Hemoglobin', val:v.hgb.toFixed(1), unit:'g/dL', raw:v.hgb});
  if (extra === 'poss') items.push({k:'poss', label:'Sedation (POSS)', val:v.poss, unit:'/4'});
  if (extra === 'k') items.push({k:'k', label:'Potassium', val:v.k.toFixed(1), unit:'mEq/L', raw:v.k});
  if (extra === 'co2') items.push({k:'co2', label:'PaCO₂', val:v.co2, unit:'mmHg'});
  if (extra === 'wt') items.push({k:'wt', label:'Weight', val:v.wt, unit:'kg' + (v.wtBase ? ' (usual ' + v.wtBase + ')' : '')});
  if (extra === 'pef') items.push({k:'pef', label:'Peak flow', val:v.pef, unit:'L/min' + (v.pefBest ? ' (best ' + v.pefBest + ')' : '')});
  if (extra === 'glu') items.push({k:'glu', label:'Glucose', val:v.glu == null ? 'Not checked' : v.glu, unit:v.glu == null ? '' : 'mg/dL', raw:v.glu});
  return e('div', {className:'vitals num', 'aria-label':'Vital signs'}, items.map(function(it){
    var raw = it.raw !== undefined ? it.raw : it.val;
    var flagged = flagOf(it.k, raw, v, props.norms);
    var d = it.d !== undefined ? it.d : delta(it.k, raw);
    return e('div', {key:it.k, className:'vital' + (flagged ? ' flag' : '')},
      e('span', {className:'vl'}, it.label),
      e('span', {className:'vv'}, String(it.val), it.unit ? e('small', null, ' ' + it.unit) : null),
      it.sub ? e('span', {className:'vs'}, it.sub) : null,
      d);
  }));
}

/* Patient cases: body-system chips from the cases' own topic tags. A few tags that mean the same system share a chip. */
var CASE_SYS_SAME = {'Cardiovascular':'Cardiac', 'Infection control':'Infection'};
var CASE_SYS_FIRST = ['Cardiac', 'Respiratory', 'Neuro', 'Infection', 'Diabetes'];
function caseSystem(c){ return CASE_SYS_SAME[c.topic] || c.topic; }
function caseSystems(){
  var n = {};
  CASES.forEach(function(c){ var s = caseSystem(c); n[s] = (n[s] || 0) + 1; });
  var names = Object.keys(n).sort(function(a, b){
    var ia = CASE_SYS_FIRST.indexOf(a), ib = CASE_SYS_FIRST.indexOf(b);
    if (ia !== -1 || ib !== -1) return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    return n[b] - n[a] || a.localeCompare(b);
  });
  return [{id:'all', name:'All', n:CASES.length}].concat(names.map(function(s){ return {id:s, name:s, n:n[s]}; }));
}
function SimHome(props){
  return e(React.Fragment, null,
    e(Heading, {eyebrow:'Simulate', title:'Practice real situations', sub:'Patient cases, full shifts, connected stories and charting practice. All patients are fictional.'}),
    props.openPractice ? e(PxCard, {data:props.data, onClick:props.openPractice}) : null,
    props.openCrash ? e(CrashTile, {onClick:props.openCrash, sub:CRASH.length + ' patients. What do you do FIRST?'}) : null,
    e('button', {className:'arcade-entry', onClick:props.openCases},
      e(Icon3, {name:'patient-cases'}),
      e('span', {className:'grow-text'}, e('b', null, 'Patient cases'), e('span', {className:'small muted'}, CASES.length + ' cases. Watch your choices play out.')),
      e('span', {className:'chev', 'aria-hidden':'true'}, '›')),
    e('button', {className:'arcade-entry', onClick:props.openPrep},
      e(Icon3, {name:'clinical-prep'}),
      e('span', {className:'grow-text'}, e('b', null, 'Clinical Prep Buddy', ' ', lockMark(featureLocked('prep'))), e('span', {className:'small muted'}, 'Build a prep sheet for your clinical day.')),
      e('span', {className:'chev', 'aria-hidden':'true'}, '›')),
    e('button', {className:'arcade-entry', onClick:props.openCarePlans},
      e(Icon3, {name:'care-plans'}),
      e('span', {className:'grow-text'}, e('b', null, 'Care Plans', ' ', lockMark(featureLocked('careplans'))), e('span', {className:'small muted'}, 'Study ' + CARE_PLANS.length + ' care plans, then build one.')),
      e('span', {className:'chev', 'aria-hidden':'true'}, '›')),
    e('button', {className:'arcade-entry', onClick:props.openShifts},
      e(Icon3, {name:'shift-mode'}),
      e('span', {className:'grow-text'}, e('b', null, 'Shift Mode', ' ', lockMark(featureLocked('shifts'))), e('span', {className:'small muted'}, SHIFTS.length + ' shifts of 4 patients. Who comes first?')),
      e('span', {className:'chev', 'aria-hidden':'true'}, '›')),
    e('button', {className:'arcade-entry', onClick:props.openStories},
      e(Icon3, {name:'patients-follow'}),
      e('span', {className:'grow-text'}, e('b', null, 'Patients You Follow', ' ', lockMark(FEATURES.patientsYouFollow ? !isPremium() : featureLocked('stories'))), e('span', {className:'small muted'}, FEATURES.patientsYouFollow ? STORIES.length + ' patients. Your choices carry forward.' : 'Mr. Johnson and Ms. Brown, 3 chapters each.')),
      e('span', {className:'chev', 'aria-hidden':'true'}, '›')),
    e('button', {className:'arcade-entry', onClick:function(){ props.go('document'); }},
      e(Icon3, {name:'document'}),
      e('span', {className:'grow-text'}, e('b', null, 'Document', ' ', lockMark(featureLocked('document'))), e('span', {className:'small muted'}, 'Charting, Chart Detective and SBAR.')),
      e('span', {className:'chev', 'aria-hidden':'true'}, '›')));
}

/* Patient cases: their own page, opened from the Simulate tile. Body-system chips and a search box. */
function CaseList(props){
  var best = props.data.simBest || {};
  var sys = props.sys || 'all', q = props.q || '', qq = q.trim().toLowerCase();
  if (sys !== 'all' && !CASES.some(function(c){ return caseSystem(c) === sys; })) sys = 'all';   /* e.g. after switching RN / PN */
  var shown = CASES.filter(function(c){
    return (sys === 'all' || caseSystem(c) === sys) && (!qq || (c.title + ' ' + c.topic + ' ' + c.patient + ' ' + c.blurb).toLowerCase().indexOf(qq) !== -1);
  });
  return e(React.Fragment, null,
    e(BackBtn, {onClick:props.onExit, label:'Simulate'}),
    e(Heading, {eyebrow:'Simulate', title:'Patient cases', sub:'Read the story, check the vitals, and make the call at each step. Your choices change how the patient does.'}),
    e(ChipScroll, {label:'Body system', picked:sys}, caseSystems().map(function(x){
      return e('button', {key:x.id, className:'chip', 'aria-pressed':sys === x.id, onClick:function(){ props.setSys(x.id); }}, x.name, e('span', {className:'chip-n num'}, String(x.n)));
    })),
    e('div', {className:'search topic-filter'},
      e('label', {className:'sr-only', htmlFor:'case-filter'}, 'Search patient cases'),
      e('span', {className:'search-ic', 'aria-hidden':'true'}, e(NavIcon, {name:'search', className:'search-svg'})),
      e('input', {id:'case-filter', type:'search', className:'search-input', placeholder:'Search patient cases', autoComplete:'off', value:q, onChange:function(ev){ props.setQ(ev.target.value); }}),
      q ? e('button', {type:'button', className:'search-clear', 'aria-label':'Clear search', onMouseDown:keepCursor, onClick:function(){ props.setQ(''); }}, '✕') : null),
    shown.length ? null : e('p', {className:'small muted'}, 'No patient cases match. Try a shorter word or another body system.'),
    e('div', {className:'list'}, shown.map(function(c){
      var b = best[c.id];
      return e('button', {key:c.id, className:'li', onClick:function(){ props.start(c.id); }},
        e('span', {className:'grow'},
          e('span', {className:'row between'}, e('b', null, c.title, ' ', lockMark(!caseFree(c.id))), e('span', {className:'pill'}, c.topic)),
          e('span', {className:'small muted'}, c.patient + ' · ' + c.blurb),
          e('span', {className:'small muted num'}, b != null ? 'Best score: ' + b + '%' : 'Not tried yet')));
    })),
    e('p', {className:'note'}, 'All patients in these cases are fictional. The cases are simplified for learning, so always follow your facility’s protocols and your provider’s orders.'));
}

function CaseRun(props){
  var c = CASE[props.caseId];
  var s1 = useState('intro'); var phase = s1[0], setPhase = s1[1];
  var s2 = useState(0); var idx = s2[0], setIdx = s2[1];
  var s3 = useState(c.vitals); var vitals = s3[0], setVitals = s3[1];
  var s4 = useState(null); var prev = s4[0], setPrev = s4[1];
  var s5 = useState(-1); var picked = s5[0], setPicked = s5[1];
  var s6 = useState([]); var hist = s6[0], setHist = s6[1];
  var s7 = useState(c.looks); var status = s7[0], setStatus = s7[1];
  var step = c.steps[idx];
  var opts = useMemo(function(){ return step ? shuffle(step.o) : []; }, [idx]);

  function choose(k){
    if (picked !== -1) return;
    var o = opts[k];
    var best = step.o.reduce(function(m, x){ return x.p > m.p ? x : m; }, step.o[0]);
    setPicked(k);
    setPrev(vitals);
    setVitals(applyVitals(vitals, o, c.limits));
    setStatus(o.s);
    setHist(hist.concat([{q:step.q, chose:o.t, p:o.p, fb:o.fb, best:best.t, bestFb:best.fb}]));
  }
  function next(){
    if (idx + 1 >= c.steps.length) {
      var pts = hist.reduce(function(s, h){ return s + h.p; }, 0);
      props.onDone(c.id, pct(pts, c.steps.length * 2));
      setPhase('end');
    } else { setIdx(idx + 1); setPicked(-1); }
    try { window.scrollTo(0, 0); } catch (err) {}
  }

  if (phase === 'intro') {
    return e(React.Fragment, null,
      e(BackBtn, {onClick:props.onExit, label:props.exitLabel || 'Cases'}),
      e('div', {className:'stack', style:{gap:'8px'}},
        e('div', {className:'row between'}, e('span', {className:'eyebrow'}, 'Case · ' + c.topic), e('span', {className:'row'}, e(StarBtn, {type:'case', id:c.id}), e(ReportLink, {kind:'case', id:c.id, title:c.title}))),
        e('h1', null, c.title),
        e('p', {className:'muted'}, c.patient + ' (fictional)')),
      props.previously ? e('div', {className:'panel prev-panel'}, e('span', {className:'eyebrow'}, props.previously.title), e('p', null, props.previously.text), props.previously.result ? e('p', {className:'small num'}, props.previously.result) : null) : null,
      e('div', {className:'panel'}, e('h3', null, props.previously ? 'Today' : 'The story'), e('p', null, c.story)),
      e('div', {className:'panel'}, e('h3', null, 'How the patient looks'), e('p', null, c.looks)),
      e('div', {className:'stack'}, e('h3', null, 'Vital signs'), e(VitalsPanel, {vitals:vitals, prev:null, extra:c.extra, norms:c.norms})),
      e('button', {className:'btn btn-primary btn-block', onClick:function(){ setPhase('step'); }}, 'Begin the case'));
  }

  if (phase === 'end') {
    var pts = hist.reduce(function(s, h){ return s + h.p; }, 0);
    var max = c.steps.length * 2, p = pct(pts, max);
    var rating = p >= 80 ? 'Strong, safe care' : p >= 50 ? 'Safe, with some gaps' : 'Unsafe: review the debrief';
    var outcome = p >= 80 ? c.outcome.good : p >= 50 ? c.outcome.mid : c.outcome.bad;
    return e(React.Fragment, null,
      e(BackBtn, {onClick:props.onExit, label:props.exitLabel || 'Cases'}),
      e('div', {className:'panel'},
        e('div', {className:'row between'}, e('span', {className:'eyebrow'}, c.title + ' · Debrief'), e('span', {className:'row'}, e(StarBtn, {type:'case', id:c.id}), e(ReportLink, {kind:'case', id:c.id, title:c.title}))),
        e('div', {className:'big num'}, pts + '/' + max),
        e('p', {className:'muted num'}, p + '% · ' + rating),
        e('p', null, outcome)),
      e('div', {className:'stack'}, e('h3', null, 'Final vital signs'), e(VitalsPanel, {vitals:vitals, prev:c.vitals, extra:c.extra, norms:c.norms})),
      e('div', {className:'stack'},
        e('h2', null, 'What a strong nurse would do'),
        e('div', {className:'panel'}, e('ul', {className:'debrief'}, c.debrief.map(function(d, i){ return e('li', {key:'d' + i}, d); })))),
      e('div', {className:'stack'},
        e('h2', null, 'Your choices, step by step'),
        e('div', {className:'list'}, hist.map(function(h, i){
          return e('div', {key:'h' + i, className:'li review'},
            e('span', {className:'grow'},
              e('span', {className:'row between'}, e('b', null, 'Step ' + (i + 1)), e('span', {className:'pill' + (h.p === 2 ? ' good' : h.p === 1 ? ' amber' : ' bad')}, h.p === 2 ? 'Best choice' : h.p === 1 ? 'Partly right' : 'Unsafe')),
              e('span', {className:'small muted'}, h.q),
              e('span', null, 'You chose: ' + h.chose),
              h.p === 2 ? e('span', {className:'small'}, h.fb)
                : e('span', {className:'small'}, e('b', null, 'Best choice: '), h.best + '. ' + h.bestFb)));
        }))),
      e('div', {className:'btn-pair'},
        e('button', {className:'btn btn-ghost', onClick:props.onExit}, props.otherLabel || 'Other cases'),
        e('button', {className:props.onNext ? 'btn btn-ghost' : 'btn btn-primary', onClick:props.onRestart}, 'Try again')),
      props.onNext ? e('button', {className:'btn btn-primary btn-block', onClick:props.onNext}, props.nextLabel) : null);
  }

  var shown = picked !== -1;
  var letters = ['A','B','C','D'];
  var lastP = shown ? opts[picked].p : -1;
  return e(React.Fragment, null,
    e('div', {className:'row between'},
      e(BackBtn, {onClick:props.onExit, label:props.exitLabel || 'Cases'}),
      e('span', {className:'small muted num'}, 'Step ' + (idx + 1) + ' of ' + c.steps.length)),
    e('div', {className:'progress-line'}, e('i', {style:{width:pct(idx + (shown ? 1 : 0), c.steps.length) + '%'}})),
    e('div', {className:'row between'},
      e('span', {className:'pill'}, c.patient),
      shown ? e('span', {className:'pill' + (lastP === 2 ? ' good' : lastP === 1 ? ' amber' : ' bad')}, lastP === 2 ? 'Improving' : lastP === 1 ? 'Holding' : 'Getting worse') : null),
    e(VitalsPanel, {vitals:vitals, prev:shown ? prev : null, extra:c.extra, norms:c.norms}),
    e(ReportLink, {kind:'case', id:c.id + ' step ' + (idx + 1), title:c.title}),
    e('p', {className:'status small'}, status),
    e('p', {className:'stem'}, step.q),
    e('div', {className:'opts'}, opts.map(function(o, k){
      var cls = 'opt';
      if (shown) cls += k === picked ? (o.p === 2 ? ' correct' : o.p === 1 ? ' partial' : ' wrong') : ' dim';
      return e('button', {key:'s' + idx + '-' + k, className:cls, disabled:shown, onClick:function(){ choose(k); }},
        e('span', {className:'opt-top'},
          e('span', {className:'letter'}, letters[k]),
          e('span', null, o.t)),
        shown && k === picked ? e('span', {className:'why'},
          e('b', {className:o.p === 2 ? 'ok' : 'no'}, o.p === 2 ? 'Good call: ' : o.p === 1 ? 'Partly right: ' : 'Unsafe: '), o.fb) : null);
    })),
    shown ? e('button', {className:'btn btn-primary btn-block', onClick:next}, idx + 1 >= c.steps.length ? 'See the debrief' : 'Next step') : null);
}

function Simulate(props){
  var plan = React.useContext(PlanCtx);
  var s = useNavState('sim.case', null); var caseId = s[0], setCaseId = s[1];   /* the open patient case (Back returns to the list) */
  var r = useState(0); var run = r[0], setRun = r[1];
  var sm = useNavState('sim.shift', false); var shiftMode = sm[0], setShiftMode = sm[1];
  var cl = useNavState('sim.cases', false); var casesOpen = cl[0], setCasesOpen = cl[1];   /* the Patient cases page */
  var sy = useNavState('sim.story', false); var storyMode = sy[0], setStoryMode = sy[1];
  var fs = useNavState('sim.sys', 'all', {quiet:true}); var sys = fs[0], setSys = fs[1];   /* Patient cases: the body system chip and the search word */
  var fq = useNavState('sim.q', '', {quiet:true}); var q = fq[0], setQ = fq[1];
  if (storyMode || storyResume) return e(FEATURES.patientsYouFollow ? StoryMode : StoryModeClassic, {data:props.data, onDone:props.onStoryDone, openCards:props.openCards, openDive:props.openDive, startQuiz:props.startQuiz, onExit:function(){ setStoryMode(false); }});
  if (shiftMode) return e(ShiftMode, {data:props.data, onDone:props.onShiftDone, onExit:function(){ setShiftMode(false); }});
  var startCase = function(id){ if (!caseFree(id)) { plan.showLocked('sims', 'simulate', 'This patient case is Premium', 'On the Free plan you get one patient case in each course, and every Foundations case.'); return; } setCaseId(id); setRun(run + 1); };
  if (!caseId && casesOpen) return e(CaseList, {data:props.data, sys:sys, setSys:setSys, q:q, setQ:setQ, start:startCase, onExit:function(){ setCasesOpen(false); }});
  if (!caseId) return e(SimHome, {data:props.data, go:props.go, openCases:function(){ setCasesOpen(true); }, openPrep:props.openPrep, openCarePlans:props.openCarePlans, openShifts:function(){ if (featureLocked('shifts')) plan.showLocked('shifts', 'simulate'); else setShiftMode(true); },
    openStories:function(){ if (!FEATURES.patientsYouFollow && featureLocked('stories')) plan.showLocked('stories', 'simulate'); else setStoryMode(true); }, openCrash:props.openCrash, openPractice:props.openPractice});
  return e(CaseRun, {key:caseId + '-' + run, caseId:caseId, onDone:props.onCaseDone,
    onExit:function(){ setCaseId(null); }, onRestart:function(){ setRun(run + 1); }});
}
