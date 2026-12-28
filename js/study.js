/* RNJoy Prep: Study tab: one "Choose a topic" card that opens the topic list, then a topic's sub-topics. Plus study tools. */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26000); }, 1000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

/* ================= STUDY ================= */
/* Each sub-topic's own line icon (TOPIC_PATHS below), by topic id. No two topics share one: tests/check-content.js checks it. */
var DECK_ICON = {
  apblood:'blood', apcard:'heart', apcirc:'vessels', apendo:'butterfly', apgi:'stomach', apimm:'shield', apinteg:'skin', apmsk:'bone', apneuro:'brain', aprepro:'uterus', apresp:'lungs', apuri:'kidneys',
  asbasic:'steth', asheent:'eye', ascv:'cuff', asresp:'breath', asneuro:'hammer', asgi:'belly', asrepro:'ribbon', asmsk:'joint', asskin:'lens',
  fdvital:'thermo', fdsafety:'warn', fdlegal:'scale', fddoc:'docpen', fdskin:'bandage', fdmeds:'pill', fdbasic:'soap', fdmob:'walk', fdcomf:'sleep', fdcomm:'chat', fdteam:'laptop', fdcj:'bulb', fdoxy:'tank', fdsense:'touch', fdfluid:'glass', fdimbal:'updown', fdsurg:'scalpel', fdterm:'letters', skills:'kit', infect:'mask', prior:'lights',
  pab:'flask', pfe:'ions', pcell:'dna', pcv:'brokenheart', pcancer:'cells', pendo:'hormone', pgi:'intestine', pblood:'redcells', pimmune:'antibody', pinfect:'microbe', pinflam:'flame', pinteg:'layers', pmsk:'fracture', pneuro:'neuron', presp:'airway', prenal:'filter', prepro:'egg', pstress:'bolt',
  phfund:'pillbottle', phpain:'blister', phinf:'nomicrobe', phcv:'heartplus', phendo:'pen', phgi:'spoon', phblood:'vial', phonc:'ivbag', phimm:'shieldplus', phneuro:'waves', phmh:'smile', phresp:'inhaler',
  cardiac:'heartpulse', ekg:'monitor', resp:'spirometer', endo:'glucometer', msgi:'plate', msrenal:'urinebag', msneuro:'head', msmsk:'wheelchair', mshem:'bloodbag', msinteg:'gauze', msperi:'lamp', mssens:'ear', labs:'tube',
  mhcomm:'speech', mhmood:'mood', mhpsych:'masks', mhsub:'sprout',
  obpre:'pregnant', obld:'hospital', obnew:'baby', obpost:'motherbaby',
  pdgrowth:'ruler', pdsafety:'pin', pdresp:'balloon', pdcardhem:'hearts', pdgi:'bottle', pdneuro:'helmet', pdmile:'teddy', pdimm:'syringe',
  ccshock:'down', ccresp:'ventilator', cccard:'pulse', cctrauma:'ambulance',
  grchange:'elder', grsafety:'cane', grcog:'thought',
  chepi:'bars', chpop:'houses', chdis:'storm',
  lmdeleg:'hands', lmqual:'clip', lwcons:'lock', lwliab:'gavel',
  nuther:'bowl', nusupp:'cup', nulife:'apple',
  pfrole:'cap', pfcomm:'people', rsdesign:'microscope', rsebp:'calc',
  cxcrisis:'buoy', cxcardmet:'links', cxmulti:'puzzle',
  nxtest:'checklist', nxcj:'compass', nxrev:'finish'
};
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
  pill:['M4.5 13 13 4.5a4.2 4.2 0 0 1 6 6L10.5 19a4.2 4.2 0 0 1-6-6z', 'm8.8 8.8 6 6'],
  soap:['M4 11h16v9H4z', 'M7 11V8h10v3', 'M10 5h.01', 'M14 4.5h.01'],
  steth:['M6 3v5a4 4 0 0 0 8 0V3', 'M10 12v3a5 5 0 0 0 10 0v-1', 'M20 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z'],
  lights:['M8 2.5h8v19H8z', 'M12 8.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z', 'M12 13.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z', 'M12 18.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z'],
  tube:['M9 3h6', 'M10 3v13.5a2 2 0 0 0 4 0V3', 'M10 10h4'],
  target:['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z', 'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z', 'M12 12h.01'],
  vessels:['M12 3v6', 'M12 9c0 3-6 2-6 6v6', 'M12 9c0 3 6 2 6 6v6', 'M12 13v8'],
  stomach:['M10 2.5v5c0 2-1 3-2.5 4C5 13 4 15 4 17c0 2.5 2 4.5 4.5 4.5 6 0 11.5-4 11.5-10C20 8 18 6 15.5 6c-1 0-2 .5-2.5 1.5v-5', 'M4 17v4.5'],
  skin:['M3 9.5h18', 'M3 14.5c3-2 6 2 9 0s6 2 9 0', 'M3 20h18', 'M8 9.5C8 6 9 4 11 3', 'M15 9.5c0-2.5.8-4 2.3-5'],
  uterus:['M9 7h6c0 4-1 5.5-1 8v6h-4v-6c0-2.5-1-4-1-8z', 'M9 7C6.5 4.5 4 5 3.5 8', 'M15 7c2.5-2.5 5-2 5.5 1', 'M3.5 11.5a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.4z', 'M20.5 11.5a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.4z'],
  kidneys:['M8.5 3.5C5 3.5 3 7 3 10.5S5 17 7.5 17c2 0 2.8-1.5 2.3-3-.5-1.4-1.3-2-1.3-3.5s2-2 2-4c0-1.8-.7-3-2-3z', 'M15.5 3.5c3.5 0 5.5 3.5 5.5 7S19 17 16.5 17c-2 0-2.8-1.5-2.3-3 .5-1.4 1.3-2 1.3-3.5s-2-2-2-4c0-1.8.7-3 2-3z', 'M10.5 11c1 2 1 6 1 10', 'M13.5 11c-1 2-1 6-1 10'],
  cuff:['M9.5 13.5a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11z', 'm9.5 8 2.5-2.5', 'M9.5 13.5v3c0 3 5 3 5 0', 'M17 21.5c2 0 3.5-1.5 3.5-4s-1.5-5-3-5-3 2.5-3 5 .5 4 2.5 4z'],
  breath:['M3 8.5h10a3 3 0 1 0-3-3', 'M3 12.5h15a3 3 0 1 1-3 3', 'M3 16.5h7a2.5 2.5 0 1 1-2.5 2.5'],
  hammer:['M4 4.5 13 3l-2 7z', 'm10 7 10.5 13.5'],
  belly:['M6 2.5c1 4-2 5-2 10s2 6 2 9', 'M18 2.5c-1 4 2 5 2 10s-2 6-2 9', 'M12 6v4', 'M12 15v4', 'M7.5 12.5H10', 'M14 12.5h2.5', 'M12 12.5h.01'],
  joint:['M7 2.5v5a4 4 0 0 0 4 4', 'M13 2.5v4', 'M7 21.5v-4a4 4 0 0 1 4-4', 'M13 21.5v-3', 'M13 15.5a3.5 3.5 0 1 0 0-7', 'M18.5 8a7 7 0 0 1 0 8'],
  lens:['M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13z', 'm15.3 15.3 5.2 5.2', 'M8.5 9h.01', 'M12.5 9.5h.01', 'M10 13h.01'],
  chat:['M3 3.5h11v8H7.5L4.5 14v-2.5H3z', 'M17 8.5h4v8h-1.5V19l-3-2.5H10v-2'],
  laptop:['M5 5h14v10H5z', 'M2.5 19h19', 'M12 7.5v5', 'M9.5 10h5'],
  tank:['M8 21.5V9a4 4 0 0 1 8 0v12.5z', 'M12 5V2.5', 'M9.5 2.5h5', 'M8 13h8', 'M8 17h8'],
  touch:['M9 13V5.5a1.5 1.5 0 0 1 3 0V11l5 1.2c1.3.3 2 1.2 1.8 2.5L18 21.5h-7.5L6 15.5c-.8-1.2.8-2.7 2-1.7z', 'M6.5 7.5a4 4 0 1 1 8 0'],
  glass:['M5.5 3h13l-1.5 18.5H7z', 'M6.2 10c2-1.5 4 1.5 6 0s3.8 1.5 5.6 0'],
  updown:['M7.5 21V4', 'm4 7.5 3.5-3.5L11 7.5', 'M16.5 3v17', 'm13 16.5 3.5 3.5 3.5-3.5'],
  scalpel:['m3 21 8.5-8.5', 'M9 11 17 3c2.5 0 4 1.5 4 4l-8 8z', 'm3 21 5-1.5 5-4.5'],
  letters:['m2.5 18 4.5-12 4.5 12', 'M4 14h6', 'M17.5 18a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4z', 'M20.7 11.5V18'],
  kit:['M3 8h18v12H3z', 'M8.5 8V4.5h7V8', 'M12 11v6', 'M9 14h6'],
  mask:['M5.5 8.5c4-2 9-2 13 0v6c-3 4.5-10 4.5-13 0z', 'M5.5 9.5C2 9 2 14 5.5 14', 'M18.5 9.5c3.5-.5 3.5 4.5 0 4.5', 'M9 11.5h6', 'M9 14.5h6'],
  flask:['M9 3h6', 'M10 3v6L4.5 18.5A1.8 1.8 0 0 0 6 21h12a1.8 1.8 0 0 0 1.5-2.5L14 9V3', 'M7.5 14.5h9'],
  ions:['M7.5 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10z', 'M16.5 21a5 5 0 1 0 0-10 5 5 0 0 0 0 10z', 'M5.5 8h4', 'M7.5 6v4', 'M14.5 16h4'],
  brokenheart:['M12 20s-7.5-4.5-7.5-10A4.3 4.3 0 0 1 12 7.3 4.3 4.3 0 0 1 19.5 10c0 5.5-7.5 10-7.5 10z', 'm12 7.3-2 3.5 3.5 2-2 3.7'],
  cells:['M9 11a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9z', 'M16.5 15a4 4 0 1 0 0-8 4 4 0 0 0 0 8z', 'M9.5 21.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9z', 'M9 6.5h.01', 'M16.5 11h.01', 'M9.5 17h.01'],
  hormone:['m8 4 5 3v5.5l-5 3-5-3V7z', 'M13 12.5 17 15v4.5', 'M17 15l4-2.5'],
  intestine:['M8 2.5V5a2 2 0 0 0 2 2h7a2.5 2.5 0 0 1 0 5H7a2.5 2.5 0 0 0 0 5h8a2 2 0 0 1 2 2v2.5'],
  redcells:['M8 12.5a5 5 0 1 0 0-10 5 5 0 0 0 0 10z', 'M8 9a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z', 'M15.5 21.5a5 5 0 1 0 0-10 5 5 0 0 0 0 10z', 'M15.5 18a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z'],
  antibody:['M10 21.5V12L4.5 5', 'M14 21.5V12l5.5-7', 'm2.5 9.5 3.5 4', 'm21.5 9.5-3.5 4'],
  layers:['m12 3 9 4.5-9 4.5-9-4.5z', 'm3 12 9 4.5 9-4.5', 'm3 16.5 9 4.5 9-4.5'],
  fracture:['M12 9.5 9.5 7a2 2 0 0 0-2-2.5 2 2 0 0 0-3 2.5 2 2 0 0 0 2.5 3l2 2', 'm12 15 2 2a2 2 0 0 0 3 2.5 2 2 0 0 0 2.5-3 2 2 0 0 0-3-2.5l-2-2', 'M14 3.5V6', 'M20 9.5h-2.5'],
  neuron:['M8.5 11.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6z', 'M8.5 5.5v-3', 'M5.7 7.5 3 6', 'm6 10.5-2.5 2.5', 'm10.7 10.7 6 6', 'M16.7 16.7h4', 'M16.7 16.7v4', 'm11.3 7.5 2.7-1.5'],
  airway:['M12 2.5V9', 'm12 9-6 5v3', 'm12 9 6 5v3', 'm6 14-3.5 1', 'm18 14 3.5 1', 'M6 20.5a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.4z', 'M18 20.5a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.4z'],
  filter:['M3.5 4h17l-6.5 8.5V18l-4 2.5v-8z'],
  egg:['M14 18.5a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13z', 'M14 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z', 'M7.5 12H6', 'M5 13.2a1.2 1.2 0 1 0 0-2.4', 'M4 12c-1 0-.8 1.5-2 1.5'],
  pillbottle:['M7 3h10v4H7z', 'M8 7v1.5L6 11v10.5h12V11l-2-2.5V7', 'M6 13.5h12', 'M6 18h12'],
  blister:['M4.5 3h15v18h-15z', 'M9 9a1.7 1.7 0 1 0 0-3.4A1.7 1.7 0 0 0 9 9z', 'M15 9a1.7 1.7 0 1 0 0-3.4A1.7 1.7 0 0 0 15 9z', 'M9 13.7a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.4z', 'M15 13.7a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.4z', 'M9 18.4A1.7 1.7 0 1 0 9 15a1.7 1.7 0 0 0 0 3.4z', 'M15 18.4a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.4z'],
  nomicrobe:['M12 21.5a9.5 9.5 0 1 0 0-19 9.5 9.5 0 0 0 0 19z', 'm5.3 5.3 13.4 13.4', 'M13.5 7.5a4 4 0 0 1 3 3', 'M7.5 12.5a4.5 4.5 0 0 0 4 4', 'M15 6l.5-1', 'M8.5 17.5 8 18.5'],
  heartplus:['M12 20s-7.5-4.5-7.5-10A4.3 4.3 0 0 1 12 7.3 4.3 4.3 0 0 1 19.5 10c0 5.5-7.5 10-7.5 10z', 'M12 10v5', 'M9.5 12.5h5'],
  pen:['m14.5 3 6.5 6.5-10 10L4.5 13z', 'm11 6.5 6.5 6.5', 'm7.5 16.5-5 5'],
  spoon:['M16.5 11c2.5 0 4.5-2 4.5-4.3S19 2.5 16.5 2.5 12 4.5 12 6.7 14 11 16.5 11z', 'm13.3 9.8-10.3 11'],
  vial:['M8 2.5h8V6H8z', 'M9.5 6v2C7.5 9 7 10 7 11.5v10h10v-10C17 10 16.5 9 14.5 8V6', 'M12 12.5s2 2 2 3.5a2 2 0 0 1-4 0c0-1.5 2-3.5 2-3.5z'],
  ivbag:['M12 2v2', 'M7 4h10v9c0 2-2 3-3.5 3h-3C9 16 7 15 7 13z', 'M7 9h10', 'M12 16v3', 'M12 21.5h.01'],
  shieldplus:['M12 3 4.5 6v6c0 4.5 3.2 7.6 7.5 9 4.3-1.4 7.5-4.5 7.5-9V6z', 'M12 8.5v6', 'M9 11.5h6'],
  waves:['M2.5 7c1.5-4 3-4 4.5 0s3 4 4.7 0 3.3-4 4.8 0 3 4 5 0', 'M2.5 16.5h3l1.5-4 2 8 2-8 2 8 2-8 1.5 4h5'],
  smile:['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z', 'M8 14c1.5 3 6.5 3 8 0', 'M9 9.5h.01', 'M15 9.5h.01'],
  inhaler:['M10 3h7v10h-7z', 'M8.5 10v11.5h-5V16h5', 'M8.5 13h10v3.5l-10 5'],
  heartpulse:['M12 20s-7.5-4.5-7.5-10A4.3 4.3 0 0 1 12 7.3 4.3 4.3 0 0 1 19.5 10c0 5.5-7.5 10-7.5 10z', 'M2 13h6l1.5-3 2.5 6 1.5-3H22'],
  spirometer:['M3.5 3h5v15h-5z', 'M9.5 3h5v15h-5z', 'M15.5 3h5v15h-5z', 'M3 21.5h18', 'M6 14.5h.01', 'M12 10.5h.01', 'M18 6.5h.01'],
  glucometer:['M6 2.5h12v14a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4z', 'M9 6h6v5H9z', 'M12 15h.01', 'M12 20.5v2'],
  urinebag:['M6 7h12v11c0 2-1.5 3-3 3H9c-1.5 0-3-1-3-3z', 'M12 7V4.5a2 2 0 0 1 4 0', 'M6 14h12', 'M9 10.5h2'],
  head:['M9 21.5v-3.5c-3-1.5-4.5-4-4.5-7A7.5 7.5 0 0 1 12 3.5c4 0 6.5 2.5 7 6l1.5 3.5h-2V16a2 2 0 0 1-2 2H15v3.5', 'M12 8v5', 'M9.5 10.5h5'],
  wheelchair:['M9.5 5a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2z', 'M9.5 8v6.5h6l2.5 5.5h2', 'M9.5 11h5', 'M6.5 11.5a5.5 5.5 0 1 0 7.5 7'],
  bloodbag:['M6 3.5h12v11c0 2-1.5 3-3.5 3h-5c-2 0-3.5-1-3.5-3z', 'M12 17.5v4', 'M12 6.5s2.5 2.7 2.5 4.5a2.5 2.5 0 0 1-5 0c0-1.8 2.5-4.5 2.5-4.5z'],
  gauze:['M3.5 3.5h17v17h-17z', 'M8 8h8v8H8z', 'M3.5 8H8', 'M16 16h4.5'],
  lamp:['M12 2.5V6', 'M4 14a8 8 0 0 1 16 0z', 'M8 17.5 7 21', 'M12 17.5V21', 'm16 17.5 1 3.5'],
  balloon:['M12 15.5c3.5 0 5.5-3.5 5.5-7a5.5 5.5 0 0 0-11 0c0 3.5 2 7 5.5 7z', 'M12 15.5c0 2-2 2.5-1 4 .6 1 1 1 1 2.5', 'M12 6a2.5 2.5 0 0 1 2.5 2.5'],
  hearts:['M9 17s-6.5-4-6.5-8.5A3.7 3.7 0 0 1 9 6.2a3.7 3.7 0 0 1 6.5 2.3C15.5 13 9 17 9 17z', 'M17.5 21.5s-3.5-2.2-3.5-4.5a1.9 1.9 0 0 1 3.5-1.2A1.9 1.9 0 0 1 21 17c0 2.3-3.5 4.5-3.5 4.5z'],
  bottle:['M10.5 5V3.5a1.5 1.5 0 0 1 3 0V5', 'M8 5h8v3H8z', 'M8 8c-1 1-1.5 2-1.5 3.5v10h11v-10C17.5 10 17 9 16 8', 'M6.5 13H10', 'M6.5 17H10'],
  helmet:['M3.5 16a8.5 8.5 0 0 1 17 0z', 'M3.5 16v2.5h17V16', 'M9 8.5V12', 'M12 7.5V12', 'M15 8.5V12'],
  syringe:['m16.5 2.5 5 5', 'm19 5-3 3', 'm12.5 4.5 7 7', 'm14 6-9 9v4h4l9-9', 'm5 19-2.5 2.5', 'm10.5 9.5 2 2'],
  ventilator:['M3 3.5h12V14H3z', 'M5.5 9H7l1.5-2.5 2 4L12 9h.5', 'M6 14v7', 'M12 14v7', 'M15 7h3a3 3 0 0 1 3 3v5a2.5 2.5 0 0 1-5 0'],
  apple:['M12 7.5c-2-1.5-7-1.5-7 4.5 0 5 3 9 5 9 1 0 1-.5 2-.5s1 .5 2 .5c2 0 5-4 5-9 0-6-5-6-7-4.5z', 'M12 7.5c0-2 .8-4 3-5'],
  people:['M8.5 10.5a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4z', 'M2.5 20v-1.5a6 6 0 0 1 12 0V20', 'M16 4.5a3 3 0 0 1 0 5.8', 'M17.5 13.5a5.5 5.5 0 0 1 4 5V20'],
  links:['M12 11.5a4.3 4.3 0 1 0 0-8.6 4.3 4.3 0 0 0 0 8.6z', 'M7.8 19.5a4.3 4.3 0 1 0 0-8.6 4.3 4.3 0 0 0 0 8.6z', 'M16.2 19.5a4.3 4.3 0 1 0 0-8.6 4.3 4.3 0 0 0 0 8.6z'],
  checklist:['m3 6 1.5 1.5L7.5 4.5', 'm3 13 1.5 1.5 3-3', 'm3 20 1.5 1.5 3-3', 'M11.5 6H21', 'M11.5 13H21', 'M11.5 20H21'],
  compass:['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z', 'm15.5 8.5-2 5-5 2 2-5z'],
  gavel:['m13 3 6 6', 'm10.5 5.5 6 6', 'm12 4-3 3 6 6 3-3', 'm11.5 10.5-8 8', 'M13 21h8'],
  book:['M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z', 'M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5', 'M8 7.5h8'],
  bulb:['M9.5 18h5', 'M10.5 21h3', 'M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z'],
  pushpin:['M9 3h6', 'M10 3v6l-3 4h10l-3-4V3', 'M12 13v8']
};
function TopicIcon(props){
  var paths = TOPIC_PATHS[props.name] || TOPIC_PATHS.book;
  return e('svg', {className:props.className || 'topic-ic', viewBox:'0 0 24 24', width:24, height:24, fill:'none', stroke:'currentColor', strokeWidth:2, strokeLinecap:'round', strokeLinejoin:'round', 'aria-hidden':'true', focusable:'false'},
    paths.map(function(d, i){ return e('path', {key:i, d:d}); }));
}
function deckIcon(dk){ return DECK_ICON[dk.id] || 'book'; }
/* "A&P: Cardiac" → "Cardiac": the course row already says which course it is. */
function shortDeckName(dk){ return dk.name.replace(/^(A&P|Assessment|Patho|Pharm|OB|Peds|MH|Crit|Gero|Community|Leadership|Law|Nutrition|Professional|Research|Complex|NCLEX):\s*/, ''); }

