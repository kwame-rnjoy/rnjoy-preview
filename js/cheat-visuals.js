/* RNJoy Prep: the visual part of a cheat sheet ("Key takeaway" line and the "See it" section: one labeled diagram and one
 * comparison table). Shared by the app (js/cheat-sheets.js), the print page (cheat.html) and the landing page panel (js/landing.js),
 * after js/cheat-render.js (which calls cheatTakeHTML and cheatVisHTML when they are loaded).
 *
 * RULE: this file holds drawing code only, never sheet text. Every label comes from the sheet's own data (s.vis in
 * data/cheat-sheets.js and data/medical-words.js), so a Premium sheet's visuals stay in the Premium packs (scripts/build-premium.js
 * splits CHEAT_SHEETS by sheet). Visuals only restate what the sheet already says.
 *
 * s.vis = {take, table:{h, cols:[...], rows:[[...]]}, fig:{kind, h, ...}}   (each part optional; tests/check-content.js checks them)
 * Diagrams are inline SVG drawn here (no image files), so they work offline and print sharp. Light animation (lines drawing in,
 * parts fading in) runs once when a diagram scrolls into view, only when the device allows motion (prefers-reduced-motion), and
 * never in print: the PDF always gets the finished, still picture (css: .csv-*). */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 25000); }, 2000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

var CSV_W = 360;
/* ---------- small drawing helpers (all sizes in SVG units; the SVG scales to the page width) ---------- */
function csvWrap(t, max){
  var words = String(t).split(' '), lines = [], cur = '';
  words.forEach(function(w){ if (cur && (cur + ' ' + w).length > max) { lines.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w; });
  if (cur) lines.push(cur);
  return lines;
}
/* lines that fit a width (px) at a font size; \n in the text forces a new line */
function csvFit(t, px, fs, bold){
  var per = Math.max(5, Math.floor(px / (fs * (bold ? 0.56 : 0.51))));
  return String(t).split('\n').reduce(function(a, part){ return a.concat(csvWrap(part, per)); }, []);
}
function csvD(d){ return d == null ? '' : ' style="--d:' + d + '"'; }
function csvText(x, y, lines, o){
  o = o || {};
  var fs = o.fs || 13, lh = o.lh || Math.round(fs * 1.22);
  if (typeof lines === 'string') lines = [lines];
  return '<text x="' + x + '" y="' + y + '" class="' + (o.c || 'csv-t') + (o.anim ? ' csv-in' : '') + '"' + (o.a ? ' text-anchor="' + o.a + '"' : '') +
    ' font-size="' + fs + '"' + csvD(o.d) + '>' +
    lines.map(function(l, i){ return '<tspan x="' + x + '"' + (i ? ' dy="' + lh + '"' : '') + '>' + csEsc(l) + '</tspan>'; }).join('') + '</text>';
}
function csvRect(x, y, w, h, c, rx, d){ return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 8 : rx) + '" class="' + c + (d != null ? ' csv-in' : '') + '"' + csvD(d) + '/>'; }
/* a line that draws itself in (pathLength 1, so the dash animation works for any length) */
function csvPath(d, c, delay){ return '<path d="' + d + '" pathLength="1" class="csv-ln ' + (c || '') + (delay != null ? ' csv-draw' : '') + '"' + csvD(delay) + '/>'; }
function csvArrow(x1, y1, x2, y2, c, delay){
  var a = Math.atan2(y2 - y1, x2 - x1), h = 7, s = 0.5;
  var hx1 = x2 - h * Math.cos(a - s), hy1 = y2 - h * Math.sin(a - s), hx2 = x2 - h * Math.cos(a + s), hy2 = y2 - h * Math.sin(a + s);
  function r(n){ return Math.round(n * 10) / 10; }
  return csvPath('M' + r(x1) + ' ' + r(y1) + ' L' + r(x2) + ' ' + r(y2) + ' M' + r(hx1) + ' ' + r(hy1) + ' L' + r(x2) + ' ' + r(y2) + ' L' + r(hx2) + ' ' + r(hy2), c, delay);
}
/* a box of wrapped, centered text; returns {s: svg, h: height} */
function csvBox(x, y, w, t, o){
  o = o || {};
  var fs = o.fs || 13, lh = Math.round(fs * 1.22), lines = csvFit(t, w - 16, fs, o.bold), h = Math.max(o.minH || 0, lines.length * lh + 14);
  var ty = y + (h - lines.length * lh) / 2 + fs * 0.88;
  return {h:h, s:'<g class="csv-in"' + csvD(o.d) + '>' + csvRect(x, y, w, h, o.box || 'csv-box', o.rx) +
    csvText(x + w / 2, ty, lines, {fs:fs, a:'middle', c:o.c || (o.bold ? 'csv-tb' : 'csv-t')}) + '</g>'};
}
function csvSvg(h, body, label){
  return '<svg class="csv-svg" viewBox="0 0 ' + CSV_W + ' ' + Math.ceil(h) + '" role="img" aria-label="' + csEsc(label) + '" focusable="false">' + body + '</svg>';
}
/* every piece of text in a diagram, for screen readers (the SVG is one image to them) */
function csvAllText(f){
  var out = [];
  (function walk(v){
    if (typeof v === 'string') out.push(v.replace(/\n/g, ' '));
    else if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === 'object') Object.keys(v).forEach(function(k){ if (k !== 'kind' && k !== 'h' && k !== 'i' && k !== 'p' && k !== 'shape' && k !== 'dir' && k !== 'hot' && k !== 'key') walk(v[k]); });
  })(f);
  return out.join('. ');
}

