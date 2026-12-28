/* RNJoy Prep: Quick Tips. One short tip at a time (NCLEX tricks, memory hooks, safety rules, key facts), each built only from
 * facts already in the app (data/tips.js lists where each came from). A free Quick Tip card on Home, and Study › Quick Tips to
 * browse them all by course (the first QT_FREE tips are free; the rest are Premium). Share makes a picture of the tip. */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 25000); }, 2000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

var TIPS = RNJOY.TIPS || [];
TIPS.forEach(function(t, i){ t.n = i; });
var QT_FREE = 20;
function tipFree(t){ return isPremium() || !!(t && t.n < QT_FREE); }
PREMIUM_FEATURES.tipsAll = {name:'Every Quick Tip', what:'All ' + TIPS.length + ' Quick Tips, by course: NCLEX tricks, memory hooks and safety rules you can read in 5 seconds.'};
var QT_KIND_ICON = {'NCLEX trick':'target', 'Memory hook':'bulb', 'Safety rule':'shield', 'Key fact':'pushpin'};   /* line icons (TopicIcon, js/study.js) */

/* A different tip each time (never the same one twice in a row). */
function qtRandom(list, not){
  if (!list.length) return null;
  if (list.length === 1) return list[0];
  var t; do { t = list[Math.floor(Math.random() * list.length)]; } while (t === not);
  return t;
}

/* ---------- share: a square picture of the tip (phone share sheet; otherwise saved to downloads) ---------- */
function qtImage(t){
  var fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('600 64px Lexend'), document.fonts.load('600 40px "Source Sans 3"')]).catch(function(){}) : Promise.resolve();
  var logoP = typeof crashLogo === 'function' ? crashLogo() : Promise.resolve(null);
  return Promise.all([logoP, fonts]).then(function(r){
    var logo = r[0], W = 1080, H = 1080, c = document.createElement('canvas');
    c.width = W; c.height = H;
    var cx = c.getContext('2d');
    var g = cx.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#0B5E5A'); g.addColorStop(1, '#0E7470');
    cx.fillStyle = g; cx.fillRect(0, 0, W, H);
    var head = 'Lexend, "Source Sans 3", system-ui, sans-serif', body = '"Source Sans 3", system-ui, sans-serif';
    if (logo) cx.drawImage(logo, W - 80 - 96, 80, 96, 96);   /* the logo, small, top right */
    cx.textBaseline = 'alphabetic'; cx.textAlign = 'left';
    cx.fillStyle = '#FFB3A1'; cx.font = '700 36px ' + body;
    cx.fillText(('Quick Tip · ' + t.topic).toUpperCase(), 80, 140);
    cx.fillStyle = 'rgba(255,255,255,.75)'; cx.font = '600 32px ' + body; cx.fillText(t.kind, 80, 190);
    /* the tip itself: as big as fits */
    var size = 72, lines;
    function wrap(sz){ cx.font = '600 ' + sz + 'px ' + head; var words = t.text.split(' '), line = '', out = [];
      words.forEach(function(w){ var s = line ? line + ' ' + w : w; if (cx.measureText(s).width > W - 160 && line) { out.push(line); line = w; } else line = s; });
      if (line) out.push(line); return out; }
    do { lines = wrap(size); if (lines.length * size * 1.3 <= 620) break; size -= 4; } while (size > 36);
    var top = 260 + Math.max(0, (620 - lines.length * size * 1.3) / 2);
    cx.fillStyle = '#FFFFFF';
    lines.forEach(function(l, i){ cx.fillText(l, 80, top + size + i * size * 1.3); });
    var x = 80;
    cx.font = '600 44px ' + head;
    [['RN', '#FFFFFF'], ['Joy', '#FFB3A1'], [' Prep', 'rgba(255,255,255,.8)']].forEach(function(p){ cx.fillStyle = p[1]; cx.fillText(p[0], x, H - 90); x += cx.measureText(p[0]).width; });
    cx.fillStyle = 'rgba(255,255,255,.85)'; cx.font = '600 34px ' + body; cx.textAlign = 'right'; cx.fillText('rnjoyprep.com', W - 80, H - 90);
    cx.fillStyle = 'rgba(255,255,255,.65)'; cx.font = '400 24px ' + body; cx.textAlign = 'left'; cx.fillText('For study purposes only.', 80, H - 48);
    return new Promise(function(res, rej){ c.toBlob(function(b){ if (b) res(b); else rej(new Error('no image')); }, 'image/png'); });
  });
}
function qtSave(blob){
  var url = URL.createObjectURL(blob), a = document.createElement('a');
  a.href = url; a.download = 'rnjoy-prep-quick-tip.png';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(function(){ URL.revokeObjectURL(url); }, 4000);
  return 'downloaded';
}
/* Resolves 'shared', 'cancelled' or 'downloaded'. */
function qtShare(t){
  var text = t.topic + ': ' + t.text + ' (Quick Tip from RNJoy Prep, rnjoyprep.com)';
  return qtImage(t).then(function(blob){
    var file = null;
    try { file = new File([blob], 'rnjoy-prep-quick-tip.png', {type:'image/png'}); } catch (err) {}
    if (file && navigator.canShare && navigator.share && navigator.canShare({files:[file]})) {
      return navigator.share({files:[file], title:'RNJoy Prep Quick Tip', text:text}).then(function(){ return 'shared'; }, function(err){ return err && err.name === 'AbortError' ? 'cancelled' : qtSave(blob); });
    }
    if (navigator.share) return navigator.share({title:'RNJoy Prep Quick Tip', text:text}).then(function(){ return 'shared'; }, function(err){ return err && err.name === 'AbortError' ? 'cancelled' : qtSave(blob); });
    return qtSave(blob);
  });
}

