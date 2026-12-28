/* RNJoy Prep: launch features: Report a problem, progress backup (export and import), first-open notice, About page,
 * and installing the app (service worker registration and the Add to Home Screen tip). */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26000); }, 1000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

/* ================= SETTINGS YOU CAN CHANGE ================= */
var REPORT_EMAIL = 'hello@rnjoyprep.com';   /* where "Report a problem" emails go: change this one line */
var APP_VERSION = '1.0';
var APP_KEY = 'rnjoy.app.v1';   /* first-open notice and install tip, kept apart from study progress */

function appPrefs(){ try { var s = JSON.parse(localStorage.getItem(APP_KEY) || '{}'); return s && typeof s === 'object' ? s : {}; } catch (err) { return {}; } }
function setAppPref(k, v){ var p = appPrefs(); p[k] = v; try { localStorage.setItem(APP_KEY, JSON.stringify(p)); } catch (err) {} }

/* ================= REPORT A PROBLEM ================= */
var REPORT_REASONS = [['wrong', 'Wrong answer'], ['typo', 'Typo'], ['confusing', 'Confusing'], ['other', 'Other']];
var REPORT_KIND = {card:'Flashcard', question:'Quiz question', case:'Case', dive:'Deep dive', ngn:'Next Gen case'};
var ReportCtx = React.createContext(null);
function reportMailto(r){
  var reason = (REPORT_REASONS.filter(function(x){ return x[0] === r.reason; })[0] || ['', 'Other'])[1];
  var body = ['Item: ' + (REPORT_KIND[r.kind] || r.kind) + ' ' + r.itemId, r.title ? 'Title: ' + r.title : null, 'Problem: ' + reason,
    'Note: ' + (r.note || '(none)'), '', 'Reported ' + new Date(r.at).toLocaleString() + ' · RNJoy Prep ' + APP_VERSION].filter(function(x){ return x !== null; }).join('\n');
  return 'mailto:' + REPORT_EMAIL + '?subject=' + encodeURIComponent('RNJoy Prep report: ' + (REPORT_KIND[r.kind] || r.kind) + ' ' + r.itemId) + '&body=' + encodeURIComponent(body);
}
function openMail(r){ try { window.location.href = reportMailto(r); } catch (err) {} }

