/* RNJoy Prep: Dosage Math Arcade. */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26000); }, 1000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

/* ================= DOSAGE MATH ARCADE ================= */
function rint(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
function choice(a){ return a[Math.floor(Math.random() * a.length)]; }
function rnd(x, dp){ var m = Math.pow(10, dp); return Math.round((x + 1e-9) * m) / m; }
function fmt(x){ return String(parseFloat((+x).toFixed(4))); }                 /* no trailing zeros, keeps leading zero */
function fmtN(x){ return (+x).toLocaleString('en-US', {maximumFractionDigits:4}); }   /* thousands separators */
var ROUND_TXT = {0:'Round to the nearest whole number.', 1:'Round to one decimal place.'};
function Q(q, unit, raw, dp, steps){
  var ans = dp == null ? rnd(raw, 4) : rnd(raw, dp);
  return {q:q, unit:unit, ans:ans, dp:dp, steps:steps};
}

/* Level 1: conversions */
var G1 = [
  function(){ var x = choice([125,250,500,750,1500,2500]); return Q('Convert ' + fmtN(x) + ' mg to grams.', 'g', x / 1000, null, ['1 g = 1,000 mg, so divide by 1,000 (move the decimal point 3 places left).', fmtN(x) + ' mg ÷ 1,000 = ' + fmt(x / 1000) + ' g']); },
  function(){ var x = choice([0.1,0.25,0.5,0.75,1.5,2]); return Q('Convert ' + fmt(x) + ' g to milligrams.', 'mg', x * 1000, null, ['1 g = 1,000 mg, so multiply by 1,000 (move the decimal point 3 places right).', fmt(x) + ' g × 1,000 = ' + fmtN(rnd(x * 1000, 3)) + ' mg']); },
  function(){ var x = choice([50,125,250,500,750,1500]); return Q('Convert ' + fmtN(x) + ' mcg to milligrams.', 'mg', x / 1000, null, ['1 mg = 1,000 mcg, so divide by 1,000.', fmtN(x) + ' mcg ÷ 1,000 = ' + fmt(x / 1000) + ' mg']); },
  function(){ var x = choice([0.05,0.1,0.125,0.25,0.4,0.5]); return Q('Convert ' + fmt(x) + ' mg to micrograms (mcg).', 'mcg', x * 1000, null, ['1 mg = 1,000 mcg, so multiply by 1,000.', fmt(x) + ' mg × 1,000 = ' + fmtN(rnd(x * 1000, 3)) + ' mcg']); },
  function(){ var x = choice([0.25,0.5,0.75,1.5,2,2.5]); return Q('Convert ' + fmt(x) + ' L to milliliters.', 'mL', x * 1000, null, ['1 L = 1,000 mL, so multiply by 1,000.', fmt(x) + ' L × 1,000 = ' + fmtN(rnd(x * 1000, 3)) + ' mL']); },
  function(){ var x = choice([250,500,750,1500,2000,3000]); return Q('Convert ' + fmtN(x) + ' mL to liters.', 'L', x / 1000, null, ['1 L = 1,000 mL, so divide by 1,000.', fmtN(x) + ' mL ÷ 1,000 = ' + fmt(x / 1000) + ' L']); },
  function(){ var lb = rint(88, 250), raw = lb / 2.2, a = rnd(raw, 1); return Q('A client weighs ' + lb + ' lb. What is their weight in kg?', 'kg', raw, 1, ['1 kg = 2.2 lb, so divide pounds by 2.2.', lb + ' ÷ 2.2 = ' + fmt(rnd(raw, 3)) + '…', 'Rounded to one decimal place: ' + fmt(a) + ' kg']); },
  function(){ var kg = rint(40, 110), raw = kg * 2.2; return Q('A client weighs ' + kg + ' kg. What is their weight in lb?', 'lb', raw, 1, ['1 kg = 2.2 lb, so multiply kilograms by 2.2.', kg + ' × 2.2 = ' + fmt(rnd(raw, 1)) + ' lb']); }
];

/* Level 2: tablets and liquids */
var TABS = RNJOY.TABS;   /* content: data/dosage-drugs.js */
var LIQS = RNJOY.LIQS;   /* content: data/dosage-drugs.js */
var INJS = RNJOY.INJS;   /* content: data/dosage-drugs.js */
var G2 = [
  function(){ var t = choice(TABS), H = choice(t[1]), k = choice([0.5,1,1.5,2,3]), D = H * k;
    return Q('Ordered: ' + t[0] + ' ' + fmt(D) + ' mg PO. Available: ' + fmt(H) + ' mg scored tablets. How many tablets?', 'tablets', k, null,
      ['Use Desired ÷ Have × Quantity.', fmt(D) + ' mg ÷ ' + fmt(H) + ' mg × 1 tablet = ' + fmt(k) + ' tablet' + (k === 1 ? '' : 's')]); },
  function(){ var opt = choice([['levothyroxine','mcg',[25,50,100],'mg'],['amoxicillin','mg',[250,500],'g']]);
    var H = choice(opt[2]), k = choice([1,2]), Dsmall = H * k, Dbig = Dsmall / 1000;
    return Q('Ordered: ' + opt[0] + ' ' + fmt(Dbig) + ' ' + opt[3] + ' PO. Available: ' + H + ' ' + opt[1] + (opt[0] === 'amoxicillin' ? ' capsules' : ' tablets') + '. How many?', opt[0] === 'amoxicillin' ? 'capsules' : 'tablets', k, null,
      ['First convert to the same unit: 1 ' + opt[3] + ' = 1,000 ' + opt[1] + '.', fmt(Dbig) + ' ' + opt[3] + ' × 1,000 = ' + fmtN(Dsmall) + ' ' + opt[1], 'Desired ÷ Have: ' + fmtN(Dsmall) + ' ' + opt[1] + ' ÷ ' + H + ' ' + opt[1] + ' = ' + k]); },
  function(){ var l = choice(LIQS), m = choice(l[4]), D = rnd(l[1] * m / l[2], 2);
    return Q('Ordered: ' + l[0] + ' ' + fmt(D) + ' ' + l[3] + ' PO. Available: ' + l[1] + ' ' + l[3] + ' per ' + l[2] + ' mL. How many mL?', 'mL', m, 1,
      ['Use Desired ÷ Have × Quantity.', fmt(D) + ' ' + l[3] + ' ÷ ' + l[1] + ' ' + l[3] + ' × ' + l[2] + ' mL = ' + fmt(m) + ' mL']); },
  function(){ var j = choice(INJS), D = choice(j[4]), raw = D / j[1];
    return Q('Ordered: ' + j[0] + ' ' + fmtN(D) + ' ' + j[2] + ' ' + j[3] + '. Available: ' + fmtN(j[1]) + ' ' + j[2] + ' per mL. How many mL?', 'mL', raw, 1,
      ['Use Desired ÷ Have × Quantity.', fmtN(D) + ' ' + j[2] + ' ÷ ' + fmtN(j[1]) + ' ' + j[2] + ' × 1 mL = ' + fmt(rnd(raw, 1)) + ' mL']); }
];

/* Level 3: IV rates */
var G3 = [
  function(){ var V = choice([100,250,500,750,1000,1200]), T = choice([2,4,5,6,8,10,12]), raw = V / T, a = rnd(raw, 0);
    var steps = ['mL/h = Volume (mL) ÷ Time (h).', fmtN(V) + ' mL ÷ ' + T + ' h = ' + fmt(rnd(raw, 2)) + ' mL/h'];
    if (a !== rnd(raw, 2)) steps.push('Rounded to the nearest whole number: ' + a + ' mL/h');
    return Q('Infuse ' + fmtN(V) + ' mL of 0.9% sodium chloride over ' + T + ' hours on an IV pump. What rate should you set?', 'mL/h', raw, 0, steps); },
  function(){ var p = choice([[100,30],[50,30],[250,90],[100,60],[150,45],[50,20],[500,180]]), V = p[0], M = p[1], raw = V / M * 60, a = rnd(raw, 0);
    var steps = ['The pump runs in mL per hour, so convert minutes to hours by multiplying by 60.', fmtN(V) + ' mL ÷ ' + M + ' min × 60 min/h = ' + fmt(rnd(raw, 2)) + ' mL/h'];
    if (a !== rnd(raw, 2)) steps.push('Rounded to the nearest whole number: ' + a + ' mL/h');
    return Q('An IV antibiotic of ' + V + ' mL must run over ' + M + ' minutes on a pump. What rate in mL/h?', 'mL/h', raw, 0, steps); },
  function(){ var V = choice([250,500,1000]), T = choice([4,6,8,10,12]), DF = choice([10,15,20]), min = T * 60, raw = V * DF / min, a = rnd(raw, 0);
    return Q('Infuse ' + fmtN(V) + ' mL over ' + T + ' hours by gravity. The drop factor is ' + DF + ' gtt/mL. How many drops per minute?', 'gtt/min', raw, 0,
      ['Drops/min = Volume (mL) × Drop factor (gtt/mL) ÷ Time (min).', 'Time: ' + T + ' h × 60 = ' + min + ' min', fmtN(V) + ' × ' + DF + ' ÷ ' + min + ' = ' + fmt(rnd(raw, 2)), 'Rounded to the nearest whole drop: ' + a + ' gtt/min']); },
  function(){ var V = choice([50,100,250]), M = choice([20,30,45,60]), DF = choice([10,15,20,60]), raw = V * DF / M, a = rnd(raw, 0);
    var steps = ['Drops/min = Volume (mL) × Drop factor (gtt/mL) ÷ Time (min).', V + ' × ' + DF + ' ÷ ' + M + ' = ' + fmt(rnd(raw, 2))];
    if (a !== rnd(raw, 2)) steps.push('Rounded to the nearest whole drop: ' + a + ' gtt/min');
    return Q('Infuse ' + V + ' mL over ' + M + ' minutes by gravity, using tubing with a drop factor of ' + DF + ' gtt/mL' + (DF === 60 ? ' (microdrip)' : '') + '. How many drops per minute?', 'gtt/min', raw, 0, steps); }
];

/* Level 4: weight-based doses */
var WB_ADULT = RNJOY.WB_ADULT;   /* content: data/dosage-drugs.js */
var WB_CHILD = RNJOY.WB_CHILD;   /* content: data/dosage-drugs.js */
var G4 = [
  function(){ var child = Math.random() < 0.4, d = choice(child ? WB_CHILD : WB_ADULT), W = child ? rint(8, 30) : rint(50, 110), raw = d[1] * W;
    return Q('Ordered: ' + d[0] + ' ' + d[1] + ' mg/kg. The ' + (child ? 'child' : 'client') + ' weighs ' + W + ' kg. What dose in mg?', 'mg', raw, 0,
      ['Dose = mg/kg × weight (kg).', d[1] + ' mg/kg × ' + W + ' kg = ' + fmtN(raw) + ' mg']); },
  function(){ var d = choice(WB_ADULT), lb = rint(110, 240), kg = rnd(lb / 2.2, 1), raw = d[1] * kg, a = rnd(raw, 0);
    var steps = ['First convert to kg: ' + lb + ' lb ÷ 2.2 = ' + fmt(kg) + ' kg (rounded to one decimal place).', 'Dose = mg/kg × weight: ' + d[1] + ' × ' + fmt(kg) + ' = ' + fmt(rnd(raw, 2)) + ' mg'];
    if (a !== rnd(raw, 2)) steps.push('Rounded to the nearest whole number: ' + fmtN(a) + ' mg');
    return Q('Ordered: ' + d[0] + ' ' + d[1] + ' mg/kg. The client weighs ' + lb + ' lb. What dose in mg? (Round the weight to one decimal place first.)', 'mg', raw, 0, steps); },
  function(){ var perDay = choice([40,45,50]), n = choice([2,3]), W = rint(10, 25), total = perDay * W, raw = total / n, a = rnd(raw, 0);
    var steps = ['Daily dose = mg/kg/day × weight: ' + perDay + ' × ' + W + ' = ' + fmtN(total) + ' mg per day', (n === 3 ? 'Every 8 hours' : 'Every 12 hours') + ' means ' + n + ' doses a day: ' + fmtN(total) + ' ÷ ' + n + ' = ' + fmt(rnd(raw, 2)) + ' mg per dose'];
    if (a !== rnd(raw, 2)) steps.push('Rounded to the nearest whole number: ' + a + ' mg');
    return Q('Ordered: amoxicillin ' + perDay + ' mg/kg/day, divided every ' + (n === 3 ? '8' : '12') + ' hours. The child weighs ' + W + ' kg. How many mg per dose?', 'mg', raw, 0, steps); },
  function(){ var W = rint(8, 25), dose = 15 * W, raw = dose / 160 * 5;
    return Q('Ordered: acetaminophen 15 mg/kg PO. The child weighs ' + W + ' kg. Available: 160 mg per 5 mL. How many mL?', 'mL', raw, 1,
      ['Dose = 15 mg/kg × ' + W + ' kg = ' + dose + ' mg', 'Volume = Desired ÷ Have × Quantity: ' + dose + ' ÷ 160 × 5 mL = ' + fmt(rnd(raw, 3)), 'Rounded to one decimal place: ' + fmt(rnd(raw, 1)) + ' mL']); }
];

/* Level 5 extras: infusions */
var G5X = [
  function(){ var U = choice([800,1000,1200,1500]), bag = choice([[25000,250],[25000,500]]), conc = bag[0] / bag[1], raw = U / conc;
    return Q('Ordered: heparin ' + fmtN(U) + ' units/h. The bag contains ' + fmtN(bag[0]) + ' units in ' + bag[1] + ' mL. What rate in mL/h?', 'mL/h', raw, 1,
      ['Concentration: ' + fmtN(bag[0]) + ' units ÷ ' + bag[1] + ' mL = ' + conc + ' units/mL', 'Rate: ' + fmtN(U) + ' units/h ÷ ' + conc + ' units/mL = ' + fmt(rnd(raw, 2)) + ' mL/h']); },
  function(){ var W = rint(60, 110), units = 18 * W, raw = units / 100;
    return Q('Ordered: heparin 18 units/kg/h. The client weighs ' + W + ' kg. The bag is 25,000 units in 250 mL. What rate in mL/h?', 'mL/h', raw, 1,
      ['Units per hour: 18 × ' + W + ' kg = ' + fmtN(units) + ' units/h', 'Concentration: 25,000 ÷ 250 = 100 units/mL', 'Rate: ' + fmtN(units) + ' ÷ 100 = ' + fmt(rnd(raw, 2)) + ' mL/h', 'Rounded to one decimal place: ' + fmt(rnd(raw, 1)) + ' mL/h']); },
  function(){ var dose = choice([3,5,8]), W = rint(55, 100), perMin = dose * W, perH = perMin * 60, raw = perH / 1600;
    return Q('Ordered: dopamine ' + dose + ' mcg/kg/min. The client weighs ' + W + ' kg. The bag is 400 mg in 250 mL. What rate in mL/h?', 'mL/h', raw, 1,
      ['Concentration: 400 mg ÷ 250 mL = 1.6 mg/mL = 1,600 mcg/mL', 'mcg per minute: ' + dose + ' × ' + W + ' kg = ' + fmtN(perMin) + ' mcg/min', 'mcg per hour: ' + fmtN(perMin) + ' × 60 = ' + fmtN(perH) + ' mcg/h', 'Rate: ' + fmtN(perH) + ' ÷ 1,600 = ' + fmt(rnd(raw, 3)) + ' mL/h', 'Rounded to one decimal place: ' + fmt(rnd(raw, 1)) + ' mL/h']); }
];

/* Level 6: formula method (D ÷ H × Q) */
var FORMULA_INJS = RNJOY.FORMULA_INJS;     /* content: data/dosage-drugs.js */
var FORMULA_LIQS = RNJOY.FORMULA_LIQS;     /* content: data/dosage-drugs.js */
var FORMULA_TABS = RNJOY.FORMULA_TABS;     /* content: data/dosage-drugs.js */
var FORMULA_RECON = RNJOY.FORMULA_RECON;   /* content: data/dosage-drugs.js */
function dhqVolume(d, link){
  var D = choice(d[5]), raw = D / d[1] * d[2];
  return Q('Ordered: ' + d[0] + ' ' + fmt(D) + ' ' + d[3] + ' ' + d[4] + '. Available: ' + fmt(d[1]) + ' ' + d[3] + ' ' + link + ' ' + d[2] + ' mL. How many mL will you give?', 'mL', raw, 1,
    ['Formula: Desired (D) ÷ Have (H) × Quantity (Q).', 'D = ' + fmt(D) + ' ' + d[3] + ' (the dose ordered). H = ' + fmt(d[1]) + ' ' + d[3] + ' (the dose on hand). Q = ' + d[2] + ' mL (the amount H comes in).', 'D ÷ H × Q = ' + fmt(D) + ' ÷ ' + fmt(d[1]) + ' × ' + d[2] + ' = ' + fmt(rnd(raw, 2)) + ' mL']);
}
var G6 = [
  function(){ return dhqVolume(choice(FORMULA_INJS), 'in'); },
  function(){ return dhqVolume(choice(FORMULA_LIQS), 'per'); },
  function(){ var t = choice(FORMULA_TABS), H = choice(t[2]), k = choice([1,2]), Dsmall = H * k, Dbig = Dsmall / 1000, one = t[4].slice(0, -1);
    return Q('Ordered: ' + t[0] + ' ' + fmt(Dbig) + ' ' + t[3] + ' PO. Available: ' + H + ' ' + t[1] + ' ' + t[4] + '. How many ' + t[4] + '?', t[4], k, null,
      ['D and H must be in the same unit before you use the formula. 1 ' + t[3] + ' = 1,000 ' + t[1] + '.', 'D = ' + fmt(Dbig) + ' ' + t[3] + ' × 1,000 = ' + fmtN(Dsmall) + ' ' + t[1] + '. H = ' + H + ' ' + t[1] + '. Q = 1 ' + one + '.', 'D ÷ H × Q = ' + fmtN(Dsmall) + ' ÷ ' + H + ' × 1 = ' + k + ' ' + (k === 1 ? one : t[4])]); },
  function(){ var r = choice(FORMULA_RECON), D = choice(r[3]), H = r[1] * 1000, raw = D / H * r[2];
    return Q('Ordered: ' + r[0] + ' ' + D + ' mg IV. After mixing, the vial label says ' + r[1] + ' g in ' + r[2] + ' mL. How many mL will you draw up?', 'mL', raw, 1,
      ['D and H must be in the same unit. 1 g = 1,000 mg, so H = ' + r[1] + ' g = ' + fmtN(H) + ' mg.', 'D = ' + D + ' mg. H = ' + fmtN(H) + ' mg. Q = ' + r[2] + ' mL.', 'D ÷ H × Q = ' + D + ' ÷ ' + fmtN(H) + ' × ' + r[2] + ' = ' + fmt(rnd(raw, 2)) + ' mL']); }
];

/* Level 7: pediatric dosage (mg/kg/day, divided doses, safe ranges) */
var PEDS_RANGES = RNJOY.PEDS_RANGES;   /* content: data/dosage-drugs.js */
function pedsRate(p){ return choice([p[1], Math.round((p[1] + p[2]) / 10) * 5, p[2]]); }
function pedsEvery(p){ return 24 / p[3]; }
/* An ordered dose (mg) that may be safe, too high or too low; rounded to a realistic 5 mg step. */
function pedsOrder(p, W){
  var kind = choice(['safe','safe','high','low']);
  var rate = kind === 'high' ? p[2] * choice([1.4, 1.6, 2]) : kind === 'low' ? p[1] * 0.5 : p[1] + (p[2] - p[1]) * Math.random();
  return Math.max(5, Math.round(rate * W / p[3] / 5) * 5);
}
/* perKg: compare in mg/kg/day instead of mg per dose */
function pedsVerdict(p, W, D, perKg){
  var lo = p[1] * W / p[3], hi = p[2] * W / p[3];
  var what = perKg ? fmt(rnd(D * p[3] / W, 1)) + ' mg/kg/day' : fmtN(D) + ' mg';
  var range = perKg ? p[1] + '–' + p[2] + ' mg/kg/day' : fmt(rnd(lo, 1)) + '–' + fmt(rnd(hi, 1)) + ' mg per dose';
  if (D > hi + 1e-9) return 'The ordered ' + what + ' is ABOVE the safe range (' + range + '). Don’t give it: hold the dose and contact the provider.';
  if (D < lo - 1e-9) return 'The ordered ' + what + ' is BELOW the safe range (' + range + '), so it may not work. Contact the provider before giving it.';
  return 'The ordered ' + what + ' is within the safe range (' + range + '), so it is safe to give.';
}
var G7 = [
  function(){ var p = choice(PEDS_RANGES), rate = pedsRate(p), lb = rint(18, 66), kg = rnd(lb / 2.2, 1), raw = rate * kg, a = rnd(raw, 0);
    var steps = ['First convert to kg: ' + lb + ' lb ÷ 2.2 = ' + fmt(kg) + ' kg (rounded to one decimal place).', 'Daily dose = mg/kg/day × weight: ' + rate + ' × ' + fmt(kg) + ' = ' + fmt(rnd(raw, 2)) + ' mg per day'];
    if (a !== rnd(raw, 2)) steps.push('Rounded to the nearest whole number: ' + fmtN(a) + ' mg');
    return Q('Ordered: ' + p[0] + ' ' + rate + ' mg/kg/day PO. The child weighs ' + lb + ' lb. What is the total daily dose in mg? (Round the weight to one decimal place first.)', 'mg', raw, 0, steps); },
  function(){ var p = choice(PEDS_RANGES), rate = pedsRate(p), W = rint(8, 30), total = rate * W, raw = total / p[3], a = rnd(raw, 0);
    var steps = ['Daily dose = mg/kg/day × weight: ' + rate + ' × ' + W + ' kg = ' + fmtN(total) + ' mg per day', 'Every ' + pedsEvery(p) + ' hours means ' + p[3] + ' doses a day: ' + fmtN(total) + ' ÷ ' + p[3] + ' = ' + fmt(rnd(raw, 2)) + ' mg per dose'];
    if (a !== rnd(raw, 2)) steps.push('Rounded to the nearest whole number: ' + a + ' mg');
    return Q('Ordered: ' + p[0] + ' ' + rate + ' mg/kg/day PO, divided every ' + pedsEvery(p) + ' hours. The child weighs ' + W + ' kg. How many mg per dose?', 'mg', raw, 0, steps); },
  function(){ var p = choice(PEDS_RANGES), rate = pedsRate(p), W = rint(8, 30), total = rate * W, dose = total / p[3], raw = dose / p[4] * p[5];
    return Q('Ordered: ' + p[0] + ' ' + rate + ' mg/kg/day PO, divided every ' + pedsEvery(p) + ' hours. The child weighs ' + W + ' kg. Available: ' + p[4] + ' mg per ' + p[5] + ' mL. How many mL per dose?', 'mL', raw, 1,
      ['Daily dose: ' + rate + ' × ' + W + ' kg = ' + fmtN(total) + ' mg per day', 'Per dose: ' + fmtN(total) + ' ÷ ' + p[3] + ' doses = ' + fmt(rnd(dose, 2)) + ' mg', 'Volume = D ÷ H × Q: ' + fmt(rnd(dose, 2)) + ' ÷ ' + p[4] + ' × ' + p[5] + ' mL = ' + fmt(rnd(raw, 3)), 'Rounded to one decimal place: ' + fmt(rnd(raw, 1)) + ' mL']); },
  function(){ var p = choice(PEDS_RANGES), W = rint(8, 30), D = pedsOrder(p, W), hiDay = p[2] * W, loDay = p[1] * W, raw = hiDay / p[3];
    return Q('The safe range for ' + p[0] + ' is ' + p[1] + '–' + p[2] + ' mg/kg/day, divided every ' + pedsEvery(p) + ' hours. The child weighs ' + W + ' kg. Ordered: ' + fmtN(D) + ' mg every ' + pedsEvery(p) + ' hours. What is the maximum safe single dose in mg?', 'mg', raw, 1,
      ['Safe daily range: ' + p[1] + ' × ' + W + ' = ' + fmtN(loDay) + ' mg to ' + p[2] + ' × ' + W + ' = ' + fmtN(hiDay) + ' mg per day', 'Divide by ' + p[3] + ' doses a day: ' + fmtN(loDay) + ' ÷ ' + p[3] + ' = ' + fmt(rnd(loDay / p[3], 2)) + ' mg to ' + fmtN(hiDay) + ' ÷ ' + p[3] + ' = ' + fmt(rnd(raw, 2)) + ' mg per dose', pedsVerdict(p, W, D)]); },
  function(){ var p = choice(PEDS_RANGES), W = rint(8, 30), D = pedsOrder(p, W), day = D * p[3], raw = day / W;
    return Q('Ordered: ' + p[0] + ' ' + fmtN(D) + ' mg PO every ' + pedsEvery(p) + ' hours. The child weighs ' + W + ' kg. The safe range is ' + p[1] + '–' + p[2] + ' mg/kg/day. What is the ordered dose in mg/kg/day?', 'mg/kg/day', raw, 1,
      ['Daily amount ordered: ' + fmtN(D) + ' mg × ' + p[3] + ' doses = ' + fmtN(day) + ' mg per day', 'mg/kg/day = ' + fmtN(day) + ' ÷ ' + W + ' kg = ' + fmt(rnd(raw, 2)), 'Rounded to one decimal place: ' + fmt(rnd(raw, 1)) + ' mg/kg/day', pedsVerdict(p, W, D, true)]); }
];

/* ================= FORMULA HINTS =================
 * "Hint (half points)" shows only the formula for the question, in the same words the working teaches. Never the numbers or the answer. */
function arcHints(gens, list){ gens.forEach(function(g, i){ g.hint = list[i]; }); }
var DHQ = 'Desired ÷ Have × Quantity';
arcHints(G1, ['g = mg ÷ 1,000 (1 g = 1,000 mg)', 'mg = g × 1,000 (1 g = 1,000 mg)', 'mg = mcg ÷ 1,000 (1 mg = 1,000 mcg)', 'mcg = mg × 1,000 (1 mg = 1,000 mcg)',
  'mL = L × 1,000 (1 L = 1,000 mL)', 'L = mL ÷ 1,000 (1 L = 1,000 mL)', 'kg = lb ÷ 2.2', 'lb = kg × 2.2']);
arcHints(G2, [DHQ, 'Convert to the same unit first, then ' + DHQ, DHQ, DHQ]);
arcHints(G3, ['mL/h = Volume (mL) ÷ Time (h)', 'mL/h = Volume (mL) ÷ Time (min) × 60', 'gtt/min = Volume (mL) × Drop factor (gtt/mL) ÷ Time (min)', 'gtt/min = Volume (mL) × Drop factor (gtt/mL) ÷ Time (min)']);
arcHints(G4, ['Dose = mg/kg × weight (kg)', 'kg = lb ÷ 2.2, then Dose = mg/kg × weight (kg)', 'Daily dose = mg/kg/day × weight (kg), then ÷ the number of doses a day', 'Dose = mg/kg × weight (kg), then ' + DHQ]);
arcHints(G5X, ['mL/h = Ordered units/h ÷ Concentration (units/mL)', 'units/h = units/kg/h × weight (kg), then mL/h = units/h ÷ Concentration (units/mL)',
  'mcg/min = mcg/kg/min × weight (kg), then mL/h = mcg/min × 60 ÷ Concentration (mcg/mL)']);
arcHints(G6, ['D ÷ H × Q (Desired ÷ Have × Quantity)', 'D ÷ H × Q (Desired ÷ Have × Quantity)', 'Convert D and H to the same unit, then D ÷ H × Q', 'Convert D and H to the same unit, then D ÷ H × Q']);
arcHints(G7, ['kg = lb ÷ 2.2, then Daily dose = mg/kg/day × weight (kg)', 'Daily dose = mg/kg/day × weight (kg), then ÷ the number of doses a day',
  'mg per dose = mg/kg/day × weight (kg) ÷ doses a day, then ' + DHQ, 'Safe daily dose = mg/kg/day × weight (kg), then ÷ the number of doses a day', 'mg/kg/day = mg per dose × doses a day ÷ weight (kg)']);
/* the hint for any question (levels 8–15 come from the Practice templates: see PRAC_HINTS in js/dosage-practice.js) */
function arcHintFor(q){
  if (!q) return null;
  if (q.hint) return q.hint;
  if (typeof PRAC_HINTS !== 'undefined' && q.f) return PRAC_HINTS[q.type + '|' + q.f] || PRAC_HINTS[q.f] || null;
  return null;
}

function drawFrom(gens, n){ var out = []; var bag = []; while (out.length < n) { if (!bag.length) bag = shuffle(gens.slice()); var g = bag.pop(), q = g(); if (g.hint && !q.hint) q.hint = g.hint; out.push(q); } return out; }
var ARC_LEVELS = [
  {n:1, name:'Basic conversions', blurb:'mg, g, mcg, mL, L, and lb to kg', time:30, gen:function(){ return shuffle(drawFrom(G1, 10)); }},
  {n:2, name:'Tablets and liquids', blurb:'Desired ÷ Have × Quantity', time:45, gen:function(){ return shuffle(drawFrom(G2, 10)); }},
  {n:3, name:'IV drip rates', blurb:'mL per hour and drops per minute', time:60, gen:function(){ return shuffle(drawFrom(G3, 10)); }},
  {n:4, name:'Weight-based doses', blurb:'mg/kg, lb to kg, divided doses', time:75, gen:function(){ return shuffle(drawFrom(G4, 10)); }},
  {n:5, name:'Mixed challenge', blurb:'Everything, plus heparin and dopamine infusions', time:75, gen:function(){
    return shuffle(drawFrom(G1, 2).concat(drawFrom(G2, 2), drawFrom(G3, 2), drawFrom(G4, 2), shuffle(G5X.slice()).slice(0, 2).map(function(g){ var q = g(); q.hint = q.hint || g.hint; return q; }))); }},
  {n:6, name:'Formula Method', blurb:'Desired ÷ Have × Quantity, with unit conversions', time:60, gen:function(){ return shuffle(drawFrom(G6, 10)); }},
  {n:7, name:'Pediatric Dosage', blurb:'mg/kg/day, divided doses and safe dose ranges', time:90, gen:function(){ return shuffle(drawFrom(G7, 10)); }}
];

function unitFor(n, unit){ return (Math.abs(n - 1) < 1e-9 && /^(tablets|capsules)$/.test(unit)) ? unit.slice(0, -1) : unit; }

function parseAnswer(s){
  var t = String(s).replace(/,/g, '').replace(/\s+/g, '');
  if (!/^-?(\d+\.?\d*|\.\d+)$/.test(t)) return null;
  return parseFloat(t);
}

/* Arcade settings on this device: hint notice dismissed, hospital ambience on/off (both off/false at first). */
var ARC_PREFS_KEY = 'rnjoy.arcade.prefs';
function arcPrefs(){ try { var p = JSON.parse(localStorage.getItem(ARC_PREFS_KEY) || '{}'); return p && typeof p === 'object' ? p : {}; } catch (err) { return {}; } }
function arcSetPref(k, v){ try { var p = arcPrefs(); p[k] = v; localStorage.setItem(ARC_PREFS_KEY, JSON.stringify(p)); } catch (err) {} }

function ArcadeRun(props){
  var L = ARC_LEVELS[props.level - 1];
  var qs = useState(function(){ return L.gen(); })[0];
  var startBest = useState(props.prevBest || 0)[0];   /* high score as it was when this run started */
  var s1 = useState(0); var idx = s1[0], setIdx = s1[1];
  var s2 = useState(''); var input = s2[0], setInput = s2[1];
  var s3 = useState(null); var res = s3[0], setRes = s3[1];
  var s4 = useState({score:0, streak:0, best:0, correct:0, log:[]}); var tally = s4[0], setTally = s4[1];
  var s5 = useState(function(){ return Date.now() + L.time * 1000; }); var deadline = s5[0], setDeadline = s5[1];
  var s6 = useState(function(){ return Date.now(); }); var now = s6[0], setNow = s6[1];
  var s7 = useState(false); var done = s7[0], setDone = s7[1];
  var s8 = useState(false); var hinted = s8[0], setHinted = s8[1];   /* the formula hint is showing for this question (half points) */
  var s9 = useState(false); var notice = s9[0], setNotice = s9[1];   /* the one-time “hints give half points” pop-up */
  var s10 = useState(false); var noticeSeen = s10[0], setNoticeSeen = s10[1];   /* shown once per run unless “Don’t show again” */
  var q = qs[idx];
  var hint = arcHintFor(q);
  function askHint(){ if (hinted || res) return; if (!noticeSeen && !arcPrefs().hintNoticeOff) { setNotice(true); return; } setHinted(true); }
  function closeNotice(forever){ if (forever) arcSetPref('hintNoticeOff', true); setNoticeSeen(true); setNotice(false); setHinted(true); }
  if (window.__SR) window.__SR.arcadeQ = q;   /* lets the automated tests read the current question */
  var remaining = Math.max(0, Math.ceil((deadline - now) / 1000));

  useEffect(function(){
    if (res || done) return;
    var id = setInterval(function(){ setNow(Date.now()); }, 250);
    return function(){ clearInterval(id); };
  }, [idx, res, done]);
  useEffect(function(){ if (!res && !done && now >= deadline) submit(true); }, [now]);

  function submit(timedOut){
    if (res) return;
    var picked = typeof timedOut === 'number' ? timedOut : null;   /* a number here is a tapped choice (safe-dose checks) */
    if (picked !== null) timedOut = false;
    var val = timedOut ? null : picked !== null ? picked : parseAnswer(input);
    if (!timedOut && val === null) return;
    var ok = !timedOut && (q.choices ? val === q.ans : Math.abs(val - q.ans) < 1e-6);
    var left = timedOut ? 0 : Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
    var streak = ok ? tally.streak + 1 : 0;
    var pts = ok ? {base:100, speed:Math.round(50 * left / L.time), bonus:Math.min(100, 25 * (streak - 1))} : {base:0, speed:0, bonus:0};
    var total = pts.base + pts.speed + pts.bonus;
    if (ok && hinted) { total = Math.round(total / 2); pts.half = true; }   /* the formula hint halves this question’s points */
    var leadingZero = !timedOut && !q.choices && /^\s*\./.test(input);
    setRes({ok:ok, timedOut:timedOut, val:val, pts:pts, total:total, streak:streak, leadingZero:leadingZero});
    setTally({score:tally.score + total, streak:streak, best:Math.max(tally.best, streak), correct:tally.correct + (ok ? 1 : 0),
      log:tally.log.concat([{q:q.q, unit:q.unit, ans:q.ans, val:val, ok:ok, timedOut:timedOut, choices:q.choices, hinted:hinted}])});
  }
  function next(){
    if (idx + 1 >= qs.length) { setDone(true); props.onDone(props.level, tally.score, tally.correct); return; }
    setIdx(idx + 1); setInput(''); setRes(null); setHinted(false);
    var t = Date.now(); setDeadline(t + L.time * 1000); setNow(t);
  }

  if (done) {
    var isBest = tally.score > startBest;
    return e(React.Fragment, null,
      e(BackBtn, {onClick:props.onExit, label:'Levels'}),
      e('div', {className:'panel arcade-end'},
        e('span', {className:'eyebrow'}, 'Level ' + L.n + ' · ' + L.name),
        e('div', {className:'big num'}, fmtN(tally.score) + ' pts'),
        isBest ? e('span', {className:'pill good'}, '★ New high score') : e('span', {className:'small muted num'}, 'High score: ' + fmtN(Math.max(startBest, tally.score))),
        e('p', {className:'muted num'}, tally.correct + '/10 correct · best streak ' + tally.best)),
      e('div', {className:'list'}, tally.log.map(function(l, i){
        return e('div', {key:'a' + i, className:'li review'},
          e('span', {className:'grow'},
            e('span', {className:'row between'}, e('b', null, 'Q' + (i + 1)), e('span', null, l.hinted ? e('span', {className:'pill amber'}, 'Hint') : null, ' ', e('span', {className:'pill' + (l.ok ? ' good' : ' bad')}, l.ok ? 'Correct' : l.timedOut ? 'Time up' : 'Missed'))),
            e('span', {className:'small'}, l.q),
            e('span', {className:'small muted num'}, l.choices ? (l.timedOut ? 'No answer' : 'You: ' + l.choices[l.val]) + ' · Answer: ' + l.choices[l.ans]
              : (l.timedOut ? 'No answer' : 'You: ' + fmt(l.val) + ' ' + unitFor(l.val, l.unit)) + ' · Answer: ' + fmtN(l.ans) + ' ' + unitFor(l.ans, l.unit))));
      })),
      e('div', {className:'btn-pair'},
        e('button', {className:'btn btn-ghost', onClick:props.onExit}, 'All levels'),
        e('button', {className:'btn btn-primary', onClick:props.onRestart}, 'Play again')));
  }

  var pctLeft = res ? 0 : Math.round(100 * Math.max(0, deadline - now) / (L.time * 1000));
  return e(React.Fragment, null,
    e('div', {className:'row between'},
      e(BackBtn, {onClick:props.onExit, label:'Levels'}),
      e('span', {className:'small muted num'}, 'Q' + (idx + 1) + ' of 10 · Level ' + L.n)),
    e('div', {className:'arcade-hud num'},
      e('div', {className:'hud-cell'}, e('span', null, 'Score'), e('b', null, fmtN(tally.score))),
      e('div', {className:'hud-cell'}, e('span', null, 'Streak'), e('b', null, (tally.streak >= 2 ? '🔥 ' : '') + tally.streak)),
      e('div', {className:'hud-cell' + (!res && remaining <= 10 ? ' hurry' : '')}, e('span', null, 'Time'), e('b', null, res ? '–' : remaining + 's'))),
    e('div', {className:'progress-line timer-line' + (!res && remaining <= 10 ? ' hurry' : '')}, e('i', {style:{width:pctLeft + '%'}})),
    e('p', {className:'stem'}, q.q),
    hint && !res ? e('div', {className:'arc-hint-row'},
      hinted ? e('p', {className:'arc-hint', role:'status'}, e('b', null, 'Formula: '), hint)
        : e('button', {type:'button', className:'chip arc-hint-btn', onClick:askHint}, '💡 Hint (half points)')) : null,
    notice ? e('div', {className:'celebrate-backdrop', role:'dialog', 'aria-modal':'true', 'aria-labelledby':'arc-hint-title'},
      e('div', {className:'celebrate-card arc-hint-card'},
        e('h2', {id:'arc-hint-title'}, '💡 About hints'),
        e('p', null, 'Hints show the formula only. Using a hint gives half points for this question.'),
        e('div', {className:'btn-pair'},
          e('button', {className:'btn btn-ghost', onClick:function(){ closeNotice(true); }}, 'Don’t show again'),
          e('button', {id:'arc-hint-ok', className:'btn btn-primary', onClick:function(){ closeNotice(false); }}, 'Got it')))) : null,
    q.dp != null && !q.choices ? e('p', {className:'small muted'}, (q.rule ? ROUND_TXT_P : ROUND_TXT)[q.dp]) : null,   /* levels 8–15 use the Practice rounding wording */
    q.choices && !res ? e('div', {className:'opts', role:'group', 'aria-label':'Your answer'}, q.choices.map(function(c, i){
      return e('button', {key:'c' + i, className:'opt', onClick:function(){ submit(i); }}, e('span', {className:'opt-top'}, e('span', {className:'letter'}, String.fromCharCode(65 + i)), e('span', null, c)));
    })) : null,
    !res && !q.choices ? e('form', {className:'arcade-form', onSubmit:function(ev){ ev.preventDefault(); submit(false); }},
      e('label', {className:'sr-only', htmlFor:'arcade-answer'}, 'Your answer'),
      e('input', {id:'arcade-answer', className:'arcade-input num', type:'text', inputMode:'decimal', autoComplete:'off', placeholder:'Your answer', value:input, onChange:function(ev){ setInput(ev.target.value); }}),
      e('span', {className:'arcade-unit'}, q.unit),
      e('button', {type:'submit', className:'btn btn-primary', disabled:parseAnswer(input) === null}, 'Check')) : null,
    res ? e('div', {className:'verdict ' + (res.ok ? 'good' : 'bad'), role:'status'},
      res.ok
        ? e('span', {className:'stack', style:{gap:'4px'}}, e('b', null, '✓ Correct! +' + res.total + ' pts'),
            e('span', {className:'small num'}, '100 correct + ' + res.pts.speed + ' speed' + (res.pts.bonus ? ' + ' + res.pts.bonus + ' streak bonus (' + res.streak + ' in a row)' : '') + (res.pts.half ? ', halved for the hint' : '')))
        : e('span', {className:'stack', style:{gap:'4px'}}, e('b', null, res.timedOut ? '⏱ Time’s up' : '✕ Not quite'),
            e('span', {className:'small num'}, q.choices ? (res.timedOut ? '' : 'You chose: ' + q.choices[res.val] + '. ') + 'The answer is: ' + q.choices[q.ans] + '. Streak reset.'
              : (res.timedOut ? '' : 'You answered ' + fmt(res.val) + ' ' + unitFor(res.val, q.unit) + '. ') + 'The answer is ' + fmtN(q.ans) + ' ' + unitFor(q.ans, q.unit) + '. Streak reset.'))) : null,
    res && res.leadingZero ? e('p', {className:'small muted'}, 'Tip: always write a leading zero (0.5, not .5) so the decimal point can’t be missed.') : null,
    res ? e('div', {className:'panel working'},
      e('span', {className:'eyebrow'}, 'Step-by-step working'),
      e('ol', {className:'steps chart-font'}, q.steps.map(function(s, i){ return e('li', {key:'w' + i}, s); })),
      e('p', null, e('b', null, 'Answer: ' + (q.choices ? q.choices[q.ans] : fmtN(q.ans) + ' ' + unitFor(q.ans, q.unit)))),
      q.rule ? e('p', {className:'small'}, e('b', null, 'Rounding rule: '), q.rule) : null,
      q.safety ? e('ul', {className:'small'}, q.safety.map(function(s, i){ return e('li', {key:'s' + i}, s); })) : null) : null,
    res ? e('button', {className:'btn btn-primary btn-block', onClick:next}, idx + 1 >= qs.length ? 'See my score' : 'Next question') : null);
}

/* ================= HOSPITAL AMBIENCE =================
 * A soft, quiet background: a low room hum and a gentle monitor beep about once a second. Made live with Web Audio (no sound files),
 * so it works offline. OFF at first; the speaker button turns it on or off and the choice is remembered (rnjoy.arcade.prefs).
 * It stops when the student leaves the arcade or the app goes to the background. */
var ArcAmbience = (function(){
  var ctx = null, live = null, timer = null;
  var VOL = {hum:0.05, beep:0.022, beepHz:880, every:1100};   /* keep it calm: change these to make it louder or softer */
  function start(){
    if (live) return;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      ctx = ctx || new AC();
      if (ctx.state === 'suspended') ctx.resume();
      var master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
      master.gain.setTargetAtTime(1, ctx.currentTime, 0.8);   /* fade in */
      var len = ctx.sampleRate * 3, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0), last = 0;
      for (var i = 0; i < len; i++) { var w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; }   /* soft “brown” noise */
      var src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
      var lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 380;
      var hum = ctx.createGain(); hum.gain.value = VOL.hum;
      src.connect(lp); lp.connect(hum); hum.connect(master); src.start();
      live = {master:master, src:src};
      var beep = function(){
        if (!live) return;
        var t = ctx.currentTime + 0.02, o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sine'; o.frequency.value = VOL.beepHz;
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(VOL.beep, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.13);
        o.connect(g); g.connect(live.master); o.start(t); o.stop(t + 0.16);
      };
      beep(); timer = setInterval(beep, VOL.every);
    } catch (err) { stop(); }
  }
  function stop(){
    clearInterval(timer); timer = null;
    if (!live) return;
    var n = live; live = null;
    try { n.master.gain.setTargetAtTime(0, ctx.currentTime, 0.12); setTimeout(function(){ try { n.src.stop(); n.master.disconnect(); } catch (err) {} }, 500); } catch (err) {}
  }
  return {start:start, stop:stop, playing:function(){ return !!live; }};
})();
function ArcSoundBtn(props){
  return e('button', {type:'button', className:'chip arc-sound', 'aria-pressed':props.on, onClick:props.onToggle,
    'aria-label':props.on ? 'Hospital sound on. Turn it off' : 'Hospital sound off. Turn it on'}, props.on ? '🔊 Hospital sound on' : '🔈 Hospital sound off');
}

