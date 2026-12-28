/* RNJoy Prep: "Email me this cheat sheet", the optional box under the 7 free cheat sheets (js/cheat-render.js cheatEmailHTML).
 * Loaded by the app (app.html), the print page (cheat.html) and the landing page's TikTok / Instagram panel (js/landing.js), so the
 * box works the same in all three. Never a gate: the sheet is already on screen, and nothing here is needed to read it.
 *
 * Send: the email and the sheet's id go to the send-cheat-sheet Edge Function (supabase/functions/send-cheat-sheet), which saves
 * them, checks the limits (3 a day per email, 10 per network, 50 in all) and emails a link to the sheet's PDF through Resend.
 * Bot checks sent along: the hidden "website" field (people never see it, bots fill it in) and how long after
 * the sheet opened Send was tapped (a person scrolling past a whole sheet takes longer than a second). The function pretends
 * to send for bots.
 * No key is needed: the function is open to the public on purpose (Verify JWT off) and does its own checks. */
"use strict";

var CHEAT_EMAIL_URL = 'https://sctvrpgxbfnyavnoumic.supabase.co/functions/v1/send-cheat-sheet';   /* tests/check-landing.js: same project as js/account.js */

(function(){
  if (window.rnjoyCheatEmailOn) return;   /* loaded twice (the landing panel loads it on demand): one set of listeners */
  window.rnjoyCheatEmailOn = true;
  var EMAIL_RE = /^[^\s@<>()\[\],;:"]+@[^\s@<>()\[\],;:"]+\.[a-z]{2,}$/i;
  var loaded = Date.now();   /* loaded with the page, or (landing panel) when a sheet is first opened */
  function formOf(t){ return t && t.closest ? t.closest('form.cs-mail-form') : null; }
  document.addEventListener('submit', function(ev){
    var f = formOf(ev.target);
    if (!f || ev.target !== f) return;
    ev.preventDefault();
    var input = f.querySelector('input[name="email"]'), btn = f.querySelector('button[type="submit"]'), msg = f.querySelector('.cs-mail-msg');
    function say(text, bad){ msg.textContent = text; msg.classList.toggle('bad', !!bad); }
    var email = (input.value || '').trim();
    if (!email || email.length > 254 || !EMAIL_RE.test(email)) { say('Please check your email address. It should look like name@example.com.', true); input.focus(); return; }
    if (navigator.onLine === false) { say('You’re offline. Connect to the internet and tap Send again.', true); return; }
    var hp = f.querySelector('input[name="website"]');
    var since = Date.now() - loaded;
    btn.disabled = true; btn.textContent = 'Sending…'; say('');
    /* a connection that hangs: after 25 seconds the button works again. The email may still be on its way, so say to look first. */
    var slow = false, tooLong = new Promise(function(ok, no){ setTimeout(function(){ slow = true; no(); }, 25000); });
    Promise.race([tooLong, fetch(CHEAT_EMAIL_URL, {
      method:'POST', credentials:'omit', cache:'no-store',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({email:email, sheet:f.getAttribute('data-sheet'), website:hp ? hp.value : '', ms:since})
    })]).then(function(res){
      return res.json().catch(function(){ return {}; }).then(function(d){ return {ok:res.ok, d:d || {}}; });
    }).then(function(r){
      if (r.ok && r.d.sent) { say('Sent! Check your inbox (and spam).'); btn.textContent = 'Sent ✓'; return; }
      say(r.d.message || 'It didn’t send. Please try again in a minute.', true);
      btn.disabled = false; btn.textContent = 'Send';
    }, function(){
      say(slow ? 'This is taking too long. Check your inbox first. If it isn’t there, tap Send again.' : 'It didn’t send. Check your connection and tap Send again.', true);
      btn.disabled = false; btn.textContent = 'Send';
    });
  });
  /* a new address after a send: Send works again */
  document.addEventListener('input', function(ev){
    var f = formOf(ev.target);
    if (!f || ev.target.name !== 'email') return;
    var btn = f.querySelector('button[type="submit"]');
    if (btn && btn.textContent !== 'Sending…') { btn.disabled = false; btn.textContent = 'Send'; }
  });
})();
