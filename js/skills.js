"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; window.rnjoyAuto = function(){    try { var t = +sessionStorage.getItem('rnjoy.autoAt') || 0, now = Date.now(); if (t && now - t >= 0 && now - t < 30000) return false; sessionStorage.setItem('rnjoy.autoAt', String(now)); return sessionStorage.getItem('rnjoy.autoAt') === String(now); } catch (err) { return false; } }; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 1 && window.rnjoyAuto()) location.reload(); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26500); }, 500); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }
var SKILLS = RNJOY.SKILLS || [], LEARN_VIDEOS = RNJOY.LEARN_VIDEOS || [];
var SKILL_BY = {}; SKILLS.forEach(function(s){ SKILL_BY[s.id] = s; });
var VIDEO_BY = {}; LEARN_VIDEOS.forEach(function(v){ VIDEO_BY[v.id] = v; });
var VIDEO_FOR = {}; Object.keys(RNJOY.VIDEO_QUESTIONS || {}).forEach(function(id){ if (VIDEO_BY[id]) RNJOY.VIDEO_QUESTIONS[id].forEach(function(q){ VIDEO_FOR[q] = id; }); });
function videoFree(x){ return isPremium() || !!(x && x.free); }
function freeNames(list){ var n = list.filter(function(x){ return x.free; }).map(function(x){ return x.title; }); return n.length > 1 ? n.slice(0, -1).join(', ') + ' and ' + n[n.length - 1] + ' are free.' : n.length ? n[0] + ' is free.' : ''; }
REPORT_KIND.skill = 'Skill'; REPORT_KIND.video = 'Learn video';
PREMIUM_FEATURES.skillsAll = {name:'Skills', what:'Every skill, with its checklist and the why behind each step.'};
PREMIUM_FEATURES.videosAll = {name:'Learn videos', what:'Every short explainer video, with the key points and how the NCLEX tests them.'};
function videoClock(s){ return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
function videoLength(s){ var h = Math.max(1, Math.round(s / 30)); return h === 2 ? '1-minute' : h === 4 ? '2-minute' : h * 30 + '-second'; }
function VideoBox(props){
  var on = useState(false), playing = on[0], setPlaying = on[1];
  var bad = useState(false), failed = bad[0], setFailed = bad[1];
  var ref = useRef(null), base = 'images/videos/' + props.pic;
  useEffect(function(){
    var v = ref.current; if (!playing || failed || !v) return;
    try { var p = v.play(); if (p && p.catch) p.catch(function(){}); v.focus({preventScroll:true}); } catch (err) {}
    return function(){ try { v.pause(); v.removeAttribute('src'); v.load(); } catch (err) {} };
  }, [playing, failed]);
  if (failed) return e('div', {className:'vid-box vid-failed', role:'alert'},
    e('p', null, e('b', null, navigator.onLine === false ? 'You’re offline.' : 'The video didn’t load.')),
    e('p', {className:'small'}, 'Videos need the internet. Everything it teaches is written below.'),
    e('button', {className:'btn btn-primary', onClick:function(){ setFailed(false); setPlaying(true); }}, 'Try again'));
  if (playing) return e('video', {ref:ref, className:'vid-box', src:RNJOY.VIDEO_BASE + props.file, poster:base + '.jpg', controls:true, playsInline:true, preload:'auto', tabIndex:-1,
    'aria-label':props.title, onError:function(){ setFailed(true); }});
  return e('button', {className:'vid-box vid-start', onClick:function(){ setPlaying(true); }, 'aria-label':'Play the video: ' + props.title + ', ' + videoLength(props.secs).replace('-', ' ')},
    e('img', {src:base + '.jpg', alt:'', width:540, height:960, loading:'lazy', decoding:'async'}),
    e('span', {className:'vid-play', 'aria-hidden':'true'}, e('svg', {viewBox:'0 0 24 24', width:30, height:30}, e('path', {d:'M8 5.2v13.6L19 12z', fill:'currentColor'}))),
    e('span', {className:'vid-time num', 'aria-hidden':'true'}, videoClock(props.secs)));
}
function VideoNote(props){ return e('p', {className:'small muted vid-ai'}, 'This video is AI-generated' + (props.quiet ? '.' : ', including the pictures and the voice. If a picture and the words on this page differ, go with the words, and tell us.')); }
function VideoRow(props){
  var x = props.x, free = videoFree(x);
  return e('button', {className:'li vid-row', onClick:props.onClick, 'aria-label':x.title + (x.secs ? ', ' + videoLength(x.secs).replace('-', ' ') + ' video' : ', checklist, video on the way') + (free ? '' : ', Premium')},
    x.secs ? e('img', {className:'vid-thumb', src:'images/videos/' + (x.pic || x.id) + '-s.jpg', alt:'', width:64, height:64, loading:'lazy', decoding:'async'})
      : e('span', {className:'vid-thumb vid-none', 'aria-hidden':'true'}, e(NavIcon, {name:'skills'})),
    e('span', {className:'grow'}, e('b', null, x.title, ' ', lockMark(!free)), e('span', {className:'small muted'}, x.blurb),
      e('span', {className:'small muted num'}, x.secs ? '▶ ' + videoClock(x.secs) : 'Checklist ready. Video on the way.')),
    e('span', {className:'chev', 'aria-hidden':'true'}, '›'));
}
function VideoGroups(props){
  return e(React.Fragment, null, props.groups.map(function(g){
    var xs = props.items.filter(function(x){ return x[props.by] === g[0]; });
    return xs.length ? e('section', {key:g[0], className:'stack'}, e('h2', null, g[1]),
      e('div', {className:'list'}, xs.map(function(x){ return e(VideoRow, {key:x.id, x:x, onClick:function(){ props.open(x); }}); }))) : null;
  }));
}
var VIDEO_FOOT = 'Every item is fact-checked against current US nursing references. Always follow your school’s teaching and your facility’s policies. ';
function SkillsHome(props){
  var ctx = React.useContext(PlanCtx);
  function open(s){ if (videoFree(s)) props.open(s.id); else ctx.showLocked('skillsAll', 'skills', 'This skill is Premium', freeNames(SKILLS) + ' Premium unlocks every skill, plus every course, card and question.'); }
  return e(React.Fragment, null,
    e(Heading, {eyebrow:'Skills', title:'Nursing skills, step by step', sub:'Watch it, check off each step, and learn why it matters.'}),
    isPremium() ? null : e('p', {className:'small muted lock-note'}, e(LockIcon), ' Free plan: ' + freeNames(SKILLS) + ' Premium unlocks all ' + SKILLS.length + '.'),
    e(VideoGroups, {groups:RNJOY.SKILL_STAGES || [], by:'stage', items:SKILLS, open:open}),
    e('p', {className:'note'}, VIDEO_FOOT + 'Practice skills only in your lab or with your instructor. The videos are AI-generated.'));
}
function SkillPage(props){
  var s = SKILL_BY[props.id], ctx = React.useContext(PlanCtx);
  var ds = useState({}), done = ds[0], setDone = ds[1];
  var ws = useState(true), why = ws[0], setWhy = ws[1];
  useEffect(function(){ window.scrollTo(0, 0); }, [props.id]);
  if (!s || !s.steps) return e(BackBtn, {onClick:props.onExit, label:'Skills'});
  var n = s.steps.filter(function(x, i){ return done[i]; }).length, all = n === s.steps.length, vids = s.videos || [];
  function tick(i){ setDone(function(d){ var o = Object.assign({}, d); o[i] = !o[i]; return o; }); }
  return e(React.Fragment, null,
    e(BackBtn, {onClick:props.onExit, label:'Skills'}),
    e(Heading, {eyebrow:'Skills', title:s.title, sub:s.blurb}),
    vids.length ? e('section', {className:'stack'},
      vids.map(function(v, i){ var pic = vids.length > 1 ? s.id + '-' + (i + 1) : s.id;
        return e('div', {key:v[0], className:'stack vid-part'}, v[2] ? e('h2', null, v[2]) : null, e(VideoBox, {file:v[0], secs:v[1], pic:pic, title:s.title + (v[2] ? ', ' + v[2] : '')})); }),
      e(VideoNote)) : e('p', {className:'verdict amber-v'}, 'The video for this skill is on the way. The full checklist is ready now.'),
    e('section', {className:'panel stack'}, e('h2', null, 'Gather first'), e('ul', {className:'eli5-points'}, s.need.map(function(x, i){ return e('li', {key:i}, x); }))),
    e('section', {className:'stack'},
      e('div', {className:'row skill-head'}, e('h2', {className:'grow-text'}, 'Step-by-step checklist'),
        e('button', {className:'chip', onClick:function(){ setWhy(!why); }}, why ? 'Hide the why' : 'Show the why')),
      e('p', {className:'small muted', role:'status'}, all ? 'All ' + n + ' steps done. Hide the why and try it from memory.' : n + ' of ' + s.steps.length + ' steps checked'),
      e('ol', {className:'list skill-steps'}, s.steps.map(function(x, i){
        return e('li', {key:i, className:done[i] ? 'on' : null},
          e('label', {className:'skill-do'}, e('input', {type:'checkbox', checked:!!done[i], onChange:function(){ tick(i); }}), e('span', null, e('span', {className:'num skill-n'}, (i + 1) + '. '), x[0])),
          why ? e('p', {className:'skill-why'}, e('b', null, 'Why: '), x[1]) : null);
      })),
      n ? e('button', {className:'link-btn', onClick:function(){ setDone({}); }}, 'Start over') : null),
    e('section', {className:'panel stack skill-stop'}, e('h2', null, 'Stop or report right away'), e('ul', {className:'eli5-points'}, s.stop.map(function(x, i){ return e('li', {key:i}, x); }))),
    e('section', {className:'panel stack'}, e('h2', null, 'How the NCLEX tests it'), e('ul', {className:'eli5-points'}, s.nclex.map(function(x, i){ return e('li', {key:i}, x); }))),
    e('section', {className:'panel stack'}, e('h2', null, 'What to chart'), e('p', null, s.chart)),
    s.note || s.scope ? e('section', {className:'panel stack'}, e('h2', null, 'Good to know'), s.note ? e('p', null, s.note) : null, s.scope ? e('p', null, s.scope) : null) : null,
    e(VideoTopic, {id:s.eli5, open:props.openTopic, ctx:ctx, back:'skills'}),
    e(ReportLink, {kind:'skill', id:s.id, title:s.title}),
    e('p', {className:'note'}, VIDEO_FOOT + 'Practice skills only in your lab or with your instructor.'));
}
function VideoTopic(props){
  var t = typeof ELI5_BY !== 'undefined' ? ELI5_BY[props.id] : null; if (!t) return null;
  return e('button', {className:'btn btn-ghost btn-block', onClick:function(){ if (eli5Free(t)) props.open(t.id); else props.ctx.showLocked('eli5All', props.back, 'This topic is Premium', eli5FreeText() + ' Premium unlocks all ' + ELI5.length + ', plus every course, card and question.'); }}, 'Explain it simply: ' + t.title, ' ', lockMark(!eli5Free(t)));
}
function VideosTile(props){
  return LEARN_VIDEOS.length ? e('button', {className:'arcade-entry', onClick:props.onClick},
    e('span', {className:'arcade-icon', 'aria-hidden':'true'}, e(NavIcon, {name:'video'})),
    e('span', {className:'grow-text'}, e('b', null, 'Learn videos'), e('span', {className:'small muted'}, LEARN_VIDEOS.length + ' hard topics, about a minute each')),
    e('span', {className:'chev', 'aria-hidden':'true'}, '›')) : null;
}
function VideosHome(props){
  var ctx = React.useContext(PlanCtx);
  function open(v){ if (videoFree(v)) props.open(v.id); else ctx.showLocked('videosAll', 'videos', 'This video is Premium', freeNames(LEARN_VIDEOS) + ' Premium unlocks every video, plus every course, card and question.'); }
  return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ props.go('learn'); }, label:'Study'}),
    e(Heading, {eyebrow:'Study', title:'Learn videos', sub:'One hard topic at a time, in about a minute.'}),
    isPremium() ? null : e('p', {className:'small muted lock-note'}, e(LockIcon), ' Free plan: ' + freeNames(LEARN_VIDEOS) + ' Premium unlocks all ' + LEARN_VIDEOS.length + '.'),
    e(VideoGroups, {groups:RNJOY.LEARN_VIDEO_GROUPS || [], by:'g', items:LEARN_VIDEOS, open:open}),
    e('p', {className:'note'}, VIDEO_FOOT + 'The videos are AI-generated.'));
}
function VideoPage(props){
  var v = VIDEO_BY[props.id], ctx = React.useContext(PlanCtx);
  useEffect(function(){ window.scrollTo(0, 0); }, [props.id]);
  if (!v || !v.points) return e(BackBtn, {onClick:props.onExit, label:'Learn videos'});
  var g = (RNJOY.LEARN_VIDEO_GROUPS || []).filter(function(x){ return x[0] === v.g; })[0];
  return e(React.Fragment, null,
    e(BackBtn, {onClick:props.onExit, label:'Learn videos'}),
    e(Heading, {eyebrow:'Learn videos · ' + (g ? g[1] : ''), title:v.title, sub:v.blurb}),
    e(VideoBox, {key:v.id, file:v.file, secs:v.secs, pic:v.id, title:v.title}),
    e(VideoNote),
    e('section', {className:'panel stack'}, e('h2', null, 'The video in words'), e('ul', {className:'eli5-points'}, v.points.map(function(x, i){ return e('li', {key:i}, x); }))),
    e('section', {className:'panel stack'}, e('h2', null, 'Go one step deeper'), e('p', null, v.more)),
    e('section', {className:'panel stack'}, e('h2', null, 'How the NCLEX tests it'), e('ul', {className:'eli5-points'}, v.nclex.map(function(x, i){ return e('li', {key:i}, x); }))),
    e(VideoTopic, {id:v.eli5, open:props.openTopic, ctx:ctx, back:'videos'}),
    e(ReportLink, {kind:'video', id:v.id, title:v.title}),
    e('p', {className:'note'}, VIDEO_FOOT + 'For study purposes only. All clients are fictional.'));
}
function VideoLink(props){
  var v = VIDEO_BY[VIDEO_FOR[props.id]];
  var os = useState(false), open = os[0], setOpen = os[1];
  if (!v) return null;
  var free = videoFree(v);
  return e('div', {className:'vid-link'},
    e('button', {className:'vid-link-btn', 'aria-expanded':open, onClick:function(){ setOpen(!open); }},
      e('img', {className:'vid-thumb', src:'images/videos/' + v.id + '-s.jpg', alt:'', width:48, height:48, loading:'lazy', decoding:'async'}),
      e('span', {className:'grow-text'}, e('b', null, 'Watch the ' + videoLength(v.secs) + ' video ', lockMark(!free)), e('span', {className:'small muted'}, v.title))),
    !open ? null : free && v.file ? e('div', {className:'stack'}, e(VideoBox, {file:v.file, secs:v.secs, pic:v.id, title:v.title}), e(VideoNote, {quiet:true}))
      : e('p', {className:'small', role:'status'}, 'This video is part of Premium. You’ll find it in Study, under Learn videos.'));
}
