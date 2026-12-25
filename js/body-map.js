/* RNJoy Prep: Body Map. */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); }, 2000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

/* ================= BODY MAP ================= */
var RAW_BODY_Q = RNJOY.RAW_BODY_Q;   /* content: data/body-map.js */
var BODY_QUESTIONS = RAW_BODY_Q.map(function(x){ return {id:x.id, topic:x.topic, q:x.q, o:x.o}; });

var BODY = RNJOY.BODY;   /* content: data/body-map.js */
var BODY_BY = {};
BODY.forEach(function(b){ BODY_BY[b.id] = b; });
function bodyPool(id){
  var all = {};
  QUESTIONS.concat(BODY_QUESTIONS).forEach(function(q){ all[q.id] = q; });
  return BODY_BY[id].qs.map(function(qid){ return all[qid]; }).filter(Boolean);
}

/* The picture: images/body-map/ (made from Kwame's 4K original, which is not published). Each spot's x and y are percentages of the WHOLE picture
 * (data/body-map-cards.js), so a spot stays on its organ at any size. The frame hides the empty margins, so the body shows bigger on a phone. */
var BODY_SPOTS = RNJOY.BODY_SPOTS, BODY_CARD_BY = {};
RNJOY.BODY_CARDS.forEach(function(c){ BODY_CARD_BY[c.id] = c; });
var BODY_FRAME = {x:15, y:5, w:70, h:91}, BODY_MAX_ZOOM = 4;

/* which part of the picture shows: z = zoom, x and y = its top left corner, in % of the picture */
function bodyClamp(v){
  var z = Math.max(1, Math.min(BODY_MAX_ZOOM, v.z)), f = BODY_FRAME;
  return {z:z, x:Math.max(f.x, Math.min(f.x + f.w - f.w / z, v.x)), y:Math.max(f.y, Math.min(f.y + f.h - f.h / z, v.y))};
}
/* zoom to z, keeping the picture point under (fx, fy) in place; fx and fy = 0 to 1 across the frame */
function bodyZoomAt(v, z, fx, fy){
  z = Math.max(1, Math.min(BODY_MAX_ZOOM, z));
  var f = BODY_FRAME;
  return bodyClamp({z:z, x:v.x + fx * f.w * (1 / v.z - 1 / z), y:v.y + fy * f.h * (1 / v.z - 1 / z)});
}

