/* RNJoy Prep: Spaced repetition for flashcards: Again / Hard / Good / Easy ratings, the Daily review and its numbers. */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 25000); }, 2000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

/* ================= SPACED REPETITION ================= */
/* Each rated card is saved in d.srs as {k, due}: k is its step in SRS_DAYS (-1 = still learning after "Again"),
 * due is the day it next comes up. Hard stays on the same step, Good moves up one, Easy moves up two.
 * One exception: a card that hasn't climbed yet (brand new, or back after "Again") waits 2 days on Good (still on step 0),
 * so the four buttons read This session / 1 day / 2 days / 3 days instead of Hard and Good both saying 1 day.
 * Later reviews grow as before. */
var SRS_DAYS = [1, 3, 7, 14, 30, 60];
var SRS_WELL = 3;   /* from the 14-day step up a card can count as Mastered (js/learning.js) */
var NEW_PER_DAY = [5, 10, 20, 30, 50];
var RATINGS = [['again', 'Again', 'btn-review'], ['hard', 'Hard', 'btn-ghost'], ['good', 'Good', 'btn-good'], ['easy', 'Easy', 'btn-primary']];

function addDays(day, n){ var p = day.split('-'), d = new Date(+p[0], +p[1] - 1, +p[2]); d.setDate(d.getDate() + n); return ymd(d); }
function srsNextStep(cur, r){
  var k = cur ? cur.k : -1;
  if (r === 'again') return -1;
  if (r === 'hard') return Math.max(0, k);
  return Math.min(SRS_DAYS.length - 1, k + (r === 'easy' ? 2 : 1));
}
/* Days until the next review (after any rating but "Again") */
function srsDays(cur, r){
  if (r === 'good' && (!cur || cur.k === -1)) return 2;   /* a new card, or one back after "Again" */
  return SRS_DAYS[srsNextStep(cur, r)];
}
/* "1 day", "3 days"…, shown under each rating button */
function srsLabel(cur, r){
  if (r === 'again') return 'This session';
  var n = srsDays(cur, r);
  return n === 1 ? '1 day' : n + ' days';
}
function srsRate(d, id, r){
  var srs = Object.assign({}, d.srs || {}), cur = srs[id], k = srsNextStep(cur, r), t = today();
  srs[id] = Object.assign({k:k, due:r === 'again' ? t : addDays(t, srsDays(cur, r))},
    typeof knowNext === 'function' ? knowNext(knowFromSrs(cur), r !== 'again') : {});   /* the days it was right: Learning / Reviewing / Mastered (js/learning.js) */
  var next = Object.assign({}, d, {srs:srs});
  if (!cur) {   /* a new card counts toward today's new-card limit */
    var nn = d.srsNew && d.srsNew.day === t ? d.srsNew.n : 0;
    next.srsNew = {day:t, n:nn + 1};
  }
  return next;
}
/* Saved schedules: keep only well-formed entries. Cards already mastered before spaced repetition get a first review
 * spread over the next 1 to 14 days (the same day each time for the same card), so they don't all come due at once. */
function cleanSrs(s, mastered){
  var out = {}, t = today();
  if (s && typeof s === 'object' && !Array.isArray(s)) Object.keys(s).forEach(function(id){
    var x = s[id];
    if (x && typeof x.k === 'number' && typeof x.due === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(x.due)) out[id] = {k:Math.max(-1, Math.min(SRS_DAYS.length - 1, Math.round(x.k))), due:x.due};
    if (out[id] && typeof knowOk === 'function' && knowOk(x)) Object.assign(out[id], knowPick(x));
  });
  Object.keys(mastered || {}).forEach(function(id){
    if (out[id] || !mastered[id]) return;
    var h = 0; for (var i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 9973;
    out[id] = {k:SRS_WELL, due:addDays(t, 1 + h % 14)};
  });
  return out;
}
function newPerDay(d){ return NEW_PER_DAY.indexOf(d.newPerDay) !== -1 ? d.newPerDay : 20; }

/* What the Daily review holds today: due cards from every course, then new cards up to the daily limit. */
function reviewToday(d){
  var srs = d.srs || {}, t = today(), due = [], fresh = [];
  CARDS.forEach(function(c){
    var x = srs[c.id];
    if (x) { if (x.due <= t) due.push(c); }
    else if (!d.mastered[c.id]) fresh.push(c);
  });
  var used = d.srsNew && d.srsNew.day === t ? d.srsNew.n : 0;
  var nNew = Math.max(0, Math.min(fresh.length, newPerDay(d) - used));
  return {due:due, fresh:fresh, nNew:nNew};
}
/* The cards for one Daily review session: due cards first (shuffled), then today's new cards in course order. */
function reviewCards(d){
  var r = reviewToday(d);
  return shuffle(r.due).concat(r.fresh.slice(0, r.nNew));
}
/* Cards due, for Progress: the cards in a list of decks (or all). */
function srsStats(d, topics){
  var srs = d.srs || {}, t = today(), week = addDays(t, 6), s = {today:0, week:0};
  CARDS.forEach(function(c){
    if (topics && topics.indexOf(c.deck) === -1) return;
    var x = srs[c.id];
    if (!x) return;
    if (x.due <= t) s.today++;
    if (x.due <= week) s.week++;
  });
  return s;
}

/* "Daily review · X cards due today", on Home and in Study */
function DailyReviewCard(props){
  var r = reviewToday(props.data), n = r.due.length + r.nNew;
  var bits = [r.due.length + ' to review', r.nNew + ' new'];
  return e('button', {className:'arcade-entry daily-review', onClick:n ? props.onStart : null, disabled:!n},
    e(Icon3, {name:'daily-review'}),
    e('span', {className:'grow-text'},
      e('b', null, 'Daily review'),
      e('span', {className:'num'}, n ? n + (n === 1 ? ' card' : ' cards') + ' due today' : 'All caught up for today'),
      e('span', {className:'small muted num'}, n ? bits.join(' · ') : 'New cards tomorrow')),
    !n ? null : props.home ? e('span', {className:'chev', 'aria-hidden':'true'}, '›') : e('span', {className:'go-pill', 'aria-hidden':'true'}, 'Start'));
}

/* Progress: cards due, and the Learning / Reviewing / Mastered counts for the course picked */
function ReviewStats(props){
  var s = srsStats(props.data, props.topics);
  return e('div', {className:'stack'},
    e('h2', null, 'Spaced review'),
    e('div', {className:'stats num'},
      e('div', {className:'stat'}, e('b', null, String(s.today)), e('span', null, 'cards due today')),
      e('div', {className:'stat'}, e('b', null, String(s.week)), e('span', null, 'due this week'))),
    e('div', {className:'panel'},
      e('b', null, 'Questions and flashcards'),
      e(StatusBar, {counts:knowSum(props.data, props.topics)}),
      e('button', {className:'link-btn', onClick:props.openPiles}, 'Open My piles ›')));
}
