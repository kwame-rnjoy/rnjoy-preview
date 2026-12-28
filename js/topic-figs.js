/* RNJoy Prep: one simple picture per big topic, with a one-line Key takeaway (pilot, December 2026: 10 topics).
 * Shown only AFTER the answer: under the reasons of a quiz question, in the answer reviews, and on the back of a flashcard; also on the
 * topic's Explain It page and cheat sheet. Never before answering, so a picture can't give an answer away.
 * Words and the list of questions, cards, pages and sheets for each picture: data/topic-figs.js. This file only draws.
 *
 * The drawing helpers, colors (light and dark) and the gentle draw-in animation are the cheat sheets' own (js/cheat-visuals.js,
 * css/cheat-visuals.css); the animation never runs with Reduce Motion, and the finished picture always makes sense on its own.
 * Nothing is drawn until a picture is needed: TopicFig makes the SVG when it appears on the screen. No image files, so it works offline.
 * kind 'photo' (RAAS, fetal circulation) is the exception: a picture from images/cards/ with numbered labels, like the Body Map diagrams. */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26000); }, 1000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

var TOPIC_FIGS = RNJOY.TOPIC_FIGS || [];
var FIG_FOR = null;   /* 'q:<id>' or 'c:<id>' to its picture, made the first time one is needed */
function topicFigFor(kind, id){
  if (!FIG_FOR) { FIG_FOR = {}; var its = RNJOY.TOPIC_FIG_ITEMS || {}; TOPIC_FIGS.forEach(function(f){
    var it = its[f.id] || {};
    (it.questions || []).forEach(function(x){ FIG_FOR['q:' + x] = f; }); (it.cards || []).forEach(function(x){ FIG_FOR['c:' + x] = f; });
    (f.eli5 || []).forEach(function(x){ FIG_FOR['e:' + x] = f; }); (f.sheets || []).forEach(function(x){ FIG_FOR['s:' + x] = f; });
  }); }
  return FIG_FOR[kind + ':' + id] || null;
}

/* ---------- drawing helpers for these pictures (tfFit, tfHead, tfCap, tfFoot and the ROME picture are in js/cheat-visuals.js: the ABG cheat sheet uses them too) ---------- */
function tfDots(pts, r, cls, d){ return '<g class="csv-in"' + csvD(d) + '>' + pts.map(function(p){ return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + r + '" class="' + cls + '"/>'; }).join('') + '</g>'; }
function tfNum(x, y, n){ return '<circle cx="' + x + '" cy="' + y + '" r="11" class="csv-teal"/>' + csvText(x, y + 5, String(n), {fs:13.5, a:'middle', c:'csv-tw'}); }
function tfDrop(x, y, cls){ return '<path d="M' + x + ' ' + (y - 7) + ' C' + (x + 6) + ' ' + y + ' ' + (x + 6) + ' ' + (y + 6) + ' ' + x + ' ' + (y + 6) + ' C' + (x - 6) + ' ' + (y + 6) + ' ' + (x - 6) + ' ' + y + ' ' + x + ' ' + (y - 7) + ' Z" class="' + cls + '"/>'; }

