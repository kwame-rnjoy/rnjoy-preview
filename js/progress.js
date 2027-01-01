"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; window.rnjoyAuto = function(){    try { var t = +sessionStorage.getItem('rnjoy.autoAt') || 0, now = Date.now(); if (t && now - t >= 0 && now - t < 30000) return false; sessionStorage.setItem('rnjoy.autoAt', String(now)); return sessionStorage.getItem('rnjoy.autoAt') === String(now); } catch (err) { return false; } }; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 1 && window.rnjoyAuto()) location.reload(); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26500); }, 500); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }
function Progress(props){
  var d = props.data;
  var known = cardsKnown(d);
  var answered = 0, correct = 0;
  Object.keys(d.topicStats).forEach(function(k){ answered += d.topicStats[k].a; correct += d.topicStats[k].c; });
  var streak = currentStreak(d);
  return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ props.go('me'); }, label:'Me'}),
    e(Heading, {eyebrow:'Me · Progress', title:'Your study record', sub:'Saved in this browser only.'}),
    e(CourseFilter, {course:props.course, setCourse:props.setCourse}),
    e('div', {className:'stats num'},
      e('div', {className:'stat'}, e('b', null, String(known.known)), e('span', null, 'of ' + known.total + ' cards known')),
      e('div', {className:'stat'}, e('b', null, String(answered)), e('span', null, 'questions answered')),
      e('div', {className:'stat'}, e('b', null, answered ? pct(correct, answered) + '%' : '–'), e('span', null, 'overall accuracy')),
      e('div', {className:'stat'}, e('b', null, String(streak)), e('span', null, 'day streak'))),
    e(WeakSpots, {data:d, openDive:props.openDive, openDives:props.openDives, startQuiz:props.startQuiz}),
    e(StrategyStats, {data:d, openGuide:props.openGuide}),
    e(DosePracticeStats, {data:d, openDose:props.openDose}),
    e(LessonStats, {data:d, course:props.course, openLesson:props.openLesson, openLessons:props.openLessons}),
    e(ReviewStats, {data:d, topics:props.course && COURSE[props.course] ? COURSE[props.course].topics : null, openPiles:props.openPiles}),
    e(BadgeGrid, {data:d}),
    e(ReadinessHistory, {data:d, openCheck:props.openCheck}),
    e(TeasProgress, {data:d, openTeas:props.openTeas}),
    e('div', {className:'stack'},
      e('h2', null, 'Cards you know'),
      e('div', {className:'panel'}, deckGroups(props.course).map(function(g){
        return e(React.Fragment, {key:g.course.id},
          props.course ? null : e('span', {className:'eyebrow toprow-head'}, g.course.name),
          g.decks.map(function(dk){
            var cs = CARDS.filter(function(c){ return c.deck === dk.id; });
            var dm = cs.filter(function(c){ return d.mastered[c.id]; }).length;
            return e('div', {key:dk.id, className:'toprow'},
              e('span', null, dk.name), e('span', {className:'small muted num'}, dm + '/' + cs.length),
              e(Bar, {value:pct(dm, cs.length), tone:dm === cs.length ? 'good' : ''}));
          }));
      }))),
    e(HubCard, {icon:'▮', title:'Quiz scores by course and sub-topic', sub:(d.history.length ? d.history.length + ' recent quizzes. ' : '') + 'See them on the Results page in Practice.', onClick:function(){ props.go('scores'); }}),
    e('button', {className:'link-btn', style:{alignSelf:'flex-start'}, onClick:function(){ props.go('resetdata'); }}, 'Reset progress (Me › Settings › Your data) ›'));
}
