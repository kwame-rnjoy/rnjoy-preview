/* RNJoy Prep: feature switches. Anything that isn't finished stays OFF here, so it can be merged and published without students seeing it.
 * To try a switched-off feature in your own browser only (nobody else is affected), open the browser console and run, for example:
 *   localStorage.setItem('rnjoy.features', '{"patientsYouFollow":true}')   then reload.   To undo: localStorage.removeItem('rnjoy.features')
 * patientsYouFollow: "Patients You Follow" with 12 patients × 5 chapters (growing chart, Next Gen items, choices that carry forward,
 *   end-of-story summary). ON since November 9, 2026. OFF would bring back the original two stories (Mr. Johnson and Ms. Brown, 3 chapters each).
 * upgrades: the plan buttons that open Stripe Checkout. OFF = upgrade cards and the landing page say "Premium coming soon" (accounts,
 *   sign-up and lifetime codes still work). Switch ON only after Stripe has live keys (go-live checklist in PAYMENTS-STATUS.md).
 *   To test upgrading in your own browser: localStorage.setItem('rnjoy.features', '{"upgrades":true}') then reload.
 * (The old crashFreeLimit switch is gone: "Your Patient Is Crashing" now gives patients #1–#3 free, set in js/plan.js.) */
"use strict";
var FEATURES = {patientsYouFollow:true, upgrades:true};
(function(){
  try {
    var o = JSON.parse(localStorage.getItem('rnjoy.features') || '{}');
    Object.keys(FEATURES).forEach(function(k){ if (o && typeof o[k] === 'boolean') FEATURES[k] = o[k]; });
  } catch (err) {}
})();
