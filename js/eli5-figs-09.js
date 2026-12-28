/* Explain It pictures, batch 9: the drawings, no words (rules: ELI5-PICTURES-GUIDE.md) */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26000); }, 1000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }
(function(){
  var I = e5pIn, S = e5pShape, D = e5pDot, T = e5pLab, A = e5pArrow, N = e5pLine, R = csvRect, P = e5pPart;
  function at(x, y, more){ return 'translate(' + x + ' ' + y + ')' + (more || ''); }
  function G(s, tf){ return '<g transform="' + tf + '">' + s + '</g>'; }
  function wrench(c){ return S('M-4 -5 V24 a4 4 0 0 0 8 0 V-5 A12 12 0 0 0 8 -27 V-17 L0 -12 L-8 -17 V-27 A12 12 0 0 0 -4 -5 Z', c); }
  function range(n){ var a = []; for (var i = 0; i < n; i++) a.push(i); return a; }

  /* Voluntary and involuntary admission: a hotel guest with a suitcase; a lifeguard's ring thrown to a swimmer */
  CSV_DRAW['e5-involuntary-admission'] = function(f){
    return e5pFoot(e5pTwo(f, 166, [0, 1], function(x, i, d){
      var s = '';
      if (!i) {
        s += I(d, R(x + 74, 58, 84, 120, 'e5p-teal', 5) + [0, 1, 2].map(function(k){ return [0, 1].map(function(r){ return R(x + 84 + k * 23, 72 + r * 26, 16, 16, 'e5p-white', 2); }).join(''); }).join('') + R(x + 104, 142, 24, 36, 'e5p-white', 2) + S('M' + (x + 96) + ' 126 H' + (x + 136) + ' L' + (x + 142) + ' 141 H' + (x + 90) + ' Z', 'e5p-deep') + P('star', x + 116, 46, .3, {c:'e5p-gold'}) + N('M' + (x + 12) + ' 179 H' + (x + 160), 'e5p-line', 4));
        return s + I(d + 1, P('stand', x + 28, 146, 1.05, {c:'e5p-deep'}) + R(x + 43, 156, 20, 21, 'e5p-amber', 3) + N('M' + (x + 48) + ' 155 v-6 h10 v6', 'e5p-hline', 2.6)) + I(d + 2, A(x + 24, 98, x + 64, 98, 'e5p-teal', 8));
      }
      s += I(d, N('M' + (x + 14) + ' 110 H' + (x + 56) + ' M' + (x + 22) + ' 110 V176 M' + (x + 48) + ' 110 V176 M' + (x + 22) + ' 130 L' + (x + 48) + ' 150', 'e5p-line', 5) + P('stand', x + 34, 77, 1.05) + N('M' + (x + 46) + ' 74 L' + (x + 62) + ' 68', 'e5p-tline', 6));
      s += I(d + 1, N('M' + (x + 62) + ' 68 C' + (x + 96) + ' 66 ' + (x + 100) + ' 104 ' + (x + 96) + ' 138', 'e5p-line', 2.4));
      s += I(d + 1, '<ellipse cx="' + (x + 122) + '" cy="142" rx="31" ry="11" class="e5p-cell"/>' + D(x + 122, 110, 12, 'e5p-amber') + S('M' + (x + 102) + ' 150 V142 C' + (x + 102) + ' 121 ' + (x + 142) + ' 121 ' + (x + 142) + ' 142 V150 Z', 'e5p-amber') + N('M' + (x + 92) + ' 144 A31 11 0 0 0 ' + (x + 152) + ' 144', 'e5p-line', 10) + N('M' + (x + 94) + ' 146 A31 11 0 0 0 ' + (x + 150) + ' 146', 'e5p-wline', 3));
      return s + I(d, S('M' + x + ' 156 q14 -12 29 0 t29 0 t29 0 t29 0 t28 0 t28 0 V178 Q' + (x + 172) + ' 196 ' + (x + 154) + ' 196 H' + (x + 18) + ' Q' + x + ' 196 ' + x + ' 178 Z', 'e5p-teal') + N('M' + (x + 30) + ' 178 q10 -7 20 0 t20 0 M' + (x + 100) + ' 178 q10 -7 20 0 t20 0', 'e5p-wline', 2.6));
    }), f.foot);
  };

  /* Grief: waves, big and close at first, then smaller and farther apart, with one late big one */
  CSV_DRAW['e5-grief'] = function(f){
    var W = [[36, 44, 24], [84, 54, 24], [132, 70, 24], [186, 104, 27], [246, 138, 26], [292, 74, 24], [336, 142, 20]], p = 'M4 118', px = 4, py = 118;
    W.forEach(function(w, k){
      var tx = k === W.length - 1 ? 356 : w[0] + w[2], ty = k === W.length - 1 ? 156 : Math.min(158, w[1] + 62);
      p += ' C' + (px + (w[0] - px) * .5) + ' ' + py + ' ' + (w[0] - (w[0] - px) * .42) + ' ' + w[1] + ' ' + w[0] + ' ' + w[1] + ' S' + (tx - (tx - w[0]) * .5) + ' ' + ty + ' ' + tx + ' ' + ty; px = tx; py = ty;
    });
    var s = I(1, S(p + ' V210 Q356 228 338 228 H22 Q4 228 4 210 Z', 'e5p-teal'));
    s += I(2, G(S('M-20 0 H20 L13 11 H-13 Z', 'e5p-deep') + N('M0 0 V-34', 'e5p-line', 2.6) + S('M3 -34 L19 -5 H3 Z', 'e5p-amber') + S('M-3 -26 L-15 -5 H-3 Z', 'e5p-gold'), at(216, 146, ' rotate(9)')));
    s += I(3, T(84, 188, f.first, {fs:16, c:'csv-tw'}) + T(236, 188, f.later, {fs:16, c:'csv-tw'}) + A(134, 207, 330, 207, 'e5p-white', 5));
    s += I(4, e5pPoint(272, 32, f.wave, 292, 39, 292, 70, {fs:16}));
    return e5pFoot(e5pOne(224, 0, s), f.foot);
  };

  /* Crisis care: a car stopped, helped and moving again along one road */
  CSV_DRAW['e5-crisis-intervention'] = function(f){
    var s = I(0, R(4, 130, 352, 44, 'e5p-muted', 0) + N('M16 164 H36 M60 164 H80 M104 164 H124 M148 164 H168 M192 164 H212 M236 164 H256 M280 164 H300 M324 164 H344', 'e5p-wline', 3));
    [70, 182, 298].forEach(function(x, i){
      s += I(i * 2, D(x, 48, 27, 'e5p-cell') + (i === 1 ? G(wrench('e5p-teal'), at(x, 49, ' rotate(40) scale(.72)')) : P(i ? 'check' : 'shield', x, 48, i ? .85 : .68)));
      s += I(i * 2, P('car', x, 122, 1.15, {c:i === 2 ? 'e5p-teal' : 'e5p-amber'}));
      s += I(i * 2 + 1, T(x, 197, f.steps[i], {fs:15.5, c:i === 2 ? 'csv-th' : 'csv-tb'}));
    });
    s += I(1, P('warn', 21, 137, .4)) + I(5, N('M246 108 H257 M242 119 H255 M247 130 H256', 'e5p-tline', 3)) + I(3, A(105, 48, 147, 48, 'e5p-deep', 7)) + I(5, A(217, 48, 263, 48, 'e5p-deep', 7));
    return e5pFoot(e5pOne(226, 0, s), f.foot, 1);
  };

  /* ADHD: an office inside a head; one manager in a mess, then a manager with a helper and tidy work */
  CSV_DRAW['e5-adhd'] = function(f){
    var HEAD = 'M38 196 V168 C14 150 8 122 12 96 C18 58 50 38 86 38 C126 38 150 64 151 96 C151 104 164 120 163 125 C162 129 152 128 151 132 C151 140 152 146 149 152 C145 162 130 160 116 160 V196';
    function sheet(q){ return G('<rect x="-7" y="-9" width="14" height="18" rx="1.5" class="e5p-cell" style="stroke-width:2"/>' + N('M-3 -3 H3 M-3 2 H3', 'e5p-line', 1.6), at(q[0], q[1], ' rotate(' + q[2] + ')')); }
    return e5pFoot(e5pTwo(f, 168, [1, 0], function(x, i, d){
      var s = S(HEAD + ' Z', 'e5p-white') + N(HEAD), c = i ? 62 : 82;
      s += I(d + 1, P('person', c, 105, .72) + (i ? P('person', 104, 105, .72, {c:'e5p-deep'}) : '') + R(32, 124, 102, 8, 'e5p-deep', 3) + N('M42 132 V150 M124 132 V150', 'e5p-line', 4));
      if (i) s += I(d + 2, [0, 1, 2, 3].map(function(k){ return R(70 + (k % 2), 119 - k * 5, 24, 4, k % 2 ? 'e5p-amber' : 'e5p-gold', 1); }).join('') + P('check', 83, 64, .5));
      else s += I(d + 2, [[32, 98, -28], [46, 71, 24], [73, 56, -12], [104, 60, 32], [128, 80, -20], [121, 107, 24], [63, 148, 18], [98, 147, -24]].map(sheet).join(''));
      return I(d, s, at(x - 1, 0));
    }), f.foot);
  };

  /* Asking about abuse: a gentle knock on a closed door; a key left on the step */
  CSV_DRAW['e5-ipv'] = function(f){
    return e5pFoot(e5pTwo(f, 170, [0, 0], function(x, i, d){
      var q = x + (i ? 50 : 86), s = I(d, R(q - 6, 40, 82, 120, 'e5p-deep', 5) + R(q, 46, 70, 114, 'e5p-teal', 2) + R(q + 13, 58, 44, 34, 'e5p-bg', 3) + R(q + 13, 104, 44, 44, 'e5p-bg', 3) + R(q + 16, 61, 38, 28, 'e5p-teal', 2) + R(q + 16, 107, 38, 38, 'e5p-teal', 2) + D(i ? q + 63 : q + 7, 98, 4.5, 'e5p-gold') + '<rect x="' + (x + 12) + '" y="160" width="148" height="' + 32 + '" rx="4" class="e5p-cell"/>');
      if (i) return s + I(d + 1, G(P('key', 0, 0, 1.15, {c:'e5p-amber'}), at(x + 85, 174, ' rotate(45)')));
      s += I(d + 1, P('stand', x + 36, 112, 1.6, {c:'e5p-deep'}) + N('M' + (x + 50) + ' 104 L' + (x + 78) + ' 90', 'e5p-line', 8));
      return s + I(d + 2, N('M' + (x + 72) + ' 74 q5 -4 6 -10 M' + (x + 62) + ' 70 q7 -6 8 -16', 'e5p-hline', 3.2) + P('bubble', x + 23, 49, .55, {c:'e5p-teal'}) + P('heart', x + 23, 45, .27, {c:'e5p-white'}));
    }), f.foot);
  };

  /* Advance directives: a note that says what; a friend with the spare key who speaks for you */
  CSV_DRAW['e5-advance-directives'] = function(f){
    return e5pFoot(e5pTwo(f, 160, [0, 0], function(x, i, d){
      if (i) return I(d, P('person', x + 62, 116, 1.8, {c:'e5p-deep'}) + N('M' + (x + 96) + ' 154 L' + (x + 128) + ' 134', 'e5p-line', 13)) + I(d + 1, P('heart', x + 62, 150, .5, {c:'e5p-white'})) + I(d + 2, G(P('key', 0, 0, 1.05, {c:'e5p-amber'}), at(x + 130, 106, ' rotate(-45)')));
      var s = '<path d="M' + (x + 34) + ' 42 H' + (x + 116) + ' L' + (x + 140) + ' 66 V180 H' + (x + 34) + ' Z" class="e5p-cell"/>' + S('M' + (x + 116) + ' 42 L' + (x + 140) + ' 66 H' + (x + 116) + ' Z', 'e5p-deep') + N('M' + (x + 48) + ' 58 H' + (x + 98), 'e5p-tline', 6);
      s += [86, 114, 142].map(function(y, k){ return P(k === 1 ? 'cross' : 'check', x + 57, y, .42) + N('M' + (x + 76) + ' ' + y + ' H' + (x + (k === 1 ? 112 : 124)), 'e5p-mline', 4); }).join('');
      return I(d, s) + I(d + 1, N('M' + (x + 84) + ' 168 c6 -14 9 -12 8 -2 c4 -10 8 -8 8 0 c4 -6 9 -4 22 -5', 'e5p-line', 2.6));
    }), f.foot);
  };

  /* Ethics: six things a mechanic you trust does */
  CSV_DRAW['e5-ethics'] = function(f){
    var W = 'e5p-white', art = [
      function(){ return P('key', 0, 0, .9); },
      function(){ return G(wrench('e5p-teal'), 'rotate(40) scale(.95)'); },
      function(){ return P('car', -2, 5, .8) + G('<circle r="13" class="e5p-white"/>', at(15, -11)) + P('shield', 15, -11, .4, {c:'e5p-deep'}); },
      function(){ return P('scale', 0, 2, .85); },
      function(){ return P('bubble', 0, 4, .88) + N('M-14 -8 H14 M-14 0 H6', 'e5p-wline', 3.4); },
      function(){ return P('calendar', 0, 0, .85) + R(-16, -6, 32, 25, W, 2) + N('M-9 6 L-2 13 L10 -1', 'e5p-tline', 5); }], s = '';
    f.items.forEach(function(p, i){
      var x = i % 2 ? 184 : 4, y = 4 + Math.floor(i / 2) * 80;
      s += I(i, R(x, y, 172, 72, 'e5p-bg', 16) + G(art[i](), at(x + 30, y + 36))) + T(x + 59, y + 24, p.t, {a:'start', c:'csv-th'}) + T(x + 59, y + 43, p.cap, {a:'start', c:'csv-t'});
    });
    return e5pFoot({h:236, s:s}, f.foot);
  };

  /* Malpractice: four puzzle pieces that must all lock together, with the lifeguard's story in each */
  CSV_DRAW['e5-negligence'] = function(f){
    var C = ['e5p-teal', 'e5p-amber', 'e5p-amber', 'e5p-amber'], s = '', m = 132;
    s += R(4, 4, 176, 128, C[0], 14) + R(180, 4, 176, 128, C[1], 14) + R(4, 132, 176, 128, C[2], 14) + R(180, 132, 176, 128, C[3], 14);
    s += R(100, 100, 80, 32, C[0], 0) + R(150, 40, 30, 92, C[0], 0) + R(4, 60, 30, 72, C[0], 0) + R(180, 40, 30, 92, C[1], 0) + R(326, 60, 30, 72, C[1], 0) + R(4, 132, 60, 60, C[2], 0) + R(150, 132, 30, 90, C[2], 0) + R(180, 132, 30, 90, C[3], 0) + R(326, 132, 30, 60, C[3], 0);
    s += D(188, 60, 13, C[0]) + D(40, 140, 13, C[0]) + D(320, 140, 13, C[1]) + D(172, 204, 13, C[3]);
    s = I(0, s + N('M180 4 V50 A13 13 0 1 1 180 70 V194 A13 13 0 1 0 180 214 V260 M4 132 H30 A13 13 0 1 0 50 132 H310 A13 13 0 1 0 330 132 H356', 'e5p-wline', 5));
    var ic = [function(){ return '<circle r="15" class="e5p-wline" style="stroke-width:10"/>' + N('M-13 -13 L-9 -9 M13 -13 L9 -9 M-13 13 L-9 9 M13 13 L9 9', 'e5p-tline', 5); },
      function(){ return R(-12, -22, 24, 44, 'e5p-white', 5) + R(-8, -16, 16, 28, 'e5p-amber', 2) + D(0, 17, 2.2, 'e5p-amber'); },
      function(){ return G(R(-25, -10, 50, 20, 'e5p-white', 10) + R(-8, -10, 16, 20, 'e5p-amber', 0) + R(-6, -10, 12, 20, 'e5p-white', 0) + D(-2.5, -4, 1.6, 'e5p-amber') + D(2.5, -4, 1.6, 'e5p-amber') + D(-2.5, 4, 1.6, 'e5p-amber') + D(2.5, 4, 1.6, 'e5p-amber'), 'rotate(-30)'); },
      function(){ return G(N('M-4 -9 H-16 A9 9 0 0 0 -16 9 H-4 A9 9 0 0 0 4 4 M4 -9 H16 A9 9 0 0 1 16 9 H4 A9 9 0 0 1 -4 -4', 'e5p-wline', 5.5), 'rotate(-30)'); }];
    f.items.forEach(function(p, i){
      var x = i % 2 ? 272 : 88, y = i > 1 ? 128 : 0;
      s += I(i + 1, G(ic[i](), at(x, y + 38))) + T(x, y + 82, p.t, {fs:17, c:'csv-tw'}) + csvText(x, y + 101, p.cap.split('\n'), {fs:15, a:'middle', c:'csv-tw csv-light', lh:17});
    });
    return e5pFoot({h:264, s:s}, f.foot);
  };

  /* Privacy: a locked diary; one page goes to the person giving care, and nobody else gets in */
  CSV_DRAW['e5-privacy'] = function(f){
    var s = I(0, R(142, 72, 88, 116, 'e5p-deep', 8) + R(150, 78, 76, 104, 'e5p-white', 3) + R(142, 72, 78, 116, 'e5p-teal', 8) + N('M154 74 V186', 'e5p-wline', 2.6) + P('heart', 186, 106, .62, {c:'e5p-white'}) + R(204, 122, 34, 16, 'e5p-deep', 4) + P('lock', 236, 128, .5, {c:'e5p-amber'}));
    s += I(0, T(186, 164, f.diary, {c:'csv-tw'}));
    s += I(1, P('nurse', 50, 96, 1.2, {c:'e5p-teal'}) + '<rect x="88" y="98" width="34" height="44" rx="3" class="e5p-cell"/>' + N('M95 109 H115 M95 118 H115 M95 127 H108', 'e5p-tline', 3)) + I(2, A(138, 158, 92, 158, 'e5p-teal', 8));
    s += I(2, T(72, 198, f.care, {c:'csv-th'}) + T(72, 32, f.yes, {fs:16, c:'csv-th'}));
    s += T(303, 32, f.no, {fs:16, c:'csv-tc'});
    f.out.forEach(function(w, i){
      var y = 64 + i * 66;
      s += I(3 + i, D(303, y, 19, 'e5p-cell') + P(['eye', 'person', 'phone'][i], 303, y + (i === 1 ? -1 : 0), i ? .5 : .52, {c:'e5p-muted'}) + P('cross', 322, y - 12, .32) + T(303, y + 37, w, {c:'csv-t'}));
    });
    return e5pFoot(e5pOne(242, 0, s), f.foot);
  };

  /* Assault, battery, false imprisonment: the same house; a threat outside, walking in, locked in */
  CSV_DRAW['e5-torts'] = function(f){
    return e5pFoot(e5pThree(f.cols, 146, [1, 1, 1], function(x, i, d){
      var c = x + (i === 2 ? 56 : 70), s = I(d, S('M' + c + ' 80 L' + (c + 40) + ' 114 H' + (c + 32) + ' V168 H' + (c - 32) + ' V114 H' + (c - 40) + ' Z', 'e5p-teal') + (i === 0 ? R(c - 11, 132, 22, 36, 'e5p-deep', 2) + D(c + 5, 151, 2, 'e5p-white') : i === 1 ? R(c - 17, 122, 32, 46, 'e5p-white', 2) : R(c - 17, 108, 34, 24, 'e5p-white', 3)) + N('M' + (x + 8) + ' 169 H' + (x + 104), 'e5p-line', 3));
      if (i === 0) s += I(d + 1, P('stand', x + 17, 143, .82, {c:'e5p-amber'}) + P('bubble', x + 30, 64, .85, {c:'e5p-amber'}) + N('M' + (x + 30) + ' 47 V59', 'e5p-wline', 5) + D(x + 30, 68, 3, 'e5p-white'));
      if (i === 1) s += I(d + 1, P('stand', c - 1, 146, .7, {c:'e5p-amber'}) + A(x + 6, 146, x + 46, 146, 'e5p-amber', 9));
      if (i === 2) s += I(d + 1, D(c, 117, 6, 'e5p-deep') + S('M' + (c - 11) + ' 132 C' + (c - 11) + ' 121 ' + (c + 11) + ' 121 ' + (c + 11) + ' 132 Z', 'e5p-deep')) + I(d + 2, N('M' + (c - 7) + ' 148 V143 A7 7 0 0 1 ' + (c + 7) + ' 143 V148', 'e5p-wline', 4) + R(c - 14, 147, 28, 20, 'e5p-amber', 4) + D(c, 156, 3, 'e5p-white'));
      return s;
    }), f.foot);
  };

  /* Refusing care: a bus with its door open; the driver warns, the passenger may step off into the rain */
  CSV_DRAW['e5-refusing-care'] = function(f){
    var s = I(0, N('M16 164 H344', 'e5p-line', 3.5) + S('M30 62 H214 Q238 62 243 84 L248 112 V146 Q248 152 242 152 H24 Q18 152 18 146 V74 Q18 62 30 62 Z', 'e5p-teal') + [30, 66, 102].map(function(x){ return R(x, 76, 30, 28, 'e5p-white', 4); }).join('') + S('M206 76 H219 Q227 76 229 84 L234 106 H206 Z', 'e5p-white') + R(150, 74, 42, 78, 'e5p-deep', 3) + R(154, 78, 34, 74, 'e5p-white', 2) + D(58, 152, 14, 'e5p-deep') + D(58, 152, 5, 'e5p-white') + D(222, 152, 14, 'e5p-deep') + D(222, 152, 5, 'e5p-white') + R(26, 118, 112, 7, 'e5p-gold', 3));
    s += I(1, D(216, 88, 6, 'e5p-deep') + S('M207 106 C207 92 226 92 226 106 Z', 'e5p-deep') + P('bubble', 212, 35, .8, {c:'e5p-deep'}) + N('M200 24 H224 M200 32 H217', 'e5p-wline', 3));
    s += I(2, N('M290 62 H326 a12 12 0 0 0 2 -24 a17 17 0 0 0 -32 -5 a15 15 0 0 0 -6 29 Z', 'e5p-sline e5p-mutes', 3) + S('M290 62 H326 a12 12 0 0 0 2 -24 a17 17 0 0 0 -32 -5 a15 15 0 0 0 -6 29 Z', 'e5p-muted') + N('M288 74 l-3 9 M304 74 l-3 9 M320 74 l-3 9 M336 74 l-3 9 M280 92 l-3 9 M328 92 l-3 9 M341 92 l-3 9', 'e5p-tline', 3));
    s += I(3, P('stand', 302, 134, .98, {c:'e5p-amber'}) + A(263, 134, 285, 134, 'e5p-amber', 6));
    s += I(2, T(120, 188, f.driver, {c:'csv-th'})) + I(3, T(292, 188, f.rider, {c:'csv-tc'}));
    return e5pFoot(e5pOne(212, 0, s), f.foot);
  };

  /* Scope of practice: two fences, one inside the other, and the nurse in the middle */
  CSV_DRAW['e5-scope-practice'] = function(f){
    function pickets(x, y, w, n, c, h){ return range(n).map(function(k){ var q = Math.round(x + k * (w - 9) / (n - 1)); return S('M' + q + ' ' + (y + h) + ' V' + (y + 5) + ' L' + (q + 4.5) + ' ' + y + ' L' + (q + 9) + ' ' + (y + 5) + ' V' + (y + h) + ' Z', c); }).join('') + R(x, y + h * .5, w, 4, c, 1); }
    function fence(x, y, w, h, n, c, fill){ return R(x, y + 8, w, h - 8, fill, 0) + R(x, y + 8, 7, h - 12, c, 1) + R(x + w - 7, y + 8, 7, h - 12, c, 1) + pickets(x, y, w, n, c, 20) + pickets(x, y + h - 20, w, n, c, 20); }
    var s = I(0, fence(28, 40, 304, 240, 19, 'e5p-deep', 'e5p-white')) + I(1, T(180, 80, f.law, {fs:16, c:'csv-th'}));
    s += I(2, fence(76, 92, 208, 158, 13, 'e5p-teal', 'e5p-bg')) + I(3, T(180, 129, f.work, {fs:15, c:'csv-th'}));
    s += I(4, P('nurse', 180, 163, .74) + T(180, 202, f.skill));
    s += I(5, T(180, 28, f.out, {fs:16, c:'csv-tc'}) + P('cross', 16, 160, .3) + P('cross', 344, 160, .3));
    return e5pFoot(e5pOne(286, 1, s), f.foot);
  };

  /* Levels of prevention: car care before trouble, a check that finds it early, repair afterward */
  CSV_DRAW['e5-prevention'] = function(f){
    return e5pRows(f.rows, function(cx, cy, i){
      if (i === 0) return P('car', cx, cy + 9, 1.1) + S('M' + (cx - 14) + ' ' + (cy - 27) + ' h16 l12 -4 l2 5 l-12 5 v8 h-18 Z', 'e5p-deep') + P('drop', cx + 17, cy - 14, .16, {c:'e5p-amber'});
      if (i === 1) return P('car', cx, cy + 2, 1.1) + D(cx + 17, cy + 17, 13, 'e5p-cell') + D(cx + 17, cy + 17, 8, 'e5p-deep') + D(cx + 17, cy + 17, 4, 'e5p-amber') + N('M' + (cx + 26) + ' ' + (cy + 26) + ' l8 7', 'e5p-line', 6);
      return P('car', cx, cy - 6, 1.1, {c:'e5p-amber'}) + R(cx - 32, cy + 19, 64, 5, 'e5p-deep', 2) + R(cx - 4, cy + 22, 8, 12, 'e5p-deep', 1) + D(cx + 25, cy - 16, 13, 'e5p-bg') + G(wrench('e5p-deep'), at(cx + 25, cy - 16, ' rotate(40) scale(.45)'));
    });
  };

  /* The chain of infection: six linked stops in a ring; clean hands break the ring at how it travels */
  CSV_DRAW['e5-chain-infection'] = function(f){
    var P6 = [[118, 74], [242, 74], [304, 172], [242, 270], [118, 270], [56, 172]], s = '';
    P6.forEach(function(p, i){
      var q = P6[(i + 1) % 6], a = Math.atan2(q[1] - p[1], q[0] - p[0]), g = a * 180 / Math.PI, L = Math.hypot(q[0] - p[0], q[1] - p[1]), cut = i === 2 || i === 3;
      s += I(cut ? 4 : 1, G([-1, 0, 1].map(function(k){
        if (cut && k === (i === 2 ? 1 : -1)) return '';
        var tilt = cut && k === 0 ? (i === 2 ? 24 : -24) : 0;
        return '<rect x="-11" y="' + (k ? -6 : -3) + '" width="22" height="' + (k ? 12 : 6) + '" rx="' + (k ? 6 : 3) + '" transform="translate(' + k * 16 + ' 0) rotate(' + tilt + ')" class="' + (cut ? 'e5p-line' : 'e5p-hline') + '" style="stroke-width:4"/>';
      }).join(''), at((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, ' rotate(' + Math.round(g) + ')')));
    });
    var ic = [['germ', .78], ['bed', .78], ['door', .72], ['hand', .8], ['door', .72], ['person', .8]];
    P6.forEach(function(p, i){
      var ok = i === 3;
      s += I(i, D(p[0], p[1], 31, 'e5p-white') + '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="31" class="' + (ok ? 'e5p-tline' : 'e5p-hline') + '" style="stroke-width:4"/>');
      s += I(i, P(ic[i][0], p[0], p[1], ic[i][1], {c:ok ? 'e5p-teal' : 'e5p-amber'}) + (i === 2 ? A(p[0] - 4, p[1] + 2, p[0] + 25, p[1] + 2, 'e5p-deep', 7) : i === 4 ? A(p[0] + 25, p[1] + 2, p[0] - 4, p[1] + 2, 'e5p-deep', 7) : ''));
      s += T(p[0] + [0, 0, 20, 0, 0, -20][i], i < 2 ? 32 : p[1] + 50, f.links[i], {c:ok ? 'csv-th' : 'csv-tb'});
    });
    s += I(5, P('drop', 266, 252, .38, {c:'e5p-deep'}) + T(180, 160, f.mid, {fs:16, c:'csv-th'}) + N('M194 188 L216 234', 'e5p-lead', 1.8));
    return e5pOne(336, 0, s);
  };

  /* Incidence and prevalence: a tub; the tap adds new cases, the water is everyone who has it now, the drain is who leaves */
  CSV_DRAW['e5-incidence-prevalence'] = function(f){
    var s = I(1, S('M54 118 H306 C304 154 296 176 268 176 H92 C64 176 56 154 54 118 Z', 'e5p-white') + S('M55 132 H305 C302 158 293 176 268 176 H92 C67 176 58 158 55 132 Z', 'e5p-teal'));
    s += I(0, N('M44 114 H316 M52 116 C54 158 64 178 92 178 H268 C296 178 306 158 308 116', 'e5p-line', 6) + N('M98 181 V194', 'e5p-line', 7));
    s += I(2, N('M26 62 H78 Q90 62 90 74 V82', 'e5p-line', 13) + N('M58 62 V46 M44 45 H72', 'e5p-line', 6) + N('M90 92 V128', 'e5p-sline e5p-teals', 9));
    s += I(2, T(114, 56, f.inc, {a:'start', fs:18, c:'csv-th'}) + T(114, 77, f.incCap, {a:'start', c:'csv-t'}));
    s += I(3, T(184, 154, f.prev, {fs:18, c:'csv-tw'}) + T(182, 212, f.prevCap, {c:'csv-t'}) + N('M184 197 V163', 'e5p-lead', 1.6));
    s += I(4, N('M284 174 V204', 'e5p-line', 13) + N('M284 178 V202', 'e5p-wline', 6) + A(284, 206, 284, 234, 'e5p-teal', 7) + T(298, 212, f.out, {a:'start', c:'csv-t'}));
    return e5pFoot(e5pOne(240, 0, s), f.foot);
  };

  /* Heat and cold: one house three times; cooling strains, cooling breaks, the furnace loses */
  CSV_DRAW['e5-heat-cold'] = function(f){
    return e5pFoot(e5pThree(f.cols, 160, [1, 1, 1], function(x, i, d){
      var c = x + 45, fill = i === 2 ? 'e5p-soft' : 'e5p-white', H = 'M' + c + ' 82 L' + (c + 38) + ' 114 H' + (c + 31) + ' V176 H' + (c - 31) + ' V114 H' + (c - 38) + ' Z', s = I(d, S(H, fill) + N(H, i === 1 ? 'e5p-hline' : 'e5p-line', 4));
      s += i < 2 ? I(d, P('sun', x + 27, 58, i ? .78 : .55, {c:i ? 'e5p-amber' : 'e5p-gold'})) : I(d, [[22, 52, 8], [52, 60, 6], [84, 48, 8], [12, 76, 5]].map(function(q){ return G([0, 60, 120].map(function(a){ return N('M0 ' + -q[2] + ' V' + q[2], 'e5p-tline', 2.4).replace('/>', ' transform="rotate(' + a + ')"/>'); }).join(''), at(x + q[0], q[1])); }).join(''));
      s += I(d + 1, D(c, 140, 10, i === 1 ? 'e5p-amber' : 'e5p-teal') + S('M' + (c - 19) + ' 174 C' + (c - 19) + ' 146 ' + (c + 19) + ' 146 ' + (c + 19) + ' 174 Z', i === 1 ? 'e5p-amber' : 'e5p-teal'));
      s += I(d + 2, i === 0 ? P('check', c, 115, .36) + [[-22, 138], [21, 134], [-24, 156], [24, 153]].map(function(q){ return P('drop', c + q[0], q[1], .2); }).join('') : N('M' + (c - 1) + ' 114 a3.5 3.5 0 0 1 6 3 a7 7 0 0 1 -13 0 a10 10 0 0 1 12 -11 a12 12 0 0 1 9 8', i === 1 ? 'e5p-hline' : 'e5p-line', 2.4));
      /* the thermometer beside the house */
      var top = [104, 80, 142][i];
      s += I(d + 1, R(x + 90, 72, 13, 92, 'e5p-white', 6.5) + R(x + 93.5, top, 6, 164 - top, i === 2 ? 'e5p-teal' : 'e5p-amber', 3) + N('M' + (x + 90) + ' 160 V78 a6.5 6.5 0 0 1 13 0 V160', 'e5p-line', 2.6) + D(x + 96.5, 169, 11, i === 2 ? 'e5p-teal' : 'e5p-amber'));
      return s;
    }), f.foot, 1);
  };

  /* Social determinants: the same seed in rich soil with sun and water, and in poor soil in the shade */
  CSV_DRAW['e5-sdoh'] = function(f){
    function leaf(x, y, r, k, c){ return G('<path d="M0 0 C8 -14 26 -16 36 -8 C28 4 12 8 0 0 Z" class="' + c + '"/>', at(x, y, ' rotate(' + r + ') scale(' + k + ' ' + Math.abs(k) + ')')); }
    return e5pFoot(e5pTwo(f, 190, [0, 1], function(x, i, d){
      var c = x + 86, s = I(d, S('M' + x + ' 146 Q' + c + ' 138 ' + (x + 172) + ' 146 V202 Q' + (x + 172) + ' 220 ' + (x + 154) + ' 220 H' + (x + 18) + ' Q' + x + ' 220 ' + x + ' 202 Z', i ? 'e5p-amber' : 'e5p-deep') + T(c, 178, f[i ? 'b' : 'a'].soil, {c:'csv-tw'}));
      if (i) return s + I(d, S('M' + (x + 26) + ' 82 H' + (x + 74) + ' a13 13 0 0 0 1 -26 a19 19 0 0 0 -36 -4 a15 15 0 0 0 -13 30 Z', 'e5p-muted') + N('M' + (x + 20) + ' 145 l8 9 l-4 7 M' + (x + 148) + ' 145 l-7 8 l5 8', 'e5p-wline', 2.4)) + I(d + 1, N('M' + c + ' 142 C' + (c + 2) + ' 126 ' + (c - 2) + ' 116 ' + (c + 10) + ' 108', 'e5p-hline', 4) + leaf(c + 1, 130, 40, .55, 'e5p-amber') + leaf(c, 126, -34, -.55, 'e5p-amber') + leaf(c + 9, 109, 48, .5, 'e5p-amber'));
      return s + I(d, P('sun', x + 32, 62, .78, {c:'e5p-gold'}) + P('drop', x + 138, 58, .34) + P('drop', x + 153, 76, .26)) + I(d + 1, N('M' + c + ' 142 V72', 'e5p-tline', 5) + leaf(c, 132, 0, 1.05, 'e5p-teal') + leaf(c, 124, 0, -1.05, 'e5p-teal') + leaf(c, 104, -8, .85, 'e5p-teal') + leaf(c, 98, 8, -.85, 'e5p-teal') + [0, 60, 120, 180, 240, 300].map(function(a){ return G('<ellipse cy="-12" rx="6.5" ry="9" class="e5p-gold"/>', at(c, 64, ' rotate(' + a + ')')); }).join('') + D(c, 64, 7, 'e5p-deep'));
    }), f.foot);
  };

  /* Isolation and quarantine: a basket of apples; a rotten one apart, or two that touched it apart and watched */
  CSV_DRAW['e5-isolation-quarantine'] = function(f){
    function apple(x, y, k, rot){ return G(N('M0 -17 C0 -24 3 -27 6 -29', 'e5p-line', 3.5) + S('M2 -20 C6 -30 17 -30 20 -26 C16 -18 8 -17 2 -20 Z', 'e5p-deep') + N('M0 -16 C-8 -22 -24 -19 -24 -1 C-24 15 -13 26 -6 24 C-2 23 2 23 6 24 C13 26 24 15 24 -1 C24 -19 8 -22 0 -16 Z', 'e5p-wline', 6) + S('M0 -16 C-8 -22 -24 -19 -24 -1 C-24 15 -13 26 -6 24 C-2 23 2 23 6 24 C13 26 24 15 24 -1 C24 -19 8 -22 0 -16 Z', 'e5p-teal') + N('M-16 -4 C-16 -9 -14 -11 -11 -12', 'e5p-wline', 3) + (rot ? S('M4 -3 C11 -9 19 -4 18 5 C18 13 8 15 3 10 C-2 6 0 0 4 -3 Z', 'e5p-amber') : ''), at(x, y, ' scale(' + k + ')')); }
    return e5pFoot(e5pTwo(f, 176, [1, 0], function(x, i, d){
      var s = I(d, (i ? [[30, 77], [56, 77], [43, 62]] : [[26, 78], [48, 76], [68, 78], [36, 60], [58, 60]]).map(function(q){ return apple(x + q[0] + 2, q[1] + 26, .62); }).join('') + S('M' + (x + 8) + ' 112 H' + (x + 88) + ' L' + (x + 78) + ' 156 H' + (x + 18) + ' Z', 'e5p-deep') + N('M' + (x + 16) + ' 125 H' + (x + 80) + ' M' + (x + 19) + ' 140 H' + (x + 77) + ' M' + (x + 32) + ' 115 L' + (x + 34) + ' 154 M' + (x + 48) + ' 115 V154 M' + (x + 64) + ' 115 L' + (x + 62) + ' 154', 'e5p-wline', 2));
      s += I(d + 1, '<circle cx="' + (x + 132) + '" cy="136" r="34" class="e5p-white"/><circle cx="' + (x + 132) + '" cy="136" r="34" class="e5p-ring" style="stroke-width:2.6"/>');
      s += I(d + 1, i ? apple(x + 119, 139, .58) + apple(x + 146, 139, .58) + P('clock', x + 132, 72, .78) : apple(x + 131, 138, .95, 1));
      return s + I(d + 2, T(x + 48, 191, f.well, {c:'csv-th'}) + T(x + 130, 191, f[i ? 'b' : 'a'].lab, {c:i ? 'csv-th' : 'csv-tc'}));
    }), f.foot);
  };

  /* Tube feeding and IV nutrition: the same body; a tube to a working stomach, or a line to a large vein past a resting gut */
  CSV_DRAW['e5-tube-feeding'] = function(f){
    return e5pFoot(e5pTwo(f, 200, [0, 1], function(x, i, d){
      var c = x + (i ? 104 : 68), b = x + (i ? 26 : 146), B = 'M' + (c - 10) + ' 82 V90 Q' + (c - 46) + ' 92 ' + (c - 50) + ' 116 V226 H' + (c + 50) + ' V116 Q' + (c + 46) + ' 92 ' + (c + 10) + ' 90 V82 A25 25 0 1 0 ' + (c - 10) + ' 82 Z';
      var s = I(d, S(B, 'e5p-white') + N(B) + P('stomach', c + 10, 160, .72, {c:i ? 'e5p-muted' : 'e5p-teal'}) + P('gut', c, 203, .68, {c:i ? 'e5p-mute' : 'e5p-teal'}));
      s += I(d + 1, P('ivbag', b, 74, .92, {c:'e5p-gold'}));
      if (!i) return s + I(d + 2, N('M' + b + ' 102 C' + (b - 2) + ' 128 ' + (c + 62) + ' 84 ' + (c + 40) + ' 72 C' + (c + 28) + ' 64 ' + (c + 14) + ' 60 ' + (c + 4) + ' 64 C' + (c - 4) + ' 70 ' + (c + 3) + ' 100 ' + (c + 5) + ' 140 Q' + (c + 7) + ' 156 ' + (c + 16) + ' 162', 'e5p-hline', 4) + D(c + 16, 162, 4.5, 'e5p-gold') + T(c + 74, 134, f.a.lab, {c:'csv-th'}));
      s += I(d + 1, N('M' + (c - 40) + ' 112 H' + (c - 12) + ' Q' + (c - 4) + ' 112 ' + (c - 4) + ' 122', 'e5p-sline e5p-teals', 9) + P('heart', c + 3, 131, .46));
      return s + I(d + 2, N('M' + b + ' 102 C' + (b + 2) + ' 128 ' + (c - 62) + ' 112 ' + (c - 40) + ' 112 H' + (c - 16) + ' Q' + (c - 5) + ' 112 ' + (c - 4) + ' 124', 'e5p-hline', 4) + P('cross', c + 14, 184, .42));
    }), f.foot);
  };

  /* Refeeding: a factory (cells) above a street (blood); a sudden big delivery makes it grab every spare part */
  CSV_DRAW['e5-refeeding'] = function(f){
    var out = e5pTwo(f, 184, [1, 0], function(x, i, d){
      function dots(a, dd){ return I(dd, a.map(function(q){ return '<circle cx="' + (x + q[0]) + '" cy="' + q[1] + '" r="5" class="e5p-gold"/>'; }).join('')); }
      var s = I(d, S('M' + (x + 62) + ' 152 V84 L' + (x + 90) + ' 64 V84 L' + (x + 118) + ' 64 V84 L' + (x + 136) + ' 70 V48 H' + (x + 150) + ' V84 H' + (x + 160) + ' V152 Z', 'e5p-teal') + T(x + 111, 104, f.cells, {c:'csv-tw'}) + R(x + 72, 112, 78, 30, 'e5p-white', 5));
      s += dots(i ? [[96, 127], [111, 127], [126, 127]] : [[82, 121], [97, 121], [112, 121], [127, 121], [141, 121], [82, 134], [97, 134], [112, 134], [127, 134], [141, 134]], d + 2);
      s += I(d, (i ? [[34, 138, 13]] : [[20, 135, 16], [44, 135, 16], [32, 107, 16]]).map(function(q){ var r = q[2] - 5, X = x + q[0]; return R(X - r, q[1] - (i ? 1 : 0) - r + 5, 2 * r, 2 * r, 'e5p-amber', 2) + N('M' + X + ' ' + (q[1] - r + 7) + ' v7', 'e5p-wline', 3); }).join('') + T(x + 32, i ? 118 : 82, f.food));
      s += I(d, '<path d="M' + x + ' 193 H' + (x + 172) + '" class="e5p-vessel"/>' + T(x + 10, 198, f.blood, {a:'start', c:'e5p-onblood'}));
      s += dots(i ? [[66, 188], [80, 199], [94, 187], [109, 198], [123, 188], [138, 199], [152, 188]] : [[104, 194]], d + 2);
      return s + I(d + 1, i ? A(x + 111, 176, x + 111, 153, 'e5p-deep', 5) : [80, 111, 142].map(function(q){ return A(x + q, 180, x + q, 145, 'e5p-amber', 11); }).join(''));
    }), y = out.h + 13;
    out.s += D(58, y, 5.5, 'e5p-gold') + T(70, y + 5, f.dot, {a:'start', c:'csv-tm'});
    return e5pFoot({h:y + 10, s:out.s}, f.foot);
  };

  /* Food and medicines: medicine trucks on the road to town; too many get in, one is towed away, one is pushed back */
  CSV_DRAW['e5-food-drug'] = function(f){
    function truck(x, y, c){ return G(R(-25, -20, 32, 22, c || 'e5p-teal', 3) + S('M9 2 V-13 H18 L25 -5 V2 Z', 'e5p-deep') + G(P('pill', 0, 0, .3, {c:'e5p-deep'}), at(-9, -9)) + D(-15, 4, 5, 'e5p-ink') + D(15, 4, 5, 'e5p-ink'), at(x, y)); }
    function town(y){ return R(312, y - 26, 12, 35, 'e5p-deep', 1) + R(325, y - 38, 13, 47, 'e5p-teal', 1) + R(339, y - 20, 10, 29, 'e5p-deep', 1); }
    var s = '';
    f.rows.forEach(function(p, i){
      var y = 4 + i * 118, g = y + 90, a = '';
      s += I(i * 2, R(4, y, 352, 110, 'e5p-hotbg', 16) + N('M14 ' + (g + 11) + ' H346', 'e5p-mline', 4) + town(g)) + T(18, y + 23, p.t, {a:'start', fs:16, c:'csv-tc'}) + T(18, y + 42, p.cap, {a:'start', c:'csv-t'});
      if (i === 0) a = D(42, g - 14, 21, 'e5p-amber') + D(42, g - 14, 17, 'e5p-white') + range(8).map(function(k){ return G(S('M0 -3 L5 -14 H-5 Z', 'e5p-gold'), at(42, g - 14, ' rotate(' + k * 45 + ')')); }).join('') + R(84, g - 20, 7, 29, 'e5p-deep', 1) + G(R(0, -3, 30, 6, 'e5p-amber', 2), at(87, g - 18, ' rotate(-36)')) + truck(152, g) + truck(214, g) + truck(276, g);
      if (i === 1) a = G(R(-6, -10, 40, 12, 'e5p-amber', 2) + S('M-8 2 V-15 H-20 L-28 -5 V2 Z', 'e5p-amber') + N('M24 -8 L38 -26 V-18', 'e5p-hline', 4) + D(-16, 4, 5, 'e5p-ink') + D(22, 4, 5, 'e5p-ink'), at(126, g)) + G(truck(0, 0), at(190, g - 3, ' rotate(9)')) + A(86, g - 10, 40, g - 10, 'e5p-amber', 9);
      if (i === 2) a = truck(70, g) + A(104, g - 9, 140, g - 9, 'e5p-teal', 9) + A(206, g - 9, 146, g - 9, 'e5p-amber', 13) + S('M212 ' + (g - 6) + ' C210 ' + (g - 36) + ' 246 ' + (g - 38) + ' 276 ' + (g - 28) + ' C274 ' + (g - 2) + ' 244 ' + (g + 14) + ' 212 ' + (g - 6) + ' Z', 'e5p-teal') + N('M214 ' + (g - 7) + ' C232 ' + (g - 12) + ' 248 ' + (g - 18) + ' 262 ' + (g - 23) + ' M232 ' + (g - 12) + ' l2 -11 M232 ' + (g - 12) + ' l11 6 M246 ' + (g - 17) + ' l1 -8 M246 ' + (g - 17) + ' l9 4', 'e5p-wline', 2.4);
      s += I(i * 2 + 1, a);
    });
    return e5pFoot({h:348, s:s}, f.foot);
  };

  /* Swallowing: the throat's fork seen from the side; the gate covers the airway in time, or stays up */
  CSV_DRAW['e5-dysphagia'] = function(f){
    return e5pFoot(e5pTwo(f, 192, [0, 1], function(x, i, d){
      var c = x + 86, AIR = 'M' + c + ' 56 V86 C' + c + ' 110 ' + (c - 36) + ' 112 ' + (c - 36) + ' 140 V190', FD = 'M' + c + ' 56 V86 C' + c + ' 110 ' + (c + 36) + ' 112 ' + (c + 36) + ' 140 V190';
      var s = I(d, [AIR, FD].map(function(p){ return N(p, 'e5p-line', 41); }).join('') + [AIR, FD].map(function(p){ return N(p, 'e5p-wline', 34); }).join('') + R(x + 8, 192, 156, 27, i ? 'e5p-hotbg' : 'e5p-bg', 0) + R(x + 40, 33, 92, 19, i ? 'e5p-hotbg' : 'e5p-bg', 0));
      s += I(d, T(c - 38, 211, f.air, {c:i ? 'csv-tc' : 'csv-th'}) + T(c + 38, 211, f.pipe, {c:'csv-th'}));
      /* the gate, hinged on the front wall */
      s += I(d + 1, G(R(-4, -5, 48, 10, 'e5p-amber', 5) + N('M10 -4 L6 4 M21 -4 L17 4 M32 -4 L28 4', 'e5p-wline', 4), at(c - 39, 119, i ? ' rotate(-72)' : ' rotate(13)')) + D(c - 39, 119, 6, 'e5p-deep'));
      var bites = i ? [[c + 2, 66], [c - 4, 94], [c - 32, 134], [c - 37, 158]] : [[c, 66], [c + 6, 92], [c + 28, 116], [c + 36, 146]];
      s += I(d + 2, bites.map(function(q){ return D(q[0], q[1], 7.5, 'e5p-gold') + '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="7.5" class="e5p-hline" style="stroke-width:1.8"/>'; }).join('') + A(c + (i ? -37 : 36), i ? 168 : 160, c + (i ? -37 : 36), 189, i ? 'e5p-amber' : 'e5p-teal', 7));
      return s;
    }), f.foot, 1);
  };

  /* Celiac disease: the gut lining as a shaggy carpet; tall fingers take in nutrients, worn-flat ones miss them */
  CSV_DRAW['e5-celiac'] = function(f){
    function grain(x, y, r, k){ return G(N('M0 28 V-24', 'e5p-hline', 3) + [-20, -10, 0, 10].map(function(q){ return G('<ellipse rx="4" ry="8" class="e5p-amber"/>', at(-6, q, ' rotate(-28)')) + G('<ellipse rx="4" ry="8" class="e5p-amber"/>', at(6, q, ' rotate(28)')); }).join('') + '<ellipse cy="-28" rx="4" ry="8" class="e5p-amber"/>', at(x, y, ' rotate(' + r + ') scale(' + k + ')')); }
    var out = e5pTwo(f, 184, [0, 1], function(x, i, d){
      var top = i ? 170 : 94, p = 'M' + x + ' 188', s;
      range(5).forEach(function(k){ var a = x + 6 + k * 33; p += ' H' + a + ' V' + (top + 13) + (i ? ' C' + (a + 2) + ' ' + (top + [2, 6, 0, 5, 3][k]) + ' ' + (a + 26) + ' ' + (top + [2, 6, 0, 5, 3][k]) + ' ' + (a + 28) + ' ' + (top + 13) : ' A14 14 0 0 1 ' + (a + 28) + ' ' + (top + 13)) + ' V188'; });
      p += ' H' + (x + 172) + ' V196 Q' + (x + 172) + ' 214 ' + (x + 154) + ' 214 H' + (x + 18) + ' Q' + x + ' 214 ' + x + ' 196 Z';
      s = I(d, S(p, i ? 'e5p-amber' : 'e5p-teal') + T(x + 86, 206, f.wall, {c:'csv-tw'}));
      if (!i) s += I(d + 1, [[22, 58], [54, 48], [88, 60], [120, 47], [150, 60]].map(function(q){ return D(x + q[0], q[1], 5.5, 'e5p-gold'); }).join('') + [0, 1, 2, 3, 4].map(function(k){ return A(x + 20 + k * 33, 72, x + 20 + k * 33, 90, 'e5p-deep', 5) + [112, 142].map(function(y){ y += (k % 2) * 16; return D(x + 20 + k * 33, y, 8, 'e5p-white') + D(x + 20 + k * 33, y, 5.5, 'e5p-gold'); }).join(''); }).join(''));
      else s += I(d + 1, grain(x + 42, 76, -14, .95) + T(x + 104, 72, f.b.lab, {fs:16, c:'csv-tc'}) + N('M' + (x + 58) + ' 98 L' + (x + 70) + ' 112 M' + (x + 42) + ' 108 V120', 'e5p-hline', 3)) + I(d + 2, [[20, 142], [48, 152], [76, 138], [102, 150], [126, 138]].map(function(q){ return D(x + q[0], q[1], 5.5, 'e5p-gold'); }).join('') + A(x + 138, 146, x + 164, 146, 'e5p-deep', 6));
      return s;
    }), y = out.h + 13;
    out.s += D(140, y, 5.5, 'e5p-gold') + T(152, y + 5, f.dot, {a:'start', c:'csv-tm'});
    return e5pFoot({h:y + 10, s:out.s}, f.foot);
  };

  /* Dumping syndrome: a slow conveyor belt, or a dump truck, emptying into the small intestine */
  CSV_DRAW['e5-dumping'] = function(f){
    return e5pFoot(e5pTwo(f, 184, [0, 1], function(x, i, d){
      function lump(a, b, r){ return D(x + a, b, r || 7, 'e5p-gold') + '<circle cx="' + (x + a) + '" cy="' + b + '" r="' + (r || 7) + '" class="e5p-wline" style="stroke-width:1.8"/>'; }
      var G1 = 'M' + (x + 112) + ' 146 H' + (x + 26) + ' Q' + (x + 12) + ' 146 ' + (x + 12) + ' 160 V166 Q' + (x + 12) + ' 180 ' + (x + 26) + ' 180 H' + (x + 146) + ' Q' + (x + 160) + ' 180 ' + (x + 160) + ' 166 V146';
      var s = I(d, S(G1 + ' Z', i ? 'e5p-gold' : 'e5p-white') + N(G1 + (i ? ' M' + (x + 112) + ' 146 V138 M' + (x + 160) + ' 146 V138' : ' M' + (x + 112) + ' 146 V138 M' + (x + 160) + ' 146 V138'), 'e5p-line', 4) + T(x + 80, 168, f.gut, {c:i ? 'e5p-onpus' : 'csv-th'}));
      if (!i) {
        s += I(d + 1, R(x + 10, 82, 112, 20, 'e5p-deep', 10) + [20, 43, 66, 89, 112].map(function(q){ return D(x + q, 92, 5.5, 'e5p-white'); }).join('') + N('M' + (x + 30) + ' 103 V128 M' + (x + 90) + ' 103 V128', 'e5p-line', 4));
        return s + I(d + 2, lump(28, 73) + lump(64, 73) + lump(100, 73) + lump(135, 100) + lump(136, 132) + A(x + 40, 54, x + 88, 54, 'e5p-teal', 6)) + I(d + 2, T(x + 86, 206, f.a.lab, {c:'csv-th'}));
      }
      s += I(d + 1, S('M' + (x + 12) + ' 98 V74 H' + (x + 32) + ' V98 Z', 'e5p-deep') + R(x + 16, 78, 10, 10, 'e5p-white', 1) + R(x + 12, 98, 88, 9, 'e5p-deep', 2) + D(x + 26, 113, 10, 'e5p-ink') + D(x + 84, 113, 10, 'e5p-ink') + D(x + 26, 113, 4, 'e5p-white') + D(x + 84, 113, 4, 'e5p-white') + N('M' + (x + 50) + ' 98 L' + (x + 56) + ' 72', 'e5p-line', 4) + G(S('M0 0 H-62 V-28 H6 Z', 'e5p-amber'), at(x + 100, 94, ' rotate(28)')));
      s += I(d + 2, [[70, 46], [84, 52], [98, 58], [84, 40], [112, 66], [120, 80], [128, 94], [138, 86], [124, 108], [138, 104], [148, 112], [130, 122], [144, 126], [122, 134], [136, 138], [150, 138]].map(function(q){ return lump(q[0], q[1], 8); }).join(''));
      return s + I(d + 3, [24, 46, 126, 148].map(function(q){ return A(x + q, 210, x + q, 184, 'e5p-teal', 7); }).join('') + T(x + 86, 207, f.b.lab, {c:'csv-th'}));
    }), f.foot);
  };

  /* Clear and full liquid diets: the spoon shows through the first glass, and is hidden in the second */
  CSV_DRAW['e5-therapeutic-diets'] = function(f){
    return e5pFoot(e5pTwo(f, 172, [0, 0], function(x, i, d){
      var c = x + 86, GL = 'M' + (c - 46) + ' 70 L' + (c - 36) + ' 188 H' + (c + 36) + ' L' + (c + 46) + ' 70', LQ = S('M' + (c - 43) + ' 98 H' + (c + 43) + ' L' + (c + 36) + ' 187 H' + (c - 36) + ' Z', i ? 'e5p-gold' : 'e5p-soft');
      var SP = G(R(-3.5, -72, 7, 88, 'e5p-deep', 3) + '<ellipse cy="30" rx="13" ry="20" class="e5p-deep"/>' + '<ellipse cy="29" rx="7" ry="13" class="e5p-teal"/>', at(c + 1, 128, ' rotate(17)'));
      var s = I(d, S(GL + ' Z', 'e5p-white')) + I(d + 1, i ? SP + LQ : LQ + SP);
      return s + I(d, N(GL, 'e5p-line', 4.5) + N('M' + (c - 31) + ' 112 L' + (c - 28) + ' 146', 'e5p-wline', 5));
    }), f.foot);
  };

  /* Heart sounds: an overfull bucket (S3) and a stiff one (S4), and where each extra sound falls around lub and dub */
  CSV_DRAW['e5-heart-sounds'] = function(f){
    return e5pFoot(e5pTwo(f, 200, [1, 1], function(x, i, d){
      var c = x + 86, BK = 'M' + (c - 40) + ' 88 L' + (c - 29) + ' 148 H' + (c + 29) + ' L' + (c + 40) + ' 88', s = I(d, S(BK + ' Z', 'e5p-white') + S(i ? 'M' + (c - 36) + ' 112 H' + (c + 36) + ' L' + (c + 29) + ' 148 H' + (c - 29) + ' Z' : 'M' + (c - 40) + ' 88 C' + (c - 26) + ' 76 ' + (c + 26) + ' 76 ' + (c + 40) + ' 88 L' + (c + 29) + ' 148 H' + (c - 29) + ' Z', 'e5p-teal') + N(BK, i ? 'e5p-hline' : 'e5p-line', i ? 13 : 4));
      s += I(d + 1, A(c, 42, c, i ? 108 : 76, i ? 'e5p-teal' : 'e5p-teal', 15));
      if (i) s += I(d + 2, N('M' + (c - 57) + ' 102 q-8 14 1 28 M' + (c - 68) + ' 96 q-11 20 1 40 M' + (c + 57) + ' 102 q8 14 -1 28 M' + (c + 68) + ' 96 q11 20 -1 40', 'e5p-hline', 3));
      else s += I(d + 2, [[-28, 62, -24, .26], [-46, 72, -40, .24], [28, 62, 24, .26], [46, 72, 40, .24], [-56, 94, 0, .24], [56, 94, 0, .24], [-54, 116, 0, .2], [54, 116, 0, .2]].map(function(q){ return P('drop', c + q[0], q[1], q[3], {rot:q[2], c:'e5p-teal'}); }).join(''));
      /* the beat strip */
      var X = i ? [66, 124, 34] : [36, 94, 132];
      s += I(d, R(x + 8, 162, 156, 62, 'e5p-white', 10) + N('M' + (x + 16) + ' 204 H' + (x + 156), 'e5p-mline', 2)) + I(d + 1, R(x + X[0] - 5, 172, 10, 32, 'e5p-teal', 2) + R(x + X[1] - 5, 172, 10, 32, 'e5p-teal', 2) + T(x + X[0], 220, f.lub) + T(x + X[1], 220, f.dub));
      return s + I(d + 3, R(x + X[2] - 5, 188, 10, 16, 'e5p-amber', 2) + T(x + X[2], 183, f[i ? 'b' : 'a'].lab, {c:'csv-tc'}));
    }), f.foot);
  };

  /* Lung sounds: the airway from the throat to the air sacs, with where each sound comes from */
  CSV_DRAW['e5-lung-sounds'] = function(f){
    var s = I(0, S('M98 92 C70 62 34 112 24 182 C18 226 14 268 26 286 C40 300 84 284 100 270 C110 262 108 240 108 220 V120 Q108 102 98 92 Z', 'e5p-soft') + S('M142 92 C170 62 206 112 216 182 C222 226 226 268 214 286 C200 300 168 290 154 274 C142 260 158 246 146 232 C136 222 132 226 132 214 V120 Q132 102 142 92 Z', 'e5p-soft'));
    var BIG = 'M120 22 V116 M120 116 Q104 128 86 158 M120 116 Q140 128 162 150', SM = 'M86 158 Q74 180 62 194 M86 158 Q92 184 84 214 M62 194 L48 226 M62 194 L66 232 M84 214 L88 246 M162 150 Q176 166 186 184 M162 150 Q160 176 166 204 M186 184 L196 218 M186 184 L182 218 M166 204 L172 246';
    s += I(1, N(SM, 'e5p-line', 12) + N(BIG, 'e5p-line', 24) + N(SM, 'e5p-wline', 7) + N(BIG, 'e5p-wline', 18) + N('M112 12 H128', 'e5p-bg', 1));
    /* throat: squeezed in */
    s += I(2, S('M108 32 Q124 46 108 60 Z', 'e5p-amber') + S('M132 32 Q116 46 132 60 Z', 'e5p-amber'));
    /* mucus in a big airway */
    s += I(2, S('M130 116 Q148 126 160 142 Q152 149 146 142 Q139 146 135 135 Q126 134 130 116 Z', 'e5p-gold'));
    /* small airway squeezed */
    s += I(3, A(208, 160, 187, 169, 'e5p-amber', 7) + A(160, 188, 172, 176, 'e5p-amber', 6) + G(S('M-6.5 -11 Q5 0 -6.5 11 Z M6.5 -11 Q-5 0 6.5 11 Z', 'e5p-amber'), at(178, 172, ' rotate(-33)')));
    /* air sacs with fluid */
    s += I(3, [[46, 236], [66, 243], [88, 256], [196, 230], [180, 230], [173, 257]].map(function(q){ return [[-7, -2], [7, -2], [0, 8]].map(function(k){ return D(q[0] + k[0], q[1] + k[1], 8, 'e5p-cell') + S('M' + (q[0] + k[0] - 6.5) + ' ' + (q[1] + k[1] + 1) + ' a6.5 6.5 0 0 0 13 0 Z', 'e5p-gold'); }).join(''); }).join(''));
    var L = [[46, 'M226 41 H134'], [116, 'M226 111 C190 111 170 122 152 132'], [186, 'M226 181 L190 176'], [256, 'M226 251 L206 238']];
    f.items.forEach(function(p, i){ s += I(4 + i, N(L[i][1], 'e5p-lead', 1.8) + T(232, L[i][0], p.t, {a:'start', fs:17, c:i ? 'csv-th' : 'csv-tc'}) + T(232, L[i][0] + 19, p.cap, {a:'start', c:'csv-t'})); });
    return e5pFoot(e5pOne(304, 0, s), f.foot, 1);
  };

})();
