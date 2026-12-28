/* RNJoy Prep: Clinical Prep Buddy. Students pick their assigned client's diagnoses and medicines from lists
 * (never any personal details) and get a prep sheet: med cards, priority assessments, a care plan outline
 * and questions an instructor might ask. Sheets can be saved (diagnosis and medicine ids only) and printed. */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 25000); }, 2000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

/* ================= CLINICAL PREP BUDDY ================= */
var PREP_MEDS = RNJOY.PREP_MEDS;             /* content: data/prep-meds.js */
var PREP_DX = RNJOY.PREP_DX;                 /* content: data/prep-diagnoses.js */
var PREP_GENERAL_ASK = RNJOY.PREP_GENERAL_ASK;
var PREP_MED = {}; PREP_MEDS.forEach(function(m){ PREP_MED[m.id] = m; });
var PREP_DXBY = {}; PREP_DX.forEach(function(d){ PREP_DXBY[d.id] = d; });
var PREP_MAX_DX = 8, PREP_MAX_MEDS = 20, PREP_MAX_SAVED = 30;
var PREP_NOTE = 'Clinical Prep Buddy is a study aid. Check everything against your school’s requirements, your instructor, current drug references and your facility’s policies. Never record names, dates of birth, room numbers or any other client details.';

/* Saved sheets hold only ids from the lists, so nothing typed by the student is ever stored. */
function cleanPrepSheets(list){
  if (!Array.isArray(list)) return [];
  return list.filter(function(s){ return s && typeof s.id === 'string' && Array.isArray(s.dx) && Array.isArray(s.meds); })
    .map(function(s){
      return {id:s.id, saved:typeof s.saved === 'string' ? s.saved : '',
        dx:s.dx.filter(function(id){ return PREP_DXBY[id]; }).slice(0, PREP_MAX_DX),
        meds:s.meds.filter(function(id){ return PREP_MED[id]; }).slice(0, PREP_MAX_MEDS)};
    })
    .filter(function(s){ return s.dx.length || s.meds.length; })
    .slice(0, PREP_MAX_SAVED);
}
function prepTitle(dx, meds){
  var names = dx.map(function(id){ return PREP_DXBY[id].name; });
  var t = names.length ? names.slice(0, 2).join(', ') + (names.length > 2 ? ' + ' + (names.length - 2) + ' more' : '') : 'Medications only';
  return t + ' · ' + meds.length + (meds.length === 1 ? ' med' : ' meds');
}
function sameSheet(a, b){ return a.dx.slice().sort().join() === b.dx.slice().sort().join() && a.meds.slice().sort().join() === b.meds.slice().sort().join(); }

/* Up to 10 floor questions: one at a time from each diagnosis and medicine in turn, topped up with general ones to at least 5. */
function prepQuestions(dx, meds){
  var lists = dx.map(function(id){ return PREP_DXBY[id].ask || []; }).concat(meds.map(function(id){ return PREP_MED[id].ask || []; }));
  var out = roundRobin(lists, 10);
  for (var i = 0; out.length < 5 && i < PREP_GENERAL_ASK.length; i++) out.push(PREP_GENERAL_ASK[i]);
  return out;
}
/* Related app content, matched by whole words in card fronts and question stems. */
function prepKeys(dx, meds){
  var keys = [];
  dx.forEach(function(id){ keys = keys.concat(PREP_DXBY[id].keys || [PREP_DXBY[id].name]); });
  meds.forEach(function(id){ var m = PREP_MED[id]; keys = keys.concat(m.keys || [m.name.split(/[\s(]/)[0]]); });
  return keys.filter(Boolean).map(function(k){ return new RegExp('\\b' + k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i'); });
}
function prepRelated(dx, meds){
  var rx = prepKeys(dx, meds);
  var hit = function(t){ return rx.some(function(r){ return r.test(t); }); };
  return {
    cards:CARDS.filter(function(c){ return hit(c.front); }).slice(0, 30).map(function(c){ return c.id; }),
    questions:QUESTIONS.filter(function(q){ return hit(q.q); }).slice(0, 30).map(function(q){ return q.id; }),
    topics:dx.map(function(id){ return PREP_DXBY[id].topic; }).filter(function(t, i, a){ return DECK[t] && a.indexOf(t) === i; })
  };
}
/* "Show answers when printing" is a class on the sheet itself (print-answers), so it is already set when printing starts. */
function printPrep(){ printArea(); }

function PrepBuddy(props){
  var v = props.view, setView = props.setView;
  var sheets = props.data.prepSheets || [];
  if (v.view === 'pick') return e(PrepPick, {view:v, setView:setView});
  if (v.view === 'sheet') return e(PrepSheet, {view:v, setView:setView, sheets:sheets, onSave:props.onSave, startQuiz:props.startQuiz, openCards:props.openCards, startCards:props.startCards});
  return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ props.go('simulate'); }, label:'Simulate'}),
    e(Heading, {eyebrow:'Clinical Prep Buddy', title:'Prep for your clinical day', sub:'Pick your assigned client’s diagnoses and medications from the lists. You’ll get med cards, priority assessments, a care plan outline and questions your instructor might ask.'}),
    e(PrepNote),
    e('button', {className:'btn btn-primary btn-block', onClick:function(){ setView({view:'pick', dx:[], meds:[]}); }}, '+ New prep sheet'),
    e('div', {className:'stack', style:{gap:'8px'}}, e('h2', null, 'Saved prep sheets'),
      sheets.length ? null : e('p', {className:'muted'}, 'No saved sheets yet. Save a sheet to come back to it or print it later.')),
    sheets.length ? e('div', {className:'list'}, sheets.map(function(s){
      return e('div', {key:s.id, className:'li prep-saved'},
        e('button', {className:'grow prep-open', onClick:function(){ setView({view:'sheet', dx:s.dx, meds:s.meds, savedId:s.id}); }},
          e('b', null, prepTitle(s.dx, s.meds)), e('span', {className:'small muted'}, 'Saved ' + s.saved)),
        e('button', {className:'btn btn-ghost btn-sm', 'aria-label':'Delete prep sheet: ' + prepTitle(s.dx, s.meds), onClick:function(){
          if (window.confirm('Delete this prep sheet?')) props.onDelete(s.id);
        }}, 'Delete'));
    })) : null);
}

