import { WORDS, LEVELS } from "./data.js";
import {
  FIREBASE_MODE, initAuth, signUp, signIn, signInGoogle,
  resetPassword, signOutUser, loadProgress, saveProgress,
} from "./auth.js";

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
  // Speaking mic cues: soft two-blip up / one-blip down.
  micStart() { pluck(N.E6, { vol: 0.08, dur: 0.25 }); pluck(N.A6, { at: 0.09, vol: 0.08, dur: 0.35 }); },
  micStop() { pluck(N.A6, { vol: 0.07, dur: 0.25 }); pluck(N.E6, { at: 0.09, vol: 0.06, dur: 0.3 }); },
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

function mascotSvg() {
  // Tia redrawn cute/premium: soft round head, big glossy eyes with double
  // highlights, small rounded beak, rosy cheeks, tidy crest. Full body:
  // wings act as arms/hands, legs/feet step, kick and dance.
  return `
  <svg class="mascot-svg" viewBox="0 0 140 152" aria-hidden="true">
    <defs>
      <linearGradient id="tia-body" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#2fbf71"/><stop offset="1" stop-color="#159a52"/>
      </linearGradient>
      <linearGradient id="tia-wing" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#1fae62"/><stop offset="1" stop-color="#0e7a4a"/>
      </linearGradient>
      <linearGradient id="tia-beak" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffb340"/><stop offset="1" stop-color="#f58a1f"/>
      </linearGradient>
    </defs>
    <g class="mascot-whole">
      <g class="mascot-tail">
        <path d="M50 110c-9 8-15 18-18 30 8-1 15-5 20-12z" fill="#0e7a4a"/>
        <path d="M62 116c-4 10-6 20-5 30 7-3 12-9 14-17z" fill="#ef5d4f"/>
      </g>
      <g class="leg leg-left">
        <path d="M59 116v18" stroke="#e8830c" stroke-width="5.5" stroke-linecap="round"/>
        <path class="foot" d="M50 140h18M53 136l-3 4M59 136v5M65 136l3 4" stroke="#e8830c" stroke-width="4.2" stroke-linecap="round" fill="none"/>
      </g>
      <g class="leg leg-right">
        <path d="M81 116v18" stroke="#e8830c" stroke-width="5.5" stroke-linecap="round"/>
        <path class="foot" d="M72 140h18M75 136l-3 4M81 136v5M87 136l3 4" stroke="#e8830c" stroke-width="4.2" stroke-linecap="round" fill="none"/>
      </g>
      <g class="wing wing-left">
        <path d="M47 72c-15 2-26 16-26 34 4 5 10 6 15 2 8-6 13-19 14-31z" fill="url(#tia-wing)"/>
        <path d="M30 96c4 3 8 4 12 3M33 106c4 2 7 2 11 0" stroke="#0b6b40" stroke-width="3" stroke-linecap="round" fill="none" opacity=".55"/>
      </g>
      <g class="wing wing-right">
        <path d="M93 72c15 2 26 16 26 34-4 5-10 6-15 2-8-6-13-19-14-31z" fill="url(#tia-wing)"/>
        <path d="M110 96c-4 3-8 4-12 3M107 106c-4 2-7 2-11 0" stroke="#0b6b40" stroke-width="3" stroke-linecap="round" fill="none" opacity=".55"/>
      </g>
      <g class="mascot-torso">
        <ellipse cx="70" cy="93" rx="32" ry="35" fill="url(#tia-body)"/>
        <ellipse cx="70" cy="102" rx="20" ry="24" fill="#fff7ec"/>
        <ellipse cx="58" cy="76" rx="10" ry="6" fill="#ffffff" opacity=".18"/>
      </g>
      <g class="mascot-head">
        <path class="crest" d="M57 27c-4-11-1-20 8-25 0 9 3 15 8 19z" fill="#ef5d4f"/>
        <path class="crest" d="M71 22c1-11 8-18 18-19-4 8-5 15-3 21z" fill="#ffc53d"/>
        <path class="crest" d="M84 26c5-9 13-13 21-11-6 6-9 12-9 18z" fill="#2fbf71"/>
        <circle cx="70" cy="53" r="32" fill="url(#tia-body)"/>
        <ellipse cx="70" cy="64" rx="21" ry="19" fill="#fff7ec"/>
        <ellipse cx="56" cy="36" rx="12" ry="7" fill="#ffffff" opacity=".22"/>
        <g class="eyes">
          <circle cx="57" cy="50" r="9.5" fill="#ffffff"/>
          <circle cx="83" cy="50" r="9.5" fill="#ffffff"/>
          <circle class="pupil" cx="57" cy="51" r="5.6" fill="#241612"/>
          <circle class="pupil" cx="83" cy="51" r="5.6" fill="#241612"/>
          <circle cx="59" cy="48.6" r="2" fill="#ffffff"/>
          <circle cx="85" cy="48.6" r="2" fill="#ffffff"/>
          <circle cx="54.8" cy="53.6" r=".9" fill="#ffffff" opacity=".9"/>
          <circle cx="80.8" cy="53.6" r=".9" fill="#ffffff" opacity=".9"/>
          <path class="lid lid-left" d="M47.5 50a9.5 9.5 0 0 1 19 0z" fill="#1fae62"/>
          <path class="lid lid-right" d="M73.5 50a9.5 9.5 0 0 1 19 0z" fill="#1fae62"/>
        </g>
        <path class="beak" d="M62 60c2.4-3 13.6-3 16 0-1.4 5.6-4.4 8.8-8 8.8s-6.6-3.2-8-8.8z" fill="url(#tia-beak)"/>
        <path class="beak-low" d="M65.5 69.5c2.8 1.7 6.2 1.7 9 0-1 3.2-2.6 4.8-4.5 4.8s-3.5-1.6-4.5-4.8z" fill="#e8830c"/>
        <ellipse class="cheek" cx="44" cy="63" rx="6" ry="4.4" fill="#ff9d9d" opacity=".8"/>
        <ellipse class="cheek" cx="96" cy="63" rx="6" ry="4.4" fill="#ff9d9d" opacity=".8"/>
      </g>
    </g>
  </svg>`;
}

function mascotHtml(mood = "idle", bubble = "", sizeClass = "") {
  return `<div class="mascot mood-${mood} ${sizeClass}" role="button" tabindex="0" title="Tia-কে জিজ্ঞেস করো (Ask me)" aria-label="Tia-কে জিজ্ঞেস করো">
    ${bubble ? `<div class="mascot-bubble">${esc(bubble)}</div>` : ""}
    <div class="mascot-stage">${mascotSvg()}</div>
  </div>`;
}

function setMascot(containerId, mood, bubble, sizeClass = "") {
  const box = $(containerId);
  if (!box) return;
  box.innerHTML = mascotHtml(mood, bubble, sizeClass);
}

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];


// ---------- Ask Tia: AI inside the mascot ----------
// Clicking Tia (any mascot) or an "Ask me 💬" badge opens a chat panel.
// currentContext tracks what the user is looking at right now, so Tia
// knows which word a question is about. During an unanswered quiz/card
// question the secret part (article and/or meaning) is never sent to the
// server, and the server prompt also forbids revealing it: hints only.
let currentContext = { source: "home", answered: true, word: null };

function setContext(word, source, answered = true, questionType = "") {
  currentContext = { word: word || null, source, answered, questionType };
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
  }
  return payload;
}

