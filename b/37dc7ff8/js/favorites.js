/* RNJoy Prep: Favorites screen and Home search. */
"use strict";

/* ================= FAVORITES ================= */
/* Saved ids, newest first, skipping anything that no longer exists. */
function favList(favs, type){
  var saved = favs[FAV_TYPE[type]] || {};
  return Object.keys(saved).filter(function(id){ return favItem(type, id); })
    .sort(function(a, b){ return (saved[b] || 0) - (saved[a] || 0); })
    .map(function(id){ return favItem(type, id); });
}
function favCount(favs){ return favList(favs, 'card').length + favList(favs, 'question').length + favList(favs, 'case').length; }

function FavRow(props){
  return e('div', {className:'fav-row'},
    e('button', {className:'fav-open', onClick:props.onOpen},
      e('b', null, props.title),
      props.sub ? e('span', {className:'small muted'}, props.sub) : null),
    e(StarBtn, {type:props.type, id:props.id, compact:true}));
}

function Favorites(props){
  var favs = props.data.favs;
  var cards = favList(favs, 'card'), qs = favList(favs, 'question'), cases = favList(favs, 'case');
  var best = props.data.simBest || {};
  return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ props.go('me'); }, label:'Me'}),
    e(Heading, {eyebrow:'Favorites', title:'Your saved items', sub:'Everything you’ve starred, newest first. Tap an item to open it, or tap ★ to remove it.'}),
    !cards.length && !qs.length && !cases.length ? e('div', {className:'panel'},
      e('h3', null, 'Nothing saved yet'),
      e('p', null, 'Tap ☆ Save on any flashcard, quiz question or simulator case to keep it here for quick review.')) : null,
    cards.length ? e('div', {className:'stack'},
      e('div', {className:'row between'}, e('h2', null, 'Flashcards (' + cards.length + ')'),
        e('button', {className:'btn btn-primary btn-sm', onClick:function(){ props.openCards(cards.map(function(c){ return c.id; }), 'favorites'); }}, 'Study all')),
      e('div', {className:'list'}, cards.map(function(c){
        return e(FavRow, {key:c.id, type:'card', id:c.id, title:c.front, sub:DECK[c.deck].name, onOpen:function(){ props.openCards([c.id], 'favorites'); }});
      }))) : null,
    qs.length ? e('div', {className:'stack'},
      e('div', {className:'row between'}, e('h2', null, 'Quiz questions (' + qs.length + ')'),
        e('button', {className:'btn btn-primary btn-sm', onClick:function(){ props.openQuestions(shuffle(qs).map(function(q){ return q.id; }), 'favorites', 'Favorites'); }}, 'Quiz me')),
      e('div', {className:'list'}, qs.map(function(q){
        return e(FavRow, {key:q.id, type:'question', id:q.id, title:q.q, sub:DECK[q.topic].name, onOpen:function(){ props.openQuestions([q.id], 'favorites', 'Favorites'); }});
      }))) : null,
    cases.length ? e('div', {className:'stack'},
      e('h2', null, 'Simulator cases (' + cases.length + ')'),
      e('div', {className:'list'}, cases.map(function(c){
        return e(FavRow, {key:c.id, type:'case', id:c.id, title:c.title, sub:c.patient + ' · ' + c.topic + (best[c.id] != null ? ' · Best ' + best[c.id] + '%' : ''), onOpen:function(){ props.openCase(c.id, 'favorites'); }});
      }))) : null);
}

