// ---------- German pronunciation playback ----------
// Stored/server audio only: every speaker button plays
// /api/pronounce?q=<German text> (real German TTS, CDN/browser cached
// after first play). The device's speechSynthesis is deliberately NOT
// used — many phones have no German voice and an English voice reading
// German teaches wrong pronunciation. On error we show a Bengali note;
// there is never a device-voice fallback.
//
// Buttons anywhere opt in with data-speak-text="..."; one capture-phase
// delegated listener handles them all, so dynamically rendered cards
// (home, library, games, path, grammar) need no per-card wiring.
(function () {
  "use strict";

  var ERROR_MSG =
    "উচ্চারণটা এখন শোনা যাচ্ছে না — internet connection দেখে আবার চেষ্টা করো।";

  var audio = null; // single reused Audio element
  var playToken = 0; // increments per tap; stale events are ignored
  var activeBtn = null;
  var toastTimer = null;

  function audioUrl(text) {
    return (window.dwApi ? window.dwApi("/api/pronounce") : "/api/pronounce") + "?v=2&q=" + encodeURIComponent(text); // v2: duration-guarded audio
  }

  function showNote(message) {
    var el = document.getElementById("app-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "app-toast";
      el.className = "app-toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.remove("show");
    void el.offsetWidth; // restart the pop animation on repeat taps
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 3600);
  }

  function setBtnState(btn, state) { // state: "loading" | "playing" | ""
    if (activeBtn && activeBtn !== btn) {
      activeBtn.classList.remove("loading", "speaking");
      activeBtn.removeAttribute("aria-pressed");
    }
    activeBtn = state ? btn : null;
    if (!btn) return;
    btn.classList.toggle("loading", state === "loading");
    btn.classList.toggle("speaking", state === "playing");
    if (state) btn.setAttribute("aria-pressed", "true");
    else btn.removeAttribute("aria-pressed");
  }

  function ensureAudio() {
    if (audio) return audio;
    audio = new window.Audio();
    audio.preload = "auto";
    audio.addEventListener("playing", function () {
      if (activeBtn) setBtnState(activeBtn, "playing");
    });
    audio.addEventListener("ended", function () { setBtnState(activeBtn, ""); });
    audio.addEventListener("error", function () {
      // Only the current tap's failure is reported; an error from a
      // src we already replaced must not toast over the new playback.
      if (!activeBtn) return;
      setBtnState(activeBtn, "");
      showNote(ERROR_MSG);
    });
    return audio;
  }

  function play(text, btn) {
    var clean = String(text || "").trim();
    if (!clean) return false;
    var token = ++playToken;
    var el = ensureAudio();
    // A new tap stops whatever is currently playing/loading.
    el.pause();
    try { el.currentTime = 0; } catch (e) { /* not loaded yet */ }
    setBtnState(btn, "loading");
    el.src = audioUrl(clean);
    var promise = el.play();
    if (promise && typeof promise.catch === "function") {
      promise.catch(function (err) {
        if (token !== playToken) return; // superseded by a newer tap
        if (err && err.name === "AbortError") return; // interrupted load
        setBtnState(btn, "");
        showNote(ERROR_MSG);
      });
    }
    return true;
  }

  // Capture phase: speaker buttons often sit inside clickable cards
  // (flashcard flip, combined article card). Handling the tap before
  // it reaches the card means listening never flips/answers anything.
  document.addEventListener("click", function (e) {
    var btn = e.target && e.target.closest
      ? e.target.closest("[data-speak-text]") : null;
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    play(btn.getAttribute("data-speak-text"), btn);
    document.dispatchEvent(new window.CustomEvent("deutsch-speak", {
      detail: { text: btn.getAttribute("data-speak-text") },
    }));
  }, true);

  // Enter/Space on a focused speaker must not bubble into the card's
  // flip handler; the native button click still fires and is handled
  // above.
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" && e.key !== " ") return;
    var btn = e.target && e.target.closest
      ? e.target.closest("[data-speak-text]") : null;
    if (btn) e.stopPropagation();
  }, true);

  window.DeutschPronounce = { play: play, audioUrl: audioUrl, ERROR_MSG: ERROR_MSG };
})();
