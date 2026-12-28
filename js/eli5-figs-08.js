/* Explain It pictures, batch 8: the drawings, no words (rules: ELI5-PICTURES-GUIDE.md) */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26000); }, 1000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }
(function(){
/* a title with one wide panel under it; returns the panel's top. o: hot */
function wide(y, h, t, hot, d){ return csvText(180, y + 18, t, {fs:17, a:'middle', c:hot ? 'csv-tc' : 'csv-th'}) + e5pIn(d || 0, csvRect(4, y + 28, 352, h, hot ? 'e5p-hotbg' : 'e5p-bg', 18)); }
function cap(y, t, d){ return csvText(180, y, t.split('\n'), {fs:15.5, a:'middle', c:'csv-t', lh:19, anim:true, d:d}); }
/* a smoke alarm on the ceiling, its middle at x, ceiling at y; on: it sounds */
function alarm(x, y, on, k){
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + (k || 1) + ')">' + csvRect(-30, 0, 60, 8, 'e5p-deep', 2) + e5pShape('M-25 8 H25 L19 24 H-19 Z', on ? 'e5p-amber' : 'e5p-teal') + e5pLine('M-10 16 H10', 'e5p-wline', 3) +
    (on ? e5pLine('M-34 18 Q-36 28 -28 35 M-46 18 Q-49 36 -36 46 M34 18 Q36 28 28 35 M46 18 Q49 36 36 46', 'e5p-hline', 3.5) : '') + '</g>';
}

/* Sickle cell crisis: round cells slip through a narrow vessel; curved ones jam it */
CSV_DRAW['e5-sickle-crisis'] = function(f){
  var s = '';
  [f.a, f.b].forEach(function(p, i){
    var y = i * 166, m = y + 82, d = i * 4;
    s += wide(y, 104, p.t, i, d) + e5pIn(d, csvRect(262, m - 38, 84, 76, i ? 'e5p-amber' : 'e5p-teal', 14) + e5pShape('M8 ' + (m - 32) + ' H96 C126 ' + (m - 32) + ' 130 ' + (m - 14) + ' 158 ' + (m - 14) + ' H262 V' + (m + 14) + ' H158 C130 ' + (m + 14) + ' 126 ' + (m + 32) + ' 96 ' + (m + 32) + ' H8 Z', 'e5p-white') +
      e5pLine('M10 ' + (m - 32) + ' H96 C126 ' + (m - 32) + ' 130 ' + (m - 14) + ' 158 ' + (m - 14) + ' H262 M10 ' + (m + 32) + ' H96 C126 ' + (m + 32) + ' 130 ' + (m + 14) + ' 158 ' + (m + 14) + ' H262') + e5pLab(304, m + 5, f.tissue, {c:'csv-tw'}));
    s += e5pIn(d + 1, i ? [[28, -18, 10], [32, 13, -20], [57, -7, 75], [64, 19, 5], [78, -21, -8], [86, 5, 100], [104, -14, 30], [106, 17, -25], [124, -1, 85], [145, 2, 75]].map(function(q){
        return '<path transform="translate(' + q[0] + ' ' + (m + q[1]) + ') rotate(' + q[2] + ')" d="M-15 -5 C-8 7 8 7 15 -5 C12 16 -12 16 -15 -5 Z" class="e5p-amber"/>'; }).join('')
      : [[26, -12], [38, 15], [62, -8], [80, 14], [100, -9], [122, 5]].map(function(q){ return e5pDot(q[0], m + q[1], 11, 'e5p-teal') + e5pDot(q[0], m + q[1], 4.5, 'e5p-dim'); }).join('') +
        [156, 190, 224].map(function(x){ return '<ellipse cx="' + x + '" cy="' + m + '" rx="13" ry="9" class="e5p-teal"/><ellipse cx="' + x + '" cy="' + m + '" rx="5" ry="3.5" class="e5p-dim"/>'; }).join('') + e5pLine('M243 ' + (m - 6) + ' l7 6 l-7 6'));
    s += cap(y + 152, p.cap, d + 2);
  });
  return e5pFoot({h:346, s:s}, f.foot);
};

/* Children aren't small adults: small tank, thin airway, blood pressure that drops late */
CSV_DRAW['e5-kids-not-small-adults'] = function(f){
  function tank(x, b, w, h, lv){ return csvRect(x, b - h, w, h, 'e5p-white', 6) + csvRect(x, b - lv, w, lv, 'e5p-teal', 5) + e5pLine('M' + (x + 6) + ' ' + (b - h) + ' H' + (x + w - 6) + ' Q' + (x + w) + ' ' + (b - h) + ' ' + (x + w) + ' ' + (b - h + 6) + ' V' + (b - 6) + ' Q' + (x + w) + ' ' + b + ' ' + (x + w - 6) + ' ' + b + ' H' + (x + 6) + ' Q' + x + ' ' + b + ' ' + x + ' ' + (b - 6) + ' V' + (b - h + 6) + ' Q' + x + ' ' + (b - h) + ' ' + (x + 6) + ' ' + (b - h) + ' Z') + csvRect(x + w / 2 - 6, b - h - 9, 12, 8, 'e5p-deep', 2); }
  function ring(x, y, r){ return e5pDot(x, y, r, 'e5p-amber') + e5pDot(x, y, r - 9, 'e5p-white') + '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="e5p-line"/>'; }
  return e5pThree(f.cols, 142, [0, 0, 1], function(x, i, d){
    var two = e5pLab(x + 32, 162, f.big) + e5pLab(x + 83, 162, f.kid);
    if (!i) return e5pIn(d + 1, tank(x + 10, 142, 46, 86, 62) + tank(x + 68, 142, 30, 44, 11) + two);
    if (i === 1) return e5pIn(d + 1, ring(x + 33, 104, 27) + ring(x + 84, 104, 14.5) + two);
    return e5pIn(d + 1, e5pLab(x + 56, 52, f.hr, {c:'csv-tc'}) + e5pLine('M' + (x + 12) + ' 104 C' + (x + 40) + ' 100 ' + (x + 66) + ' 82 ' + (x + 98) + ' 64', 'e5p-hline', 5) +
      e5pLab(x + 40, 157, f.bp, {c:'csv-th'}) + e5pLine('M' + (x + 12) + ' 128 H' + (x + 76), 'e5p-tline', 5) + e5pLine('M' + (x + 76) + ' 128 C' + (x + 88) + ' 128 ' + (x + 90) + ' 144 ' + (x + 97) + ' 162', 'e5p-hline', 5));
  });
};

/* Cystic fibrosis: the pipe under a sink, flowing and clogged */
CSV_DRAW['e5-cystic-fibrosis'] = function(f){
  return e5pFoot(e5pTwo(f, 164, [0, 1], function(x, i, d){
    var P = 'M' + (x + 58) + ' 84 V132 C' + (x + 58) + ' 172 ' + (x + 108) + ' 172 ' + (x + 108) + ' 132 C' + (x + 108) + ' 116 ' + (x + 114) + ' 110 ' + (x + 126) + ' 110 H' + (x + 142), s = '';
    s += e5pIn(d, e5pLine(P, 'e5p-line', 36) + e5pLine(P, 'e5p-sline e5p-' + (i ? 'golds' : 'softs'), 29) + csvRect(x + 152, 84, 10, 52, 'e5p-deep', 2));
    s += e5pIn(d, e5pShape('M' + (x + 14) + ' 44 H' + (x + 102) + ' L' + (x + 92) + ' 84 H' + (x + 24) + ' Z', 'e5p-white') + (i ? e5pShape('M' + (x + 17) + ' 56 H' + (x + 99) + ' L' + (x + 92) + ' 84 H' + (x + 24) + ' Z', 'e5p-gold') : '') + e5pLine('M' + (x + 14) + ' 44 L' + (x + 24) + ' 84 H' + (x + 43) + ' M' + (x + 73) + ' 84 H' + (x + 92) + ' L' + (x + 102) + ' 44') + csvRect(x + 7, 39, 102, 7, 'e5p-deep', 3));
    if (i) s += e5pIn(d + 1, [[58, 104, .34], [66, 140, .4], [97, 150, .32], [106, 124, .36], [131, 110, .36]].map(function(q){ return e5pDot(x + q[0], q[1], q[2] * 32, 'e5p-white') + e5pPart('germ', x + q[0], q[1], q[2]); }).join('') + e5pPart('cross', x + 143, 62, .55));
    else s += e5pIn(d + 1, e5pArrow(x + 58, 60, x + 58, 112, 'e5p-teal', 9) + e5pLine('M' + (x + 58) + ' 126 C' + (x + 58) + ' 166 ' + (x + 107) + ' 166 ' + (x + 107) + ' 134', 'e5p-tline', 9) + e5pArrow(x + 116, 110, x + 148, 110, 'e5p-teal', 9));
    return s;
  }), f.foot);
};

/* Erikson: eight steps, a person growing up on them */
CSV_DRAW['e5-erikson'] = function(f){
  var s = e5pIn(0, csvRect(4, 4, 352, 326, 'e5p-bg', 18));
  f.steps.forEach(function(p, i){
    var x = 12 + i * 23, y = 290 - i * 32, k = [.42, .46, .54, .62, .74, .78, .78, .76][i];
    s += e5pIn(i, csvRect(x, y, 348 - x, 34, i % 2 ? 'e5p-deep' : 'e5p-teal', 3) + e5pLab(348 - 10, y + 22, p[1], {a:'end', c:'csv-tw'}) + e5pLab(x + 14, y + 22, p[0], {a:'start', c:'csv-tw'}));
    s += e5pIn(i + 1, i ? e5pPart('stand', x + 12, y - 30 * k, k, {c:i % 2 ? 'e5p-teal' : 'e5p-deep'}) : e5pPart('baby', x + 11, y - 30 * k, k));
  });
  return {h:334, s:s};
};

/* Muscular dystrophy: muscle as balloons with a net, and without */
CSV_DRAW['e5-muscular-dystrophy'] = function(f){
  function bal(x, c, net){
    var s = '<ellipse cx="' + x + '" cy="98" rx="22" ry="54" class="' + c + '"/>' + e5pShape('M' + (x - 6) + ' 160 L' + x + ' 149 L' + (x + 6) + ' 160 Z', c), p = [], j;
    if (net) { for (j = -3; j <= 3; j++) { var w = Math.round(22 * Math.sqrt(1 - j * j * .0998) * 10) / 10; p.push([w, 98 + j * 17]); }
      for (j = 0; j < 6; j++) s += e5pLine('M' + (x - p[j][0]) + ' ' + p[j][1] + ' L' + (x + p[j + 1][0]) + ' ' + p[j + 1][1] + ' M' + (x + p[j][0]) + ' ' + p[j][1] + ' L' + (x - p[j + 1][0]) + ' ' + p[j + 1][1], 'e5p-wline', 2.2);
      s += '<ellipse cx="' + x + '" cy="98" rx="23" ry="55" class="e5p-line"/>'; }
    return s;
  }
  return e5pFoot(e5pTwo(f, 164, [0, 1], function(x, i, d){
    var c = x + 86, s = '';
    if (!i) return e5pIn(d + 1, bal(c - 51, 'e5p-teal', 1) + bal(c, 'e5p-teal', 1) + bal(c + 51, 'e5p-teal', 1)) + e5pIn(d + 2, e5pLab(c, 183, f.a.lab, {c:'csv-th'}));
    s += e5pIn(d + 1, bal(c - 51, 'e5p-teal') + bal(c, 'e5p-teal') + e5pShape('M' + (c - 73) + ' 84 l18 5 l-12 5 l14 7 l-21 2 Z M' + (c - 29) + ' 118 l-17 4 l10 5 l-11 6 l14 1 Z M' + (c - 5) + ' 45 l5 18 l5 -7 l4 14 l5 -21 Z M' + (c + 21) + ' 104 l-19 4 l11 5 l-14 7 l19 2 Z M' + (c - 22) + ' 88 l16 3 l-9 5 l8 5 l-15 2 Z', 'e5p-hotbg'));
    s += e5pIn(d + 2, [[0, -44, 12], [-9, -26, 13], [10, -24, 13], [-11, -4, 14], [10, -2, 14], [-9, 19, 14], [10, 20, 13], [0, 40, 14]].map(function(q, j){ return e5pDot(c + 51 + q[0], 98 + q[1], q[2], j % 3 === 1 ? 'e5p-muted' : 'e5p-gold'); }).join('') + e5pLab(c, 183, f.b.lab, {c:'csv-tc'}));
    return s;
  }), f.foot);
};

/* Newborn screening: a perfect-looking house, a fire inside the wall, an alarm that finds it */
CSV_DRAW['e5-newborn-screen'] = function(f){
  var s = e5pShape('M180 14 L340 92 H20 Z', 'e5p-teal') + csvRect(42, 92, 276, 158, 'e5p-white', 0) + csvRect(222, 92, 96, 158, 'e5p-hotbg', 0) + e5pLine('M42 92 V250 H318 V92 M222 92 V250');
  s = e5pIn(0, s);
  s += e5pIn(1, csvRect(66, 212, 84, 10, 'e5p-deep', 3) + csvRect(66, 184, 5, 58, 'e5p-deep', 2) + csvRect(145, 184, 5, 58, 'e5p-deep', 2) + e5pPart('baby', 108, 189, .8) + e5pLab(108, 152, f.baby, {c:'csv-th'}));
  s += e5pIn(2, e5pPart('fire', 270, 178, .85, {c:'e5p-amber'}) + e5pLab(270, 222, f.fire, {c:'csv-tc'}) + e5pLine('M284 146 C272 136 294 126 280 112 M266 146 C254 136 274 124 256 114 C242 106 226 114 208 106', 'e5p-mline', 4));
  s += e5pIn(3, alarm(160, 93, 1, .9) + e5pLab(180, 74, f.test, {c:'csv-tw', fs:16}));
  return e5pFoot(e5pOne(254, 0, s), f.foot);
};

/* Freud and Kohlberg: two roads with their towns in order */
CSV_DRAW['e5-freud-kohlberg'] = function(f){
  function road(m){ var s = e5pLine('M16 ' + m + ' H326', 'e5p-line', 22) + e5pShape('M322 ' + (m - 21) + ' L350 ' + m + ' L322 ' + (m + 21) + ' Z', 'e5p-deep'); for (var x = 18; x < 326; x += 20) s += e5pLine('M' + x + ' ' + m + ' h9', 'e5p-wline', 2.4); return s; }
  var s = wide(0, 146, f.a.t, 0, 0), X = [42, 110, 180, 250, 312], m = 101;
  s += e5pIn(1, road(m));
  f.a.towns.forEach(function(t, i){
    var up = !(i % 2), e = i === 4, x = X[i];
    s += e5pIn(i + 1, e5pDot(x, m, 14, 'e5p-white') + e5pDot(x, m, 9, 'e5p-teal') + e5pLine('M' + x + ' ' + (up ? m - 14 : m + 14) + ' V' + (up ? m - 24 : m + 24), 'e5p-line', 2.4) +
      e5pLab(e ? 346 : x, up ? m - 47 : m + 38, t[0], {c:'csv-th', a:e ? 'end' : 'middle'}) + e5pLab(e ? 346 : x, up ? m - 29 : m + 56, t[1], {c:'csv-t', a:e ? 'end' : 'middle'}));
  });
  var y = 190; m = y + 72; s += wide(y, 124, f.b.t, 0, 4);
  s += e5pIn(5, road(m));
  f.b.towns.forEach(function(t, i){
    var x = 62 + i * 113;
    s += e5pIn(i + 5, csvRect(x - 11, m - 34, 22, 52, 'e5p-white', 8) + csvRect(x - 9, m - 32, 18, 48, 'e5p-teal', 6) + e5pDot(x, m - 23, 6, 'e5p-gold') + e5pDot(x, m - 8, 5, 'e5p-dim') + e5pDot(x, m + 7, 5, 'e5p-dim') + e5pLab(x, m + 41, t[0], {c:'csv-th'}) + e5pLab(x, m + 59, t[1], {c:'csv-t', a:'middle'}));
  });
  return {h:y + 158, s:s};
};

/* Bronchiolitis: open straws, and straws swollen and stuffed with mucus */
CSV_DRAW['e5-rsv'] = function(f){
  return e5pFoot(e5pTwo(f, 164, [0, 1], function(x, i, d){
    return [-50, 0, 50].map(function(q, n){
      var c = x + 86 + q, s = csvRect(c - 16, 42, 32, 140, 'e5p-white', 4);
      if (i) s += e5pShape('M' + (c - 16) + ' 74 C' + (c - 4) + ' 80 ' + (c - 8) + ' 160 ' + (c - 16) + ' 172 Z M' + (c + 16) + ' 74 C' + (c + 4) + ' 80 ' + (c + 8) + ' 160 ' + (c + 16) + ' 172 Z', 'e5p-amber') + e5pShape('M' + (c - 10) + ' ' + (92 + n * 8) + ' q5 -8 10 -2 q6 -6 10 2 l-2 ' + (46 - n * 5) + ' q-6 9 -9 2 q-5 6 -8 -2 Z', 'e5p-gold');
      s += e5pLine('M' + (c - 16) + ' 42 V52 l-4 5 l4 5 l-4 5 l4 5 V182 M' + (c + 16) + ' 42 V52 l4 5 l-4 5 l4 5 l-4 5 V182');
      s += i ? e5pArrow(c, 50, c, 78, 'e5p-teal', 6) : e5pArrow(c - 7, 56, c - 7, 164, 'e5p-teal', 6) + e5pArrow(c + 7, 168, c + 7, 60, 'e5p-deep', 6);
      return e5pIn(d + n * .5, s);
    }).join('');
  }), f.foot);
};

/* After a tonsillectomy: an open mouth, two raw spots, blood going down the throat */
CSV_DRAW['e5-tonsillectomy'] = function(f){
  var s = e5pIn(0, '<ellipse cx="118" cy="126" rx="106" ry="112" class="e5p-teal"/><ellipse cx="118" cy="126" rx="88" ry="94" class="e5p-deep"/>' +
    e5pShape('M48 176 C40 100 74 62 118 62 C162 62 196 100 188 176 Z', 'e5p-soft') + e5pShape('M88 170 C84 122 98 106 118 106 C138 106 152 122 148 170 Z', 'e5p-white') +
    e5pShape('M108 62 H128 C127 82 130 90 130 96 C130 112 106 112 106 96 C106 90 109 82 108 62 Z', 'e5p-teal') +
    e5pShape('M42 190 C48 156 90 152 118 162 C146 152 188 156 194 190 C178 216 150 224 118 224 C86 224 58 216 42 190 Z', 'e5p-teal') + e5pLine('M42 190 C48 156 90 152 118 162 C146 152 188 156 194 190 C178 216 150 224 118 224 C86 224 58 216 42 190 Z M118 174 V206', 'e5p-wline', 3) +
    [0, 1, 2, 3].map(function(i){ return csvRect(73 + i * 23, i % 3 ? 35 : 42, 21, 20, 'e5p-oxy', 5); }).join(''));
  s += e5pIn(1, [68, 168].map(function(x){ return '<ellipse cx="' + x + '" cy="126" rx="14" ry="23" class="e5p-amber"/>' + e5pDot(x - 4, 116, 2.5, 'e5p-white') + e5pDot(x + 4, 125, 2.5, 'e5p-white') + e5pDot(x - 4, 135, 2.5, 'e5p-white'); }).join('') + e5pPoint(238, 78, f.raw, 234, 80, 180, 114, {a:'start', c:'csv-tc'}));
  s += e5pIn(2, [[95, 128, .28], [106, 146, .3], [141, 128, .28], [130, 146, .3]].map(function(q){ return e5pPart('drop', q[0], q[1], q[2], {c:'e5p-amber'}); }).join('') + e5pPoint(238, 142, f.blood, 234, 138, 139, 147, {a:'start'}));
  return e5pFoot(e5pOne(242, 0, s), f.foot, 1);
};

/* Vaccines: a germ on a leash that can make a small copy, and a photo of a germ */
CSV_DRAW['e5-vaccines'] = function(f){
  return e5pFoot(e5pTwo(f, 164, [0, 0], function(x, i, d){
    var s = '', j;
    if (i) return e5pIn(d + 1, csvRect(-50, -62, 100, 124, 'e5p-white', 5) + csvRect(-41, -53, 82, 82, 'e5p-soft', 2) + e5pPart('germ', 0, -12, 1.15, {c:'e5p-muted'}) + e5pLine('M-24 44 H24', 'e5p-mline', 4) + e5pLine('M-50 -57 Q-50 -62 -45 -62 H45 Q50 -62 50 -57 V57 Q50 62 45 62 H-45 Q-50 62 -50 57 Z') + csvRect(-16, -71, 32, 15, 'e5p-teal', 2), 'translate(' + (x + 86) + ' 116) rotate(-6)');
    for (j = 0; j < 8; j++) s += '<g transform="rotate(' + (j * 45 + 22) + ')">' + csvRect(-3, -50, 6, 22, 'e5p-amber', 2) + e5pDot(0, -48, 6.5, 'e5p-amber') + '</g>';
    s += e5pDot(0, 0, 35, 'e5p-amber') + e5pDot(-11, -9, 4, 'e5p-white') + e5pDot(11, -9, 4, 'e5p-white') + e5pLine('M-10 3 Q0 13 10 3', 'e5p-wline', 3.5) + e5pShape('M-31 16 Q0 33 31 16 L27 25 Q0 41 -27 25 Z', 'e5p-deep') + e5pDot(0, 36, 6, 'e5p-gold');
    return e5pIn(d, csvRect(x + 14, 116, 8, 66, 'e5p-deep', 2) + e5pLine('M' + (x + 18) + ' 126 C' + (x + 26) + ' 176 ' + (x + 48) + ' 164 ' + (x + 58) + ' 134')) + e5pIn(d + 1, s, 'translate(' + (x + 84) + ' 100)') +
      e5pIn(d + 2, e5pArrow(x + 112, 138, x + 128, 152, 'e5p-deep', 6) + e5pPart('germ', x + 146, 168, .5));
  }), f.foot, 1);
};

/* Lead poisoning: peeling paint, a hand, and the dust ends up in the growing brain */
CSV_DRAW['e5-lead-poisoning'] = function(f){
  function chips(a){ return a.map(function(q){ return '<path transform="translate(' + q[0] + ' ' + q[1] + ') rotate(' + q[2] + ')" d="M-6 -3 L1 -6 L7 -1 L3 5 L-5 4 Z" class="e5p-amber"/>'; }).join(''); }
  var s = e5pIn(0, csvRect(14, 16, 104, 152, 'e5p-white', 4) + csvRect(30, 30, 58, 70, 'e5p-deep', 3) + csvRect(36, 36, 20, 27, 'e5p-soft', 1) + csvRect(62, 36, 20, 27, 'e5p-soft', 1) + csvRect(36, 68, 20, 26, 'e5p-soft', 1) + csvRect(62, 68, 20, 26, 'e5p-soft', 1) + csvRect(24, 98, 70, 8, 'e5p-deep', 2) +
    csvRect(8, 166, 344, 6, 'e5p-deep', 3));
  s += e5pIn(1, e5pShape('M118 40 L100 46 L106 58 L96 66 L104 80 L98 92 L118 96 Z M14 116 L34 112 L30 124 L42 130 L28 140 L32 152 L14 150 Z', 'e5p-amber') + chips([[62, 122, 10], [84, 128, 60], [54, 146, 100], [76, 150, 20], [100, 140, 140], [46, 161, 0], [70, 161, 30], [96, 160, 80], [122, 161, 10], [142, 161, 50]]));
  s += e5pIn(2, e5pPart('hand', 178, 104, 1.35) + chips([[170, 108, 20], [184, 122, 80], [190, 104, 130], [174, 128, 0]]) + e5pArrow(118, 128, 142, 118, 'e5p-amber', 8));
  s += e5pIn(3, e5pShape('M222 166 C222 138 248 130 284 130 C320 130 346 138 346 166 Z', 'e5p-deep') + e5pDot(284, 78, 58, 'e5p-teal') + e5pPart('brain', 284, 70, 1.35, {c:'e5p-soft'}) + chips([[268, 56, 10], [300, 60, 70], [274, 80, 120], [294, 84, 20], [286, 48, 50]]) + e5pArrow(206, 90, 232, 82, 'e5p-amber', 8));
  s += e5pLab(66, 194, f.a) + e5pLab(178, 194, f.b) + e5pLab(284, 194, f.c);
  return e5pFoot(e5pOne(202, 0, s), f.foot);
};

/* Child abuse: the nurse sounds the alarm; others look for the fire */
CSV_DRAW['e5-child-abuse'] = function(f){
  return e5pFoot(e5pTwo(f, 156, [0, 0], function(x, i, d){
    if (!i) return e5pIn(d + 1, alarm(x + 86, 31, 1, 1.15)) + e5pIn(d, e5pLine('M' + (x + 36) + ' 176 C' + (x + 18) + ' 156 ' + (x + 54) + ' 138 ' + (x + 36) + ' 118 C' + (x + 26) + ' 106 ' + (x + 42) + ' 98 ' + (x + 40) + ' 90 M' + (x + 20) + ' 176 C' + (x + 8) + ' 162 ' + (x + 26) + ' 148 ' + (x + 16) + ' 134', 'e5p-mline', 5) + e5pPart('nurse', x + 106, 139, 1.55));
    return e5pIn(d, e5pPart('house', x + 72, 122, 1.8, {c:'e5p-deep'})) + e5pIn(d + 1, e5pLine('M' + (x + 122) + ' 138 L' + (x + 152) + ' 170', 'e5p-line', 13) + e5pDot(x + 98, 112, 40, 'e5p-teal') + e5pDot(x + 98, 112, 31, 'e5p-white') + e5pPart('fire', x + 98, 112, .72, {c:'e5p-amber'}));
  }), f.foot);
};

/* Hemophilia: a full crew fills the hole; one worker missing and it leaks */
CSV_DRAW['e5-hemophilia'] = function(f){
  var MAN = 'M7 -23 A7 7 0 1 1 -7 -23 A7 7 0 1 1 7 -23 Z M-9 -14 H9 Q14 -14 14 -9 V8 H9 V30 H-9 V8 H-14 V-9 Q-14 -14 -9 -14 Z';
  return e5pFoot(e5pTwo(f, 164, [0, 1], function(x, i, d){
    var c = x + 86, s = e5pIn(d, [0, 1, 2, 3].map(function(n){ var X = x + 29 + n * 38; return i && n === 2 ? '<path d="' + MAN + '" transform="translate(' + X + ' 70)" class="e5p-ring"/>' : e5pPart('stand', X, 70, 1, {c:n % 2 ? 'e5p-deep' : 'e5p-teal'}); }).join(''));
    s += e5pIn(d, e5pShape('M' + (x + 8) + ' 128 H' + (c - 48) + ' L' + (c - 27) + ' 184 H' + (x + 8) + ' Z M' + (x + 164) + ' 128 H' + (c + 48) + ' L' + (c + 27) + ' 184 H' + (x + 164) + ' Z', 'e5p-deep'));
    s += e5pIn(d + 1, [[-20, 175], [-4, 177], [12, 176], [-14, 163], [3, 164], [19, 163]].map(function(q){ return '<ellipse cx="' + (c + q[0] + 1) + '" cy="' + q[1] + '" rx="8.5" ry="6" class="e5p-gold"/>'; }).join(''));
    s += e5pIn(d + 2, i ? e5pArrow(c, 156, c, 112, 'e5p-amber', 10) + [[-24, 138, .42], [25, 138, .42], [-30, 116, .32], [30, 116, .32]].map(function(q){ return e5pPart('drop', c + q[0], q[1], q[2], {c:'e5p-amber'}); }).join('')
      : e5pShape('M' + (c - 51) + ' 122 H' + (c + 51) + ' L' + (c + 38) + ' 155 H' + (c - 38) + ' Z', 'e5p-teal') + e5pLab(c, 143, f.a.lab, {c:'csv-tw'}));
    return s;
  }), f.foot);
};

/* Lithium: the kidney is a bouncer at the exit; short of salt, it keeps lithium in */
CSV_DRAW['e5-lithium'] = function(f){
  var out = e5pTwo(f, 164, [0, 1], function(x, i, d){
    function li(a){ return a.map(function(q){ return e5pDot(x + q[0], q[1], 8, 'e5p-amber'); }).join(''); }
    function na(a){ return a.map(function(q){ return '<rect x="' + (x + q[0] - 6) + '" y="' + (q[1] - 6) + '" width="12" height="12" rx="2" transform="rotate(45 ' + (x + q[0]) + ' ' + q[1] + ')" class="e5p-teal"/>'; }).join(''); }
    var s = e5pIn(d, e5pShape('M' + (x + 96) + ' 60 H' + (x + 108) + ' V98 H' + (x + 96) + ' Z', 'e5p-deep') + csvRect(x + 8, 180, 156, 6, 'e5p-deep', 3) + csvRect(x + 70, 40, 64, 26, 'e5p-deep', 5) + e5pLab(x + 102, 58, f.kidney, {c:'csv-tw'}));
    s += e5pIn(d + 1, e5pPart('stand', x + (i ? 102 : 74), 141, 1.28, {c:'e5p-deep'}) + (i ? e5pLine('M' + (x + 90) + ' 129 L' + (x + 72) + ' 118', 'e5p-line', 8) : e5pLine('M' + (x + 86) + ' 129 L' + (x + 100) + ' 122', 'e5p-line', 8)));
    s += e5pIn(d + 2, i ? li([[16, 170], [34, 170], [52, 170], [70, 170], [25, 153], [43, 153], [61, 153], [16, 136], [34, 136], [52, 136], [25, 119], [44, 119], [142, 170]]) + na([[61, 135]]) + e5pArrow(x + 122, 140, x + 144, 140, 'e5p-amber', 4)
      : li([[18, 170], [42, 168], [126, 170], [150, 168], [138, 152]]) + na([[30, 154], [18, 134], [46, 142], [112, 170], [124, 150], [152, 146], [138, 168]]) + e5pArrow(x + 112, 122, x + 156, 122, 'e5p-teal', 12));
    return s;
  }), y = out.h + 14;
  out.s += e5pDot(98, y, 8, 'e5p-amber') + e5pLab(112, y + 5, f.li, {a:'start', c:'csv-tm'}) + '<rect x="194" y="' + (y - 6) + '" width="12" height="12" rx="2" transform="rotate(45 200 ' + y + ')" class="e5p-teal"/>' + e5pLab(214, y + 5, f.salt, {a:'start', c:'csv-tm'});
  return e5pFoot({h:y + 12, s:out.s}, f.foot, 1);
};

/* an engine dial, middle of its base at x,y; a: needle angle, -90 far left to 90 far right */
function dial(x, y, k, a){
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + e5pShape('M-44 8 V0 A44 44 0 0 1 44 0 V8 Z', 'e5p-white') + e5pLine('M20.5 -28.2 A35 35 0 0 1 35 0', 'e5p-hline', 9) + e5pLine('M-35 0 A35 35 0 0 1 12 -33', 'e5p-tline', 5) + e5pLine('M-44 8 V0 A44 44 0 0 1 44 0 V8 Z') +
    '<g transform="rotate(' + a + ')">' + e5pLine('M0 0 V-28', 'e5p-line', 5) + '</g>' + e5pDot(0, 0, 6, 'e5p-deep') + '</g>';
}
/* Serotonin syndrome and NMS: an engine revving too high; an engine seized and overheated */
CSV_DRAW['e5-ss-nms'] = function(f){
  function gear(x, y, r){ var s = '', j; for (j = 0; j < 8; j++) s += '<g transform="rotate(' + j * 45 + ')">' + csvRect(-r * .2, -r * 1.28, r * .4, r * .5, 'e5p-deep', 2) + '</g>'; return '<g transform="translate(' + x + ' ' + y + ')">' + s + e5pDot(0, 0, r, 'e5p-deep') + e5pDot(0, 0, r * .4, 'e5p-white') + '</g>'; }
  return e5pFoot(e5pTwo(f, 178, [1, 1], function(x, i, d){
    var s = i ? gear(x + 44, 80, 21) + gear(x + 91, 84, 18) + e5pLine('M' + (x + 26) + ' 104 L' + (x + 112) + ' 58', 'e5p-hline', 9) + e5pPart('thermo', x + 142, 78, 1.15, {c:'e5p-amber'}) : dial(x + 86, 96, 1.25, 76) + e5pLine('M' + (x + 20) + ' 50 l10 8 M' + (x + 152) + ' 50 l-10 8 M' + (x + 12) + ' 72 l12 4 M' + (x + 160) + ' 72 l-12 4', 'e5p-hline', 3.5);
    s = e5pIn(d + 1, s) + e5pIn(d + 2, (i ? csvRect(x + 14, 128, 74, 12, 'e5p-amber', 3) : e5pLine('M' + (x + 14) + ' 134 l6 -9 l7 19 l7 -22 l7 24 l7 -20 l7 18 l7 -22 l7 21 l6 -16 l5 7', 'e5p-hline', 3.5)) + e5pLab(x + 100, 139, f[i ? 'b' : 'a'].m, {a:'start'}));
    return s + e5pIn(d + 3, e5pPart(i ? 'calendar' : 'clock', x + 50, 178, .62) + e5pLab(x + 78, 183, f[i ? 'b' : 'a'].w, {a:'start'}));
  }), f.foot);
};

/* Antipsychotic movement problems on a time line: locked neck, shuffle, then lip smacking much later */
CSV_DRAW['e5-eps-td'] = function(f){
  var out = e5pThree(f.cols, 150, [0, 0, 1], function(x, i, d){
    var c = x + 56, s;
    if (!i) s = e5pShape('M' + (c - 44) + ' 140 C' + (c - 44) + ' 118 ' + (c - 26) + ' 114 ' + c + ' 114 C' + (c + 26) + ' 114 ' + (c + 44) + ' 118 ' + (c + 44) + ' 140 Z', 'e5p-teal') + e5pLine('M' + (c - 4) + ' 118 L' + (c - 14) + ' 92', 'e5p-tline', 16) + '<g transform="translate(' + (c - 22) + ' 68) rotate(-48)"><ellipse rx="21" ry="24" class="e5p-teal"/>' + e5pDot(-8, -5, 3, 'e5p-white') + e5pDot(8, -5, 3, 'e5p-white') + e5pLine('M-6 9 H6', 'e5p-wline', 3) + '</g>' + e5pLine('M' + (c + 12) + ' 116 L' + (c - 2) + ' 84', 'e5p-hline', 7) + e5pLine('M' + (c + 20) + ' 92 l10 -6 M' + (c + 16) + ' 78 l8 -9 M' + (c + 24) + ' 106 l12 -2', 'e5p-hline', 3.5);
    else if (i === 1) s = e5pDot(c + 18, 56, 12, 'e5p-teal') + e5pLine('M' + (c + 6) + ' 74 C' + (c - 8) + ' 82 ' + (c - 8) + ' 92 ' + (c - 6) + ' 104', 'e5p-tline', 17) + e5pLine('M' + (c - 6) + ' 106 L' + (c + 6) + ' 120 L' + (c + 2) + ' 136 H' + (c + 12) + ' M' + (c - 8) + ' 106 L' + (c - 10) + ' 122 L' + (c - 18) + ' 136 H' + (c - 9), 'e5p-tline', 8) + e5pLine('M' + (c + 4) + ' 78 L' + (c + 8) + ' 96 L' + (c + 24) + ' 92', 'e5p-line', 7) + e5pLine('M' + (c + 33) + ' 84 q5 6 0 13 M' + (c + 40) + ' 80 q8 10 0 21', 'e5p-hline', 3) + e5pLine('M' + (c - 44) + ' 137 h8 M' + (c - 32) + ' 137 h6', 'e5p-mline', 3);
    else s = e5pShape('M' + (c - 36) + ' 88 C' + (c - 22) + ' 68 ' + (c - 10) + ' 66 ' + c + ' 74 C' + (c + 10) + ' 66 ' + (c + 22) + ' 68 ' + (c + 36) + ' 88 C' + (c + 24) + ' 112 ' + (c - 24) + ' 112 ' + (c - 36) + ' 88 Z', 'e5p-deep') + e5pShape('M' + (c - 24) + ' 88 Q' + c + ' 80 ' + (c + 24) + ' 88 Q' + c + ' 102 ' + (c - 24) + ' 88 Z', 'e5p-white') + e5pShape('M' + (c - 13) + ' 90 H' + (c + 13) + ' V116 C' + (c + 13) + ' 132 ' + (c - 13) + ' 132 ' + (c - 13) + ' 116 Z', 'e5p-amber') + e5pLine('M' + c + ' 98 V114', 'e5p-wline', 2.6) + e5pLine('M' + (c - 42) + ' 66 q-8 20 0 42 M' + (c + 42) + ' 66 q8 20 0 42', 'e5p-hline', 3.5);
    return e5pIn(d + 1, s);
  });
  var y = 162;
  out.s += e5pIn(8, e5pArrow(12, y, 348, y, 'e5p-deep', 6) + [60, 180, 300].map(function(x){ return e5pDot(x, y, 7, x > 200 ? 'e5p-amber' : 'e5p-teal'); }).join(''));
  return e5pFoot(out, f.foot);
};

/* Therapeutic communication: a reply that lets the client set the bag down, and one that adds to the load */
CSV_DRAW['e5-therapeutic-communication'] = function(f){
  function bag(x, y, k, c){ return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + e5pShape('M-7 -20 L-13 -30 Q0 -25 13 -30 L7 -20 C26 -10 32 28 18 30 H-18 C-32 28 -26 -10 -7 -20 Z', c) + e5pLine('M-9 -19 H9', 'e5p-wline', 3) + '</g>'; }
  return e5pTwo(f, 168, [0, 1], function(x, i, d){
    var c = i ? 'e5p-amber' : 'e5p-teal', s;
    s = e5pIn(d, e5pPart('stand', x + (i ? 58 : 32), 149, 1.3, {c:'e5p-deep'}) + csvRect(x + 10, 188, 152, 4, 'e5p-deep', 2) + e5pPart('nurse', x + 134, 165, .76, {c:c}) + (i ? '' : bag(x + 74, 170, .6, 'e5p-muted')));
    if (i) s += e5pIn(d + 1, bag(x + 26, 144, .72, 'e5p-muted') + bag(x + 28, 110, .56, 'e5p-amber') + bag(x + 26, 80, .5, 'e5p-amber'));
    return s + e5pIn(d + 2, csvRect(x + 50, 40, 116, i ? 52 : 52, c, 12) + e5pShape('M' + (x + 122) + ' 90 H' + (x + 142) + ' L' + (x + 134) + ' 108 Z', c) + csvText(x + 108, 62, f[i ? 'b' : 'a'].say.split('\n'), {fs:15, a:'middle', c:'csv-tw', lh:19}));
  });
};

/* Alcohol withdrawal: the engine revs higher over the first days */
CSV_DRAW['e5-alcohol-withdrawal'] = function(f){
  return e5pFoot(e5pThree(f.cols, 146, [1, 1, 1], function(x, i, d){
    var A = [[164, 160, 150], [150, 138, 122], [122, 108, 84]][i];
    return e5pIn(d, e5pShape('M' + x + ' ' + A[0] + ' C' + (x + 40) + ' ' + A[0] + ' ' + (x + 60) + ' ' + A[1] + ' ' + (x + 112) + ' ' + A[2] + ' V160 Q' + (x + 112) + ' 176 ' + (x + 96) + ' 176 H' + (x + 16) + ' Q' + x + ' 176 ' + x + ' 160 Z', 'e5p-amber')) + e5pIn(d + 1, dial(x + (i === 2 ? 50 : 56), [118, 104, 80][i], [.8, .88, .92][i], [-10, 40, 82][i]));
  }), f.foot);
};

/* Suicide risk: a nurse beside the client, asking plainly; three steps to safety */
CSV_DRAW['e5-suicide-risk'] = function(f){
  var s = e5pIn(0, csvRect(40, 186, 280, 10, 'e5p-deep', 4) + e5pPart('nurse', 122, 141, 1.5) + e5pPart('person', 238, 142, 1.5, {c:'e5p-deep'}) + e5pPart('heart', 180, 152, .5, {c:'e5p-gold'}));
  s += e5pIn(1, csvRect(66, 16, 228, 58, 'e5p-teal', 14) + e5pShape('M118 72 H144 L128 92 Z', 'e5p-teal') + csvText(180, 40, f.ask.split('\n'), {fs:16.5, a:'middle', c:'csv-tw', lh:21}));
  f.steps.forEach(function(t, i){ var x = 12 + i * 113; s += e5pIn(i + 2, csvRect(x, 206, 110, 32, 'e5p-white', 16) + e5pLab(x + 55, 227, t, {c:'csv-th'})); });
  return e5pFoot(e5pOne(242, 0, s), f.foot);
};

/* Defense mechanisms: a painful feeling hits a shield: blocked, bounced onto someone else, or turned into something useful */
CSV_DRAW['e5-defense-mechanisms'] = function(f){
  function man(x, k, c){ return e5pPart('person', x, 180 - 29 * k, k, {c:c}); }
  function guard(x, y, a){ return '<g transform="translate(' + x + ' ' + y + ') rotate(' + a + ')">' + e5pLine('M-30 8 Q0 -14 30 8', 'e5p-line', 9) + '</g>'; }
  var out = e5pThree(f.cols, 150, [1, 1, 0], function(x, i, d){
    if (!i) return e5pIn(d, man(x + 56, 1, 'e5p-teal') + guard(x + 56, 100, 0)) + e5pIn(d + 1, e5pArrow(x + 56, 40, x + 56, 84, 'e5p-amber', 11));
    var s = man(x + 34, .9, 'e5p-teal') + guard(x + 38, 104, 16);
    if (i === 1) return e5pIn(d, s + man(x + 92, .48, 'e5p-deep')) + e5pIn(d + 1, e5pArrow(x + 20, 40, x + 38, 86, 'e5p-amber', 11)) + e5pIn(d + 2, e5pArrow(x + 62, 84, x + 90, 144, 'e5p-amber', 9));
    return e5pIn(d, s) + e5pIn(d + 1, e5pArrow(x + 20, 40, x + 38, 86, 'e5p-amber', 11)) + e5pIn(d + 2, e5pArrow(x + 56, 92, x + 78, 76, 'e5p-teal', 9) + '<g transform="translate(' + (x + 84) + ' 54) rotate(-20)">' + csvRect(-16, -3, 32, 6, 'e5p-deep', 1) + csvRect(-17, -13, 7, 26, 'e5p-teal', 2) + csvRect(10, -13, 7, 26, 'e5p-teal', 2) + csvRect(-23, -9, 6, 18, 'e5p-deep', 2) + csvRect(17, -9, 6, 18, 'e5p-deep', 2) + '</g>');
  }), y = out.h + 12;
  out.s += e5pIn(8, e5pArrow(108, y, 134, y, 'e5p-amber', 7) + e5pLab(142, y + 5, f.key, {a:'start', c:'csv-tm'}));
  return e5pFoot({h:y + 10, s:out.s}, f.foot);
};

/* Mania: the gas pedal stuck to the floor, and the fuel running out */
CSV_DRAW['e5-mania'] = function(f){
  return e5pFoot(e5pTwo(f, 164, [1, 1], function(x, i, d){
    var c = x + 86;
    if (!i) return e5pIn(d, dial(c, 94, 1.22, 84)) + e5pIn(d + 1, csvRect(x + 14, 178, 144, 7, 'e5p-deep', 3) + '<g transform="translate(' + (c - 4) + ' 171) rotate(4)">' + csvRect(-36, -5, 76, 9, 'e5p-amber', 3) + '</g>' + e5pShape('M' + (c - 34) + ' 116 H' + (c - 12) + ' V138 C' + (c + 2) + ' 146 ' + (c + 34) + ' 146 ' + (c + 34) + ' 158 V166 H' + (c - 36) + ' C' + (c - 38) + ' 150 ' + (c - 34) + ' 140 ' + (c - 34) + ' 116 Z', 'e5p-teal') + e5pArrow(x + 142, 122, x + 142, 160, 'e5p-amber', 9));
    return e5pIn(d, csvRect(x + 18, 56, 60, 124, 'e5p-white', 9) + csvRect(x + 20, 164, 56, 14, 'e5p-amber', 6) + e5pLine('M' + (x + 27) + ' 56 H' + (x + 69) + ' Q' + (x + 78) + ' 56 ' + (x + 78) + ' 65 V171 Q' + (x + 78) + ' 180 ' + (x + 69) + ' 180 H' + (x + 27) + ' Q' + (x + 18) + ' 180 ' + (x + 18) + ' 171 V65 Q' + (x + 18) + ' 56 ' + (x + 27) + ' 56 Z M' + (x + 66) + ' 84 H' + (x + 78) + ' M' + (x + 60) + ' 118 H' + (x + 78) + ' M' + (x + 66) + ' 150 H' + (x + 78), 'e5p-line', 3.5) + csvRect(x + 34, 42, 28, 12, 'e5p-deep', 3) + e5pArrow(x + 40, 76, x + 40, 156, 'e5p-amber', 9)) +
      e5pIn(d + 1, ['plate', 'cup', 'bed'].map(function(n, j){ return e5pPart(n, x + 124, 62 + j * 48, .66, {c:'e5p-muted'}); }).join(''));
  }), f.foot);
};

/* Schizophrenia: a phone with things added, and a phone with things missing */
CSV_DRAW['e5-schizophrenia'] = function(f){
  return e5pFoot(e5pTwo(f, 170, [1, 1], function(x, i, d){
    var c = x + 86, s = csvRect(c - 41, 40, 82, 150, 'e5p-deep', 13) + csvRect(c - 34, 52, 68, 122, i ? 'e5p-muted' : 'e5p-white', 5) + e5pDot(c, 182, 4, 'e5p-white'), j;
    s = e5pIn(d, s);
    if (!i) s += e5pIn(d + 1, [[-19, 124, -18], [4, 118, 24], [22, 140, -30], [-14, 153, 38], [9, 158, -12]].map(function(q, n){ return '<g transform="translate(' + (c + q[0]) + ' ' + q[1] + ') rotate(' + q[2] + ')">' + csvRect(-8, -8, 16, 16, n % 2 ? 'e5p-amber' : 'e5p-teal', 4) + '</g>'; }).join('') + e5pPart('warn', c, 84, .72)) +
      e5pIn(d + 2, e5pPart('bubble', x + 26, 82, .62, {c:'e5p-amber', flip:true}) + e5pPart('bubble', x + 146, 118, .62, {c:'e5p-amber'}) + e5pLine('M' + (x + 18) + ' 78 H' + (x + 34) + ' M' + (x + 138) + ' 114 H' + (x + 154), 'e5p-wline', 3) + e5pLine('M' + (x + 36) + ' 118 q-7 12 0 24 M' + (x + 26) + ' 112 q-11 18 0 36', 'e5p-hline', 3.5));
    else { for (j = 0; j < 9; j++) s += '<rect x="' + (c - 27 + (j % 3) * 19.5) + '" y="' + (92 + Math.floor(j / 3) * 24) + '" width="15" height="15" rx="4" style="stroke-dasharray:3 4" class="e5p-wline"/>';
      s += csvRect(c - 15, 64, 28, 15, 'e5p-white', 3) + csvRect(c + 14, 68, 4, 7, 'e5p-white', 1) + csvRect(c - 13, 66, 5, 11, 'e5p-amber', 1); }
    return s + e5pIn(d + 3, e5pDot(x + 150, 56, 15, 'e5p-amber') + e5pLine('M' + (x + 142) + ' 56 H' + (x + 158) + (i ? '' : ' M' + (x + 150) + ' 48 V64'), 'e5p-wline', 4.5));
  }), f.foot);
};

/* Four levels of anxiety: the same view through a camera that closes in, then freezes */
CSV_DRAW['e5-anxiety-levels'] = function(f){
  var s = '', H = 88, HOLE = [0, [40, 14, 86, 64], [55, 49, 30, 26], 0];
  f.lv.forEach(function(p, i){
    var x = i % 2 ? 184 : 4, y = i > 1 ? 166 : 0, d = i * 2, t = y + 28, h = HOLE[i];
    function box(a, b, w, k, q){ return 'M' + (a + q) + ' ' + b + ' H' + (a + w - q) + ' Q' + (a + w) + ' ' + b + ' ' + (a + w) + ' ' + (b + q) + ' V' + (b + k - q) + ' Q' + (a + w) + ' ' + (b + k) + ' ' + (a + w - q) + ' ' + (b + k) + ' H' + (a + q) + ' Q' + a + ' ' + (b + k) + ' ' + a + ' ' + (b + k - q) + ' V' + (b + q) + ' Q' + a + ' ' + b + ' ' + (a + q) + ' ' + b + ' Z'; }
    s += csvText(x + 86, y + 18, p.t, {fs:17, a:'middle', c:i > 1 ? 'csv-tc' : 'csv-th'});
    if (i < 3) s += e5pIn(d, e5pShape(box(x, t, 172, H, 14), 'e5p-bg') + e5pPart('sun', x + 24, t + 22, .5, {c:'e5p-gold'}) + e5pPart('house', x + 70, t + 50, .85) + e5pPart('stand', x + 102, t + 57, .66, {c:'e5p-deep'}) + csvRect(x + 141, t + 48, 6, 28, 'e5p-deep', 1) + e5pDot(x + 144, t + 38, 16, 'e5p-teal') + csvRect(x + 6, t + 74, 160, 5, 'e5p-deep', 2));
    if (h) s += e5pIn(d + 1, '<path fill-rule="evenodd" d="' + box(x, t, 172, H, 14) + ' ' + box(x + h[0], t + h[1], h[2], h[3], 6) + '" class="e5p-' + (i > 1 ? 'amber' : 'deep') + '"/>' + e5pLine(box(x + h[0], t + h[1], h[2], h[3], 6), 'e5p-wline', 3));
    if (i === 3) s += e5pIn(d + 1, e5pShape(box(x, t, 172, H, 14), 'e5p-muted') + e5pLine('M' + (x + 78) + ' ' + (t + 40) + ' L' + (x + 40) + ' ' + (t + 16) + ' L' + (x + 24) + ' ' + (t + 20) + ' M' + (x + 78) + ' ' + (t + 40) + ' L' + (x + 60) + ' ' + (t + 58) + ' L' + (x + 34) + ' ' + (t + 64) + ' L' + (x + 24) + ' ' + (t + 78) + ' M' + (x + 78) + ' ' + (t + 40) + ' L' + (x + 92) + ' ' + (t + 20) + ' L' + (x + 90) + ' ' + (t + 8) + ' M' + (x + 78) + ' ' + (t + 40) + ' L' + (x + 118) + ' ' + (t + 46) + ' L' + (x + 158) + ' ' + (t + 32) + ' M' + (x + 118) + ' ' + (t + 46) + ' L' + (x + 128) + ' ' + (t + 78) + ' M' + (x + 78) + ' ' + (t + 40) + ' L' + (x + 86) + ' ' + (t + 78), 'e5p-wline', 3));
    s += csvText(x + 86, t + H + 21, p.cap.split('\n'), {fs:15.5, a:'middle', c:'csv-t', lh:19, anim:true, d:d + 2});
  });
  return e5pFoot({h:329, s:s}, f.foot);
};

/* Trauma-informed care: the same toast; one alarm stays quiet, the other screams */
CSV_DRAW['e5-trauma-informed'] = function(f){
  return e5pFoot(e5pTwo(f, 168, [0, 1], function(x, i, d){
    var c = x + 86, s = e5pIn(d, e5pShape('M' + (c - 27) + ' 140 V120 C' + (c - 34) + ' 106 ' + (c + 34) + ' 106 ' + (c + 27) + ' 120 V140 Z', 'e5p-gold') + csvRect(c - 44, 134, 88, 48, 'e5p-deep', 12) + csvRect(c + 44, 146, 9, 7, 'e5p-deep', 2) + e5pLine('M' + (c - 28) + ' 150 H' + (c + 28) + ' M' + (c - 28) + ' 164 H' + (c + 10), 'e5p-wline', 3) + csvRect(x + 14, 183, 144, 6, 'e5p-teal', 3) + e5pLine('M' + (c - 10) + ' 102 q-7 -7 0 -14 t0 -14 M' + (c + 10) + ' 102 q-7 -7 0 -14 t0 -14', 'e5p-mline', 3.5));
    return s + e5pIn(d + 1, alarm(c, 31, i, 1.1) + (i ? e5pLine('M' + (x + 24) + ' 50 Q' + (x + 18) + ' 76 ' + (x + 36) + ' 92 M' + (x + 148) + ' 50 Q' + (x + 154) + ' 76 ' + (x + 136) + ' 92', 'e5p-hline', 4) : ''));
  }), f.foot);
};

/* MAOIs and tyramine: the bouncer turns tyramine away; sent home, it walks in and the vessel squeezes */
CSV_DRAW['e5-maoi-tyramine'] = function(f){
  var MAN = 'M7 -23 A7 7 0 1 1 -7 -23 A7 7 0 1 1 7 -23 Z M-9 -14 H9 Q14 -14 14 -9 V8 H9 V30 H-9 V8 H-14 V-9 Q-14 -14 -9 -14 Z', s = '';
  [f.a, f.b].forEach(function(p, i){
    var y = i * 166, m = y + 76, d = i * 4, dots = i ? [[88, 8], [104, -6], [122, 6], [142, -8], [162, 6], [184, -4]] : [[86, -10], [96, 10], [108, -4]];
    s += wide(y, 104, p.t, i, d) + e5pIn(d, e5pShape('M14 ' + (m + 4) + ' L62 ' + (m - 24) + ' Q74 ' + (m - 16) + ' 74 ' + (m + 4) + ' Z M14 ' + (m + 7) + ' H74 V' + (m + 28) + ' H14 Z', 'e5p-gold') + e5pDot(32, m + 18, 5, i ? 'e5p-hotbg' : 'e5p-bg') + e5pDot(56, m + 17, 6.5, i ? 'e5p-hotbg' : 'e5p-bg') + e5pDot(57, m - 6, 4.5, i ? 'e5p-hotbg' : 'e5p-bg'));
    s += e5pIn(d + 1, i ? '<path d="' + MAN + '" transform="translate(146 ' + (m + 2) + ') scale(1.25)" class="e5p-ring"/>' : e5pPart('stand', 146, m + 2, 1.25) + e5pLine('M134 ' + (m - 9) + ' L120 ' + (m - 18), 'e5p-tline', 8));
    var w = i ? 7 : 19, q = m - 6;
    s += e5pIn(d + 1, e5pShape('M206 ' + (q - 22) + ' C236 ' + (q - 22) + ' 240 ' + (q - w) + ' 262 ' + (q - w) + ' H290 C312 ' + (q - w) + ' 316 ' + (q - 22) + ' 346 ' + (q - 22) + ' V' + (q + 22) + ' C316 ' + (q + 22) + ' 312 ' + (q + w) + ' 290 ' + (q + w) + ' H262 C240 ' + (q + w) + ' 236 ' + (q + 22) + ' 206 ' + (q + 22) + ' Z', i ? 'e5p-amber' : 'e5p-teal') + e5pLab(276, m + 45, f.vessel));
    s += e5pIn(d + 2, dots.map(function(z){ return e5pDot(z[0], m + z[1], 6, 'e5p-amber') ; }).join('') + (i ? e5pArrow(276, q - 38, 276, q - 11, 'e5p-deep', 8) + e5pArrow(276, q + 32, 276, q + 11, 'e5p-deep', 8) : e5pLine('M226 ' + q + ' H320 M312 ' + (q - 7) + ' l8 7 l-8 7', 'e5p-wline', 4)));
    s += cap(y + 152, p.cap, d + 3);
  });
  s += e5pDot(142, 358, 6, 'e5p-amber') + e5pLab(154, 363, f.dot, {a:'start', c:'csv-tm'});
  return e5pFoot({h:370, s:s}, f.foot, 1);
};

/* Personality disorders: the same house in fog, storm and cloud */
CSV_DRAW['e5-personality-disorders'] = function(f){
  function cloud(x, y, k, c){ return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + e5pDot(-18, 0, 13, c) + e5pDot(0, -8, 17, c) + e5pDot(19, 0, 13, c) + csvRect(-31, 0, 63, 13, c, 6) + '</g>'; }
  return e5pFoot(e5pThree(f.cols, 146, [0, 0, 0], function(x, i, d){
    var c = x + 56, s = e5pIn(d, e5pShape('M' + x + ' 156 Q' + c + ' 138 ' + (x + 112) + ' 156 V160 Q' + (x + 112) + ' 176 ' + (x + 96) + ' 176 H' + (x + 16) + ' Q' + x + ' 176 ' + x + ' 160 Z', 'e5p-deep') + e5pPart('house', c, 124, .95));
    if (!i) return s + e5pIn(d + 1, [[14, 58, 60], [34, 76, 68], [8, 94, 78], [26, 112, 76], [10, 130, 70]].map(function(q){ return e5pLine('M' + (x + q[0]) + ' ' + q[1] + ' h' + q[2], 'e5p-wline', 13) + e5pLine('M' + (x + q[0]) + ' ' + q[1] + ' h' + q[2], 'e5p-mline', 7); }).join(''));
    if (i === 1) return s + e5pIn(d + 1, cloud(c, 68, 1.25, 'e5p-deep')) + e5pIn(d + 2, e5pShape('M' + (c + 34) + ' 82 L' + (c + 20) + ' 108 H' + (c + 31) + ' L' + (c + 24) + ' 134 L' + (c + 46) + ' 101 H' + (c + 35) + ' L' + (c + 45) + ' 82 Z', 'e5p-gold') + e5pLine('M' + (x + 18) + ' 88 l-6 16 M' + (x + 32) + ' 86 l-5 12 M' + (x + 14) + ' 116 l-5 13 M' + (x + 98) + ' 118 l-5 13', 'e5p-tline', 3.5));
    return s + e5pIn(d + 1, cloud(x + 34, 58, .85, 'e5p-muted') + cloud(x + 78, 66, .95, 'e5p-muted')) + e5pIn(d + 2, e5pLine('M' + (x + 8) + ' 104 q5 -6 10 0 t10 0 M' + (x + 84) + ' 100 q5 -6 10 0 t10 0 M' + (x + 8) + ' 122 q4 -5 8 0 t8 0 M' + (x + 90) + ' 118 q4 -5 8 0 t8 0', 'e5p-line', 3));
  }), f.foot);
};

/* Anorexia and bulimia: a locked pantry, an emptied pantry, and the heart both can harm */
CSV_DRAW['e5-eating-disorders'] = function(f){
  function jar(x, y, c){ return csvRect(x - 6, y - 17, 12, 4, 'e5p-deep', 1) + csvRect(x - 7, y - 13, 14, 13, c, 3); }
  var out = e5pTwo(f, 146, [0, 0], function(x, i, d){
    var c = x + 86, k = i ? c - 14 : c, s = csvRect(k - 44, 42, 88, 124, 'e5p-deep', 6) + csvRect(k - 42, 166, 9, 7, 'e5p-deep', 1) + csvRect(k + 33, 166, 9, 7, 'e5p-deep', 1);
    if (!i) return e5pIn(d, s + csvRect(k - 38, 48, 37, 112, 'e5p-teal', 3) + csvRect(k + 1, 48, 37, 112, 'e5p-teal', 3)) + e5pIn(d + 1, e5pDot(k, 104, 25, 'e5p-white') + e5pPart('lock', k, 103, .66, {c:'e5p-amber'}));
    s += csvRect(k - 38, 48, 76, 112, 'e5p-white', 2) + csvRect(k - 38, 82, 76, 4, 'e5p-deep', 0) + csvRect(k - 38, 120, 76, 4, 'e5p-deep', 0) + e5pShape('M' + (k - 44) + ' 44 L' + (k - 64) + ' 54 V174 L' + (k - 44) + ' 162 Z M' + (k + 44) + ' 44 L' + (k + 64) + ' 54 V174 L' + (k + 44) + ' 162 Z', 'e5p-teal') + jar(k - 24, 120, 'e5p-gold');
    return e5pIn(d, s) + e5pIn(d + 1, e5pShape('M' + (x + 134) + ' 138 H' + (x + 164) + ' L' + (x + 160) + ' 172 H' + (x + 138) + ' Z', 'e5p-amber') + csvRect(x + 131, 132, 36, 6, 'e5p-amber', 2) + e5pDot(x + 142, 127, 6, 'e5p-gold') + e5pDot(x + 155, 126, 7, 'e5p-teal') + e5pLine('M' + (x + 145) + ' 146 V164 M' + (x + 153) + ' 146 V164', 'e5p-wline', 2.4));
  }), y = out.h + 6;
  out.s += e5pIn(8, csvRect(4, y, 352, 66, 'e5p-hotbg', 14) + e5pPart('heart', 42, y + 33, .8, {c:'e5p-amber'}) + csvText(78, y + 28, f.heart.split('\n'), {fs:15, c:'csv-tb', lh:19}));
  return e5pFoot({h:y + 66, s:out.s}, f.foot);
};
})();
