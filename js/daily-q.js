/* RNJoy Prep: the free question of the day on the landing page (index.html, #dq, right under the two main buttons).
 * One question a day, the same for everyone, picked in turn from the list below (Eastern time, so it changes at midnight Eastern).
 * Each one matches a recent RNJoy Prep TikTok video (tag) and is a free, published one-answer question copied word for word: from
 * its topic's free 10-question set (js/sheet-quiz/<key>.js), or from the content files when the set is one only the app has (then
 * inapp names the js/sheet-quiz/ set the TikTok / Instagram panel opens instead). tests/check-landing.js fails if a copy no
 * longer matches, or isn't free. To change the list: pick free one-answer questions (no select-all) and copy them in the same shape.
 * The choices are tapped right on the page, in every browser (TikTok and Instagram too). After a tap: right or wrong, the right
 * answer and its reason (and why their pick was wrong), "Try 10 more like this" (that topic's free set: the app in a real browser, the quiz panel in js/landing.js
 * in an app's browser) and "Save your progress: create a free account" (js/landing.js counts it as landing_signup_tap and
 * signup_tap_dailyq). The coral main button above the card turns mint then, so only one coral button is left.
 * Anonymous counts (js/tally.js), each with _inapp in TikTok, Instagram or another app's browser: daily_q_shown (on screen, once per
 * page load, likely bots skipped), daily_q_answered, daily_q_correct and daily_q_more_tap.
 * Preview any question: index.html?landing&dq=3 (the 3rd in the list). */
"use strict";
/* Answers given on the landing page (the question of the day here, and the 10-question sets in js/landing.js's panel) wait on this device
 * in 'rnjoy.landingAnswers' until the app next opens in this browser; the app then adds them to the student's progress, and from there to
 * their account (takeLandingAnswers in js/core.js), so "Save your progress" is true. {dq: the last question of the day kept, so a reload
 * can't add it twice; list: [{id, ok, t}]; sets: finished sets for Results, [{label, c, n, t}]}. Nothing is sent from this page. */