/* The small link shown on cards, questions, cases and deep dives. */
function ReportLink(props){
  var ctx = React.useContext(ReportCtx);
  var os = useState(false); var open = os[0], setOpen = os[1];
  if (!ctx || !props.id) return null;
  return e(React.Fragment, null,
    e('button', {className:'report-link', onClick:function(ev){ ev.stopPropagation(); setOpen(true); }}, '⚑ Report a problem'),
    open ? e(ReportForm, {kind:props.kind, id:props.id, title:props.title, onClose:function(){ setOpen(false); }, add:ctx.add}) : null);
}
function ReportForm(props){
  var rs = useState(''); var reason = rs[0], setReason = rs[1];
  var ns = useState(''); var note = ns[0], setNote = ns[1];
  var ds = useState(null); var sent = ds[0], setSent = ds[1];
  useEffect(function(){
    var first = document.querySelector('.report-card .chip'); if (first) first.focus();
    function onKey(ev){ if (ev.key === 'Escape') props.onClose(); }
    document.addEventListener('keydown', onKey);
    return function(){ document.removeEventListener('keydown', onKey); };
  }, []);
  function send(){
    var r = {id:'r' + Date.now(), at:Date.now(), kind:props.kind, itemId:String(props.id), title:String(props.title || '').slice(0, 140), reason:reason, note:note.trim().slice(0, 500)};
    props.add(r); setSent(r); openMail(r);
  }
  return e('div', {className:'celebrate-backdrop', role:'dialog', 'aria-modal':'true', 'aria-labelledby':'report-title', onClick:function(ev){ if (ev.target === ev.currentTarget) props.onClose(); }},
    e('div', {className:'celebrate-card leave-card report-card'},
      e('h2', {id:'report-title'}, 'Report a problem'),
      e('p', {className:'small muted'}, (REPORT_KIND[props.kind] || 'Item') + ' ' + props.id),
      sent
        ? e(React.Fragment, null,
            e('p', null, 'Thanks! Your email app should open with the report filled in. Just press Send.'),
            e('p', {className:'small muted'}, 'It’s also saved in Me › My reports, so you can send it later if your email app didn’t open.'),
            e('button', {className:'btn btn-primary btn-block', onClick:props.onClose}, 'Done'))
        : e(React.Fragment, null,
            e('span', {className:'eyebrow', id:'report-why'}, 'What’s wrong?'),
            e('div', {className:'chips', role:'group', 'aria-labelledby':'report-why'}, REPORT_REASONS.map(function(x){
              return e('button', {key:x[0], className:'chip', 'aria-pressed':reason === x[0], onClick:function(){ setReason(x[0]); }}, x[1]);
            })),
            e('label', {className:'stack', style:{gap:'4px'}},
              e('span', {className:'eyebrow'}, 'Note (optional)'),
              e('textarea', {className:'prog-input report-note', rows:3, maxLength:500, value:note, placeholder:'What should it say? (Please don’t include any real patient details.)', onChange:function(ev){ setNote(ev.target.value); }})),
            e('div', {className:'btn-pair'},
              e('button', {className:'btn btn-ghost', onClick:props.onClose}, 'Cancel'),
              e('button', {className:'btn btn-primary', disabled:!reason, onClick:send}, 'Send by email')))));
}

/* Me › My reports */
function ReportsScreen(props){
  var list = props.data.reports || [];
  return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ props.go('me'); }, label:'Me'}),
    e(Heading, {eyebrow:'Me · My reports', title:'My reports', sub:'Problems you reported with a flashcard, question, case or deep dive. They’re kept in this browser; tap Send again if your email app didn’t open.'}),
    list.length ? e('div', {className:'list'}, list.map(function(r){
      var reason = (REPORT_REASONS.filter(function(x){ return x[0] === r.reason; })[0] || ['', 'Other'])[1];
      return e('div', {key:r.id, className:'li'}, e('span', {className:'grow'},
        e('span', {className:'row between'}, e('b', null, (REPORT_KIND[r.kind] || r.kind) + ' ' + r.itemId), e('span', {className:'pill'}, reason)),
        r.title ? e('span', {className:'small'}, r.title) : null,
        r.note ? e('span', {className:'small muted'}, '“' + r.note + '”') : null,
        e('span', {className:'small muted num'}, new Date(r.at).toLocaleDateString()),
        e('span', {className:'row'},
          e('button', {className:'chip', onClick:function(){ openMail(r); }}, '✉ Send again'),
          e('button', {className:'chip', onClick:function(){ props.remove(r.id); }}, 'Delete'))));
    })) : e('p', {className:'muted'}, 'No reports yet. Spot a mistake? Tap “⚑ Report a problem” on any flashcard, question, case or deep dive.'),
    e('p', {className:'note'}, 'Reports go to ' + REPORT_EMAIL + '.'));
}

