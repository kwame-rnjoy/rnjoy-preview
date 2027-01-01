"use strict";
var CHEAT_EMAIL_URL = 'https://sctvrpgxbfnyavnoumic.supabase.co/functions/v1/send-cheat-sheet';
(function(){
  if (window.rnjoyCheatEmailOn) return;
  window.rnjoyCheatEmailOn = true;
  var EMAIL_RE = /^[^\s@<>()\[\],;:"]+@[^\s@<>()\[\],;:"]+\.[a-z]{2,}$/i;
  var loaded = Date.now();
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
  document.addEventListener('input', function(ev){
    var f = formOf(ev.target);
    if (!f || ev.target.name !== 'email') return;
    var btn = f.querySelector('button[type="submit"]');
    if (btn && btn.textContent !== 'Sending…') { btn.disabled = false; btn.textContent = 'Send'; }
  });
})();
