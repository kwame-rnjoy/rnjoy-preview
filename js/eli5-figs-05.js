/* Explain It pictures, batch 5: the drawings, no words (rules: ELI5-PICTURES-GUIDE.md) */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26000); }, 1000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }
(function(){
  var P = e5pPart, S = e5pShape, L = e5pLine, R = csvRect, D = e5pDot, A = e5pArrow, T = e5pLab, I = e5pIn;
  function map(a, fn){ return a.map(fn).join(''); }

  /* Vancomycin and gentamicin: what's left plus the next dose, against the limit */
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

  /* Inhalers: an airway end on, before and after */
  CSV_DRAW['e5-inhalers'] = function(f){
    var out = e5pTwo(f, 208, [0, 0], function(x, i, d){
      var c = x + 86;
      function air(y, a, b, o, calm){ return D(c, y, a, 'e5p-teal') + D(c, y, b, calm ? 'e5p-soft' : 'e5p-amber') + D(c, y, o, 'e5p-white'); }
      return I(d, air(80, 38, 27, 8)) + I(d + 1, A(c, 124, c, 146, 'e5p-deep', 9)) + P(i ? 'calendar' : 'clock', c + 46, 134, .6, {d:d + 1}) + I(d + 2, i ? air(192, 38, 31, 26, 1) : air(192, 41, 36, 22));
    }), y = out.h + 12;
    out.s += D(146, y, 7, 'e5p-amber') + T(160, y + 5, f.dot, {a:'start', c:'csv-tm'});
    return e5pFoot({h:y + 12, s:out.s}, f.foot);
  };

  /* Anticholinergic effects: one body, six places */
  CSV_DRAW['e5-anticholinergic'] = function(f){
    var s = I(0, S('M166 88 H194 V104 C226 106 240 116 243 140 L249 226 Q249 236 240 236 Q232 236 231 226 L224 158 V292 H136 V158 L129 226 Q128 236 120 236 Q111 236 111 226 L117 140 C120 116 134 106 166 104 Z', 'e5p-white') + L('M166 92 V104 C134 106 120 116 117 140 L111 226 Q111 236 120 236 Q128 236 129 226 L136 158 V292 M194 92 V104 C226 106 240 116 243 140 L249 226 Q249 236 240 236 Q232 236 231 226 L224 158 V292') + D(180, 56, 40, 'e5p-white') + '<circle cx="180" cy="56" r="40" class="e5p-line"/>');
    s += I(1, map([164, 196], function(x){ return D(x, 50, 9, 'e5p-soft') + D(x, 50, 5, 'e5p-amber') + '<circle cx="' + x + '" cy="50" r="10" class="e5p-ring"/>'; }) + L('M168 76 H192', 'e5p-hline', 5));
    s += P('heart', 192, 144, .72, {c:'e5p-amber', d:1}) + P('gut', 180, 200, .95, {c:'e5p-amber', d:1}) + P('bladder', 180, 264, .8, {c:'e5p-amber', d:1});
    s += I(2, e5pPoint(56, 41, f.eye, 88, 46, 152, 50) + e5pPoint(302, 81, f.mouth, 260, 76, 198, 76) + e5pPoint(302, 149, f.heart, 260, 144, 215, 144) + e5pPoint(56, 137, f.sweat, 98, 132, 116, 140) + e5pPoint(54, 217, f.gut, 101, 211, 148, 203) + e5pPoint(299, 266, f.bladder, 244, 262, 200, 262));
    return e5pFoot(e5pOne(290, 0, s), f.foot, 1);
  };

  /* Antidotes: six cut-outs, six matching teeth */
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

  /* Chemo: one bag, four places with fast-dividing cells */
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

  /* Clot drugs: chips and mesh over a crack in a wall */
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

  /* First pass: the same dose by two roads */
  CSV_DRAW['e5-first-pass'] = function(f){
    function dose(x, y, n){ return map([[-9, -20], [9, -20], [-9, -4], [9, -4], [-9, 12], [9, 12]].slice(0, n), function(p){ return D(x + p[0], y + p[1] + 4, 6, 'e5p-oxy'); }); }
    function blood(y, n){ return '<path d="M254 ' + y + ' H356" class="e5p-vessel" style="stroke-width:44"/>' + map([[268, 9], [284, -9], [300, 9], [316, -9], [332, 9], [268, -9]].slice(0, n), function(p){ return D(p[0], y + p[1], 6, 'e5p-oxy'); }) + L('M343 ' + (y - 6) + ' l6 6 l-6 6', 'e5p-flow'); }
    var s = T(180, 18, f.a, {fs:17, c:'csv-th'}) + I(0, R(4, 28, 352, 132, 'e5p-bg', 18));
    s += I(1, dose(28, 82, 6) + A(48, 82, 66, 82, 'e5p-deep', 6)) + I(2, P('gut', 97, 82, .95) + T(97, 130, f.gut) + A(128, 82, 146, 82, 'e5p-deep', 6)) + I(3, P('liver', 190, 80, 1.25) + T(190, 48, f.liver) + A(230, 82, 250, 82, 'e5p-deep', 6));
    s += I(4, A(180, 108, 180, 128, 'csv-hotfill', 6) + map([[198, 114], [210, 122], [196, 128]], function(p){ return D(p[0], p[1], 6, 'e5p-amber'); }) + T(192, 150, f.tax, {c:'csv-tc'})) + I(5, blood(82, 3) + T(304, 124, f.blood));
    s += T(180, 186, f.b, {fs:17, c:'csv-th'}) + I(6, R(4, 198, 352, 88, 'e5p-bg', 18) + dose(28, 234, 6)) + I(7, A(48, 234, 250, 234, 'e5p-deep', 8)) + I(8, blood(234, 6) + T(304, 276, f.blood));
    return e5pFoot({h:288, s:s}, f.foot);
  };

  /* Narrow index: a shower dial with one thin safe slice */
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

  /* NSAIDs: one power strip, unplugged */
  CSV_DRAW['e5-nsaids'] = function(f){
    var X = [50, 136, 223, 310], s = I(0, R(20, 22, 44, 52, 'e5p-white', 7) + '<rect x="20" y="22" width="44" height="52" rx="7" class="e5p-line"/>' + R(33, 36, 5, 14, 'e5p-ink', 1) + R(46, 36, 5, 14, 'e5p-ink', 1) + D(42, 61, 3.5, 'e5p-ink'));
    s += I(1, A(72, 48, 98, 48, 'csv-hotfill', 9) + R(104, 38, 14, 5, 'e5p-ink', 1) + R(104, 53, 14, 5, 'e5p-ink', 1) + S('M116 32 H132 Q146 34 146 48 Q146 62 132 64 H116 Z', 'e5p-amber') + L('M146 48 H156 C176 48 176 62 176 74 V100', 'e5p-line', 5) + T(198, 44, f.plug, {a:'start', c:'csv-tc'}));
    s += I(1, map(X, function(x){ return L('M' + x + ' 116 V152', 'e5p-line', 4); }) + R(20, 96, 320, 32, 'e5p-deep', 9) + map(X, function(x){ return R(x - 12, 103, 24, 18, 'e5p-white', 5) + D(x - 4, 112, 2.4, 'e5p-ink') + D(x + 4, 112, 2.4, 'e5p-ink'); }));
    s += I(2, L('M66 159 L78 140', 'e5p-line', 3) + R(20, 158, 60, 40, 'e5p-teal', 7) + D(39, 178, 13, 'e5p-white') + D(39, 178, 6, 'e5p-teal') + L('M60 170 H72 M60 178 H72 M60 186 H72', 'e5p-wline', 3));
    s += P('stomach', 136, 178, .85, {c:'e5p-amber', d:3}) + I(3, D(144, 180, 4.5, 'e5p-white') + D(133, 189, 3.5, 'e5p-white') + D(151, 169, 3.5, 'e5p-white')) + P('kidney', 223, 178, .85, {c:'e5p-amber', d:4}) + P('drop', 310, 178, .85, {c:'e5p-amber', d:5});
    return e5pOne(272, 0, s + map(f.c, function(t, i){ return T(X[i], 223, t, {c:i ? 'csv-tc' : 'csv-th'}); }));
  };

  /* SSRIs: the same house, warming floor by floor */
  CSV_DRAW['e5-ssris'] = function(f){
    return e5pFoot(e5pThree(f.c, 130, [0, 0, 0], function(x, i, d){
      return I(d, S('M' + (x + 78) + ' 46 H' + (x + 90) + ' V72 H' + (x + 78) + ' Z M' + (x + 56) + ' 38 L' + (x + 110) + ' 82 H' + (x + 2) + ' Z', 'e5p-deep') + R(x + 7, 80, 98, 72, 'e5p-white', 0)) + P('fire', x + 56, 65, .4, {c:'e5p-gold', d:d}) +
        I(d + 1, (i > 1 ? R(x + 7, 80, 98, 36, 'e5p-gold', 0) : '') + (i ? R(x + 7, 116, 98, 36, 'e5p-gold', 0) : '')) + I(d, L('M' + (x + 7) + ' 82 V152 H' + (x + 105) + ' V82 M' + (x + 7) + ' 116 H' + (x + 105))) +
        I(d + 1, T(x + 56, 104, f.up, {c:i > 1 ? 'e5p-onpus' : 'csv-tm'}) + T(x + 56, 139, f.down, {c:i ? 'e5p-onpus' : 'csv-tm'}));
    }), f.foot, 1);
  };

  /* Tolerance, dependence, addiction */
  CSV_DRAW['e5-tolerance'] = function(f){
    function mug(x, y, k, empty){ return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + S('M-18 -14 H14 V10 Q14 18 6 18 H-10 Q-18 18 -18 10 Z', empty ? 'e5p-white' : 'e5p-teal') + L('M-18 -14 H14 V10 Q14 18 6 18 H-10 Q-18 18 -18 10 Z M14 -8 H20 Q26 -8 26 0 Q26 8 20 8 H14', 'e5p-line', 3) + (empty ? '' : L('M-9 -20 q-4 -5 0 -9 M4 -20 q-4 -5 0 -9', 'e5p-line', 2.4)) + '</g>'; }
    return e5pFoot(e5pThree(f.c, 136, [0, 0, 1], function(x, i, d){
      if (!i) return I(d, mug(x + 53, 68, .85)) + I(d + 1, A(x + 56, 92, x + 56, 112, 'e5p-deep', 7)) + I(d + 2, mug(x + 28, 141, .85) + mug(x + 78, 141, .85));
      if (i === 1) return P('person', x + 36, 119, 1, {d:d}) + I(d + 1, L('M' + (x + 15) + ' 88 l-6 -7 l8 -5 l-6 -8 M' + (x + 37) + ' 80 l-5 -8 l9 -4 l-5 -9 M' + (x + 58) + ' 88 l0 -8 l8 -2 l0 -9', 'e5p-hline', 3.2)) + I(d, mug(x + 86, 133, .78, 1));
      return I(d, L('M' + (x + 93) + ' 80 A42 42 0 0 0 ' + (x + 21) + ' 76 M' + (x + 19) + ' 116 A42 42 0 0 0 ' + (x + 91) + ' 120', 'e5p-hline', 6) + S('M' + (x + 11) + ' 90 L' + (x + 13) + ' 68 L' + (x + 31) + ' 80 Z M' + (x + 101) + ' 106 L' + (x + 99) + ' 128 L' + (x + 81) + ' 116 Z', 'e5p-amber')) + P('bottle', x + 56, 98, .82, {c:'e5p-amber', d:d + 1});
    }), f.foot);
  };

  /* Cholesterol medicines: a river of logs, three ways to clear it */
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

  /* Kinetics and dynamics: the letter's journey, then the reader's reaction */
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

  /* Agonist and antagonist: a key that opens the door, a plug that blocks the lock */
  CSV_DRAW['e5-agonist-antagonist'] = function(f){
    return e5pFoot(e5pTwo(f, 176, [0, 0], function(x, i, d){
      var s = I(d, R(x + 14, 44, 104, 146, 'e5p-deep', 4) + R(x + 22, 52, 88, 138, 'e5p-white', 0));
      if (!i) return s + I(d + 1, S('M' + (x + 22) + ' 52 L' + (x + 62) + ' 64 V200 L' + (x + 22) + ' 190 Z', 'e5p-teal') + D(x + 52, 130, 8, 'e5p-white')) + P('key', x + 78, 130, .95, {c:'e5p-deep', rot:-45, flip:true, d:d + 2}) + I(d + 2, L('M' + (x + 124) + ' 146 A34 34 0 0 0 ' + (x + 124) + ' 112', 'e5p-tline', 4.5) + S('M' + (x + 116) + ' 116 L' + (x + 121) + ' 101 L' + (x + 133) + ' 112 Z', 'e5p-teal') + T(x + 144, 92, f.k, {c:'csv-th'}));
      return s + I(d + 1, R(x + 24, 54, 84, 136, 'e5p-teal', 0) + L('M' + (x + 36) + ' 68 H' + (x + 72) + ' V176 H' + (x + 36) + ' Z', 'e5p-wline', 2)) + I(d + 2, D(x + 92, 130, 13, 'e5p-white') + D(x + 92, 130, 9, 'e5p-deep') + e5pPoint(x + 144, 77, f.p, x + 126, 80, x + 96, 124, {c:'csv-th'})) + P('key', x + 139, 130, .8, {c:'e5p-amber', rot:-45, flip:true, d:d + 3}) + P('cross', x + 142, 170, .5, {d:d + 3});
    }), f.foot);
  };

  /* a delivery truck, 60 wide, driving right */
  function truck(x, y, k, c, load){ return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + R(-30, -20, 38, 32, c, 3) + S('M10 -11 H20 L30 0 V12 H10 Z', c) + S('M14 -7 H18.5 L24 0 H14 Z', 'e5p-white') + (load || '') + D(-18, 14, 8, 'e5p-white') + D(-18, 14, 6, 'e5p-ink') + D(18, 14, 8, 'e5p-white') + D(18, 14, 6, 'e5p-ink') + '</g>'; }
  function loaf(x, y, k){ return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + S('M-14 8 V-2 C-20 -12 20 -12 14 -2 V8 Z', 'e5p-gold') + L('M-6 -5 L-4 0 M2 -6 L4 -1', 'e5p-line', 1.8) + '</g>'; }

  /* Steroids: the bakery and the truck */
  CSV_DRAW['e5-steroids'] = function(f){
    return e5pFoot(e5pThree(f.c, 158, [0, 1, 0], function(x, i, d){
      var s = I(d, R(x + 14, 62, 84, 64, 'e5p-deep', 3) + map([0, 1, 2, 3, 4, 5], function(j){ return S('M' + (x + 8 + j * 16) + ' 46 H' + (x + 24 + j * 16) + ' V62 A8 8 0 0 1 ' + (x + 8 + j * 16) + ' 62 Z', j % 2 ? 'e5p-white' : 'e5p-teal'); }) + S('M' + (x + 32) + ' 120 V98 A24 24 0 0 1 ' + (x + 80) + ' 98 V120 Z', 'e5p-white'));
      s += i === 2 ? P('fire', x + 56, 101, .58, {c:'e5p-amber', d:d + 1}) : I(d + 1, L('M' + (x + 42) + ' 114 H' + (x + 70) + ' M' + (x + 46) + ' 107 H' + (x + 66), 'e5p-mline', 4));
      if (i === 1) return s + I(d + 2, '<path d="M' + (x + 24) + ' 140 H' + (x + 64) + ' V150 H' + (x + 76) + ' L' + (x + 86) + ' 160 V172 H' + (x + 24) + ' Z" class="e5p-ring"/>') + P('cross', x + 48, 157, .42, {d:d + 2});
      return s + I(d + 2, i ? truck(x + 56, 164, .72, 'e5p-teal', loaf(-11, -3, .8)) : truck(x + 56, 158, 1.25, 'e5p-teal', loaf(-20, -10, .55) + loaf(-3, -10, .55) + loaf(-20, 2, .55) + loaf(-3, 2, .55)));
    }), f.foot);
  };

  /* Nitroglycerin: narrow and wide hoses */
  CSV_DRAW['e5-nitroglycerin'] = function(f){
    return e5pFoot(e5pTwo(f, 196, [1, 0], function(x, i, d){
      var c = x + 86, w = i ? 38 : 12, y = 184;
      return P('heart', c, 82, 1.6, {c:'e5p-teal', d:d}) + I(d + 1, L('M' + c + ' 64 C' + (c - 6) + ' 78 ' + (c - 27) + ' 68 ' + (c - 29) + ' 90 M' + c + ' 64 C' + (c + 3) + ' 82 ' + (c - 4) + ' 94 ' + c + ' 110 M' + c + ' 64 C' + (c + 6) + ' 78 ' + (c + 27) + ' 68 ' + (c + 29) + ' 90', 'e5p-wline', i ? 7 : 2)) +
        I(d + 1, L('M' + (x + 3) + ' ' + y + ' H' + (x + 169), 'e5p-line', w + 7).replace('style="', 'style="stroke-linecap:butt;') + L('M' + (x + 3) + ' ' + y + ' H' + (x + 169), 'e5p-sline ' + (i ? 'e5p-teals' : 'e5p-ambers'), w).replace('style="', 'style="stroke-linecap:butt;')) +
        I(d + 2, A(c, i ? 159 : 172, c, i ? 137 : 136, i ? 'e5p-deep' : 'csv-hotfill', i ? 6 : 16)) + (i ? '' : I(d + 2, L('M' + (c - 60) + ' 66 q-7 14 0 28 M' + (c + 60) + ' 66 q7 14 0 28', 'e5p-hline', 3.4)));
    }), f.foot, 1);
  };

  /* Benzodiazepines: a brake pedal pressed lightly, pressed to the floor, then cut */
  CSV_DRAW['e5-benzodiazepines'] = function(f){
    return e5pFoot(e5pThree(f.c, 126, [0, 1, 1], function(x, i, d){
      if (i === 2) return I(d, S('M' + (x + 6) + ' 84 L' + (x + 106) + ' 136 V146 H' + (x + 6) + ' Z', 'e5p-deep')) + I(d + 1, '<g transform="translate(' + (x + 50) + ' 84) rotate(27.5)">' + P('car', 0, 0, 1, {c:'e5p-teal'}) + '</g>' + A(x + 74, 64, x + 102, 79, 'csv-hotfill', 7) + L('M' + (x + 12) + ' 50 H' + (x + 30) + ' M' + (x + 8) + ' 60 H' + (x + 20), 'e5p-hline', 3));
      var a = i ? -7 : -27, k = i ? 4 : 11, top = i ? 131 : 104;
      var s = I(d, R(x + 8, 140, 96, 6, 'e5p-deep', 2) + L('M' + (x + 78) + ' 140 ' + map([1, 2, 3, 4], function(j){ return 'L' + (x + (j % 2 ? 86 : 70)) + ' ' + (140 - j * (140 - top) / 5) + ' '; }) + 'L' + (x + 78) + ' ' + top, 'e5p-mline', 3) + '<g transform="translate(' + (x + 16) + ' 137) rotate(' + a + ')">' + R(0, -10, 84, 10, 'e5p-teal', 4) + L('M14 -9 V-2 M26 -9 V-2 M38 -9 V-2 M50 -9 V-2 M62 -9 V-2', 'e5p-wline', 2.2) + '</g>' + D(x + 16, 135, 6, 'e5p-deep'));
      if (!i) return s + I(d + 1, '<g transform="translate(' + (x + 56) + ' 97) rotate(-27)">' + P('pill', 0, -4, .72, {rot:35}) + '</g>' + A(x + 46, 52, x + 46, 70, 'e5p-deep', 5));
      return s + P('pill', x + 34, 113, .66, {d:d + 1, rot:30}) + P('cup', x + 80, 102, .72, {c:'e5p-gold', d:d + 2}) + P('bottle', x + 52, 82, .72, {c:'e5p-amber', d:d + 2}) + I(d + 2, A(x + 22, 50, x + 22, 84, 'csv-hotfill', 8));
    }), f.foot);
  };

  /* High-alert medicines: a knife's nick, a chainsaw's cut */
  CSV_DRAW['e5-high-alert-meds'] = function(f){
    return e5pFoot(e5pTwo(f, 158, [0, 1], function(x, i, d){
      if (!i) return I(d, S('M' + (x + 14) + ' 152 H' + (x + 82) + ' L' + (x + 86) + ' 161 L' + (x + 90) + ' 152 H' + (x + 158) + ' V178 H' + (x + 14) + ' Z', 'e5p-gold') + L('M' + (x + 26) + ' 170 H' + (x + 62) + ' M' + (x + 104) + ' 168 H' + (x + 144), 'e5p-line', 2)) + I(d + 1, '<g transform="translate(' + (x + 86) + ' 100) rotate(-14)">' + S('M-58 -10 H22 V14 H-34 C-46 12 -54 2 -58 -10 Z', 'e5p-white') + L('M-58 -10 H22 V14 H-34 C-46 12 -54 2 -58 -10 Z', 'e5p-line', 2.6) + R(20, -12, 44, 18, 'e5p-deep', 6) + D(32, -3, 2.4, 'e5p-white') + D(50, -3, 2.4, 'e5p-white') + '</g>');
      var t = ''; for (var j = 0; j < 9; j++) t += 'M' + (-66 + j * 9) + ' 11 l4 6 l4 -6 Z M' + (-66 + j * 9) + ' -11 l4 -6 l4 6 Z ';
      return I(d, S('M' + (x + 14) + ' 152 H' + (x + 58) + ' l6 8 l-6 8 l8 10 H' + (x + 14) + ' Z M' + (x + 158) + ' 152 H' + (x + 100) + ' l-5 9 l7 8 l-4 9 H' + (x + 158) + ' Z', 'e5p-gold') + L('M' + (x + 24) + ' 168 H' + (x + 50) + ' M' + (x + 112) + ' 166 H' + (x + 146), 'e5p-line', 2)) +
        I(d + 1, '<g transform="translate(' + (x + 92) + ' 90) rotate(-14)">' + S(t, 'e5p-deep') + S('M-60 -11 H22 V11 H-60 A11 11 0 0 1 -60 -11 Z', 'e5p-white') + L('M-60 -11 H22 V11 H-60 A11 11 0 0 1 -60 -11 Z', 'e5p-line', 2.6) + L('M22 -22 C30 -38 46 -38 52 -22 M58 -12 C76 -10 76 16 58 18', 'e5p-line', 7) + R(14, -24, 48, 46, 'e5p-amber', 8) + D(30, 0, 7, 'e5p-white') + '</g>') + I(d + 2, L('M' + (x + 72) + ' 146 l-8 -10 M' + (x + 82) + ' 142 l0 -11 M' + (x + 92) + ' 146 l8 -9', 'e5p-hline', 3));
    }), f.foot, 1);
  };

  /* Side effect, adverse reaction, allergy: a bump, a crash, the guards */
  CSV_DRAW['e5-adverse-reactions'] = function(f){
    return e5pFoot(e5pThree(f.c, 112, [0, 1, 1], function(x, i, d){
      var s = I(d, R(x + 6, 126, 100, 5, 'e5p-deep', 2));
      if (!i) return s + I(d + 1, truck(x + 37, 108, 1, 'e5p-teal')) + I(d + 1, '<g transform="translate(' + (x + 78) + ' 126) rotate(14)">' + R(-2.5, -36, 5, 36, 'e5p-deep', 1) + S('M-12 -36 V-50 A8 8 0 0 1 -4 -57 H8 A8 8 0 0 1 16 -50 V-36 Z', 'e5p-deep') + L('M-7 -47 H4', 'e5p-wline', 2.4) + '</g>' + L('M' + (x + 72) + ' 64 l-6 -7 M' + (x + 82) + ' 57 l-2 -9', 'e5p-line', 3));
      if (i === 1) return s + I(d + 1, R(x + 80, 56, 24, 70, 'e5p-deep', 2) + L('M' + (x + 80) + ' 74 H' + (x + 104) + ' M' + (x + 80) + ' 91 H' + (x + 104) + ' M' + (x + 80) + ' 108 H' + (x + 104) + ' M' + (x + 92) + ' 57 V74 M' + (x + 92) + ' 92 V108', 'e5p-wline', 2)) + I(d + 1, '<g transform="translate(' + (x + 46) + ' 98) rotate(14)">' + truck(0, 0, 1.05, 'e5p-amber') + '</g>') + I(d + 2, S('M' + (x + 76) + ' 70 l5 9 l10 -3 l-4 10 l8 7 l-11 2 l0 11 l-9 -7 l-9 6 l1 -11 l-10 -5 l10 -5 l-2 -10 Z', 'e5p-gold'));
      return s + I(d + 1, truck(x + 34, 110, .85, 'e5p-teal')) + P('shield', x + 84, 100, .78, {c:'e5p-amber', d:d + 2}) + P('bell', x + 84, 58, .52, {c:'e5p-amber', d:d + 2}) + I(d + 2, L('M' + (x + 64) + ' 50 q-5 7 0 15 M' + (x + 104) + ' 50 q5 7 0 15', 'e5p-hline', 3));
    }), f.foot, 1);
  };

  /* Oral diabetes medicines: a tank of sugar, the liver's tap, the insulin drain */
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

  /* Pain types: one spot, a vague area, a damaged wire */
  CSV_DRAW['e5-pain-types'] = function(f){
    return e5pFoot(e5pThree(f.c, 118, [0, 0, 1], function(x, i, d){
      var c = x + 56, s = '';
      if (!i) return I(d, '<g transform="translate(' + c + ' 90) rotate(-35)">' + S('M-32 -9 H32 C32 -22 50 -20 47 -8 C53 -3 53 3 47 8 C50 20 32 22 32 9 H-32 C-32 22 -50 20 -47 8 C-53 3 -53 -3 -47 -8 C-50 -20 -32 -22 -32 -9 Z', 'e5p-teal') + L('M-3 -11 L4 -4 L-4 3 L3 11', 'e5p-wline', 4) + '</g>') + I(d + 1, '<circle cx="' + c + '" cy="90" r="19" class="e5p-hline" style="stroke-width:4"/>' + A(c - 36, 50, c - 17, 72, 'csv-hotfill', 7));
      if (i === 1) return I(d, D(c, 90, 48, 'e5p-hotbg') + '<circle cx="' + c + '" cy="90" r="48" class="e5p-ring"/><circle cx="' + c + '" cy="90" r="39" class="e5p-ring"/>') + P('stomach', c, 90, 1, {d:d}) + I(d + 1, L('M' + (c - 8) + ' 98 q5 -7 10 0 t10 0', 'e5p-wline', 3.4));
      s = I(d, L('M' + (x + 3) + ' 90 H' + (x + 40) + ' M' + (x + 74) + ' 90 H' + (x + 109), 'e5p-sline e5p-teals', 20).replace('style="', 'style="stroke-linecap:butt;') + L('M' + (x + 40) + ' 84 q9 -2 12 -11 M' + (x + 40) + ' 90 H' + (x + 52) + ' M' + (x + 40) + ' 96 q9 2 11 10 M' + (x + 74) + ' 84 q-8 -2 -10 -11 M' + (x + 74) + ' 90 H' + (x + 63) + ' M' + (x + 74) + ' 96 q-8 2 -9 11', 'e5p-line', 3));
      return s + I(d + 1, S('M' + (c + 6) + ' 38 L' + (c - 10) + ' 60 H' + (c - 1) + ' L' + (c - 5) + ' 76 L' + (c + 13) + ' 54 H' + (c + 3) + ' Z', 'e5p-amber') + L('M' + (x + 24) + ' 68 l-9 -9 M' + (x + 88) + ' 68 l9 -9 M' + (x + 26) + ' 113 l-8 9 M' + (x + 86) + ' 113 l8 9 M' + c + ' 118 v12', 'e5p-hline', 3.6));
    }), f.foot);
  };

  /* Immobility: one body in bed, six places */
  CSV_DRAW['e5-immobility'] = function(f){
    var B = 'M92 106 C120 98 170 98 200 106 L318 110 Q326 100 334 100 Q340 102 338 116 V140 H92 Q82 140 82 123 Q82 108 92 106 Z';
    var s = I(0, R(20, 146, 326, 16, 'e5p-deep', 5) + R(14, 84, 9, 104, 'e5p-deep', 3) + R(342, 122, 9, 66, 'e5p-deep', 3) + R(28, 130, 48, 16, 'e5p-soft', 7) + '<rect x="28" y="130" width="48" height="16" rx="7" class="e5p-line"/>');
    s += I(0, D(56, 110, 22, 'e5p-white') + '<circle cx="56" cy="110" r="22" class="e5p-line"/>' + S(B, 'e5p-white') + L(B) + L('M212 117 H322', 'e5p-tline', 5));
    s += P('lungs', 112, 121, .55, {c:'e5p-amber', d:1}) + P('gut', 157, 121, .5, {c:'e5p-amber', d:1}) + P('bladder', 194, 122, .5, {c:'e5p-amber', d:1}) + I(1, R(258, 111, 20, 12, 'e5p-amber', 6) + R(171, 141, 34, 6, 'e5p-amber', 3) + S('M216 132 Q246 122 276 132 Q246 142 216 132 Z', 'e5p-amber'));
    s += I(2, e5pPoint(82, 34, f.lungs, 90, 58, 108, 104) + e5pPoint(168, 34, f.gut, 164, 58, 158, 104) + e5pPoint(243, 34, f.bladder, 232, 58, 197, 106) + e5pPoint(316, 34, f.clot, 304, 58, 270, 113));
    s += I(3, e5pPoint(116, 196, f.skin, 160, 180, 184, 146) + e5pPoint(272, 196, f.muscle, 266, 180, 250, 134));
    return e5pFoot(e5pOne(222, 0, s), f.foot);
  };

  /* Infection precautions: how far each kind of germ travels */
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

  /* Pressure injury: the same block of tissue, damaged deeper each time */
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

  /* Wound healing: edges together, or filled from the bottom; the scar below */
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

  /* The nursing process: five steps that loop */
  CSV_DRAW['e5-nursing-process'] = function(f){
    var N = [[180, 44, 'lens'], [308, 112, 'bulb'], [256, 236, 'chart'], [104, 236, 'hand'], [52, 112, 'check']], G = [[216, 50, 278, 82], [297, 184, 282, 208], [220, 236, 140, 236], [78, 208, 63, 184], [82, 82, 144, 50]];
    var s = map(N, function(n, i){ return I(i, D(n[0], n[1], 29, 'e5p-white') + '<circle cx="' + n[0] + '" cy="' + n[1] + '" r="29" class="e5p-line"/>') + P(n[2], n[0], n[1], .66, {d:i}) + T(n[0], n[1] + 47, f.st[i][0], {c:'csv-th'}) + T(n[0], n[1] + 65, f.st[i][1], {c:'csv-t'}) + I(i + 1, A(G[i][0], G[i][1], G[i][2], G[i][3], 'e5p-deep', 8)); });
    return e5pFoot(e5pOne(308, 0, s + P('car', 180, 168, 1.25, {c:'e5p-teal', d:0})), f.foot);
  };

  /* Dosage: eggs needed over eggs in a box, then the same sum for a medicine */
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
