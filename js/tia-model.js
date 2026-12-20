// tia-model.js — Tia the mascot, built from Three.js primitives only (r160)
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

const TAU = Math.PI * 2;
const H = 1.05;   // body half-height
const DZ = 0.95;  // body depth squash
const Z_AXIS = new THREE.Vector3(0, 0, 1);

const C = {
  cream: 0xfff1c1, orange: 0xffa31f, orangeDark: 0xee8a14, blush: 0xff9fb0,
  wing: 0x5cc230, wingLayer: 0x4aae2b, wingTip: 0x72d243,
  leaf: 0x4fbf2a, feather: 0xffc21a, dark: 0x1c110d,
};

const MOODS = ["idle", "walk", "happy", "sad", "curious", "celebrate", "talk"];

const BASE = {
  x: 0, by: 0, rx: 0, ry: 0, rz: 0, sq: 0, jump: 0,
  wL: 0.45, wR: 0.45, sL: 0, sR: 0,
  fLy: 0, fRy: 0, fLz: 0, fRz: 0,
  eye: 1, arc: 0, lid: 0, brow: 0, px: 0, py: 0,
  beak: 0, spark: 0, dash: 0, sprout: 0,
};

/* ---------- egg-body surface helpers (body-local space) ---------- */
const rAt = (y) => {
  const yy = THREE.MathUtils.clamp(y / H, -1, 1);
  return Math.sqrt(1 - yy * yy) * (1 - 0.14 * yy);
};
const zAt = (x, y) => DZ * Math.sqrt(Math.max(0, rAt(y) ** 2 - x * x));
const normalAt = (x, y) => new THREE.Vector3(x, y * 0.3, zAt(x, y) / (DZ * DZ)).normalize();
function placeOnSurface(obj, x, y, lift = 0) {
  const n = normalAt(x, y);
  obj.position.set(x, y, zAt(x, y)).addScaledVector(n, lift);
  obj.quaternion.setFromUnitVectors(Z_AXIS, n);
}

/* ---------- small builders ---------- */
const vinyl = (color, o = {}) =>
  new THREE.MeshPhysicalMaterial({
    color, roughness: 0.42, metalness: 0, clearcoat: 0.6, clearcoatRoughness: 0.28, ...o,
  });

function blob(r, sx, sy, sz, mat, ws = 20, hs = 14) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, ws, hs), mat);
  m.scale.set(sx, sy, sz);
  return m;
}

function makeBodyGeometry() {
  const N = 36, pts = [];
  for (let i = 0; i <= N; i++) {
    const t = (i / N) * Math.PI, yy = -Math.cos(t);
    pts.push(new THREE.Vector2(Math.sin(t) * (1 - 0.14 * yy), yy * H));
  }
  const g = new THREE.LatheGeometry(pts, 56);
  g.scale(1, 1, DZ);
  const cBot = new THREE.Color(0x4caf2e), cMid = new THREE.Color(0x6bcb3f), cTop = new THREE.Color(0x86e05c);
  const pos = g.attributes.position, col = new Float32Array(pos.count * 3), c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const u = THREE.MathUtils.clamp((pos.getY(i) + H) / (2 * H), 0, 1);
    if (u < 0.5) c.copy(cBot).lerp(cMid, u * 2); else c.copy(cMid).lerp(cTop, (u - 0.5) * 2);
    col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
  }
  g.setAttribute("color", new THREE.BufferAttribute(col, 3));
  return g;
}

