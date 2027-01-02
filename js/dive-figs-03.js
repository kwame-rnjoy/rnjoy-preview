"use strict";
(function(){
  var at = ddpAt, foot = ddpFoot, part = ddpPart, point = ddpPoint;
  function n(v){ return Math.round(v * 10) / 10; }
  function two(a, b){ return {h:a.h + b.h + 12, s:a.s + '<g transform="translate(0 ' + (a.h + 12) + ')">' + b.s + '</g>'}; }
  /* a numbered spot: coral = high pressure, deep teal = low pressure */
  function spot(x, y, t, hot){ return e5pDot(x, y, 12, 'e5p-white') + e5pDot(x, y, 10.5, hot ? 'ddp-coralhead' : 'e5p-teal') + csvText(x, y + 5.3, t, {fs:15, a:'middle', c:'csv-tw'}); }
  function bar(y, t, hot, h){ return csvRect(4, y, 352, h || 28, hot ? 'ddp-coralhead' : 'e5p-teal', 10) + csvText(180, y + 20, t, {fs:16, a:'middle', c:'csv-tw'}); }
  /* wide-complex tachycardia: a peak every 40 (two large boxes) from r0 */
  function vt(w, b, r0){ var p = 'M-90 ' + b, x; for (x = r0 - 90; x < w + 40; x += 40) p += ' L' + x + ' ' + b + ' L' + (x + 5) + ' ' + (b - 16) + ' L' + (x + 7) + ' ' + (b - 17) + ' L' + (x + 10) + ' ' + (b - 33) + ' L' + (x + 16) + ' ' + (b + 3) + ' C' + (x + 20) + ' ' + (b + 6) + ' ' + (x + 22) + ' ' + (b + 13) + ' ' + (x + 27) + ' ' + (b + 13) + ' C' + (x + 32) + ' ' + (b + 13) + ' ' + (x + 33) + ' ' + b + ' ' + (x + 40) + ' ' + b; return p; }

  /* Shock: one loop four times. Heart (pump) on the left, tank on the right, flow clockwise: heart, top pipe, tank, bottom pipe, heart */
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

  /* Ventilator: client, tube with cuff, Y-piece, two hoses; each number sits where that cause is found */
  CSV_DRAW['dd-crit-4'] = function(f){
    var s = '';
    s += e5pIn(0, e5pShape('M97 78 V96 C92 106 62 106 46 116 C34 124 30 140 30 160 V252 H194 V160 C194 140 190 124 178 116 C162 106 132 106 127 96 V78 Z', 'ddp-body') + e5pDot(112, 54, 32, 'ddp-body'));
    /* the pleural space on the client's left, with that lung pulled in; lungs, windpipe and its two branches */
    s += e5pIn(1, part('pleura', e5pShape('M128 128 C156 116 180 150 180 214 C180 232 158 228 130 216 Z', 'ddp-coral')) + e5pShape('M96 128 C68 116 44 150 44 214 C44 232 66 228 94 216 Z', 'ddp-mint') + e5pShape('M128 136 C146 132 156 160 155 194 C154 210 142 212 130 208 Z', 'ddp-mint'));
    s += e5pIn(1, part('spasm', e5pLine('M142 174 L149 194 M142 174 L138 200', 'ddp-cline', 3.5)) + e5pLine('M80 174 L64 196 M80 174 L84 202', 'e5p-line', 11) + e5pLine('M112 70 V146 M112 146 L80 174 M112 146 L142 174', 'e5p-line', 19) + e5pLine('M80 174 L64 196 M80 174 L84 202', 'e5p-wline', 7) + '<g data-m="airway">' + e5pLine('M112 70 V146 M112 146 L80 174 M112 146 L142 174', 'e5p-wline', 15) + '</g>');
    s += e5pIn(2, part('mucus', e5pDot(92, 163, 5, 'ddp-coral') + e5pDot(85, 170, 4, 'ddp-coral')));
    s += e5pIn(2, part('cuff', '<ellipse cx="112" cy="112" rx="7.6" ry="9" class="ddp-fluid"/>') + '<g data-m="tube">' + part('tube', e5pLine('M112 130 V74 C112 62 118 60 128 60 H176', 'e5p-tline', 6)) + '</g>');
    /* Y-piece and hoses */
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

  /* ARDS: one healthy and one flooded sac over a blood vessel (flow left to right), then sacs at the end of a breath */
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
    /* three sacs on one small airway: a healthy one and two sick ones */
    var B = e5pTwo({a:f.c, b:f.d}, 90, [1, 0], function(x, i, d){ var c = x + 86, k = i ? 21 : 9, s = '';
      s += e5pLine('M' + c + ' 36 V54 M' + c + ' 54 L' + (c - 48) + ' 78 M' + c + ' 54 V88 M' + c + ' 54 L' + (c + 48) + ' 78', 'e5p-line', 9) + e5pLine('M' + c + ' 32 V54 M' + c + ' 54 L' + (c - 48) + ' 78 M' + c + ' 54 V88 M' + c + ' 54 L' + (c + 48) + ' 78', 'e5p-wline', 4);
      s += e5pDot(c - 50, 88, 22, 'ddp-body') + '<g data-m="peep' + i + '">' + [[0, 92], [50, 88]].map(function(q){ return i ? e5pDot(c + q[0], q[1], k, 'ddp-mint') : e5pShape('M' + (c + q[0] - 12) + ' ' + (q[1] - 4) + ' q5 -7 11 -2 q8 -5 12 3 q5 7 -2 10 q-4 6 -10 1 q-9 4 -11 -4 q-5 -4 0 -8 Z', 'ddp-coralsoft'); }).join('') + '</g>';
      if (i) s += [[0, 92], [50, 88]].map(function(q){ return e5pArrow(c + q[0] + 2, q[1], c + q[0] + 15, q[1], 'e5p-teal', 4) + e5pArrow(c + q[0] - 2, q[1], c + q[0] - 15, q[1], 'e5p-teal', 4); }).join('');
      return e5pIn(d, s); });
    return foot(two(A, B), f.foot);
  };

  /* ABG gauges. Each gauge is a true scale 84 high: pH 7.0 to 7.8, CO2 10 to 70, HCO3 10 to 38, so the three normal middles line up */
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

  /* Unstable rhythms: one big beat, then three strips. Peaks stand on large lines: 140 (7 boxes) and 40 (2 boxes) apart */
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

  /* Raised ICP: the same skull twice, then the bed: head section drawn at 30 degrees, and two necks */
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
    /* bed: pivot at 150,150. Along the backrest (-cos 30, -sin 30); up from it (sin 30, -cos 30) */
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
    /* two necks from the front */
    function neck(x, turn){ var z = e5pShape('M-11 8 V38 C-16 44 -34 44 -36 56 H36 C34 44 16 44 11 38 V8 Z', 'ddp-body') + '<g' + (turn ? ' transform="rotate(28 0 20)"' : '') + '>' + e5pDot(0, 2, 19, 'ddp-body') + e5pDot(-6, 0, 1.8, 'e5p-deep') + e5pDot(6, 0, 1.8, 'e5p-deep') + '</g>';
      z += e5pLine('M-6 25 V54', 'e5p-tline', 4.5) + (turn ? e5pLine('M8 25 C3 32 11 36 6 42 V54', 'ddp-cline', 2.4) : e5pLine('M6 25 V54', 'e5p-tline', 4.5)); return '<g transform="translate(' + x + ' 30) scale(.9)">' + z + '</g>'; }
    b += neck(214, 0) + neck(304, 1) + e5pLab(214, 96, f.mid, {c:'csv-th'}) + e5pLab(304, 96, f.turn, {c:'ddp-ct'});
    var B = {h:194, s:e5pIn(4, csvRect(4, 0, 352, 190, 'e5p-bg', 18)) + e5pIn(5, b)}, o = two(A, B);
    o.s += csvText(180, o.h + 20, f.cpp, {fs:16, a:'middle', c:'csv-th'}) + csvText(180, o.h + 40, f.cpp2, {fs:15, a:'middle'}); o.h += 46;
    return foot(o, f.foot);
  };

  /* Rule of nines: every part carries its share (data-pct); the test adds them up */
  CSV_DRAW['dd-crit-10'] = function(f){
    /* on the back, the trunk's 18 includes the buttocks, so its edge is the buttock fold */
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

  /* Coronary artery cut lengthwise (blood flows left to right) on a band of heart muscle, with the ECG beside it */
  CSV_DRAW['dd-medsurg-1'] = function(f){
    var s = '', y = 4;
    f.rows.forEach(function(r, i){ var H = i ? 142 : 124, a = y + (i ? 52 : 34), g = '';
      s += e5pIn(i * 2, csvRect(4, y, 352, H, i ? 'ddp-coralbg' : 'e5p-bg', 16)) + csvText(14, y + 21, r.t, {fs:16, c:i ? 'ddp-ct' : 'csv-th'}) + (r.s ? csvText(14, y + 40, r.s, {fs:15, c:'csv-tb'}) : '');
      g += csvRect(12, a, 160, 38, 'e5p-white', 0);
      /* blood: full width, a thin stream past the clot, or stopped by it */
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

  /* Rhythms matched to the action. No rates are stated here, so no box counts */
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

  /* Oxygen curve worked out from the standard formula. x: 27 to 110 mmHg, y: 50% to 100% */
  CSV_DRAW['dd-medsurg-3'] = function(f){
    function S(p){ return 100 / (1 + 23400 / (p * p * p + 150 * p)); } function X(p){ return n(56 + (p - 26.8) * 3.35); } function Y(v){ return n(30 + (100 - v) * 3.7); }
    var s = '', d = '', p; for (p = 26.8; p <= 112; p += 1.2) d += (d ? ' L' : 'M') + X(p) + ' ' + Y(S(p));
    s += e5pIn(0, csvRect(56, Y(90), 288, Y(50) - Y(90), 'ddp-coralbg', 0) + csvRect(56, Y(100), 288, Y(95) - Y(100), 'e5p-soft', 0).replace('<rect', '<rect data-m="norm"'));
    s += csvText(68, 22, f.norm, {fs:15, c:'csv-th'});
    s += e5pIn(1, '<path data-m="ninety" d="M56 ' + Y(90) + ' H344" class="e5p-ring"/>' + e5pLine('M56 26 V' + Y(50) + ' H346', 'e5p-line', 2.4));
    [100, 90, 50].forEach(function(v, i){ s += csvText(51, Y(v) + 5, f.ticks[i], {fs:15, a:'end', c:'csv-tb'}); });
    s += csvText(28, 130, f.y, {fs:15, a:'middle', c:'csv-tb'}) + csvText(200, Y(50) + 20, f.x, {fs:15, a:'middle', c:'csv-tb'});
    /* two steps of the same width, 20 mmHg */
    function step(a, hot, id){ var b = a - 20, c = hot ? 'ddp-cline' : 'e5p-tline'; return '<path data-m="' + id + '" d="M' + X(a) + ' ' + Y(S(a)) + ' H' + X(b) + ' V' + Y(S(b)) + '" class="' + c + '" style="stroke-width:3.5"/>'; }
    s += e5pIn(3, step(100, 0, 'flat') + step(60, 1, 'steep')) + e5pIn(2, '<path data-m="curve" d="' + d + '" class="ddp-trace" style="stroke-width:4"/>') + e5pIn(4, e5pDot(X(60), Y(S(60)), 5, 'ddp-coral') + e5pDot(X(40), Y(S(40)), 5, 'ddp-coral') + e5pDot(X(100), Y(S(100)), 5, 'e5p-teal') + e5pDot(X(80), Y(S(80)), 5, 'e5p-teal'));
    s += csvText(130, 112, f.steep, {fs:15, c:'ddp-ct'}) + csvText(X(90) + 14, 64, f.flat, {fs:15, a:'middle', c:'csv-th'});
    /* the two equal drops, along the bottom */
    var q = Y(50) - 12; s += e5pIn(5, '<g data-m="d1">' + e5pArrow(X(60), q, X(40), q, 'ddp-coral', 6) + '</g><g data-m="d2">' + e5pArrow(X(100), q, X(80), q, 'e5p-teal', 6) + '</g>') + e5pLab((X(40) + X(100)) / 2 + 10, q - 42, f.same);
    var y = Y(50) + 32;
    [f.early, f.late].forEach(function(c, i){ var x = i ? 184 : 4; s += e5pIn(6 + i, csvRect(x, y, 172, 106, 'ddp-coralbox', 12)) + csvText(x + 86, y + 21, c.t, {fs:16, a:'middle', c:'ddp-ct'}) + csvText(x + 86, y + 42, c.l, {fs:15, a:'middle', lh:18.5}); });
    return foot({h:y + 106, s:s}, f.foot);
  };

  /* ROME: a seesaw (opposite) and a platform (together). The dashed line is the normal level */
  CSV_DRAW['dd-patho-1'] = function(f){
    function ball(x, y, t, r){ return '<g data-ball="' + t + '">' + e5pDot(x, y, r, 'e5p-deep') + '</g>' + csvText(x, y + 5.5, t, {fs:15, a:'middle', c:'csv-tw'}); }
    function art(k){ return function(x, i, d){ var c = x + 86, L = c - 46, R = c + 46, M = 88, g = i ? (k ? -32 : -24) : 24, s = '', yl = M + g, yr = k ? M + g : M - g;   /* y of pH and of CO2 or HCO3 */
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

  /* Potassium: for each level, the cell's resting line under its firing line, and the ECG */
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