/* ---------- the diagrams, one function per kind ---------- */
var CSV_DRAW = {
  /* number lines: low | normal | high, with the normal range from the sheet. rows: [{n, lo, hi, low, high}] (high optional) */
  scale: function(f){
    var s = '', y = 4, x0 = 8, x1 = 112, x2 = 248, x3 = 352;
    f.rows.forEach(function(r, i){
      var hasHigh = !!r.high, nEnd = hasHigh ? x2 : x3;
      var lowL = csvFit(r.low, x1 - x0 - 8, 11), highL = hasHigh ? csvFit(r.high, x3 - x2 - 8, 11) : [];
      var bh = Math.max(28, Math.max(lowL.length, highL.length, 1) * 13 + 10);
      s += csvText(x0, y + 13, r.n, {c:'csv-tb', fs:13.5});
      var by = y + 20;
      s += '<g class="csv-in"' + csvD(i * 3) + '>' + csvRect(x0, by, x1 - x0, bh, 'csv-hotbox', 6) + csvText((x0 + x1) / 2, by + (bh - lowL.length * 13) / 2 + 10, lowL, {fs:11, a:'middle', lh:13}) + '</g>';
      s += '<g class="csv-in"' + csvD(i * 3 + 1) + '>' + csvRect(x1, by, nEnd - x1, bh, 'csv-teal', 0) + csvText((x1 + nEnd) / 2, by + bh / 2 + 4.5, r.mid || 'Normal', {fs:12.5, a:'middle', c:'csv-tw'}) + '</g>';
      if (hasHigh) s += '<g class="csv-in"' + csvD(i * 3 + 2) + '>' + csvRect(x2, by, x3 - x2, bh, 'csv-hotbox', 6) + csvText((x2 + x3) / 2, by + (bh - highL.length * 13) / 2 + 10, highL, {fs:11, a:'middle', lh:13}) + '</g>';
      s += csvPath('M' + x1 + ' ' + (by - 3) + ' V' + (by + bh + 3), 'csv-tick', i * 3 + 1) + (hasHigh ? csvPath('M' + x2 + ' ' + (by - 3) + ' V' + (by + bh + 3), 'csv-tick', i * 3 + 2) : '');
      s += csvText(x1, by + bh + 15, r.lo, {fs:12, a:'middle', c:'csv-tb'}) + csvText(hasHigh ? x2 : x3, by + bh + 15, r.hi, {fs:12, a:hasHigh ? 'middle' : 'end', c:'csv-tb'});
      y = by + bh + 26;
    });
    return {h:y, s:s};
  },

  /* words split into their parts: words: [{parts:[{t, m, n, key}], eq, hot}] */
  word: function(f){
    var s = '', y = 4, cw = 14.2;
    f.words.forEach(function(w, i){
      var x = 8, hasM = w.parts.some(function(p){ return p.m; });
      var widths = w.parts.map(function(p){ return Math.max(p.t.length * cw + 18, hasM ? 74 : 0); });
      var total = widths.reduce(function(a, b){ return a + b; }, 0) + (w.parts.length - 1) * 6;
      var scale = total > CSV_W - 16 ? (CSV_W - 16 - (w.parts.length - 1) * 6) / (total - (w.parts.length - 1) * 6) : 1;
      var mh = 0;
      w.parts.forEach(function(p, j){
        var bw = widths[j] * scale, cls = p.key ? (w.hot ? 'csv-hotfill' : 'csv-teal') : 'csv-box';
        s += '<g class="csv-in"' + csvD(i * 4 + j) + '>' + csvRect(x, y, bw, 34, cls, 7) +
          csvText(x + bw / 2, y + 24, p.t, {fs:20, a:'middle', c:p.key ? 'csv-tw csv-word' : 'csv-tb csv-word'}) +
          (p.n ? '<circle cx="' + (x + 2) + '" cy="' + (y + 2) + '" r="9" class="csv-badge"/>' + csvText(x + 2, y + 6.5, String(p.n), {fs:11.5, a:'middle', c:'csv-tw'}) : '');
        if (p.m) { var ml = csvFit(p.m, bw + 4, 11.5); s += csvText(x + bw / 2, y + 50, ml, {fs:11.5, a:'middle', c:'csv-tm', lh:13}); mh = Math.max(mh, ml.length * 13 + 6); }
        s += '</g>';
        x += bw + 6;
      });
      var ey = y + 34 + (hasM ? mh + 6 : 6) + 14;
      var eq = csvFit(w.eq, CSV_W - 40, 13.5, true);
      if (hasM) s += csvText(8, ey, eq, {fs:13.5, c:'csv-th', anim:true, d:i * 4 + 3});
      else s += csvArrow(16, y + 38, 16, ey - 4, w.hot ? 'hot' : '', i * 4 + 3) + csvText(28, ey, eq, {fs:13.5, c:w.hot ? 'csv-tc' : 'csv-th', anim:true, d:i * 4 + 3});
      y = ey + (eq.length - 1) * 16 + 18;
    });
    if (f.foot) { var fl = csvFit(f.foot, CSV_W - 16, 12.5); s += csvText(8, y + 4, fl, {fs:12.5, c:'csv-tm'}); y += fl.length * 15 + 6; }
    return {h:y, s:s};
  },

  /* shock as plumbing: tank, pump, pipes and a blockage around one loop. parts: {pump, pipes, block, tank} each [type, picture] */
  shock: function(f){
    var s = '', L = 96, R = 344, T = 62, B = 196;
    /* the loop of pipe, with a wide stretch at the top right */
    s += csvPath('M' + L + ' 112 V' + T + ' H' + R + ' V' + B + ' H' + L + ' V160', 'csv-pipe', 0);
    s += '<path d="M206 ' + T + ' H312" class="csv-pipewide csv-in"' + csvD(1) + '/>';
    /* flow arrows along the loop */
    [[150, T, 0], [R, 130, 90], [230, B, 180], [L, 140, 270]].forEach(function(a, i){
      var ang = a[2] * Math.PI / 180, dx = Math.cos(ang) * 7, dy = Math.sin(ang) * 7;
      s += csvPath('M' + (a[0] - dx - dy) + ' ' + (a[1] - dy + dx) + ' L' + (a[0] + dx) + ' ' + (a[1] + dy) + ' L' + (a[0] - dx + dy) + ' ' + (a[1] - dy - dx), 'strong', 2 + i);
    });
    /* pump (heart) on the left side */
    s += '<g class="csv-in"' + csvD(1) + '>' + csvRect(L - 30, 108, 60, 56, 'csv-teal', 12) +
      '<path d="M' + L + ' 152 C' + (L - 22) + ' 138 ' + (L - 18) + ' 118 ' + (L - 6) + ' 120 C' + (L - 2) + ' 120 ' + L + ' 124 ' + L + ' 127 C' + L + ' 124 ' + (L + 2) + ' 120 ' + (L + 6) + ' 120 C' + (L + 18) + ' 118 ' + (L + 22) + ' 138 ' + L + ' 152 Z" class="csv-heart"/></g>';
    /* blockage on the bottom pipe */
    s += '<g class="csv-in"' + csvD(3) + '><rect x="262" y="' + (B - 15) + '" width="12" height="30" rx="3" class="csv-hotfill"/></g>';
    /* tank hanging below the bottom-left of the loop, nearly empty */
    s += '<g class="csv-in"' + csvD(4) + '>' + csvPath('M140 ' + B + ' V' + (B + 10), 'csv-pipe') +
      '<path d="M118 ' + (B + 10) + ' V' + (B + 52) + ' Q118 ' + (B + 58) + ' 124 ' + (B + 58) + ' H156 Q162 ' + (B + 58) + ' 162 ' + (B + 52) + ' V' + (B + 10) + '" class="csv-ln"/>' +
      '<rect x="120" y="' + (B + 46) + '" width="40" height="10" rx="2" class="csv-tealsoft"/></g>';
    /* labels */
    function lab(x, y, p, a, d, hot){
      return csvText(x, y, p[0], {fs:13, a:a, c:hot ? 'csv-tc' : 'csv-th', anim:true, d:d}) + csvText(x, y + 15, csvFit(p[1], 120, 12), {fs:12, a:a, c:'csv-t', anim:true, d:d, lh:14});
    }
    s += lab(L - 30, 14, f.parts.pump, 'start', 1) + csvPath('M' + (L - 14) + ' 44 L' + (L - 14) + ' 104', 'csv-lead', 1);
    s += lab(259, 14, f.parts.pipes, 'middle', 2) + csvPath('M259 40 V' + (T - 12), 'csv-lead', 2);
    s += lab(268, B + 34, f.parts.block, 'middle', 3, true) + csvPath('M268 ' + (B + 22) + ' V' + (B + 16), 'csv-lead', 3);
    s += lab(112, B + 34, f.parts.tank, 'end', 4);
    var mid = csvFit(f.mid, 150, 13.5, true);
    s += csvText(220, 122, mid, {fs:13.5, a:'middle', c:'csv-tb', anim:true, d:5, lh:17});
    if (f.sub) s += csvText(220, 122 + mid.length * 17 + 2, csvFit(f.sub, 150, 12), {fs:12, a:'middle', c:'csv-tm', anim:true, d:5, lh:14});
    return {h:B + 72, s:s};
  },

  /* a cell taking in water: before -> after, with labels. a: [title, sub] ; arrow ; b: [title, sub] */
  cell: function(f){
    var s = '', cy = 100;
    s += csvText(180, 18, csvFit(f.top, 340, 14, true), {fs:14, a:'middle', c:'csv-th', anim:true, d:0});
    s += '<g class="csv-in"' + csvD(0) + '><circle cx="78" cy="' + cy + '" r="40" class="csv-mintc"/><circle cx="78" cy="' + cy + '" r="10" class="csv-tealsoft"/></g>';
    s += '<g class="csv-in"' + csvD(4) + '><circle cx="282" cy="' + cy + '" r="60" class="csv-mintc csv-swell"/><circle cx="282" cy="' + cy + '" r="12" class="csv-tealsoft"/></g>';
    /* water drops moving in */
    [[150, 82], [172, 100], [150, 118]].forEach(function(p, i){
      s += '<path d="M' + p[0] + ' ' + (p[1] - 8) + ' C' + (p[0] + 6) + ' ' + p[1] + ' ' + (p[0] + 6) + ' ' + (p[1] + 6) + ' ' + p[0] + ' ' + (p[1] + 6) + ' C' + (p[0] - 6) + ' ' + (p[1] + 6) + ' ' + (p[0] - 6) + ' ' + p[1] + ' ' + p[0] + ' ' + (p[1] - 8) + ' Z" class="csv-drop csv-in"' + csvD(1 + i) + '/>';
    });
    s += csvArrow(186, cy, 214, cy, 'strong', 3);
    s += csvText(165, cy + 40, csvFit(f.mid, 110, 12, true), {fs:12, a:'middle', c:'csv-tb', anim:true, d:2});
    s += csvText(78, cy + 58, csvFit(f.a, 140, 12.5), {fs:12.5, a:'middle', c:'csv-t', anim:true, d:0});
    var bl = csvFit(f.b, 170, 12.5, true);
    s += csvText(282, cy + 76, bl, {fs:12.5, a:'middle', c:'csv-tc', anim:true, d:4});
    var y = cy + 76 + bl.length * 15 + 8;
    if (f.foot) { var fl = csvFit(f.foot, CSV_W - 36, 12.5); s += '<g class="csv-in"' + csvD(5) + '>' + csvRect(8, y, CSV_W - 16, fl.length * 15 + 14, 'csv-mintc', 8) + csvText(18, y + 17, fl, {fs:12.5}) + '</g>'; y += fl.length * 15 + 18; }
    return {h:y, s:s};
  },

  /* steps from top to bottom. steps: [text or {t, hot}], optional loop {t} (from the last step back to the first) and end {lab, t} */
  flow: function(f){
    var s = '', y = 4, x = 8, w = f.loop ? 262 : CSV_W - 16, tops = [], bots = [];
    f.steps.forEach(function(st, i){
      var t = typeof st === 'string' ? st : st.t, hot = st.hot;
      if (i) { s += csvArrow(x + w / 2, y, x + w / 2, y + 18, hot ? 'hot' : 'strong', i * 2 - 1); y += 22; }
      var b = csvBox(x, y, w, t, {d:i * 2, box:hot ? 'csv-hotbox' : i === 0 ? 'csv-mintc' : 'csv-box', fs:13, bold:i === 0 || hot});
      tops.push(y); bots.push(y + b.h); s += b.s; y += b.h;
    });
    var n = f.steps.length;
    if (f.loop) {
      var lx = x + w, ly1 = (tops[n - 1] + bots[n - 1]) / 2, ly0 = (tops[0] + bots[0]) / 2;
      s += csvPath('M' + lx + ' ' + ly1 + ' H' + (lx + 30) + ' V' + ly0, 'strong', n * 2) + csvArrow(lx + 30, ly0, lx + 2, ly0, 'strong', n * 2);
      s += csvText(lx + 36, (ly0 + ly1) / 2 - 4, csvFit(f.loop.t, 56, 12, true), {fs:12, c:'csv-th', anim:true, d:n * 2, lh:14});
    }
    if (f.end) {
      s += csvArrow(x + w / 2, y, x + w / 2, y + 26, 'strong', n * 2 + 1);
      if (f.end.lab) s += csvText(x + w / 2 + 8, y + 17, f.end.lab, {fs:12, c:'csv-th', anim:true, d:n * 2 + 1});
      var b = csvBox(x, y + 30, w, f.end.t, {d:n * 2 + 2, box:'csv-tealsoftbox', fs:13});
      s += b.s; y += 30 + b.h;
    }
    return {h:y + 4, s:s};
  },

  /* two columns of steps side by side. cols: [{h, steps:[...]}], hot: words to color in both columns */
  flow2: function(f){
    var s = '', w = 164, gap = 16, hot = (f.hot || []).map(function(t){ return t.toLowerCase(); }), maxY = 0;
    f.cols.forEach(function(c, ci){
      var x = 8 + ci * (w + gap), y = 4;
      s += '<g class="csv-in"' + csvD(ci * 6) + '>' + csvRect(x, y, w, 28, 'csv-teal', 8) + csvText(x + w / 2, y + 19, c.h, {fs:14, a:'middle', c:'csv-tw'}) + '</g>';
      y += 34;
      c.steps.forEach(function(t, i){
        if (i) { s += csvArrow(x + w / 2, y, x + w / 2, y + 12, 'strong', ci * 6 + i); y += 15; }
        var isHot = hot.some(function(h){ return t.toLowerCase().indexOf(h) !== -1; });
        var b = csvBox(x, y, w, t, {d:ci * 6 + i, box:isHot ? 'csv-hotbox' : 'csv-box', fs:12.5, bold:isHot, minH:30});
        s += b.s; y += b.h;
      });
      maxY = Math.max(maxY, y);
    });
    var y2 = maxY + 8;
    if (f.foot) { var fl = csvFit(f.foot, CSV_W - 36, 12.5); s += '<g class="csv-in"' + csvD(12) + '>' + csvRect(8, y2, CSV_W - 16, fl.length * 15 + 14, 'csv-mintc', 8) + csvText(18, y2 + 17, fl, {fs:12.5}) + '</g>'; y2 += fl.length * 15 + 18; }
    return {h:y2, s:s};
  },

  /* a check, a question, then 2 or 3 answers: start, q, a: [{lab, t, hot}] */
  decide: function(f){
    var s = '', y = 4, n = f.a.length, gap = 10, w = (CSV_W - 16 - gap * (n - 1)) / n;
    var b0 = csvBox(8, y, CSV_W - 16, f.start, {d:0, box:'csv-mintc', bold:true, fs:13.5});
    s += b0.s; y += b0.h;
    s += csvArrow(180, y, 180, y + 16, 'strong', 1); y += 20;
    var q = csvBox(70, y, 220, f.q, {d:1, box:'csv-teal', c:'csv-tw', bold:true, fs:13.5, rx:16});
    s += q.s; y += q.h;
    var fs = n === 3 ? 12 : 12.5, lines = f.a.map(function(a){ return csvFit(a.t, w - 14, fs); }), labs = f.a.map(function(a){ return csvFit(a.lab, w - 6, 12, true); });
    var labH = Math.max.apply(null, labs.map(function(l){ return l.length; })) * 14;
    var bh = Math.max.apply(null, lines.map(function(l){ return l.length; })) * Math.round(fs * 1.22) + 16;
    var ay = y + 30 + labH;
    f.a.forEach(function(a, i){
      var x = 8 + i * (w + gap), cx = x + w / 2;
      s += csvArrow(180, y, cx, ay - labH - 4, a.hot ? 'hot' : 'strong', 2 + i);
      s += csvText(cx, ay - labH + 8, labs[i], {fs:12, a:'middle', c:a.hot ? 'csv-tc' : 'csv-th', anim:true, d:2 + i, lh:14});
      s += '<g class="csv-in"' + csvD(3 + i) + '>' + csvRect(x, ay, w, bh, a.hot ? 'csv-hotbox' : 'csv-box') +
        csvText(cx, ay + 8 + fs, lines[i], {fs:fs, a:'middle', c:a.hot ? 'csv-tb' : 'csv-t'}) + '</g>';
    });
    return {h:ay + bh + 6, s:s};
  },

  /* pairs joined by arrows (drug -> antidote): heads [left, right], pairs [[l, r]] */
  match: function(f){
    var s = '', y = 4, w = 138;
    if (f.heads) { s += csvText(8 + w / 2, y + 12, f.heads[0], {fs:12.5, a:'middle', c:'csv-th'}) + csvText(352 - w / 2, y + 12, f.heads[1], {fs:12.5, a:'middle', c:'csv-th'}); y += 22; }
    f.pairs.forEach(function(p, i){
      var hh = Math.max(32, csvBox(0, 0, w, p[0], {fs:13}).h, csvBox(0, 0, w, p[1], {fs:13, bold:true}).h);
      var l = csvBox(8, y, w, p[0], {d:i, box:'csv-box', fs:13, minH:hh}), r = csvBox(352 - w, y, w, p[1], {d:i + 1, box:'csv-teal', c:'csv-tw', bold:true, fs:13, minH:hh});
      s += l.s + r.s + csvArrow(8 + w + 6, y + hh / 2, 352 - w - 6, y + hh / 2, 'strong', i + 1);
      y += Math.max(l.h, r.h) + 8;
    });
    if (f.foot) { var fl = csvFit(f.foot, CSV_W - 36, 12.5); s += '<g class="csv-in"' + csvD(f.pairs.length + 1) + '>' + csvRect(8, y, CSV_W - 16, fl.length * 15 + 14, 'csv-hotbox', 8) + csvText(18, y + 17, fl, {fs:12.5}) + '</g>'; y += fl.length * 15 + 18; }
    return {h:y, s:s};
  },

  /* fundus checks: the fundus dropping from the umbilicus day by day (left), and a full bladder pushing it aside (right) */
  fundus: function(f){
    var s = '';
    function belly(x){ return '<path d="M' + (x - 62) + ' 196 C' + (x - 70) + ' 120 ' + (x - 64) + ' 60 ' + (x - 50) + ' 24 M' + (x + 62) + ' 196 C' + (x + 70) + ' 120 ' + (x + 64) + ' 60 ' + (x + 50) + ' 24" class="csv-ln csv-faint"/>'; }
    function uterus(x, topY, cls){ return '<path d="M' + (x - 34) + ' ' + (topY + 22) + ' C' + (x - 34) + ' ' + (topY - 4) + ' ' + (x + 34) + ' ' + (topY - 4) + ' ' + (x + 34) + ' ' + (topY + 22) + ' C' + (x + 34) + ' ' + (topY + 62) + ' ' + (x + 12) + ' ' + (topY + 82) + ' ' + (x + 8) + ' 196 H' + (x - 8) + ' C' + (x - 12) + ' ' + (topY + 82) + ' ' + (x - 34) + ' ' + (topY + 62) + ' ' + (x - 34) + ' ' + (topY + 22) + ' Z" class="' + cls + '"/>'; }
    var ux = 92, umY = 70;
    s += belly(ux) + '<g class="csv-in"' + csvD(0) + '>' + uterus(ux, umY, 'csv-mintc') + '</g>';
    s += '<circle cx="' + ux + '" cy="' + umY + '" r="4" class="csv-dot"/>' + csvPath('M' + (ux - 31) + ' ' + umY + ' H' + (ux + 60), 'csv-dash');   /* starts right of the Day 1 label, never through it */
    s += csvText(ux + 66, umY + 4, f.um, {fs:11.5, c:'csv-tm'});
    f.days.forEach(function(d, i){
      var yy = umY + i * 14;
      s += csvPath('M' + (ux - 26) + ' ' + (yy + 4) + ' Q' + ux + ' ' + (yy - 8) + ' ' + (ux + 26) + ' ' + (yy + 4), i ? 'strong csv-faded' : 'strong', 1 + i);
      s += csvText(ux - 36, yy + 4, d, {fs:11, a:'end', c:i ? 'csv-tm' : 'csv-tb', anim:true, d:1 + i});
    });
    s += csvArrow(ux + 44, umY + 10, ux + 44, umY + 46, 'strong', 4);
    s += csvText(8, 250, csvFit(f.drop, 170, 12, true), {fs:12, c:'csv-th', anim:true, d:4, lh:14});
    /* right: pushed to one side by a full bladder */
    var rx = 268;
    s += belly(rx) + '<g class="csv-in"' + csvD(5) + '><g transform="rotate(14 ' + rx + ' 190) translate(8 0)">' + uterus(rx, 78, 'csv-mintc') + '</g></g>';
    s += '<g class="csv-in"' + csvD(6) + '><ellipse cx="' + (rx - 28) + '" cy="172" rx="28" ry="20" class="csv-hotfill csv-soft"/>' +
      /* the label sits under the bladder, clear of the uterus */
      csvText(rx - 30, 226, f.bladder, {fs:11.5, a:'middle', c:'csv-tb'}) + '</g>';
    s += csvText(rx - 80, 250, csvFit(f.b, 176, 12, true), {fs:12, c:'csv-tc', anim:true, d:6, lh:14});
    s += csvText(8, 14, f.a, {fs:12.5, c:'csv-th', anim:true, d:0}) + csvText(rx - 80, 14, f.side, {fs:12.5, c:'csv-tc', anim:true, d:5});
    return {h:284, s:s};
  },

  /* a vertical scale from first/milder to last/worse: zones [{t, s}], top and bottom labels */
  gauge: function(f){
    var s = '', y = 6, x = 44, w = CSV_W - x - 8, ys = [], cls = ['csv-gz0', 'csv-gz1', 'csv-gz2', 'csv-gz3'];
    var blocks = f.zones.map(function(z){ var t = csvFit(z.t, w, 14, true), b = csvFit(z.s, w, 12.5); return {t:t, b:b, h:t.length * 17 + b.length * 15 + 16}; });
    if (f.top) { s += csvText(8, y + 10, f.top, {fs:11.5, c:'csv-tb'}); y += 18; }
    var y0 = y;
    blocks.forEach(function(b, i){
      var z = f.zones[i], ci = f.zones.length === 2 ? (i ? 3 : 0) : Math.min(3, Math.round(i * 3 / (f.zones.length - 1)));
      s += '<g class="csv-in"' + csvD(i * 2) + '>' + csvRect(8, y, 22, b.h - 4, cls[ci], 5) +
        csvText(x, y + 14, b.t, {fs:14, c:ci === 3 ? 'csv-tc' : 'csv-th', lh:17}) + csvText(x, y + 14 + b.t.length * 17, b.b, {fs:12.5, lh:15}) + '</g>';
      if (i < blocks.length - 1) s += csvPath('M' + x + ' ' + (y + b.h - 2) + ' H352', 'csv-rule', i * 2 + 1);
      ys.push(y); y += b.h;
    });
    if (f.bottom) { s += csvText(8, y + 12, f.bottom, {fs:11.5, c:'csv-tc'}); y += 18; }
    if (f.foot) { var fl = csvFit(f.foot, CSV_W - 36, 12.5); y += 4; s += '<g class="csv-in"' + csvD(f.zones.length * 2) + '>' + csvRect(8, y, CSV_W - 16, fl.length * 15 + 14, 'csv-hotbox', 8) + csvText(18, y + 17, fl, {fs:12.5}) + '</g>'; y += fl.length * 15 + 18; }
    return {h:y + 2, s:s, pre:y0};
  },

  /* two small graphs over time: panels [{t, x, s, shape:'sudden'|'gradual'}], y label */
  curves: function(f){
    var s = '', pw = 166, ph = 104, top = 26, maxL = 0;
    f.panels.forEach(function(p, i){
      var x = 8 + i * (pw + 12), ax = x + 14, ay = top + ph;
      s += csvText(x + pw / 2, 16, p.t, {fs:14, a:'middle', c:'csv-th'});
      s += csvPath('M' + ax + ' ' + (top + 4) + ' V' + ay + ' H' + (x + pw - 4), 'csv-axis');
      s += csvText(ax + 4, top + 14, f.y, {fs:10.5, c:'csv-tm'});
      s += csvText(x + pw - 4, ay + 14, p.x, {fs:11, a:'end', c:'csv-tm'});
      var d;
      if (p.shape === 'sudden') d = 'M' + (ax + 4) + ' ' + (top + 24) + ' H' + (ax + 40) + ' L' + (ax + 52) + ' ' + (top + 74) + ' L' + (ax + 62) + ' ' + (top + 58) + ' L' + (ax + 72) + ' ' + (top + 82) + ' L' + (ax + 82) + ' ' + (top + 62) + ' L' + (ax + 92) + ' ' + (top + 84) + ' L' + (ax + 102) + ' ' + (top + 66);
      else d = 'M' + (ax + 4) + ' ' + (top + 24) + ' C' + (ax + 50) + ' ' + (top + 30) + ' ' + (ax + 100) + ' ' + (top + 60) + ' ' + (x + pw - 8) + ' ' + (top + 88);
      s += csvPath(d, p.shape === 'sudden' ? 'hot csv-thick' : 'strong csv-thick', 1 + i * 2);
      if (p.shape === 'sudden' && p.back) s += csvPath('M' + (ax + 102) + ' ' + (top + 66) + ' C' + (ax + 116) + ' ' + (top + 50) + ' ' + (ax + 126) + ' ' + (top + 32) + ' ' + (x + pw - 8) + ' ' + (top + 26), 'strong csv-dash2', 2 + i * 2);
      var l = csvFit(p.s, pw - 4, 12); s += csvText(x + 2, ay + 32, l, {fs:12, c:'csv-t', anim:true, d:2 + i * 2, lh:14.5});
      if (p.back) { var bl = csvFit(p.back, pw - 4, 11.5); s += csvText(x + 2, ay + 32 + l.length * 14.5 + 4, bl, {fs:11.5, c:'csv-th', anim:true, d:2 + i * 2, lh:14}); maxL = Math.max(maxL, l.length * 14.5 + bl.length * 14 + 4); }
      else maxL = Math.max(maxL, l.length * 14.5);
    });
    return {h:top + ph + 28 + maxL, s:s};
  },

  /* hip fracture: the hurt leg short and turned out next to a normal leg. labs: [...] pointing at the hurt leg */
  hip: function(f){
    var s = '';
    /* pelvis */
    s += csvPath('M110 40 C110 22 250 22 250 40 C250 62 222 74 180 74 C138 74 110 62 110 40 Z', '', 0);
    /* normal leg (client's left, viewer's right) */
    s += csvPath('M214 70 L222 150 L226 226', 'csv-thick', 1) + '<ellipse cx="226" cy="236" rx="7" ry="11" class="csv-mintc csv-in"' + csvD(1) + '/>';
    /* hurt leg: shorter, foot turned out. Its two labels sit beside the foot, each with a short pointer line */
    s += csvPath('M146 70 L136 140 L130 200', 'hot csv-thick', 2) + '<ellipse cx="118" cy="206" rx="7" ry="11" transform="rotate(62 118 206)" class="csv-hotbox csv-in"' + csvD(2) + '/>';
    s += csvPath('M116 226 H140', 'csv-dash', 3) + csvPath('M214 226 H244', 'csv-dash', 3) + csvPath('M140 226 H214', 'csv-dash', 3);
    s += csvArrow(150, 224, 150, 206, 'hot', 3);
    s += csvText(84, 236, csvFit(f.short, 76, 12.5, true), {fs:12.5, a:'end', c:'csv-tc', anim:true, d:3, lh:15}) + csvPath('M88 231 L110 216', 'csv-lead', 3);
    s += csvText(84, 192, csvFit(f.out, 76, 12.5, true), {fs:12.5, a:'end', c:'csv-tc', anim:true, d:2, lh:15}) + csvPath('M88 189 L105 200', 'csv-lead', 2);
    s += '<circle cx="144" cy="66" r="9" class="csv-hotfill csv-soft csv-in"' + csvD(4) + '/>';
    s += csvArrow(90, 54, 132, 64, 'hot', 4) + csvText(8, 40, csvFit(f.pain, 96, 12.5, true), {fs:12.5, c:'csv-tc', anim:true, d:4, lh:15});
    if (f.normal) s += csvText(244, 150, csvFit(f.normal, 110, 12), {fs:12, c:'csv-tm', anim:true, d:1, lh:14});
    var y = 286;
    if (f.foot) { var fl = csvFit(f.foot, CSV_W - 36, 12.5); s += '<g class="csv-in"' + csvD(5) + '>' + csvRect(8, y, CSV_W - 16, fl.length * 15 + 14, 'csv-mintc', 8) + csvText(18, y + 17, fl, {fs:12.5}) + '</g>'; y += fl.length * 15 + 18; }
    return {h:y, s:s};
  },

  /* heart failure: one weak pump (top) with two arrows: left side -> the lungs, right side -> the rest of the body.
     mid: the pump's label; l and r: {t: heading, to: where it backs up, s: [signs]}; foot: one line under both.
     The panels follow the memory hook (Left = Lungs on the left), not the heart's anatomy, so the heart itself is not split. */
  hf: function(f){
    var s = '', w = 164, top = 88, cx0 = 180;
    /* the pump: a teal tile with a heart, as in the Shock diagram */
    s += '<g class="csv-in"' + csvD(0) + '>' + csvRect(cx0 - 30, 4, 60, 50, 'csv-teal', 12) +
      '<path d="M' + cx0 + ' 44 C' + (cx0 - 22) + ' 30 ' + (cx0 - 18) + ' 10 ' + (cx0 - 6) + ' 12 C' + (cx0 - 2) + ' 12 ' + cx0 + ' 16 ' + cx0 + ' 19 C' + cx0 + ' 16 ' + (cx0 + 2) + ' 12 ' + (cx0 + 6) + ' 12 C' + (cx0 + 18) + ' 10 ' + (cx0 + 22) + ' 30 ' + cx0 + ' 44 Z" class="csv-heart"/></g>';
    s += csvText(cx0, 72, f.mid, {fs:13, a:'middle', c:'csv-tb', anim:true, d:0});
    var sides = [f.l, f.r], toL = sides.map(function(p){ return csvFit(p.to, w - 12, 13, true); });
    var toH = Math.max(toL[0].length, toL[1].length) * 16, iy = top + 34 + toH + 6, maxY = 0;
    sides.forEach(function(p, i){
      var x = 8 + i * (w + 16), cx = x + w / 2, d = 1 + i * 3, ex = i ? cx0 + 30 : cx0 - 30;
      /* the arrow from the pump down to this side's panel */
      s += csvPath('M' + ex + ' 29 H' + cx + ' V' + (top - 10), 'strong', d) + csvArrow(cx, top - 14, cx, top - 3, 'strong', d);
      s += '<g class="csv-in"' + csvD(d) + '>' + csvRect(x, top, w, 28, 'csv-teal', 8) + csvText(cx, top + 19, p.t, {fs:14, a:'middle', c:'csv-tw'}) + '</g>';
      s += csvText(cx, top + 48, toL[i], {fs:13, a:'middle', c:'csv-th', anim:true, d:d + 1, lh:16});
      var g = '';
      if (!i) {
        /* lungs: windpipe, two lobes, and fluid settling low in both */
        g += '<path d="M' + cx + ' ' + (iy - 4) + ' V' + (iy + 14) + ' M' + cx + ' ' + (iy + 14) + ' L' + (cx - 8) + ' ' + (iy + 22) + ' M' + cx + ' ' + (iy + 14) + ' L' + (cx + 8) + ' ' + (iy + 22) + '" class="csv-ln"/>';
        [-1, 1].forEach(function(k){
          var a = cx + k * 10, b = cx + k * 40;
          g += '<path d="M' + a + ' ' + (iy + 8) + ' C' + (a + k * 22) + ' ' + (iy - 2) + ' ' + b + ' ' + (iy + 30) + ' ' + b + ' ' + (iy + 54) +
            ' C' + b + ' ' + (iy + 64) + ' ' + (a + k * 8) + ' ' + (iy + 64) + ' ' + a + ' ' + (iy + 56) + ' Z" class="csv-mintc"/>';
          [[k * 18, 50], [k * 26, 46], [k * 32, 54], [k * 22, 57]].forEach(function(o){ g += '<circle cx="' + (cx + o[0]) + '" cy="' + (iy + o[1]) + '" r="2.6" class="csv-drop"/>'; });
        });
      } else {
        /* the body: a standing figure with distended neck veins and swollen feet */
        var hy = iy + 6;
        g += '<path d="M' + cx + ' ' + (hy + 9) + ' V' + (hy + 34) + ' M' + (cx - 16) + ' ' + (hy + 28) + ' L' + cx + ' ' + (hy + 15) + ' L' + (cx + 16) + ' ' + (hy + 28) +
          ' M' + (cx - 9) + ' ' + (hy + 56) + ' L' + cx + ' ' + (hy + 34) + ' L' + (cx + 9) + ' ' + (hy + 56) + '" class="csv-ln strong csv-thick"/>';
        g += '<circle cx="' + cx + '" cy="' + hy + '" r="8" class="csv-headc"/>';
        g += '<path d="M' + (cx + 4) + ' ' + (hy + 9) + ' V' + (hy + 16) + '" class="csv-ln hot csv-thick"/>';
        g += '<ellipse cx="' + (cx - 10) + '" cy="' + (hy + 55) + '" rx="7" ry="6" class="csv-hotfill csv-soft"/><ellipse cx="' + (cx + 10) + '" cy="' + (hy + 55) + '" rx="7" ry="6" class="csv-hotfill csv-soft"/>';
      }
      s += '<g class="csv-in"' + csvD(d + 1) + '>' + g + '</g>';
      var y = iy + 82;
      p.s.forEach(function(t, j){
        var l = csvFit(t, w - 22, 12.5);
        s += '<g class="csv-in"' + csvD(d + 2) + '><circle cx="' + (x + 8) + '" cy="' + (y - 4) + '" r="2.6" class="' + (i ? 'csv-hotfill' : 'csv-drop') + '"/>' + csvText(x + 16, y, l, {fs:12.5, lh:15}) + '</g>';
        y += l.length * 15 + 5;
      });
      maxY = Math.max(maxY, y);
    });
    var y2 = maxY + 4;
    if (f.foot) { var fl = csvFit(f.foot, CSV_W - 36, 12.5); s += '<g class="csv-in"' + csvD(8) + '>' + csvRect(8, y2, CSV_W - 16, fl.length * 15 + 14, 'csv-mintc', 8) + csvText(18, y2 + 17, fl, {fs:12.5}) + '</g>'; y2 += fl.length * 15 + 18; }
    return {h:y2, s:s};
  },

  /* small pictures of a client in bed: items [{p:'fowler'|'hob30'|'legs'|'side', t, s}] in a 2 x 2 grid */
  beds: function(f){
    var s = '', cw = 168, chH = 0;
    var cells = f.items.map(function(it){ var t = csvFit(it.t, cw - 8, 13, true), sub = csvFit(it.s, cw - 8, 12); return {t:t, sub:sub, h:96 + t.length * 16 + sub.length * 14 + 10}; });
    var rows = Math.ceil(f.items.length / 2), rowH = [];
    for (var r = 0; r < rows; r++) rowH.push(Math.max(cells[r * 2].h, cells[r * 2 + 1] ? cells[r * 2 + 1].h : 0));
    var y = 4;
    f.items.forEach(function(it, i){
      var col = i % 2, row = Math.floor(i / 2), x = 8 + col * (cw + 8), yy = 4 + rowH.slice(0, row).reduce(function(a, b){ return a + b + 8; }, 0);
      var bx = x + 14, by = yy + 74, bw = cw - 28;
      s += csvRect(x, yy, cw, rowH[row], 'csv-box', 10);
      /* the bed: mattress line and legs */
      s += '<path d="M' + bx + ' ' + by + ' H' + (bx + bw) + ' M' + (bx + 4) + ' ' + by + ' V' + (by + 12) + ' M' + (bx + bw - 4) + ' ' + by + ' V' + (by + 12) + '" class="csv-ln csv-bed"/>';
      var hipX = bx + bw * 0.52, hipY = by - 6, d, head;
      if (it.p === 'fowler') {
        /* sitting up about 80°: a short raised backrest, the back straight against it, legs along the bed, knees a little bent */
        var fr = 80 * Math.PI / 180, fhx = bx + 44, fc = Math.cos(fr), fsn = Math.sin(fr);
        s += csvPath('M' + (fhx - 10) + ' ' + by + ' L' + (fhx - 10 - 66 * fc).toFixed(1) + ' ' + (by - 66 * fsn).toFixed(1), 'csv-bed', i * 2);
        var shx = fhx - 44 * fc, shy = hipY - 44 * fsn;
        d = 'M' + (bx + bw - 6) + ' ' + hipY + ' L' + (fhx + 40) + ' ' + (hipY - 12) + ' L' + fhx + ' ' + hipY + ' L' + shx.toFixed(1) + ' ' + shy.toFixed(1);
        head = [shx - 10 * fc + 3, shy - 10 * fsn];
      } else if (it.p === 'side') {
        /* lying on the left side, head on a pillow: the lower leg straight, the upper knee bent forward, resting on a pillow */
        var ly = hipY - 2, shX = bx + 26, hx2 = bx + 72;
        s += '<rect x="' + (bx + 2) + '" y="' + (by - 7) + '" width="24" height="7" rx="3" class="csv-tealsoft"/>';
        d = 'M' + shX + ' ' + ly + ' L' + hx2 + ' ' + ly + ' L' + (bx + bw - 6) + ' ' + ly;
        s += '<rect x="' + (hx2 + 24) + '" y="' + (by - 12) + '" width="34" height="12" rx="3" class="csv-tealsoft"/>';
        s += csvPath('M' + hx2 + ' ' + ly + ' L' + (hx2 + 26) + ' ' + (ly - 22) + ' L' + (hx2 + 52) + ' ' + (by - 14), 'strong csv-thick', i * 2 + 1);
        head = [bx + 15, ly - 6];
      } else if (it.p === 'hob30') {
        var ang = 30, rad = ang * Math.PI / 180, L = 46;
        var sx = hipX - L * Math.cos(rad), sy = hipY - L * Math.sin(rad);
        d = 'M' + (bx + bw - 6) + ' ' + hipY + ' H' + hipX + ' L' + sx.toFixed(1) + ' ' + sy.toFixed(1);
        head = [sx - 9 * Math.cos(rad), sy - 9 * Math.sin(rad)];
        s += csvPath('M' + (bx + 2) + ' ' + by + ' L' + (hipX - 58 * Math.cos(rad)).toFixed(1) + ' ' + (by - 58 * Math.sin(rad)).toFixed(1), 'csv-bed', i * 2);
        s += '<path d="M' + (hipX - 28) + ' ' + by + ' A28 28 0 0 1 ' + (hipX - 28 * Math.cos(rad)).toFixed(1) + ' ' + (by - 28 * Math.sin(rad)).toFixed(1) + '" class="csv-ln csv-faint"/>' + csvText(hipX - 40, by - 4, it.ang || '', {fs:11, a:'end', c:'csv-th'});
      } else if (it.p === 'legs') {
        d = 'M' + (bx + 18) + ' ' + hipY + ' H' + hipX + ' L' + (bx + bw - 4) + ' ' + (hipY - 22);
        head = [bx + 10, hipY - 2];
        s += '<rect x="' + (bx + bw - 30) + '" y="' + (hipY - 12) + '" width="22" height="12" rx="3" class="csv-tealsoft"/>';
      }
      s += csvPath(d, 'strong csv-thick', i * 2 + 1) + '<circle cx="' + head[0].toFixed(1) + '" cy="' + head[1].toFixed(1) + '" r="8" class="csv-headc csv-in"' + csvD(i * 2 + 1) + '/>';
      s += csvText(x + 8, yy + 96 + 6, cells[i].t, {fs:13, c:'csv-th', lh:16, anim:true, d:i * 2 + 1});
      s += csvText(x + 8, yy + 96 + 6 + cells[i].t.length * 16, cells[i].sub, {fs:12, c:'csv-t', lh:14, anim:true, d:i * 2 + 1});
    });
    y = 4 + rowH.reduce(function(a, b){ return a + b + 8; }, 0);
    if (f.foot) { var fl = csvFit(f.foot, CSV_W - 36, 12.5); s += '<g class="csv-in"' + csvD(f.items.length * 2) + '>' + csvRect(8, y, CSV_W - 16, fl.length * 15 + 14, 'csv-hotbox', 8) + csvText(18, y + 17, fl, {fs:12.5}) + '</g>'; y += fl.length * 15 + 18; }
    return {h:y, s:s};
  }
};