/* ---------- the pictures ---------- */
/* Insulin: the key that lets sugar into the cell (a house). a, b: {t, cap}, plus key, lock, blood, cell, dot, foot */
CSV_DRAW.key = function(f){
  var s = '', w = 166;
  [f.a, f.b].forEach(function(p, i){
    var x = i ? 186 : 8, d = i * 4, bad = i === 1;
    s += tfHead(x, w, 18, p.t, bad);
    /* the blood, with sugar in it */
    s += '<g class="csv-in"' + csvD(d) + '>' + csvRect(x, 46, w, 56, bad ? 'csv-hotbox' : 'csv-mintc', 12) + csvText(x + 10, 64, f.blood, {fs:13, c:'csv-tb'}) + '</g>';
    s += tfDots(bad ? [[70, 58], [92, 62], [114, 57], [136, 63], [152, 76], [30, 84], [52, 80], [74, 86], [96, 82], [118, 87], [138, 86]].map(function(q){ return [x + q[0], q[1]]; }) : [[96, 62], [124, 82], [60, 84]].map(function(q){ return [x + q[0], q[1]]; }), 6, 'tf-sugar', d + 1);
    /* the cell: a house with a door */
    s += '<g class="csv-in"' + csvD(d) + '><path d="M' + (x + 44) + ' 154 L' + (x + 102) + ' 122 L' + (x + 160) + ' 154 V216 H' + (x + 44) + ' Z" class="csv-mintc tf-bold"/>' +
      csvText(x + 102, 150, f.cell, {fs:13, a:'middle', c:'csv-tb'}) +
      (bad ? '<rect x="' + (x + 52) + '" y="170" width="30" height="46" rx="3" class="tf-door"/>' : '<path d="M' + (x + 52) + ' 170 V216 M' + (x + 82) + ' 170 V216 M' + (x + 52) + ' 170 H' + (x + 82) + '" class="csv-ln strong"/>') + '</g>';
    if (bad) {
      /* a padlock on the door */
      s += '<g class="csv-in"' + csvD(d + 2) + '><path d="M' + (x + 61) + ' 191 V186 a6 6 0 0 1 12 0 V191" class="csv-ln hot"/><rect x="' + (x + 57) + '" y="191" width="20" height="15" rx="3" class="csv-hotfill"/></g>';
      s += csvPath('M' + (x + 20) + ' 108 V190 H' + (x + 34), 'hot', d + 3) + csvPath('M' + (x + 32) + ' 182 l14 16 M' + (x + 46) + ' 182 l-14 16', 'hot', d + 3);
      s += csvText(x + 121, 190, tfFit(f.lock, 72, 13, true), {fs:13, a:'middle', c:'csv-tc', lh:16, anim:true, d:d + 2});
    } else {
      s += csvPath('M' + (x + 20) + ' 108 V193 H' + (x + 64) + ' M' + (x + 57) + ' 187 L' + (x + 64) + ' 193 L' + (x + 57) + ' 199', 'strong', d + 2);
      s += tfDots([[x + 100, 178], [x + 122, 172], [x + 142, 182], [x + 112, 200], [x + 136, 204]], 6, 'tf-sugar', d + 3);
      /* the key, beside the arrow */
      s += '<g class="csv-in"' + csvD(d + 1) + '><circle cx="' + (x + 35) + '" cy="119" r="8" class="csv-ln strong tf-arrow"/>' + csvPath('M' + (x + 35) + ' 127 V156 M' + (x + 35) + ' 146 H' + (x + 42) + ' M' + (x + 35) + ' 155 H' + (x + 42), 'strong tf-arrow') + '</g>';
      s += csvText(x + 48, 121, f.key, {fs:13, c:'csv-th', anim:true, d:d + 1});
    }
  });
  var a = tfCap(8, 166, 238, f.a.cap, {d:3}), b = tfCap(186, 166, 238, f.b.cap, {d:7, bold:true, c:'csv-tc'}), y = 238 + Math.max(a.h, b.h);
  s += a.s + b.s;
  s += '<circle cx="' + 118 + '" cy="' + (y + 1) + '" r="6" class="tf-sugar"/>' + csvText(130, y + 5.5, f.dot, {fs:13, c:'csv-tm'});
  var ft = tfFoot(y + 18, f.foot, 8);
  return {h:y + 18 + ft.h, s:s + ft.s};
};

