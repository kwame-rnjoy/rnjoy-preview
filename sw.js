/* RNJoy Prep service worker: makes the app work offline after the first visit.
 * On install it reads app.html (the app) and saves every script, style and icon it uses (plus React in react/ and the fonts in fonts/). The public landing page
 * (index.html) is NOT saved up front, so a first-time visitor never downloads the whole app: it is saved only after it has been visited.
 * Each version of the app has its own folder, b/<build id>/ (scripts/build-premium.js), so files from two versions can't mix. Those files
 * never change, so the saved copy is used first. A new version is saved completely before it replaces the old one; if a file doesn't
 * arrive, the old version stays and the browser tries again later. Opening the app uses the saved app.html straight away, so a return
 * visit opens at once on any connection; the browser looks for a new sw.js by itself after every opening, and a new version refreshes the
 * page as described below. A refresh asks the server for app.html first (the way out if a saved file is ever missing), and uses the saved one offline.
 * The other pages' scripts and styles: the server first, the saved copy offline or if the server takes longer than NET_WAIT_MS. Images,
 * icons and the fonts (fonts.css too: the app waits for it to open) come from the saved copy (they rarely change) and are refreshed in the background. React's files never change (the
 * version is in their names), so the saved copy is used first, like b/.
 * When a new version takes over, every open RNJoy Prep page is told to refresh (see "updated" in js/launch.js). Pages from before this
 * system existed can't hear that, so they are reloaded directly.
 * After changing app files, bump CACHE so every device picks up a clean copy. */
var CACHE = 'rnjoy-prep-v3662701021124';
var NET_WAIT_MS = 4000;
var CORE = ['manifest.webmanifest', 'logo.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon-180.png', 'images/icons-3d.webp', 'images/icons-3d-dark.webp',
  'images/think/windpipe.webp', 'images/think/lungs.webp', 'images/think/heart.webp', 'images/think/shield.webp', 'images/think/pyramid.svg',
  'images/body-map/body-800.webp', 'images/body-map/body-1600.webp'];
var PAGES = ['app.html', 'cheat.html'];   /* saved together with every file they load (cheat.html: the light-only print page, Download PDF) */

function save(cache, u, opts){ return fetch(new Request(u, opts)).then(function(res){ if (res.ok) return cache.put(u, res); }).catch(function(){}); }
/* a file the app can't open without: if it doesn't arrive, this version isn't installed yet */
function must(cache, u, opts){
  /* files that never change (b/<build id>/, react/): one saved before the student left or a file was lost is kept, so a slow phone carries on instead of starting over */
  return (/^(b\/[0-9a-f]{8}|react)\//.test(u) ? cache.match(u) : Promise.resolve()).then(function(hit){
    return hit || fetch(new Request(u, opts)).then(function(res){ if (!res.ok) throw new Error(u); return cache.put(u, res); });
  });
}

/* Think it through's content is loaded only when a student opens it (js/think.js), and kept on the device from then on. A student who has it
 * saved gets the new version's copy too. If that one file doesn't arrive, the update still goes ahead. */
function keepLater(cache, base){
  return caches.keys().then(function(ks){ return Promise.all(ks.filter(function(k){ return /^rnjoy-prep-v/.test(k); }).map(function(k){ return caches.open(k).then(function(c){ return c.keys(); }); })); }).then(function(all){
    if (all.some(function(l){ return l.some(function(r){ return /\/data\/think\.js$/.test(new URL(r.url).pathname); }); })) return save(cache, base + 'data/think.js', {});
  }).catch(function(){});
}

