/* Explain It pictures, batch 2: the drawings, no words (rules: ELI5-PICTURES-GUIDE.md) */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26000); }, 1000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }
(function(){
  var A = e5pArrow, L = e5pLine, S = e5pShape, D = e5pDot, T = e5pLab, I = e5pIn, R = csvRect, P = e5pPart;
  function at(x, y, k){ return 'translate(' + x + ' ' + y + ')' + (k ? ' scale(' + k + ')' : ''); }
  function G(tf, s){ return '<g transform="' + tf + '">' + s + '</g>'; }
  function salt(x, y){ return '<rect x="' + (x - 5) + '" y="' + (y - 5) + '" width="10" height="10" rx="2" transform="rotate(45 ' + x + ' ' + y + ')" class="e5p-salt"/>'; }
  /* a bold label with a plain line under it */
  function two(x, y, p, o){ o = o || {}; return T(x, y, p.t, {fs:o.fs || 16, a:o.a || 'start', c:o.c || 'csv-th'}) + T(x, y + 19, p.cap, {a:o.a || 'start', c:'csv-t'}); }
  /* a number in a circle */
  function num(x, y, n){ return D(x, y, 13, 'e5p-white') + D(x, y, 11, 'e5p-deep') + T(x, y + 5.5, n, {c:'csv-tw'}); }
  /* a heart cut open: two top chambers, two bottom chambers. About 200 x 182 around 0,0 */
  function heart4(){
    var half = S('M-10 -14 H-74 C-88 -50 -60 -74 -38 -70 C-16 -66 -10 -50 -10 -38 Z', 'e5p-white') + S('M-10 4 H-72 C-62 34 -36 58 -10 74 Z', 'e5p-white') + R(-52, -16, 24, 22, 'e5p-white', 0);
    return S('M0 95 C-65 53 -99 15 -99 -27 C-99 -65 -72 -87 -44 -87 C-23 -87 -8 -76 0 -59 C8 -76 23 -87 44 -87 C72 -87 99 -65 99 -27 C99 15 65 53 0 95 Z', 'e5p-teal') + half + G('scale(-1 1)', half);
  }

  /* Preload and afterload: a full balloon, then the squeeze through a narrow nozzle */
  CSV_DRAW['e5-preload-afterload'] = function(f){
    return e5pTwo(f, 186, [0, 0], function(x, i, d){
      var cx = x + 86, s = '';
      if (!i) return I(d + 1, S('M-8 66 V54 C-14 42 -58 32 -58 -10 C-58 -42 -32 -58 0 -58 C32 -58 58 -42 58 -10 C58 32 14 42 8 54 V66 Z', 'e5p-teal') + R(-13, 64, 26, 9, 'e5p-deep', 3), at(cx, 108)) +
        I(d + 2, [[-28, -14, -52, -14], [28, -14, 52, -14], [0, -28, 0, -51], [-18, 12, -35, 26], [18, 12, 35, 26]].map(function(q){ return A(q[0], q[1], q[2], q[3], 'e5p-white', 7); }).join('') + T(0, -5, f.a.lab, {c:'csv-tw'}), at(cx, 108));
      s += I(d + 1, S('M-3 66 C-3 50 -40 34 -40 -6 C-40 -40 -24 -58 0 -58 C24 -58 40 -40 40 -6 C40 34 3 50 3 66 Z', 'e5p-teal'), at(cx, 96));
      s += I(d + 1, R(cx - 17, 150, 12, 14, 'e5p-amber', 3) + R(cx + 5, 150, 12, 14, 'e5p-amber', 3) + T(cx, 206, f.b.lab, {c:'csv-tc'}));
      s += I(d + 2, L('M' + cx + ' 164 V178', 'e5p-tline', 4) + L('M' + (cx - 8) + ' 174 L' + (cx - 14) + ' 184 M' + (cx + 8) + ' 174 L' + (cx + 14) + ' 184', 'e5p-tline', 3));
      return s + I(d + 2, A(x + 8, 84, x + 42, 84, 'e5p-deep', 14) + A(x + 164, 84, x + 130, 84, 'e5p-deep', 14));
    });
  };

  /* Cardiac output: a cup pours into a bucket */
  CSV_DRAW['e5-cardiac-output'] = function(f){
    var s = I(1, L('M99 76 C94 82 93 94 93 112 V200', 'e5p-sline e5p-teals', 10));
    s += I(1, G(at(146, 80), S('M-46 -8 L10 46 L44 18 L26 -8 Z', 'e5p-teal') + L('M0 -47 L44 18 L10 46 L-46 -8', 'e5p-line', 3.5)));
    s += I(0, S('M42 166 H144 L132 260 H54 Z', 'e5p-white')) + I(3, S('M45.5 194 H140.5 L132 260 H54 Z', 'e5p-teal')) + I(0, L('M42 166 H144 L132 260 H54 Z', 'e5p-line', 3.5) + L('M42 166 C44 128 60 116 72 112 M144 166 C142 136 130 122 118 114', 'e5p-line', 2.6));
    s += I(2, L('M66 58 A44 44 0 0 1 98 20', 'e5p-line', 4) + G('translate(98 20) rotate(-12)', S('M0 -8 L13 0 L0 8 Z', 'e5p-deep')));
    s += I(2, two(218, 44, f.a)) + I(3, T(204, 90, f.x, {fs:20, a:'middle'}) + two(218, 90, f.b)) + I(4, T(204, 194, f.e, {fs:20, a:'middle'}) + two(218, 194, f.c) + L('M148 189 H194', 'e5p-lead', 1.6));
    return e5pOne(270, 0, s);
  };

  /* Conduction: spark plug, checkpoint, wiring */
  CSV_DRAW['e5-conduction'] = function(f){
    var s = I(0, heart4()) + I(2, A(-46, -48, -16, -22, 'e5p-deep', 5) + L('M-46 -58 C-20 -70 20 -76 40 -58', 'e5p-sline e5p-golds', 4) + A(38, -60, 56, -40, 'e5p-gold', 5));
    var w = 'M0 -6 V84 M0 82 C-40 63 -74 36 -82 2 M0 82 C40 63 74 36 82 2'; s += I(4, L(w, 'e5p-wline', 7.5) + L(w, 'e5p-sline e5p-golds', 4.5));
    s = G(at(108, 140), s + I(1, num(-58, -50, f.n[0])) + I(3, num(0, -12, f.n[1])) + I(4, num(0, 66, f.n[2])));
    [f.a, f.b, f.c].forEach(function(p, i){ var y = 52 + i * 78; s += I(i * 2 + 1, num(224, y - 5, f.n[i]) + T(242, y, p.t, {fs:16, a:'start', c:'csv-th'}) + T(212, y + 21, p.cap, {a:'start', c:'csv-t'})); });
    return e5pOne(262, 0, s);
  };

  /* DKA and HHS: the same three tubes, different levels */
  CSV_DRAW['e5-dka-hhs'] = function(f){
    var lv = [[.68, .8, .5], [.96, .1, .2]], nm = [.24, .05, .82], cl = ['e5p-gold', 'e5p-amber', 'e5p-teal'];
    var o = e5pTwo(f, 170, [1, 1], function(x, i, d){
      return [0, 1, 2].map(function(k){
        var tx = x + 32 + k * 54, h = 116 * lv[i][k], n = 166 - 116 * nm[k];
        return I(d + k, R(tx - 17, 46, 34, 124, 'e5p-white', 8) + R(tx - 13, 166 - h, 26, h, cl[k], Math.min(5, h / 2)) + '<rect x="' + (tx - 17) + '" y="46" width="34" height="124" rx="8" class="e5p-line" style="stroke-width:2.6"/>' + L('M' + (tx - 22) + ' ' + n + ' H' + (tx + 22), 'e5p-ring') + T(tx, 190, f.n[k]));
      }).join('');
    });
    var y = o.h + 14;
    return {h:y + 14, s:o.s + L('M112 ' + y + ' H140', 'e5p-ring') + T(148, y + 5, f.dot, {a:'start', c:'csv-tm'})};
  };

  /* Thyroid: gas pedal to the floor, or a foot off the pedal */
  CSV_DRAW['e5-thyroid'] = function(f){
    return e5pTwo(f, 184, [1, 1], function(x, i, d){
      var cx = x + 86, s = '', r = i ? -150 : -28, a = r * Math.PI / 180;
      s += I(d, S('M-46 0 A46 46 0 0 1 46 0 Z', 'e5p-white') + L('M-46 0 A46 46 0 0 1 46 0 Z') + L('M-36 -9 L-30 -7 M-26 -26 L-22 -22 M0 -37 V-31 M26 -26 L22 -22 M36 -9 L30 -7', 'e5p-mline', 2.6), at(cx, 88));
      s += I(d + 2, L('M' + cx + ' 86 L' + (cx + 33 * Math.cos(a)).toFixed(1) + ' ' + (86 + 33 * Math.sin(a)).toFixed(1), 'e5p-hline', 5) + D(cx, 86, 6, 'e5p-amber'));
      s += I(d, L('M' + (x + 16) + ' 200 H' + (x + 156), 'e5p-line', 4));
      var plate = R(0, -9, 92, 9, 'e5p-deep', 4) + L('M20 -9 V-1 M36 -9 V-1 M52 -9 V-1 M68 -9 V-1', 'e5p-wline', 1.6), shoe = S('M8 -62 H34 V-32 C44 -24 62 -24 74 -18 C82 -14 82 -4 80 0 H8 Z', 'e5p-teal') + L('M8 -5 H79', 'e5p-wline', 2.4);
      s += I(d + 1, G('translate(' + (x + 38) + ' 196) rotate(' + (i ? -34 : -3) + ')', plate) + (i ? L('M' + (x + 104) + ' 160 V194', 'e5p-mline', 4) : ''));
      return s + I(d + 1, G('translate(' + (i ? x + 34 : x + 42) + ' ' + (i ? 158 : 185) + ') rotate(' + (i ? -34 : -3) + ') scale(.88)', shoe));
    });
  };

  /* Cortisol: a dead generator, and one that never stops */
  CSV_DRAW['e5-cortisol'] = function(f){
    return e5pFoot(e5pTwo(f, 180, [1, 1], function(x, i, d){
      var g = i ? 'e5p-amber' : 'e5p-muted', s = '';
      s += I(d, L('M' + (x + 122) + ' 158 C' + (x + 160) + ' 158 ' + (x + 160) + ' 122 ' + (x + 126) + ' 122 V104', 'e5p-line', 3));
      s += I(d + 1, P('bulb', x + 126, 78, .95, {c:g}));
      if (i) s += I(d + 2, L('M' + (x + 98) + ' 62 L' + (x + 89) + ' 56 M' + (x + 95) + ' 80 H' + (x + 84) + ' M' + (x + 126) + ' 42 V36 M' + (x + 152) + ' 56 L' + (x + 158) + ' 50 M' + (x + 156) + ' 74 H' + (x + 166), 'e5p-hline', 4));
      s += I(d, L('M' + (x + 22) + ' 134 H' + (x + 116) + ' V194 H' + (x + 22) + ' Z', 'e5p-line', 5) + R(x + 36, 118, 54, 16, i ? 'e5p-teal' : 'e5p-muted', 5) + R(x + 54, 111, 16, 7, 'e5p-deep', 2) + R(x + 30, 144, 48, 42, i ? 'e5p-teal' : 'e5p-muted', 5) + L('M' + (x + 40) + ' 155 H' + (x + 68) + ' M' + (x + 40) + ' 165 H' + (x + 68) + ' M' + (x + 40) + ' 175 H' + (x + 68), 'e5p-wline', 3) + R(x + 84, 148, 24, 26, 'e5p-deep', 4) + D(x + 92, 161, 2.6, 'e5p-white') + D(x + 100, 161, 2.6, 'e5p-white') + D(x + 36, 198, 7, 'e5p-deep') + D(x + 102, 198, 7, 'e5p-deep'));
      if (i) s += I(d + 2, D(x + 28, 104, 8, 'e5p-muted') + D(x + 40, 88, 11, 'e5p-muted') + D(x + 34, 64, 14, 'e5p-muted') + L('M' + (x + 12) + ' 148 q-5 6 0 12 q5 6 0 12', 'e5p-hline', 3) + L('M' + (x + 126) + ' 174 q-5 5 0 10 q5 5 0 10', 'e5p-hline', 3));
      return s;
    }), f.foot, 1);
  };

  /* ADH: the tap nearly closed, or wide open; the same six sodium in more or less water */
  CSV_DRAW['e5-adh'] = function(f){
    var o = e5pTwo(f, 186, [1, 1], function(x, i, d){
      var cx = x + 86, top = i ? 108 : 54, s = '';
      s += I(d, R(x + 22, 42, 128, 92, 'e5p-white', 10)) + I(d + 1, S('M' + (x + 22) + ' ' + top + ' H' + (x + 150) + ' V124 Q' + (x + 150) + ' 134 ' + (x + 140) + ' 134 H' + (x + 32) + ' Q' + (x + 22) + ' 134 ' + (x + 22) + ' 124 Z', 'e5p-teal'));
      s += I(d, L('M' + (x + 22) + ' 42 V124 Q' + (x + 22) + ' 134 ' + (x + 32) + ' 134 H' + (x + 140) + ' Q' + (x + 150) + ' 134 ' + (x + 150) + ' 124 V42', 'e5p-line', 3.5));
      s += I(d + 1, (i ? [[36, 121], [56, 121], [76, 121], [96, 121], [116, 121], [136, 121]] : [[42, 74], [86, 70], [130, 76], [40, 114], [86, 108], [132, 116]]).map(function(q){ return D(x + q[0], q[1], 9, 'e5p-white') + salt(x + q[0], q[1]); }).join(''));
      s += I(d + 2, i ? S('M' + (cx - 11) + ' 172 H' + (cx + 11) + ' L' + (cx + 17) + ' 208 H' + (cx - 17) + ' Z', 'e5p-soft') + L('M' + (cx - 11) + ' 175 L' + (cx - 17) + ' 208 M' + (cx + 11) + ' 175 L' + (cx + 17) + ' 208 M' + cx + ' 188 V204', 'e5p-tline', 2.4) : S('M' + cx + ' 176 C' + (cx + 5) + ' 184 ' + (cx + 7) + ' 187 ' + (cx + 7) + ' 191 A7 7 0 0 1 ' + (cx - 7) + ' 191 C' + (cx - 7) + ' 187 ' + (cx - 5) + ' 184 ' + cx + ' 176 Z', 'e5p-amber'));
      return s + I(d + 1, R(cx - 11, 134, 22, 40, 'e5p-deep', 3) + D(cx, 153, 9, 'e5p-white') + (i ? R(cx - 4, 140, 8, 46, 'e5p-amber', 4) : R(cx - 8, 149, 48, 8, 'e5p-amber', 4)));
    }), y = o.h + 14;
    return {h:y + 14, s:o.s + salt(148, y) + T(162, y + 5, f.dot, {a:'start', c:'csv-tm'})};
  };

  /* The liver: a cleaning crew and a factory in one organ, and what fails with scarring */
  CSV_DRAW['e5-liver-ammonia'] = function(f){
    var s = I(0, S('M18 96 C16 40 60 20 120 20 C190 18 250 30 312 36 C344 40 354 62 344 92 C330 132 286 152 236 158 C206 162 188 178 148 188 C96 202 24 196 18 96 Z', 'e5p-teal') + L('M178 24 V170', 'e5p-wline', 4));
    s += I(1, G('translate(96 62) rotate(28)', R(-3, -30, 6, 34, 'e5p-white', 2) + S('M-11 4 H11 L17 26 H-17 Z', 'e5p-white') + L('M-6 12 V25 M1 12 V25 M8 12 V25', 'e5p-tline', 2)) + T(98, 118, f.a.t, {fs:16, c:'csv-tw'}) + T(98, 137, f.a.cap, {c:'csv-tw'}));
    s += I(2, S('M232 78 V54 L248 64 V54 L264 64 V40 H274 V78 Z', 'e5p-white') + R(240, 68, 6, 6, 'e5p-teal', 1) + R(253, 68, 6, 6, 'e5p-teal', 1) + T(253, 98, f.b.t, {fs:16, c:'csv-tw'}) + T(253, 116, f.b.cap, {c:'csv-tw'}));
    s += I(4, T(180, 222, f.mid, {c:'csv-tb'}) + A(98, 230, 98, 254, 'e5p-amber', 9) + A(262, 230, 262, 254, 'e5p-amber', 9));
    [[14, f.a2], [184, f.b2]].forEach(function(q, i){ s += I(5 + i, R(q[0], 260, 162, 52, 'e5p-hotbg', 12) + T(q[0] + 81, 282, q[1], {fs:16, c:'csv-tc'})); });
    return e5pOne(320, 0, s);
  };

  /* Raised ICP: a lunchbox that can't stretch; the brain part grows and the others are squeezed */
  CSV_DRAW['e5-icp'] = function(f){
    return e5pTwo(f, 176, [0, 1], function(x, i, d){
      var w = i ? 116 : 80, bx = x + 9, r = bx + 6 + w + 4, rw = 142 - w, s = '';
      s += I(d, L('M' + (x + 62) + ' 60 V50 Q' + (x + 62) + ' 42 ' + (x + 70) + ' 42 H' + (x + 102) + ' Q' + (x + 110) + ' 42 ' + (x + 110) + ' 50 V60', 'e5p-line', 5) + R(bx, 58, 154, 130, 'e5p-white', 14));
      s += I(d + 1, R(bx + 6, 64, w, 118, i ? 'e5p-amber' : 'e5p-teal', 9) + R(r, 64, rw - 4, 57, 'e5p-deep', 6) + R(r, 125, rw - 4, 57, 'e5p-soft', 6) + T(bx + 6 + w / 2, 128, f.n[0], {fs:17, c:'csv-tw'}) + (i ? '' : T(r + rw / 2 - 2, 98, f.n[1], {c:'csv-tw'}) + T(r + rw / 2 - 2, 159, f.n[2])));
      if (i) s += I(d + 2, [[0, -26, 0, -54], [0, 26, 0, 54], [-32, 0, -54, 0], [32, 0, 54, 0]].map(function(q){ var k = bx + 6 + w / 2; return A(k + q[0], 123 + q[1], k + q[2], 123 + q[3], 'e5p-white', 9); }).join(''));
      s += I(d, '<rect x="' + bx + '" y="58" width="154" height="130" rx="14" class="e5p-line" style="stroke-width:4"/>');
      return s;
    });
  };

  /* a body from the front, about 76 x 142 around 0,0. Each class is what that part is filled with; cut: where the trunk changes color */
  function body(head, arm, trunk, low, leg, cut){
    return D(0, -60, 13, head) + R(-6, -50, 12, 12, head, 0) + L('M-25 -34 C-31 -20 -33 -8 -33 10 M25 -34 C31 -20 33 -8 33 10', 'e5p-sline ' + arm + 's', 10) + L('M-9 12 V64 M9 12 V64', 'e5p-sline ' + leg + 's', 14) +
      S('M-27 ' + cut + ' V-31 Q-27 -41 -17 -41 H17 Q27 -41 27 -31 V' + cut + ' Z', trunk) + S('M-27 ' + cut + ' H27 V-20 L17 14 H-17 L-27 -20 Z', low);
  }

  /* the same body with only the legs affected */
  function legs(){ return body('e5p-teal', 'e5p-teal', 'e5p-teal', 'e5p-teal', 'e5p-amber', -30) + S('M-19.5 2 H19.5 L17 14 H-17 Z', 'e5p-amber'); }

  /* Spinal cord: the same body with the cord cut at three levels */
  CSV_DRAW['e5-spinal-cord'] = function(f){
    var o = e5pThree(f.cols, 172, [1, 1, 1], function(x, i, d){
      var t = 'e5p-teal', m = 'e5p-amber', y = [2, -38, -50][i], s;
      s = i ? body(t, m, m, m, m, -30) + (i === 1 ? R(-6, -50, 12, 9, t, 0) : R(-6, -49, 12, 10, m, 0)) : legs();
      s += L('M0 -56 V10', 'e5p-wline', 3.5) + L('M0 -26 L-13 -20 M0 -26 L13 -20 M0 -10 L-11 -4 M0 -10 L11 -4 M0 4 L-8 11 M0 4 L8 11', 'e5p-wline', 1.8);
      return I(d, s, at(x + 56, 118)) + I(d + 1, L('M' + (x + 12) + ' ' + (118 + y) + ' H' + (x + 100), 'e5p-ring')) + (i === 2 ? I(d + 2, P('lungs', x + 91, 50, .5, {c:'e5p-amber'})) : '');
    });
    var y = o.h + 12;
    return e5pFoot({h:y + 8, s:o.s + D(104, y, 6, 'e5p-amber') + T(118, y + 5, f.dot, {a:'start', c:'csv-tm'})}, f.foot);
  };

  /* Burns: a leaky vessel that runs low, then a sealed vessel that overfills */
  CSV_DRAW['e5-burns'] = function(f){
    var o = e5pTwo(f, 178, [1, 1], function(x, i, d){
      var s = '', q = i ? [[30, 70], [86, 60], [142, 70], [58, 188], [114, 188]] : [[18, 48], [50, 54], [86, 46], [122, 54], [154, 48], [18, 192], [50, 186], [86, 194], [122, 186], [154, 192]], g = [38, 86, 134];
      if (!i) s += I(d, R(x, 90, 172, 58, 'e5p-white', 0)) + I(d + 1, R(x, 128, 172, 20, 'e5p-teal', 0) + T(x + 86, 115, f.a.lab, {c:'csv-tc'})) + I(d, [2, 47, 95, 143].map(function(p, k){ return L('M' + (x + p) + ' 90 H' + (x + [29, 77, 125, 170][k]) + ' M' + (x + p) + ' 148 H' + (x + [29, 77, 125, 170][k]), 'e5p-line', 4); }).join('')) +
        I(d + 2, g.map(function(p){ return A(x + p, 86, x + p, 62, 'e5p-water', 7) + A(x + p, 142, x + p, 176, 'e5p-water', 7); }).join(''));
      else s += I(d, S('M' + (x + 2) + ' 92 C' + (x + 50) + ' 76 ' + (x + 122) + ' 76 ' + (x + 170) + ' 92 V146 C' + (x + 122) + ' 162 ' + (x + 50) + ' 162 ' + (x + 2) + ' 146 Z', 'e5p-teal') + L('M' + (x + 2) + ' 92 C' + (x + 50) + ' 76 ' + (x + 122) + ' 76 ' + (x + 170) + ' 92 M' + (x + 170) + ' 146 C' + (x + 122) + ' 162 ' + (x + 50) + ' 162 ' + (x + 2) + ' 146', 'e5p-line', 4) + T(x + 86, 124, f.b.lab, {fs:16, c:'csv-tw'})) +
        I(d + 2, [58, 114].map(function(p){ return A(x + p, 46, x + p, 78, 'e5p-water', 9); }).join('') + [30, 86, 142].map(function(p){ return A(x + p, 200, x + p, p === 86 ? 164 : 158, 'e5p-water', 9); }).join(''));
      return s + I(d + 2, q.map(function(p){ return D(x + p[0], p[1], 5, 'e5p-oxy'); }).join(''));
    }), y = o.h + 14;
    return {h:y + 14, s:o.s + D(96, y, 5.5, 'e5p-oxy') + T(110, y + 5, f.dot, {a:'start', c:'csv-tm'})};
  };

  /* Chest tube: the space around the lung, the tube, and its end under water */
  CSV_DRAW['e5-chest-tubes'] = function(f){
    var LUNG = 'M-6 -62 C-34 -74 -66 -22 -68 34 C-68 58 -48 60 -26 52 C-10 46 -6 38 -6 22 Z', s = '';
    s += I(0, S('M86 12 H138 V26 C172 30 206 44 208 84 V186 H16 V84 C18 44 52 30 86 26 Z', 'e5p-white') + L('M86 12 V26 C52 30 18 44 16 84 V186 M138 12 V26 C172 30 206 44 208 84 V186', 'e5p-line', 3.5) + R(107, 14, 10, 74, 'e5p-deep', 3) + L('M112 86 L98 98 M112 86 L126 98', 'e5p-line', 8));
    s += I(0, S(LUNG, 'e5p-teal'), at(104, 118)) + I(1, G('translate(120 118) scale(-1 1)', S(LUNG, 'e5p-hotbg') + L(LUNG, 'e5p-hline', 3)) + G('translate(122 112) scale(-.5 .55)', S(LUNG, 'e5p-teal')));
    var TUBE = 'M172 132 H252 Q272 132 272 152 V284';
    s += I(2, R(226, 200, 112, 108, 'e5p-white', 10) + S('M226 256 H338 V298 Q338 308 328 308 H236 Q226 308 226 298 Z', 'e5p-soft') + '<rect x="226" y="200" width="112" height="108" rx="10" class="e5p-line" style="stroke-width:3.5"/>' + L('M226 256 H338', 'e5p-tline', 2.4));
    s += I(2, L(TUBE, 'e5p-line', 13) + L(TUBE, 'e5p-wline', 7)) + I(3, [[196, 132], [230, 132], [272, 180], [272, 226]].map(function(q){ return D(q[0], q[1], 3, 'e5p-amber'); }).join('') + [[288, 282, 5], [300, 268, 6], [294, 246, 5], [308, 232, 6]].map(function(q){ return D(q[0], q[1], q[2], 'e5p-oxy'); }).join('') + R(312, 192, 14, 12, 'e5p-white', 0) + A(319, 214, 319, 172, 'e5p-water', 8));
    s += I(1, e5pPoint(224, 52, f.a, 220, 56, 178, 96, {a:'start', c:'csv-tc'}));
    s += I(3, T(20, 222, f.b.t, {fs:16, a:'start', c:'csv-th'}) + L('M108 217 H200 L236 274', 'e5p-lead') + T(20, 243, f.b.cap, {a:'start', c:'csv-t'}));
    return e5pFoot(e5pOne(316, 0, s), f.foot);
  };

  /* Lethal rhythms: four strips, two that a shock can reset and two that it can't */
  CSV_DRAW['e5-lethal-rhythms'] = function(f){
    var BOLT = 'M6 -24 L-16 5 H-2 L-7 24 L16 -7 H2 Z', tr = [['M0 0 l7 -11 l6 18 l7 -24 l8 30 l6 -20 l7 13 l8 -22 l6 27 l8 -16 l6 8 l7 -21 l8 30 l7 -24 l7 17 l6 -12 l8 20 l7 -26 l6 18 l7 -5', 'M0 14 ' + [1, 1, 1, 1, 1].map(function(){ return 'c7 0 7 -32 13 -32 c7 0 7 32 13.4 32'; }).join(' ')], ['M0 0 c20 -3 30 3 50 0 c24 -2 40 3 82 0', 'M0 6 ' + [1, 1, 1].map(function(){ return 'h6 q5 -8 10 0 h5 l3 3 l4 -27 l4 30 l3 -6 h3 q4 -8 6 0'; }).join(' ')]];
    return e5pFoot(e5pTwo(f, 206, [0, 1], function(x, i, d){
      var s = '';
      [0, 1].forEach(function(k){ var y = 40 + k * 72; s += I(d + k, R(x + 10, y + 20, 152, 46, 'e5p-white', 8) + T(x + 86, y + 12, f[i ? 'b' : 'a'].n[k])) + I(d + k + 1, G(at(x + 20, y + 43), L(tr[i][k], i ? 'e5p-hline' : 'e5p-line', 2.6))); });
      return s + I(d + 3, S(BOLT, i ? 'e5p-muted' : 'e5p-teal') + (i ? L('M-22 -19 L22 19', 'e5p-hline', 6) : ''), at(x + 86, 208));
    }), f.foot, 1);
  };

  /* Atrial fibrillation: quivering top chambers, a clot in the still pocket, uneven beats */
  CSV_DRAW['e5-afib'] = function(f){
    var w = 'q4 -7 8 0 q4 7 8 0 q4 -7 8 0 q4 7 8 0 q4 -7 8 0', s = I(0, heart4() + D(76, -52, 15, 'e5p-white') + R(56, -58, 16, 13, 'e5p-white', 0));
    s += I(1, L([-52, -38, -24].map(function(y, k){ return 'M' + (-66 + (k === 0 ? 6 : 0)) + ' ' + y + ' ' + w + ' M' + (16 + (k === 0 ? 2 : 0)) + ' ' + y + ' ' + w; }).join(' '), 'e5p-hline', 3)) + I(2, S('M68 -56 C70 -65 84 -63 85 -54 C87 -45 78 -41 72 -44 C67 -46 66 -50 68 -56 Z', 'e5p-amber'));
    s = G(at(108, 104), s);
    s += I(1, T(216, 34, f.a, {a:'start', c:'csv-tc'})) + I(2, e5pPoint(230, 82, f.b, 225, 78, 192, 54, {a:'start', c:'csv-tc'})) + I(3, L('M262 108 V122', 'e5p-hline', 5) + S('M253 120 H271 L262 132 Z', 'e5p-amber') + P('brain', 262, 157, .72)) + I(3, T(214, 196, f.c, {a:'start', c:'csv-t'}));
    var b = [26, 76, 108, 186, 232, 292, 330], q = 'M20 262', p = 20;
    b.slice(0, 6).forEach(function(X){ X += 6; for (var u = p + 8, k = 0; u < X - 8; u += 8, k++) q += ' L' + u + ' ' + (262 + (k % 2 ? 2.5 : -2.5)); q += ' L' + (X - 4) + ' 262 L' + X + ' 236 L' + (X + 4) + ' 272 L' + (X + 7) + ' 262'; p = X + 7; });
    for (var u = p + 8, k = 0; u < 340; u += 8, k++) q += ' L' + u + ' ' + (262 + (k % 2 ? 2.5 : -2.5));
    s += I(4, R(14, 226, 332, 58, 'e5p-white', 10) + L(q, 'e5p-line', 2.8) + T(180, 304, f.strip, {c:'csv-tc'}));
    return e5pOne(312, 0, s);
  };

  /* A rhythm strip with the five things to check, in order */
  CSV_DRAW['e5-rhythm-strip'] = function(f){
    var g = '', s, B = [48, 152, 256];
    for (var x = 30; x < 346; x += 20) g += 'M' + x + ' 14 V158 '; for (var y = 30; y < 158; y += 20) g += 'M14 ' + y + ' H346 ';
    s = I(0, R(14, 14, 332, 144, 'e5p-white', 10) + L(g, 'e5p-sline e5p-softs', 1)) + I(1, L('M14 120 ' + B.map(function(b){ return 'H' + (b - 22) + ' q9 -18 18 0 H' + (b + 10) + ' l3 5 l7 -61 l8 72 l4 -16 h10 q12 -24 24 0'; }).join(' ') + ' H346', 'e5p-line', 3.4));
    s += I(2, L('M22 40 V32 H338 V40', 'e5p-tline', 3) + num(180, 32, f.n[0])) + I(3, A(96, 54, 70, 54, 'e5p-deep', 4) + A(146, 54, 172, 54, 'e5p-deep', 4) + num(121, 54, f.n[1]));
    s += I(4, '<circle cx="143" cy="114" r="14" class="e5p-ring"/>' + num(139, 90, f.n[2])) + I(5, L('M234 128 V136 H266 V128', 'e5p-tline', 3) + num(250, 145, f.n[3])) + I(6, L('M268 60 V52 H290 V60', 'e5p-tline', 3) + num(306, 60, f.n[4]));
    f.rows.forEach(function(r, i){ var y = 184 + i * 28; s += I(i + 2, num(32, y - 5, f.n[i]) + T(54, y, r[0], {fs:16, a:'start', c:'csv-th'}) + T(128, y, r[1], {fs:16, a:'start', c:'csv-t'})); });
    return e5pOne(308, 0, s);
  };

  /* Pancreatitis: juices that switch on in the gut, or inside the pancreas */
  CSV_DRAW['e5-pancreatitis'] = function(f){
    function on(x, y, r){ var q = ''; for (var k = 0; k < 16; k++) { var a = k * Math.PI / 8, z = k % 2 ? r * .55 : r; q += (k ? 'L' : 'M') + (x + z * Math.cos(a)).toFixed(1) + ' ' + (y + z * Math.sin(a)).toFixed(1); } return D(x, y, r + 1.5, 'e5p-onpus') + S(q + 'Z', 'e5p-gold'); }
    function off(x, y){ return D(x, y, 5, 'e5p-deep') + D(x, y, 2.6, 'e5p-white'); }
    var PAN = 'M52 90 C72 74 90 84 104 78 C122 70 148 60 160 72 C168 82 156 98 140 104 C124 110 112 118 98 122 C96 142 78 150 62 144 C46 138 40 104 52 90 Z', GUT = 'M62 52 H40 Q24 52 24 70 V150 Q24 168 40 168 H62';
    var o = e5pTwo(f, 160, [0, 1], function(x, i, d){
      var s = I(d, L(GUT, 'e5p-line', 29) + L(GUT, 'e5p-wline', 23) + (i ? G('translate(-10 -13) scale(1.07 1.12)', S(PAN, 'e5p-amber')) : S(PAN, 'e5p-teal')) + L('M' + (i ? 48 : 34) + ' 118 H72 C96 112 118 96 146 84', 'e5p-wline', 13));
      s += I(d + 1, i ? [[78, 116], [102, 107], [124, 94], [146, 84], [74, 138], [92, 88], [132, 74]].map(function(q){ return on(q[0], q[1], 7.5); }).join('') + S('M44 107 L54 106 L60 114 L58 125 L49 130 L40 125 L38 114 Z', 'e5p-stone') : [[62, 118], [84, 113], [106, 103], [128, 92], [146, 84]].map(function(q){ return off(q[0], q[1]); }).join('') + [[24, 122], [24, 142], [38, 164]].map(function(q){ return on(q[0], q[1], 7.5); }).join(''));
      return G(at(x, 0), s + I(d, T(46, 57.5, f.gut, {c:'csv-tb'})) + (i ? I(d + 1, T(110, 170, f.stone, {c:'csv-tc'}) + L('M86 165 C70 165 58 152 52 134', 'e5p-lead')) : ''));
    }), y = o.h + 14;
    return e5pFoot({h:y + 10, s:o.s + off(62, y) + T(74, y + 5, f.off, {a:'start', c:'csv-tm'}) + on(202, y, 7.5) + T(216, y + 5, f.on, {a:'start', c:'csv-tm'})}, f.foot);
  };

  /* GI bleeding: a long trip through the gut turns blood black; a short one doesn't */
  CSV_DRAW['e5-gi-bleed'] = function(f){
    var GUT = 'M84 88 C84 112 96 112 108 112 H128 A12 12 0 0 1 128 136 H44 A12 12 0 0 0 44 160 H128 A12 12 0 0 1 128 184 H98 Q86 184 86 196 V212';
    function red(x, y, r){ return D(x, y, r || 5, 'e5p-amber'); }
    function dark(x, y, r){ return D(x, y, (r || 5) + 1.4, 'e5p-muted') + D(x, y, r || 5, 'e5p-onpus'); }
    function all(q, g){ return q.map(function(p){ return g(p[0], p[1]); }).join(''); }
    return e5pFoot(e5pTwo(f, 218, [1, 1], function(x, i, d){
      var s = I(d, L('M66 41 V54', 'e5p-line', 13) + L('M66 37 V56', 'e5p-wline', 8) + L(GUT, 'e5p-line', 21) + S('M58 50 H74 C74 56 80 58 88 54 C106 48 116 62 112 78 C108 94 92 100 78 97 C60 94 60 72 58 50 Z', 'e5p-teal') + L(GUT, 'e5p-wline', 15.5));
      s += I(d + 1, i ? P('drop', 112, 184, .3, {c:'e5p-amber'}) + all([[94, 187], [86, 204]], red) + P('drop', 86, 231, .42, {c:'e5p-amber'}) : P('drop', 88, 76, .42, {c:'e5p-white'}) + P('drop', 88, 77, .3, {c:'e5p-amber'}) + all([[88, 102], [108, 112], [128, 113], [138, 126]], red) + all([[120, 136], [100, 136], [80, 136], [60, 136], [40, 137], [33, 150], [48, 160], [68, 160], [88, 160], [108, 160], [128, 161], [138, 174], [122, 184], [102, 184], [86, 196]], dark) + dark(80, 232, 8) + dark(94, 232, 8) + dark(87, 224, 7));
      return G(at(x, 0), s + I(d + 1, i ? e5pPoint(140, 218, f.b.lab, 134, 204, 118, 190, {c:'csv-tc'}) : e5pPoint(142, 66, f.a.lab, 122, 62, 96, 72, {c:'csv-tc'})));
    }), f.foot, 0);
  };

  /* Bowel obstruction: stretched wide behind the block, narrow and empty past it */
  CSV_DRAW['e5-bowel-obstruction'] = function(f){
    var top = 'M4 96 H34 C70 44 176 44 208 92 L226 108 H356', bot = 'M356 140 H226 L208 156 C176 204 70 204 34 152 H4', s = '';
    s += I(0, S(top + ' V140 H226 L208 156 C176 204 70 204 34 152 H4 Z', 'e5p-white')) + I(1, S('M4 96 H34 C70 44 176 44 208 92 L222 105 V143 L208 156 C176 204 70 204 34 152 H4 Z', 'e5p-gold') + [[60, 100, 7], [84, 82, 9], [112, 74, 7], [152, 80, 10], [178, 98, 7], [70, 160, 7], [104, 176, 9], [146, 172, 7], [176, 154, 6]].map(function(q){ return D(q[0], q[1], q[2], 'e5p-dim'); }).join('') + T(122, 121, f.a, {fs:16, c:'e5p-onpus'}));
    s += I(0, L(top + ' ' + bot, 'e5p-line', 4)) + I(2, S('M212 106 L226 100 L244 106 L250 122 L244 142 L228 149 L212 142 L206 124 Z', 'e5p-stone'));
    s += I(2, e5pPoint(230, 72, f.b, 230, 78, 230, 98, {fs:17, c:'csv-tc'})) + I(3, T(302, 164, f.c, {c:'csv-tb'}));
    s += I(3, A(62, 30, 14, 30, 'csv-hotfill', 11) + T(70, 35, f.d, {a:'start', c:'csv-tc'})) + I(4, A(122, 222, 122, 200, 'csv-hotfill', 8) + A(70, 214, 80, 193, 'csv-hotfill', 8) + A(174, 214, 164, 193, 'csv-hotfill', 8) + T(122, 242, f.e, {c:'csv-t'}));
    return e5pOne(272, 0, s);
  };

  /* Dialysis: the filter in a machine, or the lining of the belly */
  CSV_DRAW['e5-dialysis'] = function(f){
    function w(q){ return q.map(function(p){ return D(p[0], p[1], 4.4, 'e5p-stone'); }).join(''); }
    var o = e5pTwo(f, 190, [0, 0], function(x, i, d){
      var s;
      if (!i) {
        s = I(d, P('person', 42, 82, 1.05) + R(92, 44, 72, 162, 'e5p-white', 10) + '<rect x="92" y="44" width="72" height="162" rx="10" class="e5p-line"/>' + T(128, 64, f.filter));
        s += I(d + 1, L('M30 112 V192 H118 V172 M118 100 V80 H78 V103 H66', 'e5p-line', 11) + L('M30 112 V192 H118 V172 M118 100 V80 H78 V103 H66', 'e5p-sline e5p-teals', 6) + R(106, 94, 22, 82, 'e5p-teal', 0) + R(128, 94, 22, 82, 'e5p-soft', 0) + '<rect x="106" y="94" width="44" height="82" rx="5" class="e5p-line"/>' + L('M128 96 V174', 'e5p-ring'));
        return G(at(x, 0), s + I(d + 2, w([[30, 134], [30, 158], [44, 192], [70, 192], [94, 192], [115, 164], [117, 146], [139, 104], [140, 124], [138, 142], [141, 162]]) + A(119, 134, 137, 134, 'e5p-deep', 4) + S('M22 172 H38 L30 183 Z M97 74 L86 80 L97 86 Z', 'e5p-deep')));
      }
      s = I(d, D(70, 58, 17, 'e5p-teal') + S('M22 220 V126 C22 98 38 90 60 86 V70 H80 V86 C102 90 118 98 118 126 V220 Z', 'e5p-teal'));
      s += I(d + 1, L('M146 92 V160 H100', 'e5p-line', 8) + L('M146 92 V160 H100', 'e5p-wline', 3.5) + P('ivbag', 146, 68, .95, {c:'e5p-soft'}) + D(70, 162, 37, 'e5p-soft') + '<circle cx="70" cy="162" r="37" class="e5p-ring"/>' + T(70, 167, f.fluid));
      return G(at(x, 0), s + I(d + 2, w([[70, 108], [32, 134], [109, 130], [30, 186], [70, 142], [52, 178], [88, 180]]) + A(70, 115, 70, 134, 'e5p-white', 5) + A(37, 138, 50, 147, 'e5p-white', 5) + A(103, 135, 90, 145, 'e5p-white', 5) + A(36, 184, 47, 177, 'e5p-white', 5)));
    }), y = o.h + 14;
    return {h:y + 14, s:o.s + D(150, y, 5.5, 'e5p-stone') + T(163, y + 5, f.dot, {a:'start', c:'csv-tm'})};
  };

  /* Peptic ulcer: the coating is worn away, so acid eats a sore into the wall */
  CSV_DRAW['e5-peptic-ulcer'] = function(f){
    function band(a, b){ var q = 'M' + a + ' 150'; for (var X = a; X < b; X += 20) q += ' q5 -8 10 0 q5 8 10 0'; return q; }
    var s = I(0, S('M4 172 H356 V230 Q356 248 338 248 H22 Q4 248 4 230 Z', 'e5p-teal') + S('M22 46 H338 Q356 46 356 64 V174 H4 V64 Q4 46 22 46 Z', 'e5p-hotbg'));
    s += I(0, [[4, 124], [236, 356]].map(function(q){ var p = band(q[0], q[1]); return S(p + ' V174 H' + q[0] + ' Z', 'e5p-soft') + L(p, 'e5p-line', 3); }).join('') + L('M124 150 C128 160 122 166 126 174 M236 150 C232 160 238 166 234 174', 'e5p-line', 3));
    s += I(2, S('M126 170 C132 196 156 216 180 216 C204 216 228 196 234 170 Z', 'e5p-hotbg') + L('M126 174 C134 198 156 216 180 216 C204 216 226 198 234 174', 'e5p-hline', 5));
    s += I(1, [[30, 104, .3], [62, 122, .3], [330, 104, .3], [300, 122, .3], [180, 92, .34], [168, 126, .34], [196, 134, .34], [172, 164, .34], [190, 186, .34]].map(function(q){ return P('drop', q[0], q[1], q[2], {c:'e5p-gold'}); }).join('') + T(180, 74, f.acid, {fs:17, c:'csv-tc'}));
    s += I(2, P('bacteria', 116, 130, .85) + P('bacteria', 98, 112, .7) + T(84, 88, f.germ, {c:'csv-tb'}) + P('pill', 250, 124, .85, {c:'e5p-amber'}) + T(276, 88, f.pill, {c:'csv-tb'}));
    s += I(0, T(16, 170, f.coat, {a:'start', c:'csv-tb'}) + T(16, 222, f.wall, {a:'start', c:'csv-tw'})) + I(3, T(180, 236, f.sore, {c:'csv-tw'}));
    return e5pFoot({h:210, s:G('translate(0 -42)', s)}, f.cap, 1);
  };

  /* Myasthenia: the bell fades with use. Guillain-Barré: weakness climbs from the feet */
  CSV_DRAW['e5-mg-gbs'] = function(f){
    return e5pFoot(e5pTwo(f, 196, [1, 1], function(x, i, d){
      var s = '';
      if (i) return I(d, G('scale(1.18)', legs()), at(x + 86, 132)) + I(d + 2, [-54, 54].map(function(q){ return A(x + 86 + q, 208, x + 86 + q, 138, 'csv-hotfill', 11); }).join(''));
      s += I(d, L('M' + (x + 52) + ' 72 H' + (x + 122), 'e5p-line', 3) + R(x + 22, 52, 32, 40, 'e5p-white', 8) + '<rect x="' + (x + 22) + '" y="52" width="32" height="40" rx="8" class="e5p-line"/>' + D(x + 38, 72, 8.5, 'e5p-teal') + P('bell', x + 122, 72, 1.1) + T(x + 38, 122, f.a.n) + T(x + 122, 122, f.a.m)) + I(d + 1, G('translate(' + (x + 122) + ' 72) rotate(-24)', R(-32, -7, 64, 14, 'e5p-amber', 2)));
      s += I(d, L('M' + (x + 14) + ' 200 H' + (x + 158), 'e5p-line', 3));
      s += [58, 44, 30, 16].map(function(h, k){ return I(d + 1 + k, R(x + 18 + k * 24, 199 - h, 18, h, k > 1 ? 'e5p-amber' : 'e5p-teal', 3)); }).join('') + I(d + 5, R(x + 132, 141, 18, 58, 'e5p-teal', 3));
      return s + I(d + 1, T(x + 64, 218, f.a.use) + T(x + 141, 218, f.a.rest) + L('M' + (x + 121) + ' 146 V212', 'e5p-ring'));
    }), f.foot, 1);
  };

  /* Seizure: a few cells firing in turn, or all of them together */
  CSV_DRAW['e5-seizures'] = function(f){
    var BR = 'M-8 -25 C-1 -31 8 -28 11 -24 C20 -25 26 -17 24 -10 C31 -4 29 8 22 11 C20 20 11 22 6 19 L8 29 H0 L-3 19 C-10 22 -20 19 -21 11 C-30 8 -31 -5 -24 -10 C-26 -19 -17 -27 -8 -25 Z', c = [[-34, -26], [-8, -40], [20, -36], [42, -16], [-46, 2], [-18, -8], [10, -10], [36, 12], [-24, 20], [4, 18]];
    var o = e5pTwo(f, 176, [0, 1], function(x, i, d){
      var s = S(BR, 'e5p-teal'), z = '';
      if (i) [[-62, -44, -40], [0, -70, 0], [62, -40, 45], [-74, 14, -90], [72, 14, 90]].forEach(function(q){ z += G('translate(' + q[0] + ' ' + q[1] + ') rotate(' + q[2] + ')', L('M0 9 L-5 2 L5 -3 L0 -10', 'e5p-hline', 4)); });
      s = G('scale(1.95)', s) + c.map(function(q, k){ var on = i || k === 1 || k === 7 || k === 8; return on ? D(q[0], q[1], 8.5, 'e5p-onpus') + D(q[0], q[1], 7, 'e5p-gold') : D(q[0], q[1], 7, 'e5p-white'); }).join('');
      return I(d, s, at(x + 86, 120)) + I(d + 2, z, at(x + 86, 120));
    }), y = o.h + 12;
    return e5pFoot({h:y + 8, s:o.s + D(150, y, 8, 'e5p-onpus') + D(150, y, 6.5, 'e5p-gold') + T(164, y + 5, f.dot, {a:'start', c:'csv-tm'})}, f.foot);
  };

  /* Transfusion reaction: the blood is clamped, sodium chloride runs through new tubing */
  CSV_DRAW['e5-transfusion'] = function(f){
    var s = I(0, L('M28 26 H172 M100 26 V18', 'e5p-mline', 4) + S('M12 254 H120 C132 246 146 244 160 246 L180 252 C188 254 188 264 180 266 L168 266 L178 271 C184 275 181 283 173 282 L156 280 C146 284 134 286 120 284 H12 Z', 'e5p-teal'));
    s += I(1, L('M56 26 V34 M56 104 V178', 'e5p-hline', 4) + S('M30 34 H82 V84 C82 96 70 100 62 104 H50 C42 100 30 96 30 84 Z', 'e5p-amber') + P('drop', 56, 66, .6, {c:'e5p-white'}) + R(38, 134, 36, 14, 'e5p-deep', 4) + L('M46 188 L66 208 M66 188 L46 208', 'e5p-hline', 5));
    s += I(2, L('M144 26 V34 M144 104 V206 C144 226 120 224 104 252', 'e5p-line', 4) + S('M118 34 H170 V84 C170 96 158 100 150 104 H138 C130 100 118 96 118 84 Z', 'e5p-white') + S('M118 50 H170 V84 C170 96 158 100 150 104 H138 C130 100 118 96 118 84 Z', 'e5p-soft') + L('M118 34 H170 V84 C170 96 158 100 150 104 H138 C130 100 118 96 118 84 Z', 'e5p-line') + R(88, 246, 26, 14, 'e5p-white', 3) + A(144, 140, 144, 176, 'e5p-deep', 9));
    s += I(1, num(88, 122, f.n[0])) + I(2, num(172, 158, f.n[1]));
    [38, 100, 178, 256].forEach(function(y, i){ s += I(i + 1, num(212, y - 5, f.n[i]) + T(230, y, f.rows[i].t, {fs:15.5, a:'start', c:i ? 'csv-th' : 'csv-tc'}) + T(204, y + 21, f.rows[i].cap, {a:'start', c:'csv-t'})); });
    return e5pOne(300, 0, s);
  };

  /* Ventilator alarms: a blocked hose, or one that has come apart */
  CSV_DRAW['e5-vent-alarms'] = function(f){
    return e5pFoot(e5pTwo(f, 168, [1, 1], function(x, i, d){
      var r = (i ? -155 : -25) * Math.PI / 180, h = i ? 'M64 100 H84 M108 86 Q128 82 128 104 V124' : 'M64 100 H112 Q128 100 128 116 V124';
      var s = I(d, L(h, 'e5p-line', 17) + L(h, 'e5p-wline', 11) + P('lungs', 128, 156, 1.15) + R(8, 66, 58, 98, 'e5p-deep', 8) + R(14, 164, 10, 10, 'e5p-deep', 2) + R(50, 164, 10, 10, 'e5p-deep', 2) + S('M15 100 A22 22 0 0 1 59 100 Z', 'e5p-white') + R(16, 116, 42, 6, 'e5p-white', 3) + R(16, 130, 28, 6, 'e5p-white', 3));
      s += I(d + 1, L('M37 98 L' + (37 + 17 * Math.cos(r)).toFixed(1) + ' ' + (98 + 17 * Math.sin(r)).toFixed(1), 'e5p-hline', 4) + D(37, 98, 4, 'e5p-amber') + P('bell', 37, 48, .42, {c:'e5p-amber'}));
      if (i) s += I(d + 2, A(88, 82, 76, 56, 'csv-hotfill', 7) + A(98, 82, 102, 53, 'csv-hotfill', 7) + T(116, 46, f.b.lab, {c:'csv-tc'}));
      else s += I(d + 2, S('M96 92 C100 90 112 90 114 95 C118 100 112 108 108 108 C100 110 92 108 92 102 C90 98 92 93 96 92 Z', 'e5p-amber') + A(110, 76, 74, 76, 'csv-hotfill', 7) + T(116, 58, f.a.lab, {c:'csv-tc'}));
      return G(at(x, 0), s);
    }), f.foot);
  };

  /* Oxygen devices: each device beside the drink it is like, from a sip to a jug */
  CSV_DRAW['e5-oxygen-devices'] = function(f){
    var M = 'M0 -9 C9 -9 11 3 17 13 C17 22 -17 22 -17 13 C-11 3 -9 -9 0 -9 Z', mask = L('M-31 -4 L-14 6 M31 -4 L14 6', 'e5p-wline', 3) + S(M, 'e5p-white') + L(M, 'e5p-line', 2.6), s = '', H = 164;
    var dev = [L('M-31 -6 L-13 9 H13 L31 -6 M-4 8 V3 M4 8 V3', 'e5p-wline', 3) + L('M-7 20 q7 5 14 0', 'e5p-wline', 2.4) + L('M-34 -2 C-38 24 -20 42 0 44 M34 -2 C38 24 20 42 0 44 V52', 'e5p-line', 2.6), mask + L('M0 20 V52', 'e5p-line', 5), L('M0 40 V54', 'e5p-line', 5) + S('M-6 20 H6 V28 H10 V42 H-10 V28 H-6 Z', 'e5p-gold') + L('M-6 20 H6 V28 H10 V42 H-10 V28 H-6 Z', 'e5p-line', 2.4) + mask, S('M-6 20 H6 V26 C16 28 16 52 10 54 H-10 C-16 52 -16 28 -6 26 Z', 'e5p-white') + L('M-6 20 H6 V26 C16 28 16 52 10 54 H-10 C-16 52 -16 28 -6 26 Z', 'e5p-line', 2.6) + mask];
    var drink = [L('M10 -38 L-2 -32 L6 34', 'e5p-line', 7) + L('M10 -38 L-2 -32 L6 34', 'e5p-wline', 2.4) + P('drop', 6, 45, .22),
      P('cup', 0, 6, 1), L('M-22 -20 H-28 V-26 H22 V26 Q22 32 16 32 H-16 Q-22 32 -22 26 Z', 'e5p-line') + S('M-20.5 -4 H20.5 V26 Q20.5 30.5 16 30.5 H-16 Q-20.5 30.5 -20.5 26 Z', 'e5p-teal') + L('M22 -14 H34 V16 H22', 'e5p-line', 4) + L('M-20 -15 H-8 M-20 6 H-10 M-20 17 H-10', 'e5p-mline', 2.4) + L('M-19 6 H-8 M-19 17 H-8', 'e5p-wline', 2.4) + L('M4 -4 H26', 'e5p-hline', 3.4),
      S('M-24 -34 H18 L24 40 H-30 Z', 'e5p-white') + S('M-25.5 -22 H19 L24 40 H-30 Z', 'e5p-teal') + L('M-34 -40 L-24 -34 H18 L24 40 H-30 L-24 -28', 'e5p-line', 3.4) + L('M19 -24 C40 -28 42 20 22 18', 'e5p-line', 5)];
    f.cells.forEach(function(p, i){
      var x = i % 2 ? 184 : 4, y = i > 1 ? H : 0, d = i * 2;
      s += T(x + 86, y + 18, p.t, {fs:16.5, c:'csv-th'}) + I(d, R(x, y + 28, 172, 104, 'e5p-bg', 16)) + I(d, D(0, 0, 31, 'e5p-teal') + D(-10, -12, 3, 'e5p-white') + D(10, -12, 3, 'e5p-white') + dev[i], at(x + 54, y + 66)) + I(d + 1, drink[i], at(x + 124, y + 78)) + T(x + 86, y + 151, p.cap, {fs:15.5, c:'csv-t'});
    });
    return {h:2 * H - 4, s:s};
  };

  /* High blood pressure: a sound pipe, and one worn thin with a weak spot */
  CSV_DRAW['e5-hypertension'] = function(f){
    return e5pFoot(e5pTwo(f, 172, [0, 1], function(x, i, d){
      var r = (i ? -25 : -90) * Math.PI / 180, s = '';
      s += I(d, L('M86 88 V122', 'e5p-line', 6) + S('M52 84 A34 34 0 0 1 120 84 Z', 'e5p-white') + L('M52 84 A34 34 0 0 1 120 84 Z M60 74 L64 76 M86 57 V62 M112 74 L108 76')) + I(d + 1, L('M86 82 L' + (86 + 23 * Math.cos(r)).toFixed(1) + ' ' + (82 + 23 * Math.sin(r)).toFixed(1), i ? 'e5p-hline' : 'e5p-tline', 4.5) + D(86, 82, 5, i ? 'e5p-amber' : 'e5p-teal'));
      if (!i) s += I(d, R(0, 118, 172, 62, 'e5p-deep', 0) + R(0, 130, 172, 38, 'e5p-white', 0)) + I(d + 2, [16, 66, 116].map(function(q){ return A(q, 149, q + 38, 149, 'e5p-water', 9); }).join(''));
      else {
        s += I(d, R(0, 118, 172, 62, 'e5p-deep', 0) + S('M0 130 H172 V168 H150 V176 C146 200 108 200 104 176 V168 H0 Z', 'e5p-white') + L('M22 118 l5 6 l-5 4 M92 118 l-4 5 l5 5 M154 118 l5 5 l-5 6 M34 180 l-5 -6 l5 -4 M80 180 l4 -5 l-5 -5', 'e5p-wline', 2.4) + L('M104 169 V176 C108 200 146 200 150 176 V169', 'e5p-hline', 3.5));
        s += I(d + 2, [[4, 46], [66, 108], [144, 168]].map(function(q){ return A(q[0], 149, q[1], 149, 'e5p-water', 14); }).join('') + [[56, 146, 131], [56, 152, 167], [127, 146, 131], [127, 156, 190]].map(function(q){ return A(q[0], q[1], q[0], q[2], 'csv-hotfill', 8); }).join(''));
      }
      return G(at(x, 0), s);
    }), f.foot, 1);
  };

  /* Leg arteries and veins: a trickle coming in, or blood pooling at the bottom */
  CSV_DRAW['e5-pad-pvd'] = function(f){
    return e5pTwo(f, 206, [1, 1], function(x, i, d){
      var p = f[i ? 'b' : 'a'], LEG = i ? 'M34 34 H84 C98 80 98 120 90 170 C90 182 104 188 120 196 C130 200 130 218 118 220 H48 C38 220 38 206 38 192 C18 140 22 90 34 34 Z' : 'M40 34 H78 C84 80 80 130 78 176 C78 188 96 190 114 198 C124 202 124 218 112 220 H50 C42 220 42 208 44 194 C46 140 32 90 40 34 Z', s;
      s = I(d, S(LEG, 'e5p-white') + L(LEG, 'e5p-line', 3));
      if (!i) s += I(d + 1, L('M60 46 V84', 'e5p-line', 21) + L('M60 46 V84', 'e5p-sline e5p-teals', 16) + L('M60 90 V186', 'e5p-line', 21) + L('M60 90 V186', 'e5p-wline', 16) + L('M60 90 V178', 'e5p-tline', 3.4) + S('M50 78 C58 82 58 104 50 112 Z M70 78 C62 82 62 104 70 112 Z', 'e5p-gold') + L('M50 78 V112 M70 78 V112', 'e5p-line', 3) + S('M54 176 H66 L60 188 Z', 'e5p-teal')) + I(d + 2, P('drop', 108, 209, .24, {c:'e5p-amber'}) + D(108, 210, 6, 'e5p-amber') + e5pPoint(98, 84, p.v, 96, 92, 72, 95, {a:'start', c:'csv-tc'}) + e5pPoint(134, 180, p.s, 128, 184, 112, 205, {c:'csv-tc'}));
      else s += I(d + 1, S('M52 34 H66 V108 C84 128 84 182 74 196 H46 C32 182 34 128 52 108 Z', 'e5p-teal') + L('M59 102 V60', 'e5p-wline', 3) + L('M53 67 L59 59 L65 67', 'e5p-wline', 3) + [[50, 142], [66, 136], [58, 158], [70, 166], [48, 172], [60, 184]].map(function(q){ return D(q[0], q[1], 4, 'e5p-dim'); }).join('')) + I(d + 2, S('M62 174 C70 170 76 178 72 186 C68 192 58 190 58 182 C58 178 60 176 62 174 Z', 'e5p-amber') + L('M62 174 C70 170 76 178 72 186 C68 192 58 190 58 182 C58 178 60 176 62 174 Z', 'e5p-wline', 2) + e5pPoint(112, 104, p.v, 110, 112, 78, 140, {a:'start', c:'csv-tc'}) + e5pPoint(116, 158, p.s, 116, 168, 74, 180, {a:'start', c:'csv-tc'}));
      return G(at(x, 0), s);
    });
  };

  /* Heart valves: doors that open only a crack, and doors that don't meet */
  CSV_DRAW['e5-valves'] = function(f){
    var o = e5pTwo(f, 186, [1, 1], function(x, i, d){
      var s = I(d, R(0, 58, 172, 116, 'e5p-white', 0) + L('M2 58 H170 M2 174 H170', 'e5p-line', 5));
      var q = i ? [[20, 86], [30, 146], [50, 116], [122, 82], [146, 78], [150, 104], [126, 152], [150, 142], [148, 160]] : [[16, 76], [34, 82], [54, 76], [18, 98], [38, 104], [16, 120], [36, 126], [18, 142], [38, 148], [56, 152], [20, 162], [58, 96], [150, 84], [144, 152]];
      s += I(d + 1, q.map(function(p){ return D(p[0], p[1], 6, 'e5p-teal'); }).join(''));
      s += I(d, L(i ? 'M74 60 L104 116 L74 172' : 'M74 62 L128 72 M74 170 L128 160', 'e5p-ring')) + I(d + 1, L(i ? 'M74 60 L112 90 M74 172 L112 142' : 'M74 60 L98 107 M74 172 L98 125', 'e5p-hline', 9));
      s += I(d + 2, i ? A(140, 116, 66, 116, 'csv-hotfill', 13) : A(74, 116, 146, 116, 'e5p-water', 7));
      return G(at(x, 0), s + I(d, T(24, 199, f.way, {a:'start', c:'csv-tb'}) + A(90, 194, 148, 194, 'e5p-deep', 6)));
    }), y = o.h + 14;
    return {h:y + 14, s:o.s + L('M56 ' + y + ' H84', 'e5p-ring') + T(92, y + 5, f.dot, {a:'start', c:'csv-tm'})};
  };
})();