/* Heart failure: the two pumps, and where fluid backs up. lungs, body: [title, signs]; l, r: pump labels; back; foot */
CSV_DRAW.pumps = function(f){
  var s = '';
  function place(y, p, d){
    return '<g class="csv-in"' + csvD(d) + '>' + csvRect(8, y, 344, 62, 'csv-hotbox', 14) + csvText(180, y + 25, p[0], {fs:16, a:'middle', c:'csv-tc'}) + csvText(180, y + 46, p[1], {fs:13.5, a:'middle', c:'csv-t'}) + '</g>';
  }
  s += place(4, f.lungs, 2) + place(250, f.body, 5);
  /* the two pumps, side by side: the heart's own left side is on the viewer's right */
  s += '<g class="csv-in"' + csvD(0) + '><path d="M180 226 C120 196 92 168 96 140 C100 112 150 102 180 128 C210 102 260 112 264 140 C268 168 240 196 180 226 Z" class="csv-mintc tf-bold"/><path d="M180 128 V226" class="csv-ln strong"/></g>';
  s += csvText(139, 150, tfFit(f.r, 70, 14, true), {fs:14, a:'middle', c:'csv-th', lh:17}) + csvText(221, 150, tfFit(f.l, 70, 14, true), {fs:14, a:'middle', c:'csv-th', lh:17});
  /* left side fails: back up into the lungs. right side fails: back into the body */
  s += csvPath('M232 106 V76 M224 86 L232 75 L240 86', 'hot tf-arrow', 1) + csvText(250, 90, tfFit(f.back, 96, 13, true), {fs:13, c:'csv-tc', anim:true, d:1, lh:16});
  s += csvPath('M128 210 V242 M120 232 L128 243 L136 232', 'hot tf-arrow', 4) + csvText(112, 224, tfFit(f.back, 96, 13, true), {fs:13, a:'end', c:'csv-tc', anim:true, d:4, lh:16});
  var ft = tfFoot(324, f.foot, 6);
  return {h:324 + ft.h, s:s + ft.s};
};

/* Stroke: a blocked hose and a burst hose. a, b: {t, lab, cap}, cells, foot */
CSV_DRAW.hoses = function(f){
  var s = '', y = 0;
  [f.a, f.b].forEach(function(p, i){
    var d = i * 5, py = y + (i ? 80 : 62);
    s += csvText(8, y + 18, p.t, {fs:15, c:'csv-th'});
    s += csvPath('M14 ' + py + ' H' + (i ? 168 : 178), 'tf-hose', d);
    s += csvPath((i ? 'M212 ' : 'M206 ') + py + ' H262', 'tf-hose tf-dry', d + 2);
    [44, 96].forEach(function(x, j){ s += csvPath('M' + x + ' ' + (py - 6) + ' L' + (x + 8) + ' ' + py + ' L' + x + ' ' + (py + 6), 'strong', d + 1); });
    if (!i) s += '<g class="csv-in"' + csvD(d + 2) + '><rect x="176" y="' + (py - 13) + '" width="32" height="26" rx="11" class="csv-hotfill"/></g>';
    else {
      s += csvPath('M168 ' + (py - 11) + ' L176 ' + (py - 4) + ' L169 ' + (py + 3) + ' L177 ' + (py + 11) + ' M212 ' + (py - 11) + ' L204 ' + (py - 4) + ' L211 ' + (py + 3) + ' L203 ' + (py + 11), 'hot', d + 2);
      s += '<g class="csv-in"' + csvD(d + 3) + '>' + [[190, -18], [176, -24], [205, -25], [190, 4], [180, 22], [200, 24], [190, 36]].map(function(q){ return tfDrop(q[0], py + q[1], 'csv-hotfill'); }).join('') + '</g>';
    }
    /* the brain cells past it */
    s += '<g class="csv-in"' + csvD(d + 3) + '>' + [[282, -12], [306, -12], [330, -12], [294, 10], [318, 10], [342, 10]].map(function(q){ return '<circle cx="' + q[0] + '" cy="' + (py + q[1]) + '" r="9" class="tf-starved"/>'; }).join('') + '</g>';
    s += csvText(312, py + 38, f.cells, {fs:13, a:'middle', c:'csv-tm'});
    var lx = i ? 190 : 192;
    s += csvText(lx, py - (i ? 34 : 20), p.lab, {fs:13.5, a:'middle', c:'csv-tc', anim:true, d:d + 2});
    var c = tfFit(p.cap, i ? 152 : 170, 13.5);
    s += csvText(8, py + 38, c, {fs:13.5, c:'csv-t', lh:17, anim:true, d:d + 4});
    y = py + 38 + c.length * 17 + (i ? 10 : 4);
    if (!i) { s += csvPath('M8 ' + (y - 6) + ' H352', 'csv-rule'); y += 8; }
  });
  var ft = tfFoot(y, f.foot, 10, true);
  return {h:y + ft.h, s:s + ft.s};
};

