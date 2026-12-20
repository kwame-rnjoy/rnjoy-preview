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

function Organ(props){
  var sel = props.selected === props.id;
  function act(){ props.onPick(props.id); }
  var attrs = {className:'organ organ-' + props.id + (sel ? ' sel' : ''), role:'button', tabIndex:0, 'aria-label':BODY_BY[props.id].name, 'aria-pressed':sel,
      onClick:act, onKeyDown:function(ev){ if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); act(); } }};
  /* pass the shapes as separate children (not as one array) so React needs no keys */
  return e.apply(null, ['g', attrs, e('title', null, BODY_BY[props.id].name)].concat(props.children));
}

function BodyDiagram(props){
  var p = {selected:props.selected, onPick:props.onPick};
  return e('svg', {className:'body-svg', viewBox:'0 0 240 450', role:'group', 'aria-label':'Body map. Choose a body system.'},
    e(Organ, Object.assign({id:'skin'}, p),
      e('circle', {cx:120, cy:46, r:30}),
      e('rect', {x:108, y:72, width:24, height:22, rx:6}),
      e('path', {d:'M62 98 Q120 84 178 98 Q186 100 188 112 L206 250 Q208 262 198 262 L190 262 L172 150 L168 270 Q168 280 160 280 L80 280 Q72 280 72 270 L68 150 L50 262 L42 262 Q32 262 34 250 L52 112 Q54 100 62 98 Z'}),
      e('path', {d:'M80 276 L118 276 L114 436 Q114 444 106 444 L92 444 Q86 444 86 436 Z'}),
      e('path', {d:'M122 276 L160 276 L154 436 Q154 444 148 444 L134 444 Q126 444 126 436 Z'})),
    e(Organ, Object.assign({id:'bones'}, p),
      e('path', {d:'M95 300 a6 6 0 1 1 10 0 L103 380 a6 6 0 1 1 -6 0 Z'}),
      e('path', {d:'M135 300 a6 6 0 1 1 10 0 L143 380 a6 6 0 1 1 -6 0 Z'}),
      e('path', {d:'M48 140 a5 5 0 1 1 9 -2 L48 220 a5 5 0 1 1 -6 -1 Z'}),
      e('path', {d:'M183 138 a5 5 0 1 1 9 2 L198 219 a5 5 0 1 1 -6 1 Z'})),
    e(Organ, Object.assign({id:'brain'}, p),
      e('path', {d:'M100 44 Q100 24 120 23 Q140 24 140 44 Q140 56 128 57 L112 57 Q100 56 100 44 Z'}),
      e('path', {d:'M120 26 L120 55 M108 36 Q114 40 108 46 M132 36 Q126 40 132 46', className:'organ-line', fill:'none'})),
    e(Organ, Object.assign({id:'lungs'}, p),
      e('path', {d:'M112 112 Q92 110 86 136 Q82 160 88 176 Q100 180 112 172 Z'}),
      e('path', {d:'M128 112 Q148 110 154 136 Q158 160 152 176 Q140 180 128 172 Z'})),
    e(Organ, Object.assign({id:'heart'}, p),
      e('path', {d:'M128 146 Q120 136 113 144 Q107 152 116 162 L129 174 L140 160 Q146 150 139 144 Q133 140 128 146 Z'})),
    e(Organ, Object.assign({id:'liver'}, p),
      e('path', {d:'M84 192 Q90 182 118 184 Q126 186 124 194 Q118 206 100 210 Q86 210 84 200 Z'})),
    e(Organ, Object.assign({id:'gi'}, p),
      e('path', {d:'M130 186 Q150 182 154 196 Q156 210 142 214 Q132 214 128 206 Q134 202 130 196 Z'}),
      e('rect', {x:92, y:226, width:56, height:40, rx:16}),
      e('path', {d:'M100 238 Q120 232 140 238 M100 250 Q120 244 140 250', className:'organ-line', fill:'none'})),
    e(Organ, Object.assign({id:'pancreas'}, p),
      e('path', {d:'M106 216 Q122 210 142 214 Q148 216 144 220 Q124 224 108 222 Q102 220 106 216 Z'})),
    e(Organ, Object.assign({id:'kidneys'}, p),
      e('path', {d:'M84 214 Q76 222 80 236 Q84 244 90 240 Q86 230 92 222 Q90 212 84 214 Z'}),
      e('path', {d:'M156 214 Q164 222 160 236 Q156 244 150 240 Q154 230 148 222 Q150 212 156 214 Z'})));
}

function BodyMap(props){
  var s = useNavState('body.sel', null); var sel = s[0], setSel = s[1];
  var b = sel ? BODY_BY[sel] : null;
  function pick(id){ setSel(id); }
  function section(title, items, cls){
    return e('div', {className:'body-sec ' + (cls || '')},
      e('h3', null, title),
      e('ul', {className:'debrief small'}, items.map(function(it, i){ return e('li', {key:'i' + i}, it); })));
  }
  return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ props.go('learn'); }, label:'Study'}),
    e(Heading, {eyebrow:'Learn · Body Map', title:'Tap a body system', sub:'See common conditions, key assessments, main medicines and warning signs, then quiz yourself on that system. The body’s right side is on your left, as when you face a client.'}),
    e('div', {className:'body-layout'},
      e('div', {className:'body-figure'}, e(BodyDiagram, {selected:sel, onPick:pick})),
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
      : e('p', {className:'note'}, 'Tap a part of the body, or choose a system from the list.'));
}
