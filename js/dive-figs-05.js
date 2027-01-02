"use strict";
(function(){
  var at = ddpAt, foot = ddpFoot, part = ddpPart, point = ddpPoint, sh = e5pShape, ln = e5pLine, dot = e5pDot, arr = e5pArrow;
  /* the two-column list under a comparison: small gray heading, then one bold answer for each side */
  function pairs(y, rows){ return rows.map(function(r, i){ var t = y + i * 46; return e5pIn(i + 5, [4, 184].map(function(x, j){ return csvRect(x, t, 172, 41, 'e5p-bg', 10) + csvText(x + 86, t + 16, j && r[3] || r[0], {fs:15, a:'middle', c:'csv-tm'}) + csvText(x + 86, t + 34, r[j + 1], {fs:15.5, a:'middle', c:'csv-tb'}); }).join('')); }).join(''); }
  /* three small cards in a row: bold heading, then a short line */
  function tiles(y, h, list, c){ return list.map(function(r, i){ var x = 4 + i * 120, a = e5pFit(r[0], 104, 15, true), b = e5pFit(r[1], 106, 15); return e5pIn(i + 6, csvRect(x, y, 112, h, c || 'ddp-mint', 12) + csvText(x + 56, y + 21, a, {fs:15, a:'middle', c:'csv-tb', lh:18}) + csvText(x + 56, y + 22 + a.length * 18, b, {fs:15, a:'middle', lh:18})); }).join(''); }
  /* a hollow tube: dark edge, then the inside */
  function tube(d, w, c){ return ln(d, 'e5p-line', w + 5) + ln(d, c || 'e5p-wline', w); }
  function two(f, h, hot, art){ return e5pTwo({a:{t:f.a.t, cap:f.a.cap || ''}, b:{t:f.b.t, cap:f.b.cap || ''}}, h, hot, art); }
  function gem(x, y){ return '<rect x="' + (x - 4.5) + '" y="' + (y - 4.5) + '" width="9" height="9" rx="1.5" transform="rotate(45 ' + x + ' ' + y + ')" class="e5p-deep" data-na="1"/>'; }

  /* SIADH and DI: the same sodium in more or less water */
  CSV_DRAW['dd-patho-4'] = function(f){
    var k = two(f, 244, [1, 1], function(x, i, d){
      var w = i ? 34 : 70, c = x + 46, s = csvText(x + 86, 51, f.adh[i].split('\n'), {fs:15, a:'middle', c:'ddp-ct', lh:18}) + csvText(c, 92, f.blood, {fs:15, a:'middle', c:'csv-tb'}) + csvText(x + 124, 92, f.tube, {fs:15, a:'middle', c:'csv-tb'}), P = [[-.3, 12], [.25, 30], [-.1, 50], [.32, 68], [-.32, 84], [.12, 104], [-.2, 124], [.28, 138]];
      s += e5pIn(d, '<g data-blood="' + i + '">' + csvRect(c - w / 2, 100, w, 150, 'ddp-mint', 14) + '</g>' + P.map(function(p){ return gem(c + p[0] * (i ? 27 : w), 100 + p[1]); }).join(''));
      /* the tube drains into the jar */
      s += e5pIn(d + 1, csvRect(x + 112, 100, 24, 86, i ? 'ddp-fat' : 'e5p-gold', 0) + ln('M' + (x + 112) + ' 100 V186 M' + (x + 136) + ' 100 V186', 'e5p-line', 3));
      var H = i ? 52 : 13; s += e5pIn(d + 2, '<g data-urine="' + i + '">' + csvRect(x + 101, 250 - H, 46, H, i ? 'ddp-fat' : 'e5p-gold', 3) + '</g>' + ln('M' + (x + 100) + ' 194 V244 Q' + (x + 100) + ' 251 ' + (x + 107) + ' 251 H' + (x + 141) + ' Q' + (x + 148) + ' 251 ' + (x + 148) + ' 244 V194', 'e5p-line', 3));
      s += e5pIn(d + 3, '<g data-water="' + i + '">' + (i ? arr(x + 124, 106, x + 124, 188, 'ddp-coral', 8) : [116, 142, 168].map(function(y){ return arr(x + 120, y, x + 83, y, 'e5p-teal', 8); }).join('')) + '</g>');
      return s;
    });
    var y = 291, s = k.s + gem(14, y - 5) + csvText(25, y, f.na, {fs:15}) + arr(112, y - 5, 134, y - 5, 'e5p-teal', 7) + csvText(140, y, f.water, {fs:15}) + arr(244, y - 5, 266, y - 5, 'ddp-coral', 7) + csvText(272, y, f.lost, {fs:15});
    return foot({h:y + 14 + 182, s:s + pairs(y + 12, f.rows)}, f.foot);
  };

  /* Raised ICP: three skulls, then the pressure curve with the same three stages */
  CSV_DRAW['dd-patho-5'] = function(f){
    var k = e5pThree(f.cols, 124, [0, 0, 1], function(x, i, d){
      var g = [0, 5, 7][i], v = [1, .55, .22][i], sh3 = [0, -2, -7][i], s = '';
      s += part('skull', sh('M0 -50 C32 -50 48 -28 48 -4 C48 18 36 34 14 38 L13 58 H-13 L-14 38 C-36 34 -48 18 -48 -4 C-48 -28 -32 -50 0 -50 Z', 'ddp-bone'));
      s += '<g data-box="' + i + '">' + sh('M0 -43 C27 -43 41 -24 41 -4 C41 15 30 29 8 32 L7 58 H-7 L-8 32 C-30 29 -41 15 -41 -4 C-41 -24 -27 -43 0 -43 Z', 'e5p-white') + '</g>';
      /* brain and brainstem, growing into the fluid space */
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

  /* COPD: springy sacs push air out; baggy sacs and a floppy airway trap it */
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

  /* AKI: aorta, arteries, kidneys, ureters, bladder, with the three places it can fail */
  CSV_DRAW['dd-patho-7'] = function(f){
    var KID = 'M2 -28 C16 -29 23 -18 20 -9 C18 -3 11 -2 11 3 C11 9 18 10 19 17 C20 25 11 30 0 29 C-14 28 -20 14 -20 0 C-20 -15 -12 -27 2 -28 Z', s = '', K = [[104, 92, 1.35], [256, 84, -1.35]];
    s += e5pIn(0, part('aorta', ln('M180 20 V150', 'e5p-line', 17)));
    s += e5pIn(1, part('art', '<path d="M172 74 C158 74 146 80 121 90" class="ddp-cline" style="stroke-width:10" data-art="0"/><path d="M188 66 C202 66 214 72 239 82" class="ddp-cline" style="stroke-width:10" data-art="1"/>'));
    /* ureters: from the hollow of each kidney down to the back of the bladder */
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

  /* Cirrhosis: the portal vein meets a scarred liver, so blood turns up to the esophagus and back to the spleen */
  CSV_DRAW['dd-patho-8'] = function(f){
    var s = '', BODY = 'M92 8 C84 40 70 60 68 100 C67 140 58 170 60 200 C61 226 68 244 76 258 H284 C292 244 299 226 300 200 C302 170 293 140 292 100 C290 60 276 40 268 8 Z';
    s += e5pIn(0, '<path d="' + BODY + '" class="ddp-body" data-torso="1"/>');
    s += e5pIn(1, part('asc', sh('M60.5 210 C90 204 120 214 150 209 C190 203 220 214 250 209 C270 206 286 208 299.5 210 C298 230 292 246 284 257 H76 C68 244 62 230 60.5 210 Z', 'ddp-fluid')));
    s += e5pIn(2, '<path d="M138 232 C124 232 122 212 138 212 H214 C232 212 232 194 214 194 H150" class="e5p-line" style="stroke-width:17" data-gut="1" data-part="gut"/>' + ln('M138 232 C124 232 122 212 138 212 H214 C232 212 232 194 214 194 H150', 'e5p-softs e5p-sline', 12));
    s += e5pIn(1, '<g data-part="spleen">' + sh('M262 74 C276 62 290 76 289 98 C288 120 276 134 265 126 C258 120 264 110 260 100 C256 90 256 80 262 74 Z', 'ddp-coral') + '</g>');
    /* esophagus and stomach */
    s += e5pIn(1, ln('M190 20 V62 C190 72 196 78 204 82', 'e5p-line', 19) + '<g data-stomach="1">' + sh('M196 70 C204 56 236 54 246 78 C256 104 240 138 214 146 C202 150 190 148 182 140 L186 130 C204 134 212 116 206 100 C202 90 194 84 196 70 Z', 'ddp-bone') + '</g>' + ln('M190 20 V62 C190 72 196 78 206 82', 'e5p-softs e5p-sline', 14));
    /* portal vein: fed by the gut and the spleen, running up to the liver on the client's right */
    s += e5pIn(3, ln('M192 196 V170 M262 122 C250 150 220 160 192 168', 'e5p-line', 9) + part('portal', '<path d="M192 172 C188 158 168 142 145 112" class="e5p-line" style="stroke-width:13" data-portal="1"/>'));
    s += e5pIn(2, '<g data-part="liver">' + sh('M78 92 C78 70 104 58 126 58 C150 58 172 64 184 70 C184 82 172 90 164 100 C156 112 148 122 136 130 C122 138 104 146 90 142 C78 138 78 110 78 92 Z', 'ddp-coralsoft') + '</g>' + ln('M92 84 C102 78 108 90 118 82 C126 76 134 86 144 78 M88 104 C98 98 106 110 118 102 C128 96 136 106 148 98 M92 124 C102 118 110 128 122 120 M108 66 L106 82 M132 64 L130 80 M120 86 L116 102 M104 106 L102 122', 'ddp-cline', 2.6));
    /* the detour: up behind the stomach to the lower esophagus */
    s += e5pIn(5, '<path d="M180 156 C176 130 184 108 186 88" class="ddp-cline" style="stroke-width:5" data-detour="1"/>' + part('varix', ln('M186 88 C176 80 198 74 186 66 C174 58 200 54 188 46 C180 40 194 36 189 30 M194 84 C204 74 184 66 196 58 C204 52 188 44 195 38', 'ddp-cline', 5)));
    s += e5pIn(6, '<g data-flow="in">' + arr(168, 166, 146, 147, 'e5p-deep', 6) + '</g><g data-flow="up">' + arr(169, 134, 172, 104, 'ddp-coral', 6) + '</g>');
    s += csvText(12, 24, f.right.split('\n'), {fs:15, c:'csv-tb', lh:18}) + csvText(348, 24, f.left.split('\n'), {fs:15, a:'end', c:'csv-tb', lh:18});
    s += point(36, 92, f.liver, 62, 98, 86, 100, 'liver', {c:'ddp-ct'}) + point(324, 90, f.spleen, 297, 96, 282, 98, 'spleen', {c:'ddp-ct'}) + point(238, 34, f.varix, 210, 32, 191, 40, 'varix', {c:'ddp-ct'}) + point(100, 180, f.portal, 122, 182, 187, 164, 'portal') + point(32, 238, f.asc, 62, 236, 84, 240, 'asc', {c:'ddp-ct'}) + point(264, 192, f.gut, 249, 190, 229, 200, 'gut');
    var out = e5pOne(262, 0, s), y = 292; out.s += csvText(180, y, f.jobs, {fs:16, a:'middle', c:'csv-th'}) + tiles(y + 10, 86, f.tiles, 'ddp-coralbox');
    return foot({h:y + 98, s:out.s}, f.foot);
  };

  /* Anaphylaxis: the mast cell is armed, then set off; below, what histamine does to a vessel and an airway */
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
    /* second row: a vessel, an airway, before and after */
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

  /* Croup and epiglottitis: a throat cut from the side, facing left */
  CSV_DRAW['dd-peds-3'] = function(f){
    var k = two(f, 236, [1, 1], function(x, i, d){
      var s = '', r;
      /* head and neck */
      s += sh('M60 2 C56 12 52 20 48 27 C43 34 36 42 35 48 C35 53 41 53 43 55 C43 58 38 60 39 65 C40 68 45 68 47 69 C42 71 40 74 42 78 C45 82 44 85 45 90 C48 100 62 100 78 101 C82 103 84 110 84 120 V232 H156 V120 C160 100 166 84 166 60 V2 Z', 'ddp-body');
      /* air: nose and throat, then larynx and trachea (front); esophagus (back) */
      s += sh('M40 50 C56 44 76 41 104 42 C118 43 125 50 125 62 V124 C125 130 120 130 119 124 L114 118 H108 V232 H96 V122 C96 118 100 116 104 114 C110 108 112 100 112 90 V64 C112 56 106 54 98 54 C76 53 58 54 44 53 Z', 'e5p-softs ddp-bone');
      s += '<g data-air="' + i + '">' + csvRect(95, 118, 15, 114, 'ddp-bone', 0) + '</g>';
      s += part('eso' + i, '<path d="M122 122 V232" class="e5p-line" style="stroke-width:7"/>') + ln('M122 124 V232', 'e5p-softs e5p-sline', 2);
      /* mouth and tongue */
      s += ln('M47 69 C62 66 84 66 100 64', 'e5p-line', 2) + sh('M52 74 C58 66 88 64 100 72 C108 80 108 96 103 104 C94 98 80 96 66 94 C54 92 50 82 52 74 Z', 'ddp-mint');
      /* rings of cartilage in front of the trachea */
      s += ln('M91 156 V163 M91 171 V178 M91 186 V193 M91 201 V208 M91 216 V223', 'e5p-tline', 5);
      /* the epiglottis stands above the cords */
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

  /* Asthma: three cut airways over one sound wave that swells, then fades */
  CSV_DRAW['dd-peds-4'] = function(f){
    var k = e5pThree(f.cols.map(function(c){ return {t:c.t, cap:''}; }), 212, [0, 1, 1], function(x, i, d){
      var c = x + 56, y = 86, M = [44, 42, 40][i], L = [38, 30, 27][i], s = '';
      s += '<g data-muscle="' + i + '">' + dot(c, y, M, i ? 'ddp-coral' : 'e5p-deep') + '</g><g data-lining="' + i + '">' + dot(c, y, L, i ? 'ddp-coralsoft' : 'ddp-mint') + '</g>';
      var l = [dot(c, y, 31, 'e5p-white'), sh('M-11 -5 C-10 -14 -3 -10 0 -14 C5 -16 8 -9 12 -7 C17 -2 11 3 12 8 C9 15 3 10 -2 13 C-9 15 -10 8 -14 5 C-17 0 -12 0 -11 -5 Z', 'e5p-white'), sh('M-5 -2 C-3 -6 0 -3 3 -5 C7 -3 4 1 5 3 C2 6 -1 3 -4 4 C-7 2 -4 0 -5 -2 Z', 'e5p-white')][i];
      s += '<g data-lumen="' + i + '"' + (i ? ' transform="translate(' + c + ' ' + y + ')"' : '') + '>' + l + '</g>';
      if (i) s += '<g data-mucus="' + i + '">' + (i === 1 ? '<ellipse cx="' + (c + 3) + '" cy="' + (y + 7) + '" rx="7" ry="4" class="e5p-gold"/><circle cx="' + (c - 7) + '" cy="' + (y - 3) + '" r="3.4" class="e5p-gold"/>' : '<circle cx="' + (c + 1) + '" cy="' + (y + 1) + '" r="2.6" class="e5p-gold"/>') + '</g>';
      return e5pIn(d, s) + csvText(c, 234, f.sound[i], {fs:15, a:'middle', c:i ? 'ddp-ct' : 'csv-th'});
    });
    /* the sound: height follows one smooth rise and fall across the three panels */
    var p = '', q, a; for (q = 12; q <= 348; q += 1) { a = q < 118 ? 1 : q < 182 ? 1 + 31 * Math.pow(Math.sin((q - 118) / 64 * Math.PI / 2), 2) : q < 300 ? 1 + 31 * Math.pow(Math.cos((q - 182) / 118 * Math.PI / 2), 2) : 1; p += (p ? ' L' : 'M') + q + ' ' + Math.round((176 + a * Math.sin(q * .62)) * 10) / 10; }
    var s = k.s + e5pIn(7, '<path d="' + p + '" class="ddp-trace" style="stroke-width:2.2" data-sound="1"/>'), y = 264;
    f.cols.forEach(function(c, i){ s += csvText(60 + i * 120, y, e5pFit(c.cap, 112, 15), {fs:15, a:'middle', lh:18}); });
    y = 300; [['ddp-coral'], ['ddp-coralsoft'], ['e5p-gold']].forEach(function(c, i){ var r = f.key[i], t = y + i * 48; s += e5pIn(i + 6, csvRect(4, t, 352, 43, 'e5p-bg', 10) + csvRect(14, t + 11, 20, 20, c[0], 5) + csvText(44, t + 18, r[0], {fs:15, c:'csv-tb'}) + csvText(44, t + 36, r[1], {fs:15})); });
    return foot({h:y + 139, s:s}, f.foot);
  };

  /* Heart defects: four chambers, the two great vessels and the hole between the ventricles */
  CSV_DRAW['dd-peds-5'] = function(f){
    var RICH = 'e5p-teal', POOR = 'ddp-bone';
    var k = two(f, 242, [0, 1], function(x, i, d){
      var s = '', r, AO = 'M92 134 C90 108 70 96 68 72 C66 44 96 34 116 40 C136 46 142 60 142 84', PA = 'M66 142 C66 112 86 100 92 84 C95 76 100 70 108 68 L154 62';
      function tb(p, c, w, nm){ return ln(p, 'e5p-line', w + 4.5) + '<path d="' + p + '" class="e5p-sline ' + c + '" style="stroke-width:' + w + '"' + (nm ? ' data-vessel="' + nm + i + '"' : '') + '/>'; }
      /* atria behind, then ventricles */
      s += '<g data-ch="RA' + i + '">' + sh('M52 92 C34 88 20 102 20 118 C20 130 28 138 40 138 H60 V104 Z', POOR) + '</g><g data-ch="LA' + i + '">' + sh('M110 96 C128 86 150 96 151 114 C152 128 144 136 134 136 H106 V104 Z', RICH) + '</g>';
      s += '<g data-ch="RV' + i + '">' + sh('M30 142 H82 L106 208 C92 210 72 200 56 184 C42 172 32 158 30 142 Z', i ? POOR : 'e5p-muted') + '</g><g data-ch="LV' + i + '">' + sh('M86 142 H144 C150 166 136 196 112 209 L108 207 Z', RICH) + '</g>';
      /* the wall between the ventricles, with its hole at the top */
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

  /* Sickle cell: the same narrow vessel twice */
  CSV_DRAW['dd-peds-6'] = function(f){
    var s = '', V = 'M10 34 H120 C150 34 156 46 176 46 H210 C226 46 230 42 244 42 H252 V74 H244 C230 74 226 70 210 70 H176 C156 70 150 82 120 82 H10 Z', W = 'M10 34 H120 C150 34 156 46 176 46 H210 C226 46 230 42 252 42 M10 82 H120 C150 82 156 70 176 70 H210 C226 70 230 74 252 74';
    function disc(x, y){ return '<g data-cell="0">' + dot(x, y, 9, 'e5p-teal') + dot(x, y, 3.6, 'e5p-dim') + '</g>'; }
    function sick(q){ return '<g data-cell="1" transform="translate(' + q[0] + ' ' + q[1] + ') rotate(' + q[2] + ')">' + sh('M-12 4 C-8 -9 8 -9 12 4 C5 -2 -5 -2 -12 4 Z', 'ddp-coral') + '</g>'; }
    [f.ok, f.bad].forEach(function(t, i){
      var y = 4 + i * 136, a = '<path d="' + V + '" class="e5p-white" data-lumen="' + i + '"/>' + ln(W, 'e5p-line', 4);
      a += i ? [[28, 46, 20], [30, 68, -30], [54, 54, 60], [56, 74, 0], [80, 50, -15], [80, 64, 40], [103, 52, 70], [103, 71, -20], [122, 50, 10], [124, 69, -15], [136, 58, 80], [147, 52, 25], [148, 68, -25], [160, 58, 85], [172, 54, 12], [174, 65, -8], [183, 57, 42]].map(sick).join('') : [[26, 48], [48, 68], [70, 47], [92, 66], [114, 50], [138, 62], [164, 57], [190, 58], [216, 57], [240, 58]].map(function(q){ return disc(q[0], q[1]); }).join('');
      a += '<g data-go="' + i + '">' + (i ? '' : arr(150, 92, 206, 92, 'e5p-deep', 6)) + '</g>' + (i ? ln('M200 51 L210 65 M210 51 L200 65', 'ddp-cline', 4) : '');
      /* tissue fed by the vessel */
      a += '<g data-tissue="' + i + '">' + [0, 1, 2].map(function(c){ return [0, 1].map(function(r){ return csvRect(258 + c * 31, 30 + r * 29, 29, 27, i ? 'ddp-coralsoft' : 'ddp-mint', 7) + dot(272.5 + c * 31, 43.5 + r * 29, 4, i ? 'ddp-coral' : 'e5p-teal'); }).join(''); }).join('') + '</g>';
      s += e5pIn(i * 3, csvRect(4, y, 352, 130, i ? 'ddp-coralbg' : 'e5p-bg', 16)) + at(0, y, a, i * 3 + 1) + csvText(14, y + 22, t, {fs:15.5, c:i ? 'ddp-ct' : 'csv-th'}) + csvText(304, y + 105, f.tis[i].split('\n'), {fs:15, a:'middle', c:i ? 'ddp-ct' : 'csv-tb', lh:18});
    });
    var y = 296; s += csvText(72, y, f.trig, {fs:16, a:'middle', c:'ddp-ct'}) + csvText(258, y, f.fix, {fs:16, a:'middle', c:'csv-th'});
    f.rows.forEach(function(r, i){ var t = y + 10 + i * 37; s += e5pIn(i + 5, csvRect(5, t, 134, 31, 'ddp-coralbox', 10) + csvText(72, t + 21, r[0], {fs:15, a:'middle', c:'csv-tb'}) + arr(144, t + 15.5, 162, t + 15.5, 'e5p-deep', 6) + csvRect(167, t, 188, 31, 'ddp-mint', 10) + csvText(261, t + 21, r[1], {fs:15, a:'middle', c:'csv-tb'})); });
    return foot({h:y + 10 + 142, s:s}, f.foot);
  };

  /* Dehydration: a baby from the front, with the places to look */
  CSV_DRAW['dd-peds-7'] = function(f){
    var s = '', P = f.spots;
    function limb(p, w){ return ln(p, 'e5p-line', w + 5) + ln(p, 'e5p-wline', w); }
    s += e5pIn(0, limb('M156 142 C140 146 126 160 118 176', 17) + limb('M204 142 C220 146 234 160 242 176', 17) + limb('M162 206 C146 210 136 220 128 232', 20) + limb('M198 206 C214 210 224 220 232 232', 20));
    s += e5pIn(0, '<g data-part="skin"><circle cx="116" cy="180" r="10" class="ddp-coralsoft"/><circle cx="244" cy="180" r="10" class="ddp-coralsoft"/><ellipse cx="123" cy="238" rx="13" ry="9" class="ddp-coralsoft"/><ellipse cx="237" cy="238" rx="13" ry="9" class="ddp-coralsoft"/></g>' + [[113, 178], [119, 183], [241, 183], [247, 178], [118, 237], [127, 240], [232, 240], [242, 237]].map(function(q){ return dot(q[0], q[1], 2.4, 'ddp-coral'); }).join(''));
    s += e5pIn(1, '<path d="M152 130 C140 160 142 190 152 212 H208 C218 190 220 160 208 130 Z" class="ddp-body" data-body="1"/>' + part('diaper', sh('M145.5 184 H214.5 C214 198 211 206 208 212 C200 222 160 222 152 212 C149 206 146 198 145.5 184 Z', 'ddp-mint')) + ln('M146 192 H156 M204 192 H214', 'e5p-tline', 4));
    /* the heart sits just to the client's left */
    s += e5pIn(2, '<g data-part="pulse" transform="translate(187 156) scale(.42)">' + sh('M0 28 C-19 15 -29 4 -29 -8 C-29 -19 -21 -26 -13 -26 C-7 -26 -2 -22 0 -17 C2 -22 7 -26 13 -26 C21 -26 29 -19 29 -8 C29 4 19 15 0 28 Z', 'ddp-coral') + '</g>');
    s += e5pIn(1, dot(132, 86, 8, 'ddp-body') + dot(228, 86, 8, 'ddp-body') + '<ellipse cx="180" cy="78" rx="48" ry="52" class="ddp-body" data-head="1"/>');
    s += e5pIn(2, part('font', sh('M180 31 L191 41 L180 54 L169 41 Z', 'ddp-coral')) + part('eyes', '<ellipse cx="162" cy="84" rx="9.5" ry="8.5" class="ddp-coralsoft"/><ellipse cx="198" cy="84" rx="9.5" ry="8.5" class="ddp-coralsoft"/>') + dot(162, 84, 4.2, 'e5p-onpus') + dot(198, 84, 4.2, 'e5p-onpus') + ln('M178 94 C178 97 182 97 182 94', 'e5p-line', 2) + part('mouth', ln('M170 109 C175 105 185 105 190 109', 'ddp-cline', 4)));
    s += point(68, 30, P.font, 108, 32, 174, 41, 'font', {c:'ddp-ct'}) + point(296, 60, P.eyes, 244, 66, 204, 80, 'eyes', {c:'ddp-ct'}) + point(54, 116, P.mouth, 98, 111, 172, 108, 'mouth', {c:'ddp-ct'}) + point(304, 138, P.pulse, 262, 134, 191, 153, 'pulse', {c:'ddp-ct'}) + point(52, 200, P.diaper, 92, 206, 152, 202, 'diaper', {c:'ddp-ct'}) + point(304, 206, P.skin, 263, 202, 248, 186, 'skin', {c:'ddp-ct'});
    var out = e5pOne(250, 0, s), y = 266;
    f.cols.forEach(function(c, i){ var x = 4 + i * 120, l = e5pFit(c.cap, 102, 15); out.s += e5pIn(i + 5, csvRect(x, y, 112, 106, ['ddp-mint', 'ddp-coralbox', 'ddp-coralbox'][i], 12) + (i === 2 ? csvRect(x, y, 112, 28, 'ddp-coralhead', 12) + csvRect(x, y + 14, 112, 14, 'ddp-coralhead', 0) : '') + csvText(x + 56, y + 20, c.t, {fs:15.5, a:'middle', c:['csv-th', 'ddp-ct', 'csv-tw'][i]}) + csvText(x + 56, y + 44, l, {fs:15, a:'middle', lh:18})) + (i ? arr(x - 9, y + 53, x + 1, y + 53, 'e5p-deep', 5) : ''); });
    out.s += csvText(180, y + 130, f.kg, {fs:15.5, a:'middle', c:'csv-th'});
    return foot({h:y + 136, s:out.s}, f.foot);
  };

  /* Milestones: two lines, each to its own even scale. 1 month = 20, then 1 year = 32 */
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
