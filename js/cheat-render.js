/* RNJoy Prep: draws one cheat sheet as HTML. Shared by the app (js/cheat-sheets.js) and the light-only print page (cheat.html),
 * so the sheet looks the same in both. No React and no app code needed. */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26000); }, 1000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

var CS_RANGE_NOTE = 'Ranges vary by lab and textbook. Always use your program’s values.';
/* Free plan rule (the same one js/plan.js uses): every Foundations sheet, every sheet marked free:true (free for everyone,
 * such as Drug Endings Made Simple), and the first of the other sheets in each other course. */
function cheatFreeByRule(sheets, id){
  var i = -1;
  sheets.forEach(function(x, j){ if (x.id === id) i = j; });
  if (i < 0) return false;
  var x = sheets[i];
  return !!x.free || x.course === 'c-found' || !sheets.slice(0, i).some(function(y){ return y.course === x.course && !y.free; });
}

/* ---------- "Test yourself on this": 10 practice questions under every cheat sheet ----------
 * Each sheet's quiz: key (the address, app.html?quiz=<key>), label (the button says "Try 10 free questions on <label> →"),
 * topics (question topics from data/topics.js) and re (other questions whose wording matches, from any topic).
 * The Free plan has only its free questions (every Foundations question, and the first 10 of each other course). Each
 * set keeps only questions on its sheet's subject (CHEAT_QUIZ_NOT and cheatQuizMatch below), and where fewer than 10 free
 * questions are on-topic, RNJOY.SHEET_QUIZ_TOPUP (data/cheat-sheets.js) opens on-topic Premium questions inside that set.
 * Every pool has at least 10 free questions (tests/check-content.js checks this). The app builds the set with sheetQuizPool
 * and sheetQuizFree in js/cheat-sheets.js. */
