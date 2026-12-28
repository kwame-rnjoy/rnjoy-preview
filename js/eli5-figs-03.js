/* Explain It pictures, batch 3: the drawings, no words (rules: ELI5-PICTURES-GUIDE.md) */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26000); }, 1000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }
(function(){
  var I = e5pIn, S = e5pShape, D = e5pDot, T = e5pLab, A = e5pArrow, N = e5pLine, R = csvRect, P = e5pPart;
  function at(x, y){ return 'translate(' + x + ' ' + y + ')'; }
  function ring(x, y, r, c, w){ return N('M' + (x - r) + ' ' + y + ' a' + r + ' ' + r + ' 0 1 1 ' + 2 * r + ' 0 a' + r + ' ' + r + ' 0 1 1 ' + -2 * r + ' 0', c, w); }
  function range(n){ var a = []; for (var i = 0; i < n; i++) a.push(i); return a; }

  /* Pacemaker: the same heart and wire; its own beats, or a spike before each beat */
  CSV_DRAW['e5-pacemakers'] = function(f){
    function beat(n){ return n ? 'l4 4 l6 -26 l8 32 l6 -10 ' : 'l3 4 l4 -28 l5 33 l3 -9 '; }
    return e5pFoot(e5pTwo(f, 194, [0, 1], function(x, i, d){
      var s = I(d, P('heart', x + 72, 108, 1.5) + N('M' + (x + 122) + ' 56 C' + (x + 84) + ' 34 ' + (x + 52) + ' 40 ' + (x + 51) + ' 74', 'e5p-line', 3.5) + N('M' + (x + 51) + ' 72 C' + (x + 50) + ' 96 ' + (x + 54) + ' 112 ' + (x + 64) + ' 122', 'e5p-wline', 3.5) + D(x + 64, 122, 4, 'e5p-white'));
      s += I(d, R(x + 116, 42, 44, 34, 'e5p-deep', 12) + D(x + 138, 59, 6, i ? 'e5p-gold' : 'e5p-white'));
      if (i) s += I(d + 2, S('M' + (x + 84) + ' 92 L' + (x + 71) + ' 114 H' + (x + 81) + ' L' + (x + 75) + ' 133 L' + (x + 95) + ' 107 H' + (x + 84) + ' L' + (x + 92) + ' 92 Z', 'e5p-gold'));
      s += R(x + 8, 160, 156, 58, 'e5p-white', 10);
      if (i) s += I(d + 2, [30, 98].map(function(q){ return N('M' + (x + q) + ' 178 V212', 'e5p-hline', 3.5); }).join('') + T(x + 64, 178, f.b.lab, {c:'csv-tc'}));
      return s + I(d + 1, N('M' + (x + 15) + ' 204 ' + (i ? 'h17 ' + beat(1) + 'h44 ' + beat(1) + 'h32' : 'h8 ' + beat(0) + 'h24 ' + beat(0) + 'h24 ' + beat(0) + 'h24 ' + beat(0) + 'h6'), 'e5p-tline', 3));
    }), f.foot);
  };

  /* AKI: one coffee maker, three places it can fail */
  CSV_DRAW['e5-aki-types'] = function(f){
    return e5pThree(f.cols, 186, [1, 1, 1], function(x, i, d){
      var c = x + 56, s = '', cone = 'M' + (c - 36) + ' 100 H' + (c + 36) + ' L' + (c + 14) + ' 142 H' + (c - 14) + ' Z';
      /* tank */
      s += I(d, R(c - 32, 40, 64, 46, 'e5p-white', 6) + R(c - 32, i ? 50 : 77, 64, i ? 36 : 9, 'e5p-teal', 4) + N('M' + (c - 32) + ' 40 V82 Q' + (c - 32) + ' 86 ' + (c - 28) + ' 86 H' + (c + 28) + ' Q' + (c + 32) + ' 86 ' + (c + 32) + ' 82 V40', i ? 'e5p-line' : 'e5p-hline') + N('M' + c + ' 88 V98', i ? 'e5p-tline' : 'e5p-hline', i ? 6 : 2.5));
      /* filter */
      s += I(d + 1, S(cone, i === 2 ? 'e5p-gold' : 'e5p-white') + (i === 0 ? S('M' + (c - 18) + ' 134 H' + (c + 18) + ' L' + (c + 14) + ' 142 H' + (c - 14) + ' Z', 'e5p-gold') : '') + (i === 1 ? S(cone, 'e5p-amber') + S('M' + (c - 6) + ' 98 L' + (c + 8) + ' 112 L' + (c - 5) + ' 122 L' + (c + 7) + ' 144 H' + (c + 14) + ' L' + (c + 16) + ' 126 L' + (c + 5) + ' 122 L' + (c + 18) + ' 111 L' + (c + 6) + ' 98 Z', 'e5p-hotbg') : N(cone, 'e5p-line')));
      /* spout and pot */
      s += I(d + 1, N('M' + (c - 5) + ' 144 V158 M' + (c + 5) + ' 144 V158', 'e5p-line', 2.6) + (i === 2 ? R(c - 11, 144, 22, 13, 'e5p-amber', 5) : N('M' + c + ' 147 V' + (i ? 152 : 160), 'csv-ln e5p-sline e5p-golds', 4)));
      s += I(d, S('M' + (c - 24) + ' 168 H' + (c + 24) + ' L' + (c + 28) + ' 208 H' + (c - 28) + ' Z', 'e5p-white') + (i === 2 ? '' : S('M' + (c - 27) + ' 200 H' + (c + 27) + ' L' + (c + 28) + ' 208 H' + (c - 28) + ' Z', 'e5p-gold')) + N('M' + (c - 24) + ' 168 H' + (c + 24) + ' L' + (c + 28) + ' 208 H' + (c - 28) + ' Z M' + (c + 25) + ' 176 H' + (c + 40) + ' V194 H' + (c + 27), 'e5p-line'));
      return s;
    });
  };

  /* Crohn's and ulcerative colitis: the bowel twice; full-wall patches, or the lining from the rectum up */
  CSV_DRAW['e5-ibd'] = function(f){
    var COLON = 'M34 156 V74 Q34 60 48 60 H124 Q138 60 138 74 V146 C138 172 122 164 108 164 C92 164 90 176 90 206', SM = 'M62 88 H106 a9 9 0 0 1 0 18 H68 a9 9 0 0 0 0 18 H106 a9 9 0 0 1 0 18 H42';
    return e5pTwo(f, 186, [1, 1], function(x, i, d){
      function tube(p, w){ return N(p, 'e5p-line', w + 5) + N(p, 'e5p-sline e5p-softs', w); }
      var s = tube(SM, 9) + tube(COLON, 17);
      if (i) s += [['e5p-ambers', 17], ['e5p-softs', 8]].map(function(q){ return N('M138 72 V146 C138 172 122 164 108 164 C92 164 90 176 90 206', 'e5p-sline ' + q[0], q[1]); }).join('');
      else s += ['M88 88 H98', 'M94 124 H102', 'M56 142 H66'].map(function(p){ return N(p, 'e5p-sline e5p-ambers', 16); }).join('') + ['M34 108 V118', 'M80 60 H92', 'M138 104 V118'].map(function(p){ return N(p, 'e5p-sline e5p-ambers', 24); }).join('');
      return I(d + 1, s, at(x, 0)) + (i ? I(d + 2, T(x + 45, 204, f.b.lab, {c:'csv-tc'})) : '');
    });
  };

  /* Parkinson's: gears in a tank of oil (dopamine), full or nearly empty, and the movement it makes */
  CSV_DRAW['e5-parkinsons'] = function(f){
    function gear(x, y, r, n, off){ return I(0, range(n).map(function(k){ return '<rect x="-5" y="' + -(r + 7) + '" width="10" height="12" rx="2" transform="rotate(' + (off + k * 360 / n) + ')" class="e5p-teal"/>'; }).join('') + D(0, 0, r, 'e5p-teal') + D(0, 0, r * .36, 'e5p-white'), at(x, y)); }
    return e5pTwo(f, 184, [0, 1], function(x, i, d){
      var top = i ? 146 : 60, s = I(d, R(x + 16, 46, 140, 122, 'e5p-white', 12) + R(x + 16, top, 140, 168 - top, 'e5p-gold', 10) + N('M' + (x + 16) + ' 44 V156 Q' + (x + 16) + ' 168 ' + (x + 28) + ' 168 H' + (x + 144) + ' Q' + (x + 156) + ' 168 ' + (x + 156) + ' 156 V44', 'e5p-line', 3.5));
      s += I(d + 1, gear(x + 66, 102, 25, 9, 0) + gear(x + 114, 92, 17, 7, 14)) + T(x + 86, 162, f.oil, {c:'e5p-onpus'});
      if (i) s += I(d + 2, N('M' + (x + 29) + ' 82 q-6 8 0 16 M' + (x + 24) + ' 108 q-0 8 6 14 M' + (x + 142) + ' 76 q7 8 1 17 M' + (x + 137) + ' 104 q3 5 -4 13', 'e5p-hline'));
      return s + I(d + 2, i ? N('M' + (x + 18) + ' 192 l7 -9 l6 17 l8 -18 l6 16 l8 -13 l7 12 l7 -17 l7 19 l8 -16 l6 13 l8 -15 l7 17 l7 -15 l8 14 l7 -14 l7 12 l8 -10 l8 7', 'e5p-hline') : N('M' + (x + 18) + ' 192 c17 -20 28 -20 45 0 s28 20 45 0 s28 -20 45 0', 'e5p-tline', 4));
    });
  };

  /* MS: two nerves like cables, whole coating and chewed coating; the signal below them */
  CSV_DRAW['e5-ms'] = function(f){
    var s = '', y = 0;
    [f.a, f.b].forEach(function(p, i){
      var c = y + 78, d = i * 4;
      s += csvText(180, y + 18, p.t, {fs:17, a:'middle', c:i ? 'csv-tc' : 'csv-th'}) + I(d, R(4, y + 28, 352, 110, i ? 'e5p-hotbg' : 'e5p-bg', 18));
      s += I(d, N([0, 60, 120, 180, 240, 300].map(function(a){ var r = a * Math.PI / 180; return 'M36 ' + c + ' L' + Math.round(36 + 25 * Math.cos(r)) + ' ' + Math.round(c + 25 * Math.sin(r)); }).join(' '), 'e5p-line', 5) + D(36, c, 17, 'e5p-deep') + N('M50 ' + c + ' H330 M330 ' + c + ' l12 -11 M330 ' + c + ' l12 11', 'e5p-line', 5));
      s += I(d + 1, range(5).map(function(k){
        var x = 66 + k * 53;
        if (i && (k === 1 || k === 3)) return '<rect x="' + (x + 1) + '" y="' + (c - 12) + '" width="45" height="24" rx="9" class="e5p-ring"/>' + S('M' + (x + 1) + ' ' + (c + 3) + ' l5 2 l3 -4 l5 5 l4 -2 l3 8 H' + (x + 10) + ' Q' + (x + 1) + ' ' + (c + 12) + ' ' + (x + 1) + ' ' + (c + 3) + ' Z M' + (x + 46) + ' ' + (c - 3) + ' l-5 -2 l-3 4 l-5 -5 l-4 2 l-3 -8 H' + (x + 37) + ' Q' + (x + 46) + ' ' + (c - 12) + ' ' + (x + 46) + ' ' + (c - 3) + ' Z', 'e5p-amber');
        return R(x, c - 13, 47, 26, 'e5p-teal', 10) + N('M' + (x + 8) + ' ' + c + ' H' + (x + 39), 'e5p-wline', 3);
      }).join(''));
      s += I(d + 2, i ? T(195, y + 50, f.gone, {c:'csv-tc'}) + N('M152 ' + (y + 55) + ' L145 ' + (c - 14) + ' M238 ' + (y + 55) + ' L245 ' + (c - 14), 'e5p-lead', 1.6) : T(195, y + 50, f.coat, {c:'csv-th'}) + N('M195 ' + (y + 55) + ' V' + (c - 14), 'e5p-lead', 1.6));
      s += I(d + 3, T(14, y + 125, f.sig, {a:'start'}) + (i ? A(66, y + 120, 132, y + 120, 'e5p-teal', 9) + A(142, y + 120, 184, y + 120, 'e5p-teal', 6) + A(194, y + 120, 218, y + 120, 'e5p-teal', 4) + P('cross', 236, y + 120, .3) : A(66, y + 120, 336, y + 120, 'e5p-teal', 9)));
      s += csvText(180, y + 159, p.cap, {fs:15.5, a:'middle', anim:true, d:d + 3});
      y += 178;
    });
    return {h:y - 8, s:s};
  };

  /* Compartment syndrome: a muscle cut across, same wrapping; swollen muscle flattens the vessel */
  CSV_DRAW['e5-compartment'] = function(f){
    return e5pFoot(e5pTwo(f, 184, [0, 1], function(x, i, d){
      var c = x + 86, y = 106, s = I(d, D(c, y, 65, 'e5p-white'));
      s += I(d + 1, i ? D(c, y, 61, 'e5p-amber') : D(c, y, 50, 'e5p-teal'));
      s += I(d + 1, i ? '<ellipse cx="' + c + '" cy="' + y + '" rx="17" ry="3.5" class="e5p-cell"/>' : D(c, y, 19, 'e5p-cell') + [[-7, -4], [7, -5], [0, 8]].map(function(q){ return D(c + q[0], y + q[1], 5, 'e5p-oxy'); }).join(''));
      s += I(d, ring(c, y, 65, 'e5p-line', 6));
      if (i) s += I(d + 2, A(c, y - 48, c, y - 10, 'e5p-white', 9) + A(c, y + 48, c, y + 10, 'e5p-white', 9) + A(c - 52, y, c - 24, y, 'e5p-white', 9) + A(c + 52, y, c + 24, y, 'e5p-white', 9));
      return s + I(d + 2, N('M' + c + ' 174 V188', 'e5p-lead', 1.6) + T(c, 203, f.wrap, {c:'csv-th'}));
    }), f.foot);
  };

  /* Glasgow Coma Scale: points as blocks, then the line of totals with 8 or less in amber */
  CSV_DRAW['e5-gcs'] = function(f){
    var s = '';
    ['eye', 'bubble', 'hand'].forEach(function(p, i){
      var y = 38 + i * 48;
      s += I(i, P(p, 38, y, .66) + T(66, y + 6, f.rows[i], {fs:16, a:'start'}));
      s += I(i + 1, range(4 + i).map(function(k){ return R(146 + k * 33, y - 15, 30, 30, 'e5p-teal', 6) + T(161 + k * 33, y + 5, f.n[k], {c:'csv-tw'}); }).join(''));
    });
    s += N('M20 170 H340', 'e5p-mline', 1.2) + T(180, 195, f.tot, {fs:16.5, c:'csv-th'});
    s += I(5, range(13).map(function(k){ return R(17 + k * 25.2, 208, 23.6, 32, k < 6 ? 'e5p-amber' : 'e5p-teal', 5) + T(28.8 + k * 25.2, 229, f.n[k + 2], {c:'csv-tw'}); }).join(''));
    return e5pOne(294, 0, s + I(6, N('M18 247 V251 H165 V247', 'e5p-hline', 2) + T(92, 270, f.low, {c:'csv-tc'}) + T(342, 262, f.top, {a:'end', c:'csv-th'})));
  };

  /* Meningitis: brain and cord inside one swollen wrapping, head from the side */
  CSV_DRAW['e5-meningitis'] = function(f){
    var B = 'M84 118 C74 72 110 46 150 46 C196 46 222 76 218 110 C215 134 198 140 183 138 V262 H169 V146 C140 152 94 150 84 118 Z';
    var s = I(0, S('M98 262 V232 C80 238 62 236 59 222 L57 206 C49 202 50 196 53 190 C41 187 35 182 41 172 L53 146 C42 62 98 18 156 20 C224 22 256 78 244 140 C238 170 216 188 214 220 V262 Z', 'e5p-white') + N('M98 262 V232 C80 238 62 236 59 222 L57 206 C49 202 50 196 53 190 C41 187 35 182 41 172 L53 146 C42 62 98 18 156 20 C224 22 256 78 244 140 C238 170 216 188 214 220 V262'));
    s += I(1, '<g>' + N(B, 'e5p-hline', 30) + N(B, 'e5p-sline e5p-golds', 26) + N(B, 'e5p-wline', 7) + S(B, 'e5p-teal') + '</g>');
    s += I(2, [[78, 84], [122, 44], [194, 56], [226, 118], [160, 184], [192, 232]].map(function(q){ return P('germ', q[0], q[1], .27, {c:'e5p-onpus'}); }).join(''));
    s += T(148, 104, f.brain, {fs:17, c:'csv-tw'});
    s += I(3, e5pPoint(270, 52, f.wrap, 266, 62, 219, 73, {a:'start', c:'csv-tc'}) + e5pPoint(270, 152, f.germ, 266, 147, 233, 124, {a:'start', c:'csv-tc'}) + e5pPoint(270, 208, f.cord, 266, 206, 178, 206, {a:'start'}));
    return e5pFoot({h:270, s:I(0, R(4, 4, 352, 258, 'e5p-hotbg', 18)) + s + R(148, 262, 56, 16, 'e5p-white', 0)}, f.foot);
  };

  /* Delirium and dementia: a radio, and clear thinking over time */
  CSV_DRAW['e5-delirium-dementia'] = function(f){
    return e5pTwo(f, 190, [1, 1], function(x, i, d){
      var c = x + 86, s = I(d, N('M' + (c + 24) + ' 60 L' + (c + 42) + ' 38', 'e5p-line') + R(c - 40, 56, 80, 46, i ? 'e5p-muted' : 'e5p-teal', 8) + D(c - 18, 79, 15, 'e5p-white') + D(c - 18, 79, 6, i ? 'e5p-muted' : 'e5p-teal') + N('M' + (c + 6) + ' 69 H' + (c + 32), 'e5p-wline', 4) + D(c + 12, 87, 5, 'e5p-white') + D(c + 27, 87, 5, 'e5p-white'));
      s += I(d + 1, i ? N('M' + (c + 2) + ' 56 l-3 12 l5 9 l-6 11 l4 14', 'e5p-hline', 3) : N('M' + (c + 50) + ' 48 l5 8 l5 -14 l5 14 l5 -9 M' + (c - 50) + ' 68 l-5 8 l-5 -14 l-5 14 l-5 -9', 'e5p-hline'));
      s += T(x + 14, 125, f.y, {a:'start', c:'csv-tm'}) + N('M' + (x + 16) + ' 132 V194 H' + (x + 158), 'e5p-mline', 2.4);
      s += I(d + 2, N(i ? 'M' + (x + 20) + ' 138 L' + (x + 154) + ' 186' : 'M' + (x + 20) + ' 138 H' + (x + 52) + ' L' + (x + 62) + ' 184 C' + (x + 74) + ' 190 ' + (x + 74) + ' 146 ' + (x + 86) + ' 146 S' + (x + 98) + ' 186 ' + (x + 110) + ' 186 S' + (x + 122) + ' 150 ' + (x + 132) + ' 150 S' + (x + 144) + ' 180 ' + (x + 154) + ' 184', 'e5p-hline', 4.5));
      return s + T(c, 212, f[i ? 'b' : 'a'].x);
    });
  };

  /* Osteoporosis: bone in and bone out as arrows; small holes, then big ones */
  CSV_DRAW['e5-osteoporosis'] = function(f){
    return e5pTwo(f, 184, [0, 1], function(x, i, d){
      var c = x + 86, H = i ? [[-16, -46, 8], [10, -50, 9], [-4, -29, 7], [6, -12, 8], [-7, 4, 7], [7, 19, 7], [-5, 32, 7], [-17, 47, 8], [12, 44, 9]] : [[-22, -46, 3], [-12, -53, 3], [-9, -41, 3], [2, -49, 3], [13, -54, 3], [12, -42, 3], [23, -47, 3], [-7, -27, 3], [6, -20, 3], [-7, -10, 3], [6, -3, 3], [-7, 7, 3], [6, 14, 3], [-7, 24, 3], [6, 30, 3], [-22, 47, 3], [-11, 43, 3], [-12, 54, 3], [1, 47, 3], [12, 41, 3], [13, 53, 3], [23, 46, 3]];
      var s = I(d, [[-15, -46], [15, -46], [-15, 46], [15, 46]].map(function(q){ return D(q[0], q[1], 19, 'e5p-teal'); }).join('') + R(-17, -48, 34, 96, 'e5p-teal', 0) + H.map(function(h){ return D(h[0], h[1], h[2], 'e5p-white'); }).join(''), at(c, 120));
      return s + I(d + 1, A(x + 12, 124, x + (i ? 40 : 54), 124, 'e5p-teal', i ? 7 : 12) + T(x + (i ? 26 : 32), i ? 106 : 100, f.in, {c:'csv-th'})) + I(d + 2, A(c + 24, 124, c + (i ? 80 : 66), 124, i ? 'e5p-amber' : 'e5p-teal', i ? 21 : 12) + T(c + (i ? 53 : 45), i ? 90 : 100, f.out, {c:i ? 'csv-tc' : 'csv-th'}));
    });
  };

  /* Arthritis: the same joint three times; cushion whole, worn away, or a swollen lining pushing in */
  CSV_DRAW['e5-ra-oa'] = function(f){
    return e5pFoot(e5pThree(f.cols, 164, [0, 1, 1], function(x, i, d){
      function half(up){
        var s = S('M-12 -70 V-42 C-12 -30 -31 -30 -31 -15 C-31 -5 -20 -4 0 -4 C20 -4 31 -5 31 -15 C31 -30 12 -30 12 -42 V-70 Z', 'e5p-white') + N('M-12 -70 V-42 C-12 -30 -31 -30 -31 -15 C-31 -5 -20 -4 0 -4 C20 -4 31 -5 31 -15 C31 -30 12 -30 12 -42 V-70');
        s += i === 1 ? N('M-26 -7 C-22 -4 -18 -4 -15 -4', 'e5p-sline e5p-teals', 6) + S('M29 -22 L43 -13 L29 -8 Z M-29 -22 L-41 -14 L-29 -11 Z', 'e5p-amber') : N(i ? 'M-13 -4 H-4 M5 -4 H13' : 'M-28 -9 C-24 -4 -14 -4 0 -4 C14 -4 24 -4 28 -9', 'e5p-sline e5p-teals', i ? 6 : 9);
        return I(d, s, 'translate(' + (x + 56) + ' ' + (112 + (up ? -1 : 1) * [8, -2, 8][i]) + ')' + (up ? '' : ' scale(1 -1)'));
      }
      var s = half(1) + half(0);
      if (i === 1) s += I(d + 1, N('M-12 0 l5 -4 l5 7 l6 -7 l5 7 l6 -7 l5 6 l6 -4', 'e5p-hline', 3.5), at(x + 56, 112));
      else s += I(d + 1, i ? S('M-32 -30 C-54 -24 -54 24 -32 30 C-26 20 -30 12 -14 5 C-9 2 -9 -2 -14 -5 C-30 -12 -26 -20 -32 -30 Z M32 -30 C54 -24 54 24 32 30 C26 20 30 12 14 5 C9 2 9 -2 14 -5 C30 -12 26 -20 32 -30 Z', 'e5p-amber') : N('M-32 -29 C-43 -14 -43 14 -32 29 M32 -29 C43 -14 43 14 32 29', 'e5p-tline', 3.5), at(x + 56, 112));
      return s;
    }), f.foot);
  };

  /* Type 1 and type 2: a phone (the cell), its cable (insulin) and sugar left outside */
  CSV_DRAW['e5-type1-type2'] = function(f){
    var out = e5pTwo(f, 192, [1, 1], function(x, i, d){
      var c = x + 86, CORD = 'M' + c + ' 180 V190 Q' + c + ' 206 ' + (c + 18) + ' 206 H' + (c + 80);
      var s = I(d, R(c - 33, 40, 66, 104, 'e5p-teal', 11) + R(c - 26, 50, 52, 78, 'e5p-white', 5) + R(c - 11, 72, 22, 38, 'e5p-white', 4) + R(c - 5, 66, 10, 7, 'e5p-deep', 2) + '<rect x="' + (c - 11) + '" y="72" width="22" height="38" rx="4" class="e5p-line"/>' + R(c - 7, 100, 14, 6, 'e5p-amber', 1) + R(c - 9, 134, 18, 10, 'e5p-hotbg', 2));
      if (i) s += I(d + 1, N(CORD, 'e5p-line', 5) + R(c - 6, 153, 12, 12, 'e5p-deep', 1) + R(c - 12, 163, 24, 20, 'e5p-teal', 5)) + I(d + 2, S('M' + (c - 11) + ' 133 q4 -5 9 -1 q6 -5 12 1 q4 6 0 13 q-6 5 -11 1 q-8 3 -11 -3 Z', 'e5p-amber'));
      else s += I(d + 1, '<path d="' + CORD + '" class="e5p-ring"/><rect x="' + (c - 6) + '" y="152" width="12" height="11" class="e5p-ring"/><rect x="' + (c - 12) + '" y="163" width="24" height="19" rx="5" class="e5p-ring"/>');
      return s + I(d + 2, [[18, 54], [38, 70], [16, 88], [36, 104], [18, 122], [40, 138], [20, 156], [42, 172], [18, 190], [154, 58], [134, 74], [156, 92], [135, 108], [154, 126], [132, 142], [155, 158], [134, 174]].map(function(q){ return D(x + q[0], q[1], 6, 'e5p-gold'); }).join(''));
    });
    var y = out.h + 14;
    return {h:y + 14, s:out.s + D(88, y, 6, 'e5p-gold') + T(102, y + 5, f.dot, {a:'start'})};
  };

  /* Low blood sugar: juice, wait, check, and back to the start if still low */
  CSV_DRAW['e5-hypoglycemia'] = function(f){
    var s = T(180, 34, f.top, {fs:16, c:'csv-th'});
    s += I(1, R(40, 88, 44, 42, 'e5p-white', 0) + S('M38 94 H86 L82 134 H42 Z', 'e5p-gold') + S('M32 54 H92 L88 94 H36 Z', 'e5p-white') + N('M32 54 H92 L83 134 H41 Z M70 90 L79 47 L89 44', 'e5p-line', 3.5));
    s += I(3, D(180, 94, 40, 'e5p-white') + S('M180 94 V58 A36 36 0 0 1 216 94 Z', 'e5p-gold') + ring(180, 94, 40, 'e5p-line', 4) + N('M180 62 V94 H208', 'e5p-line', 4) + D(180, 94, 4, 'e5p-deep') + N('M180 128 V131 M143 94 H146', 'e5p-line', 3));
    s += I(5, P('gauge', 298, 98, 1.35));
    s += A(100, 94, 132, 94, 'e5p-teal', 9) + A(226, 94, 256, 94, 'e5p-teal', 9);
    f.st.forEach(function(t, i){ s += T([62, 180, 298][i], 160, t, {}); });
    s += I(6, N('M298 190 V198 Q298 214 282 214 H78 Q62 214 62 204', 'e5p-hline', 6) + A(62, 208, 62, 186, 'e5p-amber', 6) + R(108, 203, 144, 24, 'e5p-bg', 0) + T(180, 220, f.loop, {c:'csv-tc'}));
    return e5pFoot(e5pOne(232, 0, s), f.foot, 1);
  };

  /* Gallstones: liver, gallbladder, its outlet with a stone, and the duct to the gut */
  CSV_DRAW['e5-gallbladder'] = function(f){
    var DUCT = 'M178 84 C180 110 186 130 188 154 V232 M152 142 C164 138 176 146 187 156', GUT = 'M172 240 H336';
    var s = I(0, N(DUCT, 'e5p-line', 15) + N(GUT, 'e5p-line', 29) + N(DUCT, 'e5p-wline', 9.5) + N(GUT, 'e5p-wline', 23.5) + N('M188 200 V234', 'e5p-wline', 9.5));
    s += I(0, S('M20 92 C16 46 48 22 104 20 C170 18 236 26 262 44 C254 70 206 82 170 94 C128 110 92 138 56 136 C32 134 22 116 20 92 Z', 'e5p-teal') + T(104, 74, f.liver, {fs:17, c:'csv-tw'}));
    s += I(1, S('M147 136 C160 144 152 156 154 172 C156 202 140 222 122 220 C100 218 98 190 112 170 C124 154 130 142 147 136 Z', 'e5p-gold') + N('M147 136 C160 144 152 156 154 172 C156 202 140 222 122 220 C100 218 98 190 112 170 C124 154 130 142 147 136 Z'));
    s += I(2, S('M138 134 L149 130 L160 137 L160 149 L149 156 L138 149 Z', 'e5p-stone'));
    s += I(3, A(82, 188, 104, 188, 'csv-hotfill', 8) + A(178, 188, 155, 188, 'csv-hotfill', 8).replace('178', '177') + e5pPoint(16, 156, f.stone, 104, 151, 134, 145, {a:'start', c:'csv-tc'}) + T(16, 228, f.gb, {a:'start', c:'csv-tc'}));
    s += I(4, csvText(218, 106, f.pain.split('\n'), {fs:15, lh:18}) + e5pPoint(226, 190, f.bile, 222, 185, 193, 185, {a:'start'}) + T(270, 245, f.gut));
    return e5pOne(260, 0, s);
  };

  /* TB: embers behind a screen, or a fire with sparks in the air */
  CSV_DRAW['e5-tb'] = function(f){
    return e5pFoot(e5pTwo(f, 184, [0, 1], function(x, i, d){
      var c = x + 86, OPEN = 'M' + (c - 36) + ' 198 V126 Q' + (c - 36) + ' 100 ' + c + ' 100 Q' + (c + 36) + ' 100 ' + (c + 36) + ' 126 V198 Z';
      var s = I(d, R(c - 54, 76, 108, 122, 'e5p-teal', 4) + R(c - 62, 68, 124, 14, 'e5p-deep', 4) + S(OPEN, 'e5p-white') + R(c - 62, 198, 124, 8, 'e5p-deep', 3));
      s += I(d + 1, i ? P('fire', c, 156, 1.25, {c:'e5p-amber'}) : '') + I(d + 1, R(c - 26, 186, 52, 11, 'e5p-deep', 5) + (i ? '' : [[-18, 182, 6], [-5, 179, 7], [9, 181, 6], [20, 184, 5]].map(function(q){ return D(c + q[0], q[1], q[2], 'e5p-amber'); }).join('')));
      if (!i) s += I(d + 2, N('M' + (c - 22) + ' 106 V197 M' + (c - 8) + ' 102 V197 M' + (c + 8) + ' 102 V197 M' + (c + 22) + ' 106 V197 M' + (c - 35) + ' 120 H' + (c + 35) + ' M' + (c - 35) + ' 138 H' + (c + 35) + ' M' + (c - 35) + ' 156 H' + (c + 35) + ' M' + (c - 35) + ' 174 H' + (c + 35), 'e5p-line', 2) + N(OPEN, 'e5p-line', 5));
      else s += I(d + 2, A(c - 20, 62, c - 32, 42, 'e5p-amber', 6) + A(c, 60, c, 38, 'e5p-amber', 6) + A(c + 20, 62, c + 32, 42, 'e5p-amber', 6) + [[-74, 96, 4], [-68, 120, 3], [-76, 142, 4], [-66, 58, 4], [-50, 44, 4], [-78, 72, 3], [50, 46, 3], [66, 56, 4], [77, 80, 4], [68, 104, 3], [75, 128, 4], [67, 150, 3]].map(function(q){ return D(c + q[0], q[1], q[2], 'e5p-amber'); }).join(''));
      return s;
    }), f.foot);
  };

  /* Pulse oximetry: the same reading over a cell full of oxygen and a cell full of carbon monoxide */
  CSV_DRAW['e5-pulse-ox'] = function(f){
    function co(x, y, r){ return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="e5p-stone"/>'; }
    var out = e5pTwo(f, 180, [0, 1], function(x, i, d){
      var c = x + 86, s = I(d, R(x + 10, 62, 120, 28, 'e5p-soft', 14) + N('M' + (x + 12) + ' 62 H' + (x + 80) + ' M' + (x + 12) + ' 90 H' + (x + 80)) + R(x + 56, 42, 104, 26, 'e5p-deep', 9) + R(x + 56, 84, 104, 18, 'e5p-deep', 9) + R(x + 128, 48, 32, 50, 'e5p-deep', 9) + R(x + 74, 48, 72, 32, 'e5p-white', 6) + '<rect x="' + (x + 74) + '" y="48" width="72" height="32" rx="6" class="e5p-line"/>' + T(x + 110, 71, f.num, {fs:20, c:'csv-th'}));
      s += I(d + 1, D(c, 158, 42, 'e5p-kidney'));
      return s + I(d + 2, [[-16, -16], [16, -16], [-16, 16], [16, 16]].map(function(q){ return i ? co(c + q[0], 158 + q[1], 11) : D(c + q[0], 158 + q[1], 10, 'e5p-oxy'); }).join(''));
    });
    var y = out.h + 12;
    return e5pFoot({h:y + 10, s:out.s + D(66, y, 7, 'e5p-oxy') + T(80, y + 5, f.o, {a:'start', c:'csv-tm'}) + co(166, y, 8) + T(180, y + 5, f.co, {a:'start', c:'csv-tm'})}, f.foot);
  };

  /* UTI and BPH: a tank and its pipe; germs climb it, or the prostate squeezes it */
  CSV_DRAW['e5-uti-bph'] = function(f){
    return e5pTwo(f, 194, [1, 1], function(x, i, d){
      var c = x + 86, BL = i ? 'M-9 88 C-26 84 -58 66 -58 38 C-58 4 -34 2 0 2 C34 2 58 4 58 38 C58 66 26 84 9 88 Z' : 'M-11 88 C-22 80 -48 66 -48 42 C-48 18 -28 14 0 14 C28 14 48 18 48 42 C48 66 22 80 11 88 Z', s = '';
      s += I(d, S(BL, i ? 'e5p-gold' : 'e5p-white') + (i ? '' : S('M-11 88 C-22 80 -48 66 -48 42 V40 H48 V42 C48 66 22 80 11 88 Z', 'e5p-gold')) + N(BL), at(c, 36));
      s += T(c, 92, f.bl, {c:'e5p-onpus'});
      if (i) s += I(d + 1, R(c - 9, 122, 18, 94, 'e5p-white', 0) + N('M' + (c - 9) + ' 124 V216 M' + (c + 9) + ' 124 V216') + S('M0 0 C-10 -5 -44 -6 -44 20 C-44 46 -10 45 0 40 C10 45 44 46 44 20 C44 -6 10 -5 0 0 Z', 'e5p-amber').replace('<path', '<path transform="' + at(c, 130) + '"') + N('M' + (c - 9) + ' 126 C' + (c - 9) + ' 136 ' + (c - 1.5) + ' 140 ' + (c - 1.5) + ' 150 S' + (c - 9) + ' 164 ' + (c - 9) + ' 176 M' + (c + 9) + ' 126 C' + (c + 9) + ' 136 ' + (c + 1.5) + ' 140 ' + (c + 1.5) + ' 150 S' + (c + 9) + ' 164 ' + (c + 9) + ' 176', 'e5p-wline', 2.4) + P('drop', c, 204, .2, {c:'e5p-gold'})) + T(c + 22, 194, f.b.lab, {a:'start', c:'csv-tc'}) + N('M' + (c + 40) + ' 180 L' + (c + 32) + ' 170', 'e5p-lead', 1.6);
      else s += I(d + 1, R(c - 11, 121, 22, 58, 'e5p-white', 0) + N('M' + (c - 11) + ' 124 V180 M' + (c + 11) + ' 124 V180')) + I(d + 2, P('bacteria', c, 136, .3, {rot:-50}) + P('bacteria', c + 1, 155, .3, {rot:-75}) + P('bacteria', c - 1, 174, .3, {rot:-50}) + P('bacteria', c + 3, 196, .3, {rot:-60}) + P('bacteria', c - 14, 206, .3) + P('bacteria', c + 20, 210, .3) + A(c - 28, 182, c - 28, 132, 'e5p-amber', 8)) + T(c + 22, 162, f.a.lab, {a:'start', c:'csv-tc'});
      return s;
    });
  };

  /* Eyes from the side, front on the left: foggy lens, crushed nerve, peeling retina */
  CSV_DRAW['e5-eye-ear'] = function(f){
    return e5pFoot(e5pThree(f.cols, 128, [1, 1, 1], function(x, i, d){
      var s = N('M37 7 L56 13', 'e5p-line', i === 1 ? 5 : 13) + (i === 1 ? N('M37 7 L56 13', 'e5p-hline', 5) : '') + D(-34, 0, 17, 'e5p-white') + ring(-34, 0, 17, 'e5p-line', 2.6) + D(0, 0, 40, 'e5p-white') + ring(0, 0, 40, 'e5p-line');
      s += N('M-32 -23 L-27 -15 M-32 23 L-27 15', 'e5p-line', 4) + '<ellipse cx="-25" cy="0" rx="8" ry="15" class="' + (i ? 'e5p-cell' : 'e5p-amber') + '"/>';
      s += i === 2 ? N('M-4 34 C12 34 26 24 32 8', 'e5p-tline', 5) + N('M32 6 C26 4 18 8 12 0 C6 -8 12 -16 4 -22 C0 -26 -4 -27 -8 -33', 'e5p-hline', 5) : N('M-4 -34 C22 -32 34 -14 34 0 C34 14 22 32 -4 34', 'e5p-tline', 5);
      if (i === 1) s += A(8, -8, 8, -29, 'e5p-amber', 6) + A(8, 8, 8, 29, 'e5p-amber', 6) + A(12, 1, 32, 4, 'e5p-amber', 6);
      return I(d, s, at(x + 50, 94) + ' scale(.92)');
    }), f.foot, 1);
  };

  /* Labs: a dashboard; the big gauge's needle is past its normal zone */
  CSV_DRAW['e5-lab-values'] = function(f){
    function arc(cx, cy, r, a, b, c, w){ function p(t){ t = t * Math.PI / 180; return (cx - r * Math.cos(t)).toFixed(1) + ' ' + (cy - r * Math.sin(t)).toFixed(1); } return '<path d="M' + p(a) + ' A' + r + ' ' + r + ' 0 0 1 ' + p(b) + '" class="' + c + '" style="stroke-width:' + w + ';stroke-linecap:butt"/>'; }
    function dial(cx, cy, r, w, n){ var t = n * Math.PI / 180, q = r - w * .2; return I(1, S('M' + (cx - r - w / 2 - 5) + ' ' + (cy + 8) + ' V' + cy + ' A' + (r + w / 2 + 5) + ' ' + (r + w / 2 + 5) + ' 0 0 1 ' + (cx + r + w / 2 + 5) + ' ' + cy + ' V' + (cy + 8) + ' Z', 'e5p-white') + arc(cx, cy, r, 0, 56, 'e5p-hline', w) + arc(cx, cy, r, 60, 120, 'e5p-tline', w) + arc(cx, cy, r, 124, 180, 'e5p-hline', w)) + I(3, N('M' + cx + ' ' + cy + ' L' + (cx - q * Math.cos(t)).toFixed(1) + ' ' + (cy - q * Math.sin(t)).toFixed(1), 'e5p-lead', w * .28) + D(cx, cy, w * .4, 'e5p-ink')); }
    var s = dial(180, 150, 70, 20, 150) + dial(48, 150, 24, 10, 84) + dial(312, 150, 24, 10, 96);
    s += T(180, 36, f.norm, {fs:16, c:'csv-th'}) + T(84, 78, f.lo, {c:'csv-tc'}) + T(276, 78, f.hi, {c:'csv-tc'}) + I(4, P('warn', 316, 78, .6));
    return e5pFoot(e5pOne(190, 0, s + T(180, 184, f.k, {fs:17}) + T(48, 180, f.l) + T(312, 180, f.r)), f.foot);
  };

  /* Surgery: takeoff, landing, walking */
  CSV_DRAW['e5-surgery'] = function(f){
    function plane(x, y, r){ return I(1, S('M-34 -3 L-40 -19 H-31 L-21 -7 H20 C32 -7 38 -1 38 2 C38 6 32 8 22 8 H-24 C-30 8 -34 4 -34 -3 Z', 'e5p-teal') + S('M-6 2 H9 L-9 20 H-18 Z', 'e5p-deep') + [-10, 0, 10].map(function(q){ return D(q, -2, 2.2, 'e5p-white'); }).join('') + S('M23 -4 H29 L33 0 H23 Z', 'e5p-white'), at(x, y) + ' rotate(' + r + ')'); }
    var s = N('M12 128 H238', 'e5p-line', 5) + N('M250 128 H348', 'e5p-tline', 5) + '<path d="M106 50 C130 26 158 26 176 44" class="e5p-ring"/>' + P('chart', 34, 98, .72) + plane(86, 76, -24) + plane(196, 72, 18) + N('M22 142 H38 M54 142 H70 M86 142 H102 M118 142 H134 M150 142 H166 M182 142 H198 M214 142 H230', 'e5p-mline', 3);
    /* a person walking */
    s += I(3, D(300, 58, 10, 'e5p-teal') + N('M299 76 L297 98', 'e5p-sline e5p-teals', 14) + N('M298 78 L312 92 L320 88 M297 78 L284 90 L280 100', 'e5p-sline e5p-teals', 6) + N('M298 100 L310 112 L313 123 H319 M296 100 L290 114 L279 122 L283 125', 'e5p-sline e5p-teals', 7) + A(326, 74, 346, 74, 'e5p-deep', 6));
    var low = 0; s = e5pOne(150, 0, s).s;
    f.cols.forEach(function(p, i){ var c = [62, 180, 298][i], l = tfFit(p.cap, 116, 15); s += csvText(c, 178, p.t, {fs:16, a:'middle', c:'csv-th'}) + csvText(c, 199, l, {fs:15, a:'middle', lh:18, anim:true, d:i * 2 + 1}); low = Math.max(low, 199 + l.length * 18); });
    return {h:low - 8, s:s};
  };

  /* Hiatal hernia: the stomach below the diaphragm, then partly above it with acid going up */
  CSV_DRAW['e5-hiatal-hernia'] = function(f){
    return e5pTwo(f, 186, [0, 1], function(x, i, d){
      var c = x + 100, s = '';
      s += I(d, S(i ? 'M-14 32 V56 C-38 60 -42 92 -19 106 C-14 124 -8 150 -16 164 C-22 174 -36 170 -48 172 V190 C-30 190 -20 202 4 202 C40 202 56 180 54 156 C52 134 28 128 15 106 C36 92 30 60 2 56 V32 Z' : 'M-14 32 V122 C-14 140 -6 150 -14 164 C-20 174 -36 170 -48 172 V190 C-30 190 -20 202 4 202 C42 202 60 176 58 148 C56 124 34 114 20 121 C10 125 2 126 2 116 V32 Z', 'e5p-teal') + (i ? S('M-14 56 C-38 60 -42 92 -19 106 H15 C36 92 30 60 2 56 Z', 'e5p-amber') : ''), at(c, 0));
      s += I(d + 1, N(i ? 'M-92 118 Q-60 104 -24 106 M20 106 Q44 104 64 112' : 'M-92 118 Q-60 104 -20 106 M8 106 Q36 102 64 112', 'e5p-line', 7), at(c, 0));
      s += i ? I(d + 2, A(c - 6, 92, c - 6, 38, 'e5p-white', 7) + T(c - 24, 50, f.b.lab, {a:'end', c:'csv-tc'})) : T(x + 8, 96, f.a.lab, {a:'start'});
      return s;
    });
  };

  /* Raynaud's and Buerger's: a pinched hose, and one with thick walls and clots; water comes from the left */
  CSV_DRAW['e5-raynaud-buerger'] = function(f){
    return e5pFoot(e5pTwo(f, 170, [1, 1], function(x, i, d){
      var c = x + 86, s = '', E = 'M' + (x + 2) + ' 134 H' + (c - 40) + ' C' + (c - 18) + ' 134 ' + (c - 16) + ' 166 ' + c + ' 166 S' + (c + 18) + ' 134 ' + (c + 40) + ' 134 H' + (x + 170), F = 'M' + (x + 2) + ' 174 H' + (x + 170);
      if (i) {
        s += I(d, R(x + 2, 132, 168, 44, 'e5p-white', 0) + R(x + 2, 132, 62, 44, 'e5p-teal', 0) + S('M' + (x + 2) + ' 132 H' + (x + 170) + ' V139 C' + (x + 150) + ' 139 ' + (x + 140) + ' 147 ' + (c + 20) + ' 147 H' + (c - 24) + ' C' + (x + 40) + ' 147 ' + (x + 30) + ' 139 ' + (x + 2) + ' 139 Z M' + (x + 2) + ' 176 H' + (x + 170) + ' V169 C' + (x + 150) + ' 169 ' + (x + 140) + ' 161 ' + (c + 20) + ' 161 H' + (c - 24) + ' C' + (x + 40) + ' 161 ' + (x + 30) + ' 169 ' + (x + 2) + ' 169 Z', 'e5p-amber'));
        s += I(d + 1, [[-20, 154, 9], [-6, 152, 9], [8, 156, 9], [21, 153, 8]].map(function(q){ return '<circle cx="' + (c + q[0]) + '" cy="' + q[1] + '" r="' + q[2] + '" class="e5p-stone"/>'; }).join('')) + N('M' + (x + 2) + ' 130 H' + (x + 170) + ' M' + (x + 2) + ' 178 H' + (x + 170), 'e5p-line', 4);
        s += I(d + 2, R(c - 42, 90, 24, 13, 'e5p-gold', 3) + R(c - 20, 90, 54, 13, 'e5p-white', 2) + '<rect x="' + (c - 42) + '" y="90" width="78" height="13" rx="3" class="e5p-line" style="stroke-width:2"/>' + R(c + 32, 90, 8, 13, 'e5p-amber', 2) + N('M' + (c + 42) + ' 82 C' + (c + 34) + ' 72 ' + (c + 52) + ' 66 ' + (c + 43) + ' 54 C' + (c + 38) + ' 46 ' + (c + 46) + ' 42 ' + (c + 44) + ' 38', 'e5p-mline', 4));
      } else {
        s += I(d, S(E + ' V174 H' + (x + 2) + ' Z', 'e5p-white') + S('M' + (x + 2) + ' 134 H' + (c - 40) + ' C' + (c - 18) + ' 134 ' + (c - 16) + ' 166 ' + c + ' 166 V174 H' + (x + 2) + ' Z', 'e5p-teal') + N(E + ' ' + F, 'e5p-line', 4));
        s += I(d + 1, S('M-13 -126 H15 V-26 C22 -18 44 -16 46 0 C46 7 42 9 34 9 H-10 C-18 9 -18 2 -16 -8 C-14 -20 -13 -40 -13 -126 Z', 'e5p-amber').replace('<path', '<path transform="' + at(c - 10, 154) + ' scale(.94)"'));
      }
      return s + N('M' + (x + 12) + ' 146 l8 8 l-8 8 M' + (x + 24) + ' 146 l8 8 l-8 8', 'e5p-wline', 3.5);
    }), f.foot);
  };

  /* ALS: a puppet whose strings snap one by one, with the brain above the control bar */
  CSV_DRAW['e5-als'] = function(f){
    var s = I(0, P('brain', 106, 46, 1.15) + R(28, 84, 156, 10, 'e5p-deep', 5));
    s += I(1, N('M106 94 V126 M38 94 V176 M74 94 L78 246', 'e5p-tline', 2.6));
    s += I(2, N('M174 94 C176 108 168 116 174 126 M172 182 C164 172 176 164 168 154 M138 94 C134 108 142 114 137 124 M132 244 C140 230 128 222 137 210', 'e5p-hline', 3));
    s += I(1, D(106, 140, 15, 'e5p-teal') + R(90, 158, 32, 48, 'e5p-teal', 9) + N('M92 166 L62 172 L40 184 M98 206 L90 230 L80 252 H70', 'e5p-sline e5p-teals', 12) + D(38, 184, 8, 'e5p-teal'));
    s += I(2, N('M121 166 L146 176 L170 190 M114 206 L122 230 L130 252 H138', 'e5p-sline e5p-ambers', 5) + D(172, 191, 5.5, 'e5p-amber'));
    s += I(3, e5pPoint(222, 46, f.brain, 218, 46, 144, 46, {a:'start', c:'csv-th'}) + e5pPoint(222, 120, f.nerve, 218, 122, 180, 122, {a:'start', c:'csv-tc'}) + e5pPoint(222, 196, f.muscle, 218, 197, 184, 193, {a:'start', c:'csv-tc'}));
    return e5pFoot(e5pOne(266, 0, s), f.foot);
  };

  /* Contrast dye: the same vessels faint, then highlighted; then the kidneys wash the dye out */
  CSV_DRAW['e5-contrast-dye'] = function(f){
    var V = 'M0 58 V18 C0 4 -22 2 -24 -22 V-46 M0 18 C0 0 20 -4 22 -26 V-46 M-23 -14 C-34 -20 -36 -28 -36 -40 M-13 4 C-6 -8 -6 -20 -7 -42 M17 -8 C8 -18 9 -28 8 -42 M21 -16 C32 -20 36 -28 36 -38 M0 34 C-12 28 -26 28 -34 14 M0 40 C14 34 26 32 34 18';
    return e5pFoot(e5pThree(f.cols, 148, [0, 0, 0], function(x, i, d){
      var c = x + 56;
      if (i < 2) return I(d, R(c - 46, 40, 92, 128, 'e5p-white', 8) + '<rect x="' + (c - 46) + '" y="40" width="92" height="128" rx="8" class="e5p-line"/>') + I(d + 1, i ? N(V, 'e5p-line', 9) + N(V, 'e5p-sline e5p-golds', 6) : N(V, 'e5p-sline e5p-softs', 3), at(c, 104)) + (i ? I(d + 2, S('M-6 0 L6 0 L4 -10 H-4 Z', 'e5p-gold') + R(-8, -20, 16, 11, 'e5p-deep', 2) + R(-10, -56, 20, 38, 'e5p-teal', 4), at(c + 10, 160) + ' rotate(40)') : '');
      return I(d, P('kidney', c - 26, 82, 1.05) + P('kidney', c + 26, 82, 1.05, {flip:true})) + I(d + 1, N('M' + (c - 14) + ' 86 C' + (c - 4) + ' 92 ' + (c - 6) + ' 116 ' + (c - 5) + ' 128 M' + (c + 14) + ' 86 C' + (c + 4) + ' 92 ' + (c + 6) + ' 116 ' + (c + 5) + ' 128', 'e5p-sline e5p-golds', 5) + P('drop', c, 146, .34, {c:'e5p-gold'}) + P('drop', c - 14, 160, .26, {c:'e5p-gold'}) + P('drop', c + 14, 160, .26, {c:'e5p-gold'}));
    }), f.foot);
  };

  /* Anaphylaxis: a vessel and an airway, before and after epinephrine */
  CSV_DRAW['e5-anaphylaxis'] = function(f){
    return e5pFoot(e5pTwo(f, 206, [1, 0], function(x, i, d){
      var c = x + 86, h = i ? 22 : 46, y = 86, s = T(c, 50, f.v, {}) + T(c, 144, f.w, {});
      s += I(d, R(x + 2, y - h / 2, 168, h, 'e5p-kidney', 0) + (i ? R(x + 2, y - 15, 168, 7, 'e5p-deep', 0) + R(x + 2, y + 8, 168, 7, 'e5p-deep', 0) : '<path d="M' + (x + 2) + ' ' + (y - h / 2) + ' H' + (x + 170) + ' M' + (x + 2) + ' ' + (y + h / 2) + ' H' + (x + 170) + '" class="e5p-hline" style="stroke-width:4;stroke-dasharray:24 12;stroke-linecap:butt"/>') + N('M' + (c - 6) + ' ' + (y - 7) + ' l8 7 l-8 7', 'e5p-wline', 3));
      if (!i) s += I(d + 1, [30, 66, 102, 138].map(function(q){ return P('drop', x + q, 120, .28, {c:'e5p-amber'}); }).join(''));
      s += I(d + 2, D(c, 190, 37, i ? 'e5p-teal' : 'e5p-amber') + (i ? D(c, 190, 26, 'e5p-white') : S('M-9 -4 C-4 -9 4 -8 9 -3 C12 3 5 9 -2 8 C-10 8 -13 2 -9 -4 Z', 'e5p-white').replace('<path', '<path transform="' + at(c, 190) + '"')));
      if (i) s += I(d + 3, [0, 90, 180, 270].map(function(a){ return '<g transform="' + at(c, 190) + ' rotate(' + a + ')">' + A(5, 0, 23, 0, 'e5p-teal', 6) + '</g>'; }).join(''));
      else s += I(d + 3, [0, 90, 180, 270].map(function(a){ return '<g transform="' + at(c, 190) + ' rotate(' + a + ')">' + A(33, 0, 15, 0, 'e5p-white', 5) + '</g>'; }).join(''));
      return s;
    }), f.foot);
  };

  /* Autonomic dysreflexia: a house; brain upstairs, alarm in the basement, the line between them cut */
  CSV_DRAW['e5-autonomic-dysreflexia'] = function(f){
    var s = I(0, S('M106 14 L204 74 H8 Z', 'e5p-deep') + R(20, 74, 172, 190, 'e5p-white', 0) + N('M20 76 V264 H192 V76', 'e5p-line', 5) + R(18, 160, 176, 10, 'e5p-deep', 0));
    s += I(1, P('brain', 84, 116, 1.05) + N('M118 122 H156 V146', 'e5p-tline', 5) + N('M156 186 V212 H124', 'e5p-tline', 5) + R(148, 156, 16, 18, 'e5p-white', 0));
    s += I(2, N('M156 146 l-5 6 M156 146 l5 7 M156 186 l-5 -6 M156 186 l5 -7', 'e5p-hline', 4));
    s += I(2, P('bladder', 92, 216, 1.15, {c:'e5p-gold'}) + P('bell', 44, 200, .62, {c:'e5p-amber'}) + N('M28 184 q-4 7 -2 14 M60 184 q4 7 2 14', 'e5p-hline', 3));
    s += I(3, e5pPoint(210, 106, f.brain, 206, 108, 120, 108, {a:'start', c:'csv-th'}) + e5pPoint(210, 162, f.cut, 206, 164, 168, 165, {a:'start'}) + T(210, 232, f.low, {a:'start', c:'csv-tc'}) + N('M206 234 H112', 'e5p-lead', 1.6));
    return e5pFoot(e5pOne(270, 0, s), f.foot);
  };

  /* CKD: labeled trash bags pile up; the factory's two lines are broken */
  CSV_DRAW['e5-ckd'] = function(f){
    return e5pTwo(f, 186, [1, 1], function(x, i, d){
      var c = x + 86, s = '';
      if (!i) return [[86, 62], [44, 118], [128, 118], [44, 174], [128, 174]].map(function(q, k){
        return I(5 - k, S('M-6 -14 L-13 -28 L-4 -24 L0 -29 L4 -24 L13 -28 L6 -14 Z M-6 -16 H6 C22 -15 41 -8 41 12 C41 25 32 26 0 26 C-32 26 -41 25 -41 12 C-41 -8 -22 -15 -6 -16 Z', 'e5p-amber') + N('M-7 -16 H7', 'e5p-deep e5p-line', 3.5) + T(0, 12, f.bags[k], {c:'csv-tw'}), at(x + q[0], q[1] + 8));
      }).join('');
      s += I(d, R(c - 48, 48, 14, 50, 'e5p-muted', 2) + R(c - 28, 58, 14, 40, 'e5p-muted', 2) + S('M' + (c - 56) + ' 134 V92 L' + (c - 20) + ' 76 V92 L' + (c + 18) + ' 76 V92 L' + (c + 56) + ' 76 V134 Z', 'e5p-muted') + [-44, -18, 26].map(function(q){ return R(c + q, 102, 18, 13, 'e5p-white', 2); }).join('') + P('cross', c + 44, 62, .55));
      s += I(d + 1, '<path d="M' + (c - 38) + ' 140 V166 M' + (c + 38) + ' 140 V166" class="e5p-ring"/>');
      return s + I(d + 2, P('rbc', c - 38, 190, .72, {c:'e5p-amber'}) + P('bone', c + 38, 190, .78, {c:'e5p-amber'}));
    });
  };
})();
