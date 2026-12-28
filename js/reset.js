/* RNJoy Prep: Reset progress (Me › Settings › Your data). The student picks what to reset (everything, one course, flashcards only
 * or practice exam history), sees exactly what will be erased on a confirmation screen with a red "Yes, reset" button and an
 * "Export a backup first" option, and the reset then syncs to their account. What each choice erases is in applyReset (js/core.js). */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26000); }, 1000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

var RESET_CHOICES = [
  {id:'all', name:'Reset everything', sub:'Start fresh. Your settings, favorites and plans stay.'},
  {id:'course', name:'One course', sub:'Clear the flashcards and quiz scores for a single course.'},
  {id:'cards', name:'Flashcards only', sub:'Put every course flashcard back to new. TEAS and International cards stay.'},
  {id:'px', name:'Practice exam history', sub:'Clear your RNJoy Practice NCLEX attempts and coaching reports.'}
];
/* Exactly what each choice erases, and what it keeps. */
function resetWhat(kind, courseName){
  if (kind === 'all') return {erase:[
      'Every flashcard you know and its review schedule',
      'Quiz scores, recent results, the list of questions you got wrong, and every item’s Learning, Reviewing or Mastered status',
      'Your streak and today’s count toward your daily goal',
      'Readiness Checks, exit exam results and TEAS progress',
      'Your RNJoy Practice NCLEX history, coaching reports and any exam in progress',
      'Badges, and best scores in patient cases, Shift Mode, Patients You Follow, Next Gen cases and the Dosage Math Arcade',
      'Topic Track steps, dosage lesson and audio lesson progress, International track cards',
      'Mistake Coach tags and accuracy by test-taking strategy'],
    keep:'Your semester and courses, favorites, study plan and exam dates, career work, prep sheets, reports and settings.'};
  if (kind === 'course') return {erase:[
      'The flashcards you know in ' + courseName + ', and their review schedule',
      'Your quiz scores for ' + courseName + '’s sub-topics',
      'The ' + courseName + ' questions on your “questions I got wrong” list, and the Learning, Reviewing or Mastered status of every ' + courseName + ' question and card',
      'Mistake Coach tags on ' + courseName + ' questions'],
    keep:'Everything for your other courses, and your streak, badges, Readiness Checks, exams and settings.'};
  if (kind === 'cards') return {erase:['Every flashcard you know, in every course', 'Your flashcard review schedule (Daily review starts over, and every course card goes back to Not started)'],
    keep:'Quiz scores, your streak, badges, exams, practice exam history and settings.'};
  return {erase:['Every RNJoy Practice NCLEX attempt and its coaching report', 'Any practice exam in progress', 'The record of which exam questions you’ve already seen, so earlier questions can come back'],
    keep:'Everything else. On the Free plan, an exam you’ve already taken still counts toward your 1 free exam.'};
}

