/* RNJoy Prep: Study tab: each course as a swipeable row of round sub-topic icons, plus study tools. */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); }, 2000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

/* ================= STUDY ================= */
/* A line icon for each sub-topic (TOPIC_PATHS below), chosen from words in its name (first match wins). */
var DECK_ICONS = [
  [/mobility, positioning/i, 'walk'], [/comfort, rest/i, 'sleep'], [/head, eyes, ears/i, 'eye'], [/assessment: breast/i, 'ribbon'], [/eye and ear/i, 'ear'],
  [/nutrition: thera/i, 'bowl'], [/nutrition: enteral/i, 'cup'], [/nutrition: assess/i, 'ruler'],
  [/professional: roles/i, 'cap'], [/professional: comm/i, 'speech'], [/research: design/i, 'microscope'], [/research: apprais/i, 'calc'],
  [/complex: multisystem/i, 'buoy'], [/complex: heart/i, 'heart'], [/complex: multimorb/i, 'puzzle'],
  [/nclex: test/i, 'docpen'], [/nclex: clinical/i, 'brain'], [/nclex: high/i, 'finish'],
  [/gero: aging/i, 'elder'], [/gero: safety/i, 'cane'], [/gero: cogn/i, 'thought'],
  [/community: epi/i, 'bars'], [/community: pop/i, 'houses'], [/community: dis/i, 'storm'],
  [/leadership: deleg/i, 'hands'], [/leadership: qual/i, 'clip'], [/law: consent/i, 'lock'], [/law: liab/i, 'scale'],
  [/crit: shock/i, 'down'], [/crit: abg/i, 'lungs'], [/crit: cardiac/i, 'pulse'], [/crit: burns/i, 'ambulance'],
  [/mh: comm/i, 'speech'], [/mh: anxiety|mood/i, 'mood'], [/psychotic|personality/i, 'masks'], [/substance|cognitive/i, 'sprout'],
  [/ekg/i, 'monitor'], [/acid/i, 'scale'], [/fluid|electrolyte|renal|urinary/i, 'drop'], [/blood thinner|hemat|blood/i, 'blood'],
  [/cardiac|cardio|circul/i, 'heart'], [/resp/i, 'lungs'], [/neuro/i, 'brain'], [/endo|diabetes/i, 'butterfly'],
  [/gastro|\bgi\b|abdomen/i, 'plate'], [/musculo/i, 'bone'], [/integ|skin|hair/i, 'bandage'], [/immun/i, 'shield'],
  [/reproduct|prenatal/i, 'pregnant'], [/labou?r|delivery/i, 'hospital'], [/newborn/i, 'baby'], [/postpartum/i, 'motherbaby'],
  [/milestone|growth/i, 'teddy'], [/peds: safety/i, 'pin'], [/onco|cancer/i, 'ribbon'], [/anti-infect|infection/i, 'microbe'],
  [/inflam/i, 'flame'], [/cell|congenital/i, 'dna'], [/pain|stress/i, 'bolt'], [/vital/i, 'thermo'], [/client safety/i, 'warn'],
  [/legal|law|ethic/i, 'scale'], [/document/i, 'docpen'], [/mobility/i, 'bed'], [/medication|pharm: fund/i, 'pill'],
  [/hygiene/i, 'soap'], [/clinical skills|history|techniques/i, 'steth'], [/prioriti/i, 'lights'], [/lab/i, 'tube'],
  [/mental/i, 'speech'], [/critical/i, 'siren'], [/geronto/i, 'elder'], [/community/i, 'houses'], [/leader/i, 'clip'],
  [/nutrition/i, 'bowl'], [/professional/i, 'cap'], [/research|evidence/i, 'microscope'], [/complex/i, 'puzzle'], [/nclex|capstone/i, 'target'],
  [/periop/i, 'hospital'], [/pharm/i, 'pill']
];
/* Line icons for the sub-topic bubbles (24px grid, 2px line, same style as the tab and Home icons). */
var TOPIC_PATHS = {
  walk:['M14 5.1a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2z', 'm9 21 2.5-6.5 3 2.5V21', 'm11.5 14.5 1-6 3.5 3 2.5.5', 'm12.5 8.5-3 1.5-1.5 3'],
  sleep:['M18 14.5A7 7 0 0 1 9.5 6a7 7 0 1 0 8.5 8.5z', 'M15 3h4l-4 4h4'],
  eye:['M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z', 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z'],
  ribbon:['M8 21 14.5 8c.8-1.6.5-3.5-.5-4.5a2.8 2.8 0 0 0-4 0c-1 1-1.3 2.9-.5 4.5L16 21'],
  ear:['M8 9a4.5 4.5 0 1 1 9 0c0 3-3 4-3 7a3 3 0 0 1-5.5 1.5', 'M11 9.5a1.5 1.5 0 1 1 3 0c0 1-1 1.5-1.5 2'],
  bowl:['M3.5 11.5h17a8.5 8.5 0 0 1-17 0z', 'M8 11.5c0-3 2-5 4.5-5', 'M12 11.5c.5-2.5 2.5-4 5-4'],
  cup:['M7 7.5h10l-1.2 13.5H8.2z', 'M6 7.5h12', 'm12.5 7.5 1.5-5h2.5'],
  ruler:['M3 16.5 16.5 3l4.5 4.5L7.5 21z', 'm7 12.5 2 2', 'm10 9.5 2 2', 'm13 6.5 2 2'],
  cap:['m2.5 9 9.5-4.5L21.5 9 12 13.5z', 'M6.5 11v5c1.5 1.5 3.5 2.2 5.5 2.2s4-.7 5.5-2.2v-5', 'M21.5 9v5'],
  speech:['M4 5h16v11H9l-5 4z', 'M8 9h8', 'M8 12h5'],
  microscope:['M6 21h12', 'M9 18h6', 'M12 18a6 6 0 0 0 6-6', 'M10 3.5 13 5l-3 6-3-1.5z', 'm8.5 10.5-1 2'],
  calc:['M5.5 2.5h13v19h-13z', 'M8.5 5.5h7v3h-7z', 'M8.5 12h.01', 'M12 12h.01', 'M15.5 12h.01', 'M8.5 15.5h.01', 'M12 15.5h.01', 'M15.5 15.5h.01', 'M8.5 19h.01', 'M12 19h.01', 'M15.5 19h.01'],
  buoy:['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z', 'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z', 'm5.6 5.6 3.6 3.6', 'm14.8 14.8 3.6 3.6', 'm18.4 5.6-3.6 3.6', 'm9.2 14.8-3.6 3.6'],
  heart:['M12 20s-7.5-4.5-7.5-10A4.3 4.3 0 0 1 12 7.3 4.3 4.3 0 0 1 19.5 10c0 5.5-7.5 10-7.5 10z'],
  puzzle:['M4 7.5h4a2 2 0 1 1 4 0h4v4a2 2 0 1 1 0 4v4.5H4v-4.5a2 2 0 1 0 0-4z'],
  docpen:['M5 3h10l4 4v14H5z', 'M15 3v4h4', 'M9 13h6', 'M9 17h4'],
  brain:['M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 3 3 3 3 0 0 0 3-3V7a3 3 0 0 0-3-3z', 'M15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-3 3 3 3 0 0 1-3-3'],
  finish:['M5 21V3.5', 'M5 4h13v9H5', 'M9.3 4v9', 'M13.6 4v9', 'M5 8.5h13'],
  elder:['M10 5.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4z', 'M10 8v6l-2 7', 'm10 14 2.5 7', 'm10 9.5 4 2', 'M16.5 11.5V21'],
  cane:['M13 6a2.5 2.5 0 0 1 5 0v15', 'M13 6v1.5', 'M6 21h4'],
  thought:['M7 15.5a4 4 0 0 1-.5-8A5 5 0 0 1 16 6a4 4 0 0 1 1.5 7.7 3 3 0 0 1-3 1.8z', 'M7 19.5h.01', 'M4.5 21.5h.01'],
  bars:['M4 20h16', 'M7 20v-6', 'M12 20V8', 'M17 20V10'],
  houses:['M3 11 8.5 6.5 14 11', 'M5 9.5V20h7v-9.5', 'm14 9.5 3.5-3 3.5 3V20h-5'],
  storm:['M3 4.5h18', 'M5 8.5h13', 'M8 12.5h9', 'M10 16.5h5', 'M11.5 20.5h2'],
  hands:['m3 12 4-4 4 2 3-2 4 2 3 2', 'm7 12 4 4c.8.8 2 .8 2.8 0l3.7-3.7', 'm11 14 1.5 1.5'],
  clip:['M9 3.5h6v3H9z', 'M8 5H5.5v15.5h13V5H16', 'M8.5 11h7', 'M8.5 15h5'],
  lock:['M5.5 10.5h13v10h-13z', 'M8.5 10.5V7a3.5 3.5 0 0 1 7 0v3.5', 'M12 14.5V17'],
  scale:['M12 3v18', 'M7 21h10', 'M5 6.5h14', 'M5 6.5 2.5 13a2.5 2.5 0 0 0 5 0z', 'M19 6.5 16.5 13a2.5 2.5 0 0 0 5 0z'],
  down:['m3 6 6 6 4-4 8 8', 'M21 11v5h-5'],
  lungs:['M12 3v8', 'M12 11c-1 0-2 1-3 1', 'M12 11c1 0 2 1 3 1', 'M9 7.5C6 7.5 3.5 12 3.5 17c0 2 1 3 2.5 3s3-1 3-3z', 'M15 7.5c3 0 5.5 4.5 5.5 9.5 0 2-1 3-2.5 3s-3-1-3-3z'],
  pulse:['M3.5 12h4l2-4 3 8 2-4h6'],
  ambulance:['M2.5 17h2.5', 'M9 17h6', 'M19 17h2.5v-4l-3-3.5h-5V6H2.5v11', 'M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z', 'M17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z', 'M8 8.5v4', 'M6 10.5h4'],
  mood:['M8 6.5a3.5 3.5 0 0 1 6.5 1.5', 'M8 2.5v1', 'M3.5 7.5h1', 'm4.8 4.3.7.7', 'M7 19.5h10a3.5 3.5 0 0 0 0-7 5 5 0 0 0-9.5 1A3 3 0 0 0 7 19.5z'],
  masks:['M4 4h9v6a4.5 4.5 0 0 1-9 0z', 'M11 10.5h9v5a4.5 4.5 0 0 1-9 0', 'M6.5 7.5h.01', 'M10.5 7.5h.01', 'M14 13.5h.01', 'M17 13.5h.01'],
  sprout:['M12 21v-9', 'M12 12c0-4 3-6.5 7-6.5 0 4-3 6.5-7 6.5z', 'M12 14c0-3-2.5-5-6-5 0 3 2.5 5 6 5z'],
  monitor:['M3 5h18v12H3z', 'M3 11h4l1.5-3 3 6 1.5-3H21', 'M8 21h8'],
  drop:['M12 3s6.5 7 6.5 11.5a6.5 6.5 0 0 1-13 0C5.5 10 12 3 12 3z'],
  blood:['M12 3s6.5 7 6.5 11.5a6.5 6.5 0 0 1-13 0C5.5 10 12 3 12 3z', 'M9.5 15.5A2.5 2.5 0 0 0 12 18'],
  butterfly:['M12 7v13', 'M12 9c-2-4-8-5-8-1 0 3 3 4.5 8 4.5', 'M12 9c2-4 8-5 8-1 0 3-3 4.5-8 4.5', 'M12 12.5c-2 0-6 1.5-6 4 0 2 3 2 6-1.5', 'M12 12.5c2 0 6 1.5 6 4 0 2-3 2-6-1.5'],
  plate:['M12 18.5a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13z', 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z', 'M2.5 4v16', 'M21.5 4v16', 'M21.5 4c-1.2 1-1.2 4.5 0 5.5'],
  bone:['M7.5 4.5a2 2 0 0 0-3 2.5 2 2 0 0 0 2.5 3l7 7a2 2 0 0 0 3 2.5 2 2 0 0 0 2.5-3 2 2 0 0 0-3-2.5l-7-7a2 2 0 0 0-2-2.5z'],
  bandage:['M4.5 14.5 14.5 4.5a3.5 3.5 0 0 1 5 5L9.5 19.5a3.5 3.5 0 0 1-5-5z', 'M11 11h.01', 'M13 13h.01', 'M11 13h.01', 'M13 11h.01'],
  shield:['M12 3 4.5 6v6c0 4.5 3.2 7.6 7.5 9 4.3-1.4 7.5-4.5 7.5-9V6z'],
  pregnant:['M10 5.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4z', 'M9.5 8v13', 'M9.5 8c1.5 0 3 1 3.5 3 3 .5 4 3 3 5-1 1.5-3 2-6.5 2', 'M12.5 21v-3'],
  hospital:['M4 21V6h10v15', 'M14 10h6v11', 'M2.5 21h19', 'M9 9v4', 'M7 11h4', 'M8 21v-3h2v3'],
  baby:['M12 20a7 7 0 1 0 0-14 7 7 0 0 0 0 14z', 'M12 6c-1-1.5 0-3 1.5-3', 'M9.5 12h.01', 'M14.5 12h.01', 'M10 15.5a2.5 2.5 0 0 0 4 0'],
  motherbaby:['M9 6a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z', 'M4.5 21v-6a4.5 4.5 0 0 1 9 0', 'M16.5 17a3 3 0 1 0 0-6 3 3 0 0 0 0 6z'],
  teddy:['M12 19a6 6 0 1 0 0-12 6 6 0 0 0 0 12z', 'M6 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4z', 'M18 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4z', 'M10.5 12h.01', 'M13.5 12h.01', 'M11 15.5h2'],
  pin:['M6 19.5 17 8.5a2.8 2.8 0 0 0-4-4L4 13.5a3 3 0 0 0 4.2 4.2l6.3-6.3'],
  microbe:['M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10z', 'M12 2.5V7', 'M12 17v4.5', 'M2.5 12H7', 'M17 12h4.5', 'm5.3 5.3 3.2 3.2', 'm15.5 15.5 3.2 3.2', 'm18.7 5.3-3.2 3.2', 'm8.5 15.5-3.2 3.2'],
  flame:['M12 21.5a6.5 6.5 0 0 0 6.5-6.5c0-4.5-4-6.5-4.5-12-3 2-6.5 5-6.5 9 0 .8.2 1.6.5 2.3A3 3 0 0 1 6 12a6.5 6.5 0 0 0 6 9.5z'],
  dna:['M7 2.5c0 5 10 5 10 9.5S7 16.5 7 21.5', 'M17 2.5c0 5-10 5-10 9.5s10 4.5 10 9.5', 'M8.5 7h7', 'M8.5 17h7'],
  bolt:['M13 2.5 4.5 13.5H12l-1 8 8.5-11H12z'],
  thermo:['M10 4a2 2 0 0 1 4 0v10a4 4 0 1 1-4 0z', 'M12 9v7'],
  warn:['M12 3 2.5 20h19z', 'M12 10v4', 'M12 17h.01'],
  bed:['M3 19V6', 'M3 15h18v4', 'M3 11h6v4', 'M9 11h8a4 4 0 0 1 4 4'],
  pill:['M4.5 13 13 4.5a4.2 4.2 0 0 1 6 6L10.5 19a4.2 4.2 0 0 1-6-6z', 'm8.8 8.8 6 6'],
  soap:['M4 11h16v9H4z', 'M7 11V8h10v3', 'M10 5h.01', 'M14 4.5h.01'],
  steth:['M6 3v5a4 4 0 0 0 8 0V3', 'M10 12v3a5 5 0 0 0 10 0v-1', 'M20 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z'],
  lights:['M8 2.5h8v19H8z', 'M12 8.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z', 'M12 13.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z', 'M12 18.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z'],
  tube:['M9 3h6', 'M10 3v13.5a2 2 0 0 0 4 0V3', 'M10 10h4'],
  siren:['M6.5 17v-5a5.5 5.5 0 0 1 11 0v5', 'M4.5 17h15v3.5h-15z', 'M12 2.5v2', 'm4.6 5.6 1.4 1.4', 'm19.4 5.6-1.4 1.4', 'M12 9.5V14'],
  target:['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z', 'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z', 'M12 12h.01'],
  book:['M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z', 'M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5', 'M8 7.5h8'],
  bulb:['M9.5 18h5', 'M10.5 21h3', 'M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z'],
  pushpin:['M9 3h6', 'M10 3v6l-3 4h10l-3-4V3', 'M12 13v8']
};
function TopicIcon(props){
  var paths = TOPIC_PATHS[props.name] || TOPIC_PATHS.book;
  return e('svg', {className:props.className || 'topic-ic', viewBox:'0 0 24 24', width:24, height:24, fill:'none', stroke:'currentColor', strokeWidth:2, strokeLinecap:'round', strokeLinejoin:'round', 'aria-hidden':'true', focusable:'false'},
    paths.map(function(d, i){ return e('path', {key:i, d:d}); }));
}
function deckIcon(dk){
  for (var i = 0; i < DECK_ICONS.length; i++) if (DECK_ICONS[i][0].test(dk.name)) return DECK_ICONS[i][1];
  return 'book';
}
/* "A&P: Cardiac" → "Cardiac": the course row already says which course it is. */
function shortDeckName(dk){ return dk.name.replace(/^(A&P|Assessment|Patho|Pharm|OB|Peds|MH|Crit|Gero|Community|Leadership|Law|Nutrition|Professional|Research|Complex|NCLEX):\s*/, ''); }

function TopicBubble(props){
  var dk = props.deck, d = props.data;
  var cs = CARDS.filter(function(c){ return c.deck === dk.id; });
  var m = cs.filter(function(c){ return d.mastered[c.id]; }).length, p = pct(m, cs.length);
  return e('button', {className:'bubble', role:'listitem', onClick:function(){ props.open(dk.id); }, 'aria-label':dk.name + ', ' + m + ' of ' + cs.length + ' cards known'},
    e('span', {className:'bubble-ring' + (p === 100 ? ' full' : ''), style:{'--p':p}, 'aria-hidden':'true'},
      e('span', {className:'bubble-ic'}, e(TopicIcon, {name:deckIcon(dk)}))),
    e('span', {className:'bubble-name'}, shortDeckName(dk), !isPremium() && !cs.some(cardFree) ? e(LockIcon, {className:'bubble-lock'}) : null),
    e('span', {className:'bubble-sub num', 'aria-hidden':'true'}, m + '/' + cs.length));
}

/* A sub-topic row in the Flashcards section: ring, full name (up to 2 lines) and cards known (last rated Hard, Good or Easy). */
function TopicRow(props){
  var dk = props.deck, d = props.data;
  var cs = CARDS.filter(function(c){ return c.deck === dk.id; });
  var m = cs.filter(function(c){ return d.mastered[c.id]; }).length, p = pct(m, cs.length);
  return e('button', {className:'li topic-row', onClick:function(){ props.open(dk.id); }, 'aria-label':dk.name + ', ' + m + ' of ' + cs.length + ' cards known'},
    e('span', {className:'bubble-ring topic-row-ring' + (p === 100 ? ' full' : ''), style:{'--p':p}, 'aria-hidden':'true'},
      e('span', {className:'bubble-ic'}, e(TopicIcon, {name:deckIcon(dk)}))),
    e('span', {className:'grow'},
      e('b', {className:'topic-row-name'}, props.short ? shortDeckName(dk) : dk.name, !isPremium() && !cs.some(cardFree) ? e(LockIcon, {className:'bubble-lock'}) : null),
      e('span', {className:'small muted num'}, m + '/' + cs.length + ' known')),
    e('span', {className:'chev', 'aria-hidden':'true'}, '›'));
}
/* The courses as one row of chips that scrolls sideways: the student's own courses first (Pick your semester), or NCLEX test plan order. */
function studyCourseOrder(){
  var ids = COURSES.map(function(c){ return c.id; });
  var mine = typeof semCourses === 'function' ? semCourses() : null;
  if (typeof semNclex === 'function' && semNclex()) return semSort(ids, function(id){ return id; });
  if (mine) return ids.filter(function(id){ return mine.indexOf(id) !== -1; }).concat(ids.filter(function(id){ return mine.indexOf(id) === -1; }));
  return ids;
}
function ChipScroll(props){   /* a sideways-scrolling row of chips; the picked one is scrolled into view */
  var ref = useRef(null);
  useEffect(function(){
    var row = ref.current, on = row && row.querySelector('[aria-pressed="true"]');
    if (on) row.scrollLeft = Math.max(0, on.offsetLeft - 16);
  }, [props.picked]);
  return e('div', {ref:ref, className:'chip-scroll', role:'group', 'aria-label':props.label}, props.children);
}

function StudyHome(props){
  var d = props.data;
  var fs = useNavState('study.filter', '', {quiet:true}); var filter = fs[0], setFilter = fs[1];
  var order = studyCourseOrder();
  var pk = useState(function(){ var c = appPrefs().studyCourse; return COURSE[c] ? c : order[0]; }); var picked = pk[0], setPickedState = pk[1];
  function setPicked(id){ setPickedState(id); setAppPref('studyCourse', id); }   /* remembered on this device */
  var mineIds = typeof semCourses === 'function' ? semCourses() : null;
  var f = filter.trim();
  var groups = f ? deckGroups(null, filter) : [];
  if (f && typeof semNclex === 'function' && semNclex()) groups = semSort(groups, function(g){ return g.course.id; });
  var pc = COURSE[picked] || COURSE[order[0]];
  var pcCards = CARDS.filter(function(c){ return pc.topics.indexOf(c.deck) !== -1; });
  var pcM = pcCards.filter(function(c){ return d.mastered[c.id]; }).length;
  function openDeck(id){ props.startCards(id, 'learn'); }
  var flashcards = e('section', {className:'stack fc-section', 'aria-labelledby':'fc-h'},
    e('h2', {id:'fc-h', className:'eyebrow fc-label'}, 'Flashcards'),
    e(ChipScroll, {label:'Pick a course', picked:pc.id}, order.map(function(id, i){
      var mine = mineIds && mineIds.indexOf(id) !== -1;
      return e('button', {key:id, className:'chip' + (mine ? ' chip-mine' : ''), 'aria-pressed':!f && id === pc.id, onClick:function(){ setPicked(id); setFilter(''); }}, COURSE[id].name);
    })),
    e(TopicFilter, {id:'study-filter', value:filter, onChange:setFilter}),
    f ? (groups.length ? groups.map(function(g){
        return e('div', {key:g.course.id, className:'stack fc-group'},
          e('h3', null, g.course.name),
          e('div', {className:'list topic-list'}, g.decks.map(function(dk){ return e(TopicRow, {key:dk.id, deck:dk, data:d, short:true, open:openDeck}); })));
      }) : e(NoTopics))
    : e('div', {className:'stack fc-group'},
        e('div', {className:'course-row-head'},
          e('span', {className:'grow'}, e('h3', null, pc.name), e('span', {className:'small muted num'}, pcM + ' of ' + pcCards.length + ' cards known')),
          e('button', {className:'view-all', onClick:function(){ props.openCourse(pc.id); }}, 'View all ›')),
        e('div', {className:'list topic-list'},
          e('button', {className:'li topic-row topic-all', onClick:function(){ openDeck('course:' + pc.id); }},
            e('span', {className:'tool-ic', 'aria-hidden':'true'}, e(NavIcon, {name:'shuffle'})),
            e('span', {className:'grow'}, e('b', null, 'Study all ' + pc.name + ' cards'), e('span', {className:'small muted num'}, pcCards.length + ' cards, mixed')),
            e('span', {className:'chev', 'aria-hidden':'true'}, '›')),
          pc.topics.map(function(t){ return DECK[t]; }).filter(Boolean).map(function(dk){ return e(TopicRow, {key:dk.id, deck:dk, data:d, short:true, open:openDeck}); }))));
  var tools = [
    ['my-program', 'My Program', 'Your courses by semester', function(){ props.openProgram(); }, 'program'],
    ['body-map', 'Body Map', 'Conditions by body system', function(){ props.go('bodymap'); }, 'bodymap'],
    ['audio-mode', 'Audio Mode', 'Listen hands-free', function(){ props.go('audio'); }, 'audio'],
    ['shuffle-all', 'Shuffle all', CARDS.length + ' flashcards', function(){ props.startCards('all', 'learn'); }]
  ];
  return e(React.Fragment, null,
    e(Heading, {eyebrow:'Study', title:'Flashcards by course', sub:'Pick a course, then tap a sub-topic. The ring shows how many cards you know.'}),
    e(DailyReviewCard, {data:d, onStart:props.startReview}),
    flashcards,
    typeof QuickTipHome !== 'undefined' && TIPS.length ? e(QuickTipHome) : null,
    e('div', {className:'tool-grid study-tools'}, tools.map(function(t){
      return e('button', {key:t[1], className:'tool', onClick:t[3]},
        e(Icon3, {name:t[0]}),
        e('span', {className:'tool-text'}, e('b', null, t[1], ' ', lockMark(t[4] && featureLocked(t[4]))), e('span', {className:'small muted'}, t[2])));
    })),
    e('div', {className:'bento bento-a'},
    props.openTips && typeof QuickTipsTile !== 'undefined' && TIPS.length ? e(QuickTipsTile, {onClick:props.openTips}) : null,
    props.openCheats && typeof CheatTile !== 'undefined' && CHEAT_SHEETS.length ? e(CheatTile, {onClick:props.openCheats}) : null,
    props.openSurvival && typeof SurvivalTile !== 'undefined' && SURVIVAL.length ? e(SurvivalTile, {onClick:props.openSurvival}) : null),
    props.openTracks && typeof TracksSection !== 'undefined' && TRACKS.length ? e(TracksSection, {data:d, open:props.openTracks, openAll:function(){ props.openTracks(null); }}) : null,
    e('div', {className:'bento bento-b'},
    e('button', {className:'arcade-entry', onClick:props.openDives},
      e(Icon3, {name:'deep-dives'}),
      e('span', {className:'grow-text'}, e('b', null, 'Deep dives', ' ', lockMark(featureLocked('dives'))), e('span', {className:'small muted'}, 'The hardest topics, explained in depth')),
      e('span', {className:'chev', 'aria-hidden':'true'}, '›')),
    props.openEli5 && typeof Eli5Tile !== 'undefined' ? e(Eli5Tile, {onClick:props.openEli5, study:true}) : null,
    e('button', {className:'arcade-entry', onClick:props.openLessons},
      e(Icon3, {name:'audio-lessons'}),
      e('span', {className:'grow-text'}, e('b', null, 'Audio lessons', ' ', lockMark(featureLocked('lessons'))), e('span', {className:'small muted'}, 'Short spoken lessons, 5 per course')),
      e('span', {className:'chev', 'aria-hidden':'true'}, '›')),
    e('button', {className:'arcade-entry', onClick:props.openH2t},
      e(Icon3, {name:'head-to-toe'}),
      e('span', {className:'grow-text'}, e('b', null, 'Head-to-Toe Assessment', ' ', lockMark(featureLocked('h2t'))), e('span', {className:'small muted'}, 'Step-by-step guide, checklist and quiz')),
      e('span', {className:'chev', 'aria-hidden':'true'}, '›')),
    e('button', {className:'arcade-entry', onClick:function(){ props.go('strategies'); }},
      e(Icon3, {name:'strategies'}),
      e('span', {className:'grow-text'}, e('b', null, 'Test-taking strategies'), e('span', {className:'small muted'}, 'Priority, delegation, SATA and more')),
      e('span', {className:'chev', 'aria-hidden':'true'}, '›')),
    props.onRescue ? e('button', {className:'arcade-entry is-night', onClick:props.onRescue},
      e(Icon3, {name:'night-rescue'}),
      e('span', {className:'grow-text'}, e('b', null, 'Night-before rescue', ' ', lockMark(featureLocked('rescue'))), e('span', {className:'small muted'}, 'Exam tomorrow? A 30-minute session')),
      e('span', {className:'chev', 'aria-hidden':'true'}, '›')) : null,
    props.openTeas && typeof TeasTile !== 'undefined' ? e(TeasTile, {onClick:props.openTeas}) : null));
}
