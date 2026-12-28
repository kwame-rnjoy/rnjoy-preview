/* RNJoy Prep: an optional daily study reminder (Me › Settings). Off by default; the student picks the time.
 * Simple version, no server: it uses the browser's own notifications.
 *  - While RNJoy Prep is open (or in a background tab), it checks every minute and shows the reminder once the time has passed.
 *  - Where the browser allows it (Chrome or Edge with the app installed), the service worker also checks now and then while
 *    the app is closed (periodic background sync), so the reminder can still arrive.
 *  - It shows at most once a day, and not at all if today's goal is already met.
 * On iPhone and iPad, web notifications only work after the app is added to the Home Screen and opened from there.
 * Where notifications aren't supported at all, the setting is hidden.
 * The setting stays on this device (it isn't synced): notifications are allowed per device. */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 25000); }, 2000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

var REMINDER_KEY = 'rnjoy.reminder.v1';   /* {on, time:'19:00', last:'YYYY-MM-DD'} */
var REMINDER_CACHE = 'rnjoy-reminder';    /* a copy the service worker can read (it can't read localStorage) */

var Reminder = (function(){
  function read(){ try { var r = JSON.parse(localStorage.getItem(REMINDER_KEY) || 'null'); return r && typeof r === 'object' ? r : {}; } catch (err) { return {}; } }
  function settings(){ var r = read(); return {on:r.on === true, time:/^\d{2}:\d{2}$/.test(r.time || '') ? r.time : '19:00', last:typeof r.last === 'string' ? r.last : ''}; }
  function supported(){ return typeof window !== 'undefined' && 'Notification' in window && 'serviceWorker' in navigator && /^https?:$/.test(location.protocol); }
  /* iPhone or iPad Safari, not opened from the Home Screen: notifications need the app added first */
  function needsHomeScreen(){ return typeof isIos === 'function' && isIos() && !(typeof isStandalone === 'function' && isStandalone()); }
  function permission(){ return supported() ? Notification.permission : 'unsupported'; }

  /* Today's goal, read from saved progress (the same rules as Home). */
  function goalState(){
    var d = loadData();
    return {met:d.streakLast === today(), goal:dailyGoal(d), done:doneToday(d)};
  }
  function message(){
    var g = goalState(), left = Math.max(0, g.goal - g.done);
    return g.done ? 'You’re ' + left + ' away from today’s goal. A few more cards or questions?' : 'A few minutes now keeps you moving. Your goal today: ' + g.goal + ' cards or questions. 🔥';
  }
  /* Tell the service worker the setting, the time and whether today's goal is met. */
  function share(){
    if (typeof caches === 'undefined') return;
    var s = settings(), g = goalState();
    var body = JSON.stringify({on:s.on, time:s.time, last:s.last, metDay:g.met ? today() : '', text:message()});
    caches.open(REMINDER_CACHE).then(function(c){ return c.put('reminder.json', new Response(body, {headers:{'Content-Type':'application/json'}})); }).catch(function(){});
  }
  function write(patch){
    var s = Object.assign(settings(), patch);
    try { localStorage.setItem(REMINDER_KEY, JSON.stringify(s)); } catch (err) {}
    share();
    return s;
  }
  function minutes(t){ var m = /^(\d{2}):(\d{2})$/.exec(t); return m ? +m[1] * 60 + +m[2] : 0; }
  function due(){
    var s = settings(), now = new Date();
    return s.on && permission() === 'granted' && s.last !== today() && now.getHours() * 60 + now.getMinutes() >= minutes(s.time) && !goalState().met;
  }
  function show(){
    write({last:today()});
    var opts = {body:message(), icon:'icons/icon-192.png', badge:'icons/icon-192.png', tag:'rnjoy-daily'};
    function plain(){ try { new Notification('RNJoy Prep', opts); } catch (err) {} }   /* without a service worker (desktop browsers allow this) */
    return navigator.serviceWorker.getRegistration().then(function(reg){ if (reg) return reg.showNotification('RNJoy Prep', opts); plain(); }).catch(plain);
  }
  function check(){ if (supported() && due()) show(); }
  /* Ask the browser to wake the service worker now and then (only some browsers, only when installed). */
  function periodic(on){
    if (!supported()) return;
    navigator.serviceWorker.ready.then(function(reg){
      if (!reg.periodicSync) return;
      if (!on) return reg.periodicSync.unregister('rnjoy-reminder');
      return navigator.permissions && navigator.permissions.query({name:'periodic-background-sync'}).then(function(p){
        if (p.state === 'granted') return reg.periodicSync.register('rnjoy-reminder', {minInterval:60 * 60 * 1000});
      });
    }).catch(function(){});
  }

  if (supported()) {
    setInterval(check, 60000);
    document.addEventListener('visibilitychange', function(){ if (document.visibilityState === 'hidden' && settings().on) share(); });
    setTimeout(function(){ if (settings().on) { share(); periodic(true); } }, 3000);
  }

  return {
    supported:supported, needsHomeScreen:needsHomeScreen, permission:permission, settings:settings,
    /* Turning it on asks for permission first. Resolves to the new settings, or rejects with a message for the student. */
    turnOn:function(time){
      if (!supported()) return Promise.reject(new Error('This browser can’t show reminders.'));
      var ask = Notification.permission === 'default' ? Notification.requestPermission() : Promise.resolve(Notification.permission);
      return Promise.resolve(ask).then(function(p){
        if (p !== 'granted') throw new Error('Notifications are blocked for RNJoy Prep. To use reminders, allow notifications for this site in your browser or device settings, then try again.');
        var now = new Date(), s = write({on:true, time:time || settings().time, last:now.getHours() * 60 + now.getMinutes() >= minutes(time || settings().time) ? today() : settings().last});   /* turning it on late in the day doesn't remind straight away */
        periodic(true);
        return s;
      });
    },
    turnOff:function(){ periodic(false); return write({on:false}); },
    setTime:function(t){ var now = new Date(); return write({time:t, last:settings().on && now.getHours() * 60 + now.getMinutes() >= minutes(t) ? today() : ''}); },
    check:check   /* runs every minute; exposed for testing */
  };
})();

