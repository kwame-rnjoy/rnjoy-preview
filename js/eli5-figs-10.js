/* Explain It pictures, batch 10: the drawings, no words (rules: ELI5-PICTURES-GUIDE.md) */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26000); }, 1000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }
(function(){
  var I = e5pIn, S = e5pShape, D = e5pDot, T = e5pLab, A = e5pArrow, N = e5pLine, R = csvRect, P = e5pPart;
  function at(x, y, more){ return 'translate(' + x + ' ' + y + ')' + (more || ''); }
  function G(tf, s){ return '<g transform="' + tf + '">' + s + '</g>'; }
  function J(a, fn){ return a.map(fn).join(''); }
  function ring(x, y, r, c, w){ return N('M' + (x - r) + ' ' + y + ' a' + r + ' ' + r + ' 0 1 1 ' + 2 * r + ' 0 a' + r + ' ' + r + ' 0 1 1 ' + -2 * r + ' 0', c, w); }
  function dots(a, r, c){ return J(a, function(q){ return D(q[0], q[1], r, c); }); }
  /* a tube: outline w + 5 wide, filled with class c */
  function tube(d, w, c, line){ return N(d, line || 'e5p-line', w + 5) + N(d, 'e5p-sline ' + c, w); }
  /* an eye 92 wide at size 1. The white stays white and the pupil stays black in dark mode too (a pale pupil would be a disease) */
  function eye(x, y, k, pupil){
    var e = 'M-46 0 C-24 -34 24 -34 46 0 C24 34 -24 34 -46 0 Z';
    return G(at(x, y) + ' scale(' + k + ')', S(e, 'e5p-onblood') + N(e, 'e5p-line', k < .8 ? 4.5 : 3) + D(0, 0, 21, 'e5p-kidney') + D(0, 0, pupil, 'e5p-onpus') + D(-7, -7, 3, 'e5p-onblood'));
  }
  /* two wide panels, one above the other. art(i, d) draws in 0..352 x 0..h */
  function stack(f, h, hot, art){
    var s = '', y = 0;
    [f.a, f.b].forEach(function(p, i){
      var d = i * 4, l = e5pFit(p.cap, 344, 15.5);
      s += csvText(180, y + 18, p.t, {fs:17, a:'middle', c:hot[i] ? 'csv-tc' : 'csv-th'}) + I(d, R(4, y + 28, 352, h, hot[i] ? 'e5p-hotbg' : 'e5p-bg', 18)) + I(d + 1, art(i, d), at(4, y + 28));
      s += csvText(180, y + h + 49, l, {fs:15.5, a:'middle', c:'csv-t', lh:19, anim:true, d:d + 3});
      y += h + 49 + l.length * 19;
    });
    return {h:y - 10, s:s};
  }

  /* Abdominal exam: a snow globe with the bowel in it, still (look, listen) and stirred up (tap, press) */
  CSV_DRAW['e5-abdominal-exam'] = function(f){
    return e5pFoot(e5pTwo(f, 214, [0, 0], function(x, i, d){
      var p = i ? f.b : f.a, s = S('M52 136 H120 L130 164 H42 Z', 'e5p-deep') + D(86, 94, 52, 'e5p-white') + P('gut', 86, 88, .95);
      s += i ? dots([[50, 78], [58, 58], [78, 50], [101, 52], [120, 68], [128, 90], [122, 114], [104, 132], [82, 138], [60, 126], [46, 102], [72, 76], [98, 82], [88, 108], [66, 100], [112, 100]], 3.6, 'e5p-oxy') : dots([[58, 126], [67, 131], [76, 127], [84, 133], [92, 127], [101, 131], [111, 126], [71, 138], [80, 141], [90, 141], [100, 138]], 3.6, 'e5p-oxy');
      s += ring(86, 94, 52, 'e5p-line', 3.5);
      if (i) s += N('M24 66 C16 84 16 104 24 122 M12 76 C7 88 7 100 12 112 M148 66 C156 84 156 104 148 122 M160 76 C165 88 165 100 160 112', 'e5p-hline', 3);
      if (i) s += N('M20 214 Q46 206 72 214', 'e5p-line', 4) + '<rect x="40" y="176" width="12" height="33" rx="6" class="e5p-teal"/>' + N('M28 200 L22 194 M64 200 L70 194 M31 190 L27 182 M61 190 L65 182', 'e5p-line', 2.5) +
        N('M100 206 Q112 206 116 214 Q126 224 136 214 Q140 206 152 206', 'e5p-line', 4) + J([113, 122, 131], function(q, k){ return '<rect x="' + (q - .5) + '" y="' + (182 - (k === 1 ? 3 : 0)) + '" width="9" height="' + (k === 1 ? 35 : 30) + '" rx="4.5" class="e5p-teal"/>'; }) + A(152, 176, 152, 198, 'e5p-deep', 6);
      else s += eye(46, 196, .54, 9) + P('ear', 126, 195, .72);
      return I(d + 1, s, at(x, 0)) + I(d + 2, T(x + 46, 237, p.l1) + T(x + 126, 237, p.l2));
    }), f.foot);
  };

  /* Pupils: both eyes wired to the brain; light in one shrinks both, or one wire is pressed and its pupil stays wide */
  CSV_DRAW['e5-pupils'] = function(f){
    return stack(f, 138, [0, 1], function(i, d){
      var s = S('M62 82 L128 66 V118 L62 100 Z', 'e5p-gold') + R(14, 80, 40, 22, 'e5p-deep', 5) + S('M50 80 L66 72 V110 L50 102 Z', 'e5p-deep');
      s += N('M150 72 C150 40 170 28 204 26 M264 72 C264 40 244 28 212 26', 'e5p-line', 4);
      s += P('brain', 207, 28, .72);
      s += J([150, 264], function(c, k){ return eye(c, 92, 1, i && !k ? 16 : 6); });
      if (i) s += D(141, 44, 12, 'e5p-amber') + D(152, 34, 9, 'e5p-amber') + D(134, 32, 9, 'e5p-amber') + T(12, 26, f.b.lab, {a:'start', c:'csv-tc'});
      return s;
    });
  };

  /* MAP: the pressure wave, its average nearer the low point, and the organs it feeds */
  CSV_DRAW['e5-map'] = function(f){
    function beat(x){ return 'C' + (x + 6) + ' 150 ' + (x + 8) + ' 52 ' + (x + 20) + ' 50 C' + (x + 32) + ' 50 ' + (x + 32) + ' 118 ' + (x + 42) + ' 122 C' + (x + 48) + ' 118 ' + (x + 52) + ' 126 ' + (x + 58) + ' 138 C' + (x + 68) + ' 154 ' + (x + 84) + ' 160 ' + (x + 104) + ' 162 '; }
    var w = 'M20 162 ' + beat(20) + beat(124), s = I(1, S(w + 'V170 H20 Z', 'e5p-soft') + N(w, 'e5p-tline', 4));
    s += I(2, N('M20 125 H236', 'e5p-line', 5) + R(226, 109, 54, 32, 'e5p-deep', 10) + T(253, 131, f.map, {fs:17, c:'csv-tw'}));
    s += I(1, T(24, 32, f.top, {a:'start'}) + T(24, 190, f.low, {a:'start'}));
    s += I(3, A(262, 104, 290, 66, 'e5p-deep', 7) + A(284, 125, 302, 125, 'e5p-deep', 7) + A(262, 146, 290, 180, 'e5p-deep', 7) + P('brain', 317, 50, .82) + P('heart', 327, 126, .72) + P('kidney', 315, 198, .85));
    s += I(4, csvText(180, 238, f.cap.split('\n'), {fs:15, a:'middle', lh:19}));
    return e5pFoot(e5pOne(264, 0, s), f.foot);
  };

  /* Central line: the line rests in the big vein above the heart; capped, or open and pulling in air */
  CSV_DRAW['e5-central-lines'] = function(f){
    return e5pFoot(e5pTwo(f, 204, [0, 1], function(x, i, d){
      function bub(q){ return D(q[0], q[1], q[2], 'e5p-white') + ring(q[0], q[1], q[2], 'e5p-hline', 2.2); }
      var L = 'M124 66 C104 66 68 60 68 88 V124', s = R(53.5, 30, 29, 112, 'e5p-deep', 0) + R(56, 30, 24, 112, 'e5p-soft', 0);
      s += P('heart', 88, 178, 1.66) + N(L, 'e5p-line', 10) + N(L, 'e5p-wline', 5.5);
      s += R(120, 56, 20, 20, 'e5p-deep', 3) + (i ? '' : R(138, 53, 14, 26, 'e5p-teal', 4));
      s = I(d + 1, s, at(x, 0)) + I(d + 1, T(x + 28, 62, f.vein) + T(x + (i ? 142 : 134), i ? 104 : 98, (i ? f.b : f.a).lab, {c:i ? 'csv-tc' : 'csv-th'}));
      if (i) s += I(d + 2, A(166, 66, 143, 66, 'e5p-amber', 8) + J([[158, 46, 5], [144, 42, 4], [160, 86, 4], [104, 65, 4.5], [84, 64, 4.5], [70, 78, 4.5], [68, 98, 4.5], [68, 118, 4.5], [72, 168, 9], [96, 176, 13], [84, 196, 7]], bub), at(x, 0));
      return s;
    }), f.foot, 1);
  };

  /* Breathing tube: windpipe, too deep (the client's right lung is on the viewer's left), or the food pipe; CO2 trace on top */
  CSV_DRAW['e5-et-tube'] = function(f){
    return e5pFoot(e5pThree(f.cols, 218, [0, 1, 1], function(x, i, d){
      var LL = 'M26 134 C12 140 6 164 7 188 C8 200 18 200 28 194 C36 190 38 182 38 172 V146 C38 136 34 131 26 134 Z', s = '';
      s += R(7, 38, 98, 34, 'e5p-white', 8) + N(i === 2 ? 'M48 62 H98' : 'M48 62 H53 L56 46 H66 L68 62 H76 L79 46 H89 L91 62 H98', i === 2 ? 'e5p-hline' : 'e5p-tline', 3);
      s += tube('M62 84 V200 C62 208 66 212 72 214', 7, 'e5p-softs');
      s += G(at(72, i === 2 ? 220 : 223) + ' scale(' + (i === 2 ? 1.4 : .9) + ')', S('M-14 -8 C-6 -16 16 -16 18 0 C20 14 0 16 -10 10 C-18 6 -20 -2 -14 -8 Z', i === 2 ? 'e5p-amber' : 'e5p-deep'));
      function lung(on){ return S(LL, on ? 'e5p-teal' : 'e5p-white') + (on ? '' : N(LL, 'e5p-hline', 2.6)); }
      s += lung(i < 2) + G('translate(112 0) scale(-1 1)', lung(!i));
      if (i === 2) s += I(d + 2, N('M62 78 V170', 'e5p-sline e5p-ambers', 5.5));
      s += J([['e5p-line', 13], ['e5p-wline', 8]], function(q){ return N('M42 84 V136 M42 136 L27 158 M42 136 C58 140 70 146 84 158', q[0], q[1]); });
      if (i < 2) s += I(d + 2, N(i ? 'M42 78 V134 L29 154' : 'M42 78 V122', 'e5p-sline ' + (i ? 'e5p-ambers' : 'e5p-teals'), 5.5));
      return I(d + 1, s, at(x, 0)) + T(x + 28, 60, f.co2);
    }), f.foot);
  };

  /* CPR: the chest seen from the side, pushed down and let up; then the AED and its pads */
  CSV_DRAW['e5-cpr-aed'] = function(f){
    return e5pFoot(e5pThree(f.cols, 170, [0, 0, 0], function(x, i, d){
      var s = '', y = i ? 0 : 20;
      if (i === 2) {
        s = S('M42 44 H70 V56 C92 58 100 66 100 82 V136 H12 V82 C12 66 20 58 42 56 Z', 'e5p-teal') + G('rotate(-18 34 82)', R(24, 72, 20, 24, 'e5p-white', 5)) + G('rotate(12 80 112)', R(70, 100, 20, 24, 'e5p-white', 5));
        s += N('M34 94 C32 130 40 140 46 156 M80 122 C80 140 70 144 66 156', 'e5p-line', 3) + R(26, 150, 60, 40, 'e5p-deep', 8) + G(at(56, 170) + ' scale(.5)', S('M0 28 C-19 15 -29 4 -29 -8 C-29 -19 -21 -26 -13 -26 C-7 -26 -2 -22 0 -17 C2 -22 7 -26 13 -26 C21 -26 29 -19 29 -8 C29 4 19 15 0 28 Z', 'e5p-white') + S('M4 -14 L-11 5 H-2 L-6 20 L11 0 H1 Z', 'e5p-amber'));
        return I(d + 1, s, at(x, 0));
      }
      var top = i ? 'M8 124 C20 112 92 112 104 124' : 'M8 124 C22 112 34 116 40 132 C46 140 66 140 72 132 C78 116 90 112 104 124';
      s += S(top + ' V168 C104 178 96 180 88 180 H24 C16 180 8 178 8 168 Z', 'e5p-white') + N(top + ' V168 C104 178 96 180 88 180 H24 C16 180 8 178 8 168 Z') + N('M4 188 H108', 'e5p-line', 5);
      s += G(at(56, i ? 149 : 158) + ' scale(' + (i ? '.95 .92' : '1.05 .5') + ')', S('M0 28 C-19 15 -29 4 -29 -8 C-29 -19 -21 -26 -13 -26 C-7 -26 -2 -22 0 -17 C2 -22 7 -26 13 -26 C21 -26 29 -19 29 -8 C29 4 19 15 0 28 Z', 'e5p-teal'));
      s += G(at(0, y), N('M32 42 L52 98 M80 42 L60 98', 'e5p-sline e5p-teals', 12) + R(40, 94, 32, 10, 'e5p-deep', 5) + R(43, 103, 26, 9, 'e5p-teal', 4.5));
      s += i ? A(96, 88, 96, 60, 'e5p-deep', 7) + A(15, 150, 28, 150, 'e5p-deep', 6) + A(97, 150, 84, 150, 'e5p-deep', 6) : A(96, 62, 96, 92, 'e5p-deep', 7) + A(29, 158, 13, 158, 'e5p-deep', 6) + A(83, 158, 99, 158, 'e5p-deep', 6);
      return I(d + 1, s, at(x, 0));
    }), f.foot);
  };

  /* Rhabdo: a torn muscle spills into the blood; one part clogs the kidney, the other reaches the heart */
  CSV_DRAW['e5-rhabdo'] = function(f){
    function rod(y){ return R(70, y, 220, 20, 'e5p-teal', 10) + N('M100 ' + (y + 3) + ' V' + (y + 17) + ' M122 ' + (y + 3) + ' V' + (y + 17) + ' M238 ' + (y + 3) + ' V' + (y + 17) + ' M260 ' + (y + 3) + ' V' + (y + 17), 'e5p-wline', 2); }
    var m = [[160, 74], [176, 88], [198, 80], [168, 104], [150, 98], [190, 108]], k = [[186, 70], [206, 96], [178, 116], [160, 118], [148, 82]], s = '';
    s += I(1, rod(38) + S('M80 60 H150 L142 66 L156 72 L146 82 H80 C66 82 66 60 80 60 Z M280 60 H212 L220 67 L206 73 L216 82 H280 C294 82 294 60 280 60 Z', 'e5p-amber') + T(180, 28, f.top, {fs:16, c:'csv-tc'}));
    s += I(2, R(4, 126, 352, 34, 'e5p-teal', 0) + T(16, 148, f.blood, {a:'start', c:'csv-tw'}));
    function my(q){ return D(q[0], q[1], 5.5, 'e5p-white') + D(q[0], q[1], 4.5, 'e5p-amber'); }
    function kk(q){ return '<rect x="' + (q[0] - 5) + '" y="' + (q[1] - 5) + '" width="10" height="10" rx="2" transform="rotate(45 ' + q[0] + ' ' + q[1] + ')" class="e5p-gold"/>'; }
    s += I(3, J(m, my) + J(k, kk) + J([[90, 138], [112, 148], [134, 136], [158, 147], [226, 138]], my) + J([[180, 140], [204, 148], [250, 148], [276, 137], [302, 147]], kk));
    s += I(4, A(76, 166, 76, 192, 'e5p-amber', 8) + A(274, 166, 274, 192, 'e5p-gold', 8));
    s += I(5, N('M92 238 C106 240 108 250 108 262', 'e5p-sline e5p-ambers', 7) + P('kidney', 74, 234, 1.3) + J([[62, 218], [76, 212], [58, 236], [70, 230], [80, 246], [66, 252], [82, 224]], my) + P('drop', 108, 282, .42, {c:'e5p-amber'}));
    s += I(5, P('heart', 274, 236, 1.25) + J([[250, 224], [264, 214], [286, 216], [298, 228], [276, 240]], kk));
    s += I(6, T(92, 318, f.a.t, {fs:16, c:'csv-tc'}) + csvText(92, 338, f.a.cap.split('\n'), {fs:15, a:'middle', lh:18}) + T(270, 318, f.b.t, {fs:16, c:'csv-tc'}) + csvText(270, 338, f.b.cap.split('\n'), {fs:15, a:'middle', lh:18}));
    return e5pFoot(e5pOne(366, 0, s), f.foot);
  };

  /* Malignant hyperthermia: gas pedal down and a tight, hot muscle; brake down and a loose one */
  CSV_DRAW['e5-malignant-hyperthermia'] = function(f){
    function pedal(x, y, w, h, c, on){ return S('M' + (x - 4) + ' 118 H' + (x + 4) + ' V' + (y + 6) + ' H' + (x - 4) + ' Z', 'e5p-muted') + R(x - w / 2, y, w, h, c, 7) + J([1, 2, 3], function(q){ return N('M' + (x - w / 2 + 7) + ' ' + (y + q * h / 4) + ' H' + (x + w / 2 - 7), 'e5p-wline', 2.6); }); }
    return e5pFoot(e5pTwo(f, 204, [1, 0], function(x, i, d){
      var s = i ? N('M12 74 H160', 'e5p-sline e5p-softs', 8) + S('M20 74 C46 54 126 54 152 74 C126 94 46 94 20 74 Z', 'e5p-teal') + N('M50 74 H122 M62 66 H110 M62 82 H110', 'e5p-wline', 2.2)
        : N('M12 78 H160', 'e5p-sline e5p-softs', 8) + S('M42 78 C44 34 128 34 130 78 C128 116 44 116 42 78 Z', 'e5p-amber') + N('M58 78 H114 M62 64 H110 M62 92 H110', 'e5p-wline', 2.2) + P('fire', 24, 58, .52, {c:'e5p-amber'}) + P('fire', 148, 58, .52, {c:'e5p-amber'});
      s += R(12, 118, 148, 5, 'e5p-deep', 2) + pedal(54, i ? 156 : 146, 50, 32, i ? 'e5p-teal' : 'e5p-muted') + pedal(122, i ? 142 : 154, 26, 48, i ? 'e5p-muted' : 'e5p-amber');
      s += i ? A(16, 146, 16, 184, 'e5p-teal', 8) : A(152, 148, 152, 190, 'e5p-amber', 8);
      return I(d + 1, s, at(x, 0)) + T(x + 54, 222, f.brake, {c:i ? 'csv-th' : 'csv-tb'}) + T(x + 122, 222, f.gas, {c:i ? 'csv-tb' : 'csv-tc'});
    }), f.foot);
  };

  /* Vasopressors: the heart pumps into a wide floppy hose, or a tighter one, toward the brain and kidney */
  CSV_DRAW['e5-vasopressors'] = function(f){
    return e5pFoot(stack(f, 112, [1, 0], function(i, d){
      var top = i ? 'M62 44 H226' : 'M62 40 C80 18 98 24 116 22 C140 18 156 30 178 22 C198 16 212 24 226 34', bot = i ? 'V70 H62' : 'V80 C212 96 200 90 180 94 C160 102 140 90 118 96 C98 100 78 96 62 74', s = '';
      s += S(top + ' ' + bot + ' Z', i ? 'e5p-teal' : 'e5p-soft') + N(top + ' M226 ' + (i ? 70 : 80) + ' ' + bot.replace(/^V\d+/, i ? '' : ''), i ? 'e5p-line' : 'e5p-hline', 4);
      s += P('heart', 40, 58, .95);
      s += i ? J([96, 146, 196], function(q){ return A(q, 12, q, 38, 'e5p-deep', 8) + A(q, 102, q, 76, 'e5p-deep', 8); }) + N('M84 57 H206', 'e5p-wline', 3) + N('M198 50 L207 57 L198 64', 'e5p-wline', 3) : A(92, 58, 116, 58, 'e5p-deep', 5) + A(156, 58, 176, 58, 'e5p-deep', 4);
      s += i ? A(234, 48, 284, 34, 'e5p-teal', 9) + A(234, 66, 284, 80, 'e5p-teal', 9) : P('drop', 240, 74, .22) + P('drop', 246, 92, .22);
      return s + P('brain', 314, 32, .85, {c:i ? 'e5p-teal' : 'e5p-muted'}) + P('kidney', 314, 84, .75, {c:i ? 'e5p-teal' : 'e5p-muted'});
    }), f.foot, 1);
  };

  /* Polypharmacy: three cooks drop medicines in one pot; the nurse asks what is still needed */
  CSV_DRAW['e5-polypharmacy'] = function(f){
    var s = I(1, T(130, 27, f.cooks, {fs:16, c:'csv-tc'}) + J([50, 130, 210], function(x){
      return P('person', x, 91, .9) + G(at(0, 6), S('M' + (x - 12) + ' 62 V50 C' + (x - 22) + ' 46 ' + (x - 15) + ' 34 ' + (x - 7) + ' 38 C' + (x - 4) + ' 32 ' + (x + 4) + ' 32 ' + (x + 7) + ' 38 C' + (x + 15) + ' 34 ' + (x + 22) + ' 46 ' + (x + 12) + ' 50 V62 Z', 'e5p-cell'));
    }));
    s += I(2, A(56, 126, 76, 150, 'e5p-amber', 6) + A(130, 126, 130, 150, 'e5p-amber', 6) + A(204, 126, 184, 150, 'e5p-amber', 6) + P('pill', 40, 142, .5) + P('tablet', 154, 138, .55, {c:'e5p-amber'}) + P('pill', 222, 142, .5, {c:'e5p-amber'}));
    s += I(3, N('M36 192 H22 V210 H38 M224 192 H238 V210 H222', 'e5p-line', 6) + S('M36 176 H224 V232 C224 250 212 258 196 258 H64 C48 258 36 250 36 232 Z', 'e5p-deep') + '<ellipse cx="130" cy="176" rx="94" ry="17" class="e5p-gold"/><ellipse cx="130" cy="176" rx="94" ry="17" class="e5p-line" style="stroke-width:5"/>');
    s += I(4, P('pill', 78, 176, .42) + P('tablet', 112, 181, .5) + P('pill', 146, 172, .42) + P('tablet', 180, 177, .5) + T(130, 226, f.soup, {fs:16, c:'csv-tw'}));
    s += I(5, S('M264 62 H342 Q350 62 350 70 V124 Q350 132 342 132 H318 L304 148 V132 H264 Q256 132 256 124 V70 Q256 62 264 62 Z', 'e5p-cell') + T(303, 84, f.ask) + P('nurse', 304, 196, 1.15) + T(304, 252, f.nurse, {c:'csv-th'}));
    return e5pFoot(e5pOne(270, 0, s), f.foot);
  };

  /* Falls: slices of cheese; the arrow passes when every hole lines up, and stops at a plugged one */
  CSV_DRAW['e5-falls'] = function(f){
    var X = [40, 120, 200, 280], H = [[[12, 29, 4], [33, 70, 4.5]], [[11, 74, 4.5], [32, 24, 4.5]], [[12, 29, 4.5], [34, 70, 3.5], [12, 75, 3.5]], [[32, 24, 4], [11, 74, 4.5]]];
    return stack(f, 134, [1, 0], function(i, d){
      var p = i ? f.b : f.a, s = '';
      s += J(X, function(x, k){
        return S('M' + x + ' 20 L' + (x + 44) + ' 10 V80 L' + x + ' 90 Z', 'e5p-gold') + N('M' + x + ' 20 L' + (x + 44) + ' 10 V80 L' + x + ' 90 Z', 'e5p-hline', 2.6) + J(H[k], function(q){ return D(x + q[0], q[1] - 1, q[2], 'e5p-hotbg'); }) + '<ellipse cx="' + (x + 22) + '" cy="50" rx="11" ry="13" class="' + (i && k === 2 ? 'e5p-teal' : 'e5p-hotbg') + '"/>' + (i && k === 2 ? N('M' + (x + 16) + ' 50 l5 6 l8 -12', 'e5p-wline', 3) : '');
      });
      var c = i ? 'e5p-deep' : 'e5p-ink', seg = [[8, 62], [87, 142], [167, 222], [247, 302]].slice(0, i ? 2 : 4);
      s += I(d + 2, J(seg, function(q){ return R(q[0], 46, q[1] - q[0], 8, c, 3); }) + (i ? A(167, 50, 194, 50, c, 8) : A(327, 50, 350, 50, c, 8)));
      return s + J(X, function(x, k){ return T(x + 22, 108, p.labs[k], {c:i && k === 2 ? 'csv-th' : 'csv-tb'}); });
    });
  };

  /* Normal aging: the same old car, slower but driving, or stopped and smoking */
  CSV_DRAW['e5-normal-aging'] = function(f){
    return e5pFoot(e5pTwo(f, 156, [0, 1], function(x, i, d){
      var s = N('M8 162 H164', 'e5p-mline', 4) + P('car', i ? 80 : 86, 118, 2);
      s += i ? D(136, 94, 9, 'e5p-muted') + D(146, 78, 12, 'e5p-muted') + D(137, 60, 9, 'e5p-muted') + D(150, 48, 6, 'e5p-muted') + P('warn', 66, 56, .72) + N('M144 116 L152 110 M146 126 H156 M144 136 L152 142', 'e5p-hline', 3.5)
        : '<ellipse cx="60" cy="122" rx="10" ry="5" class="e5p-onblood" style="opacity:.45"/><ellipse cx="90" cy="128" rx="13" ry="5" class="e5p-onblood" style="opacity:.45"/><ellipse cx="122" cy="121" rx="7" ry="4" class="e5p-onblood" style="opacity:.45"/>' + A(66, 58, 106, 58, 'e5p-deep', 8);
      return I(d + 1, s, at(x, 0));
    }), f.foot);
  };

  /* Palliative care and hospice: a treatment lane and a comfort lane; one ends, comfort widens and goes on */
  CSV_DRAW['e5-palliative-hospice'] = function(f){
    var s = I(0, S('M212 4 H338 Q356 4 356 22 V214 Q356 232 338 232 H212 Z', 'e5p-soft'));
    s += I(1, T(108, 34, f.a, {fs:17, c:'csv-th'}) + T(284, 34, f.b, {fs:17, c:'csv-th'}));
    s += I(4, G(at(322, 74), S('M-22 0 A22 22 0 0 1 22 0 Z', 'e5p-gold') + J([-60, -20, 20, 60], function(a){ return '<rect x="-2" y="-36" width="4" height="9" rx="2" transform="rotate(' + a + ')" class="e5p-gold"/>'; })));
    s += I(1, S('M4 74 H176 C190 74 196 84 202 113 H4 Z', 'e5p-deep') + T(18, 99, f.treat, {fs:16, a:'start', c:'csv-tw'}) + P('car', 150, 94, .62, {c:'e5p-soft'}));
    s += I(2, S('M4 117 H196 C212 117 210 74 232 74 H356 V160 H4 Z', 'e5p-teal') + T(18, 144, f.comfort, {fs:16, a:'start', c:'csv-tw'}) + N('M106 139 H116 M182 139 H192', 'e5p-wline', 3) + P('heart', 150, 139, .5, {c:'e5p-white'}) + P('heart', 280, 117, 1, {c:'e5p-white'}) + N('M222 117 H238 M322 117 H338', 'e5p-wline', 3));
    s += I(5, csvText(108, 188, f.acap.split('\n'), {fs:15, a:'middle', lh:19}) + csvText(284, 188, f.bcap.split('\n'), {fs:15, a:'middle', lh:19}));
    return e5pFoot(e5pOne(228, 0, s), f.foot);
  };

  /* Elder abuse: smoke from four clues rises to a detector, which sounds before any flames */
  CSV_DRAW['e5-elder-abuse'] = function(f){
    var s = I(0, R(120, 14, 120, 7, 'e5p-deep', 3)) + I(3, S('M136 21 H224 L212 48 C208 56 152 56 148 48 Z', 'e5p-cell') + N('M164 34 H196 M168 42 H192', 'e5p-line', 3) + D(207, 32, 4, 'e5p-amber') + N('M130 54 C124 48 122 38 124 30 M230 54 C236 48 238 38 236 30 M120 62 C111 52 109 38 112 28 M240 62 C249 52 251 38 248 28', 'e5p-hline', 3.5));
    s += I(4, T(58, 82, f.l) + T(302, 82, f.r, {c:'csv-th'}));
    s += I(2, N('M152 132 C140 118 164 106 154 92 C148 82 160 76 160 68 M180 132 C168 116 192 104 182 90 C176 80 186 74 182 66 M208 132 C196 118 218 106 208 92 C202 82 208 76 204 68', 'e5p-mline', 5));
    function icon(k){ return k === 0 ? P('chart', 0, 0, .6) : k === 1 ? P('plate', 0, 0, .6, {c:'e5p-soft'}) : k === 2 ? R(-17, -10, 34, 21, 'e5p-teal', 4) + D(0, .5, 6, 'e5p-white') + D(-11, .5, 2, 'e5p-white') + D(11, .5, 2, 'e5p-white') : P('bubble', 0, 0, .58); }
    s += J(f.clues, function(t, k){ var x = 12 + (k % 2) * 172, y = 136 + (k > 1 ? 66 : 0); return I(k, R(x, y, 164, 58, 'e5p-white', 12) + G(at(x + 27, y + 29), icon(k)) + T(x + 52, y + 25, t, {a:'start'})); });
    return e5pFoot(e5pOne(264, 0, s), f.foot);
  };

  /* The last days: a house at night, its edge windows and kitchen dark, one light still on */
  CSV_DRAW['e5-dying-postmortem'] = function(f){
    function win(x, y, w, h, on){ return R(x, y, w, h, on ? 'e5p-gold' : 'e5p-onpus', 4) + N('M' + (x + w / 2) + ' ' + y + ' V' + (y + h) + ' M' + x + ' ' + (y + h / 2) + ' H' + (x + w), 'e5p-tline', 3); }
    var s = I(0, P('moon', 312, 44, .85, {c:'e5p-gold'}) + J([[34, 40, .2], [84, 66, .15], [252, 34, .17], [116, 28, .14]], function(q){ return P('star', q[0], q[1], q[2], {c:'e5p-gold'}); }));
    s += G(at(-10, 0), I(1, S('M180 40 L268 112 H252 V236 H108 V112 H92 Z', 'e5p-teal') + N('M92 112 L180 40 L268 112', 'e5p-line', 6) + R(18, 236, 344, 5, 'e5p-deep', 2) + R(164, 186, 32, 50, 'e5p-onpus', 4) + D(189, 212, 2.5, 'e5p-gold')));
    s += G(at(-10, 0), I(2, win(118, 126, 28, 36) + win(214, 126, 28, 36) + win(210, 184, 34, 32)) + I(3, D(180, 114, 31, 'e5p-soft') + win(162, 94, 36, 40, 1)));
    s += I(4, e5pPoint(48, 138, f.edge, 87, 144, 107, 144) + e5pPoint(301, 190, f.kit, 250, 198, 235, 200) + e5pPoint(308, 92, f.last, 262, 94, 190, 110, {c:'csv-th'}));
    return e5pFoot(e5pOne(254, 0, s), f.foot);
  };

  /* Levels of evidence: a pyramid, strongest at the top */
  CSV_DRAW['e5-evidence-levels'] = function(f){
    var y0 = 14, h = 68, hw = function(y){ return (y - y0) * .285 + 2; }, s = '';
    s += J(f.rows, function(r, i){
      var y = y0 + i * h, a = hw(y), b = hw(y + h - 5), t = r.t.split('\n'), c = r.c.split('\n'), ty = y + h / 2 + 3 - ((t.length + c.length) * 18.5) / 2 + 12;
      return I((3 - i) * 2, S('M' + (96 - a) + ' ' + y + ' H' + (96 + a) + ' L' + (96 + b) + ' ' + (y + h - 5) + ' H' + (96 - b) + ' Z', i ? (i === 3 ? 'e5p-muted' : 'e5p-teal') : 'e5p-deep')) + I((3 - i) * 2 + 1, csvText(192, ty, t, {fs:16, c:'csv-th', lh:18.5}) + csvText(192, ty + t.length * 18.5, c, {fs:15, lh:18}) + N('M' + (100 + hw(y + h / 2)) + ' ' + (y + 34) + ' H184', 'e5p-lead'));
    });
    s += I(8, P('star', 96, 60, .36, {c:'e5p-white'}));
    s += I(5, J([[78, 118], [114, 118]], function(q){ return P('person', q[0], q[1], .5, {c:'e5p-white'}); }) + N('M96 98 V134', 'e5p-wline', 2.5));
    s += I(3, J([56, 76, 96, 116, 136], function(x){ return P('person', x, 186, .34, {c:'e5p-white'}); }));
    s += I(1, P('person', 78, 252, .6, {c:'e5p-white'}) + P('bubble', 116, 248, .52, {c:'e5p-white'}));
    return e5pFoot(e5pOne(284, 0, s), f.foot);
  };

  /* Quantitative and qualitative: count the meals, or sit down and listen */
  CSV_DRAW['e5-qual-quant'] = function(f){
    return e5pFoot(e5pTwo(f, 190, [0, 0], function(x, i, d){
      var s = '';
      if (!i) s = R(22, 42, 128, 104, 'e5p-white', 10) + J([[42, 24], [68, 42], [94, 58], [120, 76]], function(q, k){ return R(q[0], 136 - q[1], 18, q[1], k === 3 ? 'e5p-deep' : 'e5p-teal', 3); }) + N('M32 52 V136 H142') + J([32, 68, 104, 140], function(q){ return P('plate', q, 172, .5); });
      else s = P('bubble', 48, 68, 1.12, {c:'e5p-white'}) + N('M28 50 H68 M28 61 H68 M28 72 H52', 'e5p-tline', 4) + G('translate(172 0) scale(-1 1)', P('bubble', 48, 84, 1.05, {c:'e5p-deep'})) + P('heart', 124, 77, .5, {c:'e5p-white'}) + P('person', 36, 156, 1) + P('person', 136, 156, 1, {c:'e5p-deep'}) + R(58, 164, 56, 6, 'e5p-deep', 2) + R(83, 168, 6, 20, 'e5p-deep', 1) + P('cup', 86, 155, .26);
      return I(d + 1, s, at(x, 0)) + T(x + 86, 210, (i ? f.b : f.a).lab, {fs:16, c:'csv-th'});
    }), f.foot);
  };

  /* Sensitivity and specificity: the same crowd; a wide net catches extra people, a small one misses someone */
  CSV_DRAW['e5-sensitivity-specificity'] = function(f){
    var SICK = [[60, 82], [92, 72], [90, 106], [130, 138]], WELL = [[54, 141], [142, 98], [94, 148], [18, 50], [157, 46], [44, 196], [104, 200], [152, 190], [17, 170]];
    function who(q, c){ return P('person', q[0], q[1], .42, {c:c}); }
    var out = e5pTwo(f, 194, [0, 0], function(x, i, d){
      var c = i ? [80, 90, 47, 38] : [94, 108, 70, 62], s = '<ellipse cx="' + c[0] + '" cy="' + c[1] + '" rx="' + c[2] + '" ry="' + c[3] + '" class="e5p-white"/>', g = '';
      for (var k = -3; k < 4; k++) { var u = k / 4, v = Math.sqrt(1 - u * u); g += 'M' + (c[0] + u * c[2]) + ' ' + (c[1] - v * c[3]) + ' V' + (c[1] + v * c[3]) + ' M' + (c[0] - v * c[2]) + ' ' + (c[1] + u * c[3]) + ' H' + (c[0] + v * c[2]) + ' '; }
      s += N(g, 'e5p-sline e5p-softs', 1.6) + '<ellipse cx="' + c[0] + '" cy="' + c[1] + '" rx="' + c[2] + '" ry="' + c[3] + '" class="e5p-line" style="stroke-width:4"/>' + N(i ? 'M74 129 L70 216' : 'M76 170 L70 216', 'e5p-line', 7);
      return I(d + 1, s, at(x, 0)) + I(d + 2, J(SICK, function(q){ return who(q, 'e5p-amber'); }) + J(WELL, function(q){ return who(q, 'e5p-teal'); }) + (i ? ring(130, 137, 18, 'e5p-ring') : ''), at(x, 0)) + (i ? T(x + 134, 172, f.b.lab, {c:'csv-tc'}) : '');
    });
    var y = out.h + 14;
    out.s += who([110, y], 'e5p-amber') + T(128, y + 5, f.sick, {a:'start', c:'csv-tm'}) + who([200, y], 'e5p-teal') + T(218, y + 5, f.well, {a:'start', c:'csv-tm'});
    return e5pFoot({h:y + 14, s:out.s}, f.foot);
  };

  /* Research ethics: the IRB gate stands between a study plan and the ride */
  CSV_DRAW['e5-research-ethics'] = function(f){
    var s = I(0, R(12, 156, 336, 5, 'e5p-deep', 2)) + I(1, P('chart', 52, 108, 1.2) + T(52, 180, f.plan));
    s += I(2, A(86, 112, 112, 112, 'e5p-deep', 8));
    s += I(3, R(124, 48, 9, 108, 'e5p-deep', 2) + R(205, 48, 9, 108, 'e5p-deep', 2) + R(116, 26, 106, 34, 'e5p-deep', 8) + T(169, 49, f.irb, {fs:18, c:'csv-tw'}) + R(133, 114, 72, 12, 'e5p-amber', 0) + N('M146 125 L152 115 M166 125 L172 115 M186 125 L192 115', 'e5p-wline', 4) + D(169, 82, 9, 'e5p-teal') + S('M150 114 C150 98 158 94 169 94 C180 94 188 98 188 114 Z', 'e5p-teal') + S('M157 78 C157 66 181 66 181 78 H187 V81 H157 Z', 'e5p-deep'));
    s += I(4, N('M240 90 V154 M262 62 V154 M284 98 V154 M306 128 V154 M328 98 V154', 'e5p-mline', 3.5) + N('M226 128 C240 98 246 58 264 58 C286 58 288 128 306 128 C322 128 324 98 346 92', 'e5p-line', 5) + G(at(265, 53), S('M-20 -16 H18 C22 -12 23 -8 22 -2 H-20 Z', 'e5p-teal') + J([-10, 6], function(q){ return D(q, -24, 5, 'e5p-teal') + N('M' + (q - 5) + ' -15 L' + (q - 7) + ' -32 M' + (q + 5) + ' -15 L' + (q + 7) + ' -32', 'e5p-tline', 3); }) + D(-11, 0, 4, 'e5p-deep') + D(12, 0, 4, 'e5p-deep')) + T(290, 180, f.ride));
    s += J(f.checks, function(t, k){ var x = 40 + (k % 2) * 160, y = 208 + (k > 1 ? 32 : 0); return I(5 + k, P('check', x, y, .46) + T(x + 20, y + 5, t, {a:'start', fs:16})); });
    return e5pFoot(e5pOne(260, 0, s), f.foot);
  };

  /* MODS: organs as dominoes, each leaning on the next */
  CSV_DRAW['e5-mods'] = function(f){
    var X = [96, 157, 218, 279, 340], ANG = [45.4, 38.7, 28.4, 14.8, 0], O = ['lungs', 'kidney', 'liver', 'brain', 'drop'];
    var s = I(0, R(12, 170, 336, 6, 'e5p-deep', 3)) + I(1, T(16, 34, f.push, {a:'start', fs:16, c:'csv-tc'}) + A(50, 48, 99, 101, 'e5p-amber', 10));
    s += J(X, function(x, k){ return I(k * 2 + 2, R(-36, -96, 36, 96, k === 4 ? 'e5p-teal' : 'e5p-amber', 6) + G(at(-18, -62), P(O[k], 0, 0, .5, {c:'e5p-white'})) + N('M-28 -34 H-8', 'e5p-wline', 2.5), at(x, 170, ' rotate(' + ANG[k] + ')')); });
    s += J(f.labs, function(t, k){ return T(X[k] - 18, 198, t); });
    return e5pFoot(e5pOne(208, 0, s), f.foot, 1);
  };

  /* Medication reconciliation: the moves, and the two lists lined up */
  CSV_DRAW['e5-med-reconciliation'] = function(f){
    var s = I(0, P('house', 36, 42, .85) + P('hospital', 132, 42, .85) + P('bed', 228, 42, .85) + P('house', 324, 42, .85) + J([66, 162, 260], function(x, k){ return A(x, 42, x + 36, 42, 'e5p-deep', 7); }) + J(f.moves, function(t, k){ return T(84 + k * 97, 88, t); }));
    s += I(2, R(14, 120, 114, 154, 'e5p-white', 10) + T(71, 142, f.a, {c:'csv-th'})) + I(3, R(232, 120, 114, 154, 'e5p-white', 10) + T(289, 142, f.b, {c:'csv-th'}));
    var y = [168, 208, 248], m = [function(x, y){ return P('pill', x, y, .62); }, function(x, y){ return P('inhaler', x, y, .55); }, function(x, y){ return P('tablet', x, y, .72); }];
    s += J(m, function(q, k){ return I(4 + k, q(71, y[k]) + (k === 0 ? q(289, y[k]) : k === 1 ? '<rect x="270" y="192" width="38" height="32" rx="8" class="e5p-ring"/>' : q(270, y[k]) + q(308, y[k])) + N('M134 ' + (y[k] + 10) + ' H226', k ? 'e5p-hline' : 'e5p-tline', 3) + T(180, y[k] + 2, f.tags[k], {fs:16, c:k ? 'csv-tc' : 'csv-th'})); });
    return e5pFoot(e5pOne(278, 0, s), f.foot);
  };

  /* Autonomic: gas pedal or brake, and what the eye, heart and gut do */
  CSV_DRAW['e5-autonomic'] = function(f){
    return e5pFoot(e5pTwo(f, 236, [0, 0], function(x, i, d){
      var p = i ? f.b : f.a, w = i ? 60 : 30, h = i ? 34 : 52, c = i ? 'e5p-teal' : 'e5p-deep', cx = 60, y = i ? 50 : 40;
      var s = R(cx - 4, 30, 8, 24, 'e5p-muted', 0) + R(cx - w / 2, y, w, h, c, 7) + J([1, 2, 3], function(q){ return N('M' + (cx - w / 2 + 7) + ' ' + (y + q * h / 4) + ' H' + (cx + w / 2 - 7), 'e5p-wline', 2.6); }) + A(cx + w / 2 + 14, 46, cx + w / 2 + 14, 84, c, 8);
      s += N('M14 102 H158', 'e5p-sline e5p-softs', 2);
      s += eye(36, 128, .56, i ? 6 : 16);
      s += P('heart', 36, 178, .72) + (i ? N('M64 192 H92 l3 -10 l4 16 l3 -6 H150', 'e5p-tline', 2.6) : N('M64 192 H70 l3 -10 l4 16 l3 -6 H88 l3 -10 l4 16 l3 -6 H106 l3 -10 l4 16 l3 -6 H124 l3 -10 l4 16 l3 -6 H150', 'e5p-tline', 2.6));
      s += P('gut', 36, 234, .6, {c:i ? 'e5p-teal' : 'e5p-muted'}) + (i ? N('M13 228 L8 234 L13 240 M59 228 L64 234 L59 240', 'e5p-line', 3) : '');
      return I(d + 1, s, at(x, 0)) + T(x + (i ? 118 : 106), 70, p.p, {a:'start', fs:16}) + I(d + 2, T(x + 70, 133, p.labs[0], {a:'start'}) + T(x + 70, 176, p.labs[1], {a:'start'}) + T(x + 72, 239, p.labs[2], {a:'start'}));
    }), f.foot);
  };

  /* Hormone feedback: little hormone coming up makes a big TSH signal; plenty makes a small one */
  CSV_DRAW['e5-hormone-feedback'] = function(f){
    return e5pFoot(e5pTwo(f, 230, [0, 0], function(x, i, d){
      var s = D(86, 76, 38, 'e5p-white') + ring(86, 76, 38, 'e5p-line', 3) + P('brain', 86, 77, .95);
      for (var k = -4; k < 5; k++) s += '<rect x="-1.5" y="-46" width="3" height="6" rx="1.5" transform="translate(86 76) rotate(' + k * 24 + ')" class="e5p-deep"/>';
      s += S('M80 212 C70 180 46 182 46 206 C46 226 58 236 68 232 C76 228 78 222 86 222 C94 222 96 228 104 232 C114 236 126 226 126 206 C126 182 102 180 92 212 C90 214 82 214 80 212 Z', 'e5p-teal');
      s += A(62, 116, 62, 182, 'e5p-deep', i ? 5 : 17) + A(110, 182, 110, 116, 'e5p-teal', i ? 17 : 5);
      return I(d + 1, s, at(x, 0)) + T(x + 21, 154, f.tsh, {fs:i ? 15 : 17}) + T(x + 148, 154, f.t4, {fs:i ? 17 : 15, c:'csv-th'}) + T(x + 86, 252, f.gland);
    }), f.foot);
  };

  /* Breathing: the diaphragm goes down and the chest grows, or it rises and the lungs spring back */
  CSV_DRAW['e5-breathing-mechanics'] = function(f){
    return e5pFoot(e5pTwo(f, 214, [0, 0], function(x, i, d){
      var W = i ? 58 : 70, lung = i ? 'M8 98 C26 80 48 112 50 172 C38 156 22 150 8 148 Z' : 'M8 94 C32 72 60 104 61 184 C44 174 24 169 8 168 Z';
      var s = S(i ? 'M46 82 C26 92 22 130 22 192 H24 C46 142 126 142 148 190 L150 192 C150 130 146 92 126 82 Z' : 'M40 78 C16 90 12 130 12 204 C46 170 126 170 160 204 C160 130 156 90 132 78 Z', 'e5p-white') + N(i ? 'M46 82 C26 92 22 130 22 192 M126 82 C146 92 150 130 150 192' : 'M40 78 C16 90 12 130 12 204 M132 78 C156 90 160 130 160 204', 'e5p-line', 3.5);
      s += J([1, -1], function(q){ return G(at(86, 0) + ' scale(' + q + ' 1)', S(lung, 'e5p-teal') + N('M0 92 L16 108', 'e5p-line', 7)); }) + R(80, 40, 12, 56, 'e5p-deep', 4);
      s += N(i ? 'M24 190 C46 142 126 142 148 190' : 'M14 202 C46 170 126 170 158 202', 'e5p-line', 9);
      s += i ? A(108, 76, 108, 40, 'e5p-deep', 9) + A(86, 196, 86, 168, 'e5p-teal', 9) : A(108, 40, 108, 74, 'e5p-deep', 9) + A(86, 188, 86, 219, 'e5p-teal', 9);
      return I(d + 1, s, at(x, 0)) + T(x + 86, 237, f.dia);
    }), f.foot);
  };

  /* Blood cells: from the bone marrow into the vessel; a delivery, a guard and a repair */
  CSV_DRAW['e5-blood-cells'] = function(f){
    var s = I(0, R(62, 26, 236, 34, 'e5p-deep', 8) + J([[58, 30], [58, 56], [302, 30], [302, 56]], function(q){ return D(q[0], q[1], 17, 'e5p-deep'); }) + R(76, 31, 208, 24, 'e5p-soft', 8) + T(180, 48, f.bone));
    s += I(1, J([64, 180, 296], function(x){ return A(x, 80, x, 106, 'e5p-deep', 8); }));
    s += I(0, R(4, 112, 352, 96, 'e5p-soft', 0) + R(4, 112, 352, 6, 'e5p-deep', 0) + R(4, 202, 274, 6, 'e5p-deep', 0) + R(314, 202, 42, 6, 'e5p-deep', 0) + R(278, 202, 36, 7, 'e5p-bg', 0));
    s += I(2, R(18, 172, 92, 8, 'e5p-deep', 2) + S('M86 172 V146 H100 L112 160 V180 H86 Z', 'e5p-deep') + S('M92 151 H98 L105 160 H92 Z', 'e5p-white') + D(36, 184, 8, 'e5p-deep') + D(96, 184, 8, 'e5p-deep') + D(36, 184, 3, 'e5p-white') + D(96, 184, 3, 'e5p-white') + P('rbc', 52, 149, .92) + dots([[36, 136], [52, 129], [68, 136], [34, 154], [70, 154], [52, 149]], 5, 'e5p-oxy'));
    s += I(3, D(160, 160, 25, 'e5p-cell') + D(151, 152, 8, 'e5p-teal') + D(163, 149, 8, 'e5p-teal') + D(168, 161, 8, 'e5p-teal') + D(159, 169, 7, 'e5p-teal') + P('shield', 194, 160, .62) + P('bacteria', 226, 142, .5) + P('bacteria', 228, 178, .5, {rot:50}));
    s += I(4, J([[284, 200, 9], [298, 194, 10], [309, 202, 8], [294, 207, 8], [278, 186, 6], [316, 180, 6], [296, 174, 6], [270, 160, 6], [322, 150, 6]], function(q){ return S('M' + (q[0] - q[2]) + ' ' + q[1] + ' l' + q[2] * .5 + ' ' + -q[2] * .8 + ' l' + q[2] * .7 + ' ' + q[2] * .1 + ' l' + q[2] * .7 + ' ' + q[2] * .5 + ' l' + -q[2] * .3 + ' ' + q[2] * .8 + ' l' + -q[2] * .9 + ' ' + q[2] * .2 + ' Z', 'e5p-teal'); }));
    s += J(f.cols, function(c, k){ return I(5 + k, T(64 + k * 116, 230, c.t, {fs:16, c:'csv-th'}) + csvText(64 + k * 116, 249, c.c.split('\n'), {fs:15, a:'middle', lh:18})); });
    return e5pFoot(e5pOne(256, 0, s), f.foot);
  };

  /* Boundaries: the lifeguard's care goes one way across the line; three things that don't belong */
  CSV_DRAW['e5-boundaries'] = function(f){
    var s = I(0, R(4, 158, 150, 28, 'e5p-muted', 0) + S('M154 146 Q164 138 174 146 T194 146 T214 146 T234 146 T254 146 T274 146 T294 146 T314 146 T334 146 T356 146 V186 H154 Z', 'e5p-teal'));
    s += I(1, N('M48 98 L38 156 M100 98 L110 156 M44 122 H104 M41 140 H107', 'e5p-line', 5) + R(40, 92, 68, 8, 'e5p-deep', 3) + R(40, 52, 7, 44, 'e5p-deep', 3) + D(74, 40, 12, 'e5p-teal') + S('M61 38 C61 24 87 24 87 38 H97 V41 H61 Z', 'e5p-deep') + R(61, 54, 26, 40, 'e5p-teal', 10) + S('M80 84 H104 V116 H94 V94 H80 Z', 'e5p-teal') + S('M72 68 H76 V72 H80 V76 H76 V80 H72 V76 H68 V72 H72 Z', 'e5p-white'));
    s += I(2, D(272, 129, 12, 'e5p-deep') + N('M288 141 C294 118 312 118 324 138', 'e5p-line', 8) + N('M262 158 H318 M196 168 H222 M320 172 H342', 'e5p-wline', 3));
    s += I(3, '<path d="M160 28 V184" class="e5p-ring" style="stroke-width:3;stroke-dasharray:7 6"/>' + T(170, 38, f.line, {a:'start'})) + I(4, A(112, 66, 250, 112, 'e5p-deep', 11) + T(222, 80, f.care, {fs:17, c:'csv-th'}));
    s += I(5, R(4, 186, 352, 6, 'e5p-white', 0));
    var out = e5pOne(182, 0, s), y = 196;
    s = I(5, R(4, y, 352, 112, 'e5p-hotbg', 18)) + J(f.no, function(t, k){
      var x = 64 + k * 116, g = k === 0 ? R(-24, -14, 48, 29, 'e5p-amber', 5) + D(0, .5, 8, 'e5p-white') + D(-16, .5, 2.5, 'e5p-white') + D(16, .5, 2.5, 'e5p-white') : k === 1 ? P('lock', 0, -2, .8, {c:'e5p-amber'}) : P('phone', 0, 0, .8, {c:'e5p-amber'}) + P('person', 0, -4, .26, {c:'e5p-amber'});
      return I(6 + k, G(at(x, y + 36), g) + T(x, y + 80, t));
    });
    return e5pFoot({h:y + 114, s:out.s + s}, f.foot);
  };

  /* Interpreters: words pass through a clean window; a painted one stops some */
  CSV_DRAW['e5-interpreters'] = function(f){
    return e5pFoot(stack(f, 118, [0, 1], function(i, d){
      var B = [[34, 48], [58, 40], [82, 46]], s = P('nurse', 44, 62, 1.25) + P('person', 308, 62, 1.25, {c:'e5p-deep'});
      s += J(B, function(q){ return R(88, q[0] - 4, q[1], 8, 'e5p-teal', 4); });
      s += R(144, 12, 64, 94, 'e5p-white', 4);
      s += i ? S('M144 46 C156 52 166 44 178 49 C190 54 198 46 208 48 V12 H144 Z M144 72 C158 64 168 74 180 69 C192 64 200 72 208 69 V106 H144 Z', 'e5p-amber') : J(B, function(q){ return N('M154 ' + q[0] + ' H198', 'e5p-sline e5p-softs', 5); });
      s += N('M144 12 H208 V106 H144 Z', 'e5p-line', 5) + R(136, 104, 80, 7, 'e5p-deep', 3);
      s += I(d + 2, J(B, function(q, k){ return i && k !== 1 ? '<rect x="216" y="' + (q[0] - 4) + '" width="' + q[1] + '" height="8" rx="4" class="e5p-ring"/>' : A(216, q[0], 262, q[0], 'e5p-teal', 7); }));
      return s;
    }), f.foot);
  };
})();