/* Potassium: three heart tracings. rows: [{t, s, shape:'low'|'ok'|'high', marks:[text, text]}], foot */
CSV_DRAW.traces = function(f){
  var s = '', y = 4;
  /* one beat, 124 wide: small P, QRS, T (and U) */
  function beat(x, b, k){
    function p(dx, dy){ return (x + dx) + ' ' + (b - dy); }
    if (k === 'low') return ' L' + p(10, 0) + ' Q' + p(17, 10) + ' ' + p(24, 0) + ' L' + p(34, 0) + ' L' + p(37, -5) + ' L' + p(42, 38) + ' L' + p(47, -8) + ' L' + p(50, 0) + ' L' + p(62, 0) + ' Q' + p(71, 5) + ' ' + p(80, 0) + ' Q' + p(91, 22) + ' ' + p(102, 0) + ' L' + p(124, 0);
    if (k === 'high') return ' L' + p(12, 0) + ' Q' + p(18, 4) + ' ' + p(24, 0) + ' L' + p(30, 0) + ' L' + p(36, -6) + ' L' + p(46, 34) + ' L' + p(58, -12) + ' L' + p(66, 0) + ' L' + p(72, 2) + ' L' + p(83, 44) + ' L' + p(94, 0) + ' L' + p(124, 0);
    return ' L' + p(10, 0) + ' Q' + p(17, 10) + ' ' + p(24, 0) + ' L' + p(34, 0) + ' L' + p(37, -5) + ' L' + p(42, 38) + ' L' + p(47, -8) + ' L' + p(50, 0) + ' L' + p(64, 0) + ' Q' + p(78, 26) + ' ' + p(92, 0) + ' L' + p(124, 0);
  }
  f.rows.forEach(function(r, i){
    var bad = r.shape !== 'ok', h = 102, b = y + 60, x0 = 100;
    s += '<g class="csv-in"' + csvD(i * 2) + '>' + csvRect(8, y, 344, h, bad ? 'csv-hotbox' : 'csv-mintc', 12) + '</g>';
    s += csvText(18, y + 36, r.t, {fs:17, c:bad ? 'csv-tc' : 'csv-th'}) + csvText(18, y + 54, r.s, {fs:12.5, c:'csv-t'});
    s += csvPath('M' + x0 + ' ' + b + beat(x0, b, r.shape) + beat(x0 + 124, b, r.shape), (bad ? 'hot' : 'strong') + ' tf-trace', i * 2 + 1);
    (r.marks || []).forEach(function(m){   /* [words, x, the spot it points to] */
      s += csvPath('M' + (x0 + m[1]) + ' ' + (b + 20) + ' L' + (x0 + m[2]) + ' ' + (b + 8), 'csv-lead', i * 2 + 2) + csvText(x0 + m[1], b + 33, m[0], {fs:13, a:'middle', c:'csv-tb', anim:true, d:i * 2 + 2});
    });
    y += h + 8;
  });
  var ft = tfFoot(y, f.foot, 6);
  return {h:y + ft.h, s:s + ft.s};
};

