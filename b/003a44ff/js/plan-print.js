/* RNJoy Prep: the printable study plan (cheat.html?plan=1), drawn in the same light style as the cheat sheets. The app puts the plan
 * in sessionStorage 'rnjoy.planPrint' (js/plan-screen.js planPrint) and opens the page; js/cheat-print.js does the printing. */
"use strict";

function planSheet(){
  var p = null;
  try { p = JSON.parse(sessionStorage.getItem('rnjoy.planPrint') || 'null'); } catch (err) {}
  return p && Array.isArray(p.days) && p.days.length ? {title:'My Study Plan', kind:'plan', plan:p} : null;
}
function planSheetHTML(s){
  var p = s.plan, months = ['January','February','March','April','May','June','July','August','September','October','November','December'], at = '';
  /* the app's lock (js/plan.js LockIcon) */
  var lock = '<svg class="sp-lock" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="Premium"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/></svg>';
  function card(day){
    return '<section class="cs-box sp-day sp-' + csEsc(day.type) + '"><h2>' + csEsc(day.name) + '</h2><p class="sp-what">' + csEsc(day.text) + '</p>' +
      (day.items.length ? '<ul class="sp-list">' + day.items.map(function(it){
        return '<li><span class="sp-tick">' + (it.on ? '✓' : '') + '</span><span class="sp-t">' + csEsc(it.t) + '</span><span class="sp-m">' + csEsc(it.m) + '</span></li>'; }).join('') +
        (day.lock ? '<li class="sp-locked">' + lock + '<span class="sp-t">' + csEsc(day.lock.t) + '</span><span class="sp-m">' + csEsc(day.lock.m) + '</span></li>' : '') + '</ul>'
        : '<p class="sp-rest">No study tasks today.</p>') + '</section>';
  }
  var groups = [];
  p.days.forEach(function(day){ var k = day.date.slice(0, 7); if (k !== at) { at = k; groups.push({h:months[+k.slice(5) - 1] + ' ' + k.slice(0, 4), days:[]}); } groups[groups.length - 1].days.push(day); });
  return '<article class="cs-page sp-doc">' +
    '<header class="cs-head"><img src="logo.svg" alt="RNJoy Prep logo" width="44" height="44"><div>' +
      '<p class="cs-brand">RNJoy Prep · Study plan</p><h1>' + csEsc(p.title) + '</h1><p class="cs-sub">' + csEsc(p.sub) + '</p></div></header>' +
    '<p class="cs-nclex"><b>Fell behind?</b> Open My Study Plan in the app and tap “Catch me up”. It spreads the missed work out, at most one extra task a day. The app also updates the days ahead as you study, so print again any time.</p>' +
    (p.lockNote ? '<p class="sp-locknote">' + lock + '<span>' + csEsc(p.lockNote) + '</span></p>' : '') +
    groups.map(function(g){   /* the month's heading stays with its first two days */
      return '<div class="sp-lead"><h2 class="sp-month">' + g.h + '</h2><div class="cs-grid">' + g.days.slice(0, 2).map(card).join('') + '</div></div>' +
        (g.days.length > 2 ? '<div class="cs-grid">' + g.days.slice(2).map(card).join('') + '</div>' : ''); }).join('') +
    '<footer class="cs-foot"><span>For study purposes only. Times are estimates, and a plan can’t promise a result.</span><b>rnjoyprep.com</b></footer>' +
  '</article>';
}
