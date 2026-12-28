/* Explain It pictures, the last ten: detailed diagrams, no words (rules: ELI5-PICTURES-GUIDE.md) */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 25000); }, 2000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }
(function(){
var K = 'e5p-kline';
function S(d, c, w){ return e5pShape(d, c) + e5pLine(d, K, w); }                                         /* a filled shape with the dark outline */
function T(d, c, w){ return e5pLine(d, K, w + 4) + e5pLine(d, 'e5p-sline e5p-' + c, w); }                /* a tube with the dark outline */
function E(x, y, rx, ry, c, rot){ return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" class="' + c + '"' + (rot ? ' transform="rotate(' + rot + ' ' + x + ' ' + y + ')"' : '') + '/>'; }
function G(tf, s){ return '<g transform="' + tf + '">' + s + '</g>'; }
function lead(d){ return e5pLine(d, 'e5p-wline', 4.5) + '<path d="' + d + '" class="e5p-lead"/>'; }       /* a pointer that shows on any color */
function tag(x, y, t, c, w){ w = w || 24; return csvRect(x - w / 2, y - 11, w, 22, c || 'e5p-teal', 11) + e5pLab(x, y + 5.5, t, {c:c && c !== 'e5p-teal' ? 'e5p-onblood' : 'csv-tw'}); }
function head(x, y, t, hot){ return csvText(x, y, t, {fs:17, a:'middle', c:hot ? 'csv-tc' : 'csv-th'}); }

/* Cranial nerves: the underside of the brain, front at the top; both nerves of each pair are drawn, numbers alternate left and right */
CSV_DRAW['e5-cranial-nerves'] = function(f){
  var half = S('M2 -128 C34 -134 74 -116 86 -82 C92 -60 78 -46 60 -42 L2 -40 Z', 'e5p-pink') + e5pLine('M36 -118 C30 -104 46 -96 40 -82 C36 -72 48 -66 46 -58 M62 -104 C54 -92 70 -84 64 -72', K, 1.6) +
    S('M2 60 C60 36 104 46 106 78 C104 116 52 134 2 130 Z', 'e5p-pink') +
    S('M32 -56 C60 -70 106 -52 112 -10 C116 26 102 52 74 56 C50 58 42 40 38 12 C36 -10 22 -40 32 -56 Z', 'e5p-pink') + e5pLine('M56 -50 C80 -44 92 -20 90 4 C90 22 84 34 76 42 M96 -26 C102 -8 102 12 98 24', K, 1.6) +
    S('M8 46 C40 32 90 40 94 74 C96 104 50 122 8 112 Z', 'e5p-muscle') + e5pLine('M30 52 C56 48 78 56 84 72 M30 64 C52 62 70 70 78 84 M30 78 C46 78 58 86 64 98 M26 92 C36 94 42 100 46 108', K, 1.4);
  var stem = S('M-27 -18 C-20 -30 -6 -28 0 -14 C6 -28 20 -30 27 -18 L25 4 H-25 Z', 'e5p-bone') + S('M-22 38 H22 C23 62 14 84 12 122 H-12 C-14 84 -23 62 -22 38 Z', 'e5p-bone') +
    S('M-30 2 C-26 -8 26 -8 30 2 C37 14 35 32 27 41 H-27 C-35 32 -37 14 -30 2 Z', 'e5p-bone') + e5pLine('M0 -4 V39 M0 46 V120', K, 1.6);
  var N = 'golds', nerves = T('M12 -100 C13 -92 16 -86 21 -80', N, 3) + E(12, -109, 5.5, 11, 'e5p-gold') + '<ellipse cx="12" cy="-109" rx="5.5" ry="11" class="' + K + '"/>' +
    T('M7 -10 C9 -22 14 -30 22 -36', N, 3.4) + T('M27 -10 C36 -14 40 -24 44 -36', N, 1.8) + T('M32 14 L50 9 L64 4 M50 9 L66 11 M50 9 L63 19', N, 4) + T('M10 42 C9 28 13 14 19 2', N, 2.4) +
    T('M23 42 C36 40 46 34 64 32', N, 3) + T('M26 47 C40 47 50 46 66 44', N, 3) + T('M21 56 C36 56 48 56 66 57', N, 2.6) + T('M20 64 C36 66 48 68 66 71', N, 3.4) + T('M12 110 C15 96 19 80 32 80 C46 80 54 84 66 87', N, 2.6) + T('M8 72 C14 90 26 101 48 104', N, 2.6);
  function two(s){ return s + G('scale(-1 1)', s); }
  var opt = 'M-15 -74 C-10 -64 10 -58 27 -44 M15 -74 C10 -64 -10 -58 -27 -44', s = e5pIn(0, G('translate(180 139)', two(half) + stem)) + e5pIn(1, G('translate(180 139)', two(nerves) + e5pLine(opt, K, 10) + e5pLine(opt, 'e5p-sline e5p-golds', 6)));
  [[-18, -108, -102], [15, -73, -78], [-22, -36, -46], [44, -36, -44], [-66, 4, -8], [19, 2, -14], [-64, 32, 24], [66, 44, 28], [-66, 57, 56], [66, 71, 66], [-66, 87, 88], [48, 104, 104]].forEach(function(q, i){
    var x = i % 2 ? 330 : 30; s += e5pIn(2, lead('M' + (180 + q[0]) + ' ' + (139 + q[1]) + ' L' + (i % 2 ? x - 18 : x + 18) + ' ' + (139 + q[2])) + tag(x, 139 + q[2], f.n[i], 0, 36));
    var cx = i < 6 ? 6 : 176, y = 303 + (i % 6) * 21; s += e5pIn(3, e5pLab(cx + 32, y, f.n[i], {a:'end', c:'csv-th'}) + e5pLab(cx + 40, y, f.names[i], {a:'start', c:'csv-t'}));
  });
  s += e5pLab(330, 28, f.front, {c:'csv-tm'}) + e5pLab(330, 270, f.back, {c:'csv-tm'});
  return {h:416, s:e5pIn(0, csvRect(4, 4, 352, 274, 'e5p-bg', 18)) + s};
};

/* The heart cut open: the client's right side is on the viewer's left. Blue = oxygen-poor, red = oxygen-rich */
CSV_DRAW['e5-heart-blood-flow'] = function(f){
  var s = '', UP = 'M208 180 C208 146 160 112 164 78', AO = UP + ' C168 46 204 34 236 46 C264 56 276 78 276 140';
  function valve(x, y, w, rot){ return G('translate(' + x + ' ' + y + ') rotate(' + rot + ')', S('M' + -w + ' -4 L-1.5 11 L' + (-w + 3) + ' 6 Z M' + w + ' -4 L1.5 11 L' + (w - 3) + ' 6 Z', 'e5p-paper', 1.8)); }
  /* tubes [path, width] and hollow shapes that open into each other: one outline around them all */
  function joined(c, tubes, shapes){ return tubes.map(function(t){ return e5pLine(t[0], K, (t[1] + 4.6) + (t[2] ? ';stroke-linecap:butt' : '')); }).join('') + shapes.map(function(p){ return e5pLine(p, K, 4.6); }).join('') + tubes.map(function(t){ return e5pLine(t[0], 'e5p-sline e5p-' + c + 's', t[1] + (t[2] ? ';stroke-linecap:butt' : '')); }).join('') + shapes.map(function(p){ return e5pShape(p, 'e5p-' + c); }).join(''); }
  /* behind the heart: the veins from the lungs, the right branch of the pulmonary artery, the aorta */
  s += T('M30 132 H110 M30 152 H110', 'reds', 11) + T('M30 98 H214', 'blues', 17) + joined('red', [['M192 46 V20', 8], ['M216 42 V16', 8], ['M240 48 V22', 8], [AO, 27]], []);
  /* the muscle: thickest around the left ventricle */
  s += S('M76 108 C64 116 58 178 69 194 C74 205 90 204 101 207 C122 241 168 264 212 274 C226 283 240 287 250 285 C292 274 316 218 310 168 C306 130 284 114 252 114 H190 L152 122 C138 106 100 100 76 108 Z', 'e5p-muscle');
  /* left side: veins, left atrium, left ventricle, the start of the aorta */
  s += joined('red', [['M332 132 H270', 11], ['M332 152 H270', 11], [UP, 27, 1]], ['M232 132 C234 120 288 120 291 134 C294 148 291 160 286 170 H240 C231 160 230 144 232 132 Z', 'M195 174 C200 170 214 170 222 174 C226 180 234 178 238 168 H286 C288 202 272 234 250 254 C232 238 206 208 195 174 Z']);
  /* right side: both venae cavae, right atrium, right ventricle, and the pulmonary artery crossing in front of the aorta */
  s += joined('blue', [['M92 24 V130', 24], ['M84 274 V180', 24], ['M166 170 C166 128 186 99 232 99', 29, 1], ['M250 98 H332', 17]], ['M230 84.5 C244 84.5 250 89.5 262 89.5 V106.5 C250 106.5 244 113.5 230 113.5 Z', 'M70 130 C74 114 130 110 140 128 C148 146 147 166 140 182 L108 197 C84 198 66 172 70 130 Z', 'M108 196 L140 180 C150 176 151 168 151.5 160 H180.5 C184 180 188 200 198 220 C206 240 212 252 216 264 C176 258 128 236 108 196 Z']);
  s += valve(125, 188, 21, -25) + valve(166, 152, 15, 180) + valve(262, 171, 25, 0) + valve(208, 170, 14, 180);
  s = e5pIn(0, s) + e5pIn(1, e5pLine('M92 50 V66 M86 60 L92 67 L98 60 M84 254 V238 M78 244 L84 237 L90 244 M304 98 H322 M316 92 L323 98 L316 104 M56 98 H40 M46 92 L39 98 L46 104 M272 68 L275 80 M268 75 L275 82 L280 73', 'e5p-flow'));
  [[92, 34], [106, 150], [147, 202], [172, 232], [168, 126], [262, 98], [324, 142], [262, 146], [262, 200], [247, 228], [208, 150], [216, 44]].forEach(function(q, i){
    s += e5pIn(2, e5pDot(q[0], q[1], 11, 'e5p-paper') + '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="11" class="' + K + '" style="stroke-width:1.8"/>' + e5pLab(q[0], q[1] + 5.5, f.n[i], {c:'e5p-onpus'}));
    var cx = i < 6 ? 8 : 184, y = 322 + (i % 6) * 21; s += e5pIn(3, csvRect(cx, y - 15, 26, 19, i < 6 ? 'e5p-blue' : 'e5p-red', 9) + e5pLab(cx + 13, y, f.n[i], {c:'e5p-onblood'}) + e5pLab(cx + 33, y, f.names[i], {a:'start', c:'csv-t'}));
  });
  s += e5pDot(22, 22, 7, 'e5p-blue') + e5pLab(14, 46, f.poor, {a:'start'}) + e5pDot(338, 22, 7, 'e5p-red') + e5pLab(346, 46, f.rich, {a:'end'});
  return {h:436, s:e5pIn(0, csvRect(4, 4, 352, 292, 'e5p-bg', 18)) + s};
};

/* Fetal presentation: the same baby three ways, then the station scale beside the pelvis */
CSV_DRAW['e5-fetal-position'] = function(f){
  function baby(c){   /* curled up, head down, facing left; about 80 tall */
    return e5pShape('M2 12 C26 10 34 -16 20 -34 C10 -46 -10 -44 -14 -30 C-16 -20 -8 -12 -9 0 C-9 6 -6 10 2 12 Z', c) + e5pLine('M-2 -30 L-20 -14 L-13 -38', 'e5p-wline', 13) + e5pLine('M-2 -30 L-20 -14 L-13 -38', 'e5p-sline ' + c + 's', 9) +
      e5pDot(-5, 24, 18.5, 'e5p-white') + e5pDot(-5, 24, 16.5, c) + e5pLine('M8 0 L-13 -2 L-19 9', 'e5p-wline', 10) + e5pLine('M8 0 L-13 -2 L-19 9', 'e5p-sline ' + c + 's', 6.5) + e5pLine('M-17 22 Q-14 25 -11 22 M-15 33 L-11 32', 'e5p-wline', 2);
  }
  var out = e5pThree(f.cols, 128, [0, 1, 1], function(x, i, d){
    var U = 'M-9 58 V48 C-30 40 -47 18 -47 -8 C-47 -38 -28 -54 0 -54 C28 -54 47 -38 47 -8 C47 18 30 40 9 48 V58';
    return e5pIn(d, G('translate(' + (x + 56) + ' 94)', e5pShape(U + ' Z', 'e5p-white') + e5pLine(U, i ? 'e5p-hline' : 'e5p-line', 4))) + e5pIn(d + 1, G('translate(' + (x + [56, 56, 57][i]) + ' ' + [91, 91, 92][i] + ')' + ['', ' rotate(180)', ' rotate(84) scale(.84)'][i], baby(i ? 'e5p-amber' : 'e5p-teal')));
  });
  var y = out.h + 4, z = y + 101, s = e5pIn(4, csvRect(4, y, 352, 190, 'e5p-bg', 18));
  /* the pelvis from the front: two hip bones, with the spines pointing in at 0 */
  var hip = 'M-34 -76 C-60 -86 -92 -76 -90 -46 C-88 -24 -70 -20 -66 0 C-64 26 -74 44 -62 62 C-54 72 -40 66 -42 52 C-44 34 -52 20 -48 8 L-34 0 L-50 -8 C-54 -30 -36 -50 -34 -76 Z';
  s += e5pIn(4, G('translate(112 ' + z + ')', S(hip, 'e5p-bone') + G('scale(-1 1)', S(hip, 'e5p-bone')) + S('M0 0 C-26 0 -31 -22 -29 -40 C-27 -60 -12 -68 0 -68 C12 -68 27 -60 29 -40 C31 -22 26 0 0 0 Z', 'e5p-skin') + e5pLine('M0 -8 V-20 L-9 -30 M0 -20 L9 -30', K, 1.6)));
  s += e5pIn(5, '<path d="M66 ' + z + ' H203" class="e5p-ring"/>');
  s += e5pIn(5, e5pLine('M230 ' + (z - 80) + ' V' + (z + 80), 'e5p-line', 3));
  f.nums.forEach(function(n, i){ var ty = z + (i - 5) * 16; s += e5pIn(5, e5pLine('M224 ' + ty + ' H236', 'e5p-line', i === 5 ? 5 : 2) + e5pLab(220 - 1, ty + 5, n, {a:'end', c:i === 5 ? 'csv-th' : 'csv-t'})); });
  s += e5pIn(6, e5pLab(246, z - 74, f.st, {a:'start', fs:17, c:'csv-th'}) + e5pLab(246, z - 48, f.hi, {a:'start', c:'csv-t'}) + e5pLab(246, z + 1, f.mid, {a:'start'}) + e5pLab(246, z + 56, f.lo, {a:'start', c:'csv-t'}));
  return {h:y + 194, s:out.s + s};
};

/* Breastfeeding: side view, cut away at the mouth to show where the nipple sits. More of the dark area shows above the top lip than below */
CSV_DRAW['e5-breastfeeding'] = function(f){
  return e5pFoot(e5pTwo(f, 196, [0, 1], function(x, i, d){
    var p = i ? f.b : f.a, t = {c:i ? 'csv-tc' : 'csv-th'}, s = '', o = i ? 6 : 0, end = 171 - o;   /* o: the breast is farther away in the shallow latch */
    function lip(lx, ly, r, w){ return '<ellipse cx="' + lx + '" cy="' + ly + '" rx="' + w + '" ry="5" transform="rotate(' + r + ' ' + lx + ' ' + ly + ')" class="e5p-lip"/><ellipse cx="' + lx + '" cy="' + ly + '" rx="' + w + '" ry="5" transform="rotate(' + r + ' ' + lx + ' ' + ly + ')" class="' + K + '" style="stroke-width:2"/>'; }
    var FRONT = 'M' + end + ' 50 C146 56 116 74 103 94 C96 104 92 112 92 122 C92 134 97 144 106 154 C122 170 148 182 ' + end + ' 186';
    var breast = G('translate(' + o + ' 0)', e5pShape(FRONT + ' Z', 'e5p-skin2') + e5pShape('M112 82 C99 96 92 110 92 122 C92 132 95 139 100 147 C116 132 122 102 112 82 Z', 'e5p-brown') + e5pLine(FRONT, K) + S('M95 113 L' + (i ? 82 : 70) + ' 115 Q' + (i ? 77 : 63) + ' 122 ' + (i ? 82 : 70) + ' 129 L95 132 Z', 'e5p-brown', 2) + e5pShape('M93 114.5 H100 V130.5 H93 Z', 'e5p-brown'));
    var body = S('M8 206 V184 C14 164 40 162 52 174 C62 184 65 200 65 215 H24 C12 215 8 210 8 202 Z', 'e5p-csf');
    var hd = i ? 'M20 172 C0 158 -2 112 12 88 C26 64 58 62 70 82 C74 90 73 96 78 101 C84 104 84 109 79 110 C81 114 81 128 78 131 C83 140 78 154 62 160 C48 168 34 178 20 172 Z'
      : 'M20 172 C0 158 -2 112 12 86 C26 60 58 58 72 78 C76 84 77 88 83 92 C88 96 87 100 83 101 L92 104 C74 104 56 110 54 122 C56 138 74 148 98 148 C110 150 112 164 100 169 C86 173 68 164 56 168 C44 174 32 178 20 172 Z';
    var head = S(hd, 'e5p-skin') + e5pLine(i ? 'M46 100 Q52 105 58 100' : 'M48 92 Q54 97 60 92', K, 2.6) + e5pLine('M20 118 C12 114 10 130 20 132', K, 2.2) + e5pLine('M14 78 C22 66 36 60 48 63', 'e5p-sline e5p-browns', 6) + E(i ? 48 : 38, i ? 134 : 138, 9, 6, 'e5p-muscle');
    s += e5pIn(d, G('translate(' + x + ' 6)', body + head + (i ? '' : S('M104 102 C76 100 54 108 54 122 C54 138 78 148 104 150 Z', 'e5p-red', 2)) + breast + (i ? lip(83, 112, 20, 7) + lip(83, 131, -20, 7) : lip(96, 101, -38, 9) + lip(99, 151, 38, 9))));
    s += e5pIn(d + 1, lead(i ? 'M' + (x + 92) + ' 128 L' + (x + 88) + ' 60' : 'M' + (x + 98) + ' 103 L' + (x + 84) + ' 60') + e5pLab(x + (i ? 86 : 72), 54, p.labs[0], t) + lead(i ? 'M' + (x + 78) + ' 156 L' + (x + 104) + ' 204' : 'M' + (x + 96) + ' 166 L' + (x + 108) + ' 204') + e5pLab(x + 119, 219, p.labs[1], t));
    return s;
  }), f.foot);
};

/* Skin cancer: one mole for each letter, on a patch of skin */
CSV_DRAW['e5-skin-cancer'] = function(f){
  var s = '';
  f.rows.forEach(function(r, i){
    var y = 4 + i * 84, cy = y + 39, m;
    if (!i) m = S('M-22 -8 C-24 -24 0 -26 0 -26 C18 -28 34 -16 30 2 C28 20 14 26 0 20 C-8 18 -8 12 -14 10 C-20 6 -21 2 -22 -8 Z', 'e5p-brown', 1.4) + '<path d="M0 -34 V34" class="e5p-kline" style="stroke-dasharray:4 5"/>';
    if (i === 1) m = S('M-26 -2 C-30 -12 -20 -14 -16 -20 C-10 -27 -4 -16 2 -22 C10 -28 14 -20 16 -14 C20 -10 30 -14 30 -4 C30 2 20 0 22 8 C26 16 16 22 10 17 C6 14 4 26 -4 24 C-12 22 -8 14 -16 16 C-26 18 -20 6 -26 -2 Z', 'e5p-brown', 1.4);
    if (i === 2) m = S('M-28 0 C-28 -16 -14 -25 2 -24 C18 -24 28 -14 28 0 C28 14 16 24 0 24 C-16 24 -28 14 -28 0 Z', 'e5p-skin2', 1.4) + e5pShape('M-26 2 C-26 -14 -10 -22 0 -21 C4 -12 -8 -6 -6 4 C-6 14 -14 18 -18 14 C-24 10 -26 6 -26 2 Z', 'e5p-dark') + e5pShape('M4 -4 C12 -14 24 -10 25 0 C25 10 14 12 8 8 C2 6 0 2 4 -4 Z', 'e5p-brown') + e5pShape('M-4 12 C4 8 12 14 10 19 C4 24 -8 22 -4 12 Z', 'e5p-red');
    if (i === 3) m = G('translate(-24 8)', S('M-25 0 C-26 -14 -12 -22 2 -21 C16 -20 25 -10 24 2 C22 14 12 21 -2 20 C-16 20 -24 12 -25 0 Z', 'e5p-brown', 1.4)) + e5pLine('M-49 -26 V-16 M0 -26 V-16 M-49 -21 H0', K, 2) + G('translate(29 14)', S('M-11 -8 H11 V-44 H-11 Z', 'e5p-gold', 1.6) + S('M-13 -22 H13 V-8 H-13 Z', 'e5p-csf', 1.6) + S('M-11 -8 H11 V10 Q0 16 -11 10 Z', 'e5p-muscle', 1.6));
    if (i === 4) m = S('M-46 2 a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0 Z', 'e5p-brown', 1.4) + e5pLine('M-22 2 H-4 M-10 -4 L-3 2 L-10 8', K, 3) + S('M4 0 C4 -16 18 -24 30 -20 C44 -20 48 -8 46 4 C46 18 34 24 24 20 C12 22 4 14 4 0 Z', 'e5p-dark', 1.4) + e5pShape('M14 -4 C18 -14 32 -12 30 -2 C30 6 16 8 14 -4 Z', 'e5p-brown');
    s += e5pIn(i, csvRect(4, y, 352, 78, 'e5p-hotbg', 16) + csvRect(12, y + 7, 116, 64, 'e5p-skin', 12)) + e5pIn(i + 1, '<svg class="e5p-clip" x="12" y="' + (y + 7) + '" width="116" height="64" viewBox="-58 -32 116 64">' + m + '</svg>');
    var l = r.cap.split('\n'), ty = l.length > 1 ? y + 26 : y + 35;
    s += e5pIn(i + 1, csvText(153, y + 50, r.l, {fs:34, a:'middle', c:'csv-tc'}) + csvText(178, ty, r.t, {fs:16.5, c:'csv-tb'}) + csvText(178, ty + 19, l, {fs:15, c:'csv-t', lh:18}));
  });
  return {h:422, s:s};
};

/* Skin parasites: three close-ups */
CSV_DRAW['e5-skin-parasites'] = function(f){
  var s = '', H = 134;
  function row(i, p, art){ var y = 4 + i * (H + 8), c = p.cap.split('\n'); s += e5pIn(i * 2, csvRect(4, y, 352, H, 'e5p-hotbg', 18)) + '<clipPath class="e5p-clip" id="e5sp' + i + '"><rect x="4" y="' + y + '" width="352" height="' + H + '" rx="18" class="e5p-bg"/></clipPath><g clip-path="url(#e5sp' + i + ')">' + G('translate(0 ' + y + ')', art) + '</g>' + csvText(350 - 8, y + 24, p.t, {fs:17, a:'end', c:'csv-tc'}) + csvText(342, y + 44, c, {fs:15, a:'end', c:'csv-t', lh:18}); }
  function skin(d1, y0){ return e5pShape('M4 ' + y0 + ' ' + d1 + ' V' + H + ' H4 Z', 'e5p-skin') + e5pLine('M4 ' + y0 + ' ' + d1, K); }
  /* tick: head down in the skin, eight legs */
  var legs = [[-16, 2, -44, -14, -52, 2], [-18, 10, -46, 4, -52, 20], [-14, 18, -36, 18, -40, 30], [-9, 24, -24, 28, -26, 36]].map(function(q){ return 'M' + q[0] + ' ' + q[1] + ' L' + q[2] + ' ' + q[3] + ' L' + q[4] + ' ' + q[5]; }).join(' ');
  row(0, f.a, skin('C60 88 100 92 130 92 C200 92 280 86 356 92', 90) + G('translate(112 54)', e5pLine(legs, 'e5p-line', 4) + G('scale(-1 1)', e5pLine(legs, 'e5p-line', 4)) + S('M-4 32 H4 V56 L0 60 L-4 56 Z', 'e5p-dark', 1.6) + S('M-9 24 H9 L6 36 H-6 Z', 'e5p-dark', 1.6) + S('M0 -44 C22 -44 30 -20 26 2 C22 20 10 28 0 28 C-10 28 -22 20 -26 2 C-30 -20 -22 -44 0 -44 Z', 'e5p-brown') + S('M-14 6 C-10 0 10 0 14 6 C12 18 6 26 0 26 C-6 26 -12 18 -14 6 Z', 'e5p-dark', 1.6)) +
    e5pIn(1, lead('M116 109 H196') + e5pLab(202, 114, f.a.l1, {a:'start', c:'e5p-onpus'})));
  /* scabies: a tunnel in the top layer of skin; the mite at its end, eggs behind */
  var tun = 'M46 54 C66 84 90 88 118 86 C150 84 180 86 214 84';
  row(1, f.b, G('translate(0 9)', e5pShape('M4 64 H356 V125 H4 Z', 'e5p-skin2') + e5pShape('M4 64 C60 62 120 66 180 64 C240 62 300 66 356 64 V104 C300 100 240 107 180 103 C120 100 60 107 4 103 Z', 'e5p-skin') + e5pLine('M4 64 C20 63 34 63 44 64 M62 64 C120 66 150 65 180 64 C240 62 300 66 356 64 M4 103 C60 107 120 100 180 103 C240 107 300 100 356 104', K, 2) + e5pLine(tun, K, '21;stroke-linecap:butt') + e5pLine('M200 84 H214', K, 21) + e5pLine(tun, 'e5p-sline e5p-bones', '17;stroke-linecap:butt') + e5pLine('M200 84 H214', 'e5p-sline e5p-bones', 17) +
    csvRect(34, 40, 40, 23, 'e5p-hotbg', 0) +
    [96, 118, 140, 162].map(function(x){ return E(x, 86, 6, 4.5, 'e5p-paper') + '<ellipse cx="' + x + '" cy="86" rx="6" ry="4.5" class="' + K + '" style="stroke-width:1.5"/>'; }).join('') + G('translate(206 84)', e5pLine('M-6 -7 L-9 -13 M4 -8 L6 -14 M-6 7 L-9 13 M4 8 L6 14 M10 -5 L16 -9 M10 5 L16 9 M12 -2 L18 -3 M12 2 L18 3', K, 1.8) + S('M-13 0 C-13 -10 11 -11 13 0 C11 11 -13 10 -13 0 Z', 'e5p-brown', 1.6))) +
    e5pIn(3, lead('M72 88 L62 44') + e5pLab(56, 36, f.b.l1) + lead('M118 94 L130 44') + e5pLab(134, 36, f.b.l2) + lead('M206 92 L200 44') + e5pLab(198, 36, f.b.l3)));
  /* lice: eggs glued to the side of the hairs, close to the scalp */
  var hairs = ['M40 104 C44 70 36 36 46 3', 'M84 100 C92 66 86 36 98 3', 'M132 100 C138 70 134 36 148 3'];
  row(2, f.c, skin('C60 96 120 98 180 100 C240 102 300 100 356 104', 104) + e5pLine(hairs.join(' '), 'e5p-line', 5.5) + e5pLine(hairs.join(' '), 'e5p-sline e5p-browns', 2.6) +
    [[47, 76, 14], [94, 72, 18], [82, 82, -10], [141, 78, 16]].map(function(q){ return G('translate(' + q[0] + ' ' + q[1] + ') rotate(' + q[2] + ')', S('M0 -10 C6 -8 6 8 0 11 C-6 8 -6 -8 0 -10 Z', 'e5p-paper', 1.8)); }).join('') +
    G('translate(140 34) rotate(8)', e5pLine('M-5 -8 L-14 -12 L-17 -6 M-6 -3 L-16 -2 L-17 5 M5 -8 L14 -12 L17 -6 M6 -3 L16 -2 L17 5 M-5 2 L-14 7 L-13 13 M5 2 L14 7 L13 13 M-3 -17 L-7 -22 M3 -17 L7 -22', 'e5p-line', 2.2) + S('M0 -19 C5 -19 5 -12 5 -11 C9 -8 9 0 8 6 C8 16 4 21 0 21 C-4 21 -8 16 -8 6 C-9 0 -9 -8 -5 -11 C-5 -12 -5 -19 0 -19 Z', 'e5p-skin2', 1.8)) +
    e5pIn(5, lead('M147 78 L216 80') + e5pLab(222, 77, f.c.l1, {a:'start'}) + lead('M150 32 L175 23') + e5pLab(180, 27, f.c.l2, {a:'start'}) + e5pLab(180, 125, f.c.l3, {c:'e5p-onpus'})));
  return {h:4 + 3 * H + 16 + 4, s:s};
};

/* Cleft lip (a baby's face) and cleft palate (looking up at the roof of the mouth, the front at the top) */
CSV_DRAW['e5-cleft-lip-palate'] = function(f){
  var s = head(90, 18, f.a) + head(270, 18, f.b, 1);
  [0, 1].forEach(function(i){
    var x = i ? 184 : 4, d = i * 3, cx = x + 86, bg = i ? 'e5p-hotbg' : 'e5p-bg', t = {c:i ? 'csv-tc' : 'csv-th'};
    s += e5pIn(d, csvRect(x, 28, 172, 166, bg, 18) + csvRect(x, 202, 172, 162, bg, 18));
    var lipUp = i ? S('M-27 24 C-20 15 -10 11 -4 12 C0 12 3 13 4 15 C5 19 4 23 3 26 C-6 25 -18 25 -27 24 Z', 'e5p-lip', 1.8) + S('M27 24 C24 18 20 14 17 14 C14 17 14 22 15 26 C20 25 24 25 27 24 Z', 'e5p-lip', 1.8) : S('M-27 24 C-20 15 -10 11 -5 12 C-2 12 -1 14 0 14 C1 14 2 12 5 12 C10 11 20 15 27 24 C14 27 -14 27 -27 24 Z', 'e5p-lip', 1.8);
    s += e5pIn(d + 1, G('translate(' + cx + ' 100)', S('M-62 -8 C-72 -10 -74 10 -62 12 Z M62 -8 C72 -10 74 10 62 12 Z', 'e5p-skin') + S('M0 -66 C40 -66 62 -38 63 -4 C64 34 38 62 0 62 C-38 62 -64 34 -63 -4 C-62 -38 -40 -66 0 -66 Z', 'e5p-skin') + e5pLine('M-10 -60 C-6 -70 8 -72 10 -60 C12 -52 2 -50 0 -56', 'e5p-sline e5p-browns', 4) +
      E(-42, 14, 10, 7, 'e5p-muscle') + E(42, 14, 10, 7, 'e5p-muscle') + e5pLine('M-38 -14 Q-28 -4 -18 -14 M18 -14 Q28 -4 38 -14', K, 3) +
      (i ? S('M3 26 C5 20 5 15 4 11 C4 4 7 0 10 -2 C14 2 17 8 17 14 C14 18 14 22 15 26 Z', 'e5p-brown', 1.8) + e5pLine('M-7 -2 C-13 -2 -13 6 -6 5 C-4 7 0 7 2 5 M15 -1 C21 0 20 7 16 7', K, 2.2) : e5pLine('M-7 -2 C-13 -2 -13 6 -6 5 C-3 8 3 8 6 5 C13 6 13 -2 7 -2', K, 2.2)) + lipUp + S('M-27 24 C-14 28 14 28 27 24 C20 36 10 40 0 40 C-10 40 -20 36 -27 24 Z', 'e5p-lip', 1.8)));
    s += e5pIn(d + 2, e5pLab(cx, 184, f.lip[i], t));
    s += e5pIn(d + 1, G('translate(' + cx + ' 272) scale(.95)', S('M0 -66 C40 -66 56 -30 58 22 C58 48 50 62 0 62 C-50 62 -58 48 -58 22 C-56 -30 -40 -66 0 -66 Z', 'e5p-muscle') +
      S(i ? 'M0 -56 C34 -56 48 -26 48 28 C38 36 26 38 20 40 C20 50 12 50 11 42 H-11 C-12 50 -20 50 -20 40 C-26 38 -38 36 -48 28 C-48 -26 -34 -56 0 -56 Z' : 'M0 -56 C34 -56 48 -26 48 28 C34 36 14 36 7 40 C7 53 -7 53 -7 40 C-14 36 -34 36 -48 28 C-48 -26 -34 -56 0 -56 Z', 'e5p-pink') + e5pLine('M-22 -26 C-16 -30 -12 -30 -9 -28 M22 -26 C16 -30 12 -30 9 -28 M-26 -12 C-20 -17 -16 -17 -12 -15 M26 -12 C20 -17 16 -17 12 -15', K, 1.5) +
      (i ? S('M0 -34 C8 -26 11 -4 12 14 C12 26 12 34 11 42 H-11 C-12 34 -12 26 -12 14 C-11 -4 -8 -26 0 -34 Z', 'e5p-brown', 2) : e5pLine('M0 -40 V34', K, 1.5))));
    s += e5pIn(d + 2, e5pLab(cx, 354, f.pal[i], t));
  });
  return e5pFoot({h:366, s:s}, f.foot);
};

/* Spina bifida: a slice across the lower back, the back (skin side) at the top */
CSV_DRAW['e5-spina-bifida'] = function(f){
  var s = '';
  [f.a, f.b].forEach(function(p, i){
    var y = i ? 206 : 0, H = i ? 196 : 164, by = y + (i ? 156 : 120), d = i * 4, cx = 180, w = '';
    s += head(180, y + 18, p.t, i) + e5pIn(d, csvRect(4, y + 28, 352, H, i ? 'e5p-hotbg' : 'e5p-bg', 18)) + '<clipPath class="e5p-clip" id="e5sb' + i + '"><rect x="4" y="' + (y + 28) + '" width="352" height="' + H + '" rx="18" class="e5p-bg"/></clipPath>';
    if (!i) w = e5pShape('M-176 -62 C-120 -70 -60 -74 0 -74 C60 -74 120 -70 176 -62 V72 H-176 Z', 'e5p-skin') + e5pLine('M-176 -62 C-120 -70 -60 -74 0 -74 C60 -74 120 -70 176 -62', K) + e5pShape('M-176 -50 C-120 -58 -60 -62 0 -62 C60 -62 120 -58 176 -50 V72 H-176 Z', 'e5p-muscle');
    else w = e5pShape('M-176 -40 C-130 -50 -60 -54 0 -54 C60 -54 130 -50 176 -40 V68 H-176 Z', 'e5p-skin') + e5pLine('M-176 -40 C-130 -50 -60 -54 0 -54 C60 -54 130 -50 176 -40', K) + e5pShape('M-176 -28 C-130 -38 -60 -42 0 -42 C60 -42 130 -38 176 -28 V68 H-176 Z', 'e5p-muscle');
    var body = S('M-36 18 C-40 2 40 2 36 18 C44 40 34 62 0 62 C-34 62 -44 40 -36 18 Z', 'e5p-bone');
    if (!i) w += S('M-30 16 C-34 -4 -30 -20 -12 -30 L-6 -52 H6 L12 -30 C30 -20 34 -4 30 16 L64 4 L68 14 L34 26 H-34 L-68 14 L-64 4 Z', 'e5p-bone') + body + S('M-20 -4 C-20 -16 -10 -22 0 -22 C10 -22 20 -16 20 -4 C20 6 12 10 0 10 C-12 10 -20 6 -20 -4 Z', 'e5p-csf') + S('M-11 -5 C-11 -12 -4 -14 0 -12 C4 -14 11 -12 11 -5 C11 2 4 4 0 3 C-4 4 -11 2 -11 -5 Z', 'e5p-gold', 1.8);
    else w += S('M-28 18 C-32 4 -34 -8 -46 -22 L-56 -16 C-50 -4 -48 4 -48 8 L-76 4 L-78 14 L-34 28 Z', 'e5p-bone') + S('M28 18 C32 4 34 -8 46 -22 L56 -16 C50 -4 48 4 48 8 L76 4 L78 14 L34 28 Z', 'e5p-bone') + body +
      S('M-22 8 C-24 -10 -30 -22 -40 -36 C-62 -58 -60 -110 0 -112 C60 -110 62 -58 40 -36 C30 -22 24 -10 22 8 C10 14 -10 14 -22 8 Z', 'e5p-csf') + e5pLine('M-10 -66 C-16 -46 -14 -20 -14 2 M10 -66 C16 -46 14 -20 14 2 M-4 -62 C-6 -40 -5 -20 -5 6 M4 -62 C6 -40 5 -20 5 6', K, 4) + e5pLine('M-10 -66 C-16 -46 -14 -20 -14 2 M10 -66 C16 -46 14 -20 14 2 M-4 -62 C-6 -40 -5 -20 -5 6 M4 -62 C6 -40 5 -20 5 6', 'e5p-sline e5p-golds', 2) + S('M-17 -74 C-17 -84 -6 -86 0 -84 C6 -86 17 -84 17 -74 C17 -64 6 -62 0 -63 C-6 -62 -17 -64 -17 -74 Z', 'e5p-gold', 1.8);
    s += '<g clip-path="url(#e5sb' + i + ')">' + e5pIn(d, G('translate(' + cx + ' ' + by + ')', w)) + '</g>';
    s += e5pIn(d + 2, i ? lead('M134 ' + (y + 74) + ' H110') + e5pLab(104, y + 71, p.sac, {a:'end', c:'csv-tc'}) + lead('M194 ' + (y + 82) + ' H246') + e5pLab(252, y + 79, p.cord, {a:'start'}) + lead('M130 ' + (y + 146) + ' L90 ' + (y + 160)) + e5pLab(84, y + 158, p.arch, {a:'end', c:'e5p-onpus'}) + lead('M206 ' + (y + 196) + ' H262') + e5pLab(268, y + 191, p.body, {a:'start', c:'e5p-onpus'})
      : lead('M189 ' + (y + 89) + ' L262 ' + (y + 84)) + e5pLab(268, y + 84, p.arch, {a:'start', c:'e5p-onpus'}) + lead('M172 ' + (y + 115) + ' L92 ' + (y + 100)) + e5pLab(86, y + 98, p.cord, {a:'end', c:'e5p-onpus'}) + lead('M206 ' + (y + 164) + ' H262') + e5pLab(268, y + 159, p.body, {a:'start', c:'e5p-onpus'}) + lead('M66 ' + (y + 42) + ' L82 ' + (y + 53)) + e5pLab(42, y + 46, p.skin));
  });
  return {h:436, s:s};
};

/* Kawasaki disease: six signs */
CSV_DRAW['e5-kawasaki'] = function(f){
  var s = '', art = [
    e5pPart('thermo', -26, 2, 1.15, {c:'e5p-red'}) + G('translate(20 2)', csvRect(-24, -26, 50, 54, 'e5p-white', 5) + csvRect(-24, -26, 50, 14, 'e5p-deep', 4) + '<rect x="-24" y="-26" width="50" height="54" rx="5" class="e5p-line" style="stroke-width:2.4"/>' + [[-14, 0], [1, 0], [16, 0], [-14, 16], [1, 16]].map(function(q){ return e5pLine('M' + (q[0] - 4) + ' ' + (q[1] - 4) + ' l8 8 m0 -8 l-8 8', 'e5p-sline e5p-reds', 2.6); }).join('')),
    [-25, 25].map(function(x){ return G('translate(' + x + ' 0)', S('M-21 0 C-12 -16 12 -16 21 0 C12 15 -12 15 -21 0 Z', 'e5p-muscle') + e5pLine('M-17 0 L-10 -3 M-16 2 L-10 4 M17 0 L10 -3 M16 2 L10 4 M-13 -5 L-8 -6 M13 -5 L8 -6 M-12 6 L-8 7 M12 6 L8 7', 'e5p-sline e5p-reds', 1.8) + e5pDot(0, 0, 9, 'e5p-brown') + e5pDot(0, 0, 4.4, 'e5p-dark') + e5pDot(3, -3, 1.8, 'e5p-paper')); }).join(''),
    S('M-38 -8 C-28 -26 -12 -32 0 -26 C12 -32 28 -26 38 -8 C30 14 18 24 0 24 C-18 24 -30 14 -38 -8 Z', 'e5p-red') + S('M-28 -8 C-18 -16 18 -16 28 -8 C22 8 12 14 0 14 C-12 14 -22 8 -28 -8 Z', 'e5p-dark', 1.6) + S('M-18 -2 C-18 -10 18 -10 18 -2 V20 C18 40 -18 40 -18 20 Z', 'e5p-muscle') + [[-10, 2], [0, 0], [10, 2], [-12, 11], [-4, 9], [5, 10], [13, 12], [-9, 20], [0, 18], [9, 21], [-5, 28], [5, 29]].map(function(q){ return e5pDot(q[0], q[1], 2.4, 'e5p-red'); }).join('') + e5pLine('M-24 -20 L-21 -14 M-9 -28 L-8 -20 M14 -27 L12 -19 M27 -17 L23 -13', K, 2),
    S('M-12 -34 V-27 C-20 -23 -34 -22 -38 -12 L-42 10 L-30 12 L-25 -2 C-24 10 -26 24 -26 36 H26 C26 24 24 10 25 -2 L30 12 L42 10 L38 -12 C34 -22 20 -23 12 -27 V-34 Z', 'e5p-skin') + [[-12, -14, 4], [2, -18, 3], [14, -12, 4.5], [-4, -4, 5], [10, 2, 3.5], [-15, 6, 4], [0, 12, 4], [16, 16, 4.5], [-10, 22, 5], [6, 26, 3.6], [-33, 0, 3], [33, -2, 3]].map(function(q){ return e5pDot(q[0], q[1], q[2], 'e5p-red'); }).join(''),
    G('translate(-20 0) scale(.88)', hand()) + G('translate(28 3)', foot()),
    S('M-22 36 V18 H22 V36 C10 40 -10 40 -22 36 Z', 'e5p-skin') + S('M-20 20 C-34 14 -34 -12 -26 -24 C-14 -38 14 -38 26 -24 C34 -12 34 14 20 20 C8 26 -8 26 -20 20 Z', 'e5p-skin') + S('M-30 -4 C-34 -44 34 -44 30 -4 C22 -8 20 -18 16 -20 C4 -14 -12 -14 -18 -20 C-20 -14 -24 -6 -30 -4 Z', 'e5p-brown') + e5pLine('M-5 9 Q0 12 5 9', K, 2.4) + e5pLine('M-15 -4 Q-11 0 -7 -4 M7 -4 Q11 0 15 -4', K, 2.4) + S('M18 21 C26 15 34 21 32 28 C30 35 22 35 18 32 Z', 'e5p-muscle', 2.4) + e5pLine('M-22 36 C-30 38 -38 39 -42 43 M22 36 C30 38 38 39 42 43', 'e5p-line', 2.4)
  ];
  function hand(){ var g = 'M-13 4 V-18 M-4 2 V-28 M5 2 V-26 M14 6 V-18 M-14 14 L-25 0', c = 'e5p-sline e5p-muscles'; return e5pLine(g, K, 13.5) + S('M-19 0 C-10 -6 12 -6 19 0 V16 C18 26 12 30 11 36 H-10 C-12 28 -19 24 -19 14 Z', 'e5p-muscle') + e5pLine(g, c, 9.5) + e5pShape('M-16 0 H16 V14 C12 24 -12 24 -16 14 Z', 'e5p-muscle') + E(0, 12, 11, 9, 'e5p-red') + [[-13, -17], [-4, -27], [5, -25], [14, -17]].map(function(q){ return e5pDot(q[0], q[1], 3.2, 'e5p-red'); }).join(''); }
  function foot(){ return S('M-8 34 C-15 24 -8 14 -13 0 C-18 -14 -8 -22 4 -22 C16 -20 19 -8 16 6 C13 18 12 26 8 34 C4 39 -4 39 -8 34 Z', 'e5p-muscle') + [[-10, -26, 6], [1, -29, 4.2], [9, -26, 3.7], [15, -21, 3.3], [19, -14, 3]].map(function(q){ return e5pDot(q[0], q[1], q[2], 'e5p-muscle') + '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + q[2] + '" class="' + K + '" style="stroke-width:2"/>'; }).join('') + E(2, -8, 10, 7, 'e5p-red') + E(0, 28, 5.5, 5, 'e5p-red'); }
  f.cells.forEach(function(t, i){
    var x = 4 + (i % 3) * 120, y = i < 3 ? 4 : 164;
    s += e5pIn(i, csvRect(x, y, 112, 92, 'e5p-hotbg', 16)) + e5pIn(i + 1, G('translate(' + (x + 56) + ' ' + (y + 46) + ')', art[i])) + csvText(x + 56, y + 110, t.split('\n'), {fs:15, a:'middle', c:'csv-tb', lh:18});
  });
  return e5pFoot({h:296, s:s}, f.foot, 1);
};

/* Gait belt: the client stands up from the bed, facing the nurse. The nurse is nearer to us (in front and to the side) */
CSV_DRAW['e5-safe-handling'] = function(f){
  var s = '', sk = 'skins', sk2 = 'skin2s';
  function limb(d, c, w){ return T(d, c, w); }
  s += e5pLine('M14 292 H346', 'e5p-mline', 3);
  /* the bed */
  s += csvRect(334, 244, 8, 38, 'e5p-deep', 1) + e5pDot(338, 284, 7, 'e5p-deep') + S('M262 220 H346 Q350 220 350 226 V238 H262 Q256 238 256 229 Q256 220 262 220 Z', 'e5p-paper') + csvRect(258, 238, 92, 9, 'e5p-deep', 2);
  /* the nurse's far arm, reaching around to the other side of the belt */
  s = e5pIn(0, s) + e5pIn(2, limb('M146 112 L174 146 L214 142', sk, 11));
  /* the client */
  var c = limb('M236 184 L212 226 L226 270', 'csfs', 24) + S('M216 268 H238 V286 H204 C196 286 198 276 206 275 Z', 'e5p-gold') + e5pLine('M202 282 H234', 'e5p-kline', 1.6) + [206, 214, 222, 230].map(function(x){ return e5pDot(x, 288, 2, 'e5p-dark'); }).join('') +
    limb('M212 90 L214 104', sk2, 15) + S('M198 106 C206 96 226 96 234 106 C246 128 254 158 254 184 C250 196 226 198 218 188 C212 162 202 134 198 106 Z', 'e5p-csf') + e5pDot(208, 74, 20.5, 'e5p-skin2') + '<circle cx="208" cy="74" r="20.5" class="' + K + '"/>' + S('M194 58 C204 46 232 50 230 76 C230 84 226 90 222 90 C222 78 216 74 214 64 C206 66 198 64 194 58 Z', 'e5p-muted', 2) + e5pLine('M195 74 L198 74 M193 84 Q197 87 201 85', K, 2.2);
  s += e5pIn(1, c + S('M205 144 L246 136 L250 150 L209 159 Z', 'e5p-gold') + limb('M224 112 L256 160 L268 212', sk2, 11) + limb('M224 112 L239 134', 'csfs', 15));
  /* the nurse */
  var n = limb('M96 192 L98 238 L60 280', 'teals', 22) + limb('M96 192 L140 232 L122 280', 'teals', 24) + S('M48 280 H72 V292 H42 C40 284 44 281 48 280 Z', 'e5p-paper') + S('M110 280 H134 C146 281 150 286 149 292 H110 Z', 'e5p-paper') +
    limb('M130 88 L126 104', sk, 15) + S('M108 108 C116 98 136 98 142 108 C144 134 134 166 122 198 C114 206 88 204 84 194 C86 164 96 132 108 108 Z', 'e5p-teal') + e5pDot(134, 72, 20.5, 'e5p-skin') + '<circle cx="134" cy="72" r="20.5" class="' + K + '"/>' + S('M148 56 C138 44 110 48 112 74 C104 72 98 80 104 88 C110 92 116 88 117 84 C122 82 126 74 126 64 C134 66 144 62 148 56 Z', 'e5p-dark', 2) + e5pLine('M145 72 L148 72 M143 83 Q147 86 150 82', K, 2.2);
  var arm = limb('M140 114 L163 162 L220 156', sk, 11) + limb('M140 114 L152 142', 'teals', 16) + G('translate(12 -2)', S('M200 164 C202 156 208 150 212 148 L217 146 C222 146 222 151 218 153 L222 154 C226 158 220 168 210 168 Z', 'e5p-skin', 2));
  s += e5pIn(2, G('translate(14 0)', n) + arm);
  /* close-up: the hand comes from below and the fingers go up behind the belt */
  s += e5pIn(3, e5pDot(304, 76, 47, 'e5p-csf') + G('translate(304 76)', e5pLine('M-6 32 L-4 22', K, 26) + e5pLine('M-6 31 L-4 22', 'e5p-sline e5p-skins', 22) + e5pLine('M-13 12 V-20 M-3 12 V-23 M7 12 V-22 M17 12 V-17', K, 13) + e5pLine('M-13 12 V-20 M-3 12 V-23 M7 12 V-22 M17 12 V-17', 'e5p-sline e5p-skins', 9) + S('M-45 -13 H45 V6 H-45 Z', 'e5p-gold') + e5pLine('M-44 -8 H44 M-44 1 H44', 'e5p-kline', 1.2) + S('M-19 10 H22 C24 26 14 34 2 34 C-12 34 -20 26 -19 10 Z', 'e5p-skin') + e5pLine('M-18 16 L-28 4', K, 13) + e5pLine('M-16 18 L-28 4', 'e5p-sline e5p-skins', 9)) + '<circle cx="304" cy="76" r="47" class="e5p-line"/>');
  s += e5pIn(4, e5pLab(304, 142, f.grip) + lead('M108 142 L68 132') + e5pLab(40, 126, f.back) + lead('M106 236 L60 228') + e5pLab(34, 222, f.knees) + lead('M207 147 L170 44') + e5pLab(172, 22, f.belt) + lead('M238 279 L260 274') + e5pLab(296, 268, f.socks));
  return e5pFoot({h:306, s:e5pIn(0, csvRect(4, 4, 352, 298, 'e5p-bg', 18)) + s}, f.foot);
};
})();
