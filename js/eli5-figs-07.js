/* Explain It pictures, batch 7: the drawings, no words (rules: ELI5-PICTURES-GUIDE.md) */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 25000); }, 2000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }
(function(){
  function el(x, y, rx, ry, c, tf){ return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" class="' + c + '"' + (tf ? ' transform="' + tf + '"' : '') + '/>'; }
  function at(x, y, s, k, d){ return e5pIn(d || 0, s, 'translate(' + x + ' ' + y + ')' + (k ? ' scale(' + k + ')' : '')); }
  function sugar(x, y){ return csvRect(x - 4.5, y - 4.5, 9, 9, 'e5p-gold', 2); }
  /* a key under the picture: items [[draw(x, y), text, x]] */
  function key(out, items){ var y = out.h + 14; items.forEach(function(q){ out.s += q[0](q[2], y) + e5pLab(q[2] + 13, y + 5, q[1], {a:'start', c:'csv-tm'}); }); return {h:y + 14, s:out.s}; }
  /* a curled baby inside the womb, head down, about 60 x 78 */
  function unborn(c){ return e5pLine('M6 6 C18 -8 12 -26 -2 -27', 'e5p-sline ' + c + 's', 23) + e5pDot(-3, 19, 18, c) + e5pLine('M-3 -29 C-20 -30 -24 -14 -10 -13', 'e5p-line', 9) + e5pLine('M7 -5 C0 -10 -7 -3 -14 -3', 'e5p-line', 7); }

  /* Labor: heart tracing over the squeezes, three kinds of dips */
  CSV_DRAW['e5-labor'] = function(f){
    var s = '', D = ['M18 26 H24 C38 26 40 46 52 46 C64 46 66 26 80 26 H104 C118 26 120 46 132 46 C144 46 146 26 160 26 H186', 'M18 26 H56 C68 26 68 46 78 46 C88 46 88 26 100 26 H136 C148 26 148 46 158 46 C168 46 168 26 180 26 H186', 'M18 26 H28 L32 21 L40 56 L47 21 L52 26 H112 L116 21 L125 50 L133 21 L138 26 H186'];
    f.rows.forEach(function(r, i){
      var y = 4 + i * 104, hot = i > 0, l = tfFit(r.cap, 148, 15);
      s += e5pIn(i * 2, csvRect(4, y, 352, 97, hot ? 'e5p-hotbg' : 'e5p-bg', 16) + csvRect(12, y + 8, 180, 81, 'e5p-white', 10));
      s += at(0, y, e5pShape('M20 84 C36 84 38 60 52 60 C66 60 68 84 84 84 Z M100 84 C116 84 118 60 132 60 C146 60 148 84 164 84 Z', 'e5p-muted') + e5pLine('M52 14 V84 M132 14 V84', 'e5p-ring'), 0, i * 2 + 1);
      s += at(0, y, e5pLine(D[i], 'e5p-tline', 4), 0, i * 2 + 2);
      s += csvText(202, y + 26, r.t, {fs:16.5, c:hot ? 'csv-tc' : 'csv-th'}) + csvText(202, y + 45, l, {fs:15, lh:18});
    });
    return key({h:312, s:s}, [[function(x, y){ return e5pLine('M' + (x - 14) + ' ' + y + ' H' + (x + 6), 'e5p-tline', 4); }, f.heart, 44], [function(x, y){ return e5pShape('M' + (x - 15) + ' ' + (y + 6) + ' C' + (x - 7) + ' ' + (y + 6) + ' ' + (x - 9) + ' ' + (y - 7) + ' ' + (x - 3) + ' ' + (y - 7) + ' C' + (x + 3) + ' ' + (y - 7) + ' ' + (x + 1) + ' ' + (y + 6) + ' ' + (x + 9) + ' ' + (y + 6) + ' Z', 'e5p-muted'); }, f.sq, 206]]);
  };

  /* Preeclampsia: a good cable and a faulty one; below, the mother's vessel relaxed or tight and leaky */
  CSV_DRAW['e5-preeclampsia'] = function(f){
    return e5pFoot(e5pTwo(f, 216, [0, 1], function(x, i, d){
      var cx = x + 86, s = '';
      s += e5pIn(d, el(cx, 56, 56, 17, 'e5p-deep') + e5pLab(cx, 61, f.pl, {c:'csv-tw'}) + csvRect(cx - 9, 71, 18, 9, 'e5p-deep', 2));
      s += e5pIn(d + 1, i ? e5pLine('M' + cx + ' 80 V88 M' + cx + ' 104 V112', 'e5p-hline', 7) + e5pLine('M' + cx + ' 86 V106', 'e5p-hline', 2) + e5pLine('M' + (cx - 1) + ' 88 l-6 6 M' + (cx + 1) + ' 88 l6 5 M' + (cx - 1) + ' 104 l-5 -5 M' + (cx + 2) + ' 104 l6 -5', 'e5p-hline', 2.4) + e5pLine('M' + (cx + 16) + ' 88 l6 -5 M' + (cx + 18) + ' 97 h8 M' + (cx - 16) + ' 88 l-6 -5 M' + (cx - 18) + ' 97 h-8', 'e5p-hline', 2.4) : e5pLine('M' + cx + ' 80 V112', 'e5p-tline', 9));
      s += e5pPart('baby', cx, 134, .82, {d:d + 1});
      if (i) s += at(cx, 193, e5pShape('M-80 -7 H80 V7 H-80 Z', 'e5p-white') + e5pLine('M-78 -9 H78 M-78 9 H78', 'e5p-hline', 6) + e5pArrow(-52, -32, -52, -15, 'e5p-amber', 7) + e5pArrow(52, -32, 52, -15, 'e5p-amber', 7) + [[-30, 21], [2, 23], [32, 21]].map(function(q){ return '<g transform="translate(' + q[0] + ' ' + q[1] + ') scale(.2)">' + E5P_PART.drop('e5p-amber') + '</g>'; }).join(''), 0, d + 2);
      else s += at(cx, 187, e5pShape('M-80 -17 H80 V17 H-80 Z', 'e5p-white') + e5pLine('M-78 -18 H78 M-78 18 H78', 'e5p-line', 3.5) + e5pArrow(-46, 0, 46, 0, 'e5p-teal', 8), 0, d + 2);
      return s + e5pLab(cx, 238, f.ves, {c:i ? 'csv-tc' : 'csv-th'});
    }), f.foot);
  };

  /* Postpartum hemorrhage: hoses in the wall of the uterus, pinched shut or running */
  CSV_DRAW['e5-pph'] = function(f){
    return e5pFoot(e5pTwo(f, 184, [0, 1], function(x, i, d){
      var s = '', H = [-58, -22, 22, 58];
      s += e5pShape(i ? 'M0 -62 C52 -66 72 -34 64 2 C58 28 24 34 18 68 H-18 C-24 34 -58 28 -64 2 C-72 -34 -52 -66 0 -62 Z' : 'M0 -56 C40 -56 54 -32 48 -2 C44 20 22 32 17 68 H-17 C-22 32 -44 20 -48 -2 C-54 -32 -40 -56 0 -56 Z', 'e5p-teal');
      s += e5pShape(i ? 'M-38 -24 C-20 -38 20 -38 38 -24 C38 6 10 26 9 68 H-9 C-10 26 -38 6 -38 -24 Z' : 'M-15 -10 C-7 -16 7 -16 15 -10 C14 6 6 20 4 68 H-4 C-6 20 -14 6 -15 -10 Z', 'e5p-white');
      if (i) s += e5pShape('M-24 10 C-10 4 10 4 24 10 C14 28 9 44 9 68 H-9 C-9 44 -14 28 -24 10 Z', 'e5p-amber');
      s += H.map(function(a){ return '<g transform="translate(0 ' + (i ? 6 : 2) + ') rotate(' + a + ')">' + (i ? e5pLine('M0 -84 V-40', 'e5p-line', 15) + e5pLine('M0 -86 V-38', 'e5p-hline', 9) + '<g transform="translate(0 -24)">' + e5pDot(0, 0, 4, 'e5p-amber') + '</g>' : e5pLine('M0 -74 V-58', 'e5p-line', 14) + e5pLine('M0 -76 V-60', 'e5p-hline', 8) + e5pLine('M0 -56 V-24', 'e5p-line', 4)) + '</g>'; }).join('');
      if (i) s += [[-7, 78], [6, 86], [-2, 94]].map(function(q){ return e5pDot(q[0], q[1], 4, 'e5p-amber'); }).join('');
      else s += e5pArrow(-76, 4, -53, 4, 'e5p-deep', 9) + e5pArrow(76, 4, 53, 4, 'e5p-deep', 9);
      return at(x + 86, i ? 116 : 122, s, 0, d + 1);
    }), f.foot);
  };

  /* Rh: the guard dog meets the visitor, attacks it next time, or never sees it */
  CSV_DRAW['e5-rh'] = function(f){
    function dog(m){ return e5pShape('M-34 60 C-34 34 -26 20 -20 12 L12 16 C14 30 20 40 20 60 Z', 'e5p-teal') + e5pLine('M-20 20 L12 24', 'e5p-wline', 5) + e5pDot(-7, -4, 21, 'e5p-teal') + (m === 1 ? e5pShape('M2 -14 L30 -12 C35 -10 34 -2 30 -1 L10 2 L26 9 C26 15 20 16 14 15 L0 12 Z', 'e5p-teal') + e5pShape('M16 -1 l3 5 l3 -6 Z M24 -2 l2 5 l3 -5 Z', 'e5p-white') : e5pShape('M2 -13 L28 -8 C36 -6 36 8 28 9 L2 14 Z', 'e5p-teal') + e5pLine('M14 6 H28', 'e5p-wline', 2.2)) + e5pDot(31, -7, 4.5, 'e5p-ink') + (m === 2 ? e5pLine('M-3 -9 q4 4 8 0', 'e5p-wline', 2.6) : e5pDot(2, -10, 3.4, 'e5p-white')) + e5pShape(m === 1 ? 'M-18 -18 C-34 -30 -40 -24 -36 -16 C-32 -8 -24 -2 -16 -2 Z' : 'M-14 -20 C-32 -22 -34 4 -28 18 C-20 20 -14 6 -10 -8 Z', 'e5p-deep'); }
    function cell(){ return e5pDot(0, 0, 18, 'e5p-gold') + '<circle r="18" class="e5p-line"/>' + e5pShape('M-9 -2.2 H-2.2 V-9 H2.2 V-2.2 H9 V2.2 H2.2 V9 H-2.2 V2.2 H-9 Z', 'e5p-onpus'); }
    return e5pFoot(e5pThree(f.cols, 158, [0, 1, 0], function(x, i, d){
      var s = at(x + 39, 127, dog(i), 0, d);
      s += at(x + 84, 64, cell(), 0, d + 1);
      if (i === 0) s += e5pIn(d + 2, e5pLine('M' + (x + 78) + ' 112 q8 -8 2 -14 M' + (x + 88) + ' 114 q10 -10 3 -20', 'e5p-tline', 2.8));
      if (i === 1) s += e5pIn(d + 2, [[50, 82, 65], [56, 54, 100], [88, 94, 0]].map(function(q){ return '<g transform="translate(' + (x + q[0]) + ' ' + q[1] + ') rotate(' + q[2] + ')">' + e5pLine('M0 12 V0 L-7 -8 M0 0 L7 -8', 'e5p-hline', 4.5) + '</g>'; }).join(''));
      if (i === 2) s += at(x + 79, 74, e5pShape('M-28 -34 L-9 -28 V30 L-28 24 Z M-9 -28 L9 -34 V24 L-9 30 Z M9 -34 L27 -28 V30 L9 24 Z', 'e5p-white') + e5pLine('M-28 -34 L-9 -28 V30 L-28 24 Z M-9 -28 L9 -34 V24 L-9 30 M9 -34 L27 -28 V30 L9 24', 'e5p-line', 2.8) + '<circle cy="-2" r="15" class="e5p-ring"/>', 0, d + 2);
      return s;
    }), f.foot);
  };

  /* Gestational diabetes: the insulin factory inside the baby, with the sugar supply on, then cut */
  CSV_DRAW['e5-gdm'] = function(f){
    var out = e5pTwo(f, 186, [1, 1], function(x, i, d){
      var cx = x + 94, s = '';
      s += e5pIn(d, el(cx, 148, 65, 58, 'e5p-cell') + e5pDot(cx, 66, 28, 'e5p-teal') + e5pDot(cx - 9, 63, 3, 'e5p-white') + e5pDot(cx + 9, 63, 3, 'e5p-white') + e5pLine('M' + (cx - 7) + ' 74 q7 6 14 0', 'e5p-wline', 2.6));
      s += at(cx, 156, e5pShape('M-34 26 V-4 L-18 -14 V-4 L-2 -14 V-4 L14 -14 V-24 H24 V-4 H34 V26 Z', 'e5p-deep') + csvRect(-26, 6, 9, 9, 'e5p-white', 1) + csvRect(-9, 6, 9, 9, 'e5p-white', 1) + csvRect(8, 6, 9, 9, 'e5p-white', 1), 0, d + 1);
      s += e5pIn(d + 2, [[19, 122], [29, 113], [16, 109], [36, 124], [5, 116], [48, 134]].map(function(q){ return e5pDot(cx + q[0], q[1], 5, 'e5p-oxy'); }).join(''));
      if (i) s += e5pIn(d + 1, e5pLine('M' + (x + 6) + ' 134 h9', 'e5p-sline e5p-mutes', 14)) + e5pPart('cross', x + 25, 134, .32, {d:d + 2}) + e5pIn(d, sugar(cx - 24, 116));
      else s += e5pIn(d + 1, csvRect(x + 2, 126, 34, 17, 'e5p-soft', 0) + e5pLine('M' + (x + 3) + ' 126 H' + (x + 32) + ' M' + (x + 3) + ' 143 H' + (x + 32), 'e5p-line', 2.6) + sugar(x + 12, 134) + sugar(x + 27, 135) + [[-50, 134], [-40, 118], [-26, 126], [-22, 110], [-10, 121], [-8, 105], [-52, 153], [-46, 172], [46, 150], [46, 170], [-30, 191], [-10, 194], [12, 194], [32, 189]].map(function(q){ return sugar(cx + q[0], q[1]); }).join(''));
      return s;
    });
    out = key(out, [[sugar, f.sug, 92], [function(x, y){ return e5pDot(x, y, 5.5, 'e5p-oxy'); }, f.ins, 200]]);
    return e5pFoot({h:out.h - 8, s:out.s}, f.foot);
  };

  /* Previa and abruption: where the placenta sits, and where it has come loose */
  CSV_DRAW['e5-previa-abruption'] = function(f){
    var W = 'M-13 84 C-14 62 -62 44 -62 -14 C-62 -56 -34 -78 0 -78 C34 -78 62 -56 62 -14 C62 44 14 62 13 84';
    var out = e5pTwo(f, 200, [1, 1], function(x, i, d){
      var s = e5pShape(W + ' Z', 'e5p-white');
      s += '<g transform="translate(' + (i ? '-14 6' : '-2 -30') + ')">' + unborn('e5p-teal') + '</g>';
      if (i) s += e5pShape('M20 -76 C46 -68 62 -42 62 -14 C62 -4 60 6 56 14 C38 -2 24 -36 20 -76 Z', 'e5p-amber') + e5pShape('M20 -76 C24 -36 38 -2 56 14 C36 22 0 -30 8 -70 C10 -76 14 -78 20 -76 Z', 'e5p-deep');
      else s += e5pShape('M-48 26 C-24 44 24 44 48 26 C44 48 20 56 14 70 H-14 C-20 56 -44 48 -48 26 Z', 'e5p-deep') + [[-4, 80], [6, 91], [-3, 101]].map(function(q){ return e5pDot(q[0], q[1], 4.5, 'e5p-amber'); }).join('');
      s += e5pLine(W, i ? 'e5p-hline' : 'e5p-tline', i ? 10 : 6);
      return at(x + 86, 122, s, 0, d + 1);
    });
    return e5pFoot((function(k){ return {h:k.h - 8, s:k.s}; })(key(out, [[function(x, y){ return e5pDot(x, y, 7, 'e5p-deep'); }, f.pl, 90], [function(x, y){ return e5pDot(x, y, 7, 'e5p-amber'); }, f.bl, 214]])), f.foot, 1);
  };

  /* Newborn jaundice: yellow waste lines up on the belt because the new liver bags it slowly */
  CSV_DRAW['e5-newborn-jaundice'] = function(f){
    var s = '';
    s += e5pIn(1, [[34, 62, 0], [62, 48, 1], [92, 62, 1]].map(function(q){ return '<g transform="translate(' + q[0] + ' ' + q[1] + ')">' + e5pDot(0, 0, 15, 'e5p-teal') + (q[2] ? e5pLine('M-3 -17 L3 -7 L-4 0 L4 8 L-1 17', q[2] ? 'e5p-wline' : '', 4) : e5pDot(0, 0, 6, 'e5p-dim')) + '</g>'; }).join('')) + e5pLab(116, 48, f.cells, {a:'start'});
    s += e5pIn(2, e5pArrow(62, 84, 62, 108, 'e5p-amber', 8));
    s += e5pIn(3, [[30, 146], [54, 146], [78, 146], [102, 146], [126, 146], [150, 146], [42, 126], [66, 126], [90, 126], [114, 126], [138, 126], [102, 107], [126, 107]].map(function(q){ return csvRect(q[0] - 10.5, q[1] - 9, 21, 18, 'e5p-gold', 5); }).join(''));
    s += e5pIn(0, csvRect(14, 157, 240, 16, 'e5p-deep', 8) + [26, 60, 94, 128, 162, 196, 242].map(function(x){ return e5pDot(x, 165, 4, 'e5p-white'); }).join(''));
    s += at(213, 126, E5P_PART.liver('e5p-teal'), 1.5, 2) + e5pLab(209, 129, f.liver, {fs:16, c:'csv-tw'});
    s += e5pIn(4, e5pArrow(262, 144, 284, 144, 'e5p-teal', 8) + '<g transform="translate(316 140)">' + e5pLine('M-10 -20 C-10 -36 10 -36 10 -20', 'e5p-line', 3.4) + e5pShape('M-20 -20 H20 L17 30 H-17 Z', 'e5p-white') + e5pLine('M-20 -20 H20 L17 30 H-17 Z', 'e5p-line', 3) + csvRect(-10, 6, 21, 18, 'e5p-gold', 5) + '</g>');
    s += e5pLab(92, 195, f.line, {c:'csv-tc'}) + e5pLab(213, 195, f.slow, {c:'csv-t'}) + e5pLab(316, 195, f.out);
    return e5pFoot(e5pOne(224, 0, s), f.foot, 1);
  };

  /* Apgar: a filled-in report card and what the total means */
  CSV_DRAW['e5-apgar'] = function(f){
    var s = e5pIn(1, csvRect(12, 12, 336, 198, 'e5p-white', 12)), M = [1, 2, 1, 1, 1];
    s += e5pLab(24, 34, f.head, {a:'start', c:'csv-tm'}) + [0, 1, 2].map(function(n){ return e5pLab(268 + n * 31, 34, f.n[n], {c:'csv-tm'}); }).join('');
    f.rows.forEach(function(r, i){
      var y = 58 + i * 34;
      s += e5pIn(i + 1, e5pLine('M22 ' + (y - 17) + ' H338', 'e5p-mline', .8) + [0, 1, 2].map(function(n){ return n === M[i] ? '<g transform="translate(' + (268 + n * 31) + ' ' + y + ') scale(.46)">' + E5P_PART.check(n === 2 ? 'e5p-teal' : 'e5p-deep') + '</g>' : '<circle cx="' + (268 + n * 31) + '" cy="' + y + '" r="10" class="e5p-mline" style="stroke-width:1.6"/>'; }).join('')) + e5pLab(24, y + 5, r[0], {a:'start'}) + e5pLab(112, y + 5, r[1], {a:'start', c:'csv-t'});
    });
    s += e5pIn(7, csvRect(12, 246, 91, 22, 'e5p-amber', 6) + csvRect(107, 246, 91, 22, 'e5p-muted', 6) + csvRect(202, 246, 146, 22, 'e5p-teal', 6) + e5pShape('M184 245 l-8 -12 h16 Z', 'e5p-deep'));
    s += e5pLab(184, 227, f.tot, {fs:16, c:'csv-th'}) + f.z.map(function(z, i){ var x = [57, 152, 275][i]; return e5pLab(x, 262, z[0], {c:'csv-tw'}) + e5pLab(x, 286, z[1], {c:'csv-t'}); }).join('');
    return e5pOne(308, 0, s);
  };

  /* Pregnancy changes: the trunk cut across, seen from the feet: the womb on the big vein, then off it */
  CSV_DRAW['e5-pregnancy-changes'] = function(f){
    return e5pFoot(e5pTwo(f, 186, [1, 0], function(x, i, d){
      var cx = x + (i ? 98 : 86), s = '';
      s += e5pIn(d, csvRect(x + 6, 184, 160, 9, 'e5p-deep', 3));
      if (i) s += e5pIn(d, el(cx + 2, 112, 56, 70, 'e5p-cell') + csvRect(cx - 47, 100, 20, 26, 'e5p-muted', 6)) + e5pIn(d + 1, e5pDot(cx + 9, 130, 40, 'e5p-teal') + e5pLab(cx + 9, 135, f.womb, {c:'csv-tw', fs:16})) + e5pIn(d + 2, e5pDot(cx - 26, 82, 12, 'e5p-oxy')) + e5pPoint(x + 8, 48, f.vein, x + 34, 53, cx - 34, 74, {a:'start', c:'csv-th'});
      else s += e5pIn(d, el(cx, 122, 78, 60, 'e5p-cell') + csvRect(cx - 9, 156, 26, 20, 'e5p-muted', 6)) + e5pIn(d + 1, e5pDot(cx, 108, 42, 'e5p-teal') + e5pLab(cx, 113, f.womb, {c:'csv-tw', fs:16}) + e5pArrow(cx - 22, 128, cx - 22, 146, 'e5p-white', 7)) + e5pIn(d + 2, el(cx - 24, 153, 15, 4.5, 'e5p-amber', 'rotate(20 ' + (cx - 24) + ' 153)')) + e5pPoint(x + 8, 211, f.vein, x + 40, 197, cx - 27, 158, {a:'start', c:'csv-tc'});
      s += i ? e5pPoint(x + 8, 211, f.sp, x + 28, 197, cx - 37, 118, {a:'start', c:'csv-t'}) : e5pPoint(x + 164, 211, f.sp, x + 134, 197, cx + 6, 168, {a:'end', c:'csv-t'});
      return s;
    }), f.foot);
  };

  /* Contraception: two lanes, sperm and germs; one wall blocks one lane, the condom blocks both */
  CSV_DRAW['e5-contraception'] = function(f){
    return e5pFoot(e5pTwo(f, 164, [0, 0], function(x, i, d){
      var s = '', wall = i ? 142 : 60;
      s += e5pIn(d, csvRect(x + 6, 62, 160, 40, 'e5p-white', 10) + csvRect(x + 6, 124, 160, 40, 'e5p-white', 10));
      s += e5pLab(x + 12, 53, f.sperm, {a:'start'}) + e5pLab(x + 160, 53, f.egg, {a:'end'}) + e5pLab(x + 12, 184, f.germ, {a:'start', c:'csv-tc'}) + e5pLab(x + 160, 184, f.you, {a:'end'});
      s += e5pIn(d + 1, [[16, 74], [40, 82], [18, 91]].map(function(q){ return '<g transform="translate(' + (x + q[0]) + ' ' + q[1] + ')">' + e5pLine('M0 0 c3 -5 6 5 9 0 s6 4 9 0', 'e5p-line', 2.2) + el(22, 0, 6, 4, 'e5p-deep') + '</g>'; }).join('') + e5pDot(x + 145, 82, 14, 'e5p-gold') + '<circle cx="' + (x + 145) + '" cy="82" r="14" class="e5p-line" style="stroke-width:2.4"/>');
      s += e5pPart('germ', x + 26, 144, .5, {d:d + 1}) + e5pPart('person', x + 145, 145, .52, {d:d + 1}) + e5pPart('germ', x + 56, 144, .5, {d:d + 1});
      s += e5pIn(d + 2, csvRect(x + 82, 52, 16, i ? 122 : 60, 'e5p-teal', 4) + e5pLine((i ? [68, 84, 100, 116, 132, 148, 164] : [68, 84, 100]).map(function(y, n){ return 'M' + (x + 84) + ' ' + y + ' H' + (x + 96); }).join(' '), 'e5p-wline', 2));
      s += e5pIn(d + 3, i ? '' : e5pArrow(x + 75, 144, x + 124, 144, 'e5p-amber', 8));
      return s;
    }), f.foot);
  };

  /* Prenatal tests: the smoke alarm outside a closed door, then the door open */
  CSV_DRAW['e5-prenatal-tests'] = function(f){
    return e5pTwo(f, 186, [0, 0], function(x, i, d){
      var s = '';
      s += e5pIn(d, e5pLine('M' + (x + 10) + ' 206 H' + (x + 162), 'e5p-line', 4) + csvRect(x + 44, 90, 84, 116, 'e5p-deep', 4) + csvRect(x + 52, 98, 68, 108, 'e5p-white', 0));
      if (i) s += e5pIn(d + 1, e5pShape('M' + (x + 52) + ' 98 L' + (x + 18) + ' 88 V212 L' + (x + 52) + ' 206 Z', 'e5p-teal') + e5pDot(x + 26, 154, 3.6, 'e5p-white')) + e5pPart('fire', x + 87, 170, 1, {d:d + 2, c:'e5p-amber'}) + e5pPart('lens', x + 136, 66, .85, {d:d + 2});
      else s += e5pIn(d + 1, csvRect(x + 53, 99, 66, 107, 'e5p-teal', 0) + e5pDot(x + 110, 156, 3.6, 'e5p-white')) + e5pIn(d + 1, csvRect(x + 60, 32, 52, 9, 'e5p-deep', 2) + e5pShape('M' + (x + 64) + ' 41 H' + (x + 108) + ' C' + (x + 106) + ' 56 ' + (x + 66) + ' 56 ' + (x + 64) + ' 41 Z', 'e5p-white') + e5pLine('M' + (x + 64) + ' 41 H' + (x + 108) + ' C' + (x + 106) + ' 56 ' + (x + 66) + ' 56 ' + (x + 64) + ' 41 Z') + e5pDot(x + 86, 47, 3, 'e5p-amber') + e5pLine('M' + (x + 54) + ' 50 q-6 7 -4 16 M' + (x + 42) + ' 48 q-9 11 -6 24 M' + (x + 118) + ' 50 q6 7 4 16 M' + (x + 130) + ' 48 q9 11 6 24', 'e5p-hline', 3.4)) +
        e5pIn(d + 2, e5pLine('M' + (x + 74) + ' 84 q-7 -7 0 -13 M' + (x + 86) + ' 84 q-7 -8 0 -16 M' + (x + 98) + ' 84 q-7 -7 0 -13', 'e5p-mline', 3)) + e5pPart('q', x + 80, 146, .9, {c:'e5p-deep', d:d + 2});
      return s;
    });
  };

  /* Fetal tests: the baby is a diver, the placenta is the air hose; three ways to check */
  CSV_DRAW['e5-fetal-testing'] = function(f){
    return e5pFoot(e5pThree(f.cols, 178, [0, 0, 0], function(x, i, d){
      var s = '', HO = 'M46 57 C46 74 ' + (i === 2 ? '68 72 68 92' : '56 74 56 92');
      s += e5pIn(d, e5pShape('M20 44 H76 L68 58 H28 Z', 'e5p-deep') + csvRect(36, 35, 18, 9, 'e5p-teal', 2) + e5pLine('M8 58 q8 -5 16 0 t16 0 t16 0 t16 0 t16 0 t16 0', 'e5p-tline', 2.6), 'translate(' + x + ' 0)');
      s += at(x, 0, e5pLine(HO, 'e5p-line', 10) + e5pLine(HO, 'e5p-wline', 4.5), 0, d + 1);
      s += at(x + (i === 2 ? 68 : 56), 108, e5pLine('M-6 16 L-14 28 M6 16 L' + (i ? '10 30' : '18 24'), 'e5p-sline e5p-teals', 8) + e5pLine('M-10 8 L-20 14 M10 8 L20 ' + (i ? 14 : 2), 'e5p-sline e5p-teals', 6) + csvRect(-10, 2, 20, 20, 'e5p-teal', 7) + e5pDot(0, -7, 14, 'e5p-deep') + el(0, -6, 9, 7.5, 'e5p-white') + e5pDot(-3, -6, 1.6, 'e5p-ink') + e5pDot(3, -6, 1.6, 'e5p-ink'), 0, d + 1);
      if (i === 1) s += at(x, 0, e5pArrow(24, 76, 42, 76, 'e5p-amber', 7) + e5pArrow(84, 76, 64, 76, 'e5p-amber', 7), 0, d + 2);
      if (i === 0) s += at(x, 0, e5pLine('M82 128 q7 2 10 -5 M84 136 q12 2 16 -8 M84 108 q7 -2 8 -9', 'e5p-tline', 2.8), 0, d + 2);
      if (i < 2) s += at(x, 0, csvRect(8, 154, 96, 46, 'e5p-white', 8) + e5pLine(i ? 'M14 178 l5 -4 l5 7 l5 -6 l5 5 l5 -5 l5 6 l5 -5 l5 5 l5 -6 l5 6 l5 -4 l5 5 l5 -6 l5 5 l5 -4 l5 2' : 'M14 187 h12 l4 -3 l4 -14 h10 l4 14 l4 3 h12 l4 -3 l4 -14 h10 l4 14 l4 3 h2', 'e5p-tline', 3.4), 0, d + 2);
      else s += at(x, 0, e5pShape('M34 118 L50 104 V128 Z', 'e5p-soft') + e5pLine('M16 58 V112', 'e5p-line', 3) + csvRect(8, 110, 24, 18, 'e5p-deep', 4) + e5pShape('M32 115 L39 111 V127 L32 123 Z', 'e5p-deep') + e5pDot(18, 119, 4, 'e5p-white') + [[94, 84, 4], [100, 100, 3], [96, 120, 4], [90, 146, 3], [24, 148, 4], [36, 160, 3], [52, 168, 4], [76, 164, 4], [100, 168, 3], [16, 176, 3], [64, 186, 3], [88, 186, 4], [36, 188, 4]].map(function(q){ return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + q[2] + '" class="e5p-tline" style="stroke-width:2"/>'; }).join(''), 0, d + 2);
      return s;
    }), f.foot);
  };

  /* Newborn opioid withdrawal: the baby is a radio; a hand on the knob, no hand, then a calm room */
  CSV_DRAW['e5-nows'] = function(f){
    return e5pFoot(e5pThree(f.cols, 158, [0, 1, 0], function(x, i, d){
      var s = '', c = i === 1 ? 'e5p-hline' : 'e5p-tline', y = 142;
      s += at(x + 54, y, e5pLine('M30 -30 L42 -52', 'e5p-line', 3) + csvRect(-46, -30, 92, 62, 'e5p-deep', 10) + e5pDot(-15, 1, 23, 'e5p-white') + (i === 1 ? e5pLine('M-26 -7 l7 3 l-7 3 M-4 -7 l-7 3 l7 3', 'e5p-line', 2.6) + el(-15, 11, 6, 7, 'e5p-ink') : e5pLine('M-27 -2 q4 4 8 0 M-11 -2 q4 4 8 0 M-20 9 q5 4 10 0', 'e5p-line', 2.6)) + e5pDot(28, 1, 11, 'e5p-soft') + '<g transform="rotate(' + (i === 1 ? 120 : -50) + ' 28 1)">' + e5pLine('M28 1 V-7', 'e5p-line', 3.4) + '</g>', 0, d);
      s += at(x + 41, y - 38, i === 1 ? e5pLine('M-10 -6 q10 -9 20 0 M-20 -18 q20 -18 40 0 M-28 -31 q28 -26 56 0 M-34 -45 q34 -32 68 0', c, 5) : e5pLine('M-9 -4 q9 -8 18 0', c, 4), 0, d + 1);
      if (i === 0) s += e5pIn(d + 2, '<g transform="translate(' + (x + 90) + ' 168) rotate(-24) scale(.72)">' + E5P_PART.hand('e5p-muted') + '</g>');
      if (i === 2) s += e5pPart('moon', x + 82, 62, .68, {d:d + 2}) + e5pIn(d + 2, e5pShape('M' + (x + 4) + ' 162 C' + (x + 30) + ' 150 ' + (x + 78) + ' 170 ' + (x + 108) + ' 158 V178 C' + (x + 80) + ' 186 ' + (x + 30) + ' 176 ' + (x + 4) + ' 182 Z', 'e5p-teal') + e5pLine('M' + (x + 12) + ' 172 C' + (x + 34) + ' 163 ' + (x + 78) + ' 180 ' + (x + 100) + ' 170', 'e5p-wline', 2.4));
      return s;
    }), f.foot);
  };

  /* Meconium: a clear straw with its balloon, a plugged one, and a half-plugged one whose balloon swells */
  CSV_DRAW['e5-meconium'] = function(f){
    return e5pFoot(e5pThree(f.cols, 172, [0, 1, 1], function(x, i, d){
      var s = '', R = [29, 15, 41][i], cy = [142, 128, 153][i], c = i === 1 ? el(0, cy, 13, 17, 'e5p-cell') : e5pDot(0, cy, R, 'e5p-cell');
      s += c + csvRect(-13, 34, 26, i === 1 ? 86 : 82, 'e5p-white', 0) + e5pLine('M-13 38 V114 M13 38 V114', 'e5p-line', 3.5);
      if (i === 1) s += e5pShape('M-11.5 66 C-4 60 4 70 11.5 62 V102 C4 108 -4 98 -11.5 104 Z', 'e5p-amber') + e5pArrow(0, 38, 0, 58, 'e5p-teal', 6);
      if (i === 2) s += e5pShape('M-11.5 74 C-2 70 5 80 3 88 C5 98 -4 106 -11.5 102 Z', 'e5p-amber') + e5pArrow(6.5, 40, 6.5, 132, 'e5p-teal', 5) + e5pArrow(-5, 148, -5, 112, 'e5p-amber', 6) + e5pLine('M-52 144 l-1 14 M52 144 l1 14', 'e5p-hline', 3);
      if (i === 0) s += e5pArrow(-5, 44, -5, 128, 'e5p-teal', 5) + e5pArrow(6, 146, 6, 48, 'e5p-deep', 5);
      return at(x + 56, 0, s, 0, d);
    }), f.foot);
  };

  /* GTPAL: a scoreboard filled in for one twin birth */
  CSV_DRAW['e5-gtpal'] = function(f){
    var s = e5pIn(0, csvRect(12, 12, 336, 262, 'e5p-deep', 14) + csvRect(20, 17, 84, 49, 'e5p-white', 10)) + e5pPart('baby', 42, 41, .72, {d:1}) + e5pPart('baby', 82, 41, .72, {d:1}) + csvText(112, 38, f.ex.split('\n'), {fs:15, lh:19, c:'csv-tw'});
    f.rows.forEach(function(r, i){
      var y = 72 + i * 39, up = r[2] !== f.zero;
      s += e5pIn(i + 1, csvRect(20, y, 320, 34, 'e5p-white', 8) + csvRect(20, y, 36, 34, 'e5p-teal', 8) + csvRect(300, y, 40, 34, up ? 'e5p-gold' : 'e5p-bg', 8)) + e5pLab(38, y + 23, r[0], {fs:18, c:'csv-tw'}) + e5pLab(66, y + 22, r[1], {a:'start', c:'csv-t'}) + e5pLab(320, y + 23, r[2], {fs:18, c:up ? 'e5p-onpus' : 'csv-tm'});
    });
    return e5pFoot(e5pOne(278, 0, s), f.foot);
  };

  /* Fundus: the uterus as a sponge: squeezed, slack, or pushed aside by a full bladder */
  CSV_DRAW['e5-fundus-lochia'] = function(f){
    return e5pFoot(e5pThree(f.cols, 168, [0, 1, 1], function(x, i, d){
      var s = '', U = ['M0 -34 C28 -34 34 -14 28 6 C22 22 12 28 10 46 H-10 C-12 28 -22 22 -28 6 C-34 -14 -28 -34 0 -34 Z', 'M-6 -42 C16 -50 44 -38 45 -14 C48 6 36 18 26 24 C18 32 15 38 13 46 H-13 C-15 38 -20 30 -30 22 C-42 14 -48 0 -44 -16 C-42 -34 -24 -38 -6 -42 Z'][i === 1 ? 1 : 0];
      var H = i === 1 ? [[-26, -14, 6], [-6, -26, 7], [18, -24, 6], [30, -4, 6], [6, -6, 7], [-14, 8, 6], [12, 16, 5]] : [[-15, -8, 2.2], [-3, -20, 2.2], [12, -16, 2.2], [17, 0, 2.2], [3, -4, 2.2], [-7, 8, 2.2], [7, 12, 2.2]];
      s += e5pIn(d, e5pLine('M' + (x + 56) + ' 38 V190', 'e5p-ring'));
      s += e5pIn(d + 1, i === 2 ? e5pShape('M-34 -4 C-34 -28 34 -28 34 -4 C34 18 12 26 5 30 V38 H-5 V30 C-12 26 -34 18 -34 -4 Z', 'e5p-gold') + e5pLine('M-34 -4 C-34 -28 34 -28 34 -4 C34 18 12 26 5 30 V38 M-5 38 V30 C-12 26 -34 18 -34 -4', 'e5p-line', 2.8) : '', 'translate(' + (x + 66) + ' 152)');
      s += e5pIn(d + 1, e5pShape(U, i === 1 ? 'e5p-amber' : 'e5p-teal') + H.map(function(q){ return e5pDot(q[0], q[1], q[2], 'e5p-white'); }).join(''), i === 2 ? 'translate(' + (x + 40) + ' 86) rotate(-14)' : 'translate(' + (x + 56) + ' ' + (i ? 104 : 112) + ')');
      if (i === 0) s += e5pIn(d + 2, e5pArrow(x + 6, 108, x + 24, 108, 'e5p-deep', 7) + e5pArrow(x + 106, 108, x + 88, 108, 'e5p-deep', 7));
      if (i === 1) s += e5pIn(d + 2, [[-5, 160], [5, 171], [-4, 182]].map(function(q){ return e5pDot(x + 56 + q[0], q[1], 4, 'e5p-amber'); }).join(''));
      if (i === 2) s += e5pIn(d + 2, e5pArrow(x + 86, 122, x + 70, 94, 'e5p-amber', 7));
      return s;
    }), f.foot);
  };

  /* Ectopic: uterus and tubes from the front; the seed sprouts in the tube, not in the uterus */
  CSV_DRAW['e5-ectopic'] = function(f){
    var T = 'M150 84 C126 58 84 52 58 78 C50 88 50 98 54 106', T2 = 'M210 84 C234 58 276 52 302 78 C310 88 310 98 306 106', s = '';
    s += e5pIn(1, e5pLine(T + ' ' + T2, 'e5p-line', 22) + el(84, 122, 19, 13, 'e5p-muted') + el(276, 122, 19, 13, 'e5p-muted') + e5pLine('M103 122 L148 112 M257 122 L212 112', 'e5p-line', 3.4));
    s += e5pIn(1, e5pShape('M144 78 C160 62 200 62 216 78 C230 104 206 136 200 160 V206 H160 V160 C154 136 130 104 144 78 Z', 'e5p-teal') + e5pLine(T + ' ' + T2, 'e5p-wline', 13));
    s += e5pIn(1, e5pShape('M154 86 C166 80 194 80 206 86 C206 112 190 132 187 160 V206 H173 V160 C170 132 154 112 154 86 Z', 'e5p-white'));
    s += e5pIn(2, '<circle cx="180" cy="104" r="12" class="e5p-ring"/>');
    s += e5pIn(3, el(262, 64, 25, 18, 'e5p-amber', 'rotate(6 262 64)') + el(262, 66, 8, 6, 'e5p-gold') + e5pLine('M262 61 V52', 'e5p-wline', 3) + e5pShape('M262 54 C254 54 251 49 251 45 C258 45 262 48 262 54 C262 48 266 45 273 45 C273 49 270 54 262 54 Z', 'e5p-white'));
    s += e5pIn(4, e5pLine('M262 39 V28 M240 44 L233 35 M284 46 L292 38', 'e5p-hline', 4));
    s += e5pPoint(16, 32, f.pipe, 92, 38, 100, 54, {a:'start'}) + e5pLab(262, 21, f.seed, {c:'csv-tc'}) + e5pPoint(16, 172, f.bed, 104, 170, 174, 112, {a:'start', c:'csv-th'}) + e5pLab(276, 154, f.ov, {c:'csv-tm'});
    return e5pFoot(e5pOne(210, 0, s), f.foot, 1);
  };

  /* Cord prolapse: the head squashes the cord; a gloved hand lifts the head off it */
  CSV_DRAW['e5-cord-prolapse'] = function(f){
    return e5pFoot(e5pTwo(f, 202, [1, 0], function(x, i, d){
      var s = '', y = i ? 88 : 116, C = i ? 'M-58 36 C-68 70 -54 96 -46 118 C-42 150 -46 202 -28 202 C-12 202 -18 160 -16 108' : 'M-58 36 C-68 70 -48 88 -41 112 C-38 150 -38 200 -14 200 C8 200 6 172 4 140';
      s += e5pShape('M-68 30 C-70 84 -56 98 -54 126 V230 H54 V126 C56 98 70 84 68 30 Z', 'e5p-white') + e5pLine('M-68 32 C-70 84 -56 98 -54 126 V228 M54 228 V126 C56 98 70 84 68 32', 'e5p-line', 4);
      s += e5pLine(C, i ? 'e5p-tline' : 'e5p-hline', i ? 11 : 9) + e5pLine(C, 'e5p-wline', 2);   /* a loop: down past the head and back up behind it */
      s += e5pShape('M-34 32 C-36 52 -24 ' + (y - 24) + ' -16 ' + (y - 20) + ' H28 C36 ' + (y - 24) + ' 46 52 44 32 Z', 'e5p-deep') + e5pDot(6, y, i ? 38 : 41, 'e5p-teal');
      s += (i ? '' : el(-41, 112, 5, 16, 'e5p-amber', 'rotate(-8 -41 112)'));
      if (i) s += '<g transform="translate(14 157) scale(-1.12 1.12)">' + E5P_PART.glove('e5p-muted') + '</g>' + e5pArrow(6, 108, 6, 66, 'e5p-white', 11);
      else s += e5pArrow(6, 92, 6, 138, 'e5p-white', 11) + e5pLine('M-60 104 l-11 -3 M-61 114 h-12 M-60 124 l-11 3', 'e5p-hline', 3.4);
      return at(x + 86, 0, s, 0, d + 1);
    }), f.foot, 1);
  };

  /* Baby blues, depression, psychosis: a shower, a gray season, a storm, over the same house */
  CSV_DRAW['e5-postpartum-mood'] = function(f){
    var CL = 'M-30 14 C-46 14 -46 -8 -29 -8 C-29 -27 -5 -31 2 -17 C14 -27 33 -15 29 -3 C43 -1 42 14 28 14 Z';
    return e5pFoot(e5pThree(f.cols, 162, [0, 1, 1], function(x, i, d){
      var s = e5pIn(d, csvRect(x + 10, 180, 92, 4, 'e5p-deep', 2)) + e5pPart('house', x + 56, 161, .72, {d:d});
      if (i === 0) s += e5pPart('sun', x + 78, 58, .9, {d:d + 1, c:'e5p-gold'}) + at(x + 48, 76, e5pShape(CL, 'e5p-white') + e5pLine(CL, 'e5p-line', 2.8) + e5pLine('M-20 24 l-4 9 M0 24 l-4 9 M20 24 l-4 9', 'e5p-tline', 4), 0, d + 1);
      if (i === 1) s += at(x + 72, 60, e5pShape(CL, 'e5p-muted'), .9, d + 1) + at(x + 46, 82, e5pShape(CL, 'e5p-muted') + e5pLine(CL, 'e5p-line', 2.4), 1.02, d + 1) + e5pIn(d + 2, e5pLine('M' + (x + 14) + ' 108 H' + (x + 76) + ' M' + (x + 38) + ' 119 H' + (x + 98), 'e5p-mline', 4));
      if (i === 2) s += at(x + 78, 56, e5pShape(CL, 'e5p-muted'), .8, d + 1) + at(x + 30, 58, e5pShape(CL, 'e5p-muted'), .7, d + 1) + at(x + 55, 72, e5pShape(CL, 'e5p-muted') + e5pLine(CL, 'e5p-hline', 2.6), 1.12, d + 1) + e5pIn(d + 2, e5pShape('M' + (x + 62) + ' 74 L' + (x + 40) + ' 104 H' + (x + 54) + ' L' + (x + 46) + ' 130 L' + (x + 74) + ' 96 H' + (x + 59) + ' L' + (x + 70) + ' 74 Z', 'e5p-gold') + e5pLine('M' + (x + 8) + ' 118 q12 -8 20 0 t14 -2 M' + (x + 76) + ' 112 q10 -8 16 0 t13 -2 M' + (x + 8) + ' 140 q10 -7 16 0 M' + (x + 86) + ' 134 q10 -7 18 0', 'e5p-hline', 3.4));
      return s;
    }), f.foot, 1);
  };

  /* Oxytocin: the gas pedal, and the rests between contractions where the baby gets oxygen */
  CSV_DRAW['e5-oxytocin'] = function(f){
    var out = e5pTwo(f, 190, [0, 1], function(x, i, d){
      var s = '', h = i ? 27 : 32, n = i ? 6 : 3, hills = '', dots = '';
      s += e5pIn(d, csvRect(x + 14, 120, 144, 6, 'e5p-deep', 3)) + at(x + 52, 117, '<g transform="rotate(' + (i ? -9 : -36) + ')">' + csvRect(-4, -9, 78, 9, i ? 'e5p-amber' : 'e5p-teal', 4) + e5pShape('M0 -11 V-58 H22 V-34 C34 -26 56 -30 64 -18 V-11 Z', 'e5p-deep') + '</g>' + (i ? '' : e5pLine('M42 0 V-22', 'e5p-mline', 4)), 0, d + 1);
      s += e5pIn(d, csvRect(x + 8, 136, 156, 58, 'e5p-white', 10));
      for (var k = 0; k < n; k++) {
        var a = x + (i ? 12 + k * 24.4 : 22 + k * 48), w = i ? 26 : h;
        hills += '<path d="M' + a + ' 186 C' + (a + w * .3) + ' 186 ' + (a + w * .28) + ' ' + (i ? 146 : 152) + ' ' + (a + w * .5) + ' ' + (i ? 146 : 152) + ' C' + (a + w * .72) + ' ' + (i ? 146 : 152) + ' ' + (a + w * .7) + ' 186 ' + (a + w) + ' 186 Z" class="' + (i ? 'e5p-amber' : 'e5p-teal') + '"/>';
        if (!i && k < 2) dots += e5pDot(a + 40, 160, 5, 'e5p-oxy') + e5pDot(a + 40, 176, 5, 'e5p-oxy');
      }
      if (i) hills += csvRect(x + 18, 172, 142, 14, 'e5p-amber', 0);
      return s + e5pIn(d + 2, hills + dots) + e5pLab(x + 86, 212, f.time, {c:i ? 'csv-tc' : 'csv-th'});
    });
    out = key(out, [[function(x, y){ return e5pDot(x, y, 6, 'e5p-oxy'); }, f.dot, 78]]);
    return e5pFoot({h:out.h - 4, s:out.s}, f.foot, 1);
  };

  /* Newborn medicines: three shields, each stopping its own danger */
  CSV_DRAW['e5-newborn-meds'] = function(f){
    return e5pFoot(e5pThree(f.cols, 156, [0, 0, 0], function(x, i, d){
      var s = at(x + 56, 134, e5pShape('M0 -44 C14 -32 28 -31 40 -31 C42 9 28 32 0 46 C-28 32 -42 9 -40 -31 C-28 -31 -14 -32 0 -44 Z', 'e5p-teal') + [e5pShape('M0 -26 C13 -8 18 0 18 9 C18 20 10 27 0 27 C-10 27 -18 20 -18 9 C-18 0 -13 -8 0 -26 Z', 'e5p-white') + e5pLine('M-9 -2 L12 14 M-13 7 L6 22 M9 -2 L-12 14 M13 7 L-6 22', 'e5p-tline', 2.8), e5pShape('M-27 0 C-14 -20 14 -20 27 0 C14 20 -14 20 -27 0 Z', 'e5p-white') + e5pDot(0, 0, 10, 'e5p-deep') + e5pDot(3, -3, 3, 'e5p-white'), '<g transform="scale(.95)">' + E5P_PART.liver('e5p-white') + '</g>'][i], 0, d);
      s += e5pIn(d + 1, i === 0 ? [[30, 50], [56, 44], [82, 50]].map(function(q){ return '<g transform="translate(' + (x + q[0]) + ' ' + q[1] + ') scale(.4)">' + E5P_PART.drop('e5p-amber') + '</g>'; }).join('') : i === 1 ? '<g transform="translate(' + (x + 36) + ' 52) scale(.62)">' + E5P_PART.bacteria('e5p-amber') + '</g><g transform="translate(' + (x + 78) + ' 50) scale(.62) rotate(50)">' + E5P_PART.bacteria('e5p-amber') + '</g>' : '<g transform="translate(' + (x + 56) + ' 55) scale(.72)">' + E5P_PART.germ('e5p-amber') + '</g>');
      return s + e5pIn(d + 2, e5pLine('M' + (x + 14) + ' 88 L' + (x + 6) + ' 80 M' + (x + 98) + ' 88 L' + (x + 106) + ' 80 M' + (x + 10) + ' 100 H' + (x + 5) + ' M' + (x + 102) + ' 100 H' + (x + 107), 'e5p-hline', 3.2));
    }), f.foot);
  };

  /* Epidural: a tube just outside the cord's covering dims the pain; the vessels below relax too */
  CSV_DRAW['e5-epidural'] = function(f){
    return e5pFoot(e5pTwo(f, 196, [0, 1], function(x, i, d){
      var s = '', k;
      if (!i) {
        for (k = 0; k < 5; k++) s += csvRect(12, 64 + k * 32, 36, 25, 'e5p-muted', 6) + e5pShape('M108 ' + (62 + k * 32) + ' L144 ' + (70 + k * 32) + ' Q150 ' + (77 + k * 32) + ' 142 ' + (80 + k * 32) + ' L108 ' + (76 + k * 32) + ' Z', 'e5p-muted');
        s = at(x, 0, s + csvRect(58, 58, 36, 166, 'e5p-white', 0) + e5pLine('M58 60 V224 M94 60 V224', 'e5p-line', 3) + e5pLine('M70 96 C69 130 68 180 67 224 M74 100 L73 224 M78 100 L79 224 M82 96 C83 130 84 180 85 224', 'e5p-mline', 1.4) + e5pShape('M66 58 H86 V86 C86 98 80 104 76 114 C72 104 66 98 66 86 Z', 'e5p-soft'), 0, d);   /* the cord ends above the tube; only nerves run lower down */
        s += at(x, 0, e5pLine('M170 152 H112 C102 152 101 144 101 132', 'e5p-line', 7) + e5pLine('M170 152 H112 C102 152 101 144 101 132', 'e5p-wline', 2.6) + e5pDot(101, 122, 3.2, 'e5p-teal') + e5pDot(100, 111, 3.2, 'e5p-teal') + e5pDot(102, 100, 3.2, 'e5p-teal'), 0, d + 1);
        s += at(x, 0, e5pArrow(76, 220, 76, 162, 'e5p-amber', 9) + e5pArrow(76, 146, 76, 120, 'e5p-amber', 5) + e5pArrow(76, 106, 76, 90, 'e5p-amber', 2.6), 0, d + 2);
        return s + e5pLab(x + 76, 50, f.cord);
      }
      s = at(x + 8, 82, e5pShape('M0 -8 H106 V8 H0 Z', 'e5p-white') + e5pLine('M2 -9 H104 M2 9 H104', 'e5p-line', 7) + e5pArrow(24, 0, 84, 0, 'e5p-teal', 5), 0, d);
      s += at(x + 8, 172, e5pShape('M0 -30 H106 V30 H0 Z', 'e5p-white') + e5pLine('M2 -31 H104 M2 31 H104', 'e5p-hline', 3.4) + e5pArrow(53, -8, 53, -26, 'e5p-amber', 6) + e5pArrow(53, 8, 53, 26, 'e5p-amber', 6), 0, d + 1);
      return s + e5pLab(x + 10, 60, f.b4, {a:'start', c:'csv-th'}) + e5pLab(x + 10, 130, f.af, {a:'start', c:'csv-tc'}) + e5pLab(x + 144, 60, f.bp, {fs:18, c:'csv-tc'}) + e5pIn(d + 2, e5pArrow(x + 144, 72, x + 144, 206, 'e5p-amber', 15));
    }), f.foot);
  };

  /* Dehydration: the same splash (same area) out of a kiddie pool and a big pool */
  CSV_DRAW['e5-peds-dehydration'] = function(f){
    return e5pFoot(e5pTwo(f, 166, [1, 0], function(x, i, d){
      var cx = x + 86, w = i ? 74 : 36, top = i ? 104 : 144, lvl = i ? 116 : 173, b = 186, s = '';
      s += e5pIn(d, e5pShape('M' + (cx - w) + ' ' + top + ' H' + (cx + w) + ' V' + b + ' H' + (cx - w) + ' Z', 'e5p-white') + csvRect(cx - w, lvl, w * 2, b - lvl, 'e5p-teal', 0) + e5pLine('M' + (cx - w) + ' ' + top + ' V' + b + ' H' + (cx + w) + ' V' + top, 'e5p-line', 6));
      s += e5pIn(d, e5pLine('M' + (cx - w) + ' ' + (i ? 110 : 151) + ' H' + (cx + w), 'e5p-ring'));
      if (i) s += e5pIn(d, e5pLine('M' + (cx + 48) + ' 118 V88 q0 -8 8 -8 M' + (cx + 62) + ' 118 V88 q0 -8 8 -8 M' + (cx + 48) + ' 98 H' + (cx + 62), 'e5p-line', 3));
      s += e5pPart('sun', x + 28, 60, .6, {d:d, c:'e5p-gold'});
      var y = i ? 0 : 38;
      s += e5pIn(d + 1, [[-12, 74, .34], [3, 64, .4], [18, 73, .34]].map(function(q){ return '<g transform="translate(' + (cx + q[0]) + ' ' + (q[1] + y) + ') scale(' + q[2] + ')">' + E5P_PART.drop('e5p-teal') + '</g>'; }).join('') + e5pArrow(cx + 34, 92 + y, cx + 52, 68 + y, 'e5p-teal', 6));
      return s;
    }), f.foot);
  };

  /* Croup and epiglottitis: the windpipe as a straw with a lid; swelling below the voice box, or the lid itself */
  CSV_DRAW['e5-croup-epiglottitis'] = function(f){
    return e5pFoot(e5pTwo(f, 196, [1, 1], function(x, i, d){
      var cx = x + 62, s = '';
      s += at(cx, 0, e5pShape('M-44 32 C-44 70 -24 74 -24 100 V224 H24 V100 C24 74 44 70 44 32 Z', 'e5p-white') + e5pLine('M-44 34 C-44 70 -24 74 -24 100 V224 M24 224 V100 C24 74 44 70 44 34', 'e5p-line', 4), 0, d);
      s += at(cx, 0, csvRect(-33, 118, 13, 28, 'e5p-teal', 4) + csvRect(20, 118, 13, 28, 'e5p-teal', 4), 0, d);
      s += at(cx, 0, i ? e5pShape('M-26 104 C-44 80 -30 56 -6 60 C6 62 13 76 9 90 C5 103 -8 100 -26 104 Z', 'e5p-amber') : e5pShape('M-26 100 C-30 82 -22 64 -8 56 C-2 70 -10 90 -18 104 Z', 'e5p-deep') + e5pShape('M-24 148 C-4 154 -5 192 -24 200 Z M24 148 C4 154 5 192 24 200 Z', 'e5p-amber'), 0, d + 1);
      s += at(cx, 0, i ? e5pArrow(-2, 34, -2, 55, 'e5p-teal', 7) + e5pLine('M29 46 C27 64 21 78 17 89 C13 100 2 106 2 124', 'e5p-tline', 3) + e5pArrow(2, 124, 2, 160, 'e5p-teal', 3) : e5pArrow(4, 48, 4, 138, 'e5p-teal', 8) + e5pArrow(0, 146, 0, 214, 'e5p-teal', 3), 0, d + 2);
      s += e5pPoint(x + 168, 58, f.lid, x + 146, 62, cx + (i ? 2 : -10), i ? 80 : 74, {a:'end', c:i ? 'csv-tc' : 'csv-tb'}) + csvText(x + 168, 122, f.box.split('\n'), {fs:15, a:'end', c:'csv-tb', lh:18}) + (i ? '' : csvText(x + 168, 178, f.sw.split('\n'), {fs:15, a:'end', c:'csv-tc', lh:18}));
      return s;
    }), f.foot, 1);
  };

  /* Heart defects: a house with two rooms and a hole in the wall; which way the blood leaks */
  CSV_DRAW['e5-chd'] = function(f){
    var out = e5pTwo(f, 196, [1, 1], function(x, i, d){
      var s = '';
      s += e5pIn(d, e5pShape('M12 74 L86 34 L160 74 Z', 'e5p-deep') + csvRect(22, 74, 64, 74, 'e5p-muted', 0) + csvRect(86, 74, 64, 74, 'e5p-teal', 0) + e5pLine('M22 74 V148 H150 V74', 'e5p-line', 5) + e5pLine('M86 76 V94 M86 128 V146', 'e5p-wline', 6), 'translate(' + x + ' 0)');
      s += at(x, 0, i ? e5pArrow(50, 111, 128, 111, 'e5p-white', 21) + e5pArrow(54, 111, 121, 111, 'e5p-muted', 11) : e5pArrow(122, 111, 44, 111, 'e5p-white', 21) + e5pArrow(118, 111, 51, 111, 'e5p-teal', 11), 0, d + 2);
      s += at(x, 0, e5pArrow(54, 150, 54, 172, 'e5p-muted', i ? 7 : 7) + e5pArrow(118, 150, 118, 172, 'e5p-teal', 7) + (i ? e5pArrow(132, 150, 132, 172, 'e5p-muted', 7) : e5pArrow(40, 150, 40, 172, 'e5p-teal', 7)), 0, d + 3);
      s += e5pPart('lungs', x + 47, 198, i ? .72 : .86, {d:d + 3, c:i ? 'e5p-teal' : 'e5p-amber'}) + e5pPart('baby', x + 125, 198, .8, {d:d + 3, c:i ? 'e5p-muted' : 'e5p-teal'});
      return s;
    });
    return key(out, [[function(x, y){ return csvRect(x - 8, y - 7, 15, 14, 'e5p-muted', 3); }, f.used, 56], [function(x, y){ return csvRect(x - 8, y - 7, 15, 14, 'e5p-teal', 3); }, f.fresh, 208]]);
  };

  /* Safe dose: big pot, tiny pot, and the big pot's water in the tiny pot */
  CSV_DRAW['e5-safe-dose'] = function(f){
    function pot(k){ return '<g transform="scale(' + k + ')">' + e5pLine('M0 -34 V-68', 'e5p-tline', 5) + e5pShape('M0 -48 C-22 -46 -30 -58 -30 -70 C-12 -70 0 -64 0 -48 Z M0 -56 C22 -54 30 -66 30 -78 C12 -78 0 -72 0 -56 Z', 'e5p-teal') + csvRect(-32, -40, 64, 12, 'e5p-deep', 3) + e5pShape('M-28 -28 H28 L20 0 H-20 Z', 'e5p-deep') + '</g>'; }
    return e5pFoot(e5pThree(f.cols, 160, [0, 0, 1], function(x, i, d){
      var s = e5pIn(d, e5pLine('M' + (x + 8) + ' 180 H' + (x + 104), 'e5p-line', 3)), g = i === 1 ? .34 : .95;
      s += e5pPart('drop', x + 56, i === 1 ? 104 : i ? 74 : 60, g, {d:d + 1, c:i === 2 ? 'e5p-amber' : 'e5p-teal'}) + at(x + 56, 178, pot(i ? .62 : 1.02), 0, d);
      if (i === 2) s += e5pIn(d + 2, e5pLine('M' + (x + 36) + ' 152 q-10 2 -11 18 M' + (x + 76) + ' 152 q10 2 11 18', 'e5p-hline', 5) + el(x + 26, 176, 20, 5, 'e5p-amber') + el(x + 86, 176, 20, 5, 'e5p-amber') + el(x + 56, 153, 20, 4, 'e5p-amber'));
      return s;
    }), f.foot);
  };

  /* Pyloric stenosis and intussusception: a thick ring at the stomach's exit; one part of the bowel inside the next */
  CSV_DRAW['e5-pyloric-intuss'] = function(f){
    var S = 'M-26 -78 V-66 C-24 -50 -18 -36 -22 -20 C-26 0 -34 14 -62 18 V34 C-40 34 -32 40 -14 48 C20 58 54 42 60 8 C66 -26 48 -50 18 -44 C4 -42 -6 -50 -4 -66 V-78';
    return e5pFoot(e5pTwo(f, 190, [1, 1], function(x, i, d){
      if (!i) return at(x + 98, 130, e5pShape(S + ' Z', 'e5p-white') + e5pShape('M-25 -4 C-30 10 -38 16 -60 19 V33 C-40 34 -32 40 -14 47 C20 57 53 41 59 8 C60 2 60 -2 59.5 -6 Z', 'e5p-soft') + e5pLine(S, 'e5p-line', 4) + e5pLine('M-80 14 H-66 M-80 38 H-66', 'e5p-line', 4) + el(-52, 13, 15, 10, 'e5p-amber') + el(-52, 39, 15, 10, 'e5p-amber') + e5pLine('M-64 26 H-40', 'e5p-wline', 3), 0, d) + e5pIn(d + 2, e5pArrow(x + 84, 116, x + 84, 36, 'e5p-amber', 10)) + e5pLab(x + 116, 154, f.milk) + csvText(x + 10, 196, f.ring.split('\n'), {fs:15, c:'csv-tc', lh:18});
      var s = e5pShape('M66 84 H168 V160 H66 C54 160 54 142 66 142 H124 C132 142 132 102 124 102 H66 C54 102 54 84 66 84 Z', 'e5p-white') + csvRect(4, 104, 118, 36, 'e5p-amber', 0) + csvRect(4, 114, 126, 16, 'e5p-white', 0) + csvRect(122, 92, 46, 60, 'e5p-white', 0);
      s += e5pLine('M168 84 H66 C54 84 54 103 66 103 H122 C134 103 134 113 124 113 H4 M168 160 H66 C54 160 54 141 66 141 H122 C134 141 134 131 124 131 H4 M4 103 H56 M4 141 H56', 'e5p-line', 3.4) + e5pArrow(16, 122, 108, 122, 'e5p-amber', 8);
      return at(x, 0, s, 0, d + 1) + e5pLab(x + 12, 60, f.slide, {a:'start', c:'csv-tc'}) + e5pIn(d + 2, '<path d="M' + (x + 84) + ' 178 L' + (x + 88) + ' 136" class="e5p-lead"/>') + e5pLab(x + 84, 194, f.trap, {c:'csv-tc'});
    }), f.foot);
  };
})();
