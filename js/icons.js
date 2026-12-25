/* Premium inline SVG icon set (no emoji UI icons).
   Replaces emoji/glyph icons inside UI controls and headings with
   modern stroke SVGs matching the green glass design. Text labels
   stay untouched; chat messages and book/user content are not
   rewritten. Dynamic content is handled with a MutationObserver. */
(function () {
  "use strict";
  var P = {
    volume: '<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.4 5.6a9 9 0 0 1 0 12.8"/>',
    "volume-x": '<path d="M11 5 6 9H3v6h3l5 4z"/><path d="m16 9 5 6M21 9l-5 6"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
    book: '<path d="M2 4h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7z"/>',
    books: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><path d="M9 7h7M9 11h5"/>',
    type: '<path d="M5 7V5h14v2M12 5v14M9 19h6"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/>',
    home: '<path d="m3 10.5 9-7 9 7"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/>',
    route: '<circle cx="6" cy="19" r="3"/><circle cx="18" cy="5" r="3"/><path d="M9 19h7a4 4 0 0 0 0-8H8a4 4 0 0 1 0-8h1"/>',
    play: '<path d="m8 5 11 7-11 7z"/>',
    pencil: '<path d="M17 3a2.8 2.8 0 1 1 4 4L8 20l-5 1 1-5z"/><path d="m14.5 5.5 4 4"/>',
    chart: '<path d="M3 3v18h18"/><path d="M8 17v-6M13 17V7M18 17v-3"/>',
    settings: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
    chat: '<path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2-5.6A8.5 8.5 0 1 1 21 11.5Z"/><circle cx="8" cy="11.5" r="1" fill="currentColor" stroke="none"/><circle cx="12" cy="11.5" r="1" fill="currentColor" stroke="none"/><circle cx="16" cy="11.5" r="1" fill="currentColor" stroke="none"/>',
    flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    trophy: '<path d="M8 21h8m-4-4v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4a1 1 0 0 0-1 1c0 2.2 1.8 4 4 4M17 6h3a1 1 0 0 1 1 1c0 2.2-1.8 4-4 4"/>',
    medal: '<circle cx="12" cy="14" r="5"/><path d="m8.5 9.5-3-6h5l1.5 3 1.5-3h5l-3 6"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
    gift: '<rect x="3" y="8" width="18" height="4"/><path d="M5 12v9h14v-9M12 8v13M12 8s-4.5.2-4.5-2.3C7.5 3.4 12 3.6 12 8Zm0 0s4.5.2 4.5-2.3C16.5 3.4 12 3.6 12 8Z"/>',
    grad: '<path d="m12 4 10 5-10 5L2 9z"/><path d="M6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5M22 9v5"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6L12 16.8 6.6 19.6l1.1-6L3.2 9.4l6.1-.8z"/>',
    cards: '<rect x="3" y="6" width="13" height="15" rx="2"/><path d="M8 6V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-3"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 21a7.5 7.5 0 0 1 15 0"/>',
    users: '<circle cx="9" cy="8.5" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 5.6a3.5 3.5 0 0 1 0 6.3M17.5 14.2a6.5 6.5 0 0 1 4 5.8"/>',
    camera: '<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z"/><circle cx="12" cy="14" r="3.5"/>',
    bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 1 3.5 10.9c-.7.5-1 1-1.1 2.1h-4.8c-.1-1.1-.4-1.6-1.1-2.1A6 6 0 0 1 12 3Z"/>',
    check: '<path d="m4.5 12.5 5 5 10-11"/>',
    "check-circle": '<circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.5 2.5 4.5-5"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    "x-circle": '<circle cx="12" cy="12" r="9"/><path d="m9.5 9.5 5 5m0-5-5 5"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3m-8 0 1 14h8l1-14M10 11v6m4-6v6"/>',
    share: '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="m8.2 10.8 7.6-3.6m-7.6 6 7.6 3.6"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    key: '<circle cx="8" cy="15" r="4.5"/><path d="m11.2 11.8 8.3-8.3M16 7l3 3M13.5 9.5l2 2"/>',
    ban: '<circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/>',
    mega: '<path d="m3 11 14-6v14L3 13z"/><path d="M7 13v5a2 2 0 0 0 4 0v-3.5M20 9a4 4 0 0 1 0 6"/>',
    party: '<path d="M5 21 9.5 9.5M5 21l-1-5 5 1M9.5 9.5 15 4l5 5-5.5 5.5z"/><path d="M15 2v2m4.5.5-1.4 1.4M21 9h-2M6 3.5 7.5 5M3 8h2"/>',
    muscle: '<path d="M7 11a4 4 0 0 1 8 0v2h3a2 2 0 0 1 2 2v1a5 5 0 0 1-5 5h-2a6 6 0 0 1-6-6z"/><path d="M7 11V6a3 3 0 0 1 6 0"/>',
    eye: '<path d="M2.5 12S6 5 12 5s9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7Z"/><circle cx="12" cy="12" r="3"/>',
    headphones: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="7" rx="2"/><rect x="17" y="14" width="4" height="7" rx="2"/>',
    heart: '<path d="M12 20.5S4 15.5 4 9.8A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.8c0 5.7-8 10.7-8 10.7Z"/>',
    sparkles: '<path d="M12 3l1.7 4.8L18.5 9.5l-4.8 1.7L12 16l-1.7-4.8L5.5 9.5l4.8-1.7z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
    bot: '<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 8V4m-3 0h6"/><circle cx="9" cy="14" r="1" fill="currentColor" stroke="none"/><circle cx="15" cy="14" r="1" fill="currentColor" stroke="none"/><path d="M9.5 17.5h5"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m4 18 5-5 3 3 3-3 5 5"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 7 8.5 6 8.5-6"/>',
    shield: '<path d="M12 3 5 5.5v5.7c0 4.6 3 7.7 7 9.3 4-1.6 7-4.7 7-9.3V5.5z"/><path d="m9 11.5 2 2 4-4"/>',
    coffee: '<path d="M4 9h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M7 5.5c0-1 .8-1.2.8-2.2M11 5.5c0-1 .8-1.2.8-2.2"/>',
    leaf: '<path d="M5 19C5 10 11 4.5 20 4c.5 9-5 15-14 15"/><path d="M5 19c2-5 5.5-8.5 10-11"/>',
    zap: '<path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5z"/>',
    refresh: '<path d="M20 12a8 8 0 1 1-2.3-5.6M20 3v5h-5"/>',
    shuffle: '<path d="M3 7h4l10 10h4m0 0-3-3m3 3-3 3M3 17h4l2.5-2.5M13.5 9.5 17 7h4m0 0-3-3m3 3-3 3"/>',
    fullscreen: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10.5 5-3v9l-5-3"/>',
    file: '<path d="M6 2h8l4 4v16H6z"/><path d="M14 2v4h4"/>',
    archive: '<rect x="3" y="4" width="18" height="5"/><path d="M5 9v11h14V9M10 13h4"/>',
    briefcase: '<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M9 8V6a3 3 0 0 1 3-3v0a3 3 0 0 1 3 3v2M3 13h18"/>',
    building: '<path d="M5 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M15 10h3a1 1 0 0 1 1 1v10M3 21h18"/><path d="M8.5 7h.01M11.5 7h.01M8.5 11h.01M11.5 11h.01M8.5 15h.01M11.5 15h.01"/>',
    plane: '<path d="M3 11.5 21 4l-4.5 16-4-6.5z"/><path d="m12.5 13.5 4-5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
    alert: '<path d="M12 3 2.5 20h19z"/><path d="M12 10v4m0 3h.01"/>',
    pin: '<path d="M12 21s-6.5-5.4-6.5-10.5a6.5 6.5 0 0 1 13 0C18.5 15.6 12 21 12 21Z"/><circle cx="12" cy="10.5" r="2.3"/>',
    scissors: '<circle cx="6" cy="7" r="2.5"/><circle cx="6" cy="17" r="2.5"/><path d="m8 8.5 12 8m0-9-12 8"/>',
    music: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
    chevron: '<path d="m6 9 6 6 6-6"/>',
    wave: '<path d="M8 12V6.5a1.5 1.5 0 0 1 3 0V11m0-6.5v-1a1.5 1.5 0 0 1 3 0V11m0-6a1.5 1.5 0 0 1 3 0v7m0-4a1.5 1.5 0 0 1 3 0v5a8 8 0 0 1-8 8h-1c-3.5 0-5.5-1.8-7-5L3 12.6c-.4-1 .8-2 1.7-1.4L6 12"/>'
  };
  var MAP = {
    "🔊":"volume","🔇":"volume-x","🌙":"moon","☀️":"sun","☀":"sun",
    "📖":"book","📕":"book","📚":"books","🔤":"type","🔍":"search",
    "⌂":"home","▤":"books","🏠":"home","🛤️":"route","🛤":"route","▶":"play",
    "✎":"pencil","✏️":"pencil","✏":"pencil","✍️":"pencil","✍":"pencil",
    "↗":"chart","📊":"chart","⚙":"settings","💬":"chat","🗣️":"chat","🗣":"chat",
    "🔥":"flame","🏆":"trophy","🏅":"medal","🥇":"medal","🥈":"medal","🥉":"medal",
    "🎯":"target","🎁":"gift","🎓":"grad","⭐":"star","★":"star","☆":"star",
    "🃏":"cards","👤":"user","👥":"users","👨":"user","👩":"user","👧":"user",
    "📷":"camera","💡":"bulb","✓":"check","✅":"check-circle",
    "✕":"x","❌":"x-circle","✗":"x","🗑️":"trash","🗑":"trash",
    "🤝":"share","🌍":"globe","🌐":"globe","🔒":"lock","🔑":"key",
    "🚫":"ban","📣":"mega","🎉":"party","💪":"muscle","👀":"eye",
    "🎧":"headphones","💚":"heart","✨":"sparkles","🤖":"bot",
    "🖼️":"image","🖼":"image","📧":"mail","🛡️":"shield","🛡":"shield",
    "☕":"coffee","🌱":"leaf","🌿":"leaf","🌳":"leaf","🔀":"shuffle",
    "⛶":"fullscreen","🎬":"video","📄":"file","🗄️":"archive","🗄":"archive",
    "💼":"briefcase","🏙️":"building","🏙":"building","🏥":"building","🏛️":"building","🏛":"building",
    "✈️":"plane","✈":"plane","⚠️":"alert","⚠":"alert","📍":"pin",
    "✂️":"scissors","✂":"scissors","🎶":"music","👋":"wave",
    "🦜":"sparkles","🤔":"bulb","😴":"moon","🤫":"volume-x","🎭":"sparkles",
    "🧥":"user","🍞":"coffee","💶":"chart","🎒":"briefcase","📱":"file",
    "🚌":"route","🏃":"zap","🌦️":"sun","☁️":"sun","☁":"sun","➕":"sparkles",
    "🚧":"alert","🛠️":"settings","🛠":"settings"
  };
  var KEYS = Object.keys(MAP).sort(function (a, b) { return b.length - a.length; });
  var SEL = "button,h1,h2,h3,h4,label,.tab-icon,.dash-stat-icon,.goal-icon," +
    ".streak-pill,.vocab-search-icon,.point-icon,.library-mode-btn,.ask-badge," +
    ".section-head,.league-strip,.goal-gift,.crop-zoom-label";
  function svg(name) {
    var s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    s.setAttribute("viewBox", "0 0 24 24");
    s.setAttribute("class", "ui-icon");
    s.setAttribute("aria-hidden", "true");
    s.setAttribute("fill", "none");
    s.setAttribute("stroke", "currentColor");
    s.setAttribute("stroke-width", "2");
    s.setAttribute("stroke-linecap", "round");
    s.setAttribute("stroke-linejoin", "round");
    s.innerHTML = P[name] || P.sparkles;
    return s;
  }
  function iconizeTextNode(node) {
    var text = node.nodeValue, hit = null, idx = -1;
    for (var i = 0; i < KEYS.length; i++) {
      idx = text.indexOf(KEYS[i]);
      if (idx >= 0) { hit = KEYS[i]; break; }
    }
    if (!hit) return false;
    var parent = node.parentNode;
    if (!parent) return false;
    var before = text.slice(0, idx), after = text.slice(idx + hit.length);
    if (after) parent.insertBefore(document.createTextNode(after), node.nextSibling);
    parent.insertBefore(svg(MAP[hit]), node.nextSibling);
    node.nodeValue = before;
    return true;
  }
  function scan(root) {
    if (!root || root.nodeType !== 1) root = document.body;
    if (!root) return;
    root.querySelectorAll("[data-icon]").forEach(function (el) {
      if (!el.firstChild) el.appendChild(svg(el.getAttribute("data-icon")));
    });
    var els = [];
    if (root.matches && root.matches(SEL)) els.push(root);
    root.querySelectorAll(SEL).forEach(function (el) { els.push(el); });
    els.forEach(function (el) {
      if (el.closest(".ask-msg,textarea,input,[data-no-icon]")) return;
      var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      var nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      nodes.forEach(function (n) {
        var guard = 0;
        while (iconizeTextNode(n) && guard++ < 8) { /* next emoji in same node */ }
      });
    });
  }
  var busy = false, queued = false;
  function run() {
    if (busy) { queued = true; return; }
    busy = true;
    try { scan(document.body); } catch (e) { /* icons are cosmetic */ }
    busy = false;
    if (queued) { queued = false; requestAnimationFrame(run); }
  }
  function start() {
    run();
    new MutationObserver(function () { requestAnimationFrame(run); })
      .observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", start);
  else start();
  window.UI_ICONS = { scan: run, svg: svg };
})();
