"use strict";
var FEATURES = {patientsYouFollow:true, upgrades:true};
(function(){
  try {
    var o = JSON.parse(localStorage.getItem('rnjoy.features') || '{}');
    Object.keys(FEATURES).forEach(function(k){ if (o && typeof o[k] === 'boolean') FEATURES[k] = o[k]; });
  } catch (err) {}
})();