function contextChipText() {
  const c = currentContext;
  if (!c.word) return "সাধারণ প্রশ্ন";
  const w = c.word;
  const showArticle = c.answered || c.questionType === "meaning";
  const showMeaning = c.answered || c.questionType === "article";
  return "এখন: " + (showArticle && w.article ? `${w.article} ` : "") + w.word +
    (showMeaning ? ` — ${w.meaning}` : "");
}

function updateAskChip() {
  const chip = $("ask-context-chip");
  if (!chip) return;
  chip.textContent = contextChipText();
  $("ask-hint").classList.toggle("hidden", !(currentContext.word && !currentContext.answered));
  const hasWord = !!currentContext.word;
  $("ask-example").disabled = !hasWord;
  $("ask-explain").disabled = !hasWord;
}

const askHistory = []; // {role: "user"|"model", text} for this panel session
let askPendingAction = "chat";
let askBusy = false;
const exampleCycle = {}; // wordId -> next cached example index to serve

function askBubble(role, text) {
  const box = $("ask-messages");
  const div = document.createElement("div");
  div.className = "ask-msg " + (role === "user" ? "ask-user" : "ask-tia");
  div.innerHTML = esc(text).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\n/g, "<br>");
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
  return div;
}

function openAskTia() {
  $("ask-overlay").classList.remove("hidden");
  document.body.classList.add("ask-open");
  updateAskChip();
  if (askHistory.length === 0) {
    const c = currentContext;
    askBubble("model", c.word
      ? `হ্যালো! আমি Tia 🦜 "${c.word.word}" নিয়ে কিছু জানতে চাইলে জিজ্ঞেস করো।`
      : "হ্যালো! আমি Tia 🦜 জার্মান শেখা নিয়ে যেকোনো প্রশ্ন করো।");
  }
  sfx.pop();
  setTimeout(() => $("ask-input").focus(), 60);
}

function closeAskTia() {
  $("ask-overlay").classList.add("hidden");
  document.body.classList.remove("ask-open");
}

const AI_DAILY_LIMIT = 30;
function aiCountToday() {
  try {
    const saved = JSON.parse(localStorage.getItem("dw-ai-count") || "null");
    return saved && saved.date === todayStr() ? saved.count : 0;
  } catch (e) { return 0; }
}
function bumpAiCount() {
  try {
    localStorage.setItem("dw-ai-count",
      JSON.stringify({ date: todayStr(), count: aiCountToday() + 1 }));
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
      askHistory.push({ role: "user", text: displayText }, { role: "model", text: cache[idx] });
      sfx.correct();
      return;
    }
  }

  if (aiCountToday() >= AI_DAILY_LIMIT) {
    askBubble("user", displayText);
    askBubble("model", `আজকের মতো আমার AI প্রশ্নের limit শেষ (${bn(AI_DAILY_LIMIT)}টা)। কাল আবার জিজ্ঞেস করো, কেমন? 🦜`);
    return;
  }

  askBusy = true;
  askBubble("user", displayText);
  const typing = askBubble("model", "Tia ভাবছে");
  typing.classList.add("ask-typing");
  $("ask-avatar").classList.add("thinking");
  if ($("game-mascot")) setMascot("game-mascot", "curious", "ভাবছি… 🤔");
  $("ask-send").disabled = true;

  try {
    const res = await fetch("/api/ai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action, message,
        context: contextPayload(),
        history: askHistory.slice(-6),
      }),
    });
    const data = await res.json().catch(() => ({}));
    typing.remove();
    if (res.ok && data.reply) {
      bumpAiCount();
      askBubble("model", data.reply);
      askHistory.push({ role: "user", text: displayText }, { role: "model", text: data.reply });
      if (action === "example" && w && currentContext.answered) {
        cacheExample(w.id, data.reply);
        exampleCycle[w.id] = cachedExamples(w.id).length; // next click: fresh one
      }
      sfx.correct();
      if ($("game-mascot")) setMascot("game-mascot", "happy", "এই নাও! 🦜");
    } else if (data.error === "ai_not_configured") {
      askBubble("model", "আমার AI এখনো চালু হয়নি 🦜 একটু পরেই আসছি — ততক্ষণ game খেলতে থাকো!");
    } else if (data.error === "quota" || data.error === "rate_limited") {
      askBubble("model", "আজ অনেক প্রশ্ন হয়ে গেছে, আমার একটু বিশ্রাম দরকার 😴 একটু পরে আবার জিজ্ঞেস করো।");
    } else {
      askBubble("model", "উফ, কিছু একটা গণ্ডগোল হলো। আবার চেষ্টা করো তো!");
    }
  } catch (e) {
    typing.remove();
    askBubble("model", "Internet-এ সমস্যা হচ্ছে মনে হয়। আবার চেষ্টা করো!");
  } finally {
    askBusy = false;
    $("ask-avatar").classList.remove("thinking");
    $("ask-send").disabled = false;
  }
}