// Thin cream shell that hugs the body surface (face mask / belly)
function makePatch(cx, cy, rx, ry, notch, mat) {
  const RINGS = 7, SEG = 44, pos = [], idx = [];
  const add = (x, y) => {
    const lim = rAt(y) - 0.01;
    x = THREE.MathUtils.clamp(x, -lim, lim);
    const n = normalAt(x, y), z = zAt(x, y);
    pos.push(x + n.x * 0.016, y + n.y * 0.016, z + n.z * 0.016);
  };
  add(cx, cy);
  for (let k = 1; k <= RINGS; k++) {
    const s = k / RINGS;
    for (let j = 0; j < SEG; j++) {
      const a = (j / SEG) * TAU, sa = Math.sin(a), ca = Math.cos(a);
      add(
        cx + rx * s * ca * (1 - 0.07 * sa),
        cy + ry * s * sa - notch * s * Math.exp(-(((a - Math.PI / 2) / 0.35) ** 2))
      );
    }
  }
  const ri = (k, j) => 1 + (k - 1) * SEG + (j % SEG);
  for (let j = 0; j < SEG; j++) idx.push(0, ri(1, j), ri(1, j + 1));
  for (let k = 1; k < RINGS; k++)
    for (let j = 0; j < SEG; j++) {
      const a = ri(k, j), b = ri(k + 1, j), c = ri(k + 1, j + 1), d = ri(k, j + 1);
      idx.push(a, b, c, a, c, d);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return new THREE.Mesh(g, mat);
}

function leafGeometry(kind) {
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  if (kind === "leaf") {
    s.quadraticCurveTo(0.21, 0.2, 0, 0.44);
    s.quadraticCurveTo(-0.21, 0.2, 0, 0);
  } else {
    s.bezierCurveTo(0.26, 0.1, 0.28, 0.42, 0.02, 0.6);
    s.bezierCurveTo(-0.2, 0.42, -0.2, 0.12, 0, 0);
  }
  const g = new THREE.ExtrudeGeometry(s, {
    depth: 0.03, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012,
    bevelSegments: 2, curveSegments: 8,
  });
  g.translate(0, 0, -0.015);
  return g;
}

/* ---------- mood poses (procedural, blended by weight) ---------- */
const POSES = {
  idle(t, p) {
    const s = Math.sin(t * 2.2);
    p.by = s * 0.035; p.sq = Math.sin(t * 2.2 + 1) * 0.012;
    p.rz = Math.sin(t * 1.1) * 0.03; p.rx = Math.sin(t * 1.1 + 1) * 0.015;
    p.wL = 0.45 + s * 0.04; p.wR = 0.45 + s * 0.04;
    const ph = t % 7;
    if (ph < 1.8) {
      const e = Math.sin((Math.PI * ph) / 1.8);
      p.wR = 0.45 + 1.5 * e + Math.sin(t * 13) * 0.22 * e;
    }
    p.px = Math.sin(t * 0.7) * 0.3; p.py = Math.sin(t * 0.5 + 2) * 0.15;
  },
  walk(t, p) {
    const f = t * 6.5, s = Math.sin(f), c = Math.cos(f);
    p.rz = s * 0.13; p.ry = s * 0.1; p.rx = 0.06; p.x = s * 0.07;
    p.by = 0.03 - Math.abs(s) * 0.03;
    p.fLy = Math.max(0, s) * 0.16; p.fRy = Math.max(0, -s) * 0.16;
    p.fLz = -c * 0.12; p.fRz = c * 0.12;
    p.wL = 0.35; p.wR = 0.35; p.sL = s * 0.55; p.sR = -s * 0.55;
  },
  happy(t, p) {
    const u = Math.abs(Math.sin(t * 4.2));
    p.jump = u * 0.5; p.sq = u * 0.07 - Math.pow(1 - u, 6) * 0.12;
    p.wL = p.wR = 2.25 + Math.sin(t * 8.4) * 0.2;
    p.arc = 1; p.eye = 0; p.beak = 0.8; p.dash = 1;
    p.fLy = p.fRy = u * 0.1; p.rz = Math.sin(t * 2.1) * 0.06; p.rx = -0.05; p.sprout = -0.3;
  },
  sad(t, p) {
    p.by = -0.04 + Math.sin(t * 1.3) * 0.012; p.sq = -0.03; p.rx = 0.26;
    p.rz = Math.sin(t * 0.9) * 0.07; p.ry = Math.sin(t * 0.9 + 1) * 0.05;
    p.wL = p.wR = 0.1; p.sL = p.sR = 0.25;
    p.lid = 0.5; p.brow = 1; p.py = -0.7; p.px = Math.sin(t * 0.9) * 0.2; p.sprout = 1;
  },
  curious(t, p) {
    p.rz = -0.2 + Math.sin(t * 1.5) * 0.03; p.ry = 0.3; p.by = Math.sin(t * 2) * 0.02;
    p.wR = 1.9 + Math.sin(t * 3) * 0.06; p.wL = 0.15; p.sL = 0.7;
    p.px = 0.8; p.py = 0.6; p.beak = 0.2;
  },
  celebrate(t, p) {
    const g = Math.sin(t * 6.5), u = Math.abs(g);
    p.jump = u * 0.22; p.sq = u * 0.04 - Math.pow(1 - u, 6) * 0.07;
    p.rz = Math.sin(t * 3.25) * 0.14; p.rx = -0.04;
    p.wL = 1.3 + Math.sin(t * 9) * 0.85; p.wR = 1.3 + Math.sin(t * 9 + Math.PI) * 0.85;
    p.arc = 1; p.eye = 0; p.beak = 0.7 + 0.2 * Math.sin(t * 13);
    p.spark = 1; p.dash = 1;
    p.fLy = Math.max(0, g) * 0.12; p.fRy = Math.max(0, -g) * 0.12; p.sprout = -0.2;
  },
  talk(t, p) {
    const m = Math.abs(Math.sin(t * 10.5)) * (0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * 2.7)));
    p.beak = m * 0.75; p.rx = Math.sin(t * 4.4) * 0.05; p.by = Math.sin(t * 4.4) * 0.025;
    p.rz = Math.sin(t * 1.7) * 0.04;
    p.wL = 0.45 + Math.max(0, Math.sin(t * 1.3 + 2)) * 0.2;
    p.wR = 0.45 + Math.max(0, Math.sin(t * 1.9)) * 0.6;
    p.px = Math.sin(t * 1.1) * 0.15;
  },
};