/* Each topic's (course's) line icon in the "Choose a topic" list, by course id. */
var COURSE_ICON = {
  'c-ap':'bone', 'c-assess':'steth', 'c-found':'kit', 'c-patho':'microbe', 'c-pharm':'pill', 'c-medsurg':'heartpulse', 'c-mental':'brain', 'c-ob':'pregnant', 'c-peds':'teddy', 'c-crit':'monitor',
  'c-gero':'elder', 'c-comm':'houses', 'c-lead':'people', 'c-law':'scale', 'c-nutr':'apple', 'c-prof':'cap', 'c-ebp':'microscope', 'c-complex':'puzzle', 'c-nclex':'checklist'
};
/* One row of the topic and sub-topic lists: icon, name, then "234 cards", or a thin bar and "12 of 234 known" once some are known.
 * Never 0%: a row with nothing known yet only says how many cards it has. */
function PickRow(props){
  var n = props.n, m = props.m, some = m > 0 && m < n;
  return e('button', {className:'li pick-row' + (props.className ? ' ' + props.className : ''), 'data-pick':props.id, onClick:props.onClick},
    e('span', {className:'pick-ic', 'aria-hidden':'true'}, props.icon),
    e('span', {className:'grow'},
      e('b', {className:'pick-name'}, props.name, props.locked ? e(React.Fragment, null, e(LockIcon, {className:'bubble-lock'}), e('span', {className:'sr-only'}, ' (Premium)')) : null),
      m ? e(Bar, {value:some ? Math.max(1, Math.min(99, pct(m, n))) : 100, tone:some ? '' : 'good'}) : null,
      e('span', {className:'small muted num'}, m ? m + ' of ' + n + ' known' : n + (n === 1 ? ' card' : ' cards'))),
    e('span', {className:'chev', 'aria-hidden':'true'}, '›'));
}
/* A sub-topic row; the lock shows when the student's plan opens none of its cards. */
function TopicRow(props){
  var dk = props.deck, cs = CARDS.filter(function(c){ return c.deck === dk.id; });
  return e(PickRow, {id:dk.id, icon:e(TopicIcon, {name:deckIcon(dk)}), name:shortDeckName(dk), n:cs.length, m:knownOf(cs, props.data), locked:!isPremium() && !cs.some(cardFree), onClick:function(){ props.open(dk.id); }});
}
/* The order of the topic list: the student's own courses first (Pick your semester), or NCLEX test plan order. */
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
/* How many of a list of cards the student knows (last rated Hard, Good or Easy). */
function knownOf(cs, d){ return cs.filter(function(c){ return d.mastered[c.id]; }).length; }
function courseCards(c){ return CARDS.filter(function(x){ return c.topics.indexOf(x.deck) !== -1; }); }
/* The cards opened last from Study: {course, deck}, deck null for "Study all". Kept in d.lastCards (App, startCards). A student from before
 * this was kept gets the topic of the card rated last (or, for old progress without a time, the card learned last). Null = nothing studied yet. */
