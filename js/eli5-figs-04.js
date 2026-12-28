/* Explain It pictures, batch 4: the drawings, no words (rules: ELI5-PICTURES-GUIDE.md) */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 25000); }, 2000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }
(function(){
  var I = e5pIn, S = e5pShape, D = e5pDot, L = e5pLine, R = csvRect, A = e5pArrow, T = e5pLab, P = e5pPart;
  function at(x, y, k, r){ return 'translate(' + x + ' ' + y + ')' + (r ? ' rotate(' + r + ')' : '') + (k ? ' scale(' + k + ')' : ''); }
  function G(s, tf){ return '<g transform="' + tf + '">' + s + '</g>'; }
  function E(x, y, a, b, c, r){ return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" class="' + c + '"' + (r ? ' transform="rotate(' + r + ' ' + x + ' ' + y + ')"' : '') + '/>'; }
  /* a hollow tube: wall and what is in it */
  function tube(d, w, c, wall){ return L(d, wall || 'e5p-line', w) + L(d, c, w - 6); }

  /* Appendicitis: the same appendix blocked, swollen, burst */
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

  /* Quiet heart attack: same fire in both hearts, but one alarm is quiet */
  CSV_DRAW['e5-heart-attack-women'] = function(f){
    return e5pFoot(e5pTwo(f, 176, [1, 1], function(x, i, d){
      var cx = x + 86, s = I(d, P('heart', cx, 152, 1.75) + P('fire', cx, 150, 1.05, {c:'e5p-amber'}) );
      s += I(d + 1, R(cx - 24, 50, 48, 11, 'e5p-deep', 4) + S('M' + (cx - 17) + ' 61 H' + (cx + 17) + ' L' + (cx + 11) + ' 71 H' + (cx - 11) + ' Z', 'e5p-teal'));
      s += I(d + 2, (i ? [7] : [10, 21, 32]).map(function(r){ return [1, -1].map(function(m){ var a = cx + m * (24 + r * .75), h = r * .7; return L('M' + a + ' ' + (60 - h) + ' Q' + (a + m * r * .5) + ' 60 ' + a + ' ' + (60 + h), 'e5p-hline', i ? 2.6 : 4.5); }).join(''); }).join(''));
      return s;
    }), f.foot, 1);
  };

  /* Fractures: a cast clamps the bone; traction pulls, and its weight hangs off the floor */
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

  /* Hip replacement: ball in or out of the cup, and the three moves that tip it out */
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

  /* Phantom pain: the lower leg is gone, but the brain's map still has it */
  CSV_DRAW['e5-amputation'] = function(f){
    function body(hot, w){ var c = w || 'e5p-teal';
      return D(0, -23, 7, c) + S('M-9 -14 H9 Q14 -14 14 -9 V8 H9 V' + (hot ? 17 : 30) + ' Q9 ' + (hot ? 20 : 30) + ' 5 ' + (hot ? 20 : 30) + ' Q1.5 ' + (hot ? 20 : 30) + ' 1.5 ' + (hot ? 17 : 30) + ' V11 H-1.5 V30 H-9 V8 H-14 V-9 Q-14 -14 -9 -14 Z', c); }
    return e5pFoot(e5pOne(252, 0, I(1, body(1), at(76, 122, 3.5)) + I(2, '<path d="M82 196 V227 H107 V196" class="e5p-ring"/>' + L('M122 192 l12 8 l-10 6 l12 8 M119 226 l12 4 M94 236 l2 8', 'e5p-hline', 4)) + T(146, 210, f.gone, {a:'start', c:'csv-tc'}) +
      I(3, P('brain', 278, 52, 1.35) + L('M278 94 V104', '', 4) + R(234, 104, 88, 92, 'e5p-cell', 10)) + I(4, body(0) + R(1.5, 18, 7.5, 12, 'e5p-amber', 0), at(278, 150, 1.32)) + T(278, 217, f.map, {c:'csv-th'})), f.foot);
  };

  /* Gout: crystals at the bottom of the glass, crystals in the toe joint */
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

  /* Diverticulosis and diverticulitis: quiet pouches; one pouch with stuck stool, inflamed */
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

  /* Ostomies: the small intestine or the end of the colon opens on the belly */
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

  /* Low platelets: cracks in a vessel wall, plugged or leaking */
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

  /* Leukemia and lymphoma: a factory full of broken white cells; swollen nodes on the body */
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

  /* Radiation: a beam from outside, or a source inside with staff standing back */
  CSV_DRAW['e5-radiation-therapy'] = function(f){
    return e5pTwo(f, 184, [0, 1], function(x, i, d){
      var cx = x + 86;
      if (!i) return I(d + 1, S('M' + (cx + 6) + ' 84 H' + (cx + 28) + ' L' + (cx + 36) + ' 152 H' + (cx - 2) + ' Z', 'e5p-bag hot')) + I(d, P('bed', cx, 156, 2) + R(cx - 27, 42, 88, 26, 'e5p-deep', 8) + S('M' + (cx - 5) + ' 68 H' + (cx + 39) + ' L' + (cx + 32) + ' 86 H' + (cx + 2) + ' Z', 'e5p-teal') + D(cx + 17, 159, 6, 'e5p-stone'));
      return I(d, P('person', x + 50, 152, 1.35)) + I(d + 1, D(x + 50, 172, 7, 'e5p-stone') + [15, 26, 37, 48, 59].map(function(r){ var c = r * .64, n = r * .77; return L('M' + (x + 50 + c) + ' ' + (172 - n) + ' A' + r + ' ' + r + ' 0 0 1 ' + (x + 50 + r) + ' 172', 'e5p-hline', 3); }).join('')) +
        I(d + 2, R(x + 114, 98, 9, 104, 'e5p-deep', 3) + P('nurse', x + 146, 176, .78) + P('clock', x + 146, 66, .72) + A(x + 128, 126, x + 164, 126, 'e5p-teal', 7));
    });
  };

  /* Tracheostomy: side view of the head; the tube goes through the neck into the windpipe */
  CSV_DRAW['e5-tracheostomy'] = function(f){
    var s = I(0, S('M206 276 V200 C226 178 236 152 232 120 C226 74 190 42 146 42 C106 42 78 68 76 100 C76 110 74 116 70 124 L54 148 C52 153 56 157 65 158 L68 166 L62 172 L68 180 C67 190 70 200 80 202 C96 205 110 204 116 212 V276 Z', 'e5p-soft') + S('M206 276 V200 C226 178 236 152 232 120 C226 74 190 42 146 42 C106 42 78 68 76 100 C76 110 74 116 70 124 L54 148 C52 153 56 157 65 158 L68 166 L62 172 L68 180 C67 190 70 200 80 202 C96 205 110 204 116 212 V276', 'e5p-line'));
    s += I(1, L('M80 146 H132 Q160 146 160 176 V267 M84 173 H128 Q150 173 160 190', 'e5p-mline', 20) + L('M72 148 L80 146 H132 Q160 146 160 176 V267 M78 173 H128 Q150 173 160 190', 'e5p-wline', 15) + R(150, 250, 20, 26, 'e5p-muted', 0) + R(152.5, 246, 15, 30, 'e5p-white', 0));
    s += I(2, R(117.5, 219, 87, 9, 'e5p-white', 0) + L('M117 218 H205 M117 229 H205', '', 2) + L('M100 240 H146 Q160 240 160 252 V262', 'e5p-sline e5p-teals', 13) + R(107, 212, 9, 50, 'e5p-deep', 3));
    s += I(3, A(28, 240, 90, 240, 'e5p-teal', 11) + T(12, 220, f.door, {a:'start', c:'csv-th'})) + I(1, T(14, 128, f.nose, {a:'start', c:'csv-tm'}) + L('M20 150 H48 M41 144 L48 150 L41 156', 'e5p-mline', 3));
    f.care.forEach(function(c, i){ s += I(4 + i, P('check', 262, 100 + i * 56, .5) + T(282, 97 + i * 56, c, {a:'start'})); });
    return e5pFoot({h:284, s:I(0, csvRect(4, 4, 352, 272, 'e5p-bg', 18)) + s}, f.foot);
  };

  /* Thoracentesis and paracentesis: which space the needle drains */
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

  /* Aortic aneurysm: the big artery from the heart, bulging below the kidneys */
  CSV_DRAW['e5-aaa'] = function(f){
    var c = 'e5p-sline e5p-teals';
    return e5pFoot(e5pOne(284, 0, I(0, L('M150 150 H112 M150 150 H188', c, 8) + P('kidney', 86, 152, 1.15) + P('kidney', 216, 152, 1.15, {flip:true}) + P('heart', 108, 66, 1.25, {c:'e5p-deep'}) + L('M112 44 C112 14 152 14 152 46 V232', c, 21) + L('M152 230 L128 280 M152 230 L176 280', c, 14)) +
      I(1, S('M141 172 C141 184 116 186 116 208 C116 230 141 230 141 242 H163 C163 230 188 230 188 208 C188 186 163 184 163 172 Z', 'e5p-amber')) + I(2, A(146, 208, 125, 208, 'e5p-white', 6) + A(158, 208, 179, 208, 'e5p-white', 6)) +
      I(1, e5pPoint(232, 84, f.aorta, 226, 79, 163, 79, {a:'start', c:'csv-th'}) + e5pPoint(232, 213, f.spot, 226, 208, 190, 208, {a:'start', c:'csv-tc'}))), f.foot, 1);
  };

  /* Pericarditis and endocarditis: a rough bag outside, germs on the valves inside */
  CSV_DRAW['e5-pericarditis-endocarditis'] = function(f){
    var H = 'M0 50 C-34 28 -52 8 -52 -14 C-52 -34 -38 -46 -23 -46 C-12 -46 -4 -40 0 -31 C4 -40 12 -46 23 -46 C38 -46 52 -34 52 -14 C52 8 34 28 0 50 Z';
    return e5pTwo(f, 176, [1, 1], function(x, i, d){
      var cx = x + 86, o = at(cx, 116);
      if (!i) return I(d + 1, G(S('M0 68 L-10 55 L-22 54 L-27 42 L-41 38 L-44 25 L-57 17 L-56 4 L-68 -7 L-62 -19 L-69 -32 L-58 -40 L-57 -54 L-43 -55 L-34 -66 L-22 -59 L-9 -65 L0 -53 L9 -65 L22 -59 L34 -66 L43 -55 L57 -54 L58 -40 L69 -32 L62 -19 L68 -7 L56 4 L57 17 L44 25 L41 38 L27 42 L22 54 L10 55 Z', 'e5p-bag hot'), 'scale(1.1)') + G(S(H, 'e5p-heart'), 'scale(1.24)'), o);
      return I(d, R(-23, -96, 46, 60, 'e5p-deep', 0) + G(S(H, 'e5p-heart'), 'scale(1.3)') + S('M-15 -96 H15 V-34 C30 -26 40 -14 36 4 C32 24 14 40 0 48 C-14 40 -32 24 -36 4 C-40 -14 -30 -26 -15 -34 Z', 'e5p-white') + L('M-15 -30 L-5 -46 M15 -30 L5 -46', '', 5), at(cx, 126)) +
        I(d + 2, [[-15, -39, 5], [-9, -47, 6], [-4, -39, 5], [15, -38, 5], [10, -47, 6], [4, -53, 3.5], [-5, -66, 3.5], [6, -76, 3.5], [-4, -87, 3]].map(function(q){ return D(q[0], q[1], q[2], 'e5p-amber'); }).join(''), at(cx, 126));
    });
  };

  /* Epidural and subdural: blood above the brain's covering (artery) or under it (veins) */
  CSV_DRAW['e5-head-injury'] = function(f){
    return e5pTwo(f, 186, [1, 1], function(x, i, d){
      var cx = x + 86, o = at(cx, 104), s;
      s = I(d, D(0, 0, 68, 'e5p-deep') + D(0, 0, 59, 'e5p-white') + S('M-3 -52 C-34 -54 -52 -30 -52 0 C-52 30 -30 52 -3 52 Z', 'e5p-teal') + S(i ? 'M3 -40 C24 -40 34 -22 34 2 C34 26 22 46 3 50 Z' : 'M3 -52 C10 -52 14 -50 17 -48 Q-1 4 40 35 C30 46 16 52 3 52 Z', 'e5p-teal') + L('M-40 -14 C-32 -22 -26 -8 -16 -16 M-42 8 C-32 0 -28 16 -16 8 M-32 30 C-24 22 -20 36 -12 28' , 'e5p-wline', 3), o);
      s += I(d + 1, S(i ? 'M4 -55 C38 -54 55 -28 55 0 C55 30 36 53 4 55 C26 46 39 26 39 2 C39 -24 26 -42 4 -44 Z' : 'M24 -53 A58 58 0 0 1 47 34 Q4 4 24 -53 Z', 'e5p-amber'), o);
      return s + I(d + 1, P(i ? 'calendar' : 'clock', x + 24, 190, .62, {c:'e5p-amber'}) + T(x + 48, 196, f[i ? 'b' : 'a'].lab, {a:'start', c:'csv-tc'}));
    });
  };

  /* After a mastectomy: fewer nodes in the armpit, so fluid backs up in the arm */
  CSV_DRAW['e5-breast-cancer'] = function(f){
    return e5pFoot(e5pTwo(f, 196, [0, 1], function(x, i, d){
      var way = 'M104 84 C74 90 58 122 50 176', w = i ? 54 : 34, s;
      s = I(d, S('M138 30 H154 Q172 30 172 48 V208 Q172 226 154 226 H118 C120 190 116 150 106 116 L100 68 C116 64 134 60 138 30 Z', 'e5p-teal') + P('hand', 47, i ? 206 : 200, .62, {rot:186}) + L(way, 'e5p-line', w) + L(way, i ? 'e5p-sline e5p-golds' : 'e5p-wline', w - 6), at(x, 0));
      s += I(d + 1, i ? '' : A(51, 176, 58, 140, 'e5p-teal', 7) + A(62, 128, 82, 100, 'e5p-teal', 7), at(x, 0));
      s += I(d + 2, [[110, 86], [124, 100], [113, 107], [127, 118], [128, 83]].map(function(q, n){ return i && (n == 1 || n == 2) ? D(q[0], q[1], 6, 'e5p-white') + '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="6" class="e5p-ring"/>' : D(q[0], q[1], 6.5, 'e5p-oxy'); }).join(''), at(x, 0));
      return s + I(d + 2, T(x + 8, 50, f[i ? 'b' : 'a'].lab, {a:'start', c:i ? 'csv-tc' : 'csv-th'}));
    }), f.foot, 1);
  };

  /* Transplant: the immune system is a guard dog, the medicine is its leash */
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

  /* Hypoxia: early (awake, restless, fast pulse) and late (sleepy, blue lips, slow pulse) */
  CSV_DRAW['e5-hypoxia'] = function(f){
    return e5pFoot(e5pTwo(f, 186, [1, 1], function(x, i, d){
      var cx = x + 86, s = I(d, S('M-58 72 C-58 38 -30 32 -13 28 V14 H13 V28 C30 32 58 38 58 72 Z', 'e5p-deep') + G(D(0, -14, 36, 'e5p-teal') + (i ? L('M-20 -16 q6 6 12 0 M8 -16 q6 6 12 0', 'e5p-wline', 3.5) + E(0, 5, 11, 5.5, 'e5p-stone') : D(-13, -18, 7, 'e5p-white') + D(13, -18, 7, 'e5p-white') + D(-12, -18, 3.2, 'e5p-ink') + D(14, -18, 3.2, 'e5p-ink') + L('M-19 -31 L-9 -33 M19 -31 L9 -33 M-8 6 H8', 'e5p-wline', 3)), i ? 'rotate(16 0 20)' : 'rotate(0)'), at(cx, 88));
      s += I(d + 1, i ? T(x + 10, 56, f.b.lab, {a:'start', c:'csv-tc'}) + L('M' + (x + 38) + ' 74 L' + (cx - 10) + ' 91', 'e5p-lead') : L('M-48 -34 q-8 18 0 36 M-60 -28 q-6 12 0 24 M48 -34 q8 18 0 36 M60 -28 q6 12 0 24', 'e5p-hline', 4), i ? '' : at(cx, 88));
      function beat(n, w){ var p = 'M' + (x + 12) + ' 192'; for (var k = 0; k < n; k++) p += ' h' + w + ' l4 -20 l6 28 l4 -8'; return p + ' H' + (x + 160); }
      return s + I(d + 2, R(x + 6, 164, 160, 46, 'e5p-white', 10) + L(i ? beat(2, 34) : beat(7, 6), 'e5p-hline', 3));
    }), f.foot, 1);
  };

  /* Antibiotics: the drug hits the wall only bacteria have */
  CSV_DRAW['e5-antibiotics'] = function(f){
    return e5pFoot(e5pTwo(f, 176, [1, 0], function(x, i, d){
      var cx = x + 86, s = I(d, P('pill', cx, 54, .72));
      if (i) return s + I(d, D(cx, 144, 44, 'e5p-cell') + D(cx, 144, 15, 'e5p-teal')) + I(d + 1, A(cx - 6, 74, cx - 46, 100, 'e5p-deep', 6) + A(cx + 6, 74, cx + 46, 100, 'e5p-deep', 6));
      return s + I(d, '<rect x="-54" y="-32" width="108" height="64" rx="32" class="e5p-line" style="stroke-width:12;stroke-dasharray:11 7;stroke-linecap:butt"/>' + R(-46, -24, 92, 48, 'e5p-amber', 24) + D(-20, 4, 4, 'e5p-white') + D(18, 8, 4, 'e5p-white') + D(26, -8, 3, 'e5p-white') + D(-28, -8, 3, 'e5p-white'), at(cx, 144)) +
        I(d + 1, S('M-22 -44 L-9 -22 L-14 -12 L0 -20 L12 -10 L10 -24 L22 -44 Z', 'e5p-hotbg') + D(-7, -30, 5, 'e5p-amber') + D(8, -35, 4, 'e5p-amber') + D(3, -25, 3, 'e5p-amber'), at(cx, 144)) + I(d + 2, A(cx - 26, 72, cx - 34, 102, 'e5p-deep', 6) + A(cx + 26, 72, cx + 34, 102, 'e5p-deep', 6) + L('M' + (cx - 72) + ' 172 l-6 9 M' + (cx + 72) + ' 172 l6 9 M' + (cx - 70) + ' 118 l-7 -8 M' + (cx + 70) + ' 118 l7 -8', 'e5p-hline', 4));
    }), f.foot);
  };

  /* Heparin pulls dominoes out of the line; warfarin stops the liver making them */
  CSV_DRAW['e5-anticoagulants'] = function(f){
    function dom(x, y, r, c){ return G(R(-6, -40, 12, 40, c || 'e5p-teal', 2) + D(0, -30, 2.4, 'e5p-white') + D(0, -10, 2.4, 'e5p-white') + L('M-3 -20 H3', 'e5p-wline', 2), at(x, y, 0, r)); }
    return e5pFoot(e5pTwo(f, 182, [0, 0], function(x, i, d){
      var s = I(d, L('M' + (x + 10) + ' 166 H' + (x + 162), 'e5p-mline', 3));
      if (!i) s += I(d, dom(x + 18, 160, 54, 'e5p-amber') + dom(x + 36, 160, 46, 'e5p-amber') + dom(x + 122, 164) + dom(x + 138, 164) + dom(x + 154, 164)) + I(d + 1, [0, 1].map(function(n){ var a = x + 86 + n * 18; return '<rect x="' + (a - 6) + '" y="124" width="12" height="40" rx="2" class="e5p-ring"/>' + dom(a, 88); }).join('') + A(x + 95, 120, x + 95, 94, 'e5p-deep', 6));
      else s += I(d, P('liver', x + 78, 74, 1.75)) + I(d + 1, dom(x + 24, 164) + dom(x + 42, 164) + [66, 90, 114, 138].map(function(q){ return '<rect x="' + (x + q - 6) + '" y="124" width="12" height="40" rx="2" class="e5p-ring"/>'; }).join('') + P('cross', x + 102, 114, .46));
      return s + I(d + 2, P(i ? 'calendar' : 'clock', x + 44, 189, .5) + T(x + 66, 194, f[i ? 'b' : 'a'].lab, {a:'start', c:'csv-th'}));
    }), f.foot, 1);
  };

  /* Half-life: a glass that is half emptied at every step */
  CSV_DRAW['e5-half-life'] = function(f){
    return e5pFoot(e5pOne(196, 0, [1, .5, .25, .125].map(function(v, i){
      var cx = 48 + i * 88, h = 96 * v, w = 25 + 7 * v;
      return I(i * 2, S('M' + (cx - 34) + ' 46 H' + (cx + 34) + ' L' + (cx + 25) + ' 150 H' + (cx - 25) + ' Z', 'e5p-white') + S('M' + (cx - w) + ' ' + (150 - h) + ' H' + (cx + w) + ' L' + (cx + 25) + ' 150 H' + (cx - 25) + ' Z', 'e5p-gold') + L('M' + (cx - 34) + ' 46 L' + (cx - 25) + ' 150 H' + (cx + 25) + ' L' + (cx + 34) + ' 46') + T(cx, 32, f.left[i], {fs:16, c:'csv-th'}) + T(cx, 174, f.time[i], {c:'csv-t'})) +
        (i < 3 ? I(i * 2 + 1, A(cx + 34, 190, cx + 56, 190, 'e5p-deep', 6)) : '');
    }).join('')), f.foot);
  };

  /* Beta-blocker covers the heart's button; ACE inhibitor lets the vessel open wide */
  CSV_DRAW['e5-bb-acei'] = function(f){
    return e5pTwo(f, 178, [0, 0], function(x, i, d){
      var cx = x + 86;
      if (!i) return I(d, P('heart', cx, 142, 2)) + I(d + 1, S('M' + (cx - 28) + ' 146 V132 A28 28 0 0 1 ' + (cx + 28) + ' 132 V146 Z', 'e5p-white') + R(cx - 15, 130, 30, 17, 'e5p-amber', 5) + R(cx - 34, 144, 68, 11, 'e5p-deep', 5) + L('M' + (cx - 28) + ' 146 V132 A28 28 0 0 1 ' + (cx + 28) + ' 132 V144', '', 3)) +
        I(d + 2, [[-42, 74], [40, 70], [2, 66]].map(function(q){ return '<rect x="-6" y="-6" width="12" height="12" rx="2" class="e5p-stone" transform="translate(' + (cx + q[0]) + ' ' + q[1] + ') rotate(45)"/>'; }).join('') + T(cx, 50, f.a.lab, {c:'csv-tc'}));
      return I(d, D(cx, 124, 68, 'e5p-deep') + D(cx, 124, 58, 'e5p-white') + D(cx, 124, 54, 'e5p-soft')) + I(d + 1, '<circle cx="' + cx + '" cy="124" r="24" class="e5p-ring"/>' + [0, 60, 120, 180, 240, 300].map(function(a){ return G(A(27, 0, 52, 0, 'e5p-teal', 7), at(cx, 124, 0, a)); }).join('')) + T(cx, 129, f.b.lab, {c:'csv-t'});
    });
  };

  /* Insulin types: when each one starts, peaks and ends, on the same clock */
  CSV_DRAW['e5-insulin-types'] = function(f){
    var W = ['M132 0 C140 0 140 -40 146 -40 C154 -40 156 0 176 0 Z', 'M136 0 C146 0 148 -34 158 -34 C172 -34 178 0 206 0 Z', 'M148 0 C166 0 178 -30 204 -30 C232 -30 242 0 286 0 Z', 'M148 0 C156 0 156 -12 168 -12 H330 C338 -12 340 -8 342 0 Z'], K = [[146, -40], [158, -34], [204, -30]];
    var s = f.rows.map(function(t, i){ var y = 62 + i * 58; return I(i * 2, T(16, y - 6, t, {a:'start', c:'csv-th'}) + S(W[i], 'e5p-teal') .replace('/>', ' transform="translate(0 ' + y + ')"/>') + L('M130 ' + y + ' H344', 'e5p-mline', 2)) + (K[i] ? I(i * 2 + 1, D(K[i][0], y + K[i][1], 7, 'e5p-stone')) : ''); }).join('');
    s += I(8, A(130, 254, 344, 254, 'e5p-deep', 4) + T(16, 259, f.time, {a:'start', c:'csv-tm'}));
    var y = 286;
    return e5pFoot({h:y + 8, s:e5pOne(264, 0, s).s + D(88, y, 7, 'e5p-stone') + T(102, y + 5, f.peak, {a:'start', c:'csv-tc'})}, f.foot, 1);
  };

  /* Digoxin: a rower with fast weak strokes, then slower strong ones */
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

  /* Diuretics: one kidney tube, and the place each kind blocks (a bigger stop = more salt left in the urine) */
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

  /* Antiseizure medicine: the pot stays calm on low heat, and boils over when doses are missed */
  CSV_DRAW['e5-antiseizure'] = function(f){
    return e5pTwo(f, 184, [0, 1], function(x, i, d){
      var cx = x + 86, s = i ? I(d + 1, S('M-60 -34 C-62 -52 -44 -58 -36 -50 C-30 -64 -10 -64 -4 -52 C6 -66 28 -62 30 -50 C44 -58 62 -50 60 -34 C66 -22 66 -8 60 -2 C54 -8 56 -22 50 -28 H-50 C-54 -18 -52 2 -60 8 C-68 0 -66 -22 -60 -34 Z', 'e5p-gold') + D(-44, -68, 5, 'e5p-gold') + D(14, -72, 6, 'e5p-gold') + D(48, -66, 4, 'e5p-gold'), at(cx, 118)) : '';
      s = I(d, R(cx - 50, 92, 100, 66, 'e5p-teal', 12) + R(cx - 66, 104, 20, 9, 'e5p-deep', 4) + R(cx + 46, 104, 20, 9, 'e5p-deep', 4) + R(cx - 54, 86, 108, 10, 'e5p-deep', 4) + P('brain', cx, 127, .8, {c:'e5p-soft'})) + s;
      s += I(d, L('M' + (cx - 58) + ' 166 H' + (cx + 58), 'e5p-mline', 5));
      return s + I(d + 1, (i ? [-46, -23, 0, 23, 46] : [-28, 0, 28]).map(function(q){ return P('fire', cx + q, i ? 188 : 183, i ? .68 : .34, {c:'e5p-amber'}); }).join(''));
    });
  };
})();