function wireAskTia() {
  // Clicking any mascot opens Ask-Tia; badges too (event delegation,
  // mascots are re-rendered often).
  document.addEventListener("click", (e) => {
    if (e.target.closest(".mascot") || e.target.closest(".ask-badge")) openAskTia();
    const askWord = e.target.closest("[data-ask-word]");
    if (askWord) {
      const w = wordById(askWord.dataset.askWord);
      if (w) {
        setContext(w, askWord.dataset.askSource || "library", true);
        openAskTia();
      }
    }
  });
  $("ask-close").addEventListener("click", closeAskTia);
  $("ask-overlay").addEventListener("click", (e) => {
    if (e.target === $("ask-overlay")) closeAskTia();
  });
  document.addEventListener("keydown", (e) => {
    if ((e.key === "Enter" || e.key === " ") && e.target.classList &&
        e.target.classList.contains("mascot")) { e.preventDefault(); openAskTia(); }
    if (e.key === "Escape" && !$("ask-overlay").classList.contains("hidden")) closeAskTia();
  });
  $("ask-example").addEventListener("click", () =>
    askAi("example", "", "নতুন example দাও ✨"));
  $("ask-explain").addEventListener("click", () =>
    askAi("explain", "", "এই শব্দটা বুঝিয়ে দাও 📖"));
  $("ask-check").addEventListener("click", () => {
    askPendingAction = "check";
    $("ask-input").placeholder = currentContext.word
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
    setupDone: false, level: "A1", dailyTarget: 10,
    learned: [], weak: {}, today: null,
    streak: 0, lastActive: null, history: {},
  };
}

async function persist() {
  if (user && progress) await saveProgress(user.uid, progress);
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

// ---------- Today's set ----------
function ensureTodaySet() {
  const today = todayStr();
  if (progress.today && progress.today.date === today) return;
  const pool = WORDS.filter((w) => w.level === progress.level && !progress.learned.includes(w.id));
  progress.today = { date: today, ids: pool.slice(0, progress.dailyTarget).map((w) => w.id) };
  persist();
}

// ---------- Views + smooth tab transitions ----------
// The active pill in both navs (desktop .tabs, mobile .bottom-nav) is a
// sliding .tab-indicator element; pages fade/slide in direction-aware.
// Reduced-motion users get instant switches.
const TAB_ORDER = ["home", "practice", "speaking", "library", "progress", "settings"];
let currentTab = "home";
const reducedMotion = () =>
  !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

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
  el.classList.remove("page-enter-right", "page-enter-left", "view-enter", "content-swap");
  void el.offsetWidth; // restart the animation
  el.classList.add(cls);
  el.addEventListener("animationend", () => el.classList.remove(cls), { once: true });
}

// Single place that switches tabs: sliding pill + direction-aware page
// transition. Page DOM/state is untouched, so games/speaking survive.
function switchTab(name) {
  const dir = TAB_ORDER.indexOf(name) >= TAB_ORDER.indexOf(currentTab) ? "right" : "left";
  const changed = name !== currentTab;
  currentTab = name;
  document.querySelectorAll(".tab").forEach((t) =>
    t.classList.toggle("active", t.dataset.tab === name));
  document.querySelectorAll(".tab-page").forEach((p) =>
    p.classList.toggle("hidden", p.id !== "tab-" + name));
  positionIndicators(true);
  // Compact game chrome (hidden demo banner) only on the Practice tab.
  document.body.classList.toggle("game-active", name === "practice" && Boolean(activeGame));
  if (changed) animateIn($("tab-" + name), dir === "right" ? "page-enter-right" : "page-enter-left");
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

function show(viewId) {
  const already = !$(viewId).classList.contains("hidden");
  for (const id of ["auth-view", "setup-view", "app-view"]) {
    $(id).classList.toggle("hidden", id !== viewId);
  }
  if (!already) animateIn($(viewId), "view-enter");
  if (viewId === "app-view") {
    // Navs were display:none until now; place pills without sliding.
    requestAnimationFrame(() => positionIndicators(false));
  }
}

function articleChip(w) {
  return w.article ? `<span class="art ${w.article}">${w.article}</span> ` : "";
}

function renderHome() {
  ensureTodaySet();
  if (!$("tab-home").classList.contains("hidden")) setContext(null, "home", true);
  const dayIndex = Math.floor(Date.now() / 86400000);
  setMascot("home-mascot", "idle", HOME_LINES[dayIndex % HOME_LINES.length], "mascot-home");
  $("stat-streak").textContent = bn(progress.streak);
  $("stat-learned").textContent = bn(progress.learned.length);
  $("stat-weak").textContent = bn(Object.keys(progress.weak).length);

  // Premium home: greeting, streak pill, week circles, XP bars, featured.
  const hour = new Date().getHours();
  const greet = hour < 12 ? "Guten Morgen! ☀️" : hour < 18 ? "Hallo! 👋" : "Guten Abend! 🌙";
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
  const xp = progress.learned.length * 10;
  if ($("xp-total")) $("xp-total").textContent = `${bn(xp)} XP`;
  const maxCount = Math.max(1, ...last7.map((x) => x.count));
  if ($("xp-bars")) $("xp-bars").innerHTML = last7.map((x) => `
    <span class="xp-bar-wrap"><span class="xp-bar" style="height:${Math.max(12, Math.round((x.count / maxCount) * 100))}%"></span>
    <small>${dayNames[x.d.getDay()]}</small></span>`).join("");

  const ids = progress.today.ids;
  const doneCount = ids.filter((id) => progress.learned.includes(id)).length;
  $("today-title").textContent = `আজকের শব্দ (${progress.level})`;
  $("today-note").textContent = ids.length === 0
    ? "এই level-এর সব শব্দ শেখা শেষ! Practice tab-এ revision করো।"
    : `আজ ${bn(ids.length)}টা শব্দের মধ্যে ${bn(doneCount)}টা শেখা হয়েছে। প্রতিটা পড়ে "শিখেছি" চাপ দাও।`;
  if ($("featured-note")) $("featured-note").textContent = ids.length === 0
    ? "সব শেখা শেষ — revision practice করো"
    : `আজ ${bn(ids.length)}টা শব্দ · ${bn(doneCount)}টা শেখা হয়েছে · article + অর্থ card খেলো`;

  $("word-list").innerHTML = ids.map((id) => {
    const w = wordById(id);
    const done = progress.learned.includes(id);
    return `
    <article class="word-card">
      <div class="word-main">
        <div class="word-title">${articleChip(w)}${esc(w.word)}</div>
        <div class="word-meta">${esc(w.topic)}${w.plural ? ` · Plural: ${esc(w.plural)}` : ""}</div>
        <div class="word-meaning">${esc(w.meaning)}</div>
        <div class="word-example">
          <span class="de">${esc(w.example)}</span><br>
          <span class="bn">${esc(w.exampleBn)}</span>
        </div>
      </div>
      <button class="word-ask-btn" data-ask-word="${w.id}" data-ask-source="home" type="button">🦜 Tia-কে জিজ্ঞেস করো</button>
      <button class="learned-btn ${done ? "done" : ""}" data-learn="${w.id}">
        ${done ? "✓ শিখেছি" : "শিখেছি"}
      </button>
    </article>`;
  }).join("");

  document.querySelectorAll("[data-learn]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.dataset.learn;
      let justLearned = false;
      let streakAdvanced = false;
      if (progress.learned.includes(id)) {
        progress.learned = progress.learned.filter((x) => x !== id);
      } else {
        progress.learned.push(id);
        streakAdvanced = touchStreak();
        progress.history[todayStr()] = (progress.history[todayStr()] || 0) + 1;
        justLearned = true;
      }
      await persist();
      renderHome();
      renderProgress();
      if (justLearned) {
        const todayIds = progress.today ? progress.today.ids : [];
        const goalDone = todayIds.length > 0 &&
          todayIds.every((x) => progress.learned.includes(x));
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

function renderProgress() {
  const total = WORDS.filter((w) => w.level === progress.level).length;
  const pct = total ? Math.round((progress.learned.length / total) * 100) : 0;
  $("progress-summary").innerHTML = `
    <p class="progress-summary-line">Level <strong>${progress.level}</strong> · প্রতিদিন <strong>${bn(progress.dailyTarget)}টা</strong> শব্দ ·
    মোট শেখা <strong>${bn(progress.learned.length)}/${bn(total)}</strong> (${bn(pct)}%) ·
    Streak <strong>${bn(progress.streak)} দিন</strong> 🔥</p>
    <div class="progress-track progress-track-wide"><div class="progress-fill" style="width:${pct}%"></div></div>`;
  $("learned-list").innerHTML = progress.learned.length
    ? progress.learned.map((id) => { const w = wordById(id); return w ? `<span class="chip">${articleChip(w)}${esc(w.word)}</span>` : ""; }).join("")
    : `<span class="muted">এখনো কোনো শব্দ শেখা হয়নি।</span>`;
  const weakIds = Object.keys(progress.weak);
  $("weak-list").innerHTML = weakIds.length
    ? weakIds.map((id) => { const w = wordById(id); return w ? `<span class="chip weak">${articleChip(w)}${esc(w.word)} (${bn(progress.weak[id])} বার ভুল)</span>` : ""; }).join("")
    : `<span class="muted">কোনো weak শব্দ নেই। দারুণ!</span>`;
}

function validCustomTarget(value) {
  const n = Math.floor(Number(value));
  return Number.isFinite(n) && n >= 1 && n <= 100 ? n : null;
}

function renderSettings() {
  $("settings-levels").innerHTML = LEVELS.map((l) => `
    <button class="option ${progress.level === l.id ? "selected" : ""}" data-level="${l.id}" ${l.available ? "" : "disabled"}>
      ${l.label}${l.available ? "" : " (শীঘ্রই আসছে)"}
    </button>`).join("");
  document.querySelectorAll("#settings-targets .option").forEach((b) => {
    b.classList.toggle("selected", Number(b.dataset.target) === progress.dailyTarget);
  });
  const customInput = $("settings-custom-target");
  if (customInput && document.activeElement !== customInput) {
    customInput.value = [5, 10, 15, 20].includes(progress.dailyTarget) ? "" : progress.dailyTarget;
  }
  document.querySelectorAll("#settings-levels .option").forEach((b) => {
    b.addEventListener("click", async () => {
      progress.level = b.dataset.level;
      progress.today = null;
      await persist();
      renderAll();
    });
  });
}

function renderAll() {
  renderHome();
  renderProgress();
  renderSettings();
  renderLibrary();
}

// ---------- Library ----------
let libraryLevel = null; // null = level list, otherwise a level id like "A1"

function renderLibrary() {
  const box = $("library-content");
  if (!box) return;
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
      b.addEventListener("click", () => { libraryLevel = b.dataset.libraryLevel; renderLibrary(); }));
    animateIn(box, "content-swap");
    return;
  }

  const words = WORDS.filter((w) => w.level === libraryLevel);
  const topics = [...new Set(words.map((w) => w.topic))];
  const wordCard = (w) => `
    <article class="word-card">
      <div class="word-main">
        <div class="word-title">${articleChip(w)}${esc(w.word)}</div>
        <div class="word-meta">${esc(w.topic)}${w.plural ? ` · Plural: ${esc(w.plural)}` : ""}${
          progress && progress.learned.includes(w.id) ? ` · <span class="learned-badge">✓ শেখা হয়েছে</span>` : ""}</div>
        <div class="word-meaning">${esc(w.meaning)}</div>
        <div class="word-example">
          <span class="de">${esc(w.example)}</span><br>
          <span class="bn">${esc(w.exampleBn)}</span>
        </div>
        <button class="word-ask-btn" data-ask-word="${w.id}" data-ask-source="library" type="button">🦜 Tia-কে জিজ্ঞেস করো</button>
      </div>
    </article>`;
  box.innerHTML = `
    <button class="btn btn-ghost library-back" id="library-back">← সব level</button>
    <div class="section-head">
      <h2>${esc(libraryLevel)} — মোট ${bn(words.length)}টা শব্দ</h2>
    </div>
    ${words.length === 0
      ? `<p class="muted">এই level-এর শব্দ শীঘ্রই আসছে।</p>`
      : topics.map((t) => {
          const inTopic = words.filter((w) => w.topic === t);
          return `<h3 class="library-topic">${esc(t)} <span class="muted">(${bn(inTopic.length)}টা)</span></h3>
                  <div class="word-list">${inTopic.map(wordCard).join("")}</div>`;
        }).join("")}`;
  $("library-back").addEventListener("click", () => { libraryLevel = null; renderLibrary(); });
  animateIn(box, "content-swap");
}

function openLibrary() {
  if (!user || !progress) return;
  setContext(null, "library", true);
  show("app-view");
  switchTab("library");
  renderLibrary();
}

// ---------- Practice games ----------
function practicePool() {
  ensureTodaySet();
  const ids = [...new Set([...progress.today.ids, ...progress.learned])];
  return ids.map(wordById).filter(Boolean);
}

async function recordAnswer(word, correct) {
  if (correct) {
    if (progress.weak[word.id]) {
      progress.weak[word.id] -= 1;
      if (progress.weak[word.id] <= 0) delete progress.weak[word.id];
    }
  } else {
    progress.weak[word.id] = (progress.weak[word.id] || 0) + 1;
  }
  touchStreak();
  await persist();
  $("stat-weak").textContent = bn(Object.keys(progress.weak).length);
  renderProgress();
}

let lastGameProgress = 0;

function gameShell(title, bodyHtml) {
  $("game-area").innerHTML = `<div class="game-box${reducedMotion() ? "" : " game-enter"}"><span class="game-label">${title}</span>${bodyHtml}</div>`;
  // Animate the progress bar from where the last question left it,
  // instead of snapping (the element is re-created each question).
  const fill = $("game-area").querySelector(".progress-fill[data-progress]");
  if (fill) {
    const target = Number(fill.dataset.progress) || 0;
    fill.style.width = `${lastGameProgress}%`;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      fill.style.width = `${target}%`;
    }));
    lastGameProgress = target;
  }
}