/* Kidneys: a filter that works and one that has slowed down. a, b: {t, cap}, big, small, urine, blood, foot */
CSV_DRAW.filter = function(f){
  var s = '', w = 166;
  [f.a, f.b].forEach(function(p, i){
    var x = i ? 186 : 8, cx = x + 83, d = i * 4, bad = i === 1;
    s += tfHead(x, w, 18, p.t, bad);
    /* the bowl of blood, narrowing to the filter */
    s += '<g class="csv-in"' + csvD(d) + '><path d="M' + (x + 8) + ' 40 H' + (x + 158) + ' L' + (cx + 34) + ' 128 H' + (cx - 34) + ' Z" class="' + (bad ? 'csv-hotbox' : 'csv-mintc') + '"/></g>';
    s += '<path d="M' + (cx - 34) + ' 128 H' + (cx + 34) + '" class="csv-ln ' + (bad ? 'hot' : 'strong') + ' tf-mesh"/>';
    s += csvText(cx, 58, f.blood, {fs:13, a:'middle', c:'csv-tb'});
    s += tfDots([[cx - 30, 78], [cx + 4, 76], [cx + 34, 80], [cx - 8, 104]], 9, 'tf-cell', d + 1);
    if (bad) {
      s += tfDots([[-52, 72], [-13, 78], [18, 92], [52, 68], [-34, 98], [-22, 116], [0, 120], [12, 112], [24, 118], [30, 104], [-10, 88], [18, 72]].map(function(q){ return [cx + q[0], q[1]]; }), 4.5, 'tf-waste', d + 1);
      s += csvPath('M' + cx + ' 136 V158 M' + (cx - 5) + ' 152 L' + cx + ' 159 L' + (cx + 5) + ' 152', 'hot', d + 2);
    } else {
      s += tfDots([[cx - 14, 88], [cx + 20, 98], [cx + 8, 118]], 4.5, 'tf-waste', d + 1);
      [-18, 0, 18].forEach(function(q){ s += csvPath('M' + (cx + q) + ' 136 V158 M' + (cx + q - 5) + ' 152 L' + (cx + q) + ' 159 L' + (cx + q + 5) + ' 152', 'strong', d + 2); });
    }
    /* the cup of urine */
    var top = bad ? 194 : 176;
    s += '<g class="csv-in"' + csvD(d + 3) + '><path d="M' + (cx - 35.5) + ' ' + top + ' H' + (cx + 35.5) + ' L' + (cx + 32) + ' 206 H' + (cx - 32) + ' Z" class="tf-urine"/>' +
      (bad ? tfDots([[cx + 4, 200]], 4.5, 'tf-waste', d + 3) : tfDots([[cx - 20, 186], [cx - 4, 196], [cx + 8, 184], [cx + 22, 194]], 4.5, 'tf-waste', d + 3)) + '</g>';
    s += '<path d="M' + (cx - 40) + ' 166 L' + (cx - 34) + ' 208 H' + (cx + 34) + ' L' + (cx + 40) + ' 166" class="csv-ln strong"/>';
    s += csvText(cx, 226, bad ? f.less : f.urine, {fs:13.5, a:'middle', c:bad ? 'csv-tc' : 'csv-tb'});
  });
  var a = tfCap(8, 166, 246, f.a.cap, {d:3}), b = tfCap(186, 166, 246, f.b.cap, {d:7}), y = 246 + Math.max(a.h, b.h);
  s += a.s + b.s;
  s += '<circle cx="36" cy="' + (y + 4) + '" r="8" class="tf-cell"/>' + csvText(50, y + 8.5, f.big, {fs:13, c:'csv-tm'}) + '<circle cx="238" cy="' + (y + 4) + '" r="4.5" class="tf-waste"/>' + csvText(249, y + 8.5, f.small, {fs:13, c:'csv-tm'});
  var ft = tfFoot(y + 24, f.foot, 8, true);
  return {h:y + 24 + ft.h, s:s + ft.s};
};