function PrepNote(props){
  return e('p', {className:'guide-note prep-note' + (props && props.small ? ' small' : ''), role:'note'}, e('span', {'aria-hidden':'true'}, 'ⓘ'), e('span', null, PREP_NOTE));
}

/* A searchable checklist. The search box only filters the list; its text is never saved or shown on the sheet. */
function PrepList(props){
  var q = useState(''); var term = q[0], setTerm = q[1];
  var t = term.trim().toLowerCase();
  var items = props.items.filter(function(it){ return !t || (it.name + ' ' + (it.cls || it.group || '')).toLowerCase().indexOf(t) !== -1; });
  var groups = [];
  items.forEach(function(it){ var g = it[props.groupBy]; var last = groups[groups.length - 1]; if (last && last.name === g) last.items.push(it); else groups.push({name:g, items:[it]}); });
  var full = props.picked.length >= props.max;
  return e('div', {className:'panel'},
    e('div', {className:'row between'}, e('h2', {style:{margin:0}}, props.title), e('span', {className:'pill'}, props.picked.length + ' chosen')),
    e('div', {className:'search'},
      e('label', {className:'sr-only', htmlFor:props.id}, 'Search ' + props.title.toLowerCase()),
      e('span', {className:'search-ic', 'aria-hidden':'true'}, e(NavIcon, {name:'search', className:'search-svg'})),
      e('input', {id:props.id, type:'search', className:'search-input', placeholder:props.placeholder, autoComplete:'off', spellCheck:false, maxLength:40, value:term, onChange:function(ev){ setTerm(ev.target.value); }}),
      term ? e('button', {type:'button', className:'search-clear', 'aria-label':'Clear search', onMouseDown:keepCursor, onClick:function(){ setTerm(''); }}, '✕') : null),
    props.picked.length ? e('div', {className:'chips'}, props.picked.map(function(id){
      var it = props.byId[id];
      return e('button', {key:id, className:'chip', 'aria-pressed':true, 'aria-label':'Remove ' + it.name, onClick:function(){ props.toggle(id); }}, it.name + ' ✕');
    })) : null,
    full ? e('p', {className:'small muted'}, 'You can choose up to ' + props.max + '.') : null,
    e('div', {className:'prep-scroll'},
      groups.length ? groups.map(function(g){
        return e('div', {key:g.name, className:'stack', style:{gap:'8px'}},
          props.groupBy === 'group' ? e('span', {className:'eyebrow'}, g.name) : null,
          g.items.map(function(it){
            var on = props.picked.indexOf(it.id) !== -1;
            return e('label', {key:it.id, className:'check-item check-toggle' + (on ? ' on' : '')},
              e('input', {type:'checkbox', checked:on, disabled:!on && full, onChange:function(){ props.toggle(it.id); }}),
              e('span', null, e('b', null, it.name), it.cls ? e('span', {className:'small muted'}, ' · ' + it.cls) : null));
          }));
      }) : e('p', {className:'small muted'}, 'Nothing matches. Try a shorter word, or the generic drug name.')));
}

