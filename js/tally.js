/* RNJoy Prep: anonymous usage counts and visitor graphs (loaded by index.html, app.html and cheat.html).
 *
 * 1. rnjoyCount(event) adds 1 to today's tally in the RNJoy Prep database (count_event() in
 *    supabase/migrations/20261121000001_usage_and_alerts.sql). Only the event name is sent: no cookie, no ID, no
 *    account, nothing stored on the device. The 8 AM summary email reports yesterday's tallies.
 *    Events: visit_landing, visit_app, pdf_cheat_sheet, pdf_drug_endings, pdf_medical_words, pdf_survival_guide, quiz_finished,
 *    premium_ready, premium_resumed and premium_failed_<reason> (a Premium content download finished, finished after a pause,
 *    or paused and why; js/premium.js), cheat_open and cheat_open_inapp (a sheet opened to read on cheat.html, and whether that
 *    was in TikTok, Instagram or another app's built-in browser; js/cheat-print.js), sheet_quiz_tap and sheet_quiz_tap_inapp ("Try 10
 *    free questions" under a cheat sheet tapped in a real browser or the app, or in TikTok / Instagram; js/cheat-print.js, js/landing.js,
 *    js/cheat-sheets.js), sheet_quiz_start (that 10-question set actually started in the app; js/app.js) and sheet_quiz_finish
 *    (a 10-question set finished: the score shows, in the app or the landing page's quiz panel; js/app.js, js/landing.js).
 *    The landing page also sorts each visit (rnjoyLandingSort, below; the name only, as always): landing_src_tiktok, landing_src_meta
 *    (Instagram or Facebook), landing_src_browser (any other browser) or landing_src_bot (likely a bot or a preview), and
 *    landing_engaged (on screen 5 seconds in a row, or scrolled). visit_landing itself still counts every load.
 *    landing_crash_start / landing_crash_finish (and _inapp in an app's browser): the landing page's "Save this patient" (Patient #1 in a
 *    panel, js/crash-try.js) started, and its result shown.
 *    landing_more_tap / landing_more_finish: "Try 10 more" tapped on a 10-question set's end screen, and a set started that way
 *    finished (the landing page's panel in an app's browser, js/landing.js; the app's results in a real browser, js/practise.js and
 *    js/app.js). landing_crash_p2_tap / landing_crash_p3_tap: "Play Patient #2" / "#3" on a patient's end screen (js/crash-try.js).
 *    landing_features_tap: "See all features" on the landing page (js/landing.js). Each with _inapp in an app's browser.
 *    daily_q_shown / daily_q_answered / daily_q_correct / daily_q_more_tap: the landing page's free question of the day on screen,
 *    answered, answered correctly, and its "Try 10 more like this" tapped (js/daily-q.js). Each with _inapp in an app's browser.
 *    signup_tap_<spot>: which sign-up button was tapped: top (the bar's "Sign up free"), hero ("Create free account" under the main
 *    button), dailyq (after the question of the day), quizend (the end of a free 10-question set; also in the app), pricing ("Start free"
 *    on the Free card), plans (the three plan buttons), patient (the end of a patient) and final (the bottom of the page). Every one
 *    but the app's quizend also counts landing_signup_tap, the total. Each with _inapp in an app's browser.
 *    quiz_offer_shown / quiz_offer_skip: the sign-up offer after a finished free 10-question set on screen (once per set), and its "Skip
 *    for now" (js/landing.js, js/practise.js). A tap on its button is signup_tap_quizend. Each with _inapp in an app's browser.
 *    try10_open / try10_finish: the 10 free questions opened from the link for ads and boosted posts (/?try10 or app.html?try10; at most once per
 *    browser tab, only when on screen, likely bots left out), and that set finished (js/landing.js, js/app.js). Each with _inapp in an app's browser.
 *    signup_form_shown / signup_form_skip / signup_form_created: the app's sign-up form on screen, "Skip for now: explore free" tapped
 *    (each at most once per browser tab), and an account made with the form (js/account.js). signup_form_created_inapp: that account was
 *    made inside TikTok, Instagram or another app's browser (it adds to both counts).
 *    menu_open, and menu_start, menu_quiz, menu_patient, menu_cheats, menu_qotd, menu_readiness, menu_guide, menu_pricing, menu_login (each
 *    with _inapp in an app's browser, except the three app-only items): the ☰ menu on the public pages opened, and each item tapped
 *    (js/site-menu.js; likely bots are skipped).
 *
 *    study_plan_created / study_plan_task / study_plan_catchup: My Study Plan built for the first time on this device, a task checked
 *    off (by hand or by finishing it), and "Catch me up" tapped (js/app.js).
 *
 *    Think it through: landing_think_tap / landing_think_how: "Try it free" and "How it works" on the landing page's banner
 *    (js/landing.js). visit_think_page: /think-it-through/ opened, likely bots left out (js/site-menu.js).
 *    think_case_start / think_case_finish: a case opened, and its answer locked in; retests included, replays never (js/think.js).
 *    think_set_finish: the last unanswered case of a set of 5 done. think_retest_start: a retest opened with a Retest button; a Study Plan
 *    task isn't one (js/app.js). think_lock_shown / think_unlock_tap: the lock screen of a Premium case on screen (once each time a locked set
 *    is opened), and its "Unlock all cases" button (js/think.js). Both with _inapp in an app's browser.
 *    me_card_shown / me_card_signin / me_card_signup: the "Save your progress" card on Me shown while signed out (at most once per browser
 *    tab), and its two buttons (js/me.js). Each of these ten with _inapp in an app's browser.
 *
 * 2. Cloudflare Web Analytics (visitor graphs: visits, where people come from, phone or computer). Cookie-free.
 *    Off until RNJOY_STATS.cfToken is filled in with the site token from the Cloudflare dashboard (public by design).
 *
 * Only the real site counts (www.rnjoyprep.com). To test on this computer, run in the browser console:
 *   localStorage.setItem('rnjoy.stats.test', '1')     (and removeItem to stop).
 * "Don't count this browser": open any page with ?nocount=1 (for example https://www.rnjoyprep.com/?nocount=1) and this browser
 * stops adding to the counts, so the owner's and Claude Code's own testing doesn't inflate the 8 AM numbers. ?nocount=0 turns
 * counting back on. Saved on this device and browser only (localStorage 'rnjoy.stats.off'); a short note confirms it.
 * The url and key are the app's public ones, the same as js/account.js (tests/check-landing.js checks they match). */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 25000); }, 2000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