/* =============================== TiaModel =============================== */
export class TiaModel {
  static moods = MOODS;

  constructor() {
    this.group = new THREE.Group();
    this.group.name = "Tia";
    this.time = 0;
    this.spin = 0;
    this.mood = "idle";
    this.w = {};
    MOODS.forEach((m) => (this.w[m] = m === "idle" ? 1 : 0));
    this.P = { ...BASE };
    this._tmp = { ...BASE };
    this._blink = { next: 1.6, t: 0, on: false };
    this._buildLights();
    this._buildCharacter();
  }

  setMood(name) {
    if (!(name in this.w)) { console.warn(`TiaModel: unknown mood "${name}"`); return; }
    this.mood = name;
  }

  /* ---------------- construction ---------------- */
  _buildLights() {
    const g = this.group;
    g.add(new THREE.AmbientLight(0xffffff, 1.25));
    const hemi = new THREE.HemisphereLight(0xffffff, 0xd8f0b8, 0.6);
    g.add(hemi);
    const key = new THREE.DirectionalLight(0xfff4e4, 2.2);
    key.position.set(2.5, 4, 5);
    const rim = new THREE.DirectionalLight(0xcfeaff, 1.9);
    rim.position.set(-3, 3, -4);
    const fill = new THREE.DirectionalLight(0xffffff, 0.55);
    fill.position.set(-3, 1, 4);
    for (const l of [key, rim, fill]) { l.target.position.set(0, 1, 0); g.add(l, l.target); }
  }

