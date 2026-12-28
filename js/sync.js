/* RNJoy Prep: cloud progress sync. While a student is signed in (Free or Premium), their progress is also kept in their account,
 * so it comes back on any device they sign in on. Signed out, nothing here runs and the app works exactly as before.
 *
 * What is synced: the same three things as Me › Back up your progress (js/launch.js): study progress (KEY, which includes
 * flashcards, questions, Topic Tracks, Patients You Follow, semester, settings, streak and daily goal), listening settings (AUDIO_KEY)
 * and Your Patient Is Crashing stats (CRASH_KEY). The daily reminder stays on each device (notifications are per device).
 *
 * The browser's copy is always kept as the offline copy. When online, the app reads the account's copy and:
 *  - if no other device has saved since this one last synced, the account simply gets this device's progress;
 *  - if only the other device changed anything, this device simply takes the account's copy;
 *  - otherwise the two are merged, keeping the most progress and never deleting: every mastered card, answered question,
 *    badge, best score and finished step from either side is kept; numbers keep the higher one; settings keep the newer one.
 *    One exception: for a single question or card, the copy answered last wins, so a later miss isn't undone.
 * Saving checks the account's version number, so two devices saving at the same moment can't overwrite each other.
 * Database setup: supabase/migrations/20261114000001_user_progress.sql */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26000); }, 1000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

var SYNC_META_KEY = 'rnjoy.sync.v1';   /* {uid, version, at, changedAt, replace, print}: kept apart from progress, never synced */
var SYNC_WAIT_MS = 3000;    /* after a change, wait this long for more changes before saving to the account */
var SYNC_PEEK_MS = 30000;   /* while the app is on screen, check this often whether another device saved something */

