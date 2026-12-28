/* RNJoy Prep: The main app: navigation between screens. Loaded last. */
"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 2) setTimeout(function(){ location.reload(); }, n * 1500); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26000); }, 1000); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }

/* ================= APP ================= */
var HIGH_YIELD = ['prior'].concat(COURSE['c-pharm'].topics, ['labs','cardiac','endo']);

/* Screens that show no question, flashcard or lesson wording (tests/fast-open-test.py checks it). */
var TEXT_NOT_NEEDED = {home:1, me:1, account:1, about:1, locked:1, reports:1, backup:1};

/* The browser's own "Leave site?" warning while a timed test is open. One shared function, so it can be removed again. */
function onTestUnload(ev){ ev.preventDefault(); ev.returnValue = ''; return ''; }

function App(){
  var s1 = useState(loadData); var data = s1[0], setData = s1[1];
  semSync(data);   /* Pick your semester: lists put the student's courses first (js/semester.js) */
  var s2 = useState('home'); var screen = s2[0], setScreen = s2[1];
  var s3 = useState('all'); var deck = s3[0], setDeck = s3[1];
  var sc = useState(null); var course = sc[0], setCourse = sc[1];
  var s4 = useState(null); var session = s4[0], setSession = s4[1];
  var s5 = useState(null); var result = s5[0], setResult = s5[1];
  var sq = useState(''); var searchQ = sq[0], setSearchQ = sq[1];   /* kept here so the search is still there after opening a result */
  var op = useState(null); var opened = op[0], setOpened = op[1];   /* a single card set or case opened from Favorites or search */
  var cv = useState({view:'home'}); var careerView = cv[0], setCareerView = cv[1];   /* which Career tool is open */
  var xv = useState({view:'home'}); var exitView = xv[0], setExitView = xv[1];   /* where the student is inside Exit Exam Prep */
  var pv = useState({view:'home', run:0}); var progView = pv[0], setProgView = pv[1];   /* where the student is inside My Program */
  var hv = useState({mode:'guide', ticks:{}}); var h2tView = hv[0], setH2tView = hv[1];   /* Head-to-Toe: guide or practice run, and ticked steps */
  var cpv = useState({id:null}); var careView = cpv[0], setCareView = cpv[1];   /* which care plan is open, and read or build */
  var tv = useState({view:'home'}); var teasView = tv[0], setTeasView = tv[1];   /* TEAS Prep: home, a section, or the full test */
  var tb = useState('home'); var teasBack = tb[0], setTeasBack = tb[1];   /* TEAS Prep opens from Home or Practice */
  var tdk = useState(null); var teasDeck = tdk[0], setTeasDeck = tdk[1];   /* the TEAS section whose flashcards are open */
  var nt = useState(0); var navTap = nt[0], setNavTap = nt[1];   /* bumped on every tab tap, so a tab always opens at its start (Simulate keeps cases and Shift Mode inside its screen) */
  var held = useRef({});   /* timed tests that are open right now (see TestCtx in core.js) */
  var lv = useState(null); var leaving = lv[0], setLeaving = lv[1];   /* {go} while "Leave the test?" is showing */
  /* While a test is held: warn before the page is refreshed or closed. The browser's Back button asks "Leave the test?"
   * through the back navigation guard below (js/nav.js). */
  var guardOn = useRef(false);
  function syncGuard(){
    var n = Object.keys(held.current).length;
    if (n && !guardOn.current) { guardOn.current = true; window.addEventListener('beforeunload', onTestUnload); }
    else if (!n && guardOn.current) { guardOn.current = false; window.removeEventListener('beforeunload', onTestUnload); }
  }
  useEffect(function(){ return function(){ window.removeEventListener('beforeunload', onTestUnload); }; }, []);
  var testCtx = useMemo(function(){ return {
    hold:function(id, on, exit){ if (on) held.current[id] = exit || true; else delete held.current[id]; syncGuard(); },
    ask:function(leave){ if (Object.keys(held.current).length) setLeaving({go:leave}); else leave(); }
  }; }, []);
  var pb = useState('home'); var planBack = pb[0], setPlanBack = pb[1];   /* the Study Plan opens from Home or Me and goes back there */
  var prv = useState({view:'home'}); var prepView = prv[0], setPrepView = prv[1];   /* where the student is inside Clinical Prep Buddy */
  var coachMap = useMemo(function(){ var m = {}; (data.mistakes || []).forEach(function(x){ m[x.k] = x.r; }); return m; }, [data.mistakes]);
  var fb = useState('learn'); var flashBack = fb[0], setFlashBack = fb[1];   /* the screen a flashcard deck returns to */
  var bs = useState({courses:[], topics:[], count:10, exam:false, wrongOnly:false}); var builder = bs[0], setBuilderState = bs[1];   /* Custom Quiz Builder choices, kept while quizzing */
  var rr = useState(null); var readyRun = rr[0], setReadyRun = rr[1];   /* the Readiness Check in progress */
  var rs = useState(null); var readyResult = rs[0], setReadyResult = rs[1];   /* its results, with every question for the review */
  var rb = useState('home'); var readyBack = rb[0], setReadyBack = rb[1];   /* where the Readiness Check screen goes back to */
  var no = useState(null); var ngnOpen = no[0], setNgnOpen = no[1];   /* an NGN case study opened from the study plan */
  var ddv = useState({id:null, back:'learn', run:0}); var diveView = ddv[0], setDiveView = ddv[1];   /* Deep dives: the open deep dive and where the list goes back to */
  var dlv = useState({id:null, run:0}); var doseView = dlv[0], setDoseView = dlv[1];   /* Dosage Math, Step by Step: the open lesson (null = the list) */
  var e5v = useState({id:null, back:'learn', run:0}); var eli5View = e5v[0], setEli5View = e5v[1];   /* Explain It Like I’m 5: the open topic and where the list goes back to */
  var lsv = useState({id:null, back:'audio', autostart:false, run:0}); var lessonView = lsv[0], setLessonView = lsv[1];   /* Audio lessons: the open lesson and where the list goes back to */
  var ast = useState({run:0}); var arcadeStart = ast[0], setArcadeStart = ast[1];   /* opens the Dosage Math Arcade at Practice mode (from Progress) */
  var pxv = useState({view:'home'}); var pxView = pxv[0], setPxView = pxv[1];   /* RNJoy Practice NCLEX: which screen inside it */
  var crs = useState({n:null, back:'simulate', run:0}); var crashStart = crs[0], setCrashStart = crs[1];
  var trv = useState({id:null, back:'learn', sub:null, listed:false, run:0}); var trackView = trv[0], setTrackView = trv[1];   /* Topic Tracks: the open track, what's open inside it, and where the list goes back to */   /* Your Patient Is Crashing: the patient from a #crash-N link, and where Back goes */
  var sta = useState(null); var studyAt = sta[0], setStudyAt = sta[1];   /* Study: null = the Study tab, 'topics' = the topic list, or the course opened from it */
  var unv = useState({id:null, sub:null, run:0}); var unitView = unv[0], setUnitView = unv[1];   /* Foundations · Study by unit: the open unit and what's open inside it */
  var csv = useState({open:null, back:'learn'}); var cheatView = csv[0], setCheatView = csv[1];   /* Cheat Sheets: the open sheet */
  useEffect(function(){ var id = typeof cheatBackId === 'function' ? cheatBackId() : null; if (!id) return;   /* back from the print page (cheat.html) */
    if (/^sg-/.test(id)) { setGuideView({open:id, back:'learn'}); go('survival'); } else { setCheatView({open:id, back:'learn'}); go('cheats'); } }, []);
  var sgv = useState({open:null, back:'learn'}); var guideView = sgv[0], setGuideView = sgv[1];   /* Survival Guide: the open guide */
  var qtv = useState({course:null, open:null, back:'learn'}); var tipsView = qtv[0], setTipsView = qtv[1];   /* Quick Tips: the course filter, the open tip and where the list goes back to */
  var prv2 = useState({set:null, id:null, run:0}); var prioView = prv2[0], setPrioView = prv2[1];
  var thv = useState({mode:'home', set:null}); var thinkView = thv[0], setThinkView = thv[1];   /* Think it through: its start screen, a set, or the end of a set */
    /* Priority Trainer: the set, the open drill and its try number */
  function setBuilder(v){ setBuilderState(function(b){ return Object.assign({}, b, v); }); }

  /* Another open tab saved something: take its copy, straight away or when this tab is back on screen. If this tab has something new at that very
   * moment, the two are joined the way two devices are (js/sync.js), so neither side's answers are lost. */
  useEffect(function(){
    var o = otherTabData();
    if (o) { setData(function(d){ return Sync.mergeProgress(d, o, true); }); return; }
    saveData(data);
  }, [data]);
  useEffect(function(){
    function look(){ if (document.visibilityState === 'hidden') return; take(); }
    function take(){ var o = otherTabData(); if (o) setData(o); }
    function other(ev){ if (ev.key === KEY) take(); }
    window.addEventListener('storage', other); window.addEventListener('focus', look); window.addEventListener('pageshow', look); document.addEventListener('visibilitychange', look);
    return function(){ window.removeEventListener('storage', other); window.removeEventListener('focus', look); window.removeEventListener('pageshow', look); document.removeEventListener('visibilitychange', look); };
  }, []);
  useEffect(function(){ if (typeof planBackHere === 'function' && planBackHere()) openPlan('home'); }, []);   /* back from the printable plan (cheat.html) */
  /* Cloud sync (js/sync.js): while signed in, progress is also kept in the account and merged with other devices. */
  var dataRef = useRef(data); dataRef.current = data;
  var firstData = useRef(true);
  useEffect(function(){ Sync.attach({get:function(){ return dataRef.current; }, set:function(d){ setData(d); }}); }, []);
  /* Answers from the landing page join the progress: straight away for a guest; when logged in, only after the first sync, so they are
   * added on top of what the account already has (until then they simply wait). */
  useEffect(function(){
    if (!landingAnswers()) return;
    function take(){ var s = takeLandingAnswers(); if (s) setData(function(d){ return addLandingAnswers(d, s); }); }
    if (!Account.signedIn()) { take(); return; }
    var off = Sync.subscribe(function(st){ if (st.status === 'ok') { off(); take(); } });
    return off;
  }, []);
  useEffect(function(){ if (firstData.current) { firstData.current = false; return; } Sync.changed(); }, [data]);
  /* My Study Plan: write down today's list, so it stays still and missed tasks are known (js/study-plan.js). When logged in, only after
   * the first sync, so this device never puts an old plan over a newer one. A new day is noticed when the app comes back on screen. */
  var pk = useState(!Account.signedIn()); var planReady = pk[0], setPlanReady = pk[1];
  useEffect(function(){
    if (planReady) return;
    var seen = false, t = setTimeout(function(){ setPlanReady(true); }, 15000);
    var off = Sync.subscribe(function(st){ if (st.status === 'syncing') seen = true; else if (seen || st.status !== 'ok') setPlanReady(true); });
    return function(){ clearTimeout(t); off(); };
  }, [planReady]);
  useEffect(function(){ if (planReady) setData(planLive); }, [data, planReady, Account.plan()]);
  useEffect(function(){
    var t = null;
    function again(){ if (document.visibilityState !== 'visible') return; clearTimeout(t); t = setTimeout(function(){ if (dataRef.current.studyPlan && !(dataRef.current.studyPlan.log || {})[today()]) setData(planLive); }, 3000); }
    document.addEventListener('visibilitychange', again);
    return function(){ clearTimeout(t); document.removeEventListener('visibilitychange', again); };
  }, []);
  useEffect(function(){ applyTheme(data.theme); }, [data.theme]);
  /* badges waiting to be shown; kept for this tab, so a refresh in between doesn't lose the pop-up */
  var cq = useState(function(){ try { return (JSON.parse(sessionStorage.getItem('rnjoy.badgesUp') || '[]') || []).filter(function(id){ return BADGE_BY[id]; }); } catch (err) { return []; } }); var celebrate = cq[0], setCelebrate = cq[1];
  useEffect(function(){ try { if (celebrate.length) sessionStorage.setItem('rnjoy.badgesUp', JSON.stringify(celebrate)); else sessionStorage.removeItem('rnjoy.badgesUp'); } catch (err) {} }, [celebrate]);
  var oq = useState(false); var offerUp = oq[0], setOfferUp = oq[1];   /* the sign-up offer after a free set (js/practise.js SetOffer): a new badge waits, so it can't cover the offer */
  useEffect(function(){   /* award any newly earned badges and queue a celebration */
    var have = data.badges || {};
    var fresh = BADGES.filter(function(b){ return !have[b.id] && b.test(data); }).map(function(b){ return b.id; });
    if (fresh.length) {
      var when = new Date().toLocaleDateString(undefined, {day:'numeric', month:'short', year:'numeric'});
      setData(function(d){ var bd = Object.assign({}, d.badges || {}); fresh.forEach(function(id){ if (!bd[id]) bd[id] = when; }); return Object.assign({}, d, {badges:bd}); });
      setCelebrate(function(q){ return q.concat(fresh.filter(function(id){ return q.indexOf(id) === -1; })); });
    }
  }, [data]);
  useEffect(function(){   /* one small progress snapshot per day, used by the Confidence Coach charts */
    var t = today(), m = Object.keys(data.mastered).length, a = 0, c = 0;
    Object.keys(data.topicStats).forEach(function(k){ a += data.topicStats[k].a; c += data.topicStats[k].c; });
    var cur = (data.days || {})[t];
    if (!cur || cur.m !== m || cur.a !== a || cur.c !== c) {
      setData(function(d){
        var days = Object.assign({}, d.days || {}); days[t] = {m:m, a:a, c:c};
        var keys = Object.keys(days).sort(); while (keys.length > 60) { delete days[keys.shift()]; }
        return Object.assign({}, d, {days:days});
      });
    }
  }, [data]);
  /* scrolling to the top of a new screen (and back to the same spot on Back) is done by js/nav.js */
  /* Sign-up and log-in links (app.html?account=signup|login) and the links in Supabase emails open Me → Account. */
  var as = useState(null); var accountStart = as[0], setAccountStart = as[1];
  var acctNow = useAccount();   /* re-renders the app when the plan changes (Free ↔ Premium) */
  var lk = useState(null); var locked = lk[0], setLocked = lk[1];   /* {feature, back, title, text}: the Premium screen */
  function showLocked(feature, back, title, text){ setLocked({feature:feature, back:back || SCREEN_TAB[screen] || 'home', title:title, text:text}); setScreen('locked'); }
  /* "Skip for now: explore free" on the sign-up form: Home, with the free starting points on top (StartFree, js/home.js) until one is
   * tapped or it's closed. Nothing is saved, so it only shows in this visit. */
  var sks = useState(false); var skipped = sks[0], setSkipped = sks[1];
  function skipAccount(forgetPlan){ if (forgetPlan) Account.dropPlan(); setSkipped(true); go('home'); }
  function openAccount(start){ setAccountStart(start || null); setScreen('account'); }
  /* Opens on Think it through for app.html?think (the landing page banner and /think-it-through/; read once and removed from the address)
   * and for the in-app browser's open-at 'think' (js/inapp.js, from the banner in TikTok or Instagram). Everyone goes straight to set 1, case 1:
   * new or returning, signed in or out. Someone who has already answered it gets it as a replay, which changes no scores; its Back leads to set 1's list.
   * After a refresh in the middle of the set, the set goes on at the next question. */
  useEffect(function(){
    var o = Account.takeOpen(), think = o === 'think';
    try { if (/[?&]think(=|&|$)/.test(location.search)) { think = true; history.replaceState(history.state, '', location.pathname + location.search.replace(/([?&])think(=[^&]*)?&?/, '$1').replace(/[?&]$/, '') + location.hash); } } catch (err) {}
    if (o && o !== 'home' && o !== 'think') { setAccountStart(o); setScreen('account'); return; }
    if (!think) return;
    var first = thinkSets()[0].ids[0], was = thinkLatest(data)[first];
    if (was && was.at < LinkKeep.since()) replayThink(1, first); else startThink(1);
  }, []);
  /* The link that opened the app is forgotten once the student leaves the screen it opened (LinkKeep, js/core.js). Until then a refresh, such as
   * the app updating itself, comes back to it. */
  var linkAt = useRef(LinkKeep.home() ? 'home' : '');
  useEffect(function(){
    if (!LinkKeep.on()) return;
    if (!linkAt.current) { if (screen !== 'home') linkAt.current = screen; }
    else if (screen !== linkAt.current) LinkKeep.done();
  }, [screen]);
  useEffect(function(){ LinkKeep.show(); }, []);   /* the link was read and wiped above: it stays in the address while its screen is open */
  /* Just logged in or signed up on the Account screen: go to Home (their synced progress shows there). Account stays open only
   * to choose a new password or to finish upgrading to a plan picked before signing up. */
  var wasIn = useRef(!!acctNow.session);
  useEffect(function(){
    var now = !!acctNow.session;
    if (now && !wasIn.current && screen === 'account' && !acctNow.recovery && !Account.wantsPlan()) {
      var n = acctNow.notice || {bad:false, text:'You’re logged in. Your progress syncs to your account automatically.'};
      go('home');
      setTimeout(function(){ Account.setNotice(n); }, 50);   /* after the Account screen has closed (it clears its messages) */
    }
    wasIn.current = now;
  }, [acctNow.session]);
  /* Signed out because another device picked this one: open Account on Log in, with the message on top. */
  useEffect(function(){ if (acctNow.kicked && !acctNow.session) { setAccountStart('login'); setScreen('account'); } }, [acctNow.kicked]);
  /* The wording of the content (js/premium-boot.js) comes once the app is on screen; on the Think it through link, after that screen's own file. */
  var textOk = useText();
  useEffect(function(){
    if (textReady()) return;
    if (!/^\?think/.test(LinkKeep.at())) { RNJOY_TEXT.start(); return; }
    thinkLoad().then(RNJOY_TEXT.start, RNJOY_TEXT.start);
  }, []);
  /* Anonymous daily tally of app opens (js/tally.js): once per browser tab, not on every reload */
  useEffect(function(){ try { if (sessionStorage.getItem('rnjoy.counted')) return; sessionStorage.setItem('rnjoy.counted', '1'); } catch (err) {} if (typeof rnjoyCount === 'function') rnjoyCount('visit_app'); }, []);
  /* www.rnjoyprep.com/#crash-N (from the videos) opens Patient #N of Your Patient Is Crashing. The #crash-N is then removed from the address.
   * app.html#drug-endings (from the TikTok drug-endings series) opens the free Drug Endings Made Simple cheat sheet the same way,
   * and app.html#medical-words opens the free Medical Words Made Simple sheet. */
  useEffect(function(){
    function onHash(){
      var sheet = /^#drug-endings$/i.test(location.hash || '') ? 'cs-endings' : /^#medical-words$/i.test(location.hash || '') ? 'cs-words' : null;
      if (sheet) {
        try { history.replaceState(history.state, '', location.pathname + location.search); } catch (err) {}
        testCtx.ask(function(){ setCheatView({open:sheet, back:'learn'}); go('cheats'); });
        return;
      }
      /* the ☰ menu on the public pages (js/site-menu.js): Question of the Day (Home, at its card), the Readiness Check and the Survival Guide */
      var place = (/^#(question-of-the-day|readiness-check|survival-guide)$/i.exec(location.hash || '') || [])[1];
      if (place) {
        place = place.toLowerCase();
        try { history.replaceState(history.state, '', location.pathname + location.search); } catch (err) {}
        testCtx.ask(function(){
          if (place === 'readiness-check') openReadiness('home');
          else if (place === 'survival-guide') { setGuideView({open:null, back:'learn'}); go('survival'); }
          else { go('home'); setTimeout(function(){ var c = document.querySelector('.qotd'); if (c) c.scrollIntoView({block:'start'}); }, 150); }
        });
        return;
      }
      var m = /^#crash-(\d+)$/i.exec(location.hash || '');
      if (!m) return;
      try { history.replaceState(history.state, '', location.pathname + location.search); } catch (err) {}
      testCtx.ask(function(){ openCrash(+m[1], 'home'); });
    }
    onHash();
    window.addEventListener('hashchange', onHash);
    return function(){ window.removeEventListener('hashchange', onHash); };
  }, []);

  /* Going Home clears the search, except when returning from a search result (keepSearch). */
  function go(s, keepSearch){ if (s === 'home' && !keepSearch) setSearchQ(''); if (s === 'ngn') setNgnOpen(null); setScreen(s); }
  function startCards(id, from){ if (/^teas-/.test(id)) { setTeasDeck(id.slice(5)); setScreen('teasflash'); return; } setDeck(id); setFlashBack(from || 'learn'); setScreen('flash');
    /* Study's "Choose a topic" card shows the topic opened last (js/study.js). Not for "Shuffle all" or a topic this plan can't open. */
    if ((!from || from === 'learn' || from === 'course') && id !== 'all' && CARDS.some(function(c){ return cardFree(c) && (id.indexOf('course:') === 0 ? COURSE[id.slice(7)].topics.indexOf(c.deck) !== -1 : c.deck === id); })) setData(function(d){ return Object.assign({}, d, {lastCards:{id:id, at:Date.now()}}); }); }
  /* opts (Quiz Builder): wrongOnly = only questions the student got wrong before; exam = timed, answers shown at the end */
  function startQuiz(kind, topics, customLabel, count, opts){
    var qs, label;
    opts = opts || {};
    var picked = (kind === 'rescue' || !Array.isArray(topics)) ? [] : topics.slice();
    if (kind === 'rescue') {
      var first = shuffle(QUESTIONS.filter(function(q){ return HIGH_YIELD.indexOf(q.topic) !== -1; }));
      var rest = shuffle(QUESTIONS.filter(function(q){ return HIGH_YIELD.indexOf(q.topic) === -1; }));
      qs = first.concat(rest).slice(0, 10);
      label = 'Night-before rescue';
    } else if (kind === 'favorites' || kind === 'search' || kind === 'prep' || kind === 'coachq' || kind === 'dive' || kind === 'eli5' || kind === 'story' || kind === 'track' || kind === 'unit' || kind === 'pxmiss' || kind === 'mytopics') {   /* here topics holds question ids */
      qs = picked.map(function(id){ return favItem('question', id); }).filter(Boolean);
      label = customLabel || 'Favorites';
    } else if (kind === 'teas') {   /* here topics holds the TEAS section id */
      qs = teasDraw(picked[0], count || TEAS_QUIZ_N);
      label = customLabel || 'TEAS ' + TEAS_SEC[picked[0]].name;
    } else if (kind === 'sheet') {   /* here topics holds a cheat sheet quiz key ("Test yourself on this", js/cheat-render.js CHEAT_QUIZ) */
      qs = shuffle(sheetQuizPool(picked[0])).slice(0, count || 10);
      label = customLabel || sheetQuizLabel(picked[0]);
    } else if (kind === 'strategy') {   /* here topics holds the strategy id (Study › Test-taking strategies) */
      qs = shuffle(stratPool(picked[0])).slice(0, count || 10);
      label = customLabel || 'Strategy · ' + STRAT[picked[0]].name;
    } else if (kind === 'pile' || opts.pile) {   /* My piles, or a Study Plan quiz that starts with the Learning pile (js/learning.js); already free-only on the Free plan */
      qs = pileDraw(data, picked, count || PILE_N, opts.pile, kind !== 'pile');
      label = customLabel || 'Learning pile';
      if (kind === 'pile' && !qs.length) { go('piles'); return; }   /* that pile is empty now */
    } else if (kind === 'body') {
      qs = shuffle(bodyPool(picked[0])).slice(0, 10);
      label = customLabel || 'Body Map · ' + BODY_BY[picked[0]].name;
    } else {
      var pool = poolFor(picked);
      if (opts.wrongOnly) pool = wrongPool(data, picked);
      qs = shuffle(pool).slice(0, count || 10);
      label = customLabel || quizLabel(picked);
    }
    if (!isPremium() && kind !== 'mytopics') {   /* Free plan: free questions only, and 20 practice questions a day (My exam topics has its own limit: 1 quiz a day, js/mytopics.js) */
      var backTab = QUIZ_BACK[kind] || (/^(results|quiz)$/.test(screen) ? 'practise' : screen);
      if (kind !== 'teas' && kind !== 'body' && !opts.pile) {
        var refill = kind !== 'favorites' && kind !== 'search' && kind !== 'prep' && kind !== 'coachq' && kind !== 'dive' && kind !== 'eli5' && kind !== 'story' && kind !== 'rescue' && kind !== 'track' && kind !== 'unit' && kind !== 'pxmiss';
        var freePool = kind === 'strategy' ? stratPool(picked[0]).filter(questionFree) : kind === 'sheet' ? sheetQuizPool(picked[0]).filter(function(q){ return sheetQuizFree(picked[0], q); }) : refill ? (opts.wrongOnly ? wrongPool(data, picked) : poolFor(picked)).filter(questionFree) : qs.filter(questionFree);
        qs = refill ? shuffle(freePool).slice(0, count || 10) : kind === 'track' && opts.pass ? qs : qs.filter(questionFree);   /* opts.pass: the free Topic Track opens its own questions */
      }
      if (!qs.length) { showLocked('questions', backTab, 'These questions are Premium', 'On the Free plan you get the first ' + FREE.questionsPerCourse + ' questions of each course, and every Foundations question.'); return; }
      var leftToday = questionsLeftToday();
      if (!leftToday) { showLocked('questions', backTab, 'That’s today’s ' + FREE.questionsPerDay + ' free questions', 'Come back tomorrow for ' + FREE.questionsPerDay + ' more, or upgrade for unlimited practice. Flashcards and everything else free stay open.'); return; }
      qs = qs.slice(0, leftToday);
    }
    if (kind === 'sheet' && typeof rnjoyCount === 'function') rnjoyCount('sheet_quiz_start');   /* a cheat sheet's "Test yourself on this" set actually started */
    setSession({questions:qs, label:label, kind:kind, topics:picked, count:count, opts:opts, exam:!!opts.exam, key:String(Date.now())});
    setScreen('quiz');
  }
  function onGot(id){
    setData(function(d){ var m = Object.assign({}, d.mastered); m[id] = true; return bumpStreak(Object.assign({}, d, {mastered:m}), 1); });
  }
  function onReview(id){
    setData(function(d){ var m = Object.assign({}, d.mastered); delete m[id]; return bumpStreak(Object.assign({}, d, {mastered:m}), 1); });
  }
  /* Spaced repetition rating: Again unmasters the card like "Review again"; Hard, Good and Easy master it like "Got it" */
  function onRate(id, r){
    setData(function(d){
      var m = Object.assign({}, d.mastered);
      if (r === 'again') delete m[id]; else m[id] = true;
      return bumpStreak(srsRate(Object.assign({}, d, {mastered:m}), id, r), 1);
    });
  }
  var rv = useState(null); var reviewRun = rv[0], setReviewRun = rv[1];   /* the Daily review session: its cards are picked once when it starts */
  function startReview(from){ setReviewRun({cards:reviewCards(data).filter(cardFree), from:from || 'home', run:Date.now()}); setScreen('review'); }
  /* My piles (js/learning.js): topics = a course's or area's sub-topics, or null for everything */
  var plb = useState('practise'); var pilesBack = plb[0], setPilesBack = plb[1];
  function openPiles(from){ setPilesBack(from); go('piles'); }
  function startPile(what, topics, name){ startQuiz('pile', topics, ({reviewing:'Reviewing', 'new':'New questions'}[what] || 'Learning pile') + (name ? ' · ' + name : ''), PILE_N, {pile:what}); }
  function startPileCards(topics, name){ setReviewRun({cards:pileCards(data, topics), from:'piles', title:'Reviewing cards' + (name ? ' · ' + name : ''), run:Date.now()}); setScreen('review'); }
  function setMyTopics(fn){ setData(function(d){ return Object.assign({}, d, {myTopics:fn(d.myTopics)}); }); }
  function setGoal(n){ setData(function(d){ return bumpStreak(Object.assign({}, d, {goal:n}), 0); }); }   /* a smaller goal already met today counts at once */
  function setNewPerDay(n){ setData(function(d){ return Object.assign({}, d, {newPerDay:n}); }); }
  function onAnswer(topic, ok, id){   /* id (when given) keeps the "questions I got wrong" list up to date */
    countQuestionAnswered();   /* Free plan: counts toward today's 20 */
    setData(function(d){
      var ts = Object.assign({}, d.topicStats);
      var cur = ts[topic] || {c:0, a:0};
      ts[topic] = {c:cur.c + (ok ? 1 : 0), a:cur.a + 1};
      var next = Object.assign({}, d, {topicStats:ts, stratStats:addStrat(d.stratStats, favItem('question', id), ok)});
      return bumpStreak(favItem('question', id) ? markAnswer(next, id, ok) : knowMark(next, id, ok), 1);   /* only main-bank questions go on the "got wrong" list */
    });
  }
  /* Question of the Day (js/qotd.js): free, so it doesn't use the Free plan's 20 a day, but it counts toward the goal and Results */
  function onQotd(day, q, k, ok){
    setData(function(d){
      if (d.qotd && d.qotd.log && d.qotd.log[day.key]) return d;
      var ts = Object.assign({}, d.topicStats), cur = ts[q.topic] || {c:0, a:0};
      ts[q.topic] = {c:cur.c + (ok ? 1 : 0), a:cur.a + 1};
      return bumpStreak(markAnswer(qotdRecord(Object.assign({}, d, {topicStats:ts, stratStats:addStrat(d.stratStats, q, ok)}), day, q, k, ok), q.id, ok), 1);
    });
  }
  /* Priority Trainer (js/priority.js) */
  function onPrioDone(x, ok){ setData(function(d){ return bumpStreak(prioRecord(d, x, ok), 1); }); }
  /* Think it through (js/think.js): a set left partway picks up at the next question not answered yet. A finished set opens its list instead (ThinkSet), where one question at a time can be played again. */
  function openThinkLock(n){ setThinkView({mode:'locked', set:n, run:Date.now()}); setScreen('think'); }   /* a Premium case, without Premium (ThinkLocked) */
  function startThink(n){
    var set = thinkSets().filter(function(s){ return s.n === n; })[0]; if (!set) return;
    if (set.locked) { openThinkLock(n); return; }
    var ids = thinkSpot(set, data).left; if (!ids.length) { setThinkView({mode:'set', set:n}); setScreen('think'); return; }
    if (!questionsLeftToday()) { showLocked('questions', 'think', 'That’s today’s ' + FREE.questionsPerDay + ' free questions', 'Come back tomorrow for ' + FREE.questionsPerDay + ' more, or upgrade for unlimited practice.'); return; }
    setThinkView({mode:'run', set:n, ids:ids, offset:set.ids.length - ids.length, total:set.ids.length, run:Date.now()}); setScreen('thinkrun');
  }
  /* a replay is only practice: nothing is counted (scores, piles, streak, today's free questions), only the newest replay is kept for the set's list. back = the view to return to (My week); otherwise the set's list */
  function replayThink(n, id, back){
    var set = thinkSets().filter(function(s){ return n ? s.n === n : s.ids.indexOf(id) !== -1; })[0]; if (!set) return;
    if (!thinkFree(id)) { openThinkLock(set.n); return; }
    setThinkView({mode:'replay', set:set.n, ids:[id], offset:set.ids.indexOf(id), total:set.ids.length, ret:back || null, run:Date.now()}); setScreen('thinkrun');
  }
  /* Retests (js/think-coach.js): one case for a skill, or up to 4 for a Study Plan task. ret = where Back goes afterwards. */
  function startRetest(skill, ret, task){
    if (!task && !thinkRetestLeft(data)) { showLocked('thinkRetests', 'think', 'That’s today’s free retest', 'Come back tomorrow for another one, or upgrade to retest any time.'); return; }
    if (!questionsLeftToday()) { showLocked('questions', 'think', 'That’s today’s ' + FREE.questionsPerDay + ' free questions', 'Come back tomorrow for ' + FREE.questionsPerDay + ' more, or upgrade for unlimited practice.'); return; }
    var l = thinkTaskCases(data, skill, task ? task.n : 1), seen = {}; if (!l.length) { setThinkView({mode:'home', set:null}); setScreen('think'); return; }
    l.forEach(function(c){ if (c.seen) seen[c.id] = 1; });
    if (!task) countWhere('think_retest_start');   /* anonymous daily tally (js/tally.js) */
    setThinkView({mode:'retest', skill:skill, ids:l.map(function(c){ return c.id; }), seen:seen, ret:ret || {mode:'home', set:null}, plan:task ? task.plan : null, run:Date.now()}); setScreen('thinkrun');
  }
  function thinkBack(ret){ if (ret && ret.screen) { go(ret.screen); return; } setThinkView(ret || {mode:'home', set:null}); go('think'); }
  function thinkBackName(ret){ return ret && ret.screen ? {coach:'Mistake Coach', studyplan:'Study plan'}[ret.screen] : {profile:'My thinking profile', week:'My week'}[ret && ret.mode] || 'Think it through'; }
  function thinkDone(){
    var v = thinkView;
    if (v.mode === 'replay') { if (v.ret) thinkBack(v.ret); else { setThinkView({mode:'set', set:v.set}); go('think'); } return; }
    if (v.mode === 'retest') {
      if (v.plan) onPlanTick(v.plan.date, v.plan.key, true);
      setThinkView({mode:'retested', skill:v.skill, ids:v.ids, ret:v.ret, plan:v.plan, run:v.run}); go('think'); return;
    }
    var set = thinkSets().filter(function(s){ return s.n === v.set; })[0];
    if (set && !thinkSpot(set, data).left.length) countWhere('think_set_finish');   /* not when the day's free questions ran out partway */
    setThinkView({mode:'done', set:v.set}); go('think');
  }
  function thinkQuit(){
    if (thinkView.mode === 'replay') { thinkDone(); return; }
    if (thinkView.mode === 'retest') { askLeave(RETEST_LEAVE, function(){ thinkBack(thinkView.ret); }); return; }
    askLeave(THINK_LEAVE, function(){ setThinkView({mode:'home', set:null}); go('think'); });
  }
  function onThinkAnswer(q, rec){
    if (thinkView.mode === 'replay') { setData(function(d){ return thinkRecord(d, Object.assign({}, rec, {rp:1})); }); return; }
    if (thinkView.mode === 'retest') {
      rec = Object.assign({}, rec, {rt:thinkView.skill});
      /* a case seen before can clear the retest, but isn't a first answer: no score, pile or streak. It still uses one of the day's free questions. */
      if (thinkView.seen[q.id]) { countQuestionAnswered(); setData(function(d){ return thinkRecord(d, Object.assign({}, rec, {rp:1})); }); return; }
    }
    onAnswer(q.topic, rec.p === 0, q.id); setData(function(d){ return thinkRecord(d, rec); });
  }
  function onRescueDone(label, answers){
    var c = answers.filter(function(a){ return a.ok; }).length;
    var entry = {label:label, c:c, n:answers.length, date:new Date().toDateString()};
    setData(function(d){ return Object.assign({}, d, {history:[entry].concat(d.history).slice(0, 20)}); });
  }
  function onFinish(answers){
    if (typeof rnjoyCount === 'function') rnjoyCount('quiz_finished');   /* anonymous daily tally (js/tally.js) */
    if (session && session.kind === 'sheet' && typeof rnjoyCount === 'function') rnjoyCount('sheet_quiz_finish');   /* a 10-question set (cheat sheet, care plan or learn page) finished */
    if (session && session.kind === 'sheet' && session.opts && session.opts.more && typeof rnjoyCount === 'function') rnjoyCount('landing_more_finish');   /* started with "Try 10 more" (js/practise.js TryMore) */
    if (session && session.opts && session.opts.try10) countWhere('try10_finish');   /* the set opened by the ?try10 link */
    var c = answers.filter(function(a){ return a.ok; }).length;
    var now = new Date();
    var entry = {label:session.label, c:c, n:answers.length, date:now.toDateString()};
    var teasRec = session.kind === 'teas' && session.exam ? {date:now.toDateString(), day:today(), full:false, secs:{}} : null;
    if (teasRec) teasRec.secs[session.topics[0]] = {c:c, n:answers.length};
    if (session.kind === 'studyplan' && session.opts && session.opts.plan) onPlanTick(session.opts.plan.date, session.opts.plan.key, true);
    if (session.kind === 'track' && session.opts && session.opts.track && !session.opts.practice) onTrackStep(session.opts.track, 'final', true);
    setData(function(d){ return Object.assign({}, d, {history:[entry].concat(d.history).slice(0, 20)}, teasRec ? {teas:Object.assign({}, d.teas, {tests:[teasRec].concat((d.teas || {}).tests || []).slice(0, 50)})} : {}); });
    setResult({answers:answers, label:session.label, kind:session.kind, topics:session.topics, count:session.count, opts:session.opts, exam:session.exam, key:session.key});
    setScreen('results');
  }
  /* Readiness Check and Study Plan */
  function openReadiness(from){ setReadyBack(from || 'home'); go('readiness'); }
  function startReadiness(){ if (!readinessLeft(data)) { showLocked('readinessMore', readyBack === 'home' ? 'home' : 'practise', 'You’ve used your free Readiness Check', 'Your result and its course breakdown stay in Me · Progress. Upgrade to take the check again whenever you like.'); return; } setReadyRun({questions:readinessQuestions(), key:String(Date.now())}); setScreen('readycheck'); }
  function onReadinessDone(answers){
    var c = answers.filter(function(a){ return a.ok; }).length, now = new Date(), by = {};
    answers.forEach(function(a){ var cid = topicCourse(a.topic); if (!cid) return; by[cid] = by[cid] || {c:0, a:0}; by[cid].a++; if (a.ok) by[cid].c++; });
    var rec = {date:now.toDateString(), day:today(), c:c, n:answers.length, pct:pct(c, answers.length), by:by, areas:areaCount(answers)};
    var entry = {label:'Readiness Check', c:c, n:answers.length, date:now.toDateString()};
    var rebuilt = !!data.studyPlan;
    planFinish('check');
    setData(function(d){
      var ts = Object.assign({}, d.topicStats);
      var ss = d.stratStats;
      answers.forEach(function(a){ var cur = ts[a.topic] || {c:0, a:0}; ts[a.topic] = {c:cur.c + (a.ok ? 1 : 0), a:cur.a + 1}; ss = addStrat(ss, a.q, a.ok); });
      var next = Object.assign({}, d, {topicStats:ts, stratStats:ss, history:[entry].concat(d.history).slice(0, 20), readiness:[Object.assign({}, rec, {all:areaTotals(Object.assign({}, d, {topicStats:ts}))})].concat(d.readiness || [])});   /* all: totals by NCLEX area on this day (js/areas.js) */
      answers.forEach(function(a){ if (a.pick != null) next = markAnswer(next, a.q.id, a.ok); });
      if (d.studyPlan) next.studyPlan = newStudyPlan(d.studyPlan);   /* every new check restarts the plan from the new weakest courses */
      return bumpStreak(next, answers.length);
    });
    setReadyRun(null);
    setReadyResult({answers:answers, rec:rec, rebuilt:rebuilt});
    setScreen('readyresults');
  }
  /* exam: a date for the all-courses exam from the check ('' removes it, null leaves exams alone) */
  function onBuildPlan(exam, mins, opts){   /* opts (from My Study Plan's setup): {kind:'nclex'|'school', course} */
    setData(function(d){
      /* changing a plan that's still running keeps its place; after a finished plan, a new one starts today */
      var running = d.studyPlan && studyDays(d).length, sp = newStudyPlan(d.studyPlan, mins);
      if (running) sp.start = d.studyPlan.start || sp.start; else sp.since = sp.start;
      var next = Object.assign({}, d, {studyPlan:sp});
      /* NCLEX-RN or NCLEX-PN: the app's one program setting follows the choice (js/semester.js); an RN semester already picked stays */
      if (opts && opts.prog) {
        var sem = d.semester && d.semester.sem, isPn = sem === 'pn' || sem === 'pnclex';
        if (!sem || isPn !== (opts.prog === 'pn')) next.semester = cleanSemester({sem:opts.prog === 'pn' ? 'pnclex' : 'nclex', courses:[]});
      }
      if (exam != null) {
        var list = examList(d), had = list.filter(function(x){ return x.id === PLAN_EXAM_ID; })[0];
        list = list.filter(function(x){ return x.id !== PLAN_EXAM_ID; });
        var named = opts ? {kind:opts.kind, course:opts.course || 'all', name:opts.kind === 'nclex' ? (opts.prog === 'pn' ? 'NCLEX-PN' : 'NCLEX-RN') : (planCourse(opts.course) && opts.course !== 'all' ? planCourse(opts.course).name + ' exam' : 'School exam')} : {};
        if (exam) list = list.concat([Object.assign({name:'My exam', course:'all'}, had || {}, named, {id:PLAN_EXAM_ID, date:exam})]);
        if (had || exam) next.exams = list;
      }
      return next;
    });
    if (!data.studyPlan) planCount('study_plan_created');
    setReadyResult(function(r){ return r ? Object.assign({}, r, {rebuilt:false}) : r; });
    openPlan(planBack);
  }
  function onPlanTick(date, key, on){
    var was = !!(((data.studyPlan || {}).done || {})[date] || {})[key];
    if (on && !was && data.studyPlan) planCount('study_plan_task');
    setData(function(d){ return planTick(d, date, key, on); });
  }
  /* Something in today's plan was finished (here or anywhere in the app): its task is checked off. */
  function planFinish(kind, id){ var k = planOpenKey(dataRef.current, kind, id); if (k) onPlanTick(today(), k, true); }
  function onPlanCatchUp(){ planCount('study_plan_catchup'); setData(function(d){ return planCatchUp(d).d; }); }
  function onPlanLetGo(){ setData(planLetGo); }
  /* Opens a task's screen; Back returns to the plan. Cards, reads and drills are checked off when opened; quizzes, cases, checks and
   * exams when they are finished (planFinish). */
  function startPlanItem(date, it){
    if (!/^(quiz|case|ngn|check|px|think)$/.test(it.kind)) onPlanTick(date, it.key, true);
    if (it.kind === 'cards') startCards(it.topic, 'studyplan');
    else if (it.kind === 'quiz') startQuiz('studyplan', it.topics, 'Study plan · ' + it.sub, it.count, {plan:{date:date, key:it.key}, pile:it.pile ? 'learning' : undefined});
    else if (it.kind === 'case') openCase(it.caseId, 'studyplan');
    else if (it.kind === 'ngn') { setNgnOpen({id:it.ngnId, run:Date.now()}); setScreen('ngn'); }
    else if (it.kind === 'think') startRetest(it.skill, {screen:'studyplan'}, {n:Math.max(1, it.n - thinkTaskDone(data, it.skill)), plan:{date:date, key:it.key}});
    else if (it.kind === 'arcade') go('arcade');
    else if (it.kind === 'check') openReadiness('studyplan');
    else if (it.kind === 'eli5') { setEli5View(function(v){ return {id:it.eli5Id, back:'studyplan', run:v.run + 1}; }); go('eli5'); }
    else if (it.kind === 'cheat') { setCheatView({open:it.cheatId, back:'studyplan'}); go('cheats'); }
    else if (it.kind === 'prio') { setPrioView(function(v){ return {set:(PRIO_BY[it.prioId] || {}).set || null, id:it.prioId, run:(v.run || 0) + 1}; }); go('priority'); }
    else if (it.kind === 'px') openPractice();
  }
  /* TEAS Prep */
  function openTeas(from){ setTeasBack(from === 'practise' || from === 'learn' ? from : 'home'); setTeasView({view:'home'}); go('teas'); }
  function onTeasTestDone(res){
    var now = new Date(), secs = {}, c = 0, n = 0;
    Object.keys(res).forEach(function(k){ var sc = teasScore(res[k]); secs[k] = sc; c += sc.c; n += sc.n; });
    var rec = {date:now.toDateString(), day:today(), full:true, secs:secs};
    setData(function(d){ return bumpStreak(Object.assign({}, d, {history:[{label:'TEAS practice test', c:c, n:n, date:now.toDateString()}].concat(d.history).slice(0, 20)},
      {teas:Object.assign({}, d.teas, {tests:[rec].concat((d.teas || {}).tests || []).slice(0, 50)})}), n); });
  }
  function onTeasCard(id, got){
    setData(function(d){ var t = Object.assign({mastered:{}, tests:[]}, d.teas), m = Object.assign({}, t.mastered); if (got) m[id] = true; else delete m[id]; return bumpStreak(Object.assign({}, knowMark(d, id, got), {teas:Object.assign({}, t, {mastered:m})}), 1); });
  }
  /* Reset progress (Me › Settings › Your data): kind is all, course, cards or px. What each erases is in applyReset (js/core.js).
   * The reset is recorded in d.resets and the account gets this copy at the next sync, so the old progress doesn't come back. */
  function resetProgress(kind, courseId){
    var r = {id:'r' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), kind:kind, at:Date.now()};
    if (kind === 'course') r.course = courseId;
    setData(function(d){ var n = applyReset(d, r); return Object.assign({}, n, {resets:[r].concat(d.resets || []).slice(0, RESET_KEEP_N)}); });
    if (typeof Sync !== 'undefined') Sync.markReplace();
  }
  function toggleFav(type, id){
    setData(function(d){
      var k = FAV_TYPE[type], f = Object.assign({}, d.favs), m = Object.assign({}, f[k]);
      if (m[id]) delete m[id]; else m[id] = Date.now();
      f[k] = m;
      return Object.assign({}, d, {favs:f});
    });
  }
  function openCards(ids, from){ setOpened({cards:ids, from:from, run:Date.now()}); setScreen('item'); }
  function openCrash(n, back, pass){ setCrashStart(function(c){ return {n:n == null ? null : n, back:back || 'simulate', pass:pass ? n : null, run:c.run + 1}; }); go('crash'); }
  function openUnit(id){ setCourse('c-found'); setUnitView(function(v){ return {id:id || null, sub:null, run:v.run + 1}; }); go('units'); }
  function openTracks(back, id){ setTrackView(function(v){ return {id:id || null, back:back || v.back, sub:null, listed:false, run:v.run + 1}; }); go('tracks'); }
  /* Topic Tracks: check a step on or off (the day it was done is saved) */
  function onTrackStep(id, k, on){
    setData(function(d){
      var all = Object.assign({}, d.tracks || {}), p = Object.assign({}, all[id] || {});
      if (on) { if (!p[k]) p[k] = today(); } else delete p[k];
      all[id] = p; if (!Object.keys(p).length) delete all[id];
      return Object.assign({}, d, {tracks:all});
    });
  }
  function openCase(id, from){ setOpened({caseId:id, from:from, run:Date.now()}); setScreen('item'); }
  function openQuestions(ids, kind, label){ startQuiz(kind, ids, label); }
  /* RNJoy Practice NCLEX: the exam in progress is saved after every answer (and synced), with the answer counted in Results and the streak.
   * Exam questions don't count toward the Free plan's 20 a day. */
  /* Survival Guide tips: open the screen a guide points to (data/survival.js tip.go) */
  function openGuideLink(to){
    if (to === 'prep') { setPrepView({view:'home'}); go('prep'); }
    else if (to === 'careplans') { setCareView({id:null}); go('careplans'); }
    else if (to === 'pxexam') openPractice();
    else if (to === 'studyplan') openPlan('home');
    else go(to);
  }
  function openPractice(){ setPxView(data.pxRun ? {view:'run'} : {view:'home'}); go('pxexam'); }
  function onPxRun(r){ setData(function(d){ return Object.assign({}, d, {pxRun:r}); }); }
  function onPxAnswer(r, q, s){
    var ok = s >= 1;
    setData(function(d){
      var ts = Object.assign({}, d.topicStats), cur = ts[q.topic] || {c:0, a:0};
      ts[q.topic] = {c:cur.c + (ok ? 1 : 0), a:cur.a + 1};
      return bumpStreak(markAnswer(Object.assign({}, d, {pxRun:r, topicStats:ts, stratStats:addStrat(d.stratStats, q, ok)}), q.id, ok), 1);
    });
  }
  function onPxFinish(rec){
    if (rec.n) planFinish('px');
    var entry = {label:'RNJoy Practice NCLEX', c:Math.round(rec.items.reduce(function(t, p){ return t + p[1]; }, 0)), n:rec.n, date:new Date().toDateString()};
    setData(function(d){
      if (!rec.n) return Object.assign({}, d, {pxRun:null});   /* ended before answering anything: nothing to keep */
      var dn = Object.assign({}, d.pxDone || {}); dn[rec.id] = true;
      return Object.assign({}, d, {pxDone:dn, pxRun:null, pxExams:[rec].concat((d.pxExams || []).filter(function(x){ return x.id !== rec.id; })).slice(0, 100), history:[entry].concat(d.history).slice(0, 20)});
    });
  }
  function onExitRun(r){ setData(function(d){ return Object.assign({}, d, {exitRun:r}); }); }
  function onExitDone(examId, rec, per){
    setData(function(d){
      var res = Object.assign({}, d.exitResults || {}); res[examId] = [rec].concat(res[examId] || []).slice(0, 5);
      var ts = Object.assign({}, d.topicStats);
      per.forEach(function(p){ var cur = ts[p.topic] || {c:0, a:0}; ts[p.topic] = {c:cur.c + (p.ok ? 1 : 0), a:cur.a + 1}; });
      var next = Object.assign({}, d, {exitRun:null, exitResults:res, topicStats:ts});
      per.forEach(function(p){ if (p.id) next = knowMark(next, p.id, p.ok); });   /* answered questions only */
      return bumpStreak(next, per.length);
    });
  }
  function onCareer(patch){ setData(function(d){ return Object.assign({}, d, {career:Object.assign({}, d.career || {}, patch)}); }); }
  function onExams(l){ if (!data.studyPlan) planCount('study_plan_created'); setData(function(d){ return Object.assign({}, d, {exams:l, studyPlan:d.studyPlan || newStudyPlan(null)}); }); }   /* adding an exam starts the plan */
  function onPrepSave(sheet){ setData(function(d){ return Object.assign({}, d, {prepSheets:[Object.assign({saved:new Date().toLocaleDateString(undefined, {day:'numeric', month:'short', year:'numeric'})}, sheet)].concat(d.prepSheets || []).slice(0, PREP_MAX_SAVED)}); }); }
  /* Mistake Coach: one reason per question per quiz or exam attempt; tapping the same reason again removes it. */
  function onMistake(key, reason, topic){
    setData(function(d){
      var list = (d.mistakes || []).filter(function(x){ return x.k !== key; });
      if (reason) list = [{k:key, r:reason, topic:topic, d:today()}].concat(list).slice(0, MISTAKE_MAX);
      return Object.assign({}, d, {mistakes:list});
    });
  }
  function setTheme(t){ setData(function(d){ return Object.assign({}, d, {theme:t}); }); }
  function setSemester(v){ setData(function(d){ return Object.assign({}, d, {semester:cleanSemester(v)}); }); }
  function setCoachOn(on){ setData(function(d){ return Object.assign({}, d, {coachOff:!on}); }); }
  function onPrepDelete(id){ setData(function(d){ return Object.assign({}, d, {prepSheets:(d.prepSheets || []).filter(function(s){ return s.id !== id; })}); }); }
  function openPlan(from){ setPlanBack(from === 'me' ? 'me' : 'home'); go('studyplan'); }
  function onIntlGot(id){ setData(function(d){ var m = Object.assign({}, d.intlMastered || {}); m[id] = true; return bumpStreak(Object.assign({}, d, {intlMastered:m}), 1); }); }
  function onIntlReview(id){ setData(function(d){ var m = Object.assign({}, d.intlMastered || {}); delete m[id]; return bumpStreak(Object.assign({}, d, {intlMastered:m}), 1); }); }
  function onFamilyDone(){ setData(function(d){ return bumpStreak(d); }); }
  function onStoryDone(id, score, run){   /* run: the latest play of a story chapter (flags carry forward to later chapters) */
    setData(function(d){
      var b = Object.assign({}, d.storyBest || {});
      b[id] = Math.max(b[id] == null ? 0 : b[id], score);
      var l = Object.assign({}, d.storyLast || {});
      if (run) l[id] = run;
      return bumpStreak(Object.assign({}, d, {storyBest:b, storyLast:l}));
    });
  }
  function onShiftDone(id, score){
    setData(function(d){
      var b = Object.assign({}, d.shiftBest || {});
      b[id] = Math.max(b[id] == null ? 0 : b[id], score);
      return bumpStreak(Object.assign({}, d, {shiftBest:b}));
    });
  }
  function onArcadeDone(level, score, correct){
    setData(function(d){
      var b = Object.assign({}, d.arcadeBest || {});
      b[level] = Math.max(b[level] || 0, score);
      var cl = Object.assign({}, d.arcadeCleared || {});
      if (correct >= 7) cl[level] = true;
      return bumpStreak(Object.assign({}, d, {arcadeBest:b, arcadeCleared:cl}));
    });
  }
  function onDoseAnswer(type, ok){
    setData(function(d){ var dp = Object.assign({}, d.dosePrac || {}); dp[type] = pracNext(dp[type], ok); return bumpStreak(Object.assign({}, d, {dosePrac:dp})); });
  }
  function onDoseLessonDone(id){
    setData(function(d){ if ((d.doseLessons || {})[id]) return d; var dl = Object.assign({}, d.doseLessons || {}); dl[id] = true; return bumpStreak(Object.assign({}, d, {doseLessons:dl})); });
  }
  /* Lessons finished before checkmarks were synced were kept on this device only: move them into progress once. */
  useEffect(function(){ var old = doseDoneOld(); if (Object.keys(old).length) { setData(function(d){ return Object.assign({}, d, {doseLessons:Object.assign({}, old, d.doseLessons || {})}); }); clearDoseDoneOld(); } }, []);
  function onLessonPos(id, pos, done){
    setData(function(d){
      var ls = Object.assign({}, d.lessons || {}), was = ls[id] || {};
      if (was.pos === pos && (was.done || !done)) return d;
      ls[id] = Object.assign({}, was, {pos:pos, at:Date.now()}, done ? {done:true} : {});
      return done && !was.done ? bumpStreak(Object.assign({}, d, {lessons:ls})) : Object.assign({}, d, {lessons:ls});
    });
  }
  function onLessonScore(id, n){ setData(function(d){ var ls = Object.assign({}, d.lessons || {}); ls[id] = Object.assign({}, ls[id] || {}, {score:n}); return Object.assign({}, d, {lessons:ls}); }); }
  function openLessons(back){ setLessonView(function(v){ return {id:null, back:back || v.back, autostart:false, run:v.run + 1}; }); go('lessons'); }
  function openLesson(id, autostart, back){ setLessonView(function(v){ return {id:id, back:back || v.back, autostart:!!autostart, run:v.run + 1}; }); go('lessons'); }
  function addReport(r){ setData(function(d){ return Object.assign({}, d, {reports:[r].concat(d.reports || []).slice(0, 200)}); }); }
  function removeReport(id){ setData(function(d){ return Object.assign({}, d, {reports:(d.reports || []).filter(function(r){ return r.id !== id; })}); }); }
  var nt0 = useState(function(){ return !appPrefs().noticeSeen; }); var showNotice = nt0[0], setShowNotice = nt0[1];   /* first-open notice */
  /* First-time app tour (js/tour.js): once, on Home, right after the first sign-up or log-in on this device. It waits until
   * nothing else is on screen (first-open notice, badge celebration, the 2-device check, a password reset). Me › Show app tour replays it. */
  var tro = useState(false); var tourOn = tro[0], setTourOn = tro[1];
  useEffect(function(){
    if (tourOn || screen !== 'home' || showNotice || leaving || celebrate.length) return;
    if (!acctNow.session || acctNow.deviceGate || acctNow.recovery || !tourPending()) return;
    var t = setTimeout(function(){ if (tourPending()) setTourOn(true); }, 700);
    return function(){ clearTimeout(t); };
  }, [tourOn, screen, showNotice, leaving, celebrate.length, acctNow.session, acctNow.deviceGate, acctNow.recovery]);
  /* app.html?quiz=<key>: "Try 10 free questions" under a cheat sheet (cheat.html, or the landing page once it is opened in a real
   * browser). Read once and removed from the address. No account is needed (the Free plan works without one). It waits for the
   * 2-device check, and for a Premium account's content to arrive (at most 10 seconds), so the set uses the right plan. */
  /* app.html?try10 (the link for ads and boosted posts; also /?try10, index.html): the same 10 questions as the landing page's main button. They start with
   * nothing to tap first: the first-open notice waits until the student leaves the set, its results and the sign-up form. */
  var sheetLink = useRef(null), try10 = useRef(false);
  if (sheetLink.current === null) {
    sheetLink.current = '';
    try {
      if (/[?&]try10(=|&|$)/i.test(location.search)) {
        sheetLink.current = TRY10_KEY; try10.current = true;
        history.replaceState(history.state, '', location.pathname + location.search.replace(/([?&])(try10|quiz)(=[^&]*)?(?=&|$)/gi, '$1').replace(/&{2,}/g, '&').replace('?&', '?').replace(/[?&]$/, '') + location.hash);
      }
      var qm = /[?&]quiz=([a-z0-9-]+)/i.exec(location.search);
      if (qm) {
        sheetLink.current = qm[1].toLowerCase();
        var rest = location.search.replace(/([?&])quiz=[^&]*&?/i, '$1').replace(/[?&]$/, '');
        history.replaceState(history.state, '', location.pathname + rest + location.hash);
      }
    } catch (err) {}
  }
  useEffect(function(){
    var key = sheetLink.current;
    if (!key) return;
    if (acctNow.session && acctNow.deviceGate) return;   /* still checking this device in (or the 2-device screen is up) */
    var started = Date.now(), t = null, gone = false;
    function tryStart(){
      var plan = Account.plan(), waiting = (plan === 'premium' || plan === 'lifetime') && !isPremium() && Date.now() - started < 10000;
      if (waiting) { t = setTimeout(tryStart, 300); return; }
      if (!textReady() && !(key === TRY10_KEY && !isPremium())) { RNJOY_TEXT.wait(function(){ if (!gone) tryStart(); }); return; }   /* only the ?try10 set comes whole with the app */
      sheetLink.current = '';
      if (typeof cheatQuizByKey === 'function' && cheatQuizByKey(key)) { if (try10.current && !LinkKeep.again() && typeof rnjoyTry10 === 'function') rnjoyTry10(); startQuiz('sheet', [key], null, 10, try10.current ? {try10:true} : undefined); }
    }
    tryStart();
    return function(){ gone = true; if (t) clearTimeout(t); };
  }, [acctNow.session, acctNow.deviceGate]);
  if (try10.current && !sheetLink.current && !/^(home|quiz|results|account)$/.test(screen)) try10.current = false;
  var try10Set = try10.current && (!!sheetLink.current || screen === 'quiz');   /* a badge earned earlier waits until the set is done */
  var noticeUp = showNotice && !(try10.current && (sheetLink.current || screen !== 'home'));
  /* "Start 10 questions": a 10-question mixed set through the usual quiz, so the Free plan rules apply exactly as everywhere else. */
  function startTourQuiz(){ setTourOn(false); setNavTap(function(x){ return x + 1; }); startQuiz('custom', [], 'Mixed quiz', 10); }
  function openDives(back){ setDiveView(function(v){ return {id:null, back:back || v.back, run:v.run + 1}; }); go('dives'); }
  function openDive(id, back){ setDiveView(function(v){ return {id:id, back:back || v.back, run:v.run + 1}; }); go('dives'); }
  function openEli5(back){ setEli5View(function(v){ return {id:null, back:back || v.back, run:v.run + 1}; }); go('eli5'); }
  function openEli5Topic(id){ setEli5View(function(v){ return {id:id, back:v.back, run:v.run + 1}; }); go('eli5'); }
  function openDoseLesson(id){
    var n = DOSE_LESSONS.map(function(L){ return L.id; }).indexOf(id) + 1;
    if (!doseLessonFree(n)) { showLocked('doseLessons', 'dosemath'); return; }
    setDoseView(function(v){ return {id:id, run:v.run + 1}; }); go('dosemath'); try { window.scrollTo(0, 0); } catch (err) {}
  }
  function openDose(type){ setArcadeStart({practice:true, focus:type || null, run:arcadeStart.run + 1}); go('arcade'); }
  function onNgnDone(id, pct){
    planFinish('ngn', id);
    setData(function(d){
      var b = Object.assign({}, d.ngnBest || {});
      b[id] = Math.max(b[id] == null ? 0 : b[id], pct);
      return bumpStreak(Object.assign({}, d, {ngnBest:b}));
    });
  }
  function onCaseDone(id, score){
    planFinish('case', id);
    setData(function(d){
      var b = Object.assign({}, d.simBest || {});
      b[id] = Math.max(b[id] || 0, score);
      return bumpStreak(Object.assign({}, d, {simBest:b}));
    });
  }

  var body;
  var openExit = function(){ setExitView({view:'home'}); go('exit'); };
  var openProgram = function(){ setProgView({view:'home', run:0}); go('program'); };
  var openCareer = function(){ setCareerView({view:'home'}); go('career'); };
  var QUIZ_BACK = {pile:'piles', sheet:'cheats', mytopics:'mytopics', body:'bodymap', program:'program', favorites:'favorites', search:'home', custom:'builder', readiness:'readiness', track:'tracks', unit:'units', prep:'prep', coach:'coach', coachq:'coach', studyplan:'studyplan', h2t:'h2t', teas:'teas', strategy:'strategies', dive:'dives', eli5:'eli5', area:'scores', pxcat:'pxexam', pxmiss:'pxexam'};
  if (screen === 'learn') body = e(StudyHome, {data:data, go:go, courseId:studyAt, setCourseId:setStudyAt, openDives:function(){ openDives('learn'); }, openEli5:function(){ openEli5('learn'); }, openTracks:function(id){ openTracks('learn', id); }, openTips:function(){ setTipsView({course:null, open:null, back:'learn'}); go('tips'); }, openCheats:function(){ setCheatView({open:null, back:'learn'}); go('cheats'); }, openSurvival:function(){ setGuideView({open:null, back:'learn'}); go('survival'); }, openLessons:function(){ openLessons('learn'); }, openH2t:function(){ setH2tView({mode:'guide', ticks:h2tView.ticks}); go('h2t'); }, startCards:startCards, openProgram:openProgram, openCourse:function(id){ setCourse(id); go('course'); }, startReview:function(){ startReview('learn'); }, openTeas:function(){ openTeas('learn'); }, onRescue:function(){ go('rescue'); }});
  else if (screen === 'strategies') body = e(StrategyGuide, {data:data, go:go, startQuiz:startQuiz});
  else if (screen === 'course') body = e(LearnHome, {data:data, go:go, startCards:startCards, course:course, setCourse:setCourse, openUnit:openUnit});
  else if (screen === 'units') body = e(UnitsScreen, {data:data, go:go, view:unitView, setView:setUnitView, startQuiz:startQuiz, startCards:function(id){ startCards(id, 'units'); },
    openLesson:function(id){ openLesson(id, false, 'audio'); }, onGot:onGot, onReview:onReview, onRate:onRate});
  else if (screen === 'flash') {
    var fbName = {course:'View all', units:'Study by unit', readyresults:'Readiness Check', scores:'Results', results:'Results', prep:'Prep sheet', coach:'Mistake Coach', studyplan:'Study plan', careplans:'Care plan', pxexam:'Practice NCLEX', mytopics:'My exam topics', think:'My week'}[flashBack] || 'Study';
    body = e(Flashcards, {key:deck + '-' + flashBack, deckId:deck, backLabel:fbName, doneLabel:'Back to ' + fbName, onExit:function(){ go(flashBack); }, onGot:onGot, onReview:onReview, onRate:onRate, srs:data.srs});
  }
  else if (screen === 'review' && reviewRun) {
    var rvName = {learn:'Study', piles:'My piles'}[reviewRun.from] || 'Home';
    body = e(Flashcards, {key:'review-' + reviewRun.run, deckId:'review', cards:reviewRun.cards, keepOrder:true, title:reviewRun.title || 'Daily review', backLabel:rvName, doneLabel:'Back to ' + rvName,
      onExit:function(){ go(reviewRun.from); }, onGot:onGot, onReview:onReview, onRate:onRate, srs:data.srs});
  }
  else if (screen === 'practise') body = e(PractiseHome, {openThink:function(){ setThinkView({mode:'home', set:null}); go('think'); }, openPiles:function(){ openPiles('practise'); }, data:data, go:go, openDoseLessons:function(){ setDoseView(function(v){ return {id:null, run:v.run}; }); go('dosemath'); }, openExit:openExit, openReadiness:function(){ openReadiness('practise'); }, openTeas:function(){ openTeas('practise'); }, openPriority:function(){ setPrioView({set:null, id:null, run:prioView.run}); go('priority'); }});
  else if ((screen === 'think' || screen === 'thinkrun') && thinkShut(screen, thinkView)) body = e(ThinkLocked, {key:'think-locked-' + thinkView.run, run:thinkView.run, unlock:function(){ showLocked('thinkCases', 'think', PREMIUM_FEATURES.thinkCases.name); }, back:function(){ setThinkView({mode:'home', set:null}); go('think'); }});
  else if (screen === 'thinkrun' && thinkView.ids) body = e(ThinkGate, {key:'think-' + thinkView.run, go:go, render:function(){
    var rt = thinkView.mode === 'retest', rp = thinkView.mode === 'replay';
    return e(ThinkRun, {key:'think-' + thinkView.run, list:thinkView.ids.map(function(id){ return THINK.filter(function(x){ return x.id === id; })[0]; }).filter(Boolean), offset:rt ? 0 : thinkView.offset, total:rt ? thinkView.ids.length : thinkView.total,
      replay:rp ? thinkView.ret ? 'my week' : 'set ' + thinkView.set : '', retest:rt, seen:thinkView.seen, onAnswer:onThinkAnswer, canGoOn:function(){ return questionsLeftToday() > 0; }, onFinish:thinkDone, onExit:thinkQuit});
  }});
  else if (screen === 'think' && thinkView.mode === 'retested') body = e(ThinkRetested, {key:'retested-' + thinkView.run, data:data, go:go, view:thinkView, back:function(){ thinkBack(thinkView.ret); }, backLabel:thinkBackName(thinkView.ret), retest:function(k){ startRetest(k, thinkView.ret); }});
  else if (screen === 'think' && thinkView.mode === 'profile') body = e(ThinkProfile, {key:'thinkprofile', data:data, back:function(){ thinkBack(thinkView.ret); }, backLabel:thinkBackName(thinkView.ret), start:startThink, retest:function(k){ startRetest(k, thinkView); }, openWeek:function(){ setThinkView({mode:'week', ret:thinkView}); }});
  else if (screen === 'think' && thinkView.mode === 'week') body = e(ThinkWeek, {key:'thinkweek', data:data, view:thinkView, setView:setThinkView, back:function(){ thinkBack(thinkView.ret); }, backLabel:thinkBackName(thinkView.ret), startCards:startCards, replay:function(id){ replayThink(0, id, thinkView); }, retest:function(k){ startRetest(k, thinkView); }});
  else if (screen === 'think' || screen === 'thinkrun') body = e(ThinkGate, {key:'think-home', go:go, render:function(){ return e(ThinkHome, {key:'think-' + thinkView.mode, data:data, go:go, view:thinkView, setView:setThinkView, start:startThink, replay:replayThink, retest:function(k){ startRetest(k); }, openProfile:function(){ setThinkView({mode:'profile', ret:{mode:'home', set:null}}); }, openWeek:function(){ setThinkView({mode:'week', ret:{mode:'home', set:null}}); }}); }});
  else if (screen === 'priority') body = e(PriorityScreen, {data:data, go:go, view:prioView, setView:setPrioView, onDone:onPrioDone});
  else if (screen === 'mytopics') body = e(MyTopics, {data:data, go:go, startQuiz:startQuiz, setMyTopics:setMyTopics, startCards:startCards, openEli5Topic:function(id){ setEli5View(function(v){ return {id:id, back:'mytopics', run:v.run + 1}; }); go('eli5'); }});
  else if (screen === 'builder') body = e(QuizBuilder, {data:data, go:go, builder:builder, setBuilder:setBuilder, startQuiz:startQuiz});
  else if (screen === 'readiness') body = e(Readiness, {data:data, go:go, back:readyBack, onStart:startReadiness});
  else if (screen === 'readycheck' && readyRun) body = e(ReadinessRun, {key:readyRun.key, questions:readyRun.questions, onDone:onReadinessDone, onQuit:function(){ askLeave(READY_LEAVE, function(){ setReadyRun(null); go('readiness'); }); }});
  else if (screen === 'readyresults' && readyResult) body = e(ReadinessResults, {data:data, go:go, result:readyResult, startQuiz:startQuiz, startCards:startCards, onBuild:onBuildPlan, openPlan:function(){ openPlan(planBack); }});
  else if (screen === 'studyplan') body = e(StudyPlan, {data:data, go:go, back:planBack, onBuild:onBuildPlan, onExams:onExams, onTick:onPlanTick, onStart:startPlanItem, onCatchUp:onPlanCatchUp, onLetGo:onPlanLetGo, openCheck:function(){ openReadiness('studyplan'); }});
  else if (screen === 'piles') body = e(MyPiles, {data:data, go:go, back:pilesBack, startPile:startPile, startPileCards:startPileCards});
  else if (screen === 'scores') body = e(Scores, {openPiles:function(){ openPiles('scores'); }, data:data, go:go, startQuiz:startQuiz, startCards:startCards, openExit:openExit});
  else if (screen === 'quiz' && session && session.exam) body = e(ExamQuiz, {key:session.key, session:session, onAnswer:onAnswer, onFinish:onFinish, onExit:function(){ go(QUIZ_BACK[session.kind] || 'practise'); }});
  else if (screen === 'quiz' && session) body = e(Quiz, {key:session.key, session:session, onAnswer:onAnswer, onFinish:onFinish, onExit:function(){ askLeave(QUIZ_LEAVE, function(){ go(QUIZ_BACK[session.kind] || 'practise', session.kind === 'search'); }); }});
  else if (screen === 'results' && result && result.exam) body = e(ExamQuizResults, {result:result, go:go, startQuiz:startQuiz, startCards:startCards});
  else if (screen === 'results' && result) body = e(Results, {onOffer:setOfferUp, result:result, pileLeft:result.kind === 'pile' && pileDraw(data, result.topics, 1, (result.opts || {}).pile).length && questionsLeftToday() > 0, go:go, startQuiz:startQuiz, startCards:startCards});
  else if (screen === 'resetdata') body = e(ResetScreen, {data:data, go:go, onReset:resetProgress});
  else if (screen === 'progress') body = e(Progress, {openPiles:function(){ openPiles('progress'); }, data:data, go:go, course:course, setCourse:setCourse, openCheck:function(){ openReadiness('home'); }, openTeas:function(){ openTeas('home'); }, openGuide:function(){ go('strategies'); }, openDose:openDose, openLesson:function(id){ openLesson(id, false, 'progress'); }, openLessons:function(){ openLessons('progress'); }, openDive:function(id){ openDive(id, 'progress'); }, openDives:function(){ openDives('progress'); }, startQuiz:startQuiz});
  else if (screen === 'reports') body = e(ReportsScreen, {data:data, go:go, remove:removeReport});
  else if (screen === 'backup') body = e(BackupScreen, {data:data, go:go, replaceData:function(d){ setData(d); Sync.markReplace(); }});
  else if (screen === 'account') body = e(AccountScreen, {go:go, start:accountStart, covered:showNotice, onSkip:skipAccount});
  else if (screen === 'about') body = e(AboutScreen, {go:go});
  else if (screen === 'me') body = e(MeHome, {data:data, go:go, setGoal:setGoal, openAccount:function(start){ openAccount(typeof start === 'string' ? start : null); }, openTour:function(){ setTourOn(true); }, openPlan:function(){ openPlan('me'); }, openCareer:openCareer, setCoachOn:setCoachOn, setTheme:setTheme, setNewPerDay:setNewPerDay, setSemester:setSemester, onBoost:function(b){ setData(function(d){ return Object.assign({}, d, {boost:b}); }); }});
  else if (screen === 'coach') body = e(MistakeCoach, {data:data, go:go, startQuiz:startQuiz, startCards:startCards, setCoachOn:setCoachOn, thinkRetest:function(k){ startRetest(k, {screen:'coach'}); }, openThinkProfile:function(){ setThinkView({mode:'profile', ret:{screen:'coach'}}); go('think'); }});
  else if (screen === 'simulate') body = e(Simulate, {data:data, go:go, onCaseDone:onCaseDone, onShiftDone:onShiftDone, onStoryDone:onStoryDone, openCards:function(ids){ openCards(ids, 'story'); }, openDive:function(id){ openDive(id, 'simulate'); }, startQuiz:startQuiz, openPrep:function(){ setPrepView({view:'home'}); go('prep'); }, openCarePlans:function(){ setCareView({id:null}); go('careplans'); }, openCrash:function(){ openCrash(null, 'simulate'); }, openPractice:openPractice});
  else if (screen === 'pxexam') body = e(PracticeNclex, {data:data, go:go, view:pxView, setView:setPxView, onRun:onPxRun, onAnswer:onPxAnswer, onFinish:onPxFinish, startQuiz:startQuiz, startCards:startCards,
    open:{eli5:function(id){ setEli5View(function(v){ return {id:id, back:'pxexam', run:v.run + 1}; }); go('eli5'); }, track:function(id){ openTracks('pxexam', id); },
      lesson:function(id){ openLesson(id, false, 'pxexam'); }, dive:function(id){ openDive(id, 'pxexam'); }, dose:function(){ openDose(); },
      doseLessons:function(){ setDoseView(function(v){ return {id:null, run:v.run}; }); go('dosemath'); }}});
  else if (screen === 'crash') body = e(CrashMode, {key:'crash-' + crashStart.run, start:crashStart.n, pass:crashStart.pass, backLabel:crashStart.back === 'home' ? 'Home' : crashStart.back === 'tracks' ? 'Topic Track' : 'Simulate', onExit:function(){ go(crashStart.back); }});
  else if (screen === 'prep') body = e(PrepBuddy, {data:data, go:go, view:prepView, setView:setPrepView, onSave:onPrepSave, onDelete:onPrepDelete, startQuiz:startQuiz, openCards:openCards, startCards:startCards});
  else if (screen === 'document') body = e(Documentation, {go:go, onDetectivePerfect:function(){ setData(function(d){ return d.detectivePerfect ? d : Object.assign({}, d, {detectivePerfect:true}); }); }});
  else if (screen === 'grow') body = e(Grow, {data:data, go:go, onFamilyDone:onFamilyDone, onIntlGot:onIntlGot, onIntlReview:onIntlReview});
  else if (screen === 'ngn') body = e(NgnHome, {key:ngnOpen ? 'ngn-' + ngnOpen.run : 'ngn', data:data, go:go, onNgnDone:onNgnDone, open:ngnOpen, onBack:ngnOpen ? function(){ go('studyplan'); } : null});
  else if (screen === 'dosemath') body = doseView.id
    ? e(DoseLesson, {key:doseView.id + '-' + doseView.run, id:doseView.id, onDone:onDoseLessonDone, open:openDoseLesson, openDose:openDose, onExit:function(){ setDoseView(function(v){ return {id:null, run:v.run}; }); }})
    : e(DoseLessonsHome, {done:data.doseLessons || {}, go:go, open:openDoseLesson});
  else if (screen === 'arcade') body = e(Arcade, {key:'arc' + arcadeStart.run, data:data, go:go, onArcadeDone:onArcadeDone, onDoseAnswer:onDoseAnswer, start:arcadeStart});
  else if (screen === 'bodymap') body = e(BodyMap, {go:go, startBodyQuiz:function(id){ startQuiz('body', [id]); }});
  else if (screen === 'program') body = e(MyProgram, {data:data, go:go, view:progView, setView:setProgView, onSemester:setSemester, startQuiz:startQuiz, onGot:onGot, onReview:onReview, onRate:onRate, srs:data.srs, onCaseDone:onCaseDone, onNgnDone:onNgnDone});
  else if (screen === 'career') body = e(Career, {data:data, go:go, view:careerView, setView:setCareerView, onCareer:onCareer});
  else if (screen === 'exit') body = e(ExitPrep, {data:data, go:go, view:exitView, setView:setExitView, onRun:onExitRun, onDone:onExitDone, startCards:startCards, startQuiz:startQuiz});
  else if (screen === 'favorites') body = e(Favorites, {data:data, go:go, openCards:openCards, openCase:openCase, openQuestions:openQuestions});
  else if (screen === 'item' && opened && opened.cards) {
    var back = {favorites:'favorites', prep:'prep', dives:'dives', story:'simulate', eli5:'eli5'}[opened.from] || 'home', backName = {favorites:'Favorites', prep:'Prep sheet', dives:'Deep dive', simulate:'Patients You Follow', eli5:'Explain It'}[back] || 'Search';
    body = e(Flashcards, {key:'item-' + opened.run, deckId:'item', cards:opened.cards.map(function(id){ return favItem('card', id); }).filter(Boolean), lockBack:back,
      title:opened.cards.length > 1 ? 'Favorites' : 'Flashcard', backLabel:backName, doneLabel:'Back to ' + backName, onExit:function(){ go(back, true); }, onGot:onGot, onReview:onReview, onRate:onRate, srs:data.srs});
  }
  else if (screen === 'item' && opened && CASE[opened.caseId] && !caseFree(opened.caseId)) body = e(LockedScreen, {feature:'sims', back:{favorites:'favorites', studyplan:'studyplan', careplans:'careplans'}[opened.from] || 'home', title:'This patient case is Premium', text:'On the Free plan you get one patient case in each course, and every Foundations case.', go:go});
  else if (screen === 'item' && opened && CASE[opened.caseId]) {
    var cback = {favorites:'favorites', studyplan:'studyplan', careplans:'careplans'}[opened.from] || 'home', cname = {favorites:'Favorites', studyplan:'Study plan', careplans:'Care plan'}[cback] || 'Search';
    body = e(CaseRun, {key:'item-' + opened.caseId + '-' + opened.run, caseId:opened.caseId, onDone:onCaseDone, exitLabel:cname, otherLabel:'Back to ' + cname,
      onExit:function(){ go(cback, true); }, onRestart:function(){ setOpened(Object.assign({}, opened, {run:Date.now()})); }});
  }
  else if (screen === 'teas') body = e(TeasPrep, {data:data, go:go, back:teasBack, view:teasView, setView:setTeasView, startQuiz:startQuiz, startCards:function(sec){ startCards(teasTopic(sec)); },
    onAnswer:onAnswer, onTestDone:onTeasTestDone});
  else if (screen === 'teasflash' && TEAS[teasDeck]) body = e(Flashcards, {key:'teas-' + teasDeck, deckId:'teas', cards:TEAS[teasDeck].cards, title:'TEAS ' + TEAS_SEC[teasDeck].name,
    backLabel:'TEAS Prep', doneLabel:'Back to TEAS Prep', onExit:function(){ setTeasView({view:'section', sec:teasDeck}); go('teas'); },
    onGot:function(id){ onTeasCard(id, true); }, onReview:function(id){ onTeasCard(id, false); }});
  else if (screen === 'h2t') body = e(HeadToToe, {go:go, view:h2tView, setView:setH2tView, startQuiz:startQuiz});
  else if (screen === 'careplans') body = e(CarePlans, {go:go, view:careView, setView:setCareView, openCase:function(id){ openCase(id, 'careplans'); },
    startCards:function(t){ startCards(t, 'careplans'); }, openPrep:function(dx){ setPrepView({view:'sheet', dx:[dx], meds:[]}); go('prep'); }});
  else if (screen === 'audio') body = e(AudioMode, {go:go, onAnswer:onAnswer, openLessons:function(){ openLessons('audio'); }});
  else if (screen === 'dives') body = diveView.id && DIVE[diveView.id]
    ? e(DeepDiveScreen, {key:diveView.id + '-' + diveView.run, id:diveView.id, data:data, startQuiz:startQuiz, openCards:openCards, openLesson:function(id){ openLesson(id, false, 'audio'); },
        backLabel:diveView.back === 'eli5' ? 'Explain It' : diveView.back === 'pxexam' ? 'Practice NCLEX' : null,
        onExit:function(){ if (diveView.back === 'pxexam') { go('pxexam'); return; } if (diveView.back === 'eli5') { setDiveView(function(v){ return Object.assign({}, v, {id:null, back:'learn'}); }); go('eli5'); return; } setDiveView(function(v){ return Object.assign({}, v, {id:null}); }); }})
    : e(DeepDivesHome, {data:data, go:go, back:diveView.back, open:function(id){ openDive(id); }});
  else if (screen === 'tracks') body = e(TracksScreen, {data:data, go:go, view:trackView, setView:setTrackView, onStep:onTrackStep, startQuiz:startQuiz,
    openCrash:function(n, pass){ openCrash(n, 'tracks', pass); }, openEli5Topic:openEli5Topic, openLesson:function(id){ openLesson(id, false, 'audio'); },
    onGot:onGot, onReview:onReview, onRate:onRate});
  else if (screen === 'tips') body = e(TipsScreen, {go:go, view:tipsView, setView:setTipsView});
  else if (screen === 'cheats') body = e(CheatSheetsScreen, {go:go, view:cheatView, setView:setCheatView, startQuiz:startQuiz});
  else if (screen === 'survival') body = e(SurvivalScreen, {go:go, view:guideView, setView:setGuideView, openScreen:openGuideLink});
  else if (screen === 'eli5') body = eli5View.id && ELI5_BY[eli5View.id]
    ? e(Eli5Topic, {key:eli5View.id + '-' + eli5View.run, id:eli5View.id, open:openEli5Topic, startQuiz:startQuiz, openCards:function(ids){ openCards(ids, 'eli5'); }, openDive:function(id){ openDive(id, 'eli5'); }, backLabel:eli5View.back === 'pxexam' ? 'Practice NCLEX' : eli5View.back === 'mytopics' ? 'My exam topics' : eli5View.back === 'studyplan' ? 'Study plan' : null,
        onExit:function(){ if (eli5View.back === 'pxexam' || eli5View.back === 'mytopics' || eli5View.back === 'studyplan') { go(eli5View.back); return; } setEli5View(function(v){ return Object.assign({}, v, {id:null}); }); }})
    : e(Eli5Home, {go:go, back:eli5View.back, open:openEli5Topic});
  else if (screen === 'lessons') body = lessonView.id && LESSON[lessonView.id]
    ? e(LessonPlayer, {key:lessonView.id + '-' + lessonView.run, id:lessonView.id, autostart:lessonView.autostart, data:data, onPos:onLessonPos, onScore:onLessonScore,
        open:function(id, auto){ openLesson(id, auto); }, backLabel:lessonView.back === 'pxexam' ? 'Practice NCLEX' : null, onExit:function(){ if (lessonView.back === 'pxexam') { go('pxexam'); return; } setLessonView(function(v){ return Object.assign({}, v, {id:null, autostart:false}); }); }})
    : e(LessonsHome, {data:data, go:go, back:lessonView.back, course:course, open:function(id){ openLesson(id, false); }});
  else if (screen === 'rescue') body = e(Rescue, {go:go, onGot:onGot, onReview:onReview, onRate:onRate, srs:data.srs, onAnswer:onAnswer, onRescueDone:onRescueDone});
  else body = e(Home, {openPiles:function(){ openPiles('home'); }, data:data, go:go, startFree:skipped && !acctNow.session ? {close:function(){ setSkipped(false); }, quiz:startTourQuiz} : null, onSemester:setSemester, onPlanner:function(){ openPlan('home'); },
    search:searchQ, setSearch:setSearchQ, openCards:openCards, openCase:openCase, openQuestions:openQuestions,
    openDeck:startCards, openCourse:function(id){ setCourse(id); go('course'); }, onExit:openExit,
    openReadiness:function(){ openReadiness('home'); }, openPlan:function(){ openPlan('home'); }, onPlanTick:onPlanTick, startPlanItem:startPlanItem, openTeas:function(){ openTeas('home'); }, startReview:function(){ startReview('home'); }, onQotd:onQotd, openCrash:function(){ openCrash(null, 'home'); }, openEli5:function(){ openEli5('home'); }, openTracks:function(){ openTracks('home'); }});

  /* Until the wording is in: Home, Me and the sign-in form open straight away, and so does a set whose own questions are whole (?try10, the first
   * Think it through set). Every other screen says it's getting ready. */
  if (!textOk) {
    var whole = screen === 'quiz' && session ? session.questions.every(hasText) : screen === 'thinkrun' && thinkView.ids ? thinkView.ids.every(function(id){ return hasText(Q_BY_THINK(id)); }) : !!TEXT_NOT_NEEDED[screen];
    if (!whole || screen === 'home' && sheetLink.current) body = e(TextWait, {key:'text-wait'});
  }
  if (screen === 'locked' && locked) body = e(LockedScreen, {key:'locked-' + locked.feature + locked.title, feature:locked.feature, back:locked.back, title:locked.title, text:locked.text, go:go});
  else if (PREMIUM_FEATURES[screen] && !isPremium()) body = e(LockedScreen, {key:'locked-' + screen, feature:screen, back:SCREEN_TAB[screen] || 'home', go:go});
  /* 2-device limit: while this device waits to be let in, the "pick a device to sign out" screen replaces every screen. */
  if (acctNow.session && acctNow.deviceGate && acctNow.deviceGate.devices) body = e(DeviceLimitScreen, {key:'device-limit'});
  var tab = /^ready/.test(screen) ? (readyBack === 'practise' ? 'practise' : 'home') : screen === 'ngn' && ngnOpen ? 'home' : tabOf(screen, session, opened, flashBack);
  if (screen === 'locked' && locked) tab = SCREEN_TAB[locked.back] || locked.back || 'home';
  if (screen === 'review') tab = reviewRun && reviewRun.from === 'learn' ? 'learn' : reviewRun && reviewRun.from === 'piles' ? 'practise' : 'home';
  if (screen === 'teas' || screen === 'teasflash' || /^(quiz|results)$/.test(screen) && session && session.kind === 'teas') tab = teasBack;
  if (tab === 'home' && planBack === 'me' && (screen === 'studyplan' || flashBack === 'studyplan' && screen === 'flash' || session && session.kind === 'studyplan' && /^(quiz|results)$/.test(screen))) tab = 'me';
  var nav = [['home','Home'],['learn','Study'],['practise','Practice'],['simulate','Simulate'],['me','Me']];

  /* Back navigation (js/nav.js): the values that say where the student is. Each change of these is a step Back can return to.
   * [name, value, setter, how it counts]: 'ref' = the same object (a quiz, a result), 'quiet' = put back but not a step of its own,
   * a function = only that part of it is a step (ticking Head-to-Toe steps or picking diagnoses isn't). */
  var navParts = [['screen', screen, setScreen], ['deck', deck, setDeck], ['course', course, setCourse], ['flashBack', flashBack, setFlashBack],
    ['session', session, setSession, 'ref'], ['result', result, setResult, 'ref'], ['opened', opened, setOpened, 'ref'], ['searchQ', searchQ, setSearchQ, 'quiet'],
    ['careerView', careerView, setCareerView], ['exitView', exitView, setExitView], ['progView', progView, setProgView],
    ['h2tView', h2tView, setH2tView, function(v){ return v.mode; }], ['careView', careView, setCareView], ['teasView', teasView, setTeasView],
    ['teasBack', teasBack, setTeasBack], ['teasDeck', teasDeck, setTeasDeck], ['planBack', planBack, setPlanBack],
    ['prepView', prepView, setPrepView, function(v){ return v.view; }], ['readyRun', readyRun, setReadyRun, 'ref'], ['readyResult', readyResult, setReadyResult, 'ref'],
    ['readyBack', readyBack, setReadyBack], ['ngnOpen', ngnOpen, setNgnOpen], ['diveView', diveView, setDiveView], ['doseView', doseView, setDoseView],
    ['eli5View', eli5View, setEli5View], ['lessonView', lessonView, setLessonView], ['arcadeStart', arcadeStart, setArcadeStart], ['pxView', pxView, setPxView],
    ['crashStart', crashStart, setCrashStart], ['trackView', trackView, setTrackView], ['unitView', unitView, setUnitView], ['studyAt', studyAt, setStudyAt], ['cheatView', cheatView, setCheatView],
    ['guideView', guideView, setGuideView], ['tipsView', tipsView, setTipsView, function(v){ return {open:v.open, back:v.back}; }], ['prioView', prioView, setPrioView], ['thinkView', thinkView, setThinkView],
    ['reviewRun', reviewRun, setReviewRun, 'ref'], ['locked', locked, setLocked, 'ref'], ['accountStart', accountStart, setAccountStart]];
  var navSnap = {}, navKey = {};
  navParts.forEach(function(p){
    navSnap[p[0]] = p[1];
    if (p[3] === 'quiet' || NAV_ON[p[0]] && NAV_ON[p[0]].indexOf(screen) === -1) return;   /* only counts on its own screens */
    navKey[p[0]] = p[3] === 'ref' ? navRefId(p[1]) : typeof p[3] === 'function' ? p[3](p[1]) : p[1];
  });
  Nav.app(JSON.stringify(navKey, function(k, v){ return k === 'run' ? undefined : v; }), navSnap, function(snap){
    navParts.forEach(function(p){ if (Object.prototype.hasOwnProperty.call(snap, p[0])) p[2](snap[p[0]]); });
  }, screen === 'quiz' || screen === 'readycheck' || screen === 'thinkrun');
  /* Back in the middle of a quiz (or a timed test) asks first */
  Nav.setGuard(function(){
    if (Object.keys(held.current).length) return {title:'Leave the test?', text:'Your answers so far won’t be saved.'};
    if (screen === 'quiz' && session) return QUIZ_LEAVE;
    if (screen === 'readycheck') return READY_LEAVE;
    if (screen === 'thinkrun') return thinkView.mode === 'replay' ? null : thinkView.mode === 'retest' ? RETEST_LEAVE : THINK_LEAVE;
    return null;
  }, function(q, leave){ setLeaving({go:leave, title:q.title, text:q.text}); });
  useLayoutEffect(function(){ Nav.settle(); });
  function askLeave(q, leave){ setLeaving({go:leave, title:q.title, text:q.text}); }

  /* each screen gets its own crash safety net; a new screen (or tab tap) starts with a fresh one */
  var goHome = function(){ setNavTap(function(x){ return x + 1; }); go('home'); };
  return e(PlanCtx.Provider, {value:{openAccount:openAccount, showLocked:showLocked}}, e(ReportCtx.Provider, {value:{add:addReport}}, e(FavCtx.Provider, {value:{favs:data.favs, toggle:toggleFav}}, e(CoachCtx.Provider, {value:{on:!data.coachOff, get:function(k){ return coachMap[k] || null; }, record:onMistake}}, e(TestCtx.Provider, {value:testCtx}, e(KnowCtx.Provider, {value:data},
    e('main', {className:'wrap', key:'tab-' + navTap}, e(ScreenGuard, {key:screen, onHome:goHome}, body)),
    tourOn ? e(AppTour, {onClose:function(){ setTourOn(false); }, onStart:startTourQuiz}) : null,
    noticeUp ? e(FirstNotice, {onOk:function(){ setAppPref('noticeSeen', new Date().toISOString()); setShowNotice(false); }}) : null,
    leaving ? e(LeaveDialog, {title:leaving.title, text:leaving.text, onStay:function(){ setLeaving(null); }, onLeave:function(){ var g = leaving.go; held.current = {}; syncGuard(); setLeaving(null); g(); }}) : null,
    celebrate.length && !noticeUp && !try10Set && !offerUp && screen !== 'account' ? e(Celebration, {id:celebrate[0], more:celebrate.length - 1,
      onClose:function(){ setCelebrate(celebrate.slice(1)); },
      onView:function(){ setCelebrate([]); go('progress'); }}) : null,
    e('nav', {className:'nav', 'aria-label':'Main'},
      e(Brand, {className:'nav-brand'}),
      e('div', {className:'nav-in'}, nav.map(function(n){
        return e('button', {key:n[0], 'data-tab':n[0], className:tab === n[0] ? 'on' : '', 'aria-current':tab === n[0] ? 'page' : null, onClick:function(){ testCtx.ask(function(){ setNavTap(function(x){ return x + 1; }); setStudyAt(null); go(n[0]); }); }},
          e(NavIcon, {name:n[0]}), e('span', {className:'nav-label'}, n[1]));
      })))))))));
}

