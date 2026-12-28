"use strict";
var REMINDER_KEY = 'rnjoy.reminder.v1';
var REMINDER_CACHE = 'rnjoy-reminder';
var Reminder = (function(){
  function read(){ try { var r = JSON.parse(localStorage.getItem(REMINDER_KEY) || 'null'); return r && typeof r === 'object' ? r : {}; } catch (err) { return {}; } }
  function settings(){ var r = read(); return {on:r.on === true, time:/^\d{2}:\d{2}$/.test(r.time || '') ? r.time : '19:00', last:typeof r.last === 'string' ? r.last : ''}; }
  function supported(){ return typeof window !== 'undefined' && 'Notification' in window && 'serviceWorker' in navigator && /^https?:$/.test(location.protocol); }
  function needsHomeScreen(){ return typeof isIos === 'function' && isIos() && !(typeof isStandalone === 'function' && isStandalone()); }
  function permission(){ return supported() ? Notification.permission : 'unsupported'; }
  function goalState(){
    var d = loadData();
    return {met:d.streakLast === today(), goal:dailyGoal(d), done:doneToday(d)};
  }
  function message(){
    var g = goalState(), left = Math.max(0, g.goal - g.done);
    return g.done ? 'You’re ' + left + ' away from today’s goal. A few more cards or questions?' : 'A few minutes now keeps you moving. Your goal today: ' + g.goal + ' cards or questions. 🔥';
  }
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
    function plain(){ try { new Notification('RNJoy Prep', opts); } catch (err) {} }
    return navigator.serviceWorker.getRegistration().then(function(reg){ if (reg) return reg.showNotification('RNJoy Prep', opts); plain(); }).catch(plain);
  }
  function check(){ if (supported() && due()) show(); }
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
    turnOn:function(time){
      if (!supported()) return Promise.reject(new Error('This browser can’t show reminders.'));
      var ask = Notification.permission === 'default' ? Notification.requestPermission() : Promise.resolve(Notification.permission);
      return Promise.resolve(ask).then(function(p){
        if (p !== 'granted') throw new Error('Notifications are blocked for RNJoy Prep. To use reminders, allow notifications for this site in your browser or device settings, then try again.');
        var now = new Date(), s = write({on:true, time:time || settings().time, last:now.getHours() * 60 + now.getMinutes() >= minutes(time || settings().time) ? today() : settings().last});
        periodic(true);
        return s;
      });
    },
    turnOff:function(){ periodic(false); return write({on:false}); },
    setTime:function(t){ var now = new Date(); return write({time:t, last:settings().on && now.getHours() * 60 + now.getMinutes() >= minutes(t) ? today() : ''}); },
    check:check
  };
})();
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