var CHEAT_QUIZ = {
  'cs-vitals':      {key:'vitals', label:'vital signs', topics:['fdvital']},
  'cs-isolation':   {key:'infection', label:'isolation and PPE', topics:['infect'], re:'\\bisolation\\b|\\bprecautions\\b|\\bPPE\\b|\\bN95\\b'},
  'cs-labs':        {key:'labs', label:'lab values', topics:['labs'], re:'\\b(potassium|sodium|glucose|hemoglobin|hematocrit|platelets?|INR|creatinine|BUN|WBC|calcium|magnesium|albumin|troponin|lactate)\\b[^.?!]{0,40}\\d'},
  'cs-diabetes':    {key:'diabetes', label:'diabetes', topics:[], re:'hypoglyc|hyperglyc|\\binsulin|blood glucose|blood sugar|diabet|\\bDKA\\b|ketoacidosis'},
  'cs-heartfailure': {key:'heart-failure', label:'heart failure', topics:[], re:'heart failure|\\bCHF\\b|\\bHFrEF\\b|\\bHFpEF\\b|\\bBNP\\b', not:["CQ65", "FQ35", "GQ42", "XQ12", "XQ14", "XQ18", "XQ19", "XQ3", "XQ30", "XQ31", "XQ49", "XQ6", "cov10a-q-lmqual-2", "cov7b-q-fdcomm-12", "cov9c-q-fdcomf-15", "eli5-q-discharge-planning-3", "eli5-q-palliative-hospice-1", "pn-q-1256", "pn-q-337", "pn-q-830", "q7-cxmulti-1", "q7-cxmulti-11", "q7-cxmulti-3", "q7-cxmulti-7", "q8-ascv-16", "q8-cxcardmet-1", "q8-cxcardmet-10", "q8-cxcardmet-14", "q8-cxcardmet-15", "q8-cxcardmet-16", "q8-cxcardmet-23", "q8-cxcardmet-28", "q8-cxcardmet-7", "q8-cxcrisis-28", "q8-cxmulti-11", "q8-cxmulti-14", "q8-cxmulti-18", "q8-cxmulti-22", "q8-cxmulti-25", "q8-cxmulti-32", "q8-cxmulti-8", "q8-cxmulti-9", "q8-grchange-21", "q8-lmdeleg-18", "q8-lmdeleg-26", "q8-lmqual-29", "q8-mshem-3", "q8-obpre-15", "q8-pblood-3", "q8-pdcardhem-1", "q8-pdcardhem-8", "q8-pfe-4", "q8-phcv-1", "q9-lmdeleg-2"]},
  'cs-abg':         {key:'abgs', label:'ABGs', topics:['pab'], re:'\\bABGs?\\b|arterial blood gas|\\b(respiratory|metabolic) (acidosis|alkalosis)\\b|\\bPaCO|\\bHCO'},
  'cs-fluids':      {key:'fluids', label:'fluids and electrolytes', topics:['pfe', 'fdfluid', 'fdimbal']},
  'cs-highalert':   {key:'high-alert', label:'high-alert medicines', topics:[], re:'\\bheparin|\\binsulin|warfarin|enoxaparin|\\bopioids?\\b|morphine|hydromorphone|fentanyl|potassium chloride|magnesium sulfate'},
  'cs-antidotes':   {key:'med-safety', label:'antidotes and reversal agents', topics:['fdmeds'], re:'antidote|reversal agent|naloxone|protamine|flumazenil|acetylcysteine|idarucizumab'},
  'cs-therapeutic': {key:'communication', label:'communication', topics:['fdcomm'], re:'most therapeutic|therapeutic (communication|response)'},
  'cs-psychmeds':   {key:'mental-health', label:'psych med safety', topics:['mhcomm', 'phmh'], re:'lithium|clozapine|\\bSSRIs?\\b|\\bMAOIs?\\b|antipsychotic|serotonin syndrome|neuroleptic malignant'},
  'cs-pregnancy':   {key:'pregnancy', label:'pregnancy warning signs', topics:['obpre'], re:'preeclampsia|eclampsia|placenta previa|placental abruption'},
  'cs-postpartum':  {key:'maternity', label:'postpartum and newborn care', topics:['obpre', 'obpost', 'obnew'], re:'\\bpostpartum\\b|\\bnewborns?\\b|\\bneonat|\\blochia\\b|\\bfundus\\b|\\bfundal\\b'},
  'cs-pedsresp':    {key:'breathing', label:'kids’ breathing emergencies', topics:['pdresp', 'fdoxy'], re:'\\bcroup\\b|epiglottitis|bronchiolitis|\\bRSV\\b|respiratory syncytial|\\basthma'},
  'cs-pedssafety':  {key:'pediatrics', label:'keeping kids safe', topics:['pdgrowth', 'pdsafety'], re:'\\bcar seats?\\b|\\btoddlers?\\b|\\bpreschoolers?\\b'},
  'cs-shock':       {key:'shock', label:'shock and sepsis', topics:['ccshock'], re:'\\bshock\\b|\\bsepsis\\b|\\bseptic\\b'},
  'cs-neuro':       {key:'neuro', label:'stroke and brain emergencies', topics:[], re:'\\bstroke\\b|intracranial|\\bICP\\b|\\bseizures?\\b|head injury|Glasgow|alteplase|thrombolytic|\\bTIA\\b'},
  'cs-delirium':    {key:'delirium', label:'delirium and dementia', topics:[], re:'delirium|dementia|Alzheimer'},
  'cs-gerosafety':  {key:'older-adults', label:'older adults and safety', topics:['grchange', 'grsafety'], re:'fall risk|fall prevention|prevent falls|risk for falls|bed alarm|\\brestraints?\\b'},
  'cs-priority':    {key:'priority', label:'prioritization', topics:['prior']},
  'cs-positioning': {key:'positioning', label:'positioning the client', topics:['fdmob'], re:'Fowler|Trendelenburg|\\bsupine\\b|\\bprone\\b|\\bSims\\b|log-?roll'},
  'cs-endings':     {key:'medications', label:'drug families and endings', topics:[], reTopics:['fdmeds', 'phfund', 'phpain', 'phinf', 'phcv', 'phendo', 'phgi', 'phblood', 'phonc', 'phimm', 'phneuro', 'phmh', 'phresp'],
                     re:'\\b(cef|ceph)[a-z]+|\\b[a-z]+(olol|pril|sartan|dipine|thiazide|semide|statin|fibrate|parin|xaban|gatran|grel|grelor|teplase|cillin|penem|thromycin|micin|mycin|floxacin|cycline|nidazole|conazole|vir|prazole|tidine|setron|sone|olone|gliptin|gliflozin|glutide|glitazone|pressin|thyroxine|dronate|terol|tropium|lukast|sonide|phylline|tadine|profen|coxib|codone|morphone|caine|flurane|curonium|azepam|azolam|oxetine|opram|traline|triptyline|ipramine|apine|idone|triptan|toin|stigmine|dopa|osin|asteride|afil|mab|platin|rubicin)\\b|\\bdrug (class|family|ending)|\\bending\\b'},
  'cs-words':       {key:'medical-terms', label:'medical terms and documentation', topics:['fdterm', 'fddoc']}
};
/* Off-topic questions taken out of each sheet's set (hand review, December 2026; reasons in QUIZ-SETS-REVIEW.md). */
var CHEAT_QUIZ_NOT = {
  'cs-isolation': ["FQ117", "FQ120", "FQ121", "FQ123", "FQ124", "FQ31", "Q522", "ZQ9", "cov-q-fdcomf-2", "cov-q-infect-6", "cov-q-infect-7", "cov-q-infect-8", "cov6-q-fdsense-4", "cov6-q-infect-1", "cov6-q-infect-17", "cov6-q-infect-18", "cov6-q-infect-19", "cov6-q-infect-2", "cov6-q-infect-3", "cov6-q-infect-4", "cov6-q-infect-5", "cov8a-q-infect-1", "cov8a-q-infect-10", "cov8a-q-infect-11", "cov8a-q-infect-12", "cov8a-q-infect-13", "cov8a-q-infect-15", "cov8a-q-infect-19", "cov8a-q-infect-2", "cov8a-q-infect-20", "cov8a-q-infect-3", "cov8a-q-infect-4", "cov8a-q-infect-5", "cov8a-q-infect-6", "cov8a-q-infect-7", "cov8a-q-infect-8", "cov8a-q-infect-9", "cov8c-q-infect-1", "cov8c-q-infect-15", "cov8c-q-infect-16", "cov8c-q-infect-17", "cov8c-q-infect-18", "cov8c-q-infect-2", "cov8c-q-infect-3", "cov8c-q-infect-4", "cov8c-q-infect-5", "cov8c-q-infect-6", "cov8c-q-infect-7", "cov8c-q-infect-8", "cov8c-q-infect-9", "cov9b-q-labs-3", "eli5-q-central-lines-2", "eli5-q-injections-3", "eli5-q-sickle-crisis-4", "eli5-q-thrombocytopenia-2", "eli5-q-transplant-2", "eli5-q-urinary-catheters-2", "pn-q-1032", "pn-q-1173", "pn-q-1175", "pn-q-1228", "pn-q-346", "pn-q-347", "pn-q-350", "pn-q-351", "pn-q-354", "pn-q-355", "pn-q-356", "pn-q-357", "pn-q-385", "pn-q-386", "pn-q-388", "pn-q-390", "pn-q-391", "pn-q-392", "pn-q-393", "pn-q-394", "pn-q-395", "pn-q-396", "pn-q-397", "pn-q-398", "pn-q-399", "pn-q-400", "pn-q-401", "pn-q-402", "pn-q-403", "pn-q-404", "pn-q-405", "pn-q-406", "pn-q-409", "pn-q-410", "pn-q-411", "pn-q-413", "pn-q-415", "pn-q-416", "pn-q-417", "pn-q-418", "pn-q-419", "pn-q-420", "pn-q-421", "pn-q-422", "pn-q-423", "pn-q-424", "pn-q-425", "pn-q-426", "pn-q-427", "pn-q-429", "pn-q-430", "pn-q-434", "pn-q-439", "pn-q-440", "pn-q-441", "pn-q-442", "pn-q-443", "pn-q-444", "pn-q-496", "pn-q-508", "pn-q-525", "pn-q-526", "pn-q-536", "pn-q-976", "pn-q-977", "pn-q-978", "pn-q-979", "pn-q-980", "pn-q-981", "q7-chpop-11", "q7-infect-2", "q7-infect-3", "q8-apmsk-5", "q8-infect-2", "q8-infect-7", "q8-infect-9", "q8-mhcomm-16", "q8-mhcomm-25", "q8-nusupp-14", "q8-pdresp-13", "q8-phneuro-5", "q9-infect-2"],
  'cs-labs': ["CQ16", "CQ53", "CQ70", "MQ115", "MQ32", "OQ45", "PQ1", "PQ112", "PQ40", "PQ45", "PQ63", "PQ64", "PQ90", "Q107", "Q20", "Q216", "Q221", "Q8", "TQ10", "TQ179", "TQ209", "TQ45", "TQ46", "TQ70", "TQ94", "XQ11", "XQ12", "XQ18", "XQ19", "XQ23", "XQ28", "XQ3", "XQ30", "XQ34", "XQ37", "ZQ33", "cov-q-obpre-2", "cov4d-q-mshem-1", "cov8b-q-fdsafety-16", "cov9a-q-labs-2", "cov9b-q-labs-5", "cov9b-q-labs-7", "eli5-q-acid-base-2", "pn-q-918", "pn-q-921", "pn-q-926", "pn-q-927", "pn-q-938", "pn-q-939", "pn-q-941", "pn-q-942", "pn-q-948", "pn-q-967", "q7-cxcrisis-9", "q7-nuther-1", "q7-nxcj-6", "q7-pfe-2", "q7-phblood-1", "q8-apneuro-9", "q8-asneuro-18", "q8-cccard-26", "q8-ccshock-10", "q8-ccshock-27", "q8-cctrauma-2", "q8-cxcardmet-34", "q8-cxcrisis-10", "q8-cxcrisis-34", "q8-cxcrisis-6", "q8-cxcrisis-8", "q8-cxmulti-35", "q8-endo-1", "q8-endo-9", "q8-fdsafety-10", "q8-grchange-34", "q8-grchange-35", "q8-grsafety-34", "q8-grsafety-35", "q8-labs-1", "q8-lmdeleg-53", "q8-mhsub-26", "q8-obld-1", "q8-obnew-1", "q8-pab-2", "q8-pblood-4", "q8-pdcardhem-3", "q8-pdgi-12", "q8-pendo-4", "q8-pfe-4", "q8-phblood-1", "q8-phcv-6", "q8-phgi-1", "q8-prior-9"],
  'cs-abg': ["Q551", "TQ3", "cov11a-q-pdgi-5", "q7-pab-1", "q8-ccresp-12", "q8-cctrauma-3"],
  'cs-vitals': ["FQ10", "FQ11", "FQ13", "FQ9", "Q520", "cov-q-fdvital-2", "cov-q-fdvital-3", "eli5-q-heart-failure-3", "pn-q-331", "q7-fdvital-3", "q8-fdvital-6"],
  'cs-diabetes': ["AQ46", "AQ93", "CQ17", "DG-ms3", "FQ56", "HQ90", "MQ130", "MQ38", "PQ2", "Q275", "Q524", "TQ134", "TQ26", "XQ14", "XQ17", "XQ18", "XQ2", "XQ27", "XQ30", "XQ31", "XQ40", "XQ49", "XQ8", "ZQ33", "cov-q-fdcomf-7", "cov-q-msmsk-1", "cov-q-pab-3", "cov-q-pfrole-2", "cov-q-pfrole-5", "cov-q-prepro-4", "cov11a-q-pdgrowth-3", "cov11d-q-phgi-6", "cov4c-q-prepro-31", "cov4d-q-mshem-1", "cov4i-q-mhmood-4", "cov7a-q-pstress-6", "cov7b-q-pstress-1", "cov8c-q-infect-1", "cov9b-q-labs-1", "cov9c-q-fdcomf-21", "eli5-q-heart-attack-women-1", "eli5-q-high-alert-meds-3", "eli5-q-sdoh-1", "pn-q-1039", "pn-q-129", "pn-q-202", "pn-q-232", "pn-q-281", "pn-q-289", "pn-q-304", "pn-q-331", "pn-q-350", "pn-q-4", "pn-q-404", "pn-q-633", "pn-q-666", "pn-q-680", "pn-q-753", "pn-q-978", "q7-apinteg-2", "q7-chdis-11", "q7-endo-3", "q7-nxcj-6", "q7-phcv-2", "q7-rsebp-11", "q8-apendo-4", "q8-cardiac-6", "q8-chepi-9", "q8-chpop-20", "q8-cxcardmet-18", "q8-cxcardmet-19", "q8-cxcardmet-20", "q8-cxcardmet-23", "q8-cxcardmet-28", "q8-cxcardmet-6", "q8-cxcrisis-23", "q8-cxcrisis-9", "q8-cxmulti-14", "q8-cxmulti-18", "q8-cxmulti-19", "q8-cxmulti-25", "q8-cxmulti-32", "q8-cxmulti-9", "q8-endo-4", "q8-grchange-1", "q8-grchange-21", "q8-labs-9", "q8-lmqual-36", "q8-lwliab-41", "q8-nxtest-21", "q8-pfrole-7", "q8-phendo-1"],
  'cs-highalert': ["AQ46", "AQ93", "DG-ph1", "FQ56", "HQ30", "HQ60", "OQ35", "PQ159", "PQ160", "PQ29", "Q172", "Q345", "Q524", "TQ179", "TQ4", "TQ66", "UQ21", "UQ25", "WQ21", "WQ26", "XQ41", "YQ15", "ZQ6", "cov-q-asmsk-7", "cov-q-fdcomf-13", "cov-q-fdcomm-7", "cov-q-fdmeds-3", "cov-q-fdteam-9", "cov-q-lwliab-4", "cov-q-obnew-3", "cov-q-pab-6", "cov-q-pfrole-5", "cov10a-q-lmqual-5", "cov10b-q-lwliab-3", "cov10c-q-fdmeds-5", "cov4a-q-cardiac-15", "cov4c-q-prepro-31", "cov4h-q-obnew-3", "cov4h-q-obnew-4", "cov4i-q-mhmood-4", "cov7d-q-mhsub-4", "cov8b-q-fdsafety-14", "cov8b-q-fdsafety-4", "cov8c-q-infect-1", "cov9b-q-asmsk-2", "eli5-q-acid-base-1", "eli5-q-compartment-1", "eli5-q-epidural-4", "eli5-q-head-injury-2", "eli5-q-high-alert-meds-3", "eli5-q-sickle-crisis-3", "eli5-q-torts-1", "pn-q-240", "pn-q-25", "pn-q-280", "pn-q-289", "pn-q-350", "pn-q-4", "pn-q-404", "pn-q-43", "pn-q-706", "pn-q-753", "pn-q-786", "pn-q-787", "pn-q-840", "q7-chdis-11", "q7-cxmulti-6", "q7-mhsub-10", "q7-phneuro-2", "q8-asgi-18", "q8-chpop-35", "q8-cxcrisis-15", "q8-cxcrisis-19", "q8-endo-4", "q8-lmdeleg-31", "q8-lmqual-36", "q8-lmqual-53", "q8-lwliab-31", "q8-lwliab-53", "q8-mhsub-11", "q8-mhsub-15", "q8-mhsub-17", "q8-nxtest-21", "q8-obld-5", "q8-obpre-1", "q8-obpre-10", "q8-obpre-11", "q8-obpre-3", "q8-pfcomm-17", "q8-pfcomm-9", "q8-pfrole-7"],
  'cs-fluids': ["pn-q-624", "q8-pfe-4"],
  'cs-postpartum': ["DG-nx2", "DG-ob1", "DG-ob2", "DG-ob3", "OQ1", "OQ10", "OQ11", "OQ12", "OQ14", "OQ15", "OQ2", "OQ23", "OQ3", "OQ4", "OQ5", "OQ6", "OQ7", "OQ8", "OQ9", "Q115", "Q116", "Q121", "Q573", "cov-q-obpre-1", "cov-q-obpre-2", "cov-q-obpre-3", "cov-q-obpre-4", "cov-q-obpre-5", "cov-q-obpre-6", "cov-q-obpre-7", "cov-q-pimmune-1", "cov11b-q-obpre-1", "cov11b-q-obpre-10", "cov11b-q-obpre-11", "cov11b-q-obpre-12", "cov11b-q-obpre-13", "cov11b-q-obpre-14", "cov11b-q-obpre-15", "cov11b-q-obpre-16", "cov11b-q-obpre-17", "cov11b-q-obpre-18", "cov11b-q-obpre-19", "cov11b-q-obpre-2", "cov11b-q-obpre-20", "cov11b-q-obpre-21", "cov11b-q-obpre-22", "cov11b-q-obpre-23", "cov11b-q-obpre-24", "cov11b-q-obpre-3", "cov11b-q-obpre-4", "cov11b-q-obpre-5", "cov11b-q-obpre-6", "cov11b-q-obpre-7", "cov11b-q-obpre-9", "cov4g-q-obld-9", "cov4g-q-obpre-1", "cov4g-q-obpre-10", "cov4g-q-obpre-11", "cov4g-q-obpre-12", "cov4g-q-obpre-13", "cov4g-q-obpre-14", "cov4g-q-obpre-15", "cov4g-q-obpre-16", "cov4g-q-obpre-17", "cov4g-q-obpre-18", "cov4g-q-obpre-19", "cov4g-q-obpre-2", "cov4g-q-obpre-20", "cov4g-q-obpre-21", "cov4g-q-obpre-22", "cov4g-q-obpre-23", "cov4g-q-obpre-24", "cov4g-q-obpre-25", "cov4g-q-obpre-26", "cov4g-q-obpre-27", "cov4g-q-obpre-3", "cov4g-q-obpre-4", "cov4g-q-obpre-5", "cov4g-q-obpre-6", "cov4g-q-obpre-7", "cov4g-q-obpre-8", "cov4g-q-obpre-9", "cov4j-q-obpre-1", "cov4j-q-obpre-2", "cov4j-q-obpre-3", "eli5-q-ectopic-1", "pn-q-101", "pn-q-102", "q7-obld-1", "q7-obpre-1", "q7-obpre-10", "q7-obpre-2", "q7-obpre-3", "q7-obpre-4", "q7-obpre-5", "q7-obpre-6", "q7-obpre-7", "q7-obpre-8", "q7-obpre-9", "q8-lwcons-16", "q8-obld-11", "q8-obnew-14", "q8-obpost-17", "q8-obpre-1", "q8-obpre-10", "q8-obpre-11", "q8-obpre-12", "q8-obpre-13", "q8-obpre-14", "q8-obpre-15", "q8-obpre-16", "q8-obpre-17", "q8-obpre-18", "q8-obpre-19", "q8-obpre-2", "q8-obpre-20", "q8-obpre-21", "q8-obpre-22", "q8-obpre-23", "q8-obpre-24", "q8-obpre-25", "q8-obpre-26", "q8-obpre-3", "q8-obpre-4", "q8-obpre-5", "q8-obpre-6", "q8-obpre-7", "q8-obpre-8", "q8-obpre-9", "q8-pdmile-2", "q8-phinf-5", "q9-obpre-1", "q9-obpre-2"],
  'cs-pregnancy': ["OQ12", "OQ2", "OQ3", "OQ4", "Q573", "cov-q-obpre-7", "cov11b-q-obpre-1", "cov11b-q-obpre-10", "cov11b-q-obpre-11", "cov11b-q-obpre-12", "cov11b-q-obpre-13", "cov11b-q-obpre-14", "cov11b-q-obpre-15", "cov11b-q-obpre-16", "cov11b-q-obpre-17", "cov11b-q-obpre-19", "cov11b-q-obpre-2", "cov11b-q-obpre-3", "cov11b-q-obpre-4", "cov11b-q-obpre-5", "cov11b-q-obpre-6", "cov11b-q-obpre-7", "cov11b-q-obpre-9", "pn-q-102", "q7-obpre-3", "q8-obpre-1", "q8-obpre-14", "q8-obpre-17", "q8-obpre-18"],
  'cs-therapeutic': ["cov-q-fdcomm-12", "cov-q-fdcomm-14", "cov-q-fdcomm-4", "cov-q-fdcomm-7", "cov-q-fdcomm-8", "cov-q-fdcomm-9", "cov6-q-fdcomm-2", "cov6-q-fdcomm-3", "cov6-q-fdcomm-4", "cov7b-q-fdcomm-11", "cov7b-q-fdcomm-12", "cov7b-q-fdcomm-14", "cov7b-q-fdcomm-17", "cov7b-q-fdcomm-18", "cov7b-q-fdcomm-19", "cov7b-q-fdcomm-7", "cov7b-q-fdcomm-8", "eli5-q-amputation-3", "eli5-q-grief-3", "pn-q-1012", "pn-q-1014", "pn-q-668", "pn-q-675", "pn-q-689", "pn-q-710", "pn-q-712", "pn-q-725", "pn-q-726", "pn-q-748"],
  'cs-positioning': ["Q341", "cov-q-fdmob-1", "cov-q-fdmob-2", "cov-q-fdmob-3", "cov9c-q-fdmob-3", "pn-q-1053", "pn-q-1056", "pn-q-570", "pn-q-573", "pn-q-574", "pn-q-581"],
  'cs-psychmeds': ["DG-mh1", "DG-mh3", "PQ158", "Q81", "Q82", "YQ1", "YQ18", "YQ19", "YQ20", "YQ24", "YQ26", "YQ27", "YQ28", "YQ29", "YQ31", "YQ32", "YQ33", "YQ34", "YQ35", "YQ36", "YQ37", "YQ38", "cov-q-mhcomm-1", "cov-q-mhcomm-2", "cov-q-mhcomm-3", "cov-q-mhcomm-4", "cov-q-mhcomm-5", "cov4d-q-mhcomm-1", "cov4d-q-mhcomm-2", "cov4d-q-mhcomm-3", "cov4d-q-mhcomm-4", "cov4i-q-mhcomm-1", "cov4i-q-mhcomm-10", "cov4i-q-mhcomm-2", "cov4i-q-mhcomm-3", "cov4i-q-mhcomm-4", "cov4i-q-mhcomm-5", "cov4i-q-mhcomm-6", "cov4i-q-mhcomm-7", "cov4i-q-mhcomm-8", "cov4i-q-mhcomm-9", "cov7a-q-mhcomm-1", "cov7a-q-mhcomm-10", "cov7a-q-mhcomm-11", "cov7a-q-mhcomm-12", "cov7a-q-mhcomm-13", "cov7a-q-mhcomm-14", "cov7a-q-mhcomm-15", "cov7a-q-mhcomm-16", "cov7a-q-mhcomm-17", "cov7a-q-mhcomm-18", "cov7a-q-mhcomm-19", "cov7a-q-mhcomm-2", "cov7a-q-mhcomm-20", "cov7a-q-mhcomm-21", "cov7a-q-mhcomm-22", "cov7a-q-mhcomm-3", "cov7a-q-mhcomm-4", "cov7a-q-mhcomm-5", "cov7a-q-mhcomm-6", "cov7a-q-mhcomm-7", "cov7a-q-mhcomm-8", "cov7a-q-mhcomm-9", "cov7a-q-pstress-1", "cov7a-q-pstress-2", "cov7a-q-pstress-3", "cov7a-q-pstress-4", "cov7a-q-pstress-5", "cov7a-q-pstress-6", "cov7a-q-pstress-7", "cov7a-q-pstress-8", "cov7a-q-pstress-9", "cov7c-q-mhcomm-1", "cov7c-q-mhcomm-10", "cov7c-q-mhcomm-11", "cov7c-q-mhcomm-12", "cov7c-q-mhcomm-13", "cov7c-q-mhcomm-14", "cov7c-q-mhcomm-15", "cov7c-q-mhcomm-16", "cov7c-q-mhcomm-17", "cov7c-q-mhcomm-18", "cov7c-q-mhcomm-19", "cov7c-q-mhcomm-2", "cov7c-q-mhcomm-20", "cov7c-q-mhcomm-21", "cov7c-q-mhcomm-22", "cov7c-q-mhcomm-23", "cov7c-q-mhcomm-24", "cov7c-q-mhcomm-25", "cov7c-q-mhcomm-3", "cov7c-q-mhcomm-4", "cov7c-q-mhcomm-5", "cov7c-q-mhcomm-6", "cov7c-q-mhcomm-7", "cov7c-q-mhcomm-8", "cov7c-q-mhcomm-9", "eli5-q-crisis-intervention-1", "eli5-q-crisis-intervention-3", "eli5-q-grief-2", "eli5-q-involuntary-admission-1", "eli5-q-ipv-1", "eli5-q-ipv-3", "pn-q-1011", "pn-q-1013", "pn-q-1017", "pn-q-1018", "pn-q-1021", "pn-q-1074", "pn-q-1075", "pn-q-1076", "pn-q-1077", "pn-q-1078", "pn-q-1079", "pn-q-1080", "pn-q-1082", "pn-q-1091", "pn-q-1092", "pn-q-338", "pn-q-339", "pn-q-340", "pn-q-341", "pn-q-38", "pn-q-40", "pn-q-635", "pn-q-639", "pn-q-642", "pn-q-644", "pn-q-651", "pn-q-652", "pn-q-655", "pn-q-656", "pn-q-657", "pn-q-658", "pn-q-659", "pn-q-660", "pn-q-661", "pn-q-662", "pn-q-663", "pn-q-664", "pn-q-665", "pn-q-666", "pn-q-667", "pn-q-669", "pn-q-670", "pn-q-671", "pn-q-672", "pn-q-676", "pn-q-677", "pn-q-678", "pn-q-679", "pn-q-681", "pn-q-709", "pn-q-718", "pn-q-723", "pn-q-729", "q7-lwcons-13", "q7-mhcomm-1", "q7-mhcomm-2", "q7-mhcomm-3", "q7-mhcomm-4", "q7-mhcomm-5", "q7-mhcomm-6", "q7-mhcomm-7", "q7-mhcomm-8", "q7-mhcomm-9", "q8-mhcomm-1", "q8-mhcomm-10", "q8-mhcomm-11", "q8-mhcomm-12", "q8-mhcomm-13", "q8-mhcomm-14", "q8-mhcomm-15", "q8-mhcomm-16", "q8-mhcomm-17", "q8-mhcomm-18", "q8-mhcomm-19", "q8-mhcomm-2", "q8-mhcomm-20", "q8-mhcomm-21", "q8-mhcomm-22", "q8-mhcomm-23", "q8-mhcomm-24", "q8-mhcomm-25", "q8-mhcomm-26", "q8-mhcomm-3", "q8-mhcomm-4", "q8-mhcomm-5", "q8-mhcomm-6", "q8-mhcomm-7", "q8-mhcomm-8", "q8-mhcomm-9", "q8-mhmood-4", "q8-phmh-2", "q9-mhcomm-1"],
  'cs-endings': ["PQ108", "PQ114", "PQ137", "PQ143", "PQ18", "PQ36", "PQ38", "PQ40", "PQ41", "PQ60", "PQ92", "cov-q-fdmeds-1", "cov-q-fdmeds-9", "cov10c-q-fdmeds-1", "cov10c-q-fdmeds-10", "cov10c-q-fdmeds-14", "cov10c-q-fdmeds-15", "cov10c-q-fdmeds-5", "cov11d-q-phcv-5", "cov11d-q-phfund-12", "cov4i-q-phcv-4", "eli5-q-dvt-virchow-3", "eli5-q-high-alert-meds-1", "eli5-q-med-rights-1", "eli5-q-newborn-meds-2", "pn-q-11", "pn-q-1134", "pn-q-1142", "pn-q-43", "pn-q-749", "pn-q-750", "pn-q-752", "pn-q-766", "pn-q-773", "pn-q-787", "pn-q-789", "pn-q-996", "pn-q-997", "q7-phblood-1", "q7-phblood-2", "q7-phmh-1", "q7-phpain-3", "q8-fdmeds-7", "q8-phblood-8", "q8-phcv-1", "q8-phfund-1", "q8-phfund-4", "q8-phgi-2", "q8-phgi-5", "q8-phinf-1", "q8-phinf-4", "q8-phinf-5", "q8-phneuro-1", "q8-phresp-3"],
  'cs-antidotes': ["FQ76", "FQ77", "FQ78", "FQ79", "FQ80", "FQ81", "FQ82", "FQ83", "FQ84", "FQ85", "FQ86", "FQ87", "FQ88", "FQ89", "FQ90", "PQ169", "Q533", "Q534", "Q535", "Q536", "Q537", "cov-q-fdmeds-1", "cov-q-fdmeds-10", "cov-q-fdmeds-2", "cov-q-fdmeds-3", "cov-q-fdmeds-4", "cov-q-fdmeds-5", "cov-q-fdmeds-6", "cov-q-fdmeds-7", "cov-q-fdmeds-8", "cov-q-fdmeds-9", "cov10c-q-fdmeds-1", "cov10c-q-fdmeds-10", "cov10c-q-fdmeds-12", "cov10c-q-fdmeds-13", "cov10c-q-fdmeds-14", "cov10c-q-fdmeds-15", "cov10c-q-fdmeds-16", "cov10c-q-fdmeds-17", "cov10c-q-fdmeds-18", "cov10c-q-fdmeds-5", "cov10c-q-fdmeds-7", "cov6-q-fdmeds-3", "cov6-q-fdmeds-4", "cov6-q-fdmeds-5", "cov6-q-fdmeds-6", "eli5-q-dvt-virchow-3", "eli5-q-dysphagia-4", "eli5-q-high-alert-meds-1", "eli5-q-injections-1", "eli5-q-med-reconciliation-3", "eli5-q-med-rights-1", "eli5-q-newborn-meds-2", "eli5-q-nitroglycerin-2", "pn-q-11", "pn-q-41", "pn-q-43", "pn-q-750", "pn-q-751", "pn-q-752", "pn-q-753", "pn-q-754", "pn-q-755", "pn-q-756", "pn-q-772", "pn-q-786", "pn-q-787", "pn-q-788", "pn-q-789", "pn-q-795", "pn-q-817", "pn-q-818", "pn-q-819", "pn-q-993", "pn-q-994", "pn-q-995", "pn-q-997", "pn-q-998", "q7-fdmeds-1", "q7-fdmeds-2", "q7-fdmeds-3", "q7-fdmeds-4", "q8-fdmeds-1", "q8-fdmeds-10", "q8-fdmeds-11", "q8-fdmeds-2", "q8-fdmeds-3", "q8-fdmeds-4", "q8-fdmeds-5", "q8-fdmeds-6", "q8-fdmeds-7", "q8-fdmeds-8", "q8-fdmeds-9"],
  'cs-pedssafety': ["DG-pd2", "DG-pd3", "KQ14", "KQ15", "KQ16", "KQ17", "KQ26", "KQ29", "KQ41", "KQ56", "KQ6", "KQ66", "KQ7", "KQ8", "KQ9", "Q127", "Q131", "Q478", "Q479", "Q483", "Q488", "cov-q-pdgrowth-3", "cov-q-pdgrowth-4", "cov-q-pdgrowth-6", "cov-q-pdgrowth-7", "cov11a-q-pdgrowth-1", "cov11a-q-pdgrowth-2", "cov11a-q-pdgrowth-3", "cov11a-q-pdgrowth-4", "cov11a-q-pdgrowth-5", "cov11a-q-pdgrowth-6", "cov11a-q-pdgrowth-7", "cov11a-q-pdgrowth-8", "cov4e-q-pdcardhem-2", "cov4e-q-pdcardhem-3", "cov4e-q-pdgrowth-1", "cov4e-q-pdgrowth-11", "cov4e-q-pdgrowth-12", "cov4e-q-pdgrowth-13", "cov4e-q-pdgrowth-14", "cov4e-q-pdgrowth-15", "cov4e-q-pdgrowth-16", "cov4e-q-pdgrowth-17", "cov4e-q-pdgrowth-19", "cov4e-q-pdgrowth-2", "cov4e-q-pdgrowth-20", "cov4e-q-pdgrowth-21", "cov4e-q-pdgrowth-22", "cov4e-q-pdgrowth-23", "cov4e-q-pdgrowth-24", "cov4e-q-pdgrowth-25", "cov4e-q-pdgrowth-26", "cov4e-q-pdgrowth-3", "cov4e-q-pdgrowth-4", "cov4e-q-pdgrowth-5", "cov4e-q-pdgrowth-6", "cov4e-q-pdgrowth-7", "cov4e-q-pdgrowth-8", "cov4e-q-pdgrowth-9", "cov4e-q-pdneuro-10", "cov4f-q-pdgrowth-1", "cov4f-q-pdgrowth-10", "cov4f-q-pdgrowth-11", "cov4f-q-pdgrowth-12", "cov4f-q-pdgrowth-13", "cov4f-q-pdgrowth-2", "cov4f-q-pdgrowth-3", "cov4f-q-pdgrowth-4", "cov4f-q-pdgrowth-5", "cov4f-q-pdgrowth-6", "cov4f-q-pdgrowth-7", "cov4f-q-pdgrowth-8", "cov4f-q-pdgrowth-9", "cov4f-q-pdneuro-12", "cov4f-q-pdneuro-4", "cov4i-q-pdgrowth-1", "cov4i-q-pdgrowth-2", "cov4i-q-pdgrowth-4", "cov4i-q-pdgrowth-5", "cov4i-q-pdgrowth-7", "cov4j-q-pdgrowth-1", "eli5-q-cleft-lip-palate-3", "eli5-q-hemophilia-1", "eli5-q-hemophilia-2", "pn-q-106", "pn-q-107", "pn-q-122", "pn-q-992", "q7-pdgrowth-1", "q7-pdgrowth-2", "q7-pdgrowth-3", "q7-pdgrowth-4", "q7-pdgrowth-5", "q8-pdgi-3", "q8-pdgrowth-10", "q8-pdgrowth-11", "q8-pdgrowth-12", "q8-pdgrowth-13", "q8-pdgrowth-3", "q8-pdgrowth-5", "q8-pdgrowth-8", "q8-pdmile-12", "q8-pdneuro-1", "q8-pdsafety-1", "q8-pdsafety-11", "q8-pdsafety-2", "q8-pdsafety-8", "q8-pdsafety-9"],
  'cs-gerosafety': ["DG-ge1", "DG-ge3", "EQ1", "GQ1", "GQ11", "GQ12", "GQ13", "GQ16", "GQ27", "GQ29", "GQ32", "GQ5", "GQ6", "GQ9", "Q146", "YQ27", "ZQ9", "cov11a-q-pdgi-2", "cov7c-q-mhcomm-22", "pn-q-116", "pn-q-117", "pn-q-274", "pn-q-37", "pn-q-533", "pn-q-539", "q7-grchange-11", "q7-grchange-12", "q7-grchange-13", "q7-grchange-2", "q7-grchange-6", "q7-grchange-7", "q7-grchange-8", "q7-lmdeleg-4", "q7-lwliab-4", "q8-grchange-10", "q8-grchange-15", "q8-grchange-16", "q8-grchange-24", "q8-grchange-26", "q8-grchange-27", "q8-grchange-28", "q8-grchange-31", "q8-grchange-32", "q8-grchange-4", "q8-grchange-6", "q8-grchange-7", "q8-grchange-8", "q8-grsafety-10", "q8-grsafety-11", "q8-grsafety-21", "q8-grsafety-29", "q8-grsafety-5", "q8-lwcons-31", "q8-lwcons-44", "q8-lwliab-16", "q8-lwliab-17", "q8-lwliab-30", "q8-mhcomm-17", "q8-pdsafety-10", "q8-pdsafety-8", "q8-rsebp-13", "q8-rsebp-52"],
  'cs-pedsresp': ["FQ61", "AQ152", "CQ22", "KQ37", "OQ50", "PQ173", "PQ55", "Q484", "TQ183", "UQ46", "cov-q-fdoxy-1", "cov-q-fdoxy-12", "cov-q-fdoxy-13", "cov-q-fdoxy-2", "cov-q-fdoxy-3", "cov-q-fdoxy-4", "cov-q-fdoxy-5", "cov-q-fdoxy-6", "cov-q-fdoxy-9", "cov-q-pdresp-1", "cov-q-pdresp-3", "cov11a-q-pdgrowth-6", "cov11a-q-pdresp-2", "cov6-q-fdoxy-1", "cov6-q-fdoxy-2", "eli5-q-sdoh-3", "eli5-q-tonsillectomy-1", "pn-q-1145", "pn-q-979", "q7-asresp-6", "q7-chpop-2", "q7-pdresp-2", "q7-pdresp-3", "q7-pdresp-4", "q7-phresp-3", "q8-chepi-4", "q8-chpop-33", "q8-pdimm-12", "q8-pdresp-11", "q8-pdresp-6", "q8-pdresp-9", "q8-phresp-2", "q8-phresp-3", "q8-phresp-6", "q8-rsebp-32", "q9-phresp-1"],
  'cs-words': ["FQ46", "FQ47", "FQ48", "FQ57", "cov10a-q-fddoc-1", "pn-q-1289", "pn-q-265", "pn-q-266", "pn-q-268", "pn-q-269", "q8-fddoc-11", "q8-fddoc-2", "q8-fddoc-7"],
  'cs-priority': ["FQ126", "FQ127", "FQ132", "FQ133", "FQ134", "Q110", "Q36", "Q37", "cov6-q-prior-4", "pn-q-1275", "pn-q-154", "pn-q-162", "pn-q-951", "q8-prior-4"],
  'cs-neuro': ["CQ53", "CQ64", "FQ70", "LQ7", "NQ17", "Q290", "RQ1", "TQ188", "ZQ36", "cov11c-q-mhmood-4", "cov11c-q-mhmood-6", "cov11d-q-phmh-1", "cov4i-q-mhcomm-9", "cov4j-q-prepro-1", "cov5-q-asmsk-1", "cov7b-q-fdcomm-14", "cov7b-q-fdcomm-7", "cov9c-q-fdmob-2", "cov9c-q-fdmob-6", "cov9c-q-fdmob-8", "cov9d-q-fdbasic-6", "eli5-q-boundaries-2", "eli5-q-dysphagia-4", "pn-q-1031", "pn-q-1052", "pn-q-1059", "pn-q-1146", "pn-q-1147", "pn-q-19", "pn-q-576", "pn-q-616", "pn-q-655", "pn-q-806", "q7-cctrauma-6", "q7-chpop-10", "q7-nusupp-12", "q7-phgi-1", "q7-phneuro-1", "q7-rsdesign-11", "q8-apmsk-6", "q8-apneuro-2", "q8-asskin-16", "q8-chepi-12", "q8-fdskin-3", "q8-lwliab-41", "q8-msneuro-5", "q8-nulife-35", "q9-phinf-1"],
  'cs-delirium': ["DG-fd3", "GQ47", "XQ49", "cov-q-fdsense-11", "cov-q-mhcomm-5", "cov6-q-fdsense-7", "cov7b-q-fdcomm-12", "cov9d-q-fdbasic-11", "eli5-q-qual-quant-2", "pn-q-500", "pn-q-558", "pn-q-687", "pn-q-856", "q7-rsebp-3", "q8-cxmulti-18", "q8-grcog-16", "q8-grsafety-10", "q8-grsafety-12", "q8-grsafety-15", "q8-lwliab-6", "q8-rsdesign-11", "q8-rsebp-53", "q8-rsebp-7", "q9-lwcons-1"],
  'cs-shock': ["CQ15", "CQ36", "CQ8", "DG-cc1", "MQ115", "MQ69", "Q141", "RQ12", "TQ197", "TQ3", "XQ24", "XQ26", "eli5-q-cpr-aed-2", "eli5-q-sensitivity-specificity-3", "pn-q-307", "q7-ccshock-1", "q7-ccshock-2", "q7-ccshock-4", "q7-ccshock-6", "q7-mhmood-4", "q7-pab-2", "q7-pendo-1", "q7-pfrole-1", "q8-cccard-11", "q8-ccresp-9", "q8-ccshock-10", "q8-ccshock-12", "q8-ccshock-21", "q8-ccshock-22", "q8-cxcrisis-5", "q8-nulife-2", "q8-nxtest-19", "q8-pfrole-26", "q8-rsdesign-34", "q8-rsebp-22", "q8-rsebp-8"]
};
Object.keys(CHEAT_QUIZ_NOT).forEach(function(id){ if (CHEAT_QUIZ[id]) CHEAT_QUIZ[id].not = CHEAT_QUIZ_NOT[id]; });
/* On-topic Premium questions that are free inside a short set only (RNJOY.SHEET_QUIZ_TOPUP in data/cheat-sheets.js). */
if (typeof RNJOY !== 'undefined' && RNJOY.SHEET_QUIZ_TOPUP) Object.keys(RNJOY.SHEET_QUIZ_TOPUP).forEach(function(id){ if (CHEAT_QUIZ[id]) CHEAT_QUIZ[id].topUp = RNJOY.SHEET_QUIZ_TOPUP[id]; });
function cheatQuizTopUp(z, q){ return !!(z && z.topUp && q && z.topUp.indexOf(q.id) !== -1); }
/* Which questions belong in a sheet's set. Shared by the app (sheetQuizPool in js/cheat-sheets.js), the landing page's quiz
 * files (scripts/build-sheet-quiz.js) and tests/check-content.js, so the three can't drift apart.
 *  - Dosage math is its own skill and no sheet teaches it, so calculation questions never join a sheet's set (the lab values
 *    set once opened with a potassium chloride mL question because the stem said "potassium").
 *  - not: questions a sheet's topic or wording catches but that test something else (reviewed by hand, December 2026).
 *  - reTopics: when set, the wording match only counts in these topics (Drug Endings: medication topics only). */