/* Airways: normal, asthma, COPD. cols: [{t, tube, sac, shape:'ok'|'tight'|'floppy'}], foot */
CSV_DRAW.straws = function(f){
  var s = '', w = 110, low = 0;
  f.cols.forEach(function(c, i){
    var x = 8 + i * 117, cx = x + w / 2, d = i * 3, bad = c.shape !== 'ok';
    s += csvText(cx, 18, c.t, {fs:15, a:'middle', c:bad ? 'csv-tc' : 'csv-th'});
    /* the balloon (air sac), then the tube (airway) on top of it */
    if (c.shape === 'floppy') s += '<g class="csv-in"' + csvD(d) + '><path d="M' + (cx - 10) + ' 100 C' + (cx - 60) + ' 104 ' + (cx - 60) + ' 160 ' + (cx - 44) + ' 174 C' + (cx - 30) + ' 190 ' + (cx - 14) + ' 178 ' + cx + ' 184 C' + (cx + 16) + ' 190 ' + (cx + 34) + ' 186 ' + (cx + 46) + ' 172 C' + (cx + 60) + ' 154 ' + (cx + 58) + ' 104 ' + (cx + 10) + ' 100 Z" class="csv-hotbox tf-bold tf-saggy"/></g>' +
        tfDots([[-30, 126], [-8, 118], [16, 124], [34, 138], [-36, 150], [-14, 144], [8, 150], [28, 162], [-20, 168], [4, 170]].map(function(q){ return [cx + q[0], q[1]]; }), 5, 'tf-air', d + 1);
    else s += '<g class="csv-in"' + csvD(d) + '><circle cx="' + cx + '" cy="136" r="37" class="csv-mintc tf-bold"/></g>' + tfDots([[-14, 126], [12, 130], [-4, 150]].map(function(q){ return [cx + q[0], q[1]]; }), 5, 'tf-air', d + 1);
    if (c.shape === 'tight') {
      s += '<g class="csv-in"' + csvD(d) + '><path d="M' + (cx - 15) + ' 34 C' + (cx - 15) + ' 52 ' + (cx - 3) + ' 56 ' + (cx - 3) + ' 68 C' + (cx - 3) + ' 82 ' + (cx - 12) + ' 88 ' + (cx - 12) + ' 104 H' + (cx - 25) + ' V34 Z M' + (cx + 15) + ' 34 C' + (cx + 15) + ' 52 ' + (cx + 3) + ' 56 ' + (cx + 3) + ' 68 C' + (cx + 3) + ' 82 ' + (cx + 12) + ' 88 ' + (cx + 12) + ' 104 H' + (cx + 25) + ' V34 Z" class="csv-hotfill"/></g>';
      s += csvArrow(cx - 50, 68, cx - 30, 68, 'hot', d + 1) + csvArrow(cx + 50, 68, cx + 30, 68, 'hot', d + 1);
    } else {
      var hw = bad ? 7 : 12;   /* COPD airways are narrowed too, less sharply than in an asthma attack */
      s += '<rect x="' + (cx - hw) + '" y="34" width="' + (hw * 2) + '" height="72" class="tf-lumen"/>' + csvPath('M' + (cx - hw - (bad ? 3 : 1)) + ' 34 V102 M' + (cx + hw + (bad ? 3 : 1)) + ' 34 V102', bad ? 'hot tf-arrow tf-thickwall' : 'strong tf-wall', d);
      if (bad) s += csvArrow(cx, 98, cx, 76, 'hot', d + 2); else s += csvArrow(cx - 5, 44, cx - 5, 94, 'strong', d + 1) + csvArrow(cx + 6, 94, cx + 6, 44, 'strong', d + 1);
    }
    var l1 = tfFit(c.tube, w + 4, 13.5, true), l2 = tfFit(c.sac, w + 4, 13);
    s += csvText(cx, 206, l1, {fs:13.5, a:'middle', c:'csv-tb', lh:16.5, anim:true, d:d + 1}) + csvText(cx, 206 + l1.length * 16.5 + 3, l2, {fs:13, a:'middle', c:'csv-t', lh:16, anim:true, d:d + 2});
    low = Math.max(low, 206 + l1.length * 16.5 + 3 + l2.length * 16);
  });
  var ft = tfFoot(low - 2, f.foot, 9);
  return {h:low - 2 + ft.h, s:s + ft.s};
};

