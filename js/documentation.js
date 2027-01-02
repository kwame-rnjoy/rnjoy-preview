"use strict"; if (window.RNJOY_APP_SCRIPTS && !window.RNJOY_BASE) { (function(){ if (window.rnjoyRefresh) return; var KEY = 'rnjoy.refreshes', busy = false; window.rnjoyAuto = function(){    try { var t = +sessionStorage.getItem('rnjoy.autoAt') || 0, now = Date.now(); if (t && now - t >= 0 && now - t < 30000) return false; sessionStorage.setItem('rnjoy.autoAt', String(now)); return sessionStorage.getItem('rnjoy.autoAt') === String(now); } catch (err) { return false; } }; function again(){ try { sessionStorage.removeItem(KEY); } catch (err) {} location.reload(); } function ask(){ if (!document.body) { document.addEventListener('DOMContentLoaded', ask); return; } if (document.getElementById('rnjoy-again')) return; var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button'); box.id = 'rnjoy-again'; box.setAttribute('role', 'alert'); box.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;background:#062F30;color:#F3FAF7;font:18px/1.5 system-ui,sans-serif;text-align:center'; p.style.cssText = 'margin:0;max-width:22em'; p.textContent = 'RNJoy Prep didn’t finish loading. Your progress is safe. Check your connection, then try again.'; b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'min-height:48px;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; b.onclick = again; box.appendChild(p); box.appendChild(b); document.body.appendChild(box); } window.rnjoyRefresh = function(){ if (busy) return; busy = true; var n = 9; try { n = +sessionStorage.getItem(KEY) || 0; sessionStorage.setItem(KEY, String(n + 1)); } catch (err) { n = 9; }    if (n < 1 && window.rnjoyAuto()) location.reload(); else ask(); }; if (window.RNJOY_BASE) setTimeout(function(){ var r = document.getElementById('root'); if (!r || r.firstChild) return; var p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = 'Opening RNJoy Prep…'; p.style.cssText = 'margin:0;padding:40vh 24px 0;text-align:center;font:18px/1.5 system-ui,sans-serif'; r.appendChild(p); setTimeout(function(){    if (!p.parentNode) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = again; b.style.cssText = 'display:block;min-height:48px;margin:20px auto 0;padding:0 32px;border:0;border-radius:12px;background:#FF7457;color:#062F30;font:700 18px system-ui,sans-serif'; p.textContent = 'This is taking a while. Check your connection. Your progress is safe.'; p.appendChild(b); }, 26500); }, 500); window.addEventListener('error', function(ev){ var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-later')) return;    var u = t && (t.tagName === 'SCRIPT' ? t.src : t.tagName === 'LINK' && t.rel === 'stylesheet' ? t.href : ''); if (u && window.RNJOY_BASE && (u.indexOf('/' + window.RNJOY_BASE) !== -1 || /\/react(-dom)?\//.test(u))) window.rnjoyRefresh(); }, true); })(); window.rnjoyRefresh(); }
var LESSONS = RNJOY.LESSONS;
var NOTES = RNJOY.NOTES;
var SBAR = RNJOY.SBAR;
var SBAR_PARTS = RNJOY.SBAR_PARTS;
function sbarReady(c){ var m = c && SBAR[c.id]; return !!(m && m.s && m.b && m.a && m.r && c.vitals); }
function LessonView(props){
  var l = LESSONS[props.index];
  var next = LESSONS[props.index + 1];
  return e(React.Fragment, null,
    e(BackBtn, {onClick:props.onBack, label:'Lessons'}),
    e('div', {className:'stack', style:{gap:'8px'}},
      e('span', {className:'eyebrow'}, 'Learn to chart · Lesson ' + (props.index + 1) + ' of ' + LESSONS.length + ' · ' + l.mins + ' min'),
      e('h1', null, l.title),
      e('p', {className:'muted'}, l.intro)),
    l.sections.map(function(sec, i){
      return e('div', {key:'s' + i, className:'panel'},
        e('h3', null, sec.h),
        e('p', {className:'prewrap'}, sec.p),
        sec.ex ? e('div', {className:'example'}, e('span', {className:'eyebrow'}, 'Example'), e('p', {className:'prewrap chart-font'}, sec.ex)) : null);
    }),
    e('div', {className:'panel key-points'},
      e('h3', null, 'Key points'),
      e('ul', {className:'debrief'}, l.keys.map(function(k, i){ return e('li', {key:'k' + i}, k); }))),
    next
      ? e('button', {className:'btn btn-primary btn-block', onClick:function(){ props.onOpen(props.index + 1); }}, 'Next lesson: ' + next.title)
      : e('button', {className:'btn btn-primary btn-block', onClick:props.onBack}, 'Back to all lessons'));
}
function DetectiveGame(props){
  var note = NOTES[props.index];
  var errIdx = [];
  note.segs.forEach(function(sg, i){ if (Array.isArray(sg) && sg[1]) errIdx.push(i); });
  var f = useState({}); var found = f[0], setFound = f[1];
  var w = useState(0); var wrong = w[0], setWrong = w[1];
  var m = useState(null); var msg = m[0], setMsg = m[1];
  var d = useState(false); var done = d[0], setDone = d[1];
  var fl = useState(-1); var flash = fl[0], setFlash = fl[1];
  var nFound = Object.keys(found).length;
  function tap(i){
    if (done) return;
    var sg = note.segs[i];
    if (sg[1]) {
      if (found[i]) return;
      var nf = Object.assign({}, found); nf[i] = true;
      setFound(nf);
      setMsg({ok:true, err:sg[1]});
      setFlash(-1);
      if (Object.keys(nf).length === errIdx.length) { setDone(true); if (wrong === 0 && props.onPerfect) props.onPerfect(); }
    } else {
      setWrong(wrong + 1);
      setFlash(i);
      setMsg({ok:false});
    }
  }
  var paras = [[]];
  note.segs.forEach(function(sg, i){
    if (sg.br) { paras.push([]); return; }
    var cls = 'seg';
    if (found[i]) cls += ' found';
    else if (done && sg[1]) cls += ' missed';
    else if (flash === i) cls += ' nope';
    paras[paras.length - 1].push(e('button', {key:'g' + i, className:cls, disabled:done && !sg[1], 'aria-pressed':!!found[i], onClick:function(){ tap(i); }}, sg[0]));
    paras[paras.length - 1].push(' ');
  });
  return e(React.Fragment, null,
    e('div', {className:'row between'},
      e(BackBtn, {onClick:props.onBack, label:'Notes'}),
      e('span', {className:'small muted num'}, 'Found ' + nFound + ' of ' + errIdx.length + (wrong ? ' · ' + wrong + ' wrong tap' + (wrong === 1 ? '' : 's') : ''))),
    e('div', {className:'stack', style:{gap:'4px'}},
      e('span', {className:'eyebrow'}, 'Chart Detective · ' + note.format),
      e('h1', null, note.title),
      e('p', {className:'muted small'}, note.client + ' (fictional)')),
    e('p', {className:'small'}, done ? 'Here is the full answer key.' : 'This note has ' + errIdx.length + ' mistakes. Tap any phrase you think is wrong.'),
    e('div', {className:'chart-paper chart-font'}, paras.map(function(p, i){ return e('p', {key:'p' + i}, p); })),
    msg && !done ? e('div', {className:'verdict ' + (msg.ok ? 'good' : 'bad'), role:'status'},
      msg.ok
        ? e('span', {className:'stack', style:{gap:'4px'}}, e('b', null, '✓ Found: ' + msg.err.type), e('span', {className:'small'}, msg.err.why), e('span', {className:'small'}, 'Better: ' + msg.err.fix))
        : e('span', null, '✕ That part is fine. Look again.')) : null,
    !done ? e('button', {className:'btn btn-ghost btn-block', onClick:function(){ setDone(true); }}, 'Show me the rest') : null,
    done ? e('div', {className:'panel'},
      e('span', {className:'eyebrow'}, 'Result'),
      e('div', {className:'big num'}, nFound + '/' + errIdx.length),
      e('p', {className:'muted'}, (nFound === errIdx.length ? (wrong === 0 ? 'Perfect: every mistake found with no wrong taps.' : 'All mistakes found.') : 'Some mistakes slipped past. Review them below.') + (wrong ? ' ' + wrong + ' wrong tap' + (wrong === 1 ? '' : 's') + '.' : ''))) : null,
    done ? e('div', {className:'list'}, errIdx.map(function(i){
      var er = note.segs[i][1];
      return e('div', {key:'r' + i, className:'li review'},
        e('span', {className:'grow'},
          e('span', {className:'row between'}, e('b', null, er.type), e('span', {className:'pill' + (found[i] ? ' good' : ' amber')}, found[i] ? 'Found' : 'Missed')),
          e('span', {className:'small chart-font strike'}, note.segs[i][0]),
          e('span', {className:'small'}, er.why),
          e('span', {className:'small'}, e('b', null, 'Better: '), er.fix)));
    })) : null,
    done ? e('div', {className:'btn-pair'},
      e('button', {className:'btn btn-ghost', onClick:props.onRestart}, 'Try again'),
      props.index + 1 < NOTES.length
        ? e('button', {className:'btn btn-primary', onClick:function(){ props.onOpen(props.index + 1); }}, 'Next note')
        : e('button', {className:'btn btn-primary', onClick:props.onBack}, 'All notes')) : null);
}
function SbarGame(props){
  var c = CASE[props.caseId];
  var st = SBAR[props.caseId];
  var s1 = useState(0); var part = s1[0], setPart = s1[1];
  var s2 = useState(-1); var picked = s2[0], setPicked = s2[1];
  var s3 = useState([]); var hist = s3[0], setHist = s3[1];
  var P = SBAR_PARTS[part];
  var opts = useMemo(function(){
    if (!P) return [];
    return shuffle([
      {t:st[P.k], ok:true, fb:'Clear, specific and in the right place.'},
      {t:st[P.wrongPart], ok:false, fb:P.wrongFb},
      {t:P.generic[0][0], ok:false, fb:P.generic[0][1]},
      {t:P.generic[1][0], ok:false, fb:P.generic[1][1]}
    ]);
  }, [part]);
  function choose(k){
    if (picked !== -1) return;
    setPicked(k);
    setHist(hist.concat([{letter:P.letter, name:P.name, chose:opts[k].t, ok:opts[k].ok, fb:opts[k].fb, best:st[P.k]}]));
  }
  function next(){ setPart(part + 1); setPicked(-1); try { window.scrollTo(0, 0); } catch (err) {} }
  var context = e('div', {className:'panel'},
    e('span', {className:'eyebrow'}, 'You are calling the provider about'),
    e('b', null, c.patient + ' (fictional)'),
    e('p', {className:'small'}, c.story),
    e('p', {className:'small muted'}, c.looks),
    e(VitalsPanel, {vitals:c.vitals, prev:null, extra:c.extra, norms:c.norms}));
  if (part >= SBAR_PARTS.length) {
    var score = hist.filter(function(h){ return h.ok; }).length;
    return e(React.Fragment, null,
      e(BackBtn, {onClick:props.onBack, label:'Patients'}),
      e('div', {className:'panel'},
        e('span', {className:'eyebrow'}, 'SBAR challenge · ' + c.patient),
        e('div', {className:'big num'}, score + '/4'),
        e('p', {className:'muted'}, score === 4 ? 'A clear, complete handoff. The provider knows exactly what is happening and what you need.' : score >= 2 ? 'A good start. Tighten the parts you missed so nothing gets lost.' : 'Review the model handoff below and try again.')),
      e('div', {className:'stack'},
        e('h2', null, 'Your handoff'),
        e('div', {className:'list'}, hist.map(function(h, i){
          return e('div', {key:'y' + i, className:'li review'},
            e('span', {className:'sbar-letter' + (h.ok ? ' ok' : ' no')}, h.letter),
            e('span', {className:'grow'},
              e('span', {className:'row between'}, e('b', null, h.name), e('span', {className:'pill' + (h.ok ? ' good' : ' bad')}, h.ok ? 'Right' : 'Needs work')),
              e('span', {className:'small'}, '“' + h.chose + '”'),
              h.ok ? null : e('span', {className:'small muted'}, h.fb)));
        }))),
      e('div', {className:'stack'},
        e('h2', null, 'Model SBAR'),
        e('div', {className:'panel chart-font sbar-model'}, SBAR_PARTS.map(function(p){
          return e('p', {key:p.k}, e('b', null, p.letter + ': '), st[p.k]);
        }))),
      e('div', {className:'btn-pair'},
        e('button', {className:'btn btn-ghost', onClick:props.onBack}, 'Other patients'),
        e('button', {className:'btn btn-primary', onClick:props.onRestart}, 'Try again')));
  }
  var shown = picked !== -1;
  return e(React.Fragment, null,
    e('div', {className:'row between'},
      e(BackBtn, {onClick:props.onBack, label:'Patients'}),
      e('span', {className:'small muted num'}, 'Part ' + (part + 1) + ' of 4')),
    e('div', {className:'sbar-track'}, SBAR_PARTS.map(function(p, i){
      var h = hist[i];
      return e('span', {key:p.k, className:'sbar-letter' + (h ? (h.ok ? ' ok' : ' no') : (i === part ? ' now' : ''))}, p.letter);
    })),
    part === 0 && !shown ? context : null,
    e('p', {className:'stem'}, P.letter + ' · ' + P.name + ': ' + P.q),
    e('div', {className:'opts'}, opts.map(function(o, k){
      var cls = 'opt';
      if (shown) cls += o.ok ? ' correct' : (k === picked ? ' wrong' : ' dim');
      return e('button', {key:'o' + part + '-' + k, className:cls, disabled:shown, onClick:function(){ choose(k); }},
        e('span', {className:'opt-top'}, e('span', {className:'letter'}, ['A','B','C','D'][k]), e('span', null, '“' + o.t + '”')),
        shown && (k === picked || o.ok) ? e('span', {className:'why'}, e('b', {className:o.ok ? 'ok' : 'no'}, o.ok ? 'Best: ' : 'Not this one: '), o.fb) : null);
    })),
    shown ? e('button', {className:'btn btn-primary btn-block', onClick:next}, part + 1 >= SBAR_PARTS.length ? 'See my handoff' : 'Next part') : null);
}
function Documentation(props){
  var v = useNavState('doc.view', {view:'home', i:0, run:0}); var st = v[0], setSt = v[1];
  function go(view, i){ setSt({view:view, i:i || 0, run:st.run + 1}); try { window.scrollTo(0, 0); } catch (err) {} }
  if (st.view === 'lesson') return e(LessonView, {key:'l' + st.i, index:st.i, onBack:function(){ go('lessons'); }, onOpen:function(i){ go('lesson', i); }});
  if (st.view === 'note') return e(DetectiveGame, {key:'n' + st.i + '-' + st.run, index:st.i, onPerfect:props.onDetectivePerfect, onBack:function(){ go('detective'); }, onOpen:function(i){ go('note', i); }, onRestart:function(){ go('note', st.i); }});
  if (st.view === 'sbarcase' && sbarReady(CASES[st.i])) return e(SbarGame, {key:'c' + st.i + '-' + st.run, caseId:CASES[st.i].id, onBack:function(){ go('sbar'); }, onRestart:function(){ go('sbarcase', st.i); }});
  if (st.view === 'lessons') return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ go('home'); }, label:'Document'}),
    e(Heading, {eyebrow:'Document · Learn to chart', title:'Lessons', sub:'Short lessons with real-style examples. All clients are fictional.'}),
    e('div', {className:'list'}, LESSONS.map(function(l, i){
      return e('button', {key:l.id, className:'li', onClick:function(){ go('lesson', i); }},
        e('span', {className:'grow'}, e('span', {className:'row between'}, e('b', null, l.title), e('span', {className:'small muted num'}, l.mins + ' min')), e('span', {className:'small muted'}, l.intro.split('. ')[0] + '.')));
    })));
  if (st.view === 'detective') return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ go('home'); }, label:'Document'}),
    e(Heading, {eyebrow:'Document · Chart Detective', title:'Find the mistakes', sub:'Each note hides 3 to 5 charting mistakes: missing times, opinions, vague wording, banned abbreviations and more. Tap the phrases you think are wrong.'}),
    e('div', {className:'list'}, NOTES.map(function(n, i){
      var count = n.segs.filter(function(sg){ return Array.isArray(sg) && sg[1]; }).length;
      return e('button', {key:n.id, className:'li', onClick:function(){ go('note', i); }},
        e('span', {className:'grow'}, e('span', {className:'row between'}, e('b', null, n.title), e('span', {className:'pill'}, n.format)), e('span', {className:'small muted'}, n.client + ' · ' + count + ' mistakes')));
    })));
  if (st.view === 'sbar' || st.view === 'sbarcase') return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ go('home'); }, label:'Document'}),
    e(Heading, {eyebrow:'Document · SBAR challenge', title:'Pick a patient', sub:'Build an SBAR call to the provider by choosing the best statement for each part. These are the same fictional patients as in Simulate.'}),
    e('div', {className:'list'}, CASES.map(function(c, i){
      if (!sbarReady(c)) return null;
      return e('button', {key:c.id, className:'li', onClick:function(){ go('sbarcase', i); }},
        e('span', {className:'grow'}, e('span', {className:'row between'}, e('b', null, c.patient), e('span', {className:'pill'}, c.topic)), e('span', {className:'small muted'}, c.title + ' · ' + c.blurb)));
    })));
  return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ props.go('simulate'); }, label:'Simulate'}),
    e(Heading, {eyebrow:'Document', title:'Charting and handoff', sub:'Learn how to chart, practice spotting mistakes, and build clear SBAR handoffs.'}),
    e('div', {className:'list'},
      e('button', {className:'li', onClick:function(){ go('lessons'); }},
        e('span', {className:'grow'}, e('b', null, 'Learn to chart'), e('span', {className:'small muted'}, LESSONS.length + ' short lessons: SBAR, nursing notes, incident reports and golden rules'))),
      e('button', {className:'li', onClick:function(){ go('detective'); }},
        e('span', {className:'grow'}, e('b', null, 'Chart Detective'), e('span', {className:'small muted'}, 'Find the hidden mistakes in ' + NOTES.length + ' sample nursing notes'))),
      e('button', {className:'li', onClick:function(){ go('sbar'); }},
        e('span', {className:'grow'}, e('b', null, 'SBAR challenge'), e('span', {className:'small muted'}, 'Build a handoff for any of the ' + CASES.filter(sbarReady).length + ' simulator patients')))),
    e('p', {className:'note'}, 'All clients are fictional. Follow your facility’s own documentation policies and approved abbreviation list.'));
}
