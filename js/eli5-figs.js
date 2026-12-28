/* RNJoy Prep: the drawings for the Explain It Like I’m 5 pictures. Drawing code only: every word comes from the topic's own data
 * (t.fig, data/eli5-figs.js), so Premium words are never in this public file. Shown by TopicFig (js/topic-figs.js) on the topic page.
 * Inline SVG, 360 wide, no image files: works offline and follows light and dark mode (css/cheat-visuals.css, .topic-fig and .e5p-*).
 * Style: flat, big filled shapes, labels 15 units or more. Teal = normal, amber = the problem. Never coral. */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26000); }, 1000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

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
    var l = e5pFit(p.cap, 172, 15.5);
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

/* ---------- the kit: layouts and parts every picture is built from (guide: ELI5-PICTURES-GUIDE.md) ---------- */
/* wraps a caption into the fewest lines, then evens them out, so no word sits alone on the last line */
function e5pFit(t, px, fs, bold){ var n = tfFit(t, px, fs, bold).length; if (n > 1) while (px > 60 && tfFit(t, px - 6, fs, bold).length === n) px -= 6; return tfFit(t, px, fs, bold); }
/* one wide panel, 352 x h. art: the drawing (string). Put things between x 8 and 352, y 8 and h */
function e5pOne(h, hot, art){ return {h:h + 8, s:e5pIn(0, csvRect(4, 4, 352, h, hot ? 'e5p-hotbg' : 'e5p-bg', 18)) + art}; }
/* three narrow panels, 112 wide, h high. cols: [{t, cap}], hot: [0,1,0], art(x, i, d) */
function e5pThree(cols, h, hot, art){
  var s = '', low = 0, two = cols.some(function(p){ return tfFit(p.t, 114, 15.5, true).length > 1; }), top = two ? 48 : 30;
  cols.forEach(function(p, i){
    var x = 4 + i * 120, d = i * 3, tl = tfFit(p.t, 114, 15.5, true);
    s += csvText(x + 56, tl.length > 1 ? 17 : top - 12, tl, {fs:15.5, a:'middle', c:hot[i] ? 'csv-tc' : 'csv-th', lh:18});
    s += e5pIn(d, csvRect(x, top, 112, h, hot[i] ? 'e5p-hotbg' : 'e5p-bg', 16)) + '<g transform="translate(0 ' + (top - 30) + ')">' + art(x, i, d) + '</g>';
    var l = p.cap ? e5pFit(p.cap, 116, 15) : [];
    s += l.length ? csvText(x + 56, top + h + 21, l, {fs:15, a:'middle', c:'csv-t', lh:18, anim:true, d:d + 2}) : '';
    low = Math.max(low, top + h + 21 + l.length * 18);
  });
  return {h:low - 8, s:s};
}
/* a list, top to bottom: a picture on the left, a bold title and a short line on the right. rows: [{t, cap, hot}], art(cx, cy, i) draws inside a 76 x 64 tile;
 * arrows: true when the rows happen in order */