function PrepPick(props){
  var v = props.view;
  function toggle(key, id){
    var cur = v[key], next = cur.indexOf(id) === -1 ? cur.concat([id]) : cur.filter(function(x){ return x !== id; });
    props.setView(Object.assign({}, v, (function(o){ o[key] = next; return o; })({})));
  }
  var dxItems = PREP_DX.slice().sort(function(a, b){ return a.group === b.group ? a.name.localeCompare(b.name) : a.group.localeCompare(b.group); });
  var medItems = PREP_MEDS.map(function(m){ return Object.assign({}, m, {letter:m.name[0].toUpperCase()}); }).sort(function(a, b){ return a.name.localeCompare(b.name); });
  var any = v.dx.length || v.meds.length;
  return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ props.setView({view:'home'}); }, label:'Clinical Prep Buddy'}),
    e(Heading, {eyebrow:'New prep sheet', title:'What is your client being treated for?', sub:'Choose from the lists only. Don’t type names, dates of birth, room numbers or anything that could identify a client.'}),
    e(PrepList, {id:'prep-dx', title:'Diagnoses', placeholder:'Search diagnoses', items:dxItems, byId:PREP_DXBY, groupBy:'group', picked:v.dx, max:PREP_MAX_DX, toggle:function(id){ toggle('dx', id); }}),
    e(PrepList, {id:'prep-meds', title:'Medications', placeholder:'Search by generic name or class', items:medItems, byId:PREP_MED, groupBy:'letter', picked:v.meds, max:PREP_MAX_MEDS, toggle:function(id){ toggle('meds', id); }}),
    e('button', {className:'btn btn-primary btn-block', disabled:!any, onClick:function(){ props.setView({view:'sheet', dx:v.dx, meds:v.meds}); try { window.scrollTo(0, 0); } catch (err) {} }},
      any ? 'Create prep sheet' : 'Choose at least one diagnosis or medication'),
    e(PrepNote, {small:true}));
}

function MedCard(props){
  var m = props.med;
  var rows = [['What it does', [m.does]], ['Key side effects', m.se], ['Labs and checks to monitor', m.labs], ['Nursing actions', m.nurse], ['Client teaching', m.teach]];
  return e('article', {className:'prep-card'},
    e('div', {className:'prep-card-top'}, e('h3', null, m.name), e('span', {className:'pill'}, m.cls)),
    rows.map(function(r){
      return e('div', {key:r[0], className:'prep-row'}, e('span', {className:'eyebrow'}, r[0]),
        r[1].length === 1 ? e('p', null, r[1][0]) : e('ul', null, r[1].map(function(x, i){ return e('li', {key:i}, x); })));
    }));
}

function PrepAsk(props){
  var o = useState(false); var open = o[0], setOpen = o[1];
  var id = 'prep-ans-' + props.i;
  return e('li', {className:'prep-ask' + (open ? ' open' : '')},
    e('button', {className:'prep-q', 'aria-expanded':open, 'aria-controls':id, onClick:function(){ setOpen(!open); }},
      e('span', null, props.q[0]), e('span', {className:'small prep-tap no-print', 'aria-hidden':'true'}, open ? 'Hide' : 'Tap for answer')),
    e('p', {id:id, className:'prep-ans'}, props.q[1]));
}

