/* RNJoy Prep: "Quiz me on my exam topics" (Practice). The student types or picks the topics on their school exam blueprint
 * (autocomplete from our courses, sub-topics and Explain It topics), chooses 10, 15 or 25 questions, and gets a quiz built only
 * from the app's existing fact-checked questions that match. No uploads and nothing written by AI.
 * d.myTopics = {list:[{k:'course'|'deck'|'eli5'|'text', v:id or typed words, label}], count, set (sets taken), seen:[question ids
 * already used in earlier sets], day, n (quizzes started that day)}. It syncs whole (js/sync.js, newer copy wins).
 * Sets don't repeat a question until fewer unseen questions are left than the set needs; then the cycle starts again.
 * Free plan: 1 exam-topics quiz a day, from every matching question. Premium: unlimited. */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26000); }, 1000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

var MT_COUNTS = [10, 15, 25];
var MT_FEW = 10;          /* fewer matching questions than this: say so, and point to flashcards and Explain It */
var MT_MAX_TOPICS = 30;
var MT_SEEN_KEEP = 3000;
var MT_STOP = {the:1, and:1, for:1, with:1, from:1, into:1, care:1, nursing:1, nurse:1, client:1, clients:1, patient:1, patients:1, of:1, in:1, to:1, on:1, an:1, a:1, or:1, vs:1, versus:1, its:1, their:1, your:1, about:1, management:1, disorders:1, disorder:1, conditions:1, condition:1};

function mtNorm(s){ return normText(s).replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim(); }
function mtWords(s){
  return mtNorm(s).split(' ').filter(function(w){ return w.length >= 3 && !MT_STOP[w]; }).map(function(w){ return w.length > 4 && /[^s]s$/.test(w) ? w.slice(0, -1) : w; });
}
function mtClean(d){
  var m = d && d.myTopics && typeof d.myTopics === 'object' ? d.myTopics : {};
  return {list:Array.isArray(m.list) ? m.list.filter(function(x){ return x && typeof x.v === 'string' && x.label; }).slice(0, MT_MAX_TOPICS) : [],
    count:MT_COUNTS.indexOf(m.count) !== -1 ? m.count : 10, set:typeof m.set === 'number' ? m.set : 0,
    seen:Array.isArray(m.seen) ? m.seen : [], day:m.day || '', n:typeof m.n === 'number' ? m.n : 0};
}

/* Everything the autocomplete can offer: courses, sub-topics and Explain It topics. */
var mtSuggestCache = null;
function mtSuggestions(){
  if (mtSuggestCache) return mtSuggestCache;
  var out = [];
  COURSES.forEach(function(c){ out.push({k:'course', v:c.id, label:c.name, sub:'Course · ' + c.topics.length + ' sub-topics'}); });
  DECKS.forEach(function(dk){ var c = COURSES.filter(function(co){ return co.topics.indexOf(dk.id) !== -1; })[0]; out.push({k:'deck', v:dk.id, label:dk.name, tags:dk.tags || '', sub:'Sub-topic' + (c ? ' · ' + c.name : '')}); });
  (RNJOY.ELI5 || []).forEach(function(t){ out.push({k:'eli5', v:t.id, label:t.title, sub:'Explain It topic'}); });
  out.forEach(function(s){ s.n = mtNorm(s.label + ' ' + (s.tags || '')); });   /* a sub-topic’s tags (terminology, prefix, suffix) can find it too */
  mtSuggestCache = out;
  return out;
}
function mtSuggest(query, have){
  var q = mtNorm(query); if (q.length < 2) return [];
  var taken = {}; have.forEach(function(x){ taken[x.k + ':' + x.v] = 1; });
  var qw = q.split(' ');
  return mtSuggestions().filter(function(s){ return !taken[s.k + ':' + s.v] && qw.every(function(w){ return (' ' + s.n).indexOf(' ' + w) !== -1; }); })
    .sort(function(a, b){ return (a.n.indexOf(q) === 0 ? 0 : 1) - (b.n.indexOf(q) === 0 ? 0 : 1) || a.label.length - b.label.length; }).slice(0, 6);
}