function gameMascotRow(mood = "idle", bubble = "") {
  return `<div class="mascot-row-wrap">
    <div class="mascot-row" id="game-mascot">${mascotHtml(mood, bubble, "mascot-game")}</div>
    <button class="ask-badge" type="button">Ask me 💬</button>
  </div>`;
}

// One-screen stage: main column (progress, card, options, actions) with
// Tia in a side column beside the card (small corner column on mobile).
function gameStage(mood, bubble, mainHtml) {
  return `<div class="game-stage">
    <div class="game-main">${mainHtml}</div>
    <aside class="game-side">${gameMascotRow(mood, bubble)}</aside>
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

function startQuiz(kind) {
  let pool;
  if (kind === "article") pool = practicePool().filter((w) => w.type === "noun");
  else if (kind === "weak") pool = Object.keys(progress.weak).map(wordById).filter(Boolean);
  else pool = practicePool();

  if (pool.length === 0) {
    gameShell("Practice", `<p class="muted">${kind === "weak"
      ? "কোনো weak শব্দ নেই। আগে অন্য game খেলো, ভুল হলে এখানে জমা হবে।"
      : "আগে আজকের শব্দগুলো পড়ো, তারপর practice করো।"}</p>`);
    return;
  }

  lastGameProgress = 0;
  const questions = shuffle(pool).slice(0, 20);
  let i = 0, score = 0;
  const results = [];
  const titles = {
    article: "Article card — article আর অর্থ বেছে নাও",
    meaning: "অর্থ game",
    weak: "Weak শব্দ revision",
  };

  function resultScreen() {
    setContext(null, kind, true);
    const wrong = results.filter((r) => !r.correct);
    const right = results.filter((r) => r.correct);
    const row = (r) => `
      <li class="result-row ${r.correct ? "ok" : "bad"}">
        <span class="result-mark">${r.correct ? "✓" : "✗"}</span>
        <span class="result-word">${articleChip(r.w)}${esc(r.w.word)} <small>(${esc(r.w.meaning)})</small></span>
        <span class="result-detail">${r.correct
          ? `ঠিক উত্তর: ${esc(r.rightAnswer)}`
          : `তুমি দিয়েছিলে: ${esc(r.given)} · ঠিক উত্তর: ${esc(r.rightAnswer)}`}</span>
      </li>`;
    const goodScore = questions.length > 0 && score / questions.length >= 0.6;
    gameShell(titles[kind], gameStage(goodScore ? "celebrate" : "sad",
        goodScore ? "হুররে! 🎉" : "কোনো ব্যাপার না, আবার চেষ্টা করো!", `
      <div class="progress-track"><div class="progress-fill" data-progress="100" style="width:100%"></div></div>
      <p class="game-question">Lesson complete! 🎉</p>
      <div class="result-tiles">
        <div class="result-tile"><span class="tile-icon">⭐</span><strong>${bn(score * 10)} XP</strong><small>XP পেয়েছো</small></div>
        <div class="result-tile"><span class="tile-icon">🎯</span><strong>${bn(questions.length ? Math.round((score / questions.length) * 100) : 0)}%</strong><small>ঠিক উত্তর (${bn(score)}/${bn(questions.length)})</small></div>
        <div class="result-tile"><span class="tile-icon">🔥</span><strong>${bn(progress.streak)}</strong><small>দিনের streak</small></div>
      </div>
      <p class="muted">${score === questions.length ? "সব ঠিক! অসাধারণ 🎉" : "ভুলগুলো weak list-এ গেছে, পরে আবার revision হবে।"}</p>
      ${wrong.length ? `<h3 class="result-head bad">✗ যেগুলো ভুল হয়েছে (${bn(wrong.length)}টা)</h3><ul class="result-list">${wrong.map(row).join("")}</ul>` : ""}
      ${right.length ? `<h3 class="result-head ok">✓ যেগুলো ঠিক হয়েছে (${bn(right.length)}টা)</h3><ul class="result-list">${right.map(row).join("")}</ul>` : ""}
      <button class="btn btn-primary" id="game-again">আবার খেলো</button>`));
    if (goodScore) { sfx.fanfare(); setTimeout(() => sfx.hurray(), 650); }
    else sfx.wrong();
    $("game-again").addEventListener("click", () => startQuiz(kind));
  }

  // Combined card (article game + weak nouns): word only on the card,
  // pick article AND meaning below, check, then flip the card for details.
  function combinedCard(w) {
    setContext(w, kind, false, "combined");
    const wrongMeanings = shuffle(
      [...new Map(WORDS.filter((x) => x.id !== w.id && x.meaning !== w.meaning)
        .map((x) => [x.meaning, x])).values()]
    ).slice(0, 3);
    const meaningOptions = shuffle([w, ...wrongMeanings]);
    let selArticle = null, selMeaning = null, answered = false;

    gameShell(titles[kind], gameStage("idle",
      i === 0 ? "article আর অর্থ — দুইটাই বেছে নাও!" : "", `
      <div class="game-progress">কার্ড ${bn(i + 1)}/${bn(questions.length)} · Score ${bn(score)}</div>
      <div class="progress-track"><div class="progress-fill" data-progress="${Math.round((i / questions.length) * 100)}" style="width:${Math.round((i / questions.length) * 100)}%"></div></div>
      <div class="flashcard combined-card" id="combined-card" role="button" tabindex="0"
           aria-label="উত্তর দেওয়ার পর কার্ড উল্টে details দেখো">
        <div class="flash-inner">
          <div class="flash-face flash-front-face">
            <span class="question-label">Article + অর্থ</span>
            <div class="flash-word">${esc(w.word)}</div>
            <div class="flash-hint" id="combined-hint">নিচে article আর অর্থ বেছে নাও</div>
          </div>
          <div class="flash-face flash-back-face">
            <div class="flash-word">${articleChip(w)}${esc(w.word)}</div>
            <div class="flash-meaning">${esc(w.meaning)}</div>
            ${w.plural ? `<div class="muted">Plural: ${esc(w.plural)}</div>` : ""}
            <div class="flash-example">
              <span class="de">${esc(w.example)}</span><br>
              <span class="bn">${esc(w.exampleBn)}</span>
            </div>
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
      $("combined-check").disabled = !(selArticle && selMeaning);
    };
    document.querySelectorAll("[data-article]").forEach((btn) =>
      btn.addEventListener("click", () => {
        if (answered) return;
        selArticle = btn.dataset.article;
        document.querySelectorAll("[data-article]").forEach((b) =>
          b.classList.toggle("selected", b === btn));
        sfx.select(); syncCheck();
      }));
    document.querySelectorAll("[data-meaning]").forEach((btn) =>
      btn.addEventListener("click", () => {
        if (answered) return;
        selMeaning = btn.dataset.meaning;
        document.querySelectorAll("[data-meaning]").forEach((b) =>
          b.classList.toggle("selected", b === btn));
        sfx.select(); syncCheck();
      }));

    const flipCard = () => {
      if (!answered) {
        setMascot("game-mascot", "curious", "আগে উত্তর দাও, তারপর কার্ড উল্টাবে! 🦜");
        return;
      }
      sfx.flip();
      $("combined-card").classList.toggle("flipped");
    };
    $("combined-card").addEventListener("click", flipCard);
    $("combined-card").addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flipCard(); }
    });

    $("combined-check").addEventListener("click", async () => {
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
      document.querySelectorAll("[data-article]").forEach((b) => {
        b.disabled = true;
        b.classList.remove("selected");
        if (b.dataset.article === w.article) b.classList.add("correct");
        else if (b.dataset.article === selArticle) b.classList.add("wrong");
      });
      document.querySelectorAll("[data-meaning]").forEach((b) => {
        b.disabled = true;
        b.classList.remove("selected");
        if (b.dataset.meaning === w.meaning) b.classList.add("correct");
        else if (b.dataset.meaning === selMeaning) b.classList.add("wrong");
      });
      $("game-feedback").innerHTML = correct
        ? "✓ Correct! +১০ XP — কার্ডে click করে details দেখো ↻"
        : `✗ ${!articleOk && !meaningOk ? "article আর অর্থ দুইটাই ভুল।"
            : !articleOk ? "article টা ভুল হয়েছে।" : "অর্থটা ভুল হয়েছে।"}
           ঠিক উত্তর: ${articleChip(w)}${esc(w.word)} — ${esc(w.meaning)}।
           কার্ডে click করে details দেখো ↻`;
      $("combined-hint").textContent = "কার্ডে click করে details দেখো ↻";
      if (correct) { sfx.correct(); setMascot("game-mascot", "happy", pick(MASCOT_PRAISE)); }
      else { sfx.wrong(); setMascot("game-mascot", "sad", pick(MASCOT_COMFORT)); }
      await recordAnswer(w, correct);
      $("combined-check").classList.add("hidden");
      $("combined-next").classList.remove("hidden");
      $("combined-next").focus();
    });

    $("combined-next").addEventListener("click", () => { i += 1; next(); });
  }

  // Single-question card (meaning game + weak non-nouns), as before.
  function meaningCard(w) {
    setContext(w, kind, false, "meaning");
    const wrong = shuffle(WORDS.filter((x) => x.id !== w.id && x.meaning !== w.meaning)).slice(0, 3);
    const options = shuffle([w, ...wrong]);
    gameShell(titles[kind], gameStage("idle",
      i === 0 ? "শুরু করো, তুমি পারবে!" : "", `
      <div class="game-progress">প্রশ্ন ${bn(i + 1)}/${bn(questions.length)} · Score ${bn(score)}</div>
      <div class="progress-track"><div class="progress-fill" data-progress="${Math.round((i / questions.length) * 100)}" style="width:${Math.round((i / questions.length) * 100)}%"></div></div>
      <span class="question-label">Translate the word</span>
      <div class="game-question">${articleChip(w)}${esc(w.word)}</div>
      <div class="game-hint">এর বাংলা অর্থ কোনটা?</div>
      <div class="answer-list">${options.map((o, idx) =>
        `<button class="answer-btn answer-option" data-answer="${esc(o.meaning)}"><span class="option-num">${bn(idx + 1)}</span><span>${esc(o.meaning)}</span></button>`).join("")}</div>
      <div class="game-feedback" id="game-feedback"></div>`));

    document.querySelectorAll(".answer-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const correct = btn.dataset.answer === w.meaning;
        setContext(w, kind, true, "meaning");
        document.querySelectorAll(".answer-btn").forEach((b) => {
          b.disabled = true;
          if (b.dataset.answer === w.meaning) b.classList.add("correct");
        });
        if (!correct) btn.classList.add("wrong");
        if (correct) score += 1;
        results.push({
          w, correct,
          given: btn.dataset.answer,
          rightAnswer: w.meaning,
        });
        $("game-feedback").textContent = correct
          ? "✓ Correct! +১০ XP"
          : `✗ ভুল। ঠিক উত্তর: ${w.meaning}`;
        if (correct) { sfx.correct(); setMascot("game-mascot", "happy", pick(MASCOT_PRAISE)); }
        else { sfx.wrong(); setMascot("game-mascot", "sad", pick(MASCOT_COMFORT)); }
        await recordAnswer(w, correct);
        i += 1;
        setTimeout(next, correct ? 700 : 1600);
      });
    });
  }

  function next() {
    if (i >= questions.length) { resultScreen(); return; }
    const w = questions[i];
    if (kind === "article" || (kind === "weak" && w.type === "noun")) combinedCard(w);
    else meaningCard(w);
  }
  next();
}