function BodyPicture(props){
  var vs = useState(function(){ return bodyClamp({z:1, x:0, y:0}); }), v = vs[0], setV = vs[1];
  var frame = useRef(null), pts = useRef({}), moved = useRef(false);
  function down(ev){
    if (ev.pointerType === 'mouse' && ev.button !== 0) return;
    if (!Object.keys(pts.current).length) moved.current = false;
    pts.current[ev.pointerId] = {x:ev.clientX, y:ev.clientY, x0:ev.clientX, y0:ev.clientY};
  }
  function move(ev){
    var p = pts.current[ev.pointerId]; if (!p) return;
    var ids = Object.keys(pts.current), box = frame.current.getBoundingClientRect(), f = BODY_FRAME;
    var other = ids.length > 1 ? pts.current[ids.filter(function(i){ return i !== String(ev.pointerId); })[0]] : null;
    if (!moved.current && !other && Math.hypot(ev.clientX - p.x0, ev.clientY - p.y0) < 8) return;
    moved.current = true;
    if (frame.current.setPointerCapture) { try { frame.current.setPointerCapture(ev.pointerId); } catch (err) {} }
    var nx = ev.clientX, ny = ev.clientY, ox = p.x, oy = p.y;
    p.x = nx; p.y = ny;
    if (other) {
      var k = Math.hypot(nx - other.x, ny - other.y) / Math.max(1, Math.hypot(ox - other.x, oy - other.y));
      var mx = ((nx + other.x) / 2 - box.left) / box.width, my = ((ny + other.y) / 2 - box.top) / box.height;
      setV(function(c){ var n = bodyZoomAt(c, c.z * k, mx, my); return bodyClamp({z:n.z, x:n.x - (nx - ox) / 2 / box.width * f.w / n.z, y:n.y - (ny - oy) / 2 / box.height * f.h / n.z}); });
    } else setV(function(c){ return c.z === 1 ? c : bodyClamp({z:c.z, x:c.x - (nx - ox) / box.width * f.w / c.z, y:c.y - (ny - oy) / box.height * f.h / c.z}); });
  }
  function up(ev){ delete pts.current[ev.pointerId]; }
  /* the 44px tap areas of close organs overlap, so a tap opens the spot nearest to the finger; a key press opens the focused one */
  function tap(ev, id){
    if (moved.current && ev.detail) { moved.current = false; return; }
    if (ev.detail) {
      var best = Infinity;
      [].forEach.call(frame.current.querySelectorAll('.body-spot'), function(b){
        var r = b.getBoundingClientRect(), d = Math.hypot(ev.clientX - r.left - r.width / 2, ev.clientY - r.top - r.height / 2);
        if (d < best) { best = d; id = b.getAttribute('data-spot'); }
      });
    }
    var b = frame.current.querySelector('[data-spot="' + id + '"]'); if (b) b.focus({preventScroll:true});   /* iPhones don't focus a tapped button; the card gives the focus back to it */
    props.onPick(id);
  }
  function zoom(k){ setV(function(c){ return bodyZoomAt(c, c.z * k, .5, c.z === 1 ? .38 : .5); }); }   /* the first zoom goes to the chest and belly */
  /* a spot reached with the Tab key while it is outside the zoomed view is brought into it */
  function show(s){ setV(function(c){
    var w = BODY_FRAME.w / c.z, h = BODY_FRAME.h / c.z;
    return s.x >= c.x && s.x <= c.x + w && s.y >= c.y && s.y <= c.y + h ? c : bodyClamp({z:c.z, x:s.x - w / 2, y:s.y - h / 2});
  }); }
  var w = BODY_FRAME.w / v.z, h = BODY_FRAME.h / v.z;
  return e('div', {className:'body-figure'},
    e('div', {ref:frame, className:'body-frame' + (v.z > 1 ? ' zoomed' : ''), role:'group', 'aria-label':'Body map. Choose an organ.',
        onPointerDown:down, onPointerMove:move, onPointerUp:up, onPointerCancel:up, onScroll:function(ev){ ev.currentTarget.scrollTop = ev.currentTarget.scrollLeft = 0; }},
      e('div', {className:'body-stage', style:{width:100 / w * 100 + '%', height:100 / h * 100 + '%', left:-v.x / w * 100 + '%', top:-v.y / h * 100 + '%'}},
        e('img', {src:'images/body-map/body-800.webp', srcSet:'images/body-map/body-800.webp 800w, images/body-map/body-1600.webp 1600w', sizes:v.z > 1 ? '1600px' : '(min-width:560px) 540px, 480px',
          width:800, height:1200, alt:'', draggable:false, decoding:'async'}),
        BODY_SPOTS.map(function(s){
          return e('button', {key:s.id, type:'button', className:'body-spot', 'data-spot':s.id, 'aria-label':s.label, 'aria-haspopup':'dialog', style:{left:s.x + '%', top:s.y + '%'},
            onFocus:function(){ show(s); }, onClick:function(ev){ tap(ev, s.id); }}, e('span', {'aria-hidden':'true'}));
        }))),
    e('div', {className:'body-zoom', role:'group', 'aria-label':'Zoom'},
      e('button', {type:'button', 'aria-label':'Zoom in', disabled:v.z >= BODY_MAX_ZOOM, onClick:function(){ zoom(1.6); }}, e(BodyIcon, {d:'M12 5v14M5 12h14'})),
      e('button', {type:'button', 'aria-label':'Zoom out', disabled:v.z <= 1, onClick:function(){ zoom(1 / 1.6); }}, e(BodyIcon, {d:'M5 12h14'}))));
}
function BodyIcon(props){
  return e('svg', {viewBox:'0 0 24 24', width:24, height:24, fill:'none', stroke:'currentColor', strokeWidth:2, strokeLinecap:'round', 'aria-hidden':'true', focusable:'false'}, e('path', {d:props.d}));
}