function lastStudied(d){
  function of(id){
    if (typeof id !== 'string') return null;
    if (id.indexOf('course:') === 0) return COURSE[id.slice(7)] ? {id:id, course:COURSE[id.slice(7)], deck:null} : null;
    var co = COURSES.filter(function(c){ return c.topics.indexOf(id) !== -1; })[0];
    return co && DECK[id] ? {id:id, course:co, deck:DECK[id]} : null;
  }
  var kept = d.lastCards && of(d.lastCards.id);
  if (kept) return kept;
  var deckOf = {}, best = null, t = -1;
  CARDS.forEach(function(c){ deckOf[c.id] = c.deck; });
  Object.keys(d.mastered).concat(Object.keys(d.srs || {})).forEach(function(id){
    var at = d.srs && d.srs[id] && d.srs[id].t || 0;
    if (deckOf[id] && at >= t) { t = at; best = deckOf[id]; }
  });
  return best ? of(best) : null;
}
/* The one card at the top of Flashcards: shows the last topic, opens the list. */
function TopicPicker(props){
  var last = props.last;
  return e('button', {className:'topic-picker', onClick:props.onOpen},
    e('span', {className:'pick-ic', 'aria-hidden':'true'}, last ? e(TopicIcon, {name:COURSE_ICON[last.course.id]}) : e(NavIcon, {name:'cards'})),
    e('span', {className:'grow-text'},
      e('span', {className:'small topic-picker-label'}, 'Choose a topic'),
      e('b', null, last ? last.course.name : 'All topics'),
      last ? e('span', {className:'small muted'}, last.deck ? shortDeckName(last.deck) : 'All sub-topics') : null),
    e('span', {className:'chev', 'aria-hidden':'true'}, '›'));
}
/* The full-screen list the picker opens. The search box finds sub-topics in every topic. */
function TopicList(props){
  var d = props.data, last = props.last, f = props.filter.trim();
  var groups = f ? deckGroups(null, props.filter) : [];
  if (f && typeof semNclex === 'function' && semNclex()) groups = semSort(groups, function(g){ return g.course.id; });
  return e(React.Fragment, null,
    e(BackBtn, {onClick:props.onBack, label:'Back'}),
    e(Heading, {eyebrow:'Study · Flashcards', title:'Choose a topic', sub:null}),
    e(TopicFilter, {id:'study-filter', value:props.filter, onChange:props.setFilter}),
    f ? (groups.length ? groups.map(function(g){
        return e('div', {key:g.course.id, className:'stack fc-group'},
          e('h2', null, g.course.name),
          e('div', {className:'list'}, g.decks.map(function(dk){ return e(TopicRow, {key:dk.id, deck:dk, data:d, open:props.openDeck}); })));
      }) : e(NoTopics))
    : e(React.Fragment, null,
      last ? e('button', {className:'topic-picker is-continue', onClick:function(){ props.openDeck(last.id); }},
        e('span', {className:'pick-ic', 'aria-hidden':'true'}, e(NavIcon, {name:'tour'})),
        e('span', {className:'grow-text'}, e('b', null, 'Continue: ' + last.course.name), e('span', {className:'small muted'}, last.deck ? shortDeckName(last.deck) : 'All sub-topics')),
        e('span', {className:'chev', 'aria-hidden':'true'}, '›')) : null,
      e('div', {className:'list topic-names'}, studyCourseOrder().map(function(id){
        var cs = courseCards(COURSE[id]);
        return e(PickRow, {key:id, id:id, className:COURSE[id].name.length > 30 ? 'is-long' : '', icon:e(TopicIcon, {name:COURSE_ICON[id]}), name:COURSE[id].name, n:cs.length, m:knownOf(cs, d), onClick:function(){ props.openTopic(id); }});
      }))));
}
/* One topic, opened from the list: every card mixed, then its sub-topics. */
function StudyCourse(props){
  var c = props.course, d = props.data, cs = courseCards(c);
  return e(React.Fragment, null,
    e('div', {className:'row between'},
      e(BackBtn, {onClick:props.onBack, label:'All topics'}),
      e('button', {className:'view-all', onClick:function(){ props.openCourse(c.id); }}, 'View all ›')),
    e(Heading, {eyebrow:'Study · Flashcards', title:c.name, sub:null}),
    e('div', {className:'list'},
      e(PickRow, {id:'all', className:'topic-all', icon:e(NavIcon, {name:'shuffle'}), name:'Study all ' + c.name, n:cs.length, m:knownOf(cs, d), onClick:function(){ props.openDeck('course:' + c.id); }}),
      c.topics.map(function(t){ return DECK[t]; }).filter(Boolean).map(function(dk){ return e(TopicRow, {key:dk.id, deck:dk, data:d, open:props.openDeck}); })));
}

