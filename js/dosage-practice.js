/* RNJoy Prep: Dosage Math Arcade, Practice mode. Endless problems built from templates with random, realistic numbers.
 * Each problem type has 3 difficulty levels. 3 right in a row moves that type up a level; 2 misses in a row moves it down.
 * Every template's answer key is checked by tests/dosage-maths-test.js (run tests/run-dosage-tests.command). */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 25000); }, 2000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

/* ================= PROBLEM BUILDING ================= */
function fmtP(x){ return (+x).toLocaleString('en-US', {maximumFractionDigits:6}); }   /* commas, no trailing zeros, keeps the leading zero */
function mlDp(raw){ return raw < 1 ? 2 : 1; }   /* volumes: under 1 mL to hundredths, 1 mL or more to tenths */
function kgOf(lb){ return rnd(lb / 2.2, 1); }
function per(n, unit){ return fmtP(n) + ' ' + unit; }
var ROUND_TXT_P = {0:'Round to the nearest whole number.', 1:'Round to the nearest tenth (one decimal place).', 2:'Round to the nearest hundredth (two decimal places).'};
var DA_INTRO = 'Dimensional analysis: start with what you know, then multiply by factors that cancel every unit except the one you want.';

/* The rounding rule shown after each answer, with the reason. */
function pracRule(unit, dp){
  if (unit === 'tablets' || unit === 'capsules') return 'Give whole tablets, or half tablets only if they’re scored. Never round a tablet dose: if the answer isn’t a whole or half tablet, recheck your maths and the order. More than 3 tablets for one dose is a warning sign: check again.';
  if (unit === 'mL') return dp === 2 ? 'Under 1 mL: round to the nearest hundredth (two decimal places) and measure it in a 1 mL syringe.' : '1 mL or more: round to the nearest tenth (one decimal place), which a 3 mL syringe or oral syringe can measure.';
  if (unit === 'mL/h') return dp === 0 ? 'IV pump rate: round to the nearest whole mL/h (some pumps take tenths, so follow your facility).' : 'High-alert or titrated infusion: round to the nearest tenth of a mL/h, because these pumps take tenths and small changes matter.';
  if (unit === 'gtt/min') return 'Drops can’t be split: round to the nearest whole drop per minute.';
  if (unit === 'kg' || unit === 'lb') return 'Weight: round to the nearest tenth. In a dose problem, round the weight first, then keep the full numbers until the final answer.';
  if (dp == null) return 'No rounding needed: the answer is exact.';
  return ROUND_TXT_P[dp].replace('Round', 'Round the final answer') + ' Keep the full numbers in the middle steps and round only at the end.';
}
var SAFETY_ALL = ['No trailing zeros: write 5 mg, never 5.0 mg (it can be misread as 50 mg).', 'Always a leading zero: write 0.5 mg, never .5 mg (it can be misread as 5 mg).'];
var SAFETY_TYPE = {
  conv:'Write “mcg”, never “µg”, which can be misread as “mg”: a 1,000-fold error.',
  tabs:'Check that the tablet is scored before you split it, and never split or crush extended-release tablets.',
  liquid:'Use an oral syringe for oral liquids, never a household spoon or an IV syringe.',
  ivrate:'Check the pump rate against the order and the bag label at the start of every shift and with every new bag.',
  drip:'Count gravity drips for a full minute and recheck them often, because the rate changes as the client moves.',
  weight:'Use the weight in kg recorded today, and check the dose against the safe range before you give it.',
  peds:'Children’s doses must fall inside the safe range for their weight. If not, hold the dose and contact the provider.',
  heparin:'Heparin is a high-alert medicine: have a second nurse independently check the order, the calculation and the pump settings.',
  recon:'Label a mixed vial with the date, time, concentration and your initials, and use the total volume (not just the diluent) to find the concentration.',
  insulin:'IV insulin is regular insulin only and is high-alert: have a second nurse check the order, the bag and the pump, check glucose hourly, and check potassium first (insulin is held if it is below 3.5 mEq/L).',
  titrate:'Titrate only within the ordered range and steps, watch blood pressure and heart rate closely, and have a second nurse check high-alert drips.'
};

/* p: {type, f, q, unit, raw, dp, steps, roundNote} → a problem. f names the formula the tests use to check the answer. */
function P(o){
  var ans = o.choices ? o.raw : o.dp == null ? rnd(o.raw, 6) : rnd(o.raw, o.dp);
  var steps = [DA_INTRO].concat(o.steps);
  if (!o.choices && o.dp != null && Math.abs(rnd(o.raw, 6) - ans) > 1e-9) steps.push('Rounded: ' + fmtP(ans) + ' ' + unitFor(ans, o.unit));
  return {type:o.type, f:o.f, q:o.q, unit:o.unit, raw:o.raw, ans:ans, dp:o.dp, choices:o.choices || null, steps:steps,
    rule:o.choices ? 'Compare the ordered dose with the safe range in the same units (mg/kg/day here), using the weight rounded to the nearest tenth.' : pracRule(o.unit, o.dp),
    safety:SAFETY_ALL.concat([SAFETY_TYPE[o.type]], o.notes || [])};
}
function long(x){ return fmtP(rnd(x, 4)); }   /* an unrounded middle value, cut to 4 decimal places for display */

/* ================= TEMPLATES ================= */
var PRAC_TYPES = [
  {id:'conv', name:'Unit conversions'}, {id:'tabs', name:'Tablets'}, {id:'liquid', name:'Liquids and injections'},
  {id:'ivrate', name:'IV rates (mL/h)'}, {id:'drip', name:'Drip rates (gtt/min)'}, {id:'weight', name:'Weight-based doses'},
  {id:'peds', name:'Pediatric safe-dose ranges'}, {id:'heparin', name:'Heparin'}, {id:'recon', name:'Reconstitution'}, {id:'titrate', name:'Titrations (mcg/kg/min)'},
  {id:'insulin', name:'Insulin drips'}
];
var PRAC_LVL = ['', 'Warm-up', 'Standard', 'Challenge'];

function convSimple(x, from, to, mult){
  var raw = mult ? x * 1000 : x / 1000;
  return P({type:'conv', f:mult ? 'mul1000' : 'div1000', q:'Convert ' + per(x, from) + ' to ' + to + '.', unit:to, raw:raw, dp:null,
    steps:[per(x, from) + ' × (' + (mult ? '1,000 ' + to + ' ÷ 1 ' + from : '1 ' + to + ' ÷ 1,000 ' + from) + ') = ' + per(raw, to), mult ? 'Bigger unit to smaller unit: the number gets bigger (decimal point 3 places right).' : 'Smaller unit to bigger unit: the number gets smaller (decimal point 3 places left).']});
}
var UNIT_WORD = {g:'grams', mg:'milligrams', mcg:'micrograms (mcg)', L:'liters', mL:'milliliters'};
function convSimpleQ(x, from, to, mult){ var p = convSimple(x, from, to, mult); p.q = 'Convert ' + per(x, from) + ' to ' + UNIT_WORD[to] + '.'; return p; }

