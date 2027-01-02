"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; window.rnjoyAuto = function(){    try { var t = +sessionStorage.getItem('rnjoy.autoAt') || 0, now = Date.now(); if (t && now - t >= 0 && now - t < 30000) return false; sessionStorage.setItem('rnjoy.autoAt', String(now)); return sessionStorage.getItem('rnjoy.autoAt') === String(now); } catch (err) { return false; } }; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 1 && window.rnjoyAuto()) location.reload(); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26500); }, 500); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }
function e5pIn(d, s, tf){ return '<g class="csv-in"' + csvD(d) + (tf ? ' transform="' + tf + '"' : '') + '>' + s + '</g>'; }
function e5pShape(d, c){ return '<path d="' + d + '" class="' + c + '"/>'; }
function e5pDot(x, y, r, c){ return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="' + c + '"/>'; }
function e5pLab(x, y, t, o){ o = o || {}; return csvText(x, y, String(t).split('\n'), {fs:o.fs || 15, a:o.a || 'middle', c:o.c || 'csv-tb', lh:18}); }
function e5pArrow(x1, y1, x2, y2, c, w){
  var a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, L = Math.sqrt((x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1)), k = (w || 7) / 2, h = k * 2.5, n = Math.min(L * .55, k * 3.6);
  return '<path transform="translate(' + x1 + ' ' + y1 + ') rotate(' + (Math.round(a * 10) / 10) + ')" d="M0 ' + -k + ' H' + (L - n) + ' V' + -h + ' L' + L + ' 0 L' + (L - n) + ' ' + h + ' V' + k + ' H0 Z" class="' + c + '"/>';
}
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
CSV_DRAW.e5pneumonia = function(f){
  var out = e5pTwo(f, 176, [0, 1], function(x, i, d){
    var cx = x + 86, s = '', SAC = 'M-11 -68 V-50 C-40 -46 -54 -24 -54 -2 C-54 28 -30 48 0 48 C30 48 54 28 54 -2 C54 -24 40 -46 11 -50 V-68';
    s += e5pIn(d, e5pShape(SAC, 'e5p-sac'), 'translate(' + cx + ' 104)');
    if (i) s += e5pIn(d + 1, e5pShape('M-9.5 -52 V-48.5 C-39 -44 -52 -23 -52 -2 C-52 27 -29 46 0 46 C29 46 52 27 52 -2 C52 -23 39 -44 9.5 -48.5 V-52 Z', 'e5p-pus'), 'translate(' + cx + ' 104)');
    s += e5pIn(d + 1, e5pLab(cx, i ? 98 : 84, f[i ? 'b' : 'a'].lab, {c:i ? 'e5p-onpus' : 'csv-th'}));
    if (!i) s += e5pIn(d + 1, [[-30, 104], [-10, 98], [14, 104], [33, 97], [-20, 124], [22, 124]].map(function(q){ return e5pDot(cx + q[0], q[1], 6, 'e5p-oxy'); }).join(''));
    s += e5pIn(d, '<path d="M' + (x + 2) + ' 178 H' + (x + 170) + '" class="e5p-vessel"/>' + e5pLab(x + 12, 183, f.blood, {a:'start', c:'e5p-onblood'}));
    if (!i) s += e5pIn(d + 2, e5pArrow(cx, 134, cx, 168, 'e5p-oxyarrow', 9) + [[14, 178], [34, 173], [50, 183]].map(function(q){ return e5pDot(cx + q[0], q[1], 6, 'e5p-oxy'); }).join(''));
    s += e5pIn(d + 2, '<path d="M' + (x + 151) + ' 171 l8 7 l-8 7" class="e5p-flow"/>');
    return s;
  });
  var y = out.h + 14;
  out.s += e5pDot(144, y, 6, 'e5p-oxy') + e5pLab(158, y + 5, f.dot, {a:'start', c:'csv-tm'});
  return {h:y + 14, s:out.s};
};
CSV_DRAW.e5stone = function(f){
  var s = e5pIn(0, csvRect(4, 4, 352, 312, 'e5p-bg', 18));
  s += e5pIn(1, csvRect(133, 198, 14, 84, 'e5p-lumen', 0) + e5pShape('M106 86 C140 82 160 100 163 128 C165 148 166 164 158 178 L147 200 V282 M133 282 V200 L122 180 C116 162 120 148 118 136 C117 126 114 121 106 121', 'e5p-tube'));
  s += e5pIn(1, e5pShape('M106 88 C138 84 158 101 161 128 C163 147 164 163 156 177 L146 198 H134 L124 179 C118 162 122 148 120 136 C119 125 115 119 106 119 Z', 'e5p-urine'));
  s += e5pIn(0, e5pShape('M74 24 C108 22 128 44 124 68 C122 82 106 86 106 104 C106 122 122 128 124 144 C127 168 106 188 76 186 C42 184 22 148 22 105 C22 62 40 26 74 24 Z', 'e5p-kidney'));
  s += e5pIn(3, e5pShape('M140 178 L153 184 L156 197 L148 208 L134 209 L125 199 L127 185 Z', 'e5p-stone'));
  s += e5pIn(4, e5pArrow(92, 204, 119, 199, 'csv-hotfill', 8) + e5pArrow(186, 204, 161, 199, 'csv-hotfill', 8));
  s += e5pIn(0, e5pLab(64, 111, f.kidney, {fs:17, c:'csv-tw'}));
  s += e5pIn(2, '<path d="M150 136 H182" class="e5p-lead"/>' + e5pLab(188, 141, f.back, {fs:16, a:'start'}));
  s += e5pIn(3, e5pLab(196, 203, f.stone, {fs:17, a:'start', c:'csv-tc'}));
  s += e5pIn(4, csvText(196, 224, f.wave.split('\n'), {fs:15, lh:18}));
  s += e5pIn(5, e5pArrow(140, 272, 140, 306, 'e5p-water', 6) + e5pLab(124, 300, f.out, {a:'end', c:'csv-tm'}));
  return {h:320, s:s};
};
CSV_DRAW.e5opioid = function(f){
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
function e5pFit(t, px, fs, bold){ var n = tfFit(t, px, fs, bold).length; if (n > 1) while (px > 60 && tfFit(t, px - 6, fs, bold).length === n) px -= 6; return tfFit(t, px, fs, bold); }
function e5pOne(h, hot, art){ return {h:h + 8, s:e5pIn(0, csvRect(4, 4, 352, h, hot ? 'e5p-hotbg' : 'e5p-bg', 18)) + art}; }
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
function e5pFoot(out, t, hot){
  var l = e5pFit(t, 326, 15), y = out.h + 8;
  return {h:y + l.length * 19 + 18, s:out.s + e5pIn(8, csvRect(4, y, 352, l.length * 19 + 16, hot ? 'e5p-hotbg' : 'e5p-bg', 12) + csvText(180, y + 23, l, {fs:15, a:'middle', lh:19}))};
}
function e5pPoint(x, y, t, lx, ly, tx, ty, o){ return '<path d="M' + lx + ' ' + ly + ' L' + tx + ' ' + ty + '" class="e5p-lead"/>' + e5pLab(x, y, t, o); }
function e5pLine(d, c, w){ return '<path d="' + d + '" class="' + (c || 'e5p-line') + '"' + (w ? ' style="stroke-width:' + w + '"' : '') + '/>'; }
var E5P_W = 'e5p-white', E5P_PART = (function(){
  function P(d, c){ return '<path d="' + d + '" class="' + c + '"/>'; }
  function C(x, y, r, c){ return e5pDot(x, y, r, c); }
  function R(x, y, w, h, r, c, tf){ return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" class="' + c + '"' + (tf ? ' transform="' + tf + '"' : '') + '/>'; }
  function L(d, c, w){ return e5pLine(d, c || 'e5p-wline', w || 3); }
  var W = E5P_W;
  return {
    person:function(c){ return C(0, -13, 13, c) + P('M-25 29 C-25 10 -14 4 0 4 C14 4 25 10 25 29 Z', c); },
    stand:function(c){ return C(0, -23, 7, c) + P('M-9 -14 H9 Q14 -14 14 -9 V8 H9 V30 H1.5 V11 H-1.5 V30 H-9 V8 H-14 V-9 Q-14 -14 -9 -14 Z', c); },
    bed:function(c){ return R(-30, 8, 60, 6, 2, 'e5p-deep') + R(-30, -12, 4, 38, 2, 'e5p-deep') + R(26, 2, 4, 24, 2, 'e5p-deep') + C(-17, -3, 7, c) + R(-8, -5, 33, 13, 6, c); },
    nurse:function(c){ return C(0, -11, 13, c) + P('M-25 30 C-25 12 -14 6 0 6 C14 6 25 12 25 30 Z', c) + P('M-12 -20 L-10 -30 H10 L12 -20 Z', 'e5p-deep') + P('M-2 -28.5 H2 V-26.5 H4 V-23.5 H2 V-21.5 H-2 V-23.5 H-4 V-26.5 H-2 Z', W); },
    baby:function(c){ return P('M-17 13 C-17 0 17 0 17 13 C17 24 9 30 0 30 C-9 30 -17 24 -17 13 Z', 'e5p-deep') + C(0, -9, 17, c) + C(-6, -10, 2, W) + C(6, -10, 2, W) + L('M-5 -3 Q0 2 5 -3', '', 2.4); },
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
    eye:function(c){ return P('M-29 0 C-16 -22 16 -22 29 0 C16 22 -16 22 -29 0 Z', 'e5p-onblood') + e5pLine('M-29 0 C-16 -22 16 -22 29 0 C16 22 -16 22 -29 0 Z') + C(0, 0, 12, c) + C(0, 0, 5, 'e5p-onpus'); },
    ear:function(c){ return P('M-14 -4 C-16 -34 22 -34 20 -4 C19 8 10 10 8 20 C6 31 -10 31 -10 18 C-10 8 -13 6 -14 -4 Z', c) + L('M-5 -6 C-5 -20 11 -20 11 -6 C11 2 2 2 2 10'); },
    tooth:function(c){ return P('M-20 -18 C-14 -28 -6 -22 0 -22 C6 -22 14 -28 20 -18 C26 -4 14 4 12 26 C8 32 5 10 0 10 C-5 10 -8 32 -12 26 C-14 4 -26 -4 -20 -18 Z', c); },
    hand:function(c){ return R(-16, -20, 8, 34, 4, c) + R(-7, -29, 8, 40, 4, c) + R(2, -27, 8, 38, 4, c) + R(11, -19, 7, 30, 3.5, c) + P('M-16 2 H18 V12 C18 24 10 30 0 30 C-10 30 -16 22 -16 12 Z', c) + R(-27, -2, 8, 24, 4, c, 'rotate(-32 -23 10)'); },
    foot:function(c){ return P('M-14 -29 H4 V2 C10 8 28 8 28 20 C28 26 24 27 18 27 H-10 C-16 27 -18 22 -17 14 C-16 4 -14 -8 -14 -29 Z', c); },
    cell:function(c){ return C(0, 0, 27, W) + '<circle r="27" class="e5p-line"/>' + C(0, 0, 10, c); },
    rbc:function(c){ return C(0, 0, 24, c) + C(0, 0, 10, 'e5p-dim'); },
    germ:function(c){ var s = ''; for (var i = 0; i < 8; i++) s += '<g transform="rotate(' + i * 45 + ')">' + R(-2, -28, 4, 14, 1, c) + C(0, -26, 4, c) + '</g>'; return s + C(0, 0, 18, c) + C(-6, -4, 3, W) + C(6, 4, 3, W) + C(5, -7, 2, W); },
    bacteria:function(c){ return R(-26, -11, 52, 22, 11, c, 'rotate(-25)') + C(-10, 4, 2.6, W) + C(2, -2, 2.6, W) + C(13, -6, 2.6, W); },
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
    check:function(c){ return C(0, 0, 24, c || 'e5p-teal') + L('M-11 1 L-3 9 L12 -8', '', 6); },
    cross:function(c){ return C(0, 0, 24, c) + L('M-9 -9 L9 9 M9 -9 L-9 9', '', 6); },
    warn:function(c){ return P('M0 -26 L29 24 H-29 Z', c) + L('M0 -9 V7', '', 6) + C(0, 16, 3.4, W); },
    q:function(c){ return C(0, 0, 24, c) + L('M-8 -7 C-8 -18 9 -17 8 -6 C8 1 0 1 0 7', '', 5) + C(0, 14, 3, W); }
  };
})();
function e5pPart(name, x, y, size, o){
  o = o || {}; var k = size || 1, hot = /^(cross|warn|germ|bacteria)$/.test(name);
  return '<g' + (o.d != null ? ' class="csv-in"' + csvD(o.d) : '') + ' transform="translate(' + x + ' ' + y + ')' + (o.rot ? ' rotate(' + o.rot + ')' : '') + ' scale(' + (o.flip ? -k : k) + ' ' + k + ')">' + E5P_PART[name](o.c || (hot ? 'e5p-amber' : 'e5p-teal')) + '</g>';
}

"use strict";
(function(){
  function water(x1, x2, y, y2, c){ var n = Math.max(1, Math.round((x2 - x1) / 20)), w = (x2 - x1) / n, d = 'M' + x1 + ' ' + y, i; for (i = 0; i < n; i++) d += ' q' + w / 4 + ' -5 ' + w / 2 + ' 0 t' + w / 2 + ' 0'; return e5pShape(d + ' V' + y2 + ' H' + x1 + ' Z', c); }
  function salt(x, y, k){ k = k || 7; return '<rect x="' + (x - k / 2) + '" y="' + (y - k / 2) + '" width="' + k + '" height="' + k + '" rx="1.5" transform="rotate(45 ' + x + ' ' + y + ')" class="e5p-amber"/>'; }
  function oxy(x, y, r){ return e5pDot(x, y, r || 6, 'e5p-oxy'); }
  function at(x, y, s, tf){ return '<g transform="translate(' + x + ' ' + y + ')' + (tf || '') + '">' + s + '</g>'; }
  function many(a, fn){ return a.map(fn).join(''); }
  CSV_DRAW['e5-compartments'] = function(f){
    var s = e5pShape('M22 76 L146 16 L270 76 Z', 'e5p-deep') + csvRect(30, 74, 232, 196, 'e5p-white', 0);
    s += csvRect(36, 82, 116, 106, 'e5p-teal', 4) + csvRect(158, 82, 71, 106, 'e5p-soft', 4);
    s += e5pLine('M30 74 V270 H262 V74 M30 194 H234 M256 194 H262');
    s += csvRect(235, 74, 20, 128, 'e5p-white', 0) + csvRect(235, 168, 20, 34, 'e5p-teal', 0) + e5pLine('M235 74 V202 M255 74 V202');
    s += e5pIn(2, water(32, 260, 218, 268, 'e5p-gold')) + e5pIn(1, e5pArrow(245, 186, 245, 217, 'csv-hotfill', 7));
    s += e5pLab(94, 131, f.room, {c:'csv-tw'}) + e5pLab(193.5, 122, f.hall, {c:'csv-tb'}) + e5pLab(146, 240, f.base, {c:'e5p-onpus'});
    s += e5pPoint(276, 118, f.pipe, 257, 128, 272, 128, {a:'start', c:'csv-tc'});
    return e5pFoot(e5pOne(276, 0, s), f.foot, 1);
  };
  CSV_DRAW['e5-iv-fluids'] = function(f){
    var out = e5pThree(f.cols, 196, [0, 1, 1], function(x, i, d){
      var cx = x + 56, cy = 160, r = [27, 38, 17][i], s = e5pPart('ivbag', cx, 70, 1.05);
      s += many([[[-8, 72], [8, 72], [0, 81]], [[0, 76]], [[-10, 67], [0, 67], [10, 67], [-9, 76], [2, 76], [9, 80], [-3, 84]]][i], function(p){ return e5pShape('M' + (cx + p[0]) + ' ' + (p[1] - 4.4) + ' l4.4 4.4 l-4.4 4.4 l-4.4 -4.4 Z', 'e5p-stone').replace('/>', ' style="stroke-width:1.4"/>'); });
      s += i < 2 ? e5pDot(cx, cy, r, 'e5p-cell') : e5pShape('M' + cx + ' 142 c7 -4 9 3 15 5 c6 3 0 8 3 14 c2 7 -5 7 -7 13 c-4 6 -9 0 -14 3 c-7 2 -7 -6 -12 -8 c-6 -4 1 -8 -2 -14 c-1 -7 6 -5 9 -9 c2 -4 4 -6 8 -4 Z', 'e5p-cell');
      s += e5pDot(cx, cy, i == 2 ? 6 : 9, 'e5p-core') + (i ? '<circle cx="' + cx + '" cy="' + cy + '" r="27" class="e5p-ring"/>' : '');
      if (i) s += e5pIn(d + 2, many([[-1, 1], [1, 1], [-1, -1], [1, -1]], function(q){ var a = i == 1 ? 50 : 17, b = i == 1 ? 22 : 40, k = .72; return e5pArrow(cx + q[0] * a * k, cy + q[1] * a * k, cx + q[0] * b * k, cy + q[1] * b * k, 'e5p-water', 7); }));
      return s;
    });
    var y = out.h + 12;
    return {h:y + 14, s:out.s + e5pShape('M86 ' + (y - 6) + ' l6 6 l-6 6 l-6 -6 Z', 'e5p-amber') + e5pLab(98, y + 5, f.dot, {a:'start', c:'csv-tm'}) + '<circle cx="172" cy="' + y + '" r="8" class="e5p-ring"/>' + e5pLab(187, y + 5, f.size, {a:'start', c:'csv-tm'})};
  };
  CSV_DRAW['e5-calcium'] = function(f){
    return e5pTwo(f, 190, [1, 1], function(x, i, d){
      var s = e5pLine('M' + (x + 20) + ' 138 H' + (x + 152), 'e5p-line', 5);
      s += e5pIn(d + 1, e5pLine(i ? 'M144 48 C146 78 140 96 122 110' : 'M144 48 C140 68 130 82 106 86', 'e5p-sline e5p-teals', 9).replace('<path', '<path transform="translate(' + x + ' 0)"') + e5pDot(x + 144, 48, 9, 'e5p-deep') + '<g transform="translate(' + (i ? x + 118 : x + 102) + ' ' + (i ? 112 : 84) + ') rotate(' + (i ? 48 : 62) + ')">' + csvRect(-25, -7, 50, 14, 'e5p-deep', 5) + '</g>');
      s += e5pIn(d + 2, e5pPart('foot', i ? x + 82 : x + 58, i ? 94 : 100, 1.1, {c:'e5p-amber', rot:i ? -22 : -14}) + (i ? e5pArrow(x + 28, 72, x + 54, 92, 'csv-hotfill', 11) : ''));
      s += csvRect(x + 12, 150, 148, 40, 'e5p-white', 8) + e5pIn(d + 3, e5pLine(i ? 'M' + (x + 20) + ' 178 h52 l5 -18 l5 18 h70' : 'M' + (x + 20) + ' 178 ' + new Array(10).join('h4 l5 -20 l5 20 ') + 'h6', 'e5p-hline', 2.8));
      return s + e5pLab(x + 86, 209, f.nerve, {c:'csv-tb'});
    });
  };
  CSV_DRAW['e5-oxygen-curve'] = function(f){
    var out = e5pTwo(f, 190, [0, 1], function(x, i, d){
      function box(q){ return csvRect(x + q[0] - 9, q[1] - 9, 18, 18, 'e5p-white', 3) + oxy(x + q[0], q[1], 5.5); }
      var on = i ? [[32, 91], [54, 91], [76, 91], [32, 70], [54, 70]] : [[32, 91], [54, 91], [76, 91]], off = i ? [[86, 164]] : [[52, 164], [86, 164], [120, 164]], s = '';
      s += csvRect(x + 16, 54, 78, 52, 'e5p-teal', 5) + e5pShape('M' + (x + 98) + ' 68 H' + (x + 126) + ' L' + (x + 146) + ' 86 V106 H' + (x + 98) + ' Z', 'e5p-deep') + e5pShape('M' + (x + 108) + ' 74 H' + (x + 123) + ' L' + (x + 134) + ' 86 H' + (x + 108) + ' Z', 'e5p-white') + csvRect(x + 14, 103, 134, 7, 'e5p-deep', 3);
      s += many([38, 122], function(q){ return e5pDot(x + q, 111, 11, 'e5p-ink') + e5pDot(x + q, 111, 4.5, 'e5p-white'); });
      s += csvRect(x + 12, 148, 148, 62, i ? 'e5p-muted' : 'e5p-teal', 14) + e5pLab(x + 86, 200, f.tissue, {c:'csv-tw'});
      s += many(on, box) + e5pIn(d + 2, many(off, box) + (i ? e5pArrow(x + 86, 118, x + 86, 146, 'csv-hotfill', 5) : e5pArrow(x + 80, 118, x + 80, 147, 'e5p-deep', 12)));
      return s;
    });
    var y = out.h + 14;
    return {h:y + 14, s:out.s + oxy(144, y) + e5pLab(158, y + 5, f.dot, {a:'start', c:'csv-tm'})};
  };
  CSV_DRAW['e5-vq'] = function(f){
    var out = e5pThree(f.cols, 170, [0, 1, 1], function(x, i, d){
      var cx = x + 56, s = '', SAC = 'M-9 -58 V-40 C-32 -36 -42 -18 -42 0 C-42 24 -24 40 0 40 C24 40 42 24 42 0 C42 -18 32 -36 9 -40 V-58';
      s += at(cx, 94, e5pShape(SAC, 'e5p-sac') + (i == 2 ? e5pShape('M-7.5 -43 V-38.5 C-31 -34 -40 -18 -40 0 C-40 23 -23 38.5 0 38.5 C23 38.5 40 23 40 0 C40 -18 31 -34 7.5 -38.5 V-43 Z', 'e5p-gold') : ''));
      s += e5pLab(cx, i == 2 ? 100 : 84, i == 2 ? f.fluid : f.air, {c:i == 2 ? 'e5p-onpus' : 'csv-th'});
      if (i < 2) s += many([[-22, 100], [-4, 104], [17, 98]], function(q){ return oxy(cx + q[0], q[1], 5.5); });
      s += csvRect(x + 1, 150, 110, 28, 'e5p-white', 0) + '<path d="M' + (x + 1) + ' 164 H' + (x + (i == 1 ? 34 : 111)) + '" class="e5p-vessel" style="stroke-width:26"/>' + e5pLine('M' + (x + 1) + ' 150 H' + (x + 111) + ' M' + (x + 1) + ' 178 H' + (x + 111), 'e5p-line', 2.4);
      if (!i) s += e5pIn(d + 2, e5pArrow(cx, 118, cx, 152, 'e5p-oxyarrow', 9) + oxy(cx + 10, 168, 5.5) + oxy(cx + 25, 160, 5.5));
      if (i == 1) s += e5pIn(d + 2, e5pShape('M' + (x + 32) + ' 151 c10 -1 22 2 22 13 c0 11 -12 14 -22 13 c5 -8 5 -18 0 -26 Z', 'e5p-amber') + e5pLab(x + 80, 169, f.clot, {c:'csv-tc'}));
      else s += '<path d="M' + (x + 94) + ' 157 l7 7 l-7 7" class="e5p-flow"/>';
      return s;
    });
    var y = out.h + 14;
    return {h:y + 14, s:out.s + oxy(144, y) + e5pLab(158, y + 5, f.dot, {a:'start', c:'csv-tm'})};
  };
  CSV_DRAW['e5-neurons'] = function(f){
    var s = e5pLine('M58 116 L30 84 M58 116 L70 78 M58 116 L22 122 M58 116 L34 152 M58 116 L68 156 M30 84 L16 82 M30 84 L32 68 M34 152 L18 156', 'e5p-sline e5p-teals', 7);
    s += e5pLine('M60 116 H252', 'e5p-sline e5p-teals', 9) + e5pDot(58, 116, 27, 'e5p-teal') + e5pDot(58, 116, 10, 'e5p-dim');
    s += many([92, 134, 176], function(x){ return csvRect(x, 103, 36, 26, 'e5p-deep', 11); });
    s += e5pShape('M218 111 C234 111 236 88 252 88 C262 88 264 98 264 116 C264 134 262 144 252 144 C236 144 234 121 218 121 Z', 'e5p-teal');
    s += e5pShape('M300 78 C296 96 296 136 300 154 C312 176 352 164 352 116 C352 68 312 56 300 78 Z', 'e5p-deep') + e5pLab(327, 112, f.next, {c:'csv-tw'});
    s += e5pIn(3, many([[272, 98], [283, 106], [273, 117], [285, 123], [274, 134]], function(q){ return e5pDot(q[0], q[1], 4.5, 'e5p-amber'); }));
    s += e5pIn(1, e5pArrow(98, 88, 214, 88, 'csv-hotfill', 7) + e5pShape('M160 36 L144 62 H154 L148 80 L168 54 H157 L166 36 Z', 'e5p-amber'));
    s += e5pLab(58, 194, f.cell, {c:'csv-th'}) + e5pLine('M58 178 V148', 'e5p-lead') + e5pPoint(152, 168, f.coat, 152, 152, 152, 132, {c:'csv-th'});
    s += e5pLab(150, 216, f.zap, {c:'csv-tc'}) + e5pPoint(284, 216, f.gap, 278, 200, 278, 146, {c:'csv-tc'});
    return e5pOne(222, 0, at(0, -16, s));
  };
  function bad(x, y, a, k){ return at(x, y, e5pShape('M-2 -15 C6 -20 9 -10 15 -8 C20 -3 13 3 15 9 C12 17 4 12 -3 16 C-11 17 -11 9 -16 5 C-18 -3 -11 -5 -11 -11 C-9 -16 -5 -13 -2 -15 Z', 'e5p-amber') + e5pDot(0, 0, 6.5, 'e5p-white'), ' rotate(' + a + ') scale(' + (k || 1) + ')'); }
  function guard(x, y, k){ return at(x, y, e5pDot(0, -13, 13, 'e5p-teal') + e5pShape('M-25 29 C-25 10 -14 4 0 4 C14 4 25 10 25 29 Z', 'e5p-teal') + e5pShape('M-14 -17 C-14 -32 14 -32 14 -17 L20 -13 H-14 Z', 'e5p-deep') + e5pShape('M8 10 l6 2 v6 q-2 5 -6 6 q-4 -1 -6 -6 v-6 Z', 'e5p-white'), ' scale(' + k + ')'); }
  CSV_DRAW['e5-immunity'] = function(f){
    return e5pTwo(f, 176, [0, 0], function(x, i, d){
      var s = '';
      if (!i) {
        s += guard(x + 44, 122, 1.25) + many([40, 66, 92, 118, 144, 170], function(y){ return csvRect(x + 84, y, 12, 23, 'e5p-deep', 2) + csvRect(x + 98, y, 12, 23, 'e5p-deep', 2); });
        s += e5pIn(d + 2, e5pPart('germ', x + 142, 66, .62) + e5pPart('bacteria', x + 142, 118, .75) + bad(x + 142, 168, 0, 1.1));
      } else {
        s += e5pDot(x + 52, 98, 17, 'e5p-teal') + e5pShape('M' + (x + 16) + ' 158 C' + (x + 16) + ' 130 ' + (x + 34) + ' 120 ' + (x + 52) + ' 120 C' + (x + 70) + ' 120 ' + (x + 88) + ' 130 ' + (x + 88) + ' 158 Z', 'e5p-teal') + e5pShape('M' + (x + 24) + ' 92 H' + (x + 80) + ' Q' + (x + 80) + ' 86 ' + (x + 70) + ' 84 L' + (x + 66) + ' 66 Q' + (x + 52) + ' 58 ' + (x + 38) + ' 66 L' + (x + 34) + ' 84 Q' + (x + 24) + ' 86 ' + (x + 24) + ' 92 Z', 'e5p-deep');
        s += e5pIn(d + 1, e5pLine('M' + (x + 103) + ' 104 L' + (x + 82) + ' 136', 'e5p-line', 8) + e5pDot(x + 122, 76, 33, 'e5p-deep') + e5pDot(x + 122, 76, 26, 'e5p-white') + e5pPart('germ', x + 122, 76, .72));
        s += e5pIn(d + 2, e5pShape('M' + (x + 88) + ' 142 h22 l6 8 h40 v44 h-68 Z', 'e5p-deep') + csvRect(x + 94, 154, 56, 34, 'e5p-white', 2) + e5pPart('germ', x + 110, 171, .42) + e5pLine('M' + (x + 128) + ' 165 h15 M' + (x + 128) + ' 175 h15', 'e5p-line', 3));
      }
      return s;
    });
  };
  CSV_DRAW['e5-hypersensitivity'] = function(f){
    function wing(l){ return e5pLine('M' + l * 24 + ' -14 q' + l * 7 + ' 11 0 22 M' + l * 32 + ' -20 q' + l * 10 + ' 17 0 34', 'e5p-hline', 3); }
    return e5pRows(f.rows, function(x, y, i){
      if (!i) return e5pPart('bell', x, y, .85, {c:'e5p-amber'}) + at(x, y, wing(-1) + wing(1));
      if (i == 1) return e5pPart('cell', x, y, .72) + many([20, 80, 140, 200, 260, 320], function(a){ return '<g transform="translate(' + x + ' ' + y + ') rotate(' + a + ')">' + e5pLine('M0 -33 V-27 M0 -27 L-5 -21 M0 -27 L5 -21', 'e5p-hline', 3) + '</g>'; });
      if (i == 2) return csvRect(x - 38, y - 17, 76, 34, 'e5p-white', 0) + e5pLine('M' + (x - 38) + ' ' + (y - 18) + ' h76 M' + (x - 38) + ' ' + (y + 18) + ' h76') + many([[-14, -7], [-3, -10], [-9, 3], [4, 0], [13, -6], [0, 10], [12, 8], [-15, 11]], function(q){ return e5pDot(x + q[0], y + q[1], 6.4, 'e5p-amber'); }) + e5pArrow(x - 38, y, x - 23, y, 'e5p-teal', 5);
      return e5pPart('bell', x - 12, y - 2, .72, {c:'e5p-amber'}) + e5pDot(x + 19, y + 11, 20, 'e5p-bg') + e5pPart('clock', x + 19, y + 11, .62);
    });
  };
  function helper(x, y, r){ r = r || 9; return e5pDot(x, y, r, 'e5p-soft') + '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="e5p-line" style="stroke-width:2"/>' + e5pDot(x - 2, y, r * .4, 'e5p-deep') + e5pDot(x + 3, y + 1, r * .33, 'e5p-deep'); }
  CSV_DRAW['e5-inflammation'] = function(f){
    var out = e5pTwo(f, 180, [0, 1], function(x, i, d){
      var s = '', top = i ? 112 : 128, bot = i ? 186 : 158;
      s += csvRect(x + 3, top, 166, bot - top, 'e5p-teal', 0);
      s += i ? e5pLine('M' + (x + 6) + ' 112 H' + (x + 26) + ' M' + (x + 52) + ' 112 H' + (x + 74) + ' M' + (x + 100) + ' 112 H' + (x + 122) + ' M' + (x + 148) + ' 112 H' + (x + 166) + ' M' + (x + 6) + ' 186 H' + (x + 166), 'e5p-line', 6) : e5pLine('M' + (x + 6) + ' 128 H' + (x + 166) + ' M' + (x + 6) + ' 158 H' + (x + 166), 'e5p-line', 6);
      s += i ? helper(x + 22, 152) + helper(x + 64, 162) + helper(x + 104, 146) : helper(x + 60, 143);
      s += '<path d="M' + (x + 144) + (i ? ' 141 l9 9 l-9 9' : ' 136 l7 7 l-7 7') + '" class="e5p-flow"/>';
      if (!i) s += csvRect(x + 14, 34, 144, 10, 'e5p-teal', 3) + e5pLab(x + 86, 72, f.a.lab, {c:'csv-th'});
      else {
        s += e5pShape('M' + (x + 14) + ' 34 H' + (x + 158) + ' L' + (x + 140) + ' 44 L' + (x + 122) + ' 40 L' + (x + 104) + ' 52 L' + (x + 86) + ' 42 L' + (x + 66) + ' 50 L' + (x + 46) + ' 40 L' + (x + 30) + ' 45 Z', 'e5p-amber') + e5pLab(x + 86, 72, f.b.lab, {c:'csv-tc'});
        s += e5pIn(d + 2, many([39, 87, 135], function(q){ return e5pArrow(x + q, 130, x + q, 98, 'csv-hotfill', 6); }) + helper(x + 62, 91) + helper(x + 112, 91) + many([[16, 92], [28, 82], [158, 90], [150, 78]], function(q){ return at(x + q[0], q[1], e5pShape('M0 -7 C4 -2 5 0 5 3 A5 5 0 0 1 -5 3 C-5 0 -4 -2 0 -7 Z', 'e5p-gold')); }));
      }
      return s;
    });
    var y = out.h + 14;
    return {h:y + 14, s:out.s + helper(88, y, 8) + e5pLab(102, y + 5, f.cell, {a:'start', c:'csv-tm'}) + at(212, y, e5pShape('M0 -8 C4.5 -2 6 0 6 3 A6 6 0 0 1 -6 3 C-6 0 -4.5 -2 0 -8 Z', 'e5p-gold')) + e5pLab(224, y + 5, f.fluid, {a:'start', c:'csv-tm'})};
  };
  CSV_DRAW['e5-cancer'] = function(f){
    function cell(x, y, r, c){ return e5pDot(x, y, r, 'e5p-cell') + e5pDot(x, y, r * .4, c || 'e5p-core'); }
    return e5pTwo(f, 194, [0, 1], function(x, i, d){
      var s = '';
      s += i ? e5pIn(d + 2, many([[24, 56, 0], [55, 50, 70, 1.1], [88, 57, 130], [119, 50, 30, 1.1], [149, 58, 200], [38, 85, 90, 1.1], [70, 82, 10], [103, 86, 250, 1.1], [135, 84, 60], [22, 112, 160, .9], [55, 113, 300], [87, 112, 40], [118, 115, 100], [149, 112, 20, .95]], function(q){ return bad(x + q[0], q[1], q[2], q[3]); })) : many([[50, 66], [86, 66], [122, 66], [68, 98], [104, 98]], function(q){ return cell(x + q[0], q[1], 15); });
      function pedal(px, dy, c){ return csvRect(px - 4, 136, 8, 26 + dy, 'e5p-deep', 2) + csvRect(px - 24, 148 + dy, 48, 22, c, 6) + e5pLine('M' + (px - 13) + ' ' + (154 + dy) + ' v10 M' + px + ' ' + (154 + dy) + ' v10 M' + (px + 13) + ' ' + (154 + dy) + ' v10', 'e5p-wline', 2.5); }
      s += e5pLine('M' + (x + 14) + ' 192 H' + (x + 158), 'e5p-line', 4) + pedal(x + 46, i ? 19 : 0, i ? 'e5p-amber' : 'e5p-teal') + (i ? csvRect(x + 122, 136, 8, 10, 'e5p-deep', 2) + '<g transform="rotate(24 ' + (x + 126) + ' 172)">' + csvRect(x + 122, 151, 8, 14, 'e5p-deep', 2) + csvRect(x + 102, 163, 48, 20, 'e5p-amber', 6) + e5pLine('M' + (x + 113) + ' 168 v10 M' + (x + 126) + ' 168 v10 M' + (x + 139) + ' 168 v10', 'e5p-wline', 2.5) + '</g>' : pedal(x + 126, 0, 'e5p-teal'));
      return s + e5pLab(x + 46, 212, f.go, {c:i ? 'csv-tc' : 'csv-th'}) + e5pLab(x + 126, 212, f.stop, {c:i ? 'csv-tc' : 'csv-th'});
    });
  };
  CSV_DRAW['e5-sepsis'] = function(f){
    var s = many([[58, 'kidney', f.a], [180, 'brain', f.b], [302, 'lungs', f.c]], function(h, i){
      var x = h[0], o = e5pShape('M' + (x - 48) + ' 112 L' + x + ' 68 L' + (x + 48) + ' 112 Z', 'e5p-deep') + csvRect(x - 38, 110, 76, 118, 'e5p-white', 2) + e5pLine('M' + (x - 38) + ' 112 V228 M' + (x + 38) + ' 112 V228');
      o += i ? e5pPart(h[1], x, 146, .95) : e5pPart('kidney', x - 18, 146, .74) + e5pPart('kidney', x + 18, 146, .74, {flip:true});
      return o + e5pIn(2, e5pShape('M' + (x - 11) + ' 70 V58 A11 11 0 0 1 ' + (x + 11) + ' 58 V70 Z', 'e5p-amber') + e5pLine('M' + (x - 18) + ' 50 L' + (x - 24) + ' 45 M' + (x + 18) + ' 50 L' + (x + 24) + ' 45 M' + (x - 10) + ' 38 L' + (x - 14) + ' 29 M' + (x + 10) + ' 38 L' + (x + 14) + ' 29', 'e5p-hline', 3.4));
    });
    s += e5pIn(3, water(5, 355, 184, 222, 'e5p-gold') + e5pShape('M5 220 H355 Q355 237 338 237 H22 Q5 237 5 220 Z', 'e5p-gold')) + many([[58, f.a], [180, f.b], [302, f.c]], function(q){ return e5pLab(q[0], 217, q[1], {c:'e5p-onpus', fs:16}); });
    s += e5pIn(1, e5pPart('germ', 119, 172, .55)) + e5pPoint(119, 38, f.germ, 119, 64, 119, 152, {c:'csv-tc'});
    return e5pFoot(e5pOne(234, 1, s), f.foot, 0);
  };
  CSV_DRAW['e5-anemia'] = function(f){
    return e5pFoot(e5pThree(f.cols, 156, [1, 0, 1], function(x, i, d){
      var cx = x + 56;
      if (!i) return e5pIn(d + 1, many([[-32, 62], [4, 56], [34, 72], [-14, 90], [20, 104], [-34, 122], [2, 136], [35, 142], [-24, 160]], function(q){ return e5pDot(cx + q[0], q[1], 10.5, 'e5p-amber') + e5pDot(cx + q[0], q[1], 7.8, 'e5p-dim'); }));
      if (i == 1) return e5pIn(d + 1, many([[-31, 60], [6, 56], [36, 80], [-12, 92], [-35, 124], [22, 116], [-6, 142], [34, 150], [-32, 164]], function(q){ return e5pPart('rbc', cx + q[0], q[1], .68); }));
      return e5pIn(d + 1, many([[-20, 72, 0], [18, 130, 30]], function(q){ return at(cx + q[0], q[1], '<ellipse rx="33" ry="28" class="e5p-amber"/><ellipse rx="9" ry="7" class="e5p-dim"/>', ' rotate(' + q[2] + ')'); }));
    }), f.foot);
  };
  function drop(x, y, c, k){ return at(x, y, e5pShape('M0 -9 C5 -2 7 0 7 4 A7 7 0 0 1 -7 4 C-7 0 -5 -2 0 -9 Z', c), k ? ' scale(' + k + ')' : ''); }
  CSV_DRAW['e5-dic'] = function(f){
    return e5pThree(f.cols, 178, [0, 1, 1], function(x, i, d){
      function bag(a, b, c, r){ return '<rect x="' + (a - 11) + '" y="' + (b - 6) + '" width="22" height="12" rx="5" class="' + c + '"' + (r ? ' transform="rotate(' + r + ' ' + a + ' ' + b + ')"' : '') + '/>'; }
      var s = e5pLine('M' + (x + 14) + ' 84 H' + (x + 98), 'e5p-line', 5) + e5pLab(x + 56, 106, f.shelf, {c:'csv-tb'});
      s += many([[[32, 75], [56, 75], [80, 75], [44, 61], [68, 61], [56, 47]], [[56, 75]], []][i], function(q){ return bag(x + q[0], q[1], 'e5p-teal'); });
      s += csvRect(x + 3, 126, 106, 40, i == 1 ? 'e5p-white' : 'e5p-teal', 0) + e5pLine('M' + (x + 6) + ' 126 H' + (x + 106) + (i == 1 ? ' M' + (x + 6) + ' 166 H' + (x + 106) : i ? ' M' + (x + 6) + ' 166 H' + (x + 18) + ' M' + (x + 36) + ' 166 H' + (x + 74) + ' M' + (x + 92) + ' 166 H' + (x + 106) : ' M' + (x + 6) + ' 166 H' + (x + 44) + ' M' + (x + 68) + ' 166 H' + (x + 106)), 'e5p-line', 5);
      if (!i) s += '<path d="M' + (x + 88) + ' 139 l7 7 l-7 7" class="e5p-flow"/>' + e5pIn(d + 1, csvRect(x + 41, 156, 30, 20, 'e5p-white', 8) + bag(x + 56, 166, 'e5p-teal'));
      if (i == 1) s += e5pIn(d + 1, many([[20, 137, 10], [46, 136, -14], [72, 138, 8], [94, 141, 80], [24, 154, -8], [50, 153, 12], [76, 155, -10]], function(q){ return bag(x + q[0], q[1], 'e5p-amber', q[2]); }));
      if (i == 2) s += e5pIn(d + 1, many([[24, 139, 10], [56, 143, -12], [88, 139, 8]], function(q){ return bag(x + q[0], q[1], 'e5p-amber', q[2]).replace('<rect', '<rect style="stroke:var(--v-surface);stroke-width:1.5"'); }) + many([[27, 176], [83, 176], [27, 197], [83, 197]], function(q){ return drop(x + q[0], q[1], 'e5p-teal', .95); }));
      return s;
    });
  };
  CSV_DRAW['e5-heart-attack'] = function(f){
    return e5pTwo(f, 196, [1, 1], function(x, i, d){
      var s = csvRect(x + 3, 42, 166, 72, 'e5p-teal', 0), cx = x + 86;
      if (i) s += csvRect(x + 96, 42, 73, 72, 'e5p-white', 0);
      s += e5pShape('M' + (x + 14) + ' 42 C' + (x + 40) + ' 42 ' + (x + 34) + ' 66 ' + cx + ' 66 C' + (x + 138) + ' 66 ' + (x + 132) + ' 42 ' + (x + 158) + ' 42 Z M' + (x + 14) + ' 114 C' + (x + 40) + ' 114 ' + (x + 34) + ' 90 ' + cx + ' 90 C' + (x + 138) + ' 90 ' + (x + 132) + ' 114 ' + (x + 158) + ' 114 Z', 'e5p-gold');
      s += e5pLine('M' + (x + 6) + ' 41 H' + (x + 166) + ' M' + (x + 6) + ' 115 H' + (x + 166), 'e5p-line', 5) + e5pLab(cx, 109, f.plaque, {c:'e5p-onpus'});
      if (i) s += e5pLine('M' + (x + 78) + ' 66 l7 -7 l-4 -5 l8 -9', 'e5p-wline', 3) + e5pIn(d + 2, e5pShape('M' + (x + 58) + ' 66 C' + (x + 74) + ' 62 ' + (x + 100) + ' 62 ' + (x + 114) + ' 66 C' + (x + 120) + ' 74 ' + (x + 120) + ' 84 ' + (x + 114) + ' 91 C' + (x + 98) + ' 94 ' + (x + 72) + ' 94 ' + (x + 58) + ' 91 C' + (x + 52) + ' 84 ' + (x + 52) + ' 74 ' + (x + 58) + ' 66 Z', 'e5p-stone') + e5pLab(cx, 83.5, f.clot, {c:'csv-tw'}));
      else s += '<path d="M' + (x + 60) + ' 78 H' + (x + 106) + ' M' + (x + 99) + ' 71 l7 7 l-7 7" class="e5p-flow"/>';
      s += e5pPart('heart', cx, 178, 1.45) + (i ? e5pIn(d + 3, e5pShape('M' + (cx + 4) + ' 214 C' + (cx + 24) + ' 201 ' + (cx + 40) + ' 186 ' + (cx + 41) + ' 168 C' + (cx + 30) + ' 160 ' + (cx + 25) + ' 174 ' + (cx + 14) + ' 176 C' + (cx + 4) + ' 180 ' + (cx + 11) + ' 194 ' + (cx + 4) + ' 200 Z', 'e5p-amber')) : '');
      s += e5pLine(i ? 'M' + (x + 148) + ' 118 V146 Q' + (x + 148) + ' 158 ' + (x + 134) + ' 160' : 'M' + (x + 148) + ' 118 V146 Q' + (x + 148) + ' 158 ' + (x + 134) + ' 160', i ? 'e5p-ring' : 'e5p-tline', i ? 2.4 : 5);
      return s;
    });
  };
  CSV_DRAW['e5-diabetes-damage'] = function(f){
    var s = csvRect(12, 26, 336, 56, 'e5p-teal', 0) + e5pShape('M12 26 H348 V48 C260 46 200 34 12 28 Z M12 82 H348 V61 C260 63 200 74 12 80 Z', 'e5p-gold') + e5pLine('M14 25 H346 M14 83 H346', 'e5p-line', 5);
    s += '<path d="M30 54 H150 M142 46 l8 8 l-8 8 M190 54 H234 M228 48 l6 6 l-6 6" class="e5p-flow"/>';
    s += e5pLab(180, 106, f.tube, {c:'csv-tc', fs:16});
    s += many([62, 180, 298], function(x, i){
      var o = e5pArrow(x, 114, x, 134, 'csv-hotfill', 7) + csvRect(x - 52, 138, 104, 66, 'e5p-white', 14);
      o += [e5pPart('eye', x, 171, 1.1), e5pPart('kidney', x - 23, 171, .88) + e5pPart('kidney', x + 23, 171, .88, {flip:true}), e5pPart('foot', x, 171, .9)][i];
      return e5pIn(i * 2 + 1, o) + e5pLab(x, 224, f.parts[i], {c:'csv-tb'});
    });
    return e5pFoot(e5pOne(248, 1, s), f.foot, 0);
  };
  CSV_DRAW['e5-varices'] = function(f){
    var s = csvRect(208, 14, 26, 92, 'e5p-soft', 0) + e5pLine('M208 14 V96 M234 14 V96');
    s += e5pPart('stomach', 236, 156, 2.1, {c:'e5p-soft'}) + '<path transform="translate(236 156) scale(2.1)" d="M-2 -30 C-3 -20 0 -16 8 -18 C22 -22 29 -8 26 6 C23 21 8 29 -6 26 C-14 24 -18 20 -25 22 L-28 13 C-20 9 -14 12 -8 9 C2 5 -14 -8 -12 -30" class="e5p-line" style="stroke-width:1.4"/>';
    s += e5pIn(0, e5pPart('liver', 92, 122, 2.7, {c:'e5p-amber'}) + many([[40, 112, 8], [66, 100, 6], [62, 136, 9], [92, 92, 7], [128, 96, 8], [36, 146, 7]], function(q){ return e5pDot(q[0], q[1], q[2], 'e5p-dim'); }));
    s += e5pLine('M150 282 V206 C150 184 138 172 122 154', 'e5p-sline e5p-teals', 20) + e5pIn(2, e5pLine('M154 226 C180 210 180 180 184 150 C186 124 186 104 203 92', 'e5p-sline e5p-ambers', 10));
    s += e5pIn(3, e5pLine('M203 92 C218 88 210 78 221 72 C232 66 211 60 220 50 C230 42 212 38 222 26', 'e5p-sline e5p-ambers', 13));
    s += e5pIn(1, '<path d="M150 276 V240 M142 249 l8 -9 l8 9" class="e5p-flow"/>') + e5pIn(1, '<path d="M179 158 l6 -8 l5 9" class="e5p-wline"/>' + e5pLine('M104 158 L142 142', 'e5p-wline', 8) + e5pLine('M106 157 L140 143', 'e5p-line', 5));
    s += e5pLab(86, 128, f.liver, {c:'csv-tw'}) + e5pLab(168, 268, f.gut, {a:'start', c:'csv-th'}) + e5pPoint(262, 44, f.vein, 232, 58, 258, 58, {a:'start', c:'csv-tc'});
    s += e5pLab(258, 160, f.stomach, {c:'csv-tb'}) + e5pPoint(196, 34, f.pipe, 200, 29, 208, 29, {a:'end', c:'csv-tb'});
    return e5pOne(292, 0, s);
  };
  CSV_DRAW['e5-anion-gap'] = function(f){
    var out = e5pThree(f.cols, 182, [0, 1, 1], function(x, i, d){
      var H = [[90, 36, 24], [90, 14, 46], [112, 14, 24]][i], y = 56, s = csvRect(x + 9, y, 44, 150, 'e5p-teal', 4);
      s += e5pLab(x + 31, 50, f.plus, {fs:18}) + e5pLab(x + 81, 50, f.minus, {fs:18});
      s += csvRect(x + 59, y, 44, H[2] - 1, 'e5p-gold', 3) + e5pLab(x + 81, y + H[2] / 2 + 5, f.gap, {c:'e5p-onpus'});
      s += csvRect(x + 60.2, y + H[2] + 2.2, 41.6, H[1] - 3.4, 'e5p-white', 2) + '<rect x="' + (x + 60.2) + '" y="' + (y + H[2] + 2.2) + '" width="41.6" height="' + (H[1] - 3.4) + '" rx="2" class="e5p-line" style="stroke-width:2.4"/>';
      return s + csvRect(x + 59, y + H[2] + H[1] + 1, 44, H[0] - 1, 'e5p-deep', 3);
    });
    var y = out.h + 12, K = ['e5p-teal', 'e5p-deep', 'e5p-cell', 'e5p-gold'];
    f.key.forEach(function(k, i){ var x = i % 2 ? 152 : 14, v = y + (i > 1 ? 24 : 0); if (i % 2) x = 168; out.s += csvRect(x + (i == 2 ? 1.5 : 0), v - 7 + (i == 2 ? 1.5 : 0), i == 2 ? 11 : 14, i == 2 ? 11 : 14, K[i], 3) + e5pLab(x + 22, v + 5, k, {a:'start', c:'csv-tm'}); });
    return {h:y + 38, s:out.s};
  };
  CSV_DRAW['e5-magnesium-phosphate'] = function(f){
    return e5pTwo(f, 176, [1, 1], function(x, i, d){
      var cx = x + 86, s = csvRect(cx - 42, 42, 84, 152, 'e5p-deep', 14) + csvRect(cx - 35, 54, 70, 122, 'e5p-white', 5) + e5pDot(cx, 185, 4, 'e5p-white');
      if (!i) s += e5pIn(d + 1, e5pPart('moon', cx, 92, .85) + e5pLine('M' + (cx - 25) + ' 66 L' + (cx + 25) + ' 118', 'e5p-hline', 6)) + e5pIn(d + 2, e5pLine('M' + (cx - 30) + ' 150 h7 l4 -14 l6 25 l6 -30 l5 26 l6 -22 l5 24 l5 -9 h15', 'e5p-hline', 3) + many([-1, 1], function(l){ return e5pLine('M' + (cx + l * 51) + ' 96 q' + l * 10 + ' 22 0 44 M' + (cx + l * 61) + ' 86 q' + l * 14 + ' 32 0 64', 'e5p-hline', 4); }));
      else s += e5pIn(d + 1, csvRect(cx - 8, 66, 16, 8, 'e5p-deep', 2) + '<rect x="' + (cx - 21) + '" y="75" width="42" height="84" rx="7" class="e5p-line" style="stroke-width:4"/>' + csvRect(cx - 15, 139, 30, 14, 'e5p-amber', 3));
      return s;
    });
  };
  CSV_DRAW['e5-ards'] = function(f){
    return e5pTwo(f, 192, [0, 1], function(x, i, d){
      var cx = x + 86, s = '', S = [[-46, 104], [0, 118], [46, 104]];
      s += e5pLine('M' + cx + ' 34 V92 M' + cx + ' 56 L' + (cx - 44) + ' 84 M' + cx + ' 56 L' + (cx + 44) + ' 84', 'e5p-line', 13) + e5pLine('M' + cx + ' 32 V92 M' + cx + ' 56 L' + (cx - 44) + ' 84 M' + cx + ' 56 L' + (cx + 44) + ' 84', 'e5p-wline', 7);
      s += many(S, function(q, n){
        if (!i) return e5pDot(cx + q[0], q[1], 27, 'e5p-cell');
        return at(cx + q[0], q[1], e5pShape('M-3 -21 C6 -26 8 -14 17 -13 C25 -9 15 -1 20 7 C21 17 9 13 4 20 C-4 26 -8 15 -16 16 C-25 12 -16 3 -21 -4 C-23 -14 -12 -12 -3 -21 Z', 'e5p-gold') + e5pLine('M-3 -21 C6 -26 8 -14 17 -13 C25 -9 15 -1 20 7 C21 17 9 13 4 20 C-4 26 -8 15 -16 16 C-25 12 -16 3 -21 -4 C-23 -14 -12 -12 -3 -21 Z'), ' rotate(' + [10, 80, 160][n] + ') scale(' + (n == 1 ? 1.2 : 1.05) + ')');
      });
      if (!i) s += many(S, function(q){ return e5pLab(cx + q[0], q[1] + 5, f.air, {c:'csv-th'}); });
      else s += e5pLab(cx, 123, f.fluid, {c:'e5p-onpus'});
      s += csvRect(x + 3, 174, 166, 34, 'e5p-teal', 0) + e5pLab(x + 14, 196, f.blood, {a:'start', c:'csv-tw'}) + '<path d="M' + (x + 151) + ' 184 l7 7 l-7 7" class="e5p-flow"/>';
      s += e5pLine('M' + (x + 6) + ' 208 H' + (x + 166) + (i ? ' M' + (x + 6) + ' 174 H' + (x + 28) + ' M' + (x + 52) + ' 174 H' + (x + 74) + ' M' + (x + 98) + ' 174 H' + (x + 120) + ' M' + (x + 144) + ' 174 H' + (x + 166) : ' M' + (x + 6) + ' 174 H' + (x + 166)), 'e5p-line', 5);
      if (i) s += e5pIn(d + 2, many([40, 86, 132], function(q, n){ return e5pArrow(x + q, 186, x + q, n == 1 ? 151 : 134, 'csv-hotfill', 7) + (n == 1 ? '' : drop(x + q + (n ? 17 : -17), 158, 'e5p-gold', .95)); }));
      return s;
    });
  };
  CSV_DRAW['e5-pneumothorax'] = function(f){
    return e5pTwo(f, 196, [1, 1], function(x, i, d){
      var cx = x + 86, L = 'M-12 -58 C-34 -72 -60 -30 -64 18 C-66 48 -58 60 -44 54 C-28 46 -14 48 -11 40 Z', s = '';
      function side(k, c){ return at(cx, 134, e5pShape(L, c), ' scale(' + k + ' 1)'); }
      s += e5pShape('M' + (cx - 20) + ' 52 C' + (cx - 60) + ' 56 ' + (cx - 78) + ' 100 ' + (cx - 78) + ' 160 V206 Q' + cx + ' 182 ' + (cx + 78) + ' 206 V160 C' + (cx + 78) + ' 100 ' + (cx + 60) + ' 56 ' + (cx + 20) + ' 52 Z', 'e5p-white') + e5pLine('M' + (cx - 20) + ' 52 C' + (cx - 60) + ' 56 ' + (cx - 78) + ' 100 ' + (cx - 78) + ' 160 V204 M' + (cx + 20) + ' 52 C' + (cx + 60) + ' 56 ' + (cx + 78) + ' 100 ' + (cx + 78) + ' 160 V204');
      s += i ? at(cx - 14, 134, e5pShape(L, 'e5p-teal'), ' scale(.8 1)') : side(1, 'e5p-teal');
      s += e5pIn(d + 1, i ? at(cx - 14, 134, e5pShape(L, 'e5p-gold'), ' scale(-1.36 1.08)') : side(-1, 'e5p-gold'));
      s += i ? at(cx + 6, 134, e5pShape('M0 -24 C10 -26 17 -10 16 6 C15 22 5 26 0 20 Z', 'e5p-teal')) : at(cx + 12, 134, e5pShape('M0 -48 C16 -52 34 -16 37 14 C38 36 30 42 20 38 C10 34 2 38 0 30 Z', 'e5p-teal'));
      s += e5pLine(i ? 'M' + cx + ' 36 C' + cx + ' 60 ' + (cx - 14) + ' 66 ' + (cx - 14) + ' 92' : 'M' + cx + ' 36 V92', 'e5p-sline e5p-softs', 12) + (i ? e5pLine('M' + (cx - 6) + ' 36 C' + (cx - 6) + ' 58 ' + (cx - 20) + ' 66 ' + (cx - 20) + ' 94 M' + (cx + 6) + ' 36 C' + (cx + 6) + ' 62 ' + (cx - 8) + ' 68 ' + (cx - 8) + ' 94', 'e5p-line', 2.4) : e5pLine('M' + (cx - 6) + ' 36 V94 M' + (cx + 6) + ' 36 V94', 'e5p-line', 2.4));
      s += at(i ? cx - 24 : cx + 5, 158, e5pDot(0, 0, 27, 'e5p-white') + E5P_PART.heart('e5p-deep').replace('<path', '<path transform="scale(.82)"'));
      s += e5pIn(d + 2, i ? e5pLab(cx + 46, 140, f.air, {c:'e5p-onpus', fs:17}) + e5pArrow(cx + 42, 94, cx + 7, 94, 'e5p-stone', 10) + e5pArrow(cx + 42, 176, cx + 7, 176, 'e5p-stone', 10) : e5pPoint(cx + 65, 66, f.air, cx + 63, 72, cx + 55, 116, {c:'csv-tc'}));
      return s;
    });
  };
  CSV_DRAW['e5-autoimmune'] = function(f){
    return e5pTwo(f, 186, [0, 1], function(x, i, d){
      var s = guard(x + 40, 126, 1.15);
      function tile(y, n, k){ return csvRect(x + 108, y - 26, 56, 52, 'e5p-white', 12) + e5pPart(n, x + 136, y, k); }
      if (!i) {
        s += tile(118, 'bone', .72) + tile(178, 'kidney', .72) + e5pPart('germ', x + 136, 62, .75) + e5pIn(d + 2, e5pArrow(x + 66, 98, x + 107, 73, 'e5p-deep', 9));
        s += e5pIn(d + 3, e5pPart('check', x + 104, 118, .4) + e5pPart('check', x + 104, 178, .4));
      } else s += tile(62, 'bone', .72) + tile(122, 'hand', .7) + tile(182, 'kidney', .72) + e5pIn(d + 2, e5pArrow(x + 66, 92, x + 104, 70, 'csv-hotfill', 9) + e5pArrow(x + 73, 122, x + 105, 122, 'csv-hotfill', 9) + e5pArrow(x + 73, 156, x + 104, 174, 'csv-hotfill', 9));
      return s;
    });
  };
  function coach(x, y, k){ return at(x, y, e5pDot(0, -12, 12, 'e5p-teal') + e5pShape('M-22 26 C-22 8 -12 4 0 4 C12 4 22 8 22 26 Z', 'e5p-teal') + e5pShape('M-13 -15 C-13 -29 13 -29 13 -15 L20 -11 H-13 Z', 'e5p-deep') + e5pLine('M-8 5 L0 15 L8 5', 'e5p-wline', 2) + e5pDot(0, 17, 3.6, 'e5p-white'), ' scale(' + k + ')'); }
  CSV_DRAW['e5-hiv-cd4'] = function(f){
    var P = [[28, 64], [84, 64], [28, 116], [84, 116], [28, 168], [84, 168]], out = e5pThree(f.cols, 170, [0, 1, 1], function(x, i, d){
      var on = [[0, 1, 2, 3, 4, 5], [0, 3, 4], [2]][i];
      return many(P, function(q, n){ return on.indexOf(n) > -1 ? coach(x + q[0], q[1], .9) : e5pIn(d + 1, e5pPart('germ', x + q[0] + (n % 2 ? 2 : -2), q[1], .62)); });
    });
    var y = out.h + 14;
    out.s += coach(82, y, .42) + e5pLab(98, y + 5, f.coach, {a:'start', c:'csv-tm'}) + e5pPart('germ', 244, y, .32) + e5pLab(259, y + 5, f.virus, {a:'start', c:'csv-tm'});
    return e5pFoot({h:y + 12, s:out.s}, f.foot, 0);
  };
  CSV_DRAW['e5-hepatitis'] = function(f){
    return e5pThree(f.cols, 186, [1, 1, 1], function(x, i, d){
      var cx = x + 56, s = '';
      s += i ? (i == 1 ? e5pPart('drop', cx - 24, 60, .72) + e5pPart('baby', cx + 20, 61, .72) : e5pPart('drop', cx - 18, 60, .72) + e5pPart('syringe', cx + 20, 60, .72)) : e5pPart('plate', cx, 60, .8);
      s += i ? e5pShape('M' + (cx - 48) + ' 124 L' + cx + ' 88 L' + (cx + 48) + ' 124 Z', 'e5p-deep') + csvRect(cx - 40, 122, 80, 58, 'e5p-teal', 0) + csvRect(cx - 28, 130, 56, 44, 'e5p-white', 4) + e5pIn(d + 1, e5pPart('germ', cx, 152, .68))
        : e5pShape('M' + (cx - 53) + ' 124 L' + (cx - 20) + ' 88 L' + (cx + 13) + ' 124 Z', 'e5p-deep') + csvRect(cx - 47, 122, 54, 58, 'e5p-teal', 0) + csvRect(cx - 32, 134, 30, 46, 'e5p-white', 2) + e5pIn(d + 1, e5pArrow(cx - 26, 158, cx + 12, 158, 'e5p-deep', 7) + e5pPart('germ', cx + 34, 158, .68));
      s += e5pLine('M' + (x + 8) + ' 181 H' + (x + 104), 'e5p-line', 3) + e5pLab(cx, 204, i == 2 ? f.no : f.yes, {c:i == 2 ? 'csv-tc' : 'csv-th'});
      return s;
    });
  };
  CSV_DRAW['e5-nephrotic-nephritic'] = function(f){
    var out = e5pTwo(f, 192, [1, 1], function(x, i, d){
      var cx = x + 86, s = '', k;
      function prot(a, b){ return '<rect x="' + (cx + a - 6) + '" y="' + (b - 6) + '" width="12" height="12" rx="3.5" transform="rotate(20 ' + (cx + a) + ' ' + b + ')" class="e5p-gold"/>'; }
      function red(a, b){ return e5pPart('rbc', cx + a, b, .36, {c:'e5p-amber'}); }
      s += e5pShape('M' + (cx - 70) + ' 66 H' + (cx + 70) + ' C' + (cx + 66) + ' 128 ' + (cx - 66) + ' 128 ' + (cx - 70) + ' 66 Z', 'e5p-white');
      s += '<path d="M' + (cx - 70) + ' 66 C' + (cx - 66) + ' 128 ' + (cx + 66) + ' 128 ' + (cx + 70) + ' 66" class="e5p-line" style="stroke-width:6;stroke-linecap:butt;stroke-dasharray:' + (i ? '6 4' : '9 16') + '"/>';
      if (i) s += e5pShape('M' + (cx - 20) + ' 100 L' + (cx - 12) + ' 124 H' + (cx + 20) + ' L' + (cx + 24) + ' 100 Z', 'e5p-white') + csvRect(cx - 21, 119, 46, 8, 'e5p-hotbg', 0) + e5pLine('M' + (cx - 28) + ' 109 L' + (cx - 17) + ' 121 M' + (cx + 30) + ' 108 L' + (cx + 20) + ' 121', 'e5p-hline', 5);
      s += e5pLine('M' + (cx - 76) + ' 65 H' + (cx + 76), 'e5p-line', 6);
      s += many([[-42, 50], [-18, 46], [8, 51], [34, 46]], function(q){ return i ? red(q[0], q[1] + 32) : prot(q[0], q[1] + 32); });
      s += e5pIn(d + 1, i ? many([[2, 104], [-6, 132], [10, 142], [0, 158]], function(q){ return red(q[0], q[1]); }) : many([[-32, 122], [-10, 130], [13, 124], [36, 132], [-22, 146], [2, 150], [26, 148]], function(q){ return prot(q[0], q[1]); }));
      s += csvRect(cx - 46, 172, 92, 38, i ? 'e5p-amber' : 'e5p-gold', 6) + (i ? csvRect(cx - 46, 172, 92, 38, 'e5p-hotbg', 6).replace('/>', ' style="mix-blend-mode:multiply;opacity:.65"/>') : '') + e5pLine('M' + (cx - 48) + ' 160 V204 Q' + (cx - 48) + ' 212 ' + (cx - 40) + ' 212 H' + (cx + 40) + ' Q' + (cx + 48) + ' 212 ' + (cx + 48) + ' 204 V160');
      if (!i) for (k = 0; k < 7; k++) s += e5pDot(cx - 39 + k * 13, 172 - (k % 2) * 3, 7.5, 'e5p-cell').replace('/>', ' style="stroke-width:1.8"/>');
      return s;
    });
    var y = out.h + 14;
    return {h:y + 14, s:out.s + '<rect x="78" y="' + (y - 6) + '" width="12" height="12" rx="3.5" transform="rotate(20 84 ' + y + ')" class="e5p-gold"/>' + e5pLab(98, y + 5, f.protein, {a:'start', c:'csv-tm'}) + e5pPart('rbc', 196, y, .36, {c:'e5p-amber'}) + e5pLab(211, y + 5, f.cell, {a:'start', c:'csv-tm'})};
  };
  function weed(x, y, k){ return at(x, y, e5pShape('M0 0 C-13 0 -22 -7 -25 -18 L-17 -15 L-15 -20 L-9 -12 L-6 -15 C-2 -10 0 -6 0 0 C0 -6 2 -10 6 -15 L9 -12 L15 -20 L17 -15 L25 -18 C22 -7 13 0 0 0 Z', 'e5p-amber') + e5pLine('M0 -2 V-26', 'e5p-hline', 3) + many([0, 45, 90, 135, 180, 225, 270, 315], function(a){ return '<path d="M0 -4 V-10" transform="translate(0 -29) rotate(' + a + ')" class="e5p-hline" style="stroke-width:2.6"/>'; }) + e5pDot(0, -29, 5, 'e5p-amber'), ' scale(' + k + ')'); }
  function flower(x, y){ return at(x, y, e5pLine('M0 4 V19') + many([0, 72, 144, 216, 288], function(a){ return '<circle cy="-6" r="4.6" transform="rotate(' + a + ')" class="e5p-teal"/>'; }) + e5pDot(0, 0, 3.6, 'e5p-white')); }
  CSV_DRAW['e5-cancer-staging'] = function(f){
    var s = csvRect(16, 18, 206, 150, 'e5p-soft', 10) + e5pLine('M126 152 C134 128 170 142 176 112 C182 82 196 84 222 72', 'e5p-wline', 24) + csvRect(256, 18, 88, 150, 'e5p-soft', 10);
    s += many([228, 239, 250], function(x){ return e5pShape('M' + (x - 4) + ' 170 V30 L' + x + ' 22 L' + (x + 4) + ' 30 V170 Z', 'e5p-deep'); }) + csvRect(222, 54, 34, 6, 'e5p-deep', 2) + csvRect(222, 128, 34, 6, 'e5p-deep', 2);
    s += e5pIn(1, many([[46, 76, .95], [78, 66, 1.2], [108, 80, .95], [50, 116, 1.05], [86, 112, 1.25], [58, 156, 1.05], [92, 154, 1]], function(q){ return weed(q[0], q[1], q[2]); }));
    s += flower(140, 46) + flower(172, 58) + flower(280, 142) + flower(326, 138) + flower(330, 60);
    s += e5pIn(3, weed(146, 146, .62) + weed(176, 116, .62) + weed(200, 88, .62)) + e5pIn(5, weed(300, 112, 1.05));
    s += e5pIn(4, '<path d="M206 62 C224 0 274 -2 294 62" class="e5p-ring" style="stroke-width:2.6"/>' + e5pShape('M287 58 L302 57 L296 72 Z', 'e5p-ink'));
    s += many([[70, f.t, f.tl], [186, f.n, f.nl], [300, f.m, f.ml]], function(q, i){ return e5pLab(q[0], 200, q[1], {fs:24, c:'csv-tc'}) + e5pLab(q[0], 221, q[2], {c:'csv-t'}); });
    return e5pFoot(e5pOne(246, 0, s), f.foot, 0);
  };
  CSV_DRAW['e5-silent-cancers'] = function(f){
    return e5pTwo(f, 176, [0, 1], function(x, i, d){
      function crate(a, b, w){ return csvRect(a, b, w, w, 'e5p-amber', 4) + e5pLine('M' + (a + w * .16) + ' ' + (b + w * .16) + ' h' + w * .68 + ' v' + w * .68 + ' h' + -w * .68 + ' Z M' + (a + w * .16) + ' ' + (b + w * .16) + ' l' + w * .68 + ' ' + w * .68, 'e5p-wline', i ? 4 : 2); }
      var s = e5pShape('M' + (x + 10) + ' 82 L' + (x + 86) + ' 44 L' + (x + 162) + ' 82 Z', 'e5p-deep') + csvRect(x + 16, 80, 140, 108, 'e5p-white', 0) + e5pLine('M' + (x + 18) + ' 82 V188 H' + (x + 154) + ' M' + (x + 154) + ' 82 V112', 'e5p-line', 5);
      s += e5pLine('M' + (x + 154) + ' 112 h10', 'e5p-line', 5);
      s += i ? e5pIn(d + 1, crate(x + 26, 114, 70)) + e5pPart('stand', x + 136, 157, .95) : e5pIn(d + 1, crate(x + 128, 163, 22)) + e5pPart('stand', x + 98, 157, .95, {rot:16}) + e5pIn(d + 2, e5pLine('M' + (x + 118) + ' 118 l7 -8 M' + (x + 124) + ' 130 l10 -3 M' + (x + 106) + ' 112 l1 -10', 'e5p-hline', 3.5));
      return s;
    });
  };
  CSV_DRAW['e5-menstrual-cycle'] = function(f){
    var OUT = 'M-46 -52 C-24 -66 24 -66 46 -52 C62 -34 28 14 22 34 V66 H-22 V34 C-28 14 -62 -34 -46 -52 Z';
    return e5pTwo(f, 196, [0, 0], function(x, i, d){
      var cx = x + 86, s = e5pLine('M-44 -46 C-66 -64 -76 -44 -70 -26 M44 -46 C66 -64 76 -44 70 -26', 'e5p-line', 7) + e5pDot(-67, -16, 11, 'e5p-deep') + e5pDot(67, -16, 11, 'e5p-deep') + e5pShape(OUT, 'e5p-teal');
      s += i ? e5pShape('M-32 -40 C-16 -48 16 -48 32 -40 C38 -26 14 12 9 32 V66 H-9 V32 C-14 12 -38 -26 -32 -40 Z', 'e5p-white') + e5pLine('M-10 26 C-16 8 -36 -26 -31 -38 C-16 -46 16 -46 31 -38 C36 -26 16 8 10 26', 'e5p-sline e5p-golds', 4) : e5pShape('M-34 -42 C-16 -50 16 -50 34 -42 C41 -26 15 14 9 32 H-9 C-15 14 -41 -26 -34 -42 Z', 'e5p-gold') + e5pShape('M-11 -22 C-5 -25 5 -25 11 -22 C12 -12 5 6 4 30 V66 H-4 V30 C-5 6 -12 -12 -11 -22 Z', 'e5p-white');
      s = at(cx, 104, s);
      if (i) s += e5pIn(d + 2, many([[-9, 88, 0], [8, 98, 40], [-3, 116, 80], [2, 138, 10], [-2, 158, 60]], function(q){ return at(cx + q[0], q[1], e5pShape('M-7 -3 C-3 -8 6 -6 7 0 C7 6 -2 7 -6 4 Z', 'e5p-gold'), ' rotate(' + q[2] + ')'); }) + e5pArrow(cx, 172, cx, 194, 'e5p-deep', 7)) + e5pLab(cx, 214, f.b.lab, {c:'csv-th'});
      else s += e5pPoint(cx + 57, 162, f.a.lab, cx + 50, 146, cx + 19, 92, {c:'csv-th'});
      return s;
    });
  };
  CSV_DRAW['e5-vaginal-infections'] = function(f){
    return e5pRows(f.rows, function(x, y, i){
      var s = e5pShape('M' + (x - 34) + ' ' + (y + 28) + ' C' + (x - 30) + ' ' + (y + 12) + ' ' + (x + 30) + ' ' + (y + 12) + ' ' + (x + 34) + ' ' + (y + 28) + ' Z', 'e5p-deep');
      if (!i) return many([-20, 0, 20], function(a){ var t = a ? 4 : 0; return at(x + a, y + 17 + t / 2, e5pLine('M0 0 V-34') + e5pShape('M0 -6 C-14 -6 -15 -18 -14 -20 C-4 -20 0 -14 0 -6 Z M0 -14 C14 -14 15 -26 14 -28 C4 -28 0 -22 0 -14 Z M0 -26 C-8 -32 -6 -42 0 -46 C6 -42 8 -32 0 -26 Z', 'e5p-teal'), ' scale(' + (a ? .78 : 1) + ')'); }) + s;
      if (i == 1) return weed(x - 21, y + 21, .8) + weed(x + 21, y + 21, .8) + weed(x, y + 17, 1.15) + s;
      function shroom(a, b, k){ return at(x + a, y + b, csvRect(-5, -20, 10, 22, 'e5p-white', 3) + '<rect x="-5" y="-20" width="10" height="22" rx="3" class="e5p-hline" style="stroke-width:2"/>' + e5pShape('M-18 -18 C-18 -40 18 -40 18 -18 Z', 'e5p-amber') + e5pDot(-6, -26, 3, 'e5p-white') + e5pDot(6, -24, 2.6, 'e5p-white'), ' scale(' + k + ')'); }
      if (i == 2) return shroom(-19, 20, .75) + shroom(20, 20, .75) + shroom(0, 17, 1.1) + s;
      return s + at(x, y - 3, e5pLine('M-12 -6 L-25 -13 M-14 2 H-28 M-12 9 L-24 17 M12 -6 L25 -13 M14 2 H28 M12 9 L24 17 M-4 -17 L-10 -26 M4 -17 L10 -26', 'e5p-hline', 3) + '<ellipse cy="3" rx="15" ry="17" class="e5p-amber"/>' + e5pDot(0, -15, 8, 'e5p-amber') + e5pLine('M0 -8 V19', 'e5p-wline', 2.4) + e5pDot(-7, 2, 2.6, 'e5p-white') + e5pDot(7, 6, 2.6, 'e5p-white'));
    });
  };
})();

"use strict";
(function(){
  var A = e5pArrow, L = e5pLine, S = e5pShape, D = e5pDot, T = e5pLab, I = e5pIn, R = csvRect, P = e5pPart;
  function at(x, y, k){ return 'translate(' + x + ' ' + y + ')' + (k ? ' scale(' + k + ')' : ''); }
  function G(tf, s){ return '<g transform="' + tf + '">' + s + '</g>'; }
  function salt(x, y){ return '<rect x="' + (x - 5) + '" y="' + (y - 5) + '" width="10" height="10" rx="2" transform="rotate(45 ' + x + ' ' + y + ')" class="e5p-salt"/>'; }
  function two(x, y, p, o){ o = o || {}; return T(x, y, p.t, {fs:o.fs || 16, a:o.a || 'start', c:o.c || 'csv-th'}) + T(x, y + 19, p.cap, {a:o.a || 'start', c:'csv-t'}); }
  function num(x, y, n){ return D(x, y, 13, 'e5p-white') + D(x, y, 11, 'e5p-deep') + T(x, y + 5.5, n, {c:'csv-tw'}); }
  function heart4(){
    var half = S('M-10 -14 H-74 C-88 -50 -60 -74 -38 -70 C-16 -66 -10 -50 -10 -38 Z', 'e5p-white') + S('M-10 4 H-72 C-62 34 -36 58 -10 74 Z', 'e5p-white') + R(-52, -16, 24, 22, 'e5p-white', 0);
    return S('M0 95 C-65 53 -99 15 -99 -27 C-99 -65 -72 -87 -44 -87 C-23 -87 -8 -76 0 -59 C8 -76 23 -87 44 -87 C72 -87 99 -65 99 -27 C99 15 65 53 0 95 Z', 'e5p-teal') + half + G('scale(-1 1)', half);
  }
  CSV_DRAW['e5-preload-afterload'] = function(f){
    return e5pTwo(f, 186, [0, 0], function(x, i, d){
      var cx = x + 86, s = '';
      if (!i) return I(d + 1, S('M-8 66 V54 C-14 42 -58 32 -58 -10 C-58 -42 -32 -58 0 -58 C32 -58 58 -42 58 -10 C58 32 14 42 8 54 V66 Z', 'e5p-teal') + R(-13, 64, 26, 9, 'e5p-deep', 3), at(cx, 108)) +
        I(d + 2, [[-28, -14, -52, -14], [28, -14, 52, -14], [0, -28, 0, -51], [-18, 12, -35, 26], [18, 12, 35, 26]].map(function(q){ return A(q[0], q[1], q[2], q[3], 'e5p-white', 7); }).join('') + T(0, -5, f.a.lab, {c:'csv-tw'}), at(cx, 108));
      s += I(d + 1, S('M-3 66 C-3 50 -40 34 -40 -6 C-40 -40 -24 -58 0 -58 C24 -58 40 -40 40 -6 C40 34 3 50 3 66 Z', 'e5p-teal'), at(cx, 96));
      s += I(d + 1, R(cx - 17, 150, 12, 14, 'e5p-amber', 3) + R(cx + 5, 150, 12, 14, 'e5p-amber', 3) + T(cx, 206, f.b.lab, {c:'csv-tc'}));
      s += I(d + 2, L('M' + cx + ' 164 V178', 'e5p-tline', 4) + L('M' + (cx - 8) + ' 174 L' + (cx - 14) + ' 184 M' + (cx + 8) + ' 174 L' + (cx + 14) + ' 184', 'e5p-tline', 3));
      return s + I(d + 2, A(x + 8, 84, x + 42, 84, 'e5p-deep', 14) + A(x + 164, 84, x + 130, 84, 'e5p-deep', 14));
    });
  };
  CSV_DRAW['e5-cardiac-output'] = function(f){
    var s = I(1, L('M99 76 C94 82 93 94 93 112 V200', 'e5p-sline e5p-teals', 10));
    s += I(1, G(at(146, 80), S('M-46 -8 L10 46 L44 18 L26 -8 Z', 'e5p-teal') + L('M0 -47 L44 18 L10 46 L-46 -8', 'e5p-line', 3.5)));
    s += I(0, S('M42 166 H144 L132 260 H54 Z', 'e5p-white')) + I(3, S('M45.5 194 H140.5 L132 260 H54 Z', 'e5p-teal')) + I(0, L('M42 166 H144 L132 260 H54 Z', 'e5p-line', 3.5) + L('M42 166 C44 128 60 116 72 112 M144 166 C142 136 130 122 118 114', 'e5p-line', 2.6));
    s += I(2, L('M66 58 A44 44 0 0 1 98 20', 'e5p-line', 4) + G('translate(98 20) rotate(-12)', S('M0 -8 L13 0 L0 8 Z', 'e5p-deep')));
    s += I(2, two(218, 44, f.a)) + I(3, T(204, 90, f.x, {fs:20, a:'middle'}) + two(218, 90, f.b)) + I(4, T(204, 194, f.e, {fs:20, a:'middle'}) + two(218, 194, f.c) + L('M148 189 H194', 'e5p-lead', 1.6));
    return e5pOne(270, 0, s);
  };
  CSV_DRAW['e5-conduction'] = function(f){
    var s = I(0, heart4()) + I(2, A(-46, -48, -16, -22, 'e5p-deep', 5) + L('M-46 -58 C-20 -70 20 -76 40 -58', 'e5p-sline e5p-golds', 4) + A(38, -60, 56, -40, 'e5p-gold', 5));
    var w = 'M0 -6 V84 M0 82 C-40 63 -74 36 -82 2 M0 82 C40 63 74 36 82 2'; s += I(4, L(w, 'e5p-wline', 7.5) + L(w, 'e5p-sline e5p-golds', 4.5));
    s = G(at(108, 140), s + I(1, num(-58, -50, f.n[0])) + I(3, num(0, -12, f.n[1])) + I(4, num(0, 66, f.n[2])));
    [f.a, f.b, f.c].forEach(function(p, i){ var y = 52 + i * 78; s += I(i * 2 + 1, num(224, y - 5, f.n[i]) + T(242, y, p.t, {fs:16, a:'start', c:'csv-th'}) + T(212, y + 21, p.cap, {a:'start', c:'csv-t'})); });
    return e5pOne(262, 0, s);
  };
  CSV_DRAW['e5-dka-hhs'] = function(f){
    var lv = [[.68, .8, .5], [.96, .1, .2]], nm = [.24, .05, .82], cl = ['e5p-gold', 'e5p-amber', 'e5p-teal'];
    var o = e5pTwo(f, 170, [1, 1], function(x, i, d){
      return [0, 1, 2].map(function(k){
        var tx = x + 32 + k * 54, h = 116 * lv[i][k], n = 166 - 116 * nm[k];
        return I(d + k, R(tx - 17, 46, 34, 124, 'e5p-white', 8) + R(tx - 13, 166 - h, 26, h, cl[k], Math.min(5, h / 2)) + '<rect x="' + (tx - 17) + '" y="46" width="34" height="124" rx="8" class="e5p-line" style="stroke-width:2.6"/>' + L('M' + (tx - 22) + ' ' + n + ' H' + (tx + 22), 'e5p-ring') + T(tx, 190, f.n[k]));
      }).join('');
    });
    var y = o.h + 14;
    return {h:y + 14, s:o.s + L('M112 ' + y + ' H140', 'e5p-ring') + T(148, y + 5, f.dot, {a:'start', c:'csv-tm'})};
  };
  CSV_DRAW['e5-thyroid'] = function(f){
    return e5pTwo(f, 184, [1, 1], function(x, i, d){
      var cx = x + 86, s = '', r = i ? -150 : -28, a = r * Math.PI / 180;
      s += I(d, S('M-46 0 A46 46 0 0 1 46 0 Z', 'e5p-white') + L('M-46 0 A46 46 0 0 1 46 0 Z') + L('M-36 -9 L-30 -7 M-26 -26 L-22 -22 M0 -37 V-31 M26 -26 L22 -22 M36 -9 L30 -7', 'e5p-mline', 2.6), at(cx, 88));
      s += I(d + 2, L('M' + cx + ' 86 L' + (cx + 33 * Math.cos(a)).toFixed(1) + ' ' + (86 + 33 * Math.sin(a)).toFixed(1), 'e5p-hline', 5) + D(cx, 86, 6, 'e5p-amber'));
      s += I(d, L('M' + (x + 16) + ' 200 H' + (x + 156), 'e5p-line', 4));
      var plate = R(0, -9, 92, 9, 'e5p-deep', 4) + L('M20 -9 V-1 M36 -9 V-1 M52 -9 V-1 M68 -9 V-1', 'e5p-wline', 1.6), shoe = S('M8 -62 H34 V-32 C44 -24 62 -24 74 -18 C82 -14 82 -4 80 0 H8 Z', 'e5p-teal') + L('M8 -5 H79', 'e5p-wline', 2.4);
      s += I(d + 1, G('translate(' + (x + 38) + ' 196) rotate(' + (i ? -34 : -3) + ')', plate) + (i ? L('M' + (x + 104) + ' 160 V194', 'e5p-mline', 4) : ''));
      return s + I(d + 1, G('translate(' + (i ? x + 34 : x + 42) + ' ' + (i ? 158 : 185) + ') rotate(' + (i ? -34 : -3) + ') scale(.88)', shoe));
    });
  };
  CSV_DRAW['e5-cortisol'] = function(f){
    return e5pFoot(e5pTwo(f, 180, [1, 1], function(x, i, d){
      var g = i ? 'e5p-amber' : 'e5p-muted', s = '';
      s += I(d, L('M' + (x + 122) + ' 158 C' + (x + 160) + ' 158 ' + (x + 160) + ' 122 ' + (x + 126) + ' 122 V104', 'e5p-line', 3));
      s += I(d + 1, P('bulb', x + 126, 78, .95, {c:g}));
      if (i) s += I(d + 2, L('M' + (x + 98) + ' 62 L' + (x + 89) + ' 56 M' + (x + 95) + ' 80 H' + (x + 84) + ' M' + (x + 126) + ' 42 V36 M' + (x + 152) + ' 56 L' + (x + 158) + ' 50 M' + (x + 156) + ' 74 H' + (x + 166), 'e5p-hline', 4));
      s += I(d, L('M' + (x + 22) + ' 134 H' + (x + 116) + ' V194 H' + (x + 22) + ' Z', 'e5p-line', 5) + R(x + 36, 118, 54, 16, i ? 'e5p-teal' : 'e5p-muted', 5) + R(x + 54, 111, 16, 7, 'e5p-deep', 2) + R(x + 30, 144, 48, 42, i ? 'e5p-teal' : 'e5p-muted', 5) + L('M' + (x + 40) + ' 155 H' + (x + 68) + ' M' + (x + 40) + ' 165 H' + (x + 68) + ' M' + (x + 40) + ' 175 H' + (x + 68), 'e5p-wline', 3) + R(x + 84, 148, 24, 26, 'e5p-deep', 4) + D(x + 92, 161, 2.6, 'e5p-white') + D(x + 100, 161, 2.6, 'e5p-white') + D(x + 36, 198, 7, 'e5p-deep') + D(x + 102, 198, 7, 'e5p-deep'));
      if (i) s += I(d + 2, D(x + 28, 104, 8, 'e5p-muted') + D(x + 40, 88, 11, 'e5p-muted') + D(x + 34, 64, 14, 'e5p-muted') + L('M' + (x + 12) + ' 148 q-5 6 0 12 q5 6 0 12', 'e5p-hline', 3) + L('M' + (x + 126) + ' 174 q-5 5 0 10 q5 5 0 10', 'e5p-hline', 3));
      return s;
    }), f.foot, 1);
  };
  CSV_DRAW['e5-adh'] = function(f){
    var o = e5pTwo(f, 186, [1, 1], function(x, i, d){
      var cx = x + 86, top = i ? 108 : 54, s = '';
      s += I(d, R(x + 22, 42, 128, 92, 'e5p-white', 10)) + I(d + 1, S('M' + (x + 22) + ' ' + top + ' H' + (x + 150) + ' V124 Q' + (x + 150) + ' 134 ' + (x + 140) + ' 134 H' + (x + 32) + ' Q' + (x + 22) + ' 134 ' + (x + 22) + ' 124 Z', 'e5p-teal'));
      s += I(d, L('M' + (x + 22) + ' 42 V124 Q' + (x + 22) + ' 134 ' + (x + 32) + ' 134 H' + (x + 140) + ' Q' + (x + 150) + ' 134 ' + (x + 150) + ' 124 V42', 'e5p-line', 3.5));
      s += I(d + 1, (i ? [[36, 121], [56, 121], [76, 121], [96, 121], [116, 121], [136, 121]] : [[42, 74], [86, 70], [130, 76], [40, 114], [86, 108], [132, 116]]).map(function(q){ return D(x + q[0], q[1], 9, 'e5p-white') + salt(x + q[0], q[1]); }).join(''));
      s += I(d + 2, i ? S('M' + (cx - 11) + ' 172 H' + (cx + 11) + ' L' + (cx + 17) + ' 208 H' + (cx - 17) + ' Z', 'e5p-soft') + L('M' + (cx - 11) + ' 175 L' + (cx - 17) + ' 208 M' + (cx + 11) + ' 175 L' + (cx + 17) + ' 208 M' + cx + ' 188 V204', 'e5p-tline', 2.4) : S('M' + cx + ' 176 C' + (cx + 5) + ' 184 ' + (cx + 7) + ' 187 ' + (cx + 7) + ' 191 A7 7 0 0 1 ' + (cx - 7) + ' 191 C' + (cx - 7) + ' 187 ' + (cx - 5) + ' 184 ' + cx + ' 176 Z', 'e5p-amber'));
      return s + I(d + 1, R(cx - 11, 134, 22, 40, 'e5p-deep', 3) + D(cx, 153, 9, 'e5p-white') + (i ? R(cx - 4, 140, 8, 46, 'e5p-amber', 4) : R(cx - 8, 149, 48, 8, 'e5p-amber', 4)));
    }), y = o.h + 14;
    return {h:y + 14, s:o.s + salt(148, y) + T(162, y + 5, f.dot, {a:'start', c:'csv-tm'})};
  };
  CSV_DRAW['e5-liver-ammonia'] = function(f){
    var s = I(0, S('M18 96 C16 40 60 20 120 20 C190 18 250 30 312 36 C344 40 354 62 344 92 C330 132 286 152 236 158 C206 162 188 178 148 188 C96 202 24 196 18 96 Z', 'e5p-teal') + L('M178 24 V170', 'e5p-wline', 4));
    s += I(1, G('translate(96 62) rotate(28)', R(-3, -30, 6, 34, 'e5p-white', 2) + S('M-11 4 H11 L17 26 H-17 Z', 'e5p-white') + L('M-6 12 V25 M1 12 V25 M8 12 V25', 'e5p-tline', 2)) + T(98, 118, f.a.t, {fs:16, c:'csv-tw'}) + T(98, 137, f.a.cap, {c:'csv-tw'}));
    s += I(2, S('M232 78 V54 L248 64 V54 L264 64 V40 H274 V78 Z', 'e5p-white') + R(240, 68, 6, 6, 'e5p-teal', 1) + R(253, 68, 6, 6, 'e5p-teal', 1) + T(253, 98, f.b.t, {fs:16, c:'csv-tw'}) + T(253, 116, f.b.cap, {c:'csv-tw'}));
    s += I(4, T(180, 222, f.mid, {c:'csv-tb'}) + A(98, 230, 98, 254, 'e5p-amber', 9) + A(262, 230, 262, 254, 'e5p-amber', 9));
    [[14, f.a2], [184, f.b2]].forEach(function(q, i){ s += I(5 + i, R(q[0], 260, 162, 52, 'e5p-hotbg', 12) + T(q[0] + 81, 282, q[1], {fs:16, c:'csv-tc'})); });
    return e5pOne(320, 0, s);
  };
  CSV_DRAW['e5-icp'] = function(f){
    return e5pTwo(f, 176, [0, 1], function(x, i, d){
      var w = i ? 116 : 80, bx = x + 9, r = bx + 6 + w + 4, rw = 142 - w, s = '';
      s += I(d, L('M' + (x + 62) + ' 60 V50 Q' + (x + 62) + ' 42 ' + (x + 70) + ' 42 H' + (x + 102) + ' Q' + (x + 110) + ' 42 ' + (x + 110) + ' 50 V60', 'e5p-line', 5) + R(bx, 58, 154, 130, 'e5p-white', 14));
      s += I(d + 1, R(bx + 6, 64, w, 118, i ? 'e5p-amber' : 'e5p-teal', 9) + R(r, 64, rw - 4, 57, 'e5p-deep', 6) + R(r, 125, rw - 4, 57, 'e5p-soft', 6) + T(bx + 6 + w / 2, 128, f.n[0], {fs:17, c:'csv-tw'}) + (i ? '' : T(r + rw / 2 - 2, 98, f.n[1], {c:'csv-tw'}) + T(r + rw / 2 - 2, 159, f.n[2])));
      if (i) s += I(d + 2, [[0, -26, 0, -54], [0, 26, 0, 54], [-32, 0, -54, 0], [32, 0, 54, 0]].map(function(q){ var k = bx + 6 + w / 2; return A(k + q[0], 123 + q[1], k + q[2], 123 + q[3], 'e5p-white', 9); }).join(''));
      s += I(d, '<rect x="' + bx + '" y="58" width="154" height="130" rx="14" class="e5p-line" style="stroke-width:4"/>');
      return s;
    });
  };
  function body(head, arm, trunk, low, leg, cut){
    return D(0, -60, 13, head) + R(-6, -50, 12, 12, head, 0) + L('M-25 -34 C-31 -20 -33 -8 -33 10 M25 -34 C31 -20 33 -8 33 10', 'e5p-sline ' + arm + 's', 10) + L('M-9 12 V64 M9 12 V64', 'e5p-sline ' + leg + 's', 14) +
      S('M-27 ' + cut + ' V-31 Q-27 -41 -17 -41 H17 Q27 -41 27 -31 V' + cut + ' Z', trunk) + S('M-27 ' + cut + ' H27 V-20 L17 14 H-17 L-27 -20 Z', low);
  }
  function legs(){ return body('e5p-teal', 'e5p-teal', 'e5p-teal', 'e5p-teal', 'e5p-amber', -30) + S('M-19.5 2 H19.5 L17 14 H-17 Z', 'e5p-amber'); }
  CSV_DRAW['e5-spinal-cord'] = function(f){
    var o = e5pThree(f.cols, 172, [1, 1, 1], function(x, i, d){
      var t = 'e5p-teal', m = 'e5p-amber', y = [2, -38, -50][i], s;
      s = i ? body(t, m, m, m, m, -30) + (i === 1 ? R(-6, -50, 12, 9, t, 0) : R(-6, -49, 12, 10, m, 0)) : legs();
      s += L('M0 -56 V10', 'e5p-wline', 3.5) + L('M0 -26 L-13 -20 M0 -26 L13 -20 M0 -10 L-11 -4 M0 -10 L11 -4 M0 4 L-8 11 M0 4 L8 11', 'e5p-wline', 1.8);
      return I(d, s, at(x + 56, 118)) + I(d + 1, L('M' + (x + 12) + ' ' + (118 + y) + ' H' + (x + 100), 'e5p-ring')) + (i === 2 ? I(d + 2, P('lungs', x + 91, 50, .5, {c:'e5p-amber'})) : '');
    });
    var y = o.h + 12;
    return e5pFoot({h:y + 8, s:o.s + D(104, y, 6, 'e5p-amber') + T(118, y + 5, f.dot, {a:'start', c:'csv-tm'})}, f.foot);
  };
  CSV_DRAW['e5-burns'] = function(f){
    var o = e5pTwo(f, 178, [1, 1], function(x, i, d){
      var s = '', q = i ? [[30, 70], [86, 60], [142, 70], [58, 188], [114, 188]] : [[18, 48], [50, 54], [86, 46], [122, 54], [154, 48], [18, 192], [50, 186], [86, 194], [122, 186], [154, 192]], g = [38, 86, 134];
      if (!i) s += I(d, R(x, 90, 172, 58, 'e5p-white', 0)) + I(d + 1, R(x, 128, 172, 20, 'e5p-teal', 0) + T(x + 86, 115, f.a.lab, {c:'csv-tc'})) + I(d, [2, 47, 95, 143].map(function(p, k){ return L('M' + (x + p) + ' 90 H' + (x + [29, 77, 125, 170][k]) + ' M' + (x + p) + ' 148 H' + (x + [29, 77, 125, 170][k]), 'e5p-line', 4); }).join('')) +
        I(d + 2, g.map(function(p){ return A(x + p, 86, x + p, 62, 'e5p-water', 7) + A(x + p, 142, x + p, 176, 'e5p-water', 7); }).join(''));
      else s += I(d, S('M' + (x + 2) + ' 92 C' + (x + 50) + ' 76 ' + (x + 122) + ' 76 ' + (x + 170) + ' 92 V146 C' + (x + 122) + ' 162 ' + (x + 50) + ' 162 ' + (x + 2) + ' 146 Z', 'e5p-teal') + L('M' + (x + 2) + ' 92 C' + (x + 50) + ' 76 ' + (x + 122) + ' 76 ' + (x + 170) + ' 92 M' + (x + 170) + ' 146 C' + (x + 122) + ' 162 ' + (x + 50) + ' 162 ' + (x + 2) + ' 146', 'e5p-line', 4) + T(x + 86, 124, f.b.lab, {fs:16, c:'csv-tw'})) +
        I(d + 2, [58, 114].map(function(p){ return A(x + p, 46, x + p, 78, 'e5p-water', 9); }).join('') + [30, 86, 142].map(function(p){ return A(x + p, 200, x + p, p === 86 ? 164 : 158, 'e5p-water', 9); }).join(''));
      return s + I(d + 2, q.map(function(p){ return D(x + p[0], p[1], 5, 'e5p-oxy'); }).join(''));
    }), y = o.h + 14;
    return {h:y + 14, s:o.s + D(96, y, 5.5, 'e5p-oxy') + T(110, y + 5, f.dot, {a:'start', c:'csv-tm'})};
  };
  CSV_DRAW['e5-chest-tubes'] = function(f){
    var LUNG = 'M-6 -62 C-34 -74 -66 -22 -68 34 C-68 58 -48 60 -26 52 C-10 46 -6 38 -6 22 Z', s = '';
    s += I(0, S('M86 12 H138 V26 C172 30 206 44 208 84 V186 H16 V84 C18 44 52 30 86 26 Z', 'e5p-white') + L('M86 12 V26 C52 30 18 44 16 84 V186 M138 12 V26 C172 30 206 44 208 84 V186', 'e5p-line', 3.5) + R(107, 14, 10, 74, 'e5p-deep', 3) + L('M112 86 L98 98 M112 86 L126 98', 'e5p-line', 8));
    s += I(0, S(LUNG, 'e5p-teal'), at(104, 118)) + I(1, G('translate(120 118) scale(-1 1)', S(LUNG, 'e5p-hotbg') + L(LUNG, 'e5p-hline', 3)) + G('translate(122 112) scale(-.5 .55)', S(LUNG, 'e5p-teal')));
    var TUBE = 'M172 132 H252 Q272 132 272 152 V284';
    s += I(2, R(226, 200, 112, 108, 'e5p-white', 10) + S('M226 256 H338 V298 Q338 308 328 308 H236 Q226 308 226 298 Z', 'e5p-soft') + '<rect x="226" y="200" width="112" height="108" rx="10" class="e5p-line" style="stroke-width:3.5"/>' + L('M226 256 H338', 'e5p-tline', 2.4));
    s += I(2, L(TUBE, 'e5p-line', 13) + L(TUBE, 'e5p-wline', 7)) + I(3, [[196, 132], [230, 132], [272, 180], [272, 226]].map(function(q){ return D(q[0], q[1], 3, 'e5p-amber'); }).join('') + [[288, 282, 5], [300, 268, 6], [294, 246, 5], [308, 232, 6]].map(function(q){ return D(q[0], q[1], q[2], 'e5p-oxy'); }).join('') + R(312, 192, 14, 12, 'e5p-white', 0) + A(319, 214, 319, 172, 'e5p-water', 8));
    s += I(1, e5pPoint(224, 52, f.a, 220, 56, 178, 96, {a:'start', c:'csv-tc'}));
    s += I(3, T(20, 222, f.b.t, {fs:16, a:'start', c:'csv-th'}) + L('M108 217 H200 L236 274', 'e5p-lead') + T(20, 243, f.b.cap, {a:'start', c:'csv-t'}));
    return e5pFoot(e5pOne(316, 0, s), f.foot);
  };
  CSV_DRAW['e5-lethal-rhythms'] = function(f){
    var BOLT = 'M6 -24 L-16 5 H-2 L-7 24 L16 -7 H2 Z', tr = [['M0 0 l7 -11 l6 18 l7 -24 l8 30 l6 -20 l7 13 l8 -22 l6 27 l8 -16 l6 8 l7 -21 l8 30 l7 -24 l7 17 l6 -12 l8 20 l7 -26 l6 18 l7 -5', 'M0 14 ' + [1, 1, 1, 1, 1].map(function(){ return 'c7 0 7 -32 13 -32 c7 0 7 32 13.4 32'; }).join(' ')], ['M0 0 c20 -3 30 3 50 0 c24 -2 40 3 82 0', 'M0 6 ' + [1, 1, 1].map(function(){ return 'h6 q5 -8 10 0 h5 l3 3 l4 -27 l4 30 l3 -6 h3 q4 -8 6 0'; }).join(' ')]];
    return e5pFoot(e5pTwo(f, 206, [0, 1], function(x, i, d){
      var s = '';
      [0, 1].forEach(function(k){ var y = 40 + k * 72; s += I(d + k, R(x + 10, y + 20, 152, 46, 'e5p-white', 8) + T(x + 86, y + 12, f[i ? 'b' : 'a'].n[k])) + I(d + k + 1, G(at(x + 20, y + 43), L(tr[i][k], i ? 'e5p-hline' : 'e5p-line', 2.6))); });
      return s + I(d + 3, S(BOLT, i ? 'e5p-muted' : 'e5p-teal') + (i ? L('M-22 -19 L22 19', 'e5p-hline', 6) : ''), at(x + 86, 208));
    }), f.foot, 1);
  };
  CSV_DRAW['e5-afib'] = function(f){
    var w = 'q4 -7 8 0 q4 7 8 0 q4 -7 8 0 q4 7 8 0 q4 -7 8 0', s = I(0, heart4() + D(76, -52, 15, 'e5p-white') + R(56, -58, 16, 13, 'e5p-white', 0));
    s += I(1, L([-52, -38, -24].map(function(y, k){ return 'M' + (-66 + (k === 0 ? 6 : 0)) + ' ' + y + ' ' + w + ' M' + (16 + (k === 0 ? 2 : 0)) + ' ' + y + ' ' + w; }).join(' '), 'e5p-hline', 3)) + I(2, S('M68 -56 C70 -65 84 -63 85 -54 C87 -45 78 -41 72 -44 C67 -46 66 -50 68 -56 Z', 'e5p-amber'));
    s = G(at(108, 104), s);
    s += I(1, T(216, 34, f.a, {a:'start', c:'csv-tc'})) + I(2, e5pPoint(230, 82, f.b, 225, 78, 192, 54, {a:'start', c:'csv-tc'})) + I(3, L('M262 108 V122', 'e5p-hline', 5) + S('M253 120 H271 L262 132 Z', 'e5p-amber') + P('brain', 262, 157, .72)) + I(3, T(214, 196, f.c, {a:'start', c:'csv-t'}));
    var b = [26, 76, 108, 186, 232, 292, 330], q = 'M20 262', p = 20;
    b.slice(0, 6).forEach(function(X){ X += 6; for (var u = p + 8, k = 0; u < X - 8; u += 8, k++) q += ' L' + u + ' ' + (262 + (k % 2 ? 2.5 : -2.5)); q += ' L' + (X - 4) + ' 262 L' + X + ' 236 L' + (X + 4) + ' 272 L' + (X + 7) + ' 262'; p = X + 7; });
    for (var u = p + 8, k = 0; u < 340; u += 8, k++) q += ' L' + u + ' ' + (262 + (k % 2 ? 2.5 : -2.5));
    s += I(4, R(14, 226, 332, 58, 'e5p-white', 10) + L(q, 'e5p-line', 2.8) + T(180, 304, f.strip, {c:'csv-tc'}));
    return e5pOne(312, 0, s);
  };
  CSV_DRAW['e5-rhythm-strip'] = function(f){
    var g = '', s, B = [48, 152, 256];
    for (var x = 30; x < 346; x += 20) g += 'M' + x + ' 14 V158 '; for (var y = 30; y < 158; y += 20) g += 'M14 ' + y + ' H346 ';
    s = I(0, R(14, 14, 332, 144, 'e5p-white', 10) + L(g, 'e5p-sline e5p-softs', 1)) + I(1, L('M14 120 ' + B.map(function(b){ return 'H' + (b - 22) + ' q9 -18 18 0 H' + (b + 10) + ' l3 5 l7 -61 l8 72 l4 -16 h10 q12 -24 24 0'; }).join(' ') + ' H346', 'e5p-line', 3.4));
    s += I(2, L('M22 40 V32 H338 V40', 'e5p-tline', 3) + num(180, 32, f.n[0])) + I(3, A(96, 54, 70, 54, 'e5p-deep', 4) + A(146, 54, 172, 54, 'e5p-deep', 4) + num(121, 54, f.n[1]));
    s += I(4, '<circle cx="143" cy="114" r="14" class="e5p-ring"/>' + num(139, 90, f.n[2])) + I(5, L('M234 128 V136 H266 V128', 'e5p-tline', 3) + num(250, 145, f.n[3])) + I(6, L('M268 60 V52 H290 V60', 'e5p-tline', 3) + num(306, 60, f.n[4]));
    f.rows.forEach(function(r, i){ var y = 184 + i * 28; s += I(i + 2, num(32, y - 5, f.n[i]) + T(54, y, r[0], {fs:16, a:'start', c:'csv-th'}) + T(128, y, r[1], {fs:16, a:'start', c:'csv-t'})); });
    return e5pOne(308, 0, s);
  };
  CSV_DRAW['e5-pancreatitis'] = function(f){
    function on(x, y, r){ var q = ''; for (var k = 0; k < 16; k++) { var a = k * Math.PI / 8, z = k % 2 ? r * .55 : r; q += (k ? 'L' : 'M') + (x + z * Math.cos(a)).toFixed(1) + ' ' + (y + z * Math.sin(a)).toFixed(1); } return D(x, y, r + 1.5, 'e5p-onpus') + S(q + 'Z', 'e5p-gold'); }
    function off(x, y){ return D(x, y, 5, 'e5p-deep') + D(x, y, 2.6, 'e5p-white'); }
    var PAN = 'M52 90 C72 74 90 84 104 78 C122 70 148 60 160 72 C168 82 156 98 140 104 C124 110 112 118 98 122 C96 142 78 150 62 144 C46 138 40 104 52 90 Z', GUT = 'M62 52 H40 Q24 52 24 70 V150 Q24 168 40 168 H62';
    var o = e5pTwo(f, 160, [0, 1], function(x, i, d){
      var s = I(d, L(GUT, 'e5p-line', 29) + L(GUT, 'e5p-wline', 23) + (i ? G('translate(-10 -13) scale(1.07 1.12)', S(PAN, 'e5p-amber')) : S(PAN, 'e5p-teal')) + L('M' + (i ? 48 : 34) + ' 118 H72 C96 112 118 96 146 84', 'e5p-wline', 13));
      s += I(d + 1, i ? [[78, 116], [102, 107], [124, 94], [146, 84], [74, 138], [92, 88], [132, 74]].map(function(q){ return on(q[0], q[1], 7.5); }).join('') + S('M44 107 L54 106 L60 114 L58 125 L49 130 L40 125 L38 114 Z', 'e5p-stone') : [[62, 118], [84, 113], [106, 103], [128, 92], [146, 84]].map(function(q){ return off(q[0], q[1]); }).join('') + [[24, 122], [24, 142], [38, 164]].map(function(q){ return on(q[0], q[1], 7.5); }).join(''));
      return G(at(x, 0), s + I(d, T(46, 57.5, f.gut, {c:'csv-tb'})) + (i ? I(d + 1, T(110, 170, f.stone, {c:'csv-tc'}) + L('M86 165 C70 165 58 152 52 134', 'e5p-lead')) : ''));
    }), y = o.h + 14;
    return e5pFoot({h:y + 10, s:o.s + off(62, y) + T(74, y + 5, f.off, {a:'start', c:'csv-tm'}) + on(202, y, 7.5) + T(216, y + 5, f.on, {a:'start', c:'csv-tm'})}, f.foot);
  };
  CSV_DRAW['e5-gi-bleed'] = function(f){
    var GUT = 'M84 88 C84 112 96 112 108 112 H128 A12 12 0 0 1 128 136 H44 A12 12 0 0 0 44 160 H128 A12 12 0 0 1 128 184 H98 Q86 184 86 196 V212';
    function red(x, y, r){ return D(x, y, r || 5, 'e5p-amber'); }
    function dark(x, y, r){ return D(x, y, (r || 5) + 1.4, 'e5p-muted') + D(x, y, r || 5, 'e5p-onpus'); }
    function all(q, g){ return q.map(function(p){ return g(p[0], p[1]); }).join(''); }
    return e5pFoot(e5pTwo(f, 218, [1, 1], function(x, i, d){
      var s = I(d, L('M66 41 V54', 'e5p-line', 13) + L('M66 37 V56', 'e5p-wline', 8) + L(GUT, 'e5p-line', 21) + S('M58 50 H74 C74 56 80 58 88 54 C106 48 116 62 112 78 C108 94 92 100 78 97 C60 94 60 72 58 50 Z', 'e5p-teal') + L(GUT, 'e5p-wline', 15.5));
      s += I(d + 1, i ? P('drop', 112, 184, .3, {c:'e5p-amber'}) + all([[94, 187], [86, 204]], red) + P('drop', 86, 231, .42, {c:'e5p-amber'}) : P('drop', 88, 76, .42, {c:'e5p-white'}) + P('drop', 88, 77, .3, {c:'e5p-amber'}) + all([[88, 102], [108, 112], [128, 113], [138, 126]], red) + all([[120, 136], [100, 136], [80, 136], [60, 136], [40, 137], [33, 150], [48, 160], [68, 160], [88, 160], [108, 160], [128, 161], [138, 174], [122, 184], [102, 184], [86, 196]], dark) + dark(80, 232, 8) + dark(94, 232, 8) + dark(87, 224, 7));
      return G(at(x, 0), s + I(d + 1, i ? e5pPoint(140, 218, f.b.lab, 134, 204, 118, 190, {c:'csv-tc'}) : e5pPoint(142, 66, f.a.lab, 122, 62, 96, 72, {c:'csv-tc'})));
    }), f.foot, 0);
  };
  CSV_DRAW['e5-bowel-obstruction'] = function(f){
    var top = 'M4 96 H34 C70 44 176 44 208 92 L226 108 H356', bot = 'M356 140 H226 L208 156 C176 204 70 204 34 152 H4', s = '';
    s += I(0, S(top + ' V140 H226 L208 156 C176 204 70 204 34 152 H4 Z', 'e5p-white')) + I(1, S('M4 96 H34 C70 44 176 44 208 92 L222 105 V143 L208 156 C176 204 70 204 34 152 H4 Z', 'e5p-gold') + [[60, 100, 7], [84, 82, 9], [112, 74, 7], [152, 80, 10], [178, 98, 7], [70, 160, 7], [104, 176, 9], [146, 172, 7], [176, 154, 6]].map(function(q){ return D(q[0], q[1], q[2], 'e5p-dim'); }).join('') + T(122, 121, f.a, {fs:16, c:'e5p-onpus'}));
    s += I(0, L(top + ' ' + bot, 'e5p-line', 4)) + I(2, S('M212 106 L226 100 L244 106 L250 122 L244 142 L228 149 L212 142 L206 124 Z', 'e5p-stone'));
    s += I(2, e5pPoint(230, 72, f.b, 230, 78, 230, 98, {fs:17, c:'csv-tc'})) + I(3, T(302, 164, f.c, {c:'csv-tb'}));
    s += I(3, A(62, 30, 14, 30, 'csv-hotfill', 11) + T(70, 35, f.d, {a:'start', c:'csv-tc'})) + I(4, A(122, 222, 122, 200, 'csv-hotfill', 8) + A(70, 214, 80, 193, 'csv-hotfill', 8) + A(174, 214, 164, 193, 'csv-hotfill', 8) + T(122, 242, f.e, {c:'csv-t'}));
    return e5pOne(272, 0, s);
  };
  CSV_DRAW['e5-dialysis'] = function(f){
    function w(q){ return q.map(function(p){ return D(p[0], p[1], 4.4, 'e5p-stone'); }).join(''); }
    var o = e5pTwo(f, 190, [0, 0], function(x, i, d){
      var s;
      if (!i) {
        s = I(d, P('person', 42, 82, 1.05) + R(92, 44, 72, 162, 'e5p-white', 10) + '<rect x="92" y="44" width="72" height="162" rx="10" class="e5p-line"/>' + T(128, 64, f.filter));
        s += I(d + 1, L('M30 112 V192 H118 V172 M118 100 V80 H78 V103 H66', 'e5p-line', 11) + L('M30 112 V192 H118 V172 M118 100 V80 H78 V103 H66', 'e5p-sline e5p-teals', 6) + R(106, 94, 22, 82, 'e5p-teal', 0) + R(128, 94, 22, 82, 'e5p-soft', 0) + '<rect x="106" y="94" width="44" height="82" rx="5" class="e5p-line"/>' + L('M128 96 V174', 'e5p-ring'));
        return G(at(x, 0), s + I(d + 2, w([[30, 134], [30, 158], [44, 192], [70, 192], [94, 192], [115, 164], [117, 146], [139, 104], [140, 124], [138, 142], [141, 162]]) + A(119, 134, 137, 134, 'e5p-deep', 4) + S('M22 172 H38 L30 183 Z M97 74 L86 80 L97 86 Z', 'e5p-deep')));
      }
      s = I(d, D(70, 58, 17, 'e5p-teal') + S('M22 220 V126 C22 98 38 90 60 86 V70 H80 V86 C102 90 118 98 118 126 V220 Z', 'e5p-teal'));
      s += I(d + 1, L('M146 92 V160 H100', 'e5p-line', 8) + L('M146 92 V160 H100', 'e5p-wline', 3.5) + P('ivbag', 146, 68, .95, {c:'e5p-soft'}) + D(70, 162, 37, 'e5p-soft') + '<circle cx="70" cy="162" r="37" class="e5p-ring"/>' + T(70, 167, f.fluid));
      return G(at(x, 0), s + I(d + 2, w([[70, 108], [32, 134], [109, 130], [30, 186], [70, 142], [52, 178], [88, 180]]) + A(70, 115, 70, 134, 'e5p-white', 5) + A(37, 138, 50, 147, 'e5p-white', 5) + A(103, 135, 90, 145, 'e5p-white', 5) + A(36, 184, 47, 177, 'e5p-white', 5)));
    }), y = o.h + 14;
    return {h:y + 14, s:o.s + D(150, y, 5.5, 'e5p-stone') + T(163, y + 5, f.dot, {a:'start', c:'csv-tm'})};
  };
  CSV_DRAW['e5-peptic-ulcer'] = function(f){
    function band(a, b){ var q = 'M' + a + ' 150'; for (var X = a; X < b; X += 20) q += ' q5 -8 10 0 q5 8 10 0'; return q; }
    var s = I(0, S('M4 172 H356 V230 Q356 248 338 248 H22 Q4 248 4 230 Z', 'e5p-teal') + S('M22 46 H338 Q356 46 356 64 V174 H4 V64 Q4 46 22 46 Z', 'e5p-hotbg'));
    s += I(0, [[4, 124], [236, 356]].map(function(q){ var p = band(q[0], q[1]); return S(p + ' V174 H' + q[0] + ' Z', 'e5p-soft') + L(p, 'e5p-line', 3); }).join('') + L('M124 150 C128 160 122 166 126 174 M236 150 C232 160 238 166 234 174', 'e5p-line', 3));
    s += I(2, S('M126 170 C132 196 156 216 180 216 C204 216 228 196 234 170 Z', 'e5p-hotbg') + L('M126 174 C134 198 156 216 180 216 C204 216 226 198 234 174', 'e5p-hline', 5));
    s += I(1, [[30, 104, .3], [62, 122, .3], [330, 104, .3], [300, 122, .3], [180, 92, .34], [168, 126, .34], [196, 134, .34], [172, 164, .34], [190, 186, .34]].map(function(q){ return P('drop', q[0], q[1], q[2], {c:'e5p-gold'}); }).join('') + T(180, 74, f.acid, {fs:17, c:'csv-tc'}));
    s += I(2, P('bacteria', 116, 130, .85) + P('bacteria', 98, 112, .7) + T(84, 88, f.germ, {c:'csv-tb'}) + P('pill', 250, 124, .85, {c:'e5p-amber'}) + T(276, 88, f.pill, {c:'csv-tb'}));
    s += I(0, T(16, 170, f.coat, {a:'start', c:'csv-tb'}) + T(16, 222, f.wall, {a:'start', c:'csv-tw'})) + I(3, T(180, 236, f.sore, {c:'csv-tw'}));
    return e5pFoot({h:210, s:G('translate(0 -42)', s)}, f.cap, 1);
  };
  CSV_DRAW['e5-mg-gbs'] = function(f){
    return e5pFoot(e5pTwo(f, 196, [1, 1], function(x, i, d){
      var s = '';
      if (i) return I(d, G('scale(1.18)', legs()), at(x + 86, 132)) + I(d + 2, [-54, 54].map(function(q){ return A(x + 86 + q, 208, x + 86 + q, 138, 'csv-hotfill', 11); }).join(''));
      s += I(d, L('M' + (x + 52) + ' 72 H' + (x + 122), 'e5p-line', 3) + R(x + 22, 52, 32, 40, 'e5p-white', 8) + '<rect x="' + (x + 22) + '" y="52" width="32" height="40" rx="8" class="e5p-line"/>' + D(x + 38, 72, 8.5, 'e5p-teal') + P('bell', x + 122, 72, 1.1) + T(x + 38, 122, f.a.n) + T(x + 122, 122, f.a.m)) + I(d + 1, G('translate(' + (x + 122) + ' 72) rotate(-24)', R(-32, -7, 64, 14, 'e5p-amber', 2)));
      s += I(d, L('M' + (x + 14) + ' 200 H' + (x + 158), 'e5p-line', 3));
      s += [58, 44, 30, 16].map(function(h, k){ return I(d + 1 + k, R(x + 18 + k * 24, 199 - h, 18, h, k > 1 ? 'e5p-amber' : 'e5p-teal', 3)); }).join('') + I(d + 5, R(x + 132, 141, 18, 58, 'e5p-teal', 3));
      return s + I(d + 1, T(x + 64, 218, f.a.use) + T(x + 141, 218, f.a.rest) + L('M' + (x + 121) + ' 146 V212', 'e5p-ring'));
    }), f.foot, 1);
  };
  CSV_DRAW['e5-seizures'] = function(f){
    var BR = 'M-8 -25 C-1 -31 8 -28 11 -24 C20 -25 26 -17 24 -10 C31 -4 29 8 22 11 C20 20 11 22 6 19 L8 29 H0 L-3 19 C-10 22 -20 19 -21 11 C-30 8 -31 -5 -24 -10 C-26 -19 -17 -27 -8 -25 Z', c = [[-34, -26], [-8, -40], [20, -36], [42, -16], [-46, 2], [-18, -8], [10, -10], [36, 12], [-24, 20], [4, 18]];
    var o = e5pTwo(f, 176, [0, 1], function(x, i, d){
      var s = S(BR, 'e5p-teal'), z = '';
      if (i) [[-62, -44, -40], [0, -70, 0], [62, -40, 45], [-74, 14, -90], [72, 14, 90]].forEach(function(q){ z += G('translate(' + q[0] + ' ' + q[1] + ') rotate(' + q[2] + ')', L('M0 9 L-5 2 L5 -3 L0 -10', 'e5p-hline', 4)); });
      s = G('scale(1.95)', s) + c.map(function(q, k){ var on = i || k === 1 || k === 7 || k === 8; return on ? D(q[0], q[1], 8.5, 'e5p-onpus') + D(q[0], q[1], 7, 'e5p-gold') : D(q[0], q[1], 7, 'e5p-white'); }).join('');
      return I(d, s, at(x + 86, 120)) + I(d + 2, z, at(x + 86, 120));
    }), y = o.h + 12;
    return e5pFoot({h:y + 8, s:o.s + D(150, y, 8, 'e5p-onpus') + D(150, y, 6.5, 'e5p-gold') + T(164, y + 5, f.dot, {a:'start', c:'csv-tm'})}, f.foot);
  };
  CSV_DRAW['e5-transfusion'] = function(f){
    var s = I(0, L('M28 26 H172 M100 26 V18', 'e5p-mline', 4) + S('M12 254 H120 C132 246 146 244 160 246 L180 252 C188 254 188 264 180 266 L168 266 L178 271 C184 275 181 283 173 282 L156 280 C146 284 134 286 120 284 H12 Z', 'e5p-teal'));
    s += I(1, L('M56 26 V34 M56 104 V178', 'e5p-hline', 4) + S('M30 34 H82 V84 C82 96 70 100 62 104 H50 C42 100 30 96 30 84 Z', 'e5p-amber') + P('drop', 56, 66, .6, {c:'e5p-white'}) + R(38, 134, 36, 14, 'e5p-deep', 4) + L('M46 188 L66 208 M66 188 L46 208', 'e5p-hline', 5));
    s += I(2, L('M144 26 V34 M144 104 V206 C144 226 120 224 104 252', 'e5p-line', 4) + S('M118 34 H170 V84 C170 96 158 100 150 104 H138 C130 100 118 96 118 84 Z', 'e5p-white') + S('M118 50 H170 V84 C170 96 158 100 150 104 H138 C130 100 118 96 118 84 Z', 'e5p-soft') + L('M118 34 H170 V84 C170 96 158 100 150 104 H138 C130 100 118 96 118 84 Z', 'e5p-line') + R(88, 246, 26, 14, 'e5p-white', 3) + A(144, 140, 144, 176, 'e5p-deep', 9));
    s += I(1, num(88, 122, f.n[0])) + I(2, num(172, 158, f.n[1]));
    [38, 100, 178, 256].forEach(function(y, i){ s += I(i + 1, num(212, y - 5, f.n[i]) + T(230, y, f.rows[i].t, {fs:15.5, a:'start', c:i ? 'csv-th' : 'csv-tc'}) + T(204, y + 21, f.rows[i].cap, {a:'start', c:'csv-t'})); });
    return e5pOne(300, 0, s);
  };
  CSV_DRAW['e5-vent-alarms'] = function(f){
    return e5pFoot(e5pTwo(f, 168, [1, 1], function(x, i, d){
      var r = (i ? -155 : -25) * Math.PI / 180, h = i ? 'M64 100 H84 M108 86 Q128 82 128 104 V124' : 'M64 100 H112 Q128 100 128 116 V124';
      var s = I(d, L(h, 'e5p-line', 17) + L(h, 'e5p-wline', 11) + P('lungs', 128, 156, 1.15) + R(8, 66, 58, 98, 'e5p-deep', 8) + R(14, 164, 10, 10, 'e5p-deep', 2) + R(50, 164, 10, 10, 'e5p-deep', 2) + S('M15 100 A22 22 0 0 1 59 100 Z', 'e5p-white') + R(16, 116, 42, 6, 'e5p-white', 3) + R(16, 130, 28, 6, 'e5p-white', 3));
      s += I(d + 1, L('M37 98 L' + (37 + 17 * Math.cos(r)).toFixed(1) + ' ' + (98 + 17 * Math.sin(r)).toFixed(1), 'e5p-hline', 4) + D(37, 98, 4, 'e5p-amber') + P('bell', 37, 48, .42, {c:'e5p-amber'}));
      if (i) s += I(d + 2, A(88, 82, 76, 56, 'csv-hotfill', 7) + A(98, 82, 102, 53, 'csv-hotfill', 7) + T(116, 46, f.b.lab, {c:'csv-tc'}));
      else s += I(d + 2, S('M96 92 C100 90 112 90 114 95 C118 100 112 108 108 108 C100 110 92 108 92 102 C90 98 92 93 96 92 Z', 'e5p-amber') + A(110, 76, 74, 76, 'csv-hotfill', 7) + T(116, 58, f.a.lab, {c:'csv-tc'}));
      return G(at(x, 0), s);
    }), f.foot);
  };
  CSV_DRAW['e5-oxygen-devices'] = function(f){
    var M = 'M0 -9 C9 -9 11 3 17 13 C17 22 -17 22 -17 13 C-11 3 -9 -9 0 -9 Z', mask = L('M-31 -4 L-14 6 M31 -4 L14 6', 'e5p-wline', 3) + S(M, 'e5p-white') + L(M, 'e5p-line', 2.6), s = '', H = 164;
    var dev = [L('M-31 -6 L-13 9 H13 L31 -6 M-4 8 V3 M4 8 V3', 'e5p-wline', 3) + L('M-7 20 q7 5 14 0', 'e5p-wline', 2.4) + L('M-34 -2 C-38 24 -20 42 0 44 M34 -2 C38 24 20 42 0 44 V52', 'e5p-line', 2.6), mask + L('M0 20 V52', 'e5p-line', 5), L('M0 40 V54', 'e5p-line', 5) + S('M-6 20 H6 V28 H10 V42 H-10 V28 H-6 Z', 'e5p-gold') + L('M-6 20 H6 V28 H10 V42 H-10 V28 H-6 Z', 'e5p-line', 2.4) + mask, S('M-6 20 H6 V26 C16 28 16 52 10 54 H-10 C-16 52 -16 28 -6 26 Z', 'e5p-white') + L('M-6 20 H6 V26 C16 28 16 52 10 54 H-10 C-16 52 -16 28 -6 26 Z', 'e5p-line', 2.6) + mask];
    var drink = [L('M10 -38 L-2 -32 L6 34', 'e5p-line', 7) + L('M10 -38 L-2 -32 L6 34', 'e5p-wline', 2.4) + P('drop', 6, 45, .22),
      P('cup', 0, 6, 1), L('M-22 -20 H-28 V-26 H22 V26 Q22 32 16 32 H-16 Q-22 32 -22 26 Z', 'e5p-line') + S('M-20.5 -4 H20.5 V26 Q20.5 30.5 16 30.5 H-16 Q-20.5 30.5 -20.5 26 Z', 'e5p-teal') + L('M22 -14 H34 V16 H22', 'e5p-line', 4) + L('M-20 -15 H-8 M-20 6 H-10 M-20 17 H-10', 'e5p-mline', 2.4) + L('M-19 6 H-8 M-19 17 H-8', 'e5p-wline', 2.4) + L('M4 -4 H26', 'e5p-hline', 3.4),
      S('M-24 -34 H18 L24 40 H-30 Z', 'e5p-white') + S('M-25.5 -22 H19 L24 40 H-30 Z', 'e5p-teal') + L('M-34 -40 L-24 -34 H18 L24 40 H-30 L-24 -28', 'e5p-line', 3.4) + L('M19 -24 C40 -28 42 20 22 18', 'e5p-line', 5)];
    f.cells.forEach(function(p, i){
      var x = i % 2 ? 184 : 4, y = i > 1 ? H : 0, d = i * 2;
      s += T(x + 86, y + 18, p.t, {fs:16.5, c:'csv-th'}) + I(d, R(x, y + 28, 172, 104, 'e5p-bg', 16)) + I(d, D(0, 0, 31, 'e5p-teal') + D(-10, -12, 3, 'e5p-white') + D(10, -12, 3, 'e5p-white') + dev[i], at(x + 54, y + 66)) + I(d + 1, drink[i], at(x + 124, y + 78)) + T(x + 86, y + 151, p.cap, {fs:15.5, c:'csv-t'});
    });
    return {h:2 * H - 4, s:s};
  };
  CSV_DRAW['e5-hypertension'] = function(f){
    return e5pFoot(e5pTwo(f, 172, [0, 1], function(x, i, d){
      var r = (i ? -25 : -90) * Math.PI / 180, s = '';
      s += I(d, L('M86 88 V122', 'e5p-line', 6) + S('M52 84 A34 34 0 0 1 120 84 Z', 'e5p-white') + L('M52 84 A34 34 0 0 1 120 84 Z M60 74 L64 76 M86 57 V62 M112 74 L108 76')) + I(d + 1, L('M86 82 L' + (86 + 23 * Math.cos(r)).toFixed(1) + ' ' + (82 + 23 * Math.sin(r)).toFixed(1), i ? 'e5p-hline' : 'e5p-tline', 4.5) + D(86, 82, 5, i ? 'e5p-amber' : 'e5p-teal'));
      if (!i) s += I(d, R(0, 118, 172, 62, 'e5p-deep', 0) + R(0, 130, 172, 38, 'e5p-white', 0)) + I(d + 2, [16, 66, 116].map(function(q){ return A(q, 149, q + 38, 149, 'e5p-water', 9); }).join(''));
      else {
        s += I(d, R(0, 118, 172, 62, 'e5p-deep', 0) + S('M0 130 H172 V168 H150 V176 C146 200 108 200 104 176 V168 H0 Z', 'e5p-white') + L('M22 118 l5 6 l-5 4 M92 118 l-4 5 l5 5 M154 118 l5 5 l-5 6 M34 180 l-5 -6 l5 -4 M80 180 l4 -5 l-5 -5', 'e5p-wline', 2.4) + L('M104 169 V176 C108 200 146 200 150 176 V169', 'e5p-hline', 3.5));
        s += I(d + 2, [[4, 46], [66, 108], [144, 168]].map(function(q){ return A(q[0], 149, q[1], 149, 'e5p-water', 14); }).join('') + [[56, 146, 131], [56, 152, 167], [127, 146, 131], [127, 156, 190]].map(function(q){ return A(q[0], q[1], q[0], q[2], 'csv-hotfill', 8); }).join(''));
      }
      return G(at(x, 0), s);
    }), f.foot, 1);
  };
  CSV_DRAW['e5-pad-pvd'] = function(f){
    return e5pTwo(f, 206, [1, 1], function(x, i, d){
      var p = f[i ? 'b' : 'a'], LEG = i ? 'M34 34 H84 C98 80 98 120 90 170 C90 182 104 188 120 196 C130 200 130 218 118 220 H48 C38 220 38 206 38 192 C18 140 22 90 34 34 Z' : 'M40 34 H78 C84 80 80 130 78 176 C78 188 96 190 114 198 C124 202 124 218 112 220 H50 C42 220 42 208 44 194 C46 140 32 90 40 34 Z', s;
      s = I(d, S(LEG, 'e5p-white') + L(LEG, 'e5p-line', 3));
      if (!i) s += I(d + 1, L('M60 46 V84', 'e5p-line', 21) + L('M60 46 V84', 'e5p-sline e5p-teals', 16) + L('M60 90 V186', 'e5p-line', 21) + L('M60 90 V186', 'e5p-wline', 16) + L('M60 90 V178', 'e5p-tline', 3.4) + S('M50 78 C58 82 58 104 50 112 Z M70 78 C62 82 62 104 70 112 Z', 'e5p-gold') + L('M50 78 V112 M70 78 V112', 'e5p-line', 3) + S('M54 176 H66 L60 188 Z', 'e5p-teal')) + I(d + 2, P('drop', 108, 209, .24, {c:'e5p-amber'}) + D(108, 210, 6, 'e5p-amber') + e5pPoint(98, 84, p.v, 96, 92, 72, 95, {a:'start', c:'csv-tc'}) + e5pPoint(134, 180, p.s, 128, 184, 112, 205, {c:'csv-tc'}));
      else s += I(d + 1, S('M52 34 H66 V108 C84 128 84 182 74 196 H46 C32 182 34 128 52 108 Z', 'e5p-teal') + L('M59 102 V60', 'e5p-wline', 3) + L('M53 67 L59 59 L65 67', 'e5p-wline', 3) + [[50, 142], [66, 136], [58, 158], [70, 166], [48, 172], [60, 184]].map(function(q){ return D(q[0], q[1], 4, 'e5p-dim'); }).join('')) + I(d + 2, S('M62 174 C70 170 76 178 72 186 C68 192 58 190 58 182 C58 178 60 176 62 174 Z', 'e5p-amber') + L('M62 174 C70 170 76 178 72 186 C68 192 58 190 58 182 C58 178 60 176 62 174 Z', 'e5p-wline', 2) + e5pPoint(112, 104, p.v, 110, 112, 78, 140, {a:'start', c:'csv-tc'}) + e5pPoint(116, 158, p.s, 116, 168, 74, 180, {a:'start', c:'csv-tc'}));
      return G(at(x, 0), s);
    });
  };
  CSV_DRAW['e5-valves'] = function(f){
    var o = e5pTwo(f, 186, [1, 1], function(x, i, d){
      var s = I(d, R(0, 58, 172, 116, 'e5p-white', 0) + L('M2 58 H170 M2 174 H170', 'e5p-line', 5));
      var q = i ? [[20, 86], [30, 146], [50, 116], [122, 82], [146, 78], [150, 104], [126, 152], [150, 142], [148, 160]] : [[16, 76], [34, 82], [54, 76], [18, 98], [38, 104], [16, 120], [36, 126], [18, 142], [38, 148], [56, 152], [20, 162], [58, 96], [150, 84], [144, 152]];
      s += I(d + 1, q.map(function(p){ return D(p[0], p[1], 6, 'e5p-teal'); }).join(''));
      s += I(d, L(i ? 'M74 60 L104 116 L74 172' : 'M74 62 L128 72 M74 170 L128 160', 'e5p-ring')) + I(d + 1, L(i ? 'M74 60 L112 90 M74 172 L112 142' : 'M74 60 L98 107 M74 172 L98 125', 'e5p-hline', 9));
      s += I(d + 2, i ? A(140, 116, 66, 116, 'csv-hotfill', 13) : A(74, 116, 146, 116, 'e5p-water', 7));
      return G(at(x, 0), s + I(d, T(24, 199, f.way, {a:'start', c:'csv-tb'}) + A(90, 194, 148, 194, 'e5p-deep', 6)));
    }), y = o.h + 14;
    return {h:y + 14, s:o.s + L('M56 ' + y + ' H84', 'e5p-ring') + T(92, y + 5, f.dot, {a:'start', c:'csv-tm'})};
  };
})();

"use strict";
(function(){
  var I = e5pIn, S = e5pShape, D = e5pDot, T = e5pLab, A = e5pArrow, N = e5pLine, R = csvRect, P = e5pPart;
  function at(x, y){ return 'translate(' + x + ' ' + y + ')'; }
  function ring(x, y, r, c, w){ return N('M' + (x - r) + ' ' + y + ' a' + r + ' ' + r + ' 0 1 1 ' + 2 * r + ' 0 a' + r + ' ' + r + ' 0 1 1 ' + -2 * r + ' 0', c, w); }
  function range(n){ var a = []; for (var i = 0; i < n; i++) a.push(i); return a; }
  CSV_DRAW['e5-pacemakers'] = function(f){
    function beat(n){ return n ? 'l4 4 l6 -26 l8 32 l6 -10 ' : 'l3 4 l4 -28 l5 33 l3 -9 '; }
    return e5pFoot(e5pTwo(f, 194, [0, 1], function(x, i, d){
      var s = I(d, P('heart', x + 72, 108, 1.5) + N('M' + (x + 122) + ' 56 C' + (x + 84) + ' 34 ' + (x + 52) + ' 40 ' + (x + 51) + ' 74', 'e5p-line', 3.5) + N('M' + (x + 51) + ' 72 C' + (x + 50) + ' 96 ' + (x + 54) + ' 112 ' + (x + 64) + ' 122', 'e5p-wline', 3.5) + D(x + 64, 122, 4, 'e5p-white'));
      s += I(d, R(x + 116, 42, 44, 34, 'e5p-deep', 12) + D(x + 138, 59, 6, i ? 'e5p-gold' : 'e5p-white'));
      if (i) s += I(d + 2, S('M' + (x + 84) + ' 92 L' + (x + 71) + ' 114 H' + (x + 81) + ' L' + (x + 75) + ' 133 L' + (x + 95) + ' 107 H' + (x + 84) + ' L' + (x + 92) + ' 92 Z', 'e5p-gold'));
      s += R(x + 8, 160, 156, 58, 'e5p-white', 10);
      if (i) s += I(d + 2, [30, 98].map(function(q){ return N('M' + (x + q) + ' 178 V212', 'e5p-hline', 3.5); }).join('') + T(x + 64, 178, f.b.lab, {c:'csv-tc'}));
      return s + I(d + 1, N('M' + (x + 15) + ' 204 ' + (i ? 'h17 ' + beat(1) + 'h44 ' + beat(1) + 'h32' : 'h8 ' + beat(0) + 'h24 ' + beat(0) + 'h24 ' + beat(0) + 'h24 ' + beat(0) + 'h6'), 'e5p-tline', 3));
    }), f.foot);
  };
  CSV_DRAW['e5-aki-types'] = function(f){
    return e5pThree(f.cols, 186, [1, 1, 1], function(x, i, d){
      var c = x + 56, s = '', cone = 'M' + (c - 36) + ' 100 H' + (c + 36) + ' L' + (c + 14) + ' 142 H' + (c - 14) + ' Z';
      s += I(d, R(c - 32, 40, 64, 46, 'e5p-white', 6) + R(c - 32, i ? 50 : 77, 64, i ? 36 : 9, 'e5p-teal', 4) + N('M' + (c - 32) + ' 40 V82 Q' + (c - 32) + ' 86 ' + (c - 28) + ' 86 H' + (c + 28) + ' Q' + (c + 32) + ' 86 ' + (c + 32) + ' 82 V40', i ? 'e5p-line' : 'e5p-hline') + N('M' + c + ' 88 V98', i ? 'e5p-tline' : 'e5p-hline', i ? 6 : 2.5));
      s += I(d + 1, S(cone, i === 2 ? 'e5p-gold' : 'e5p-white') + (i === 0 ? S('M' + (c - 18) + ' 134 H' + (c + 18) + ' L' + (c + 14) + ' 142 H' + (c - 14) + ' Z', 'e5p-gold') : '') + (i === 1 ? S(cone, 'e5p-amber') + S('M' + (c - 6) + ' 98 L' + (c + 8) + ' 112 L' + (c - 5) + ' 122 L' + (c + 7) + ' 144 H' + (c + 14) + ' L' + (c + 16) + ' 126 L' + (c + 5) + ' 122 L' + (c + 18) + ' 111 L' + (c + 6) + ' 98 Z', 'e5p-hotbg') : N(cone, 'e5p-line')));
      s += I(d + 1, N('M' + (c - 5) + ' 144 V158 M' + (c + 5) + ' 144 V158', 'e5p-line', 2.6) + (i === 2 ? R(c - 11, 144, 22, 13, 'e5p-amber', 5) : N('M' + c + ' 147 V' + (i ? 152 : 160), 'csv-ln e5p-sline e5p-golds', 4)));
      s += I(d, S('M' + (c - 24) + ' 168 H' + (c + 24) + ' L' + (c + 28) + ' 208 H' + (c - 28) + ' Z', 'e5p-white') + (i === 2 ? '' : S('M' + (c - 27) + ' 200 H' + (c + 27) + ' L' + (c + 28) + ' 208 H' + (c - 28) + ' Z', 'e5p-gold')) + N('M' + (c - 24) + ' 168 H' + (c + 24) + ' L' + (c + 28) + ' 208 H' + (c - 28) + ' Z M' + (c + 25) + ' 176 H' + (c + 40) + ' V194 H' + (c + 27), 'e5p-line'));
      return s;
    });
  };
  CSV_DRAW['e5-ibd'] = function(f){
    var COLON = 'M34 156 V74 Q34 60 48 60 H124 Q138 60 138 74 V146 C138 172 122 164 108 164 C92 164 90 176 90 206', SM = 'M62 88 H106 a9 9 0 0 1 0 18 H68 a9 9 0 0 0 0 18 H106 a9 9 0 0 1 0 18 H42';
    return e5pTwo(f, 186, [1, 1], function(x, i, d){
      function tube(p, w){ return N(p, 'e5p-line', w + 5) + N(p, 'e5p-sline e5p-softs', w); }
      var s = tube(SM, 9) + tube(COLON, 17);
      if (i) s += [['e5p-ambers', 17], ['e5p-softs', 8]].map(function(q){ return N('M138 72 V146 C138 172 122 164 108 164 C92 164 90 176 90 206', 'e5p-sline ' + q[0], q[1]); }).join('');
      else s += ['M88 88 H98', 'M94 124 H102', 'M56 142 H66'].map(function(p){ return N(p, 'e5p-sline e5p-ambers', 16); }).join('') + ['M34 108 V118', 'M80 60 H92', 'M138 104 V118'].map(function(p){ return N(p, 'e5p-sline e5p-ambers', 24); }).join('');
      return I(d + 1, s, at(x, 0)) + (i ? I(d + 2, T(x + 45, 204, f.b.lab, {c:'csv-tc'})) : '');
    });
  };
  CSV_DRAW['e5-parkinsons'] = function(f){
    function gear(x, y, r, n, off){ return I(0, range(n).map(function(k){ return '<rect x="-5" y="' + -(r + 7) + '" width="10" height="12" rx="2" transform="rotate(' + (off + k * 360 / n) + ')" class="e5p-teal"/>'; }).join('') + D(0, 0, r, 'e5p-teal') + D(0, 0, r * .36, 'e5p-white'), at(x, y)); }
    return e5pTwo(f, 184, [0, 1], function(x, i, d){
      var top = i ? 146 : 60, s = I(d, R(x + 16, 46, 140, 122, 'e5p-white', 12) + R(x + 16, top, 140, 168 - top, 'e5p-gold', 10) + N('M' + (x + 16) + ' 44 V156 Q' + (x + 16) + ' 168 ' + (x + 28) + ' 168 H' + (x + 144) + ' Q' + (x + 156) + ' 168 ' + (x + 156) + ' 156 V44', 'e5p-line', 3.5));
      s += I(d + 1, gear(x + 66, 102, 25, 9, 0) + gear(x + 114, 92, 17, 7, 14)) + T(x + 86, 162, f.oil, {c:'e5p-onpus'});
      if (i) s += I(d + 2, N('M' + (x + 29) + ' 82 q-6 8 0 16 M' + (x + 24) + ' 108 q-0 8 6 14 M' + (x + 142) + ' 76 q7 8 1 17 M' + (x + 137) + ' 104 q3 5 -4 13', 'e5p-hline'));
      return s + I(d + 2, i ? N('M' + (x + 18) + ' 192 l7 -9 l6 17 l8 -18 l6 16 l8 -13 l7 12 l7 -17 l7 19 l8 -16 l6 13 l8 -15 l7 17 l7 -15 l8 14 l7 -14 l7 12 l8 -10 l8 7', 'e5p-hline') : N('M' + (x + 18) + ' 192 c17 -20 28 -20 45 0 s28 20 45 0 s28 -20 45 0', 'e5p-tline', 4));
    });
  };
  CSV_DRAW['e5-ms'] = function(f){
    var s = '', y = 0;
    [f.a, f.b].forEach(function(p, i){
      var c = y + 78, d = i * 4;
      s += csvText(180, y + 18, p.t, {fs:17, a:'middle', c:i ? 'csv-tc' : 'csv-th'}) + I(d, R(4, y + 28, 352, 110, i ? 'e5p-hotbg' : 'e5p-bg', 18));
      s += I(d, N([0, 60, 120, 180, 240, 300].map(function(a){ var r = a * Math.PI / 180; return 'M36 ' + c + ' L' + Math.round(36 + 25 * Math.cos(r)) + ' ' + Math.round(c + 25 * Math.sin(r)); }).join(' '), 'e5p-line', 5) + D(36, c, 17, 'e5p-deep') + N('M50 ' + c + ' H330 M330 ' + c + ' l12 -11 M330 ' + c + ' l12 11', 'e5p-line', 5));
      s += I(d + 1, range(5).map(function(k){
        var x = 66 + k * 53;
        if (i && (k === 1 || k === 3)) return '<rect x="' + (x + 1) + '" y="' + (c - 12) + '" width="45" height="24" rx="9" class="e5p-ring"/>' + S('M' + (x + 1) + ' ' + (c + 3) + ' l5 2 l3 -4 l5 5 l4 -2 l3 8 H' + (x + 10) + ' Q' + (x + 1) + ' ' + (c + 12) + ' ' + (x + 1) + ' ' + (c + 3) + ' Z M' + (x + 46) + ' ' + (c - 3) + ' l-5 -2 l-3 4 l-5 -5 l-4 2 l-3 -8 H' + (x + 37) + ' Q' + (x + 46) + ' ' + (c - 12) + ' ' + (x + 46) + ' ' + (c - 3) + ' Z', 'e5p-amber');
        return R(x, c - 13, 47, 26, 'e5p-teal', 10) + N('M' + (x + 8) + ' ' + c + ' H' + (x + 39), 'e5p-wline', 3);
      }).join(''));
      s += I(d + 2, i ? T(195, y + 50, f.gone, {c:'csv-tc'}) + N('M152 ' + (y + 55) + ' L145 ' + (c - 14) + ' M238 ' + (y + 55) + ' L245 ' + (c - 14), 'e5p-lead', 1.6) : T(195, y + 50, f.coat, {c:'csv-th'}) + N('M195 ' + (y + 55) + ' V' + (c - 14), 'e5p-lead', 1.6));
      s += I(d + 3, T(14, y + 125, f.sig, {a:'start'}) + (i ? A(66, y + 120, 132, y + 120, 'e5p-teal', 9) + A(142, y + 120, 184, y + 120, 'e5p-teal', 6) + A(194, y + 120, 218, y + 120, 'e5p-teal', 4) + P('cross', 236, y + 120, .3) : A(66, y + 120, 336, y + 120, 'e5p-teal', 9)));
      s += csvText(180, y + 159, p.cap, {fs:15.5, a:'middle', anim:true, d:d + 3});
      y += 178;
    });
    return {h:y - 8, s:s};
  };
  CSV_DRAW['e5-compartment'] = function(f){
    return e5pFoot(e5pTwo(f, 184, [0, 1], function(x, i, d){
      var c = x + 86, y = 106, s = I(d, D(c, y, 65, 'e5p-white'));
      s += I(d + 1, i ? D(c, y, 61, 'e5p-amber') : D(c, y, 50, 'e5p-teal'));
      s += I(d + 1, i ? '<ellipse cx="' + c + '" cy="' + y + '" rx="17" ry="3.5" class="e5p-cell"/>' : D(c, y, 19, 'e5p-cell') + [[-7, -4], [7, -5], [0, 8]].map(function(q){ return D(c + q[0], y + q[1], 5, 'e5p-oxy'); }).join(''));
      s += I(d, ring(c, y, 65, 'e5p-line', 6));
      if (i) s += I(d + 2, A(c, y - 48, c, y - 10, 'e5p-white', 9) + A(c, y + 48, c, y + 10, 'e5p-white', 9) + A(c - 52, y, c - 24, y, 'e5p-white', 9) + A(c + 52, y, c + 24, y, 'e5p-white', 9));
      return s + I(d + 2, N('M' + c + ' 174 V188', 'e5p-lead', 1.6) + T(c, 203, f.wrap, {c:'csv-th'}));
    }), f.foot);
  };
  CSV_DRAW['e5-gcs'] = function(f){
    var s = '';
    ['eye', 'bubble', 'hand'].forEach(function(p, i){
      var y = 38 + i * 48;
      s += I(i, P(p, 38, y, .66) + T(66, y + 6, f.rows[i], {fs:16, a:'start'}));
      s += I(i + 1, range(4 + i).map(function(k){ return R(146 + k * 33, y - 15, 30, 30, 'e5p-teal', 6) + T(161 + k * 33, y + 5, f.n[k], {c:'csv-tw'}); }).join(''));
    });
    s += N('M20 170 H340', 'e5p-mline', 1.2) + T(180, 195, f.tot, {fs:16.5, c:'csv-th'});
    s += I(5, range(13).map(function(k){ return R(17 + k * 25.2, 208, 23.6, 32, k < 6 ? 'e5p-amber' : 'e5p-teal', 5) + T(28.8 + k * 25.2, 229, f.n[k + 2], {c:'csv-tw'}); }).join(''));
    return e5pOne(294, 0, s + I(6, N('M18 247 V251 H165 V247', 'e5p-hline', 2) + T(92, 270, f.low, {c:'csv-tc'}) + T(342, 262, f.top, {a:'end', c:'csv-th'})));
  };
  CSV_DRAW['e5-meningitis'] = function(f){
    var B = 'M84 118 C74 72 110 46 150 46 C196 46 222 76 218 110 C215 134 198 140 183 138 V262 H169 V146 C140 152 94 150 84 118 Z';
    var s = I(0, S('M98 262 V232 C80 238 62 236 59 222 L57 206 C49 202 50 196 53 190 C41 187 35 182 41 172 L53 146 C42 62 98 18 156 20 C224 22 256 78 244 140 C238 170 216 188 214 220 V262 Z', 'e5p-white') + N('M98 262 V232 C80 238 62 236 59 222 L57 206 C49 202 50 196 53 190 C41 187 35 182 41 172 L53 146 C42 62 98 18 156 20 C224 22 256 78 244 140 C238 170 216 188 214 220 V262'));
    s += I(1, '<g>' + N(B, 'e5p-hline', 30) + N(B, 'e5p-sline e5p-golds', 26) + N(B, 'e5p-wline', 7) + S(B, 'e5p-teal') + '</g>');
    s += I(2, [[78, 84], [122, 44], [194, 56], [226, 118], [160, 184], [192, 232]].map(function(q){ return P('germ', q[0], q[1], .27, {c:'e5p-onpus'}); }).join(''));
    s += T(148, 104, f.brain, {fs:17, c:'csv-tw'});
    s += I(3, e5pPoint(270, 52, f.wrap, 266, 62, 219, 73, {a:'start', c:'csv-tc'}) + e5pPoint(270, 152, f.germ, 266, 147, 233, 124, {a:'start', c:'csv-tc'}) + e5pPoint(270, 208, f.cord, 266, 206, 178, 206, {a:'start'}));
    return e5pFoot({h:270, s:I(0, R(4, 4, 352, 258, 'e5p-hotbg', 18)) + s + R(148, 262, 56, 16, 'e5p-white', 0)}, f.foot);
  };
  CSV_DRAW['e5-delirium-dementia'] = function(f){
    return e5pTwo(f, 190, [1, 1], function(x, i, d){
      var c = x + 86, s = I(d, N('M' + (c + 24) + ' 60 L' + (c + 42) + ' 38', 'e5p-line') + R(c - 40, 56, 80, 46, i ? 'e5p-muted' : 'e5p-teal', 8) + D(c - 18, 79, 15, 'e5p-white') + D(c - 18, 79, 6, i ? 'e5p-muted' : 'e5p-teal') + N('M' + (c + 6) + ' 69 H' + (c + 32), 'e5p-wline', 4) + D(c + 12, 87, 5, 'e5p-white') + D(c + 27, 87, 5, 'e5p-white'));
      s += I(d + 1, i ? N('M' + (c + 2) + ' 56 l-3 12 l5 9 l-6 11 l4 14', 'e5p-hline', 3) : N('M' + (c + 50) + ' 48 l5 8 l5 -14 l5 14 l5 -9 M' + (c - 50) + ' 68 l-5 8 l-5 -14 l-5 14 l-5 -9', 'e5p-hline'));
      s += T(x + 14, 125, f.y, {a:'start', c:'csv-tm'}) + N('M' + (x + 16) + ' 132 V194 H' + (x + 158), 'e5p-mline', 2.4);
      s += I(d + 2, N(i ? 'M' + (x + 20) + ' 138 L' + (x + 154) + ' 186' : 'M' + (x + 20) + ' 138 H' + (x + 52) + ' L' + (x + 62) + ' 184 C' + (x + 74) + ' 190 ' + (x + 74) + ' 146 ' + (x + 86) + ' 146 S' + (x + 98) + ' 186 ' + (x + 110) + ' 186 S' + (x + 122) + ' 150 ' + (x + 132) + ' 150 S' + (x + 144) + ' 180 ' + (x + 154) + ' 184', 'e5p-hline', 4.5));
      return s + T(c, 212, f[i ? 'b' : 'a'].x);
    });
  };
  CSV_DRAW['e5-osteoporosis'] = function(f){
    return e5pTwo(f, 184, [0, 1], function(x, i, d){
      var c = x + 86, H = i ? [[-16, -46, 8], [10, -50, 9], [-4, -29, 7], [6, -12, 8], [-7, 4, 7], [7, 19, 7], [-5, 32, 7], [-17, 47, 8], [12, 44, 9]] : [[-22, -46, 3], [-12, -53, 3], [-9, -41, 3], [2, -49, 3], [13, -54, 3], [12, -42, 3], [23, -47, 3], [-7, -27, 3], [6, -20, 3], [-7, -10, 3], [6, -3, 3], [-7, 7, 3], [6, 14, 3], [-7, 24, 3], [6, 30, 3], [-22, 47, 3], [-11, 43, 3], [-12, 54, 3], [1, 47, 3], [12, 41, 3], [13, 53, 3], [23, 46, 3]];
      var s = I(d, [[-15, -46], [15, -46], [-15, 46], [15, 46]].map(function(q){ return D(q[0], q[1], 19, 'e5p-teal'); }).join('') + R(-17, -48, 34, 96, 'e5p-teal', 0) + H.map(function(h){ return D(h[0], h[1], h[2], 'e5p-white'); }).join(''), at(c, 120));
      return s + I(d + 1, A(x + 12, 124, x + (i ? 40 : 54), 124, 'e5p-teal', i ? 7 : 12) + T(x + (i ? 26 : 32), i ? 106 : 100, f.in, {c:'csv-th'})) + I(d + 2, A(c + 24, 124, c + (i ? 80 : 66), 124, i ? 'e5p-amber' : 'e5p-teal', i ? 21 : 12) + T(c + (i ? 53 : 45), i ? 90 : 100, f.out, {c:i ? 'csv-tc' : 'csv-th'}));
    });
  };
  CSV_DRAW['e5-ra-oa'] = function(f){
    return e5pFoot(e5pThree(f.cols, 164, [0, 1, 1], function(x, i, d){
      function half(up){
        var s = S('M-12 -70 V-42 C-12 -30 -31 -30 -31 -15 C-31 -5 -20 -4 0 -4 C20 -4 31 -5 31 -15 C31 -30 12 -30 12 -42 V-70 Z', 'e5p-white') + N('M-12 -70 V-42 C-12 -30 -31 -30 -31 -15 C-31 -5 -20 -4 0 -4 C20 -4 31 -5 31 -15 C31 -30 12 -30 12 -42 V-70');
        s += i === 1 ? N('M-26 -7 C-22 -4 -18 -4 -15 -4', 'e5p-sline e5p-teals', 6) + S('M29 -22 L43 -13 L29 -8 Z M-29 -22 L-41 -14 L-29 -11 Z', 'e5p-amber') : N(i ? 'M-13 -4 H-4 M5 -4 H13' : 'M-28 -9 C-24 -4 -14 -4 0 -4 C14 -4 24 -4 28 -9', 'e5p-sline e5p-teals', i ? 6 : 9);
        return I(d, s, 'translate(' + (x + 56) + ' ' + (112 + (up ? -1 : 1) * [8, -2, 8][i]) + ')' + (up ? '' : ' scale(1 -1)'));
      }
      var s = half(1) + half(0);
      if (i === 1) s += I(d + 1, N('M-12 0 l5 -4 l5 7 l6 -7 l5 7 l6 -7 l5 6 l6 -4', 'e5p-hline', 3.5), at(x + 56, 112));
      else s += I(d + 1, i ? S('M-32 -30 C-54 -24 -54 24 -32 30 C-26 20 -30 12 -14 5 C-9 2 -9 -2 -14 -5 C-30 -12 -26 -20 -32 -30 Z M32 -30 C54 -24 54 24 32 30 C26 20 30 12 14 5 C9 2 9 -2 14 -5 C30 -12 26 -20 32 -30 Z', 'e5p-amber') : N('M-32 -29 C-43 -14 -43 14 -32 29 M32 -29 C43 -14 43 14 32 29', 'e5p-tline', 3.5), at(x + 56, 112));
      return s;
    }), f.foot);
  };
  CSV_DRAW['e5-type1-type2'] = function(f){
    var out = e5pTwo(f, 192, [1, 1], function(x, i, d){
      var c = x + 86, CORD = 'M' + c + ' 180 V190 Q' + c + ' 206 ' + (c + 18) + ' 206 H' + (c + 80);
      var s = I(d, R(c - 33, 40, 66, 104, 'e5p-teal', 11) + R(c - 26, 50, 52, 78, 'e5p-white', 5) + R(c - 11, 72, 22, 38, 'e5p-white', 4) + R(c - 5, 66, 10, 7, 'e5p-deep', 2) + '<rect x="' + (c - 11) + '" y="72" width="22" height="38" rx="4" class="e5p-line"/>' + R(c - 7, 100, 14, 6, 'e5p-amber', 1) + R(c - 9, 134, 18, 10, 'e5p-hotbg', 2));
      if (i) s += I(d + 1, N(CORD, 'e5p-line', 5) + R(c - 6, 153, 12, 12, 'e5p-deep', 1) + R(c - 12, 163, 24, 20, 'e5p-teal', 5)) + I(d + 2, S('M' + (c - 11) + ' 133 q4 -5 9 -1 q6 -5 12 1 q4 6 0 13 q-6 5 -11 1 q-8 3 -11 -3 Z', 'e5p-amber'));
      else s += I(d + 1, '<path d="' + CORD + '" class="e5p-ring"/><rect x="' + (c - 6) + '" y="152" width="12" height="11" class="e5p-ring"/><rect x="' + (c - 12) + '" y="163" width="24" height="19" rx="5" class="e5p-ring"/>');
      return s + I(d + 2, [[18, 54], [38, 70], [16, 88], [36, 104], [18, 122], [40, 138], [20, 156], [42, 172], [18, 190], [154, 58], [134, 74], [156, 92], [135, 108], [154, 126], [132, 142], [155, 158], [134, 174]].map(function(q){ return D(x + q[0], q[1], 6, 'e5p-gold'); }).join(''));
    });
    var y = out.h + 14;
    return {h:y + 14, s:out.s + D(88, y, 6, 'e5p-gold') + T(102, y + 5, f.dot, {a:'start'})};
  };
  CSV_DRAW['e5-hypoglycemia'] = function(f){
    var s = T(180, 34, f.top, {fs:16, c:'csv-th'});
    s += I(1, R(40, 88, 44, 42, 'e5p-white', 0) + S('M38 94 H86 L82 134 H42 Z', 'e5p-gold') + S('M32 54 H92 L88 94 H36 Z', 'e5p-white') + N('M32 54 H92 L83 134 H41 Z M70 90 L79 47 L89 44', 'e5p-line', 3.5));
    s += I(3, D(180, 94, 40, 'e5p-white') + S('M180 94 V58 A36 36 0 0 1 216 94 Z', 'e5p-gold') + ring(180, 94, 40, 'e5p-line', 4) + N('M180 62 V94 H208', 'e5p-line', 4) + D(180, 94, 4, 'e5p-deep') + N('M180 128 V131 M143 94 H146', 'e5p-line', 3));
    s += I(5, P('gauge', 298, 98, 1.35));
    s += A(100, 94, 132, 94, 'e5p-teal', 9) + A(226, 94, 256, 94, 'e5p-teal', 9);
    f.st.forEach(function(t, i){ s += T([62, 180, 298][i], 160, t, {}); });
    s += I(6, N('M298 190 V198 Q298 214 282 214 H78 Q62 214 62 204', 'e5p-hline', 6) + A(62, 208, 62, 186, 'e5p-amber', 6) + R(108, 203, 144, 24, 'e5p-bg', 0) + T(180, 220, f.loop, {c:'csv-tc'}));
    return e5pFoot(e5pOne(232, 0, s), f.foot, 1);
  };
  CSV_DRAW['e5-gallbladder'] = function(f){
    var DUCT = 'M178 84 C180 110 186 130 188 154 V232 M152 142 C164 138 176 146 187 156', GUT = 'M172 240 H336';
    var s = I(0, N(DUCT, 'e5p-line', 15) + N(GUT, 'e5p-line', 29) + N(DUCT, 'e5p-wline', 9.5) + N(GUT, 'e5p-wline', 23.5) + N('M188 200 V234', 'e5p-wline', 9.5));
    s += I(0, S('M20 92 C16 46 48 22 104 20 C170 18 236 26 262 44 C254 70 206 82 170 94 C128 110 92 138 56 136 C32 134 22 116 20 92 Z', 'e5p-teal') + T(104, 74, f.liver, {fs:17, c:'csv-tw'}));
    s += I(1, S('M147 136 C160 144 152 156 154 172 C156 202 140 222 122 220 C100 218 98 190 112 170 C124 154 130 142 147 136 Z', 'e5p-gold') + N('M147 136 C160 144 152 156 154 172 C156 202 140 222 122 220 C100 218 98 190 112 170 C124 154 130 142 147 136 Z'));
    s += I(2, S('M138 134 L149 130 L160 137 L160 149 L149 156 L138 149 Z', 'e5p-stone'));
    s += I(3, A(82, 188, 104, 188, 'csv-hotfill', 8) + A(178, 188, 155, 188, 'csv-hotfill', 8).replace('178', '177') + e5pPoint(16, 156, f.stone, 104, 151, 134, 145, {a:'start', c:'csv-tc'}) + T(16, 228, f.gb, {a:'start', c:'csv-tc'}));
    s += I(4, csvText(218, 106, f.pain.split('\n'), {fs:15, lh:18}) + e5pPoint(226, 190, f.bile, 222, 185, 193, 185, {a:'start'}) + T(270, 245, f.gut));
    return e5pOne(260, 0, s);
  };
  CSV_DRAW['e5-tb'] = function(f){
    return e5pFoot(e5pTwo(f, 184, [0, 1], function(x, i, d){
      var c = x + 86, OPEN = 'M' + (c - 36) + ' 198 V126 Q' + (c - 36) + ' 100 ' + c + ' 100 Q' + (c + 36) + ' 100 ' + (c + 36) + ' 126 V198 Z';
      var s = I(d, R(c - 54, 76, 108, 122, 'e5p-teal', 4) + R(c - 62, 68, 124, 14, 'e5p-deep', 4) + S(OPEN, 'e5p-white') + R(c - 62, 198, 124, 8, 'e5p-deep', 3));
      s += I(d + 1, i ? P('fire', c, 156, 1.25, {c:'e5p-amber'}) : '') + I(d + 1, R(c - 26, 186, 52, 11, 'e5p-deep', 5) + (i ? '' : [[-18, 182, 6], [-5, 179, 7], [9, 181, 6], [20, 184, 5]].map(function(q){ return D(c + q[0], q[1], q[2], 'e5p-amber'); }).join('')));
      if (!i) s += I(d + 2, N('M' + (c - 22) + ' 106 V197 M' + (c - 8) + ' 102 V197 M' + (c + 8) + ' 102 V197 M' + (c + 22) + ' 106 V197 M' + (c - 35) + ' 120 H' + (c + 35) + ' M' + (c - 35) + ' 138 H' + (c + 35) + ' M' + (c - 35) + ' 156 H' + (c + 35) + ' M' + (c - 35) + ' 174 H' + (c + 35), 'e5p-line', 2) + N(OPEN, 'e5p-line', 5));
      else s += I(d + 2, A(c - 20, 62, c - 32, 42, 'e5p-amber', 6) + A(c, 60, c, 38, 'e5p-amber', 6) + A(c + 20, 62, c + 32, 42, 'e5p-amber', 6) + [[-74, 96, 4], [-68, 120, 3], [-76, 142, 4], [-66, 58, 4], [-50, 44, 4], [-78, 72, 3], [50, 46, 3], [66, 56, 4], [77, 80, 4], [68, 104, 3], [75, 128, 4], [67, 150, 3]].map(function(q){ return D(c + q[0], q[1], q[2], 'e5p-amber'); }).join(''));
      return s;
    }), f.foot);
  };
  CSV_DRAW['e5-pulse-ox'] = function(f){
    function co(x, y, r){ return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="e5p-stone"/>'; }
    var out = e5pTwo(f, 180, [0, 1], function(x, i, d){
      var c = x + 86, s = I(d, R(x + 10, 62, 120, 28, 'e5p-soft', 14) + N('M' + (x + 12) + ' 62 H' + (x + 80) + ' M' + (x + 12) + ' 90 H' + (x + 80)) + R(x + 56, 42, 104, 26, 'e5p-deep', 9) + R(x + 56, 84, 104, 18, 'e5p-deep', 9) + R(x + 128, 48, 32, 50, 'e5p-deep', 9) + R(x + 74, 48, 72, 32, 'e5p-white', 6) + '<rect x="' + (x + 74) + '" y="48" width="72" height="32" rx="6" class="e5p-line"/>' + T(x + 110, 71, f.num, {fs:20, c:'csv-th'}));
      s += I(d + 1, D(c, 158, 42, 'e5p-kidney'));
      return s + I(d + 2, [[-16, -16], [16, -16], [-16, 16], [16, 16]].map(function(q){ return i ? co(c + q[0], 158 + q[1], 11) : D(c + q[0], 158 + q[1], 10, 'e5p-oxy'); }).join(''));
    });
    var y = out.h + 12;
    return e5pFoot({h:y + 10, s:out.s + D(66, y, 7, 'e5p-oxy') + T(80, y + 5, f.o, {a:'start', c:'csv-tm'}) + co(166, y, 8) + T(180, y + 5, f.co, {a:'start', c:'csv-tm'})}, f.foot);
  };
  CSV_DRAW['e5-uti-bph'] = function(f){
    return e5pTwo(f, 194, [1, 1], function(x, i, d){
      var c = x + 86, BL = i ? 'M-9 88 C-26 84 -58 66 -58 38 C-58 4 -34 2 0 2 C34 2 58 4 58 38 C58 66 26 84 9 88 Z' : 'M-11 88 C-22 80 -48 66 -48 42 C-48 18 -28 14 0 14 C28 14 48 18 48 42 C48 66 22 80 11 88 Z', s = '';
      s += I(d, S(BL, i ? 'e5p-gold' : 'e5p-white') + (i ? '' : S('M-11 88 C-22 80 -48 66 -48 42 V40 H48 V42 C48 66 22 80 11 88 Z', 'e5p-gold')) + N(BL), at(c, 36));
      s += T(c, 92, f.bl, {c:'e5p-onpus'});
      if (i) s += I(d + 1, R(c - 9, 122, 18, 94, 'e5p-white', 0) + N('M' + (c - 9) + ' 124 V216 M' + (c + 9) + ' 124 V216') + S('M0 0 C-10 -5 -44 -6 -44 20 C-44 46 -10 45 0 40 C10 45 44 46 44 20 C44 -6 10 -5 0 0 Z', 'e5p-amber').replace('<path', '<path transform="' + at(c, 130) + '"') + N('M' + (c - 9) + ' 126 C' + (c - 9) + ' 136 ' + (c - 1.5) + ' 140 ' + (c - 1.5) + ' 150 S' + (c - 9) + ' 164 ' + (c - 9) + ' 176 M' + (c + 9) + ' 126 C' + (c + 9) + ' 136 ' + (c + 1.5) + ' 140 ' + (c + 1.5) + ' 150 S' + (c + 9) + ' 164 ' + (c + 9) + ' 176', 'e5p-wline', 2.4) + P('drop', c, 204, .2, {c:'e5p-gold'})) + T(c + 22, 194, f.b.lab, {a:'start', c:'csv-tc'}) + N('M' + (c + 40) + ' 180 L' + (c + 32) + ' 170', 'e5p-lead', 1.6);
      else s += I(d + 1, R(c - 11, 121, 22, 58, 'e5p-white', 0) + N('M' + (c - 11) + ' 124 V180 M' + (c + 11) + ' 124 V180')) + I(d + 2, P('bacteria', c, 136, .3, {rot:-50}) + P('bacteria', c + 1, 155, .3, {rot:-75}) + P('bacteria', c - 1, 174, .3, {rot:-50}) + P('bacteria', c + 3, 196, .3, {rot:-60}) + P('bacteria', c - 14, 206, .3) + P('bacteria', c + 20, 210, .3) + A(c - 28, 182, c - 28, 132, 'e5p-amber', 8)) + T(c + 22, 162, f.a.lab, {a:'start', c:'csv-tc'});
      return s;
    });
  };
  CSV_DRAW['e5-eye-ear'] = function(f){
    return e5pFoot(e5pThree(f.cols, 128, [1, 1, 1], function(x, i, d){
      var s = N('M37 7 L56 13', 'e5p-line', i === 1 ? 5 : 13) + (i === 1 ? N('M37 7 L56 13', 'e5p-hline', 5) : '') + D(-34, 0, 17, 'e5p-white') + ring(-34, 0, 17, 'e5p-line', 2.6) + D(0, 0, 40, 'e5p-white') + ring(0, 0, 40, 'e5p-line');
      s += N('M-32 -23 L-27 -15 M-32 23 L-27 15', 'e5p-line', 4) + '<ellipse cx="-25" cy="0" rx="8" ry="15" class="' + (i ? 'e5p-cell' : 'e5p-amber') + '"/>';
      s += i === 2 ? N('M-4 34 C12 34 26 24 32 8', 'e5p-tline', 5) + N('M32 6 C26 4 18 8 12 0 C6 -8 12 -16 4 -22 C0 -26 -4 -27 -8 -33', 'e5p-hline', 5) : N('M-4 -34 C22 -32 34 -14 34 0 C34 14 22 32 -4 34', 'e5p-tline', 5);
      if (i === 1) s += A(8, -8, 8, -29, 'e5p-amber', 6) + A(8, 8, 8, 29, 'e5p-amber', 6) + A(12, 1, 32, 4, 'e5p-amber', 6);
      return I(d, s, at(x + 50, 94) + ' scale(.92)');
    }), f.foot, 1);
  };
  CSV_DRAW['e5-lab-values'] = function(f){
    function arc(cx, cy, r, a, b, c, w){ function p(t){ t = t * Math.PI / 180; return (cx - r * Math.cos(t)).toFixed(1) + ' ' + (cy - r * Math.sin(t)).toFixed(1); } return '<path d="M' + p(a) + ' A' + r + ' ' + r + ' 0 0 1 ' + p(b) + '" class="' + c + '" style="stroke-width:' + w + ';stroke-linecap:butt"/>'; }
    function dial(cx, cy, r, w, n){ var t = n * Math.PI / 180, q = r - w * .2; return I(1, S('M' + (cx - r - w / 2 - 5) + ' ' + (cy + 8) + ' V' + cy + ' A' + (r + w / 2 + 5) + ' ' + (r + w / 2 + 5) + ' 0 0 1 ' + (cx + r + w / 2 + 5) + ' ' + cy + ' V' + (cy + 8) + ' Z', 'e5p-white') + arc(cx, cy, r, 0, 56, 'e5p-hline', w) + arc(cx, cy, r, 60, 120, 'e5p-tline', w) + arc(cx, cy, r, 124, 180, 'e5p-hline', w)) + I(3, N('M' + cx + ' ' + cy + ' L' + (cx - q * Math.cos(t)).toFixed(1) + ' ' + (cy - q * Math.sin(t)).toFixed(1), 'e5p-lead', w * .28) + D(cx, cy, w * .4, 'e5p-ink')); }
    var s = dial(180, 150, 70, 20, 150) + dial(48, 150, 24, 10, 84) + dial(312, 150, 24, 10, 96);
    s += T(180, 36, f.norm, {fs:16, c:'csv-th'}) + T(84, 78, f.lo, {c:'csv-tc'}) + T(276, 78, f.hi, {c:'csv-tc'}) + I(4, P('warn', 316, 78, .6));
    return e5pFoot(e5pOne(190, 0, s + T(180, 184, f.k, {fs:17}) + T(48, 180, f.l) + T(312, 180, f.r)), f.foot);
  };
  CSV_DRAW['e5-surgery'] = function(f){
    function plane(x, y, r){ return I(1, S('M-34 -3 L-40 -19 H-31 L-21 -7 H20 C32 -7 38 -1 38 2 C38 6 32 8 22 8 H-24 C-30 8 -34 4 -34 -3 Z', 'e5p-teal') + S('M-6 2 H9 L-9 20 H-18 Z', 'e5p-deep') + [-10, 0, 10].map(function(q){ return D(q, -2, 2.2, 'e5p-white'); }).join('') + S('M23 -4 H29 L33 0 H23 Z', 'e5p-white'), at(x, y) + ' rotate(' + r + ')'); }
    var s = N('M12 128 H238', 'e5p-line', 5) + N('M250 128 H348', 'e5p-tline', 5) + '<path d="M106 50 C130 26 158 26 176 44" class="e5p-ring"/>' + P('chart', 34, 98, .72) + plane(86, 76, -24) + plane(196, 72, 18) + N('M22 142 H38 M54 142 H70 M86 142 H102 M118 142 H134 M150 142 H166 M182 142 H198 M214 142 H230', 'e5p-mline', 3);
    s += I(3, D(300, 58, 10, 'e5p-teal') + N('M299 76 L297 98', 'e5p-sline e5p-teals', 14) + N('M298 78 L312 92 L320 88 M297 78 L284 90 L280 100', 'e5p-sline e5p-teals', 6) + N('M298 100 L310 112 L313 123 H319 M296 100 L290 114 L279 122 L283 125', 'e5p-sline e5p-teals', 7) + A(326, 74, 346, 74, 'e5p-deep', 6));
    var low = 0; s = e5pOne(150, 0, s).s;
    f.cols.forEach(function(p, i){ var c = [62, 180, 298][i], l = tfFit(p.cap, 116, 15); s += csvText(c, 178, p.t, {fs:16, a:'middle', c:'csv-th'}) + csvText(c, 199, l, {fs:15, a:'middle', lh:18, anim:true, d:i * 2 + 1}); low = Math.max(low, 199 + l.length * 18); });
    return {h:low - 8, s:s};
  };
  CSV_DRAW['e5-hiatal-hernia'] = function(f){
    return e5pTwo(f, 186, [0, 1], function(x, i, d){
      var c = x + 100, s = '';
      s += I(d, S(i ? 'M-14 32 V56 C-38 60 -42 92 -19 106 C-14 124 -8 150 -16 164 C-22 174 -36 170 -48 172 V190 C-30 190 -20 202 4 202 C40 202 56 180 54 156 C52 134 28 128 15 106 C36 92 30 60 2 56 V32 Z' : 'M-14 32 V122 C-14 140 -6 150 -14 164 C-20 174 -36 170 -48 172 V190 C-30 190 -20 202 4 202 C42 202 60 176 58 148 C56 124 34 114 20 121 C10 125 2 126 2 116 V32 Z', 'e5p-teal') + (i ? S('M-14 56 C-38 60 -42 92 -19 106 H15 C36 92 30 60 2 56 Z', 'e5p-amber') : ''), at(c, 0));
      s += I(d + 1, N(i ? 'M-92 118 Q-60 104 -24 106 M20 106 Q44 104 64 112' : 'M-92 118 Q-60 104 -20 106 M8 106 Q36 102 64 112', 'e5p-line', 7), at(c, 0));
      s += i ? I(d + 2, A(c - 6, 92, c - 6, 38, 'e5p-white', 7) + T(c - 24, 50, f.b.lab, {a:'end', c:'csv-tc'})) : T(x + 8, 96, f.a.lab, {a:'start'});
      return s;
    });
  };
  CSV_DRAW['e5-raynaud-buerger'] = function(f){
    return e5pFoot(e5pTwo(f, 170, [1, 1], function(x, i, d){
      var c = x + 86, s = '', E = 'M' + (x + 2) + ' 134 H' + (c - 40) + ' C' + (c - 18) + ' 134 ' + (c - 16) + ' 166 ' + c + ' 166 S' + (c + 18) + ' 134 ' + (c + 40) + ' 134 H' + (x + 170), F = 'M' + (x + 2) + ' 174 H' + (x + 170);
      if (i) {
        s += I(d, R(x + 2, 132, 168, 44, 'e5p-white', 0) + R(x + 2, 132, 62, 44, 'e5p-teal', 0) + S('M' + (x + 2) + ' 132 H' + (x + 170) + ' V139 C' + (x + 150) + ' 139 ' + (x + 140) + ' 147 ' + (c + 20) + ' 147 H' + (c - 24) + ' C' + (x + 40) + ' 147 ' + (x + 30) + ' 139 ' + (x + 2) + ' 139 Z M' + (x + 2) + ' 176 H' + (x + 170) + ' V169 C' + (x + 150) + ' 169 ' + (x + 140) + ' 161 ' + (c + 20) + ' 161 H' + (c - 24) + ' C' + (x + 40) + ' 161 ' + (x + 30) + ' 169 ' + (x + 2) + ' 169 Z', 'e5p-amber'));
        s += I(d + 1, [[-20, 154, 9], [-6, 152, 9], [8, 156, 9], [21, 153, 8]].map(function(q){ return '<circle cx="' + (c + q[0]) + '" cy="' + q[1] + '" r="' + q[2] + '" class="e5p-stone"/>'; }).join('')) + N('M' + (x + 2) + ' 130 H' + (x + 170) + ' M' + (x + 2) + ' 178 H' + (x + 170), 'e5p-line', 4);
        s += I(d + 2, R(c - 42, 90, 24, 13, 'e5p-gold', 3) + R(c - 20, 90, 54, 13, 'e5p-white', 2) + '<rect x="' + (c - 42) + '" y="90" width="78" height="13" rx="3" class="e5p-line" style="stroke-width:2"/>' + R(c + 32, 90, 8, 13, 'e5p-amber', 2) + N('M' + (c + 42) + ' 82 C' + (c + 34) + ' 72 ' + (c + 52) + ' 66 ' + (c + 43) + ' 54 C' + (c + 38) + ' 46 ' + (c + 46) + ' 42 ' + (c + 44) + ' 38', 'e5p-mline', 4));
      } else {
        s += I(d, S(E + ' V174 H' + (x + 2) + ' Z', 'e5p-white') + S('M' + (x + 2) + ' 134 H' + (c - 40) + ' C' + (c - 18) + ' 134 ' + (c - 16) + ' 166 ' + c + ' 166 V174 H' + (x + 2) + ' Z', 'e5p-teal') + N(E + ' ' + F, 'e5p-line', 4));
        s += I(d + 1, S('M-13 -126 H15 V-26 C22 -18 44 -16 46 0 C46 7 42 9 34 9 H-10 C-18 9 -18 2 -16 -8 C-14 -20 -13 -40 -13 -126 Z', 'e5p-amber').replace('<path', '<path transform="' + at(c - 10, 154) + ' scale(.94)"'));
      }
      return s + N('M' + (x + 12) + ' 146 l8 8 l-8 8 M' + (x + 24) + ' 146 l8 8 l-8 8', 'e5p-wline', 3.5);
    }), f.foot);
  };
  CSV_DRAW['e5-als'] = function(f){
    var s = I(0, P('brain', 106, 46, 1.15) + R(28, 84, 156, 10, 'e5p-deep', 5));
    s += I(1, N('M106 94 V126 M38 94 V176 M74 94 L78 246', 'e5p-tline', 2.6));
    s += I(2, N('M174 94 C176 108 168 116 174 126 M172 182 C164 172 176 164 168 154 M138 94 C134 108 142 114 137 124 M132 244 C140 230 128 222 137 210', 'e5p-hline', 3));
    s += I(1, D(106, 140, 15, 'e5p-teal') + R(90, 158, 32, 48, 'e5p-teal', 9) + N('M92 166 L62 172 L40 184 M98 206 L90 230 L80 252 H70', 'e5p-sline e5p-teals', 12) + D(38, 184, 8, 'e5p-teal'));
    s += I(2, N('M121 166 L146 176 L170 190 M114 206 L122 230 L130 252 H138', 'e5p-sline e5p-ambers', 5) + D(172, 191, 5.5, 'e5p-amber'));
    s += I(3, e5pPoint(222, 46, f.brain, 218, 46, 144, 46, {a:'start', c:'csv-th'}) + e5pPoint(222, 120, f.nerve, 218, 122, 180, 122, {a:'start', c:'csv-tc'}) + e5pPoint(222, 196, f.muscle, 218, 197, 184, 193, {a:'start', c:'csv-tc'}));
    return e5pFoot(e5pOne(266, 0, s), f.foot);
  };
  CSV_DRAW['e5-contrast-dye'] = function(f){
    var V = 'M0 58 V18 C0 4 -22 2 -24 -22 V-46 M0 18 C0 0 20 -4 22 -26 V-46 M-23 -14 C-34 -20 -36 -28 -36 -40 M-13 4 C-6 -8 -6 -20 -7 -42 M17 -8 C8 -18 9 -28 8 -42 M21 -16 C32 -20 36 -28 36 -38 M0 34 C-12 28 -26 28 -34 14 M0 40 C14 34 26 32 34 18';
    return e5pFoot(e5pThree(f.cols, 148, [0, 0, 0], function(x, i, d){
      var c = x + 56;
      if (i < 2) return I(d, R(c - 46, 40, 92, 128, 'e5p-white', 8) + '<rect x="' + (c - 46) + '" y="40" width="92" height="128" rx="8" class="e5p-line"/>') + I(d + 1, i ? N(V, 'e5p-line', 9) + N(V, 'e5p-sline e5p-golds', 6) : N(V, 'e5p-sline e5p-softs', 3), at(c, 104)) + (i ? I(d + 2, S('M-6 0 L6 0 L4 -10 H-4 Z', 'e5p-gold') + R(-8, -20, 16, 11, 'e5p-deep', 2) + R(-10, -56, 20, 38, 'e5p-teal', 4), at(c + 10, 160) + ' rotate(40)') : '');
      return I(d, P('kidney', c - 26, 82, 1.05) + P('kidney', c + 26, 82, 1.05, {flip:true})) + I(d + 1, N('M' + (c - 14) + ' 86 C' + (c - 4) + ' 92 ' + (c - 6) + ' 116 ' + (c - 5) + ' 128 M' + (c + 14) + ' 86 C' + (c + 4) + ' 92 ' + (c + 6) + ' 116 ' + (c + 5) + ' 128', 'e5p-sline e5p-golds', 5) + P('drop', c, 146, .34, {c:'e5p-gold'}) + P('drop', c - 14, 160, .26, {c:'e5p-gold'}) + P('drop', c + 14, 160, .26, {c:'e5p-gold'}));
    }), f.foot);
  };
  CSV_DRAW['e5-anaphylaxis'] = function(f){
    return e5pFoot(e5pTwo(f, 206, [1, 0], function(x, i, d){
      var c = x + 86, h = i ? 22 : 46, y = 86, s = T(c, 50, f.v, {}) + T(c, 144, f.w, {});
      s += I(d, R(x + 2, y - h / 2, 168, h, 'e5p-kidney', 0) + (i ? R(x + 2, y - 15, 168, 7, 'e5p-deep', 0) + R(x + 2, y + 8, 168, 7, 'e5p-deep', 0) : '<path d="M' + (x + 2) + ' ' + (y - h / 2) + ' H' + (x + 170) + ' M' + (x + 2) + ' ' + (y + h / 2) + ' H' + (x + 170) + '" class="e5p-hline" style="stroke-width:4;stroke-dasharray:24 12;stroke-linecap:butt"/>') + N('M' + (c - 6) + ' ' + (y - 7) + ' l8 7 l-8 7', 'e5p-wline', 3));
      if (!i) s += I(d + 1, [30, 66, 102, 138].map(function(q){ return P('drop', x + q, 120, .28, {c:'e5p-amber'}); }).join(''));
      s += I(d + 2, D(c, 190, 37, i ? 'e5p-teal' : 'e5p-amber') + (i ? D(c, 190, 26, 'e5p-white') : S('M-9 -4 C-4 -9 4 -8 9 -3 C12 3 5 9 -2 8 C-10 8 -13 2 -9 -4 Z', 'e5p-white').replace('<path', '<path transform="' + at(c, 190) + '"')));
      if (i) s += I(d + 3, [0, 90, 180, 270].map(function(a){ return '<g transform="' + at(c, 190) + ' rotate(' + a + ')">' + A(5, 0, 23, 0, 'e5p-teal', 6) + '</g>'; }).join(''));
      else s += I(d + 3, [0, 90, 180, 270].map(function(a){ return '<g transform="' + at(c, 190) + ' rotate(' + a + ')">' + A(33, 0, 15, 0, 'e5p-white', 5) + '</g>'; }).join(''));
      return s;
    }), f.foot);
  };
  CSV_DRAW['e5-autonomic-dysreflexia'] = function(f){
    var s = I(0, S('M106 14 L204 74 H8 Z', 'e5p-deep') + R(20, 74, 172, 190, 'e5p-white', 0) + N('M20 76 V264 H192 V76', 'e5p-line', 5) + R(18, 160, 176, 10, 'e5p-deep', 0));
    s += I(1, P('brain', 84, 116, 1.05) + N('M118 122 H156 V146', 'e5p-tline', 5) + N('M156 186 V212 H124', 'e5p-tline', 5) + R(148, 156, 16, 18, 'e5p-white', 0));
    s += I(2, N('M156 146 l-5 6 M156 146 l5 7 M156 186 l-5 -6 M156 186 l5 -7', 'e5p-hline', 4));
    s += I(2, P('bladder', 92, 216, 1.15, {c:'e5p-gold'}) + P('bell', 44, 200, .62, {c:'e5p-amber'}) + N('M28 184 q-4 7 -2 14 M60 184 q4 7 2 14', 'e5p-hline', 3));
    s += I(3, e5pPoint(210, 106, f.brain, 206, 108, 120, 108, {a:'start', c:'csv-th'}) + e5pPoint(210, 162, f.cut, 206, 164, 168, 165, {a:'start'}) + T(210, 232, f.low, {a:'start', c:'csv-tc'}) + N('M206 234 H112', 'e5p-lead', 1.6));
    return e5pFoot(e5pOne(270, 0, s), f.foot);
  };
  CSV_DRAW['e5-ckd'] = function(f){
    return e5pTwo(f, 186, [1, 1], function(x, i, d){
      var c = x + 86, s = '';
      if (!i) return [[86, 62], [44, 118], [128, 118], [44, 174], [128, 174]].map(function(q, k){
        return I(5 - k, S('M-6 -14 L-13 -28 L-4 -24 L0 -29 L4 -24 L13 -28 L6 -14 Z M-6 -16 H6 C22 -15 41 -8 41 12 C41 25 32 26 0 26 C-32 26 -41 25 -41 12 C-41 -8 -22 -15 -6 -16 Z', 'e5p-amber') + N('M-7 -16 H7', 'e5p-deep e5p-line', 3.5) + T(0, 12, f.bags[k], {c:'csv-tw'}), at(x + q[0], q[1] + 8));
      }).join('');
      s += I(d, R(c - 48, 48, 14, 50, 'e5p-muted', 2) + R(c - 28, 58, 14, 40, 'e5p-muted', 2) + S('M' + (c - 56) + ' 134 V92 L' + (c - 20) + ' 76 V92 L' + (c + 18) + ' 76 V92 L' + (c + 56) + ' 76 V134 Z', 'e5p-muted') + [-44, -18, 26].map(function(q){ return R(c + q, 102, 18, 13, 'e5p-white', 2); }).join('') + P('cross', c + 44, 62, .55));
      s += I(d + 1, '<path d="M' + (c - 38) + ' 140 V166 M' + (c + 38) + ' 140 V166" class="e5p-ring"/>');
      return s + I(d + 2, P('rbc', c - 38, 190, .72, {c:'e5p-amber'}) + P('bone', c + 38, 190, .78, {c:'e5p-amber'}));
    });
  };
})();

"use strict";
(function(){
  var I = e5pIn, S = e5pShape, D = e5pDot, L = e5pLine, R = csvRect, A = e5pArrow, T = e5pLab, P = e5pPart;
  function at(x, y, k, r){ return 'translate(' + x + ' ' + y + ')' + (r ? ' rotate(' + r + ')' : '') + (k ? ' scale(' + k + ')' : ''); }
  function G(s, tf){ return '<g transform="' + tf + '">' + s + '</g>'; }
  function E(x, y, a, b, c, r){ return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" class="' + c + '"' + (r ? ' transform="rotate(' + r + ' ' + x + ' ' + y + ')"' : '') + '/>'; }
  function tube(d, w, c, wall){ return L(d, wall || 'e5p-line', w) + L(d, c, w - 6); }
  CSV_DRAW['e5-appendicitis'] = function(f){
    return e5pFoot(e5pThree(f.steps, 152, [1, 1, 1], function(x, i, d){
      var cx = x + 56, s = '', way = 'M' + cx + ' 100 C' + cx + ' 122 ' + (cx + 4) + ' 132 ' + (cx + 4) + ' ' + [158, 150, 148][i];
      s += I(d + 1, tube(way, [18, 40, 34][i], i ? 'e5p-sline e5p-golds' : 'e5p-wline'));
      s += I(d, S('M' + (cx - 40) + ' 30 H' + (cx + 40) + ' V72 C' + (cx + 40) + ' 92 ' + (cx + 24) + ' 98 ' + cx + ' 98 C' + (cx - 24) + ' 98 ' + (cx - 40) + ' 92 ' + (cx - 40) + ' 72 Z', 'e5p-teal'));
      s += I(d + 1, D(cx, 100, 9, 'e5p-stone'));
      if (i === 2) s += I(d + 2, S('M0 -15 L5 -6 L15 -9 L9 0 L17 7 L6 6 L2 16 L-3 6 L-14 9 L-8 0 L-15 -8 L-5 -6 Z', 'e5p-white'), at(cx + 21, 140, 1.35)) +
        I(d + 2, [[20, 139, 5], [34, 132, 4], [36, 148, 5], [47, 140, 4], [30, 164, 5], [45, 164, 4], [10, 173, 4], [-22, 168, 5], [-38, 156, 4], [44, 118, 4]].map(function(q){ return D(cx + q[0], q[1], q[2], 'e5p-amber'); }).join(''));
      return s;
    }), f.foot, 1);
  };
  CSV_DRAW['e5-heart-attack-women'] = function(f){
    return e5pFoot(e5pTwo(f, 176, [1, 1], function(x, i, d){
      var cx = x + 86, s = I(d, P('heart', cx, 152, 1.75) + P('fire', cx, 150, 1.05, {c:'e5p-amber'}) );
      s += I(d + 1, R(cx - 24, 50, 48, 11, 'e5p-deep', 4) + S('M' + (cx - 17) + ' 61 H' + (cx + 17) + ' L' + (cx + 11) + ' 71 H' + (cx - 11) + ' Z', 'e5p-teal'));
      s += I(d + 2, (i ? [7] : [10, 21, 32]).map(function(r){ return [1, -1].map(function(m){ var a = cx + m * (24 + r * .75), h = r * .7; return L('M' + a + ' ' + (60 - h) + ' Q' + (a + m * r * .5) + ' 60 ' + a + ' ' + (60 + h), 'e5p-hline', i ? 2.6 : 4.5); }).join(''); }).join(''));
      return s;
    }), f.foot, 1);
  };
  CSV_DRAW['e5-fractures-casts'] = function(f){
    return e5pTwo(f, 172, [0, 0], function(x, i, d){
      if (!i) return I(d, R(-31, -86, 42, 50, 'e5p-teal', 0) + S('M40 32 C58 30 76 42 76 55 C76 63 71 66 62 66 H40 Z', 'e5p-teal') + L('M62 45 L74 46 M63 54 L76 55', 'e5p-wline', 2.4), at(x + 72, 116)) +
        I(d + 1, S('M-36 -58 H16 V8 C16 22 34 27 50 30 V70 H-20 C-36 70 -40 54 -36 38 Z', 'e5p-cell'), at(x + 72, 116)) +
        I(d + 2, S('M-20 -46 H0 V-10 L-6 -4 L-12 -12 L-20 -6 Z M-20 2 L-12 -4 L-6 4 L0 -2 V36 H-20 Z', 'e5p-teal') + L('M-32 -7 H-26 M6 -5 H12', 'e5p-hline', 4), at(x + 72, 116));
      var s = I(d, L('M' + (x + 10) + ' 194 H' + (x + 162), 'e5p-mline', 4) + R(x + 10, 130, 100, 12, 'e5p-deep', 4) + R(x + 16, 140, 6, 52, 'e5p-deep', 0) + R(x + 98, 140, 6, 52, 'e5p-deep', 0) + L('M' + (x + 107) + ' 134 L' + (x + 132) + ' 104', '', 5));
      s += I(d, L('M' + (x + 20) + ' 116 H' + (x + 82), 'e5p-sline e5p-teals', 24) + S('M' + (x + 76) + ' 128 V84 C' + (x + 76) + ' 76 ' + (x + 92) + ' 76 ' + (x + 92) + ' 86 V122 Q' + (x + 92) + ' 128 ' + (x + 86) + ' 128 Z', 'e5p-teal') + L('M' + (x + 22) + ' 116 H' + (x + 40) + ' M' + (x + 49) + ' 116 H' + (x + 68), 'e5p-wline', 7) + L('M' + (x + 43) + ' 109 L' + (x + 46) + ' 123', 'e5p-hline', 3));
      return s + I(d + 1, L('M' + (x + 92) + ' 100 H' + (x + 134) + ' Q' + (x + 144) + ' 100 ' + (x + 144) + ' 110 V146', 'e5p-lead') + D(x + 134, 110, 9, 'e5p-teal') + D(x + 134, 110, 3, 'e5p-white') + S('M' + (x + 134) + ' 146 H' + (x + 154) + ' L' + (x + 160) + ' 172 H' + (x + 128) + ' Z', 'e5p-amber')) + I(d + 2, A(x + 34, 64, x + 92, 64, 'e5p-deep', 9));
    });
  };
  CSV_DRAW['e5-hip-replacement'] = function(f){
    var out = e5pTwo(f, 122, [0, 1], function(x, i, d){
      var c = i ? 'e5p-amber' : 'e5p-teal', cx = x + 76;
      return I(d, S('M-76 -46 Q-76 -64 -58 -64 H4 C22 -60 30 -42 26 -26 L-26 26 C-50 24 -70 6 -76 -14 Z', 'e5p-deep') + D(0, 0, 25, i ? 'e5p-hotbg' : 'e5p-bg'), at(cx, 94)) +
        I(d + 1, D(0, 0, 21, c) + L('M4 4 L30 22 L34 46', 'e5p-sline ' + c + 's', 15), i ? at(cx + 50, 82) : at(cx, 94)) + (i ? I(d + 2, A(cx - 6, 100, cx + 26, 90, 'e5p-amber', 8)) : '');
    });
    var y = out.h + 16, s = out.s + T(180, y, f.no, {fs:16, c:'csv-tc'});
    f.moves.forEach(function(m, i){
      var x = 4 + i * 120, c = 'e5p-sline e5p-teals';
      s += I(5 + i, R(x, y + 12, 112, 84, 'e5p-hotbg', 16)) + I(6 + i, [
        L('M-30 14 H4 M-30 -20 V34 M2 14 V34', 'e5p-mline', 5) + L('M-14 4 L26 -8 L24 32 H34', c, 11) + L('M-14 4 L6 -20', c, 13) + D(16, -31, 9, 'e5p-teal'),
        L('M-11 -26 L15 32 H24', c, 12) + L('M11 -26 L-15 32 H-24', 'e5p-wline', 17) + L('M11 -26 L-15 32 H-24', c, 12) + R(-19, -38, 38, 16, 'e5p-deep', 6),
        [1, -1].map(function(m){ return '<g transform="translate(' + -25 * m + ' 5) scale(' + m + ' 1) rotate(28)">' + S('M-8 26 C-12 12 -14 0 -12 -10 C-9 -20 12 -20 13 -8 C14 4 9 12 9 26 C7 35 -6 35 -8 26 Z', 'e5p-teal') + D(9, -23, 5, 'e5p-teal') + D(0, -25, 3.8, 'e5p-teal') + D(-7, -22, 3.3, 'e5p-teal') + D(-13, -17, 2.8, 'e5p-teal') + '</g>'; }).join('')
      ][i], at(x + 56, y + 54)) + T(x + 56, y + 115, m);
    });
    return {h:y + 138, s:s};
  };
  CSV_DRAW['e5-amputation'] = function(f){
    function body(hot, w){ var c = w || 'e5p-teal';
      return D(0, -23, 7, c) + S('M-9 -14 H9 Q14 -14 14 -9 V8 H9 V' + (hot ? 17 : 30) + ' Q9 ' + (hot ? 20 : 30) + ' 5 ' + (hot ? 20 : 30) + ' Q1.5 ' + (hot ? 20 : 30) + ' 1.5 ' + (hot ? 17 : 30) + ' V11 H-1.5 V30 H-9 V8 H-14 V-9 Q-14 -14 -9 -14 Z', c); }
    return e5pFoot(e5pOne(252, 0, I(1, body(1), at(76, 122, 3.5)) + I(2, '<path d="M82 196 V227 H107 V196" class="e5p-ring"/>' + L('M122 192 l12 8 l-10 6 l12 8 M119 226 l12 4 M94 236 l2 8', 'e5p-hline', 4)) + T(146, 210, f.gone, {a:'start', c:'csv-tc'}) +
      I(3, P('brain', 278, 52, 1.35) + L('M278 94 V104', '', 4) + R(234, 104, 88, 92, 'e5p-cell', 10)) + I(4, body(0) + R(1.5, 18, 7.5, 12, 'e5p-amber', 0), at(278, 150, 1.32)) + T(278, 217, f.map, {c:'csv-th'})), f.foot);
  };
  CSV_DRAW['e5-gout'] = function(f){
    return e5pTwo(f, 166, [0, 1], function(x, i, d){
      var cx = x + 86;
      if (!i) return I(d, S('M-38 -44 H38 L30 62 H-30 Z', 'e5p-white') + S('M-36 -26 H36 L30 62 H-30 Z', 'e5p-core') + R(-24, -34, 22, 22, 'e5p-cell', 4) + R(4, -30, 20, 20, 'e5p-cell', 4) + L('M-39 -50 L-31 63 H31 L39 -50') , at(cx, 112)) +
        I(d + 2, [[-22, 55], [-11, 56], [0, 55], [11, 56], [22, 55], [-16, 46], [-4, 47], [7, 46], [17, 46], [-9, 38], [3, 38], [12, 24], [-14, 16], [2, 6]].map(function(q){ return '<rect x="-4.5" y="-4.5" width="9" height="9" class="e5p-stone" transform="translate(' + (cx + q[0]) + ' ' + (112 + q[1]) + ') rotate(45)"/>'; }).join(''));
      return I(d, S('M-84 -26 C-50 -28 -34 -52 -4 -52 C22 -52 34 -34 54 -32 C72 -30 78 -16 78 0 C78 18 68 28 50 30 C30 32 18 48 -4 48 C-34 48 -50 28 -84 28 Z', 'e5p-bag hot') , at(cx - 1, 108)) +
        I(d + 1, S('M-83 -10 H-46 C-40 -10 -38 -22 -26 -22 C-14 -20 -14 20 -26 22 C-38 22 -40 10 -46 10 H-83 Z', 'e5p-cell') + S('M18 -20 C8 -18 8 18 18 20 C28 20 30 11 36 11 H54 C66 11 66 -11 54 -11 H36 C30 -11 28 -20 18 -20 Z', 'e5p-cell'), at(cx - 1, 108)) +
        I(d + 2, [[-14, -37, 25], [-4, -38, -8], [8, -37, -30], [-3, -22, 65], [-4, -13, 112], [-3, -4, 66], [-4, 5, 114], [-3, 14, 68], [-4, 23, 108], [-14, 37, -25], [-3, 37, 10], [8, 36, 32]].map(function(q){ return G(S('M0 -10 L2 0 L0 10 L-2 0 Z', 'e5p-ink'), at(cx - 1 + q[0], 108 + q[1], 0, q[2])); }).join('')) + T(cx, 184, f.b.lab, {c:'csv-tc'});
    });
  };
  CSV_DRAW['e5-diverticulitis'] = function(f){
    return e5pTwo(f, 172, [0, 1], function(x, i, d){
      var cx = x + 86, po = [[-52, 74, 11], [0, 74, 11], [-26, 160, 11], [38, 160, 11]], s = '';
      if (!i) po.push([48, 74, 11]);
      function lay(g, c){ return R(x + (g ? 1 : 0), 92 - g, g ? 170 : 172, 50 + 2 * g, c, 0) + po.map(function(q){ return D(cx + q[0], q[1], q[2] + g, c) + R(cx + q[0] - 5 - g, Math.min(q[1], 117), 10 + 2 * g, Math.abs(q[1] - 117), c, 0); }).join(''); }
      if (i) s += I(d + 2, D(cx + 46, 70, 25, 'e5p-amber') + R(cx + 37, 78, 18, 16, 'e5p-amber', 0) + [-150, -115, -80, -45, -10].map(function(a){ var r = a * Math.PI / 180, c = Math.cos(r), n = Math.sin(r); return L('M' + (cx + 46 + 30 * c).toFixed(1) + ' ' + (70 + 30 * n).toFixed(1) + ' L' + (cx + 46 + 36 * c).toFixed(1) + ' ' + (70 + 36 * n).toFixed(1), 'e5p-hline', 4); }).join(''));
      s += I(d, lay(3, 'e5p-deep') + lay(0, 'e5p-white'));
      if (i) s += I(d + 2, D(cx + 46, 70, 21, 'e5p-gold') + R(cx + 41, 82, 10, 14, 'e5p-gold', 0) + E(cx + 46, 70, 12, 9, 'e5p-ink'));
      s += I(d + 1, [[-54, 118], [-22, 116], [12, 119]].map(function(q){ return E(cx + q[0], q[1], 13, 10, 'e5p-muted', 12); }).join('') + L('M' + (cx + 40) + ' 108 l10 9 l-10 9', 'e5p-tline', 4));
      return s + (i ? T(x + 8, 50, f.b.lab, {a:'start', c:'csv-tc'}) : T(cx, 194, f.a.lab, {c:'csv-th'}));
    });
  };
  CSV_DRAW['e5-ostomies'] = function(f){
    return e5pFoot(e5pTwo(f, 206, [0, 0], function(x, i, d){
      var cx = x + 86, s = '', coil = 'M-22 -34 H18 a9 9 0 0 1 0 18 H-18 a9 9 0 0 0 0 18 H18 a9 9 0 0 1 0 18 H', co = 'M-54 24 V-44 Q-54 -62 -36 -62 H36 Q54 -62 54 -44 V';
      s += i ? I(d, L(co + '66', 'e5p-sline e5p-teals', 22)) : I(d, '<path d="M-65 34 V-46 Q-65 -73 -38 -73 H38 Q65 -73 65 -46 V44 H43 V-40 Q43 -51 32 -51 H-32 Q-43 -51 -43 -40 V34 Z" class="e5p-ring"/>');
      s += I(d + 1, tube(coil + (i ? '-46' : '-22 Q-34 20 -34 32 V66'), 14, 'e5p-sline e5p-softs'));
      var o = i ? 54 : -34;
      s += I(d + 2, D(o, 68, 15, 'e5p-deep') + D(o, 68, 6, 'e5p-white'));
      s += I(d + 3, i ? E(54, 94, 10, 7, 'e5p-amber') + E(50, 108, 9, 6, 'e5p-amber') : [[-44, 92], [-33, 97], [-22, 92], [-39, 109], [-27, 109]].map(function(q){ return G(S('M0 -7 C4 -2 5 1 5 3 A5 5 0 0 1 -5 3 C-5 1 -4 -2 0 -7 Z', 'e5p-amber'), at(q[0], q[1])); }).join(''));
      return G(s, at(cx, 110));
    }), f.foot);
  };
  CSV_DRAW['e5-thrombocytopenia'] = function(f){
    var out = e5pTwo(f, 156, [0, 1], function(x, i, d){
      var gaps = [36, 86, 136], s = I(d, L('M' + x + ' 91 H' + (x + 172), 'e5p-vessel', 58) + [[0, 58, 172], [0, 119, 26], [46, 119, 30], [96, 119, 30], [146, 119, 26]].map(function(w){ return R(x + w[0], w[1], w[2], 6, 'e5p-deep', 0); }).join(''));
      function pl(a, b){ return D(x + a, b, 6.5, 'e5p-oxy'); }
      s += I(d + 1, (i ? [[60, 84]] : [[20, 80], [62, 76], [104, 82], [148, 78], [84, 98], [126, 100], [46, 100]]).map(function(q){ return pl(q[0], q[1]); }).join(''));
      s += I(d + 2, gaps.map(function(g, n){ return i ? P('drop', x + g, 142, .4, {c:'e5p-amber'}) + P('drop', x + g + [2, -2, 2][n], 168, .32, {c:'e5p-amber'}) : pl(g - 7, 122) + pl(g + 7, 122) + pl(g, 115) + pl(g, 128); }).join(''));
      return s;
    }), y = out.h + 14;
    out.s += D(48, y, 6.5, 'e5p-oxy') + T(62, y + 5, f.dot, {a:'start', c:'csv-tm'}) + P('drop', 212, y, .32, {c:'e5p-amber'}) + T(226, y + 5, f.leak, {a:'start', c:'csv-tm'});
    return {h:y + 14, s:out.s};
  };
  CSV_DRAW['e5-leukemia-lymphoma'] = function(f){
    var BAD = 'M0 -9 L4 -5 L10 -5 L7 1 L9 7 L3 6 L-2 10 L-5 5 L-10 4 L-7 -1 L-9 -7 L-3 -6 Z';
    var out = e5pTwo(f, 186, [1, 1], function(x, i, d){
      var cx = x + 86;
      if (!i) return I(d, R(x + 124, 46, 18, 60, 'e5p-deep', 2) + S('M' + (x + 18) + ' 204 V98 L' + (x + 52) + ' 72 V98 L' + (x + 86) + ' 72 V98 L' + (x + 120) + ' 72 V98 H' + (x + 154) + ' V204 Z', 'e5p-teal') + R(x + 28, 108, 116, 64, 'e5p-white', 6) + T(cx, 192, f.a.lab, {c:'csv-tw'})) +
        I(d + 1, [[42, 121], [63, 120], [84, 122], [105, 120], [52, 139], [73, 140], [95, 139], [118, 138], [42, 158], [64, 158], [106, 158]].map(function(q, n){ return G(S(BAD, 'e5p-amber'), at(x + q[0], q[1], 0, n * 37)); }).join('') + P('rbc', x + 130, 121, .34) + P('rbc', x + 85, 158, .34) + P('rbc', x + 130, 158, .34));
      return I(d, P('stand', cx, 124, 2.7)) + I(d + 1, [[-6, 84, 9], [-30, 104, 11], [30, 104, 5], [7, 86, 4], [-11, 149, 9], [11, 149, 5]].map(function(q){ return D(cx + q[0], q[1], q[2] + 2, 'e5p-white') + D(cx + q[0], q[1], q[2], q[2] > 6 ? 'e5p-amber' : 'e5p-oxy'); }).join('')) + I(d + 2, e5pPoint(x + 8, 56, f.b.lab, x + 34, 74, cx - 38, 97, {a:'start', c:'csv-tc'}));
    }), y = out.h + 14;
    out.s += G(S(BAD, 'e5p-amber'), at(26, y)) + T(41, y + 5, f.bad, {a:'start', c:'csv-tm'}) + P('rbc', 212, y, .34) + T(226, y + 5, f.good, {a:'start', c:'csv-tm'});
    return {h:y + 14, s:out.s};
  };
  CSV_DRAW['e5-radiation-therapy'] = function(f){
    return e5pTwo(f, 184, [0, 1], function(x, i, d){
      var cx = x + 86;
      if (!i) return I(d + 1, S('M' + (cx + 6) + ' 84 H' + (cx + 28) + ' L' + (cx + 36) + ' 152 H' + (cx - 2) + ' Z', 'e5p-bag hot')) + I(d, P('bed', cx, 156, 2) + R(cx - 27, 42, 88, 26, 'e5p-deep', 8) + S('M' + (cx - 5) + ' 68 H' + (cx + 39) + ' L' + (cx + 32) + ' 86 H' + (cx + 2) + ' Z', 'e5p-teal') + D(cx + 17, 159, 6, 'e5p-stone'));
      return I(d, P('person', x + 50, 152, 1.35)) + I(d + 1, D(x + 50, 172, 7, 'e5p-stone') + [15, 26, 37, 48, 59].map(function(r){ var c = r * .64, n = r * .77; return L('M' + (x + 50 + c) + ' ' + (172 - n) + ' A' + r + ' ' + r + ' 0 0 1 ' + (x + 50 + r) + ' 172', 'e5p-hline', 3); }).join('')) +
        I(d + 2, R(x + 114, 98, 9, 104, 'e5p-deep', 3) + P('nurse', x + 146, 176, .78) + P('clock', x + 146, 66, .72) + A(x + 128, 126, x + 164, 126, 'e5p-teal', 7));
    });
  };
  CSV_DRAW['e5-tracheostomy'] = function(f){
    var s = I(0, S('M206 276 V200 C226 178 236 152 232 120 C226 74 190 42 146 42 C106 42 78 68 76 100 C76 110 74 116 70 124 L54 148 C52 153 56 157 65 158 L68 166 L62 172 L68 180 C67 190 70 200 80 202 C96 205 110 204 116 212 V276 Z', 'e5p-soft') + S('M206 276 V200 C226 178 236 152 232 120 C226 74 190 42 146 42 C106 42 78 68 76 100 C76 110 74 116 70 124 L54 148 C52 153 56 157 65 158 L68 166 L62 172 L68 180 C67 190 70 200 80 202 C96 205 110 204 116 212 V276', 'e5p-line'));
    s += I(1, L('M80 146 H132 Q160 146 160 176 V267 M84 173 H128 Q150 173 160 190', 'e5p-mline', 20) + L('M72 148 L80 146 H132 Q160 146 160 176 V267 M78 173 H128 Q150 173 160 190', 'e5p-wline', 15) + R(150, 250, 20, 26, 'e5p-muted', 0) + R(152.5, 246, 15, 30, 'e5p-white', 0));
    s += I(2, R(117.5, 219, 87, 9, 'e5p-white', 0) + L('M117 218 H205 M117 229 H205', '', 2) + L('M100 240 H146 Q160 240 160 252 V262', 'e5p-sline e5p-teals', 13) + R(107, 212, 9, 50, 'e5p-deep', 3));
    s += I(3, A(28, 240, 90, 240, 'e5p-teal', 11) + T(12, 220, f.door, {a:'start', c:'csv-th'})) + I(1, T(14, 128, f.nose, {a:'start', c:'csv-tm'}) + L('M20 150 H48 M41 144 L48 150 L41 156', 'e5p-mline', 3));
    f.care.forEach(function(c, i){ s += I(4 + i, P('check', 262, 100 + i * 56, .5) + T(282, 97 + i * 56, c, {a:'start'})); });
    return e5pFoot({h:284, s:I(0, csvRect(4, 4, 352, 272, 'e5p-bg', 18)) + s}, f.foot);
  };
  CSV_DRAW['e5-thoracentesis-paracentesis'] = function(f){
    function needle(a, b, c, e){ var p = 'M' + a + ' ' + b + ' L' + c + ' ' + e; return L(p, 'e5p-wline', 8) + L(p, '', 3.5); }
    return e5pFoot(e5pTwo(f, 180, [0, 0], function(x, i, d){
      var cx = x + 78, s;
      if (!i) {
        var SP = 'M9 -44 C28 -54 46 -18 48 34 C48 58 20 56 9 46 Z';
        s = I(d, L('M-22 -78 V-64 C-24 -56 -54 -58 -62 -40 V98 M22 -78 V-64 C24 -56 54 -58 62 -40 V98', '', 3.5) + R(-4, -78, 8, 40, 'e5p-deep', 2) + S('M-9 -44 C-28 -54 -46 -18 -48 34 C-48 58 -20 56 -9 46 Z', 'e5p-teal') + S(SP, 'e5p-cell'), at(cx, 110)) +
          I(d + 1, S('M10 8 C24 12 36 8 45 10 C47 20 47.500 28 46.500 36 C46 54 20 53 10 44 Z', 'e5p-gold') + S('M11 -40 C24 -46 36 -22 41 2 C32 4 22 8 11 2 Z', 'e5p-teal'), at(cx, 110));
        return s + I(d + 2, needle(cx + 30, 140, cx + 72, 158) + G(R(0, -8, 24, 16, 'e5p-teal', 3) + R(9, -5, 12, 10, 'e5p-gold', 1), at(cx + 70, 157, 0, 23))) + I(d + 1, T(cx - 28, 184, f.a.lab, {c:'csv-tb'}) + L('M' + (cx + 4) + ' 178 L' + (cx + 24) + ' 152', 'e5p-lead'));
      }
      s = I(d, S('M-34 -78 C-34 -56 -62 -40 -62 6 C-62 56 -34 72 -28 98 H28 C34 72 62 56 62 6 C62 -40 34 -56 34 -78 Z', 'e5p-cell'), at(cx, 110));
      s += I(d + 1, S('M-59 -6 C-40 -12 -20 0 0 -6 C20 -12 40 0 59 -6 C62 40 42 56 32 74 H-32 C-42 56 -62 40 -59 -6 Z', 'e5p-gold') + L('M-26 -38 H16 a8 8 0 0 1 0 16 H-16 a8 8 0 0 0 0 16 H18 a8 8 0 0 1 0 16 H-20', 'e5p-sline e5p-teals', 10) + S('M-20 72 C-20 60 20 60 20 72 C18 82 6 84 3 90 H-3 C-6 84 -18 82 -20 72 Z', 'e5p-deep'), at(cx, 110));
      return s + I(d + 2, needle(cx + 38, 136, cx + 72, 148) + G(R(0, -8, 24, 16, 'e5p-teal', 3) + R(9, -5, 12, 10, 'e5p-gold', 1), at(cx + 70, 147, 0, 20)));
    }), f.foot);
  };
  CSV_DRAW['e5-aaa'] = function(f){
    var c = 'e5p-sline e5p-teals';
    return e5pFoot(e5pOne(284, 0, I(0, L('M150 150 H112 M150 150 H188', c, 8) + P('kidney', 86, 152, 1.15) + P('kidney', 216, 152, 1.15, {flip:true}) + P('heart', 108, 66, 1.25, {c:'e5p-deep'}) + L('M112 44 C112 14 152 14 152 46 V232', c, 21) + L('M152 230 L128 280 M152 230 L176 280', c, 14)) +
      I(1, S('M141 172 C141 184 116 186 116 208 C116 230 141 230 141 242 H163 C163 230 188 230 188 208 C188 186 163 184 163 172 Z', 'e5p-amber')) + I(2, A(146, 208, 125, 208, 'e5p-white', 6) + A(158, 208, 179, 208, 'e5p-white', 6)) +
      I(1, e5pPoint(232, 84, f.aorta, 226, 79, 163, 79, {a:'start', c:'csv-th'}) + e5pPoint(232, 213, f.spot, 226, 208, 190, 208, {a:'start', c:'csv-tc'}))), f.foot, 1);
  };
  CSV_DRAW['e5-pericarditis-endocarditis'] = function(f){
    var H = 'M0 50 C-34 28 -52 8 -52 -14 C-52 -34 -38 -46 -23 -46 C-12 -46 -4 -40 0 -31 C4 -40 12 -46 23 -46 C38 -46 52 -34 52 -14 C52 8 34 28 0 50 Z';
    return e5pTwo(f, 176, [1, 1], function(x, i, d){
      var cx = x + 86, o = at(cx, 116);
      if (!i) return I(d + 1, G(S('M0 68 L-10 55 L-22 54 L-27 42 L-41 38 L-44 25 L-57 17 L-56 4 L-68 -7 L-62 -19 L-69 -32 L-58 -40 L-57 -54 L-43 -55 L-34 -66 L-22 -59 L-9 -65 L0 -53 L9 -65 L22 -59 L34 -66 L43 -55 L57 -54 L58 -40 L69 -32 L62 -19 L68 -7 L56 4 L57 17 L44 25 L41 38 L27 42 L22 54 L10 55 Z', 'e5p-bag hot'), 'scale(1.1)') + G(S(H, 'e5p-heart'), 'scale(1.24)'), o);
      return I(d, R(-23, -96, 46, 60, 'e5p-deep', 0) + G(S(H, 'e5p-heart'), 'scale(1.3)') + S('M-15 -96 H15 V-34 C30 -26 40 -14 36 4 C32 24 14 40 0 48 C-14 40 -32 24 -36 4 C-40 -14 -30 -26 -15 -34 Z', 'e5p-white') + L('M-15 -30 L-5 -46 M15 -30 L5 -46', '', 5), at(cx, 126)) +
        I(d + 2, [[-15, -39, 5], [-9, -47, 6], [-4, -39, 5], [15, -38, 5], [10, -47, 6], [4, -53, 3.5], [-5, -66, 3.5], [6, -76, 3.5], [-4, -87, 3]].map(function(q){ return D(q[0], q[1], q[2], 'e5p-amber'); }).join(''), at(cx, 126));
    });
  };
  CSV_DRAW['e5-head-injury'] = function(f){
    return e5pTwo(f, 186, [1, 1], function(x, i, d){
      var cx = x + 86, o = at(cx, 104), s;
      s = I(d, D(0, 0, 68, 'e5p-deep') + D(0, 0, 59, 'e5p-white') + S('M-3 -52 C-34 -54 -52 -30 -52 0 C-52 30 -30 52 -3 52 Z', 'e5p-teal') + S(i ? 'M3 -40 C24 -40 34 -22 34 2 C34 26 22 46 3 50 Z' : 'M3 -52 C10 -52 14 -50 17 -48 Q-1 4 40 35 C30 46 16 52 3 52 Z', 'e5p-teal') + L('M-40 -14 C-32 -22 -26 -8 -16 -16 M-42 8 C-32 0 -28 16 -16 8 M-32 30 C-24 22 -20 36 -12 28' , 'e5p-wline', 3), o);
      s += I(d + 1, S(i ? 'M4 -55 C38 -54 55 -28 55 0 C55 30 36 53 4 55 C26 46 39 26 39 2 C39 -24 26 -42 4 -44 Z' : 'M24 -53 A58 58 0 0 1 47 34 Q4 4 24 -53 Z', 'e5p-amber'), o);
      return s + I(d + 1, P(i ? 'calendar' : 'clock', x + 24, 190, .62, {c:'e5p-amber'}) + T(x + 48, 196, f[i ? 'b' : 'a'].lab, {a:'start', c:'csv-tc'}));
    });
  };
  CSV_DRAW['e5-breast-cancer'] = function(f){
    return e5pFoot(e5pTwo(f, 196, [0, 1], function(x, i, d){
      var way = 'M104 84 C74 90 58 122 50 176', w = i ? 54 : 34, s;
      s = I(d, S('M138 30 H154 Q172 30 172 48 V208 Q172 226 154 226 H118 C120 190 116 150 106 116 L100 68 C116 64 134 60 138 30 Z', 'e5p-teal') + P('hand', 47, i ? 206 : 200, .62, {rot:186}) + L(way, 'e5p-line', w) + L(way, i ? 'e5p-sline e5p-golds' : 'e5p-wline', w - 6), at(x, 0));
      s += I(d + 1, i ? '' : A(51, 176, 58, 140, 'e5p-teal', 7) + A(62, 128, 82, 100, 'e5p-teal', 7), at(x, 0));
      s += I(d + 2, [[110, 86], [124, 100], [113, 107], [127, 118], [128, 83]].map(function(q, n){ return i && (n == 1 || n == 2) ? D(q[0], q[1], 6, 'e5p-white') + '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="6" class="e5p-ring"/>' : D(q[0], q[1], 6.5, 'e5p-oxy'); }).join(''), at(x, 0));
      return s + I(d + 2, T(x + 8, 50, f[i ? 'b' : 'a'].lab, {a:'start', c:i ? 'csv-tc' : 'csv-th'}));
    }), f.foot, 1);
  };
  CSV_DRAW['e5-transplant'] = function(f){
    function dog(c, bite){ return L('M-34 -4 C-46 -10 -48 -22 -44 -30', 'e5p-sline ' + c + 's', 7) + R(-38, -14, 60, 26, c, 12) + [-34, -22, 6, 15].map(function(l){ return R(l, 2, 8, 30, c, 3); }).join('') + S('M8 -8 L16 -34 C18 -42 34 -42 38 -34 L54 -28 C57 -22 54 -18 48 -18 H36 C32 -10 28 0 20 6 Z', c) + (bite ? S('M34 -17 L52 -8 C50 -2 42 -4 28 -8 Z', c) : '') + S('M16 -34 L6 -20 C2 -24 6 -38 20 -40 Z', 'e5p-deep') + D(34, -31, 2.6, 'e5p-white') + L('M12 -12 L28 -4', 'e5p-wline', 5); }
    return e5pFoot(e5pTwo(f, 150, [0, 1], function(x, i, d){
      var s = I(d, L('M' + (x + 10) + ' 164 H' + (x + 162), 'e5p-mline', 3) + R(x + 12, 92, 8, 72, 'e5p-deep', 3)) + I(d, P('kidney', x + 146, 134, .82, {flip:true}));
      s += I(d + 1, dog(i ? 'e5p-amber' : 'e5p-teal', i), i ? at(x + 80, 130, 0, -7) : at(x + 65, 132));
      s += I(d + 1, i ? L('M' + (x + 18) + ' 96 C' + (x + 34) + ' 100 ' + (x + 26) + ' 156 ' + (x + 48) + ' 160', 'e5p-lead', 3) : L('M' + (x + 17) + ' 97 L' + (x + 82) + ' 122', 'e5p-lead', 3));
      if (i) s += I(d + 2, L('M' + (x + 134) + ' 98 l-4 -10 M' + (x + 146) + ' 96 v-11 M' + (x + 158) + ' 99 l5 -9', 'e5p-hline', 4));
      return s + T(x + (i ? 118 : 128), 60, f.organ, {c:i ? 'csv-tc' : 'csv-th'});
    }), f.foot);
  };
  CSV_DRAW['e5-hypoxia'] = function(f){
    return e5pFoot(e5pTwo(f, 186, [1, 1], function(x, i, d){
      var cx = x + 86, s = I(d, S('M-58 72 C-58 38 -30 32 -13 28 V14 H13 V28 C30 32 58 38 58 72 Z', 'e5p-deep') + G(D(0, -14, 36, 'e5p-teal') + (i ? L('M-20 -16 q6 6 12 0 M8 -16 q6 6 12 0', 'e5p-wline', 3.5) + E(0, 5, 11, 5.5, 'e5p-stone') : D(-13, -18, 7, 'e5p-white') + D(13, -18, 7, 'e5p-white') + D(-12, -18, 3.2, 'e5p-ink') + D(14, -18, 3.2, 'e5p-ink') + L('M-19 -31 L-9 -33 M19 -31 L9 -33 M-8 6 H8', 'e5p-wline', 3)), i ? 'rotate(16 0 20)' : 'rotate(0)'), at(cx, 88));
      s += I(d + 1, i ? T(x + 10, 56, f.b.lab, {a:'start', c:'csv-tc'}) + L('M' + (x + 38) + ' 74 L' + (cx - 10) + ' 91', 'e5p-lead') : L('M-48 -34 q-8 18 0 36 M-60 -28 q-6 12 0 24 M48 -34 q8 18 0 36 M60 -28 q6 12 0 24', 'e5p-hline', 4), i ? '' : at(cx, 88));
      function beat(n, w){ var p = 'M' + (x + 12) + ' 192'; for (var k = 0; k < n; k++) p += ' h' + w + ' l4 -20 l6 28 l4 -8'; return p + ' H' + (x + 160); }
      return s + I(d + 2, R(x + 6, 164, 160, 46, 'e5p-white', 10) + L(i ? beat(2, 34) : beat(7, 6), 'e5p-hline', 3));
    }), f.foot, 1);
  };
  CSV_DRAW['e5-antibiotics'] = function(f){
    return e5pFoot(e5pTwo(f, 176, [1, 0], function(x, i, d){
      var cx = x + 86, s = I(d, P('pill', cx, 54, .72));
      if (i) return s + I(d, D(cx, 144, 44, 'e5p-cell') + D(cx, 144, 15, 'e5p-teal')) + I(d + 1, A(cx - 6, 74, cx - 46, 100, 'e5p-deep', 6) + A(cx + 6, 74, cx + 46, 100, 'e5p-deep', 6));
      return s + I(d, '<rect x="-54" y="-32" width="108" height="64" rx="32" class="e5p-line" style="stroke-width:12;stroke-dasharray:11 7;stroke-linecap:butt"/>' + R(-46, -24, 92, 48, 'e5p-amber', 24) + D(-20, 4, 4, 'e5p-white') + D(18, 8, 4, 'e5p-white') + D(26, -8, 3, 'e5p-white') + D(-28, -8, 3, 'e5p-white'), at(cx, 144)) +
        I(d + 1, S('M-22 -44 L-9 -22 L-14 -12 L0 -20 L12 -10 L10 -24 L22 -44 Z', 'e5p-hotbg') + D(-7, -30, 5, 'e5p-amber') + D(8, -35, 4, 'e5p-amber') + D(3, -25, 3, 'e5p-amber'), at(cx, 144)) + I(d + 2, A(cx - 26, 72, cx - 34, 102, 'e5p-deep', 6) + A(cx + 26, 72, cx + 34, 102, 'e5p-deep', 6) + L('M' + (cx - 72) + ' 172 l-6 9 M' + (cx + 72) + ' 172 l6 9 M' + (cx - 70) + ' 118 l-7 -8 M' + (cx + 70) + ' 118 l7 -8', 'e5p-hline', 4));
    }), f.foot);
  };
  CSV_DRAW['e5-anticoagulants'] = function(f){
    function dom(x, y, r, c){ return G(R(-6, -40, 12, 40, c || 'e5p-teal', 2) + D(0, -30, 2.4, 'e5p-white') + D(0, -10, 2.4, 'e5p-white') + L('M-3 -20 H3', 'e5p-wline', 2), at(x, y, 0, r)); }
    return e5pFoot(e5pTwo(f, 182, [0, 0], function(x, i, d){
      var s = I(d, L('M' + (x + 10) + ' 166 H' + (x + 162), 'e5p-mline', 3));
      if (!i) s += I(d, dom(x + 18, 160, 54, 'e5p-amber') + dom(x + 36, 160, 46, 'e5p-amber') + dom(x + 122, 164) + dom(x + 138, 164) + dom(x + 154, 164)) + I(d + 1, [0, 1].map(function(n){ var a = x + 86 + n * 18; return '<rect x="' + (a - 6) + '" y="124" width="12" height="40" rx="2" class="e5p-ring"/>' + dom(a, 88); }).join('') + A(x + 95, 120, x + 95, 94, 'e5p-deep', 6));
      else s += I(d, P('liver', x + 78, 74, 1.75)) + I(d + 1, dom(x + 24, 164) + dom(x + 42, 164) + [66, 90, 114, 138].map(function(q){ return '<rect x="' + (x + q - 6) + '" y="124" width="12" height="40" rx="2" class="e5p-ring"/>'; }).join('') + P('cross', x + 102, 114, .46));
      return s + I(d + 2, P(i ? 'calendar' : 'clock', x + 44, 189, .5) + T(x + 66, 194, f[i ? 'b' : 'a'].lab, {a:'start', c:'csv-th'}));
    }), f.foot, 1);
  };
  CSV_DRAW['e5-half-life'] = function(f){
    return e5pFoot(e5pOne(196, 0, [1, .5, .25, .125].map(function(v, i){
      var cx = 48 + i * 88, h = 96 * v, w = 25 + 7 * v;
      return I(i * 2, S('M' + (cx - 34) + ' 46 H' + (cx + 34) + ' L' + (cx + 25) + ' 150 H' + (cx - 25) + ' Z', 'e5p-white') + S('M' + (cx - w) + ' ' + (150 - h) + ' H' + (cx + w) + ' L' + (cx + 25) + ' 150 H' + (cx - 25) + ' Z', 'e5p-gold') + L('M' + (cx - 34) + ' 46 L' + (cx - 25) + ' 150 H' + (cx + 25) + ' L' + (cx + 34) + ' 46') + T(cx, 32, f.left[i], {fs:16, c:'csv-th'}) + T(cx, 174, f.time[i], {c:'csv-t'})) +
        (i < 3 ? I(i * 2 + 1, A(cx + 34, 190, cx + 56, 190, 'e5p-deep', 6)) : '');
    }).join('')), f.foot);
  };
  CSV_DRAW['e5-bb-acei'] = function(f){
    return e5pTwo(f, 178, [0, 0], function(x, i, d){
      var cx = x + 86;
      if (!i) return I(d, P('heart', cx, 142, 2)) + I(d + 1, S('M' + (cx - 28) + ' 146 V132 A28 28 0 0 1 ' + (cx + 28) + ' 132 V146 Z', 'e5p-white') + R(cx - 15, 130, 30, 17, 'e5p-amber', 5) + R(cx - 34, 144, 68, 11, 'e5p-deep', 5) + L('M' + (cx - 28) + ' 146 V132 A28 28 0 0 1 ' + (cx + 28) + ' 132 V144', '', 3)) +
        I(d + 2, [[-42, 74], [40, 70], [2, 66]].map(function(q){ return '<rect x="-6" y="-6" width="12" height="12" rx="2" class="e5p-stone" transform="translate(' + (cx + q[0]) + ' ' + q[1] + ') rotate(45)"/>'; }).join('') + T(cx, 50, f.a.lab, {c:'csv-tc'}));
      return I(d, D(cx, 124, 68, 'e5p-deep') + D(cx, 124, 58, 'e5p-white') + D(cx, 124, 54, 'e5p-soft')) + I(d + 1, '<circle cx="' + cx + '" cy="124" r="24" class="e5p-ring"/>' + [0, 60, 120, 180, 240, 300].map(function(a){ return G(A(27, 0, 52, 0, 'e5p-teal', 7), at(cx, 124, 0, a)); }).join('')) + T(cx, 129, f.b.lab, {c:'csv-t'});
    });
  };
  CSV_DRAW['e5-insulin-types'] = function(f){
    var W = ['M132 0 C140 0 140 -40 146 -40 C154 -40 156 0 176 0 Z', 'M136 0 C146 0 148 -34 158 -34 C172 -34 178 0 206 0 Z', 'M148 0 C166 0 178 -30 204 -30 C232 -30 242 0 286 0 Z', 'M148 0 C156 0 156 -12 168 -12 H330 C338 -12 340 -8 342 0 Z'], K = [[146, -40], [158, -34], [204, -30]];
    var s = f.rows.map(function(t, i){ var y = 62 + i * 58; return I(i * 2, T(16, y - 6, t, {a:'start', c:'csv-th'}) + S(W[i], 'e5p-teal') .replace('/>', ' transform="translate(0 ' + y + ')"/>') + L('M130 ' + y + ' H344', 'e5p-mline', 2)) + (K[i] ? I(i * 2 + 1, D(K[i][0], y + K[i][1], 7, 'e5p-stone')) : ''); }).join('');
    s += I(8, A(130, 254, 344, 254, 'e5p-deep', 4) + T(16, 259, f.time, {a:'start', c:'csv-tm'}));
    var y = 286;
    return e5pFoot({h:y + 8, s:e5pOne(264, 0, s).s + D(88, y, 7, 'e5p-stone') + T(102, y + 5, f.peak, {a:'start', c:'csv-tc'})}, f.foot, 1);
  };
  CSV_DRAW['e5-digoxin'] = function(f){
    return e5pFoot(e5pTwo(f, 172, [1, 0], function(x, i, d){
      var c = i ? 'e5p-teal' : 'e5p-amber', o = i ? 34 : 20, s;
      function beat(n, w, h){ var p = 'M' + (x + 14) + ' 74'; for (var k = 0; k < n; k++) p += ' h' + w + ' l5 -' + h + ' l5 ' + h; return p + ' H' + (x + 158); }
      s = I(d, R(x + 8, 38, 156, 46, 'e5p-white', 10) + L(beat(i ? 3 : 7, i ? 32 : 9, i ? 30 : 11), i ? 'e5p-tline' : 'e5p-hline', 3));
      s += I(d, D(x + 82, 112, 10, c) + L('M' + (x + 80) + ' 128 L' + (x + 70) + ' 156', 'e5p-sline ' + c + 's', 16) + L('M' + (x + 80) + ' 132 L' + (x + 102) + ' 146', 'e5p-sline ' + c + 's', 7) + S('M' + (x + 22) + ' 154 H' + (x + 146) + ' C' + (x + 140) + ' 172 ' + (x + 128) + ' 178 ' + (x + 116) + ' 178 H' + (x + 50) + ' C' + (x + 36) + ' 178 ' + (x + 26) + ' 170 ' + (x + 22) + ' 154 Z', 'e5p-deep'));
      s += I(d + 1, L('M' + (x + 100) + ' 145 L' + (x + 128) + ' 184', 'e5p-mline', 5) + E(x + 130, 187, i ? 13 : 8, i ? 6 : 4, 'e5p-muted', 54));
      return s + I(d + 2, L('M' + (x + 10) + ' 192 q8 -7 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0', 'e5p-tline', 3));
    }), f.foot, 1);
  };
  CSV_DRAW['e5-diuretics'] = function(f){
    var way = 'M50 62 H96 Q112 62 112 78 V204 Q112 224 132 224 Q152 224 152 204 V78 Q152 62 168 62 H238 Q258 62 258 82 V224';
    function stop(x, y, r, c){ return D(x, y, r + 3, 'e5p-white') + D(x, y, r, c) + L('M' + (x - r * .5) + ' ' + y + ' H' + (x + r * .5), 'e5p-wline', r * .32); }
    var s = I(0, L(way, 'e5p-line', 24) + L(way, 'e5p-sline e5p-golds', 17) + D(44, 62, 27, 'e5p-deep') + L('M32 54 q6 -8 12 0 t12 0 M32 68 q6 -8 12 0 t12 0', 'e5p-wline', 3)) + I(1, A(258, 238, 258, 266, 'e5p-deep', 9) + T(276, 258, f.out, {a:'start', c:'csv-tm'}));
    s += I(2, stop(152, 136, 21, 'e5p-amber') + T(180, 132, f.a.t, {a:'start', c:'csv-tc'}) + T(180, 151, f.a.cap, {a:'start', c:'csv-t'}));
    s += I(4, stop(204, 62, 16, 'e5p-amber') + T(204, 34, f.b.t, {c:'csv-tc'}));
    s += I(6, stop(258, 176, 12, 'e5p-teal') + T(277, 164, f.c.t, {a:'start', c:'csv-th'}) + T(277, 200, f.c.cap, {a:'start', c:'csv-t'}));
    var out = e5pOne(268, 0, s), y = out.h + 14;
    out.s += D(28, y, 7, 'e5p-amber') + T(42, y + 5, f.lose, {a:'start', c:'csv-tc'}) + D(198, y, 7, 'e5p-teal') + T(212, y + 5, f.keep, {a:'start', c:'csv-th'});
    return {h:y + 14, s:out.s};
  };
  CSV_DRAW['e5-antiseizure'] = function(f){
    return e5pTwo(f, 184, [0, 1], function(x, i, d){
      var cx = x + 86, s = i ? I(d + 1, S('M-60 -34 C-62 -52 -44 -58 -36 -50 C-30 -64 -10 -64 -4 -52 C6 -66 28 -62 30 -50 C44 -58 62 -50 60 -34 C66 -22 66 -8 60 -2 C54 -8 56 -22 50 -28 H-50 C-54 -18 -52 2 -60 8 C-68 0 -66 -22 -60 -34 Z', 'e5p-gold') + D(-44, -68, 5, 'e5p-gold') + D(14, -72, 6, 'e5p-gold') + D(48, -66, 4, 'e5p-gold'), at(cx, 118)) : '';
      s = I(d, R(cx - 50, 92, 100, 66, 'e5p-teal', 12) + R(cx - 66, 104, 20, 9, 'e5p-deep', 4) + R(cx + 46, 104, 20, 9, 'e5p-deep', 4) + R(cx - 54, 86, 108, 10, 'e5p-deep', 4) + P('brain', cx, 127, .8, {c:'e5p-soft'})) + s;
      s += I(d, L('M' + (cx - 58) + ' 166 H' + (cx + 58), 'e5p-mline', 5));
      return s + I(d + 1, (i ? [-46, -23, 0, 23, 46] : [-28, 0, 28]).map(function(q){ return P('fire', cx + q, i ? 188 : 183, i ? .68 : .34, {c:'e5p-amber'}); }).join(''));
    });
  };
})();

"use strict";
(function(){
  var P = e5pPart, S = e5pShape, L = e5pLine, R = csvRect, D = e5pDot, A = e5pArrow, T = e5pLab, I = e5pIn;
  function map(a, fn){ return a.map(fn).join(''); }
  CSV_DRAW['e5-vanco-gent'] = function(f){
    return e5pFoot(e5pTwo(f, 182, [0, 1], function(x, i, d){
      var l = x + 11, w = 80, b = 200, h = i ? 78 : 24, top = b - h, s = '';
      s += I(d, S('M' + l + ' 48 H' + (l + w) + ' V182 Q' + (l + w) + ' 202 ' + (l + w - 20) + ' 202 H' + (l + 20) + ' Q' + l + ' 202 ' + l + ' 182 Z', 'e5p-white'));
      s += I(d + 1, S('M' + l + ' ' + top + ' H' + (l + w) + ' V182 Q' + (l + w) + ' 202 ' + (l + w - 20) + ' 202 H' + (l + 20) + ' Q' + l + ' 202 ' + l + ' 182 Z', i ? 'e5p-amber' : 'e5p-deep') + (i ? T(l + 40, 166, f.left, {c:'csv-tw'}) : ''));
      s += I(d + 2, R(l, top - 48, w, 46, i ? 'e5p-gold' : 'e5p-teal', 0) + T(l + 40, top - (i ? 10 : 20), f.next, {c:i ? 'e5p-onpus' : 'csv-tw'}));
      s += I(d, L('M' + (l - 5) + ' 48 H' + l + ' V182 Q' + l + ' 202 ' + (l + 20) + ' 202 H' + (l + w - 20) + ' Q' + (l + w) + ' 202 ' + (l + w) + ' 182 V48 H' + (l + w + 5)));
      s += I(d + 1, '<path d="M' + (x + 8) + ' 94 H' + (x + 166) + '" class="e5p-ring"/>' + T(x + 131, 86, f.over, {c:'csv-tc'}));
      return s + P('kidney', x + 131, 128, .72, {c:i ? 'e5p-amber' : 'e5p-teal', d:d + 3}) + P('ear', x + 132, 178, .72, {c:i ? 'e5p-amber' : 'e5p-teal', d:d + 3});
    }), f.foot, 1);
  };
  CSV_DRAW['e5-inhalers'] = function(f){
    var out = e5pTwo(f, 208, [0, 0], function(x, i, d){
      var c = x + 86;
      function air(y, a, b, o, calm){ return D(c, y, a, 'e5p-teal') + D(c, y, b, calm ? 'e5p-soft' : 'e5p-amber') + D(c, y, o, 'e5p-white'); }
      return I(d, air(80, 38, 27, 8)) + I(d + 1, A(c, 124, c, 146, 'e5p-deep', 9)) + P(i ? 'calendar' : 'clock', c + 46, 134, .6, {d:d + 1}) + I(d + 2, i ? air(192, 38, 31, 26, 1) : air(192, 41, 36, 22));
    }), y = out.h + 12;
    out.s += D(146, y, 7, 'e5p-amber') + T(160, y + 5, f.dot, {a:'start', c:'csv-tm'});
    return e5pFoot({h:y + 12, s:out.s}, f.foot);
  };
  CSV_DRAW['e5-anticholinergic'] = function(f){
    var s = I(0, S('M166 88 H194 V104 C226 106 240 116 243 140 L249 226 Q249 236 240 236 Q232 236 231 226 L224 158 V292 H136 V158 L129 226 Q128 236 120 236 Q111 236 111 226 L117 140 C120 116 134 106 166 104 Z', 'e5p-white') + L('M166 92 V104 C134 106 120 116 117 140 L111 226 Q111 236 120 236 Q128 236 129 226 L136 158 V292 M194 92 V104 C226 106 240 116 243 140 L249 226 Q249 236 240 236 Q232 236 231 226 L224 158 V292') + D(180, 56, 40, 'e5p-white') + '<circle cx="180" cy="56" r="40" class="e5p-line"/>');
    s += I(1, map([164, 196], function(x){ return D(x, 50, 9, 'e5p-soft') + D(x, 50, 5, 'e5p-amber') + '<circle cx="' + x + '" cy="50" r="10" class="e5p-ring"/>'; }) + L('M168 76 H192', 'e5p-hline', 5));
    s += P('heart', 192, 144, .72, {c:'e5p-amber', d:1}) + P('gut', 180, 200, .95, {c:'e5p-amber', d:1}) + P('bladder', 180, 264, .8, {c:'e5p-amber', d:1});
    s += I(2, e5pPoint(56, 41, f.eye, 88, 46, 152, 50) + e5pPoint(302, 81, f.mouth, 260, 76, 198, 76) + e5pPoint(302, 149, f.heart, 260, 144, 215, 144) + e5pPoint(56, 137, f.sweat, 98, 132, 116, 140) + e5pPoint(54, 217, f.gut, 101, 211, 148, 203) + e5pPoint(299, 266, f.bladder, 244, 262, 200, 262));
    return e5pFoot(e5pOne(290, 0, s), f.foot, 1);
  };
  CSV_DRAW['e5-antidotes'] = function(f){
    var K = ['M0 -11 A11 11 0 1 1 0 11 A11 11 0 1 1 0 -11 Z', 'M-12 0 L10 -12 V12 Z', 'M-10 -10 H10 V10 H-10 Z', 'M0 -13 L13 0 L0 13 L-13 0 Z', 'M-4 -12 H4 V-4 H12 V4 H4 V12 H-4 V4 H-12 V-4 H-4 Z', 'M-12 -12 H-2 V-5 H12 V5 H-2 V12 H-12 Z'];
    var s = T(86, 16, f.l, {fs:16, c:'csv-tc'}) + T(276, 16, f.r, {fs:16, c:'csv-th'});
    s += map(f.rows, function(r, i){
      var y = 46 + i * 46;
      return I(i, R(4, y - 20, 170, 40, 'e5p-amber', 10) + R(150, y - 4, 26, 8, 'e5p-white', 0) + '<g transform="translate(148 ' + y + ') scale(1.18)">' + S(K[i], 'e5p-white') + '</g>' + T(70, y + 5, r[0], {c:'csv-tw'})) +
        I(i + 2, R(212, y - 20, 144, 40, 'e5p-teal', 10) + R(194, y - 3, 20, 6, 'e5p-teal', 0) + '<g transform="translate(192 ' + y + ')">' + S(K[i], 'e5p-teal') + '</g>' + T(286, y + 5, r[1], {c:'csv-tw'}));
    });
    return e5pFoot({h:300, s:s}, f.foot, 1);
  };
  CSV_DRAW['e5-chemo'] = function(f){
    var X = [50, 137, 223, 310], art = [
      S('M0 -8 C-6 -20 -28 -18 -29 0 C-28 18 -6 20 0 8 C6 20 28 18 29 0 C28 -18 6 -20 0 -8 Z', 'e5p-hotbg') + L('M0 -8 C-6 -20 -28 -18 -29 0 C-28 18 -6 20 0 8 C6 20 28 18 29 0 C28 -18 6 -20 0 -8 Z', 'e5p-hline') + D(-15, 0, 7, 'e5p-amber') + D(15, 0, 7, 'e5p-amber'),
      S('M-31 -4 H31 A31 31 0 0 1 -31 -4 Z', 'e5p-soft') + L('M-31 -4 H31', 'e5p-line') + L('M0 14 C-2 -6 2 -14 10 -26 M-17 10 C-18 -4 -16 -12 -10 -22 M17 10 C16 -4 18 -10 22 -18', 'e5p-line', 3) + D(0, 15, 6, 'e5p-teal') + D(-17, 11, 5, 'e5p-teal') + D(17, 11, 5, 'e5p-teal'),
      S('M-30 8 H-25 V-10 Q-19 -20 -13 -10 V8 H-6 V-12 Q0 -22 6 -12 V8 H13 V-10 Q19 -20 25 -10 V8 H30 A31 31 0 0 1 -30 8 Z', 'e5p-teal') + map([-19, 0, 19], function(x){ return L('M' + x + ' -6 V6', 'e5p-wline', 2.4); }),
      '<g transform="rotate(-35)">' + S('M-14 -10 H14 C14 -20 29 -19 27 -8 C33 -3 33 3 27 8 C29 19 14 20 14 10 H-14 C-14 20 -29 19 -27 8 C-33 3 -33 -3 -27 -8 C-29 -19 -14 -20 -14 -10 Z', 'e5p-teal') + R(-19, -5, 38, 10, 'e5p-gold', 5) + '</g>'];
    var s = P('ivbag', 180, 44, 1.15, {d:0}) + I(1, L('M50 96 H310 M180 78 V96'));
    s += map(X, function(x, i){ return I(1, A(x, 95, x, 113, 'e5p-deep', 5)) + I(2 + i, D(x, 152, 37, 'e5p-white') + '<circle cx="' + x + '" cy="152" r="37" class="' + (i ? 'e5p-line' : 'e5p-hline') + '"/>' + '<g transform="translate(' + x + ' 152)">' + art[i] + '</g>') + T(x, 211, f.c[i], {c:i ? 'csv-tb' : 'csv-tc'}); });
    return e5pFoot(e5pOne(240, 0, s), f.foot, 1);
  };
  CSV_DRAW['e5-clot-drugs'] = function(f){
    function chip(x, y, r){ return D(x, y, r || 8, 'e5p-white') + D(x, y, (r || 8) - 1.5, 'e5p-teal'); }
    var out = e5pThree(f.c, 122, [0, 0, 0], function(x, i, d){
      var s = I(d, S('M' + (x + 8) + ' 98 H' + (x + 32) + ' L' + (x + 44) + ' 128 H' + (x + 68) + ' L' + (x + 80) + ' 98 H' + (x + 104) + ' V144 H' + (x + 8) + ' Z', 'e5p-deep') + L('M' + (x + 9) + ' 113 H' + (x + 37) + ' M' + (x + 75) + ' 113 H' + (x + 103) + ' M' + (x + 9) + ' 134 H' + (x + 103) + ' M' + (x + 22) + ' 99 V113 M' + (x + 90) + ' 99 V113 M' + (x + 32) + ' 114 V133 M' + (x + 80) + ' 114 V133', 'e5p-wline', 1.6));
      var pack = [[47, 119], [64, 120], [41, 105], [56, 107], [71, 105]];
      if (!i) return s + I(d + 1, map([[24, 84], [48, 62], [70, 78], [92, 58]], function(p){ return chip(x + p[0], p[1], 9); }) + L('M' + (x + 12) + ' 66 Q' + (x + 26) + ' 42 ' + (x + 44) + ' 46 M' + (x + 62) + ' 62 Q' + (x + 74) + ' 42 ' + (x + 88) + ' 43 M' + (x + 82) + ' 86 Q' + (x + 94) + ' 84 ' + (x + 100) + ' 76', 'e5p-mline', 2.4));
      s += I(d + 1, map(pack, function(p){ return chip(x + p[0], p[1], 9); }));
      if (i === 1) return s + I(d + 2, '<path d="M' + (x + 22) + ' 96 Q' + (x + 56) + ' 66 ' + (x + 90) + ' 96" class="e5p-ring"/>' + L('M' + (x + 16) + ' 62 q8 -10 16 0 t16 0 M' + (x + 72) + ' 52 q7 -9 14 0 t14 0', 'e5p-hline', 2.6)) + P('cross', x + 57, 54, .5, {d:d + 2});
      return s + I(d + 2, L('M' + (x + 20) + ' 97 Q' + (x + 36) + ' 78 ' + (x + 56) + ' 79 M' + (x + 24) + ' 98 L' + (x + 44) + ' 80 M' + (x + 36) + ' 97 L' + (x + 56) + ' 82 M' + (x + 30) + ' 87 L' + (x + 44) + ' 98 M' + (x + 42) + ' 81 L' + (x + 57) + ' 96', 'e5p-hline', 2.6) + L('M' + (x + 68) + ' 80 l7 -6 M' + (x + 80) + ' 88 l8 -4 M' + (x + 76) + ' 62 l5 -7 M' + (x + 92) + ' 70 l7 -4 M' + (x + 60) + ' 66 l3 -7', 'e5p-hline', 2.6) + chip(x + 86, 48, 7) + chip(x + 66, 46, 6) + chip(x + 100, 86, 5));
    }), y = out.h + 12;
    out.s += chip(100, y, 8) + T(113, y + 5, f.chip, {a:'start', c:'csv-tm'}) + L('M200 ' + (y + 3) + ' q6 -9 12 0 t12 0', 'e5p-hline', 2.6) + T(232, y + 5, f.mesh, {a:'start', c:'csv-tm'});
    return e5pFoot({h:y + 12, s:out.s}, f.foot, 1);
  };
  CSV_DRAW['e5-first-pass'] = function(f){
    function dose(x, y, n){ return map([[-9, -20], [9, -20], [-9, -4], [9, -4], [-9, 12], [9, 12]].slice(0, n), function(p){ return D(x + p[0], y + p[1] + 4, 6, 'e5p-oxy'); }); }
    function blood(y, n){ return '<path d="M254 ' + y + ' H356" class="e5p-vessel" style="stroke-width:44"/>' + map([[268, 9], [284, -9], [300, 9], [316, -9], [332, 9], [268, -9]].slice(0, n), function(p){ return D(p[0], y + p[1], 6, 'e5p-oxy'); }) + L('M343 ' + (y - 6) + ' l6 6 l-6 6', 'e5p-flow'); }
    var s = T(180, 18, f.a, {fs:17, c:'csv-th'}) + I(0, R(4, 28, 352, 132, 'e5p-bg', 18));
    s += I(1, dose(28, 82, 6) + A(48, 82, 66, 82, 'e5p-deep', 6)) + I(2, P('gut', 97, 82, .95) + T(97, 130, f.gut) + A(128, 82, 146, 82, 'e5p-deep', 6)) + I(3, P('liver', 190, 80, 1.25) + T(190, 48, f.liver) + A(230, 82, 250, 82, 'e5p-deep', 6));
    s += I(4, A(180, 108, 180, 128, 'csv-hotfill', 6) + map([[198, 114], [210, 122], [196, 128]], function(p){ return D(p[0], p[1], 6, 'e5p-amber'); }) + T(192, 150, f.tax, {c:'csv-tc'})) + I(5, blood(82, 3) + T(304, 124, f.blood));
    s += T(180, 186, f.b, {fs:17, c:'csv-th'}) + I(6, R(4, 198, 352, 88, 'e5p-bg', 18) + dose(28, 234, 6)) + I(7, A(48, 234, 250, 234, 'e5p-deep', 8)) + I(8, blood(234, 6) + T(304, 276, f.blood));
    return e5pFoot({h:288, s:s}, f.foot);
  };
  CSV_DRAW['e5-narrow-index'] = function(f){
    var cx = 206, cy = 142;
    function arc(a, b, c){ function p(q){ q = q * Math.PI / 180; return (cx + 62 * Math.sin(q)).toFixed(1) + ' ' + (cy - 62 * Math.cos(q)).toFixed(1); } return '<path d="M' + p(a) + ' A62 62 0 0 1 ' + p(b) + '" class="' + c + '" style="stroke-width:26;stroke-linecap:butt"/>'; }
    var s = I(0, L('M206 70 V40 Q206 22 188 22 H86 Q70 22 70 38 V46', 'e5p-line', 9) + S('M54 46 H86 L100 66 H40 Z', 'e5p-deep'));
    s += I(1, map([[48, 78], [70, 84], [92, 78], [40, 104], [62, 110], [84, 108], [102, 104], [48, 132], [72, 138], [96, 134]], function(p){ return P('drop', p[0], p[1], .24); }));
    s += I(1, D(cx, cy, 78, 'e5p-white') + arc(-150, -9, 'e5p-mline') + arc(9, 150, 'e5p-hline') + '<circle cx="' + cx + '" cy="' + cy + '" r="78" class="e5p-line"/>') + I(2, arc(-9, 9, 'e5p-tline'));
    s += I(3, S('M' + (cx - 5) + ' ' + (cy - 44) + ' H' + (cx + 5) + ' L' + (cx + 13) + ' ' + cy + ' H' + (cx - 13) + ' Z', 'e5p-deep') + D(cx, cy, 20, 'e5p-deep') + D(cx, cy, 7, 'e5p-white'));
    s += I(4, e5pPoint(302, 46, f.ok, 262, 42, 212, 76, {c:'csv-th'}) + T(92, 236, f.lo, {fs:16}) + T(92, 255, f.lo2, {c:'csv-t'}) + T(268, 236, f.hi, {fs:16, c:'csv-tc'}) + T(268, 255, f.hi2, {c:'csv-t'}));
    s += I(4, '<path d="M108 218 L140 190 M256 218 L262 198" class="e5p-lead"/>');
    return e5pFoot(e5pOne(264, 0, s), f.foot);
  };
  CSV_DRAW['e5-nsaids'] = function(f){
    var X = [50, 136, 223, 310], s = I(0, R(20, 22, 44, 52, 'e5p-white', 7) + '<rect x="20" y="22" width="44" height="52" rx="7" class="e5p-line"/>' + R(33, 36, 5, 14, 'e5p-ink', 1) + R(46, 36, 5, 14, 'e5p-ink', 1) + D(42, 61, 3.5, 'e5p-ink'));
    s += I(1, A(72, 48, 98, 48, 'csv-hotfill', 9) + R(104, 38, 14, 5, 'e5p-ink', 1) + R(104, 53, 14, 5, 'e5p-ink', 1) + S('M116 32 H132 Q146 34 146 48 Q146 62 132 64 H116 Z', 'e5p-amber') + L('M146 48 H156 C176 48 176 62 176 74 V100', 'e5p-line', 5) + T(198, 44, f.plug, {a:'start', c:'csv-tc'}));
    s += I(1, map(X, function(x){ return L('M' + x + ' 116 V152', 'e5p-line', 4); }) + R(20, 96, 320, 32, 'e5p-deep', 9) + map(X, function(x){ return R(x - 12, 103, 24, 18, 'e5p-white', 5) + D(x - 4, 112, 2.4, 'e5p-ink') + D(x + 4, 112, 2.4, 'e5p-ink'); }));
    s += I(2, L('M66 159 L78 140', 'e5p-line', 3) + R(20, 158, 60, 40, 'e5p-teal', 7) + D(39, 178, 13, 'e5p-white') + D(39, 178, 6, 'e5p-teal') + L('M60 170 H72 M60 178 H72 M60 186 H72', 'e5p-wline', 3));
    s += P('stomach', 136, 178, .85, {c:'e5p-amber', d:3}) + I(3, D(144, 180, 4.5, 'e5p-white') + D(133, 189, 3.5, 'e5p-white') + D(151, 169, 3.5, 'e5p-white')) + P('kidney', 223, 178, .85, {c:'e5p-amber', d:4}) + P('drop', 310, 178, .85, {c:'e5p-amber', d:5});
    return e5pOne(272, 0, s + map(f.c, function(t, i){ return T(X[i], 223, t, {c:i ? 'csv-tc' : 'csv-th'}); }));
  };
  CSV_DRAW['e5-ssris'] = function(f){
    return e5pFoot(e5pThree(f.c, 130, [0, 0, 0], function(x, i, d){
      return I(d, S('M' + (x + 78) + ' 46 H' + (x + 90) + ' V72 H' + (x + 78) + ' Z M' + (x + 56) + ' 38 L' + (x + 110) + ' 82 H' + (x + 2) + ' Z', 'e5p-deep') + R(x + 7, 80, 98, 72, 'e5p-white', 0)) + P('fire', x + 56, 65, .4, {c:'e5p-gold', d:d}) +
        I(d + 1, (i > 1 ? R(x + 7, 80, 98, 36, 'e5p-gold', 0) : '') + (i ? R(x + 7, 116, 98, 36, 'e5p-gold', 0) : '')) + I(d, L('M' + (x + 7) + ' 82 V152 H' + (x + 105) + ' V82 M' + (x + 7) + ' 116 H' + (x + 105))) +
        I(d + 1, T(x + 56, 104, f.up, {c:i > 1 ? 'e5p-onpus' : 'csv-tm'}) + T(x + 56, 139, f.down, {c:i ? 'e5p-onpus' : 'csv-tm'}));
    }), f.foot, 1);
  };
  CSV_DRAW['e5-tolerance'] = function(f){
    function mug(x, y, k, empty){ return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + S('M-18 -14 H14 V10 Q14 18 6 18 H-10 Q-18 18 -18 10 Z', empty ? 'e5p-white' : 'e5p-teal') + L('M-18 -14 H14 V10 Q14 18 6 18 H-10 Q-18 18 -18 10 Z M14 -8 H20 Q26 -8 26 0 Q26 8 20 8 H14', 'e5p-line', 3) + (empty ? '' : L('M-9 -20 q-4 -5 0 -9 M4 -20 q-4 -5 0 -9', 'e5p-line', 2.4)) + '</g>'; }
    return e5pFoot(e5pThree(f.c, 136, [0, 0, 1], function(x, i, d){
      if (!i) return I(d, mug(x + 53, 68, .85)) + I(d + 1, A(x + 56, 92, x + 56, 112, 'e5p-deep', 7)) + I(d + 2, mug(x + 28, 141, .85) + mug(x + 78, 141, .85));
      if (i === 1) return P('person', x + 36, 119, 1, {d:d}) + I(d + 1, L('M' + (x + 15) + ' 88 l-6 -7 l8 -5 l-6 -8 M' + (x + 37) + ' 80 l-5 -8 l9 -4 l-5 -9 M' + (x + 58) + ' 88 l0 -8 l8 -2 l0 -9', 'e5p-hline', 3.2)) + I(d, mug(x + 86, 133, .78, 1));
      return I(d, L('M' + (x + 93) + ' 80 A42 42 0 0 0 ' + (x + 21) + ' 76 M' + (x + 19) + ' 116 A42 42 0 0 0 ' + (x + 91) + ' 120', 'e5p-hline', 6) + S('M' + (x + 11) + ' 90 L' + (x + 13) + ' 68 L' + (x + 31) + ' 80 Z M' + (x + 101) + ' 106 L' + (x + 99) + ' 128 L' + (x + 81) + ' 116 Z', 'e5p-amber')) + P('bottle', x + 56, 98, .82, {c:'e5p-amber', d:d + 1});
    }), f.foot);
  };
  CSV_DRAW['e5-cholesterol-drugs'] = function(f){
    function log(x, y, r){ return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (r || 0) + ')">' + R(-18, -7, 36, 14, 'e5p-white', 7) + R(-16.5, -5.5, 33, 11, 'e5p-amber', 5.5) + D(11, 0, 2.6, 'e5p-white') + '</g>'; }
    var s = I(0, S('M4 128 C70 118 120 138 180 128 C240 118 300 138 356 128 V206 C300 216 240 196 190 206 V262 H128 V204 C80 200 50 212 4 206 Z', 'e5p-teal') + T(272, 192, f.river, {fs:16, c:'csv-tw'}) + L('M320 187 H340 l-6 -6 M340 187 l-6 6', 'e5p-wline', 3));
    s += I(1, S('M14 70 L46 46 L78 70 Z', 'e5p-deep') + R(18, 68, 56, 48, 'e5p-deep', 0) + '<g transform="translate(46 92)">' + map([0, 45, 90, 135], function(a){ return R(-3, -20, 6, 40, 'e5p-white', 1).replace('/>', ' transform="rotate(' + a + ')"/>'); }) + D(0, 0, 16, 'e5p-white') + D(0, 0, 4, 'e5p-deep') + '</g>' + T(84, 66, f.a, {a:'start'}));
    s += I(2, log(64, 134, 20) + log(38, 160, -8) + log(86, 166, 6) + log(52, 188, 4) + log(110, 144, -6) + log(134, 178, 10) + log(180, 152, -5) + log(222, 176, 8) + log(24, 140, 8));
    s += I(3, R(112, 208, 94, 13, 'e5p-deep', 3) + R(118, 200, 8, 40, 'e5p-deep', 2) + R(192, 200, 8, 40, 'e5p-deep', 2) + log(147, 236, 90) + log(171, 240, 90) + T(212, 236, f.b, {a:'start'}));
    s += I(4, R(236, 88, 116, 13, 'e5p-deep', 3) + map([264, 320], function(x){ return L('M' + x + ' 100 V121 q0 11 -9 11 q-8 0 -8 -7', 'e5p-line', 4); }) + log(255, 118, -8) + log(311, 118, -8) + A(283, 158, 283, 134, 'e5p-white', 7) + T(294, 54, f.c));
    var y = 266;
    return {h:y + 14, s:e5pOne(240, 0, '<g transform="translate(0 -26)">' + s + '</g>').s + I(5, log(114, y, 0) + T(140, y + 5, f.dot, {a:'start', c:'csv-tm'}))};
  };
  CSV_DRAW['e5-pk-pd'] = function(f){
    function env(x, y, k, c){ return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + R(-20, -13, 40, 26, c || 'e5p-teal', 3) + L('M-18 -11 L0 3 L18 -11', 'e5p-wline', 3) + '</g>'; }
    var X = [48, 136, 224, 312], s = T(180, 18, f.a, {fs:17, c:'csv-th'}) + T(180, 38, f.a2, {c:'csv-t'}) + I(0, R(4, 48, 352, 128, 'e5p-bg', 18));
    s += I(1, env(48, 74, .8) + R(24, 92, 48, 34, 'e5p-deep', 5) + R(31, 98, 34, 5, 'e5p-white', 2) + A(77, 66, 77, 92, 'e5p-deep', 5));
    s += I(2, env(136, 94, .8) + A(136, 80, 136, 62, 'e5p-deep', 5) + A(136, 108, 136, 126, 'e5p-deep', 5) + A(117, 94, 99, 94, 'e5p-deep', 5) + A(155, 94, 173, 94, 'e5p-deep', 5));
    s += I(3, '<g transform="translate(22 11) scale(.9)">' + S('M206 86 l5 5 l6 -6 l6 6 l6 -6 l6 6 l7 -5 V108 l-6 5 l-6 -5 l-6 5 l-6 -5 l-6 5 l-6 -5 Z', 'e5p-gold') + L('M212 97 H236', 'e5p-line', 2.4) + L('M202 72 A28 28 0 0 1 246 74 M246 122 A28 28 0 0 1 202 122', 'e5p-line', 3.4) + S('M251 82 L239 79 L250 69 Z M197 114 L209 117 L198 127 Z', 'e5p-deep') + '</g>');
    s += I(4, '<g transform="rotate(14 312 70)">' + R(298, 60, 28, 18, 'e5p-gold', 2) + '</g>' + S('M292 92 H332 L328 128 H296 Z', 'e5p-deep') + R(288, 86, 48, 6, 'e5p-deep', 2) + L('M304 98 L305 121 M312 98 V121 M320 98 L319 121', 'e5p-wline', 2.4));
    s += map(f.steps, function(t, i){ return T(X[i], 145, t[0], {c:'csv-t'}) + T(X[i], 164, t[1], {c:'csv-tm'}); });
    s += T(180, 206, f.b, {fs:17, c:'csv-th'}) + T(180, 226, f.b2, {c:'csv-t'}) + I(5, R(4, 236, 352, 88, 'e5p-bg', 18));
    s += I(6, S('M58 272 L88 252 L118 272 V306 H58 Z', 'e5p-deep') + R(66, 250, 44, 40, 'e5p-white', 2) + L('M74 260 H102 M74 269 H102 M74 278 H92', 'e5p-line', 2.6) + S('M58 274 L88 294 L118 274 V310 H58 Z', 'e5p-teal')) + I(7, A(142, 280, 196, 280, 'e5p-deep', 9));
    s += P('person', 258, 286, 1, {d:8}) + I(8, L('M228 268 L217 263 M232 254 L223 246 M288 268 L299 263 M284 254 L293 246', 'e5p-line', 3.4));
    return {h:328, s:s};
  };
  CSV_DRAW['e5-agonist-antagonist'] = function(f){
    return e5pFoot(e5pTwo(f, 176, [0, 0], function(x, i, d){
      var s = I(d, R(x + 14, 44, 104, 146, 'e5p-deep', 4) + R(x + 22, 52, 88, 138, 'e5p-white', 0));
      if (!i) return s + I(d + 1, S('M' + (x + 22) + ' 52 L' + (x + 62) + ' 64 V200 L' + (x + 22) + ' 190 Z', 'e5p-teal') + D(x + 52, 130, 8, 'e5p-white')) + P('key', x + 78, 130, .95, {c:'e5p-deep', rot:-45, flip:true, d:d + 2}) + I(d + 2, L('M' + (x + 124) + ' 146 A34 34 0 0 0 ' + (x + 124) + ' 112', 'e5p-tline', 4.5) + S('M' + (x + 116) + ' 116 L' + (x + 121) + ' 101 L' + (x + 133) + ' 112 Z', 'e5p-teal') + T(x + 144, 92, f.k, {c:'csv-th'}));
      return s + I(d + 1, R(x + 24, 54, 84, 136, 'e5p-teal', 0) + L('M' + (x + 36) + ' 68 H' + (x + 72) + ' V176 H' + (x + 36) + ' Z', 'e5p-wline', 2)) + I(d + 2, D(x + 92, 130, 13, 'e5p-white') + D(x + 92, 130, 9, 'e5p-deep') + e5pPoint(x + 144, 77, f.p, x + 126, 80, x + 96, 124, {c:'csv-th'})) + P('key', x + 139, 130, .8, {c:'e5p-amber', rot:-45, flip:true, d:d + 3}) + P('cross', x + 142, 170, .5, {d:d + 3});
    }), f.foot);
  };
  function truck(x, y, k, c, load){ return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + R(-30, -20, 38, 32, c, 3) + S('M10 -11 H20 L30 0 V12 H10 Z', c) + S('M14 -7 H18.5 L24 0 H14 Z', 'e5p-white') + (load || '') + D(-18, 14, 8, 'e5p-white') + D(-18, 14, 6, 'e5p-ink') + D(18, 14, 8, 'e5p-white') + D(18, 14, 6, 'e5p-ink') + '</g>'; }
  function loaf(x, y, k){ return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + S('M-14 8 V-2 C-20 -12 20 -12 14 -2 V8 Z', 'e5p-gold') + L('M-6 -5 L-4 0 M2 -6 L4 -1', 'e5p-line', 1.8) + '</g>'; }
  CSV_DRAW['e5-steroids'] = function(f){
    return e5pFoot(e5pThree(f.c, 158, [0, 1, 0], function(x, i, d){
      var s = I(d, R(x + 14, 62, 84, 64, 'e5p-deep', 3) + map([0, 1, 2, 3, 4, 5], function(j){ return S('M' + (x + 8 + j * 16) + ' 46 H' + (x + 24 + j * 16) + ' V62 A8 8 0 0 1 ' + (x + 8 + j * 16) + ' 62 Z', j % 2 ? 'e5p-white' : 'e5p-teal'); }) + S('M' + (x + 32) + ' 120 V98 A24 24 0 0 1 ' + (x + 80) + ' 98 V120 Z', 'e5p-white'));
      s += i === 2 ? P('fire', x + 56, 101, .58, {c:'e5p-amber', d:d + 1}) : I(d + 1, L('M' + (x + 42) + ' 114 H' + (x + 70) + ' M' + (x + 46) + ' 107 H' + (x + 66), 'e5p-mline', 4));
      if (i === 1) return s + I(d + 2, '<path d="M' + (x + 24) + ' 140 H' + (x + 64) + ' V150 H' + (x + 76) + ' L' + (x + 86) + ' 160 V172 H' + (x + 24) + ' Z" class="e5p-ring"/>') + P('cross', x + 48, 157, .42, {d:d + 2});
      return s + I(d + 2, i ? truck(x + 56, 164, .72, 'e5p-teal', loaf(-11, -3, .8)) : truck(x + 56, 158, 1.25, 'e5p-teal', loaf(-20, -10, .55) + loaf(-3, -10, .55) + loaf(-20, 2, .55) + loaf(-3, 2, .55)));
    }), f.foot);
  };
  CSV_DRAW['e5-nitroglycerin'] = function(f){
    return e5pFoot(e5pTwo(f, 196, [1, 0], function(x, i, d){
      var c = x + 86, w = i ? 38 : 12, y = 184;
      return P('heart', c, 82, 1.6, {c:'e5p-teal', d:d}) + I(d + 1, L('M' + c + ' 64 C' + (c - 6) + ' 78 ' + (c - 27) + ' 68 ' + (c - 29) + ' 90 M' + c + ' 64 C' + (c + 3) + ' 82 ' + (c - 4) + ' 94 ' + c + ' 110 M' + c + ' 64 C' + (c + 6) + ' 78 ' + (c + 27) + ' 68 ' + (c + 29) + ' 90', 'e5p-wline', i ? 7 : 2)) +
        I(d + 1, L('M' + (x + 3) + ' ' + y + ' H' + (x + 169), 'e5p-line', w + 7).replace('style="', 'style="stroke-linecap:butt;') + L('M' + (x + 3) + ' ' + y + ' H' + (x + 169), 'e5p-sline ' + (i ? 'e5p-teals' : 'e5p-ambers'), w).replace('style="', 'style="stroke-linecap:butt;')) +
        I(d + 2, A(c, i ? 159 : 172, c, i ? 137 : 136, i ? 'e5p-deep' : 'csv-hotfill', i ? 6 : 16)) + (i ? '' : I(d + 2, L('M' + (c - 60) + ' 66 q-7 14 0 28 M' + (c + 60) + ' 66 q7 14 0 28', 'e5p-hline', 3.4)));
    }), f.foot, 1);
  };
  CSV_DRAW['e5-benzodiazepines'] = function(f){
    return e5pFoot(e5pThree(f.c, 126, [0, 1, 1], function(x, i, d){
      if (i === 2) return I(d, S('M' + (x + 6) + ' 84 L' + (x + 106) + ' 136 V146 H' + (x + 6) + ' Z', 'e5p-deep')) + I(d + 1, '<g transform="translate(' + (x + 50) + ' 84) rotate(27.5)">' + P('car', 0, 0, 1, {c:'e5p-teal'}) + '</g>' + A(x + 74, 64, x + 102, 79, 'csv-hotfill', 7) + L('M' + (x + 12) + ' 50 H' + (x + 30) + ' M' + (x + 8) + ' 60 H' + (x + 20), 'e5p-hline', 3));
      var a = i ? -7 : -27, k = i ? 4 : 11, top = i ? 131 : 104;
      var s = I(d, R(x + 8, 140, 96, 6, 'e5p-deep', 2) + L('M' + (x + 78) + ' 140 ' + map([1, 2, 3, 4], function(j){ return 'L' + (x + (j % 2 ? 86 : 70)) + ' ' + (140 - j * (140 - top) / 5) + ' '; }) + 'L' + (x + 78) + ' ' + top, 'e5p-mline', 3) + '<g transform="translate(' + (x + 16) + ' 137) rotate(' + a + ')">' + R(0, -10, 84, 10, 'e5p-teal', 4) + L('M14 -9 V-2 M26 -9 V-2 M38 -9 V-2 M50 -9 V-2 M62 -9 V-2', 'e5p-wline', 2.2) + '</g>' + D(x + 16, 135, 6, 'e5p-deep'));
      if (!i) return s + I(d + 1, '<g transform="translate(' + (x + 56) + ' 97) rotate(-27)">' + P('pill', 0, -4, .72, {rot:35}) + '</g>' + A(x + 46, 52, x + 46, 70, 'e5p-deep', 5));
      return s + P('pill', x + 34, 113, .66, {d:d + 1, rot:30}) + P('cup', x + 80, 102, .72, {c:'e5p-gold', d:d + 2}) + P('bottle', x + 52, 82, .72, {c:'e5p-amber', d:d + 2}) + I(d + 2, A(x + 22, 50, x + 22, 84, 'csv-hotfill', 8));
    }), f.foot);
  };
  CSV_DRAW['e5-high-alert-meds'] = function(f){
    return e5pFoot(e5pTwo(f, 158, [0, 1], function(x, i, d){
      if (!i) return I(d, S('M' + (x + 14) + ' 152 H' + (x + 82) + ' L' + (x + 86) + ' 161 L' + (x + 90) + ' 152 H' + (x + 158) + ' V178 H' + (x + 14) + ' Z', 'e5p-gold') + L('M' + (x + 26) + ' 170 H' + (x + 62) + ' M' + (x + 104) + ' 168 H' + (x + 144), 'e5p-line', 2)) + I(d + 1, '<g transform="translate(' + (x + 86) + ' 100) rotate(-14)">' + S('M-58 -10 H22 V14 H-34 C-46 12 -54 2 -58 -10 Z', 'e5p-white') + L('M-58 -10 H22 V14 H-34 C-46 12 -54 2 -58 -10 Z', 'e5p-line', 2.6) + R(20, -12, 44, 18, 'e5p-deep', 6) + D(32, -3, 2.4, 'e5p-white') + D(50, -3, 2.4, 'e5p-white') + '</g>');
      var t = ''; for (var j = 0; j < 9; j++) t += 'M' + (-66 + j * 9) + ' 11 l4 6 l4 -6 Z M' + (-66 + j * 9) + ' -11 l4 -6 l4 6 Z ';
      return I(d, S('M' + (x + 14) + ' 152 H' + (x + 58) + ' l6 8 l-6 8 l8 10 H' + (x + 14) + ' Z M' + (x + 158) + ' 152 H' + (x + 100) + ' l-5 9 l7 8 l-4 9 H' + (x + 158) + ' Z', 'e5p-gold') + L('M' + (x + 24) + ' 168 H' + (x + 50) + ' M' + (x + 112) + ' 166 H' + (x + 146), 'e5p-line', 2)) +
        I(d + 1, '<g transform="translate(' + (x + 92) + ' 90) rotate(-14)">' + S(t, 'e5p-deep') + S('M-60 -11 H22 V11 H-60 A11 11 0 0 1 -60 -11 Z', 'e5p-white') + L('M-60 -11 H22 V11 H-60 A11 11 0 0 1 -60 -11 Z', 'e5p-line', 2.6) + L('M22 -22 C30 -38 46 -38 52 -22 M58 -12 C76 -10 76 16 58 18', 'e5p-line', 7) + R(14, -24, 48, 46, 'e5p-amber', 8) + D(30, 0, 7, 'e5p-white') + '</g>') + I(d + 2, L('M' + (x + 72) + ' 146 l-8 -10 M' + (x + 82) + ' 142 l0 -11 M' + (x + 92) + ' 146 l8 -9', 'e5p-hline', 3));
    }), f.foot, 1);
  };
  CSV_DRAW['e5-adverse-reactions'] = function(f){
    return e5pFoot(e5pThree(f.c, 112, [0, 1, 1], function(x, i, d){
      var s = I(d, R(x + 6, 126, 100, 5, 'e5p-deep', 2));
      if (!i) return s + I(d + 1, truck(x + 37, 108, 1, 'e5p-teal')) + I(d + 1, '<g transform="translate(' + (x + 78) + ' 126) rotate(14)">' + R(-2.5, -36, 5, 36, 'e5p-deep', 1) + S('M-12 -36 V-50 A8 8 0 0 1 -4 -57 H8 A8 8 0 0 1 16 -50 V-36 Z', 'e5p-deep') + L('M-7 -47 H4', 'e5p-wline', 2.4) + '</g>' + L('M' + (x + 72) + ' 64 l-6 -7 M' + (x + 82) + ' 57 l-2 -9', 'e5p-line', 3));
      if (i === 1) return s + I(d + 1, R(x + 80, 56, 24, 70, 'e5p-deep', 2) + L('M' + (x + 80) + ' 74 H' + (x + 104) + ' M' + (x + 80) + ' 91 H' + (x + 104) + ' M' + (x + 80) + ' 108 H' + (x + 104) + ' M' + (x + 92) + ' 57 V74 M' + (x + 92) + ' 92 V108', 'e5p-wline', 2)) + I(d + 1, '<g transform="translate(' + (x + 46) + ' 98) rotate(14)">' + truck(0, 0, 1.05, 'e5p-amber') + '</g>') + I(d + 2, S('M' + (x + 76) + ' 70 l5 9 l10 -3 l-4 10 l8 7 l-11 2 l0 11 l-9 -7 l-9 6 l1 -11 l-10 -5 l10 -5 l-2 -10 Z', 'e5p-gold'));
      return s + I(d + 1, truck(x + 34, 110, .85, 'e5p-teal')) + P('shield', x + 84, 100, .78, {c:'e5p-amber', d:d + 2}) + P('bell', x + 84, 58, .52, {c:'e5p-amber', d:d + 2}) + I(d + 2, L('M' + (x + 64) + ' 50 q-5 7 0 15 M' + (x + 104) + ' 50 q5 7 0 15', 'e5p-hline', 3));
    }), f.foot, 1);
  };
  CSV_DRAW['e5-oral-diabetes-meds'] = function(f){
    return e5pFoot(e5pTwo(f, 218, [0, 1], function(x, i, d){
      var l = x + 34, r = x + 138, top = i ? 158 : 124, w = i ? 17 : 7, c = x + 86, s = '';
      s += P('liver', x + 38, 54, .95, {d:d}) + I(d, T(x + 38, 87, f.liver) + L('M' + (x + 60) + ' 50 H' + (x + 96) + ' Q' + (x + 104) + ' 50 ' + (x + 104) + ' 60 V66', 'e5p-line', 10) + L('M' + (x + 82) + ' 46 V38 M' + (x + (i ? 70 : 82)) + ' 38 H' + (x + 94), 'e5p-line', 4.5));
      s += I(d + 1, i ? R(x + 99, 72, 10, top - 72, 'e5p-gold', 3) : P('drop', x + 104, 84, .26, {c:'e5p-gold'}) + P('drop', x + 104, 106, .26, {c:'e5p-gold'}));
      s += I(d, S('M' + l + ' 98 H' + r + ' V182 H' + (c + w) + ' V210 H' + (c - w) + ' V182 H' + l + ' Z', 'e5p-white')) + (i ? I(d + 1, R(x + 99, 96, 10, top - 94, 'e5p-gold', 0)) : I(d + 1, P('drop', x + 104, 106, .26, {c:'e5p-gold'})));
      s += I(d + 1, S('M' + l + ' ' + top + ' H' + r + ' V182 H' + (c + w) + ' V' + (i ? 240 : 224) + ' H' + (c - w) + ' V182 H' + l + ' Z', 'e5p-gold'));
      s += I(d, L('M' + l + ' 98 V182 H' + (c - w) + ' V210 M' + r + ' 98 V182 H' + (c + w) + ' V210')) + T(x + 78, i ? 176 : 157, f.sugar, {c:'e5p-onpus'}) + T(x + 137, 206, f.drain);
      return s;
    }), f.foot, 1);
  };
  CSV_DRAW['e5-pain-types'] = function(f){
    return e5pFoot(e5pThree(f.c, 118, [0, 0, 1], function(x, i, d){
      var c = x + 56, s = '';
      if (!i) return I(d, '<g transform="translate(' + c + ' 90) rotate(-35)">' + S('M-32 -9 H32 C32 -22 50 -20 47 -8 C53 -3 53 3 47 8 C50 20 32 22 32 9 H-32 C-32 22 -50 20 -47 8 C-53 3 -53 -3 -47 -8 C-50 -20 -32 -22 -32 -9 Z', 'e5p-teal') + L('M-3 -11 L4 -4 L-4 3 L3 11', 'e5p-wline', 4) + '</g>') + I(d + 1, '<circle cx="' + c + '" cy="90" r="19" class="e5p-hline" style="stroke-width:4"/>' + A(c - 36, 50, c - 17, 72, 'csv-hotfill', 7));
      if (i === 1) return I(d, D(c, 90, 48, 'e5p-hotbg') + '<circle cx="' + c + '" cy="90" r="48" class="e5p-ring"/><circle cx="' + c + '" cy="90" r="39" class="e5p-ring"/>') + P('stomach', c, 90, 1, {d:d}) + I(d + 1, L('M' + (c - 8) + ' 98 q5 -7 10 0 t10 0', 'e5p-wline', 3.4));
      s = I(d, L('M' + (x + 3) + ' 90 H' + (x + 40) + ' M' + (x + 74) + ' 90 H' + (x + 109), 'e5p-sline e5p-teals', 20).replace('style="', 'style="stroke-linecap:butt;') + L('M' + (x + 40) + ' 84 q9 -2 12 -11 M' + (x + 40) + ' 90 H' + (x + 52) + ' M' + (x + 40) + ' 96 q9 2 11 10 M' + (x + 74) + ' 84 q-8 -2 -10 -11 M' + (x + 74) + ' 90 H' + (x + 63) + ' M' + (x + 74) + ' 96 q-8 2 -9 11', 'e5p-line', 3));
      return s + I(d + 1, S('M' + (c + 6) + ' 38 L' + (c - 10) + ' 60 H' + (c - 1) + ' L' + (c - 5) + ' 76 L' + (c + 13) + ' 54 H' + (c + 3) + ' Z', 'e5p-amber') + L('M' + (x + 24) + ' 68 l-9 -9 M' + (x + 88) + ' 68 l9 -9 M' + (x + 26) + ' 113 l-8 9 M' + (x + 86) + ' 113 l8 9 M' + c + ' 118 v12', 'e5p-hline', 3.6));
    }), f.foot);
  };
  CSV_DRAW['e5-immobility'] = function(f){
    var B = 'M92 106 C120 98 170 98 200 106 L318 110 Q326 100 334 100 Q340 102 338 116 V140 H92 Q82 140 82 123 Q82 108 92 106 Z';
    var s = I(0, R(20, 146, 326, 16, 'e5p-deep', 5) + R(14, 84, 9, 104, 'e5p-deep', 3) + R(342, 122, 9, 66, 'e5p-deep', 3) + R(28, 130, 48, 16, 'e5p-soft', 7) + '<rect x="28" y="130" width="48" height="16" rx="7" class="e5p-line"/>');
    s += I(0, D(56, 110, 22, 'e5p-white') + '<circle cx="56" cy="110" r="22" class="e5p-line"/>' + S(B, 'e5p-white') + L(B) + L('M212 117 H322', 'e5p-tline', 5));
    s += P('lungs', 112, 121, .55, {c:'e5p-amber', d:1}) + P('gut', 157, 121, .5, {c:'e5p-amber', d:1}) + P('bladder', 194, 122, .5, {c:'e5p-amber', d:1}) + I(1, R(258, 111, 20, 12, 'e5p-amber', 6) + R(171, 141, 34, 6, 'e5p-amber', 3) + S('M216 132 Q246 122 276 132 Q246 142 216 132 Z', 'e5p-amber'));
    s += I(2, e5pPoint(82, 34, f.lungs, 90, 58, 108, 104) + e5pPoint(168, 34, f.gut, 164, 58, 158, 104) + e5pPoint(243, 34, f.bladder, 232, 58, 197, 106) + e5pPoint(316, 34, f.clot, 304, 58, 270, 113));
    s += I(3, e5pPoint(116, 196, f.skin, 160, 180, 184, 146) + e5pPoint(272, 196, f.muscle, 266, 180, 250, 134));
    return e5pFoot(e5pOne(222, 0, s), f.foot);
  };
  CSV_DRAW['e5-precautions'] = function(f){
    var s = map(f.rows, function(r, i){
      var y = 4 + i * 100, a = '', b = y + 78;
      if (!i) a = P('hand', 52, y + 46, 1, {rot:62}) + P('hand', 154, y + 46, 1, {rot:-62, flip:true}) + map([[92, 24], [114, 28], [103, 64], [84, 70], [122, 68]], function(p){ return P('germ', p[0], y + p[1], .24); });
      else {
        a = L('M16 ' + b + ' H196', 'e5p-line', 3) + P('person', 40, y + 51, .88) + P('person', 170, y + 51, .88, {c:'e5p-deep'});
        if (i === 1) a += L('M58 ' + (y + 36) + ' Q82 ' + (y + 24) + ' 92 ' + (y + 60) + ' M58 ' + (y + 40) + ' Q72 ' + (y + 38) + ' 76 ' + (y + 60) + ' M58 ' + (y + 32) + ' Q96 ' + (y + 12) + ' 112 ' + (y + 58), 'e5p-mline', 1.6) + map([[76, 66], [93, 66], [113, 66], [100, 38], [84, 42]], function(p){ return P('drop', p[0], y + p[1], .3, {c:'e5p-amber'}); });
        else a += map([[62, 34], [70, 20], [76, 46], [84, 30], [92, 58], [97, 16], [104, 40], [112, 26], [118, 54], [126, 14], [132, 38], [142, 24], [146, 56], [152, 12], [188, 16], [196, 34], [196, 60], [74, 64], [178, 10], [108, 68]], function(p){ return D(p[0], y + p[1], 2.8, 'e5p-amber'); });
      }
      return I(i * 2, R(4, y, 352, 92, 'e5p-bg', 16)) + I(i * 2 + 1, a) + T(210, y + 30, r.t, {a:'start', fs:16.5, c:'csv-tc'}) + T(210, y + 52, r.cap, {a:'start', c:'csv-t'});
    });
    return e5pFoot({h:298, s:s}, f.foot);
  };
  CSV_DRAW['e5-pressure-injury'] = function(f){
    var s = map(f.st, function(t, i){
      var x = 7 + i * 88, c = x + 41, b = [0, 62, 96, 146][i], w = [0, 20, 27, 33][i];
      var a = R(x, 42, 82, 24, 'e5p-soft', 0) + R(x, 66, 82, 34, 'e5p-gold', 0) + R(x, 100, 82, 36, 'e5p-teal', 0) + R(x, 136, 82, 30, 'e5p-white', 0) + L('M' + x + ' 136 H' + (x + 82) + ' M' + x + ' 66 H' + (x + 82), 'e5p-line', 1.8);
      a += i ? '<path d="M' + (c - w) + ' 40 C' + (c - w + 3) + ' ' + (b - 4) + ' ' + (c - w * .5) + ' ' + b + ' ' + c + ' ' + b + ' C' + (c + w * .5) + ' ' + b + ' ' + (c + w - 3) + ' ' + (b - 4) + ' ' + (c + w) + ' 40 Z" class="e5p-bg"/>' + L('M' + (c - w) + ' 42 C' + (c - w + 3) + ' ' + (b - 4) + ' ' + (c - w * .5) + ' ' + b + ' ' + c + ' ' + b + ' C' + (c + w * .5) + ' ' + b + ' ' + (c + w - 3) + ' ' + (b - 4) + ' ' + (c + w) + ' 42', 'e5p-hline', 4.5) : S('M' + (c - 26) + ' 42 H' + (c + 26) + ' C' + (c + 22) + ' 58 ' + (c - 22) + ' 58 ' + (c - 26) + ' 42 Z', 'e5p-amber');
      a += L('M' + x + ' 42 H' + (c - (i ? w : 41)) + ' M' + (c + (i ? w : -41)) + ' 42 H' + (x + 82) + ' V166 H' + x + ' V42', 'e5p-line', 2.6);
      return I(i, a) + T(c, 28, t[0], {c:'csv-tc'}) + I(i, T(c, 188, t[1]));
    });
    var out = e5pOne(216, 0, s), X = [54, 128, 194, 284];
    out.s += map(f.key, function(t, i){ return R(X[i] - 20, 231, 14, 14, ['e5p-soft', 'e5p-gold', 'e5p-teal', 'e5p-white'][i], 3) + '<rect x="' + (X[i] - 20) + '" y="231" width="14" height="14" rx="3" class="e5p-line" style="stroke-width:1.8"/>' + T(X[i], 243, t, {a:'start', c:'csv-tm'}); });
    return e5pFoot({h:248, s:out.s}, f.foot, 1);
  };
  CSV_DRAW['e5-wound-healing'] = function(f){
    return e5pFoot(e5pTwo(f, 194, [0, 0], function(x, i, d){
      var c = x + 86, l = x + 16, r = x + 156;
      function block(y, h){ return R(l, y, 140, h, 'e5p-teal', 6) + R(l, y, 140, 13, 'e5p-deep', 5); }
      var s = I(d, block(48, 78)) + I(d + 1, A(c, 134, c, 156, 'e5p-deep', 8)) + I(d + 2, block(166, 46));
      if (!i) return s + I(d + 1, L('M' + c + ' 48 V108', 'e5p-wline', 3) + map([58, 76, 94], function(y){ return L('M' + (c - 13) + ' ' + y + ' H' + (c + 13), 'e5p-sline e5p-golds', 5); }) + A(c - 52, 112, c - 22, 112, 'e5p-white', 6) + A(c + 52, 112, c + 22, 112, 'e5p-white', 6)) + I(d + 2, L('M' + c + ' 167 V196', 'e5p-sline e5p-golds', 4));
      s += I(d + 1, S('M' + (c - 42) + ' 46 C' + (c - 38) + ' 92 ' + (c - 26) + ' 112 ' + c + ' 112 C' + (c + 26) + ' 112 ' + (c + 38) + ' 92 ' + (c + 42) + ' 46 Z', 'e5p-bg') + S('M' + (c - 36) + ' 82 C' + (c - 30) + ' 104 ' + (c - 20) + ' 112 ' + c + ' 112 C' + (c + 20) + ' 112 ' + (c + 30) + ' 104 ' + (c + 36) + ' 82 Z', 'e5p-gold') + L('M' + (c - 33) + ' 92 H' + (c + 33) + ' M' + (c - 24) + ' 102 H' + (c + 24), 'e5p-line', 2) + A(c - 18, 80, c - 18, 58, 'e5p-deep', 6) + A(c + 18, 80, c + 18, 58, 'e5p-deep', 6));
      return s + I(d + 2, S('M' + (c - 40) + ' 166 C' + (c - 34) + ' 190 ' + (c - 22) + ' 200 ' + c + ' 200 C' + (c + 22) + ' 200 ' + (c + 34) + ' 190 ' + (c + 40) + ' 166 Z', 'e5p-gold'));
    }), f.foot, 1);
  };
  CSV_DRAW['e5-nursing-process'] = function(f){
    var N = [[180, 44, 'lens'], [308, 112, 'bulb'], [256, 236, 'chart'], [104, 236, 'hand'], [52, 112, 'check']], G = [[216, 50, 278, 82], [297, 184, 282, 208], [220, 236, 140, 236], [78, 208, 63, 184], [82, 82, 144, 50]];
    var s = map(N, function(n, i){ return I(i, D(n[0], n[1], 29, 'e5p-white') + '<circle cx="' + n[0] + '" cy="' + n[1] + '" r="29" class="e5p-line"/>') + P(n[2], n[0], n[1], .66, {d:i}) + T(n[0], n[1] + 47, f.st[i][0], {c:'csv-th'}) + T(n[0], n[1] + 65, f.st[i][1], {c:'csv-t'}) + I(i + 1, A(G[i][0], G[i][1], G[i][2], G[i][3], 'e5p-deep', 8)); });
    return e5pFoot(e5pOne(308, 0, s + P('car', 180, 168, 1.25, {c:'e5p-teal', d:0})), f.foot);
  };
  CSV_DRAW['e5-dosage-calc'] = function(f){
    var X = [52, 178, 304];
    function egg(x, y, full){ return '<ellipse cx="' + x + '" cy="' + y + '" rx="5.6" ry="8" class="' + (full ? 'e5p-gold' : 'e5p-dim') + '"/>'; }
    function box(cx, y, n){ var e = ''; for (var i = 0; i < 12; i++) e += egg(cx - 32.5 + Math.floor(i / 2) * 13, y - 11 + (i % 2) * 22, i < n); return R(cx - 43, y - 25, 86, 50, 'e5p-deep', 8) + e; }
    function signs(y){ return D(108, y - 9, 3, 'e5p-ink') + D(108, y + 9, 3, 'e5p-ink') + L('M100 ' + y + ' H116 M234 ' + (y - 4) + ' H248 M234 ' + (y + 4) + ' H248', 'e5p-line', 3.4); }
    var s = map(f.head, function(t, i){ return T(X[i], 18, t, {c:i > 1 ? 'csv-th' : 'csv-tb'}); }) + I(0, R(4, 28, 352, 98, 'e5p-bg', 18));
    s += I(1, map([0, 1, 2, 3, 4, 5], function(i){ return egg(37 + (i % 3) * 15, 58 + Math.floor(i / 3) * 22, 1); })) + I(2, box(180, 69, 12)) + I(3, box(300, 69, 6)) + I(2, signs(69)) + map(f.eggs, function(t, i){ return T(X[i], 115, t, {c:'csv-t'}); });
    s += I(4, R(4, 134, 352, 104, 'e5p-bg', 18)) + P('chart', 52, 178, 1, {d:4}) + P('bottle', 178, 178, 1, {d:5}) + P('tablet', 284, 178, .85, {d:6}) + P('tablet', 324, 178, .85, {d:6}) + I(5, signs(178)) + map(f.med, function(t, i){ return T(X[i], 227, t, {c:'csv-t'}); });
    return e5pFoot({h:240, s:s}, f.foot);
  };
})();

"use strict";
(function(){
  function at(x, d, s){ return e5pIn(d, s, 'translate(' + x + ' 0)'); }
  function el(x, y, rx, ry, c){ return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" class="' + c + '"/>'; }
  function out2(d, c, l, w){ return e5pShape(d, c) + e5pLine(d, l || 'e5p-line', w); }
  function ring(x, y, r, c, l, w){ return e5pDot(x, y, r, c) + e5pLine('M' + (x - r) + ' ' + y + ' a' + r + ' ' + r + ' 0 1 0 ' + 2 * r + ' 0 a' + r + ' ' + r + ' 0 1 0 ' + -2 * r + ' 0', l, w); }
  CSV_DRAW['e5-restraints'] = function(f){
    return e5pFoot(e5pTwo(f, 160, [0, 1], function(x, i, d){
      var c = i ? 'e5p-hline' : 'e5p-tline', kx = i ? 112 : 78, ky = i ? 66 : 147;
      return at(x, d, csvRect(12, 112, 148, 24, 'e5p-soft', 6) + e5pLine('M18 112 H154 Q160 112 160 118 V130 Q160 136 154 136 H18 Q12 136 12 130 V118 Q12 112 18 112') +
          csvRect(10, 141, 152, 11, 'e5p-deep', 3) + csvRect(18, 150, 9, 30, 'e5p-deep', 3) + csvRect(145, 150, 9, 30, 'e5p-deep', 3) +
          e5pLine('M100 141 V66 H154 V141 M118 66 V112 M136 66 V112', 'e5p-mline', 5)) +
        at(x, d + 1, e5pLine('M14 98 H56', 'e5p-sline e5p-teals', 19) + csvRect(66, 88, 24, 19, 'e5p-teal', 8) + csvRect(62, 83, 16, 7, 'e5p-teal', 3.5) + csvRect(44, 85, 17, 26, 'e5p-deep', 5)) +
        at(x, d + 2, e5pLine(i ? 'M53 85 C54 66 80 58 106 66' : 'M53 110 C54 134 62 146 74 147', c, 4.5) + e5pShape('M0 0 L-13 -9 V9 Z M0 0 L13 -9 V9 Z', i ? 'e5p-amber' : 'e5p-teal').replace('<path', '<path transform="translate(' + kx + ' ' + ky + ')"') + e5pLine('M' + kx + ' ' + ky + ' l-7 17 M' + kx + ' ' + ky + ' l7 17', c, 3.5) + (i ? e5pPart('cross', 32, 58, .6) : e5pPart('check', 32, 58, .6)));
    }), f.foot);
  };
  CSV_DRAW['e5-informed-consent'] = function(f){
    var s = [62, 180, 298].map(function(x, i){ return e5pPart(['person', 'person', 'nurse'][i], x, 56, 1.15, {c:i ? 'e5p-teal' : 'e5p-deep', d:i + 1}) + e5pLab(x, 110, f.who[i], {fs:16, c:'csv-th'}); }).join('');
    s += e5pIn(2, e5pArrow(104, 60, 142, 60, 'e5p-deep', 9));
    s += e5pIn(3, csvRect(140, 146, 80, 86, 'e5p-white', 6) + e5pLine('M143 146 H217 Q220 146 220 149 V229 Q220 232 217 232 H143 Q140 232 140 229 V149 Q140 146 143 146') + e5pLine('M153 162 H207 M153 174 H207 M153 186 H190', 'e5p-mline', 3) + e5pLine('M152 218 C156 202 162 202 161 214 C161 220 168 208 172 212 C176 218 180 208 186 214', 'e5p-tline', 3) +
      '<g transform="translate(188 213) rotate(38)">' + e5pShape('M0 0 L-4 -10 H4 Z', 'e5p-ink') + csvRect(-4, -36, 8, 26, 'e5p-deep', 2) + '</g>');
    s += e5pIn(4, '<path d="M250 170 L222 206" class="e5p-ring"/>' + e5pPart('eye', 264, 158, .62));
    s += e5pIn(3, csvText(70, 186, f.l.split('\n'), {fs:15, a:'middle', lh:19})) + e5pIn(4, csvText(296, 202, f.r.split('\n'), {fs:15, a:'middle', lh:19}));
    return e5pFoot(e5pOne(240, 0, s), f.foot, 1);
  };
  CSV_DRAW['e5-sterile'] = function(f){
    return e5pFoot(e5pThree(f.cols, 176, [0, 0, 1], function(x, i, d){
      var s = '', cx = 56, y = 160;
      if (!i) s += '<g transform="translate(56 82)">' + e5pShape('M0 -16 C-10 -26 -32 -22 -32 2 C-32 22 -17 34 -6 31 C-2 30 2 30 6 31 C17 34 32 22 32 2 C32 -22 10 -26 0 -16 Z', 'e5p-teal') + e5pLine('M0 -16 C0 -24 2 -29 6 -33') + e5pShape('M5 -26 C10 -38 22 -38 26 -34 C22 -24 12 -22 5 -26 Z', 'e5p-deep') + '</g>';
      else if (i === 2) s += '<g transform="translate(25 60) rotate(-62)">' + el(0, 0, 8, 22, 'e5p-deep') + '</g>' + el(56, 70, 28, 8, 'e5p-ink') + e5pPart('hand', 58, 54, .66, {c:'e5p-amber', rot:180}) + e5pShape('M28 70 A28 8 0 0 0 84 70 V112 H28 Z', 'e5p-teal') + el(56, 112, 28, 7, 'e5p-teal') + csvRect(28, 86, 56, 18, 'e5p-white', 0);
      else s += csvRect(28, 58, 56, 54, 'e5p-teal', 3) + el(56, 112, 28, 7, 'e5p-teal') + csvRect(28, 74, 56, 22, 'e5p-white', 0) + el(56, 58, 28, 8, 'e5p-deep') + el(56, 57, 9, 2.6, 'e5p-white');
      s += e5pLine('M' + cx + ' 122 V134', i === 2 ? 'e5p-hline' : 'e5p-line') + ring(cx, y, 28, 'e5p-white', i === 2 ? 'e5p-hline' : 'e5p-line');
      var b = [[[-9, -8], [10, 7]], [], [[-13, -6], [4, -15], [13, 3], [-5, 13]]][i];
      return at(x, d, s) + at(x, d + 1, b.map(function(q){ return e5pPart('germ', cx + q[0], y + q[1], .26); }).join(''));
    }), f.foot, 1);
  };
  CSV_DRAW['e5-teach-back'] = function(f){
    return e5pTwo(f, 176, [1, 0], function(x, i, d){
      return at(x, d, e5pLine('M100 184 V54 M100 112 H42', 'e5p-sline', 34).replace('e5p-sline', 'e5p-wline') + e5pPart('house', 42, 72, .85, {c:i ? 'e5p-teal' : 'e5p-muted'}) + e5pPart('stand', 142, 168, .85, {c:'e5p-deep'}) + e5pDot(100, 184, 8, 'e5p-deep')) +
        at(x, d + 1, i ? e5pLine('M100 178 V118 Q100 112 94 112 H70', 'e5p-sline e5p-teals', 8) + e5pArrow(72, 112, 44, 112, 'e5p-teal', 8) : e5pLine('M100 178 V80', 'e5p-sline e5p-ambers', 8) + e5pArrow(100, 82, 100, 50, 'e5p-amber', 8)) +
        at(x, d + 2, i ? e5pPart('bubble', 143, 110, .68) + e5pLine('M134 105 l6 6 l12 -12', 'e5p-wline', 4) : e5pPart('q', 140, 62, .8, {c:'e5p-amber'}));
    });
  };
  CSV_DRAW['e5-airway-clearance'] = function(f){
    var CR = 'M0 -11 C4 -15 9 -10 9 -6 C14 -4 11 3 8 4 C9 10 2 12 0 8 C-4 13 -10 9 -8 4 C-13 2 -12 -6 -7 -6 C-8 -11 -3 -14 0 -11 Z';
    return e5pTwo(f, 186, [1, 0], function(x, i, d){
      var s = '', q = i ? [[52, 126], [120, 126], [60, 168], [112, 168], [86, 146]] : [[54, 142], [118, 142], [66, 176], [106, 176], [86, 154]], tube = 'M74 32 V104 L64 118 M98 32 V104 L108 118';
      s += csvRect(75, 32, 22, 84, 'e5p-white', 0);
      if (i) s += q.map(function(p){ return e5pDot(p[0], p[1], 28, 'e5p-deep'); }).join('') + q.map(function(p){ return e5pDot(p[0], p[1], 25, 'e5p-white'); }).join('') + csvRect(75, 80, 22, 60, 'e5p-white', 0) + e5pLine('M74 32 V98 M98 32 V98');
      else s += e5pLine('M86 112 L58 138 M86 112 L114 138 M86 112 L68 170 M86 112 L104 170 M86 112 V150', 'e5p-line', 6) + e5pLine('M74 32 V106 Q74 114 82 116 H90 Q98 114 98 106 V32') + q.map(function(p){ return '<g transform="translate(' + p[0] + ' ' + p[1] + ') scale(1.4)">' + out2(CR, 'e5p-white', 'e5p-line', 2.6) + '</g>'; }).join('');
      s = at(x, d, s);
      if (i) return s + at(x, d + 1, e5pArrow(86, 40, 86, 126, 'e5p-teal', 9) + e5pLab(86, 149, f.air, {c:'csv-th'})) + at(x, d + 2, e5pShape('M112 56 C118 46 130 48 132 56 C140 58 138 70 130 70 C122 74 108 70 112 56 Z', 'e5p-gold') + e5pArrow(152, 72, 152, 40, 'e5p-deep', 7) + e5pLab(134, 90, f.mucus));
      return s + at(x, d + 1, e5pShape('M75.5 72 C80 66 84 74 88 69 C92 66 95 70 96.5 72 V106 Q96 113 90 114.5 H82 Q76 113 75.5 106 Z', 'e5p-gold') + e5pPoint(112, 78, f.mucus, 109, 78, 90, 86, {a:'start'}) + e5pArrow(86, 38, 86, 60, 'e5p-teal', 4));
    });
  };
  CSV_DRAW['e5-stress-response'] = function(f){
    var o = e5pThree(f.cols, 184, [0, 0, 1], function(x, i, d){
      var c = i === 2 ? 'e5p-hline' : 'e5p-line', L = [64, 34, 9][i];
      var w = 'M27 56 C20 66 20 82 27 92 M85 56 C92 66 92 82 85 92' + (i === 1 ? '' : ' M16 48 C6 64 6 84 16 100 M96 48 C106 64 106 84 96 100');
      return at(x, d, ring(56, 74, 22, 'e5p-white', 'e5p-line', 3.5) + e5pDot(56, 74, 7, 'e5p-amber') + e5pLine('M44 66 A15 15 0 0 1 68 66 M44 82 A15 15 0 0 0 68 82', 'e5p-mline', 2.6)) + at(x, d + 1, e5pLine(w, 'e5p-hline', 3.5)) +
        at(x, d + 1, csvRect(47, 118, 18, 8, i === 2 ? 'e5p-amber' : 'e5p-deep', 2) + csvRect(36, 124, 40, 78, 'e5p-white', 8) + csvRect(41, 129 + 68 - L, 30, L, i === 2 ? 'e5p-amber' : 'e5p-teal', 4) + e5pLine('M44 124 H68 Q76 124 76 132 V194 Q76 202 68 202 H44 Q36 202 36 194 V132 Q36 124 44 124', c, 3.5));
    });
    var y = o.h + 12;
    return {h:y + 14, s:o.s + csvRect(108, y - 8, 20, 12, 'e5p-teal', 3) + csvRect(128, y - 5, 4, 6, 'e5p-teal', 1) + e5pLab(140, y + 3, f.key, {a:'start', c:'csv-tm'})};
  };
  CSV_DRAW['e5-med-rights'] = function(f){
    var cx = 130, cy = 134, s = '';
    function p(a, r){ a = a * Math.PI / 180; return [Math.round(cx + r * Math.cos(a)), Math.round(cy + r * Math.sin(a))]; }
    s += e5pIn(1, e5pDot(cx, cy, 118, 'e5p-amber') + ring(cx, cy, 104, 'e5p-gold', 'e5p-wline', 3));
    s += e5pIn(1, [-54, 18, 90, 162, 234].map(function(a){ var q = p(a, 116); return e5pLine('M' + cx + ' ' + cy + ' L' + q[0] + ' ' + q[1], 'e5p-wline', 6); }).join(''));
    f.sl.forEach(function(t, i){
      var a = -90 + i * 72, q = p(a, 66), u = p(a - 21, 88), v = p(a + 21, 88);
      s += e5pIn(i + 2, e5pDot(u[0], u[1], 7, 'e5p-teal') + e5pDot(v[0], v[1], 7, 'e5p-teal') + e5pLab(q[0], q[1] + 6, t, {fs:17, c:'e5p-onpus'}));
    });
    s += e5pIn(1, e5pDot(cx, cy, 27, 'e5p-deep') + e5pLab(cx, cy + 5, f.mid, {c:'csv-tw'}));
    s += e5pIn(7, e5pArrow(254, 92, 272, 92, 'e5p-deep', 7) + csvRect(280, 50, 62, 82, 'e5p-white', 4) + e5pLine('M280 50 H342 V132 L334 125 L326 132 L319 125 L311 132 L303 125 L296 132 L288 125 L280 132 Z') + e5pLine('M291 64 H331 M291 76 H331', 'e5p-mline', 3) + e5pPart('check', 311, 100, .55) + e5pLab(308, 160, f.slip));
    return e5pOne(260, 0, s);
  };
  CSV_DRAW['e5-iv-complications'] = function(f){
    return e5pFoot(e5pThree(f.cols, 166, [1, 1, 1], function(x, i, d){
      var top = i === 1 ? 'M4 92 H108' : 'M4 92 H22 C34 92 40 74 62 74 C84 74 90 92 100 92 H108', tip = i === 1 ? [70, 151] : [58, 118];
      var s = e5pShape(top + ' V180 Q108 188 100 188 H12 Q4 188 4 180 Z', 'e5p-white') + e5pLine(top);
      if (i !== 1) s += out2('M36 116 C36 100 50 94 64 96 C82 96 92 108 88 120 C86 132 70 134 60 133 C46 134 36 130 36 116 Z', i ? 'e5p-amber' : 'e5p-soft', i ? 'e5p-hline' : 'e5p-tline', 2.5);
      s += i === 1 ? csvRect(4, 136, 104, 32, 'e5p-amber', 0) + csvRect(4, 143, 104, 18, 'e5p-teal', 0) : csvRect(4, 142, 104, 24, 'e5p-teal', 0);
      if (i === 1) s += e5pLine('M26 128 l-4 -10 M44 128 l-2 -11 M84 128 l3 -11 M100 128 l4 -10', 'e5p-hline', 3);
      if (i === 2) s += [[50, 75, 7], [66, 71, 8], [80, 78, 6]].map(function(q){ return ring(q[0], q[1], q[2], 'e5p-gold', 'e5p-hline', 2.4); }).join('');
      s += e5pLine('M14 40 L' + tip[0] + ' ' + tip[1], 'e5p-line', 9) + e5pLine('M14 40 L' + tip[0] + ' ' + tip[1], 'e5p-wline', 3.5) + '<g transform="translate(14 40) rotate(' + (i === 1 ? 63 : 60.6) + ')">' + csvRect(-4, -8, 24, 16, 'e5p-deep', 4) + '</g>';
      s += e5pLab(56, 185, f.vein, {c:i === 1 ? 'csv-tc' : 'csv-th'});
      return at(x, d, s);
    }), f.foot, 1);
  };
  CSV_DRAW['e5-orthostatic'] = function(f){
    return e5pFoot(e5pTwo(f, 194, [0, 1], function(x, i, d){
      function R(a, b, w, h, r){ return csvRect(a, b, w, h, 'e5p-deep', r); }
      var P = [[50, 84, 12, 58, 6], [110, 84, 12, 58, 6], [66, 80, 40, 70, 12], [66, 138, 18, 74, 6], [88, 138, 18, 74, 6]], s = ring(86, 58, 17, 'e5p-white', 'e5p-line', 3);
      s += P.map(function(p){ return R(p[0] - 3, p[1] - 3, p[2] + 6, p[3] + 6, p[4] + 3); }).join('') + P.map(function(p){ return csvRect(p[0], p[1], p[2], p[3], 'e5p-white', p[4]); }).join('') + csvRect(84, 152, 4, 61, 'e5p-deep', 0);
      s += i ? csvRect(66, 128, 40, 22, 'e5p-teal', 0) + csvRect(66, 146, 18, 66, 'e5p-teal', 6) + csvRect(88, 146, 18, 66, 'e5p-teal', 6) : e5pDot(86, 58, 14, 'e5p-teal') + P.map(function(p){ return csvRect(p[0], p[1], p[2], p[3], 'e5p-teal', p[4]); }).join('');
      s = at(x, d, s) + e5pPart('heart', x + 86, 104, .42, {c:i ? 'e5p-amber' : 'e5p-white', d:d + 1});
      return s + at(x, d + 2, i ? e5pArrow(28, 88, 28, 180, 'e5p-amber', 9) + e5pArrow(144, 88, 144, 180, 'e5p-amber', 9) + [[52, 44], [120, 44], [50, 66], [122, 66]].map(function(q){ return e5pPart('star', q[0], q[1], .25, {c:'e5p-amber'}); }).join('') : e5pArrow(28, 180, 28, 88, 'e5p-teal', 9) + e5pArrow(144, 180, 144, 88, 'e5p-teal', 9));
    }), f.foot);
  };
  function stack(f, h, hot, art){
    var s = '', y = 0;
    [f.a, f.b].forEach(function(p, i){
      s += csvText(180, y + 18, p.t, {fs:17, a:'middle', c:hot[i] ? 'csv-tc' : 'csv-th'}) + e5pIn(i * 4, csvRect(4, y + 28, 352, h, hot[i] ? 'e5p-hotbg' : 'e5p-bg', 18)) + art(y + 28, i);
      if (p.cap) s += csvText(180, y + h + 49, p.cap, {fs:15.5, a:'middle', c:'csv-t'});
      y += h + (p.cap ? 68 : 40);
    });
    return {h:y - 8, s:s};
  }
  function ext(c){ return csvRect(-14, -18, 28, 50, c, 9) + csvRect(-6, -28, 12, 12, 'e5p-deep', 2) + e5pLine('M-10 -34 H10 L18 -40 M-6 -28 H16', 'e5p-line', 4) + csvRect(-14, -4, 28, 14, 'e5p-white', 0); }
  CSV_DRAW['e5-ppe-order'] = function(f){
    var X = [48, 136, 224, 312];
    return e5pFoot(stack(f, 104, [0, 1], function(y, i){
      return (i ? [3, 2, 0, 1] : [0, 1, 2, 3]).map(function(k, n){
        var c = i ? 'e5p-amber' : 'e5p-teal', x = X[n], a = k === 2 ? '<g transform="translate(' + x + ' ' + (y + 42) + ') scale(.86)">' + e5pLine('M-32 -4 H32', i ? 'e5p-hline' : 'e5p-line', 6) + csvRect(-27, -14, 54, 28, c, 12) + el(-13, 0, 9, 8, 'e5p-white') + el(13, 0, 9, 8, 'e5p-white') + '</g>' : e5pPart(['gown', 'mask', '', 'glove'][k], x, y + 42, .98, {c:c});
        return e5pIn(i * 4 + n, a + e5pLab(x, y + 92, f.n[k]) + (n < 3 ? e5pArrow(x + 36, y + 42, x + 53, y + 42, 'e5p-deep', 6) : ''));
      }).join('');
    }), f.foot);
  };
  CSV_DRAW['e5-hand-hygiene'] = function(f){
    return e5pFoot(e5pTwo(f, 184, [0, 0], function(x, i, d){
      if (!i) return at(x, d, csvRect(20, 116, 50, 74, 'e5p-teal', 9) + csvRect(28, 134, 34, 34, 'e5p-white', 4) + csvRect(36, 100, 18, 16, 'e5p-deep', 3) + csvRect(42, 80, 6, 22, 'e5p-deep', 1) + e5pLine('M38 78 H78 V86', 'e5p-line', 8) + e5pPart('drop', 45, 151, .42)) +
        at(x, d + 1, e5pPart('hand', 120, 146, 1.35, {c:'e5p-deep'}) + e5pPart('drop', 78, 104, .3)) + at(x, d + 2, [[112, 60, 0], [146, 68, 30], [150, 98, 10]].map(function(q){ return '<g opacity=".5">' + e5pPart('germ', q[0], q[1], .34, {rot:q[2]}) + '</g>'; }).join(''));
      function sp(a, b){ return e5pDot(a, b, 8.5, 'e5p-amber') + e5pDot(a, b, 5.8, 'e5p-white') + e5pDot(a, b, 3.6, 'e5p-amber'); }
      return at(x, d, e5pLine('M14 62 H64 Q78 62 78 76 V84', 'e5p-line', 15) + e5pLine('M40 58 V44 M28 43 H52', 'e5p-line', 6) + csvRect(71, 90, 14, 104, 'e5p-soft', 0) + e5pLine('M73 92 V192 M83 92 V192', 'e5p-tline', 2)) +
        at(x, d + 1, e5pPart('hand', 98, 138, 1.35, {c:'e5p-deep'}) + e5pShape('M84 138 C92 130 104 136 108 144 C116 152 100 162 92 156 C82 156 78 146 84 138 Z', 'e5p-gold') + sp(110, 114) + sp(89, 118)) +
        at(x, d + 2, sp(66, 184) + sp(90, 194) + e5pLine('M52 206 H104 M64 206 V213 M78 206 V213 M92 206 V213', 'e5p-line', 4) + e5pPoint(140, 74, f.spore, 138, 80, 116, 106, {c:'csv-tc'}));
    }), f.foot);
  };
  CSV_DRAW['e5-urinary-catheters'] = function(f){
    return e5pTwo(f, 204, [0, 1], function(x, i, d){
      var B = 'M56 62 C82 62 94 80 88 98 C84 112 70 118 63 124 H49 C42 118 28 112 24 98 C18 80 30 62 56 62 Z', by = i ? 40 : 146;
      var tube = i ? 'M56 104 V172 Q56 192 76 192 H112 Q132 192 132 172 V96' : 'M56 104 V134 Q56 142 64 142 H124 Q132 142 132 148';
      var s = e5pShape(B, 'e5p-white') + e5pShape(i ? 'M26 78 H86 C98 104 72 114 63 124 H49 C40 114 14 104 26 78 Z' : 'M24 98 H88 C84 112 70 118 63 124 H49 C42 118 28 112 24 98 Z', 'e5p-gold') + e5pLine(B) + e5pLab(56, i ? 95 : 86, f.bl, {c:i ? 'e5p-onpus' : 'csv-tb'});
      s += e5pLine(tube, 'e5p-line', 11) + e5pLine(tube, 'e5p-sline e5p-golds', 5.5) + ring(56, 109, 8, 'e5p-teal', 'e5p-wline', 2);
      s += csvRect(108, by, 48, 58, 'e5p-white', 7) + csvRect(108, by + 26, 48, 32, 'e5p-gold', 7) + csvRect(108, by + 26, 48, 10, 'e5p-gold', 0) + e5pLine('M115 ' + by + ' H149 Q156 ' + by + ' 156 ' + (by + 7) + ' V' + (by + 51) + ' Q156 ' + (by + 58) + ' 149 ' + (by + 58) + ' H115 Q108 ' + (by + 58) + ' 108 ' + (by + 51) + ' V' + (by + 7) + ' Q108 ' + by + ' 115 ' + by);
      if (!i) s += e5pLine('M12 222 H160', 'e5p-mline', 4) + e5pPoint(20, 172, f.ba, 40, 157, 52, 118, {a:'start', c:'csv-th'});
      s = at(x, d, s);
      return s + at(x, d + 2, i ? e5pArrow(112, 212, 74, 212, 'e5p-amber', 8) + e5pArrow(36, 170, 36, 132, 'e5p-amber', 8) + e5pPart('bacteria', 92, 172, .42) + e5pPart('bacteria', 76, 150, .42, {rot:60}) + e5pPart('bacteria', 110, 150, .42, {rot:90}) : e5pArrow(80, 158, 100, 158, 'e5p-teal', 7));
    });
  };
  CSV_DRAW['e5-fever'] = function(f){
    return e5pFoot(e5pTwo(f, 196, [1, 1], function(x, i, d){
      var set = i ? 146 : 74, m = i ? 54 : 112, s = '';
      s += csvRect(38, 38, 28, 150, 'e5p-white', 14) + e5pDot(52, 192, 23, 'e5p-white') + csvRect(45, m, 14, 192 - m, 'e5p-amber', 7) + e5pDot(52, 192, 16, 'e5p-amber') + e5pLine('M38 173 V52 A14 14 0 0 1 66 52 V173 A23 23 0 1 1 38 173 Z');
      s = at(x, d, s + '<path d="M12 146 H100" class="e5p-ring"/>' + (i ? '' : e5pLab(134, 151, f.n, {c:'csv-tm'})));
      s += at(x, d + 1, e5pShape('M70 ' + set + ' L84 ' + (set - 9) + ' H94 V' + (set + 9) + ' H84 Z', 'e5p-teal') + e5pLab(133, set - (i ? 4 : 4), f[i ? 'b' : 'a'].lab, {c:'csv-th'}));
      return s + at(x, d + 2, i ? e5pArrow(20, 138, 20, 58, 'e5p-amber', 9) : e5pArrow(20, 138, 20, 80, 'e5p-amber', 9) + e5pLine('M78 180 l5 6 l-5 6 l5 6 M88 180 l5 6 l-5 6 l5 6', 'e5p-hline', 3));
    }), f.foot);
  };
  CSV_DRAW['e5-ng-tubes'] = function(f){
    var B = 'M36 296 V218 C36 184 70 178 106 168 C114 164 114 150 112 142 C98 144 88 140 88 128 L91 118 L85 112 L90 104 L74 96 C74 90 86 76 88 64 C92 34 118 16 150 16 C192 16 212 44 208 78 C206 100 192 112 192 134 C192 158 206 168 232 176 C262 186 272 200 272 226 V296 Z';
    var s = e5pIn(0, e5pShape(B, 'e5p-soft') + e5pLine(B.replace(' V296 Z', ' V294').replace('M36 296', 'M36 294'))), N = 'M84 95 C104 82 140 78 150 92 C156 102 156 122 158 134';
    s += e5pIn(1, e5pPart('lungs', 88, 236, 1.2) + e5pPart('stomach', 208, 238, 1.2, {c:'e5p-deep'}));
    var es = N + ' C162 152 172 160 172 178 V200 C172 208 188 200 197 207', tr = 'M157 128 C156 148 136 156 134 172 C132 192 98 184 89 206';
    s += e5pIn(1, e5pLine(tr, 'e5p-line', 17) + e5pLine(es, 'e5p-line', 17) + e5pLine(tr, 'e5p-wline', 12) + e5pLine(es, 'e5p-wline', 12));
    s += e5pIn(3, e5pLine('M44 60 C52 92 66 100 84 95 ' + es.slice(6) + ' C202 214 208 226 212 236', 'e5p-tline', 5.5)) + e5pIn(4, e5pPart('cross', 122, 186, .5)) + e5pIn(4, e5pPart('check', 242, 204, .5));
    s += e5pIn(1, e5pLab(88, 288, f.lung) + e5pLab(206, 288, f.st));
    s += e5pIn(2, e5pPoint(222, 100, f.fork, 220, 104, 166, 136, {a:'start', fs:16, c:'csv-th'}) + csvText(222, 121, f.sw.split('\n'), {fs:15, lh:19}));
    return e5pFoot(e5pOne(292, 0, s), f.foot, 1);
  };
  CSV_DRAW['e5-positions'] = function(f){
    return e5pTwo(f, 190, [0, 0], function(x, i, d){
      var s = e5pLine(i ? 'M16 168 H156' : 'M28 76 L66 168 H156', 'e5p-line', 17) + e5pLine(i ? 'M16 168 H156' : 'M28 76 L66 168 H156', 'e5p-sline e5p-softs', 12) + e5pLine('M28 182 V206 M146 182 V206 M20 184 H156', 'e5p-line', 6);
      if (!i) return at(x, d, s) + at(x, d + 1, e5pDot(50, 62, 17, 'e5p-deep') + e5pLine('M66 98 L88 138', 'e5p-sline e5p-teals', 40) + e5pLine('M92 150 H148', 'e5p-sline e5p-teals', 18) + '<g transform="translate(69 102) rotate(-27)">' + e5pPart('lungs', 0, 0, .52, {c:'e5p-white'}) + '</g>' + el(91, 139, 14, 12, 'e5p-gold')) +
        at(x, d + 2, e5pArrow(112, 76, 112, 116, 'e5p-deep', 10) + e5pPoint(98, 52, f.lung, 100, 58, 78, 90, {a:'start', c:'csv-th'}) + e5pPoint(147, 108, f.belly, 136, 114, 101, 136, {c:'csv-th'}));
      return '<g transform="translate(0 -20)">' + at(x, d, s) + at(x, d + 1, csvRect(14, 146, 48, 16, 'e5p-white', 8) + e5pLine('M22 147 H54 Q61 147 61 154 Q61 161 54 161 H22 Q15 161 15 154 Q15 147 22 147', 'e5p-line', 2.4) + e5pLine('M84 138 H112', 'e5p-sline e5p-teals', 42) + e5pLine('M118 138 C130 134 136 146 150 150', 'e5p-sline e5p-teals', 22) + e5pLine('M78 132 C84 146 92 148 104 146', 'e5p-wline', 3) + e5pDot(40, 124, 21, 'e5p-deep') + e5pDot(34, 117, 2.6, 'e5p-white') + e5pDot(34, 131, 2.6, 'e5p-white') + e5pLine('M50 120 V129', 'e5p-wline', 3)) +
        at(x, d + 2, e5pLine('M51 132 C54 142 66 148 66 160 V184', 'e5p-sline e5p-golds', 6) + e5pPart('drop', 66, 200, .28, {c:'e5p-gold'}) + e5pArrow(92, 190, 92, 214, 'e5p-deep', 9)) + '</g>';
    });
  };
  CSV_DRAW['e5-injections'] = function(f){
    function sy(x, y, a, L, d){ return e5pIn(d, '<g transform="translate(' + x + ' ' + y + ') rotate(' + a + ')">' + e5pLine('M0 0 H' + -L, 'e5p-line', 3) + csvRect(-L - 42, -8, 42, 16, 'e5p-white', 3) + csvRect(-L - 26, -6, 24, 12, 'e5p-teal', 1) + e5pLine('M' + -L + ' -8 V8 H' + (-L - 42) + ' V-8 Z', 'e5p-line', 2.4) + e5pLine('M' + (-L - 42) + ' 0 H' + (-L - 54) + ' M' + (-L - 54) + ' -8 V8', 'e5p-line', 4) + '</g>'); }
    var s = e5pIn(0, csvRect(4, 146, 352, 26, 'e5p-soft', 0) + csvRect(4, 172, 352, 54, 'e5p-gold', 0) + e5pShape('M4 226 H356 V286 Q356 304 338 304 H22 Q4 304 4 286 Z', 'e5p-deep'));
    s += e5pIn(1, e5pShape('M92 147 C98 136 120 136 126 147 Z', 'e5p-soft') + e5pLine('M4 146 H92 C98 135 120 135 126 146 H356'));
    s += sy(118, 152, 14, 48, 2) + sy(226, 196, 45, 82, 3) + sy(306, 268, 90, 132, 4) + e5pIn(3, '<g transform="translate(226 196) rotate(45)">' + csvRect(-34, -1.7, 35, 3.4, 'e5p-onpus', 1) + '</g>') + e5pIn(4, csvRect(304.3, 172, 3.4, 54, 'e5p-onpus', 0) + e5pLine('M306 227 V268', 'e5p-wline', 3));
    [66, 184, 300].forEach(function(x, i){ s += e5pIn(i + 2, e5pLab(x, 30, f.n[i], {c:'csv-th', fs:16}) + e5pLab(x, 51, f.g[i], {fs:16})); });
    s += e5pIn(0, e5pLab(16, 165, f.l[0], {a:'start'}) + e5pLab(16, 205, f.l[1], {a:'start', c:'e5p-onpus'}) + e5pLab(16, 271, f.l[2], {a:'start', c:'csv-tw'}));
    return e5pOne(300, 0, s);
  };
  CSV_DRAW['e5-documentation'] = function(f){
    return e5pFoot(e5pTwo(f, 172, [1, 0], function(x, i, d){
      var p = i ? f.b : f.a, N = 'M20 44 H128 L152 68 V190 H20 Z';
      var s = out2(N, 'e5p-white', i ? 'e5p-line' : 'e5p-hline') + e5pLine('M128 44 V68 H152', i ? 'e5p-line' : 'e5p-hline') + e5pLab(86, 90, p.q, {fs:16});
      s = at(x, d, s);
      var T = 'M-28 -12 C-36 -18 -32 -30 -20 -30 H20 C32 -30 36 -18 28 -12 V24 Q28 30 22 30 H-22 Q-28 30 -28 24 Z';
      return s + (i ? at(x, d + 1, '<g transform="translate(86 153)">' + out2(T, 'e5p-gold', 'e5p-hline', 5) + '<g>' + e5pDot(31, -4, 12, 'e5p-white') + e5pDot(29, 14, 12, 'e5p-white') + '</g></g>') : e5pPart('q', x + 86, 142, 1.4, {c:'e5p-amber', d:d + 1}));
    }), f.foot);
  };
  CSV_DRAW['e5-fire-safety'] = function(f){
    var X = [50, 134, 218, 306], s = e5pLab(180, 28, f.race, {fs:16, c:'csv-th'});
    s += X.map(function(x, i){
      var a = !i ? e5pPart('stand', x - 12, 66, .85, {c:'e5p-deep'}) + e5pPart('stand', x + 13, 66, .85) : i < 3 ? e5pPart(['', 'bell', 'door'][i], x, 66, .82) : '<g transform="translate(' + x + ' 68) scale(.78)">' + ext('e5p-teal') + '</g>';
      return e5pIn(i + 1, a + e5pLab(x, 114, f.r[i]) + (i < 3 ? e5pArrow(x + 35, 66, x + 52, 66, 'e5p-deep', 5) : ''));
    }).join('');
    s += e5pIn(5, e5pLine('M20 132 H340', 'e5p-mline', 1.6) + e5pLab(180, 160, f.pass, {fs:16, c:'csv-th'}));
    s += e5pIn(6, '<g transform="translate(56 232) scale(1.3)">' + ext('e5p-teal') + '</g>' + e5pLine('M74 188 C104 184 104 214 118 224', 'e5p-line', 6) + e5pShape('M112 218 L126 222 L122 234 L108 228 Z', 'e5p-deep') + e5pShape('M126 226 L236 246 V276 L122 234 Z', 'e5p-white') + e5pLine('M134 232 L228 254 M132 236 L224 268', 'e5p-tline', 2.4));
    s += e5pIn(5, e5pPart('fire', 278, 226, 1.6, {c:'e5p-amber'}) + e5pLine('M226 277 H332', 'e5p-line', 5)) + e5pIn(7, e5pArrow(280, 290, 318, 290, 'e5p-teal', 6) + e5pArrow(284, 290, 246, 290, 'e5p-teal', 6) + e5pLab(172, 204, f.aim, {c:'csv-th'}));
    return e5pFoot(e5pOne(298, 0, s), f.foot, 1);
  };
  CSV_DRAW['e5-delegation'] = function(f){
    return e5pFoot(e5pTwo(f, 160, [0, 0], function(x, i, d){
      if (!i) return at(x, d, csvRect(18, 124, 136, 44, 'e5p-deep', 8) + e5pDot(140, 146, 6, 'e5p-bg') + e5pShape('M76 132 C98 128 116 134 128 146 C112 156 94 160 76 158 Z', 'e5p-gold') + [31, 48, 65].map(function(q){ return e5pDot(q, 146, 7.5, 'e5p-gold'); }).join('')) +
        at(x, d + 1, '<g transform="translate(72 162) rotate(-66)">' + e5pShape('M0 -4 H60 V16 H14 C6 14 1 6 0 -4 Z', 'e5p-white') + e5pLine('M0 -4 H60 V16 H14 C6 14 1 6 0 -4 Z', 'e5p-line', 2.6) + csvRect(60, -4, 38, 13, 'e5p-teal', 5) + '</g>') + e5pPart('hand', x + 132, 76, .8, {d:d + 2, rot:-20}) ;
      return at(x, d, csvRect(12, 116, 26, 10, 'e5p-deep', 5) + csvRect(118, 116, 26, 10, 'e5p-deep', 5) + e5pShape('M30 100 H126 V158 Q126 174 110 174 H46 Q30 174 30 158 Z', 'e5p-teal') + el(78, 100, 48, 13, 'e5p-deep') + el(78, 101, 42, 9, 'e5p-gold')) +
        at(x, d + 1, e5pLine('M56 78 C48 68 64 62 56 50 M78 74 C70 64 86 58 78 46', 'e5p-mline', 3.4)) + at(x, d + 2, e5pLine('M104 92 L142 48', 'e5p-line', 6) + '<g transform="translate(101 96) rotate(-49)">' + el(0, 0, 13, 8, 'e5p-deep') + el(0, -1, 8, 4, 'e5p-gold') + '</g>');
    }), f.foot);
  };
  CSV_DRAW['e5-prioritization'] = function(f){
    var s = '', H = 60;
    f.l.forEach(function(t, i){
      var y = 18 + i * (H + 5), a = 44 + i * 31, b = a + 27, l = t.split('\n');
      s += e5pIn(4 - i, e5pShape('M' + (184 - a) + ' ' + y + ' H' + (184 + a) + ' L' + (184 + b) + ' ' + (y + H) + ' H' + (184 - b) + ' Z', i === 3 ? 'e5p-amber' : i === 2 ? 'e5p-deep' : 'e5p-teal') + csvText(184, y + (l.length > 1 ? 26 : 36), l, {fs:16, a:'middle', c:'csv-tw', lh:20}));
    });
    s += e5pIn(1, e5pLab(36, 132, f.go, {fs:16, c:'csv-tc'}) + e5pArrow(32, 160, 32, 226, 'e5p-amber', 10));
    return e5pFoot(e5pOne(278, 0, s), f.foot, 1);
  };
  CSV_DRAW['e5-start-triage'] = function(f){
    var s = '', y = 16, H = [42, 58, 110, 42], F = ['e5p-teal', 'e5p-onpus', 'e5p-redtag', 'e5p-white'];
    f.q.forEach(function(q, i){
      var h = H[i], l = q.split('\n'), m = y + h / 2, T = 'M242 ' + m + ' L259 ' + (m - 23) + ' H343 Q349 ' + (m - 23) + ' 349 ' + (m - 17) + ' V' + (m + 17) + ' Q349 ' + (m + 23) + ' 343 ' + (m + 23) + ' H259 Z';
      s += e5pIn(i * 2, csvRect(10, y, 188, h, 'e5p-white', 10) + csvText(104, m + 5 - (l.length - 1) * 9.5, l, {fs:15, a:'middle', c:'csv-tb', lh:19}));
      s += e5pIn(i * 2 + 1, e5pArrow(200, m, 239, m, 'e5p-deep', 7) + (i < 3 ? e5pLab(217, m - 11, f.y, {c:'csv-th'}) : '') + e5pShape(T, F[i]) + (i === 3 ? e5pLine(T, 'e5p-sline e5p-golds', 4.5) : i === 1 ? e5pLine(T, 'e5p-mline', 1.6) : '') + e5pDot(256, m, 3.5, i === 3 ? 'e5p-gold' : i ? 'e5p-onblood' : 'e5p-bg') + csvText(306, m - 3, [f.g[i], f.w[i]], {fs:15, a:'middle', c:['csv-tw', 'e5p-onblood', 'e5p-onblood', 'csv-tb'][i], lh:18}));
      y += h;
      if (i < 3) { s += e5pIn(i * 2 + 1, e5pArrow(96, y + 2, 96, y + 22, 'e5p-deep', 7) + e5pLab(108, y + 18, f.n, {a:'start', c:'csv-th'})); y += 25; }
    });
    return e5pOne(y + 8, 0, s);
  };
  CSV_DRAW['e5-sbar'] = function(f){
    var s = e5pIn(0, csvRect(58, 14, 290, 330, 'e5p-deep', 26) + csvRect(68, 32, 270, 288, 'e5p-white', 8) + csvRect(178, 21, 50, 5, 'e5p-white', 2.5) + e5pDot(203, 332, 6, 'e5p-white'));
    f.m.forEach(function(m, i){
      var y = 42 + i * 69;
      s += e5pIn(i * 2 + 1, e5pDot(32, y + 29, 19, 'e5p-teal') + e5pLab(32, y + 35.5, m[0], {fs:19, c:'csv-tw'}) + (i < 3 ? e5pArrow(32, y + 51, 32, y + 77, 'e5p-deep', 6) : ''));
      s += e5pIn(i * 2 + 2, e5pShape('M92 ' + y + ' H314 Q326 ' + y + ' 326 ' + (y + 12) + ' V' + (y + 46) + ' Q326 ' + (y + 58) + ' 314 ' + (y + 58) + ' H92 Q80 ' + (y + 58) + ' 80 ' + (y + 46) + ' V' + (y + 36) + ' L70 ' + (y + 29) + ' L80 ' + (y + 22) + ' V' + (y + 12) + ' Q80 ' + y + ' 92 ' + y + ' Z', 'e5p-bg') + e5pLab(94, y + 25, m[1], {a:'start', fs:16.5, c:'csv-th'}) + e5pLab(94, y + 45, m[2], {a:'start', c:'csv-t'}));
    });
    return e5pFoot(e5pOne(350, 0, s), f.foot);
  };
  CSV_DRAW['e5-incident-reports'] = function(f){
    function gear(x, y, r, c){ var g = ''; for (var i = 0; i < 8; i++) g += '<g transform="rotate(' + i * 45 + ')">' + csvRect(-r * .22, -r * 1.32, r * .44, r * .6, c, 2) + '</g>'; return '<g transform="translate(' + x + ' ' + y + ')">' + g + e5pDot(0, 0, r, c) + e5pDot(0, 0, r * .42, 'e5p-white') + '</g>'; }
    var s = e5pIn(0, e5pPart('warn', 180, 38, .85) + e5pLab(180, 84, f.top, {fs:16, c:'csv-tc'}));
    s += e5pIn(1, e5pArrow(144, 96, 112, 120, 'e5p-deep', 8) + e5pArrow(216, 96, 248, 120, 'e5p-deep', 8));
    s += [f.a, f.b].map(function(p, i){
      var x = i ? 268 : 92;
      return e5pIn(i + 2, out2('M' + (x - 40) + ' 128 H' + (x + 40) + ' V222 H' + (x - 40) + ' Z', 'e5p-white') + e5pLine('M' + (x - 28) + ' 142 H' + (x + 28) + ' M' + (x - 28) + ' 153 H' + (x + 14), 'e5p-mline', 3) + (i ? e5pPart('heart', x, 190, .75) : gear(x - 9, 184, 13, 'e5p-teal') + gear(x + 16, 201, 9, 'e5p-deep')) + e5pLab(x, 246, p[0], {fs:16.5, c:'csv-th'}) + csvText(x, 267, p[1].split('\n'), {fs:15, a:'middle', lh:19}));
    }).join('');
    s += e5pIn(3, [0, 1, 2, 3, 4, 5].map(function(i){ return csvRect(171, 126 + i * 17, 18, 14, 'e5p-amber', 2); }).join(''));
    return e5pFoot(e5pOne(294, 0, s), f.foot, 1);
  };
  CSV_DRAW['e5-chain-of-command'] = function(f){
    var s = e5pIn(0, e5pLine('M46 18 V292 M106 18 V292', 'e5p-line', 8)), c = ['e5p-deep', 'e5p-teal', 'e5p-teal', 'e5p-teal'];
    f.r.forEach(function(r, i){
      var y = 48 + i * 68;
      s += e5pIn(8 - i * 2, e5pLine('M46 ' + y + ' H128', 'e5p-line', 8) + csvRect(124, y - 27, 222, 54, 'e5p-white', 10) + e5pLab(138, y + (r[1] ? -3 : 6), r[0], {a:'start', fs:16.5, c:'csv-th'}) + (r[1] ? e5pLab(138, y + 17, r[1], {a:'start', c:'csv-t'}) : ''));
    });
    s += e5pIn(1, e5pPart('stand', 76, 219, .95)) + e5pIn(3, e5pArrow(24, 262, 24, 52, 'e5p-teal', 10));
    return e5pFoot(e5pOne(298, 0, s), f.foot, 1);
  };
  CSV_DRAW['e5-rapid-response'] = function(f){
    return e5pFoot(e5pTwo(f, 180, [0, 1], function(x, i, d){
      var s = csvRect(38, 122, 96, 74, 'e5p-teal', 3) + e5pShape('M86 76 L148 126 H24 Z', 'e5p-deep') + csvRect(50, 138, 30, 28, 'e5p-white', 2) + csvRect(94, 146, 26, 50, 'e5p-white', 2);
      function pf(a, b, r){ return e5pDot(a, b, r, 'e5p-muted'); }
      s = at(x, d, s + e5pLine('M14 197 H158', 'e5p-line', 4));
      return s + at(x, d + 1, i ? e5pPart('fire', 60, 82, 1.05, {c:'e5p-amber'}) + e5pPart('fire', 108, 78, 1.25, {c:'e5p-amber'}) + e5pPart('fire', 65, 146, .8, {c:'e5p-amber'}) + e5pPart('fire', 107, 176, .7, {c:'e5p-amber'}) : pf(60, 146, 7) + pf(50, 138, 9) + pf(38, 124, 10) + pf(28, 106, 12) + pf(36, 86, 13) + pf(26, 64, 15) + pf(46, 60, 12));
    }), f.foot);
  };
  CSV_DRAW['e5-quality-improvement'] = function(f){
    return e5pTwo(f, 180, [1, 0], function(x, i, d){
      var T = 'M-24 34 V-6 C-32 -12 -28 -24 -17 -24 H17 C28 -24 32 -12 24 -6 V34 Z', cx = i ? 86 : 104, s = '';
      s += '<g transform="translate(' + cx + ' 84)">' + (i ? out2(T, 'e5p-gold', 'e5p-hline', 5) : e5pShape(T, 'e5p-onpus') + e5pLine(T, 'e5p-mline', 1.6) + e5pLine('M-12 -8 l6 6 M4 2 l6 -7 M-8 12 l7 -4', 'e5p-mline', 3)) + '</g>';
      s += csvRect(cx - 50, 116, 100, 72, 'e5p-teal', 16) + csvRect(cx - 36, 112, 72, 9, 'e5p-deep', 4) + csvRect(cx - 40, 186, 16, 8, 'e5p-deep', 2) + csvRect(cx + 24, 186, 16, 8, 'e5p-deep', 2);
      s += e5pDot(cx, 153, 19, 'e5p-white') + (i ? e5pLine('M' + cx + ' 153 V140', 'e5p-tline', 5) : e5pLine('M' + (cx + 1) + ' 153 L' + (cx + 11) + ' 161 M' + (cx - 14) + ' 142 L' + (cx - 5) + ' 149 L' + (cx - 9) + ' 157 L' + (cx - 1) + ' 168', 'e5p-hline', 4));
      if (!i) s += '<g transform="translate(28 130)">' + e5pDot(0, 0, 12, 'e5p-deep') + e5pShape('M-20 46 C-20 24 -12 16 0 16 C12 16 20 24 20 46 Z', 'e5p-deep') + e5pShape('M-11 -8 V-19 C-20 -22 -16 -34 -7 -32 C-4 -39 6 -39 8 -32 C17 -34 20 -22 11 -19 V-8 Z', 'e5p-white') + e5pLine('M-11 -8 V-19 C-20 -22 -16 -34 -7 -32 C-4 -39 6 -39 8 -32 C17 -34 20 -22 11 -19 V-8 Z', 'e5p-line', 2.2) + '</g>' + e5pLine('M94 54 C89 49 99 45 94 39 M114 54 C109 49 119 45 114 39', 'e5p-mline', 3);
      return at(x, d, s) + (i ? e5pPart('check', x + 146, 60, .62, {d:d + 1}) : e5pPart('cross', x + 30, 62, .62, {d:d + 1}));
    });
  };
  CSV_DRAW['e5-discharge-planning'] = function(f){
    return stack(f, 104, [1, 0], function(y, i){
      var m = y + 44, s = e5pLine('M74 ' + m + ' H' + (i ? 270 : 230), i ? 'e5p-tline' : 'e5p-mline', 6).replace('/>', i ? '/>' : ' stroke-dasharray="2 14"/>');
      s = e5pIn(i * 4, s + e5pPart('hospital', 42, m, .85, {c:i ? 'e5p-teal' : 'e5p-muted'}) + e5pLab(42, y + 92, f.s) + e5pLab(306, y + 92, f.e));
      if (!i) return s + e5pIn(2, e5pPart('person', 306, m - 2, .82, {c:'e5p-deep'}) + e5pPart('q', 254, m, .62, {c:'e5p-amber'}));
      return s + [['person', 104], ['house', 152], ['bottle', 200], ['book', 248]].map(function(p, n){ return e5pIn(5 + n, ring(p[1], m, 20, 'e5p-white', 'e5p-tline', 2.6) + e5pPart(p[0], p[1], m, .42, {c:'e5p-deep'})); }).join('') + e5pIn(9, e5pPart('car', 310, m, 1));
    });
  };
})();

"use strict";
(function(){
  function el(x, y, rx, ry, c, tf){ return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" class="' + c + '"' + (tf ? ' transform="' + tf + '"' : '') + '/>'; }
  function at(x, y, s, k, d){ return e5pIn(d || 0, s, 'translate(' + x + ' ' + y + ')' + (k ? ' scale(' + k + ')' : '')); }
  function sugar(x, y){ return csvRect(x - 4.5, y - 4.5, 9, 9, 'e5p-gold', 2); }
  function key(out, items){ var y = out.h + 14; items.forEach(function(q){ out.s += q[0](q[2], y) + e5pLab(q[2] + 13, y + 5, q[1], {a:'start', c:'csv-tm'}); }); return {h:y + 14, s:out.s}; }
  function unborn(c){ return e5pLine('M6 6 C18 -8 12 -26 -2 -27', 'e5p-sline ' + c + 's', 23) + e5pDot(-3, 19, 18, c) + e5pLine('M-3 -29 C-20 -30 -24 -14 -10 -13', 'e5p-line', 9) + e5pLine('M7 -5 C0 -10 -7 -3 -14 -3', 'e5p-line', 7); }
  CSV_DRAW['e5-labor'] = function(f){
    var s = '', D = ['M18 26 H24 C38 26 40 46 52 46 C64 46 66 26 80 26 H104 C118 26 120 46 132 46 C144 46 146 26 160 26 H186', 'M18 26 H56 C68 26 68 46 78 46 C88 46 88 26 100 26 H136 C148 26 148 46 158 46 C168 46 168 26 180 26 H186', 'M18 26 H28 L32 21 L40 56 L47 21 L52 26 H112 L116 21 L125 50 L133 21 L138 26 H186'];
    f.rows.forEach(function(r, i){
      var y = 4 + i * 104, hot = i > 0, l = tfFit(r.cap, 148, 15);
      s += e5pIn(i * 2, csvRect(4, y, 352, 97, hot ? 'e5p-hotbg' : 'e5p-bg', 16) + csvRect(12, y + 8, 180, 81, 'e5p-white', 10));
      s += at(0, y, e5pShape('M20 84 C36 84 38 60 52 60 C66 60 68 84 84 84 Z M100 84 C116 84 118 60 132 60 C146 60 148 84 164 84 Z', 'e5p-muted') + e5pLine('M52 14 V84 M132 14 V84', 'e5p-ring'), 0, i * 2 + 1);
      s += at(0, y, e5pLine(D[i], 'e5p-tline', 4), 0, i * 2 + 2);
      s += csvText(202, y + 26, r.t, {fs:16.5, c:hot ? 'csv-tc' : 'csv-th'}) + csvText(202, y + 45, l, {fs:15, lh:18});
    });
    return key({h:312, s:s}, [[function(x, y){ return e5pLine('M' + (x - 14) + ' ' + y + ' H' + (x + 6), 'e5p-tline', 4); }, f.heart, 44], [function(x, y){ return e5pShape('M' + (x - 15) + ' ' + (y + 6) + ' C' + (x - 7) + ' ' + (y + 6) + ' ' + (x - 9) + ' ' + (y - 7) + ' ' + (x - 3) + ' ' + (y - 7) + ' C' + (x + 3) + ' ' + (y - 7) + ' ' + (x + 1) + ' ' + (y + 6) + ' ' + (x + 9) + ' ' + (y + 6) + ' Z', 'e5p-muted'); }, f.sq, 206]]);
  };
  CSV_DRAW['e5-preeclampsia'] = function(f){
    return e5pFoot(e5pTwo(f, 216, [0, 1], function(x, i, d){
      var cx = x + 86, s = '';
      s += e5pIn(d, el(cx, 56, 56, 17, 'e5p-deep') + e5pLab(cx, 61, f.pl, {c:'csv-tw'}) + csvRect(cx - 9, 71, 18, 9, 'e5p-deep', 2));
      s += e5pIn(d + 1, i ? e5pLine('M' + cx + ' 80 V88 M' + cx + ' 104 V112', 'e5p-hline', 7) + e5pLine('M' + cx + ' 86 V106', 'e5p-hline', 2) + e5pLine('M' + (cx - 1) + ' 88 l-6 6 M' + (cx + 1) + ' 88 l6 5 M' + (cx - 1) + ' 104 l-5 -5 M' + (cx + 2) + ' 104 l6 -5', 'e5p-hline', 2.4) + e5pLine('M' + (cx + 16) + ' 88 l6 -5 M' + (cx + 18) + ' 97 h8 M' + (cx - 16) + ' 88 l-6 -5 M' + (cx - 18) + ' 97 h-8', 'e5p-hline', 2.4) : e5pLine('M' + cx + ' 80 V112', 'e5p-tline', 9));
      s += e5pPart('baby', cx, 134, .82, {d:d + 1});
      if (i) s += at(cx, 193, e5pShape('M-80 -7 H80 V7 H-80 Z', 'e5p-white') + e5pLine('M-78 -9 H78 M-78 9 H78', 'e5p-hline', 6) + e5pArrow(-52, -32, -52, -15, 'e5p-amber', 7) + e5pArrow(52, -32, 52, -15, 'e5p-amber', 7) + [[-30, 21], [2, 23], [32, 21]].map(function(q){ return '<g transform="translate(' + q[0] + ' ' + q[1] + ') scale(.2)">' + E5P_PART.drop('e5p-amber') + '</g>'; }).join(''), 0, d + 2);
      else s += at(cx, 187, e5pShape('M-80 -17 H80 V17 H-80 Z', 'e5p-white') + e5pLine('M-78 -18 H78 M-78 18 H78', 'e5p-line', 3.5) + e5pArrow(-46, 0, 46, 0, 'e5p-teal', 8), 0, d + 2);
      return s + e5pLab(cx, 238, f.ves, {c:i ? 'csv-tc' : 'csv-th'});
    }), f.foot);
  };
  CSV_DRAW['e5-pph'] = function(f){
    return e5pFoot(e5pTwo(f, 184, [0, 1], function(x, i, d){
      var s = '', H = [-58, -22, 22, 58];
      s += e5pShape(i ? 'M0 -62 C52 -66 72 -34 64 2 C58 28 24 34 18 68 H-18 C-24 34 -58 28 -64 2 C-72 -34 -52 -66 0 -62 Z' : 'M0 -56 C40 -56 54 -32 48 -2 C44 20 22 32 17 68 H-17 C-22 32 -44 20 -48 -2 C-54 -32 -40 -56 0 -56 Z', 'e5p-teal');
      s += e5pShape(i ? 'M-38 -24 C-20 -38 20 -38 38 -24 C38 6 10 26 9 68 H-9 C-10 26 -38 6 -38 -24 Z' : 'M-15 -10 C-7 -16 7 -16 15 -10 C14 6 6 20 4 68 H-4 C-6 20 -14 6 -15 -10 Z', 'e5p-white');
      if (i) s += e5pShape('M-24 10 C-10 4 10 4 24 10 C14 28 9 44 9 68 H-9 C-9 44 -14 28 -24 10 Z', 'e5p-amber');
      s += H.map(function(a){ return '<g transform="translate(0 ' + (i ? 6 : 2) + ') rotate(' + a + ')">' + (i ? e5pLine('M0 -84 V-40', 'e5p-line', 15) + e5pLine('M0 -86 V-38', 'e5p-hline', 9) + '<g transform="translate(0 -24)">' + e5pDot(0, 0, 4, 'e5p-amber') + '</g>' : e5pLine('M0 -74 V-58', 'e5p-line', 14) + e5pLine('M0 -76 V-60', 'e5p-hline', 8) + e5pLine('M0 -56 V-24', 'e5p-line', 4)) + '</g>'; }).join('');
      if (i) s += [[-7, 78], [6, 86], [-2, 94]].map(function(q){ return e5pDot(q[0], q[1], 4, 'e5p-amber'); }).join('');
      else s += e5pArrow(-76, 4, -53, 4, 'e5p-deep', 9) + e5pArrow(76, 4, 53, 4, 'e5p-deep', 9);
      return at(x + 86, i ? 116 : 122, s, 0, d + 1);
    }), f.foot);
  };
  CSV_DRAW['e5-rh'] = function(f){
    function dog(m){ return e5pShape('M-34 60 C-34 34 -26 20 -20 12 L12 16 C14 30 20 40 20 60 Z', 'e5p-teal') + e5pLine('M-20 20 L12 24', 'e5p-wline', 5) + e5pDot(-7, -4, 21, 'e5p-teal') + (m === 1 ? e5pShape('M2 -14 L30 -12 C35 -10 34 -2 30 -1 L10 2 L26 9 C26 15 20 16 14 15 L0 12 Z', 'e5p-teal') + e5pShape('M16 -1 l3 5 l3 -6 Z M24 -2 l2 5 l3 -5 Z', 'e5p-white') : e5pShape('M2 -13 L28 -8 C36 -6 36 8 28 9 L2 14 Z', 'e5p-teal') + e5pLine('M14 6 H28', 'e5p-wline', 2.2)) + e5pDot(31, -7, 4.5, 'e5p-ink') + (m === 2 ? e5pLine('M-3 -9 q4 4 8 0', 'e5p-wline', 2.6) : e5pDot(2, -10, 3.4, 'e5p-white')) + e5pShape(m === 1 ? 'M-18 -18 C-34 -30 -40 -24 -36 -16 C-32 -8 -24 -2 -16 -2 Z' : 'M-14 -20 C-32 -22 -34 4 -28 18 C-20 20 -14 6 -10 -8 Z', 'e5p-deep'); }
    function cell(){ return e5pDot(0, 0, 18, 'e5p-gold') + '<circle r="18" class="e5p-line"/>' + e5pShape('M-9 -2.2 H-2.2 V-9 H2.2 V-2.2 H9 V2.2 H2.2 V9 H-2.2 V2.2 H-9 Z', 'e5p-onpus'); }
    return e5pFoot(e5pThree(f.cols, 158, [0, 1, 0], function(x, i, d){
      var s = at(x + 39, 127, dog(i), 0, d);
      s += at(x + 84, 64, cell(), 0, d + 1);
      if (i === 0) s += e5pIn(d + 2, e5pLine('M' + (x + 78) + ' 112 q8 -8 2 -14 M' + (x + 88) + ' 114 q10 -10 3 -20', 'e5p-tline', 2.8));
      if (i === 1) s += e5pIn(d + 2, [[50, 82, 65], [56, 54, 100], [88, 94, 0]].map(function(q){ return '<g transform="translate(' + (x + q[0]) + ' ' + q[1] + ') rotate(' + q[2] + ')">' + e5pLine('M0 12 V0 L-7 -8 M0 0 L7 -8', 'e5p-hline', 4.5) + '</g>'; }).join(''));
      if (i === 2) s += at(x + 79, 74, e5pShape('M-28 -34 L-9 -28 V30 L-28 24 Z M-9 -28 L9 -34 V24 L-9 30 Z M9 -34 L27 -28 V30 L9 24 Z', 'e5p-white') + e5pLine('M-28 -34 L-9 -28 V30 L-28 24 Z M-9 -28 L9 -34 V24 L-9 30 M9 -34 L27 -28 V30 L9 24', 'e5p-line', 2.8) + '<circle cy="-2" r="15" class="e5p-ring"/>', 0, d + 2);
      return s;
    }), f.foot);
  };
  CSV_DRAW['e5-gdm'] = function(f){
    var out = e5pTwo(f, 186, [1, 1], function(x, i, d){
      var cx = x + 94, s = '';
      s += e5pIn(d, el(cx, 148, 65, 58, 'e5p-cell') + e5pDot(cx, 66, 28, 'e5p-teal') + e5pDot(cx - 9, 63, 3, 'e5p-white') + e5pDot(cx + 9, 63, 3, 'e5p-white') + e5pLine('M' + (cx - 7) + ' 74 q7 6 14 0', 'e5p-wline', 2.6));
      s += at(cx, 156, e5pShape('M-34 26 V-4 L-18 -14 V-4 L-2 -14 V-4 L14 -14 V-24 H24 V-4 H34 V26 Z', 'e5p-deep') + csvRect(-26, 6, 9, 9, 'e5p-white', 1) + csvRect(-9, 6, 9, 9, 'e5p-white', 1) + csvRect(8, 6, 9, 9, 'e5p-white', 1), 0, d + 1);
      s += e5pIn(d + 2, [[19, 122], [29, 113], [16, 109], [36, 124], [5, 116], [48, 134]].map(function(q){ return e5pDot(cx + q[0], q[1], 5, 'e5p-oxy'); }).join(''));
      if (i) s += e5pIn(d + 1, e5pLine('M' + (x + 6) + ' 134 h9', 'e5p-sline e5p-mutes', 14)) + e5pPart('cross', x + 25, 134, .32, {d:d + 2}) + e5pIn(d, sugar(cx - 24, 116));
      else s += e5pIn(d + 1, csvRect(x + 2, 126, 34, 17, 'e5p-soft', 0) + e5pLine('M' + (x + 3) + ' 126 H' + (x + 32) + ' M' + (x + 3) + ' 143 H' + (x + 32), 'e5p-line', 2.6) + sugar(x + 12, 134) + sugar(x + 27, 135) + [[-50, 134], [-40, 118], [-26, 126], [-22, 110], [-10, 121], [-8, 105], [-52, 153], [-46, 172], [46, 150], [46, 170], [-30, 191], [-10, 194], [12, 194], [32, 189]].map(function(q){ return sugar(cx + q[0], q[1]); }).join(''));
      return s;
    });
    out = key(out, [[sugar, f.sug, 92], [function(x, y){ return e5pDot(x, y, 5.5, 'e5p-oxy'); }, f.ins, 200]]);
    return e5pFoot({h:out.h - 8, s:out.s}, f.foot);
  };
  CSV_DRAW['e5-previa-abruption'] = function(f){
    var W = 'M-13 84 C-14 62 -62 44 -62 -14 C-62 -56 -34 -78 0 -78 C34 -78 62 -56 62 -14 C62 44 14 62 13 84';
    var out = e5pTwo(f, 200, [1, 1], function(x, i, d){
      var s = e5pShape(W + ' Z', 'e5p-white');
      s += '<g transform="translate(' + (i ? '-14 6' : '-2 -30') + ')">' + unborn('e5p-teal') + '</g>';
      if (i) s += e5pShape('M20 -76 C46 -68 62 -42 62 -14 C62 -4 60 6 56 14 C38 -2 24 -36 20 -76 Z', 'e5p-amber') + e5pShape('M20 -76 C24 -36 38 -2 56 14 C36 22 0 -30 8 -70 C10 -76 14 -78 20 -76 Z', 'e5p-deep');
      else s += e5pShape('M-48 26 C-24 44 24 44 48 26 C44 48 20 56 14 70 H-14 C-20 56 -44 48 -48 26 Z', 'e5p-deep') + [[-4, 80], [6, 91], [-3, 101]].map(function(q){ return e5pDot(q[0], q[1], 4.5, 'e5p-amber'); }).join('');
      s += e5pLine(W, i ? 'e5p-hline' : 'e5p-tline', i ? 10 : 6);
      return at(x + 86, 122, s, 0, d + 1);
    });
    return e5pFoot((function(k){ return {h:k.h - 8, s:k.s}; })(key(out, [[function(x, y){ return e5pDot(x, y, 7, 'e5p-deep'); }, f.pl, 90], [function(x, y){ return e5pDot(x, y, 7, 'e5p-amber'); }, f.bl, 214]])), f.foot, 1);
  };
  CSV_DRAW['e5-newborn-jaundice'] = function(f){
    var s = '';
    s += e5pIn(1, [[34, 62, 0], [62, 48, 1], [92, 62, 1]].map(function(q){ return '<g transform="translate(' + q[0] + ' ' + q[1] + ')">' + e5pDot(0, 0, 15, 'e5p-teal') + (q[2] ? e5pLine('M-3 -17 L3 -7 L-4 0 L4 8 L-1 17', q[2] ? 'e5p-wline' : '', 4) : e5pDot(0, 0, 6, 'e5p-dim')) + '</g>'; }).join('')) + e5pLab(116, 48, f.cells, {a:'start'});
    s += e5pIn(2, e5pArrow(62, 84, 62, 108, 'e5p-amber', 8));
    s += e5pIn(3, [[30, 146], [54, 146], [78, 146], [102, 146], [126, 146], [150, 146], [42, 126], [66, 126], [90, 126], [114, 126], [138, 126], [102, 107], [126, 107]].map(function(q){ return csvRect(q[0] - 10.5, q[1] - 9, 21, 18, 'e5p-gold', 5); }).join(''));
    s += e5pIn(0, csvRect(14, 157, 240, 16, 'e5p-deep', 8) + [26, 60, 94, 128, 162, 196, 242].map(function(x){ return e5pDot(x, 165, 4, 'e5p-white'); }).join(''));
    s += at(213, 126, E5P_PART.liver('e5p-teal'), 1.5, 2) + e5pLab(209, 129, f.liver, {fs:16, c:'csv-tw'});
    s += e5pIn(4, e5pArrow(262, 144, 284, 144, 'e5p-teal', 8) + '<g transform="translate(316 140)">' + e5pLine('M-10 -20 C-10 -36 10 -36 10 -20', 'e5p-line', 3.4) + e5pShape('M-20 -20 H20 L17 30 H-17 Z', 'e5p-white') + e5pLine('M-20 -20 H20 L17 30 H-17 Z', 'e5p-line', 3) + csvRect(-10, 6, 21, 18, 'e5p-gold', 5) + '</g>');
    s += e5pLab(92, 195, f.line, {c:'csv-tc'}) + e5pLab(213, 195, f.slow, {c:'csv-t'}) + e5pLab(316, 195, f.out);
    return e5pFoot(e5pOne(224, 0, s), f.foot, 1);
  };
  CSV_DRAW['e5-apgar'] = function(f){
    var s = e5pIn(1, csvRect(12, 12, 336, 198, 'e5p-white', 12)), M = [1, 2, 1, 1, 1];
    s += e5pLab(24, 34, f.head, {a:'start', c:'csv-tm'}) + [0, 1, 2].map(function(n){ return e5pLab(268 + n * 31, 34, f.n[n], {c:'csv-tm'}); }).join('');
    f.rows.forEach(function(r, i){
      var y = 58 + i * 34;
      s += e5pIn(i + 1, e5pLine('M22 ' + (y - 17) + ' H338', 'e5p-mline', .8) + [0, 1, 2].map(function(n){ return n === M[i] ? '<g transform="translate(' + (268 + n * 31) + ' ' + y + ') scale(.46)">' + E5P_PART.check(n === 2 ? 'e5p-teal' : 'e5p-deep') + '</g>' : '<circle cx="' + (268 + n * 31) + '" cy="' + y + '" r="10" class="e5p-mline" style="stroke-width:1.6"/>'; }).join('')) + e5pLab(24, y + 5, r[0], {a:'start'}) + e5pLab(112, y + 5, r[1], {a:'start', c:'csv-t'});
    });
    s += e5pIn(7, csvRect(12, 246, 91, 22, 'e5p-amber', 6) + csvRect(107, 246, 91, 22, 'e5p-muted', 6) + csvRect(202, 246, 146, 22, 'e5p-teal', 6) + e5pShape('M184 245 l-8 -12 h16 Z', 'e5p-deep'));
    s += e5pLab(184, 227, f.tot, {fs:16, c:'csv-th'}) + f.z.map(function(z, i){ var x = [57, 152, 275][i]; return e5pLab(x, 262, z[0], {c:'csv-tw'}) + e5pLab(x, 286, z[1], {c:'csv-t'}); }).join('');
    return e5pOne(308, 0, s);
  };
  CSV_DRAW['e5-pregnancy-changes'] = function(f){
    return e5pFoot(e5pTwo(f, 186, [1, 0], function(x, i, d){
      var cx = x + (i ? 98 : 86), s = '';
      s += e5pIn(d, csvRect(x + 6, 184, 160, 9, 'e5p-deep', 3));
      if (i) s += e5pIn(d, el(cx + 2, 112, 56, 70, 'e5p-cell') + csvRect(cx - 47, 100, 20, 26, 'e5p-muted', 6)) + e5pIn(d + 1, e5pDot(cx + 9, 130, 40, 'e5p-teal') + e5pLab(cx + 9, 135, f.womb, {c:'csv-tw', fs:16})) + e5pIn(d + 2, e5pDot(cx - 26, 82, 12, 'e5p-oxy')) + e5pPoint(x + 8, 48, f.vein, x + 34, 53, cx - 34, 74, {a:'start', c:'csv-th'});
      else s += e5pIn(d, el(cx, 122, 78, 60, 'e5p-cell') + csvRect(cx - 9, 156, 26, 20, 'e5p-muted', 6)) + e5pIn(d + 1, e5pDot(cx, 108, 42, 'e5p-teal') + e5pLab(cx, 113, f.womb, {c:'csv-tw', fs:16}) + e5pArrow(cx - 22, 128, cx - 22, 146, 'e5p-white', 7)) + e5pIn(d + 2, el(cx - 24, 153, 15, 4.5, 'e5p-amber', 'rotate(20 ' + (cx - 24) + ' 153)')) + e5pPoint(x + 8, 211, f.vein, x + 40, 197, cx - 27, 158, {a:'start', c:'csv-tc'});
      s += i ? e5pPoint(x + 8, 211, f.sp, x + 28, 197, cx - 37, 118, {a:'start', c:'csv-t'}) : e5pPoint(x + 164, 211, f.sp, x + 134, 197, cx + 6, 168, {a:'end', c:'csv-t'});
      return s;
    }), f.foot);
  };
  CSV_DRAW['e5-contraception'] = function(f){
    return e5pFoot(e5pTwo(f, 164, [0, 0], function(x, i, d){
      var s = '', wall = i ? 142 : 60;
      s += e5pIn(d, csvRect(x + 6, 62, 160, 40, 'e5p-white', 10) + csvRect(x + 6, 124, 160, 40, 'e5p-white', 10));
      s += e5pLab(x + 12, 53, f.sperm, {a:'start'}) + e5pLab(x + 160, 53, f.egg, {a:'end'}) + e5pLab(x + 12, 184, f.germ, {a:'start', c:'csv-tc'}) + e5pLab(x + 160, 184, f.you, {a:'end'});
      s += e5pIn(d + 1, [[16, 74], [40, 82], [18, 91]].map(function(q){ return '<g transform="translate(' + (x + q[0]) + ' ' + q[1] + ')">' + e5pLine('M0 0 c3 -5 6 5 9 0 s6 4 9 0', 'e5p-line', 2.2) + el(22, 0, 6, 4, 'e5p-deep') + '</g>'; }).join('') + e5pDot(x + 145, 82, 14, 'e5p-gold') + '<circle cx="' + (x + 145) + '" cy="82" r="14" class="e5p-line" style="stroke-width:2.4"/>');
      s += e5pPart('germ', x + 26, 144, .5, {d:d + 1}) + e5pPart('person', x + 145, 145, .52, {d:d + 1}) + e5pPart('germ', x + 56, 144, .5, {d:d + 1});
      s += e5pIn(d + 2, csvRect(x + 82, 52, 16, i ? 122 : 60, 'e5p-teal', 4) + e5pLine((i ? [68, 84, 100, 116, 132, 148, 164] : [68, 84, 100]).map(function(y, n){ return 'M' + (x + 84) + ' ' + y + ' H' + (x + 96); }).join(' '), 'e5p-wline', 2));
      s += e5pIn(d + 3, i ? '' : e5pArrow(x + 75, 144, x + 124, 144, 'e5p-amber', 8));
      return s;
    }), f.foot);
  };
  CSV_DRAW['e5-prenatal-tests'] = function(f){
    return e5pTwo(f, 186, [0, 0], function(x, i, d){
      var s = '';
      s += e5pIn(d, e5pLine('M' + (x + 10) + ' 206 H' + (x + 162), 'e5p-line', 4) + csvRect(x + 44, 90, 84, 116, 'e5p-deep', 4) + csvRect(x + 52, 98, 68, 108, 'e5p-white', 0));
      if (i) s += e5pIn(d + 1, e5pShape('M' + (x + 52) + ' 98 L' + (x + 18) + ' 88 V212 L' + (x + 52) + ' 206 Z', 'e5p-teal') + e5pDot(x + 26, 154, 3.6, 'e5p-white')) + e5pPart('fire', x + 87, 170, 1, {d:d + 2, c:'e5p-amber'}) + e5pPart('lens', x + 136, 66, .85, {d:d + 2});
      else s += e5pIn(d + 1, csvRect(x + 53, 99, 66, 107, 'e5p-teal', 0) + e5pDot(x + 110, 156, 3.6, 'e5p-white')) + e5pIn(d + 1, csvRect(x + 60, 32, 52, 9, 'e5p-deep', 2) + e5pShape('M' + (x + 64) + ' 41 H' + (x + 108) + ' C' + (x + 106) + ' 56 ' + (x + 66) + ' 56 ' + (x + 64) + ' 41 Z', 'e5p-white') + e5pLine('M' + (x + 64) + ' 41 H' + (x + 108) + ' C' + (x + 106) + ' 56 ' + (x + 66) + ' 56 ' + (x + 64) + ' 41 Z') + e5pDot(x + 86, 47, 3, 'e5p-amber') + e5pLine('M' + (x + 54) + ' 50 q-6 7 -4 16 M' + (x + 42) + ' 48 q-9 11 -6 24 M' + (x + 118) + ' 50 q6 7 4 16 M' + (x + 130) + ' 48 q9 11 6 24', 'e5p-hline', 3.4)) +
        e5pIn(d + 2, e5pLine('M' + (x + 74) + ' 84 q-7 -7 0 -13 M' + (x + 86) + ' 84 q-7 -8 0 -16 M' + (x + 98) + ' 84 q-7 -7 0 -13', 'e5p-mline', 3)) + e5pPart('q', x + 80, 146, .9, {c:'e5p-deep', d:d + 2});
      return s;
    });
  };
  CSV_DRAW['e5-fetal-testing'] = function(f){
    return e5pFoot(e5pThree(f.cols, 178, [0, 0, 0], function(x, i, d){
      var s = '', HO = 'M46 57 C46 74 ' + (i === 2 ? '68 72 68 92' : '56 74 56 92');
      s += e5pIn(d, e5pShape('M20 44 H76 L68 58 H28 Z', 'e5p-deep') + csvRect(36, 35, 18, 9, 'e5p-teal', 2) + e5pLine('M8 58 q8 -5 16 0 t16 0 t16 0 t16 0 t16 0 t16 0', 'e5p-tline', 2.6), 'translate(' + x + ' 0)');
      s += at(x, 0, e5pLine(HO, 'e5p-line', 10) + e5pLine(HO, 'e5p-wline', 4.5), 0, d + 1);
      s += at(x + (i === 2 ? 68 : 56), 108, e5pLine('M-6 16 L-14 28 M6 16 L' + (i ? '10 30' : '18 24'), 'e5p-sline e5p-teals', 8) + e5pLine('M-10 8 L-20 14 M10 8 L20 ' + (i ? 14 : 2), 'e5p-sline e5p-teals', 6) + csvRect(-10, 2, 20, 20, 'e5p-teal', 7) + e5pDot(0, -7, 14, 'e5p-deep') + el(0, -6, 9, 7.5, 'e5p-white') + e5pDot(-3, -6, 1.6, 'e5p-ink') + e5pDot(3, -6, 1.6, 'e5p-ink'), 0, d + 1);
      if (i === 1) s += at(x, 0, e5pArrow(24, 76, 42, 76, 'e5p-amber', 7) + e5pArrow(84, 76, 64, 76, 'e5p-amber', 7), 0, d + 2);
      if (i === 0) s += at(x, 0, e5pLine('M82 128 q7 2 10 -5 M84 136 q12 2 16 -8 M84 108 q7 -2 8 -9', 'e5p-tline', 2.8), 0, d + 2);
      if (i < 2) s += at(x, 0, csvRect(8, 154, 96, 46, 'e5p-white', 8) + e5pLine(i ? 'M14 178 l5 -4 l5 7 l5 -6 l5 5 l5 -5 l5 6 l5 -5 l5 5 l5 -6 l5 6 l5 -4 l5 5 l5 -6 l5 5 l5 -4 l5 2' : 'M14 187 h12 l4 -3 l4 -14 h10 l4 14 l4 3 h12 l4 -3 l4 -14 h10 l4 14 l4 3 h2', 'e5p-tline', 3.4), 0, d + 2);
      else s += at(x, 0, e5pShape('M34 118 L50 104 V128 Z', 'e5p-soft') + e5pLine('M16 58 V112', 'e5p-line', 3) + csvRect(8, 110, 24, 18, 'e5p-deep', 4) + e5pShape('M32 115 L39 111 V127 L32 123 Z', 'e5p-deep') + e5pDot(18, 119, 4, 'e5p-white') + [[94, 84, 4], [100, 100, 3], [96, 120, 4], [90, 146, 3], [24, 148, 4], [36, 160, 3], [52, 168, 4], [76, 164, 4], [100, 168, 3], [16, 176, 3], [64, 186, 3], [88, 186, 4], [36, 188, 4]].map(function(q){ return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + q[2] + '" class="e5p-tline" style="stroke-width:2"/>'; }).join(''), 0, d + 2);
      return s;
    }), f.foot);
  };
  CSV_DRAW['e5-nows'] = function(f){
    return e5pFoot(e5pThree(f.cols, 158, [0, 1, 0], function(x, i, d){
      var s = '', c = i === 1 ? 'e5p-hline' : 'e5p-tline', y = 142;
      s += at(x + 54, y, e5pLine('M30 -30 L42 -52', 'e5p-line', 3) + csvRect(-46, -30, 92, 62, 'e5p-deep', 10) + e5pDot(-15, 1, 23, 'e5p-white') + (i === 1 ? e5pLine('M-26 -7 l7 3 l-7 3 M-4 -7 l-7 3 l7 3', 'e5p-line', 2.6) + el(-15, 11, 6, 7, 'e5p-ink') : e5pLine('M-27 -2 q4 4 8 0 M-11 -2 q4 4 8 0 M-20 9 q5 4 10 0', 'e5p-line', 2.6)) + e5pDot(28, 1, 11, 'e5p-soft') + '<g transform="rotate(' + (i === 1 ? 120 : -50) + ' 28 1)">' + e5pLine('M28 1 V-7', 'e5p-line', 3.4) + '</g>', 0, d);
      s += at(x + 41, y - 38, i === 1 ? e5pLine('M-10 -6 q10 -9 20 0 M-20 -18 q20 -18 40 0 M-28 -31 q28 -26 56 0 M-34 -45 q34 -32 68 0', c, 5) : e5pLine('M-9 -4 q9 -8 18 0', c, 4), 0, d + 1);
      if (i === 0) s += e5pIn(d + 2, '<g transform="translate(' + (x + 90) + ' 168) rotate(-24) scale(.72)">' + E5P_PART.hand('e5p-muted') + '</g>');
      if (i === 2) s += e5pPart('moon', x + 82, 62, .68, {d:d + 2}) + e5pIn(d + 2, e5pShape('M' + (x + 4) + ' 162 C' + (x + 30) + ' 150 ' + (x + 78) + ' 170 ' + (x + 108) + ' 158 V178 C' + (x + 80) + ' 186 ' + (x + 30) + ' 176 ' + (x + 4) + ' 182 Z', 'e5p-teal') + e5pLine('M' + (x + 12) + ' 172 C' + (x + 34) + ' 163 ' + (x + 78) + ' 180 ' + (x + 100) + ' 170', 'e5p-wline', 2.4));
      return s;
    }), f.foot);
  };
  CSV_DRAW['e5-meconium'] = function(f){
    return e5pFoot(e5pThree(f.cols, 172, [0, 1, 1], function(x, i, d){
      var s = '', R = [29, 15, 41][i], cy = [142, 128, 153][i], c = i === 1 ? el(0, cy, 13, 17, 'e5p-cell') : e5pDot(0, cy, R, 'e5p-cell');
      s += c + csvRect(-13, 34, 26, i === 1 ? 86 : 82, 'e5p-white', 0) + e5pLine('M-13 38 V114 M13 38 V114', 'e5p-line', 3.5);
      if (i === 1) s += e5pShape('M-11.5 66 C-4 60 4 70 11.5 62 V102 C4 108 -4 98 -11.5 104 Z', 'e5p-amber') + e5pArrow(0, 38, 0, 58, 'e5p-teal', 6);
      if (i === 2) s += e5pShape('M-11.5 74 C-2 70 5 80 3 88 C5 98 -4 106 -11.5 102 Z', 'e5p-amber') + e5pArrow(6.5, 40, 6.5, 132, 'e5p-teal', 5) + e5pArrow(-5, 148, -5, 112, 'e5p-amber', 6) + e5pLine('M-52 144 l-1 14 M52 144 l1 14', 'e5p-hline', 3);
      if (i === 0) s += e5pArrow(-5, 44, -5, 128, 'e5p-teal', 5) + e5pArrow(6, 146, 6, 48, 'e5p-deep', 5);
      return at(x + 56, 0, s, 0, d);
    }), f.foot);
  };
  CSV_DRAW['e5-gtpal'] = function(f){
    var s = e5pIn(0, csvRect(12, 12, 336, 262, 'e5p-deep', 14) + csvRect(20, 17, 84, 49, 'e5p-white', 10)) + e5pPart('baby', 42, 41, .72, {d:1}) + e5pPart('baby', 82, 41, .72, {d:1}) + csvText(112, 38, f.ex.split('\n'), {fs:15, lh:19, c:'csv-tw'});
    f.rows.forEach(function(r, i){
      var y = 72 + i * 39, up = r[2] !== f.zero;
      s += e5pIn(i + 1, csvRect(20, y, 320, 34, 'e5p-white', 8) + csvRect(20, y, 36, 34, 'e5p-teal', 8) + csvRect(300, y, 40, 34, up ? 'e5p-gold' : 'e5p-bg', 8)) + e5pLab(38, y + 23, r[0], {fs:18, c:'csv-tw'}) + e5pLab(66, y + 22, r[1], {a:'start', c:'csv-t'}) + e5pLab(320, y + 23, r[2], {fs:18, c:up ? 'e5p-onpus' : 'csv-tm'});
    });
    return e5pFoot(e5pOne(278, 0, s), f.foot);
  };
  CSV_DRAW['e5-fundus-lochia'] = function(f){
    return e5pFoot(e5pThree(f.cols, 168, [0, 1, 1], function(x, i, d){
      var s = '', U = ['M0 -34 C28 -34 34 -14 28 6 C22 22 12 28 10 46 H-10 C-12 28 -22 22 -28 6 C-34 -14 -28 -34 0 -34 Z', 'M-6 -42 C16 -50 44 -38 45 -14 C48 6 36 18 26 24 C18 32 15 38 13 46 H-13 C-15 38 -20 30 -30 22 C-42 14 -48 0 -44 -16 C-42 -34 -24 -38 -6 -42 Z'][i === 1 ? 1 : 0];
      var H = i === 1 ? [[-26, -14, 6], [-6, -26, 7], [18, -24, 6], [30, -4, 6], [6, -6, 7], [-14, 8, 6], [12, 16, 5]] : [[-15, -8, 2.2], [-3, -20, 2.2], [12, -16, 2.2], [17, 0, 2.2], [3, -4, 2.2], [-7, 8, 2.2], [7, 12, 2.2]];
      s += e5pIn(d, e5pLine('M' + (x + 56) + ' 38 V190', 'e5p-ring'));
      s += e5pIn(d + 1, i === 2 ? e5pShape('M-34 -4 C-34 -28 34 -28 34 -4 C34 18 12 26 5 30 V38 H-5 V30 C-12 26 -34 18 -34 -4 Z', 'e5p-gold') + e5pLine('M-34 -4 C-34 -28 34 -28 34 -4 C34 18 12 26 5 30 V38 M-5 38 V30 C-12 26 -34 18 -34 -4', 'e5p-line', 2.8) : '', 'translate(' + (x + 66) + ' 152)');
      s += e5pIn(d + 1, e5pShape(U, i === 1 ? 'e5p-amber' : 'e5p-teal') + H.map(function(q){ return e5pDot(q[0], q[1], q[2], 'e5p-white'); }).join(''), i === 2 ? 'translate(' + (x + 40) + ' 86) rotate(-14)' : 'translate(' + (x + 56) + ' ' + (i ? 104 : 112) + ')');
      if (i === 0) s += e5pIn(d + 2, e5pArrow(x + 6, 108, x + 24, 108, 'e5p-deep', 7) + e5pArrow(x + 106, 108, x + 88, 108, 'e5p-deep', 7));
      if (i === 1) s += e5pIn(d + 2, [[-5, 160], [5, 171], [-4, 182]].map(function(q){ return e5pDot(x + 56 + q[0], q[1], 4, 'e5p-amber'); }).join(''));
      if (i === 2) s += e5pIn(d + 2, e5pArrow(x + 86, 122, x + 70, 94, 'e5p-amber', 7));
      return s;
    }), f.foot);
  };
  CSV_DRAW['e5-ectopic'] = function(f){
    var T = 'M150 84 C126 58 84 52 58 78 C50 88 50 98 54 106', T2 = 'M210 84 C234 58 276 52 302 78 C310 88 310 98 306 106', s = '';
    s += e5pIn(1, e5pLine(T + ' ' + T2, 'e5p-line', 22) + el(84, 122, 19, 13, 'e5p-muted') + el(276, 122, 19, 13, 'e5p-muted') + e5pLine('M103 122 L148 112 M257 122 L212 112', 'e5p-line', 3.4));
    s += e5pIn(1, e5pShape('M144 78 C160 62 200 62 216 78 C230 104 206 136 200 160 V206 H160 V160 C154 136 130 104 144 78 Z', 'e5p-teal') + e5pLine(T + ' ' + T2, 'e5p-wline', 13));
    s += e5pIn(1, e5pShape('M154 86 C166 80 194 80 206 86 C206 112 190 132 187 160 V206 H173 V160 C170 132 154 112 154 86 Z', 'e5p-white'));
    s += e5pIn(2, '<circle cx="180" cy="104" r="12" class="e5p-ring"/>');
    s += e5pIn(3, el(262, 64, 25, 18, 'e5p-amber', 'rotate(6 262 64)') + el(262, 66, 8, 6, 'e5p-gold') + e5pLine('M262 61 V52', 'e5p-wline', 3) + e5pShape('M262 54 C254 54 251 49 251 45 C258 45 262 48 262 54 C262 48 266 45 273 45 C273 49 270 54 262 54 Z', 'e5p-white'));
    s += e5pIn(4, e5pLine('M262 39 V28 M240 44 L233 35 M284 46 L292 38', 'e5p-hline', 4));
    s += e5pPoint(16, 32, f.pipe, 92, 38, 100, 54, {a:'start'}) + e5pLab(262, 21, f.seed, {c:'csv-tc'}) + e5pPoint(16, 172, f.bed, 104, 170, 174, 112, {a:'start', c:'csv-th'}) + e5pLab(276, 154, f.ov, {c:'csv-tm'});
    return e5pFoot(e5pOne(210, 0, s), f.foot, 1);
  };
  CSV_DRAW['e5-cord-prolapse'] = function(f){
    return e5pFoot(e5pTwo(f, 202, [1, 0], function(x, i, d){
      var s = '', y = i ? 88 : 116, C = i ? 'M-58 36 C-68 70 -54 96 -46 118 C-42 150 -46 202 -28 202 C-12 202 -18 160 -16 108' : 'M-58 36 C-68 70 -48 88 -41 112 C-38 150 -38 200 -14 200 C8 200 6 172 4 140';
      s += e5pShape('M-68 30 C-70 84 -56 98 -54 126 V230 H54 V126 C56 98 70 84 68 30 Z', 'e5p-white') + e5pLine('M-68 32 C-70 84 -56 98 -54 126 V228 M54 228 V126 C56 98 70 84 68 32', 'e5p-line', 4);
      s += e5pLine(C, i ? 'e5p-tline' : 'e5p-hline', i ? 11 : 9) + e5pLine(C, 'e5p-wline', 2);
      s += e5pShape('M-34 32 C-36 52 -24 ' + (y - 24) + ' -16 ' + (y - 20) + ' H28 C36 ' + (y - 24) + ' 46 52 44 32 Z', 'e5p-deep') + e5pDot(6, y, i ? 38 : 41, 'e5p-teal');
      s += (i ? '' : el(-41, 112, 5, 16, 'e5p-amber', 'rotate(-8 -41 112)'));
      if (i) s += '<g transform="translate(14 157) scale(-1.12 1.12)">' + E5P_PART.glove('e5p-muted') + '</g>' + e5pArrow(6, 108, 6, 66, 'e5p-white', 11);
      else s += e5pArrow(6, 92, 6, 138, 'e5p-white', 11) + e5pLine('M-60 104 l-11 -3 M-61 114 h-12 M-60 124 l-11 3', 'e5p-hline', 3.4);
      return at(x + 86, 0, s, 0, d + 1);
    }), f.foot, 1);
  };
  CSV_DRAW['e5-postpartum-mood'] = function(f){
    var CL = 'M-30 14 C-46 14 -46 -8 -29 -8 C-29 -27 -5 -31 2 -17 C14 -27 33 -15 29 -3 C43 -1 42 14 28 14 Z';
    return e5pFoot(e5pThree(f.cols, 162, [0, 1, 1], function(x, i, d){
      var s = e5pIn(d, csvRect(x + 10, 180, 92, 4, 'e5p-deep', 2)) + e5pPart('house', x + 56, 161, .72, {d:d});
      if (i === 0) s += e5pPart('sun', x + 78, 58, .9, {d:d + 1, c:'e5p-gold'}) + at(x + 48, 76, e5pShape(CL, 'e5p-white') + e5pLine(CL, 'e5p-line', 2.8) + e5pLine('M-20 24 l-4 9 M0 24 l-4 9 M20 24 l-4 9', 'e5p-tline', 4), 0, d + 1);
      if (i === 1) s += at(x + 72, 60, e5pShape(CL, 'e5p-muted'), .9, d + 1) + at(x + 46, 82, e5pShape(CL, 'e5p-muted') + e5pLine(CL, 'e5p-line', 2.4), 1.02, d + 1) + e5pIn(d + 2, e5pLine('M' + (x + 14) + ' 108 H' + (x + 76) + ' M' + (x + 38) + ' 119 H' + (x + 98), 'e5p-mline', 4));
      if (i === 2) s += at(x + 78, 56, e5pShape(CL, 'e5p-muted'), .8, d + 1) + at(x + 30, 58, e5pShape(CL, 'e5p-muted'), .7, d + 1) + at(x + 55, 72, e5pShape(CL, 'e5p-muted') + e5pLine(CL, 'e5p-hline', 2.6), 1.12, d + 1) + e5pIn(d + 2, e5pShape('M' + (x + 62) + ' 74 L' + (x + 40) + ' 104 H' + (x + 54) + ' L' + (x + 46) + ' 130 L' + (x + 74) + ' 96 H' + (x + 59) + ' L' + (x + 70) + ' 74 Z', 'e5p-gold') + e5pLine('M' + (x + 8) + ' 118 q12 -8 20 0 t14 -2 M' + (x + 76) + ' 112 q10 -8 16 0 t13 -2 M' + (x + 8) + ' 140 q10 -7 16 0 M' + (x + 86) + ' 134 q10 -7 18 0', 'e5p-hline', 3.4));
      return s;
    }), f.foot, 1);
  };
  CSV_DRAW['e5-oxytocin'] = function(f){
    var out = e5pTwo(f, 190, [0, 1], function(x, i, d){
      var s = '', h = i ? 27 : 32, n = i ? 6 : 3, hills = '', dots = '';
      s += e5pIn(d, csvRect(x + 14, 120, 144, 6, 'e5p-deep', 3)) + at(x + 52, 117, '<g transform="rotate(' + (i ? -9 : -36) + ')">' + csvRect(-4, -9, 78, 9, i ? 'e5p-amber' : 'e5p-teal', 4) + e5pShape('M0 -11 V-58 H22 V-34 C34 -26 56 -30 64 -18 V-11 Z', 'e5p-deep') + '</g>' + (i ? '' : e5pLine('M42 0 V-22', 'e5p-mline', 4)), 0, d + 1);
      s += e5pIn(d, csvRect(x + 8, 136, 156, 58, 'e5p-white', 10));
      for (var k = 0; k < n; k++) {
        var a = x + (i ? 12 + k * 24.4 : 22 + k * 48), w = i ? 26 : h;
        hills += '<path d="M' + a + ' 186 C' + (a + w * .3) + ' 186 ' + (a + w * .28) + ' ' + (i ? 146 : 152) + ' ' + (a + w * .5) + ' ' + (i ? 146 : 152) + ' C' + (a + w * .72) + ' ' + (i ? 146 : 152) + ' ' + (a + w * .7) + ' 186 ' + (a + w) + ' 186 Z" class="' + (i ? 'e5p-amber' : 'e5p-teal') + '"/>';
        if (!i && k < 2) dots += e5pDot(a + 40, 160, 5, 'e5p-oxy') + e5pDot(a + 40, 176, 5, 'e5p-oxy');
      }
      if (i) hills += csvRect(x + 18, 172, 142, 14, 'e5p-amber', 0);
      return s + e5pIn(d + 2, hills + dots) + e5pLab(x + 86, 212, f.time, {c:i ? 'csv-tc' : 'csv-th'});
    });
    out = key(out, [[function(x, y){ return e5pDot(x, y, 6, 'e5p-oxy'); }, f.dot, 78]]);
    return e5pFoot({h:out.h - 4, s:out.s}, f.foot, 1);
  };
  CSV_DRAW['e5-newborn-meds'] = function(f){
    return e5pFoot(e5pThree(f.cols, 156, [0, 0, 0], function(x, i, d){
      var s = at(x + 56, 134, e5pShape('M0 -44 C14 -32 28 -31 40 -31 C42 9 28 32 0 46 C-28 32 -42 9 -40 -31 C-28 -31 -14 -32 0 -44 Z', 'e5p-teal') + [e5pShape('M0 -26 C13 -8 18 0 18 9 C18 20 10 27 0 27 C-10 27 -18 20 -18 9 C-18 0 -13 -8 0 -26 Z', 'e5p-white') + e5pLine('M-9 -2 L12 14 M-13 7 L6 22 M9 -2 L-12 14 M13 7 L-6 22', 'e5p-tline', 2.8), e5pShape('M-27 0 C-14 -20 14 -20 27 0 C14 20 -14 20 -27 0 Z', 'e5p-white') + e5pDot(0, 0, 10, 'e5p-deep') + e5pDot(3, -3, 3, 'e5p-white'), '<g transform="scale(.95)">' + E5P_PART.liver('e5p-white') + '</g>'][i], 0, d);
      s += e5pIn(d + 1, i === 0 ? [[30, 50], [56, 44], [82, 50]].map(function(q){ return '<g transform="translate(' + (x + q[0]) + ' ' + q[1] + ') scale(.4)">' + E5P_PART.drop('e5p-amber') + '</g>'; }).join('') : i === 1 ? '<g transform="translate(' + (x + 36) + ' 52) scale(.62)">' + E5P_PART.bacteria('e5p-amber') + '</g><g transform="translate(' + (x + 78) + ' 50) scale(.62) rotate(50)">' + E5P_PART.bacteria('e5p-amber') + '</g>' : '<g transform="translate(' + (x + 56) + ' 55) scale(.72)">' + E5P_PART.germ('e5p-amber') + '</g>');
      return s + e5pIn(d + 2, e5pLine('M' + (x + 14) + ' 88 L' + (x + 6) + ' 80 M' + (x + 98) + ' 88 L' + (x + 106) + ' 80 M' + (x + 10) + ' 100 H' + (x + 5) + ' M' + (x + 102) + ' 100 H' + (x + 107), 'e5p-hline', 3.2));
    }), f.foot);
  };
  CSV_DRAW['e5-epidural'] = function(f){
    return e5pFoot(e5pTwo(f, 196, [0, 1], function(x, i, d){
      var s = '', k;
      if (!i) {
        for (k = 0; k < 5; k++) s += csvRect(12, 64 + k * 32, 36, 25, 'e5p-muted', 6) + e5pShape('M108 ' + (62 + k * 32) + ' L144 ' + (70 + k * 32) + ' Q150 ' + (77 + k * 32) + ' 142 ' + (80 + k * 32) + ' L108 ' + (76 + k * 32) + ' Z', 'e5p-muted');
        s = at(x, 0, s + csvRect(58, 58, 36, 166, 'e5p-white', 0) + e5pLine('M58 60 V224 M94 60 V224', 'e5p-line', 3) + e5pLine('M70 96 C69 130 68 180 67 224 M74 100 L73 224 M78 100 L79 224 M82 96 C83 130 84 180 85 224', 'e5p-mline', 1.4) + e5pShape('M66 58 H86 V86 C86 98 80 104 76 114 C72 104 66 98 66 86 Z', 'e5p-soft'), 0, d);
        s += at(x, 0, e5pLine('M170 152 H112 C102 152 101 144 101 132', 'e5p-line', 7) + e5pLine('M170 152 H112 C102 152 101 144 101 132', 'e5p-wline', 2.6) + e5pDot(101, 122, 3.2, 'e5p-teal') + e5pDot(100, 111, 3.2, 'e5p-teal') + e5pDot(102, 100, 3.2, 'e5p-teal'), 0, d + 1);
        s += at(x, 0, e5pArrow(76, 220, 76, 162, 'e5p-amber', 9) + e5pArrow(76, 146, 76, 120, 'e5p-amber', 5) + e5pArrow(76, 106, 76, 90, 'e5p-amber', 2.6), 0, d + 2);
        return s + e5pLab(x + 76, 50, f.cord);
      }
      s = at(x + 8, 82, e5pShape('M0 -8 H106 V8 H0 Z', 'e5p-white') + e5pLine('M2 -9 H104 M2 9 H104', 'e5p-line', 7) + e5pArrow(24, 0, 84, 0, 'e5p-teal', 5), 0, d);
      s += at(x + 8, 172, e5pShape('M0 -30 H106 V30 H0 Z', 'e5p-white') + e5pLine('M2 -31 H104 M2 31 H104', 'e5p-hline', 3.4) + e5pArrow(53, -8, 53, -26, 'e5p-amber', 6) + e5pArrow(53, 8, 53, 26, 'e5p-amber', 6), 0, d + 1);
      return s + e5pLab(x + 10, 60, f.b4, {a:'start', c:'csv-th'}) + e5pLab(x + 10, 130, f.af, {a:'start', c:'csv-tc'}) + e5pLab(x + 144, 60, f.bp, {fs:18, c:'csv-tc'}) + e5pIn(d + 2, e5pArrow(x + 144, 72, x + 144, 206, 'e5p-amber', 15));
    }), f.foot);
  };
  CSV_DRAW['e5-peds-dehydration'] = function(f){
    return e5pFoot(e5pTwo(f, 166, [1, 0], function(x, i, d){
      var cx = x + 86, w = i ? 74 : 36, top = i ? 104 : 144, lvl = i ? 116 : 173, b = 186, s = '';
      s += e5pIn(d, e5pShape('M' + (cx - w) + ' ' + top + ' H' + (cx + w) + ' V' + b + ' H' + (cx - w) + ' Z', 'e5p-white') + csvRect(cx - w, lvl, w * 2, b - lvl, 'e5p-teal', 0) + e5pLine('M' + (cx - w) + ' ' + top + ' V' + b + ' H' + (cx + w) + ' V' + top, 'e5p-line', 6));
      s += e5pIn(d, e5pLine('M' + (cx - w) + ' ' + (i ? 110 : 151) + ' H' + (cx + w), 'e5p-ring'));
      if (i) s += e5pIn(d, e5pLine('M' + (cx + 48) + ' 118 V88 q0 -8 8 -8 M' + (cx + 62) + ' 118 V88 q0 -8 8 -8 M' + (cx + 48) + ' 98 H' + (cx + 62), 'e5p-line', 3));
      s += e5pPart('sun', x + 28, 60, .6, {d:d, c:'e5p-gold'});
      var y = i ? 0 : 38;
      s += e5pIn(d + 1, [[-12, 74, .34], [3, 64, .4], [18, 73, .34]].map(function(q){ return '<g transform="translate(' + (cx + q[0]) + ' ' + (q[1] + y) + ') scale(' + q[2] + ')">' + E5P_PART.drop('e5p-teal') + '</g>'; }).join('') + e5pArrow(cx + 34, 92 + y, cx + 52, 68 + y, 'e5p-teal', 6));
      return s;
    }), f.foot);
  };
  CSV_DRAW['e5-croup-epiglottitis'] = function(f){
    return e5pFoot(e5pTwo(f, 196, [1, 1], function(x, i, d){
      var cx = x + 62, s = '';
      s += at(cx, 0, e5pShape('M-44 32 C-44 70 -24 74 -24 100 V224 H24 V100 C24 74 44 70 44 32 Z', 'e5p-white') + e5pLine('M-44 34 C-44 70 -24 74 -24 100 V224 M24 224 V100 C24 74 44 70 44 34', 'e5p-line', 4), 0, d);
      s += at(cx, 0, csvRect(-33, 118, 13, 28, 'e5p-teal', 4) + csvRect(20, 118, 13, 28, 'e5p-teal', 4), 0, d);
      s += at(cx, 0, i ? e5pShape('M-26 104 C-44 80 -30 56 -6 60 C6 62 13 76 9 90 C5 103 -8 100 -26 104 Z', 'e5p-amber') : e5pShape('M-26 100 C-30 82 -22 64 -8 56 C-2 70 -10 90 -18 104 Z', 'e5p-deep') + e5pShape('M-24 148 C-4 154 -5 192 -24 200 Z M24 148 C4 154 5 192 24 200 Z', 'e5p-amber'), 0, d + 1);
      s += at(cx, 0, i ? e5pArrow(-2, 34, -2, 55, 'e5p-teal', 7) + e5pLine('M29 46 C27 64 21 78 17 89 C13 100 2 106 2 124', 'e5p-tline', 3) + e5pArrow(2, 124, 2, 160, 'e5p-teal', 3) : e5pArrow(4, 48, 4, 138, 'e5p-teal', 8) + e5pArrow(0, 146, 0, 214, 'e5p-teal', 3), 0, d + 2);
      s += e5pPoint(x + 168, 58, f.lid, x + 146, 62, cx + (i ? 2 : -10), i ? 80 : 74, {a:'end', c:i ? 'csv-tc' : 'csv-tb'}) + csvText(x + 168, 122, f.box.split('\n'), {fs:15, a:'end', c:'csv-tb', lh:18}) + (i ? '' : csvText(x + 168, 178, f.sw.split('\n'), {fs:15, a:'end', c:'csv-tc', lh:18}));
      return s;
    }), f.foot, 1);
  };
  CSV_DRAW['e5-chd'] = function(f){
    var out = e5pTwo(f, 196, [1, 1], function(x, i, d){
      var s = '';
      s += e5pIn(d, e5pShape('M12 74 L86 34 L160 74 Z', 'e5p-deep') + csvRect(22, 74, 64, 74, 'e5p-muted', 0) + csvRect(86, 74, 64, 74, 'e5p-teal', 0) + e5pLine('M22 74 V148 H150 V74', 'e5p-line', 5) + e5pLine('M86 76 V94 M86 128 V146', 'e5p-wline', 6), 'translate(' + x + ' 0)');
      s += at(x, 0, i ? e5pArrow(50, 111, 128, 111, 'e5p-white', 21) + e5pArrow(54, 111, 121, 111, 'e5p-muted', 11) : e5pArrow(122, 111, 44, 111, 'e5p-white', 21) + e5pArrow(118, 111, 51, 111, 'e5p-teal', 11), 0, d + 2);
      s += at(x, 0, e5pArrow(54, 150, 54, 172, 'e5p-muted', i ? 7 : 7) + e5pArrow(118, 150, 118, 172, 'e5p-teal', 7) + (i ? e5pArrow(132, 150, 132, 172, 'e5p-muted', 7) : e5pArrow(40, 150, 40, 172, 'e5p-teal', 7)), 0, d + 3);
      s += e5pPart('lungs', x + 47, 198, i ? .72 : .86, {d:d + 3, c:i ? 'e5p-teal' : 'e5p-amber'}) + e5pPart('baby', x + 125, 198, .8, {d:d + 3, c:i ? 'e5p-muted' : 'e5p-teal'});
      return s;
    });
    return key(out, [[function(x, y){ return csvRect(x - 8, y - 7, 15, 14, 'e5p-muted', 3); }, f.used, 56], [function(x, y){ return csvRect(x - 8, y - 7, 15, 14, 'e5p-teal', 3); }, f.fresh, 208]]);
  };
  CSV_DRAW['e5-safe-dose'] = function(f){
    function pot(k){ return '<g transform="scale(' + k + ')">' + e5pLine('M0 -34 V-68', 'e5p-tline', 5) + e5pShape('M0 -48 C-22 -46 -30 -58 -30 -70 C-12 -70 0 -64 0 -48 Z M0 -56 C22 -54 30 -66 30 -78 C12 -78 0 -72 0 -56 Z', 'e5p-teal') + csvRect(-32, -40, 64, 12, 'e5p-deep', 3) + e5pShape('M-28 -28 H28 L20 0 H-20 Z', 'e5p-deep') + '</g>'; }
    return e5pFoot(e5pThree(f.cols, 160, [0, 0, 1], function(x, i, d){
      var s = e5pIn(d, e5pLine('M' + (x + 8) + ' 180 H' + (x + 104), 'e5p-line', 3)), g = i === 1 ? .34 : .95;
      s += e5pPart('drop', x + 56, i === 1 ? 104 : i ? 74 : 60, g, {d:d + 1, c:i === 2 ? 'e5p-amber' : 'e5p-teal'}) + at(x + 56, 178, pot(i ? .62 : 1.02), 0, d);
      if (i === 2) s += e5pIn(d + 2, e5pLine('M' + (x + 36) + ' 152 q-10 2 -11 18 M' + (x + 76) + ' 152 q10 2 11 18', 'e5p-hline', 5) + el(x + 26, 176, 20, 5, 'e5p-amber') + el(x + 86, 176, 20, 5, 'e5p-amber') + el(x + 56, 153, 20, 4, 'e5p-amber'));
      return s;
    }), f.foot);
  };
  CSV_DRAW['e5-pyloric-intuss'] = function(f){
    var S = 'M-26 -78 V-66 C-24 -50 -18 -36 -22 -20 C-26 0 -34 14 -62 18 V34 C-40 34 -32 40 -14 48 C20 58 54 42 60 8 C66 -26 48 -50 18 -44 C4 -42 -6 -50 -4 -66 V-78';
    return e5pFoot(e5pTwo(f, 190, [1, 1], function(x, i, d){
      if (!i) return at(x + 98, 130, e5pShape(S + ' Z', 'e5p-white') + e5pShape('M-25 -4 C-30 10 -38 16 -60 19 V33 C-40 34 -32 40 -14 47 C20 57 53 41 59 8 C60 2 60 -2 59.5 -6 Z', 'e5p-soft') + e5pLine(S, 'e5p-line', 4) + e5pLine('M-80 14 H-66 M-80 38 H-66', 'e5p-line', 4) + el(-52, 13, 15, 10, 'e5p-amber') + el(-52, 39, 15, 10, 'e5p-amber') + e5pLine('M-64 26 H-40', 'e5p-wline', 3), 0, d) + e5pIn(d + 2, e5pArrow(x + 84, 116, x + 84, 36, 'e5p-amber', 10)) + e5pLab(x + 116, 154, f.milk) + csvText(x + 10, 196, f.ring.split('\n'), {fs:15, c:'csv-tc', lh:18});
      var s = e5pShape('M66 84 H168 V160 H66 C54 160 54 142 66 142 H124 C132 142 132 102 124 102 H66 C54 102 54 84 66 84 Z', 'e5p-white') + csvRect(4, 104, 118, 36, 'e5p-amber', 0) + csvRect(4, 114, 126, 16, 'e5p-white', 0) + csvRect(122, 92, 46, 60, 'e5p-white', 0);
      s += e5pLine('M168 84 H66 C54 84 54 103 66 103 H122 C134 103 134 113 124 113 H4 M168 160 H66 C54 160 54 141 66 141 H122 C134 141 134 131 124 131 H4 M4 103 H56 M4 141 H56', 'e5p-line', 3.4) + e5pArrow(16, 122, 108, 122, 'e5p-amber', 8);
      return at(x, 0, s, 0, d + 1) + e5pLab(x + 12, 60, f.slide, {a:'start', c:'csv-tc'}) + e5pIn(d + 2, '<path d="M' + (x + 84) + ' 178 L' + (x + 88) + ' 136" class="e5p-lead"/>') + e5pLab(x + 84, 194, f.trap, {c:'csv-tc'});
    }), f.foot);
  };
})();

"use strict";
(function(){
function wide(y, h, t, hot, d){ return csvText(180, y + 18, t, {fs:17, a:'middle', c:hot ? 'csv-tc' : 'csv-th'}) + e5pIn(d || 0, csvRect(4, y + 28, 352, h, hot ? 'e5p-hotbg' : 'e5p-bg', 18)); }
function cap(y, t, d){ return csvText(180, y, t.split('\n'), {fs:15.5, a:'middle', c:'csv-t', lh:19, anim:true, d:d}); }
function alarm(x, y, on, k){
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + (k || 1) + ')">' + csvRect(-30, 0, 60, 8, 'e5p-deep', 2) + e5pShape('M-25 8 H25 L19 24 H-19 Z', on ? 'e5p-amber' : 'e5p-teal') + e5pLine('M-10 16 H10', 'e5p-wline', 3) +
    (on ? e5pLine('M-34 18 Q-36 28 -28 35 M-46 18 Q-49 36 -36 46 M34 18 Q36 28 28 35 M46 18 Q49 36 36 46', 'e5p-hline', 3.5) : '') + '</g>';
}
CSV_DRAW['e5-sickle-crisis'] = function(f){
  var s = '';
  [f.a, f.b].forEach(function(p, i){
    var y = i * 166, m = y + 82, d = i * 4;
    s += wide(y, 104, p.t, i, d) + e5pIn(d, csvRect(262, m - 38, 84, 76, i ? 'e5p-amber' : 'e5p-teal', 14) + e5pShape('M8 ' + (m - 32) + ' H96 C126 ' + (m - 32) + ' 130 ' + (m - 14) + ' 158 ' + (m - 14) + ' H262 V' + (m + 14) + ' H158 C130 ' + (m + 14) + ' 126 ' + (m + 32) + ' 96 ' + (m + 32) + ' H8 Z', 'e5p-white') +
      e5pLine('M10 ' + (m - 32) + ' H96 C126 ' + (m - 32) + ' 130 ' + (m - 14) + ' 158 ' + (m - 14) + ' H262 M10 ' + (m + 32) + ' H96 C126 ' + (m + 32) + ' 130 ' + (m + 14) + ' 158 ' + (m + 14) + ' H262') + e5pLab(304, m + 5, f.tissue, {c:'csv-tw'}));
    s += e5pIn(d + 1, i ? [[28, -18, 10], [32, 13, -20], [57, -7, 75], [64, 19, 5], [78, -21, -8], [86, 5, 100], [104, -14, 30], [106, 17, -25], [124, -1, 85], [145, 2, 75]].map(function(q){
        return '<path transform="translate(' + q[0] + ' ' + (m + q[1]) + ') rotate(' + q[2] + ')" d="M-15 -5 C-8 7 8 7 15 -5 C12 16 -12 16 -15 -5 Z" class="e5p-amber"/>'; }).join('')
      : [[26, -12], [38, 15], [62, -8], [80, 14], [100, -9], [122, 5]].map(function(q){ return e5pDot(q[0], m + q[1], 11, 'e5p-teal') + e5pDot(q[0], m + q[1], 4.5, 'e5p-dim'); }).join('') +
        [156, 190, 224].map(function(x){ return '<ellipse cx="' + x + '" cy="' + m + '" rx="13" ry="9" class="e5p-teal"/><ellipse cx="' + x + '" cy="' + m + '" rx="5" ry="3.5" class="e5p-dim"/>'; }).join('') + e5pLine('M243 ' + (m - 6) + ' l7 6 l-7 6'));
    s += cap(y + 152, p.cap, d + 2);
  });
  return e5pFoot({h:346, s:s}, f.foot);
};
CSV_DRAW['e5-kids-not-small-adults'] = function(f){
  function tank(x, b, w, h, lv){ return csvRect(x, b - h, w, h, 'e5p-white', 6) + csvRect(x, b - lv, w, lv, 'e5p-teal', 5) + e5pLine('M' + (x + 6) + ' ' + (b - h) + ' H' + (x + w - 6) + ' Q' + (x + w) + ' ' + (b - h) + ' ' + (x + w) + ' ' + (b - h + 6) + ' V' + (b - 6) + ' Q' + (x + w) + ' ' + b + ' ' + (x + w - 6) + ' ' + b + ' H' + (x + 6) + ' Q' + x + ' ' + b + ' ' + x + ' ' + (b - 6) + ' V' + (b - h + 6) + ' Q' + x + ' ' + (b - h) + ' ' + (x + 6) + ' ' + (b - h) + ' Z') + csvRect(x + w / 2 - 6, b - h - 9, 12, 8, 'e5p-deep', 2); }
  function ring(x, y, r){ return e5pDot(x, y, r, 'e5p-amber') + e5pDot(x, y, r - 9, 'e5p-white') + '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="e5p-line"/>'; }
  return e5pThree(f.cols, 142, [0, 0, 1], function(x, i, d){
    var two = e5pLab(x + 32, 162, f.big) + e5pLab(x + 83, 162, f.kid);
    if (!i) return e5pIn(d + 1, tank(x + 10, 142, 46, 86, 62) + tank(x + 68, 142, 30, 44, 11) + two);
    if (i === 1) return e5pIn(d + 1, ring(x + 33, 104, 27) + ring(x + 84, 104, 14.5) + two);
    return e5pIn(d + 1, e5pLab(x + 56, 52, f.hr, {c:'csv-tc'}) + e5pLine('M' + (x + 12) + ' 104 C' + (x + 40) + ' 100 ' + (x + 66) + ' 82 ' + (x + 98) + ' 64', 'e5p-hline', 5) +
      e5pLab(x + 40, 157, f.bp, {c:'csv-th'}) + e5pLine('M' + (x + 12) + ' 128 H' + (x + 76), 'e5p-tline', 5) + e5pLine('M' + (x + 76) + ' 128 C' + (x + 88) + ' 128 ' + (x + 90) + ' 144 ' + (x + 97) + ' 162', 'e5p-hline', 5));
  });
};
CSV_DRAW['e5-cystic-fibrosis'] = function(f){
  return e5pFoot(e5pTwo(f, 164, [0, 1], function(x, i, d){
    var P = 'M' + (x + 58) + ' 84 V132 C' + (x + 58) + ' 172 ' + (x + 108) + ' 172 ' + (x + 108) + ' 132 C' + (x + 108) + ' 116 ' + (x + 114) + ' 110 ' + (x + 126) + ' 110 H' + (x + 142), s = '';
    s += e5pIn(d, e5pLine(P, 'e5p-line', 36) + e5pLine(P, 'e5p-sline e5p-' + (i ? 'golds' : 'softs'), 29) + csvRect(x + 152, 84, 10, 52, 'e5p-deep', 2));
    s += e5pIn(d, e5pShape('M' + (x + 14) + ' 44 H' + (x + 102) + ' L' + (x + 92) + ' 84 H' + (x + 24) + ' Z', 'e5p-white') + (i ? e5pShape('M' + (x + 17) + ' 56 H' + (x + 99) + ' L' + (x + 92) + ' 84 H' + (x + 24) + ' Z', 'e5p-gold') : '') + e5pLine('M' + (x + 14) + ' 44 L' + (x + 24) + ' 84 H' + (x + 43) + ' M' + (x + 73) + ' 84 H' + (x + 92) + ' L' + (x + 102) + ' 44') + csvRect(x + 7, 39, 102, 7, 'e5p-deep', 3));
    if (i) s += e5pIn(d + 1, [[58, 104, .34], [66, 140, .4], [97, 150, .32], [106, 124, .36], [131, 110, .36]].map(function(q){ return e5pDot(x + q[0], q[1], q[2] * 32, 'e5p-white') + e5pPart('germ', x + q[0], q[1], q[2]); }).join('') + e5pPart('cross', x + 143, 62, .55));
    else s += e5pIn(d + 1, e5pArrow(x + 58, 60, x + 58, 112, 'e5p-teal', 9) + e5pLine('M' + (x + 58) + ' 126 C' + (x + 58) + ' 166 ' + (x + 107) + ' 166 ' + (x + 107) + ' 134', 'e5p-tline', 9) + e5pArrow(x + 116, 110, x + 148, 110, 'e5p-teal', 9));
    return s;
  }), f.foot);
};
CSV_DRAW['e5-erikson'] = function(f){
  var s = e5pIn(0, csvRect(4, 4, 352, 326, 'e5p-bg', 18));
  f.steps.forEach(function(p, i){
    var x = 12 + i * 23, y = 290 - i * 32, k = [.42, .46, .54, .62, .74, .78, .78, .76][i];
    s += e5pIn(i, csvRect(x, y, 348 - x, 34, i % 2 ? 'e5p-deep' : 'e5p-teal', 3) + e5pLab(348 - 10, y + 22, p[1], {a:'end', c:'csv-tw'}) + e5pLab(x + 14, y + 22, p[0], {a:'start', c:'csv-tw'}));
    s += e5pIn(i + 1, i ? e5pPart('stand', x + 12, y - 30 * k, k, {c:i % 2 ? 'e5p-teal' : 'e5p-deep'}) : e5pPart('baby', x + 11, y - 30 * k, k));
  });
  return {h:334, s:s};
};
CSV_DRAW['e5-muscular-dystrophy'] = function(f){
  function bal(x, c, net){
    var s = '<ellipse cx="' + x + '" cy="98" rx="22" ry="54" class="' + c + '"/>' + e5pShape('M' + (x - 6) + ' 160 L' + x + ' 149 L' + (x + 6) + ' 160 Z', c), p = [], j;
    if (net) { for (j = -3; j <= 3; j++) { var w = Math.round(22 * Math.sqrt(1 - j * j * .0998) * 10) / 10; p.push([w, 98 + j * 17]); }
      for (j = 0; j < 6; j++) s += e5pLine('M' + (x - p[j][0]) + ' ' + p[j][1] + ' L' + (x + p[j + 1][0]) + ' ' + p[j + 1][1] + ' M' + (x + p[j][0]) + ' ' + p[j][1] + ' L' + (x - p[j + 1][0]) + ' ' + p[j + 1][1], 'e5p-wline', 2.2);
      s += '<ellipse cx="' + x + '" cy="98" rx="23" ry="55" class="e5p-line"/>'; }
    return s;
  }
  return e5pFoot(e5pTwo(f, 164, [0, 1], function(x, i, d){
    var c = x + 86, s = '';
    if (!i) return e5pIn(d + 1, bal(c - 51, 'e5p-teal', 1) + bal(c, 'e5p-teal', 1) + bal(c + 51, 'e5p-teal', 1)) + e5pIn(d + 2, e5pLab(c, 183, f.a.lab, {c:'csv-th'}));
    s += e5pIn(d + 1, bal(c - 51, 'e5p-teal') + bal(c, 'e5p-teal') + e5pShape('M' + (c - 73) + ' 84 l18 5 l-12 5 l14 7 l-21 2 Z M' + (c - 29) + ' 118 l-17 4 l10 5 l-11 6 l14 1 Z M' + (c - 5) + ' 45 l5 18 l5 -7 l4 14 l5 -21 Z M' + (c + 21) + ' 104 l-19 4 l11 5 l-14 7 l19 2 Z M' + (c - 22) + ' 88 l16 3 l-9 5 l8 5 l-15 2 Z', 'e5p-hotbg'));
    s += e5pIn(d + 2, [[0, -44, 12], [-9, -26, 13], [10, -24, 13], [-11, -4, 14], [10, -2, 14], [-9, 19, 14], [10, 20, 13], [0, 40, 14]].map(function(q, j){ return e5pDot(c + 51 + q[0], 98 + q[1], q[2], j % 3 === 1 ? 'e5p-muted' : 'e5p-gold'); }).join('') + e5pLab(c, 183, f.b.lab, {c:'csv-tc'}));
    return s;
  }), f.foot);
};
CSV_DRAW['e5-newborn-screen'] = function(f){
  var s = e5pShape('M180 14 L340 92 H20 Z', 'e5p-teal') + csvRect(42, 92, 276, 158, 'e5p-white', 0) + csvRect(222, 92, 96, 158, 'e5p-hotbg', 0) + e5pLine('M42 92 V250 H318 V92 M222 92 V250');
  s = e5pIn(0, s);
  s += e5pIn(1, csvRect(66, 212, 84, 10, 'e5p-deep', 3) + csvRect(66, 184, 5, 58, 'e5p-deep', 2) + csvRect(145, 184, 5, 58, 'e5p-deep', 2) + e5pPart('baby', 108, 189, .8) + e5pLab(108, 152, f.baby, {c:'csv-th'}));
  s += e5pIn(2, e5pPart('fire', 270, 178, .85, {c:'e5p-amber'}) + e5pLab(270, 222, f.fire, {c:'csv-tc'}) + e5pLine('M284 146 C272 136 294 126 280 112 M266 146 C254 136 274 124 256 114 C242 106 226 114 208 106', 'e5p-mline', 4));
  s += e5pIn(3, alarm(160, 93, 1, .9) + e5pLab(180, 74, f.test, {c:'csv-tw', fs:16}));
  return e5pFoot(e5pOne(254, 0, s), f.foot);
};
CSV_DRAW['e5-freud-kohlberg'] = function(f){
  function road(m){ var s = e5pLine('M16 ' + m + ' H326', 'e5p-line', 22) + e5pShape('M322 ' + (m - 21) + ' L350 ' + m + ' L322 ' + (m + 21) + ' Z', 'e5p-deep'); for (var x = 18; x < 326; x += 20) s += e5pLine('M' + x + ' ' + m + ' h9', 'e5p-wline', 2.4); return s; }
  var s = wide(0, 146, f.a.t, 0, 0), X = [42, 110, 180, 250, 312], m = 101;
  s += e5pIn(1, road(m));
  f.a.towns.forEach(function(t, i){
    var up = !(i % 2), e = i === 4, x = X[i];
    s += e5pIn(i + 1, e5pDot(x, m, 14, 'e5p-white') + e5pDot(x, m, 9, 'e5p-teal') + e5pLine('M' + x + ' ' + (up ? m - 14 : m + 14) + ' V' + (up ? m - 24 : m + 24), 'e5p-line', 2.4) +
      e5pLab(e ? 346 : x, up ? m - 47 : m + 38, t[0], {c:'csv-th', a:e ? 'end' : 'middle'}) + e5pLab(e ? 346 : x, up ? m - 29 : m + 56, t[1], {c:'csv-t', a:e ? 'end' : 'middle'}));
  });
  var y = 190; m = y + 72; s += wide(y, 124, f.b.t, 0, 4);
  s += e5pIn(5, road(m));
  f.b.towns.forEach(function(t, i){
    var x = 62 + i * 113;
    s += e5pIn(i + 5, csvRect(x - 11, m - 34, 22, 52, 'e5p-white', 8) + csvRect(x - 9, m - 32, 18, 48, 'e5p-teal', 6) + e5pDot(x, m - 23, 6, 'e5p-gold') + e5pDot(x, m - 8, 5, 'e5p-dim') + e5pDot(x, m + 7, 5, 'e5p-dim') + e5pLab(x, m + 41, t[0], {c:'csv-th'}) + e5pLab(x, m + 59, t[1], {c:'csv-t', a:'middle'}));
  });
  return {h:y + 158, s:s};
};
CSV_DRAW['e5-rsv'] = function(f){
  return e5pFoot(e5pTwo(f, 164, [0, 1], function(x, i, d){
    return [-50, 0, 50].map(function(q, n){
      var c = x + 86 + q, s = csvRect(c - 16, 42, 32, 140, 'e5p-white', 4);
      if (i) s += e5pShape('M' + (c - 16) + ' 74 C' + (c - 4) + ' 80 ' + (c - 8) + ' 160 ' + (c - 16) + ' 172 Z M' + (c + 16) + ' 74 C' + (c + 4) + ' 80 ' + (c + 8) + ' 160 ' + (c + 16) + ' 172 Z', 'e5p-amber') + e5pShape('M' + (c - 10) + ' ' + (92 + n * 8) + ' q5 -8 10 -2 q6 -6 10 2 l-2 ' + (46 - n * 5) + ' q-6 9 -9 2 q-5 6 -8 -2 Z', 'e5p-gold');
      s += e5pLine('M' + (c - 16) + ' 42 V52 l-4 5 l4 5 l-4 5 l4 5 V182 M' + (c + 16) + ' 42 V52 l4 5 l-4 5 l4 5 l-4 5 V182');
      s += i ? e5pArrow(c, 50, c, 78, 'e5p-teal', 6) : e5pArrow(c - 7, 56, c - 7, 164, 'e5p-teal', 6) + e5pArrow(c + 7, 168, c + 7, 60, 'e5p-deep', 6);
      return e5pIn(d + n * .5, s);
    }).join('');
  }), f.foot);
};
CSV_DRAW['e5-tonsillectomy'] = function(f){
  var s = e5pIn(0, '<ellipse cx="118" cy="126" rx="106" ry="112" class="e5p-teal"/><ellipse cx="118" cy="126" rx="88" ry="94" class="e5p-deep"/>' +
    e5pShape('M48 176 C40 100 74 62 118 62 C162 62 196 100 188 176 Z', 'e5p-soft') + e5pShape('M88 170 C84 122 98 106 118 106 C138 106 152 122 148 170 Z', 'e5p-white') +
    e5pShape('M108 62 H128 C127 82 130 90 130 96 C130 112 106 112 106 96 C106 90 109 82 108 62 Z', 'e5p-teal') +
    e5pShape('M42 190 C48 156 90 152 118 162 C146 152 188 156 194 190 C178 216 150 224 118 224 C86 224 58 216 42 190 Z', 'e5p-teal') + e5pLine('M42 190 C48 156 90 152 118 162 C146 152 188 156 194 190 C178 216 150 224 118 224 C86 224 58 216 42 190 Z M118 174 V206', 'e5p-wline', 3) +
    [0, 1, 2, 3].map(function(i){ return csvRect(73 + i * 23, i % 3 ? 35 : 42, 21, 20, 'e5p-oxy', 5); }).join(''));
  s += e5pIn(1, [68, 168].map(function(x){ return '<ellipse cx="' + x + '" cy="126" rx="14" ry="23" class="e5p-amber"/>' + e5pDot(x - 4, 116, 2.5, 'e5p-white') + e5pDot(x + 4, 125, 2.5, 'e5p-white') + e5pDot(x - 4, 135, 2.5, 'e5p-white'); }).join('') + e5pPoint(238, 78, f.raw, 234, 80, 180, 114, {a:'start', c:'csv-tc'}));
  s += e5pIn(2, [[95, 128, .28], [106, 146, .3], [141, 128, .28], [130, 146, .3]].map(function(q){ return e5pPart('drop', q[0], q[1], q[2], {c:'e5p-amber'}); }).join('') + e5pPoint(238, 142, f.blood, 234, 138, 139, 147, {a:'start'}));
  return e5pFoot(e5pOne(242, 0, s), f.foot, 1);
};
CSV_DRAW['e5-vaccines'] = function(f){
  return e5pFoot(e5pTwo(f, 164, [0, 0], function(x, i, d){
    var s = '', j;
    if (i) return e5pIn(d + 1, csvRect(-50, -62, 100, 124, 'e5p-white', 5) + csvRect(-41, -53, 82, 82, 'e5p-soft', 2) + e5pPart('germ', 0, -12, 1.15, {c:'e5p-muted'}) + e5pLine('M-24 44 H24', 'e5p-mline', 4) + e5pLine('M-50 -57 Q-50 -62 -45 -62 H45 Q50 -62 50 -57 V57 Q50 62 45 62 H-45 Q-50 62 -50 57 Z') + csvRect(-16, -71, 32, 15, 'e5p-teal', 2), 'translate(' + (x + 86) + ' 116) rotate(-6)');
    for (j = 0; j < 8; j++) s += '<g transform="rotate(' + (j * 45 + 22) + ')">' + csvRect(-3, -50, 6, 22, 'e5p-amber', 2) + e5pDot(0, -48, 6.5, 'e5p-amber') + '</g>';
    s += e5pDot(0, 0, 35, 'e5p-amber') + e5pDot(-11, -9, 4, 'e5p-white') + e5pDot(11, -9, 4, 'e5p-white') + e5pLine('M-10 3 Q0 13 10 3', 'e5p-wline', 3.5) + e5pShape('M-31 16 Q0 33 31 16 L27 25 Q0 41 -27 25 Z', 'e5p-deep') + e5pDot(0, 36, 6, 'e5p-gold');
    return e5pIn(d, csvRect(x + 14, 116, 8, 66, 'e5p-deep', 2) + e5pLine('M' + (x + 18) + ' 126 C' + (x + 26) + ' 176 ' + (x + 48) + ' 164 ' + (x + 58) + ' 134')) + e5pIn(d + 1, s, 'translate(' + (x + 84) + ' 100)') +
      e5pIn(d + 2, e5pArrow(x + 112, 138, x + 128, 152, 'e5p-deep', 6) + e5pPart('germ', x + 146, 168, .5));
  }), f.foot, 1);
};
CSV_DRAW['e5-lead-poisoning'] = function(f){
  function chips(a){ return a.map(function(q){ return '<path transform="translate(' + q[0] + ' ' + q[1] + ') rotate(' + q[2] + ')" d="M-6 -3 L1 -6 L7 -1 L3 5 L-5 4 Z" class="e5p-amber"/>'; }).join(''); }
  var s = e5pIn(0, csvRect(14, 16, 104, 152, 'e5p-white', 4) + csvRect(30, 30, 58, 70, 'e5p-deep', 3) + csvRect(36, 36, 20, 27, 'e5p-soft', 1) + csvRect(62, 36, 20, 27, 'e5p-soft', 1) + csvRect(36, 68, 20, 26, 'e5p-soft', 1) + csvRect(62, 68, 20, 26, 'e5p-soft', 1) + csvRect(24, 98, 70, 8, 'e5p-deep', 2) +
    csvRect(8, 166, 344, 6, 'e5p-deep', 3));
  s += e5pIn(1, e5pShape('M118 40 L100 46 L106 58 L96 66 L104 80 L98 92 L118 96 Z M14 116 L34 112 L30 124 L42 130 L28 140 L32 152 L14 150 Z', 'e5p-amber') + chips([[62, 122, 10], [84, 128, 60], [54, 146, 100], [76, 150, 20], [100, 140, 140], [46, 161, 0], [70, 161, 30], [96, 160, 80], [122, 161, 10], [142, 161, 50]]));
  s += e5pIn(2, e5pPart('hand', 178, 104, 1.35) + chips([[170, 108, 20], [184, 122, 80], [190, 104, 130], [174, 128, 0]]) + e5pArrow(118, 128, 142, 118, 'e5p-amber', 8));
  s += e5pIn(3, e5pShape('M222 166 C222 138 248 130 284 130 C320 130 346 138 346 166 Z', 'e5p-deep') + e5pDot(284, 78, 58, 'e5p-teal') + e5pPart('brain', 284, 70, 1.35, {c:'e5p-soft'}) + chips([[268, 56, 10], [300, 60, 70], [274, 80, 120], [294, 84, 20], [286, 48, 50]]) + e5pArrow(206, 90, 232, 82, 'e5p-amber', 8));
  s += e5pLab(66, 194, f.a) + e5pLab(178, 194, f.b) + e5pLab(284, 194, f.c);
  return e5pFoot(e5pOne(202, 0, s), f.foot);
};
CSV_DRAW['e5-child-abuse'] = function(f){
  return e5pFoot(e5pTwo(f, 156, [0, 0], function(x, i, d){
    if (!i) return e5pIn(d + 1, alarm(x + 86, 31, 1, 1.15)) + e5pIn(d, e5pLine('M' + (x + 36) + ' 176 C' + (x + 18) + ' 156 ' + (x + 54) + ' 138 ' + (x + 36) + ' 118 C' + (x + 26) + ' 106 ' + (x + 42) + ' 98 ' + (x + 40) + ' 90 M' + (x + 20) + ' 176 C' + (x + 8) + ' 162 ' + (x + 26) + ' 148 ' + (x + 16) + ' 134', 'e5p-mline', 5) + e5pPart('nurse', x + 106, 139, 1.55));
    return e5pIn(d, e5pPart('house', x + 72, 122, 1.8, {c:'e5p-deep'})) + e5pIn(d + 1, e5pLine('M' + (x + 122) + ' 138 L' + (x + 152) + ' 170', 'e5p-line', 13) + e5pDot(x + 98, 112, 40, 'e5p-teal') + e5pDot(x + 98, 112, 31, 'e5p-white') + e5pPart('fire', x + 98, 112, .72, {c:'e5p-amber'}));
  }), f.foot);
};
CSV_DRAW['e5-hemophilia'] = function(f){
  var MAN = 'M7 -23 A7 7 0 1 1 -7 -23 A7 7 0 1 1 7 -23 Z M-9 -14 H9 Q14 -14 14 -9 V8 H9 V30 H-9 V8 H-14 V-9 Q-14 -14 -9 -14 Z';
  return e5pFoot(e5pTwo(f, 164, [0, 1], function(x, i, d){
    var c = x + 86, s = e5pIn(d, [0, 1, 2, 3].map(function(n){ var X = x + 29 + n * 38; return i && n === 2 ? '<path d="' + MAN + '" transform="translate(' + X + ' 70)" class="e5p-ring"/>' : e5pPart('stand', X, 70, 1, {c:n % 2 ? 'e5p-deep' : 'e5p-teal'}); }).join(''));
    s += e5pIn(d, e5pShape('M' + (x + 8) + ' 128 H' + (c - 48) + ' L' + (c - 27) + ' 184 H' + (x + 8) + ' Z M' + (x + 164) + ' 128 H' + (c + 48) + ' L' + (c + 27) + ' 184 H' + (x + 164) + ' Z', 'e5p-deep'));
    s += e5pIn(d + 1, [[-20, 175], [-4, 177], [12, 176], [-14, 163], [3, 164], [19, 163]].map(function(q){ return '<ellipse cx="' + (c + q[0] + 1) + '" cy="' + q[1] + '" rx="8.5" ry="6" class="e5p-gold"/>'; }).join(''));
    s += e5pIn(d + 2, i ? e5pArrow(c, 156, c, 112, 'e5p-amber', 10) + [[-24, 138, .42], [25, 138, .42], [-30, 116, .32], [30, 116, .32]].map(function(q){ return e5pPart('drop', c + q[0], q[1], q[2], {c:'e5p-amber'}); }).join('')
      : e5pShape('M' + (c - 51) + ' 122 H' + (c + 51) + ' L' + (c + 38) + ' 155 H' + (c - 38) + ' Z', 'e5p-teal') + e5pLab(c, 143, f.a.lab, {c:'csv-tw'}));
    return s;
  }), f.foot);
};
CSV_DRAW['e5-lithium'] = function(f){
  var out = e5pTwo(f, 164, [0, 1], function(x, i, d){
    function li(a){ return a.map(function(q){ return e5pDot(x + q[0], q[1], 8, 'e5p-amber'); }).join(''); }
    function na(a){ return a.map(function(q){ return '<rect x="' + (x + q[0] - 6) + '" y="' + (q[1] - 6) + '" width="12" height="12" rx="2" transform="rotate(45 ' + (x + q[0]) + ' ' + q[1] + ')" class="e5p-teal"/>'; }).join(''); }
    var s = e5pIn(d, e5pShape('M' + (x + 96) + ' 60 H' + (x + 108) + ' V98 H' + (x + 96) + ' Z', 'e5p-deep') + csvRect(x + 8, 180, 156, 6, 'e5p-deep', 3) + csvRect(x + 70, 40, 64, 26, 'e5p-deep', 5) + e5pLab(x + 102, 58, f.kidney, {c:'csv-tw'}));
    s += e5pIn(d + 1, e5pPart('stand', x + (i ? 102 : 74), 141, 1.28, {c:'e5p-deep'}) + (i ? e5pLine('M' + (x + 90) + ' 129 L' + (x + 72) + ' 118', 'e5p-line', 8) : e5pLine('M' + (x + 86) + ' 129 L' + (x + 100) + ' 122', 'e5p-line', 8)));
    s += e5pIn(d + 2, i ? li([[16, 170], [34, 170], [52, 170], [70, 170], [25, 153], [43, 153], [61, 153], [16, 136], [34, 136], [52, 136], [25, 119], [44, 119], [142, 170]]) + na([[61, 135]]) + e5pArrow(x + 122, 140, x + 144, 140, 'e5p-amber', 4)
      : li([[18, 170], [42, 168], [126, 170], [150, 168], [138, 152]]) + na([[30, 154], [18, 134], [46, 142], [112, 170], [124, 150], [152, 146], [138, 168]]) + e5pArrow(x + 112, 122, x + 156, 122, 'e5p-teal', 12));
    return s;
  }), y = out.h + 14;
  out.s += e5pDot(98, y, 8, 'e5p-amber') + e5pLab(112, y + 5, f.li, {a:'start', c:'csv-tm'}) + '<rect x="194" y="' + (y - 6) + '" width="12" height="12" rx="2" transform="rotate(45 200 ' + y + ')" class="e5p-teal"/>' + e5pLab(214, y + 5, f.salt, {a:'start', c:'csv-tm'});
  return e5pFoot({h:y + 12, s:out.s}, f.foot, 1);
};
function dial(x, y, k, a){
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + e5pShape('M-44 8 V0 A44 44 0 0 1 44 0 V8 Z', 'e5p-white') + e5pLine('M20.5 -28.2 A35 35 0 0 1 35 0', 'e5p-hline', 9) + e5pLine('M-35 0 A35 35 0 0 1 12 -33', 'e5p-tline', 5) + e5pLine('M-44 8 V0 A44 44 0 0 1 44 0 V8 Z') +
    '<g transform="rotate(' + a + ')">' + e5pLine('M0 0 V-28', 'e5p-line', 5) + '</g>' + e5pDot(0, 0, 6, 'e5p-deep') + '</g>';
}
CSV_DRAW['e5-ss-nms'] = function(f){
  function gear(x, y, r){ var s = '', j; for (j = 0; j < 8; j++) s += '<g transform="rotate(' + j * 45 + ')">' + csvRect(-r * .2, -r * 1.28, r * .4, r * .5, 'e5p-deep', 2) + '</g>'; return '<g transform="translate(' + x + ' ' + y + ')">' + s + e5pDot(0, 0, r, 'e5p-deep') + e5pDot(0, 0, r * .4, 'e5p-white') + '</g>'; }
  return e5pFoot(e5pTwo(f, 178, [1, 1], function(x, i, d){
    var s = i ? gear(x + 44, 80, 21) + gear(x + 91, 84, 18) + e5pLine('M' + (x + 26) + ' 104 L' + (x + 112) + ' 58', 'e5p-hline', 9) + e5pPart('thermo', x + 142, 78, 1.15, {c:'e5p-amber'}) : dial(x + 86, 96, 1.25, 76) + e5pLine('M' + (x + 20) + ' 50 l10 8 M' + (x + 152) + ' 50 l-10 8 M' + (x + 12) + ' 72 l12 4 M' + (x + 160) + ' 72 l-12 4', 'e5p-hline', 3.5);
    s = e5pIn(d + 1, s) + e5pIn(d + 2, (i ? csvRect(x + 14, 128, 74, 12, 'e5p-amber', 3) : e5pLine('M' + (x + 14) + ' 134 l6 -9 l7 19 l7 -22 l7 24 l7 -20 l7 18 l7 -22 l7 21 l6 -16 l5 7', 'e5p-hline', 3.5)) + e5pLab(x + 100, 139, f[i ? 'b' : 'a'].m, {a:'start'}));
    return s + e5pIn(d + 3, e5pPart(i ? 'calendar' : 'clock', x + 50, 178, .62) + e5pLab(x + 78, 183, f[i ? 'b' : 'a'].w, {a:'start'}));
  }), f.foot);
};
CSV_DRAW['e5-eps-td'] = function(f){
  var out = e5pThree(f.cols, 150, [0, 0, 1], function(x, i, d){
    var c = x + 56, s;
    if (!i) s = e5pShape('M' + (c - 44) + ' 140 C' + (c - 44) + ' 118 ' + (c - 26) + ' 114 ' + c + ' 114 C' + (c + 26) + ' 114 ' + (c + 44) + ' 118 ' + (c + 44) + ' 140 Z', 'e5p-teal') + e5pLine('M' + (c - 4) + ' 118 L' + (c - 14) + ' 92', 'e5p-tline', 16) + '<g transform="translate(' + (c - 22) + ' 68) rotate(-48)"><ellipse rx="21" ry="24" class="e5p-teal"/>' + e5pDot(-8, -5, 3, 'e5p-white') + e5pDot(8, -5, 3, 'e5p-white') + e5pLine('M-6 9 H6', 'e5p-wline', 3) + '</g>' + e5pLine('M' + (c + 12) + ' 116 L' + (c - 2) + ' 84', 'e5p-hline', 7) + e5pLine('M' + (c + 20) + ' 92 l10 -6 M' + (c + 16) + ' 78 l8 -9 M' + (c + 24) + ' 106 l12 -2', 'e5p-hline', 3.5);
    else if (i === 1) s = e5pDot(c + 18, 56, 12, 'e5p-teal') + e5pLine('M' + (c + 6) + ' 74 C' + (c - 8) + ' 82 ' + (c - 8) + ' 92 ' + (c - 6) + ' 104', 'e5p-tline', 17) + e5pLine('M' + (c - 6) + ' 106 L' + (c + 6) + ' 120 L' + (c + 2) + ' 136 H' + (c + 12) + ' M' + (c - 8) + ' 106 L' + (c - 10) + ' 122 L' + (c - 18) + ' 136 H' + (c - 9), 'e5p-tline', 8) + e5pLine('M' + (c + 4) + ' 78 L' + (c + 8) + ' 96 L' + (c + 24) + ' 92', 'e5p-line', 7) + e5pLine('M' + (c + 33) + ' 84 q5 6 0 13 M' + (c + 40) + ' 80 q8 10 0 21', 'e5p-hline', 3) + e5pLine('M' + (c - 44) + ' 137 h8 M' + (c - 32) + ' 137 h6', 'e5p-mline', 3);
    else s = e5pShape('M' + (c - 36) + ' 88 C' + (c - 22) + ' 68 ' + (c - 10) + ' 66 ' + c + ' 74 C' + (c + 10) + ' 66 ' + (c + 22) + ' 68 ' + (c + 36) + ' 88 C' + (c + 24) + ' 112 ' + (c - 24) + ' 112 ' + (c - 36) + ' 88 Z', 'e5p-deep') + e5pShape('M' + (c - 24) + ' 88 Q' + c + ' 80 ' + (c + 24) + ' 88 Q' + c + ' 102 ' + (c - 24) + ' 88 Z', 'e5p-white') + e5pShape('M' + (c - 13) + ' 90 H' + (c + 13) + ' V116 C' + (c + 13) + ' 132 ' + (c - 13) + ' 132 ' + (c - 13) + ' 116 Z', 'e5p-amber') + e5pLine('M' + c + ' 98 V114', 'e5p-wline', 2.6) + e5pLine('M' + (c - 42) + ' 66 q-8 20 0 42 M' + (c + 42) + ' 66 q8 20 0 42', 'e5p-hline', 3.5);
    return e5pIn(d + 1, s);
  });
  var y = 162;
  out.s += e5pIn(8, e5pArrow(12, y, 348, y, 'e5p-deep', 6) + [60, 180, 300].map(function(x){ return e5pDot(x, y, 7, x > 200 ? 'e5p-amber' : 'e5p-teal'); }).join(''));
  return e5pFoot(out, f.foot);
};
CSV_DRAW['e5-therapeutic-communication'] = function(f){
  function bag(x, y, k, c){ return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + e5pShape('M-7 -20 L-13 -30 Q0 -25 13 -30 L7 -20 C26 -10 32 28 18 30 H-18 C-32 28 -26 -10 -7 -20 Z', c) + e5pLine('M-9 -19 H9', 'e5p-wline', 3) + '</g>'; }
  return e5pTwo(f, 168, [0, 1], function(x, i, d){
    var c = i ? 'e5p-amber' : 'e5p-teal', s;
    s = e5pIn(d, e5pPart('stand', x + (i ? 58 : 32), 149, 1.3, {c:'e5p-deep'}) + csvRect(x + 10, 188, 152, 4, 'e5p-deep', 2) + e5pPart('nurse', x + 134, 165, .76, {c:c}) + (i ? '' : bag(x + 74, 170, .6, 'e5p-muted')));
    if (i) s += e5pIn(d + 1, bag(x + 26, 144, .72, 'e5p-muted') + bag(x + 28, 110, .56, 'e5p-amber') + bag(x + 26, 80, .5, 'e5p-amber'));
    return s + e5pIn(d + 2, csvRect(x + 50, 40, 116, i ? 52 : 52, c, 12) + e5pShape('M' + (x + 122) + ' 90 H' + (x + 142) + ' L' + (x + 134) + ' 108 Z', c) + csvText(x + 108, 62, f[i ? 'b' : 'a'].say.split('\n'), {fs:15, a:'middle', c:'csv-tw', lh:19}));
  });
};
CSV_DRAW['e5-alcohol-withdrawal'] = function(f){
  return e5pFoot(e5pThree(f.cols, 146, [1, 1, 1], function(x, i, d){
    var A = [[164, 160, 150], [150, 138, 122], [122, 108, 84]][i];
    return e5pIn(d, e5pShape('M' + x + ' ' + A[0] + ' C' + (x + 40) + ' ' + A[0] + ' ' + (x + 60) + ' ' + A[1] + ' ' + (x + 112) + ' ' + A[2] + ' V160 Q' + (x + 112) + ' 176 ' + (x + 96) + ' 176 H' + (x + 16) + ' Q' + x + ' 176 ' + x + ' 160 Z', 'e5p-amber')) + e5pIn(d + 1, dial(x + (i === 2 ? 50 : 56), [118, 104, 80][i], [.8, .88, .92][i], [-10, 40, 82][i]));
  }), f.foot);
};
CSV_DRAW['e5-suicide-risk'] = function(f){
  var s = e5pIn(0, csvRect(40, 186, 280, 10, 'e5p-deep', 4) + e5pPart('nurse', 122, 141, 1.5) + e5pPart('person', 238, 142, 1.5, {c:'e5p-deep'}) + e5pPart('heart', 180, 152, .5, {c:'e5p-gold'}));
  s += e5pIn(1, csvRect(66, 16, 228, 58, 'e5p-teal', 14) + e5pShape('M118 72 H144 L128 92 Z', 'e5p-teal') + csvText(180, 40, f.ask.split('\n'), {fs:16.5, a:'middle', c:'csv-tw', lh:21}));
  f.steps.forEach(function(t, i){ var x = 12 + i * 113; s += e5pIn(i + 2, csvRect(x, 206, 110, 32, 'e5p-white', 16) + e5pLab(x + 55, 227, t, {c:'csv-th'})); });
  return e5pFoot(e5pOne(242, 0, s), f.foot);
};
CSV_DRAW['e5-defense-mechanisms'] = function(f){
  function man(x, k, c){ return e5pPart('person', x, 180 - 29 * k, k, {c:c}); }
  function guard(x, y, a){ return '<g transform="translate(' + x + ' ' + y + ') rotate(' + a + ')">' + e5pLine('M-30 8 Q0 -14 30 8', 'e5p-line', 9) + '</g>'; }
  var out = e5pThree(f.cols, 150, [1, 1, 0], function(x, i, d){
    if (!i) return e5pIn(d, man(x + 56, 1, 'e5p-teal') + guard(x + 56, 100, 0)) + e5pIn(d + 1, e5pArrow(x + 56, 40, x + 56, 84, 'e5p-amber', 11));
    var s = man(x + 34, .9, 'e5p-teal') + guard(x + 38, 104, 16);
    if (i === 1) return e5pIn(d, s + man(x + 92, .48, 'e5p-deep')) + e5pIn(d + 1, e5pArrow(x + 20, 40, x + 38, 86, 'e5p-amber', 11)) + e5pIn(d + 2, e5pArrow(x + 62, 84, x + 90, 144, 'e5p-amber', 9));
    return e5pIn(d, s) + e5pIn(d + 1, e5pArrow(x + 20, 40, x + 38, 86, 'e5p-amber', 11)) + e5pIn(d + 2, e5pArrow(x + 56, 92, x + 78, 76, 'e5p-teal', 9) + '<g transform="translate(' + (x + 84) + ' 54) rotate(-20)">' + csvRect(-16, -3, 32, 6, 'e5p-deep', 1) + csvRect(-17, -13, 7, 26, 'e5p-teal', 2) + csvRect(10, -13, 7, 26, 'e5p-teal', 2) + csvRect(-23, -9, 6, 18, 'e5p-deep', 2) + csvRect(17, -9, 6, 18, 'e5p-deep', 2) + '</g>');
  }), y = out.h + 12;
  out.s += e5pIn(8, e5pArrow(108, y, 134, y, 'e5p-amber', 7) + e5pLab(142, y + 5, f.key, {a:'start', c:'csv-tm'}));
  return e5pFoot({h:y + 10, s:out.s}, f.foot);
};
CSV_DRAW['e5-mania'] = function(f){
  return e5pFoot(e5pTwo(f, 164, [1, 1], function(x, i, d){
    var c = x + 86;
    if (!i) return e5pIn(d, dial(c, 94, 1.22, 84)) + e5pIn(d + 1, csvRect(x + 14, 178, 144, 7, 'e5p-deep', 3) + '<g transform="translate(' + (c - 4) + ' 171) rotate(4)">' + csvRect(-36, -5, 76, 9, 'e5p-amber', 3) + '</g>' + e5pShape('M' + (c - 34) + ' 116 H' + (c - 12) + ' V138 C' + (c + 2) + ' 146 ' + (c + 34) + ' 146 ' + (c + 34) + ' 158 V166 H' + (c - 36) + ' C' + (c - 38) + ' 150 ' + (c - 34) + ' 140 ' + (c - 34) + ' 116 Z', 'e5p-teal') + e5pArrow(x + 142, 122, x + 142, 160, 'e5p-amber', 9));
    return e5pIn(d, csvRect(x + 18, 56, 60, 124, 'e5p-white', 9) + csvRect(x + 20, 164, 56, 14, 'e5p-amber', 6) + e5pLine('M' + (x + 27) + ' 56 H' + (x + 69) + ' Q' + (x + 78) + ' 56 ' + (x + 78) + ' 65 V171 Q' + (x + 78) + ' 180 ' + (x + 69) + ' 180 H' + (x + 27) + ' Q' + (x + 18) + ' 180 ' + (x + 18) + ' 171 V65 Q' + (x + 18) + ' 56 ' + (x + 27) + ' 56 Z M' + (x + 66) + ' 84 H' + (x + 78) + ' M' + (x + 60) + ' 118 H' + (x + 78) + ' M' + (x + 66) + ' 150 H' + (x + 78), 'e5p-line', 3.5) + csvRect(x + 34, 42, 28, 12, 'e5p-deep', 3) + e5pArrow(x + 40, 76, x + 40, 156, 'e5p-amber', 9)) +
      e5pIn(d + 1, ['plate', 'cup', 'bed'].map(function(n, j){ return e5pPart(n, x + 124, 62 + j * 48, .66, {c:'e5p-muted'}); }).join(''));
  }), f.foot);
};
CSV_DRAW['e5-schizophrenia'] = function(f){
  return e5pFoot(e5pTwo(f, 170, [1, 1], function(x, i, d){
    var c = x + 86, s = csvRect(c - 41, 40, 82, 150, 'e5p-deep', 13) + csvRect(c - 34, 52, 68, 122, i ? 'e5p-muted' : 'e5p-white', 5) + e5pDot(c, 182, 4, 'e5p-white'), j;
    s = e5pIn(d, s);
    if (!i) s += e5pIn(d + 1, [[-19, 124, -18], [4, 118, 24], [22, 140, -30], [-14, 153, 38], [9, 158, -12]].map(function(q, n){ return '<g transform="translate(' + (c + q[0]) + ' ' + q[1] + ') rotate(' + q[2] + ')">' + csvRect(-8, -8, 16, 16, n % 2 ? 'e5p-amber' : 'e5p-teal', 4) + '</g>'; }).join('') + e5pPart('warn', c, 84, .72)) +
      e5pIn(d + 2, e5pPart('bubble', x + 26, 82, .62, {c:'e5p-amber', flip:true}) + e5pPart('bubble', x + 146, 118, .62, {c:'e5p-amber'}) + e5pLine('M' + (x + 18) + ' 78 H' + (x + 34) + ' M' + (x + 138) + ' 114 H' + (x + 154), 'e5p-wline', 3) + e5pLine('M' + (x + 36) + ' 118 q-7 12 0 24 M' + (x + 26) + ' 112 q-11 18 0 36', 'e5p-hline', 3.5));
    else { for (j = 0; j < 9; j++) s += '<rect x="' + (c - 27 + (j % 3) * 19.5) + '" y="' + (92 + Math.floor(j / 3) * 24) + '" width="15" height="15" rx="4" style="stroke-dasharray:3 4" class="e5p-wline"/>';
      s += csvRect(c - 15, 64, 28, 15, 'e5p-white', 3) + csvRect(c + 14, 68, 4, 7, 'e5p-white', 1) + csvRect(c - 13, 66, 5, 11, 'e5p-amber', 1); }
    return s + e5pIn(d + 3, e5pDot(x + 150, 56, 15, 'e5p-amber') + e5pLine('M' + (x + 142) + ' 56 H' + (x + 158) + (i ? '' : ' M' + (x + 150) + ' 48 V64'), 'e5p-wline', 4.5));
  }), f.foot);
};
CSV_DRAW['e5-anxiety-levels'] = function(f){
  var s = '', H = 88, HOLE = [0, [40, 14, 86, 64], [55, 49, 30, 26], 0];
  f.lv.forEach(function(p, i){
    var x = i % 2 ? 184 : 4, y = i > 1 ? 166 : 0, d = i * 2, t = y + 28, h = HOLE[i];
    function box(a, b, w, k, q){ return 'M' + (a + q) + ' ' + b + ' H' + (a + w - q) + ' Q' + (a + w) + ' ' + b + ' ' + (a + w) + ' ' + (b + q) + ' V' + (b + k - q) + ' Q' + (a + w) + ' ' + (b + k) + ' ' + (a + w - q) + ' ' + (b + k) + ' H' + (a + q) + ' Q' + a + ' ' + (b + k) + ' ' + a + ' ' + (b + k - q) + ' V' + (b + q) + ' Q' + a + ' ' + b + ' ' + (a + q) + ' ' + b + ' Z'; }
    s += csvText(x + 86, y + 18, p.t, {fs:17, a:'middle', c:i > 1 ? 'csv-tc' : 'csv-th'});
    if (i < 3) s += e5pIn(d, e5pShape(box(x, t, 172, H, 14), 'e5p-bg') + e5pPart('sun', x + 24, t + 22, .5, {c:'e5p-gold'}) + e5pPart('house', x + 70, t + 50, .85) + e5pPart('stand', x + 102, t + 57, .66, {c:'e5p-deep'}) + csvRect(x + 141, t + 48, 6, 28, 'e5p-deep', 1) + e5pDot(x + 144, t + 38, 16, 'e5p-teal') + csvRect(x + 6, t + 74, 160, 5, 'e5p-deep', 2));
    if (h) s += e5pIn(d + 1, '<path fill-rule="evenodd" d="' + box(x, t, 172, H, 14) + ' ' + box(x + h[0], t + h[1], h[2], h[3], 6) + '" class="e5p-' + (i > 1 ? 'amber' : 'deep') + '"/>' + e5pLine(box(x + h[0], t + h[1], h[2], h[3], 6), 'e5p-wline', 3));
    if (i === 3) s += e5pIn(d + 1, e5pShape(box(x, t, 172, H, 14), 'e5p-muted') + e5pLine('M' + (x + 78) + ' ' + (t + 40) + ' L' + (x + 40) + ' ' + (t + 16) + ' L' + (x + 24) + ' ' + (t + 20) + ' M' + (x + 78) + ' ' + (t + 40) + ' L' + (x + 60) + ' ' + (t + 58) + ' L' + (x + 34) + ' ' + (t + 64) + ' L' + (x + 24) + ' ' + (t + 78) + ' M' + (x + 78) + ' ' + (t + 40) + ' L' + (x + 92) + ' ' + (t + 20) + ' L' + (x + 90) + ' ' + (t + 8) + ' M' + (x + 78) + ' ' + (t + 40) + ' L' + (x + 118) + ' ' + (t + 46) + ' L' + (x + 158) + ' ' + (t + 32) + ' M' + (x + 118) + ' ' + (t + 46) + ' L' + (x + 128) + ' ' + (t + 78) + ' M' + (x + 78) + ' ' + (t + 40) + ' L' + (x + 86) + ' ' + (t + 78), 'e5p-wline', 3));
    s += csvText(x + 86, t + H + 21, p.cap.split('\n'), {fs:15.5, a:'middle', c:'csv-t', lh:19, anim:true, d:d + 2});
  });
  return e5pFoot({h:329, s:s}, f.foot);
};
CSV_DRAW['e5-trauma-informed'] = function(f){
  return e5pFoot(e5pTwo(f, 168, [0, 1], function(x, i, d){
    var c = x + 86, s = e5pIn(d, e5pShape('M' + (c - 27) + ' 140 V120 C' + (c - 34) + ' 106 ' + (c + 34) + ' 106 ' + (c + 27) + ' 120 V140 Z', 'e5p-gold') + csvRect(c - 44, 134, 88, 48, 'e5p-deep', 12) + csvRect(c + 44, 146, 9, 7, 'e5p-deep', 2) + e5pLine('M' + (c - 28) + ' 150 H' + (c + 28) + ' M' + (c - 28) + ' 164 H' + (c + 10), 'e5p-wline', 3) + csvRect(x + 14, 183, 144, 6, 'e5p-teal', 3) + e5pLine('M' + (c - 10) + ' 102 q-7 -7 0 -14 t0 -14 M' + (c + 10) + ' 102 q-7 -7 0 -14 t0 -14', 'e5p-mline', 3.5));
    return s + e5pIn(d + 1, alarm(c, 31, i, 1.1) + (i ? e5pLine('M' + (x + 24) + ' 50 Q' + (x + 18) + ' 76 ' + (x + 36) + ' 92 M' + (x + 148) + ' 50 Q' + (x + 154) + ' 76 ' + (x + 136) + ' 92', 'e5p-hline', 4) : ''));
  }), f.foot);
};
CSV_DRAW['e5-maoi-tyramine'] = function(f){
  var MAN = 'M7 -23 A7 7 0 1 1 -7 -23 A7 7 0 1 1 7 -23 Z M-9 -14 H9 Q14 -14 14 -9 V8 H9 V30 H-9 V8 H-14 V-9 Q-14 -14 -9 -14 Z', s = '';
  [f.a, f.b].forEach(function(p, i){
    var y = i * 166, m = y + 76, d = i * 4, dots = i ? [[88, 8], [104, -6], [122, 6], [142, -8], [162, 6], [184, -4]] : [[86, -10], [96, 10], [108, -4]];
    s += wide(y, 104, p.t, i, d) + e5pIn(d, e5pShape('M14 ' + (m + 4) + ' L62 ' + (m - 24) + ' Q74 ' + (m - 16) + ' 74 ' + (m + 4) + ' Z M14 ' + (m + 7) + ' H74 V' + (m + 28) + ' H14 Z', 'e5p-gold') + e5pDot(32, m + 18, 5, i ? 'e5p-hotbg' : 'e5p-bg') + e5pDot(56, m + 17, 6.5, i ? 'e5p-hotbg' : 'e5p-bg') + e5pDot(57, m - 6, 4.5, i ? 'e5p-hotbg' : 'e5p-bg'));
    s += e5pIn(d + 1, i ? '<path d="' + MAN + '" transform="translate(146 ' + (m + 2) + ') scale(1.25)" class="e5p-ring"/>' : e5pPart('stand', 146, m + 2, 1.25) + e5pLine('M134 ' + (m - 9) + ' L120 ' + (m - 18), 'e5p-tline', 8));
    var w = i ? 7 : 19, q = m - 6;
    s += e5pIn(d + 1, e5pShape('M206 ' + (q - 22) + ' C236 ' + (q - 22) + ' 240 ' + (q - w) + ' 262 ' + (q - w) + ' H290 C312 ' + (q - w) + ' 316 ' + (q - 22) + ' 346 ' + (q - 22) + ' V' + (q + 22) + ' C316 ' + (q + 22) + ' 312 ' + (q + w) + ' 290 ' + (q + w) + ' H262 C240 ' + (q + w) + ' 236 ' + (q + 22) + ' 206 ' + (q + 22) + ' Z', i ? 'e5p-amber' : 'e5p-teal') + e5pLab(276, m + 45, f.vessel));
    s += e5pIn(d + 2, dots.map(function(z){ return e5pDot(z[0], m + z[1], 6, 'e5p-amber') ; }).join('') + (i ? e5pArrow(276, q - 38, 276, q - 11, 'e5p-deep', 8) + e5pArrow(276, q + 32, 276, q + 11, 'e5p-deep', 8) : e5pLine('M226 ' + q + ' H320 M312 ' + (q - 7) + ' l8 7 l-8 7', 'e5p-wline', 4)));
    s += cap(y + 152, p.cap, d + 3);
  });
  s += e5pDot(142, 358, 6, 'e5p-amber') + e5pLab(154, 363, f.dot, {a:'start', c:'csv-tm'});
  return e5pFoot({h:370, s:s}, f.foot, 1);
};
CSV_DRAW['e5-personality-disorders'] = function(f){
  function cloud(x, y, k, c){ return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + e5pDot(-18, 0, 13, c) + e5pDot(0, -8, 17, c) + e5pDot(19, 0, 13, c) + csvRect(-31, 0, 63, 13, c, 6) + '</g>'; }
  return e5pFoot(e5pThree(f.cols, 146, [0, 0, 0], function(x, i, d){
    var c = x + 56, s = e5pIn(d, e5pShape('M' + x + ' 156 Q' + c + ' 138 ' + (x + 112) + ' 156 V160 Q' + (x + 112) + ' 176 ' + (x + 96) + ' 176 H' + (x + 16) + ' Q' + x + ' 176 ' + x + ' 160 Z', 'e5p-deep') + e5pPart('house', c, 124, .95));
    if (!i) return s + e5pIn(d + 1, [[14, 58, 60], [34, 76, 68], [8, 94, 78], [26, 112, 76], [10, 130, 70]].map(function(q){ return e5pLine('M' + (x + q[0]) + ' ' + q[1] + ' h' + q[2], 'e5p-wline', 13) + e5pLine('M' + (x + q[0]) + ' ' + q[1] + ' h' + q[2], 'e5p-mline', 7); }).join(''));
    if (i === 1) return s + e5pIn(d + 1, cloud(c, 68, 1.25, 'e5p-deep')) + e5pIn(d + 2, e5pShape('M' + (c + 34) + ' 82 L' + (c + 20) + ' 108 H' + (c + 31) + ' L' + (c + 24) + ' 134 L' + (c + 46) + ' 101 H' + (c + 35) + ' L' + (c + 45) + ' 82 Z', 'e5p-gold') + e5pLine('M' + (x + 18) + ' 88 l-6 16 M' + (x + 32) + ' 86 l-5 12 M' + (x + 14) + ' 116 l-5 13 M' + (x + 98) + ' 118 l-5 13', 'e5p-tline', 3.5));
    return s + e5pIn(d + 1, cloud(x + 34, 58, .85, 'e5p-muted') + cloud(x + 78, 66, .95, 'e5p-muted')) + e5pIn(d + 2, e5pLine('M' + (x + 8) + ' 104 q5 -6 10 0 t10 0 M' + (x + 84) + ' 100 q5 -6 10 0 t10 0 M' + (x + 8) + ' 122 q4 -5 8 0 t8 0 M' + (x + 90) + ' 118 q4 -5 8 0 t8 0', 'e5p-line', 3));
  }), f.foot);
};
CSV_DRAW['e5-eating-disorders'] = function(f){
  function jar(x, y, c){ return csvRect(x - 6, y - 17, 12, 4, 'e5p-deep', 1) + csvRect(x - 7, y - 13, 14, 13, c, 3); }
  var out = e5pTwo(f, 146, [0, 0], function(x, i, d){
    var c = x + 86, k = i ? c - 14 : c, s = csvRect(k - 44, 42, 88, 124, 'e5p-deep', 6) + csvRect(k - 42, 166, 9, 7, 'e5p-deep', 1) + csvRect(k + 33, 166, 9, 7, 'e5p-deep', 1);
    if (!i) return e5pIn(d, s + csvRect(k - 38, 48, 37, 112, 'e5p-teal', 3) + csvRect(k + 1, 48, 37, 112, 'e5p-teal', 3)) + e5pIn(d + 1, e5pDot(k, 104, 25, 'e5p-white') + e5pPart('lock', k, 103, .66, {c:'e5p-amber'}));
    s += csvRect(k - 38, 48, 76, 112, 'e5p-white', 2) + csvRect(k - 38, 82, 76, 4, 'e5p-deep', 0) + csvRect(k - 38, 120, 76, 4, 'e5p-deep', 0) + e5pShape('M' + (k - 44) + ' 44 L' + (k - 64) + ' 54 V174 L' + (k - 44) + ' 162 Z M' + (k + 44) + ' 44 L' + (k + 64) + ' 54 V174 L' + (k + 44) + ' 162 Z', 'e5p-teal') + jar(k - 24, 120, 'e5p-gold');
    return e5pIn(d, s) + e5pIn(d + 1, e5pShape('M' + (x + 134) + ' 138 H' + (x + 164) + ' L' + (x + 160) + ' 172 H' + (x + 138) + ' Z', 'e5p-amber') + csvRect(x + 131, 132, 36, 6, 'e5p-amber', 2) + e5pDot(x + 142, 127, 6, 'e5p-gold') + e5pDot(x + 155, 126, 7, 'e5p-teal') + e5pLine('M' + (x + 145) + ' 146 V164 M' + (x + 153) + ' 146 V164', 'e5p-wline', 2.4));
  }), y = out.h + 6;
  out.s += e5pIn(8, csvRect(4, y, 352, 66, 'e5p-hotbg', 14) + e5pPart('heart', 42, y + 33, .8, {c:'e5p-amber'}) + csvText(78, y + 28, f.heart.split('\n'), {fs:15, c:'csv-tb', lh:19}));
  return e5pFoot({h:y + 66, s:out.s}, f.foot);
};
})();

"use strict";
(function(){
  var I = e5pIn, S = e5pShape, D = e5pDot, T = e5pLab, A = e5pArrow, N = e5pLine, R = csvRect, P = e5pPart;
  function at(x, y, more){ return 'translate(' + x + ' ' + y + ')' + (more || ''); }
  function G(s, tf){ return '<g transform="' + tf + '">' + s + '</g>'; }
  function wrench(c){ return S('M-4 -5 V24 a4 4 0 0 0 8 0 V-5 A12 12 0 0 0 8 -27 V-17 L0 -12 L-8 -17 V-27 A12 12 0 0 0 -4 -5 Z', c); }
  function range(n){ var a = []; for (var i = 0; i < n; i++) a.push(i); return a; }
  CSV_DRAW['e5-involuntary-admission'] = function(f){
    return e5pFoot(e5pTwo(f, 166, [0, 1], function(x, i, d){
      var s = '';
      if (!i) {
        s += I(d, R(x + 74, 58, 84, 120, 'e5p-teal', 5) + [0, 1, 2].map(function(k){ return [0, 1].map(function(r){ return R(x + 84 + k * 23, 72 + r * 26, 16, 16, 'e5p-white', 2); }).join(''); }).join('') + R(x + 104, 142, 24, 36, 'e5p-white', 2) + S('M' + (x + 96) + ' 126 H' + (x + 136) + ' L' + (x + 142) + ' 141 H' + (x + 90) + ' Z', 'e5p-deep') + P('star', x + 116, 46, .3, {c:'e5p-gold'}) + N('M' + (x + 12) + ' 179 H' + (x + 160), 'e5p-line', 4));
        return s + I(d + 1, P('stand', x + 28, 146, 1.05, {c:'e5p-deep'}) + R(x + 43, 156, 20, 21, 'e5p-amber', 3) + N('M' + (x + 48) + ' 155 v-6 h10 v6', 'e5p-hline', 2.6)) + I(d + 2, A(x + 24, 98, x + 64, 98, 'e5p-teal', 8));
      }
      s += I(d, N('M' + (x + 14) + ' 110 H' + (x + 56) + ' M' + (x + 22) + ' 110 V176 M' + (x + 48) + ' 110 V176 M' + (x + 22) + ' 130 L' + (x + 48) + ' 150', 'e5p-line', 5) + P('stand', x + 34, 77, 1.05) + N('M' + (x + 46) + ' 74 L' + (x + 62) + ' 68', 'e5p-tline', 6));
      s += I(d + 1, N('M' + (x + 62) + ' 68 C' + (x + 96) + ' 66 ' + (x + 100) + ' 104 ' + (x + 96) + ' 138', 'e5p-line', 2.4));
      s += I(d + 1, '<ellipse cx="' + (x + 122) + '" cy="142" rx="31" ry="11" class="e5p-cell"/>' + D(x + 122, 110, 12, 'e5p-amber') + S('M' + (x + 102) + ' 150 V142 C' + (x + 102) + ' 121 ' + (x + 142) + ' 121 ' + (x + 142) + ' 142 V150 Z', 'e5p-amber') + N('M' + (x + 92) + ' 144 A31 11 0 0 0 ' + (x + 152) + ' 144', 'e5p-line', 10) + N('M' + (x + 94) + ' 146 A31 11 0 0 0 ' + (x + 150) + ' 146', 'e5p-wline', 3));
      return s + I(d, S('M' + x + ' 156 q14 -12 29 0 t29 0 t29 0 t29 0 t28 0 t28 0 V178 Q' + (x + 172) + ' 196 ' + (x + 154) + ' 196 H' + (x + 18) + ' Q' + x + ' 196 ' + x + ' 178 Z', 'e5p-teal') + N('M' + (x + 30) + ' 178 q10 -7 20 0 t20 0 M' + (x + 100) + ' 178 q10 -7 20 0 t20 0', 'e5p-wline', 2.6));
    }), f.foot);
  };
  CSV_DRAW['e5-grief'] = function(f){
    var W = [[36, 44, 24], [84, 54, 24], [132, 70, 24], [186, 104, 27], [246, 138, 26], [292, 74, 24], [336, 142, 20]], p = 'M4 118', px = 4, py = 118;
    W.forEach(function(w, k){
      var tx = k === W.length - 1 ? 356 : w[0] + w[2], ty = k === W.length - 1 ? 156 : Math.min(158, w[1] + 62);
      p += ' C' + (px + (w[0] - px) * .5) + ' ' + py + ' ' + (w[0] - (w[0] - px) * .42) + ' ' + w[1] + ' ' + w[0] + ' ' + w[1] + ' S' + (tx - (tx - w[0]) * .5) + ' ' + ty + ' ' + tx + ' ' + ty; px = tx; py = ty;
    });
    var s = I(1, S(p + ' V210 Q356 228 338 228 H22 Q4 228 4 210 Z', 'e5p-teal'));
    s += I(2, G(S('M-20 0 H20 L13 11 H-13 Z', 'e5p-deep') + N('M0 0 V-34', 'e5p-line', 2.6) + S('M3 -34 L19 -5 H3 Z', 'e5p-amber') + S('M-3 -26 L-15 -5 H-3 Z', 'e5p-gold'), at(216, 146, ' rotate(9)')));
    s += I(3, T(84, 188, f.first, {fs:16, c:'csv-tw'}) + T(236, 188, f.later, {fs:16, c:'csv-tw'}) + A(134, 207, 330, 207, 'e5p-white', 5));
    s += I(4, e5pPoint(272, 32, f.wave, 292, 39, 292, 70, {fs:16}));
    return e5pFoot(e5pOne(224, 0, s), f.foot);
  };
  CSV_DRAW['e5-crisis-intervention'] = function(f){
    var s = I(0, R(4, 130, 352, 44, 'e5p-muted', 0) + N('M16 164 H36 M60 164 H80 M104 164 H124 M148 164 H168 M192 164 H212 M236 164 H256 M280 164 H300 M324 164 H344', 'e5p-wline', 3));
    [70, 182, 298].forEach(function(x, i){
      s += I(i * 2, D(x, 48, 27, 'e5p-cell') + (i === 1 ? G(wrench('e5p-teal'), at(x, 49, ' rotate(40) scale(.72)')) : P(i ? 'check' : 'shield', x, 48, i ? .85 : .68)));
      s += I(i * 2, P('car', x, 122, 1.15, {c:i === 2 ? 'e5p-teal' : 'e5p-amber'}));
      s += I(i * 2 + 1, T(x, 197, f.steps[i], {fs:15.5, c:i === 2 ? 'csv-th' : 'csv-tb'}));
    });
    s += I(1, P('warn', 21, 137, .4)) + I(5, N('M246 108 H257 M242 119 H255 M247 130 H256', 'e5p-tline', 3)) + I(3, A(105, 48, 147, 48, 'e5p-deep', 7)) + I(5, A(217, 48, 263, 48, 'e5p-deep', 7));
    return e5pFoot(e5pOne(226, 0, s), f.foot, 1);
  };
  CSV_DRAW['e5-adhd'] = function(f){
    var HEAD = 'M38 196 V168 C14 150 8 122 12 96 C18 58 50 38 86 38 C126 38 150 64 151 96 C151 104 164 120 163 125 C162 129 152 128 151 132 C151 140 152 146 149 152 C145 162 130 160 116 160 V196';
    function sheet(q){ return G('<rect x="-7" y="-9" width="14" height="18" rx="1.5" class="e5p-cell" style="stroke-width:2"/>' + N('M-3 -3 H3 M-3 2 H3', 'e5p-line', 1.6), at(q[0], q[1], ' rotate(' + q[2] + ')')); }
    return e5pFoot(e5pTwo(f, 168, [1, 0], function(x, i, d){
      var s = S(HEAD + ' Z', 'e5p-white') + N(HEAD), c = i ? 62 : 82;
      s += I(d + 1, P('person', c, 105, .72) + (i ? P('person', 104, 105, .72, {c:'e5p-deep'}) : '') + R(32, 124, 102, 8, 'e5p-deep', 3) + N('M42 132 V150 M124 132 V150', 'e5p-line', 4));
      if (i) s += I(d + 2, [0, 1, 2, 3].map(function(k){ return R(70 + (k % 2), 119 - k * 5, 24, 4, k % 2 ? 'e5p-amber' : 'e5p-gold', 1); }).join('') + P('check', 83, 64, .5));
      else s += I(d + 2, [[32, 98, -28], [46, 71, 24], [73, 56, -12], [104, 60, 32], [128, 80, -20], [121, 107, 24], [63, 148, 18], [98, 147, -24]].map(sheet).join(''));
      return I(d, s, at(x - 1, 0));
    }), f.foot);
  };
  CSV_DRAW['e5-ipv'] = function(f){
    return e5pFoot(e5pTwo(f, 170, [0, 0], function(x, i, d){
      var q = x + (i ? 50 : 86), s = I(d, R(q - 6, 40, 82, 120, 'e5p-deep', 5) + R(q, 46, 70, 114, 'e5p-teal', 2) + R(q + 13, 58, 44, 34, 'e5p-bg', 3) + R(q + 13, 104, 44, 44, 'e5p-bg', 3) + R(q + 16, 61, 38, 28, 'e5p-teal', 2) + R(q + 16, 107, 38, 38, 'e5p-teal', 2) + D(i ? q + 63 : q + 7, 98, 4.5, 'e5p-gold') + '<rect x="' + (x + 12) + '" y="160" width="148" height="' + 32 + '" rx="4" class="e5p-cell"/>');
      if (i) return s + I(d + 1, G(P('key', 0, 0, 1.15, {c:'e5p-amber'}), at(x + 85, 174, ' rotate(45)')));
      s += I(d + 1, P('stand', x + 36, 112, 1.6, {c:'e5p-deep'}) + N('M' + (x + 50) + ' 104 L' + (x + 78) + ' 90', 'e5p-line', 8));
      return s + I(d + 2, N('M' + (x + 72) + ' 74 q5 -4 6 -10 M' + (x + 62) + ' 70 q7 -6 8 -16', 'e5p-hline', 3.2) + P('bubble', x + 23, 49, .55, {c:'e5p-teal'}) + P('heart', x + 23, 45, .27, {c:'e5p-white'}));
    }), f.foot);
  };
  CSV_DRAW['e5-advance-directives'] = function(f){
    return e5pFoot(e5pTwo(f, 160, [0, 0], function(x, i, d){
      if (i) return I(d, P('person', x + 62, 116, 1.8, {c:'e5p-deep'}) + N('M' + (x + 96) + ' 154 L' + (x + 128) + ' 134', 'e5p-line', 13)) + I(d + 1, P('heart', x + 62, 150, .5, {c:'e5p-white'})) + I(d + 2, G(P('key', 0, 0, 1.05, {c:'e5p-amber'}), at(x + 130, 106, ' rotate(-45)')));
      var s = '<path d="M' + (x + 34) + ' 42 H' + (x + 116) + ' L' + (x + 140) + ' 66 V180 H' + (x + 34) + ' Z" class="e5p-cell"/>' + S('M' + (x + 116) + ' 42 L' + (x + 140) + ' 66 H' + (x + 116) + ' Z', 'e5p-deep') + N('M' + (x + 48) + ' 58 H' + (x + 98), 'e5p-tline', 6);
      s += [86, 114, 142].map(function(y, k){ return P(k === 1 ? 'cross' : 'check', x + 57, y, .42) + N('M' + (x + 76) + ' ' + y + ' H' + (x + (k === 1 ? 112 : 124)), 'e5p-mline', 4); }).join('');
      return I(d, s) + I(d + 1, N('M' + (x + 84) + ' 168 c6 -14 9 -12 8 -2 c4 -10 8 -8 8 0 c4 -6 9 -4 22 -5', 'e5p-line', 2.6));
    }), f.foot);
  };
  CSV_DRAW['e5-ethics'] = function(f){
    var W = 'e5p-white', art = [
      function(){ return P('key', 0, 0, .9); },
      function(){ return G(wrench('e5p-teal'), 'rotate(40) scale(.95)'); },
      function(){ return P('car', -2, 5, .8) + G('<circle r="13" class="e5p-white"/>', at(15, -11)) + P('shield', 15, -11, .4, {c:'e5p-deep'}); },
      function(){ return P('scale', 0, 2, .85); },
      function(){ return P('bubble', 0, 4, .88) + N('M-14 -8 H14 M-14 0 H6', 'e5p-wline', 3.4); },
      function(){ return P('calendar', 0, 0, .85) + R(-16, -6, 32, 25, W, 2) + N('M-9 6 L-2 13 L10 -1', 'e5p-tline', 5); }], s = '';
    f.items.forEach(function(p, i){
      var x = i % 2 ? 184 : 4, y = 4 + Math.floor(i / 2) * 80;
      s += I(i, R(x, y, 172, 72, 'e5p-bg', 16) + G(art[i](), at(x + 30, y + 36))) + T(x + 59, y + 24, p.t, {a:'start', c:'csv-th'}) + T(x + 59, y + 43, p.cap, {a:'start', c:'csv-t'});
    });
    return e5pFoot({h:236, s:s}, f.foot);
  };
  CSV_DRAW['e5-negligence'] = function(f){
    var C = ['e5p-teal', 'e5p-amber', 'e5p-amber', 'e5p-amber'], s = '', m = 132;
    s += R(4, 4, 176, 128, C[0], 14) + R(180, 4, 176, 128, C[1], 14) + R(4, 132, 176, 128, C[2], 14) + R(180, 132, 176, 128, C[3], 14);
    s += R(100, 100, 80, 32, C[0], 0) + R(150, 40, 30, 92, C[0], 0) + R(4, 60, 30, 72, C[0], 0) + R(180, 40, 30, 92, C[1], 0) + R(326, 60, 30, 72, C[1], 0) + R(4, 132, 60, 60, C[2], 0) + R(150, 132, 30, 90, C[2], 0) + R(180, 132, 30, 90, C[3], 0) + R(326, 132, 30, 60, C[3], 0);
    s += D(188, 60, 13, C[0]) + D(40, 140, 13, C[0]) + D(320, 140, 13, C[1]) + D(172, 204, 13, C[3]);
    s = I(0, s + N('M180 4 V50 A13 13 0 1 1 180 70 V194 A13 13 0 1 0 180 214 V260 M4 132 H30 A13 13 0 1 0 50 132 H310 A13 13 0 1 0 330 132 H356', 'e5p-wline', 5));
    var ic = [function(){ return '<circle r="15" class="e5p-wline" style="stroke-width:10"/>' + N('M-13 -13 L-9 -9 M13 -13 L9 -9 M-13 13 L-9 9 M13 13 L9 9', 'e5p-tline', 5); },
      function(){ return R(-12, -22, 24, 44, 'e5p-white', 5) + R(-8, -16, 16, 28, 'e5p-amber', 2) + D(0, 17, 2.2, 'e5p-amber'); },
      function(){ return G(R(-25, -10, 50, 20, 'e5p-white', 10) + R(-8, -10, 16, 20, 'e5p-amber', 0) + R(-6, -10, 12, 20, 'e5p-white', 0) + D(-2.5, -4, 1.6, 'e5p-amber') + D(2.5, -4, 1.6, 'e5p-amber') + D(-2.5, 4, 1.6, 'e5p-amber') + D(2.5, 4, 1.6, 'e5p-amber'), 'rotate(-30)'); },
      function(){ return G(N('M-4 -9 H-16 A9 9 0 0 0 -16 9 H-4 A9 9 0 0 0 4 4 M4 -9 H16 A9 9 0 0 1 16 9 H4 A9 9 0 0 1 -4 -4', 'e5p-wline', 5.5), 'rotate(-30)'); }];
    f.items.forEach(function(p, i){
      var x = i % 2 ? 272 : 88, y = i > 1 ? 128 : 0;
      s += I(i + 1, G(ic[i](), at(x, y + 38))) + T(x, y + 82, p.t, {fs:17, c:'csv-tw'}) + csvText(x, y + 101, p.cap.split('\n'), {fs:15, a:'middle', c:'csv-tw csv-light', lh:17});
    });
    return e5pFoot({h:264, s:s}, f.foot);
  };
  CSV_DRAW['e5-privacy'] = function(f){
    var s = I(0, R(142, 72, 88, 116, 'e5p-deep', 8) + R(150, 78, 76, 104, 'e5p-white', 3) + R(142, 72, 78, 116, 'e5p-teal', 8) + N('M154 74 V186', 'e5p-wline', 2.6) + P('heart', 186, 106, .62, {c:'e5p-white'}) + R(204, 122, 34, 16, 'e5p-deep', 4) + P('lock', 236, 128, .5, {c:'e5p-amber'}));
    s += I(0, T(186, 164, f.diary, {c:'csv-tw'}));
    s += I(1, P('nurse', 50, 96, 1.2, {c:'e5p-teal'}) + '<rect x="88" y="98" width="34" height="44" rx="3" class="e5p-cell"/>' + N('M95 109 H115 M95 118 H115 M95 127 H108', 'e5p-tline', 3)) + I(2, A(138, 158, 92, 158, 'e5p-teal', 8));
    s += I(2, T(72, 198, f.care, {c:'csv-th'}) + T(72, 32, f.yes, {fs:16, c:'csv-th'}));
    s += T(303, 32, f.no, {fs:16, c:'csv-tc'});
    f.out.forEach(function(w, i){
      var y = 64 + i * 66;
      s += I(3 + i, D(303, y, 19, 'e5p-cell') + P(['eye', 'person', 'phone'][i], 303, y + (i === 1 ? -1 : 0), i ? .5 : .52, {c:'e5p-muted'}) + P('cross', 322, y - 12, .32) + T(303, y + 37, w, {c:'csv-t'}));
    });
    return e5pFoot(e5pOne(242, 0, s), f.foot);
  };
  CSV_DRAW['e5-torts'] = function(f){
    return e5pFoot(e5pThree(f.cols, 146, [1, 1, 1], function(x, i, d){
      var c = x + (i === 2 ? 56 : 70), s = I(d, S('M' + c + ' 80 L' + (c + 40) + ' 114 H' + (c + 32) + ' V168 H' + (c - 32) + ' V114 H' + (c - 40) + ' Z', 'e5p-teal') + (i === 0 ? R(c - 11, 132, 22, 36, 'e5p-deep', 2) + D(c + 5, 151, 2, 'e5p-white') : i === 1 ? R(c - 17, 122, 32, 46, 'e5p-white', 2) : R(c - 17, 108, 34, 24, 'e5p-white', 3)) + N('M' + (x + 8) + ' 169 H' + (x + 104), 'e5p-line', 3));
      if (i === 0) s += I(d + 1, P('stand', x + 17, 143, .82, {c:'e5p-amber'}) + P('bubble', x + 30, 64, .85, {c:'e5p-amber'}) + N('M' + (x + 30) + ' 47 V59', 'e5p-wline', 5) + D(x + 30, 68, 3, 'e5p-white'));
      if (i === 1) s += I(d + 1, P('stand', c - 1, 146, .7, {c:'e5p-amber'}) + A(x + 6, 146, x + 46, 146, 'e5p-amber', 9));
      if (i === 2) s += I(d + 1, D(c, 117, 6, 'e5p-deep') + S('M' + (c - 11) + ' 132 C' + (c - 11) + ' 121 ' + (c + 11) + ' 121 ' + (c + 11) + ' 132 Z', 'e5p-deep')) + I(d + 2, N('M' + (c - 7) + ' 148 V143 A7 7 0 0 1 ' + (c + 7) + ' 143 V148', 'e5p-wline', 4) + R(c - 14, 147, 28, 20, 'e5p-amber', 4) + D(c, 156, 3, 'e5p-white'));
      return s;
    }), f.foot);
  };
  CSV_DRAW['e5-refusing-care'] = function(f){
    var s = I(0, N('M16 164 H344', 'e5p-line', 3.5) + S('M30 62 H214 Q238 62 243 84 L248 112 V146 Q248 152 242 152 H24 Q18 152 18 146 V74 Q18 62 30 62 Z', 'e5p-teal') + [30, 66, 102].map(function(x){ return R(x, 76, 30, 28, 'e5p-white', 4); }).join('') + S('M206 76 H219 Q227 76 229 84 L234 106 H206 Z', 'e5p-white') + R(150, 74, 42, 78, 'e5p-deep', 3) + R(154, 78, 34, 74, 'e5p-white', 2) + D(58, 152, 14, 'e5p-deep') + D(58, 152, 5, 'e5p-white') + D(222, 152, 14, 'e5p-deep') + D(222, 152, 5, 'e5p-white') + R(26, 118, 112, 7, 'e5p-gold', 3));
    s += I(1, D(216, 88, 6, 'e5p-deep') + S('M207 106 C207 92 226 92 226 106 Z', 'e5p-deep') + P('bubble', 212, 35, .8, {c:'e5p-deep'}) + N('M200 24 H224 M200 32 H217', 'e5p-wline', 3));
    s += I(2, N('M290 62 H326 a12 12 0 0 0 2 -24 a17 17 0 0 0 -32 -5 a15 15 0 0 0 -6 29 Z', 'e5p-sline e5p-mutes', 3) + S('M290 62 H326 a12 12 0 0 0 2 -24 a17 17 0 0 0 -32 -5 a15 15 0 0 0 -6 29 Z', 'e5p-muted') + N('M288 74 l-3 9 M304 74 l-3 9 M320 74 l-3 9 M336 74 l-3 9 M280 92 l-3 9 M328 92 l-3 9 M341 92 l-3 9', 'e5p-tline', 3));
    s += I(3, P('stand', 302, 134, .98, {c:'e5p-amber'}) + A(263, 134, 285, 134, 'e5p-amber', 6));
    s += I(2, T(120, 188, f.driver, {c:'csv-th'})) + I(3, T(292, 188, f.rider, {c:'csv-tc'}));
    return e5pFoot(e5pOne(212, 0, s), f.foot);
  };
  CSV_DRAW['e5-scope-practice'] = function(f){
    function pickets(x, y, w, n, c, h){ return range(n).map(function(k){ var q = Math.round(x + k * (w - 9) / (n - 1)); return S('M' + q + ' ' + (y + h) + ' V' + (y + 5) + ' L' + (q + 4.5) + ' ' + y + ' L' + (q + 9) + ' ' + (y + 5) + ' V' + (y + h) + ' Z', c); }).join('') + R(x, y + h * .5, w, 4, c, 1); }
    function fence(x, y, w, h, n, c, fill){ return R(x, y + 8, w, h - 8, fill, 0) + R(x, y + 8, 7, h - 12, c, 1) + R(x + w - 7, y + 8, 7, h - 12, c, 1) + pickets(x, y, w, n, c, 20) + pickets(x, y + h - 20, w, n, c, 20); }
    var s = I(0, fence(28, 40, 304, 240, 19, 'e5p-deep', 'e5p-white')) + I(1, T(180, 80, f.law, {fs:16, c:'csv-th'}));
    s += I(2, fence(76, 92, 208, 158, 13, 'e5p-teal', 'e5p-bg')) + I(3, T(180, 129, f.work, {fs:15, c:'csv-th'}));
    s += I(4, P('nurse', 180, 163, .74) + T(180, 202, f.skill));
    s += I(5, T(180, 28, f.out, {fs:16, c:'csv-tc'}) + P('cross', 16, 160, .3) + P('cross', 344, 160, .3));
    return e5pFoot(e5pOne(286, 1, s), f.foot);
  };
  CSV_DRAW['e5-prevention'] = function(f){
    return e5pRows(f.rows, function(cx, cy, i){
      if (i === 0) return P('car', cx, cy + 9, 1.1) + S('M' + (cx - 14) + ' ' + (cy - 27) + ' h16 l12 -4 l2 5 l-12 5 v8 h-18 Z', 'e5p-deep') + P('drop', cx + 17, cy - 14, .16, {c:'e5p-amber'});
      if (i === 1) return P('car', cx, cy + 2, 1.1) + D(cx + 17, cy + 17, 13, 'e5p-cell') + D(cx + 17, cy + 17, 8, 'e5p-deep') + D(cx + 17, cy + 17, 4, 'e5p-amber') + N('M' + (cx + 26) + ' ' + (cy + 26) + ' l8 7', 'e5p-line', 6);
      return P('car', cx, cy - 6, 1.1, {c:'e5p-amber'}) + R(cx - 32, cy + 19, 64, 5, 'e5p-deep', 2) + R(cx - 4, cy + 22, 8, 12, 'e5p-deep', 1) + D(cx + 25, cy - 16, 13, 'e5p-bg') + G(wrench('e5p-deep'), at(cx + 25, cy - 16, ' rotate(40) scale(.45)'));
    });
  };
  CSV_DRAW['e5-chain-infection'] = function(f){
    var P6 = [[118, 74], [242, 74], [304, 172], [242, 270], [118, 270], [56, 172]], s = '';
    P6.forEach(function(p, i){
      var q = P6[(i + 1) % 6], a = Math.atan2(q[1] - p[1], q[0] - p[0]), g = a * 180 / Math.PI, L = Math.hypot(q[0] - p[0], q[1] - p[1]), cut = i === 2 || i === 3;
      s += I(cut ? 4 : 1, G([-1, 0, 1].map(function(k){
        if (cut && k === (i === 2 ? 1 : -1)) return '';
        var tilt = cut && k === 0 ? (i === 2 ? 24 : -24) : 0;
        return '<rect x="-11" y="' + (k ? -6 : -3) + '" width="22" height="' + (k ? 12 : 6) + '" rx="' + (k ? 6 : 3) + '" transform="translate(' + k * 16 + ' 0) rotate(' + tilt + ')" class="' + (cut ? 'e5p-line' : 'e5p-hline') + '" style="stroke-width:4"/>';
      }).join(''), at((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, ' rotate(' + Math.round(g) + ')')));
    });
    var ic = [['germ', .78], ['bed', .78], ['door', .72], ['hand', .8], ['door', .72], ['person', .8]];
    P6.forEach(function(p, i){
      var ok = i === 3;
      s += I(i, D(p[0], p[1], 31, 'e5p-white') + '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="31" class="' + (ok ? 'e5p-tline' : 'e5p-hline') + '" style="stroke-width:4"/>');
      s += I(i, P(ic[i][0], p[0], p[1], ic[i][1], {c:ok ? 'e5p-teal' : 'e5p-amber'}) + (i === 2 ? A(p[0] - 4, p[1] + 2, p[0] + 25, p[1] + 2, 'e5p-deep', 7) : i === 4 ? A(p[0] + 25, p[1] + 2, p[0] - 4, p[1] + 2, 'e5p-deep', 7) : ''));
      s += T(p[0] + [0, 0, 20, 0, 0, -20][i], i < 2 ? 32 : p[1] + 50, f.links[i], {c:ok ? 'csv-th' : 'csv-tb'});
    });
    s += I(5, P('drop', 266, 252, .38, {c:'e5p-deep'}) + T(180, 160, f.mid, {fs:16, c:'csv-th'}) + N('M194 188 L216 234', 'e5p-lead', 1.8));
    return e5pOne(336, 0, s);
  };
  CSV_DRAW['e5-incidence-prevalence'] = function(f){
    var s = I(1, S('M54 118 H306 C304 154 296 176 268 176 H92 C64 176 56 154 54 118 Z', 'e5p-white') + S('M55 132 H305 C302 158 293 176 268 176 H92 C67 176 58 158 55 132 Z', 'e5p-teal'));
    s += I(0, N('M44 114 H316 M52 116 C54 158 64 178 92 178 H268 C296 178 306 158 308 116', 'e5p-line', 6) + N('M98 181 V194', 'e5p-line', 7));
    s += I(2, N('M26 62 H78 Q90 62 90 74 V82', 'e5p-line', 13) + N('M58 62 V46 M44 45 H72', 'e5p-line', 6) + N('M90 92 V128', 'e5p-sline e5p-teals', 9));
    s += I(2, T(114, 56, f.inc, {a:'start', fs:18, c:'csv-th'}) + T(114, 77, f.incCap, {a:'start', c:'csv-t'}));
    s += I(3, T(184, 154, f.prev, {fs:18, c:'csv-tw'}) + T(182, 212, f.prevCap, {c:'csv-t'}) + N('M184 197 V163', 'e5p-lead', 1.6));
    s += I(4, N('M284 174 V204', 'e5p-line', 13) + N('M284 178 V202', 'e5p-wline', 6) + A(284, 206, 284, 234, 'e5p-teal', 7) + T(298, 212, f.out, {a:'start', c:'csv-t'}));
    return e5pFoot(e5pOne(240, 0, s), f.foot);
  };
  CSV_DRAW['e5-heat-cold'] = function(f){
    return e5pFoot(e5pThree(f.cols, 160, [1, 1, 1], function(x, i, d){
      var c = x + 45, fill = i === 2 ? 'e5p-soft' : 'e5p-white', H = 'M' + c + ' 82 L' + (c + 38) + ' 114 H' + (c + 31) + ' V176 H' + (c - 31) + ' V114 H' + (c - 38) + ' Z', s = I(d, S(H, fill) + N(H, i === 1 ? 'e5p-hline' : 'e5p-line', 4));
      s += i < 2 ? I(d, P('sun', x + 27, 58, i ? .78 : .55, {c:i ? 'e5p-amber' : 'e5p-gold'})) : I(d, [[22, 52, 8], [52, 60, 6], [84, 48, 8], [12, 76, 5]].map(function(q){ return G([0, 60, 120].map(function(a){ return N('M0 ' + -q[2] + ' V' + q[2], 'e5p-tline', 2.4).replace('/>', ' transform="rotate(' + a + ')"/>'); }).join(''), at(x + q[0], q[1])); }).join(''));
      s += I(d + 1, D(c, 140, 10, i === 1 ? 'e5p-amber' : 'e5p-teal') + S('M' + (c - 19) + ' 174 C' + (c - 19) + ' 146 ' + (c + 19) + ' 146 ' + (c + 19) + ' 174 Z', i === 1 ? 'e5p-amber' : 'e5p-teal'));
      s += I(d + 2, i === 0 ? P('check', c, 115, .36) + [[-22, 138], [21, 134], [-24, 156], [24, 153]].map(function(q){ return P('drop', c + q[0], q[1], .2); }).join('') : N('M' + (c - 1) + ' 114 a3.5 3.5 0 0 1 6 3 a7 7 0 0 1 -13 0 a10 10 0 0 1 12 -11 a12 12 0 0 1 9 8', i === 1 ? 'e5p-hline' : 'e5p-line', 2.4));
      var top = [104, 80, 142][i];
      s += I(d + 1, R(x + 90, 72, 13, 92, 'e5p-white', 6.5) + R(x + 93.5, top, 6, 164 - top, i === 2 ? 'e5p-teal' : 'e5p-amber', 3) + N('M' + (x + 90) + ' 160 V78 a6.5 6.5 0 0 1 13 0 V160', 'e5p-line', 2.6) + D(x + 96.5, 169, 11, i === 2 ? 'e5p-teal' : 'e5p-amber'));
      return s;
    }), f.foot, 1);
  };
  CSV_DRAW['e5-sdoh'] = function(f){
    function leaf(x, y, r, k, c){ return G('<path d="M0 0 C8 -14 26 -16 36 -8 C28 4 12 8 0 0 Z" class="' + c + '"/>', at(x, y, ' rotate(' + r + ') scale(' + k + ' ' + Math.abs(k) + ')')); }
    return e5pFoot(e5pTwo(f, 190, [0, 1], function(x, i, d){
      var c = x + 86, s = I(d, S('M' + x + ' 146 Q' + c + ' 138 ' + (x + 172) + ' 146 V202 Q' + (x + 172) + ' 220 ' + (x + 154) + ' 220 H' + (x + 18) + ' Q' + x + ' 220 ' + x + ' 202 Z', i ? 'e5p-amber' : 'e5p-deep') + T(c, 178, f[i ? 'b' : 'a'].soil, {c:'csv-tw'}));
      if (i) return s + I(d, S('M' + (x + 26) + ' 82 H' + (x + 74) + ' a13 13 0 0 0 1 -26 a19 19 0 0 0 -36 -4 a15 15 0 0 0 -13 30 Z', 'e5p-muted') + N('M' + (x + 20) + ' 145 l8 9 l-4 7 M' + (x + 148) + ' 145 l-7 8 l5 8', 'e5p-wline', 2.4)) + I(d + 1, N('M' + c + ' 142 C' + (c + 2) + ' 126 ' + (c - 2) + ' 116 ' + (c + 10) + ' 108', 'e5p-hline', 4) + leaf(c + 1, 130, 40, .55, 'e5p-amber') + leaf(c, 126, -34, -.55, 'e5p-amber') + leaf(c + 9, 109, 48, .5, 'e5p-amber'));
      return s + I(d, P('sun', x + 32, 62, .78, {c:'e5p-gold'}) + P('drop', x + 138, 58, .34) + P('drop', x + 153, 76, .26)) + I(d + 1, N('M' + c + ' 142 V72', 'e5p-tline', 5) + leaf(c, 132, 0, 1.05, 'e5p-teal') + leaf(c, 124, 0, -1.05, 'e5p-teal') + leaf(c, 104, -8, .85, 'e5p-teal') + leaf(c, 98, 8, -.85, 'e5p-teal') + [0, 60, 120, 180, 240, 300].map(function(a){ return G('<ellipse cy="-12" rx="6.5" ry="9" class="e5p-gold"/>', at(c, 64, ' rotate(' + a + ')')); }).join('') + D(c, 64, 7, 'e5p-deep'));
    }), f.foot);
  };
  CSV_DRAW['e5-isolation-quarantine'] = function(f){
    function apple(x, y, k, rot){ return G(N('M0 -17 C0 -24 3 -27 6 -29', 'e5p-line', 3.5) + S('M2 -20 C6 -30 17 -30 20 -26 C16 -18 8 -17 2 -20 Z', 'e5p-deep') + N('M0 -16 C-8 -22 -24 -19 -24 -1 C-24 15 -13 26 -6 24 C-2 23 2 23 6 24 C13 26 24 15 24 -1 C24 -19 8 -22 0 -16 Z', 'e5p-wline', 6) + S('M0 -16 C-8 -22 -24 -19 -24 -1 C-24 15 -13 26 -6 24 C-2 23 2 23 6 24 C13 26 24 15 24 -1 C24 -19 8 -22 0 -16 Z', 'e5p-teal') + N('M-16 -4 C-16 -9 -14 -11 -11 -12', 'e5p-wline', 3) + (rot ? S('M4 -3 C11 -9 19 -4 18 5 C18 13 8 15 3 10 C-2 6 0 0 4 -3 Z', 'e5p-amber') : ''), at(x, y, ' scale(' + k + ')')); }
    return e5pFoot(e5pTwo(f, 176, [1, 0], function(x, i, d){
      var s = I(d, (i ? [[30, 77], [56, 77], [43, 62]] : [[26, 78], [48, 76], [68, 78], [36, 60], [58, 60]]).map(function(q){ return apple(x + q[0] + 2, q[1] + 26, .62); }).join('') + S('M' + (x + 8) + ' 112 H' + (x + 88) + ' L' + (x + 78) + ' 156 H' + (x + 18) + ' Z', 'e5p-deep') + N('M' + (x + 16) + ' 125 H' + (x + 80) + ' M' + (x + 19) + ' 140 H' + (x + 77) + ' M' + (x + 32) + ' 115 L' + (x + 34) + ' 154 M' + (x + 48) + ' 115 V154 M' + (x + 64) + ' 115 L' + (x + 62) + ' 154', 'e5p-wline', 2));
      s += I(d + 1, '<circle cx="' + (x + 132) + '" cy="136" r="34" class="e5p-white"/><circle cx="' + (x + 132) + '" cy="136" r="34" class="e5p-ring" style="stroke-width:2.6"/>');
      s += I(d + 1, i ? apple(x + 119, 139, .58) + apple(x + 146, 139, .58) + P('clock', x + 132, 72, .78) : apple(x + 131, 138, .95, 1));
      return s + I(d + 2, T(x + 48, 191, f.well, {c:'csv-th'}) + T(x + 130, 191, f[i ? 'b' : 'a'].lab, {c:i ? 'csv-th' : 'csv-tc'}));
    }), f.foot);
  };
  CSV_DRAW['e5-tube-feeding'] = function(f){
    return e5pFoot(e5pTwo(f, 200, [0, 1], function(x, i, d){
      var c = x + (i ? 104 : 68), b = x + (i ? 26 : 146), B = 'M' + (c - 10) + ' 82 V90 Q' + (c - 46) + ' 92 ' + (c - 50) + ' 116 V226 H' + (c + 50) + ' V116 Q' + (c + 46) + ' 92 ' + (c + 10) + ' 90 V82 A25 25 0 1 0 ' + (c - 10) + ' 82 Z';
      var s = I(d, S(B, 'e5p-white') + N(B) + P('stomach', c + 10, 160, .72, {c:i ? 'e5p-muted' : 'e5p-teal'}) + P('gut', c, 203, .68, {c:i ? 'e5p-mute' : 'e5p-teal'}));
      s += I(d + 1, P('ivbag', b, 74, .92, {c:'e5p-gold'}));
      if (!i) return s + I(d + 2, N('M' + b + ' 102 C' + (b - 2) + ' 128 ' + (c + 62) + ' 84 ' + (c + 40) + ' 72 C' + (c + 28) + ' 64 ' + (c + 14) + ' 60 ' + (c + 4) + ' 64 C' + (c - 4) + ' 70 ' + (c + 3) + ' 100 ' + (c + 5) + ' 140 Q' + (c + 7) + ' 156 ' + (c + 16) + ' 162', 'e5p-hline', 4) + D(c + 16, 162, 4.5, 'e5p-gold') + T(c + 74, 134, f.a.lab, {c:'csv-th'}));
      s += I(d + 1, N('M' + (c - 40) + ' 112 H' + (c - 12) + ' Q' + (c - 4) + ' 112 ' + (c - 4) + ' 122', 'e5p-sline e5p-teals', 9) + P('heart', c + 3, 131, .46));
      return s + I(d + 2, N('M' + b + ' 102 C' + (b + 2) + ' 128 ' + (c - 62) + ' 112 ' + (c - 40) + ' 112 H' + (c - 16) + ' Q' + (c - 5) + ' 112 ' + (c - 4) + ' 124', 'e5p-hline', 4) + P('cross', c + 14, 184, .42));
    }), f.foot);
  };
  CSV_DRAW['e5-refeeding'] = function(f){
    var out = e5pTwo(f, 184, [1, 0], function(x, i, d){
      function dots(a, dd){ return I(dd, a.map(function(q){ return '<circle cx="' + (x + q[0]) + '" cy="' + q[1] + '" r="5" class="e5p-gold"/>'; }).join('')); }
      var s = I(d, S('M' + (x + 62) + ' 152 V84 L' + (x + 90) + ' 64 V84 L' + (x + 118) + ' 64 V84 L' + (x + 136) + ' 70 V48 H' + (x + 150) + ' V84 H' + (x + 160) + ' V152 Z', 'e5p-teal') + T(x + 111, 104, f.cells, {c:'csv-tw'}) + R(x + 72, 112, 78, 30, 'e5p-white', 5));
      s += dots(i ? [[96, 127], [111, 127], [126, 127]] : [[82, 121], [97, 121], [112, 121], [127, 121], [141, 121], [82, 134], [97, 134], [112, 134], [127, 134], [141, 134]], d + 2);
      s += I(d, (i ? [[34, 138, 13]] : [[20, 135, 16], [44, 135, 16], [32, 107, 16]]).map(function(q){ var r = q[2] - 5, X = x + q[0]; return R(X - r, q[1] - (i ? 1 : 0) - r + 5, 2 * r, 2 * r, 'e5p-amber', 2) + N('M' + X + ' ' + (q[1] - r + 7) + ' v7', 'e5p-wline', 3); }).join('') + T(x + 32, i ? 118 : 82, f.food));
      s += I(d, '<path d="M' + x + ' 193 H' + (x + 172) + '" class="e5p-vessel"/>' + T(x + 10, 198, f.blood, {a:'start', c:'e5p-onblood'}));
      s += dots(i ? [[66, 188], [80, 199], [94, 187], [109, 198], [123, 188], [138, 199], [152, 188]] : [[104, 194]], d + 2);
      return s + I(d + 1, i ? A(x + 111, 176, x + 111, 153, 'e5p-deep', 5) : [80, 111, 142].map(function(q){ return A(x + q, 180, x + q, 145, 'e5p-amber', 11); }).join(''));
    }), y = out.h + 13;
    out.s += D(58, y, 5.5, 'e5p-gold') + T(70, y + 5, f.dot, {a:'start', c:'csv-tm'});
    return e5pFoot({h:y + 10, s:out.s}, f.foot);
  };
  CSV_DRAW['e5-food-drug'] = function(f){
    function truck(x, y, c){ return G(R(-25, -20, 32, 22, c || 'e5p-teal', 3) + S('M9 2 V-13 H18 L25 -5 V2 Z', 'e5p-deep') + G(P('pill', 0, 0, .3, {c:'e5p-deep'}), at(-9, -9)) + D(-15, 4, 5, 'e5p-ink') + D(15, 4, 5, 'e5p-ink'), at(x, y)); }
    function town(y){ return R(312, y - 26, 12, 35, 'e5p-deep', 1) + R(325, y - 38, 13, 47, 'e5p-teal', 1) + R(339, y - 20, 10, 29, 'e5p-deep', 1); }
    var s = '';
    f.rows.forEach(function(p, i){
      var y = 4 + i * 118, g = y + 90, a = '';
      s += I(i * 2, R(4, y, 352, 110, 'e5p-hotbg', 16) + N('M14 ' + (g + 11) + ' H346', 'e5p-mline', 4) + town(g)) + T(18, y + 23, p.t, {a:'start', fs:16, c:'csv-tc'}) + T(18, y + 42, p.cap, {a:'start', c:'csv-t'});
      if (i === 0) a = D(42, g - 14, 21, 'e5p-amber') + D(42, g - 14, 17, 'e5p-white') + range(8).map(function(k){ return G(S('M0 -3 L5 -14 H-5 Z', 'e5p-gold'), at(42, g - 14, ' rotate(' + k * 45 + ')')); }).join('') + R(84, g - 20, 7, 29, 'e5p-deep', 1) + G(R(0, -3, 30, 6, 'e5p-amber', 2), at(87, g - 18, ' rotate(-36)')) + truck(152, g) + truck(214, g) + truck(276, g);
      if (i === 1) a = G(R(-6, -10, 40, 12, 'e5p-amber', 2) + S('M-8 2 V-15 H-20 L-28 -5 V2 Z', 'e5p-amber') + N('M24 -8 L38 -26 V-18', 'e5p-hline', 4) + D(-16, 4, 5, 'e5p-ink') + D(22, 4, 5, 'e5p-ink'), at(126, g)) + G(truck(0, 0), at(190, g - 3, ' rotate(9)')) + A(86, g - 10, 40, g - 10, 'e5p-amber', 9);
      if (i === 2) a = truck(70, g) + A(104, g - 9, 140, g - 9, 'e5p-teal', 9) + A(206, g - 9, 146, g - 9, 'e5p-amber', 13) + S('M212 ' + (g - 6) + ' C210 ' + (g - 36) + ' 246 ' + (g - 38) + ' 276 ' + (g - 28) + ' C274 ' + (g - 2) + ' 244 ' + (g + 14) + ' 212 ' + (g - 6) + ' Z', 'e5p-teal') + N('M214 ' + (g - 7) + ' C232 ' + (g - 12) + ' 248 ' + (g - 18) + ' 262 ' + (g - 23) + ' M232 ' + (g - 12) + ' l2 -11 M232 ' + (g - 12) + ' l11 6 M246 ' + (g - 17) + ' l1 -8 M246 ' + (g - 17) + ' l9 4', 'e5p-wline', 2.4);
      s += I(i * 2 + 1, a);
    });
    return e5pFoot({h:348, s:s}, f.foot);
  };
  CSV_DRAW['e5-dysphagia'] = function(f){
    return e5pFoot(e5pTwo(f, 192, [0, 1], function(x, i, d){
      var c = x + 86, AIR = 'M' + c + ' 56 V86 C' + c + ' 110 ' + (c - 36) + ' 112 ' + (c - 36) + ' 140 V190', FD = 'M' + c + ' 56 V86 C' + c + ' 110 ' + (c + 36) + ' 112 ' + (c + 36) + ' 140 V190';
      var s = I(d, [AIR, FD].map(function(p){ return N(p, 'e5p-line', 41); }).join('') + [AIR, FD].map(function(p){ return N(p, 'e5p-wline', 34); }).join('') + R(x + 8, 192, 156, 27, i ? 'e5p-hotbg' : 'e5p-bg', 0) + R(x + 40, 33, 92, 19, i ? 'e5p-hotbg' : 'e5p-bg', 0));
      s += I(d, T(c - 38, 211, f.air, {c:i ? 'csv-tc' : 'csv-th'}) + T(c + 38, 211, f.pipe, {c:'csv-th'}));
      s += I(d + 1, G(R(-4, -5, 48, 10, 'e5p-amber', 5) + N('M10 -4 L6 4 M21 -4 L17 4 M32 -4 L28 4', 'e5p-wline', 4), at(c - 39, 119, i ? ' rotate(-72)' : ' rotate(13)')) + D(c - 39, 119, 6, 'e5p-deep'));
      var bites = i ? [[c + 2, 66], [c - 4, 94], [c - 32, 134], [c - 37, 158]] : [[c, 66], [c + 6, 92], [c + 28, 116], [c + 36, 146]];
      s += I(d + 2, bites.map(function(q){ return D(q[0], q[1], 7.5, 'e5p-gold') + '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="7.5" class="e5p-hline" style="stroke-width:1.8"/>'; }).join('') + A(c + (i ? -37 : 36), i ? 168 : 160, c + (i ? -37 : 36), 189, i ? 'e5p-amber' : 'e5p-teal', 7));
      return s;
    }), f.foot, 1);
  };
  CSV_DRAW['e5-celiac'] = function(f){
    function grain(x, y, r, k){ return G(N('M0 28 V-24', 'e5p-hline', 3) + [-20, -10, 0, 10].map(function(q){ return G('<ellipse rx="4" ry="8" class="e5p-amber"/>', at(-6, q, ' rotate(-28)')) + G('<ellipse rx="4" ry="8" class="e5p-amber"/>', at(6, q, ' rotate(28)')); }).join('') + '<ellipse cy="-28" rx="4" ry="8" class="e5p-amber"/>', at(x, y, ' rotate(' + r + ') scale(' + k + ')')); }
    var out = e5pTwo(f, 184, [0, 1], function(x, i, d){
      var top = i ? 170 : 94, p = 'M' + x + ' 188', s;
      range(5).forEach(function(k){ var a = x + 6 + k * 33; p += ' H' + a + ' V' + (top + 13) + (i ? ' C' + (a + 2) + ' ' + (top + [2, 6, 0, 5, 3][k]) + ' ' + (a + 26) + ' ' + (top + [2, 6, 0, 5, 3][k]) + ' ' + (a + 28) + ' ' + (top + 13) : ' A14 14 0 0 1 ' + (a + 28) + ' ' + (top + 13)) + ' V188'; });
      p += ' H' + (x + 172) + ' V196 Q' + (x + 172) + ' 214 ' + (x + 154) + ' 214 H' + (x + 18) + ' Q' + x + ' 214 ' + x + ' 196 Z';
      s = I(d, S(p, i ? 'e5p-amber' : 'e5p-teal') + T(x + 86, 206, f.wall, {c:'csv-tw'}));
      if (!i) s += I(d + 1, [[22, 58], [54, 48], [88, 60], [120, 47], [150, 60]].map(function(q){ return D(x + q[0], q[1], 5.5, 'e5p-gold'); }).join('') + [0, 1, 2, 3, 4].map(function(k){ return A(x + 20 + k * 33, 72, x + 20 + k * 33, 90, 'e5p-deep', 5) + [112, 142].map(function(y){ y += (k % 2) * 16; return D(x + 20 + k * 33, y, 8, 'e5p-white') + D(x + 20 + k * 33, y, 5.5, 'e5p-gold'); }).join(''); }).join(''));
      else s += I(d + 1, grain(x + 42, 76, -14, .95) + T(x + 104, 72, f.b.lab, {fs:16, c:'csv-tc'}) + N('M' + (x + 58) + ' 98 L' + (x + 70) + ' 112 M' + (x + 42) + ' 108 V120', 'e5p-hline', 3)) + I(d + 2, [[20, 142], [48, 152], [76, 138], [102, 150], [126, 138]].map(function(q){ return D(x + q[0], q[1], 5.5, 'e5p-gold'); }).join('') + A(x + 138, 146, x + 164, 146, 'e5p-deep', 6));
      return s;
    }), y = out.h + 13;
    out.s += D(140, y, 5.5, 'e5p-gold') + T(152, y + 5, f.dot, {a:'start', c:'csv-tm'});
    return e5pFoot({h:y + 10, s:out.s}, f.foot);
  };
  CSV_DRAW['e5-dumping'] = function(f){
    return e5pFoot(e5pTwo(f, 184, [0, 1], function(x, i, d){
      function lump(a, b, r){ return D(x + a, b, r || 7, 'e5p-gold') + '<circle cx="' + (x + a) + '" cy="' + b + '" r="' + (r || 7) + '" class="e5p-wline" style="stroke-width:1.8"/>'; }
      var G1 = 'M' + (x + 112) + ' 146 H' + (x + 26) + ' Q' + (x + 12) + ' 146 ' + (x + 12) + ' 160 V166 Q' + (x + 12) + ' 180 ' + (x + 26) + ' 180 H' + (x + 146) + ' Q' + (x + 160) + ' 180 ' + (x + 160) + ' 166 V146';
      var s = I(d, S(G1 + ' Z', i ? 'e5p-gold' : 'e5p-white') + N(G1 + (i ? ' M' + (x + 112) + ' 146 V138 M' + (x + 160) + ' 146 V138' : ' M' + (x + 112) + ' 146 V138 M' + (x + 160) + ' 146 V138'), 'e5p-line', 4) + T(x + 80, 168, f.gut, {c:i ? 'e5p-onpus' : 'csv-th'}));
      if (!i) {
        s += I(d + 1, R(x + 10, 82, 112, 20, 'e5p-deep', 10) + [20, 43, 66, 89, 112].map(function(q){ return D(x + q, 92, 5.5, 'e5p-white'); }).join('') + N('M' + (x + 30) + ' 103 V128 M' + (x + 90) + ' 103 V128', 'e5p-line', 4));
        return s + I(d + 2, lump(28, 73) + lump(64, 73) + lump(100, 73) + lump(135, 100) + lump(136, 132) + A(x + 40, 54, x + 88, 54, 'e5p-teal', 6)) + I(d + 2, T(x + 86, 206, f.a.lab, {c:'csv-th'}));
      }
      s += I(d + 1, S('M' + (x + 12) + ' 98 V74 H' + (x + 32) + ' V98 Z', 'e5p-deep') + R(x + 16, 78, 10, 10, 'e5p-white', 1) + R(x + 12, 98, 88, 9, 'e5p-deep', 2) + D(x + 26, 113, 10, 'e5p-ink') + D(x + 84, 113, 10, 'e5p-ink') + D(x + 26, 113, 4, 'e5p-white') + D(x + 84, 113, 4, 'e5p-white') + N('M' + (x + 50) + ' 98 L' + (x + 56) + ' 72', 'e5p-line', 4) + G(S('M0 0 H-62 V-28 H6 Z', 'e5p-amber'), at(x + 100, 94, ' rotate(28)')));
      s += I(d + 2, [[70, 46], [84, 52], [98, 58], [84, 40], [112, 66], [120, 80], [128, 94], [138, 86], [124, 108], [138, 104], [148, 112], [130, 122], [144, 126], [122, 134], [136, 138], [150, 138]].map(function(q){ return lump(q[0], q[1], 8); }).join(''));
      return s + I(d + 3, [24, 46, 126, 148].map(function(q){ return A(x + q, 210, x + q, 184, 'e5p-teal', 7); }).join('') + T(x + 86, 207, f.b.lab, {c:'csv-th'}));
    }), f.foot);
  };
  CSV_DRAW['e5-therapeutic-diets'] = function(f){
    return e5pFoot(e5pTwo(f, 172, [0, 0], function(x, i, d){
      var c = x + 86, GL = 'M' + (c - 46) + ' 70 L' + (c - 36) + ' 188 H' + (c + 36) + ' L' + (c + 46) + ' 70', LQ = S('M' + (c - 43) + ' 98 H' + (c + 43) + ' L' + (c + 36) + ' 187 H' + (c - 36) + ' Z', i ? 'e5p-gold' : 'e5p-soft');
      var SP = G(R(-3.5, -72, 7, 88, 'e5p-deep', 3) + '<ellipse cy="30" rx="13" ry="20" class="e5p-deep"/>' + '<ellipse cy="29" rx="7" ry="13" class="e5p-teal"/>', at(c + 1, 128, ' rotate(17)'));
      var s = I(d, S(GL + ' Z', 'e5p-white')) + I(d + 1, i ? SP + LQ : LQ + SP);
      return s + I(d, N(GL, 'e5p-line', 4.5) + N('M' + (c - 31) + ' 112 L' + (c - 28) + ' 146', 'e5p-wline', 5));
    }), f.foot);
  };
  CSV_DRAW['e5-heart-sounds'] = function(f){
    return e5pFoot(e5pTwo(f, 200, [1, 1], function(x, i, d){
      var c = x + 86, BK = 'M' + (c - 40) + ' 88 L' + (c - 29) + ' 148 H' + (c + 29) + ' L' + (c + 40) + ' 88', s = I(d, S(BK + ' Z', 'e5p-white') + S(i ? 'M' + (c - 36) + ' 112 H' + (c + 36) + ' L' + (c + 29) + ' 148 H' + (c - 29) + ' Z' : 'M' + (c - 40) + ' 88 C' + (c - 26) + ' 76 ' + (c + 26) + ' 76 ' + (c + 40) + ' 88 L' + (c + 29) + ' 148 H' + (c - 29) + ' Z', 'e5p-teal') + N(BK, i ? 'e5p-hline' : 'e5p-line', i ? 13 : 4));
      s += I(d + 1, A(c, 42, c, i ? 108 : 76, i ? 'e5p-teal' : 'e5p-teal', 15));
      if (i) s += I(d + 2, N('M' + (c - 57) + ' 102 q-8 14 1 28 M' + (c - 68) + ' 96 q-11 20 1 40 M' + (c + 57) + ' 102 q8 14 -1 28 M' + (c + 68) + ' 96 q11 20 -1 40', 'e5p-hline', 3));
      else s += I(d + 2, [[-28, 62, -24, .26], [-46, 72, -40, .24], [28, 62, 24, .26], [46, 72, 40, .24], [-56, 94, 0, .24], [56, 94, 0, .24], [-54, 116, 0, .2], [54, 116, 0, .2]].map(function(q){ return P('drop', c + q[0], q[1], q[3], {rot:q[2], c:'e5p-teal'}); }).join(''));
      var X = i ? [66, 124, 34] : [36, 94, 132];
      s += I(d, R(x + 8, 162, 156, 62, 'e5p-white', 10) + N('M' + (x + 16) + ' 204 H' + (x + 156), 'e5p-mline', 2)) + I(d + 1, R(x + X[0] - 5, 172, 10, 32, 'e5p-teal', 2) + R(x + X[1] - 5, 172, 10, 32, 'e5p-teal', 2) + T(x + X[0], 220, f.lub) + T(x + X[1], 220, f.dub));
      return s + I(d + 3, R(x + X[2] - 5, 188, 10, 16, 'e5p-amber', 2) + T(x + X[2], 183, f[i ? 'b' : 'a'].lab, {c:'csv-tc'}));
    }), f.foot);
  };
  CSV_DRAW['e5-lung-sounds'] = function(f){
    var s = I(0, S('M98 92 C70 62 34 112 24 182 C18 226 14 268 26 286 C40 300 84 284 100 270 C110 262 108 240 108 220 V120 Q108 102 98 92 Z', 'e5p-soft') + S('M142 92 C170 62 206 112 216 182 C222 226 226 268 214 286 C200 300 168 290 154 274 C142 260 158 246 146 232 C136 222 132 226 132 214 V120 Q132 102 142 92 Z', 'e5p-soft'));
    var BIG = 'M120 22 V116 M120 116 Q104 128 86 158 M120 116 Q140 128 162 150', SM = 'M86 158 Q74 180 62 194 M86 158 Q92 184 84 214 M62 194 L48 226 M62 194 L66 232 M84 214 L88 246 M162 150 Q176 166 186 184 M162 150 Q160 176 166 204 M186 184 L196 218 M186 184 L182 218 M166 204 L172 246';
    s += I(1, N(SM, 'e5p-line', 12) + N(BIG, 'e5p-line', 24) + N(SM, 'e5p-wline', 7) + N(BIG, 'e5p-wline', 18) + N('M112 12 H128', 'e5p-bg', 1));
    s += I(2, S('M108 32 Q124 46 108 60 Z', 'e5p-amber') + S('M132 32 Q116 46 132 60 Z', 'e5p-amber'));
    s += I(2, S('M130 116 Q148 126 160 142 Q152 149 146 142 Q139 146 135 135 Q126 134 130 116 Z', 'e5p-gold'));
    s += I(3, A(208, 160, 187, 169, 'e5p-amber', 7) + A(160, 188, 172, 176, 'e5p-amber', 6) + G(S('M-6.5 -11 Q5 0 -6.5 11 Z M6.5 -11 Q-5 0 6.5 11 Z', 'e5p-amber'), at(178, 172, ' rotate(-33)')));
    s += I(3, [[46, 236], [66, 243], [88, 256], [196, 230], [180, 230], [173, 257]].map(function(q){ return [[-7, -2], [7, -2], [0, 8]].map(function(k){ return D(q[0] + k[0], q[1] + k[1], 8, 'e5p-cell') + S('M' + (q[0] + k[0] - 6.5) + ' ' + (q[1] + k[1] + 1) + ' a6.5 6.5 0 0 0 13 0 Z', 'e5p-gold'); }).join(''); }).join(''));
    var L = [[46, 'M226 41 H134'], [116, 'M226 111 C190 111 170 122 152 132'], [186, 'M226 181 L190 176'], [256, 'M226 251 L206 238']];
    f.items.forEach(function(p, i){ s += I(4 + i, N(L[i][1], 'e5p-lead', 1.8) + T(232, L[i][0], p.t, {a:'start', fs:17, c:i ? 'csv-th' : 'csv-tc'}) + T(232, L[i][0] + 19, p.cap, {a:'start', c:'csv-t'})); });
    return e5pFoot(e5pOne(304, 0, s), f.foot, 1);
  };
})();

"use strict";
(function(){
  var I = e5pIn, S = e5pShape, D = e5pDot, T = e5pLab, A = e5pArrow, N = e5pLine, R = csvRect, P = e5pPart;
  function at(x, y, more){ return 'translate(' + x + ' ' + y + ')' + (more || ''); }
  function G(tf, s){ return '<g transform="' + tf + '">' + s + '</g>'; }
  function J(a, fn){ return a.map(fn).join(''); }
  function ring(x, y, r, c, w){ return N('M' + (x - r) + ' ' + y + ' a' + r + ' ' + r + ' 0 1 1 ' + 2 * r + ' 0 a' + r + ' ' + r + ' 0 1 1 ' + -2 * r + ' 0', c, w); }
  function dots(a, r, c){ return J(a, function(q){ return D(q[0], q[1], r, c); }); }
  function tube(d, w, c, line){ return N(d, line || 'e5p-line', w + 5) + N(d, 'e5p-sline ' + c, w); }
  function eye(x, y, k, pupil){
    var e = 'M-46 0 C-24 -34 24 -34 46 0 C24 34 -24 34 -46 0 Z';
    return G(at(x, y) + ' scale(' + k + ')', S(e, 'e5p-onblood') + N(e, 'e5p-line', k < .8 ? 4.5 : 3) + D(0, 0, 21, 'e5p-kidney') + D(0, 0, pupil, 'e5p-onpus') + D(-7, -7, 3, 'e5p-onblood'));
  }
  function stack(f, h, hot, art){
    var s = '', y = 0;
    [f.a, f.b].forEach(function(p, i){
      var d = i * 4, l = e5pFit(p.cap, 344, 15.5);
      s += csvText(180, y + 18, p.t, {fs:17, a:'middle', c:hot[i] ? 'csv-tc' : 'csv-th'}) + I(d, R(4, y + 28, 352, h, hot[i] ? 'e5p-hotbg' : 'e5p-bg', 18)) + I(d + 1, art(i, d), at(4, y + 28));
      s += csvText(180, y + h + 49, l, {fs:15.5, a:'middle', c:'csv-t', lh:19, anim:true, d:d + 3});
      y += h + 49 + l.length * 19;
    });
    return {h:y - 10, s:s};
  }
  CSV_DRAW['e5-abdominal-exam'] = function(f){
    return e5pFoot(e5pTwo(f, 214, [0, 0], function(x, i, d){
      var p = i ? f.b : f.a, s = S('M52 136 H120 L130 164 H42 Z', 'e5p-deep') + D(86, 94, 52, 'e5p-white') + P('gut', 86, 88, .95);
      s += i ? dots([[50, 78], [58, 58], [78, 50], [101, 52], [120, 68], [128, 90], [122, 114], [104, 132], [82, 138], [60, 126], [46, 102], [72, 76], [98, 82], [88, 108], [66, 100], [112, 100]], 3.6, 'e5p-oxy') : dots([[58, 126], [67, 131], [76, 127], [84, 133], [92, 127], [101, 131], [111, 126], [71, 138], [80, 141], [90, 141], [100, 138]], 3.6, 'e5p-oxy');
      s += ring(86, 94, 52, 'e5p-line', 3.5);
      if (i) s += N('M24 66 C16 84 16 104 24 122 M12 76 C7 88 7 100 12 112 M148 66 C156 84 156 104 148 122 M160 76 C165 88 165 100 160 112', 'e5p-hline', 3);
      if (i) s += N('M20 214 Q46 206 72 214', 'e5p-line', 4) + '<rect x="40" y="176" width="12" height="33" rx="6" class="e5p-teal"/>' + N('M28 200 L22 194 M64 200 L70 194 M31 190 L27 182 M61 190 L65 182', 'e5p-line', 2.5) +
        N('M100 206 Q112 206 116 214 Q126 224 136 214 Q140 206 152 206', 'e5p-line', 4) + J([113, 122, 131], function(q, k){ return '<rect x="' + (q - .5) + '" y="' + (182 - (k === 1 ? 3 : 0)) + '" width="9" height="' + (k === 1 ? 35 : 30) + '" rx="4.5" class="e5p-teal"/>'; }) + A(152, 176, 152, 198, 'e5p-deep', 6);
      else s += eye(46, 196, .54, 9) + P('ear', 126, 195, .72);
      return I(d + 1, s, at(x, 0)) + I(d + 2, T(x + 46, 237, p.l1) + T(x + 126, 237, p.l2));
    }), f.foot);
  };
  CSV_DRAW['e5-pupils'] = function(f){
    return stack(f, 138, [0, 1], function(i, d){
      var s = S('M62 82 L128 66 V118 L62 100 Z', 'e5p-gold') + R(14, 80, 40, 22, 'e5p-deep', 5) + S('M50 80 L66 72 V110 L50 102 Z', 'e5p-deep');
      s += N('M150 72 C150 40 170 28 204 26 M264 72 C264 40 244 28 212 26', 'e5p-line', 4);
      s += P('brain', 207, 28, .72);
      s += J([150, 264], function(c, k){ return eye(c, 92, 1, i && !k ? 16 : 6); });
      if (i) s += D(141, 44, 12, 'e5p-amber') + D(152, 34, 9, 'e5p-amber') + D(134, 32, 9, 'e5p-amber') + T(12, 26, f.b.lab, {a:'start', c:'csv-tc'});
      return s;
    });
  };
  CSV_DRAW['e5-map'] = function(f){
    function beat(x){ return 'C' + (x + 6) + ' 150 ' + (x + 8) + ' 52 ' + (x + 20) + ' 50 C' + (x + 32) + ' 50 ' + (x + 32) + ' 118 ' + (x + 42) + ' 122 C' + (x + 48) + ' 118 ' + (x + 52) + ' 126 ' + (x + 58) + ' 138 C' + (x + 68) + ' 154 ' + (x + 84) + ' 160 ' + (x + 104) + ' 162 '; }
    var w = 'M20 162 ' + beat(20) + beat(124), s = I(1, S(w + 'V170 H20 Z', 'e5p-soft') + N(w, 'e5p-tline', 4));
    s += I(2, N('M20 125 H236', 'e5p-line', 5) + R(226, 109, 54, 32, 'e5p-deep', 10) + T(253, 131, f.map, {fs:17, c:'csv-tw'}));
    s += I(1, T(24, 32, f.top, {a:'start'}) + T(24, 190, f.low, {a:'start'}));
    s += I(3, A(262, 104, 290, 66, 'e5p-deep', 7) + A(284, 125, 302, 125, 'e5p-deep', 7) + A(262, 146, 290, 180, 'e5p-deep', 7) + P('brain', 317, 50, .82) + P('heart', 327, 126, .72) + P('kidney', 315, 198, .85));
    s += I(4, csvText(180, 238, f.cap.split('\n'), {fs:15, a:'middle', lh:19}));
    return e5pFoot(e5pOne(264, 0, s), f.foot);
  };
  CSV_DRAW['e5-central-lines'] = function(f){
    return e5pFoot(e5pTwo(f, 204, [0, 1], function(x, i, d){
      function bub(q){ return D(q[0], q[1], q[2], 'e5p-white') + ring(q[0], q[1], q[2], 'e5p-hline', 2.2); }
      var L = 'M124 66 C104 66 68 60 68 88 V124', s = R(53.5, 30, 29, 112, 'e5p-deep', 0) + R(56, 30, 24, 112, 'e5p-soft', 0);
      s += P('heart', 88, 178, 1.66) + N(L, 'e5p-line', 10) + N(L, 'e5p-wline', 5.5);
      s += R(120, 56, 20, 20, 'e5p-deep', 3) + (i ? '' : R(138, 53, 14, 26, 'e5p-teal', 4));
      s = I(d + 1, s, at(x, 0)) + I(d + 1, T(x + 28, 62, f.vein) + T(x + (i ? 142 : 134), i ? 104 : 98, (i ? f.b : f.a).lab, {c:i ? 'csv-tc' : 'csv-th'}));
      if (i) s += I(d + 2, A(166, 66, 143, 66, 'e5p-amber', 8) + J([[158, 46, 5], [144, 42, 4], [160, 86, 4], [104, 65, 4.5], [84, 64, 4.5], [70, 78, 4.5], [68, 98, 4.5], [68, 118, 4.5], [72, 168, 9], [96, 176, 13], [84, 196, 7]], bub), at(x, 0));
      return s;
    }), f.foot, 1);
  };
  CSV_DRAW['e5-et-tube'] = function(f){
    return e5pFoot(e5pThree(f.cols, 218, [0, 1, 1], function(x, i, d){
      var LL = 'M26 134 C12 140 6 164 7 188 C8 200 18 200 28 194 C36 190 38 182 38 172 V146 C38 136 34 131 26 134 Z', s = '';
      s += R(7, 38, 98, 34, 'e5p-white', 8) + N(i === 2 ? 'M48 62 H98' : 'M48 62 H53 L56 46 H66 L68 62 H76 L79 46 H89 L91 62 H98', i === 2 ? 'e5p-hline' : 'e5p-tline', 3);
      s += tube('M62 84 V200 C62 208 66 212 72 214', 7, 'e5p-softs');
      s += G(at(72, i === 2 ? 220 : 223) + ' scale(' + (i === 2 ? 1.4 : .9) + ')', S('M-14 -8 C-6 -16 16 -16 18 0 C20 14 0 16 -10 10 C-18 6 -20 -2 -14 -8 Z', i === 2 ? 'e5p-amber' : 'e5p-deep'));
      function lung(on){ return S(LL, on ? 'e5p-teal' : 'e5p-white') + (on ? '' : N(LL, 'e5p-hline', 2.6)); }
      s += lung(i < 2) + G('translate(112 0) scale(-1 1)', lung(!i));
      if (i === 2) s += I(d + 2, N('M62 78 V170', 'e5p-sline e5p-ambers', 5.5));
      s += J([['e5p-line', 13], ['e5p-wline', 8]], function(q){ return N('M42 84 V136 M42 136 L27 158 M42 136 C58 140 70 146 84 158', q[0], q[1]); });
      if (i < 2) s += I(d + 2, N(i ? 'M42 78 V134 L29 154' : 'M42 78 V122', 'e5p-sline ' + (i ? 'e5p-ambers' : 'e5p-teals'), 5.5));
      return I(d + 1, s, at(x, 0)) + T(x + 28, 60, f.co2);
    }), f.foot);
  };
  CSV_DRAW['e5-cpr-aed'] = function(f){
    return e5pFoot(e5pThree(f.cols, 170, [0, 0, 0], function(x, i, d){
      var s = '', y = i ? 0 : 20;
      if (i === 2) {
        s = S('M42 44 H70 V56 C92 58 100 66 100 82 V136 H12 V82 C12 66 20 58 42 56 Z', 'e5p-teal') + G('rotate(-18 34 82)', R(24, 72, 20, 24, 'e5p-white', 5)) + G('rotate(12 80 112)', R(70, 100, 20, 24, 'e5p-white', 5));
        s += N('M34 94 C32 130 40 140 46 156 M80 122 C80 140 70 144 66 156', 'e5p-line', 3) + R(26, 150, 60, 40, 'e5p-deep', 8) + G(at(56, 170) + ' scale(.5)', S('M0 28 C-19 15 -29 4 -29 -8 C-29 -19 -21 -26 -13 -26 C-7 -26 -2 -22 0 -17 C2 -22 7 -26 13 -26 C21 -26 29 -19 29 -8 C29 4 19 15 0 28 Z', 'e5p-white') + S('M4 -14 L-11 5 H-2 L-6 20 L11 0 H1 Z', 'e5p-amber'));
        return I(d + 1, s, at(x, 0));
      }
      var top = i ? 'M8 124 C20 112 92 112 104 124' : 'M8 124 C22 112 34 116 40 132 C46 140 66 140 72 132 C78 116 90 112 104 124';
      s += S(top + ' V168 C104 178 96 180 88 180 H24 C16 180 8 178 8 168 Z', 'e5p-white') + N(top + ' V168 C104 178 96 180 88 180 H24 C16 180 8 178 8 168 Z') + N('M4 188 H108', 'e5p-line', 5);
      s += G(at(56, i ? 149 : 158) + ' scale(' + (i ? '.95 .92' : '1.05 .5') + ')', S('M0 28 C-19 15 -29 4 -29 -8 C-29 -19 -21 -26 -13 -26 C-7 -26 -2 -22 0 -17 C2 -22 7 -26 13 -26 C21 -26 29 -19 29 -8 C29 4 19 15 0 28 Z', 'e5p-teal'));
      s += G(at(0, y), N('M32 42 L52 98 M80 42 L60 98', 'e5p-sline e5p-teals', 12) + R(40, 94, 32, 10, 'e5p-deep', 5) + R(43, 103, 26, 9, 'e5p-teal', 4.5));
      s += i ? A(96, 88, 96, 60, 'e5p-deep', 7) + A(15, 150, 28, 150, 'e5p-deep', 6) + A(97, 150, 84, 150, 'e5p-deep', 6) : A(96, 62, 96, 92, 'e5p-deep', 7) + A(29, 158, 13, 158, 'e5p-deep', 6) + A(83, 158, 99, 158, 'e5p-deep', 6);
      return I(d + 1, s, at(x, 0));
    }), f.foot);
  };
  CSV_DRAW['e5-rhabdo'] = function(f){
    function rod(y){ return R(70, y, 220, 20, 'e5p-teal', 10) + N('M100 ' + (y + 3) + ' V' + (y + 17) + ' M122 ' + (y + 3) + ' V' + (y + 17) + ' M238 ' + (y + 3) + ' V' + (y + 17) + ' M260 ' + (y + 3) + ' V' + (y + 17), 'e5p-wline', 2); }
    var m = [[160, 74], [176, 88], [198, 80], [168, 104], [150, 98], [190, 108]], k = [[186, 70], [206, 96], [178, 116], [160, 118], [148, 82]], s = '';
    s += I(1, rod(38) + S('M80 60 H150 L142 66 L156 72 L146 82 H80 C66 82 66 60 80 60 Z M280 60 H212 L220 67 L206 73 L216 82 H280 C294 82 294 60 280 60 Z', 'e5p-amber') + T(180, 28, f.top, {fs:16, c:'csv-tc'}));
    s += I(2, R(4, 126, 352, 34, 'e5p-teal', 0) + T(16, 148, f.blood, {a:'start', c:'csv-tw'}));
    function my(q){ return D(q[0], q[1], 5.5, 'e5p-white') + D(q[0], q[1], 4.5, 'e5p-amber'); }
    function kk(q){ return '<rect x="' + (q[0] - 5) + '" y="' + (q[1] - 5) + '" width="10" height="10" rx="2" transform="rotate(45 ' + q[0] + ' ' + q[1] + ')" class="e5p-gold"/>'; }
    s += I(3, J(m, my) + J(k, kk) + J([[90, 138], [112, 148], [134, 136], [158, 147], [226, 138]], my) + J([[180, 140], [204, 148], [250, 148], [276, 137], [302, 147]], kk));
    s += I(4, A(76, 166, 76, 192, 'e5p-amber', 8) + A(274, 166, 274, 192, 'e5p-gold', 8));
    s += I(5, N('M92 238 C106 240 108 250 108 262', 'e5p-sline e5p-ambers', 7) + P('kidney', 74, 234, 1.3) + J([[62, 218], [76, 212], [58, 236], [70, 230], [80, 246], [66, 252], [82, 224]], my) + P('drop', 108, 282, .42, {c:'e5p-amber'}));
    s += I(5, P('heart', 274, 236, 1.25) + J([[250, 224], [264, 214], [286, 216], [298, 228], [276, 240]], kk));
    s += I(6, T(92, 318, f.a.t, {fs:16, c:'csv-tc'}) + csvText(92, 338, f.a.cap.split('\n'), {fs:15, a:'middle', lh:18}) + T(270, 318, f.b.t, {fs:16, c:'csv-tc'}) + csvText(270, 338, f.b.cap.split('\n'), {fs:15, a:'middle', lh:18}));
    return e5pFoot(e5pOne(366, 0, s), f.foot);
  };
  CSV_DRAW['e5-malignant-hyperthermia'] = function(f){
    function pedal(x, y, w, h, c, on){ return S('M' + (x - 4) + ' 118 H' + (x + 4) + ' V' + (y + 6) + ' H' + (x - 4) + ' Z', 'e5p-muted') + R(x - w / 2, y, w, h, c, 7) + J([1, 2, 3], function(q){ return N('M' + (x - w / 2 + 7) + ' ' + (y + q * h / 4) + ' H' + (x + w / 2 - 7), 'e5p-wline', 2.6); }); }
    return e5pFoot(e5pTwo(f, 204, [1, 0], function(x, i, d){
      var s = i ? N('M12 74 H160', 'e5p-sline e5p-softs', 8) + S('M20 74 C46 54 126 54 152 74 C126 94 46 94 20 74 Z', 'e5p-teal') + N('M50 74 H122 M62 66 H110 M62 82 H110', 'e5p-wline', 2.2)
        : N('M12 78 H160', 'e5p-sline e5p-softs', 8) + S('M42 78 C44 34 128 34 130 78 C128 116 44 116 42 78 Z', 'e5p-amber') + N('M58 78 H114 M62 64 H110 M62 92 H110', 'e5p-wline', 2.2) + P('fire', 24, 58, .52, {c:'e5p-amber'}) + P('fire', 148, 58, .52, {c:'e5p-amber'});
      s += R(12, 118, 148, 5, 'e5p-deep', 2) + pedal(54, i ? 156 : 146, 50, 32, i ? 'e5p-teal' : 'e5p-muted') + pedal(122, i ? 142 : 154, 26, 48, i ? 'e5p-muted' : 'e5p-amber');
      s += i ? A(16, 146, 16, 184, 'e5p-teal', 8) : A(152, 148, 152, 190, 'e5p-amber', 8);
      return I(d + 1, s, at(x, 0)) + T(x + 54, 222, f.brake, {c:i ? 'csv-th' : 'csv-tb'}) + T(x + 122, 222, f.gas, {c:i ? 'csv-tb' : 'csv-tc'});
    }), f.foot);
  };
  CSV_DRAW['e5-vasopressors'] = function(f){
    return e5pFoot(stack(f, 112, [1, 0], function(i, d){
      var top = i ? 'M62 44 H226' : 'M62 40 C80 18 98 24 116 22 C140 18 156 30 178 22 C198 16 212 24 226 34', bot = i ? 'V70 H62' : 'V80 C212 96 200 90 180 94 C160 102 140 90 118 96 C98 100 78 96 62 74', s = '';
      s += S(top + ' ' + bot + ' Z', i ? 'e5p-teal' : 'e5p-soft') + N(top + ' M226 ' + (i ? 70 : 80) + ' ' + bot.replace(/^V\d+/, i ? '' : ''), i ? 'e5p-line' : 'e5p-hline', 4);
      s += P('heart', 40, 58, .95);
      s += i ? J([96, 146, 196], function(q){ return A(q, 12, q, 38, 'e5p-deep', 8) + A(q, 102, q, 76, 'e5p-deep', 8); }) + N('M84 57 H206', 'e5p-wline', 3) + N('M198 50 L207 57 L198 64', 'e5p-wline', 3) : A(92, 58, 116, 58, 'e5p-deep', 5) + A(156, 58, 176, 58, 'e5p-deep', 4);
      s += i ? A(234, 48, 284, 34, 'e5p-teal', 9) + A(234, 66, 284, 80, 'e5p-teal', 9) : P('drop', 240, 74, .22) + P('drop', 246, 92, .22);
      return s + P('brain', 314, 32, .85, {c:i ? 'e5p-teal' : 'e5p-muted'}) + P('kidney', 314, 84, .75, {c:i ? 'e5p-teal' : 'e5p-muted'});
    }), f.foot, 1);
  };
  CSV_DRAW['e5-polypharmacy'] = function(f){
    var s = I(1, T(130, 27, f.cooks, {fs:16, c:'csv-tc'}) + J([50, 130, 210], function(x){
      return P('person', x, 91, .9) + G(at(0, 6), S('M' + (x - 12) + ' 62 V50 C' + (x - 22) + ' 46 ' + (x - 15) + ' 34 ' + (x - 7) + ' 38 C' + (x - 4) + ' 32 ' + (x + 4) + ' 32 ' + (x + 7) + ' 38 C' + (x + 15) + ' 34 ' + (x + 22) + ' 46 ' + (x + 12) + ' 50 V62 Z', 'e5p-cell'));
    }));
    s += I(2, A(56, 126, 76, 150, 'e5p-amber', 6) + A(130, 126, 130, 150, 'e5p-amber', 6) + A(204, 126, 184, 150, 'e5p-amber', 6) + P('pill', 40, 142, .5) + P('tablet', 154, 138, .55, {c:'e5p-amber'}) + P('pill', 222, 142, .5, {c:'e5p-amber'}));
    s += I(3, N('M36 192 H22 V210 H38 M224 192 H238 V210 H222', 'e5p-line', 6) + S('M36 176 H224 V232 C224 250 212 258 196 258 H64 C48 258 36 250 36 232 Z', 'e5p-deep') + '<ellipse cx="130" cy="176" rx="94" ry="17" class="e5p-gold"/><ellipse cx="130" cy="176" rx="94" ry="17" class="e5p-line" style="stroke-width:5"/>');
    s += I(4, P('pill', 78, 176, .42) + P('tablet', 112, 181, .5) + P('pill', 146, 172, .42) + P('tablet', 180, 177, .5) + T(130, 226, f.soup, {fs:16, c:'csv-tw'}));
    s += I(5, S('M264 62 H342 Q350 62 350 70 V124 Q350 132 342 132 H318 L304 148 V132 H264 Q256 132 256 124 V70 Q256 62 264 62 Z', 'e5p-cell') + T(303, 84, f.ask) + P('nurse', 304, 196, 1.15) + T(304, 252, f.nurse, {c:'csv-th'}));
    return e5pFoot(e5pOne(270, 0, s), f.foot);
  };
  CSV_DRAW['e5-falls'] = function(f){
    var X = [40, 120, 200, 280], H = [[[12, 29, 4], [33, 70, 4.5]], [[11, 74, 4.5], [32, 24, 4.5]], [[12, 29, 4.5], [34, 70, 3.5], [12, 75, 3.5]], [[32, 24, 4], [11, 74, 4.5]]];
    return stack(f, 134, [1, 0], function(i, d){
      var p = i ? f.b : f.a, s = '';
      s += J(X, function(x, k){
        return S('M' + x + ' 20 L' + (x + 44) + ' 10 V80 L' + x + ' 90 Z', 'e5p-gold') + N('M' + x + ' 20 L' + (x + 44) + ' 10 V80 L' + x + ' 90 Z', 'e5p-hline', 2.6) + J(H[k], function(q){ return D(x + q[0], q[1] - 1, q[2], 'e5p-hotbg'); }) + '<ellipse cx="' + (x + 22) + '" cy="50" rx="11" ry="13" class="' + (i && k === 2 ? 'e5p-teal' : 'e5p-hotbg') + '"/>' + (i && k === 2 ? N('M' + (x + 16) + ' 50 l5 6 l8 -12', 'e5p-wline', 3) : '');
      });
      var c = i ? 'e5p-deep' : 'e5p-ink', seg = [[8, 62], [87, 142], [167, 222], [247, 302]].slice(0, i ? 2 : 4);
      s += I(d + 2, J(seg, function(q){ return R(q[0], 46, q[1] - q[0], 8, c, 3); }) + (i ? A(167, 50, 194, 50, c, 8) : A(327, 50, 350, 50, c, 8)));
      return s + J(X, function(x, k){ return T(x + 22, 108, p.labs[k], {c:i && k === 2 ? 'csv-th' : 'csv-tb'}); });
    });
  };
  CSV_DRAW['e5-normal-aging'] = function(f){
    return e5pFoot(e5pTwo(f, 156, [0, 1], function(x, i, d){
      var s = N('M8 162 H164', 'e5p-mline', 4) + P('car', i ? 80 : 86, 118, 2);
      s += i ? D(136, 94, 9, 'e5p-muted') + D(146, 78, 12, 'e5p-muted') + D(137, 60, 9, 'e5p-muted') + D(150, 48, 6, 'e5p-muted') + P('warn', 66, 56, .72) + N('M144 116 L152 110 M146 126 H156 M144 136 L152 142', 'e5p-hline', 3.5)
        : '<ellipse cx="60" cy="122" rx="10" ry="5" class="e5p-onblood" style="opacity:.45"/><ellipse cx="90" cy="128" rx="13" ry="5" class="e5p-onblood" style="opacity:.45"/><ellipse cx="122" cy="121" rx="7" ry="4" class="e5p-onblood" style="opacity:.45"/>' + A(66, 58, 106, 58, 'e5p-deep', 8);
      return I(d + 1, s, at(x, 0));
    }), f.foot);
  };
  CSV_DRAW['e5-palliative-hospice'] = function(f){
    var s = I(0, S('M212 4 H338 Q356 4 356 22 V214 Q356 232 338 232 H212 Z', 'e5p-soft'));
    s += I(1, T(108, 34, f.a, {fs:17, c:'csv-th'}) + T(284, 34, f.b, {fs:17, c:'csv-th'}));
    s += I(4, G(at(322, 74), S('M-22 0 A22 22 0 0 1 22 0 Z', 'e5p-gold') + J([-60, -20, 20, 60], function(a){ return '<rect x="-2" y="-36" width="4" height="9" rx="2" transform="rotate(' + a + ')" class="e5p-gold"/>'; })));
    s += I(1, S('M4 74 H176 C190 74 196 84 202 113 H4 Z', 'e5p-deep') + T(18, 99, f.treat, {fs:16, a:'start', c:'csv-tw'}) + P('car', 150, 94, .62, {c:'e5p-soft'}));
    s += I(2, S('M4 117 H196 C212 117 210 74 232 74 H356 V160 H4 Z', 'e5p-teal') + T(18, 144, f.comfort, {fs:16, a:'start', c:'csv-tw'}) + N('M106 139 H116 M182 139 H192', 'e5p-wline', 3) + P('heart', 150, 139, .5, {c:'e5p-white'}) + P('heart', 280, 117, 1, {c:'e5p-white'}) + N('M222 117 H238 M322 117 H338', 'e5p-wline', 3));
    s += I(5, csvText(108, 188, f.acap.split('\n'), {fs:15, a:'middle', lh:19}) + csvText(284, 188, f.bcap.split('\n'), {fs:15, a:'middle', lh:19}));
    return e5pFoot(e5pOne(228, 0, s), f.foot);
  };
  CSV_DRAW['e5-elder-abuse'] = function(f){
    var s = I(0, R(120, 14, 120, 7, 'e5p-deep', 3)) + I(3, S('M136 21 H224 L212 48 C208 56 152 56 148 48 Z', 'e5p-cell') + N('M164 34 H196 M168 42 H192', 'e5p-line', 3) + D(207, 32, 4, 'e5p-amber') + N('M130 54 C124 48 122 38 124 30 M230 54 C236 48 238 38 236 30 M120 62 C111 52 109 38 112 28 M240 62 C249 52 251 38 248 28', 'e5p-hline', 3.5));
    s += I(4, T(58, 82, f.l) + T(302, 82, f.r, {c:'csv-th'}));
    s += I(2, N('M152 132 C140 118 164 106 154 92 C148 82 160 76 160 68 M180 132 C168 116 192 104 182 90 C176 80 186 74 182 66 M208 132 C196 118 218 106 208 92 C202 82 208 76 204 68', 'e5p-mline', 5));
    function icon(k){ return k === 0 ? P('chart', 0, 0, .6) : k === 1 ? P('plate', 0, 0, .6, {c:'e5p-soft'}) : k === 2 ? R(-17, -10, 34, 21, 'e5p-teal', 4) + D(0, .5, 6, 'e5p-white') + D(-11, .5, 2, 'e5p-white') + D(11, .5, 2, 'e5p-white') : P('bubble', 0, 0, .58); }
    s += J(f.clues, function(t, k){ var x = 12 + (k % 2) * 172, y = 136 + (k > 1 ? 66 : 0); return I(k, R(x, y, 164, 58, 'e5p-white', 12) + G(at(x + 27, y + 29), icon(k)) + T(x + 52, y + 25, t, {a:'start'})); });
    return e5pFoot(e5pOne(264, 0, s), f.foot);
  };
  CSV_DRAW['e5-dying-postmortem'] = function(f){
    function win(x, y, w, h, on){ return R(x, y, w, h, on ? 'e5p-gold' : 'e5p-onpus', 4) + N('M' + (x + w / 2) + ' ' + y + ' V' + (y + h) + ' M' + x + ' ' + (y + h / 2) + ' H' + (x + w), 'e5p-tline', 3); }
    var s = I(0, P('moon', 312, 44, .85, {c:'e5p-gold'}) + J([[34, 40, .2], [84, 66, .15], [252, 34, .17], [116, 28, .14]], function(q){ return P('star', q[0], q[1], q[2], {c:'e5p-gold'}); }));
    s += G(at(-10, 0), I(1, S('M180 40 L268 112 H252 V236 H108 V112 H92 Z', 'e5p-teal') + N('M92 112 L180 40 L268 112', 'e5p-line', 6) + R(18, 236, 344, 5, 'e5p-deep', 2) + R(164, 186, 32, 50, 'e5p-onpus', 4) + D(189, 212, 2.5, 'e5p-gold')));
    s += G(at(-10, 0), I(2, win(118, 126, 28, 36) + win(214, 126, 28, 36) + win(210, 184, 34, 32)) + I(3, D(180, 114, 31, 'e5p-soft') + win(162, 94, 36, 40, 1)));
    s += I(4, e5pPoint(48, 138, f.edge, 87, 144, 107, 144) + e5pPoint(301, 190, f.kit, 250, 198, 235, 200) + e5pPoint(308, 92, f.last, 262, 94, 190, 110, {c:'csv-th'}));
    return e5pFoot(e5pOne(254, 0, s), f.foot);
  };
  CSV_DRAW['e5-evidence-levels'] = function(f){
    var y0 = 14, h = 68, hw = function(y){ return (y - y0) * .285 + 2; }, s = '';
    s += J(f.rows, function(r, i){
      var y = y0 + i * h, a = hw(y), b = hw(y + h - 5), t = r.t.split('\n'), c = r.c.split('\n'), ty = y + h / 2 + 3 - ((t.length + c.length) * 18.5) / 2 + 12;
      return I((3 - i) * 2, S('M' + (96 - a) + ' ' + y + ' H' + (96 + a) + ' L' + (96 + b) + ' ' + (y + h - 5) + ' H' + (96 - b) + ' Z', i ? (i === 3 ? 'e5p-muted' : 'e5p-teal') : 'e5p-deep')) + I((3 - i) * 2 + 1, csvText(192, ty, t, {fs:16, c:'csv-th', lh:18.5}) + csvText(192, ty + t.length * 18.5, c, {fs:15, lh:18}) + N('M' + (100 + hw(y + h / 2)) + ' ' + (y + 34) + ' H184', 'e5p-lead'));
    });
    s += I(8, P('star', 96, 60, .36, {c:'e5p-white'}));
    s += I(5, J([[78, 118], [114, 118]], function(q){ return P('person', q[0], q[1], .5, {c:'e5p-white'}); }) + N('M96 98 V134', 'e5p-wline', 2.5));
    s += I(3, J([56, 76, 96, 116, 136], function(x){ return P('person', x, 186, .34, {c:'e5p-white'}); }));
    s += I(1, P('person', 78, 252, .6, {c:'e5p-white'}) + P('bubble', 116, 248, .52, {c:'e5p-white'}));
    return e5pFoot(e5pOne(284, 0, s), f.foot);
  };
  CSV_DRAW['e5-qual-quant'] = function(f){
    return e5pFoot(e5pTwo(f, 190, [0, 0], function(x, i, d){
      var s = '';
      if (!i) s = R(22, 42, 128, 104, 'e5p-white', 10) + J([[42, 24], [68, 42], [94, 58], [120, 76]], function(q, k){ return R(q[0], 136 - q[1], 18, q[1], k === 3 ? 'e5p-deep' : 'e5p-teal', 3); }) + N('M32 52 V136 H142') + J([32, 68, 104, 140], function(q){ return P('plate', q, 172, .5); });
      else s = P('bubble', 48, 68, 1.12, {c:'e5p-white'}) + N('M28 50 H68 M28 61 H68 M28 72 H52', 'e5p-tline', 4) + G('translate(172 0) scale(-1 1)', P('bubble', 48, 84, 1.05, {c:'e5p-deep'})) + P('heart', 124, 77, .5, {c:'e5p-white'}) + P('person', 36, 156, 1) + P('person', 136, 156, 1, {c:'e5p-deep'}) + R(58, 164, 56, 6, 'e5p-deep', 2) + R(83, 168, 6, 20, 'e5p-deep', 1) + P('cup', 86, 155, .26);
      return I(d + 1, s, at(x, 0)) + T(x + 86, 210, (i ? f.b : f.a).lab, {fs:16, c:'csv-th'});
    }), f.foot);
  };
  CSV_DRAW['e5-sensitivity-specificity'] = function(f){
    var SICK = [[60, 82], [92, 72], [90, 106], [130, 138]], WELL = [[54, 141], [142, 98], [94, 148], [18, 50], [157, 46], [44, 196], [104, 200], [152, 190], [17, 170]];
    function who(q, c){ return P('person', q[0], q[1], .42, {c:c}); }
    var out = e5pTwo(f, 194, [0, 0], function(x, i, d){
      var c = i ? [80, 90, 47, 38] : [94, 108, 70, 62], s = '<ellipse cx="' + c[0] + '" cy="' + c[1] + '" rx="' + c[2] + '" ry="' + c[3] + '" class="e5p-white"/>', g = '';
      for (var k = -3; k < 4; k++) { var u = k / 4, v = Math.sqrt(1 - u * u); g += 'M' + (c[0] + u * c[2]) + ' ' + (c[1] - v * c[3]) + ' V' + (c[1] + v * c[3]) + ' M' + (c[0] - v * c[2]) + ' ' + (c[1] + u * c[3]) + ' H' + (c[0] + v * c[2]) + ' '; }
      s += N(g, 'e5p-sline e5p-softs', 1.6) + '<ellipse cx="' + c[0] + '" cy="' + c[1] + '" rx="' + c[2] + '" ry="' + c[3] + '" class="e5p-line" style="stroke-width:4"/>' + N(i ? 'M74 129 L70 216' : 'M76 170 L70 216', 'e5p-line', 7);
      return I(d + 1, s, at(x, 0)) + I(d + 2, J(SICK, function(q){ return who(q, 'e5p-amber'); }) + J(WELL, function(q){ return who(q, 'e5p-teal'); }) + (i ? ring(130, 137, 18, 'e5p-ring') : ''), at(x, 0)) + (i ? T(x + 134, 172, f.b.lab, {c:'csv-tc'}) : '');
    });
    var y = out.h + 14;
    out.s += who([110, y], 'e5p-amber') + T(128, y + 5, f.sick, {a:'start', c:'csv-tm'}) + who([200, y], 'e5p-teal') + T(218, y + 5, f.well, {a:'start', c:'csv-tm'});
    return e5pFoot({h:y + 14, s:out.s}, f.foot);
  };
  CSV_DRAW['e5-research-ethics'] = function(f){
    var s = I(0, R(12, 156, 336, 5, 'e5p-deep', 2)) + I(1, P('chart', 52, 108, 1.2) + T(52, 180, f.plan));
    s += I(2, A(86, 112, 112, 112, 'e5p-deep', 8));
    s += I(3, R(124, 48, 9, 108, 'e5p-deep', 2) + R(205, 48, 9, 108, 'e5p-deep', 2) + R(116, 26, 106, 34, 'e5p-deep', 8) + T(169, 49, f.irb, {fs:18, c:'csv-tw'}) + R(133, 114, 72, 12, 'e5p-amber', 0) + N('M146 125 L152 115 M166 125 L172 115 M186 125 L192 115', 'e5p-wline', 4) + D(169, 82, 9, 'e5p-teal') + S('M150 114 C150 98 158 94 169 94 C180 94 188 98 188 114 Z', 'e5p-teal') + S('M157 78 C157 66 181 66 181 78 H187 V81 H157 Z', 'e5p-deep'));
    s += I(4, N('M240 90 V154 M262 62 V154 M284 98 V154 M306 128 V154 M328 98 V154', 'e5p-mline', 3.5) + N('M226 128 C240 98 246 58 264 58 C286 58 288 128 306 128 C322 128 324 98 346 92', 'e5p-line', 5) + G(at(265, 53), S('M-20 -16 H18 C22 -12 23 -8 22 -2 H-20 Z', 'e5p-teal') + J([-10, 6], function(q){ return D(q, -24, 5, 'e5p-teal') + N('M' + (q - 5) + ' -15 L' + (q - 7) + ' -32 M' + (q + 5) + ' -15 L' + (q + 7) + ' -32', 'e5p-tline', 3); }) + D(-11, 0, 4, 'e5p-deep') + D(12, 0, 4, 'e5p-deep')) + T(290, 180, f.ride));
    s += J(f.checks, function(t, k){ var x = 40 + (k % 2) * 160, y = 208 + (k > 1 ? 32 : 0); return I(5 + k, P('check', x, y, .46) + T(x + 20, y + 5, t, {a:'start', fs:16})); });
    return e5pFoot(e5pOne(260, 0, s), f.foot);
  };
  CSV_DRAW['e5-mods'] = function(f){
    var X = [96, 157, 218, 279, 340], ANG = [45.4, 38.7, 28.4, 14.8, 0], O = ['lungs', 'kidney', 'liver', 'brain', 'drop'];
    var s = I(0, R(12, 170, 336, 6, 'e5p-deep', 3)) + I(1, T(16, 34, f.push, {a:'start', fs:16, c:'csv-tc'}) + A(50, 48, 99, 101, 'e5p-amber', 10));
    s += J(X, function(x, k){ return I(k * 2 + 2, R(-36, -96, 36, 96, k === 4 ? 'e5p-teal' : 'e5p-amber', 6) + G(at(-18, -62), P(O[k], 0, 0, .5, {c:'e5p-white'})) + N('M-28 -34 H-8', 'e5p-wline', 2.5), at(x, 170, ' rotate(' + ANG[k] + ')')); });
    s += J(f.labs, function(t, k){ return T(X[k] - 18, 198, t); });
    return e5pFoot(e5pOne(208, 0, s), f.foot, 1);
  };
  CSV_DRAW['e5-med-reconciliation'] = function(f){
    var s = I(0, P('house', 36, 42, .85) + P('hospital', 132, 42, .85) + P('bed', 228, 42, .85) + P('house', 324, 42, .85) + J([66, 162, 260], function(x, k){ return A(x, 42, x + 36, 42, 'e5p-deep', 7); }) + J(f.moves, function(t, k){ return T(84 + k * 97, 88, t); }));
    s += I(2, R(14, 120, 114, 154, 'e5p-white', 10) + T(71, 142, f.a, {c:'csv-th'})) + I(3, R(232, 120, 114, 154, 'e5p-white', 10) + T(289, 142, f.b, {c:'csv-th'}));
    var y = [168, 208, 248], m = [function(x, y){ return P('pill', x, y, .62); }, function(x, y){ return P('inhaler', x, y, .55); }, function(x, y){ return P('tablet', x, y, .72); }];
    s += J(m, function(q, k){ return I(4 + k, q(71, y[k]) + (k === 0 ? q(289, y[k]) : k === 1 ? '<rect x="270" y="192" width="38" height="32" rx="8" class="e5p-ring"/>' : q(270, y[k]) + q(308, y[k])) + N('M134 ' + (y[k] + 10) + ' H226', k ? 'e5p-hline' : 'e5p-tline', 3) + T(180, y[k] + 2, f.tags[k], {fs:16, c:k ? 'csv-tc' : 'csv-th'})); });
    return e5pFoot(e5pOne(278, 0, s), f.foot);
  };
  CSV_DRAW['e5-autonomic'] = function(f){
    return e5pFoot(e5pTwo(f, 236, [0, 0], function(x, i, d){
      var p = i ? f.b : f.a, w = i ? 60 : 30, h = i ? 34 : 52, c = i ? 'e5p-teal' : 'e5p-deep', cx = 60, y = i ? 50 : 40;
      var s = R(cx - 4, 30, 8, 24, 'e5p-muted', 0) + R(cx - w / 2, y, w, h, c, 7) + J([1, 2, 3], function(q){ return N('M' + (cx - w / 2 + 7) + ' ' + (y + q * h / 4) + ' H' + (cx + w / 2 - 7), 'e5p-wline', 2.6); }) + A(cx + w / 2 + 14, 46, cx + w / 2 + 14, 84, c, 8);
      s += N('M14 102 H158', 'e5p-sline e5p-softs', 2);
      s += eye(36, 128, .56, i ? 6 : 16);
      s += P('heart', 36, 178, .72) + (i ? N('M64 192 H92 l3 -10 l4 16 l3 -6 H150', 'e5p-tline', 2.6) : N('M64 192 H70 l3 -10 l4 16 l3 -6 H88 l3 -10 l4 16 l3 -6 H106 l3 -10 l4 16 l3 -6 H124 l3 -10 l4 16 l3 -6 H150', 'e5p-tline', 2.6));
      s += P('gut', 36, 234, .6, {c:i ? 'e5p-teal' : 'e5p-muted'}) + (i ? N('M13 228 L8 234 L13 240 M59 228 L64 234 L59 240', 'e5p-line', 3) : '');
      return I(d + 1, s, at(x, 0)) + T(x + (i ? 118 : 106), 70, p.p, {a:'start', fs:16}) + I(d + 2, T(x + 70, 133, p.labs[0], {a:'start'}) + T(x + 70, 176, p.labs[1], {a:'start'}) + T(x + 72, 239, p.labs[2], {a:'start'}));
    }), f.foot);
  };
  CSV_DRAW['e5-hormone-feedback'] = function(f){
    return e5pFoot(e5pTwo(f, 230, [0, 0], function(x, i, d){
      var s = D(86, 76, 38, 'e5p-white') + ring(86, 76, 38, 'e5p-line', 3) + P('brain', 86, 77, .95);
      for (var k = -4; k < 5; k++) s += '<rect x="-1.5" y="-46" width="3" height="6" rx="1.5" transform="translate(86 76) rotate(' + k * 24 + ')" class="e5p-deep"/>';
      s += S('M80 212 C70 180 46 182 46 206 C46 226 58 236 68 232 C76 228 78 222 86 222 C94 222 96 228 104 232 C114 236 126 226 126 206 C126 182 102 180 92 212 C90 214 82 214 80 212 Z', 'e5p-teal');
      s += A(62, 116, 62, 182, 'e5p-deep', i ? 5 : 17) + A(110, 182, 110, 116, 'e5p-teal', i ? 17 : 5);
      return I(d + 1, s, at(x, 0)) + T(x + 21, 154, f.tsh, {fs:i ? 15 : 17}) + T(x + 148, 154, f.t4, {fs:i ? 17 : 15, c:'csv-th'}) + T(x + 86, 252, f.gland);
    }), f.foot);
  };
  CSV_DRAW['e5-breathing-mechanics'] = function(f){
    return e5pFoot(e5pTwo(f, 214, [0, 0], function(x, i, d){
      var W = i ? 58 : 70, lung = i ? 'M8 98 C26 80 48 112 50 172 C38 156 22 150 8 148 Z' : 'M8 94 C32 72 60 104 61 184 C44 174 24 169 8 168 Z';
      var s = S(i ? 'M46 82 C26 92 22 130 22 192 H24 C46 142 126 142 148 190 L150 192 C150 130 146 92 126 82 Z' : 'M40 78 C16 90 12 130 12 204 C46 170 126 170 160 204 C160 130 156 90 132 78 Z', 'e5p-white') + N(i ? 'M46 82 C26 92 22 130 22 192 M126 82 C146 92 150 130 150 192' : 'M40 78 C16 90 12 130 12 204 M132 78 C156 90 160 130 160 204', 'e5p-line', 3.5);
      s += J([1, -1], function(q){ return G(at(86, 0) + ' scale(' + q + ' 1)', S(lung, 'e5p-teal') + N('M0 92 L16 108', 'e5p-line', 7)); }) + R(80, 40, 12, 56, 'e5p-deep', 4);
      s += N(i ? 'M24 190 C46 142 126 142 148 190' : 'M14 202 C46 170 126 170 158 202', 'e5p-line', 9);
      s += i ? A(108, 76, 108, 40, 'e5p-deep', 9) + A(86, 196, 86, 168, 'e5p-teal', 9) : A(108, 40, 108, 74, 'e5p-deep', 9) + A(86, 188, 86, 219, 'e5p-teal', 9);
      return I(d + 1, s, at(x, 0)) + T(x + 86, 237, f.dia);
    }), f.foot);
  };
  CSV_DRAW['e5-blood-cells'] = function(f){
    var s = I(0, R(62, 26, 236, 34, 'e5p-deep', 8) + J([[58, 30], [58, 56], [302, 30], [302, 56]], function(q){ return D(q[0], q[1], 17, 'e5p-deep'); }) + R(76, 31, 208, 24, 'e5p-soft', 8) + T(180, 48, f.bone));
    s += I(1, J([64, 180, 296], function(x){ return A(x, 80, x, 106, 'e5p-deep', 8); }));
    s += I(0, R(4, 112, 352, 96, 'e5p-soft', 0) + R(4, 112, 352, 6, 'e5p-deep', 0) + R(4, 202, 274, 6, 'e5p-deep', 0) + R(314, 202, 42, 6, 'e5p-deep', 0) + R(278, 202, 36, 7, 'e5p-bg', 0));
    s += I(2, R(18, 172, 92, 8, 'e5p-deep', 2) + S('M86 172 V146 H100 L112 160 V180 H86 Z', 'e5p-deep') + S('M92 151 H98 L105 160 H92 Z', 'e5p-white') + D(36, 184, 8, 'e5p-deep') + D(96, 184, 8, 'e5p-deep') + D(36, 184, 3, 'e5p-white') + D(96, 184, 3, 'e5p-white') + P('rbc', 52, 149, .92) + dots([[36, 136], [52, 129], [68, 136], [34, 154], [70, 154], [52, 149]], 5, 'e5p-oxy'));
    s += I(3, D(160, 160, 25, 'e5p-cell') + D(151, 152, 8, 'e5p-teal') + D(163, 149, 8, 'e5p-teal') + D(168, 161, 8, 'e5p-teal') + D(159, 169, 7, 'e5p-teal') + P('shield', 194, 160, .62) + P('bacteria', 226, 142, .5) + P('bacteria', 228, 178, .5, {rot:50}));
    s += I(4, J([[284, 200, 9], [298, 194, 10], [309, 202, 8], [294, 207, 8], [278, 186, 6], [316, 180, 6], [296, 174, 6], [270, 160, 6], [322, 150, 6]], function(q){ return S('M' + (q[0] - q[2]) + ' ' + q[1] + ' l' + q[2] * .5 + ' ' + -q[2] * .8 + ' l' + q[2] * .7 + ' ' + q[2] * .1 + ' l' + q[2] * .7 + ' ' + q[2] * .5 + ' l' + -q[2] * .3 + ' ' + q[2] * .8 + ' l' + -q[2] * .9 + ' ' + q[2] * .2 + ' Z', 'e5p-teal'); }));
    s += J(f.cols, function(c, k){ return I(5 + k, T(64 + k * 116, 230, c.t, {fs:16, c:'csv-th'}) + csvText(64 + k * 116, 249, c.c.split('\n'), {fs:15, a:'middle', lh:18})); });
    return e5pFoot(e5pOne(256, 0, s), f.foot);
  };
  CSV_DRAW['e5-boundaries'] = function(f){
    var s = I(0, R(4, 158, 150, 28, 'e5p-muted', 0) + S('M154 146 Q164 138 174 146 T194 146 T214 146 T234 146 T254 146 T274 146 T294 146 T314 146 T334 146 T356 146 V186 H154 Z', 'e5p-teal'));
    s += I(1, N('M48 98 L38 156 M100 98 L110 156 M44 122 H104 M41 140 H107', 'e5p-line', 5) + R(40, 92, 68, 8, 'e5p-deep', 3) + R(40, 52, 7, 44, 'e5p-deep', 3) + D(74, 40, 12, 'e5p-teal') + S('M61 38 C61 24 87 24 87 38 H97 V41 H61 Z', 'e5p-deep') + R(61, 54, 26, 40, 'e5p-teal', 10) + S('M80 84 H104 V116 H94 V94 H80 Z', 'e5p-teal') + S('M72 68 H76 V72 H80 V76 H76 V80 H72 V76 H68 V72 H72 Z', 'e5p-white'));
    s += I(2, D(272, 129, 12, 'e5p-deep') + N('M288 141 C294 118 312 118 324 138', 'e5p-line', 8) + N('M262 158 H318 M196 168 H222 M320 172 H342', 'e5p-wline', 3));
    s += I(3, '<path d="M160 28 V184" class="e5p-ring" style="stroke-width:3;stroke-dasharray:7 6"/>' + T(170, 38, f.line, {a:'start'})) + I(4, A(112, 66, 250, 112, 'e5p-deep', 11) + T(222, 80, f.care, {fs:17, c:'csv-th'}));
    s += I(5, R(4, 186, 352, 6, 'e5p-white', 0));
    var out = e5pOne(182, 0, s), y = 196;
    s = I(5, R(4, y, 352, 112, 'e5p-hotbg', 18)) + J(f.no, function(t, k){
      var x = 64 + k * 116, g = k === 0 ? R(-24, -14, 48, 29, 'e5p-amber', 5) + D(0, .5, 8, 'e5p-white') + D(-16, .5, 2.5, 'e5p-white') + D(16, .5, 2.5, 'e5p-white') : k === 1 ? P('lock', 0, -2, .8, {c:'e5p-amber'}) : P('phone', 0, 0, .8, {c:'e5p-amber'}) + P('person', 0, -4, .26, {c:'e5p-amber'});
      return I(6 + k, G(at(x, y + 36), g) + T(x, y + 80, t));
    });
    return e5pFoot({h:y + 114, s:out.s + s}, f.foot);
  };
  CSV_DRAW['e5-interpreters'] = function(f){
    return e5pFoot(stack(f, 118, [0, 1], function(i, d){
      var B = [[34, 48], [58, 40], [82, 46]], s = P('nurse', 44, 62, 1.25) + P('person', 308, 62, 1.25, {c:'e5p-deep'});
      s += J(B, function(q){ return R(88, q[0] - 4, q[1], 8, 'e5p-teal', 4); });
      s += R(144, 12, 64, 94, 'e5p-white', 4);
      s += i ? S('M144 46 C156 52 166 44 178 49 C190 54 198 46 208 48 V12 H144 Z M144 72 C158 64 168 74 180 69 C192 64 200 72 208 69 V106 H144 Z', 'e5p-amber') : J(B, function(q){ return N('M154 ' + q[0] + ' H198', 'e5p-sline e5p-softs', 5); });
      s += N('M144 12 H208 V106 H144 Z', 'e5p-line', 5) + R(136, 104, 80, 7, 'e5p-deep', 3);
      s += I(d + 2, J(B, function(q, k){ return i && k !== 1 ? '<rect x="216" y="' + (q[0] - 4) + '" width="' + q[1] + '" height="8" rx="4" class="e5p-ring"/>' : A(216, q[0], 262, q[0], 'e5p-teal', 7); }));
      return s;
    }), f.foot);
  };
})();

"use strict";
(function(){
var K = 'e5p-kline';
function S(d, c, w){ return e5pShape(d, c) + e5pLine(d, K, w); }
function T(d, c, w){ return e5pLine(d, K, w + 4) + e5pLine(d, 'e5p-sline e5p-' + c, w); }
function E(x, y, rx, ry, c, rot){ return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" class="' + c + '"' + (rot ? ' transform="rotate(' + rot + ' ' + x + ' ' + y + ')"' : '') + '/>'; }
function G(tf, s){ return '<g transform="' + tf + '">' + s + '</g>'; }
function lead(d){ return e5pLine(d, 'e5p-wline', 4.5) + '<path d="' + d + '" class="e5p-lead"/>'; }
function tag(x, y, t, c, w){ w = w || 24; return csvRect(x - w / 2, y - 11, w, 22, c || 'e5p-teal', 11) + e5pLab(x, y + 5.5, t, {c:c && c !== 'e5p-teal' ? 'e5p-onblood' : 'csv-tw'}); }
function head(x, y, t, hot){ return csvText(x, y, t, {fs:17, a:'middle', c:hot ? 'csv-tc' : 'csv-th'}); }
CSV_DRAW['e5-cranial-nerves'] = function(f){
  var half = S('M2 -128 C34 -134 74 -116 86 -82 C92 -60 78 -46 60 -42 L2 -40 Z', 'e5p-pink') + e5pLine('M36 -118 C30 -104 46 -96 40 -82 C36 -72 48 -66 46 -58 M62 -104 C54 -92 70 -84 64 -72', K, 1.6) +
    S('M2 60 C60 36 104 46 106 78 C104 116 52 134 2 130 Z', 'e5p-pink') +
    S('M32 -56 C60 -70 106 -52 112 -10 C116 26 102 52 74 56 C50 58 42 40 38 12 C36 -10 22 -40 32 -56 Z', 'e5p-pink') + e5pLine('M56 -50 C80 -44 92 -20 90 4 C90 22 84 34 76 42 M96 -26 C102 -8 102 12 98 24', K, 1.6) +
    S('M8 46 C40 32 90 40 94 74 C96 104 50 122 8 112 Z', 'e5p-muscle') + e5pLine('M30 52 C56 48 78 56 84 72 M30 64 C52 62 70 70 78 84 M30 78 C46 78 58 86 64 98 M26 92 C36 94 42 100 46 108', K, 1.4);
  var stem = S('M-27 -18 C-20 -30 -6 -28 0 -14 C6 -28 20 -30 27 -18 L25 4 H-25 Z', 'e5p-bone') + S('M-22 38 H22 C23 62 14 84 12 122 H-12 C-14 84 -23 62 -22 38 Z', 'e5p-bone') +
    S('M-30 2 C-26 -8 26 -8 30 2 C37 14 35 32 27 41 H-27 C-35 32 -37 14 -30 2 Z', 'e5p-bone') + e5pLine('M0 -4 V39 M0 46 V120', K, 1.6);
  var N = 'golds', nerves = T('M12 -100 C13 -92 16 -86 21 -80', N, 3) + E(12, -109, 5.5, 11, 'e5p-gold') + '<ellipse cx="12" cy="-109" rx="5.5" ry="11" class="' + K + '"/>' +
    T('M7 -10 C9 -22 14 -30 22 -36', N, 3.4) + T('M27 -10 C36 -14 40 -24 44 -36', N, 1.8) + T('M32 14 L50 9 L64 4 M50 9 L66 11 M50 9 L63 19', N, 4) + T('M10 42 C9 28 13 14 19 2', N, 2.4) +
    T('M23 42 C36 40 46 34 64 32', N, 3) + T('M26 47 C40 47 50 46 66 44', N, 3) + T('M21 56 C36 56 48 56 66 57', N, 2.6) + T('M20 64 C36 66 48 68 66 71', N, 3.4) + T('M12 110 C15 96 19 80 32 80 C46 80 54 84 66 87', N, 2.6) + T('M8 72 C14 90 26 101 48 104', N, 2.6);
  function two(s){ return s + G('scale(-1 1)', s); }
  var opt = 'M-15 -74 C-10 -64 10 -58 27 -44 M15 -74 C10 -64 -10 -58 -27 -44', s = e5pIn(0, G('translate(180 139)', two(half) + stem)) + e5pIn(1, G('translate(180 139)', two(nerves) + e5pLine(opt, K, 10) + e5pLine(opt, 'e5p-sline e5p-golds', 6)));
  [[-18, -108, -102], [15, -73, -78], [-22, -36, -46], [44, -36, -44], [-66, 4, -8], [19, 2, -14], [-64, 32, 24], [66, 44, 28], [-66, 57, 56], [66, 71, 66], [-66, 87, 88], [48, 104, 104]].forEach(function(q, i){
    var x = i % 2 ? 330 : 30; s += e5pIn(2, lead('M' + (180 + q[0]) + ' ' + (139 + q[1]) + ' L' + (i % 2 ? x - 18 : x + 18) + ' ' + (139 + q[2])) + tag(x, 139 + q[2], f.n[i], 0, 36));
    var cx = i < 6 ? 6 : 176, y = 303 + (i % 6) * 21; s += e5pIn(3, e5pLab(cx + 32, y, f.n[i], {a:'end', c:'csv-th'}) + e5pLab(cx + 40, y, f.names[i], {a:'start', c:'csv-t'}));
  });
  s += e5pLab(330, 28, f.front, {c:'csv-tm'}) + e5pLab(330, 270, f.back, {c:'csv-tm'});
  return {h:416, s:e5pIn(0, csvRect(4, 4, 352, 274, 'e5p-bg', 18)) + s};
};
CSV_DRAW['e5-heart-blood-flow'] = function(f){
  var s = '', UP = 'M208 180 C208 146 160 112 164 78', AO = UP + ' C168 46 204 34 236 46 C264 56 276 78 276 140';
  function valve(x, y, w, rot){ return G('translate(' + x + ' ' + y + ') rotate(' + rot + ')', S('M' + -w + ' -4 L-1.5 11 L' + (-w + 3) + ' 6 Z M' + w + ' -4 L1.5 11 L' + (w - 3) + ' 6 Z', 'e5p-paper', 1.8)); }
  function joined(c, tubes, shapes){ return tubes.map(function(t){ return e5pLine(t[0], K, (t[1] + 4.6) + (t[2] ? ';stroke-linecap:butt' : '')); }).join('') + shapes.map(function(p){ return e5pLine(p, K, 4.6); }).join('') + tubes.map(function(t){ return e5pLine(t[0], 'e5p-sline e5p-' + c + 's', t[1] + (t[2] ? ';stroke-linecap:butt' : '')); }).join('') + shapes.map(function(p){ return e5pShape(p, 'e5p-' + c); }).join(''); }
  s += T('M30 132 H110 M30 152 H110', 'reds', 11) + T('M30 98 H214', 'blues', 17) + joined('red', [['M192 46 V20', 8], ['M216 42 V16', 8], ['M240 48 V22', 8], [AO, 27]], []);
  s += S('M76 108 C64 116 58 178 69 194 C74 205 90 204 101 207 C122 241 168 264 212 274 C226 283 240 287 250 285 C292 274 316 218 310 168 C306 130 284 114 252 114 H190 L152 122 C138 106 100 100 76 108 Z', 'e5p-muscle');
  s += joined('red', [['M332 132 H270', 11], ['M332 152 H270', 11], [UP, 27, 1]], ['M232 132 C234 120 288 120 291 134 C294 148 291 160 286 170 H240 C231 160 230 144 232 132 Z', 'M195 174 C200 170 214 170 222 174 C226 180 234 178 238 168 H286 C288 202 272 234 250 254 C232 238 206 208 195 174 Z']);
  s += joined('blue', [['M92 24 V130', 24], ['M84 274 V180', 24], ['M166 170 C166 128 186 99 232 99', 29, 1], ['M250 98 H332', 17]], ['M230 84.5 C244 84.5 250 89.5 262 89.5 V106.5 C250 106.5 244 113.5 230 113.5 Z', 'M70 130 C74 114 130 110 140 128 C148 146 147 166 140 182 L108 197 C84 198 66 172 70 130 Z', 'M108 196 L140 180 C150 176 151 168 151.5 160 H180.5 C184 180 188 200 198 220 C206 240 212 252 216 264 C176 258 128 236 108 196 Z']);
  s += valve(125, 188, 21, -25) + valve(166, 152, 15, 180) + valve(262, 171, 25, 0) + valve(208, 170, 14, 180);
  s = e5pIn(0, s) + e5pIn(1, e5pLine('M92 50 V66 M86 60 L92 67 L98 60 M84 254 V238 M78 244 L84 237 L90 244 M304 98 H322 M316 92 L323 98 L316 104 M56 98 H40 M46 92 L39 98 L46 104 M272 68 L275 80 M268 75 L275 82 L280 73', 'e5p-flow'));
  [[92, 34], [106, 150], [147, 202], [172, 232], [168, 126], [262, 98], [324, 142], [262, 146], [262, 200], [247, 228], [208, 150], [216, 44]].forEach(function(q, i){
    s += e5pIn(2, e5pDot(q[0], q[1], 11, 'e5p-paper') + '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="11" class="' + K + '" style="stroke-width:1.8"/>' + e5pLab(q[0], q[1] + 5.5, f.n[i], {c:'e5p-onpus'}));
    var cx = i < 6 ? 8 : 184, y = 322 + (i % 6) * 21; s += e5pIn(3, csvRect(cx, y - 15, 26, 19, i < 6 ? 'e5p-blue' : 'e5p-red', 9) + e5pLab(cx + 13, y, f.n[i], {c:'e5p-onblood'}) + e5pLab(cx + 33, y, f.names[i], {a:'start', c:'csv-t'}));
  });
  s += e5pDot(22, 22, 7, 'e5p-blue') + e5pLab(14, 46, f.poor, {a:'start'}) + e5pDot(338, 22, 7, 'e5p-red') + e5pLab(346, 46, f.rich, {a:'end'});
  return {h:436, s:e5pIn(0, csvRect(4, 4, 352, 292, 'e5p-bg', 18)) + s};
};
CSV_DRAW['e5-fetal-position'] = function(f){
  function baby(c){
    return e5pShape('M2 12 C26 10 34 -16 20 -34 C10 -46 -10 -44 -14 -30 C-16 -20 -8 -12 -9 0 C-9 6 -6 10 2 12 Z', c) + e5pLine('M-2 -30 L-20 -14 L-13 -38', 'e5p-wline', 13) + e5pLine('M-2 -30 L-20 -14 L-13 -38', 'e5p-sline ' + c + 's', 9) +
      e5pDot(-5, 24, 18.5, 'e5p-white') + e5pDot(-5, 24, 16.5, c) + e5pLine('M8 0 L-13 -2 L-19 9', 'e5p-wline', 10) + e5pLine('M8 0 L-13 -2 L-19 9', 'e5p-sline ' + c + 's', 6.5) + e5pLine('M-17 22 Q-14 25 -11 22 M-15 33 L-11 32', 'e5p-wline', 2);
  }
  var out = e5pThree(f.cols, 128, [0, 1, 1], function(x, i, d){
    var U = 'M-9 58 V48 C-30 40 -47 18 -47 -8 C-47 -38 -28 -54 0 -54 C28 -54 47 -38 47 -8 C47 18 30 40 9 48 V58';
    return e5pIn(d, G('translate(' + (x + 56) + ' 94)', e5pShape(U + ' Z', 'e5p-white') + e5pLine(U, i ? 'e5p-hline' : 'e5p-line', 4))) + e5pIn(d + 1, G('translate(' + (x + [56, 56, 57][i]) + ' ' + [91, 91, 92][i] + ')' + ['', ' rotate(180)', ' rotate(84) scale(.84)'][i], baby(i ? 'e5p-amber' : 'e5p-teal')));
  });
  var y = out.h + 4, z = y + 101, s = e5pIn(4, csvRect(4, y, 352, 190, 'e5p-bg', 18));
  var hip = 'M-34 -76 C-60 -86 -92 -76 -90 -46 C-88 -24 -70 -20 -66 0 C-64 26 -74 44 -62 62 C-54 72 -40 66 -42 52 C-44 34 -52 20 -48 8 L-34 0 L-50 -8 C-54 -30 -36 -50 -34 -76 Z';
  s += e5pIn(4, G('translate(112 ' + z + ')', S(hip, 'e5p-bone') + G('scale(-1 1)', S(hip, 'e5p-bone')) + S('M0 0 C-26 0 -31 -22 -29 -40 C-27 -60 -12 -68 0 -68 C12 -68 27 -60 29 -40 C31 -22 26 0 0 0 Z', 'e5p-skin') + e5pLine('M0 -8 V-20 L-9 -30 M0 -20 L9 -30', K, 1.6)));
  s += e5pIn(5, '<path d="M66 ' + z + ' H203" class="e5p-ring"/>');
  s += e5pIn(5, e5pLine('M230 ' + (z - 80) + ' V' + (z + 80), 'e5p-line', 3));
  f.nums.forEach(function(n, i){ var ty = z + (i - 5) * 16; s += e5pIn(5, e5pLine('M224 ' + ty + ' H236', 'e5p-line', i === 5 ? 5 : 2) + e5pLab(220 - 1, ty + 5, n, {a:'end', c:i === 5 ? 'csv-th' : 'csv-t'})); });
  s += e5pIn(6, e5pLab(246, z - 74, f.st, {a:'start', fs:17, c:'csv-th'}) + e5pLab(246, z - 48, f.hi, {a:'start', c:'csv-t'}) + e5pLab(246, z + 1, f.mid, {a:'start'}) + e5pLab(246, z + 56, f.lo, {a:'start', c:'csv-t'}));
  return {h:y + 194, s:out.s + s};
};
CSV_DRAW['e5-breastfeeding'] = function(f){
  return e5pFoot(e5pTwo(f, 196, [0, 1], function(x, i, d){
    var p = i ? f.b : f.a, t = {c:i ? 'csv-tc' : 'csv-th'}, s = '', o = i ? 6 : 0, end = 171 - o;
    function lip(lx, ly, r, w){ return '<ellipse cx="' + lx + '" cy="' + ly + '" rx="' + w + '" ry="5" transform="rotate(' + r + ' ' + lx + ' ' + ly + ')" class="e5p-lip"/><ellipse cx="' + lx + '" cy="' + ly + '" rx="' + w + '" ry="5" transform="rotate(' + r + ' ' + lx + ' ' + ly + ')" class="' + K + '" style="stroke-width:2"/>'; }
    var FRONT = 'M' + end + ' 50 C146 56 116 74 103 94 C96 104 92 112 92 122 C92 134 97 144 106 154 C122 170 148 182 ' + end + ' 186';
    var breast = G('translate(' + o + ' 0)', e5pShape(FRONT + ' Z', 'e5p-skin2') + e5pShape('M112 82 C99 96 92 110 92 122 C92 132 95 139 100 147 C116 132 122 102 112 82 Z', 'e5p-brown') + e5pLine(FRONT, K) + S('M95 113 L' + (i ? 82 : 70) + ' 115 Q' + (i ? 77 : 63) + ' 122 ' + (i ? 82 : 70) + ' 129 L95 132 Z', 'e5p-brown', 2) + e5pShape('M93 114.5 H100 V130.5 H93 Z', 'e5p-brown'));
    var body = S('M8 206 V184 C14 164 40 162 52 174 C62 184 65 200 65 215 H24 C12 215 8 210 8 202 Z', 'e5p-csf');
    var hd = i ? 'M20 172 C0 158 -2 112 12 88 C26 64 58 62 70 82 C74 90 73 96 78 101 C84 104 84 109 79 110 C81 114 81 128 78 131 C83 140 78 154 62 160 C48 168 34 178 20 172 Z'
      : 'M20 172 C0 158 -2 112 12 86 C26 60 58 58 72 78 C76 84 77 88 83 92 C88 96 87 100 83 101 L92 104 C74 104 56 110 54 122 C56 138 74 148 98 148 C110 150 112 164 100 169 C86 173 68 164 56 168 C44 174 32 178 20 172 Z';
    var head = S(hd, 'e5p-skin') + e5pLine(i ? 'M46 100 Q52 105 58 100' : 'M48 92 Q54 97 60 92', K, 2.6) + e5pLine('M20 118 C12 114 10 130 20 132', K, 2.2) + e5pLine('M14 78 C22 66 36 60 48 63', 'e5p-sline e5p-browns', 6) + E(i ? 48 : 38, i ? 134 : 138, 9, 6, 'e5p-muscle');
    s += e5pIn(d, G('translate(' + x + ' 6)', body + head + (i ? '' : S('M104 102 C76 100 54 108 54 122 C54 138 78 148 104 150 Z', 'e5p-red', 2)) + breast + (i ? lip(83, 112, 20, 7) + lip(83, 131, -20, 7) : lip(96, 101, -38, 9) + lip(99, 151, 38, 9))));
    s += e5pIn(d + 1, lead(i ? 'M' + (x + 92) + ' 128 L' + (x + 88) + ' 60' : 'M' + (x + 98) + ' 103 L' + (x + 84) + ' 60') + e5pLab(x + (i ? 86 : 72), 54, p.labs[0], t) + lead(i ? 'M' + (x + 78) + ' 156 L' + (x + 104) + ' 204' : 'M' + (x + 96) + ' 166 L' + (x + 108) + ' 204') + e5pLab(x + 119, 219, p.labs[1], t));
    return s;
  }), f.foot);
};
CSV_DRAW['e5-skin-cancer'] = function(f){
  var s = '';
  f.rows.forEach(function(r, i){
    var y = 4 + i * 84, cy = y + 39, m;
    if (!i) m = S('M-22 -8 C-24 -24 0 -26 0 -26 C18 -28 34 -16 30 2 C28 20 14 26 0 20 C-8 18 -8 12 -14 10 C-20 6 -21 2 -22 -8 Z', 'e5p-brown', 1.4) + '<path d="M0 -34 V34" class="e5p-kline" style="stroke-dasharray:4 5"/>';
    if (i === 1) m = S('M-26 -2 C-30 -12 -20 -14 -16 -20 C-10 -27 -4 -16 2 -22 C10 -28 14 -20 16 -14 C20 -10 30 -14 30 -4 C30 2 20 0 22 8 C26 16 16 22 10 17 C6 14 4 26 -4 24 C-12 22 -8 14 -16 16 C-26 18 -20 6 -26 -2 Z', 'e5p-brown', 1.4);
    if (i === 2) m = S('M-28 0 C-28 -16 -14 -25 2 -24 C18 -24 28 -14 28 0 C28 14 16 24 0 24 C-16 24 -28 14 -28 0 Z', 'e5p-skin2', 1.4) + e5pShape('M-26 2 C-26 -14 -10 -22 0 -21 C4 -12 -8 -6 -6 4 C-6 14 -14 18 -18 14 C-24 10 -26 6 -26 2 Z', 'e5p-dark') + e5pShape('M4 -4 C12 -14 24 -10 25 0 C25 10 14 12 8 8 C2 6 0 2 4 -4 Z', 'e5p-brown') + e5pShape('M-4 12 C4 8 12 14 10 19 C4 24 -8 22 -4 12 Z', 'e5p-red');
    if (i === 3) m = G('translate(-24 8)', S('M-25 0 C-26 -14 -12 -22 2 -21 C16 -20 25 -10 24 2 C22 14 12 21 -2 20 C-16 20 -24 12 -25 0 Z', 'e5p-brown', 1.4)) + e5pLine('M-49 -26 V-16 M0 -26 V-16 M-49 -21 H0', K, 2) + G('translate(29 14)', S('M-11 -8 H11 V-44 H-11 Z', 'e5p-gold', 1.6) + S('M-13 -22 H13 V-8 H-13 Z', 'e5p-csf', 1.6) + S('M-11 -8 H11 V10 Q0 16 -11 10 Z', 'e5p-muscle', 1.6));
    if (i === 4) m = S('M-46 2 a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0 Z', 'e5p-brown', 1.4) + e5pLine('M-22 2 H-4 M-10 -4 L-3 2 L-10 8', K, 3) + S('M4 0 C4 -16 18 -24 30 -20 C44 -20 48 -8 46 4 C46 18 34 24 24 20 C12 22 4 14 4 0 Z', 'e5p-dark', 1.4) + e5pShape('M14 -4 C18 -14 32 -12 30 -2 C30 6 16 8 14 -4 Z', 'e5p-brown');
    s += e5pIn(i, csvRect(4, y, 352, 78, 'e5p-hotbg', 16) + csvRect(12, y + 7, 116, 64, 'e5p-skin', 12)) + e5pIn(i + 1, '<svg class="e5p-clip" x="12" y="' + (y + 7) + '" width="116" height="64" viewBox="-58 -32 116 64">' + m + '</svg>');
    var l = r.cap.split('\n'), ty = l.length > 1 ? y + 26 : y + 35;
    s += e5pIn(i + 1, csvText(153, y + 50, r.l, {fs:34, a:'middle', c:'csv-tc'}) + csvText(178, ty, r.t, {fs:16.5, c:'csv-tb'}) + csvText(178, ty + 19, l, {fs:15, c:'csv-t', lh:18}));
  });
  return {h:422, s:s};
};
CSV_DRAW['e5-skin-parasites'] = function(f){
  var s = '', H = 134;
  function row(i, p, art){ var y = 4 + i * (H + 8), c = p.cap.split('\n'); s += e5pIn(i * 2, csvRect(4, y, 352, H, 'e5p-hotbg', 18)) + '<clipPath class="e5p-clip" id="e5sp' + i + '"><rect x="4" y="' + y + '" width="352" height="' + H + '" rx="18" class="e5p-bg"/></clipPath><g clip-path="url(#e5sp' + i + ')">' + G('translate(0 ' + y + ')', art) + '</g>' + csvText(350 - 8, y + 24, p.t, {fs:17, a:'end', c:'csv-tc'}) + csvText(342, y + 44, c, {fs:15, a:'end', c:'csv-t', lh:18}); }
  function skin(d1, y0){ return e5pShape('M4 ' + y0 + ' ' + d1 + ' V' + H + ' H4 Z', 'e5p-skin') + e5pLine('M4 ' + y0 + ' ' + d1, K); }
  var legs = [[-16, 2, -44, -14, -52, 2], [-18, 10, -46, 4, -52, 20], [-14, 18, -36, 18, -40, 30], [-9, 24, -24, 28, -26, 36]].map(function(q){ return 'M' + q[0] + ' ' + q[1] + ' L' + q[2] + ' ' + q[3] + ' L' + q[4] + ' ' + q[5]; }).join(' ');
  row(0, f.a, skin('C60 88 100 92 130 92 C200 92 280 86 356 92', 90) + G('translate(112 54)', e5pLine(legs, 'e5p-line', 4) + G('scale(-1 1)', e5pLine(legs, 'e5p-line', 4)) + S('M-4 32 H4 V56 L0 60 L-4 56 Z', 'e5p-dark', 1.6) + S('M-9 24 H9 L6 36 H-6 Z', 'e5p-dark', 1.6) + S('M0 -44 C22 -44 30 -20 26 2 C22 20 10 28 0 28 C-10 28 -22 20 -26 2 C-30 -20 -22 -44 0 -44 Z', 'e5p-brown') + S('M-14 6 C-10 0 10 0 14 6 C12 18 6 26 0 26 C-6 26 -12 18 -14 6 Z', 'e5p-dark', 1.6)) +
    e5pIn(1, lead('M116 109 H196') + e5pLab(202, 114, f.a.l1, {a:'start', c:'e5p-onpus'})));
  var tun = 'M46 54 C66 84 90 88 118 86 C150 84 180 86 214 84';
  row(1, f.b, G('translate(0 9)', e5pShape('M4 64 H356 V125 H4 Z', 'e5p-skin2') + e5pShape('M4 64 C60 62 120 66 180 64 C240 62 300 66 356 64 V104 C300 100 240 107 180 103 C120 100 60 107 4 103 Z', 'e5p-skin') + e5pLine('M4 64 C20 63 34 63 44 64 M62 64 C120 66 150 65 180 64 C240 62 300 66 356 64 M4 103 C60 107 120 100 180 103 C240 107 300 100 356 104', K, 2) + e5pLine(tun, K, '21;stroke-linecap:butt') + e5pLine('M200 84 H214', K, 21) + e5pLine(tun, 'e5p-sline e5p-bones', '17;stroke-linecap:butt') + e5pLine('M200 84 H214', 'e5p-sline e5p-bones', 17) +
    csvRect(34, 40, 40, 23, 'e5p-hotbg', 0) +
    [96, 118, 140, 162].map(function(x){ return E(x, 86, 6, 4.5, 'e5p-paper') + '<ellipse cx="' + x + '" cy="86" rx="6" ry="4.5" class="' + K + '" style="stroke-width:1.5"/>'; }).join('') + G('translate(206 84)', e5pLine('M-6 -7 L-9 -13 M4 -8 L6 -14 M-6 7 L-9 13 M4 8 L6 14 M10 -5 L16 -9 M10 5 L16 9 M12 -2 L18 -3 M12 2 L18 3', K, 1.8) + S('M-13 0 C-13 -10 11 -11 13 0 C11 11 -13 10 -13 0 Z', 'e5p-brown', 1.6))) +
    e5pIn(3, lead('M72 88 L62 44') + e5pLab(56, 36, f.b.l1) + lead('M118 94 L130 44') + e5pLab(134, 36, f.b.l2) + lead('M206 92 L200 44') + e5pLab(198, 36, f.b.l3)));
  var hairs = ['M40 104 C44 70 36 36 46 3', 'M84 100 C92 66 86 36 98 3', 'M132 100 C138 70 134 36 148 3'];
  row(2, f.c, skin('C60 96 120 98 180 100 C240 102 300 100 356 104', 104) + e5pLine(hairs.join(' '), 'e5p-line', 5.5) + e5pLine(hairs.join(' '), 'e5p-sline e5p-browns', 2.6) +
    [[47, 76, 14], [94, 72, 18], [82, 82, -10], [141, 78, 16]].map(function(q){ return G('translate(' + q[0] + ' ' + q[1] + ') rotate(' + q[2] + ')', S('M0 -10 C6 -8 6 8 0 11 C-6 8 -6 -8 0 -10 Z', 'e5p-paper', 1.8)); }).join('') +
    G('translate(140 34) rotate(8)', e5pLine('M-5 -8 L-14 -12 L-17 -6 M-6 -3 L-16 -2 L-17 5 M5 -8 L14 -12 L17 -6 M6 -3 L16 -2 L17 5 M-5 2 L-14 7 L-13 13 M5 2 L14 7 L13 13 M-3 -17 L-7 -22 M3 -17 L7 -22', 'e5p-line', 2.2) + S('M0 -19 C5 -19 5 -12 5 -11 C9 -8 9 0 8 6 C8 16 4 21 0 21 C-4 21 -8 16 -8 6 C-9 0 -9 -8 -5 -11 C-5 -12 -5 -19 0 -19 Z', 'e5p-skin2', 1.8)) +
    e5pIn(5, lead('M147 78 L216 80') + e5pLab(222, 77, f.c.l1, {a:'start'}) + lead('M150 32 L175 23') + e5pLab(180, 27, f.c.l2, {a:'start'}) + e5pLab(180, 125, f.c.l3, {c:'e5p-onpus'})));
  return {h:4 + 3 * H + 16 + 4, s:s};
};
CSV_DRAW['e5-cleft-lip-palate'] = function(f){
  var s = head(90, 18, f.a) + head(270, 18, f.b, 1);
  [0, 1].forEach(function(i){
    var x = i ? 184 : 4, d = i * 3, cx = x + 86, bg = i ? 'e5p-hotbg' : 'e5p-bg', t = {c:i ? 'csv-tc' : 'csv-th'};
    s += e5pIn(d, csvRect(x, 28, 172, 166, bg, 18) + csvRect(x, 202, 172, 162, bg, 18));
    var lipUp = i ? S('M-27 24 C-20 15 -10 11 -4 12 C0 12 3 13 4 15 C5 19 4 23 3 26 C-6 25 -18 25 -27 24 Z', 'e5p-lip', 1.8) + S('M27 24 C24 18 20 14 17 14 C14 17 14 22 15 26 C20 25 24 25 27 24 Z', 'e5p-lip', 1.8) : S('M-27 24 C-20 15 -10 11 -5 12 C-2 12 -1 14 0 14 C1 14 2 12 5 12 C10 11 20 15 27 24 C14 27 -14 27 -27 24 Z', 'e5p-lip', 1.8);
    s += e5pIn(d + 1, G('translate(' + cx + ' 100)', S('M-62 -8 C-72 -10 -74 10 -62 12 Z M62 -8 C72 -10 74 10 62 12 Z', 'e5p-skin') + S('M0 -66 C40 -66 62 -38 63 -4 C64 34 38 62 0 62 C-38 62 -64 34 -63 -4 C-62 -38 -40 -66 0 -66 Z', 'e5p-skin') + e5pLine('M-10 -60 C-6 -70 8 -72 10 -60 C12 -52 2 -50 0 -56', 'e5p-sline e5p-browns', 4) +
      E(-42, 14, 10, 7, 'e5p-muscle') + E(42, 14, 10, 7, 'e5p-muscle') + e5pLine('M-38 -14 Q-28 -4 -18 -14 M18 -14 Q28 -4 38 -14', K, 3) +
      (i ? S('M3 26 C5 20 5 15 4 11 C4 4 7 0 10 -2 C14 2 17 8 17 14 C14 18 14 22 15 26 Z', 'e5p-brown', 1.8) + e5pLine('M-7 -2 C-13 -2 -13 6 -6 5 C-4 7 0 7 2 5 M15 -1 C21 0 20 7 16 7', K, 2.2) : e5pLine('M-7 -2 C-13 -2 -13 6 -6 5 C-3 8 3 8 6 5 C13 6 13 -2 7 -2', K, 2.2)) + lipUp + S('M-27 24 C-14 28 14 28 27 24 C20 36 10 40 0 40 C-10 40 -20 36 -27 24 Z', 'e5p-lip', 1.8)));
    s += e5pIn(d + 2, e5pLab(cx, 184, f.lip[i], t));
    s += e5pIn(d + 1, G('translate(' + cx + ' 272) scale(.95)', S('M0 -66 C40 -66 56 -30 58 22 C58 48 50 62 0 62 C-50 62 -58 48 -58 22 C-56 -30 -40 -66 0 -66 Z', 'e5p-muscle') +
      S(i ? 'M0 -56 C34 -56 48 -26 48 28 C38 36 26 38 20 40 C20 50 12 50 11 42 H-11 C-12 50 -20 50 -20 40 C-26 38 -38 36 -48 28 C-48 -26 -34 -56 0 -56 Z' : 'M0 -56 C34 -56 48 -26 48 28 C34 36 14 36 7 40 C7 53 -7 53 -7 40 C-14 36 -34 36 -48 28 C-48 -26 -34 -56 0 -56 Z', 'e5p-pink') + e5pLine('M-22 -26 C-16 -30 -12 -30 -9 -28 M22 -26 C16 -30 12 -30 9 -28 M-26 -12 C-20 -17 -16 -17 -12 -15 M26 -12 C20 -17 16 -17 12 -15', K, 1.5) +
      (i ? S('M0 -34 C8 -26 11 -4 12 14 C12 26 12 34 11 42 H-11 C-12 34 -12 26 -12 14 C-11 -4 -8 -26 0 -34 Z', 'e5p-brown', 2) : e5pLine('M0 -40 V34', K, 1.5))));
    s += e5pIn(d + 2, e5pLab(cx, 354, f.pal[i], t));
  });
  return e5pFoot({h:366, s:s}, f.foot);
};
CSV_DRAW['e5-spina-bifida'] = function(f){
  var s = '';
  [f.a, f.b].forEach(function(p, i){
    var y = i ? 206 : 0, H = i ? 196 : 164, by = y + (i ? 156 : 120), d = i * 4, cx = 180, w = '';
    s += head(180, y + 18, p.t, i) + e5pIn(d, csvRect(4, y + 28, 352, H, i ? 'e5p-hotbg' : 'e5p-bg', 18)) + '<clipPath class="e5p-clip" id="e5sb' + i + '"><rect x="4" y="' + (y + 28) + '" width="352" height="' + H + '" rx="18" class="e5p-bg"/></clipPath>';
    if (!i) w = e5pShape('M-176 -62 C-120 -70 -60 -74 0 -74 C60 -74 120 -70 176 -62 V72 H-176 Z', 'e5p-skin') + e5pLine('M-176 -62 C-120 -70 -60 -74 0 -74 C60 -74 120 -70 176 -62', K) + e5pShape('M-176 -50 C-120 -58 -60 -62 0 -62 C60 -62 120 -58 176 -50 V72 H-176 Z', 'e5p-muscle');
    else w = e5pShape('M-176 -40 C-130 -50 -60 -54 0 -54 C60 -54 130 -50 176 -40 V68 H-176 Z', 'e5p-skin') + e5pLine('M-176 -40 C-130 -50 -60 -54 0 -54 C60 -54 130 -50 176 -40', K) + e5pShape('M-176 -28 C-130 -38 -60 -42 0 -42 C60 -42 130 -38 176 -28 V68 H-176 Z', 'e5p-muscle');
    var body = S('M-36 18 C-40 2 40 2 36 18 C44 40 34 62 0 62 C-34 62 -44 40 -36 18 Z', 'e5p-bone');
    if (!i) w += S('M-30 16 C-34 -4 -30 -20 -12 -30 L-6 -52 H6 L12 -30 C30 -20 34 -4 30 16 L64 4 L68 14 L34 26 H-34 L-68 14 L-64 4 Z', 'e5p-bone') + body + S('M-20 -4 C-20 -16 -10 -22 0 -22 C10 -22 20 -16 20 -4 C20 6 12 10 0 10 C-12 10 -20 6 -20 -4 Z', 'e5p-csf') + S('M-11 -5 C-11 -12 -4 -14 0 -12 C4 -14 11 -12 11 -5 C11 2 4 4 0 3 C-4 4 -11 2 -11 -5 Z', 'e5p-gold', 1.8);
    else w += S('M-28 18 C-32 4 -34 -8 -46 -22 L-56 -16 C-50 -4 -48 4 -48 8 L-76 4 L-78 14 L-34 28 Z', 'e5p-bone') + S('M28 18 C32 4 34 -8 46 -22 L56 -16 C50 -4 48 4 48 8 L76 4 L78 14 L34 28 Z', 'e5p-bone') + body +
      S('M-22 8 C-24 -10 -30 -22 -40 -36 C-62 -58 -60 -110 0 -112 C60 -110 62 -58 40 -36 C30 -22 24 -10 22 8 C10 14 -10 14 -22 8 Z', 'e5p-csf') + e5pLine('M-10 -66 C-16 -46 -14 -20 -14 2 M10 -66 C16 -46 14 -20 14 2 M-4 -62 C-6 -40 -5 -20 -5 6 M4 -62 C6 -40 5 -20 5 6', K, 4) + e5pLine('M-10 -66 C-16 -46 -14 -20 -14 2 M10 -66 C16 -46 14 -20 14 2 M-4 -62 C-6 -40 -5 -20 -5 6 M4 -62 C6 -40 5 -20 5 6', 'e5p-sline e5p-golds', 2) + S('M-17 -74 C-17 -84 -6 -86 0 -84 C6 -86 17 -84 17 -74 C17 -64 6 -62 0 -63 C-6 -62 -17 -64 -17 -74 Z', 'e5p-gold', 1.8);
    s += '<g clip-path="url(#e5sb' + i + ')">' + e5pIn(d, G('translate(' + cx + ' ' + by + ')', w)) + '</g>';
    s += e5pIn(d + 2, i ? lead('M134 ' + (y + 74) + ' H110') + e5pLab(104, y + 71, p.sac, {a:'end', c:'csv-tc'}) + lead('M194 ' + (y + 82) + ' H246') + e5pLab(252, y + 79, p.cord, {a:'start'}) + lead('M130 ' + (y + 146) + ' L90 ' + (y + 160)) + e5pLab(84, y + 158, p.arch, {a:'end', c:'e5p-onpus'}) + lead('M206 ' + (y + 196) + ' H262') + e5pLab(268, y + 191, p.body, {a:'start', c:'e5p-onpus'})
      : lead('M189 ' + (y + 89) + ' L262 ' + (y + 84)) + e5pLab(268, y + 84, p.arch, {a:'start', c:'e5p-onpus'}) + lead('M172 ' + (y + 115) + ' L92 ' + (y + 100)) + e5pLab(86, y + 98, p.cord, {a:'end', c:'e5p-onpus'}) + lead('M206 ' + (y + 164) + ' H262') + e5pLab(268, y + 159, p.body, {a:'start', c:'e5p-onpus'}) + lead('M66 ' + (y + 42) + ' L82 ' + (y + 53)) + e5pLab(42, y + 46, p.skin));
  });
  return {h:436, s:s};
};
CSV_DRAW['e5-kawasaki'] = function(f){
  var s = '', art = [
    e5pPart('thermo', -26, 2, 1.15, {c:'e5p-red'}) + G('translate(20 2)', csvRect(-24, -26, 50, 54, 'e5p-white', 5) + csvRect(-24, -26, 50, 14, 'e5p-deep', 4) + '<rect x="-24" y="-26" width="50" height="54" rx="5" class="e5p-line" style="stroke-width:2.4"/>' + [[-14, 0], [1, 0], [16, 0], [-14, 16], [1, 16]].map(function(q){ return e5pLine('M' + (q[0] - 4) + ' ' + (q[1] - 4) + ' l8 8 m0 -8 l-8 8', 'e5p-sline e5p-reds', 2.6); }).join('')),
    [-25, 25].map(function(x){ return G('translate(' + x + ' 0)', S('M-21 0 C-12 -16 12 -16 21 0 C12 15 -12 15 -21 0 Z', 'e5p-muscle') + e5pLine('M-17 0 L-10 -3 M-16 2 L-10 4 M17 0 L10 -3 M16 2 L10 4 M-13 -5 L-8 -6 M13 -5 L8 -6 M-12 6 L-8 7 M12 6 L8 7', 'e5p-sline e5p-reds', 1.8) + e5pDot(0, 0, 9, 'e5p-brown') + e5pDot(0, 0, 4.4, 'e5p-dark') + e5pDot(3, -3, 1.8, 'e5p-paper')); }).join(''),
    S('M-38 -8 C-28 -26 -12 -32 0 -26 C12 -32 28 -26 38 -8 C30 14 18 24 0 24 C-18 24 -30 14 -38 -8 Z', 'e5p-red') + S('M-28 -8 C-18 -16 18 -16 28 -8 C22 8 12 14 0 14 C-12 14 -22 8 -28 -8 Z', 'e5p-dark', 1.6) + S('M-18 -2 C-18 -10 18 -10 18 -2 V20 C18 40 -18 40 -18 20 Z', 'e5p-muscle') + [[-10, 2], [0, 0], [10, 2], [-12, 11], [-4, 9], [5, 10], [13, 12], [-9, 20], [0, 18], [9, 21], [-5, 28], [5, 29]].map(function(q){ return e5pDot(q[0], q[1], 2.4, 'e5p-red'); }).join('') + e5pLine('M-24 -20 L-21 -14 M-9 -28 L-8 -20 M14 -27 L12 -19 M27 -17 L23 -13', K, 2),
    S('M-12 -34 V-27 C-20 -23 -34 -22 -38 -12 L-42 10 L-30 12 L-25 -2 C-24 10 -26 24 -26 36 H26 C26 24 24 10 25 -2 L30 12 L42 10 L38 -12 C34 -22 20 -23 12 -27 V-34 Z', 'e5p-skin') + [[-12, -14, 4], [2, -18, 3], [14, -12, 4.5], [-4, -4, 5], [10, 2, 3.5], [-15, 6, 4], [0, 12, 4], [16, 16, 4.5], [-10, 22, 5], [6, 26, 3.6], [-33, 0, 3], [33, -2, 3]].map(function(q){ return e5pDot(q[0], q[1], q[2], 'e5p-red'); }).join(''),
    G('translate(-20 0) scale(.88)', hand()) + G('translate(28 3)', foot()),
    S('M-22 36 V18 H22 V36 C10 40 -10 40 -22 36 Z', 'e5p-skin') + S('M-20 20 C-34 14 -34 -12 -26 -24 C-14 -38 14 -38 26 -24 C34 -12 34 14 20 20 C8 26 -8 26 -20 20 Z', 'e5p-skin') + S('M-30 -4 C-34 -44 34 -44 30 -4 C22 -8 20 -18 16 -20 C4 -14 -12 -14 -18 -20 C-20 -14 -24 -6 -30 -4 Z', 'e5p-brown') + e5pLine('M-5 9 Q0 12 5 9', K, 2.4) + e5pLine('M-15 -4 Q-11 0 -7 -4 M7 -4 Q11 0 15 -4', K, 2.4) + S('M18 21 C26 15 34 21 32 28 C30 35 22 35 18 32 Z', 'e5p-muscle', 2.4) + e5pLine('M-22 36 C-30 38 -38 39 -42 43 M22 36 C30 38 38 39 42 43', 'e5p-line', 2.4)
  ];
  function hand(){ var g = 'M-13 4 V-18 M-4 2 V-28 M5 2 V-26 M14 6 V-18 M-14 14 L-25 0', c = 'e5p-sline e5p-muscles'; return e5pLine(g, K, 13.5) + S('M-19 0 C-10 -6 12 -6 19 0 V16 C18 26 12 30 11 36 H-10 C-12 28 -19 24 -19 14 Z', 'e5p-muscle') + e5pLine(g, c, 9.5) + e5pShape('M-16 0 H16 V14 C12 24 -12 24 -16 14 Z', 'e5p-muscle') + E(0, 12, 11, 9, 'e5p-red') + [[-13, -17], [-4, -27], [5, -25], [14, -17]].map(function(q){ return e5pDot(q[0], q[1], 3.2, 'e5p-red'); }).join(''); }
  function foot(){ return S('M-8 34 C-15 24 -8 14 -13 0 C-18 -14 -8 -22 4 -22 C16 -20 19 -8 16 6 C13 18 12 26 8 34 C4 39 -4 39 -8 34 Z', 'e5p-muscle') + [[-10, -26, 6], [1, -29, 4.2], [9, -26, 3.7], [15, -21, 3.3], [19, -14, 3]].map(function(q){ return e5pDot(q[0], q[1], q[2], 'e5p-muscle') + '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + q[2] + '" class="' + K + '" style="stroke-width:2"/>'; }).join('') + E(2, -8, 10, 7, 'e5p-red') + E(0, 28, 5.5, 5, 'e5p-red'); }
  f.cells.forEach(function(t, i){
    var x = 4 + (i % 3) * 120, y = i < 3 ? 4 : 164;
    s += e5pIn(i, csvRect(x, y, 112, 92, 'e5p-hotbg', 16)) + e5pIn(i + 1, G('translate(' + (x + 56) + ' ' + (y + 46) + ')', art[i])) + csvText(x + 56, y + 110, t.split('\n'), {fs:15, a:'middle', c:'csv-tb', lh:18});
  });
  return e5pFoot({h:296, s:s}, f.foot, 1);
};
CSV_DRAW['e5-safe-handling'] = function(f){
  var s = '', sk = 'skins', sk2 = 'skin2s';
  function limb(d, c, w){ return T(d, c, w); }
  s += e5pLine('M14 292 H346', 'e5p-mline', 3);
  s += csvRect(334, 244, 8, 38, 'e5p-deep', 1) + e5pDot(338, 284, 7, 'e5p-deep') + S('M262 220 H346 Q350 220 350 226 V238 H262 Q256 238 256 229 Q256 220 262 220 Z', 'e5p-paper') + csvRect(258, 238, 92, 9, 'e5p-deep', 2);
  s = e5pIn(0, s) + e5pIn(2, limb('M146 112 L174 146 L214 142', sk, 11));
  var c = limb('M236 184 L212 226 L226 270', 'csfs', 24) + S('M216 268 H238 V286 H204 C196 286 198 276 206 275 Z', 'e5p-gold') + e5pLine('M202 282 H234', 'e5p-kline', 1.6) + [206, 214, 222, 230].map(function(x){ return e5pDot(x, 288, 2, 'e5p-dark'); }).join('') +
    limb('M212 90 L214 104', sk2, 15) + S('M198 106 C206 96 226 96 234 106 C246 128 254 158 254 184 C250 196 226 198 218 188 C212 162 202 134 198 106 Z', 'e5p-csf') + e5pDot(208, 74, 20.5, 'e5p-skin2') + '<circle cx="208" cy="74" r="20.5" class="' + K + '"/>' + S('M194 58 C204 46 232 50 230 76 C230 84 226 90 222 90 C222 78 216 74 214 64 C206 66 198 64 194 58 Z', 'e5p-muted', 2) + e5pLine('M195 74 L198 74 M193 84 Q197 87 201 85', K, 2.2);
  s += e5pIn(1, c + S('M205 144 L246 136 L250 150 L209 159 Z', 'e5p-gold') + limb('M224 112 L256 160 L268 212', sk2, 11) + limb('M224 112 L239 134', 'csfs', 15));
  var n = limb('M96 192 L98 238 L60 280', 'teals', 22) + limb('M96 192 L140 232 L122 280', 'teals', 24) + S('M48 280 H72 V292 H42 C40 284 44 281 48 280 Z', 'e5p-paper') + S('M110 280 H134 C146 281 150 286 149 292 H110 Z', 'e5p-paper') +
    limb('M130 88 L126 104', sk, 15) + S('M108 108 C116 98 136 98 142 108 C144 134 134 166 122 198 C114 206 88 204 84 194 C86 164 96 132 108 108 Z', 'e5p-teal') + e5pDot(134, 72, 20.5, 'e5p-skin') + '<circle cx="134" cy="72" r="20.5" class="' + K + '"/>' + S('M148 56 C138 44 110 48 112 74 C104 72 98 80 104 88 C110 92 116 88 117 84 C122 82 126 74 126 64 C134 66 144 62 148 56 Z', 'e5p-dark', 2) + e5pLine('M145 72 L148 72 M143 83 Q147 86 150 82', K, 2.2);
  var arm = limb('M140 114 L163 162 L220 156', sk, 11) + limb('M140 114 L152 142', 'teals', 16) + G('translate(12 -2)', S('M200 164 C202 156 208 150 212 148 L217 146 C222 146 222 151 218 153 L222 154 C226 158 220 168 210 168 Z', 'e5p-skin', 2));
  s += e5pIn(2, G('translate(14 0)', n) + arm);
  s += e5pIn(3, e5pDot(304, 76, 47, 'e5p-csf') + G('translate(304 76)', e5pLine('M-6 32 L-4 22', K, 26) + e5pLine('M-6 31 L-4 22', 'e5p-sline e5p-skins', 22) + e5pLine('M-13 12 V-20 M-3 12 V-23 M7 12 V-22 M17 12 V-17', K, 13) + e5pLine('M-13 12 V-20 M-3 12 V-23 M7 12 V-22 M17 12 V-17', 'e5p-sline e5p-skins', 9) + S('M-45 -13 H45 V6 H-45 Z', 'e5p-gold') + e5pLine('M-44 -8 H44 M-44 1 H44', 'e5p-kline', 1.2) + S('M-19 10 H22 C24 26 14 34 2 34 C-12 34 -20 26 -19 10 Z', 'e5p-skin') + e5pLine('M-18 16 L-28 4', K, 13) + e5pLine('M-16 18 L-28 4', 'e5p-sline e5p-skins', 9)) + '<circle cx="304" cy="76" r="47" class="e5p-line"/>');
  s += e5pIn(4, e5pLab(304, 142, f.grip) + lead('M108 142 L68 132') + e5pLab(40, 126, f.back) + lead('M106 236 L60 228') + e5pLab(34, 222, f.knees) + lead('M207 147 L170 44') + e5pLab(172, 22, f.belt) + lead('M238 279 L260 274') + e5pLab(296, 268, f.socks));
  return e5pFoot({h:306, s:e5pIn(0, csvRect(4, 4, 352, 298, 'e5p-bg', 18)) + s}, f.foot);
};
})();

"use strict";
function ddpAt(x, y, s, d, tf){ return e5pIn(d, s, 'translate(' + x + ' ' + y + ')' + (tf || '')); }
function ddpFoot(out, t){ var l = e5pFit(t, 326, 15), y = out.h + 8; return {h:y + l.length * 19 + 20, s:out.s + e5pIn(9, csvRect(4, y, 352, l.length * 19 + 16, 'ddp-footbg', 12) + csvText(180, y + 23, l, {fs:15, a:'middle', c:'csv-tb', lh:19}))}; }
function ddpLead(d){ return e5pLine(d, 'e5p-lead'); }
function ddpBadge(x, y, t, r){ return e5pDot(x, y, r || 11, 'ddp-badge') + csvText(x, y + 5.4, t, {fs:15, a:'middle', c:'csv-tw'}); }
function ddpPart(name, s){ return '<g data-part="' + name + '">' + s + '</g>'; }
function ddpPoint(x, y, t, lx, ly, tx, ty, part, o){ return '<path d="M' + lx + ' ' + ly + ' L' + tx + ' ' + ty + '" class="e5p-lead" data-to="' + part + '"/>' + e5pLab(x, y, t, o); }
function ddpPaper(w, h){ var a = '', b = '', k; for (k = 0; k <= w / 4; k++) if (k % 5) a += 'M' + k * 4 + ' 0V' + h; for (k = 0; k <= h / 4; k++) if (k % 5) a += 'M0 ' + k * 4 + 'H' + w; for (k = 0; k <= w / 20; k++) b += 'M' + k * 20 + ' 0V' + h; for (k = 0; k <= h / 20; k++) b += 'M0 ' + k * 20 + 'H' + w; return csvRect(0, 0, w, h, 'e5p-white', 0) + e5pLine(a, 'ddp-grid', .5) + '<path d="' + b + '" class="ddp-grid big" data-box="20"/>'; }
function ddpStrip(x, top, w, h, path, o){ o = o || {}; return '<svg class="ddp-strip" x="' + x + '" y="' + top + '" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '"' + (o.name != null ? ' data-strip="' + o.name + '"' : '') + '>' + ddpPaper(w, h) + '<path d="' + path + '" class="ddp-trace" style="stroke-width:2.2"' + (o.rate ? ' data-rate="' + o.rate + '"' : '') + '/>' + (o.over || '') + '</svg>'; }
function ddpEcg(w, o){
  var b = o.b, q = o.q || 8, pr = o.pr || 16, st = o.st || 0, R = o.r || 33, T = o.t == null ? 9 : o.t, tw = o.tw || 18, P = o.p == null ? 5 : o.p, x = o.r0 - 2 * o.rr, d = 'M' + (x - 40) + ' ' + b;
  function n(v){ return Math.round(v * 10) / 10; }
  for (; x < w + 2 * o.rr; x += o.rr) { var a = x - q * .55, z = a + q, t0 = z + (o.seg == null ? 8 : o.seg);
    if (P) d += ' L' + n(a - pr) + ' ' + b + ' Q' + n(a - pr + 5) + ' ' + n(b - P * 2) + ' ' + n(a - pr + 10) + ' ' + b;
    d += ' L' + n(a) + ' ' + b + ' L' + n(a + q * .22) + ' ' + n(b + 3) + ' L' + n(x) + ' ' + n(b - R) + ' L' + n(x + q * .28) + ' ' + n(b + (st > 0 ? -st : 6)) + ' L' + n(z) + ' ' + n(b - st) + ' L' + n(t0) + ' ' + n(b - st);
    if (o.tent) d += ' C' + n(t0 + tw * .3) + ' ' + n(b - T * .1) + ' ' + n(t0 + tw * .46) + ' ' + n(b - T * .7) + ' ' + n(t0 + tw * .55) + ' ' + n(b - T * 1.3) + ' C' + n(t0 + tw * .64) + ' ' + n(b - T * .7) + ' ' + n(t0 + tw * .8) + ' ' + n(b - T * .1) + ' ' + n(t0 + tw) + ' ' + b;
    else d += ' C' + n(t0 + tw * .35) + ' ' + n(b - st - T * .2) + ' ' + n(t0 + tw * .35) + ' ' + n(b - st - T * 1.3) + ' ' + n(t0 + tw * .55) + ' ' + n(b - st - T * 1.3) + ' C' + n(t0 + tw * .75) + ' ' + n(b - st - T * 1.3) + ' ' + n(t0 + tw * .8) + ' ' + b + ' ' + n(t0 + tw) + ' ' + b;
    if (o.u) d += ' Q' + n(t0 + tw + 6) + ' ' + n(b - o.u * 2) + ' ' + n(t0 + tw + 12) + ' ' + b; }
  return d + ' H' + n(x + 200);
}
function ddpCount(x, top, from, to, t){ return ddpLead('M' + (x + from) + ' ' + (top - 1) + ' V' + (top - 8) + ' H' + (x + to) + ' V' + (top - 1)) + csvText(x + to + 7, top - 5, t, {fs:15, c:'csv-tb'}); }
(function(){
  var at = ddpAt, foot = ddpFoot, lead = ddpLead, badge = ddpBadge;
  CSV_DRAW['dd-patho-3'] = function(f){
    var BODY = 'M-7 34 V44 C-9 52 -40 50 -42 66 L-36 112 C-32 128 -34 140 -36 152 L-30 200 L-27 240 C-30 248 -28 250 -22 250 H-12 C-8 250 -9 244 -10 238 L-8 200 L0 164 L8 200 L10 238 C9 244 8 250 12 250 H22 C28 250 30 248 27 240 L30 200 L36 152 C34 140 32 128 36 112 L42 66 C40 50 9 52 7 44 V34 Z';
    var out = e5pTwo({a:f.a, b:f.b}, 244, [1, 1], function(x, i, d){
      var s = '', lung = i ? 'ddp-mint' : 'ddp-coralsoft';
      s += e5pDot(0, 20, 16, 'ddp-body') + e5pShape(BODY, 'ddp-body');
      s += e5pShape('M-7 60 C-22 56 -32 76 -31 104 C-24 108 -14 106 -9 100 Z', lung) + e5pShape('M7 60 C22 56 32 76 31 104 C24 108 20 104 17 92 L9 84 Z', lung);
      s += e5pShape('M-29 112 C-18 106 0 108 13 113 C6 122 -10 126 -26 130 C-31 126 -31 118 -29 112 Z', i ? 'ddp-coralsoft' : 'ddp-mint');
      if (i) s += e5pLine('M-4 92 V150 C-4 164 -18 172 -19 196 L-19 238 M-4 150 C-3 164 18 172 19 196 L19 238 M-4 80 V58 C-4 50 -5 44 -5 36 M-4 62 C0 54 5 50 5 36', 'ddp-cline', 4);
      if (i) s += e5pShape('M-28.5 226 C-34 234 -33 246 -28 249 H-12 C-7 246 -6 234 -10 226 Z M28.5 226 C34 234 33 246 28 249 H12 C7 246 6 234 10 226 Z', 'ddp-coralsoft') + e5pLine('M-19 218 V240 M19 218 V240', 'ddp-cline', 4);
      s += '<g transform="translate(3 88) rotate(-12)">' + e5pShape('M0 18 C-12 10 -17 2 -16 -6 C-15 -15 -5 -17 0 -9 Z', i ? 'ddp-coral' : 'e5p-teal') + e5pShape('M0 18 C12 10 17 2 16 -6 C15 -15 5 -17 0 -9 Z', i ? 'e5p-teal' : 'ddp-coral') + e5pLine('M0 -9 V18', 'e5p-wline', 2) + '</g>';
      if (!i) s += e5pArrow(13, 79, 23, 70, 'ddp-coral', 3.4) + e5pArrow(-5, 73, -20, 72, 'ddp-coral', 3.4);
      var r = at(x + 86, 32, s, d, ' scale(.95)'), P = f[i ? 'b' : 'a'];
      if (!i) r += e5pIn(d + 2, lead('M' + (x + 134) + ' 66 L' + (x + 110) + ' 102') + e5pLab(x + 142, 60, P.organ, {c:'ddp-ct'}) + lead('M' + (x + 132) + ' 148 L' + (x + 99) + ' 117') + e5pLab(x + 150, 152, P.side, {c:'ddp-ct'}));
      else r += e5pIn(d + 2, lead('M' + (x + 46) + ' 62 H' + (x + 79)) + e5pLab(x + 25, 58, P.neck, {c:'ddp-ct'}) + lead('M' + (x + 40) + ' 116 L' + (x + 79) + ' 113') + e5pLab(x + 22, 112, P.side, {c:'ddp-ct'}) + lead('M' + (x + 42) + ' 158 L' + (x + 64) + ' 146') + e5pLab(x + 24, 164, P.liver, {c:'ddp-ct'}) + lead('M' + (x + 130) + ' 248 L' + (x + 115) + ' 256') + e5pLab(x + 143, 240, P.ankles, {c:'ddp-ct'}));
      return r;
    });
    var y = out.h + 26, s = out.s + csvText(180, y, f.loop, {fs:16.5, a:'middle', c:'csv-th'}), W = 158, H = 62, B = [[4, y + 14], [198, y + 14], [198, y + 14 + H + 26], [4, y + 14 + H + 26]];
    B.forEach(function(b, i){ var l = e5pFit(f.steps[i], W - 20, 15, true); s += e5pIn(i + 5, csvRect(b[0], b[1], W, H, i === 3 || !i ? 'ddp-coralbox' : 'ddp-mint', 12) + csvText(b[0] + W / 2, b[1] + H / 2 + 5.5 - (l.length - 1) * 9, l, {fs:15, a:'middle', c:'csv-tb', lh:18})); });
    var t = y + 14, m = t + H;
    s += e5pIn(7, e5pArrow(165, t + H / 2, 195, t + H / 2, 'e5p-deep', 7) + e5pArrow(277, m + 2, 277, m + 24, 'e5p-deep', 7) + e5pArrow(195, m + 26 + H / 2, 165, m + 26 + H / 2, 'e5p-deep', 7) + e5pArrow(83, m + 24, 83, m + 2, 'ddp-coral', 7));
    return foot({h:m + 26 + H, s:s}, f.foot);
  };
  CSV_DRAW['dd-assess-3'] = function(f){
    var CX = 180, W = [0, 50, 82, 98, 107, 112, 114, 112], A = [0, 69, 88, 121, 154, 187, 219, 246], D = [0, 2, 3, 5, 9, 14, 20, 26];
    function ribY(n, x){ var t = Math.max(0, (Math.abs(x - CX) - 11) / (W[n] - 11)); return A[n] + D[n] * Math.sin(Math.PI * Math.min(1, t * 1.05)) - (n === 1 ? 2 : 16) * t * t; }
    function rib(n, side){ var p = '', k; for (k = 0; k <= 12; k++) { var x = CX + side * (11 + (W[n] - 11) * k / 12); p += (k ? ' L' : 'M') + (Math.round(x * 10) / 10) + ' ' + (Math.round(ribY(n, x) * 10) / 10); } return p; }
    function ribLine(n, side){ return '<path d="' + rib(n, side) + '" class="ddp-rib" style="stroke-width:6" data-rib="' + n + '"/>'; }
    function gap(n, x){ return (ribY(n, x) + ribY(n + 1, x)) / 2; }
    var s = '', n, MCL = CX + 62;
    s += e5pIn(0, e5pShape('M150 8 C150 34 138 38 96 46 C58 53 38 64 32 96 L30 296 H330 L328 96 C322 64 302 53 264 46 C222 38 210 34 210 8 Z', 'ddp-body'));
    s += e5pIn(1, e5pShape('M160 100 C152 124 152 170 160 202 C186 220 222 236 246 231 C257 222 248 186 230 152 C219 128 207 106 191 98 C178 92 166 92 160 100 Z', 'ddp-coralsoft'));
    for (n = 1; n <= 7; n++) s += e5pIn(1, ribLine(n, -1) + ribLine(n, 1));
    s += e5pIn(1, e5pLine('M166 55 C140 47 112 56 80 50 M194 55 C220 47 248 56 280 50', 'ddp-clav', 8));
    s += e5pIn(1, e5pShape('M165 50 H195 L192 80 L190 87 L191 234 L184 246 L180 262 L176 246 L169 234 L170 87 L168 80 Z', 'ddp-bone'));
    s += e5pIn(2, '<path d="M' + MCL + ' 40 V272" class="e5p-ring"/>') + csvText(MCL, 290, f.mcl, {fs:15, a:'middle', c:'csv-t'});
    s += csvText(12, 24, f.right, {fs:15, c:'csv-tb'}) + csvText(348, 24, f.left, {fs:15, a:'end', c:'csv-tb'});
    f.ribs.forEach(function(r, i){ var q = i + 2; s += csvText(CX - W[q] - 8, ribY(q, CX - W[q]) + 6, r, {fs:15, a:'end', c:'csv-tm'}); });
    var P = [[CX - 24, 2], [CX + 24, 2], [CX + 24, 3], [CX + 24, 4], [MCL, 5]];
    P.forEach(function(p, i){ s += '<g data-space="' + p[1] + '">' + e5pIn(i + 3, badge(p[0], Math.round(gap(p[1], p[0]) * 10) / 10, f.spots[i][0], 9.5)) + '</g>'; });
    var out = e5pOne(294, 0, s), y = 328;
    f.spots.forEach(function(r, i){ out.s += e5pIn(i + 3, badge(18, y - 5, r[0], 11) + csvText(36, y, r[1], {fs:15, c:'csv-th'}) + csvText(122, y, r[2], {fs:15})); y += 27; });
    return foot({h:y - 16, s:out.s}, f.foot);
  };
  CSV_DRAW['dd-crit-7'] = function(f){
    var X = 10, s = '', y = 0, GR;
    var VF = [[-6.0,-19.4],[8.9,21.2],[20.7,-11.1],[32.9,6.7],[44.3,-0.5],[50.4,12.3],[58.3,-10.2],[69.3,7.3],[80.0,-18.3],[93.3,12.7],[101.6,-17.6],[113.1,7.7],[119.1,-4.2],[127.0,5.6],[133.4,-2.4],[139.4,6.2],[150.9,-26.7],[157.8,4.2],[167.1,-21.1],[179.4,1.8],[190.8,-17.7],[203.8,0.3],[215.4,-10.5],[227.3,17.0],[239.7,-24.3],[245.2,6.0],[253.6,-28.2],[262.4,18.0],[273.9,-13.6],[281.0,21.3],[288.9,-22.3],[296.5,25.6],[303.3,-6.2],[310.1,26.2],[315.3,-9.0],[326.4,24.9],[333.3,-3.4],[342.4,14.0]];
    function trace(i, b){
      var p, x, j;
      if (i === 0) { p = 'M' + VF[0][0] + ' ' + (b + VF[0][1]); for (j = 1; j < VF.length; j++) { var A = VF[j - 1], B = VF[j], m = Math.round((A[0] + B[0]) * 5) / 10; p += ' C' + m + ' ' + (b + A[1]) + ' ' + m + ' ' + (b + B[1]) + ' ' + B[0] + ' ' + (b + B[1]); } return p; }
      if (i === 1) {
        for (p = 'M-30 ' + b, j = -1; j < 9; j++) { x = 10 + j * 40; p += ' L' + x + ' ' + b + ' L' + (x + 5) + ' ' + (b - 16) + ' L' + (x + 7) + ' ' + (b - 17) + ' L' + (x + 10) + ' ' + (b - 33) + ' L' + (x + 16) + ' ' + (b + 3) + ' C' + (x + 20) + ' ' + (b + 7) + ' ' + (x + 22) + ' ' + (b + 17) + ' ' + (x + 27) + ' ' + (b + 17) + ' C' + (x + 32) + ' ' + (b + 17) + ' ' + (x + 33) + ' ' + b + ' ' + (x + 40) + ' ' + b; }
        return p;
      }
      if (i === 2) return 'M0 ' + b + ' C50 ' + (b - 1.5) + ' 80 ' + (b + 1.5) + ' 130 ' + b + ' S220 ' + (b - 1.5) + ' 260 ' + (b + .5) + ' S320 ' + (b + 1) + ' 340 ' + b;
      for (p = 'M-70 ' + b, j = -1; j < 5; j++) { x = -.5 + j * 80;
        p += ' L' + x + ' ' + b + ' Q' + (x + 5) + ' ' + (b - 8) + ' ' + (x + 10) + ' ' + b + ' L' + (x + 16) + ' ' + b + ' L' + (x + 18) + ' ' + (b + 3) + ' L' + (x + 20.5) + ' ' + (b - 33) + ' L' + (x + 23) + ' ' + (b + 7) + ' L' + (x + 25) + ' ' + b + ' L' + (x + 33) + ' ' + b + ' Q' + (x + 42) + ' ' + (b - 17) + ' ' + (x + 51) + ' ' + b; }
      return p;
    }
    function strip(i, top){ return ddpStrip(X, top, 340, 60, trace(i, [30, 40, 30, 42][i]), {name:i, rate:f.rows[i].rate}); }
    function count(i, top, from, to, t){ return ddpCount(X, top, from, to, t); }
    [f.yes, f.no].forEach(function(t, g){
      var top = y + 4;
      GR = e5pIn(g * 4, csvRect(4, top, 352, 256, g ? 'e5p-bg' : 'ddp-coralbg', 16) + csvRect(4, top, 352, 32, g ? 'e5p-teal' : 'ddp-coralhead', 16) + csvRect(4, top + 16, 352, 16, g ? 'e5p-teal' : 'ddp-coralhead', 0)) + csvText(180, top + 22, t, {fs:16.5, a:'middle', c:'csv-tw'});
      s += GR;
      [0, 1].forEach(function(j){ var i = g * 2 + j, r = f.rows[i], ty = top + 53 + j * 107;
        s += csvText(12, ty, r.t, {fs:15.5, c:g ? 'csv-th' : 'ddp-ct'}) + e5pIn(i * 2, strip(i, ty + 7)) + (r.count ? count(i, ty + 7, 140 - (i === 3 ? 40 : 0), 180, r.count) : '') + csvText(12, ty + 84, r.cap, {fs:15});
      });
      y = top + 256 + 4;
    });
    return foot({h:y - 2, s:s}, f.foot);
  };
  CSV_DRAW['dd-ob-2'] = function(f){
    var WALL = 'M0 -92 C46 -92 74 -62 74 -18 C74 26 40 54 20 72 L19 100 H-19 L-20 72 C-40 54 -74 26 -74 -18 C-74 -62 -46 -92 0 -92 Z', IN = 'M0 -80 C39 -80 62 -54 62 -18 C62 20 32 46 4 66 H-4 C-32 46 -62 20 -62 -18 C-62 -54 -39 -80 0 -80 Z';
    function limb(d, w){ return e5pLine(d, 'e5p-wline', w + 4) + e5pLine(d, 'e5p-sline e5p-teals', w); }
    function baby(){ return e5pShape('M2 18 C24 16 36 -4 32 -24 C28 -44 6 -50 -6 -38 C-14 -28 -10 -12 -12 0 C-12 10 -8 16 2 18 Z', 'e5p-teal') + limb('M8 -34 C-4 -32 -16 -24 -22 -12 L-16 -38 L-23 -42', 9) + e5pDot(-4, 31, 19, 'e5p-white') + e5pDot(-4, 31, 17, 'e5p-teal') + e5pShape('M-20 32 C-24 36 -23 39 -19 39 Z', 'e5p-teal') + limb('M8 6 L-10 2 L-20 14', 7); }
    var k = e5pTwo({a:{t:f.a.t, cap:''}, b:{t:f.b.t, cap:''}}, 222, [1, 1], function(x, i, d){
      var s = e5pShape(WALL, i ? 'ddp-wall hot' : 'ddp-wall') + e5pShape(IN, 'e5p-white'), r;
      if (i) {
        s += e5pShape('M12 -79 C42 -76 62 -52 62 -18 C62 -8 60 0 56 8 C44 -2 20 -44 12 -79 Z', 'ddp-coral');
        s += e5pShape('M12 -79 C20 -44 44 -2 56 8 C46 18 36 12 24 -10 C12 -32 2 -58 4 -74 C5 -79 8 -80 12 -79 Z', 'ddp-plac') + '<g transform="translate(-17 1) scale(.86)">' + baby() + '</g>';
      } else {
        s += '<g transform="translate(0 -26) scale(.95)">' + baby() + '</g>' + e5pShape('M-46 26 C-26 36 26 36 46 26 C38 42 20 55 4 66 H-4 C-20 55 -38 42 -46 26 Z', 'ddp-plac');
        s += e5pLine('M0 66 V100', 'ddp-cline', 5) + e5pShape('M0 101 C5 108 6 112 0 113 C-6 112 -5 108 0 101 Z', 'ddp-coral');
      }
      if (i) s += e5pLine('M0 66 V100', 'e5p-wline', 3);
      r = at(x + (i ? 74 : 86), i ? 142 : 134, s, d, ' scale(.88)');
      if (i) r += e5pIn(d + 2, lead('M' + (x + 140) + ' 72 L' + (x + 114) + ' 104') + e5pLab(x + 141, 48, f.trap, {c:'ddp-ct'}) + lead('M' + (x + 138) + ' 202 L' + (x + 104) + ' 128') + e5pLab(x + 138, 218, f.pl) );
      else r += e5pIn(d + 2, lead('M' + (x + 34) + ' 204 L' + (x + 64) + ' 168') + e5pLab(x + 35, 219, f.pl) + lead('M' + (x + 120) + ' 210 H' + (x + 96)) + e5pLab(x + 145, 215, f.cx));
      return r;
    });
    var s = k.s + csvText(180, 276, f.signs, {fs:16, a:'middle', c:'csv-th'}), y = 288;
    f.rows.forEach(function(r, i){ var t = y + i * 48;
      s += e5pIn(i + 5, csvRect(4, t, 172, 42, 'e5p-bg', 10) + csvRect(184, t, 172, 42, 'e5p-bg', 10) + csvText(90, t + 17, r[0], {fs:15, a:'middle', c:'csv-tm'}) + csvText(270, t + 17, r[0], {fs:15, a:'middle', c:'csv-tm'}) + csvText(90, t + 35, r[1], {fs:15.5, a:'middle', c:'csv-tb'}) + csvText(270, t + 35, r[2], {fs:15.5, a:'middle', c:'csv-tb'})); });
    return foot({h:y + 140, s:s}, f.foot);
  };
  CSV_DRAW['dd-found-6'] = function(f){
    var s = '', TOP = 150;
    function syr(n, w, b, fill, nw){ var y = -n - 7; return csvRect(-nw / 2, -n, nw, n, 'ddp-needle', 0) + e5pShape('M' + -nw / 2 + ' -3 L' + nw / 2 + ' -3 L' + nw / 2 + ' 0 Z', 'ddp-needle') + e5pShape('M-3 ' + y + ' H3 L2 ' + -n + ' H-2 Z', 'ddp-coral') +
      csvRect(-w, y - b, 2 * w, b, 'ddp-barrel', 2) + csvRect(-w + 2, y - fill, 2 * w - 4, fill - 1.5, 'ddp-fluid', 1) + csvRect(-w + 1.5, y - fill - 5, 2 * w - 3, 5, 'e5p-deep', 1) + csvRect(-1.5, y - b - 12, 3, b - fill + 8, 'e5p-deep', 0) + csvRect(-w - 4, y - b - 2, 2 * w + 8, 3, 'e5p-deep', 1) + csvRect(-w, y - b - 15, 2 * w, 4, 'e5p-deep', 2); }
    s += e5pIn(0, csvRect(4, TOP, 352, 6, 'ddp-epi', 0) + csvRect(4, 156, 352, 22, 'ddp-derm', 0) + csvRect(4, 178, 352, 58, 'ddp-fat', 0) + e5pShape('M4 236 H356 V284 C356 296 350 302 338 302 H22 C10 302 4 296 4 284 Z', 'ddp-musc'));
    s += e5pIn(0, [[62, 224], [98, 218], [134, 226], [170, 220], [148, 196], [60, 196], [110, 194], [206, 224], [20, 226]].map(function(q){ return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="7" class="ddp-fatcell"/>'; }).join('') + e5pLine('M14 280 C80 272 170 290 250 280 M14 292 C90 284 170 300 250 291', 'ddp-fiber', 1.6));
    s += e5pIn(2, e5pShape('M88 152 C92 136 118 136 124 152 L122 157 H90 Z', 'ddp-epi') + '<ellipse cx="106" cy="153" rx="13" ry="8" class="ddp-fluid"/>');
    s += at(106, 159, syr(50, 4.5, 30, 10, 1.8), 1, ' rotate(-75)');
    s += at(214, 193, syr(58, 6, 40, 18, 2), 3, ' rotate(-45)');
    s += at(232, 204, syr(58, 6, 40, 18, 2), 4);
    s += at(264, 262, syr(118, 9, 54, 26, 2.8), 5);
    [[48, 96, 0], [166, 64, 1], [292, 22, 2]].forEach(function(q, i){ s += csvText(q[0], q[1], f.cols[q[2]].t, {fs:15, a:'middle', c:'csv-th'}); });
    [[44, 115], [124, 94], [226, 76], [264, 44]].forEach(function(q, i){ s += csvText(q[0], q[1], f.ang[i], {fs:15.5, a:'middle', c:'ddp-ct'}); });
    s += csvText(95, 132, f.bleb, {fs:15, a:'middle', c:'csv-tb'});
    s += lead('M330 142 V153') + csvText(352, 137, f.layers[0], {fs:15, a:'end', c:'csv-tb'});
    [[1, 173, 'ddp-on'], [2, 213, 'ddp-on'], [3, 274, 'ddp-on']].forEach(function(q){ s += csvText(348, q[1], f.layers[q[0]], {fs:15, a:'end', c:q[2]}); });
    var y = 330;
    f.cols.forEach(function(c){ var l = e5pFit(c.cap, 228, 15); s += csvText(8, y, c.t, {fs:15, c:'csv-th'}) + csvText(124, y, l, {fs:15, lh:19}); y += l.length * 19 + 8; });
    var out = {h:y - 14, s:s};
    return foot(out, f.foot);
  };
})();

"use strict";
(function(){
  var at = ddpAt, foot = ddpFoot, badge = ddpBadge, part = ddpPart, point = ddpPoint, T = csvText, I = e5pIn, S = e5pShape, L = e5pLine, D = e5pDot, A = e5pArrow, R = csvRect;
  function r1(n){ return Math.round(n * 10) / 10; }
  function tag(x, y, w, t, c){ return R(x - w / 2, y, w, 24, c || 'e5p-teal', 12) + T(x, y + 17, t, {fs:15, a:'middle', c:'csv-tw'}); }
  CSV_DRAW['dd-ap-1'] = function(f){
    var out = e5pThree(f.steps, 92, [0, 0, 0], function(x, i, d){
      var s = '', c = x + 56, k = i ? 3 : 15, top = 56, bot = 98;
      s += S('M' + x + ' ' + top + ' C' + (c - 30) + ' ' + top + ' ' + (c - 24) + ' ' + (top + k) + ' ' + c + ' ' + (top + k) + ' C' + (c + 24) + ' ' + (top + k) + ' ' + (c + 30) + ' ' + top + ' ' + (x + 112) + ' ' + top + ' V' + bot + ' C' + (c + 30) + ' ' + bot + ' ' + (c + 24) + ' ' + (bot - k) + ' ' + c + ' ' + (bot - k) + ' C' + (c - 24) + ' ' + (bot - k) + ' ' + (c - 30) + ' ' + bot + ' ' + x + ' ' + bot + ' Z', 'e5p-white');
      s += part('wall-top-' + i, L('M' + (x + 3) + ' ' + top + ' C' + (c - 30) + ' ' + top + ' ' + (c - 24) + ' ' + (top + k) + ' ' + c + ' ' + (top + k) + ' C' + (c + 24) + ' ' + (top + k) + ' ' + (c + 30) + ' ' + top + ' ' + (x + 109) + ' ' + top, 'e5p-line', 6));
      s += part('wall-low-' + i, L('M' + (x + 3) + ' ' + bot + ' C' + (c - 34) + ' ' + bot + ' ' + (c - 28) + ' ' + (bot - k) + ' ' + (c - 15) + ' ' + (bot - k) + ' M' + (c + 15) + ' ' + (bot - k) + ' C' + (c + 28) + ' ' + (bot - k) + ' ' + (c + 34) + ' ' + bot + ' ' + (x + 109) + ' ' + bot, 'e5p-line', 6));
      if (i < 2) s += (i ? [[c + 1, 115]] : [[c - 4, 96], [c + 5, 106], [c - 1, 116]]).map(function(q){ return S('M' + q[0] + ' ' + (q[1] - 7) + ' C' + (q[0] + 5) + ' ' + q[1] + ' ' + (q[0] + 4) + ' ' + (q[1] + 4) + ' ' + q[0] + ' ' + (q[1] + 4) + ' C' + (q[0] - 4) + ' ' + (q[1] + 4) + ' ' + (q[0] - 5) + ' ' + q[1] + ' ' + q[0] + ' ' + (q[1] - 7) + ' Z', 'ddp-coral'); }).join('');
      var P = [[-13, 90], [-4, 89], [5, 90], [14, 89], [-9, 98], [0, 97], [9, 98], [-5, 82], [4, 82]];
      if (i) s += part('plug-' + i, P.map(function(q){ return '<circle cx="' + (c + q[0]) + '" cy="' + q[1] + '" r="6" class="ddp-badge" style="stroke-width:1.4"/>'; }).join(''));
      else s += D(x + 20, 77, 5, 'ddp-badge') + D(x + 88, 76, 5, 'ddp-badge');
      if (i === 2) s += part('mesh', L('M' + (c - 24) + ' 84 L' + (c - 4) + ' 104 M' + (c - 18) + ' 76 L' + (c + 10) + ' 104 M' + (c - 4) + ' 74 L' + (c + 24) + ' 102 M' + (c + 24) + ' 84 L' + (c + 4) + ' 104 M' + (c + 18) + ' 76 L' + (c - 10) + ' 104 M' + (c + 4) + ' 74 L' + (c - 24) + ' 102', 'e5p-line', 2));
      return I(d, s);
    });
    var y = out.h + 26, s = out.s + T(180, y, f.labs, {fs:16.5, a:'middle', c:'csv-th'}), b = y + 12;
    s += I(3, R(4, b, 352, 232, 'e5p-bg', 16)) + T(14, b + 22, f.ex, {fs:15.5, c:'csv-tb'}) + T(346, b + 22, f['in'], {fs:15.5, a:'end', c:'csv-tb'});
    s += I(4, tag(62, b + 30, 96, f.pt)) + I(5, tag(312, b + 30, 68, f.aptt));
    var X = [180, b + 138], EX = [[80, b + 82], [130, b + 110]], IN = [[331, b + 76], [294, b + 91.5], [256, b + 107], [218, b + 122.5]];
    s += I(4, L('M' + EX[0] + ' L' + EX[1] + ' L' + X + ' M' + IN[0] + ' L' + X + ' V' + (b + 218), 'e5p-line', 5));
    function bead(p, t, name, i, big){ return I(i, part(name, '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (big ? 19 : 17) + '" class="' + (big ? 'ddp-badge' : 'ddp-body') + '"/>') + T(p[0], p[1] + 5.4, t, {fs:15, a:'middle', c:big ? 'csv-tw' : 'csv-tb'})); }
    f.exb.forEach(function(t, i){ s += bead(EX[i], t, 'ex-' + i, 4 + i); });
    f.inb.forEach(function(t, i){ s += bead(IN[i], t, 'in-' + i, 5 + i); });
    s += bead(X, f.x, 'factor-x', 7, 1);
    s += I(8, part('thrombin', R(130, b + 166, 100, 24, 'ddp-body', 12)) + T(180, b + 183, f.thr, {fs:15, a:'middle', c:'csv-tb'}) + part('fibrin', R(130, b + 200, 100, 24, 'e5p-teal', 12)) + T(180, b + 217, f.fib, {fs:15, a:'middle', c:'csv-tw'}));
    s += e5pLab(14, b + 175, f.war, {a:'start', c:'csv-t'}) + e5pLab(346, b + 167, f.hep, {a:'end', c:'csv-t'});
    return foot({h:b + 232, s:s}, f.foot);
  };
  CSV_DRAW['dd-ap-2'] = function(f){
    var out = e5pThree(f.cols, 132, [0, 0, 0], function(x, i, d){
      var s = '', k = [1.06, .92, .78][i], w = [7, 10, 13][i];
      function q(n){ return r1(n * k); }
      var IN = 'M' + q(-29) + ' -14 C' + q(-38) + ' ' + q(14) + ' ' + q(-20) + ' ' + q(44) + ' 0 ' + q(48) + ' C' + q(20) + ' ' + q(44) + ' ' + q(38) + ' ' + q(14) + ' ' + q(29) + ' -14 Z';
      s += S('M4 -52 L4 -14 H' + Math.max(24, q(29)) + ' L30 -52 Z', 'e5p-soft') + S('M-25 -54 H-5 V-14 H-25 Z', 'e5p-soft');
      s += part('room-' + i, S(IN, 'e5p-soft')) + part('wall-' + i, L('M' + q(-29) + ' -14 C' + q(-38) + ' ' + q(14) + ' ' + q(-20) + ' ' + q(44) + ' 0 ' + q(48) + ' C' + q(20) + ' ' + q(44) + ' ' + q(38) + ' ' + q(14) + ' ' + q(29) + ' -14', 'e5p-line', w));
      s += L('M0 -52 V-15 M31 -52 L' + Math.max(24, q(29)) + ' -15', 'e5p-line', 3) + L('M-27 -54 V-15', 'e5p-line', 3);
      if (i === 1) s += part('tight', S('M-27 -54 C-16 -48 -16 -38 -27 -32 Z M0 -54 C-13 -48 -13 -38 0 -32 Z', 'ddp-coral'));
      s += i ? L('M3 -14 L15 -8 L' + Math.max(24, q(29)) + ' -14', 'e5p-line', 3) + L('M-26 -14 L-23 -25 M-1 -14 L-4 -25', 'e5p-line', 2.6) : L('M-26 -14 L-13 -9 L0 -14', 'e5p-line', 3) + L('M3 -14 L6 -3 M28 -14 L25 -3', 'e5p-line', 2.6);
      if (i === 0) s += part('flow-0', A(16, -50, 16, 12, 'e5p-deep', 8)) + part('stretch-a', A(-37, 14, -54, 14, 'e5p-deep', 7)) + part('stretch-b', A(37, 14, 54, 14, 'e5p-deep', 7));
      if (i === 1) s += part('flow-1', A(-13.5, 24, -13.5, -28, 'e5p-deep', 9));
      if (i === 2) s += part('flow-2', A(-11, 14, -15, -52, 'e5p-deep', 6.5)) + part('squeeze-a', A(-50, 12, -24, 12, 'e5p-deep', 7)) + part('squeeze-b', A(50, 12, 24, 12, 'e5p-deep', 7)) + part('squeeze-c', A(0, 64, 0, 40, 'e5p-deep', 7));
      return at(x + 56, 96, s, d);
    });
    var y = out.h + 10, s = out.s;
    [f.up, f.down].forEach(function(g, j){
      var n = Math.max.apply(0, g.rows.map(function(t){ return t.split('\n').length; })), h = 34 + n * 18;
      s += I(j + 5, R(4, y, 352, h, 'e5p-bg', 14)) + T(192, y + 20, g.t, {fs:15.5, a:'middle', c:'csv-th'}) + I(j + 5, j ? A(140, y + 7, 140, y + 23, 'e5p-teal', 6) : A(140, y + 23, 140, y + 7, 'e5p-teal', 6));
      g.rows.forEach(function(t, i){ s += e5pLab(60 + i * 120, y + 40, t, {c:'csv-t'}); });
      y += h + 8;
    });
    return foot({h:y - 8, s:s}, f.foot);
  };
  CSV_DRAW['dd-ap-3'] = function(f){
    var s = '', a = 94, b = 132, j;
    s += I(0, S('M4 ' + a + ' H356 V' + b + ' H4 Z', 'e5p-white') + part('cap-top', '<path d="M4 ' + a + ' H356" class="e5p-line" style="stroke-width:5;stroke-dasharray:15 7;stroke-linecap:butt"/>') + part('cap-low', '<path d="M4 ' + b + ' H356" class="e5p-line" style="stroke-width:5;stroke-dasharray:15 7;stroke-linecap:butt"/>'));
    for (j = 0; j < 8; j++) s += I(1, D(118 + (j % 4) * 41, j < 4 ? 105 : 121, 5, 'e5p-deep'));
    s += T(14, 27, f.art, {fs:15.5, c:'csv-tb'}) + T(346, 27, f.vein, {fs:15.5, a:'end', c:'csv-tb'}) + T(14, 46, f.pushw, {fs:15, c:'csv-th'}) + T(346, 46, f.pullw, {fs:15, a:'end', c:'csv-th'});
    s += I(2, part('push-art', A(40, 110, 40, 54, 'e5p-teal', 12)) + part('pull-art', A(76, 74, 76, 104, 'ddp-body', 11)));
    s += I(3, part('push-vein', A(284, 104, 284, 84, 'e5p-teal', 12)) + part('pull-vein', A(320, 74, 320, 104, 'ddp-body', 11)));
    s += T(180, 72, f.flow, {fs:15, a:'middle', c:'csv-tm'}) + I(4, A(134, 82, 226, 82, 'e5p-muted', 4));
    s += I(5, part('lymph', S('M355 158 H150 C136 158 136 178 150 178 H355', 'ddp-bone')) + part('lymph-in', A(112, 142, 146, 166, 'e5p-teal', 7)) + A(262, 168, 340, 168, 'e5p-teal', 6)) + T(158, 173, f.lymph, {fs:15, c:'csv-tb'}) + e5pLab(60, 158, f.extra, {a:'start', c:'csv-t'});
    var out = e5pOne(192, 0, s), y = 216;
    out.s += I(2, A(18, y + 5, 18, y - 11, 'e5p-teal', 8)) + T(36, y + 2, f.push, {fs:15}) + I(2, A(18, y + 11, 18, y + 29, 'ddp-body', 8)) + T(36, y + 25, f.pull, {fs:15});
    y += 52; out.s += T(180, y, f.ways, {fs:16.5, a:'middle', c:'ddp-ct'}); y += 12;
    f.four.forEach(function(r, i){
      var x = i % 2 ? 184 : 4, t = y + (i > 1 ? 86 : 0), m = '';
      function wall(u, dash){ return '<path d="M0 ' + u + ' H50" class="e5p-line" style="stroke-width:4;stroke-linecap:butt' + (dash ? ';stroke-dasharray:10 10' : '') + '"/>'; }
      if (i < 3) m += R(0, 28, 50, 24, 'e5p-white', 0) + wall(28, i === 2) + wall(52, i === 2);
      if (i === 0) m += A(25, 48, 25, 0, 'ddp-coral', 15);
      if (i === 1) m += A(25, 8, 25, 30, 'ddp-coralbox', 8) + D(25, 41, 5, 'e5p-deep');
      if (i === 2) m += A(15, 40, 15, 8, 'ddp-coral', 7) + A(35, 40, 35, 8, 'ddp-coral', 7) + A(15, 42, 15, 70, 'ddp-coral', 7) + A(35, 42, 35, 70, 'ddp-coral', 7);
      if (i === 3) m += S('M50 27 H14 C-2 27 -2 51 14 51 H50 Z', 'ddp-bone') + R(24, 22, 9, 34, 'ddp-coral', 2) + [[6, 12], [22, 8], [38, 13], [8, 66], [24, 70], [40, 65]].map(function(q){ return D(q[0], q[1], 4, 'ddp-coral'); }).join('');
      out.s += I(i + 5, R(x, t, 172, 80, 'ddp-coralbg', 14)) + at(x + 8, t + 3, part('way-' + i, m), i + 5) + T(x + 66, t + 21, r.t, {fs:15, c:'ddp-ct'}) + e5pLab(x + 66, t + 40, r.cap, {a:'start', c:'csv-t'});
    });
    return foot({h:y + 166, s:out.s}, f.foot);
  };
  CSV_DRAW['dd-ap-4'] = function(f){
    var s = '';
    s += I(0, S('M58 206 L62 178 C50 178 37 177 36 168 C34 162 37 158 35 154 C31 152 33 148 34 146 C29 145 31 140 33 136 C27 135 20 132 23 127 C27 119 33 110 33 98 C33 58 62 34 98 34 C140 34 162 62 160 98 C158 126 147 140 143 156 C141 172 146 190 152 206 Z', 'ddp-body'));
    s += I(1, S('M46 92 C42 62 72 44 98 46 C130 46 150 66 149 92 C148 108 136 114 124 112 C118 122 106 120 102 113 C94 116 84 112 76 110 C60 112 48 106 46 92 Z', 'e5p-soft') + L('M62 66 C72 72 70 82 62 86 M86 52 C90 64 84 74 92 82 M116 52 C112 64 120 72 114 84 M138 74 C130 78 130 88 138 94', 'e5p-tline', 2.4));
    s += I(2, part('hypo', '<ellipse cx="92" cy="104" rx="12" ry="8" class="e5p-teal"/>') + L('M89 111 L86 121', 'e5p-tline', 4) + part('pit', '<ellipse cx="85" cy="127" rx="9" ry="7" class="e5p-deep"/>') + part('thy', '<path d="M66 184 C58 182 58 202 68 202 C77 200 76 184 66 184 Z" class="e5p-teal"/>'));
    s += I(3, point(184, 50, f.hypo, 180, 50, 100, 101, 'hypo', {a:'start'}) + point(184, 117, f.pit, 180, 116, 91, 127, 'pit', {a:'start'}) + point(184, 189, f.thy, 180, 188, 71, 193, 'thy', {a:'start'}));
    s += I(4, part('down-1', A(194, 60, 194, 98, 'e5p-teal', 8)) + e5pLab(208, 76, f.trh, {a:'start', c:'csv-t'}) + part('down-2', A(194, 127, 194, 170, 'e5p-teal', 8)) + T(208, 153, f.tsh, {fs:15, c:'csv-t'}));
    s += I(5, '<path d="M246 184 H332 V45 H308" class="e5p-ring" style="stroke-width:2.6"/><path d="M332 112 H270" class="e5p-ring" style="stroke-width:2.6"/>' + part('off-1', A(310, 45, 290, 45, 'e5p-deep', 5)) + part('off-2', A(282, 112, 254, 112, 'e5p-deep', 5)) + D(332, 150, 11, 'e5p-deep') + R(326, 148.4, 12, 3.2, 'e5p-white', 1));
    s += T(344, 203, f.t4, {fs:15, a:'end', c:'csv-th'});
    var out = e5pOne(212, 0, s), y = 244;
    out.s += T(180, y, f.read, {fs:16.5, a:'middle', c:'csv-th'}) + R(106, y + 12, 24, 12, 'ddp-body', 3) + T(138, y + 23, f.band, {fs:15});
    y += 34;
    f.labs.forEach(function(p, i){
      var x = 4 + i * 120, b = y + 138, v = [[88, 20], [12, 88], [14, 20]][i];
      out.s += I(i + 5, R(x, y, 112, 162, 'ddp-coralbg', 14)) + e5pLab(x + 56, y + 19, p.t, {c:'ddp-ct'}) + I(i + 5, part('band-' + i, '<rect x="' + (x + 8) + '" y="' + (b - 58) + '" width="96" height="26" rx="3" class="ddp-body" style="stroke-width:1.4"/>'));
      [0, 1].forEach(function(j){ out.s += I(i + 6, part('bar-' + i + '-' + j, R(x + (j ? 66 : 20), b - v[j], 26, v[j], 'ddp-coral', 3))) + T(x + (j ? 79 : 33), b + 17, j ? f.nt4 : f.ntsh, {fs:15, a:'middle', c:'csv-tb'}); });
      out.s += e5pLab(x + 56, y + 181, p.cap, {c:'csv-t'});
    });
    return foot({h:y + 205, s:out.s}, f.foot);
  };
  CSV_DRAW['dd-ap-5'] = function(f){
    var s = '', B = 'M79 78 V92 C74 102 40 100 31 112 C22 124 18 168 15 214 L13 270 H30 L36 214 L43 168 C46 200 43 224 38 250 L36 318 H148 L146 250 C141 224 138 200 141 168 L148 214 L154 270 H171 L169 214 C166 168 162 124 153 112 C144 100 110 102 105 92 V78 Z';
    s += I(0, S(B, 'ddp-body') + '<ellipse cx="92" cy="55" rx="25" ry="31" class="ddp-body"/>');
    s += I(1, part('belly', S('M50 232 C50 206 134 206 134 232 V268 C134 298 50 298 50 268 Z', 'ddp-coralbg')) + part('gut', L('M66 236 H112 C124 236 124 250 112 250 H72 C60 250 60 264 72 264 H112 C124 264 124 278 112 278 H80', 'e5p-sline e5p-teals', 8)));
    s += I(2, part('stomach', S('M108 168 C114 176 130 168 132 184 C133 202 116 212 100 206 C96 204 97 199 101 198 C112 198 112 184 105 172 Z', 'ddp-mint')));
    s += I(3, part('portal', L('M100 240 C96 226 92 216 88 190', 'ddp-cline', 6)) + part('liver', S('M46 160 C56 146 78 148 96 154 C108 157 118 160 122 165 C116 178 100 180 88 190 C76 200 62 208 50 206 C43 196 43 172 46 160 Z', 'ddp-coral')) + part('portal-flow', A(98, 234, 90, 203, 'ddp-coral', 7)));
    s += I(2, D(83, 53, 3.4, 'e5p-gold') + D(101, 53, 3.4, 'e5p-gold') + L('M86 70 C90 72 94 72 98 70', 'e5p-line', 2));
    s += I(4, part('bruise', S('M152 176 C158 172 164 178 162 186 C160 194 152 192 151 186 Z', 'ddp-coral')));
    s += e5pLab(12, 26, f.right, {a:'start'}) + e5pLab(172, 26, f.left, {a:'end'});
    [[92, 36], [110, 62], [157, 205], [92, 304], [63, 180]].forEach(function(p, i){ s += I(i + 5, part('spot-' + (i + 1), badge(p[0], p[1], f.rows[i].n, 10))); });
    var out = {h:334, s:I(0, R(4, 4, 176, 326, 'e5p-bg', 16)) + s}, y = 4;
    f.rows.forEach(function(r, i){ out.s += I(i + 5, R(186, y, 170, 60, 'ddp-coralbg', 12) + badge(202, y + 21, r.n, 11)) + T(220, y + 26, r.sign, {fs:15, c:'ddp-ct'}) + T(220, y + 46, r.job, {fs:15}); y += 66.5; });
    out.s += I(9, A(20, 356, 20, 340, 'ddp-coral', 6)) + T(36, 353, f.portal, {fs:15, lh:19});
    return foot({h:out.h + 46, s:out.s}, f.foot);
  };
  CSV_DRAW['dd-ap-7'] = function(f){
    var s = '', C = [62, 180, 298];
    s += I(0, S('M168 12 H192 V72 H168 Z', 'ddp-bone') + L('M168 24 H192 M168 36 H192 M168 48 H192 M168 60 H192', 'e5p-tline', 1.6));
    s += I(0, part('thyroid', S('M176 40 C166 24 156 14 148 20 C138 30 142 62 154 68 C164 70 170 58 180 56 C190 58 196 70 206 68 C218 62 222 30 212 20 C204 14 194 24 184 40 Z', 'ddp-mint')));
    s += I(1, [[150, 32], [151, 54], [210, 32], [209, 54]].map(function(q){ return part('para', D(q[0], q[1], 5.5, 'e5p-deep')); }).join(''));
    s += point(236, 30, f.para, 232, 32, 213, 32, 'para', {a:'start'}) + e5pLab(14, 30, f.low, {a:'start', c:'ddp-ct'}) + I(1, A(112, 35, 136, 35, 'ddp-coral', 7));
    s += I(2, part('pth-bone', A(160, 80, 92, 110, 'e5p-deep', 7)) + part('pth-kid', A(180, 78, 180, 108, 'e5p-deep', 7))) + T(192, 96, f.pth, {fs:15.5, c:'csv-th'});
    s += I(3, part('bone', e5pPart('bone', C[0], 136, 1.05)) + part('kidney', e5pPart('kidney', C[1], 142, .98)) + part('gut', e5pPart('gut', C[2], 140, 1)));
    s += I(4, part('vitd', A(208, 142, 264, 142, 'e5p-deep', 7))) + T(236, 128, f.vitd, {fs:15.5, a:'middle', c:'csv-th'}) ;
    [f.bone, f.kid, f.gut].forEach(function(t, i){ s += e5pLab(C[i], 190, t, {c:'csv-t'}) + I(i + 5, part('to-blood-' + i, A(C[i], 218, C[i], 242, 'e5p-teal', 8))); });
    s += I(6, part('blood', S('M4 246 H356 V274 H4 Z', 'e5p-teal')) + T(180, 266, f.blood, {fs:15.5, a:'middle', c:'csv-tw'}));
    var out = e5pOne(282, 0, s), y = 312;
    out.s += T(180, y, f.nerve, {fs:16.5, a:'middle', c:'csv-th'}); y += 12;
    [f.lo, f.hi].forEach(function(p, i){
      var x = i ? 184 : 4, n = i ? 2 : 9, g = 152 / n, d = 'M' + (x + 10) + ' ' + (y + 66), j, c;
      for (j = 0; j < n; j++) { c = x + 10 + g * (j + .5); d += ' H' + r1(c - 4) + ' L' + r1(c) + ' ' + (y + 32) + ' L' + r1(c + 3) + ' ' + (y + 72) + ' L' + r1(c + 5) + ' ' + (y + 66); }
      out.s += I(i + 7, R(x, y, 172, 78, 'ddp-coralbg', 14) + part('nerve-' + i, '<path d="' + d + ' H' + (x + 162) + '" class="ddp-trace" style="stroke-width:2.2"/>')) + T(x + 86, y + 21, p.t, {fs:15.5, a:'middle', c:'ddp-ct'}) + e5pLab(x + 86, y + 98, p.cap, {c:'csv-t'});
    });
    return foot({h:y + 122, s:out.s}, f.foot);
  };
  CSV_DRAW['dd-ap-8'] = function(f){
    var s = '', H = 316, TP = 52;
    [0, 1].forEach(function(i){ var x = i ? 230 : 4; s += I(i, R(x, 4, 126, 40, i ? 'e5p-teal' : 'e5p-deep', 12)) + T(x + 63, 21, f[i ? 'b' : 'a'].t, {fs:15, a:'middle', c:'csv-tw'}) + T(x + 63, 38, f[i ? 'b' : 'a'].sub, {fs:15, a:'middle', c:'csv-tw'}) + I(i, R(x, TP, 126, H, 'e5p-bg', 14)); });
    s += I(1, S('M171 76 V88 C168 96 146 96 142 106 C137 118 135 170 134 232 L133 268 H144 L150 176 C152 210 150 240 148 262 V362 H212 V262 C210 240 208 210 210 176 L216 268 H227 L226 232 C225 170 223 118 218 106 C214 96 192 96 189 88 V76 Z', 'ddp-body') + '<ellipse cx="180" cy="54" rx="19" ry="25" class="ddp-body"/>');
    s += I(2, [172, 188].map(function(x){ return part('eye', D(x, 52, 4, 'e5p-deep')); }).join('') + L('M175 66 C178 68 182 68 185 66', 'e5p-line', 1.8));
    s += I(2, part('airway', L('M180 90 V120 M180 120 L168 134 M180 120 L192 134', 'e5p-line', 5)) + S('M172 112 C160 108 154 128 155 150 C160 154 170 152 173 144 Z M188 112 C200 108 206 128 205 150 C203 154 200 152 198 150 L188 138 Z', 'ddp-mint') + part('airway', L('M180 90 V120 L170 132 M180 120 L190 132', 'e5p-tline', 4)));
    s += I(2, part('heart', S('M184 172 C172 164 170 152 176 148 C181 145 184 148 185 152 C188 147 194 147 197 152 C200 160 194 166 184 172 Z', 'e5p-deep')));
    s += I(2, part('gut', L('M162 212 H194 C203 212 203 224 194 224 H166 C157 224 157 236 166 236 H194 C203 236 203 248 194 248 H172', 'e5p-sline e5p-teals', 7)) + part('bladder', S('M168 300 C166 284 194 284 192 300 C192 314 184 318 180 324 C176 318 168 314 168 300 Z', 'e5p-gold')) + part('vessel', L('M146 120 C142 150 141 200 139 256', 'e5p-tline', 3.4)));
    function ico(k, i, x, y){
      if (k === 0) return S('M' + (x - 17) + ' ' + y + ' C' + (x - 8) + ' ' + (y - 13) + ' ' + (x + 8) + ' ' + (y - 13) + ' ' + (x + 17) + ' ' + y + ' C' + (x + 8) + ' ' + (y + 13) + ' ' + (x - 8) + ' ' + (y + 13) + ' ' + (x - 17) + ' ' + y + ' Z', 'ddp-body') + part('pupil-' + i, D(x, y, i ? 2.6 : 7, 'e5p-deep'));
      if (k === 1) return D(x, y, 16, 'e5p-teal') + part('bore-' + i, D(x, y, i ? 5 : 12, 'e5p-white'));
      if (k === 2) { var n = i ? 2 : 5, g = 34 / n, d = 'M' + (x - 17) + ' ' + (y + 6), j; for (j = 0; j < n; j++) d += ' H' + r1(x - 17 + g * j + g / 2 - 2.4) + ' L' + r1(x - 17 + g * j + g / 2) + ' ' + (y - 13) + ' L' + r1(x - 17 + g * j + g / 2 + 2.4) + ' ' + (y + 6); return part('beat-' + i, '<path d="' + d + ' H' + (x + 17) + '" class="ddp-trace" style="stroke-width:2"/>'); }
      if (k === 3) return e5pLine('M' + (x - 12) + ' ' + (y - 11) + ' H' + (x + 6) + ' C' + (x + 14) + ' ' + (y - 11) + ' ' + (x + 14) + ' ' + y + ' ' + (x + 6) + ' ' + y + ' H' + (x - 6) + ' C' + (x - 14) + ' ' + y + ' ' + (x - 14) + ' ' + (y + 11) + ' ' + (x - 6) + ' ' + (y + 11) + ' H' + (x + 12), i ? 'e5p-tline' : 'e5p-mline', i ? 7 : 4);
      return i ? S('M' + (x - 11) + ' ' + (y - 8) + ' C' + (x - 12) + ' ' + (y - 20) + ' ' + (x + 12) + ' ' + (y - 20) + ' ' + (x + 11) + ' ' + (y - 8) + ' C' + (x + 10) + ' ' + y + ' ' + (x + 4) + ' ' + y + ' ' + x + ' ' + (y + 4) + ' C' + (x - 4) + ' ' + y + ' ' + (x - 10) + ' ' + y + ' ' + (x - 11) + ' ' + (y - 8) + ' Z', 'e5p-gold') + part('void', A(x, y + 5, x, y + 19, 'e5p-gold', 5)) : D(x, y, 15, 'e5p-deep') + part('lumen', D(x, y, 5, 'e5p-white'));
    }
    var TO = [[[168, 52], 'eye', [192, 52], 'eye'], [[179, 112], 'airway', [181, 104], 'airway'], [[178, 158], 'heart', [194, 158], 'heart'], [[166, 236], 'gut', [194, 236], 'gut'], [[140, 232], 'vessel', [188, 302], 'bladder']];
    f.a.rows.forEach(function(r, k){ [r, f.b.rows[k]].forEach(function(q, i){
      var y = TP + 32 + k * 62, x = i ? 253 : 26, e = i ? 234 : 126, t = TO[k];
      s += I(k + 3, ico(k, i, x, y)) + '<path d="M' + e + ' ' + y + ' L' + t[i * 2][0] + ' ' + t[i * 2][1] + '" class="e5p-lead" data-to="' + t[i * 2 + 1] + '"/>' + e5pLab(x + 22, y - (q.r ? 12 : 3), q.t, {a:'start'}) + (q.r ? T(x + 22, y + 24, q.r, {fs:15, c:'csv-tm'}) : ''); }); });
    return foot({h:TP + H, s:s}, f.foot);
  };
  CSV_DRAW['dd-ap-9'] = function(f){
    function flat(d){ return '<path d="' + d + '" class="e5p-line" style="stroke-width:27;stroke-linecap:butt"/><path d="' + d + '" class="e5p-sline e5p-softs" style="stroke-width:21;stroke-linecap:butt"/>'; }
    var s = '', V = 'M4 176 C44 176 54 166 72 156 C96 140 128 140 150 156 C168 168 184 168 206 160';
    s += I(0, part('sac', S('M100 12 V46 C78 46 62 62 62 86 C62 112 84 130 111 130 C138 130 160 112 160 86 C160 62 144 46 122 46 V12', 'ddp-body')));
    s += I(1, part('vein-in', flat(V)) + part('to-tissue', flat('M246 168 C264 190 276 196 300 196 H356')));
    s += I(2, part('heart', '<g transform="translate(226 146) scale(1.25)">' + S('M0 28 C-19 15 -29 4 -29 -8 C-29 -19 -21 -26 -13 -26 C-7 -26 -2 -22 0 -17 C2 -22 7 -26 13 -26 C21 -26 29 -19 29 -8 C29 4 19 15 0 28 Z', 'e5p-teal') + '</g>'));
    function o2(x, y){ return D(x, y, 4, 'e5p-oxy'); }
    function rbc(x, y, full){ return '<ellipse cx="' + x + '" cy="' + y + '" rx="10" ry="7" class="e5p-deep"/>' + (full ? o2(x - 5, y - 1) + o2(x + 5, y - 1) : o2(x, y - 1)); }
    s += I(3, [[94, 70], [126, 66], [84, 92], [138, 90], [111, 84], [98, 108], [126, 108]].map(function(q){ return o2(q[0], q[1]); }).join(''));
    s += I(4, part('empty', rbc(20, 176) + rbc(48, 171)) + part('full', rbc(164, 163, 1) + rbc(278, 193, 1) + rbc(304, 197, 1) + rbc(330, 197, 1)));
    s += I(5, part('air-in', A(111, 14, 111, 56, 'e5p-teal', 8)) + part('cross', A(111, 118, 111, 150, 'e5p-teal', 8)));
    s += I(6, [[282, 138], [312, 128], [338, 146]].map(function(q){ return part('tissue', D(q[0], q[1], 16, 'ddp-body')) + D(q[0], q[1], 5, 'e5p-teal'); }).join('') + part('deliver', A(312, 184, 312, 152, 'e5p-teal', 8)));
    s += T(312, 100, f.tissue, {fs:15, a:'middle', c:'csv-tb'}) + T(132, 26, f.air, {fs:15, c:'csv-tb'}) + point(186, 62, f.sac, 184, 62, 154, 72, 'sac', {a:'start'}) ;
    [[86, 26], [26, 148], [138, 124], [188, 190], [226, 140]].forEach(function(q, i){ s += I(i + 4, part('link-' + (i + 1), badge(q[0], q[1], f.rows[i].n, 11))); });
    var out = e5pOne(214, 0, s), y = 232;
    f.rows.forEach(function(r, i){ out.s += I(i + 5, badge(18, y + 7, r.n, 11)) + T(38, y + 12, r.t, {fs:15, c:'csv-th'}) + T(38, y + 31, r.cap, {fs:15, c:r.ok ? 'csv-t' : 'ddp-ct'}); y += 45; });
    return foot({h:y - 4, s:out.s}, f.foot);
  };
  CSV_DRAW['dd-ap-10'] = function(f){
    var s = '', SEG = ['M78 62 C92 62 86 34 101 34 C117 34 106 84 122 84 C138 84 128 40 143 40 C156 40 156 66 156 92', 'M156 92 V204 C156 224 182 224 182 204 V176', 'M182 176 V92', 'M182 92 C182 62 188 44 202 44 C218 44 210 84 227 84 C244 84 236 52 256 52 H286', 'M286 52 C298 52 300 60 300 74 V258'], W = [14, 9, 17, 14, 18];
    function line(d, w, c){ return '<path d="' + d + '" class="' + c + '" style="stroke-width:' + w + ';stroke-linecap:butt"/>'; }
    s += I(0, S('M4 124 H356 V248 C356 258 350 266 340 266 H20 C10 266 4 258 4 248 Z', 'e5p-soft')) + T(14, 144, f.salty, {fs:15, c:'csv-tb'});
    s += I(1, line('M4 62 H34', 9, 'e5p-line') + part('cup', L('M74 46 C58 30 30 36 28 62 C30 88 58 94 74 78', 'e5p-line', 5)) + part('tuft', L('M34 62 C40 46 54 46 52 56 C50 66 40 60 46 74 C54 82 64 72 58 64 C54 56 66 52 66 62', 'e5p-tline', 5)));
    SEG.forEach(function(d, i){ s += I(i + 1, part('seg-' + i, line(d, W[i] + 5, 'e5p-line') + line(d, W[i], 'e5p-wline'))); });
    s += I(6, part('urine', A(300, 228, 300, 256, 'e5p-gold', 8)));
    s += I(3, part('take-1', A(122, 86, 122, 114, 'e5p-teal', 9))) + I(4, part('take-3', A(192, 140, 222, 140, 'e5p-teal', 9)));
    s += I(5, part('take-adh', A(290, 212, 260, 212, 'e5p-teal', 9)) + part('take-na', A(310, 102, 338, 102, 'e5p-teal', 8)) + part('lose-k', A(338, 168, 310, 168, 'ddp-coral', 8)));
    s += e5pLab(202, 167, f.nakcl, {a:'start', c:'csv-t'}) + e5pLab(254, 208, f.water, {a:'end', c:'csv-t'}) + T(348, 88, f.na, {fs:15, a:'end', c:'csv-t'}) + T(348, 154, f.k, {fs:15, a:'end', c:'ddp-ct'});
    [[182, 104], [214, 64], [300, 132]].forEach(function(q, i){ s += I(7, part('block-' + (i + 2), e5pPart('cross', q[0], q[1], .3))); });
    s += I(3, badge(62, 22, f.rows[0].n, 10) + badge(96, 102, f.rows[1].n, 10) + badge(182, 134, f.rows[2].n, 10) + badge(227, 107, f.rows[3].n, 10) + badge(300, 192, f.rows[4].n, 10));
    var out = e5pOne(262, 0, s), y = 292;
    f.rows.forEach(function(r, i){ var l = e5pFit(r.cap, 318, 15);
      out.s += I(i + 4, badge(18, y - 5, r.n, 11)) + T(38, y, r.t, {fs:15, c:'csv-th'}) + (r.drug ? e5pPart('cross', 222, y - 5, .24) + T(234, y, r.drug, {fs:15, c:'ddp-ct'}) : '') + T(38, y + 19, l, {fs:15, lh:18}); y += 26 + l.length * 18; });
    return foot({h:y - 16, s:out.s}, f.foot);
  };
  CSV_DRAW['dd-pharm-1'] = function(f){
    var X0 = 30, U = 52, Y0 = 196, V = 62, K = Math.LN2, KA = 14, s = '';
    function one(t){ return t < 0 ? 0 : (Math.exp(-K * t) - Math.exp(-KA * t)) * KA / (KA - K); }
    function lev(t, load){ var v = one(t) * load, n; for (n = 1; n <= 6; n++) v += one(t - n); return v; }
    function line(load){ var p = '', t; for (t = 0; t <= 5.981; t += .02) p += (p ? ' L' : 'M') + r1(X0 + U * t) + ' ' + Math.round((Y0 - V * lev(t, load)) * 100) / 100; return p; }
    s += I(0, part('toxic', R(X0, 10, 318, 27, 'ddp-coralbox', 4)) + part('range', R(X0, 68, 318, 76, 'e5p-white', 4)));
    s += T(X0 + 8, 29, f.toxic, {fs:15, c:'ddp-ct'}) + I(1, part('steady', R(X0 + 4 * U, 68, U, Y0 - 68, 'e5p-soft', 0)));
    s += L('M' + X0 + ' 10 V' + Y0 + ' H350', 'e5p-line', 2.4);
    s += I(3, part('loaded', '<path d="' + line(2) + '" class="e5p-tline" style="stroke-width:2.4;stroke-dasharray:5 6"/>')) + I(2, part('plain', '<path d="' + line(1) + '" class="ddp-trace" style="stroke-width:2.8"/>'));
    var k; for (k = 0; k < 6; k++) s += I(1, part('dose', S('M' + (X0 + U * k - 5) + ' ' + (Y0 + 12) + ' h10 l-5 -10 Z', 'e5p-teal')));
    for (k = 0; k < 6; k++) s += T(X0 + U * k, Y0 + 28, f.ticks[k], {fs:15, a:'middle', c:'csv-tm'});
    s += T(186, Y0 + 46, f.axis, {fs:15, a:'middle', c:'csv-t'});
    var tp = .05, py; while (lev(3 + tp + .005, 1) > lev(3 + tp, 1)) tp += .005;
    py = Y0 - V * lev(3 + tp, 1); var ty = Y0 - V * lev(3.98, 1);
    s += I(5, part('peak', D(r1(X0 + U * (3 + tp)), r1(py), 5, 'e5p-deep')) + part('trough', D(r1(X0 + U * 3.98), r1(ty), 5, 'e5p-deep')));
    s += point(150, 58, f.peak, 169, 55, r1(X0 + U * (3 + tp)), r1(py) - 2, 'peak') + point(152, 180, f.trough, 176, 174, r1(X0 + U * 3.98) - 2, r1(ty) + 2, 'trough');
    var out = e5pOne(246, 0, s), y = 272;
    out.s += '<path d="M10 ' + (y - 5) + ' H36" class="ddp-trace" style="stroke-width:2.8"/>' + T(44, y, f.same, {fs:15}) + '<path d="M10 ' + (y + 16) + ' H36" class="e5p-tline" style="stroke-width:2.4;stroke-dasharray:5 6"/>' + T(44, y + 21, f.load, {fs:15}) + R(12, y + 30, 22, 14, 'e5p-soft', 2) + T(44, y + 42, f.steady, {fs:15}) + R(12, y + 51, 22, 14, 'ddp-body', 2) + T(44, y + 63, f.works, {fs:15});
    y += 90; out.s += T(180, y, f.stop, {fs:16.5, a:'middle', c:'csv-th'}) + I(6, R(4, y + 10, 352, 118, 'e5p-bg', 16));
    f.left.forEach(function(t, i){ var h = 64 / Math.pow(2, i), x = 16 + i * 56; out.s += I(i + 6, part('left-' + i, R(x, y + 106 - h, 46, h, 'e5p-teal', 0))) + T(x + 23, y + 100 - h, t, {fs:15, a:'middle', c:'csv-tb'}) + T(x + 23, y + 122, f.ticks[i], {fs:15, a:'middle', c:'csv-tm'}); });
    out.s += T(180, y + 146, f.axis2, {fs:15, a:'middle', c:'csv-t'});
    return foot({h:y + 150, s:out.s}, f.foot);
  };
  CSV_DRAW['dd-pharm-4'] = function(f){
    var s = '', y = 0;
    function pump(x, m, dig, n){ return part('pump-' + n, S('M' + (x - 30) + ' ' + (m - 22) + ' H' + (x - 21) + ' V' + (m - 8) + ' H' + (x - 3) + ' V' + (m - 22) + ' H' + (x + 30) + ' C' + (x + 35) + ' ' + m + ' ' + (x + 35) + ' ' + (m + 8) + ' ' + (x + 30) + ' ' + (m + 24) + ' H' + (x - 30) + ' C' + (x - 35) + ' ' + (m + 8) + ' ' + (x - 35) + ' ' + m + ' ' + (x - 30) + ' ' + (m - 22) + ' Z', dig ? 'e5p-muted' : 'ddp-bone')); }
    function dig(x, m){ return R(x - 8, m - 8, 16, 16, 'ddp-coral', 2); }
    [f.a, f.b].forEach(function(p, i){
      var top = y + 26, m = top + 76, B = i ? [0, 1, 1, 1] : [0, 0, 0, 1], K = i ? [[24, 34], [170, 26]] : [[22, 34], [72, 22], [104, 40], [140, 20], [178, 40], [214, 18], [262, 18]];
      s += T(8, y + 17, p.t, {fs:16, c:i ? 'ddp-ct' : 'csv-th'}) + I(i * 3, R(4, top, 352, 128, i ? 'ddp-coralbg' : 'e5p-bg', 14) + R(4, m - 8, 352, 18, 'e5p-white', 0) + L('M4 ' + (m - 8) + ' H356 M4 ' + (m + 10) + ' H356', 'e5p-line', 2));
      B.forEach(function(d, j){ var x = 62 + j * 82;
        s += I(i * 3 + 1, pump(x, m, d, i + '-' + j) + (d ? part('dig-on-' + i, dig(x - 12, m - 16)) : ''));
        if (!d) s += I(i * 3 + 2, part('k-in-' + i, A(x - 12, m - 30, x - 12, m + 20, 'ddp-body', 6)) + part('na-out-' + i, A(x + 12, m + 20, x + 12, m - 30, 'e5p-deep', 7))); });
      K.forEach(function(q){ s += part('k-' + i, D(q[0], top + q[1], 7, 'ddp-body')); });
      if (!i) s += part('dig-free', dig(40, top + 20)) + part('dig-free', dig(264, top + 42));
      s += T(348, top + 19, f.out, {fs:15, a:'end', c:'csv-tm'}) + T(348, top + 120, f['in'], {fs:15, a:'end', c:'csv-tm'}) + T(14, top + 120, p.cap, {fs:15, c:'csv-tb'});
      y = top + 134;
    });
    s += I(6, D(14, y + 10, 7, 'ddp-body') + A(32, y + 1, 32, y + 19, 'ddp-body', 6) + A(166, y + 19, 166, y + 1, 'e5p-deep', 6) + dig(278, y + 10)) + T(45, y + 15, f.kk, {fs:15}) + T(179, y + 15, f.nk, {fs:15}) + T(292, y + 15, f.dk, {fs:15});
    y += 46; s += T(180, y, f.which, {fs:16.5, a:'middle', c:'csv-th'}); y += 10;
    [f.down, f.up].forEach(function(g, i){ var x = i ? 184 : 4; s += I(i + 7, R(x, y, 172, 72, i ? 'e5p-bg' : 'ddp-coralbg', 14) + part(i ? 'k-up' : 'k-down', i ? A(x + 20, y + 54, x + 20, y + 16, 'e5p-teal', 10) : A(x + 20, y + 16, x + 20, y + 54, 'ddp-coral', 10))) + e5pLab(x + 42, y + 21, g, {a:'start', c:'csv-t'}); });
    return foot({h:y + 72, s:s}, f.foot);
  };
  CSV_DRAW['dd-pharm-5'] = function(f){
    var X0 = 26, U = 13.4, s = '', C = [[.25, 1.25, 4, 46], [.5, 3, 7, 40], [2, 7, 16, 32]], i;
    function x(h){ return r1(X0 + U * h); }
    for (i = 0; i <= 24; i += 2) s += '<path d="M' + x(i) + ' 12 V312" class="e5p-lead" style="stroke-width:.7;opacity:' + (i % 6 ? .12 : .3) + '"/>';
    f.rows.forEach(function(r, k){
      var b = 78 + k * 74, c = C[k], d;
      if (c) { var a = c[0], p = c[1], e = c[2], h = b - c[3]; d = 'M' + x(a) + ' ' + b + ' C' + x(a + (p - a) * .5) + ' ' + b + ' ' + x(a + (p - a) * .55) + ' ' + h + ' ' + x(p) + ' ' + h + ' C' + x(p + (e - p) * .35) + ' ' + h + ' ' + x(p + (e - p) * .45) + ' ' + b + ' ' + x(e) + ' ' + b + ' Z'; }
      else d = 'M' + x(1) + ' ' + b + ' C' + x(1.8) + ' ' + b + ' ' + x(2) + ' ' + (b - 12) + ' ' + x(3.4) + ' ' + (b - 12) + ' H' + x(24) + ' V' + b + ' Z';
      s += I(k + 1, part('curve-' + k, S(d, 'e5p-teal')) + L('M' + x(0) + ' ' + b + ' H' + x(24), 'e5p-line', 2));
      if (c) s += I(k + 2, part('peak-' + k, D(x(c[1]), b - c[3], 6, 'ddp-coral')));
      var tx = [112, 142, 236, 112][k]; s += T(tx, b - 40 + (k === 3 ? 1 : k === 2 ? -7 : 0), r.t, {fs:15.5, c:'csv-th'}) + e5pLab(tx, b - 21 + (k === 3 ? 1 : k === 2 ? -7 : 0), r.cap, {a:'start', c:'csv-t'});
    });
    f.ticks.forEach(function(t, j){ s += T(x(j * 6), 320, t, {fs:15, a:'middle', c:'csv-tb'}); });
    s += T(x(12), 339, f.axis, {fs:15, a:'middle', c:'csv-t'});
    var out = e5pOne(344, 0, s), y = 372;
    out.s += D(18, y - 5, 6, 'ddp-coral') + T(32, y, f.peak, {fs:15, c:'ddp-ct'}) + T(8, y + 22, f.vary, {fs:15, c:'csv-tm'});
    return foot({h:y + 26, s:out.s}, f.foot);
  };
})();

"use strict";
(function(){
  var at = ddpAt, foot = ddpFoot, part = ddpPart, point = ddpPoint, L = e5pLine, S = e5pShape, D = e5pDot, C = {c:'ddp-ct'};
  function limb(d, w, c){ return L(d, 'e5p-line', w) + L(d, c || 'e5p-wline', w - 4.5); }
  function pairs(rows, y){ return rows.map(function(r, i){ var t = y + i * 47; return e5pIn(i + 5, csvRect(4, t, 172, 42, 'e5p-bg', 10) + csvRect(184, t, 172, 42, 'e5p-bg', 10) + [90, 270].map(function(x, j){ return csvText(x, t + 17, r[0], {fs:15, a:'middle', c:'csv-tm'}) + csvText(x, t + 35, r[j + 1], {fs:15, a:'middle', c:'csv-tb'}); }).join('')); }).join(''); }
  CSV_DRAW['dd-assess-4'] = function(f){
    var out = e5pTwo(f, 200, [1, 1], function(x, i, d){
      var s = S(i ? 'M64 0 C60 20 64 36 64 50 L62 112 C58 134 54 144 40 152 C26 158 12 163 11 172 C10 179 18 180 26 180 H108 C118 180 119 170 117 160 C114 148 116 138 114 124 C112 106 122 86 120 56 C119 36 112 20 114 0' : 'M66 0 C62 20 66 36 66 50 L70 128 C70 142 62 148 46 154 C30 160 14 164 12 172 C11 179 18 180 26 180 H104 C112 180 114 172 110 162 C106 150 104 140 104 128 C104 108 120 86 118 56 C117 36 110 20 112 0', 'ddp-body');
      s += L('M24 180 C30 176 30 169 25 166', 'e5p-line', 2);
      if (!i) {
        s += '<g data-flow="in">' + L('M90 10 V52', 'e5p-sline e5p-teals', 14) + '</g>' + L('M90 66 C90 84 86 104 86 128 C84 148 62 158 38 166', 'e5p-sline e5p-teals', 3);
        s += part('plaque', S('M82 40 C90 46 87 58 88.6 66 L82 74 C80 62 80 50 82 40 Z M98 40 C90 46 93 58 91.4 66 L98 74 C100 62 100 50 98 40 Z', 'ddp-coral'));
        s += e5pArrow(90, 11, 90, 38, 'e5p-white', 5) + part('toe ulcer', D(18, 172, 5.5, 'ddp-coral'));
      } else {
        s += '<g opacity=".75">' + part('stain', S('M62 112 C78 106 100 106 114 118 C115 134 114 146 116 156 C100 164 70 162 46 149 C56 142 60 130 62 112 Z', 'e5p-brown')) + '</g>';
        s += L('M94 8 V34', 'e5p-sline e5p-teals', 8) + part('vein', L('M94 36 C86 44 100 54 94 66 C87 78 99 88 93 100 C90 106 90 110 90 116', 'ddp-cline', 15));
        s += D(94, 142, 8, 'e5p-white') + part('ankle ulcer', D(94, 142, 6, 'ddp-coral')) + e5pArrow(94, 58, 93, 98, 'e5p-white', 5);
      }
      var r = at(x + (i ? 4 : 20), 34, s, d);
      if (!i) r += e5pIn(d + 2, point(x + 36, 66, f.artery, x + 66, 72, x + 103, 90, 'plaque', C) + point(x + 32, 156, f.toe, x + 32, 180, x + 37, 202, 'toe ulcer', C));
      else r += e5pIn(d + 2, point(x + 36, 66, f.vein, x + 62, 72, x + 93, 84, 'vein', C) + point(x + 30, 126, f.ankle, x + 52, 140, x + 95, 175, 'ankle ulcer', C) + point(x + 148, 132, f.stain, x + 140, 155, x + 114, 168, 'stain'));
      return r;
    });
    return foot({h:out.h + 4 + 186, s:out.s + pairs(f.rows, out.h + 2)}, f.foot);
  };
  CSV_DRAW['dd-assess-5'] = function(f){
    var s = '', T = 'e5p-sline e5p-teals', k;
    s += part('lung', S('M164 62 C142 40 114 70 102 130 C93 175 91 214 98 230 C118 214 146 208 166 214 C171 180 169 150 169 112 Z', 'ddp-body') + S('M196 62 C218 40 246 70 258 130 C267 175 269 214 262 230 C242 214 226 210 212 210 C220 188 206 166 194 154 C191 138 191 124 191 112 Z', 'ddp-body'));
    s += L('M148 126 C140 138 136 152 134 172 M148 126 C138 126 130 120 126 108 M134 172 L122 192 M134 172 L146 192 M218 120 C228 132 234 146 236 166 M218 120 C228 116 234 108 236 96 M236 166 L228 184 M236 166 L248 188', T, 4.5);
    s += part('bronchi', L('M180 96 C172 104 158 110 148 126 M180 96 C192 102 206 108 218 120', T, 9)) + part('trachea', L('M180 46 V96', T, 14)) + part('upper airway', S('M170 10 H190 L194 26 L188 44 H172 L166 26 Z', 'e5p-deep'));
    for (k = 0; k < 4; k++) s += L('M175 ' + (54 + k * 10) + ' H185', 'e5p-wline', 1.8);
    s += part('air sacs', [[122, 196], [113, 202], [126, 205], [146, 196], [140, 203], [228, 189], [222, 196], [234, 197], [248, 193], [243, 201], [254, 201]].map(function(q){ return D(q[0], q[1], 5.5, 'ddp-coralsoft'); }).join(''));
    s = at(0, 24, s, 1);
    s += csvText(14, 26, f.norm, {fs:15, c:'csv-th'}) + csvText(346, 26, f.add, {fs:15, a:'end', c:'ddp-ct'});
    s += e5pIn(3, point(46, 80, f.n[0], 82, 76, 178, 94, 'trachea') + point(44, 132, f.n[1], 78, 138, 157, 138, 'bronchi') + point(42, 212, f.n[2], 76, 207, 108, 200, 'lung'));
    s += e5pIn(5, point(312, 60, f.a[0], 282, 55, 186, 50, 'upper airway', C) + point(314, 122, f.a[1], 282, 118, 212, 137, 'bronchi', C) + point(314, 168, f.a[2], 282, 164, 236, 180, 'small airway', C) + point(314, 218, f.a[3], 282, 214, 250, 221, 'air sacs', C));
    s = s.replace('<path d="M148 126 C140', '<path data-part="small airway" d="M148 126 C140');
    var out = e5pOne(260, 0, s), y = 292, i;
    function cut(i){ var w = '<g data-cut="' + i + '">';
      if (i === 0) return w + D(0, 0, 18, 'e5p-deep') + D(0, 0, 14, 'ddp-coralsoft') + S('M0 -9 C4 -3 4 3 0 9 C-4 3 -4 -3 0 -9 Z', 'e5p-white') + '</g>';
      if (i === 1) return w + D(0, 0, 18, 'e5p-deep') + D(0, 0, 14, 'e5p-white') + S('M-13.5 2 C-8 -2 -5 5 0 1 C5 -3 9 4 13.5 1 A13.7 13.7 0 0 1 -13.5 2 Z', 'ddp-coral') + '</g>';
      if (i === 2) return w + D(0, 0, 18, 'e5p-deep') + D(0, 0, 14, 'ddp-coralsoft') + D(0, 0, 5, 'e5p-white') + '</g>';
      return w + [[0, -9], [-10, 8], [10, 8]].map(function(q){ return D(q[0], q[1], 10, 'e5p-white') + S('M' + (q[0] - 10) + ' ' + q[1] + ' C' + (q[0] - 4) + ' ' + (q[1] - 3) + ' ' + (q[0] + 4) + ' ' + (q[1] + 3) + ' ' + (q[0] + 10) + ' ' + q[1] + ' A10 10 0 0 1 ' + (q[0] - 10) + ' ' + q[1] + ' Z', 'ddp-coral') + '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="10" class="e5p-line" style="stroke-width:2.6"/>'; }).join('') + '</g>'; }
    f.rows.forEach(function(r, i){ var l = e5pFit(r[1], 232, 15); out.s += at(24, y + 12, cut(i), i + 4, i === 3 ? ' scale(.86)' : '') + csvText(50, y + 17, r[0], {fs:15, c:'ddp-ct'}) + csvText(122, y + 8, l, {fs:15, lh:18}); y += 46; });
    return foot({h:y - 14, s:out.s}, f.foot);
  };
  CSV_DRAW['dd-assess-6'] = function(f){
    var out = e5pTwo(f, 196, [1, 1], function(x, i, d){ var s, r;
      if (!i) {
        s = S('M72 56 V74 C60 84 32 82 22 104 L20 170 H152 L150 104 C140 82 112 84 100 74 V56 Z', 'ddp-body') + D(86, 39, 20, 'ddp-body') + D(79, 35, 2.4, 'e5p-deep') + D(93, 35, 2.4, 'e5p-deep') + part('mouth', '<ellipse cx="86" cy="46" rx="6" ry="4" class="e5p-deep"/>');
        s += part('muscles', S('M74 60 L84 84 L79 86 C76 78 73 70 72 62 Z M98 60 L88 84 L93 86 C96 78 99 70 100 62 Z', 'ddp-coral') + S('M70 76 C58 86 42 84 30 94 C44 92 60 94 74 87 Z M102 76 C114 86 130 84 142 94 C128 92 112 94 98 87 Z', 'ddp-coralsoft'));
        s += L('M86 94 V140', 'e5p-line', 5);
        [0, 1, 2, 3].forEach(function(k){ var y = 98 + k * 12; s += L('M84 ' + y + ' C66 ' + (y + 4) + ' 52 ' + (y + 3) + ' 42 ' + (y - 4) + ' M88 ' + y + ' C106 ' + (y + 4) + ' 120 ' + (y + 3) + ' 130 ' + (y - 4), 'ddp-clav', 4); });
        s += part('between ribs', [0, 1, 2].map(function(k){ var y = 104 + k * 12; return L('M76 ' + (y + 1) + ' C66 ' + (y + 3) + ' 56 ' + (y + 2) + ' 48 ' + (y - 2) + ' M96 ' + (y + 1) + ' C106 ' + (y + 3) + ' 116 ' + (y + 2) + ' 124 ' + (y - 2), 'ddp-cline', 3.4); }).join(''));
        r = at(x + 6, 50, s, d) + e5pIn(d + 2, point(x + 35, 52, f.neck, x + 48, 93, x + 83, 122, 'muscles', C) + point(x + 141, 52, f.talk, x + 128, 75, x + 95, 96, 'mouth', C) + point(x + 92, 214, f.ribs, x + 82, 200, x + 68, 180, 'between ribs', C));
      } else {
        s = limb('M62 102 C48 106 42 116 48 130 M110 102 C124 106 130 116 124 130', 16) + limb('M72 148 C56 150 54 162 62 168 M100 148 C116 150 118 162 110 168', 17) + S('M62 90 C54 110 56 138 62 152 C76 160 96 160 110 152 C116 138 118 110 110 90 Z', 'ddp-body') + S('M60 138 C76 142 96 142 112 138 L110 152 C96 160 76 160 62 152 Z', 'e5p-teal');
        s += D(86, 56, 35, 'ddp-body') + D(74, 52, 3, 'e5p-deep') + D(98, 52, 3, 'e5p-deep') + part('nostrils', S('M86 54 C88 60 94 60 94 65 C93 69 88 67 86 66 C84 67 79 69 78 65 C78 60 84 60 86 54 Z', 'ddp-coral')) + '<ellipse cx="86" cy="76" rx="5" ry="3.4" class="e5p-deep"/>';
        s += part('chest', L('M80 102 C74 105 69 105 65 101 M92 102 C98 105 103 105 107 101 M80 112 C74 115 69 115 64 111 M92 112 C98 115 103 115 108 111 M70 126 C80 119 92 119 102 126', 'ddp-cline', 3.4));
        r = at(x - 12, 46, s, d) + e5pIn(d + 2, point(x + 33, 48, f.nose, x + 36, 71, x + 67, 110, 'nostrils', C) + e5pLab(x + 148, 60, f.bob, C) + e5pArrow(x + 148, 100, x + 148, 84, 'ddp-coral', 4) + e5pArrow(x + 148, 100, x + 148, 116, 'ddp-coral', 4) + point(x + 147, 172, f.chest, x + 128, 164, x + 94, 158, 'chest', C)); }
      return r;
    });
    var y = out.h + 4, s = out.s + e5pIn(4, csvRect(4, y, 352, 108, 'e5p-bg', 14) + csvRect(216, y, 140, 108, 'ddp-coralbg', 14) + csvRect(216, y, 20, 108, 'ddp-coralbg', 0));
    s += e5pIn(5, '<path d="M14 ' + (y + 34) + ' H208 C244 ' + (y + 34) + ' 250 ' + (y + 96) + ' 340 ' + (y + 98) + '" class="e5p-tline" style="stroke-width:5" data-curve="spo2"/>' + '<path d="M14 ' + (y + 94) + ' C60 ' + (y + 92) + ' 80 ' + (y + 52) + ' 200 ' + (y + 48) + ' C240 ' + (y + 46) + ' 290 ' + (y + 54) + ' 340 ' + (y + 74) + '" class="ddp-cline" style="stroke-width:5" data-curve="effort"/>');
    s += csvText(16, y + 24, f.spo2, {fs:15, c:'csv-th'}) + csvText(106, y + 82, f.effort, {fs:15, c:'ddp-ct'}) + csvText(348, y + 24, f.tires, {fs:15, a:'end', c:'ddp-ct'});
    y += 128; var a = e5pFit(f.e, 176, 15), b = e5pFit(f.l, 176, 15);
    s += csvText(90, y, f.early, {fs:16, a:'middle', c:'csv-th'}) + csvText(270, y, f.late, {fs:16, a:'middle', c:'ddp-ct'}) + csvText(90, y + 19, a, {fs:15, a:'middle', lh:18}) + csvText(270, y + 19, b, {fs:15, a:'middle', lh:18});
    return foot({h:y + 8 + Math.max(a.length, b.length) * 18, s:s}, f.foot);
  };
  CSV_DRAW['dd-assess-7'] = function(f){
    var out = e5pTwo(f, 196, [1, 1], function(x, i, d){
      var s = limb('M50 104 L46 170 L40 182 M70 104 L74 170 L80 182', 17) + S('M36 46 C44 38 76 38 84 46 C86 64 80 90 80 112 C72 118 48 118 40 112 C40 90 34 64 36 46 Z', 'ddp-body') + S('M53 30 H67 V42 H53 Z', 'ddp-body') + D(60, 20, 15, 'ddp-body') + L('M54 19 H57 M63 19 H66', 'e5p-line', 2);
      var A = i ? 'M37 52 C32 74 28 92 27 112 M83 52 C88 74 92 92 93 112' : 'M37 52 C30 66 28 78 30 88 L53 68 M83 52 C90 66 92 78 90 88 L67 68';
      s += L(A, 'e5p-line', 15) + '<g data-arms="' + i + '">' + L(A, 'ddp-cline', 10) + '</g>';
      if (!i) s += D(54, 67, 7.5, 'e5p-line') + D(66, 67, 7.5, 'e5p-line') + D(54, 67, 7, 'ddp-coral') + D(66, 67, 7, 'ddp-coral');
      else s += '<g data-thumbs="1">' + limb('M29 116 L36 124', 8, 'ddp-cline') + limb('M91 116 L84 124', 8, 'ddp-cline') + '</g>' + limb('M27 114 L26 128', 12, 'ddp-cline') + limb('M93 114 L94 128', 12, 'ddp-cline') + L('M12 122 C12 140 20 145 29 143 M108 122 C108 140 100 145 91 143', 'e5p-line', 2.6) + '<g data-turn="1">' + S('M28 137 L37 141 L29 148 Z', 'e5p-deep') + S('M92 137 L83 141 L91 148 Z', 'e5p-deep') + '</g>';
      var b = part('stem' + i, S('M5 12 C7 20 10 26 9 38 H18 C19 26 20 18 20 10 Z', i ? 'ddp-coral' : 'ddp-mint')) + S('M16 14 C26 8 34 12 31 20 C28 27 19 24 16 20 Z', 'ddp-mint') + part('cerebrum' + i, S('M-24 8 C-32 2 -30 -12 -22 -16 C-16 -26 2 -28 12 -23 C26 -22 36 -10 33 2 C32 10 24 12 16 12 C8 14 2 12 -2 10 C-8 14 -18 14 -24 8 Z', i ? 'ddp-mint' : 'ddp-coralsoft')) + L('M-16 -8 C-10 -12 -6 -6 -1 -10 M4 -14 C10 -16 14 -10 20 -12 M-10 2 C-2 -2 8 2 16 -2', 'e5p-tline', 1.8);
      var r = at(x - 4, 36, s, d, ' scale(.96)') + at(x + 131, 74, b, d + 1);
      return r + e5pIn(d + 2, point(x + 133, 176, i ? f.stem : f.above, x + 138, 161, i ? x + 144 : x + 128, i ? 106 : 78, (i ? 'stem' : 'cerebrum') + i, C));
    });
    var y = out.h + 2, s = out.s;
    function eye(x, y, r, n){ return '<g transform="translate(' + x + ' ' + y + ')">' + S('M-27 0 C-15 -19 15 -19 27 0 C15 19 -15 19 -27 0 Z', 'e5p-onblood') + D(0, 0, 13, 'e5p-teal') + '<circle r="' + r + '" class="e5p-onpus" data-pupil="' + n + '"/>' + L('M-27 0 C-15 -19 15 -19 27 0 C15 19 -15 19 -27 0 Z', 'e5p-line', 2.6) + '</g>'; }
    [[4, f.eq, f.eqc, 5, 5], [184, f.un, f.unc, 5, 11]].forEach(function(q, i){ var l = e5pFit(q[2], 168, 15);
      s += e5pIn(4 + i, csvRect(q[0], y, 172, 74, i ? 'ddp-coralbg' : 'e5p-bg', 14)) + csvText(q[0] + 86, y + 20, q[1], {fs:15.5, a:'middle', c:i ? 'ddp-ct' : 'csv-th'}) + eye(q[0] + 50, y + 48, q[3], i + 'a') + eye(q[0] + 122, y + 48, q[4], i + 'b') + csvText(q[0] + 86, y + 92, l, {fs:15, a:'middle', lh:18}); });
    return foot({h:y + 80 + e5pFit(f.unc, 168, 15).length * 18, s:s}, f.foot);
  };
  CSV_DRAW['dd-assess-8'] = function(f){
    var FT = 'M76 8 C74 40 78 62 62 76 C48 86 34 88 27 94 C22 100 24 110 32 111 H92 C104 111 106 100 102 90 C98 78 100 40 101 8';
    var out = e5pThree(f.cols, 128, [0, 0, 1], function(x, i, d){ var s;
      if (!i) s = S('M58 118 C43 118 38 106 40 94 C42 80 31 70 29 56 C27 42 42 34 58 35 C76 32 91 38 89 54 C88 68 78 78 79 92 C80 108 73 118 58 118 Z', 'ddp-body') + [[78, 21, 9], [61, 22, 7], [48, 25, 6.3], [37, 31, 5.6], [28, 39, 5]].map(function(q, k){ return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + q[2] + '" class="ddp-body"' + (k ? '' : ' data-part="big toe"') + '/>'; }).join('')
        + '<path d="M55 108 C46 98 50 84 42 68 C36 54 44 46 56 47 C62 47 66 47 70 47" class="e5p-tline" style="stroke-width:5" data-stroke="sole"/>' + S('M68 38 L82 47 L68 56 Z', 'e5p-teal');
      else s = (i === 2 ? limb('M34 100 L10 86 M34 101 L7 97 M34 103 L8 108', 9) : limb('M36 100 C24 98 16 104 15 114', 9)) + S(FT, 'ddp-body') + '<g data-toe="' + i + '">' + limb(i === 2 ? 'M38 94 C28 90 22 78 20 60' : 'M38 99 C26 96 19 102 18 113', 14, i === 2 ? 'ddp-cline' : 'e5p-tline') + '</g>' + (i === 2 ? e5pArrow(40, 72, 36, 46, 'ddp-coral', 6) : e5pArrow(42, 76, 22, 92, 'e5p-teal', 6));
      return at(x + (i ? 3 : 0), 32, s, d);
    });
    var y = out.h + 16, s = out.s + csvText(180, y, f.relay, {fs:16, a:'middle', c:'csv-th'});
    y += 10; s += e5pIn(5, csvRect(4, y, 352, 82, 'e5p-bg', 14));
    s += e5pIn(6, '<g data-relay="up">' + e5pArrow(72, y + 32, 154, y + 32, 'ddp-coral', 7) + '</g><g data-relay="low">' + e5pArrow(206, y + 32, 284, y + 32, 'e5p-teal', 7) + '</g>' + e5pPart('brain', 42, y + 32, .78) + part('cord', csvRect(166, y + 8, 28, 48, 'ddp-bone', 9) + L('M180 ' + (y + 11) + ' V' + (y + 53), 'e5p-sline e5p-teals', 8)) + S('M290 ' + (y + 32) + ' C300 ' + (y + 12) + ' 324 ' + (y + 12) + ' 346 ' + (y + 32) + ' C324 ' + (y + 52) + ' 300 ' + (y + 52) + ' 290 ' + (y + 32) + ' Z', 'ddp-musc') + L('M300 ' + (y + 32) + ' H336 M304 ' + (y + 25) + ' H330 M304 ' + (y + 39) + ' H330', 'ddp-fiber', 1.8));
    s += csvText(42, y + 73, f.brain, {fs:15, a:'middle', c:'csv-tb'}) + csvText(180, y + 73, f.cord, {fs:15, a:'middle', c:'csv-tb'}) + csvText(318, y + 73, f.muscle, {fs:15, a:'middle', c:'csv-tb'}) + csvText(113, y + 21, f.up, {fs:15, a:'middle', c:'ddp-ct'}) + csvText(244, y + 21, f.low, {fs:15, a:'middle', c:'csv-th'});
    y += 101; var a = e5pFit(f.upc, 172, 15), b = e5pFit(f.lowc, 172, 15);
    s += csvText(90, y, f.upt, {fs:15.5, a:'middle', c:'ddp-ct'}) + csvText(90, y + 19, a, {fs:15, a:'middle', lh:18}) + csvText(270, y, f.lowt, {fs:15.5, a:'middle', c:'csv-th'}) + csvText(270, y + 19, b, {fs:15, a:'middle', lh:18});
    y += 24 + Math.max(a.length, b.length) * 18 + 8; s += csvText(180, y, f.scale, {fs:16, a:'middle', c:'csv-th'}); y += 9;
    f.g.forEach(function(g, i){ var x = 4 + i * 71, n = i === 2; s += e5pIn(7, csvRect(x, y, 68, 46, n ? 'e5p-teal' : i === 4 ? 'ddp-coralbg' : 'e5p-bg', 10)) + csvText(x + 34, y + 20, g[0], {fs:16.5, a:'middle', c:n ? 'csv-tw' : i === 4 ? 'ddp-ct' : 'csv-th'}) + csvText(x + 34, y + 38, g[1], {fs:15, a:'middle', c:n ? 'csv-tw' : 'csv-t'}); });
    return foot({h:y + 48, s:s}, f.foot);
  };
  CSV_DRAW['dd-assess-9'] = function(f){
    var s = '';
    s += S('M98 34 C92 70 98 100 101 126 C103 158 92 190 90 226 L88 292 H272 L270 226 C268 190 257 158 259 126 C262 100 268 70 262 34', 'ddp-body');
    s += L('M118 238 V160 C118 146 128 146 140 150 C160 158 200 158 224 150 C238 144 245 146 245 160 V222', 'e5p-sline e5p-softs', 15) + part('sigmoid', L('M245 222 C247 244 232 254 218 244 C204 236 194 246 188 258 C184 268 181 274 181 284', 'e5p-sline e5p-softs', 15));
    s += L('M142 188 C154 176 168 196 180 186 C194 176 206 196 218 186 M142 208 C154 196 168 216 180 206 C194 196 206 216 218 206 M148 228 C160 218 170 236 184 226', 'e5p-tline', 3);
    s += part('appendix', L('M124 247 C134 250 138 258 136 268', 'ddp-cline', 7));
    s += part('spleen', S('M245 76 C258 84 259 112 247 124 C238 114 236 90 245 76 Z', 'e5p-deep'));
    s += part('stomach', S('M194 48 H202 C202 62 206 66 212 64 C228 60 238 76 236 96 C234 118 214 132 192 130 C186 130 182 126 183 118 C190 120 202 112 202 98 C202 84 194 66 194 48 Z', 'ddp-mint'));
    s += part('gallbladder', S('M150 112 C158 114 164 128 162 138 C159 148 147 148 145 138 C143 128 145 114 150 112 Z', 'e5p-teal')) + part('liver', S('M106 78 C114 58 152 58 180 66 C198 70 208 74 206 79 C192 88 180 94 168 108 C152 126 126 136 109 130 C102 114 102 92 106 78 Z', 'ddp-plac'));
    s += '<path d="M180 54 V288 M94 172 H266" class="e5p-ring" data-cross="navel"/>' + D(180, 172, 5, 'ddp-body');
    s = e5pIn(1, s) + csvText(14, 26, f.right, {fs:15, c:'csv-tb'}) + csvText(346, 26, f.left, {fs:15, a:'end', c:'csv-tb'});
    [[46, 54], [314, 54], [46, 200], [314, 200]].forEach(function(q, i){ s += e5pLab(q[0], q[1], f.q[i], {c:'csv-th'}); });
    s += e5pIn(3, point(40, 108, f.o[0], 60, 103, 110, 100, 'liver') + point(46, 142, f.o[1], 87, 138, 152, 134, 'gallbladder') + point(44, 262, f.o[2], 76, 257, 135, 262, 'appendix', C) + point(314, 102, f.o[3], 284, 97, 224, 92, 'stomach') + point(312, 142, f.o[4], 286, 137, 250, 110, 'spleen') + point(314, 250, f.o[5], 284, 250, 222, 246, 'sigmoid'));
    var out = e5pOne(292, 0, s), y = 320; s = out.s + csvText(180, y, f.order, {fs:16, a:'middle', c:'csv-th'}); y += 10;
    f.steps.forEach(function(t, i){ var x = 4 + i * 91, cx = x + 44, cy = y + 31, p;
      p = i === 0 ? e5pPart('eye', cx, cy, .8) : i === 1 ? L('M-14 -18 V-8 C-14 4 4 4 4 -8 V-18 M-5 1 V8 C-5 20 14 20 14 8 V2', 'e5p-line', 3) + D(14, -3, 7, 'e5p-teal') + D(-14, -18, 2.6, 'e5p-deep') + D(4, -18, 2.6, 'e5p-deep') : i === 2 ? limb('M-22 12 H14', 11) + limb('M20 -20 C8 -22 2 -14 1 -2', 11, 'e5p-tline') + L('M-10 -2 L-14 -8 M11 0 L16 -5', 'e5p-tline', 2.4) : e5pPart('hand', cx, cy, .7);
      s += e5pIn(i + 4, csvRect(x, y, 79, 80, i === 1 ? 'ddp-mint' : 'e5p-bg', 12) + (i === 1 || i === 2 ? '<g transform="translate(' + cx + ' ' + cy + ')">' + p + '</g>' : p) + ddpBadge(x + 12, y + 13, f.n[i], 10)) + csvText(x + 39.5, y + 72, t, {fs:15, a:'middle', c:'csv-tb'}) + (i < 3 ? e5pArrow(x + 80, y + 44, x + 90, y + 44, 'e5p-deep', 4.5) : ''); });
    return foot({h:y + 82, s:s}, f.foot);
  };
  CSV_DRAW['dd-assess-10'] = function(f){
    var N = ['epi', 'derm', 'fat', 'musc'], y = 34, s = '', wide = [6, 22, 28, 26, 24], t = y, ly = [];
    function layers(x, y, w, hs, tag){ var q = y, r = ''; hs.forEach(function(h, i){ r += '<g data-layer="' + tag + i + '">' + (i < 4 ? csvRect(x, q, w, h + .5, 'ddp-' + N[i], 0) : csvRect(x + 1, q, w - 2, h, 'ddp-bone', 6)) + '</g>'; q += h; }); return r; }
    s += e5pIn(0, layers(4, y, 352, wide, 'top'));
    s += e5pIn(1, part('hard', S('M92 ' + (y + 82) + ' C100 ' + (y + 50) + ' 200 ' + (y + 50) + ' 208 ' + (y + 82) + ' Z', 'ddp-coral')) + S('M128 ' + (y + 82) + ' C134 ' + (y + 66) + ' 166 ' + (y + 66) + ' 172 ' + (y + 82) + ' Z', 'e5p-red')) + e5pIn(1, e5pArrow(150, 4, 150, 32, 'e5p-deep', 9));
    s += csvText(138, 22, f.press, {fs:15, a:'end', c:'csv-tb'}) + csvText(84, y + 74, f.hard, {fs:15, a:'end', c:'ddp-on'}) + ddpLead('M330 ' + (y - 8) + ' V' + (y + 3)) + csvText(352, y - 13, f.layers[0], {fs:15, a:'end', c:'csv-tb'});
    wide.forEach(function(h, i){ if (i) s += csvText(348, t + h / 2 + 5.4, f.layers[i], {fs:15, a:'end', c:i < 4 ? 'ddp-on' : 'csv-tb'}); t += h; });
    y = t + 12; var top = y, SM = [6, 16, 24, 20, 18], W = 'e5p-white', low = 0;
    f.st.forEach(function(c, i){ var x = 4 + (i % 3) * 120, k, a = '', l = e5pFit(c.cap, 116, 15);
      if (i === 3) top = low + 8;
      y = top; k = y + 24;
      a = layers(0, 0, 112, SM, i);
      if (i === 0) a += S('M26 0 H86 C84 10 72 14 56 14 C40 14 28 10 26 0 Z', 'ddp-coral');
      if (i === 1) a += '<g data-wound="1">' + S('M28 -1 H84 C80 12 68 14 56 14 C44 14 32 12 28 -1 Z', W) + '</g>' + L('M30 4 C36 13 46 14.5 56 14.5 C66 14.5 76 13 82 4', 'ddp-cline', 2.6);
      if (i === 2) a += '<g data-wound="2">' + S('M22 -1 H90 C88 24 80 38 56 38 C32 38 24 24 22 -1 Z', W) + '</g>' + L('M23 6 C26 28 34 38.5 56 38.5 C78 38.5 86 28 89 6', 'ddp-cline', 2.6);
      if (i === 3) a += '<g data-wound="3">' + S('M18 -1 H94 C92 36 84 67 56 67 C28 67 20 36 18 -1 Z', W) + '</g>' + L('M18.5 6 C21 42 30 64 46 67 M93.5 6 C91 42 82 64 66 67', 'ddp-cline', 2.6);
      if (i === 4) a += S('M20 -1 H92 C90 34 80 58 56 58 C32 58 22 34 20 -1 Z', 'e5p-gold') + '<g data-wound="4">' + S('M20 -.5 C34 -1.5 78 -1.5 92 -.5 C91 8 86 16 74 13 C62 18 50 10 38 15 C28 16 21 8 20 -2 Z', 'e5p-dark') + '</g>' + L('M36 26 C44 32 52 24 60 30 M46 42 C54 46 60 38 68 42', 'e5p-wline', 2);
      if (i === 5) a += '<g data-wound="5">' + S('M26 66 C16 40 34 12 56 10 C78 12 96 40 86 66 Z', 'e5p-red') + '</g>' + S('M34 0 H78 L74 6 H38 Z', 'e5p-red');
      s += csvText(x + 56, y + 16, c.t, {fs:15.5, a:'middle', c:'ddp-ct'}) + at(x, k, a, i + 2) + csvText(x + 56, k + 102, l, {fs:15, a:'middle', lh:18}); low = Math.max(low, k + 102 + l.length * 18 - 8); });
    return foot({h:low - 2, s:s}, f.foot);
  };
  CSV_DRAW['dd-found-1'] = function(f){
    var s = '', HY = 102, k;
    s += L('M104 70 V156 M104 156 H166 M108 158 V222 M160 158 V222', 'e5p-mline', 7) + part('chair back', L('M104 70 V150', 'e5p-mline', 8));
    s += part('table', csvRect(176, 125, 96, 10, 'e5p-deep', 3)) + csvRect(256, 135, 6, 87, 'e5p-deep', 1) + L('M60 225 H300', 'e5p-mline', 3);
    s += limb('M126 146 H186 V206', 24) + part('foot', S('M174 203 H198 C208 208 220 210 221 218 C221 222 218 223 214 223 H174 Z', 'ddp-body'));
    s += S('M110 84 C112 74 140 74 144 86 C148 110 144 138 142 158 H112 C106 140 106 104 110 84 Z', 'ddp-body') + csvRect(120, 62, 15, 16, 'ddp-body', 0) + D(129, 46, 20, 'ddp-body') + D(139, 42, 2.4, 'e5p-deep') + L('M140 53 H145', 'e5p-line', 2.4);
    s += limb('M134 88 L178 116 H226', 17) + part('heart', '<g transform="translate(122 ' + HY + ') scale(.34)">' + S('M0 28 C-19 15 -29 4 -29 -8 C-29 -19 -21 -26 -13 -26 C-7 -26 -2 -22 0 -17 C2 -22 7 -26 13 -26 C21 -26 29 -19 29 -8 C29 4 19 15 0 28 Z', 'ddp-coral') + '</g>');
    s += '<path d="M132 ' + HY + ' H264" class="e5p-ring"/>' + '<g transform="translate(156 ' + HY + ') rotate(32.5)">' + part('cuff', csvRect(-13, -12, 26, 24, 'e5p-teal', 4)) + '</g>' + L('M168 112 C186 126 212 96 246 110', 'e5p-line', 2.4) + e5pPart('gauge', 256, 117, .6);
    s += '<path d="M132 ' + HY + ' H148" class="e5p-ring"/>';
    s = e5pIn(1, s) + e5pIn(3, point(46, 92, f.back, 84, 96, 103, 100, 'chair back') + point(190, 54, f.cuff, 184, 60, 160, 96, 'cuff', {c:'csv-th'}) + csvText(269, 107, f.heart, {fs:15, c:'ddp-ct'}) + point(316, 152, f.arm, 282, 152, 246, 132, 'table') + point(292, 210, f.feet, 260, 206, 212, 215, 'foot'));
    var out = e5pOne(228, 0, s), y = out.h + 20; s = out.s + csvText(180, y, f.size, {fs:16, a:'middle', c:'csv-th'});
    var c = e5pThree(f.cols, 84, [1, 0, 1], function(x, i, d){ var p = [.5, .8, 1][i], R = 31, a = Math.PI * p, x1 = R * Math.sin(a), y1 = -R * Math.cos(a);
      return at(x + 56, 72, D(0, 0, 25, 'ddp-body') + D(0, 0, 7, 'ddp-bone') + D(0, -15, 3.6, 'ddp-coral') + '<circle r="38" class="e5p-line" style="stroke-width:2"/>' + '<path data-wrap="' + i + '" d="' + (p === 1 ? 'M0 -31 A31 31 0 1 1 -.01 -31' : 'M' + (-x1).toFixed(2) + ' ' + y1.toFixed(2) + ' A31 31 0 ' + (p > .5 ? 1 : 0) + ' 1 ' + x1.toFixed(2) + ' ' + y1.toFixed(2)) + '" class="' + (i === 1 ? 'e5p-tline' : 'ddp-cline') + '" style="stroke-width:9;stroke-linecap:butt"/>', d); });
    s += '<g transform="translate(0 ' + (y + 6) + ')">' + c.s + '</g>';
    return foot({h:y + 6 + c.h, s:s}, f.foot);
  };
  CSV_DRAW['dd-found-2'] = function(f){
    var s = '', H = 'translate(176 132) rotate(30)';
    s += L('M60 168 H326 M176 136 V166 M300 136 V166', 'e5p-mline', 6) + D(76, 180, 8, 'e5p-deep') + D(310, 180, 8, 'e5p-deep');
    s += part('frame', '<g transform="' + H + '">' + csvRect(-124, -4, 124, 8, 'e5p-deep', 3) + '</g>') + csvRect(172, 128, 158, 8, 'e5p-deep', 3);
    s += '<g transform="' + H + '">' + csvRect(-124, -19, 126, 14, 'ddp-mint', 5) + '</g>' + csvRect(170, 113, 160, 14, 'ddp-mint', 5);
    s += limb('M176 103 H306', 20) + L('M308 92 V104', 'e5p-line', 10) + '<g transform="' + H + '">' + csvRect(-122, -34, 34, 14, 'e5p-white', 6) + S('M-84 -42 C-60 -48 -20 -46 2 -36 L8 -19 H-84 Z', 'ddp-body') + D(-102, -40, 16, 'ddp-body') + '</g>';
    s += limb('M110 66 L146 84 L172 88', 14) + part('cuff', '<g transform="translate(163 87) rotate(8)">' + csvRect(-7, -10, 14, 20, 'e5p-teal', 4) + '</g>') + limb('M176 89 H182', 12);
    s += '<path data-strap="1" d="M161 96 C156 108 150 112 143 113" class="e5p-tline" style="stroke-width:5"/>' + L('M143 113 C132 126 128 134 136 136 C144 137 146 124 143 113 M143 113 L154 130', 'e5p-tline', 4);
    s += part('rail', L('M214 126 V78 H306 V126 M214 94 H306 M237 78 V126 M260 78 V126 M283 78 V126', 'e5p-mline', 4.5)) + e5pIn(4, e5pPart('cross', 260, 88, .5, {c:'ddp-coral'}));
    s = e5pIn(1, s) + e5pIn(3, point(54, 138, f.frame, 84, 128, 108, 94, 'frame', {c:'csv-th'}) + point(204, 32, f.wrist, 192, 54, 165, 80, 'cuff') + point(306, 32, f.rail, 300, 54, 290, 77, 'rail', C));
    var out = e5pOne(188, 0, s), y = out.h + 4;
    var t = e5pTwo(f, 110, [1, 0], function(x, i, d){ var r;
      if (!i) { r = csvRect(x + 8, 88, 86, 24, 'ddp-mint', 6) + csvRect(x + 8, 113, 86, 7, 'e5p-deep', 2) + L('M' + (x + 118) + ' 42 V88', 'e5p-ring') + '<path d="M' + (x + 118) + ' 44 V86" class="e5p-ring" data-railup="1"/>' + D(x + 118, 48, 5, 'e5p-muted') + L('M' + (x + 118) + ' 90 V132', 'e5p-mline', 7);
        r += D(x + 52, 72, 14, 'ddp-body') + '<circle cx="' + (x + 52) + '" cy="72" r="18" class="ddp-cline" style="stroke-width:5"/>' + '<path data-tight="1" d="M' + (x + 69) + ' 77 L' + (x + 118) + ' 96" class="ddp-cline" style="stroke-width:4.5"/>' + D(x + 118, 96, 6, 'ddp-coral') + e5pArrow(x + 138, 50, x + 138, 96, 'ddp-coral', 7);
        return e5pIn(d, r) + e5pLab(x + 145, 114, f.down, C); }
      r = D(x + 46, 76, 33, 'ddp-mint') + '<circle cx="' + (x + 46) + '" cy="76" r="33" class="e5p-tline" style="stroke-width:6" data-cuffring="1"/>' + D(x + 46, 84, 19, 'ddp-body') + '<g data-fingers="1">' + D(x + 38.6, 56.5, 6.6, 'e5p-deep') + D(x + 53.4, 56.5, 6.6, 'e5p-deep') + '</g>';
      r += csvRect(x + 96, 78, 68, 9, 'e5p-deep', 3) + L('M' + (x + 128) + ' 38 V74 M' + (x + 122) + ' 76 V90 M' + (x + 134) + ' 76 V90', 'e5p-tline', 5) + L('M' + (x + 128) + ' 68 C' + (x + 112) + ' 48 ' + (x + 96) + ' 60 ' + (x + 110) + ' 68 C' + (x + 116) + ' 71 ' + (x + 122) + ' 70 ' + (x + 128) + ' 68 L' + (x + 150) + ' 58', 'e5p-tline', 4.5) + csvRect(x + 121, 62, 14, 12, 'e5p-teal', 4);
      return e5pIn(d, r) + csvText(x + 46, 132, f.fit, {fs:15, a:'middle', c:'csv-tb'}) + csvText(x + 130, 132, f.knot, {fs:15, a:'middle', c:'csv-tb'});
    });
    return foot({h:y + t.h, s:out.s + '<g transform="translate(0 ' + y + ')">' + t.s + '</g>'}, f.foot);
  };
  CSV_DRAW['dd-found-5'] = function(f){
    var out = e5pTwo(f, 126, [0, 1], function(x, i, d){
      var k = i ? -30 : 0, X = x + 24, R = x + 148, s = '', v;
      s += csvRect(x + 10, 130, 152, 20, 'ddp-bone', 4) + csvRect(X, 109, R - X, 21, 'ddp-derm', 0) + csvRect(X, 125, R - X, 5, 'ddp-epi', 0);
      s += S('M' + (X - k * .5) + ' 78 H' + (R - k * .5) + ' L' + R + ' 109 H' + X + ' Z', 'ddp-fat') + S('M' + (X - k * .5) + ' 60 H' + (R - k * .5) + ' V78.5 H' + (X - k * .5) + ' Z', 'ddp-musc') + csvRect(X - k * .5, 38, R - X, 22, 'ddp-bone', 6);
      [14, 50, 108].forEach(function(q, j){ v = X + q; var t = v - k;
        if (!i) s += '<path data-vessel="0" d="M' + v + ' 62 V119" class="e5p-tline" style="stroke-width:6"/>';
        else if (j === 1) s += '<path data-vessel="1" d="M' + t + ' 62 L' + v + ' 119" class="ddp-cline" style="stroke-width:3.4;stroke-dasharray:24 10 40"/>';
        else s += '<path data-vessel="1" d="M' + t + ' 62 L' + v + ' 119" class="ddp-cline" style="stroke-width:3.4"/>'; });
      if (i) s += e5pArrow(x + 104, 49, x + 154, 49, 'ddp-coral', 8);
      return e5pIn(d, s) + csvText(i ? x + 70 : x + 86, 54.5, f.bone, {fs:15, a:'middle', c:'csv-tb'}) + csvText(x + 102, 120, f.skin, {fs:15, a:'middle', c:'ddp-on'}) + csvText(x + 86, 145.5, f.sheet, {fs:15, a:'middle', c:'csv-tb'});
    });
    var y = out.h + 18, s = out.s + csvText(180, y, f.risk, {fs:16, a:'middle', c:'csv-th'}), b = '', H = 'translate(176 132) rotate(30)'; y += 8;
    b += '<g transform="' + H + '">' + part('head section', csvRect(-128, -4, 128, 7, 'e5p-deep', 3)) + csvRect(-128, -19, 130, 15, 'ddp-mint', 5) + '</g>' + csvRect(172, 128, 158, 7, 'e5p-deep', 3) + csvRect(170, 113, 160, 15, 'ddp-mint', 5);
    b += part('pillow', csvRect(238, 100, 54, 13, 'e5p-teal', 6)) + part('heel', L('M304 76 V94', 'e5p-line', 12)) + limb('M180 102 L234 84 L302 92', 18);
    b += '<g transform="' + H + '">' + csvRect(-124, -32, 32, 13, 'e5p-white', 6) + S('M-88 -42 C-60 -48 -18 -46 4 -36 L8 -19 H-88 Z', 'ddp-body') + D(-106, -39, 16, 'ddp-body') + limb('M-66 -36 L-34 -26 L-4 -34', 11);
    b += part('back of head', D(-106, -23, 5, 'ddp-coral')) + part('blades', D(-70, -20, 5, 'ddp-coral')) + part('sacrum', D(-4, -20, 5, 'ddp-coral')) + '</g>';
    b += '<path d="M176 132 H62" class="e5p-ring" data-flat="1"/>' + L('M96 132 A80 80 0 0 1 106.7 92', 'e5p-line', 2.4);
    b = at(14, 0, b, 5) + point(42, 28, f.head, 72, 30, 107, 62, 'back of head', C) + point(37, 78, f.blades, 71, 75, 137, 78, 'blades', C) + point(214, 30, f.sacrum, 210, 36, 197, 112, 'sacrum', C) + point(326, 44, f.heels, 328, 67, 320, 84, 'heel', {c:'csv-th'}) + csvText(14, 154, f.ang, {fs:15, c:'csv-tb'}) + point(268, 160, f.pillow, 278, 146, 278, 108, 'pillow', {c:'csv-th'});
    s += e5pIn(4, csvRect(4, y, 352, 172, 'e5p-bg', 18)) + at(0, y + 4, b, 4);
    return foot({h:y + 174, s:s}, f.foot);
  };
  CSV_DRAW['dd-found-7'] = function(f){
    var out = e5pTwo(f, 224, [0, 1], function(x, i, d){
      var s = S('M56 190 C58 176 60 164 54 154 C42 156 30 152 29 142 C29 136 32 133 28 130 C24 127 26 123 30 121 C24 119 23 114 26 110 C22 108 12 106 13 101 C15 95 24 88 25 78 C22 40 44 8 84 6 C128 4 150 38 146 76 C144 100 130 112 130 134 C130 154 132 174 136 190 Z', 'ddp-body');
      s += S('M20 104 C34 94 60 86 84 90 C98 92 104 100 104 114 V146 H84 C86 134 84 126 78 122 C62 116 46 118 31 124 L31 119 C46 110 66 108 82 112 C84 108 84 106 80 105 C60 102 40 104 26 108 Z', 'e5p-bg');
      s += part('airway', S('M66 148 H85 V190 H66 Z', i ? 'ddp-coralsoft' : 'e5p-bg')) + part('esophagus', S('M90 144 H104 V190 H91 Z', i ? 'ddp-mint' : 'e5p-teal'));
      s += L('M66 148 V190 M87.5 150 V190', 'e5p-line', 2.6) + L('M62 154 V190', 'e5p-tline', 4).replace('/>', ' stroke-dasharray="6 4"/>') + S('M34 126 C46 119 68 119 77 126 C84 132 80 146 70 146 C58 146 42 142 36 136 C34 132 33 128 34 126 Z', 'ddp-musc');
      s += part('epiglottis', '<g data-epi="' + i + '">' + (i ? L('M74 146 C78 140 80 134 84 127', 'ddp-cline', 6.5) : L('M68 145 C74 141 80 142 87 147', 'e5p-line', 6.5)) + '</g>');
      s += '<g data-food="' + i + '">' + (i ? D(96, 128, 5, 'ddp-coral') + D(78, 160, 5.5, 'ddp-coral') + D(74, 174, 4.5, 'ddp-coral') : D(97, 130, 5.5, 'ddp-coral') + D(97, 156, 5.5, 'e5p-white') + D(97, 170, 4.5, 'e5p-white')) + '</g>';
      s += i ? L('M94 134 C90 140 84 146 79 152', 'ddp-cline', 2.6) : e5pArrow(97, 174, 97, 189, 'e5p-white', 4);
      return at(x + 6, 36, s, d) + e5pIn(d + 2, point(x + 94, 74, f.epi, x + 88, 80, i ? x + 89 : x + 83, i ? 165 : 179, 'epiglottis') + point(x + 52, 246, f.air, x + 62, 233, x + 79, 219, 'airway', i ? C : {}) + point(x + 126, 246, f.eso, x + 118, 233, x + 105, 219, 'esophagus', {c:'csv-th'}));
    });
    var y = out.h + 8;
    var t = e5pTwo({a:f.m, b:f.n}, 110, [0, 0], function(x, i, d){ var a = i ? 40 : 90, s = '', r;
      s += csvRect(-4, 0, 84, 7, 'e5p-deep', 3) + csvRect(-2, -11, 82, 11, 'ddp-mint', 4) + limb('M6 -21 H66', 15) + L('M70 -32 V-20', 'e5p-line', 8);
      s += '<g transform="rotate(' + a + ')"><g data-back="' + i + '">' + csvRect(-66, 0, 66, 7, 'e5p-deep', 3) + '</g>' + csvRect(-66, -11, 64, 11, 'ddp-mint', 4) + S(i ? 'M-44 -28 C-28 -32 -10 -32 6 -30 L10 -11 H-44 Z' : 'M-44 -28 C-34 -33 -24 -33 -12 -32 V-11 H-44 Z', 'ddp-body') + D(-56, -22, 11, 'ddp-body') + '</g>';
      s += '<path d="M-2 3.5 H-58" class="e5p-ring" data-flat2="' + i + '"/>';
      s += i ? L('M-46 3.5 A46 46 0 0 1 -35.2 -26', 'e5p-tline', 2.6) : L('M-30 3.5 V-20 H-7', 'e5p-tline', 2.6);
      r = at(x + 80, i ? 112 : 114, s, d);
      if (i) r += e5pIn(d + 1, e5pPart('ivbag', x + 138, 56, .62) + L('M' + (x + 138) + ' 74 C' + (x + 138) + ' 92 ' + (x + 88) + ' 58 ' + (x + 58) + ' 51', 'e5p-tline', 2.2));
      return r + csvText(i ? x + 46 : x + 32, i ? 132 : 104, f.ang[i], {fs:16, a:'middle', c:'csv-th'});
    });
    return foot({h:y + t.h, s:out.s + '<g transform="translate(0 ' + y + ')">' + t.s + '</g>'}, f.foot);
  };
  CSV_DRAW['dd-found-8'] = function(f){
    var s = '', k, TUBE = 'M98 92 H148 C182 92 190 108 190 138 V182';
    s += S('M132 12 C130 40 126 60 124 84 V100 C124 140 126 190 120 224 H276 C270 180 268 60 274 12 Z', 'ddp-body');
    s += part('ties', L('M113 66 C150 52 230 50 271 62', 'e5p-mline', 6)) + part('esophagus', csvRect(217, 12, 15, 212, 'ddp-bone', 0));
    s += part('trachea', csvRect(172, 12, 36, 212, 'e5p-bg', 0)) + L('M172 12 V82 M172 102 V224 M208 12 V224', 'e5p-line', 3);
    for (k = 0; k < 9; k++) if (k !== 3) s += L('M166 ' + (20 + k * 24) + ' V' + (34 + k * 24), 'e5p-tline', 6);
    s += csvRect(122, 82, 54, 20, 'e5p-bg', 0);
    s += part('cuff', S('M181 146 C170 148 172.5 156 172.5 162 C172.5 170 170 174 181 176 Z M199 146 C210 148 207.5 156 207.5 162 C207.5 170 210 174 199 176 Z', 'e5p-teal'));
    s += '<g data-tube="1">' + L(TUBE, 'e5p-line', 19) + '</g>' + L(TUBE, 'e5p-wline', 14) + part('inner', L(TUBE, 'e5p-sline e5p-teals', 9)) + L(TUBE, 'e5p-bgline e5p-wline', 3.4);
    s += csvRect(82, 81, 18, 22, 'e5p-teal', 3) + part('flange', csvRect(109, 60, 8, 64, 'e5p-deep', 4));
    s += L('M180 150 C178 122 168 106 146 105 H118 C96 108 88 124 80 138', 'e5p-line', 2) + part('pilot', '<ellipse cx="76" cy="148" rx="9" ry="13" class="e5p-teal"/>');
    s = e5pIn(1, s) + e5pIn(3, point(40, 48, f.flange, 66, 46, 112, 66, 'flange') + point(38, 84, f.inner, 68, 88, 92, 92, 'inner hub') + point(34, 146, f.pilot, 62, 146, 72, 148, 'pilot') + point(312, 48, f.ties, 294, 45, 266, 60, 'ties') + point(312, 92, f.tr, 280, 88, 201, 76, 'trachea') + point(315, 136, f.eso, 277, 132, 225, 132, 'esophagus') + point(312, 182, f.cuff, 292, 178, 204, 164, 'cuff'));
    s = s.replace('<rect x="82" y="81"', '<rect data-part="inner hub" x="82" y="81"');
    var out = e5pOne(224, 0, s), y = out.h + 8;
    var c = e5pThree(f.cols, 112, [0, 0, 0], function(x, i, d){ var r = '', P = 'M34 24 C62 22 66 40 66 62 V78';
      if (!i) {
        r += part('obturator', L('M14 30 H24 C44 30 50 42 50 62', 'e5p-line', 6) + L('M14 22 V38', 'e5p-line', 6) + D(50, 64, 5, 'e5p-deep'));
        [[62, 34, 1], [70, 70, .78]].forEach(function(q){ r += '<g transform="translate(' + q[0] + ' ' + q[1] + ') scale(' + q[2] + ')">' + L('M0 6 H8 C24 6 28 14 28 32', 'e5p-line', 12) + L('M0 6 H8 C24 6 28 14 28 32', 'e5p-wline', 7) + csvRect(-2, -8, 6, 28, 'e5p-deep', 3) + '</g>'; });
        return at(x, 36, r, d);
      }
      r += csvRect(48, 4, 36, 100, 'e5p-white', 0) + L('M48 4 V14 M48 34 V104 M84 4 V104', 'e5p-line', 3);
      if (i === 2) r += D(56, 92, 4, 'ddp-coral') + D(77, 95, 4.5, 'ddp-coral') + D(75, 84, 3, 'ddp-coral');
      else r += D(56, 96, 4, 'ddp-coral') + D(76, 98, 4.5, 'ddp-coral') + D(78, 88, 3, 'ddp-coral');
      r += L(P, 'e5p-line', 15) + L(P, 'e5p-wline', 10) + csvRect(32, 8, 6, 32, 'e5p-deep', 3);
      r += '<path data-cath="' + i + '" d="M10 24 H34 C62 22 66 40 66 62 V' + (i === 1 ? 92 : 84) + '" class="e5p-tline" style="stroke-width:4.5"/>';
      r += i === 1 ? '<circle cx="16" cy="24" r="6.5" class="ddp-body"/>' : L('M16 24 V44', 'e5p-line', 13) + L('M16 24 V44', 'e5p-wline', 8.5);
      r += '<g data-way="' + i + '">' + (i === 1 ? e5pArrow(99, 50, 99, 84, 'e5p-teal', 8) : e5pArrow(99, 84, 99, 50, 'e5p-teal', 8)) + '</g>';
      return at(x, 34, r, d);
    });
    return foot({h:y + c.h, s:out.s + '<g transform="translate(0 ' + y + ')">' + c.s + '</g>'}, f.foot);
  };
  CSV_DRAW['dd-found-9'] = function(f){
    var s = '', H = 58, G = 15, top = 48, ICON = {
      hand:function(){ return e5pPart('hand', 0, 2, .62) + e5pPart('drop', 15, -15, .28, {c:'e5p-deep'}); },
      gown:function(){ return e5pPart('gown', 0, 0, .72); },
      mask:function(){ return e5pPart('mask', 0, 0, .72); },
      eyes:function(){ return L('M-20 -2 L-24 -8 M20 -2 L24 -8', 'e5p-line', 3) + S('M-20 -9 H20 V3 C20 13 5 14 3 4 C2 1 -2 1 -3 4 C-5 14 -20 13 -20 3 Z', 'ddp-mint') + L('M-20 -9 H20 V3 C20 13 5 14 3 4 C2 1 -2 1 -3 4 C-5 14 -20 13 -20 3 Z', 'e5p-line', 3.4) + L('M-13 -3 L-8 -3 M8 -3 L13 -3', 'e5p-tline', 2.4); },
      gloves:function(hot){ return csvRect(-9, 12, 18, 14, hot ? 'ddp-coralsoft' : 'ddp-bone', 2) + e5pPart('glove', 0, -3, .68, {c:hot ? 'ddp-coral' : 'e5p-teal'}); } };
    [[4, f.on, f.onc, f.don], [184, f.off, f.offc, f.doff]].forEach(function(q, c){
      s += csvText(q[0] + 86, 18, q[1], {fs:17, a:'middle', c:'csv-th'}) + csvText(q[0] + 86, 38, q[2], {fs:15, a:'middle', c:c ? 'ddp-ct' : 'csv-t'});
      q[3].forEach(function(k, i){ var y = top + i * (H + G), hot = c === 1 && i === 0, l = f.names[k].split('\n');
        s += '<g data-col="' + c + '" data-step="' + k + '">' + e5pIn(i + c * 5, csvRect(q[0], y, 172, H, hot ? 'ddp-coralbox' : 'e5p-bg', 12) + ddpBadge(q[0] + 15, y + H / 2, f.n[i], 11) + '<g transform="translate(' + (q[0] + 54) + ' ' + (y + H / 2) + ')' + (k === 'eyes' ? ' scale(.84)' : '') + '">' + ICON[k](hot) + '</g>') + csvText(q[0] + 84, y + H / 2 + 5.4 - (l.length - 1) * 9, l, {fs:15, c:hot ? 'ddp-ct' : 'csv-tb', lh:18}) + '</g>';
        if (i < 4) s += e5pArrow(q[0] + 86, y + H + 1, q[0] + 86, y + H + G - 1, 'e5p-deep', 6); });
    });
    return foot({h:top + 5 * H + 4 * G, s:s}, f.foot);
  };
})();

"use strict";
(function(){
  var at = ddpAt, foot = ddpFoot, part = ddpPart, point = ddpPoint;
  function n(v){ return Math.round(v * 10) / 10; }
  function two(a, b){ return {h:a.h + b.h + 12, s:a.s + '<g transform="translate(0 ' + (a.h + 12) + ')">' + b.s + '</g>'}; }
  function spot(x, y, t, hot){ return e5pDot(x, y, 12, 'e5p-white') + e5pDot(x, y, 10.5, hot ? 'ddp-coralhead' : 'e5p-teal') + csvText(x, y + 5.3, t, {fs:15, a:'middle', c:'csv-tw'}); }
  function bar(y, t, hot, h){ return csvRect(4, y, 352, h || 28, hot ? 'ddp-coralhead' : 'e5p-teal', 10) + csvText(180, y + 20, t, {fs:16, a:'middle', c:'csv-tw'}); }
  function vt(w, b, r0){ var p = 'M-90 ' + b, x; for (x = r0 - 90; x < w + 40; x += 40) p += ' L' + x + ' ' + b + ' L' + (x + 5) + ' ' + (b - 16) + ' L' + (x + 7) + ' ' + (b - 17) + ' L' + (x + 10) + ' ' + (b - 33) + ' L' + (x + 16) + ' ' + (b + 3) + ' C' + (x + 20) + ' ' + (b + 6) + ' ' + (x + 22) + ' ' + (b + 13) + ' ' + (x + 27) + ' ' + (b + 13) + ' C' + (x + 32) + ' ' + (b + 13) + ' ' + (x + 33) + ' ' + b + ' ' + (x + 40) + ' ' + b; return p; }
  CSV_DRAW['dd-crit-1'] = function(f){
    function art(k){ return function(x, i, d){ var q = k + i, s = '', X = x + 36, T = x + 142, w = q === 2 ? 17 : 9;
      var top = 'M' + X + ' 78 V54 H' + T + ' V74', bot = 'M' + T + ' 118 V134 H' + X + ' V100', full = [20, 4, 20, 6][q];
      s += e5pLine(top, q === 2 ? 'ddp-cline' : 'e5p-line', w + 5) + e5pLine(bot, q === 2 ? 'ddp-cline' : 'e5p-line', w + 5) + part('pipe', e5pLine(top, 'e5p-wline', w)) + e5pLine(bot, 'e5p-wline', w);
      s += e5pLine(top, 'e5p-sline e5p-teals', [3, 3, 6, 3][q]) + e5pLine(bot, 'e5p-sline e5p-teals', [3, 8, 6, 8][q]);
      s += csvRect(T - 22, 72, 44, 48, 'e5p-white', 5) + '<g data-tank="' + q + '">' + csvRect(T - 20, 74 + (q === 0 ? 31 : full), 40, 44 - (q === 0 ? 31 : full), 'e5p-teal', 2) + '</g><rect x="' + (T - 22) + '" y="72" width="44" height="48" rx="5" class="' + (q ? 'e5p-line' : 'ddp-cline') + '"/>';
      s += e5pPart('heart', X, 90, .78, {c:q === 1 ? 'ddp-coral' : 'e5p-deep'});
      if (q === 3) s += part('plug', csvRect(X + 19, 46, 16, 16, 'ddp-coral', 3));
      s += '<g data-m="go">' + e5pArrow(x + 76, 71, x + 104, 71, 'e5p-deep', 4) + '</g><g data-m="back">' + e5pArrow(x + 104, 117, x + 76, 117, 'e5p-deep', 4) + '</g>';
      s += e5pLab(x + 90, 90, f.p[q].lab, {c:'ddp-ct'});
      return e5pIn(d, s); }; }
    function pair(k){ var o = e5pTwo({a:{t:f.p[k].t, cap:''}, b:{t:f.p[k + 1].t, cap:''}}, 122, [1, 1], art(k)), low = 0;
      [0, 1].forEach(function(i){ var p = f.p[k + i], cx = i ? 270 : 90, l = e5pFit(p.why, 172, 15), y = 172; o.s += csvText(cx, y, l, {fs:15, a:'middle', lh:18}); y += l.length * 18 + 1; o.s += csvText(cx, y, p.num, {fs:15, a:'middle', c:'csv-tb'}) + csvText(cx, y + 19, p.fix, {fs:15, a:'middle', c:'csv-th'}); low = Math.max(low, y + 22); });
      return {h:low, s:o.s}; }
    return foot(two(pair(0), pair(2)), f.foot);
  };
  CSV_DRAW['dd-crit-4'] = function(f){
    var s = '';
    s += e5pIn(0, e5pShape('M97 78 V96 C92 106 62 106 46 116 C34 124 30 140 30 160 V252 H194 V160 C194 140 190 124 178 116 C162 106 132 106 127 96 V78 Z', 'ddp-body') + e5pDot(112, 54, 32, 'ddp-body'));
    s += e5pIn(1, part('pleura', e5pShape('M128 128 C156 116 180 150 180 214 C180 232 158 228 130 216 Z', 'ddp-coral')) + e5pShape('M96 128 C68 116 44 150 44 214 C44 232 66 228 94 216 Z', 'ddp-mint') + e5pShape('M128 136 C146 132 156 160 155 194 C154 210 142 212 130 208 Z', 'ddp-mint'));
    s += e5pIn(1, part('spasm', e5pLine('M142 174 L149 194 M142 174 L138 200', 'ddp-cline', 3.5)) + e5pLine('M80 174 L64 196 M80 174 L84 202', 'e5p-line', 11) + e5pLine('M112 70 V146 M112 146 L80 174 M112 146 L142 174', 'e5p-line', 19) + e5pLine('M80 174 L64 196 M80 174 L84 202', 'e5p-wline', 7) + '<g data-m="airway">' + e5pLine('M112 70 V146 M112 146 L80 174 M112 146 L142 174', 'e5p-wline', 15) + '</g>');
    s += e5pIn(2, part('mucus', e5pDot(92, 163, 5, 'ddp-coral') + e5pDot(85, 170, 4, 'ddp-coral')));
    s += e5pIn(2, part('cuff', '<ellipse cx="112" cy="112" rx="7.6" ry="9" class="ddp-fluid"/>') + '<g data-m="tube">' + part('tube', e5pLine('M112 130 V74 C112 62 118 60 128 60 H176', 'e5p-tline', 6)) + '</g>');
    s += e5pIn(3, ['M190 60 C206 60 206 42 224 42 H258', 'M190 60 C206 60 206 84 224 84 H258'].map(function(p){ return e5pLine(p, 'e5p-line', 11) + e5pLine(p, 'e5p-wline', 7); }).join('') + part('joint', csvRect(174, 53, 18, 14, 'e5p-deep', 3)));
    s += e5pIn(3, csvRect(256, 24, 88, 80, 'e5p-deep', 8) + csvRect(264, 32, 72, 42, 'e5p-white', 4) + e5pLine('M268 66 H276 C280 66 280 42 286 40 H294 C298 42 298 66 302 66 H308 C312 66 312 42 318 40 H326 C330 42 330 66 332 66', 'e5p-tline', 2.4) + e5pDot(276, 89, 5, 'e5p-white') + e5pDot(300, 89, 5, 'e5p-white') + e5pDot(324, 89, 5, 'e5p-white') + csvText(300, 124, f.vent, {fs:15, a:'middle', c:'csv-tb'}));
    s += e5pIn(4, '<g data-m="in">' + e5pArrow(250, 28, 226, 28, 'e5p-teal', 5) + '</g>' + csvText(222, 33, f.into, {fs:15, a:'end', c:'csv-th'}) + '<g data-m="out">' + e5pArrow(226, 99, 250, 99, 'e5p-teal', 5) + '</g>' + csvText(222, 104, f.out, {fs:15, a:'end', c:'csv-th'}));
    function pin(x, y, k, hot, tx, ty, to){ var a = Math.atan2(ty - y, tx - x); return '<path d="M' + n(x + 11 * Math.cos(a)) + ' ' + n(y + 11 * Math.sin(a)) + ' L' + tx + ' ' + ty + '" class="e5p-lead" data-to="' + to + '"/>' + spot(x, y, k, hot); }
    s += e5pIn(5, pin(150, 18, f.his[0][0], 1, 124, 61, 'tube') + pin(20, 196, f.his[1][0], 1, 91, 164, 'mucus') + pin(212, 206, f.his[2][0], 1, 148, 191, 'spasm') + pin(212, 166, f.his[3][0], 1, 168, 166, 'pleura') +
      pin(184, 26, f.los[0][0], 0, 183, 56, 'joint') + pin(212, 130, f.los[1][0], 0, 117, 113, 'cuff') + pin(26, 92, f.los[2][0], 0, 111, 129, 'tube'));
    var o = e5pOne(248, 0, s), y = 266;
    [[4, f.hi, f.his, 1], [184, f.lo, f.los, 0]].forEach(function(c){ o.s += e5pIn(6, csvRect(c[0], y, 172, 28, c[3] ? 'ddp-coralhead' : 'e5p-teal', 10) + csvText(c[0] + 86, y + 19.5, c[1], {fs:16, a:'middle', c:'csv-tw'}));
      c[2].forEach(function(r, i){ o.s += e5pIn(6, spot(c[0] + 16, y + 44 + i * 25, r[0], c[3]) + csvText(c[0] + 34, y + 49 + i * 25, r[1], {fs:15})); }); });
    y += 156;
    f.peak.forEach(function(p, i){ o.s += csvText(8, y + i * 20, p[0], {fs:15, c:'csv-tb'}) + csvText(i ? 86 : 196, y + i * 20, p[1], {fs:15}); });
    return foot({h:y + 24, s:o.s}, f.foot);
  };
  CSV_DRAW['dd-crit-5'] = function(f){
    function rbc(x, y, full){ return '<ellipse cx="' + x + '" cy="' + y + '" rx="10" ry="7" class="' + (full ? 'e5p-teal' : 'ddp-body') + '"/>'; }
    var A = e5pTwo({a:f.a, b:f.b}, 182, [0, 1], function(x, i, d){ var c = x + 86, s = '', y = 178;
      var SAC = i ? 'M-9 -58 V-38 C-22 -42 -34 -30 -31 -18 C-46 -12 -44 8 -35 13 C-38 28 -20 38 -9 32 C2 40 20 36 26 27 C40 26 44 8 36 0 C42 -14 32 -30 21 -29 C20 -38 14 -40 9 -38 V-58' : 'M-9 -62 V-48 C-38 -46 -52 -24 -52 0 C-52 30 -28 49 0 49 C28 49 52 30 52 0 C52 -24 38 -46 9 -48 V-62';
      s += e5pShape(SAC, 'ddp-body');
      if (i) s += '<g data-m="fluid">' + e5pShape('M-41 -8 C-30 -13 -16 -3 0 -8 C14 -13 26 -4 38.5 -8 C39 -5 37 -2 34.5 0 C41.5 8 38 24 25 25 C18 34 3 38 -9 30 C-19 35.5 -35 26 -33 12.5 C-40 8 -43 0 -41 -8 Z', 'ddp-coral') + '</g>';
      else s += '<path d="M-10 -45 C-35 -42 -48.5 -22 -48.5 0 C-48.5 28 -26 45.5 0 45.5 C26 45.5 48.5 28 48.5 0 C48.5 -22 35 -42 10 -45" class="e5p-tline"/>';
      var r = at(c, 96, '<g data-m="sac' + i + '">' + s + '</g>', d);
      r += e5pIn(d, csvRect(x, y - 14, 172, 30, i ? 'ddp-coralsoft' : 'e5p-soft', 0) + (i ? e5pLine('M' + (x + 1.5) + ' 163 H' + (x + 50) + ' M' + (x + 66) + ' 163 H' + (x + 106) + ' M' + (x + 122) + ' 163 H' + (x + 170.5) + ' M' + (x + 1.5) + ' 195 H' + (x + 170.5), 'e5p-line') : e5pLine('M' + (x + 1.5) + ' 163 H' + (x + 170.5) + ' M' + (x + 1.5) + ' 195 H' + (x + 170.5), 'e5p-line')));
      r += e5pIn(d + 1, rbc(x + 20, 179, 0) + rbc(x + 54, 179, 0) + rbc(x + 88, 179, !i) + rbc(x + 120, 179, !i) + '<g data-m="flow">' + e5pArrow(x + 138, 179, x + 166, 179, i ? 'ddp-needle' : 'e5p-deep', 6) + '</g>');
      if (i) r += e5pIn(d + 2, '<g data-m="leak">' + e5pArrow(x + 58, 172, x + 58, 138, 'ddp-coral', 7) + e5pArrow(x + 114, 172, x + 114, 138, 'ddp-coral', 7) + '</g>' + csvText(c, 110, f.fluid, {fs:15, a:'middle', c:'csv-tw'}) + csvText(x + 146, 152, f.leak, {fs:15, a:'middle', c:'ddp-ct'}));
      else r += e5pIn(d + 2, csvText(c, 82, f.air, {fs:15, a:'middle', c:'csv-tb'}) + [[-24, 92], [24, 90], [-30, 112], [0, 100], [30, 112]].map(function(q){ return e5pDot(c + q[0], q[1], 5, 'e5p-teal'); }).join('') + '<g data-m="o2">' + e5pArrow(c, 116, c, 168, 'e5p-teal', 7) + '</g>');
      return r; });
    A.s += e5pDot(151, A.h + 11, 5, 'e5p-teal') + csvText(162, A.h + 16, f.dot, {fs:15, c:'csv-tm'}) + csvText(180, A.h + 42, f.end, {fs:16, a:'middle', c:'csv-th'}); A.h += 42;
    var B = e5pTwo({a:f.c, b:f.d}, 90, [1, 0], function(x, i, d){ var c = x + 86, k = i ? 21 : 9, s = '';
      s += e5pLine('M' + c + ' 36 V54 M' + c + ' 54 L' + (c - 48) + ' 78 M' + c + ' 54 V88 M' + c + ' 54 L' + (c + 48) + ' 78', 'e5p-line', 9) + e5pLine('M' + c + ' 32 V54 M' + c + ' 54 L' + (c - 48) + ' 78 M' + c + ' 54 V88 M' + c + ' 54 L' + (c + 48) + ' 78', 'e5p-wline', 4);
      s += e5pDot(c - 50, 88, 22, 'ddp-body') + '<g data-m="peep' + i + '">' + [[0, 92], [50, 88]].map(function(q){ return i ? e5pDot(c + q[0], q[1], k, 'ddp-mint') : e5pShape('M' + (c + q[0] - 12) + ' ' + (q[1] - 4) + ' q5 -7 11 -2 q8 -5 12 3 q5 7 -2 10 q-4 6 -10 1 q-9 4 -11 -4 q-5 -4 0 -8 Z', 'ddp-coralsoft'); }).join('') + '</g>';
      if (i) s += [[0, 92], [50, 88]].map(function(q){ return e5pArrow(c + q[0] + 2, q[1], c + q[0] + 15, q[1], 'e5p-teal', 4) + e5pArrow(c + q[0] - 2, q[1], c + q[0] - 15, q[1], 'e5p-teal', 4); }).join('');
      return e5pIn(d, s); });
    return foot(two(A, B), f.foot);
  };
  CSV_DRAW['dd-crit-6'] = function(f){
    var R = [[7, 7.8, 7.35, 7.45], [10, 70, 35, 45], [10, 38, 22, 26]], V = [[7.22, 60, 24], [7.32, 60, 30], [7.36, 60, 33], [7.1, 60, 18]], HOT = [[1, 1, 0], [1, 1, 2], [0, 1, 2], [1, 1, 1]];
    var s = '';
    [[4, 'lungs', f.lung], [184, 'kidney', f.kid]].forEach(function(q, i){ s += e5pIn(i, csvRect(q[0], 4, 172, 76, 'e5p-bg', 14) + e5pPart(q[1], q[0] + 26, 42, .72)) + e5pLab(q[0] + 110, 27, q[2][0]) + csvText(q[0] + 110, 67, q[2][1], {fs:15, a:'middle', c:'csv-th'}); });
    s += csvText(180, 102, f.head, {fs:16, a:'middle', c:'csv-th'});
    function g(k, v, x, top, hot, id){ var r = R[k], H = 84; function Y(u){ return n(top + H - (u - r[0]) / (r[1] - r[0]) * H); } var m = Y((r[2] + r[3]) / 2), y = Y(v), up = y < m;
      var z = csvRect(x - 11, top, 22, H, 'e5p-white', 6) + '<g data-band="' + id + '">' + csvRect(x - 11, Y(r[3]), 22, n(Y(r[2]) - Y(r[3])), 'ddp-bone', 0) + '</g><rect x="' + (x - 11) + '" y="' + top + '" width="22" height="' + H + '" rx="6" class="e5p-line" style="stroke-width:1.6"/>';
      if (Math.abs(y - m) > 6) z += '<g data-shift="' + id + '">' + e5pArrow(x + 19, m, x + 19, y, hot === 1 ? 'ddp-coral' : 'e5p-teal', 4.5) + '</g>';
      return z + '<g data-val="' + id + '" data-v="' + v + '">' + e5pDot(x, y, 6.5, hot === 1 ? 'ddp-coral' : 'e5p-deep') + '</g>'; }
    f.p.forEach(function(p, i){ var x = i % 2 ? 184 : 4, y = 112 + (i > 1 ? 174 : 0), mix = i === 3;
      s += e5pIn(i + 2, csvRect(x, y, 172, 164, i === 2 ? 'e5p-bg' : 'ddp-coralbg', 14)) + csvText(x + 86, y + 20, p.t, {fs:16, a:'middle', c:i === 2 ? 'csv-th' : 'ddp-ct'});
      s += e5pIn(i + 3, [0, 1, 2].map(function(k){ return g(k, V[i][k], x + 28 + k * 54, y + 46, HOT[i][k], i + '-' + k); }).join(''));
      f.cols.forEach(function(c, k){ s += csvText(x + 28 + k * 54, y + 41, c, {fs:15, a:'middle', c:'csv-tb'}); });
      s += csvText(x + 86, y + 152, p.cap, {fs:15, a:'middle', c:'csv-t'}); });
    var y = 474;
    s += csvRect(14, y - 11, 14, 12, 'ddp-bone', 2) + csvText(33, y, f.band, {fs:15, c:'csv-tm'}) + e5pDot(144, y - 5, 6, 'ddp-coral') + csvText(155, y, f.prob, {fs:15, c:'csv-tm'}) + e5pArrow(236, y + 2, 236, y - 13, 'e5p-teal', 4.5) + csvText(247, y, f.help, {fs:15, c:'csv-tm'});
    return foot({h:y + 4, s:s}, f.foot);
  };
  CSV_DRAW['dd-crit-8'] = function(f){
    var s = e5pIn(0, csvRect(4, 4, 352, 112, 'e5p-bg', 16)), b = 92, y = 143;
    s += e5pIn(1, csvRect(196, 46, 56, 56, 'ddp-coralbox', 8)) + e5pIn(1, '<path data-m="beat" d="M100 ' + b + ' H112 Q123 68 134 ' + b + ' H146 L151 ' + (b + 7) + ' L160 30 L168 ' + (b + 12) + ' L173 ' + b + ' H198 C212 ' + b + ' 214 60 226 60 C238 60 240 ' + b + ' 252 ' + b + ' H262" class="ddp-trace" style="stroke-width:3"/>');
    s += e5pIn(2, '<path data-m="mark" d="M152 12 H168 L160 27 Z" class="e5p-teal"/>') + e5pLab(14, 26, f.sync, {a:'start', c:'csv-th'}) + ddpLead('M112 20 H148') + e5pLab(262, 46, f.never, {a:'start', c:'ddp-ct'});
    f.rows.forEach(function(r, i){
      var path = i === 2 ? vt(340, 44, 20) : i ? ddpEcg(340, {b:46, r0:20, rr:40, p:0, q:7, seg:4, tw:15, t:6}) : ddpEcg(340, {b:46, r0:20, rr:140}), m = '', k;
      if (i === 2) for (k = 20; k < 340; k += 40) m += '<path d="M' + (k - 5) + ' 1 H' + (k + 5) + ' L' + k + ' 9 Z" class="e5p-teal" data-m="sync"/>';
      s += csvText(12, y, r.t, {fs:15.5, c:i === 1 ? 'csv-th' : 'ddp-ct'}) + e5pIn(i * 2 + 2, ddpStrip(10, y + 7, 340, 60, path, {name:i, rate:r.rate, over:m})) + ddpCount(10, y + 7, i ? 180 : 20 + 140, i ? 220 : 20 + 280, '').replace(/<text[\s\S]*<\/text>/, '') ;
      s += csvText(i ? 237 : 194, i ? y - 1 : y - 7, r.count, {fs:15, c:'csv-tb', a:'start'}) + csvText(12, y + 85, r.act, {fs:15});
      y += 111; });
    return foot({h:y - 22, s:s}, f.foot);
  };
  CSV_DRAW['dd-crit-9'] = function(f){
    var SK = 'M-9 62 C-36 60 -66 42 -66 4 C-66 -36 -36 -56 0 -56 C36 -56 66 -36 66 4 C66 42 36 60 9 62';
    function brain(k){ return '<g transform="scale(' + k[0] + ' ' + k[1] + ')">' + e5pShape('M0 -34 C10 -42 26 -38 30 -30 C42 -30 50 -18 46 -8 C54 2 50 18 40 22 C36 34 18 38 8 33 H-8 C-18 38 -36 34 -40 22 C-50 18 -54 2 -46 -8 C-50 -18 -42 -30 -30 -30 C-26 -38 -10 -42 0 -34 Z', k[2]) + e5pLine('M0 -32 V-14 M-28 -22 C-20 -24 -18 -14 -24 -12 M28 -22 C20 -24 18 -14 24 -12 M-38 6 C-30 2 -26 10 -32 14 M38 6 C30 2 26 10 32 14', 'e5p-wline', 2) + '</g>'; }
    var A = e5pTwo({a:f.a, b:f.b}, 142, [0, 1], function(x, i, d){ var c = x + 86, s = '';
      s += '<g data-m="skull' + i + '">' + e5pShape(SK + ' Z', 'ddp-fluid') + '</g>' + part('csf' + i, e5pShape(SK + ' Z', 'ddp-fluid')) + '<g data-m="brain' + i + '">' + part('brain' + i, brain(i ? [1.22, 1.36, 'ddp-coralsoft'] : [.98, .98, 'ddp-bone'])) + '</g>';
      s += e5pLine(SK, 'e5p-line', 5);
      s += '<g data-m="vessel' + i + '">' + part('blood' + i, e5pLine('M0 72 V10 M0 24 L-15 6 M0 24 L15 6', i ? 'ddp-cline' : 'e5p-line', i ? 2.5 : 8)) + '</g>';
      if (i) s += [[-40, -4, -59, -6], [40, -4, 59, -6], [-24, -28, -34, -44], [24, -28, 34, -44]].map(function(q){ return e5pArrow(q[0], q[1], q[2], q[3], 'ddp-needle', 5); }).join('');
      var r = at(c, 96, s, d);
      if (!i) r += e5pIn(d + 2, point(x + 22, 46, f.csf, x + 30, 50, c - 46, 69, 'csf0') + point(x + 26, 166, f.brain, x + 38, 153, c - 30, 112, 'brain0') + point(x + 144, 166, f.blood, x + 124, 161, c + 1, 152, 'blood0'));
      return r; });
    var C = Math.cos(Math.PI / 6), S = .5, px = 168, py = 158;
    function q(a, u){ return n(px - a * C + u * S) + ' ' + n(py - a * S - u * C); }
    var b = '', body = ['M' + q(-2, 20) + ' L' + q(78, 21), 'M' + q(76, 21) + ' L' + q(104, 21), 'M' + q(-2, 20) + ' L332 138'];
    b += '<path d="M' + px + ' ' + py + ' H40" class="e5p-ring"/>' + '<path d="M' + (px - 62) + ' ' + py + ' A62 62 0 0 1 ' + q(62, 0) + '" class="e5p-tline"/>';
    b += e5pLine('M' + px + ' ' + py + ' H346', 'e5p-line', 8) .replace('<path', '<path data-m="flat"') + e5pLine('M' + px + ' ' + py + ' L' + q(146, 0), 'e5p-line', 8).replace('<path', '<path data-m="back"') + e5pLine('M196 162 V182 M334 162 V182', 'e5p-line', 5);
    [34, 15, 22].forEach(function(w, i){ b += e5pLine(body[i], 'e5p-line', w + 5); });
    b += e5pDot.apply(0, q(119, 23).split(' ').map(Number).concat([18, 'ddp-body'])) + e5pLine('M330 138 V131', 'e5p-line', 15) + e5pLine('M330 138 V131', 'e5p-wline', 10);
    [34, 15, 22].forEach(function(w, i){ b += e5pLine(body[i], 'e5p-wline', w); });
    var h = q(114, 26).split(' ').map(Number), t = q(58, 23).split(' ').map(Number);
    b += part('vein', '<g data-m="drain">' + e5pArrow(h[0], h[1], t[0], t[1], 'e5p-teal', 6) + '</g>');
    b += csvText(px - 84, py - 7, f.ang, {fs:16, a:'middle', c:'csv-th'}) + point(74, 26, f.vein, 84, 32, n((h[0] * 1.2 + t[0] * .8) / 2), n((h[1] * 1.2 + t[1] * .8) / 2), 'vein', {c:'csv-th'});
    function neck(x, turn){ var z = e5pShape('M-11 8 V38 C-16 44 -34 44 -36 56 H36 C34 44 16 44 11 38 V8 Z', 'ddp-body') + '<g' + (turn ? ' transform="rotate(28 0 20)"' : '') + '>' + e5pDot(0, 2, 19, 'ddp-body') + e5pDot(-6, 0, 1.8, 'e5p-deep') + e5pDot(6, 0, 1.8, 'e5p-deep') + '</g>';
      z += e5pLine('M-6 25 V54', 'e5p-tline', 4.5) + (turn ? e5pLine('M8 25 C3 32 11 36 6 42 V54', 'ddp-cline', 2.4) : e5pLine('M6 25 V54', 'e5p-tline', 4.5)); return '<g transform="translate(' + x + ' 30) scale(.9)">' + z + '</g>'; }
    b += neck(214, 0) + neck(304, 1) + e5pLab(214, 96, f.mid, {c:'csv-th'}) + e5pLab(304, 96, f.turn, {c:'ddp-ct'});
    var B = {h:194, s:e5pIn(4, csvRect(4, 0, 352, 190, 'e5p-bg', 18)) + e5pIn(5, b)}, o = two(A, B);
    o.s += csvText(180, o.h + 20, f.cpp, {fs:16, a:'middle', c:'csv-th'}) + csvText(180, o.h + 40, f.cpp2, {fs:15, a:'middle'}); o.h += 46;
    return foot(o, f.foot);
  };
  CSV_DRAW['dd-crit-10'] = function(f){
    function seg(p, c, d){ return '<g data-pct="' + p + '">' + e5pShape(d, c) + '</g>'; }
    var o = e5pTwo({a:{t:f.front, cap:''}, b:{t:f.back, cap:''}}, 250, [0, 0], function(x, i, d){ var A = 'e5p-soft', s = '', N = f.n;
      s += seg(N.head, 'ddp-bone', 'M-7 38 C-16 34 -19 26 -19 17 C-19 5 -11 -4 0 -4 C11 -4 19 5 19 17 C19 26 16 34 7 38 V46 H-7 Z');
      s += seg(N.trunk, 'ddp-mint', 'M-7 46 H7 C12 50 26 50 33 54 L30 92 C28 104 30 112 31 124 L' + (i ? '32 138 Q16 147 0 143 Q-16 147 -32 138 L-31 124' : '9 124 H-9 L-31 124') + ' C-30 112 -28 104 -30 92 L-33 54 C-26 50 -12 50 -7 46 Z');
      s += [-1, 1].map(function(m){ return '<g transform="scale(' + m + ' 1)">' + seg(N.arm, 'ddp-bone', 'M34 54 C44 56 48 64 49 76 L55 112 C58 126 60 134 58 142 C56 150 48 149 47 141 L42 116 L32 84 Z') + seg(N.leg, 'ddp-bone', i ? 'M32 138 C32 154 30 168 29 182 L26 220 C30 226 30 231 24 231 H12 C8 231 8 226 11 220 L8 184 L0 143 Q16 147 32 138 Z' : 'M31 125 C34 146 30 166 29 182 L26 220 C30 226 30 231 24 231 H12 C8 231 8 226 11 220 L8 184 L2 144 L10 125 Z') + '</g>'; }).join('');
      if (!i) s += part('per', seg(N.per, 'e5p-teal', 'M-9 125 H9 L1.5 143 H-1.5 Z'));
      var c = x + 86, r = at(c, 40, s, d);
      r += e5pIn(d + 2, [[c, 64, N.head, 'middle'], [c, 122, N.trunk, 'middle'], [x + 20, 128, N.arm, 'middle'], [x + 152, 128, N.arm, 'middle'], [c - 18, 206, N.leg, 'middle'], [c + 18, 206, N.leg, 'middle']].map(function(q){ return csvText(q[0], q[1], q[2], {fs:q[2] === N.trunk ? 18 : 15.5, a:q[3], c:'csv-tb'}); }).join('') + (i ? '' : point(c + 45, 219, N.per, c + 38, 207, c + 2, 173, 'per', {c:'csv-th'})));
      r += csvText(x + 24, 268, i ? f.l : f.r, {fs:15, a:'middle', c:'csv-tm'}) + csvText(x + 148, 268, i ? f.r : f.l, {fs:15, a:'middle', c:'csv-tm'});
      return r; });
    var y = 302, s = o.s + csvText(180, y, f.sum, {fs:16, a:'middle', c:'csv-th'});
    f.rows.forEach(function(r, i){ var x = 4 + i % 3 * 120, t = y + 12 + (i > 2 ? 54 : 0); s += e5pIn(i + 3, csvRect(x, t, 112, 47, 'e5p-bg', 10) + csvText(x + 56, t + 19, r[0], {fs:15, a:'middle', c:'csv-t'}) + csvText(x + 56, t + 39, r[1], {fs:17, a:'middle', c:'csv-tb'})); });
    return foot({h:y + 116, s:s}, f.foot);
  };
  CSV_DRAW['dd-medsurg-1'] = function(f){
    var s = '', y = 4;
    f.rows.forEach(function(r, i){ var H = i ? 142 : 124, a = y + (i ? 52 : 34), g = '';
      s += e5pIn(i * 2, csvRect(4, y, 352, H, i ? 'ddp-coralbg' : 'e5p-bg', 16)) + csvText(14, y + 21, r.t, {fs:16, c:i ? 'ddp-ct' : 'csv-th'}) + (r.s ? csvText(14, y + 40, r.s, {fs:15, c:'csv-tb'}) : '');
      g += csvRect(12, a, 160, 38, 'e5p-white', 0);
      g += '<g data-m="blood' + i + '">' + e5pShape(i < 2 ? 'M12 2 H172 V36 H12 Z' : 'M12 2 H84 V36 H12 Z', 'e5p-teal').replace('<path', '<path transform="translate(0 ' + a + ')"') + '</g>';
      if (i) { g += '<g transform="translate(0 ' + a + ')">' + part('plaque' + i, e5pShape('M48 36 C62 36 66 ' + (i === 1 ? 24 : 20) + ' 84 ' + (i === 1 ? 23 : 19) + ' C102 ' + (i === 1 ? 23 : 19) + ' 112 36 126 36 Z M48 2 C62 2 68 9 84 9 C100 9 112 2 126 2 Z', 'e5p-gold')) + '<g data-m="clot' + i + '">' + part('clot' + i, e5pShape(i === 1 ? 'M70 27 C72 18 78 14 86 15 C94 14 101 19 102 27 C94 23 78 23 70 27 Z' : 'M66 27 C62 18 64 10 70 6 C80 9 92 9 100 5 C107 11 107 20 103 28 C94 18 78 18 66 27 Z', 'ddp-coral')) + '</g></g>'; }
      g += e5pLine('M12 ' + a + ' H172 M12 ' + (a + 38) + ' H172', 'e5p-line', 4);
      g += '<g data-m="musc' + i + '">' + csvRect(12, a + 41, 160, 22, i ? 'e5p-white' : 'ddp-mint', 4) + (i ? csvRect(12, a + 41, 70, 22, 'ddp-mint', 4) + '<g data-m="sick' + i + '">' + csvRect(84, a + 41, 88, 22, i === 1 ? 'ddp-coralsoft' : 'ddp-coral', 4) + '</g>' : '') + '</g>';
      g += i === 2 ? '' : e5pShape('M150 ' + (a + 12) + ' l8 7 l-8 7', 'e5p-flow'); g += e5pShape('M26 ' + (a + 12) + ' l8 7 l-8 7', 'e5p-flow');
      s += e5pIn(i * 2 + 1, g) + csvText(92, a + 80, r.m, {fs:15, a:'middle'});
      if (i === 2) s += point(128, y + 40, f.plaque, 112, y + 44, 104, a + 4.5, 'plaque2') + point(142, a + 24, f.clot, 124, a + 19, 102, a + 17, 'clot2');
      s += e5pLab(266, a - 9 - (i === 1 ? 18 : 0), r.e, {c:i ? 'ddp-ct' : 'csv-th'}) + e5pIn(i * 2 + 1, '<g data-m="ecg' + i + '">' + ddpStrip(186, a, 160, 60, ddpEcg(160, {b:42, r0:20, rr:80, st:[0, -7, 11][i], t:[8, 6, 6][i], r:30, seg:12}), {name:i}) + '</g>');
      y += H + 8; });
    return foot({h:y - 8, s:s}, f.foot);
  };
  CSV_DRAW['dd-medsurg-2'] = function(f){
    var VF = [[-8, 12], [4, -15], [13, 9], [25, -4], [32, 15], [43, -21], [51, 3], [63, -8], [70, 19], [79, -23], [90, 6], [97, -3], [108, 17], [120, -18], [127, 11], [134, -11], [147, 4], [154, -20], [168, 14]], b = 31, p = 'M-8 43', i;
    for (i = 1; i < VF.length; i++) { var A = VF[i - 1], B = VF[i], m = (A[0] + B[0]) / 2; p += ' C' + m + ' ' + (b + A[1]) + ' ' + m + ' ' + (b + B[1]) + ' ' + B[0] + ' ' + (b + B[1]); }
    var s = e5pIn(0, csvRect(4, 4, 352, 262, 'ddp-coralbg', 16) + bar(4, f.no, 1));
    function card(x, y, t, path, id, hot){ return csvText(x + 2, y + 15, t, {fs:15.5, c:hot ? 'ddp-ct' : 'csv-th'}) + e5pIn(2, ddpStrip(x, y + 21, 160, 60, path, {name:id})); }
    function act(x, y, w, t, hot){ var l = t.split('\n'); return e5pIn(3, csvRect(x, y, w, l.length * 18 + 10, hot ? 'ddp-coralbox' : 'ddp-mint', 9) + csvText(x + w / 2, y + 20, l, {fs:15, a:'middle', c:'csv-tb', lh:18})); }
    s += card(14, 34, f.vf, p, 'vf', 1) + card(186, 34, f.pvt, vt(160, 42, 20), 'pvt', 1) + act(14, 119, 332, f.shock, 1);
    s += card(14, 150, f.asy, 'M0 30 C30 28.5 50 31.500 80 30 S130 29 160 30.5', 'asy') + card(186, 150, f.pea, ddpEcg(160, {b:44, r0:20, rr:80}), 'pea') + act(14, 235, 332, f.cpr);
    s += e5pIn(4, csvRect(4, 274, 352, 274, 'e5p-bg', 16) + bar(274, f.yes, 0));
    s += card(14, 304, f.vt, vt(160, 42, 20), 'vt', 1) + act(14, 389, 160, f.vta, 1) + card(186, 304, f.svt, ddpEcg(160, {b:46, r0:20, rr:40, p:0, q:7, seg:4, tw:15, t:6}), 'svt') + act(186, 389, 160, f.svta);
    s += csvText(16, 456, f.slow, {fs:15.5, c:'ddp-ct'}) + e5pIn(5, ddpStrip(14, 462, 332, 40, ddpEcg(332, {b:32, r0:20, rr:140, r:26}), {name:'slow'})) + act(14, 510, 332, f.slowa);
    return foot({h:544, s:s}, f.foot);
  };
  CSV_DRAW['dd-medsurg-3'] = function(f){
    function S(p){ return 100 / (1 + 23400 / (p * p * p + 150 * p)); } function X(p){ return n(56 + (p - 26.8) * 3.35); } function Y(v){ return n(30 + (100 - v) * 3.7); }
    var s = '', d = '', p; for (p = 26.8; p <= 112; p += 1.2) d += (d ? ' L' : 'M') + X(p) + ' ' + Y(S(p));
    s += e5pIn(0, csvRect(56, Y(90), 288, Y(50) - Y(90), 'ddp-coralbg', 0) + csvRect(56, Y(100), 288, Y(95) - Y(100), 'e5p-soft', 0).replace('<rect', '<rect data-m="norm"'));
    s += csvText(68, 22, f.norm, {fs:15, c:'csv-th'});
    s += e5pIn(1, '<path data-m="ninety" d="M56 ' + Y(90) + ' H344" class="e5p-ring"/>' + e5pLine('M56 26 V' + Y(50) + ' H346', 'e5p-line', 2.4));
    [100, 90, 50].forEach(function(v, i){ s += csvText(51, Y(v) + 5, f.ticks[i], {fs:15, a:'end', c:'csv-tb'}); });
    s += csvText(28, 130, f.y, {fs:15, a:'middle', c:'csv-tb'}) + csvText(200, Y(50) + 20, f.x, {fs:15, a:'middle', c:'csv-tb'});
    function step(a, hot, id){ var b = a - 20, c = hot ? 'ddp-cline' : 'e5p-tline'; return '<path data-m="' + id + '" d="M' + X(a) + ' ' + Y(S(a)) + ' H' + X(b) + ' V' + Y(S(b)) + '" class="' + c + '" style="stroke-width:3.5"/>'; }
    s += e5pIn(3, step(100, 0, 'flat') + step(60, 1, 'steep')) + e5pIn(2, '<path data-m="curve" d="' + d + '" class="ddp-trace" style="stroke-width:4"/>') + e5pIn(4, e5pDot(X(60), Y(S(60)), 5, 'ddp-coral') + e5pDot(X(40), Y(S(40)), 5, 'ddp-coral') + e5pDot(X(100), Y(S(100)), 5, 'e5p-teal') + e5pDot(X(80), Y(S(80)), 5, 'e5p-teal'));
    s += csvText(130, 112, f.steep, {fs:15, c:'ddp-ct'}) + csvText(X(90) + 14, 64, f.flat, {fs:15, a:'middle', c:'csv-th'});
    var q = Y(50) - 12; s += e5pIn(5, '<g data-m="d1">' + e5pArrow(X(60), q, X(40), q, 'ddp-coral', 6) + '</g><g data-m="d2">' + e5pArrow(X(100), q, X(80), q, 'e5p-teal', 6) + '</g>') + e5pLab((X(40) + X(100)) / 2 + 10, q - 42, f.same);
    var y = Y(50) + 32;
    [f.early, f.late].forEach(function(c, i){ var x = i ? 184 : 4; s += e5pIn(6 + i, csvRect(x, y, 172, 106, 'ddp-coralbox', 12)) + csvText(x + 86, y + 21, c.t, {fs:16, a:'middle', c:'ddp-ct'}) + csvText(x + 86, y + 42, c.l, {fs:15, a:'middle', lh:18.5}); });
    return foot({h:y + 106, s:s}, f.foot);
  };
  CSV_DRAW['dd-patho-1'] = function(f){
    function ball(x, y, t, r){ return '<g data-ball="' + t + '">' + e5pDot(x, y, r, 'e5p-deep') + '</g>' + csvText(x, y + 5.5, t, {fs:15, a:'middle', c:'csv-tw'}); }
    function art(k){ return function(x, i, d){ var c = x + 86, L = c - 46, R = c + 46, M = 88, g = i ? (k ? -32 : -24) : 24, s = '', yl = M + g, yr = k ? M + g : M - g;
      s += '<path data-m="norm" d="M' + (x + 8) + ' ' + M + ' H' + (x + 164) + '" class="e5p-ring"/>';
      if (!k) s += e5pShape('M' + c + ' ' + (M + 22) + ' L' + (c - 16) + ' 148 H' + (c + 16) + ' Z', 'e5p-teal') + e5pLine('M' + (L - 14) + ' ' + n(M + 20 + g * 1.3) + ' L' + (R + 14) + ' ' + n(M + 20 - g * 1.3), 'e5p-tline', 6);
      else s += csvRect(c - 6, M + g + 22, 12, 148 - (M + g + 22), 'e5p-teal', 0) + csvRect(L - 24, M + g + 20, 140, 7, 'e5p-teal', 3) + csvRect(c - 30, 142, 60, 7, 'e5p-teal', 3);
      s += ball(L, yl, f.ph, 20) + ball(R, yr, k ? f.hc : f.co, 21);
      function arr(z, up){ return '<g data-m="arr">' + e5pArrow(z, up ? M + 14 : M - 14, z, up ? M - 20 : M + 20, 'ddp-coral', 7) + '</g>'; }
      s += arr(x + 11, i) + arr(x + 161, k ? i : !i);
      return e5pIn(d, '<g data-rome="' + (k * 2 + i) + '">' + s + '</g>'); }; }
    function half(k, t){ var o = e5pTwo({a:f.p[k * 2], b:f.p[k * 2 + 1]}, 122, [1, 1], art(k)); return {h:o.h + 26, s:csvText(180, 18, t, {fs:17, a:'middle', c:'csv-th'}) + '<g transform="translate(0 24)">' + o.s + '</g>'}; }
    var o = two(half(0, f.r), half(1, f.m)); o.s += csvText(180, o.h + 12, f.norm, {fs:15, a:'middle', c:'csv-tm'}); o.h += 16;
    return foot(o, f.foot);
  };
  CSV_DRAW['dd-patho-2'] = function(f){
    var s = csvText(58, 18, f.gap, {fs:15.5, a:'middle', c:'csv-th'}) + csvText(238, 18, f.ecg, {fs:15.5, a:'middle', c:'csv-th'}), y = 26;
    var E = [{b:44, r0:20, rr:80, t:1.2, u:7, seg:7, tw:17}, {b:44, r0:20, rr:80}, {b:46, r0:20, rr:80, q:19, t:23, tw:17, seg:5, pr:17, tent:1}], G = [46, 32, 18], P = [[[120, 42.4], [133.6, 37]], [[101, 22], [121.5, 32.3]], [[107, 47], [122.9, 16.1]]];
    f.rows.forEach(function(r, i){ var hot = i !== 1, t = y + 30;
      s += e5pIn(i * 2, csvRect(4, y, 352, 124, hot ? 'ddp-coralbg' : 'e5p-bg', 16)) + csvText(14, y + 20, r.t, {fs:16, c:hot ? 'ddp-ct' : 'csv-th'});
      s += e5pIn(i * 2 + 1, '<path data-m="fire' + i + '" d="M14 ' + (t + 8) + ' H60" class="e5p-ring"/>' + e5pLine('M14 ' + (t + 8 + G[i]) + ' H60', 'e5p-tline', 5).replace('<path', '<path data-m="rest' + i + '"') + e5pArrow(37, t + 4 + G[i], 37, t + 9, hot ? 'ddp-coral' : 'e5p-deep', 4)) + csvText(66, t + 13, f.fire, {fs:15, c:'csv-tb'}) + csvText(66, t + 13 + G[i], f.rest, {fs:15, c:'csv-t'}) + csvText(14, y + 113, r.why, {fs:15, c:'csv-tb'});
      s += e5pIn(i * 2 + 1, '<g data-m="ecg' + i + '">' + ddpStrip(126, t, 220, 60, ddpEcg(220, E[i]), {name:i}) + '</g>');
      s += P[i].map(function(q, k){ var lx = k ? [286, 297, 290][i] : [212, 209, 196][i]; return '<path data-m="p' + i + k + '" d="M' + lx + ' ' + (y + 99) + ' L' + n(126 + q[0]) + ' ' + n(t + q[1]) + '" class="e5p-lead"/>' + csvText(lx, y + 113, k ? r.b : r.a, {fs:15, a:'middle', c:hot ? 'ddp-ct' : 'csv-th'}); }).join('');
      y += 132; });
    return foot({h:y - 8, s:s}, f.foot);
  };
})();

"use strict";
(function(){
  var at = ddpAt, foot = ddpFoot, part = ddpPart, point = ddpPoint, badge = ddpBadge;
  function txt(x, y, t, c, a, lh){ return csvText(x, y, String(t).split('\n'), {fs:15, a:a || 'middle', c:c || 'csv-tb', lh:lh || 18}); }
  function panel(x, y, w, h, hot){ return csvRect(x, y, w, h, hot ? 'ddp-coralbg' : 'e5p-bg', 16); }
  function head(y, t, c){ return csvText(180, y, t, {fs:16, a:'middle', c:c || 'csv-th'}); }
  function tube(d, w, inn){ return e5pLine(d, 'e5p-line', w) + e5pLine(d, inn || 'e5p-wline', w - 4); }
  function chain(y, h, t, hot){ var s = ''; t.forEach(function(q, i){ var x = 4 + i * 124, n = q.split('\n').length; s += csvRect(x, y, 104, h, hot[i] ? 'ddp-coralbox' : 'ddp-mint', 10) + txt(x + 52, y + h / 2 + 5.5 - (n - 1) * 9, q); if (i < t.length - 1) s += e5pArrow(x + 106, y + h / 2, x + 122, y + h / 2, 'e5p-deep', 5); }); return e5pIn(7, s); }
  function two(x, i, t, y, hot){ return csvText(x + 86, y, t, {fs:16.5, a:'middle', c:hot ? 'ddp-ct' : 'csv-th'}); }
  function drop(x, y, k, c){ return '<path transform="translate(' + x + ' ' + y + ') scale(' + k + ')" d="M0 -10 C5 -3 7 0 7 4 C7 8 4 10.5 0 10.5 C-4 10.5 -7 8 -7 4 C-7 0 -5 -3 0 -10 Z" class="' + c + '"/>'; }
  function cross(x, y, r){ return e5pDot(x, y, r, 'ddp-coral') + e5pLine('M' + (x - r * .42) + ' ' + (y - r * .42) + ' L' + (x + r * .42) + ' ' + (y + r * .42) + ' M' + (x + r * .42) + ' ' + (y - r * .42) + ' L' + (x - r * .42) + ' ' + (y + r * .42), 'e5p-wline', 2.8); }
  CSV_DRAW['dd-medsurg-4'] = function(f){
    var s = e5pIn(0, panel(4, 4, 352, 124)), A = 108, B = 236, y = 52;
    s += e5pIn(1, part('zone-dka', csvRect(20, y, A - 20, 16, 'ddp-coral', 0)) + part('zone-hhs', csvRect(A, y, B - A, 16, 'ddp-coralsoft', 0)) + part('zone-ok', csvRect(B, y, 340 - B, 16, 'e5p-teal', 0)));
    s += e5pLine('M' + A + ' ' + (y - 5) + ' V' + (y + 27) + ' M' + B + ' ' + (y - 5) + ' V' + (y + 27), 'e5p-line', 2.4);
    s += txt(38, y + 42, f.none, 'csv-tm') + txt(A, y + 42, f.m1) + txt(B, y + 42, f.m2);
    [[46, f.a, 'dka'], [172, f.b, 'hhs']].forEach(function(q){ s += e5pIn(3, '<path data-mark="' + q[2] + '" d="M' + (q[0] - 7) + ' ' + (y - 12) + ' H' + (q[0] + 7) + ' L' + q[0] + ' ' + (y - 1) + ' Z" class="e5p-deep"/>') + csvText(q[0], y - 18, q[1], {fs:17, a:'middle', c:'ddp-ct'}); });
    [0, 1].forEach(function(i){ var x = i ? 184 : 4, t = 166, d = i * 2 + 3, g = '';
      s += two(x, i, i ? f.b : f.a, 152, 1) + e5pIn(d, panel(x, t - 4, 172, 187, 1)) + txt(x + 86, t + 18, f.who[i], 'csv-t');
      if (!i) { [[22, 40], [40, 52], [22, 64]].forEach(function(q){ g += e5pDot(x + q[0] + 8, t + q[1] + 4, 11, 'e5p-gold') + e5pDot(x + q[0] + 12, t + q[1] + 1, 2.5, 'e5p-deep'); });
        g += e5pArrow(x + 66, t + 56, x + 96, t + 56, 'e5p-deep', 6); [[112, 44], [132, 42], [122, 58], [144, 58], [112, 72], [134, 74]].forEach(function(q){ g += e5pDot(x + q[0], t + q[1], 7, 'ddp-coral'); }); }
      else { [[26, 44], [44, 50], [28, 66]].forEach(function(q){ g += '<path transform="translate(' + (x + q[0]) + ' ' + (t + q[1]) + ')" d="M0 -9 L8 -4.5 V4.5 L0 9 L-8 4.5 V-4.5 Z" class="e5p-gold"/>'; });
        g += drop(x + 62, t + 62, 1, 'e5p-teal') + drop(x + 74, t + 44, 1, 'e5p-teal') + e5pArrow(x + 86, t + 56, x + 110, t + 56, 'e5p-deep', 6);
        g += e5pShape('M' + (x + 118) + ' ' + (t + 34) + ' H' + (x + 156) + ' L' + (x + 152) + ' ' + (t + 78) + ' H' + (x + 122) + ' Z', 'ddp-body') + e5pShape('M' + (x + 120.5) + ' ' + (t + 46) + ' H' + (x + 153.5) + ' L' + (x + 150.6) + ' ' + (t + 76.5) + ' H' + (x + 123.4) + ' Z', 'e5p-gold'); }
      s += e5pIn(d + 1, g) + txt(x + 86, t + 100, f.r1[i]) + e5pIn(d + 2, e5pPart(i ? 'brain' : 'lungs', x + 36, t + 156, 46 / 60, {c:'ddp-coral'})) + txt(x + 66, t + 143, f.r2[i], 'csv-tb', 'start'); });
    function X(v){ return 24 + v * .39; }
    var g0 = 372; s += head(g0 - 2, f.glu);
    [200, 600].forEach(function(v, i){ var yy = g0 + 22 + i * 24; s += e5pIn(6, '<g data-from="' + v + '">' + e5pArrow(X(v), yy, 346, yy, 'ddp-coral', 9) + '</g>'); });
    s += txt(X(200) - 6, g0 + 27, f.a, 'ddp-ct', 'end') + txt(X(600) - 6, g0 + 51, f.b, 'ddp-ct', 'end') + e5pLine('M24 ' + (g0 + 62) + ' H346', 'e5p-line', 2.4);
    [0, 200, 600].forEach(function(v, i){ s += '<path data-tick="' + v + '" d="M' + X(v) + ' ' + (g0 + 56) + ' v12" class="e5p-line" style="stroke-width:2.4"/>' + txt(X(v), g0 + 84, f.ticks[i]); });
    s += txt(180, g0 + 102, f.star, 'csv-t') + head(g0 + 125, f.order) + chain(g0 + 134, 42, f.steps, [0, 0, 0]);
    return foot({h:g0 + 176, s:s}, f.foot);
  };
  CSV_DRAW['dd-medsurg-5'] = function(f){
    var s = e5pIn(0, panel(4, 4, 352, 396)), T = 'e5p-tline', x;
    s += e5pIn(0, e5pShape('M350 296 C300 296 220 302 136 308 C116 308 104 300 92 292 C84 286 74 292 80 300 L90 312 C72 308 48 308 30 312 C20 315 20 324 28 325 C18 327 16 336 26 338 C18 341 19 350 29 351 C24 355 27 362 36 362 C62 366 100 364 136 360 C220 366 300 376 350 378 Z', 'ddp-body'));
    s += e5pIn(1, part('artery', e5pLine('M347 356 C290 352 210 346 138 342 C110 340 80 338 50 337', 'e5p-line', 6)));
    s += e5pIn(1, part('vein', e5pLine('M128 328 C150 324 160 322 180 322 C240 320 300 316 341 314.4', T, 15)));
    s += e5pIn(1, part('fistula', e5pLine('M130 340 C122 338 120 331 128 328', 'ddp-cline', 8)));
    s += e5pArrow(232, 348, 212, 346.6, 'e5p-white', 2.4) + e5pArrow(214, 320.6, 236, 319.8, 'e5p-white', 3.4) + e5pArrow(306, 316.6, 328, 315.4, 'e5p-white', 3.4);
    s += e5pIn(2, '<path data-line="out" d="M176 322 L158 288 C154 280 150 278 140 278 H56 Q40 278 40 262 V42 Q40 26 56 26 H176 Q190 26 190 40 V54" class="e5p-line" style="stroke-width:6"/>');
    s += e5pIn(4, '<path data-line="back" d="M190 232 V246 Q190 260 204 260 H252 C262 260 266 264 268 272 L282 317" class="e5p-line" style="stroke-width:6"/>');
    s += e5pArrow(40, 236, 40, 216, 'e5p-white', 3) + e5pArrow(92, 26, 114, 26, 'e5p-white', 3) + e5pArrow(216, 260, 238, 260, 'e5p-white', 3);
    s += e5pIn(2, e5pDot(40, 150, 23, 'ddp-body') + '<g transform="rotate(35 40 150)">' + csvRect(37, 132, 6, 36, 'e5p-teal', 3) + '</g>' + e5pDot(40, 133, 6, 'e5p-deep') + e5pDot(40, 167, 6, 'e5p-deep'));
    s += e5pIn(3, '<path data-line="din" d="M334 198 H236" class="e5p-tline" style="stroke-width:7"/><path data-line="dout" d="M236 90 H334" class="e5p-tline" style="stroke-width:7"/>' + csvRect(174, 46, 32, 20, 'e5p-deep', 4) + csvRect(174, 222, 32, 18, 'e5p-deep', 4) + part('filter', csvRect(140, 60, 100, 168, 'ddp-body', 12)) + csvRect(143, 72, 94, 144, 'ddp-footbg', 0));
    [159, 190, 221].forEach(function(q){ s += csvRect(q - 7, 64, 14, 160, 'e5p-deep', 3); });
    s += csvRect(143, 63, 94, 9, 'e5p-deep', 4) + csvRect(143, 216, 94, 9, 'e5p-deep', 4);
    [[159, 84], [190, 90], [221, 82], [159, 104], [190, 112], [221, 104], [159, 126], [190, 138], [221, 130], [159, 158]].forEach(function(q){ s += e5pDot(q[0], q[1], 3.6, 'ddp-coral'); });
    [[175, 98], [206, 92], [175, 122], [206, 118], [206, 148]].forEach(function(q){ s += '<g data-cross="1">' + e5pArrow(q[0] - 7, q[1], q[0] + 4, q[1], 'ddp-coral', 2.6) + '</g>'; });
    [159, 190, 221].forEach(function(q){ s += '<g data-dir="blood">' + e5pArrow(q, 176, q, 206, 'e5p-white', 3.4) + '</g>'; });
    [174.5, 205.5].forEach(function(q){ s += '<g data-dir="dialysate">' + e5pArrow(q, 208, q, 166, 'e5p-teal', 4.4) + '</g>'; });
    s += e5pArrow(326, 198, 296, 198, 'e5p-white', 3) + e5pArrow(290, 90, 320, 90, 'e5p-white', 3);
    s += txt(68, 156, f.pump, 'csv-tb', 'start') + point(98, 106, f.filt, 124, 116, 146, 122, 'filter') + txt(298, 34, f.dout) + txt(298, 142, f.din);
    s += txt(96, 268, f.out, 'csv-th') + txt(310, 262, f.back, 'csv-th');
    s += point(112, 388, f.fis, 116, 374, 125, 337, 'fistula', {c:'ddp-ct'}) + point(222, 394, f.art, 232, 380, 246, 350, 'artery') + point(222, 289, f.vein, 222, 294, 222, 316, 'vein');
    var y = 424;
    f.key.forEach(function(k, i){ var l = e5pFit(k, 310, 15); s += i < 2 ? e5pArrow(20, i ? y + 3 : y - 13, 20, i ? y - 13 : y + 3, i ? 'e5p-teal' : 'e5p-deep', 6) : e5pDot(20, y - 5, 6, 'ddp-coral'); s += csvText(38, y, l, {fs:15, lh:19}); y += l.length * 19 + 5; });
    return foot({h:y - 16, s:s}, f.foot);
  };
  CSV_DRAW['dd-medsurg-6'] = function(f){
    var HALF = 'M0 74 H-9 V84 C-10 92 -34 90 -43 99 C-49 105 -51 114 -52 126 L-56 168 C-57 177 -47 178 -45 170 L-37 128 L-33 164 L-31 238 C-35 246 -31 249 -24 249 H-11 C-7 249 -8 244 -8 238 L-3 176 L0 172 Z', LOBE = 'M-1.5 13 C-14 6 -25 14 -27 26 C-31 34 -28 44 -21 48 C-16 54 -7 54 -1.5 50 Z';
    function flip(s, k){ return '<g transform="scale(' + k + ' 1)">' + s + '</g>'; }
    var s = '';
    [0, 1].forEach(function(i){ var x = i ? 184 : 4, k = i ? -1 : 1, d = i * 4, g;
      s += two(x, i, (i ? f.b : f.a).t, 18, 1) + e5pIn(d, panel(x, 30, 172, 260));
      g = flip('<g data-weak="' + (i ? 'left' : 'right') + '">' + part('weak' + i, e5pShape(HALF, 'ddp-coralsoft')) + '</g>', k) + flip(e5pShape(HALF, 'ddp-body'), -k);
      g += e5pShape('M-34 34 C-34 10 -18 -2 0 -2 C18 -2 34 10 34 34 C34 56 20 74 0 74 C-20 74 -34 56 -34 34 Z', 'ddp-body');
      g += flip(e5pShape(LOBE, 'ddp-bone') + e5pLine('M-20 22 C-14 20 -14 28 -8 26 M-22 36 C-16 32 -12 40 -6 36', 'e5p-tline', 1.8), k) + flip('<g data-hit="' + (i ? 'right' : 'left') + '">' + part('hit' + i, e5pShape(LOBE, 'ddp-coralsoft') + e5pShape('M-12 22 C-22 22 -24 34 -18 40 C-12 44 -7 38 -8 30 C-8 26 -8 23 -12 22 Z', 'ddp-coral')) + '</g>', -k);
      g += csvRect(-4, 49, 8, 24, 'ddp-bone', 3);
      g += flip('<path data-path="' + i + '" d="M14 34 C10 48 3 50 3 58 C3 64 -3 64 -3 72 L-3 98 C-6 108 -36 102 -44 118 L-50 166 M-3 98 V150 C-4 166 -19 168 -20 190 V238" class="ddp-cline" style="stroke-width:3.4"/>' + part('cross' + i, e5pDot(0, 62, 5, 'e5p-deep')), k);
      s += at(x + 86, 40, g, d + 1, ' scale(.97)');
      s += txt(x + 28, 48, f.R, 'csv-tb') + txt(x + 145, 48, f.L, 'csv-tb');
      var m = function(q){ return x + 86 + k * q; };
      s += point(m(58), 113, f.hit, m(48), 98, m(17), 73, 'hit' + i, {c:'ddp-ct'});
      s += point(m(-58), 92, f.cross, m(-34), 96, m(-3), 100, 'cross' + i);
      s += point(m(-58), 274, f.weak, m(-50), 260, m(-26), 240, 'weak' + i, {c:'ddp-ct'}); });
    f.rows.forEach(function(r, i){ var t = 300 + i * 48; s += e5pIn(i + 5, panel(4, t, 172, 42) + panel(184, t, 172, 42)) + txt(90, t + 17, r[0], 'csv-tm') + txt(270, t + 17, r[0], 'csv-tm') + txt(90, t + 35, r[1]) + txt(270, t + 35, r[2]); });
    return foot({h:442, s:s}, f.foot);
  };
  CSV_DRAW['dd-medsurg-7'] = function(f){
    var s = e5pIn(0, panel(4, 4, 352, 262)), g = '';
    g += e5pShape('M178 26 C246 26 294 74 294 130 C294 190 244 236 178 236 C112 236 62 190 62 130 C62 74 110 26 178 26 Z', 'ddp-fat') + e5pLine('M178 26 C246 26 294 74 294 130 C294 190 244 236 178 236 C112 236 62 190 62 130 C62 74 110 26 178 26 Z', 'e5p-line', 2) + '<ellipse cx="178" cy="130" rx="104" ry="92" class="ddp-mint"/>';
    g += part('ant', e5pShape('M188 40 L192 116 L120 132 L104 124 L81 97 A104 92 0 0 1 188 38.4 Z', 'ddp-coralsoft'));
    g += part('lat', e5pShape('M81 97 L104 124 L98 144 L79.7 160 A104 92 0 0 1 81 97 Z', 'ddp-mint'));
    g += part('deep', e5pShape('M114 142 L192 118 L262 106 C260 144 230 169 190 171 C150 173 124 164 112 148 Z', 'ddp-mint'));
    g += part('sup', e5pShape('M79.7 160 L98 144 L112 148 C124 164 150 173 190 171 C230 169 260 144 262 106 L280 112 A104 92 0 0 1 79.7 160 Z', 'ddp-mint'));
    g += part('fascia', '<ellipse cx="178" cy="130" rx="104" ry="92" class="e5p-line" style="stroke-width:3.6"/>' + e5pLine('M81 97 L104 124 M98 144 L79.7 160 M114 133 L190 117 M112 148 C124 164 150 173 190 171 C230 169 260 144 262 106', 'e5p-line', 3));
    g += part('tibia', e5pShape('M190 42 Q250 52 264 104 Q230 112 192 120 Q196 84 190 42 Z', 'ddp-body')) + part('fibula', e5pShape('M108 122 C118 122 122 130 119 138 C116 148 104 150 98 144 C92 136 98 122 108 122 Z', 'ddp-body'));
    g += part('artery', e5pDot(162, 112, 7.5, 'e5p-deep') + e5pDot(162, 112, 4, 'e5p-white'));
    s += e5pIn(1, g);
    s += e5pIn(3, '<g data-push="1">' + e5pArrow(120, 78, 107, 67, 'ddp-coral', 5) + '</g><g data-push="1">' + e5pArrow(153, 65, 150, 48, 'ddp-coral', 5) + '</g><g data-push="1">' + e5pArrow(109, 99, 92, 93, 'ddp-coral', 5) + '</g>');
    s += txt(153, 94, f.ant, 'ddp-on') + txt(222, 88, f.tib) + txt(185, 154, f.deep) + txt(178, 195, f.sup);
    s += txt(180, 20, f.front, 'csv-tm') + txt(180, 256, f.back, 'csv-tm') + txt(30, 128, f.outer, 'csv-tm') + txt(326, 128, f.inner, 'csv-tm');
    s += point(36, 74, f.lat, 52, 80, 84, 126, 'lat') + point(38, 226, f.fib, 52, 212, 105, 140, 'fibula') + point(306, 30, f.fas, 282, 54, 262, 76, 'fascia');
    [0, 1].forEach(function(i){ var x = i ? 184 : 4, t = 290, g = '';
      s += two(x, i, i ? f.b : f.a, t, i) + e5pIn(4 + i, panel(x, t + 10, 172, 112, i));
      g += '<g data-big="' + i + '">' + e5pDot(x + 46, t + 46, 19, 'e5p-deep') + e5pDot(x + 46, t + 46, 13, 'e5p-white') + '</g>';
      [[112, 32], [134, 46], [112, 60]].forEach(function(q){ g += '<g data-small="' + i + '"><ellipse cx="' + (x + q[0]) + '" cy="' + (t + q[1]) + '" rx="' + (i ? 11 : 9) + '" ry="' + (i ? 2.2 : 9) + '" class="' + (i ? 'ddp-coral' : 'e5p-deep') + '"/>' + (i ? '' : '<ellipse cx="' + (x + q[0]) + '" cy="' + (t + q[1]) + '" rx="5.5" ry="5.5" class="e5p-white"/>') + '</g>'; });
      if (i) [[112, 20, 27], [134, 32, 41], [112, 72, 65]].forEach(function(q){ g += e5pArrow(x + q[0], t + q[1] - (q[2] > q[1] ? 4 : -4), x + q[0], t + q[2], 'ddp-coral', 3); });
      s += e5pIn(5 + i, g) + txt(x + 44, t + 92, i ? f.bigb : f.big) + txt(x + 126, t + 92, i ? f.smallb : f.small, i ? 'ddp-ct' : 'csv-tb'); });
    s += chain(424, 64, f.steps, [1, 1, 1]);
    return foot({h:488, s:s}, f.foot);
  };
  CSV_DRAW['dd-medsurg-8'] = function(f){
    var s = '';
    function bag(x, y, blood, t, n){ return part(n, e5pLine('M' + x + ' ' + (y - 8) + ' V' + y, 'e5p-line', 2.4) + csvRect(x - 27, y, 54, 64, blood ? 'e5p-deep' : 'ddp-body', 9) + csvRect(x - 5, y + 63, 10, 10, 'e5p-deep', 2)) + txt(x, y + (blood ? 37 : 28), t, blood ? 'csv-tw' : 'csv-tb'); }
    function clamp(x, y, open, n){ return '<g data-clamp="' + n + '" data-open="' + (open ? 1 : 0) + '">' + csvRect(x - 9, y - 6, 18, 12, open ? 'e5p-teal' : 'ddp-coral', 3) + e5pLine(open ? 'M' + x + ' ' + (y - 3.5) + ' V' + (y + 3.5) : 'M' + (x - 5) + ' ' + y + ' H' + (x + 5), 'e5p-wline', 2.6) + '</g>'; }
    function chamber(x, y, n){ return part(n, csvRect(x - 12, y, 24, 46, 'ddp-body', 6) + csvRect(x - 7.5, y + 16, 15, 25, 'ddp-bone', 2) + e5pLine('M' + (x - 7) + ' ' + (y + 22) + ' L' + (x + 7) + ' ' + (y + 36) + ' M' + (x - 7) + ' ' + (y + 30) + ' L' + (x + 1) + ' ' + (y + 38) + ' M' + (x - 1) + ' ' + (y + 19) + ' L' + (x + 7) + ' ' + (y + 27) + ' M' + (x + 7) + ' ' + (y + 22) + ' L' + (x - 7) + ' ' + (y + 36) + ' M' + (x + 1) + ' ' + (y + 19) + ' L' + (x - 7) + ' ' + (y + 27) + ' M' + (x + 7) + ' ' + (y + 30) + ' L' + (x - 1) + ' ' + (y + 38), 'e5p-tline', 1.2)); }
    function arm(x){ return e5pShape('M' + (x + 168) + ' 312 C' + (x + 120) + ' 308 ' + (x + 90) + ' 316 ' + (x + 62) + ' 320 L' + (x + 48) + ' 314 C' + (x + 38) + ' 312 ' + (x + 34) + ' 318 ' + (x + 40) + ' 322 C' + (x + 24) + ' 322 ' + (x + 8) + ' 326 ' + (x + 10) + ' 334 C' + (x + 12) + ' 344 ' + (x + 40) + ' 346 ' + (x + 62) + ' 342 C' + (x + 100) + ' 348 ' + (x + 130) + ' 354 ' + (x + 168) + ' 352 Z', 'ddp-body'); }
    [0, 1].forEach(function(i){ var x = i ? 184 : 4, d = i * 4, g = '', c = x + 86;
      s += two(x, i, (i ? f.b : f.a).t, 18, i) + e5pIn(d, panel(x, 30, 172, 334, i));
      g += e5pLine('M' + (x + 12) + ' 42 H' + (x + 160), 'e5p-mline', 4);
      if (!i) {
        g += '<path data-tube="saline" d="M' + (x + 112) + ' 122 V150 C' + (x + 112) + ' 172 ' + c + ' 164 ' + c + ' 190" class="e5p-tline" style="stroke-width:5"/><path data-tube="blood" d="M' + (x + 52) + ' 122 V150 C' + (x + 52) + ' 172 ' + c + ' 164 ' + c + ' 190" class="e5p-line" style="stroke-width:5"/>';
        g += '<path data-tube="line" d="M' + c + ' 232 V290 C' + c + ' 310 ' + (x + 92) + ' 318 ' + (x + 112) + ' 330" class="e5p-line" style="stroke-width:5"/>';
        g = arm(x) + g + bag(x + 52, 50, 1, f.blood, 'bloodbag') + bag(x + 112, 50, 0, f.ns, 'salinebag') + clamp(x + 52, 142, 1, 'blood') + clamp(x + 112, 142, 0, 'saline') + chamber(c, 188, 'filter0') + part('roller', csvRect(c - 9, 252, 18, 24, 'e5p-teal', 4) + e5pDot(c, 264, 5, 'e5p-white'));
        s += e5pIn(d + 1, g) + txt(x + 21, 147, f.open, 'csv-th') + txt(x + 146, 147, f.shut, 'ddp-ct');
        s += point(x + 142, 216, f.filt, x + 120, 212, x + 91, 218, 'filter0') + point(x + 32, 250, f.roll, x + 58, 256, x + 80, 262, 'roller');
      } else {
        g = arm(x) + g + '<path data-tube="off" d="M' + (x + 48) + ' 122 V176 M' + (x + 48) + ' 212 V232 C' + (x + 48) + ' 242 ' + (x + 30) + ' 242 ' + (x + 24) + ' 236" class="e5p-line" style="stroke-width:5"/>' + csvRect(x + 16, 228, 12, 10, 'ddp-coral', 3) + '<path data-tube="new" d="M' + (x + 120) + ' 122 V296 C' + (x + 120) + ' 314 ' + (x + 112) + ' 318 ' + (x + 112) + ' 330" class="e5p-tline" style="stroke-width:5"/>';
        g += bag(x + 48, 50, 1, f.blood, 'bloodbag') + bag(x + 120, 50, 0, f.ns, 'salinebag') + clamp(x + 48, 142, 0, 'blood') + chamber(x + 48, 172, 'filter1') + csvRect(x + 109, 178, 22, 34, 'ddp-body', 6) + e5pLine('M' + (x + 120) + ' 180 V190', 'e5p-tline', 3) + clamp(x + 120, 232, 1, 'new');
        s += e5pIn(d + 1, g) + txt(x + 87, 147, f.stop, 'ddp-ct') + txt(x + 147, 257, f.nw, 'csv-th') + txt(x + 56, 262, f.save);
      }
      s += part('iv' + i, '<g data-iv="' + i + '">' + e5pDot(x + 112, 331, 6, 'e5p-teal') + '</g>') + point(x + 146, 300, f.iv, x + 139, 304, x + 115, 329, 'iv' + i); });
    var y = 388, W = 312;
    s += head(y, f.bar) + e5pIn(7, '<g data-bar="240">' + csvRect(24, y + 12, W, 16, 'ddp-mint', 0) + '</g><g data-bar="15">' + csvRect(24, y + 12, W * 15 / 240, 16, 'ddp-coral', 0) + '</g>');
    s += txt(24, y + 48, f.t0, 'csv-tm', 'start') + txt(336, y + 48, f.t4, 'csv-tm', 'end') + txt(180, y + 70, f.first, 'ddp-ct');
    return foot({h:y + 74, s:s}, f.foot);
  };
  CSV_DRAW['dd-medsurg-9'] = function(f){
    var s = e5pIn(0, panel(4, 4, 352, 112, 1)), X0 = 40, H = 12, B = 372, i;
    s += e5pIn(1, part('vessel', csvRect(4, 30, 352, 30, 'ddp-footbg', 0)) + '<path d="M4 30 H356 M4 60 H60 M76 60 H128 M144 60 H214 M230 60 H286 M302 60 H356" class="e5p-line" style="stroke-linecap:butt;stroke-width:3.4"/>');
    for (i = 0; i < 7; i++) s += e5pPart('rbc', 30 + i * 50, 45 + (i % 2 ? 3 : -3), .34, {c:'e5p-deep'});
    [68, 136, 222, 294].forEach(function(x){ s += '<g data-leak="1">' + e5pArrow(x, 54, x, 76, 'ddp-coral', 4) + '</g>' + drop(x - 12, 84, .62, 'ddp-coral') + drop(x + 12, 82, .62, 'ddp-coral'); });
    s += txt(180, 23, f.ves) + txt(180, 108, f.leak, 'ddp-ct');
    s += head(140, f.amt);
    [f.f1, f.f2].forEach(function(r, k){ var x = k ? 184 : 4; s += e5pIn(3, csvRect(x, 150, 172, 48, 'ddp-mint', 10)) + txt(x + 86, 169, r[0], 'csv-th') + txt(x + 86, 188, r[1]); });
    s += e5pIn(4, '<g data-block="8">' + csvRect(X0, B - 128, 8 * H, 128, 'e5p-teal', 0) + '</g><g data-block="16">' + csvRect(X0 + 8 * H, B - 64, 16 * H, 64, 'ddp-bone', 0) + '</g>');
    s += e5pLine('M' + X0 + ' ' + B + ' H' + (X0 + 24 * H), 'e5p-line', 2.6);
    [0, 8, 24].forEach(function(h, k){ s += '<path data-hour="' + h + '" d="M' + (X0 + h * H) + ' ' + B + ' v7" class="e5p-line" style="stroke-width:2.4"/>' + txt(X0 + h * H, B + 23, f.ticks[k]); });
    s += txt(180, B + 42, f.ax, 'csv-tm');
    s += txt(X0 + 52, B - 84, f.h1, 'csv-tw').replace('font-size="15"', 'font-size="18"') + txt(X0 + 54, B - 62, f.h1b, 'csv-tw') + txt(X0 + 192, B - 36, f.h2, 'csv-tb').replace('font-size="15"', 'font-size="18"') + txt(X0 + 192, B - 15, f.h2b);
    s += '<path data-late="1" d="M' + (X0 + 2 * H) + ' ' + B + ' V' + (B - 146) + '" class="e5p-ring"/>' + txt(X0 + 2 * H - 2, B - 152, f.late, 'csv-tb', 'start');
    return foot({h:B + 46, s:s}, f.foot);
  };
  CSV_DRAW['dd-medsurg-10'] = function(f){
    var X0 = 116, D = 30, T = 52, L = 44, s = e5pIn(0, panel(4, 4, 104, 274)), i, g = '';
    var BODY = 'M-7 34 V44 C-9 52 -36 50 -42 62 C-46 72 -47 110 -50 138 C-51 147 -42 148 -41 140 L-33 96 L-31 130 L-34 160 L-30 200 L-27 240 C-30 248 -28 250 -22 250 H-12 C-8 250 -9 244 -10 238 L-8 200 L0 164 L8 200 L10 238 C9 244 8 250 12 250 H22 C28 250 30 248 27 240 L30 200 L34 160 L31 130 L33 96 L41 140 C42 148 51 147 50 138 C47 110 46 72 42 62 C36 50 9 52 7 44 V34 Z';
    g += e5pDot(0, 20, 16, 'ddp-body') + e5pShape(BODY, 'ddp-body') + e5pLine('M0 36 V68', 'e5p-mline', 4);
    g += part('lungs', e5pShape('M-5 66 C-18 60 -27 76 -26 102 C-20 106 -10 104 -6 99 Z M5 66 C18 60 27 76 26 102 C20 106 10 104 6 99 Z', 'ddp-mint'));
    g += part('cut', e5pLine('M0 112 V146 M-4 118 H4 M-4 126 H4 M-4 134 H4 M-4 142 H4', 'ddp-cline', 2.2)) + part('leg', e5pLine('M19 200 V232', 'e5p-tline', 5));
    s += at(56, 14, g, 1);
    [[56, 62, 'airway'], [40, 101, 'lungs'], [44, 138, 'cut'], [68, 152, 'cut'], [75, 228, 'leg']].forEach(function(q, k){ s += '<g data-spot="' + q[2] + '">' + e5pIn(k + 2, badge(q[0], q[1], f.n[k], 9)) + '</g>'; });
    for (i = 0; i < 8; i++) s += csvRect(X0 + i * D, 28, D, 250, i % 2 ? 'e5p-white' : 'ddp-footbg', 0) + txt(X0 + i * D + 15, 44, f.days[i], 'csv-tb');
    s += txt(X0 - 4, 20, f.day, 'csv-tm', 'start');
    [[0, .5, 1], [1, 3, 0], [3, 8, 0], [5, 8, 0], [0, 8, 0]].forEach(function(q, k){ var y = T + k * L, x = X0 + q[0] * D, w = (q[1] - q[0]) * D;
      s += csvText(X0 + 26, y + 17, f.lanes[k], {fs:15, c:'csv-tb'}) + badge(X0 + 11, y + 12, f.n[k], 9) + e5pIn(k + 3, '<g data-lane="' + (k + 1) + '" data-days="' + q[0] + ',' + q[1] + '">' + csvRect(x, y + 25, w, 13, k ? 'e5p-teal' : 'ddp-coral', 3) + '</g>');
      if (!k) s += csvText(x + w + 7, y + 37, f.first, {fs:15, c:'ddp-ct'}); });
    var y = 304; s += head(y, f.bleed) + e5pIn(7, panel(4, y + 10, 352, 122, 1));
    s += e5pLine('M20 ' + (y + 112) + ' H340', 'e5p-mline', 2) + txt(340, y + 127, f.time, 'csv-tm', 'end');
    s += e5pIn(8, '<path data-curve="hr" d="M20 ' + (y + 90) + ' H60 C110 ' + (y + 90) + ' 130 ' + (y + 46) + ' 200 ' + (y + 38) + ' S300 ' + (y + 30) + ' 340 ' + (y + 28) + '" class="ddp-cline" style="stroke-width:4"/><path data-curve="bp" d="M20 ' + (y + 60) + ' H215 C262 ' + (y + 60) + ' 272 ' + (y + 96) + ' 340 ' + (y + 104) + '" class="e5p-line" style="stroke-width:4"/>');
    s += '<path data-act="1" d="M150 ' + (y + 40) + ' V' + (y + 112) + '" class="e5p-ring"/>' + txt(150, y + 127, f.act, 'ddp-ct') + txt(20, y + 30, f.hr, 'ddp-ct', 'start') + txt(250, y + 102, f.bp, 'csv-tb', 'end');
    return foot({h:y + 130, s:s}, f.foot);
  };
  CSV_DRAW['dd-complex-1'] = function(f){
    var s = e5pIn(0, panel(4, 4, 352, 330)), g = '';
    g += e5pShape('M163 82 V96 C160 108 92 104 78 124 C68 140 72 190 74 240 L70 334 H290 L286 240 C288 190 292 140 282 124 C268 104 200 108 197 96 V82 C214 76 222 62 222 46 C222 22 204 8 180 8 C156 8 138 22 138 46 C138 62 146 76 163 82 Z', 'ddp-body');
    g += part('brain', '<g transform="translate(180 42)">' + e5pPart('brain', 0, 0, 1, {c:'ddp-coral'}) + '</g>');
    g += part('esophagus', e5pLine('M180 84 V184 C180 192 184 196 192 198', 'e5p-tline', 12));
    g += part('stomach', e5pShape('M188 192 C194 176 234 168 248 190 C260 214 244 248 214 252 C206 253 198 253 191 254 L189 242 C200 240 210 232 208 220 C206 210 186 212 188 192 Z', 'ddp-bone'));
    g += part('liver', e5pShape('M82 190 C96 172 144 172 176 182 C186 186 184 194 172 200 C150 210 138 226 104 232 C84 234 76 208 82 190 Z', 'ddp-coralsoft'));
    [[96, 198], [112, 190], [110, 212], [128, 202], [130, 188], [146, 192], [94, 216], [160, 190]].forEach(function(q){ g += e5pDot(q[0], q[1], 6, 'ddp-body'); });
    g += part('gut', e5pLine('M118 286 H232 C246 286 246 302 232 302 H128 C114 302 114 318 128 318 H236', 'e5p-tline', 12));
    s += e5pIn(1, g);
    s += e5pIn(2, part('portal', '<path data-flow="portal" d="M158 286 C160 260 156 232 142 206" class="e5p-line" style="stroke-width:10"/>')) + e5pArrow(156.5, 256, 153, 235, 'e5p-white', 3);
    s += e5pIn(3, '<g data-block="1">' + cross(145, 211, 10) + '</g>');
    s += e5pIn(4, '<path data-flow="detour" d="M158 262 C178 256 188 238 184 220 C181 206 168 200 168 176 V136" class="ddp-cline" style="stroke-width:5"/>' + part('varices', e5pDot(168, 176, 7, 'ddp-coral') + e5pDot(192, 170, 7, 'ddp-coral') + e5pDot(167, 158, 8, 'ddp-coral') + e5pDot(193, 150, 7.5, 'ddp-coral') + e5pDot(168, 140, 6.5, 'ddp-coral') + e5pLine('M184 204 C196 196 192 180 192 168 C192 158 193 150 193 138', 'ddp-cline', 5)));
    s += e5pIn(5, e5pLine('M168 122 V96', 'ddp-cline', 3.4).replace('/>', ' stroke-dasharray="5 5"/>') + '<g data-up="1">' + e5pArrow(168, 93, 168, 71, 'ddp-coral', 4) + '</g>');
    s += txt(36, 30, f.right, 'csv-tm') + txt(324, 30, f.left, 'csv-tm');
    s += point(276, 52, f.brain, 254, 48, 204, 44, 'brain', {c:'ddp-ct'}) + point(312, 98, f.eso, 274, 94, 184, 104, 'esophagus') + point(320, 156, f.varx, 292, 153, 196, 152, 'varices', {c:'ddp-ct'}) + point(322, 222, f.sto, 292, 216, 240, 208, 'stomach') + point(36, 196, f.liver, 60, 200, 88, 206, 'liver', {c:'ddp-ct'}) + point(36, 256, f.pv, 60, 268, 158, 276, 'portal') + point(320, 306, f.gut, 304, 302, 238, 300, 'gut');
    [[128, 236, 1], [210, 172, 2], [150, 302, 3], [152, 96, 4]].forEach(function(q){ s += badge(q[0], q[1], f.n[q[2] - 1], 10); });
    var y = 358;
    f.steps.forEach(function(t, i){ var l = e5pFit(t, 310, 15); s += e5pIn(i + 5, badge(18, y - 5, f.n[i], 11) + csvText(38, y, l, {fs:15, lh:18})); y += l.length * 18 + 8; });
    return foot({h:y - 18, s:s}, f.foot);
  };
  CSV_DRAW['dd-complex-5'] = function(f){
    var s = e5pIn(0, panel(4, 4, 352, 204, 1)), g = '';
    g += '<path data-vessel="artery" d="M78 76 C100 30 210 30 262 86" class="e5p-line" style="stroke-width:5"/><path data-vessel="vein" d="M262 112 C210 124 150 122 92 112" class="ddp-cline" style="stroke-width:19"/>';
    g += part('heart', e5pPart('heart', 62, 104, 1.25, {c:'ddp-coral'})) + part('kidney', e5pPart('kidney', 288, 100, 1.3, {c:'e5p-teal', flip:true}));
    s += e5pIn(1, g) + '<g data-go="out">' + e5pArrow(156, 42.5, 182, 42.5, 'e5p-deep', 6) + '</g><g data-go="back">' + e5pArrow(194, 119.5, 158, 119, 'e5p-white', 5) + '</g>';
    s += txt(180, 25, f.out) + txt(168, 80, f.vein, 'ddp-ct') + csvText(62, 104, f.heart, {fs:15, a:'middle', c:'csv-tw'}) + txt(304, 158, f.kid);
    s += e5pIn(3, e5pLine('M272 164 C240 184 110 184 72 158', 'ddp-cline', 6) + '<g data-go="load">' + e5pArrow(84, 167, 64, 150, 'ddp-coral', 6) + '</g>') + txt(180, 200, f.hold, 'ddp-ct');
    var P = 'M62 276 C84 276 78 300 94 296 C112 290 96 268 116 270 C132 272 130 290 130 304 V366 C130 388 158 388 158 366 V300 C158 278 176 268 190 280 C204 294 212 262 230 270 C250 276 284 268 284 296 V392';
    s += head(230, f.tub) + e5pIn(4, panel(4, 240, 352, 166)) + e5pIn(4, '<path data-tubule="1" d="' + P + '" class="e5p-line" style="stroke-width:17"/>' + e5pLine(P, 'e5p-wline', 12) + part('filter', e5pShape('M62 262 C40 246 20 262 20 278 C20 294 40 306 62 290 C52 284 52 268 62 262 Z', 'ddp-body') + e5pDot(40, 276, 11, 'e5p-teal')));
    s += e5pArrow(130, 330, 130, 356, 'e5p-teal', 4) + e5pArrow(284, 350, 284, 384, 'e5p-teal', 5);
    s += '<g data-site="1">' + e5pIn(5, badge(158, 334, f.n[0], 12)) + '</g><g data-site="2">' + e5pIn(6, badge(212, 274, f.n[1], 12)) + '</g>';
    s += txt(40, 322, f.filt) + txt(206, 348, f.d1) + txt(228, 304, f.d2) + txt(325, 326, f.ur, 'csv-th');
    [0, 1].forEach(function(i){ var x = i ? 184 : 4, t = 416; s += e5pIn(7, csvRect(x, t, 172, 98, i ? 'ddp-coralbox' : 'ddp-mint', 12)) + two(x, i, i ? f.bad : f.good, t + 20, i) + csvText(x + 86, t + 39, (i ? f.bl : f.gl).join('\n').split('\n'), {fs:15, a:'middle', lh:17}); });
    return foot({h:516, s:s}, f.foot);
  };
  CSV_DRAW['dd-complex-6'] = function(f){
    var s = '';
    [0, 1].forEach(function(i){ var x = i ? 184 : 4, c = x + 86, d = i * 3, g = '', win = i ? 6 : 16, wout = i ? 17 : 9, k;
      s += two(x, i, (i ? f.b : f.a).t, 18, i) + e5pIn(d, panel(x, 30, 172, 220, i));
      g += e5pShape('M' + (c - 34) + ' 100 C' + (c - 48) + ' 130 ' + (c - 34) + ' 164 ' + (c - 9) + ' 166 V196 H' + (c + 9) + ' V166 C' + (c + 34) + ' 164 ' + (c + 48) + ' 130 ' + (c + 34) + ' 100 C' + (c + 24) + ' 154 ' + (c - 24) + ' 154 ' + (c - 34) + ' 100 Z', 'ddp-body');
      g += '<path data-in="' + i + '" d="M' + (x + 4) + ' 92 H' + (c - 12) + '" class="e5p-line" style="stroke-linecap:butt;stroke-width:' + win + '"/><path data-out="' + i + '" d="M' + (c + 12) + ' 92 H' + (x + 168) + '" class="e5p-line" style="stroke-linecap:butt;stroke-width:' + wout + '"/>';
      g += e5pLine('M' + (c - 14) + ' 92 C' + (c - 30) + ' 112 ' + (c - 18) + ' 136 ' + (c - 8) + ' 128 C' + (c + 2) + ' 118 ' + (c - 12) + ' 100 ' + c + ' 98 C' + (c + 12) + ' 100 ' + (c - 2) + ' 118 ' + (c + 8) + ' 128 C' + (c + 18) + ' 136 ' + (c + 30) + ' 112 ' + (c + 14) + ' 92', 'e5p-line', i ? 6 : 9);
      g += e5pArrow(x + 14, 92, x + 42, 92, 'e5p-white', i ? 1.6 : 4) + e5pArrow(x + 130, 92, x + 158, 92, 'e5p-white', i ? 4 : 2.6);
      for (k = 0; k < (i ? 1 : 4); k++) g += '<g data-drop="' + i + '">' + drop(c + (i ? 0 : k % 2 ? 4 : -4), 160 + k * 10, .5, 'e5p-gold') + '</g>';
      s += e5pIn(d + 1, g, 'translate(0 14)') + txt(x + 34, 62, i ? f.n : f.inn, i ? 'ddp-ct' : 'csv-tb') + txt(x + 124, i ? 48 : 62, i ? f.w : f.out, i ? 'ddp-ct' : 'csv-tb') + txt(c, 226, f.p[i], i ? 'ddp-ct' : 'csv-th'); });
    s += e5pIn(4, csvRect(184, 255, 172, 27, 'ddp-coralbox', 10)) + txt(270, 274, f.d);
    s += head(303, f.k);
    [0, 1].forEach(function(i){ var x = i ? 184 : 4, t = 332, c = x + 86, g, k, K = function(a, b, kind){ return '<g data-k="' + kind + i + '">' + e5pDot(a, b, 10, 'e5p-deep') + csvText(a, b + 5.2, f.K, {fs:15, a:'middle', c:'csv-tw'}) + '</g>'; };
      s += two(x, i, (i ? f.e : f.c).t, t - 4, i);
      g = panel(x, t + 4, 172, 122, i) + csvRect(x, t + 62, 64, 14, 'e5p-teal', 0) + csvRect(x + 108, t + 62, 64, 14, 'e5p-teal', 0) + e5pShape('M' + x + ' ' + (t + 76) + ' h172 v34 q0 16 -16 16 h-140 q-16 0 -16 -16 Z', 'e5p-gold');
      if (i) { g += '<g data-gate="shut">' + csvRect(x + 64, t + 62, 17, 14, 'ddp-coral', 0) + csvRect(x + 91, t + 62, 17, 14, 'ddp-coral', 0) + e5pArrow(c, t + 56, c, t + 88, 'e5p-deep', 3) + '</g>' + K(c, t + 104, 'urine'); [[70, 22], [96, 22], [122, 24], [148, 20], [76, 46], [102, 46], [130, 48]].forEach(function(q){ g += K(x + q[0], t + q[1], 'blood'); }); }
      else { g += '<g data-gate="open">' + e5pArrow(c, t + 42, c, t + 92, 'e5p-deep', 7) + '</g>'; [[78, 24], [114, 28]].forEach(function(q){ g += K(x + q[0], t + q[1], 'blood'); }); [[66, 104], [90, 110], [114, 102], [140, 110]].forEach(function(q){ g += K(x + q[0], t + q[1], 'urine'); }); }
      s += e5pIn(5 + i, g) + txt(x + 28, t + 28, f.bl) + csvText(x + 28, t + 107, f.ur, {fs:15, a:'middle', c:'ddp-on'});
      s += csvText(c, t + 146, e5pFit(f.cap[i], 172, 15), {fs:15, a:'middle', c:i ? 'ddp-ct' : 'csv-tb', lh:18}); });
    return foot({h:518, s:s}, f.foot);
  };
  CSV_DRAW['dd-complex-8'] = function(f){
    var k = e5pThree(f.cols, 222, [0, 0, 1], function(x, i, d){ var c = x + 56, g = '', own = [1, 0, .1][i], tab = [0, 1, 0][i];
      g += part('brain' + i, e5pPart('brain', c, 62, .78, {c:'e5p-teal'}));
      if (!i) g += '<g data-sig="0">' + e5pArrow(c - 16, 90, c - 16, 132, 'e5p-deep', 6) + '</g>'; else g += e5pLine('M' + (c - 16) + ' 92 V128', 'e5p-ring') + cross(c - 16, 110, 9);
      g += e5pPart('kidney', c - (i === 1 ? 10 : 0), 180, .8, {c:'ddp-bone', flip:true}) + '<g data-gland="' + i + '">' + part('adr' + i, '<g transform="translate(' + (c - (i === 1 ? 10 : 0)) + ' 150) scale(' + (i ? .62 : 1) + ')">' + e5pShape('M-20 9 C-16 -6 -8 -14 2 -14 C12 -12 18 -2 20 9 C10 4 -8 4 -20 9 Z', i ? 'e5p-muted' : 'e5p-teal') + '</g>') + '</g>';
      g += '<g data-tank="' + i + '">' + csvRect(c - 44, 226, 88, 18, 'ddp-body', 5) + '</g>';
      if (own) g += '<g data-own="' + i + '">' + csvRect(c - 42, 228, 84 * own, 14, i ? 'ddp-coral' : 'e5p-teal', 3) + '</g>';
      if (tab) g += '<g data-tab="' + i + '">' + csvRect(c - 42, 228, 84, 14, 'e5p-deep', 3) + '</g>' + e5pPart('pill', c + 40, 148, .46, {c:'e5p-deep'}) + e5pPart('pill', c + 40, 168, .46, {c:'e5p-deep'}) + e5pArrow(c + 40, 182, c + 40, 204, 'e5p-deep', 5);
      return e5pIn(d, g) + txt(c + 24, i ? 106 : 101, i ? f.off : f.sig, i ? 'ddp-ct' : 'csv-tb') + (i ? '' : point(c + 26, 125, f.adr, c + 20, 129, c + 9, 143, 'adr0')) + txt(c, 219, f.cor); });
    var s = k.s, y = k.h + 24, B = y + 124, X = 16;
    s += head(y, f.glu) + e5pIn(7, panel(4, y + 8, 352, 142));
    [0, 1, 2].forEach(function(i){ s += '<g data-part-of-day="' + i + '">' + csvRect(X + i * 110, y + 16, 108, 108, i ? 'ddp-coralbg' : 'e5p-white', 0) + '</g>' + txt(X + 54 + i * 110, B + 19, f.day[i], 'csv-tb'); });
    s += e5pIn(8, '<path data-glu="1" d="M' + X + ' ' + (B - 20) + ' C60 ' + (B - 20) + ' 96 ' + (B - 24) + ' 124 ' + (B - 42) + ' C160 ' + (B - 70) + ' 200 ' + (B - 84) + ' 238 ' + (B - 84) + ' C280 ' + (B - 84) + ' 310 ' + (B - 60) + ' 344 ' + (B - 34) + '" class="ddp-cline" style="stroke-width:4.5"/>');
    s += e5pPart('pill', 36, B - 38, .5, {c:'e5p-deep'}) + txt(68, y + 42, f.fast) + txt(238, y + 32, f.high, 'ddp-ct');
    return foot({h:y + 148, s:s}, f.foot);
  };
  CSV_DRAW['dd-pharm-6'] = function(f){
    var s = e5pIn(0, panel(4, 4, 352, 326)), C = 180, i;
    function stop(n, to, x1, y1, x2, y2){ var a = Math.atan2(y2 - y1, x2 - x1), dx = -Math.sin(a) * 10, dy = Math.cos(a) * 10, r = function(v){ return Math.round(v * 10) / 10; }; return '<path data-stop="' + n + '" data-target="' + to + '" d="M' + x1 + ' ' + y1 + ' L' + x2 + ' ' + y2 + '" class="ddp-cline" style="stroke-width:4"/>' + e5pLine('M' + r(x2 + dx) + ' ' + r(y2 + dy) + ' L' + r(x2 - dx) + ' ' + r(y2 - dy), 'ddp-cline', 5); }
    function node(y, t, n, w, c){ return '<g data-node="' + n + '">' + csvRect(C - w / 2, y - 16, w, 32, c, 16) + '</g>' + txt(C, y + 5.5, t, c === 'ddp-coral' ? 'ddp-on' : 'csv-tw'); }
    s += e5pIn(1, part('liver', '<g transform="translate(178 42) scale(2.3 1.75)">' + e5pShape('M-28 -8 C-24 -20 -4 -20 8 -18 C20 -16 30 -14 29 -8 C28 0 14 4 4 10 C-6 17 -18 20 -25 14 C-31 8 -31 0 -28 -8 Z', 'ddp-bone') + '</g>')) + txt(156, 36, f.liver) + txt(156, 55, f.vk, 'csv-th');
    s += '<g data-flow="make">' + e5pArrow(C, 64, C, 93, 'e5p-deep', 7) + '</g>';
    f.fac.forEach(function(t, k){ s += '<g data-factor="' + k + '">' + e5pIn(2, e5pDot(C - 63 + k * 42, 112, 17, 'ddp-body')) + '</g>' + txt(C - 63 + k * 42, 117.5, t); });
    s += txt(C, 148, f.made, 'csv-t') + e5pArrow(C, 154, C, 174, 'e5p-deep', 7) + node(192, f.xa, 'xa', 92, 'e5p-deep') + e5pArrow(C, 210, C, 232, 'e5p-deep', 7) + node(250, f.th, 'th', 92, 'e5p-deep') + e5pArrow(C, 268, C, 288, 'e5p-deep', 7) + node(306, f.clot, 'clot', 76, 'ddp-coral');
    s += e5pIn(4, stop('warfarin', 'make', 100, 84, 168, 76)) + txt(54, 82, f.war, 'ddp-ct') + txt(54, 100, f.slow, 'csv-t');
    s += e5pIn(5, stop('heparin', 'xa', 108, 205, 127, 195) + stop('heparin', 'th', 108, 220, 127, 243)) + txt(56, 208, f.hep, 'ddp-ct');
    s += e5pIn(6, stop('apixaban', 'xa', 252, 192, 234, 192)) + txt(304, 188, f.api, 'ddp-ct') + e5pIn(6, stop('dabigatran', 'th', 252, 250, 234, 250)) + txt(304, 255, f.dab, 'ddp-ct');
    var y = 352, X = [12, 118, 246];
    f.head.forEach(function(h, k){ s += csvText(X[k], y, h, {fs:15, c:'csv-th'}); });
    y += 8;
    f.rows.forEach(function(r, k){ var n = Math.max.apply(0, r.map(function(q){ return q.split('\n').length; })), h = n * 18 + 10; s += e5pIn(7, csvRect(4, y, 352, h, k % 2 ? 'e5p-white' : 'e5p-bg', 8)); r.forEach(function(q, j){ s += csvText(X[j], y + 20, q.split('\n'), {fs:15, lh:18, c:j ? 'csv-t' : 'csv-tb'}); }); y += h; });
    return foot({h:y - 2, s:s}, f.foot);
  };
})();

"use strict";
(function(){
  var at = ddpAt, foot = ddpFoot, part = ddpPart, point = ddpPoint, sh = e5pShape, ln = e5pLine, dot = e5pDot, arr = e5pArrow;
  function pairs(y, rows){ return rows.map(function(r, i){ var t = y + i * 46; return e5pIn(i + 5, [4, 184].map(function(x, j){ return csvRect(x, t, 172, 41, 'e5p-bg', 10) + csvText(x + 86, t + 16, j && r[3] || r[0], {fs:15, a:'middle', c:'csv-tm'}) + csvText(x + 86, t + 34, r[j + 1], {fs:15.5, a:'middle', c:'csv-tb'}); }).join('')); }).join(''); }
  function tiles(y, h, list, c){ return list.map(function(r, i){ var x = 4 + i * 120, a = e5pFit(r[0], 104, 15, true), b = e5pFit(r[1], 106, 15); return e5pIn(i + 6, csvRect(x, y, 112, h, c || 'ddp-mint', 12) + csvText(x + 56, y + 21, a, {fs:15, a:'middle', c:'csv-tb', lh:18}) + csvText(x + 56, y + 22 + a.length * 18, b, {fs:15, a:'middle', lh:18})); }).join(''); }
  function tube(d, w, c){ return ln(d, 'e5p-line', w + 5) + ln(d, c || 'e5p-wline', w); }
  function two(f, h, hot, art){ return e5pTwo({a:{t:f.a.t, cap:f.a.cap || ''}, b:{t:f.b.t, cap:f.b.cap || ''}}, h, hot, art); }
  function gem(x, y){ return '<rect x="' + (x - 4.5) + '" y="' + (y - 4.5) + '" width="9" height="9" rx="1.5" transform="rotate(45 ' + x + ' ' + y + ')" class="e5p-deep" data-na="1"/>'; }
  CSV_DRAW['dd-patho-4'] = function(f){
    var k = two(f, 244, [1, 1], function(x, i, d){
      var w = i ? 34 : 70, c = x + 46, s = csvText(x + 86, 51, f.adh[i].split('\n'), {fs:15, a:'middle', c:'ddp-ct', lh:18}) + csvText(c, 92, f.blood, {fs:15, a:'middle', c:'csv-tb'}) + csvText(x + 124, 92, f.tube, {fs:15, a:'middle', c:'csv-tb'}), P = [[-.3, 12], [.25, 30], [-.1, 50], [.32, 68], [-.32, 84], [.12, 104], [-.2, 124], [.28, 138]];
      s += e5pIn(d, '<g data-blood="' + i + '">' + csvRect(c - w / 2, 100, w, 150, 'ddp-mint', 14) + '</g>' + P.map(function(p){ return gem(c + p[0] * (i ? 27 : w), 100 + p[1]); }).join(''));
      s += e5pIn(d + 1, csvRect(x + 112, 100, 24, 86, i ? 'ddp-fat' : 'e5p-gold', 0) + ln('M' + (x + 112) + ' 100 V186 M' + (x + 136) + ' 100 V186', 'e5p-line', 3));
      var H = i ? 52 : 13; s += e5pIn(d + 2, '<g data-urine="' + i + '">' + csvRect(x + 101, 250 - H, 46, H, i ? 'ddp-fat' : 'e5p-gold', 3) + '</g>' + ln('M' + (x + 100) + ' 194 V244 Q' + (x + 100) + ' 251 ' + (x + 107) + ' 251 H' + (x + 141) + ' Q' + (x + 148) + ' 251 ' + (x + 148) + ' 244 V194', 'e5p-line', 3));
      s += e5pIn(d + 3, '<g data-water="' + i + '">' + (i ? arr(x + 124, 106, x + 124, 188, 'ddp-coral', 8) : [116, 142, 168].map(function(y){ return arr(x + 120, y, x + 83, y, 'e5p-teal', 8); }).join('')) + '</g>');
      return s;
    });
    var y = 291, s = k.s + gem(14, y - 5) + csvText(25, y, f.na, {fs:15}) + arr(112, y - 5, 134, y - 5, 'e5p-teal', 7) + csvText(140, y, f.water, {fs:15}) + arr(244, y - 5, 266, y - 5, 'ddp-coral', 7) + csvText(272, y, f.lost, {fs:15});
    return foot({h:y + 14 + 182, s:s + pairs(y + 12, f.rows)}, f.foot);
  };
  CSV_DRAW['dd-patho-5'] = function(f){
    var k = e5pThree(f.cols, 124, [0, 0, 1], function(x, i, d){
      var g = [0, 5, 7][i], v = [1, .55, .22][i], sh3 = [0, -2, -7][i], s = '';
      s += part('skull', sh('M0 -50 C32 -50 48 -28 48 -4 C48 18 36 34 14 38 L13 58 H-13 L-14 38 C-36 34 -48 18 -48 -4 C-48 -28 -32 -50 0 -50 Z', 'ddp-bone'));
      s += '<g data-box="' + i + '">' + sh('M0 -43 C27 -43 41 -24 41 -4 C41 15 30 29 8 32 L7 58 H-7 L-8 32 C-30 29 -41 15 -41 -4 C-41 -24 -27 -43 0 -43 Z', 'e5p-white') + '</g>';
      var R = 33 + g, T = -36 - g * .8, B = 23 + g * .9;
      s += '<g data-brain="' + i + '">' + sh('M0 ' + T + ' C' + R * .66 + ' ' + T + ' ' + R + ' -22 ' + R + ' -4 C' + R + ' 12 ' + R * .74 + ' ' + (B - 2) + ' ' + [6, 7, 9][i] + ' ' + B + ' L' + [4, 4.5, 6.4][i] + ' 57 H-' + [4, 4.5, 6.4][i] + ' L-' + [6, 7, 9][i] + ' ' + B + ' C-' + R * .74 + ' ' + (B - 2) + ' -' + R + ' 12 -' + R + ' -4 C-' + R + ' -22 -' + R * .66 + ' ' + T + ' 0 ' + T + ' Z', 'e5p-teal') + '</g>';
      s += ln('M0 ' + (T + 4) + ' C' + sh3 + ' -22 ' + sh3 + ' -14 ' + sh3 + ' -8', 'e5p-wline', 1.6);
      s += '<g data-csf="' + i + '">' + sh('M' + (sh3 - 2) + ' -4 C' + (sh3 - 4 - 8 * v) + ' ' + (-5 - 14 * v) + ' ' + (sh3 - 6 - 12 * v) + ' ' + (-4 - 12 * v) + ' ' + (sh3 - 5 - 9 * v) + ' ' + (4 * v) + ' C' + (sh3 - 7) + ' ' + 6 * v + ' ' + (sh3 - 4) + ' 2 ' + (sh3 - 2) + ' -4 Z M' + (sh3 + 2) + ' -4 C' + (sh3 + 4 + 8 * v) + ' ' + (-5 - 14 * v) + ' ' + (sh3 + 6 + 12 * v) + ' ' + (-4 - 12 * v) + ' ' + (sh3 + 5 + 9 * v) + ' ' + (4 * v) + ' C' + (sh3 + 7) + ' ' + 6 * v + ' ' + (sh3 + 4) + ' 2 ' + (sh3 + 2) + ' -4 Z', 'e5p-white') + '</g>';
      var b = [1, .62, .4][i]; s += '<g data-vein="' + i + '">' + sh('M' + -10 * b + ' -43 H' + 10 * b + ' L0 ' + (-43 + 13 * b) + ' Z', 'ddp-plac') + [['e5p-wline', 3], ['e5p-line', 0]].map(function(c){ return ln('M-28 -14 C-24 -8 -26 2 -20 8 M28 ' + (i ? 8 : -14) + (i ? ' C26 12 24 14 20 16' : ' C24 -8 26 2 20 8'), c[0], 4.5 * b + c[1]); }).join('') + '</g>';
      if (i) s += '<g data-mass="' + i + '">' + sh(i === 1 ? 'M20 -20 C27 -23 33 -16 31 -9 C29 -2 20 -2 16 -7 C13 -12 14 -18 20 -20 Z' : 'M18 -31 C32 -32 40 -18 38 -3 C36 9 22 12 13 5 C3 -3 2 -26 18 -31 Z', 'ddp-coral') + '</g>';
      s = at(x + 57, 86, s, d, ' scale(.94)');
      if (i === 2) s += '<g data-down="1">' + arr(x + 80, 128, x + 80, 149, 'ddp-coral', 7) + '</g>';
      return s + ddpBadge(x + 13, 43, f.n[i], 9.5);
    });
    var y = k.h + 20, s = k.s, X = [6, 84, 166, 238], C = ['e5p-teal', 'e5p-deep', 'ddp-body', 'ddp-coral'];
    f.key.forEach(function(t, i){ s += csvRect(X[i] + 4, y - 11, 13, 13, C[i], 3) + csvText(X[i] + 23, y, t, {fs:15}); });
    var t = y + 12, B = t + 138; function cy(px){ return B - 6 - 104 * Math.exp((px - 322) / 42); }
    s += e5pIn(4, csvRect(4, t, 352, 164, 'e5p-bg', 14)) + ln('M22 ' + (t + 28) + ' V' + B + ' H344', 'e5p-line', 2.4) + csvText(14, t + 19, f.press, {fs:15, c:'csv-tb'}) + csvText(150, B + 19, f.more, {fs:15, a:'middle', c:'csv-tb'}) + arr(204, B + 14, 236, B + 14, 'e5p-deep', 5);
    for (var p = '', q = 24; q <= 322; q += 6) p += (p ? ' L' : 'M') + q + ' ' + Math.round(cy(q) * 10) / 10;
    s += e5pIn(5, '<g data-part="curve"><path d="' + p + ' L322 ' + Math.round(cy(322) * 10) / 10 + '" class="ddp-cline" style="stroke-width:5"/></g>');
    [60, 176, 316].forEach(function(q, i){ s += '<g data-stage="' + i + '">' + ddpBadge(q, Math.round(cy(q) * 10) / 10, f.n[i], 10) + '</g>'; });
    s += point(132, t + 48, f.first, 168, t + 72, 240, cy(240) - .5, 'curve') + point(246, t + 21, f.late, 294, t + 24, 321, cy(321), 'curve', {c:'ddp-ct'});
    y = t + 164 + 22; s += csvText(180, y, f.cpp, {fs:16.5, a:'middle', c:'csv-th'}) + csvText(180, y + 20, f.cap, {fs:15, a:'middle'});
    return foot({h:y + 26, s:s}, f.foot);
  };
  CSV_DRAW['dd-patho-6'] = function(f){
    function air(l){ return l.map(function(q){ return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="4" class="e5p-teal" data-air="1"/>'; }).join(''); }
    var k = two(f, 212, [0, 1], function(x, i, d){
      var s = '', r;
      if (!i) {
        var S = [[-27, 88], [27, 88], [-36, 118], [36, 118], [-25, 147], [25, 147], [0, 158]];
        s += S.map(function(q){ return dot(q[0], q[1], 18, 'e5p-deep'); }).join('') + csvRect(-14, 18, 28, 124, 'e5p-deep', 0) + part('wall', dot(36, 118, 18, 'e5p-deep'));
        s += S.map(function(q){ return dot(q[0], q[1], 15, 'e5p-white') + ln('M0 ' + Math.min(q[1] - 2, 142) + ' L' + q[0] * .7 + ' ' + q[1], 'e5p-wline', 9); }).join('') + part('airA', csvRect(-11, 18, 22, 126, 'e5p-white', 0));
        s += air([[-38, 122], [25, 90], [-4, 156], [2, 122]]) + '<g data-out="0">' + arr(0, 76, 0, 4, 'e5p-teal', 10) + '</g>';
      } else {
        s += part('bag', sh('M-7 82 C-46 76 -62 104 -56 136 C-50 168 -22 176 2 173 C34 176 58 158 57 128 C56 94 38 76 7 82 Z', 'ddp-body'));
        s += ln('M-54 116 L-38 118 M-46 154 L-34 144 M0 172 L2 158 M55 118 L42 122 M44 158 L36 148 M-36 88 L-28 98 M34 88 L28 98', 'e5p-line', 3.4);
        s += part('airB', sh('M-11 18 C-11 42 -4 48 -2.5 58 C-3 70 -8 74 -8 86 H8 C8 74 3 70 2.5 58 C4 48 11 42 11 18 Z', 'e5p-white')) + ln('M-12 18 C-12 42 -5 48 -3.5 58 C-4 70 -9 74 -9 83 M12 18 C12 42 5 48 3.5 58 C4 70 9 74 9 83', 'e5p-line', 3.4);
        s += part('muc', sh('M-10.5 26 C-2 28 1 36 -3 41 C-5 44 -7 43 -8 42 C-10 36 -10.5 32 -10.5 26 Z M10 33 C3 36 3 43 5 46 C8 42 10 38 10 33 Z', 'ddp-coral'));
        s += air([[-40, 104], [-22, 98], [-4, 102], [18, 96], [40, 108], [-44, 130], [-26, 122], [-8, 124], [12, 118], [30, 128], [44, 138], [-36, 148], [-16, 146], [4, 142], [22, 150], [-14, 164], [14, 164]]) + '<g data-out="1">' + arr(0, 16, 0, 4, 'ddp-coral', 4) + '</g>';
      }
      r = at(x + 86, 44, s, d); var P = f[i ? 'b' : 'a'];
      if (!i) r += point(x + 34, 62, P.air, x + 60, 64, x + 79, 72, 'airA') + point(x + 144, 76, P.wall, x + 144, 98, x + 136.5, 153, 'wall');
      else r += point(x + 138, 72, P.muc, x + 112, 72, x + 84, 78, 'muc', {c:'ddp-ct'}) + point(x + 35, 76, P.air, x + 60, 88, x + 86, 103, 'airB', {c:'ddp-ct'}) + csvText(x + 86, 236, P.trap, {fs:15, a:'middle', c:'ddp-ct'});
      return r;
    });
    var y = k.h + 26, s = k.s + csvText(180, y, f.base, {fs:16, a:'middle', c:'csv-th'});
    s += tiles(y + 10, 50, f.tiles, 'ddp-mint') + csvText(180, y + 81, f.why, {fs:15, a:'middle'});
    return foot({h:y + 88, s:s}, f.foot);
  };
  CSV_DRAW['dd-patho-7'] = function(f){
    var KID = 'M2 -28 C16 -29 23 -18 20 -9 C18 -3 11 -2 11 3 C11 9 18 10 19 17 C20 25 11 30 0 29 C-14 28 -20 14 -20 0 C-20 -15 -12 -27 2 -28 Z', s = '', K = [[104, 92, 1.35], [256, 84, -1.35]];
    s += e5pIn(0, part('aorta', ln('M180 20 V150', 'e5p-line', 17)));
    s += e5pIn(1, part('art', '<path d="M172 74 C158 74 146 80 121 90" class="ddp-cline" style="stroke-width:10" data-art="0"/><path d="M188 66 C202 66 214 72 239 82" class="ddp-cline" style="stroke-width:10" data-art="1"/>'));
    s += e5pIn(3, part('ur', ln('M122 100 C138 112 142 160 158 208', 'e5p-line', 9) + ln('M238 92 C222 104 218 160 202 208', 'e5p-line', 9)) + '<path d="M122 100 C138 112 142 160 158 208" class="e5p-sline e5p-golds" style="stroke-width:4.5" data-ureter="0"/><path d="M238 92 C222 104 218 160 202 208" class="e5p-sline e5p-golds" style="stroke-width:4.5" data-ureter="1"/>');
    K.forEach(function(q, i){ s += e5pIn(2, '<g transform="translate(' + q[0] + ' ' + q[1] + ') scale(' + q[2] + ' 1.35)"><path d="' + KID + '" class="e5p-teal" data-kidney="' + i + '"/>' + part('tub' + i, ln('M-3 -19 L-1 -11 M-12 -9 L-5 -5 M-14 4 L-6 3 M-10 17 L-4 11 M3 21 L2 13', 'ddp-cline', 5)) + '</g>'); });
    s += e5pIn(4, csvRect(173, 240, 14, 34, 'e5p-deep', 0) + csvRect(176.5, 238, 7, 36, 'e5p-gold', 0) + '<path d="M140 212 C140 184 220 184 220 212 C220 232 198 244 180 246 C162 244 140 232 140 212 Z" class="ddp-body" data-part="bl"/>' + sh('M145 212 C160 206 200 206 215 212 C213 229 194 239 180 241 C166 239 147 229 145 212 Z', 'e5p-gold') + part('plug', dot(180, 251, 9, 'ddp-coral')));
    s += e5pIn(5, '<g data-in="0">' + arr(168, 97, 146, 105, 'e5p-deep', 5) + '</g><g data-in="1">' + arr(192, 89, 214, 97, 'e5p-deep', 5) + '</g><g data-dn="0">' + arr(122, 140, 132, 172, 'e5p-deep', 5) + '</g><g data-dn="1">' + arr(238, 140, 228, 172, 'e5p-deep', 5) + '</g>');
    s += csvText(12, 24, f.right, {fs:15, c:'csv-tb'}) + csvText(348, 24, f.left, {fs:15, a:'end', c:'csv-tb'});
    s += ddpBadge(100, 42, f.n[0]) + point(116, 47, f.spots[0], 142, 53, 149, 77, 'art', {c:'ddp-ct', a:'start'});
    s += ddpBadge(276, 176, f.n[1]) + point(292, 181, f.spots[1], 306, 166, 272.5, 89, 'tub1', {c:'ddp-ct', a:'start'});
    s += ddpBadge(242, 256, f.n[2]) + point(258, 261, f.spots[2], 230, 255, 186, 252, 'plug', {c:'ddp-ct', a:'start'});
    s += point(222, 34, f.aorta, 199, 30, 183, 32, 'aorta') + point(84, 216, f.bl, 114, 212, 142, 213, 'bl') + point(262, 212, f.ur, 238, 204, 208.5, 190, 'ur');
    var out = e5pOne(274, 0, s), y = 292;
    f.rows.forEach(function(r, i){ var l = e5pFit(r.cap, 300, 15), c = e5pFit(r.clue, 335, 15, true), h = 33 + (l.length + c.length) * 18; out.s += e5pIn(i + 5, csvRect(4, y, 352, h, 'ddp-mint', 12) + ddpBadge(22, y + 19, f.n[i]) + csvText(40, y + 24, r.t, {fs:16, c:'csv-th'}) + csvText(40, y + 43, l, {fs:15, lh:18}) + csvText(40, y + 43 + l.length * 18, c, {fs:15, c:'csv-tb', lh:18})); y += h + 5; });
    return foot({h:y - 5, s:out.s}, f.foot);
  };
  CSV_DRAW['dd-patho-8'] = function(f){
    var s = '', BODY = 'M92 8 C84 40 70 60 68 100 C67 140 58 170 60 200 C61 226 68 244 76 258 H284 C292 244 299 226 300 200 C302 170 293 140 292 100 C290 60 276 40 268 8 Z';
    s += e5pIn(0, '<path d="' + BODY + '" class="ddp-body" data-torso="1"/>');
    s += e5pIn(1, part('asc', sh('M60.5 210 C90 204 120 214 150 209 C190 203 220 214 250 209 C270 206 286 208 299.5 210 C298 230 292 246 284 257 H76 C68 244 62 230 60.5 210 Z', 'ddp-fluid')));
    s += e5pIn(2, '<path d="M138 232 C124 232 122 212 138 212 H214 C232 212 232 194 214 194 H150" class="e5p-line" style="stroke-width:17" data-gut="1" data-part="gut"/>' + ln('M138 232 C124 232 122 212 138 212 H214 C232 212 232 194 214 194 H150', 'e5p-softs e5p-sline', 12));
    s += e5pIn(1, '<g data-part="spleen">' + sh('M262 74 C276 62 290 76 289 98 C288 120 276 134 265 126 C258 120 264 110 260 100 C256 90 256 80 262 74 Z', 'ddp-coral') + '</g>');
    s += e5pIn(1, ln('M190 20 V62 C190 72 196 78 204 82', 'e5p-line', 19) + '<g data-stomach="1">' + sh('M196 70 C204 56 236 54 246 78 C256 104 240 138 214 146 C202 150 190 148 182 140 L186 130 C204 134 212 116 206 100 C202 90 194 84 196 70 Z', 'ddp-bone') + '</g>' + ln('M190 20 V62 C190 72 196 78 206 82', 'e5p-softs e5p-sline', 14));
    s += e5pIn(3, ln('M192 196 V170 M262 122 C250 150 220 160 192 168', 'e5p-line', 9) + part('portal', '<path d="M192 172 C188 158 168 142 145 112" class="e5p-line" style="stroke-width:13" data-portal="1"/>'));
    s += e5pIn(2, '<g data-part="liver">' + sh('M78 92 C78 70 104 58 126 58 C150 58 172 64 184 70 C184 82 172 90 164 100 C156 112 148 122 136 130 C122 138 104 146 90 142 C78 138 78 110 78 92 Z', 'ddp-coralsoft') + '</g>' + ln('M92 84 C102 78 108 90 118 82 C126 76 134 86 144 78 M88 104 C98 98 106 110 118 102 C128 96 136 106 148 98 M92 124 C102 118 110 128 122 120 M108 66 L106 82 M132 64 L130 80 M120 86 L116 102 M104 106 L102 122', 'ddp-cline', 2.6));
    s += e5pIn(5, '<path d="M180 156 C176 130 184 108 186 88" class="ddp-cline" style="stroke-width:5" data-detour="1"/>' + part('varix', ln('M186 88 C176 80 198 74 186 66 C174 58 200 54 188 46 C180 40 194 36 189 30 M194 84 C204 74 184 66 196 58 C204 52 188 44 195 38', 'ddp-cline', 5)));
    s += e5pIn(6, '<g data-flow="in">' + arr(168, 166, 146, 147, 'e5p-deep', 6) + '</g><g data-flow="up">' + arr(169, 134, 172, 104, 'ddp-coral', 6) + '</g>');
    s += csvText(12, 24, f.right.split('\n'), {fs:15, c:'csv-tb', lh:18}) + csvText(348, 24, f.left.split('\n'), {fs:15, a:'end', c:'csv-tb', lh:18});
    s += point(36, 92, f.liver, 62, 98, 86, 100, 'liver', {c:'ddp-ct'}) + point(324, 90, f.spleen, 297, 96, 282, 98, 'spleen', {c:'ddp-ct'}) + point(238, 34, f.varix, 210, 32, 191, 40, 'varix', {c:'ddp-ct'}) + point(100, 180, f.portal, 122, 182, 187, 164, 'portal') + point(32, 238, f.asc, 62, 236, 84, 240, 'asc', {c:'ddp-ct'}) + point(264, 192, f.gut, 249, 190, 229, 200, 'gut');
    var out = e5pOne(262, 0, s), y = 292; out.s += csvText(180, y, f.jobs, {fs:16, a:'middle', c:'csv-th'}) + tiles(y + 10, 86, f.tiles, 'ddp-coralbox');
    return foot({h:y + 98, s:out.s}, f.foot);
  };
  CSV_DRAW['dd-patho-9'] = function(f){
    function ige(a){ return '<g transform="rotate(' + a + ')" data-ige="1"><path d="M0 -33 V-44 M0 -44 L-7 -54 M0 -44 L7 -54" class="e5p-line" style="stroke-width:3.6"/></g>'; }
    function grains(l, c){ return l.map(function(q){ return dot(q[0], q[1], 3.6, c); }).join(''); }
    var k = two(f, 166, [0, 1], function(x, i, d){
      var A = i ? [-60, -20, 20, 60, 125, 180, 235] : [-75, -25, 25, 75, 130, 180, 230], s = '', r;
      s += part('mast' + i, dot(0, 0, 33, 'ddp-body')) + part('ige' + i, A.map(ige).join(''));
      s += grains(i ? [[-24, 5], [24, 6], [-6, 23]] : [[-25, -9], [-9, -25], [9, -25], [25, -9], [-25, 7], [-18, 20], [-2, 25], [15, 21], [25, 9]], i ? 'ddp-coral' : 'e5p-teal');
      if (i) {
        s += '<g data-part="trig">' + [-40, 0, 40].map(function(a){ return '<g transform="rotate(' + a + ')">' + sh('M0 -66 L10 -61 L14 -50 L8 -43 L-8 -43 L-14 -50 L-10 -61 Z', 'ddp-coral') + '</g>'; }).join('') + '</g>';
        s += [155, 205].map(function(a){ return '<g transform="rotate(' + a + ')" data-burst="1">' + arr(0, -36, 0, -58, 'ddp-coral', 6) + '</g>'; }).join('') + part('hist', grains([[-44, 44], [-34, 58], [-14, 62], [0, 54], [14, 62], [34, 58], [45, 44], [-26, 66], [26, 67], [0, 68]], 'ddp-coral'));
      }
      r = at(x + 86, i ? 116 : 112, s, d) + csvText(x + 86, i ? 112 : 107, f.mast.split('\n'), {fs:15, a:'middle', c:'csv-tb', lh:17});
      if (!i) r += point(x + 30, 186, f.ige, x + 38, 171, x + 55.4, 137.7, 'ige0');
      else r += point(x + 34, 50, f.trig, x + 56, 54, x + 76, 62, 'trig', {c:'ddp-ct'});
      return r;
    });
    var s = k.s, y = k.h + 8;
    var g = e5pTwo({a:f.c, b:f.d}, 92, [1, 1], function(x, i, d){
      var s = '', A = x + 38, B = x + 124, cy = 76;
      if (!i) { s += '<g data-v="0">' + dot(A, cy, 20, 'e5p-deep') + '</g><g data-vin="0">' + dot(A, cy, 13, 'e5p-white') + '</g>';
        s += '<circle cx="' + B + '" cy="' + cy + '" r="27" class="ddp-body" style="stroke:none"/><circle cx="' + B + '" cy="' + cy + '" r="27" class="ddp-cline" style="stroke-width:5;stroke-linecap:butt;stroke-dasharray:22 6.27" data-vin="1"/>';
        s += '<g data-leak="1">' + [13, 73, 133, 193, 253, 313].map(function(a){ var q = a * Math.PI / 180; return arr(Math.round((B + 20 * Math.cos(q)) * 10) / 10, Math.round((cy + 20 * Math.sin(q)) * 10) / 10, Math.round((B + 39 * Math.cos(q)) * 10) / 10, Math.round((cy + 39 * Math.sin(q)) * 10) / 10, 'e5p-teal', 4); }).join('') + '</g>';
      } else { s += dot(A, cy, 27, 'e5p-deep') + dot(A, cy, 23, 'ddp-mint') + '<g data-air="0">' + dot(A, cy, 18, 'e5p-white') + '</g>';
        s += dot(B, cy, 27, 'e5p-deep') + dot(B, cy, 21, 'ddp-coralsoft') + '<g data-air="1">' + sh('M' + B + ' 69 C' + (B + 3) + ' 74 ' + (B + 9) + ' 74 ' + (B + 7) + ' 79 C' + (B + 4) + ' 83 ' + (B - 4) + ' 83 ' + (B - 7) + ' 79 C' + (B - 9) + ' 74 ' + (B - 3) + ' 74 ' + B + ' 69 Z', 'e5p-white') + '</g>'; }
      return e5pIn(d, s + arr(x + 68, cy, x + 84, cy, 'e5p-deep', 6));
    });
    s += '<g transform="translate(0 ' + y + ')">' + g.s + '</g>'; y += g.h + 12;
    s += e5pIn(8, csvRect(4, y, 352, 72, 'ddp-mint', 14)) + csvText(180, y + 22, f.epi, {fs:16, a:'middle', c:'csv-th'}) + f.does.map(function(t, i){ return csvText(64 + i * 116, y + 42, t.split('\n'), {fs:15, a:'middle', c:'csv-tb', lh:18}); }).join('');
    return foot({h:y + 72, s:s}, f.foot);
  };
  CSV_DRAW['dd-peds-3'] = function(f){
    var k = two(f, 236, [1, 1], function(x, i, d){
      var s = '', r;
      s += sh('M60 2 C56 12 52 20 48 27 C43 34 36 42 35 48 C35 53 41 53 43 55 C43 58 38 60 39 65 C40 68 45 68 47 69 C42 71 40 74 42 78 C45 82 44 85 45 90 C48 100 62 100 78 101 C82 103 84 110 84 120 V232 H156 V120 C160 100 166 84 166 60 V2 Z', 'ddp-body');
      s += sh('M40 50 C56 44 76 41 104 42 C118 43 125 50 125 62 V124 C125 130 120 130 119 124 L114 118 H108 V232 H96 V122 C96 118 100 116 104 114 C110 108 112 100 112 90 V64 C112 56 106 54 98 54 C76 53 58 54 44 53 Z', 'e5p-softs ddp-bone');
      s += '<g data-air="' + i + '">' + csvRect(95, 118, 15, 114, 'ddp-bone', 0) + '</g>';
      s += part('eso' + i, '<path d="M122 122 V232" class="e5p-line" style="stroke-width:7"/>') + ln('M122 124 V232', 'e5p-softs e5p-sline', 2);
      s += ln('M47 69 C62 66 84 66 100 64', 'e5p-line', 2) + sh('M52 74 C58 66 88 64 100 72 C108 80 108 96 103 104 C94 98 80 96 66 94 C54 92 50 82 52 74 Z', 'ddp-mint');
      s += ln('M91 156 V163 M91 171 V178 M91 186 V193 M91 201 V208 M91 216 V223', 'e5p-tline', 5);
      s += '<g data-part="epi' + i + '">' + (i ? sh('M98 112 C93 98 99 80 111 76 C123 73 128 86 123 98 C119 108 108 116 98 112 Z', 'ddp-coral') : sh('M99 112 C100 102 105 92 113 85 C117 83 118 87 116 90 C111 98 108 106 104 113 Z', 'e5p-deep')) + '</g>';
      s += '<g data-part="cord' + i + '">' + ln('M95 131 L101 134 M110 131 L105 134', 'e5p-line', 4) + '</g>';
      if (!i) s += '<g data-part="sub">' + sh('M95 138 C101 140 101 150 100.5 156 C100 164 97 168 95 170 Z M110 138 C104 140 104 150 104.5 156 C105 164 108 168 110 170 Z', 'ddp-coral') + '</g>';
      r = at(x, 32, s, d);
      if (!i) r += point(x + 38, 154, f.cords, x + 60, 158, x + 97, 163.8, 'cord0') + point(x + 38, 202, f.sub, x + 70, 198, x + 98, 188, 'sub', {c:'ddp-ct'});
      else r += point(x + 38, 152, f.epi, x + 72, 146, x + 106, 124, 'epi1', {c:'ddp-ct'}) + point(x + 38, 202, f.cords, x + 60, 194, x + 97, 164.5, 'cord1');
      r += point(x + 41, 252, f.eso, x + 78, 247, x + 122, 236, 'eso' + i);
      return r;
    });
    return foot({h:276 + 4 * 46 - 3, s:k.s + pairs(276, f.rows)}, f.foot);
  };
  CSV_DRAW['dd-peds-4'] = function(f){
    var k = e5pThree(f.cols.map(function(c){ return {t:c.t, cap:''}; }), 212, [0, 1, 1], function(x, i, d){
      var c = x + 56, y = 86, M = [44, 42, 40][i], L = [38, 30, 27][i], s = '';
      s += '<g data-muscle="' + i + '">' + dot(c, y, M, i ? 'ddp-coral' : 'e5p-deep') + '</g><g data-lining="' + i + '">' + dot(c, y, L, i ? 'ddp-coralsoft' : 'ddp-mint') + '</g>';
      var l = [dot(c, y, 31, 'e5p-white'), sh('M-11 -5 C-10 -14 -3 -10 0 -14 C5 -16 8 -9 12 -7 C17 -2 11 3 12 8 C9 15 3 10 -2 13 C-9 15 -10 8 -14 5 C-17 0 -12 0 -11 -5 Z', 'e5p-white'), sh('M-5 -2 C-3 -6 0 -3 3 -5 C7 -3 4 1 5 3 C2 6 -1 3 -4 4 C-7 2 -4 0 -5 -2 Z', 'e5p-white')][i];
      s += '<g data-lumen="' + i + '"' + (i ? ' transform="translate(' + c + ' ' + y + ')"' : '') + '>' + l + '</g>';
      if (i) s += '<g data-mucus="' + i + '">' + (i === 1 ? '<ellipse cx="' + (c + 3) + '" cy="' + (y + 7) + '" rx="7" ry="4" class="e5p-gold"/><circle cx="' + (c - 7) + '" cy="' + (y - 3) + '" r="3.4" class="e5p-gold"/>' : '<circle cx="' + (c + 1) + '" cy="' + (y + 1) + '" r="2.6" class="e5p-gold"/>') + '</g>';
      return e5pIn(d, s) + csvText(c, 234, f.sound[i], {fs:15, a:'middle', c:i ? 'ddp-ct' : 'csv-th'});
    });
    var p = '', q, a; for (q = 12; q <= 348; q += 1) { a = q < 118 ? 1 : q < 182 ? 1 + 31 * Math.pow(Math.sin((q - 118) / 64 * Math.PI / 2), 2) : q < 300 ? 1 + 31 * Math.pow(Math.cos((q - 182) / 118 * Math.PI / 2), 2) : 1; p += (p ? ' L' : 'M') + q + ' ' + Math.round((176 + a * Math.sin(q * .62)) * 10) / 10; }
    var s = k.s + e5pIn(7, '<path d="' + p + '" class="ddp-trace" style="stroke-width:2.2" data-sound="1"/>'), y = 264;
    f.cols.forEach(function(c, i){ s += csvText(60 + i * 120, y, e5pFit(c.cap, 112, 15), {fs:15, a:'middle', lh:18}); });
    y = 300; [['ddp-coral'], ['ddp-coralsoft'], ['e5p-gold']].forEach(function(c, i){ var r = f.key[i], t = y + i * 48; s += e5pIn(i + 6, csvRect(4, t, 352, 43, 'e5p-bg', 10) + csvRect(14, t + 11, 20, 20, c[0], 5) + csvText(44, t + 18, r[0], {fs:15, c:'csv-tb'}) + csvText(44, t + 36, r[1], {fs:15})); });
    return foot({h:y + 139, s:s}, f.foot);
  };
  CSV_DRAW['dd-peds-5'] = function(f){
    var RICH = 'e5p-teal', POOR = 'ddp-bone';
    var k = two(f, 242, [0, 1], function(x, i, d){
      var s = '', r, AO = 'M92 134 C90 108 70 96 68 72 C66 44 96 34 116 40 C136 46 142 60 142 84', PA = 'M66 142 C66 112 86 100 92 84 C95 76 100 70 108 68 L154 62';
      function tb(p, c, w, nm){ return ln(p, 'e5p-line', w + 4.5) + '<path d="' + p + '" class="e5p-sline ' + c + '" style="stroke-width:' + w + '"' + (nm ? ' data-vessel="' + nm + i + '"' : '') + '/>'; }
      s += '<g data-ch="RA' + i + '">' + sh('M52 92 C34 88 20 102 20 118 C20 130 28 138 40 138 H60 V104 Z', POOR) + '</g><g data-ch="LA' + i + '">' + sh('M110 96 C128 86 150 96 151 114 C152 128 144 136 134 136 H106 V104 Z', RICH) + '</g>';
      s += '<g data-ch="RV' + i + '">' + sh('M30 142 H82 L106 208 C92 210 72 200 56 184 C42 172 32 158 30 142 Z', i ? POOR : 'e5p-muted') + '</g><g data-ch="LV' + i + '">' + sh('M86 142 H144 C150 166 136 196 112 209 L108 207 Z', RICH) + '</g>';
      s += '<path d="M90 165 L108 210" class="e5p-line" style="stroke-width:' + (i ? 7 : 7) + '" data-septum="' + i + '"/>';
      s += ln('M24 140 H62 M106 139 H146', 'e5p-line', 3.4);
      s += part('ao' + i, tb(AO, i ? 'e5p-mutes' : 'e5p-teals', 13, 'ao'));
      s += i ? part('pa1', tb(PA, 'e5p-softs', 7, 'pa') ) + part('nar', sh('M56 126 C64 127 65 131 64.5 138 H54 Z M84 130 C74 128 70 131 69.5 138 H80 Z', 'ddp-coral')) : part('pa0', tb(PA, 'e5p-mutes', 15, 'pa'));
      s += '<g data-shunt="' + i + '">' + (i ? arr(64, 166, 108, 152, 'ddp-coral', 8) : arr(116, 158, 70, 158, 'ddp-coral', 8)) + '</g>';
      s += i ? '' : '<g data-lung="0">' + arr(118, 67, 150, 62, 'ddp-coral', 6) + '</g>';
      r = at(x, 27, s, d);
      [[34, 121, 0], [74, 184, 1], [131, 120, 2], [121, 184, 3]].forEach(function(q){ r += csvText(x + q[0], 27 + q[1] + 4, f.ch[q[2]], {fs:15, a:'middle', c:q[2] > 1 || (q[2] === 1 && !i) ? 'csv-tw' : 'csv-tb'}); });
      r += csvText(x + 8, 247, f.right.split('\n'), {fs:15, c:'csv-t', lh:17}) + csvText(x + 164, 247, f.left.split('\n'), {fs:15, a:'end', c:'csv-t', lh:17});
      r += point(x + 30, 58, f.ao, x + 42, 64, x + 69, 92, 'ao' + i);
      r += i ? point(x + 30, 86, f.nar, x + 46, 108, x + 60, 160, 'nar', {c:'ddp-ct'}) : ''; r += csvText(x + 140, 50, f.pa, {fs:15, a:'middle', c:i ? 'csv-tb' : 'ddp-ct'});
      return r;
    });
    var y = k.h + 24, s = k.s, X = [6, 118, 226, 298]; ['e5p-teal', 'ddp-bone', 'e5p-muted', 'ddp-coral'].forEach(function(c, i){ s += csvRect(X[i], y - 12, 14, 14, c, 3) + csvText(X[i] + 19, y, f.key[i], {fs:15}); });
    return foot({h:y + 12 + 89, s:s + pairs(y + 12, f.rows)}, f.foot);
  };
  CSV_DRAW['dd-peds-6'] = function(f){
    var s = '', V = 'M10 34 H120 C150 34 156 46 176 46 H210 C226 46 230 42 244 42 H252 V74 H244 C230 74 226 70 210 70 H176 C156 70 150 82 120 82 H10 Z', W = 'M10 34 H120 C150 34 156 46 176 46 H210 C226 46 230 42 252 42 M10 82 H120 C150 82 156 70 176 70 H210 C226 70 230 74 252 74';
    function disc(x, y){ return '<g data-cell="0">' + dot(x, y, 9, 'e5p-teal') + dot(x, y, 3.6, 'e5p-dim') + '</g>'; }
    function sick(q){ return '<g data-cell="1" transform="translate(' + q[0] + ' ' + q[1] + ') rotate(' + q[2] + ')">' + sh('M-12 4 C-8 -9 8 -9 12 4 C5 -2 -5 -2 -12 4 Z', 'ddp-coral') + '</g>'; }
    [f.ok, f.bad].forEach(function(t, i){
      var y = 4 + i * 136, a = '<path d="' + V + '" class="e5p-white" data-lumen="' + i + '"/>' + ln(W, 'e5p-line', 4);
      a += i ? [[28, 46, 20], [30, 68, -30], [54, 54, 60], [56, 74, 0], [80, 50, -15], [80, 64, 40], [103, 52, 70], [103, 71, -20], [122, 50, 10], [124, 69, -15], [136, 58, 80], [147, 52, 25], [148, 68, -25], [160, 58, 85], [172, 54, 12], [174, 65, -8], [183, 57, 42]].map(sick).join('') : [[26, 48], [48, 68], [70, 47], [92, 66], [114, 50], [138, 62], [164, 57], [190, 58], [216, 57], [240, 58]].map(function(q){ return disc(q[0], q[1]); }).join('');
      a += '<g data-go="' + i + '">' + (i ? '' : arr(150, 92, 206, 92, 'e5p-deep', 6)) + '</g>' + (i ? ln('M200 51 L210 65 M210 51 L200 65', 'ddp-cline', 4) : '');
      a += '<g data-tissue="' + i + '">' + [0, 1, 2].map(function(c){ return [0, 1].map(function(r){ return csvRect(258 + c * 31, 30 + r * 29, 29, 27, i ? 'ddp-coralsoft' : 'ddp-mint', 7) + dot(272.5 + c * 31, 43.5 + r * 29, 4, i ? 'ddp-coral' : 'e5p-teal'); }).join(''); }).join('') + '</g>';
      s += e5pIn(i * 3, csvRect(4, y, 352, 130, i ? 'ddp-coralbg' : 'e5p-bg', 16)) + at(0, y, a, i * 3 + 1) + csvText(14, y + 22, t, {fs:15.5, c:i ? 'ddp-ct' : 'csv-th'}) + csvText(304, y + 105, f.tis[i].split('\n'), {fs:15, a:'middle', c:i ? 'ddp-ct' : 'csv-tb', lh:18});
    });
    var y = 296; s += csvText(72, y, f.trig, {fs:16, a:'middle', c:'ddp-ct'}) + csvText(258, y, f.fix, {fs:16, a:'middle', c:'csv-th'});
    f.rows.forEach(function(r, i){ var t = y + 10 + i * 37; s += e5pIn(i + 5, csvRect(5, t, 134, 31, 'ddp-coralbox', 10) + csvText(72, t + 21, r[0], {fs:15, a:'middle', c:'csv-tb'}) + arr(144, t + 15.5, 162, t + 15.5, 'e5p-deep', 6) + csvRect(167, t, 188, 31, 'ddp-mint', 10) + csvText(261, t + 21, r[1], {fs:15, a:'middle', c:'csv-tb'})); });
    return foot({h:y + 10 + 142, s:s}, f.foot);
  };
  CSV_DRAW['dd-peds-7'] = function(f){
    var s = '', P = f.spots;
    function limb(p, w){ return ln(p, 'e5p-line', w + 5) + ln(p, 'e5p-wline', w); }
    s += e5pIn(0, limb('M156 142 C140 146 126 160 118 176', 17) + limb('M204 142 C220 146 234 160 242 176', 17) + limb('M162 206 C146 210 136 220 128 232', 20) + limb('M198 206 C214 210 224 220 232 232', 20));
    s += e5pIn(0, '<g data-part="skin"><circle cx="116" cy="180" r="10" class="ddp-coralsoft"/><circle cx="244" cy="180" r="10" class="ddp-coralsoft"/><ellipse cx="123" cy="238" rx="13" ry="9" class="ddp-coralsoft"/><ellipse cx="237" cy="238" rx="13" ry="9" class="ddp-coralsoft"/></g>' + [[113, 178], [119, 183], [241, 183], [247, 178], [118, 237], [127, 240], [232, 240], [242, 237]].map(function(q){ return dot(q[0], q[1], 2.4, 'ddp-coral'); }).join(''));
    s += e5pIn(1, '<path d="M152 130 C140 160 142 190 152 212 H208 C218 190 220 160 208 130 Z" class="ddp-body" data-body="1"/>' + part('diaper', sh('M145.5 184 H214.5 C214 198 211 206 208 212 C200 222 160 222 152 212 C149 206 146 198 145.5 184 Z', 'ddp-mint')) + ln('M146 192 H156 M204 192 H214', 'e5p-tline', 4));
    s += e5pIn(2, '<g data-part="pulse" transform="translate(187 156) scale(.42)">' + sh('M0 28 C-19 15 -29 4 -29 -8 C-29 -19 -21 -26 -13 -26 C-7 -26 -2 -22 0 -17 C2 -22 7 -26 13 -26 C21 -26 29 -19 29 -8 C29 4 19 15 0 28 Z', 'ddp-coral') + '</g>');
    s += e5pIn(1, dot(132, 86, 8, 'ddp-body') + dot(228, 86, 8, 'ddp-body') + '<ellipse cx="180" cy="78" rx="48" ry="52" class="ddp-body" data-head="1"/>');
    s += e5pIn(2, part('font', sh('M180 31 L191 41 L180 54 L169 41 Z', 'ddp-coral')) + part('eyes', '<ellipse cx="162" cy="84" rx="9.5" ry="8.5" class="ddp-coralsoft"/><ellipse cx="198" cy="84" rx="9.5" ry="8.5" class="ddp-coralsoft"/>') + dot(162, 84, 4.2, 'e5p-onpus') + dot(198, 84, 4.2, 'e5p-onpus') + ln('M178 94 C178 97 182 97 182 94', 'e5p-line', 2) + part('mouth', ln('M170 109 C175 105 185 105 190 109', 'ddp-cline', 4)));
    s += point(68, 30, P.font, 108, 32, 174, 41, 'font', {c:'ddp-ct'}) + point(296, 60, P.eyes, 244, 66, 204, 80, 'eyes', {c:'ddp-ct'}) + point(54, 116, P.mouth, 98, 111, 172, 108, 'mouth', {c:'ddp-ct'}) + point(304, 138, P.pulse, 262, 134, 191, 153, 'pulse', {c:'ddp-ct'}) + point(52, 200, P.diaper, 92, 206, 152, 202, 'diaper', {c:'ddp-ct'}) + point(304, 206, P.skin, 263, 202, 248, 186, 'skin', {c:'ddp-ct'});
    var out = e5pOne(250, 0, s), y = 266;
    f.cols.forEach(function(c, i){ var x = 4 + i * 120, l = e5pFit(c.cap, 102, 15); out.s += e5pIn(i + 5, csvRect(x, y, 112, 106, ['ddp-mint', 'ddp-coralbox', 'ddp-coralbox'][i], 12) + (i === 2 ? csvRect(x, y, 112, 28, 'ddp-coralhead', 12) + csvRect(x, y + 14, 112, 14, 'ddp-coralhead', 0) : '') + csvText(x + 56, y + 20, c.t, {fs:15.5, a:'middle', c:['csv-th', 'ddp-ct', 'csv-tw'][i]}) + csvText(x + 56, y + 44, l, {fs:15, a:'middle', lh:18})) + (i ? arr(x - 9, y + 53, x + 1, y + 53, 'e5p-deep', 5) : ''); });
    out.s += csvText(180, y + 130, f.kg, {fs:15.5, a:'middle', c:'csv-th'});
    return foot({h:y + 136, s:out.s}, f.foot);
  };
  CSV_DRAW['dd-peds-9'] = function(f){
    var s = '', X = 92, T = 36, U = T + 240 + 72;
    function bod(p, w){ return ln(p, 'e5p-tline', w || 6); }
    var FIG = {
      2:dot(44, -10, 8, 'e5p-teal') + bod('M38 0 L14 6 L4 7 M36 0 L38 10', 7),
      9:dot(30, -17, 8, 'e5p-teal') + bod('M28 -6 L26 10 H44 M29 -2 L42 0', 7),
      12:dot(28, -20, 8, 'e5p-teal') + bod('M28 -9 V4 L24 18 M28 4 L33 18 M28 -6 L44 -6', 6) + ln('M44 -6 V18 M44 -4 H56 V18', 'e5p-line', 3),
      y2:dot(32, -11, 6.5, 'e5p-teal') + bod('M30 -3 L27 6 L36 10 L34 17 M27 6 L18 9 L12 4 M30 -1 L40 3 M29 -1 L20 -2', 4.6),
      y5:dot(30, -12, 6.5, 'e5p-teal') + bod('M30 -4 V6 L30 15 M30 6 L38 9 L34 14 M30 -2 L20 -7 M30 -2 L40 -7', 4.6)
    };
    s += e5pIn(0, csvRect(4, 24, 352, 276, 'e5p-bg', 16) + csvRect(4, U - 20, 352, 136, 'e5p-bg', 16)) + csvText(180, 17, f.one, {fs:16, a:'middle', c:'csv-th'}) + csvText(180, U - 28, f.two, {fs:16, a:'middle', c:'csv-th'});
    s += ln('M' + X + ' ' + T + ' V' + (T + 240), 'e5p-line', 4) + ln('M' + X + ' ' + U + ' V' + (U + 96), 'e5p-line', 4);
    for (var m = 0, k = ''; m <= 12; m++) k += 'M' + (X - 5) + ' ' + (T + m * 20) + ' H' + (X + 5); s += '<path d="' + k + '" class="e5p-line" style="stroke-width:1.6" data-ticks="1"/>';
    f.mo.forEach(function(r, i){ var y = T + r[0] * 20, l = r[1].split('\n'); s += '<g data-mo="' + r[0] + '">' + ddpBadge(X, y, String(r[0]), 12) + '</g>' + csvText(X + 22, y + 5 - (l.length - 1) * 9, l, {fs:15, lh:18}); if (FIG[r[0]]) s += '<g transform="translate(8 ' + (r[0] === 12 ? y - 6 : y) + ')">' + FIG[r[0]] + '</g>'; });
    f.yr.forEach(function(r, i){ var y = U + (r[0] - 2) * 32; s += '<g data-yr="' + r[0] + '">' + ddpBadge(X, y, String(r[0]), 12) + '</g>' + csvText(X + 22, y + 5, r[1], {fs:15}); if (FIG['y' + r[0]]) s += '<g transform="translate(8 ' + y + ')">' + FIG['y' + r[0]] + '</g>'; });
    s += csvText(180, U + 138, f.early, {fs:15, a:'middle', c:'csv-th'});
    return foot({h:U + 143, s:s}, f.foot);
  };
})();

"use strict";
(function(){
  var at = ddpAt, foot = ddpFoot, part = ddpPart, pt = ddpPoint, A = e5pArrow;
  function T(x, y, t, c, a, lh){ return csvText(x, y, String(t).split('\n'), {fs:15, a:a || 'middle', c:c || 'csv-t', lh:lh || 18}); }
  function n1(v){ return Math.round(v * 10) / 10; }
  function curve(x0, x1, step, f){ var d = '', x; for (x = x0; x <= x1 + .001; x += step) d += (d ? ' L' : 'M') + n1(x) + ' ' + n1(f(x)); return d; }
  function wob(x){ return .45 * Math.sin(1.9 * x) + .33 * Math.sin(.83 * x + 1) + .22 * Math.sin(3.1 * x + 2); }
  function hill(t, half){ return Math.abs(t) >= half ? 0 : Math.pow(Math.cos(Math.PI * t / half / 2), 2); }
  function gl(d, kind, v, big){ return '<path d="' + d + '" class="ddp-grid' + (big ? ' big' : '') + '" data-' + kind + '="' + v + '"/>'; }
  function trace(name, d, c, w){ return '<path d="' + d + '" class="' + (c || 'ddp-trace') + '" style="stroke-width:' + (w || 2) + '" data-tr="' + name + '"/>'; }
  function paper(o){
    var s = csvRect(o.x, o.y, o.w, (o.hi - o.lo) * o.k + (o.more || 0), 'e5p-white', 0), b, i, H = o.y + (o.hi - o.lo) * o.k;
    for (b = o.lo; b <= o.hi; b += 10) s += gl('M' + o.x + ' ' + n1(o.y + (o.hi - b) * o.k) + ' H' + (o.x + o.w), 'bpm', b, o.lab.indexOf('' + b) !== -1);
    for (i = 0; i * o.m <= o.w + .01; i++) s += gl('M' + n1(o.x + i * o.m) + ' ' + o.y + ' V' + (H + (o.more || 0)), 'min', i, i % o.big === 0);
    return s + o.lab.map(function(l){ return T(o.x - 5, o.y + (o.hi - l) * o.k + 5, l, 'csv-tm', 'end'); }).join('');
  }
  function limb(d, w){ return e5pLine(d, 'e5p-wline', w + 4) + e5pLine(d, 'e5p-sline e5p-teals', w); }
  function baby(){ return e5pShape('M2 18 C24 16 36 -4 32 -24 C28 -44 6 -50 -6 -38 C-14 -28 -10 -12 -12 0 C-12 10 -8 16 2 18 Z', 'e5p-teal') + limb('M8 -34 C-4 -32 -16 -24 -22 -12 L-16 -38 L-23 -42', 9) + e5pDot(-4, 31, 19, 'e5p-white') + part('head', e5pDot(-4, 31, 17, 'e5p-teal')) + e5pShape('M-20 32 C-24 36 -23 39 -19 39 Z', 'e5p-teal') + limb('M8 6 L-10 2 L-20 14', 7); }
  var DROP = 'M0 -6 C4 0 5 2 5 5 C5 8 3 10 0 10 C-3 10 -5 8 -5 5 C-5 2 -4 0 0 -6 Z';
  function drop(x, y, c, k){ return '<g transform="translate(' + x + ' ' + y + ') scale(' + (k || 1) + ')">' + e5pShape(DROP, c) + '</g>'; }
  CSV_DRAW['dd-ob-1'] = function(f){
    var s = '', O = f.o;
    s += e5pIn(0, e5pDot(180, 46, 27, 'ddp-body') + e5pShape('M169 71 V84 C166 94 124 92 118 116 L122 170 C124 200 116 240 118 300 L122 338 H238 L242 300 C244 240 236 200 238 170 L242 116 C236 92 194 94 191 84 V71 Z', 'ddp-body'));
    s += e5pIn(1, part('brain', '<g transform="translate(180 43) scale(.68)">' + e5pShape('M-8 -25 C-1 -31 8 -28 11 -24 C20 -25 26 -17 24 -10 C31 -4 29 8 22 11 C20 20 11 22 6 19 C0 24 -6 22 -3 19 C-10 22 -20 19 -21 11 C-30 8 -31 -5 -24 -10 C-26 -19 -17 -27 -8 -25 Z', 'ddp-coralsoft') + '</g>') + e5pLine('M180 27 C175 34 184 38 180 45 C177 49 181 53 180 56 M166 40 C171 37 173 41 175 39 M194 42 C189 39 187 44 185 42', 'ddp-cline', 1.6));
    s += e5pIn(1, part('lungs', e5pShape('M173 106 C156 98 138 122 138 160 C148 166 164 164 173 156 Z', 'ddp-coralsoft') + e5pShape('M187 106 C204 98 222 122 222 160 C212 166 206 162 200 150 L187 138 Z', 'ddp-coralsoft')));
    s += e5pIn(2, part('kidney', e5pShape('M140 196 C130 198 129 224 140 227 C149 228 148 216 146 211 C149 204 149 196 140 196 Z', 'ddp-coralsoft') + e5pShape('M220 190 C230 192 231 218 220 221 C211 222 212 210 214 205 C211 198 211 190 220 190 Z', 'ddp-coralsoft')));
    s += e5pIn(2, part('liver', e5pShape('M134 172 C146 162 176 164 196 170 C190 182 168 184 148 194 C136 198 130 184 134 172 Z', 'ddp-coralsoft')));
    s += e5pIn(3, e5pShape('M180 206 C212 206 226 232 222 262 C219 290 200 310 189 318 L188 330 H172 L171 318 C160 310 141 290 138 262 C134 232 148 206 180 206 Z', 'ddp-wall') + e5pShape('M180 213 C208 213 219 234 215 261 C212 284 196 303 184 312 H176 C164 303 148 284 145 261 C141 234 152 213 180 213 Z', 'e5p-white') + '<g transform="translate(184 263) scale(.78)">' + baby() + '</g>' + part('placenta', e5pShape('M147 240 C150 222 164 212 184 213 C180 221 166 224 159 234 C154 242 150 246 147 240 Z', 'ddp-coral')));
    function lab(x, y, k, lx, ly, tx, ty){ return pt(x, y, O[k][0], lx, ly, tx, ty, k, {c:'ddp-ct'}) + T(x, y + 18, O[k][1]); }
    s += e5pIn(4, lab(64, 58, 'brain', 92, 53, 168, 42) + lab(299, 124, 'lungs', 272, 119, 212, 138) + lab(58, 150, 'liver', 78, 146, 142, 177) + lab(301, 200, 'kidney', 268, 196, 224, 206) + lab(58, 252, 'placenta', 92, 247, 154, 232));
    s += T(12, 24, f.right, 'csv-tb', 'start') + T(348, 24, f.left, 'csv-tb', 'end');
    var out = e5pOne(334, 0, s);
    [f.a, f.b].forEach(function(p, i){
      var x = i ? 184 : 4, y = 348, m = y + 51, r = i ? 6 : 13, g = '';
      g += csvRect(x, y, 172, 88, i ? 'ddp-coralbg' : 'e5p-bg', 14) + csvText(x + 86, y + 23, p.t, {fs:15.5, a:'middle', c:i ? 'ddp-ct' : 'csv-th'});
      g += csvRect(x + 14, m - 18, 144, 36, i ? 'ddp-coralsoft' : 'ddp-wall', 4) + '<g data-part="lumen' + i + '">' + csvRect(x + 14, m - r, 144, 2 * r, 'e5p-white', 0) + '</g>';
      g += A(x + 30, m, x + (i ? 76 : 142), m, i ? 'ddp-coral' : 'e5p-teal', i ? 5 : 10);
      if (i) g += A(x + 110, m - 20, x + 110, m - 7, 'ddp-needle', 5) + A(x + 110, m + 20, x + 110, m + 7, 'ddp-needle', 5) + drop(x + 52, m + 25, 'ddp-coral', .8) + drop(x + 138, m + 25, 'ddp-coral', .8) + drop(x + 84, m + 25, 'ddp-coral', .8);
      out.s += e5pIn(5 + i, g) + T(x + 86, y + 108, e5pFit(p.cap, 168, 15).join('\n'));
    });
    return foot({h:348 + 88 + 42, s:out.s}, f.foot);
  };
  CSV_DRAW['dd-ob-3'] = function(f){
    var X = 44, M = 15, K = .8, s = '', ACC = [[3.5, .38, 25], [9.2, .45, 28], [15.6, .35, 22]];
    [f.a, f.b].forEach(function(p, i){
      var y = i * 141, top = y + 33, base = 135, g = csvRect(4, y, 352, 134, i ? 'ddp-coralbg' : 'e5p-bg', 14) + csvText(12, y + 20, p.t, {fs:15.5, c:i ? 'ddp-ct' : 'csv-th'});
      g += paper({x:X, y:top, w:300, lo:110, hi:180, k:K, m:M, big:5, lab:f.y});
      g += trace('nst' + i, curve(X, X + 300, .5, function(x){ var t = (x - X) / M, up = 0; if (!i) ACC.forEach(function(a){ up = Math.max(up, hill(t - a[0], a[1]) * a[2]); }); return top + (180 - base - up - wob(x * 1.3) * (i ? 2.4 : 4.6) * (up ? .2 : 1)) * K; }), '', 1.7);
      f.x.forEach(function(l, j){ g += T(X + j * 75, top + 73, l, 'csv-tm', j === 4 ? 'end' : 'middle'); });
      if (!i) ACC.forEach(function(a){ var q = n1(X + a[0] * M); g += '<path data-tr="move" d="M' + q + ' ' + (top + 46) + ' l5 8 h-10 Z" class="e5p-teal"/>'; });
      s += e5pIn(i * 2, g) + T(12, y + 126, p.cap, 'csv-t', 'start') + (i ? '' : '<path d="M262 ' + (y + 11) + ' l5 8 h-10 Z" class="e5p-teal"/>' + T(272, y + 20, f.move, 'csv-t', 'start'));
    });
    var y = 282, gx = 70, gy = y + 32, W = 128, H = 66, b0 = gy + 55, x0 = gx + 32, g = csvRect(4, y, 352, 150, 'e5p-bg', 14) + csvText(12, y + 21, f.zoom, {fs:15.5, c:'csv-th'}) + csvRect(gx, gy, W, H, 'e5p-white', 0), j;
    for (j = 0; j <= 8; j++) g += gl('M' + (gx + j * 16) + ' ' + gy + ' V' + (gy + H), 'sec', j * 5, 0);
    for (j = 0; j <= 6; j++) g += gl('M' + gx + ' ' + (gy + j * 11) + ' H' + (gx + W), 'up', 25 - j * 5, 0);
    g += trace('close', curve(gx, gx + W, 1, function(x){ var t = x - x0 - 32; return b0 - 44 * Math.min(1, hill(t, 32)); }), '', 2.6);
    g += '<path d="M' + gx + ' ' + (b0 - 33) + ' H' + (gx + W) + '" class="e5p-ring"/>';
    g += '<g data-part="need-up">' + A(gx - 9, b0, gx - 9, b0 - 33, 'e5p-deep', 4) + '</g><g data-part="need-wide">' + A(x0, gy + H + 9, x0 + 48, gy + H + 9, 'e5p-deep', 4) + '</g>';
    s += e5pIn(5, g) + T(33, b0 - 20, f.up.replace(' ', '\n'), 'csv-tb') + T(x0 + 24, gy + H + 29, f.wide, 'csv-tb') + T(212, gy + 12, f.here, 'csv-tb', 'start') + T(212, gy + 74, f.key, 'csv-t', 'start');
    return foot({h:y + 150, s:s}, f.foot);
  };
  CSV_DRAW['dd-ob-4'] = function(f){
    var X = 58, W = 294, K = .6, PK = [42, 142, 242], s = '', BASE = 140;
    var VAR = [[0, 0], [19, 0], [23, 40], [27, 36], [34, 0], [120, 0], [124, 48], [129, 22], [134, 44], [139, 0], [252, 0], [256, 34], [260, 30], [267, 0], [300, 0]];
    function vdown(x){ for (var i = 1; i < VAR.length; i++) if (x <= VAR[i][0]) { var a = VAR[i - 1], b = VAR[i]; return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); } return 0; }
    f.rows.forEach(function(r, i){
      var y = i * 142, top = y + 28, ut = top + 84, g = csvRect(4, y, 352, 136, i ? 'ddp-coralbg' : 'e5p-bg', 14) + csvText(12, y + 19, r.t, {fs:15.5, c:i ? 'ddp-ct' : 'csv-th'});
      g += paper({x:X, y:top, w:W, lo:80, hi:160, k:K, m:40, big:1, lab:f.y, more:36});
      g += '<path d="' + curve(X, X + W, 1, function(x){ return ut - 3 - 25 * PK.reduce(function(a, p){ return a + hill(x - X - p, 20); }, 0); }) + ' V' + ut + ' H' + X + ' Z" class="ddp-bone" data-tr="ut' + i + '"/>';
      g += PK.map(function(p){ return '<path d="M' + (X + p) + ' ' + top + ' V' + ut + '" class="e5p-ring"/>'; }).join('');
      g += trace('fhr' + i, curve(X, X + W, .5, function(x){ var q = x - X, d = i === 1 ? vdown(q) : PK.reduce(function(a, p){ return a + hill(q - p - (i ? 25 : 0), i ? 23 : 20); }, 0) * (i ? 28 : 20);
        return top + (160 - BASE + d - wob(x) * 4 * (d ? 0 : 1)) * K; }), '', 2);
      s += e5pIn(i * 2, g) + T(X - 5, ut - 7, f.ut, 'csv-tm', 'end') + T(12, y + 129, r.cap, 'csv-t', 'start');
    });
    s += T(180, 440, f.key, 'csv-tm');
    return foot({h:442, s:s}, f.foot);
  };
  CSV_DRAW['dd-ob-5'] = function(f){
    var X = 20, M = 32, s = '', ST = [[.5, 3, 5.5, 8], [.2, 1.6, 3, 4.4, 5.8, 7.2, 8.6]], H = [184, 196], y = 0;
    [f.a, f.b].forEach(function(p, i){
      var top = y + 54, b = top + 58, g = csvRect(4, y, 352, H[i], i ? 'ddp-coralbg' : 'e5p-bg', 14) + csvText(12, y + 21, p.t, {fs:15.5, c:i ? 'ddp-ct' : 'csv-th'}) + csvRect(X, top, 320, 58, 'e5p-white', 0), j;
      for (j = 0; j <= 10; j++) g += gl('M' + (X + j * M) + ' ' + top + ' V' + b, 'min', j, j % 5 === 0);
      g += '<path d="' + curve(X, X + 320, 1, function(x){ return b - 5 - 42 * ST[i].reduce(function(a, q){ return a + hill((x - X) / M - q - .5, .5); }, 0); }) + ' V' + b + ' H' + X + ' Z" class="' + (i ? 'ddp-coralsoft' : 'ddp-bone') + '" data-tr="toco' + i + '"/>';
      ST[i].forEach(function(q, k){ g += ddpBadge(X + (q + .5) * M, top - 12, f.n[k], 10); });
      g += '<g data-part="rest' + i + '">' + csvRect(X, b + 6, 320, 12, 'e5p-teal', 0) + '</g>' + ST[i].map(function(q){ return '<g data-part="squeeze' + i + '">' + csvRect(n1(X + q * M), b + 6, M, 12, 'ddp-coral', 0) + '</g>'; }).join('');
      f.x.forEach(function(l, k){ g += T(X + k * 160, b + 35, l, 'csv-tm', k === 2 ? 'end' : k ? 'middle' : 'start'); });
      if (!i) g += '<path d="M' + (X + .5 * M) + ' ' + (b + 22) + ' v8 H' + (X + 3 * M) + ' v-8" class="e5p-lead" data-tr="freq"/>';
      s += e5pIn(i * 3, g) + T(12, b + 57, e5pFit(p.cap, 334, 15).join('\n'), 'csv-t', 'start');
      y += H[i] + 8;
    });
    s += csvRect(14, y + 3, 14, 14, 'e5p-teal', 3) + T(34, y + 15, f.rest, 'csv-tb', 'start') + csvRect(232, y + 3, 14, 14, 'ddp-coral', 3) + T(252, y + 15, f.sq, 'csv-tb', 'start');
    return foot({h:y + 18, s:s}, f.foot);
  };
  CSV_DRAW['dd-ob-6'] = function(f){
    var s = csvText(180, 17, f.a, {fs:17, a:'middle', c:'ddp-ct'}) + e5pIn(0, csvRect(4, 27, 352, 206, 'ddp-coralbg', 16)), w = '';
    w += e5pShape('M0 -92 C46 -92 74 -62 74 -18 C74 24 50 48 34 64 L32 114 H-32 L-34 64 C-50 48 -74 24 -74 -18 C-74 -62 -46 -92 0 -92 Z', 'ddp-wall') + e5pShape('M0 -80 C39 -80 62 -54 62 -18 C62 18 38 42 23 60 L21 114 H-21 L-23 60 C-38 42 -62 18 -62 -18 C-62 -54 -39 -80 0 -80 Z', 'e5p-white');
    w += e5pShape('M50 -50 C36 -74 14 -81 -8 -80 C-4 -68 14 -68 28 -58 C38 -50 44 -42 50 -50 Z', 'ddp-plac');
    w += '<g transform="translate(-18 14) scale(-1 1)">' + baby() + '</g>';
    var C = 'M34 -56 C60 -30 52 16 31 42 C20 58 18 76 17 88 C16 100 4 100 4 88 C4 74 6 58 10 46 C16 28 10 14 -4 9';
    w += e5pLine(C, 'e5p-wline', 9) + part('cord', e5pLine(C, 'ddp-cline', 5.5));
    w += part('lift', A(-11, 132, -11, 67, 'e5p-deep', 7));
    s += at(104, 124, w, 1, ' scale(.84)');
    s += e5pIn(3, pt(268, 62, f.squeezed, 216, 64, 126, 164, 'cord', {c:'ddp-ct'}) + pt(272, 120, f.cord, 212, 130, 118, 199, 'cord') + pt(272, 184, f.lift, 212, 196, 95, 228, 'lift', {c:'csv-th'}));
    var y = 240;
    s += csvText(180, y + 17, f.b, {fs:17, a:'middle', c:'ddp-ct'}) + e5pIn(4, csvRect(4, y + 27, 352, 184, 'e5p-bg', 16));
    var m = '<g data-part="bedtop">' + csvRect(4, 92, 150, 9, 'e5p-deep', 3) + '</g>' + csvRect(8, 80, 40, 13, 'ddp-bone', 6) + e5pDot(28, 66, 14, 'ddp-body');
    m += e5pShape('M44 60 C58 54 64 44 82 42 C104 40 118 56 130 66 C138 76 136 90 124 92 H50 C40 90 38 66 44 60 Z', 'ddp-mint') ;
    m += e5pLine('M122 76 L66 34 L112 12', 'e5p-line', 25) + e5pLine('M66 34 L112 12', 'e5p-wline', 20) + part('thigh', e5pLine('M122 76 L66 34', 'e5p-wline', 20)) + '<ellipse cx="119" cy="5" rx="7" ry="15" transform="rotate(-26 119 5)" class="ddp-body"/>';
    m += part('fold', A(134, 48, 106, 42, 'e5p-deep', 6));
    s += at(10, y + 72, m, 5) + T(88, y + 196 - 8, f.mc, 'csv-tb');
    var c = e5pShape('M0 46 C20 22 44 14 68 22 C92 30 104 48 118 54 C132 60 138 70 136 84 L130 106 H0 Z', 'ddp-body');
    c += e5pShape('M12 68 C12 42 44 28 70 38 C90 46 108 62 130 70 L126 98 C96 102 60 106 36 100 C18 96 12 84 12 68 Z', 'ddp-wall') + e5pShape('M20 68 C22 50 46 38 68 46 C88 54 106 68 130 75 L128 92 C96 95 60 98 40 93 C24 90 20 80 20 68 Z', 'e5p-white');
    c += e5pShape('M30 70 C32 54 54 50 74 56 C84 58 90 62 98 62 C106 64 108 70 106 76 L134 80 V88 L100 90 C80 94 50 92 40 88 C32 84 29 78 30 70 Z', 'e5p-teal') + part('born', e5pDot(146, 84, 15, 'e5p-teal')) + part('shoulder', e5pDot(100, 70, 9, 'ddp-coral'));
    c += part('pubic', '<ellipse cx="115" cy="62" rx="9" ry="6.5" transform="rotate(30 115 62)" class="ddp-bone" style="stroke-width:2.4"/>');
    c += part('press', A(98, -6, 98, 39, 'e5p-deep', 9)) + part('nofund', '<g transform="translate(26 22) scale(.52)">' + E5P_PART.cross('ddp-coral') + '</g>');
    s += at(184, y + 80, c, 6);
    s += e5pIn(7, T(282, y + 54, f.press, 'csv-th') + T(212, y + 53, f.no, 'ddp-ct') + pt(330, y + 89, f.bone, 322, y + 112, 302, y + 141, 'pubic') + pt(262, y + 204, f.stuck, 272, y + 190, 283, y + 155, 'shoulder', {c:'ddp-ct'}));
    return foot({h:y + 211, s:s}, f.foot);
  };
  function newborn(){ return e5pShape('M-20 -6 C-8 -15 14 -13 21 -3 C25 6 18 13 8 13 H-14 C-22 11 -26 0 -20 -6 Z', 'e5p-teal') + e5pDot(-31, -1, 15, 'e5p-white') + part('nb', e5pDot(-31, -1, 13.5, 'e5p-teal')) + e5pShape('M-33 -13 C-31 -18 -27 -18 -27 -13 Z', 'e5p-teal') + e5pLine('M-38 -4 C-37 -2 -35 -2 -34 -4', 'e5p-wline', 1.8) + limb('M14 4 L29 -8 L36 10', 7.5) + limb('M-10 -4 L2 5 L10 -2', 6); }
  CSV_DRAW['dd-ob-7'] = function(f){
    var s = '';
    f.t.forEach(function(r, i){
      var x = i % 2 ? 182 : 4, y = i > 1 ? 146 : 0, g = csvRect(x, y, 174, 138, 'e5p-bg', 14), a = '', C = 'ddp-coral';
      if (i === 0) a = [[-46, -14], [-15, -17], [3, -19], [19, -17], [38, -14]].map(function(q){ return drop(q[0] + 86, q[1] + 93, 'ddp-fluid', .8); }).join('') + [60, 86, 112].map(function(q){ return part('heat0', A(q, 60, q, 34, C, 6)); }).join('');
      if (i === 1) a = '<g data-part="cold1">' + csvRect(26, 80, 122, 14, 'e5p-deep', 4) + '</g>' + [58, 84, 110].map(function(q){ return part('heat1', A(q, 83, q, 106, C, 6)); }).join('');
      if (i === 2) a = e5pLine('M10 52 C18 44 24 60 32 52 M10 68 C18 60 24 76 32 68', 'e5p-line', 3) + [[1, 52], [2, 68]].map(function(q){ return part('heat2', A(124, q[1], 162, q[1], C, 6)); }).join('') + e5pLine('M44 52 C56 44 68 60 80 52 C90 46 100 57 114 52 M44 68 C56 60 68 76 80 68 C90 62 100 73 114 68', 'e5p-line', 3);
      if (i === 3) a = '<g data-part="cold3">' + csvRect(142, 32, 20, 74, 'e5p-deep', 2) + '</g>' + e5pLine('M142 51 H162 M142 69 H162 M142 87 H162 M152 32 V51 M148 51 V69 M156 69 V87 M150 87 V106', 'e5p-wline', 1.6) + [46, 62, 78].map(function(q){ return part('heat3', A(114, q, 138, q, C, 6)); }).join('');
      var bx = [86, 86, 80, 72][i], by = [92, 66, 90, 72][i];
      a += '<g transform="translate(' + bx + ' ' + by + ')' + (i === 3 ? ' scale(.95)' : '') + '">' + newborn() + '</g>';
      if (i !== 1) a += e5pLine(i === 3 ? 'M22 88 H114' : 'M30 108 H142', 'e5p-mline', 3);
      s += e5pIn(i * 2, g) + at(x, y, a, i * 2) + csvText(x + 87, y + 22, r[0], {fs:16, a:'middle', c:'ddp-ct'}) + T(x + 87, y + 129, r[1], 'csv-tb');
    });
    s += csvText(180, 306, f.then, {fs:16, a:'middle', c:'csv-th'});
    f.steps.forEach(function(t, i){ var x = 4 + i * 123, l = e5pFit(t, 98, 15, true);
      s += e5pIn(i + 6, csvRect(x, 317, 106, 76, i ? 'ddp-coralbox' : 'ddp-mint', 12) + T(x + 53, 317 + 43 - (l.length - 1) * 9, l.join('\n'), 'csv-tb') + (i < 2 ? part('step', A(x + 108, 355, x + 121, 355, 'e5p-deep', 6)) : '')); });
    return foot({h:393, s:s}, f.foot);
  };
  CSV_DRAW['dd-ob-8'] = function(f){
    var CX = [46, 138, 226, 316], s = e5pIn(0, csvRect(4, 4, 352, 168, 'e5p-bg', 16)), Y = 78, k = '';
    function rbc(x, y, r){ return e5pDot(x, y, r, 'ddp-coralsoft') + e5pDot(x, y, r * .42, 'ddp-coral'); }
    function gold(a){ return a.map(function(q){ return e5pDot(q[0], q[1], 4, 'e5p-gold'); }).join(''); }
    s += e5pIn(1, part('s0', rbc(30, 62, 13) + rbc(62, 58, 13) + e5pShape('M34 84 C40 78 50 80 52 86 L46 90 L52 96 C46 104 34 102 32 94 L38 90 Z', 'ddp-coralsoft')) + gold([[60, 84], [66, 92], [58, 97]]));
    s += e5pIn(2, part('s1', e5pShape('M104 62 H172 V96 H104 Z', 'ddp-coralsoft')) + gold([[114, 70], [126, 84], [137, 72], [148, 87], [159, 74], [114, 89], [164, 88]]));
    s += e5pIn(3, part('s2', '<g transform="translate(226 78) scale(1.05)">' + e5pShape('M-28 -8 C-24 -20 -4 -20 8 -18 C20 -16 30 -14 29 -8 C26 2 14 4 6 8 C-2 14 -10 24 -20 22 C-29 19 -31 2 -28 -8 Z', 'ddp-bone') + '</g>') + gold([[207, 74], [219, 70], [212, 86]]));
    s += e5pIn(4, part('s3', e5pLine('M284 60 H322 C334 60 334 74 322 74 H298 C286 74 286 88 298 88 H314 C322 88 322 94 322 102', 'e5p-sline e5p-teals', 11)) + e5pLine('M284 60 H322 C334 60 334 74 322 74 H298 C286 74 286 88 298 88 H314 C322 88 322 94 322 102', 'e5p-wline', 5) + gold([[296, 60], [315, 74], [302, 88], [322, 103]]));
    s += e5pIn(3, part('go0', A(80, Y, 98, Y, 'e5p-deep', 6)) + part('go1', A(176, Y, 192, Y, 'e5p-deep', 6)) + part('go2', A(258, Y, 279, Y, 'e5p-deep', 6)));
    s += e5pIn(5, e5pLine('M138 58 V42 H347 V98', 'e5p-tline', 3.4) + part('light', A(347, 90, 347, 108, 'e5p-teal', 4))) + T(226, 31, f.light, 'csv-th');
    f.st.forEach(function(t, i){ s += T(CX[i], 127, t, 'csv-tb'); });
    var X = 34, D = 22, B = 352, TOP = 216, g = csvRect(4, 180, 352, 212, 'e5p-bg', 16) + csvRect(X, TOP, 14 * D, B - TOP, 'e5p-white', 0);
    g += '<g data-part="day1">' + csvRect(X, TOP, D, B - TOP, 'ddp-coral', 0) + '</g><g data-part="peak">' + csvRect(X + 3 * D, TOP + 40, 2 * D, B - TOP - 40, 'e5p-soft', 0) + '</g>';
    g += trace('bili', curve(X + D, X + 14 * D, 1, function(x){ var d = (x - X) / D, v = d <= 4 ? Math.pow(Math.sin((d - 1) / 3 * Math.PI / 2), 2) : Math.pow(Math.cos((d - 4) / 10 * Math.PI / 2), 2); return B - v * 78; }), 'e5p-line', 3.6);
    g += e5pLine('M' + X + ' ' + TOP + ' V' + B + ' H' + (X + 14 * D), 'e5p-line', 2.4);
    f.x.forEach(function(l){ g += '<path d="M' + (X + l * D) + ' ' + B + ' v5" class="e5p-lead" data-day="' + l + '"/>' + T(X + l * D, B + 20, l, 'csv-t'); });
    s += e5pIn(6, g) + csvText(180, 204, f.g, {fs:16, a:'middle', c:'csv-th'});
    s += e5pIn(7, pt(62, 232, f.early, 60, 227, 48, 227, 'day1', {a:'start', c:'ddp-ct'}) + T(168, 234, f.peak, 'csv-tb', 'start') + T(232, 282, f.fade, 'csv-tb', 'start') + T(210, B + 35, f.age, 'csv-tm'));
    return foot({h:392, s:s}, f.foot);
  };
  CSV_DRAW['dd-ob-9'] = function(f){
    function womb(w, t, h, hot){ function egg(a, top, low, neck){ return 'M0 ' + top + ' C' + a * .75 + ' ' + top + ' ' + a + ' ' + (top + (low - top) * .25) + ' ' + a + ' ' + (top + (low - top) * .42) + ' C' + a + ' ' + (low - 34) + ' ' + neck + ' ' + (low - 24) + ' ' + neck + ' ' + low + ' H' + -neck + ' C' + -neck + ' ' + (low - 24) + ' ' + -a + ' ' + (low - 34) + ' ' + -a + ' ' + (top + (low - top) * .42) + ' C' + -a + ' ' + (top + (low - top) * .25) + ' ' + -a * .75 + ' ' + top + ' 0 ' + top + ' Z'; }
      return part('womb' + hot, e5pShape(egg(w, 0, h, 15), hot === 1 ? 'ddp-wall hot' : 'ddp-wall')) + part('room' + hot, e5pShape(egg(w - t, t, h, hot ? 6 : 2), 'e5p-white')); }
    var out = e5pTwo(f, 196, [0, 1], function(x, i, d){
      var U = 78, s = '', top = i ? 46 : 84, h = i ? 162 : 130;
      s += e5pLine('M' + (x + 6) + ' ' + U + ' H' + (x + 166), 'e5p-ring').replace('<path', '<path data-tr="umb' + i + '"');
      s += at(x + 86, top, womb(i ? 64 : 46, i ? 13 : 30, h, i), d);
      var V = i ? [[-32, 12, -26, 22], [-11, 5, -10, 16], [11, 5, 10, 16], [32, 12, 26, 22]] : [[-22, 5, -12, 36], [-7, 1, -4, 34], [8, 1, 5, 34], [23, 5, 12, 36]];
      s += at(x + 86, top, V.map(function(v){ var p = 'M' + v[0] + ' ' + v[1] + ' L' + v[2] + ' ' + v[3]; return part('ves' + i, e5pLine(p, 'ddp-cline', i ? 7 : 1.8)); }).join(''), d + 1);
      if (i) s += at(x + 86, top, [[-27, 38], [-9, 34], [10, 35], [26, 40], [-18, 54], [2, 52], [19, 58], [-6, 72], [9, 78], [-14, 84], [2, 98], [-3, 116], [1, 134]].map(function(q){ return drop(q[0], q[1], 'ddp-coral', 1); }).join('') + e5pLine('M0 142 V160', 'ddp-cline', 7) + drop(0, 170, 'ddp-coral', 1), d + 2);
      else s += at(x + 86, top, [54, 76].map(function(q){ return part('squeeze', A(-41, q, -21, q, 'e5p-deep', 6)) + part('squeeze', A(41, q, 21, q, 'e5p-deep', 6)); }).join(''), d + 2) + T(x + 86, U - 8, f.umb, 'csv-tm');
      return s;
    });
    var y = out.h + 2, s = out.s, b = '';
    s += e5pIn(6, csvRect(4, y, 352, 136, 'e5p-bg', 16));
    b += e5pLine('M66 30 V130', 'e5p-ring').replace('<path', '<path data-tr="mid"') + e5pLine('M14 56 H132', 'e5p-ring').replace('<path', '<path data-tr="umb2"');
    b += '<g transform="translate(46 32) rotate(-14) scale(.62)">' + womb(46, 30, 120, 2) + '</g>';
    b += part('bladder', e5pShape('M44 104 C44 84 104 84 104 104 C104 120 88 128 78 130 L76 134 H72 L70 130 C60 128 44 120 44 104 Z', 'e5p-gold')) + part('pushed', A(74, 82, 58, 70, 'e5p-deep', 5));
    s += at(4, y, b, 7) + T(12, y + 20, f.right, 'csv-tb', 'start');
    s += e5pIn(8, csvText(154, y + 24, f.push, {fs:15.5, c:'ddp-ct'}) + pt(154, y + 46, f.bl, 152, y + 41, 100, y + 98, 'bladder', {a:'start'}) + T(154, y + 64, f.void, 'csv-t', 'start') + T(154, y + 102, f.trauma, 'ddp-ct', 'start'));
    return foot({h:y + 136, s:s}, f.foot);
  };
  CSV_DRAW['dd-nutr-4'] = function(f){
    var CX = 116, CY = 118, R = 92, s = e5pIn(0, csvRect(4, 4, 352, 228, 'e5p-bg', 16));
    s += e5pIn(0, part('dish', e5pDot(CX, CY, R + 13, 'ddp-body')));
    s += e5pIn(1, part('veg', e5pShape('M' + CX + ' ' + (CY - R) + ' A' + R + ' ' + R + ' 0 0 0 ' + CX + ' ' + (CY + R) + ' Z', 'ddp-bone')));
    s += e5pIn(2, part('pro', e5pShape('M' + CX + ' ' + CY + ' V' + (CY - R) + ' A' + R + ' ' + R + ' 0 0 1 ' + (CX + R) + ' ' + CY + ' Z', 'ddp-derm')) + part('carb', e5pShape('M' + CX + ' ' + CY + ' H' + (CX + R) + ' A' + R + ' ' + R + ' 0 0 1 ' + CX + ' ' + (CY + R) + ' Z', 'ddp-fat')) + e5pLine('M' + CX + ' ' + (CY - R) + ' V' + (CY + R) + ' M' + CX + ' ' + CY + ' H' + (CX + R), 'e5p-wline', 5));
    function broc(x, y){ return at(x, y, e5pShape('M-4 4 H4 L5 17 H-5 Z', 'e5p-teal') + e5pDot(-9, 0, 8, 'e5p-deep') + e5pDot(9, 0, 8, 'e5p-deep') + e5pDot(0, -7, 10, 'e5p-deep'), 2); }
    function leaf(x, y, a){ return '<g transform="translate(' + x + ' ' + y + ') rotate(' + a + ')">' + e5pShape('M0 -15 C12 -6 11 9 0 16 C-11 9 -12 -6 0 -15 Z', 'e5p-teal') + e5pLine('M0 -9 V15 M0 2 L5 -3 M0 8 L-5 3', 'e5p-wline', 1.6) + '</g>'; }
    function slice(x, y){ return e5pDot(x, y, 8, 'ddp-coral') + e5pDot(x, y, 3.4, 'ddp-coralsoft'); }
    s += e5pIn(3, broc(88, 56) + leaf(58, 74, -50) + leaf(54, 166, -130) + broc(92, 178) + slice(70, 186) + slice(66, 53) + slice(103, 78));
    s += e5pIn(3, e5pShape('M128 84 C140 66 168 64 180 82 L194 70 C191 80 191 88 194 97 L180 86 C168 102 140 102 128 84 Z', 'ddp-coral') + e5pDot(140, 81, 2.6, 'e5p-white') + e5pLine('M153 74 C158 80 158 88 153 94 M164 74 C168 80 168 88 164 92', 'e5p-wline', 2));
    s += e5pIn(3, e5pShape('M130 138 C124 130 134 124 150 125 C168 124 178 130 172 138 V164 H130 Z', 'ddp-epi') + e5pShape('M134 139 C130 133 138 129 150 129 C164 129 172 133 167 139 V160 H134 Z', 'ddp-fat'));
    s += e5pIn(3, e5pDot(145, 186, 11, 'ddp-coral') + e5pLine('M145 177 C145 172 147 170 150 168', 'e5p-line', 2.4));
    s += T(70, 112, f.veg, 'csv-tb');
    s += e5pIn(4, e5pShape('M276 30 H316 L311 78 H281 Z', 'ddp-barrel') + e5pShape('M278.5 42 H313.5 L310 76 H282 Z', 'ddp-fluid')) + T(296, 97, f.water, 'csv-tb');
    s += e5pIn(4, pt(296, 128, f.pro, 254, 123, 203, 101, 'pro') + pt(296, 178, f.carb, 254, 173, 200, 139, 'carb'));
    var y = 240, X = 24, B = y + 128;
    s += e5pIn(5, csvRect(4, y, 352, 156, 'e5p-bg', 16) + csvRect(X, y + 32, 316, 96, 'e5p-white', 0)) + csvText(180, y + 22, f.g, {fs:16, a:'middle', c:'csv-th'});
    s += e5pIn(6, trace('alone', curve(X, X + 316, 2, function(x){ var t = (x - X) / 316, p = .2; return B - 16 - 70 * (t < p ? Math.pow(Math.sin(t / p * Math.PI / 2), 2) : Math.pow(Math.cos(Math.min(1, (t - p) / .42) * Math.PI / 2), 2)); }), 'ddp-cline', 4) + trace('mix', curve(X, X + 316, 2, function(x){ var t = (x - X) / 316, p = .42; return B - 16 - 30 * (t < p ? Math.pow(Math.sin(t / p * Math.PI / 2), 2) : Math.pow(Math.cos(Math.min(1, (t - p) / .5) * Math.PI / 2), 2)); }), 'e5p-tline', 4));
    s += e5pIn(5, e5pLine('M' + X + ' ' + (y + 32) + ' V' + B + ' H' + (X + 316), 'e5p-line', 2.4));
    s += T(128, y + 52, f.alone, 'ddp-ct', 'start') + T(176, y + 73, f.mix, 'csv-th', 'start') + T(340, B + 19, f.time, 'csv-tm', 'end');
    return foot({h:y + 156, s:s}, f.foot);
  };
  function sagittal(o){
    var s = e5pShape('M50 210 L50 164 C50 152 46 148 38 147 C28 147 22 141 22 132 L23 124 C18 121 18 118 21 115 C16 111 16 107 20 104 L21 97 L9 92 C5 89 7 85 11 81 L22 58 C20 46 24 32 34 22 C52 4 84 0 108 9 C138 20 152 48 146 80 C143 98 133 110 130 124 C127 138 132 160 136 210 Z', 'ddp-body');
    s += e5pShape('M114 104 C118 130 116 170 122 210 H132 C128 170 126 136 128 118 Z', 'ddp-bone');
    s += e5pShape('M13 92 C20 80 38 72 60 72 C86 72 103 82 103 104 L102 156 H62 C62 152 70 150 76 148 C84 142 86 124 84 110 C80 98 70 93 58 93 C42 93 30 97 22 96 Z', 'ddp-mint');
    s += part('air', e5pShape('M62 153 H82 V210 H62 Z', 'ddp-mint')) + part('eso', e5pShape('M88 153 H103 V210 H88 Z', 'ddp-bone'));
    s += e5pLine('M64 170 H74 M64 181 H74 M64 192 H74 M64 203 H74', 'e5p-tline', 2.4);
    s += e5pShape('M29 116 C38 104 62 100 74 108 C84 116 82 134 72 143 C60 148 42 144 34 138 C28 132 26 122 29 116 Z', 'ddp-derm') + e5pLine('M24 100 C38 99 52 97 62 98 C72 99 79 104 82 114', 'e5p-line', 4);
    s += part('flap', e5pLine(o.shut ? 'M63 147 C70 144 78 147 85 154' : 'M68 147 C72 140 74 132 79 127', 'e5p-line', 5));
    return s;
  }
  function under(x, f, c){ return pt(x + 50, 243, f.air, x + 62, 230, x + 82, 213, 'air', {c:c}) + pt(x + 122, 243, f.eso, x + 120, 230, x + 110, 213, 'eso'); }
  var TUBE = 'M12 90 C22 84 40 80 60 80 C84 80 95 90 95 108 V210';
  CSV_DRAW['dd-nutr-5'] = function(f){
    var k = e5pTwo({a:{t:f.a.t, cap:''}, b:{t:f.b.t, cap:''}}, 218, [0, 0], function(x, i, d){
      var s = '', P = 32;
      if (!i) {
        s = sagittal({}) + part('tube', e5pLine('M-2 100 L12 90', 'e5p-line', 4) + e5pLine(TUBE, 'e5p-line', 4)) + part('mark', csvRect(-3, 89, 8, 11, 'ddp-coral', 1).replace('<rect', '<rect transform="rotate(-35 1 95)"'));
        return at(x + 20, 34, s, d, ' scale(.9)') + e5pIn(d + 2, under(x, f) + pt(x + 32, 190, f.mark.replace(' ', '\n'), x + 21, 174, x + 21, 123, 'mark', {c:'ddp-ct'}));
      }
      s += e5pDot(0, 26, 22, 'ddp-body') + e5pShape('M-12 46 V60 C-16 70 -58 66 -62 92 L-60 198 H60 L62 92 C58 66 16 70 12 60 V46 Z', 'ddp-body');
      s += e5pShape('M-9 84 C-24 76 -44 98 -44 138 C-34 144 -18 142 -9 136 Z', 'ddp-bone') + e5pShape('M14 84 C28 76 44 98 44 138 C36 144 30 140 24 128 L14 118 Z', 'ddp-bone');
      s += part('stomach', e5pShape('M5 148 C5 140 14 140 14 148 C22 138 44 140 44 160 C44 184 24 198 2 194 C-8 192 -12 188 -18 190 L-20 180 C-10 176 0 180 8 174 C14 168 6 158 5 148 Z', 'ddp-coralsoft'));
      s += part('esof', e5pLine('M7 50 V146', 'e5p-tline', 11) + e5pLine('M7 50 V146', 'e5p-wline', 7.5));
      s += part('tubef', e5pLine('M3 29 C3 40 7 44 7 54 V146 C8 160 20 166 24 176', 'e5p-line', 3.6));
      s += part('airf', e5pLine('M-3 52 V98 L-20 112 M-3 98 L12 108', 'e5p-tline', 9) + e5pLine('M-3 52 V98 L-20 112 M-3 98 L12 108', 'e5p-wline', 5.5));
      s += e5pDot(-8, 22, 2, 'e5p-deep') + e5pDot(8, 22, 2, 'e5p-deep') + e5pShape('M0 22 L-4 31 H4 Z', 'e5p-deep') + e5pLine('M-6 38 H-1', 'e5p-line', 2);
      return at(x + 86, P, s, d) + T(x + 8, 50, f.right, 'csv-tb', 'start') + T(x + 164, 50, f.left, 'csv-tb', 'end') + e5pIn(d + 2, pt(x + 112, 245, f.st, x + 112, 232, x + 112, 215, 'stomach'));
    });
    var y = 258, s = k.s, HX = 148, HY = y + 124, a = 37.5 * Math.PI / 180, g = '';
    function ray(deg, r){ var q = deg * Math.PI / 180; return [n1(HX - Math.cos(q) * r), n1(HY - Math.sin(q) * r)]; }
    var p30 = ray(30, 126), p45 = ray(45, 126);
    g += csvRect(4, y, 352, 148, 'e5p-bg', 16);
    g += '<path data-tr="range" d="M' + HX + ' ' + HY + ' L' + p30.join(' ') + ' A126 126 0 0 1 ' + p45.join(' ') + ' Z" class="ddp-bone"/>';
    g += e5pLine('M' + (HX - 126) + ' ' + HY + ' H' + HX, 'e5p-ring').replace('<path', '<path data-tr="flat"');
    g += '<g transform="translate(' + HX + ' ' + HY + ') rotate(37.5)">' + part('back', csvRect(-112, -4, 116, 8, 'e5p-deep', 3)) + csvRect(-106, -14, 30, 10, 'ddp-bone', 5) + e5pDot(-90, -24, 13, 'ddp-body') + e5pShape('M-76 -22 C-60 -30 -30 -28 -8 -26 L8 -14 L0 -5 H-74 C-80 -10 -80 -18 -76 -22 Z', 'ddp-mint') + '</g>';
    g += csvRect(HX - 2, HY - 4, 92, 8, 'e5p-deep', 3) + e5pShape('M' + (HX - 2) + ' ' + (HY - 26) + ' C' + (HX + 20) + ' ' + (HY - 30) + ' ' + (HX + 50) + ' ' + (HY - 20) + ' ' + (HX + 80) + ' ' + (HY - 18) + ' L' + (HX + 84) + ' ' + (HY - 26) + ' H' + (HX + 89) + ' V' + (HY - 5) + ' H' + (HX - 6) + ' Z', 'ddp-mint');
    g += e5pLine('M' + (HX + 84) + ' ' + (HY + 4) + ' V' + (HY + 16) + ' M' + (HX - 2) + ' ' + (HY + 4) + ' V' + (HY + 16), 'e5p-line', 4);
    s += e5pIn(5, g) + csvText(48, HY - 12, f.ang, {fs:16.5, a:'middle', c:'csv-th'}) + T(14, y + 22, f.bed, 'csv-tb', 'start') + T(192, y + 22, f.during, 'csv-t', 'start') + T(248, y + 98, f.flat, 'ddp-ct', 'start');
    return foot({h:y + 148, s:s}, f.foot);
  };
  CSV_DRAW['dd-nutr-6'] = function(f){
    function ions(list, where){ return list.map(function(q){ return '<g data-ion="' + q[2] + '" data-where="' + where + '">' + ddpBadge(q[0], q[1], f.i[q[2]], 13).replace(/ddp-badge/, q[2] ? 'ddp-badge' : 'ddp-plac') + '</g>'; }).join(''); }
    var out = e5pTwo(f, 216, [0, 1], function(x, i, d){
      var s = part('blood' + i, csvRect(1, 54, 170, 64, i ? 'ddp-coralbox' : 'ddp-mint', 0)), c = part('cell' + i, csvRect(10, 146, 152, 92, 'ddp-body', 22));
      s += c + T(8, 48, f.blood, 'csv-tb', 'start');
      if (!i) s += ions([[26, 72, 0], [74, 72, 1], [122, 72, 2], [50, 100, 2], [98, 100, 0], [146, 100, 1]], 'blood') + ions([[46, 165, 0], [86, 165, 1], [126, 165, 2], [46, 192, 1], [86, 192, 2], [126, 192, 0], [46, 219, 2], [86, 219, 0], [126, 219, 1]], 'cell');
      else s += ions([[30, 86, 1], [90, 84, 0], [146, 86, 2]], 'blood') + [62, 98, 134].map(function(q){ return part('into', A(q, 114, q, 150, 'ddp-coral', 9)); }).join('') + ions([[32, 165, 0], [68, 165, 1], [104, 165, 2], [140, 165, 0], [32, 192, 1], [68, 192, 2], [104, 192, 0], [140, 192, 1], [32, 219, 2], [68, 219, 0], [104, 219, 1], [140, 219, 2]], 'cell');
      s += T(10, 139, f.cell, 'csv-tb', 'start') + (i ? T(164, 48, f.ins, 'ddp-ct', 'end') : '');
      return at(x, 0, s, d);
    });
    var y = out.h + 6, s = out.s;
    [14, 126, 236].forEach(function(x, i){ s += (ddpBadge(x + 10, y + 12, f.i[i], 12.5)).replace(/ddp-badge/, i ? 'ddp-badge' : 'ddp-plac') + T(x + 27, y + 17, f.key[i], 'csv-tb', 'start'); });
    y += 48; s += csvText(180, y, f.harm, {fs:16, a:'middle', c:'ddp-ct'});
    f.h3.forEach(function(t, i){ var x = 4 + i * 120; s += e5pIn(i + 6, csvRect(x, y + 11, 112, 92, 'ddp-coralbg', 14) + at(x + 56, y + 38, i === 1 ? e5pLine('M-24 10 L2 12 L16 -12', 'e5p-line', 13) + e5pLine('M-24 10 L2 12 L16 -12', 'e5p-wline', 8) + e5pShape('M-18 4 C-10 -4 -4 0 0 7 Z', 'ddp-coral') : '<g transform="scale(.72)">' + E5P_PART[i ? 'lungs' : 'heart']('ddp-coral') + '</g>', i + 6) + T(x + 56, y + 76, t, 'csv-tb')); });
    return foot({h:y + 103, s:s}, f.foot);
  };
  CSV_DRAW['dd-nutr-7'] = function(f){
    var out = e5pTwo(f, 218, [0, 1], function(x, i, d){
      var s = sagittal({shut:!i}), c = i ? 'ddp-coral' : 'e5p-teal';
      s += e5pLine(i ? 'M34 104 C54 98 80 100 88 116 C94 132 82 142 74 152' : 'M34 104 C54 98 80 100 92 116 C97 130 96 138 95.5 150', i ? 'ddp-cline' : 'e5p-tline', 3.4).replace('<path', '<path data-tr="way' + i + '"') + part('food' + i, A(i ? 73 : 95.5, 148, i ? 72 : 95.5, 170, c, 5));
      s += part('bolus' + i, i ? drop(72, 179, c, 1) + drop(69, 194, c, .9) + drop(76, 202, c, .7) : '<ellipse cx="95.5" cy="186" rx="5.5" ry="9" class="' + c + '"/>');
      return at(x + 20, 34, s, d, ' scale(.9)') + e5pIn(d + 2, under(x, f, i ? 'ddp-ct' : '') + pt(x + 32, 200, i ? f.open : f.lid, x + 44, 186, x + 83, 164.5, 'flap', {c:i ? 'ddp-ct' : 'csv-th'}));
    });
    var y = out.h + 26, s = out.s + csvText(180, y, f.two, {fs:16, a:'middle', c:'csv-th'});
    [f.c, f.s].forEach(function(r, i){ var x = i ? 184 : 4, g = csvRect(x, y + 12, 172, 146, i ? 'ddp-coralbox' : 'ddp-mint', 14);
      g += at(x + 62, y + 18, '<g transform="scale(.3)">' + e5pShape('M50 164 C50 152 46 148 38 147 C28 147 22 141 22 132 L23 124 L32 117 L20 104 L21 97 L9 92 C5 89 7 85 11 81 L22 58 C20 46 24 32 34 22 C52 4 84 0 108 9 C138 20 152 48 146 80 C143 98 133 110 130 124 L132 164 Z', i ? 'ddp-coral' : 'e5p-teal') + '</g>', 6);
      if (!i) g += at(x + 62, y + 52, e5pLine('M0 -3 L-18 -10 M0 1 H-22 M0 5 L-18 12', 'e5p-line', 3.4), 7);
      s += e5pIn(i + 5, g) + csvText(x + 86, y + 87, r[0], {fs:15.5, a:'middle', c:i ? 'ddp-ct' : 'csv-th'}) + T(x + 86, y + 106, e5pFit(r[1], 156, 15).join('\n'), 'csv-t');
    });
    return foot({h:y + 158, s:s}, f.foot);
  };
})();

"use strict";
(function(){
  var at = ddpAt, foot = ddpFoot, lead = ddpLead, badge = ddpBadge;
  function r1(n){ return Math.round(n * 10) / 10; }
  function m(name, s){ return '<g data-m="' + name + '">' + s + '</g>'; }
  function arr(name, a, b, c, d, cl, w){ return m(name, e5pArrow(a, b, c, d, cl || 'e5p-deep', w || 7)); }
  function man(x, y, c, name, k){ return '<path data-m="' + (name || 'man') + '" transform="translate(' + r1(x) + ' ' + r1(y) + ')' + (k ? ' scale(' + k + ')' : '') + '" d="M0 -9 A3.6 3.6 0 1 1 -.01 -9 Z M-5.5 7 C-5.5 1 -3.5 -.6 0 -.6 C3.5 -.6 5.5 1 5.5 7 Z" class="' + c + '"' + (/body|mint/.test(c) ? ' style="stroke-width:1.5"' : '') + '/>'; }
  function head(x, y, t, c){ return csvText(x, y, t, {fs:16, a:'middle', c:c || 'csv-th'}); }
  function dot(x, y, r, c, name){ return m(name, e5pDot(r1(x), r1(y), r, c)); }
  CSV_DRAW['dd-ebp-1'] = function(f){
    var s = '';
    function q(y, i){ return badge(16, y - 5, f.n[i]) + csvText(34, y, f.q[i], {fs:16, c:'csv-th'}); }
    s += q(17, 0) + e5pIn(0, csvRect(4, 28, 172, 66, 'e5p-bg', 14) + csvRect(184, 28, 172, 66, 'e5p-bg', 14));
    s += e5pPart('bubble', 34, 62, .68) + csvText(62, 48, f.a.t, {fs:15, c:'csv-th'}) + csvText(62, 67, f.a.cap.split('\n'), {fs:15, lh:18});
    s += csvRect(194, 66, 9, 18, 'e5p-teal', 1) + csvRect(206, 54, 9, 30, 'e5p-teal', 1) + csvRect(218, 42, 9, 42, 'e5p-deep', 1) + csvText(238, 48, f.b.t, {fs:15, c:'csv-th'}) + csvText(238, 67, f.b.cap.split('\n'), {fs:15, lh:18});
    s += e5pIn(1, arr('down1', 318, 96, 318, 120)) + q(123, 1);
    f.two.forEach(function(p, i){ var x = 4 + i * 120, y = 134, c = x + 56, a = '', k;
      s += e5pIn(i + 2, csvRect(x, y, 112, 146, 'e5p-bg', 14)) + e5pLab(c, y + 18, p.t) + e5pLab(c, y + 122, p.cap, {c:'csv-th'});
      if (i < 2) { var F = [c - 36, c - 12, c + 12, c + 36], T = i ? F : [F[2], F[0], F[3], F[1]];
        for (k = 0; k < 4; k++) a += '<path data-m="' + (i ? 'same' : 'mix') + '" d="M' + F[k] + ' ' + (y + 59) + ' L' + T[k] + ' ' + (y + 74) + '" class="e5p-lead"/>' + man(F[k], y + 50, k < 2 ? 'e5p-teal' : 'ddp-mint') + man(T[k], y + 86, k < 2 ? 'e5p-teal' : 'ddp-mint');
        a += csvRect(c - 48, y + 75, 46, 21, 'e5p-ring', 5) + csvRect(c + 2, y + 75, 46, 21, 'e5p-ring', 5);
      } else { for (k = 0; k < 4; k++) a += man(c - 30 + k * 20, y + 84, 'e5p-teal'); a += e5pPart('eye', c, y + 55, .6); }
      s += e5pIn(i + 2, a); });
    s += e5pIn(5, arr('down2', 318, 282, 318, 306)) + q(309, 2);
    var Y = 320, A = 142, B = 312, M = (A + B) / 2;
    s += e5pIn(5, csvRect(4, Y, 352, 174, 'e5p-bg', 16)) + csvText(A, Y + 20, f.ex, {fs:15, a:'middle', c:'csv-tb'}) + csvText(B, Y + 20, f.ou, {fs:15, a:'middle', c:'ddp-ct'});
    function E(x, y, n){ return dot(x, y, 9, 'e5p-teal', n); } function O(x, y, n){ return dot(x, y, 9, 'ddp-coral', n); }
    f.rows.forEach(function(t, i){ var y = Y + [42, 76, 116][i]; s += e5pLab(14, y + (i === 2 ? -3 : 5), t, {a:'start', c:'csv-th'});
      if (i < 2) s += e5pIn(6 + i, E(A, y, 'e' + i) + O(B, y, 'o' + i) + (i ? arr('back', B - 15, y, A + 15, y, 'ddp-coral') : arr('fwd', A + 15, y, B - 15, y)));
      else s += e5pIn(8, csvRect(M - 15, y - 21, 30, 43, 'e5p-ring', 15) + E(M, y - 10, 'e2') + O(M, y + 11, 'o2')) + csvText(M + 24, y + 5, f.one, {fs:15, c:'csv-t'}); });
    s += arr('time', A - 9, Y + 156, B + 14, Y + 156, 'e5p-muted', 3.5) + csvText(14, Y + 161, f.time, {fs:15, c:'csv-tm'});
    return foot({h:Y + 174, s:s}, f.foot);
  };
  CSV_DRAW['dd-ebp-2'] = function(f){
    var out = e5pOne(204, 0, ''), s = out.s;
    s += e5pIn(1, m('conf', csvRect(152, 36, 38, 10, 'ddp-bone', 1) + csvRect(140, 36, 13, 10, 'e5p-gold', 1) + csvRect(189, 36, 6, 10, 'ddp-coral', 1)) + e5pLine('M198 34 C206 28 196 24 204 16', 'e5p-mline', 2.4)) + csvText(212, 40, f.conf, {fs:16, c:'ddp-ct'}) + csvText(212, 58, f.confs, {fs:15, c:'csv-t'});
    s += e5pIn(2, m('ex', csvRect(44, 132, 26, 42, 'e5p-teal', 4) + csvRect(46, 121, 18, 11, 'e5p-deep', 2) + e5pDot(67, 126, 5, 'e5p-deep')) + e5pShape('M54 118 C46 110 54 106 54 96 C62 104 63 112 56 118 Z', 'ddp-coral')) + csvText(57, 194, f.ex, {fs:15, a:'middle', c:'csv-tb'});
    s += e5pIn(2, m('ou', e5pPart('lungs', 300, 144, .98)) + e5pDot(284, 150, 6.5, 'ddp-coral')) + csvText(296, 194, f.ou, {fs:15, a:'middle', c:'csv-tb'});
    s += e5pIn(3, arr('toEx', 150, 56, 82, 116, 'e5p-deep', 8) + arr('toOu', 184, 56, 260, 120, 'e5p-deep', 8));
    s += e5pIn(4, '<path data-m="fake" d="M84 152 H258" class="ddp-cline" style="stroke-width:3;stroke-dasharray:7 8"/>' + csvText(171, 142, f.fake, {fs:15, a:'middle', c:'ddp-ct'}));
    var y = 236; s += head(180, y, f.t2) + csvText(180, y + 21, f.iv, {fs:15, a:'middle'});
    [0, 1].forEach(function(g){ var x = g ? 184 : 4, t = y + 30, k, a = '', HOT = g ? [1, 3, 6] : [0, 4, 7];
      for (k = 0; k < 8; k++) a += man(x + 41 + (k % 4) * 30, t + 42 + (k > 3 ? 28 : 0), HOT.indexOf(k) < 0 ? 'e5p-teal' : 'ddp-coral', HOT.indexOf(k) < 0 ? 'ok' + g : 'hot' + g, 1.35);
      s += e5pIn(5 + g, csvRect(x, t, 172, 86, 'ddp-mint', 14)) + csvText(x + 86, t + 20, f.g[g], {fs:15.5, a:'middle', c:'csv-th'}) + e5pIn(6 + g, a) + e5pIn(7, arr('meas' + g, x + 86, t + 90, g ? 226 : 134, t + 110)); });
    y += 142; s += e5pIn(8, csvRect(104, y, 152, 32, 'e5p-deep', 10)) + csvText(180, y + 21, f.out, {fs:15.5, a:'middle', c:'csv-tw'}) + csvText(180, y + 52, f.dv, {fs:15, a:'middle'});
    s += man(118, y + 74, 'ddp-coral', 'key') + csvText(130, y + 78, f.key, {fs:15, c:'csv-tm'});
    return foot({h:y + 84, s:s}, f.foot);
  };
  CSV_DRAW['dd-ebp-4'] = function(f){
    var SH = [[[-33, -18], [12, -36], [36, 4], [20, 35], [-26, 28]], [[22, -28], [30, -24], [25, -19], [32, -32], [20, -21]], [[-5, -3], [4, -5], [5, 4], [-3, 5], [0, -1]]];
    var out = e5pThree(f.cols, 104, [1, 1, 0], function(x, i, d){ var c = x + 56, y = 82, s = '';
      [44, 30, 16].forEach(function(r, k){ s += '<circle cx="' + c + '" cy="' + y + '" r="' + r + '" class="' + (k === 2 ? 'ddp-bone' : 'ddp-body') + '" style="stroke-width:1.6"/>'; });
      s += m('bull' + i, e5pDot(c, y, 3, 'e5p-deep'));
      return e5pIn(d, s) + e5pIn(d + 1, SH[i].map(function(p){ return dot(c + p[0], y + p[1], 4.6, i < 2 ? 'ddp-coral' : 'e5p-teal', 'shot' + i); }).join('')); });
    var y = out.h + 30, s = out.s + head(180, y, f.t2), low = 0;
    [f.a, f.b].forEach(function(p, g){ var x = g ? 184 : 4, t = y + 12, r, k, a = '', PICK = g ? [[], [0, 1, 2, 3, 4, 5], [], [0, 1, 2, 3, 4, 5]] : [[1, 4], [0, 3], [2, 5], [1, 3]];
      s += e5pIn(5, csvRect(x, t, 172, 144, 'e5p-bg', 14)) + csvText(x + 86, t + 20, p.t, {fs:15.5, a:'middle', c:'csv-th'});
      for (r = 0; r < 4; r++) { var on = PICK[r]; a += '<rect x="' + (x + 14) + '" y="' + (t + 29 + r * 28) + '" width="144" height="24" rx="8" class="' + (g && on.length ? 'e5p-ring' : 'e5p-white') + '"/>';
        for (k = 0; k < 6; k++) a += man(x + 31 + k * 22, t + 42 + r * 28, on.indexOf(k) < 0 ? 'e5p-muted' : 'e5p-teal', (on.indexOf(k) < 0 ? 'no' : 'pick') + g + r).replace('/>', on.indexOf(k) < 0 ? ' style="opacity:.45"/>' : '/>'); }
      var l = e5pFit(p.cap, 168, 15); s += e5pIn(6 + g, a) + csvText(x + 86, t + 163, l, {fs:15, a:'middle', lh:18}); low = Math.max(low, t + 163 + l.length * 18); });
    s += man(112, low + 4, 'e5p-teal', 'key') + csvText(123, low + 8, f.key[0], {fs:15, c:'csv-tm'}) + man(192, low + 4, 'e5p-muted', 'key').replace('/>', ' style="opacity:.45"/>') + csvText(203, low + 8, f.key[1], {fs:15, c:'csv-tm'});
    return foot({h:low + 12, s:s}, f.foot);
  };
  CSV_DRAW['dd-ebp-6'] = function(f){
    var C = 108, H = 43, T = 6, s = '', N = 6;
    function half(y){ return (y - T) * .372; }
    function W(x, y){ return e5pDot(x, y, 3.2, 'e5p-white'); }
    var out = e5pOne(T + N * H + 4, 0, '');
    f.lv.forEach(function(t, i){ var a = T + i * H + (i ? 2 : 0), b = T + (i + 1) * H, l = t.split('\n'), mid = (a + b) / 2, e = half(mid);
      s += e5pIn(i + 1, m('lv' + i, e5pShape('M' + r1(C - half(a)) + ' ' + a + ' H' + r1(C + half(a)) + ' L' + r1(C + half(b)) + ' ' + b + ' H' + r1(C - half(b)) + ' Z', i < 2 ? 'e5p-deep' : 'e5p-teal')));
      s += m('lab' + i, csvText(r1(C + half(b) + 8), mid + 5.5 - (l.length - 1) * 9 + (i ? 0 : 3), l, {fs:15, c:i ? 'csv-t' : 'csv-tb', lh:18}));
      var q = '';
      if (i === 0) q = W(C, a + 20) + W(C - 5, a + 32) + W(C + 5, a + 32);
      if (i === 1) q = e5pLine('M' + C + ' ' + (mid - 13) + ' V' + (mid - 4) + ' M' + C + ' ' + (mid - 4) + ' L' + (C - 10) + ' ' + (mid + 8) + ' M' + C + ' ' + (mid - 4) + ' L' + (C + 10) + ' ' + (mid + 8), 'e5p-wline', 2.4) + W(C - 10, mid + 12) + W(C + 10, mid + 12);
      if (i === 2) q = man(C - 18, mid + 1, 'e5p-white') + man(C - 5, mid + 1, 'e5p-white') + e5pLine('M' + (C + 5) + ' ' + (mid - 12) + ' V' + (mid + 12), 'e5p-wline', 2) + man(C + 16, mid + 1, 'e5p-white');
      if (i === 3) q = e5pArrow(C - 34, mid - 6, C + 34, mid - 6, 'e5p-white', 4) + e5pArrow(C + 34, mid + 8, C - 34, mid + 8, 'e5p-white', 4);
      if (i === 4) q = '<g transform="translate(' + (C - 20) + ' ' + mid + ') scale(.46)">' + E5P_PART.bubble('e5p-white') + '</g>' + csvRect(C + 8, mid, 6, 12, 'e5p-white', 1) + csvRect(C + 17, mid - 6, 6, 18, 'e5p-white', 1) + csvRect(C + 26, mid - 12, 6, 24, 'e5p-white', 1);
      if (i === 5) q = '<g transform="translate(' + C + ' ' + mid + ') scale(.5)">' + E5P_PART.person('e5p-white') + '</g>';
      s += e5pIn(i + 1, q); });
    s += e5pIn(8, arr('up', 20, 168, 68, 39, 'e5p-deep', 6)) + csvText(12, 27, f.up, {fs:15, c:'csv-th'});
    var y = out.h + 26; s += head(180, y, f.t2);
    var K = [[122, y + 62], [238, y + 62], [180, y + 122]], R = 52, RX = 78;
    s += K.map(function(k, i){ return e5pIn(6 + i, '<ellipse data-m="c' + i + '" cx="' + k[0] + '" cy="' + k[1] + '" rx="' + RX + '" ry="' + R + '" class="ddp-mint" style="fill-opacity:.55;stroke-width:2.4"/>'); }).join('');
    s += e5pLab(88, y + 46, f.c[0]) + e5pLab(272, y + 54, f.c[1]) + e5pLab(180, y + 140, f.c[2]);
    s += e5pIn(9, m('ebp', csvRect(158, y + 76, 44, 25, 'e5p-deep', 12)) + csvText(180, y + 94, f.ebp, {fs:15, a:'middle', c:'csv-tw'}));
    return foot({h:y + 172, s:out.s + s}, f.foot);
  };
  CSV_DRAW['dd-ebp-7'] = function(f){
    var X0 = 256, s = '', y = 0;
    function px(v){ return X0 + 120 * Math.log(v) / Math.LN2 * .7; }
    [f.a, f.b].forEach(function(p, g){
      var t = y + 28, h = g ? 150 : 162;
      s += head(180, y + 18, p.t) + e5pIn(g * 3, csvRect(4, t, 352, h, 'e5p-bg', 16) + csvRect(166, t + 8, 182, g ? 134 : 124, 'e5p-white', 8));
      s += e5pIn(g * 3, '<path data-m="line' + g + '" d="M' + X0 + ' ' + (t + 8) + ' V' + (t + (g ? 120 : 137)) + '" class="e5p-line" style="stroke-width:2.4"/>');
      if (!g) p.ticks.forEach(function(k, i){ var x = px([.5, 1, 2][i]); s += (i === 1 ? '' : '<path data-m="tick' + i + '" d="M' + r1(x) + ' ' + (t + 127) + ' V' + (t + 137) + '" class="e5p-mline" style="stroke-width:2"/>') + csvText(r1(x), t + 153, k, {fs:15, a:'middle', c:i === 1 ? 'csv-tb' : 'csv-tm'}); });
      else s += csvText(X0, t + 137, p.ticks[0], {fs:15, a:'middle', c:'csv-tb'});
      p.rows.forEach(function(r, i){ var c = t + 36 + i * 60, lo, mid, hi, cl = i ? 'ddp-cline' : 'e5p-tline', q = i ? 5 : g ? 4.5 : 6;
        if (g) { lo = i ? X0 - 52 : X0 + 5; mid = i ? X0 + 15 : X0 + 15; hi = i ? X0 + 82 : X0 + 25; } else { lo = px(r.lo); mid = px(r.mid); hi = px(r.hi); }
        s += csvText(12, c - 12, r.t, {fs:15, c:'csv-tb'}) + csvText(12, c + 6, r.ci, {fs:15}) + csvText(12, c + 24, r.v, {fs:15, c:i ? 'ddp-ct' : 'csv-th'});
        s += e5pIn(g * 3 + i + 1, '<path data-m="ci' + g + i + '" d="M' + r1(lo) + ' ' + c + ' H' + r1(hi) + '" class="' + cl + '" style="stroke-width:3.4;stroke-linecap:butt"/>' + e5pLine('M' + r1(lo) + ' ' + (c - 8) + ' V' + (c + 8) + ' M' + r1(hi) + ' ' + (c - 8) + ' V' + (c + 8), cl, 2.6) + m('est' + g + i, csvRect(r1(mid - q), c - q, q * 2, q * 2, i ? 'ddp-coral' : 'e5p-teal', 1))); });
      y = t + h + 8;
    });
    return foot({h:y - 8, s:s}, f.foot);
  };
  CSV_DRAW['dd-ebp-8'] = function(f){
    var FALL = [[1, 1], [3, 2], [2, 4]], out = e5pTwo(f, 200, [1, 0], function(x, g, d){ var b, r, c, a = '', w = '';
      for (b = 0; b < 4; b++) { var bx = x + (b % 2 ? 89 : 5), by = b > 1 ? 133 : 34; w += m('block' + g, csvRect(bx, by, 78, 94, 'e5p-white', 8));
        for (r = 0; r < 5; r++) for (c = 0; c < 5; c++) { var k = -1; FALL.forEach(function(q, n){ if (q[0] === r && q[1] === c) k = n; }); var sp = g && k === 2;
          a += man(bx + 9 + c * 15, by + 12.5 + r * 17.7, k < 0 ? 'e5p-teal' : sp ? 'ddp-body' : 'ddp-coral', (k < 0 ? 'ok' : sp ? 'spared' : 'fall') + g); } }
      return e5pIn(d, w) + e5pIn(d + 1, a); });
    var s = out.s, y = 250;
    [[52, 'ddp-coral'], [122, 'ddp-body'], [248, 'e5p-teal']].forEach(function(q, i){ s += man(q[0], y - 4, q[1], 'key') + csvText(q[0] + 11, y, f.key[i], {fs:15, c:'csv-tm'}); });
    y += 12; f.rows.forEach(function(r, i){ s += e5pIn(5 + i, csvRect(4, y, 352, 27, i === 2 ? 'ddp-mint' : 'e5p-bg', 8)) + csvText(14, y + 19, r[0], {fs:15}) + csvText(346, y + 19, r[1], {fs:15, a:'end', c:'csv-tb'}); y += 31; });
    y += 22; s += head(180, y, f.t2) + e5pIn(8, csvRect(4, y + 9, 352, 76, 'e5p-bg', 14));
    for (var k = 0; k < 40; k++) s += man(24 + (k % 20) * 16.4, y + 26 + (k > 19 ? 20 : 0), k < 36 ? 'e5p-teal' : 'ddp-coral', k < 36 ? 'found' : 'missed');
    s += csvText(18, y + 75, f.s[0], {fs:15, c:'csv-th'}) + csvText(180, y + 75, f.eq, {fs:15, a:'middle', c:'csv-tb'}) + csvText(344, y + 75, f.s[1], {fs:15, a:'end', c:'ddp-ct'});
    return foot({h:y + 85, s:s}, f.foot);
  };
  CSV_DRAW['dd-ebp-9'] = function(f){
    var s = '', y, k, SD = 46, C = 180, B = 124;
    function bell(x){ return 70 * Math.exp(-Math.pow((x - C) / SD, 2) / 2); }
    function area(a, b){ var p = 'M' + a + ' ' + B, x; for (x = a; x <= b; x += 2) p += ' L' + x + ' ' + r1(B - bell(x)); return p + ' L' + b + ' ' + B + ' Z'; }
    function curve(name, d, base){ return e5pLine('M14 ' + base + ' H346', 'e5p-mline', 1.6) + '<path data-m="' + name + '" d="' + d + '" class="e5p-line" style="stroke-width:3"/>'; }
    s += csvText(12, 20, f.t[0], {fs:16, c:'csv-th'}) + e5pIn(0, csvRect(4, 28, 352, 156, 'e5p-bg', 16));
    s += e5pIn(1, m('sd2', e5pShape(area(C - 2 * SD, C + 2 * SD), 'ddp-bone')) + m('sd1', e5pShape(area(C - SD, C + SD), 'e5p-teal')));
    for (k = 30, y = ''; k <= 330; k += 2) y += (y ? ' L' : 'M') + k + ' ' + r1(B - bell(k)); s += e5pIn(1, curve('bell', y, B));
    s += e5pIn(2, '<path data-m="same" d="M' + C + ' ' + B + ' V34" class="ddp-cline" style="stroke-width:2.6"/>') + csvText(C + 8, 45, f.same, {fs:15, c:'csv-tb'});
    f.b.forEach(function(t, i){ var w = SD * (i + 1), yy = B + 8 + i * 27; s += e5pIn(3, '<path data-m="br' + i + '" d="M' + (C - w) + ' ' + (yy - 4) + ' V' + (yy + 4) + ' M' + (C - w) + ' ' + yy + ' H' + (C + w) + ' M' + (C + w) + ' ' + (yy - 4) + ' V' + (yy + 4) + '" class="e5p-lead"/>'); });
    s += csvText(C, B + 24, f.b[0], {fs:15, a:'middle'}) + csvText(C, B + 52, f.b[1], {fs:15, a:'middle'});
    function skew(top, left, name, t){
      var U = 88, S = .62, base = top + 116, P = [], i, sum = 0, sx = 0, run = 0, med = 0, mo = 0, hi = 0;
      for (i = 0; i <= 312; i += 2) { var v = i / U, h = v ? Math.exp(-Math.pow(Math.log(v), 2) / (2 * S * S)) / v : 0; P.push([i, h]); sum += h; sx += h * i; if (h > hi) { hi = h; mo = i; } }
      for (i = 0; i < P.length && !med; i++) { run += P[i][1]; if (run >= sum / 2) med = P[i][0]; }
      function X(v){ return r1(left ? 338 - v : 22 + v); } function Y(v){ return r1(base - 60 * P[Math.round(v / 2)][1] / hi); }
      var o = csvText(12, top + 16, t, {fs:16, c:'csv-th'}) + e5pIn(4, csvRect(4, top + 24, 352, 100, 'e5p-bg', 16)), me = sx / sum;
      o += e5pIn(5, curve(name, P.map(function(p, n){ return (n ? 'L' : 'M') + X(p[0]) + ' ' + Y(p[0]); }).join(' '), base));
      [[mo, top + 31, 'mode', 'e5p-tline'], [med, top + 31, 'med', 'e5p-tline'], [me, top + 49, 'mean', 'ddp-cline']].forEach(function(q, n){ o += e5pIn(6, '<path data-m="' + name + '-' + q[2] + '" d="M' + X(q[0]) + ' ' + base + ' V' + q[1] + '" class="' + q[3] + '" style="stroke-width:2.6"/>');
        var side = n ? 1 : -1, end = (side > 0) === !left; o += csvText(X(q[0]) + (end ? 7 : -7), q[1] + 11, f[q[2]], {fs:15, a:end ? 'start' : 'end', c:n === 2 ? 'ddp-ct' : 'csv-th'}); });
      o += csvText(left ? 88 : 272, base - 30, f.tail, {fs:15, a:'middle', c:'csv-tm'}) + arr(name + '-tail', left ? 112 : 248, base - 20, left ? 62 : 298, base - 20, 'e5p-muted', 3.5);
      return o;
    }
    s += skew(190, 0, 'right', f.t[1]) + skew(320, 1, 'left', f.t[2]);
    return foot({h:444, s:s}, f.foot);
  };
  CSV_DRAW['dd-comm-2'] = function(f){
    var s = '', X = [46, 156], W = 106, Y = [50, 145], H = [91, 98], N = [[36, 6], [4, 54]];
    function dots(x, y, n, per, c, name){ for (var a = '', k = 0; k < n; k++) a += dot(x + (k % per) * 10.7, y + Math.floor(k / per) * 10.7, 4.3, c, name); return a; }
    s += csvText(180, 17, f.ex, {fs:15, a:'middle', c:'csv-tm'}) + csvText(X[0] + W / 2, 42, f.cols[0], {fs:15.5, a:'middle', c:'csv-tb'}) + csvText(X[1] + W / 2, 42, f.cols[1], {fs:15.5, a:'middle', c:'csv-tb'});
    [0, 1].forEach(function(r){ s += e5pLab(24, Y[r] + H[r] / 2 - 4, f.rows[r]);
      [0, 1].forEach(function(c){ var ok = r === c, n = N[r][c]; s += e5pIn(r * 2 + c, m('cell' + r + c, csvRect(X[c], Y[r], W, H[r], ok ? 'ddp-mint' : 'ddp-coralbox', 8)) + dots(X[c] + 10.2, Y[r] + 30, n, 9, ok ? 'e5p-teal' : 'ddp-coral', 'd' + r + c)) + csvText(X[c] + W / 2, Y[r] + 18, f.cells[r * 2 + c], {fs:15, a:'middle', c:ok ? 'csv-th' : 'ddp-ct'}); });
      var v = r ? f.np : f.pp, yy = Y[r] + H[r] / 2 - 29; s += m('row' + r, e5pArrow(266, Y[r] + H[r] / 2, 281, Y[r] + H[r] / 2, 'e5p-deep', 5)) + e5pLab(321, yy, v[0], {c:'csv-th'}) + e5pLab(321, yy + 54, v[1]); });
    [f.se, f.sp].forEach(function(v, c){ var x = X[c] + W / 2; s += m('col' + c, e5pArrow(x, 246, x, 260, 'e5p-deep', 5)) + csvText(x, 277, v[0], {fs:15, a:'middle', c:'csv-th'}) + csvText(x, 296, v[1], {fs:15, a:'middle', c:'csv-tb'}); });
    var y = 331; s += head(180, y, f.t2) + e5pIn(6, csvRect(4, y + 10, 262, 84, 'e5p-bg', 14)) + e5pLab(38, y + 48, f.pos);
    s += e5pIn(7, csvRect(74, y + 17, 88, 70, 'ddp-mint', 8) + csvRect(170, y + 17, 88, 70, 'ddp-coralbox', 8)) + csvText(118, y + 36, f.tr, {fs:15, a:'middle', c:'csv-th'}) + csvText(214, y + 36, f.fa, {fs:15, a:'middle', c:'ddp-ct'});
    s += e5pIn(8, dots(96, y + 50, 9, 5, 'e5p-teal', 'rt') + dots(192, y + 50, 9, 5, 'ddp-coral', 'rf')) + e5pArrow(268, y + 52, 282, y + 52, 'ddp-coral', 5) + e5pLab(321, y + 24, f.r[0], {c:'csv-th'}) + e5pLab(321, y + 78, f.r[1], {c:'ddp-ct'});
    return foot({h:y + 98, s:s}, f.foot);
  };
  CSV_DRAW['dd-comm-6'] = function(f){
    var H = 50, G = 19, s = '', k;
    function Y(i){ return 4 + i * (H + G); }
    function tag(n, y, h, c, t, ink){ var x = 272; return m('tag' + n, e5pShape('M' + (x + 12) + ' ' + y + ' H' + (x + 72) + ' L' + (x + 84) + ' ' + (y + 12) + ' V' + (y + h - 6) + ' Q' + (x + 84) + ' ' + (y + h) + ' ' + (x + 78) + ' ' + (y + h) + ' H' + (x + 6) + ' Q' + x + ' ' + (y + h) + ' ' + x + ' ' + (y + h - 6) + ' V' + (y + 12) + ' Z', c)) + e5pShape('M' + (x + 12) + ' ' + y + ' H' + (x + 72) + ' L' + (x + 84) + ' ' + (y + 12) + ' V' + (y + h - 6) + ' Q' + (x + 84) + ' ' + (y + h) + ' ' + (x + 78) + ' ' + (y + h) + ' H' + (x + 6) + ' Q' + x + ' ' + (y + h) + ' ' + x + ' ' + (y + h - 6) + ' V' + (y + 12) + ' Z', 'e5p-tube') + e5pDot(x + 42, y + 8, 3.5, 'e5p-white') + csvText(x + 42, y + 27, t[0], {fs:16, a:'middle', c:ink}) + e5pLab(x + 42, y + 44, t[1], {c:ink}); }
    var ART = [
      function(){ return e5pDot(1, -15, 5.5, 'e5p-teal') + e5pLine('M1 -7 L0 5 M0 5 L8 18 M0 5 L-8 18 M1 -5 L10 2 M1 -5 L-8 1', 'e5p-tline', 4.5); },
      function(){ return '<g transform="scale(.66)">' + E5P_PART.lungs('e5p-muted') + '</g>' + e5pLine('M-13 -13 L13 13 M13 -13 L-13 13', 'ddp-cline', 4); },
      function(){ return '<g transform="translate(0 4) scale(.62)">' + E5P_PART.lungs('e5p-teal') + '</g>' + e5pArrow(13, -20, 13, -5, 'ddp-coral', 4); },
      function(){ return '<g transform="translate(-6 0) scale(.5)">' + E5P_PART.lungs('e5p-teal') + '</g>' + e5pLine('M11 -11 Q15 0 11 11 M15.5 -14 Q20.5 0 15.5 14', 'ddp-cline', 2.6); },
      function(){ return '<g transform="scale(.6)">' + E5P_PART.hand('e5p-teal') + csvRect(-5.5, -28, 5, 8, 'ddp-coral', 2) + csvRect(3.5, -26, 5, 8, 'ddp-coral', 2) + csvRect(-14.5, -19, 5, 7, 'ddp-coral', 2) + '</g>'; },
      function(){ return '<g transform="scale(.66)">' + E5P_PART.brain('e5p-teal') + '</g>'; },
      function(){ return '<g transform="scale(.62)">' + E5P_PART.check() + '</g>'; }];
    s += e5pIn(0, csvRect(4, Y(2) - 5, 262, 4 * H + 3 * G + 10, 'ddp-coralbg', 14));
    f.rows.forEach(function(t, i){ var y = Y(i), red = i > 1 && i < 6, l = t.split('\n');
      s += e5pIn(i, m('row' + i, csvRect(8, y, 226, H, red || i === 1 ? 'e5p-white' : 'e5p-bg', 12)) + at(34, y + H / 2, ART[i](), i)) + csvText(60, y + (l.length > 1 ? 21 : 30), l, {fs:15, c:'csv-tb', lh:18});
      s += e5pIn(i, arr('yes' + i, 236, y + H / 2 + 5, 269, y + H / 2 + 5, i < 6 && i ? 'ddp-coral' : 'e5p-deep', 6)) + (i < 6 ? csvText(250, y + H / 2 - 4, f.yes, {fs:15, a:'middle', c:'csv-tm'}) + e5pIn(i, arr('no' + i, 34, y + H + 1, 34, y + H + G - 1, 'e5p-deep', 6)) + csvText(46, y + H + 15, f.no, {fs:15, c:'csv-tm'}) : ''); });
    s += e5pIn(1, csvRect(8, Y(1), 226, H, 'e5p-tube', 12));
    s += e5pIn(1, tag(0, Y(0), H, 'e5p-teal', f.tags[0], 'csv-tw')) + e5pIn(2, tag(1, Y(1), H, 'e5p-dark', f.tags[1], 'e5p-onblood')) + e5pIn(4, tag(2, Y(2), 4 * H + 3 * G, 'e5p-redtag', f.tags[2], 'e5p-onblood')) + e5pIn(7, tag(3, Y(6), H, 'e5p-gold', f.tags[3], 'ddp-on'));
    for (k = 0; k < 3; k++) s += csvText(314, Y(3 + k) + H / 2 + (k ? 10 : 14), f.tags[2][2 + k], {fs:k === 2 ? 19 : 26, a:'middle', c:'e5p-onblood'});
    return foot({h:Y(6) + H, s:s}, f.foot);
  };
  CSV_DRAW['dd-lead-9'] = function(f){
    var out = e5pOne(232, 0, ''), s = out.s, y = 42;
    s += e5pIn(1, e5pLine('M16 ' + y + ' H344', 'e5p-mline', 1.6) + '<g data-m="event">' + e5pPart('warn', 180, y - 6, .62) + '</g>') + e5pLab(180, 72, f.ev, {c:'ddp-ct'});
    s += csvText(74, 26, f.a[0], {fs:15.5, a:'middle', c:'csv-th'}) + csvText(286, 26, f.b[0], {fs:15.5, a:'middle', c:'csv-th'}) + e5pLab(74, 67, f.a[1]) + e5pLab(286, 67, f.b[1]);
    s += e5pIn(2, arr('fmea', 24, y, 148, y, 'e5p-teal', 8) + arr('rca', 336, y, 212, y, 'e5p-deep', 8));
    var S = 164; s += e5pIn(3, m('spine', e5pLine('M40 ' + S + ' H258', 'e5p-line', 4)) + e5pShape('M40 ' + S + ' L16 ' + (S - 20) + ' V' + (S + 20) + ' Z', 'e5p-teal') + m('head', e5pShape('M256 ' + (S - 38) + ' C306 ' + (S - 38) + ' 340 ' + (S - 18) + ' 350 ' + S + ' C340 ' + (S + 18) + ' 306 ' + (S + 38) + ' 256 ' + (S + 38) + ' Z', 'ddp-coralsoft'))) + e5pLab(297, S - 3, f.head, {c:'ddp-on'});
    f.bones.forEach(function(t, i){ var x = i % 2 ? 222 : 122, up = i < 2 ? -1 : 1; s += e5pIn(4 + i, '<path data-m="bone" d="M' + (x - 34) + ' ' + (S + up * 38) + ' L' + x + ' ' + S + '" class="e5p-tline" style="stroke-width:3.4"/>') + csvText(x - 44, S + (up < 0 ? -44 : 54), t, {fs:15, a:'middle', c:'csv-tb'}); });
    y = out.h + 24; s += head(180, y, f.t2) + e5pIn(6, csvRect(4, y + 10, 352, 158, 'e5p-bg', 18));
    var C = 180, D = y + 89, R = 48, Q = [-135, -45, 45, 135], TX = [[62, y + 42], [298, y + 42], [298, y + 118], [62, y + 118]];
    function pt(a, r){ a *= Math.PI / 180; return [r1(C + r * Math.cos(a)), r1(D + r * Math.sin(a))]; }
    f.steps.forEach(function(p, i){ var a = pt(Q[i] + 26, R), b = pt(Q[i] + 52, R), t = Q[i] + 64, e = pt(t, R), h1 = pt(t - 15, R - 9), h2 = pt(t - 15, R + 9), c = pt(Q[i], R);
      s += e5pIn(7 + i, '<path data-m="arc' + i + '" d="M' + a + ' A' + R + ' ' + R + ' 0 0 1 ' + b + '" class="e5p-line" style="stroke-width:6;stroke-linecap:butt"/>' + m('tip' + i, e5pShape('M' + e + ' L' + h1 + ' L' + h2 + ' Z', 'e5p-deep')) + m('st' + i, badge(c[0], c[1], p[0], 16))) + csvText(TX[i][0], TX[i][1], p[1], {fs:16, a:'middle', c:'csv-th'}) + e5pLab(TX[i][0], TX[i][1] + 19, p[2], {c:'csv-t'}); });
    return foot({h:y + 168, s:s}, f.foot);
  };
  CSV_DRAW['dd-prof-8'] = function(f){
    var out = e5pOne(292, 0, ''), s = out.s, X = [40, 320];
    f.who.forEach(function(t, i){ s += e5pIn(0, m('who' + i, e5pPart(i ? 'nurse' : 'person', X[i], 44, .9, {c:i ? 'e5p-teal' : 'e5p-deep'})) + e5pLine('M' + X[i] + ' 76 V284', i ? 'e5p-tline' : 'e5p-line', 3)) + csvText(i ? 284 : 76, 50, t, {fs:16, a:i ? 'end' : 'start', c:'csv-th'}); });
    f.msg.forEach(function(p, i){ var y = 82 + i * 51, h = 45, L = i % 2, a = L ? 314 : 46, b = L ? 46 : 314, k = L ? 1 : -1, done = i === 3;
      s += e5pIn(1 + i * 2, m('msg' + i, e5pShape('M' + a + ' ' + y + ' H' + (b + k * 20) + ' L' + b + ' ' + (y + h / 2) + ' L' + (b + k * 20) + ' ' + (y + h) + ' H' + a + ' Z', done ? 'e5p-deep' : L ? 'ddp-mint' : 'ddp-body'))) + csvText(180, y + 18, p[0], {fs:15, a:'middle', c:done ? 'csv-tw' : 'csv-th'}) + csvText(180, y + 37, p[1], {fs:15, a:'middle', c:done ? 'csv-tw' : 'csv-t'}) + badge(a + (L ? -18 : 18), y + h / 2, f.n[i], 10); });
    var y = out.h + 24, B = y + 146, T = [50, 78, 106]; s += head(180, y, f.t2, 'ddp-ct');
    f.st.forEach(function(t, i){ var x = 4 + i * 117.5, top = B - T[i], l = t.split('\n'); s += e5pIn(8 + i, m('step' + i, csvRect(x, top, 117, T[i], i < 2 ? 'ddp-mint' : 'e5p-teal', 8))) + e5pLab(x + 58, top + (i === 1 ? 44 : i ? 41 : 21), t, {c:i < 2 ? 'csv-tb' : 'csv-tw'}); });
    s += e5pIn(8, e5pPart('nurse', 62, B - 76, .72)) + e5pIn(9, e5pPart('nurse', 180, B - 104, .72)) + e5pIn(10, arr('climb1', 92, B - 72, 120, B - 92, 'ddp-coral', 6) + arr('climb2', 210, B - 100, 238, B - 120, 'ddp-coral', 6));
    return foot({h:B, s:s}, f.foot);
  };
  CSV_DRAW['dd-gero-4'] = function(f){
    var s = '', W = 77, G = 14;
    function legs(){ return [-1, 1].map(function(k){ return '<g transform="scale(' + k + ' 1)">' + e5pShape('M5 -30 C4 -14 6 -4 7 4 C2 10 2 20 5 24 C4 30 8 32 14 32 C22 32 27 30 25 26 C27 18 27 10 22 4 C25 -8 24 -20 23 -30 Z', 'ddp-body') + e5pShape('M7 0 C6 8 1 12 3 20 C1 29 5 33 14 33 C25 33 30 30 27 24 C30 14 24 8 23 0 C18 3 12 3 7 0 Z', 'ddp-coralsoft') + e5pLine('M8 26 V30 M13 27 V31 M18 27 V31 M23 26 V30', 'ddp-cline', 1.4) + '</g>'; }).join(''); }
    f.ch.forEach(function(t, i){ var x = 4 + i * (W + G), c = x + W / 2, hot = i % 2;
      s += e5pIn(i * 2, m('link' + i, csvRect(x, 4, W, 84, hot ? 'ddp-coralbox' : 'ddp-mint', 12)) + (i === 1 ? at(c, 45, legs(), i * 2) : i === 3 ? e5pPart('stand', c, 52, .95, {c:'e5p-deep', rot:14}) + e5pLine('M' + (c - 12) + ' 20 C' + (c - 6) + ' 9 ' + (c + 26) + ' 9 ' + (c + 27) + ' 21 C' + (c + 27) + ' 28 ' + (c + 20) + ' 30 ' + (c + 16) + ' 29', 'ddp-cline', 2.6) : e5pPart('bottle', c, 46, .98, {c:i ? 'e5p-deep' : 'e5p-teal'})));
      s += e5pLab(c, 106, t, {c:hot ? 'ddp-ct' : 'csv-th'}) + (i < 3 ? e5pIn(i * 2 + 1, arr('to' + i, x + W + 1, 46, x + W + G - 1, 46, 'e5p-deep', 5)) : ''); });
    var l = e5pFit(f.ask, 320, 15, true), q = 148; s += e5pIn(7, arr('ask', 133, q, 133, 128, 'e5p-teal', 8) + csvRect(4, q, 352, l.length * 18 + 14, 'e5p-teal', 10)) + csvText(180, q + 20, l, {fs:15, a:'middle', c:'csv-tw', lh:18});
    var y = q + l.length * 18 + 38; s += head(180, y, f.t2, 'ddp-ct') + e5pIn(8, csvRect(4, y + 10, 352, 196, 'e5p-bg', 18));
    var T = y + 64; f.d.forEach(function(t, i){ s += e5pIn(11 - i, m('load', csvRect(12, T + i * 38, 132, 35, 'ddp-coralbox', 8))) + csvText(78, T + 23 + i * 38, t, {fs:15, a:'middle', c:'csv-tb'}); });
    s += csvText(78, T - 13, f.load, {fs:15.5, a:'middle', c:'ddp-ct'}) + e5pIn(12, arr('toBody', 147, T + 56, 163, T + 56, 'ddp-coral', 7));
    var C = 208, Z = y + 16, b = '';
    b += ddpPart('body', e5pShape('M196 ' + (Z + 50) + ' V' + (Z + 62) + ' C192 ' + (Z + 70) + ' 168 ' + (Z + 68) + ' 167 ' + (Z + 88) + ' L166 ' + (Z + 186) + ' H250 L249 ' + (Z + 88) + ' C248 ' + (Z + 68) + ' 224 ' + (Z + 70) + ' 220 ' + (Z + 62) + ' V' + (Z + 50) + ' Z', 'ddp-body') + '<ellipse cx="208" cy="' + (Z + 31) + '" rx="22" ry="27" class="ddp-body"/>');
    b += ddpPart('brain', e5pShape('M190 ' + (Z + 23) + ' C188 ' + (Z + 2) + ' 228 ' + (Z + 2) + ' 226 ' + (Z + 23) + ' C218 ' + (Z + 27) + ' 198 ' + (Z + 27) + ' 190 ' + (Z + 23) + ' Z', 'ddp-coralsoft')) + e5pLine('M208 ' + (Z + 9) + ' V' + (Z + 24) + ' M197 ' + (Z + 17) + ' Q202 ' + (Z + 13) + ' 204 ' + (Z + 19) + ' M219 ' + (Z + 17) + ' Q214 ' + (Z + 13) + ' 212 ' + (Z + 19), 'ddp-cline', 1.5);
    b += ddpPart('eyes', e5pDot(200, Z + 34, 3.2, 'ddp-coral') + e5pDot(216, Z + 34, 3.2, 'ddp-coral')) + ddpPart('mouth', '<ellipse cx="208" cy="' + (Z + 47) + '" rx="7" ry="3" class="ddp-coral"/>');
    b += ddpPart('bowel', e5pLine('M186 ' + (Z + 152) + ' V' + (Z + 122) + ' C194 ' + (Z + 126) + ' 222 ' + (Z + 126) + ' 230 ' + (Z + 120) + ' V' + (Z + 148) + ' C230 ' + (Z + 158) + ' 216 ' + (Z + 152) + ' 210 ' + (Z + 158), 'ddp-cline', 9)) + ddpPart('bladder', e5pShape('M194 ' + (Z + 170) + ' C194 ' + (Z + 161) + ' 222 ' + (Z + 161) + ' 222 ' + (Z + 170) + ' C222 ' + (Z + 178) + ' 214 ' + (Z + 183) + ' 208 ' + (Z + 184) + ' C202 ' + (Z + 183) + ' 194 ' + (Z + 178) + ' 194 ' + (Z + 170) + ' Z', 'e5p-gold'));
    s += e5pIn(9, b);
    [[f.br, 15, 16, 222, 'brain'], [f.ey, 39, 34, 217, 'eyes'], [f.mo, 63, 48, 213, 'mouth'], [f.bo, 131, 131, 231, 'bowel'], [f.bl, 162, 172, 218, 'bladder']].forEach(function(p, i){ s += e5pIn(12 + i, ddpPoint(256, Z + p[1] + 5, p[0], 253, Z + p[1], p[3], Z + p[2], p[4], {a:'start', c:'ddp-ct'})); });
    return foot({h:y + 206, s:s}, f.foot);
  };
})();

"use strict";
(function(){
  var at = ddpAt, foot = ddpFoot, lead = ddpLead, badge = ddpBadge, part = ddpPart;
  function n1(v){ return Math.round(v * 10) / 10; }
  function T(x, y, t, c, a){ return e5pLab(x, y, t, {c:c || 'csv-t', a:a || 'start'}); }
  function mark(k, v, s){ return '<g data-' + k + '="' + v + '">' + s + '</g>'; }
  function limb(d, w, c){ return e5pLine(d, 'e5p-sline ' + (c || 'e5p-teals'), w || 7); }
  CSV_DRAW['dd-mental-4'] = function(f){
    var L = function(v){ return n1(346 - 130 * v); }, s = '', i, d = '';
    function wave(x, y, n, w, a){ var p = 'M' + x + ' ' + y; for (var k = 0; k < n; k++) p += ' q' + w / 4 + ' ' + -a * 2 + ' ' + w / 2 + ' 0 q' + w / 4 + ' ' + a * 2 + ' ' + w / 2 + ' 0'; return p; }
    s += e5pIn(1, csvRect(84, 12, 272, L(1.5) - 12, 'ddp-coralbox', 10) + csvRect(84, L(1.2), 272, L(.6) - L(1.2), 'ddp-mint', 10));
    s += e5pIn(0, mark('zone', 'toxic', csvRect(46, 12, 24, L(1.5) - 12, 'ddp-coral', 0)) + mark('zone', 'gap', csvRect(46, L(1.5), 24, L(1.2) - L(1.5), 'ddp-coralsoft', 0)) + mark('zone', 'usual', csvRect(46, L(1.2), 24, L(.6) - L(1.2), 'e5p-teal', 0)) + e5pShape('M46 ' + L(.6) + ' H70 V346 C70 362 46 362 46 346 Z', 'ddp-mint') + e5pLine('M46 12 V346 C46 362 70 362 70 346 V12 M41 12 H75', 'e5p-line', 3));
    for (i = 0; i <= 25; i++) d += 'M' + (i % 5 ? 42 : 39) + ' ' + L(i / 10) + ' H46 ';
    s += e5pLine(d, 'e5p-line', 1.4);
    f.ticks.forEach(function(t){ s += '<g data-tick="' + t + '">' + e5pLine('M37 ' + L(+t) + ' H46', 'e5p-line', 2.4) + '</g>' + T(34, L(+t) + 5.5, t, 'csv-tb', 'end'); });
    s += T(4, 376, f.unit, 'csv-tm');
    s += T(94, 32, f.tox, 'ddp-ct') + mark('tremor', 'coarse', e5pLine(wave(272, 132, 5, 15, 9), 'ddp-cline', 2.6)) + T(94, 54, f.severe) + T(94, 119, f.early);
    s += T(94, (L(1.5) + L(1.2)) / 2 + 5, f.gap, 'csv-tb') + e5pArrow(80, L(1.2) - 1, 80, L(1.5) + 1, 'ddp-coral', 5);
    s += T(94, L(1.2) + 19, f.ok, 'csv-th') + mark('tremor', 'fine', e5pLine(wave(252, L(1.2) + 14, 12, 8, 2.5), 'e5p-tline', 2.2)) + T(94, L(1.2) + 41, f.exp);
    s += T(94, L(.6) + 20, f.low, 'csv-tm');
    s += e5pIn(5, csvRect(84, 300, 272, 72, 'ddp-coralbox', 10) + e5pArrow(104, 362, 104, 310, 'ddp-coral', 10)) + T(124, 321, f.up, 'ddp-ct') + T(124, 342, f.ups);
    return foot({h:380, s:s}, f.foot);
  };
  CSV_DRAW['dd-mental-7'] = function(f){
    var X = 76, W = 55, s = '', y = 30;
    var FIG = [
      function(){ return e5pShape('M-25 29 C-24 15 -12 12 -5 11 L-3 2 H8 L8 11 C14 12 24 16 25 29 Z', 'e5p-deep') + '<g transform="translate(7 -9) rotate(38)">' + e5pDot(0, 0, 16, 'e5p-teal') + e5pDot(-6, -3, 4.6, 'e5p-white') + e5pDot(6, -3, 4.6, 'e5p-white') + e5pDot(-6, -5.8, 2, 'e5p-deep') + e5pDot(6, -5.8, 2, 'e5p-deep') + e5pLine('M-5 8 Q0 5 5 8', 'e5p-wline', 2.4) + '</g>' + e5pLine('M-22 -12 C-22 -24 -12 -30 -2 -29 M-8 -33 L-1 -29 L-7 -23', 'ddp-cline', 2.6); },
      function(){ return e5pDot(1, -21, 7.5, 'e5p-teal') + limb('M0 -11 L-1 5 M-1 5 L9 14 L11 25 M-1 5 L-8 15 L-16 22') + limb('M0 -8 L9 -2 L16 -6 M0 -8 L-8 -1 L-12 6', 5) + e5pLine('M-27 -6 H-18 M-23 -10 L-27 -6 L-23 -2 M27 6 H18 M23 2 L27 6 L23 10', 'ddp-cline', 2.6); },
      function(){ return e5pDot(12, -17, 7.5, 'e5p-teal') + limb('M6 -9 C-3 -6 -7 0 -8 7 M-8 7 L-1 16 L-5 26 M-8 7 L-6 17 L-14 25') + e5pLine('M3 -5 L2 5 L12 4', 'e5p-sline e5p-teals', 5) + e5pLine('M-7 28 H0 M-18 28 H-12', 'e5p-line', 3) + e5pLine('M18 -2 q3 2 0 4 q-3 2 0 4 M24 -3 q3 2 0 5 q-3 2 0 5', 'ddp-cline', 2.2); },
      function(){ return e5pDot(0, -2, 22, 'e5p-teal') + e5pDot(-8, -9, 2.6, 'e5p-white') + e5pDot(8, -9, 2.6, 'e5p-white') + '<ellipse cx="0" cy="6" rx="9" ry="5.5" class="e5p-white"/>' + e5pShape('M-5.5 6 H5.5 V14 C5.5 21 -5.5 21 -5.5 14 Z', 'ddp-coral') + e5pLine('M-13 1 C-16 5 -16 9 -13 13 M13 1 C16 5 16 9 13 13', 'e5p-wline', 2.2); }
    ];
    f.cols.forEach(function(c, i){ s += '<g data-col="' + i + '">' + T(X + W * (i + .5), 19, c, 'csv-tb', 'middle') + '</g>'; });
    f.rows.forEach(function(r, i){ var hot = i === 3, k, g = '';
      s += e5pIn(i, csvRect(4, y, 352, 74, 'e5p-bg', 12)) + at(38, y + 38, FIG[i](), i + 1, ' scale(.95)');
      s += csvRect(X, y + 9, W * 5, 14, 'e5p-white', 4) + e5pIn(i + 1, '<g data-bar="' + i + '">' + csvRect(X + W * r.from, y + 9, W * (r.to - r.from + 1), 14, hot ? 'ddp-coral' : 'e5p-teal', 4) + '</g>');
      for (k = 1; k < 5; k++) g += 'M' + (X + W * k) + ' ' + (y + 9) + ' V' + (y + 23);
      s += e5pLine(g, 'e5p-mline', .9) + T(X, y + 44, r.t, hot ? 'ddp-ct' : 'csv-th') + T(X, y + 63, r.cap); y += 80; });
    s += T(180, y + 14, f.note, 'csv-tm', 'middle'); y += 26;
    s += e5pIn(6, csvRect(4, y, 352, 76, 'ddp-coralbox', 12) + e5pPart('thermo', 36, y + 38, .95, {c:'ddp-coral'})) + T(66, y + 23, f.nms, 'ddp-ct') + T(66, y + 44, f.nmst);
    return foot({h:y + 76, s:s}, f.foot);
  };
  CSV_DRAW['dd-mental-9'] = function(f){
    var k = e5pTwo({a:f.a, b:f.b}, 122, [0, 1], function(x, i, d){
      var g = csvRect(-66, -3, 132, 6, 'e5p-deep', 3) + mark('load', 'brake', csvRect(-66, -19, 60, 16, 'e5p-teal', 3)) + mark('load', 'acc', csvRect(6, -45, 60, 42, 'ddp-coral', 3));
      if (!i) g += mark('load', 'alcohol', csvRect(-66, -45, 60, 26, 'ddp-mint', 3)) + T(-36, -27, f.alc, 'csv-tb', 'middle');
      return e5pIn(d, e5pShape('M' + (x + 86) + ' 92 L' + (x + 99) + ' 126 H' + (x + 73) + ' Z', 'e5p-deep')) + '<g data-beam="' + i + '">' + at(x + 86, 90, g, d + 1, i ? ' rotate(13)' : '') + '</g>' + T(x + 40, 144, f.brake, 'csv-th', 'middle') + T(x + 124, 144, f.acc, 'ddp-ct', 'middle');
    });
    var X = function(h){ return n1(16 + 3.4 * h); }, y = k.h + 10, top = y, s = '', R = '';
    f.rows.forEach(function(r, i){ var t = top + 42 + i * 42, g = '';
      f.ticks.forEach(function(h){ if (h && h < 96) g += 'M' + X(h) + ' ' + (t + 7) + ' V' + (t + 20); });
      R += T(16, t, r.t, i === 3 ? 'ddp-ct' : 'csv-tb') + T(X(96), t, r.w, i === 3 ? 'ddp-ct' : 'csv-tb', 'end') + csvRect(X(0), t + 7, X(96) - X(0), 13, 'e5p-white', 3) + e5pIn(i + 5, '<g data-bar="' + i + '">' + csvRect(X(r.from), t + 7, n1(X(r.to) - X(r.from)), 13, i === 3 ? 'ddp-coral' : 'e5p-teal', 3) + '</g>') + e5pLine(g, 'e5p-mline', .9); });
    y = top + 42 + 4 * 42 - 16;
    s += csvRect(4, top, 352, y + 26 - top, 'e5p-bg', 14) + T(180, top + 20, f.axis, 'csv-th', 'middle') + R + e5pLine('M' + X(0) + ' ' + y + ' H' + X(96), 'e5p-line', 1.8);
    f.ticks.forEach(function(h){ s += '<g data-tick="' + h + '">' + e5pLine('M' + X(h) + ' ' + (y - 4) + ' V' + (y + 3), 'e5p-line', 1.8) + '</g>' + T(X(h), y + 19, String(h), 'csv-t', 'middle'); });
    return foot({h:y + 28, s:k.s + s}, f.foot);
  };
  CSV_DRAW['dd-nclex-3'] = function(f){
    var s = '', P = 82, H = 70, G = 17, end = P + 4 * H + 3 * G, IC = ['lens', 'bed', 'phone', 'clock'];
    s += e5pIn(1, e5pLine('M100 29 H80 V60 M244 29 H263 V60', 'e5p-line', 5) + '<g data-go="yes">' + e5pArrow(80, 52, 80, P - 2, 'ddp-coral', 8) + '</g><g data-go="no">' + e5pArrow(263, 52, 263, P - 2, 'e5p-deep', 8) + '</g>');
    s += e5pIn(0, csvRect(98, 4, 148, 50, 'ddp-body', 14)) + T(172, 24, f.q, 'csv-tb', 'middle') + T(54, 46, f.yes, 'ddp-ct', 'middle') + T(290, 46, f.no, 'csv-th', 'middle');
    s += e5pIn(2, '<g data-box="yes">' + csvRect(4, P, 154, end - P, 'ddp-coralbox', 14) + '</g>') + csvText(81, P + 25, f.act, {fs:16.5, a:'middle', c:'ddp-ct'});
    ['heart', 'lungs', 'drop'].forEach(function(p, i){ var t = P + 66 + i * 58; s += e5pPart(p, 23, t, .54, {c:'ddp-coral', d:3 + i}) + T(43, t - 4, f.danger[i], 'csv-t'); });
    s += e5pIn(6, csvRect(12, P + 212, 138, 48, 'ddp-coralhead', 10)) + T(81, P + 232, f.help, 'csv-tw', 'middle') + T(81, P + 283, f.stay, 'csv-tb', 'middle');
    f.steps.forEach(function(r, i){ var t = P + i * (H + G);
      s += e5pIn(i + 3, '<g data-box="' + (i + 1) + '">' + csvRect(170, t, 186, H, 'ddp-mint', 12) + '</g>' + e5pPart(IC[i], 334, t + 19, .44)) + T(180, t + 21, r[0], 'csv-th') + T(180, t + 41, r[1]);
      if (i < 3) s += e5pIn(i + 4, '<g data-go="' + (i + 1) + '">' + e5pArrow(263, t + H + 1, 263, t + H + G - 1, 'e5p-deep', 7) + '</g>'); });
    return foot({h:end, s:s}, f.foot);
  };
  CSV_DRAW['dd-nclex-4'] = function(f){
    var AY = 10, s = '', E = [[AY, 60], [64, 104], [108, 148], [152, 192], [196, 236], [240, 290]], C = ['ddp-bone', 'ddp-bone', 'ddp-bone', 'e5p-teal', 'e5p-teal', 'e5p-deep'];
    function hw(y){ return n1(172 * (y - AY) / 280); }
    E.forEach(function(e, i){ var a = hw(e[0]), b = hw(e[1]); s += e5pIn(5 - i, '<g data-level="' + i + '">' + part('level' + i, e5pShape('M' + (180 - a) + ' ' + e[0] + ' H' + (180 + a) + ' L' + (180 + b) + ' ' + e[1] + ' H' + (180 - b) + ' Z', C[i])) + '</g>'); });
    s += ddpPoint(68, 34, f.top, 134, 30, 176, 44, 'level0', {});
    f.levels.forEach(function(t, i){ var e = E[i + 1]; s += T(180, (e[0] + e[1]) / 2 + (i ? 6 : 11), t, i > 1 ? 'csv-tw' : 'csv-tb', 'middle'); });
    [[74, 0], [172, 1], [281, 2]].forEach(function(q){ s += csvText(q[0], 271, f.abc[q[1]], {fs:16, a:'middle', c:'csv-tw'}); });
    s += e5pIn(6, e5pArrow(108, 265.5, 129, 265.5, 'e5p-white', 5) + e5pArrow(212, 265.5, 233, 265.5, 'e5p-white', 5));
    s += e5pIn(6, '<g data-go="up">' + e5pArrow(336, 216, 274, 115, 'e5p-deep', 9) + '</g>') + T(304, 70, f.dir, 'csv-tb', 'middle');
    s += csvText(180, 317, f.ex, {fs:16, a:'middle', c:'ddp-ct'});
    [f.a, f.b].forEach(function(p, i){ var x = i ? 184 : 4; s += e5pIn(7, csvRect(x, 327, 172, 89, 'ddp-coralbox', 12)) + T(x + 86, 348, p.t, 'csv-tb', 'middle') + csvText(x + 86, 368, e5pFit(p.cap, 156, 15), {fs:15, a:'middle', lh:18}); });
    return foot({h:416, s:s}, f.foot);
  };
  CSV_DRAW['dd-nclex-6'] = function(f){
    var H = 62, s = '', Y = function(i){ return 30 + i * (H + 5); };
    var D = [[-16, -14], [2, -17], [17, -10], [-19, 3], [-3, -2], [13, 5], [-12, 17], [4, 15], [19, 18]], HOT = [1, 3, 5, 7];
    function dots(o){ return D.map(function(q, i){ return HOT.indexOf(i) < 0 ? o === 1 ? '' : e5pDot(q[0], q[1], 3.6, 'e5p-muted') : e5pDot(q[0], q[1], 5, 'ddp-coral'); }).join(''); }
    var ART = [
      function(){ return dots() + HOT.map(function(i){ return '<circle cx="' + D[i][0] + '" cy="' + D[i][1] + '" r="8.5" class="e5p-line" style="stroke-width:1.8"/>'; }).join(''); },
      function(){ return e5pLine('M2 -17 L-19 3 L4 15 L13 5 Z M-19 3 L13 5', 'ddp-cline', 2.4) + dots(1); },
      function(){ return csvRect(-9, -20, 18, 40, 'ddp-coral', 3) + csvRect(-28, -2, 17, 22, 'e5p-teal', 3) + csvRect(11, 7, 17, 13, 'e5p-teal', 3) + e5pLine('M-28 23 H28', 'e5p-line', 3); },
      function(){ return csvRect(-19, -22, 38, 45, 'ddp-body', 4) + e5pLine('M-13 -11 L-10 -8 L-5 -14 M-13 2 L-10 5 L-5 -1 M-13 15 L-10 18 L-5 12', 'e5p-tline', 2.6) + e5pLine('M1 -11 H13 M1 2 H13 M1 15 H13', 'e5p-mline', 2.6); },
      function(){ return '<circle r="21" class="ddp-body"/>' + e5pDot(0, 0, 12, 'ddp-mint') + e5pDot(0, 0, 4.5, 'e5p-deep') + e5pArrow(-27, -22, -1, -1, 'e5p-teal', 6); },
      function(){ return '<g transform="scale(.85)">' + E5P_PART.check('e5p-teal') + '</g>'; }];
    s += csvText(354, 18, f.np, {fs:15, a:'end', c:'csv-tm'});
    f.steps.forEach(function(r, i){ var y = Y(i), two = r[1].indexOf('\n') > 0;
      s += e5pIn(i, '<g data-step="' + (i + 1) + '">' + csvRect(30, y, 209, H, 'e5p-bg', 12) + '</g>') + at(60, y + H / 2, ART[i](), i + 1, i === 2 ? ' scale(.82)' : '') + T(91, y + (two ? 20 : 27), r[0], 'csv-th') + T(91, y + (two ? 38 : 46), r[1]);
      if (i < 5) s += lead('M60 ' + (y + H) + ' V' + (y + H + 5)); });
    [[0, 0], [1, 2], [3, 3], [4, 4], [5, 5]].forEach(function(q, i){ var a = Y(q[0]), b = Y(q[1]) + H; s += e5pIn(i + 2, '<g data-proc="' + i + '">' + csvRect(243, a, 113, b - a, 'ddp-mint', 10) + '</g>') + T(299.5, (a + b) / 2 + 5, f.proc[i], 'csv-t', 'middle'); });
    s += e5pIn(7, e5pLine('M28 ' + (Y(5) + H / 2) + ' H9 V' + (Y(2) + H / 2) + ' H16', 'ddp-cline', 5) + '<g data-go="back">' + e5pArrow(9, Y(2) + H / 2, 29, Y(2) + H / 2, 'ddp-coral', 5) + '</g>');
    return foot({h:Y(5) + H, s:s}, f.foot);
  };
  CSV_DRAW['dd-nclex-7'] = function(f){
    var X = function(h){ return 150 + h * 30; }, s = '', H = 70, TOP = 52, bot = TOP + 4 * H;
    s += T(4, 18, f.ex, 'csv-tb') + e5pIn(0, csvRect(X(2) - 25, 28, 110, bot - 26, 'ddp-footbg', 10) + csvRect(X(6) - 25, 28, 50, bot - 26, 'ddp-coralbg', 10)) + T(X(3), 45, f.act, 'csv-th', 'middle') + T(X(6), 45, f.late, 'ddp-ct', 'middle');
    f.rows.forEach(function(r, i){ var t = TOP + i * H + 22, b = t + 34, a = +r.ax[0], z = +r.ax[1], Y = function(v){ return n1(b - (v - a) / (z - a) * (b - t)); }, p = '', g = '', up = i < 2;
      s += T(4, t + 8 - (r.t.indexOf('\n') > 0 ? 0 : -9), r.t, 'csv-tb');
      r.ax.forEach(function(v){ g += '<g data-ax="' + i + '" data-v="' + v + '">' + e5pLine('M128 ' + Y(+v) + ' H136', 'e5p-mline', 1.6) + '</g>' + T(124, Y(+v) + 5, String(v), 'csv-tm', 'end'); });
      s += g + e5pLine('M132 ' + t + ' V' + b, 'e5p-mline', 1.6) + (r.trig ? '<g data-trig="' + i + '"><path d="M138 ' + Y(r.trig) + ' H352" class="ddp-cline" style="stroke-width:1.8;stroke-dasharray:5 5"/></g>' : '');
      r.v.forEach(function(v, j){ p += (j ? ' L' : 'M') + X(f.hours[j]) + ' ' + Y(+v); });
      s += e5pIn(i + 1, e5pLine(p, 'e5p-line', 3)) + r.v.map(function(v, j){ var q = j === 3, below = up && (j < 2 || i === 1 && j === 2); return e5pIn(i + 1, '<g data-pt="' + i + '" data-h="' + f.hours[j] + '" data-v="' + v + '">' + e5pDot(X(f.hours[j]), Y(+v), 5, q ? 'ddp-coral' : 'e5p-teal') + '</g>') + T(X(f.hours[j]), Y(+v) + (below ? 19 : -9), String(v), q ? 'ddp-ct' : 'csv-tb', 'middle'); }).join('');
      if (i < 3) s += e5pLine('M4 ' + (b + 7) + ' H118', 'e5p-mline', .5); });
    s += T(124, bot + 19, f.x, 'csv-tm', 'end') + f.hours.map(function(h){ return T(X(h), bot + 19, String(h), 'csv-t', 'middle'); }).join('');
    s += '<path d="M62 ' + (bot + 40) + ' H94" class="ddp-cline" style="stroke-width:1.8;stroke-dasharray:5 5"/>' + T(102, bot + 45, f.key);
    return foot({h:bot + 52, s:s}, f.foot);
  };
  CSV_DRAW['dd-nclex-8'] = function(f){
    var s = '', k;
    s += e5pIn(0, csvRect(30, 4, 300, 64, 'ddp-body', 12)) + T(180, 23, f.cues, 'csv-th', 'middle') + T(180, 42, f.cue, 'csv-t', 'middle');
    s += e5pIn(1, '<g data-go="cues">' + e5pArrow(180, 70, 180, 96, 'e5p-deep', 8) + '</g>');
    [0, 1].forEach(function(i){ var m = i ? 'translate(360 0) scale(-1 1)' : '', nm = i ? 'mon' : 'act', words = i ? f.mon : f.act;
      s += e5pIn(3 + i, '<g data-wing="' + nm + '" transform="' + (m || 'translate(0 0)') + '">' + e5pShape('M12 124 L122 150 V182 H4 V134 C4 127 6 123 12 124 Z', 'ddp-mint') + e5pShape('M4 188 H122 V220 L12 246 C6 247 4 243 4 236 Z', 'ddp-mint') + '</g>');
      s += T(i ? 300 : 60, 158, words[0], 'csv-t', 'middle') + T(i ? 300 : 60, 207, words[1], 'csv-t', 'middle') + badge(i ? 250 : 20, 110, f.n[i + 1]) + T(i ? 266 : 36, 115, i ? f.lc : f.la, 'csv-th'); });
    s += e5pIn(2, '<g data-knot="1">' + csvRect(126, 126, 108, 118, 'e5p-teal', 16) + '</g>') + T(180, 172, f.knot, 'csv-tw', 'middle') + badge(126 + 12, 110, f.n[0]) + T(154, 115, f.lb, 'csv-th');
    s += e5pIn(3, '<g data-go="left">' + e5pArrow(132, 260, 78, 260, 'e5p-deep', 7) + '</g><g data-go="right">' + e5pArrow(228, 260, 282, 260, 'e5p-deep', 7) + '</g>');
    k = e5pTwo({a:f.a, b:f.b}, 84, [0, 0], function(x, i, d){ var r = '', j;
      if (!i) { r += csvRect(x + 20, 40, 132, 64, 'ddp-body', 6) + csvRect(x + 22, 62, 128, 20, 'ddp-mint', 0) + e5pLine('M' + (x + 20) + ' 61.5 H' + (x + 152) + ' M' + (x + 20) + ' 82.5 H' + (x + 152) + ' M' + (x + 86) + ' 40 V104', 'e5p-mline', 1);
        [0, 1, 0].forEach(function(on, j){ r += e5pLine('M' + (x + 30) + ' ' + (51 + j * 21) + ' h44', 'e5p-mline', 4) + [0, 1].map(function(c){ var X = x + 104 + c * 28, Y = 51 + j * 21; return '<circle cx="' + X + '" cy="' + Y + '" r="6.5" class="ddp-body" style="stroke-width:1.8"/>' + (c === on ? mark('pick', j, e5pDot(X, Y, 4, 'e5p-teal')) : ''); }).join(''); }); }
      else { r += csvRect(x + 20, 38, 132, 68, 'ddp-body', 6) + [[32, 52, 0], [90, 50, 1], [32, 40, 1], [78, 62, 0], [32, 64, 0], [102, 38, 0], [32, 84, 0]].map(function(q, j){ var Y = 52 + [0, 0, 1, 1, 2, 2, 3][j] * 14; return (q[2] ? csvRect(x + q[0] - 4, Y - 6, q[1] + 8, 12, 'ddp-coralsoft', 3) : '') + e5pLine('M' + (x + q[0]) + ' ' + Y + ' h' + q[1], q[2] ? 'e5p-line' : 'e5p-mline', 3.4); }).join(''); }
      return e5pIn(d + 1, r); });
    s += '<g transform="translate(0 276)">' + k.s + '</g>';
    return foot({h:k.h + 276, s:s}, f.foot);
  };
  CSV_DRAW['dd-nclex-10'] = function(f){
    var s = '', y = 0, r = Math.PI / 180;
    function frame(y0){ return e5pLine('M14 ' + y0 + ' V' + (y0 + 12) + ' M146 ' + y0 + ' V' + (y0 + 12), 'e5p-line', 4) + e5pDot(14, y0 + 14, 4, 'e5p-deep') + e5pDot(146, y0 + 14, 4, 'e5p-deep') + e5pLine('M10 ' + (y0 + 3) + ' H150', 'e5p-line', 4); }
    function bed(back, legs){ var PX = 74, PY = 64, c = Math.cos(back * r), n = Math.sin(back * r), lc = Math.cos(legs * r), ln = Math.sin(legs * r);
      function b(u, v){ return n1(PX - u * c + v * n) + ' ' + n1(PY - u * n - v * c); } function l(u, v){ return n1(PX + u * lc - v * ln) + ' ' + n1(PY - u * ln - v * lc); }
      var h = b(51, 13).split(' ');
      return frame(72) + e5pLine('M' + PX + ' ' + PY + ' H150', 'e5p-mline', 7) + '<g data-hob="' + back + '">' + e5pLine('M' + PX + ' ' + PY + ' L' + b(62, 0), 'e5p-mline', 7) + '</g>' + (legs ? e5pShape('M92 60 L146 60 V' + n1(PY - 64 * ln) + ' Z', 'ddp-bone') : '') +
        '<g data-legs="' + legs + '">' + limb('M' + l(2, 10) + ' L' + l(70, 10), 11) + '</g>' + limb('M' + l(69, 12) + ' L' + l(69, 19), 8) + limb('M' + b(-2, 11) + ' L' + b(34, 11), 15) + e5pDot(h[0], h[1], 10, 'e5p-teal') + limb('M' + b(30, 20) + ' L' + b(8, 21), 5, 'e5p-softs'); }
    function side(k){ return '<g transform="scale(' + k + ' 1)">' + e5pLine('M-66 15 H66', 'e5p-mline', 7) + limb('M-16 2 L-38 -4 L-62 6', 11) + limb('M-16 6 L-36 8 L-60 8', 10) + csvRect(-20, -17, 56, 28, 'e5p-teal', 12) + e5pDot(50, -2, 12.5, 'e5p-teal') + '</g>' + e5pDot(k * 51, -7, 1.9, 'e5p-white') + e5pDot(k * 51, 3, 1.9, 'e5p-white') + e5pLine('M' + k * 44 + ' -5 V1', 'e5p-wline', 1.8); }
    var ART = [
      function(){ var a = 30 * r, x = n1(74 - 62 * Math.cos(a)), t = n1(64 - 62 * Math.sin(a)); return bed(0, 0) + '<g data-limit="30"><path d="M74 64 L' + x + ' ' + t + '" class="e5p-ring"/></g>' + e5pLine('M14 50 A62 62 0 0 1 ' + n1(x + 1) + ' ' + n1(t + 3), 'e5p-line', 0.01) + part('groin', e5pDot(80, 52, 4.5, 'ddp-coral')) + T(38, 26, f.deg, 'csv-tb', 'middle'); },
      function(){ return bed(30, 0) + e5pLine('M43 64 A31 31 0 0 1 ' + n1(74 - 31 * Math.cos(30 * r)) + ' ' + n1(64 - 31 * Math.sin(30 * r)), 'ddp-cline', 2.4) + T(22, 64, f.deg, 'csv-tb', 'middle') + '<g transform="translate(122 26)">' + e5pDot(0, 0, 14, 'e5p-teal') + e5pDot(-5, -3, 2, 'e5p-white') + e5pDot(5, -3, 2, 'e5p-white') + e5pLine('M-4 6 H4', 'e5p-wline', 2) + e5pLine('M0 -20 V20', 'e5p-ring') + '</g>'; },
      function(){ return e5pLine('M14 58 H72', 'e5p-mline', 9) + e5pLine('M20 62 V86 M66 62 V86', 'e5p-line', 4) + e5pLine('M92 44 H144 M134 46 V86 M116 86 H146', 'e5p-line', 5) + csvRect(96, 33, 40, 9, 'ddp-bone', 4) + '<g data-torso="1">' + limb('M54 46 L79 16', 16) + '</g>' + limb('M54 48 H80 L81 78 L90 79', 10) + limb('M78 22 L94 30 L118 29', 6.5) + e5pDot(96, 12, 10, 'e5p-teal') + part('fluid', e5pLine('M60 39 L65.5 32.5', 'ddp-cline', 11)) + ddpPoint(28, 26, f.fluid, 46, 24, 61, 35, 'fluid', {c:'ddp-ct'}); },
      function(){ return '<g data-tilt="1" transform="translate(82 48) rotate(13)">' + side(1) + '<g data-heart="1">' + e5pDot(17, -3, 10, 'e5p-white') + e5pLine('M7 -3 H27', 'e5p-tline', 2) + part('air', e5pDot(17, -8, 3.6, 'ddp-coral')) + '</g></g>' + e5pLine('M24 50 V84 M140 76 V84 M14 86 H150', 'e5p-line', 4) + ddpPoint(112, 14, f.air, 110, 20, 101.5, 43, 'air', {c:'ddp-ct'}); },
      function(){ return '<g transform="translate(82 48)">' + side(-1) + part('liver', e5pShape('M-28 9 C-29 -2 -14 -6 -6 -2 C0 2 -2 9 -6 11 H-26 Z', 'e5p-white')) + part('site', e5pDot(-17, 8.5, 4, 'ddp-coral')) + '</g>' + frame(70) + ddpPoint(108, 20, f.site, 93, 24, 66, 55, 'site', {c:'ddp-ct'}); },
      function(){ return bed(0, 28); }];
    for (var row = 0; row < 3; row++) { var low = 0;
      [0, 1].forEach(function(j){ var i = row * 2 + j, x = j ? 184 : 4, c = f.cells[i], l = e5pFit(c[1], 170, 15);
        s += csvText(x + 86, y + 17, c[0], {fs:16, a:'middle', c:'csv-th'}) + e5pIn(i, csvRect(x, y + 24, 172, 97, 'e5p-bg', 14)) + '<g data-pos="' + i + '">' + at(x + 6, y + 27, ART[i](), i + 1) + '</g>' + csvText(x + 86, y + 138, l, {fs:15, a:'middle', lh:18});
        low = Math.max(low, y + 138 + l.length * 18); });
      y = low - 3; }
    return foot({h:y - 12, s:s}, f.foot);
  };
  CSV_DRAW['dd-gero-5'] = function(f){
    function sq(x, y){ return '<rect x="' + (x - 4) + '" y="' + (y - 4) + '" width="8" height="8" rx="1.5" class="ddp-needle" data-drug="fat"/>'; }
    function dot(x, y){ return '<circle cx="' + x + '" cy="' + y + '" r="4" class="ddp-needle" data-drug="water"/>'; }
    var k = e5pTwo({a:f.a, b:f.b}, 172, [0, 1], function(x, i, d){
      var X = x + 22, W = 84, T0 = 72, fat = i ? 46 : 22, oth = 18, bot = 188, fy = T0 + oth, wy = fy + fat, s = '', p;
      s += limb('M' + (x + 14) + ' 84 V140 M' + (x + 114) + ' 84 V140', 11, 'e5p-softs') + e5pDot(x + 64, 53, 15, 'ddp-body');
      s += csvRect(X, T0, W, 40, 'ddp-body', 14) + part('fat', csvRect(X, fy, W, fat, 'e5p-gold', 0)) + part('water', e5pShape('M' + X + ' ' + wy + ' H' + (X + W) + ' V' + (bot - 12) + ' Q' + (X + W) + ' ' + bot + ' ' + (X + W - 12) + ' ' + bot + ' H' + (X + 12) + ' Q' + X + ' ' + bot + ' ' + X + ' ' + (bot - 12) + ' Z', 'ddp-fluid'));
      s += '<rect x="' + X + '" y="' + T0 + '" width="' + W + '" height="' + (bot - T0) + '" rx="14" class="e5p-line" style="stroke-width:2.6"/>';
      p = i ? [[16, 12], [42, 12], [68, 12], [16, 33], [42, 33], [68, 33]] : [[20, 11], [62, 11]];
      s += p.map(function(q){ return sq(X + q[0], fy + q[1]); }).join('');
      var dh = bot - wy, q; for (q = 0; q < 6; q++) s += dot(X + 16 + (q % 3) * 26, n1(wy + dh * (q < 3 ? .3 : .7)));
      return e5pIn(d + 1, '<g data-body="' + i + '">' + s + '</g>') + e5pIn(d + 2, ddpPoint(x + 147, fy + 2, f.fat, x + 132, fy + 1, X + W - 5, fy + 11, 'fat') + ddpPoint(x + 146, 166, f.water, x + 124, 160, X + W - 6, 156, 'water'));
    });
    var y = k.h + 20, s = k.s;
    s += T(180, y, f.note, 'csv-tm', 'middle'); y += 12;
    [f.k1, f.k2].forEach(function(q, i){ s += csvRect(4, y, 34, 36, i ? 'ddp-fluid' : 'e5p-gold', 8) + (i ? '<circle cx="21" cy="' + (y + 18) + '" r="5" class="ddp-needle"/>' : '<rect x="16" y="' + (y + 13) + '" width="10" height="10" rx="2" class="ddp-needle"/>') + T(48, y + 15, q[0], 'csv-tb') + T(48, y + 33, q[1]); y += 44; });
    var o = e5pThree(f.organs, 66, [0, 0, 0], function(x, i, d){ return i === 1 ? e5pPart('kidney', x + 38, 63, .72, {d:d, flip:true}) + e5pPart('kidney', x + 74, 63, .72, {d:d}) : e5pPart(i ? 'brain' : 'liver', x + 56, i ? 64 : 62, .9, {d:d}); });
    s += '<g transform="translate(0 ' + (y + 4) + ')">' + o.s + '</g>';
    return foot({h:y + 4 + o.h, s:s}, f.foot);
  };
  CSV_DRAW['dd-gero-8'] = function(f){
    var s = '', H = 102, C = ['M16 34 H40 C46 34 46 70 53 70 C60 70 60 44 68 44 C76 44 76 73 85 73 C94 73 93 48 102 48 C111 48 110 70 120 70 C128 70 130 52 142 54', 'M16 34 C60 40 110 58 142 72', 'M16 34 C30 36 38 66 54 67 C90 69 120 66 142 67', 'M16 34 C50 39 74 46 90 51 C96 53 96 74 103 74 C110 74 110 62 117 62 C125 62 126 76 142 74'];
    f.rows.forEach(function(r, i){ var y = 4 + i * (H + 6), hot = i === 0 || i === 3;
      s += e5pIn(i * 2, csvRect(4, y, 352, H, hot ? 'ddp-coralbg' : 'e5p-bg', 14)) + T(14, y + 20, i === 2 ? f.mood : f.think, 'csv-tb');
      s += at(0, y, csvRect(14, 26, 134, 54, 'e5p-white', 4) + '<path d="M14 34 H148" class="e5p-ring"/>' + '<g data-curve="' + i + '">' + e5pLine(C[i], hot ? 'ddp-cline' : 'e5p-tline', 3.4) + '</g>' + e5pLine('M14 26 V80 H148', 'e5p-line', 2.2), i * 2 + 1);
      if (r.x) s += T(81, y + 96, r.x, 'csv-t', 'middle');
      s += csvText(166, y + 23, r.t, {fs:16, c:hot ? 'ddp-ct' : 'csv-th'}) + T(166, y + 45, r.cap); });
    return foot({h:4 + 4 * (H + 6) - 6, s:s}, f.foot);
  };
  CSV_DRAW['dd-pharm-9'] = function(f){
    function dot(x, y, w){ return '<circle cx="' + x + '" cy="' + y + '" r="4" class="e5p-oxy" data-ser="' + w + '"/>'; }
    var k = e5pTwo({a:f.a, b:f.b}, 222, [0, 0], function(x, i, d){
      var s = '', g = i ? [[46, 134], [62, 145], [70, 131], [88, 146], [96, 131], [56, 158], [88, 160], [102, 152]] : [[58, 136], [80, 148], [98, 134]];
      s += part('send' + i, e5pShape('M66 12 H98 V30 C98 54 106 58 128 64 C154 70 158 86 156 102 C155 116 146 119 136 119 H28 C14 119 8 112 8 100 C8 82 16 70 36 64 C58 58 66 54 66 30 Z', 'ddp-body'));
      s += [[38, 88], [66, 78], [84, 99]].map(function(q){ return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="12.5" class="ddp-mint"/>' + dot(q[0] - 4, q[1] - 4, 'in') + dot(q[0] + 5, q[1] - 2, 'in') + dot(q[0] - 1, q[1] + 6, 'in'); }).join('');
      s += e5pShape('M47 119 C41 104 69 104 63 119 Z', 'ddp-mint') + dot(55, 114, 'out') + '<g data-go="release' + i + '">' + e5pArrow(40, 109, 40, 131, 'e5p-deep', 5) + '</g>';
      s += part('recv' + i, e5pShape('M8 180 C8 174 14 172 20 172 H150 C158 172 162 176 162 184 V220 C162 228 158 230 150 230 H20 C12 230 8 228 8 220 Z', 'ddp-body'));
      s += [34, 70, 106, 140].map(function(q, j){ var c = '<g transform="translate(' + q + ' 172)">' + part('rec' + i, e5pShape('M-9 -8 L-4 -2 H4 L9 -8 L9 3 C9 9 -9 9 -9 3 Z', 'e5p-deep')) + '</g>'; return c + (i || j === 1 ? dot(q, 164, 'bound') : ''); }).join('');
      s += g.map(function(q){ return dot(q[0], q[1], 'gap'); }).join('');
      s += part('pump' + i, e5pShape('M117 106 H124 V126 H117 Z M138 106 H145 V126 H138 Z', 'e5p-teal'));
      if (i) s += part('drug', csvRect(109, 127, 44, 21, 'e5p-deep', 6)) + T(131, 143, f.drug, 'csv-tw', 'middle');
      else s += '<g data-go="reuptake">' + e5pArrow(131, 146, 131, 92, 'e5p-deep', 6) + '</g>' + dot(131, 153, 'gap');
      var r = at(x + 2, 20, s, d + 1);
      r += T(x + 88, 229, f.recv, 'csv-tb', 'middle') + T(x + 20, 169, f.gap, 'csv-tm', 'middle');
      r += ddpPoint(x + 30, 50, f.send, x + 52, 66, x + 76, 84, 'send' + i, {}) + ddpPoint(x + 138, 46, f.pump, x + 145, 69, x + 143.5, 130, 'pump' + i, {});
      return r; });
    var y = k.h + 16, s = k.s, m = e5pFit(f.mix, 326, 15), g = e5pFit(f.signs, 326, 15), h = 30 + (m.length + g.length) * 18 + 36;
    s += e5pIn(6, csvRect(4, y, 352, h, 'ddp-coralbox', 12)) + csvText(180, y + 22, f.bad, {fs:16, a:'middle', c:'ddp-ct'}) + T(180, y + 43, m.join('\n'), 'csv-tb', 'middle') + T(180, y + 45 + m.length * 18, g.join('\n'), 'csv-t', 'middle') + T(180, y + 48 + (m.length + g.length) * 18, f.do, 'ddp-ct', 'middle');
    return foot({h:y + h, s:s}, f.foot);
  };
  CSV_DRAW['dd-pharm-10'] = function(f){
    function air(nm, R, m, l, tight, sw){ return '<g data-air="' + nm + '">' + part('muscle-' + nm, '<circle r="' + R + '" class="' + (tight ? 'ddp-coral' : 'e5p-teal') + '" data-ring="muscle"/>') + part('lining-' + nm, '<circle r="' + (R - m) + '" class="' + (sw ? 'ddp-coralsoft' : 'ddp-bone') + '" data-ring="lining"/>') + '<circle r="' + (R - m - l) + '" class="e5p-white" data-ring="air"/></g>'; }
    var s = e5pIn(0, csvRect(4, 4, 352, 112, 'ddp-coralbg', 16)) + at(62, 60, air('asthma', 46, 12, 18, 1, 1), 1), k, y;
    s += csvText(140, 27, f.as, {fs:17, c:'ddp-ct'}) + '<path d="M134 48 L98 41" class="e5p-lead" data-to="muscle-asthma"/>' + T(140, 53, f.muscle, 'csv-tb') + '<path d="M134 73 L88 66" class="e5p-lead" data-to="lining-asthma"/>' + T(140, 78, f.lining, 'csv-tb') + T(140, 103, f.open);
    k = e5pTwo({a:f.a, b:f.b}, 128, [0, 0], function(x, i, d){ return at(x + 86, 94, i ? air('steroid', 46, 12, 6, 1, 0) : air('rescue', 58, 8, 18, 0, 1), d + 1) + (i ? '' : e5pIn(d + 2, [45, 135, 225, 315].map(function(a){ var c = Math.cos(a * Math.PI / 180), n = Math.sin(a * Math.PI / 180); return e5pArrow(n1(x + 86 + 61 * c), n1(94 + 61 * n), n1(x + 86 + 78 * c), n1(94 + 78 * n), 'e5p-deep', 6); }).join(''))); });
    s += '<g transform="translate(0 122)">' + k.s + '</g>'; y = 122 + k.h + 22;
    s += csvText(180, y, f.both, {fs:16, a:'middle', c:'csv-th'}); y += 10;
    f.order.forEach(function(t, i){ var x = 4 + i * 125; s += e5pIn(5 + i, '<g data-tile="' + i + '">' + csvRect(x, y, 102, 84, 'ddp-mint', 12) + '</g>' + e5pPart(i === 1 ? 'clock' : 'inhaler', x + 51, y + 23, .6)) + T(x + 51, y + 57, t, 'csv-tb', 'middle'); if (i < 2) s += e5pIn(6 + i, '<g data-go="' + i + '">' + e5pArrow(x + 104, y + 42, x + 123, y + 42, 'e5p-deep', 7) + '</g>'); });
    return foot({h:y + 84, s:s}, f.foot);
  };
})();