function StudyHome(props){
  var d = props.data;
  var fs = useNavState('study.filter', '', {quiet:true}); var filter = fs[0], setFilter = fs[1];
  var last = lastStudied(d);
  function openDeck(id){ props.startCards(id, 'learn'); }
  /* courseId: null = the Study tab, 'topics' = the topic list, a course id = that topic's sub-topics. Each is a step for Back (js/nav.js). */
  if (COURSE[props.courseId]) return e(StudyCourse, {course:COURSE[props.courseId], data:d, openDeck:openDeck, openCourse:props.openCourse, onBack:function(){ props.setCourseId('topics'); }});
  if (props.courseId === 'topics') return e(TopicList, {data:d, last:last, filter:filter, setFilter:setFilter, openDeck:openDeck, onBack:function(){ props.setCourseId(null); },
    openTopic:function(id){ if (COURSE[id].topics.length > 1) props.setCourseId(id); else openDeck('course:' + id); }});   /* no sub-topics: straight to the cards */
  var flashcards = e(TopicPicker, {last:last, onOpen:function(){ setFilter(''); props.setCourseId('topics'); }});
  var tools = [
    ['my-program', 'My Program', 'Your courses by semester', function(){ props.openProgram(); }, 'program'],
    ['body-map', 'Body Map', 'Conditions by body system', function(){ props.go('bodymap'); }, 'bodymap'],
    ['audio-mode', 'Audio Mode', 'Listen hands-free', function(){ props.go('audio'); }, 'audio'],
    ['shuffle-all', 'Shuffle all', CARDS.length + ' flashcards', function(){ props.startCards('all', 'learn'); }]
  ];
  return e(React.Fragment, null,
    e(Heading, {eyebrow:'Study', title:'Flashcards', sub:'Pick a topic, then study its cards.'}),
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