var RNJOY_STATS = {
  url: 'https://sctvrpgxbfnyavnoumic.supabase.co',
  key: 'sb_publishable_emE4FY0uOcBgd-iSdYw4kw_VIcZHrJi',
  cfToken: ''   /* Cloudflare Web Analytics site token: paste it here (see REPORTS-STATUS.md) */
};

/* ?nocount=1 / ?nocount=0: turn "don't count this browser" on or off, confirm it, and tidy the address. Runs before any count. */
(function(){
  try {
    var m = /[?&]nocount=([01])(?=&|#|$)/.exec(location.search);
    if (!m) return;
    var off = m[1] === '1';
    if (off) localStorage.setItem('rnjoy.stats.off', '1'); else localStorage.removeItem('rnjoy.stats.off');
    try {
      var q = location.search.replace(/([?&])nocount=[01](&|$)/, function(a, b, c){ return c ? b : ''; });
      history.replaceState(history.state, '', location.pathname + (q === '?' ? '' : q) + location.hash);
    } catch (err) {}
    var show = function(){
      var n = document.createElement('div');
      n.setAttribute('role', 'status');
      n.textContent = off ? 'Done: this browser is no longer counted in RNJoy Prep’s daily numbers.' : 'Done: this browser is counted again in RNJoy Prep’s daily numbers.';
      n.style.cssText = 'position:fixed;left:50%;bottom:20px;transform:translateX(-50%);z-index:2147483647;max-width:calc(100% - 32px);box-sizing:border-box;padding:12px 18px;border-radius:12px;background:#12302F;color:#fff;font:600 15px/1.4 system-ui,-apple-system,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.3);text-align:center';
      document.body.appendChild(n);
      setTimeout(function(){ if (n.parentNode) n.parentNode.removeChild(n); }, 6000);
    };
    if (document.body) show(); else document.addEventListener('DOMContentLoaded', show);
  } catch (err) {}
})();

function rnjoyStatsOn(){
  try {
    if (localStorage.getItem('rnjoy.stats.off') === '1') return false;
    return true;   /* test copy: counts go to the test project */
    return localStorage.getItem('rnjoy.stats.test') === '1';
  } catch (err) { return false; }
}

function rnjoyCount(event){
  try {
    if (!rnjoyStatsOn() || navigator.onLine === false) return;
    if (!/^(visit_landing|visit_app|pdf_cheat_sheet|pdf_drug_endings|pdf_medical_words|pdf_survival_guide|quiz_finished|cheat_open|cheat_open_inapp|sheet_quiz_tap|sheet_quiz_tap_inapp|sheet_quiz_start|sheet_quiz_finish|landing_quiz_tap|landing_quiz_tap_inapp|landing_signup_tap|landing_signup_tap_inapp|signup_tap_(?:top|hero|dailyq|quizend|pricing|plans|patient|final)(?:_inapp)?|landing_src_tiktok|landing_src_meta|landing_src_browser|landing_src_bot|landing_engaged|landing_crash_start|landing_crash_start_inapp|landing_crash_finish|landing_crash_finish_inapp|landing_(?:more_tap|more_finish|crash_p[23]_tap|features_tap)(?:_inapp)?|daily_q_(?:shown|answered|correct|more_tap)(?:_inapp)?|quiz_offer_(?:shown|skip)(?:_inapp)?|try10_(?:open|finish)(?:_inapp)?|signup_form_shown|signup_form_skip|signup_form_created|signup_form_created_inapp|menu_(?:open|start|quiz|patient|cheats|pricing|login)(?:_inapp)?|menu_(?:qotd|readiness|guide)|study_plan_(?:created|task|catchup)|(?:landing_think_(?:tap|how)|visit_think_page|think_(?:case_start|case_finish|set_finish|retest_start|lock_shown|unlock_tap)|me_card_(?:shown|signin|signup))(?:_inapp)?|premium_ready|premium_resumed|premium_failed_(?:interrupted|network|server|missing|notpremium|signin|storage))$/.test(event)) return;
    fetch(RNJOY_STATS.url + '/rest/v1/rpc/count_event', {
      method:'POST', keepalive:true, credentials:'omit', cache:'no-store',
      headers:{apikey:RNJOY_STATS.key, 'Content-Type':'application/json'},
      body:JSON.stringify({p_event:event})
    }).catch(function(){});
  } catch (err) {}
}

/* The type of browser, from what it calls itself: 'bot', 'tiktok', 'meta' (Instagram, Facebook, Messenger, Threads) or 'browser'
 * (everything else, other apps' browsers included). Read here and forgotten: only the count's name is ever sent.
 * Bots first, because Facebook's and TikTok's own crawlers carry their names. CUBOT is a phone brand, not a bot. */
function rnjoyVisitSource(ua, webdriver){
  ua = String(ua || '').replace(/cubot/ig, '');
  if (webdriver || !ua || /bot|crawl|spider|slurp|facebookexternalhit|facebookcatalog|meta-external|preview|headless|lighthouse|pagespeed|gtmetrix|pingdom|phantomjs|googleother|google-(?:inspectiontool|read-aloud|pagerenderer|safety)/i.test(ua)) return 'bot';
  if (/musical_ly|Bytedance|TikTok|trill_/i.test(ua)) return 'tiktok';
  if (/Instagram|FBAN|FBAV|FB_IAB|FBIOS|Barcelona/i.test(ua)) return 'meta';
  return 'browser';
}

/* try10_open: see the list at the top. A page loaded ahead of time counts only once it is on screen. */
function rnjoyTry10(){
  try {
    var ua = navigator.userAgent;
    if (rnjoyVisitSource(ua, navigator.webdriver === true) === 'bot' || sessionStorage.getItem('rnjoy.try10')) return;
    if (document.visibilityState !== 'visible' || document.prerendering) { document.addEventListener(document.prerendering ? 'prerenderingchange' : 'visibilitychange', rnjoyTry10, {once:true}); return; }
    sessionStorage.setItem('rnjoy.try10', '1');
    rnjoyCount('try10_open' + (/musical_ly|Bytedance|TikTok|trill_|Instagram|FBAN|FBAV|FB_IAB|Snapchat|LinkedInApp|Pinterest/i.test(ua) ? '_inapp' : ''));
  } catch (err) {}
}

/* Landing page only (index.html), once per page load, right after visit_landing. Sends one landing_src_ count, and landing_engaged
 * at most once.
 * - On screen: sorted by browser type. Not on screen yet (a page loaded ahead of time, or a tab opened behind another): wait up to
 *   10 seconds for it to show. Still never shown, or closed first: landing_src_bot ("likely bot or preview").
 * - Engaged: on screen 5 seconds in a row, or scrolled by the visitor. A scroll the page makes by itself (a #link, or the browser
 *   going back to the old place) doesn't count. Bots never count as engaged.
 * A page thrown away while it waits may send nothing, so the sources can add up to a little less than visit_landing. */
function rnjoyLandingSort(){
  try {
    var src = rnjoyVisitSource(navigator.userAgent, navigator.webdriver === true);
    var sorted = false, engaged = false, hand = false, waiting = null, five = null;
    var shown = function(){ return document.visibilityState === 'visible' && !document.prerendering; };
    var sort = function(name){ if (sorted) return; sorted = true; clearTimeout(waiting); rnjoyCount('landing_src_' + name); };
    if (src === 'bot') { sort('bot'); return; }
    var engage = function(){ if (engaged || !shown()) return; engaged = true; clearTimeout(five); rnjoyCount('landing_engaged'); };
    var look = function(){
      clearTimeout(five);
      if (!shown()) return;
      sort(src);
      if (!engaged) five = setTimeout(engage, 5000);
    };
    look();
    if (!sorted) waiting = setTimeout(function(){ if (shown()) look(); else sort('bot'); }, 10000);
    document.addEventListener('visibilitychange', look);
    document.addEventListener('prerenderingchange', look);
    window.addEventListener('pagehide', function(){ clearTimeout(five); sort('bot'); });
    ['touchmove', 'wheel', 'keydown', 'mousedown'].forEach(function(t){ window.addEventListener(t, function(){ hand = true; }, {passive:true}); });
    window.addEventListener('scroll', function(){ if (hand) engage(); }, {passive:true});
  } catch (err) {}
}

/* Cloudflare's visitor graphs: its small script, only on the real site and only once a token is set. */
(function(){
  try {
    if (!RNJOY_STATS.cfToken || !/(^|\.)rnjoyprep\.com$/.test(location.hostname)) return;
    var s = document.createElement('script');
    s.defer = true;
    s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
    s.setAttribute('data-cf-beacon', JSON.stringify({token:RNJOY_STATS.cfToken}));
    document.head.appendChild(s);
  } catch (err) {}
})();