var PRAC = {
  conv:[
    [ function(){ return convSimpleQ(choice([125,250,500,750,1500,2500]), 'mg', 'g', false); },
      function(){ return convSimpleQ(choice([0.1,0.25,0.5,0.75,1.5,2]), 'g', 'mg', true); },
      function(){ return convSimpleQ(choice([50,125,250,500,750,1500]), 'mcg', 'mg', false); },
      function(){ return convSimpleQ(choice([0.05,0.1,0.125,0.25,0.4,0.5]), 'mg', 'mcg', true); },
      function(){ return convSimpleQ(choice([0.25,0.5,0.75,1.5,2,2.5]), 'L', 'mL', true); },
      function(){ return convSimpleQ(choice([250,500,750,1500,2000,3000]), 'mL', 'L', false); } ],
    [ function(){ var lb = rint(88, 300), raw = lb / 2.2;
        return P({type:'conv', f:'lb2kg', q:'A client weighs ' + lb + ' lb. What is their weight in kg?', unit:'kg', raw:raw, dp:1,
          steps:[lb + ' lb × (1 kg ÷ 2.2 lb) = ' + long(raw) + ' kg']}); },
      function(){ var kg = rint(3, 120) + choice([0, 0.5]), raw = kg * 2.2;
        return P({type:'conv', f:'kg2lb', q:'A client weighs ' + fmtP(kg) + ' kg. What is their weight in lb?', unit:'lb', raw:raw, dp:1,
          steps:[fmtP(kg) + ' kg × (2.2 lb ÷ 1 kg) = ' + long(raw) + ' lb']}); },
      function(){ var h = choice([['teaspoons','tsp',5,[0.5,1,1.5,2,3]],['tablespoons','tbsp',15,[0.5,1,2,3]],['fluid ounces','oz',30,[0.5,1,2,4,6,8]]]), x = choice(h[3]), raw = x * h[2];
        return P({type:'conv', f:'mul' + h[2], q:'A client drinks or is given ' + fmtP(x) + ' ' + (x === 1 ? h[0].replace(/s$/, '') : h[0]) + '. How many mL is that?', unit:'mL', raw:raw, dp:null,
          steps:[fmtP(x) + ' ' + h[1] + ' × (' + h[2] + ' mL ÷ 1 ' + h[1] + ') = ' + per(raw, 'mL')], notes:h[1] === 'oz' ? ['Nursing texts use 1 fluid ounce = 30 mL for intake and output (the exact value is about 29.6 mL).'] : []}); },
      function(){ var x = choice([0.0001,0.0002,0.00025,0.0005,0.001]), raw = x * 1000000;
        return P({type:'conv', f:'mul1000000', q:'Convert ' + per(x, 'g') + ' to micrograms (mcg).', unit:'mcg', raw:raw, dp:null,
          steps:[per(x, 'g') + ' × (1,000 mg ÷ 1 g) × (1,000 mcg ÷ 1 mg) = ' + per(raw, 'mcg'), 'Two steps of 1,000: g to mg, then mg to mcg.']}); } ],
    [ function(){ var lb = rint(4, 11), oz = rint(1, 15), totLb = lb + oz / 16, raw = totLb / 2.2;
        return P({type:'conv', f:'lboz2kg', q:'A newborn weighs ' + lb + ' lb ' + oz + ' oz. What is the weight in kg?', unit:'kg', raw:raw, dp:1,
          steps:['Ounces to pounds: ' + oz + ' oz × (1 lb ÷ 16 oz) = ' + long(oz / 16) + ' lb, so the weight is ' + long(totLb) + ' lb', long(totLb) + ' lb × (1 kg ÷ 2.2 lb) = ' + long(raw) + ' kg']}); },
      function(){ var R = choice([75,100,125,150]), H = choice([8,12,24]), raw = R * H / 1000;
        return P({type:'conv', f:'mlh2L', q:'An IV runs at ' + R + ' mL/h for ' + H + ' hours. How many liters is that?', unit:'L', raw:raw, dp:null,
          steps:[R + ' mL/h × ' + H + ' h × (1 L ÷ 1,000 mL) = ' + per(raw, 'L')]}); },
      function(){ var X = choice([5,10,15,20,25,50]), raw = X * 60 / 1000;
        return P({type:'conv', f:'mcgmin2mgh', q:'A drip delivers ' + X + ' mcg/min. How many mg is that per hour?', unit:'mg/h', raw:raw, dp:null,
          steps:[X + ' mcg/min × (60 min ÷ 1 h) × (1 mg ÷ 1,000 mcg) = ' + per(raw, 'mg/h')]}); } ]
  ],

  tabs:[
    [ function(){ var t = choice(TABS), H = choice(t[1]), k = choice([1,2]), D = H * k;
        return P({type:'tabs', f:'div', q:'Ordered: ' + t[0] + ' ' + per(D, 'mg') + ' PO. Available: ' + per(H, 'mg') + ' tablets. How many tablets will you give?', unit:'tablets', raw:k, dp:null,
          steps:[per(D, 'mg') + ' × (1 tablet ÷ ' + per(H, 'mg') + ') = ' + fmtP(k) + ' ' + unitFor(k, 'tablets')]}); } ],
    [ function(){ var t = choice([['metoprolol',[25,50]],['furosemide',[20,40]],['prednisone',[10,20]],['lisinopril',[10,20]]]), H = choice(t[1]), k = choice([0.5,1.5]), D = H * k;
        return P({type:'tabs', f:'div', q:'Ordered: ' + t[0] + ' ' + per(D, 'mg') + ' PO. Available: ' + per(H, 'mg') + ' scored tablets. How many tablets will you give?', unit:'tablets', raw:k, dp:null,
          steps:[per(D, 'mg') + ' × (1 tablet ÷ ' + per(H, 'mg') + ') = ' + fmtP(k) + ' ' + unitFor(k, 'tablets'), 'A half tablet is fine here because the tablets are scored.']}); },
      function(){ var t = choice(FORMULA_TABS), H = choice(t[2]), k = choice([1,2]), Dbig = H * k / 1000;
        return P({type:'tabs', f:'div_x1000', q:'Ordered: ' + t[0] + ' ' + per(Dbig, t[3]) + ' PO. Available: ' + per(H, t[1]) + ' ' + t[4] + '. How many ' + t[4] + ' will you give?', unit:t[4], raw:k, dp:null,
          steps:['Convert first so both doses use the same unit.', per(Dbig, t[3]) + ' × (1,000 ' + t[1] + ' ÷ 1 ' + t[3] + ') × (1 ' + t[4].slice(0, -1) + ' ÷ ' + per(H, t[1]) + ') = ' + fmtP(k) + ' ' + unitFor(k, t[4])]}); } ],
    [ function(){ var t = choice(RNJOY.PRAC_DIVIDED), k = choice([1,2]), n = t[2], daily = t[1] * k * n;
        return P({type:'tabs', f:'divdiv', q:'Ordered: ' + t[0] + ' ' + per(daily, 'mg') + ' PO per day, given in ' + n + ' equal doses. Available: ' + per(t[1], 'mg') + ' tablets. How many tablets per dose?', unit:'tablets', raw:k, dp:null,
          steps:['Dose each time: ' + per(daily, 'mg') + ' ÷ ' + n + ' doses = ' + per(daily / n, 'mg'), per(daily / n, 'mg') + ' × (1 tablet ÷ ' + per(t[1], 'mg') + ') = ' + fmtP(k) + ' ' + unitFor(k, 'tablets')]}); },
      function(){ var t = choice([['metformin',500,2,'tablets',[1,2]],['amoxicillin',500,3,'capsules',[1]],['amoxicillin',250,3,'capsules',[1,2]]]), k = choice(t[4]), dailyG = t[1] * k * t[2] / 1000;
        return P({type:'tabs', f:'divdiv_x1000', q:'Ordered: ' + t[0] + ' ' + per(dailyG, 'g') + ' PO per day, given in ' + t[2] + ' equal doses. Available: ' + per(t[1], 'mg') + ' ' + t[3] + '. How many ' + t[3] + ' per dose?', unit:t[3], raw:k, dp:null,
          steps:['Grams to mg: ' + per(dailyG, 'g') + ' × (1,000 mg ÷ 1 g) = ' + per(dailyG * 1000, 'mg') + ' per day', 'Each dose: ' + per(dailyG * 1000, 'mg') + ' ÷ ' + t[2] + ' = ' + per(dailyG * 1000 / t[2], 'mg'), per(dailyG * 1000 / t[2], 'mg') + ' × (1 ' + t[3].slice(0, -1) + ' ÷ ' + per(t[1], 'mg') + ') = ' + fmtP(k) + ' ' + unitFor(k, t[3])]}); } ]
  ],

  liquid:[
    [ function(){ var l = choice(LIQS), m = choice(l[4]), D = rnd(l[1] * m / l[2], 4), raw = D / l[1] * l[2];
        return P({type:'liquid', f:'dhq', q:'Ordered: ' + l[0] + ' ' + per(D, l[3]) + ' PO. Available: ' + per(l[1], l[3]) + ' per ' + l[2] + ' mL. How many mL will you give?', unit:'mL', raw:raw, dp:mlDp(raw),
          steps:[per(D, l[3]) + ' × (' + l[2] + ' mL ÷ ' + per(l[1], l[3]) + ') = ' + long(raw) + ' mL']}); },
      function(){ var j = choice(INJS), D = choice(j[4]), raw = D / j[1];
        return P({type:'liquid', f:'dh', q:'Ordered: ' + j[0] + ' ' + per(D, j[2]) + ' ' + j[3] + '. Available: ' + per(j[1], j[2]) + ' per mL. How many mL will you give?', unit:'mL', raw:raw, dp:mlDp(raw),
          steps:[per(D, j[2]) + ' × (1 mL ÷ ' + per(j[1], j[2]) + ') = ' + long(raw) + ' mL']}); } ],
    [ function(){ var lst = Math.random() < 0.5 ? FORMULA_INJS : FORMULA_LIQS, d = choice(lst), D = choice(d[5]), raw = D / d[1] * d[2];
        return P({type:'liquid', f:'dhq', q:'Ordered: ' + d[0] + ' ' + per(D, d[3]) + ' ' + d[4] + '. Available: ' + per(d[1], d[3]) + ' in ' + d[2] + ' mL. How many mL will you give?', unit:'mL', raw:raw, dp:mlDp(raw),
          steps:[per(D, d[3]) + ' × (' + d[2] + ' mL ÷ ' + per(d[1], d[3]) + ') = ' + long(raw) + ' mL']}); } ],
    [ function(){ var j = choice(RNJOY.PRAC_SMALL_INJ), D = choice(j[4]), conv = j[3] !== j[2], raw = conv ? D / 1000 / j[1] : D / j[1];
        return P({type:'liquid', f:conv ? 'dh_div1000' : 'dh', q:'Ordered: ' + j[0] + ' ' + per(D, j[3]) + ' ' + j[5] + '. Available: ' + per(j[1], j[2]) + ' per mL. How many mL will you give?', unit:'mL', raw:raw, dp:mlDp(raw),
          steps:conv ? [per(D, j[3]) + ' × (1 ' + j[2] + ' ÷ 1,000 ' + j[3] + ') × (1 mL ÷ ' + per(j[1], j[2]) + ') = ' + long(raw) + ' mL'] : [per(D, j[3]) + ' × (1 mL ÷ ' + per(j[1], j[2]) + ') = ' + long(raw) + ' mL'],
          notes:raw < 1 ? ['Doses under 1 mL go in a 1 mL syringe marked in hundredths.'] : []}); } ]
  ],

  ivrate:[
    [ function(){ var p = choice([[1000,4],[1000,5],[1000,8],[1000,10],[500,4],[500,5],[500,10],[250,2],[250,5],[100,1],[100,2],[1200,12]]), fl = choice(['0.9% sodium chloride','lactated Ringer’s']), raw = p[0] / p[1];
        return P({type:'ivrate', f:'div', q:'Infuse ' + per(p[0], 'mL') + ' of ' + fl + ' over ' + p[1] + ' hour' + (p[1] === 1 ? '' : 's') + ' on an IV pump. What rate will you set?', unit:'mL/h', raw:raw, dp:0,
          steps:[per(p[0], 'mL') + ' ÷ ' + p[1] + ' h = ' + long(raw) + ' mL/h']}); } ],
    [ function(){ var V = choice([250,500,750,1000,1200]), T = choice([3,6,7,9,12]), raw = V / T;
        return P({type:'ivrate', f:'div', q:'Infuse ' + per(V, 'mL') + ' of 0.9% sodium chloride over ' + T + ' hours on an IV pump. What rate will you set?', unit:'mL/h', raw:raw, dp:0,
          steps:[per(V, 'mL') + ' ÷ ' + T + ' h = ' + long(raw) + ' mL/h']}); },
      function(){ var p = choice([[100,30],[50,30],[250,90],[100,60],[150,45],[50,20],[100,40],[250,120],[50,15]]), raw = p[0] / p[1] * 60;
        return P({type:'ivrate', f:'divmin', q:'An IV antibiotic of ' + p[0] + ' mL must run over ' + p[1] + ' minutes on a pump. What rate in mL/h?', unit:'mL/h', raw:raw, dp:0,
          steps:[p[0] + ' mL ÷ ' + p[1] + ' min × (60 min ÷ 1 h) = ' + long(raw) + ' mL/h']}); } ],
    [ function(){ var T = choice([8,10,12]), t = rint(2, T - 3), ordered = 1000 / T, inf = Math.round(ordered * t * (0.6 + Math.random() * 0.3) / 50) * 50, raw = (1000 - inf) / (T - t);
        return P({type:'ivrate', f:'recalc', q:'A 1,000 mL bag was ordered over ' + T + ' hours. After ' + t + ' hours, only ' + inf + ' mL has infused. The provider asks you to finish it on time. What new rate will you set?', unit:'mL/h', raw:raw, dp:0,
          steps:['Volume left: 1,000 mL − ' + inf + ' mL = ' + (1000 - inf) + ' mL', 'Time left: ' + T + ' h − ' + t + ' h = ' + (T - t) + ' h', (1000 - inf) + ' mL ÷ ' + (T - t) + ' h = ' + long(raw) + ' mL/h'],
          notes:['Don’t speed up an IV to catch up on your own: check the client’s fluid status and get an order, especially for older adults and clients with heart or kidney problems.']}); },
      function(){ var d = choice(RNJOY.PRAC_PER_MIN), dose = choice(d[3]), conc = d[1] / d[2], raw = dose * 60 / conc;
        return P({type:'ivrate', f:'permin', q:'Ordered: ' + d[0] + ' ' + per(dose, 'mg/min') + ' IV. The bag contains ' + per(d[1], 'mg') + ' in ' + d[2] + ' mL. What rate in mL/h?', unit:'mL/h', raw:raw, dp:1,
          steps:[per(dose, 'mg/min') + ' × (60 min ÷ 1 h) × (' + d[2] + ' mL ÷ ' + per(d[1], 'mg') + ') = ' + long(raw) + ' mL/h']}); },
      function(){ var V = choice([250,500,1000]), R = choice([75,80,100,125,150]), raw = V / R;
        return P({type:'ivrate', f:'div', q:'An IV of ' + per(V, 'mL') + ' is running at ' + R + ' mL/h. How many hours will it take to finish?', unit:'hours', raw:raw, dp:1,
          steps:[per(V, 'mL') + ' × (1 h ÷ ' + R + ' mL) = ' + long(raw) + ' h']}); } ]
  ],

  drip:[
    [ function(){ var DF = choice([10,15,20,60]), step = {10:6, 15:4, 20:3, 60:1}[DF], R = step * rint(Math.ceil(30 / step), Math.floor(150 / step)), raw = R * DF / 60;
        return P({type:'drip', f:'mlh2gtt', q:'Run an IV at ' + R + ' mL/h by gravity, using tubing with a drop factor of ' + DF + ' gtt/mL. How many drops per minute?', unit:'gtt/min', raw:raw, dp:0,
          steps:[R + ' mL/h × (' + DF + ' gtt ÷ 1 mL) × (1 h ÷ 60 min) = ' + long(raw) + ' gtt/min'].concat(DF === 60 ? ['Shortcut: with microdrip (60 gtt/mL) tubing, gtt/min always equals mL/h.'] : [])}); } ],
    [ function(){ var V = choice([250,500,1000]), T = choice([4,6,8,10,12]), DF = choice([10,15,20]), raw = V * DF / (T * 60);
        return P({type:'drip', f:'gttH', q:'Infuse ' + per(V, 'mL') + ' over ' + T + ' hours by gravity. The drop factor is ' + DF + ' gtt/mL. How many drops per minute?', unit:'gtt/min', raw:raw, dp:0,
          steps:[per(V, 'mL') + ' ÷ ' + T + ' h × (' + DF + ' gtt ÷ 1 mL) × (1 h ÷ 60 min) = ' + long(raw) + ' gtt/min']}); },
      function(){ var V = choice([50,100,250]), M = choice([20,30,45,60]), DF = choice([10,15,20,60]), raw = V * DF / M;
        return P({type:'drip', f:'gttM', q:'Infuse ' + V + ' mL over ' + M + ' minutes by gravity, using tubing with a drop factor of ' + DF + ' gtt/mL. How many drops per minute?', unit:'gtt/min', raw:raw, dp:0,
          steps:[V + ' mL ÷ ' + M + ' min × (' + DF + ' gtt ÷ 1 mL) = ' + long(raw) + ' gtt/min']}); } ],
    [ function(){ var L = choice([0.5,1,1.5,2]), T = choice([6,8,10,12,24]), DF = choice([10,15,20]), raw = L * 1000 * DF / (T * 60);
        return P({type:'drip', f:'gttL', q:'Infuse ' + per(L, 'L') + ' over ' + T + ' hours by gravity. The drop factor is ' + DF + ' gtt/mL. How many drops per minute?', unit:'gtt/min', raw:raw, dp:0,
          steps:[per(L, 'L') + ' × (1,000 mL ÷ 1 L) = ' + per(L * 1000, 'mL'), per(L * 1000, 'mL') + ' ÷ ' + (T * 60) + ' min (' + T + ' h × 60) × (' + DF + ' gtt ÷ 1 mL) = ' + long(raw) + ' gtt/min']}); },
      function(){ var V = choice([250,500,1000]), H = choice([1,2,3,5]), M = choice([15,30,45]), DF = choice([10,15,20]), min = H * 60 + M, raw = V * DF / min;
        return P({type:'drip', f:'gttHM', q:'Infuse ' + per(V, 'mL') + ' over ' + H + ' hour' + (H === 1 ? '' : 's') + ' ' + M + ' minutes by gravity. The drop factor is ' + DF + ' gtt/mL. How many drops per minute?', unit:'gtt/min', raw:raw, dp:0,
          steps:['Time in minutes: ' + H + ' h × 60 + ' + M + ' min = ' + min + ' min', per(V, 'mL') + ' ÷ ' + min + ' min × (' + DF + ' gtt ÷ 1 mL) = ' + long(raw) + ' gtt/min']}); },
      function(){ var R = rint(55, 175), DF = choice([10,15,20]), raw = R * DF / 60;
        return P({type:'drip', f:'mlh2gtt', q:'An order says ' + R + ' mL/h, but no pump is available, so you run it by gravity with ' + DF + ' gtt/mL tubing. How many drops per minute?', unit:'gtt/min', raw:raw, dp:0,
          steps:[R + ' mL/h × (' + DF + ' gtt ÷ 1 mL) × (1 h ÷ 60 min) = ' + long(raw) + ' gtt/min']}); } ]
  ],

  weight:[
    [ function(){ var child = Math.random() < 0.4, d = choice(child ? WB_CHILD : WB_ADULT), W = child ? rint(8, 30) : rint(50, 110), raw = d[1] * W;
        return P({type:'weight', f:'mul', q:'Ordered: ' + d[0] + ' ' + d[1] + ' mg/kg. The ' + (child ? 'child' : 'client') + ' weighs ' + W + ' kg. What dose in mg?', unit:'mg', raw:raw, dp:0,
          steps:[d[1] + ' mg/kg × ' + W + ' kg = ' + per(raw, 'mg')]}); } ],
    [ function(){ var d = choice(WB_ADULT), lb = rint(110, 240), kg = kgOf(lb), raw = d[1] * kg;
        return P({type:'weight', f:'mul_lb', q:'Ordered: ' + d[0] + ' ' + d[1] + ' mg/kg. The client weighs ' + lb + ' lb. What dose in mg? (Round the weight to the nearest tenth of a kg first.)', unit:'mg', raw:raw, dp:0,
          steps:[lb + ' lb × (1 kg ÷ 2.2 lb) = ' + long(lb / 2.2) + ', rounded to ' + fmtP(kg) + ' kg', d[1] + ' mg/kg × ' + fmtP(kg) + ' kg = ' + long(raw) + ' mg']}); },
      function(){ var p = choice(PEDS_RANGES), rate = pedsRate(p), W = rint(8, 30), every = 24 / p[3], raw = rate * W / p[3];
        return P({type:'weight', f:'perdose', q:'Ordered: ' + p[0] + ' ' + rate + ' mg/kg/day PO, divided every ' + every + ' hours. The child weighs ' + W + ' kg. How many mg per dose?', unit:'mg', raw:raw, dp:0,
          steps:[rate + ' mg/kg/day × ' + W + ' kg = ' + per(rate * W, 'mg') + ' per day', 'Every ' + every + ' hours is ' + p[3] + ' doses a day: ' + per(rate * W, 'mg') + ' ÷ ' + p[3] + ' = ' + long(raw) + ' mg per dose']}); } ],
    [ function(){ var d = choice(RNJOY.PRAC_WB_VOL), adult = d[6], kgMax = d[0] === 'ondansetron' ? 26 : 30, lb = adult ? rint(110, 280) : rint(11, Math.floor(kgMax * 2.2)), kg = kgOf(lb), dose = d[1] * kg, raw = dose / d[3] * d[4];
        return P({type:'weight', f:'wbvol_lb', q:'Ordered: ' + d[0] + ' ' + per(d[1], d[2] + '/kg') + ' ' + d[5] + '. The ' + (adult ? 'client' : 'child') + ' weighs ' + lb + ' lb. Available: ' + per(d[3], d[2]) + ' per ' + (d[4] === 1 ? 'mL' : d[4] + ' mL') + '. How many mL will you give? (Round the weight to the nearest tenth of a kg first.)', unit:'mL', raw:raw, dp:mlDp(raw),
          steps:[lb + ' lb × (1 kg ÷ 2.2 lb) = ' + long(lb / 2.2) + ', rounded to ' + fmtP(kg) + ' kg', fmtP(kg) + ' kg × ' + per(d[1], d[2] + '/kg') + ' × (' + d[4] + ' mL ÷ ' + per(d[3], d[2]) + ') = ' + long(raw) + ' mL', 'The dose itself is ' + long(dose) + ' ' + d[2] + '. Keep the full number and round only the final volume.']}); },
      function(){ var d = choice([['ibuprofen',10,400,'PO'],['acetaminophen',15,1000,'PO'],['ondansetron',0.15,4,'IV']]), W = d[0] === 'acetaminophen' ? rint(30, 85) : rint(15, 50), calc = d[1] * W, raw = Math.min(calc, d[2]);
        return P({type:'weight', f:'wbcap', q:'Ordered: ' + d[0] + ' ' + d[1] + ' mg/kg ' + d[3] + ', not to exceed ' + per(d[2], 'mg') + ' per dose. The client weighs ' + W + ' kg. What dose in mg will you give?', unit:'mg', raw:raw, dp:d[1] < 1 ? 1 : 0,
          steps:[d[1] + ' mg/kg × ' + W + ' kg = ' + long(calc) + ' mg', calc > d[2] ? 'That is more than the ' + per(d[2], 'mg') + ' maximum, so give the maximum: ' + per(d[2], 'mg') + '.' : 'That is within the ' + per(d[2], 'mg') + ' maximum, so give the calculated dose.']}); } ]
  ],

  peds:[
    [ function(){ var p = choice(PEDS_RANGES), W = rint(6, 30), hi = Math.random() < 0.5, raw = (hi ? p[2] : p[1]) * W;
        return P({type:'peds', f:hi ? 'safeHi' : 'safeLo', q:'The safe range for ' + p[0] + ' is ' + p[1] + '–' + p[2] + ' mg/kg/day. The child weighs ' + W + ' kg. What is the ' + (hi ? 'highest' : 'lowest') + ' safe daily dose in mg?', unit:'mg/day', raw:raw, dp:0,
          steps:['Lowest: ' + p[1] + ' mg/kg/day × ' + W + ' kg = ' + per(p[1] * W, 'mg') + ' per day', 'Highest: ' + p[2] + ' mg/kg/day × ' + W + ' kg = ' + per(p[2] * W, 'mg') + ' per day']}); } ],
    [ function(){ var p = choice(PEDS_RANGES), every = 24 / p[3], lb = rint(15, 66), kg = kgOf(lb), raw = p[2] * kg / p[3];
        return P({type:'peds', f:'safeHiDose_lb', q:'The safe range for ' + p[0] + ' is ' + p[1] + '–' + p[2] + ' mg/kg/day, divided every ' + every + ' hours. The child weighs ' + lb + ' lb. What is the highest safe single dose in mg? (Round the weight to the nearest tenth of a kg first.)', unit:'mg', raw:raw, dp:1,
          steps:[lb + ' lb × (1 kg ÷ 2.2 lb) = ' + long(lb / 2.2) + ', rounded to ' + fmtP(kg) + ' kg', 'Highest daily dose: ' + p[2] + ' mg/kg/day × ' + fmtP(kg) + ' kg = ' + long(p[2] * kg) + ' mg', 'Every ' + every + ' hours is ' + p[3] + ' doses a day: ' + long(p[2] * kg) + ' mg ÷ ' + p[3] + ' = ' + long(raw) + ' mg per dose']}); },
      function(){ var p = choice(PEDS_RANGES), W = rint(8, 30), D = pedsOrder(p, W), every = 24 / p[3], raw = D * p[3] / W;
        return P({type:'peds', f:'mgkgday', q:'Ordered: ' + p[0] + ' ' + fmtP(D) + ' mg PO every ' + every + ' hours. The child weighs ' + W + ' kg. What is the ordered dose in mg/kg/day?', unit:'mg/kg/day', raw:raw, dp:1,
          steps:['Every ' + every + ' hours is ' + p[3] + ' doses a day: ' + fmtP(D) + ' mg × ' + p[3] + ' = ' + per(D * p[3], 'mg') + ' per day', per(D * p[3], 'mg') + ' ÷ ' + W + ' kg = ' + long(raw) + ' mg/kg/day', pedsVerdict(p, W, D, true)]}); } ],
    [ pracVerdict,
      function(){ var p = choice(PEDS_RANGES), rate = pedsRate(p), W = rint(8, 30), every = 24 / p[3], dose = rate * W / p[3], raw = dose / p[4] * p[5];
        return P({type:'peds', f:'pedsml', q:'Ordered: ' + p[0] + ' ' + rate + ' mg/kg/day PO, divided every ' + every + ' hours. The child weighs ' + W + ' kg. Available: ' + p[4] + ' mg per ' + p[5] + ' mL. How many mL per dose?', unit:'mL', raw:raw, dp:mlDp(raw),
          steps:[rate + ' mg/kg/day × ' + W + ' kg ÷ ' + p[3] + ' doses = ' + long(dose) + ' mg per dose', long(dose) + ' mg × (' + p[5] + ' mL ÷ ' + p[4] + ' mg) = ' + long(raw) + ' mL', 'The order (' + rate + ' mg/kg/day) is inside the usual ' + p[1] + '–' + p[2] + ' mg/kg/day range, so it is safe to give.']}); } ]
  ],

  heparin:[
    [ function(){ var U = rint(8, 32) * 50, bag = choice([[25000,250],[25000,500]]), conc = bag[0] / bag[1], raw = U / conc;
        return P({type:'heparin', f:'heprate', q:'Ordered: heparin ' + per(U, 'units/h') + ' IV. The bag contains ' + per(bag[0], 'units') + ' in ' + bag[1] + ' mL. What rate in mL/h?', unit:'mL/h', raw:raw, dp:1,
          steps:[per(U, 'units/h') + ' × (' + bag[1] + ' mL ÷ ' + per(bag[0], 'units') + ') = ' + long(raw) + ' mL/h']}); },
      function(){ var v = choice([5000,10000]), D = choice([5000,7500]), raw = D / v;
        return P({type:'heparin', f:'dh', q:'Ordered: heparin ' + per(D, 'units') + ' subcut. Available: ' + per(v, 'units') + ' per mL. How many mL will you give?', unit:'mL', raw:raw, dp:mlDp(raw),
          steps:[per(D, 'units') + ' × (1 mL ÷ ' + per(v, 'units') + ') = ' + long(raw) + ' mL']}); } ],
    [ function(){ var b = choice([60,70,80]), W = rint(50, 120), raw = b * W;
        return P({type:'heparin', f:'mul', q:'Ordered: heparin bolus ' + b + ' units/kg IV. The client weighs ' + W + ' kg. How many units will you give?', unit:'units', raw:raw, dp:0,
          steps:[b + ' units/kg × ' + W + ' kg = ' + per(raw, 'units')], notes:['Some protocols round the bolus to the nearest 100 units and cap it: follow yours.']}); },
      function(){ var b = choice([60,70,80]), W = rint(50, 120), raw = b * W / 5000;
        return P({type:'heparin', f:'bolusml', q:'Ordered: heparin bolus ' + b + ' units/kg IV. The client weighs ' + W + ' kg. Available: 5,000 units per mL. How many mL will you give?', unit:'mL', raw:raw, dp:mlDp(raw),
          steps:[W + ' kg × ' + b + ' units/kg × (1 mL ÷ 5,000 units) = ' + long(raw) + ' mL']}); },
      function(){ var r = choice([12,14,15,18]), W = rint(50, 120), bag = choice([[25000,250],[25000,500]]), raw = r * W / (bag[0] / bag[1]);
        return P({type:'heparin', f:'hepwb', q:'Ordered: heparin ' + r + ' units/kg/h IV. The client weighs ' + W + ' kg. The bag contains ' + per(bag[0], 'units') + ' in ' + bag[1] + ' mL. What rate in mL/h?', unit:'mL/h', raw:raw, dp:1,
          steps:[r + ' units/kg/h × ' + W + ' kg = ' + per(r * W, 'units/h'), per(r * W, 'units/h') + ' × (' + bag[1] + ' mL ÷ ' + per(bag[0], 'units') + ') = ' + long(raw) + ' mL/h']}); } ],
    [ function(){ var W = rint(50, 120), R = choice([14,16,18,20]), C = choice([1,2,3]), up = Math.random() < 0.5, bag = choice([[25000,250],[25000,500]]), nr = up ? R + C : R - C, raw = nr * W / (bag[0] / bag[1]);
        return P({type:'heparin', f:up ? 'hepadj_up' : 'hepadj_down', q:'A client who weighs ' + W + ' kg is on heparin at ' + R + ' units/kg/h. The bag contains ' + per(bag[0], 'units') + ' in ' + bag[1] + ' mL. The aPTT is ' + (up ? 'below' : 'above') + ' the goal range. Per the protocol in this question, ' + (up ? 'increase' : 'decrease') + ' the rate by ' + C + ' units/kg/h. What is the new rate in mL/h?', unit:'mL/h', raw:raw, dp:1,
          steps:['New dose: ' + R + ' ' + (up ? '+ ' : '− ') + C + ' = ' + nr + ' units/kg/h', nr + ' units/kg/h × ' + W + ' kg = ' + per(nr * W, 'units/h'), per(nr * W, 'units/h') + ' × (' + bag[1] + ' mL ÷ ' + per(bag[0], 'units') + ') = ' + long(raw) + ' mL/h'],
          notes:['Real protocols also say when to rebolus, hold or recheck the aPTT (or anti-Xa level). Always use your facility’s protocol.']}); },
      function(){ var bag = choice([[25000,250],[25000,500]]), conc = bag[0] / bag[1], X = rint(16, 80) / 2, raw = X * conc;
        return P({type:'heparin', f:'hepunits', q:'Heparin is running at ' + fmtP(X) + ' mL/h. The bag contains ' + per(bag[0], 'units') + ' in ' + bag[1] + ' mL. How many units per hour is the client getting?', unit:'units/h', raw:raw, dp:0,
          steps:[fmtP(X) + ' mL/h × (' + per(bag[0], 'units') + ' ÷ ' + bag[1] + ' mL) = ' + per(raw, 'units/h')]}); },
      function(){ var r = choice([12,15,18]), lb = rint(120, 260), kg = kgOf(lb), raw = r * kg / 100;
        return P({type:'heparin', f:'hepwb_lb', q:'Ordered: heparin ' + r + ' units/kg/h IV. The client weighs ' + lb + ' lb. The bag contains 25,000 units in 250 mL. What rate in mL/h? (Round the weight to the nearest tenth of a kg first.)', unit:'mL/h', raw:raw, dp:1,
          steps:[lb + ' lb × (1 kg ÷ 2.2 lb) = ' + long(lb / 2.2) + ', rounded to ' + fmtP(kg) + ' kg', r + ' units/kg/h × ' + fmtP(kg) + ' kg × (250 mL ÷ 25,000 units) = ' + long(raw) + ' mL/h']}); } ]
  ],

  insulin:[
    [ function(){ var b = choice(RNJOY.PRAC_INSULIN_BAGS), U = rint(2, 30) / 2, conc = b[0] / b[1], raw = U / conc;
        return P({type:'insulin', f:'heprate', q:'Ordered: regular insulin ' + per(U, 'units/h') + ' IV. The bag contains ' + per(b[0], 'units') + ' in ' + b[1] + ' mL of 0.9% sodium chloride. What rate in mL/h?', unit:'mL/h', raw:raw, dp:1,
          steps:[per(U, 'units/h') + ' × (' + b[1] + ' mL ÷ ' + per(b[0], 'units') + ') = ' + long(raw) + ' mL/h'].concat(conc === 1 ? ['Shortcut: at 1 unit per mL, the mL/h always equals the units/h.'] : [])}); },
      function(){ var b = choice(RNJOY.PRAC_INSULIN_BAGS), conc = b[0] / b[1], X = rint(2, 24), raw = X * conc;
        return P({type:'insulin', f:'hepunits', q:'An insulin drip is running at ' + X + ' mL/h. The bag contains ' + per(b[0], 'units') + ' of regular insulin in ' + b[1] + ' mL. How many units per hour is the client getting?', unit:'units/h', raw:raw, dp:1,
          steps:[X + ' mL/h × (' + per(b[0], 'units') + ' ÷ ' + b[1] + ' mL) = ' + long(raw) + ' units/h']}); } ],
    [ function(){ var r = choice([0.05,0.1,0.14]), W = rint(45, 120), b = choice(RNJOY.PRAC_INSULIN_BAGS), raw = r * W / (b[0] / b[1]);
        return P({type:'insulin', f:'hepwb', q:'Ordered: regular insulin ' + per(r, 'units/kg/h') + ' IV for diabetic ketoacidosis. The client weighs ' + W + ' kg. The bag contains ' + per(b[0], 'units') + ' in ' + b[1] + ' mL. What rate in mL/h?', unit:'mL/h', raw:raw, dp:1,
          steps:[fmtP(r) + ' units/kg/h × ' + W + ' kg = ' + per(rnd(r * W, 4), 'units/h'), per(rnd(r * W, 4), 'units/h') + ' × (' + b[1] + ' mL ÷ ' + per(b[0], 'units') + ') = ' + long(raw) + ' mL/h']}); },
      function(){ var r = choice([0.1]), W = rint(45, 120), raw = r * W;
        return P({type:'insulin', f:'mul', q:'Ordered: regular insulin bolus ' + per(r, 'units/kg') + ' IV before the drip starts. The client weighs ' + W + ' kg. How many units?', unit:'units', raw:raw, dp:1,
          steps:[fmtP(r) + ' units/kg × ' + W + ' kg = ' + long(raw) + ' units'], notes:['Many protocols now skip the bolus and start the drip at a higher rate: follow yours.']}); },
      function(){ var r = choice([0.1,0.14]), lb = rint(100, 260), kg = kgOf(lb), raw = r * kg;
        return P({type:'insulin', f:'hepwb_lb', q:'Ordered: regular insulin ' + per(r, 'units/kg/h') + ' IV. The client weighs ' + lb + ' lb. The bag contains 100 units in 100 mL. What rate in mL/h? (Round the weight to the nearest tenth of a kg first.)', unit:'mL/h', raw:raw, dp:1,
          steps:[lb + ' lb × (1 kg ÷ 2.2 lb) = ' + long(lb / 2.2) + ', rounded to ' + fmtP(kg) + ' kg', fmtP(r) + ' units/kg/h × ' + fmtP(kg) + ' kg = ' + long(raw) + ' units/h', 'At 1 unit per mL, units/h = mL/h: ' + long(raw) + ' mL/h']}); } ],
    [ function(){ var b = choice(RNJOY.PRAC_INSULIN_BAGS), R = rint(4, 24), G = rint(180, 250), conc = b[0] / b[1], raw = R / 2 / conc;
        return P({type:'insulin', f:'ins_half', q:'An insulin drip is running at ' + per(R, 'units/h') + '. The bag contains ' + per(b[0], 'units') + ' in ' + b[1] + ' mL. The glucose is now ' + G + ' mg/dL. Per the protocol in this question, once glucose is 250 mg/dL or below, halve the insulin rate and start dextrose. What is the new rate in mL/h?', unit:'mL/h', raw:raw, dp:1,
          steps:['New dose: ' + per(R, 'units/h') + ' ÷ 2 = ' + per(R / 2, 'units/h'), per(R / 2, 'units/h') + ' × (' + b[1] + ' mL ÷ ' + per(b[0], 'units') + ') = ' + long(raw) + ' mL/h', 'The insulin keeps running: it is still needed to clear the ketones, so dextrose is added rather than stopping the drip.']}); },
      function(){ var b = choice(RNJOY.PRAC_INSULIN_BAGS), W = rint(45, 120), conc = b[0] / b[1], X = rnd(choice([0.05,0.1,0.14]) * W / conc, 1), raw = X * conc / W;
        return P({type:'insulin', f:'ins_rev', q:'An insulin drip is running at ' + fmtP(X) + ' mL/h. The bag contains ' + per(b[0], 'units') + ' in ' + b[1] + ' mL. The client weighs ' + W + ' kg. What dose in units/kg/h is the client getting?', unit:'units/kg/h', raw:raw, dp:2,
          steps:[fmtP(X) + ' mL/h × (' + per(b[0], 'units') + ' ÷ ' + b[1] + ' mL) = ' + long(X * conc) + ' units/h', long(X * conc) + ' units/h ÷ ' + W + ' kg = ' + long(raw) + ' units/kg/h']}); } ]
  ],

  recon:[
    [ function(){ var r = choice(RNJOY.PRAC_RECON.filter(function(x){ return x[0] !== 'cefazolin'; })), D = choice(r[4]), raw = D / (r[1] * 1000) * r[3];
        return P({type:'recon', f:'recon_gml', q:'After mixing, a vial of ' + r[0] + ' contains ' + per(r[1], 'g') + ' in ' + r[3] + ' mL. Ordered: ' + per(D, 'mg') + ' IV. How many mL will you draw up?', unit:'mL', raw:raw, dp:mlDp(raw),
          steps:[per(D, 'mg') + ' × (1 g ÷ 1,000 mg) × (' + r[3] + ' mL ÷ ' + per(r[1], 'g') + ') = ' + long(raw) + ' mL']}); } ],
    [ function(){ var r = choice(RNJOY.PRAC_RECON), D = choice(r[4]), conc = r[1] * 1000 / r[3], raw = D / conc;
        return P({type:'recon', f:'recon_dil', q:'A vial holds ' + per(r[1], 'g') + ' of ' + r[0] + ' powder. The label says to add ' + per(r[2], 'mL') + ' of sterile water, which makes a total of ' + per(r[3], 'mL') + '. Ordered: ' + per(D, 'mg') + ' IV. How many mL will you draw up?', unit:'mL', raw:raw, dp:mlDp(raw),
          steps:['Use the total volume (' + r[3] + ' mL), not the diluent (' + r[2] + ' mL): the powder takes up space too.', per(D, 'mg') + ' × (1 g ÷ 1,000 mg) × (' + r[3] + ' mL ÷ ' + per(r[1], 'g') + ') = ' + long(raw) + ' mL']}); },
      function(){ var r = choice(RNJOY.PRAC_RECON), raw = r[1] * 1000 / r[3];
        return P({type:'recon', f:'recon_conc', q:'A vial holds ' + per(r[1], 'g') + ' of ' + r[0] + ' powder. The label says to add ' + per(r[2], 'mL') + ' of sterile water, which makes a total of ' + per(r[3], 'mL') + '. What is the concentration in mg/mL?', unit:'mg/mL', raw:raw, dp:1,
          steps:['Use the total volume (' + r[3] + ' mL), not the diluent (' + r[2] + ' mL).', per(r[1], 'g') + ' × (1,000 mg ÷ 1 g) ÷ ' + r[3] + ' mL = ' + long(raw) + ' mg/mL']}); } ],
    [ function(){ var r = choice(RNJOY.PRAC_RECON2), im = Math.random() < 0.5, ds = r[6].filter(function(x){ return !im || x / r[3] <= 3; }), D = choice(ds), raw = D / (im ? r[3] : r[5]);
        return P({type:'recon', f:im ? 'recon2_im' : 'recon2_iv', q:'In this example, the label for ' + r[0] + ' ' + per(r[1], 'g') + ' says: for IM use, add ' + per(r[2], 'mL') + ' to make ' + per(r[3], 'mg/mL') + '; for IV use, add ' + per(r[4], 'mL') + ' to make ' + per(r[5], 'mg/mL') + '. Ordered: ' + per(D, 'mg') + ' ' + (im ? 'IM' : 'IV') + '. How many mL will you draw up?', unit:'mL', raw:raw, dp:mlDp(raw),
          steps:['The order is ' + (im ? 'IM' : 'IV') + ', so use the ' + (im ? 'IM' : 'IV') + ' strength: ' + per(im ? r[3] : r[5], 'mg/mL') + '.', per(D, 'mg') + ' × (1 mL ÷ ' + per(im ? r[3] : r[5], 'mg') + ') = ' + long(raw) + ' mL'],
          notes:im ? ['Most adult IM sites take no more than about 3 mL; the ventrogluteal site is preferred.'] : []}); },
      function(){ var r = choice(RNJOY.PRAC_RECON), Dg = choice(r[4]) / 1000, raw = Dg * 1000 / (r[1] * 1000 / r[3]);
        return P({type:'recon', f:'recon_dil_g', q:'A vial holds ' + per(r[1], 'g') + ' of ' + r[0] + ' powder. The label says to add ' + per(r[2], 'mL') + ' of sterile water, which makes a total of ' + per(r[3], 'mL') + '. Ordered: ' + per(Dg, 'g') + ' IV. How many mL will you draw up?', unit:'mL', raw:raw, dp:mlDp(raw),
          steps:['Use the total volume (' + r[3] + ' mL), not the diluent.', per(Dg, 'g') + ' × (' + r[3] + ' mL ÷ ' + per(r[1], 'g') + ') = ' + long(raw) + ' mL', 'Both are in grams, so no conversion is needed.']}); } ]
  ],

  titrate:[
    [ function(){ var d = choice(RNJOY.PRAC_TITRATE), dose = choice(d[3]), W = rint(50, 110), conc = d[1] * 1000 / d[2], raw = dose * W * 60 / conc;
        return P({type:'titrate', f:'titr', q:'Ordered: ' + d[0] + ' ' + per(dose, 'mcg/kg/min') + ' IV. The client weighs ' + W + ' kg. The bag contains ' + per(d[1], 'mg') + ' in ' + d[2] + ' mL. What rate in mL/h?', unit:'mL/h', raw:raw, dp:1,
          steps:['Concentration: ' + per(d[1], 'mg') + ' × (1,000 mcg ÷ 1 mg) ÷ ' + d[2] + ' mL = ' + long(conc) + ' mcg/mL', per(dose, 'mcg/kg/min') + ' × ' + W + ' kg × (60 min ÷ 1 h) × (1 mL ÷ ' + long(conc) + ' mcg) = ' + long(raw) + ' mL/h']}); } ],
    [ function(){ var d = choice(RNJOY.PRAC_TITRATE), dose = choice(d[3]), lb = rint(110, 260), kg = kgOf(lb), conc = d[1] * 1000 / d[2], raw = dose * kg * 60 / conc;
        return P({type:'titrate', f:'titr_lb', q:'Ordered: ' + d[0] + ' ' + per(dose, 'mcg/kg/min') + ' IV. The client weighs ' + lb + ' lb. The bag contains ' + per(d[1], 'mg') + ' in ' + d[2] + ' mL. What rate in mL/h? (Round the weight to the nearest tenth of a kg first.)', unit:'mL/h', raw:raw, dp:1,
          steps:[lb + ' lb × (1 kg ÷ 2.2 lb) = ' + long(lb / 2.2) + ', rounded to ' + fmtP(kg) + ' kg', 'Concentration: ' + per(d[1], 'mg') + ' × (1,000 mcg ÷ 1 mg) ÷ ' + d[2] + ' mL = ' + long(conc) + ' mcg/mL', per(dose, 'mcg/kg/min') + ' × ' + fmtP(kg) + ' kg × (60 min ÷ 1 h) × (1 mL ÷ ' + long(conc) + ' mcg) = ' + long(raw) + ' mL/h']}); },
      function(){ var mg = choice([4,8]), dose = choice([2,4,5,6,8,10,12,15,20]), conc = mg * 1000 / 250, raw = dose * 60 / conc;
        return P({type:'titrate', f:'titr_min', q:'Ordered: norepinephrine ' + per(dose, 'mcg/min') + ' IV. The bag contains ' + per(mg, 'mg') + ' in 250 mL. What rate in mL/h?', unit:'mL/h', raw:raw, dp:1,
          steps:['Concentration: ' + per(mg, 'mg') + ' × (1,000 mcg ÷ 1 mg) ÷ 250 mL = ' + long(conc) + ' mcg/mL', per(dose, 'mcg/min') + ' × (60 min ÷ 1 h) × (1 mL ÷ ' + long(conc) + ' mcg) = ' + long(raw) + ' mL/h', 'This order is per minute, not per kg, so the weight isn’t needed.']}); } ],
    [ function(){ var d = choice(RNJOY.PRAC_TITRATE), W = rint(50, 110), conc = d[1] * 1000 / d[2], X = rnd(choice(d[3]) * W * 60 / conc, 1), raw = X * conc / (W * 60);
        return P({type:'titrate', f:'titr_rev', q:d[0].charAt(0).toUpperCase() + d[0].slice(1) + ' is running at ' + fmtP(X) + ' mL/h. The client weighs ' + W + ' kg. The bag contains ' + per(d[1], 'mg') + ' in ' + d[2] + ' mL. What dose in mcg/kg/min is the client getting?', unit:'mcg/kg/min', raw:raw, dp:raw < 1 ? 2 : 1,
          steps:['Concentration: ' + per(d[1], 'mg') + ' × (1,000 mcg ÷ 1 mg) ÷ ' + d[2] + ' mL = ' + long(conc) + ' mcg/mL', fmtP(X) + ' mL/h × (' + long(conc) + ' mcg ÷ 1 mL) × (1 h ÷ 60 min) ÷ ' + W + ' kg = ' + long(raw) + ' mcg/kg/min']}); },
      function(){ var d = choice(RNJOY.PRAC_TITRATE), i = rint(0, d[3].length - 2), cur = d[3][i], step = d[4], nd = rnd(cur + step, 4), W = rint(50, 110), conc = d[1] * 1000 / d[2], raw = nd * W * 60 / conc;
        return P({type:'titrate', f:'titr_step', q:'A client who weighs ' + W + ' kg is on ' + d[0] + ' at ' + per(cur, 'mcg/kg/min') + '. The bag contains ' + per(d[1], 'mg') + ' in ' + d[2] + ' mL. The titration order says to increase by ' + per(step, 'mcg/kg/min') + '. What is the new rate in mL/h?', unit:'mL/h', raw:raw, dp:1,
          steps:['New dose: ' + fmtP(cur) + ' + ' + fmtP(step) + ' = ' + per(nd, 'mcg/kg/min'), 'Concentration: ' + per(d[1], 'mg') + ' × (1,000 mcg ÷ 1 mg) ÷ ' + d[2] + ' mL = ' + long(conc) + ' mcg/mL', per(nd, 'mcg/kg/min') + ' × ' + W + ' kg × (60 min ÷ 1 h) × (1 mL ÷ ' + long(conc) + ' mcg) = ' + long(raw) + ' mL/h'],
          notes:['Titrate only to the goal in the order (for example a MAP of at least 65 mmHg) and never above the maximum dose.']}); } ]
  ]
};

