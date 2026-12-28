/* RNJoy Prep: the first-time app tour. 4 cards: Practice, Study and Simulate (each with a spotlight on its tab), then
 * "Best way to start: 10 quick questions".
 * When it shows: once, right after the first sign-up or log-in on this device (js/account.js calls tourSetPending), on Home.
 * Finishing or skipping saves rnjoy_tour_done in localStorage, and it never shows by itself again. Me › Show app tour replays it.
 * If this browser can't save (private mode, storage blocked), the tour is simply skipped: it never blocks the app.
 * Loaded before js/account.js, which reads Supabase email links as the page loads. */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 25000); }, 2000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

var TOUR_KEY = 'rnjoy_tour_done';        /* localStorage: set when the tour is finished or skipped */
var TOUR_PENDING = 'rnjoy.tourPending';  /* sessionStorage: just signed up or logged in, tour not seen yet (kept through a trip to Stripe) */
/* icon = the 3D picture (ICON3 in js/app.js). tests/check-landing.js checks the two numbers here against the content. */
var TOUR_STEPS = [
  {tab:'practise', name:'Practice', icon:'practice-questions', text:'Practice is where you build your skills. 8,400 NCLEX-style questions, each with the why behind the answer.'},
  {tab:'learn', name:'Study', icon:'flashcards', text:'Study has your flashcards, 23 cheat sheets, and Explain It Like I’m 5 for the topics that won’t click.'},
  {tab:'simulate', name:'Simulate', icon:'patient-crashing', text:'Simulate is where you practice real situations: patient cases, full shifts, a Practice NCLEX and Your Patient Is Crashing.'},
  {tab:null, name:'Best way to start', icon:'exam-topics', text:'10 quick questions. Takes about 5 minutes.'}
];

/* Storage. Every read and write is wrapped: if storage fails, the tour is skipped. */
function tourStorageOk(){
  try { localStorage.setItem(TOUR_KEY + '_test', '1'); localStorage.removeItem(TOUR_KEY + '_test'); return true; } catch (err) { return false; }
}
function tourDone(){ try { return !!localStorage.getItem(TOUR_KEY); } catch (err) { return true; } }
function markTourDone(){
  try { localStorage.setItem(TOUR_KEY, new Date().toISOString()); } catch (err) {}
  try { sessionStorage.removeItem(TOUR_PENDING); } catch (err) {}
}
/* Called by js/account.js right after a sign-up or log-in (not a password reset). */
function tourSetPending(){
  try { if (!tourDone() && tourStorageOk()) sessionStorage.setItem(TOUR_PENDING, '1'); } catch (err) {}
}
function tourPending(){
  try { return !tourDone() && sessionStorage.getItem(TOUR_PENDING) === '1'; } catch (err) { return false; }
}

/* Where the card goes. Phones: above the bottom tab (or below it, if there's more room there). Wide screens with the side
 * menu: to the right of it. The card never covers the spotlighted tab, and scrolls inside itself if a screen is very short. */
var TOUR_EDGE = 16, TOUR_GAP = 14, TOUR_PAD = 6;
function tourLayout(tab, card, skip){
  var vw = document.documentElement.clientWidth || window.innerWidth, vh = window.innerHeight;
  var el = tab ? document.querySelector('.nav [data-tab="' + tab + '"]') : null;
  var r = el ? el.getBoundingClientRect() : null;
  if (!r || !r.width || !r.height || !card) return {hole:null};
  var hole = {top:Math.max(0, r.top - TOUR_PAD), left:Math.max(0, r.left - TOUR_PAD)};
  hole.width = Math.min(vw, r.right + TOUR_PAD) - hole.left;
  hole.height = Math.min(vh, r.bottom + TOUR_PAD) - hole.top;
  var top0 = skip ? Math.max(TOUR_EDGE, skip.getBoundingClientRect().bottom + TOUR_GAP / 2) : TOUR_EDGE;   /* keep clear of Skip */
  var cw = card.offsetWidth, cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  var right = hole.left + hole.width;
  if (r.right < vw * 0.4 && vw - right - TOUR_GAP - TOUR_EDGE >= cw) {   /* side menu (wide screens) */
    var maxH = vh - top0 - TOUR_EDGE, h = Math.min(card.offsetHeight, maxH);
    var top = Math.min(Math.max(cy - h / 2, top0), vh - TOUR_EDGE - h);
    return {hole:hole, side:'right', style:{left:right + TOUR_GAP, top:top, maxHeight:maxH}, arrow:Math.min(Math.max(cy - top, 20), h - 20)};
  }
  var above = hole.top - TOUR_GAP - top0, below = vh - TOUR_EDGE - (hole.top + hole.height) - TOUR_GAP;
  var left = Math.min(Math.max(cx - cw / 2, TOUR_EDGE), vw - TOUR_EDGE - cw);
  var arrow = Math.min(Math.max(cx - left, 20), cw - 20);
  if (above >= below) return {hole:hole, side:'above', style:{left:left, bottom:vh - hole.top + TOUR_GAP, maxHeight:above}, arrow:arrow};
  return {hole:hole, side:'below', style:{left:left, top:hole.top + hole.height + TOUR_GAP, maxHeight:below}, arrow:arrow};
}

