"use strict";
(function(){
  var at = ddpAt, foot = ddpFoot, part = ddpPart, pt = ddpPoint, A = e5pArrow;
  function T(x, y, t, c, a, lh){ return csvText(x, y, String(t).split('\n'), {fs:15, a:a || 'middle', c:c || 'csv-t', lh:lh || 18}); }
  function n1(v){ return Math.round(v * 10) / 10; }
  /* a line through f(x), x from x0 to x1 */
  function curve(x0, x1, step, f){ var d = '', x; for (x = x0; x <= x1 + .001; x += step) d += (d ? ' L' : 'M') + n1(x) + ' ' + n1(f(x)); return d; }
  /* the small uneven beat-to-beat changes of a fetal heart rate, from -1 to 1 */
  function wob(x){ return .45 * Math.sin(1.9 * x) + .33 * Math.sin(.83 * x + 1) + .22 * Math.sin(3.1 * x + 2); }
  /* a smooth hill: 1 at 0, 0 at the edges */
  function hill(t, half){ return Math.abs(t) >= half ? 0 : Math.pow(Math.cos(Math.PI * t / half / 2), 2); }
  /* one grid line. kind: data-bpm, data-min or data-sec, read by tests/dive-measure/06.js */
  function gl(d, kind, v, big){ return '<path d="' + d + '" class="ddp-grid' + (big ? ' big' : '') + '" data-' + kind + '="' + v + '"/>'; }
  function trace(name, d, c, w){ return '<path d="' + d + '" class="' + (c || 'ddp-trace') + '" style="stroke-width:' + (w || 2) + '" data-tr="' + name + '"/>'; }
  /* fetal heart rate paper. o: {x, y, w, lo, hi, k: units for 1 beat, m: units for 1 minute, big: thick line every n minutes, lab: 3 rates from the top} */
  function paper(o){
    var s = csvRect(o.x, o.y, o.w, (o.hi - o.lo) * o.k + (o.more || 0), 'e5p-white', 0), b, i, H = o.y + (o.hi - o.lo) * o.k;
    for (b = o.lo; b <= o.hi; b += 10) s += gl('M' + o.x + ' ' + n1(o.y + (o.hi - b) * o.k) + ' H' + (o.x + o.w), 'bpm', b, o.lab.indexOf('' + b) !== -1);
    for (i = 0; i * o.m <= o.w + .01; i++) s += gl('M' + n1(o.x + i * o.m) + ' ' + o.y + ' V' + (H + (o.more || 0)), 'min', i, i % o.big === 0);
    return s + o.lab.map(function(l){ return T(o.x - 5, o.y + (o.hi - l) * o.k + 5, l, 'csv-tm', 'end'); }).join('');
  }
  function limb(d, w){ return e5pLine(d, 'e5p-wline', w + 4) + e5pLine(d, 'e5p-sline e5p-teals', w); }
  /* the baby of dd-ob-2: head down, back on the right */
  function baby(){ return e5pShape('M2 18 C24 16 36 -4 32 -24 C28 -44 6 -50 -6 -38 C-14 -28 -10 -12 -12 0 C-12 10 -8 16 2 18 Z', 'e5p-teal') + limb('M8 -34 C-4 -32 -16 -24 -22 -12 L-16 -38 L-23 -42', 9) + e5pDot(-4, 31, 19, 'e5p-white') + part('head', e5pDot(-4, 31, 17, 'e5p-teal')) + e5pShape('M-20 32 C-24 36 -23 39 -19 39 Z', 'e5p-teal') + limb('M8 6 L-10 2 L-20 14', 7); }
  var DROP = 'M0 -6 C4 0 5 2 5 5 C5 8 3 10 0 10 C-3 10 -5 8 -5 5 C-5 2 -4 0 0 -6 Z';
  function drop(x, y, c, k){ return '<g transform="translate(' + x + ' ' + y + ') scale(' + (k || 1) + ')">' + e5pShape(DROP, c) + '</g>'; }

  /* Preeclampsia: the organs with their signs, then the vessel */
  CSV_DRAW['dd-ob-1'] = function(f){
    var s = '', O = f.o;
    s += e5pIn(0, e5pDot(180, 46, 27, 'ddp-body') + e5pShape('M169 71 V84 C166 94 124 92 118 116 L122 170 C124 200 116 240 118 300 L122 338 H238 L242 300 C244 240 236 200 238 170 L242 116 C236 92 194 94 191 84 V71 Z', 'ddp-body'));
    s += e5pIn(1, part('brain', '<g transform="translate(180 43) scale(.68)">' + e5pShape('M-8 -25 C-1 -31 8 -28 11 -24 C20 -25 26 -17 24 -10 C31 -4 29 8 22 11 C20 20 11 22 6 19 C0 24 -6 22 -3 19 C-10 22 -20 19 -21 11 C-30 8 -31 -5 -24 -10 C-26 -19 -17 -27 -8 -25 Z', 'ddp-coralsoft') + '</g>') + e5pLine('M180 27 C175 34 184 38 180 45 C177 49 181 53 180 56 M166 40 C171 37 173 41 175 39 M194 42 C189 39 187 44 185 42', 'ddp-cline', 1.6));
    s += e5pIn(1, part('lungs', e5pShape('M173 106 C156 98 138 122 138 160 C148 166 164 164 173 156 Z', 'ddp-coralsoft') + e5pShape('M187 106 C204 98 222 122 222 160 C212 166 206 162 200 150 L187 138 Z', 'ddp-coralsoft')));
    s += e5pIn(2, part('kidney', e5pShape('M140 196 C130 198 129 224 140 227 C149 228 148 216 146 211 C149 204 149 196 140 196 Z', 'ddp-coralsoft') + e5pShape('M220 190 C230 192 231 218 220 221 C211 222 212 210 214 205 C211 198 211 190 220 190 Z', 'ddp-coralsoft')));
    s += e5pIn(2, part('liver', e5pShape('M134 172 C146 162 176 164 196 170 C190 182 168 184 148 194 C136 198 130 184 134 172 Z', 'ddp-coralsoft')));
    /* the womb: the placenta sits high on the inside of its wall */
    s += e5pIn(3, e5pShape('M180 206 C212 206 226 232 222 262 C219 290 200 310 189 318 L188 330 H172 L171 318 C160 310 141 290 138 262 C134 232 148 206 180 206 Z', 'ddp-wall') + e5pShape('M180 213 C208 213 219 234 215 261 C212 284 196 303 184 312 H176 C164 303 148 284 145 261 C141 234 152 213 180 213 Z', 'e5p-white') + '<g transform="translate(184 263) scale(.78)">' + baby() + '</g>' + part('placenta', e5pShape('M147 240 C150 222 164 212 184 213 C180 221 166 224 159 234 C154 242 150 246 147 240 Z', 'ddp-coral')));
    function lab(x, y, k, lx, ly, tx, ty){ return pt(x, y, O[k][0], lx, ly, tx, ty, k, {c:'ddp-ct'}) + T(x, y + 18, O[k][1]); }
    s += e5pIn(4, lab(64, 58, 'brain', 92, 53, 168, 42) + lab(299, 124, 'lungs', 272, 119, 212, 138) + lab(58, 150, 'liver', 78, 146, 142, 177) + lab(301, 200, 'kidney', 268, 196, 224, 206) + lab(58, 252, 'placenta', 92, 247, 154, 232));
    s += T(12, 24, f.right, 'csv-tb', 'start') + T(348, 24, f.left, 'csv-tb', 'end');
    var out = e5pOne(334, 0, s);
    /* the same vessel twice */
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

  /* NST: 20 minutes on each strip (15 units = 1 minute, .8 = 1 beat), then one acceleration on 5 by 5 boxes */
  CSV_DRAW['dd-ob-3'] = function(f){
    var X = 44, M = 15, K = .8, s = '', ACC = [[3.5, .38, 25], [9.2, .45, 28], [15.6, .35, 22]];   /* middle in minutes, half its length, height in beats */
    [f.a, f.b].forEach(function(p, i){
      var y = i * 141, top = y + 33, base = 135, g = csvRect(4, y, 352, 134, i ? 'ddp-coralbg' : 'e5p-bg', 14) + csvText(12, y + 20, p.t, {fs:15.5, c:i ? 'ddp-ct' : 'csv-th'});
      g += paper({x:X, y:top, w:300, lo:110, hi:180, k:K, m:M, big:5, lab:f.y});
      g += trace('nst' + i, curve(X, X + 300, .5, function(x){ var t = (x - X) / M, up = 0; if (!i) ACC.forEach(function(a){ up = Math.max(up, hill(t - a[0], a[1]) * a[2]); }); return top + (180 - base - up - wob(x * 1.3) * (i ? 2.4 : 4.6) * (up ? .2 : 1)) * K; }), '', 1.7);
      f.x.forEach(function(l, j){ g += T(X + j * 75, top + 73, l, 'csv-tm', j === 4 ? 'end' : 'middle'); });
      if (!i) ACC.forEach(function(a){ var q = n1(X + a[0] * M); g += '<path data-tr="move" d="M' + q + ' ' + (top + 46) + ' l5 8 h-10 Z" class="e5p-teal"/>'; });
      s += e5pIn(i * 2, g) + T(12, y + 126, p.cap, 'csv-t', 'start') + (i ? '' : '<path d="M262 ' + (y + 11) + ' l5 8 h-10 Z" class="e5p-teal"/>' + T(272, y + 20, f.move, 'csv-t', 'start'));
    });
    /* up close: 16 units = 5 seconds, 11 units = 5 beats */
    var y = 282, gx = 70, gy = y + 32, W = 128, H = 66, b0 = gy + 55, x0 = gx + 32, g = csvRect(4, y, 352, 150, 'e5p-bg', 14) + csvText(12, y + 21, f.zoom, {fs:15.5, c:'csv-th'}) + csvRect(gx, gy, W, H, 'e5p-white', 0), j;
    for (j = 0; j <= 8; j++) g += gl('M' + (gx + j * 16) + ' ' + gy + ' V' + (gy + H), 'sec', j * 5, 0);
    for (j = 0; j <= 6; j++) g += gl('M' + gx + ' ' + (gy + j * 11) + ' H' + (gx + W), 'up', 25 - j * 5, 0);
    g += trace('close', curve(gx, gx + W, 1, function(x){ var t = x - x0 - 32; return b0 - 44 * Math.min(1, hill(t, 32)); }), '', 2.6);
    g += '<path d="M' + gx + ' ' + (b0 - 33) + ' H' + (gx + W) + '" class="e5p-ring"/>';
    g += '<g data-part="need-up">' + A(gx - 9, b0, gx - 9, b0 - 33, 'e5p-deep', 4) + '</g><g data-part="need-wide">' + A(x0, gy + H + 9, x0 + 48, gy + H + 9, 'e5p-deep', 4) + '</g>';
    s += e5pIn(5, g) + T(33, b0 - 20, f.up.replace(' ', '\n'), 'csv-tb') + T(x0 + 24, gy + H + 29, f.wide, 'csv-tb') + T(212, gy + 12, f.here, 'csv-tb', 'start') + T(212, gy + 74, f.key, 'csv-t', 'start');
    return foot({h:y + 150, s:s}, f.foot);
  };

  /* Decelerations: 40 units = 1 minute, .6 = 1 beat. Contractions peak at 42, 142, 242 and last 1 minute */
  CSV_DRAW['dd-ob-4'] = function(f){
    var X = 58, W = 294, K = .6, PK = [42, 142, 242], s = '', BASE = 140;
    /* variable: start, steep fall to the lowest point, maybe a W, steep return. [x, beats down] */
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

  /* Contractions: 32 units = 1 minute, 10 minutes. Each lasts 1 minute */
  CSV_DRAW['dd-ob-5'] = function(f){
    var X = 20, M = 32, s = '', ST = [[.5, 3, 5.5, 8], [.2, 1.6, 3, 4.4, 5.8, 7.2, 8.6]], H = [184, 196], y = 0;
    [f.a, f.b].forEach(function(p, i){
      var top = y + 54, b = top + 58, g = csvRect(4, y, 352, H[i], i ? 'ddp-coralbg' : 'e5p-bg', 14) + csvText(12, y + 21, p.t, {fs:15.5, c:i ? 'ddp-ct' : 'csv-th'}) + csvRect(X, top, 320, 58, 'e5p-white', 0), j;
      for (j = 0; j <= 10; j++) g += gl('M' + (X + j * M) + ' ' + top + ' V' + b, 'min', j, j % 5 === 0);
      g += '<path d="' + curve(X, X + 320, 1, function(x){ return b - 5 - 42 * ST[i].reduce(function(a, q){ return a + hill((x - X) / M - q - .5, .5); }, 0); }) + ' V' + b + ' H' + X + ' Z" class="' + (i ? 'ddp-coralsoft' : 'ddp-bone') + '" data-tr="toco' + i + '"/>';
      ST[i].forEach(function(q, k){ g += ddpBadge(X + (q + .5) * M, top - 12, f.n[k], 10); });
      /* when blood reaches the placenta */
      g += '<g data-part="rest' + i + '">' + csvRect(X, b + 6, 320, 12, 'e5p-teal', 0) + '</g>' + ST[i].map(function(q){ return '<g data-part="squeeze' + i + '">' + csvRect(n1(X + q * M), b + 6, M, 12, 'ddp-coral', 0) + '</g>'; }).join('');
      f.x.forEach(function(l, k){ g += T(X + k * 160, b + 35, l, 'csv-tm', k === 2 ? 'end' : k ? 'middle' : 'start'); });
      if (!i) g += '<path d="M' + (X + .5 * M) + ' ' + (b + 22) + ' v8 H' + (X + 3 * M) + ' v-8" class="e5p-lead" data-tr="freq"/>';
      s += e5pIn(i * 3, g) + T(12, b + 57, e5pFit(p.cap, 334, 15).join('\n'), 'csv-t', 'start');
      y += H[i] + 8;
    });
    s += csvRect(14, y + 3, 14, 14, 'e5p-teal', 3) + T(34, y + 15, f.rest, 'csv-tb', 'start') + csvRect(232, y + 3, 14, 14, 'ddp-coral', 3) + T(252, y + 15, f.sq, 'csv-tb', 'start');
    return foot({h:y + 18, s:s}, f.foot);
  };

  /* Cord prolapse, then the two moves for a stuck shoulder */
  CSV_DRAW['dd-ob-6'] = function(f){
    var s = csvText(180, 17, f.a, {fs:17, a:'middle', c:'ddp-ct'}) + e5pIn(0, csvRect(4, 27, 352, 206, 'ddp-coralbg', 16)), w = '';
    /* the womb with an open cervix; the cord runs from the placenta past the head, loops below it and returns to the baby */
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
    /* on her back, head on the pillow, thighs folded onto the abdomen */
    var m = '<g data-part="bedtop">' + csvRect(4, 92, 150, 9, 'e5p-deep', 3) + '</g>' + csvRect(8, 80, 40, 13, 'ddp-bone', 6) + e5pDot(28, 66, 14, 'ddp-body');
    m += e5pShape('M44 60 C58 54 64 44 82 42 C104 40 118 56 130 66 C138 76 136 90 124 92 H50 C40 90 38 66 44 60 Z', 'ddp-mint') ;
    m += e5pLine('M122 76 L66 34 L112 12', 'e5p-line', 25) + e5pLine('M66 34 L112 12', 'e5p-wline', 20) + part('thigh', e5pLine('M122 76 L66 34', 'e5p-wline', 20)) + '<ellipse cx="119" cy="5" rx="7" ry="15" transform="rotate(-26 119 5)" class="ddp-body"/>';
    m += part('fold', A(134, 48, 106, 42, 'e5p-deep', 6));
    s += at(10, y + 72, m, 5) + T(88, y + 196 - 8, f.mc, 'csv-tb');
    /* cut from the side: head end on the left, belly at the top */
    var c = e5pShape('M0 46 C20 22 44 14 68 22 C92 30 104 48 118 54 C132 60 138 70 136 84 L130 106 H0 Z', 'ddp-body');
    c += e5pShape('M12 68 C12 42 44 28 70 38 C90 46 108 62 130 70 L126 98 C96 102 60 106 36 100 C18 96 12 84 12 68 Z', 'ddp-wall') + e5pShape('M20 68 C22 50 46 38 68 46 C88 54 106 68 130 75 L128 92 C96 95 60 98 40 93 C24 90 20 80 20 68 Z', 'e5p-white');
    c += e5pShape('M30 70 C32 54 54 50 74 56 C84 58 90 62 98 62 C106 64 108 70 106 76 L134 80 V88 L100 90 C80 94 50 92 40 88 C32 84 29 78 30 70 Z', 'e5p-teal') + part('born', e5pDot(146, 84, 15, 'e5p-teal')) + part('shoulder', e5pDot(100, 70, 9, 'ddp-coral'));
    c += part('pubic', '<ellipse cx="115" cy="62" rx="9" ry="6.5" transform="rotate(30 115 62)" class="ddp-bone" style="stroke-width:2.4"/>');
    c += part('press', A(98, -6, 98, 39, 'e5p-deep', 9)) + part('nofund', '<g transform="translate(26 22) scale(.52)">' + E5P_PART.cross('ddp-coral') + '</g>');
    s += at(184, y + 80, c, 6);
    s += e5pIn(7, T(282, y + 54, f.press, 'csv-th') + T(212, y + 53, f.no, 'ddp-ct') + pt(330, y + 89, f.bone, 322, y + 112, 302, y + 141, 'pubic') + pt(262, y + 204, f.stuck, 272, y + 190, 283, y + 155, 'shoulder', {c:'ddp-ct'}));
    return foot({h:y + 211, s:s}, f.foot);
  };

  /* a newborn on the back, head on the left, about 80 wide, lowest point at y 14 */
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

  /* Bilirubin: the way out, then the graph (22 units = 1 day) */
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
    /* the graph */
    var X = 34, D = 22, B = 352, TOP = 216, g = csvRect(4, 180, 352, 212, 'e5p-bg', 16) + csvRect(X, TOP, 14 * D, B - TOP, 'e5p-white', 0);
    g += '<g data-part="day1">' + csvRect(X, TOP, D, B - TOP, 'ddp-coral', 0) + '</g><g data-part="peak">' + csvRect(X + 3 * D, TOP + 40, 2 * D, B - TOP - 40, 'e5p-soft', 0) + '</g>';
    g += trace('bili', curve(X + D, X + 14 * D, 1, function(x){ var d = (x - X) / D, v = d <= 4 ? Math.pow(Math.sin((d - 1) / 3 * Math.PI / 2), 2) : Math.pow(Math.cos((d - 4) / 10 * Math.PI / 2), 2); return B - v * 78; }), 'e5p-line', 3.6);
    g += e5pLine('M' + X + ' ' + TOP + ' V' + B + ' H' + (X + 14 * D), 'e5p-line', 2.4);
    f.x.forEach(function(l){ g += '<path d="M' + (X + l * D) + ' ' + B + ' v5" class="e5p-lead" data-day="' + l + '"/>' + T(X + l * D, B + 20, l, 'csv-t'); });
    s += e5pIn(6, g) + csvText(180, 204, f.g, {fs:16, a:'middle', c:'csv-th'});
    s += e5pIn(7, pt(62, 232, f.early, 60, 227, 48, 227, 'day1', {a:'start', c:'ddp-ct'}) + T(168, 234, f.peak, 'csv-tb', 'start') + T(232, 282, f.fade, 'csv-tb', 'start') + T(210, B + 35, f.age, 'csv-tm'));
    return foot({h:392, s:s}, f.foot);
  };

  /* After birth: the wall clamps its vessels, or it does not. The dashed line is the level of the umbilicus */
  CSV_DRAW['dd-ob-9'] = function(f){
    /* womb cut open. w: half the width, t: wall, h: top to cervix. 0,0 = the top of the fundus */
    function womb(w, t, h, hot){ function egg(a, top, low, neck){ return 'M0 ' + top + ' C' + a * .75 + ' ' + top + ' ' + a + ' ' + (top + (low - top) * .25) + ' ' + a + ' ' + (top + (low - top) * .42) + ' C' + a + ' ' + (low - 34) + ' ' + neck + ' ' + (low - 24) + ' ' + neck + ' ' + low + ' H' + -neck + ' C' + -neck + ' ' + (low - 24) + ' ' + -a + ' ' + (low - 34) + ' ' + -a + ' ' + (top + (low - top) * .42) + ' C' + -a + ' ' + (top + (low - top) * .25) + ' ' + -a * .75 + ' ' + top + ' 0 ' + top + ' Z'; }
      return part('womb' + hot, e5pShape(egg(w, 0, h, 15), hot === 1 ? 'ddp-wall hot' : 'ddp-wall')) + part('room' + hot, e5pShape(egg(w - t, t, h, hot ? 6 : 2), 'e5p-white')); }
    var out = e5pTwo(f, 196, [0, 1], function(x, i, d){
      var U = 78, s = '', top = i ? 46 : 84, h = i ? 162 : 130;
      s += e5pLine('M' + (x + 6) + ' ' + U + ' H' + (x + 166), 'e5p-ring').replace('<path', '<path data-tr="umb' + i + '"');
      s += at(x + 86, top, womb(i ? 64 : 46, i ? 13 : 30, h, i), d);
      /* vessels of the placental site run through the wall at the top */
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

  /* The plate: each food has its real share of the circle. Then glucose over time */
  CSV_DRAW['dd-nutr-4'] = function(f){
    var CX = 116, CY = 118, R = 92, s = e5pIn(0, csvRect(4, 4, 352, 228, 'e5p-bg', 16));
    s += e5pIn(0, part('dish', e5pDot(CX, CY, R + 13, 'ddp-body')));
    s += e5pIn(1, part('veg', e5pShape('M' + CX + ' ' + (CY - R) + ' A' + R + ' ' + R + ' 0 0 0 ' + CX + ' ' + (CY + R) + ' Z', 'ddp-bone')));
    s += e5pIn(2, part('pro', e5pShape('M' + CX + ' ' + CY + ' V' + (CY - R) + ' A' + R + ' ' + R + ' 0 0 1 ' + (CX + R) + ' ' + CY + ' Z', 'ddp-derm')) + part('carb', e5pShape('M' + CX + ' ' + CY + ' H' + (CX + R) + ' A' + R + ' ' + R + ' 0 0 1 ' + CX + ' ' + (CY + R) + ' Z', 'ddp-fat')) + e5pLine('M' + CX + ' ' + (CY - R) + ' V' + (CY + R) + ' M' + CX + ' ' + CY + ' H' + (CX + R), 'e5p-wline', 5));
    /* broccoli, carrot slices, leaves; a fish; bread */
    function broc(x, y){ return at(x, y, e5pShape('M-4 4 H4 L5 17 H-5 Z', 'e5p-teal') + e5pDot(-9, 0, 8, 'e5p-deep') + e5pDot(9, 0, 8, 'e5p-deep') + e5pDot(0, -7, 10, 'e5p-deep'), 2); }
    function leaf(x, y, a){ return '<g transform="translate(' + x + ' ' + y + ') rotate(' + a + ')">' + e5pShape('M0 -15 C12 -6 11 9 0 16 C-11 9 -12 -6 0 -15 Z', 'e5p-teal') + e5pLine('M0 -9 V15 M0 2 L5 -3 M0 8 L-5 3', 'e5p-wline', 1.6) + '</g>'; }
    function slice(x, y){ return e5pDot(x, y, 8, 'ddp-coral') + e5pDot(x, y, 3.4, 'ddp-coralsoft'); }
    s += e5pIn(3, broc(88, 56) + leaf(58, 74, -50) + leaf(54, 166, -130) + broc(92, 178) + slice(70, 186) + slice(66, 53) + slice(103, 78));
    s += e5pIn(3, e5pShape('M128 84 C140 66 168 64 180 82 L194 70 C191 80 191 88 194 97 L180 86 C168 102 140 102 128 84 Z', 'ddp-coral') + e5pDot(140, 81, 2.6, 'e5p-white') + e5pLine('M153 74 C158 80 158 88 153 94 M164 74 C168 80 168 88 164 92', 'e5p-wline', 2));
    s += e5pIn(3, e5pShape('M130 138 C124 130 134 124 150 125 C168 124 178 130 172 138 V164 H130 Z', 'ddp-epi') + e5pShape('M134 139 C130 133 138 129 150 129 C164 129 172 133 167 139 V160 H134 Z', 'ddp-fat'));
    s += e5pIn(3, e5pDot(145, 186, 11, 'ddp-coral') + e5pLine('M145 177 C145 172 147 170 150 168', 'e5p-line', 2.4));   /* an apple */
    s += T(70, 112, f.veg, 'csv-tb');
    /* the glass */
    s += e5pIn(4, e5pShape('M276 30 H316 L311 78 H281 Z', 'ddp-barrel') + e5pShape('M278.5 42 H313.5 L310 76 H282 Z', 'ddp-fluid')) + T(296, 97, f.water, 'csv-tb');
    s += e5pIn(4, pt(296, 128, f.pro, 254, 123, 203, 101, 'pro') + pt(296, 178, f.carb, 254, 173, 200, 139, 'carb'));
    var y = 240, X = 24, B = y + 128;
    s += e5pIn(5, csvRect(4, y, 352, 156, 'e5p-bg', 16) + csvRect(X, y + 32, 316, 96, 'e5p-white', 0)) + csvText(180, y + 22, f.g, {fs:16, a:'middle', c:'csv-th'});
    s += e5pIn(6, trace('alone', curve(X, X + 316, 2, function(x){ var t = (x - X) / 316, p = .2; return B - 16 - 70 * (t < p ? Math.pow(Math.sin(t / p * Math.PI / 2), 2) : Math.pow(Math.cos(Math.min(1, (t - p) / .42) * Math.PI / 2), 2)); }), 'ddp-cline', 4) + trace('mix', curve(X, X + 316, 2, function(x){ var t = (x - X) / 316, p = .42; return B - 16 - 30 * (t < p ? Math.pow(Math.sin(t / p * Math.PI / 2), 2) : Math.pow(Math.cos(Math.min(1, (t - p) / .5) * Math.PI / 2), 2)); }), 'e5p-tline', 4));
    s += e5pIn(5, e5pLine('M' + X + ' ' + (y + 32) + ' V' + B + ' H' + (X + 316), 'e5p-line', 2.4));
    s += T(128, y + 52, f.alone, 'ddp-ct', 'start') + T(176, y + 73, f.mix, 'csv-th', 'start') + T(340, B + 19, f.time, 'csv-tm', 'end');
    return foot({h:y + 156, s:s}, f.foot);
  };

  /* A head cut down the middle, facing left: the airway runs in front of the esophagus. o.shut: the flap covers the airway. 0,0 top left, about 150 x 210 */
  function sagittal(o){
    var s = e5pShape('M50 210 L50 164 C50 152 46 148 38 147 C28 147 22 141 22 132 L23 124 C18 121 18 118 21 115 C16 111 16 107 20 104 L21 97 L9 92 C5 89 7 85 11 81 L22 58 C20 46 24 32 34 22 C52 4 84 0 108 9 C138 20 152 48 146 80 C143 98 133 110 130 124 C127 138 132 160 136 210 Z', 'ddp-body');
    s += e5pShape('M114 104 C118 130 116 170 122 210 H132 C128 170 126 136 128 118 Z', 'ddp-bone');   /* spine */
    s += e5pShape('M13 92 C20 80 38 72 60 72 C86 72 103 82 103 104 L102 156 H62 C62 152 70 150 76 148 C84 142 86 124 84 110 C80 98 70 93 58 93 C42 93 30 97 22 96 Z', 'ddp-mint');   /* nose and throat: shared space */
    s += part('air', e5pShape('M62 153 H82 V210 H62 Z', 'ddp-mint')) + part('eso', e5pShape('M88 153 H103 V210 H88 Z', 'ddp-bone'));
    s += e5pLine('M64 170 H74 M64 181 H74 M64 192 H74 M64 203 H74', 'e5p-tline', 2.4);
    s += e5pShape('M29 116 C38 104 62 100 74 108 C84 116 82 134 72 143 C60 148 42 144 34 138 C28 132 26 122 29 116 Z', 'ddp-derm') + e5pLine('M24 100 C38 99 52 97 62 98 C72 99 79 104 82 114', 'e5p-line', 4);
    s += part('flap', e5pLine(o.shut ? 'M63 147 C70 144 78 147 85 154' : 'M68 147 C72 140 74 132 79 127', 'e5p-line', 5));
    return s;
  }
  /* names under the neck of a head drawn at x + 20, 34, scale .9 */
  function under(x, f, c){ return pt(x + 50, 243, f.air, x + 62, 230, x + 82, 213, 'air', {c:c}) + pt(x + 122, 243, f.eso, x + 120, 230, x + 110, 213, 'eso'); }
  var TUBE = 'M12 90 C22 84 40 80 60 80 C84 80 95 90 95 108 V210';

  CSV_DRAW['dd-nutr-5'] = function(f){
    var k = e5pTwo({a:{t:f.a.t, cap:''}, b:{t:f.b.t, cap:''}}, 218, [0, 0], function(x, i, d){
      var s = '', P = 32;
      if (!i) {
        s = sagittal({}) + part('tube', e5pLine('M-2 100 L12 90', 'e5p-line', 4) + e5pLine(TUBE, 'e5p-line', 4)) + part('mark', csvRect(-3, 89, 8, 11, 'ddp-coral', 1).replace('<rect', '<rect transform="rotate(-35 1 95)"'));
        return at(x + 20, 34, s, d, ' scale(.9)') + e5pIn(d + 2, under(x, f) + pt(x + 32, 190, f.mark.replace(' ', '\n'), x + 21, 174, x + 21, 123, 'mark', {c:'ddp-ct'}));
      }
      /* from the front: the client's left is on the viewer's right */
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
    /* the client: back along the raised part, legs along the bed */
    g += '<g transform="translate(' + HX + ' ' + HY + ') rotate(37.5)">' + part('back', csvRect(-112, -4, 116, 8, 'e5p-deep', 3)) + csvRect(-106, -14, 30, 10, 'ddp-bone', 5) + e5pDot(-90, -24, 13, 'ddp-body') + e5pShape('M-76 -22 C-60 -30 -30 -28 -8 -26 L8 -14 L0 -5 H-74 C-80 -10 -80 -18 -76 -22 Z', 'ddp-mint') + '</g>';
    g += csvRect(HX - 2, HY - 4, 92, 8, 'e5p-deep', 3) + e5pShape('M' + (HX - 2) + ' ' + (HY - 26) + ' C' + (HX + 20) + ' ' + (HY - 30) + ' ' + (HX + 50) + ' ' + (HY - 20) + ' ' + (HX + 80) + ' ' + (HY - 18) + ' L' + (HX + 84) + ' ' + (HY - 26) + ' H' + (HX + 89) + ' V' + (HY - 5) + ' H' + (HX - 6) + ' Z', 'ddp-mint');
    g += e5pLine('M' + (HX + 84) + ' ' + (HY + 4) + ' V' + (HY + 16) + ' M' + (HX - 2) + ' ' + (HY + 4) + ' V' + (HY + 16), 'e5p-line', 4);
    s += e5pIn(5, g) + csvText(48, HY - 12, f.ang, {fs:16.5, a:'middle', c:'csv-th'}) + T(14, y + 22, f.bed, 'csv-tb', 'start') + T(192, y + 22, f.during, 'csv-t', 'start') + T(248, y + 98, f.flat, 'ddp-ct', 'start');
    return foot({h:y + 148, s:s}, f.foot);
  };

  /* Refeeding: the same 12 ions in both pictures, 4 of each. Only the place changes */
  CSV_DRAW['dd-nutr-6'] = function(f){
    function ions(list, where){ return list.map(function(q){ return '<g data-ion="' + q[2] + '" data-where="' + where + '">' + ddpBadge(q[0], q[1], f.i[q[2]], 13).replace(/ddp-badge/, q[2] ? 'ddp-badge' : 'ddp-plac') + '</g>'; }).join(''); }
    var out = e5pTwo(f, 216, [0, 1], function(x, i, d){
      /* most of each one is inside the cell, before and after: 2 + 3, then 1 + 4 */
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
      /* a face from the side, with or without a cough */
      g += at(x + 62, y + 18, '<g transform="scale(.3)">' + e5pShape('M50 164 C50 152 46 148 38 147 C28 147 22 141 22 132 L23 124 L32 117 L20 104 L21 97 L9 92 C5 89 7 85 11 81 L22 58 C20 46 24 32 34 22 C52 4 84 0 108 9 C138 20 152 48 146 80 C143 98 133 110 130 124 L132 164 Z', i ? 'ddp-coral' : 'e5p-teal') + '</g>', 6);
      if (!i) g += at(x + 62, y + 52, e5pLine('M0 -3 L-18 -10 M0 1 H-22 M0 5 L-18 12', 'e5p-line', 3.4), 7);
      s += e5pIn(i + 5, g) + csvText(x + 86, y + 87, r[0], {fs:15.5, a:'middle', c:i ? 'ddp-ct' : 'csv-th'}) + T(x + 86, y + 106, e5pFit(r[1], 156, 15).join('\n'), 'csv-t');
    });
    return foot({h:y + 158, s:s}, f.foot);
  };
})();