var Sync = (function(){
  var host = null;   /* the App: {get: current progress, set: replace progress} */
  var state = {status:'off', at:null, msg:''};   /* off | syncing | ok | offline | error | notready */
  var listeners = [], busy = null, again = false, timer = null, lastSent = null;

  function readMeta(){ try { var m = JSON.parse(localStorage.getItem(SYNC_META_KEY) || 'null'); return m && typeof m === 'object' ? m : {}; } catch (err) { return {}; } }
  function writeMeta(m){ try { localStorage.setItem(SYNC_META_KEY, JSON.stringify(m)); } catch (err) {} }
  function readKey(k){ try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (err) { return null; } }
  function set(patch){ state = Object.assign({}, state, patch); listeners.slice().forEach(function(fn){ fn(state); }); }
  function online(){ return typeof navigator === 'undefined' || navigator.onLine !== false; }

  /* JSON with keys in a fixed order, so two copies with the same progress compare equal. */
  function stable(v){
    if (Array.isArray(v)) return '[' + v.map(stable).join(',') + ']';
    if (v && typeof v === 'object') return '{' + Object.keys(v).sort().filter(function(k){ return v[k] !== undefined; }).map(function(k){ return JSON.stringify(k) + ':' + stable(v[k]); }).join(',') + '}';
    return JSON.stringify(v === undefined ? null : v);
  }

  /* A short fingerprint of a copy, so the app can tell whether this device changed anything since the last sync. */
  function fingerprint(v){
    var str = stable(v), h = 5381;
    for (var i = 0; i < str.length; i++) h = (h * 33 ^ str.charCodeAt(i)) >>> 0;
    return str.length + ':' + h.toString(36);
  }

  /* ---------- merging two copies: keep the most progress, never delete ---------- */
  function isObj(v){ return !!v && typeof v === 'object' && !Array.isArray(v); }
  function itemKey(x){ return isObj(x) && (typeof x.id === 'string' ? 'id:' + x.id : typeof x.k === 'string' ? 'k:' + x.k : null) || 'j:' + stable(x); }
  function mergeList(a, b, aNewer){
    var out = [], at = {};
    a.concat(b).forEach(function(x){
      var k = itemKey(x);
      if (k in at) out[at[k]] = mergeValue(out[at[k]], x, aNewer);
      else { at[k] = out.length; out.push(x); }
    });
    return out;
  }
  /* Lists that are shown newest first but carry only a day (past quizzes, Readiness Checks): joined, then put in order by day; on the same day the
   * copy changed last goes first. Two quizzes with the same score on the same day are two quizzes, so each copy's repeats are kept. */
  function mergeDays(a, b, aNewer){
    var first = aNewer ? a : b, then = aNewer ? b : a, had = {}, out = first.slice();
    function day(x){ return isObj(x) && Date.parse(x.date || x.day || '') || 0; }
    first.forEach(function(x){ var k = stable(x); had[k] = (had[k] || 0) + 1; });
    then.forEach(function(x){ var k = stable(x); if (had[k]) had[k]--; else out.push(x); });
    return out.map(function(x, i){ return {x:x, i:i}; }).sort(function(p, q){ return day(q.x) - day(p.x) || p.i - q.i; }).map(function(p){ return p.x; });
  }
  /* a is this device, b is the account; aNewer says which changed more recently (it wins for words and settings) */
  function mergeValue(a, b, aNewer){
    if (a === undefined || a === null) return b === undefined ? a : b;
    if (b === undefined || b === null) return a;
    if (typeof a === 'number' && typeof b === 'number') return Math.max(a, b);
    if (typeof a === 'boolean' && typeof b === 'boolean') return a || b;
    if (Array.isArray(a) && Array.isArray(b)) return mergeList(a, b, aNewer);
    if (isObj(a) && isObj(b)) {
      var out = {};
      Object.keys(a).concat(Object.keys(b)).forEach(function(k){ if (!(k in out)) out[k] = mergeValue(a[k], b[k], aNewer); });
      return out;
    }
    return aNewer ? a : b;
  }
  /* Settings and choices: the newer copy wins as a whole (mixing two of them would make something nobody chose). */
  var NEWER_WINS = ['theme', 'newPerDay', 'coachOff', 'goal', 'semester', 'program', 'exitRun', 'srsNew', 'studyPlan', 'myTopics'];
  var LIST_CAP = {history:20, reports:200, readiness:100, prepSheets:200, mistakes:500, pxExams:100, thinkLog:600};
  function mergeProgress(a, b, aNewer){
    a = isObj(a) ? a : {}; b = isObj(b) ? b : {};
    /* Reset progress: a copy that hasn't had the other's resets gets them first, so erased progress doesn't come back */
    if (typeof catchUpResets === 'function') { var ra = a.resets, rb = b.resets; a = catchUpResets(a, rb); b = catchUpResets(b, ra); }
    var out = mergeValue(a, b, aNewer);
    if (Array.isArray(out.resets)) out.resets = out.resets.slice().sort(function(x, y){ return ((y && y.at) || 0) - ((x && x.at) || 0); }).slice(0, 30);
    /* Need a boost?: when one copy has started a new round of the 100 messages, its round wins */
    var ba = isObj(a.boost) ? a.boost : null, bb = isObj(b.boost) ? b.boost : null;
    if (ba && bb && ba.cycle !== bb.cycle) out.boost = ba.cycle > bb.cycle ? ba : bb;
    ['history', 'readiness'].forEach(function(k){ if (Array.isArray(a[k]) && Array.isArray(b[k])) out[k] = mergeDays(a[k], b[k], aNewer); });
    if (Array.isArray(out.mistakes)) out.mistakes = out.mistakes.map(function(x, i){ return {x:x, i:i}; }).sort(function(p, q){ var m = String(p.x && p.x.d || ''), n = String(q.x && q.x.d || ''); return m < n ? 1 : m > n ? -1 : p.i - q.i; }).map(function(p){ return p.x; });   /* newest first, so the 500 kept are the newest */
    NEWER_WINS.forEach(function(k){ var w = aNewer ? a : b, o = aNewer ? b : a; if (k in w) out[k] = w[k]; else if (k in o) out[k] = o[k]; });
    /* the streak goes with the latest study day; the same day keeps the longer streak */
    var sa = a.streakLast || '', sb = b.streakLast || '';
    if (sa !== sb) { var s = sa > sb ? a : b; out.streakLast = s.streakLast; out.streakN = s.streakN || 0; }
    else out.streakN = Math.max(a.streakN || 0, b.streakN || 0);
    /* today's goal count: the later day, or the higher count on the same day */
    var ga = isObj(a.goalDay) ? a.goalDay : null, gb = isObj(b.goalDay) ? b.goalDay : null;
    if (ga && gb) out.goalDay = ga.day === gb.day ? {day:ga.day, n:Math.max(ga.n || 0, gb.n || 0)} : (ga.day > gb.day ? ga : gb);
    /* Study: the topic opened last, on either device */
    var la = isObj(a.lastCards) ? a.lastCards : null, lb = isObj(b.lastCards) ? b.lastCards : null;
    if (la && lb) out.lastCards = (lb.at || 0) > (la.at || 0) ? lb : la;
    /* RNJoy Practice NCLEX: past attempts newest first; the exam in progress is never one already finished, and the copy with more answers wins */
    if (Array.isArray(out.pxExams)) out.pxExams = out.pxExams.slice().sort(function(x, y){ return ((y && y.start) || 0) - ((x && x.start) || 0); });
    if (Array.isArray(out.thinkLog)) out.thinkLog = typeof cleanThink === 'function' ? cleanThink(out.thinkLog) : out.thinkLog.slice().sort(function(x, y){ return ((y && y.at) || 0) - ((x && x.at) || 0); });   /* Think it through: newest first, old replays dropped before any first answer */
    if (typeof PX !== 'undefined') out.pxRun = PX.mergeRun(a.pxRun || null, b.pxRun || null, out.pxExams, aNewer);
    /* Question of the Day: the streak goes with the latest answer day, like the main streak (js/qotd.js) */
    /* My Study Plan: ticks from both devices are kept (js/study-plan.js) */
    if (typeof mergeStudyPlan === 'function') out.studyPlan = mergeStudyPlan(a.studyPlan, b.studyPlan, aNewer);
    if (typeof mergeQotd === 'function') out.qotd = mergeQotd(a.qotd, b.qotd);
    /* Learning / Reviewing / Mastered: for each question and card, the copy answered last wins, so a miss stays a miss (js/learning.js) */
    if (typeof mergeKnow === 'function') out = mergeKnow(out, a, b);
    Object.keys(LIST_CAP).forEach(function(k){ if (Array.isArray(out[k])) out[k] = out[k].slice(0, LIST_CAP[k]); });
    return out;
  }
  function mergeAll(local, cloud, localNewer){
    cloud = isObj(cloud) ? cloud : {};
    var progress = dataFrom(JSON.parse(JSON.stringify(mergeProgress(local.progress, cloud.progress, localNewer))));
    var settings = localNewer ? local.settings || cloud.settings || null : cloud.settings || local.settings || null;
    var crash = local.crash && cloud.crash ? crashFromBackup(mergeValue(local.crash, cloud.crash, localNewer)) : local.crash || crashFromBackup(cloud.crash) || null;
    return {progress:JSON.parse(JSON.stringify(progress)), settings:settings, crash:crash};
  }

  /* ---------- this device's copy ---------- */
  function snapshot(){
    var p = host ? host.get() : loadData();
    return {progress:JSON.parse(JSON.stringify(p)), settings:readKey(AUDIO_KEY), crash:readKey(CRASH_KEY)};
  }
  function applyLocal(snap){
    try { if (snap.settings) localStorage.setItem(AUDIO_KEY, JSON.stringify(snap.settings)); } catch (err) {}
    try { if (snap.crash) localStorage.setItem(CRASH_KEY, JSON.stringify(snap.crash)); } catch (err) {}
    if (host) host.set(snap.progress); else saveData(snap.progress);
  }

  /* ---------- talking to the account ---------- */
  function notReady(er){ var b = er && er.body || {}; return er && (er.status === 404 || b.code === '42P01' || b.code === 'PGRST205'); }
  function path(uid, extra){ return '/rest/v1/user_progress?user_id=eq.' + encodeURIComponent(uid) + (extra || ''); }

  function once(){
    var uid = Account.userId();
    var meta = readMeta();
    if (meta.uid !== uid) meta = {uid:uid, replace:false};   /* first sync for this account on this device: always merge */
    var local = snapshot();
    return Account.rest(path(uid, '&select=data,version,updated_at')).then(function(rows){
      var row = rows && rows[0];
      var send = null;
      if (!row) send = local;
      else {
        var cloud = isObj(row.data) ? row.data : {};
        var untouched = meta.version != null && row.version === meta.version;   /* no other device saved since our last sync */
        var unchangedHere = !meta.replace && meta.version != null && meta.print === fingerprint(local);   /* nothing changed on this device since then */
        var cloudCopy = {progress:dataFrom(cloud.progress), settings:cloud.settings || local.settings || null, crash:crashFromBackup(cloud.crash) || local.crash || null};
        if (meta.replace || untouched) send = local;   /* a backup was restored here on purpose, or only this device changed */
        else if (unchangedHere && cloud.progress && (isObj(cloud.progress.know) || !Object.keys(local.progress.know || {}).length)) {   /* a copy saved by an older app version has no question records: merge, so ours aren't lost */   /* only the other device changed: take the account's copy as it is */
          cloudCopy = JSON.parse(JSON.stringify(cloudCopy));
          if (stable(cloudCopy) !== stable(local)) applyLocal(cloudCopy);
          local = cloudCopy;
        }
        else {
          var localNewer = (meta.changedAt || 0) > (Date.parse(row.updated_at) || 0);
          var merged = mergeAll(local, cloud, localNewer);
          if (stable(merged) !== stable(local)) applyLocal(merged);
          local = send = merged;
        }
        if (send && stable(send) === stable({progress:cloud.progress, settings:cloud.settings || null, crash:cloud.crash || null})) send = null;
      }
      if (!send) return {version:row.version, local:local};
      var body = {data:{format:BACKUP_FORMAT, progress:send.progress, settings:send.settings, crash:send.crash}};
      var req = row
        ? Account.rest(path(uid, '&version=eq.' + row.version), {method:'PATCH', headers:{Prefer:'return=representation'}, body:body})
        : Account.rest('/rest/v1/user_progress', {method:'POST', headers:{Prefer:'return=representation'}, body:body});
      return req.then(function(saved){
        if (!saved || !saved[0]) return {conflict:true};   /* another device saved first: read again and merge */
        return {version:saved[0].version, local:local};
      }, function(er){ if (er.status === 409) return {conflict:true}; throw er; });
    }).then(function(r){
      if (r.conflict) return r;
      lastSent = fingerprint(r.local);
      writeMeta({uid:uid, version:r.version, at:new Date().toISOString(), changedAt:meta.changedAt || 0, replace:false, print:lastSent});
      return r;
    });
  }

  function syncNow(){
    if (!host || !Account.signedIn() || !Account.configured() || Account.blocked()) { set({status:'off'}); return Promise.resolve(false); }
    Account.checkIn(false);   /* devices: keeps this device's "last used" fresh (at most once a minute) and notices a sign-out from another device */
    if (!online()) { set({status:'offline'}); return Promise.resolve(false); }
    if (busy) { again = true; return busy; }
    clearTimeout(timer); timer = null;
    set({status:'syncing'});
    var tries = 0;
    function attempt(){
      return once().then(function(r){ if (r.conflict && ++tries < 4) return attempt(); if (r.conflict) throw new Error('busy'); return r; });
    }
    busy = attempt().then(function(){
      set({status:'ok', at:readMeta().at, msg:''});
      return true;
    }, function(er){
      if (notReady(er)) set({status:'notready', msg:''});
      else if (er && er.offline) set({status:'offline'});
      else set({status:'error', msg:er && er.message || ''});
      return false;
    }).then(function(ok){
      busy = null;
      if (again) { again = false; if (ok) return syncNow(); }   /* it failed: peek tries again within 30 seconds, not in a loop */
      return ok;
    });
    return busy;
  }

  /* Something changed on this device: note when, and save to the account a little later. */
  function changed(){
    clearTimeout(timer);
    timer = setTimeout(function(){
      timer = null;
      if (Account.signedIn() && lastSent && fingerprint(snapshot()) === lastSent) return;   /* the change was the sync itself */
      var m = readMeta(); m.changedAt = Date.now(); writeMeta(m);
      if (Account.signedIn()) syncNow();
    }, SYNC_WAIT_MS);
  }

  /* A quick look (the version number only) at whether another device saved since this one last synced; if so, sync now,
   * so the other device's progress appears on screen without a refresh. */
  function peek(){
    if (busy || timer || !host || !Account.signedIn() || Account.blocked() || !online() || document.visibilityState === 'hidden') return;
    var uid = Account.userId(), meta = readMeta();
    if (!uid || meta.uid !== uid || meta.version == null || /^(error|offline)$/.test(state.status)) { syncNow(); return; }   /* the last try didn't get through: something may still be waiting here */
    Account.rest(path(uid, '&select=version')).then(function(rows){
      var v = rows && rows[0] ? rows[0].version : null;
      if (v !== meta.version) syncNow();
    }).catch(function(){});
  }
  setInterval(peek, SYNC_PEEK_MS);
  window.addEventListener('focus', peek);

  /* When the app opens, comes back online, signs in (once this device is let in under the 2-device limit), or is brought back to the screen. */
  var lastUid = Account.blocked() ? null : Account.userId();
  Account.subscribe(function(st){
    var uid = !st.deviceGate && st.session && st.session.user && st.session.user.id || null;
    if (uid === lastUid) return;
    lastUid = uid;
    if (uid) syncNow(); else { clearTimeout(timer); lastSent = null; set({status:'off', at:null}); }
  });
  window.addEventListener('online', function(){ syncNow(); });
  window.addEventListener('offline', function(){ if (Account.signedIn()) set({status:'offline'}); });
  document.addEventListener('visibilitychange', function(){
    if (!Account.signedIn()) return;
    if (document.visibilityState === 'hidden') { if (timer) { var m = readMeta(); m.changedAt = Date.now(); writeMeta(m); syncNow(); } return; }   /* leaving: save what's waiting now */
    peek();   /* back again: pick up anything another device saved */
  });

  return {
    /* The App connects itself once it has loaded progress. */
    attach:function(h){
      host = h;
      var m = readMeta();
      if (Account.signedIn()) { set({status:online() ? 'ok' : 'offline', at:m.uid === Account.userId() ? m.at || null : null}); setTimeout(syncNow, 1200); }
    },
    changed:changed,
    syncNow:syncNow,
    mergeProgress:mergeProgress,   /* for checks: how two devices' progress is combined */
    /* A backup file was imported on purpose: the account gets exactly this progress at the next sync. */
    markReplace:function(){ var m = readMeta(); m.replace = true; m.changedAt = Date.now(); writeMeta(m); if (Account.signedIn()) setTimeout(syncNow, 800); },
    get:function(){ return state; },
    subscribe:function(fn){ listeners.push(fn); return function(){ listeners = listeners.filter(function(x){ return x !== fn; }); }; },
    _merge:mergeAll   /* for tests */
  };
})();