/* ================= PROGRESS BACKUP ================= */
var BACKUP_FORMAT = 1;
var MAX_BACKUP_BYTES = 20 * 1024 * 1024;
function backupFileName(){ var d = new Date(); return 'rnjoy-prep-progress-' + d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2) + '.json'; }
function exportProgress(data){
  var settings = null; try { settings = JSON.parse(localStorage.getItem(AUDIO_KEY) || 'null'); } catch (err) {}
  var crash = null; try { crash = JSON.parse(localStorage.getItem(CRASH_KEY) || 'null'); } catch (err) {}   /* Your Patient Is Crashing: saves, streak, badges */
  var file = {app:'RNJoy Prep', format:BACKUP_FORMAT, exportedAt:new Date().toISOString(), progress:data, settings:settings, crash:crash};
  var blob = new Blob([JSON.stringify(file)], {type:'application/json'});
  var url = URL.createObjectURL(blob), a = document.createElement('a');
  a.href = url; a.download = backupFileName(); document.body.appendChild(a); a.click();
  setTimeout(function(){ document.body.removeChild(a); URL.revokeObjectURL(url); }, 500);
}
/* Reads a backup file's text. Returns {ok, data, settings, exportedAt} or {ok:false, why}. Never touches saved progress. */
function readBackup(text){
  var f;
  try { f = JSON.parse(text); } catch (err) { return {ok:false, why:'This file isn’t an RNJoy Prep backup (it couldn’t be read).'}; }
  if (!f || typeof f !== 'object' || Array.isArray(f) || f.app !== 'RNJoy Prep') return {ok:false, why:'This file isn’t an RNJoy Prep backup.'};
  if (typeof f.format !== 'number' || f.format > BACKUP_FORMAT) return {ok:false, why:'This backup was made by a newer version of RNJoy Prep. Update the app, then try again.'};
  if (!f.progress || typeof f.progress !== 'object' || Array.isArray(f.progress)) return {ok:false, why:'This backup has no progress in it.'};
  var core = ['mastered', 'topicStats', 'history'], p = f.progress;   /* every real export has these, in the right shape */
  if (!core.every(function(k){ return k in p; }) || typeof p.mastered !== 'object' || Array.isArray(p.mastered) || typeof p.topicStats !== 'object' || Array.isArray(p.topicStats) || !Array.isArray(p.history)) return {ok:false, why:'This backup is damaged or incomplete.'};
  var d = dataFrom(f.progress);   /* the same checks used when the app starts: anything unexpected is dropped */
  return {ok:true, data:d, settings:f.settings && typeof f.settings === 'object' && !Array.isArray(f.settings) ? f.settings : null, crash:crashFromBackup(f.crash), exportedAt:f.exportedAt};
}
/* Crashing stats from a backup: only the known fields, each in the right shape (older backups have none). */
function crashFromBackup(c){
  if (!c || typeof c !== 'object' || Array.isArray(c)) return null;
  var d = crashEmpty(), any = false;
  Object.keys(d).forEach(function(k){
    var v = c[k], want = d[k];
    if (typeof want === 'number' ? typeof v === 'number' && isFinite(v) && v >= 0 : typeof want === 'string' ? typeof v === 'string' : v && typeof v === 'object' && !Array.isArray(v)) { d[k] = v; any = true; }
  });
  return any ? d : null;
}
function crashSummary(c){ return c ? c.saved + ' crashing patients saved' : ''; }
function backupSummary(d){
  var a = 0; Object.keys(d.topicStats || {}).forEach(function(k){ a += d.topicStats[k].a || 0; });
  return Object.keys(d.mastered || {}).length + ' cards known, ' + a + ' questions answered, ' + Object.keys(d.badges || {}).length + ' badges' + (d.semester && d.semester.sem && typeof semLabel === 'function' ? ', ' + semLabel(d.semester) : '');
}
function BackupScreen(props){
  var ps = useState(null); var pending = ps[0], setPending = ps[1];
  var ms = useState(null); var msg = ms[0], setMsg = ms[1];
  var fileRef = useRef(null);
  function pick(ev){
    var file = ev.target.files && ev.target.files[0];
    ev.target.value = '';
    setMsg(null); setPending(null);
    if (!file) return;
    if (file.size > MAX_BACKUP_BYTES) { setMsg({bad:true, text:'That file is too large to be an RNJoy Prep backup.'}); return; }
    var rd = new FileReader();
    rd.onload = function(){ var r = readBackup(String(rd.result || '')); if (r.ok) setPending(r); else setMsg({bad:true, text:r.why + ' Your progress hasn’t changed.'}); };
    rd.onerror = function(){ setMsg({bad:true, text:'The file couldn’t be opened. Your progress hasn’t changed.'}); };
    rd.readAsText(file);
  }
  function restore(){
    props.replaceData(pending.data);
    if (pending.settings) { try { localStorage.setItem(AUDIO_KEY, JSON.stringify(pending.settings)); } catch (err) {} }
    if (pending.crash) { try { localStorage.setItem(CRASH_KEY, JSON.stringify(pending.crash)); } catch (err) {} }
    setMsg({bad:false, text:'Done. Your progress was restored from the backup.'}); setPending(null);
  }
  return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ props.go('me'); }, label:'Me'}),
    e(Heading, {eyebrow:'Me · Backup', title:'Back up your progress', sub:Account.signedIn() ? 'Your progress syncs to your account automatically. You can also export a backup file to keep it safe, and import it on any device.' : 'Your progress is saved only in this browser. Export a backup file to keep it safe or move it to another device, then import it there. Or log in to sync it automatically.'}),
    e('div', {className:'panel'},
      e('h3', null, 'Export my progress'),
      e('p', {className:'small muted'}, 'Downloads a small file with the cards you know, quiz scores, streak, badges, plans, favorites, notes, settings and Your Patient Is Crashing stats: ' + backupSummary(props.data) + (crashSummary(crashLoad()) ? ', ' + crashSummary(crashLoad()) : '') + '.'),
      e('button', {className:'btn btn-primary btn-block', onClick:function(){ exportProgress(props.data); setMsg({bad:false, text:'Your backup file has been downloaded. Keep it somewhere safe, such as your files or email.'}); }}, '⬇ Export my progress')),
    e('div', {className:'panel'},
      e('h3', null, 'Import progress'),
      e('p', {className:'small muted'}, 'Restores from a backup file. This replaces the progress in this browser, so you’ll be asked to confirm first.'),
      e('input', {ref:fileRef, type:'file', accept:'.json,application/json', className:'sr-only', id:'import-file', onChange:pick}),
      e('button', {className:'btn btn-ghost btn-block', onClick:function(){ if (fileRef.current) fileRef.current.click(); }}, '⬆ Choose a backup file')),
    pending ? e('div', {className:'panel import-confirm', role:'alertdialog', 'aria-labelledby':'import-q'},
      e('b', {id:'import-q'}, 'Replace your progress with this backup?'),
      e('p', {className:'small'}, 'Backup' + (pending.exportedAt ? ' from ' + new Date(pending.exportedAt).toLocaleString() : '') + ': ' + backupSummary(pending.data) + (pending.crash ? ', ' + crashSummary(pending.crash) : '') + '.'),
      e('p', {className:'small muted'}, 'Now in this browser: ' + backupSummary(props.data) + '. Tip: export first if you might want it back.' + (Account.signedIn() ? ' The copy in your account is replaced too.' : '')),
      e('div', {className:'btn-pair'},
        e('button', {className:'btn btn-ghost', onClick:function(){ setPending(null); }}, 'Cancel'),
        e('button', {className:'btn btn-review', onClick:restore}, 'Replace my progress'))) : null,
    msg ? e('div', {className:'verdict ' + (msg.bad ? 'bad' : 'good'), role:'status'}, msg.text) : null);
}