function e5pRows(rows, art, arrows){
  var s = '', y = 4;
  rows.forEach(function(r, i){
    var t = tfFit(r.t, 246, 16.5, true), l = r.cap ? e5pFit(r.cap, 246, 15) : [], th = t.length * 20 + l.length * 18, h = Math.max(72, th + 18), ty = y + (h - th) / 2 + 15;
    s += e5pIn(i * 2, csvRect(4, y, 352, h, r.hot ? 'e5p-hotbg' : 'e5p-bg', 16)) + e5pIn(i * 2 + 1, art(50, y + h / 2, i));
    s += csvText(98, ty, t, {fs:16.5, c:r.hot ? 'csv-tc' : 'csv-th', lh:20}) + (l.length ? csvText(98, ty + t.length * 20 - 1, l, {fs:15, c:'csv-t', lh:18}) : '');
    y += h;
    if (i < rows.length - 1) { if (arrows) { s += e5pIn(i * 2 + 1, e5pArrow(50, y + 1, 50, y + 17, 'e5p-deep', 7)); y += 18; } else y += 8; }
  });
  return {h:y + 4, s:s};
}
/* the line under a picture (one safety or "how to tell" idea). out: what a layout returned */
function e5pFoot(out, t, hot){
  var l = e5pFit(t, 326, 15), y = out.h + 8;
  return {h:y + l.length * 19 + 18, s:out.s + e5pIn(8, csvRect(4, y, 352, l.length * 19 + 16, hot ? 'e5p-hotbg' : 'e5p-bg', 12) + csvText(180, y + 23, l, {fs:15, a:'middle', lh:19}))};
}
/* a label with a line to the thing it names: words at x,y; the line runs from lx,ly to tx,ty */
function e5pPoint(x, y, t, lx, ly, tx, ty, o){ return '<path d="M' + lx + ' ' + ly + ' L' + tx + ' ' + ty + '" class="e5p-lead"/>' + e5pLab(x, y, t, o); }
function e5pLine(d, c, w){ return '<path d="' + d + '" class="' + (c || 'e5p-line') + '"' + (w ? ' style="stroke-width:' + w + '"' : '') + '/>'; }