/* Pediatric safe-dose check: Safe, too high or too low. The ordered dose is kept clearly away from the edges of the range. */
var VERDICTS = ['Safe to give: it is within the safe range', 'Too high: hold it and contact the provider', 'Too low: contact the provider before giving it'];
function pracVerdict(){
  for (;;) {
    var p = choice(PEDS_RANGES), every = 24 / p[3], lb = rint(15, 66), kg = kgOf(lb), kind = choice([0, 0, 1, 2]);
    var rate = kind === 1 ? p[2] * (1.25 + Math.random() * 0.6) : kind === 2 ? p[1] * (0.4 + Math.random() * 0.4) : p[1] + (p[2] - p[1]) * (0.2 + Math.random() * 0.6);
    var D = Math.max(5, Math.round(rate * kg / p[3] / 5) * 5), perKg = D * p[3] / kg;
    var v = perKg > p[2] ? 1 : perKg < p[1] ? 2 : 0;
    if (v !== kind || perKg / p[2] > 0.95 && perKg / p[2] < 1.05 || perKg / p[1] > 0.95 && perKg / p[1] < 1.05) continue;   /* too close to an edge: try again */
    return P({type:'peds', f:'verdict_lb', q:'The safe range for ' + p[0] + ' is ' + p[1] + '–' + p[2] + ' mg/kg/day, divided every ' + every + ' hours. The child weighs ' + lb + ' lb. Ordered: ' + fmtP(D) + ' mg PO every ' + every + ' hours. What should you do?', unit:'', raw:v, dp:null, choices:VERDICTS,
      steps:[lb + ' lb × (1 kg ÷ 2.2 lb) = ' + long(lb / 2.2) + ', rounded to ' + fmtP(kg) + ' kg', 'Ordered per day: ' + fmtP(D) + ' mg × ' + p[3] + ' doses = ' + per(D * p[3], 'mg'), per(D * p[3], 'mg') + ' ÷ ' + fmtP(kg) + ' kg = ' + long(perKg) + ' mg/kg/day', 'Safe range: ' + p[1] + '–' + p[2] + ' mg/kg/day (' + long(p[1] * kg / p[3]) + '–' + long(p[2] * kg / p[3]) + ' mg per dose). ' + VERDICTS[v] + '.']});
  }
}

