/* RNJoy Prep: Foundations · Study by unit. Groups the Foundations flashcards, questions, Explain It topics and deep dives
 * under 8 common course units (data/found-units.js), so students can follow along with their class.
 * Nothing is moved or hidden: the usual sub-topic list stays on the Foundations page, and every item keeps its usual
 * Free/Premium rule (all Foundations cards and questions are free; Explain It past the first 5, deep dives and other
 * courses’ sub-topics use the normal Premium lock). */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26000); }, 1000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

var FOUND_UNITS = RNJOY.FOUND_UNITS || [];
var UNIT_BY = {};
FOUND_UNITS.forEach(function(u){ UNIT_BY[u.id] = u; });
var unitIdCache = {};
/* every card (or question) id in a unit: its whole sub-topics first, then the picked items, no repeats */
function unitIds(u, kind){
  var k = u.id + kind;
  if (unitIdCache[k]) return unitIdCache[k];
  var seen = {}, out = [];
  (kind === 'card' ? CARDS : QUESTIONS).forEach(function(x){
    if (u.decks.indexOf(kind === 'card' ? x.deck : x.topic) !== -1 && !seen[x.id]) { seen[x.id] = 1; out.push(x.id); }
  });
  (kind === 'card' ? u.cards : u.questions).forEach(function(id){ if (!seen[id] && favItem(kind, id)) { seen[id] = 1; out.push(id); } });
  unitIdCache[k] = out;
  return out;
}
function unitMastered(d, u){ return unitIds(u, 'card').filter(function(id){ return d.mastered[id]; }).length; }
function unitLabel(u){ return 'Unit ' + u.n + ' · ' + u.short; }

/* One unit as a row: used on the Foundations page and the unit list. */
function UnitRow(props){
  var u = props.unit, d = props.data;
  var cs = unitIds(u, 'card'), qs = unitIds(u, 'question'), m = unitMastered(d, u);
  return e('button', {className:'li unit-row', onClick:function(){ props.open(u.id); }, 'aria-label':'Unit ' + u.n + ': ' + u.title + ', ' + cs.length + ' flashcards, ' + qs.length + ' questions'},
    e('span', {className:'track-ic', 'aria-hidden':'true'}, u.icon),
    e('span', {className:'grow'},
      e('span', {className:'eyebrow unit-n'}, 'Unit ' + u.n),
      e('b', {className:'unit-title'}, u.title),
      e('span', {className:'small muted num'}, cs.length + ' flashcards · ' + qs.length + ' questions · ' + m + '/' + cs.length + ' known'),
      e(Bar, {value:pct(m, cs.length), tone:cs.length && m === cs.length ? 'good' : ''})),
    e('span', {className:'chev', 'aria-hidden':'true'}, '›'));
}

/* Foundations page (Study › View all): the "Study by unit" section above the usual sub-topic list. */
function UnitsSection(props){
  if (!FOUND_UNITS.length) return null;
  return e('section', {className:'stack unit-section', 'aria-labelledby':'units-h'},
    e('div', null,
      e('h2', {id:'units-h'}, 'Study by unit'),
      e('span', {className:'small muted'}, 'Follow along with your Foundations class. The same cards and questions are also in the sub-topics below.')),
    e('div', {className:'list'}, FOUND_UNITS.map(function(u){ return e(UnitRow, {key:u.id, unit:u, data:props.data, open:props.open}); })));
}