function PrepSheet(props){
  var v = props.view;
  var dx = v.dx.filter(function(id){ return PREP_DXBY[id]; }), meds = v.meds.filter(function(id){ return PREP_MED[id]; });
  var pa = useState(true); var withAnswers = pa[0], setWithAnswers = pa[1];
  var questions = useMemo(function(){ return prepQuestions(dx, meds); }, [v]);
  var rel = useMemo(function(){ return prepRelated(dx, meds); }, [v]);
  var saved = props.sheets.filter(function(s){ return s.id === v.savedId || sameSheet(s, {dx:dx, meds:meds}); })[0];
  var full = !saved && props.sheets.length >= PREP_MAX_SAVED;
  function save(){ if (saved || full) return; var id = 'ps' + Date.now(); props.onSave({id:id, dx:dx, meds:meds}); props.setView(Object.assign({}, v, {savedId:id})); }
  return e(React.Fragment, null,
    e('div', {className:'row between no-print'},
      e(BackBtn, {onClick:function(){ props.setView({view:'home'}); }, label:'Clinical Prep Buddy'}),
      e('button', {className:'btn btn-ghost btn-sm', onClick:function(){ props.setView({view:'pick', dx:dx, meds:meds}); }}, 'Edit choices')),
    e('div', {className:'panel no-print prep-actions'},
      e('div', {className:'btn-pair'},
        e('button', {className:'btn ' + (saved ? 'btn-good' : 'btn-primary'), disabled:!!saved || full, onClick:save}, saved ? '✓ Saved' : 'Save sheet'),
        e('button', {className:'btn btn-ghost', onClick:printPrep}, 'Print')),
      e(SamsungPrintTip),
      full ? e('p', {className:'small muted'}, 'You have ' + PREP_MAX_SAVED + ' saved sheets. Delete one to save another.') : null,
      e('label', {className:'check-item check-toggle' + (withAnswers ? ' on' : '')},
        e('input', {type:'checkbox', checked:withAnswers, onChange:function(){ setWithAnswers(!withAnswers); }}),
        e('span', null, 'Show answers to the instructor questions when printing'))),
    e('div', {className:'print-area prep-sheet stack' + (withAnswers ? ' print-answers' : '')},
      e('div', {className:'stack', style:{gap:'8px'}},
        e('span', {className:'eyebrow'}, 'Clinical prep sheet'),
        e('h1', null, prepTitle(dx, meds)),
        e('p', {className:'small muted'}, 'Diagnoses: ' + (dx.length ? dx.map(function(id){ return PREP_DXBY[id].name; }).join(', ') : 'none chosen') + '. Medications: ' + (meds.length ? meds.map(function(id){ return PREP_MED[id].name.split(' (')[0]; }).join(', ') : 'none chosen') + '.')),
      e(PrepNote),
      dx.length ? e('section', {className:'stack prep-sec'},
        e('h2', null, 'Priority assessments'),
        dx.map(function(id){ var d = PREP_DXBY[id];
          return e('div', {key:id, className:'prep-card'}, e('h3', null, d.name), e('ul', null, d.assess.map(function(a, i){ return e('li', {key:i}, a); })));
        })) : null,
      dx.length ? e('section', {className:'stack prep-sec'},
        e('h2', null, 'Care plan outline'),
        e('p', {className:'small muted'}, 'A starting point. Individualize it with your own assessment data and use your school’s format.'),
        dx.map(function(id){ var d = PREP_DXBY[id];
          return e('div', {key:id, className:'prep-card'}, e('h3', null, d.name),
            d.care.map(function(c, i){
              return e('div', {key:i, className:'prep-plan'},
                e('p', null, e('b', null, 'Nursing diagnosis: '), c.nd),
                e('p', null, e('b', null, 'Goal: '), c.goal),
                e('p', {className:'prep-int-label'}, e('b', null, 'Interventions:')),
                e('ul', null, c.int.map(function(x, j){ return e('li', {key:j}, x); })));
            }));
        })) : null,
      meds.length ? e('section', {className:'stack prep-sec'},
        e('h2', null, 'Med cards'),
        e('div', {className:'prep-cards'}, meds.map(function(id){ return e(MedCard, {key:id, med:PREP_MED[id]}); }))) : null,
      e('section', {className:'stack prep-sec'},
        e('h2', null, 'Questions your instructor might ask'),
        e('p', {className:'small muted no-print'}, 'Try to answer out loud first, then tap to check.'),
        e('ol', {className:'prep-asks'}, questions.map(function(q, i){ return e(PrepAsk, {key:i + '-' + q[0], q:q, i:i}); }))),
      e('p', {className:'note prep-print-only'}, PREP_NOTE)),
    (rel.questions.length || rel.cards.length || rel.topics.length) ? e('div', {className:'panel no-print'},
      e('h2', {style:{margin:0}}, 'Keep studying'),
      e('p', {className:'small muted'}, 'Related flashcards and questions already in the app.'),
      rel.questions.length ? e('button', {className:'btn btn-primary btn-block', onClick:function(){ props.startQuiz('prep', rel.questions, 'Clinical prep quiz'); }}, 'Practice ' + rel.questions.length + ' related questions') : null,
      rel.cards.length ? e('button', {className:'btn btn-ghost btn-block', onClick:function(){ props.openCards(rel.cards, 'prep'); }}, 'Study ' + rel.cards.length + ' related flashcards') : null,
      rel.topics.length ? e('div', {className:'chips'}, rel.topics.map(function(t){
        return e('button', {key:t, className:'chip', onClick:function(){ props.startCards(t, 'prep'); }}, DECK[t].name);
      })) : null) : null);
}