function startFlashcards() {
  const pool = practicePool();
  if (pool.length === 0) {
    gameShell("Flashcard", `<p class="muted">আগে আজকের শব্দগুলো পড়ো, তারপর flashcard খেলো।</p>`);
    return;
  }
  lastGameProgress = 0;
  const cards = shuffle(pool);
  let i = 0;

  function next() {
    if (i >= cards.length) {
      setContext(null, "flashcard", true);
      gameShell("Flashcard", gameStage("celebrate", "হুররে! 🎉", `
        <div class="progress-track"><div class="progress-fill" data-progress="100" style="width:100%"></div></div>
        <p class="game-question">শেষ! 🎉</p>
        <button class="btn btn-primary" id="game-again">আবার শুরু করো</button>`));
      sfx.fanfare(); setTimeout(() => sfx.hurray(), 650);
      $("game-again").addEventListener("click", startFlashcards);
      return;
    }
    const w = cards[i];
    setContext(w, "flashcard", false, "flashcard");
    gameShell("Flashcard", gameStage("idle",
      i === 0 ? "কার্ডটা উল্টে দেখো!" : "", `
      <div class="game-progress">কার্ড ${bn(i + 1)}/${bn(cards.length)}</div>
      <div class="progress-track"><div class="progress-fill" data-progress="${Math.round((i / cards.length) * 100)}" style="width:${Math.round((i / cards.length) * 100)}%"></div></div>
      <div class="flashcard" id="flashcard" role="button" tabindex="0" aria-label="কার্ড উল্টে অর্থ দেখো">
        <div class="flash-inner">
          <div class="flash-face flash-front-face">
            <span class="question-label">Flashcard</span>
            <div class="flash-word">${articleChip(w)}${esc(w.word)}</div>
            <div class="flash-hint">অর্থ দেখতে কার্ডে click করো ↻</div>
          </div>
          <div class="flash-face flash-back-face">
            <div class="flash-meaning">${esc(w.meaning)}</div>
            ${w.plural ? `<div class="muted">Plural: ${esc(w.plural)}</div>` : ""}
            <div class="flash-example">
              <span class="de">${esc(w.example)}</span><br>
              <span class="bn">${esc(w.exampleBn)}</span>
            </div>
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
      const card = $("flashcard");
      card.classList.toggle("flipped");
      $("flash-actions").classList.remove("hidden");
      if (card.classList.contains("flipped")) {
        setContext(w, "flashcard", true, "flashcard");
        setMascot("game-mascot", "curious", "বাহ! অর্থটা দেখো 👀");
      } else {
        setContext(w, "flashcard", false, "flashcard");
        setMascot("game-mascot", "idle", "");
      }
    };
    $("flashcard").addEventListener("click", flip);
    $("flashcard").addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); }
    });
    $("flash-know").addEventListener("click", async () => {
      setContext(w, "flashcard", true, "flashcard");
      sfx.correct(); setMascot("game-mascot", "happy", pick(MASCOT_PRAISE));
      await recordAnswer(w, true); i += 1; setTimeout(next, 650);
    });
    $("flash-dont").addEventListener("click", async () => {
      setContext(w, "flashcard", true, "flashcard");
      sfx.wrong(); setMascot("game-mascot", "sad", pick(MASCOT_COMFORT));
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
    "auth/weak-password": "Password কমপক্ষে ৬ অক্ষরের হতে হবে।",
    "auth/user-not-found": "এই email-এ কোনো account নেই। আগে account খোলো।",
    "auth/wrong-password": "Password ভুল। আবার চেষ্টা করো, বা reset করো।",
    "auth/invalid-credential": "Email বা password ভুল। আবার চেষ্টা করো।",
    "auth/too-many-requests": "অনেকবার চেষ্টা হয়েছে। একটু পরে আবার চেষ্টা করো।",
    "auth/popup-closed-by-user": "Google login-এর window বন্ধ হয়ে গেছে। আবার চেষ্টা করো।",
  };
  return map[code] || (err && err.message) || "কিছু একটা ভুল হয়েছে। আবার চেষ্টা করো।";
}

function wireAuth() {
  const email = () => $("auth-email").value;
  const password = () => $("auth-password").value;
  $("login-btn").addEventListener("click", async () => {
    try { await signIn(email(), password()); } catch (e) { authMsg(friendlyError(e)); }
  });
  $("signup-btn").addEventListener("click", async () => {
    try { await signUp(email(), password()); } catch (e) { authMsg(friendlyError(e)); }
  });
  $("google-btn").addEventListener("click", async () => {
    try { await signInGoogle(); } catch (e) { authMsg(friendlyError(e)); }
  });
  $("forgot-btn").addEventListener("click", async () => {
    try { authMsg(await resetPassword(email()), true); } catch (e) { authMsg(friendlyError(e)); }
  });
  $("logout-btn").addEventListener("click", () => signOutUser());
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
    progress.dailyTarget = setupChoice.dailyTarget;
    progress.setupDone = true;
    progress.today = null;
    await persist();
    show("app-view");
    renderAll();
  });
}

// ---------- Tabs & settings ----------
function wireApp() {
  document.querySelectorAll(".tab").forEach((tab) => {
    tab.addEventListener("click", () => {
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
    document.querySelector('[data-tab="practice"]').click();
    startGame("article");
  });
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
  document.querySelectorAll("#settings-targets .option").forEach((b) => {
    b.addEventListener("click", async () => {
      progress.dailyTarget = Number(b.dataset.target);
      await persist();
      renderSettings();
      renderProgress();
    });
  });
  $("settings-custom-target-btn").addEventListener("click", async () => {
    const n = validCustomTarget($("settings-custom-target").value);
    if (!n) { $("settings-custom-target").focus(); return; }
    progress.dailyTarget = n;
    await persist();
    renderSettings();
    renderProgress();
  });
  $("library-btn").addEventListener("click", openLibrary);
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

// ---------- AI Speaking: talk with Tia in German ----------
// Pronunciation rule: Tia speaks with native-quality Gemini TTS (/api/tts).
// Only if that fails do we fall back to a real German (de-*) browser voice —
// never an English voice reading German. Audio is cached per text so replay
// and slow replay never spend TTS quota again.
let speakTopic = "";
let speakHistory = [];
let speakBusy = false;
let speakLang = "de-DE";
let lastTiaGerman = "";
let recognition = null;
let listening = false;
const ttsCache = new Map(); // german text -> object URL of WAV blob
const ttsPending = new Map(); // german text -> Promise<object URL|null>
let ttsAudio = null; // currently playing HTMLAudioElement
let ttsQuotaNoticeShown = false;
const TTS_DAILY_LIMIT = 30;

function ttsCountToday() {
  try {
    const raw = JSON.parse(localStorage.getItem("dw-tts-count") || "{}");
    return raw.date === todayStr() ? Number(raw.count) || 0 : 0;
  } catch (e) { return 0; }
}
function bumpTtsCount() {
  try {
    localStorage.setItem("dw-tts-count",
      JSON.stringify({ date: todayStr(), count: ttsCountToday() + 1 }));
  } catch (e) {}
}
function ttsQuotaDoneToday() {
  try { return localStorage.getItem("dw-tts-quota-date") === todayStr(); }
  catch (e) { return false; }
}
function markTtsQuotaDone() {
  try { localStorage.setItem("dw-tts-quota-date", todayStr()); } catch (e) {}
}

function germanVoices() {
  if (!("speechSynthesis" in window)) return [];
  return speechSynthesis.getVoices().filter((v) => /^de([-_]|$)/i.test(v.lang || ""));
}
function pickGermanVoice() {
  const voices = germanVoices();
  if (!voices.length) return null;
  let saved = null;
  try { saved = localStorage.getItem("dw-de-voice"); } catch (e) {}
  if (saved) {
    const match = voices.find((v) => v.voiceURI === saved || v.name === saved);
    if (match) return match;
  }
  const prefer = [/google deutsch/i, /katja/i, /conrad/i, /stefan/i, /hedda/i, /de[-_]DE/i];
  for (const re of prefer) {
    const v = voices.find((x) => re.test(x.name) || re.test(x.lang));
    if (v) return v;
  }
  return voices[0];
}
function refreshVoiceUi() {
  // AI native voice is primary now; only warn about missing mic support.
  const notes = [];
  if (!(window.SpeechRecognition || window.webkitSpeechRecognition)) {
    notes.push("🎙️ এই browser-এ microphone দিয়ে বলার সুবিধা নেই (Firefox-এ সাধারণত থাকে না)। Chrome/Edge-এ মুখে বলতে পারবে; এখানে লিখে পাঠাও।");
  }
  const note = $("speak-voice-note");
  if (note) {
    note.innerHTML = notes.map(esc).join("<br>");
    note.classList.toggle("hidden", notes.length === 0);
  }
  const mic = $("speak-mic");
  if (mic && !(window.SpeechRecognition || window.webkitSpeechRecognition)) mic.disabled = true;
}
function stopTiaVoice() {
  if (ttsAudio) { try { ttsAudio.pause(); } catch (e) {} ttsAudio = null; }
  if ("speechSynthesis" in window) speechSynthesis.cancel();
}
function speakGermanFallback(germanOnly, rate) {
  // Last resort only: a real German browser voice, never English-accented.
  const voice = pickGermanVoice();
  if (!voice || !("speechSynthesis" in window)) return false;
  speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(germanOnly);
  utter.voice = voice;
  utter.lang = "de-DE";
  utter.rate = rate;
  utter.pitch = 1;
  speechSynthesis.speak(utter);
  return true;
}
async function fetchTtsAudio(germanOnly) {
  if (ttsCache.has(germanOnly)) return ttsCache.get(germanOnly);
  if (ttsPending.has(germanOnly)) return ttsPending.get(germanOnly);
  if (ttsQuotaDoneToday() || ttsCountToday() >= TTS_DAILY_LIMIT) {
    const err = new Error("quota"); err.code = "quota"; throw err;
  }
  const promise = (async () => {
    const res = await fetch("/api/tts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: germanOnly.slice(0, 300) }),
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      const err = new Error(data.error || "tts_error");
      err.code = data.error || "tts_error";
      if (err.code === "quota" || err.code === "rate_limited") markTtsQuotaDone();
      throw err;
    }
    const blob = await res.blob();
    if (!blob.size) throw new Error("tts_error");
    bumpTtsCount();
    const url = URL.createObjectURL(blob);
    ttsCache.set(germanOnly, url);
    return url;
  })();
  ttsPending.set(germanOnly, promise);
  try { return await promise; } finally { ttsPending.delete(germanOnly); }
}
async function speakGerman(text, rate = 0.9, btn = null) {
  // Only the German lines are spoken (Bengali explanations stay text).
  const germanOnly = String(text || "").split("\n")
    .filter((line) => !/[\u0980-\u09FF]/.test(line)).join(" ").trim();
  if (!germanOnly) return false;
  stopTiaVoice();
  const slow = rate < 0.85;
  const originalLabel = btn ? btn.textContent : "";
  if (btn) { btn.disabled = true; btn.textContent = "⏳ voice তৈরি হচ্ছে…"; }
  else speakStatus("Tia-র voice তৈরি হচ্ছে… 🔊");
  try {
    const url = await fetchTtsAudio(germanOnly);
    const audio = new Audio(url);
    audio.playbackRate = slow ? 0.8 : 1; // slow replay reuses cached audio
    if ("preservesPitch" in audio) audio.preservesPitch = true;
    ttsAudio = audio;
    await audio.play();
    if (!btn) speakStatus("");
    return true;
  } catch (e) {
    if (!btn) speakStatus("");
    if (e && (e.code === "quota" || e.code === "rate_limited")) {
      if (!ttsQuotaNoticeShown) {
        ttsQuotaNoticeShown = true;
        speakStatus("আজকের voice limit শেষ, text-এ চলবে। কাল আবার native voice শুনবে 🦜");
      }
    }
    // API/quota failure: strict German browser voice or silence + notice.
    const played = speakGermanFallback(germanOnly, slow ? 0.72 : 0.9);
    if (!played && !(e && (e.code === "quota" || e.code === "rate_limited"))) {
      speakStatus("🔇 Voice এখন শোনা যাচ্ছে না, text-এ conversation চলবে।");
    }
    return played;
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = originalLabel; }
  }
}

function speakBubble(role, text) {
  const box = $("speak-messages");
  const div = document.createElement("div");
  div.className = "speak-msg " + (role === "user" ? "speak-user" : "speak-tia");
  div.textContent = text;
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
  return div;
}
function speakStatus(text) { $("speak-status").textContent = text || ""; }

async function speakApi(action, message) {
  if (speakBusy) return null;
  if (aiCountToday() >= AI_DAILY_LIMIT) {
    speakBubble("model", `আজকের মতো আমার AI limit শেষ (${bn(AI_DAILY_LIMIT)}টা)। কাল আবার কথা বলবো, কেমন? 🦜`);
    return null;
  }
  speakBusy = true;
  speakStatus("Tia ভাবছে… 🤔");
  setMascot("speaking-mascot", "curious", "ভাবছি… 🤔");
  try {
    const res = await fetch("/api/ai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action, message,
        context: {
          source: "speaking", topic: speakTopic,
          level: (progress && progress.level) || "A1", answered: true,
        },
        history: speakHistory.slice(-16),
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.reply) {
      bumpAiCount();
      return data.reply;
    }
    if (data.error === "ai_not_configured") {
      speakBubble("model", "আমার AI এখনো চালু হয়নি 🦜 একটু পরেই আসছি!");
    } else if (data.error === "quota" || data.error === "rate_limited") {
      speakBubble("model", "আজ অনেক কথা হয়ে গেছে, আমার একটু বিশ্রাম দরকার 😴 একটু পরে আবার বলো।");
    } else {
      speakBubble("model", "উফ, কিছু একটা গণ্ডগোল হলো। আবার চেষ্টা করো তো!");
    }
    return null;
  } catch (e) {
    speakBubble("model", "Internet-এ সমস্যা হচ্ছে মনে হয়। আবার চেষ্টা করো!");
    return null;
  } finally {
    speakBusy = false;
    speakStatus("");
  }
}

function showTiaReply(reply) {
  const parts = String(reply).split(/\n---\n/);
  const main = parts[0].trim();
  const correction = parts.slice(1).join("\n").trim();
  const bubble = speakBubble("model", main);
  lastTiaGerman = main;
  const replay = document.createElement("button");
  replay.type = "button";
  replay.className = "speak-replay";
  replay.textContent = "🔊 আবার শোনো";
  replay.addEventListener("click", () => speakGerman(main, 0.9, replay));
  bubble.appendChild(document.createElement("br"));
  bubble.appendChild(replay);
  if (correction) {
    const div = document.createElement("div");
    div.className = "speak-correction";
    div.textContent = correction;
    $("speak-messages").appendChild(div);
    $("speak-messages").scrollTop = $("speak-messages").scrollHeight;
  }
  setMascot("speaking-mascot", "happy", "এবার তুমি বলো! 🎙️");
  speakGerman(main);
}

async function speakSend(text) {
  const clean = String(text || "").trim();
  if (!clean || speakBusy) return;
  speakBubble("user", clean);
  $("speak-input").value = "";
  const reply = await speakApi("speaking", clean);
  speakHistory.push({ role: "user", text: clean });
  if (reply) {
    speakHistory.push({ role: "model", text: reply });
    showTiaReply(reply);
  }
}

async function speakStart() {
  const typed = $("speak-topic-input").value.trim();
  const chip = document.querySelector("#speak-topics .topic-chip.selected");
  speakTopic = typed || (chip ? chip.dataset.topic : "নিজের পরিচয় (sich vorstellen)");
  speakHistory = [];
  $("speak-messages").innerHTML = "";
  $("speak-input-area").classList.remove("hidden");
  $("speak-end").classList.remove("hidden");
  $("speak-start").textContent = "↻ নতুন করে শুরু করো";
  speakBubble("model", `Topic: ${speakTopic} — Tia জার্মানে শুরু করছে…`);
  const reply = await speakApi("speaking", "");
  if (reply) {
    speakHistory.push({ role: "model", text: reply });
    showTiaReply(reply);
  }
}

async function speakEnd() {
  if (speakBusy || speakHistory.length === 0) return;
  stopTiaVoice();
  const reply = await speakApi("speaking-summary", "");
  if (reply) {
    const div = document.createElement("div");
    div.className = "speak-summary";
    div.textContent = reply;
    $("speak-messages").appendChild(div);
    $("speak-messages").scrollTop = $("speak-messages").scrollHeight;
    setMascot("speaking-mascot", "celebrate", "দারুণ practice হলো! 🎉");
    sfx.fanfare();
  }
  $("speak-input-area").classList.add("hidden");
  $("speak-end").classList.add("hidden");
  $("speak-start").textContent = "🎙️ আবার কথা শুরু করো";
}

function toggleMic() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { refreshVoiceUi(); return; }
  if (listening && recognition) { sfx.micStop(); recognition.stop(); return; }
  recognition = new SR();
  recognition.lang = speakLang;
  recognition.interimResults = true;
  recognition.continuous = false;
  recognition.onresult = (e) => {
    let transcript = "";
    for (const result of e.results) transcript += result[0].transcript;
    $("speak-input").value = transcript;
  };
  recognition.onerror = (e) => {
    const messages = {
      "not-allowed": "Microphone-এর অনুমতি দেওয়া হয়নি। Browser-এর address bar থেকে mic allow করো, তারপর আবার চেষ্টা করো।",
      "service-not-allowed": "Microphone-এর অনুমতি দেওয়া হয়নি। Browser settings থেকে mic allow করো।",
      "no-speech": "কিছু শোনা যায়নি। আবার mic চেপে একটু জোরে বলো।",
      "audio-capture": "Microphone পাওয়া যাচ্ছে না। Mic ঠিকমতো লাগানো আছে কিনা দেখো।",
      "network": "Internet-এ সমস্যা হচ্ছে, voice চেনা যাচ্ছে না। লিখে পাঠাতে পারো।",
    };
    speakStatus(messages[e.error] || "Voice চেনা যায়নি। আবার চেষ্টা করো, অথবা লিখে পাঠাও।");
  };
  recognition.onend = () => {
    listening = false;
    $("speak-mic").classList.remove("listening");
    $("speak-mic").textContent = "🎙️";
    if ($("speak-input").value.trim()) speakStatus("শুনেছি! ঠিক থাকলে পাঠাও চাপ দাও, চাইলে বদলেও নিতে পারো।");
  };
  try {
    recognition.start();
    sfx.micStart();
    listening = true;
    $("speak-mic").classList.add("listening");
    $("speak-mic").textContent = "⏹️";
    speakStatus(speakLang === "de-DE" ? "শুনছি… জার্মানে বলো 🇩🇪" : "শুনছি… বাংলায় বলো 🇧🇩");
  } catch (e) {
    speakStatus("Microphone শুরু করা যায়নি। আবার চেষ্টা করো, অথবা লিখে পাঠাও।");
  }
}

function wireSpeaking() {
  setMascot("speaking-mascot", "idle", "Hallo! কথা বলবে? 🎙️");
  refreshVoiceUi();
  if ("speechSynthesis" in window) {
    speechSynthesis.onvoiceschanged = () => {}; // fallback voices load async
    speechSynthesis.getVoices();
  }
  document.querySelectorAll("#speak-topics .topic-chip").forEach((chip) =>
    chip.addEventListener("click", () => {
      document.querySelectorAll("#speak-topics .topic-chip").forEach((c) =>
        c.classList.toggle("selected", c === chip));
      $("speak-topic-input").value = "";
      sfx.click();
    }));
  $("speak-start").addEventListener("click", speakStart);
  $("speak-end").addEventListener("click", speakEnd);
  $("speak-send").addEventListener("click", () => speakSend($("speak-input").value));
  $("speak-input").addEventListener("keydown", (e) => {
    if (e.key === "Enter") { e.preventDefault(); speakSend($("speak-input").value); }
  });
  $("speak-mic").addEventListener("click", toggleMic);
  const setLang = (lang) => {
    speakLang = lang;
    $("speak-lang-de").classList.toggle("active", lang === "de-DE");
    $("speak-lang-bn").classList.toggle("active", lang === "bn-BD");
    $("speak-input").placeholder = lang === "de-DE"
      ? "মুখে জার্মানে বলো, অথবা এখানে লিখে পাঠাও…"
      : "বাংলায় জিজ্ঞেস করো — মুখে বলো বা লেখো…";
  };
  $("speak-lang-de").addEventListener("click", () => setLang("de-DE"));
  $("speak-lang-bn").addEventListener("click", () => setLang("bn-BD"));
  $("speak-where-wrong").addEventListener("click", () =>
    speakSend("আমার আগের জার্মান উত্তরটায় কোথায় ভুল হলো? বাংলায় বুঝিয়ে দাও, আর improve করবো কীভাবে বলো।"));
  $("speak-slower").addEventListener("click", (e) => {
    if (lastTiaGerman) speakGerman(lastTiaGerman, 0.72, e.currentTarget);
  });
}

// ---------- Boot ----------
$("demo-banner").classList.toggle("hidden", FIREBASE_MODE);
wireTheme();
wireSound();
wireAuth();
wireSetup();
wireApp();
wireAskTia();
wireSpeaking();
ensureIndicators();
setMascot("auth-mascot", "idle", "Hallo! আমি Tia 🦜");

initAuth(async (u) => {
  user = u;
  $("user-box").classList.toggle("hidden", !u);
  if (!u) {
    progress = null;
    show("auth-view");
    return;
  }
  $("user-email").textContent = u.email;
  progress = (await loadProgress(u.uid)) || defaultProgress();
  if (!progress.setupDone) {
    show("setup-view");
  } else {
    show("app-view");
    renderAll();
  }
});
