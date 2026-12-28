/* RNJoy Prep: Learn: a course's full sub-topic list (Study › View all) and flashcards. */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 25000); }, 2000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

/* ================= LEARN ================= */
function LearnHome(props){
  var d = props.data;
  var decks = decksFor(props.course);
  var ids = decks.map(function(dk){ return dk.id; });
  var all = CARDS.filter(function(c){ return ids.indexOf(c.deck) !== -1; });
  var m = all.filter(function(c){ return d.mastered[c.id]; }).length;
  var allLabel = props.course ? 'All ' + COURSE[props.course].name + ' cards' : 'All decks';
  var fs = useState(''); var filter = fs[0], setFilter = fs[1];
  var groups = deckGroups(props.course, filter);
  function deckRow(dk){
    var cs = CARDS.filter(function(c){ return c.deck === dk.id; });
    var dm = cs.filter(function(c){ return d.mastered[c.id]; }).length, nf = isPremium() ? cs.length : cs.filter(cardFree).length;
    return e('button', {key:dk.id, className:'li', onClick:function(){ props.startCards(dk.id, 'course'); }},
      e('span', {className:'grow'},
        e('span', {className:'row between'}, e('b', null, dk.name, ' ', lockMark(nf === 0)), e('span', {className:'small muted num'}, nf && nf < cs.length ? nf + ' free · ' + dm + '/' + cs.length : dm + '/' + cs.length)),
        e(Bar, {value:pct(dm, cs.length), tone:dm === cs.length ? 'good' : ''}),
        dk.changes ? e(GuideNote, {small:true}) : null));
  }
  return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ props.go('learn'); }, label:'Study'}),
    e(Heading, {eyebrow:'Study · View all', title:props.course ? COURSE[props.course].name : 'All sub-topics', sub:'Tap a sub-topic to study its flashcards. Rate each card after you flip it: "Again" brings it back this session, and the others decide when you’ll see it next.'}),
    e(CourseFilter, {course:props.course, setCourse:props.setCourse}),
    props.course === 'c-found' && props.openUnit && typeof UnitsSection === 'function' ? e(UnitsSection, {data:d, open:props.openUnit}) : null,
    e('div', {className:'list'},
      e('button', {className:'li', onClick:function(){ props.startCards(props.course ? 'course:' + props.course : 'all', 'course'); }},
        e('span', {className:'grow'},
          e('span', {className:'row between'}, e('b', null, allLabel), e('span', {className:'small muted num'}, m + '/' + all.length)),
          e(Bar, {value:pct(m, all.length)})))),
    e(TopicFilter, {id:'learn-filter', value:filter, onChange:setFilter}),
    groups.length ? null : e(NoTopics),
    groups.map(function(g){
      return e('div', {key:g.course.id, className:'stack deck-group'},
        props.course ? null : e('div', {className:'row between'},
          e('span', null, e('h3', null, g.course.name)),
          e('button', {className:'chip', onClick:function(){ props.startCards('course:' + g.course.id, 'course'); }}, 'Study all')),
        e('div', {className:'list'}, g.decks.map(deckRow)));
    }));
}

