"use strict";
/* Deep Dive diagrams, batch 01. Drawing code only: every word comes from data/dive-figs-01.js. Kit and rules: DIVE-DIAGRAMS-GUIDE.md */
(function(){
  var at = ddpAt, foot = ddpFoot, badge = ddpBadge, part = ddpPart, point = ddpPoint, T = csvText, I = e5pIn, S = e5pShape, L = e5pLine, D = e5pDot, A = e5pArrow, R = csvRect;
  function r1(n){ return Math.round(n * 10) / 10; }
  /* a small teal tag with white words, centered on x */
  function tag(x, y, w, t, c){ return R(x - w / 2, y, w, 24, c || 'e5p-teal', 12) + T(x, y + 17, t, {fs:15, a:'middle', c:'csv-tw'}); }

  /* Clotting: a cut vessel in three steps, then the two routes as beads that meet at factor X */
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

  /* Preload, afterload, contractility: one ventricle (cut open) filling, pushing, squeezing */
  CSV_DRAW['dd-ap-2'] = function(f){
    var out = e5pThree(f.cols, 132, [0, 0, 0], function(x, i, d){
      var s = '', k = [1.06, .92, .78][i], w = [7, 10, 13][i];
      function q(n){ return r1(n * k); }
      /* the way in (from the atrium) on the right, the way out (the aorta) on the left */
      var IN = 'M' + q(-29) + ' -14 C' + q(-38) + ' ' + q(14) + ' ' + q(-20) + ' ' + q(44) + ' 0 ' + q(48) + ' C' + q(20) + ' ' + q(44) + ' ' + q(38) + ' ' + q(14) + ' ' + q(29) + ' -14 Z';
      s += S('M4 -52 L4 -14 H' + Math.max(24, q(29)) + ' L30 -52 Z', 'e5p-soft') + S('M-25 -54 H-5 V-14 H-25 Z', 'e5p-soft');
      s += part('room-' + i, S(IN, 'e5p-soft')) + part('wall-' + i, L('M' + q(-29) + ' -14 C' + q(-38) + ' ' + q(14) + ' ' + q(-20) + ' ' + q(44) + ' 0 ' + q(48) + ' C' + q(20) + ' ' + q(44) + ' ' + q(38) + ' ' + q(14) + ' ' + q(29) + ' -14', 'e5p-line', w));
      s += L('M0 -52 V-15 M31 -52 L' + Math.max(24, q(29)) + ' -15', 'e5p-line', 3) + L('M-27 -54 V-15', 'e5p-line', 3);
      if (i === 1) s += part('tight', S('M-27 -54 C-16 -48 -16 -38 -27 -32 Z M0 -54 C-13 -48 -13 -38 0 -32 Z', 'ddp-coral'));
      /* valves: shut = a line across, open = two flaps */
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

  /* Capillary: push and pull at each end; then four ways the balance tips */
  CSV_DRAW['dd-ap-3'] = function(f){
    var s = '', a = 94, b = 132, j;
    s += I(0, S('M4 ' + a + ' H356 V' + b + ' H4 Z', 'e5p-white') + part('cap-top', '<path d="M4 ' + a + ' H356" class="e5p-line" style="stroke-width:5;stroke-dasharray:15 7;stroke-linecap:butt"/>') + part('cap-low', '<path d="M4 ' + b + ' H356" class="e5p-line" style="stroke-width:5;stroke-dasharray:15 7;stroke-linecap:butt"/>'));
    for (j = 0; j < 8; j++) s += I(1, D(118 + (j % 4) * 41, j < 4 ? 105 : 121, 5, 'e5p-deep'));
    s += T(14, 27, f.art, {fs:15.5, c:'csv-tb'}) + T(346, 27, f.vein, {fs:15.5, a:'end', c:'csv-tb'}) + T(14, 46, f.pushw, {fs:15, c:'csv-th'}) + T(346, 46, f.pullw, {fs:15, a:'end', c:'csv-th'});
    /* lengths: push 52 then 16, pull 30 at both ends */
    s += I(2, part('push-art', A(40, 110, 40, 54, 'e5p-teal', 12)) + part('pull-art', A(76, 74, 76, 104, 'ddp-body', 11)));
    s += I(3, part('push-vein', A(284, 104, 284, 84, 'e5p-teal', 12)) + part('pull-vein', A(320, 74, 320, 104, 'ddp-body', 11)));
    s += T(180, 72, f.flow, {fs:15, a:'middle', c:'csv-tm'}) + I(4, A(134, 82, 226, 82, 'e5p-muted', 4));
    /* lymph: a blind end that takes up the extra fluid */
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

  /* The thyroid loop on a head seen from the side, then three lab patterns against the normal band */
  CSV_DRAW['dd-ap-4'] = function(f){
    var s = '';
    s += I(0, S('M58 206 L62 178 C50 178 37 177 36 168 C34 162 37 158 35 154 C31 152 33 148 34 146 C29 145 31 140 33 136 C27 135 20 132 23 127 C27 119 33 110 33 98 C33 58 62 34 98 34 C140 34 162 62 160 98 C158 126 147 140 143 156 C141 172 146 190 152 206 Z', 'ddp-body'));
    s += I(1, S('M46 92 C42 62 72 44 98 46 C130 46 150 66 149 92 C148 108 136 114 124 112 C118 122 106 120 102 113 C94 116 84 112 76 110 C60 112 48 106 46 92 Z', 'e5p-soft') + L('M62 66 C72 72 70 82 62 86 M86 52 C90 64 84 74 92 82 M116 52 C112 64 120 72 114 84 M138 74 C130 78 130 88 138 94', 'e5p-tline', 2.4));
    s += I(2, part('hypo', '<ellipse cx="92" cy="104" rx="12" ry="8" class="e5p-teal"/>') + L('M89 111 L86 121', 'e5p-tline', 4) + part('pit', '<ellipse cx="85" cy="127" rx="9" ry="7" class="e5p-deep"/>') + part('thy', '<path d="M66 184 C58 182 58 202 68 202 C77 200 76 184 66 184 Z" class="e5p-teal"/>'));
    /* names, then the signals down and the "off" signal back up */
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

  /* The liver in the body (client's right = viewer's left), fed by the portal vein; each badge sits where the sign shows */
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

  /* Calcium: PTH from the parathyroids acts on bone and kidney; the kidney's calcitriol acts on the gut; all three refill the blood */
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
    /* spikes: many when calcium is low, few when it is high */
    [f.lo, f.hi].forEach(function(p, i){
      var x = i ? 184 : 4, n = i ? 2 : 9, g = 152 / n, d = 'M' + (x + 10) + ' ' + (y + 66), j, c;
      for (j = 0; j < n; j++) { c = x + 10 + g * (j + .5); d += ' H' + r1(c - 4) + ' L' + r1(c) + ' ' + (y + 32) + ' L' + r1(c + 3) + ' ' + (y + 72) + ' L' + r1(c + 5) + ' ' + (y + 66); }
      out.s += I(i + 7, R(x, y, 172, 78, 'ddp-coralbg', 14) + part('nerve-' + i, '<path d="' + d + ' H' + (x + 162) + '" class="ddp-trace" style="stroke-width:2.2"/>')) + T(x + 86, y + 21, p.t, {fs:15.5, a:'middle', c:'ddp-ct'}) + e5pLab(x + 86, y + 98, p.cap, {c:'csv-t'});
    });
    return foot({h:y + 122, s:out.s}, f.foot);
  };

  /* Autonomic nerves: one body in the middle; each row's line ends on its organ */
  CSV_DRAW['dd-ap-8'] = function(f){
    var s = '', H = 316, TP = 52;
    [0, 1].forEach(function(i){ var x = i ? 230 : 4; s += I(i, R(x, 4, 126, 40, i ? 'e5p-teal' : 'e5p-deep', 12)) + T(x + 63, 21, f[i ? 'b' : 'a'].t, {fs:15, a:'middle', c:'csv-tw'}) + T(x + 63, 38, f[i ? 'b' : 'a'].sub, {fs:15, a:'middle', c:'csv-tw'}) + I(i, R(x, TP, 126, H, 'e5p-bg', 14)); });
    s += I(1, S('M171 76 V88 C168 96 146 96 142 106 C137 118 135 170 134 232 L133 268 H144 L150 176 C152 210 150 240 148 262 V362 H212 V262 C210 240 208 210 210 176 L216 268 H227 L226 232 C225 170 223 118 218 106 C214 96 192 96 189 88 V76 Z', 'ddp-body') + '<ellipse cx="180" cy="54" rx="19" ry="25" class="ddp-body"/>');
    s += I(2, [172, 188].map(function(x){ return part('eye', D(x, 52, 4, 'e5p-deep')); }).join('') + L('M175 66 C178 68 182 68 185 66', 'e5p-line', 1.8));
    s += I(2, part('airway', L('M180 90 V120 M180 120 L168 134 M180 120 L192 134', 'e5p-line', 5)) + S('M172 112 C160 108 154 128 155 150 C160 154 170 152 173 144 Z M188 112 C200 108 206 128 205 150 C203 154 200 152 198 150 L188 138 Z', 'ddp-mint') + part('airway', L('M180 90 V120 L170 132 M180 120 L190 132', 'e5p-tline', 4)));
    s += I(2, part('heart', S('M184 172 C172 164 170 152 176 148 C181 145 184 148 185 152 C188 147 194 147 197 152 C200 160 194 166 184 172 Z', 'e5p-deep')));
    s += I(2, part('gut', L('M162 212 H194 C203 212 203 224 194 224 H166 C157 224 157 236 166 236 H194 C203 236 203 248 194 248 H172', 'e5p-sline e5p-teals', 7)) + part('bladder', S('M168 300 C166 284 194 284 192 300 C192 314 184 318 180 324 C176 318 168 314 168 300 Z', 'e5p-gold')) + part('vessel', L('M146 120 C142 150 141 200 139 256', 'e5p-tline', 3.4)));
    function ico(k, i, x, y){   /* k: the row, i: 0 sympathetic, 1 parasympathetic */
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

  /* Oxygen: air, air sac, blood, heart, tissue. Badges mark the five links */
  CSV_DRAW['dd-ap-9'] = function(f){
    function flat(d){ return '<path d="' + d + '" class="e5p-line" style="stroke-width:27;stroke-linecap:butt"/><path d="' + d + '" class="e5p-sline e5p-softs" style="stroke-width:21;stroke-linecap:butt"/>'; }
    var s = '', V = 'M4 176 C44 176 54 166 72 156 C96 140 128 140 150 156 C168 168 184 168 206 160';
    s += I(0, part('sac', S('M100 12 V46 C78 46 62 62 62 86 C62 112 84 130 111 130 C138 130 160 112 160 86 C160 62 144 46 122 46 V12', 'ddp-body')));
    s += I(1, part('vein-in', flat(V)) + part('to-tissue', flat('M246 168 C264 190 276 196 300 196 H356')));
    s += I(2, part('heart', '<g transform="translate(226 146) scale(1.25)">' + S('M0 28 C-19 15 -29 4 -29 -8 C-29 -19 -21 -26 -13 -26 C-7 -26 -2 -22 0 -17 C2 -22 7 -26 13 -26 C21 -26 29 -19 29 -8 C29 4 19 15 0 28 Z', 'e5p-teal') + '</g>'));
    /* oxygen: pale dots with an edge. Blood coming back still carries some, after the sac the carriers are full */
    function o2(x, y){ return D(x, y, 4, 'e5p-oxy'); }
    function rbc(x, y, full){ return '<ellipse cx="' + x + '" cy="' + y + '" rx="10" ry="7" class="e5p-deep"/>' + (full ? o2(x - 5, y - 1) + o2(x + 5, y - 1) : o2(x, y - 1)); }
    s += I(3, [[94, 70], [126, 66], [84, 92], [138, 90], [111, 84], [98, 108], [126, 108]].map(function(q){ return o2(q[0], q[1]); }).join(''));
    s += I(4, part('empty', rbc(20, 176) + rbc(48, 171)) + part('full', rbc(164, 163, 1) + rbc(278, 193, 1) + rbc(304, 197, 1) + rbc(330, 197, 1)));
    s += I(5, part('air-in', A(111, 14, 111, 56, 'e5p-teal', 8)) + part('cross', A(111, 118, 111, 150, 'e5p-teal', 8)));
    /* tissue cells, fed from the vessel */
    s += I(6, [[282, 138], [312, 128], [338, 146]].map(function(q){ return part('tissue', D(q[0], q[1], 16, 'ddp-body')) + D(q[0], q[1], 5, 'e5p-teal'); }).join('') + part('deliver', A(312, 184, 312, 152, 'e5p-teal', 8)));
    s += T(312, 100, f.tissue, {fs:15, a:'middle', c:'csv-tb'}) + T(132, 26, f.air, {fs:15, c:'csv-tb'}) + point(186, 62, f.sac, 184, 62, 154, 72, 'sac', {a:'start'}) ;
    [[86, 26], [26, 148], [138, 124], [188, 190], [226, 140]].forEach(function(q, i){ s += I(i + 4, part('link-' + (i + 1), badge(q[0], q[1], f.rows[i].n, 11))); });
    var out = e5pOne(214, 0, s), y = 232;
    f.rows.forEach(function(r, i){ out.s += I(i + 5, badge(18, y + 7, r.n, 11)) + T(38, y + 12, r.t, {fs:15, c:'csv-th'}) + T(38, y + 31, r.cap, {fs:15, c:r.ok ? 'csv-t' : 'ddp-ct'}); y += 45; });
    return foot({h:y - 4, s:out.s}, f.foot);
  };

  /* The nephron as one tube, drawn in order: each piece starts where the last one ends */
  CSV_DRAW['dd-ap-10'] = function(f){
    var s = '', SEG = ['M78 62 C92 62 86 34 101 34 C117 34 106 84 122 84 C138 84 128 40 143 40 C156 40 156 66 156 92', 'M156 92 V204 C156 224 182 224 182 204 V176', 'M182 176 V92', 'M182 92 C182 62 188 44 202 44 C218 44 210 84 227 84 C244 84 236 52 256 52 H286', 'M286 52 C298 52 300 60 300 74 V258'], W = [14, 9, 17, 14, 18];
    function line(d, w, c){ return '<path d="' + d + '" class="' + c + '" style="stroke-width:' + w + ';stroke-linecap:butt"/>'; }
    s += I(0, S('M4 124 H356 V248 C356 258 350 266 340 266 H20 C10 266 4 258 4 248 Z', 'e5p-soft')) + T(14, 144, f.salty, {fs:15, c:'csv-tb'});
    s += I(1, line('M4 62 H34', 9, 'e5p-line') + part('cup', L('M74 46 C58 30 30 36 28 62 C30 88 58 94 74 78', 'e5p-line', 5)) + part('tuft', L('M34 62 C40 46 54 46 52 56 C50 66 40 60 46 74 C54 82 64 72 58 64 C54 56 66 52 66 62', 'e5p-tline', 5)));
    SEG.forEach(function(d, i){ s += I(i + 1, part('seg-' + i, line(d, W[i] + 5, 'e5p-line') + line(d, W[i], 'e5p-wline'))); });
    s += I(6, part('urine', A(300, 228, 300, 256, 'e5p-gold', 8)));
    /* what moves, and which way: out of the tube = back to the blood */
    s += I(3, part('take-1', A(122, 86, 122, 114, 'e5p-teal', 9))) + I(4, part('take-3', A(192, 140, 222, 140, 'e5p-teal', 9)));
    s += I(5, part('take-adh', A(290, 212, 260, 212, 'e5p-teal', 9)) + part('take-na', A(310, 102, 338, 102, 'e5p-teal', 8)) + part('lose-k', A(338, 168, 310, 168, 'ddp-coral', 8)));
    s += e5pLab(202, 167, f.nakcl, {a:'start', c:'csv-t'}) + e5pLab(254, 208, f.water, {a:'end', c:'csv-t'}) + T(348, 88, f.na, {fs:15, a:'end', c:'csv-t'}) + T(348, 154, f.k, {fs:15, a:'end', c:'ddp-ct'});
    /* a cross marks where each diuretic blocks */
    [[182, 104], [214, 64], [300, 132]].forEach(function(q, i){ s += I(7, part('block-' + (i + 2), e5pPart('cross', q[0], q[1], .3))); });
    s += I(3, badge(62, 22, f.rows[0].n, 10) + badge(96, 102, f.rows[1].n, 10) + badge(182, 134, f.rows[2].n, 10) + badge(227, 107, f.rows[3].n, 10) + badge(300, 192, f.rows[4].n, 10));
    var out = e5pOne(262, 0, s), y = 292;
    f.rows.forEach(function(r, i){ var l = e5pFit(r.cap, 318, 15);
      out.s += I(i + 4, badge(18, y - 5, r.n, 11)) + T(38, y, r.t, {fs:15, c:'csv-th'}) + (r.drug ? e5pPart('cross', 222, y - 5, .24) + T(234, y, r.drug, {fs:15, c:'ddp-ct'}) : '') + T(38, y + 19, l, {fs:15, lh:18}); y += 26 + l.length * 18; });
    return foot({h:y - 16, s:out.s}, f.foot);
  };

  /* Drug levels. One dose each half-life, worked out from one rule; level 1 = the steady trough */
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

  /* Digoxin and potassium share one site on the outside of the pump: normal potassium, then low */
  CSV_DRAW['dd-pharm-4'] = function(f){
    var s = '', y = 0;
    /* the pump in the cell's wall; its slot for potassium is on the outside (top). Both arrows run through it */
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

  /* Insulin: four rows on one 24-hour axis. Times are typical mid-range values, and the words say that they vary */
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