/* The tip card: big, readable, the logo small in a corner. Tapping it shows another tip when onNext is given. */
function TipCard(props){
  var t = props.tip;
  if (!t) return null;
  var course = COURSE[t.course];
  var inner = [
    e('img', {key:'l', className:'qt-logo', src:'logo.svg', alt:'', width:28, height:28}),
    e('span', {key:'k', className:'qt-kind'}, e(TopicIcon, {name:QT_KIND_ICON[t.kind] || 'pushpin', className:'qt-kind-ic'}), ' ', t.kind),
    e('span', {key:'t', className:'qt-topic'}, t.topic + (course && props.showCourse ? ' · ' + course.name : '')),
    e('p', {key:'x', className:'qt-text'}, t.text),
    props.onNext ? e('span', {key:'h', className:'qt-hint small', 'aria-hidden':'true'}, 'Tap for another tip') : null
  ];
  return props.onNext
    ? e('button', {className:'qt-card', onClick:props.onNext, 'aria-label':'Quick tip. ' + t.topic + '. ' + t.text + ' Tap for another tip.'}, inner)
    : e('div', {className:'qt-card', role:'group', 'aria-label':'Quick tip: ' + t.topic}, inner);
}
function QtShareBtn(props){
  var s = useState(''); var msg = s[0], setMsg = s[1];
  useEffect(function(){ setMsg(''); }, [props.tip && props.tip.n]);
  function go(){
    setMsg('Making the picture…');
    qtShare(props.tip).then(function(r){ setMsg(r === 'downloaded' ? 'Picture saved to your downloads.' : r === 'shared' ? 'Shared. Thanks! 💚' : ''); },
      function(){ setMsg('Sorry, sharing didn’t work on this device.'); });
  }
  return e(React.Fragment, null,
    e('button', {className:'btn btn-ghost', onClick:go}, '↗ Share'),
    msg ? e('span', {className:'small muted qt-msg', role:'status'}, msg) : null);
}

/* Home: a free Quick Tip card for everyone. */
function QuickTipHome(){
  var st = useNavState('study.tip', function(){ return qtRandom(TIPS); }, {quiet:true}); var tip = st[0], setTip = st[1];   /* Back shows the same tip */
  if (!tip) return null;
  function next(){ setTip(function(t){ return qtRandom(TIPS, t); }); }
  return e('section', {className:'stack qt-home', 'aria-labelledby':'qt-home-h'},
    e('h2', {id:'qt-home-h', className:'eyebrow', style:{margin:0}}, 'Quick Tip'),
    e(TipCard, {tip:tip, onNext:next}),
    e('div', {className:'row qt-actions'},
      e('button', {className:'btn btn-ghost', onClick:next}, '↻ New tip'),
      e(QtShareBtn, {tip:tip})));
}

/* Study: the way in. */
function QuickTipsTile(props){
  return e('button', {className:'arcade-entry', onClick:props.onClick},
    e(Icon3, {name:'quick-tips'}),
    e('span', {className:'grow-text'}, e('b', null, 'Quick Tips', ' ', lockMark(!isPremium())),
      e('span', {className:'small muted'}, TIPS.length + ' quick NCLEX tricks' + (isPremium() ? '' : ' · ' + QT_FREE + ' free'))),
    e('span', {className:'chev', 'aria-hidden':'true'}, '›'));
}