self.addEventListener('install', function(ev){
  ev.waitUntil(caches.open(CACHE).then(function(cache){
    return Promise.all(PAGES.map(function(p){ return fetch(p, {cache:'no-cache'}).then(function(r){ if (!r.ok) throw new Error(p); return r.text(); }); })).then(function(html){
      var urls = [], m, re = /<(?:script|link)[^>]+(?:src|href)="([^"]+)"/g;
      var base = (/RNJOY_BASE = "([^"]+)"/.exec(html[0]) || ['', ''])[1];
      html.forEach(function(h){ while ((m = re.exec(h))) if (urls.indexOf(m[1]) === -1) urls.push(m[1]); });
      CORE.forEach(function(u){ if (urls.indexOf(u) === -1) urls.push(u); });
      return Promise.all(urls.map(function(u){
        if (/^(b|js|css|data|fonts|react)\//.test(u)) return must(cache, u, /^b\//.test(u) ? {} : {cache:'no-cache'});
        return save(cache, u, /^https?:/.test(u) ? {} : {cache:'no-cache'});
      }).concat(keepLater(cache, base))).then(function(){   /* the pages last, exactly as read above, so they always match the saved files */
        return Promise.all(html.map(function(h, i){ return cache.put(PAGES[i], new Response(h, {headers:{'Content-Type':'text/html; charset=utf-8'}})); }));
      });
    });
  }).then(function(){ return self.skipWaiting(); }));
});
/* Up to v342 a page read the link that opened it (app.html?think, ?quiz=, #crash-3 ...), wiped it from the address and forgot it, so the refresh of
 * this update landed on Home. This version's pages remember it themselves (LinkKeep, js/core.js), but a returning student's phone can open its old
 * saved page first. So when this version takes over from one of those, the link each open page came with is noted here, and that page's
 * refresh is sent back to it. Used once, within 30 seconds. */