/* Fluid balance: a tank that runs low and one that overflows. a, b: {t, s:[signs]}, foot */
CSV_DRAW.tanks = function(f){
  var s = '', w = 166, low = 0;
  [f.a, f.b].forEach(function(p, i){
    var x = i ? 186 : 8, cx = x + 83, d = i * 4, over = i === 1;
    s += tfHead(x, w, 18, p.t, over);
    s += '<g class="csv-in"' + csvD(d) + '>' + (over ? '<path d="M' + (cx - 46) + ' 44 Q' + (cx - 23) + ' 34 ' + cx + ' 42 Q' + (cx + 23) + ' 34 ' + (cx + 46) + ' 44 V122 H' + (cx - 46) + ' Z" class="tf-water"/>' : '<path d="M' + (cx - 46) + ' 106 Q' + (cx - 23) + ' 101 ' + cx + ' 106 Q' + (cx + 23) + ' 111 ' + (cx + 46) + ' 106 V122 H' + (cx - 46) + ' Z" class="tf-water"/>') + '</g>';
    s += csvPath('M' + (cx - 47) + ' 48 V116 Q' + (cx - 47) + ' 123 ' + (cx - 40) + ' 123 H' + (cx + 40) + ' Q' + (cx + 47) + ' 123 ' + (cx + 47) + ' 116 V48', 'strong tf-wall', d);
    if (over) s += '<g class="csv-in"' + csvD(d + 1) + '>' + [[-60, 58], [-64, 82], [-58, 106], [60, 60], [65, 86], [58, 110]].map(function(q){ return tfDrop(cx + q[0], q[1], 'tf-water'); }).join('') + '</g>';
    else s += csvPath('M' + cx + ' 58 V92 M' + (cx - 6) + ' 85 L' + cx + ' 93 L' + (cx + 6) + ' 85', 'hot', d + 1);
    p.s.forEach(function(t, j){
      var yy = 150 + j * 27;
      s += '<g class="csv-in"' + csvD(d + 1 + j) + '>' + csvRect(x, yy - 16, w, 24, 'csv-box', 7) + csvText(cx, yy + 1, t, {fs:13.5, a:'middle', c:j ? 'csv-t' : 'csv-tb'}) + '</g>';
      low = Math.max(low, yy + 20);
    });
  });
  var ft = tfFoot(low, f.foot, 9);
  return {h:low + ft.h, s:s + ft.s};
};

/* DVT to PE: a clot travels from a leg vein, through the heart, to a lung artery. steps: [[title, text] x3] from the leg up, foot */
CSV_DRAW.clot = function(f){
  var s = '', cx = 84;
  /* lungs */
  s += '<g transform="translate(0 -20)"><g class="csv-in"' + csvD(0) + '><path d="M72 34 C48 22 18 54 18 92 C18 110 36 112 50 106 C64 101 72 98 72 84 Z" class="csv-mintc tf-bold"/><path d="M96 34 C120 22 150 54 150 92 C150 110 132 112 118 106 C104 101 96 98 96 84 Z" class="csv-mintc tf-bold"/></g>';
  /* heart */
  s += '<g class="csv-in"' + csvD(0) + '><path d="M84 166 C56 150 52 132 60 124 C68 116 80 120 84 130 C88 120 100 116 108 124 C116 132 112 150 84 166 Z" class="csv-teal"/></g>';
  /* leg */
  s += '<g class="csv-in"' + csvD(0) + '><path d="M60 194 C60 226 64 242 62 262 C60 284 66 300 66 318 C66 328 60 332 48 336 C42 339 44 344 52 344 H92 C98 344 98 338 97 332 C95 312 108 288 108 262 C108 240 112 226 112 194" class="csv-mintc tf-bold"/></g>';
  /* the vein, and the clot's way up */
  s += csvPath('M86 324 C86 296 92 272 88 240 C86 214 78 196 78 162', 'tf-vein', 1);
  s += csvPath('M90 128 C92 108 104 96 122 84', 'tf-vein', 3);
  s += '<g class="csv-in"' + csvD(1) + '><ellipse cx="89" cy="270" rx="8" ry="17" class="csv-hotfill"/></g>';
  s += '<g class="csv-in"' + csvD(2) + '><circle cx="80" cy="204" r="6" class="csv-hotfill"/>' + csvPath('M71 194 L79 183 L87 194', 'hot') + '</g>';
  s += '<g class="csv-in"' + csvD(4) + '><circle cx="122" cy="84" r="9" class="csv-hotfill"/><path d="M122 84 L146 68 L148 100 Z" class="csv-hotfill csv-soft"/></g>';
  /* the steps, beside the picture, 1 at the leg */
  [[f.steps[0], 238, 100, 268, 1], [f.steps[1], 138, 92, 204, 2], [f.steps[2], 40, 134, 84, 4]].forEach(function(q, i){
    var y = q[1], l = tfFit(q[0][1], 158, 13.5);
    s += '<g class="csv-in"' + csvD(q[4]) + '>' + tfNum(180, y + 8, i + 1) + csvText(198, y + 13, tfFit(q[0][0], 156, 14.5, true), {fs:14.5, c:i === 2 ? 'csv-tc' : 'csv-th', lh:17}) + csvText(198, y + 13 + tfFit(q[0][0], 156, 14.5, true).length * 17 + 1, l, {fs:13.5, lh:17}) + '</g>';
    if (i < 2) s += csvArrow(180, y - 8, 180, (i ? 40 : 138) + 24 + 34, 'strong', q[4] + 1);
  });
  s += '</g>';
  var ft = tfFoot(336, f.foot, 6);
  return {h:336 + ft.h, s:s + ft.s};
};