function ResetScreen(props){
  var d = props.data, acct = useAccount();
  var s1 = useState({view:'choose', kind:null, course:null, backedUp:false, done:null}); var st = s1[0], setSt = s1[1];
  function set(x){ setSt(Object.assign({}, st, x)); try { window.scrollTo(0, 0); } catch (err) {} }
  var courseName = st.course && COURSE[st.course] ? COURSE[st.course].name : '';
  var back = e(BackBtn, {onClick:function(){ if (st.view === 'confirm') set({view:'choose'}); else props.go('me'); }, label:st.view === 'confirm' ? 'Back' : 'Me'});

  if (st.view === 'done') return e(React.Fragment, null, e(BackBtn, {onClick:function(){ props.go('me'); }, label:'Me'}),
    e('div', {className:'panel stack', role:'status'},
      e('h1', null, 'Done. A fresh start.'),
      e('p', null, st.done),
      e('p', {className:'small muted'}, acct.session ? 'This reset is also saved to your account, so the old progress won’t come back on your other devices.' : 'Your progress is saved in this browser only. If you log in later, this reset goes with it.')),
    e('button', {className:'btn btn-primary btn-block', onClick:function(){ props.go('home'); }}, 'Back to Home'));

  if (st.view === 'confirm') {
    var w = resetWhat(st.kind, courseName), title = st.kind === 'course' ? 'Reset ' + courseName + '?' : st.kind === 'all' ? 'Reset everything?' : st.kind === 'cards' ? 'Reset your flashcards?' : 'Reset your practice exam history?';
    return e(React.Fragment, null, back,
      e(Heading, {eyebrow:'Me · Reset progress', title:title}),
      e('div', {className:'panel stack reset-confirm'},
        e('b', null, 'This will erase:'),
        e('ul', {className:'debrief'}, w.erase.map(function(x, i){ return e('li', {key:'e' + i}, x); })),
        e('p', {className:'small'}, e('b', null, 'Kept: '), w.keep),
        e('p', {className:'small bad-text'}, 'This can’t be undone' + (acct.session ? ', and it also clears this from your account.' : '.'))),
      st.backedUp ? e('p', {className:'verdict good'}, '✓ Your backup file has been downloaded.')
        : e('button', {className:'btn btn-ghost btn-block', onClick:function(){ exportProgress(d); set({backedUp:true}); }}, '⬇ Export a backup first'),
      e('div', {className:'btn-pair'},
        e('button', {className:'btn btn-ghost', onClick:function(){ props.go('me'); }}, 'Cancel'),
        e('button', {className:'btn btn-danger', onClick:function(){
          props.onReset(st.kind, st.course);
          set({view:'done', done:st.kind === 'course' ? courseName + ' has been reset.' : st.kind === 'all' ? 'Your progress has been reset.' : st.kind === 'cards' ? 'Your flashcards have been reset.' : 'Your practice exam history has been cleared.'});
        }}, 'Yes, reset')));
  }

  var ready = st.kind && (st.kind !== 'course' || st.course);
  return e(React.Fragment, null, back,
    e(Heading, {eyebrow:'Me · Your data', title:'Reset progress', sub:'Choose what to reset. You’ll see exactly what will be erased before anything changes.'}),
    e('div', {className:'stack reset-choices', role:'radiogroup', 'aria-label':'What to reset'}, RESET_CHOICES.map(function(c){
      var on = st.kind === c.id;
      return e('button', {key:c.id, className:'reset-choice' + (on ? ' on' : ''), role:'radio', 'aria-checked':on, onClick:function(){ set({kind:c.id}); }},
        e('span', {className:'reset-dot', 'aria-hidden':'true'}),
        e('span', {className:'grow-text'}, e('b', null, c.name), e('span', {className:'small muted'}, c.sub)));
    })),
    st.kind === 'course' ? e('div', {className:'panel stack'},
      e('b', {id:'reset-course'}, 'Which course?'),
      e('div', {className:'chips', role:'group', 'aria-labelledby':'reset-course'}, COURSES.map(function(c){
        return e('button', {key:c.id, className:'chip', 'aria-pressed':st.course === c.id, onClick:function(){ set({course:c.id}); }}, c.name);
      }))) : null,
    e('button', {className:'btn btn-primary btn-block', disabled:!ready, onClick:function(){ set({view:'confirm', backedUp:false}); }}, 'Continue'),
    e('p', {className:'note'}, 'Nothing is erased until you tap “Yes, reset” on the next screen.'));
}

/* The row in Me › Settings › Your data. */
function ResetRow(props){
  return e('div', {className:'stack', style:{gap:'8px'}},
    e('h3', {style:{margin:0}}, 'Your data'),
    e('button', {className:'li setting-row', onClick:function(){ props.go('backup'); }},
      e('span', {className:'grow'}, e('b', null, 'Back up your progress'), e('span', {className:'small muted'}, 'Export to a file, or import one')), e('span', {className:'chev', 'aria-hidden':'true'}, '›')),
    e('button', {className:'li setting-row', onClick:function(){ props.go('resetdata'); }},
      e('span', {className:'grow'}, e('b', null, 'Reset progress'), e('span', {className:'small muted'}, 'Everything, one course, flashcards only, or practice exam history')), e('span', {className:'chev', 'aria-hidden':'true'}, '›')));
}