/* One problem of a type at a level (1–3). Gravity drips are kept countable (8–100 drops a minute) and pump rates realistic. */
var PRAC_RANGE = {'gtt/min':[8, 100], 'mL/h':[1, 300]};
function pracMake(type, lvl){
  var gens = PRAC[type][Math.max(1, Math.min(3, lvl || 1)) - 1];
  for (;;) { var p = choice(gens)(), r = PRAC_RANGE[p.unit]; if (!r || (p.ans >= r[0] && p.ans <= r[1])) return p; }
}

/* Saved per type: {a: answered, c: correct, lvl: 1–3, run: right answers in a row (positive) or misses in a row (negative)}. */
function pracNext(s, ok){
  s = s || {a:0, c:0, lvl:1, run:0};
  var lvl = s.lvl || 1, run = ok ? Math.max(0, s.run || 0) + 1 : Math.min(0, s.run || 0) - 1;
  if (run >= 3 && lvl < 3) { lvl++; run = 0; }
  else if (run <= -2 && lvl > 1) { lvl--; run = 0; }
  return {a:(s.a || 0) + 1, c:(s.c || 0) + (ok ? 1 : 0), lvl:lvl, run:run};
}
/* The type with the lowest accuracy so far (ties: the one answered least). Null if nothing has been answered. */
function pracWeakest(d){
  var st = d.dosePrac || {}, best = null;
  PRAC_TYPES.forEach(function(t){
    var s = st[t.id]; if (!s || !s.a) return;
    var p = s.c / s.a;
    if (!best || p < best.p || (p === best.p && s.a < best.a)) best = {id:t.id, p:p, a:s.a};
  });
  return best ? best.id : null;
}
var PRAC_NAME = {}; PRAC_TYPES.forEach(function(t){ PRAC_NAME[t.id] = t.name; });