/* Parts: each is drawn around 0,0 inside a 60 x 60 box. c = the main fill (e5p-teal, e5p-deep, e5p-soft, e5p-amber, e5p-gold, e5p-muted). W = details cut out of it */
var E5P_W = 'e5p-white', E5P_PART = (function(){
  function P(d, c){ return '<path d="' + d + '" class="' + c + '"/>'; }
  function C(x, y, r, c){ return e5pDot(x, y, r, c); }
  function R(x, y, w, h, r, c, tf){ return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" class="' + c + '"' + (tf ? ' transform="' + tf + '"' : '') + '/>'; }
  function L(d, c, w){ return e5pLine(d, c || 'e5p-wline', w || 3); }
  var W = E5P_W;
  return {
    /* people */
    person:function(c){ return C(0, -13, 13, c) + P('M-25 29 C-25 10 -14 4 0 4 C14 4 25 10 25 29 Z', c); },
    stand:function(c){ return C(0, -23, 7, c) + P('M-9 -14 H9 Q14 -14 14 -9 V8 H9 V30 H1.5 V11 H-1.5 V30 H-9 V8 H-14 V-9 Q-14 -14 -9 -14 Z', c); },
    bed:function(c){ return R(-30, 8, 60, 6, 2, 'e5p-deep') + R(-30, -12, 4, 38, 2, 'e5p-deep') + R(26, 2, 4, 24, 2, 'e5p-deep') + C(-17, -3, 7, c) + R(-8, -5, 33, 13, 6, c); },
    nurse:function(c){ return C(0, -11, 13, c) + P('M-25 30 C-25 12 -14 6 0 6 C14 6 25 12 25 30 Z', c) + P('M-12 -20 L-10 -30 H10 L12 -20 Z', 'e5p-deep') + P('M-2 -28.5 H2 V-26.5 H4 V-23.5 H2 V-21.5 H-2 V-23.5 H-4 V-26.5 H-2 Z', W); },
    baby:function(c){ return P('M-17 13 C-17 0 17 0 17 13 C17 24 9 30 0 30 C-9 30 -17 24 -17 13 Z', 'e5p-deep') + C(0, -9, 17, c) + C(-6, -10, 2, W) + C(6, -10, 2, W) + L('M-5 -3 Q0 2 5 -3', '', 2.4); },
    /* organs */
    heart:function(c){ return P('M0 28 C-19 15 -29 4 -29 -8 C-29 -19 -21 -26 -13 -26 C-7 -26 -2 -22 0 -17 C2 -22 7 -26 13 -26 C21 -26 29 -19 29 -8 C29 4 19 15 0 28 Z', c); },
    lungs:function(c){ return R(-3, -29, 6, 20, 2, 'e5p-deep') + P('M-5 -14 C-16 -22 -28 -4 -29 14 C-29 26 -20 27 -12 23 C-6 20 -5 16 -5 8 Z', c) + P('M5 -14 C16 -22 28 -4 29 14 C29 26 20 27 12 23 C6 20 5 16 5 8 Z', c); },
    kidney:function(c){ return P('M2 -28 C16 -29 23 -18 20 -9 C18 -3 11 -2 11 3 C11 9 18 10 19 17 C20 25 11 30 0 29 C-14 28 -20 14 -20 0 C-20 -15 -12 -27 2 -28 Z', c); },
    brain:function(c){ return P('M-8 -25 C-1 -31 8 -28 11 -24 C20 -25 26 -17 24 -10 C31 -4 29 8 22 11 C20 20 11 22 6 19 L8 29 H0 L-3 19 C-10 22 -20 19 -21 11 C-30 8 -31 -5 -24 -10 C-26 -19 -17 -27 -8 -25 Z', c) + L('M0 -22 C-6 -14 4 -9 0 -2 C-3 4 3 9 0 14 M-20 -6 C-14 -10 -11 -4 -8 -7 M20 -4 C14 -8 11 -1 8 -4 M-17 8 C-12 4 -10 9 -7 7 M17 9 C13 5 10 10 7 8', '', 2.2); },
    stomach:function(c){ return P('M-12 -30 H-2 C-3 -20 0 -16 8 -18 C22 -22 29 -8 26 6 C23 21 8 29 -6 26 C-14 24 -18 20 -25 22 L-28 13 C-20 9 -14 12 -8 9 C2 5 -14 -8 -12 -30 Z', c); },
    liver:function(c){ return P('M-28 -8 C-24 -20 -4 -20 8 -18 C20 -16 30 -14 29 -8 C26 2 14 4 6 8 C-2 14 -10 24 -20 22 C-29 19 -31 2 -28 -8 Z', c); },
    bladder:function(c){ return R(-17, -29, 5, 18, 2, 'e5p-deep') + R(12, -29, 5, 18, 2, 'e5p-deep') + P('M-24 -4 C-24 -18 24 -18 24 -4 C24 14 10 20 4 23 V30 H-4 V23 C-10 20 -24 14 -24 -4 Z', c); },
    uterus:function(c){ return e5pLine('M-13 -16 C-22 -26 -28 -20 -27 -10 M13 -16 C22 -26 28 -20 27 -10', 'e5p-line', 4) + C(-26, -6, 5, 'e5p-deep') + C(26, -6, 5, 'e5p-deep') + P('M-16 -18 C-8 -25 8 -25 16 -18 C20 -10 9 6 7 14 V29 H-7 V14 C-9 6 -20 -10 -16 -18 Z', c); },
    bone:function(c){ return '<g transform="rotate(-40)">' + R(-20, -5, 40, 10, 3, c) + C(-22, -6, 7, c) + C(-22, 6, 7, c) + C(22, -6, 7, c) + C(22, 6, 7, c) + '</g>'; },
    gut:function(c){ return e5pLine('M-22 -24 H16 C28 -24 28 -8 16 -8 H-14 C-26 -8 -26 8 -14 8 H16 C28 8 28 24 16 24 H-4', 'e5p-sline ' + c + 's', 11); },
    eye:function(c){ return P('M-29 0 C-16 -22 16 -22 29 0 C16 22 -16 22 -29 0 Z', 'e5p-onblood') + e5pLine('M-29 0 C-16 -22 16 -22 29 0 C16 22 -16 22 -29 0 Z') + C(0, 0, 12, c) + C(0, 0, 5, 'e5p-onpus'); },   /* white stays white, pupil stays black in dark mode */
    ear:function(c){ return P('M-14 -4 C-16 -34 22 -34 20 -4 C19 8 10 10 8 20 C6 31 -10 31 -10 18 C-10 8 -13 6 -14 -4 Z', c) + L('M-5 -6 C-5 -20 11 -20 11 -6 C11 2 2 2 2 10'); },
    tooth:function(c){ return P('M-20 -18 C-14 -28 -6 -22 0 -22 C6 -22 14 -28 20 -18 C26 -4 14 4 12 26 C8 32 5 10 0 10 C-5 10 -8 32 -12 26 C-14 4 -26 -4 -20 -18 Z', c); },
    hand:function(c){ return R(-16, -20, 8, 34, 4, c) + R(-7, -29, 8, 40, 4, c) + R(2, -27, 8, 38, 4, c) + R(11, -19, 7, 30, 3.5, c) + P('M-16 2 H18 V12 C18 24 10 30 0 30 C-10 30 -16 22 -16 12 Z', c) + R(-27, -2, 8, 24, 4, c, 'rotate(-32 -23 10)'); },
    foot:function(c){ return P('M-14 -29 H4 V2 C10 8 28 8 28 20 C28 26 24 27 18 27 H-10 C-16 27 -18 22 -17 14 C-16 4 -14 -8 -14 -29 Z', c); },
    /* cells and germs */
    cell:function(c){ return C(0, 0, 27, W) + '<circle r="27" class="e5p-line"/>' + C(0, 0, 10, c); },
    rbc:function(c){ return C(0, 0, 24, c) + C(0, 0, 10, 'e5p-dim'); },
    germ:function(c){ var s = ''; for (var i = 0; i < 8; i++) s += '<g transform="rotate(' + i * 45 + ')">' + R(-2, -28, 4, 14, 1, c) + C(0, -26, 4, c) + '</g>'; return s + C(0, 0, 18, c) + C(-6, -4, 3, W) + C(6, 4, 3, W) + C(5, -7, 2, W); },
    bacteria:function(c){ return R(-26, -11, 52, 22, 11, c, 'rotate(-25)') + C(-10, 4, 2.6, W) + C(2, -2, 2.6, W) + C(13, -6, 2.6, W); },
    /* medicines and equipment */
    pill:function(c){ return '<g transform="rotate(-35)">' + P('M0 -12 H16 A12 12 0 0 1 16 12 H0 Z', 'e5p-soft') + P('M0 -12 H-16 A12 12 0 0 0 -16 12 H0 Z', c) + '</g>'; },
    tablet:function(c){ return C(0, 0, 20, c) + L('M-13 0 H13'); },
    bottle:function(c){ return R(-16, -29, 32, 11, 3, 'e5p-deep') + R(-20, -16, 40, 45, 6, c) + R(-14, -4, 28, 20, 2, W); },
    syringe:function(c){ return '<g transform="rotate(45)">' + R(-3, -34, 6, 12, 1, 'e5p-deep') + R(-9, -36, 18, 4, 2, 'e5p-deep') + R(-8, -22, 16, 32, 3, c) + L('M-4 -14 H4 M-4 -7 H4 M-4 0 H4', '', 2) + e5pLine('M0 10 V32', 'e5p-line', 2.6) + '</g>'; },
    ivbag:function(c){ return e5pLine('M0 -30 V-24', 'e5p-line') + P('M-16 -24 H16 V6 C16 14 8 16 4 18 H-4 C-8 16 -16 14 -16 6 Z', W) + P('M-16 -8 H16 V6 C16 14 8 16 4 18 H-4 C-8 16 -16 14 -16 6 Z', c) + e5pLine('M-16 -24 H16 V6 C16 14 8 16 4 18 H-4 C-8 16 -16 14 -16 6 Z M0 18 V30', 'e5p-line', 2.6); },
    inhaler:function(c){ return R(-8, -29, 18, 24, 4, 'e5p-deep') + P('M-12 -10 H14 V16 H-6 L-26 24 V10 L-12 6 Z', c); },
    drop:function(c){ return P('M0 -28 C14 -8 20 0 20 10 C20 21 11 29 0 29 C-11 29 -20 21 -20 10 C-20 0 -14 -8 0 -28 Z', c); },
    monitor:function(c){ return R(-29, -22, 58, 40, 5, c) + L('M-22 0 H-10 L-5 -12 L2 11 L7 0 H22', '', 3) + R(-10, 20, 20, 6, 2, 'e5p-deep'); },
    thermo:function(c){ return R(-7, -30, 14, 44, 7, W) + e5pLine('M-7 10 V-23 A7 7 0 0 1 7 -23 V10') + C(0, 18, 12, c) + R(-3, -14, 6, 26, 3, c); },
    gauge:function(c){ return P('M-28 14 A28 28 0 1 1 28 14 Z', W) + e5pLine('M-28 14 A28 28 0 1 1 28 14 Z') + e5pLine('M0 8 L13 -12', 'e5p-hline', 4) + C(0, 8, 5, c); },
    mask:function(c){ return e5pLine('M-20 -8 C-30 -12 -30 10 -20 8 M20 -8 C30 -12 30 10 20 8', 'e5p-line') + P('M-20 -12 C-8 -18 8 -18 20 -12 V8 C10 20 -10 20 -20 8 Z', c) + L('M-13 -3 H13 M-13 5 H13', '', 2.4); },
    glove:function(c){ return R(-14, -28, 7, 30, 3.5, c) + R(-6, -30, 7, 32, 3.5, c) + R(2, -28, 7, 30, 3.5, c) + R(10, -22, 6, 24, 3, c) + P('M-14 -4 H16 V18 H-14 Z', c) + R(-26, -6, 7, 20, 3.5, c, 'rotate(-35 -22 4)') + R(-16, 18, 34, 10, 3, 'e5p-deep'); },
    gown:function(c){ return P('M-9 -28 H9 L28 -14 L20 0 L14 -5 V29 H-14 V-5 L-20 0 L-28 -14 Z', c) + L('M-14 6 H14 M0 6 L6 15 M0 6 L-6 15', '', 2.4); },
    /* everyday things */
    shield:function(c){ return P('M0 -29 C10 -21 18 -20 25 -20 C26 6 18 21 0 30 C-18 21 -26 6 -25 -20 C-18 -20 -10 -21 0 -29 Z', c) + L('M-10 1 L-3 9 L11 -8', '', 5); },
    clock:function(c){ return C(0, 0, 27, W) + '<circle r="26" class="e5p-line"/>' + e5pLine('M0 -16 V1 L11 8', 'e5p-line', 4) + C(0, 1, 3, c); },
    chart:function(c){ return R(-21, -25, 42, 54, 4, c) + R(-15, -17, 30, 40, 2, W) + R(-9, -30, 18, 10, 3, 'e5p-deep') + e5pLine('M-9 -7 H9 M-9 2 H9 M-9 11 H3', 'e5p-line', 3); },
    book:function(c){ return P('M0 -18 C-9 -25 -20 -25 -29 -21 V20 C-20 16 -9 17 0 23 C9 17 20 16 29 20 V-21 C20 -25 9 -25 0 -18 Z', c) + L('M0 -16 V20 M-22 -11 C-17 -13 -11 -12 -7 -9 M-22 0 C-17 -2 -11 -1 -7 2 M22 -11 C17 -13 11 -12 7 -9 M22 0 C17 -2 11 -1 7 2', '', 2.4); },
    phone:function(c){ return R(-15, -29, 30, 58, 6, c) + R(-11, -22, 22, 40, 2, W) + C(0, 23.5, 2.5, W); },
    bubble:function(c){ return P('M-20 -26 H20 Q29 -26 29 -17 V3 Q29 12 20 12 H0 L-14 27 V12 H-20 Q-29 12 -29 3 V-17 Q-29 -26 -20 -26 Z', c); },
    lock:function(c){ return e5pLine('M-11 -4 V-14 A11 11 0 0 1 11 -14 V-4', 'e5p-line', 5) + R(-20, -5, 40, 33, 6, c) + C(0, 9, 4.5, W) + R(-2, 9, 4, 11, 1, W); },
    key:function(c){ return '<g transform="rotate(-45)"><path fill-rule="evenodd" d="M-18 -12 A12 12 0 1 1 -18 12 A12 12 0 1 1 -18 -12 Z M-18 -5 A5 5 0 1 0 -18 5 A5 5 0 1 0 -18 -5 Z" class="' + c + '"/>' + P('M-8 -3 H28 V10 H22 V3 H17 V8 H11 V3 H-8 Z', c) + '</g>'; },
    house:function(c){ return P('M0 -28 L30 -2 H22 V27 H-22 V-2 H-30 Z', c) + R(-7, 7, 14, 20, 2, W); },
    hospital:function(c){ return R(-25, -26, 50, 54, 4, c) + P('M-4 -20 H4 V-12 H12 V-4 H4 V4 H-4 V-4 H-12 V-12 H-4 Z', W) + R(-7, 12, 14, 16, 1, W); },
    door:function(c){ return R(-18, -29, 36, 58, 3, c) + C(10, 2, 3, W); },
    car:function(c){ return P('M-29 6 C-29 -2 -24 -3 -20 -4 L-12 -17 H11 L20 -4 C27 -3 29 0 29 8 V15 H-29 Z', c) + P('M-13 -5 L-8 -13 H-1 V-5 Z M3 -5 V-13 H9 L14 -5 Z', W) + C(-15, 15, 7, 'e5p-deep') + C(15, 15, 7, 'e5p-deep'); },
    scale:function(c){ return R(-2.5, -26, 5, 50, 2, c) + R(-14, 23, 28, 5, 2, c) + e5pLine('M-22 -19 H22', 'e5p-line', 4) + P('M-31 6 H-13 C-13 14 -31 14 -31 6 Z M13 6 H31 C31 14 13 14 13 6 Z', c) + e5pLine('M-22 -19 L-30 6 M-22 -19 L-14 6 M22 -19 L14 6 M22 -19 L30 6', 'e5p-line', 1.8); },
    gavel:function(c){ return '<g transform="rotate(-40)">' + R(-13, -20, 26, 16, 3, c) + R(-3, -4, 6, 34, 3, 'e5p-deep') + R(-17, -21, 5, 18, 2, 'e5p-deep') + R(12, -21, 5, 18, 2, 'e5p-deep') + '</g>' + R(-30, 23, 28, 6, 2, c); },
    ladder:function(c){ return e5pLine('M-12 -29 V29 M12 -29 V29 M-12 -19 H12 M-12 -6 H12 M-12 7 H12 M-12 20 H12', 'e5p-line', 4.5); },
    link:function(c){ return '<g transform="rotate(-35)">' + e5pLine('M-4 -9 H-16 A9 9 0 0 0 -16 9 H-4 A9 9 0 0 0 4 4 M4 -9 H16 A9 9 0 0 1 16 9 H4 A9 9 0 0 1 -4 -4', 'e5p-line', 6) + '</g>'; },
    calendar:function(c){ return R(-25, -22, 50, 49, 5, c) + R(-20, -8, 40, 30, 2, W) + R(-15, -29, 5, 12, 2, 'e5p-deep') + R(10, -29, 5, 12, 2, 'e5p-deep') + C(-11, 1, 3, 'e5p-deep') + C(0, 1, 3, 'e5p-deep') + C(11, 1, 3, 'e5p-deep') + C(-11, 13, 3, 'e5p-deep') + C(0, 13, 3, 'e5p-deep'); },
    bell:function(c){ return P('M0 -28 C16 -28 18 -12 18 -2 C18 8 22 12 25 17 H-25 C-22 12 -18 8 -18 -2 C-18 -12 -16 -28 0 -28 Z', c) + C(0, 22, 6, 'e5p-deep'); },
    bulb:function(c){ return P('M0 -29 C13 -29 21 -20 21 -9 C21 2 11 6 10 15 H-10 C-11 6 -21 2 -21 -9 C-21 -20 -13 -29 0 -29 Z', c) + R(-9, 17, 18, 5, 2, 'e5p-deep') + R(-6, 24, 12, 5, 2, 'e5p-deep'); },
    fire:function(c){ return P('M2 -30 C6 -16 22 -10 22 8 C22 21 12 29 0 29 C-12 29 -22 21 -22 8 C-22 -2 -14 -6 -12 -16 C-6 -14 -4 -10 -4 -6 C2 -12 3 -20 2 -30 Z', c) + P('M1 -2 C4 6 11 8 11 16 C11 23 6 26 0 26 C-6 26 -11 22 -11 16 C-11 9 -1 8 1 -2 Z', W); },
    lens:function(c){ return e5pLine('M9 9 L27 27', 'e5p-line', 8) + C(-6, -6, 21, c) + C(-6, -6, 14, W); },
    plate:function(c){ return C(4, 0, 24, W) + '<circle cx="4" r="24" class="e5p-line"/>' + C(4, 0, 15, c) + e5pLine('M-27 -24 V24 M-31 -24 V-12 H-23 V-24', 'e5p-line', 2.6); },
    cup:function(c){ return P('M-20 -24 H20 L15 28 H-15 Z', W) + P('M-18.5 -8 H18.5 L15 28 H-15 Z', c) + e5pLine('M-20 -24 H20 L15 28 H-15 Z'); },
    sun:function(c){ var s = ''; for (var i = 0; i < 8; i++) s += '<g transform="rotate(' + i * 45 + ')">' + R(-2.5, -30, 5, 10, 2, c) + '</g>'; return s + C(0, 0, 15, c); },
    moon:function(c){ return P('M8 -27 C-14 -26 -26 -10 -24 6 C-21 25 2 33 20 20 C2 20 -8 8 -7 -6 C-6 -17 0 -23 8 -27 Z', c); },
    magnet:function(c){ return P('M-24 -26 H-9 V2 C-9 14 9 14 9 2 V-26 H24 V3 C24 36 -24 36 -24 3 Z', c) + R(-24, -26, 15, 11, 0, 'e5p-soft') + R(9, -26, 15, 11, 0, 'e5p-soft'); },
    star:function(c){ return P('M0 -28 L8 -9 L28 -8 L12 5 L18 25 L0 14 L-18 25 L-12 5 L-28 -8 L-8 -9 Z', c); },
    /* signs: check = safe or right (teal), cross and warn = the problem (amber) */
    check:function(c){ return C(0, 0, 24, c || 'e5p-teal') + L('M-11 1 L-3 9 L12 -8', '', 6); },
    cross:function(c){ return C(0, 0, 24, c) + L('M-9 -9 L9 9 M9 -9 L-9 9', '', 6); },
    warn:function(c){ return P('M0 -26 L29 24 H-29 Z', c) + L('M0 -9 V7', '', 6) + C(0, 16, 3.4, W); },
    q:function(c){ return C(0, 0, 24, c) + L('M-8 -7 C-8 -18 9 -17 8 -6 C8 1 0 1 0 7', '', 5) + C(0, 14, 3, W); }
  };
})();
/* one part at x,y. size: 1 = 60 units wide. o: {c: main fill, d: animation order, rot: degrees, flip: true} */
function e5pPart(name, x, y, size, o){
  o = o || {}; var k = size || 1, hot = /^(cross|warn|germ|bacteria)$/.test(name);
  return '<g' + (o.d != null ? ' class="csv-in"' + csvD(o.d) : '') + ' transform="translate(' + x + ' ' + y + ')' + (o.rot ? ' rotate(' + o.rot + ')' : '') + ' scale(' + (o.flip ? -k : k) + ' ' + k + ')">' + E5P_PART[name](o.c || (hot ? 'e5p-amber' : 'e5p-teal')) + '</g>';
}