/* ================= NOTICE AND ABOUT ================= */
var NOTICE_POINTS = ['Every item is fact-checked against current US nursing references. RNJoy Prep is a study tool, not medical advice, so it never replaces your instructors, your clinical judgment or a provider’s order.',
  'Nursing guidelines change, and schools and facilities do some things differently. If something looks off, tap ⚑ Report a problem on that flashcard, question, case or deep dive, or email ' + REPORT_EMAIL + ', and we’ll review it. Always follow your school’s teaching and your facility’s policies.',
  'Practice scores show your progress but can’t predict your official NCLEX result. RNJoy Prep is not affiliated with or endorsed by NCSBN (the NCLEX), ATI or Elsevier (HESI). All clients in the app are fictional.'];
var PRIVACY_POINTS = ['Your study progress is saved on this device, in this browser. If you’re logged in, a copy is also kept with your account so it syncs to your other devices; only you can read it.',
  'An account is optional. If you make one, we keep your email address, your plan and your email opt-in choice. You can delete it in Me › Account.',
  'Payments are handled by Stripe; we never see your card number. There are no ads, and we never sell your information.',
  'We keep anonymous daily counts, such as how many times the app was opened or a quiz was finished. They have no names and aren’t linked to you, your account or your device.',
  'If you report a problem, it’s sent from your own email app, and only when you press Send.',
  'Clearing your browser data deletes the progress on this device. Log in to keep a copy in your account, or export a backup now and then (Me › Back up your progress).'];