/* ================= PRACTICE SCREEN ================= */
function pracPick(focus, prevType){
  if (focus) return focus;
  var ids = PRAC_TYPES.map(function(t){ return t.id; }).filter(function(id){ return id !== prevType; });
  return choice(ids);
}

function ArcadePractice(props){
  var d = props.data, st = d.dosePrac || {};
  var fs = useState(props.focus || null); var focus = fs[0], setFocus = fs[1];
  var ps = useState(function(){ var t = pracPick(props.focus || null); return pracMake(t, (st[t] || {}).lvl); }); var q = ps[0], setQ = ps[1];
  var s2 = useState(''); var input = s2[0], setInput = s2[1];
  var s3 = useState(null); var res = s3[0], setRes = s3[1];
  var s4 = useState({n:0, c:0}); var sess = s4[0], setSess = s4[1];
  if (window.__SR) window.__SR.practiceQ = q;   /* lets the automated tests read the current problem */
  var cur = st[q.type] || {a:0, c:0, lvl:1, run:0};

  function submit(val){
    if (res) return;
    var ok, hint = null;
    if (q.choices) ok = val === q.ans;
    else {
      if (val === null) return;
      ok = Math.abs(val - q.ans) < 1e-6;
      if (!ok && q.dp != null && Math.abs(val - q.raw) < Math.pow(10, -q.dp) && Math.abs(val - q.raw) > 1e-9) hint = 'Your working is close: now apply the rounding rule. ' + ROUND_TXT_P[q.dp];
    }
    var nx = pracNext(cur, ok);
    setRes({ok:ok, val:val, hint:hint, up:nx.lvl > (cur.lvl || 1), down:nx.lvl < (cur.lvl || 1), lvl:nx.lvl,
      leadingZero:!q.choices && /^\s*\./.test(input), trailingZero:!q.choices && /\.\d*0\s*$/.test(input)});
    setSess({n:sess.n + 1, c:sess.c + (ok ? 1 : 0)});
    props.onAnswer(q.type, ok);
  }
  function next(f){
    var useF = f === undefined ? focus : f;
    var t = pracPick(useF, useF ? null : q.type);
    setQ(pracMake(t, (st[t] || {}).lvl)); setInput(''); setRes(null);
  }
  function pickFocus(f){ setFocus(f); next(f); }
  var weakest = pracWeakest(d);

  return e(React.Fragment, null,
    e('div', {className:'row between'},
      e(BackBtn, {onClick:props.onExit, label:'Arcade'}),
      e('span', {className:'small muted num'}, sess.n ? sess.c + '/' + sess.n + ' right this session' : 'Practice mode')),
    e('div', {className:'chips', role:'group', 'aria-label':'Problem type'},
      e('button', {className:'chip', 'aria-pressed':!focus, onClick:function(){ pickFocus(null); }}, 'Mixed'),
      weakest ? e('button', {className:'chip', 'aria-pressed':false, onClick:function(){ pickFocus(weakest); }}, 'Weakest: ' + PRAC_NAME[weakest]) : null,
      PRAC_TYPES.map(function(t){ return e('button', {key:t.id, className:'chip', 'aria-pressed':focus === t.id, onClick:function(){ pickFocus(t.id); }}, t.name); })),
    e('div', {className:'row between'},
      e('span', {className:'eyebrow'}, PRAC_NAME[q.type]),
      e('span', {className:'pill' + (cur.lvl === 3 ? ' good' : '')}, 'Level ' + (cur.lvl || 1) + ' · ' + PRAC_LVL[cur.lvl || 1])),
    e('p', {className:'stem'}, q.q),
    !q.choices && q.dp != null ? e('p', {className:'small muted'}, ROUND_TXT_P[q.dp]) : null,
    q.choices
      ? e('div', {className:'opts', role:'group', 'aria-label':'Your answer'}, q.choices.map(function(c, i){
          var cls = 'opt' + (res ? (i === q.ans ? ' correct' : i === res.val ? ' wrong' : ' dim') : '');
          return e('button', {key:'c' + i, className:cls, disabled:!!res, onClick:function(){ submit(i); }}, e('span', {className:'opt-top'}, e('span', {className:'letter'}, String.fromCharCode(65 + i)), e('span', null, c)));
        }))
      : !res ? e('form', {className:'arcade-form', onSubmit:function(ev){ ev.preventDefault(); submit(parseAnswer(input)); }},
          e('label', {className:'sr-only', htmlFor:'practice-answer'}, 'Your answer'),
          e('input', {id:'practice-answer', className:'arcade-input num', type:'text', inputMode:'decimal', autoComplete:'off', placeholder:'Your answer', value:input, onChange:function(ev){ setInput(ev.target.value); }}),
          e('span', {className:'arcade-unit'}, q.unit),
          e('button', {type:'submit', className:'btn btn-primary', disabled:parseAnswer(input) === null}, 'Check')) : null,
    res ? e('div', {className:'verdict ' + (res.ok ? 'good' : 'bad'), role:'status'},
      e('span', {className:'stack', style:{gap:'4px'}},
        e('b', null, res.ok ? '✓ Correct!' : '✕ Not quite'),
        q.choices ? null : e('span', {className:'small num'}, (res.ok ? '' : 'You answered ' + fmtP(res.val) + ' ' + unitFor(res.val, q.unit) + '. ') + 'The answer is ' + fmtP(q.ans) + ' ' + unitFor(q.ans, q.unit) + '.'),
        res.up ? e('span', {className:'small'}, '▲ 3 in a row: ' + PRAC_NAME[q.type] + ' moves up to level ' + res.lvl + ' (' + PRAC_LVL[res.lvl] + ').') : null,
        res.down ? e('span', {className:'small'}, '▼ 2 misses in a row: ' + PRAC_NAME[q.type] + ' drops to level ' + res.lvl + ' (' + PRAC_LVL[res.lvl] + ') to rebuild the steps.') : null)) : null,
    res && res.hint ? e('p', {className:'small muted'}, res.hint) : null,
    res && res.leadingZero ? e('p', {className:'small muted'}, 'Tip: always write a leading zero (0.5, not .5) so the decimal point can’t be missed.') : null,
    res && res.trailingZero ? e('p', {className:'small muted'}, 'Tip: leave off trailing zeros (5, not 5.0), so the dose can’t be misread as ten times bigger.') : null,
    res ? e('div', {className:'panel working'},
      e('span', {className:'eyebrow'}, 'Step-by-step working'),
      e('ol', {className:'steps chart-font'}, q.steps.map(function(s, i){ return e('li', {key:'w' + i}, s); })),
      e('p', null, e('b', null, 'Answer: ' + (q.choices ? q.choices[q.ans] : fmtP(q.ans) + ' ' + unitFor(q.ans, q.unit)))),
      e('p', {className:'small'}, e('b', null, 'Rounding rule: '), q.rule),
      e('span', {className:'eyebrow'}, 'Safety notes'),
      e('ul', {className:'small'}, q.safety.map(function(s, i){ return e('li', {key:'s' + i}, s); }))) : null,
    res ? e('button', {className:'btn btn-primary btn-block', onClick:function(){ next(); }}, 'Next problem') : null,
    e('p', {className:'note'}, 'Practice numbers are realistic but made up for maths practice. Always follow the order, the label and your facility’s policies, and double-check high-alert medicines with a second nurse.'));
}