/* ---------- shared with the topic pictures (js/topic-figs.js) ---------- */
function tfFit(t, px, fs, bold){ return csvFit(t, px * 1.1, fs, bold); }   /* the app's text font is a little narrower than csvFit expects */
function tfHead(x, w, y, t, hot){   /* a panel's title, centered, up to 2 lines */
  var l = tfFit(t, w, 15, true);
  return csvText(x + w / 2, y, l, {fs:15, a:'middle', c:hot ? 'csv-tc' : 'csv-th', lh:18});
}
function tfCap(x, w, y, t, o){   /* a caption under a panel */
  o = o || {};
  var l = tfFit(t, w, 13.5, o.bold), lh = 17;
  return {s:csvText(x + w / 2, y, l, {fs:13.5, a:'middle', c:o.c || 'csv-t', lh:lh, anim:true, d:o.d || 0}), h:l.length * lh};
}
function tfFoot(y, t, d, hot){   /* the line at the bottom of a picture */
  var l = tfFit(t, CSV_W - 44, 13.5);
  return {s:'<g class="csv-in"' + csvD(d) + '>' + csvRect(8, y, CSV_W - 16, l.length * 17 + 16, hot ? 'csv-hotbox' : 'csv-mintc', 10) +
    csvText(CSV_W / 2, y + 21, l, {fs:13.5, a:'middle', lh:17}) + '</g>', h:l.length * 17 + 18};
}
/* ABGs: a seesaw (Respiratory = Opposite) and an elevator (Metabolic = Equal). ph (one line), l, r: {t, b:[left, right], cap}, foot */
CSV_DRAW.rome = function(f){
  var s = '';
  s += '<g class="csv-in"' + csvD(0) + '>' + csvRect(8, 4, 344, 30, 'csv-mintc', 10) + csvText(180, 24, f.ph, {fs:14, a:'middle', c:'csv-tb'}) + '</g>';   /* one line across both sides, never a heading of one side */
  function ball(x, y, t, hot, dd){ return '<g class="csv-in"' + csvD(dd) + '><circle cx="' + x + '" cy="' + y + '" r="25" class="' + (hot ? 'csv-hotbox' : 'csv-box') + ' tf-bold"/>' + csvText(x, y + 5, t, {fs:13.5, a:'middle', c:'csv-tb'}) + '</g>'; }
  s += tfHead(8, 166, 62, f.l.t) + tfHead(186, 166, 62, f.r.t);
  /* seesaw */
  s += csvPath('M91 158 L75 190 L107 190 Z', 'csv-fulcrum', 1) + csvPath('M30 178 L152 138', 'csv-beam', 1);
  s += ball(36, 150, f.l.b[0], false, 2) + ball(146, 114, f.l.b[1], true, 2);
  s += csvArrow(72, 112, 72, 138, 'strong tf-arrow', 3) + csvArrow(110, 134, 110, 106, 'hot tf-arrow', 3);
  /* elevator */
  s += csvPath('M206 96 V196 M332 96 V196 M206 96 H332', 'csv-axis', 4) + csvPath('M269 96 V116', 'strong', 4);
  s += '<g class="csv-in"' + csvD(4) + '>' + csvRect(212, 116, 114, 60, 'csv-mintc', 8) + '</g>' + ball(240, 146, f.r.b[0], false, 5) + ball(298, 146, f.r.b[1], true, 5);
  s += csvArrow(240, 178, 240, 198, 'strong tf-arrow', 6) + csvArrow(298, 178, 298, 198, 'hot tf-arrow', 6);
  var a = tfCap(8, 166, 220, f.l.cap, {d:3}), b = tfCap(186, 166, 220, f.r.cap, {d:6}), y = 214 + Math.max(a.h, b.h);
  var ft = tfFoot(y, f.foot, 7);
  return {h:y + ft.h, s:s + a.s + b.s + ft.s};
};

