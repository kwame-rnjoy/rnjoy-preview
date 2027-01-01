"use strict";
var RNJOY_STATS = {
  url: 'https://sctvrpgxbfnyavnoumic.supabase.co',
  key: 'sb_publishable_emE4FY0uOcBgd-iSdYw4kw_VIcZHrJi',
  cfToken: ''
};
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
    if (!/^(visit_landing|visit_app|pdf_cheat_sheet|pdf_drug_endings|pdf_medical_words|pdf_survival_guide|quiz_finished|cheat_open|cheat_open_inapp|sheet_quiz_tap|sheet_quiz_tap_inapp|sheet_quiz_start|sheet_quiz_finish|landing_quiz_tap|landing_quiz_tap_inapp|landing_signup_tap|landing_signup_tap_inapp|signup_tap_(?:top|hero|dailyq|quizend|pricing|plans|patient|final)(?:_inapp)?|landing_src_tiktok|landing_src_meta|landing_src_browser|landing_src_bot|landing_engaged|landing_crash_start|landing_crash_start_inapp|landing_crash_finish|landing_crash_finish_inapp|landing_(?:more_tap|more_finish|crash_p[23]_tap|features_tap)(?:_inapp)?|daily_q_(?:shown|answered|correct|more_tap)(?:_inapp)?|quiz_offer_(?:shown|skip)(?:_inapp)?|try10_(?:open|q1_shown|q1_answered|finish)(?:_inapp)?|boost_(?:trust|direct)_(?:open|q1_shown|q1_answered|finish|signup)|(?:set10|daily_set)_(?:answered|q5|finished)(?:_inapp)?|qotd_(?:opened|answered)(?:_inapp)?|signup_form_shown|signup_form_skip|signup_form_created|signup_form_created_inapp|menu_(?:open|start|quiz|patient|cheats|pricing|login)(?:_inapp)?|menu_(?:qotd|readiness|guide)|study_plan_(?:created|task|catchup)|(?:landing_think_(?:tap|how)|visit_think_page|think_(?:case_start|case_finish|set_finish|retest_start|lock_shown|unlock_tap)|me_card_(?:shown|signin|signup))(?:_inapp)?|premium_ready|premium_resumed|premium_failed_(?:interrupted|network|server|missing|notpremium|signin|storage))$/.test(event)) return;
    fetch(RNJOY_STATS.url + '/rest/v1/rpc/count_event', {
      method:'POST', keepalive:true, credentials:'omit', cache:'no-store',
      headers:{apikey:RNJOY_STATS.key, 'Content-Type':'application/json'},
      body:JSON.stringify({p_event:event})
    }).catch(function(){});
  } catch (err) {}
}
function rnjoyVisitSource(ua, webdriver){
  ua = String(ua || '').replace(/cubot/ig, '');
  if (webdriver || !ua || /bot|crawl|spider|slurp|facebookexternalhit|facebookcatalog|meta-external|preview|headless|lighthouse|pagespeed|gtmetrix|pingdom|phantomjs|googleother|google-(?:inspectiontool|read-aloud|pagerenderer|safety)/i.test(ua)) return 'bot';
  if (/musical_ly|Bytedance|TikTok|trill_/i.test(ua)) return 'tiktok';
  if (/Instagram|FBAN|FBAV|FB_IAB|FBIOS|Barcelona/i.test(ua)) return 'meta';
  return 'browser';
}
function rnjoyBoost(step){
  try {
    var b = JSON.parse(localStorage.getItem('rnjoy.boost') || 'null');
    if (!b || !/^(trust|direct)$/.test(b.side) || b[step] || rnjoyVisitSource(navigator.userAgent, navigator.webdriver === true) === 'bot') return;
    b[step] = 1; localStorage.setItem('rnjoy.boost', JSON.stringify(b));
    rnjoyCount('boost_' + b.side + '_' + step);
  } catch (err) {}
}
function rnjoyTry10(){
  try {
    var ua = navigator.userAgent;
    if (rnjoyVisitSource(ua, navigator.webdriver === true) === 'bot') return;
    if (document.visibilityState !== 'visible' || document.prerendering) { document.addEventListener(document.prerendering ? 'prerenderingchange' : 'visibilitychange', rnjoyTry10, {once:true}); return; }
    rnjoyBoost('open');
    if (sessionStorage.getItem('rnjoy.try10')) return;
    sessionStorage.setItem('rnjoy.try10', '1');
    rnjoyCount('try10_open' + (/musical_ly|Bytedance|TikTok|trill_|Instagram|FBAN|FBAV|FB_IAB|Snapchat|LinkedInApp|Pinterest/i.test(ua) ? '_inapp' : ''));
  } catch (err) {}
}
function rnjoyTry10Step(step){
  try {
    var ua = navigator.userAgent, k = 'rnjoy.try10.' + step;
    if (step === 'q1_answered') rnjoyTry10Step('q1_shown');
    rnjoyBoost(step);
    if (rnjoyVisitSource(ua, navigator.webdriver === true) === 'bot' || sessionStorage.getItem(k)) return;
    sessionStorage.setItem(k, '1');
    rnjoyCount('try10_' + step + (/musical_ly|Bytedance|TikTok|trill_|Instagram|FBAN|FBAV|FB_IAB|Snapchat|LinkedInApp|Pinterest/i.test(ua) ? '_inapp' : ''));
  } catch (err) {}
}
function rnjoyTry10Seen(q, opt){
  try {
    var again = ['scroll', 'resize', 'visibilitychange', 'prerenderingchange'], done = false;
    var stop = function(){ done = true; again.forEach(function(t){ document.removeEventListener(t, later, true); window.removeEventListener(t, later, true); }); };
    var look = function(){
      if (done) return;
      var a = document.querySelector(q), b = document.querySelector(opt);
      if (!a || !b) { stop(); return; }
      if (document.visibilityState !== 'visible' || document.prerendering) return;
      var top = a.getBoundingClientRect(), low = b.getBoundingClientRect();
      if (!top.height || !low.height || top.top < 0 || low.bottom > window.innerHeight) return;
      stop(); rnjoyTry10Step('q1_shown');
    };
    var later = function(){ requestAnimationFrame(function(){ requestAnimationFrame(look); }); };
    again.forEach(function(t){ document.addEventListener(t, later, true); window.addEventListener(t, later, true); });
    later();
  } catch (err) {}
}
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
