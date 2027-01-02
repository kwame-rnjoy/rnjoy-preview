"use strict";
(function(){
  var at = ddpAt, foot = ddpFoot, part = ddpPart, point = ddpPoint, L = e5pLine, S = e5pShape, D = e5pDot, C = {c:'ddp-ct'};
  /* a tube or limb: an outline with a pale inside */
  function limb(d, w, c){ return L(d, 'e5p-line', w) + L(d, c || 'e5p-wline', w - 4.5); }
  /* two columns of facts under two pictures: rows [name, left, right] */
  function pairs(rows, y){ return rows.map(function(r, i){ var t = y + i * 47; return e5pIn(i + 5, csvRect(4, t, 172, 42, 'e5p-bg', 10) + csvRect(184, t, 172, 42, 'e5p-bg', 10) + [90, 270].map(function(x, j){ return csvText(x, t + 17, r[0], {fs:15, a:'middle', c:'csv-tm'}) + csvText(x, t + 35, r[j + 1], {fs:15, a:'middle', c:'csv-tb'}); }).join('')); }).join(''); }

  /* Arterial or venous: the right leg from its inner side, toes to the left */
  CSV_DRAW['dd-assess-4'] = function(f){
    var out = e5pTwo(f, 200, [1, 1], function(x, i, d){
      var s = S(i ? 'M64 0 C60 20 64 36 64 50 L62 112 C58 134 54 144 40 152 C26 158 12 163 11 172 C10 179 18 180 26 180 H108 C118 180 119 170 117 160 C114 148 116 138 114 124 C112 106 122 86 120 56 C119 36 112 20 114 0' : 'M66 0 C62 20 66 36 66 50 L70 128 C70 142 62 148 46 154 C30 160 14 164 12 172 C11 179 18 180 26 180 H104 C112 180 114 172 110 162 C106 150 104 140 104 128 C104 108 120 86 118 56 C117 36 110 20 112 0', 'ddp-body');
      s += L('M24 180 C30 176 30 169 25 166', 'e5p-line', 2);   /* the big toe */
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

  /* Breath sounds: the airways from the front, then what happens inside each one */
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
    /* each airway cut across: wall, then what is inside */
    function cut(i){ var w = '<g data-cut="' + i + '">';
      if (i === 0) return w + D(0, 0, 18, 'e5p-deep') + D(0, 0, 14, 'ddp-coralsoft') + S('M0 -9 C4 -3 4 3 0 9 C-4 3 -4 -3 0 -9 Z', 'e5p-white') + '</g>';
      if (i === 1) return w + D(0, 0, 18, 'e5p-deep') + D(0, 0, 14, 'e5p-white') + S('M-13.5 2 C-8 -2 -5 5 0 1 C5 -3 9 4 13.5 1 A13.7 13.7 0 0 1 -13.5 2 Z', 'ddp-coral') + '</g>';
      if (i === 2) return w + D(0, 0, 18, 'e5p-deep') + D(0, 0, 14, 'ddp-coralsoft') + D(0, 0, 5, 'e5p-white') + '</g>';
      return w + [[0, -9], [-10, 8], [10, 8]].map(function(q){ return D(q[0], q[1], 10, 'e5p-white') + S('M' + (q[0] - 10) + ' ' + q[1] + ' C' + (q[0] - 4) + ' ' + (q[1] - 3) + ' ' + (q[0] + 4) + ' ' + (q[1] + 3) + ' ' + (q[0] + 10) + ' ' + q[1] + ' A10 10 0 0 1 ' + (q[0] - 10) + ' ' + q[1] + ' Z', 'ddp-coral') + '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="10" class="e5p-line" style="stroke-width:2.6"/>'; }).join('') + '</g>'; }
    f.rows.forEach(function(r, i){ var l = e5pFit(r[1], 232, 15); out.s += at(24, y + 12, cut(i), i + 4, i === 3 ? ' scale(.86)' : '') + csvText(50, y + 17, r[0], {fs:15, c:'ddp-ct'}) + csvText(122, y + 8, l, {fs:15, lh:18}); y += 46; });
    return foot({h:y - 14, s:out.s}, f.foot);
  };

  /* Work of breathing: where to look, then effort and SpO2 over time */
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

  /* Posturing and pupils. Bodies lie on their backs, seen from above */
  CSV_DRAW['dd-assess-7'] = function(f){
    var out = e5pTwo(f, 196, [1, 1], function(x, i, d){
      var s = limb('M50 104 L46 170 L40 182 M70 104 L74 170 L80 182', 17) + S('M36 46 C44 38 76 38 84 46 C86 64 80 90 80 112 C72 118 48 118 40 112 C40 90 34 64 36 46 Z', 'ddp-body') + S('M53 30 H67 V42 H53 Z', 'ddp-body') + D(60, 20, 15, 'ddp-body') + L('M54 19 H57 M63 19 H66', 'e5p-line', 2);
      var A = i ? 'M37 52 C32 74 28 92 27 112 M83 52 C88 74 92 92 93 112' : 'M37 52 C30 66 28 78 30 88 L53 68 M83 52 C90 66 92 78 90 88 L67 68';
      s += L(A, 'e5p-line', 15) + '<g data-arms="' + i + '">' + L(A, 'ddp-cline', 10) + '</g>';
      if (!i) s += D(54, 67, 7.5, 'e5p-line') + D(66, 67, 7.5, 'e5p-line') + D(54, 67, 7, 'ddp-coral') + D(66, 67, 7, 'ddp-coral');
      /* wrists turned in: each thumb is on the thigh side */
      else s += '<g data-thumbs="1">' + limb('M29 116 L36 124', 8, 'ddp-cline') + limb('M91 116 L84 124', 8, 'ddp-cline') + '</g>' + limb('M27 114 L26 128', 12, 'ddp-cline') + limb('M93 114 L94 128', 12, 'ddp-cline') + L('M12 122 C12 140 20 145 29 143 M108 122 C108 140 100 145 91 143', 'e5p-line', 2.6) + '<g data-turn="1">' + S('M28 137 L37 141 L29 148 Z', 'e5p-deep') + S('M92 137 L83 141 L91 148 Z', 'e5p-deep') + '</g>';
      /* the brain from its left side: cerebrum, cerebellum, brainstem */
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

  /* Babinski, the two relays and the reflex scale. Sole: the right foot from below. Side views: the same foot from its inner side */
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

  /* The abdomen: the client's right is on the viewer's left. The quadrants meet at the navel, 180,172 */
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

  /* Pressure injury stages. Layer depths in the small cuts: epidermis 0 to 6, dermis to 22, fat to 46, muscle to 66, bone to 84 */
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

  /* Blood pressure: the cuff is level with the heart (dashed line); then the bladder around the arm */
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

  /* Restraints: the head section is raised 30 degrees about its hinge at 176,132, and the strap is tied to the frame of that section */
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

  /* Shear in two cuts (the sheet is at the bottom), then the bed that prevents it */
  CSV_DRAW['dd-found-5'] = function(f){
    var out = e5pTwo(f, 126, [0, 1], function(x, i, d){
      /* from the top: bone, muscle, fat, skin, sheet. The feet are on the right, as in the bed below: when the body slides down, bone and muscle move right and the skin stays */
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

  /* Swallowing: heads cut from the side, facing left, so the front of the neck is on the left. Then the two positions */
  CSV_DRAW['dd-found-7'] = function(f){
    var out = e5pTwo(f, 224, [0, 1], function(x, i, d){
      var s = S('M56 190 C58 176 60 164 54 154 C42 156 30 152 29 142 C29 136 32 133 28 130 C24 127 26 123 30 121 C24 119 23 114 26 110 C22 108 12 106 13 101 C15 95 24 88 25 78 C22 40 44 8 84 6 C128 4 150 38 146 76 C144 100 130 112 130 134 C130 154 132 174 136 190 Z', 'ddp-body');
      /* the open space: nose, mouth, throat; then the two tubes */
      s += S('M20 104 C34 94 60 86 84 90 C98 92 104 100 104 114 V146 H84 C86 134 84 126 78 122 C62 116 46 118 31 124 L31 119 C46 110 66 108 82 112 C84 108 84 106 80 105 C60 102 40 104 26 108 Z', 'e5p-bg');
      s += part('airway', S('M66 148 H85 V190 H66 Z', i ? 'ddp-coralsoft' : 'e5p-bg')) + part('esophagus', S('M90 144 H104 V190 H91 Z', i ? 'ddp-mint' : 'e5p-teal'));
      s += L('M66 148 V190 M87.5 150 V190', 'e5p-line', 2.6) + L('M62 154 V190', 'e5p-tline', 4).replace('/>', ' stroke-dasharray="6 4"/>') + S('M34 126 C46 119 68 119 77 126 C84 132 80 146 70 146 C58 146 42 142 36 136 C34 132 33 128 34 126 Z', 'ddp-musc');
      /* epiglottis: folded back over the airway, or standing up */
      s += part('epiglottis', '<g data-epi="' + i + '">' + (i ? L('M74 146 C78 140 80 134 84 127', 'ddp-cline', 6.5) : L('M68 145 C74 141 80 142 87 147', 'e5p-line', 6.5)) + '</g>');
      s += '<g data-food="' + i + '">' + (i ? D(96, 128, 5, 'ddp-coral') + D(78, 160, 5.5, 'ddp-coral') + D(74, 174, 4.5, 'ddp-coral') : D(97, 130, 5.5, 'ddp-coral') + D(97, 156, 5.5, 'e5p-white') + D(97, 170, 4.5, 'e5p-white')) + '</g>';
      s += i ? L('M94 134 C90 140 84 146 79 152', 'ddp-cline', 2.6) : e5pArrow(97, 174, 97, 189, 'e5p-white', 4);
      return at(x + 6, 36, s, d) + e5pIn(d + 2, point(x + 94, 74, f.epi, x + 88, 80, i ? x + 89 : x + 83, i ? 165 : 179, 'epiglottis') + point(x + 52, 246, f.air, x + 62, 233, x + 79, 219, 'airway', i ? C : {}) + point(x + 126, 246, f.eso, x + 118, 233, x + 105, 219, 'esophagus', {c:'csv-th'}));
    });
    var y = out.h + 8;
    var t = e5pTwo({a:f.m, b:f.n}, 110, [0, 0], function(x, i, d){ var a = i ? 40 : 90, s = '', r;
      /* the back section turns up around 0,0 */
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

  /* Tracheostomy: the neck cut from the side, facing left. Trachea 172 to 208, esophagus behind it 218 to 232 */
  CSV_DRAW['dd-found-8'] = function(f){
    var s = '', k, TUBE = 'M98 92 H148 C182 92 190 108 190 138 V182';
    s += S('M132 12 C130 40 126 60 124 84 V100 C124 140 126 190 120 224 H276 C270 180 268 60 274 12 Z', 'ddp-body');
    s += part('ties', L('M113 66 C150 52 230 50 271 62', 'e5p-mline', 6)) + part('esophagus', csvRect(217, 12, 15, 212, 'ddp-bone', 0));
    s += part('trachea', csvRect(172, 12, 36, 212, 'e5p-bg', 0)) + L('M172 12 V82 M172 102 V224 M208 12 V224', 'e5p-line', 3);
    for (k = 0; k < 9; k++) if (k !== 3) s += L('M166 ' + (20 + k * 24) + ' V' + (34 + k * 24), 'e5p-tline', 6);   /* the rings of cartilage are in front */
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
      /* the thumb port: open going in, covered coming out */
      r += i === 1 ? '<circle cx="16" cy="24" r="6.5" class="ddp-body"/>' : L('M16 24 V44', 'e5p-line', 13) + L('M16 24 V44', 'e5p-wline', 8.5);
      r += '<g data-way="' + i + '">' + (i === 1 ? e5pArrow(99, 50, 99, 84, 'e5p-teal', 8) : e5pArrow(99, 84, 99, 50, 'e5p-teal', 8)) + '</g>';
      return at(x, 34, r, d);
    });
    return foot({h:y + c.h, s:out.s + '<g transform="translate(0 ' + y + ')">' + c.s + '</g>'}, f.foot);
  };

  /* PPE: two columns, each in the order of its own list */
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
