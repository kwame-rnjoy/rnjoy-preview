"use strict";
(function(){
  var at = ddpAt, foot = ddpFoot, lead = ddpLead, badge = ddpBadge, part = ddpPart;
  function n1(v){ return Math.round(v * 10) / 10; }
  function T(x, y, t, c, a){ return e5pLab(x, y, t, {c:c || 'csv-t', a:a || 'start'}); }
  function mark(k, v, s){ return '<g data-' + k + '="' + v + '">' + s + '</g>'; }   /* read by tests/dive-measure/08.js */
  function limb(d, w, c){ return e5pLine(d, 'e5p-sline ' + (c || 'e5p-teals'), w || 7); }

  /* Lithium: a blood tube that is also the scale, 130 units of height for each 1 mEq/L. Every zone edge is worked out from its level */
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

  /* Antipsychotic movement side effects: five equal time blocks, a bar over the blocks the text names */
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

  /* Alcohol withdrawal: a seesaw (why), then bars on a true hour scale (when): 3.4 units = 1 hour */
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

  /* Assess, act or call: danger goes left (act), everything else goes right, in four steps */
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

  /* Maslow with the ABCs as the lowest course. One rule gives the width at every height, so the sides are straight */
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

  /* The six judgment steps: the same dots become a pattern, a ranking, a plan, an act and a result. The arrow back goes to step 3 */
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

  /* Vital signs over 6 hours: each row has its own axis with two marked values; the points are worked out from them */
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

  /* A bowtie drawn as one: two wings and a knot. 1 = the knot first */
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

  /* Positions: side views of a bed. The back section turns on the hip, and its angle is the angle in the words.
   * Side-lying clients face the viewer: on the left side the head is on the viewer's right, on the right side it is on the viewer's left */
  CSV_DRAW['dd-nclex-10'] = function(f){
    var s = '', y = 0, r = Math.PI / 180;
    function frame(y0){ return e5pLine('M14 ' + y0 + ' V' + (y0 + 12) + ' M146 ' + y0 + ' V' + (y0 + 12), 'e5p-line', 4) + e5pDot(14, y0 + 14, 4, 'e5p-deep') + e5pDot(146, y0 + 14, 4, 'e5p-deep') + e5pLine('M10 ' + (y0 + 3) + ' H150', 'e5p-line', 4); }
    /* back: degrees the head end is up; legs: degrees the legs are up */
    function bed(back, legs){ var PX = 74, PY = 64, c = Math.cos(back * r), n = Math.sin(back * r), lc = Math.cos(legs * r), ln = Math.sin(legs * r);
      function b(u, v){ return n1(PX - u * c + v * n) + ' ' + n1(PY - u * n - v * c); } function l(u, v){ return n1(PX + u * lc - v * ln) + ' ' + n1(PY - u * ln - v * lc); }
      var h = b(51, 13).split(' ');
      return frame(72) + e5pLine('M' + PX + ' ' + PY + ' H150', 'e5p-mline', 7) + '<g data-hob="' + back + '">' + e5pLine('M' + PX + ' ' + PY + ' L' + b(62, 0), 'e5p-mline', 7) + '</g>' + (legs ? e5pShape('M92 60 L146 60 V' + n1(PY - 64 * ln) + ' Z', 'ddp-bone') : '') +
        '<g data-legs="' + legs + '">' + limb('M' + l(2, 10) + ' L' + l(70, 10), 11) + '</g>' + limb('M' + l(69, 12) + ' L' + l(69, 19), 8) + limb('M' + b(-2, 11) + ' L' + b(34, 11), 15) + e5pDot(h[0], h[1], 10, 'e5p-teal') + limb('M' + b(30, 20) + ' L' + b(8, 21), 5, 'e5p-softs'); }
    /* lying on one side, face to the viewer; head at the right (1) or the left (-1) */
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

  /* Aging and drugs: two bodies as tanks. Same number of water-soluble dots, less water */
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

  /* Delirium, dementia, depression: what happens to the line, against the client's own baseline (dashed) */
  CSV_DRAW['dd-gero-8'] = function(f){
    var s = '', H = 102, C = ['M16 34 H40 C46 34 46 70 53 70 C60 70 60 44 68 44 C76 44 76 73 85 73 C94 73 93 48 102 48 C111 48 110 70 120 70 C128 70 130 52 142 54', 'M16 34 C60 40 110 58 142 72', 'M16 34 C30 36 38 66 54 67 C90 69 120 66 142 67', 'M16 34 C50 39 74 46 90 51 C96 53 96 74 103 74 C110 74 110 62 117 62 C125 62 126 76 142 74'];
    f.rows.forEach(function(r, i){ var y = 4 + i * (H + 6), hot = i === 0 || i === 3;
      s += e5pIn(i * 2, csvRect(4, y, 352, H, hot ? 'ddp-coralbg' : 'e5p-bg', 14)) + T(14, y + 20, i === 2 ? f.mood : f.think, 'csv-tb');
      s += at(0, y, csvRect(14, 26, 134, 54, 'e5p-white', 4) + '<path d="M14 34 H148" class="e5p-ring"/>' + '<g data-curve="' + i + '">' + e5pLine(C[i], hot ? 'ddp-cline' : 'e5p-tline', 3.4) + '</g>' + e5pLine('M14 26 V80 H148', 'e5p-line', 2.2), i * 2 + 1);
      if (r.x) s += T(81, y + 96, r.x, 'csv-t', 'middle');
      s += csvText(166, y + 23, r.t, {fs:16, c:hot ? 'ddp-ct' : 'csv-th'}) + T(166, y + 45, r.cap); });
    return foot({h:4 + 4 * (H + 6) - 6, s:s}, f.foot);
  };

  /* A nerve gap, twice. The pump sits in the sending nerve's own skin; the drug plugs its mouth on the gap side */
  CSV_DRAW['dd-pharm-9'] = function(f){
    function dot(x, y, w){ return '<circle cx="' + x + '" cy="' + y + '" r="4" class="e5p-oxy" data-ser="' + w + '"/>'; }
    var k = e5pTwo({a:f.a, b:f.b}, 222, [0, 0], function(x, i, d){
      var s = '', g = i ? [[46, 134], [62, 145], [70, 131], [88, 146], [96, 131], [56, 158], [88, 160], [102, 152]] : [[58, 136], [80, 148], [98, 134]];
      s += part('send' + i, e5pShape('M66 12 H98 V30 C98 54 106 58 128 64 C154 70 158 86 156 102 C155 116 146 119 136 119 H28 C14 119 8 112 8 100 C8 82 16 70 36 64 C58 58 66 54 66 30 Z', 'ddp-body'));
      s += [[38, 88], [66, 78], [84, 99]].map(function(q){ return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="12.5" class="ddp-mint"/>' + dot(q[0] - 4, q[1] - 4, 'in') + dot(q[0] + 5, q[1] - 2, 'in') + dot(q[0] - 1, q[1] + 6, 'in'); }).join('');
      /* one pocket opens into the gap */
      s += e5pShape('M47 119 C41 104 69 104 63 119 Z', 'ddp-mint') + dot(55, 114, 'out') + '<g data-go="release' + i + '">' + e5pArrow(40, 109, 40, 131, 'e5p-deep', 5) + '</g>';
      s += part('recv' + i, e5pShape('M8 180 C8 174 14 172 20 172 H150 C158 172 162 176 162 184 V220 C162 228 158 230 150 230 H20 C12 230 8 228 8 220 Z', 'ddp-body'));
      s += [34, 70, 106, 140].map(function(q, j){ var c = '<g transform="translate(' + q + ' 172)">' + part('rec' + i, e5pShape('M-9 -8 L-4 -2 H4 L9 -8 L9 3 C9 9 -9 9 -9 3 Z', 'e5p-deep')) + '</g>'; return c + (i || j === 1 ? dot(q, 164, 'bound') : ''); }).join('');
      s += g.map(function(q){ return dot(q[0], q[1], 'gap'); }).join('');
      /* the reuptake pump, through the sending nerve's edge */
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

  /* Airway cut across: R = outer edge of the muscle, m = muscle, l = lining. Each inhaler changes only one of them */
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
