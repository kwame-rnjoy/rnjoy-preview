/* Explain It pictures, batch 1: the drawings, no words (rules: ELI5-PICTURES-GUIDE.md) */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26000); }, 1000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }
(function(){
  /* a wavy water surface filled down to y2 */
  function water(x1, x2, y, y2, c){ var n = Math.max(1, Math.round((x2 - x1) / 20)), w = (x2 - x1) / n, d = 'M' + x1 + ' ' + y, i; for (i = 0; i < n; i++) d += ' q' + w / 4 + ' -5 ' + w / 2 + ' 0 t' + w / 2 + ' 0'; return e5pShape(d + ' V' + y2 + ' H' + x1 + ' Z', c); }
  function salt(x, y, k){ k = k || 7; return '<rect x="' + (x - k / 2) + '" y="' + (y - k / 2) + '" width="' + k + '" height="' + k + '" rx="1.5" transform="rotate(45 ' + x + ' ' + y + ')" class="e5p-amber"/>'; }
  function oxy(x, y, r){ return e5pDot(x, y, r || 6, 'e5p-oxy'); }
  function at(x, y, s, tf){ return '<g transform="translate(' + x + ' ' + y + ')' + (tf || '') + '">' + s + '</g>'; }
  function many(a, fn){ return a.map(fn).join(''); }

  /* Fluid compartments: a house; the pipe leaks into the basement */
  CSV_DRAW['e5-compartments'] = function(f){
    var s = e5pShape('M22 76 L146 16 L270 76 Z', 'e5p-deep') + csvRect(30, 74, 232, 196, 'e5p-white', 0);
    s += csvRect(36, 82, 116, 106, 'e5p-teal', 4) + csvRect(158, 82, 71, 106, 'e5p-soft', 4);
    s += e5pLine('M30 74 V270 H262 V74 M30 194 H234 M256 194 H262');
    s += csvRect(235, 74, 20, 128, 'e5p-white', 0) + csvRect(235, 168, 20, 34, 'e5p-teal', 0) + e5pLine('M235 74 V202 M255 74 V202');
    s += e5pIn(2, water(32, 260, 218, 268, 'e5p-gold')) + e5pIn(1, e5pArrow(245, 186, 245, 217, 'csv-hotfill', 7));
    s += e5pLab(94, 131, f.room, {c:'csv-tw'}) + e5pLab(193.5, 122, f.hall, {c:'csv-tb'}) + e5pLab(146, 240, f.base, {c:'e5p-onpus'});
    s += e5pPoint(276, 118, f.pipe, 257, 128, 272, 128, {a:'start', c:'csv-tc'});
    return e5pFoot(e5pOne(276, 0, s), f.foot, 1);
  };

  /* IV fluids: a bag and what happens to the cell under it */
  CSV_DRAW['e5-iv-fluids'] = function(f){
    var out = e5pThree(f.cols, 196, [0, 1, 1], function(x, i, d){
      var cx = x + 56, cy = 160, r = [27, 38, 17][i], s = e5pPart('ivbag', cx, 70, 1.05);
      s += many([[[-8, 72], [8, 72], [0, 81]], [[0, 76]], [[-10, 67], [0, 67], [10, 67], [-9, 76], [2, 76], [9, 80], [-3, 84]]][i], function(p){ return e5pShape('M' + (cx + p[0]) + ' ' + (p[1] - 4.4) + ' l4.4 4.4 l-4.4 4.4 l-4.4 -4.4 Z', 'e5p-stone').replace('/>', ' style="stroke-width:1.4"/>'); });
      s += i < 2 ? e5pDot(cx, cy, r, 'e5p-cell') : e5pShape('M' + cx + ' 142 c7 -4 9 3 15 5 c6 3 0 8 3 14 c2 7 -5 7 -7 13 c-4 6 -9 0 -14 3 c-7 2 -7 -6 -12 -8 c-6 -4 1 -8 -2 -14 c-1 -7 6 -5 9 -9 c2 -4 4 -6 8 -4 Z', 'e5p-cell');
      s += e5pDot(cx, cy, i == 2 ? 6 : 9, 'e5p-core') + (i ? '<circle cx="' + cx + '" cy="' + cy + '" r="27" class="e5p-ring"/>' : '');
      if (i) s += e5pIn(d + 2, many([[-1, 1], [1, 1], [-1, -1], [1, -1]], function(q){ var a = i == 1 ? 50 : 17, b = i == 1 ? 22 : 40, k = .72; return e5pArrow(cx + q[0] * a * k, cy + q[1] * a * k, cx + q[0] * b * k, cy + q[1] * b * k, 'e5p-water', 7); }));
      return s;
    });
    var y = out.h + 12;
    return {h:y + 14, s:out.s + e5pShape('M86 ' + (y - 6) + ' l6 6 l-6 6 l-6 -6 Z', 'e5p-amber') + e5pLab(98, y + 5, f.dot, {a:'start', c:'csv-tm'}) + '<circle cx="172" cy="' + y + '" r="8" class="e5p-ring"/>' + e5pLab(187, y + 5, f.size, {a:'start', c:'csv-tm'})};
  };

  /* Calcium: a brake pedal, and how often the nerve fires */
  CSV_DRAW['e5-calcium'] = function(f){
    return e5pTwo(f, 190, [1, 1], function(x, i, d){
      var s = e5pLine('M' + (x + 20) + ' 138 H' + (x + 152), 'e5p-line', 5);
      /* the pedal hangs from a hinge at the top right; the foot comes from the left */
      s += e5pIn(d + 1, e5pLine(i ? 'M144 48 C146 78 140 96 122 110' : 'M144 48 C140 68 130 82 106 86', 'e5p-sline e5p-teals', 9).replace('<path', '<path transform="translate(' + x + ' 0)"') + e5pDot(x + 144, 48, 9, 'e5p-deep') + '<g transform="translate(' + (i ? x + 118 : x + 102) + ' ' + (i ? 112 : 84) + ') rotate(' + (i ? 48 : 62) + ')">' + csvRect(-25, -7, 50, 14, 'e5p-deep', 5) + '</g>');
      s += e5pIn(d + 2, e5pPart('foot', i ? x + 82 : x + 58, i ? 94 : 100, 1.1, {c:'e5p-amber', rot:i ? -22 : -14}) + (i ? e5pArrow(x + 28, 72, x + 54, 92, 'csv-hotfill', 11) : ''));
      s += csvRect(x + 12, 150, 148, 40, 'e5p-white', 8) + e5pIn(d + 3, e5pLine(i ? 'M' + (x + 20) + ' 178 h52 l5 -18 l5 18 h70' : 'M' + (x + 20) + ' 178 ' + new Array(10).join('h4 l5 -20 l5 20 ') + 'h6', 'e5p-hline', 2.8));
      return s + e5pLab(x + 86, 209, f.nerve, {c:'csv-tb'});
    });
  };

  /* Oxygen curve: a truck that lets go, and one that holds on */
  CSV_DRAW['e5-oxygen-curve'] = function(f){
    var out = e5pTwo(f, 190, [0, 1], function(x, i, d){
      function box(q){ return csvRect(x + q[0] - 9, q[1] - 9, 18, 18, 'e5p-white', 3) + oxy(x + q[0], q[1], 5.5); }
      var on = i ? [[32, 91], [54, 91], [76, 91], [32, 70], [54, 70]] : [[32, 91], [54, 91], [76, 91]], off = i ? [[86, 164]] : [[52, 164], [86, 164], [120, 164]], s = '';
      s += csvRect(x + 16, 54, 78, 52, 'e5p-teal', 5) + e5pShape('M' + (x + 98) + ' 68 H' + (x + 126) + ' L' + (x + 146) + ' 86 V106 H' + (x + 98) + ' Z', 'e5p-deep') + e5pShape('M' + (x + 108) + ' 74 H' + (x + 123) + ' L' + (x + 134) + ' 86 H' + (x + 108) + ' Z', 'e5p-white') + csvRect(x + 14, 103, 134, 7, 'e5p-deep', 3);
      s += many([38, 122], function(q){ return e5pDot(x + q, 111, 11, 'e5p-ink') + e5pDot(x + q, 111, 4.5, 'e5p-white'); });
      s += csvRect(x + 12, 148, 148, 62, i ? 'e5p-muted' : 'e5p-teal', 14) + e5pLab(x + 86, 200, f.tissue, {c:'csv-tw'});
      s += many(on, box) + e5pIn(d + 2, many(off, box) + (i ? e5pArrow(x + 86, 118, x + 86, 146, 'csv-hotfill', 5) : e5pArrow(x + 80, 118, x + 80, 147, 'e5p-deep', 12)));
      return s;
    });
    var y = out.h + 14;
    return {h:y + 14, s:out.s + oxy(144, y) + e5pLab(158, y + 5, f.dot, {a:'start', c:'csv-tm'})};
  };

  /* V/Q: air without blood, blood without air */
  CSV_DRAW['e5-vq'] = function(f){
    var out = e5pThree(f.cols, 170, [0, 1, 1], function(x, i, d){
      var cx = x + 56, s = '', SAC = 'M-9 -58 V-40 C-32 -36 -42 -18 -42 0 C-42 24 -24 40 0 40 C24 40 42 24 42 0 C42 -18 32 -36 9 -40 V-58';
      s += at(cx, 94, e5pShape(SAC, 'e5p-sac') + (i == 2 ? e5pShape('M-7.5 -43 V-38.5 C-31 -34 -40 -18 -40 0 C-40 23 -23 38.5 0 38.5 C23 38.5 40 23 40 0 C40 -18 31 -34 7.5 -38.5 V-43 Z', 'e5p-gold') : ''));
      s += e5pLab(cx, i == 2 ? 100 : 84, i == 2 ? f.fluid : f.air, {c:i == 2 ? 'e5p-onpus' : 'csv-th'});
      if (i < 2) s += many([[-22, 100], [-4, 104], [17, 98]], function(q){ return oxy(cx + q[0], q[1], 5.5); });
      s += csvRect(x + 1, 150, 110, 28, 'e5p-white', 0) + '<path d="M' + (x + 1) + ' 164 H' + (x + (i == 1 ? 34 : 111)) + '" class="e5p-vessel" style="stroke-width:26"/>' + e5pLine('M' + (x + 1) + ' 150 H' + (x + 111) + ' M' + (x + 1) + ' 178 H' + (x + 111), 'e5p-line', 2.4);
      if (!i) s += e5pIn(d + 2, e5pArrow(cx, 118, cx, 152, 'e5p-oxyarrow', 9) + oxy(cx + 10, 168, 5.5) + oxy(cx + 25, 160, 5.5));
      if (i == 1) s += e5pIn(d + 2, e5pShape('M' + (x + 32) + ' 151 c10 -1 22 2 22 13 c0 11 -12 14 -22 13 c5 -8 5 -18 0 -26 Z', 'e5p-amber') + e5pLab(x + 80, 169, f.clot, {c:'csv-tc'}));
      else s += '<path d="M' + (x + 94) + ' 157 l7 7 l-7 7" class="e5p-flow"/>';
      return s;
    });
    var y = out.h + 14;
    return {h:y + 14, s:out.s + oxy(144, y) + e5pLab(158, y + 5, f.dot, {a:'start', c:'csv-tm'})};
  };

  /* Neurons: the cord, the gap, the next cell */
  CSV_DRAW['e5-neurons'] = function(f){
    var s = e5pLine('M58 116 L30 84 M58 116 L70 78 M58 116 L22 122 M58 116 L34 152 M58 116 L68 156 M30 84 L16 82 M30 84 L32 68 M34 152 L18 156', 'e5p-sline e5p-teals', 7);
    s += e5pLine('M60 116 H252', 'e5p-sline e5p-teals', 9) + e5pDot(58, 116, 27, 'e5p-teal') + e5pDot(58, 116, 10, 'e5p-dim');
    s += many([92, 134, 176], function(x){ return csvRect(x, 103, 36, 26, 'e5p-deep', 11); });
    s += e5pShape('M218 111 C234 111 236 88 252 88 C262 88 264 98 264 116 C264 134 262 144 252 144 C236 144 234 121 218 121 Z', 'e5p-teal');
    s += e5pShape('M300 78 C296 96 296 136 300 154 C312 176 352 164 352 116 C352 68 312 56 300 78 Z', 'e5p-deep') + e5pLab(327, 112, f.next, {c:'csv-tw'});
    s += e5pIn(3, many([[272, 98], [283, 106], [273, 117], [285, 123], [274, 134]], function(q){ return e5pDot(q[0], q[1], 4.5, 'e5p-amber'); }));
    s += e5pIn(1, e5pArrow(98, 88, 214, 88, 'csv-hotfill', 7) + e5pShape('M160 36 L144 62 H154 L148 80 L168 54 H157 L166 36 Z', 'e5p-amber'));
    s += e5pLab(58, 194, f.cell, {c:'csv-th'}) + e5pLine('M58 178 V148', 'e5p-lead') + e5pPoint(152, 168, f.coat, 152, 152, 152, 132, {c:'csv-th'});
    s += e5pLab(150, 216, f.zap, {c:'csv-tc'}) + e5pPoint(284, 216, f.gap, 278, 200, 278, 146, {c:'csv-tc'});
    return e5pOne(222, 0, at(0, -16, s));
  };

  function bad(x, y, a, k){ return at(x, y, e5pShape('M-2 -15 C6 -20 9 -10 15 -8 C20 -3 13 3 15 9 C12 17 4 12 -3 16 C-11 17 -11 9 -16 5 C-18 -3 -11 -5 -11 -11 C-9 -16 -5 -13 -2 -15 Z', 'e5p-amber') + e5pDot(0, 0, 6.5, 'e5p-white'), ' rotate(' + a + ') scale(' + (k || 1) + ')'); }
  /* Immunity: a guard facing every germ, a detective with one file */
  function guard(x, y, k){ return at(x, y, e5pDot(0, -13, 13, 'e5p-teal') + e5pShape('M-25 29 C-25 10 -14 4 0 4 C14 4 25 10 25 29 Z', 'e5p-teal') + e5pShape('M-14 -17 C-14 -32 14 -32 14 -17 L20 -13 H-14 Z', 'e5p-deep') + e5pShape('M8 10 l6 2 v6 q-2 5 -6 6 q-4 -1 -6 -6 v-6 Z', 'e5p-white'), ' scale(' + k + ')'); }
  CSV_DRAW['e5-immunity'] = function(f){
    return e5pTwo(f, 176, [0, 0], function(x, i, d){
      var s = '';
      if (!i) {
        s += guard(x + 44, 122, 1.25) + many([40, 66, 92, 118, 144, 170], function(y){ return csvRect(x + 84, y, 12, 23, 'e5p-deep', 2) + csvRect(x + 98, y, 12, 23, 'e5p-deep', 2); });
        s += e5pIn(d + 2, e5pPart('germ', x + 142, 66, .62) + e5pPart('bacteria', x + 142, 118, .75) + bad(x + 142, 168, 0, 1.1));
      } else {
        s += e5pDot(x + 52, 98, 17, 'e5p-teal') + e5pShape('M' + (x + 16) + ' 158 C' + (x + 16) + ' 130 ' + (x + 34) + ' 120 ' + (x + 52) + ' 120 C' + (x + 70) + ' 120 ' + (x + 88) + ' 130 ' + (x + 88) + ' 158 Z', 'e5p-teal') + e5pShape('M' + (x + 24) + ' 92 H' + (x + 80) + ' Q' + (x + 80) + ' 86 ' + (x + 70) + ' 84 L' + (x + 66) + ' 66 Q' + (x + 52) + ' 58 ' + (x + 38) + ' 66 L' + (x + 34) + ' 84 Q' + (x + 24) + ' 86 ' + (x + 24) + ' 92 Z', 'e5p-deep');
        s += e5pIn(d + 1, e5pLine('M' + (x + 103) + ' 104 L' + (x + 82) + ' 136', 'e5p-line', 8) + e5pDot(x + 122, 76, 33, 'e5p-deep') + e5pDot(x + 122, 76, 26, 'e5p-white') + e5pPart('germ', x + 122, 76, .72));
        s += e5pIn(d + 2, e5pShape('M' + (x + 88) + ' 142 h22 l6 8 h40 v44 h-68 Z', 'e5p-deep') + csvRect(x + 94, 154, 56, 34, 'e5p-white', 2) + e5pPart('germ', x + 110, 171, .42) + e5pLine('M' + (x + 128) + ' 165 h15 M' + (x + 128) + ' 175 h15', 'e5p-line', 3));
      }
      return s;
    });
  };

  /* Hypersensitivity: four overreactions */
  CSV_DRAW['e5-hypersensitivity'] = function(f){
    function wing(l){ return e5pLine('M' + l * 24 + ' -14 q' + l * 7 + ' 11 0 22 M' + l * 32 + ' -20 q' + l * 10 + ' 17 0 34', 'e5p-hline', 3); }
    return e5pRows(f.rows, function(x, y, i){
      if (!i) return e5pPart('bell', x, y, .85, {c:'e5p-amber'}) + at(x, y, wing(-1) + wing(1));
      if (i == 1) return e5pPart('cell', x, y, .72) + many([20, 80, 140, 200, 260, 320], function(a){ return '<g transform="translate(' + x + ' ' + y + ') rotate(' + a + ')">' + e5pLine('M0 -33 V-27 M0 -27 L-5 -21 M0 -27 L5 -21', 'e5p-hline', 3) + '</g>'; });
      if (i == 2) return csvRect(x - 38, y - 17, 76, 34, 'e5p-white', 0) + e5pLine('M' + (x - 38) + ' ' + (y - 18) + ' h76 M' + (x - 38) + ' ' + (y + 18) + ' h76') + many([[-14, -7], [-3, -10], [-9, 3], [4, 0], [13, -6], [0, 10], [12, 8], [-15, 11]], function(q){ return e5pDot(x + q[0], y + q[1], 6.4, 'e5p-amber'); }) + e5pArrow(x - 38, y, x - 23, y, 'e5p-teal', 5);
      return e5pPart('bell', x - 12, y - 2, .72, {c:'e5p-amber'}) + e5pDot(x + 19, y + 11, 20, 'e5p-bg') + e5pPart('clock', x + 19, y + 11, .62);
    });
  };

  /* Inflammation: a tight vessel, then a wide leaky one */
  function helper(x, y, r){ r = r || 9; return e5pDot(x, y, r, 'e5p-soft') + '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="e5p-line" style="stroke-width:2"/>' + e5pDot(x - 2, y, r * .4, 'e5p-deep') + e5pDot(x + 3, y + 1, r * .33, 'e5p-deep'); }
  CSV_DRAW['e5-inflammation'] = function(f){
    var out = e5pTwo(f, 180, [0, 1], function(x, i, d){
      var s = '', top = i ? 112 : 128, bot = i ? 186 : 158;
      s += csvRect(x + 3, top, 166, bot - top, 'e5p-teal', 0);
      s += i ? e5pLine('M' + (x + 6) + ' 112 H' + (x + 26) + ' M' + (x + 52) + ' 112 H' + (x + 74) + ' M' + (x + 100) + ' 112 H' + (x + 122) + ' M' + (x + 148) + ' 112 H' + (x + 166) + ' M' + (x + 6) + ' 186 H' + (x + 166), 'e5p-line', 6) : e5pLine('M' + (x + 6) + ' 128 H' + (x + 166) + ' M' + (x + 6) + ' 158 H' + (x + 166), 'e5p-line', 6);
      s += i ? helper(x + 22, 152) + helper(x + 64, 162) + helper(x + 104, 146) : helper(x + 60, 143);
      s += '<path d="M' + (x + 144) + (i ? ' 141 l9 9 l-9 9' : ' 136 l7 7 l-7 7') + '" class="e5p-flow"/>';
      if (!i) s += csvRect(x + 14, 34, 144, 10, 'e5p-teal', 3) + e5pLab(x + 86, 72, f.a.lab, {c:'csv-th'});
      else {
        s += e5pShape('M' + (x + 14) + ' 34 H' + (x + 158) + ' L' + (x + 140) + ' 44 L' + (x + 122) + ' 40 L' + (x + 104) + ' 52 L' + (x + 86) + ' 42 L' + (x + 66) + ' 50 L' + (x + 46) + ' 40 L' + (x + 30) + ' 45 Z', 'e5p-amber') + e5pLab(x + 86, 72, f.b.lab, {c:'csv-tc'});
        s += e5pIn(d + 2, many([39, 87, 135], function(q){ return e5pArrow(x + q, 130, x + q, 98, 'csv-hotfill', 6); }) + helper(x + 62, 91) + helper(x + 112, 91) + many([[16, 92], [28, 82], [158, 90], [150, 78]], function(q){ return at(x + q[0], q[1], e5pShape('M0 -7 C4 -2 5 0 5 3 A5 5 0 0 1 -5 3 C-5 0 -4 -2 0 -7 Z', 'e5p-gold')); }));
      }
      return s;
    });
    var y = out.h + 14;
    return {h:y + 14, s:out.s + helper(88, y, 8) + e5pLab(102, y + 5, f.cell, {a:'start', c:'csv-tm'}) + at(212, y, e5pShape('M0 -8 C4.5 -2 6 0 6 3 A6 6 0 0 1 -6 3 C-6 0 -4.5 -2 0 -8 Z', 'e5p-gold')) + e5pLab(224, y + 5, f.fluid, {a:'start', c:'csv-tm'})};
  };

  /* Cancer: two pedals, and the cells they make */
  CSV_DRAW['e5-cancer'] = function(f){
    function cell(x, y, r, c){ return e5pDot(x, y, r, 'e5p-cell') + e5pDot(x, y, r * .4, c || 'e5p-core'); }
    return e5pTwo(f, 194, [0, 1], function(x, i, d){
      var s = '';
      s += i ? e5pIn(d + 2, many([[24, 56, 0], [55, 50, 70, 1.1], [88, 57, 130], [119, 50, 30, 1.1], [149, 58, 200], [38, 85, 90, 1.1], [70, 82, 10], [103, 86, 250, 1.1], [135, 84, 60], [22, 112, 160, .9], [55, 113, 300], [87, 112, 40], [118, 115, 100], [149, 112, 20, .95]], function(q){ return bad(x + q[0], q[1], q[2], q[3]); })) : many([[50, 66], [86, 66], [122, 66], [68, 98], [104, 98]], function(q){ return cell(x + q[0], q[1], 15); });
      /* pedals */
      function pedal(px, dy, c){ return csvRect(px - 4, 136, 8, 26 + dy, 'e5p-deep', 2) + csvRect(px - 24, 148 + dy, 48, 22, c, 6) + e5pLine('M' + (px - 13) + ' ' + (154 + dy) + ' v10 M' + px + ' ' + (154 + dy) + ' v10 M' + (px + 13) + ' ' + (154 + dy) + ' v10', 'e5p-wline', 2.5); }
      s += e5pLine('M' + (x + 14) + ' 192 H' + (x + 158), 'e5p-line', 4) + pedal(x + 46, i ? 19 : 0, i ? 'e5p-amber' : 'e5p-teal') + (i ? csvRect(x + 122, 136, 8, 10, 'e5p-deep', 2) + '<g transform="rotate(24 ' + (x + 126) + ' 172)">' + csvRect(x + 122, 151, 8, 14, 'e5p-deep', 2) + csvRect(x + 102, 163, 48, 20, 'e5p-amber', 6) + e5pLine('M' + (x + 113) + ' 168 v10 M' + (x + 126) + ' 168 v10 M' + (x + 139) + ' 168 v10', 'e5p-wline', 2.5) + '</g>' : pedal(x + 126, 0, 'e5p-teal'));
      return s + e5pLab(x + 46, 212, f.go, {c:i ? 'csv-tc' : 'csv-th'}) + e5pLab(x + 126, 212, f.stop, {c:i ? 'csv-tc' : 'csv-th'});
    });
  };
  /* Sepsis: one germ, every siren on, the whole town flooded */
  CSV_DRAW['e5-sepsis'] = function(f){
    var s = many([[58, 'kidney', f.a], [180, 'brain', f.b], [302, 'lungs', f.c]], function(h, i){
      var x = h[0], o = e5pShape('M' + (x - 48) + ' 112 L' + x + ' 68 L' + (x + 48) + ' 112 Z', 'e5p-deep') + csvRect(x - 38, 110, 76, 118, 'e5p-white', 2) + e5pLine('M' + (x - 38) + ' 112 V228 M' + (x + 38) + ' 112 V228');
      o += i ? e5pPart(h[1], x, 146, .95) : e5pPart('kidney', x - 18, 146, .74) + e5pPart('kidney', x + 18, 146, .74, {flip:true});
      return o + e5pIn(2, e5pShape('M' + (x - 11) + ' 70 V58 A11 11 0 0 1 ' + (x + 11) + ' 58 V70 Z', 'e5p-amber') + e5pLine('M' + (x - 18) + ' 50 L' + (x - 24) + ' 45 M' + (x + 18) + ' 50 L' + (x + 24) + ' 45 M' + (x - 10) + ' 38 L' + (x - 14) + ' 29 M' + (x + 10) + ' 38 L' + (x + 14) + ' 29', 'e5p-hline', 3.4));
    });
    s += e5pIn(3, water(5, 355, 184, 222, 'e5p-gold') + e5pShape('M5 220 H355 Q355 237 338 237 H22 Q5 237 5 220 Z', 'e5p-gold')) + many([[58, f.a], [180, f.b], [302, f.c]], function(q){ return e5pLab(q[0], 217, q[1], {c:'e5p-onpus', fs:16}); });
    s += e5pIn(1, e5pPart('germ', 119, 172, .55)) + e5pPoint(119, 38, f.germ, 119, 64, 119, 152, {c:'csv-tc'});
    return e5pFoot(e5pOne(234, 1, s), f.foot, 0);
  };

  /* Anemia: the size and the color of the red cells */
  CSV_DRAW['e5-anemia'] = function(f){
    return e5pFoot(e5pThree(f.cols, 156, [1, 0, 1], function(x, i, d){
      var cx = x + 56;
      if (!i) return e5pIn(d + 1, many([[-32, 62], [4, 56], [34, 72], [-14, 90], [20, 104], [-34, 122], [2, 136], [35, 142], [-24, 160]], function(q){ return e5pDot(cx + q[0], q[1], 10.5, 'e5p-amber') + e5pDot(cx + q[0], q[1], 7.8, 'e5p-dim'); }));
      if (i == 1) return e5pIn(d + 1, many([[-31, 60], [6, 56], [36, 80], [-12, 92], [-35, 124], [22, 116], [-6, 142], [34, 150], [-32, 164]], function(q){ return e5pPart('rbc', cx + q[0], q[1], .68); }));
      return e5pIn(d + 1, many([[-20, 72, 0], [18, 130, 30]], function(q){ return at(cx + q[0], q[1], '<ellipse rx="33" ry="28" class="e5p-amber"/><ellipse rx="9" ry="7" class="e5p-dim"/>', ' rotate(' + q[2] + ')'); }));
    }), f.foot);
  };

  /* DIC: the supplies above, the vessel below */
  function drop(x, y, c, k){ return at(x, y, e5pShape('M0 -9 C5 -2 7 0 7 4 A7 7 0 0 1 -7 4 C-7 0 -5 -2 0 -9 Z', c), k ? ' scale(' + k + ')' : ''); }
  CSV_DRAW['e5-dic'] = function(f){
    return e5pThree(f.cols, 178, [0, 1, 1], function(x, i, d){
      function bag(a, b, c, r){ return '<rect x="' + (a - 11) + '" y="' + (b - 6) + '" width="22" height="12" rx="5" class="' + c + '"' + (r ? ' transform="rotate(' + r + ' ' + a + ' ' + b + ')"' : '') + '/>'; }
      var s = e5pLine('M' + (x + 14) + ' 84 H' + (x + 98), 'e5p-line', 5) + e5pLab(x + 56, 106, f.shelf, {c:'csv-tb'});
      s += many([[[32, 75], [56, 75], [80, 75], [44, 61], [68, 61], [56, 47]], [[56, 75]], []][i], function(q){ return bag(x + q[0], q[1], 'e5p-teal'); });
      s += csvRect(x + 3, 126, 106, 40, i == 1 ? 'e5p-white' : 'e5p-teal', 0) + e5pLine('M' + (x + 6) + ' 126 H' + (x + 106) + (i == 1 ? ' M' + (x + 6) + ' 166 H' + (x + 106) : i ? ' M' + (x + 6) + ' 166 H' + (x + 18) + ' M' + (x + 36) + ' 166 H' + (x + 74) + ' M' + (x + 92) + ' 166 H' + (x + 106) : ' M' + (x + 6) + ' 166 H' + (x + 44) + ' M' + (x + 68) + ' 166 H' + (x + 106)), 'e5p-line', 5);
      if (!i) s += '<path d="M' + (x + 88) + ' 139 l7 7 l-7 7" class="e5p-flow"/>' + e5pIn(d + 1, csvRect(x + 41, 156, 30, 20, 'e5p-white', 8) + bag(x + 56, 166, 'e5p-teal'));
      if (i == 1) s += e5pIn(d + 1, many([[20, 137, 10], [46, 136, -14], [72, 138, 8], [94, 141, 80], [24, 154, -8], [50, 153, 12], [76, 155, -10]], function(q){ return bag(x + q[0], q[1], 'e5p-amber', q[2]); }));
      if (i == 2) s += e5pIn(d + 1, many([[24, 139, 10], [56, 143, -12], [88, 139, 8]], function(q){ return bag(x + q[0], q[1], 'e5p-amber', q[2]).replace('<rect', '<rect style="stroke:var(--v-surface);stroke-width:1.5"'); }) + many([[27, 176], [83, 176], [27, 197], [83, 197]], function(q){ return drop(x + q[0], q[1], 'e5p-teal', .95); }));
      return s;
    });
  };

  /* Heart attack: the same narrow vessel, open and then blocked */
  CSV_DRAW['e5-heart-attack'] = function(f){
    return e5pTwo(f, 196, [1, 1], function(x, i, d){
      var s = csvRect(x + 3, 42, 166, 72, 'e5p-teal', 0), cx = x + 86;
      if (i) s += csvRect(x + 96, 42, 73, 72, 'e5p-white', 0);
      s += e5pShape('M' + (x + 14) + ' 42 C' + (x + 40) + ' 42 ' + (x + 34) + ' 66 ' + cx + ' 66 C' + (x + 138) + ' 66 ' + (x + 132) + ' 42 ' + (x + 158) + ' 42 Z M' + (x + 14) + ' 114 C' + (x + 40) + ' 114 ' + (x + 34) + ' 90 ' + cx + ' 90 C' + (x + 138) + ' 90 ' + (x + 132) + ' 114 ' + (x + 158) + ' 114 Z', 'e5p-gold');
      s += e5pLine('M' + (x + 6) + ' 41 H' + (x + 166) + ' M' + (x + 6) + ' 115 H' + (x + 166), 'e5p-line', 5) + e5pLab(cx, 109, f.plaque, {c:'e5p-onpus'});
      if (i) s += e5pLine('M' + (x + 78) + ' 66 l7 -7 l-4 -5 l8 -9', 'e5p-wline', 3) + e5pIn(d + 2, e5pShape('M' + (x + 58) + ' 66 C' + (x + 74) + ' 62 ' + (x + 100) + ' 62 ' + (x + 114) + ' 66 C' + (x + 120) + ' 74 ' + (x + 120) + ' 84 ' + (x + 114) + ' 91 C' + (x + 98) + ' 94 ' + (x + 72) + ' 94 ' + (x + 58) + ' 91 C' + (x + 52) + ' 84 ' + (x + 52) + ' 74 ' + (x + 58) + ' 66 Z', 'e5p-stone') + e5pLab(cx, 83.5, f.clot, {c:'csv-tw'}));
      else s += '<path d="M' + (x + 60) + ' 78 H' + (x + 106) + ' M' + (x + 99) + ' 71 l7 7 l-7 7" class="e5p-flow"/>';
      s += e5pPart('heart', cx, 178, 1.45) + (i ? e5pIn(d + 3, e5pShape('M' + (cx + 4) + ' 214 C' + (cx + 24) + ' 201 ' + (cx + 40) + ' 186 ' + (cx + 41) + ' 168 C' + (cx + 30) + ' 160 ' + (cx + 25) + ' 174 ' + (cx + 14) + ' 176 C' + (cx + 4) + ' 180 ' + (cx + 11) + ' 194 ' + (cx + 4) + ' 200 Z', 'e5p-amber')) : '');
      s += e5pLine(i ? 'M' + (x + 148) + ' 118 V146 Q' + (x + 148) + ' 158 ' + (x + 134) + ' 160' : 'M' + (x + 148) + ' 118 V146 Q' + (x + 148) + ' 158 ' + (x + 134) + ' 160', i ? 'e5p-ring' : 'e5p-tline', i ? 2.4 : 5);
      return s;
    });
  };

  /* Diabetes: a thin tube with a coating that thickens, and what it feeds */
  CSV_DRAW['e5-diabetes-damage'] = function(f){
    var s = csvRect(12, 26, 336, 56, 'e5p-teal', 0) + e5pShape('M12 26 H348 V48 C260 46 200 34 12 28 Z M12 82 H348 V61 C260 63 200 74 12 80 Z', 'e5p-gold') + e5pLine('M14 25 H346 M14 83 H346', 'e5p-line', 5);
    s += '<path d="M30 54 H150 M142 46 l8 8 l-8 8 M190 54 H234 M228 48 l6 6 l-6 6" class="e5p-flow"/>';
    s += e5pLab(180, 106, f.tube, {c:'csv-tc', fs:16});
    s += many([62, 180, 298], function(x, i){
      var o = e5pArrow(x, 114, x, 134, 'csv-hotfill', 7) + csvRect(x - 52, 138, 104, 66, 'e5p-white', 14);
      o += [e5pPart('eye', x, 171, 1.1), e5pPart('kidney', x - 23, 171, .88) + e5pPart('kidney', x + 23, 171, .88, {flip:true}), e5pPart('foot', x, 171, .9)][i];
      return e5pIn(i * 2 + 1, o) + e5pLab(x, 224, f.parts[i], {c:'csv-tb'});
    });
    return e5pFoot(e5pOne(248, 1, s), f.foot, 0);
  };

  /* Varices: gut blood blocked at the liver, pushed up beside the stomach to the food pipe */
  CSV_DRAW['e5-varices'] = function(f){
    var s = csvRect(208, 14, 26, 92, 'e5p-soft', 0) + e5pLine('M208 14 V96 M234 14 V96');
    s += e5pPart('stomach', 236, 156, 2.1, {c:'e5p-soft'}) + '<path transform="translate(236 156) scale(2.1)" d="M-2 -30 C-3 -20 0 -16 8 -18 C22 -22 29 -8 26 6 C23 21 8 29 -6 26 C-14 24 -18 20 -25 22 L-28 13 C-20 9 -14 12 -8 9 C2 5 -14 -8 -12 -30" class="e5p-line" style="stroke-width:1.4"/>';
    s += e5pIn(0, e5pPart('liver', 92, 122, 2.7, {c:'e5p-amber'}) + many([[40, 112, 8], [66, 100, 6], [62, 136, 9], [92, 92, 7], [128, 96, 8], [36, 146, 7]], function(q){ return e5pDot(q[0], q[1], q[2], 'e5p-dim'); }));
    /* the big vein to the liver, and the side vein */
    s += e5pLine('M150 282 V206 C150 184 138 172 122 154', 'e5p-sline e5p-teals', 20) + e5pIn(2, e5pLine('M154 226 C180 210 180 180 184 150 C186 124 186 104 203 92', 'e5p-sline e5p-ambers', 10));
    s += e5pIn(3, e5pLine('M203 92 C218 88 210 78 221 72 C232 66 211 60 220 50 C230 42 212 38 222 26', 'e5p-sline e5p-ambers', 13));
    s += e5pIn(1, '<path d="M150 276 V240 M142 249 l8 -9 l8 9" class="e5p-flow"/>') + e5pIn(1, '<path d="M179 158 l6 -8 l5 9" class="e5p-wline"/>' + e5pLine('M104 158 L142 142', 'e5p-wline', 8) + e5pLine('M106 157 L140 143', 'e5p-line', 5));
    s += e5pLab(86, 128, f.liver, {c:'csv-tw'}) + e5pLab(168, 268, f.gut, {a:'start', c:'csv-th'}) + e5pPoint(262, 44, f.vein, 232, 58, 258, 58, {a:'start', c:'csv-tc'});
    s += e5pLab(258, 160, f.stomach, {c:'csv-tb'}) + e5pPoint(196, 34, f.pipe, 200, 29, 208, 29, {a:'end', c:'csv-tb'});
    return e5pOne(292, 0, s);
  };

  /* Anion gap: plus and minus columns always match */
  CSV_DRAW['e5-anion-gap'] = function(f){
    var out = e5pThree(f.cols, 182, [0, 1, 1], function(x, i, d){
      var H = [[90, 36, 24], [90, 14, 46], [112, 14, 24]][i], y = 56, s = csvRect(x + 9, y, 44, 150, 'e5p-teal', 4);
      s += e5pLab(x + 31, 50, f.plus, {fs:18}) + e5pLab(x + 81, 50, f.minus, {fs:18});
      s += csvRect(x + 59, y, 44, H[2] - 1, 'e5p-gold', 3) + e5pLab(x + 81, y + H[2] / 2 + 5, f.gap, {c:'e5p-onpus'});
      s += csvRect(x + 60.2, y + H[2] + 2.2, 41.6, H[1] - 3.4, 'e5p-white', 2) + '<rect x="' + (x + 60.2) + '" y="' + (y + H[2] + 2.2) + '" width="41.6" height="' + (H[1] - 3.4) + '" rx="2" class="e5p-line" style="stroke-width:2.4"/>';
      return s + csvRect(x + 59, y + H[2] + H[1] + 1, 44, H[0] - 1, 'e5p-deep', 3);
    });
    var y = out.h + 12, K = ['e5p-teal', 'e5p-deep', 'e5p-cell', 'e5p-gold'];
    f.key.forEach(function(k, i){ var x = i % 2 ? 152 : 14, v = y + (i > 1 ? 24 : 0); if (i % 2) x = 168; out.s += csvRect(x + (i == 2 ? 1.5 : 0), v - 7 + (i == 2 ? 1.5 : 0), i == 2 ? 11 : 14, i == 2 ? 11 : 14, K[i], 3) + e5pLab(x + 22, v + 5, k, {a:'start', c:'csv-tm'}); });
    return {h:y + 38, s:out.s};
  };

  /* Magnesium and phosphate: two phone settings */
  CSV_DRAW['e5-magnesium-phosphate'] = function(f){
    return e5pTwo(f, 176, [1, 1], function(x, i, d){
      var cx = x + 86, s = csvRect(cx - 42, 42, 84, 152, 'e5p-deep', 14) + csvRect(cx - 35, 54, 70, 122, 'e5p-white', 5) + e5pDot(cx, 185, 4, 'e5p-white');
      if (!i) s += e5pIn(d + 1, e5pPart('moon', cx, 92, .85) + e5pLine('M' + (cx - 25) + ' 66 L' + (cx + 25) + ' 118', 'e5p-hline', 6)) + e5pIn(d + 2, e5pLine('M' + (cx - 30) + ' 150 h7 l4 -14 l6 25 l6 -30 l5 26 l6 -22 l5 24 l5 -9 h15', 'e5p-hline', 3) + many([-1, 1], function(l){ return e5pLine('M' + (cx + l * 51) + ' 96 q' + l * 10 + ' 22 0 44 M' + (cx + l * 61) + ' 86 q' + l * 14 + ' 32 0 64', 'e5p-hline', 4); }));
      else s += e5pIn(d + 1, csvRect(cx - 8, 66, 16, 8, 'e5p-deep', 2) + '<rect x="' + (cx - 21) + '" y="75" width="42" height="84" rx="7" class="e5p-line" style="stroke-width:4"/>' + csvRect(cx - 15, 139, 30, 14, 'e5p-amber', 3));
      return s;
    });
  };

  /* ARDS: open air sacs over a tight vessel, soggy ones over a leaky vessel */
  CSV_DRAW['e5-ards'] = function(f){
    return e5pTwo(f, 192, [0, 1], function(x, i, d){
      var cx = x + 86, s = '', S = [[-46, 104], [0, 118], [46, 104]];
      s += e5pLine('M' + cx + ' 34 V92 M' + cx + ' 56 L' + (cx - 44) + ' 84 M' + cx + ' 56 L' + (cx + 44) + ' 84', 'e5p-line', 13) + e5pLine('M' + cx + ' 32 V92 M' + cx + ' 56 L' + (cx - 44) + ' 84 M' + cx + ' 56 L' + (cx + 44) + ' 84', 'e5p-wline', 7);
      s += many(S, function(q, n){
        if (!i) return e5pDot(cx + q[0], q[1], 27, 'e5p-cell');
        return at(cx + q[0], q[1], e5pShape('M-3 -21 C6 -26 8 -14 17 -13 C25 -9 15 -1 20 7 C21 17 9 13 4 20 C-4 26 -8 15 -16 16 C-25 12 -16 3 -21 -4 C-23 -14 -12 -12 -3 -21 Z', 'e5p-gold') + e5pLine('M-3 -21 C6 -26 8 -14 17 -13 C25 -9 15 -1 20 7 C21 17 9 13 4 20 C-4 26 -8 15 -16 16 C-25 12 -16 3 -21 -4 C-23 -14 -12 -12 -3 -21 Z'), ' rotate(' + [10, 80, 160][n] + ') scale(' + (n == 1 ? 1.2 : 1.05) + ')');
      });
      if (!i) s += many(S, function(q){ return e5pLab(cx + q[0], q[1] + 5, f.air, {c:'csv-th'}); });
      else s += e5pLab(cx, 123, f.fluid, {c:'e5p-onpus'});
      s += csvRect(x + 3, 174, 166, 34, 'e5p-teal', 0) + e5pLab(x + 14, 196, f.blood, {a:'start', c:'csv-tw'}) + '<path d="M' + (x + 151) + ' 184 l7 7 l-7 7" class="e5p-flow"/>';
      s += e5pLine('M' + (x + 6) + ' 208 H' + (x + 166) + (i ? ' M' + (x + 6) + ' 174 H' + (x + 28) + ' M' + (x + 52) + ' 174 H' + (x + 74) + ' M' + (x + 98) + ' 174 H' + (x + 120) + ' M' + (x + 144) + ' 174 H' + (x + 166) : ' M' + (x + 6) + ' 174 H' + (x + 166)), 'e5p-line', 5);
      if (i) s += e5pIn(d + 2, many([40, 86, 132], function(q, n){ return e5pArrow(x + q, 186, x + q, n == 1 ? 151 : 134, 'csv-hotfill', 7) + (n == 1 ? '' : drop(x + q + (n ? 17 : -17), 158, 'e5p-gold', .95)); }));
      return s;
    });
  };
  /* Pneumothorax: the chest from the front; the air is on the viewer's right */
  CSV_DRAW['e5-pneumothorax'] = function(f){
    return e5pTwo(f, 196, [1, 1], function(x, i, d){
      var cx = x + 86, L = 'M-12 -58 C-34 -72 -60 -30 -64 18 C-66 48 -58 60 -44 54 C-28 46 -14 48 -11 40 Z', s = '';
      function side(k, c){ return at(cx, 134, e5pShape(L, c), ' scale(' + k + ' 1)'); }
      s += e5pShape('M' + (cx - 20) + ' 52 C' + (cx - 60) + ' 56 ' + (cx - 78) + ' 100 ' + (cx - 78) + ' 160 V206 Q' + cx + ' 182 ' + (cx + 78) + ' 206 V160 C' + (cx + 78) + ' 100 ' + (cx + 60) + ' 56 ' + (cx + 20) + ' 52 Z', 'e5p-white') + e5pLine('M' + (cx - 20) + ' 52 C' + (cx - 60) + ' 56 ' + (cx - 78) + ' 100 ' + (cx - 78) + ' 160 V204 M' + (cx + 20) + ' 52 C' + (cx + 60) + ' 56 ' + (cx + 78) + ' 100 ' + (cx + 78) + ' 160 V204');
      /* good lung, the air side, the lung inside it */
      s += i ? at(cx - 14, 134, e5pShape(L, 'e5p-teal'), ' scale(.8 1)') : side(1, 'e5p-teal');
      s += e5pIn(d + 1, i ? at(cx - 14, 134, e5pShape(L, 'e5p-gold'), ' scale(-1.36 1.08)') : side(-1, 'e5p-gold'));
      s += i ? at(cx + 6, 134, e5pShape('M0 -24 C10 -26 17 -10 16 6 C15 22 5 26 0 20 Z', 'e5p-teal')) : at(cx + 12, 134, e5pShape('M0 -48 C16 -52 34 -16 37 14 C38 36 30 42 20 38 C10 34 2 38 0 30 Z', 'e5p-teal'));
      s += e5pLine(i ? 'M' + cx + ' 36 C' + cx + ' 60 ' + (cx - 14) + ' 66 ' + (cx - 14) + ' 92' : 'M' + cx + ' 36 V92', 'e5p-sline e5p-softs', 12) + (i ? e5pLine('M' + (cx - 6) + ' 36 C' + (cx - 6) + ' 58 ' + (cx - 20) + ' 66 ' + (cx - 20) + ' 94 M' + (cx + 6) + ' 36 C' + (cx + 6) + ' 62 ' + (cx - 8) + ' 68 ' + (cx - 8) + ' 94', 'e5p-line', 2.4) : e5pLine('M' + (cx - 6) + ' 36 V94 M' + (cx + 6) + ' 36 V94', 'e5p-line', 2.4));
      s += at(i ? cx - 24 : cx + 5, 158, e5pDot(0, 0, 27, 'e5p-white') + E5P_PART.heart('e5p-deep').replace('<path', '<path transform="scale(.82)"'));
      s += e5pIn(d + 2, i ? e5pLab(cx + 46, 140, f.air, {c:'e5p-onpus', fs:17}) + e5pArrow(cx + 42, 94, cx + 7, 94, 'e5p-stone', 10) + e5pArrow(cx + 42, 176, cx + 7, 176, 'e5p-stone', 10) : e5pPoint(cx + 65, 66, f.air, cx + 63, 72, cx + 55, 116, {c:'csv-tc'}));
      return s;
    });
  };

  /* Autoimmune disease: the same guard, two targets */
  CSV_DRAW['e5-autoimmune'] = function(f){
    return e5pTwo(f, 186, [0, 1], function(x, i, d){
      var s = guard(x + 40, 126, 1.15);
      function tile(y, n, k){ return csvRect(x + 108, y - 26, 56, 52, 'e5p-white', 12) + e5pPart(n, x + 136, y, k); }
      if (!i) {
        s += tile(118, 'bone', .72) + tile(178, 'kidney', .72) + e5pPart('germ', x + 136, 62, .75) + e5pIn(d + 2, e5pArrow(x + 66, 98, x + 107, 73, 'e5p-deep', 9));
        s += e5pIn(d + 3, e5pPart('check', x + 104, 118, .4) + e5pPart('check', x + 104, 178, .4));
      } else s += tile(62, 'bone', .72) + tile(122, 'hand', .7) + tile(182, 'kidney', .72) + e5pIn(d + 2, e5pArrow(x + 66, 92, x + 104, 70, 'csv-hotfill', 9) + e5pArrow(x + 73, 122, x + 105, 122, 'csv-hotfill', 9) + e5pArrow(x + 73, 156, x + 104, 174, 'csv-hotfill', 9));
      return s;
    });
  };

  /* HIV: coaches disappear as the virus copies itself */
  function coach(x, y, k){ return at(x, y, e5pDot(0, -12, 12, 'e5p-teal') + e5pShape('M-22 26 C-22 8 -12 4 0 4 C12 4 22 8 22 26 Z', 'e5p-teal') + e5pShape('M-13 -15 C-13 -29 13 -29 13 -15 L20 -11 H-13 Z', 'e5p-deep') + e5pLine('M-8 5 L0 15 L8 5', 'e5p-wline', 2) + e5pDot(0, 17, 3.6, 'e5p-white'), ' scale(' + k + ')'); }
  CSV_DRAW['e5-hiv-cd4'] = function(f){
    var P = [[28, 64], [84, 64], [28, 116], [84, 116], [28, 168], [84, 168]], out = e5pThree(f.cols, 170, [0, 1, 1], function(x, i, d){
      var on = [[0, 1, 2, 3, 4, 5], [0, 3, 4], [2]][i];
      return many(P, function(q, n){ return on.indexOf(n) > -1 ? coach(x + q[0], q[1], .9) : e5pIn(d + 1, e5pPart('germ', x + q[0] + (n % 2 ? 2 : -2), q[1], .62)); });
    });
    var y = out.h + 14;
    out.s += coach(82, y, .42) + e5pLab(98, y + 5, f.coach, {a:'start', c:'csv-tm'}) + e5pPart('germ', 244, y, .32) + e5pLab(259, y + 5, f.virus, {a:'start', c:'csv-tm'});
    return e5pFoot({h:y + 12, s:out.s}, f.foot, 0);
  };

  /* Hepatitis: a guest at each house */
  CSV_DRAW['e5-hepatitis'] = function(f){
    return e5pThree(f.cols, 186, [1, 1, 1], function(x, i, d){
      var cx = x + 56, s = '';
      /* how it gets in */
      s += i ? (i == 1 ? e5pPart('drop', cx - 24, 60, .72) + e5pPart('baby', cx + 20, 61, .72) : e5pPart('drop', cx - 18, 60, .72) + e5pPart('syringe', cx + 20, 60, .72)) : e5pPart('plate', cx, 60, .8);
      /* the house, with a doorway */
      s += i ? e5pShape('M' + (cx - 48) + ' 124 L' + cx + ' 88 L' + (cx + 48) + ' 124 Z', 'e5p-deep') + csvRect(cx - 40, 122, 80, 58, 'e5p-teal', 0) + csvRect(cx - 28, 130, 56, 44, 'e5p-white', 4) + e5pIn(d + 1, e5pPart('germ', cx, 152, .68))
        : e5pShape('M' + (cx - 53) + ' 124 L' + (cx - 20) + ' 88 L' + (cx + 13) + ' 124 Z', 'e5p-deep') + csvRect(cx - 47, 122, 54, 58, 'e5p-teal', 0) + csvRect(cx - 32, 134, 30, 46, 'e5p-white', 2) + e5pIn(d + 1, e5pArrow(cx - 26, 158, cx + 12, 158, 'e5p-deep', 7) + e5pPart('germ', cx + 34, 158, .68));
      s += e5pLine('M' + (x + 8) + ' 181 H' + (x + 104), 'e5p-line', 3) + e5pLab(cx, 204, i == 2 ? f.no : f.yes, {c:i == 2 ? 'csv-tc' : 'csv-th'});
      return s;
    });
  };

  /* Nephrotic and nephritic: two sieves */
  CSV_DRAW['e5-nephrotic-nephritic'] = function(f){
    var out = e5pTwo(f, 192, [1, 1], function(x, i, d){
      var cx = x + 86, s = '', k;
      function prot(a, b){ return '<rect x="' + (cx + a - 6) + '" y="' + (b - 6) + '" width="12" height="12" rx="3.5" transform="rotate(20 ' + (cx + a) + ' ' + b + ')" class="e5p-gold"/>'; }
      function red(a, b){ return e5pPart('rbc', cx + a, b, .36, {c:'e5p-amber'}); }
      s += e5pShape('M' + (cx - 70) + ' 66 H' + (cx + 70) + ' C' + (cx + 66) + ' 128 ' + (cx - 66) + ' 128 ' + (cx - 70) + ' 66 Z', 'e5p-white');
      /* the mesh: dashes along the bowl; wide gaps on the left, a tear on the right */
      s += '<path d="M' + (cx - 70) + ' 66 C' + (cx - 66) + ' 128 ' + (cx + 66) + ' 128 ' + (cx + 70) + ' 66" class="e5p-line" style="stroke-width:6;stroke-linecap:butt;stroke-dasharray:' + (i ? '6 4' : '9 16') + '"/>';
      if (i) s += e5pShape('M' + (cx - 20) + ' 100 L' + (cx - 12) + ' 124 H' + (cx + 20) + ' L' + (cx + 24) + ' 100 Z', 'e5p-white') + csvRect(cx - 21, 119, 46, 8, 'e5p-hotbg', 0) + e5pLine('M' + (cx - 28) + ' 109 L' + (cx - 17) + ' 121 M' + (cx + 30) + ' 108 L' + (cx + 20) + ' 121', 'e5p-hline', 5);
      s += e5pLine('M' + (cx - 76) + ' 65 H' + (cx + 76), 'e5p-line', 6);
      s += many([[-42, 50], [-18, 46], [8, 51], [34, 46]], function(q){ return i ? red(q[0], q[1] + 32) : prot(q[0], q[1] + 32); });
      s += e5pIn(d + 1, i ? many([[2, 104], [-6, 132], [10, 142], [0, 158]], function(q){ return red(q[0], q[1]); }) : many([[-32, 122], [-10, 130], [13, 124], [36, 132], [-22, 146], [2, 150], [26, 148]], function(q){ return prot(q[0], q[1]); }));
      /* the cup of urine: the second layer keeps the cola color brown in dark mode */
      s += csvRect(cx - 46, 172, 92, 38, i ? 'e5p-amber' : 'e5p-gold', 6) + (i ? csvRect(cx - 46, 172, 92, 38, 'e5p-hotbg', 6).replace('/>', ' style="mix-blend-mode:multiply;opacity:.65"/>') : '') + e5pLine('M' + (cx - 48) + ' 160 V204 Q' + (cx - 48) + ' 212 ' + (cx - 40) + ' 212 H' + (cx + 40) + ' Q' + (cx + 48) + ' 212 ' + (cx + 48) + ' 204 V160');
      if (!i) for (k = 0; k < 7; k++) s += e5pDot(cx - 39 + k * 13, 172 - (k % 2) * 3, 7.5, 'e5p-cell').replace('/>', ' style="stroke-width:1.8"/>');
      return s;
    });
    var y = out.h + 14;
    return {h:y + 14, s:out.s + '<rect x="78" y="' + (y - 6) + '" width="12" height="12" rx="3.5" transform="rotate(20 84 ' + y + ')" class="e5p-gold"/>' + e5pLab(98, y + 5, f.protein, {a:'start', c:'csv-tm'}) + e5pPart('rbc', 196, y, .36, {c:'e5p-amber'}) + e5pLab(211, y + 5, f.cell, {a:'start', c:'csv-tm'})};
  };

  /* Staging: a garden, its path, and the yard over the fence */
  /* a dandelion gone to seed */
  function weed(x, y, k){ return at(x, y, e5pShape('M0 0 C-13 0 -22 -7 -25 -18 L-17 -15 L-15 -20 L-9 -12 L-6 -15 C-2 -10 0 -6 0 0 C0 -6 2 -10 6 -15 L9 -12 L15 -20 L17 -15 L25 -18 C22 -7 13 0 0 0 Z', 'e5p-amber') + e5pLine('M0 -2 V-26', 'e5p-hline', 3) + many([0, 45, 90, 135, 180, 225, 270, 315], function(a){ return '<path d="M0 -4 V-10" transform="translate(0 -29) rotate(' + a + ')" class="e5p-hline" style="stroke-width:2.6"/>'; }) + e5pDot(0, -29, 5, 'e5p-amber'), ' scale(' + k + ')'); }
  function flower(x, y){ return at(x, y, e5pLine('M0 4 V19') + many([0, 72, 144, 216, 288], function(a){ return '<circle cy="-6" r="4.6" transform="rotate(' + a + ')" class="e5p-teal"/>'; }) + e5pDot(0, 0, 3.6, 'e5p-white')); }
  CSV_DRAW['e5-cancer-staging'] = function(f){
    var s = csvRect(16, 18, 206, 150, 'e5p-soft', 10) + e5pLine('M126 152 C134 128 170 142 176 112 C182 82 196 84 222 72', 'e5p-wline', 24) + csvRect(256, 18, 88, 150, 'e5p-soft', 10);
    s += many([228, 239, 250], function(x){ return e5pShape('M' + (x - 4) + ' 170 V30 L' + x + ' 22 L' + (x + 4) + ' 30 V170 Z', 'e5p-deep'); }) + csvRect(222, 54, 34, 6, 'e5p-deep', 2) + csvRect(222, 128, 34, 6, 'e5p-deep', 2);
    s += e5pIn(1, many([[46, 76, .95], [78, 66, 1.2], [108, 80, .95], [50, 116, 1.05], [86, 112, 1.25], [58, 156, 1.05], [92, 154, 1]], function(q){ return weed(q[0], q[1], q[2]); }));
    s += flower(140, 46) + flower(172, 58) + flower(280, 142) + flower(326, 138) + flower(330, 60);
    s += e5pIn(3, weed(146, 146, .62) + weed(176, 116, .62) + weed(200, 88, .62)) + e5pIn(5, weed(300, 112, 1.05));
    s += e5pIn(4, '<path d="M206 62 C224 0 274 -2 294 62" class="e5p-ring" style="stroke-width:2.6"/>' + e5pShape('M287 58 L302 57 L296 72 Z', 'e5p-ink'));
    s += many([[70, f.t, f.tl], [186, f.n, f.nl], [300, f.m, f.ml]], function(q, i){ return e5pLab(q[0], 200, q[1], {fs:24, c:'csv-tc'}) + e5pLab(q[0], 221, q[2], {c:'csv-t'}); });
    return e5pFoot(e5pOne(246, 0, s), f.foot, 0);
  };

  /* Silent cancers: a small box at the door, a big one deep inside */
  CSV_DRAW['e5-silent-cancers'] = function(f){
    return e5pTwo(f, 176, [0, 1], function(x, i, d){
      function crate(a, b, w){ return csvRect(a, b, w, w, 'e5p-amber', 4) + e5pLine('M' + (a + w * .16) + ' ' + (b + w * .16) + ' h' + w * .68 + ' v' + w * .68 + ' h' + -w * .68 + ' Z M' + (a + w * .16) + ' ' + (b + w * .16) + ' l' + w * .68 + ' ' + w * .68, 'e5p-wline', i ? 4 : 2); }
      var s = e5pShape('M' + (x + 10) + ' 82 L' + (x + 86) + ' 44 L' + (x + 162) + ' 82 Z', 'e5p-deep') + csvRect(x + 16, 80, 140, 108, 'e5p-white', 0) + e5pLine('M' + (x + 18) + ' 82 V188 H' + (x + 154) + ' M' + (x + 154) + ' 82 V112', 'e5p-line', 5);
      s += e5pLine('M' + (x + 154) + ' 112 h10', 'e5p-line', 5);
      s += i ? e5pIn(d + 1, crate(x + 26, 114, 70)) + e5pPart('stand', x + 136, 157, .95) : e5pIn(d + 1, crate(x + 128, 163, 22)) + e5pPart('stand', x + 98, 157, .95, {rot:16}) + e5pIn(d + 2, e5pLine('M' + (x + 118) + ' 118 l7 -8 M' + (x + 124) + ' 130 l10 -3 M' + (x + 106) + ' 112 l1 -10', 'e5p-hline', 3.5));
      return s;
    });
  };

  /* Menstrual cycle: thick lining, then the lining leaves */
  CSV_DRAW['e5-menstrual-cycle'] = function(f){
    var OUT = 'M-46 -52 C-24 -66 24 -66 46 -52 C62 -34 28 14 22 34 V66 H-22 V34 C-28 14 -62 -34 -46 -52 Z';
    return e5pTwo(f, 196, [0, 0], function(x, i, d){
      var cx = x + 86, s = e5pLine('M-44 -46 C-66 -64 -76 -44 -70 -26 M44 -46 C66 -64 76 -44 70 -26', 'e5p-line', 7) + e5pDot(-67, -16, 11, 'e5p-deep') + e5pDot(67, -16, 11, 'e5p-deep') + e5pShape(OUT, 'e5p-teal');
      s += i ? e5pShape('M-32 -40 C-16 -48 16 -48 32 -40 C38 -26 14 12 9 32 V66 H-9 V32 C-14 12 -38 -26 -32 -40 Z', 'e5p-white') + e5pLine('M-10 26 C-16 8 -36 -26 -31 -38 C-16 -46 16 -46 31 -38 C36 -26 16 8 10 26', 'e5p-sline e5p-golds', 4) : e5pShape('M-34 -42 C-16 -50 16 -50 34 -42 C41 -26 15 14 9 32 H-9 C-15 14 -41 -26 -34 -42 Z', 'e5p-gold') + e5pShape('M-11 -22 C-5 -25 5 -25 11 -22 C12 -12 5 6 4 30 V66 H-4 V30 C-5 6 -12 -12 -11 -22 Z', 'e5p-white');
      s = at(cx, 104, s);
      if (i) s += e5pIn(d + 2, many([[-9, 88, 0], [8, 98, 40], [-3, 116, 80], [2, 138, 10], [-2, 158, 60]], function(q){ return at(cx + q[0], q[1], e5pShape('M-7 -3 C-3 -8 6 -6 7 0 C7 6 -2 7 -6 4 Z', 'e5p-gold'), ' rotate(' + q[2] + ')'); }) + e5pArrow(cx, 172, cx, 194, 'e5p-deep', 7)) + e5pLab(cx, 214, f.b.lab, {c:'csv-th'});
      else s += e5pPoint(cx + 57, 162, f.a.lab, cx + 50, 146, cx + 19, 92, {c:'csv-th'});
      return s;
    });
  };

  /* Vaginal infections: what grows in the bed */
  CSV_DRAW['e5-vaginal-infections'] = function(f){
    return e5pRows(f.rows, function(x, y, i){
      var s = e5pShape('M' + (x - 34) + ' ' + (y + 28) + ' C' + (x - 30) + ' ' + (y + 12) + ' ' + (x + 30) + ' ' + (y + 12) + ' ' + (x + 34) + ' ' + (y + 28) + ' Z', 'e5p-deep');
      if (!i) return many([-20, 0, 20], function(a){ var t = a ? 4 : 0; return at(x + a, y + 17 + t / 2, e5pLine('M0 0 V-34') + e5pShape('M0 -6 C-14 -6 -15 -18 -14 -20 C-4 -20 0 -14 0 -6 Z M0 -14 C14 -14 15 -26 14 -28 C4 -28 0 -22 0 -14 Z M0 -26 C-8 -32 -6 -42 0 -46 C6 -42 8 -32 0 -26 Z', 'e5p-teal'), ' scale(' + (a ? .78 : 1) + ')'); }) + s;
      if (i == 1) return weed(x - 21, y + 21, .8) + weed(x + 21, y + 21, .8) + weed(x, y + 17, 1.15) + s;
      function shroom(a, b, k){ return at(x + a, y + b, csvRect(-5, -20, 10, 22, 'e5p-white', 3) + '<rect x="-5" y="-20" width="10" height="22" rx="3" class="e5p-hline" style="stroke-width:2"/>' + e5pShape('M-18 -18 C-18 -40 18 -40 18 -18 Z', 'e5p-amber') + e5pDot(-6, -26, 3, 'e5p-white') + e5pDot(6, -24, 2.6, 'e5p-white'), ' scale(' + k + ')'); }
      if (i == 2) return shroom(-19, 20, .75) + shroom(20, 20, .75) + shroom(0, 17, 1.1) + s;
      return s + at(x, y - 3, e5pLine('M-12 -6 L-25 -13 M-14 2 H-28 M-12 9 L-24 17 M12 -6 L25 -13 M14 2 H28 M12 9 L24 17 M-4 -17 L-10 -26 M4 -17 L10 -26', 'e5p-hline', 3) + '<ellipse cy="3" rx="15" ry="17" class="e5p-amber"/>' + e5pDot(0, -15, 8, 'e5p-amber') + e5pLine('M0 -8 V19', 'e5p-wline', 2.4) + e5pDot(-7, 2, 2.6, 'e5p-white') + e5pDot(7, 6, 2.6, 'e5p-white'));
    });
  };
})();