/* Question text, worked out once for each program's question list (LPN / PN and RN students see different lists). */
var mtIdx = {list:null, text:null};
/* The questions this plan can use (Free plan: free questions only, js/plan.js). */
function mtQs(){ return planQuestions(); }
function mtText(){
  if (mtIdx.list !== mtQs()) mtIdx = {list:mtQs(), text:mtQs().map(function(q){ return ' ' + mtNorm(q.q + ' ' + questionWords(q)) + ' '; })};
  return mtIdx.text;
}
/* Typed words: every word must start a word somewhere in the question or its options. */
function mtMatchText(s){
  var txt = mtText(), out = [], phrase = ' ' + mtNorm(s);
  /* a phrase of two or more words ("timed up and go"): the whole phrase first, then every word on its own */
  if (phrase.trim().indexOf(' ') !== -1) {
    mtQs().forEach(function(q, i){ if (txt[i].indexOf(phrase) !== -1) out.push(q.id); });
    if (out.length) return out;
  }
  var words = mtWords(s); if (!words.length) return [];
  mtQs().forEach(function(q, i){ if (words.every(function(w){ return txt[i].indexOf(' ' + w) !== -1; })) out.push(q.id); });
  return out;
}
var mtHave = null;
function mtIn(){ if (!mtHave || mtHave.list !== mtQs()) { var h = {}; mtQs().forEach(function(q){ h[q.id] = 1; }); mtHave = {list:mtQs(), ids:h}; } return mtHave.ids; }
function mtPool(item){
  var have = mtIn();
  if (item.k === 'course' && COURSE[item.v]) { var ts = COURSE[item.v].topics; return mtQs().filter(function(q){ return ts.indexOf(q.topic) !== -1; }).map(function(q){ return q.id; }); }
  if (item.k === 'deck') return mtQs().filter(function(q){ return q.topic === item.v; }).map(function(q){ return q.id; });
  if (item.k === 'eli5') {
    var t = (RNJOY.ELI5 || []).filter(function(x){ return x.id === item.v; })[0];
    if (!t) return [];
    var ids = (t.questions || []).concat(t.practice || []).filter(function(id){ return have[id]; }), seen = {};
    return ids.concat(mtMatchText(t.title)).filter(function(id){ if (seen[id]) return false; seen[id] = 1; return true; });
  }
  return mtMatchText(item.v);
}
/* Related study when a topic has few questions: its flashcards and the closest Explain It topic. */
function mtRelated(item){
  var decks = item.k === 'deck' ? [item.v] : item.k === 'course' && COURSE[item.v] ? COURSE[item.v].topics.slice(0, 1) : [];
  var words = mtWords(item.label), cards = 0;
  if (!decks.length && words.length) {
    var count = {};
    CARDS.forEach(function(c){ var t = ' ' + mtNorm(c.front + ' ' + c.back) + ' '; if (words.every(function(w){ return t.indexOf(' ' + w) !== -1; })) { cards++; count[c.deck] = (count[c.deck] || 0) + 1; } });
    decks = Object.keys(count).sort(function(a, b){ return count[b] - count[a]; }).slice(0, 1);
  }
  var eli = item.k === 'eli5' ? item.v : null;
  if (!eli && words.length) {
    var best = null, bestN = 0;
    (RNJOY.ELI5 || []).forEach(function(t){ var tw = ' ' + mtNorm(t.title + ' ' + (t.tags || '')) + ' '; var n = words.filter(function(w){ return tw.indexOf(' ' + w) !== -1; }).length; if (n > bestN) { bestN = n; best = t.id; } });
    eli = bestN === words.length ? best : null;   /* only an Explain It topic that matches every word */
  }
  return {deck:decks[0] && DECK[decks[0]] ? decks[0] : null, cards:cards, eli5:eli};
}