function Arcade(props){
  var plan = React.useContext(PlanCtx);
  var start = props.start || {};
  if (start.practice && featureLocked('arcadePractice')) start = {};
  var s = useState({level:0, run:0, practice:!!start.practice, focus:start.focus || null}); var st = s[0], setSt = s[1];
  var best = props.data.arcadeBest || {};
  var sn = useState(function(){ return arcPrefs().ambience === true; }); var soundOn = sn[0], setSoundOn = sn[1];
  useEffect(function(){
    if (soundOn) ArcAmbience.start(); else ArcAmbience.stop();
    function vis(){ if (document.hidden) ArcAmbience.stop(); else if (soundOn) ArcAmbience.start(); }
    document.addEventListener('visibilitychange', vis);
    return function(){ document.removeEventListener('visibilitychange', vis); };
  }, [soundOn]);
  useEffect(function(){ return function(){ ArcAmbience.stop(); }; }, []);   /* leaving the arcade stops the sound */
  var soundBar = e('div', {className:'arc-sound-row'}, e(ArcSoundBtn, {on:soundOn, onToggle:function(){ var v = !soundOn; arcSetPref('ambience', v); setSoundOn(v); }}));
  var body = arcadeBody();
  return e(React.Fragment, null, soundBar, body);
  function arcadeBody(){
  if (st.practice) return e(ArcadePractice, {data:props.data, focus:st.focus, onAnswer:props.onDoseAnswer, onExit:function(){ setSt({level:0, run:st.run + 1, practice:false, focus:null}); }});
  if (st.level) return e(ArcadeRun, {key:st.level + '-' + st.run, level:st.level, prevBest:best[st.level] || 0,
    onDone:props.onArcadeDone, onExit:function(){ setSt({level:0, run:st.run + 1}); }, onRestart:function(){ setSt({level:st.level, run:st.run + 1}); }});
  return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ props.go('practise'); }, label:'Practice'}),
    e(Heading, {eyebrow:'Practice · Dosage Math Arcade', title:'Dosage Math Arcade', sub:'Practice mode never runs out and adapts to you. The timed levels give 10 questions each: 100 points for each right answer, up to 50 more for speed, and a streak bonus. The step-by-step working shows after every answer.'}),
    e('button', {className:'arcade-entry', onClick:function(){ if (featureLocked('arcadePractice')) { plan.showLocked('arcadePractice', 'arcade'); return; } setSt({level:0, run:st.run + 1, practice:true, focus:null}); }},
      e('span', {className:'arcade-icon', 'aria-hidden':'true'}, '∞'),
      e('span', {className:'grow'}, e('b', null, 'Practice mode', ' ', lockMark(featureLocked('arcadePractice'))), e('br'), e('span', {className:'small muted'}, 'New problems every time across 10 types, from conversions to titrations. 3 right in a row makes them harder; 2 misses makes them easier.')),
      e('span', {className:'chev', 'aria-hidden':'true'}, '›')),
    e('h2', null, 'Timed levels'),
    e('div', {className:'list'}, ARC_LEVELS.map(function(L){
      var open = arcUnlocked(L.n, props.data.arcadeCleared), paid = !arcadeLevelFree(L.n);
      return e(React.Fragment, {key:'L' + L.n},
        L.n === 8 ? e('span', {className:'eyebrow toprow-head'}, 'Advanced levels · pass each one (7 or more right) to unlock the next') : null,
        e('button', {className:'li' + (open && !paid ? '' : ' locked'), disabled:!open && !paid, 'aria-label':paid ? L.name + ', Premium' : open ? null : L.name + ', locked',
          onClick:function(){ if (paid) { plan.showLocked('arcadePractice', 'arcade'); return; } if (open) setSt({level:L.n, run:st.run + 1}); }},
          e('span', {className:'level-badge num'}, open && !paid ? L.n : '🔒'),
          e('span', {className:'grow'},
            e('span', {className:'row between'}, e('b', null, L.name), e('span', {className:'small muted num'}, L.time + 's each')),
            e('span', {className:'small muted'}, L.blurb),
            e('span', {className:'small num'}, paid ? 'Premium' : !open ? 'Pass level ' + (L.n - 1) + ' with 7 or more right to unlock' : best[L.n] ? '★ High score: ' + fmtN(best[L.n]) : 'No high score yet'))));
    })),
    e('p', {className:'note'}, 'Answers use standard rounding rules shown with each question. Always follow your facility’s policies and double-check high-alert medicines with a second nurse.'));
  }
}
