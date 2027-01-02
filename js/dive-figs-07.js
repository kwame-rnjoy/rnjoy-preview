"use strict";
(function(){
  var at = ddpAt, foot = ddpFoot, lead = ddpLead, badge = ddpBadge;
  function r1(n){ return Math.round(n * 10) / 10; }
  function m(name, s){ return '<g data-m="' + name + '">' + s + '</g>'; }   /* named so tests/dive-measure/07.js can measure it */
  function arr(name, a, b, c, d, cl, w){ return m(name, e5pArrow(a, b, c, d, cl || 'e5p-deep', w || 7)); }
  /* one small person, 11 wide and 16 tall */
  function man(x, y, c, name, k){ return '<path data-m="' + (name || 'man') + '" transform="translate(' + r1(x) + ' ' + r1(y) + ')' + (k ? ' scale(' + k + ')' : '') + '" d="M0 -9 A3.6 3.6 0 1 1 -.01 -9 Z M-5.5 7 C-5.5 1 -3.5 -.6 0 -.6 C3.5 -.6 5.5 1 5.5 7 Z" class="' + c + '"' + (/body|mint/.test(c) ? ' style="stroke-width:1.5"' : '') + '/>'; }
  function head(x, y, t, c){ return csvText(x, y, t, {fs:16, a:'middle', c:c || 'csv-th'}); }
  function dot(x, y, r, c, name){ return m(name, e5pDot(r1(x), r1(y), r, c)); }

  /* Research designs: three questions, each answered by a picture */
  CSV_DRAW['dd-ebp-1'] = function(f){
    var s = '';
    function q(y, i){ return badge(16, y - 5, f.n[i]) + csvText(34, y, f.q[i], {fs:16, c:'csv-th'}); }
    s += q(17, 0) + e5pIn(0, csvRect(4, 28, 172, 66, 'e5p-bg', 14) + csvRect(184, 28, 172, 66, 'e5p-bg', 14));
    s += e5pPart('bubble', 34, 62, .68) + csvText(62, 48, f.a.t, {fs:15, c:'csv-th'}) + csvText(62, 67, f.a.cap.split('\n'), {fs:15, lh:18});
    s += csvRect(194, 66, 9, 18, 'e5p-teal', 1) + csvRect(206, 54, 9, 30, 'e5p-teal', 1) + csvRect(218, 42, 9, 42, 'e5p-deep', 1) + csvText(238, 48, f.b.t, {fs:15, c:'csv-th'}) + csvText(238, 67, f.b.cap.split('\n'), {fs:15, lh:18});
    s += e5pIn(1, arr('down1', 318, 96, 318, 120)) + q(123, 1);
    f.two.forEach(function(p, i){ var x = 4 + i * 120, y = 134, c = x + 56, a = '', k;
      s += e5pIn(i + 2, csvRect(x, y, 112, 146, 'e5p-bg', 14)) + e5pLab(c, y + 18, p.t) + e5pLab(c, y + 122, p.cap, {c:'csv-th'});
      if (i < 2) { var F = [c - 36, c - 12, c + 12, c + 36], T = i ? F : [F[2], F[0], F[3], F[1]];   /* random: the lines cross. Not random: each unit stays as it is */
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

  /* Confounding: the triangle, then how random assignment spreads the third factor */
  CSV_DRAW['dd-ebp-2'] = function(f){
    var out = e5pOne(204, 0, ''), s = out.s;
    s += e5pIn(1, m('conf', csvRect(152, 36, 38, 10, 'ddp-bone', 1) + csvRect(140, 36, 13, 10, 'e5p-gold', 1) + csvRect(189, 36, 6, 10, 'ddp-coral', 1)) + e5pLine('M198 34 C206 28 196 24 204 16', 'e5p-mline', 2.4)) + csvText(212, 40, f.conf, {fs:16, c:'ddp-ct'}) + csvText(212, 58, f.confs, {fs:15, c:'csv-t'});
    /* a lighter: body, metal top, flame */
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

  /* Reliability and validity as targets, then two samples. Shots are [x, y] from the center */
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

  /* Evidence pyramid: each level has its own small picture; then the three parts of EBP */
  CSV_DRAW['dd-ebp-6'] = function(f){
    var C = 108, H = 43, T = 6, s = '', N = 6;
    function half(y){ return (y - T) * .372; }
    function W(x, y){ return e5pDot(x, y, 3.2, 'e5p-white'); }
    var out = e5pOne(T + N * H + 4, 0, '');
    f.lv.forEach(function(t, i){ var a = T + i * H + (i ? 2 : 0), b = T + (i + 1) * H, l = t.split('\n'), mid = (a + b) / 2, e = half(mid);
      s += e5pIn(i + 1, m('lv' + i, e5pShape('M' + r1(C - half(a)) + ' ' + a + ' H' + r1(C + half(a)) + ' L' + r1(C + half(b)) + ' ' + b + ' H' + r1(C - half(b)) + ' Z', i < 2 ? 'e5p-deep' : 'e5p-teal')));
      s += m('lab' + i, csvText(r1(C + half(b) + 8), mid + 5.5 - (l.length - 1) * 9 + (i ? 0 : 3), l, {fs:15, c:i ? 'csv-t' : 'csv-tb', lh:18}));
      var q = '';
      if (i === 0) q = W(C, a + 20) + W(C - 5, a + 32) + W(C + 5, a + 32);                                                                  /* many studies together */
      if (i === 1) q = e5pLine('M' + C + ' ' + (mid - 13) + ' V' + (mid - 4) + ' M' + C + ' ' + (mid - 4) + ' L' + (C - 10) + ' ' + (mid + 8) + ' M' + C + ' ' + (mid - 4) + ' L' + (C + 10) + ' ' + (mid + 8), 'e5p-wline', 2.4) + W(C - 10, mid + 12) + W(C + 10, mid + 12);
      if (i === 2) q = man(C - 18, mid + 1, 'e5p-white') + man(C - 5, mid + 1, 'e5p-white') + e5pLine('M' + (C + 5) + ' ' + (mid - 12) + ' V' + (mid + 12), 'e5p-wline', 2) + man(C + 16, mid + 1, 'e5p-white');
      if (i === 3) q = e5pArrow(C - 34, mid - 6, C + 34, mid - 6, 'e5p-white', 4) + e5pArrow(C + 34, mid + 8, C - 34, mid + 8, 'e5p-white', 4);
      if (i === 4) q = '<g transform="translate(' + (C - 20) + ' ' + mid + ') scale(.46)">' + E5P_PART.bubble('e5p-white') + '</g>' + csvRect(C + 8, mid, 6, 12, 'e5p-white', 1) + csvRect(C + 17, mid - 6, 6, 18, 'e5p-white', 1) + csvRect(C + 26, mid - 12, 6, 24, 'e5p-white', 1);
      if (i === 5) q = '<g transform="translate(' + C + ' ' + mid + ') scale(.5)">' + E5P_PART.person('e5p-white') + '</g>';
      s += e5pIn(i + 1, q); });
    s += e5pIn(8, arr('up', 20, 168, 68, 39, 'e5p-deep', 6)) + csvText(12, 27, f.up, {fs:15, c:'csv-th'});
    var y = out.h + 26; s += head(180, y, f.t2);
    /* three circles; the middle is where all three meet */
    var K = [[122, y + 62], [238, y + 62], [180, y + 122]], R = 52, RX = 78;
    s += K.map(function(k, i){ return e5pIn(6 + i, '<ellipse data-m="c' + i + '" cx="' + k[0] + '" cy="' + k[1] + '" rx="' + RX + '" ry="' + R + '" class="ddp-mint" style="fill-opacity:.55;stroke-width:2.4"/>'); }).join('');
    s += e5pLab(88, y + 46, f.c[0]) + e5pLab(272, y + 54, f.c[1]) + e5pLab(180, y + 140, f.c[2]);
    s += e5pIn(9, m('ebp', csvRect(158, y + 76, 44, 25, 'e5p-deep', 12)) + csvText(180, y + 94, f.ebp, {fs:15, a:'middle', c:'csv-tw'}));
    return foot({h:y + 172, s:out.s + s}, f.foot);
  };

  /* Confidence intervals. Ratios on a ratio scale: 0.5, 1 and 2 are evenly spaced. data-v: the value, measured by the test */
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

  /* Risk in 100 people: four blocks of 25, so the number needed to treat can be seen */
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

  /* Bell-shaped and skewed curves. The three lines are worked out from the curve itself */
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
    /* a skewed curve: mode, median and mean from its own points */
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

  /* Two-by-two table: one dot is one person. Solid teal = right answer, coral = wrong answer */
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

  /* START: Yes always goes right to a tag, No always goes down. Tag colors stay the same in light and dark, and each tag is named */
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

  /* Quality tools on a time line, a fishbone, and the PDSA circle (clockwise) */
  CSV_DRAW['dd-lead-9'] = function(f){
    var out = e5pOne(232, 0, ''), s = out.s, y = 42;
    s += e5pIn(1, e5pLine('M16 ' + y + ' H344', 'e5p-mline', 1.6) + '<g data-m="event">' + e5pPart('warn', 180, y - 6, .62) + '</g>') + e5pLab(180, 72, f.ev, {c:'ddp-ct'});
    s += csvText(74, 26, f.a[0], {fs:15.5, a:'middle', c:'csv-th'}) + csvText(286, 26, f.b[0], {fs:15.5, a:'middle', c:'csv-th'}) + e5pLab(74, 67, f.a[1]) + e5pLab(286, 67, f.b[1]);
    s += e5pIn(2, arr('fmea', 24, y, 148, y, 'e5p-teal', 8) + arr('rca', 336, y, 212, y, 'e5p-deep', 8));
    /* the fish: bones lean back from the head, which holds the problem */
    var S = 164; s += e5pIn(3, m('spine', e5pLine('M40 ' + S + ' H258', 'e5p-line', 4)) + e5pShape('M40 ' + S + ' L16 ' + (S - 20) + ' V' + (S + 20) + ' Z', 'e5p-teal') + m('head', e5pShape('M256 ' + (S - 38) + ' C306 ' + (S - 38) + ' 340 ' + (S - 18) + ' 350 ' + S + ' C340 ' + (S + 18) + ' 306 ' + (S + 38) + ' 256 ' + (S + 38) + ' Z', 'ddp-coralsoft'))) + e5pLab(297, S - 3, f.head, {c:'ddp-on'});
    f.bones.forEach(function(t, i){ var x = i % 2 ? 222 : 122, up = i < 2 ? -1 : 1; s += e5pIn(4 + i, '<path data-m="bone" d="M' + (x - 34) + ' ' + (S + up * 38) + ' L' + x + ' ' + S + '" class="e5p-tline" style="stroke-width:3.4"/>') + csvText(x - 44, S + (up < 0 ? -44 : 54), t, {fs:15, a:'middle', c:'csv-tb'}); });
    y = out.h + 24; s += head(180, y, f.t2) + e5pIn(6, csvRect(4, y + 10, 352, 158, 'e5p-bg', 18));
    var C = 180, D = y + 89, R = 48, Q = [-135, -45, 45, 135], TX = [[62, y + 42], [298, y + 42], [298, y + 118], [62, y + 118]];
    function pt(a, r){ a *= Math.PI / 180; return [r1(C + r * Math.cos(a)), r1(D + r * Math.sin(a))]; }
    f.steps.forEach(function(p, i){ var a = pt(Q[i] + 26, R), b = pt(Q[i] + 52, R), t = Q[i] + 64, e = pt(t, R), h1 = pt(t - 15, R - 9), h2 = pt(t - 15, R + 9), c = pt(Q[i], R);
      s += e5pIn(7 + i, '<path data-m="arc' + i + '" d="M' + a + ' A' + R + ' ' + R + ' 0 0 1 ' + b + '" class="e5p-line" style="stroke-width:6;stroke-linecap:butt"/>' + m('tip' + i, e5pShape('M' + e + ' L' + h1 + ' L' + h2 + ' Z', 'e5p-deep')) + m('st' + i, badge(c[0], c[1], p[0], 16))) + csvText(TX[i][0], TX[i][1], p[1], {fs:16, a:'middle', c:'csv-th'}) + e5pLab(TX[i][0], TX[i][1] + 19, p[2], {c:'csv-t'}); });
    return foot({h:y + 168, s:s}, f.foot);
  };

  /* Closed loop: each message is an arrow from the one who speaks to the one who hears it. Then the two-challenge steps */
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

  /* Prescribing cascade, then the anticholinergic load on the body */
  CSV_DRAW['dd-gero-4'] = function(f){
    var s = '', W = 77, G = 14;
    /* two lower legs from the front: sw = swollen ankles */
    function legs(){ return [-1, 1].map(function(k){ return '<g transform="scale(' + k + ' 1)">' + e5pShape('M5 -30 C4 -14 6 -4 7 4 C2 10 2 20 5 24 C4 30 8 32 14 32 C22 32 27 30 25 26 C27 18 27 10 22 4 C25 -8 24 -20 23 -30 Z', 'ddp-body') + e5pShape('M7 0 C6 8 1 12 3 20 C1 29 5 33 14 33 C25 33 30 30 27 24 C30 14 24 8 23 0 C18 3 12 3 7 0 Z', 'ddp-coralsoft') + e5pLine('M8 26 V30 M13 27 V31 M18 27 V31 M23 26 V30', 'ddp-cline', 1.4) + '</g>'; }).join(''); }
    f.ch.forEach(function(t, i){ var x = 4 + i * (W + G), c = x + W / 2, hot = i % 2;
      s += e5pIn(i * 2, m('link' + i, csvRect(x, 4, W, 84, hot ? 'ddp-coralbox' : 'ddp-mint', 12)) + (i === 1 ? at(c, 45, legs(), i * 2) : i === 3 ? e5pPart('stand', c, 52, .95, {c:'e5p-deep', rot:14}) + e5pLine('M' + (c - 12) + ' 20 C' + (c - 6) + ' 9 ' + (c + 26) + ' 9 ' + (c + 27) + ' 21 C' + (c + 27) + ' 28 ' + (c + 20) + ' 30 ' + (c + 16) + ' 29', 'ddp-cline', 2.6) : e5pPart('bottle', c, 46, .98, {c:i ? 'e5p-deep' : 'e5p-teal'})));
      s += e5pLab(c, 106, t, {c:hot ? 'ddp-ct' : 'csv-th'}) + (i < 3 ? e5pIn(i * 2 + 1, arr('to' + i, x + W + 1, 46, x + W + G - 1, 46, 'e5p-deep', 5)) : ''); });
    var l = e5pFit(f.ask, 320, 15, true), q = 148; s += e5pIn(7, arr('ask', 133, q, 133, 128, 'e5p-teal', 8) + csvRect(4, q, 352, l.length * 18 + 14, 'e5p-teal', 10)) + csvText(180, q + 20, l, {fs:15, a:'middle', c:'csv-tw', lh:18});
    var y = q + l.length * 18 + 38; s += head(180, y, f.t2, 'ddp-ct') + e5pIn(8, csvRect(4, y + 10, 352, 196, 'e5p-bg', 18));
    var T = y + 64; f.d.forEach(function(t, i){ s += e5pIn(11 - i, m('load', csvRect(12, T + i * 38, 132, 35, 'ddp-coralbox', 8))) + csvText(78, T + 23 + i * 38, t, {fs:15, a:'middle', c:'csv-tb'}); });
    s += csvText(78, T - 13, f.load, {fs:15.5, a:'middle', c:'ddp-ct'}) + e5pIn(12, arr('toBody', 147, T + 56, 163, T + 56, 'ddp-coral', 7));
    /* the body from the front: brain, eyes, mouth, bowel, bladder */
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