function UnitScreen(props){
  var ctx = React.useContext(PlanCtx);
  var u = UNIT_BY[props.id], d = props.data;
  var cs = unitIds(u, 'card'), qs = unitIds(u, 'question'), m = unitMastered(d, u);
  var prev = FOUND_UNITS[u.n - 2], next = FOUND_UNITS[u.n];
  var divesLocked = featureLocked('dives');
  var eli5 = (u.eli5 || []).filter(function(id){ return ELI5_BY[id]; });
  var dives = (u.dives || []).filter(function(id){ return DIVE[id]; });
  var more = (u.more || []).filter(function(id){ return DECK[id]; });
  var picked = cs.length - CARDS.filter(function(c){ return u.decks.indexOf(c.deck) !== -1; }).length;
  useEffect(function(){ window.scrollTo(0, 0); }, [props.id]);
  function quiz(n){ props.startQuiz(n ? shuffle(qs).slice(0, n) : shuffle(qs), unitLabel(u) + (n ? '' : ' (all)')); }
  function deckRow(id){
    var ids = CARDS.filter(function(c){ return c.deck === id; }).map(function(c){ return c.id; });
    var dm = ids.filter(function(x){ return d.mastered[x]; }).length;
    return e('button', {key:id, className:'li unit-deck', onClick:function(){ props.openSub({type:'cards', ids:ids, title:DECK[id].name}); }},
      e('span', {className:'grow'},
        e('span', {className:'row between'}, e('b', null, DECK[id].name), e('span', {className:'small muted num'}, dm + '/' + ids.length)),
        e(Bar, {value:pct(dm, ids.length), tone:ids.length && dm === ids.length ? 'good' : ''})),
      e('span', {className:'chev', 'aria-hidden':'true'}, '›'));
  }
  return e(React.Fragment, null,
    e(BackBtn, {onClick:props.onBack, label:props.backLabel}),
    e(Heading, {eyebrow:'Foundations · Unit ' + u.n + ' of ' + FOUND_UNITS.length, title:u.icon + ' ' + u.title, sub:null}),
    e('div', {className:'panel stack'},
      e('div', {className:'row between'}, e('b', null, 'Cards you know'), e('span', {className:'small muted num'}, m + ' of ' + cs.length)),
      e(Bar, {value:pct(m, cs.length), tone:cs.length && m === cs.length ? 'good' : ''}),
      e('button', {className:'btn btn-primary btn-block', disabled:!cs.length, onClick:function(){ props.openSub({type:'cards', ids:cs, title:unitLabel(u)}); }}, '📇 Study all ' + cs.length + ' flashcards'),
      e('button', {className:'btn btn-ghost btn-block', disabled:!qs.length, onClick:function(){ quiz(10); }}, '✎ Practice 10 questions'),
      qs.length > 10 ? e('button', {className:'btn btn-ghost btn-block', onClick:function(){ quiz(0); }}, '✎ All ' + qs.length + ' questions in this unit') : null,
      isPremium() ? null : e('p', {className:'small muted', style:{margin:0}}, 'Free plan: every Foundations card and question is yours. Practice questions count toward your ' + FREE.questionsPerDay + ' a day.')),
    u.decks.length ? e('section', {className:'stack'},
      e('h2', null, 'Sub-topics in this unit'),
      e('div', {className:'list'}, u.decks.map(deckRow)),
      picked > 0 ? e('p', {className:'small muted', style:{margin:0}}, 'The unit also includes ' + picked + ' cards from other Foundations sub-topics that fit this unit.') : null)
      : e('p', {className:'small muted'}, 'This unit gathers ' + cs.length + ' cards and ' + qs.length + ' questions from across the Foundations sub-topics.'),
    eli5.length ? e('section', {className:'stack'},
      e('h2', null, 'Explain It Like I’m 5'),
      e('div', {className:'list'}, eli5.map(function(id){
        var t = ELI5_BY[id], free = eli5Free(t);
        return e('button', {key:id, className:'li', 'aria-label':t.title + (free ? '' : ', Premium'), onClick:function(){
            if (free) props.openSub({type:'eli5', id:id});
            else ctx.showLocked('eli5All', 'units', 'This topic is Premium', eli5FreeText() + ' Premium unlocks all ' + ELI5.length + ', plus every course, card and question.'); }},
          e('span', {className:'grow'}, e('b', null, '💡 ', t.title, ' ', lockMark(!free)), e('span', {className:'small muted'}, t.big)),
          e('span', {className:'chev', 'aria-hidden':'true'}, '›'));
      }))) : null,
    dives.length ? e('section', {className:'stack'},
      e('h2', null, 'Deep dives'),
      e('div', {className:'list'}, dives.map(function(id){
        var x = DIVE[id];
        return e('button', {key:id, className:'li', 'aria-label':x.title + (divesLocked ? ', Premium' : ''), onClick:function(){
            if (!divesLocked) props.openSub({type:'dive', id:id});
            else ctx.showLocked('dives', 'units', 'Deep dives are Premium', 'Premium unlocks every deep dive, plus every course, card and question. Every Foundations card and question stays free.'); }},
          e('span', {className:'grow'}, e('b', null, '🔍 ', x.title, ' ', lockMark(divesLocked)), e('span', {className:'small muted'}, COURSE[x.course] ? COURSE[x.course].name : '')),
          e('span', {className:'chev', 'aria-hidden':'true'}, '›'));
      }))) : null,
    more.length ? e('section', {className:'stack'},
      e('h2', null, 'Keep going in other courses'),
      e('div', {className:'list'}, more.map(function(id){
        var nf = isPremium() ? 1 : deckFreeCount(id);
        return e('button', {key:id, className:'li', onClick:function(){ props.startCards(id); }},
          e('span', {className:'grow'}, e('b', null, DECK[id].name, ' ', lockMark(!nf)), e('span', {className:'small muted'}, COURSE[FREE_SETS.topicCourse[id]] ? COURSE[FREE_SETS.topicCourse[id]].name : '')),
          e('span', {className:'chev', 'aria-hidden':'true'}, '›'));
      }))) : null,
    e('div', {className:'row between unit-nav'},
      prev ? e('button', {className:'chip', onClick:function(){ props.open(prev.id); }}, '‹ Unit ' + prev.n) : e('span'),
      next ? e('button', {className:'chip', onClick:function(){ props.open(next.id); }}, 'Unit ' + next.n + ' ›') : e('span')),
    e('p', {className:'note'}, 'Your class may order or name topics a little differently. Everything here is also in the Foundations sub-topics. For study purposes only. All clients are fictional.'));
}