/* ---------- on the screen ---------- */
/* A diagram with its numbers and their names, both written by the app (never inside the picture). Used here and on the Body Map cards (js/body-map.js).
 * labels: [x, y (% of the picture), text], plus the x, y a pointer line goes to when the number would cover the part.
 * square: the picture is 1200 x 1200 instead of 1200 x 900. */
function LabeledPic(props){
  return e('figure', {className:'body-card-fig'},
    props.h ? e('figcaption', null, props.h) : null,
    e('div', {className:'body-card-pic' + (props.square ? ' square' : '')},
      e('img', {src:props.pic, alt:props.alt, width:1200, height:props.square ? 1200 : 900, decoding:'async'}),
      e('svg', {className:'body-lines', viewBox:'0 0 100 100', preserveAspectRatio:'none', 'aria-hidden':'true', focusable:'false'}, props.labels.filter(function(l){ return l.length > 3; }).map(function(l, i){ return e('line', {key:i, x1:l[0], y1:l[1], x2:l[3], y2:l[4]}); })),
      props.labels.map(function(l, i){ return e('span', {key:i, className:'body-pin', 'aria-hidden':'true', style:{left:l[0] + '%', top:l[1] + '%'}}, i + 1); })),
    props.note ? e('p', {className:'small body-pic-note'}, props.note) : null,
    e('ol', {className:'body-labels'}, props.labels.map(function(l, i){ return e('li', {key:i}, e('span', {className:'body-pin', 'aria-hidden':'true'}, i + 1), e('span', null, l[2])); })));
}
function topicFigHTML(f){ return cheatVisFig(f.fig); }
/* kind: 'q' (question, after answering), 'c' (flashcard, on its back), 'e' (Explain It topic), 's' (cheat sheet).
 * small: in a list of many reviewed questions, the takeaway shows and the picture opens with a tap. noTake: the page says it already.
 * fig: an Explain It topic's own picture (t.fig, data/eli5-figs.js, drawn by js/eli5-figs.js); it has no takeaway, because the page opens with the big idea. */
function TopicFig(props){
  var f = props.fig ? {fig:props.fig} : topicFigFor(props.kind, props.id), ref = useRef(null);
  var os = useState(!props.small); var open = os[0], setOpen = os[1];
  var html = useMemo(function(){ return f && open && f.fig.kind !== 'photo' ? topicFigHTML(f) : ''; }, [props.fig || f, open]);
  /* the gentle draw-in, when the picture scrolls into view. Some in-app browsers never report that, so after a moment it shows anyway */
  useEffect(function(){
    if (!html || !ref.current) return;
    cheatVisWatch(ref.current);
    var box = ref.current, t = setTimeout(function(){ Array.prototype.forEach.call(box.querySelectorAll('.csv-fig'), function(x){ x.classList.add('csv-on'); }); }, 1500);
    return function(){ clearTimeout(t); };
  }, [html]);
  if (!f) return null;
  return e('div', {className:'topic-fig' + (props.small ? ' small' : ''), ref:ref, role:'note'},
    props.noTake || !f.take ? null : e('p', {className:'tf-take'}, e('b', null, 'Key takeaway: '), f.take),
    open && f.fig.kind === 'photo' ? e(LabeledPic, f.fig)
      : open ? e('div', {className:'tf-pic', dangerouslySetInnerHTML:{__html:html}})
      : e('button', {type:'button', className:'link-btn', onClick:function(){ setOpen(true); }}, 'See the picture: ' + f.fig.h));
}