/* Pick a set: share the questions out across the topics, skipping ones used in earlier sets. */
function mtDraw(pools, seen, count){
  var used = {}; seen.forEach(function(id){ used[id] = 1; });
  var fresh = pools.map(function(p){ return shuffle(p.filter(function(id){ return !used[id]; })); });
  var all = {}; pools.forEach(function(p){ p.forEach(function(id){ all[id] = 1; }); });
  var unseen = {}; fresh.forEach(function(p){ p.forEach(function(id){ unseen[id] = 1; }); });
  var restart = Object.keys(unseen).length < Math.min(count, Object.keys(all).length);
  if (restart) fresh = pools.map(function(p){ return shuffle(p.slice()); });
  var out = [], got = {}, i = 0, more = true;
  while (out.length < count && more) {
    more = false;
    fresh.forEach(function(p){ while (p.length && out.length < count) { var id = p.shift(); if (!got[id]) { got[id] = 1; out.push(id); more = true; break; } } });
    i++;
  }
  return {ids:shuffle(out), restart:restart};
}

function mtFreeUsed(m){ return !isPremium() && m.day === today() && m.n >= 1; }

function MyTopics(props){
  var m = mtClean(props.data);
  var qs = useState(''); var query = qs[0], setQuery = qs[1];
  var list = m.list;
  var pools = useMemo(function(){ return list.map(mtPool); }, [JSON.stringify(list), mtQs()]);
  var union = {}; pools.forEach(function(p){ p.forEach(function(id){ union[id] = 1; }); });
  var total = Object.keys(union).length;
  var seenHere = m.seen.filter(function(id){ return union[id]; }).length;
  var sugg = mtSuggest(query, list);
  var blocked = mtFreeUsed(m);
  var n = Math.min(m.count, total);
  function save(patch){ props.setMyTopics(function(old){ return Object.assign({}, mtClean({myTopics:old}), patch); }); }
  function add(item){
    if (!item || list.length >= MT_MAX_TOPICS) return;
    if (list.some(function(x){ return x.k === item.k && x.v === item.v; })) { setQuery(''); return; }
    save({list:list.concat([{k:item.k, v:item.v, label:item.label}])}); setQuery('');
  }
  function addTyped(){
    var t = query.trim(); if (t.length < 2) return;
    var exact = mtSuggestions().filter(function(s){ return s.n === mtNorm(t); })[0];
    add(exact || {k:'text', v:t, label:t});
  }
  function remove(i){ save({list:list.filter(function(x, j){ return j !== i; })}); }
  function start(){
    if (!n || blocked) return;
    var r = mtDraw(pools, m.seen, m.count), setNo = m.set + 1;
    var seen = (r.restart ? m.seen.filter(function(id){ return !union[id]; }) : m.seen).concat(r.ids).slice(-MT_SEEN_KEEP);
    var day = today(), cnt = m.day === day ? m.n + 1 : 1;
    save({set:setNo, seen:seen, day:day, n:cnt});
    props.startQuiz('mytopics', r.ids, 'My exam topics · Set ' + setNo, r.ids.length, {});
  }
  return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ props.go('practise'); }, label:'Practice'}),
    e(Heading, {eyebrow:'Practice · My exam topics', title:'Quiz me on my exam topics', sub:'Add the topics on your school exam blueprint. Your quiz uses only questions from RNJoy Prep’s own question bank on those topics.'}),
    e('div', {className:'panel'},
      e('h3', null, '1. Your exam topics'),
      e('form', {className:'mt-add', onSubmit:function(ev){ ev.preventDefault(); if (sugg.length && sugg[0].n === mtNorm(query)) add(sugg[0]); else addTyped(); }},
        e('label', {className:'sr-only', htmlFor:'mt-input'}, 'Type a topic from your exam blueprint'),
        e('input', {id:'mt-input', type:'text', className:'search-input mt-input', placeholder:'Type a topic, e.g. heart failure', autoComplete:'off', value:query,
          'aria-autocomplete':'list', 'aria-controls':'mt-sugg', onChange:function(ev){ setQuery(ev.target.value); }}),
        e('button', {type:'submit', className:'btn btn-ghost mt-add-btn', disabled:query.trim().length < 2}, 'Add')),
      sugg.length ? e('div', {id:'mt-sugg', className:'mt-sugg', role:'listbox', 'aria-label':'Matching topics'}, sugg.map(function(s){
        return e('button', {key:s.k + s.v, type:'button', role:'option', 'aria-selected':false, className:'mt-sugg-item', onClick:function(){ add(s); }},
          e('b', null, s.label), e('span', {className:'small muted'}, s.sub));
      })) : null,
      query.trim().length >= 2 && !sugg.some(function(s){ return s.n === mtNorm(query); }) ? e('p', {className:'small muted'}, 'Not in the list? Tap Add to use your own words; we’ll find questions that mention them.') : null,
      list.length ? null : e('p', {className:'small muted'}, 'Tip: add each topic on its own, like “fluid and electrolytes”, “pediatric respiratory” or “insulin”.'),
      list.length ? e('div', {className:'list mt-list'}, list.map(function(item, i){
        var c = pools[i] ? pools[i].length : 0, few = c < MT_FEW, rel = few ? mtRelated(item) : null;
        return e('div', {key:item.k + ':' + item.v, className:'li mt-item'},
          e('span', {className:'grow'},
            e('span', {className:'row between'}, e('b', null, item.label), e('span', {className:'small muted num'}, c + (c === 1 ? ' question' : ' questions'))),
            few ? e('span', {className:'small mt-few'}, c ? 'Only ' + c + (c === 1 ? ' question matches' : ' questions match') + ' this topic, so it won’t fill much of a quiz.' : 'No questions match this topic yet.') : null,
            few && (rel.deck || rel.eli5) ? e('span', {className:'row mt-rel'},
              rel.deck ? e('button', {className:'chip', onClick:function(){ props.startCards(rel.deck, 'mytopics'); }}, 'Flashcards: ' + DECK[rel.deck].name) : null,
              rel.eli5 ? e('button', {className:'chip', onClick:function(){ props.openEli5Topic(rel.eli5); }}, 'Explain It: ' + ((RNJOY.ELI5 || []).filter(function(t){ return t.id === rel.eli5; })[0] || {}).title) : null) : null),
          e('button', {className:'link-btn mt-remove', 'aria-label':'Remove ' + item.label, onClick:function(){ remove(i); }}, '✕'));
      })) : null),
    e('div', {className:'panel'},
      e('h3', null, '2. Number of questions'),
      e('div', {className:'chips', role:'group', 'aria-label':'Number of questions'}, MT_COUNTS.map(function(k){
        return e('button', {key:'n' + k, className:'chip', 'aria-pressed':m.count === k, onClick:function(){ save({count:k}); }}, String(k));
      })),
      list.length && total < m.count ? e('p', {className:'small muted'}, 'Your topics have ' + total + ' questions in all, so the quiz uses all of them.') : null),
    list.length ? e('p', {className:'small muted builder-summary', 'aria-live':'polite'},
      total + ' matching questions · ' + (m.set ? 'Sets taken: ' + m.set + ' · ' : '') + (total - seenHere > 0 ? (total - seenHere) + ' not used in a set yet.' : 'You’ve seen them all, so the next set starts the cycle again.')) : null,
    isPremium() ? null : e('p', {className:'small muted lock-note'}, e(LockIcon), blocked ? ' Free plan: 1 exam-topics quiz a day, and you’ve had today’s. Come back tomorrow, or upgrade for unlimited sets.' : ' Free plan: 1 exam-topics quiz a day. Premium: unlimited sets.'),
    e('button', {className:'btn btn-primary btn-block', disabled:!n || blocked, onClick:start},
      !list.length ? 'Add a topic to start' : !n ? 'No matching questions yet' : 'Start Set ' + (m.set + 1) + ' · ' + n + ' questions'),
    e('p', {className:'small muted'}, 'Questions come only from RNJoy Prep’s own question bank. No uploads, and nothing is written by AI. Always study your school’s own blueprint and materials too.'));
}
