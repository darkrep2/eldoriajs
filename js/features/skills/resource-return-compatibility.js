/* Keeps the resource-return hook previously bundled with the retired
   constellation tree. The Codex owns the active talent graph. */
(function () {
  'use strict';
  if (typeof doSpec !== 'function') return;

  const previousDoSpec = doSpec;
  doSpec = async function (unit, spec, label, picked) {
    const result = await previousDoSpec.apply(this, arguments);
    const meta = spec && spec._pathMeta;

    if (unit && unit.isP && meta && meta.resourceReturn > 0) {
      if (unit.cls === 'warrior' && typeof gainWarriorRage === 'function') {
        gainWarriorRage(unit, meta.resourceReturn, 'talent');
      } else if (unit.mp !== undefined) {
        unit.mp = Math.min(unit.maxMp || unit.mp, unit.mp + meta.resourceReturn);
      }
    }
    return result;
  };
})();
