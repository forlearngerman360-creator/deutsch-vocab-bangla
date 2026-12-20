// PWA: service worker registration + install prompt handling.
// The installed app loads the live website, so every website update
// automatically reaches the app (network-first service worker).
(function () {
  "use strict";

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("/sw.js").catch(function () { /* offline support is optional */ });
    });
  }

  var deferredPrompt = null;
  var isStandalone = window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;
  var isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

  function els() {
    return {
      card: document.getElementById("install-card"),
      buttons: Array.prototype.slice.call(document.querySelectorAll("[data-install-app]")),
      hint: document.getElementById("install-hint")
    };
  }

  function refresh() {
    var ui = els();
    if (isStandalone) {
      if (ui.card) ui.card.classList.add("hidden");
      ui.buttons.forEach(function (b) { b.classList.add("hidden"); });
      return;
    }
    if (ui.card) ui.card.classList.remove("hidden");
    ui.buttons.forEach(function (b) {
      // Footer pill only when install is actually possible (or iOS guide).
      if (b.id === "install-footer-btn") {
        b.classList.toggle("hidden", !deferredPrompt && !isIOS);
      } else {
        b.classList.remove("hidden");
      }
    });
    if (ui.hint) {
      ui.hint.textContent = deferredPrompt
        ? "এক click-এ phone-এর home screen-এ app হয়ে যাবে। Website update হলে app-ও নিজে নিজে update হবে।"
        : isIOS
          ? "iPhone/iPad-এ: Safari-র Share button (⬆) চাপ দিয়ে “Add to Home Screen” বেছে নাও।"
          : "Browser-এর menu (⋮) থেকে “Install app” / “Add to Home Screen” বেছে নিলেই app হয়ে যাবে।";
    }
  }

  window.addEventListener("beforeinstallprompt", function (event) {
    event.preventDefault();
    deferredPrompt = event;
    refresh();
  });

  window.addEventListener("appinstalled", function () {
    deferredPrompt = null;
    isStandalone = true;
    refresh();
  });

  document.addEventListener("click", function (event) {
    var btn = event.target.closest ? event.target.closest("[data-install-app]") : null;
    if (!btn) return;
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then(function () {
        deferredPrompt = null;
        refresh();
      }).catch(function () { deferredPrompt = null; refresh(); });
    } else {
      // No native prompt (iOS / already dismissed): show the guide in Settings.
      var settingsTab = document.querySelector('.tab[data-tab="settings"]');
      if (settingsTab && btn.id === "install-footer-btn") settingsTab.click();
      var card = document.getElementById("install-card");
      if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
      refresh();
    }
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", refresh);
  } else {
    refresh();
  }
})();