function FirstNotice(props){
  useEffect(function(){ var b = document.getElementById('notice-ok'); if (b) b.focus(); }, []);
  return e('div', {className:'celebrate-backdrop', role:'dialog', 'aria-modal':'true', 'aria-labelledby':'notice-title'},
    e('div', {className:'celebrate-card leave-card notice-card'},
      e('h2', {id:'notice-title'}, 'Welcome to RNJoy Prep'),
      Account.signedIn() ? null : e('p', {className:'notice-free'}, 'No account needed to start studying.'),
      e('ul', {className:'small notice-list'}, NOTICE_POINTS.map(function(p, i){ return e('li', {key:'n' + i}, p); })),
      e('p', {className:'small muted'}, 'Your progress is saved on this device (and in your account if you log in). No ads, and we never sell your information. We keep anonymous daily counts, with no names. More in Me › About.'),
      e('button', {id:'notice-ok', className:'btn btn-primary btn-block', onClick:props.onOk}, 'I understand')));
}
function AboutScreen(props){
  return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ props.go('me'); }, label:'Me'}),
    e(Heading, {eyebrow:'Me · About', title:'About RNJoy Prep', sub:'Version ' + APP_VERSION + '. A nursing study app: flashcards, NCLEX-style questions, cases, deep dives and audio lessons.'}),
    e('div', {className:'panel'}, e('h3', null, 'Important'), e('ul', {className:'small notice-list'}, NOTICE_POINTS.map(function(p, i){ return e('li', {key:'n' + i}, p); })),
      e('p', {className:'small muted'}, 'Sample pharmacology, med-surg, pediatrics, maternity, mental health, fundamentals and safety, management and delegation, and infection control sets reviewed by Dian O., BSN, RN')),
    e('div', {className:'panel'}, e('h3', null, 'Privacy'), e('ul', {className:'small notice-list'}, PRIVACY_POINTS.map(function(p, i){ return e('li', {key:'p' + i}, p); }))),
    e('div', {className:'panel'}, e('h3', null, 'Install the app'), e(InstallSteps)),
    e('div', {className:'panel'}, e('h3', null, 'How our questions are made'),
      e('p', {className:'small'}, 'How RNJoy Prep questions are written, fact-checked and checked before each release: ', e('a', {href:'how-questions-are-made.html'}, 'read how RNJoy Prep questions are made'), '.')),
    e('div', {className:'panel'}, e('h3', null, 'Found a mistake?'),
      e('p', {className:'small'}, 'Tap “⚑ Report a problem” on any flashcard, question, case or deep dive, or email ', e('a', {href:'mailto:' + REPORT_EMAIL}, REPORT_EMAIL), '.')),
    e('p', {className:'small'}, e('a', {href:'privacy.html'}, 'Privacy'), ' · ', e('a', {href:'terms.html'}, 'Terms'), ' · ', e('a', {href:'refund.html'}, 'Refund policy')));
}