/* The whole screen: the list of units, one unit, or something opened from a unit (flashcards, Explain It, a deep dive). */
function UnitsScreen(props){
  var ctx = React.useContext(PlanCtx);
  var v = props.view;
  function setV(x){ props.setView(function(old){ return Object.assign({}, old, x, {run:old.run + 1}); }); }
  var u = v.id ? UNIT_BY[v.id] : null;
  function open(id){ setV({id:id, sub:null}); }
  if (!u) return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ props.go('course'); }, label:'Foundations'}),
    e(Heading, {eyebrow:'Foundations', title:'Study by unit', sub:'Follow along with your Foundations class. The same cards and questions are also in the usual sub-topics.'}),
    e('div', {className:'list'}, FOUND_UNITS.map(function(x){ return e(UnitRow, {key:x.id, unit:x, data:props.data, open:open}); })));
  var sub = v.sub, toUnit = function(){ setV({sub:null}); }, back = 'Unit ' + u.n;
  function practice(kind, ids, label){ props.startQuiz('unit', ids, label); }
  function cards(ids){ setV({sub:{type:'cards', ids:ids}}); }
  if (sub && sub.type === 'eli5' && ELI5_BY[sub.id]) return e(Eli5Topic, {key:'un-e5-' + sub.id + v.run, id:sub.id, startQuiz:practice, openCards:cards,
    open:function(id){ setV({sub:{type:'eli5', id:id}}); }, openDive:function(id){ if (featureLocked('dives')) ctx.showLocked('dives', 'units', 'Deep dives are Premium', 'Premium unlocks every deep dive, plus every course, card and question. Every Foundations card and question stays free.'); else setV({sub:{type:'dive', id:id}}); }, onExit:toUnit, backLabel:back});
  if (sub && sub.type === 'dive' && DIVE[sub.id]) return e(DeepDiveScreen, {key:'un-dd-' + sub.id + v.run, id:sub.id, data:props.data, startQuiz:practice, openCards:cards,
    openLesson:props.openLesson, backLabel:back, onExit:toUnit});
  if (sub && sub.type === 'cards') return e(Flashcards, {key:'un-fc-' + v.run, deckId:'item', cards:sub.ids.map(function(id){ return favItem('card', id); }).filter(Boolean),
    title:sub.title || unitLabel(u), backLabel:back, doneLabel:'Back to Unit ' + u.n, onExit:toUnit, onGot:props.onGot, onReview:props.onReview, onRate:props.onRate, srs:props.data.srs});
  return e(UnitScreen, {key:'un-' + u.id, id:u.id, data:props.data, onBack:function(){ props.go('course'); }, backLabel:'Foundations', open:open,
    openSub:function(s){ setV({sub:s}); }, startQuiz:function(ids, label){ props.startQuiz('unit', ids, label); }, startCards:props.startCards});
}