/* "Leave this quiz?" (Quit, or Back in the middle of a quiz). Each answer is counted as it's given, so those stay. */
var QUIZ_LEAVE = {title:'Leave this quiz?', text:'The answers you’ve given so far still count toward your scores. The rest of this quiz won’t be saved.'};
var THINK_LEAVE = {title:'Leave this set?', text:'Questions you’ve locked in are saved. You can pick up where you left off.'};
var RETEST_LEAVE = {title:'Leave this retest?', text:'Cases you’ve locked in are saved. You can start another retest later.'};
var READY_LEAVE = {title:'Leave this quiz?', text:'Your Readiness Check answers so far won’t be saved.'};
/* Back navigation: the screens each App value belongs to. Elsewhere it's left over from before and doesn't count. */
var NAV_ON = {studyAt:['learn'], deck:['flash'], flashBack:['flash'], course:['course', 'units', 'progress'], session:['quiz', 'results'], result:['results'], opened:['item'],
  careerView:['career'], exitView:['exit'], progView:['program'], h2tView:['h2t'], careView:['careplans'], teasView:['teas'], teasBack:['teas', 'teasflash'],
  teasDeck:['teasflash'], planBack:['studyplan'], prepView:['prep'], readyRun:['readycheck'], readyResult:['readyresults'], readyBack:['readiness', 'readycheck', 'readyresults'],
  ngnOpen:['ngn'], diveView:['dives'], doseView:['dosemath'], eli5View:['eli5'], lessonView:['lessons'], arcadeStart:['arcade'], pxView:['pxexam'], crashStart:['crash'],
  trackView:['tracks'], unitView:['units'], cheatView:['cheats'], guideView:['survival'], tipsView:['tips'], prioView:['priority'], thinkView:['think', 'thinkrun'], reviewRun:['review'], pilesBack:['piles'], locked:['locked'],
  accountStart:['account']};