/* ================= INSTALL AS AN APP ================= */
var installEvent = null, installListeners = [];
if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', function(ev){ ev.preventDefault(); installEvent = ev; installListeners.forEach(function(f){ f(); }); });
  window.addEventListener('appinstalled', function(){ installEvent = null; setAppPref('installed', true); installListeners.forEach(function(f){ f(); }); });
  /* offline support needs a web address (not a file opened from disk) */
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    var saveOffline = function(){
      navigator.serviceWorker.register('sw.js', {updateViaCache:'none'}).then(function(reg){
        /* look for a new version when the app is opened again from the background (an installed app may stay open for days) */
        var lastCheck = Date.now();
        document.addEventListener('visibilitychange', function(){
          if (document.visibilityState === 'visible' && Date.now() - lastCheck > 60000) { lastCheck = Date.now(); reg.update().catch(function(){}); }
        });
      }).catch(function(err){ try { console.warn('RNJoy Prep: offline mode is not available:', err && err.message); } catch (e2) {} });
    };
    /* With Premium already on the device the app starts late (js/premium-boot.js), after the page's load event: then don't wait for it. */
    /* The wording of the content comes first (RNJOY_TEXT, js/premium-boot.js), so saving doesn't slow it down; if it takes over 30 seconds, save anyway. */
    var saveSoon = function(){
      var once = false, go = function(){ if (once) return; once = true; saveOffline(); };
      if (textReady()) go(); else { RNJOY_TEXT.wait(go); setTimeout(go, 30000); }
    };
    if (document.readyState === 'complete') saveSoon(); else window.addEventListener('load', saveSoon);
    /* A new version has taken over: refresh onto it. Right after opening the app, or while it's in the background, that happens
       straight away. If someone is in the middle of using it, a small bar offers "Refresh", and the app refreshes by itself the
       next time they come back to it. */
    var LOADED_AT = Date.now(), updatePending = false;
    function refreshNow(){ try { location.reload(); } catch (err) {} }
    function showUpdateBar(){
      if (document.getElementById('update-bar')) return;
      var bar = document.createElement('div');
      bar.id = 'update-bar'; bar.className = 'update-bar'; bar.setAttribute('role', 'status');
      bar.innerHTML = '<span>RNJoy Prep has been updated.</span> <button type="button" class="btn btn-primary">Refresh</button>';
      bar.querySelector('button').addEventListener('click', refreshNow);
      document.body.appendChild(bar);
    }
    navigator.serviceWorker.addEventListener('message', function(ev){
      if (!ev.data || ev.data.type !== 'rnjoy-updated') return;
      try { if (ev.source && ev.source.postMessage) ev.source.postMessage({type:'rnjoy-ack', keeps:typeof LinkKeep !== 'undefined'}); } catch (err) {}
      if (document.visibilityState === 'hidden' || Date.now() - LOADED_AT < 20000) { refreshNow(); return; }
      updatePending = true; showUpdateBar();
    });
    document.addEventListener('visibilitychange', function(){ if (updatePending && document.visibilityState === 'visible') refreshNow(); });
  }
}
function isStandalone(){ try { return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true; } catch (err) { return false; } }
function isIos(){ var ua = navigator.userAgent || ''; return /iPad|iPhone|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1); }
function useInstall(){
  var s = useState(0); var setN = s[1];
  useEffect(function(){ var f = function(){ setN(function(x){ return x + 1; }); }; installListeners.push(f); return function(){ installListeners = installListeners.filter(function(g){ return g !== f; }); }; }, []);
  return installEvent;
}
var INSTALL_SNOOZE_DAYS = 30;   /* after the Home card’s ✕, hide it for this many days */
function isMacSafari(){ var ua = navigator.userAgent || ''; return /Macintosh/.test(ua) && /Safari\//.test(ua) && !/Chrome|Chromium|Edg|Firefox|OPR/.test(ua) && !(navigator.maxTouchPoints > 1); }
function isFirefoxDesktop(){ var ua = navigator.userAgent || ''; return /Firefox\//.test(ua) && !/Android|Mobile/.test(ua); }
function canInstallHere(){ return /^https?:$/.test(location.protocol); }
function isInstalled(){ return isStandalone() || !!appPrefs().installed; }
/* Small line icons for the install steps (24px, 2px line, current text color). */
var INSTALL_ICONS = {
  share:['M12 3v12', 'M8 7l4-4 4 4', 'M6 11H5v10h14V11h-1'],
  add:['M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z', 'M12 8v8', 'M8 12h8'],
  done:['M5 12l5 5L20 7'],
  menu:['M12 5h.01', 'M12 12h.01', 'M12 19h.01'],
  download:['M12 4v11', 'M7 10l5 5 5-5', 'M5 20h14'],
  phone:['M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z', 'M12 18h.01']
};
function InstallIcon(props){
  return e('svg', {viewBox:'0 0 24 24', width:24, height:24, fill:'none', stroke:'currentColor', strokeWidth:props.name === 'menu' ? 3 : 2, strokeLinecap:'round', strokeLinejoin:'round', 'aria-hidden':'true', focusable:'false'},
    INSTALL_ICONS[props.name].map(function(d, i){ return e('path', {key:i, d:d}); }));
}
/* The steps for this device: iPhone/iPad, Mac Safari, or other browsers (Chrome, Edge, Android). */
function installStepsFor(ev){
  if (isIos()) return [['share', 'Tap the Share button', 'The square with an arrow pointing up, at the bottom of Safari (or next to the address bar).'],
    ['add', 'Tap “Add to Home Screen”', 'Scroll down the list to find it.'], ['done', 'Tap “Add”', 'RNJoy Prep appears on your Home Screen.']];
  if (isMacSafari()) return [['share', 'Click the Share button', 'In the Safari toolbar, or open the File menu.'], ['add', 'Choose “Add to Dock”', 'You can rename it if you like.'], ['done', 'Click “Add”', 'RNJoy Prep opens from your Dock like an app.']];
  if (isFirefoxDesktop()) return null;
  return [['menu', 'Open the browser menu', 'The ⋮ or ⋯ button at the top corner of Chrome or Edge.'], ['download', 'Choose “Install app” or “Add to Home screen”', 'It may say “Install RNJoy Prep”.'], ['done', 'Tap “Install”', 'RNJoy Prep opens like an app from your home screen or app list.']];
}
function InstallGuide(props){
  var steps = installStepsFor(props.ev);
  if (isStandalone()) return e('p', {className:'small'}, '✓ RNJoy Prep is installed on this device.');
  if (!canInstallHere()) return e('p', {className:'small muted'}, 'To install RNJoy Prep, open it from its web address (or with “Open RNJoy Prep.command”) rather than as a file. Then this section shows the steps.');
  return e('div', {className:'stack install-guide', style:{gap:'var(--s3)'}},
    props.ev ? e('button', {className:'btn btn-primary btn-block', onClick:function(){ promptInstall(props.ev, props.onDone); }}, e(InstallIcon, {name:'download'}), ' Install RNJoy Prep') : null,
    steps
      ? e('ol', {className:'install-steps', 'aria-label':props.ev ? 'Or install it yourself' : 'How to install'}, steps.map(function(s, i){
          return e('li', {key:i}, e('span', {className:'install-step-ic'}, e(InstallIcon, {name:s[0]})),
            e('span', {className:'stack', style:{gap:'2px'}}, e('b', null, (i + 1) + '. ' + s[1]), e('span', {className:'small muted'}, s[2])));
        }))
      : e('p', {className:'small'}, 'This browser can’t add apps to your device. Open RNJoy Prep in Chrome, Edge or Safari to install it.'),
    e('p', {className:'small muted'}, 'Once installed, it opens like an app and works offline after your first visit.'));
}
function promptInstall(ev, after){
  ev.prompt();
  ev.userChoice.then(function(c){ if (c && c.outcome === 'accepted') setAppPref('installed', true); installEvent = null; installListeners.forEach(function(f){ f(); }); if (after) after(c); }).catch(function(){});
}
/* Pop-up with the steps for this device. */
function InstallSheet(props){
  var ev = useInstall();
  useEffect(function(){
    var first = document.querySelector('.install-sheet .btn'); if (first) first.focus();
    function onKey(k){ if (k.key === 'Escape') props.onClose(); }
    document.addEventListener('keydown', onKey);
    return function(){ document.removeEventListener('keydown', onKey); };
  }, []);
  return e('div', {className:'celebrate-backdrop', role:'dialog', 'aria-modal':'true', 'aria-labelledby':'install-title', onClick:function(x){ if (x.target === x.currentTarget) props.onClose(); }},
    e('div', {className:'celebrate-card leave-card notice-card install-sheet'},
      e('h2', {id:'install-title'}, 'Add RNJoy Prep to your home screen'),
      e(InstallGuide, {ev:ev, onDone:function(c){ if (c && c.outcome === 'accepted') props.onClose(); }}),
      e('button', {className:'btn btn-ghost btn-block', onClick:props.onClose}, 'Close')));
}
/* One tap: the browser’s own install prompt when it offers one, otherwise the steps for this device. */
function useInstallAction(){
  var ev = useInstall();
  var ss = useState(false); var open = ss[0], setOpen = ss[1];
  return {ev:ev, open:open, close:function(){ setOpen(false); },
    start:function(){ if (ev) promptInstall(ev); else setOpen(true); }};
}
/* Kept for the About page. */
function InstallSteps(){ var ev = useInstall(); return e(InstallGuide, {ev:ev}); }
/* Home card: shown until the app is installed; ✕ hides it for 30 days. */
function installSnoozed(){
  var p = appPrefs();
  if (p.a2hsDismissed && !p.a2hsDismissedAt) { setAppPref('a2hsDismissedAt', Date.now()); setAppPref('a2hsDismissed', false); p = appPrefs(); }
  return !!p.a2hsDismissedAt && Date.now() - p.a2hsDismissedAt < INSTALL_SNOOZE_DAYS * 864e5;
}
function InstallTip(){
  var ds = useState(installSnoozed()); var hidden = ds[0], setHidden = ds[1];
  var act = useInstallAction();
  if (hidden || isInstalled() || !canInstallHere()) return null;
  function dismiss(){ setAppPref('a2hsDismissedAt', Date.now()); setHidden(true); }
  return e('div', {className:'install-card'},
    e('button', {className:'install-main', onClick:act.start},
      e('span', {className:'arcade-icon', 'aria-hidden':'true'}, e(InstallIcon, {name:'phone'})),
      e('span', {className:'grow-text'}, e('b', null, 'Add RNJoy Prep to your home screen'), e('span', {className:'small muted'}, 'Opens like an app, works offline.'))),
    e('button', {className:'install-x', 'aria-label':'Hide for 30 days', title:'Hide for 30 days', onClick:dismiss}, '✕'),
    act.open ? e(InstallSheet, {onClose:act.close}) : null);
}
/* Me: an “Install the app” row near the top. */
function InstallRow(props){
  var act = useInstallAction();
  var installed = isStandalone();
  return e(React.Fragment, null,
    e(HubCard, {icon:e(InstallIcon, {name:installed ? 'done' : 'phone'}), title:'Install the app',
      sub:installed ? 'RNJoy Prep is installed on this device.' : !canInstallHere() ? 'Open RNJoy Prep from its web address to install it' : 'Opens like an app, works offline',
      onClick:installed ? props.openAbout : act.start}),
    act.open ? e(InstallSheet, {onClose:act.close}) : null);
}