/* ================= SEARCH ================= */
/* Lower-case, no accents, no apostrophes, single spaces: so "wont", "won't" and "won’t" all match. */
function normText(s){
  return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/['’‘]/g, '').replace(/\s+/g, ' ');
}
var searchIdx = null;
function searchIndex(){
  if (searchIdx) return searchIdx;
  if (!textReady()) return [];
  searchIdx = [];
  function add(type, id, title, sub, extra){ searchIdx.push({type:type, id:id, title:title, sub:sub, head:normText(title), body:normText(title + ' ' + sub + ' ' + extra)}); }
  COURSES.forEach(function(c){
    var n = CARDS.filter(function(x){ return c.topics.indexOf(x.deck) !== -1; }).length;
    add('course', c.id, c.name, 'Course · ' + c.topics.length + (c.topics.length === 1 ? ' topic · ' : ' topics · ') + n + ' cards', '');
  });
  DECKS.forEach(function(d){
    var n = CARDS.filter(function(x){ return x.deck === d.id; }).length;
    add('topic', d.id, d.name, 'Topic · ' + n + ' flashcards', d.tags || '');   /* tags: extra search words (Medical Word Parts: terminology, prefix, suffix) */
  });
  CARDS.forEach(function(c){ add('card', c.id, c.front, DECK[c.deck].name, c.back); });
  QUESTIONS.forEach(function(q){ add('question', q.id, q.q, DECK[q.topic].name, questionWords(q)); });
  CASES.forEach(function(c){ add('case', c.id, c.title, c.patient + ' · ' + c.topic, c.blurb + ' ' + c.story); });
  return searchIdx;
}
/* Every word must appear somewhere; items with the words in their title come first. */
function searchAll(query){
  var words = normText(query).trim().split(' ').filter(function(w){ return w.length; });
  if (!words.length) return [];
  var hits = [];
  searchIndex().forEach(function(it, i){
    if (!words.every(function(w){ return it.body.indexOf(w) !== -1; })) return;
    var score = words.filter(function(w){ return it.head.indexOf(w) !== -1; }).length;
    hits.push({it:it, score:score, i:i});
  });
  hits.sort(function(a, b){ return b.score - a.score || a.i - b.i; });
  return hits.map(function(h){ return h.it; });
}
var SEARCH_GROUPS = [['topics', 'Topics and courses'], ['card', 'Flashcards'], ['question', 'Quiz questions'], ['case', 'Simulator cases']];

function SearchBar(props){
  return e('form', {className:'search', role:'search', onSubmit:function(ev){ ev.preventDefault(); try { document.activeElement.blur(); } catch (err) {} }},
    e('label', {className:'sr-only', htmlFor:'home-search'}, 'Search flashcards, questions, topics and cases'),
    e('span', {className:'search-ic', 'aria-hidden':'true'}, e(NavIcon, {name:'search', className:'search-svg'})),
    e('input', {id:'home-search', type:'search', className:'search-input', placeholder:'Search cards, questions, topics, cases', autoComplete:'off',
      onFocus:function(){ setTimeout(searchIndex, 50); },   /* make the word list while the keyboard opens, so the first letter isn't slow */
      value:props.query, onChange:function(ev){ props.setQuery(ev.target.value); }}),
    props.query ? e('button', {type:'button', className:'search-clear', 'aria-label':'Clear search', onMouseDown:keepCursor, onClick:function(){ props.setQuery(''); }}, '✕') : null);
}

function SearchResults(props){
  var ex = useState({}); var expanded = ex[0], setExpanded = ex[1];
  var textOk = useText();
  var hits = useMemo(function(){ return searchAll(props.query); }, [props.query, textOk]);
  if (normText(props.query).trim().length < 2) return e('p', {className:'small muted'}, 'Keep typing to search…');
  if (!textOk) return e(TextWait, {text:'Getting the search ready…'});
  var groups = {topics:[], card:[], question:[], 'case':[]};
  hits.forEach(function(h){ groups[h.type === 'course' || h.type === 'topic' ? 'topics' : h.type].push(h); });
  function open(h){
    if (h.type === 'course') props.openCourse(h.id);
    else if (h.type === 'topic') props.openDeck(h.id);
    else if (h.type === 'card') props.openCards([h.id], 'home');
    else if (h.type === 'question') props.openQuestions([h.id], 'search', 'Search');
    else props.openCase(h.id, 'home');
  }
  return e('div', {className:'stack', 'aria-live':'polite'},
    e('p', {className:'small muted num'}, hits.length ? hits.length + (hits.length === 1 ? ' result' : ' results') : 'No results. Try a different or shorter word.'),
    SEARCH_GROUPS.map(function(g){
      var list = groups[g[0]];
      if (!list.length) return null;
      var all = expanded[g[0]], shown = all ? list : list.slice(0, 5);
      return e('div', {key:g[0], className:'stack search-group'},
        e('h3', null, g[1] + ' (' + list.length + ')'),
        e('div', {className:'list'}, shown.map(function(h){
          return e('button', {key:h.type + h.id, className:'li', onClick:function(){ open(h); }},
            e('span', {className:'grow'}, e('b', {className:'clamp2'}, h.title), e('span', {className:'small muted'}, h.sub)),
            e('span', {className:'chev', 'aria-hidden':'true'}, '›'));
        })),
        list.length > 5 ? e('button', {className:'btn btn-ghost btn-sm', onClick:function(){ var x = Object.assign({}, expanded); x[g[0]] = !all; setExpanded(x); }}, all ? 'Show fewer' : 'Show all ' + list.length) : null);
    }));
}