/* Back navigation: a short id for an object (a quiz, a result), so a new one is a new step */
var navRefIds = typeof WeakMap === 'function' ? new WeakMap() : null, navRefN = 0;
function navRefId(o){
  if (!o || typeof o !== 'object' || !navRefIds) return o ? 1 : 0;
  if (!navRefIds.has(o)) navRefIds.set(o, ++navRefN);
  return navRefIds.get(o);
}

/* Which of the 5 tabs a screen belongs to, so the tab bar (or side menu) highlights the right one. */
var SCREEN_TAB = {learn:'learn', course:'learn', strategies:'learn', bodymap:'learn', audio:'learn', lessons:'learn', dives:'learn', eli5:'learn', tracks:'learn', units:'learn', tips:'learn', cheats:'learn', survival:'learn', program:'learn', h2t:'learn', rescue:'learn', careplans:'simulate',
  studyplan:'home',
  practise:'practise', builder:'practise', mytopics:'practise', piles:'practise', scores:'practise', quiz:'practise', results:'practise', arcade:'practise', dosemath:'practise', priority:'practise', think:'practise', thinkrun:'practise', ngn:'practise', exit:'practise',
  simulate:'simulate', document:'simulate', prep:'simulate', crash:'simulate', pxexam:'simulate',
  me:'me', account:'me', progress:'me', resetdata:'me', favorites:'me', reports:'me', backup:'me', about:'me', career:'me', grow:'me', coach:'me'};