/* Me › Settings: Daily reminder. Hidden where notifications aren't supported. */
function ReminderSetting(){
  var st = useState(Reminder.settings()); var s = st[0], setS = st[1];
  var ms = useState(null); var msg = ms[0], setMsg = ms[1];
  var ios = Reminder.needsHomeScreen();
  if (!ios && !Reminder.supported()) return null;
  var head = e('b', {id:'remind-label'}, 'Daily reminder');
  if (ios) return e('div', {className:'stack', style:{gap:'8px'}}, head,
    e('span', {className:'small muted'}, 'On iPhone and iPad, add RNJoy Prep to your Home Screen first: tap Share, then “Add to Home Screen”. Open it from the Home Screen icon, and the reminder option will appear here.'));
  function toggle(){
    setMsg(null);
    if (s.on) { setS(Reminder.turnOff()); return; }
    Reminder.turnOn(s.time).then(function(n){ setS(n); setMsg({bad:false, text:'Reminder on. We’ll nudge you at ' + niceTime(n.time) + ' if you haven’t reached your goal yet.'}); },
      function(er){ setMsg({bad:true, text:er.message}); });
  }
  return e('div', {className:'stack', style:{gap:'8px'}},
    head,
    e('label', {className:'check-item check-toggle' + (s.on ? ' on' : '')},
      e('input', {type:'checkbox', checked:s.on, onChange:toggle, 'aria-describedby':'remind-note'}),
      e('span', null, e('b', null, 'Remind me to study'), e('span', {className:'small muted'}, ' · once a day, only if I haven’t met my goal'))),
    s.on ? e('div', {className:'row remind-time'},
      e('label', {htmlFor:'remind-time', className:'small'}, 'Time'),
      e('input', {id:'remind-time', type:'time', className:'prog-input', value:s.time, onChange:function(ev){ if (/^\d{2}:\d{2}$/.test(ev.target.value)) setS(Reminder.setTime(ev.target.value)); }})) : null,
    msg ? e('div', {className:'verdict ' + (msg.bad ? 'bad' : 'good'), role:msg.bad ? 'alert' : 'status'}, msg.text) : null,
    e('span', {id:'remind-note', className:'small muted'}, 'Reminders come from this browser on this device. They’re most reliable when RNJoy Prep is installed or open in the background.'));
}
function niceTime(t){
  var m = /^(\d{2}):(\d{2})$/.exec(t || ''); if (!m) return t;
  var h = +m[1], ap = h < 12 ? 'AM' : 'PM'; h = h % 12 || 12;
  return h + ':' + m[2] + ' ' + ap;
}
