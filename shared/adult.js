/* Control compartido del modo +18 entre el selector principal y los juegos.
   Se carga síncrono en <head> para evitar parpadeos antes del primer paint. */
(function (root, factory) {
  var api = factory(typeof document !== "undefined" ? document : null, root);
  if (typeof module === "object" && module && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.JuegosAdult = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function (doc, win) {
  "use strict";

  var KEY = "juegos-adult-mode";
  var memoryEnabled = null;

  function getDoc(targetDoc) {
    return targetDoc || doc;
  }

  function getWin(targetWin) {
    return targetWin || win;
  }

  function isEnabled(targetWin) {
    var w = getWin(targetWin);
    try {
      if (w && w.localStorage && typeof w.localStorage.getItem === "function") {
        return w.localStorage.getItem(KEY) === "on";
      }
    } catch (e) {
      return memoryEnabled === true;
    }
    return memoryEnabled === true;
  }

  function apply(enabled, persist, targetDoc, targetWin) {
    var d = getDoc(targetDoc);
    var w = getWin(targetWin);
    var on = Boolean(enabled);

    if (d && d.documentElement && d.documentElement.dataset) {
      d.documentElement.dataset.adult = on ? "on" : "off";
    }

    if (persist) {
      memoryEnabled = on;
      try {
        if (w && w.localStorage && typeof w.localStorage.setItem === "function") {
          w.localStorage.setItem(KEY, on ? "on" : "off");
        }
      } catch (e) {}
    }

    return on;
  }

  function setEnabled(enabled, targetDoc, targetWin) {
    return apply(enabled, true, targetDoc, targetWin);
  }

  function filterLevels(allLevels, adultLevels, targetWin) {
    if (!Array.isArray(allLevels)) return [];
    if (isEnabled(targetWin) || !Array.isArray(adultLevels) || adultLevels.length === 0) {
      return allLevels.slice();
    }
    return allLevels.filter(function (level) {
      return adultLevels.indexOf(level) === -1;
    });
  }

  function resolveLevel(requested, fallback, adultLevels, targetWin) {
    if (!isEnabled(targetWin) && Array.isArray(adultLevels) && adultLevels.indexOf(requested) !== -1) {
      return fallback;
    }
    return requested;
  }

  if (doc && doc.documentElement) {
    apply(isEnabled(win), false, doc, win);
  }

  return {
    KEY: KEY,
    isEnabled: isEnabled,
    apply: apply,
    setEnabled: setEnabled,
    filterLevels: filterLevels,
    resolveLevel: resolveLevel
  };
});