/* Progress: accuracy for each problem type, weakest first, with a button to practice the weakest. */
function DosePracticeStats(props){
  var st = props.data.dosePrac || {};
  var rows = PRAC_TYPES.filter(function(t){ return st[t.id] && st[t.id].a; }).map(function(t){ var s = st[t.id]; return {t:t, s:s, p:pct(s.c, s.a)}; })
    .sort(function(a, b){ return a.p - b.p || a.s.a - b.s.a; });
  var weakest = pracWeakest(props.data);
  return e('div', {className:'stack'},
    e('h2', null, 'Dosage calculation accuracy'),
    rows.length
      ? e(React.Fragment, null,
          e('p', {className:'small muted'}, 'From Practice mode in the Dosage Math Arcade, weakest first.'),
          e('div', {className:'panel'}, rows.map(function(r){
            return e('div', {key:r.t.id, className:'toprow'},
              e('span', null, r.t.name), e('span', {className:'small muted num'}, r.p + '% · ' + r.s.c + '/' + r.s.a + ' · level ' + (r.s.lvl || 1)),
              e(Bar, {value:r.p, tone:r.p >= 90 ? 'good' : r.p >= 70 ? '' : 'amber'}));
          })))
      : e('p', {className:'small muted'}, 'Try Practice mode in the Dosage Math Arcade and your accuracy for each problem type shows here.'),
    e('button', {className:'btn btn-ghost btn-block', onClick:function(){ props.openDose(weakest); }}, weakest ? 'Practice my weakest type: ' + PRAC_NAME[weakest] : 'Start dosage Practice mode'));
}