function rnjoyKeep(change){
  try {
    var k = 'rnjoy.landingAnswers', s = JSON.parse(localStorage.getItem(k) || 'null') || {};
    if (!Array.isArray(s.list)) s.list = [];
    if (!Array.isArray(s.sets)) s.sets = [];
    if (change(s) === false) return;
    s.list = s.list.slice(-200); s.sets = s.sets.slice(-20);
    localStorage.setItem(k, JSON.stringify(s));
  } catch (err) {}
}
(function(){
  var box = document.getElementById('dq'); if (!box) return;
  var LIST = /*QUESTIONS*/[
  {"id": "Q2", "key": "heart-failure", "label": "heart failure", "tag": "Cardiac signs", "q": "Which finding best suggests left-sided heart failure?", "o": [["Crackles and breathlessness when lying flat", "Left-sided failure backs fluid up into both lungs."], ["Swelling in both ankles by the end of the day", "Dependent edema points to right-sided failure."], ["Distended neck veins when sitting upright", "Jugular vein distension is a right-sided sign."], ["An enlarged liver with a swollen abdomen", "Liver congestion comes from right-sided failure."]]},
  {"id": "Q12", "key": "medications", "label": "drug families and endings", "tag": "Drug endings", "q": "A client is due for metoprolol. Heart rate is 52 bpm and blood pressure 96/58. What should the nurse do?", "o": [["Hold the dose and notify the provider", "Beta blockers slow the heart and lower blood pressure, and both are already low."], ["Give the dose as prescribed", "It could slow the heart and drop the blood pressure further."], ["Give the dose and have the client lie down", "Lying down does not make the dose safe."], ["Give half the dose", "Nurses do not change a prescribed dose on their own."]]},
  {"id": "cov-q-fdfluid-8", "key": "labs", "label": "lab values", "tag": "Electrolytes", "q": "A client taking furosemide has a potassium level of 3.0 mEq/L. Which finding should the nurse expect?", "o": [["Muscle weakness and U waves on the ECG", "Typical of low potassium."], ["Tall, peaked T waves", "Typical of high potassium."], ["Overactive deep tendon reflexes and a positive Trousseau sign", "Typical of low calcium or magnesium."], ["Intense thirst and flushed skin", "Typical of high sodium."]]},
  {"id": "Q44", "key": "infection", "label": "isolation and PPE", "tag": "Respiratory signs", "q": "A client is admitted with suspected pulmonary tuberculosis. What does the nurse need?", "o": [["A fit-tested N95 respirator and a negative-pressure room", "TB spreads through the air on tiny particles."], ["A surgical mask for the nurse only, worn during close contact", "A surgical mask does not filter airborne TB particles."], ["Gown and gloves only, put on before entering the room each time", "TB is not mainly spread by contact."], ["Standard precautions only, with careful hand hygiene", "TB needs airborne precautions as well as standard precautions."]]},
  {"id": "pn-q-155", "key": "priority", "label": "prioritization", "tag": "GI signs", "q": "Mr. Juarez is waiting for surgery for appendicitis. He says his pain suddenly went away, but now his whole belly is hard and painful and he has a fever. What should the nurse do?", "o": [["Report it right away; these signs can mean the appendix has burst", "Sudden relief of pain followed by a rigid belly and fever can mean rupture and peritonitis."], ["Tell him the good news that the pain is improving, and let him rest", "The sudden relief followed by a hard belly is a warning sign, not improvement."], ["Put a heating pad on his belly for comfort while he waits for surgery", "Heat can raise the risk of rupture or make things worse with appendicitis."], ["Give him a laxative to ease the pressure and the hardness in his belly", "Laxatives are not given with suspected appendicitis."]]},
  {"id": "Q116", "key": "pregnancy", "label": "pregnancy warning signs", "tag": "Maternity signs", "q": "A client at 32 weeks with placenta previa has painless bright red bleeding. Which order should the nurse question?", "o": [["Perform a vaginal exam to check her cervix", "A vaginal exam can disturb the placenta over the cervix and cause severe bleeding."], ["Start continuous fetal monitoring", "Needed to check on the baby."], ["Insert a large-bore IV", "Needed in case she bleeds heavily."], ["Send a type and crossmatch", "Needed in case she needs blood."]]},
  {"id": "pn-q-146", "key": "priority", "label": "prioritization", "tag": "Neuro signs", "q": "Ms. Watts starts having a generalized seizure while sitting in a chair. What should the nurse do first?", "o": [["Ease her to the floor, protect her head and turn her on her side", "Keeping her from injury and keeping the airway clear are first. Time the seizure and call for help."], ["Put a padded tongue blade between her teeth so she can’t bite her tongue", "Never put anything in the mouth during a seizure; it can break teeth or block the airway."], ["Hold her arms and legs still until the shaking stops", "Restraining movement can cause injury."], ["Leave to get her chart and seizure history, then call the provider", "Stay with the client during a seizure."]]},
  {"id": "pn-q-143", "key": "priority", "label": "prioritization", "tag": "Cardiac signs", "q": "On day 3 after hip surgery, Mr. Lowry suddenly becomes short of breath, has sharp chest pain and says, “Something is wrong.” His pulse is 120. What should the nurse do first?", "o": [["Stay with him, raise the head of the bed and call for help right away", "Sudden shortness of breath and chest pain after surgery can be a blood clot in the lung. He needs help now."], ["Walk him in the hall to help him breathe easier", "Activity raises oxygen demand and is unsafe now."], ["Rub his calf to ease any muscle cramp", "Never rub a leg that may have a clot; it can move the clot."], ["Finish your medicine pass, then come back to check on him", "This is an emergency that can’t wait."]]},
  {"id": "eli5-q-hypoglycemia-3", "key": "priority", "label": "prioritization", "tag": "Endocrine signs", "q": "Four clients with diabetes need the nurse. Which client should the nurse see first?", "o": [["A client on insulin who is confused and sweaty, with a glucose of 54 mg/dL", "Confusion means the brain is short of fuel, and this can quickly lead to seizures."], ["A client with a glucose of 240 mg/dL before lunch", "This high reading needs follow-up but is not an immediate threat like a confused low."], ["A client asking how to rotate insulin sites", "Teaching matters but can wait until the unstable client is treated."], ["A client whose glucose rose to 105 mg/dL after juice", "This client’s low has already been treated and is now in a safe range."]]},
  {"id": "Q101", "key": "medications", "label": "drug families and endings", "tag": "Drug endings", "q": "A client taking lisinopril reports a dry, tickly cough. What is the best response?", "o": [["This is a common side effect of ACE inhibitors, so report it to the provider", "The provider may switch to another drug, such as an ARB."], ["This is an allergic emergency, so call 911 now and don’t take any more of the tablets", "A dry cough alone isn’t an emergency, but swelling of the lips, tongue or face would be."], ["Stop the medicine yourself today, and see if the cough has gone in a week", "Stopping by yourself can let the BP rise; the provider decides on a change."], ["It must be a sign of a chest infection, so ask for an antibiotic", "An ACE inhibitor cough is common and should be considered first."]]},
  {"id": "pn-q-1202", "key": "priority", "label": "prioritization", "tag": "Kidney signs", "q": "At an outpatient dialysis center, which client should the nurse see first?", "o": [["A client who missed his last session and now feels weak, with an irregular pulse", "Missed dialysis lets potassium build up, and weakness with an irregular pulse can mean a dangerous heart rhythm."], ["A client whose fistula has a strong thrill and bruit and who is ready to start", "A strong thrill and bruit mean the fistula is working."], ["A client asking how to manage her fluid limit at parties over the holidays", "Teaching about her fluid limit matters, but it can safely wait until after the urgent client."], ["A client with mild itching on his arms who asks for lotion", "Itching is common in kidney disease and isn’t urgent."]]},
  {"id": "pn-q-373", "key": "infection", "label": "isolation and PPE", "tag": "Neuro signs", "q": "Jada, 16, is admitted with fever, a stiff neck and a purple rash. Meningococcal meningitis is suspected. Which precautions should the nurse start?", "o": [["Droplet precautions, with a mask worn on entering the room", "Neisseria meningitidis spreads by large respiratory droplets. Droplet precautions continue until she has had 24 hours of effective antibiotics."], ["Contact precautions only, with a gown and gloves for care", "Gown and gloves alone don’t protect against respiratory droplets."], ["Airborne precautions in a negative-pressure room with the door shut", "This germ spreads by droplets, not tiny airborne particles."], ["Standard precautions only until the test results are back", "Suspected meningococcal disease needs droplet precautions right away."]]},
  {"id": "ZQ37", "key": "pregnancy", "label": "pregnancy warning signs", "tag": "Maternity signs", "q": "A client receiving magnesium sulfate for preeclampsia has absent knee reflexes and RR 10. Which drug should the nurse have ready?", "o": [["Calcium gluconate", "Antidote for magnesium toxicity."], ["Naloxone injection", "Naloxone reverses opioids and has no effect on magnesium toxicity."], ["Protamine sulfate", "Protamine reverses heparin, not magnesium."], ["Vitamin K", "Vitamin K reverses warfarin and does nothing for magnesium toxicity."]]},
  {"id": "eli5-q-potassium-4", "key": "priority", "label": "prioritization", "tag": "Electrolytes", "q": "Which client with a potassium problem should the nurse see first?", "o": [["A client with kidney failure whose heart monitor newly shows tall, peaked T waves", "Peaked T waves mean high potassium is upsetting the heart’s wiring. It can lead to a deadly rhythm, so this client comes first."], ["A client taking furosemide who asks which foods are rich in potassium", "Food teaching matters, but this client has no sign of danger right now."], ["A client with a normal potassium level who reports constipation", "Constipation with a normal potassium is not urgent and can wait."], ["A client receiving diluted IV potassium on a pump who is passing urine well", "This is the correct, safe way to replace potassium, so nothing is wrong here."]]},
  {"id": "cov-q-fdoxy-10", "key": "breathing", "label": "kids’ breathing emergencies", "tag": "Respiratory signs", "q": "Which finding in a client with asthma needs the nurse’s action first?", "o": [["Using neck muscles to breathe and speaking only 2 or 3 words at a time", "These are signs of severe respiratory distress."], ["Mild wheezing at the end of breathing out", "Less urgent than severe distress."], ["Peak flow in the green zone of the asthma action plan", "Green means the asthma is under control, so this can wait."], ["Asking for a glass of water", "Not a sign of distress."]]}
]/*END*/;
  var INAPP = !!(window.RNJOY_INAPP || /musical_ly|Bytedance|TikTok|trill_|Instagram|FBAN|FBAV|FB_IAB|Snapchat|LinkedInApp|Pinterest/i.test(navigator.userAgent));
  function count(name){ if (typeof rnjoyCount === 'function') rnjoyCount(name + (INAPP ? '_inapp' : '')); }
  /* today's date in Eastern time, as a day number; day 0 (December 17, 2026) shows the first question */
  function dayNo(){
    var s = '';
    try { s = new Intl.DateTimeFormat('en-CA', {timeZone:'America/New_York', year:'numeric', month:'2-digit', day:'2-digit'}).format(new Date()); } catch (err) {}
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s), d = new Date();
    var utc = m ? Date.UTC(+m[1], m[2] - 1, +m[3]) : Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
    return Math.round((utc - Date.UTC(2026, 11, 17)) / 864e5);
  }
  var pin = /[?&]dq=(\d+)/.exec(location.search), n = LIST.length;
  var item = LIST[pin && +pin[1] >= 1 && +pin[1] <= n ? +pin[1] - 1 : ((dayNo() % n) + n) % n];
  function el(tag, cls, text){ var x = document.createElement(tag); if (cls) x.className = cls; if (text != null) x.textContent = text; return x; }
  var order = item.o.map(function(o, i){ return i; });
  for (var j = order.length - 1; j > 0; j--) { var k = Math.floor(Math.random() * (j + 1)), t = order[j]; order[j] = order[k]; order[k] = t; }

  box.textContent = '';
  var head = el('p', 'dq-eyebrow');
  head.appendChild(el('span', null, 'Free question of the day'));
  head.appendChild(el('span', 'dq-tag', item.tag));
  box.appendChild(head);
  var qh = el('p', 'dq-q', item.q); qh.id = 'dq-q'; box.appendChild(qh);
  var opts = el('div', 'opts'); opts.setAttribute('role', 'group'); opts.setAttribute('aria-labelledby', 'dq-q');
  box.appendChild(opts);
  var btns = order.map(function(i, pos){
    var b = el('button', 'opt'); b.type = 'button';
    b.appendChild(el('span', 'ltr', 'ABCD'.charAt(pos))).setAttribute('aria-hidden', 'true');
    var tx = el('span', 'otext'); tx.appendChild(el('span', null, item.o[i][0])); b.appendChild(tx);
    b.addEventListener('click', function(){ answer(i); });
    opts.appendChild(b);
    return b;
  });
  /* after a tap: the verdict, then the two ways on */
  var after = el('div', 'dq-after'); after.hidden = true;
  var verdict = el('p', 'iq-verdict'); verdict.tabIndex = -1; verdict.setAttribute('role', 'status');
  after.appendChild(verdict);
  /* inapp: a set the app has but the TikTok / Instagram panel doesn't (it can open only the sets in js/sheet-quiz/), so there the
     button opens this one instead */
  var set = INAPP && item.inapp ? item.inapp : item;
  var more = el('a', 'btn btn-primary dq-more');
  more.href = 'app.html?quiz=' + set.key;
  more.setAttribute('data-sheet-quiz', set.key); more.setAttribute('data-quiz-label', set.label); more.setAttribute('data-dq', '');
  more.appendChild(el('span', null, 'Try 10 more like this'));
  more.appendChild(el('small', null, '10 free questions: ' + set.label));
  more.addEventListener('click', function(){
    count('daily_q_more_tap');
    if (!INAPP) try { sessionStorage.setItem('rnjoy.dailySet', JSON.stringify({k:set.key, t:Date.now()})); } catch (err) {}   /* tells the app, in this tab only, where this set was opened (daily_set_ counts, js/app.js) */
  });
  after.appendChild(more);
  var up = el('a', 'btn btn-ghost dq-signup', 'Save your progress: create a free account'); up.href = 'app.html?account=signup'; up.setAttribute('data-cta', 'signup'); up.setAttribute('data-spot', 'dailyq');
  after.appendChild(up);
  box.appendChild(after);
  box.hidden = false;

  var done = false;
  function answer(i){
    if (done) return; done = true;
    var ok = i === 0;   /* in the content the right answer is always listed first */
    btns.forEach(function(b, pos){
      var k = order[pos], picked = k === i;
      b.disabled = true; b.setAttribute('aria-pressed', picked ? 'true' : 'false');
      b.className = 'opt' + (k === 0 ? ' correct' : picked ? ' wrong' : ' dim');
      if (picked && k !== 0) {   /* why their pick is wrong; the right answer's reason is in the verdict below */
        var w = el('span', 'owhy'); w.appendChild(el('b', null, 'Not this one: '));
        w.appendChild(document.createTextNode(item.o[k][1])); b.querySelector('.otext').appendChild(w);
      }
    });
    verdict.className = 'iq-verdict ' + (ok ? 'ok' : 'no');
    verdict.appendChild(el('span', 'mk', ok ? '✓ ' : '✕ '));
    verdict.appendChild(document.createTextNode(ok ? 'Correct!' : 'Not quite.'));
    var why = el('span', 'dq-why'); why.appendChild(el('b', null, 'Right answer: ' + item.o[0][0].replace(/[.!?]$/, '') + '. '));
    why.appendChild(document.createTextNode(item.o[0][1])); verdict.appendChild(why);
    after.hidden = false;
    document.documentElement.classList.add('dq-done');   /* "Try 10 more like this" is now the one coral button: the one above the card turns mint (css/landing.css) */
    try { verdict.focus({preventScroll:true}); } catch (err) {}
    rnjoyKeep(function(s){ var mark = dayNo() + ':' + item.id; if (s.dq === mark) return false; s.dq = mark; s.list.push({id:item.id, ok:ok, t:Date.now()}); });
    count('daily_q_answered'); if (ok) count('daily_q_correct');
  }

  /* shown: at least half the card on screen, once per page load; likely bots and link previews never count */
  var seen = false;
  function shown(){
    if (seen) return; seen = true;
    if (typeof rnjoyVisitSource === 'function' && rnjoyVisitSource(navigator.userAgent, navigator.webdriver) === 'bot') return;
    count('daily_q_shown');
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function(es){
      es.forEach(function(e){
        if (!e.isIntersecting) return;
        io.disconnect();
        if (document.visibilityState !== 'hidden') shown();
        else document.addEventListener('visibilitychange', function v(){ if (document.visibilityState === 'visible') { document.removeEventListener('visibilitychange', v); shown(); } });   /* loaded in the background: count it once it's really looked at */
      });
    }, {threshold:0.5});
    io.observe(box);
  } else if (document.visibilityState !== 'hidden') shown();
})();
