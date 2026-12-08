(function (root) {
  'use strict';

  function scrollAngle(position, maximum, reducedMotion) {
    if (reducedMotion || maximum <= 0) return 0;
    return Math.min(1, Math.max(0, position / maximum)) * 540;
  }

  function nextTraceStep(step) {
    return (step + 1) % 4;
  }

  const api = { scrollAngle, nextTraceStep };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.PlatformModel = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