  _buildCharacter() {
    const rig = (this.rig = new THREE.Group());
    this.group.add(rig);

    // soft blob shadow (FIX: opacities halved — on the site's glass cards
    // plus the canvas CSS drop-shadow, the original discs read too dark)
    this.shadow = new THREE.Group();
    [[1.0, 0.03], [0.82, 0.035], [0.64, 0.04]].forEach(([r, o]) => {
      const m = new THREE.Mesh(
        new THREE.CircleGeometry(r, 28),
        new THREE.MeshBasicMaterial({ color: 0x1a2a10, transparent: true, opacity: o, depthWrite: false })
      );
      m.rotation.x = -Math.PI / 2; m.position.y = 0.004;
      this.shadow.add(m);
    });
    this.group.add(this.shadow);

    // body pivot sits at the bottom so tilt/squash feels grounded
    const pivot = (this.pivot = new THREE.Group());
    pivot.position.y = 0.1;
    rig.add(pivot);
    const body = (this.body = new THREE.Group());
    body.position.y = H;
    pivot.add(body);

    // egg body (head + body merged) with vertex-color gradient
    const bodyMesh = new THREE.Mesh(
      makeBodyGeometry(),
      new THREE.MeshPhysicalMaterial({
        vertexColors: true, roughness: 0.5, clearcoat: 0.5, clearcoatRoughness: 0.35,
        sheen: 0.8, sheenRoughness: 0.5, sheenColor: new THREE.Color(0xbdf59a),
      })
    );
    body.add(bodyMesh);

    // cream face mask + belly patch
    const creamMat = vinyl(C.cream, {
      roughness: 0.55, clearcoat: 0.25, side: THREE.DoubleSide,
      polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
    });
    body.add(makePatch(0, 0.36, 0.78, 0.5, 0.05, creamMat));
    body.add(makePatch(0, -0.58, 0.62, 0.4, 0, creamMat));
    this._creamMat = creamMat;

    // cheeks
    const blushMat = new THREE.MeshStandardMaterial({
      color: C.blush, roughness: 0.8, transparent: true, opacity: 0.88,
    });
    for (const s of [-1, 1]) {
      const b = blob(1, 0.19, 0.15, 0.05, blushMat, 16, 10);
      const q = new THREE.Object3D();
      placeOnSurface(q, s * 0.6, 0.16, 0.02);
      b.position.copy(q.position); b.quaternion.copy(q.quaternion);
      body.add(b);
    }

    // eyes
    this.eyes = [-1, 1].map((s) => this._makeEye(s));
    this.eyes.forEach((e) => body.add(e.root));

    // beak
    this._makeBeak();

    // sprout: leaf + golden feather
    const sprout = new THREE.Group();
    sprout.position.set(0, H - 0.05, 0.02);
    this.leaf = new THREE.Mesh(leafGeometry("leaf"), vinyl(C.leaf, { side: THREE.DoubleSide }));
    this.feather = new THREE.Mesh(leafGeometry("feather"), vinyl(C.feather, { side: THREE.DoubleSide }));
    this.leaf.position.x = -0.03; this.feather.position.x = 0.04;
    this.leaf.rotation.x = 0.15; this.feather.rotation.x = 0.1;
    sprout.add(this.leaf, this.feather);
    body.add(sprout);

    // wings
    this.wingL = this._makeWing(-1);
    this.wingR = this._makeWing(1);
    body.add(this.wingL, this.wingR);

    // feet (in rig, so they stay planted while body tilts)
    this.footL = this._makeFoot(-1);
    this.footR = this._makeFoot(1);
    rig.add(this.footL, this.footR);

    // effects
    const fx = (this.fx = new THREE.Group());
    this.group.add(fx);
    const sparkMat = new THREE.MeshBasicMaterial({ color: 0xffd84a });
    this.sparks = [];
    for (let i = 0; i < 12; i++) {
      const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.07, 0), sparkMat);
      fx.add(m);
      this.sparks.push({ m, ph: i / 12, a: (i / 12) * TAU * 2.3, r: 1.25 + (i % 3) * 0.28, size: 0.8 + (i % 4) * 0.22 });
    }
    const dashMat = new THREE.MeshBasicMaterial({ color: 0xffc400 });
    this.dashes = [];
    for (const s of [-1, 1])
      [28, 52, 76].forEach((deg, i) => {
        const a = (deg * Math.PI) / 180;
        const m = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.24, 0.04), dashMat);
        m.position.set(s * Math.sin(a) * 1.95, 1.4 + Math.cos(a) * 1.95, 0);
        m.rotation.z = -s * a;
        fx.add(m);
        this.dashes.push({ m, ph: i * 1.3 + (s > 0 ? 0.6 : 0) });
      });
  }

  _makeEye(side) {
    const root = new THREE.Group();
    placeOnSurface(root, side * 0.4, 0.5, 0);
    const open = new THREE.Group();
    root.add(open);

    const outline = blob(0.3, 1, 1, 0.33, vinyl(C.dark, { roughness: 0.3 }), 24, 12);
    const white = blob(0.285, 1, 1, 0.36, vinyl(0xffffff, { roughness: 0.25 }), 24, 12);
    white.position.z = 0.008;
    const pupilG = new THREE.Group();
    const pupil = blob(
      0.235, 1, 1, 0.4,
      vinyl(0x080505, { roughness: 0.06, clearcoat: 1, clearcoatRoughness: 0.03 }), 24, 16
    );
    pupil.position.z = 0.03;
    const hiMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const hi1 = blob(0.07, 1, 1, 0.3, hiMat, 12, 8); hi1.position.set(-0.075, 0.085, 0.105);
    const hi2 = blob(0.032, 1, 1, 0.3, hiMat, 10, 8); hi2.position.set(0.085, -0.09, 0.108);
    pupilG.add(pupil, hi1, hi2);
    open.add(outline, white, pupilG);

    const arc = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.03, 6, 18, Math.PI), vinyl(C.dark, { roughness: 0.3 }));
    arc.position.set(0, -0.05, 0.1);
    arc.visible = false;
    root.add(arc);

    const lid = new THREE.Group();
    lid.position.z = 0.185;
    const lidMesh = new THREE.Mesh(
      new THREE.CircleGeometry(0.33, 20, 0, Math.PI),
      new THREE.MeshStandardMaterial({ color: C.cream, roughness: 0.6, side: THREE.DoubleSide })
    );
    lid.add(lidMesh);
    lid.visible = false;
    root.add(lid);

    const browGeo = new THREE.CapsuleGeometry(0.022, 0.13, 3, 6);
    browGeo.rotateZ(Math.PI / 2);
    const brow = new THREE.Mesh(browGeo, vinyl(0x2a1a12, { roughness: 0.4 }));
    brow.position.set(0, 0.36, 0.05);
    brow.visible = false;
    root.add(brow);

    return { root, side, open, pupilG, arc, lid, lidMesh, brow };
  }

  _makeBeak() {
    const beak = (this.beak = new THREE.Group());
    beak.position.set(0, 0.28, zAt(0, 0.28) - 0.02);
    beak.rotation.x = 0.3;
    this.body.add(beak);

    const upperGeo = new THREE.ConeGeometry(0.14, 0.26, 16);
    upperGeo.rotateX(Math.PI / 2); upperGeo.translate(0, 0, 0.13);
    this.upper = new THREE.Mesh(upperGeo, vinyl(C.orange, { roughness: 0.3 }));
    this.upper.scale.y = 0.7;

    const inside = blob(0.09, 1, 0.7, 1.1, new THREE.MeshStandardMaterial({ color: 0xb3262e, roughness: 0.6 }), 12, 8);
    inside.position.set(0, -0.035, 0.07);

    this.jaw = new THREE.Group();
    this.jaw.position.set(0, -0.03, 0);
    const jawGeo = new THREE.ConeGeometry(0.1, 0.18, 12);
    jawGeo.rotateX(Math.PI / 2); jawGeo.translate(0, 0, 0.09);
    const jawMesh = new THREE.Mesh(jawGeo, vinyl(C.orangeDark, { roughness: 0.3 }));
    jawMesh.scale.y = 0.6; jawMesh.position.y = -0.005;
    this.jaw.add(jawMesh);

    beak.add(inside, this.jaw, this.upper);
  }

  _makeWing(side) {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.97, 0.0, 0.15);
    const main = blob(1, 0.17, 0.42, 0.12, vinyl(C.wing), 16, 12); main.position.set(0, -0.3, 0);
    const layer = blob(1, 0.15, 0.34, 0.1, vinyl(C.wingLayer), 14, 10); layer.position.set(side * 0.04, -0.42, 0.07);
    pivot.add(main, layer);
    [-0.1, 0, 0.1].forEach((x) => {
      const tip = blob(1, 0.06, 0.16, 0.045, vinyl(C.wingTip), 10, 8);
      tip.position.set(x, x === 0 ? -0.69 : -0.62, 0.03);
      tip.rotation.z = (x / 0.1) * 0.4;
      pivot.add(tip);
    });
    return pivot;
  }

  _makeFoot(side) {
    const g = new THREE.Group();
    g.position.set(side * 0.34, 0.08, 0.22);
    const mat = vinyl(0xffa531, { roughness: 0.35 });
    g.add(blob(1, 0.17, 0.075, 0.2, mat, 12, 8));
    [-0.1, 0, 0.1].forEach((x) => {
      const toe = blob(0.05, 1, 0.8, 1.3, mat, 8, 6);
      toe.position.set(x, 0, x === 0 ? 0.24 : 0.2);
      g.add(toe);
    });
    return g;
  }

  /* ---------------- per-frame update ---------------- */
  update(deltaTime) {
    const dt = Math.min(Math.max(deltaTime || 0, 0), 0.05);
    this.time += dt;
    const t = this.time, P = this.P;

    // mood weights (lerp) and pose blending
    const k = 1 - Math.exp(-7 * dt);
    for (const m of MOODS) this.w[m] += ((m === this.mood ? 1 : 0) - this.w[m]) * k;
    for (const key in BASE) P[key] = 0;
    for (const m of MOODS) {
      const w = this.w[m];
      if (w < 0.0005) continue;
      Object.assign(this._tmp, BASE);
      POSES[m](t, this._tmp);
      for (const key in BASE) P[key] += this._tmp[key] * w;
    }

    // celebrate spin (unwinds to the nearest full turn afterwards)
    this.spin += this.w.celebrate * 5.2 * dt;
    if (this.w.celebrate < 0.35) {
      const target = Math.round(this.spin / TAU) * TAU;
      this.spin += (target - this.spin) * (1 - Math.exp(-7 * dt));
    }

    // blink
    const b = this._blink;
    let blink = 1;
    b.next -= dt;
    if (!b.on && b.next <= 0) { b.on = true; b.t = 0; }
    if (b.on) {
      b.t += dt;
      if (b.t >= 0.16) { b.on = false; b.next = 2 + Math.random() * 3; }
      else blink = 1 - Math.sin((Math.PI * b.t) / 0.16);
    }

    // rig + body
    this.rig.position.set(P.x, P.jump, 0);
    this.rig.rotation.y = this.spin;
    this.pivot.position.y = 0.1 + P.by;
    this.pivot.rotation.set(P.rx, P.ry, P.rz);
    this.pivot.scale.set(1 - P.sq * 0.5, 1 + P.sq, 1 - P.sq * 0.5);
    this.shadow.position.x = P.x;
    this.shadow.scale.setScalar(Math.max(0.4, 1 - P.jump * 0.7));

    // sprout
    const sway = Math.sin(t * 2.3) * 0.05;
    this.leaf.rotation.z = 0.8 + P.sprout * 0.45 + sway;
    this.feather.rotation.z = -0.28 - P.sprout * 0.6 - sway;

    // wings
    this.wingL.rotation.set(-P.sL, 0, -P.wL);
    this.wingR.rotation.set(-P.sR, 0, P.wR);

    // feet
    this.footL.position.set(-0.34, 0.08 + P.fLy, 0.22 + P.fLz);
    this.footR.position.set(0.34, 0.08 + P.fRy, 0.22 + P.fRz);

    // eyes
    const openAmt = Math.max(0, P.eye * blink);
    for (const e of this.eyes) {
      e.open.scale.y = Math.max(openAmt, 0.001);
      e.open.visible = openAmt > 0.05;
      e.arc.visible = P.arc > 0.5;
      e.arc.scale.setScalar(Math.max(P.arc, 0.001));
      e.pupilG.position.set(P.px * 0.045, P.py * 0.045, 0);
      const L = P.lid;
      e.lid.visible = L > 0.03;
      if (e.lid.visible) {
        e.lid.position.y = 0.28 - L * 0.56;
        e.lid.rotation.z = -e.side * 0.35 * L;
        e.lidMesh.scale.y = (0.56 * L + 0.07) / 0.33;
      }
      e.brow.visible = P.brow > 0.03;
      if (e.brow.visible) {
        e.brow.scale.setScalar(P.brow);
        e.brow.rotation.z = -e.side * 0.38;
      }
    }

    // beak
    this.jaw.rotation.x = P.beak * 0.6;
    this.beak.rotation.x = 0.3 - P.beak * 0.12;

    // effects
    this.fx.position.y = P.jump;
    for (const s of this.sparks) {
      const frac = (t * 0.55 + s.ph) % 1, ang = s.a + t * 1.2;
      s.m.visible = P.spark > 0.02;
      s.m.position.set(Math.cos(ang) * s.r, 0.4 + frac * 2.6, Math.sin(ang) * s.r * 0.6);
      const sc = Math.max(0.0001, Math.sin(Math.PI * frac) * P.spark) * s.size;
      s.m.scale.set(sc, sc * 1.6, sc);
      s.m.rotation.y = t * 3;
    }
    for (const d of this.dashes) {
      const sc = P.dash * (0.8 + 0.2 * Math.sin(t * 16 + d.ph));
      d.m.visible = P.dash > 0.02;
      d.m.scale.setScalar(Math.max(sc, 0.0001));
    }
  }

  dispose() {
    this.group.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose());
    });
  }

  /* Optional helper: transparent-background renderer + camera + loop */
  static mount(container, { cameraZ = 8.5 } = {}) {
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.set(0, 1.6, cameraZ);
    camera.lookAt(0, 1.45, 0);

    const tia = new TiaModel();
    scene.add(tia.group);

    const resize = () => {
      const w = container.clientWidth || 400, h = container.clientHeight || 400;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(container);
    resize();

    const clock = new THREE.Clock();
    renderer.setAnimationLoop(() => {
      tia.update(clock.getDelta());
      renderer.render(scene, camera);
    });

    return {
      tia, scene, camera, renderer,
      dispose() { renderer.setAnimationLoop(null); ro.disconnect(); tia.dispose(); renderer.dispose(); renderer.domElement.remove(); },
    };
  }
}