function Flashcards(props){
  var lockedN = useRef(0);   /* Free plan: how many cards in this set are Premium (not shown) */
  var deckCards = useMemo(function(){
    var list;
    if (props.cards) list = props.keepOrder ? props.cards.slice() : shuffle(props.cards);
    else if (props.deckId === 'all') list = shuffle(CARDS);
    else if (props.deckId.indexOf('course:') === 0) {
      var topics = COURSE[props.deckId.slice(7)].topics;
      list = shuffle(CARDS.filter(function(c){ return topics.indexOf(c.deck) !== -1; }));
    }
    else list = shuffle(CARDS.filter(function(c){ return c.deck === props.deckId; }));
    if (props.deckId === 'teas') return list;   /* TEAS Prep is a Premium screen of its own */
    var free = props.allFree ? list : list.filter(cardFree);   /* allFree: opened from the free Topic Track */
    lockedN.current = list.length - free.length;
    return free;
  }, [props.deckId]);
  var st = useState(function(){ return deckCards.map(function(c){ return c.id; }); });
  var queue = st[0], setQueue = st[1];
  var fl = useState(false); var flipped = fl[0], setFlipped = fl[1];
  var ms = useState({}); var misses = ms[0], setMisses = ms[1];

  var byId = {};
  (props.cards || CARDS).forEach(function(c){ byId[c.id] = c; });
  var cur = queue.length ? byId[queue[0]] : null;
  var left = {};
  queue.forEach(function(id){ left[id] = true; });
  var done = deckCards.length - Object.keys(left).length;

  function gotIt(){
    var rest = queue.slice(1);
    props.onGot(queue[0]);
    setQueue(rest); setFlipped(false);
  }
  function reviewAgain(){
    var id = queue[0];
    var rest = queue.slice(1);
    rest.splice(Math.min(2, rest.length), 0, id); /* comes back within the next 3 cards */
    var m = Object.assign({}, misses); m[id] = (m[id] || 0) + 1;
    setMisses(m);
    if (props.onRate) props.onRate(id, 'again'); else props.onReview(id);
    setQueue(rest); setFlipped(false);
  }
  /* Spaced repetition: Again comes back this session; Hard, Good and Easy schedule the next review */
  function rate(r){
    if (r === 'again') return reviewAgain();
    props.onRate(queue[0], r);
    setQueue(queue.slice(1)); setFlipped(false);
  }
  function skip(){ setQueue(queue.slice(1)); setFlipped(false); }   /* just flipping through: nothing is saved */

  var title = props.title ? props.title : props.deckId === 'all' ? 'All decks' : props.deckId.indexOf('course:') === 0 ? COURSE[props.deckId.slice(7)].name : DECK[props.deckId].name;
  var locked = lockedN.current;
  var freeNote = locked ? e('p', {className:'small muted lock-note'}, e(LockIcon), ' Free plan: ' + deckCards.length + ' of ' + (deckCards.length + locked) + ' cards here. Upgrade to see all of them.') : null;
  if (!deckCards.length && locked) return e(React.Fragment, null,
    e(BackBtn, {onClick:props.onExit, label:props.backLabel || 'Decks'}),
    e(Heading, {eyebrow:title, title:'These flashcards are Premium', sub:'On the Free plan you get the first ' + FREE.cardsPerCourse + ' flashcards of each course, and every Foundations card.'}),
    e(UpgradeCard, {title:'Unlock all ' + (deckCards.length + locked) + ' cards'}));
  if (!cur) {
    var tricky = Object.keys(misses).length;
    return e(React.Fragment, null,
      e(BackBtn, {onClick:props.onExit, label:props.backLabel || 'Decks'}),
      e('div', {className:'panel'},
        e('span', {className:'eyebrow'}, title + ' · Complete'),
        e('h1', null, 'Deck cleared'),
        e('p', null, 'You worked through ' + deckCards.length + ' cards. ' + (tricky ? tricky + ' needed extra practice and came back until they stuck.' : props.onRate ? 'No card needed an "Again".' : 'Every card was a "Got it" first time.') + (props.onRate ? ' Rated cards come back for review when they’re due.' : '')),
        e('button', {className:'btn btn-primary btn-block', onClick:props.onDone || props.onExit}, props.doneLabel || 'Choose another deck')),
      locked ? e(UpgradeCard, {title:locked + ' more ' + (locked === 1 ? 'card is' : 'cards are') + ' waiting', text:'Premium unlocks every flashcard in every course.'}) : null);
  }

  return e(React.Fragment, null,
    e('div', {className:'row between'},
      e(BackBtn, {onClick:props.onExit, label:props.backLabel || 'Decks'}),
      e('span', {className:'small muted num'}, done + '/' + deckCards.length + ' done')),
    e('div', {className:'progress-line'}, e('i', {style:{width:pct(done, deckCards.length) + '%'}})),
    freeNote,
    e('div', {className:'fc-meta'},
      e('span', {className:'pill'}, DECK[cur.deck] ? DECK[cur.deck].name : title),
      e('span', {className:'row'}, e(StarBtn, {type:'card', id:cur.id}), e(ReportLink, {kind:'card', id:cur.id, title:cur.front}))),
    e('button', {className:'flip ' + (flipped ? 'is-back' : 'is-front'), onClick:function(){ setFlipped(!flipped); }},
      e('span', {className:'flip-top'}, e('span', {className:'eyebrow'}, flipped ? 'Answer' : 'Question'), cur.deck === 'intl' ? null : e(StatusTag, {id:cur.id, card:true})),
      e('span', {className:flipped ? 'a' : 'q'}, flipped ? cur.back : cur.front),
      e('span', {className:'hint'}, flipped ? 'Tap to see the question' : 'Tap to flip')),
    changesOften(cur.deck) ? e(GuideNote) : null,
    flipped && props.onRate
      ? e('div', {className:'stack', style:{gap:'8px'}},
          e('div', {className:'rate-row', role:'group', 'aria-label':'How well did you know it?'}, RATINGS.map(function(r){
            var when = srsLabel((props.srs || {})[cur.id], r[0]);
            return e('button', {key:r[0], className:'btn ' + r[2] + ' rate-btn', onClick:function(){ rate(r[0]); }, 'aria-label':r[1] + ', next review ' + when.toLowerCase()},
              e('span', null, r[1]), e('span', {className:'rate-when num'}, when));
          })),
          e('button', {className:'btn btn-ghost btn-block', onClick:skip}, 'Skip (don’t rate)'))
      : flipped
      ? e('div', {className:'btn-pair'},
          e('button', {className:'btn btn-review', onClick:reviewAgain}, 'Review again'),
          e('button', {className:'btn btn-good', onClick:gotIt}, '✓ Got it'))
      : e('button', {className:'btn btn-ghost btn-block', onClick:function(){ setFlipped(true); }}, 'Show answer'),
    flipped ? e(TopicFig, {key:'fig-' + cur.id, kind:'c', id:cur.id}) : null);   /* under the buttons, so they stay in the same place */
}
