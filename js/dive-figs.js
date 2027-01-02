/* RNJoy Prep: the Deep Dive diagrams. Drawing code only: every word, number and letter comes from the Deep Dive's own data (d.fig, data/dive-figs.js), so Premium
 * words are never in this public file. Shown by TopicFig (js/topic-figs.js) at the top of a Deep Dive. Inline SVG, 360 wide, no image files: works offline and
 * follows light and dark mode. Colors (css/cheat-visuals.css, .ddp-*): evergreen outlines, teal and mint = normal, coral = the problem (asked for by Kwame, January 2027).
 * The client's right side is always on the viewer's left. Uses the kit in js/eli5-figs.js. */
"use strict";
/* ---------- the kit (guide: DIVE-DIAGRAMS-GUIDE.md) ---------- */
/* a piece moved to x,y; d = its place in the draw-in order; tf = more transforms, e.g. ' scale(.9)' */
function ddpAt(x, y, s, d, tf){ return e5pIn(d, s, 'translate(' + x + ' ' + y + ')' + (tf || '')); }
/* the line at the bottom. out: {h, s} */
function ddpFoot(out, t){ var l = e5pFit(t, 326, 15), y = out.h + 8; return {h:y + l.length * 19 + 20, s:out.s + e5pIn(9, csvRect(4, y, 352, l.length * 19 + 16, 'ddp-footbg', 12) + csvText(180, y + 23, l, {fs:15, a:'middle', c:'csv-tb', lh:19}))}; }
function ddpLead(d){ return e5pLine(d, 'e5p-lead'); }
function ddpBadge(x, y, t, r){ return e5pDot(x, y, r || 11, 'ddp-badge') + csvText(x, y + 5.4, t, {fs:15, a:'middle', c:'csv-tw'}); }
/* names a shape, so tests/dive-measure.py can check that a pointer ends on it */
function ddpPart(name, s){ return '<g data-part="' + name + '">' + s + '</g>'; }
/* a label at x,y with a pointer from lx,ly to tx,ty, which must end on the shape called part */
function ddpPoint(x, y, t, lx, ly, tx, ty, part, o){ return '<path d="M' + lx + ' ' + ly + ' L' + tx + ' ' + ty + '" class="e5p-lead" data-to="' + part + '"/>' + e5pLab(x, y, t, o); }
/* ECG paper, w x h: small boxes 4 = 0.04 second, large boxes 20 = 0.2 second */
function ddpPaper(w, h){ var a = '', b = '', k; for (k = 0; k <= w / 4; k++) if (k % 5) a += 'M' + k * 4 + ' 0V' + h; for (k = 0; k <= h / 4; k++) if (k % 5) a += 'M0 ' + k * 4 + 'H' + w; for (k = 0; k <= w / 20; k++) b += 'M' + k * 20 + ' 0V' + h; for (k = 0; k <= h / 20; k++) b += 'M0 ' + k * 20 + 'H' + w; return csvRect(0, 0, w, h, 'e5p-white', 0) + e5pLine(a, 'ddp-grid', .5) + '<path d="' + b + '" class="ddp-grid big" data-box="20"/>'; }
/* a strip in an svg of its own, so beats are cut at the paper's edge. o: {rate: beats a minute, measured by the test, name, over: more svg on top} */
function ddpStrip(x, top, w, h, path, o){ o = o || {}; return '<svg class="ddp-strip" x="' + x + '" y="' + top + '" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '"' + (o.name != null ? ' data-strip="' + o.name + '"' : '') + '>' + ddpPaper(w, h) + '<path d="' + path + '" class="ddp-trace" style="stroke-width:2.2"' + (o.rate ? ' data-rate="' + o.rate + '"' : '') + '/>' + (o.over || '') + '</svg>'; }
/* an ECG path for a strip w wide. R peaks at r0, r0 + rr, ... (rr: 20 = one large box, so 300 a minute / rr * 20). b: baseline y. Widths: 4 = 0.04 second. 10 high = 0.25 mV.
 * p, r, t: heights (t below 0 = upside down; p 0 = no P wave); pr: start of P to start of QRS; q: QRS width; st: ST segment up (+) or down (-); tw: T width; u: U wave */
function ddpEcg(w, o){
  var b = o.b, q = o.q || 8, pr = o.pr || 16, st = o.st || 0, R = o.r || 33, T = o.t == null ? 9 : o.t, tw = o.tw || 18, P = o.p == null ? 5 : o.p, x = o.r0 - 2 * o.rr, d = 'M' + (x - 40) + ' ' + b;
  function n(v){ return Math.round(v * 10) / 10; }
  for (; x < w + 2 * o.rr; x += o.rr) { var a = x - q * .55, z = a + q, t0 = z + (o.seg == null ? 8 : o.seg);
    if (P) d += ' L' + n(a - pr) + ' ' + b + ' Q' + n(a - pr + 5) + ' ' + n(b - P * 2) + ' ' + n(a - pr + 10) + ' ' + b;
    d += ' L' + n(a) + ' ' + b + ' L' + n(a + q * .22) + ' ' + n(b + 3) + ' L' + n(x) + ' ' + n(b - R) + ' L' + n(x + q * .28) + ' ' + n(b + (st > 0 ? -st : 6)) + ' L' + n(z) + ' ' + n(b - st) + ' L' + n(t0) + ' ' + n(b - st);
    if (o.tent) d += ' C' + n(t0 + tw * .3) + ' ' + n(b - T * .1) + ' ' + n(t0 + tw * .46) + ' ' + n(b - T * .7) + ' ' + n(t0 + tw * .55) + ' ' + n(b - T * 1.3) + ' C' + n(t0 + tw * .64) + ' ' + n(b - T * .7) + ' ' + n(t0 + tw * .8) + ' ' + n(b - T * .1) + ' ' + n(t0 + tw) + ' ' + b;
    else d += ' C' + n(t0 + tw * .35) + ' ' + n(b - st - T * .2) + ' ' + n(t0 + tw * .35) + ' ' + n(b - st - T * 1.3) + ' ' + n(t0 + tw * .55) + ' ' + n(b - st - T * 1.3) + ' C' + n(t0 + tw * .75) + ' ' + n(b - st - T * 1.3) + ' ' + n(t0 + tw * .8) + ' ' + b + ' ' + n(t0 + tw) + ' ' + b;
    if (o.u) d += ' Q' + n(t0 + tw + 6) + ' ' + n(b - o.u * 2) + ' ' + n(t0 + tw + 12) + ' ' + b; }
  return d + ' H' + n(x + 200);
}
/* marks the gap between two peaks over a strip and names the count: from, to in strip units */
function ddpCount(x, top, from, to, t){ return ddpLead('M' + (x + from) + ' ' + (top - 1) + ' V' + (top - 8) + ' H' + (x + to) + ' V' + (top - 1)) + csvText(x + to + 7, top - 5, t, {fs:15, c:'csv-tb'}); }

(function(){
  var at = ddpAt, foot = ddpFoot, lead = ddpLead, badge = ddpBadge;

  /* Heart failure: two bodies, then the cycle */
  CSV_DRAW['dd-patho-3'] = function(f){
    var BODY = 'M-7 34 V44 C-9 52 -40 50 -42 66 L-36 112 C-32 128 -34 140 -36 152 L-30 200 L-27 240 C-30 248 -28 250 -22 250 H-12 C-8 250 -9 244 -10 238 L-8 200 L0 164 L8 200 L10 238 C9 244 8 250 12 250 H22 C28 250 30 248 27 240 L30 200 L36 152 C34 140 32 128 36 112 L42 66 C40 50 9 52 7 44 V34 Z';
    var out = e5pTwo({a:f.a, b:f.b}, 244, [1, 1], function(x, i, d){
      var s = '', lung = i ? 'ddp-mint' : 'ddp-coralsoft';
      s += e5pDot(0, 20, 16, 'ddp-body') + e5pShape(BODY, 'ddp-body');
      s += e5pShape('M-7 60 C-22 56 -32 76 -31 104 C-24 108 -14 106 -9 100 Z', lung) + e5pShape('M7 60 C22 56 32 76 31 104 C24 108 20 104 17 92 L9 84 Z', lung);
      /* liver: under the ribs on the client's right, crossing the midline */
      s += e5pShape('M-29 112 C-18 106 0 108 13 113 C6 122 -10 126 -26 130 C-31 126 -31 118 -29 112 Z', i ? 'ddp-coralsoft' : 'ddp-mint');
      if (i) s += e5pLine('M-4 92 V150 C-4 164 -18 172 -19 196 L-19 238 M-4 150 C-3 164 18 172 19 196 L19 238 M-4 80 V58 C-4 50 -5 44 -5 36 M-4 62 C0 54 5 50 5 36', 'ddp-cline', 4);
      if (i) s += e5pShape('M-28.5 226 C-34 234 -33 246 -28 249 H-12 C-7 246 -6 234 -10 226 Z M28.5 226 C34 234 33 246 28 249 H12 C7 246 6 234 10 226 Z', 'ddp-coralsoft') + e5pLine('M-19 218 V240 M19 218 V240', 'ddp-cline', 4);
      /* the heart: its right half is on the viewer's left */
      s += '<g transform="translate(3 88) rotate(-12)">' + e5pShape('M0 18 C-12 10 -17 2 -16 -6 C-15 -15 -5 -17 0 -9 Z', i ? 'ddp-coral' : 'e5p-teal') + e5pShape('M0 18 C12 10 17 2 16 -6 C15 -15 5 -17 0 -9 Z', i ? 'e5p-teal' : 'ddp-coral') + e5pLine('M0 -9 V18', 'e5p-wline', 2) + '</g>';
      if (!i) s += e5pArrow(13, 79, 23, 70, 'ddp-coral', 3.4) + e5pArrow(-5, 73, -20, 72, 'ddp-coral', 3.4);
      var r = at(x + 86, 32, s, d, ' scale(.95)'), P = f[i ? 'b' : 'a'];
      if (!i) r += e5pIn(d + 2, lead('M' + (x + 134) + ' 66 L' + (x + 110) + ' 102') + e5pLab(x + 142, 60, P.organ, {c:'ddp-ct'}) + lead('M' + (x + 132) + ' 148 L' + (x + 99) + ' 117') + e5pLab(x + 150, 152, P.side, {c:'ddp-ct'}));
      else r += e5pIn(d + 2, lead('M' + (x + 46) + ' 62 H' + (x + 79)) + e5pLab(x + 25, 58, P.neck, {c:'ddp-ct'}) + lead('M' + (x + 40) + ' 116 L' + (x + 79) + ' 113') + e5pLab(x + 22, 112, P.side, {c:'ddp-ct'}) + lead('M' + (x + 42) + ' 158 L' + (x + 64) + ' 146') + e5pLab(x + 24, 164, P.liver, {c:'ddp-ct'}) + lead('M' + (x + 130) + ' 248 L' + (x + 115) + ' 256') + e5pLab(x + 143, 240, P.ankles, {c:'ddp-ct'}));
      return r;
    });
    /* the cycle, clockwise */
    var y = out.h + 26, s = out.s + csvText(180, y, f.loop, {fs:16.5, a:'middle', c:'csv-th'}), W = 158, H = 62, B = [[4, y + 14], [198, y + 14], [198, y + 14 + H + 26], [4, y + 14 + H + 26]];
    B.forEach(function(b, i){ var l = e5pFit(f.steps[i], W - 20, 15, true); s += e5pIn(i + 5, csvRect(b[0], b[1], W, H, i === 3 || !i ? 'ddp-coralbox' : 'ddp-mint', 12) + csvText(b[0] + W / 2, b[1] + H / 2 + 5.5 - (l.length - 1) * 9, l, {fs:15, a:'middle', c:'csv-tb', lh:18})); });
    var t = y + 14, m = t + H;
    s += e5pIn(7, e5pArrow(165, t + H / 2, 195, t + H / 2, 'e5p-deep', 7) + e5pArrow(277, m + 2, 277, m + 24, 'e5p-deep', 7) + e5pArrow(195, m + 26 + H / 2, 165, m + 26 + H / 2, 'e5p-deep', 7) + e5pArrow(83, m + 24, 83, m + 2, 'ddp-coral', 7));
    return foot({h:m + 26 + H, s:s}, f.foot);
  };

  /* Heart sounds: ribs are worked out from one rule, so the five spots always sit in the right space between two ribs */
  CSV_DRAW['dd-assess-3'] = function(f){
    var CX = 180, W = [0, 50, 82, 98, 107, 112, 114, 112], A = [0, 69, 88, 121, 154, 187, 219, 246], D = [0, 2, 3, 5, 9, 14, 20, 26];
    function ribY(n, x){ var t = Math.max(0, (Math.abs(x - CX) - 11) / (W[n] - 11)); return A[n] + D[n] * Math.sin(Math.PI * Math.min(1, t * 1.05)) - (n === 1 ? 2 : 16) * t * t; }
    function rib(n, side){ var p = '', k; for (k = 0; k <= 12; k++) { var x = CX + side * (11 + (W[n] - 11) * k / 12); p += (k ? ' L' : 'M') + (Math.round(x * 10) / 10) + ' ' + (Math.round(ribY(n, x) * 10) / 10); } return p; }
    function ribLine(n, side){ return '<path d="' + rib(n, side) + '" class="ddp-rib" style="stroke-width:6" data-rib="' + n + '"/>'; }   /* data-*: measured by tests/dive-measure.py */
    function gap(n, x){ return (ribY(n, x) + ribY(n + 1, x)) / 2; }   /* the nth space is below the nth rib */
    var s = '', n, MCL = CX + 62;
    s += e5pIn(0, e5pShape('M150 8 C150 34 138 38 96 46 C58 53 38 64 32 96 L30 296 H330 L328 96 C322 64 302 53 264 46 C222 38 210 34 210 8 Z', 'ddp-body'));
    s += e5pIn(1, e5pShape('M160 100 C152 124 152 170 160 202 C186 220 222 236 246 231 C257 222 248 186 230 152 C219 128 207 106 191 98 C178 92 166 92 160 100 Z', 'ddp-coralsoft'));
    for (n = 1; n <= 7; n++) s += e5pIn(1, ribLine(n, -1) + ribLine(n, 1));
    s += e5pIn(1, e5pLine('M166 55 C140 47 112 56 80 50 M194 55 C220 47 248 56 280 50', 'ddp-clav', 8));
    s += e5pIn(1, e5pShape('M165 50 H195 L192 80 L190 87 L191 234 L184 246 L180 262 L176 246 L169 234 L170 87 L168 80 Z', 'ddp-bone'));
    s += e5pIn(2, '<path d="M' + MCL + ' 40 V272" class="e5p-ring"/>') + csvText(MCL, 290, f.mcl, {fs:15, a:'middle', c:'csv-t'});
    s += csvText(12, 24, f.right, {fs:15, c:'csv-tb'}) + csvText(348, 24, f.left, {fs:15, a:'end', c:'csv-tb'});
    f.ribs.forEach(function(r, i){ var q = i + 2; s += csvText(CX - W[q] - 8, ribY(q, CX - W[q]) + 6, r, {fs:15, a:'end', c:'csv-tm'}); });
    var P = [[CX - 24, 2], [CX + 24, 2], [CX + 24, 3], [CX + 24, 4], [MCL, 5]];
    P.forEach(function(p, i){ s += '<g data-space="' + p[1] + '">' + e5pIn(i + 3, badge(p[0], Math.round(gap(p[1], p[0]) * 10) / 10, f.spots[i][0], 9.5)) + '</g>'; });
    var out = e5pOne(294, 0, s), y = 328;
    f.spots.forEach(function(r, i){ out.s += e5pIn(i + 3, badge(18, y - 5, r[0], 11) + csvText(36, y, r[1], {fs:15, c:'csv-th'}) + csvText(122, y, r[2], {fs:15})); y += 27; });
    return foot({h:y - 16, s:out.s}, f.foot);
  };

  /* Cardiac arrest strips. ECG paper: one large box is 20 wide = 0.2 second, so 1 second = 100 */
  CSV_DRAW['dd-crit-7'] = function(f){
    var X = 10, s = '', y = 0, GR;
    /* VF: every wave has its own height and width, so nothing repeats */
    var VF = [[-6.0,-19.4],[8.9,21.2],[20.7,-11.1],[32.9,6.7],[44.3,-0.5],[50.4,12.3],[58.3,-10.2],[69.3,7.3],[80.0,-18.3],[93.3,12.7],[101.6,-17.6],[113.1,7.7],[119.1,-4.2],[127.0,5.6],[133.4,-2.4],[139.4,6.2],[150.9,-26.7],[157.8,4.2],[167.1,-21.1],[179.4,1.8],[190.8,-17.7],[203.8,0.3],[215.4,-10.5],[227.3,17.0],[239.7,-24.3],[245.2,6.0],[253.6,-28.2],[262.4,18.0],[273.9,-13.6],[281.0,21.3],[288.9,-22.3],[296.5,25.6],[303.3,-6.2],[310.1,26.2],[315.3,-9.0],[326.4,24.9],[333.3,-3.4],[342.4,14.0]];
    function trace(i, b){
      var p, x, j;
      if (i === 0) { p = 'M' + VF[0][0] + ' ' + (b + VF[0][1]); for (j = 1; j < VF.length; j++) { var A = VF[j - 1], B = VF[j], m = Math.round((A[0] + B[0]) * 5) / 10; p += ' C' + m + ' ' + (b + A[1]) + ' ' + m + ' ' + (b + B[1]) + ' ' + B[0] + ' ' + (b + B[1]); } return p; }
      if (i === 1) { /* VT: each peak stands on a large line, 40 = 0.4 second apart = 150 a minute; QRS about 0.16 second wide, its T wave points the other way */
        for (p = 'M-30 ' + b, j = -1; j < 9; j++) { x = 10 + j * 40; p += ' L' + x + ' ' + b + ' L' + (x + 5) + ' ' + (b - 16) + ' L' + (x + 7) + ' ' + (b - 17) + ' L' + (x + 10) + ' ' + (b - 33) + ' L' + (x + 16) + ' ' + (b + 3) + ' C' + (x + 20) + ' ' + (b + 7) + ' ' + (x + 22) + ' ' + (b + 17) + ' ' + (x + 27) + ' ' + (b + 17) + ' C' + (x + 32) + ' ' + (b + 17) + ' ' + (x + 33) + ' ' + b + ' ' + (x + 40) + ' ' + b; }
        return p;
      }
      if (i === 2) return 'M0 ' + b + ' C50 ' + (b - 1.5) + ' 80 ' + (b + 1.5) + ' 130 ' + b + ' S220 ' + (b - 1.5) + ' 260 ' + (b + .5) + ' S320 ' + (b + 1) + ' 340 ' + b;
      for (p = 'M-70 ' + b, j = -1; j < 5; j++) { x = -.5 + j * 80; /* PEA: each peak stands on a large line, 80 = 0.8 second apart = 75 a minute; PR 0.16, QRS 0.08 */
        p += ' L' + x + ' ' + b + ' Q' + (x + 5) + ' ' + (b - 8) + ' ' + (x + 10) + ' ' + b + ' L' + (x + 16) + ' ' + b + ' L' + (x + 18) + ' ' + (b + 3) + ' L' + (x + 20.5) + ' ' + (b - 33) + ' L' + (x + 23) + ' ' + (b + 7) + ' L' + (x + 25) + ' ' + b + ' L' + (x + 33) + ' ' + b + ' Q' + (x + 42) + ' ' + (b - 17) + ' ' + (x + 51) + ' ' + b; }
      return p;
    }
    function strip(i, top){ return ddpStrip(X, top, 340, 60, trace(i, [30, 40, 30, 42][i]), {name:i, rate:f.rows[i].rate}); }
    function count(i, top, from, to, t){ return ddpCount(X, top, from, to, t); }
    [f.yes, f.no].forEach(function(t, g){
      var top = y + 4;
      GR = e5pIn(g * 4, csvRect(4, top, 352, 256, g ? 'e5p-bg' : 'ddp-coralbg', 16) + csvRect(4, top, 352, 32, g ? 'e5p-teal' : 'ddp-coralhead', 16) + csvRect(4, top + 16, 352, 16, g ? 'e5p-teal' : 'ddp-coralhead', 0)) + csvText(180, top + 22, t, {fs:16.5, a:'middle', c:'csv-tw'});
      s += GR;
      [0, 1].forEach(function(j){ var i = g * 2 + j, r = f.rows[i], ty = top + 53 + j * 107;
        s += csvText(12, ty, r.t, {fs:15.5, c:g ? 'csv-th' : 'ddp-ct'}) + e5pIn(i * 2, strip(i, ty + 7)) + (r.count ? count(i, ty + 7, 140 - (i === 3 ? 40 : 0), 180, r.count) : '') + csvText(12, ty + 84, r.cap, {fs:15});
      });
      y = top + 256 + 4;
    });
    return foot({h:y - 2, s:s}, f.foot);
  };

  /* Previa and abruption: the same womb twice, then the signs side by side */
  CSV_DRAW['dd-ob-2'] = function(f){
    /* muscle wall, the space inside, the cervix (a narrow canal) and the top of the vagina */
    var WALL = 'M0 -92 C46 -92 74 -62 74 -18 C74 26 40 54 20 72 L19 100 H-19 L-20 72 C-40 54 -74 26 -74 -18 C-74 -62 -46 -92 0 -92 Z', IN = 'M0 -80 C39 -80 62 -54 62 -18 C62 20 32 46 4 66 H-4 C-32 46 -62 20 -62 -18 C-62 -54 -39 -80 0 -80 Z';
    /* head down, back on the right; each limb has a pale edge so it shows against the body */
    function limb(d, w){ return e5pLine(d, 'e5p-wline', w + 4) + e5pLine(d, 'e5p-sline e5p-teals', w); }
    function baby(){ return e5pShape('M2 18 C24 16 36 -4 32 -24 C28 -44 6 -50 -6 -38 C-14 -28 -10 -12 -12 0 C-12 10 -8 16 2 18 Z', 'e5p-teal') + limb('M8 -34 C-4 -32 -16 -24 -22 -12 L-16 -38 L-23 -42', 9) + e5pDot(-4, 31, 19, 'e5p-white') + e5pDot(-4, 31, 17, 'e5p-teal') + e5pShape('M-20 32 C-24 36 -23 39 -19 39 Z', 'e5p-teal') + limb('M8 6 L-10 2 L-20 14', 7); }
    var k = e5pTwo({a:{t:f.a.t, cap:''}, b:{t:f.b.t, cap:''}}, 222, [1, 1], function(x, i, d){
      var s = e5pShape(WALL, i ? 'ddp-wall hot' : 'ddp-wall') + e5pShape(IN, 'e5p-white'), r;
      if (i) {
        s += e5pShape('M12 -79 C42 -76 62 -52 62 -18 C62 -8 60 0 56 8 C44 -2 20 -44 12 -79 Z', 'ddp-coral');   /* blood between the wall and the placenta */
        s += e5pShape('M12 -79 C20 -44 44 -2 56 8 C46 18 36 12 24 -10 C12 -32 2 -58 4 -74 C5 -79 8 -80 12 -79 Z', 'ddp-plac') + '<g transform="translate(-17 1) scale(.86)">' + baby() + '</g>';
      } else {
        s += '<g transform="translate(0 -26) scale(.95)">' + baby() + '</g>' + e5pShape('M-46 26 C-26 36 26 36 46 26 C38 42 20 55 4 66 H-4 C-20 55 -38 42 -46 26 Z', 'ddp-plac');
        s += e5pLine('M0 66 V100', 'ddp-cline', 5) + e5pShape('M0 101 C5 108 6 112 0 113 C-6 112 -5 108 0 101 Z', 'ddp-coral');
      }
      if (i) s += e5pLine('M0 66 V100', 'e5p-wline', 3);
      r = at(x + (i ? 74 : 86), i ? 142 : 134, s, d, ' scale(.88)');
      if (i) r += e5pIn(d + 2, lead('M' + (x + 140) + ' 72 L' + (x + 114) + ' 104') + e5pLab(x + 141, 48, f.trap, {c:'ddp-ct'}) + lead('M' + (x + 138) + ' 202 L' + (x + 104) + ' 128') + e5pLab(x + 138, 218, f.pl) );
      else r += e5pIn(d + 2, lead('M' + (x + 34) + ' 204 L' + (x + 64) + ' 168') + e5pLab(x + 35, 219, f.pl) + lead('M' + (x + 120) + ' 210 H' + (x + 96)) + e5pLab(x + 145, 215, f.cx));
      return r;
    });
    var s = k.s + csvText(180, 276, f.signs, {fs:16, a:'middle', c:'csv-th'}), y = 288;
    f.rows.forEach(function(r, i){ var t = y + i * 48;
      s += e5pIn(i + 5, csvRect(4, t, 172, 42, 'e5p-bg', 10) + csvRect(184, t, 172, 42, 'e5p-bg', 10) + csvText(90, t + 17, r[0], {fs:15, a:'middle', c:'csv-tm'}) + csvText(270, t + 17, r[0], {fs:15, a:'middle', c:'csv-tm'}) + csvText(90, t + 35, r[1], {fs:15.5, a:'middle', c:'csv-tb'}) + csvText(270, t + 35, r[2], {fs:15.5, a:'middle', c:'csv-tb'})); });
    return foot({h:y + 140, s:s}, f.foot);
  };

  /* Injections: each needle tip ends in its own layer. Layers: epidermis 150, dermis 156, fat 178, muscle 236 to 302 */
  CSV_DRAW['dd-found-6'] = function(f){
    var s = '', TOP = 150;
    /* a syringe pointing down, tip at 0,0: n = needle length, w = half the barrel, b = barrel length, fill = how much of it is full */
    function syr(n, w, b, fill, nw){ var y = -n - 7; return csvRect(-nw / 2, -n, nw, n, 'ddp-needle', 0) + e5pShape('M' + -nw / 2 + ' -3 L' + nw / 2 + ' -3 L' + nw / 2 + ' 0 Z', 'ddp-needle') + e5pShape('M-3 ' + y + ' H3 L2 ' + -n + ' H-2 Z', 'ddp-coral') +
      csvRect(-w, y - b, 2 * w, b, 'ddp-barrel', 2) + csvRect(-w + 2, y - fill, 2 * w - 4, fill - 1.5, 'ddp-fluid', 1) + csvRect(-w + 1.5, y - fill - 5, 2 * w - 3, 5, 'e5p-deep', 1) + csvRect(-1.5, y - b - 12, 3, b - fill + 8, 'e5p-deep', 0) + csvRect(-w - 4, y - b - 2, 2 * w + 8, 3, 'e5p-deep', 1) + csvRect(-w, y - b - 15, 2 * w, 4, 'e5p-deep', 2); }
    s += e5pIn(0, csvRect(4, TOP, 352, 6, 'ddp-epi', 0) + csvRect(4, 156, 352, 22, 'ddp-derm', 0) + csvRect(4, 178, 352, 58, 'ddp-fat', 0) + e5pShape('M4 236 H356 V284 C356 296 350 302 338 302 H22 C10 302 4 296 4 284 Z', 'ddp-musc'));
    s += e5pIn(0, [[62, 224], [98, 218], [134, 226], [170, 220], [148, 196], [60, 196], [110, 194], [206, 224], [20, 226]].map(function(q){ return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="7" class="ddp-fatcell"/>'; }).join('') + e5pLine('M14 280 C80 272 170 290 250 280 M14 292 C90 284 170 300 250 291', 'ddp-fiber', 1.6));
    /* the bleb lifts the epidermis just over the tip */
    s += e5pIn(2, e5pShape('M88 152 C92 136 118 136 124 152 L122 157 H90 Z', 'ddp-epi') + '<ellipse cx="106" cy="153" rx="13" ry="8" class="ddp-fluid"/>');
    s += at(106, 159, syr(50, 4.5, 30, 10, 1.8), 1, ' rotate(-75)');
    s += at(214, 193, syr(58, 6, 40, 18, 2), 3, ' rotate(-45)');
    s += at(232, 204, syr(58, 6, 40, 18, 2), 4);
    s += at(264, 262, syr(118, 9, 54, 26, 2.8), 5);
    [[48, 96, 0], [166, 64, 1], [292, 22, 2]].forEach(function(q, i){ s += csvText(q[0], q[1], f.cols[q[2]].t, {fs:15, a:'middle', c:'csv-th'}); });
    [[44, 115], [124, 94], [226, 76], [264, 44]].forEach(function(q, i){ s += csvText(q[0], q[1], f.ang[i], {fs:15.5, a:'middle', c:'ddp-ct'}); });
    s += csvText(95, 132, f.bleb, {fs:15, a:'middle', c:'csv-tb'});
    s += lead('M330 142 V153') + csvText(352, 137, f.layers[0], {fs:15, a:'end', c:'csv-tb'});
    [[1, 173, 'ddp-on'], [2, 213, 'ddp-on'], [3, 274, 'ddp-on']].forEach(function(q){ s += csvText(348, q[1], f.layers[q[0]], {fs:15, a:'end', c:q[2]}); });
    var y = 330;
    f.cols.forEach(function(c){ var l = e5pFit(c.cap, 228, 15); s += csvText(8, y, c.t, {fs:15, c:'csv-th'}) + csvText(124, y, l, {fs:15, lh:19}); y += l.length * 19 + 8; });
    var out = {h:y - 14, s:s};
    return foot(out, f.foot);
  };
})();