function useSync(){
  var s = useState(Sync.get()); var st = s[0], setSt = s[1];
  useEffect(function(){ return Sync.subscribe(setSt); }, []);
  return st;
}
function agoText(iso){
  var t = Date.parse(iso || ''); if (!t) return '';
  var s = Math.max(0, Math.round((Date.now() - t) / 1000));
  if (s < 60) return 'just now';
  if (s < 3600) return Math.round(s / 60) + ' min ago';
  if (s < 86400) return Math.round(s / 3600) + (Math.round(s / 3600) === 1 ? ' hour ago' : ' hours ago');
  return new Date(t).toLocaleDateString(undefined, {month:'short', day:'numeric'});
}

/* Me › Settings: "Synced ✓" with a Sync now button, or a sign-in invitation. */
function SyncSetting(props){
  var acct = useAccount(), st = useSync(), on = useOnline();
  var tk = useState(0); useEffect(function(){ var id = setInterval(function(){ tk[1](function(n){ return n + 1; }); }, 30000); return function(){ clearInterval(id); }; }, []);
  if (!Account.configured()) return null;
  if (!acct.session) return e('div', {className:'stack', style:{gap:'8px'}},
    e('b', null, 'Sync across devices'),
    e('span', {className:'small muted'}, 'Log in to keep your progress in your account and get it back on any phone or computer. Free and Premium.'),
    e('button', {className:'btn btn-ghost btn-block', onClick:props.openAccount}, 'Sign up or log in'));
  var line = !on || st.status === 'offline' ? 'Offline. Your progress is saved on this device and will sync when you’re back online.'
    : st.status === 'syncing' ? 'Syncing…'
    : st.status === 'notready' ? 'Cloud sync isn’t switched on yet. Your progress is safe on this device.'
    : st.status === 'error' ? 'Couldn’t sync just now. Your progress is safe on this device. Try again in a minute.'
    : st.at ? 'Synced ✓ · ' + agoText(st.at) : 'Your progress will sync in a moment.';
  var good = on && st.status === 'ok' && st.at;
  return e('div', {className:'stack', style:{gap:'8px'}},
    e('b', null, 'Sync across devices'),
    e('div', {className:'sync-row'},
      e('span', {className:'sync-status small' + (good ? ' good' : ''), role:'status', 'aria-live':'polite'}, line),
      e('button', {className:'btn btn-ghost sync-btn', disabled:!on || st.status === 'syncing', onClick:function(){ Sync.syncNow(); }}, st.status === 'syncing' ? 'Syncing…' : 'Sync now')),
    e('span', {className:'small muted'}, 'Your progress is kept in your account (' + (acct.session.user.email || 'signed in') + ') and on this device.'));
}