var CHEAT_QUIZ_CALC = /\bcalculat|\bhow many (mL|milliliters|tablets|capsules|units|mg|mcg|micrograms|drops|mEq|grams?|teaspoons|tablespoons)\b|\bgtt\/min|\bdrops? per minute|\bround(ed)? (to|your answer)|\(round|\bwhat (flow )?rate\b|\bset the (pump|infusion|IV)\b|\bmL per (hour|hr)\b[^.?!]*\?\s*$/i;
function cheatQuizStem(q){ return [q.q, q.stem, q.scenario].filter(Boolean).join(' '); }
function cheatQuizMatch(z, q){
  if (z.not && z.not.indexOf(q.id) !== -1) return false;
  var stem = cheatQuizStem(q);
  if (CHEAT_QUIZ_CALC.test(stem)) return false;
  if (z.topics.indexOf(q.topic) !== -1) return true;
  if (!z.re || (z.reTopics && z.reTopics.indexOf(q.topic) === -1)) return false;
  return new RegExp(z.re, 'i').test(stem);
}
/* "Try 10 free questions" on a public Explain It page (learn/<page>.html, the topic's web.quiz; scripts/build-learn.js). The same
 * rules as a sheet's set (cheatQuizMatch, at least 10 free questions, checked by tests/check-content.js), but there is no sheet:
 * the button is on the learn page and opens app.html?quiz=<key>. The name here is the learn page's address (and the key).
 * not: questions the wording catches but that test something else (hand review, December 6, 2026; QUIZ-SETS-REVIEW.md). */
var LEARN_QUIZ = {
  'urinary-catheters': {key:'urinary-catheters', label:'urinary catheters', topics:[],
    re:'urinary catheter|indwelling (urinary )?catheter|\\bFoley\\b|\\bCAUTIs?\\b|straight (\\(intermittent\\) )?cath|intermittent (self-)?cath|self-catheteri|suprapubic cath|condom[- ]type|external (urinary )?catheter|urinary drainage bag|catheter-associated urinary',
    not:['Q194', 'CQ16', 'q7-infect-1', 'q7-pfrole-8', 'q7-lmqual-7', 'q8-rsebp-3', 'q8-rsebp-51', 'q8-lmqual-52', 'pn-q-501', 'cov6-q-infect-4', 'cov6-q-infect-6', 'cov6-q-infect-13', 'eli5-q-spina-bifida-2']},
  /* for the free guide learn/delegation.html (web/topic-pages.js); hand review December 18, 2026 */
  'delegation': {key:'delegation', label:'delegation', topics:[],
    re:'delegat|assign to an? (LPN|RN|UAP)|rather than the LPN|(UAP|LPN/LVN|nursing assistant) offers|RN (assigns|asks) (you|an? (LPN|UAP))|can the nurse ask an? (UAP|nursing assistant)',
    not:['q8-pfrole-17']}
};
/* "Try 10 free questions" on a public nursing care plan page (care-plans/<page>.html, the plan's quiz in web/care-plans.js;
 * scripts/build-learn.js). Same rules as LEARN_QUIZ (cheatQuizMatch, at least 10 free questions for RN and for LPN / PN
 * students, checked by tests/check-content.js); a plan can also use a cheat-sheet set (e.g. diabetes, fluids, infection, and
 * heart failure, whose set moved to the Heart Failure cheat sheet in December 2026 with the same key, wording and questions).
 * Every label says exactly what is inside. not: questions the wording catches but that test something else (hand review,
 * December 6, 2026; reasons in QUIZ-SETS-REVIEW.md). */
var CARE_QUIZ = {
  'pneumonia-copd': {key:'pneumonia-copd', label:'pneumonia and COPD', topics:[], re:'pneumonia|\\bCOPD\\b|emphysema|chronic bronchitis', not:["DG-le2", "EQ29", "GQ42", "MQ40", "TQ122", "TQ57", "XQ11", "XQ31", "XQ36", "XQ40", "ZQ23", "ZQ29", "cov10a-q-fdteam-2", "cov10a-q-lmqual-1", "cov10a-q-lmqual-4", "cov7b-q-grcog-5", "cov8a-q-infect-26", "cov9c-q-fdcomf-21", "pn-q-209", "pn-q-445", "pn-q-649", "q7-chdis-10", "q7-cxmulti-11", "q7-nxcj-5", "q8-apresp-4", "q8-chpop-4", "q8-cxcardmet-34", "q8-cxcrisis-11", "q8-cxcrisis-21", "q8-cxcrisis-23", "q8-cxmulti-1", "q8-cxmulti-13", "q8-cxmulti-2", "q8-cxmulti-33", "q8-grchange-21", "q8-grsafety-14", "q8-mhsub-15", "q8-msneuro-6"]},
  'acute-pain': {key:'acute-pain', label:'pain management', topics:['phpain'], re:'pain (scale|rating|score|assessment|intensity|level)|rates (his|her|their|the) pain|\\bPCA\\b|patient-controlled analgesia|nonpharmacolog|\\banalgesi[ac]|\\bopioids?\\b|reassess(es|ing)? (the |her |his )?pain|for pain\\b|pain medicine|pain relief|pain control', not:["DG-ph1", "EQ20", "MQ51", "OQ35", "PQ159", "PQ160", "PQ19", "PQ20", "PQ21", "PQ23", "PQ24", "PQ25", "PQ29", "PQ30", "PQ81", "Q103", "Q209", "Q277", "Q345", "Q55", "TQ4", "UQ25", "XQ41", "YQ15", "YQ61", "cov-q-fdcomf-8", "cov-q-fdcomf-9", "cov-q-obnew-3", "cov-q-pab-6", "cov10b-q-lwliab-3", "cov4a-q-cardiac-15", "cov4a-q-msrenal-1", "cov4h-q-obnew-3", "cov4h-q-obnew-4", "cov7d-q-mhsub-4", "cov7d-q-mhsub-5", "cov9b-q-asmsk-2", "cov9d-q-fdbasic-15", "eli5-q-acid-base-1", "eli5-q-epidural-4", "eli5-q-fever-3", "eli5-q-gout-2", "eli5-q-palliative-hospice-2", "eli5-q-sickle-crisis-2", "eli5-q-sickle-crisis-3", "pn-q-1001", "pn-q-1165", "pn-q-1167", "pn-q-258", "pn-q-300", "pn-q-342", "pn-q-446", "pn-q-706", "pn-q-783", "pn-q-899", "pn-q-962", "q7-apresp-3", "q7-asskin-5", "q7-cxmulti-6", "q7-pdsafety-4", "q7-phpain-1", "q7-phpain-3", "q7-rsdesign-16", "q8-asgi-18", "q8-cccard-3", "q8-cxcrisis-19", "q8-grcog-17", "q8-lmqual-28", "q8-lwliab-53", "q8-mhsub-15", "q8-mhsub-17", "q8-obpre-10", "q8-pdcardhem-7", "q8-phpain-3", "q8-pstress-3", "q8-rsdesign-52", "q8-rsdesign-9", "q8-rsebp-9"]},
  'falls': {key:'falls', label:'fall prevention', topics:[], re:'fall risk|risk for falls|risk of falls|fall prevention|fall-prevention|fall precautions|prevent(s|ing)? (a |future |another )?falls?|bed (exit )?alarm|\\bMorse\\b|\\bSTEADI\\b|Timed Up and Go|fear of falling|nearly fell|fallen twice|\\bfell (twice|once)\\b|hourly rounding|gait belt|non-?skid|nonslip|bed in (the )?low(est)? position|low bed|call (light|bell)[^.?]{0,20}reach', not:["EQ1", "FQ31", "Q171", "Q203", "WQ15", "cov-q-lmqual-2", "cov10b-q-lwliab-1", "cov5-q-lmdeleg-3", "cov5-q-pfcomm-2", "pn-q-274", "pn-q-439", "q7-cxmulti-8", "q7-lmqual-4", "q7-lwliab-4", "q8-cxmulti-11", "q8-lmqual-27", "q8-lwliab-16", "q8-pfrole-27", "q8-rsebp-13", "q8-rsebp-25", "q8-rsebp-50", "q8-rsebp-52"]},
  'pressure-injury': {key:'pressure-injury', label:'pressure injuries', topics:[], re:'pressure (injury|injuries|ulcers?|sores?)|\\bBraden\\b|unstageable|deep tissue (pressure )?injury', not:["EQ23", "LQ1", "pn-q-182", "pn-q-85", "q7-rsebp-2", "q8-rsdesign-22", "q8-rsebp-1", "q8-rsebp-15"]},
  'uti-catheters': {key:'uti-catheters', label:'UTIs and catheters', topics:[], re:'urinary tract infection|\\bUTIs?\\b|\\bcystitis|pyelonephritis|urinary catheter|indwelling (urinary )?catheter|\\bFoley\\b|\\bCAUTIs?\\b|straight (\\(intermittent\\) )?cath|intermittent (self-)?cath|self-catheteri|suprapubic cath|condom[- ]type|external (urinary )?catheter|urinary drainage bag|catheter-associated urinary', not:["CQ16", "MQ103", "Q194", "TQ45", "cov4j-q-msrenal-1", "cov6-q-infect-13", "cov6-q-infect-4", "cov6-q-infect-6", "eli5-q-spina-bifida-2", "pn-q-501", "pn-q-731", "q7-grchange-9", "q7-infect-1", "q7-lmqual-7", "q7-pfrole-8", "q8-cxmulti-35", "q8-grcog-2", "q8-lmqual-52", "q8-pdgi-7", "q8-pinfect-1", "q8-rsebp-3", "q8-rsebp-51"]}
};
function cheatQuizByKey(key){ for (var id in CHEAT_QUIZ) { if (CHEAT_QUIZ[id].key === key) return CHEAT_QUIZ[id]; } for (var lid in LEARN_QUIZ) { if (LEARN_QUIZ[lid].key === key) return LEARN_QUIZ[lid]; } for (var pid in CARE_QUIZ) { if (CARE_QUIZ[pid].key === key) return CARE_QUIZ[pid]; } return null; }
/* The block under a sheet (not printed). The link works with no script at all (it opens the app at that quiz); the app, the
 * print page and the landing page's in-app browser panel each catch the tap (data-sheet-quiz). */
function cheatTryHTML(s){
  var z = s && CHEAT_QUIZ[s.id];
  if (!z) return '';
  return '<section class="cs-try" aria-labelledby="cs-try-h"><h2 id="cs-try-h">Test yourself on this</h2>' +
    '<a class="cs-try-btn" href="app.html?quiz=' + encodeURIComponent(z.key) + '" data-sheet-quiz="' + csEsc(z.key) + '">Try 10 free questions on ' + csEsc(z.label) + '&nbsp;→</a>' +
    '<p class="cs-try-fine">Free · about 5 minutes</p></section>';
}
/* ---------- "Email me this cheat sheet": an optional box under the 7 free sheets on the landing page (not printed) ----------
 * Never a gate: the sheet is already on screen. The student types an email and taps Send; js/cheat-email.js sends it to the
 * send-cheat-sheet Edge Function (supabase/functions/send-cheat-sheet), which emails a link to that sheet's PDF (pdf/<file>.pdf,
 * made from cheat.html by scripts/make-cheat-pdfs.sh when the site is published). The function has the same 7 sheets and file
 * names (tests/check-landing.js checks they match). The website field is a honeypot: hidden from people, filled in by bots. */
var CHEAT_EMAIL = {
  'cs-labs':     'rnjoy-normal-lab-values',
  'cs-abg':      'rnjoy-abgs-step-by-step',
  'cs-endings':  'rnjoy-drug-endings-made-simple',
  'cs-words':    'rnjoy-medical-words-made-simple',
  'cs-vitals':   'rnjoy-vital-signs',
  'cs-priority': 'rnjoy-prioritization',
  'cs-heartfailure': 'rnjoy-heart-failure'
};
function cheatEmailHTML(s){
  if (!s || !CHEAT_EMAIL[s.id]) return '';
  var mine = '';   /* signed in to the app in this browser: start with the account's email (it can be changed) */
  try { mine = ((JSON.parse(localStorage.getItem('rnjoy.session.v1') || 'null') || {}).user || {}).email || ''; } catch (err) {}
  return '<section class="cs-mail" aria-labelledby="cs-mail-h"><h2 id="cs-mail-h">Email me this cheat sheet</h2>' +
    '<p class="cs-mail-fine">Optional. We’ll send you a link to the PDF, so it’s easy to find later. No sign-up needed.</p>' +
    '<form class="cs-mail-form" data-sheet="' + csEsc(s.id) + '" novalidate>' +
      '<label class="cs-mail-lab" for="cs-mail-e">Your email</label>' +
      '<div class="cs-mail-row"><input id="cs-mail-e" name="email" type="email" inputmode="email" autocomplete="email" autocapitalize="off" spellcheck="false" maxlength="254" required value="' + csEsc(mine) + '">' +
      '<button type="submit">Send</button></div>' +
      '<div class="cs-mail-hp" aria-hidden="true"><label>Leave this empty <input name="website" type="text" tabindex="-1" autocomplete="off"></label></div>' +
      '<p class="cs-mail-msg" role="status" aria-live="polite"></p>' +
      '<p class="cs-mail-fine">We use your email only to send this sheet, and never sell it. <a href="privacy.html#cheat-email">Privacy</a></p>' +
    '</form></section>';
}
/* the sheet with the blocks just above its own footer line */
function cheatSheetWithTry(s){
  var html = cheatSheetHTML(s), block = cheatTryHTML(s) + cheatEmailHTML(s), i = html.lastIndexOf('<footer class="cs-foot">');
  return !block ? html : i < 0 ? html + block : html.slice(0, i) + block + html.slice(i);
}

/* ---------- the sheet itself: one HTML string, used on screen and for the PDF ---------- */
function csEsc(t){ return String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function csBox(b){
  var body;
  if (b.cols) body = '<table class="cs-cmp"><thead><tr><th>' + csEsc(b.cols[0]) + '</th><th>' + csEsc(b.cols[1]) + '</th></tr></thead><tbody>' +
    b.rows.map(function(r){ return '<tr><td>' + csEsc(r[0]) + '</td><td>' + csEsc(r[1]) + '</td></tr>'; }).join('') + '</tbody></table>';
  else if (b.rows) body = '<table class="cs-kv"><tbody>' + b.rows.map(function(r){ return '<tr><th scope="row">' + csEsc(r[0]) + '</th><td>' + csEsc(r[1]) + '</td></tr>'; }).join('') + '</tbody></table>';
  else body = '<ul class="cs-list' + ((b.list || []).every(function(t){ return /^\d+\. /.test(t); }) ? ' cs-num' : '') + '">' + (b.list || []).map(function(t){ return '<li>' + csEsc(t) + '</li>'; }).join('') + '</ul>';
  return '<section class="cs-box' + (b.wide ? ' wide' : '') + '"><h2>' + csEsc(b.h) + '</h2>' + body + (b.note ? '<p class="cs-note">' + csEsc(b.note) + '</p>' : '') + '</section>';
}
/* the visual parts (js/cheat-visuals.js): a Key takeaway under the title, and See it (a diagram and a table) after the boxes */
function csTake(s){ return typeof cheatTakeHTML === 'function' ? cheatTakeHTML(s) : ''; }
function csVis(s){ return typeof cheatVisHTML === 'function' ? cheatVisHTML(s) : ''; }
function cheatSheetHTML(s){
  if (s.kind === 'endings') return endingsHTML(s);
  if (s.kind === 'words') return wordsHTML(s);
  return '<article class="cs-page">' +
    '<header class="cs-head"><img src="logo.svg" alt="RNJoy Prep logo" width="44" height="44"><div>' +
      '<p class="cs-brand">RNJoy Prep · Cheat sheet</p><h1>' + csEsc(s.title) + '</h1><p class="cs-sub">' + csEsc(s.sub) + '</p></div></header>' + csTake(s) +
    '<div class="cs-grid">' + s.boxes.map(csBox).join('') + '</div>' + csVis(s) +
    '<p class="cs-nclex"><b>How NCLEX tests it:</b> ' + csEsc(s.nclex) + '</p>' +
    '<footer class="cs-foot"><span>Study tool. Follow your school’s teaching and facility policies.' + (s.ranges ? ' ' + CS_RANGE_NOTE : '') + '</span><b>rnjoyprep.com</b></footer>' +
  '</article>';
}

/* ---------- Drug Endings Made Simple (kind:'endings'): a longer sheet that flows across pages ----------
 * Groups of ending cards. Each card never splits across pages (css/cheat-print.css .de-card), and a group heading always
 * sits with its first cards. */
/* sheet text with each drug ending (-dipine, -azole) kept on one line, so a line never breaks right after the hyphen */
function deTxt(t){ return csEsc(t).replace(/(^|[\s(])(-[a-z]+)/g, '$1<span class="de-nw">$2</span>'); }
function endingCount(s){ return (s.groups || []).reduce(function(n, g){ return n + g.items.length; }, 0); }
function endingCard(it){
  return '<section class="de-card"><div class="de-name"><b class="de-end">' + csEsc(it.end) + '</b><span class="de-cls">' + csEsc(it.cls) + '</span></div>' +
    '<p class="de-ex"><span>Examples:</span> ' + csEsc(it.ex) + '</p>' +
    '<p class="de-does">' + deTxt(it.does) + '</p>' +
    '<ul class="de-checks">' + it.checks.map(function(t){ return '<li>' + deTxt(t) + '</li>'; }).join('') + '</ul>' +
    (it.note ? '<p class="de-note"><b>Watch out:</b> ' + deTxt(it.note) + '</p>' : '') + '</section>';
}
function watchCard(w){
  return '<section class="de-card de-wcard"><p class="de-wname">' + deTxt(w.name) + '</p>' +
    '<p class="de-wrow"><b>Looks like:</b> ' + deTxt(w.looks) + '</p>' +
    '<p class="de-wrow"><b>Really:</b> ' + deTxt(w.really) + '</p>' +
    '<p class="de-wcheck"><b>Nursing check:</b> ' + deTxt(w.check) + '</p></section>';
}
/* Watch Out: Drugs That Break the Rule (s.watch), after the body systems; same no-split rules as the groups */
function watchHTML(s, title, intro, card){
  if (!s.watch || !s.watch.length) return '';
  var cards = s.watch.map(card || watchCard);
  return '<section class="de-group de-watch"><div class="de-lead"><h2 class="de-gh de-wh">' + csEsc(title || 'Watch Out: Drugs That Break the Rule') + '</h2>' +
    '<p class="de-wintro">' + csEsc(intro || 'Exceptions and look-alikes that trick students. Read the whole name, every time.') + '</p>' +
    '<div class="de-grid">' + cards.slice(0, 2).join('') + '</div></div>' +
    (cards.length > 2 ? '<div class="de-grid">' + cards.slice(2).join('') + '</div>' : '') + '</section>';
}
function endingsHTML(s){
  return '<article class="cs-page de-doc">' +
    '<header class="cs-head"><img src="logo.svg" alt="RNJoy Prep logo" width="44" height="44"><div>' +
      '<p class="cs-brand">RNJoy Prep · Free cheat sheet</p><h1>' + csEsc(s.title) + '</h1><p class="cs-sub">' + csEsc(s.sub) + '</p></div></header>' +
    '<p class="de-warn"><b>Before you start:</b> ' + csEsc(s.top) + '</p>' + csTake(s) +
    '<nav class="de-index" aria-label="Body systems">' + s.groups.map(function(g){ return '<span>' + csEsc(g.h) + ' <b>' + g.items.length + '</b></span>'; }).join('') +
      (s.watch && s.watch.length ? '<span class="de-wchip">Watch out <b>' + s.watch.length + '</b></span>' : '') + '</nav>' + csVis(s) +
    s.groups.map(function(g){
      /* the heading and the first card(s) stay together on one page (.de-lead); the rest flow on */
      var cards = g.items.map(endingCard);
      return '<section class="de-group"><div class="de-lead"><h2 class="de-gh">' + csEsc(g.h) + '</h2><div class="de-grid">' + cards.slice(0, 2).join('') + '</div></div>' +
        (cards.length > 2 ? '<div class="de-grid">' + cards.slice(2).join('') + '</div>' : '') +
        (g.note ? '<p class="de-gnote"><b>Breaks the pattern:</b> ' + deTxt(g.note) + '</p>' : '') + '</section>';
    }).join('') + watchHTML(s) +
    '<p class="cs-nclex"><b>How NCLEX tests it:</b> ' + csEsc(s.nclex) + '</p>' +
    '<p class="de-warn de-bottom">' + csEsc(s.bottom) + '</p>' +
    '<footer class="cs-foot"><span>Study tool. Follow your school’s teaching and facility policies.</span><b>rnjoyprep.com</b></footer>' +
  '</article>';
}

/* ---------- Medical Words Made Simple (kind:'words'): 100 word parts, same multi-page layout as Drug Endings ----------
 * Each part: the part, what kind it is, its meaning, one example word split into its pieces, and an optional nursing action.
 * The content (data/medical-words.js) is the same list the Medical Word Parts flashcards are made from. */
var MW_KIND = {end:'Ending', pre:'Prefix', root:'Root'};
/* sheet text with every word part (-ectomy, hyper-, cardi/o) kept whole, so a line never breaks inside one */
function mwTxt(t){ return csEsc(t).replace(/(^|[\s(“])(-[a-z]+|[a-z]+-|[a-z]+\/[a-z]+)(?=$|[\s,.;:)”])/g, '$1<span class="de-nw">$2</span>'); }
function wordCard(it){
  return '<section class="de-card mw-card"><div class="de-name"><b class="de-end">' + mwTxt(it.p) + '</b><span class="de-cls">' + MW_KIND[it.t] + '</span></div>' +
    '<p class="de-does">' + csEsc(it.m) + '</p>' +
    '<p class="mw-ex"><span class="mw-parts">' + it.ex.map(csEsc).join(' <span class="mw-bar">|</span> ') + '</span> = ' + csEsc(it.wm) + '</p>' +
    (it.n ? '<p class="de-note"><b>Nursing:</b> ' + csEsc(it.n) + '</p>' : '') + '</section>';
}
function lookCard(w){
  return '<section class="de-card de-wcard"><p class="de-wname">' + mwTxt(w.name) + '</p>' +
    '<p class="de-wrow"><b>Looks like:</b> ' + mwTxt(w.looks) + '</p>' +
    '<p class="de-wrow"><b>Really:</b> ' + mwTxt(w.really) + '</p>' +
    '<p class="de-wcheck"><b>Nursing check:</b> ' + mwTxt(w.check) + '</p></section>';
}
function wordsHTML(s){
  function n(t){ return s.groups.reduce(function(a, g){ return a + g.items.filter(function(it){ return it.t === t; }).length; }, 0); }
  return '<article class="cs-page de-doc mw-doc">' +
    '<header class="cs-head"><img src="logo.svg" alt="RNJoy Prep logo" width="44" height="44"><div>' +
      '<p class="cs-brand">RNJoy Prep · Free cheat sheet</p><h1>' + csEsc(s.title) + '</h1><p class="cs-sub">' + csEsc(s.sub) + '</p></div></header>' +
    '<p class="de-warn"><b>How to read a medical word:</b> ' + csEsc(s.top) + '</p>' + csTake(s) +
    '<nav class="de-index" aria-label="Word parts">' + '<span>Endings <b>' + n('end') + '</b></span><span>Prefixes <b>' + n('pre') + '</b></span><span>Roots <b>' + n('root') + '</b></span>' +
      (s.watch && s.watch.length ? '<span class="de-wchip">Look-alikes <b>' + s.watch.length + '</b></span>' : '') + '</nav>' + csVis(s) +
    s.groups.map(function(g){
      var cards = g.items.map(wordCard);
      return '<section class="de-group"><div class="de-lead"><h2 class="de-gh">' + csEsc(g.h) + '</h2><div class="de-grid">' + cards.slice(0, 3).join('') + '</div></div>' +
        (cards.length > 3 ? '<div class="de-grid">' + cards.slice(3).join('') + '</div>' : '') + '</section>';
    }).join('') + watchHTML(s, 'Watch Out: Look-Alikes', 'Word parts and words that students mix up. Read every letter.', lookCard) +
    '<p class="cs-nclex"><b>How NCLEX tests it:</b> ' + csEsc(s.nclex) + '</p>' +
    '<p class="de-warn de-bottom">' + csEsc(s.bottom) + '</p>' +
    '<footer class="cs-foot"><span>Study tool. Follow your school’s teaching and facility policies.</span><b>rnjoyprep.com</b></footer>' +
  '</article>';
}

/* ---------- a Nursing School Survival Guide as a printable document (cheat.html?id=sg-...) ----------
 * Guides can run longer than one page, so each part is its own box that never splits across pages (css/cheat-print.css). */
function guideHTML(g){
  return '<article class="cs-page sg-doc">' +
    '<header class="cs-head"><img src="logo.svg" alt="RNJoy Prep logo" width="44" height="44"><div>' +
      '<p class="cs-brand">RNJoy Prep · Nursing School Survival Guide</p><h1>' + csEsc(g.title) + '</h1><p class="cs-sub">' + csEsc(g.blurb) + '</p></div></header>' +
    '<p class="sg-intro">' + csEsc(g.intro) + '</p>' +
    g.parts.map(function(p){
      return '<section class="sg-part"><h2>' + csEsc(p.h) + '</h2>' +
        (p.list ? '<ul class="cs-list">' + p.list.map(function(t){ return '<li>' + csEsc(t) + '</li>'; }).join('') + '</ul>' : '<p>' + csEsc(p.p) + '</p>') + '</section>';
    }).join('') +
    (g.nclex ? '<p class="cs-nclex"><b>How this shows up on the NCLEX:</b> ' + csEsc(g.nclex) + '</p>' : '') +
    (g.tip ? '<p class="sg-tip"><b>RNJoy tip:</b> ' + csEsc(g.tip.text) + '</p>' : '') +
    '<footer class="cs-foot"><span>For study purposes only. Always follow your school’s own rules and your instructors.</span><b>rnjoyprep.com</b></footer>' +
  '</article>';
}