function tabOf(screen, session, opened, flashBack){
  if ((screen === 'quiz' || screen === 'results') && session) {
    if (session.kind === 'body' || session.kind === 'program' || session.kind === 'h2t' || session.kind === 'strategy' || session.kind === 'dive' || session.kind === 'eli5' || session.kind === 'track') return 'learn';
    if (session.kind === 'favorites') return 'me';
    if (session.kind === 'search' || session.kind === 'studyplan') return 'home';
    if (session.kind === 'prep' || session.kind === 'pxcat' || session.kind === 'pxmiss') return 'simulate';
    if (session.kind === 'coach' || session.kind === 'coachq') return 'me';
  }
  if (screen === 'flash') return SCREEN_TAB[flashBack] || 'learn';
  if (screen === 'item') return opened && (opened.from === 'dives' || opened.from === 'eli5') ? 'learn' : opened && opened.from === 'favorites' ? 'me' : opened && (opened.from === 'prep' || opened.from === 'careplans') ? 'simulate' : 'home';
  return SCREEN_TAB[screen] || 'home';
}
var NAV_PATHS = {
  home:['M3 11.5 12 4l9 7.5', 'M5.5 10v9.5h5v-5.5h3v5.5h5V10'],
  learn:['M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z', 'M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5', 'M8 7.5h8'],
  practise:['M4 4h16v16H4z', 'm8 12 3 3 5-6'],
  /* Quick Start icons, drawn in the same line style */
  quiz:['M4 20h4L19 9l-4-4L4 16z', 'm13.5 6.5 4 4'],
  cards:['M8 8h12v12H8z', 'M4 16V4h12'],
  patient:['M9 3.5h6v3H9z', 'M8 5H5.5v15.5h13V5H16', 'M8 13.5h2l1.5-2.5 1.5 4 1-1.5H16'],
  audio:['M4 15v-3a8 8 0 0 1 16 0v3', 'M4 15h3.5v5H4z', 'M16.5 15H20v5h-3.5z'],
  crash:['M6.5 17v-5a5.5 5.5 0 0 1 11 0v5', 'M4.5 17h15v3.5h-15z', 'M12 2.5v2', 'm4.6 5.6 1.4 1.4', 'm19.4 5.6-1.4 1.4', 'M12 9.5V14'],
  tracks:['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z', 'm15.5 8.5-2 5-5 2 2-5z'],
  eli5:['M9.5 18h5', 'M10.5 21h3', 'M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z'],
  ready:['M3 18a9 9 0 1 1 18 0', 'm12 18 4.5-6', 'M12 18h.01'],
  review:['M4 5.5h16V20H4z', 'M4 9.5h16', 'M8 3v4', 'M16 3v4', 'm9 14.5 2 2 4-4'],
  done:['m5 12.5 4.5 4.5L19 7.5'],
  qotd:['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z', 'M9.6 9.3a2.5 2.5 0 1 1 3.4 2.4c-.6.3-1 .9-1 1.5v.5', 'M12 17h.01'],
  search:['M10.5 17.5a7 7 0 1 0 0-14 7 7 0 0 0 0 14z', 'm15.5 15.5 5 5'],
  /* Study and Me icons, same line style */
  program:['M4 4h7v7H4z', 'M13 4h7v7h-7z', 'M4 13h7v7H4z', 'M13 13h7v7h-7z'],
  bodymap:['M12 7a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z', 'M5 9.5h14', 'M12 9.5V15', 'm8.5 21.5 3.5-6.5 3.5 6.5'],
  shuffle:['M3 7h3.5c4 0 7 10 11 10H21', 'M3 17h3.5c1.6 0 3-1.6 4.3-3.6', 'M13.2 9.6C14.5 8 15.9 7 17.5 7H21', 'm18 4 3 3-3 3', 'm18 14 3 3-3 3'],
  tips:['M13 2.5 4.5 13.5H12l-1 8 8.5-11H12z'],
  cheat:['M6 2.5h8l4.5 4.5v14.5H6z', 'M14 2.5V7h4.5', 'M9 12h6', 'M9 16h6'],
  map:['M3 6.5 9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20z', 'M9 4v13.5', 'M15 6.5V20'],
  h2t:['M6 3v5a4 4 0 0 0 8 0V3', 'M10 12v3a5 5 0 0 0 10 0v-1', 'M20 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z'],
  target:['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z', 'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z', 'M12 12h.01'],
  moon:['M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z'],
  cap:['m2.5 9 9.5-4.5L21.5 9 12 13.5z', 'M6.5 11v5c1.5 1.5 3.5 2.2 5.5 2.2s4-.7 5.5-2.2v-5', 'M21.5 9v5'],
  plan:['M4 5.5h16V20H4z', 'M4 9.5h16', 'M8 3v4', 'M16 3v4', 'M8 13.5h3', 'M8 16.5h6'],
  coach:['M4 5h16v11H9l-5 4z', 'm9 10.5 2 2 4-4'],
  star:['m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z'],
  career:['M3.5 7.5h17v12h-17z', 'M9 7.5V5h6v2.5', 'M3.5 12.5h17'],
  grow:['M12 21v-9', 'M12 12c0-4 3-6.5 7-6.5 0 4-3 6.5-7 6.5z', 'M12 14c0-3-2.5-5-6-5 0 3 2.5 5 6 5z'],
  backup:['M7 20V4', 'm3.5 7.5 3.5-3.5 3.5 3.5', 'M17 4v16', 'm13.5 16.5 3.5 3.5 3.5-3.5'],
  flag:['M5 21V4', 'M5 4h12l-2.5 4L17 12H5'],
  tour:['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z', 'm10 8.5 5.5 3.5-5.5 3.5z'],
  info:['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z', 'M12 11v5', 'M12 7.5h.01'],
  heart:['M12 20s-7.5-4.5-7.5-10A4.3 4.3 0 0 1 12 7.3 4.3 4.3 0 0 1 19.5 10c0 5.5-7.5 10-7.5 10z'],
  /* Practice and Simulate icons */
  list:['M9 6h11', 'M9 12h11', 'M9 18h11', 'M4.5 6h.01', 'M4.5 12h.01', 'M4.5 18h.01'],
  bars:['M4 20h16', 'M7 20v-6', 'M12 20V8', 'M17 20V10'],
  timer:['M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16z', 'M12 9v4l2.5 2', 'M9.5 2.5h5'],
  clip:['M9 3.5h6v3H9z', 'M8 5H5.5v15.5h13V5H16', 'M8.5 11h7', 'M8.5 15h5'],
  calc:['M5.5 2.5h13v19h-13z', 'M8.5 5.5h7v3h-7z', 'M8.5 12h.01', 'M12 12h.01', 'M15.5 12h.01', 'M8.5 15.5h.01', 'M12 15.5h.01', 'M15.5 15.5h.01', 'M8.5 19h.01', 'M12 19h.01', 'M15.5 19h.01'],
  divide:['M5 12h14', 'M12 7h.01', 'M12 17h.01', 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z'],
  lights:['M8 2.5h8v19H8z', 'M12 8.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z', 'M12 13.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z', 'M12 18.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z'],
  exam:['M5 3h14v18H5z', 'm8.5 8 1.5 1.5L13 6.5', 'M15 8h1.5', 'm8.5 14 1.5 1.5 3-3', 'M15 14h1.5'],
  careplan:['M9 3.5h6v3H9z', 'M8 5H5.5v15.5h13V5H16', 'M12 17s-3-1.8-3-4a1.6 1.6 0 0 1 3-.8 1.6 1.6 0 0 1 3 .8c0 2.2-3 4-3 4z'],
  users:['M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z', 'M2.5 20a6.5 6.5 0 0 1 13 0', 'M16 4.3a3.5 3.5 0 0 1 0 6.4', 'M18 14a6.5 6.5 0 0 1 3.5 6'],
  story:['M6 3h12v18l-6-4-6 4z'],
  docpen:['M5 3h10l4 4v14H5z', 'M15 3v4h4', 'M9 13h6', 'M9 17h4'],
  simulate:['M3 12h4l2.5-5 4 10 2.5-5h5'],
  me:['M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z', 'M4.5 21a7.5 7.5 0 0 1 15 0']
};
function NavIcon(props){
  return e('svg', {className:props.className || 'nav-ic', viewBox:'0 0 24 24', width:24, height:24, fill:'none', stroke:'currentColor', strokeWidth:2, strokeLinecap:'round', strokeLinejoin:'round', 'aria-hidden':'true', focusable:'false'},
    NAV_PATHS[props.name].map(function(d, i){ return e('path', {key:i, d:d}); }));
}

/* The 3D pictures on the main tiles. All 35 sit in one sheet, 7 across and 5 down, in this order (images/icons-3d.webp; the dark-mode
 * copy with brighter teal is icons-3d-dark.webp). The .icon3 rules in css/styles.css pick the sheet. Small icons stay NavIcon. */
var ICON3 = [
  'flashcards', 'topic-tracks', 'eli5', 'practice-questions', 'readiness-check', 'patient-crashing', 'daily-review',
  'my-program', 'body-map', 'audio-mode', 'audio-lessons', 'shuffle-all', 'quick-tips', 'cheat-sheets',
  'survival-guide', 'deep-dives', 'head-to-toe', 'strategies', 'night-rescue', 'question-of-day', 'exam-topics',
  'results', 'teas', 'exit-exam', 'next-gen', 'dosage-steps', 'dosage-arcade', 'priority-trainer',
  'practice-nclex', 'patient-cases', 'clinical-prep', 'care-plans', 'shift-mode', 'patients-follow', 'document'
];
function Icon3(props){
  var i = ICON3.indexOf(props.name);
  return e('span', {className:'icon3 icon3-' + props.name, 'aria-hidden':'true', style:{backgroundPosition:(i % 7) * 100 / 6 + '% ' + Math.floor(i / 7) * 25 + '%'}});
}

window.__SR = {NGN_CASES:NGN_CASES, ngnScore:ngnScore, ngnMax:ngnMax, ngnReady:ngnReady, NgnHome:NgnHome, BADGES:BADGES, STORIES:STORIES, STORY_CASES:STORY_CASES, BODY:BODY, BODY_QUESTIONS:BODY_QUESTIONS, bodyPool:bodyPool, MUST_KNOW:MUST_KNOW, rescueFacts:rescueFacts, rescueCards:rescueCards, rescueTopics:rescueTopics, INTL_CARDS:INTL_CARDS, SHIFTS:SHIFTS, shiftIdeal:shiftIdeal, ARC_LEVELS:ARC_LEVELS, parseAnswer:parseAnswer, AUDIO_LESSONS:AUDIO_LESSONS, DEEP_DIVES:DEEP_DIVES, diveFor:diveFor, divePool:divePool, weakDives:weakDives, lessonSegments:lessonSegments, PRAC:PRAC, PRAC_TYPES:PRAC_TYPES, pracMake:pracMake, pracNext:pracNext, pracWeakest:pracWeakest, LESSONS:LESSONS, NOTES:NOTES, SBAR:SBAR, flagOf:flagOf, COURSES:COURSES, CASES:CASES, applyVitals:applyVitals, App:App, Home:Home, LearnHome:LearnHome, Flashcards:Flashcards, PractiseHome:PractiseHome, Quiz:Quiz, Results:Results, Progress:Progress, CARDS:CARDS, QUESTIONS:QUESTIONS, emptyData:emptyData};
ReactDOM.createRoot(document.getElementById('root')).render(e(App));