/* The card of one organ, from the bottom of the screen. Closes with the button, a tap outside, a swipe down, Escape or Back. */
function BodyCard(props){
  var c = props.card, sheet = useRef(null), close = useRef(props.onClose); close.current = props.onClose;
  useEffect(function(){
    var el = sheet.current, from = document.activeElement, y0 = null, x0 = 0, dy = 0, root = document.documentElement;
    root.classList.add('body-card-open');
    el.querySelector('.body-card-x').focus({preventScroll:true});
    function key(ev){
      if (ev.key === 'Escape' || ev.key === 'Esc') { close.current(); return; }
      if (ev.key !== 'Tab') return;
      var f = el.querySelectorAll('button, a[href], [tabindex="0"]'), first = f[0], last = f[f.length - 1];
      if (ev.shiftKey && document.activeElement === first) { ev.preventDefault(); last.focus(); }
      else if (!ev.shiftKey && document.activeElement === last) { ev.preventDefault(); first.focus(); }
    }
    /* a swipe down closes it, from the top strip or from the text when that is scrolled to its top */
    function start(ev){
      var box = el.querySelector('.body-card-scroll');
      y0 = ev.touches.length === 1 && (!box.contains(ev.target) || box.scrollTop <= 0) ? ev.touches[0].clientY : null; x0 = ev.touches[0].clientX; dy = 0;
    }
    function drag(ev){
      if (y0 === null) return;
      var d = ev.touches[0].clientY - y0;
      if (!dy && (d < 6 || Math.abs(ev.touches[0].clientX - x0) > d)) { if (d < -6) y0 = null; return; }
      dy = Math.max(0, d); if (ev.cancelable) ev.preventDefault();
      el.style.transition = 'none'; el.style.transform = 'translateY(' + dy + 'px)';
    }
    function end(){ if (y0 === null) return; y0 = null; el.style.transition = ''; if (dy > 90) close.current(); else el.style.transform = ''; dy = 0; }
    document.addEventListener('keydown', key);
    el.addEventListener('touchstart', start, {passive:true}); el.addEventListener('touchmove', drag, {passive:false}); el.addEventListener('touchend', end); el.addEventListener('touchcancel', end);
    return function(){
      root.classList.remove('body-card-open'); document.removeEventListener('keydown', key);
      if (from && from.focus && document.contains(from)) from.focus({preventScroll:true});
    };
  }, []);
  function sec(title, body, cls){ return e('section', {className:'body-card-sec' + (cls ? ' ' + cls : '')}, e('h3', null, title), body); }
  function list(items){ return e('ul', null, items.map(function(t, i){ return e('li', {key:i}, t); })); }
  return e('div', {className:'sheet-backdrop body-card-back', onClick:function(ev){ if (ev.target === ev.currentTarget) props.onClose(); }},
    e('div', {ref:sheet, className:'pick-sheet body-card', role:'dialog', 'aria-modal':'true', 'aria-labelledby':'body-card-h'},
      e('div', {className:'body-card-top'},
        e('span', {className:'body-card-grip', 'aria-hidden':'true'}),
        e('h2', {id:'body-card-h'}, c.title),
        e('button', {type:'button', className:'body-card-x', 'aria-label':'Close', onClick:props.onClose}, e(BodyIcon, {d:'M6 6l12 12M18 6 6 18'}))),
      e('div', {className:'body-card-scroll', tabIndex:0, role:'group', 'aria-labelledby':'body-card-h'},
        /* the diagram, its numbers and their names; until the picture is ready (c.pic), an empty space holds its place */
        c.pic ? e('figure', {className:'body-card-fig'},
          e('div', {className:'body-card-pic'},
            e('img', {src:c.pic, alt:c.picAlt, width:1200, height:900, decoding:'async'}),
            e('svg', {className:'body-lines', viewBox:'0 0 100 100', preserveAspectRatio:'none', 'aria-hidden':'true', focusable:'false'}, c.labels.filter(function(l){ return l.length > 3; }).map(function(l, i){ return e('line', {key:i, x1:l[0], y1:l[1], x2:l[3], y2:l[4]}); })),
            c.labels.map(function(l, i){ return e('span', {key:i, className:'body-pin', 'aria-hidden':'true', style:{left:l[0] + '%', top:l[1] + '%'}}, i + 1); })),
          c.picNote ? e('p', {className:'small body-pic-note'}, c.picNote) : null,
          e('ol', {className:'body-labels'}, c.labels.map(function(l, i){ return e('li', {key:i}, e('span', {className:'body-pin', 'aria-hidden':'true'}, i + 1), e('span', null, l[2])); })))
          : e('div', {className:'body-card-pic empty'}, e('span', {className:'small muted'}, 'Diagram coming soon')),
        sec('What it does', e('p', null, c.what)),
        sec('Think of it like this', e('p', null, c.analogy), 'like'),
        sec('Nursing points', list(c.points)),
        sec('What to assess', Array.isArray(c.assess) ? list(c.assess) : e('p', null, c.assess)),
        sec('NCLEX tip', e('p', null, c.tip), 'tip'),
        sec('Related chapters', Array.isArray(c.chapters) ? list(c.chapters) : e('p', null, c.chapters)))));
}