/* Formula hints for the timed levels (“Hint (half points)” in js/dosage-arcade.js): the formula only, in the words the working uses.
 * Keyed by "type|f" (or just f); f is the formula code each template sets. */
var PRAC_DHQ = 'Desired ÷ Have × Quantity';
var PRAC_HINTS = {
  'conv|div1000':'Bigger unit = smaller unit ÷ 1,000 (1 g = 1,000 mg; 1 mg = 1,000 mcg; 1 L = 1,000 mL)',
  'conv|mul1000':'Smaller unit = bigger unit × 1,000 (1 g = 1,000 mg; 1 mg = 1,000 mcg; 1 L = 1,000 mL)',
  'conv|mul1000000':'g to mcg: × 1,000 (g to mg), then × 1,000 again (mg to mcg)',
  'conv|kg2lb':'lb = kg × 2.2', 'conv|lb2kg':'kg = lb ÷ 2.2', 'conv|lboz2kg':'Pounds = lb + (oz ÷ 16), then kg = lb ÷ 2.2',
  'conv|mcgmin2mgh':'mg/h = mcg/min × 60 ÷ 1,000', 'conv|mlh2L':'L = mL/h × hours ÷ 1,000',
  'conv|mul5':'mL = teaspoons × 5', 'conv|mul15':'mL = tablespoons × 15', 'conv|mul30':'mL = fluid ounces × 30',
  'drip|gttH':'gtt/min = Volume (mL) × Drop factor (gtt/mL) ÷ Time (min)', 'drip|gttHM':'gtt/min = Volume (mL) × Drop factor (gtt/mL) ÷ Time (min)',
  'drip|gttL':'Convert L to mL, then gtt/min = Volume (mL) × Drop factor (gtt/mL) ÷ Time (min)', 'drip|gttM':'gtt/min = Volume (mL) × Drop factor (gtt/mL) ÷ Time (min)',
  'drip|mlh2gtt':'gtt/min = mL/h × Drop factor (gtt/mL) ÷ 60',
  'heparin|bolusml':'Dose = units/kg × weight (kg), then ' + PRAC_DHQ, 'heparin|dh':PRAC_DHQ, 'heparin|mul':'Dose = units/kg × weight (kg)',
  'heparin|hepadj_down':'New dose = current units/kg/h minus the change; units/h = units/kg/h × weight (kg); mL/h = units/h ÷ Concentration (units/mL)',
  'heparin|hepadj_up':'New dose = current units/kg/h plus the change; units/h = units/kg/h × weight (kg); mL/h = units/h ÷ Concentration (units/mL)',
  'heparin|heprate':'mL/h = Ordered units/h ÷ Concentration (units/mL)', 'heparin|hepunits':'units/h = mL/h × Concentration (units/mL)',
  'heparin|hepwb':'units/h = units/kg/h × weight (kg), then mL/h = units/h ÷ Concentration (units/mL)',
  'heparin|hepwb_lb':'kg = lb ÷ 2.2; units/h = units/kg/h × weight (kg); mL/h = units/h ÷ Concentration (units/mL)',
  'insulin|heprate':'mL/h = Ordered units/h ÷ Concentration (units/mL)', 'insulin|hepunits':'units/h = mL/h × Concentration (units/mL)',
  'insulin|hepwb':'units/h = units/kg/h × weight (kg), then mL/h = units/h ÷ Concentration (units/mL)',
  'insulin|hepwb_lb':'kg = lb ÷ 2.2; units/h = units/kg/h × weight (kg); mL/h = units/h ÷ Concentration (units/mL)',
  'insulin|ins_half':'New units/h = current units/h ÷ 2, then mL/h = units/h ÷ Concentration (units/mL)',
  'insulin|ins_rev':'units/h = mL/h × Concentration (units/mL), then units/kg/h = units/h ÷ weight (kg)', 'insulin|mul':'Dose = units/kg × weight (kg)',
  'ivrate|div':'mL/h = Volume (mL) ÷ Time (h)', 'ivrate|divmin':'mL/h = Volume (mL) ÷ Time (min) × 60',
  'ivrate|permin':'mL/h = mg/min × 60 ÷ Concentration (mg/mL)', 'ivrate|recalc':'New mL/h = Volume left (mL) ÷ Time left (h)',
  'liquid|dh':PRAC_DHQ, 'liquid|dhq':PRAC_DHQ, 'liquid|dh_div1000':'Convert to the same unit first, then ' + PRAC_DHQ,
  'peds|mgkgday':'mg/kg/day = mg per dose × doses a day ÷ weight (kg)', 'peds|pedsml':'mg per dose = mg/kg/day × weight (kg) ÷ doses a day, then ' + PRAC_DHQ,
  'peds|safeHi':'Safe daily dose = mg/kg/day × weight (kg)', 'peds|safeLo':'Safe daily dose = mg/kg/day × weight (kg)',
  'peds|safeHiDose_lb':'kg = lb ÷ 2.2; highest daily dose = top of the range (mg/kg/day) × weight (kg); per dose = daily dose ÷ doses a day',
  'peds|verdict_lb':'kg = lb ÷ 2.2; ordered mg/kg/day = mg per dose × doses a day ÷ weight (kg); compare it with the safe range',
  'recon|recon2_im':'Use the strength for the route ordered, then ' + PRAC_DHQ, 'recon|recon2_iv':'Use the strength for the route ordered, then ' + PRAC_DHQ,
  'recon|recon_conc':'Concentration (mg/mL) = drug amount (mg) ÷ total volume after mixing (mL)',
  'recon|recon_dil':PRAC_DHQ + ', using the total volume after mixing', 'recon|recon_dil_g':PRAC_DHQ + ', using the total volume after mixing',
  'recon|recon_gml':'Convert to the same unit, then ' + PRAC_DHQ,
  'tabs|div':PRAC_DHQ, 'tabs|div_x1000':'Convert to the same unit first, then ' + PRAC_DHQ,
  'tabs|divdiv':'Dose each time = daily dose ÷ number of doses, then ' + PRAC_DHQ, 'tabs|divdiv_x1000':'Convert to the same unit, dose each time = daily dose ÷ number of doses, then ' + PRAC_DHQ,
  'titrate|titr':'mL/h = mcg/kg/min × weight (kg) × 60 ÷ Concentration (mcg/mL)', 'titrate|titr_lb':'kg = lb ÷ 2.2, then mL/h = mcg/kg/min × weight (kg) × 60 ÷ Concentration (mcg/mL)',
  'titrate|titr_min':'mL/h = mcg/min × 60 ÷ Concentration (mcg/mL)', 'titrate|titr_rev':'mcg/kg/min = mL/h × Concentration (mcg/mL) ÷ 60 ÷ weight (kg)',
  'titrate|titr_step':'New dose = current dose + the step, then mL/h = mcg/kg/min × weight (kg) × 60 ÷ Concentration (mcg/mL)',
  'weight|mul':'Dose = mg/kg × weight (kg)', 'weight|mul_lb':'kg = lb ÷ 2.2, then Dose = mg/kg × weight (kg)',
  'weight|perdose':'Daily dose = mg/kg/day × weight (kg), then ÷ the number of doses a day', 'weight|wbcap':'Dose = mg/kg × weight (kg), but never more than the maximum dose',
  'weight|wbvol_lb':'kg = lb ÷ 2.2; Dose = mg/kg × weight (kg); then ' + PRAC_DHQ
};

