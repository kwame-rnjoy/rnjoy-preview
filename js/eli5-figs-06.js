/* Explain It pictures, batch 6: the drawings, no words (rules: ELI5-PICTURES-GUIDE.md) */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 25000); }, 2000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }
(function(){
  /* a drawing in a panel's own 0-based x */
  function at(x, d, s){ return e5pIn(d, s, 'translate(' + x + ' 0)'); }
  function el(x, y, rx, ry, c){ return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" class="' + c + '"/>'; }
  /* a filled shape with an outline */
  function out2(d, c, l, w){ return e5pShape(d, c) + e5pLine(d, l || 'e5p-line', w); }
  function ring(x, y, r, c, l, w){ return e5pDot(x, y, r, c) + e5pLine('M' + (x - r) + ' ' + y + ' a' + r + ' ' + r + ' 0 1 0 ' + 2 * r + ' 0 a' + r + ' ' + r + ' 0 1 0 ' + -2 * r + ' 0', l, w); }

  /* Restraints: the same cuffed wrist, the strap tied to the bed frame or to the side rail */
  CSV_DRAW['e5-restraints'] = function(f){
    return e5pFoot(e5pTwo(f, 160, [0, 1], function(x, i, d){
      var c = i ? 'e5p-hline' : 'e5p-tline', kx = i ? 112 : 78, ky = i ? 66 : 147;
      return at(x, d, csvRect(12, 112, 148, 24, 'e5p-soft', 6) + e5pLine('M18 112 H154 Q160 112 160 118 V130 Q160 136 154 136 H18 Q12 136 12 130 V118 Q12 112 18 112') +
          csvRect(10, 141, 152, 11, 'e5p-deep', 3) + csvRect(18, 150, 9, 30, 'e5p-deep', 3) + csvRect(145, 150, 9, 30, 'e5p-deep', 3) +
          e5pLine('M100 141 V66 H154 V141 M118 66 V112 M136 66 V112', 'e5p-mline', 5)) +
        at(x, d + 1, e5pLine('M14 98 H56', 'e5p-sline e5p-teals', 19) + csvRect(66, 88, 24, 19, 'e5p-teal', 8) + csvRect(62, 83, 16, 7, 'e5p-teal', 3.5) + csvRect(44, 85, 17, 26, 'e5p-deep', 5)) +
        at(x, d + 2, e5pLine(i ? 'M53 85 C54 66 80 58 106 66' : 'M53 110 C54 134 62 146 74 147', c, 4.5) + e5pShape('M0 0 L-13 -9 V9 Z M0 0 L13 -9 V9 Z', i ? 'e5p-amber' : 'e5p-teal').replace('<path', '<path transform="translate(' + kx + ' ' + ky + ')"') + e5pLine('M' + kx + ' ' + ky + ' l-7 17 M' + kx + ' ' + ky + ' l7 17', c, 3.5) + (i ? e5pPart('cross', 32, 58, .6) : e5pPart('check', 32, 58, .6)));
    }), f.foot);
  };

  /* Informed consent: provider explains, client signs, nurse watches the signature */
  CSV_DRAW['e5-informed-consent'] = function(f){
    var s = [62, 180, 298].map(function(x, i){ return e5pPart(['person', 'person', 'nurse'][i], x, 56, 1.15, {c:i ? 'e5p-teal' : 'e5p-deep', d:i + 1}) + e5pLab(x, 110, f.who[i], {fs:16, c:'csv-th'}); }).join('');
    s += e5pIn(2, e5pArrow(104, 60, 142, 60, 'e5p-deep', 9));
    s += e5pIn(3, csvRect(140, 146, 80, 86, 'e5p-white', 6) + e5pLine('M143 146 H217 Q220 146 220 149 V229 Q220 232 217 232 H143 Q140 232 140 229 V149 Q140 146 143 146') + e5pLine('M153 162 H207 M153 174 H207 M153 186 H190', 'e5p-mline', 3) + e5pLine('M152 218 C156 202 162 202 161 214 C161 220 168 208 172 212 C176 218 180 208 186 214', 'e5p-tline', 3) +
      '<g transform="translate(188 213) rotate(38)">' + e5pShape('M0 0 L-4 -10 H4 Z', 'e5p-ink') + csvRect(-4, -36, 8, 26, 'e5p-deep', 2) + '</g>');
    s += e5pIn(4, '<path d="M250 170 L222 206" class="e5p-ring"/>' + e5pPart('eye', 264, 158, .62));
    s += e5pIn(3, csvText(70, 186, f.l.split('\n'), {fs:15, a:'middle', lh:19})) + e5pIn(4, csvText(296, 202, f.r.split('\n'), {fs:15, a:'middle', lh:19}));
    return e5pFoot(e5pOne(240, 0, s), f.foot, 1);
  };

  /* Clean or sterile: an apple, a sealed can, a touched can, each with a magnifier under it */
  CSV_DRAW['e5-sterile'] = function(f){
    return e5pFoot(e5pThree(f.cols, 176, [0, 0, 1], function(x, i, d){
      var s = '', cx = 56, y = 160;
      if (!i) s += '<g transform="translate(56 82)">' + e5pShape('M0 -16 C-10 -26 -32 -22 -32 2 C-32 22 -17 34 -6 31 C-2 30 2 30 6 31 C17 34 32 22 32 2 C32 -22 10 -26 0 -16 Z', 'e5p-teal') + e5pLine('M0 -16 C0 -24 2 -29 6 -33') + e5pShape('M5 -26 C10 -38 22 -38 26 -34 C22 -24 12 -22 5 -26 Z', 'e5p-deep') + '</g>';
      else if (i === 2) s += '<g transform="translate(25 60) rotate(-62)">' + el(0, 0, 8, 22, 'e5p-deep') + '</g>' + el(56, 70, 28, 8, 'e5p-ink') + e5pPart('hand', 58, 54, .66, {c:'e5p-amber', rot:180}) + e5pShape('M28 70 A28 8 0 0 0 84 70 V112 H28 Z', 'e5p-teal') + el(56, 112, 28, 7, 'e5p-teal') + csvRect(28, 86, 56, 18, 'e5p-white', 0);
      else s += csvRect(28, 58, 56, 54, 'e5p-teal', 3) + el(56, 112, 28, 7, 'e5p-teal') + csvRect(28, 74, 56, 22, 'e5p-white', 0) + el(56, 58, 28, 8, 'e5p-deep') + el(56, 57, 9, 2.6, 'e5p-white');
      s += e5pLine('M' + cx + ' 122 V134', i === 2 ? 'e5p-hline' : 'e5p-line') + ring(cx, y, 28, 'e5p-white', i === 2 ? 'e5p-hline' : 'e5p-line');
      var b = [[[-9, -8], [10, 7]], [], [[-13, -6], [4, -15], [13, 3], [-5, 13]]][i];
      return at(x, d, s) + at(x, d + 1, b.map(function(q){ return e5pPart('germ', cx + q[0], y + q[1], .26); }).join(''));
    }), f.foot, 1);
  };

  /* Teach-back: the same road twice; one path misses the left turn */
  CSV_DRAW['e5-teach-back'] = function(f){
    return e5pTwo(f, 176, [1, 0], function(x, i, d){
      return at(x, d, e5pLine('M100 184 V54 M100 112 H42', 'e5p-sline', 34).replace('e5p-sline', 'e5p-wline') + e5pPart('house', 42, 72, .85, {c:i ? 'e5p-teal' : 'e5p-muted'}) + e5pPart('stand', 142, 168, .85, {c:'e5p-deep'}) + e5pDot(100, 184, 8, 'e5p-deep')) +
        at(x, d + 1, i ? e5pLine('M100 178 V118 Q100 112 94 112 H70', 'e5p-sline e5p-teals', 8) + e5pArrow(72, 112, 44, 112, 'e5p-teal', 8) : e5pLine('M100 178 V80', 'e5p-sline e5p-ambers', 8) + e5pArrow(100, 82, 100, 50, 'e5p-amber', 8)) +
        at(x, d + 2, i ? e5pPart('bubble', 143, 110, .68) + e5pLine('M134 105 l6 6 l12 -12', 'e5p-wline', 4) : e5pPart('q', 140, 62, .8, {c:'e5p-amber'}));
    });
  };

  /* Airway clearance: small crumpled air sacs under stuck mucus, or round open ones */
  CSV_DRAW['e5-airway-clearance'] = function(f){
    var CR = 'M0 -11 C4 -15 9 -10 9 -6 C14 -4 11 3 8 4 C9 10 2 12 0 8 C-4 13 -10 9 -8 4 C-13 2 -12 -6 -7 -6 C-8 -11 -3 -14 0 -11 Z';
    return e5pTwo(f, 186, [1, 0], function(x, i, d){
      var s = '', q = i ? [[52, 126], [120, 126], [60, 168], [112, 168], [86, 146]] : [[54, 142], [118, 142], [66, 176], [106, 176], [86, 154]], tube = 'M74 32 V104 L64 118 M98 32 V104 L108 118';
      s += csvRect(75, 32, 22, 84, 'e5p-white', 0);
      if (i) s += q.map(function(p){ return e5pDot(p[0], p[1], 28, 'e5p-deep'); }).join('') + q.map(function(p){ return e5pDot(p[0], p[1], 25, 'e5p-white'); }).join('') + csvRect(75, 80, 22, 60, 'e5p-white', 0) + e5pLine('M74 32 V98 M98 32 V98');
      else s += e5pLine('M86 112 L58 138 M86 112 L114 138 M86 112 L68 170 M86 112 L104 170 M86 112 V150', 'e5p-line', 6) + e5pLine('M74 32 V106 Q74 114 82 116 H90 Q98 114 98 106 V32') + q.map(function(p){ return '<g transform="translate(' + p[0] + ' ' + p[1] + ') scale(1.4)">' + out2(CR, 'e5p-white', 'e5p-line', 2.6) + '</g>'; }).join('');
      s = at(x, d, s);
      if (i) return s + at(x, d + 1, e5pArrow(86, 40, 86, 126, 'e5p-teal', 9) + e5pLab(86, 149, f.air, {c:'csv-th'})) + at(x, d + 2, e5pShape('M112 56 C118 46 130 48 132 56 C140 58 138 70 130 70 C122 74 108 70 112 56 Z', 'e5p-gold') + e5pArrow(152, 72, 152, 40, 'e5p-deep', 7) + e5pLab(134, 90, f.mucus));
      return s + at(x, d + 1, e5pShape('M75.5 72 C80 66 84 74 88 69 C92 66 95 70 96.5 72 V106 Q96 113 90 114.5 H82 Q76 113 75.5 106 Z', 'e5p-gold') + e5pPoint(112, 78, f.mucus, 109, 78, 90, 86, {a:'start'}) + e5pArrow(86, 38, 86, 60, 'e5p-teal', 4));
    });
  };

  /* Stress: the alarm keeps ringing while the battery runs down */
  CSV_DRAW['e5-stress-response'] = function(f){
    var o = e5pThree(f.cols, 184, [0, 0, 1], function(x, i, d){
      var c = i === 2 ? 'e5p-hline' : 'e5p-line', L = [64, 34, 9][i];
      var w = 'M27 56 C20 66 20 82 27 92 M85 56 C92 66 92 82 85 92' + (i === 1 ? '' : ' M16 48 C6 64 6 84 16 100 M96 48 C106 64 106 84 96 100');
      return at(x, d, ring(56, 74, 22, 'e5p-white', 'e5p-line', 3.5) + e5pDot(56, 74, 7, 'e5p-amber') + e5pLine('M44 66 A15 15 0 0 1 68 66 M44 82 A15 15 0 0 0 68 82', 'e5p-mline', 2.6)) + at(x, d + 1, e5pLine(w, 'e5p-hline', 3.5)) +
        at(x, d + 1, csvRect(47, 118, 18, 8, i === 2 ? 'e5p-amber' : 'e5p-deep', 2) + csvRect(36, 124, 40, 78, 'e5p-white', 8) + csvRect(41, 129 + 68 - L, 30, L, i === 2 ? 'e5p-amber' : 'e5p-teal', 4) + e5pLine('M44 124 H68 Q76 124 76 132 V194 Q76 202 68 202 H44 Q36 202 36 194 V132 Q36 124 44 124', c, 3.5));
    });
    var y = o.h + 12;
    return {h:y + 14, s:o.s + csvRect(108, y - 8, 20, 12, 'e5p-teal', 3) + csvRect(128, y - 5, 4, 6, 'e5p-teal', 1) + e5pLab(140, y + 3, f.key, {a:'start', c:'csv-tm'})};
  };

  /* Medication rights: a pizza in five slices, then the slip */
  CSV_DRAW['e5-med-rights'] = function(f){
    var cx = 130, cy = 134, s = '';
    function p(a, r){ a = a * Math.PI / 180; return [Math.round(cx + r * Math.cos(a)), Math.round(cy + r * Math.sin(a))]; }
    s += e5pIn(1, e5pDot(cx, cy, 118, 'e5p-amber') + ring(cx, cy, 104, 'e5p-gold', 'e5p-wline', 3));
    s += e5pIn(1, [-54, 18, 90, 162, 234].map(function(a){ var q = p(a, 116); return e5pLine('M' + cx + ' ' + cy + ' L' + q[0] + ' ' + q[1], 'e5p-wline', 6); }).join(''));
    f.sl.forEach(function(t, i){
      var a = -90 + i * 72, q = p(a, 66), u = p(a - 21, 88), v = p(a + 21, 88);
      s += e5pIn(i + 2, e5pDot(u[0], u[1], 7, 'e5p-teal') + e5pDot(v[0], v[1], 7, 'e5p-teal') + e5pLab(q[0], q[1] + 6, t, {fs:17, c:'e5p-onpus'}));
    });
    s += e5pIn(1, e5pDot(cx, cy, 27, 'e5p-deep') + e5pLab(cx, cy + 5, f.mid, {c:'csv-tw'}));
    s += e5pIn(7, e5pArrow(254, 92, 272, 92, 'e5p-deep', 7) + csvRect(280, 50, 62, 82, 'e5p-white', 4) + e5pLine('M280 50 H342 V132 L334 125 L326 132 L319 125 L311 132 L303 125 L296 132 L288 125 L280 132 Z') + e5pLine('M291 64 H331 M291 76 H331', 'e5p-mline', 3) + e5pPart('check', 311, 100, .55) + e5pLab(308, 160, f.slip));
    return e5pOne(260, 0, s);
  };

  /* IV trouble: plain fluid beside the vein, a sore vein wall, a harsh drug in the tissue */
  CSV_DRAW['e5-iv-complications'] = function(f){
    return e5pFoot(e5pThree(f.cols, 166, [1, 1, 1], function(x, i, d){
      var top = i === 1 ? 'M4 92 H108' : 'M4 92 H22 C34 92 40 74 62 74 C84 74 90 92 100 92 H108', tip = i === 1 ? [70, 151] : [58, 118];
      var s = e5pShape(top + ' V180 Q108 188 100 188 H12 Q4 188 4 180 Z', 'e5p-white') + e5pLine(top);
      if (i !== 1) s += out2('M36 116 C36 100 50 94 64 96 C82 96 92 108 88 120 C86 132 70 134 60 133 C46 134 36 130 36 116 Z', i ? 'e5p-amber' : 'e5p-soft', i ? 'e5p-hline' : 'e5p-tline', 2.5);
      s += i === 1 ? csvRect(4, 136, 104, 32, 'e5p-amber', 0) + csvRect(4, 143, 104, 18, 'e5p-teal', 0) : csvRect(4, 142, 104, 24, 'e5p-teal', 0);
      if (i === 1) s += e5pLine('M26 128 l-4 -10 M44 128 l-2 -11 M84 128 l3 -11 M100 128 l4 -10', 'e5p-hline', 3);
      if (i === 2) s += [[50, 75, 7], [66, 71, 8], [80, 78, 6]].map(function(q){ return ring(q[0], q[1], q[2], 'e5p-gold', 'e5p-hline', 2.4); }).join('');
      /* the IV tube */
      s += e5pLine('M14 40 L' + tip[0] + ' ' + tip[1], 'e5p-line', 9) + e5pLine('M14 40 L' + tip[0] + ' ' + tip[1], 'e5p-wline', 3.5) + '<g transform="translate(14 40) rotate(' + (i === 1 ? 63 : 60.6) + ')">' + csvRect(-4, -8, 24, 16, 'e5p-deep', 4) + '</g>';
      s += e5pLab(56, 185, f.vein, {c:i === 1 ? 'csv-tc' : 'csv-th'});
      return at(x, d, s);
    }), f.foot, 1);
  };

  /* Orthostatic: a standing body full of blood, or with the blood dropped to the legs */
  CSV_DRAW['e5-orthostatic'] = function(f){
    return e5pFoot(e5pTwo(f, 194, [0, 1], function(x, i, d){
      function R(a, b, w, h, r){ return csvRect(a, b, w, h, 'e5p-deep', r); }
      var P = [[50, 84, 12, 58, 6], [110, 84, 12, 58, 6], [66, 80, 40, 70, 12], [66, 138, 18, 74, 6], [88, 138, 18, 74, 6]], s = ring(86, 58, 17, 'e5p-white', 'e5p-line', 3);
      s += P.map(function(p){ return R(p[0] - 3, p[1] - 3, p[2] + 6, p[3] + 6, p[4] + 3); }).join('') + P.map(function(p){ return csvRect(p[0], p[1], p[2], p[3], 'e5p-white', p[4]); }).join('') + csvRect(84, 152, 4, 61, 'e5p-deep', 0);
      s += i ? csvRect(66, 128, 40, 22, 'e5p-teal', 0) + csvRect(66, 146, 18, 66, 'e5p-teal', 6) + csvRect(88, 146, 18, 66, 'e5p-teal', 6) : e5pDot(86, 58, 14, 'e5p-teal') + P.map(function(p){ return csvRect(p[0], p[1], p[2], p[3], 'e5p-teal', p[4]); }).join('');
      s = at(x, d, s) + e5pPart('heart', x + 86, 104, .42, {c:i ? 'e5p-amber' : 'e5p-white', d:d + 1});
      return s + at(x, d + 2, i ? e5pArrow(28, 88, 28, 180, 'e5p-amber', 9) + e5pArrow(144, 88, 144, 180, 'e5p-amber', 9) + [[52, 44], [120, 44], [50, 66], [122, 66]].map(function(q){ return e5pPart('star', q[0], q[1], .25, {c:'e5p-amber'}); }).join('') : e5pArrow(28, 180, 28, 88, 'e5p-teal', 9) + e5pArrow(144, 180, 144, 88, 'e5p-teal', 9));
    }), f.foot);
  };

  /* two wide panels, one above the other. art(y, i) draws in the panel whose top is y */
  function stack(f, h, hot, art){
    var s = '', y = 0;
    [f.a, f.b].forEach(function(p, i){
      s += csvText(180, y + 18, p.t, {fs:17, a:'middle', c:hot[i] ? 'csv-tc' : 'csv-th'}) + e5pIn(i * 4, csvRect(4, y + 28, 352, h, hot[i] ? 'e5p-hotbg' : 'e5p-bg', 18)) + art(y + 28, i);
      if (p.cap) s += csvText(180, y + h + 49, p.cap, {fs:15.5, a:'middle', c:'csv-t'});
      y += h + (p.cap ? 68 : 40);
    });
    return {h:y - 8, s:s};
  }
  /* an extinguisher around 0,0: body, handle, hose to the right */
  function ext(c){ return csvRect(-14, -18, 28, 50, c, 9) + csvRect(-6, -28, 12, 12, 'e5p-deep', 2) + e5pLine('M-10 -34 H10 L18 -40 M-6 -28 H16', 'e5p-line', 4) + csvRect(-14, -4, 28, 14, 'e5p-white', 0); }

  /* PPE: the order on, the order off */
  CSV_DRAW['e5-ppe-order'] = function(f){
    var X = [48, 136, 224, 312];
    return e5pFoot(stack(f, 104, [0, 1], function(y, i){
      return (i ? [3, 2, 0, 1] : [0, 1, 2, 3]).map(function(k, n){
        var c = i ? 'e5p-amber' : 'e5p-teal', x = X[n], a = k === 2 ? '<g transform="translate(' + x + ' ' + (y + 42) + ') scale(.86)">' + e5pLine('M-32 -4 H32', i ? 'e5p-hline' : 'e5p-line', 6) + csvRect(-27, -14, 54, 28, c, 12) + el(-13, 0, 9, 8, 'e5p-white') + el(13, 0, 9, 8, 'e5p-white') + '</g>' : e5pPart(['gown', 'mask', '', 'glove'][k], x, y + 42, .98, {c:c});
        return e5pIn(i * 4 + n, a + e5pLab(x, y + 92, f.n[k]) + (n < 3 ? e5pArrow(x + 36, y + 42, x + 53, y + 42, 'e5p-deep', 6) : ''));
      }).join('');
    }), f.foot);
  };

  /* Hand hygiene: hand rub on a clean-looking hand; a tap over a muddy hand with spores */
  CSV_DRAW['e5-hand-hygiene'] = function(f){
    return e5pFoot(e5pTwo(f, 184, [0, 0], function(x, i, d){
      if (!i) return at(x, d, csvRect(20, 116, 50, 74, 'e5p-teal', 9) + csvRect(28, 134, 34, 34, 'e5p-white', 4) + csvRect(36, 100, 18, 16, 'e5p-deep', 3) + csvRect(42, 80, 6, 22, 'e5p-deep', 1) + e5pLine('M38 78 H78 V86', 'e5p-line', 8) + e5pPart('drop', 45, 151, .42)) +
        at(x, d + 1, e5pPart('hand', 120, 146, 1.35, {c:'e5p-deep'}) + e5pPart('drop', 78, 104, .3)) + at(x, d + 2, [[112, 60, 0], [146, 68, 30], [150, 98, 10]].map(function(q){ return '<g opacity=".5">' + e5pPart('germ', q[0], q[1], .34, {rot:q[2]}) + '</g>'; }).join(''));
      function sp(a, b){ return e5pDot(a, b, 8.5, 'e5p-amber') + e5pDot(a, b, 5.8, 'e5p-white') + e5pDot(a, b, 3.6, 'e5p-amber'); }
      return at(x, d, e5pLine('M14 62 H64 Q78 62 78 76 V84', 'e5p-line', 15) + e5pLine('M40 58 V44 M28 43 H52', 'e5p-line', 6) + csvRect(71, 90, 14, 104, 'e5p-soft', 0) + e5pLine('M73 92 V192 M83 92 V192', 'e5p-tline', 2)) +
        at(x, d + 1, e5pPart('hand', 98, 138, 1.35, {c:'e5p-deep'}) + e5pShape('M84 138 C92 130 104 136 108 144 C116 152 100 162 92 156 C82 156 78 146 84 138 Z', 'e5p-gold') + sp(110, 114) + sp(89, 118)) +
        at(x, d + 2, sp(66, 184) + sp(90, 194) + e5pLine('M52 206 H104 M64 206 V213 M78 206 V213 M92 206 V213', 'e5p-line', 4) + e5pPoint(140, 74, f.spore, 138, 80, 116, 106, {c:'csv-tc'}));
    }), f.foot);
  };

  /* Catheter: the bag below the bladder, or above it */
  CSV_DRAW['e5-urinary-catheters'] = function(f){
    return e5pTwo(f, 204, [0, 1], function(x, i, d){
      var B = 'M56 62 C82 62 94 80 88 98 C84 112 70 118 63 124 H49 C42 118 28 112 24 98 C18 80 30 62 56 62 Z', by = i ? 40 : 146;
      var tube = i ? 'M56 104 V172 Q56 192 76 192 H112 Q132 192 132 172 V96' : 'M56 104 V134 Q56 142 64 142 H124 Q132 142 132 148';
      var s = e5pShape(B, 'e5p-white') + e5pShape(i ? 'M26 78 H86 C98 104 72 114 63 124 H49 C40 114 14 104 26 78 Z' : 'M24 98 H88 C84 112 70 118 63 124 H49 C42 118 28 112 24 98 Z', 'e5p-gold') + e5pLine(B) + e5pLab(56, i ? 95 : 86, f.bl, {c:i ? 'e5p-onpus' : 'csv-tb'});
      s += e5pLine(tube, 'e5p-line', 11) + e5pLine(tube, 'e5p-sline e5p-golds', 5.5) + ring(56, 109, 8, 'e5p-teal', 'e5p-wline', 2);
      s += csvRect(108, by, 48, 58, 'e5p-white', 7) + csvRect(108, by + 26, 48, 32, 'e5p-gold', 7) + csvRect(108, by + 26, 48, 10, 'e5p-gold', 0) + e5pLine('M115 ' + by + ' H149 Q156 ' + by + ' 156 ' + (by + 7) + ' V' + (by + 51) + ' Q156 ' + (by + 58) + ' 149 ' + (by + 58) + ' H115 Q108 ' + (by + 58) + ' 108 ' + (by + 51) + ' V' + (by + 7) + ' Q108 ' + by + ' 115 ' + by);
      if (!i) s += e5pLine('M12 222 H160', 'e5p-mline', 4) + e5pPoint(20, 172, f.ba, 40, 157, 52, 118, {a:'start', c:'csv-th'});
      s = at(x, d, s);
      return s + at(x, d + 2, i ? e5pArrow(112, 212, 74, 212, 'e5p-amber', 8) + e5pArrow(36, 170, 36, 132, 'e5p-amber', 8) + e5pPart('bacteria', 92, 172, .42) + e5pPart('bacteria', 76, 150, .42, {rot:60}) + e5pPart('bacteria', 110, 150, .42, {rot:90}) : e5pArrow(80, 158, 100, 158, 'e5p-teal', 7));
    });
  };

  /* Fever: the setting moved up and the body follows; hyperthermia: the setting stayed, the body overshot */
  CSV_DRAW['e5-fever'] = function(f){
    return e5pFoot(e5pTwo(f, 196, [1, 1], function(x, i, d){
      var set = i ? 146 : 74, m = i ? 54 : 112, s = '';
      s += csvRect(38, 38, 28, 150, 'e5p-white', 14) + e5pDot(52, 192, 23, 'e5p-white') + csvRect(45, m, 14, 192 - m, 'e5p-amber', 7) + e5pDot(52, 192, 16, 'e5p-amber') + e5pLine('M38 173 V52 A14 14 0 0 1 66 52 V173 A23 23 0 1 1 38 173 Z');
      s = at(x, d, s + '<path d="M12 146 H100" class="e5p-ring"/>' + (i ? '' : e5pLab(134, 151, f.n, {c:'csv-tm'})));
      s += at(x, d + 1, e5pShape('M70 ' + set + ' L84 ' + (set - 9) + ' H94 V' + (set + 9) + ' H84 Z', 'e5p-teal') + e5pLab(133, set - (i ? 4 : 4), f[i ? 'b' : 'a'].lab, {c:'csv-th'}));
      return s + at(x, d + 2, i ? e5pArrow(20, 138, 20, 58, 'e5p-amber', 9) : e5pArrow(20, 138, 20, 80, 'e5p-amber', 9) + e5pLine('M78 180 l5 6 l-5 6 l5 6 M88 180 l5 6 l-5 6 l5 6', 'e5p-hline', 3));
    }), f.foot);
  };

  /* NG tube: nose, throat, the fork, stomach (side view, facing left: airway in front, food pipe behind) */
  CSV_DRAW['e5-ng-tubes'] = function(f){
    var B = 'M36 296 V218 C36 184 70 178 106 168 C114 164 114 150 112 142 C98 144 88 140 88 128 L91 118 L85 112 L90 104 L74 96 C74 90 86 76 88 64 C92 34 118 16 150 16 C192 16 212 44 208 78 C206 100 192 112 192 134 C192 158 206 168 232 176 C262 186 272 200 272 226 V296 Z';
    var s = e5pIn(0, e5pShape(B, 'e5p-soft') + e5pLine(B.replace(' V296 Z', ' V294').replace('M36 296', 'M36 294'))), N = 'M84 95 C104 82 140 78 150 92 C156 102 156 122 158 134';
    s += e5pIn(1, e5pPart('lungs', 88, 236, 1.2) + e5pPart('stomach', 208, 238, 1.2, {c:'e5p-deep'}));
    var es = N + ' C162 152 172 160 172 178 V200 C172 208 188 200 197 207', tr = 'M157 128 C156 148 136 156 134 172 C132 192 98 184 89 206';
    s += e5pIn(1, e5pLine(tr, 'e5p-line', 17) + e5pLine(es, 'e5p-line', 17) + e5pLine(tr, 'e5p-wline', 12) + e5pLine(es, 'e5p-wline', 12));
    s += e5pIn(3, e5pLine('M44 60 C52 92 66 100 84 95 ' + es.slice(6) + ' C202 214 208 226 212 236', 'e5p-tline', 5.5)) + e5pIn(4, e5pPart('cross', 122, 186, .5)) + e5pIn(4, e5pPart('check', 242, 204, .5));
    s += e5pIn(1, e5pLab(88, 288, f.lung) + e5pLab(206, 288, f.st));
    s += e5pIn(2, e5pPoint(222, 100, f.fork, 220, 104, 166, 136, {a:'start', fs:16, c:'csv-th'}) + csvText(222, 121, f.sw.split('\n'), {fs:15, lh:19}));
    return e5pFoot(e5pOne(292, 0, s), f.foot, 1);
  };

  /* Positions: gravity pulls the belly down, or fluid out of the mouth */
  CSV_DRAW['e5-positions'] = function(f){
    return e5pTwo(f, 190, [0, 0], function(x, i, d){
      var s = e5pLine(i ? 'M16 168 H156' : 'M28 76 L66 168 H156', 'e5p-line', 17) + e5pLine(i ? 'M16 168 H156' : 'M28 76 L66 168 H156', 'e5p-sline e5p-softs', 12) + e5pLine('M28 182 V206 M146 182 V206 M20 184 H156', 'e5p-line', 6);
      if (!i) return at(x, d, s) + at(x, d + 1, e5pDot(50, 62, 17, 'e5p-deep') + e5pLine('M66 98 L88 138', 'e5p-sline e5p-teals', 40) + e5pLine('M92 150 H148', 'e5p-sline e5p-teals', 18) + '<g transform="translate(69 102) rotate(-27)">' + e5pPart('lungs', 0, 0, .52, {c:'e5p-white'}) + '</g>' + el(91, 139, 14, 12, 'e5p-gold')) +
        at(x, d + 2, e5pArrow(112, 76, 112, 116, 'e5p-deep', 10) + e5pPoint(98, 52, f.lung, 100, 58, 78, 90, {a:'start', c:'csv-th'}) + e5pPoint(147, 108, f.belly, 136, 114, 101, 136, {c:'csv-th'}));
      return '<g transform="translate(0 -20)">' + at(x, d, s) + at(x, d + 1, csvRect(14, 146, 48, 16, 'e5p-white', 8) + e5pLine('M22 147 H54 Q61 147 61 154 Q61 161 54 161 H22 Q15 161 15 154 Q15 147 22 147', 'e5p-line', 2.4) + e5pLine('M84 138 H112', 'e5p-sline e5p-teals', 42) + e5pLine('M118 138 C130 134 136 146 150 150', 'e5p-sline e5p-teals', 22) + e5pLine('M78 132 C84 146 92 148 104 146', 'e5p-wline', 3) + e5pDot(40, 124, 21, 'e5p-deep') + e5pDot(34, 117, 2.6, 'e5p-white') + e5pDot(34, 131, 2.6, 'e5p-white') + e5pLine('M50 120 V129', 'e5p-wline', 3)) +
        at(x, d + 2, e5pLine('M51 132 C54 142 66 148 66 160 V184', 'e5p-sline e5p-golds', 6) + e5pPart('drop', 66, 200, .28, {c:'e5p-gold'}) + e5pArrow(92, 190, 92, 214, 'e5p-deep', 9)) + '</g>';
    });
  };

  /* Injections: one block of skin, fat and muscle; three needles, three angles */
  CSV_DRAW['e5-injections'] = function(f){
    function sy(x, y, a, L, d){ return e5pIn(d, '<g transform="translate(' + x + ' ' + y + ') rotate(' + a + ')">' + e5pLine('M0 0 H' + -L, 'e5p-line', 3) + csvRect(-L - 42, -8, 42, 16, 'e5p-white', 3) + csvRect(-L - 26, -6, 24, 12, 'e5p-teal', 1) + e5pLine('M' + -L + ' -8 V8 H' + (-L - 42) + ' V-8 Z', 'e5p-line', 2.4) + e5pLine('M' + (-L - 42) + ' 0 H' + (-L - 54) + ' M' + (-L - 54) + ' -8 V8', 'e5p-line', 4) + '</g>'); }
    var s = e5pIn(0, csvRect(4, 146, 352, 26, 'e5p-soft', 0) + csvRect(4, 172, 352, 54, 'e5p-gold', 0) + e5pShape('M4 226 H356 V286 Q356 304 338 304 H22 Q4 304 4 286 Z', 'e5p-deep'));
    s += e5pIn(1, e5pShape('M92 147 C98 136 120 136 126 147 Z', 'e5p-soft') + e5pLine('M4 146 H92 C98 135 120 135 126 146 H356'));
    s += sy(118, 152, 14, 48, 2) + sy(226, 196, 45, 82, 3) + sy(306, 268, 90, 132, 4) + e5pIn(3, '<g transform="translate(226 196) rotate(45)">' + csvRect(-34, -1.7, 35, 3.4, 'e5p-onpus', 1) + '</g>') + e5pIn(4, csvRect(304.3, 172, 3.4, 54, 'e5p-onpus', 0) + e5pLine('M306 227 V268', 'e5p-wline', 3));
    [66, 184, 300].forEach(function(x, i){ s += e5pIn(i + 2, e5pLab(x, 30, f.n[i], {c:'csv-th', fs:16}) + e5pLab(x, 51, f.g[i], {fs:16})); });
    s += e5pIn(0, e5pLab(16, 165, f.l[0], {a:'start'}) + e5pLab(16, 205, f.l[1], {a:'start', c:'e5p-onpus'}) + e5pLab(16, 271, f.l[2], {a:'start', c:'csv-tw'}));
    return e5pOne(300, 0, s);
  };

  /* Charting: a vague note, and a clear one */
  CSV_DRAW['e5-documentation'] = function(f){
    return e5pFoot(e5pTwo(f, 172, [1, 0], function(x, i, d){
      var p = i ? f.b : f.a, N = 'M20 44 H128 L152 68 V190 H20 Z';
      var s = out2(N, 'e5p-white', i ? 'e5p-line' : 'e5p-hline') + e5pLine('M128 44 V68 H152', i ? 'e5p-line' : 'e5p-hline') + e5pLab(86, 90, p.q, {fs:16});
      s = at(x, d, s);
      var T = 'M-28 -12 C-36 -18 -32 -30 -20 -30 H20 C32 -30 36 -18 28 -12 V24 Q28 30 22 30 H-22 Q-28 30 -28 24 Z';
      return s + (i ? at(x, d + 1, '<g transform="translate(86 153)">' + out2(T, 'e5p-gold', 'e5p-hline', 5) + '<g>' + e5pDot(31, -4, 12, 'e5p-white') + e5pDot(29, 14, 12, 'e5p-white') + '</g></g>') : e5pPart('q', x + 86, 142, 1.4, {c:'e5p-amber', d:d + 1}));
    }), f.foot);
  };

  /* Fire: the four RACE steps, then the extinguisher aimed at the base */
  CSV_DRAW['e5-fire-safety'] = function(f){
    var X = [50, 134, 218, 306], s = e5pLab(180, 28, f.race, {fs:16, c:'csv-th'});
    s += X.map(function(x, i){
      var a = !i ? e5pPart('stand', x - 12, 66, .85, {c:'e5p-deep'}) + e5pPart('stand', x + 13, 66, .85) : i < 3 ? e5pPart(['', 'bell', 'door'][i], x, 66, .82) : '<g transform="translate(' + x + ' 68) scale(.78)">' + ext('e5p-teal') + '</g>';
      return e5pIn(i + 1, a + e5pLab(x, 114, f.r[i]) + (i < 3 ? e5pArrow(x + 35, 66, x + 52, 66, 'e5p-deep', 5) : ''));
    }).join('');
    s += e5pIn(5, e5pLine('M20 132 H340', 'e5p-mline', 1.6) + e5pLab(180, 160, f.pass, {fs:16, c:'csv-th'}));
    s += e5pIn(6, '<g transform="translate(56 232) scale(1.3)">' + ext('e5p-teal') + '</g>' + e5pLine('M74 188 C104 184 104 214 118 224', 'e5p-line', 6) + e5pShape('M112 218 L126 222 L122 234 L108 228 Z', 'e5p-deep') + e5pShape('M126 226 L236 246 V276 L122 234 Z', 'e5p-white') + e5pLine('M134 232 L228 254 M132 236 L224 268', 'e5p-tline', 2.4));
    s += e5pIn(5, e5pPart('fire', 278, 226, 1.6, {c:'e5p-amber'}) + e5pLine('M226 277 H332', 'e5p-line', 5)) + e5pIn(7, e5pArrow(280, 290, 318, 290, 'e5p-teal', 6) + e5pArrow(284, 290, 246, 290, 'e5p-teal', 6) + e5pLab(172, 204, f.aim, {c:'csv-th'}));
    return e5pFoot(e5pOne(298, 0, s), f.foot, 1);
  };

  /* Delegation: chopping can be handed off, tasting the soup can't */
  CSV_DRAW['e5-delegation'] = function(f){
    return e5pFoot(e5pTwo(f, 160, [0, 0], function(x, i, d){
      if (!i) return at(x, d, csvRect(18, 124, 136, 44, 'e5p-deep', 8) + e5pDot(140, 146, 6, 'e5p-bg') + e5pShape('M76 132 C98 128 116 134 128 146 C112 156 94 160 76 158 Z', 'e5p-gold') + [31, 48, 65].map(function(q){ return e5pDot(q, 146, 7.5, 'e5p-gold'); }).join('')) +
        at(x, d + 1, '<g transform="translate(72 162) rotate(-66)">' + e5pShape('M0 -4 H60 V16 H14 C6 14 1 6 0 -4 Z', 'e5p-white') + e5pLine('M0 -4 H60 V16 H14 C6 14 1 6 0 -4 Z', 'e5p-line', 2.6) + csvRect(60, -4, 38, 13, 'e5p-teal', 5) + '</g>') + e5pPart('hand', x + 132, 76, .8, {d:d + 2, rot:-20}) ;
      return at(x, d, csvRect(12, 116, 26, 10, 'e5p-deep', 5) + csvRect(118, 116, 26, 10, 'e5p-deep', 5) + e5pShape('M30 100 H126 V158 Q126 174 110 174 H46 Q30 174 30 158 Z', 'e5p-teal') + el(78, 100, 48, 13, 'e5p-deep') + el(78, 101, 42, 9, 'e5p-gold')) +
        at(x, d + 1, e5pLine('M56 78 C48 68 64 62 56 50 M78 74 C70 64 86 58 78 46', 'e5p-mline', 3.4)) + at(x, d + 2, e5pLine('M104 92 L142 48', 'e5p-line', 6) + '<g transform="translate(101 96) rotate(-49)">' + el(0, 0, 13, 8, 'e5p-deep') + el(0, -1, 8, 4, 'e5p-gold') + '</g>');
    }), f.foot);
  };

  /* Priorities: a pyramid, starting at the wide base */
  CSV_DRAW['e5-prioritization'] = function(f){
    var s = '', H = 60;
    f.l.forEach(function(t, i){
      var y = 18 + i * (H + 5), a = 44 + i * 31, b = a + 27, l = t.split('\n');
      s += e5pIn(4 - i, e5pShape('M' + (184 - a) + ' ' + y + ' H' + (184 + a) + ' L' + (184 + b) + ' ' + (y + H) + ' H' + (184 - b) + ' Z', i === 3 ? 'e5p-amber' : i === 2 ? 'e5p-deep' : 'e5p-teal') + csvText(184, y + (l.length > 1 ? 26 : 36), l, {fs:16, a:'middle', c:'csv-tw', lh:20}));
    });
    s += e5pIn(1, e5pLab(36, 132, f.go, {fs:16, c:'csv-tc'}) + e5pArrow(32, 160, 32, 226, 'e5p-amber', 10));
    return e5pFoot(e5pOne(278, 0, s), f.foot, 1);
  };

  /* START triage: questions down the left, tags on the right */
  CSV_DRAW['e5-start-triage'] = function(f){
    var s = '', y = 16, H = [42, 58, 110, 42], F = ['e5p-teal', 'e5p-onpus', 'e5p-redtag', 'e5p-white'];   /* onpus: a dark that stays dark in both modes */
    f.q.forEach(function(q, i){
      var h = H[i], l = q.split('\n'), m = y + h / 2, T = 'M242 ' + m + ' L259 ' + (m - 23) + ' H343 Q349 ' + (m - 23) + ' 349 ' + (m - 17) + ' V' + (m + 17) + ' Q349 ' + (m + 23) + ' 343 ' + (m + 23) + ' H259 Z';
      s += e5pIn(i * 2, csvRect(10, y, 188, h, 'e5p-white', 10) + csvText(104, m + 5 - (l.length - 1) * 9.5, l, {fs:15, a:'middle', c:'csv-tb', lh:19}));
      s += e5pIn(i * 2 + 1, e5pArrow(200, m, 239, m, 'e5p-deep', 7) + (i < 3 ? e5pLab(217, m - 11, f.y, {c:'csv-th'}) : '') + e5pShape(T, F[i]) + (i === 3 ? e5pLine(T, 'e5p-sline e5p-golds', 4.5) : i === 1 ? e5pLine(T, 'e5p-mline', 1.6) : '') + e5pDot(256, m, 3.5, i === 3 ? 'e5p-gold' : i ? 'e5p-onblood' : 'e5p-bg') + csvText(306, m - 3, [f.g[i], f.w[i]], {fs:15, a:'middle', c:['csv-tw', 'e5p-onblood', 'e5p-onblood', 'csv-tb'][i], lh:18}));
      y += h;
      if (i < 3) { s += e5pIn(i * 2 + 1, e5pArrow(96, y + 2, 96, y + 22, 'e5p-deep', 7) + e5pLab(108, y + 18, f.n, {a:'start', c:'csv-th'})); y += 25; }
    });
    return e5pOne(y + 8, 0, s);
  };

  /* SBAR: four messages on a phone */
  CSV_DRAW['e5-sbar'] = function(f){
    var s = e5pIn(0, csvRect(58, 14, 290, 330, 'e5p-deep', 26) + csvRect(68, 32, 270, 288, 'e5p-white', 8) + csvRect(178, 21, 50, 5, 'e5p-white', 2.5) + e5pDot(203, 332, 6, 'e5p-white'));
    f.m.forEach(function(m, i){
      var y = 42 + i * 69;
      s += e5pIn(i * 2 + 1, e5pDot(32, y + 29, 19, 'e5p-teal') + e5pLab(32, y + 35.5, m[0], {fs:19, c:'csv-tw'}) + (i < 3 ? e5pArrow(32, y + 51, 32, y + 77, 'e5p-deep', 6) : ''));
      s += e5pIn(i * 2 + 2, e5pShape('M92 ' + y + ' H314 Q326 ' + y + ' 326 ' + (y + 12) + ' V' + (y + 46) + ' Q326 ' + (y + 58) + ' 314 ' + (y + 58) + ' H92 Q80 ' + (y + 58) + ' 80 ' + (y + 46) + ' V' + (y + 36) + ' L70 ' + (y + 29) + ' L80 ' + (y + 22) + ' V' + (y + 12) + ' Q80 ' + y + ' 92 ' + y + ' Z', 'e5p-bg') + e5pLab(94, y + 25, m[1], {a:'start', fs:16.5, c:'csv-th'}) + e5pLab(94, y + 45, m[2], {a:'start', c:'csv-t'}));
    });
    return e5pFoot(e5pOne(350, 0, s), f.foot);
  };

  /* Incident report and chart: one event, two papers, a wall between them */
  CSV_DRAW['e5-incident-reports'] = function(f){
    function gear(x, y, r, c){ var g = ''; for (var i = 0; i < 8; i++) g += '<g transform="rotate(' + i * 45 + ')">' + csvRect(-r * .22, -r * 1.32, r * .44, r * .6, c, 2) + '</g>'; return '<g transform="translate(' + x + ' ' + y + ')">' + g + e5pDot(0, 0, r, c) + e5pDot(0, 0, r * .42, 'e5p-white') + '</g>'; }
    var s = e5pIn(0, e5pPart('warn', 180, 38, .85) + e5pLab(180, 84, f.top, {fs:16, c:'csv-tc'}));
    s += e5pIn(1, e5pArrow(144, 96, 112, 120, 'e5p-deep', 8) + e5pArrow(216, 96, 248, 120, 'e5p-deep', 8));
    s += [f.a, f.b].map(function(p, i){
      var x = i ? 268 : 92;
      return e5pIn(i + 2, out2('M' + (x - 40) + ' 128 H' + (x + 40) + ' V222 H' + (x - 40) + ' Z', 'e5p-white') + e5pLine('M' + (x - 28) + ' 142 H' + (x + 28) + ' M' + (x - 28) + ' 153 H' + (x + 14), 'e5p-mline', 3) + (i ? e5pPart('heart', x, 190, .75) : gear(x - 9, 184, 13, 'e5p-teal') + gear(x + 16, 201, 9, 'e5p-deep')) + e5pLab(x, 246, p[0], {fs:16.5, c:'csv-th'}) + csvText(x, 267, p[1].split('\n'), {fs:15, a:'middle', lh:19}));
    }).join('');
    s += e5pIn(3, [0, 1, 2, 3, 4, 5].map(function(i){ return csvRect(171, 126 + i * 17, 18, 14, 'e5p-amber', 2); }).join(''));
    return e5pFoot(e5pOne(294, 0, s), f.foot, 1);
  };

  /* Chain of command: a ladder, read from the bottom */
  CSV_DRAW['e5-chain-of-command'] = function(f){
    var s = e5pIn(0, e5pLine('M46 18 V292 M106 18 V292', 'e5p-line', 8)), c = ['e5p-deep', 'e5p-teal', 'e5p-teal', 'e5p-teal'];
    f.r.forEach(function(r, i){
      var y = 48 + i * 68;
      s += e5pIn(8 - i * 2, e5pLine('M46 ' + y + ' H128', 'e5p-line', 8) + csvRect(124, y - 27, 222, 54, 'e5p-white', 10) + e5pLab(138, y + (r[1] ? -3 : 6), r[0], {a:'start', fs:16.5, c:'csv-th'}) + (r[1] ? e5pLab(138, y + 17, r[1], {a:'start', c:'csv-t'}) : ''));
    });
    s += e5pIn(1, e5pPart('stand', 76, 219, .95)) + e5pIn(3, e5pArrow(24, 262, 24, 52, 'e5p-teal', 10));
    return e5pFoot(e5pOne(298, 0, s), f.foot, 1);
  };

  /* Rapid response: a smoking house; code blue: a house in flames */
  CSV_DRAW['e5-rapid-response'] = function(f){
    return e5pFoot(e5pTwo(f, 180, [0, 1], function(x, i, d){
      var s = csvRect(38, 122, 96, 74, 'e5p-teal', 3) + e5pShape('M86 76 L148 126 H24 Z', 'e5p-deep') + csvRect(50, 138, 30, 28, 'e5p-white', 2) + csvRect(94, 146, 26, 50, 'e5p-white', 2);
      function pf(a, b, r){ return e5pDot(a, b, r, 'e5p-muted'); }
      s = at(x, d, s + e5pLine('M14 197 H158', 'e5p-line', 4));
      return s + at(x, d + 1, i ? e5pPart('fire', 60, 82, 1.05, {c:'e5p-amber'}) + e5pPart('fire', 108, 78, 1.25, {c:'e5p-amber'}) + e5pPart('fire', 65, 146, .8, {c:'e5p-amber'}) + e5pPart('fire', 107, 176, .7, {c:'e5p-amber'}) : pf(60, 146, 7) + pf(50, 138, 9) + pf(38, 124, 10) + pf(28, 106, 12) + pf(36, 86, 13) + pf(26, 64, 15) + pf(46, 60, 12));
    }), f.foot);
  };

  /* Quality improvement: burnt toast from a broken dial, good toast once it is fixed */
  CSV_DRAW['e5-quality-improvement'] = function(f){
    return e5pTwo(f, 180, [1, 0], function(x, i, d){
      var T = 'M-24 34 V-6 C-32 -12 -28 -24 -17 -24 H17 C28 -24 32 -12 24 -6 V34 Z', cx = i ? 86 : 104, s = '';
      s += '<g transform="translate(' + cx + ' 84)">' + (i ? out2(T, 'e5p-gold', 'e5p-hline', 5) : e5pShape(T, 'e5p-onpus') + e5pLine(T, 'e5p-mline', 1.6) + e5pLine('M-12 -8 l6 6 M4 2 l6 -7 M-8 12 l7 -4', 'e5p-mline', 3)) + '</g>';
      s += csvRect(cx - 50, 116, 100, 72, 'e5p-teal', 16) + csvRect(cx - 36, 112, 72, 9, 'e5p-deep', 4) + csvRect(cx - 40, 186, 16, 8, 'e5p-deep', 2) + csvRect(cx + 24, 186, 16, 8, 'e5p-deep', 2);
      s += e5pDot(cx, 153, 19, 'e5p-white') + (i ? e5pLine('M' + cx + ' 153 V140', 'e5p-tline', 5) : e5pLine('M' + (cx + 1) + ' 153 L' + (cx + 11) + ' 161 M' + (cx - 14) + ' 142 L' + (cx - 5) + ' 149 L' + (cx - 9) + ' 157 L' + (cx - 1) + ' 168', 'e5p-hline', 4));
      if (!i) s += '<g transform="translate(28 130)">' + e5pDot(0, 0, 12, 'e5p-deep') + e5pShape('M-20 46 C-20 24 -12 16 0 16 C12 16 20 24 20 46 Z', 'e5p-deep') + e5pShape('M-11 -8 V-19 C-20 -22 -16 -34 -7 -32 C-4 -39 6 -39 8 -32 C17 -34 20 -22 11 -19 V-8 Z', 'e5p-white') + e5pLine('M-11 -8 V-19 C-20 -22 -16 -34 -7 -32 C-4 -39 6 -39 8 -32 C17 -34 20 -22 11 -19 V-8 Z', 'e5p-line', 2.2) + '</g>' + e5pLine('M94 54 C89 49 99 45 94 39 M114 54 C109 49 119 45 114 39', 'e5p-mline', 3);
      return at(x, d, s) + (i ? e5pPart('check', x + 146, 60, .62, {d:d + 1}) : e5pPart('cross', x + 30, 62, .62, {d:d + 1}));
    });
  };

  /* Discharge: two timelines, empty until the end, or planned from day one */
  CSV_DRAW['e5-discharge-planning'] = function(f){
    return stack(f, 104, [1, 0], function(y, i){
      var m = y + 44, s = e5pLine('M74 ' + m + ' H' + (i ? 270 : 230), i ? 'e5p-tline' : 'e5p-mline', 6).replace('/>', i ? '/>' : ' stroke-dasharray="2 14"/>');
      s = e5pIn(i * 4, s + e5pPart('hospital', 42, m, .85, {c:i ? 'e5p-teal' : 'e5p-muted'}) + e5pLab(42, y + 92, f.s) + e5pLab(306, y + 92, f.e));
      if (!i) return s + e5pIn(2, e5pPart('person', 306, m - 2, .82, {c:'e5p-deep'}) + e5pPart('q', 254, m, .62, {c:'e5p-amber'}));
      return s + [['person', 104], ['house', 152], ['bottle', 200], ['book', 248]].map(function(p, n){ return e5pIn(5 + n, ring(p[1], m, 20, 'e5p-white', 'e5p-tline', 2.6) + e5pPart(p[0], p[1], m, .42, {c:'e5p-deep'})); }).join('') + e5pIn(9, e5pPart('car', 310, m, 1));
    });
  };
})();
