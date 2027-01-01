"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; window.rnjoyAuto = function(){    try { var t = +sessionStorage.getItem('rnjoy.autoAt') || 0, now = Date.now(); if (t && now - t >= 0 && now - t < 30000) return false; sessionStorage.setItem('rnjoy.autoAt', String(now)); return sessionStorage.getItem('rnjoy.autoAt') === String(now); } catch (err) { return false; } }; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 1 && window.rnjoyAuto()) location.reload(); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26500); }, 500); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }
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