var LINK = /[?&](think|try10|quiz|account|plan)(=|&|#|$)|#(crash-\d+|drug-endings|medical-words|question-of-the-day|readiness-check|survival-guide)$/i;
var late = [];
function noteLinks(list, oldCaches){
  if (!oldCaches.some(function(k){ var m = /^rnjoy-prep-v(\d{1,3})/.exec(k); return m && +m[1] < 343; })) return;
  list.forEach(function(c){ if (c.visibilityState !== 'hidden' && /\/app\.html(\?|#|$)/.test(c.url) && LINK.test(c.url)) late.push({id:c.id, url:c.url, t:Date.now()}); });
}
function lateLink(url){   /* the page being opened is app.html with no link of its own */
  late = late.filter(function(x){ return Date.now() - x.t < 30000; });
  if (!late.length || !/\/app\.html$/.test(url.pathname) || LINK.test(url.search + url.hash)) return null;
  return late.shift().url;
}
/* Pages that answer "updated" handle the refresh themselves (js/launch.js); pages that don't answer are from an older version. */
var answered = {};
self.addEventListener('message', function(ev){
  if (!ev.data || ev.data.type !== 'rnjoy-ack' || !ev.source) return;
  answered[ev.source.id] = true;
  if (ev.data.keeps) late = late.filter(function(x){ return x.id !== ev.source.id; });   /* it remembers its own link */
});
function tellPages(oldCaches){
  if (!oldCaches.length) return Promise.resolve();   /* first install on this device: nothing to update */
  return self.clients.matchAll({type:'window', includeUncontrolled:true}).then(function(list){
    noteLinks(list, oldCaches);
    list.forEach(function(c){ try { c.postMessage({type:'rnjoy-updated', cache:CACHE}); } catch (err) {} });
    return new Promise(function(done){ setTimeout(done, 3000); }).then(function(){
      return Promise.all(list.map(function(c){
        if (answered[c.id] || !c.navigate) return null;
        return c.navigate(c.url).catch(function(){});   /* an older page: reload it once onto the new version */
      }));
    });
  });
}
self.addEventListener('activate', function(ev){
  ev.waitUntil(caches.keys().then(function(keys){
    var old = keys.filter(function(k){ return k !== CACHE && /^rnjoy-prep-/.test(k); });
    return Promise.all(old.map(function(k){ return caches.delete(k); }))
      .then(function(){ return self.clients.claim(); })
      .then(function(){ return tellPages(old); });
  }));
});
/* the plain links (think/, try10/, patient/N/, sheet/<name>/) with no connection: the same place in the saved copy */
function plainLink(key){
  var m = /^(think|try10)\/$/.exec(key); if (m) return 'app.html?' + m[1] + '=1';
  if ((m = /^patient\/(\d+)\/$/.exec(key))) return 'app.html#crash-' + m[1];
  if ((m = /^sheet\/([a-z0-9-]+)\/$/.exec(key))) return 'cheat.html?id=cs-' + ({'drug-endings':'endings', 'medical-words':'words'}[m[1]] || m[1]) + '&noprint=1';
  return '';
}
self.addEventListener('fetch', function(ev){
  var req = ev.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (req.mode === 'navigate') {   /* the app: the saved copy at once. Other pages, and any refresh: fresh when online (checked with the server, not the browser's 10-minute copy), saved copy when offline */
    var back = lateLink(url); if (back) { ev.respondWith(Response.redirect(back, 302)); return; }
    var key = url.href.split(/[?#]/)[0].slice(self.registration.scope.length) || './';   /* '/' is the landing page, 'app.html' the app, and so on */
    var fromNet = function(){ return fetch(req.url, {cache:'no-cache', credentials:'same-origin'}).then(function(res){ if (res.ok && PAGES.indexOf(key) === -1) { var c = res.clone(); caches.open(CACHE).then(function(cache){ cache.put(key, c); }); } return res; })
      .catch(function(){ return caches.match(key).then(function(r){ return r || (plainLink(key) ? Response.redirect(plainLink(key), 302) : caches.match('app.html')); }); }); };
    var again = req.isReloadNavigation || req.cache === 'reload' || req.cache === 'no-cache';
    ev.respondWith(key === 'app.html' && !again ? caches.open(CACHE).then(function(cache){ return cache.match(key); }).then(function(hit){ return hit || fromNet(); }) : fromNet());
    return;
  }
  /* this version's own folder, and React: the saved copy, or the server (a newer page than the saved one, before its version is installed) */
  if (url.origin === location.origin && /\/(b\/[0-9a-f]{8}|react)\//.test(url.pathname)) {
    ev.respondWith(caches.open(CACHE).then(function(cache){ return cache.match(req, {ignoreSearch:true}); }).then(function(hit){ return hit || fetch(req); }));
    return;
  }
  /* the other scripts, styles and content: server first (a quick "has it changed?" check), saved copy if offline or slow */
  if (url.origin === location.origin && !/\.(png|jpe?g|webp|gif|svg|ico|woff2)$|\/fonts\/fonts\.css$/i.test(url.pathname)) {
    ev.respondWith(caches.open(CACHE).then(function(cache){
      var net = fetch(req.url, {cache:'no-cache', credentials:'same-origin'}).then(function(res){ if (res.ok) cache.put(req, res.clone()); return res; });
      var slow = new Promise(function(done){ setTimeout(done, NET_WAIT_MS); }).then(function(){ return cache.match(req, {ignoreSearch:true}); });
      return Promise.race([net.catch(function(){ return null; }), slow]).then(function(first){
        if (first) return first;
        return cache.match(req, {ignoreSearch:true}).then(function(hit){ return hit || net; });   /* offline: saved copy; nothing saved: wait for the network */
      });
    }));
    return;
  }
  ev.respondWith(caches.open(CACHE).then(function(cache){
    return cache.match(req, {ignoreSearch:true}).then(function(hit){
      var net = fetch(req).then(function(res){ if (res.ok || res.type === 'opaque') cache.put(req, res.clone()); return res; }).catch(function(){ return hit; });
      return hit || net;
    });
  }));
});

/* Daily reminder (js/reminder.js): where the browser wakes us now and then (periodic background sync, installed app in Chrome or Edge),
 * show the reminder once the chosen time has passed, at most once a day and not if today's goal is met. The page keeps the
 * setting in the 'rnjoy-reminder' cache, since a service worker can't read localStorage. */
function ymdNow(){ var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
self.addEventListener('periodicsync', function(ev){
  if (ev.tag !== 'rnjoy-reminder') return;
  ev.waitUntil(caches.open('rnjoy-reminder').then(function(c){
    return c.match('reminder.json').then(function(r){ return r ? r.json() : null; }).then(function(s){
      var t = ymdNow(), now = new Date(), m = s && /^(\d{2}):(\d{2})$/.exec(s.time || '');
      if (!s || !s.on || !m || s.last === t || s.metDay === t || now.getHours() * 60 + now.getMinutes() < +m[1] * 60 + +m[2]) return;
      s.last = t;
      return c.put('reminder.json', new Response(JSON.stringify(s), {headers:{'Content-Type':'application/json'}})).then(function(){
        return self.registration.showNotification('RNJoy Prep', {body:s.text || 'A few minutes of study keeps your streak going. 🔥', icon:'icons/icon-192.png', badge:'icons/icon-192.png', tag:'rnjoy-daily'});
      });
    });
  }).catch(function(){}));
});
self.addEventListener('notificationclick', function(ev){
  ev.notification.close();
  ev.waitUntil(self.clients.matchAll({type:'window', includeUncontrolled:true}).then(function(list){
    for (var i = 0; i < list.length; i++) if (/app\.html/.test(list[i].url) && list[i].focus) return list[i].focus();
    return self.clients.openWindow('app.html');
  }));
});