/* Study › Quick Tips: browse by course; open a tip to read it big, step through and share. */
function TipsScreen(props){
  var ctx = React.useContext(PlanCtx);
  var v = props.view;
  function setV(x){ props.setView(function(o){ return Object.assign({}, o, x); }); }
  var courses = COURSES.filter(function(c){ return TIPS.some(function(t){ return t.course === c.id; }); });
  if (typeof semSort === 'function') courses = semSort(courses, function(c){ return c.id; });   /* Pick your semester: the student's courses first */
  var list = v.course ? TIPS.filter(function(t){ return t.course === v.course; }) : TIPS;
  useEffect(function(){ window.scrollTo(0, 0); }, [v.open == null]);
  function locked(){ ctx.showLocked('tipsAll', 'tips', 'This tip is Premium', 'The first ' + QT_FREE + ' Quick Tips are free, and a new tip shows on Home every time you tap it. Premium unlocks all ' + TIPS.length + ' to browse by course.'); }
  if (v.open != null && TIPS[v.open]) {
    var t = TIPS[v.open];
    if (!tipFree(t)) { setTimeout(locked, 0); return null; }
    var free = list.filter(tipFree), i = free.indexOf(t);
    var step = function(d){ var n = free[(i + d + free.length) % free.length]; if (n) setV({open:n.n}); };
    return e(React.Fragment, null,
      e(BackBtn, {onClick:function(){ setV({open:null}); }, label:'Quick Tips'}),
      e(TipCard, {tip:t, showCourse:true}),
      e('div', {className:'row qt-actions'},
        free.length > 1 ? e('button', {className:'btn btn-ghost', onClick:function(){ step(-1); }, 'aria-label':'Previous tip'}, '‹ Previous') : null,
        free.length > 1 ? e('button', {className:'btn btn-ghost', onClick:function(){ step(1); }, 'aria-label':'Next tip'}, 'Next ›') : null,
        e(QtShareBtn, {tip:t})),
      e('p', {className:'small muted num'}, (i + 1) + ' of ' + free.length + (v.course ? ' in ' + COURSE[v.course].name : '')),
      e(ReportLink, {kind:'tip', id:'tip-' + t.n, title:t.topic}));
  }
  return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ props.go(v.back || 'learn'); }, label:v.back === 'home' ? 'Home' : 'Study'}),
    e(Heading, {eyebrow:'Study', title:'Quick Tips', sub:TIPS.length + ' NCLEX tricks, memory hooks and safety rules, each one you can read in 5 seconds. Tap a tip to read it big and share it.'}),
    isPremium() ? null : e('p', {className:'small muted lock-note'}, e(LockIcon), ' Free plan: the first ' + QT_FREE + ' tips, plus a new tip on Home every time you tap it. Premium unlocks all ' + TIPS.length + '.'),
    e('div', {className:'chip-row qt-filter', role:'group', 'aria-label':'Choose a course'},
      [e('button', {key:'all', className:'chip', 'aria-pressed':!v.course, onClick:function(){ setV({course:null}); }}, 'All ' + TIPS.length)].concat(courses.map(function(c){
        var n = TIPS.filter(function(t){ return t.course === c.id; }).length;
        return e('button', {key:c.id, className:'chip', 'aria-pressed':v.course === c.id, onClick:function(){ setV({course:c.id}); }}, c.name + ' ' + n);
      }))),
    (v.course ? courses.filter(function(c){ return c.id === v.course; }) : courses).map(function(c, i, all){
      var ts = list.filter(function(t){ return t.course === c.id; });
      var label = v.course || typeof semMine !== 'function' ? null : semNclex() ? (i === 0 ? semOrderLabel() : null)
        : semCourses() ? (i === 0 && semMine(c.id) ? 'Your courses' : !semMine(c.id) && (i === 0 || semMine(all[i - 1].id)) ? 'All courses' : null) : null;
      return e('section', {key:c.id, className:'stack', style:{gap:'8px'}},
        label ? e(SemLabel, null, label) : null,
        e('h2', null, c.name),
        e('div', {className:'list'}, ts.map(function(t){
          var free = tipFree(t);
          return e('button', {key:t.n, className:'li qt-li', onClick:function(){ if (free) setV({open:t.n}); else locked(); }, 'aria-label':t.topic + (free ? ': ' + t.text : ', Premium')},
            e('span', {className:'qt-li-ic', 'aria-hidden':'true'}, e(TopicIcon, {name:QT_KIND_ICON[t.kind] || 'pushpin'})),
            e('span', {className:'grow'},
              e('b', null, t.topic, ' ', lockMark(!free)),
              free ? e('span', {className:'small'}, t.text) : e('span', {className:'small muted'}, 'Premium tip')));
        })));
    }),
    e('p', {className:'note'}, 'Every tip comes from facts already checked in the app. For study purposes only.'));
}
REPORT_KIND.tip = 'Quick Tip';
