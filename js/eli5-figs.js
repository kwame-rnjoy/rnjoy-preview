/* RNJoy Prep: the drawings for the Explain It Like I’m 5 pictures. Drawing code only: every word comes from the topic's own data
 * (t.fig, data/eli5-figs.js), so Premium words are never in this public file. Shown by TopicFig (js/topic-figs.js) on the topic page.
 * Inline SVG, 360 wide, no image files: works offline and follows light and dark mode (css/cheat-visuals.css, .topic-fig and .e5p-*).
 * Style: flat, big filled shapes, labels 15 units or more. Teal = normal, amber = the problem. Never coral. */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); }, 2000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

/* ---------- shared pieces ---------- */
function e5pIn(d, s, tf){ return '<g class="csv-in"' + csvD(d) + (tf ? ' transform="' + tf + '"' : '') + '>' + s + '</g>'; }
function e5pShape(d, c){ return '<path d="' + d + '" class="' + c + '"/>'; }
function e5pDot(x, y, r, c){ return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="' + c + '"/>'; }
function e5pLab(x, y, t, o){ o = o || {}; return csvText(x, y, String(t).split('\n'), {fs:o.fs || 15, a:o.a || 'middle', c:o.c || 'csv-tb', lh:18}); }
/* a solid arrow from x1,y1 to x2,y2 */
function e5pArrow(x1, y1, x2, y2, c, w){
  var a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, L = Math.sqrt((x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1)), k = (w || 7) / 2, h = k * 2.5, n = Math.min(L * .55, k * 3.6);
  return '<path transform="translate(' + x1 + ' ' + y1 + ') rotate(' + (Math.round(a * 10) / 10) + ')" d="M0 ' + -k + ' H' + (L - n) + ' V' + -h + ' L' + L + ' 0 L' + (L - n) + ' ' + h + ' V' + k + ' H0 Z" class="' + c + '"/>';
}
/* two panels side by side: a (normal, or the first of two) and b. art(x, i) draws one, 172 wide. hot: which titles are amber */
function e5pTwo(f, h, hot, art){
  var s = '', low = 0;
  [f.a, f.b].forEach(function(p, i){
    var x = i ? 184 : 4, d = i * 4;
    s += csvText(x + 86, 18, p.t, {fs:17, a:'middle', c:hot[i] ? 'csv-tc' : 'csv-th'});
    s += e5pIn(d, csvRect(x, 30, 172, h, hot[i] ? 'e5p-hotbg' : 'e5p-bg', 18)) + art(x, i, d);
    var l = tfFit(p.cap, 172, 15.5);
    s += csvText(x + 86, h + 52, l, {fs:15.5, a:'middle', c:'csv-t', lh:19, anim:true, d:d + 3});
    low = Math.max(low, h + 52 + l.length * 19);
  });
  return {h:low - 6, s:s};
}

/* ---------- the pictures ---------- */
/* Sodium: water moves into a brain cell (low) or out of it (high); the dashed ring is its normal size */
CSV_DRAW.e5sodium = function(f){
  var out = e5pTwo(f, 164, [1, 1], function(x, i, d){
    var cx = x + 86, cy = 112, s = '';
    function salt(p){ return '<rect x="' + (x + p[0] - 5) + '" y="' + (p[1] - 5) + '" width="10" height="10" rx="2" transform="rotate(45 ' + (x + p[0]) + ' ' + p[1] + ')" class="e5p-salt"/>'; }
    s += e5pIn(d, (i ? [[18, 50], [46, 44], [86, 43], [126, 44], [154, 50], [14, 84], [158, 84], [14, 140], [158, 140], [18, 174], [46, 180], [86, 181], [126, 180], [154, 174]] : [[18, 50], [154, 174]]).map(salt).join(''));
    var cell = i ? 'M-1 -29 C10 -34 14 -25 23 -22 C33 -18 26 -8 31 1 C35 11 24 14 20 22 C15 32 6 25 -3 30 C-13 34 -17 24 -25 20 C-34 15 -26 5 -30 -3 C-34 -13 -23 -15 -18 -23 C-14 -30 -8 -26 -1 -29 Z' : 'M0 -56 C32 -56 56 -32 56 0 C56 32 32 56 0 56 C-32 56 -56 32 -56 0 C-56 -32 -32 -56 0 -56 Z';
    s += e5pIn(d + 1, e5pShape(cell, 'e5p-cell') + e5pDot(0, 0, i ? 9 : 15, 'e5p-core'), 'translate(' + cx + ' ' + cy + ')');
    s += e5pIn(d, '<circle cx="' + cx + '" cy="' + cy + '" r="43" class="e5p-ring"/>');
    s += e5pIn(d + 2, [45, 135, 225, 315].map(function(a){
      var r = a * Math.PI / 180, o = i ? 37 : 76, n = i ? 68 : 44; function p(q){ return [Math.round(cx + q * Math.cos(r)), Math.round(cy + q * Math.sin(r))]; }
      var A = p(o), B = p(n); return e5pArrow(A[0], A[1], B[0], B[1], 'e5p-water', 9);
    }).join(''));
    return s;
  });
  var y = out.h + 14;
  out.s += '<rect x="63" y="' + (y - 5) + '" width="10" height="10" rx="2" transform="rotate(45 68 ' + y + ')" class="e5p-salt"/>' + e5pLab(82, y + 5, f.dot, {a:'start', c:'csv-tm'}) +
    '<circle cx="190" cy="' + y + '" r="8" class="e5p-ring"/>' + e5pLab(205, y + 5, f.size, {a:'start', c:'csv-tm'});
  return {h:y + 14, s:out.s};
};

/* Tamponade: the same bag twice; fluid in it leaves less room for the heart */
CSV_DRAW.e5tamponade = function(f){
  var HEART = 'M0 50 C-34 28 -52 8 -52 -14 C-52 -34 -38 -46 -23 -46 C-12 -46 -4 -40 0 -31 C4 -40 12 -46 23 -46 C38 -46 52 -34 52 -14 C52 8 34 28 0 50 Z';
  var BAG = 'M0 66 C-44 42 -67 16 -67 -14 C-67 -44 -46 -62 -22 -62 C-12 -62 -5 -59 0 -54 C5 -59 12 -62 22 -62 C46 -62 67 -44 67 -14 C67 16 44 42 0 66 Z';
  return e5pTwo(f, 180, [0, 1], function(x, i, d){
    var cx = x + 86, cy = 106, at = 'translate(' + cx + ' ' + cy + ')', s = '';
    s += e5pIn(d, e5pShape(BAG, i ? 'e5p-bag hot' : 'e5p-bag'), at);
    s += e5pIn(d + 1, '<g transform="scale(' + (i ? .58 : 1.08) + ')">' + e5pShape(HEART, 'e5p-heart') + '</g>', at);
    if (i) s += e5pIn(d + 2, [[-58, -22, -35, -14], [58, -22, 35, -14], [-34, 36, -20, 20], [34, 36, 20, 20], [0, -50, 0, -25]].map(function(q){ return e5pArrow(q[0], q[1], q[2], q[3], 'csv-hotfill', 7); }).join(''), at);
    s += e5pIn(d + 2, '<path d="M' + cx + ' 188 V' + (i ? 160 : 171) + '" class="e5p-lead"/>' + e5pLab(cx, 202, f[i ? 'b' : 'a'].lab, {c:i ? 'csv-tc' : 'csv-th'}));
    return s;
  });
};

/* Pneumonia: an air sac with air, and one full of fluid and pus; blood flows past both, left to right */
CSV_DRAW.e5pneumonia = function(f){
  var out = e5pTwo(f, 176, [0, 1], function(x, i, d){
    var cx = x + 86, s = '', SAC = 'M-11 -68 V-50 C-40 -46 -54 -24 -54 -2 C-54 28 -30 48 0 48 C30 48 54 28 54 -2 C54 -24 40 -46 11 -50 V-68';
    s += e5pIn(d, e5pShape(SAC, 'e5p-sac'), 'translate(' + cx + ' 104)');
    if (i) s += e5pIn(d + 1, e5pShape('M-9.5 -52 V-48.5 C-39 -44 -52 -23 -52 -2 C-52 27 -29 46 0 46 C29 46 52 27 52 -2 C52 -23 39 -44 9.5 -48.5 V-52 Z', 'e5p-pus'), 'translate(' + cx + ' 104)');
    s += e5pIn(d + 1, e5pLab(cx, i ? 98 : 84, f[i ? 'b' : 'a'].lab, {c:i ? 'e5p-onpus' : 'csv-th'}));
    if (!i) s += e5pIn(d + 1, [[-30, 104], [-10, 98], [14, 104], [33, 97], [-20, 124], [22, 124]].map(function(q){ return e5pDot(cx + q[0], q[1], 6, 'e5p-oxy'); }).join(''));
    /* the blood vessel hugging the sac */
    s += e5pIn(d, '<path d="M' + (x + 2) + ' 178 H' + (x + 170) + '" class="e5p-vessel"/>' + e5pLab(x + 12, 183, f.blood, {a:'start', c:'e5p-onblood'}));
    if (!i) s += e5pIn(d + 2, e5pArrow(cx, 134, cx, 168, 'e5p-oxyarrow', 9) + [[14, 178], [34, 173], [50, 183]].map(function(q){ return e5pDot(cx + q[0], q[1], 6, 'e5p-oxy'); }).join(''));
    s += e5pIn(d + 2, '<path d="M' + (x + 151) + ' 171 l8 7 l-8 7" class="e5p-flow"/>');
    return s;
  });
  var y = out.h + 14;
  out.s += e5pDot(144, y, 6, 'e5p-oxy') + e5pLab(158, y + 5, f.dot, {a:'start', c:'csv-tm'});
  return {h:y + 14, s:out.s};
};

/* Kidney stone: kidney, the thin tube, the stone, the bulge above it */
CSV_DRAW.e5stone = function(f){
  var s = e5pIn(0, csvRect(4, 4, 352, 312, 'e5p-bg', 18));
  /* the tube: wide with backed-up urine above the stone, narrow below it */
  s += e5pIn(1, csvRect(133, 198, 14, 84, 'e5p-lumen', 0) + e5pShape('M106 86 C140 82 160 100 163 128 C165 148 166 164 158 178 L147 200 V282 M133 282 V200 L122 180 C116 162 120 148 118 136 C117 126 114 121 106 121', 'e5p-tube'));
  s += e5pIn(1, e5pShape('M106 88 C138 84 158 101 161 128 C163 147 164 163 156 177 L146 198 H134 L124 179 C118 162 122 148 120 136 C119 125 115 119 106 119 Z', 'e5p-urine'));
  s += e5pIn(0, e5pShape('M74 24 C108 22 128 44 124 68 C122 82 106 86 106 104 C106 122 122 128 124 144 C127 168 106 188 76 186 C42 184 22 148 22 105 C22 62 40 26 74 24 Z', 'e5p-kidney'));
  s += e5pIn(3, e5pShape('M140 178 L153 184 L156 197 L148 208 L134 209 L125 199 L127 185 Z', 'e5p-stone'));
  /* the squeeze */
  s += e5pIn(4, e5pArrow(92, 204, 119, 199, 'csv-hotfill', 8) + e5pArrow(186, 204, 161, 199, 'csv-hotfill', 8));
  s += e5pIn(0, e5pLab(64, 111, f.kidney, {fs:17, c:'csv-tw'}));
  s += e5pIn(2, '<path d="M150 136 H182" class="e5p-lead"/>' + e5pLab(188, 141, f.back, {fs:16, a:'start'}));
  s += e5pIn(3, e5pLab(196, 203, f.stone, {fs:17, a:'start', c:'csv-tc'}));
  s += e5pIn(4, csvText(196, 224, f.wave.split('\n'), {fs:15, lh:18}));
  s += e5pIn(5, e5pArrow(140, 272, 140, 306, 'e5p-water', 6) + e5pLab(124, 300, f.out, {a:'end', c:'csv-tm'}));
  return {h:320, s:s};
};

/* Opioids and naloxone: two keys, one lock */
CSV_DRAW.e5opioid = function(f){
  /* a key, tip down: the ring's center is 0,0 */
  function key(c){ return '<path d="M-5 18 H5 V78 H-5 Z M5 52 H15 V60 H5 Z M5 66 H13 V74 H5 Z" class="' + c + '"/><path fill-rule="evenodd" d="M0 -21 A21 21 0 1 1 0 21 A21 21 0 1 1 0 -21 Z M0 -10 A10 10 0 1 0 0 10 A10 10 0 1 0 0 -10 Z" class="' + c + '"/>'; }
  var out = e5pTwo(f, 180, [1, 0], function(x, i, d){
    var cx = x + (i ? 58 : 86), s = '';
    s += e5pIn(d, csvRect(cx - 46, 132, 92, 66, 'e5p-lock', 14) + e5pShape('M' + (cx - 8) + ' 132 H' + (cx + 8) + ' V148 H' + (cx + 19) + ' V176 H' + (cx - 8) + ' Z', 'e5p-slot') + e5pLab(cx, 192, f.lock, {c:'csv-tw'}));
    if (i) s += e5pIn(d + 2, key('e5p-key2'), 'translate(' + (x + 58) + ' 92)') + e5pLab(x + 58, 60, f.b.k, {c:'csv-th'}) +
      e5pIn(d + 1, key('e5p-key1'), 'translate(' + (x + 134) + ' 102) rotate(-13)') + e5pLab(x + 138, 72, f.a.k, {c:'csv-tc'}) + e5pIn(d + 1, e5pArrow(x + 82, 121, x + 109, 121, 'e5p-key1', 7));
    else s += e5pIn(d + 1, key('e5p-key1'), 'translate(' + cx + ' 92)') + e5pLab(cx, 60, f.a.k, {c:'csv-tc'});
    return s;
  });
  var y = out.h + 6, l = f.foot.split('\n');
  return {h:y + l.length * 19 + 18, s:out.s + e5pIn(8, csvRect(4, y, 352, l.length * 19 + 16, 'e5p-hotbg', 12) + csvText(180, y + 23, l, {fs:15, a:'middle', lh:19}))};
};