/* ---------- the pieces a sheet shows ---------- */
function cheatTakeHTML(s){
  var v = s && s.vis;
  return v && v.take ? '<p class="cs-take"><b>Key takeaway</b><span>' + csEsc(v.take) + '</span></p>' : '';
}
function cheatVisTable(t){
  return '<section class="csv-tab"><h3>' + csEsc(t.h) + '</h3><div class="csv-scroll"><table class="cs-vtab' + (t.cols.length > 3 ? ' csv-4' : '') + '"><thead><tr>' +
    t.cols.map(function(c){ return '<th scope="col">' + csEsc(c) + '</th>'; }).join('') + '</tr></thead><tbody>' +
    t.rows.map(function(r){ return '<tr>' + r.map(function(c, i){ return i ? '<td>' + csEsc(c) + '</td>' : '<th scope="row">' + (/\s/.test(c) ? csEsc(c) : '<span class="csv-nw">' + csEsc(c) + '</span>') + '</th>'; }).join('') + '</tr>'; }).join('') +
    '</tbody></table></div></section>';
}
function cheatVisFig(f){
  var draw = CSV_DRAW[f.kind];
  if (!draw) return '';
  var out = draw(f);
  return '<figure class="csv-fig csv-k-' + f.kind + '"><figcaption>' + csEsc(f.h) + '</figcaption>' + csvSvg(out.h, out.s, f.h + '. ' + csvAllText(f)) + '</figure>';
}
function cheatVisHTML(s){
  var v = s && s.vis;
  if (!v || !(v.fig || v.table)) return '';
  return '<section class="cs-vis" aria-label="See it"><h2 class="cs-vis-h"><span>See it</span> ' + csEsc(s.title) + '</h2>' +
    '<div class="csv-body">' + (v.fig ? cheatVisFig(v.fig) : '') + (v.table ? cheatVisTable(v.table) : '') + '</div></section>';
}

/* Light animation: each diagram draws itself in once, when it first scrolls into view. Called by the page after it puts the sheet
 * on screen. Nothing happens (the finished picture shows) when the device asks for reduced motion, when printing, or in old browsers. */
function cheatVisWatch(root){
  if (!root || !root.querySelectorAll || typeof IntersectionObserver !== 'function' || !window.matchMedia) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || matchMedia('print').matches) return;
  var figs = root.querySelectorAll('.csv-fig:not(.csv-pre)');
  if (!figs.length) return;
  var io = new IntersectionObserver(function(es){
    es.forEach(function(x){ if (x.isIntersecting) { x.target.classList.add('csv-on'); io.unobserve(x.target); } });
  }, {threshold:0.3});
  Array.prototype.forEach.call(figs, function(fg){ fg.classList.add('csv-pre'); io.observe(fg); });
  /* printing while a diagram is still waiting: show it whole (the print styles do this too) */
  window.addEventListener('beforeprint', function(){ Array.prototype.forEach.call(figs, function(fg){ fg.classList.add('csv-on'); }); }, {once:true});
}
