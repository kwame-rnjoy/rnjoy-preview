"use strict";
(function(){
  var at = ddpAt, foot = ddpFoot, part = ddpPart, point = ddpPoint, badge = ddpBadge;
  function txt(x, y, t, c, a, lh){ return csvText(x, y, String(t).split('\n'), {fs:15, a:a || 'middle', c:c || 'csv-tb', lh:lh || 18}); }
  function panel(x, y, w, h, hot){ return csvRect(x, y, w, h, hot ? 'ddp-coralbg' : 'e5p-bg', 16); }
  function head(y, t, c){ return csvText(180, y, t, {fs:16, a:'middle', c:c || 'csv-th'}); }
  /* a tube with a wall: w wide outside, in = the class of what is inside */
  function tube(d, w, inn){ return e5pLine(d, 'e5p-line', w) + e5pLine(d, inn || 'e5p-wline', w - 4); }
  /* boxes in a row with arrows between them. hot: which are coral */
  function chain(y, h, t, hot){ var s = ''; t.forEach(function(q, i){ var x = 4 + i * 124, n = q.split('\n').length; s += csvRect(x, y, 104, h, hot[i] ? 'ddp-coralbox' : 'ddp-mint', 10) + txt(x + 52, y + h / 2 + 5.5 - (n - 1) * 9, q); if (i < t.length - 1) s += e5pArrow(x + 106, y + h / 2, x + 122, y + h / 2, 'e5p-deep', 5); }); return e5pIn(7, s); }
  function two(x, i, t, y, hot){ return csvText(x + 86, y, t, {fs:16.5, a:'middle', c:hot ? 'ddp-ct' : 'csv-th'}); }
  function drop(x, y, k, c){ return '<path transform="translate(' + x + ' ' + y + ') scale(' + k + ')" d="M0 -10 C5 -3 7 0 7 4 C7 8 4 10.5 0 10.5 C-4 10.5 -7 8 -7 4 C-7 0 -5 -3 0 -10 Z" class="' + c + '"/>'; }
  function cross(x, y, r){ return e5pDot(x, y, r, 'ddp-coral') + e5pLine('M' + (x - r * .42) + ' ' + (y - r * .42) + ' L' + (x + r * .42) + ' ' + (y + r * .42) + ' M' + (x + r * .42) + ' ' + (y - r * .42) + ' L' + (x - r * .42) + ' ' + (y + r * .42), 'e5p-wline', 2.8); }

  /* DKA and HHS: where each sits on the insulin scale, what follows, glucose to scale, treatment order */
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
    /* glucose, 0 to 800: 0.39 wide for each mg/dL */
    function X(v){ return 24 + v * .39; }
    var g0 = 372; s += head(g0 - 2, f.glu);
    [200, 600].forEach(function(v, i){ var yy = g0 + 22 + i * 24; s += e5pIn(6, '<g data-from="' + v + '">' + e5pArrow(X(v), yy, 346, yy, 'ddp-coral', 9) + '</g>'); });
    s += txt(X(200) - 6, g0 + 27, f.a, 'ddp-ct', 'end') + txt(X(600) - 6, g0 + 51, f.b, 'ddp-ct', 'end') + e5pLine('M24 ' + (g0 + 62) + ' H346', 'e5p-line', 2.4);
    [0, 200, 600].forEach(function(v, i){ s += '<path data-tick="' + v + '" d="M' + X(v) + ' ' + (g0 + 56) + ' v12" class="e5p-line" style="stroke-width:2.4"/>' + txt(X(v), g0 + 84, f.ticks[i]); });
    s += txt(180, g0 + 102, f.star, 'csv-t') + head(g0 + 125, f.order) + chain(g0 + 134, 42, f.steps, [0, 0, 0]);
    return foot({h:g0 + 176, s:s}, f.foot);
  };

  /* Hemodialysis: the arm's fistula, one needle out, one needle back, blood down and dialysate up in the filter */
  CSV_DRAW['dd-medsurg-5'] = function(f){
    var s = e5pIn(0, panel(4, 4, 352, 396)), T = 'e5p-tline', x;
    /* the arm, hand on the left, elbow on the right */
    s += e5pIn(0, e5pShape('M350 296 C300 296 220 302 136 308 C116 308 104 300 92 292 C84 286 74 292 80 300 L90 312 C72 308 48 308 30 312 C20 315 20 324 28 325 C18 327 16 336 26 338 C18 341 19 350 29 351 C24 355 27 362 36 362 C62 366 100 364 136 360 C220 366 300 376 350 378 Z', 'ddp-body'));
    s += e5pIn(1, part('artery', e5pLine('M347 356 C290 352 210 346 138 342 C110 340 80 338 50 337', 'e5p-line', 6)));
    s += e5pIn(1, part('vein', e5pLine('M128 328 C150 324 160 322 180 322 C240 320 300 316 341 314.4', T, 15)));
    s += e5pIn(1, part('fistula', e5pLine('M130 340 C122 338 120 331 128 328', 'ddp-cline', 8)));
    s += e5pArrow(232, 348, 212, 346.6, 'e5p-white', 2.4) + e5pArrow(214, 320.6, 236, 319.8, 'e5p-white', 3.4) + e5pArrow(306, 316.6, 328, 315.4, 'e5p-white', 3.4);
    /* blood tubing */
    s += e5pIn(2, '<path data-line="out" d="M176 322 L158 288 C154 280 150 278 140 278 H56 Q40 278 40 262 V42 Q40 26 56 26 H176 Q190 26 190 40 V54" class="e5p-line" style="stroke-width:6"/>');
    s += e5pIn(4, '<path data-line="back" d="M190 232 V246 Q190 260 204 260 H252 C262 260 266 264 268 272 L282 317" class="e5p-line" style="stroke-width:6"/>');
    s += e5pArrow(40, 236, 40, 216, 'e5p-white', 3) + e5pArrow(92, 26, 114, 26, 'e5p-white', 3) + e5pArrow(216, 260, 238, 260, 'e5p-white', 3);
    s += e5pIn(2, e5pDot(40, 150, 23, 'ddp-body') + '<g transform="rotate(35 40 150)">' + csvRect(37, 132, 6, 36, 'e5p-teal', 3) + '</g>' + e5pDot(40, 133, 6, 'e5p-deep') + e5pDot(40, 167, 6, 'e5p-deep'));
    /* the filter: three blood fibers with dialysate around them */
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

  /* Stroke: the path from the damaged side crosses at the base of the brain to the other side of the body */
  CSV_DRAW['dd-medsurg-6'] = function(f){
    var HALF = 'M0 74 H-9 V84 C-10 92 -34 90 -43 99 C-49 105 -51 114 -52 126 L-56 168 C-57 177 -47 178 -45 170 L-37 128 L-33 164 L-31 238 C-35 246 -31 249 -24 249 H-11 C-7 249 -8 244 -8 238 L-3 176 L0 172 Z', LOBE = 'M-1.5 13 C-14 6 -25 14 -27 26 C-31 34 -28 44 -21 48 C-16 54 -7 54 -1.5 50 Z';
    function flip(s, k){ return '<g transform="scale(' + k + ' 1)">' + s + '</g>'; }
    var s = '';
    [0, 1].forEach(function(i){ var x = i ? 184 : 4, k = i ? -1 : 1, d = i * 4, g;   /* k 1: damage on the client's left (viewer's right), weak right side (viewer's left) */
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

  /* The right lower leg cut across, seen from below (client's right on the viewer's left): front up, outer side left */
  CSV_DRAW['dd-medsurg-7'] = function(f){
    var s = e5pIn(0, panel(4, 4, 352, 262)), g = '';
    g += e5pShape('M178 26 C246 26 294 74 294 130 C294 190 244 236 178 236 C112 236 62 190 62 130 C62 74 110 26 178 26 Z', 'ddp-fat') + e5pLine('M178 26 C246 26 294 74 294 130 C294 190 244 236 178 236 C112 236 62 190 62 130 C62 74 110 26 178 26 Z', 'e5p-line', 2) + '<ellipse cx="178" cy="130" rx="104" ry="92" class="ddp-mint"/>';
    g += part('ant', e5pShape('M188 40 L192 116 L120 132 L104 124 L81 97 A104 92 0 0 1 188 38.4 Z', 'ddp-coralsoft'));
    g += part('lat', e5pShape('M81 97 L104 124 L98 144 L79.7 160 A104 92 0 0 1 81 97 Z', 'ddp-mint'));
    g += part('deep', e5pShape('M114 142 L192 118 L262 106 C260 144 230 169 190 171 C150 173 124 164 112 148 Z', 'ddp-mint'));
    g += part('sup', e5pShape('M79.7 160 L98 144 L112 148 C124 164 150 173 190 171 C230 169 260 144 262 106 L280 112 A104 92 0 0 1 79.7 160 Z', 'ddp-mint'));
    /* fascia: the walls that cannot stretch */
    g += part('fascia', '<ellipse cx="178" cy="130" rx="104" ry="92" class="e5p-line" style="stroke-width:3.6"/>' + e5pLine('M81 97 L104 124 M98 144 L79.7 160 M114 133 L190 117 M112 148 C124 164 150 173 190 171 C230 169 260 144 262 106', 'e5p-line', 3));
    g += part('tibia', e5pShape('M190 42 Q250 52 264 104 Q230 112 192 120 Q196 84 190 42 Z', 'ddp-body')) + part('fibula', e5pShape('M108 122 C118 122 122 130 119 138 C116 148 104 150 98 144 C92 136 98 122 108 122 Z', 'ddp-body'));
    g += part('artery', e5pDot(162, 112, 7.5, 'e5p-deep') + e5pDot(162, 112, 4, 'e5p-white'));
    s += e5pIn(1, g);
    /* pressure pushing out from inside the anterior compartment */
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

  /* Y-tubing: blood and saline join above the filter. Right: the blood set is off, new saline on new tubing. Then 4 hours to scale */
  CSV_DRAW['dd-medsurg-8'] = function(f){
    var s = '';
    function bag(x, y, blood, t, n){ return part(n, e5pLine('M' + x + ' ' + (y - 8) + ' V' + y, 'e5p-line', 2.4) + csvRect(x - 27, y, 54, 64, blood ? 'e5p-deep' : 'ddp-body', 9) + csvRect(x - 5, y + 63, 10, 10, 'e5p-deep', 2)) + txt(x, y + (blood ? 37 : 28), t, blood ? 'csv-tw' : 'csv-tb'); }
    function clamp(x, y, open, n){ return '<g data-clamp="' + n + '" data-open="' + (open ? 1 : 0) + '">' + csvRect(x - 9, y - 6, 18, 12, open ? 'e5p-teal' : 'ddp-coral', 3) + e5pLine(open ? 'M' + x + ' ' + (y - 3.5) + ' V' + (y + 3.5) : 'M' + (x - 5) + ' ' + y + ' H' + (x + 5), 'e5p-wline', 2.6) + '</g>'; }
    /* drip chamber with the filter screen inside */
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

  /* Burn fluid: the areas of the two blocks are equal, 12 wide for each hour */
  CSV_DRAW['dd-medsurg-9'] = function(f){
    var s = e5pIn(0, panel(4, 4, 352, 112, 1)), X0 = 40, H = 12, B = 372, i;
    /* a vessel with gaps in its lower wall */
    s += e5pIn(1, part('vessel', csvRect(4, 30, 352, 30, 'ddp-footbg', 0)) + '<path d="M4 30 H356 M4 60 H60 M76 60 H128 M144 60 H214 M230 60 H286 M302 60 H356" class="e5p-line" style="stroke-linecap:butt;stroke-width:3.4"/>');
    for (i = 0; i < 7; i++) s += e5pPart('rbc', 30 + i * 50, 45 + (i % 2 ? 3 : -3), .34, {c:'e5p-deep'});
    [68, 136, 222, 294].forEach(function(x){ s += '<g data-leak="1">' + e5pArrow(x, 54, x, 76, 'ddp-coral', 4) + '</g>' + drop(x - 12, 84, .62, 'ddp-coral') + drop(x + 12, 82, .62, 'ddp-coral'); });
    s += txt(180, 23, f.ves) + txt(180, 108, f.leak, 'ddp-ct');
    s += head(140, f.amt);
    [f.f1, f.f2].forEach(function(r, k){ var x = k ? 184 : 4; s += e5pIn(3, csvRect(x, 150, 172, 48, 'ddp-mint', 10)) + txt(x + 86, 169, r[0], 'csv-th') + txt(x + 86, 188, r[1]); });
    /* the chart */
    s += e5pIn(4, '<g data-block="8">' + csvRect(X0, B - 128, 8 * H, 128, 'e5p-teal', 0) + '</g><g data-block="16">' + csvRect(X0 + 8 * H, B - 64, 16 * H, 64, 'ddp-bone', 0) + '</g>');
    s += e5pLine('M' + X0 + ' ' + B + ' H' + (X0 + 24 * H), 'e5p-line', 2.6);
    [0, 8, 24].forEach(function(h, k){ s += '<path data-hour="' + h + '" d="M' + (X0 + h * H) + ' ' + B + ' v7" class="e5p-line" style="stroke-width:2.4"/>' + txt(X0 + h * H, B + 23, f.ticks[k]); });
    s += txt(180, B + 42, f.ax, 'csv-tm');
    s += txt(X0 + 52, B - 84, f.h1, 'csv-tw').replace('font-size="15"', 'font-size="18"') + txt(X0 + 54, B - 62, f.h1b, 'csv-tw') + txt(X0 + 192, B - 36, f.h2, 'csv-tb').replace('font-size="15"', 'font-size="18"') + txt(X0 + 192, B - 15, f.h2b);
    s += '<path data-late="1" d="M' + (X0 + 2 * H) + ' ' + B + ' V' + (B - 146) + '" class="e5p-ring"/>' + txt(X0 + 2 * H - 2, B - 152, f.late, 'csv-tb', 'start');
    return foot({h:B + 46, s:s}, f.foot);
  };

  /* After surgery: five spots, five bars on a day scale, then heart rate before BP */
  CSV_DRAW['dd-medsurg-10'] = function(f){
    var X0 = 116, D = 30, T = 52, L = 44, s = e5pIn(0, panel(4, 4, 104, 274)), i, g = '';
    var BODY = 'M-7 34 V44 C-9 52 -36 50 -42 62 C-46 72 -47 110 -50 138 C-51 147 -42 148 -41 140 L-33 96 L-31 130 L-34 160 L-30 200 L-27 240 C-30 248 -28 250 -22 250 H-12 C-8 250 -9 244 -10 238 L-8 200 L0 164 L8 200 L10 238 C9 244 8 250 12 250 H22 C28 250 30 248 27 240 L30 200 L34 160 L31 130 L33 96 L41 140 C42 148 51 147 50 138 C47 110 46 72 42 62 C36 50 9 52 7 44 V34 Z';
    g += e5pDot(0, 20, 16, 'ddp-body') + e5pShape(BODY, 'ddp-body') + e5pLine('M0 36 V68', 'e5p-mline', 4);
    g += part('lungs', e5pShape('M-5 66 C-18 60 -27 76 -26 102 C-20 106 -10 104 -6 99 Z M5 66 C18 60 27 76 26 102 C20 106 10 104 6 99 Z', 'ddp-mint'));
    g += part('cut', e5pLine('M0 112 V146 M-4 118 H4 M-4 126 H4 M-4 134 H4 M-4 142 H4', 'ddp-cline', 2.2)) + part('leg', e5pLine('M19 200 V232', 'e5p-tline', 5));
    s += at(56, 14, g, 1);
    [[56, 62, 'airway'], [40, 101, 'lungs'], [44, 138, 'cut'], [68, 152, 'cut'], [75, 228, 'leg']].forEach(function(q, k){ s += '<g data-spot="' + q[2] + '">' + e5pIn(k + 2, badge(q[0], q[1], f.n[k], 9)) + '</g>'; });
    /* day columns */
    for (i = 0; i < 8; i++) s += csvRect(X0 + i * D, 28, D, 250, i % 2 ? 'e5p-white' : 'ddp-footbg', 0) + txt(X0 + i * D + 15, 44, f.days[i], 'csv-tb');
    s += txt(X0 - 4, 20, f.day, 'csv-tm', 'start');
    [[0, .5, 1], [1, 3, 0], [3, 8, 0], [5, 8, 0], [0, 8, 0]].forEach(function(q, k){ var y = T + k * L, x = X0 + q[0] * D, w = (q[1] - q[0]) * D;
      s += csvText(X0 + 26, y + 17, f.lanes[k], {fs:15, c:'csv-tb'}) + badge(X0 + 11, y + 12, f.n[k], 9) + e5pIn(k + 3, '<g data-lane="' + (k + 1) + '" data-days="' + q[0] + ',' + q[1] + '">' + csvRect(x, y + 25, w, 13, k ? 'e5p-teal' : 'ddp-coral', 3) + '</g>');
      if (!k) s += csvText(x + w + 7, y + 37, f.first, {fs:15, c:'ddp-ct'}); });
    /* heart rate before BP */
    var y = 304; s += head(y, f.bleed) + e5pIn(7, panel(4, y + 10, 352, 122, 1));
    s += e5pLine('M20 ' + (y + 112) + ' H340', 'e5p-mline', 2) + txt(340, y + 127, f.time, 'csv-tm', 'end');
    s += e5pIn(8, '<path data-curve="hr" d="M20 ' + (y + 90) + ' H60 C110 ' + (y + 90) + ' 130 ' + (y + 46) + ' 200 ' + (y + 38) + ' S300 ' + (y + 30) + ' 340 ' + (y + 28) + '" class="ddp-cline" style="stroke-width:4"/><path data-curve="bp" d="M20 ' + (y + 60) + ' H215 C262 ' + (y + 60) + ' 272 ' + (y + 96) + ' 340 ' + (y + 104) + '" class="e5p-line" style="stroke-width:4"/>');
    s += '<path data-act="1" d="M150 ' + (y + 40) + ' V' + (y + 112) + '" class="e5p-ring"/>' + txt(150, y + 127, f.act, 'ddp-ct') + txt(20, y + 30, f.hr, 'ddp-ct', 'start') + txt(250, y + 102, f.bp, 'csv-tb', 'end');
    return foot({h:y + 130, s:s}, f.foot);
  };

  /* Cirrhosis: gut blood climbs the portal vein, meets scar, and detours along the stomach to the esophagus */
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
    /* the detour */
    s += e5pIn(4, '<path data-flow="detour" d="M158 262 C178 256 188 238 184 220 C181 206 168 200 168 176 V136" class="ddp-cline" style="stroke-width:5"/>' + part('varices', e5pDot(168, 176, 7, 'ddp-coral') + e5pDot(192, 170, 7, 'ddp-coral') + e5pDot(167, 158, 8, 'ddp-coral') + e5pDot(193, 150, 7.5, 'ddp-coral') + e5pDot(168, 140, 6.5, 'ddp-coral') + e5pLine('M184 204 C196 196 192 180 192 168 C192 158 193 150 193 138', 'ddp-cline', 5)));
    s += e5pIn(5, e5pLine('M168 122 V96', 'ddp-cline', 3.4).replace('/>', ' stroke-dasharray="5 5"/>') + '<g data-up="1">' + e5pArrow(168, 93, 168, 71, 'ddp-coral', 4) + '</g>');
    s += txt(36, 30, f.right, 'csv-tm') + txt(324, 30, f.left, 'csv-tm');
    s += point(276, 52, f.brain, 254, 48, 204, 44, 'brain', {c:'ddp-ct'}) + point(312, 98, f.eso, 274, 94, 184, 104, 'esophagus') + point(320, 156, f.varx, 292, 153, 196, 152, 'varices', {c:'ddp-ct'}) + point(322, 222, f.sto, 292, 216, 240, 208, 'stomach') + point(36, 196, f.liver, 60, 200, 88, 206, 'liver', {c:'ddp-ct'}) + point(36, 256, f.pv, 60, 268, 158, 276, 'portal') + point(320, 306, f.gut, 304, 302, 238, 300, 'gut');
    [[128, 236, 1], [210, 172, 2], [150, 302, 3], [152, 96, 4]].forEach(function(q){ s += badge(q[0], q[1], f.n[q[2] - 1], 10); });
    var y = 358;
    f.steps.forEach(function(t, i){ var l = e5pFit(t, 310, 15); s += e5pIn(i + 5, badge(18, y - 5, f.n[i], 11) + csvText(38, y, l, {fs:15, lh:18})); y += l.length * 18 + 8; });
    return foot({h:y - 18, s:s}, f.foot);
  };

  /* Heart and kidney: thin artery out, swollen vein back, held fluid adds load. Then the two drug sites along one tubule */
  CSV_DRAW['dd-complex-5'] = function(f){
    var s = e5pIn(0, panel(4, 4, 352, 204, 1)), g = '';
    g += '<path data-vessel="artery" d="M78 76 C100 30 210 30 262 86" class="e5p-line" style="stroke-width:5"/><path data-vessel="vein" d="M262 112 C210 124 150 122 92 112" class="ddp-cline" style="stroke-width:19"/>';
    g += part('heart', e5pPart('heart', 62, 104, 1.25, {c:'ddp-coral'})) + part('kidney', e5pPart('kidney', 288, 100, 1.3, {c:'e5p-teal', flip:true}));
    s += e5pIn(1, g) + '<g data-go="out">' + e5pArrow(156, 42.5, 182, 42.5, 'e5p-deep', 6) + '</g><g data-go="back">' + e5pArrow(194, 119.5, 158, 119, 'e5p-white', 5) + '</g>';
    s += txt(180, 25, f.out) + txt(168, 80, f.vein, 'ddp-ct') + csvText(62, 104, f.heart, {fs:15, a:'middle', c:'csv-tw'}) + txt(304, 158, f.kid);
    s += e5pIn(3, e5pLine('M272 164 C240 184 110 184 72 158', 'ddp-cline', 6) + '<g data-go="load">' + e5pArrow(84, 167, 64, 150, 'ddp-coral', 6) + '</g>') + txt(180, 200, f.hold, 'ddp-ct');
    /* the tubule */
    var P = 'M62 276 C84 276 78 300 94 296 C112 290 96 268 116 270 C132 272 130 290 130 304 V366 C130 388 158 388 158 366 V300 C158 278 176 268 190 280 C204 294 212 262 230 270 C250 276 284 268 284 296 V392';
    s += head(230, f.tub) + e5pIn(4, panel(4, 240, 352, 166)) + e5pIn(4, '<path data-tubule="1" d="' + P + '" class="e5p-line" style="stroke-width:17"/>' + e5pLine(P, 'e5p-wline', 12) + part('filter', e5pShape('M62 262 C40 246 20 262 20 278 C20 294 40 306 62 290 C52 284 52 268 62 262 Z', 'ddp-body') + e5pDot(40, 276, 11, 'e5p-teal')));
    s += e5pArrow(130, 330, 130, 356, 'e5p-teal', 4) + e5pArrow(284, 350, 284, 384, 'e5p-teal', 5);
    s += '<g data-site="1">' + e5pIn(5, badge(158, 334, f.n[0], 12)) + '</g><g data-site="2">' + e5pIn(6, badge(212, 274, f.n[1], 12)) + '</g>';
    s += txt(40, 322, f.filt) + txt(206, 348, f.d1) + txt(228, 304, f.d2) + txt(325, 326, f.ur, 'csv-th');
    [0, 1].forEach(function(i){ var x = i ? 184 : 4, t = 416; s += e5pIn(7, csvRect(x, t, 172, 98, i ? 'ddp-coralbox' : 'ddp-mint', 12)) + two(x, i, i ? f.bad : f.good, t + 20, i) + csvText(x + 86, t + 39, (i ? f.bl : f.gl).join('\n').split('\n'), {fs:15, a:'middle', lh:17}); });
    return foot({h:516, s:s}, f.foot);
  };

  /* The kidney filter: normal, then squeezed on both sides. Then the way out for potassium, open and shut */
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

  /* Steroids: the loop, the loop switched off, and the gap. Then the day's glucose */
  CSV_DRAW['dd-complex-8'] = function(f){
    var k = e5pThree(f.cols, 222, [0, 0, 1], function(x, i, d){ var c = x + 56, g = '', own = [1, 0, .1][i], tab = [0, 1, 0][i];
      g += part('brain' + i, e5pPart('brain', c, 62, .78, {c:'e5p-teal'}));
      if (!i) g += '<g data-sig="0">' + e5pArrow(c - 16, 90, c - 16, 132, 'e5p-deep', 6) + '</g>'; else g += e5pLine('M' + (c - 16) + ' 92 V128', 'e5p-ring') + cross(c - 16, 110, 9);
      /* a kidney with the adrenal gland on top */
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

  /* Clotting: the liver makes the factors, then Xa, thrombin, clot. Each drug's bar stops at its own target */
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
