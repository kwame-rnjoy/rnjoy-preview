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
(function(){
  function at(x, y, s, d, tf){ return e5pIn(d, s, 'translate(' + x + ' ' + y + ')' + (tf || '')); }
  function foot(out, t){ var l = e5pFit(t, 326, 15), y = out.h + 8; return {h:y + l.length * 19 + 20, s:out.s + e5pIn(9, csvRect(4, y, 352, l.length * 19 + 16, 'ddp-footbg', 12) + csvText(180, y + 23, l, {fs:15, a:'middle', c:'csv-tb', lh:19}))}; }
  function lead(d){ return e5pLine(d, 'e5p-lead'); }
  function badge(x, y, t, r){ return e5pDot(x, y, r || 11, 'ddp-badge') + csvText(x, y + 5.4, t, {fs:15, a:'middle', c:'csv-tw'}); }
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
    var X = 10, N = 17, s = '', y = 0, k, GR;
    function grid(){ var a = '', b = ''; for (k = 0; k <= 85; k++) if (k % 5) a += 'M' + k * 4 + ' 0V60'; for (k = 0; k <= 15; k++) if (k % 5) a += 'M0 ' + k * 4 + 'H340'; for (k = 0; k <= N; k++) b += 'M' + k * 20 + ' 0V60'; for (k = 0; k <= 3; k++) b += 'M0 ' + k * 20 + 'H340'; return csvRect(0, 0, 340, 60, 'e5p-white', 0) + e5pLine(a, 'ddp-grid', .5) + '<path d="' + b + '" class="ddp-grid big" data-box="20"/>'; }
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
    function strip(i, top){ return '<svg x="' + X + '" y="' + top + '" width="340" height="60" viewBox="0 0 340 60" class="ddp-strip" data-strip="' + i + '">' + grid() + '<path d="' + trace(i, [30, 40, 30, 42][i]) + '" class="ddp-trace" style="stroke-width:2.2"' + (f.rows[i].rate ? ' data-rate="' + f.rows[i].rate + '"' : '') + '/></svg>'; }
    function count(i, top, from, to, t){ return e5pLine('M' + (X + from) + ' ' + (top - 1) + ' V' + (top - 8) + ' H' + (X + to) + ' V' + (top - 1), 'e5p-lead') + csvText(X + to + 7, top - 5, t, {fs:15, c:'csv-tb'}); }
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
