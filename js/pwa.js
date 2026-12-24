// Service worker registration only (silent auto-update + offline
// fallback). No install prompts or buttons anywhere in the UI.
(function () {
  "use strict";
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("/sw.js")
        .catch(function () { /* offline support is optional */ });
    });
  }
})();