function BodyMap(props){
  var s = useNavState('body.sel', null); var sel = s[0], setSel = s[1];
  var b = sel ? BODY_BY[sel] : null;
  function pick(id){ setSel(id); }
  var o = useNavState('body.card', null, {overlay:true}), card = o[0] ? BODY_CARD_BY[o[0]] : null;
  function section(title, items, cls){
    return e('div', {className:'body-sec ' + (cls || '')},
      e('h3', null, title),
      e('ul', {className:'debrief small'}, items.map(function(it, i){ return e('li', {key:'i' + i}, it); })));
  }
  return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ props.go('learn'); }, label:'Study'}),
    e(Heading, {eyebrow:'Learn · Body Map', title:'Tap an organ', sub:'Tap a dot to see what the organ does, what to assess and an NCLEX tip. The body’s right side is on your left, as when you face a client.'}),
    e(BodyPicture, {onPick:function(id){ o[1](id); }}),
    e('div', {className:'stack body-systems', style:{gap:'12px'}},
      e('h2', null, 'Study by body system'),
      e('p', {className:'muted small'}, 'Common conditions, key assessments, main medicines and warning signs, then a quiz.'),
      e('div', {className:'chips body-chips', role:'group', 'aria-label':'Body systems'}, BODY.map(function(x){
        return e('button', {key:x.id, className:'chip', 'aria-pressed':sel === x.id, onClick:function(){ pick(x.id); }}, x.name);
      }))),
    b ? e('div', {className:'panel body-detail', 'aria-live':'polite'},
      e('div', {className:'stack', style:{gap:'4px'}},
        e('span', {className:'eyebrow'}, 'Body system'),
        e('h2', null, b.name),
        e('p', {className:'muted small'}, b.blurb)),
      section('Common conditions', b.conditions),
      section('Key assessments', b.assess),
      section('Main medicines', b.meds),
      section('Warning signs: act now', b.warn, 'warn'),
      e('button', {className:'btn btn-primary btn-block', onClick:function(){ props.startBodyQuiz(b.id); }}, 'Quiz me on ' + b.name.toLowerCase() + ' (' + Math.min(10, bodyPool(b.id).length) + ' questions)'))
      : null,
    card ? e(BodyCard, {key:card.id, card:card, onClose:function(){ o[1](null); }}) : null);
}