/* ================= TIMED LEVELS 8–15 =================
 * Built from the Practice templates, so they share the step-by-step working, rounding rules and safety notes.
 * Levels 1–7 are always open; each level from 8 on unlocks when the one before it is passed (7 or more right). */
function arcDraw(specs, n, distinct){
  var out = [], seen = {}, bag = [], tries = 0;
  while (out.length < n && tries++ < 500) {
    if (!bag.length) bag = shuffle(specs.slice());
    var s = bag.pop(), p = pracMake(s[0], choice(s[1]));
    if (seen[p.q] || (distinct && out.some(function(x){ return x.type === p.type; }))) continue;
    seen[p.q] = 1; p.lvl = p.lvl || null; out.push(p);
  }
  return out;
}
var ARC_BOSS_TYPES = ['tabs','liquid','ivrate','drip','weight','peds','heparin','recon','titrate','insulin','conv'];
function arcBoss(){   /* 10 different problem types, all at the hardest level, in a random order */
  return shuffle(ARC_BOSS_TYPES.slice()).slice(0, 10).map(function(t){ var p = pracMake(t, 3); p.bossType = t; return p; });
}
ARC_LEVELS.push(
  {n:8, name:'Reconstitution', blurb:'Powders, total volume and two-strength labels', time:75, gen:function(){ return arcDraw([['recon',[1,2,3]],['recon',[2,3]]], 10); }},
  {n:9, name:'Heparin protocols', blurb:'Boluses, units/kg/h and protocol rate changes', time:90, gen:function(){ return arcDraw([['heparin',[2]],['heparin',[3]],['heparin',[3]]], 10); }},
  {n:10, name:'Insulin drips', blurb:'Units/h, units/kg/h and protocol changes', time:90, gen:function(){ return arcDraw([['insulin',[1]],['insulin',[2]],['insulin',[3]]], 10); }},
  {n:11, name:'Titrations', blurb:'mcg/kg/min, mcg/min and working back from the pump', time:100, gen:function(){ return arcDraw([['titrate',[1]],['titrate',[2]],['titrate',[3]],['titrate',[3]]], 10); }},
  {n:12, name:'Pediatric safe-dose checks', blurb:'Safe ranges, single doses and safe-or-not decisions', time:100, gen:function(){ return arcDraw([['peds',[2]],['peds',[3]],['peds',[3]],['weight',[2]]], 10); }},
  {n:13, name:'Critical care drips', blurb:'Pressors, heparin, insulin and mg/min drips together', time:100, gen:function(){ return arcDraw([['titrate',[2,3]],['heparin',[3]],['insulin',[2,3]],['ivrate',[3]]], 10); }},
  {n:14, name:'Mixed review', blurb:'Every problem type at standard and challenge level', time:90, gen:function(){ return arcDraw(PRAC_TYPES.map(function(t){ return [t.id, [2,3]]; }), 10, true); }},
  {n:15, name:'Boss level', blurb:'10 different types, all at the hardest level, with less time', time:60, boss:true, gen:arcBoss}
);
function arcUnlocked(n, cleared){ return n <= 7 || !!(cleared || {})[n - 1]; }