/* props: onClose() (Skip, Next on the last card, or "I’ll look around first"), onStart() ("Start 10 questions") */
function AppTour(props){
  var st = useState(0); var step = st[0], setStep = st[1];
  var ps = useState(null); var pos = ps[0], setPos = ps[1];
  var rootRef = useRef(null), cardRef = useRef(null), skipRef = useRef(null);
  var s = TOUR_STEPS[step], last = step === TOUR_STEPS.length - 1;
  function skip(){ markTourDone(); props.onClose(); }
  function finish(){ markTourDone(); props.onClose(); }
  function start(){ markTourDone(); props.onStart(); }

  /* Place the spotlight and card for this step, and again when the screen turns or resizes. */
  React.useLayoutEffect(function(){
    function place(){ setPos(tourLayout(s.tab, cardRef.current, skipRef.current)); }
    place();
    var t = setTimeout(place, 250);   /* once the fonts have settled */
    window.addEventListener('resize', place);
    window.addEventListener('orientationchange', place);
    return function(){ clearTimeout(t); window.removeEventListener('resize', place); window.removeEventListener('orientationchange', place); };
  }, [step]);

  /* Focus goes to each card's button. */
  useEffect(function(){
    var b = rootRef.current && rootRef.current.querySelector('.tour-primary');
    if (b) { try { b.focus({preventScroll:true}); } catch (err) { b.focus(); } }
  }, [step]);

  /* While the tour is open: the app behind can't be used or scrolled, Escape skips, and Tab stays inside the tour. */
  useEffect(function(){
    var before = document.activeElement;
    var behind = Array.prototype.slice.call(document.querySelectorAll('main.wrap, nav.nav'));
    behind.forEach(function(n){ n.setAttribute('inert', ''); n.setAttribute('aria-hidden', 'true'); });
    var html = document.documentElement, oldOverflow = html.style.overflow;
    html.style.overflow = 'hidden';
    function onKey(ev){
      if (ev.key === 'Escape' || ev.key === 'Esc') { ev.preventDefault(); skip(); return; }
      if (ev.key !== 'Tab' || !rootRef.current) return;
      var list = Array.prototype.slice.call(rootRef.current.querySelectorAll('button'));
      if (!list.length) return;
      var i = list.indexOf(document.activeElement);
      if (ev.shiftKey && i <= 0) { ev.preventDefault(); list[list.length - 1].focus(); }
      else if (!ev.shiftKey && (i === -1 || i === list.length - 1)) { ev.preventDefault(); list[0].focus(); }
    }
    document.addEventListener('keydown', onKey);
    return function(){
      document.removeEventListener('keydown', onKey);
      behind.forEach(function(n){ n.removeAttribute('inert'); n.removeAttribute('aria-hidden'); });
      html.style.overflow = oldOverflow;
      try { if (before && document.contains(before)) before.focus({preventScroll:true}); } catch (err) {}
    };
  }, []);

  var hole = pos && pos.hole;
  var cardStyle = hole && pos.style ? Object.assign({}, pos.style, {'--tour-arrow':pos.arrow + 'px'}) : null;
  var dots = e('div', {className:'tour-steps'},
    e('span', {className:'tour-dots', 'aria-hidden':'true'}, TOUR_STEPS.map(function(x, i){ return e('i', {key:'d' + i, className:i === step ? 'on' : i < step ? 'past' : ''}); })),
    e('span', {className:'small muted num'}, (step + 1) + ' of ' + TOUR_STEPS.length));
  return e('div', {ref:rootRef, className:'tour' + (hole ? '' : ' tour-dim'), role:'dialog', 'aria-modal':'true', 'aria-label':'App tour', 'aria-describedby':'tour-text'},
    hole ? e('div', {className:'tour-hole', 'aria-hidden':'true', style:{top:hole.top, left:hole.left, width:hole.width, height:hole.height}}) : null,
    e('button', {ref:skipRef, className:'tour-skip', onClick:skip}, 'Skip'),
    e('div', {key:'card' + step, ref:cardRef, className:'tour-card' + (hole ? ' tour-' + pos.side : ' tour-center'), style:cardStyle}, e('div', {className:'tour-body'},
      e('div', {className:'tour-top', 'aria-hidden':'true'}, e(Icon3, {name:s.icon})),
      e('div', {id:'tour-text', 'aria-live':'polite'},
        e('h2', {className:'tour-title'}, s.name),
        e('p', {className:'tour-text'}, s.text)),
      last
        ? e('div', {className:'stack', style:{gap:'4px', alignItems:'center', alignSelf:'stretch'}},
            e('button', {className:'btn btn-primary btn-main btn-block tour-primary', onClick:start}, 'Start 10 questions'),
            e('button', {className:'link-btn', onClick:finish}, 'I’ll look around first'),
            dots)
        : e('div', {className:'tour-foot'}, dots,
            e('button', {className:'btn btn-primary tour-primary', onClick:function(){ setStep(step + 1); }}, 'Next')))));
}
