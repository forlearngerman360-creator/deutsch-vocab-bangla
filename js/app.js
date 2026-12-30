import { WORDS, LEVELS } from "./data.js";
import { COURSE } from "./course.js";
import { COURSE_A2 } from "./course-a2.js";
import { COURSE_B1 } from "./course-b1.js";
import { NETZWERK_A1_K1 } from "./netzwerk-course.js";
import { GRAMMAR, GRAMMAR_LEVELS, GRAMMAR_COMING_SOON } from "./grammar.js";
import {
  FIREBASE_MODE, initAuth, signUp, signIn, signInGoogle, linkPassword,
  resetPassword, signOutUser, loadProgress, saveProgress,
  resendVerification, checkEmailVerified, needsEmailVerification, isEstablishedProgress,
  publishLeaderboard, fetchLeaderboard,
  lookupUsername, claimUsername, releaseUsername, listAnnouncements,
} from "./auth.js";
import {
  normalizeUsername, usernameProblem, suggestUsername,
} from "./social.js";
import { initBooks, renderBooks, resetBooks } from "./books.js";

const $ = (id) => document.getElementById(id);
const bn = (n) => String(n).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[d]);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const todayStr = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);
const wordById = (id) => WORDS.find((w) => w.id === id);
// ---------- Smart confusable distractors (AL) ----------
// Quiz options should be hard to tell apart, not random easy words:
// answer Chefin (নারী বস) must offer Chef too. Priority: gender pair /
// same root (Chef/Chefin, Lehrer/Lehrerin, der/die Deutsche), then
// same topic+type, similar spelling (prefix/suffix like -in/-ung/-heit),
// same article/type, then random. Options stay distinct; correct once.
const normWord = (w) => String(w).toLowerCase()
  .replace(/ä/g, "a").replace(/ö/g, "o").replace(/ü/g, "u").replace(/ß/g, "ss");
function genderPair(a, b) {
  const x = normWord(a), y = normWord(b);
  if (x === y) return true; // der/die Deutsche, der/die Bekannte
  if (x + "in" === y || y + "in" === x) return true; // Chef/Chefin
  const root = (v) => v.replace(/(mann|frau)$/, "");
  return root(x) === root(y) && root(x).length >= 3 && x !== y; // Kaufmann/Kauffrau
}
function editDistance(a, b) {
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return dp[a.length][b.length];
}
function confusableScore(w, x) {
  let score = Math.random() * 4; // tie-break variety
  if (genderPair(w.word, x.word)) score += 1000;
  if (x.level === w.level) score += 40; else score -= 25;
  if (x.topic === w.topic && x.type === w.type) score += 120;
  else if (x.topic === w.topic) score += 55;
  else if (x.type === w.type) score += 30;
  if (x.label && x.label === w.label) score += 25;
  if (w.article && x.article === w.article) score += 20;
  const a = normWord(w.word), b = normWord(x.word);
  let pre = 0;
  while (pre < Math.min(a.length, b.length) && a[pre] === b[pre]) pre += 1;
  if (pre >= 3) score += pre * 9;
  let suf = 0;
  while (suf < Math.min(a.length, b.length) &&
         a[a.length - 1 - suf] === b[b.length - 1 - suf]) suf += 1;
  if (suf >= 3) score += suf * 8;
  const dist = editDistance(a, b);
  if (dist <= 2) score += 90; else if (dist <= 3 && a.length >= 7) score += 45;
  return score;
}
// distinctKey: the option text shown ("meaning" or "word") must differ;
// meaning always differs so no second option is also a correct answer.
function meaningSenses(m) {
  return String(m || "").split(/[;,/]/).map((x) => x.trim()).filter(Boolean);
}
function confusableDistractors(w, count = 3, distinctKey = "meaning") {
  const seen = new Set([w[distinctKey], w.meaning]);
  const mySenses = new Set(meaningSenses(w.meaning));
  const ranked = WORDS
    .filter((x) => x.level === w.level && x.id !== w.id &&
      x.meaning !== w.meaning && x[distinctKey] !== w[distinctKey])
    .map((x) => ({ x, score: confusableScore(w, x) }))
    .sort((p, q) => q.score - p.score);
  const picked = [];
  for (const { x } of ranked) {
    if (seen.has(x[distinctKey]) || seen.has(x.meaning)) continue;
    // A distractor sharing one sense with the answer (Bank = ব্যাংক; বেঞ্চ
    // vs Sitzbank = বেঞ্চ) would also be arguably correct — skip it.
    if (meaningSenses(x.meaning).some((sense) => mySenses.has(sense))) continue;
    seen.add(x[distinctKey]); seen.add(x.meaning);
    picked.push(x);
    if (picked.length >= count) break;
  }
  return picked;
}


// ---------- Apple Liquid Glass: real edge refraction (Chromium) ----------
// iOS liquid glass barely blurs; instead the background bends/warps at the
// rim like real glass. We reproduce that with an SVG feDisplacementMap in
// the backdrop-filter chain (see styles.css html.liquid-on rules). The
// displacement map is generated here on a canvas: neutral (128,128) in the
// center, displacement ramping sharply (pow 5) only near the squircle rim,
// pointing outward; a negative scale then pulls the backdrop sampling
// inward so background objects visibly bend at the edge. The filter region
// is padded (-20% / 140%) and the map carries a matching neutral margin so
// the rim never samples transparent black. Safari/Firefox ignore url()
// filters and keep the low-blur frosted fallback; we only add .liquid-on
// on Chromium with backdrop-filter support, after the map exists.
(function initLiquidGlass() {
  try {
    const ua = navigator.userAgent || "";
    const isChromium = /Chrome|Chromium|Edg|OPR/.test(ua) && !/Firefox/.test(ua);
    if (!isChromium || !window.CSS || !CSS.supports("backdrop-filter", "url(#liquid-lens)")) return;

    const SIZE = 256;
    const MARGIN = 1 / 7; // 20% pad on a 140% filter region => 1/7 each side
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = SIZE;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const img = ctx.createImageData(SIZE, SIZE);
    const Q = 4.5; // superellipse exponent (squircle)
    const AMP = 0.7; // encoded deviation; effective shift = scale * AMP / 2
    for (let y = 0; y < SIZE; y++) {
      for (let x = 0; x < SIZE; x++) {
        const i = (y * SIZE + x) * 4;
        const fx = x / (SIZE - 1), fy = y / (SIZE - 1);
        let r = 128, g = 128;
        if (fx > MARGIN && fx < 1 - MARGIN && fy > MARGIN && fy < 1 - MARGIN) {
          const u = (fx - 0.5) / (0.5 - MARGIN);
          const v = (fy - 0.5) / (0.5 - MARGIN);
          const p = Math.pow(Math.pow(Math.abs(u), Q) + Math.pow(Math.abs(v), Q), 1 / Q);
          const t = Math.min(1, Math.max(0, (p - 0.52) / 0.48));
          const s = Math.pow(t, 5); // neutral center, sharp rim ramp
          if (s > 0) {
            let gx = Math.sign(u) * Math.pow(Math.abs(u), Q - 1);
            let gy = Math.sign(v) * Math.pow(Math.abs(v), Q - 1);
            const len = Math.hypot(gx, gy) || 1;
            gx /= len; gy /= len;
            r = 128 + 127 * AMP * s * gx;
            g = 128 + 127 * AMP * s * gy;
          }
        }
        img.data[i] = r; img.data[i + 1] = g;
        img.data[i + 2] = 128; img.data[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    const mapUrl = canvas.toDataURL("image/png");

    const NS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("width", "0"); svg.setAttribute("height", "0");
    svg.style.cssText = "position:absolute;width:0;height:0;overflow:hidden";
    const defs = document.createElementNS(NS, "defs");
    const makeLens = (id, scale) => {
      const filter = document.createElementNS(NS, "filter");
      filter.setAttribute("id", id);
      filter.setAttribute("x", "-20%"); filter.setAttribute("y", "-20%");
      filter.setAttribute("width", "140%"); filter.setAttribute("height", "140%");
      filter.setAttribute("color-interpolation-filters", "sRGB");
      const feImage = document.createElementNS(NS, "feImage");
      feImage.setAttribute("href", mapUrl);
      feImage.setAttribute("x", "-20%"); feImage.setAttribute("y", "-20%");
      feImage.setAttribute("width", "140%"); feImage.setAttribute("height", "140%");
      feImage.setAttribute("preserveAspectRatio", "none");
      feImage.setAttribute("result", "map");
      const feDisp = document.createElementNS(NS, "feDisplacementMap");
      feDisp.setAttribute("in", "SourceGraphic");
      feDisp.setAttribute("in2", "map");
      feDisp.setAttribute("scale", String(scale));
      feDisp.setAttribute("xChannelSelector", "R");
      feDisp.setAttribute("yChannelSelector", "G");
      filter.append(feImage, feDisp);
      return filter;
    };
    defs.append(makeLens("liquid-lens", -150), makeLens("liquid-lens-pill", -95));
    svg.appendChild(defs);
    document.body.appendChild(svg);
    document.documentElement.classList.add("liquid-on");
  } catch (e) { /* frosted fallback stays */ }
})();

// ---------- Premium sound effects (synthesized, no audio files) ----------
// A small polished-game sound engine: marimba/kalimba plucks, warm bells,
// felt-piano notes, filtered-noise whooshes and soft pops, all through a
// master compressor + generated convolution reverb with gentle stereo
// width. Everything is synthesized in code (open-source safe, no files,
// no licensing), tuned to a C-major pentatonic palette so cues always
// sound pleasant together. Mute toggle persists in localStorage.
let soundOn = true;
try { soundOn = localStorage.getItem("dw-sound") !== "off"; } catch (e) {}
let audioCtx = null;
let audioBus = null;   // { dry, wet } input buses
let noiseBuffer = null;
let activeVoices = 0;
const MAX_VOICES = 28;

// C-major pentatonic palette (Hz)
const N = {
  C4: 261.63, D4: 293.66, E4: 329.63, G4: 392.0, A4: 440.0,
  C5: 523.25, D5: 587.33, E5: 659.25, G5: 783.99, A5: 880.0,
  C6: 1046.5, D6: 1174.66, E6: 1318.51, G6: 1567.98, A6: 1760.0,
  C7: 2093.0, E7: 2637.02, G7: 3135.96,
  F3: 174.61, A3: 220.0, C3: 130.81, G3: 196.0,
};

function makeImpulse(ctx, seconds = 1.7, decay = 2.6) {
  // Synthesized stereo room impulse: exponentially decaying noise,
  // slightly different per ear for width, darkened tail.
  const rate = ctx.sampleRate;
  const len = Math.floor(rate * seconds);
  const ir = ctx.createBuffer(2, len, rate);
  for (let ch = 0; ch < 2; ch++) {
    const d = ir.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      lp += 0.32 * (white - lp); // one-pole lowpass: warm, not hissy
      d[i] = lp * Math.pow(1 - i / len, decay);
    }
  }
  return ir;
}

function ensureAudio() {
  if (!soundOn) return null;
  try {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audioCtx = new AC();
      const ctx = audioCtx;

      // Master chain: gentle glue compression so stacked cues never clip.
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -18;
      comp.knee.value = 22;
      comp.ratio.value = 4;
      comp.attack.value = 0.004;
      comp.release.value = 0.18;
      const master = ctx.createGain();
      master.gain.value = 0.9;
      master.connect(comp).connect(ctx.destination);

      const dry = ctx.createGain();
      dry.gain.value = 1;
      dry.connect(master);

      // Generated convolution reverb (send bus).
      const verb = ctx.createConvolver();
      verb.buffer = makeImpulse(ctx);
      const verbFilter = ctx.createBiquadFilter();
      verbFilter.type = "lowpass";
      verbFilter.frequency.value = 5200;
      const wet = ctx.createGain();
      wet.gain.value = 0.32;
      const verbIn = ctx.createGain();
      verbIn.connect(verbFilter).connect(verb).connect(wet).connect(master);

      // Cached noise for whooshes/shakers/paper.
      noiseBuffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
      const nd = noiseBuffer.getChannelData(0);
      for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;

      audioBus = { dry, verbIn };
    }
    if (audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  } catch (e) { return null; }
}

// Route a node to dry + a little reverb, with stereo placement.
function route(node, { pan = 0, verb = 0.25 } = {}) {
  const ctx = audioCtx;
  let out = node;
  if (ctx.createStereoPanner && pan !== 0) {
    const p = ctx.createStereoPanner();
    p.pan.value = Math.max(-1, Math.min(1, pan));
    node.connect(p);
    out = p;
  }
  out.connect(audioBus.dry);
  if (verb > 0) {
    const send = ctx.createGain();
    send.gain.value = verb;
    out.connect(send).connect(audioBus.verbIn);
  }
}

function voice(node, stopAt) {
  if (activeVoices >= MAX_VOICES) return false;
  activeVoices += 1;
  node.onended = () => { activeVoices = Math.max(0, activeVoices - 1); };
  node.stop(stopAt);
  return true;
}

function envGain(t0, peak, attack, decayTo, dur) {
  const g = audioCtx.createGain();
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(Math.max(peak, 0.0002), t0 + attack);
  g.gain.exponentialRampToValueAtTime(Math.max(decayTo, 0.0001), t0 + dur);
  return g;
}

// Soft marimba/kalimba pluck: warm fundamental + woody partials, lowpassed.
function pluck(freq, { at = 0, vol = 0.2, pan = 0, dur = 0.55, bright = 1 } = {}) {
  const ctx = ensureAudio();
  if (!ctx) return;
  try {
    const t0 = ctx.currentTime + at;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 2400 * bright;
    filter.Q.value = 0.4;
    const out = envGain(t0, vol, 0.004, 0.0001, dur);
    filter.connect(out);
    route(out, { pan, verb: 0.22 });
    // partials: [ratio, level, decayScale] — marimba-ish, kalimba sparkle on top
    [[1, 1, 1], [2, 0.32, 0.55], [3.92, 0.16, 0.3], [5.43, 0.05, 0.16]].forEach(([ratio, lvl, ds]) => {
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.value = freq * ratio;
      const g = envGain(t0, lvl, 0.003, 0.0001, Math.max(0.06, dur * ds));
      osc.connect(g).connect(filter);
      osc.start(t0);
      voice(osc, t0 + dur + 0.05);
    });
  } catch (e) { /* fail silently */ }
}

// Warm bell / glockenspiel: inharmonic partials, long shimmering tail.
function bell(freq, { at = 0, vol = 0.12, pan = 0, dur = 1.1 } = {}) {
  const ctx = ensureAudio();
  if (!ctx) return;
  try {
    const t0 = ctx.currentTime + at;
    const out = envGain(t0, vol, 0.002, 0.0001, dur);
    route(out, { pan, verb: 0.55 });
    [[1, 1, 1], [2.76, 0.42, 0.5], [5.4, 0.14, 0.24], [8.9, 0.04, 0.1]].forEach(([ratio, lvl, ds]) => {
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.value = freq * ratio;
      const g = envGain(t0, lvl, 0.002, 0.0001, Math.max(0.05, dur * ds));
      osc.connect(g).connect(out);
      osc.start(t0);
      voice(osc, t0 + dur + 0.05);
    });
  } catch (e) { /* fail silently */ }
}

// Felt-piano-ish note: mellow triangle harmonics under a soft lowpass.
function felt(freq, { at = 0, vol = 0.16, pan = 0, dur = 0.7 } = {}) {
  const ctx = ensureAudio();
  if (!ctx) return;
  try {
    const t0 = ctx.currentTime + at;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1600, t0);
    filter.frequency.exponentialRampToValueAtTime(700, t0 + dur);
    const out = envGain(t0, vol, 0.008, 0.0001, dur);
    filter.connect(out);
    route(out, { pan, verb: 0.3 });
    [[1, 1, "triangle"], [2, 0.38, "sine"], [3, 0.14, "sine"], [4, 0.05, "sine"]].forEach(([ratio, lvl, type], i) => {
      const osc = ctx.createOscillator();
      osc.type = type;
      osc.frequency.value = freq * ratio;
      osc.detune.value = i === 0 ? 0 : (i % 2 ? 3 : -3); // gentle chorus width
      const g = envGain(t0, lvl, 0.006, 0.0001, dur * (1 - i * 0.18));
      osc.connect(g).connect(filter);
      osc.start(t0);
      voice(osc, t0 + dur + 0.05);
    });
  } catch (e) { /* fail silently */ }
}

// Soft pad chord for celebrations.
function pad(freqs, { at = 0, vol = 0.05, dur = 1.4 } = {}) {
  const ctx = ensureAudio();
  if (!ctx) return;
  try {
    const t0 = ctx.currentTime + at;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 1100;
    const out = ctx.createGain();
    out.gain.setValueAtTime(0.0001, t0);
    out.gain.exponentialRampToValueAtTime(vol, t0 + 0.22);
    out.gain.setValueAtTime(vol, t0 + Math.max(0.23, dur - 0.45));
    out.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    filter.connect(out);
    route(out, { verb: 0.6 });
    freqs.forEach((freq, i) => {
      [-6, 6].forEach((det) => {
        const osc = ctx.createOscillator();
        osc.type = "triangle";
        osc.frequency.value = freq;
        osc.detune.value = det;
        const g = ctx.createGain();
        g.gain.value = 1 / freqs.length;
        let node = g;
        if (ctx.createStereoPanner) {
          const p = ctx.createStereoPanner();
          p.pan.value = (i / Math.max(1, freqs.length - 1) - 0.5) * 0.9;
          g.connect(p);
          node = p;
        }
        osc.connect(g);
        node.connect(filter);
        osc.start(t0);
        voice(osc, t0 + dur + 0.05);
      });
    });
  } catch (e) { /* fail silently */ }
}

// Deep soft pop / UI tick: pitch-dropping sine + a whisper of noise.
function pop({ at = 0, from = 820, to = 520, vol = 0.1, dur = 0.09, pan = 0 } = {}) {
  const ctx = ensureAudio();
  if (!ctx) return;
  try {
    const t0 = ctx.currentTime + at;
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(from, t0);
    osc.frequency.exponentialRampToValueAtTime(to, t0 + dur);
    const out = envGain(t0, vol, 0.003, 0.0001, dur);
    osc.connect(out);
    route(out, { pan, verb: 0.06 });
    osc.start(t0);
    voice(osc, t0 + dur + 0.03);
  } catch (e) { /* fail silently */ }
}

// Muted thump for wrong answers: warm, low, never a harsh buzzer.
function thump({ at = 0, vol = 0.16 } = {}) {
  const ctx = ensureAudio();
  if (!ctx) return;
  try {
    const t0 = ctx.currentTime + at;
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(165, t0);
    osc.frequency.exponentialRampToValueAtTime(82, t0 + 0.22);
    const out = envGain(t0, vol, 0.005, 0.0001, 0.3);
    osc.connect(out);
    route(out, { verb: 0.1 });
    osc.start(t0);
    voice(osc, t0 + 0.35);
  } catch (e) { /* fail silently */ }
}

// Filtered-noise whoosh with optional stereo sweep (flip, flame, send).
function whoosh({ at = 0, dur = 0.28, from = 600, to = 2600, vol = 0.09, panFrom = -0.4, panTo = 0.4, q = 1.1 } = {}) {
  const ctx = ensureAudio();
  if (!ctx || !noiseBuffer) return;
  try {
    const t0 = ctx.currentTime + at;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer;
    src.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.Q.value = q;
    filter.frequency.setValueAtTime(from, t0);
    filter.frequency.exponentialRampToValueAtTime(to, t0 + dur);
    const out = ctx.createGain();
    out.gain.setValueAtTime(0.0001, t0);
    out.gain.exponentialRampToValueAtTime(vol, t0 + dur * 0.35);
    out.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(filter).connect(out);
    let node = out;
    if (ctx.createStereoPanner) {
      const p = ctx.createStereoPanner();
      p.pan.setValueAtTime(panFrom, t0);
      p.pan.linearRampToValueAtTime(panTo, t0 + dur);
      out.connect(p);
      node = p;
    }
    node.connect(audioBus.dry);
    const send = ctx.createGain();
    send.gain.value = 0.18;
    node.connect(send).connect(audioBus.verbIn);
    src.start(t0, Math.random() * 0.5);
    voice(src, t0 + dur + 0.03);
  } catch (e) { /* fail silently */ }
}

// Tiny shaker ticks for sparkle/celebration texture.
function shaker({ at = 0, vol = 0.035, pan = 0 } = {}) {
  const ctx = ensureAudio();
  if (!ctx || !noiseBuffer) return;
  try {
    const t0 = ctx.currentTime + at;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer;
    src.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = "highpass";
    filter.frequency.value = 6500;
    const out = envGain(t0, vol, 0.004, 0.0001, 0.07);
    src.connect(filter).connect(out);
    route(out, { pan, verb: 0.15 });
    src.start(t0, Math.random() * 0.5);
    voice(src, t0 + 0.1);
  } catch (e) { /* fail silently */ }
}

const sfx = {
  // Soft UI tick — a rounded pop, not a button-phone beep.
  click() { pop({ from: 760, to: 540, vol: 0.055, dur: 0.07 }); },
  // Answer option selected: gentle marimba blip.
  select() { pop({ from: 640, to: 480, vol: 0.04, dur: 0.06 }); pluck(N.E6, { at: 0.01, vol: 0.07, dur: 0.3 }); },
  // Mascot tap / panel open: cute boing-pop.
  pop() { pop({ from: 340, to: 720, vol: 0.09, dur: 0.13 }); pluck(N.A5, { at: 0.05, vol: 0.06, dur: 0.35 }); },
  // Correct: warm marimba two-note + bell sparkle + shaker kiss.
  correct() {
    pluck(N.G5, { vol: 0.2, pan: -0.12 });
    pluck(N.C6, { at: 0.085, vol: 0.2, pan: 0.1 });
    bell(N.E6, { at: 0.085, vol: 0.07, pan: 0.25, dur: 0.8 });
    bell(N.G6, { at: 0.16, vol: 0.055, pan: -0.2, dur: 0.9 });
    shaker({ at: 0.09, vol: 0.025, pan: 0.3 });
  },
  // Wrong: muted thump + soft descending felt-piano, kind not punishing.
  wrong() {
    thump({ vol: 0.15 });
    felt(N.A3, { vol: 0.13, dur: 0.5 });
    felt(N.F3, { at: 0.13, vol: 0.11, dur: 0.6 });
  },
  // Flashcard flip: paper whoosh sweeping across + quiet pluck landing.
  flip() {
    whoosh({ dur: 0.3, from: 900, to: 3400, vol: 0.075, panFrom: -0.5, panTo: 0.5 });
    pluck(N.A5, { at: 0.16, vol: 0.05, dur: 0.35, pan: 0.2 });
  },
  // Streak flame: warm rising whoosh into a bell chime + pluck chord.
  streak() {
    whoosh({ dur: 0.55, from: 380, to: 2400, vol: 0.1, panFrom: -0.3, panTo: 0.3, q: 0.8 });
    pluck(N.C5, { at: 0.18, vol: 0.14, pan: -0.15 });
    pluck(N.E5, { at: 0.26, vol: 0.14, pan: 0.05 });
    pluck(N.G5, { at: 0.34, vol: 0.15, pan: 0.2 });
    bell(N.C6, { at: 0.42, vol: 0.09, dur: 1.2 });
    bell(N.G6, { at: 0.5, vol: 0.05, pan: -0.25, dur: 1.1 });
    shaker({ at: 0.42, vol: 0.03 });
    shaker({ at: 0.54, vol: 0.022, pan: -0.3 });
  },
  // Daily goal reached: glissando bells over a warm pad.
  goal() {
    pad([N.C4, N.E4, N.G4, N.C5], { vol: 0.055, dur: 1.6 });
    [N.C6, N.D6, N.E6, N.G6, N.A6, N.C7].forEach((f, i) =>
      bell(f, { at: i * 0.07, vol: 0.075, pan: -0.4 + i * 0.16, dur: 1.0 }));
    pluck(N.C6, { at: 0.42, vol: 0.16 });
    pluck(N.E6, { at: 0.42, vol: 0.1, pan: 0.2 });
    shaker({ at: 0.45, vol: 0.03 });
  },
  // Game complete: rich fanfare — pad, marimba arpeggio, bell crown.
  fanfare() {
    pad([N.C4, N.E4, N.G4, N.C5], { vol: 0.05, dur: 1.8 });
    [N.C5, N.E5, N.G5, N.C6, N.E6].forEach((f, i) =>
      pluck(f, { at: i * 0.11, vol: 0.19, pan: -0.3 + i * 0.15, dur: 0.7 }));
    bell(N.G6, { at: 0.44, vol: 0.08, pan: 0.3, dur: 1.3 });
    bell(N.C7, { at: 0.55, vol: 0.075, pan: -0.15, dur: 1.4 });
    [0.11, 0.33, 0.55].forEach((at, i) => shaker({ at, vol: 0.028, pan: i % 2 ? 0.35 : -0.35 }));
    thump({ at: 0.44, vol: 0.07 });
  },
  // Hurray: joyful ascending pentatonic run with sparkle trail.
  hurray() {
    [N.E5, N.G5, N.A5, N.C6, N.D6, N.E6, N.G6].forEach((f, i) => {
      pluck(f, { at: i * 0.075, vol: 0.17, pan: -0.45 + i * 0.15, dur: 0.6, bright: 1.15 });
      if (i % 2 === 0) shaker({ at: i * 0.075, vol: 0.022, pan: 0.4 - i * 0.12 });
    });
    bell(N.C7, { at: 0.53, vol: 0.08, dur: 1.3 });
    bell(N.E7, { at: 0.62, vol: 0.055, pan: 0.3, dur: 1.2 });
    bell(N.G7, { at: 0.72, vol: 0.04, pan: -0.3, dur: 1.1 });
    pop({ at: 0.5, from: 420, to: 900, vol: 0.06, dur: 0.14 });
  },
  // Message send: tiny whoosh + pluck.
  send() { whoosh({ dur: 0.16, from: 1200, to: 3200, vol: 0.04, panFrom: -0.2, panTo: 0.35 }); pluck(N.D6, { at: 0.05, vol: 0.06, dur: 0.3 }); },
};

function wireSound() {
  const sync = () => {
    $("sound-icon").textContent = soundOn ? "🔊" : "🔇";
    $("sound-toggle").setAttribute("aria-label", soundOn ? "Sound বন্ধ করো" : "Sound চালু করো");
  };
  sync();
  $("sound-toggle").addEventListener("click", () => {
    soundOn = !soundOn;
    try { localStorage.setItem("dw-sound", soundOn ? "on" : "off"); } catch (e) {}
    sync();
    if (soundOn) sfx.correct(); // little confirmation chirp
  });
  // Very subtle click on navigation-ish buttons (answers have their own sounds)
  document.addEventListener("click", (e) => {
    const el = e.target.closest(".tab, .practice-card, .option, #library-btn, #brand-home, .library-level-card");
    if (el) sfx.click();
  });
}

// ---------- Mascot: "Tia" the green parrot (original character) ----------
const MASCOT_PRAISE = ["দারুণ! 🎉", "বাহ, ঠিক হয়েছে!", "খুব ভালো!", "এই তো হচ্ছে!", "সাবাশ!"];
const MASCOT_COMFORT = ["কোনো ব্যাপার না, আবার হবে!", "ভুল থেকেই শেখা হয়!", "পরেরটা ঠিক হবে!", "চেষ্টা চালিয়ে যাও!"];
const HOME_LINES = [
  "আজকের শব্দগুলো পড়ে ফেলো, তারপর practice!",
  "der, die, das — রঙ দেখে মনে রাখো!",
  "প্রতিদিন একটু একটু, তাহলেই হবে!",
  "ভুল হলে ভয় নেই, আমি আছি!",
  "Streak টা ধরে রাখো, হুররে!",
  "একটা শব্দ আজ ভালো করে শিখলেই জিত!",
];

// AL's own static 3D pose artwork, animated with CSS movement per mood.
const MASCOT_IMAGES = {
  idle: TIA_ASSETS.idle,
  walk: TIA_ASSETS.walk,
  happy: TIA_ASSETS.happy,
  sad: TIA_ASSETS.sad,
  curious: TIA_ASSETS.curious,
  celebrate: TIA_ASSETS.happy,
};
Object.values(MASCOT_IMAGES).forEach((src) => {
  const img = new Image();
  img.src = src;
});

function reducedMotion() {
  return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
}

// AL's own Gemini app-icon artwork: header logo, Ask-Tia avatar, favicon.
(function initBrandLogo() {
  document.querySelectorAll(".logo-img, .boot-logo").forEach((img) => { img.src = TIA_ASSETS.logo; });
  const avatar = document.getElementById("ask-avatar");
  if (avatar) avatar.src = TIA_ASSETS.logo;
  let fav = document.querySelector('link[rel="icon"]');
  if (!fav) { fav = document.createElement("link"); fav.rel = "icon"; document.head.appendChild(fav); }
  fav.type = "image/webp"; fav.href = TIA_ASSETS.logo;
})();


// Mascot markup: AL's static pose image renders instantly and stays as
// the fallback; the Claude-generated 3D model (js/tia-model.js) draws on
// the canvas over it once Three.js + WebGL are ready (.tia-3d class).
// Logo/favicon/avatar are untouched: still AL's app icon (initBrandLogo).
function mascotHtml(mood = "idle", bubble = "", sizeClass = "") {
  const pose = mood === "idle" && sizeClass.includes("mascot-home")
    ? "walk"
    : (MASCOT_IMAGES[mood] ? mood : "idle");
  return `<div class="mascot mood-${mood} ${sizeClass}" data-mood="${mood}" data-home="${sizeClass.includes("mascot-home") ? "1" : "0"}" role="button" tabindex="0" title="Tia-কে জিজ্ঞেস করো (Ask me)" aria-label="Tia-কে জিজ্ঞেস করো">
    ${bubble ? `<div class="mascot-bubble">${esc(bubble)}</div>` : ""}
    <div class="mascot-stage">
      <img class="mascot-img" src="${MASCOT_IMAGES[pose]}" alt="" draggable="false">
      <canvas class="mascot-canvas" aria-hidden="true"></canvas>
    </div>
  </div>`;
}

function setMascot(containerId, mood, bubble, sizeClass = "") {
  const box = $(containerId);
  if (!box) return;
  const existing = box.querySelector(".mascot");
  if (!existing) {
    box.innerHTML = mascotHtml(mood, bubble, sizeClass);
    scanMascots(box);
    return;
  }
  // Update in place so the 3D model/canvas (and mood transition) survive.
  const keep = [...existing.classList].filter((c) =>
    c !== "mascot" && c !== "tia-3d" && !c.startsWith("mood-"));
  existing.className = ["mascot", `mood-${mood}`,
    ...(sizeClass ? sizeClass.split(/\s+/).filter(Boolean) : keep),
    ...(existing.classList.contains("tia-3d") ? ["tia-3d"] : [])].join(" ");
  existing.dataset.mood = mood;
  if (sizeClass) existing.dataset.home = sizeClass.includes("mascot-home") ? "1" : "0";
  const pose = mood === "idle" && existing.dataset.home === "1"
    ? "walk" : (MASCOT_IMAGES[mood] ? mood : "idle");
  const img = existing.querySelector(".mascot-img");
  if (img) img.src = MASCOT_IMAGES[pose];
  let bubbleEl = existing.querySelector(".mascot-bubble");
  if (bubble) {
    if (!bubbleEl) {
      bubbleEl = document.createElement("div");
      bubbleEl.className = "mascot-bubble";
      existing.prepend(bubbleEl);
    }
    bubbleEl.textContent = bubble;
  } else if (bubbleEl) {
    bubbleEl.remove();
  }
  syncTiaInstance(existing);
}

// Tia "talks" (beak animation) while delivering an Ask-Tia answer.
function tiaTalk() {
  ["game-mascot", "path-mascot"].forEach((id) => {
    if ($(id)) setMascot(id, "talk", "এই নাও! 🦜", "mascot-game");
  });
  setTimeout(() => {
    ["game-mascot", "path-mascot"].forEach((id) => {
      const m = $(id) && $(id).querySelector(".mascot");
      if (m && m.dataset.mood === "talk") setMascot(id, "idle", "", "mascot-game");
    });
  }, 5000);
}

// ---------- 3D Tia renderer (Claude model, static-image fallback) ----------
const TIA3D = {
  THREE: null, TiaModel: null, loading: null, failed: false,
  instances: new Map(), raf: 0, last: 0, observer: null,
};

function tiaMoodFor(el) {
  const mood = el.dataset.mood || "idle";
  // Home Tia walks across her stage (CSS moves the stage, model walks).
  return mood === "idle" && el.dataset.home === "1" ? "walk" : mood;
}

function loadTia3D() {
  if (TIA3D.TiaModel) return Promise.resolve(true);
  if (TIA3D.failed) return Promise.resolve(false);
  if (!TIA3D.loading) {
    TIA3D.loading = (async () => {
      try {
        const probe = document.createElement("canvas");
        if (!probe.getContext("webgl2") && !probe.getContext("webgl")) {
          throw new Error("no webgl");
        }
        // Same CDN URL tia-model.js imports, so both share one THREE.
        const THREE = await import(
          "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js");
        const mod = await import("./tia-model.js");
        TIA3D.THREE = THREE;
        TIA3D.TiaModel = mod.TiaModel;
        return true;
      } catch (e) {
        TIA3D.failed = true; // static pose images remain, never blank
        return false;
      }
    })();
  }
  return TIA3D.loading;
}

async function initTiaInstance(el) {
  if (reducedMotion() || TIA3D.instances.has(el) || el.dataset.tiaInit) return;
  el.dataset.tiaInit = "1";
  if (!(await loadTia3D()) || !el.isConnected) return;
  try {
    const THREE = TIA3D.THREE;
    const canvas = el.querySelector(".mascot-canvas");
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setClearColor(0x000000, 0);
    // Claude model is lit for ACES tone mapping (see its static mount());
    // without it the strong studio lights would blow out.
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    const scene = new THREE.Scene();
    // Claude model framing (visible bbox measured headlessly, all moods):
    // x ±2.02 (happy/celebrate dashes), y -0.09..3.74 (happy jump + dash
    // top); idle body y 0..2.84. Center y≈1.7 at distance 6.6 (fov 35,
    // stage aspect 0.92) fits the full height and all but the outermost
    // dash tips, without shrinking Tia herself.
    const camera = new THREE.PerspectiveCamera(35, 0.92, 0.1, 50);
    camera.position.set(0, 1.72, 6.6);
    camera.lookAt(0, 1.7, 0);
    // No scene lights: the Claude model carries its own studio lighting
    // (ambient + hemisphere + key + rim + fill); adding more would blow it out.
    const model = new TIA3D.TiaModel();
    model.setMood(tiaMoodFor(el));
    await model.ready; // GLB parsed before revealing canvas over fallback
    if (!el.isConnected) return;
    scene.add(model.group);
    const inst = { el, renderer, scene, camera, model, visible: true, w: 0, h: 0 };
    TIA3D.instances.set(el, inst);
    if (!TIA3D.observer && "IntersectionObserver" in window) {
      TIA3D.observer = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          const i = TIA3D.instances.get(en.target);
          if (i) i.visible = en.isIntersecting;
        });
      }, { threshold: 0.05 });
    }
    if (TIA3D.observer) TIA3D.observer.observe(el);
    resizeTiaInstance(inst);
    model.update(0.016);
    renderer.render(scene, camera); // first frame before revealing canvas
    el.classList.add("tia-3d");
    startTiaLoop();
  } catch (e) {
    el.classList.remove("tia-3d"); // keep static pose image
  }
}

function resizeTiaInstance(inst) {
  const stage = inst.el.querySelector(".mascot-stage");
  const w = stage ? stage.clientWidth : 0;
  const h = stage ? stage.clientHeight : 0;
  if (w > 0 && h > 0 && (w !== inst.w || h !== inst.h)) {
    inst.w = w; inst.h = h;
    inst.renderer.setSize(w, h, false);
    inst.camera.aspect = w / h;
    inst.camera.updateProjectionMatrix();
  }
}

function disposeTiaInstance(inst) {
  if (TIA3D.observer) TIA3D.observer.unobserve(inst.el);
  inst.model.dispose();
  inst.renderer.dispose();
  if (inst.renderer.forceContextLoss) inst.renderer.forceContextLoss();
  TIA3D.instances.delete(inst.el);
}

function syncTiaInstance(el) {
  const inst = TIA3D.instances.get(el);
  if (inst) inst.model.setMood(tiaMoodFor(el));
  else initTiaInstance(el);
}

function scanMascots(root) {
  (root || document).querySelectorAll(".mascot").forEach((el) => initTiaInstance(el));
}

function startTiaLoop() {
  if (!TIA3D.raf) {
    TIA3D.last = 0;
    TIA3D.raf = requestAnimationFrame(tiaLoop);
  }
}

function tiaLoop(ts) {
  TIA3D.raf = requestAnimationFrame(tiaLoop);
  if (!TIA3D.instances.size) {
    cancelAnimationFrame(TIA3D.raf);
    TIA3D.raf = 0;
    return;
  }
  if (document.hidden) { TIA3D.last = ts; return; }
  if (!TIA3D.last) TIA3D.last = ts;
  const elapsed = ts - TIA3D.last;
  if (elapsed < 33) return; // ~30fps cap, plenty for a mascot
  TIA3D.last = ts;
  const dt = Math.min(elapsed / 1000, 0.05);
  [...TIA3D.instances.values()].forEach((inst) => {
    if (!inst.el.isConnected) { disposeTiaInstance(inst); return; }
    if (!inst.visible) return; // pause offscreen mascots
    resizeTiaInstance(inst);
    inst.model.update(dt);
    inst.renderer.render(inst.scene, inst.camera);
  });
}

// Mascots also arrive via template HTML (path/game screens): watch for them.
if ("MutationObserver" in window && document.body) {
  new MutationObserver((mutations) => {
    mutations.forEach((m) => m.addedNodes.forEach((node) => {
      if (node.nodeType !== 1) return;
      if (node.classList && node.classList.contains("mascot")) initTiaInstance(node);
      else if (node.querySelectorAll) scanMascots(node);
    }));
  }).observe(document.body, { childList: true, subtree: true });
}
// Defer 3D Tia (4.7MB GLB) until idle so first paint is fast; static Tia shows meanwhile.
if ("requestIdleCallback" in window) requestIdleCallback(() => scanMascots(), { timeout: 2500 });
else setTimeout(scanMascots, 1200);

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];


// ---------- Ask Tia: AI inside the mascot ----------
// Clicking Tia (any mascot) or an "Ask me 💬" badge opens a chat panel.
// currentContext tracks what the user is looking at right now, so Tia
// knows which word a question is about. During an unanswered quiz/card
// question the secret part (article and/or meaning) is never sent to the
// server, and the server prompt also forbids revealing it: hints only.
let currentContext = { source: "home", answered: true, word: null, grammar: null };

function setContext(word, source, answered = true, questionType = "") {
  currentContext = { word: word || null, grammar: null, source, answered, questionType };
  updateAskChip();
}

// Grammar topic context: Ask Tia inside a grammar lesson knows the topic
// and level, so she can explain that topic (no quiz answer to protect).
function setGrammarContext(topic) {
  currentContext = {
    word: null,
    grammar: topic ? { id: topic.id, title: topic.title,
      chapter: topic.chapter, level: topic.level } : null,
    source: "grammar", answered: true, questionType: "",
  };
  updateAskChip();
}

function contextPayload() {
  const c = currentContext;
  const w = c.word;
  const payload = {
    source: c.source,
    answered: c.answered,
    questionType: c.questionType || "",
    level: (progress && progress.level) || (w && w.level) || "A1",
  };
  // Compact memory of older messages trimmed from this chat, so Tia
  // still remembers the conversation. Omitted mid-question so a summary
  // can never leak an unanswered game's answer.
  const activeChat = typeof activeAskChat === "function" ? activeAskChat() : null;
  if (activeChat && activeChat.summary && (c.answered || !c.word))
    payload.chatSummary = activeChat.summary;
  if (c.grammar) {
    payload.grammarId = c.grammar.id;
    payload.grammarTitle = c.grammar.title;
    payload.grammarChapter = c.grammar.chapter;
    payload.level = c.grammar.level || payload.level;
  }
  if (w) {
    payload.wordId = w.id;
    payload.word = w.word;
    payload.topic = w.topic;
    payload.type = w.type;
    payload.level = w.level || payload.level;
    // Strip the secret part while a question is unanswered.
    const hideArticle = !c.answered && (c.questionType === "article" || c.questionType === "combined");
    const hideMeaning = !c.answered && (c.questionType === "meaning" || c.questionType === "combined" || c.questionType === "flashcard");
    if (!hideArticle && w.article) payload.article = w.article;
    if (!hideArticle && w.plural) payload.plural = w.plural;
    if (!hideMeaning) payload.meaning = w.meaning;
    if (!hideMeaning && w.english) payload.english = w.english;
    if (!hideMeaning && Array.isArray(w.examples) && w.examples.length)
      payload.examples = w.examples;
  }
  return payload;
}

function contextChipText() {
  const c = currentContext;
  if (c.grammar) return `এখন: Grammar ${c.grammar.level} · ${c.grammar.title}`;
  if (!c.word) return "সাধারণ প্রশ্ন";
  const w = c.word;
  const showArticle = c.answered || c.questionType === "meaning";
  const showMeaning = c.answered || c.questionType === "article";
  return "এখন: " + (showArticle && w.article ? `${w.article} ` : "") + displayWord(w) +
    ` (${typeLabelDe(wordType(w))}${w.separable ? ", trennbar" : ""})` +
    (showMeaning ? ` — ${w.meaning}` : "") +
    (showMeaning && w.english ? ` · EN: ${w.english}` : "");
}

function updateAskChip() {
  const chip = $("ask-context-chip");
  if (!chip) return;
  chip.textContent = contextChipText();
  $("ask-hint").classList.toggle("hidden", !(currentContext.word && !currentContext.answered));
  const hasWord = !!currentContext.word;
  const hasGrammar = !!currentContext.grammar;
  const speakBtnEl = $("ask-speak");
  if (speakBtnEl) {
    // Same leak rule as the chip: article only once it is shown anyway.
    const showArticle = currentContext.answered ||
      currentContext.questionType === "meaning";
    speakBtnEl.classList.toggle("hidden", !hasWord);
    if (hasWord) {
      const text = (showArticle && currentContext.word.article
        ? currentContext.word.article + " " : "") + currentContext.word.word;
      speakBtnEl.dataset.speakText = text;
      speakBtnEl.setAttribute("aria-label", `উচ্চারণ শোনো: ${text}`);
    }
  }
  $("ask-example").disabled = !(hasWord || hasGrammar);
  $("ask-explain").disabled = !(hasWord || hasGrammar);
  $("ask-explain").textContent = hasGrammar
    ? "📖 এই topic-টা বুঝিয়ে দাও" : "📖 এই শব্দটা বুঝিয়ে দাও";
}

let askHistory = []; // active chat messages {role, text, ts, local?}
let askPendingAction = "chat";
let askBusy = false;
const exampleCycle = {}; // wordId -> next cached example index to serve

// ---------- Ask Tia chats (separate saved conversations) ----------
// Chats live in progress.tiaChats, i.e. inside the user's own Firestore
// document users/{uid} (existing owner-only rules cover it — no rules
// change). Guests/demo without an account keep them in localStorage.
// Caps keep the progress document small (Alamin, 2026-12-23): each
// chat keeps its most recent 40 messages; older messages move IN FULL
// into archived chats ("আগের কথা ১", "আগের কথা ২", …) the learner can
// open and read/continue anytime, and also fold into a compact summary
// note (chat.summary) sent as context so Tia remembers. A chat itself
// never hard-stops — it can run indefinitely, today and tomorrow.
// Total list cap 30 (archives included); total stored live messages
// capped at 400 (~400 KB typical, well under Firestore's 1 MiB doc
// limit) — beyond that the oldest archive moves to the recycle bin.
const ASK_CHAT_MAX = 30, ASK_MSG_MAX = 40;
const ASK_TOTAL_MSG_MAX = 400, ASK_DOC_BYTES_MAX = 750000;
const ASK_SUMMARY_MAX = 1600;
// Deleted chats sit in a recycle bin (progress.tiaTrash, same per-user
// isolation as tiaChats) for 7 days, then purge themselves.
const ASK_TRASH_MAX = 20, ASK_TRASH_MS = 7 * 24 * 60 * 60 * 1000;
let askChats = null; // { activeId, chats: [{id,title,createdAt,updatedAt,context,messages}] }
let askTrash = []; // [{deletedAt, chat}] newest first
let askTrashDirty = false; // storage still holds entries load already purged
let askRenamingId = ""; // chat being renamed inline in the drawer
let askTrashOpen = false; // recycle-bin section expanded in the drawer
let askChatsOwner = "__unset__";
// Isolation guard (AL): progress in memory belongs to exactly one uid.
// During an account switch the old progress object must never be read as
// the new user's, nor saved into the new user's document.
let progressOwner = ""; // uid that `progress` was loaded for ("" = none)
let askGeneration = 0; // bumped on every account change; in-flight AI
                       // replies from the previous account are discarded
function currentAskOwner() {
  return (typeof user !== "undefined" && user && user.uid) || "guest";
}

function cleanAskContext(c) {
  if (!c || typeof c !== "object") return null;
  return {
    source: typeof c.source === "string" ? c.source.slice(0, 30) : "home",
    answered: c.answered !== false,
    questionType: typeof c.questionType === "string" ? c.questionType.slice(0, 30) : "",
    wordId: typeof c.wordId === "string" && wordById(c.wordId) ? c.wordId : "",
    grammar: c.grammar && typeof c.grammar === "object" && c.grammar.id ? {
      id: String(c.grammar.id).slice(0, 80),
      title: String(c.grammar.title || "").slice(0, 160),
      chapter: String(c.grammar.chapter || "").slice(0, 120),
      level: ["A1", "A2", "B1"].includes(c.grammar.level) ? c.grammar.level : "A1",
    } : null,
  };
}
function cleanAskChat(c) {
  if (!c || typeof c !== "object" || typeof c.id !== "string") return null;
  return {
    id: c.id.slice(0, 60),
    title: typeof c.title === "string" && c.title.trim()
      ? c.title.trim().slice(0, 80) : "নতুন chat",
    createdAt: Number(c.createdAt) || Date.now(),
    updatedAt: Number(c.updatedAt) || Number(c.createdAt) || Date.now(),
    context: cleanAskContext(c.context),
    // Compact memory of messages already trimmed away (see trimAskChat).
    summary: typeof c.summary === "string" ? c.summary.slice(0, ASK_SUMMARY_MAX) : "",
    trimmedCount: Number.isFinite(Number(c.trimmedCount)) && Number(c.trimmedCount) > 0
      ? Math.floor(Number(c.trimmedCount)) : 0,
    archived: c.archived === true,
    archiveOf: typeof c.archiveOf === "string" ? c.archiveOf.slice(0, 60) : "",
    archiveSeq: Number.isFinite(Number(c.archiveSeq)) ? Math.floor(Number(c.archiveSeq)) : 0,
    archiveOpen: c.archiveOpen === true,
    archiveSeqNext: Number.isFinite(Number(c.archiveSeqNext)) && Number(c.archiveSeqNext) > 0
      ? Math.floor(Number(c.archiveSeqNext)) : 1,
    archiveTitle: typeof c.archiveTitle === "string" ? c.archiveTitle.slice(0, 80) : "",
    prevChatId: typeof c.prevChatId === "string" ? c.prevChatId.slice(0, 60) : "",
    nextChatId: typeof c.nextChatId === "string" ? c.nextChatId.slice(0, 60) : "",
    // Over-cap legacy data stays readable on load; trimming to the
    // newest 40 (+ summary) happens only when chats are saved.
    messages: (Array.isArray(c.messages) ? c.messages : [])
      .filter((m) => m && typeof m.text === "string" && m.text.trim())
      .slice(-200)
      .map((m) => ({
        role: m.role === "user" ? "user" : "model",
        text: m.text.slice(0, 3000),
        ts: Number(m.ts) || 0,
        ...(m.local ? { local: true } : {}),
      })),
  };
}
// Local extractive summary (no AI quota spent): topics the learner
// asked about, things they said about themselves/preferences/level,
// and Tia's key explanations, folded into one compact memory note.
function summarizeAskMessages(existing, dropped) {
  const clip = (t, n) => {
    const clean = String(t || "").replace(/\s+/g, " ").trim();
    return clean.length > n ? clean.slice(0, n - 1).trim() + "…" : clean;
  };
  const seen = new Set();
  const pick = (list, n, max) => list.map((t) => clip(t, n))
    .filter((t) => t && !seen.has(t) && !(existing || "").includes(t) && seen.add(t))
    .slice(0, max);
  const userTexts = dropped.filter((m) => m.role === "user" && !m.local).map((m) => m.text);
  const modelTexts = dropped.filter((m) => m.role === "model" && !m.local).map((m) => m.text);
  const prefs = pick(userTexts.filter((t) =>
    /আমি|আমার|পছন্দ|ভালো লাগে|level|A1|A2|B1|সহজ|ধীরে|বাংলা|example|উদাহরণ/i.test(t)), 100, 3);
  const topics = pick(userTexts, 80, 4);
  const points = pick(modelTexts.map((t) => t.split(/(?<=[।.!?])\s/)[0]), 100, 3);
  const parts = [];
  if (topics.length) parts.push("আগের আলোচনা: " + topics.join("; "));
  if (prefs.length) parts.push("শিক্ষার্থীর কথা/preference: " + prefs.join("; "));
  if (points.length) parts.push("মূল ব্যাখ্যা: " + points.join("; "));
  let summary = [existing, ...parts].filter(Boolean).join("\n");
  // Keep the newest memory when the note itself grows too long.
  while (summary.length > ASK_SUMMARY_MAX && summary.includes("\n"))
    summary = summary.slice(summary.indexOf("\n") + 1);
  return summary.slice(-ASK_SUMMARY_MAX);
}
// Move messages beyond the newest 40 IN FULL into archived chats
// ("আগের কথা ১", ২, …; each archive holds up to 40, the newest chunk
// keeps filling until full), and fold them into the summary note for
// context. The chat keeps going; only per-chat storage is bounded.
function archiveDroppedMessages(source, dropped) {
  if (!dropped.length) return;
  source.summary = summarizeAskMessages(source.summary, dropped);
  source.trimmedCount = (source.trimmedCount || 0) + dropped.length;
  if (!askChats) return;
  const remaining = [...dropped];
  while (remaining.length) {
    let archive = askChats.chats.find((c) => c.archived &&
      c.archiveOf === source.id && c.archiveOpen &&
      c.messages.length < ASK_MSG_MAX);
    if (!archive) {
      const seq = source.archiveSeqNext || 1;
      source.archiveSeqNext = seq + 1;
      archive = {
        id: "chat-" + Date.now().toString(36) + "-" +
          Math.random().toString(36).slice(2, 8),
        title: `আগের কথা ${bn(seq)}`,
        createdAt: Date.now(), updatedAt: Date.now(),
        context: source.context ? { ...source.context } : null,
        summary: "", trimmedCount: 0,
        archived: true, archiveOf: source.id, archiveSeq: seq,
        archiveOpen: true, archiveSeqNext: 1,
        archiveTitle: source.title || "",
        prevChatId: source.prevChatId || "", nextChatId: source.id,
        messages: [],
      };
      const at = askChats.chats.indexOf(source);
      askChats.chats.splice(at >= 0 ? at + 1 : askChats.chats.length, 0, archive);
      // Splice the new chunk into the prev/next chain just before
      // its source chat.
      const prevChat = askChats.chats.find((c) => c.id === archive.prevChatId);
      if (prevChat) prevChat.nextChatId = archive.id;
      source.prevChatId = archive.id;
    }
    const take = Math.min(ASK_MSG_MAX - archive.messages.length, remaining.length);
    archive.messages.push(...remaining.splice(0, take));
    archive.updatedAt = Date.now();
    if (archive.messages.length >= ASK_MSG_MAX) archive.archiveOpen = false;
  }
}
function trimAskChat(chat, { archive = true } = {}) {
  if (!chat || chat.messages.length <= ASK_MSG_MAX) return false;
  const dropped = chat.messages.splice(0, chat.messages.length - ASK_MSG_MAX);
  if (archive) archiveDroppedMessages(chat, dropped);
  else {
    chat.summary = summarizeAskMessages(chat.summary, dropped);
    chat.trimmedCount = (chat.trimmedCount || 0) + dropped.length;
  }
  return true;
}
function askStoredBytes() {
  try {
    return new TextEncoder().encode(
      JSON.stringify({ chats: askChats, trash: askTrash })).length;
  } catch (e) { return 0; }
}
function askLiveMessageCount() {
  return askChats.chats.reduce((n, c) => n + c.messages.length, 0);
}
function cleanAskChats(raw) {
  // Legacy over-cap chats stay readable; saveAskChats trims to the
  // cap (active chat always kept, excess moves to the recycle bin).
  const chats = (raw && Array.isArray(raw.chats) ? raw.chats : [])
    .map(cleanAskChat).filter(Boolean).slice(0, 90);
  const activeId = chats.some((c) => c.id === (raw && raw.activeId))
    ? raw.activeId : (chats[0] ? chats[0].id : "");
  return { activeId, chats };
}
// Recycle bin entries: {deletedAt, chat}. Anything deleted 7+ days ago
// is dropped here, so every load/render/save auto-purges expired chats.
function cleanAskTrash(raw, now = Date.now()) {
  const seen = new Set();
  return (Array.isArray(raw) ? raw : [])
    .map((e) => {
      if (!e || typeof e !== "object") return null;
      const chat = cleanAskChat(e.chat && typeof e.chat === "object" ? e.chat : e);
      const deletedAt = Number(e.deletedAt) || 0;
      if (!chat || !deletedAt || now - deletedAt >= ASK_TRASH_MS) return null;
      return { deletedAt: Math.min(deletedAt, now), chat };
    })
    .filter((e) => e && !seen.has(e.chat.id) && seen.add(e.chat.id))
    .sort((a, b) => b.deletedAt - a.deletedAt)
    .slice(0, ASK_TRASH_MAX);
}
function purgeAskTrash() {
  const before = askTrash.length;
  askTrash = cleanAskTrash(askTrash);
  return askTrash.length !== before;
}

function askContextSnapshot() {
  const c = currentContext;
  return {
    source: c.source, answered: c.answered,
    questionType: c.questionType || "",
    wordId: c.word ? c.word.id : "",
    grammar: c.grammar ? { ...c.grammar } : null,
  };
}
function askContextKey(ctx) {
  if (!ctx) return "general";
  if (ctx.grammar) return "grammar:" + ctx.grammar.id;
  if (ctx.wordId) return "word:" + ctx.wordId;
  return "general";
}
function askChatTitle(ctx) {
  if (ctx && ctx.grammar) return `Grammar ${ctx.grammar.level} · ${ctx.grammar.title}`;
  const w = ctx && ctx.wordId ? wordById(ctx.wordId) : null;
  if (w) return `${w.article ? w.article + " " : ""}${w.word} — ${w.meaning}`;
  return "নতুন chat";
}
function restoreAskContext(ctx) {
  if (ctx && ctx.grammar) {
    currentContext = { word: null, grammar: { ...ctx.grammar },
      source: "grammar", answered: true, questionType: "" };
  } else if (ctx && ctx.wordId && wordById(ctx.wordId)) {
    currentContext = { word: wordById(ctx.wordId), grammar: null,
      source: ctx.source || "library", answered: ctx.answered !== false,
      questionType: ctx.questionType || "" };
  } else {
    currentContext = { word: null, grammar: null, source: "home",
      answered: true, questionType: "" };
  }
  updateAskChip();
}

// Prev/next chain across archived chunks: oldest archive -> ... ->
// newest archive -> the chat they came from. Legacy archives without
// links get auto-linked by sequence; dangling links are repaired.
function linkAskChunks() {
  if (!askChats) return;
  const byId = new Map(askChats.chats.map((c) => [c.id, c]));
  const groups = new Map();
  for (const c of askChats.chats) {
    if (!c.archived || !c.archiveOf) continue;
    if (!groups.has(c.archiveOf)) groups.set(c.archiveOf, []);
    groups.get(c.archiveOf).push(c);
  }
  for (const [sourceId, archives] of groups) {
    archives.sort((a, b) => a.archiveSeq - b.archiveSeq ||
      a.createdAt - b.createdAt);
    const chain = [...archives];
    if (byId.has(sourceId)) chain.push(byId.get(sourceId));
    chain.forEach((c, i) => {
      const prev = chain[i - 1], next = chain[i + 1];
      if (prev && (!c.prevChatId || !byId.has(c.prevChatId)))
        c.prevChatId = prev.id;
      if (next && (!c.nextChatId || !byId.has(c.nextChatId)))
        c.nextChatId = next.id;
    });
  }
}
function loadAskChats() {
  const owner = currentAskOwner();
  if (askChats && askChatsOwner === owner) { purgeAskTrash(); return askChats; }
  askChatsOwner = owner;
  askTrashDirty = false;
  if (owner !== "guest") {
    // Only ever read chats from progress loaded for THIS uid. While the
    // new account's progress is still loading, start empty rather than
    // showing (or later saving) the previous user's chats.
    if (typeof progress !== "undefined" && progress && progressOwner === owner) {
      askChats = cleanAskChats(progress.tiaChats);
      progress.tiaChats = askChats;
      const rawTrash = Array.isArray(progress.tiaTrash) ? progress.tiaTrash : [];
      askTrash = cleanAskTrash(rawTrash);
      askTrashDirty = askTrash.length !== rawTrash.length;
      progress.tiaTrash = askTrash;
    } else {
      askChats = cleanAskChats(null);
      askTrash = [];
    }
  } else {
    // Guest chats stay in their own key: never merged into an account,
    // and an account's chats never fall back into the guest store.
    try { askChats = cleanAskChats(JSON.parse(localStorage.getItem("dw-tia-chats-guest") || "null")); }
    catch (e) { askChats = cleanAskChats(null); }
    try {
      const rawTrash = JSON.parse(localStorage.getItem("dw-tia-trash-guest") || "null");
      askTrash = cleanAskTrash(rawTrash);
      askTrashDirty = Array.isArray(rawTrash) && askTrash.length !== rawTrash.length;
    } catch (e) { askTrash = []; }
  }
  linkAskChunks();
  // A chat can't be both live and in the bin (stale/merged saves).
  const liveIds = new Set(askChats.chats.map((c) => c.id));
  if (askTrash.some((e) => liveIds.has(e.chat.id))) {
    askTrash = askTrash.filter((e) => !liveIds.has(e.chat.id));
    askTrashDirty = true;
  }
  const active = askChats.chats.find((c) => c.id === askChats.activeId);
  askHistory = active ? active.messages : [];
  return askChats;
}
let askSaveTimer = null;
function saveAskChats() {
  loadAskChats();
  purgeAskTrash();
  askTrashDirty = false;
  // Trim only on save, never losing the newest: each chat folds to
  // 40 + archive chunks + summary; then total caps are enforced by
  // moving the OLDEST archive (never the active chat) to the recycle
  // bin, with a notice. Trash itself is message-capped so the whole
  // document stays safely under Firestore's 1 MiB limit.
  [...askChats.chats].forEach((c) => trimAskChat(c));
  askTrash.forEach((e) => trimAskChat(e.chat, { archive: false }));
  let capMoved = 0;
  const overCap = () => askChats.chats.length > ASK_CHAT_MAX ||
    askLiveMessageCount() > ASK_TOTAL_MSG_MAX ||
    askStoredBytes() > ASK_DOC_BYTES_MAX;
  while (overCap()) {
    const candidates = askChats.chats
      .filter((c) => c.id !== askChats.activeId)
      .sort((a, b) => (b.archived - a.archived) ||
        a.createdAt - b.createdAt || a.archiveSeq - b.archiveSeq);
    if (!candidates.length) break;
    const victim = candidates[0];
    askChats.chats = askChats.chats.filter((c) => c.id !== victim.id);
    askTrash = cleanAskTrash([{ deletedAt: Date.now(), chat: victim }, ...askTrash]);
    capMoved++;
    // Moving to the bin frees the list/message caps but not bytes;
    // if bytes alone keep us over, oldest bin entries purge for good.
    while (askStoredBytes() > ASK_DOC_BYTES_MAX && askTrash.length > 1)
      askTrash.pop();
    if (askChats.chats.length <= ASK_CHAT_MAX &&
        askLiveMessageCount() <= ASK_TOTAL_MSG_MAX &&
        askStoredBytes() > ASK_DOC_BYTES_MAX && askTrash.length <= 1)
      break; // active chat alone is huge; never delete it silently
  }
  // Recycle bin message cap (oldest purged first).
  while (askTrash.reduce((n, e) => n + e.chat.messages.length, 0) > 200 &&
         askTrash.length > 1)
    askTrash.pop();
  if (capMoved)
    showAskUndoToast(`সবচেয়ে পুরনো আগের কথাটা recycle bin-এ রাখা হয়েছে — ৭ দিনের মধ্যে ফিরিয়ে আনতে পারবে।`);
  const owner = askChatsOwner;
  if (owner !== "guest") {
    // Uid guard: write only into progress that belongs to this owner.
    if (typeof progress !== "undefined" && progress && progressOwner === owner &&
        currentAskOwner() === owner) {
      progress.tiaChats = askChats;
      progress.tiaTrash = askTrash;
      clearTimeout(askSaveTimer);
      askSaveTimer = setTimeout(() => {
        if (currentAskOwner() === owner && progressOwner === owner)
          persist().catch(() => {});
      }, 400);
    }
  } else if (currentAskOwner() === "guest") {
    try {
      localStorage.setItem("dw-tia-chats-guest", JSON.stringify(askChats));
      localStorage.setItem("dw-tia-trash-guest", JSON.stringify(askTrash));
    } catch (e) {}
  }
  renderAskChatList();
}
function activeAskChat() {
  loadAskChats();
  return askChats.chats.find((c) => c.id === askChats.activeId) || null;
}
function showAskChatCapNotice() {
  showAskUndoToast(`নতুন chat খুলতে আগে একটা পুরনো chat মুছে ফেলো।`);
}
function createAskChat(ctx = askContextSnapshot()) {
  loadAskChats();
  if (askChats.chats.length >= ASK_CHAT_MAX) {
    showAskChatCapNotice();
    return null;
  }
  const chat = {
    id: "chat-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8),
    title: askChatTitle(ctx), createdAt: Date.now(), updatedAt: Date.now(),
    context: ctx, summary: "", trimmedCount: 0,
    archived: false, archiveOf: "", archiveSeq: 0, archiveOpen: false,
    archiveSeqNext: 1, archiveTitle: "", prevChatId: "", nextChatId: "",
    messages: [],
  };
  askChats.chats.unshift(chat);
  askChats.activeId = chat.id;
  askHistory = chat.messages;
  saveAskChats();
  return chat;
}
// Opening Ask Tia keeps each chat's own context: a different word/topic
// with messages already in the active chat starts a fresh chat for it,
// instead of overwriting the old chat's context chip.
function ensureAskChatForContext() {
  loadAskChats();
  const ctx = askContextSnapshot();
  const active = activeAskChat();
  if (!active) return createAskChat(ctx) || askChats.chats[0] || null;
  if (askContextKey(active.context) === askContextKey(ctx)) {
    active.context = ctx; // refresh answered state (anti-leak stays exact)
    return active;
  }
  if (!active.messages.length) {
    active.context = ctx;
    if (active.title === "নতুন chat") active.title = askChatTitle(ctx);
    saveAskChats();
    return active;
  }
  // Chat list full: keep talking in the active chat (its context chip
  // follows the new word/topic) instead of blocking the learner.
  return createAskChat(ctx) || (active.context = ctx, saveAskChats(), active);
}
function recordAskMessage(role, text, local = false) {
  const chat = activeAskChat() || createAskChat() || askChats.chats[0];
  if (!chat) return;
  chat.messages.push({ role, text: String(text).slice(0, 3000),
    ts: Date.now(), ...(local ? { local: true } : {}) });
  // No hard stop: older messages fold into the summary note, the
  // newest 40 stay verbatim, and the conversation continues.
  // Sending inside an archive seals that chunk: future trims from
  // the original chat start a fresh "আগের কথা" chunk instead of
  // mixing chronology into this one. Merely reading it does not.
  if (chat.archived) chat.archiveOpen = false;
  const trimmed = trimAskChat(chat);
  askHistory = chat.messages;
  chat.updatedAt = Date.now();
  if (role === "user" && (chat.title === "নতুন chat" || !chat.title))
    chat.title = String(text).trim().slice(0, 60) || chat.title;
  // Most recent first.
  askChats.chats = [chat, ...askChats.chats.filter((c) => c.id !== chat.id)];
  saveAskChats();
  if (trimmed) syncAskSummaryDivider(chat);
}
function askSummaryDivider(chat) {
  const div = document.createElement("div");
  div.className = "ask-summary-divider";
  div.innerHTML = `<span>আগের কথা সংক্ষেপে মনে রাখা হয়েছে</span>` +
    (chat.summary
      ? `<details><summary>সংক্ষেপটা দেখো</summary><p>${esc(chat.summary)}</p></details>`
      : "");
  return div;
}
// After a live trim, drop the folded bubbles from the panel and show
// the divider where the summary takes over.
function syncAskSummaryDivider(chat) {
  const box = $("ask-messages");
  if (!box || !chat || activeAskChat() !== chat) return;
  const bubbles = [...box.querySelectorAll(".ask-msg")];
  const excess = bubbles.length - chat.messages.length;
  if (excess > 0) bubbles.slice(0, excess).forEach((b) => b.remove());
  const old = box.querySelector(".ask-summary-divider");
  if (old) old.remove();
  if (chat.summary || chat.trimmedCount)
    box.insertBefore(askSummaryDivider(chat), box.firstChild);
}
function askChunkNavHtml(chat) {
  if (!chat) return "";
  const prev = askChats.chats.find((c) => c.id === chat.prevChatId);
  const next = askChats.chats.find((c) => c.id === chat.nextChatId);
  if (!prev && !next) return "";
  return (prev
    ? `<button class="ask-chunk-btn" data-ask-chunk="${esc(prev.id)}" data-ask-chunk-dir="prev" type="button">⬆ আগের কথা দেখো</button>`
    : "<span></span>") +
    (next
      ? `<button class="ask-chunk-btn" data-ask-chunk="${esc(next.id)}" data-ask-chunk-dir="next" type="button">${next.archived ? "⬇ পরের কথা দেখো" : "↩ নতুন chat-এ ফিরে যাও"}</button>`
      : "");
}
function renderAskChunkNav(chat = activeAskChat()) {
  const nav = $("ask-chunk-nav");
  if (!nav) return;
  const html = askChunkNavHtml(chat);
  nav.innerHTML = html;
  nav.classList.toggle("hidden", !html);
}
function renderAskMessages() {
  const box = $("ask-messages");
  if (!box) return;
  box.innerHTML = "";
  const chat = activeAskChat();
  renderAskChunkNav(chat);
  const navHtml = askChunkNavHtml(chat);
  if (navHtml) {
    const topNav = document.createElement("div");
    topNav.className = "ask-chunk-nav ask-chunk-nav-top";
    topNav.innerHTML = navHtml;
    box.appendChild(topNav);
  }
  if (chat && (chat.summary || chat.trimmedCount))
    box.appendChild(askSummaryDivider(chat));
  if (!chat || !chat.messages.length) {
    const c = currentContext;
    askBubble("model", c.grammar
      ? `হ্যালো! আমি Tia 🦜 "${c.grammar.title}" topic-টা নিয়ে কিছু বুঝতে চাইলে জিজ্ঞেস করো।`
      : c.word
        ? `হ্যালো! আমি Tia 🦜 "${c.word.word}" নিয়ে কিছু জানতে চাইলে জিজ্ঞেস করো।`
        : "হ্যালো! আমি Tia 🦜 জার্মান শেখা নিয়ে যেকোনো প্রশ্ন করো।");
    return;
  }
  chat.messages.forEach((m) => askBubble(m.role, m.text));
}
function askTrashDaysLeft(deletedAt) {
  return Math.max(1, Math.ceil((deletedAt + ASK_TRASH_MS - Date.now()) / 86400000));
}
function renderAskChatList() {
  const box = $("ask-chat-list");
  if (!box) return;
  loadAskChats();
  const purged = purgeAskTrash();
  const noteText = (askChatsOwner === "guest"
    ? "login করলে chat account-এ save থাকবে"
    : "chat তোমার account-এ save থাকে") +
    "";
  const note = $("ask-save-note");
  if (note) note.textContent = noteText;
  const drawerNote = $("ask-drawer-note");
  if (drawerNote) drawerNote.textContent = noteText;
  if (!askChats.chats.length) {
    box.innerHTML = `<div class="ask-chat-empty">এখনো কোনো chat নেই — প্রশ্ন করলেই save হয়ে যাবে।</div>`;
  } else {
    box.innerHTML = askChats.chats.map((c) => c.id === askRenamingId ? `
    <div class="ask-chat-item active ask-renaming">
      <input class="ask-rename-input" data-ask-rename-input="${esc(c.id)}" type="text"
        maxlength="80" value="${esc(c.title)}" aria-label="Chat-এর নতুন নাম">
      <button class="ask-chat-icon" data-ask-rename-save="${esc(c.id)}" type="button" title="Save করো" aria-label="নাম save করো">✓</button>
      <button class="ask-chat-icon" data-ask-rename-cancel="${esc(c.id)}" type="button" title="বাতিল" aria-label="নাম বদল বাতিল করো">✕</button>
    </div>` : `
    <div class="ask-chat-item${c.id === askChats.activeId ? " active" : ""}">
      <button class="ask-chat-main" data-ask-chat="${esc(c.id)}" type="button">
        <span class="ask-chat-title">${c.archived ? "🗄️ " : ""}${esc(c.title)}</span>
        <span class="ask-chat-meta">${c.archived
          ? `🗄️ Archive${c.archiveTitle ? " · মূল chat: " + esc(c.archiveTitle) : ""}`
          : esc(askChatTitle(c.context))} · ${bn(c.messages.length)}টা message</span>
      </button>
      <button class="ask-chat-icon" data-ask-rename="${esc(c.id)}" type="button" title="নাম বদলাও" aria-label="Chat-এর নাম বদলাও">✏️</button>
      <button class="ask-chat-icon" data-ask-delete="${esc(c.id)}" type="button" title="Chat মুছে ফেলো" aria-label="Chat মুছে ফেলো">🗑️</button>
    </div>`).join("");
  }
  // Recycle bin: deleted chats, restorable for 7 days.
  const trashToggle = $("ask-trash-toggle");
  const trashBox = $("ask-trash-list");
  if (trashToggle && trashBox) {
    const count = $("ask-trash-count");
    if (count) count.textContent = askTrash.length ? `(${bn(askTrash.length)})` : "";
    trashToggle.setAttribute("aria-expanded", String(askTrashOpen));
    trashBox.classList.toggle("hidden", !askTrashOpen);
    trashBox.innerHTML = askTrash.length ? askTrash.map((e) => `
    <div class="ask-chat-item ask-trash-item">
      <span class="ask-chat-main ask-trash-main">
        <span class="ask-chat-title">${esc(e.chat.title)}</span>
        <span class="ask-chat-meta">${bn(e.chat.messages.length)}টা message · আর ${bn(askTrashDaysLeft(e.deletedAt))} দিন থাকবে</span>
      </span>
      <button class="ask-chat-icon" data-ask-restore="${esc(e.chat.id)}" type="button" title="Chat ফিরিয়ে আনো" aria-label="Chat ফিরিয়ে আনো">↩️</button>
      <button class="ask-chat-icon" data-ask-trash-delete="${esc(e.chat.id)}" type="button" title="একেবারে মুছে ফেলো" aria-label="একেবারে মুছে ফেলো">✕</button>
    </div>`).join("")
      : `<div class="ask-chat-empty">Recycle bin খালি।</div>`;
  }
  // Keep closed-drawer controls out of the tab order.
  const drawer = $("ask-drawer");
  if (drawer)
    drawer.querySelectorAll("button, input").forEach((b) => {
      b.tabIndex = isAskDrawerOpen() ? 0 : -1;
    });
  // Expired entries load already purged; write that purge back once.
  if ((purged || askTrashDirty) && !renderAskChatList._purging) {
    renderAskChatList._purging = true;
    saveAskChats();
    renderAskChatList._purging = false;
  }
}
// Delete is instant (no browser confirm popup): the chat moves to the
// recycle bin and a bottom toast inside the panel offers Undo for 5s.
let askUndoTimer = null;
let askUndoState = null; // {owner, generation, chatId, index, wasActive}
function hideAskUndoToast() {
  clearTimeout(askUndoTimer);
  askUndoState = null;
  const toast = $("ask-undo-toast");
  if (toast) toast.classList.add("hidden");
}
function showAskUndoToast(text, undoState = null) {
  const toast = $("ask-undo-toast");
  if (!toast) return;
  clearTimeout(askUndoTimer);
  askUndoState = undoState;
  $("ask-undo-text").textContent = text;
  $("ask-undo-btn").classList.toggle("hidden", !undoState);
  toast.classList.remove("hidden");
  // Restart the slide-up animation on repeat deletes.
  toast.classList.remove("show");
  void toast.offsetWidth;
  toast.classList.add("show");
  askUndoTimer = setTimeout(hideAskUndoToast, 5000);
}
function deleteAskChat(id) {
  loadAskChats();
  const index = askChats.chats.findIndex((c) => c.id === id);
  if (index < 0) return;
  const [chat] = askChats.chats.splice(index, 1);
  askTrash = cleanAskTrash([{ deletedAt: Date.now(), chat }, ...askTrash]);
  if (askRenamingId === id) askRenamingId = "";
  const wasActive = askChats.activeId === id;
  if (wasActive) {
    askChats.activeId = askChats.chats[0] ? askChats.chats[0].id : "";
    const next = activeAskChat();
    askHistory = next ? next.messages : [];
    if (next) restoreAskContext(next.context);
    renderAskMessages();
  }
  saveAskChats();
  showAskUndoToast(`"${chat.title}" chat মুছে গেছে — ৭ দিন recycle bin-এ থাকবে।`,
    { owner: askChatsOwner, generation: askGeneration, chatId: id, index, wasActive });
}
function restoreAskChat(id, { atIndex = 0, activate = true } = {}) {
  loadAskChats();
  const entry = askTrash.find((e) => e.chat.id === id);
  if (!entry) return false;
  if (askChats.chats.length >= ASK_CHAT_MAX) {
    showAskUndoToast(`আগে একটা পুরনো chat মুছে ফেলো, তারপর এটা ফিরিয়ে আনো।`);
    return false;
  }
  askTrash = askTrash.filter((e) => e.chat.id !== id);
  askChats.chats.splice(Math.min(atIndex, askChats.chats.length), 0, entry.chat);
  if (activate) {
    askChats.activeId = entry.chat.id;
    askHistory = entry.chat.messages;
    restoreAskContext(entry.chat.context);
    renderAskMessages();
  }
  saveAskChats();
  return true;
}
function undoDeleteAskChat() {
  const st = askUndoState;
  hideAskUndoToast();
  // Account changed since the delete: the toast belonged to the
  // previous user, never restore into this user's chats.
  if (!st || st.owner !== currentAskOwner() || st.generation !== askGeneration) return;
  restoreAskChat(st.chatId, { atIndex: st.index, activate: st.wasActive });
}
function switchAskChat(id, { scroll = "bottom" } = {}) {
  loadAskChats();
  const chat = askChats.chats.find((c) => c.id === id);
  if (!chat || askBusy) return;
  askRenamingId = "";
  askChats.activeId = chat.id;
  askHistory = chat.messages;
  restoreAskContext(chat.context);
  saveAskChats();
  renderAskMessages();
  const box = $("ask-messages");
  if (box) box.scrollTop = scroll === "top" ? 0 : box.scrollHeight;
  // On mobile the drawer overlays the conversation, so picking a chat
  // slides it away; on desktop it stays as the left list.
  if (window.matchMedia && window.matchMedia("(max-width: 639px)").matches)
    setAskDrawer(false);
}
function resetAskChats() {
  // Account changed (login/logout/switch): drop everything personal from
  // memory and DOM so the previous user is invisible to the next one.
  askGeneration++;
  clearTimeout(askSaveTimer);
  askChats = null; askChatsOwner = "__unset__"; askHistory = [];
  askTrash = []; askTrashDirty = false; askRenamingId = ""; askTrashOpen = false;
  hideAskUndoToast();
  askBusy = false; askPendingAction = "chat";
  for (const k of Object.keys(exampleCycle)) delete exampleCycle[k];
  currentContext = { source: "home", answered: true, word: null, grammar: null };
  const overlay = $("ask-overlay");
  if (overlay) {
    overlay.classList.add("hidden");
    overlay.classList.remove("is-open");
    document.body.classList.remove("ask-open");
    setAskDrawer(false);
  }
  if (typeof aiDict !== "undefined") aiDict = null;
  const box = $("ask-messages"); if (box) box.innerHTML = "";
  const input = $("ask-input"); if (input) input.value = "";
  const send = $("ask-send"); if (send) send.disabled = false;
  updateAskChip();
  loadAskChats();
  renderAskChatList();
}

function askBubble(role, text) {
  const box = $("ask-messages");
  const div = document.createElement("div");
  div.className = "ask-msg " + (role === "user" ? "ask-user" : "ask-tia");
  div.innerHTML = esc(text).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\n/g, "<br>");
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
  return div;
}

// Chat-list drawer (left side, like normal chat apps). The toggle
// button's arrow + filled state show whether it will open or close.
function isAskDrawerOpen() {
  const sheet = $("ask-sheet");
  return !!(sheet && sheet.classList.contains("drawer-open"));
}
function setAskDrawer(open) {
  const sheet = $("ask-sheet");
  if (!sheet) return;
  sheet.classList.toggle("drawer-open", !!open);
  const btn = $("ask-chat-list-btn");
  if (btn) {
    btn.setAttribute("aria-expanded", String(!!open));
    btn.setAttribute("aria-label", open ? "Chat list বন্ধ করো" : "Chat list খোলো");
    btn.title = open ? "Chat list বন্ধ করো" : "Chat list খোলো";
  }
  const drawer = $("ask-drawer");
  if (drawer) {
    drawer.setAttribute("aria-hidden", String(!open));
    // Keep closed-drawer buttons out of the tab order.
    drawer.querySelectorAll("button").forEach((b) => { b.tabIndex = open ? 0 : -1; });
  }
  if (open) renderAskChatList();
}

let askCloseTimer = null;
function askReducedMotion() {
  return !!(window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches);
}
function openAskTia() {
  ensureAskChatForContext();
  const overlay = $("ask-overlay");
  clearTimeout(askCloseTimer);
  overlay.classList.remove("hidden");
  document.body.classList.add("ask-open");
  updateAskChip();
  setAskDrawer(isAskDrawerOpen());
  renderAskChatList();
  renderAskMessages();
  sfx.pop();
  // Next frame so the fade/slide transition actually runs instead of
  // the panel popping in fully formed.
  requestAnimationFrame(() => requestAnimationFrame(() => {
    overlay.classList.add("is-open");
  }));
  setTimeout(() => $("ask-input").focus(), askReducedMotion() ? 60 : 340);
}

function closeAskTia() {
  const overlay = $("ask-overlay");
  if (overlay.classList.contains("hidden")) return;
  overlay.classList.remove("is-open");
  document.body.classList.remove("ask-open");
  // Let the fade/slide-out finish before hiding; reopening cancels this.
  clearTimeout(askCloseTimer);
  askCloseTimer = setTimeout(() => {
    overlay.classList.add("hidden");
    setAskDrawer(false);
  }, askReducedMotion() ? 0 : 280);
}

const AI_DAILY_LIMIT = 30;
// Per-user counter: one account must not eat another's daily AI limit
// on a shared browser. (Word-only caches below stay shared on purpose:
// dictionary/word-detail/example text contains nothing personal.)
function aiCountKey(owner = currentAskOwner()) { return "dw-ai-count:" + owner; }
function aiCountToday(owner = currentAskOwner()) {
  try {
    const saved = JSON.parse(localStorage.getItem(aiCountKey(owner)) || "null");
    return saved && saved.date === todayStr() ? saved.count : 0;
  } catch (e) { return 0; }
}
function bumpAiCount(owner = currentAskOwner()) {
  try {
    localStorage.setItem(aiCountKey(owner),
      JSON.stringify({ date: todayStr(), count: aiCountToday(owner) + 1 }));
  } catch (e) {}
}

function cachedExamples(wordId) {
  try {
    const all = JSON.parse(localStorage.getItem("dw-ai-examples") || "{}");
    return Array.isArray(all[wordId]) ? all[wordId] : [];
  } catch (e) { return []; }
}
function cacheExample(wordId, text) {
  try {
    const all = JSON.parse(localStorage.getItem("dw-ai-examples") || "{}");
    all[wordId] = [...(all[wordId] || []), text].slice(-10);
    localStorage.setItem("dw-ai-examples", JSON.stringify(all));
  } catch (e) {}
}

async function askAi(action, message, displayText) {
  if (askBusy) return;
  const owner = currentAskOwner();
  const generation = askGeneration;
  const w = currentContext.word;

  // Serve cached examples first (cycles through them) to save free quota;
  // only call the API once the cache is exhausted for this round.
  if (action === "example" && w && currentContext.answered) {
    const cache = cachedExamples(w.id);
    const idx = exampleCycle[w.id] || 0;
    if (idx < cache.length) {
      exampleCycle[w.id] = idx + 1;
      askBubble("user", displayText);
      askBubble("model", cache[idx]);
      recordAskMessage("user", displayText);
      recordAskMessage("model", cache[idx]);
      sfx.correct();
      tiaTalk();
      return;
    }
  }

  if (aiCountToday() >= AI_DAILY_LIMIT) {
    askBubble("user", displayText);
    const limitMsg = "আজকের মতো অনেক প্রশ্ন হয়ে গেছে, আমার একটু বিশ্রাম দরকার 😴 কাল আবার জিজ্ঞেস করো, কেমন? 🦜";
    askBubble("model", limitMsg);
    recordAskMessage("user", displayText, true);
    recordAskMessage("model", limitMsg, true);
    return;
  }

  askBusy = true;
  askBubble("user", displayText);
  const typing = askBubble("model", "Tia ভাবছে");
  typing.classList.add("ask-typing");
  $("ask-avatar").classList.add("thinking");
  ["game-mascot", "path-mascot"].forEach((id) => { if ($(id)) setMascot(id, "curious", "ভাবছি… 🤔", "mascot-game"); });
  $("ask-send").disabled = true;

  try {
    const res = await fetch(window.dwApi ? window.dwApi("/api/ai") : "/api/ai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action, message,
        context: contextPayload(),
        history: askHistory.filter((m) => !m.local).slice(-6)
          .map((m) => ({ role: m.role, text: m.text })),
      }),
    });
    const data = await res.json().catch(() => ({}));
    typing.remove();
    // Account changed while Tia was thinking: this reply (and the
    // question) belong to the previous user — never record or show
    // them in the new user's chats.
    if (generation !== askGeneration || currentAskOwner() !== owner) return;
    if (res.ok && data.reply) {
      bumpAiCount(owner);
      askBubble("model", data.reply);
      recordAskMessage("user", displayText);
      recordAskMessage("model", data.reply);
      if (action === "example" && w && currentContext.answered) {
        cacheExample(w.id, data.reply);
        exampleCycle[w.id] = cachedExamples(w.id).length; // next click: fresh one
      }
      sfx.correct();
      tiaTalk();
    } else if (data.error === "ai_not_configured") {
      askBubble("model", "আমি এখন একটু ব্যস্ত আছি 🦜 একটু পরে আবার জিজ্ঞেস করো — ততক্ষণ game খেলতে থাকো!");
      recordAskMessage("user", displayText, true);
      recordAskMessage("model", "আমি এখন একটু ব্যস্ত আছি 🦜 একটু পরে আবার জিজ্ঞেস করো — ততক্ষণ game খেলতে থাকো!", true);
    } else if (data.error === "quota" || data.error === "rate_limited") {
      askBubble("model", "আজ অনেক প্রশ্ন হয়ে গেছে, আমার একটু বিশ্রাম দরকার 😴 একটু পরে আবার জিজ্ঞেস করো।");
      recordAskMessage("user", displayText, true);
      recordAskMessage("model", "আজ অনেক প্রশ্ন হয়ে গেছে, আমার একটু বিশ্রাম দরকার 😴 একটু পরে আবার জিজ্ঞেস করো।", true);
    } else {
      askBubble("model", "উফ, কিছু একটা গণ্ডগোল হলো। আবার চেষ্টা করো তো!");
      recordAskMessage("user", displayText, true);
      recordAskMessage("model", "উফ, কিছু একটা গণ্ডগোল হলো। আবার চেষ্টা করো তো!", true);
    }
  } catch (e) {
    typing.remove();
    if (generation !== askGeneration || currentAskOwner() !== owner) return;
    askBubble("model", "Internet-এ সমস্যা হচ্ছে মনে হয়। আবার চেষ্টা করো!");
      recordAskMessage("user", displayText, true);
      recordAskMessage("model", "Internet-এ সমস্যা হচ্ছে মনে হয়। আবার চেষ্টা করো!", true);
  } finally {
    if (generation === askGeneration) {
      askBusy = false;
      $("ask-avatar").classList.remove("thinking");
      $("ask-send").disabled = false;
    }
  }
}

function wireAskTia() {
  // Clicking any mascot opens Ask-Tia; badges too (event delegation,
  // mascots are re-rendered often).
  document.addEventListener("click", (e) => {
    if (e.target.closest(".mascot") || e.target.closest(".ask-badge")) openAskTia();
    const askGrammar = e.target.closest("[data-ask-grammar]");
    if (askGrammar) {
      const topic = GRAMMAR.find((t) => t.id === askGrammar.dataset.askGrammar);
      if (topic) { setGrammarContext(topic); openAskTia(); }
    }
    const chunkBtn = e.target.closest("[data-ask-chunk]");
    if (chunkBtn) {
      switchAskChat(chunkBtn.dataset.askChunk,
        { scroll: chunkBtn.dataset.askChunkDir === "prev" ? "top" : "bottom" });
      return;
    }
    const askWord = e.target.closest("[data-ask-word]");
    if (askWord) {
      const w = wordById(askWord.dataset.askWord);
      if (w) {
        setContext(w, askWord.dataset.askSource || "library", true);
        openAskTia();
      }
    }
    const askCustom = e.target.closest("[data-ask-custom]");
    if (askCustom) {
      try {
        const d = JSON.parse(askCustom.dataset.askCustom);
        if (d && d.word) {
          setContext({ id: "ai-dict", word: d.word, article: d.article || "",
            plural: d.plural || "", meaning: d.meaning || "",
            english: d.english || "", topic: "Bildwörterbuch", type: "noun",
            level: ["A1", "A2", "B1"].includes(d.level) ? d.level : "A1" },
            askCustom.dataset.askSource || "library", true);
          openAskTia();
        }
      } catch (err) { /* malformed card data: leave panel closed */ }
    }
  });
  $("ask-close").addEventListener("click", closeAskTia);
  $("ask-new-chat").addEventListener("click", () => {
    if (askBusy) return;
    if (!createAskChat()) { setAskDrawer(true); return; }
    renderAskMessages();
    $("ask-input").focus();
  });
  $("ask-chat-list-btn").addEventListener("click", () => {
    setAskDrawer(!isAskDrawerOpen());
  });
  $("ask-drawer-close").addEventListener("click", () => setAskDrawer(false));
  $("ask-drawer-scrim").addEventListener("click", () => setAskDrawer(false));
  $("ask-trash-toggle").addEventListener("click", () => {
    askTrashOpen = !askTrashOpen;
    renderAskChatList();
  });
  $("ask-undo-btn").addEventListener("click", undoDeleteAskChat);
  $("ask-undo-close").addEventListener("click", hideAskUndoToast);
  const finishRename = (id, save) => {
    loadAskChats();
    const chat = askChats.chats.find((c) => c.id === id);
    const input = [...document.querySelectorAll("[data-ask-rename-input]")]
      .find((el) => el.dataset.askRenameInput === id);
    askRenamingId = "";
    if (save && chat && input && input.value.trim()) {
      chat.title = input.value.trim().slice(0, 80);
      chat.updatedAt = Date.now();
      saveAskChats();
    } else {
      renderAskChatList();
    }
  };
  $("ask-drawer").addEventListener("click", (e) => {
    const openBtn = e.target.closest("[data-ask-chat]");
    if (openBtn) { switchAskChat(openBtn.dataset.askChat); return; }
    const renameBtn = e.target.closest("[data-ask-rename]");
    if (renameBtn) {
      askRenamingId = renameBtn.dataset.askRename;
      renderAskChatList();
      const input = [...document.querySelectorAll("[data-ask-rename-input]")]
        .find((el) => el.dataset.askRenameInput === askRenamingId);
      if (input) { input.focus(); input.select(); }
      return;
    }
    const renameSave = e.target.closest("[data-ask-rename-save]");
    if (renameSave) { finishRename(renameSave.dataset.askRenameSave, true); return; }
    const renameCancel = e.target.closest("[data-ask-rename-cancel]");
    if (renameCancel) { finishRename(renameCancel.dataset.askRenameCancel, false); return; }
    const deleteBtn = e.target.closest("[data-ask-delete]");
    if (deleteBtn) { deleteAskChat(deleteBtn.dataset.askDelete); return; }
    const restoreBtn = e.target.closest("[data-ask-restore]");
    if (restoreBtn) {
      if (restoreAskChat(restoreBtn.dataset.askRestore))
        showAskUndoToast("Chat ফিরে এসেছে ✓");
      return;
    }
    const trashDeleteBtn = e.target.closest("[data-ask-trash-delete]");
    if (trashDeleteBtn) {
      loadAskChats();
      askTrash = askTrash.filter((en) => en.chat.id !== trashDeleteBtn.dataset.askTrashDelete);
      saveAskChats();
    }
  });
  $("ask-drawer").addEventListener("keydown", (e) => {
    const input = e.target.closest("[data-ask-rename-input]");
    if (!input) return;
    if (e.key === "Enter") {
      e.preventDefault();
      finishRename(input.dataset.askRenameInput, true);
    } else if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation(); // cancel the rename, don't close the panel
      finishRename(input.dataset.askRenameInput, false);
    }
  });
  $("ask-overlay").addEventListener("click", (e) => {
    if (e.target === $("ask-overlay")) closeAskTia();
  });
  document.addEventListener("keydown", (e) => {
    if ((e.key === "Enter" || e.key === " ") && e.target.classList &&
        e.target.classList.contains("mascot")) { e.preventDefault(); openAskTia(); }
    if (e.key === "Escape" && !$("ask-overlay").classList.contains("hidden")) {
      // First Escape slides the chat list away, second closes the panel.
      if (isAskDrawerOpen()) setAskDrawer(false);
      else closeAskTia();
    }
  });
  $("ask-example").addEventListener("click", () =>
    askAi("example", "", "নতুন example দাও ✨"));
  $("ask-explain").addEventListener("click", () =>
    askAi("explain", "", "এই শব্দটা বুঝিয়ে দাও 📖"));
  $("ask-check").addEventListener("click", () => {
    askPendingAction = "check";
    $("ask-input").placeholder = currentContext.grammar
      ? "এই topic দিয়ে তোমার German sentence টা লেখো…"
      : currentContext.word
        ? `"${currentContext.word.word}" দিয়ে তোমার German sentence টা লেখো…`
        : "তোমার German sentence টা লেখো…";
    $("ask-input").focus();
  });
  $("ask-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const text = $("ask-input").value.trim();
    if (!text) return;
    $("ask-input").value = "";
    const action = askPendingAction;
    askPendingAction = "chat";
    $("ask-input").placeholder = "Tia-কে কিছু জিজ্ঞেস করো…";
    askAi(action, text, text);
  });
}


let user = null;
let progress = null;
let setupChoice = { level: "A1", dailyTarget: 10 };

function defaultProgress() {
  return {
    setupDone: false, level: "A1", highestLevel: "A1", dailyTarget: 10,
    dailyTargets: { A1: 10, A2: 10, B1: 10 }, name: "", profilePic: "",
    learned: [], learnedAt: {}, weak: {}, today: null, todayByLevel: {},
    streak: 0, lastActive: null, history: {}, chests: [], path: { done: {}, scores: {} },
    grammar: { done: [] }, stars: {}, dailyStars: {},
    weeklyXp: { weekKey: "", xp: 0, lastTotal: 0 },
    tiaChats: { activeId: "", chats: [] }, tiaTrash: [],
    bookPages: {}, // bookId (or public:<id>) -> last page read
    username: "", // unique @username friends find me by (never email)
    usernamePromptDismissed: false,
    savedAiWords: [], // B2/C1/C2 words saved from the public অর্থ page
    dismissedAnnouncements: [], // announcement ids read/dismissed forever
  };
}

// Saved progress may reference word IDs from an older dataset (e.g. before
// the Goethe Wortliste replacement). Drop unknown IDs and repair shapes so
// stale progress can never blank the page.
function sanitizeProgress(raw) {
  const p = { ...defaultProgress(), ...(raw && typeof raw === "object" ? raw : {}) };
  const validIds = new Set(WORDS.map((w) => w.id));
  if (!LEVELS.some((l) => l.id === p.level && l.available)) p.level = "A1";
  // Highest level the account has reached (setup choice or a level the
  // user already entered) — used to skip the beginner reminder.
  const levelIdx = (id) => LEVELS.findIndex((l) => l.id === id);
  p.highestLevel = LEVELS.some((l) => l.id === p.highestLevel && l.available) &&
    levelIdx(p.highestLevel) > levelIdx(p.level) ? p.highestLevel : p.level;
  p.dailyTarget = validCustomTarget(p.dailyTarget) || 10;
  p.learned = Array.isArray(p.learned)
    ? [...new Set(p.learned.filter((id) => validIds.has(id)))] : [];
  p.weak = p.weak && typeof p.weak === "object" && !Array.isArray(p.weak)
    ? Object.fromEntries(Object.entries(p.weak)
        .filter(([id, n]) => validIds.has(id) && Number.isFinite(Number(n)) && Number(n) > 0)
        .map(([id, n]) => [id, Math.floor(Number(n))])) : {};
  // learnedAt: wordId -> "YYYY-MM-DD" (added 2026-12-21; older learned
  // words simply have no date and show without one).
  // AI-saved words (outside the A1–B1 dataset): keep only well-formed
  // cards, capped, so a corrupt doc can never blank My Words.
  p.savedAiWords = Array.isArray(p.savedAiWords)
    ? p.savedAiWords.filter((w) => w && typeof w.word === "string" && w.word &&
        typeof w.meaning === "string").slice(-300).map((w) => ({
        id: String(w.id || "ai-" + w.word.toLowerCase()), ai: true,
        level: ["A1","A2","B1","B2","C1","C2"].includes(w.level) ? w.level : "B2",
        topic: "AI dictionary", type: w.type || w.label || "noun",
        label: w.label || w.type || "noun", word: w.word,
        article: ["der","die","das"].includes(w.article) ? w.article : "",
        plural: String(w.plural || ""), meaning: w.meaning,
        english: String(w.english || ""), example: String(w.example || ""),
        exampleBn: String(w.exampleBn || ""),
        examples: Array.isArray(w.examples) ? w.examples.slice(0,3) : [],
        verbForms: w.verbForms || null, declension: w.declension || null,
        genitive: String(w.genitive || ""), comparative: String(w.comparative || ""),
        superlative: String(w.superlative || ""), separable: String(w.separable || ""),
        savedAt: typeof w.savedAt === "string" ? w.savedAt : "",
      })) : [];
  p.nwTasksDone = Array.isArray(p.nwTasksDone) ? [...new Set(p.nwTasksDone.filter(x=>typeof x==="string"&&x))].slice(-3000) : [];
  p.dismissedAnnouncements = Array.isArray(p.dismissedAnnouncements)
    ? [...new Set(p.dismissedAnnouncements.filter((id) => typeof id === "string" && id))].slice(-100) : [];
  p.learnedAt = p.learnedAt && typeof p.learnedAt === "object" && !Array.isArray(p.learnedAt)
    ? Object.fromEntries(Object.entries(p.learnedAt)
        .filter(([id, d]) => validIds.has(id) && p.learned.includes(id) &&
          typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d))) : {};
  // Per-level daily targets (A1 revision and A2 can run side by side).
  // NB: read from raw, not p — defaultProgress targets would otherwise
  // override a legacy user's single dailyTarget (e.g. 20 -> 10).
  const rawTargets = raw && raw.dailyTargets &&
    typeof raw.dailyTargets === "object" ? raw.dailyTargets : {};
  p.dailyTargets = Object.fromEntries(LEVELS.map((l) => [
    l.id, validCustomTarget(rawTargets[l.id]) || p.dailyTarget]));
  p.dailyTarget = p.dailyTargets[p.level];
  // Per-level today's sets. Each entry: { date, ids, batches:[{ids}] } —
  // ids is every batch taken today, batches keep next-batch boundaries.
  const cleanDaySet = (entry, level) => {
    if (!entry || typeof entry !== "object") return null;
    const okId = (id) => validIds.has(id) && wordById(id).level === level;
    let batches = Array.isArray(entry.batches)
      ? entry.batches.map((b) => ({
          ids: [...new Set((b && Array.isArray(b.ids) ? b.ids : []).filter(okId))],
        })).filter((b) => b.ids.length)
      : [];
    let ids = [...new Set((Array.isArray(entry.ids) ? entry.ids : []).filter(okId))];
    if (!ids.length && batches.length) ids = [...new Set(batches.flatMap((b) => b.ids))];
    if (!batches.length && ids.length) batches = [{ ids: [...ids] }];
    // Keep ids/batches consistent even if an older save only had one.
    const inBatches = new Set(batches.flatMap((b) => b.ids));
    const missing = ids.filter((id) => !inBatches.has(id));
    if (missing.length) batches.push({ ids: missing });
    ids = [...new Set(batches.flatMap((b) => b.ids))];
    const date = typeof entry.date === "string" &&
      /^\d{4}-\d{2}-\d{2}$/.test(entry.date) ? entry.date : null;
    return date && ids.length ? { date, ids, batches } : null;
  };
  const rawByLevel = p.todayByLevel && typeof p.todayByLevel === "object"
    ? p.todayByLevel : {};
  p.todayByLevel = {};
  for (const l of LEVELS) {
    const entry = cleanDaySet(rawByLevel[l.id], l.id);
    if (entry) p.todayByLevel[l.id] = entry;
  }
  // Migration: the old single progress.today becomes its own level's set
  // (level inferred from its words), merged if that level already has one.
  if (p.today && typeof p.today === "object" && Array.isArray(p.today.ids)) {
    const legacyIds = [...new Set(p.today.ids.filter((id) => validIds.has(id)))];
    const legacyLevel = legacyIds.length ? wordById(legacyIds[0]).level : p.level;
    const legacy = cleanDaySet(
      { date: p.today.date, ids: legacyIds }, legacyLevel);
    if (legacy) {
      const existing = p.todayByLevel[legacyLevel];
      if (!existing || legacy.date > existing.date) {
        p.todayByLevel[legacyLevel] = legacy;
      } else if (legacy.date === existing.date) {
        const extra = legacy.ids.filter((id) => !existing.ids.includes(id));
        if (extra.length) {
          existing.batches.push({ ids: extra });
          existing.ids = [...existing.ids, ...extra];
        }
      }
    }
  }
  const activeEntry = p.todayByLevel[p.level];
  p.today = activeEntry
    ? { date: activeEntry.date, ids: [...activeEntry.ids] } : null;
  p.history = p.history && typeof p.history === "object" && !Array.isArray(p.history) ? p.history : {};
  p.chests = Array.isArray(p.chests) ? p.chests : [];
  if (!p.path || typeof p.path !== "object") p.path = { done: {}, scores: {} };
  if (!p.path.done || typeof p.path.done !== "object") p.path.done = {};
  if (!p.path.scores || typeof p.path.scores !== "object") p.path.scores = {};
  const grammarIds = new Set(GRAMMAR.map((t) => t.id));
  p.grammar = {
    done: p.grammar && Array.isArray(p.grammar.done)
      ? [...new Set(p.grammar.done.filter((id) => grammarIds.has(id)))] : [],
  };
  const cleanStars = (obj) => obj && typeof obj === "object" && !Array.isArray(obj)
    ? Object.fromEntries(Object.entries(obj)
        .filter(([k, v]) => /^[a-z0-9:_-]{1,100}$/i.test(k) &&
          Number.isFinite(Number(v)) && Number(v) > 0)
        .map(([k, v]) => [k, Math.min(3, Math.floor(Number(v)))])) : {};
  p.stars = cleanStars(p.stars); // gameKey -> best stars (1-3)
  p.dailyStars = p.dailyStars && typeof p.dailyStars === "object" && !Array.isArray(p.dailyStars)
    ? Object.fromEntries(Object.entries(p.dailyStars)
        .filter(([d]) => /^\d{4}-\d{2}-\d{2}$/.test(d))
        .map(([d, v]) => [d, cleanStars(v)])
        .filter(([, v]) => Object.keys(v).length)) : {};
  const wx = p.weeklyXp && typeof p.weeklyXp === "object" && !Array.isArray(p.weeklyXp)
    ? p.weeklyXp : {};
  p.weeklyXp = {
    weekKey: typeof wx.weekKey === "string" && /^\d{4}-\d{2}-\d{2}$/.test(wx.weekKey) ? wx.weekKey : "",
    xp: Number.isFinite(Number(wx.xp)) && Number(wx.xp) > 0 ? Math.floor(Number(wx.xp)) : 0,
    lastTotal: Number.isFinite(Number(wx.lastTotal)) && Number(wx.lastTotal) > 0
      ? Math.floor(Number(wx.lastTotal)) : 0,
  };
  p.tiaChats = cleanAskChats(p.tiaChats);
  p.tiaTrash = cleanAskTrash(p.tiaTrash)
    .filter((e) => !p.tiaChats.chats.some((c) => c.id === e.chat.id));
  p.streak = Number.isFinite(p.streak) ? p.streak : 0;
  p.name = typeof p.name === "string" ? p.name.trim().slice(0, 40) : "";
  p.profilePic = cleanProfilePic(p.profilePic);
  p.bookPages = p.bookPages && typeof p.bookPages === "object" &&
    !Array.isArray(p.bookPages)
    ? Object.fromEntries(Object.entries(p.bookPages)
        .filter(([k, v]) => /^[a-z0-9:_-]{1,80}$/i.test(k) &&
          Number.isFinite(Number(v)) && Number(v) > 0)
        .map(([k, v]) => [k, Math.floor(Number(v))])
        .slice(0, 200)) : {};
  p.username = normalizeUsername(p.username);
  p.usernamePromptDismissed = p.usernamePromptDismissed === true;
  delete p.friendCode; // friend codes removed; @username only
  // Old book-storage choice flags are ignored and dropped.
  delete p.driveConnected;
  delete p.drivePromptDismissed;
  return p;
}


// ---------- 3-star game ratings ----------
// 3 stars >=90%, 2 stars >=70%, 1 star >=40%, otherwise 0. Best-ever
// stars stay on the game cards; Practice games also keep today's best
// separately so the daily set's stars remain visible for that day.
function starsForScore(score, total) {
  if (!total) return 0;
  const ratio = score / total;
  return ratio >= .9 ? 3 : ratio >= .7 ? 2 : ratio >= .4 ? 1 : 0;
}
function bestStars(key) {
  return progress && progress.stars ? progress.stars[key] || 0 : 0;
}
function todayStars(key) {
  return progress && progress.dailyStars && progress.dailyStars[todayStr()]
    ? progress.dailyStars[todayStr()][key] || 0 : 0;
}
async function awardStars(key, score, total, { daily = false } = {}) {
  const earned = starsForScore(score, total);
  if (!progress.stars || typeof progress.stars !== "object") progress.stars = {};
  if (!progress.dailyStars || typeof progress.dailyStars !== "object") progress.dailyStars = {};
  const previousBest = bestStars(key);
  const best = Math.max(previousBest, earned);
  if (best) progress.stars[key] = best;
  let todayBest = null;
  if (daily) {
    const today = todayStr();
    if (!progress.dailyStars[today]) progress.dailyStars[today] = {};
    todayBest = Math.max(progress.dailyStars[today][key] || 0, earned);
    if (todayBest) progress.dailyStars[today][key] = todayBest;
    // Keep only the last 31 days of daily star history.
    for (const d of Object.keys(progress.dailyStars).sort().slice(0, -31))
      delete progress.dailyStars[d];
  }
  await persist();
  renderGameStars();
  return { earned, best, previousBest, isNewBest: earned > previousBest, todayBest };
}
function starHtml(count, { animated = false, small = false } = {}) {
  const n = Math.max(0, Math.min(3, Math.floor(Number(count) || 0)));
  return `<span class="game-stars${small ? " game-stars-small" : ""}" role="img" aria-label="${bn(n)} star পেয়েছো, ৩টার মধ্যে">${[1, 2, 3].map((i) =>
    `<span class="game-star ${i <= n ? "filled" : "empty"}${animated && i <= n ? " pop" : ""}" style="--star-i:${i}" aria-hidden="true">★</span>`).join("")}</span>`;
}
function starMessage(earned) {
  return earned === 3 ? "অসাধারণ! ৩ star-ই পেয়েছো! 🎉"
    : earned === 2 ? "খুব ভালো! আরেকটু হলেই ৩ star ⭐"
    : earned === 1 ? "১ star পেয়েছো — আবার খেললেই আরও star আসবে, তুমি পারবে! 💪"
    : "এবার star আসেনি, কোনো ব্যাপার না — আবার খেলে star জিতে নাও! 💪";
}
function resultStarsHtml(award, score, total) {
  return `<div class="result-stars">
    ${starHtml(award.earned, { animated: true })}
    <p class="result-stars-line"><strong>${bn(award.earned)} star</strong> · ${bn(score)}/${bn(total)} ঠিক
      · সেরা ${starHtml(award.best, { small: true })}${award.isNewBest && award.earned ? " · নতুন সেরা! 🎉" : ""}</p>
    <p class="muted result-stars-msg">${starMessage(award.earned)}</p>
  </div>`;
}
function renderGameStars() {
  if (!progress) return;
  document.querySelectorAll("[data-game-stars]").forEach((el) => {
    // Practice stars are per level; old un-namespaced best still shows.
    const base = el.dataset.gameStars;
    const key = `${base}-${progress.level}`;
    const best = Math.max(bestStars(key), bestStars(base));
    const today = todayStars(key);
    el.innerHTML = `${starHtml(best, { small: true })}<span class="game-stars-note">${progress.level} ${best ? "সেরা" : "star জেতো!"}${today ? ` · আজ ${bn(today)}★` : ""}</span>`;
  });
  document.querySelectorAll("[data-my-stars]").forEach((el) => {
    const kind = el.dataset.myStars.replace("mywords-", "");
    const key = `mywords-${myWordsLevel()}-${kind}`;
    el.innerHTML = starHtml(
      Math.max(bestStars(key), bestStars(el.dataset.myStars)), { small: true });
  });
  const weak = $("weak-stars");
  if (weak) weak.innerHTML = starHtml(
    Math.max(bestStars(`weak-${myWordsLevel()}`), bestStars("weak")),
    { small: true });
}

async function persist() {
  if (!user || !progress || progressOwner !== user.uid) return;
  const uid = user.uid;
  syncWeeklyXp(); // fold any XP gains into this week's total before saving
  // Snapshot: a later account switch must not mutate what is being
  // written into this user's document.
  const snapshot = JSON.parse(JSON.stringify(progress));
  await saveProgress(uid, snapshot);
  scheduleLeaderboardPublish(uid, snapshot);
}

// Single entry point for "this word is learned" (daily marking, Path,
// correct practice answers) so আমার শব্দ + learned date stay truthful.
function markLearned(id) {
  if (!progress.learnedAt || typeof progress.learnedAt !== "object") progress.learnedAt = {};
  const isNew = !progress.learned.includes(id);
  if (isNew) progress.learned.push(id);
  if (!progress.learnedAt[id]) progress.learnedAt[id] = todayStr();
  return isNew;
}
function unmarkLearned(id) {
  progress.learned = progress.learned.filter((x) => x !== id);
  if (progress.learnedAt) delete progress.learnedAt[id];
}

// Run a DOM update without losing the scroll position. Answering,
// submitting or marking learned must stay exactly where the user is;
// only tab changes and entering a new lesson/node scroll to top.
// Replacing focused content otherwise makes the browser jump/clamp.
function preserveScroll(update) {
  const y = window.scrollY;
  const result = update();
  if (window.scrollY !== y) window.scrollTo(0, y);
  return result;
}

// Small floating confirmation (e.g. word added to আমার শব্দ). Fixed
// position, so it never shifts layout or scroll.
let toastTimer = null;
function showToast(message) {
  let el = document.getElementById("app-toast");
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
  void el.offsetWidth; // restart the pop animation on repeat clicks
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
}

// Update a "শিখেছি" button in place. Marking a word must NOT re-render
// the lesson/home list: pathShell() scrolls to top on every render and
// replacing the focused button makes the page jump (AL bug report).
function setLearnButtonState(btn, marked, unmarkedLabel) {
  if (!btn) return;
  btn.textContent = marked ? "শিখেছি ✓" : unmarkedLabel;
  btn.classList.toggle("learned-done", marked);
  btn.setAttribute("aria-pressed", marked ? "true" : "false");
  btn.title = marked ? "আবার চাপ দিলে শেখা বাতিল হবে" : "";
}

// ---------- Display name + time-of-day greeting ----------
// progress.name is saved in the Firestore progress doc (demo: localStorage).
function cleanName(value) {
  return String(value || "").trim().replace(/\s+/g, " ").slice(0, 40);
}
function fallbackName(u) {
  // Privacy: never derive a shown name from the email address.
  return cleanName(u && u.displayName);
}
function displayName() {
  return cleanName(progress && progress.name) || fallbackName(user);
}
function renderHeaderName() {
  const el = $("user-name");
  const username = normalizeUsername(progress && progress.username);
  // Header shows ONLY @username (saves space); name is fallback
  // until a username is chosen.
  if (el) el.textContent = username ? `@${username}`
    : (displayName() || "শিক্ষার্থী");
  const usernameInput = $("settings-username");
  if (usernameInput && document.activeElement !== usernameInput)
    usernameInput.value = username ? "@" + username : "";
  const em = $("settings-email");
  if (em) em.textContent = (user && user.email) || "";
  renderProfileAvatars();
}
// Profile picture: stored as a tiny data URL inside the user's OWN
// progress doc (users/{uid}, owner-only rules + progressOwner guard on
// persist), so it can never show on another account. Client resizes to
// max 128x128 and compresses to roughly <=20KB before saving, so 500
// users' pictures together are only ~10MB of the 1GiB free storage.
const PROFILE_PIC_MAX_CHARS = 40000; // ~30KB data URL hard ceiling
function cleanProfilePic(value) {
  const v = typeof value === "string" ? value : "";
  return v.length <= PROFILE_PIC_MAX_CHARS &&
    /^data:image\/(jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(v) ? v : "";
}
function profilePic() {
  return cleanProfilePic(progress && progress.profilePic);
}
function renderProfileAvatars() {
  const pic = profilePic();
  const initial = (displayName() || "শ").trim().slice(0, 1).toUpperCase();
  document.querySelectorAll("[data-profile-avatar]").forEach((el) => {
    if (pic) {
      el.innerHTML = `<img src="${pic}" alt="">`;
      el.classList.add("has-pic");
    } else {
      el.textContent = initial;
      el.classList.remove("has-pic");
    }
  });
  const removeBtn = $("profile-pic-remove");
  if (removeBtn) removeBtn.classList.toggle("hidden", !pic);
}
const PROFILE_PIC_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];
function validateProfileFile(file) {
  if (!file) return "আগে একটা ছবি বেছে নাও।";
  if (!PROFILE_PIC_TYPES.includes(file.type))
    return "শুধু JPG, PNG, WebP বা GIF ছবি দেওয়া যাবে।";
  if (file.size > 10 * 1024 * 1024)
    return "ছবিটা অনেক বড়। একটু ছোট ছবি দাও।";
  return "";
}
// Center-crop to a square, shrink to 128x128, compress until small.
async function compressProfilePic(file, crop) {
  let bitmap = null, objectUrl = "";
  try {
    if (window.createImageBitmap) {
      try { bitmap = await createImageBitmap(file); } catch (e) { bitmap = null; }
    }
    if (!bitmap) {
      objectUrl = URL.createObjectURL(file);
      bitmap = await new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => reject(new Error("bad image"));
        img.src = objectUrl;
      });
    }
    const srcW = bitmap.width || bitmap.naturalWidth;
    const srcH = bitmap.height || bitmap.naturalHeight;
    if (!srcW || !srcH) throw new Error("bad image");
    let side = Math.min(srcW, srcH);
    let sx = (srcW - side) / 2, sy = (srcH - side) / 2;
    if (crop && crop.side > 0) {
      side = Math.min(crop.side, srcW, srcH);
      sx = Math.min(Math.max(crop.sx || 0, 0), srcW - side);
      sy = Math.min(Math.max(crop.sy || 0, 0), srcH - side);
    }
    for (const [size, quality] of [[128, .82], [128, .68], [96, .68], [96, .55], [72, .55]]) {
      const canvas = document.createElement("canvas");
      canvas.width = size; canvas.height = size;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("no canvas");
      ctx.drawImage(bitmap, sx, sy, side, side, 0, 0, size, size);
      for (const type of ["image/webp", "image/jpeg"]) {
        const url = canvas.toDataURL(type, quality);
        // Safari may silently return PNG for webp — only accept our types.
        if (url.startsWith(`data:${type};base64,`) &&
            url.length <= 28000 && cleanProfilePic(url)) return url;
      }
    }
    throw new Error("too big");
  } finally {
    if (objectUrl) URL.revokeObjectURL(objectUrl);
    if (bitmap && bitmap.close) bitmap.close();
  }
}

// ---------- Profile picture crop/adjust ----------
// After picking a file: circular preview, drag to position (pointer
// events, so mouse + touch both work), zoom slider, save/cancel.
// Save feeds the chosen square into compressProfilePic (128px).
let cropState = null;
function cropLayout() {
  if (!cropState) return;
  const V = cropState.view;
  const scale = (V / Math.min(cropState.w, cropState.h)) * cropState.zoom;
  cropState.scale = scale;
  const dw = cropState.w * scale, dh = cropState.h * scale;
  cropState.x = Math.min(0, Math.max(V - dw, cropState.x));
  cropState.y = Math.min(0, Math.max(V - dh, cropState.y));
  const img = $("crop-img");
  if (img) {
    img.style.width = dw + "px";
    img.style.height = dh + "px";
    img.style.transform = `translate(${cropState.x}px, ${cropState.y}px)`;
  }
}
function closeCropModal() {
  const modal = $("crop-modal");
  if (modal) modal.classList.add("hidden");
  if (cropState && cropState.url) URL.revokeObjectURL(cropState.url);
  cropState = null;
  const input = $("profile-pic-input");
  if (input) input.value = "";
}
async function openCropModal(file, owner) {
  const url = URL.createObjectURL(file);
  const img = await new Promise((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error("bad image"));
    el.src = url;
  }).catch((e) => { URL.revokeObjectURL(url); throw e; });
  const viewport = $("crop-viewport");
  const view = viewport ? viewport.clientWidth || 260 : 260;
  cropState = { file, owner, url, w: img.naturalWidth, h: img.naturalHeight,
    view, zoom: 1, x: 0, y: 0, scale: 1 };
  const scale = view / Math.min(cropState.w, cropState.h);
  cropState.x = (view - cropState.w * scale) / 2;
  cropState.y = (view - cropState.h * scale) / 2;
  const preview = $("crop-img");
  if (preview) preview.src = url;
  const zoom = $("crop-zoom");
  if (zoom) zoom.value = "1";
  const modal = $("crop-modal");
  if (modal) modal.classList.remove("hidden");
  cropLayout();
  const saveBtn = $("crop-save");
  if (saveBtn) saveBtn.focus({ preventScroll: true });
}
function wireCropModal() {
  const modal = $("crop-modal");
  if (!modal || modal.dataset.wired) return;
  modal.dataset.wired = "1";
  modal.querySelectorAll("[data-crop-cancel]").forEach((el) =>
    el.addEventListener("click", closeCropModal));
  const viewport = $("crop-viewport");
  let drag = null;
  if (viewport) {
    viewport.addEventListener("pointerdown", (e) => {
      if (!cropState) return;
      drag = { id: e.pointerId, startX: e.clientX, startY: e.clientY,
        x: cropState.x, y: cropState.y };
      try { viewport.setPointerCapture(e.pointerId); } catch (err) {}
      e.preventDefault();
    });
    viewport.addEventListener("pointermove", (e) => {
      if (!drag || !cropState || e.pointerId !== drag.id) return;
      cropState.x = drag.x + (e.clientX - drag.startX);
      cropState.y = drag.y + (e.clientY - drag.startY);
      cropLayout();
    });
    const endDrag = (e) => { if (drag && e.pointerId === drag.id) drag = null; };
    viewport.addEventListener("pointerup", endDrag);
    viewport.addEventListener("pointercancel", endDrag);
  }
  const zoom = $("crop-zoom");
  if (zoom) zoom.addEventListener("input", () => {
    if (!cropState) return;
    const oldScale = cropState.scale || 1;
    cropState.zoom = Math.min(3, Math.max(1, Number(zoom.value) || 1));
    // Keep the centre of the circle fixed while zooming.
    const newScale = (cropState.view /
      Math.min(cropState.w, cropState.h)) * cropState.zoom;
    const cx = (cropState.view / 2 - cropState.x) / oldScale;
    const cy = (cropState.view / 2 - cropState.y) / oldScale;
    cropState.x = cropState.view / 2 - cx * newScale;
    cropState.y = cropState.view / 2 - cy * newScale;
    cropLayout();
  });
  const saveBtn = $("crop-save");
  if (saveBtn) saveBtn.addEventListener("click", async () => {
    if (!cropState) return;
    const { file, owner } = cropState;
    const crop = { sx: -cropState.x / cropState.scale,
      sy: -cropState.y / cropState.scale,
      side: cropState.view / cropState.scale };
    const msg = $("profile-pic-msg");
    saveBtn.disabled = true;
    try {
      const dataUrl = await compressProfilePic(file, crop);
      if (!user || user.uid !== owner || progressOwner !== owner || !progress) {
        closeCropModal(); return;
      }
      progress.profilePic = dataUrl;
      await persist();
      renderProfileAvatars();
      closeCropModal();
      if (msg) { msg.className = "msg ok"; msg.textContent = "হয়ে গেছে! Profile picture save হয়েছে। 📷"; }
    } catch (e) {
      closeCropModal();
      if (msg) { msg.className = "msg error"; msg.textContent = "এই ছবিটা পড়া গেল না। অন্য একটা ছবি দিয়ে চেষ্টা করো।"; }
    } finally {
      saveBtn.disabled = false;
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && cropState) closeCropModal();
  });
}

function firstName() {
  return displayName().split(" ")[0] || "";
}
function greetingWord(hour = new Date().getHours()) {
  if (hour >= 5 && hour < 11) return "Guten Morgen";
  if (hour >= 11 && hour < 18) return "Guten Tag";
  if (hour >= 18 && hour < 23) return "Guten Abend";
  return "Hallo";
}
function greetingEmoji(hour = new Date().getHours()) {
  if (hour >= 5 && hour < 11) return "☀️";
  if (hour >= 11 && hour < 18) return "👋";
  return "🌙";
}

function touchStreak() {
  const today = todayStr();
  if (progress.lastActive === today) return false;
  const yesterday = new Date(Date.now() - 86400000);
  const yStr = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, "0")}-${String(yesterday.getDate()).padStart(2, "0")}`;
  progress.streak = progress.lastActive === yStr ? progress.streak + 1 : 1;
  progress.lastActive = today;
  return true; // streak just advanced (new day)
}

// ---------- Kapitel (book chapter) word order ----------
// Alamin: daily vocabulary must follow the book — Kapitel 1 -> 12 in
// sequence per level, so the first 100-200 A2 words are the early
// chapters, never Kapitel 8/9 jumping in. The assignment is the same
// one the Learning Path uses (course topics + maxWords caps, remainder
// flows to later Kapitel listing the same topic); within a Kapitel the
// words keep their lesson/topic order (the order lessons slice them).
const PATH_BASICS = new Set((
  "rot blau grün gelb schwarz weiß wer was wo wann warum wie " +
  "eins zwei drei vier fünf sechs sieben acht neun zehn zwanzig hundert").split(" "));
// Each level has its OWN serial course (A1 Netzwerk sequence, A2 and B1
// their own units/grammar) — only the stage engine is shared.
const CURRICULA = { A1: COURSE, A2: COURSE_A2, B1: COURSE_B1 };
const chapterAssignmentCache = {};
function chapterAssignment(level) {
  if (chapterAssignmentCache[level]) return chapterAssignmentCache[level];
  const defs = CURRICULA[level] || COURSE;
  const levelWords = WORDS.filter((w) => w.level === level);
  const assigned = new Set();
  const chapters = defs.map((def) => {
    let words = levelWords.filter((w) => {
      if (assigned.has(w.id) || !def.topics.includes(w.topic)) return false;
      if (def.basicsOnly && !PATH_BASICS.has(w.word)) return false;
      if (def.restOnly && PATH_BASICS.has(w.word)) return false;
      return true;
    });
    if (def.maxWords) words = words.slice(0, def.maxWords);
    words.forEach((w) => assigned.add(w.id));
    return { def, words };
  });
  // Words added later that no Kapitel took (new topic, or every Kapitel
  // listing their topic already hit its cap): put them at the end of
  // the last Kapitel that lists their topic, else at the end of
  // Kapitel 12 — never lost, never jumping ahead of their chapter.
  let fallbackCount = 0;
  for (const w of levelWords) {
    if (assigned.has(w.id)) continue;
    fallbackCount += 1;
    let idx = -1;
    defs.forEach((def, i) => { if (def.topics.includes(w.topic)) idx = i; });
    if (idx < 0) idx = chapters.length - 1;
    chapters[idx].words.push(w);
    assigned.add(w.id);
  }
  const ordered = chapters.flatMap((c) => c.words);
  const kapitelById = new Map();
  chapters.forEach((c, i) =>
    c.words.forEach((w) => kapitelById.set(w.id, i + 1)));
  const result = { chapters, ordered, kapitelById, fallbackCount };
  chapterAssignmentCache[level] = result;
  return result;
}
// Unlearned words of a level in strict Kapitel order (stable), minus
// any excluded ids (already in today's set). This is the ONLY pool
// daily sets, next batches and resize additions draw from.
function chapterOrderedPool(level, excludeIds = []) {
  const exclude = excludeIds instanceof Set ? excludeIds : new Set(excludeIds);
  return chapterAssignment(level).ordered.filter((w) =>
    !progress.learned.includes(w.id) && !exclude.has(w.id));
}
function kapitelOf(w) {
  return w ? chapterAssignment(w.level).kapitelById.get(w.id) || null : null;
}
function kapitelChip(w) {
  const k = kapitelOf(w);
  return k ? `<span class="kapitel-chip">Kapitel ${k}</span> ` : "";
}

// ---------- Today's sets (per level) ----------
// A1 revision and A2 new words run side by side: each level keeps its
// own set for today, switching level never loses the other level's set.
// After the target is fulfilled, "আরও শব্দ নাও" adds another batch of
// new words the same day, as many times as the user wants. New sets and
// batches always continue in Kapitel 1 -> 12 order (chapterOrderedPool).
function dailyTargetFor(level = progress.level) {
  return (progress.dailyTargets && progress.dailyTargets[level]) ||
    progress.dailyTarget || 10;
}
function syncLegacyToday() {
  const entry = progress.todayByLevel && progress.todayByLevel[progress.level];
  progress.today = entry ? { date: entry.date, ids: [...entry.ids] } : null;
}
function freshDaySet(level) {
  const pool = chapterOrderedPool(level);
  const ids = pool.slice(0, dailyTargetFor(level)).map((w) => w.id);
  return { date: todayStr(), ids, batches: ids.length ? [{ ids: [...ids] }] : [] };
}
function ensureTodaySet(level = progress.level) {
  if (!progress.todayByLevel || typeof progress.todayByLevel !== "object")
    progress.todayByLevel = {};
  const entry = progress.todayByLevel[level];
  if (entry && entry.date === todayStr() && Array.isArray(entry.ids) &&
      entry.ids.every((id) => wordById(id) && wordById(id).level === level)) {
    // A set already started today is never reshuffled. A set generated
    // before Kapitel ordering existed but not started yet (nothing
    // learned, still one batch) is quietly regenerated in Kapitel
    // order at the same size, so today already follows the book.
    const batches = entry.batches && entry.batches.length
      ? entry.batches : (entry.ids.length ? [{ ids: entry.ids }] : []);
    const started = entry.ids.some((id) => progress.learned.includes(id));
    if (!started && batches.length <= 1 && entry.ids.length) {
      const ids = chapterOrderedPool(level)
        .slice(0, entry.ids.length).map((w) => w.id);
      if (ids.length === entry.ids.length &&
          ids.some((id, i) => id !== entry.ids[i])) {
        entry.ids = ids;
        entry.batches = [{ ids: [...ids] }];
        if (level === progress.level) syncLegacyToday();
        persist();
        return entry;
      }
    }
    if (level === progress.level) syncLegacyToday();
    return entry;
  }
  const fresh = freshDaySet(level);
  progress.todayByLevel[level] = fresh;
  if (level === progress.level) syncLegacyToday();
  persist();
  return fresh;
}
function todayState(level = progress.level) {
  const entry = ensureTodaySet(level);
  const batches = entry.batches && entry.batches.length
    ? entry.batches : (entry.ids.length ? [{ ids: entry.ids }] : []);
  const currentBatch = batches[batches.length - 1] || { ids: [] };
  const done = entry.ids.filter((id) => progress.learned.includes(id)).length;
  const batchDone = currentBatch.ids.filter(
    (id) => progress.learned.includes(id)).length;
  const remaining = WORDS.filter((w) => w.level === level &&
    !progress.learned.includes(w.id) && !entry.ids.includes(w.id)).length;
  return { entry, batches, currentBatch, done, batchDone,
    batchComplete: currentBatch.ids.length > 0 &&
      batchDone >= currentBatch.ids.length,
    remaining };
}
// Per-level personal data: learned/weak belong to the word's own level,
// so A2 words never inflate the A1 count (and vice versa). Overall
// totals are the sum, shown separately.
function levelStats(level) {
  const learned = progress.learned.filter(
    (id) => wordById(id) && wordById(id).level === level).length +
    (progress.savedAiWords || []).filter((w) => w.level === level).length;
  const weak = Object.keys(progress.weak).filter(
    (id) => wordById(id) && wordById(id).level === level).length;
  const total = WORDS.filter((w) => w.level === level).length;
  const entry = progress.todayByLevel && progress.todayByLevel[level];
  const isToday = entry && entry.date === todayStr();
  return { level, learned, weak, total,
    pct: total ? Math.round((learned / total) * 100) : 0,
    target: dailyTargetFor(level),
    todayDone: isToday
      ? entry.ids.filter((id) => progress.learned.includes(id)).length : 0,
    todayTotal: isToday ? entry.ids.length : 0 };
}
function renderHomeLevelCounts() {
  const el = $("stat-level-counts");
  if (!el || !progress) return;
  const st = levelStats(progress.level);
  el.textContent = `${progress.level}: ${bn(st.learned)}টা শেখা · ${bn(st.weak)}টা weak · সব level মিলিয়ে ${bn(progress.learned.length)}টা`;
}
// Add another batch of new words today (target already fulfilled).
// Never repeats learned or already-taken-today words.
async function addNextBatch(level, amount) {
  const n = validCustomTarget(amount) || dailyTargetFor(level);
  const state = todayState(level);
  if (!state.batchComplete) return 0;
  const pool = chapterOrderedPool(level, state.entry.ids);
  const ids = pool.slice(0, n).map((w) => w.id);
  if (!ids.length) return 0;
  state.entry.batches.push({ ids });
  state.entry.ids = [...state.entry.ids, ...ids];
  if (level === progress.level) syncLegacyToday();
  touchStreak();
  await persist();
  return ids.length;
}
// Changing a level's daily amount applies to today's set right away
// (Alamin bug report: A2/B1 showed no amount selector until the target
// was finished). Not started yet -> set becomes exactly n words.
// In progress -> learned words always stay; unlearned words are added
// or trimmed to reach n (never below the already-learned count).
// Once extra batches exist, today's total is left alone and the new
// amount applies from tomorrow / the next fresh set.
function resizeTodaySetForTarget(level, n) {
  const entry = progress.todayByLevel && progress.todayByLevel[level];
  if (!entry || entry.date !== todayStr() || !Array.isArray(entry.ids))
    return null; // no set today yet: freshDaySet will use the new target
  const batches = entry.batches && entry.batches.length
    ? entry.batches : (entry.ids.length ? [{ ids: entry.ids }] : []);
  if (batches.length > 1) return entry.ids.length;
  const learnedIds = entry.ids.filter((id) => progress.learned.includes(id));
  let ids;
  if (n > entry.ids.length) {
    const pool = chapterOrderedPool(level, entry.ids);
    ids = [...entry.ids,
      ...pool.slice(0, n - entry.ids.length).map((w) => w.id)];
  } else {
    let unlearnedSlots = Math.max(0, n - learnedIds.length);
    ids = entry.ids.filter((id) => {
      if (progress.learned.includes(id)) return true;
      if (unlearnedSlots > 0) { unlearnedSlots -= 1; return true; }
      return false;
    });
  }
  entry.ids = ids;
  entry.batches = ids.length ? [{ ids: [...ids] }] : [];
  if (level === progress.level) syncLegacyToday();
  return ids.length;
}
// Beginner reminder for A2/B1 (Alamin): warn only when the previous
// level is not finished yet. Finished = learned >= 90% of that level's
// words, or the account has already reached/passed the target level
// (progress.highestLevel). Reminder only — entering is always allowed.
function levelIndexOf(id) {
  return LEVELS.findIndex((l) => l.id === id);
}
function previousLevelUnfinished(level) {
  const idx = levelIndexOf(level);
  if (idx <= 0) return null;
  if (levelIndexOf(progress.highestLevel || progress.level) >= idx)
    return null; // already reached/passed this level: no warning
  const prev = LEVELS[idx - 1].id;
  const st = levelStats(prev);
  if (st.total && st.learned / st.total >= 0.9) return null;
  return { prev, learned: st.learned, total: st.total, pct: st.pct };
}
function confirmLevelReminder(level, info) {
  return new Promise((resolve) => {
    if (document.querySelector(".level-reminder-overlay")) {
      resolve(false);
      return;
    }
    const overlay = document.createElement("div");
    overlay.className = "ask-overlay pw-overlay level-reminder-overlay";
    overlay.innerHTML = `
      <div class="ask-sheet pw-sheet" role="dialog" aria-modal="true"
        aria-label="${level} নতুনদের জন্য recommended না">
        <h2 class="pw-title">⚠️ ${level} নতুনদের জন্য recommended না</h2>
        <p class="pw-text">তোমার ${info.prev} এখনো শেষ হয়নি — ${bn(info.learned)}/${bn(info.total)}টা শব্দ শেখা হয়েছে (${bn(info.pct)}%)।
          ধাপে ধাপে ${info.prev} শেষ করে ${level}-এ গেলেই সবচেয়ে ভালো শেখা হবে।
          তবু চাইলে এখনই ${level}-এ যেতে পারো, কোনো বাধা নেই।</p>
        <button class="btn btn-primary btn-wide level-reminder-continue" type="button">তবু ${level}-এ যাও →</button>
        <button class="btn btn-ghost btn-wide pw-skip level-reminder-cancel" type="button">না, ${info.prev}-তেই থাকি</button>
      </div>`;
    document.body.appendChild(overlay);
    const finish = (ok) => {
      document.removeEventListener("keydown", onKey);
      overlay.remove();
      resolve(ok);
    };
    const onKey = (e) => { if (e.key === "Escape") finish(false); };
    document.addEventListener("keydown", onKey);
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) finish(false);
    });
    overlay.querySelector(".level-reminder-continue")
      .addEventListener("click", () => finish(true));
    const cancelBtn = overlay.querySelector(".level-reminder-cancel");
    cancelBtn.addEventListener("click", () => finish(false));
    cancelBtn.focus();
  });
}
async function switchDailyLevel(level) {
  if (!LEVELS.some((l) => l.id === level && l.available)) return false;
  if (level !== progress.level) {
    const unfinished = previousLevelUnfinished(level);
    if (unfinished && !(await confirmLevelReminder(level, unfinished)))
      return false; // stayed on the previous level
  }
  if (activeGame) exitGame();
  progress.level = level;
  if (levelIndexOf(level) > levelIndexOf(progress.highestLevel || "A1"))
    progress.highestLevel = level;
  progress.dailyTarget = dailyTargetFor(level);
  ensureTodaySet(level);
  syncLegacyToday();
  await persist();
  preserveScroll(() => renderAll());
  showToast(`${level}-এর আজকের শব্দ দেখাচ্ছি 📚`);
  return true;
}

// Level selector + next-batch panel, shown on Home and Practice.
const batchAmountChoice = {}; // source -> chosen amount
function dailyControlsHtml(source) {
  const level = progress.level;
  const state = todayState(level);
  const chosen = batchAmountChoice[source] || dailyTargetFor(level);
  const levelBtns = LEVELS.filter((l) => l.available).map((l) => {
    const entry = progress.todayByLevel && progress.todayByLevel[l.id];
    const isToday = entry && entry.date === todayStr();
    const done = isToday
      ? entry.ids.filter((id) => progress.learned.includes(id)).length : 0;
    const label = isToday && entry.ids.length
      ? `আজ ${bn(done)}/${bn(entry.ids.length)}`
      : "শুরু করো";
    return `<button class="grammar-level-btn daily-level-btn${l.id === level ? " active" : ""}"
      data-daily-level="${l.id}" type="button" aria-pressed="${l.id === level}">
      ${l.id}<span class="grammar-level-count">${label}</span></button>`;
  }).join("");
  // Daily amount selector: always visible for the active level (A1/A2/B1
  // alike), not only after the target is finished. Picking an amount
  // sets that level's daily target and resizes today's set immediately.
  const curTarget = dailyTargetFor(level);
  const amountHtml = `<div class="daily-amount-box">
      <p class="next-batch-title">${level}-এ আজ কয়টা শব্দ শিখবে? <span class="muted">(এখন ${bn(curTarget)}টা)</span></p>
      <div class="next-batch-row" role="group" aria-label="${level} আজ কয়টা শব্দ">
        ${[5, 10, 15, 20].map((n) => `<button class="option daily-amount${curTarget === n ? " selected" : ""}"
          data-daily-amount="${n}" type="button" aria-pressed="${curTarget === n}">${bn(n)}টা</button>`).join("")}
        <input class="next-batch-custom daily-amount-custom" type="number" min="1" max="100"
          placeholder="নিজের সংখ্যা" aria-label="${level}-এর জন্য নিজের মতো সংখ্যা (১–১০০)"
          value="${[5, 10, 15, 20].includes(curTarget) ? "" : curTarget}">
        <button class="btn btn-ghost daily-amount-custom-btn" data-daily-amount-custom
          type="button">এই সংখ্যাটাই নাও</button>
      </div>
      <p class="muted next-batch-note">সংখ্যা বদলালেই আজকের ${level} set সাথে সাথে বদলে যাবে; শেখা শব্দ বাদ যাবে না। অন্য level-এর হিসাব বদলাবে না।</p>
    </div>`;
  let batchHtml = "";
  if (state.batchComplete && state.remaining > 0) {
    batchHtml = `<div class="next-batch-box">
      <p class="next-batch-title">🎉 আজকের ${level} target শেষ! আরও শিখতে চাইলে নতুন batch নাও:</p>
      <div class="next-batch-row" role="group" aria-label="কয়টা নতুন শব্দ নেবে">
        ${[5, 10, 15, 20].map((n) => `<button class="option next-batch-amount${chosen === n ? " selected" : ""}"
          data-batch-amount="${n}" type="button">${bn(n)}টা</button>`).join("")}
        <input class="next-batch-custom" type="number" min="1" max="100"
          placeholder="নিজের সংখ্যা" aria-label="নিজের মতো সংখ্যা (১–১০০)"
          value="${[5, 10, 15, 20].includes(chosen) ? "" : chosen}">
      </div>
      <button class="btn btn-primary next-batch-btn" data-next-batch type="button">
        আরও শব্দ নাও / next batch →</button>
      <p class="muted next-batch-note">${level}-এ আরও ${bn(state.remaining)}টা নতুন শব্দ বাকি আছে। যতবার খুশি batch নেওয়া যাবে।</p>
    </div>`;
  } else if (state.batchComplete) {
    batchHtml = `<p class="muted next-batch-note">🎉 ${level}-এর সব নতুন শব্দ শেষ! এখন revision practice করো।</p>`;
  } else if (state.entry.ids.length) {
    batchHtml = `<p class="muted next-batch-note">Target শেষ হলেই এখান থেকে আরও শব্দের next batch নেওয়া যাবে।</p>`;
  }
  return `<div class="daily-controls-card">
    <p class="daily-controls-title">আজ কোন level-এর শব্দ শিখবে?</p>
    <div class="grammar-levels daily-levels" role="group" aria-label="আজকের শব্দের level">${levelBtns}</div>
    <p class="muted daily-controls-note">প্রতিটা level-এর আজকের set আলাদা — A1 শেষ করে A2-তে গেলেও A1-এর set হারাবে না, আবার ফিরে আসা যাবে। Practice-এ শুধু বেছে নেওয়া level-এর শব্দই আসবে।</p>
    <p class="muted daily-controls-note">📖 শব্দগুলো বইয়ের Kapitel ১ থেকে ১২ order-এ আসে — আগে শুরুর Kapitel শেষ, তারপর পরেরটা।</p>
    <p class="muted daily-controls-note">Daily target: ${LEVELS.filter((l) => l.available).map((l) => `${l.id} ${bn(dailyTargetFor(l.id))}টা`).join(" · ")} — নিচে থেকেই বদলানো যাবে, Settings-এও আছে।</p>
    <p class="muted daily-controls-note">💡 A2/B1 set যারা ওই level-এ পৌঁছেছে/advanced তাদের জন্য; beginner হলে normal A1 process-টাই recommended।</p>
    ${amountHtml}
    ${batchHtml}
  </div>`;
}
function renderDailyControls() {
  if (!progress || !progress.setupDone) return;
  for (const [id, source] of [["daily-controls-home", "home"],
                              ["daily-controls-practice", "practice"]]) {
    const box = $(id);
    if (!box) continue;
    box.innerHTML = dailyControlsHtml(source);
    box.querySelectorAll("[data-daily-level]").forEach((b) =>
      b.addEventListener("click", () => {
        if (b.dataset.dailyLevel !== progress.level)
          switchDailyLevel(b.dataset.dailyLevel);
      }));
    box.querySelectorAll("[data-daily-amount]").forEach((b) =>
      b.addEventListener("click", () =>
        setDailyTarget(progress.level, Number(b.dataset.dailyAmount))));
    const amountCustom = box.querySelector(".daily-amount-custom");
    const amountCustomBtn = box.querySelector("[data-daily-amount-custom]");
    const applyAmountCustom = () => {
      const n = validCustomTarget(amountCustom && amountCustom.value);
      if (!n) { if (amountCustom) amountCustom.focus(); return; }
      setDailyTarget(progress.level, n);
    };
    if (amountCustomBtn)
      amountCustomBtn.addEventListener("click", applyAmountCustom);
    if (amountCustom) amountCustom.addEventListener("keydown", (e) => {
      if (e.key === "Enter") applyAmountCustom();
    });
    box.querySelectorAll("[data-batch-amount]").forEach((b) =>
      b.addEventListener("click", () => {
        batchAmountChoice[source] = Number(b.dataset.batchAmount);
        renderDailyControls();
      }));
    const custom = box.querySelector(".next-batch-custom");
    if (custom) custom.addEventListener("change", () => {
      const n = validCustomTarget(custom.value);
      if (n) { batchAmountChoice[source] = n; renderDailyControls(); }
    });
    const nextBtn = box.querySelector("[data-next-batch]");
    if (nextBtn) nextBtn.addEventListener("click", async () => {
      const customN = custom ? validCustomTarget(custom.value) : null;
      const amount = customN || batchAmountChoice[source] ||
        dailyTargetFor(progress.level);
      nextBtn.disabled = true;
      const added = await addNextBatch(progress.level, amount);
      if (added) {
        sfx.goal();
        showToast(`নতুন ${bn(added)}টা ${progress.level} শব্দ যোগ হয়েছে! 📚`);
        preserveScroll(() => { renderHome(); renderProgress(); });
        if (source === "practice") {
          const area = $("game-area");
          if (area) area.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" });
        }
      } else {
        nextBtn.disabled = false;
        showToast("আর নতুন শব্দ বাকি নেই এই level-এ।");
        renderDailyControls();
      }
    });
  }
}

// ---------- Views + smooth tab transitions ----------
// The active pill in both navs (desktop .tabs, mobile .bottom-nav) is a
// sliding .tab-indicator element. Page content does NOT slide left/right
// (AL request): on every tab change each card/object gently fades in
// while rising up, staggered one after another. Header/bottom nav are
// outside the tab pages and never move. Reduced-motion: instant.
const TAB_ORDER = ["home", "path", "practice", "library", "grammar", "progress", "settings"];
let currentTab = TAB_ORDER.includes(location.hash.replace("#", ""))
  ? location.hash.replace("#", "") : "home";

function navBars() {
  return [document.querySelector(".tabs"), document.querySelector(".bottom-nav")].filter(Boolean);
}

function ensureIndicators() {
  for (const nav of navBars()) {
    if (!nav.querySelector(".tab-indicator")) {
      const pill = document.createElement("span");
      pill.className = "tab-indicator";
      pill.setAttribute("aria-hidden", "true");
      nav.prepend(pill);
    }
  }
}

// Move each nav's pill under its active tab. animate=false snaps (initial
// placement, resize, orientation change, first reveal) with no jump/slide.
function positionIndicators(animate) {
  ensureIndicators();
  for (const nav of navBars()) {
    const pill = nav.querySelector(".tab-indicator");
    const active = nav.querySelector(".tab.active");
    if (!pill || !active || !nav.offsetWidth || !active.offsetWidth) continue; // hidden nav
    if (!animate || reducedMotion()) pill.classList.add("no-anim");
    pill.style.width = `${active.offsetWidth}px`;
    pill.style.transform = `translateX(${active.offsetLeft}px)`;
    nav.classList.add("has-indicator");
    if (pill.classList.contains("no-anim")) {
      void pill.offsetWidth; // commit the snapped position before re-enabling
      pill.classList.remove("no-anim");
    }
  }
}

function animateIn(el, cls) {
  if (!el || reducedMotion()) return;
  el.classList.remove("view-enter", "content-swap");
  void el.offsetWidth; // restart the animation
  el.classList.add(cls);
  el.addEventListener("animationend", () => el.classList.remove(cls), { once: true });
}

// Staggered fade-up: every top-level object in the page (hero, stat
// cards, sections...) fades in while rising ~14px, one after another
// with a small cascade delay. Grid wrappers expand to their cards so
// each card animates separately. Re-triggers on every tab change.
const STAGGER_EXPAND = ["home-cards", "dash-stats", "quick-tiles", "practice-grid", "stat-grid", "library-levels"];
function staggerIn(page) {
  if (!page || reducedMotion()) return;
  const targets = [];
  for (const child of page.children) {
    if (child.classList.contains("hidden")) continue;
    if (STAGGER_EXPAND.some((c) => child.classList.contains(c)) && child.children.length) {
      targets.push(...child.children);
    } else targets.push(child);
  }
  targets.forEach((el, i) => el.style.setProperty("--i", Math.min(i, 10)));
  page.classList.remove("page-stagger");
  void page.offsetWidth; // restart cascade
  page.classList.add("page-stagger");
  clearTimeout(page._staggerTimer);
  page._staggerTimer = setTimeout(() => page.classList.remove("page-stagger"), 450 + 10 * 55 + 80);
}

// Single place that switches tabs: sliding pill + staggered fade-up.
// Page DOM/state is untouched, so games survive.
function switchTab(name) {
  const changed = name !== currentTab;
  currentTab = name;
  if (location.hash !== "#" + name)
    history.replaceState(null, "", "#" + name);
  document.querySelectorAll(".tab").forEach((t) =>
    t.classList.toggle("active", t.dataset.tab === name));
  document.querySelectorAll(".tab-page").forEach((p) =>
    p.classList.toggle("hidden", p.id !== "tab-" + name));
  positionIndicators(true);
  // Compact game chrome (hidden demo banner) only on the Practice tab.
  document.body.classList.toggle("game-active", name === "practice" && Boolean(activeGame));
  if (name === "path") renderPath();
  if (name === "grammar") renderGrammar();
  // Instant scroll reset on tab change: without it, switching to a
  // shorter page clamps the scroll position, mobile browser chrome
  // resizes the visual viewport, and the fixed bottom nav visibly
  // drops for ~1s (AL report, forward navigation only).
  if (changed) window.scrollTo(0, 0);
  if (changed) staggerIn($("tab-" + name));
}

let indicatorResizeQueued = false;
window.addEventListener("resize", () => {
  if (indicatorResizeQueued) return;
  indicatorResizeQueued = true;
  requestAnimationFrame(() => { indicatorResizeQueued = false; positionIndicators(false); });
});
window.addEventListener("orientationchange", () =>
  setTimeout(() => positionIndicators(false), 60));
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(() => positionIndicators(false));
}

// Fade out the inline boot loading screen (index.html) once boot has
// decided which view to show. Idempotent; the inline script also has
// an 8s safety timeout if auth is slow.
function hideBootLoader() {
  if (typeof window.__hideBootLoader === "function") window.__hideBootLoader();
}

function show(viewId) {
  const already = !$(viewId).classList.contains("hidden");
  hideBootLoader();
  for (const id of ["auth-view", "setup-view", "app-view"]) {
    $(id).classList.toggle("hidden", id !== viewId);
  }
  if (!already) animateIn($(viewId), "view-enter");
  if (viewId === "app-view") {
    document.querySelectorAll(".tab").forEach((t) =>
      t.classList.toggle("active", t.dataset.tab === currentTab));
    document.querySelectorAll(".tab-page").forEach((pg) =>
      pg.classList.toggle("hidden", pg.id !== "tab-" + currentTab));
    if (currentTab === "path") renderPath();
    if (currentTab === "grammar") renderGrammar();
    // Navs were display:none until now; place pills without sliding.
    requestAnimationFrame(() => positionIndicators(false));
    if (!already) staggerIn($("tab-" + currentTab));
  }
}

function articleChip(w) {
  return w.article ? `<span class="art ${w.article}">${w.article}</span> ` : "";
}

// Small "Ask Tia" pill, top-right corner of word/learn cards (AL request:
// replaces the big "Tia-কে জিজ্ঞেস করো" button, mobile + desktop).
function askTiaPill(w, source) {
  return `<button class="ask-tia-pill" data-ask-word="${w.id}" data-ask-source="${source}" type="button" title="Tia-কে জিজ্ঞেস করো" aria-label="Ask Tia about ${esc(w.word)}"><img src="${TIA_ASSETS.logo}" alt="" aria-hidden="true">Ask Tia</button>`;
}

// Pronunciation speaker buttons. Playback is stored/server German audio
// via /api/pronounce (js/pronounce.js delegated handler) — never the
// device voice. Nouns speak article + word so the article is learned
// with the sound; the small "বাক্য" pill speaks the example sentence.
function spokenWord(w, includeArticle = true) {
  return includeArticle && w.article ? `${w.article} ${w.word}` : w.word;
}
function speakBtn(text, label = "উচ্চারণ শোনো", attrs = "") {
  if (!text) return "";
  return `<button class="speak-btn" data-speak-text="${esc(text)}" ${attrs} type="button" title="${esc(label)}" aria-label="${esc(label)}: ${esc(text)}"><span aria-hidden="true">🔊</span></button>`;
}
function speakSentenceBtn(text, attrs = "") {
  if (!text) return "";
  return `<button class="speak-btn speak-btn-sentence" data-speak-text="${esc(text)}" ${attrs} type="button" title="বাক্যটা শোনো" aria-label="বাক্যটা শোনো: ${esc(text)}"><span aria-hidden="true">🔊</span> বাক্য</button>`;
}
function speakBtns(wordText, exampleText, attrs = "") {
  return `<span class="speak-btns">${speakBtn(wordText, "উচ্চারণ শোনো", attrs)}${speakSentenceBtn(exampleText, attrs)}</span>`;
}
function speakWordBtns(w, { article = true, sentence = true, attrs = "" } = {}) {
  return speakBtns(spokenWord(w, article), sentence ? w.example : "", attrs);
}

// Multi-meaning words carry examples: [{sense, de, bn}] — one example
// per sense. Single-meaning words keep example/exampleBn (backward compat).
function wordExamples(w) {
  if (w && Array.isArray(w.examples) && w.examples.length) return w.examples;
  return w && w.example ? [{ sense: "", de: w.example, bn: w.exampleBn || "" }] : [];
}
function examplesHtml(w, cls = "word-example") {
  const exs = wordExamples(w);
  if (!exs.length) return "";
  const multi = exs.length > 1;
  return `<div class="${cls}${multi ? " multi-examples" : ""}">` + exs.map((ex) => `
    <div class="example-row">
      ${multi && ex.sense ? `<span class="sense-label">${esc(ex.sense)}</span>` : ""}
      <span class="de">${esc(ex.de)}</span> ${speakBtn(ex.de, "বাক্যটা শোনো")}<br>
      <span class="bn">${esc(ex.bn)}</span>
    </div>`).join("") + `</div>`;
}

// English gloss, small beside the Bengali meaning (searchable too).
function englishHtml(w) {
  return w && w.english
    ? `<span class="word-english" lang="en">${esc(w.english)}</span>` : "";
}

// Top-right card cluster: 🔊 word, 🔊 বাক্য, Ask Tia — together.
function cardTopActions(w, source) {
  return `<div class="card-top-actions">${speakWordBtns(w)}${askTiaPill(w, source)}</div>`;
}

// Word-type label (AL: every word shows its type beside it, in GERMAN:
// Substantiv/Verb/Adjektiv/... — internal keys stay English).
// data.js only has noun/verb/other, so "other" is mapped to the specific
// grammar term by word lists.
const TYPE_LABELS_DE = {
  noun: "Substantiv", verb: "Verb", adjective: "Adjektiv",
  adverb: "Adverb", pronoun: "Pronomen", preposition: "Präposition",
  conjunction: "Konjunktion", number: "Zahl",
  "question word": "Fragewort", separable: "Trennbare Verben",
};
function typeLabelDe(t) { return TYPE_LABELS_DE[t] || t || ""; }
// Trennbare Verben: data.js marks separable:"<prefix>"; display with dot
// notation (auf·stehen) and a "trennbar" badge on the card.
function displayWord(w) {
  if (!w || !w.separable) return w ? w.word : "";
  const word = w.word, prefix = w.separable;
  if (word.startsWith("(sich) ")) {
    const rest = word.slice(7);
    return rest.startsWith(prefix) ? `(sich) ${prefix}·${rest.slice(prefix.length)}` : word;
  }
  if (word.startsWith("(") && word.includes("-)"))
    return `${prefix}·${word.split("-)")[1]}`;
  if (word.startsWith(prefix))
    return `${prefix}·${word.slice(prefix.length).trim()}`;
  return word;
}
function separableBadge(w) {
  return w && w.separable
    ? ` <span class="type-pill type-separable" title="Trennbares Verb: ${esc(w.separable)} আলাদা হয়ে বাক্যের শেষে যায়">trennbar</span>`
    : "";
}
const TYPE_SETS = {
  adjective: new Set(("gut groß klein neu alt schön wichtig müde jung schnell langsam leicht schwer " +
    "interessant langweilig glücklich traurig freundlich richtig falsch einfach schwierig verheiratet " +
    "ledig gemütlich hungrig durstig lecker süß scharf teuer billig günstig kostenlos geöffnet " +
    "geschlossen fleißig pünktlich warm kalt krank gesund weit nah rot blau grün gelb schwarz weiß").split(" ")),
  preposition: new Set("mit ohne für bei zu von aus in an auf über unter zwischen neben hinter vor nach".split(" ")),
  pronoun: new Set(["alle", "jeder"]),
  "question word": new Set("wer was wo wann warum wie".split(" ")),
  number: new Set("eins zwei drei vier fünf sechs sieben acht neun zehn zwanzig hundert".split(" ")),
  conjunction: new Set("aber und oder weil dass wenn".split(" ")),
};
function wordType(w) {
  if (!w) return "";
  if (w.label) return w.label;
  if (w.type === "noun" || w.type === "verb") return w.type;
  for (const [label, set] of Object.entries(TYPE_SETS)) if (set.has(w.word)) return label;
  return "adverb";
}
function typePill(w) {
  const t = wordType(w);
  return (t ? ` <span class="type-pill type-${t.replace(" ", "-")}">${typeLabelDe(t)}</span>` : "")
    + separableBadge(w);
}
// Verb/noun titles are clickable: opens the inbuilt conjugation /
// declension chart sheet (wireWordDetail). Other types stay plain text.
function wordDetailBtn(w) {
  if (!w || (w.type !== "verb" && w.type !== "noun") ||
      (w.type === "verb" && !conjugateVerb(w))) return esc(displayWord(w));
  const label = w.type === "verb" ? "conjugation chart দেখো" : "declension chart দেখো";
  return `<button class="word-detail-btn" data-word-detail="${w.id}" type="button" title="${label}" aria-label="${esc(w.word)} — ${label}">${esc(displayWord(w))}<span class="word-detail-hint" aria-hidden="true">›</span></button>`;
}
function totalXp() {
  const pathDone = progress.path && progress.path.done
    ? Object.keys(progress.path.done).length : 0;
  return progress.learned.length * 10 + pathDone * 15 +
    ((progress.chests || []).length * 50);
}

// ---------- Weekly XP + Tia League ----------
// Real weekly XP per account: total XP is derived (learned/path/chests),
// so gains are folded in by diffing against lastTotal. Week resets every
// Monday (local time); a new week starts from a fresh baseline so old XP
// never counts twice. Unmarking a word never subtracts weekly XP.
//
// Cross-account board (Alamin, 2026-12-23): every signed-in account
// publishes a tiny public entry to Firestore leaderboard/{uid} — display
// name + weekly/total XP + level + profile picture only, NEVER email —
// and reads this week's entries, so the same ranking shows on every
// account. Practice rivals ("Tia-র বন্ধুরা", clearly labeled, not real
// students) only fill the board up to 11 rows: rivals shown =
// max(0, 11 - real users), so they drop away one by one as real
// students join, and the disclaimer disappears once none are left.
// Guests and any fetch failure (offline, rules not published yet) fall
// back to local + rivals with no error shown.
function weekKeyOf(date = new Date()) {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); // back to Monday
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function syncWeeklyXp() {
  if (!progress) return 0;
  if (!progress.weeklyXp || typeof progress.weeklyXp !== "object")
    progress.weeklyXp = { weekKey: "", xp: 0, lastTotal: 0 };
  const wx = progress.weeklyXp;
  const key = weekKeyOf();
  const total = totalXp();
  if (wx.weekKey !== key) {
    wx.weekKey = key;
    wx.xp = 0;
    wx.lastTotal = total; // baseline: only gains from now count this week
  } else {
    if (total > wx.lastTotal) wx.xp += total - wx.lastTotal;
    wx.lastTotal = total;
  }
  return wx.xp;
}
// Deterministic seeded random so rivals are stable within a week and
// reshuffle next week; their XP grows through the week at different
// paces (some front-loaded, some late sprinters) so ranks keep moving.
function seededRand(seedText) {
  let h = 2166136261;
  for (let i = 0; i < seedText.length; i++) {
    h ^= seedText.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822519);
    h ^= h >>> 13;
    return (h >>> 0) / 4294967296;
  };
}
const LEAGUE_RIVALS = ["Rafik", "Tanvir", "Nusrat", "Ariful", "Sharmin",
  "Rakib", "Farhana", "Imran", "Sadia", "Mehedi"];
const LEAGUE_BOARD_SIZE = 11; // me + 10 rivals today; real users replace rivals

// --- Real board state (public entries only; reset on account switch) ---
let leagueReal = [];        // cleaned entries for leagueRealWeek
let leagueRealWeek = "";
let leagueFetchAt = 0;      // last fetch attempt (throttle)
let leagueFetching = false;
let leagueFetchSeq = 0;
let leaguePublishedSig = "";   // last entry signature we published
let leaguePublishedAt = 0;
let leaguePublishTimer = null;

function cleanLeagueEntry(raw, weekKey) {
  if (!raw || typeof raw !== "object") return null;
  if (raw.weekKey !== weekKey) return null; // stale week never shows
  const uid = typeof raw.uid === "string" ? raw.uid.slice(0, 128) : "";
  if (!uid) return null;
  const xp = Number(raw.weeklyXp);
  return {
    uid,
    name: cleanName(raw.name) || "শিক্ষার্থী",
    xp: Number.isFinite(xp) && xp > 0 ? Math.min(1000000, Math.floor(xp)) : 0,
    level: ["A1", "A2", "B1"].includes(raw.level) ? raw.level : "A1",
    photo: cleanProfilePic(raw.photo),
    isUser: false, isReal: true,
  };
}
// Publish my public entry: change-only + throttled (trailing), so a
// burst of persist() calls during a game writes at most every ~15s and
// the final value always lands. Failures (rules not published yet,
// offline) are silent — next change retries.
function scheduleLeaderboardPublish(uid, snapshot) {
  if (!FIREBASE_MODE || !uid || !snapshot) return;
  const wx = snapshot.weeklyXp || {};
  const entry = {
    name: cleanName(snapshot.name) || fallbackName(user) || "শিক্ষার্থী",
    photo: cleanProfilePic(snapshot.profilePic),
    weekKey: typeof wx.weekKey === "string" && wx.weekKey ? wx.weekKey : weekKeyOf(),
    weeklyXp: Math.max(0, Math.floor(Number(wx.xp) || 0)),
    totalXp: (snapshot.learned || []).length * 10 +
      Object.keys((snapshot.path && snapshot.path.done) || {}).length * 15 +
      (snapshot.chests || []).length * 50,
    level: ["A1", "A2", "B1"].includes(snapshot.level) ? snapshot.level : "A1",
  };
  const sig = uid + "|" + JSON.stringify(entry);
  if (sig === leaguePublishedSig) return; // nothing changed
  const send = () => {
    leaguePublishTimer = null;
    if (!user || user.uid !== uid) return; // account switched: drop it
    leaguePublishedSig = sig;
    leaguePublishedAt = Date.now();
    publishLeaderboard(uid, { ...entry, updatedAt: Date.now() })
      .then(() => {
        // My own row in the cached board follows immediately.
        const mine = cleanLeagueEntry({ uid, ...entry, weeklyXp: entry.weeklyXp },
          weekKeyOf());
        if (mine && leagueRealWeek === weekKeyOf()) {
          leagueReal = [...leagueReal.filter((r) => r.uid !== uid), mine];
        }
        leagueFetchAt = 0; // allow a fresh read next render
      })
      .catch(() => { leaguePublishedSig = ""; }); // retry on next change
  };
  const wait = 15000 - (Date.now() - leaguePublishedAt);
  if (leaguePublishTimer) clearTimeout(leaguePublishTimer);
  if (wait <= 0) send();
  else leaguePublishTimer = setTimeout(send, wait);
}
// Read this week's real entries (throttled to ~1/min, in-flight guard,
// account-switch guard). Any failure keeps the previous/local board.
function refreshLeagueBoard() {
  if (!FIREBASE_MODE || !user || leagueFetching) return;
  const weekKey = weekKeyOf();
  if (Date.now() - leagueFetchAt < 60000 && leagueRealWeek === weekKey) return;
  leagueFetching = true;
  leagueFetchAt = Date.now();
  const owner = user.uid;
  const seq = ++leagueFetchSeq;
  fetchLeaderboard(weekKey, 50)
    .then((rows) => {
      if (seq !== leagueFetchSeq || !user || user.uid !== owner) return;
      const seen = new Set();
      leagueReal = (Array.isArray(rows) ? rows : [])
        .map((r) => cleanLeagueEntry(r, weekKey))
        .filter((r) => r && !seen.has(r.uid) && seen.add(r.uid));
      leagueRealWeek = weekKey;
      renderLeague();
    })
    .catch(() => { /* offline / rules pending: local + rivals board */ })
    .finally(() => { if (seq === leagueFetchSeq) leagueFetching = false; });
}
function resetLeagueState() {
  leagueFetchSeq += 1; // invalidate any in-flight fetch
  leagueFetching = false;
  leagueReal = [];
  leagueRealWeek = "";
  leagueFetchAt = 0;
  leaguePublishedSig = "";
  leaguePublishedAt = 0;
  if (leaguePublishTimer) { clearTimeout(leaguePublishTimer); leaguePublishTimer = null; }
}
function leagueBoard(now = new Date(), realRows = leagueReal) {
  const weekKey = weekKeyOf(now);
  const monday = new Date(`${weekKey}T00:00:00`);
  const frac = Math.min(1, Math.max(0, (now - monday) / (7 * 86400000)));
  const me = {
    uid: user ? user.uid : "",
    name: displayName() || "তুমি", xp: syncWeeklyXp(),
    level: progress.level, photo: profilePic(),
    isUser: true, isReal: Boolean(user),
  };
  // Other real users this week (my local row is authoritative for me).
  const others = (leagueRealWeek === weekKey || realRows !== leagueReal
    ? realRows : [])
    .filter((r) => r && r.uid !== me.uid);
  const realCount = others.length + 1;
  const rivalCount = Math.max(0, LEAGUE_BOARD_SIZE - realCount);
  const rivals = LEAGUE_RIVALS.slice(0, rivalCount).map((name) => {
    const rand = seededRand(`${weekKey}:${name}`);
    const weeklyTarget = 160 + Math.round(rand() * 460); // 160-620 XP/week
    const curve = 0.65 + rand() * 0.9; // <1 front-loaded, >1 late sprinter
    const xp = Math.round(weeklyTarget * Math.pow(frac, curve));
    return { name, xp, level: "", photo: "", isUser: false, isReal: false };
  });
  const rows = [...others, me, ...rivals].sort((a, b) =>
    b.xp - a.xp ||
    (a.isUser ? -1 : b.isUser ? 1 : 0) ||
    ((b.isReal ? 1 : 0) - (a.isReal ? 1 : 0)) ||
    String(a.name).localeCompare(String(b.name)));
  rows.forEach((r, i) => { r.rank = i + 1; });
  return { rows, me, rank: rows.indexOf(me) + 1, weekKey,
    realCount, rivalCount };
}
function renderLeague() {
  const board = $("league-board");
  const strip = $("league-strip-text");
  if (!progress || (!board && !strip)) return;
  refreshLeagueBoard();
  const { rows, me, rank, rivalCount } = leagueBoard();
  const above = rows[rank - 2];
  const gapLine = rank === 1
    ? "🏆 তুমি সবার উপরে! এই জায়গাটা ধরে রাখো!"
    : `আর মাত্র ${bn(above.xp - me.xp + 1)} XP হলেই ${esc(above.name)}-কে ছাড়িয়ে যাবে! 💪`;
  if (strip) strip.innerHTML =
    `🏆 Tia League: এই সপ্তাহে <strong>${bn(me.xp)} XP</strong> · Rank <strong>#${bn(rank)}</strong> — ${gapLine}`;
  const disclaimer = $("league-disclaimer");
  if (disclaimer) disclaimer.classList.toggle("hidden", rivalCount === 0);
  if (!board) return;
  const medals = ["🥇", "🥈", "🥉"];
  board.innerHTML = `
    <p class="league-gap">${gapLine}</p>
    <ol class="league-list">
      ${rows.map((r) => `
      <li class="league-row${r.isUser ? " league-me" : ""}">
        <span class="league-rank">${medals[r.rank - 1] || bn(r.rank)}</span>
        <span class="league-avatar" aria-hidden="true">${r.photo
          ? `<img src="${r.photo}" alt="">`
          : esc(String(r.name || "শ").slice(0, 1).toUpperCase())}</span>
        <span class="league-name">${r.isUser ? `তুমি (${esc(r.name)})` : esc(r.name)}</span>
        ${r.level ? `<span class="league-level">${esc(r.level)}</span>` : ""}
        <span class="league-xp">${bn(r.xp)} XP</span>
      </li>`).join("")}
    </ol>
    <p class="muted league-note">সোমবার থেকে রবিবার — প্রতি সপ্তাহে নতুন করে শুরু। XP বাড়লেই rank উপরে উঠবে!</p>`;
}


// ---------- Home announcement banner (admin -> Deutsch Tia) ----------
// Admin publishes in admin.html; active announcements show at the top
// of Home as a Deutsch Tia announcement. Dismiss is per user (uid +
// announcement id in account progress + localStorage), so a new
// announcement shows again but a dismissed one never returns,
// and another account on the same device still sees it. A URL written
// in the text becomes a clickable link (no schema change needed).
let homeAnnouncements = null; // null = not loaded for current user
let homeAnnouncementsUid = "";
function dismissedAnnouncements(uid) {
  const ids = new Set(Array.isArray(progress.dismissedAnnouncements)
    ? progress.dismissedAnnouncements : []);
  try {
    for (const id of JSON.parse(
      localStorage.getItem(`dw-ann-dismissed:${uid}`) || "[]")) ids.add(id);
  } catch (e) { /* progress copy still applies */ }
  return ids;
}
function announcementTextHtml(text) {
  return esc(text).replace(
    /(https?:\/\/[^\s<]+|deutschtia\.web\.app[^\s<]*)/g,
    (m) => {
      const href = m.startsWith("http") ? m : `https://${m}`;
      return `<a href="${href}" target="_blank" rel="noopener">${m}</a>`;
    });
}
function renderHomeAnnouncements() {
  const box = $("home-announcements");
  if (!box) return;
  if (!user || !homeAnnouncements) { box.innerHTML = ""; return; }
  const dismissed = dismissedAnnouncements(user.uid);
  const rows = homeAnnouncements.filter((a) => a.active && a.text
    && !dismissed.has(a.id));
  box.innerHTML = rows.map((a) => `
    <div class="announce-banner" role="status">
      <span class="announce-icon" aria-hidden="true">📣</span>
      <div class="announce-body">
        <strong class="announce-from">Deutsch Tia</strong>
        <span class="announce-text">${announcementTextHtml(a.text)}</span>
      </div>
      <button class="announce-close" type="button"
        data-announce-dismiss="${esc(a.id)}"
        aria-label="Announcement বন্ধ করো">✕</button>
    </div>`).join("");
}
async function loadHomeAnnouncements() {
  if (!user) { homeAnnouncements = null; homeAnnouncementsUid = ""; renderHomeAnnouncements(); return; }
  if (homeAnnouncementsUid === user.uid && homeAnnouncements) {
    renderHomeAnnouncements(); return;
  }
  const uid = user.uid;
  homeAnnouncementsUid = uid;
  try {
    const rows = await listAnnouncements();
    if (!user || user.uid !== uid) return; // account switched mid-load
    homeAnnouncements = rows;
  } catch (e) {
    if (!user || user.uid !== uid) return;
    homeAnnouncements = [];
  }
  renderHomeAnnouncements();
}
document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-announce-dismiss]");
  if (!btn || !user) return;
  const dismissed = dismissedAnnouncements(user.uid);
  dismissed.add(btn.dataset.announceDismiss);
  // Permanent per user: saved in account progress (every device),
  // localStorage as instant backup.
  progress.dismissedAnnouncements = [...dismissed].slice(-100);
  persist();
  try {
    localStorage.setItem(`dw-ann-dismissed:${user.uid}`,
      JSON.stringify(progress.dismissedAnnouncements));
  } catch (err) { /* account copy still applies */ }
  renderHomeAnnouncements();
});

function renderHome() {
  ensureTodaySet();
  loadHomeAnnouncements();
  if (!$("tab-home").classList.contains("hidden")) setContext(null, "home", true);
  const dayIndex = Math.floor(Date.now() / 86400000);
  const hour = new Date().getHours();
  const name = firstName();
  // Tia greets by name some days, study tips on the others.
  const bubble = name && dayIndex % 3 === 0
    ? `${greetingWord(hour)}, ${name}! আজও শিখি চলো! 🦜`
    : HOME_LINES[dayIndex % HOME_LINES.length];
  setMascot("home-mascot", "idle", bubble, "mascot-home");
  $("stat-streak").textContent = bn(progress.streak);
  renderHomeLevelCounts();

  // Premium home: greeting, streak pill, week circles, XP bars, featured.
  const greet = name
    ? `${greetingWord(hour)}, ${name}! ${greetingEmoji(hour)}`
    : `${greetingWord(hour)}! ${greetingEmoji(hour)}`;
  if ($("home-greeting")) $("home-greeting").textContent = greet;
  if ($("hero-streak")) $("hero-streak").textContent = bn(progress.streak);
  const dayNames = ["রবি", "সোম", "মঙ্গল", "বুধ", "বৃহঃ", "শুক্র", "শনি"];
  const last7 = [...Array(7)].map((_, k) => {
    const d = new Date(Date.now() - (6 - k) * 86400000);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    return { d, key, count: (progress.history && progress.history[key]) || 0, isToday: k === 6 };
  });
  if ($("week-row")) $("week-row").innerHTML = last7.map((x) => `
    <span class="week-day ${x.count > 0 ? "done" : ""} ${x.isToday ? "today" : ""}">
      <small>${dayNames[x.d.getDay()]}</small>
      <span class="week-circle">${x.count > 0 ? "✓" : bn(x.d.getDate())}</span>
    </span>`).join("");
  const xp = totalXp();
  renderLeague();
  if ($("xp-total")) $("xp-total").textContent = `${bn(xp)} XP`;
  const maxCount = Math.max(1, ...last7.map((x) => x.count));
  if ($("xp-bars")) $("xp-bars").innerHTML = last7.map((x) => `
    <span class="xp-bar-wrap"><span class="xp-bar" style="height:${Math.max(12, Math.round((x.count / maxCount) * 100))}%"></span>
    <small>${dayNames[x.d.getDay()]}</small></span>`).join("");

  const state = todayState(progress.level);
  const ids = state.entry.ids;
  const doneCount = state.done;
  renderDailyControls();
  $("today-title").textContent = `আজকের শব্দ (${progress.level})`;
  $("today-note").textContent = ids.length === 0
    ? "এই level-এর সব শব্দ শেখা শেষ! Practice tab-এ revision করো।"
    : state.batchComplete
      ? `🎉 আজকের ${progress.level} target শেষ — মোট ${bn(doneCount)}টা শেখা হয়েছে। উপরে থেকে আরও শব্দের next batch নিতে পারো!`
      : `আজ ${bn(ids.length)}টা শব্দের মধ্যে ${bn(doneCount)}টা শেখা হয়েছে${state.batches.length > 1 ? ` (batch ${bn(state.batches.length)})` : ""}। প্রতিটা পড়ে "শিখেছি" চাপ দাও।`;
  // Dashboard: XP / level stat cards, continue-learning, today's goal.
  if ($("stat-xp")) $("stat-xp").textContent = bn(xp);
  const levelTotal = WORDS.filter((w) => w.level === progress.level).length;
  const levelLearned = progress.learned
    .filter((id) => wordById(id) && wordById(id).level === progress.level).length;
  const levelPct = levelTotal ? Math.round((levelLearned / levelTotal) * 100) : 0;
  if ($("stat-level")) $("stat-level").textContent = progress.level;
  if ($("stat-level-note")) $("stat-level-note").textContent =
    `${bn(levelPct)}% শেষ · ${bn(levelLearned)}/${bn(levelTotal)} শব্দ`;
  const step = nextPathStep();
  const unit = step ? step.unit : currentPathUnit();
  if ($("featured-title")) $("featured-title").textContent = step
    ? `${step.unit.title}` : "সব unit শেষ! 🎉";
  if ($("featured-note")) $("featured-note").textContent = step
    ? `Unit ${bn(step.unit.index + 1)} · পরের step: ${pathNodeLabel(step.node)} · ${bn(step.unit.learned)}/${bn(step.unit.words.length)} শব্দ শেখা`
    : "সব শেখা শেষ — revision practice করো";
  if ($("featured-progress-fill")) $("featured-progress-fill").style.width =
    `${unit ? Math.round(unit.nodeRatio * 100) : 100}%`;
  if ($("goal-text")) $("goal-text").textContent =
    `আজ ${progress.level}-এর ${bn(ids.length)}টা শব্দ শেখো · ${bn(doneCount)}/${bn(ids.length)} হয়ে গেছে`;
  if ($("goal-fill")) $("goal-fill").style.width =
    `${ids.length ? Math.round((doneCount / ids.length) * 100) : 100}%`;
  if ($("goal-gift")) $("goal-gift").textContent =
    state.batchComplete ? "🎁 Goal শেষ! আরও নাও →" : "🎁 +২০ XP";

  const wordCard = (id) => {
    const w = wordById(id);
    if (!w) return "";
    const done = progress.learned.includes(id);
    return `
    <article class="word-card">
      ${cardTopActions(w, "home")}
      <div class="word-main">
        <div class="word-title">${articleChip(w)}${wordDetailBtn(w)}${typePill(w)}</div>
        <div class="word-meta">${kapitelChip(w)}${esc(w.topic)}${w.plural ? ` · Plural: ${esc(w.plural)}` : ""}</div>
        <div class="word-meaning">${esc(w.meaning)}${englishHtml(w)}</div>
        ${examplesHtml(w)}
      </div>
      <button class="learned-btn ${done ? "done learned-done" : ""}" data-learn="${w.id}" aria-pressed="${done ? "true" : "false"}">
        ${done ? "শিখেছি ✓" : "শিখেছি"}
      </button>
    </article>`;
  };
  $("word-list").innerHTML = state.batches.map((batch, bi) => `
    ${state.batches.length > 1
      ? `<h3 class="batch-head">${bi === 0 ? "Batch ১ · আজকের প্রথম target" : `Batch ${bn(bi + 1)} · আরও শব্দ`} <span class="muted">(${bn(batch.ids.filter((id) => progress.learned.includes(id)).length)}/${bn(batch.ids.length)} শেখা)</span></h3>`
      : ""}
    ${batch.ids.map(wordCard).join("")}`).join("");

  document.querySelectorAll("[data-learn]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.dataset.learn;
      let justLearned = false;
      let streakAdvanced = false;
      if (progress.learned.includes(id)) {
        unmarkLearned(id);
      } else {
        markLearned(id);
        streakAdvanced = touchStreak();
        progress.history[todayStr()] = (progress.history[todayStr()] || 0) + 1;
        justLearned = true;
      }
      // In-place update only: re-rendering the home list replaced the
      // focused button and the page jumped to the top (AL bug report).
      const marked = progress.learned.includes(id);
      btn.classList.toggle("done", marked);
      setLearnButtonState(btn, marked, "শিখেছি");
      showToast(marked ? "আমার শব্দে add হয়েছে 📖" : "শেখা বাতিল করা হয়েছে");
      await persist();
      renderProgress();
      // Refresh home counters without touching the word list/scroll.
      const nowState = todayState(progress.level);
      const todayIds = nowState.entry.ids;
      const doneNow = nowState.done;
      renderDailyControls(); // next-batch panel appears when target done
      renderHomeLevelCounts();
      if ($("stat-streak")) $("stat-streak").textContent = bn(progress.streak);
      if ($("hero-streak")) $("hero-streak").textContent = bn(progress.streak);
      if ($("today-note") && todayIds.length) $("today-note").textContent =
        nowState.batchComplete
          ? `🎉 আজকের ${progress.level} target শেষ — মোট ${bn(doneNow)}টা শেখা হয়েছে। উপরে থেকে আরও শব্দের next batch নিতে পারো!`
          : `আজ ${bn(todayIds.length)}টা শব্দের মধ্যে ${bn(doneNow)}টা শেখা হয়েছে। প্রতিটা পড়ে "শিখেছি" চাপ দাও।`;
      if ($("goal-text")) $("goal-text").textContent =
        `আজ ${progress.level}-এর ${bn(todayIds.length)}টা শব্দ শেখো · ${bn(doneNow)}/${bn(todayIds.length)} হয়ে গেছে`;
      if ($("goal-fill")) $("goal-fill").style.width =
        `${todayIds.length ? Math.round((doneNow / todayIds.length) * 100) : 100}%`;
      if ($("goal-gift")) $("goal-gift").textContent =
        nowState.batchComplete ? "🎁 Goal শেষ! আরও নাও →" : "🎁 +২০ XP";
      const xpNow = totalXp();
      if ($("stat-xp")) $("stat-xp").textContent = bn(xpNow);
      if ($("xp-total")) $("xp-total").textContent = `${bn(xpNow)} XP`;
      if (justLearned) {
        const goalDone = nowState.batchComplete;
        if (goalDone) sfx.goal();
        else {
          sfx.correct();
          if (streakAdvanced && progress.streak > 1)
            setTimeout(() => sfx.streak(), 380);
        }
        setMascot("home-mascot", "happy", pick(MASCOT_PRAISE), "mascot-home");
      }
    });
  });
}


// ---------- আমার শব্দ (My Words): profile list of learned words ----------
// Everything in progress.learned (daily marking, Path, correct practice)
// shows here, grouped by level/topic, searchable, and practicable on its
// own. Mistakes go to the weak list via recordAnswer; correct weak
// answers bring the weak count down until the word leaves the list.
let myWordsQuery = "";
let myWordsLevelChoice = null; // null = follow active daily level; "ALL" = সব মিক্স
function myWordsLevel() {
  return myWordsLevelChoice || (progress && progress.level) || "A1";
}
function myWordsLevelLabel(level = myWordsLevel()) {
  return level === "ALL" ? "সব মিক্স" : level;
}
// Exact pool for the selector: A1/A2/B1 = only that level's learned
// words; ALL = every learned word from all levels mixed together.
function myWordsPool(level = myWordsLevel()) {
  const words = myWords();
  return level === "ALL" ? words : words.filter((w) => w.level === level);
}
function myWordsWeakPool(level = myWordsLevel()) {
  return Object.keys(progress.weak).map(wordById)
    .filter((w) => w && (level === "ALL" || w.level === level));
}

function myWords() {
  return [...progress.learned.map(wordById).filter(Boolean),
    ...(progress.savedAiWords || [])];
}


// ---------- Vocabulary export (profile): Verb / Noun / সব একসাথে ----------
// From Settings -> Profile. Scope: all learned words, only verbs, or
// only nouns; level filter on top. PDF opens a print page the user
// controls (A4 landscape/portrait -> Save as PDF); Excel is a real
// multi-sheet workbook (সব / Verb / Noun / অন্য শব্দ when scope=all);
// CSV opens anywhere. Everything is generated on-device from the
// account's own learned + AI-saved words — nothing leaves the browser.
let exportScope = "all"; // all | verb | noun
let exportLevel = "ALL";
let exportOrientation = "landscape"; // landscape | portrait
function exportWordKind(w) {
  const t = String((w && (w.label || w.type)) || "").toLowerCase();
  if (t === "verb") return "verb";
  if (t === "noun" || t === "substantiv") return "noun";
  return "other";
}
function exportPool(scope = exportScope, level = exportLevel) {
  return myWords()
    .filter((w) => level === "ALL" || w.level === level)
    .filter((w) => scope === "all" || exportWordKind(w) === scope)
    .sort((a, b) => (a.level || "").localeCompare(b.level || "") ||
      exportWordKind(a).localeCompare(exportWordKind(b)) ||
      a.word.localeCompare(b.word, "de"));
}
function exportRow(w) {
  const kind = exportWordKind(w);
  const examples = (Array.isArray(w.examples) && w.examples.length)
    ? w.examples.map((e) => `${e.de} — ${e.bn}`).join(" | ")
    : (w.example ? `${w.example}${w.exampleBn ? " — " + w.exampleBn : ""}` : "");
  return {
    word: `${w.article ? w.article + " " : ""}${displayWord(w)}${w.separable ? " (trennbar)" : ""}`,
    plural: w.plural && w.plural !== "—" ? w.plural : "",
    type: typeLabelDe(wordType(w)) || kind,
    meaning: w.meaning || "",
    english: w.english || "",
    example: examples,
    level: w.level || "",
    topic: w.topic || "",
    learnedAt: (progress.learnedAt || {})[w.id] || w.savedAt || "",
  };
}
const EXPORT_HEADERS = ["শব্দ (Word)", "Plural", "ধরন (Type)", "বাংলা অর্থ",
  "English", "উদাহরণ (Example)", "Level", "Topic", "শেখা তারিখ"];
const EXPORT_KEYS = ["word", "plural", "type", "meaning", "english",
  "example", "level", "topic", "learnedAt"];
function exportFileName(ext) {
  const scope = { all: "sob-shobdo", verb: "verb", noun: "noun" }[exportScope];
  const level = exportLevel === "ALL" ? "all-level" : exportLevel.toLowerCase();
  return `deutsch-tia-${scope}-${level}-${todayStr()}.${ext}`;
}
function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
function exportCsv() {
  const rows = exportPool().map(exportRow);
  if (!rows.length) return;
  const cell = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const csv = "\uFEFF" + [EXPORT_HEADERS, ...rows.map((r) =>
    EXPORT_KEYS.map((k) => r[k]))].map((r) => r.map(cell).join(",")).join("\r\n");
  downloadBlob(new Blob([csv], { type: "text/csv;charset=utf-8" }),
    exportFileName("csv"));
  showToast(`${bn(rows.length)}টা শব্দ CSV-তে export হলো ✓`);
}
function exportExcel() {
  const pool = exportPool();
  if (!pool.length) return;
  const xesc = (v) => String(v ?? "").replace(/&/g, "&amp;")
    .replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const sheet = (name, words) => {
    const rows = words.map(exportRow);
    const widths = [170, 130, 95, 170, 150, 340, 55, 110, 85];
    return `<Worksheet ss:Name="${xesc(name)}"><Table>` +
      widths.map((w) => `<Column ss:Width="${w}"/>`).join("") +
      `<Row ss:Height="24">${EXPORT_HEADERS.map((h) =>
        `<Cell ss:StyleID="head"><Data ss:Type="String">${xesc(h)}</Data></Cell>`).join("")}</Row>` +
      rows.map((r) => `<Row>${EXPORT_KEYS.map((k) =>
        `<Cell ss:StyleID="cell"><Data ss:Type="String">${xesc(r[k])}</Data></Cell>`).join("")}</Row>`).join("") +
      `</Table></Worksheet>`;
  };
  // Overall export keeps Verb/Noun separate sheets too, so one file
  // works both ways; a single-scope export is one clean sheet.
  const sheets = exportScope === "all"
    ? [sheet("সব শব্দ", pool),
       sheet("Verb", pool.filter((w) => exportWordKind(w) === "verb")),
       sheet("Noun", pool.filter((w) => exportWordKind(w) === "noun")),
       sheet("অন্য শব্দ", pool.filter((w) => exportWordKind(w) === "other"))]
        .filter((s, i) => i === 0 || !s.includes("<Row></Row>") && s.split("<Row").length > 2)
    : [sheet(exportScope === "verb" ? "Verb" : "Noun", pool)];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
<Styles>
<Style ss:ID="head"><Font ss:Bold="1" ss:Color="#FFFFFF"/>
<Interior ss:Color="#0a7a3d" ss:Pattern="Solid"/>
<Alignment ss:Vertical="Center" ss:WrapText="1"/></Style>
<Style ss:ID="cell"><Alignment ss:Vertical="Top" ss:WrapText="1"/></Style>
</Styles>${sheets.join("")}</Workbook>`;
  downloadBlob(new Blob([xml], { type: "application/vnd.ms-excel;charset=utf-8" }),
    exportFileName("xls"));
  showToast(`${bn(pool.length)}টা শব্দ Excel-এ export হলো ✓`);
}
function exportPdf() {
  const pool = exportPool();
  if (!pool.length) return;
  const win = window.open("", "_blank");
  if (!win) {
    showToast("Popup বন্ধ আছে — browser-এ popup allow করে আবার চেষ্টা করো");
    return;
  }
  const scopeLabel = { all: "সব শেখা শব্দ", verb: "শুধু Verb",
    noun: "শুধু Noun (Substantiv)" }[exportScope];
  const who = progress.username ? `@${progress.username}` : (progress.name || "");
  const section = (title, words) => !words.length ? "" : `
    <h2>${esc(title)} <span>(${words.length}টা)</span></h2>
    <table><thead><tr>${EXPORT_HEADERS.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
    <tbody>${words.map((w, i) => { const r = exportRow(w); return `<tr>
      <td class="n">${i + 1}</td>${EXPORT_KEYS.map((k) =>
        `<td class="${k}">${esc(r[k])}</td>`).join("")}</tr>`; }).join("")}</tbody></table>`;
  const body = exportScope === "all"
    ? section("Verb", pool.filter((w) => exportWordKind(w) === "verb")) +
      section("Noun (Substantiv)", pool.filter((w) => exportWordKind(w) === "noun")) +
      section("অন্য শব্দ", pool.filter((w) => exportWordKind(w) === "other"))
    : section(scopeLabel, pool);
  win.document.write(`<!DOCTYPE html><html lang="bn"><head><meta charset="utf-8">
<title>Deutsch Tia — ${esc(scopeLabel)}</title><style>
@page { size: A4 ${exportOrientation}; margin: 11mm; }
* { box-sizing: border-box; }
body { font-family: "Hind Siliguri","Noto Sans Bengali",system-ui,sans-serif;
  color: #14261a; margin: 0; font-size: ${exportOrientation === "landscape" ? "10.5px" : "9.5px"}; }
header { display: flex; justify-content: space-between; align-items: baseline;
  border-bottom: 3px solid #0a7a3d; padding-bottom: 6px; margin-bottom: 10px; }
h1 { font-size: 19px; margin: 0; color: #0a5c2e; }
.meta { color: #4b6353; font-size: 11px; text-align: right; }
h2 { font-size: 14px; color: #0a5c2e; margin: 14px 0 5px; }
h2 span { color: #4b6353; font-weight: 400; font-size: 11px; }
table { width: 100%; border-collapse: collapse; }
thead { display: table-header-group; }
th { background: #0a7a3d; color: #fff; text-align: left; padding: 4px 5px;
  font-size: 9.5px; }
td { border-bottom: 1px solid #d7e8dc; padding: 3.5px 5px; vertical-align: top; }
tr { break-inside: avoid; }
td.n { color: #7a8d80; width: 22px; } td.word { font-weight: 700; white-space: nowrap; }
td.level, td.learnedAt { white-space: nowrap; }
${exportOrientation === "portrait" ? "th:nth-child(8),td.topic{display:none} td.word{white-space:normal}" : ""}
footer { margin-top: 12px; color: #7a8d80; font-size: 9.5px; }
.print-bar { position: sticky; top: 0; background: #0a5c2e; color: #fff;
  padding: 10px 14px; display: flex; gap: 10px; align-items: center;
  font-size: 13px; margin-bottom: 12px; }
.print-bar button { background: #fff; color: #0a5c2e; border: 0; border-radius: 8px;
  padding: 7px 16px; font-weight: 700; cursor: pointer; font-size: 13px; }
@media print { .print-bar { display: none; } }
</style></head><body>
<div class="print-bar"><span>PDF বানাতে print dialog-এ “Save as PDF” বেছে নাও — page ${exportOrientation === "landscape" ? "landscape (আড়াআড়ি)" : "portrait (লম্বালম্বি)"} সাজানো আছে।</span>
<button onclick="window.print()">🖨️ PDF / Print করো</button></div>
<header><h1>🦜 Deutsch Tia — ${esc(scopeLabel)}</h1>
<div class="meta">${who ? esc(who) + "<br>" : ""}${pool.length}টা শব্দ · ${esc(todayStr())}</div></header>
${body}
<footer>Deutsch Tia · deutschtia.web.app — বাংলায় জার্মান শেখো</footer>
<script>window.addEventListener("load",()=>setTimeout(()=>window.print(),350));<\/script>
</body></html>`);
  win.document.close();
}
function renderVocabExport() {
  const box = $("vocab-export-body");
  if (!box || !progress) return;
  const all = myWords();
  const counts = {
    all: exportPool("all").length,
    verb: exportPool("verb").length,
    noun: exportPool("noun").length,
  };
  const levels = ["ALL", "A1", "A2", "B1", "B2", "C1", "C2"]
    .filter((lv) => lv === "ALL" || all.some((w) => w.level === lv));
  if (!levels.includes(exportLevel)) exportLevel = "ALL";
  const scopeBtn = (id, label) => `<button class="option${exportScope === id ? " selected" : ""}"
    data-export-scope="${id}" type="button" aria-pressed="${exportScope === id}">${label} (${bn(counts[id])}টা)</button>`;
  const empty = !counts[exportScope];
  box.innerHTML = `
    <p class="export-label">কোন শব্দগুলো নেবে?</p>
    <div class="option-row export-row" role="group" aria-label="Export scope">
      ${scopeBtn("all", "সব শব্দ একসাথে")}${scopeBtn("verb", "শুধু Verb")}${scopeBtn("noun", "শুধু Noun")}
    </div>
    <p class="export-label">Level</p>
    <div class="option-row export-row" role="group" aria-label="Export level">
      ${levels.map((lv) => `<button class="option${exportLevel === lv ? " selected" : ""}"
        data-export-level="${lv}" type="button" aria-pressed="${exportLevel === lv}">${lv === "ALL" ? "সব level" : lv}</button>`).join("")}
    </div>
    <p class="export-label">PDF-এর page কেমন হবে?</p>
    <div class="option-row export-row" role="group" aria-label="PDF orientation">
      <button class="option${exportOrientation === "landscape" ? " selected" : ""}"
        data-export-orientation="landscape" type="button" aria-pressed="${exportOrientation === "landscape"}">↔️ Landscape (আড়াআড়ি)</button>
      <button class="option${exportOrientation === "portrait" ? " selected" : ""}"
        data-export-orientation="portrait" type="button" aria-pressed="${exportOrientation === "portrait"}">↕️ Portrait (লম্বালম্বি)</button>
    </div>
    <div class="export-actions">
      <button class="btn btn-primary" id="export-pdf-btn" type="button" ${empty ? "disabled" : ""}>📄 PDF বানাও</button>
      <button class="btn btn-secondary" id="export-excel-btn" type="button" ${empty ? "disabled" : ""}>📊 Excel</button>
      <button class="btn btn-secondary" id="export-csv-btn" type="button" ${empty ? "disabled" : ""}>🧾 CSV</button>
    </div>
    <p class="muted export-note">${empty
      ? "এই বাছাইয়ে এখনো কোনো শেখা শব্দ নেই — শব্দ শিখলেই এখান থেকে export করতে পারবে।"
      : `${bn(counts[exportScope])}টা শব্দ export হবে${exportScope === "all" ? " — PDF আর Excel-এ Verb, Noun আর অন্য শব্দ আলাদা ভাগে থাকবে" : ""}।`}</p>`;
  box.querySelectorAll("[data-export-scope]").forEach((b) =>
    b.addEventListener("click", () => { exportScope = b.dataset.exportScope; renderVocabExport(); }));
  box.querySelectorAll("[data-export-level]").forEach((b) =>
    b.addEventListener("click", () => { exportLevel = b.dataset.exportLevel; renderVocabExport(); }));
  box.querySelectorAll("[data-export-orientation]").forEach((b) =>
    b.addEventListener("click", () => { exportOrientation = b.dataset.exportOrientation; renderVocabExport(); }));
  const pdf = $("export-pdf-btn"), xl = $("export-excel-btn"), csv = $("export-csv-btn");
  if (pdf) pdf.addEventListener("click", exportPdf);
  if (xl) xl.addEventListener("click", exportExcel);
  if (csv) csv.addEventListener("click", exportCsv);
}

function renderMyWords() {
  const list = $("my-words-list");
  if (!list || !progress) return;
  const words = myWords();
  // The selector filters BOTH the practice pool and the word list below:
  // A1/A2/B1 show only that level's learned words, ALL shows everything.
  const mwLevel = myWordsLevel();
  const levelWords = myWordsPool(mwLevel);
  const countEl = $("my-words-count");
  if (countEl) countEl.textContent = words.length
    ? `· ${myWordsLevelLabel(mwLevel)} ${bn(levelWords.length)}টা`
    : "";
  const selector = $("my-words-levels");
  if (selector) {
    const allWeak = Object.keys(progress.weak)
      .filter((id) => wordById(id)).length;
    const choices = ["A1", "A2", "B1", "B2", "C1", "C2"]
      .filter((lv) => lv <= "B1" || words.some((w) => w.level === lv) || lv === mwLevel)
      .map((lv) => {
      const st = levelStats(lv);
      return { id: lv, label: lv, learned: st.learned, weak: st.weak };
    });
    choices.push({ id: "ALL", label: "সব মিক্স",
      learned: words.length, weak: allWeak });
    selector.innerHTML = choices.map((c) => `
      <button class="grammar-level-btn daily-level-btn${c.id === mwLevel ? " active" : ""}"
        data-my-words-level="${c.id}" type="button" aria-pressed="${c.id === mwLevel}">
        ${c.label}<span class="grammar-level-count">শেখা ${bn(c.learned)} · weak ${bn(c.weak)}</span></button>`).join("");
    selector.querySelectorAll("[data-my-words-level]").forEach((b) =>
      b.addEventListener("click", () => {
        myWordsLevelChoice = b.dataset.myWordsLevel;
        preserveScroll(() => renderMyWords());
      }));
  }
  const nounCount = levelWords.filter((w) => w.type === "noun").length;
  document.querySelectorAll("[data-my-practice]").forEach((b) => {
    b.disabled = !levelWords.length ||
      (b.dataset.myPractice === "article" && !nounCount);
    b.title = !levelWords.length ? `${myWordsLevelLabel(mwLevel)}-এ আগে কিছু শব্দ শেখো`
      : b.dataset.myPractice === "article" && !nounCount
        ? `${myWordsLevelLabel(mwLevel)}-এর আমার শব্দে এখনো কোনো noun নেই` : "";
  });
  const weakBtn = $("weak-practice-btn");
  if (weakBtn) {
    const weakCount = myWordsWeakPool(mwLevel).length;
    weakBtn.disabled = !weakCount;
    weakBtn.innerHTML = `↻ ${myWordsLevelLabel(mwLevel)} Weak শব্দ practice করো (${bn(weakCount)}টা) <span id="weak-stars"></span>`;
  }
  renderGameStars();

  if (!levelWords.length) {
    list.innerHTML = `<div class="search-empty my-words-empty">
      <div class="search-empty-icon" aria-hidden="true">🦜</div>
      <h3>${words.length
        ? `${myWordsLevelLabel(mwLevel)}-এ এখনো কোনো শব্দ শেখা হয়নি`
        : "এখনো কোনো শব্দ শেখা হয়নি"}</h3>
      <p class="muted">আজকের শব্দ পড়ে “শিখেছি” চাপ দিলে শেখা শব্দ এখানে জমা হবে।</p>
    </div>`;
    return;
  }
  const q = normalizeSearch(myWordsQuery);
  // Same ranking as Library search, inside the selected level pool:
  // a conjugated form ("steht") puts its base verb first here too.
  const filtered = !q ? levelWords : searchWords(myWordsQuery, levelWords);
  if (!filtered.length) {
    list.innerHTML = `<div class="search-empty">
      <div class="search-empty-icon" aria-hidden="true">🔍</div>
      <h3>আমার শব্দে পাওয়া যায়নি</h3>
      <p class="muted">“${esc(myWordsQuery.trim())}” ${myWordsLevelLabel(mwLevel)}-এর শেখা ${bn(levelWords.length)}টা শব্দের মধ্যে নেই। বানান বদলে দেখো।</p>
    </div>`;
    return;
  }
  const shown = filtered.slice(0, 300);
  const byDate = (a, b) =>
    String((progress.learnedAt || {})[b.id] || "").localeCompare(
      String((progress.learnedAt || {})[a.id] || "")) ||
    a.word.localeCompare(b.word, "de");
  let html = filtered.length > shown.length
    ? `<p class="muted my-words-note">${bn(filtered.length)}টার মধ্যে প্রথম ${bn(shown.length)}টা দেখাচ্ছি — search দিয়ে নির্দিষ্ট শব্দ খুঁজো।</p>` : "";
  if (q) {
    // Searching: one ranked list (base verb first), no topic grouping
    // that would bury the best match under a later heading.
    list.innerHTML = html +
      `<div class="word-list">${shown.map((w) =>
        libraryWordCard(w, { myWords: true })).join("")}</div>`;
    return;
  }
  for (const level of mwLevel === "ALL" ? ["A1", "A2", "B1", "B2", "C1", "C2"] : [mwLevel]) {
    const inLevel = shown.filter((w) => w.level === level);
    if (!inLevel.length) continue;
    if (mwLevel === "ALL") {
      const st = levelStats(level);
      html += `<h3 class="library-topic my-words-level">${level} <span class="muted">শেখা ${bn(st.learned)}টা</span></h3>`;
    }
    for (const topic of [...new Set(inLevel.map((w) => w.topic))]) {
      const inTopic = inLevel.filter((w) => w.topic === topic).sort(byDate);
      html += `<h4 class="my-words-topic">${esc(topic)} <span class="muted">(${bn(inTopic.length)}টা)</span></h4>
        <div class="word-list">${inTopic.map((w) => libraryWordCard(w, { myWords: true })).join("")}</div>`;
    }
  }
  list.innerHTML = html;
}

function myWordsShell(title, body) {
  gameShell(title, body, "my-words-game");
}
function closeMyWordsGame() {
  $("my-words-game").innerHTML = "";
  setContext(null, "mywords", true);
  renderMyWords();
}
const MY_WORDS_SEQUENCE = ["meaning", "article", "flashcard", "sentence"];
const MY_WORDS_STEP_LABELS = {
  meaning: "অর্থ game", article: "der/die/das",
  flashcard: "Flashcard", sentence: "Sentence বানাও",
};
function nextMyWordsStep(kind) {
  const i = MY_WORDS_SEQUENCE.indexOf(kind);
  return i >= 0 && i < MY_WORDS_SEQUENCE.length - 1
    ? MY_WORDS_SEQUENCE[i + 1] : null;
}
function myNextStepButton(kind) {
  const next = nextMyWordsStep(kind);
  return next
    ? `<button class="btn btn-primary btn-large" id="my-next-step" type="button">পরের ধাপ: ${MY_WORDS_STEP_LABELS[next]} →</button>`
    : "";
}
function wireMyNextStep(container, kind) {
  const next = nextMyWordsStep(kind);
  const btn = container.querySelector("#my-next-step");
  if (btn && next) btn.addEventListener("click", () => startMyWordsPractice(next));
}

function startMyWordsPractice(kind) {
  const level = myWordsLevel();
  const words = myWordsPool(level);
  if (!words.length) { renderMyWords(); return; }
  const area = $("my-words-game");
  const titles = {
    flashcard: `আমার শব্দ ${myWordsLevelLabel(level)} · Flashcard`,
    article: `আমার শব্দ ${myWordsLevelLabel(level)} · Article + অর্থ`,
    meaning: `আমার শব্দ ${myWordsLevelLabel(level)} · অর্থ game`,
  };
  if (kind === "sentence") { startSentenceMaking(words); return; }
  if (kind === "flashcard") {
    startFlashcards({ pool: words, containerId: "my-words-game", myStep: kind,
      starKey: `mywords-${level}-flashcard`,
      mascotId: "my-words-mascot", title: titles.flashcard,
      onReturn: closeMyWordsGame, returnLabel: "← আমার শব্দে ফিরো" });
  } else {
    startQuiz(kind, { pool: words, containerId: "my-words-game", myStep: kind,
      starKey: `mywords-${level}-${kind}`,
      mascotId: "my-words-mascot", title: titles[kind],
      onReturn: closeMyWordsGame, returnLabel: "← আমার শব্দে ফিরো" });
  }
  area.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" });
}

// Sentence making: user writes a German sentence with a learned word,
// Tia AI checks it (structured correct/feedback). If AI is unavailable,
// self-check fallback: reveal the example and mark পারলাম / পারলাম না.
// Either way the result goes through recordAnswer -> weak list wiring.
function startSentenceMaking(words) {
  const cards = shuffle(words).slice(0, 10);
  let i = 0, score = 0;
  const area = $("my-words-game");
  const stage = (mood, bubble, main) => gameStage(mood, bubble, main, "my-words-mascot");

  async function finish() {
    setContext(null, "sentence", true);
    const award = await awardStars(
      `mywords-${myWordsLevel()}-sentence`,
      score, cards.length);
    myWordsShell("আমার শব্দ · Sentence বানাও", stage(
      award.earned === 3 ? "celebrate" : award.earned ? "happy" : "sad",
      award.earned === 3 ? "হুররে! 🎉" : award.earned === 1 ? "আবার খেলো, আরও star আসবে! 💪" : "ভালো হচ্ছে! 💪", `
      <div class="progress-track"><div class="progress-fill" data-progress="100" style="width:100%"></div></div>
      <p class="game-question">Sentence practice শেষ ✍️</p>
      ${resultStarsHtml(award, score, cards.length)}
      <p class="muted">${score === cards.length
        ? "সব sentence ঠিক! অসাধারণ 🎉"
        : "যেগুলো পারোনি সেগুলো weak list-এ গেছে — weak practice-এ ঠিক করলেই বের হয়ে যাবে।"}</p>
      <div class="combined-actions">
        <button class="btn btn-ghost btn-large" id="sentence-return" type="button">← আমার শব্দে ফিরো</button>
        <button class="btn btn-primary btn-large" id="sentence-again" type="button">আবার খেলো</button>
      </div>`));
    if (award.earned === 3) { sfx.fanfare(); setTimeout(() => sfx.hurray(), 650); }
    area.querySelector("#sentence-return").addEventListener("click", closeMyWordsGame);
    area.querySelector("#sentence-again").addEventListener("click",
      () => startSentenceMaking(myWordsPool()));
  }

  function show() {
    if (i >= cards.length) { finish(); return; }
    const w = cards[i];
    setContext(w, "sentence", true, "sentence");
    let settled = false;
    myWordsShell("আমার শব্দ · Sentence বানাও", stage("curious",
      i === 0 ? "শব্দটা দিয়ে নিজে sentence বানাও! ✍️" : "", `
      <div class="game-progress">Sentence ${bn(i + 1)}/${bn(cards.length)} · Score ${bn(score)}</div>
      <div class="progress-track"><div class="progress-fill" data-progress="${Math.round((i / cards.length) * 100)}" style="width:${Math.round((i / cards.length) * 100)}%"></div></div>
      <article class="learn-card sentence-card">
        ${cardTopActions(w, "mywords")}
        <span class="question-label">✍️ এই শব্দ দিয়ে sentence বানাও</span>
        <div class="learn-word">${articleChip(w)}${wordDetailBtn(w)}${typePill(w)}</div>
        <div class="learn-meaning">${esc(w.meaning)}${englishHtml(w)}</div>
        ${w.plural ? `<div class="muted">Plural: ${esc(w.plural)}</div>` : ""}
      </article>
      <label class="sentence-label" for="sentence-input">তোমার German sentence:</label>
      <textarea id="sentence-input" class="sentence-input" rows="2" maxlength="300"
        placeholder="যেমন: ${esc(w.example)}"></textarea>
      <div class="game-feedback sentence-feedback" id="sentence-feedback" role="status"></div>
      <div class="combined-actions">
        <button class="btn btn-ghost btn-large" id="sentence-reveal" type="button">Example দেখো 👀</button>
        <button class="btn btn-primary btn-large" id="sentence-check" type="button">Tia check করুক ✓</button>
        <button class="btn btn-primary btn-large hidden" id="sentence-next" type="button">পরের শব্দ →</button>
      </div>
      <div class="answer-row hidden" id="sentence-self">
        <button class="answer-btn correct" id="sentence-know" type="button">পারলাম ✓</button>
        <button class="answer-btn wrong" id="sentence-dont" type="button">পারলাম না ✗</button>
      </div>`));
    const input = area.querySelector("#sentence-input");
    const feedback = area.querySelector("#sentence-feedback");
    input.focus({ preventScroll: true });

    async function settle(correct, html) {
      if (settled) return;
      settled = true;
      if (correct) score += 1;
      feedback.innerHTML = html;
      if (correct) { sfx.correct(); setMascot("my-words-mascot", "happy", pick(MASCOT_PRAISE)); }
      else { sfx.wrong(); setMascot("my-words-mascot", "sad", pick(MASCOT_COMFORT)); }
      await recordAnswer(w, correct);
      area.querySelector("#sentence-check").classList.add("hidden");
      area.querySelector("#sentence-reveal").classList.add("hidden");
      area.querySelector("#sentence-self").classList.add("hidden");
      const next = area.querySelector("#sentence-next");
      next.classList.remove("hidden");
      next.focus({ preventScroll: true });
    }
    function selfCheck(note) {
      if (settled) return;
      feedback.innerHTML = `${esc(note)}<br><span class="de">${esc(w.example)}</span> ${speakSentenceBtn(w.example)}<br>
        <span class="bn">${esc(w.exampleBn)}</span><br>নিজের sentence-এর সাথে মিলিয়ে বলো, পারলে কিনা:`;
      area.querySelector("#sentence-self").classList.remove("hidden");
    }

    area.querySelector("#sentence-reveal").addEventListener("click", () =>
      selfCheck("Example টা দেখো:"));
    area.querySelector("#sentence-know").addEventListener("click", () =>
      settle(true, "✓ বাহ, নিজেই পেরেছো! +১০ XP"));
    area.querySelector("#sentence-dont").addEventListener("click", () =>
      settle(false, `✗ কোনো ব্যাপার না — শব্দটা weak list-এ রাখলাম, পরে আবার practice হবে।<br><span class="de">${esc(w.example)}</span> ${speakSentenceBtn(w.example)}`));
    area.querySelector("#sentence-next").addEventListener("click", () => { i += 1; show(); });
    area.querySelector("#sentence-check").addEventListener("click", async () => {
      if (settled) return;
      const text = input.value.trim();
      if (!text) { feedback.textContent = "আগে sentence টা লেখো তো! ✍️"; input.focus({ preventScroll: true }); return; }
      if (aiCountToday() >= AI_DAILY_LIMIT) {
        selfCheck("আজ Tia একটু বিশ্রামে আছে — নিজে check করো:");
        return;
      }
      const owner = currentAskOwner(), generation = askGeneration;
      const btn = area.querySelector("#sentence-check");
      btn.disabled = true;
      btn.textContent = "Tia check করছে… 🦜";
      setMascot("my-words-mascot", "curious", "দেখছি… 🤔");
      try {
        const res = await fetch(window.dwApi ? window.dwApi("/api/ai") : "/api/ai", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "sentence", message: text,
            context: { wordId: w.id, word: w.word, article: w.article || "",
              plural: w.plural || "", meaning: w.meaning, topic: w.topic,
              type: w.type, level: w.level, source: "sentence", answered: true } }),
        });
        const data = await res.json().catch(() => ({}));
        if (generation !== askGeneration || currentAskOwner() !== owner) return;
        if (res.ok && data.sentence) {
          bumpAiCount(owner);
          const r = data.sentence;
          await settle(Boolean(r.correct),
            `${r.correct ? "✓ ঠিক হয়েছে! +১০ XP" : "✗ একটু ভুল আছে — শব্দটা weak list-এ রাখলাম।"}` +
            (r.feedback ? `<br>${esc(r.feedback)}` : "") +
            (r.corrected && r.corrected !== text
              ? `<br><span class="de">${esc(r.corrected)}</span> ${speakBtn(r.corrected, "ঠিক sentence-টা শোনো")}` : ""));
          return;
        }
        btn.disabled = false;
        btn.textContent = "Tia check করুক ✓";
        selfCheck(data.error === "ai_not_configured"
          ? "Tia এখন একটু ব্যস্ত — নিজে check করো:"
          : data.error === "quota" || data.error === "rate_limited"
            ? "আজ অনেক check হয়ে গেছে — নিজে check করো:"
            : "Check করতে সমস্যা হলো — নিজে check করো:");
      } catch (e) {
        if (generation !== askGeneration || currentAskOwner() !== owner) return;
        btn.disabled = false;
        btn.textContent = "Tia check করুক ✓";
        selfCheck("Internet-এ সমস্যা হচ্ছে — নিজে check করো:");
      }
    });
  }
  show();
  area.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" });
}

function renderProgress() {
  const perLevel = ["A1", "A2", "B1"].map((lv) => levelStats(lv));
  const grammarDone = ["A1", "A2", "B1"].reduce((n, lv) =>
    n + GRAMMAR_LEVELS[lv].filter((t) =>
      progress.grammar && progress.grammar.done.includes(t.id)).length, 0);
  const grammarTotal = ["A1", "A2", "B1"].reduce((n, lv) => n + GRAMMAR_LEVELS[lv].length, 0);
  $("progress-summary").innerHTML = `
    <div class="progress-top-stats">
      <div class="progress-top-stat"><strong>${bn(progress.learned.length)}</strong><span>শব্দ শেখা</span></div>
      <div class="progress-top-stat"><strong>${bn(progress.streak)} 🔥</strong><span>দিনের streak</span></div>
      <div class="progress-top-stat"><strong>${bn(grammarDone)}/${bn(grammarTotal)}</strong><span>Grammar topic</span></div>
    </div>
    <div class="level-stats-grid">${perLevel.map((st) => `
      <button class="level-stat-card${st.level === progress.level ? " active" : ""}" type="button"
        data-progress-level="${st.level}" aria-label="${st.level}-এর শেখা ${bn(st.learned)}টা শব্দ দেখো">
        <strong>${st.level}${st.level === progress.level ? " · চলছে" : ""}</strong>
        <span class="level-stat-count">${bn(st.learned)}<small>/${bn(st.total)}টা শেখা</small></span>
        <span class="progress-track"><span class="progress-fill" style="width:${st.pct}%"></span></span>
        ${st.weak ? `<span class="level-stat-weak">weak ${bn(st.weak)}টা</span>` : ""}
      </button>`).join("")}
      <button class="level-stat-card level-stat-mix" type="button" data-progress-level="ALL"
        aria-label="সব level মিলিয়ে শেখা ${bn(progress.learned.length)}টা শব্দ দেখো">
        <strong>সব মিক্স</strong>
        <span class="level-stat-count">${bn(progress.learned.length)}<small>টা শেখা</small></span>
        <span class="level-stat-weak">${perLevel.map((st) => `${st.level} ${bn(st.learned)}`).join(" · ")}</span>
      </button>
    </div>`;
  document.querySelectorAll("[data-progress-level]").forEach((card) =>
    card.addEventListener("click", () => {
      myWordsLevelChoice = card.dataset.progressLevel;
      renderMyWords();
      const target = $("my-words-card");
      if (target) target.scrollIntoView({
        behavior: reducedMotion() ? "auto" : "smooth", block: "start" });
    }));
  renderLeague();
  renderMyWords();
}

function validCustomTarget(value) {
  const n = Math.floor(Number(value));
  return Number.isFinite(n) && n >= 1 && n <= 100 ? n : null;
}

async function setDailyTarget(level, n) {
  const valid = validCustomTarget(n);
  if (!valid || !LEVELS.some((l) => l.id === level)) return;
  if (!progress.dailyTargets) progress.dailyTargets = {};
  progress.dailyTargets[level] = valid;
  if (level === progress.level) progress.dailyTarget = valid;
  // Apply to today's set immediately (learned words are never dropped).
  resizeTodaySetForTarget(level, valid);
  await persist();
  preserveScroll(() => renderHome()); // word list + goal + controls
  renderSettings();
  renderProgress();
  showToast(`${level}-এর daily target এখন ${bn(valid)}টা শব্দ ✓`);
}

function renderSettings() {
  renderProfileAvatars();
  renderVocabExport();
  const nameInput = $("settings-name");
  if (nameInput && document.activeElement !== nameInput) {
    nameInput.value = displayName();
  }
  $("settings-levels").innerHTML = LEVELS.map((l) => `
    <button class="option ${progress.level === l.id ? "selected" : ""}" data-level="${l.id}" ${l.available ? "" : "disabled"}>
      ${l.label}${l.available ? "" : " (শীঘ্রই আসছে)"}
    </button>`).join("");
  const targetsBox = $("settings-level-targets");
  if (targetsBox) {
    targetsBox.innerHTML = LEVELS.filter((l) => l.available).map((l) => {
      const cur = dailyTargetFor(l.id);
      return `<div class="level-target-row" data-level-target-row="${l.id}">
        <p class="level-target-head"><strong>${l.id}</strong>
          <span class="muted">এখন প্রতিদিন <strong>${bn(cur)}টা</strong> শব্দ</span></p>
        <div class="option-row" role="group" aria-label="${l.id} প্রতিদিন কয়টা শব্দ">
          ${[5, 10, 15, 20].map((n) => `<button class="option${cur === n ? " selected" : ""}"
            data-level-target="${l.id}" data-target="${n}" type="button">${bn(n)}টা</button>`).join("")}
        </div>
        <div class="custom-target-row">
          <label for="settings-custom-${l.id}">${l.id}-এর জন্য নিজের সংখ্যা (১–১০০):</label>
          <input id="settings-custom-${l.id}" type="number" min="1" max="100" placeholder="৩০"
            value="${[5, 10, 15, 20].includes(cur) ? "" : cur}">
          <button class="btn btn-ghost" type="button" data-level-custom-btn="${l.id}">এই সংখ্যাটাই নাও</button>
        </div>
      </div>`;
    }).join("");
    targetsBox.querySelectorAll("[data-level-target]").forEach((b) =>
      b.addEventListener("click", () =>
        setDailyTarget(b.dataset.levelTarget, Number(b.dataset.target))));
    targetsBox.querySelectorAll("[data-level-custom-btn]").forEach((b) =>
      b.addEventListener("click", () => {
        const input = $(`settings-custom-${b.dataset.levelCustomBtn}`);
        const n = validCustomTarget(input && input.value);
        if (!n) { if (input) input.focus(); return; }
        setDailyTarget(b.dataset.levelCustomBtn, n);
      }));
  }
  document.querySelectorAll("#settings-levels .option").forEach((b) => {
    b.addEventListener("click", () => switchDailyLevel(b.dataset.level));
  });
}

function renderAll() {
  renderGameStars();
  renderHome();
  renderPath();
  renderProgress();
  renderSettings();
  renderLibrary();
  renderGrammar();
}

// ---------- Grammar (A1/A2/B1 segments, all built serially) ----------
// List view: level segment selector + numbered cards, all open, done ✓
// from progress.grammar.done (A1 ids original; A2/B1 ids namespaced).
// Detail view: Bengali explanation, scrollable tables, examples, 4-question
// practice with instant feedback, sticky action bar (list / mark done /
// next topic within the same level). Practice answers live in memory.
let grammarTopicId = null; // null = topic list, otherwise a GRAMMAR id
let grammarLevel = null; // "A1" | "A2" | "B1"; defaults to progress.level
const grammarAnswers = {}; // topicId -> { questionIndex: chosenOptionIndex }
const grammarAttempts = {}; // topicId -> sampled practice questions (this attempt)

// Each attempt samples 4 questions at random from the topic's question
// bank (14 per topic) and shuffles the options, so practice is never
// the same twice. Reopening a topic or pressing redo starts fresh;
// the done checkmark is untouched.
function sampleGrammarPractice(topic) {
  return shuffle(topic.practice).slice(0, 4).map((q) => {
    const order = shuffle(q.options.map((_, i) => i));
    return { ...q, options: order.map((i) => q.options[i]),
      answer: order.indexOf(q.answer) };
  });
}
function resetGrammarPractice(topic) {
  grammarAttempts[topic.id] = sampleGrammarPractice(topic);
  grammarAnswers[topic.id] = {};
}

// **bold** markers in grammar.js text -> <strong>, everything else escaped.
const gRich = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");

function grammarDoneSet() {
  return new Set(progress && progress.grammar ? progress.grammar.done : []);
}

function renderGrammar() {
  const box = $("grammar-content");
  if (!box || !progress) return;
  const topic = GRAMMAR.find((t) => t.id === grammarTopicId);
  if (topic) renderGrammarDetail(box, topic);
  else renderGrammarList(box);
}

function renderGrammarList(box) {
  const done = grammarDoneSet();
  if (!grammarLevel || !GRAMMAR_LEVELS[grammarLevel] ||
      !GRAMMAR_LEVELS[grammarLevel].length)
    grammarLevel = GRAMMAR_LEVELS[progress.level] &&
      GRAMMAR_LEVELS[progress.level].length ? progress.level : "A1";
  const topics = GRAMMAR_LEVELS[grammarLevel];
  const doneCount = topics.filter((t) => done.has(t.id)).length;
  const pct = topics.length ? Math.round((doneCount / topics.length) * 100) : 0;
  const levelsHtml = `
    <div class="grammar-levels" role="tablist" aria-label="Grammar level">
      ${Object.keys(GRAMMAR_LEVELS).map((lv) => {
        const lvTopics = GRAMMAR_LEVELS[lv];
        const lvDone = lvTopics.filter((t) => done.has(t.id)).length;
        const label = lvTopics.length
          ? `${bn(lvDone)}/${bn(lvTopics.length)}` : "শীঘ্রই আসছে";
        return `<button class="grammar-level-btn${lv === grammarLevel ? " active" : ""}" data-grammar-level="${lv}" type="button" role="tab" aria-selected="${lv === grammarLevel}">${lv} <span class="grammar-level-count">${label}</span></button>`;
      }).join("")}
    </div>`;
  if (!topics.length) {
    const planned = GRAMMAR_COMING_SOON[grammarLevel] || [];
    box.innerHTML = `${levelsHtml}
    <div class="card grammar-coming-soon">
      <p class="grammar-coming-soon-badge">শীঘ্রই আসছে 🚧</p>
      <h3>${grammarLevel} Grammar তৈরি হচ্ছে</h3>
      <p class="muted">${grammarLevel}-এর topic গুলো A1-এর মতোই সিরিয়ালে, বাংলায় ব্যাখ্যা, table, উদাহরণ আর practice সহ আসবে। আপাতত নিচে topic-এর তালিকাটা দেখে রাখো:</p>
      <ol class="grammar-coming-soon-list">
        ${planned.map((name) => `<li>${esc(name)}</li>`).join("")}
      </ol>
    </div>`;
    box.querySelectorAll("[data-grammar-level]").forEach((b) =>
      b.addEventListener("click", () => {
        grammarLevel = b.dataset.grammarLevel;
        preserveScroll(() => renderGrammar());
      }));
    return;
  }
  box.innerHTML = `${levelsHtml}
    <div class="card grammar-progress-card">
      <div class="grammar-progress-head">
        <strong>✎ ${grammarLevel} Grammar progress</strong>
        <span class="grammar-progress-count">${bn(doneCount)}/${bn(topics.length)}টা topic শেষ (${bn(pct)}%)</span>
      </div>
      <div class="progress-track progress-track-wide"><div class="progress-fill" style="width:${pct}%"></div></div>
      <p class="muted grammar-progress-note">${doneCount === topics.length
        ? `${grammarLevel}-এর সবগুলো topic শেষ! 🎉 মাঝে মাঝে আবার পড়ে revision দাও।`
        : "সিরিয়াল ধরে একটা একটা করে শেষ করো — সব topic খোলা আছে, যেকোনোটা থেকে শুরু করা যায়।"}</p>
    </div>
    <div class="grammar-list">
      ${topics.map((t, i) => `
        <button class="grammar-card ${done.has(t.id) ? "done" : ""}" data-grammar-topic="${t.id}" type="button">
          <span class="grammar-num">${done.has(t.id) ? "✓" : bn(i + 1)}</span>
          <span class="grammar-card-text">
            <strong>${esc(t.title)}</strong>
            <small>${esc(t.chapter)}${done.has(t.id) ? " · শেষ ✓" : ""}</small>
          </span>
          <span class="grammar-card-arrow" aria-hidden="true">›</span>
        </button>`).join("")}
    </div>`;
  box.querySelectorAll("[data-grammar-level]").forEach((b) =>
    b.addEventListener("click", () => {
      grammarLevel = b.dataset.grammarLevel;
      preserveScroll(() => renderGrammar());
    }));
  box.querySelectorAll("[data-grammar-topic]").forEach((b) =>
    b.addEventListener("click", () => openGrammarTopic(b.dataset.grammarTopic)));
}

function openGrammarTopic(id) {
  grammarTopicId = id;
  const topic = GRAMMAR.find((t) => t.id === id);
  if (topic) { grammarLevel = topic.level; resetGrammarPractice(topic); }
  renderGrammar();
  window.scrollTo(0, 0);
}

function grammarTableHtml(table) {
  return `
    <div class="grammar-table-block">
      ${table.title ? `<h4>${esc(table.title)}</h4>` : ""}
      <div class="grammar-table-wrap">
        <table class="grammar-table">
          <thead><tr>${table.head.map((h) => `<th>${gRich(h)}</th>`).join("")}</tr></thead>
          <tbody>${table.rows.map((r) =>
            `<tr>${r.map((c) => `<td>${gRich(c)}</td>`).join("")}</tr>`).join("")}
          </tbody>
        </table>
      </div>
    </div>`;
}

function renderGrammarDetail(box, topic) {
  const levelTopics = GRAMMAR_LEVELS[topic.level] || GRAMMAR;
  const idx = levelTopics.indexOf(topic);
  const done = grammarDoneSet().has(topic.id);
  const next = levelTopics[idx + 1] || null;
  if (!grammarAttempts[topic.id]) resetGrammarPractice(topic);
  const practice = grammarAttempts[topic.id];
  const answers = grammarAnswers[topic.id] || {};
  const answered = practice.filter((_, qi) => answers[qi] !== undefined).length;
  const score = practice.filter((p, qi) => answers[qi] === p.answer).length;
  const practiceDone = answered === practice.length;
  setGrammarContext(topic);

  box.innerHTML = `
    <button class="btn btn-ghost btn-small grammar-back" id="grammar-back" type="button">← সব topic</button>
    <article class="card grammar-detail">
      <div class="grammar-detail-head">
        <p class="eyebrow">Grammar ${esc(topic.level)} · ${bn(idx + 1)}/${bn(levelTopics.length)} · ${esc(topic.chapter)}${done ? " · শেষ ✓" : ""}</p>
        <button class="ask-tia-pill grammar-ask-pill" data-ask-grammar="${esc(topic.id)}" type="button" title="এই topic নিয়ে Tia-কে জিজ্ঞেস করো" aria-label="Ask Tia about this grammar topic"><img src="${TIA_ASSETS.logo}" alt="" aria-hidden="true">Ask Tia</button>
      </div>
      <h3 class="grammar-title">${esc(topic.title)}</h3>
      <div class="grammar-intro">${topic.intro.map((p) => `<p>${gRich(p)}</p>`).join("")}</div>
      ${(topic.tables || []).map(grammarTableHtml).join("")}
      <h4 class="grammar-subhead">উদাহরণ</h4>
      <div class="grammar-examples">
        ${topic.examples.map((e) => `
          <div class="grammar-example">
            <span class="de">${esc(e.de)}</span>
            ${speakBtn(e.de, "বাক্যটা শোনো")}
            <span class="bn">${esc(e.bn)}</span>
          </div>`).join("")}
      </div>
      <div class="grammar-help">
        <span>কোথাও আটকে গেলে Tia-কে জিজ্ঞেস করো — সে এই topic-টাই বুঝিয়ে দেবে 🦜</span>
        <button class="ask-tia-pill grammar-ask-pill" data-ask-grammar="${esc(topic.id)}" type="button" title="এই topic নিয়ে Tia-কে জিজ্ঞেস করো"><img src="${TIA_ASSETS.logo}" alt="" aria-hidden="true">Ask Tia</button>
      </div>
      <h4 class="grammar-subhead">ছোট্ট practice <span class="muted">(প্রতিবার নতুন ${bn(practice.length)}টা প্রশ্ন · মোট ${bn(topic.practice.length)}টার bank থেকে)</span></h4>
      <div class="grammar-practice">
        ${practice.map((p, qi) => {
          const chosen = answers[qi];
          return `
          <div class="grammar-q" data-grammar-q="${qi}">
            <p class="grammar-q-text"><span class="grammar-q-num">${bn(qi + 1)}</span> ${esc(p.q)}</p>
            <div class="grammar-options">
              ${p.options.map((opt, oi) => {
                let cls = "";
                if (chosen !== undefined) {
                  if (oi === p.answer) cls = " correct";
                  else if (oi === chosen) cls = " wrong";
                }
                return `<button class="grammar-option${cls}" data-grammar-opt="${oi}" type="button" ${chosen !== undefined ? "disabled" : ""}>${esc(opt)}</button>`;
              }).join("")}
            </div>
            ${chosen !== undefined ? `
              <p class="grammar-feedback ${chosen === p.answer ? "ok" : "bad"}">
                ${chosen === p.answer ? "ঠিক! ✓" : "ভুল হয়েছে।"} ${esc(p.explain)}
              </p>` : ""}
          </div>`;
        }).join("")}
      </div>
      <p class="grammar-score" id="grammar-score">${practiceDone
        ? `Practice শেষ! Score: <strong>${bn(score)}/${bn(practice.length)}</strong>${done ? "" : " — এবার নিচে “শেষ করেছি ✓” চাপ দাও।"}`
        : `উত্তর দিয়েছো ${bn(answered)}/${bn(practice.length)}টা${answered ? ` · ঠিক ${bn(score)}টা` : ""}`}</p>
      <button class="btn btn-ghost grammar-redo-btn" id="grammar-redo-btn" type="button">🔀 নতুন প্রশ্ন দিয়ে আবার practice করো</button>
    </article>
    <div class="grammar-action-bar">
      <button class="btn btn-ghost" id="grammar-list-btn" type="button">← তালিকা</button>
      <button class="btn ${done ? "btn-secondary" : "btn-primary"} ${practiceDone && !done ? "grammar-suggest" : ""}" id="grammar-done-btn" type="button">
        ${done ? "শেষ ✓ (আবার খুলতে চাপ দাও)" : "শেষ করেছি ✓"}
      </button>
      ${next
        ? `<button class="btn btn-ghost" id="grammar-next-btn" type="button">পরের topic →</button>`
        : `<button class="btn btn-ghost" id="grammar-next-btn" type="button">তালিকায় ফিরে যাও</button>`}
    </div>`;

  $("grammar-redo-btn").addEventListener("click", () => {
    resetGrammarPractice(topic);
    preserveScroll(() => renderGrammar());
  });
  $("grammar-back").addEventListener("click", () => { grammarTopicId = null; renderGrammar(); window.scrollTo(0, 0); });
  $("grammar-list-btn").addEventListener("click", () => { grammarTopicId = null; renderGrammar(); window.scrollTo(0, 0); });
  $("grammar-next-btn").addEventListener("click", () => {
    if (next) openGrammarTopic(next.id);
    else { grammarTopicId = null; renderGrammar(); window.scrollTo(0, 0); }
  });
  $("grammar-done-btn").addEventListener("click", async () => {
    const set = grammarDoneSet();
    if (set.has(topic.id)) set.delete(topic.id);
    else { set.add(topic.id); sfx.correct(); }
    progress.grammar.done = GRAMMAR.filter((t) => set.has(t.id)).map((t) => t.id);
    await persist();
    preserveScroll(() => renderGrammar());
    renderProgress();
  });
  box.querySelectorAll(".grammar-q").forEach((qEl) => {
    const qi = Number(qEl.dataset.grammarQ);
    qEl.querySelectorAll("[data-grammar-opt]").forEach((b) =>
      b.addEventListener("click", () => {
        if (!grammarAnswers[topic.id]) grammarAnswers[topic.id] = {};
        if (grammarAnswers[topic.id][qi] !== undefined) return;
        const oi = Number(b.dataset.grammarOpt);
        const p = practice[qi];
        grammarAnswers[topic.id][qi] = oi;
        if (oi === p.answer) sfx.correct(); else sfx.wrong();
        // In-place feedback only: re-rendering the whole topic page
        // replaced the focused option and jumped the scroll to top.
        qEl.querySelectorAll("[data-grammar-opt]").forEach((opt) => {
          const o = Number(opt.dataset.grammarOpt);
          opt.disabled = true;
          if (o === p.answer) opt.classList.add("correct");
          else if (o === oi) opt.classList.add("wrong");
        });
        const fb = document.createElement("p");
        fb.className = `grammar-feedback ${oi === p.answer ? "ok" : "bad"}`;
        fb.textContent = `${oi === p.answer ? "ঠিক! ✓" : "ভুল হয়েছে।"} ${p.explain}`;
        qEl.appendChild(fb);
        const ans = grammarAnswers[topic.id];
        const answeredNow = practice.filter((_, k) => ans[k] !== undefined).length;
        const scoreNow = practice.filter((pp, k) => ans[k] === pp.answer).length;
        const scoreEl = $("grammar-score");
        if (scoreEl) scoreEl.innerHTML = answeredNow === practice.length
          ? `Practice শেষ! Score: <strong>${bn(scoreNow)}/${bn(practice.length)}</strong>${grammarDoneSet().has(topic.id) ? "" : " — এবার নিচে “শেষ করেছি ✓” চাপ দাও।"}`
          : `উত্তর দিয়েছো ${bn(answeredNow)}/${bn(practice.length)}টা · ঠিক ${bn(scoreNow)}টা`;
        const doneBtn = $("grammar-done-btn");
        if (doneBtn && answeredNow === practice.length &&
            !grammarDoneSet().has(topic.id))
          doneBtn.classList.add("grammar-suggest");
      }));
  });
}

// ---------- Library ----------
let libraryMode = "words"; // "words" | "books" (Library segmented control)
let libraryLevel = null; // null = level list, otherwise a level id like "A1"
let libraryQuery = "";
let libraryType = "all"; // word-type filter inside a level / search results
const LIBRARY_TYPE_ORDER = ["noun", "verb", "separable", "adjective", "adverb",
  "preposition", "pronoun", "question word", "number", "conjunction"];
function libraryTypeChips(words) {
  const counts = {};
  words.forEach((w) => { const t = wordType(w); counts[t] = (counts[t] || 0) + 1;
    if (w.separable) counts.separable = (counts.separable || 0) + 1; });
  const types = LIBRARY_TYPE_ORDER.filter((t) => counts[t]);
  if (!types.length) return "";
  const chip = (value, label, count) =>
    `<button class="lib-type-chip${libraryType === value ? " active" : ""}" data-library-type="${value}" type="button" aria-pressed="${libraryType === value}">${label} <span class="lib-type-count">${bn(count)}</span></button>`;
  return `<div class="lib-type-filter" role="group" aria-label="Wortart filter">${
    chip("all", "Alle", words.length)}${types.map((t) =>
      chip(t, typeLabelDe(t), counts[t])).join("")}</div>`;
}
function wireLibraryTypeChips(box) {
  box.querySelectorAll("[data-library-type]").forEach((b) =>
    b.addEventListener("click", () => { libraryType = b.dataset.libraryType; preserveScroll(() => renderLibrary()); }));
}
function filterByLibraryType(words) {
  if (libraryType === "all") return words;
  if (libraryType === "separable") return words.filter((w) => w.separable);
  return words.filter((w) => wordType(w) === libraryType);
}

function normalizeSearch(value) {
  return String(value || "")
    .toLowerCase()
    .replaceAll("ß", "ss")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    // Keep \p{M}: Bengali vowel signs are combining marks, dropping
    // them made পেশা and পাশে normalize to the same string.
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, " ")
    .trim();
}
function expandedSearch(value) {
  return normalizeSearch(String(value || "")
    .replaceAll("ä", "ae").replaceAll("ö", "oe")
    .replaceAll("ü", "ue").replaceAll("Ä", "Ae")
    .replaceAll("Ö", "Oe").replaceAll("Ü", "Ue"));
}
// Banglish search: students often type the Bengali meaning in Roman
// letters ("cha" for চা, "boi" for বই, "pani" for পানি). We romanize
// each Bengali meaning once and fold both sides to one canonical key,
// so spelling variants people actually type all land on the same key:
// ph/f (phol = fol, ফল), j/z (zol = jol, জল), sh/s (shanti = santi,
// শান্তি), ch/c (cha = ca, চা), bh/b/v, double vowels (paani = pani,
// boi = boy). Ranking stays German exact > English/Bengali exact >
// Banglish, so "cha" finds der Tee without burying a real German or
// English match, and "tee"/"buch" still put Tee/Buch first.
const BN_CONSONANT = {
  "ক": "k", "খ": "kh", "গ": "g", "ঘ": "gh", "ঙ": "ng",
  "চ": "ch", "ছ": "chh", "জ": "j", "ঝ": "jh", "ঞ": "n",
  "ট": "t", "ঠ": "th", "ড": "d", "ঢ": "dh", "ণ": "n",
  "ত": "t", "থ": "th", "দ": "d", "ধ": "dh", "ন": "n",
  "প": "p", "ফ": "f", "ব": "b", "ভ": "bh", "ম": "m",
  "য": "j", "র": "r", "ল": "l", "শ": "sh", "ষ": "sh",
  "স": "s", "হ": "h", "ড়": "r", "ঢ়": "rh", "য়": "y", "ৎ": "t",
};
const BN_VOWEL = {
  "অ": "o", "আ": "a", "ই": "i", "ঈ": "i", "উ": "u", "ঊ": "u",
  "ঋ": "ri", "এ": "e", "ঐ": "oi", "ও": "o", "ঔ": "ou",
};
const BN_VOWEL_SIGN = {
  "া": "a", "ি": "i", "ী": "i", "ু": "u", "ূ": "u", "ৃ": "ri",
  "ে": "e", "ৈ": "oi", "ো": "o", "ৌ": "ou",
};
function romanizeBengaliToken(token) {
  // NFC decomposes precomposed য়/ড়/ঢ় into consonant + nukta.
  const chars = [...String(token || "").normalize("NFC")];
  let out = "";
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    // Nukta forms written decomposed: ড + ় = ড়, য + ় = য়.
    const pair = chars[i + 1] === "়" ? ch + "়" : "";
    const cons = BN_CONSONANT[pair] || BN_CONSONANT[ch];
    if (cons) {
      if (pair && BN_CONSONANT[pair]) i++;
      const next = chars[i + 1] || "";
      if (next === "্") { // virama: no inherent vowel (স্কুল -> skul)
        out += cons;
        i++;
        // য-ফলা / ব-ফলা glide: ব্যাংক -> byank, স্বাগত -> shagoto.
        if (chars[i + 1] === "য") { out += "y"; i++; }
        else if (chars[i + 1] === "ব") i++;
        else continue;
        if (BN_VOWEL_SIGN[chars[i + 1] || ""]) {
          out += BN_VOWEL_SIGN[chars[i + 1]];
          i++;
        }
      } else if (BN_VOWEL_SIGN[next]) {
        out += cons + BN_VOWEL_SIGN[next];
        i++;
      } else if (i === chars.length - 1 && out) {
        out += cons; // final consonant drops the inherent vowel
      } else if (out && BN_CONSONANT[next] &&
          BN_VOWEL_SIGN[chars[i + 2] || ""]) {
        // Inherent vowel drops before a signed syllable:
        // মুরগি -> murgi, সরকার -> sorkar, সবজি -> sobji.
        // (কেমন -> kemon and কলম -> kolom keep it: no sign follows.)
        out += cons;
      } else {
        out += cons + "o";
      }
    } else if (BN_VOWEL[ch]) {
      out += BN_VOWEL[ch];
    } else if (ch === "ং") out += "ng";
    else if (ch === "ঃ") out += "h";
    else if (/[a-z0-9]/i.test(ch)) out += ch.toLowerCase();
    // ঁ, ় and anything else: no sound of its own here.
  }
  return out;
}
function banglishFold(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    // Glide spellings of ওয়া/য়া: khawa = khaoa = khaua = khaoya (খাওয়া),
    // jawa/jaoya (যাওয়া), dewa/deoya (দেওয়া), howa/hoya (হওয়া).
    .replace(/aoya|aowa|awa|aua/g, "aoa")
    .replace(/([aeiou])w([aeiou])/g, "$1o$2")
    .replace(/([aeiou])y([aeiou])/g, "$1o$2")
    .replace(/au(?= |$)/g, "ao")
    .replace(/chh/g, "c").replace(/ch/g, "c")
    .replace(/(^| )ks/g, "$1k") // ক্ষমা: kshoma = khoma
    .replace(/sh/g, "s").replace(/zh/g, "j").replace(/jh/g, "j")
    .replace(/ph/g, "f").replace(/bh/g, "b").replace(/v/g, "b")
    .replace(/kh/g, "k").replace(/gh/g, "g")
    .replace(/th/g, "t").replace(/dh/g, "d")
    .replace(/z/g, "j")
    .replace(/aa+/g, "a").replace(/ee+/g, "i").replace(/ii+/g, "i")
    .replace(/oo+/g, "u").replace(/uu+/g, "u")
    .replace(/([bcdfgjklmnpqrst])\1+/g, "$1") // double letters: amma, khubbb
    .replace(/ng(?=[bcdfgjklmnpqrstvwxz])/g, "n")
    .replace(/oy/g, "oi").replace(/ay/g, "ai").replace(/ey/g, "ei")
    .replace(/y(?= |$)/g, "i") // bari = bary, khai = khay
    .replace(/ou/g, "o")
    .trim();
}
function banglishForms(meaning) {
  // Folded romanization of every meaning token ("চা" -> "ca",
  // "বই" -> "boi") plus the whole phrase for multi-word queries.
  const raw = String(meaning || "")
    .split(/[;,/()[\]{}:।!?'"“”‘’\-–—]+/)
    .flatMap((part) => part.trim().split(/\s+/))
    .map(romanizeBengaliToken)
    .filter(Boolean);
  const tokens = raw.map(banglishFold).filter(Boolean);
  // Spelling variants of the same token: final -o people add
  // (বড় bor -> boro, ছোট chhot -> choto) and ন্য pronounced nno
  // (ধন্যবাদ dhonybad -> dhonnobad).
  const variants = raw.flatMap((t) => {
    const out = [
      /[^aeiou]$/.test(t) && t.length >= 2 ? t + "o" : "",
      t.includes("ny") ? t.replace(/ny/g, "nno") : "",
      // Inherent vowel written or dropped: kolom = klom, kemon = kmon,
      // manush = mansh, shohor = shhor.
      t.replace(/([bcdfgjklmnpqrst])o(?=[bcdfgjklmnpqrst])/, "$1"),
      t.replace(/([bcdfgjklmnpqrst])y/, "$1"), // byank = bank
      t.replace(/([bcdfgjklmnpqrst])r/, "$1"), // brishti = bisti
      t.replace(/u(?=[bcdfgjklmnpqrst]+$)/, ""), // manush = mansh
      /^s[bcdfgjklmnpqrst]/.test(t) ? "i" + t : "", // skul = iskul
      t.replace(/e$/, "a"), // biye = biya
      // Verb suffixes people type instead of the dictionary -আ form:
      // khawa -> khaite/khete/khai, kora -> korte, pora -> porte,
      // lekha -> lekhte, dekha -> dekhte, shona -> shunte, ghumano.
      t.replace(/oya$|owa$|wa$|ya$/, "ite"),
      t.replace(/oya$|owa$|wa$|ya$/, "ete").replace(/aete$/, "ete"), // khete
      t.replace(/oya$|owa$|wa$|ya$/, "i"),
      t.replace(/a$/, "te"),
      t.replace(/a$/, "te").replace(/o(?=[bcdfgjklmnpqrst]te$)/, "u"),
      t.replace(/a$/, "ano"),
      t.replace(/a$/, "e"),
    ];
    return out;
  }).map(banglishFold).filter(Boolean);
  return {
    tokens: [...new Set([...tokens, ...variants])],
    phrase: tokens.join(" "),
  };
}
// Search ranking (Alamin): searching a conjugated form ("steht", "ging",
// "aufgestanden") must put the base verb FIRST, then the words whose
// examples merely use that form. So we build a form -> word index from
// the built-in conjugation engine (Präsens/Präteritum/Perfekt/Imperativ,
// separable split forms like "steht auf", pronoun phrases like
// "ich stehe auf") plus noun plural/genitiv forms, and rank by tier:
// exact headword > exact conjugated/noun form > exact English token /
// Bengali meaning > headword prefix > example contains > topic/other.
let searchFormIndex = null;
function addSearchForm(index, form, w, strength) {
  if (!form) return;
  for (const key of new Set([normalizeSearch(form), expandedSearch(form)])) {
    if (!key) continue;
    let byId = index.get(key);
    if (!byId) index.set(key, byId = new Map());
    const prev = byId.get(w.id);
    if (!prev || strength > prev.strength) byId.set(w.id, { w, strength });
  }
}
const SEARCH_FORM_STOP = new Set(("mich dich sich uns euch sie es er ich du wir ihr " +
  "hat ist habe hast haben habt bin bist sind seid hatte war zu").split(" "));
// Index a (possibly multi-word) form at full strength, plus its content
// tokens weaker: "steht" alone still finds aufstehen ("steht auf"), but
// below stehen, whose er-form is exactly "steht".
function addSearchFormWithTokens(index, form, w, strength) {
  addSearchForm(index, form, w, strength);
  const clean = String(form || "").replace(/!$/, "");
  const tokens = clean.split(/\s+/).filter(Boolean);
  if (tokens.length < 2) return;
  for (const token of tokens) {
    if (SEARCH_FORM_STOP.has(normalizeSearch(token))) continue;
    if (w.separable && normalizeSearch(token) === normalizeSearch(w.separable))
      continue; // the separable prefix alone ("auf") matches nothing
    addSearchForm(index, token, w, Math.min(strength, 855));
  }
  // Joined spelling people also search: aufsteht / aufstand for aufstehen.
  if (w.separable && tokens[tokens.length - 1] === w.separable)
    addSearchForm(index, w.separable + tokens[0], w, 900);
}
function preteritePersonForms(pret) {
  // pret is the er/sie form, maybe "stand auf" / "freute sich".
  const tokens = String(pret || "").split(/\s+/).filter(Boolean);
  if (!tokens.length) return [];
  const first = tokens[0], rest = tokens.slice(1);
  const du = first + (/[sßxz]$/.test(first) ? "t" : "st");
  const wir = first + (first.endsWith("e") ? "n" : "en");
  const ihr = first + (first.endsWith("e") ? "t"
    : /[td]$/.test(first) ? "et" : "t");
  const refl = ["mich", "dich", "sich", "uns", "euch", "sich"];
  return [first, du, first, wir, ihr, wir].map((f, i) =>
    [f, ...rest.map((t) => t === "sich" ? refl[i] : t)].join(" "));
}
const KONJUNKTIV_II = {
  sein: "wäre wärst wären wärt", haben: "hätte hättest hätten hättet",
  können: "könnte könntest könnten könntet",
  müssen: "müsste müsstest müssten müsstet",
  dürfen: "dürfte dürftest dürften dürftet",
  sollen: "sollte solltest sollten solltet",
  wollen: "wollte wolltest wollten wolltet",
  wissen: "wüsste wüsstest wüssten wüsstet",
  gehen: "ginge gingst gingen gingt", kommen: "käme kämst kämen kämt",
  geben: "gäbe gäbst gäben gäbt", tun: "täte tätest täten tätet",
  werden: "würde würdest würden würdet",
};
function buildSearchFormIndex() {
  const index = new Map();
  const pronouns = ["ich", "du", "er", "wir", "ihr", "sie"];
  for (const w of WORDS) {
    if (w.type === "verb") {
      const conj = conjugateVerb(w);
      if (!conj) continue;
      const vf = conj.verbForms;
      const pres = [vf.ich, vf.du, vf.er, vf.wir, vf.ihr, vf.sie];
      pres.forEach((f, i) => {
        addSearchFormWithTokens(index, f, w, 950);
        addSearchForm(index, `${pronouns[i]} ${f}`, w, 948);
        if (i === 2) addSearchForm(index, `sie ${f}`, w, 948),
          addSearchForm(index, `es ${f}`, w, 948);
      });
      const pret = String(vf.preterite || "").replace(/^er\/sie /, "");
      preteritePersonForms(pret).forEach((f, i) => {
        addSearchFormWithTokens(index, f, w, 950);
        addSearchForm(index, `${pronouns[i]} ${f}`, w, 948);
        if (i === 2) addSearchForm(index, `sie ${f}`, w, 948),
          addSearchForm(index, `es ${f}`, w, 948);
      });
      if (vf.participle) {
        addSearchFormWithTokens(index, vf.participle, w, 950);
        const auxPres = vf.auxiliary === "sein"
          ? ["bin", "bist", "ist", "sind", "seid", "sind"]
          : ["habe", "hast", "hat", "haben", "habt", "haben"];
        const auxPret = vf.auxiliary === "sein"
          ? ["war", "warst", "war", "waren", "wart", "waren"]
          : ["hatte", "hattest", "hatte", "hatten", "hattet", "hatten"];
        auxPres.forEach((aux, i) => {
          addSearchForm(index, `${aux} ${vf.participle}`, w, 948);
          addSearchForm(index, `${pronouns[i]} ${aux} ${vf.participle}`, w, 946);
        });
        auxPret.forEach((aux) =>
          addSearchForm(index, `${aux} ${vf.participle}`, w, 940));
      }
      if (vf.imperative) for (const f of Object.values(vf.imperative))
        addSearchFormWithTokens(index, String(f).replace(/!$/, ""), w, 940);
      // Infinitive with zu: aufzustehen / zu machen.
      const bare = w.word.replace(/^\(sich\) /, "").replace(/^sich /, "");
      if (w.separable && bare.startsWith(w.separable))
        addSearchForm(index, `${w.separable}zu${bare.slice(w.separable.length)}`,
          w, 945);
      else if (!bare.includes(" "))
        addSearchForm(index, `zu ${bare}`, w, 935);
      // Futur I: wird aufstehen.
      ["werde", "wirst", "wird", "werden", "werdet"].forEach((aux) =>
        addSearchForm(index, `${aux} ${bare}`, w, 935));
      if (!w.separable && KONJUNKTIV_II[bare])
        KONJUNKTIV_II[bare].split(" ").forEach((f) =>
          addSearchForm(index, f, w, 945));
    } else if (w.type === "noun") {
      const plural = String(w.plural || "").replace(/\s*\(.*\)\s*$/, "")
        .replace(/^die /, "").trim();
      if (plural && plural !== "—") {
        addSearchFormWithTokens(index, plural, w, 945);
        addSearchForm(index, `die ${plural}`, w, 945);
        // Dativ plural: den Teilen.
        const parts = plural.split(/\s+/);
        const last = parts[parts.length - 1];
        if (!/[ns]$/.test(last)) {
          parts[parts.length - 1] = last + "n";
          addSearchForm(index, parts.join(" "), w, 940);
          addSearchForm(index, `den ${parts.join(" ")}`, w, 940);
        }
      }
      // Genitiv singular (der/das): des Teils / des Kindes. Index both
      // -s and -es variants; a wrong variant in the index only costs a
      // possible extra hit, never a wrong chart.
      if (w.article === "der" || w.article === "das") {
        const base = w.word.trim();
        const variants = /[sßxz]$/.test(base) ? [base + "es"]
          : [base + "s", base + "es"];
        variants.forEach((g) => {
          addSearchForm(index, g, w, 940);
          addSearchForm(index, `des ${g}`, w, 940);
        });
      }
    }
  }
  return index;
}
function searchFormHits(query, q, qExpanded) {
  if (!searchFormIndex) searchFormIndex = buildSearchFormIndex();
  const hits = new Map(); // id -> strength
  // Exact spelling (expanded key: fährt/faehrt) beats an umlaut-folded
  // collision (query "wäre" must not rank a "ware"-shaped form first).
  // Typing without umlauts ("fahrt") still matches at full strength.
  const lookups = q === qExpanded ? [[q, 0]] : [[qExpanded, 0], [q, -60]];
  // German nouns are capitalized: "Teile" is der Teil's plural before
  // it is ich teile; lowercase "teile" keeps the verb first.
  const capitalized = /^\p{Lu}/u.test(String(query || "").trim());
  for (const [key, delta] of lookups) {
    const byId = searchFormIndex.get(key);
    if (byId) for (const [id, hit] of byId) {
      let strength = hit.strength + delta;
      if (capitalized && hit.w.type === "noun")
        strength = Math.min(strength + 15, 985);
      if (strength > (hits.get(id) || 0)) hits.set(id, strength);
    }
  }
  return hits;
}
function headwordVariants(w) {
  const bare = w.word.replace(/^\(sich\) /, "").replace(/^sich /, "");
  const variants = [w.word, bare, displayWord(w),
    w.article ? `${w.article} ${bare}` : "",
    bare.replace(/[()·-]/g, " "), bare.replace(/[()·\-\s]/g, "")];
  return [...new Set(variants.filter(Boolean))];
}
// Per-word normalized search fields, built once on first search so
// typing stays fast over 3,497 words.
const searchFieldCache = new Map();
function searchFields(w) {
  let f = searchFieldCache.get(w.id);
  if (f) return f;
  const examples = wordExamples(w);
  const fields = [w.word, displayWord(w), `${w.article || ""} ${w.word}`,
    w.meaning, w.english || "", w.example, w.exampleBn,
    ...examples.flatMap((ex) => [ex.de, ex.bn]),
    w.topic, w.level, w.plural || "", wordType(w),
    typeLabelDe(wordType(w)),
    w.separable ? "trennbar trennbare verben separable" : ""];
  const variants = headwordVariants(w);
  const english = normalizeSearch(w.english || "");
  f = {
    hay: fields.map(normalizeSearch).join(" | "),
    hayExpanded: fields.map(expandedSearch).join(" | "),
    variantNorm: variants.map(normalizeSearch),
    variantExp: variants.map(expandedSearch),
    senses: String(w.meaning || "").split(/[;,/]/)
      .map(normalizeSearch).filter(Boolean),
    banglish: banglishForms(w.meaning),
    meaningNorm: normalizeSearch(w.meaning),
    english, englishTokens: english.split(" ").filter(Boolean),
    exNorm: examples.map((ex) => normalizeSearch(ex.de)),
    exExp: examples.map((ex) => expandedSearch(ex.de)),
    exBnNorm: examples.map((ex) => normalizeSearch(ex.bn)),
    topicNorm: normalizeSearch(w.topic),
    typeNorm: normalizeSearch(wordType(w)),
    typeLabelNorm: normalizeSearch(typeLabelDe(wordType(w))),
  };
  searchFieldCache.set(w.id, f);
  return f;
}
function searchWords(query, pool = WORDS) {
  const q = normalizeSearch(query);
  const qExpanded = expandedSearch(query);
  if (!q) return [];
  // Banglish only for Roman-letter queries; a Bengali query already
  // matches the meaning directly at the higher Bengali tier.
  const qBanglish = /^[a-z0-9 ]+$/.test(q) ? banglishFold(q) : "";
  const formHits = searchFormHits(query, q, qExpanded);
  const scored = [];
  for (const w of pool) {
    const f = searchFields(w);
    const formStrength = formHits.get(w.id) || 0;
    const banglishHit = qBanglish && (f.banglish.tokens.includes(qBanglish) ||
      f.banglish.phrase === qBanglish ||
      (qBanglish.length >= 3 &&
        f.banglish.tokens.some((t) => t.startsWith(qBanglish))) ||
      (qBanglish.length >= 4 && f.banglish.phrase.includes(qBanglish)));
    if (!formStrength && !banglishHit && !f.hay.includes(q) &&
        !f.hayExpanded.includes(qExpanded)) continue;
    let tier = 400; // some other field merely contains the query
    // Exact spelling beats umlaut-folded: "wäre" -> sein before die
    // Ware; "schon" -> schon before schön, and vice versa.
    if (f.variantExp.includes(qExpanded)) tier = 1000;
    else if (f.variantNorm.includes(q)) tier = 905;
    else if (f.variantExp.some((v) => v.startsWith(qExpanded))) tier = 850;
    else if (f.variantNorm.some((v) => v.startsWith(q))) tier = 805;
    else if (f.variantExp.some((v) => v.includes(qExpanded))) tier = 780;
    else if (f.variantNorm.some((v) => v.includes(q))) tier = 735;
    if (formStrength) tier = Math.max(tier, formStrength);
    // Bengali meaning: exact sense > sense prefix > contains.
    if (f.senses.includes(q)) tier = Math.max(tier, 930);
    else if (f.senses.some((s) => s.startsWith(q))) tier = Math.max(tier, 830);
    else if (f.meaningNorm.includes(q)) tier = Math.max(tier, 700);
    // English gloss: exact token ("parts" -> der Teil) stays high.
    if (f.english === q || f.englishTokens.includes(q))
      tier = Math.max(tier, 925);
    else if (f.englishTokens.some((t) => t.startsWith(q)))
      tier = Math.max(tier, 820);
    else if (f.english.includes(q)) tier = Math.max(tier, 720);
    // Banglish meaning ("cha" -> der Tee, "boi" -> das Buch): below
    // German exact (1000), conjugated forms (950) and English/Bengali
    // exact (925/930), above headword prefix/contains collisions.
    if (banglishHit) {
      if (f.banglish.tokens.includes(qBanglish) ||
          f.banglish.phrase === qBanglish)
        tier = Math.max(tier, 900);
      else if (qBanglish.length >= 3 &&
          f.banglish.tokens.some((t) => t.startsWith(qBanglish)))
        tier = Math.max(tier, 800);
      else tier = Math.max(tier, 680);
    }
    // Example sentences: whole-word use of the query, then substring.
    if (f.exExp.some((ex) => ` ${ex} `.includes(` ${qExpanded} `)))
      tier = Math.max(tier, 640);
    else if (f.exNorm.some((ex) => ` ${ex} `.includes(` ${q} `)))
      tier = Math.max(tier, 610);
    else if (f.exNorm.some((ex) => ex.includes(q))) tier = Math.max(tier, 560);
    if (f.exBnNorm.some((ex) => ex.includes(q))) tier = Math.max(tier, 520);
    if (f.topicNorm === q || f.typeLabelNorm === q || f.typeNorm === q ||
        (q === "trennbar" && w.separable)) tier = Math.max(tier, 480);
    else if (f.topicNorm.includes(q)) tier = Math.max(tier, 440);
    // Small tie-breaks only (never enough to cross a tier): earlier
    // level first, then the shorter/plain headword (gehen before
    // spazieren gehen for "gehe").
    const levelBonus = w.level === "A1" ? 3 : w.level === "A2" ? 2 : 1;
    const lengthBonus = Math.max(0, 6 - Math.floor(w.word.length / 4));
    scored.push({ w, score: tier * 10 + levelBonus + lengthBonus });
  }
  return scored.sort((a, b) => b.score - a.score ||
      a.w.word.localeCompare(b.w.word, "de"))
    .map((x) => x.w);
}
function verbformenLink(word) {
  return `<a class="verbformen-link" href="https://www.verbformen.de/?w=${encodeURIComponent(word)}" target="_blank" rel="noopener noreferrer">verbformen.de-তে দেখো ↗</a>`;
}
// dict.cc has no public API and automated parsing is not allowed,
// so this is a plain external link only (no scraping).
function dictccLink(word) {
  return `<a class="dictcc-link" href="https://www.dict.cc/?s=${encodeURIComponent(word)}" target="_blank" rel="noopener noreferrer">dict.cc-তে দেখো ↗</a>`;
}
function externalWordLinks(word) {
  return `<div class="external-word-links">${verbformenLink(word)}${dictccLink(word)}</div>`;
}
function libraryWordCard(w, opts = {}) {
  const weakCount = progress && progress.weak ? progress.weak[w.id] : 0;
  const learnedDate = opts.myWords && progress && progress.learnedAt
    ? progress.learnedAt[w.id] : "";
  return `
    <article class="word-card">
      ${cardTopActions(w, opts.myWords ? "mywords" : "library")}
      <div class="word-main">
        <div class="word-title">${articleChip(w)}${wordDetailBtn(w)}${typePill(w)}${
          opts.myWords && weakCount ? ` <span class="weak-badge">↻ weak · ${bn(weakCount)} বার ভুল</span>` : ""}</div>
        <div class="word-meta">${esc(w.level)} · ${esc(w.topic)}${w.plural ? ` · Plural: ${esc(w.plural)}` : ""}${
          progress && progress.learned.includes(w.id) ? ` · <span class="learned-badge">✓ শেখা হয়েছে</span>` : ""}${
          learnedDate ? ` · <span class="learned-date">শিখেছো ${bn(learnedDate)}</span>` : ""}</div>
        <div class="word-meaning">${esc(w.meaning)}${englishHtml(w)}</div>
        ${examplesHtml(w)}
        ${externalWordLinks(w.word)}
      </div>
    </article>`;
}

// ---------- AI dictionary (Library search fallback) ----------
// verbformen.de has no official API and scraping is rate-limited/fragile,
// so unknown words go through our own /api/ai dictionary action instead.
let aiDict = null; // { query, status: loading|done|error, result, error }
let aiDictTimer = null;
const aiDictAutoTried = new Set(); // one auto attempt per query per session
function aiDictCache() {
  try { return JSON.parse(localStorage.getItem("dw-ai-dict-v3") || "{}"); }
  catch (e) { return {}; }
}
function knownWord(word) {
  const bare = String(word || "").replace(/^\(sich\) /, "").toLowerCase();
  return WORDS.find((w) => w.word.replace(/^\(sich\) /, "").toLowerCase() === bare) || null;
}
function aiDictCard(d) {
  const rows = [];
  if (d.label === "verb" && d.verbForms) {
    const vf = d.verbForms;
    const conj = [["ich", vf.ich], ["du", vf.du], ["er/sie/es", vf.er],
      ["wir", vf.wir], ["ihr", vf.ihr], ["sie/Sie", vf.sie]]
      .filter(([, v]) => v)
      .map(([k, v]) => `<div><span>${k}</span> ${esc(v)}</div>`).join("");
    if (conj) rows.push(`<div class="ai-dict-grammar-title">Präsens</div><div class="ai-dict-conj">${conj}</div>`);
    if (vf.preterite) rows.push(`<div><span>Präteritum</span> ${esc(vf.preterite)}</div>`);
    if (vf.perfect) rows.push(`<div><span>Perfekt</span> ${esc(vf.perfect)}</div>`);
  }
  if (d.label === "noun") {
    if (d.plural) rows.push(`<div><span>Plural</span> ${esc(d.plural)}</div>`);
    if (d.genitive) rows.push(`<div><span>Genitiv</span> ${esc(d.genitive)}</div>`);
  }
  if (d.label === "adjective") {
    if (d.comparative) rows.push(`<div><span>Komparativ</span> ${esc(d.comparative)}</div>`);
    if (d.superlative) rows.push(`<div><span>Superlativ</span> ${esc(d.superlative)}</div>`);
  }
  const grammar = rows.length
    ? `<div class="ai-dict-forms">${rows.join("")}</div>` : "";
  return `<article class="word-card ai-dict-card">
      <div class="card-top-actions">${speakBtns(d.article ? `${d.article} ${d.word}` : d.word, d.example)}
      <button class="ask-tia-pill" data-ai-ask type="button" title="Tia-কে জিজ্ঞেস করো" aria-label="Ask Tia about ${esc(d.word)}"><img src="${TIA_ASSETS.logo}" alt="" aria-hidden="true">Ask Tia</button></div>
      <div class="word-main">
        <div class="word-title">${d.article ? `<span class="art ${esc(d.article)}">${esc(d.article)}</span> ` : ""}${esc(displayWord(knownWord(d.word) || d))}${d.label ? ` <span class="type-pill type-${esc(d.label.replace(" ", "-"))}">${esc(typeLabelDe(d.label))}</span>` : ""}${separableBadge(knownWord(d.word))} <span class="ai-answer-badge">AI উত্তর</span></div>
        <div class="word-meta">${d.level ? `${esc(d.level)} (আনুমানিক)` : "AI dictionary"}${d.plural ? ` · Plural: ${esc(d.plural)}` : ""}</div>
        <div class="word-meaning">${esc(d.meaning)}${englishHtml(d.english ? d : (knownWord(d.word) || {}))}</div>
        ${d.example ? `<div class="word-example"><span class="de">${esc(d.example)}</span><br><span class="bn">${esc(d.exampleBn || "")}</span></div>` : ""}
        ${grammar}
        ${externalWordLinks(d.word)}
      </div>
    </article>`;
}
// Exact hit = the word itself (or a conjugated/plural form, or an
// exact Bengali/English/Banglish meaning) is already in our list.
// Then no AI box at all -- bezahlen IS in the list, and showing an
// "AI দিয়ে খোঁজো" button under it made it look missing (2026-12-30).
function libraryExactHit(query, results) {
  const q = normalizeSearch(query), qExp = expandedSearch(query);
  if (searchFormHits(query, q, qExp).size) return true;
  const qBanglish = /^[a-z0-9 ]+$/.test(q) ? banglishFold(q) : "";
  return results.some((w) => {
    const f = searchFields(w);
    // NOT englishTokens/banglish single tokens: a non-list German
    // word can coincide with one token of some gloss and then AI
    // was suppressed entirely -- user saw only the list (2026-12-30).
    return f.variantNorm.includes(q) || f.variantExp.includes(qExp) ||
      f.senses.includes(q) || f.english === q ||
      (qBanglish && f.banglish.phrase === qBanglish);
  });
}
// AI ALWAYS searches by itself, no extra click -- even when the list
// already has a result, because the same spelling can be another word
// type / meaning the list lacks (das Wiedersehen noun is listed, the
// verb wiedersehen is not; user 2026-12-30: related সব অর্থ হাজির করো).
// Quota guards: 900ms debounce (typing cancels), cached answers are
// free, one auto attempt per query per session, short prefixes with
// results wait (still typing), daily cap inside runAiDictionary.
function scheduleAutoAiDictionary(query, results) {
  clearTimeout(aiDictTimer);
  if (query.length < 2) return;
  if (aiDict && aiDict.query === query) return;
  const key = normalizeSearch(query);
  if (aiDictAutoTried.has(key)) return;
  const cachedRaw = aiDictCache()[key];
  const cached = cachedRaw && Array.isArray(cachedRaw.related) ? cachedRaw : null;
  aiDictTimer = setTimeout(() => {
    if (libraryQuery.trim() !== query || libraryMode === "books") return;
    aiDictAutoTried.add(key);
    runAiDictionary(query);
  }, cached ? 0 : 500);
}
function aiDictHtml(query, results = []) {
  if (query.length < 2) return "";
  const head = `<p class="muted">🦜 সম্পর্কিত সব অর্থ — Tia AI dictionary দিয়ে নিজে খুঁজছে…</p>`;
  if (aiDict && aiDict.query === query) {
    if (aiDict.status === "loading")
      return `<div class="ai-dict-box">${head}</div>`;
    if (aiDict.status === "error")
      return `<div class="ai-dict-box"><p class="muted">${esc(aiDict.error)}</p>
        <button class="btn btn-secondary ai-dict-btn" data-ai-dict type="button">আবার AI দিয়ে খোঁজো</button></div>`;
    if (aiDict.result && aiDict.result.found) {
      // Show the AI entry + every related entry, except ones already
      // shown from our list (same word + type + article) -- so
      // Wiedersehen shows the listed noun AND the AI verb card.
      const shown = new Set(results.map((w) =>
        `${normalizeSearch(w.word)}|${w.label || w.type}|${w.article || ""}`));
      const entries = [aiDict.result, ...(aiDict.result.related || [])]
        .filter((d) => d && d.word && !shown.has(
          `${normalizeSearch(d.word)}|${d.label || ""}|${d.article || ""}`));
      if (!entries.length)
        return `<div class="ai-dict-box"><p class="muted">🦜 AI খুঁজে দেখেছে — এর বাইরে আর কোনো related অর্থ নেই।</p></div>`;
      return `<div class="ai-dict-box"><p class="muted">🦜 সম্পর্কিত আরও অর্থ (AI):</p>${entries.map(aiDictCard).join("")}</div>`;
    }
    return `<div class="ai-dict-box"><p class="muted">AI-ও এই শব্দটা খুঁজে পেল না। বানানটা দেখে আবার লিখো।</p></div>`;
  }
  return `<div class="ai-dict-box">${head}</div>`;
}
async function runAiDictionary(query) {
  const key = normalizeSearch(query);
  const cachedRaw = aiDictCache()[key];
  const cached = cachedRaw && Array.isArray(cachedRaw.related) ? cachedRaw : null;
  if (cached) { aiDict = { query, status: "done", result: cached }; preserveScroll(() => renderLibrary()); return; }
  if (aiCountToday() >= AI_DAILY_LIMIT) {
    aiDict = { query, status: "error",
      error: "আজ অনেক খোঁজা হয়ে গেছে। কাল আবার খুঁজো।" };
    preserveScroll(() => renderLibrary()); return;
  }
  const owner = currentAskOwner(), generation = askGeneration;
  aiDict = { query, status: "loading" };
  preserveScroll(() => renderLibrary());
  try {
    const res = await fetch(window.dwApi ? window.dwApi("/api/ai") : "/api/ai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "dictionary", message: query,
        context: { level: progress?.level || "A1", source: "library", answered: true } }),
    });
    const data = await res.json().catch(() => ({}));
    if (generation !== askGeneration || currentAskOwner() !== owner) return;
    if (res.ok && data.dictionary) {
      bumpAiCount(owner);
      aiDict = { query, status: "done", result: data.dictionary };
      if (data.dictionary.found) {
        const all = aiDictCache(); all[key] = data.dictionary;
        try { localStorage.setItem("dw-ai-dict-v3", JSON.stringify(all)); } catch (e) {}
      }
    } else if (data.error === "quota" || data.error === "rate_limited") {
      aiDict = { query, status: "error", error: "আজ অনেক খোঁজা হয়ে গেছে, একটু পরে আবার চেষ্টা করো।" };
    } else if (data.error === "ai_not_configured") {
      aiDict = { query, status: "error", error: "এখন খুঁজতে পারছি না, একটু পরে আবার চেষ্টা করো।" };
    } else {
      aiDict = { query, status: "error", error: "খুঁজতে সমস্যা হলো। আবার চেষ্টা করো।" };
    }
  } catch (e) {
    if (generation !== askGeneration || currentAskOwner() !== owner) return;
    aiDict = { query, status: "error", error: "Internet-এ সমস্যা হচ্ছে মনে হয়। আবার চেষ্টা করো!" };
  }
  if (libraryQuery.trim() === query) preserveScroll(() => renderLibrary());
}


// ---------- Built-in conjugation engine (accuracy guard) ----------
// Conjugation must NOT be wrong (AL). A hardcoded irregular table +
// regular-verb rules run FIRST and take precedence over AI; AI is only
// asked for verbs the engine cannot derive, and its answer must pass
// sanity checks (separable prefix placement, Perfekt auxiliary,
// Partizip II shape) or the engine form is used instead.
// Table format: "ich,du,er|Präteritum(er)|aux|Partizip II|Imperativ(du)"
// wir/sie = infinitive, ihr = stem+t/et unless overridden after ";".
const IRREGULAR_VERBS = {
  sein: "bin,bist,ist|war|sein|gewesen|sei;sind,seid",
  haben: "habe,hast,hat|hatte|haben|gehabt|hab",
  werden: "werde,wirst,wird|wurde|sein|geworden|werde",
  können: "kann,kannst,kann|konnte|haben|gekonnt|",
  müssen: "muss,musst,muss|musste|haben|gemusst|",
  dürfen: "darf,darfst,darf|durfte|haben|gedurft|",
  sollen: "soll,sollst,soll|sollte|haben|gesollt|",
  wollen: "will,willst,will|wollte|haben|gewollt|",
  mögen: "mag,magst,mag|mochte|haben|gemocht|",
  möchten: "möchte,möchtest,möchte|mochte|haben|gemocht|",
  wissen: "weiß,weißt,weiß|wusste|haben|gewusst|wisse",
  tun: "tue,tust,tut|tat|haben|getan|tu",
  gehen: "gehe,gehst,geht|ging|sein|gegangen|geh",
  kommen: "komme,kommst,kommt|kam|sein|gekommen|komm",
  sehen: "sehe,siehst,sieht|sah|haben|gesehen|sieh",
  lesen: "lese,liest,liest|las|haben|gelesen|lies",
  sprechen: "spreche,sprichst,spricht|sprach|haben|gesprochen|sprich",
  essen: "esse,isst,isst|aß|haben|gegessen|iss",
  fahren: "fahre,fährst,fährt|fuhr|sein|gefahren|fahr",
  laufen: "laufe,läufst,läuft|lief|sein|gelaufen|lauf",
  schlafen: "schlafe,schläfst,schläft|schlief|haben|geschlafen|schlaf",
  nehmen: "nehme,nimmst,nimmt|nahm|haben|genommen|nimm",
  geben: "gebe,gibst,gibt|gab|haben|gegeben|gib",
  helfen: "helfe,hilfst,hilft|half|haben|geholfen|hilf",
  treffen: "treffe,triffst,trifft|traf|haben|getroffen|triff",
  vergessen: "vergesse,vergisst,vergisst|vergaß|haben|vergessen|vergiss",
  fangen: "fange,fängst,fängt|fing|haben|gefangen|fang",
  heißen: "heiße,heißt,heißt|hieß|haben|geheißen|heiße",
  bleiben: "bleibe,bleibst,bleibt|blieb|sein|geblieben|bleib",
  stehen: "stehe,stehst,steht|stand|haben|gestanden|steh",
  liegen: "liege,liegst,liegt|lag|haben|gelegen|lieg",
  sitzen: "sitze,sitzt,sitzt|saß|haben|gesessen|sitz",
  finden: "finde,findest,findet|fand|haben|gefunden|finde",
  trinken: "trinke,trinkst,trinkt|trank|haben|getrunken|trink",
  singen: "singe,singst,singt|sang|haben|gesungen|sing",
  schreiben: "schreibe,schreibst,schreibt|schrieb|haben|geschrieben|schreib",
  tragen: "trage,trägst,trägt|trug|haben|getragen|trag",
  waschen: "wasche,wäschst,wäscht|wusch|haben|gewaschen|wasch",
  wachsen: "wachse,wächst,wächst|wuchs|sein|gewachsen|wachs",
  fallen: "falle,fällst,fällt|fiel|sein|gefallen|fall",
  halten: "halte,hältst,hält|hielt|haben|gehalten|halt",
  lassen: "lasse,lässt,lässt|ließ|haben|gelassen|lass",
  schlagen: "schlage,schlägst,schlägt|schlug|haben|geschlagen|schlag",
  raten: "rate,rätst,rät|riet|haben|geraten|rate",
  braten: "brate,brätst,brät|briet|haben|gebraten|brate",
  laden: "lade,lädst,lädt|lud|haben|geladen|lade",
  stoßen: "stoße,stößt,stößt|stieß|haben|gestoßen|stoß",
  blasen: "blase,bläst,bläst|blies|haben|geblasen|blas",
  graben: "grabe,gräbst,gräbt|grub|haben|gegraben|grab",
  backen: "backe,bäckst,bäckt|backte|haben|gebacken|back",
  empfehlen: "empfehle,empfiehlst,empfiehlt|empfahl|haben|empfohlen|empfiehl",
  stehlen: "stehle,stiehlst,stiehlt|stahl|haben|gestohlen|stiehl",
  brechen: "breche,brichst,bricht|brach|haben|gebrochen|brich",
  werfen: "werfe,wirfst,wirft|warf|haben|geworfen|wirf",
  sterben: "sterbe,stirbst,stirbt|starb|sein|gestorben|stirb",
  gelten: "gelte,giltst,gilt|galt|haben|gegolten|gilt",
  treten: "trete,trittst,tritt|trat|sein|getreten|tritt",
  messen: "messe,misst,misst|maß|haben|gemessen|miss",
  fressen: "fresse,frisst,frisst|fraß|haben|gefressen|friss",
  geschehen: "geschehe,geschiehst,geschieht|geschah|sein|geschehen|",
  beginnen: "beginne,beginnst,beginnt|begann|haben|begonnen|beginn",
  gewinnen: "gewinne,gewinnst,gewinnt|gewann|haben|gewonnen|gewinn",
  schwimmen: "schwimme,schwimmst,schwimmt|schwamm|sein|geschwommen|schwimm",
  sinken: "sinke,sinkst,sinkt|sank|sein|gesunken|sink",
  binden: "binde,bindest,bindet|band|haben|gebunden|binde",
  springen: "springe,springst,springt|sprang|sein|gesprungen|spring",
  klingen: "klinge,klingst,klingt|klang|haben|geklungen|kling",
  verschwinden: "verschwinde,verschwindest,verschwindet|verschwand|sein|verschwunden|verschwinde",
  ziehen: "ziehe,ziehst,zieht|zog|haben|gezogen|zieh",
  fliegen: "fliege,fliegst,fliegt|flog|sein|geflogen|flieg",
  fliehen: "fliehe,fliehst,flieht|floh|sein|geflohen|flieh",
  schieben: "schiebe,schiebst,schiebt|schob|haben|geschoben|schieb",
  schließen: "schließe,schließt,schließt|schloss|haben|geschlossen|schließ",
  genießen: "genieße,genießt,genießt|genoss|haben|genossen|genieß",
  gießen: "gieße,gießt,gießt|goss|haben|gegossen|gieß",
  schießen: "schieße,schießt,schießt|schoss|haben|geschossen|schieß",
  verlieren: "verliere,verlierst,verliert|verlor|haben|verloren|verlier",
  frieren: "friere,frierst,friert|fror|haben|gefroren|frier",
  lügen: "lüge,lügst,lügt|log|haben|gelogen|lüg",
  betrügen: "betrüge,betrügst,betrügt|betrog|haben|betrogen|betrüg",
  bieten: "biete,bietest,bietet|bot|haben|geboten|biete",
  riechen: "rieche,riechst,riecht|roch|haben|gerochen|riech",
  wiegen: "wiege,wiegst,wiegt|wog|haben|gewogen|wieg",
  heben: "hebe,hebst,hebt|hob|haben|gehoben|heb",
  schmelzen: "schmelze,schmilzt,schmilzt|schmolz|sein|geschmolzen|schmilz",
  schneiden: "schneide,schneidest,schneidet|schnitt|haben|geschnitten|schneide",
  leiden: "leide,leidest,leidet|litt|haben|gelitten|leide",
  streiten: "streite,streitest,streitet|stritt|haben|gestritten|streite",
  reiten: "reite,reitest,reitet|ritt|sein|geritten|reite",
  greifen: "greife,greifst,greift|griff|haben|gegriffen|greif",
  schweigen: "schweige,schweigst,schweigt|schwieg|haben|geschwiegen|schweig",
  steigen: "steige,steigst,steigt|stieg|sein|gestiegen|steig",
  treiben: "treibe,treibst,treibt|trieb|haben|getrieben|treib",
  schreien: "schreie,schreist,schreit|schrie|haben|geschrien|schrei",
  leihen: "leihe,leihst,leiht|lieh|haben|geliehen|leih",
  verzeihen: "verzeihe,verzeihst,verzeiht|verzieh|haben|verziehen|verzeih",
  kennen: "kenne,kennst,kennt|kannte|haben|gekannt|kenn",
  rennen: "renne,rennst,rennt|rannte|sein|gerannt|renn",
  brennen: "brenne,brennst,brennt|brannte|haben|gebrannt|brenn",
  nennen: "nenne,nennst,nennt|nannte|haben|genannt|nenn",
  denken: "denke,denkst,denkt|dachte|haben|gedacht|denk",
  bringen: "bringe,bringst,bringt|brachte|haben|gebracht|bring",
  senden: "sende,sendest,sendet|sandte|haben|gesandt|sende",
  wenden: "wende,wendest,wendet|wandte|haben|gewandt|wende",
  biegen: "biege,biegst,biegt|bog|haben|gebogen|bieg",
  beißen: "beiße,beißt,beißt|biss|haben|gebissen|beiß",
  bitten: "bitte,bittest,bittet|bat|haben|gebeten|bitte",
  empfangen: "empfange,empfängst,empfängt|empfing|haben|empfangen|empfang",
  erfahren: "erfahre,erfährst,erfährt|erfuhr|haben|erfahren|erfahr",
  erfinden: "erfinde,erfindest,erfindet|erfand|haben|erfunden|erfinde",
  erhalten: "erhalte,erhältst,erhält|erhielt|haben|erhalten|erhalt",
  erschrecken: "erschrecke,erschrickst,erschrickt|erschrak|sein|erschrocken|erschrick",
  gefallen: "gefalle,gefällst,gefällt|gefiel|haben|gefallen|gefall",
  gelingen: "gelinge,gelingst,gelingt|gelang|sein|gelungen|",
  hängen: "hänge,hängst,hängt|hing|haben|gehangen|häng",
  rufen: "rufe,rufst,ruft|rief|haben|gerufen|ruf",
  schaffen: "schaffe,schaffst,schafft|schuf|haben|geschaffen|schaff",
  scheiden: "scheide,scheidest,scheidet|schied|haben|geschieden|scheide",
  scheinen: "scheine,scheinst,scheint|schien|haben|geschienen|schein",
  stecken: "stecke,steckst,steckt|stak|haben|gesteckt|steck",
  stechen: "steche,stichst,sticht|stach|haben|gestochen|stich",
  stinken: "stinke,stinkst,stinkt|stank|haben|gestunken|stink",
  verbinden: "verbinde,verbindest,verbindet|verband|haben|verbunden|verbinde",
  verbrennen: "verbrenne,verbrennst,verbrennt|verbrannte|sein|verbrannt|verbrenn",
  vergleichen: "vergleiche,vergleichst,vergleicht|verglich|haben|verglichen|vergleich",
  verlassen: "verlasse,verlässt,verlässt|verließ|haben|verlassen|verlass",
  verraten: "verrate,verrätst,verrät|verriet|haben|verraten|verrate",
  versprechen: "verspreche,versprichst,verspricht|versprach|haben|versprochen|versprich",
  verstehen: "verstehe,verstehst,versteht|verstand|haben|verstanden|versteh",
  vertreten: "vertrete,vertrittst,vertritt|vertrat|haben|vertreten|vertritt",
  beweisen: "beweise,beweist,beweist|bewies|haben|bewiesen|beweis",
  entstehen: "entstehe,entstehst,entsteht|entstand|sein|entstanden|entsteh",
  bestehen: "bestehe,bestehst,besteht|bestand|haben|bestanden|besteh",
  anerkennen: "erkenne an,erkennst an,erkennt an|erkannte an|haben|anerkannt|erkenne an",
  anwenden: "wende an,wendest an,wendet an|wandte an|haben|angewandt|wende an",
  zwingen: "zwinge,zwingst,zwingt|zwang|haben|gezwungen|zwing",
  bewegen: "bewege,bewegst,bewegt|bewegte|haben|bewegt|bewege",
  schwören: "schwöre,schwörst,schwört|schwor|haben|geschworen|schwör",
  saugen: "sauge,saugst,saugt|sog|haben|gesogen|saug",
  schallen: "schalle,schallst,schallt|scholl|haben|geschollen|schall",
};
// Movement/change-of-state verbs taking sein in Perfekt (regular ones).
const SEIN_VERBS = new Set(("sein werden bleiben gehen kommen fahren laufen fliegen " +
  "steigen fallen wachsen sterben passieren geschehen gelingen begegnen folgen " +
  "reisen wandern klettern springen sinken schwimmen tauchen landen starten " +
  "eilen rennen schmelzen verschwinden entstehen aufwachen einschlafen " +
  "abbiegen abfahren abfliegen ankommen aussteigen einsteigen umsteigen " +
  "losfahren wegfahren weggehen zurückkommen vorbeikommen kaputtgehen " +
  "ausgehen eingehen zugehen weiterfahren weitergehen aufstehen " +
  "an sein auf sein aus sein weg sein zu sein").split(" "));
const INSEPARABLE_PREFIXES = ["be", "ge", "er", "ver", "zer", "ent", "emp", "miss", "wider", "hinter", "über", "unter", "durch", "um"];
function verbStem(inf) {
  if (inf.endsWith("eln")) return inf.slice(0, -2); // sammeln -> sammel-
  if (inf.endsWith("ern")) return inf.slice(0, -1); // wandern -> wander-
  if (inf.endsWith("en")) return inf.slice(0, -2);
  if (inf.endsWith("n")) return inf.slice(0, -1);
  return inf;
}
function needsE(stem) {
  // arbeiten/öffnen/atmen: stem ends d/t or consonant+m/n -> -est/-et
  return /(d|t)$/.test(stem) || (/[^aeiouäöülrh][mn]$/.test(stem) && !/(mm|nn)$/.test(stem));
}
function regularPres(inf) {
  const stem = verbStem(inf);
  const e = needsE(stem) ? "e" : "";
  const sibilant = /(s|ß|x|z)$/.test(stem);
  let ich = stem + "e";
  if (inf.endsWith("eln")) ich = stem.slice(0, -2) + "le"; // ich sammle
  return [ich, stem + e + (sibilant ? "t" : "st"), stem + e + "t",
    inf, stem + e + "t", inf];
}
function regularParticiple(inf, separablePrefix) {
  const stem = verbStem(inf);
  const ending = needsE(stem) ? "et" : "t";
  if (separablePrefix) {
    const base = inf.slice(separablePrefix.length);
    return separablePrefix + "ge" + verbStem(base) +
      (needsE(verbStem(base)) ? "et" : "t");
  }
  if (inf.endsWith("ieren")) return stem + "t";
  if (INSEPARABLE_PREFIXES.some((p) => inf.startsWith(p) && inf.length > p.length + 3))
    return stem + ending;
  return "ge" + stem + ending;
}
function parseIrregular(inf) {
  const raw = IRREGULAR_VERBS[inf];
  if (!raw) return null;
  const [main, override] = raw.split(";");
  const [pres, pret, aux, part, impDu] = main.split("|");
  const [ich, du, er] = pres.split(",");
  let wir = inf, ihr = regularPres(inf)[4];
  if (override) [wir, ihr] = override.split(",");
  return { pres: [ich, du, er, wir, ihr, wir], pret, aux, part, impDu };
}
// Conjugate one dataset verb. Returns {verbForms, source} or null when
// the form cannot be derived safely (caller may then ask AI).
function conjugateVerb(w) {
  if (!w || w.type !== "verb") return null;
  if (["willkommen", "geboren", "gestorben", "bisschen", "daneben",
       "draußen", "gern", "gestern", "hinten", "morgen", "oben", "unten",
       "zusammen"].includes(w.word.trim())) return null;
  let inf = w.word.trim();
  let reflexive = false;
  if (inf.startsWith("(sich) ")) { reflexive = true; inf = inf.slice(7); }
  if (inf === "sich kümmern") { reflexive = true; inf = "kümmern"; }
  if (inf.includes(" ") && !inf.endsWith(" sein") && inf !== "Rad fahren" &&
      inf !== "spazieren gehen" && inf !== "recht haben" && inf !== "weh tun")
    return null; // phrase entries: AI/manual only
  let prefix = w.separable || "";
  let base = inf;
  if (inf === "Rad fahren") { base = "fahren"; prefix = ""; }
  else if (inf === "spazieren gehen") { base = "gehen"; }
  else if (inf === "recht haben") { base = "haben"; }
  else if (inf === "weh tun") { base = "tun"; prefix = "weh"; }
  else if (inf.endsWith(" sein")) { base = "sein"; prefix = inf.slice(0, -5); }
  else if (prefix && inf.startsWith(prefix)) base = inf.slice(prefix.length);
  else if (inf.startsWith("(") && inf.includes("-)")) {
    // (herunter-)fahren: conjugate base, prefix shown separated
    prefix = inf.slice(1, inf.indexOf("-)"));
    base = inf.split("-)")[1];
  }
  let insepPrefix = "";
  if (!parseIrregular(inf) && base === inf) {
    for (const p of INSEPARABLE_PREFIXES) {
      if (inf.startsWith(p) && parseIrregular(inf.slice(p.length))) {
        insepPrefix = p; base = inf.slice(p.length); break;
      }
    }
  }
  const irr = parseIrregular(inf) || (base !== inf ? parseIrregular(base) : null);
  let pres, pret, aux, part, impDu, source;
  if (irr && parseIrregular(inf)) {
    ({ pres, pret, aux, part, impDu } = irr); source = "table";
    prefix = "";
  } else if (irr) {
    pres = [...irr.pres]; pret = irr.pret; aux = irr.aux;
    part = prefix ? prefix + "ge" + irr.part.replace(/^ge/, "") : irr.part;
    if (insepPrefix) {
      pres = pres.map((f) => insepPrefix + f);
      pret = insepPrefix + pret;
      part = insepPrefix + irr.part.replace(/^ge/, "");
      aux = "haben"; // bekommen/verbringen: transitive, not sein
    }
    impDu = irr.impDu && insepPrefix ? insepPrefix + irr.impDu : irr.impDu;
    source = "table";
    if (inf === "Rad fahren") part = "Rad gefahren";
    if (inf === "spazieren gehen") part = "spazieren gegangen";
    if (inf === "recht haben") part = "recht gehabt";
  } else {
    if (!/(en|n)$/.test(base)) return null;
    pres = regularPres(base);
    const stem = verbStem(base);
    pret = stem + (needsE(stem) ? "ete" : "te");
    aux = SEIN_VERBS.has(inf) || SEIN_VERBS.has(base) ? "sein" : "haben";
    part = regularParticiple(inf, prefix && inf.startsWith(prefix) ? prefix : "");
    impDu = inf.endsWith("eln") ? verbStem(base).slice(0, -2) + "le"
      : stem + (needsE(stem) || base.endsWith("ern") ? "e" : "");
    source = "engine";
  }
  if (SEIN_VERBS.has(inf)) aux = "sein";
  const refl = ["mich", "dich", "sich", "uns", "euch", "sich"];
  const join = (form, i) => [form, reflexive ? refl[i] : "", prefix]
    .filter(Boolean).join(" ");
  const presOut = pres.map((f, i) => join(f, i));
  const pretOut = "er/sie " + [pret, reflexive ? "sich" : "", prefix]
    .filter(Boolean).join(" ");
  const perfectAux = aux === "sein" ? "ist" : "hat";
  const impIhr = pres[4] + (reflexive ? " euch" : "") + (prefix ? " " + prefix : "");
  const impSie = (base === "sein" ? "seien Sie" + (prefix ? " " + prefix : "")
    : inf + " Sie") +
    (reflexive ? " sich" : "");
  const cap = (s) => s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
  return {
    source,
    verbForms: {
      ich: presOut[0], du: presOut[1], er: presOut[2],
      wir: presOut[3], ihr: presOut[4], sie: presOut[5],
      preterite: pretOut,
      perfect: `er/sie ${perfectAux} ${part}`,
      auxiliary: aux, participle: part, separable: prefix,
      imperative: impDu || source === "engine" ? {
        du: cap(join(impDu, 1)) + "!",
        ihr: cap(impIhr) + "!",
        sie: cap(impSie) + "!",
      } : null,
    },
  };
}
// Sanity-check an AI conjugation before trusting it.
function conjugationSane(w, vf) {
  if (!vf || !vf.ich || !vf.du || !vf.er || !vf.perfect) return false;
  const engine = conjugateVerb(w);
  if (engine) {
    // Engine/table is authoritative: AI must match it on the checked forms.
    const e = engine.verbForms;
    return vf.ich === e.ich && vf.du === e.du && vf.er === e.er &&
      vf.perfect === e.perfect;
  }
  if (w.separable && ![vf.ich, vf.du, vf.er].every((f) =>
      f.endsWith(" " + w.separable))) return false;
  if (SEIN_VERBS.has(w.word) && !/\bist\b/.test(vf.perfect)) return false;
  if (vf.participle && !/(ge|t|en)$/.test(vf.participle)) return false;
  return true;
}

// ---------- Word detail sheet: inbuilt conjugation / declension ----------
// Clicking a verb (or noun) word title opens its full chart inside the
// site — no verbformen.de trip needed. Data reuses the /api/ai dictionary
// structured response, cached per word in localStorage; the local word
// record stays the source for meaning/example.
let wordDetailScrollY = 0;
let wordDetailWord = null;
function wordDetailCache() {
  try { return JSON.parse(localStorage.getItem("dw-word-detail-v1") || "{}"); }
  catch (e) { return {}; }
}
function wordDetailComplete(w, d) {
  if (!d || !d.found) return false;
  if (w.type === "verb")
    return !!(d.verbForms && d.verbForms.ich && d.verbForms.imperative);
  if (w.type === "noun") return !!(d.declension && d.declension.nomSg);
  return true;
}
function detailRow(label, value, speakText) {
  if (!value) return "";
  return `<div class="detail-row"><span class="detail-label">${esc(label)}</span>
    <span class="detail-value">${esc(value)}</span>
    ${speakText ? speakBtn(speakText, "উচ্চারণ শোনো") : ""}</div>`;
}
function wordDetailHtml(w, d, error) {
  const head = `<div class="detail-head">
      <div class="word-title">${articleChip(w)}${esc(displayWord(w))}${typePill(w)}</div>
      <div class="word-meta">${esc(w.level)} · ${esc(w.topic)}${w.plural ? ` · Plural: ${esc(w.plural)}` : ""}</div>
      <div class="word-meaning">${esc(w.meaning)}${englishHtml(w)}</div>
      ${examplesHtml(w)}
      <div class="detail-speak">${speakBtn(spokenWord(w), "উচ্চারণ শোনো")}<span class="muted">উচ্চারণ শোনো</span></div>
    </div>`;
  if (error) {
    return `${head}<div class="detail-error">
      <p>${esc(error)}</p>
      <button class="btn btn-secondary" id="word-detail-retry" type="button">আবার চেষ্টা করো</button>
      ${externalWordLinks(w.word)}
    </div>`;
  }
  if (!d) return `${head}<p class="muted detail-loading">🦜 Tia chart বানাচ্ছে… একটু অপেক্ষা করো।</p>`;
  let chart = "";
  if (w.type === "verb" && d.verbForms) {
    const vf = d.verbForms;
    const pres = [["ich", vf.ich], ["du", vf.du], ["er/sie/es", vf.er],
      ["wir", vf.wir], ["ihr", vf.ihr], ["sie/Sie", vf.sie]];
    chart += `<h3 class="detail-section">Präsens (এখন)</h3><div class="detail-grid detail-grid-serial">` +
      pres.map(([k, v]) => detailRow(k, v, v ? `${k.split("/")[0]} ${v}` : "")).join("") + `</div>`;
    chart += `<h3 class="detail-section">আরও রূপ</h3><div class="detail-grid">` +
      detailRow("Präteritum", vf.preterite, vf.preterite) +
      detailRow("Perfekt", vf.perfect, vf.perfect) +
      detailRow("Partizip II", vf.participle, vf.participle) +
      detailRow("সহায়ক verb", vf.auxiliary, "") + `</div>`;
    const imp = vf.imperative || {};
    if (imp.du || imp.ihr || imp.sie) {
      chart += `<h3 class="detail-section">Imperativ (আদেশ)</h3><div class="detail-grid detail-grid-serial">` +
        detailRow("du", imp.du, imp.du) + detailRow("ihr", imp.ihr, imp.ihr) +
        detailRow("Sie", imp.sie, imp.sie) + `</div>`;
    }
    const prefix = w.separable || vf.separable;
    if (prefix) chart += `<p class="detail-note">✂️ এটা <strong>trennbares Verb</strong> —
      “${esc(prefix)}” অংশটা আলাদা হয়ে বাক্যের শেষে যায়।
      যেমন Präsens-এ: <strong>${esc(vf.ich || "")}</strong></p>`;
  } else if (w.type === "noun") {
    const decl = d.declension || {};
    const cases = [["Nominativ", decl.nomSg, decl.nomPl],
      ["Genitiv", decl.genSg, decl.genPl],
      ["Dativ", decl.datSg, decl.datPl],
      ["Akkusativ", decl.akkSg, decl.akkPl]];
    if (cases.some(([, sg, pl]) => sg || pl)) {
      chart += `<h3 class="detail-section">Deklination (article-এর রূপ)</h3>
        <div class="detail-table-wrap"><table class="detail-table">
        <thead><tr><th>Kasus</th><th>Singular</th><th>Plural</th></tr></thead><tbody>` +
        cases.map(([k, sg, pl]) => `<tr><th>${k}</th>
          <td>${esc(sg || "—")} ${sg && sg !== "—" ? speakBtn(sg, "উচ্চারণ শোনো") : ""}</td>
          <td>${esc(pl || "—")} ${pl && pl !== "—" ? speakBtn(pl, "উচ্চারণ শোনো") : ""}</td></tr>`).join("") +
        `</tbody></table></div>`;
    } else {
      chart += `<div class="detail-grid">` +
        detailRow("Article", w.article, spokenWord(w)) +
        detailRow("Plural", d.plural || w.plural, d.plural || w.plural) +
        detailRow("Genitiv", d.genitive, d.genitive) + `</div>`;
    }
  }
  return `${head}${chart}
    <p class="muted detail-foot">আরও দেখতে চাইলে:</p>${externalWordLinks(w.word)}`;
}
function renderWordDetail(d, error) {
  const body = $("word-detail-body");
  if (!body || !wordDetailWord) return;
  body.innerHTML = wordDetailHtml(wordDetailWord, d, error);
  body.querySelector("#word-detail-retry")?.addEventListener("click",
    () => loadWordDetail(wordDetailWord, true));
}
async function loadWordDetail(w, force = false) {
  // Accuracy guard: built-in engine/irregular table beats AI and cache.
  if (w.type === "verb") {
    const engine = conjugateVerb(w);
    if (engine) {
      renderWordDetail({ found: true, word: w.word, label: "verb",
        verbForms: engine.verbForms, _source: engine.source });
      return;
    }
  }
  const cache = wordDetailCache();
  if (!force && wordDetailComplete(w, cache[w.id]) &&
      (w.type !== "verb" || conjugationSane(w, cache[w.id].verbForms))) {
    renderWordDetail(cache[w.id]); return;
  }
  // Reuse an AI-dictionary result only if it already has the full chart.
  const dictCached = aiDictCache()[normalizeSearch(w.word)];
  if (!force && wordDetailComplete(w, dictCached) &&
      (w.type !== "verb" || conjugationSane(w, dictCached.verbForms))) {
    cache[w.id] = dictCached;
    try { localStorage.setItem("dw-word-detail-v1", JSON.stringify(cache)); } catch (e) {}
    renderWordDetail(dictCached); return;
  }
  if (aiCountToday() >= AI_DAILY_LIMIT) {
    renderWordDetail(null,
      "আজ অনেক chart বানানো হয়ে গেছে, তাই এখন আর বানানো যাচ্ছে না। কাল আবার খুলো।");
    return;
  }
  const owner = currentAskOwner();
  renderWordDetail(null);
  try {
    const res = await fetch(window.dwApi ? window.dwApi("/api/ai") : "/api/ai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "dictionary", message: w.word,
        context: { level: w.level, source: "library", answered: true,
          word: w.word, article: w.article || "", meaning: w.meaning,
          plural: w.plural || "", topic: w.topic, type: w.type } }),
    });
    const data = await res.json().catch(() => ({}));
    if (wordDetailWord !== w) return; // user already closed/switched
    if (res.ok && data.dictionary && data.dictionary.found &&
        w.type === "verb" && !conjugationSane(w, data.dictionary.verbForms)) {
      bumpAiCount(owner);
      renderWordDetail(null,
        "AI-এর chart টা যাচাইয়ে মিললো না, তাই ভুল chart দেখাচ্ছি না। নিচের link-এ দেখো।");
    } else if (res.ok && data.dictionary && data.dictionary.found) {
      bumpAiCount(owner);
      cache[w.id] = data.dictionary;
      try { localStorage.setItem("dw-word-detail-v1", JSON.stringify(cache)); } catch (e) {}
      renderWordDetail(data.dictionary);
    } else if (data.error === "quota" || data.error === "rate_limited") {
      renderWordDetail(null, "আজ অনেক chart বানানো হয়ে গেছে, একটু পরে আবার চেষ্টা করো।");
    } else if (data.error === "ai_not_configured") {
      renderWordDetail(null, "এখন chart বানাতে পারছি না, একটু পরে আবার চেষ্টা করো।");
    } else {
      renderWordDetail(null, "Chart বানাতে সমস্যা হলো। আবার চেষ্টা করো।");
    }
  } catch (e) {
    if (wordDetailWord === w)
      renderWordDetail(null, "Internet-এ সমস্যা হচ্ছে মনে হয়। Connection দেখে আবার চেষ্টা করো!");
  }
}
function openWordDetail(w) {
  if (!w) return;
  wordDetailWord = w;
  wordDetailScrollY = window.scrollY;
  $("word-detail-title").textContent =
    w.type === "verb" ? `${displayWord(w)} · Conjugation` : `${displayWord(w)} · Deklination`;
  $("word-detail-overlay").classList.remove("hidden");
  document.body.classList.add("detail-open");
  $("word-detail-close").focus({ preventScroll: true });
  loadWordDetail(w);
}
function closeWordDetail() {
  $("word-detail-overlay").classList.add("hidden");
  document.body.classList.remove("detail-open");
  wordDetailWord = null;
  if (window.scrollY !== wordDetailScrollY) window.scrollTo(0, wordDetailScrollY);
}
function wireWordDetail() {
  // Capture phase: flashcard click flips the card — opening the chart
  // must not also flip it.
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-word-detail]");
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    openWordDetail(wordById(btn.dataset.wordDetail));
  }, true);
  $("word-detail-close").addEventListener("click", closeWordDetail);
  $("word-detail-overlay").addEventListener("click", (e) => {
    if (e.target === $("word-detail-overlay")) closeWordDetail();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" &&
        !$("word-detail-overlay").classList.contains("hidden")) closeWordDetail();
  });
}

function setLibraryMode(mode) {
  libraryMode = mode === "books" ? "books" : "words";
  const wordsBtn = $("library-mode-words");
  const booksBtn = $("library-mode-books");
  if (wordsBtn) {
    wordsBtn.classList.toggle("active", libraryMode === "words");
    wordsBtn.setAttribute("aria-selected", String(libraryMode === "words"));
  }
  if (booksBtn) {
    booksBtn.classList.toggle("active", libraryMode === "books");
    booksBtn.setAttribute("aria-selected", String(libraryMode === "books"));
  }
  const searchWrap = $("vocab-search-wrap");
  if (searchWrap) searchWrap.classList.toggle("hidden", libraryMode === "books");
  const note = $("library-head-note");
  if (note) note.textContent = libraryMode === "books"
    ? "সবার জন্য ফ্রি বই পড়ো, অথবা তোমার নিজের PDF বই যোগ করে যেকোনো জায়গা থেকে পড়ো।"
    : "German শব্দ বা বাংলা অর্থ লিখে খুঁজো, অথবা level-এ click করে পুরো word list দেখো।";
  $("library-content")?.classList.toggle("hidden", libraryMode === "books");
  $("books-content")?.classList.toggle("hidden", libraryMode !== "books");
  if (libraryMode === "books") renderBooks();
  else renderLibrary();
}

function renderLibrary() {
  const box = $("library-content");
  if (!box || libraryMode === "books") return;
  if (!libraryQuery.trim()) clearTimeout(aiDictTimer);
  if (libraryQuery.trim()) {
    const allResults = searchWords(libraryQuery);
    const results = filterByLibraryType(allResults);
    const shown = results.slice(0, 80);
    box.innerHTML = `
      <div class="section-head search-head">
        <h2>🔍 “${esc(libraryQuery.trim())}”</h2>
        <p class="muted">${results.length
          ? `${bn(results.length)}টা শব্দ পাওয়া গেছে${results.length > shown.length ? ` · প্রথম ${bn(shown.length)}টা দেখাচ্ছি, আরও নির্দিষ্ট করে লিখো` : ""}`
          : "পাওয়া যায়নি"}</p>
      </div>
      ${libraryTypeChips(allResults)}
      ${aiDictHtml(libraryQuery.trim(), allResults)}
      ${results.length
        ? `<div class="word-list">${shown.map(libraryWordCard).join("")}</div>`
        : `<div class="search-empty">
             <div class="search-empty-icon" aria-hidden="true">🦜</div>
             <h3>পাওয়া যায়নি</h3>
             <p class="muted">বানানটা একটু বদলে দেখো — umlaut ছাড়াও চলবে (universitat), বাংলা অর্থ বা Banglish-এও চলবে (cha, boi, pani)।</p>
           </div>`}`;
    scheduleAutoAiDictionary(libraryQuery.trim(), allResults);
    wireLibraryTypeChips(box);
    box.querySelector("[data-ai-dict]")?.addEventListener("click",
      () => runAiDictionary(libraryQuery.trim()));
    box.querySelector("[data-ai-ask]")?.addEventListener("click", () => {
      const d = aiDict?.result;
      if (!d?.found) return;
      setContext({ id: "ai-dict", word: d.word, article: d.article || "",
        plural: d.plural || "", meaning: d.meaning, topic: "AI dictionary",
        type: d.label === "noun" ? "noun" : d.label === "verb" ? "verb" : "other",
        level: ["A1", "A2", "B1"].includes(d.level) ? d.level : (progress?.level || "A1") },
        "library", true);
      openAskTia();
    });
    return;
  }
  if (!libraryLevel) {
    box.innerHTML = `<div class="library-levels">${LEVELS.map((l) => {
      const count = WORDS.filter((w) => w.level === l.id).length;
      return `
      <button class="library-level-card ${count ? "" : "soon"}" data-library-level="${l.id}">
        <span class="level-name">${l.label}</span>
        <span class="level-count">${count ? `মোট ${bn(count)}টা শব্দ` : "শীঘ্রই আসছে"}</span>
        <span class="level-open">${count ? "Word list দেখো →" : "এখনো শব্দ যোগ হয়নি"}</span>
      </button>`;
    }).join("")}</div>`;
    box.querySelectorAll("[data-library-level]").forEach((b) =>
      b.addEventListener("click", () => { libraryLevel = b.dataset.libraryLevel; libraryType = "all"; renderLibrary(); }));
    animateIn(box, "content-swap");
    return;
  }

  const words = WORDS.filter((w) => w.level === libraryLevel);
  const shownWords = filterByLibraryType(words);
  const topics = [...new Set(shownWords.map((w) => w.topic))];
  box.innerHTML = `
    <button class="btn btn-ghost library-back" id="library-back">← সব level</button>
    <div class="section-head">
      <h2>${esc(libraryLevel)} — মোট ${bn(words.length)}টা শব্দ</h2>
    </div>
    ${libraryTypeChips(words)}
    ${words.length === 0
      ? `<p class="muted">এই level-এর শব্দ শীঘ্রই আসছে।</p>`
      : topics.map((t) => {
          const inTopic = shownWords.filter((w) => w.topic === t);
          return `<h3 class="library-topic">${esc(t)} <span class="muted">(${bn(inTopic.length)}টা)</span></h3>
                  <div class="word-list">${inTopic.map(libraryWordCard).join("")}</div>`;
        }).join("")}`;
  $("library-back").addEventListener("click", () => { libraryLevel = null; libraryType = "all"; renderLibrary(); });
  wireLibraryTypeChips(box);
  animateIn(box, "content-swap");
}

function openLibrary() {
  if (!user || !progress) return;
  setContext(null, "library", true);
  show("app-view");
  switchTab("library");
  if (libraryMode === "books") renderBooks();
  else renderLibrary();
}


// ---------- Learning Path: separate pedagogical A1 journey ----------
// Path is its own learning game, completely separate from Practice:
// its own screens (inside the Path tab), sequential unlocks and stored
// node progress. Practice stays free/unlocked regardless of Path, and
// Path never launches Practice games. Only the underlying learned-words
// data is shared, so Library/progress stay truthful.
//
// Every unit teaches before it tests, in small chunks:
//   📖 শেখো (learn) -> 👀 চেনো (recognize meaning)
//   -> 🃏 Article (nouns only, after learning) -> ... -> ⭐ Checkpoint
//   -> 🎁 chest reward. Nodes unlock strictly in sequence.
const PATH_CHUNK_SIZE = 10;
const STAGE_PASS_RATIO = .6; // stage practice pass mark (checkpoint stays 70%)
// PATH_BASICS + CURRICULA live with chapterAssignment() above (daily
// sets and the Path share the one Kapitel assignment).
const PATH_NODE_META = {
  lesson: { icon: "🎓", label: "শেখো" },
  practice1: { icon: "✏️", label: "Practice ১" },
  practice2: { icon: "🎯", label: "Practice ২" },
  learn: { icon: "📖", label: "শেখো" },
  recognize: { icon: "👀", label: "চেনো" },
  article: { icon: "🃏", label: "Article" },
  checkpoint: { icon: "⭐", label: "Checkpoint" },
  chest: { icon: "🎁", label: "Reward" },
};

function ensurePathProgress() {
  if (!progress.path || typeof progress.path !== "object") progress.path = {};
  if (!progress.path.done || typeof progress.path.done !== "object") progress.path.done = {};
  if (!progress.path.scores || typeof progress.path.scores !== "object") progress.path.scores = {};
  if (!Array.isArray(progress.chests)) progress.chests = [];
  return progress.path;
}

// Path level segment (A1/A2/B1 selector, like Grammar): null follows
// the user's selected level; tapping a segment browses that level's
// path without changing the account level. Progress ids are already
// level-namespaced ("A2:unit:lesson:id"), so levels never mix.
let pathLevel = null;
function effectivePathLevel() {
  return pathLevel && LEVELS.some((l) => l.id === pathLevel && l.available)
    ? pathLevel : progress.level;
}

function pathUnits(level = progress.level) {
  ensurePathProgress();
  // Same Kapitel assignment the daily sets use (chapterAssignment):
  // maxWords caps a Kapitel's word load; remaining words of the same
  // topic flow into later Kapitel that also list the topic, so the
  // 12-Kapitel Netzwerk sequence can revisit themes (e.g. Studium
  // und Beruf in A1 Kap. 2, 7 and 10) without one unit swallowing all.
  // Later-added words no Kapitel took land at the end of their topic's
  // last Kapitel (or Kapitel 12), so there is no leftover unit.
  const defs = chapterAssignment(level).chapters
    .map(({ def, words }) => ({ ...def, words: [...words] }))
    .filter((u) => u.words.length > 0 || (u.lessons || []).length > 0);

  const units = defs.map((def, index) => {
    const learned = def.words.filter((w) => progress.learned.includes(w.id)).length;
    const nodes = [];
    // Literal course: each lesson teaches (Bengali explanation, examples,
    // dialogue) before any practice; unit words are sliced across lessons.
    // Stage structure (AL): every stage = ১ শেখো (lesson) -> Practice ১
    // -> Practice ২. Both practices must be passed (>=60%) before the
    // next stage unlocks; failing means retry, next stays locked.
    let cursor = 0;
    const pushStage = (lesson, words, stageIndex) => {
      const base = { chunkIndex: stageIndex, stageIndex, lesson, words };
      nodes.push({ ...base, id: `${level}:${def.id}:lesson:${lesson.id}`, type: "lesson" });
      nodes.push({ ...base, id: `${level}:${def.id}:practice1:${lesson.id}`, type: "practice1" });
      nodes.push({ ...base, id: `${level}:${def.id}:practice2:${lesson.id}`, type: "practice2" });
    };
    (def.lessons || []).forEach((lesson, li) => {
      const count = lesson.wordCount || 0;
      const words = def.words.slice(cursor, cursor + count);
      cursor += words.length;
      pushStage(lesson, words, li);
    });
    // Any remaining unit words become extra vocabulary lessons so every
    // word is taught inside the course.
    let extra = 0;
    while (cursor < def.words.length) {
      const words = def.words.slice(cursor, cursor + PATH_CHUNK_SIZE);
      cursor += words.length;
      pushStage({ id: `vocab-${extra}`, title: `আরও শব্দ ${bn(extra + 1)}`,
          goal: "এই unit-এর বাকি শব্দগুলো শিখি",
          steps: [{ type: "words" },
            { type: "teach", title: "শব্দ শেখার কৌশল",
              body: "প্রতিটা শব্দ <b>article সহ</b> মুখস্থ করো — যেমন শুধু <b>Stadt</b> না, <b>die Stadt</b>। তাহলেই পরে article নিয়ে আর ঝামেলা হবে না।" }] },
        words, (def.lessons || []).length + extra);
      extra += 1;
    }
    nodes.push({ id: `${level}:${def.id}:checkpoint`, type: "checkpoint", chunkIndex: -1, words: def.words });
    nodes.push({ id: `${level}:${def.id}:chest`, type: "chest", chunkIndex: -1, words: [] });
    return { ...def, level, index, learned, ratio: def.words.length ? learned / def.words.length : 0,
      nodes, unlocked: false, complete: false, nodeRatio: 0 };
  });

  // Migration (2026-12-21): courses were realigned to the 12-Kapitel
  // Netzwerk neu sequence, so old done ids (e.g. "A1:hallo:lesson:gruss",
  // legacy unprefixed "hallo:lesson:gruss", "A2:hallo:...") don't match
  // new node ids. Count those legacy completions and credit the same
  // number of earliest nodes in the new course — progress never re-locks.
  {
    const currentIds = new Set(units.flatMap((u) => u.nodes.map((n) => n.id)));
    const isLegacyForLevel = (id) => level === "A1"
      ? (id.startsWith("A1:") || !/^(A1|A2|B1):/.test(id))
      : id.startsWith(`${level}:`);
    let legacyLeft = Object.keys(progress.path.done)
      .filter((id) => isLegacyForLevel(id) && !currentIds.has(id) &&
        !currentIds.has(`${level}:${id}`)).length;
    for (const unit of units) {
      for (const node of unit.nodes) {
        if (legacyLeft <= 0) break;
        if (node.type === "chest" || progress.path.done[node.id]) continue;
        node.legacyMigrated = true;
        legacyLeft -= 1;
      }
      if (legacyLeft <= 0) break;
    }
  }

  let prev = null;
  for (const unit of units) {
    const legacyId = (id) => id.replace(/^A1:/, "");
    const storedInUnit = unit.nodes.some((n) => progress.path.done[n.id] || n.legacyMigrated ||
      (level === "A1" && progress.path.done[legacyId(n.id)]));
    // Next unit opens only when the previous unit's checkpoint is passed
    // (or the user already has stored progress inside this unit).
    unit.unlocked = unit.index === 0 || !prev || prev.complete || storedInUnit;
    const storedDone = (n) => Boolean(progress.path.done[n.id] ||
      (level === "A1" && progress.path.done[legacyId(n.id)]));
    let previousComplete = unit.unlocked;
    unit.nodes.forEach((node, ni) => {
      const chunkLearned = node.words.length
        ? node.words.filter((w) => progress.learned.includes(w.id)).length / node.words.length : 0;
      // Migration: users who already passed a LATER node (next lesson or
      // the unit checkpoint) before stage practices existed keep that
      // progress — earlier practices count as passed, nothing re-locks.
      node.migrated = (node.type === "practice1" || node.type === "practice2") &&
        !storedDone(node) &&
        unit.nodes.slice(ni + 1).some((n) => n.type !== "chest" && storedDone(n));
      node.complete = node.type === "chest"
        ? progress.chests.includes(`${level}:${unit.id}`) ||
          (level === "A1" && (progress.chests.includes(unit.id) || progress.chests.includes(unit.topics[0])))
        : storedDone(node) || node.migrated || node.legacyMigrated ||
          (node.type === "learn" && chunkLearned >= .8);
      node.unlocked = node.type === "chest"
        ? unit.nodes.find((n) => n.type === "checkpoint")?.complete && !node.complete
        : previousComplete;
      node.best = progress.path.scores[node.id] || (level === "A1" ? progress.path.scores[legacyId(node.id)] : null) || null;
      if (node.type !== "chest") previousComplete = node.complete;
    });
    // A stage is complete when শেখো + both practices are done.
    unit.stages = [];
    for (const node of unit.nodes) {
      if (node.stageIndex == null) continue;
      if (!unit.stages[node.stageIndex]) unit.stages[node.stageIndex] =
        { index: node.stageIndex, lesson: node.lesson, nodes: [], complete: false };
      unit.stages[node.stageIndex].nodes.push(node);
    }
    unit.stages.forEach((st) => { st.complete = st.nodes.every((n) => n.complete); });
    const scored = unit.nodes.filter((n) => n.type !== "chest");
    unit.nodeRatio = scored.length
      ? scored.filter((n) => n.complete).length / scored.length : 0;
    unit.complete = Boolean(unit.nodes.find((n) => n.type === "checkpoint")?.complete);
    prev = unit;
  }
  return units;
}

function nextPathStep(level = progress.level) {
  if (!progress) return null;
  const units = pathUnits(level);
  for (const unit of units) {
    const node = unit.nodes.find((n) => n.type !== "chest" && n.unlocked && !n.complete);
    if (node) return { unit, node };
  }
  for (const unit of units) {
    const chest = unit.nodes.find((n) => n.type === "chest" && n.unlocked && !n.complete);
    if (chest) return { unit, node: chest };
  }
  return null;
}

function currentPathUnit() {
  const step = nextPathStep();
  if (step) return step.unit;
  const units = pathUnits();
  return units[units.length - 1] || null;
}

async function markPathNode(unit, node, ratio) {
  ensurePathProgress();
  if (typeof ratio === "number") {
    const best = progress.path.scores[node.id] || 0;
    progress.path.scores[node.id] = Math.max(best, Math.round(ratio * 100));
  }
  progress.path.done[node.id] = true;
  touchStreak();
  await persist();
  renderHome();
  renderProgress();
}

function pathNodeLabel(node) {
  const meta = PATH_NODE_META[node.type];
  if (node.type === "lesson" && node.lesson) return `${meta.icon} শেখো: ${node.lesson.title}`;
  if ((node.type === "practice1" || node.type === "practice2") && node.lesson)
    return `${meta.icon} ${meta.label}${node.type === "practice1" ? " · অর্থ" : " · article ও grammar"}`;
  return node.chunkIndex >= 0
    ? `${meta.icon} ${meta.label} ${bn(node.chunkIndex + 1)}`
    : `${meta.icon} ${meta.label}`;
}

let pathSeries = "tia"; // "tia" | "netzwerk" (open course, no access gate)
let netzwerkVisuals = null;
let nwLevel = ["A1", "A2", "B1"].includes(localStorage.getItem("dw-nw-level"))
  ? localStorage.getItem("dw-nw-level") : "A1";
const nwKapitelOf = (level) => Math.min(12, Math.max(1,
  Number(localStorage.getItem("dw-nw-kapitel-" + level.toLowerCase()) ||
    (level === "A1" ? localStorage.getItem("dw-nw-kapitel") : 1) || 1) || 1));
let nwKapitel = nwKapitelOf(nwLevel);
const nwChaptersByLevel = {}; // lazy-loaded per level with the course
async function loadNwChapters(level) {
  if (nwChaptersByLevel[level]) return nwChaptersByLevel[level];
  const files = level === "A2"
    ? [["./nw-a2-k1-k3.js", "NW_A2_K1_K3"], ["./nw-a2-k4-k6.js", "NW_A2_K4_K6"],
       ["./nw-a2-k7-k9.js", "NW_A2_K7_K9"], ["./nw-a2-k10-k12.js", "NW_A2_K10_K12"]]
    : [["./nw-a1-k2-k4.js", "NW_A1_K2_K4"], ["./nw-a1-k5-k7.js", "NW_A1_K5_K7"],
       ["./nw-a1-k8-k10.js", "NW_A1_K8_K10"], ["./nw-a1-k11-k12.js", "NW_A1_K11_K12"]];
  const parts = await Promise.all(files.map(([f, name]) =>
    import(f).then(m => m[name] || []).catch(() => [])));
  const chapters = (level === "A1" ? [NETZWERK_A1_K1, ...parts.flat()] : parts.flat())
    .sort((a, b) => a.kapitel - b.kapitel);
  // Exact listening tasks for every A1 publisher audio, answers verified
  // against Klett's official Kursbuch transcripts (2026-12-27).
  if (level === "A1") {
    const tasks = await import("./nw-a1-audio-tasks.js")
      .then(m => m.NW_A1_AUDIO_TASKS || {}).catch(() => ({}));
    for (const c of chapters) for (const l of c.lessons)
      for (const m of (l.media || []))
        if (m.type === "audio" && !m.task) {
          const t = tasks[m.title.replace(/^Audio\s+/, "")];
          if (t) m.task = t;
        }
  }
  nwChaptersByLevel[level] = chapters;
  return chapters;
}
function seriesSelectorHtml() {
  return `<div class="grammar-levels path-levels" role="tablist" aria-label="Course series">
    <button class="grammar-level-btn${pathSeries === "tia" ? " active" : ""}" data-path-series="tia" type="button">Deutsch Tia</button>
    <button class="grammar-level-btn${pathSeries === "netzwerk" ? " active" : ""}" data-path-series="netzwerk" type="button">Netzwerk neu</button>
  </div>`;
}
function nwLevelSelectorHtml() {
  const meta = [["A1", "১২ Kapitel · তৈরি"], ["A2", "১২ Kapitel · তৈরি"], ["B1", "Coming soon"]];
  return `<div class="nw-level-row" role="tablist" aria-label="Netzwerk level বাছো">${meta.map(([lv, sub]) =>
    `<button class="nw-level-btn${nwLevel === lv ? " active" : ""}" type="button" role="tab"
      aria-selected="${nwLevel === lv}" data-nw-level="${lv}"><strong>${lv}</strong><small>${sub}</small></button>`).join("")}</div>`;
}
function wireSeriesSelector(box) {
  box.querySelectorAll("[data-path-series]").forEach((b) =>
    b.addEventListener("click", () => { pathSeries = b.dataset.pathSeries; renderPath(); }));
  box.querySelectorAll("[data-nw-level]").forEach((b) =>
    b.addEventListener("click", () => {
      if (b.dataset.nwLevel === nwLevel) return;
      nwLevel = b.dataset.nwLevel; nwKapitel = nwKapitelOf(nwLevel);
      try { localStorage.setItem("dw-nw-level", nwLevel); } catch {}
      delete box.dataset.nwOpen;
      renderNetzwerkPath(box, { animateCourse: true });
    }));
}


const NW_ART_COLOR = { der: "#2563eb", die: "#dc2626", das: "#059669" };
// Teaching sections only (examples/words/bridge/summary): article colour
// is a memory aid there. Quiz options must NEVER use this — the colour
// itself answers "which one is die?" (Alamin, 2026-12-27). Quiz options
// render as plain esc() text, and article questions hide the article in
// the option words themselves (see netzwerk-course.js 1a).
function nwArtHtml(text) {
  const m = String(text).match(/^(der|die|das)\s+(.+)$/);
  if (!m) return esc(text);
  return `<span style="color:${NW_ART_COLOR[m[1]]};font-weight:800">${m[1]}</span> ${esc(m[2])}`;
}
// Quiz options are shuffled at render time, keeping each option's
// original index for the answer check. The authored data had the
// correct practice answer in the middle 23/35 times (last only 2/35),
// so position alone was a giveaway; shuffling kills that pattern for
// practice, listening, mark and match-dropdown options alike.
function nwShuffled(options) {
  return shuffle(options.map((o, oi) => [o, oi]));
}
// Generated scene images live in netzwerk-visuals.js; this adds only
// the task caption / word-bridge cards under the picture.
function nwVectorHtml(l) {
  if (l.vector === "objects9") {
    return `<div class="nw-callout nw-callout--task">
      <strong>ছবি দেখে অনুমান করো</strong>
      <p>৯টা numbered ছবি আগে চুপ করে দেখো। তারপর নিচের game-এ মেলাও, শেষে শুনে article-সহ বলো।
      <span class="nw-art nw-art--der">der</span> ·
      <span class="nw-art nw-art--die">die</span> ·
      <span class="nw-art nw-art--das">das</span></p></div>`;
  }
  if (l.vector === "bridge") {
    return `<div class="nw-callout nw-callout--info">
      <strong>শব্দের সেতু — Deutsch ⇄ বাংলা</strong>
      <p>ছবির দুই ছাত্রের মতো শব্দ বিনিময় করো: “die Flasche?” — “বোতল!”</p>
      <div class="nw-bridge-grid">${(l.bridge || []).map(([de, b, note]) =>
        `<div class="nw-bridge-card"><div><strong>${nwArtHtml(de)}</strong> ${speakBtn(de)} <span aria-hidden="true">⇄</span> <strong>${esc(b)}</strong></div><small>${esc(note)}</small></div>`).join("")}</div></div>`;
  }
  return "";
}
function nwRoadmapHtml(k, currentId, done, nextId) {
  // Serial status on every chip: ✓ completed, ▶ current/next, ○ not started.
  return `<nav class="nw-roadmap" aria-label="Kapitel roadmap">
    ${k.lessons.map((x) => {
      const st = done.has(x.id) ? "done" : (x.id === currentId || x.id === nextId) ? "current" : "todo";
      const sym = st === "done" ? "✓" : st === "current" ? "▶" : "○";
      return `<span class="nw-roadmap-chip is-${st}"${x.id === currentId ? ' aria-current="step"' : ""}>${sym} ${esc(x.step)}</span>`;
    }).join('<span class="nw-roadmap-sep" aria-hidden="true">›</span>')}
  </nav>`;
}
function nwSec(no, title, body, cls = "") {
  if (!body) return "";
  return `<section class="nw-sec ${cls}"><header class="nw-sec-head"><span class="nw-sec-no">${bn(no)}</span><h5>${title}</h5></header><div class="nw-sec-body">${body}</div></section>`;
}
function nwSummaryHtml(l) {
  if (!l.summaryGroups && !l.verbTable) return "";
  const groups = (l.summaryGroups || []).map(([title, rows]) =>
    `<div class="nw-summary-group"><h6>${esc(title)}</h6><dl>${rows.map(([de, b]) =>
      `<div><dt>${nwArtHtml(de)} ${speakBtn(de)}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl></div>`).join("");
  const verbs = l.verbTable ? `<div class="nw-table-wrap"><table class="nw-table"><thead><tr>${l.verbTable.columns.map(c => `<th>${esc(c)}</th>`).join("")}</tr></thead>
    <tbody>${l.verbTable.rows.map(r => `<tr>${r.map((c, ci) => ci === 0 ? `<th scope="row">${esc(c)}</th>` : `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>` : "";
  const grammar = (l.grammarNotes || []).length
    ? `<ul class="nw-grammar-notes">${l.grammarNotes.map(([t, x]) => `<li><strong>${esc(t)}</strong><span>${esc(x)}</span></li>`).join("")}</ul>` : "";
  return `<div class="nw-summary"><div class="nw-summary-grid">${groups}</div>${grammar}${verbs}</div>`;
}
// Grammar detail box (orange contrast section): when a lesson teaches
// a named grammar point, spell the rule out in detail in Bengali --
// form, word order, common mistake -- instead of one thin line.
const NW_GRAMMAR_DETAILS = [
  [/Imperativ/i, "Imperativ", "কাউকে সরাসরি কিছু করতে বলা — আদেশ, অনুরোধ, পরামর্শ, নির্দেশ।", "দৈনন্দিন জীবনে সবচেয়ে বেশি লাগে: ডাক্তার, শিক্ষক, বন্ধু, দোকান — সবাই Imperativ-এ কথা বলে। না বুঝলে নির্দেশই বুঝবে না।", [
    "du (তুমি): verb-এর মূল রূপ, ending নেই, du শব্দটাও নেই — Komm! Lern! Mach Sport!",
    "ihr (তোমরা): ihr-রূপটাই, pronoun ছাড়া — Kommt! Lernt! Macht Sport!",
    "Sie (আপনি): infinitive + Sie — Kommen Sie! Lernen Sie! Machen Sie Sport!",
    "Separable verb-এর prefix শেষে: Steh auf! Ruf mich an! Stehen Sie auf!",
    "e → i/ie বদল থাকে: Gib! Nimm! Lies! কিন্তু a → ä বদল থাকে না: Fahr! Schlaf gut!",
    "sein অনিয়মিত: Sei ruhig! Seid leise! Seien Sie bitte ruhig!"],
    "নরম করতে bitte: Komm bitte her! Warten Sie bitte! নিষেধে nicht: Geh nicht weg! পরামর্শেও Imperativ: Trink viel Wasser!",
    "du-এর সঙ্গে -st রাখা (Kommst!) — Imperativ-এ ending কেটে ফেলো।"],
  [/Perfekt/i, "Perfekt", "অতীত বলার মূল রূপ — যা হয়ে গেছে তা বলা।", "কথা বলায় অতীত মানেই প্রায় সবসময় Perfekt। গতকাল কী করলে — এই প্রশ্নের উত্তর Perfekt ছাড়া হয় না।", [
    "গঠন: haben/sein (present) + Partizip II সবার শেষে — Ich habe gestern gelernt.",
    "বেশিরভাগে haben; যাওয়া/আসা/হওয়া জাতীয় নড়াচড়া ও অবস্থা বদলে sein — Ich bin gefahren.",
    "Partizip II: ge- + মূল + -t (gelernt); অনিয়মিত -en (gefahren, gesehen)।",
    "-ieren ও inseparable prefix-এ ge- নেই: studiert, bekommen, verstanden।",
    "Separable-এ ge- মাঝখানে: aufgestanden, eingekauft।"],
    "সময় আগে এলে verb দ্বিতীয়: Gestern habe ich gelernt. Nebensatz-এ Partizip + haben/sein শেষে জোড়া: …, weil ich gelernt habe।",
    "Partizip II মাঝখানে বসানো — ওটা সবসময় বাক্যের শেষে।"],
  [/Präteritum/i, "Präteritum", "অতীতের আরেক রূপ — মূলত লেখায়, আর কয়েকটা verb-এ মুখেও।", "গল্প, খবর, বই পড়তে গেলে Präteritum চিনতেই হবে; war/hatte/konnte মুখেও রোজ লাগে।", [
    "sein → war, haben → hatte, modal: konnte, musste, wollte, durfte, sollte।",
    "কথা বলায় এই কয়টাই Präteritum; বাকি verb-এ Perfekt।",
    "লেখায় সব verb হতে পারে: Er ging nach Hause und schlief."],
    "ich/er/sie/es একই রূপ: ich war, er war। du warst, wir waren।",
    "সব verb Präteritum-এ বলতে যাওয়া — মুখে Perfekt-ই স্বাভাবিক।"],
  [/Nebensatz|weil দিয়ে|weil-এর|dass দিয়ে|wenn দিয়ে|als \/ wenn|als\/wenn|weil.*verb শেষে/i, "Nebensatz", "দুই বাক্য জোড়া দেওয়া — কারণ, শর্ত, সময় বোঝাতে।", "শুধু ছোট বাক্যে কথা বললে শিশুর মতো শোনায়; কারণ/শর্ত বলতে Nebensatz লাগবেই, পরীক্ষায়ও বাধ্যতামূলক।", [
    "weil (কারণ), dass (যে), wenn (যখন/যদি), als (অতীতে একবার যখন) — পরে verb সবার শেষে।",
    "Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte.",
    "Nebensatz আগে এলে মূল বাক্যে verb দ্বিতীয়: Weil ich müde bin, gehe ich ins Bett.",
    "Separable verb জোড়া লেগে শেষে: …, weil ich um 6 Uhr aufstehe।"],
    "denn-এ verb শেষে যায় না (denn ich bin müde), weil-এ যায় — এই পার্থক্যটাই পরীক্ষার ফাঁদ।",
    "weil-এর পর verb দ্বিতীয় রাখা (weil ich bin müde) — ভুল।"],
  [/Komparativ|Superlativ/i, "Komparativ / Superlativ", "তুলনা করা — কোনটা বড়, কোনটা সবচেয়ে ভালো।", "দাম, শহর, খাবার, চাকরি — তুলনা ছাড়া সিদ্ধান্ত হয় না, রোজকার কথায় লাগে।", [
    "Komparativ: adjective + -er + als — Berlin ist größer als Dhaka.",
    "সমান হলে so … wie: Er ist so groß wie ich.",
    "Superlativ: am + adjective + -sten — am größten, am besten।",
    "অনিয়মিত: gut → besser → am besten; viel → mehr → am meisten; gern → lieber → am liebsten।",
    "এক স্বরে প্রায়ই Umlaut: alt → älter, jung → jünger।"],
    "Noun-এর আগে Superlativ: der größte Mann (ending বদলায়)।",
    "als-এর জায়গায় wie বলা তুলনায় — wie শুধু সমানে।"],
  [/reflexiv/i, "Reflexive Verben", "কাজটা নিজের দিকেই ফেরে — নিজেকে/নিজের জন্য।", "sich freuen, sich treffen জাতীয় verb জার্মানে প্রচুর; pronoun ছাড়া বাক্য অসম্পূর্ণ।", [
    "Pronoun: mich, dich, sich, uns, euch, sich — Ich freue mich. Wir treffen uns.",
    "কিছুতে Dativ: Ich wasche mir die Hände. (Hände Akkusativ বলে mir)",
    "Nebensatz-এ pronoun subject-এর পরে, verb শেষে: …, weil ich mich freue।"],
    "sich erinnern an + Akkusativ, sich freuen auf/über — preposition মুখস্থ।",
    "pronoun বাদ দেওয়া (Ich freue) — reflexive-এ pronoun বাধ্যতামূলক।"],
  [/Wechselpräposition/i, "Wechselpräpositionen", "জায়গা বোঝানো নয়টা preposition, যারা দুই case নেয়।", "ঘরে জিনিস কোথায় আছে/রাখছো — বাসা, কাজ, রোজকার বর্ণনায় এটা ছাড়া চলে না।", [
    "in, an, auf, vor, hinter, neben, unter, über, zwischen।",
    "Wo? (স্থির) → Dativ: Das Buch liegt auf dem Tisch.",
    "Wohin? (নড়াচড়া) → Akkusativ: Ich lege das Buch auf den Tisch.",
    "স্থির: liegen/stehen/sitzen + Dativ। নড়াচড়া: legen/stellen/setzen + Akkusativ।"],
    "in dem = im, in das = ins, an dem = am, an das = ans — contraction মুখস্থ।",
    "শুধু verb দেখে case ঠিক করা — প্রশ্ন Wo/Wohin দিয়ে ভাবো।"],
  [/Konjunktiv|Könnten Sie|würde gern|hätte gern|könnte|sollte দিয়ে|পরামর্শ.*sollte/i, "Konjunktiv II", "ভদ্রতা, পরামর্শ, ইচ্ছা আর কল্পনা — যা বাস্তব নয় বা নরম করে বলা।", "সরাসরি আদেশ রূঢ় শোনায়; অফিস/দোকানে Könnten Sie…? বললেই ভদ্র।", [
    "ভদ্র অনুরোধ: Könnten Sie mir helfen?",
    "পরামর্শ: Du solltest mehr schlafen.",
    "ইচ্ছা: Ich würde gern in Berlin wohnen. Ich hätte gern einen Kaffee.",
    "würde + infinitive শেষে; hätte/wäre মুখস্থ: Wenn ich Zeit hätte, würde ich reisen."],
    "Wenn-Satz-এ দুই দিকেই Konjunktiv II হতে পারে।",
    "würde-এর সঙ্গে আরেকটা würde — infinitive-ই শেষে থাকে।"],
  [/Relativsatz/i, "Relativsätze", "কোন মানুষ/জিনিসটা, তা বাক্য দিয়ে চেনানো।", "নাম না জানলে বর্ণনা দিতে হয় — der Mann, der… এই গঠন ছাড়া বর্ণনা অসম্ভব।", [
    "Der Mann, der dort steht, ist mein Lehrer.",
    "Pronoun আগের noun-এর gender/number মানে, case নিজের বাক্যের কাজ অনুযায়ী।",
    "Nominativ der/die/das/die; Akkusativ den/die/das/die।",
    "Verb সবার শেষে: …, die ich gestern gekauft habe।"],
    "Preposition-সহ: der Mann, mit dem ich spreche (Dativ)।",
    "case আগের বাক্য থেকে নেওয়া — নিজের বাক্য দেখো।"],
  [/Modal/i, "Modalverben", "পারা, চাওয়া, বাধ্য হওয়া, অনুমতি — মূল verb-এর অর্থে এই রঙ যোগ করা।", "können/müssen/wollen ছাড়া দৈনন্দিন চাওয়া-পারা বলাই যায় না।", [
    "können পারা, müssen বাধ্য, wollen চাওয়া, dürfen অনুমতি, sollen উচিত, möchten চাই (ভদ্র)।",
    "Modal verb দ্বিতীয় জায়গায়, মূল verb infinitive হয়ে শেষে: Ich kann gut Deutsch sprechen.",
    "ich/er একই: ich kann, er kann; ich muss, er muss।"],
    "Perfekt-এ modal সাধারণত Präteritum-এ: Ich konnte nicht kommen.",
    "মূল verb-এ ending দেওয়া (spreche) — infinitive-ই থাকে।"],
  [/trennbar|separable/i, "Trennbare Verben", "Prefix আলাদা হয়ে বাক্যের শেষে যায় এমন verb।", "aufstehen, einkaufen, anrufen — রোজকার verb-এর বড় অংশই trennbar।", [
    "Present-এ prefix শেষে: Ich stehe um 6 Uhr auf.",
    "Modal/Perfekt/Nebensatz-এ জোড়া: Ich muss aufstehen. Ich bin aufgestanden.",
    "জোর prefix-এ পড়লে trennbar: ÁUFstehen।"],
    "zu-এর সঙ্গে মাঝখানে: aufzustehen।",
    "prefix verb-এর গায়ে রেখে দেওয়া present-এ।"],
  [/Possessiv/i, "Possessivartikel", "কার জিনিস — আমার, তোমার, তার বোঝানো।", "পরিবার, জিনিসপত্র, শরীর — মালিকানা বলতে রোজ লাগে।", [
    "mein, dein, sein (তার-ছেলে), ihr (তার-মেয়ে/তাদের), unser, euer, Ihr (আপনার)।",
    "Ending noun-এর gender/case অনুযায়ী: mein Bruder, meine Schwester, meinen Bruder (Akk)।"],
    "sein/ihr গুলিয়ে ফেলা সবচেয়ে সাধারণ ভুল — মালিক ছেলে হলে sein, মেয়ে হলে ihr।",
    "মালিক না দেখে noun দেখে sein/ihr বাছা।"],
  [/W-Frage|W-শব্দ|Fragewörter|Woher|Wohin/i, "W-Fragen", "কে, কী, কোথায়, কখন — তথ্য জানতে প্রশ্ন করা।", "প্রশ্ন করতে না পারলে কথাই এগোয় না; পরিচয়ের প্রথম ধাপই W-Frage।", [
    "Wer কে, Was কী, Wo কোথায়, Woher কোথা থেকে, Wohin কোথায় (যাওয়া), Wann কখন, Wie কেমন/কীভাবে, Warum কেন।",
    "W-শব্দ প্রথমে, verb দ্বিতীয়: Wo wohnst du? Wie heißt du?"],
    "Wie viel (কত), Wie lange (কতক্ষণ), Welche (কোনটা)।",
    "verb শেষে পাঠানো W-Frage-এ — verb দ্বিতীয়ই থাকে।"],
  [/Artikel|der\/das\/die|ein\/eine|ein, eine|der, das, die|article-সহ|article table/i, "Artikel (der/die/das)", "প্রতিটা noun-এর লিঙ্গ-চিহ্ন — der ছেলে, die মেয়ে, das নিরপেক্ষ।", "Article ভুল হলে case, pronoun, adjective ending — সব ভুল হয়। শব্দের সঙ্গে article মুখস্থ করো।", [
    "মানুষ: der Mann, die Frau। -ung/-heit/-keit/-ion সবসময় die। -chen/-lein সবসময় das।",
    "Plural-এ সব die: die Männer, die Frauen, die Kinder।",
    "ein/eine অনির্দিষ্ট, kein/keine নেই বোঝাতে।"],
    "রঙ দিয়ে মনে রাখো: der নীল, die লাল, das সবুজ — এই site-এও তাই।",
    "শব্দ একা মুখস্থ করা article ছাড়া।"],
  [/Negation|kein\/keine|nicht বনাম kein|kein.*nicht|nicht.*kein/i, "Negation (nicht / kein)", "না বলা — নেই বোঝাতে kein, বাকি সব না-তে nicht।", "না বলতে না পারলে সবকিছুতেই হ্যাঁ বলতে হয়!", [
    "Noun-এর আগে kein: Ich habe kein Geld. Das ist kein Problem.",
    "Verb/adjective/জায়গা না করতে nicht: Ich komme nicht. Das ist nicht gut.",
    "nicht সাধারণত শেষের দিকে, যেটা না করছো তার আগে।"],
    "kein-এর ending ein-এর মতোই: keinen, keine, keinem।",
    "সব জায়গায় nicht বসানো noun-এর আগে।"],
  [/Adjektivendung|Adjektiv-ending|Adjektiv nach|adjective-এর ending/i, "Adjektivendungen", "Noun-এর আগে adjective-এর ending gender/case অনুযায়ী বদলায়।", "der große Mann, ein großer Mann — ending-ই বলে দেয় noun-টা কোন case-এ।", [
    "der/die/das-এর পর দুর্বল ending: der große Mann, die große Frau, das große Kind।",
    "ein-এর পর masculine Nominativ-এ -er: ein großer Mann; neuter-এ -es: ein großes Kind।",
    "Article না থাকলে শক্ত ending: großer Mann, kaltes Wasser।"],
    "Plural-এ der-এর পর -en: die großen Männer।",
    "সব জায়গায় -e বসানো।"],
  [/Genitiv/i, "Genitiv", "কার — মালিকানা বোঝানো case।", "das Auto meines Vaters — লেখায় ও আনুষ্ঠানিক কথায় লাগে; wegen/trotz-এর পরেও।", [
    "der/das → des (+ noun-এ -s/-es): des Mannes, des Kindes। die/plural → der।",
    "wegen des Wetters, trotz des Regens, während des Kurses।"],
    "মুখের কথায় অনেকে von + Dativ বলে, কিন্তু পরীক্ষায় Genitiv-ই চাই।",
    "noun-এ -s দিতে ভুলে যাওয়া masculine/neuter-এ।"],
  [/Infinitiv mit zu|zu \+ infinitive|um … zu|um \.\.\. zu/i, "Infinitiv mit zu", "দুই verb জোড়া দেওয়া — করতে চাই, ভুলে গেছি জাতীয় বাক্য।", "Ich habe vergessen, dich anzurufen — এমন বাক্য রোজকার।", [
    "zu + infinitive শেষে: Es ist wichtig, Deutsch zu lernen.",
    "Trennbar-এ zu মাঝখানে: aufzustehen, einzukaufen।",
    "Modal verb-এর পর zu হয় না: Ich kann schwimmen. (zu ছাড়া)"],
    "um … zu (জন্য/উদ্দেশ্য): Ich lerne Deutsch, um in Deutschland zu arbeiten.",
    "modal-এর পর zu বসানো।"],
  [/Präsens|verb-এর রূপ|verb table|ich -e|du -st|Verb বসাও|verb বদলায়/i, "Präsens (এখনকার verb)", "এখন বা রোজ যা হয়, তা বলা। verb মানে কাজের শব্দ — খাওয়া, যাওয়া, পড়া।", "নিজের কথা বলতে গেলেই Präsens লাগে: আমি কোথায় থাকি, কী করি, কী পছন্দ করি।", [
    "আগে মানুষটা দেখো: ich, du, er/sie, wir, ihr, sie/Sie।",
    "সাধারণ ending: ich -e, du -st, er/sie -t, wir -en, ihr -t, sie/Sie -en।",
    "কিছু verb-এর মাঝের স্বর বদলায়: lesen → du liest, sprechen → er spricht, fahren → du fährst।",
    "arbeiten/öffnen জাতীয় verb-এ বাড়তি e আসে: du arbeitest, er arbeitet।"],
    "একটা verb শিখলে ছয়টা রূপ একসঙ্গে মুখে বলো। শুধু চোখে পড়লে মুখে আসবে না।",
    "সবার জন্য একই রূপ বলা — মানুষ বদলালে verb-এর শেষও বদলায়।"],
  [/sein\/haben|sein ও haben|war, hatte/i, "sein / haben", "sein মানে হওয়া/থাকা, haben মানে থাকা/পাওয়া। এই দুইটা জার্মানের সবচেয়ে কাজের verb।", "পরিচয়, পেশা, বয়স, ক্ষুধা, সময় — সব জায়গায় এই দুইটা ঘুরে ফিরে আসে।", [
    "sein: ich bin, du bist, er/sie ist, wir sind, ihr seid, sie/Sie sind।",
    "haben: ich habe, du hast, er/sie hat, wir haben, ihr habt, sie/Sie haben।",
    "পেশা বলতে sein, article ছাড়া: Ich bin Student. Ich bin Lehrerin.",
    "ক্ষুধা/তৃষ্ণা/সময়ে haben: Ich habe Hunger. Ich habe Zeit."],
    "অতীতে war/hatte: Ich war krank. Ich hatte keine Zeit.",
    "বাংলা ভেবে Ich bin Hunger বলা — ক্ষুধায় haben হবে।"],
  [/verb দ্বিতীয়|বাক্যের অবস্থান|Satzbau|verb সবসময় দ্বিতীয়/i, "Satzbau (বাক্য সাজানো)", "জার্মান বাক্যে verb প্রায় সবসময় দ্বিতীয় জায়গায় বসে। এটা জার্মানের বড় নিয়ম।", "শব্দ জানলেও বাক্য সাজাতে না পারলে কথা আটকে যায়। এই এক নিয়মে অনেক বাক্য ঠিক হয়ে যায়।", [
    "সাধারণ বাক্য: Ich lerne heute Deutsch. (আমি আজ জার্মান শিখছি।)",
    "সময় আগে এলে verb তবু দ্বিতীয়: Heute lerne ich Deutsch.",
    "জায়গা আগে এলেও একই: In Berlin wohne ich.",
    "W-প্রশ্নেও verb দ্বিতীয়: Wo wohnst du? Wann kommst du?"],
    "Modal/trennbar/Perfekt-এ দ্বিতীয় verb-টা শেষে যায়, কিন্তু মূল verb দ্বিতীয় জায়গাতেই থাকে।",
    "সময় আগে বসিয়ে তারপর ich বসানো: Heute ich lerne — ভুল।"],
  [/হ্যাঁ\/না প্রশ্ন|Ja\/Nein/i, "Ja/Nein-Fragen", "যে প্রশ্নের উত্তর হ্যাঁ বা না, সেখানে verb সবার আগে আসে।", "দোকান, অফিস, বন্ধু — অনুমতি আর তথ্য চাইতে এই প্রশ্ন রোজ লাগে।", [
    "Verb প্রথমে: Gehst du ins Kino? Kommst du morgen?",
    "উত্তর ছোট হলেও চলবে: Ja. / Nein. তারপর এক লাইন যোগ করো।",
    "না-বাচক উত্তরে doch আসতে পারে: — Kommst du nicht? — Doch, ich komme."],
    "ভদ্র করতে bitte যোগ করো: Kannst du mir bitte helfen?",
    "W-প্রশ্নের মতো সাজানো: Du gehst ins Kino? — এটা অবাক হওয়ার সুর, সাধারণ প্রশ্ন নয়।"],
  [/du বনাম Sie|du\/Sie|formal.*informal|informal.*formal/i, "du / Sie", "du মানে তুমি — বন্ধু, পরিবার, সহপাঠী। Sie মানে আপনি — অপরিচিত, শিক্ষক, অফিস।", "ভুল মানুষকে du বললে অভদ্র শোনাতে পারে। জার্মানিতে এই পার্থক্য খুব গুরুত্বপূর্ণ।", [
    "du-এর সঙ্গে verb-এর du-রূপ: Wie heißt du? Wo wohnst du?",
    "Sie-এর সঙ্গে infinitive-এর মতো রূপ: Wie heißen Sie? Wo wohnen Sie?",
    "Sie সবসময় বড় হাতের S দিয়ে লেখা হয়।",
    "সন্দেহ হলে Sie বলো — ভদ্র থাকা নিরাপদ।"],
    "নাম ধরে ডাকলে formal-এ Herr/Frau + পদবি: Guten Tag, Frau Berger.",
    "Sie লিখতে গিয়ে ছোট s — sie মানে তারা/সে (মেয়ে), অর্থ বদলে যায়।"],
  [/Zahlen|সংখ্যা|Ordinalzahl/i, "Zahlen / Ordinalzahlen", "সংখ্যা দিয়ে দাম, বয়স, ফোন, তারিখ, সময় — সব বলা হয়।", "বাজারে দাম, অফিসে তারিখ, ফোনে নম্বর — সংখ্যা ছাড়া একদিনও চলে না।", [
    "০–১২ মুখস্থ: null, eins, zwei, drei, vier, fünf, sechs, sieben, acht, neun, zehn, elf, zwölf।",
    "১৩–১৯: dreizehn, vierzehn … neunzehn। খেয়াল: sechzehn, siebzehn।",
    "২১ থেকে উল্টো: einundzwanzig = এক-আর-বিশ। আগে একক, পরে দশক।",
    "তারিখে Ordinalzahl: am ersten, am zweiten, am dritten, am siebten, am zwanzigsten।"],
    "ফোন নম্বর একটা একটা অঙ্কে বলো। দামে Komma: 2,50 = zwei Euro fünfzig।",
    "২১-কে বাংলার মতো আগে বিশ বলা — জার্মানে আগে এক।"],
  [/Plural|plural-এর|plural মুখস্থ|plural-এ সব/i, "Plural (বহুবচন)", "একটা জিনিস অনেকগুলো হলে noun-এর শেষ বদলায়।", "বই, মানুষ, ঘর — অনেকগুলো বলতে গেলেই plural লাগে, আর plural-এ article সবসময় die।", [
    "পাঁচ ধরনের শেষ: -e, -(e)n, -er, -s, আর বদল নেই।",
    "অনেক noun-এ Umlaut আসে: der Arzt → die Ärzte, das Buch → die Bücher।",
    "মেয়েদের পেশা -in → -innen: Lehrerin → Lehrerinnen।",
    "নতুন noun শিখলে তিনটা একসঙ্গে: article + noun + plural।"],
    "Dictionary-তে plural ছোট করে লেখা থাকে — সেটা দেখার অভ্যাস করো।",
    "সব plural-এ -s লাগানো — জার্মানে -s সবচেয়ে কম ব্যবহৃত হয়।"],
  [/Zeitangaben|Uhrzeit|ঘড়ির সময়|halb acht|am Montag|um drei/i, "Zeitangaben (সময় বলা)", "কখন হবে, কটা বাজে — দিন, ঘণ্টা, তারিখ বলার নিয়ম।", "Termin, ট্রেন, ক্লাস, কাজ — সময় ভুল বুঝলে সব এলোমেলো হয়ে যায়।", [
    "দিন/দিনের অংশে am: am Montag, am Vormittag। কিন্তু রাতে: in der Nacht।",
    "ঘড়ির সময়ে um: um drei Uhr, um halb acht।",
    "মাস/ঋতুতে im: im Januar, im Sommer।",
    "halb acht মানে ৭:৩০ — আটটার পথে অর্ধেক। এটা সবচেয়ে বড় ফাঁদ।"],
    "Official সময় ২৪ ঘণ্টায়: 14:45 = vierzehn Uhr fünfundvierzig।",
    "halb acht-কে ৮:৩০ ভাবা।"],
  [/Ortsangaben|Wohin|Woher|zu, bei, aus|beim Chef|zum Chef/i, "Ortsangaben (জায়গা বলা)", "কোথায় যাচ্ছো, কোথায় আছো, কোথা থেকে আসছো — তিন প্রশ্ন, তিন ধরনের preposition।", "ঠিকানা, অফিস, বাসা, দোকান — জায়গা বলতে না পারলে পথেই আটকে যাবে।", [
    "Wohin? মানুষের কাছে zu: zum Chef, zur Ärztin। শহর/দেশে nach/in।",
    "Wo? মানুষের কাছে bei: beim Chef, bei der Chefin। ভবনের ভিতরে in: im Haus, in der Bank।",
    "Woher? জায়গা থেকে aus: aus dem Haus। মানুষের কাছ থেকে von: vom Chef।",
    "ছোট রূপ মুখস্থ: zum, zur, beim, vom, im, am, ins, ans।"],
    "দোকান/প্রতিষ্ঠানে প্রায়ই in + Dativ/Akkusativ: in der Bäckerei, in die Bäckerei।",
    "মানুষের কাছে যেতে in বলা — মানুষের কাছে zu/bei হবে।"],
  [/und \/ oder \/ aber|und\/oder\/aber|denn|deshalb|trotzdem/i, "Sätze verbinden (বাক্য জোড়া)", "ছোট ছোট বাক্য জুড়ে বড় কথা বলা — আর, অথবা, কিন্তু, কারণ, তাই।", "শুধু ছোট বাক্যে কথা বললে বাচ্চাদের মতো শোনায়। জোড়া দিলেই কথা স্বাভাবিক হয়।", [
    "und (আর), oder (অথবা), aber (কিন্তু), denn (কারণ) — verb-এর জায়গা বদলায় না।",
    "deshalb (তাই) আর trotzdem (তবুও)-এর পর verb দ্বিতীয়: Ich bin müde, deshalb gehe ich ins Bett.",
    "weil (কারণ)-এর পর verb শেষে: Ich gehe ins Bett, weil ich müde bin."],
    "একই কথা তিনভাবে বলা যায় — denn, weil, deshalb। তিনটাই শিখলে কথা নমনীয় হয়।",
    "deshalb-এর পর ich বসিয়ে verb তৃতীয় করা।"],
  [/welcher|dieser/i, "welcher / dieser", "welcher মানে কোনটা, dieser মানে এইটা। দোকানে জিনিস বাছতে লাগে।", "পোশাক, জুতা, বই কিনতে গিয়ে কোনটা/এইটা বলতেই হয়।", [
    "Nominativ: welcher/dieser (der), welche/diese (die), welches/dieses (das)।",
    "Akkusativ-এ শুধু masculine বদলায়: welchen/diesen Mantel।",
    "Dativ: welchem/diesem, welcher/dieser, welchem/diesem, plural welchen/diesen।"],
    "উত্তরেও একই শব্দ ফিরিয়ে বলা যায়: — Welchen Mantel? — Diesen hier.",
    "সব জায়গায় welche বলা — gender দেখতে হবে।"],
  [/Pronomen man|Indefinitpronomen|jemand|niemand/i, "man / jemand / niemand", "নাম না জানা মানুষের কথা বলা — লোকে বলে, কেউ, কেউ না।", "শহরে কী করা যায়, নিয়ম কী — এসব বলতে man সবচেয়ে কাজের শব্দ।", [
    "man-এর সঙ্গে er/sie-রূপ: Man kann hier gut essen. Man fährt mit dem Bus.",
    "jemand = কেউ, niemand = কেউ না। দুটোই singular।",
    "জিনিসের জন্য: alles (সব), etwas (কিছু), nichts (কিছু না)।"],
    "man-এর Dativ einem, Akkusativ einen: Das hilft einem. Man sieht einen selten.",
    "man-এর সঙ্গে wir-রূপ বলা।"],
  [/werden/i, "werden", "হয়ে ওঠা/হওয়া বোঝানো verb — পেশা, বয়স, অবস্থা বদল।", "আমি নার্স হতে চাই, সে ডাক্তার হয়েছে — স্বপ্ন আর বদলের কথা werden দিয়ে।", [
    "Präsens: ich werde, du wirst, er/sie wird, wir werden, ihr werdet, sie/Sie werden।",
    "পেশা: Ich werde Krankenpfleger. Sie wird Ärztin.",
    "Adjective-এর সঙ্গে: Es wird kalt. Ich werde müde.",
    "বয়স: Morgen werde ich 20."],
    "অতীতে wurde / ist geworden: Er ist Arzt geworden.",
    "পেশার আগে article বসানো: Ich werde ein Arzt — সাধারণত article থাকে না।"],
  [/Was für ein/i, "Was für ein/e …?", "কী ধরনের — জিনিসটার ধরন জানতে চাওয়া।", "কী ধরনের বই, কেমন গাড়ি — ধরন জিজ্ঞেস করতে এই প্রশ্ন লাগে।", [
    "Nominativ: Was für ein Mann? Was für eine Frau? Was für ein Kind?",
    "Akkusativ: Was für einen Mantel suchst du?",
    "Plural-এ ein থাকে না: Was für Bücher liest du?"],
    "উত্তরে adjective আসে: Einen warmen Mantel. Ein spannendes Buch.",
    "plural-এও eine বসানো।"],
  [/Verb \+ Präposition|verb\+Präposition|Präposition.*verb|sich freuen auf|warten auf/i, "Verb + Präposition", "কিছু verb-এর সঙ্গে নির্দিষ্ট preposition জোড়া বেঁধে থাকে। জোড়া হিসেবেই মুখস্থ করতে হয়।", "অপেক্ষা করা, মনে করা, যত্ন নেওয়া — preposition ভুল হলে বাক্যটাই ভুল শোনায়।", [
    "sich freuen auf + Akkusativ: Ich freue mich auf den Urlaub.",
    "sich erinnern an + Akkusativ: Ich erinnere mich an den Tag.",
    "warten auf + Akkusativ: Wir warten auf den Bus.",
    "sprechen mit + Dativ: Ich spreche mit dem Lehrer."],
    "প্রতিটা জোড়া একটা নিজের বাক্য দিয়ে শেখো, শুধু তালিকা পড়ে নয়।",
    "বাংলা/ইংরেজি ভেবে preposition বাছা।"],
  [/wo\(r\)|Worüber|Worauf|Woran|Präposition.*W-Frage/i, "wo(r)- / da(r)- Wörter", "জিনিস নিয়ে প্রশ্নে wo + preposition জুড়ে যায়: Worauf? Woran?", "কীসের জন্য অপেক্ষা করছো, কী নিয়ে ভাবছো — এসব প্রশ্নে এই গঠন লাগে।", [
    "স্বরধ্বনির আগে r আসে: worauf, woran, worüber। নাহলে womit, wofür।",
    "মানুষ হলে আলাদা: Auf wen wartest du? Mit wem sprichst du?",
    "উত্তরেও da(r)-: Darauf warte ich. Damit arbeite ich."],
    "Verb-এর preposition-টাই প্রশ্নে আসে — আগে verb-এর জোড়া জানতে হবে।",
    "মানুষের জন্য Worauf বলা।"],
  [/Indirekte|indirekte Fragen|ob-Fragen/i, "Indirekte Fragen", "অন্যের প্রশ্ন নিজের বাক্যে বলা — সে জিজ্ঞেস করলো, কেন…", "ভদ্রভাবে তথ্য চাইতে আর অন্যের কথা বলতে এটা লাগে।", [
    "W-প্রশ্নে W-শব্দ থাকে, verb শেষে: Er fragt, warum der Zug steht.",
    "হ্যাঁ/না প্রশ্নে ob: Sie fragt, ob der Bus kommt.",
    "ভদ্র শুরু: Können Sie mir sagen, wo der Bahnhof ist?"],
    "মূল বাক্য আগে, তারপর comma, তারপর প্রশ্ন-অংশ।",
    "verb দ্বিতীয় জায়গায় রেখে দেওয়া।"],
  [/verb \+ gern|gern মানে|mögen ও|mögen:|পছন্দের ধাপ|gern \/ mögen/i, "gern / mögen", "পছন্দ বলার দুই উপায় — কাজ পছন্দ হলে gern, জিনিস পছন্দ হলে mögen।", "শখ আর খাবারের পছন্দ বলা পরিচয়ের প্রথম ধাপ।", [
    "কাজের সঙ্গে gern: Ich schwimme gern. Ich lese gern.",
    "জিনিসের সঙ্গে mögen: Ich mag Schokolade. Ich mag Musik.",
    "mögen-এর রূপ: ich mag, du magst, er/sie mag, wir mögen, ihr mögt, sie mögen।",
    "আরও পছন্দ: lieber। সবচেয়ে পছন্দ: am liebsten।"],
    "möchten মানে চাই (অর্ডারে): Ich möchte einen Kaffee.",
    "Ich mag schwimmen বলা — কাজে gern হবে: Ich schwimme gern."],
  [/Dativ/i, "Dativ", "কাকে/কার জন্য — পাওয়ার মানুষটা।", "geben, helfen, gefallen — কাকে দিচ্ছো বলতে Dativ ছাড়া উপায় নেই।", [
    "Article: der → dem, die → der, das → dem, plural → den (+ noun-এ -n)।",
    "Pronoun: mir, dir, ihm, ihr, uns, euch, ihnen/Ihnen।",
    "সবসময় Dativ preposition: mit, nach, bei, seit, von, zu, aus।",
    "Dativ verb: helfen, danken, gefallen, gehören, antworten — Ich helfe dir."],
    "দুই object থাকলে মানুষ (Dativ) আগে, জিনিস (Akkusativ) পরে: Ich gebe dem Mann das Buch.",
    "helfen-এ Akkusativ বসানো (ich helfe dich) — ভুল, dir হবে।"],
  [/Akkusativ/i, "Akkusativ", "কী/কাকে — কাজটা সরাসরি যার ওপর পড়ে।", "খাওয়া, কেনা, দেখা — প্রায় প্রতিটা বাক্যেই Akkusativ আছে।", [
    "শুধু masculine বদলায়: der → den, ein → einen, mein → meinen।",
    "Pronoun: mich, dich, ihn, sie, es, uns, euch, sie/Sie।",
    "সবসময় Akkusativ preposition: durch, für, gegen, ohne, um।"],
    "es gibt-এর পর সবসময় Akkusativ: Es gibt einen Park.",
    "die/das-ও বদলে ফেলা — ওরা একই থাকে।"],
];
// Every grammar topic gets the same slow, simple treatment: a small
// table the eye can hold, then spoken examples with Bengali meaning.
// Keyed by the topic name in NW_GRAMMAR_DETAILS above.
const NW_GRAMMAR_TABLES = {
  "Imperativ": [["কার জন্য","গঠন","উদাহরণ"],["du (তুমি)","verb-এর মূল রূপ","Komm! Lern!"],["ihr (তোমরা)","ihr-রূপ, pronoun ছাড়া","Kommt! Lernt!"],["Sie (আপনি)","infinitive + Sie","Kommen Sie!"],["sein","বিশেষ রূপ","Sei ruhig! Seien Sie ruhig!"]],
  "Perfekt": [["অংশ","কী বসে","উদাহরণ"],["শুরু","haben/sein (present)","Ich habe … / Ich bin …"],["শেষ","Partizip II","… gelernt / … gefahren"],["নিয়মিত","ge- … -t","machen → gemacht"],["অনিয়মিত","ge- … -en","fahren → gefahren"],["-ieren","ge- নেই","studieren → studiert"]],
  "Präteritum": [["verb","ich/er/sie","du","wir/sie"],["sein","war","warst","waren"],["haben","hatte","hattest","hatten"],["können","konnte","konntest","konnten"],["müssen","musste","musstest","mussten"],["wollen","wollte","wolltest","wollten"]],
  "Nebensatz": [["শব্দ","মানে","verb কোথায়"],["weil","কারণ","সবার শেষে"],["dass","যে","সবার শেষে"],["wenn","যখন/যদি","সবার শেষে"],["als","অতীতে একবার যখন","সবার শেষে"],["ob","কি না","সবার শেষে"],["denn","কারণ","দ্বিতীয় জায়গায়"]],
  "Komparativ / Superlativ": [["সাধারণ","বেশি (Komparativ)","সবচেয়ে (Superlativ)"],["groß","größer","am größten"],["klein","kleiner","am kleinsten"],["gut","besser","am besten"],["viel","mehr","am meisten"],["gern","lieber","am liebsten"],["alt","älter","am ältesten"]],
  "Reflexive Verben": [["মানুষ","pronoun","উদাহরণ"],["ich","mich","Ich freue mich."],["du","dich","Freust du dich?"],["er/sie","sich","Er freut sich."],["wir","uns","Wir treffen uns."],["ihr","euch","Trefft ihr euch?"],["sie/Sie","sich","Sie treffen sich."]],
  "Wechselpräpositionen": [["প্রশ্ন","case","উদাহরণ"],["Wo? কোথায় আছে","Dativ","auf dem Tisch"],["Wohin? কোথায় রাখছো","Akkusativ","auf den Tisch"],["স্থির verb","liegen/stehen/sitzen","Das Buch liegt …"],["নড়াচড়ার verb","legen/stellen/setzen","Ich lege das Buch …"]],
  "Konjunktiv II": [["কাজ","গঠন","উদাহরণ"],["ভদ্র অনুরোধ","Könnten Sie …?","Könnten Sie mir helfen?"],["পরামর্শ","sollte + infinitive","Du solltest schlafen."],["ইচ্ছা","würde gern + infinitive","Ich würde gern reisen."],["ভদ্র চাওয়া","hätte gern","Ich hätte gern einen Kaffee."],["কল্পনা","Wenn … hätte/wäre","Wenn ich Zeit hätte …"]],
  "Relativsätze": [["আগের noun","Nominativ","Akkusativ"],["der Mann","der","den"],["das Bild","das","das"],["die Frau","die","die"],["die Fans","die","die"]],
  "Modalverben": [["verb","মানে","ich/er রূপ"],["können","পারা","kann"],["müssen","বাধ্য হওয়া","muss"],["wollen","চাওয়া","will"],["dürfen","অনুমতি","darf"],["sollen","উচিত","soll"],["möchten","চাই (ভদ্র)","möchte"]],
  "Trennbare Verben": [["বাক্যের ধরন","prefix কোথায়","উদাহরণ"],["সাধারণ present","সবার শেষে","Ich stehe um 6 Uhr auf."],["Modal-এর সঙ্গে","জোড়া লেগে শেষে","Ich muss aufstehen."],["Perfekt","ge- মাঝখানে","Ich bin aufgestanden."],["Nebensatz","জোড়া লেগে শেষে","…, weil ich früh aufstehe."]],
  "Possessivartikel": [["মালিক","শব্দ","উদাহরণ"],["আমার","mein/meine","mein Bruder, meine Schwester"],["তোমার","dein/deine","dein Buch, deine Tasche"],["তার (ছেলে)","sein/seine","sein Vater"],["তার (মেয়ে)","ihr/ihre","ihr Vater"],["আমাদের","unser/unsere","unser Haus"],["আপনার","Ihr/Ihre","Ihr Name"]],
  "W-Fragen": [["শব্দ","মানে","উদাহরণ"],["Wer?","কে","Wer ist das?"],["Was?","কী","Was machst du?"],["Wo?","কোথায়","Wo wohnst du?"],["Woher?","কোথা থেকে","Woher kommst du?"],["Wohin?","কোথায় যাচ্ছো","Wohin gehst du?"],["Wann?","কখন","Wann kommst du?"],["Wie?","কেমন/কীভাবে","Wie geht es dir?"],["Warum?","কেন","Warum lernst du Deutsch?"]],
  "Artikel (der/die/das)": [["article","রঙ","উদাহরণ"],["der","নীল","der Mann, der Tisch"],["die","লাল","die Frau, die Stadt"],["das","সবুজ","das Kind, das Buch"],["die (plural)","লাল","die Männer, die Kinder"],["ein/eine","নতুন/অচেনা","ein Mann, eine Frau"],["kein/keine","নেই","kein Geld, keine Zeit"]],
  "Negation (nicht / kein)": [["কী না করছো","শব্দ","উদাহরণ"],["noun নেই","kein/keine","Ich habe kein Geld."],["verb না","nicht","Ich komme nicht."],["adjective না","nicht","Das ist nicht gut."],["জায়গা না","nicht","Er wohnt nicht hier."]],
  "Adjektivendungen": [["আগে কী আছে","masculine","feminine","neuter"],["der/die/das","der große Mann","die große Frau","das große Kind"],["ein/eine","ein großer Mann","eine große Frau","ein großes Kind"],["কিছু নেই","großer Mann","große Frau","großes Kind"],["plural (die)","die großen Männer","die großen Frauen","die großen Kinder"]],
  "Genitiv": [["article","Genitiv","উদাহরণ"],["der","des + noun-s","des Mannes"],["das","des + noun-s","des Kindes"],["die","der","der Frau"],["die (plural)","der","der Kinder"],["নাম","নাম + s","Sofias Schwester"]],
  "Infinitiv mit zu": [["গঠন","উদাহরণ","মানে"],["zu + infinitive","Deutsch zu lernen","জার্মান শেখা"],["trennbar","aufzustehen","উঠে দাঁড়ানো"],["um … zu","um zu arbeiten","কাজ করার জন্য"],["modal-এর পর","Ich kann schwimmen.","zu হয় না"]],
  "Präsens (এখনকার verb)": [["মানুষ","ending","lernen","lesen"],["ich","-e","lerne","lese"],["du","-st","lernst","liest"],["er/sie/es","-t","lernt","liest"],["wir","-en","lernen","lesen"],["ihr","-t","lernt","lest"],["sie/Sie","-en","lernen","lesen"]],
  "sein / haben": [["মানুষ","sein (হওয়া)","haben (থাকা/পাওয়া)"],["ich","bin","habe"],["du","bist","hast"],["er/sie/es","ist","hat"],["wir","sind","haben"],["ihr","seid","habt"],["sie/Sie","sind","haben"]],
  "Satzbau (বাক্য সাজানো)": [["প্রথমে","দ্বিতীয়ে verb","বাকি অংশ"],["Ich","lerne","heute Deutsch."],["Heute","lerne","ich Deutsch."],["In Berlin","wohne","ich."],["Wo","wohnst","du?"]],
  "Ja/Nein-Fragen": [["গঠন","উদাহরণ","উত্তর"],["verb + মানুষ + বাকি","Gehst du ins Kino?","Ja. / Nein."],["Modal দিয়ে","Kannst du mir helfen?","Ja, gern."],["না-বাচক প্রশ্ন","Kommst du nicht?","Doch, ich komme."]],
  "du / Sie": [["কার সঙ্গে","শব্দ","উদাহরণ"],["বন্ধু/পরিবার","du","Wie heißt du?"],["অপরিচিত/শিক্ষক","Sie","Wie heißen Sie?"],["নাম ধরে (formal)","Herr/Frau + পদবি","Guten Tag, Frau Berger."]],
  "Zahlen / Ordinalzahlen": [["সংখ্যা","জার্মান","তারিখে"],["1","eins","am ersten"],["2","zwei","am zweiten"],["3","drei","am dritten"],["7","sieben","am siebten"],["20","zwanzig","am zwanzigsten"],["21","einundzwanzig","am einundzwanzigsten"]],
  "Plural (বহুবচন)": [["শেষ","একবচন","বহুবচন"],["-e","der Tag","die Tage"],["-(e)n","die Stunde","die Stunden"],["-er","das Buch","die Bücher"],["-s","das Auto","die Autos"],["বদল নেই","der Lehrer","die Lehrer"],["-innen","die Lehrerin","die Lehrerinnen"]],
  "Zeitangaben (সময় বলা)": [["কীসের সময়","শব্দ","উদাহরণ"],["দিন","am","am Montag"],["দিনের অংশ","am","am Vormittag"],["ঘড়ি","um","um drei Uhr"],["মাস/ঋতু","im","im Januar, im Sommer"],["রাত","in der Nacht","in der Nacht schlafen"]],
  "Ortsangaben (জায়গা বলা)": [["প্রশ্ন","মানুষের কাছে","জায়গায়"],["Wohin? কোথায় যাচ্ছো","zu: zum Chef","nach Berlin / in die Bank"],["Wo? কোথায় আছো","bei: beim Chef","in Berlin / in der Bank"],["Woher? কোথা থেকে","von: vom Chef","aus Berlin / aus der Bank"]],
  "Sätze verbinden (বাক্য জোড়া)": [["শব্দ","মানে","verb কোথায়"],["und","আর","জায়গা বদলায় না"],["oder","অথবা","জায়গা বদলায় না"],["aber","কিন্তু","জায়গা বদলায় না"],["denn","কারণ","দ্বিতীয় জায়গায়"],["deshalb","তাই","deshalb-এর পর দ্বিতীয়"],["trotzdem","তবুও","trotzdem-এর পর দ্বিতীয়"],["weil","কারণ","সবার শেষে"]],
  "welcher / dieser": [["noun","কোনটা (Nominativ)","এইটা (Nominativ)","কোনটা (Akkusativ)"],["der Mantel","welcher","dieser","welchen"],["die Jacke","welche","diese","welche"],["das Hemd","welches","dieses","welches"],["die Schuhe","welche","diese","welche"]],
  "man / jemand / niemand": [["শব্দ","মানে","উদাহরণ"],["man","লোকে/মানুষ সাধারণত","Man kann hier gut essen."],["jemand","কেউ","Jemand ist da."],["niemand","কেউ না","Niemand ist da."],["alles","সব","Alles ist gut."],["etwas","কিছু","Ich möchte etwas trinken."],["nichts","কিছু না","Ich habe nichts."]],
  "werden": [["মানুষ","রূপ","উদাহরণ"],["ich","werde","Ich werde Krankenpfleger."],["du","wirst","Du wirst müde."],["er/sie","wird","Sie wird Ärztin."],["wir","werden","Wir werden Freunde."],["ihr","werdet","Ihr werdet besser."],["sie/Sie","werden","Sie werden 20."]],
  "Was für ein/e …?": [["noun","প্রশ্ন","উদাহরণ উত্তর"],["der Mantel","Was für einen Mantel?","Einen warmen Mantel."],["die Tasche","Was für eine Tasche?","Eine große Tasche."],["das Buch","Was für ein Buch?","Ein spannendes Buch."],["die Bücher","Was für Bücher?","Deutsche Bücher."]],
  "Verb + Präposition": [["জোড়া","case","উদাহরণ"],["sich freuen auf","Akkusativ","Ich freue mich auf den Urlaub."],["warten auf","Akkusativ","Wir warten auf den Bus."],["sich erinnern an","Akkusativ","Ich erinnere mich an den Tag."],["sprechen mit","Dativ","Ich spreche mit dem Lehrer."],["danken für","Akkusativ","Ich danke für deine Hilfe."]],
  "wo(r)- / da(r)- Wörter": [["প্রশ্ন","কার জন্য","উদাহরণ"],["Worauf?","জিনিস","Worauf wartest du?"],["Auf wen?","মানুষ","Auf wen wartest du?"],["Womit?","জিনিস","Womit fährst du?"],["Mit wem?","মানুষ","Mit wem fährst du?"],["Darauf","উত্তর (জিনিস)","Darauf warte ich."]],
  "Indirekte Fragen": [["ধরন","গঠন","উদাহরণ"],["W-প্রশ্ন","W-শব্দ + … + verb শেষে","Er fragt, wo der Bahnhof ist."],["হ্যাঁ/না প্রশ্ন","ob + … + verb শেষে","Sie fragt, ob der Bus kommt."],["ভদ্র শুরু","Können Sie mir sagen, …?","Können Sie mir sagen, wie spät es ist?"]],
  "gern / mögen": [["কী পছন্দ","শব্দ","উদাহরণ"],["কাজ","gern","Ich schwimme gern."],["জিনিস","mögen","Ich mag Schokolade."],["আরও পছন্দ","lieber","Ich trinke lieber Tee."],["সবচেয়ে পছন্দ","am liebsten","Am liebsten lese ich."],["অর্ডারে চাওয়া","möchten","Ich möchte einen Kaffee."]],
  "Dativ": [["article","Nominativ","Dativ"],["masculine","der/ein","dem/einem"],["neuter","das/ein","dem/einem"],["feminine","die/eine","der/einer"],["plural","die","den + noun-n"],["pronoun","ich/du/er","mir/dir/ihm"]],
  "Akkusativ": [["article","Nominativ","Akkusativ"],["masculine","der/ein","den/einen"],["neuter","das/ein","das/ein"],["feminine","die/eine","die/eine"],["plural","die","die"],["pronoun","ich/du/er","mich/dich/ihn"]],
};
const NW_GRAMMAR_EXAMPLES = {
  "Imperativ": [["Komm bitte her!","দয়া করে এদিকে এসো!"],["Stehen Sie bitte auf!","দয়া করে উঠে দাঁড়ান!"],["Trink viel Wasser!","অনেক পানি খাও!"]],
  "Perfekt": [["Ich habe gestern Deutsch gelernt.","আমি গতকাল জার্মান শিখেছি।"],["Sie ist nach Berlin gefahren.","সে বার্লিনে গেছে।"],["Wir haben Pizza gegessen.","আমরা পিৎজা খেয়েছি।"]],
  "Präteritum": [["Ich war gestern krank.","আমি গতকাল অসুস্থ ছিলাম।"],["Er hatte keine Zeit.","তার সময় ছিল না।"],["Wir konnten nicht kommen.","আমরা আসতে পারিনি।"]],
  "Nebensatz": [["Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte.","আমি জার্মান শিখছি, কারণ জার্মানিতে কাজ করতে চাই।"],["Ich glaube, dass er heute kommt.","আমার মনে হয়, সে আজ আসবে।"],["Wenn ich Zeit habe, besuche ich dich.","সময় পেলে তোমার কাছে যাবো।"]],
  "Komparativ / Superlativ": [["Berlin ist größer als Dhaka.","বার্লিন ঢাকার চেয়ে বড়।"],["Tee ist billiger als Kaffee.","চা কফির চেয়ে সস্তা।"],["Das ist am besten.","এটাই সবচেয়ে ভালো।"]],
  "Reflexive Verben": [["Ich freue mich auf den Urlaub.","আমি ছুটির জন্য খুশি/অপেক্ষা করছি।"],["Wir treffen uns morgen.","আমরা কাল দেখা করবো।"],["Er entschuldigt sich.","সে ক্ষমা চাইছে।"]],
  "Wechselpräpositionen": [["Das Buch liegt auf dem Tisch.","বইটা টেবিলের ওপর আছে।"],["Ich lege das Buch auf den Tisch.","আমি বইটা টেবিলের ওপর রাখছি।"],["Der Stuhl steht neben dem Fenster.","চেয়ারটা জানালার পাশে আছে।"]],
  "Konjunktiv II": [["Könnten Sie mir bitte helfen?","আপনি কি দয়া করে আমাকে সাহায্য করতে পারবেন?"],["Ich hätte gern einen Kaffee.","আমি একটা কফি চাই।"],["Du solltest mehr schlafen.","তোমার আরও ঘুমানো উচিত।"]],
  "Relativsätze": [["Der Mann, der dort steht, ist mein Lehrer.","যে লোকটা ওখানে দাঁড়িয়ে, তিনি আমার শিক্ষক।"],["Das Buch, das ich lese, ist gut.","যে বইটা পড়ছি, সেটা ভালো।"],["Die Frau, die ich kenne, wohnt hier.","যে মহিলাকে চিনি, তিনি এখানে থাকেন।"]],
  "Modalverben": [["Ich kann gut Deutsch sprechen.","আমি ভালো জার্মান বলতে পারি।"],["Wir müssen heute arbeiten.","আজ আমাদের কাজ করতেই হবে।"],["Darf ich hier sitzen?","আমি কি এখানে বসতে পারি?"]],
  "Trennbare Verben": [["Ich stehe um sechs Uhr auf.","আমি ছয়টায় উঠি।"],["Ruf mich bitte an!","আমাকে ফোন করো, দয়া করে!"],["Wir kaufen heute ein.","আমরা আজ বাজার করবো।"]],
  "Possessivartikel": [["Mein Bruder wohnt in Dhaka.","আমার ভাই ঢাকায় থাকে।"],["Ihre Tasche ist groß.","তার (মেয়ের) ব্যাগটা বড়।"],["Unser Haus ist klein.","আমাদের বাড়িটা ছোট।"]],
  "W-Fragen": [["Wie heißt du?","তোমার নাম কী?"],["Woher kommst du?","তুমি কোথা থেকে এসেছো?"],["Wann beginnt der Kurs?","কোর্স কখন শুরু হয়?"]],
  "Artikel (der/die/das)": [["Der Tisch ist groß.","টেবিলটা বড়।"],["Die Stadt ist schön.","শহরটা সুন্দর।"],["Das Kind spielt.","বাচ্চাটা খেলছে।"]],
  "Negation (nicht / kein)": [["Ich habe kein Geld.","আমার টাকা নেই।"],["Ich komme heute nicht.","আমি আজ আসবো না।"],["Das ist kein Problem.","এটা কোনো সমস্যা নয়।"]],
  "Adjektivendungen": [["Der große Mann ist mein Lehrer.","বড় লোকটা আমার শিক্ষক।"],["Ich kaufe einen warmen Mantel.","আমি একটা গরম কোট কিনছি।"],["Sie trägt eine rote Jacke.","সে একটা লাল জ্যাকেট পরেছে।"]],
  "Genitiv": [["Das ist das Auto meines Vaters.","এটা আমার বাবার গাড়ি।"],["Sofias Schwester wohnt hier.","সোফিয়ার বোন এখানে থাকে।"],["Wegen des Wetters bleiben wir zu Hause.","আবহাওয়ার কারণে আমরা বাসায় থাকছি।"]],
  "Infinitiv mit zu": [["Es ist wichtig, Deutsch zu lernen.","জার্মান শেখা জরুরি।"],["Ich habe vergessen, dich anzurufen.","তোমাকে ফোন করতে ভুলে গেছি।"],["Ich lerne Deutsch, um in Deutschland zu arbeiten.","জার্মানিতে কাজ করার জন্য জার্মান শিখছি।"]],
  "Präsens (এখনকার verb)": [["Ich lerne jeden Tag Deutsch.","আমি রোজ জার্মান শিখি।"],["Du liest ein Buch.","তুমি একটা বই পড়ছো।"],["Sie arbeitet in einem Krankenhaus.","সে একটা হাসপাতালে কাজ করে।"]],
  "sein / haben": [["Ich bin Student.","আমি ছাত্র।"],["Sie hat Hunger.","তার ক্ষুধা লেগেছে।"],["Wir sind zu Hause.","আমরা বাসায় আছি।"]],
  "Satzbau (বাক্য সাজানো)": [["Heute lerne ich Deutsch.","আজ আমি জার্মান শিখছি।"],["Morgens trinke ich Tee.","সকালে আমি চা খাই।"],["In Berlin wohne ich.","বার্লিনে আমি থাকি।"]],
  "Ja/Nein-Fragen": [["Gehst du heute ins Kino?","তুমি কি আজ সিনেমায় যাবে?"],["Kannst du mir helfen?","তুমি কি আমাকে সাহায্য করতে পারবে?"],["Hast du Zeit?","তোমার সময় আছে?"]],
  "du / Sie": [["Wie heißt du?","তোমার নাম কী? (বন্ধুকে)"],["Wie heißen Sie?","আপনার নাম কী? (ভদ্রভাবে)"],["Guten Tag, Frau Berger.","শুভ দিন, মিসেস বার্গার।"]],
  "Zahlen / Ordinalzahlen": [["Ich bin einundzwanzig Jahre alt.","আমার বয়স একুশ বছর।"],["Mein Geburtstag ist am dritten Mai.","আমার জন্মদিন তিন মে।"],["Das kostet zwei Euro fünfzig.","এটার দাম দুই ইউরো পঞ্চাশ।"]],
  "Plural (বহুবচন)": [["Die Bücher sind neu.","বইগুলো নতুন।"],["Die Lehrerinnen arbeiten hier.","শিক্ষিকারা এখানে কাজ করেন।"],["Ich habe zwei Kinder.","আমার দুইটা বাচ্চা আছে।"]],
  "Zeitangaben (সময় বলা)": [["Am Montag habe ich einen Termin.","সোমবার আমার একটা অ্যাপয়েন্টমেন্ট আছে।"],["Der Kurs beginnt um neun Uhr.","কোর্স নয়টায় শুরু হয়।"],["Es ist halb acht.","এখন সাড়ে সাতটা (৭:৩০)।"]],
  "Ortsangaben (জায়গা বলা)": [["Ich gehe zum Arzt.","আমি ডাক্তারের কাছে যাচ্ছি।"],["Ich bin beim Arzt.","আমি ডাক্তারের কাছে আছি।"],["Ich komme aus Bangladesch.","আমি বাংলাদেশ থেকে এসেছি।"]],
  "Sätze verbinden (বাক্য জোড়া)": [["Ich bin müde, deshalb gehe ich ins Bett.","আমি ক্লান্ত, তাই ঘুমাতে যাচ্ছি।"],["Es regnet, aber wir gehen spazieren.","বৃষ্টি হচ্ছে, কিন্তু আমরা হাঁটতে যাচ্ছি।"],["Ich bleibe zu Hause, denn ich bin krank.","আমি বাসায় থাকছি, কারণ অসুস্থ।"]],
  "welcher / dieser": [["Welchen Mantel möchten Sie?","কোন কোটটা চান?"],["Diesen hier, bitte.","এইটা, দয়া করে।"],["Welche Jacke ist billiger?","কোন জ্যাকেটটা সস্তা?"]],
  "man / jemand / niemand": [["Man kann hier gut essen.","এখানে ভালো খাওয়া যায়।"],["Jemand wartet draußen.","কেউ বাইরে অপেক্ষা করছে।"],["Niemand ist zu Hause.","বাসায় কেউ নেই।"]],
  "werden": [["Ich werde Krankenpfleger.","আমি নার্স হবো।"],["Es wird kalt.","ঠান্ডা পড়ছে।"],["Morgen werde ich zwanzig.","কাল আমার বয়স বিশ হবে।"]],
  "Was für ein/e …?": [["Was für ein Buch liest du?","কী ধরনের বই পড়ছো?"],["Was für einen Mantel suchst du?","কী ধরনের কোট খুঁজছো?"],["Was für Musik magst du?","কী ধরনের গান পছন্দ করো?"]],
  "Verb + Präposition": [["Ich warte auf den Bus.","আমি বাসের জন্য অপেক্ষা করছি।"],["Ich freue mich auf den Urlaub.","আমি ছুটির অপেক্ষায় আছি।"],["Sie spricht mit dem Lehrer.","সে শিক্ষকের সঙ্গে কথা বলছে।"]],
  "wo(r)- / da(r)- Wörter": [["Worauf wartest du?","কীসের জন্য অপেক্ষা করছো?"],["Auf wen wartest du?","কার জন্য অপেক্ষা করছো?"],["Darauf warte ich.","ওটার জন্যই অপেক্ষা করছি।"]],
  "Indirekte Fragen": [["Er fragt, wo der Bahnhof ist.","সে জিজ্ঞেস করছে স্টেশন কোথায়।"],["Sie fragt, ob der Bus kommt.","সে জিজ্ঞেস করছে বাস আসবে কি না।"],["Können Sie mir sagen, wie spät es ist?","বলতে পারবেন, কটা বাজে?"]],
  "gern / mögen": [["Ich schwimme gern.","আমি সাঁতার কাটতে পছন্দ করি।"],["Ich mag Schokolade.","আমি চকলেট পছন্দ করি।"],["Ich trinke lieber Tee.","আমি চা বেশি পছন্দ করি।"]],
  "Dativ": [["Ich helfe dir.","আমি তোমাকে সাহায্য করছি।"],["Die Jacke gefällt mir.","জ্যাকেটটা আমার ভালো লাগছে।"],["Ich fahre mit dem Bus.","আমি বাসে যাচ্ছি।"]],
  "Akkusativ": [["Ich kaufe einen Apfel.","আমি একটা আপেল কিনছি।"],["Sie liest das Buch.","সে বইটা পড়ছে।"],["Wir brauchen Hilfe.","আমাদের সাহায্য দরকার।"]],
};
function nwGrammarHits(l) {
  const notes = (l.grammarNotes || []).map(([t, x]) => `${t} ${x}`).join(" ");
  const limit = (l.grammarNotes || []).length ? 4 : 2;
  // Rank by where the topic is named: lesson title / summary notes are
  // the real teaching point; a word buried in an example sentence is
  // not. This stops incidental matches (gern, plural, ich bin …) from
  // pushing a full grammar box into unrelated lessons.
  return NW_GRAMMAR_DETAILS
    .map((entry, order) => {
      const re = entry[0];
      const noteTitles = (l.grammarNotes || []).map(([t]) => t).join(" ");
      const score = (re.test(l.title || "") ? 3 : 0) +
        (re.test(noteTitles) ? 5 : 0) +
        (re.test(notes) ? 3 : 0) +
        (re.test(String(l.explain || "").slice(0, 220)) ? 2 : 0) +
        (re.test(l.explain || "") ? 1 : 0);
      return { entry, order, score };
    })
    .filter(x => x.score >= 2)
    .sort((a, b) => b.score - a.score || a.order - b.order)
    .slice(0, limit)
    .map(x => x.entry);
}
function nwGrammarDetailHtml(l) {
  // One simple psychology for every topic, village-child plain Bengali:
  // first the meaning, then why it matters, then the rule step by step,
  // a small table for the eye, spoken examples for the ear, and only
  // then the mistake to avoid. Show every grammar point the lesson
  // actually teaches (summary lessons carry several), not just the
  // first regex that happens to match.
  const hits = nwGrammarHits(l);
  const simpleSteps = `<div class="nw-simple-steps" aria-label="সহজ করে শেখার ধাপ">
    <span><b>১</b> আগে বাংলা মানে বুঝো</span><span><b>২</b> টেবিলটা চোখে দেখো</span>
    <span><b>৩</b> উদাহরণ শুনে মুখে বলো</span><span><b>৪</b> নিজের কথা বসিয়ে বলো</span></div>`;
  if (!hits.length) return simpleSteps;
  return simpleSteps + hits.map(([, name, what, why, how, advance, mistake]) => {
    const table = NW_GRAMMAR_TABLES[name];
    const examples = NW_GRAMMAR_EXAMPLES[name] || [];
    const tableHtml = table ? `<p><strong>➤ টেবিলটা দেখো — চোখে দেখলে মনে থাকে:</strong></p>
      <div class="nw-table-wrap nw-grammar-table-wrap"><table class="nw-table nw-grammar-table">
      <thead><tr>${table[0].map(c => `<th>${esc(c)}</th>`).join("")}</tr></thead>
      <tbody>${table.slice(1).map(row => `<tr>${row.map((c, ci) =>
        ci === 0 ? `<th scope="row">${esc(c)}</th>` : `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody>
      </table></div>` : "";
    const examplesHtml = examples.length ? `<p><strong>➤ উদাহরণ শুনে বুঝো — তারপর নিজে বলো:</strong></p>
      <div class="nw-grammar-examples">${examples.map(([de, b]) =>
        `<div class="nw-grammar-example"><p><strong>${esc(de)}</strong> ${speakBtn(de)}</p><small>${esc(b)}</small></div>`).join("")}</div>` : "";
    return `<div class="nw-grammar-detail"><h6>🟠 ${esc(name)} — একদম সহজ করে</h6>
    <p><strong>➤ এটা আসলে কী?</strong> ${esc(what)}</p>
    <p><strong>➤ কেন লাগবে?</strong> ${esc(why)}</p>
    <p><strong>➤ ধাপে ধাপে নিয়ম:</strong></p>
    <ul>${how.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
    ${tableHtml}${examplesHtml}
    <p><strong>➤ এই chapter-এ এতটুকুই — বেশি চাপ নিও না:</strong> ${esc(advance)}</p>
    <p class="nw-grammar-mistake"><strong>⚠️ এই ভুলটা কোরো না:</strong> ${esc(mistake)}</p></div>`;
  }).join("");
}
// "Gut zu wissen" (জেনে রাখো) orange contrast callout: the one thing
// to carry away from the lesson, with orange arrow focus markers.
function nwGutZuWissenHtml(l) {
  const points = [];
  if ((l.canDo || []).length) points.push(l.canDo[0]);
  const w = (l.words || []).slice(0, 3).map(([de, b]) => `${de} = ${b}`).join(" · ");
  if (w) points.push("মুখস্থ রাখো: " + w);
  if ((l.examples || []).length) points.push("নিজের বাক্যে বলো: " + l.examples[0][0]);
  if (!points.length) return "";
  return `<aside class="nw-gut-zu-wissen"><h6>💡 Gut zu wissen <span>(জেনে রাখো)</span></h6>
    <ul>${points.map(x => `<li>${esc(x)}</li>`).join("")}</ul></aside>`;
}
// Grammar side box (book-style "G" box at the side, Alamin 2026-12-27):
// sticky quick-reference next to the explanation on desktop, stacked
// on mobile. Own wording/tables only.
function nwGrammarSideHtml(l) {
  const hit = nwGrammarHits(l)[0];
  if (!hit) {
    const words = (l.words || []).slice(0, 5);
    if (!words.length) return "";
    return `<aside class="nw-grammar-side"><span class="nw-g-badge" aria-hidden="true">G</span>
      <h6>মনে রাখো</h6><ul>${words.map(([de, b]) =>
        `<li><strong>${nwArtHtml(de)}</strong> <small>${esc(b)}</small></li>`).join("")}</ul></aside>`;
  }
  const [, name, what] = hit;
  const table = NW_GRAMMAR_TABLES[name];
  const mini = table ? `<div class="nw-table-wrap"><table class="nw-table nw-grammar-table">
    <thead><tr>${table[0].map(c => `<th>${esc(c)}</th>`).join("")}</tr></thead>
    <tbody>${table.slice(1, 6).map(row => `<tr>${row.map((c, ci) =>
      ci === 0 ? `<th scope="row">${esc(c)}</th>` : `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody>
    </table></div>` : "";
  return `<aside class="nw-grammar-side"><span class="nw-g-badge" aria-hidden="true">G</span>
    <h6>${esc(name)}</h6><p>${esc(what)}</p>${mini}
    <p class="nw-grammar-side-note">➤ বাঁয়ের detail পড়ে এই box-টা চোখে রাখো — পরীক্ষার আগে শুধু এটাই দেখলেই হবে।</p></aside>`;
}
// Arrow annotations (book-style red arrows, own sentences): each part
// of the sentence carries a label above it with a ↓ arrow; tapping a
// part highlights it and explains it below. Canonical own sentences
// per grammar topic so the labels are never wrong.
const NW_ANNOTATED = [
  [/W-Fragen|W-Frage/i, "W-Frage ⇄ Aussagesatz", [
    [["Wo", "W-Frage — কোথায়?"], ["wohnst", "Verb — ২ নম্বরে"], ["du", "Subjekt — তুমি"], ["?", "প্রশ্ন"]],
    [["Ich", "Subjekt — আমি"], ["wohne", "Verb — ২ নম্বরে"], ["in Dhaka", "জায়গা"], [".", ""]]]],
  [/Imperativ/i, "Imperativ — Verb সবার আগে", [
    [["Komm", "Verb সবার আগে, ending নেই"], ["bitte", "bitte = নরম করে"], ["her!", "separable অংশ শেষে"]],
    [["Hören", "infinitive"], ["Sie", "Sie = আপনি"], ["bitte zu!", "zu শেষে"]]]],
  [/Perfekt/i, "Perfekt — Partizip II শেষে", [
    [["Ich", "Subjekt"], ["habe", "haben — ২ নম্বরে"], ["gestern", "সময়"], ["gelernt.", "Partizip II সবার শেষে"]],
    [["Wir", "Subjekt"], ["sind", "sein — যাওয়া/আসায়"], ["nach Berlin", "জায়গা"], ["gefahren.", "Partizip II শেষে"]]]],
  [/Nebensatz/i, "Nebensatz — Verb শেষে", [
    [["Ich lerne Deutsch,", "আগের বাক্য"], ["weil", "weil = কারণ"], ["ich", "Subjekt"], ["in Deutschland", "জায়গা"], ["arbeiten will.", "Verb সবার শেষে"]]]],
  [/Modalverben/i, "Modalverb — infinitive শেষে", [
    [["Ich", "Subjekt"], ["kann", "Modalverb — ২ নম্বরে"], ["gut", "কেমন"], ["Deutsch sprechen.", "infinitive শেষে"]]]],
  [/trennbare/i, "Trennbares Verb — prefix শেষে", [
    [["Ich", "Subjekt"], ["stehe", "verb-এর মূল অংশ — ২ নম্বরে"], ["um sechs Uhr", "সময়"], ["auf.", "prefix সবার শেষে"]]]],
  [/Komparativ|Superlativ/i, "Komparativ — als দিয়ে তুলনা", [
    [["Dhaka ist", "Subjekt + verb"], ["größer", "Komparativ — বেশি বড়"], ["als", "als = চেয়ে"], ["Khulna.", "কার সঙ্গে তুলনা"]]]],
  [/reflexive/i, "Reflexiv — sich ফিরে আসে", [
    [["Ich", "Subjekt"], ["freue", "Verb — ২ নম্বরে"], ["mich", "mich = নিজেকে"], ["auf den Urlaub.", "কীসের অপেক্ষা"]]]],
  [/Wechselpräpositionen/i, "Wechselpräposition — কোথায়? / কোথায় যাচ্ছো?", [
    [["Das Buch liegt", "কোথায় আছে"], ["auf dem Tisch.", "Dativ — জায়গায় স্থির"]],
    [["Ich lege das Buch", "কোথায় রাখছো"], ["auf den Tisch.", "Akkusativ — নড়াচড়া"]]]],
  [/Konjunktiv/i, "Konjunktiv II — ভদ্র করে বলা", [
    [["Könnten", "könnten = পারবেন কি"], ["Sie", "Sie = আপনি"], ["mir", "mir = আমাকে (Dativ)"], ["helfen?", "infinitive শেষে"]]]],
  [/Relativsätze/i, "Relativsatz — Verb শেষে", [
    [["Das ist der Mann,", "আগের বাক্য"], ["der", "der = যিনি"], ["in Berlin", "জায়গা"], ["wohnt.", "Verb শেষে"]]]],
  [/Präteritum/i, "Präteritum — war / hatte", [
    [["Gestern", "সময় আগে"], ["war", "war = ছিল — verb ২ নম্বরে"], ["ich", "Subjekt"], ["krank.", "কেমন ছিলাম"]]]],
  [/Dativ/i, "Dativ — কাকে?", [
    [["Ich", "Subjekt"], ["helfe", "helfen + Dativ"], ["dir.", "dir = তোমাকে"]]]],
  [/Akkusativ/i, "Akkusativ — কী / কাকে (object)", [
    [["Ich", "Subjekt"], ["kaufe", "Verb — ২ নম্বরে"], ["einen Apfel.", "object — Akkusativ"]]]],
];
function nwAnnotateHtml(l, i) {
  const name = (nwGrammarHits(l)[0] || [])[1] || "";
  const found = NW_ANNOTATED.find(([re]) => re.test(name)) ||
    [null, "Aussagesatz — Verb ২ নম্বরে", [
      [["Ich", "Subjekt — আমি"], ["lerne", "Verb — ২ নম্বরে"], ["heute", "সময়"], ["Deutsch.", "কী শিখছি"]]]];
  const [, title, lines] = found;
  return `<div class="nw-annotate"><h6>↘ Arrow দেখে বুঝো — ${esc(title)}</h6>
    <p class="nw-annotate-hint">প্রতিটা অংশে tap করো — নিচে বুঝিয়ে দেবে কোনটা কী।</p>
    ${lines.map((tokens, li) => `<div class="nw-anno-line">${tokens.map(([tok, label], ti) =>
      `<button type="button" class="nw-anno-token" data-nw-anno="${i}-${li}-${ti}" data-nw-anno-label="${esc(label || tok)}">
        <span class="nw-anno-label">${label ? esc(label) : "&nbsp;"}</span>
        <span class="nw-anno-arrow" aria-hidden="true">${label ? "↓" : ""}</span>
        <span class="nw-anno-word">${esc(tok)}</span></button>`).join("")}
      ${speakBtn(tokens.map(([t]) => t).join(" "))}</div>`).join("")}
    <p class="nw-anno-explain" data-nw-anno-explain="${i}" aria-live="polite">👆 একটা অংশে tap করো।</p></div>`;
}
// Interactive fill-blanks from the lesson's own examples: one key word
// hidden, red arrow pointing at the blank, Bengali meaning as hint.
// Only words with one right answer in context (article / verb form);
// prepositions and connectors can often be swapped, so never blank those.
const NW_BLANK_TARGETS = /^(der|die|das|den|dem|ein|eine|einen|einem|ist|sind|bin|bist|habe|hast|hat|haben|kann|kannst|muss|will|möchte|kein|keine)$/i;
function nwBlankHtml(l, i) {
  const rows = [];
  for (const [de, b] of (l.examples || [])) {
    if (rows.length >= 3) break;
    const words = String(de).split(/\s+/);
    if (words.length < 3) continue;
    let ti = words.findIndex((w, wi) => wi > 0 && NW_BLANK_TARGETS.test(w.replace(/[.,!?]/g, "")));
    if (ti < 0) {
      let best = -1;
      words.forEach((w, wi) => { if (wi > 0 && w.replace(/[.,!?]/g, "").length >= 5 &&
        (best < 0 || w.length > words[best].length)) best = wi; });
      ti = best;
    }
    if (ti < 0) continue;
    const answer = words[ti].replace(/[.,!?]/g, "");
    const punct = (words[ti].match(/[.,!?]$/) || [""])[0];
    const before = words.slice(0, ti).join(" ");
    const after = words.slice(ti + 1).join(" ");
    rows.push({ before, after, answer, punct, b });
  }
  if (!rows.length) return "";
  return `<div class="nw-blanks"><h6>✏️ ফাঁকা জায়গা পূরণ করো</h6>
    <p class="nw-instruction">Ergänzen Sie. <span>(লাল arrow যেখানে, সেখানে ঠিক শব্দটা বসাও। বাংলা অর্থ hint হিসেবে আছে।)</span></p>
    ${rows.map((r, ri) => `<p class="nw-blank-row">${esc(r.before)}
      <span class="nw-blank-wrap"><span class="nw-blank-arrow" aria-hidden="true">↘ এখানে বসাও</span>
      <input data-nw-blank="${i}-${ri}" data-nw-blank-answer="${esc(r.answer)}" autocomplete="off"
        placeholder="___" aria-label="ফাঁকা জায়গা ${ri + 1}"></span>${r.punct}
      ${r.after ? " " + esc(r.after) : ""}
      <span class="nw-fb" data-nw-blank-fb="${i}-${ri}"></span>
      <small class="nw-blank-hint">${esc(r.b)}</small></p>`).join("")}
    <div class="nw-check-bar"><button class="btn btn-small" type="button" data-nw-blank-check="${i}">✓ Check করো</button>
    <strong class="nw-score" data-nw-blank-score="${i}" aria-live="polite"></strong></div></div>`;
}
// Profile card (own fictional person) + build-your-own Steckbrief with
// live sentence preview. Shown in introduction/profile lessons.
function nwProfileHtml(l, i, k) {
  const hay = `${l.title || ""} ${l.goal || ""} ${l.explain || ""}`;
  const relevant = (k && k.level === "A1" && k.kapitel === 1) ||
    /vorstell|Profil|Steckbrief|interview|Beruf|Name|Stadt|Sprache/i.test(hay);
  if (!relevant) return "";
  return `<div class="nw-profile"><h6>🪪 Profilkarte — কার্ড পড়ে বুঝো</h6>
    <div class="nw-profile-card">
      <p class="nw-profile-role">Deutschlehrerin · Stadtführerin</p>
      <p class="nw-profile-name">RUMA CHOWDHURY</p>
      <p>Deutsch · Bangla · Englisch</p>
      <p>Dhanmondi, Dhaka</p>
      <p>Telefon: +880 1XXX-XXXXXX</p>
      <p>ruma@example.com</p>
    </div>
    <p class="nw-instruction">Lesen Sie die Karte. <span>(কার্ডটা পড়ো: নাম কী? পেশা কী? কোন কোন ভাষা পারে? কোথায় থাকে?)</span></p>
    <h6>✏️ এবার তোমার নিজের card বানাও</h6>
    <div class="nw-profile-form">
      <label>Name <input data-nw-profile="${i}-name" autocomplete="off" placeholder="তোমার নাম"></label>
      <label>Beruf <input data-nw-profile="${i}-beruf" autocomplete="off" placeholder="Student / Lehrerin …"></label>
      <label>Stadt <input data-nw-profile="${i}-stadt" autocomplete="off" placeholder="Dhaka"></label>
      <label>Sprachen <input data-nw-profile="${i}-sprachen" autocomplete="off" placeholder="Bangla und Deutsch"></label>
    </div>
    <p class="nw-profile-preview" data-nw-profile-preview="${i}">Ich heiße … . Ich bin … . Ich wohne in … . Ich spreche … .</p></div>`;
}
function nwInteractiveHtml(l, i, k) {
  return nwAnnotateHtml(l, i) + nwBlankHtml(l, i) + nwProfileHtml(l, i, k);
}
// Task done-ticks (Alamin 2026-12-27): every audio/media/exercise in a
// chapter shows ○ until finished, then a green ✓ that persists in the
// user's own progress (nwTasksDone) across devices.
function nwTaskKey(l, kind, idx) { return `${l.id}|${kind}|${idx}`; }
function nwTaskDone(key) { return (progress.nwTasksDone || []).includes(key); }
function nwTickHtml(key) {
  const d = nwTaskDone(key);
  return `<span class="nw-tick${d ? " is-done" : ""}" data-nw-tick="${esc(key)}" role="img" aria-label="${d ? "কাজটা শেষ" : "কাজটা এখনো বাকি"}">${d ? "✓" : "○"}</span>`;
}
function nwMarkTaskDone(key) {
  if (!key || nwTaskDone(key)) return;
  progress.nwTasksDone = [...(progress.nwTasksDone || []), key];
  persist();
  document.querySelectorAll(`[data-nw-tick="${CSS.escape(key)}"]`).forEach(el => {
    el.textContent = "✓"; el.classList.add("is-done");
    el.setAttribute("aria-label", "কাজটা শেষ");
    el.closest(".nw-audio-row,.nw-media-btn,.nw-game")?.classList.add("is-task-done");
  });
}
function nwGameHtml(l, i) {
  return (l.games || []).map((g, gi) => [g, gi]).filter(([g]) => g.type !== "listen").map(([g, gi], shown) => {
    const isListen = g.type === "listen" && (g.items || []).length;
    const head = `<header class="nw-game-head"><span class="nw-game-badge">অনুশীলনী ${bn(shown + 1)}</span>${nwTickHtml(nwTaskKey(l, "game", gi))}
      <div class="nw-game-title-row"><h6>${esc(g.title)}</h6></div>
${g.instruction ? `<p>${esc(g.instruction)}</p>` : ""}</header>`;
    let body = "";
    if (g.type === "match") {
      body = `<div class="nw-match-list">${g.left.map((left, li) => `<div class="nw-match-row"><strong>${esc(left)}</strong><select data-nw-match="${i}-${gi}-${li}" aria-label="${esc(left)}"><option value="">— বাছো —</option>${nwShuffled(g.right).map(([r, ri]) => `<option value="${ri}">${esc(r)}</option>`).join("")}</select><span class="nw-fb" data-nw-match-fb="${i}-${gi}-${li}"></span></div>`).join("")}</div>`;
    } else if (g.type === "mark") {
      body = `<div class="nw-option-list">${nwShuffled(g.options).map(([o, oi]) => `<label class="nw-check-row"><input type="checkbox" data-nw-mark="${i}-${gi}-${oi}"><span>${esc(o)}</span><span class="nw-fb" data-nw-mark-fb="${i}-${gi}-${oi}"></span></label>`).join("")}</div>`;
    } else if (g.type === "fill") {
      body = `<div class="nw-fill-list">${g.items.map(([prompt], fi) => `<p class="nw-fill-row">${esc(prompt).replace("___", `<input data-nw-fill="${i}-${gi}-${fi}" autocomplete="off" placeholder="লেখো" aria-label="ফাঁকা জায়গা ${fi + 1}">`)} <span class="nw-fb" data-nw-fill-fb="${i}-${gi}-${fi}"></span></p>`).join("")}</div>`;
    } else if (g.type === "table") {
      body = `<div class="nw-table-wrap"><table class="nw-table nw-table--input">${g.columns ? `<thead><tr>${g.columns.map(c => `<th>${esc(c)}</th>`).join("")}</tr></thead>` : ""}<tbody>${g.rows.map((row, ri) => `<tr><th scope="row">${esc(row.label)}</th>${row.cells.map((cell, ci) => `<td><input data-nw-table="${i}-${gi}-${ri}-${ci}" autocomplete="off" placeholder="…" aria-label="${esc(row.label)} ${ci + 1}"><span class="nw-fb" data-nw-table-fb="${i}-${gi}-${ri}-${ci}"></span></td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    } else if (g.type === "listen") {
      // Listening button is hand-built, not speakBtn(): speakBtn puts the
      // spoken text in aria-label, which would read the answer aloud to
      // screen-reader users before they listen. Here aria-label/title
      // say only "শোনো"; the text lives in data-speak-text for playback.
      body = `<div class="nw-listen-list">${g.items.map((it, li2) => `<div class="nw-listen-card">
        <p class="nw-listen-q"><button class="nw-listen-play" data-speak-text="${esc(it.say)}" data-nw-listen-play="${i}-${gi}-${li2}" type="button" title="Audio শোনো" aria-label="Audio শোনো"><span aria-hidden="true">🎧</span> Audio শোনো</button> <strong>${esc(it.q)}</strong></p>
        <small class="nw-listen-hint">আগে audio শোনো, তারপর option guess করো। দরকার হলে আবার শোনো।</small>
        <div class="nw-choice-row">${nwShuffled(it.options).map(([o, oi]) => `<button class="nw-choice" type="button" disabled data-nw-listen="${i}-${gi}-${li2}-${oi}">${esc(o)}</button>`).join("")}</div>
        <span class="nw-fb" data-nw-listen-fb="${i}-${gi}-${li2}"></span></div>`).join("")}</div>`;
    } else if (g.type === "speak") {
      body = `<ol class="nw-speak-list">${(g.items || []).map(x => `<li>${esc(x)}</li>`).join("")}</ol>`;
    } else {
      body = `<textarea class="nw-textarea" data-nw-write="${i}-${gi}" rows="6" placeholder="${esc(g.placeholder || "এখানে লেখো…")}"></textarea>`;
    }
    const checks = (g.checklist || []).length ? `<div class="nw-selfcheck">${g.checklist.map((c, ci) => `<label><input type="checkbox" data-nw-self="${i}-${gi}-${ci}"> <span>${esc(c)}</span></label>`).join("")}</div>` : "";
    const sample = g.sample ? `<details class="nw-sample"><summary>Sample দেখে নিজে মিলিয়ে নাও</summary><p>${esc(g.sample)}</p></details>` : "";
    const checkBtn = ["match","mark","fill","table"].includes(g.type)
      ? `<div class="nw-check-bar"><button class="btn btn-small" type="button" data-nw-check="${i}-${gi}">✓ Check করো</button> <strong class="nw-score" data-nw-score="${i}-${gi}" aria-live="polite"></strong></div>` : "";
    return `<section class="nw-game${nwTaskDone(nwTaskKey(l,"game",gi)) ? " is-task-done" : ""}">${head}${body}${checks}${checkBtn}${sample}</section>`;
  }).join("");
}
function nwSpeedHtml(){const cur=Number(localStorage.getItem("dw-nw-speed")||1);return `<div class="nw-speed" role="group" aria-label="Playback speed"><span>Speed</span>${[0.5,0.75,1,1.25,1.5].map(r=>`<button type="button" data-nw-speed="${r}" class="${r===cur?"is-on":""}">${r}×</button>`).join("")}</div>`;}
function nwWireSpeed(box){const el=box.querySelector("audio,video");if(!el)return;el.playbackRate=Number(localStorage.getItem("dw-nw-speed")||1);box.querySelectorAll("[data-nw-speed]").forEach(b=>b.addEventListener("click",()=>{el.playbackRate=Number(b.dataset.nwSpeed);localStorage.setItem("dw-nw-speed",b.dataset.nwSpeed);box.querySelectorAll("[data-nw-speed]").forEach(x=>x.classList.toggle("is-on",x===b));}));}
function nwMediaHtml(l, i) {
  const media = l.media || (l.audio ? [l.audio] : []);
  if (!media.length) return "";
  const icon = { audio: "🎧", video: "🎬", html: "✏️", link: "🌐" };
  const label = { audio: "Audio", video: "Video", html: "Exercise", link: "Exercise" };
  const instruction = {
    video: "Sehen Sie das Video und markieren Sie. (Video দেখে mark করো।)",
    html: "Üben Sie online. (Online অনুশীলন করো।)",
    link: "Üben Sie online. (Online অনুশীলন করো।)",
  };
  // Publisher audio = the book's original voice, streamed in-site from
  // Allango (never our TTS, never rehosted). Each audio sits in its own
  // task card: 🎧 sign left of the title plays it, instruction in German
  // + (Bengali), then the listening task itself in the same card --
  // first listen only, second listen mark the words you recognised,
  // then do the exercises right below (Alamin, 2026-12-27).
  const audioCards = media.map((m, mi) => m.type !== "audio" ? "" : `
    <section class="nw-audio-task">
      <button class="nw-audio-row${nwTaskDone(nwTaskKey(l,"media",mi)) ? " is-task-done" : ""}" type="button" data-nw-media="${i}-${mi}"
        aria-label="Original audio চালাও: ${esc(m.title)}">
        <span class="nw-audio-play" aria-hidden="true">▶</span>
        <span class="nw-audio-meta">
          <strong>${esc(m.title)} <span class="nw-audio-original">★ Original voice</span></strong>
          <small class="nw-instruction">Hören Sie und markieren Sie. <span>(শুনে mark করো)</span></small>
        </span>
        ${nwTickHtml(nwTaskKey(l, "media", mi))}
      </button>
    </section>`).join("");
  const other = media.map((m, mi) => m.type === "audio" ? "" : `<button class="nw-media-btn${nwTaskDone(nwTaskKey(l,"media",mi)) ? " is-task-done" : ""}" type="button" data-nw-media="${i}-${mi}">
      <span class="nw-media-icon" aria-hidden="true">${icon[m.type] || "▶️"}</span>
      <span class="nw-media-text"><strong>${esc(m.title)}</strong><small>${esc(m.desc || "")}</small><small class="nw-instruction">${esc(instruction[m.type] || "")}</small></span>
      <span class="nw-media-kind">${label[m.type] || "Media"}</span>${nwTickHtml(nwTaskKey(l, "media", mi))}</button>`).join("");
  return `<div class="nw-media">
    ${audioCards}
    ${other ? `<div class="nw-media-list">${other}</div>` : ""}
    <div class="nw-media-player" data-nw-media-player="${i}"></div></div>`;
}

// Publisher exercises open in a popup window (like the book reader),
// not inline in the lesson card (Alamin, 2026-12-27).
// Self-audit 2026-12-27 (390px screenshot + metrics): the old fixed
// 560px iframe made the popup card's min-content 597px, so the card
// ran off the right edge of the phone and the exercise sat in the
// left part with blank right/bottom. Measured on the publisher page
// itself (Wortschatz üben, Bootstrap flip-card): below the 576px
// breakpoint its column is full width; content height is 440px when
// the orange headline wraps (<430px wide) and 413px above that.
// So render html exercises at the popup's own width (capped 560px,
// centred on desktop) with that exact height -- no scaling, no blank.
// Link exercises (Onlineübung) are desktop pages: 860 wide, scaled.
function nwFitFrame(box, m) {
  const wrap = box.querySelector(".nw-frame-wrap");
  const frame = box.querySelector(".nw-frame");
  if (!wrap || !frame) return;
  const isCard = !m || m.type === "html";
  let lastKey = "";
  const apply = () => {
    const w = wrap.clientWidth;
    if (!w) return;
    const zoom = Number(wrap.dataset.zoom || 0);
    const key = [w, zoom, isCard, window.innerHeight].join("|");
    if (key === lastKey) return;
    lastKey = key;
    if (isCard) {
      const frameW = Math.min(w, 560);
      const contentH = frameW < 430 ? 440 : 413;
      const scale = zoom || 1;
      frame.style.width = frameW + "px";
      frame.style.height = contentH + "px";
      frame.style.transform = scale === 1 ? "none" : `scale(${scale})`;
      // Wrap exactly as tall as the exercise (capped when zoomed,
      // then it pans): no blank bottom.
      wrap.style.height =
        Math.round(Math.min(contentH * scale, window.innerHeight * 0.68)) + "px";
    } else {
      wrap.style.height = "";
      const h = wrap.clientHeight;
      if (!h) { lastKey = ""; return; }
      const scale = (w / 860) * (zoom || 1);
      frame.style.width = "860px";
      frame.style.height = Math.round(h / scale) + "px";
      frame.style.transform = `scale(${scale})`;
    }
    wrap.classList.toggle("is-zoomed", !!zoom);
  };
  apply();
  requestAnimationFrame(apply);
  if (window.ResizeObserver) {
    const ro = new ResizeObserver(apply);
    ro.observe(wrap);
    const mo = new MutationObserver(() => {
      if (!document.contains(wrap)) { ro.disconnect(); mo.disconnect(); }
    });
    mo.observe(document.body, { childList: true });
  }
  const zb = box.querySelector(".nw-frame-zoom");
  if (zb) zb.addEventListener("click", () => {
    const steps = [0, 1.6, 2.4];
    const cur = steps.indexOf(Number(wrap.dataset.zoom || 0));
    const next = steps[(cur + 1) % steps.length];
    wrap.dataset.zoom = next || "";
    zb.textContent = next === 2.4 ? "🔍 পুরোটা দেখো"
      : next ? "🔍 আরও বড় করে দেখো" : "🔍 বড় করে দেখো";
    apply();
  });
  const fs = box.querySelector(".nw-frame-fs");
  if (fs) fs.addEventListener("click", () => {
    const card = box.querySelector(".nw-exercise-popup-card") || box;
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else if (card.requestFullscreen) card.requestFullscreen().catch(() => {});
    setTimeout(apply, 350);
  });
}

// Original-audio bottom-sheet player (like the book reader popup):
// tap the audio row -> sheet rises from the bottom with the player,
// speed controls and the check/mark options inside, so the student
// listens and answers in one place (Alamin, 2026-12-27).
function nwAudioTaskHtml(l, m, li, mi) {
  const words = (l.words || []).slice(0, 6);
  if (m.task) return `<div class="nw-audio-exact"><p><strong>${esc(m.task.q)}</strong></p>
    <div class="nw-audio-mark">${m.task.options.map((o,oi)=>`<label class="nw-audio-mark-chip"><input type="checkbox" data-nw-audio-opt="${li}-${mi}-${oi}"> <span>${esc(o)}</span> <span data-nw-audio-fb="${li}-${mi}-${oi}"></span></label>`).join("")}</div>
    <button class="btn btn-small" type="button" data-nw-audio-check="${li}-${mi}">✓ Check করো</button>
    <strong data-nw-audio-score="${li}-${mi}" aria-live="polite"></strong></div>`;
  if (!words.length) return "";
  return `<p class="nw-audio-sheet-q"><strong>দ্বিতীয়বার শুনে যেগুলো শুনতে পেলে mark করো:</strong></p>
    <div class="nw-audio-mark" role="group" aria-label="শুনতে পাওয়া শব্দ mark করো">${words.map(([de, b], wi) =>
      `<label class="nw-audio-mark-chip"><input type="checkbox" data-nw-audio-mark="${li}-${mi}-${wi}"> <span>${esc(de)} <small>${esc(b)}</small></span></label>`).join("")}</div>
    <small class="nw-audio-mark-note">সব শব্দ audio-তে নাও থাকতে পারে — যেটা সত্যি শুনলে শুধু সেটাই mark করো।</small>`;
}
function openNwAudioSheet(l, m, li, mi, trigger) {
  document.querySelector(".nw-audio-sheet-wrap")?.remove();
  const overlay = document.createElement("div");
  overlay.className = "nw-audio-sheet-wrap";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-label", m.title);
  overlay.innerHTML = `<div class="nw-audio-sheet">
    <div class="nw-audio-sheet-grab" aria-hidden="true"></div>
    <header class="nw-audio-sheet-head">
      <span class="nw-eq is-live" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
      <div><strong>${esc(m.title)} <span class="nw-audio-original">★ Original voice</span></strong>
      <small>বইয়ের আসল মানুষের voice — AI-generated না। আসল উচ্চারণ শুনেই শেখো।</small></div>
      <button type="button" class="nw-audio-sheet-close" aria-label="Player বন্ধ করো">✕</button>
    </header>
    <p class="nw-instruction">Hören Sie genau zu und markieren Sie. <span>(মন দিয়ে শোনো, তারপর mark/guess করো।)</span></p>
    <ol class="nw-audio-steps">
      <li><strong>প্রথমবার:</strong> শুধু শোনো — কে বলছে, কোথায়, কী নিয়ে বোঝো।</li>
      <li><strong>দ্বিতীয়বার:</strong> শুনে নিচে mark/guess করো, তারপর Check।</li>
    </ol>
    <div class="nw-audio-sheet-player"><p class="nw-audio-loading">⏳ Audio load হচ্ছে…</p></div>
    ${nwAudioTaskHtml(l, m, li, mi)}
    <button type="button" class="nw-audio-sheet-done">✅ শেষ — lesson-এ ফিরো</button>
  </div>`;
  document.body.appendChild(overlay);
  const prevOverflow = document.body.style.overflow;
  document.body.style.overflow = "hidden";
  const close = () => {
    overlay.querySelector("audio")?.pause();
    overlay.remove();
    document.body.style.overflow = prevOverflow;
    document.removeEventListener("keydown", onKey);
    if (trigger) trigger.focus({ preventScroll: true });
  };
  const onKey = (e) => { if (e.key === "Escape") close(); };
  document.addEventListener("keydown", onKey);
  overlay.querySelector(".nw-audio-sheet-close").addEventListener("click", close);
  overlay.querySelector(".nw-audio-sheet-done").addEventListener("click", () => { nwMarkTaskDone(nwTaskKey(l, "media", mi)); close(); });
  overlay.addEventListener("click", (e) => { if (e.target === overlay) close(); });
  // Exact-task check inside the sheet.
  overlay.querySelector("[data-nw-audio-check]")?.addEventListener("click", () => {
    const t = m.task; let right = 0;
    t.options.forEach((_, oi) => {
      const input = overlay.querySelector(`[data-nw-audio-opt="${li}-${mi}-${oi}"]`);
      const ok = input.checked === t.answers.includes(oi); if (ok) right++;
      nwFbMark(overlay.querySelector(`[data-nw-audio-fb="${li}-${mi}-${oi}"]`), ok, ok ? "✅" : "❌");
    });
    const sc = overlay.querySelector(`[data-nw-audio-score="${li}-${mi}"]`);
    if (sc) sc.textContent = ` ${bn(right)}/${bn(t.options.length)} ঠিক${right === t.options.length ? " 🎉" : " — আবার শুনে দেখো"}`;
    if (right === t.options.length) { sfx.correct(); nwMarkTaskDone(nwTaskKey(l, "media", mi)); } else sfx.wrong();
  });
  return overlay;
}
// Popup exercise window: header with close, exercise filling the
// window, footer with zoom/fullscreen and a continue button that
// closes the popup and returns to the lesson where the student was.
function openNwExercisePopup(m, url, trigger, playerBox, taskKey) {
  document.querySelector(".nw-exercise-popup")?.remove();
  const overlay = document.createElement("div");
  overlay.className = "nw-exercise-popup";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-label", m.title);
  overlay.innerHTML = `<div class="nw-exercise-popup-card">
    <header class="nw-exercise-popup-head">
      <strong>✏️ ${esc(m.title)}<small>${esc(m.desc || "")}</small></strong>
      <button type="button" class="nw-exercise-close" aria-label="Exercise বন্ধ করো">✕</button>
    </header>
    <div class="nw-frame-wrap"><iframe class="nw-frame" src="${esc(url)}"
      title="${esc(m.title)}" allowfullscreen
      allow="autoplay; fullscreen; encrypted-media"></iframe></div>
    <footer class="nw-frame-bar">
      <button type="button" class="nw-frame-zoom">🔍 বড় করে দেখো</button>
      <button type="button" class="nw-frame-fs">⛶ পুরো screen</button>
      <button type="button" class="nw-exercise-continue">✅ শেষ — lesson-এ ফিরো</button>
    </footer></div>`;
  document.body.appendChild(overlay);
  const prevOverflow = document.body.style.overflow;
  document.body.style.overflow = "hidden";
  if (playerBox) playerBox.innerHTML =
    `<p class="nw-exercise-note">Exercise popup window-এ খুলেছে। শেষ করে ✕ বা “lesson-এ ফিরো” চাপলেই এখানে ফিরবে। আবার খুলতে উপরের button চাপো।</p>`;
  const close = () => {
    overlay.remove();
    document.body.style.overflow = prevOverflow;
    document.removeEventListener("keydown", onKey);
    if (trigger) { trigger.scrollIntoView({ block: "center" }); trigger.focus({ preventScroll: true }); }
  };
  const onKey = (e) => { if (e.key === "Escape") close(); };
  document.addEventListener("keydown", onKey);
  overlay.querySelector(".nw-exercise-close").addEventListener("click", close);
  overlay.querySelector(".nw-exercise-continue").addEventListener("click", () => { nwMarkTaskDone(taskKey); close(); });
  overlay.addEventListener("click", (e) => { if (e.target === overlay) close(); });
  nwFitFrame(overlay, m);
  overlay.querySelector(".nw-exercise-close").focus();
}
// Quiz feedback: tick/cross on the chosen button + right/wrong sound
// (same sfx as the rest of the app, respects the sound toggle).
function nwChoiceFeedback(btn, ok, fbEl, okText, badText) {
  const row = btn.closest(".nw-choice-row");
  if (row) row.querySelectorAll(".nw-choice").forEach((c) =>
    c.classList.remove("is-right", "is-wrong", "nw-shake"));
  btn.classList.add(ok ? "is-right" : "is-wrong");
  if (!ok) { void btn.offsetWidth; btn.classList.add("nw-shake"); }
  btn.setAttribute("aria-pressed", "true");
  if (fbEl) {
    fbEl.textContent = ok ? okText : badText;
    fbEl.classList.toggle("is-right", ok);
    fbEl.classList.toggle("is-wrong", !ok);
  }
  if (ok) sfx.correct(); else sfx.wrong();
}
function nwFbMark(el, ok, text) {
  if (!el) return;
  el.textContent = text;
  el.classList.toggle("is-right", ok);
  el.classList.toggle("is-wrong", !ok);
  const row = el.closest(".nw-match-row, .nw-check-row, .nw-fill-row, td");
  if (row) { row.classList.toggle("is-right", ok); row.classList.toggle("is-wrong", !ok); }
}
// Kapitel selector slider bar: drag the bar (or drag the row itself
// with mouse/pen, swipe on touch, wheel on desktop) to scroll the
// 12 Kapitel buttons. Click after a real drag is suppressed so a
// scroll never accidentally opens a Kapitel.
function nwWireKapitelSlider(box) {
  const row = box.querySelector(".nw-kapitel-row");
  const bar = box.querySelector(".nw-kapitel-slider");
  if (!row || !bar) return;
  const max = () => Math.max(0, row.scrollWidth - row.clientWidth);
  const syncBar = () => {
    const m = max();
    bar.disabled = m <= 0;
    bar.value = m ? String(Math.round(row.scrollLeft / m * 1000)) : "0";
    bar.style.setProperty("--nw-slider-fill", (m ? row.scrollLeft / m * 100 : 0) + "%");
  };
  row.addEventListener("scroll", syncBar, { passive: true });
  bar.addEventListener("input", () => { row.scrollLeft = Number(bar.value) / 1000 * max(); });
  let drag = null, dragged = false;
  row.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "touch" || e.button > 0) return;
    drag = { x: e.clientX, left: row.scrollLeft }; dragged = false;
    // Do NOT add .is-dragging yet: it sets pointer-events:none on the
    // Kapitel buttons, so a plain click would lose its target before
    // pointerup and never fire (Kapitel click broken, 2026-12-27).
    // The class goes on only once a real drag starts (below).
  });
  row.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (Math.abs(dx) > 6) { dragged = true; row.classList.add("is-dragging"); }
    if (dragged) row.scrollLeft = drag.left - dx;
  });
  const endDrag = () => {
    drag = null; row.classList.remove("is-dragging");
    // A drag released outside the row fires no click to consume the
    // suppression flag; clear it shortly so the next real click works.
    if (dragged) setTimeout(() => { dragged = false; }, 350);
  };
  row.addEventListener("pointerup", endDrag);
  row.addEventListener("pointercancel", endDrag);
  row.addEventListener("pointerleave", endDrag);
  row.addEventListener("click", (e) => {
    if (dragged) { e.preventDefault(); e.stopPropagation(); dragged = false; }
  }, true);
  row.addEventListener("wheel", (e) => {
    if (max() <= 0 || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
    e.preventDefault(); row.scrollLeft += e.deltaY;
  }, { passive: false });
  syncBar();
  requestAnimationFrame(syncBar);
}
// Instant translator: a small search button in the site top bar
// opens this bar; paste/type a word and the meaning opens in a
// popup over the current page -- the student never leaves the
// lesson. Local list first (German/Bengali/English/Banglish +
// conjugated forms via searchWords), AI dictionary as fallback.
let nwTranslatorQuery = "";
function closeHeaderTranslator() {
  const bar = $("translator-bar");
  const toggle = $("translator-toggle");
  if (!bar || bar.classList.contains("hidden")) return;
  bar.classList.add("hidden");
  toggle?.setAttribute("aria-expanded", "false");
  bar.querySelector(".nw-translator-suggest")?.setAttribute("hidden", "");
}
function wireHeaderTranslator() {
  const bar = $("translator-bar");
  const toggle = $("translator-toggle");
  if (!bar || !toggle) return;
  nwWireTranslator(bar);
  toggle.addEventListener("click", () => {
    const opening = bar.classList.contains("hidden");
    if (!opening) { closeHeaderTranslator(); return; }
    bar.classList.remove("hidden");
    toggle.setAttribute("aria-expanded", "true");
    const input = bar.querySelector(".nw-translator-input");
    input.value = nwTranslatorQuery;
    input.focus(); input.select();
  });
  bar.querySelector(".nw-translator-bar-close")?.addEventListener("click", () => {
    closeHeaderTranslator(); toggle.focus({ preventScroll: true });
  });
  bar.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeHeaderTranslator(); toggle.focus({ preventScroll: true }); }
  });
  document.addEventListener("click", (e) => {
    if (!bar.classList.contains("hidden") && !bar.contains(e.target) && !toggle.contains(e.target))
      closeHeaderTranslator();
  });
}
function nwTranslatorCardHtml(w) {
  return `<article class="nw-translator-card">
    <div class="nw-translator-word">${w.article ? `<span class="art ${esc(w.article)}">${esc(w.article)}</span> ` : ""}<strong>${esc(displayWord(w))}</strong>
      ${speakBtn(w.article ? `${w.article} ${w.word}` : w.word)}
      <span class="nw-translator-level">${esc(w.level || "")}</span></div>
    <p class="nw-translator-meaning">${esc(w.meaning || "")}</p>
    ${w.english ? `<p class="nw-translator-english">EN: ${esc(w.english)}</p>` : ""}
    ${w.plural && w.plural !== "—" ? `<p class="nw-translator-meta">Plural: ${esc(w.plural)}</p>` : ""}
    ${w.example ? `<p class="nw-translator-example">${esc(w.example)} ${speakBtn(w.example)}<br><small>${esc(w.exampleBn || "")}</small></p>` : ""}
  </article>`;
}
function openNwTranslatorPopup(html, trigger) {
  document.querySelector(".nw-translator-popup")?.remove();
  const overlay = document.createElement("div");
  overlay.className = "nw-translator-popup";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-label", "শব্দের অর্থ");
  overlay.innerHTML = `<div class="nw-translator-popup-card">
    <header><strong>📖 শব্দের অর্থ</strong>
      <button type="button" class="nw-translator-close" aria-label="বন্ধ করো">✕</button></header>
    <div class="nw-translator-popup-body">${html}</div>
    <button type="button" class="btn btn-primary nw-translator-continue">✅ Chapter-এ ফিরো</button>
  </div>`;
  document.body.appendChild(overlay);
  const prevOverflow = document.body.style.overflow;
  document.body.style.overflow = "hidden";
  const close = () => {
    overlay.remove(); document.body.style.overflow = prevOverflow;
    document.removeEventListener("keydown", onKey);
    trigger?.focus({ preventScroll: true });
  };
  const onKey = (e) => { if (e.key === "Escape") close(); };
  document.addEventListener("keydown", onKey);
  overlay.querySelector(".nw-translator-close").addEventListener("click", close);
  overlay.querySelector(".nw-translator-continue").addEventListener("click", close);
  overlay.addEventListener("click", (e) => { if (e.target === overlay) close(); });
  overlay.querySelector(".nw-translator-close").focus();
  return overlay;
}
async function nwTranslatorLookup(query, trigger) {
  const q = String(query || "").trim();
  if (!q) return;
  nwTranslatorQuery = q;
  const hits = searchWords(q).slice(0, 3);
  if (hits.length) {
    openNwTranslatorPopup(hits.map(nwTranslatorCardHtml).join(""), trigger);
    return;
  }
  const overlay = openNwTranslatorPopup(
    `<p class="muted">“${esc(q)}” আমাদের list-এ নেই — Tia AI dictionary-তে খুঁজছে…</p>`, trigger);
  const body = overlay.querySelector(".nw-translator-popup-body");
  try {
    const key = normalizeSearch(q);
    let result = aiDictCache()[key];
    if (!result) {
      if (aiCountToday() >= AI_DAILY_LIMIT) throw new Error("quota");
      const res = await fetch(window.dwApi ? window.dwApi("/api/ai") : "/api/ai", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "dictionary", message: q,
          context: { level: nwLevel === "B1" ? "A2" : nwLevel, source: "course-translator", answered: true } }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.dictionary) throw new Error(data.error || "fail");
      bumpAiCount(currentAskOwner());
      result = data.dictionary;
      if (result.found) {
        const all = aiDictCache(); all[key] = result;
        try { localStorage.setItem("dw-ai-dict-v3", JSON.stringify(all)); } catch {}
      }
    }
    if (!document.contains(overlay)) return;
    body.innerHTML = result.found
      ? nwTranslatorCardHtml({ ...result, level: result.level ? result.level + " (আনুমানিক)" : "AI" })
      : `<p class="muted">“${esc(q)}” খুঁজে পাওয়া গেল না। বানানটা দেখে আবার paste করো।</p>`;
  } catch {
    if (document.contains(overlay))
      body.innerHTML = `<p class="muted">এখন অর্থ আনা গেল না। একটু পরে আবার চেষ্টা করো।</p>`;
  }
}
function nwWireTranslator(box) {
  const input = box.querySelector(".nw-translator-input");
  const btn = box.querySelector(".nw-translator-btn");
  const suggest = box.querySelector(".nw-translator-suggest");
  if (!input || !btn) return;
  const go = () => { const q = input.value; closeHeaderTranslator(); nwTranslatorLookup(q, $("translator-toggle")); };
  btn.addEventListener("click", go);
  input.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); go(); } });
  input.addEventListener("paste", () => setTimeout(go, 30));
  input.addEventListener("input", () => {
    nwTranslatorQuery = input.value;
    const q = input.value.trim();
    if (q.length < 2 || !suggest) { if (suggest) suggest.hidden = true; return; }
    const hits = searchWords(q).slice(0, 5);
    if (!hits.length) { suggest.hidden = true; return; }
    suggest.innerHTML = hits.map((w, i) =>
      `<button type="button" class="nw-translator-suggest-item" data-nw-suggest="${i}">
        <strong>${w.article ? esc(w.article) + " " : ""}${esc(displayWord(w))}</strong>
        <span>${esc(w.meaning)}</span><small>${esc(w.level)}</small></button>`).join("");
    suggest.hidden = false;
    suggest.querySelectorAll("[data-nw-suggest]").forEach((b) =>
      b.addEventListener("click", () => {
        suggest.hidden = true;
        const card = nwTranslatorCardHtml(hits[Number(b.dataset.nwSuggest)]);
        closeHeaderTranslator();
        openNwTranslatorPopup(card, $("translator-toggle"));
      }));
  });
  input.addEventListener("blur", () => setTimeout(() => { if (suggest) suggest.hidden = true; }, 180));
}
async function renderNetzwerkPath(box, options = {}) {
  // Preserve the Kapitel row exactly where the student left it. The old
  // code restored scroll from the active button's page-level offsetLeft,
  // which is far larger than the row's own scroll range, so selecting
  // Kapitel 1 (or anything) slammed the slider to the far end.
  const previousRow = box.querySelector(".nw-kapitel-row");
  const preservedKapitelScroll = previousRow ? previousRow.scrollLeft : null;
  const needsLoad = nwLevel !== "B1" &&
    (!netzwerkVisuals || !nwChaptersByLevel[nwLevel]);
  // Only wipe the current Kapitel for a loading message on a genuine
  // first load. Cached Kapitel switches render in one step and animate
  // instead of flashing/shifting through a loading page.
  if (needsLoad) {
    box.innerHTML = seriesSelectorHtml() + nwLevelSelectorHtml() +
      `<p class="muted">${nwLevel} course load হচ্ছে…</p>`;
    wireSeriesSelector(box);
  }
  if (nwLevel === "B1") {
    box.innerHTML = seriesSelectorHtml() + nwLevelSelectorHtml() +
      `<section class="path-unit nw-course${options.animateCourse ? " nw-course-enter" : ""}"><div class="nw-coming-soon">
        <span class="nw-coming-badge">B1</span>
        <h3>Coming soon 🚧</h3>
        <p>B1 section এখনো বানানো হয়নি। A1 আর A2 শেষ করে আসো — B1 তৈরি হলে এখানেই Kapitel ধরে ধরে পাবে।</p>
        <button class="btn btn-primary" type="button" data-nw-level="A2">A2 থেকে শুরু করো</button>
      </div></section>`;
    wireSeriesSelector(box);
    return;
  }
  if (!netzwerkVisuals) { try { netzwerkVisuals = (await import("./netzwerk-visuals.js")).NETZWERK_VISUALS; } catch { netzwerkVisuals = {}; } }
  const chapters = await loadNwChapters(nwLevel);
  const k = chapters.find(c => c.kapitel === nwKapitel) || chapters[0];
  const summaryPage = Math.max(...k.lessons.map(l => l.page));
  const videoPage = summaryPage - 1;
  const chapterImg = netzwerkVisuals[(k.level === "A2" ? "a2k" : "k") + k.kapitel] || "";
  // Kapitel/level change: selectors stay perfectly still (no sideways
  // slide, no slider jump); only the course below gently fades in
  // while rising a little (Alamin, 2026-12-27).
  const animateCourse = !!options.animateCourse;
  const kapitelSelector = `<div class="nw-kapitel-wrap"><div class="nw-kapitel-row" role="tablist" aria-label="Kapitel বাছো">${chapters.map(c => {
    const cd = c.lessons.filter(l => (progress.netzwerkDone || []).includes(l.id)).length;
    return `<button class="nw-kapitel-btn${c.kapitel === k.kapitel ? " active" + (animateCourse ? " is-just-selected" : "") : ""}" type="button" role="tab" aria-selected="${c.kapitel === k.kapitel}" data-nw-kapitel="${c.kapitel}">Kapitel ${bn(c.kapitel)}<small>${bn(cd)}/${bn(c.lessons.length)}</small></button>`;
  }).join("")}</div>
  <input class="nw-kapitel-slider" type="range" min="0" max="1000" step="1" value="0"
    aria-label="Kapitel selector slider — drag করে scroll করো"></div>`;
  const rawDone = new Set(progress.netzwerkDone || []);
  const legacy = { "nw-a1-k1-l1": "nw-a1-k1-2a", "nw-a1-k1-l3": "nw-a1-k1-7a", "nw-a1-k1-l9": "nw-a1-k1-6a" };
  Object.entries(legacy).forEach(([oldId, newId]) => { if (rawDone.has(oldId)) rawDone.add(newId); });
  const done = new Set(k.lessons.filter(l => rawDone.has(l.id)).map(l => l.id));
  const openId = box.dataset.nwOpen || "";
  const nextIdx = k.lessons.findIndex(l => !done.has(l.id));
  const pct = Math.round(done.size / k.lessons.length * 100);
  box.innerHTML = seriesSelectorHtml() + nwLevelSelectorHtml() + kapitelSelector + `<section class="path-unit nw-course${animateCourse ? " nw-course-enter" : ""}"><div class="unit-banner nw-banner"><div class="nw-banner-main">
    <span class="unit-eyebrow">${k.level} · Kapitel ${bn(k.kapitel)} · সবার জন্য খোলা</span><h3>${esc(k.title)}</h3>${chapterImg ? `<figure class="nw-banner-img"><img src="${chapterImg}" alt="${esc(k.title)}" loading="lazy"></figure>` : ""}
    <small>${bn(done.size)}/${bn(k.lessons.length)} ধাপ শেষ — সব ধাপ খোলা আছে, serial ধরে আগাও, যেকোনোটা খুলতে পারো।</small>
    <div class="nw-progress" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="Kapitel progress"><span style="width:${pct}%"></span></div>
    <div class="nw-goal-chips">${(k.goals || []).map(g => `<span>${esc(g)}</span>`).join("")}</div></div>
    ${nextIdx >= 0 ? `<button class="btn nw-continue" type="button" data-nw-node="${nextIdx}">${done.size ? "▶ চালিয়ে যাও" : "▶ শুরু করো"} · ${esc(k.lessons[nextIdx].step)}</button>` : `<span class="nw-course-done">🏆 Kapitel শেষ!</span>`}
    </div>
    <div class="nw-legend" aria-label="ধাপের অবস্থা">
      <span><b class="nw-legend-sym is-done">✓</b> শেষ</span>
      <span><b class="nw-legend-sym is-current">▶</b> এখনকার ধাপ</span>
      <span><b class="nw-legend-sym is-todo">○</b> এখনো শুরু হয়নি</span>
      <span class="nw-legend-note">সব node খোলা 🔓</span>
    </div>
    <div class="nw-path">${k.lessons.map((l,i)=>{
      const isNext = i === nextIdx;
      const st = done.has(l.id) ? "done" : isNext ? "current" : "todo";
      const sym = st === "done" ? "✓" : st === "current" ? "▶" : "○";
      const stText = st === "done" ? "শেষ" : st === "current" ? "এখনকার ধাপ" : "এখনো শুরু হয়নি";
      const off = [0,44,74,44,0,-44,-74,-44][i%8];
      const img = ((i === 0 || l.step === "summary") && chapterImg) ? chapterImg : netzwerkVisuals[l.imageKey||l.id];
      let secNo = 0;
      const isVideoPage = l.page === videoPage && l.step !== "summary";
      const pageHead = (i === 0 || k.lessons[i-1].page !== l.page)
        ? `<div class="nw-page-head${l.page===videoPage?" is-video":""}"><span class="nw-page-no">পৃষ্ঠা ${bn(l.page)}</span><strong>${l.page===videoPage?"🎬 Video পৃষ্ঠা":l.page===summaryPage?"📋 Kurz und klar — সারাংশ পৃষ্ঠা":"বইয়ের এই পৃষ্ঠার কাজ"}</strong><small>${k.lessons.filter(x=>x.page===l.page).map(x=>esc(x.step)).join(" · ")}</small></div>` : "";
      const lessonBody = `
      ${nwSec(++secNo, "এই ধাপের goal", l.goal ? `<p class="nw-goal-text">${esc(l.goal)}</p>` : "")}
      ${isVideoPage ? nwSec(++secNo, "🎬 Video দেখো — তারপর mark করো", nwMediaHtml(l,i) + nwGameHtml(l,i)) : ""}
      ${nwSec(++secNo, "কীভাবে আগাবে", (l.flow||[]).length ? `<ol class="nw-flow">${l.flow.map(([t,x])=>`<li><strong>${esc(t)}</strong><span>${esc(x)}</span></li>`).join("")}</ol>` : "")}
      ${nwVectorHtml(l)}
      ${l.scene ? `<p class="nw-scene"><strong>দৃশ্য:</strong> ${esc(l.scene)}</p>` : ""}
      ${(l.register||[]).length ? `<div class="nw-register-grid">${l.register.map(([t,x])=>`<div class="nw-register-card"><strong>${esc(t)}</strong><p>${esc(x)}</p></div>`).join("")}</div>` : ""}
      ${l.visual ? `<div class="nw-visual-board"><strong>${esc(l.visual.title)}</strong><div>${l.visual.items.map(([de,b])=>`<span><strong>${esc(de)}</strong> <small>${esc(b)}</small></span>`).join("")}</div></div>` : ""}
      ${nwSec(++secNo, "🟠 Grammar — বুঝে নাও", `<div class="nw-grammar-layout"><div class="nw-grammar-main"><p class="nw-explain">${esc(l.explain)}</p>${nwGrammarDetailHtml(l)}${nwSummaryHtml(l)}</div>${nwGrammarSideHtml(l)}</div>`, "nw-sec--grammar")}
      ${nwSec(++secNo, "✏️ নিজে করে দেখো", nwInteractiveHtml(l, i, k))}
      ${nwSec(++secNo, "Dialogue — শুনে শুনে বলো", (l.dialogue||[]).length ? `<div class="nw-dialogue">${l.dialogue.map(([who,de,b])=>`<div class="nw-bubble-row${who==="B"?" is-right":""}"><div class="nw-bubble"><span class="nw-speaker">${esc(who)}</span><p>${esc(de)} ${speakBtn(de)}</p><small>${esc(b)}</small></div></div>`).join("")}</div>` : "")}
      ${nwSec(++secNo, "উদাহরণ", `<div class="nw-example-grid">${l.examples.map(([de,b])=>`<div class="nw-example"><p><strong>${nwArtHtml(de)}</strong> ${speakBtn(de)}</p><small>${esc(b)}</small></div>`).join("")}</div>`)}
      ${nwSec(++secNo, "নতুন শব্দ", (l.words||[]).length ? `<div class="nw-word-grid">${l.words.map(([de,b])=>`<div class="nw-word"><strong>${nwArtHtml(de)}</strong> ${speakBtn(de)}<small>${esc(b)}</small></div>`).join("")}</div>` : "")}
      ${nwGutZuWissenHtml(l)}
      ${isVideoPage ? "" : (l.media || []).some(m => m.type === "audio")
        ? nwSec(++secNo, "🎧 Audio শুনে কাজটা করো", nwMediaHtml(l,i) + nwGameHtml(l,i))
        : nwSec(++secNo, "শোনো ও দেখো", nwMediaHtml(l,i)) + nwSec(++secNo, "নিজে করো", nwGameHtml(l,i))}
      ${nwSec(++secNo, "ঝটপট check", `<div class="nw-practice-list">${l.practice.map((q,qi)=>`<div class="nw-practice"><p><strong>${esc(q.q)}</strong></p><div class="nw-choice-row">${nwShuffled(q.options).map(([o,oi])=>`<button class="nw-choice" type="button" data-nw-opt="${i}-${qi}-${oi}">${esc(o)}</button>`).join("")}</div><span class="nw-fb" data-nw-feedback="${i}-${qi}" aria-live="polite"></span></div>`).join("")}</div>`)}
      ${(l.canDo||[]).length ? `<div class="nw-cando"><h5>✅ এখন আমি পারি</h5><ul>${l.canDo.map(c=>`<li>${esc(c)}</li>`).join("")}</ul></div>` : ""}
      <div class="nw-complete-bar"><span>${done.has(l.id) ? "এই ধাপ শেষ করা আছে ✓" : "শেষ করলে ✓ হবে — বাকি ধাপগুলোও খোলা আছে"}</span><button class="btn btn-primary" type="button" data-nw-complete="${i}">${done.has(l.id) ? "✓ শেষ করা আছে" : "✅ Lesson শেষ করলাম"}</button></div>`;
      return `${pageHead}<div class="path-node-wrap" style="--off:${off}px">
        ${isNext ? `<span class="nw-start-bubble">এখান থেকে</span>` : ""}
        <button class="path-node nw-node is-${st}${st === "done" ? " done" : st === "current" ? " current" : ""}" type="button" data-nw-node="${i}" aria-label="${esc(l.step)} ${esc(l.title)} — ${stText}, খোলা আছে"><span class="nw-node-step${l.step.length > 3 ? " nw-node-step--long" : ""}">${esc(l.step)}</span><span class="nw-node-status" aria-hidden="true">${sym}</span></button>
        <span class="path-node-label"><strong>${sym} ${esc(l.step)}</strong><small>${esc(l.title)}</small><small class="nw-node-state is-${st}">${stText}</small></span></div>
      ${openId===l.id?`<article class="card nw-lesson nw-lesson-enter" aria-label="${esc(l.step)} ${esc(l.title)}">
      <header class="nw-lesson-head"><div><span class="nw-step-badge">${esc(l.step)}</span><span class="nw-page-label">পৃষ্ঠা ${bn(l.page)} · ধাপ ${bn(i+1)}/${bn(k.lessons.length)}</span>
      <h4>${esc(l.title)}</h4></div>
      <button class="nw-close" type="button" data-nw-close aria-label="Lesson বন্ধ করো">✕</button></header>
      ${img?`<figure class="nw-hero"><img src="${img}" alt="${esc(l.title)}" loading="lazy"></figure>`:""}
      ${nwRoadmapHtml(k, l.id, done, nextIdx >= 0 ? k.lessons[nextIdx].id : "")}
      ${lessonBody}</article>`:""}`;
    }).join("")}</div></section>`;
  wireSeriesSelector(box);
  const kapitelRow = box.querySelector(".nw-kapitel-row");
  const activeKap = box.querySelector(".nw-kapitel-btn.active");
  if (kapitelRow) {
    const maxKapitelScroll = Math.max(0, kapitelRow.scrollWidth - kapitelRow.clientWidth);
    const restoredScroll = Math.min(maxKapitelScroll,
      Math.max(0, preservedKapitelScroll ?? 0));
    // Restore instantly (no smooth-scroll fighting the slider), then
    // only move if the active Kapitel would otherwise be off-screen.
    kapitelRow.style.scrollBehavior = "auto";
    kapitelRow.scrollLeft = restoredScroll;
    if (activeKap) {
      const rowRect = kapitelRow.getBoundingClientRect();
      const btnRect = activeKap.getBoundingClientRect();
      const btnLeft = kapitelRow.scrollLeft + btnRect.left - rowRect.left;
      const btnRight = btnLeft + btnRect.width;
      let visibleScroll = restoredScroll;
      if (btnLeft < restoredScroll + 8)
        visibleScroll = Math.max(0, btnLeft - 8);
      else if (btnRight > restoredScroll + kapitelRow.clientWidth - 8)
        visibleScroll = Math.min(maxKapitelScroll,
          btnRight - kapitelRow.clientWidth + 8);
      if (visibleScroll !== restoredScroll) {
        if (animateCourse && !reducedMotion())
          requestAnimationFrame(() =>
            kapitelRow.scrollTo({ left: visibleScroll, behavior: "smooth" }));
        else kapitelRow.scrollLeft = visibleScroll;
      }
    }
    requestAnimationFrame(() => { kapitelRow.style.scrollBehavior = ""; });
  }
  nwWireKapitelSlider(box);
  if (options.focusKapitel && activeKap)
    activeKap.focus({ preventScroll: true });
  box.querySelectorAll("[data-nw-kapitel]").forEach(b => b.addEventListener("click", () => {
    const nextKapitel = Number(b.dataset.nwKapitel);
    if (nextKapitel === nwKapitel) {
      b.classList.remove("is-tapped");
      void b.offsetWidth; // restart the small tap animation
      b.classList.add("is-tapped");
      return;
    }
    nwKapitel = nextKapitel;
    try { localStorage.setItem("dw-nw-kapitel-" + nwLevel.toLowerCase(), String(nwKapitel)); } catch {}
    delete box.dataset.nwOpen;
    renderNetzwerkPath(box, { animateCourse: true, focusKapitel: true });
  }));
  box.querySelectorAll("[data-nw-node]").forEach(b=>b.addEventListener("click",()=>{
    box.dataset.nwOpen = k.lessons[Number(b.dataset.nwNode)].id; renderNetzwerkPath(box)
      .then(() => box.querySelector(".nw-lesson")?.scrollIntoView({ behavior: "smooth", block: "start" })); }));
  box.querySelector("[data-nw-close]")?.addEventListener("click", () => {
    delete box.dataset.nwOpen; renderNetzwerkPath(box); });
  box.querySelectorAll("[data-nw-complete]").forEach(b=>b.addEventListener("click",()=>{
    const l=k.lessons[Number(b.dataset.nwComplete)];
    progress.netzwerkDone=[...new Set([...(progress.netzwerkDone||[]),l.id])];
    delete box.dataset.nwOpen; persist(); sfx.fanfare(); renderNetzwerkPath(box); }));
  box.querySelectorAll("[data-nw-media]").forEach((b) =>
    b.addEventListener("click", async () => {
      const [li, mi] = b.dataset.nwMedia.split("-").map(Number);
      const l = k.lessons[li];
      const m = (l.media || [l.audio])[mi];
      const playerBox = box.querySelector(`[data-nw-media-player="${li}"]`);
      const oldLabel = b.innerHTML;
      // Audio: sheet rises at once (loading state inside), URL fills in.
      const sheet = m.type === "audio" ? openNwAudioSheet(l, m, li, mi, b) : null;
      b.disabled = true; if (!sheet) b.textContent = "⏳ Load হচ্ছে…";
      try {
        let url = m.url || "";
        if (m.assetId && m.type !== "link") {
          const r = await fetch("https://www.allango.net/api/asset/access/public/" +
            `${encodeURIComponent(m.type)}/${m.assetId}`);
          const data = await r.json();
          url = data.url || data.streamUrl || data.signedUrl || "";
        }
        if (!url) throw new Error("no-url");
        if (m.type === "audio") {
          const slot = sheet.querySelector(".nw-audio-sheet-player");
          slot.innerHTML = `<audio controls autoplay preload="auto"></audio>${nwSpeedHtml()}`;
          nwWireSpeed(slot);
          const el = slot.querySelector("audio"); el.src = url;
          const eq = sheet.querySelector(".nw-eq");
          el.addEventListener("play", () => eq.classList.add("is-playing"));
          el.addEventListener("pause", () => eq.classList.remove("is-playing"));
          await el.play().catch(() => {});
        } else if (m.type === "video") {
          playerBox.innerHTML = `<div class="nw-player-card nw-player-card--video"><video controls autoplay playsinline preload="auto"></video>${nwSpeedHtml()}<p>${esc(m.title)} চলছে</p></div>`; nwWireSpeed(playerBox);
          const el = playerBox.querySelector("video");
          let proxied = false;
          el.addEventListener("error", () => {
            if (proxied) return; proxied = true;
            const base = window.dwApi ? window.dwApi("/api/media-proxy") : "/api/media-proxy";
            el.src = `${base}?url=${encodeURIComponent(url)}`; el.play().catch(() => {});
          });
          el.addEventListener("ended", () => nwMarkTaskDone(nwTaskKey(l, "media", mi)));
          el.src = url; await el.play().catch(() => {});
        } else {
          openNwExercisePopup(m, url, b, playerBox, nwTaskKey(l, "media", mi));
        }
        b.innerHTML = oldLabel;
      } catch {
        if (sheet) sheet.querySelector(".nw-audio-sheet-player").innerHTML =
          `<p class="nw-audio-loading">Audio load হয়নি। Sheet বন্ধ করে আবার tap করো।</p>`;
        else { b.textContent = "↻ আবার চেষ্টা করো";
          if (playerBox) playerBox.innerHTML = `<p>Media load হয়নি। আবার button চাপো।</p>`; }
      }
      b.disabled = false;
    }));
  const nwNorm = (v) => String(v || "").toLowerCase().trim()
    .replace(/[.,!?;:]/g, "").replace(/\s+/g, " ");
  box.querySelectorAll("[data-nw-check]").forEach((b) =>
    b.addEventListener("click", () => {
      const [li, gi] = b.dataset.nwCheck.split("-").map(Number);
      const g = k.lessons[li].games[gi];
      let right = 0, total = 0;
      if (g.type === "match") {
        g.answers.forEach((ans, ai) => {
          total++;
          const sel = box.querySelector(`[data-nw-match="${li}-${gi}-${ai}"]`);
          const ok = Number(sel.value) === ans && sel.value !== "";
          if (ok) right++;
          nwFbMark(box.querySelector(`[data-nw-match-fb="${li}-${gi}-${ai}"]`), ok, ok ? "✅" : "❌");
        });
      } else if (g.type === "mark") {
        g.options.forEach((_, oi) => {
          total++;
          const input = box.querySelector(`[data-nw-mark="${li}-${gi}-${oi}"]`);
          const ok = input.checked === g.answers.includes(oi);
          if (ok) right++;
          nwFbMark(box.querySelector(`[data-nw-mark-fb="${li}-${gi}-${oi}"]`), ok, ok ? "✅" : "❌");
        });
      } else if (g.type === "fill") {
        g.items.forEach(([, ans], fi) => {
          total++;
          const input = box.querySelector(`[data-nw-fill="${li}-${gi}-${fi}"]`);
          const ok = String(ans).split("/").some(a => nwNorm(a) === nwNorm(input.value));
          if (ok) right++;
          nwFbMark(box.querySelector(`[data-nw-fill-fb="${li}-${gi}-${fi}"]`), ok, ok ? "✅" : `❌ (${ans})`);
        });
      } else if (g.type === "table") {
        g.rows.forEach((row, ri) => row.cells.forEach((ans, ci) => {
          if (!ans) return;
          total++;
          const input = box.querySelector(`[data-nw-table="${li}-${gi}-${ri}-${ci}"]`);
          const ok = String(ans).split(",").every(part =>
            nwNorm(input.value).includes(nwNorm(part)));
          if (ok) right++;
          nwFbMark(box.querySelector(`[data-nw-table-fb="${li}-${gi}-${ri}-${ci}"]`), ok, ok ? "✅" : `❌ (${ans})`);
        }));
      }
      const score = box.querySelector(`[data-nw-score="${li}-${gi}"]`);
      if (score) score.textContent = total ? `${bn(right)}/${bn(total)} ঠিক ${right === total ? "🎉" : "— ভুলগুলো আবার দেখো"}` : "";
      if (total) { if (right === total) { sfx.correct(); nwMarkTaskDone(nwTaskKey(k.lessons[li], "game", gi)); } else sfx.wrong(); }
    }));
  box.querySelectorAll("[data-nw-opt]").forEach((b) =>
    b.addEventListener("click", () => {
      const [li, qi, oi] = b.dataset.nwOpt.split("-").map(Number);
      const q = k.lessons[li].practice[qi];
      nwChoiceFeedback(b, oi === q.answer,
        box.querySelector(`[data-nw-feedback="${li}-${qi}"]`),
        " ✅ ঠিক!", " ❌ আবার ভাবো");
    }));
  // Arrow annotations: tap a sentence part, it highlights and the
  // explanation line below says what that part is.
  box.querySelectorAll("[data-nw-anno]").forEach((b) =>
    b.addEventListener("click", () => {
      const li = b.dataset.nwAnno.split("-")[0];
      b.closest(".nw-annotate")?.querySelectorAll(".nw-anno-token")
        .forEach((t) => t.classList.toggle("is-active", t === b));
      const explain = box.querySelector(`[data-nw-anno-explain="${li}"]`);
      if (explain) explain.textContent =
        `➤ “${b.querySelector(".nw-anno-word")?.textContent || ""}” — ${b.dataset.nwAnnoLabel}`;
    }));
  // Interactive fill-blanks from the lesson's own examples.
  box.querySelectorAll("[data-nw-blank-check]").forEach((b) =>
    b.addEventListener("click", () => {
      const li = b.dataset.nwBlankCheck;
      const inputs = box.querySelectorAll(`[data-nw-blank^="${li}-"]`);
      let right = 0;
      inputs.forEach((input) => {
        const ri = input.dataset.nwBlank.split("-")[1];
        const ok = nwNorm(input.value) === nwNorm(input.dataset.nwBlankAnswer);
        if (ok) right++;
        input.classList.toggle("is-right", ok);
        input.classList.toggle("is-wrong", !ok);
        nwFbMark(box.querySelector(`[data-nw-blank-fb="${li}-${ri}"]`), ok,
          ok ? "✅" : `❌ (${input.dataset.nwBlankAnswer})`);
      });
      const score = box.querySelector(`[data-nw-blank-score="${li}"]`);
      if (score) score.textContent = inputs.length
        ? `${bn(right)}/${bn(inputs.length)} ঠিক ${right === inputs.length ? "🎉" : "— ভুলগুলো আবার দেখো"}` : "";
      if (inputs.length) { if (right === inputs.length) sfx.correct(); else sfx.wrong(); }
    }));
  // Build-your-own profile card: live sentence preview as you type.
  box.querySelectorAll("[data-nw-profile]").forEach((input) =>
    input.addEventListener("input", () => {
      const li = input.dataset.nwProfile.split("-")[0];
      const get = (field) =>
        box.querySelector(`[data-nw-profile="${li}-${field}"]`)?.value.trim() || "…";
      const preview = box.querySelector(`[data-nw-profile-preview="${li}"]`);
      if (preview) preview.textContent =
        `Ich heiße ${get("name")}. Ich bin ${get("beruf")}. ` +
        `Ich wohne in ${get("stadt")}. Ich spreche ${get("sprachen")}.`;
    }));
}
function renderPath() {
  $("tab-path")?.classList.remove("lesson-active");
  const box = $("path-content");
  if (!box || !progress) return;
  if (pathSeries === "netzwerk") { renderNetzwerkPath(box); return; }
  ensurePathProgress();
  const level = effectivePathLevel();
  const units = pathUnits(level);
  const step = nextPathStep(level);
  let nodeNo = 0;
  const levelCounts = LEVELS.filter((l) => l.available).map((l) => {
    const us = l.id === level ? units : pathUnits(l.id);
    const scored = us.flatMap((u) => u.nodes).filter((n) => n.type !== "chest");
    return { id: l.id, done: scored.filter((n) => n.complete).length, total: scored.length };
  });
  const selectorHtml = `<div class="grammar-levels path-levels" role="tablist" aria-label="Learning Path level">
    ${levelCounts.map((c) => `<button class="grammar-level-btn${c.id === level ? " active" : ""}" data-path-level="${c.id}" type="button" role="tab" aria-selected="${c.id === level}">${c.id} <span class="grammar-level-count">${bn(c.done)}/${bn(c.total)}</span></button>`).join("")}
  </div>`;
  box.innerHTML = seriesSelectorHtml() + selectorHtml + units.map((u) => {
    const nodes = u.nodes.map((node) => {
      const stage = node.stageIndex != null ? u.stages[node.stageIndex] : null;
      const stageHead = node.type === "lesson" && stage ? `
        <div class="path-stage-head ${stage.complete ? "done" : ""}">
          <strong>${stage.complete ? "⭐" : "📍"} Stage ${bn(stage.index + 1)} · ${esc(stage.lesson.title)}</strong>
          <span>শেখো → Practice ১ → Practice ২${stage.complete ? " · Stage শেষ! 🎉" : ""}</span>
        </div>` : "";
      nodeNo += 1;
      const isCurrent = step && step.unit.id === u.id && step.node.id === node.id;
      const state = node.complete ? "done" : isCurrent ? "current"
        : node.unlocked ? "open" : "locked";
      const meta = PATH_NODE_META[node.type];
      const icon = node.complete ? "✓" : state === "locked" ? "🔒" : meta.icon;
      const offset = [0, -52, -78, -52, 0, 52, 78, 52][nodeNo % 8];
      const sub = node.type === "chest"
        ? (node.complete ? "নেওয়া হয়েছে" : node.unlocked ? "+৫০ XP নাও!" : "Checkpoint পাশ করো")
        : node.best
          ? `সেরা ${bn(node.best)}%${bestStars(node.id) ? ` · ${"★".repeat(bestStars(node.id))}${"☆".repeat(3 - bestStars(node.id))}` : ""}`
          : node.type === "checkpoint"
            ? "মিশ্র test · ৭০% পেলে পাশ"
            : node.migrated
              ? "আগের progress থেকে পাশ ✓"
              : (node.type === "practice1" || node.type === "practice2")
                ? `${bn(Math.round(STAGE_PASS_RATIO * 100))}% পেলে পাশ · পরের stage খুলবে`
                : `${bn(node.words.length)}টা শব্দ`;
      return `${stageHead}<div class="path-node-wrap" style="--off:${offset}px">
        ${isCurrent ? `<span class="path-start-bubble">Start ▶</span>
          <span class="path-tia">${mascotHtml("idle", "", "mascot-path")}</span>` : ""}
        <button class="path-node node-${node.type} ${state}" type="button"
          data-path-unit="${u.index}" data-path-node="${esc(node.id)}"
          ${state === "locked" || (node.type === "chest" && node.complete) ? "disabled" : ""}
          aria-label="Unit ${bn(u.index + 1)} ${esc(u.title)} ${esc(pathNodeLabel(node))}">
          <span class="path-node-icon">${icon}</span>
        </button>
        <span class="path-node-label">${esc(pathNodeLabel(node))}<small>${esc(sub)}</small></span>
      </div>`;
    }).join("");
    return `<section class="path-unit ${u.unlocked ? "" : "locked"}">
      <div class="unit-banner">
        <div>
          <span class="unit-eyebrow">${esc(u.level)} · Unit ${bn(u.index + 1)}</span>
          <h3>${u.icon} ${esc(u.title)}</h3>
          <small>${bn(u.learned)}/${bn(u.words.length)} শব্দ শেখা · ${bn(Math.round(u.nodeRatio * 100))}% step শেষ${u.complete ? " · Unit শেষ! 🎉" : u.unlocked ? "" : " · আগের unit শেষ করলে খুলবে"}</small>
          <div class="progress-track unit-track"><div class="progress-fill" style="width:${Math.round(u.nodeRatio * 100)}%"></div></div>
        </div>
        <span class="unit-banner-icon" aria-hidden="true">${u.unlocked ? u.icon : "🔒"}</span>
      </div>
      <div class="path-track">${nodes}</div>
    </section>`;
  }).join("");
  box.querySelectorAll("[data-path-node]").forEach((b) => b.addEventListener("click", () => {
    const unit = units[Number(b.dataset.pathUnit)];
    const node = unit?.nodes.find((n) => n.id === b.dataset.pathNode);
    if (unit && node) startPathNode(unit, node);
  }));
  wireSeriesSelector(box);
  box.querySelectorAll("[data-path-level]").forEach((b) =>
    b.addEventListener("click", () => {
      pathLevel = b.dataset.pathLevel;
      preserveScroll(() => renderPath());
    }));
}

function pathShell(title, bodyHtml, shellClass = "") {
  // Preserve scroll: this shell re-renders for every lesson step and
  // every question, so scrolling to top here made each answer/submit
  // jump to the top (AL bug report). Entering a node scrolls to top
  // explicitly in startPathNode.
  preserveScroll(() => {
    $("tab-path")?.classList.toggle("lesson-active", shellClass.includes("lesson-shell"));
    $("path-content").innerHTML = `
    <button class="btn btn-ghost library-back" id="path-back" type="button">← Learning Path</button>
    <div class="game-box ${shellClass}${reducedMotion() ? "" : " game-enter"}">
      <span class="game-label">${esc(title)}</span>${bodyHtml}
    </div>`;
    $("path-back").addEventListener("click", () => { renderPath(); window.scrollTo({ top: 0 }); });
  });
}

function pathStage(mood, bubble, mainHtml, stageClass = "") {
  return `<div class="game-stage ${stageClass}">
    <div class="game-main">${mainHtml}</div>
    <aside class="game-side"><div class="mascot-row-wrap">
      <div class="mascot-row" id="path-mascot">${mascotHtml(mood, bubble, "mascot-game")}</div>
      <button class="ask-badge" type="button">Ask me 💬</button>
    </div></aside>
  </div>`;
}

function startPathStep() {
  pathLevel = progress.level;
  const step = nextPathStep();
  switchTab("path");
  if (!step) { renderPath(); return; }
  startPathNode(step.unit, step.node);
}

async function claimPathChest(unit) {
  ensurePathProgress();
  const chestId = `${unit.level || progress.level}:${unit.id}`;
  if (progress.chests.includes(chestId)) return;
  progress.chests.push(chestId);
  await persist();
  sfx.fanfare(); setTimeout(() => sfx.hurray(), 650);
  renderPath(); renderHome();
}

function checkpointPool(unit) {
  const nouns = shuffle(unit.words.filter((w) => w.type === "noun"));
  const others = shuffle(unit.words.filter((w) => w.type !== "noun"));
  const picked = [...nouns.slice(0, 7), ...others.slice(0, 5)];
  if (picked.length < 12) {
    picked.push(...shuffle(unit.words.filter((w) => !picked.includes(w)))
      .slice(0, 12 - picked.length));
  }
  return shuffle(picked);
}

function startPathNode(unit, node) {
  if (currentTab !== "path") switchTab("path");
  if (node.type === "chest") { claimPathChest(unit); return; }
  // Entering a new lesson/node is the one Path moment that starts at
  // the top; steps/questions inside it preserve scroll (pathShell).
  window.scrollTo({ top: 0, behavior: reducedMotion() ? "auto" : "smooth" });
  if (node.type === "lesson") { startLesson(unit, node); return; }
  if (node.type === "practice1" || node.type === "practice2") { startStagePractice(unit, node); return; }
  if (node.type === "learn") { startLearnNode(unit, node); return; }

  const kind = node.type === "recognize" ? "meaning"
    : node.type === "article" ? "article" : "checkpoint";
  const passRatio = node.type === "checkpoint" ? .7 : .6;
  startQuiz(kind, {
    pool: node.type === "checkpoint" ? checkpointPool(unit) : node.words,
    title: `Unit ${bn(unit.index + 1)} · ${unit.title} · ${pathNodeLabel(node)}`,
    containerId: "path-content",
    mascotId: "path-mascot",
    stage: pathStage,
    shell: pathShell,
    limit: node.type === "checkpoint" ? 12 : node.words.length,
    passRatio,
    starKey: node.id,
    onReturn: () => { renderPath(); window.scrollTo({ top: 0 }); },
    onComplete: async (score, total) => {
      const ratio = total ? score / total : 0;
      ensurePathProgress();
      const best = progress.path.scores[node.id] || 0;
      progress.path.scores[node.id] = Math.max(best, Math.round(ratio * 100));
      if (ratio >= passRatio) {
        progress.path.done[node.id] = true;
        touchStreak();
      }
      await persist();
      renderHome(); renderProgress();
      if (ratio < passRatio) return null;
      const next = nextPathStep(unit.level);
      return next ? {
        label: `পরের step: ${pathNodeLabel(next.node)} →`,
        action: () => startPathNode(next.unit, next.node),
      } : { label: "Path-এ ফিরো →", action: () => renderPath() };
    },
  });
}



// ---------- Stage practice (Practice ১ / Practice ২) ----------
// Practice ১: meaning questions from the lesson's words.
// Practice ২: the lesson's grammar/fill-in questions + article questions
// for its nouns (meaning fallback when there are too few nouns).
// Pass mark 60%: pass unlocks the next step, fail = retry, next locked.
function stageQuestions(unit, node) {
  const pool = node.words.length ? node.words : unit.words;
  const distractors = (w, key) =>
    confusableDistractors(w, 3, key).map((x) => x[key]);
  const meaningQ = (w) => {
    const options = shuffle([w.meaning, ...distractors(w, "meaning")]);
    return { kind: "অর্থ", word: w, prompt: `<b>${esc(displayWord(w))}</b>${typePill(w)} — বাংলা অর্থ কোনটা?`,
      options, answer: options.indexOf(w.meaning),
      explain: `${w.article ? articleChip(w) : ""}<b>${esc(displayWord(w))}</b> মানে ${esc(w.meaning)}।` };
  };
  const articleQ = (w) => {
    const options = ["der", "die", "das"];
    return { kind: "Article", word: w,
      prompt: `___ <b>${esc(w.word)}</b> <small>(${esc(w.meaning)})</small> — article কোনটা?`,
      options, answer: options.indexOf(w.article),
      explain: `${articleChip(w)}<b>${esc(w.word)}</b> — article সহ মনে রাখো!` };
  };
  if (node.type === "practice1")
    return shuffle(pool).slice(0, 8).map(meaningQ);
  const grammarQs = ((node.lesson && node.lesson.steps) || [])
    .filter((st) => st.type === "practice")
    .flatMap((st) => st.questions || [])
    .slice(0, 4)
    .map((q) => ({ kind: "Grammar", word: null, prompt: q.q,
      options: q.options, answer: q.answer, explain: q.explain || "" }));
  const nouns = shuffle(pool.filter((w) => w.type === "noun" && w.article));
  const wordQs = nouns.slice(0, 6).map(articleQ);
  if (wordQs.length < 4)
    wordQs.push(...shuffle(pool.filter((w) => !nouns.slice(0, 6).includes(w)))
      .slice(0, 6 - wordQs.length).map(meaningQ));
  return shuffle([...grammarQs, ...wordQs]).slice(0, 10);
}

function startStagePractice(unit, node) {
  const questions = stageQuestions(unit, node);
  const title = `Unit ${bn(unit.index + 1)} · ${unit.title} · Stage ${bn(node.stageIndex + 1)} · ${pathNodeLabel(node)}`;
  let qi = 0, score = 0;
  const results = [];

  async function result() {
    setContext(null, "path", true);
    const ratio = questions.length ? score / questions.length : 0;
    const passed = ratio >= STAGE_PASS_RATIO;
    ensurePathProgress();
    progress.path.scores[node.id] = Math.max(progress.path.scores[node.id] || 0,
      Math.round(ratio * 100));
    if (passed) { progress.path.done[node.id] = true; touchStreak(); }
    const award = await awardStars(node.id, score, questions.length);
    await persist();
    renderHome(); renderProgress();
    const stageDone = passed && node.type === "practice2";
    const next = passed ? nextPathStep(unit.level) : null;
    pathShell(title, pathStage(passed ? "celebrate" : "sad",
      passed ? (stageDone ? "Stage শেষ! ⭐🎉" : "পাশ! পরেরটা খুলে গেছে 🎉")
             : "আরেকটু হলেই পাশ! আবার চেষ্টা করো 💪", `
      <div class="progress-track"><div class="progress-fill" style="width:100%"></div></div>
      <p class="game-question">${passed
        ? (stageDone ? `⭐ Stage ${bn(node.stageIndex + 1)} শেষ!` : "Practice পাশ! 🎉")
        : "এবার পাশ হয়নি — পরের stage এখনো বন্ধ 🔒"}</p>
      ${resultStarsHtml(award, score, questions.length)}
      <p class="muted">${passed
        ? `পাশ! কমপক্ষে ${bn(Math.round(STAGE_PASS_RATIO * 100))}% লাগতো, তুমি পেয়েছো ${bn(Math.round(ratio * 100))}%।`
        : `পাশ করতে কমপক্ষে ${bn(Math.round(STAGE_PASS_RATIO * 100))}% লাগবে, এবার ${bn(Math.round(ratio * 100))}% হয়েছে। Lesson টা আবার দেখে retry করো!`}</p>
      <ul class="result-list">${results.map((r) => `
        <li class="result-row ${r.correct ? "ok" : "bad"}">
          <span class="result-mark">${r.correct ? "✓" : "✗"}</span>
          <span class="result-word">${r.label}${r.word ? ` ${speakBtn(spokenWord(r.word))}` : ""}</span>
          <span class="result-detail">${r.correct ? "ঠিক উত্তর" : `ঠিক উত্তর: ${esc(r.right)}`}</span>
        </li>`).join("")}</ul>
      <div class="combined-actions">
        <button class="btn btn-ghost btn-large" id="stage-return" type="button">← Path-এ ফিরো</button>
        <button class="btn ${passed ? "btn-secondary" : "btn-primary"} btn-large" id="stage-retry" type="button">আবার চেষ্টা করো</button>
        ${passed && next ? `<button class="btn btn-primary btn-large" id="stage-next" type="button">পরের step: ${esc(pathNodeLabel(next.node))} →</button>` : ""}
      </div>`, "lesson-stage"), "lesson-shell");
    if (passed) { sfx.fanfare(); setTimeout(() => sfx.hurray(), 650); } else sfx.wrong();
    $("stage-return").addEventListener("click", () => { renderPath(); window.scrollTo({ top: 0 }); });
    $("stage-retry").addEventListener("click", () => startStagePractice(unit, node));
    const nextBtn = $("stage-next");
    if (nextBtn && next) nextBtn.addEventListener("click", () => startPathNode(next.unit, next.node));
  }

  function showQ() {
    if (qi >= questions.length) { result(); return; }
    const q = questions[qi];
    if (q.word) setContext(q.word, "path", false, "meaning");
    else setContext(null, "path", true);
    pathShell(title, pathStage("curious",
      qi === 0 ? (node.type === "practice1" ? "অর্থ practice — ৬০% পেলেই পাশ! ✏️" : "article আর grammar — ৬০% পেলেই পাশ! 🎯") : "", `
      <div class="game-progress">প্রশ্ন ${bn(qi + 1)}/${bn(questions.length)} · Score ${bn(score)}</div>
      <div class="progress-track"><div class="progress-fill" style="width:${Math.round((qi / questions.length) * 100)}%"></div></div>
      <article class="learn-card lesson-card">
        <span class="question-label">${node.type === "practice1" ? "✏️ Practice ১" : "🎯 Practice ২"} · ${esc(q.kind)}</span>
        <div class="lesson-q">${q.prompt}${q.word ? ` ${speakBtn(q.word.word)}` : ""}</div>
        <div class="lesson-options">${q.options.map((opt, oi) =>
          `<button class="lesson-option" type="button" data-opt="${oi}">${esc(opt)}</button>`).join("")}</div>
        <div class="lesson-feedback" id="stage-feedback"></div>
      </article>`, "lesson-stage"), "lesson-shell");
    document.querySelectorAll(".lesson-option").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const chosen = Number(btn.dataset.opt);
        const correct = chosen === q.answer;
        if (correct) { score += 1; sfx.correct(); } else sfx.wrong();
        results.push({ correct, word: q.word,
          label: q.word ? `${articleChip(q.word)}${esc(q.word.word)} <small>(${esc(q.word.meaning)})</small>` : "Grammar প্রশ্ন",
          right: q.options[q.answer] });
        document.querySelectorAll(".lesson-option").forEach((b, oi) => {
          b.disabled = true;
          if (oi === q.answer) b.classList.add("correct");
          else if (oi === chosen) b.classList.add("wrong");
        });
        if (q.word) { setContext(q.word, "path", true, "meaning"); await recordAnswer(q.word, correct); }
        $("stage-feedback").innerHTML =
          `${correct ? "✅ ঠিক!" : "❌ এটা না।"} ${q.explain || ""}${q.word ? ` ${speakWordBtns(q.word)}` : ""}
           <div class="combined-actions"><button class="btn btn-primary btn-large" id="stage-q-next" type="button">
           ${qi >= questions.length - 1 ? "Result দেখো →" : "পরের প্রশ্ন →"}</button></div>`;
        $("stage-q-next").addEventListener("click", () => { qi += 1; showQ(); });
      });
    });
  }
  showQ();
}

// ---------- Course lesson player ----------
// A lesson TEACHES first: Bengali explanation screens, German examples
// with Bengali translation, mini dialogues, the lesson's new words,
// guided practice questions, then a production step. Only after the
// lesson come unit checkpoint tests.
function startLesson(unit, node) {
  const lesson = node.lesson;
  const steps = [...(lesson.steps || [])];
  // Words step: if lesson defines one, it uses node.words; if a lesson
  // has words but no words step, insert one after the teaching steps.
  if (node.words.length && !steps.some((st) => st.type === "words")) {
    const teachCount = steps.filter((st) => st.type === "teach" || st.type === "dialogue").length;
    steps.splice(Math.min(teachCount, steps.length), 0, { type: "words" });
  }
  let i = 0;
  let wordIndex = 0;
  const title = `Unit ${bn(unit.index + 1)} · ${unit.title}`;
  const dots = () => `<div class="lesson-dots">${steps.map((_, d) =>
    `<span class="lesson-dot ${d < i ? "done" : d === i ? "now" : ""}"></span>`).join("")}</div>`;
  const nav = (nextLabel = "বুঝেছি, পরেরটা →", showPrev = true) => `
    <div class="learn-actions">
      ${showPrev ? `<button class="btn btn-ghost" id="lesson-prev" type="button" ${i === 0 ? "disabled" : ""}>← আগেরটা</button>` : "<span></span>"}
      <button class="btn btn-primary btn-large" id="lesson-next" type="button">${nextLabel}</button>
    </div>`;
  const wireNav = (onNext) => {
    const prev = $("lesson-prev");
    if (prev) prev.addEventListener("click", () => { i = Math.max(0, i - 1); wordIndex = 0; show(); });
    $("lesson-next").addEventListener("click", onNext || (() => { i += 1; wordIndex = 0; show(); }));
  };

  async function finish() {
    await markPathNode(unit, node, 1);
    sfx.fanfare();
    pathShell(title, pathStage("celebrate", "Lesson শেষ! 🎉", `
      <div class="progress-track"><div class="progress-fill" style="width:100%"></div></div>
      <p class="game-question">🎓 ${esc(lesson.title)} — শেষ!</p>
      <p class="muted">${esc(lesson.goal || "")}</p>
      <div class="combined-actions">
        <button class="btn btn-primary btn-large" id="lesson-continue" type="button">পরের ধাপে যাই →</button>
      </div>`, "lesson-stage"), "lesson-shell");
    $("lesson-continue").addEventListener("click", () => {
      const next = nextPathStep(unit.level);
      if (next) startPathNode(next.unit, next.node);
      else renderPath();
    });
  }

  function show() {
    if (i >= steps.length) { finish(); return; }
    const step = steps[i];
    setContext(null, "library", true);
    if (step.type === "teach") {
      pathShell(title, pathStage(i === 0 ? "curious" : "idle",
        i === 0 ? "আগে বুঝি, তারপর practice! 🎓" : "", `
        ${dots()}
        <article class="learn-card lesson-card">
          <span class="question-label">🎓 ${esc(lesson.title)}</span>
          <h3>${esc(step.title || "")}</h3>
          <div class="lesson-body">${step.body || ""}</div>
          ${(step.examples || []).length ? `<div class="lesson-examples">${step.examples.map(([de, bnText]) =>
            `<div class="lesson-example"><span class="de">${esc(de)}</span> ${speakBtn(de, "বাক্যটা শোনো")}<br><span class="bn">${esc(bnText)}</span></div>`).join("")}</div>` : ""}
        </article>
        ${nav()}`, "lesson-stage"), "lesson-shell");
      wireNav();
    } else if (step.type === "dialogue") {
      pathShell(title, pathStage("happy", "শুনে শুনে বলো! 💬", `
        ${dots()}
        <article class="learn-card lesson-card">
          <span class="question-label">💬 ছোট্ট কথোপকথন</span>
          <h3>${esc(step.title || "এভাবে কথা বলে")}</h3>
          <div class="lesson-dialogue">${(step.lines || []).map(([who, de, bnText], li) =>
            `<div class="lesson-line ${li % 2 ? "me" : ""}">
              <div class="who">${esc(who)}</div>
              <div class="de">${esc(de)} ${speakBtn(de, "বাক্যটা শোনো")}</div>
              <div class="bn">${esc(bnText)}</div>
            </div>`).join("")}</div>
          ${step.note ? `<p class="lesson-body">${step.note}</p>` : ""}
        </article>
        ${nav()}`, "lesson-stage"), "lesson-shell");
      wireNav();
    } else if (step.type === "words") {
      const words = node.words;
      if (!words.length) { i += 1; show(); return; }
      const w = words[Math.min(wordIndex, words.length - 1)];
      setContext(w, "library", true, "learn");
      const marked = progress.learned.includes(w.id);
      pathShell(title, pathStage(wordIndex === 0 ? "curious" : "idle",
        wordIndex === 0 ? "এবার নতুন শব্দ শিখি 📖" : "", `
        ${dots()}
        <div class="game-progress">শব্দ ${bn(wordIndex + 1)}/${bn(words.length)}</div>
        <article class="learn-card">
          ${cardTopActions(w, "library")}
          <span class="question-label">📖 নতুন শব্দ</span>
          <div class="learn-word">${articleChip(w)}${wordDetailBtn(w)}${typePill(w)}</div>
          <div class="learn-meaning">${esc(w.meaning)}${englishHtml(w)}</div>
          ${w.plural ? `<div class="muted">Plural: ${esc(w.plural)}</div>` : ""}
          ${examplesHtml(w, "learn-example")}
        </article>
        <div class="learn-actions">
          <button class="btn btn-ghost" id="lesson-prev" type="button">← আগেরটা</button>
          <button class="btn ${marked ? "btn-primary learned-done" : "btn-secondary"}" id="lesson-mark" type="button" aria-pressed="${marked ? "true" : "false"}">
            ${marked ? "শিখেছি ✓" : "জানি / শিখেছি"}</button>
          <button class="btn btn-primary" id="lesson-next" type="button">
            ${wordIndex >= words.length - 1 ? "বুঝেছি, পরেরটা →" : "পরের শব্দ →"}</button>
        </div>`, "lesson-stage"), "lesson-shell");
      $("lesson-prev").addEventListener("click", () => {
        if (wordIndex > 0) { wordIndex -= 1; show(); }
        else { i = Math.max(0, i - 1); show(); }
      });
      $("lesson-next").addEventListener("click", () => {
        if (wordIndex < words.length - 1) { wordIndex += 1; show(); }
        else { i += 1; wordIndex = 0; show(); }
      });
      $("lesson-mark").addEventListener("click", async (ev) => {
        // In place, no show() re-render: pathShell scrolls to top and
        // the user lost their place with no visible feedback.
        const btn = ev.currentTarget;
        if (progress.learned.includes(w.id)) {
          unmarkLearned(w.id);
          setLearnButtonState(btn, false, "জানি / শিখেছি");
          btn.classList.remove("btn-primary");
          btn.classList.add("btn-secondary");
          showToast("শেখা বাতিল করা হয়েছে");
        } else {
          markLearned(w.id);
          touchStreak();
          progress.history[todayStr()] = (progress.history[todayStr()] || 0) + 1;
          sfx.correct();
          setLearnButtonState(btn, true, "জানি / শিখেছি");
          btn.classList.remove("btn-secondary");
          btn.classList.add("btn-primary");
          showToast("আমার শব্দে add হয়েছে 📖");
          setMascot("path-mascot", "happy", pick(MASCOT_PRAISE), "mascot-game");
        }
        await persist(); renderHome(); renderProgress();
      });
    } else if (step.type === "practice") {
      const qs = step.questions || [];
      let qi = 0, score = 0;
      const showQ = () => {
        if (qi >= qs.length) {
          pathShell(title, pathStage(score === qs.length ? "celebrate" : "happy",
            score === qs.length ? "সব ঠিক! 🎉" : "ভালো হচ্ছে! 💪", `
            ${dots()}
            <p class="game-question">Practice শেষ: ${bn(score)}/${bn(qs.length)} ঠিক ✅</p>
            <p class="muted">ভুল হলেও সমস্যা নেই — শেখার জন্যই practice।</p>
            ${nav("বুঝেছি, পরেরটা →", false)}`, "lesson-stage"), "lesson-shell");
          wireNav();
          return;
        }
        const q = qs[qi];
        pathShell(title, pathStage("curious", "", `
          ${dots()}
          <article class="learn-card lesson-card">
            <span class="question-label">✏️ Practice ${bn(qi + 1)}/${bn(qs.length)}</span>
            <div class="lesson-q">${q.q}</div>
            <div class="lesson-options">${q.options.map((opt, oi) =>
              `<button class="lesson-option" type="button" data-opt="${oi}">${esc(opt)}</button>`).join("")}</div>
            <div class="lesson-feedback" id="lesson-feedback"></div>
          </article>`, "lesson-stage"), "lesson-shell");
        document.querySelectorAll(".lesson-option").forEach((btn) => {
          btn.addEventListener("click", () => {
            const chosen = Number(btn.dataset.opt);
            const correct = chosen === q.answer;
            if (correct) { score += 1; sfx.correct(); } else sfx.wrong();
            document.querySelectorAll(".lesson-option").forEach((b, oi) => {
              b.disabled = true;
              if (oi === q.answer) b.classList.add("correct");
              else if (oi === chosen) b.classList.add("wrong");
            });
            $("lesson-feedback").innerHTML =
              `${correct ? "✅ ঠিক!" : "❌ এটা না।"} ${q.explain || ""}
               <div class="combined-actions"><button class="btn btn-primary btn-large" id="lesson-q-next" type="button">
               ${qi >= qs.length - 1 ? "Practice শেষ →" : "পরের প্রশ্ন →"}</button></div>`;
            $("lesson-q-next").addEventListener("click", () => { qi += 1; showQ(); });
          });
        });
      };
      showQ();
    } else if (step.type === "produce") {
      pathShell(title, pathStage("curious", "এবার তুমি বলো! 🗣️", `
        ${dots()}
        <article class="learn-card lesson-card">
          <span class="question-label">🗣️ নিজে বলো</span>
          <div class="lesson-q">${step.prompt || ""}</div>
          <div id="lesson-answer" hidden>
            <div class="lesson-examples"><div class="lesson-example">
              <span class="de">${esc(step.answer || "")}</span> ${speakBtn(step.answer, "উত্তরটা শোনো")}<br>
              <span class="bn">${esc(step.answerBn || "")}</span></div></div>
            ${step.note ? `<p class="lesson-body">${step.note}</p>` : ""}
          </div>
        </article>
        <div class="learn-actions">
          <button class="btn btn-ghost" id="lesson-prev" type="button">← আগেরটা</button>
          <button class="btn btn-secondary" id="lesson-reveal" type="button">উত্তর দেখো 👀</button>
          <button class="btn btn-primary btn-large" id="lesson-next" type="button">বলেছি, পরেরটা →</button>
        </div>`, "lesson-stage"), "lesson-shell");
      $("lesson-reveal").addEventListener("click", () => { $("lesson-answer").hidden = false; });
      wireNav();
    } else {
      i += 1; show();
    }
  }
  show();
}

// Learn node: teaching, not testing. One word at a time, full details,
// prev/next, জানি/শিখেছি marking, then an end summary.
function startLearnNode(unit, node) {
  const words = node.words;
  let i = 0;
  const title = `Unit ${bn(unit.index + 1)} · ${unit.title} · ${pathNodeLabel(node)}`;

  function summary() {
    setContext(null, "library", true);
    const marked = words.filter((w) => progress.learned.includes(w.id)).length;
    pathShell(title, pathStage("celebrate", "শেখা শেষ! 🎉", `
      <div class="progress-track"><div class="progress-fill" style="width:100%"></div></div>
      <p class="game-question">এই ধাপের ${bn(words.length)}টা শব্দ দেখা শেষ 📖</p>
      <p class="muted">${bn(marked)}টা “শিখেছি” হিসাবে mark করা আছে। পরের ধাপে এবার চিনতে পারো কিনা দেখা যাক!</p>
      <div class="learn-summary-chips">${words.map((w) =>
        `<span class="chip">${articleChip(w)}${esc(displayWord(w))}${typePill(w)} ${speakBtn(spokenWord(w))}</span>`).join("")}</div>
      <div class="combined-actions">
        <button class="btn btn-ghost btn-large" id="learn-again" type="button">আবার দেখো</button>
        <button class="btn btn-primary btn-large" id="learn-finish" type="button">শেষ করো ✓</button>
      </div>`, "lesson-stage"), "lesson-shell");
    sfx.fanfare();
    $("learn-again").addEventListener("click", () => { i = 0; showWord(); });
    $("learn-finish").addEventListener("click", async () => {
      await markPathNode(unit, node, 1);
      const next = nextPathStep(unit.level);
      if (next) startPathNode(next.unit, next.node);
      else renderPath();
    });
  }

  function showWord(moodOverride = "", bubbleOverride = "") {
    if (i >= words.length) { summary(); return; }
    const w = words[i];
    setContext(w, "library", true, "learn");
    const marked = progress.learned.includes(w.id);
    pathShell(title, pathStage(moodOverride || (i === 0 ? "curious" : "idle"),
      bubbleOverride || (i === 0 ? "আগে শিখি, test পরে! 📖" : ""), `
      <div class="game-progress">শব্দ ${bn(i + 1)}/${bn(words.length)}</div>
      <div class="progress-track"><div class="progress-fill" style="width:${Math.round((i / words.length) * 100)}%"></div></div>
      <article class="learn-card">
        ${cardTopActions(w, "library")}
        <span class="question-label">📖 শেখো · ${esc(unit.title)}</span>
        <div class="learn-word">${articleChip(w)}${wordDetailBtn(w)}${typePill(w)}</div>
        <div class="learn-meaning">${esc(w.meaning)}${englishHtml(w)}</div>
        ${w.plural ? `<div class="muted">Plural: ${esc(w.plural)}</div>` : ""}
        ${examplesHtml(w, "learn-example")}
      </article>
      <div class="learn-actions">
        <button class="btn btn-ghost" id="learn-prev" type="button" ${i === 0 ? "disabled" : ""}>← আগেরটা</button>
        <button class="btn ${marked ? "btn-primary learned-done" : "btn-secondary"}" id="learn-mark" type="button" aria-pressed="${marked ? "true" : "false"}">
          ${marked ? "শিখেছি ✓" : "জানি / শিখেছি"}</button>
        <button class="btn btn-primary" id="learn-next" type="button">
          ${i === words.length - 1 ? "সারাংশ দেখো →" : "পরের শব্দ →"}</button>
      </div>`, "lesson-stage"), "lesson-shell");
    $("learn-prev").addEventListener("click", () => { i = Math.max(0, i - 1); showWord(); });
    $("learn-next").addEventListener("click", () => { i += 1; showWord(); });
    $("learn-mark").addEventListener("click", async (ev) => {
      // In place, no showWord() re-render (pathShell scrolls to top).
      const btn = ev.currentTarget;
      const markedNow = !progress.learned.includes(w.id);
      if (markedNow) {
        markLearned(w.id);
        touchStreak();
        progress.history[todayStr()] = (progress.history[todayStr()] || 0) + 1;
        sfx.correct();
      } else {
        unmarkLearned(w.id);
      }
      setLearnButtonState(btn, markedNow, "জানি / শিখেছি");
      btn.classList.toggle("btn-primary", markedNow);
      btn.classList.toggle("btn-secondary", !markedNow);
      showToast(markedNow ? "আমার শব্দে add হয়েছে 📖" : "শেখা বাতিল করা হয়েছে");
      if (markedNow)
        setMascot("path-mascot", "happy", pick(MASCOT_PRAISE), "mascot-game");
      await persist();
      renderHome(); renderProgress();
    });
  }
  showWord();
}


// ---------- Practice games ----------
function practicePool() {
  // Only the chosen level: today's set (all batches) + learned words
  // of that same level. A1 practice never mixes A2 words and vice versa.
  const entry = ensureTodaySet(progress.level);
  const learnedIds = progress.learned.filter(
    (id) => wordById(id) && wordById(id).level === progress.level);
  const ids = [...new Set([...entry.ids, ...learnedIds])];
  return ids.map(wordById).filter(Boolean);
}

async function recordAnswer(word, correct) {
  if (correct) {
    // A correct practice answer means the word is learned: it joins
    // আমার শব্দ (with date) and any weak count goes down by one.
    markLearned(word.id);
    if (progress.weak[word.id]) {
      progress.weak[word.id] -= 1;
      if (progress.weak[word.id] <= 0) delete progress.weak[word.id];
    }
  } else {
    progress.weak[word.id] = (progress.weak[word.id] || 0) + 1;
  }
  touchStreak();
  await persist();
  renderHomeLevelCounts();
  // My Words games live in the Progress tab: re-rendering the list
  // there must not shift the game the user is answering in.
  preserveScroll(() => renderProgress());
  renderDailyControls(); // batch may have just completed in practice
}

let lastGameProgress = 0;

function gameShell(title, bodyHtml, areaId = "game-area") {
  const area = $(areaId);
  // Preserve scroll across questions/results (practice, flashcard,
  // My Words, sentence): replacing the focused card must not jump.
  preserveScroll(() => {
    area.innerHTML = `<div class="game-box${reducedMotion() ? "" : " game-enter"}"><span class="game-label">${title}</span>${bodyHtml}</div>`;
  });
  // Animate the progress bar from where the last question left it,
  // instead of snapping (the element is re-created each question).
  const fill = area.querySelector(".progress-fill[data-progress]");
  if (fill) {
    const target = Number(fill.dataset.progress) || 0;
    fill.style.width = `${lastGameProgress}%`;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      fill.style.width = `${target}%`;
    }));
    lastGameProgress = target;
  }
}

function gameMascotRow(mood = "idle", bubble = "", mascotId = "game-mascot") {
  return `<div class="mascot-row-wrap">
    <div class="mascot-row" id="${mascotId}">${mascotHtml(mood, bubble, "mascot-game")}</div>
    <button class="ask-badge" type="button">Ask me 💬</button>
  </div>`;
}

// One-screen stage: main column (progress, card, options, actions) with
// Tia in a side column beside the card (small corner column on mobile).
function gameStage(mood, bubble, mainHtml, mascotId = "game-mascot") {
  return `<div class="game-stage">
    <div class="game-main">${mainHtml}</div>
    <aside class="game-side">${gameMascotRow(mood, bubble, mascotId)}</aside>
  </div>`;
}

// While a game runs, the big selection cards collapse into a thin chip
// bar (current game highlighted) with a Back button; the demo banner
// hides too so the whole game fits one screen without scrolling.
let activeGame = null;
function setGameMode(kind) {
  activeGame = kind;
  const inGame = Boolean(kind);
  document.body.classList.toggle("game-active", inGame);
  const tab = $("tab-practice");
  if (tab) tab.classList.toggle("game-active", inGame);
  const bar = $("practice-bar"), menu = $("practice-menu"), head = $("practice-head");
  if (bar) bar.classList.toggle("hidden", !inGame);
  if (menu) menu.classList.toggle("hidden", inGame);
  if (head) head.classList.toggle("hidden", inGame);
  document.querySelectorAll("[data-game-chip]").forEach((chip) => {
    const on = chip.dataset.gameChip === kind;
    chip.classList.toggle("active", on);
    chip.setAttribute("aria-pressed", on ? "true" : "false");
  });
  if (inGame) window.scrollTo({ top: 0, behavior: reducedMotion() ? "auto" : "smooth" });
}

// Practice sequence (AL): ১ অর্থ -> ২ Flashcard -> ৩ Article -> ৪ Weak.
const PRACTICE_SEQUENCE = ["meaning", "flashcard", "article", "weak"];
const PRACTICE_STEP_LABELS = {
  meaning: "অর্থ game", flashcard: "Flashcard",
  article: "Article game", weak: "Weak revision",
};
function nextPracticeStep(kind) {
  const i = PRACTICE_SEQUENCE.indexOf(kind);
  return i >= 0 && i < PRACTICE_SEQUENCE.length - 1
    ? PRACTICE_SEQUENCE[i + 1] : null;
}
function practiceNextStepButton(kind) {
  const next = nextPracticeStep(kind);
  return next
    ? `<button class="btn btn-primary btn-large" id="practice-next-step" type="button">পরের ধাপ: ${PRACTICE_STEP_LABELS[next]} →</button>`
    : "";
}
function wirePracticeNextStep(container, kind) {
  const next = nextPracticeStep(kind);
  const btn = container.querySelector("#practice-next-step");
  if (btn && next) btn.addEventListener("click", () => startGame(next));
}

function startGame(kind) {
  setGameMode(kind);
  if (kind === "flashcard") startFlashcards();
  else startQuiz(kind);
}

function exitGame() {
  setGameMode(null);
  $("game-area").innerHTML = "";
  setContext(null, "practice", true);
}

function startQuiz(kind, opts = {}) {
  const containerId = opts.containerId || "game-area";
  const container = $(containerId);
  const mascotId = opts.mascotId || "game-mascot";
  const shell = opts.shell || ((title, body) => gameShell(title, body, containerId));
  const stage = opts.stage || ((mood, bubble, main) => gameStage(mood, bubble, main, mascotId));
  const q = (id) => container.querySelector("#" + id);
  let pool;
  if (opts.pool) pool = opts.pool.filter((w) => kind !== "article" || w.type === "noun");
  else if (kind === "article") pool = practicePool().filter((w) => w.type === "noun");
  else if (kind === "weak") pool = Object.keys(progress.weak).map(wordById)
    .filter((w) => w && w.level === progress.level);
  else pool = practicePool();

  if (pool.length === 0) {
    shell(opts.title || "Practice", `<p class="muted">${kind === "weak"
      ? "কোনো weak শব্দ নেই। আগে অন্য game খেলো, ভুল হলে এখানে জমা হবে।"
      : "আগে আজকের শব্দগুলো পড়ো, তারপর practice করো।"}</p>`);
    return;
  }

  lastGameProgress = 0;
  // অর্থ game direction: "de-bn" German word -> Bengali meaning,
  // "bn-de" Bengali meaning -> German word. Chosen at game start.
  let direction = opts.direction === "bn-de" ? "bn-de" : "de-bn";
  const questions = shuffle(pool).slice(0, opts.limit || 20);
  let i = 0, score = 0;
  const results = [];
  const titles = {
    article: opts.title || "Article card — article আর অর্থ বেছে নাও",
    meaning: opts.title || "অর্থ game",
    weak: opts.title || "Weak শব্দ revision",
    checkpoint: opts.title || "Checkpoint",
  };

  async function resultScreen() {
    setContext(null, kind, true);
    const wrong = results.filter((r) => !r.correct);
    const right = results.filter((r) => r.correct);
    const row = (r) => `
      <li class="result-row ${r.correct ? "ok" : "bad"}">
        <span class="result-mark">${r.correct ? "✓" : "✗"}</span>
        <span class="result-word">${articleChip(r.w)}${esc(displayWord(r.w))}${typePill(r.w)} ${speakBtn(spokenWord(r.w))} <small>(${esc(r.w.meaning)})</small></span>
        <span class="result-detail">${r.correct
          ? `ঠিক উত্তর: ${esc(r.rightAnswer)}`
          : `তুমি দিয়েছিলে: ${esc(r.given)} · ঠিক উত্তর: ${esc(r.rightAnswer)}`}</span>
      </li>`;
    const ratio = questions.length ? score / questions.length : 0;
    const passRatio = opts.passRatio ?? .6;
    const goodScore = ratio >= passRatio;
    const starKey = opts.starKey || (opts.pool
      ? `mywords-${myWordsLevel()}-${kind}` : `${kind}-${progress.level}`);
    const award = await awardStars(starKey, score, questions.length,
      { daily: !opts.pool && !opts.onComplete });
    const completionAction = opts.onComplete
      ? await opts.onComplete(score, questions.length) : null;
    shell(titles[kind], stage(award.earned === 3 ? "celebrate" : award.earned ? "happy" : "sad",
        award.earned === 3 ? "হুররে! ৩ star! 🎉" : award.earned === 1 ? "আবার খেলো, আরও star আসবে! 💪" : goodScore ? "হুররে! 🎉" : "কোনো ব্যাপার না, আবার চেষ্টা করো!", `
      <div class="progress-track"><div class="progress-fill" data-progress="100" style="width:100%"></div></div>
      <p class="game-question">${goodScore ? "Lesson complete! 🎉" : "আরেকটু practice করলেই হবে! 💪"}</p>
      ${resultStarsHtml(award, score, questions.length)}
      <div class="result-tiles">
        <div class="result-tile"><span class="tile-icon">⭐</span><strong>${bn(score * 10)} XP</strong><small>XP পেয়েছো</small></div>
        <div class="result-tile"><span class="tile-icon">🎯</span><strong>${bn(questions.length ? Math.round((score / questions.length) * 100) : 0)}%</strong><small>ঠিক উত্তর (${bn(score)}/${bn(questions.length)})</small></div>
        <div class="result-tile"><span class="tile-icon">🔥</span><strong>${bn(progress.streak)}</strong><small>দিনের streak</small></div>
      </div>
      <p class="muted">${opts.passRatio
        ? (goodScore ? `পাশ! কমপক্ষে ${bn(Math.round(passRatio * 100))}% লাগতো। পরের step খুলে গেছে 🎉`
                     : `পাশ করতে কমপক্ষে ${bn(Math.round(passRatio * 100))}% লাগবে। আবার চেষ্টা করো, তুমি পারবে!`)
        : score === questions.length ? "সব ঠিক! অসাধারণ 🎉" : "ভুলগুলো weak list-এ গেছে, পরে আবার revision হবে।"}</p>
      ${wrong.length ? `<h3 class="result-head bad">✗ যেগুলো ভুল হয়েছে (${bn(wrong.length)}টা)</h3><ul class="result-list">${wrong.map(row).join("")}</ul>` : ""}
      ${right.length ? `<h3 class="result-head ok">✓ যেগুলো ঠিক হয়েছে (${bn(right.length)}টা)</h3><ul class="result-list">${right.map(row).join("")}</ul>` : ""}
      <div class="combined-actions">
        ${opts.onReturn ? `<button class="btn btn-ghost btn-large" id="game-return" type="button">${esc(opts.returnLabel || "← Path-এ ফিরো")}</button>` : ""}
        <button class="btn ${completionAction ? "btn-secondary" : "btn-primary"} btn-large" id="game-again" type="button">আবার খেলো</button>
        ${completionAction ? `<button class="btn btn-primary btn-large" id="game-next-step" type="button">${esc(completionAction.label)}</button>` : ""}
        ${opts.myStep ? myNextStepButton(opts.myStep) : ""}
        ${!opts.myStep && !opts.onComplete && !opts.pool ? practiceNextStepButton(kind) : ""}
      </div>`));
    if (award.earned === 3 || goodScore) { sfx.fanfare(); setTimeout(() => sfx.hurray(), 650); }
    else if (!award.earned) sfx.wrong();
    q("game-again").addEventListener("click", () => startQuiz(kind,
      { ...opts, direction,
        pool: opts.refreshPool ? opts.refreshPool() : opts.pool }));
    if (opts.myStep) wireMyNextStep(container, opts.myStep);
    else if (!opts.onComplete && !opts.pool) wirePracticeNextStep(container, kind);
    if (opts.onReturn) q("game-return").addEventListener("click", opts.onReturn);
    if (completionAction) q("game-next-step").addEventListener("click", completionAction.action);
  }

  // Combined card (article game + weak nouns): word only on the card,
  // pick article AND meaning below, check, then flip the card for details.
  function combinedCard(w) {
    setContext(w, kind, false, "combined");
    const wrongMeanings = confusableDistractors(w, 3, "meaning");
    const meaningOptions = shuffle([w, ...wrongMeanings]);
    let selArticle = null, selMeaning = null, answered = false;

    shell(titles[kind], stage("idle",
      i === 0 ? "article আর অর্থ — দুইটাই বেছে নাও!" : "", `
      <div class="game-progress">কার্ড ${bn(i + 1)}/${bn(questions.length)} · Score ${bn(score)}</div>
      <div class="progress-track"><div class="progress-fill" data-progress="${Math.round((i / questions.length) * 100)}" style="width:${Math.round((i / questions.length) * 100)}%"></div></div>
      <div class="flashcard combined-card${wordExamples(w).length > 1 ? " flashcard-multi" : ""}" id="combined-card" role="button" tabindex="0"
           aria-label="উত্তর দেওয়ার পর কার্ড উল্টে details দেখো">
        <div class="flash-inner">
          <div class="flash-face flash-front-face">
            <span class="question-label">Article + অর্থ</span>
            <div class="flash-word">${esc(displayWord(w))}${typePill(w)} ${speakBtn(w.word, "উচ্চারণ শোনো", "data-speak-front")}</div>
            <div class="flash-hint" id="combined-hint">নিচে article আর অর্থ বেছে নাও</div>
          </div>
          <div class="flash-face flash-back-face">
            <div class="flash-word">${articleChip(w)}${wordDetailBtn(w)}${typePill(w)} ${speakWordBtns(w, { attrs: 'tabindex="-1" data-speak-back' })}</div>
            <div class="flash-meaning">${esc(w.meaning)}${englishHtml(w)}</div>
            ${w.plural ? `<div class="muted">Plural: ${esc(w.plural)}</div>` : ""}
            ${examplesHtml(w, "flash-example")}
            <div class="flash-hint">আবার click করলে কার্ড উল্টে যাবে ↻</div>
          </div>
        </div>
      </div>
      <div class="pick-label">১. Article কোনটা?</div>
      <div class="answer-row" id="article-row">
        ${["der", "die", "das"].map((a) =>
          `<button class="answer-btn pick-btn ${a}" data-article="${a}">${a}</button>`).join("")}
      </div>
      <div class="pick-label">২. বাংলা অর্থ কোনটা?</div>
      <div class="answer-list" id="meaning-row">
        ${meaningOptions.map((o, idx) =>
          `<button class="answer-btn pick-btn answer-option" data-meaning="${esc(o.meaning)}"><span class="option-num">${bn(idx + 1)}</span><span>${esc(o.meaning)}</span></button>`).join("")}
      </div>
      <div class="game-feedback" id="game-feedback"></div>
      <div class="combined-actions">
        <button class="btn btn-primary btn-large" id="combined-check" disabled>Check করো ✓</button>
        <button class="btn btn-primary btn-large hidden" id="combined-next">পরের কার্ড →</button>
      </div>`));

    const syncCheck = () => {
      q("combined-check").disabled = !(selArticle && selMeaning);
    };
    container.querySelectorAll("[data-article]").forEach((btn) =>
      btn.addEventListener("click", () => {
        if (answered) return;
        selArticle = btn.dataset.article;
        container.querySelectorAll("[data-article]").forEach((b) =>
          b.classList.toggle("selected", b === btn));
        sfx.select(); syncCheck();
      }));
    container.querySelectorAll("[data-meaning]").forEach((btn) =>
      btn.addEventListener("click", () => {
        if (answered) return;
        selMeaning = btn.dataset.meaning;
        container.querySelectorAll("[data-meaning]").forEach((b) =>
          b.classList.toggle("selected", b === btn));
        sfx.select(); syncCheck();
      }));

    const flipCard = () => {
      if (!answered) {
        setMascot(mascotId, "curious", "আগে উত্তর দাও, তারপর কার্ড উল্টাবে! 🦜");
        return;
      }
      sfx.flip();
      q("combined-card").classList.toggle("flipped");
    };
    q("combined-card").addEventListener("click", flipCard);
    q("combined-card").addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flipCard(); }
    });

    q("combined-check").addEventListener("click", async () => {
      if (answered || !selArticle || !selMeaning) return;
      answered = true;
      setContext(w, kind, true, "combined");
      const articleOk = selArticle === w.article;
      const meaningOk = selMeaning === w.meaning;
      const correct = articleOk && meaningOk;
      if (correct) score += 1;
      results.push({
        w, correct,
        given: `${selArticle} ${w.word} · ${selMeaning}`,
        rightAnswer: `${w.article} ${w.word} · ${w.meaning}`,
      });
      container.querySelectorAll("[data-article]").forEach((b) => {
        b.disabled = true;
        b.classList.remove("selected");
        if (b.dataset.article === w.article) b.classList.add("correct");
        else if (b.dataset.article === selArticle) b.classList.add("wrong");
      });
      container.querySelectorAll("[data-meaning]").forEach((b) => {
        b.disabled = true;
        b.classList.remove("selected");
        if (b.dataset.meaning === w.meaning) b.classList.add("correct");
        else if (b.dataset.meaning === selMeaning) b.classList.add("wrong");
      });
      q("game-feedback").innerHTML = correct
        ? "✓ Correct! +১০ XP — কার্ডে click করে details দেখো ↻"
        : `✗ ${!articleOk && !meaningOk ? "article আর অর্থ দুইটাই ভুল।"
            : !articleOk ? "article টা ভুল হয়েছে।" : "অর্থটা ভুল হয়েছে।"}
           ঠিক উত্তর: ${articleChip(w)}${esc(displayWord(w))} — ${esc(w.meaning)}।
           কার্ডে click করে details দেখো ↻`;
      q("combined-hint").textContent = "কার্ডে click করে details দেখো ↻";
      q("game-feedback").insertAdjacentHTML("beforeend", ` ${speakWordBtns(w)}`);
      container.querySelectorAll("[data-speak-back]").forEach((b) => b.removeAttribute("tabindex"));
      const frontSpeak = container.querySelector("[data-speak-front]");
      if (frontSpeak) {
        frontSpeak.dataset.speakText = spokenWord(w);
        frontSpeak.setAttribute("aria-label", `উচ্চারণ শোনো: ${spokenWord(w)}`);
      }
      if (correct) { sfx.correct(); setMascot(mascotId, "happy", pick(MASCOT_PRAISE)); }
      else { sfx.wrong(); setMascot(mascotId, "sad", pick(MASCOT_COMFORT)); }
      await recordAnswer(w, correct);
      q("combined-check").classList.add("hidden");
      q("combined-next").classList.remove("hidden");
      q("combined-next").focus({ preventScroll: true });
    });

    q("combined-next").addEventListener("click", () => { i += 1; next(); });
  }

  // Single-question card (meaning game + weak non-nouns).
  // Article rule (AL): My Words অর্থ game hides the article (profile
  // vocabulary recall); Practice tab অর্থ game SHOWS it (DE->BN prompt
  // der/die/das + word, BN->DE options include article).
  function meaningCard(w) {
    const bnDe = kind === "meaning" && direction === "bn-de";
    const hideArticle = Boolean(opts.myStep);
    setContext(w, kind, false, "meaning");
    const wrong = confusableDistractors(w, 3, bnDe ? "word" : "meaning");
    const options = shuffle([w, ...wrong]);
    shell(titles[kind], stage("idle",
      i === 0 ? "শুরু করো, তুমি পারবে!" : "", `
      <div class="game-progress">প্রশ্ন ${bn(i + 1)}/${bn(questions.length)} · Score ${bn(score)}</div>
      <div class="progress-track"><div class="progress-fill" data-progress="${Math.round((i / questions.length) * 100)}" style="width:${Math.round((i / questions.length) * 100)}%"></div></div>
      <span class="question-label">${bnDe ? "বাংলা → German" : "German → বাংলা"}</span>
      <div class="game-question">${bnDe ? esc(w.meaning) : `${hideArticle ? "" : articleChip(w)}${esc(displayWord(w))}${typePill(w)} ${speakBtn(hideArticle ? w.word : spokenWord(w))}`}</div>
      <div class="game-hint">${bnDe ? "এর German শব্দ কোনটা?" : "এর বাংলা অর্থ কোনটা?"}</div>
      <div class="answer-list">${options.map((o, idx) =>
        `<button class="answer-btn answer-option" data-answer-id="${o.id}"><span class="option-num">${bn(idx + 1)}</span><span>${bnDe ? `${hideArticle ? "" : articleChip(o)}${esc(o.word)}` : esc(o.meaning)}</span></button>`).join("")}</div>
      <div class="game-feedback" id="game-feedback"></div>
      <div class="combined-actions hidden" id="meaning-next-wrap">
        <button class="btn btn-primary btn-large" id="meaning-next" type="button">পরের প্রশ্ন →</button>
      </div>`));

    let answered = false, advanced = false, advanceTimer = null;
    const advance = () => {
      if (advanced) return;
      advanced = true;
      clearTimeout(advanceTimer);
      document.removeEventListener("deutsch-speak", onSpeak);
      i += 1; next();
    };
    const onSpeak = () => {
      if (!container.querySelector("#meaning-next-wrap")) {
        document.removeEventListener("deutsch-speak", onSpeak);
        return;
      }
      if (!answered || advanced) return;
      clearTimeout(advanceTimer);
      q("meaning-next-wrap").classList.remove("hidden");
    };
    document.addEventListener("deutsch-speak", onSpeak);
    q("meaning-next").addEventListener("click", advance);

    container.querySelectorAll(".answer-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        if (answered) return;
        answered = true;
        const chosen = options.find((o) => o.id === btn.dataset.answerId);
        const correct = chosen && chosen.id === w.id;
        setContext(w, kind, true, "meaning");
        container.querySelectorAll(".answer-btn").forEach((b) => {
          b.disabled = true;
          if (b.dataset.answerId === w.id) b.classList.add("correct");
        });
        if (!correct) btn.classList.add("wrong");
        if (correct) score += 1;
        results.push({
          w, correct,
          given: bnDe ? (chosen ? chosen.word : "") : (chosen ? chosen.meaning : ""),
          rightAnswer: bnDe
            ? `${w.article ? w.article + " " : ""}${w.word}`
            : w.meaning,
        });
        q("game-feedback").innerHTML = correct
          ? `✓ Correct! +১০ XP${w.article ? ` · ${articleChip(w)}${esc(displayWord(w))}` : ""}`
          : `✗ ভুল। ঠিক উত্তর: ${bnDe
              ? `${articleChip(w)}${esc(displayWord(w))} — ${esc(w.meaning)}`
              : `${esc(w.meaning)}${w.article ? ` (${articleChip(w)}${esc(displayWord(w))})` : ""}`}`;
        if (correct) { sfx.correct(); setMascot(mascotId, "happy", pick(MASCOT_PRAISE)); }
        else { sfx.wrong(); setMascot(mascotId, "sad", pick(MASCOT_COMFORT)); }
        q("game-feedback").insertAdjacentHTML("beforeend", ` ${speakWordBtns(w)}`);
        await recordAnswer(w, correct);
        advanceTimer = setTimeout(advance, correct ? 900 : 1700);
      });
    });
  }

  // অর্থ game start: choose direction first (Practice + My Words).
  function directionChooser() {
    shell(titles[kind], stage("curious", "কোন দিক থেকে খেলবে? 🦜", `
      <p class="game-question">অর্থ game</p>
      <p class="muted">একটা direction বেছে নাও — দুই দিকেই star, weak আর শেখা একইভাবে হিসাব হবে।</p>
      <div class="direction-choices">
        <button class="direction-card" data-direction="de-bn" type="button">
          <strong>German → বাংলা</strong>
          <span>German শব্দ দেখে বাংলা অর্থ বেছে নাও</span>
          <small>যেমন: Hund → ?</small>
        </button>
        <button class="direction-card" data-direction="bn-de" type="button">
          <strong>বাংলা → German</strong>
          <span>বাংলা অর্থ দেখে German শব্দ বেছে নাও</span>
          <small>যেমন: কুকুর → ?</small>
        </button>
      </div>
      ${opts.onReturn ? `<div class="combined-actions"><button class="btn btn-ghost btn-large" id="direction-return" type="button">${esc(opts.returnLabel || "← ফিরো")}</button></div>` : ""}`));
    container.querySelectorAll("[data-direction]").forEach((b) =>
      b.addEventListener("click", () => {
        direction = b.dataset.direction;
        sfx.select();
        next();
      }));
    if (opts.onReturn) q("direction-return").addEventListener("click", opts.onReturn);
  }

  function next() {
    if (i >= questions.length) { resultScreen(); return; }
    const w = questions[i];
    if (kind === "article" || ((kind === "weak" || kind === "checkpoint") && w.type === "noun")) combinedCard(w);
    else meaningCard(w);
  }
  if (kind === "meaning" && !opts.direction) directionChooser();
  else next();
}


function startFlashcards(opts = {}) {
  const containerId = opts.containerId || "game-area";
  const container = $(containerId);
  const mascotId = opts.mascotId || "game-mascot";
  const title = opts.title || "Flashcard";
  const shell = (t, body) => gameShell(t, body, containerId);
  const stage = (mood, bubble, main) => gameStage(mood, bubble, main, mascotId);
  const pool = opts.pool ? [...opts.pool] : practicePool();
  if (pool.length === 0) {
    shell(title, `<p class="muted">${opts.pool
      ? "আমার শব্দে এখনো কিছু নেই। আগে কিছু শব্দ শেখো!"
      : "আগে আজকের শব্দগুলো পড়ো, তারপর flashcard খেলো।"}</p>`);
    return;
  }
  lastGameProgress = 0;
  const cards = shuffle(pool);
  let i = 0, score = 0;

  async function next() {
    if (i >= cards.length) {
      setContext(null, "flashcard", true);
      const starKey = opts.starKey || (opts.pool
        ? `mywords-${myWordsLevel()}-flashcard` : `flashcard-${progress.level}`);
      const award = await awardStars(starKey, score, cards.length,
        { daily: !opts.pool });
      shell(title, stage(award.earned === 3 ? "celebrate" : award.earned ? "happy" : "sad",
        award.earned === 3 ? "হুররে! ৩ star! 🎉" : award.earned === 1 ? "আবার খেলো, আরও star আসবে! 💪" : "শেষ! 🎉", `
        <div class="progress-track"><div class="progress-fill" data-progress="100" style="width:100%"></div></div>
        <p class="game-question">Flashcard শেষ! 🎉</p>
        ${resultStarsHtml(award, score, cards.length)}
        <p class="muted">“জানি না” বলা শব্দগুলো weak list-এ গেছে, পরে আবার revision হবে।</p>
        <div class="combined-actions">
          ${opts.onReturn ? `<button class="btn btn-ghost btn-large" id="flash-return" type="button">${esc(opts.returnLabel || "← ফিরো")}</button>` : ""}
          <button class="btn btn-primary btn-large" id="game-again" type="button">আবার খেলো</button>
          ${opts.myStep ? myNextStepButton(opts.myStep) : ""}
          ${!opts.myStep && !opts.pool ? practiceNextStepButton("flashcard") : ""}
        </div>`));
      if (opts.myStep) wireMyNextStep(container, opts.myStep);
      else if (!opts.pool) wirePracticeNextStep(container, "flashcard");
      if (award.earned === 3) { sfx.fanfare(); setTimeout(() => sfx.hurray(), 650); }
      container.querySelector("#game-again").addEventListener("click",
        () => startFlashcards(opts));
      if (opts.onReturn) container.querySelector("#flash-return")
        .addEventListener("click", opts.onReturn);
      return;
    }
    const w = cards[i];
    setContext(w, "flashcard", false, "flashcard");
    shell(title, stage("idle",
      i === 0 ? "কার্ডটা উল্টে দেখো!" : "", `
      <div class="game-progress">কার্ড ${bn(i + 1)}/${bn(cards.length)} · জানি ${bn(score)}</div>
      <div class="progress-track"><div class="progress-fill" data-progress="${Math.round((i / cards.length) * 100)}" style="width:${Math.round((i / cards.length) * 100)}%"></div></div>
      <div class="flashcard${wordExamples(w).length > 1 ? " flashcard-multi" : ""}" id="flashcard" role="button" tabindex="0" aria-label="কার্ড উল্টে অর্থ দেখো">
        <div class="flash-inner">
          <div class="flash-face flash-front-face">
            <span class="question-label">Flashcard</span>
            <div class="flash-word">${articleChip(w)}${wordDetailBtn(w)}${typePill(w)} ${speakBtn(spokenWord(w))}</div>
            <div class="flash-hint">অর্থ দেখতে কার্ডে click করো ↻</div>
          </div>
          <div class="flash-face flash-back-face">
            <div class="flash-back-word">${articleChip(w)}${wordDetailBtn(w)}${typePill(w)} ${speakWordBtns(w, { attrs: 'tabindex="-1" data-speak-back' })}</div>
            <div class="flash-meaning">${esc(w.meaning)}${englishHtml(w)}</div>
            ${w.plural ? `<div class="muted">Plural: ${esc(w.plural)}</div>` : ""}
            ${examplesHtml(w, "flash-example")}
            <div class="flash-hint">আবার click করলে কার্ড উল্টে যাবে ↻</div>
          </div>
        </div>
      </div>
      <div class="answer-row hidden" id="flash-actions">
        <button class="answer-btn correct" id="flash-know">জানি ✓</button>
        <button class="answer-btn wrong" id="flash-dont">জানি না ✗</button>
      </div>`));
    const flip = () => {
      sfx.flip();
      const card = container.querySelector("#flashcard");
      card.classList.toggle("flipped");
      card.querySelectorAll("[data-speak-back]").forEach((b) => {
        if (card.classList.contains("flipped")) b.removeAttribute("tabindex");
        else b.setAttribute("tabindex", "-1");
      });
      container.querySelector("#flash-actions").classList.remove("hidden");
      if (card.classList.contains("flipped")) {
        setContext(w, "flashcard", true, "flashcard");
        setMascot(mascotId, "curious", "বাহ! অর্থটা দেখো 👀");
      } else {
        setContext(w, "flashcard", false, "flashcard");
        setMascot(mascotId, "idle", "");
      }
    };
    container.querySelector("#flashcard").addEventListener("click", flip);
    container.querySelector("#flashcard").addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); }
    });
    container.querySelector("#flash-know").addEventListener("click", async () => {
      setContext(w, "flashcard", true, "flashcard");
      sfx.correct(); setMascot(mascotId, "happy", pick(MASCOT_PRAISE));
      score += 1;
      await recordAnswer(w, true); i += 1; setTimeout(next, 650);
    });
    container.querySelector("#flash-dont").addEventListener("click", async () => {
      setContext(w, "flashcard", true, "flashcard");
      sfx.wrong(); setMascot(mascotId, "sad", pick(MASCOT_COMFORT));
      await recordAnswer(w, false); i += 1; setTimeout(next, 900);
    });
  }
  next();
}

// ---------- Auth UI ----------
function authMsg(text, ok = false) {
  const el = $("auth-msg");
  el.textContent = text;
  el.className = "msg " + (ok ? "ok" : "error");
}

function friendlyError(err) {
  const code = err && err.code ? err.code : "";
  const map = {
    "auth/email-already-in-use": "এই email দিয়ে আগেই account আছে। Login করো।",
    "auth/invalid-email": "Email টা ঠিকমতো লেখো।",
    "auth/missing-email": "আগে তোমার email টা লেখো।",
    "auth/missing-password": "Password টা লেখো।",
    "auth/weak-password": "Password কমপক্ষে ৬ অক্ষরের হতে হবে।",
    "auth/user-not-found": "এই email-এ কোনো account নেই। আগে account খোলো।",
    "auth/wrong-password": "Password ভুল। আবার চেষ্টা করো, বা reset করো।",
    "auth/invalid-credential": "Email বা password ভুল। আবার চেষ্টা করো।",
    "auth/invalid-login-credentials": "Email বা password ভুল। আবার চেষ্টা করো।",
    "auth/user-disabled": "এই account টা বন্ধ করা আছে।",
    "auth/too-many-requests": "অনেকবার চেষ্টা হয়েছে। একটু পরে আবার চেষ্টা করো।",
    "auth/popup-blocked": "Browser Google login-এর window আটকে দিয়েছে। আবার চেষ্টা করো, এবার সরাসরি Google-এ নিয়ে যাবে।",
    "auth/popup-closed-by-user": "Google login-এর window বন্ধ হয়ে গেছে। আবার চেষ্টা করো।",
    "auth/cancelled-popup-request": "Google login বাতিল হয়ে গেছে। আবার চেষ্টা করো।",
    "auth/network-request-failed": "Internet connection-এ সমস্যা হচ্ছে। Connection দেখে আবার চেষ্টা করো।",
    "auth/operation-not-allowed": "এই login পদ্ধতি এখন চালু নেই। Email দিয়ে login করো।",
    "auth/unauthorized-domain": "এই website থেকে Google login এখনো অনুমতি পায়নি। Email দিয়ে login করো।",
    "auth/account-exists-with-different-credential": "এই email দিয়ে আগেই অন্য পদ্ধতিতে account আছে। ওই পদ্ধতিতে login করো।",
    "auth/credential-already-in-use": "এই email দিয়ে আগেই আলাদা account আছে। ওই account-এর password দিয়ে login করো, বা password reset করো।",
    "auth/provider-already-linked": "তোমার account-এ password আগেই সেট করা আছে।",
    "auth/expired-action-code": "Link টার মেয়াদ শেষ হয়ে গেছে। আবার নতুন link পাঠাও।",
    "auth/invalid-action-code": "Link টা ঠিক নেই বা আগেই ব্যবহার হয়ে গেছে। আবার নতুন link পাঠাও।",
    "auth/requires-recent-login": "নিরাপত্তার জন্য আবার login করে চেষ্টা করো।",
    "auth/quota-exceeded": "আজ আর হচ্ছে না। কাল আবার চেষ্টা করো।",
    "auth/web-storage-unsupported": "এই browser-এ login করা যাচ্ছে না। অন্য browser দিয়ে চেষ্টা করো।",
    "auth/internal-error": "কিছু একটা ভুল হয়েছে। একটু পরে আবার চেষ্টা করো।",
  };
  if (map[code]) return map[code];
  // Never show raw Firebase/English error text. Only our own Bengali
  // messages (demo mode etc.) pass through; anything else gets a
  // friendly generic Bengali message.
  const msg = err && err.message ? String(err.message) : "";
  if (!code && /[\u0980-\u09FF]/.test(msg)) return msg;
  return "কিছু একটা ভুল হয়েছে। আবার চেষ্টা করো।";
}

function setAuthMode(signup) {
  $("auth-tab-login").classList.toggle("selected", !signup);
  $("auth-tab-signup").classList.toggle("selected", signup);
  $("auth-tab-login").setAttribute("aria-selected", String(!signup));
  $("auth-tab-signup").setAttribute("aria-selected", String(signup));
  $("auth-confirm-wrap").classList.toggle("hidden", !signup);
  $("login-btn").classList.toggle("hidden", signup);
  $("signup-btn").classList.toggle("hidden", !signup);
  $("forgot-btn").classList.toggle("hidden", signup);
  $("auth-password").autocomplete = signup ? "new-password" : "current-password";
}
function showVerifyBox(email) {
  $("verify-box").classList.remove("hidden");
  if (email) $("verify-text").textContent =
    `${email} — এই email-এ verification link পাঠানো হয়েছে। Link-টায় click করলেই account চালু হবে। Inbox না পেলে spam folder দেখো।`;
}
function wireAuth() {
  const email = () => $("auth-email").value.trim();
  const password = () => $("auth-password").value;
  $("auth-tab-login").addEventListener("click", () => setAuthMode(false));
  $("auth-tab-signup").addEventListener("click", () => setAuthMode(true));
  $("login-btn").addEventListener("click", async () => {
    try {
      const r = await signIn(email(), password());
      if (r && r.needsVerification) {
        showVerifyBox(r.email);
        authMsg("আগে email verify করো — verification link তোমার email-এ আছে। না পেলে নিচে থেকে আবার পাঠাও।");
      }
    } catch (e) { authMsg(friendlyError(e)); }
  });
  $("signup-btn").addEventListener("click", async () => {
    if (password().length < 6) { authMsg("Password কমপক্ষে ৬ অক্ষরের হতে হবে।"); return; }
    if (password() !== $("auth-confirm").value) {
      authMsg("দুইটা password মিলছে না। আবার লেখো।"); return;
    }
    try {
      const r = await signUp(email(), password());
      if (r && r.needsVerification) {
        showVerifyBox(r.email);
        authMsg("Account তৈরি হয়েছে! এখন email-এর verification link-এ click করলেই account চালু হবে।", true);
      }
    } catch (e) { authMsg(friendlyError(e)); }
  });
  $("verify-resend-btn").addEventListener("click", async () => {
    try { authMsg(await resendVerification(), true); }
    catch (e) { authMsg(friendlyError(e)); }
  });
  $("verify-check-btn").addEventListener("click", async () => {
    try {
      if (await checkEmailVerified()) location.reload();
      else authMsg("এখনো verify হয়নি। Email-এর link-টায় click করে আবার চেষ্টা করো।");
    } catch (e) { authMsg(friendlyError(e)); }
  });
  $("verify-signout-btn").addEventListener("click", async () => {
    $("verify-box").classList.add("hidden");
    try { await signOutUser(); } catch (e) {}
  });
  $("google-btn").addEventListener("click", async () => {
    try { await signInGoogle(); } catch (e) { authMsg(friendlyError(e)); }
  });
  $("forgot-btn").addEventListener("click", async () => {
    try { authMsg(await resetPassword(email()), true); } catch (e) { authMsg(friendlyError(e)); }
  });
  $("logout-btn").addEventListener("click", async () => {
    // Flush pending chat/progress saves while still signed in as this
    // user; after sign-out the uid guards would (rightly) drop them.
    clearTimeout(askSaveTimer);
    try { await persist(); } catch (e) {}
    signOutUser();
  });
}

// After sign-in (any method), ask the display name once if none is saved.
// Prefilled with the Google name; skipping saves the Google name or the
// email prefix so Tia can still greet by name. onDone runs afterwards
// (used to chain the set-password offer without stacking modals).
function maybeAskName(u, onDone) {
  const done = () => { if (onDone) onDone(); };
  if (!u || !progress || cleanName(progress.name)) { done(); return; }
  if (document.querySelector(".name-overlay")) { done(); return; }

  const overlay = document.createElement("div");
  overlay.className = "ask-overlay pw-overlay name-overlay";
  overlay.innerHTML = `
    <div class="ask-sheet pw-sheet" role="dialog" aria-modal="true" aria-label="তোমার নাম কী?">
      <h2 class="pw-title">তোমার নাম কী? 🦜</h2>
      <p class="pw-text">Tia তোমাকে এই নামে ডাকবে — যেমন “${greetingWord()}, Alamin!”</p>
      <label class="pw-label" for="name-input">তোমার নাম</label>
      <input class="pw-input name-input" id="name-input" type="text" maxlength="40"
        autocomplete="name" placeholder="যেমন Alamin" value="${esc(cleanName(u.displayName))}">
      <p class="msg pw-msg name-msg" role="status"></p>
      <button class="btn btn-primary btn-wide name-save" type="button">এই নামটাই রাখো</button>
      <button class="btn btn-ghost btn-wide pw-skip name-skip" type="button">পরে দেবো</button>
    </div>`;
  document.body.appendChild(overlay);

  const input = overlay.querySelector(".name-input");
  const msg = overlay.querySelector(".name-msg");
  const finish = async (name) => {
    if (!user || user.uid !== u.uid || progressOwner !== u.uid || !progress) {
      overlay.remove(); return; // account changed while modal was open
    }
    progress.name = cleanName(name) || fallbackName(u);
    await persist();
    overlay.remove();
    renderHeaderName();
    if (progress.setupDone) { renderHome(); renderSettings(); }
    done();
  };
  overlay.querySelector(".name-save").addEventListener("click", () => {
    if (!cleanName(input.value)) {
      msg.className = "msg pw-msg name-msg error";
      msg.textContent = "নামটা লেখো তো! অথবা “পরে দেবো” চাপ দাও।";
      input.focus();
      return;
    }
    finish(input.value);
  });
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") overlay.querySelector(".name-save").click();
  });
  overlay.querySelector(".name-skip").addEventListener("click", () => finish(""));
  input.focus();
  input.select();
}


// Username: unique @name friends find each other by (never email).
// Asked once after the name card; skipping is fine — Settings ->
// Profile can claim it later. Required only for friend/share.
async function claimMyUsername(u, raw) {
  const problem = usernameProblem(raw);
  if (problem) return { error: problem };
  const username = normalizeUsername(raw);
  const previous = normalizeUsername(progress && progress.username);
  if (username === previous) return { username };
  const found = await lookupUsername(username);
  if (found && found.uid !== u.uid)
    return { error: `@${username} আগেই অন্য কেউ নিয়েছে। অন্য একটা username বেছে নাও।` };
  try {
    await claimUsername(username, u.uid, displayName().slice(0, 40));
  } catch (e) {
    if (e && e.code === "username_taken")
      return { error: `@${username} আগেই অন্য কেউ নিয়েছে। অন্য একটা username বেছে নাও।` };
    return { error: "Username রাখা গেল না। একটু পরে আবার চেষ্টা করো।" };
  }
  if (!user || user.uid !== u.uid || progressOwner !== u.uid || !progress)
    return { error: "আবার login করে চেষ্টা করো।" };
  progress.username = username;
  progress.usernamePromptDismissed = false;
  await persist();
  if (previous && previous !== username)
    releaseUsername(previous, u.uid).catch(() => {});
  renderHeaderName();
  return { username };
}

function maybeAskUsername(u, onDone) {
  const done = () => { if (onDone) onDone(); };
  if (!u || !progress || normalizeUsername(progress.username) ||
      progress.usernamePromptDismissed) { done(); return; }
  if (document.querySelector(".username-overlay")) { done(); return; }
  const overlay = document.createElement("div");
  overlay.className = "ask-overlay pw-overlay username-overlay";
  overlay.innerHTML = `
    <div class="ask-sheet pw-sheet" role="dialog" aria-modal="true" aria-label="তোমার username বেছে নাও">
      <h2 class="pw-title">তোমার @username বেছে নাও 👥</h2>
      <p class="pw-text">বন্ধুরা এই username দিয়ে তোমাকে খুঁজে পাবে, বন্ধু যোগ করতে আর বই share করতে পারবে। যেমন @alamin</p>
      <label class="pw-label" for="username-input">Username (ইংরেজি অক্ষর, সংখ্যা, _)</label>
      <input class="pw-input username-input" id="username-input" type="text" maxlength="21"
        autocomplete="off" autocapitalize="none" spellcheck="false"
        placeholder="@username" value="${esc(suggestUsername(displayName()))}">
      <p class="msg pw-msg username-msg" role="status"></p>
      <button class="btn btn-primary btn-wide username-save" type="button">এই username টাই রাখো</button>
      <button class="btn btn-ghost btn-wide pw-skip username-skip" type="button">পরে দেবো</button>
    </div>`;
  document.body.appendChild(overlay);
  const input = overlay.querySelector(".username-input");
  const msg = overlay.querySelector(".username-msg");
  const saveBtn = overlay.querySelector(".username-save");
  let checkSeq = 0;
  input.addEventListener("input", async () => {
    const seq = ++checkSeq;
    const problem = usernameProblem(input.value);
    if (problem) {
      msg.className = "msg pw-msg username-msg";
      msg.textContent = input.value.trim() ? problem : "";
      return;
    }
    const username = normalizeUsername(input.value);
    msg.className = "msg pw-msg username-msg";
    msg.textContent = "দেখছি @"+username+" ফাঁকা আছে কিনা…";
    try {
      const found = await lookupUsername(username);
      if (seq !== checkSeq) return;
      if (found && found.uid !== u.uid) {
        msg.className = "msg pw-msg username-msg error";
        msg.textContent = `@${username} আগেই অন্য কেউ নিয়েছে।`;
      } else {
        msg.className = "msg pw-msg username-msg ok";
        msg.textContent = `@${username} ফাঁকা আছে ✓`;
      }
    } catch (e) {
      if (seq === checkSeq) msg.textContent = "";
    }
  });
  saveBtn.addEventListener("click", async () => {
    saveBtn.disabled = true;
    const result = await claimMyUsername(u, input.value);
    if (result.error) {
      msg.className = "msg pw-msg username-msg error";
      msg.textContent = result.error;
      saveBtn.disabled = false;
      input.focus();
      return;
    }
    overlay.remove();
    done();
  });
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") saveBtn.click();
  });
  overlay.querySelector(".username-skip").addEventListener("click", async () => {
    if (user && user.uid === u.uid && progressOwner === u.uid && progress) {
      progress.usernamePromptDismissed = true;
      await persist();
    }
    overlay.remove();
    done();
  });
  input.focus();
  input.select();
}

// After Google sign-in, offer to set a password for the same email so
// email + password login also works (fixed username/password).
function maybeOfferPassword(u) {
  if (!FIREBASE_MODE || !u || !u.email) return;
  const providers = u.providers || [];
  if (!providers.includes("google.com") || providers.includes("password")) return;
  const skipKey = "dvb_pw_skip_" + u.uid;
  try { if (localStorage.getItem(skipKey)) return; } catch {}
  if (document.querySelector(".pw-overlay")) return;

  const overlay = document.createElement("div");
  overlay.className = "ask-overlay pw-overlay";
  overlay.innerHTML = `
    <div class="ask-sheet pw-sheet" role="dialog" aria-modal="true" aria-label="Password সেট করো">
      <h2 class="pw-title">তোমার email-এর জন্য একটা password সেট করো</h2>
      <p class="pw-text">তাহলে পরে Google ছাড়াও এই email আর password দিয়ে সরাসরি login করতে পারবে।</p>
      <label class="pw-label">Email</label>
      <input class="pw-input" type="email" value="${esc(u.email)}" readonly autocomplete="email">
      <label class="pw-label">নতুন password</label>
      <input class="pw-input pw-new" type="password" autocomplete="new-password" placeholder="কমপক্ষে ৬ অক্ষর">
      <label class="pw-label">Password টা আবার লেখো</label>
      <input class="pw-input pw-confirm" type="password" autocomplete="new-password" placeholder="আবার একই password">
      <p class="msg pw-msg" role="status"></p>
      <button class="btn btn-primary btn-wide pw-save" type="button">Password সেট করো</button>
      <button class="btn btn-ghost btn-wide pw-skip" type="button">পরে করবো</button>
    </div>`;
  document.body.appendChild(overlay);

  const msg = overlay.querySelector(".pw-msg");
  const saveBtn = overlay.querySelector(".pw-save");
  const close = () => overlay.remove();
  overlay.querySelector(".pw-skip").addEventListener("click", () => {
    try { localStorage.setItem(skipKey, "1"); } catch {}
    close();
  });
  saveBtn.addEventListener("click", async () => {
    const pw = overlay.querySelector(".pw-new").value;
    const confirm = overlay.querySelector(".pw-confirm").value;
    msg.className = "msg pw-msg error";
    if (pw.length < 6) { msg.textContent = "Password কমপক্ষে ৬ অক্ষরের হতে হবে।"; return; }
    if (pw !== confirm) { msg.textContent = "দুইটা password মিলছে না। আবার লেখো।"; return; }
    saveBtn.disabled = true;
    try {
      if (!user || user.uid !== u.uid) { close(); return; }
      await linkPassword(pw);
      msg.className = "msg pw-msg ok";
      msg.textContent = "হয়ে গেছে! এখন থেকে এই email আর password দিয়েও login করতে পারবে।";
      setTimeout(close, 1600);
    } catch (e) {
      msg.textContent = friendlyError(e);
      saveBtn.disabled = false;
    }
  });
  overlay.querySelector(".pw-new").focus();
}

// ---------- Setup UI ----------
function wireSetup() {
  $("level-options").innerHTML = LEVELS.map((l) => `
    <button class="option ${l.id === setupChoice.level ? "selected" : ""}" data-level="${l.id}" ${l.available ? "" : "disabled"}>
      ${l.label}${l.available ? "" : " (শীঘ্রই আসছে)"}
    </button>`).join("");
  document.querySelectorAll("#level-options .option").forEach((b) => {
    b.addEventListener("click", () => {
      setupChoice.level = b.dataset.level;
      document.querySelectorAll("#level-options .option").forEach((x) =>
        x.classList.toggle("selected", x === b));
    });
  });
  document.querySelectorAll("#target-options .option").forEach((b) => {
    b.classList.toggle("selected", Number(b.dataset.target) === setupChoice.dailyTarget);
    b.addEventListener("click", () => {
      setupChoice.dailyTarget = Number(b.dataset.target);
      document.querySelectorAll("#target-options .option").forEach((x) =>
        x.classList.toggle("selected", x === b));
    });
  });
  $("custom-target-btn").addEventListener("click", () => {
    const n = validCustomTarget($("custom-target").value);
    if (!n) { $("custom-target").focus(); return; }
    setupChoice.dailyTarget = n;
    document.querySelectorAll("#target-options .option").forEach((x) =>
      x.classList.toggle("selected", Number(x.dataset.target) === n));
  });
  $("setup-done").addEventListener("click", async () => {
    progress.level = setupChoice.level;
    progress.highestLevel = setupChoice.level;
    progress.dailyTarget = setupChoice.dailyTarget;
    if (!progress.dailyTargets) progress.dailyTargets = {};
    progress.dailyTargets[setupChoice.level] = setupChoice.dailyTarget;
    progress.setupDone = true;
    ensureTodaySet(setupChoice.level);
    syncLegacyToday();
    await persist();
    show("app-view");
    renderAll();
  });
}

window.addEventListener("hashchange", () => {
  const name = location.hash.replace("#", "");
  if (TAB_ORDER.includes(name) && name !== currentTab && progress?.setupDone)
    switchTab(name);
});

// ---------- Tabs & settings ----------
function wireApp() {
  document.querySelectorAll(".tab").forEach((tab) => {
    tab.addEventListener("click", (e) => {
      // Real hrefs (#home, #path, ...): Ctrl/Cmd/Shift/middle click
      // opens that tab in a new browser tab, untouched by us.
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button === 1) return;
      e.preventDefault();
      if (progress && !progress.setupDone) { show("setup-view"); return; }
      if (tab.dataset.tab === "library") { openLibrary(); return; }
      switchTab(tab.dataset.tab);
      setContext(null, tab.dataset.tab === "home" ? "home" : "practice", true);
    });
  });
  $("go-practice").addEventListener("click", () => {
    document.querySelector('[data-tab="practice"]').click();
  });
  const featured = $("featured-lesson");
  if (featured) featured.addEventListener("click", () => {
    if (nextPathStep()) startPathStep();
    else {
      document.querySelector('[data-tab="practice"]').click();
      startGame("article");
    }
  });
  document.querySelectorAll("[data-quick-game]").forEach((tile) => {
    tile.addEventListener("click", () => {
      switchTab("practice");
      startGame(tile.dataset.quickGame);
    });
  });
  const goalEdit = $("goal-edit");
  if (goalEdit) goalEdit.addEventListener("click", () => switchTab("settings"));
  const quickAll = $("quick-see-all");
  if (quickAll) quickAll.addEventListener("click", () => switchTab("practice"));
  const leagueStrip = $("league-strip");
  if (leagueStrip) leagueStrip.addEventListener("click", () => switchTab("progress"));
  document.querySelectorAll(".practice-card").forEach((card) => {
    card.addEventListener("click", () => startGame(card.dataset.game));
  });
  document.querySelectorAll("[data-game-chip]").forEach((chip) => {
    chip.addEventListener("click", () => {
      if (chip.dataset.gameChip !== activeGame) startGame(chip.dataset.gameChip);
    });
  });
  const gameBack = $("game-back");
  if (gameBack) gameBack.addEventListener("click", exitGame);
  document.querySelectorAll("[data-my-practice]").forEach((b) =>
    b.addEventListener("click", () => startMyWordsPractice(b.dataset.myPractice)));
  const weakPracticeBtn = $("weak-practice-btn");
  if (weakPracticeBtn) weakPracticeBtn.addEventListener("click", () => {
    const level = myWordsLevel();
    const pool = myWordsWeakPool(level);
    if (!pool.length) { renderMyWords(); return; }
    startQuiz("weak", { pool, refreshPool: () => myWordsWeakPool(level),
      containerId: "my-words-game",
      starKey: `weak-${level}`, mascotId: "my-words-mascot",
      title: `আমার শব্দ ${myWordsLevelLabel(level)} · Weak revision`,
      onReturn: closeMyWordsGame, returnLabel: "← আমার শব্দে ফিরো" });
    $("my-words-game").scrollIntoView({
      behavior: reducedMotion() ? "auto" : "smooth", block: "start" });
  });
  const mySearch = $("my-words-search");
  const mySearchClear = $("my-words-search-clear");
  if (mySearch) {
    mySearch.addEventListener("input", () => {
      myWordsQuery = mySearch.value;
      if (mySearchClear) mySearchClear.classList.toggle("hidden", !myWordsQuery);
      preserveScroll(() => renderMyWords());
    });
    mySearch.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && myWordsQuery) {
        mySearch.value = ""; myWordsQuery = "";
        if (mySearchClear) mySearchClear.classList.add("hidden");
        preserveScroll(() => renderMyWords());
      }
    });
  }
  if (mySearchClear) mySearchClear.addEventListener("click", () => {
    if (mySearch) { mySearch.value = ""; mySearch.focus(); }
    myWordsQuery = "";
    mySearchClear.classList.add("hidden");
    preserveScroll(() => renderMyWords());
  });
  $("settings-name-btn").addEventListener("click", async () => {
    const input = $("settings-name");
    const msg = $("settings-name-msg");
    const name = cleanName(input.value);
    if (!name) {
      msg.className = "msg error";
      msg.textContent = "নামটা লেখো তো!";
      input.focus();
      return;
    }
    progress.name = name;
    input.value = name;
    await persist();
    msg.className = "msg ok";
    msg.textContent = `হয়ে গেছে! এখন থেকে Tia তোমাকে ${name.split(" ")[0]} বলে ডাকবে। 🦜`;
    renderHeaderName();
    renderHome();
  });
  const usernameBtn = $("settings-username-btn");
  if (usernameBtn) usernameBtn.addEventListener("click", async () => {
    const input = $("settings-username");
    const msg = $("settings-username-msg");
    if (!user || !progress || progressOwner !== user.uid) {
      msg.className = "msg error";
      msg.textContent = "আগে login করো।";
      return;
    }
    usernameBtn.disabled = true;
    const result = await claimMyUsername(user, input.value);
    usernameBtn.disabled = false;
    if (result.error) {
      msg.className = "msg error";
      msg.textContent = result.error;
      input.focus();
      return;
    }
    input.value = "@" + result.username;
    msg.className = "msg ok";
    msg.textContent = `হয়ে গেছে! তোমার username এখন @${result.username} 👥 বন্ধুদের এই নামটা দিলেই তারা তোমাকে খুঁজে পাবে।`;
  });
  wireCropModal();
  const profileInput = $("profile-pic-input");
  if (profileInput) profileInput.addEventListener("change", async () => {
    const msg = $("profile-pic-msg");
    const file = profileInput.files && profileInput.files[0];
    const owner = user && user.uid;
    const fail = (text) => {
      if (msg) { msg.className = "msg error"; msg.textContent = text; }
      profileInput.value = "";
    };
    const problem = validateProfileFile(file);
    if (problem) { fail(problem); return; }
    if (!progress || progressOwner !== owner) { fail("আগে login করো, তারপর ছবি দাও।"); return; }
    try {
      await openCropModal(file, owner);
    } catch (e) {
      fail("এই ছবিটা পড়া গেল না। অন্য একটা ছবি দিয়ে চেষ্টা করো।");
    }
  });
  const profileRemove = $("profile-pic-remove");
  if (profileRemove) profileRemove.addEventListener("click", async () => {
    if (!progress || !user || progressOwner !== user.uid) return;
    progress.profilePic = "";
    await persist();
    renderProfileAvatars();
    const msg = $("profile-pic-msg");
    if (msg) { msg.className = "msg ok"; msg.textContent = "Profile picture মুছে ফেলা হয়েছে।"; }
  });
  $("library-btn").addEventListener("click", openLibrary);
  const headerProfileBtn = $("header-profile-btn");
  if (headerProfileBtn) headerProfileBtn.addEventListener("click", () => {
    switchTab("settings");
    const profile = $("settings-profile");
    if (profile) profile.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  $("library-mode-words")?.addEventListener("click",
    () => setLibraryMode("words"));
  $("library-mode-books")?.addEventListener("click",
    () => setLibraryMode("books"));
  const searchInput = $("vocab-search-input");
  const searchClear = $("vocab-search-clear");
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      libraryQuery = searchInput.value;
      if (searchClear) searchClear.classList.toggle("hidden", !libraryQuery);
      preserveScroll(() => renderLibrary());
    });
    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && libraryQuery) {
        searchInput.value = "";
        libraryQuery = "";
        if (searchClear) searchClear.classList.add("hidden");
        preserveScroll(() => renderLibrary());
      }
    });
  }
  if (searchClear) searchClear.addEventListener("click", () => {
    if (searchInput) { searchInput.value = ""; searchInput.focus(); }
    libraryQuery = "";
    searchClear.classList.add("hidden");
    preserveScroll(() => renderLibrary());
  });
}

// ---------- Theme (dark / light) ----------
function applyTheme(theme, save) {
  document.documentElement.dataset.theme = theme;
  $("theme-icon").textContent = theme === "dark" ? "☀️" : "🌙";
  $("theme-toggle").setAttribute("aria-label",
    theme === "dark" ? "Light mode চালু করো" : "Dark mode চালু করো");
  if (save) {
    try { localStorage.setItem("dw-theme", theme); } catch (e) {}
  }
}

function wireTheme() {
  // Initial theme was set by the inline script in index.html <head>
  // (saved choice, else prefers-color-scheme) — just sync the icon.
  applyTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light", false);
  $("theme-toggle").addEventListener("click", () => {
    applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark", true);
  });
  // Follow device changes only while the user has not chosen manually.
  if (window.matchMedia) {
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
      let saved = null;
      try { saved = localStorage.getItem("dw-theme"); } catch (err) {}
      if (saved !== "dark" && saved !== "light") applyTheme(e.matches ? "dark" : "light", false);
    });
  }
}

// Logo / brand click -> home (আজকের শব্দ)
$("brand-home").addEventListener("click", () => {
  if (user && progress && progress.setupDone) {
    document.querySelector('[data-tab="home"]').click();
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ---------- Boot ----------
$("demo-banner").classList.toggle("hidden", FIREBASE_MODE);
wireTheme();
wireSound();
wireHeaderTranslator();
wireAuth();
wireSetup();
wireApp();
initBooks({
  getUser: () => user,
  getProgress: () => progress,
  persist, esc, bn, showToast,
});
wireAskTia();
wireWordDetail();
ensureIndicators();
setMascot("auth-mascot", "idle", "Hallo! আমি Tia 🦜");

let authSeq = 0;
initAuth(async (u) => {
  const seq = ++authSeq;
  user = u;
  // Clear the previous account immediately: while the new progress
  // loads, nothing of the old user (chats, name, context) stays live.
  progress = null;
  progressOwner = "";
  resetLeagueState();
  resetBooks(); // previous account's private books leave the screen
  homeAnnouncements = null; homeAnnouncementsUid = ""; renderHomeAnnouncements();
  document.querySelectorAll(".name-overlay, .pw-overlay, .username-overlay")
    .forEach((el) => el.remove());
  resetAskChats();
  renderHeaderName();
  $("user-box").classList.toggle("hidden", !u);
  if (!u) {
    show("auth-view");
    return;
  }
  $("verify-box").classList.add("hidden");
  let rawProgress;
  try {
    rawProgress = await loadProgress(u.uid);
  } catch (err) {
    // Load failed (offline/rules): NEVER fall through to default
    // progress + persist, that would reset the account. Ask retry.
    if (seq !== authSeq) return;
    show("auth-view");
    authMsg("তোমার progress load হয়নি — internet check করে page refresh করো। তোমার data মুছেনি।");
    return;
  }
  if (seq !== authSeq || !user || user.uid !== u.uid) return; // stale load
  if (needsEmailVerification(u) && !isEstablishedProgress(rawProgress)) {
    // NEW password account not verified yet: gated until link clicked.
    // Established accounts from before verification existed are
    // grandfathered — gating them forced users into a different
    // Google account with empty progress (2026-12-26 incident).
    $("user-box").classList.add("hidden");
    show("auth-view");
    showVerifyBox(u.email);
    authMsg("আগে email verify করো — verification link তোমার email-এ পাঠানো হয়েছে।");
    return;
  }
  const loaded = sanitizeProgress(rawProgress);
  progress = loaded;
  progressOwner = u.uid;
  resetAskChats();
  // Only write back migrated shape when a doc already existed.
  // Persisting default progress for a null load creates/overwrites
  // an empty account before setup is even finished.
  if (rawProgress) persist();
  renderHeaderName();
  if (!progress.setupDone) {
    show("setup-view");
  } else {
    show("app-view");
    renderAll();
  }
  maybeAskName(u, () => maybeAskUsername(u, () => maybeOfferPassword(u)));
}, (err) => {
  // Redirect Google sign-in failed — show why, in Bengali.
  authMsg(friendlyError(err));
});
