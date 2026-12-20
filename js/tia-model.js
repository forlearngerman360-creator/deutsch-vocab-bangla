// tia-model.js — Tia's real Meshy GLB, rigged + animated at runtime.
// Based on Claude's rigged version AL supplied (bone skeleton for wings,
// tail, feet, lower beak/jaw, leaf/feather sprout + skin weights computed
// from vertex position, eyelid / happy-arc / worried-brow / mouth-cavity
// overlays, 7 blended procedural moods), adapted to this site:
//   * GLB comes from the embedded base64 in tia-glb.js (full quality,
//     meshopt-compressed) instead of a URL; parsed once and shared.
//   * Our GLB geometry is quantized (KHR_mesh_quantization, normalized
//     int16 positions + node scale), so positions are dequantized and the
//     node transform baked in before skin weights are computed — Claude's
//     pivots/thresholds are in original model space (bbox x ±0.57,
//     y ±0.95, z ±0.73), which this restores exactly.
//   * Home walk patrol: the model itself travels and YAWS to face its
//     walking direction, turning in 3D at the edges (kept from the
//     previous transform-only version).
//   * Same interface app.js expects: group, setMood, update, dispose, ready.
// Logo/favicon/avatar untouched (AL's app icon, handled in app.js).
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { TIA_GLB_BASE64 } from "./tia-glb.js";

const TAU = Math.PI * 2;
const FOOT_Y = 0.9515; // lifts the model so its feet touch y = 0
const SCALE = 1.45;    // native height ~1.9 -> ~2.75, matches app camera
const MOODS = ["idle", "walk", "happy", "sad", "curious", "celebrate", "talk"];

const ss = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

// bone pivots in the model's own space
const PIVOT = {
  wingL: [-0.38, -0.1, 0.1], wingR: [0.38, -0.1, 0.1],
  tail: [0, -0.62, -0.42],
  footL: [-0.2, -0.86, 0.12], footR: [0.2, -0.86, 0.12],
  jaw: [0, 0.07, 0.55],
  sprout: [0, 0.71, 0.2],
};
const BONE_ORDER = ["root", "wingL", "wingR", "tail", "footL", "footR", "jaw", "sprout"];

// eye centre/orientation measured from the mesh
const EYE_X = 0.228, EYE_Y = 0.218, EYE_Z = 0.5, EYE_R = 0.16;

const BASE = {
  x: 0, by: 0, rx: 0, ry: 0, rz: 0, sq: 0, jump: 0,
  wL: 0.06, wR: 0.06, sL: 0, sR: 0,
  fLy: 0, fRy: 0, fLz: 0, fRz: 0,
  lid: 0, arc: 0, brow: 0, jaw: 0,
  tail: 0, tailUp: 0, sprout: 0, spark: 0, dash: 0,
};

const POSES = {
  idle(t, p) {
    const s = Math.sin(t * 2.2);
    p.by = s * 0.03; p.sq = Math.sin(t * 2.2 + 1) * 0.012;
    p.rz = Math.sin(t * 1.1) * 0.03; p.rx = Math.sin(t * 1.1 + 1) * 0.015;
    p.ry = Math.sin(t * 0.55) * 0.35; // look around (kept from prev version)
    p.wL = 0.06 + s * 0.03; p.wR = 0.06 + s * 0.03;
    const ph = t % 7;
    if (ph < 1.8) {
      const e = Math.sin((Math.PI * ph) / 1.8);
      p.wR = 0.06 + 0.85 * e + Math.sin(t * 13) * 0.12 * e;
    }
    p.tail = Math.sin(t * 1.6) * 0.15; p.sprout = Math.sin(t * 2) * 0.05;
  },
  walk(t, p) {
    const f = t * 6.5, s = Math.sin(f), c = Math.cos(f);
    p.rz = s * 0.13; p.ry = s * 0.1; p.rx = 0.06; p.x = s * 0.06;
    p.by = 0.03 - Math.abs(s) * 0.03;
    p.fLy = Math.max(0, s) * 0.1; p.fRy = Math.max(0, -s) * 0.1;
    p.fLz = -c * 0.09; p.fRz = c * 0.09;
    p.wL = 0.05; p.wR = 0.05; p.sL = s * 0.5; p.sR = -s * 0.5;
    p.tail = s * 0.3; p.sprout = Math.sin(f * 2) * 0.06;
  },
  happy(t, p) {
    const u = Math.abs(Math.sin(t * 4.2));
    p.jump = u * 0.4; p.sq = u * 0.07 - Math.pow(1 - u, 6) * 0.1;
    p.wL = p.wR = 0.85 + Math.sin(t * 8.4) * 0.15;
    p.arc = 1; p.jaw = 0.85; p.dash = 1;
    p.fLy = p.fRy = u * 0.08; p.rz = Math.sin(t * 2.1) * 0.06; p.rx = -0.05;
    p.tail = Math.sin(t * 10) * 0.4; p.tailUp = 0.3; p.sprout = Math.sin(t * 8) * 0.1;
  },
  sad(t, p) {
    p.by = -0.03 + Math.sin(t * 1.3) * 0.01; p.sq = -0.03; p.rx = 0.3;
    p.rz = Math.sin(t * 0.9) * 0.07; p.ry = Math.sin(t * 0.9 + 1) * 0.05;
    p.wL = p.wR = -0.05; p.sL = p.sR = 0.2;
    p.lid = 0.38; p.brow = 1; p.sprout = 0.9; p.tailUp = -0.35;
  },
  curious(t, p) {
    p.rz = -0.2 + Math.sin(t * 1.5) * 0.03; p.ry = 0.35; p.by = Math.sin(t * 2) * 0.02;
    p.wR = 0.85 + Math.sin(t * 3) * 0.05; p.wL = 0.05; p.sL = 0.5;
    p.jaw = 0.15; p.tail = Math.sin(t * 2) * 0.2; p.sprout = Math.sin(t * 2.6) * 0.08;
  },
  celebrate(t, p) {
    const g = Math.sin(t * 6.5), u = Math.abs(g);
    p.jump = u * 0.2; p.sq = u * 0.04 - Math.pow(1 - u, 6) * 0.07;
    p.rz = Math.sin(t * 3.25) * 0.14; p.rx = -0.04;
    p.wL = 0.55 + Math.sin(t * 9) * 0.4; p.wR = 0.55 + Math.sin(t * 9 + Math.PI) * 0.4;
    p.arc = 1; p.jaw = 0.7 + 0.2 * Math.sin(t * 13); p.spark = 1; p.dash = 1;
    p.fLy = Math.max(0, g) * 0.08; p.fRy = Math.max(0, -g) * 0.08;
    p.tail = Math.sin(t * 12) * 0.4; p.tailUp = 0.25; p.sprout = Math.sin(t * 9) * 0.1;
  },
  talk(t, p) {
    const m = Math.abs(Math.sin(t * 10.5)) * (0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * 2.7)));
    p.jaw = m * 0.9; p.rx = Math.sin(t * 4.4) * 0.05; p.by = Math.sin(t * 4.4) * 0.022;
    p.rz = Math.sin(t * 1.7) * 0.04;
    p.wL = 0.06 + Math.max(0, Math.sin(t * 1.3 + 2)) * 0.2;
    p.wR = 0.06 + Math.max(0, Math.sin(t * 1.9)) * 0.4;
    p.tail = Math.sin(t * 2) * 0.12;
  },
};

/* ---------- shared GLB load + rig preparation (once) ---------- */
let sharedPromise = null;
function loadShared() {
  if (!sharedPromise) {
    sharedPromise = (async () => {
      const bin = atob(TIA_GLB_BASE64);
      const buf = new ArrayBuffer(bin.length);
      const bytes = new Uint8Array(buf);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const loader = new GLTFLoader();
      loader.setMeshoptDecoder(MeshoptDecoder);
      const gltf = await loader.parseAsync(buf, "");
      return prepareRig(gltf);
    })();
  }
  return sharedPromise;
}

function prepareRig(gltf) {
  let src = null;
  gltf.scene.updateMatrixWorld(true);
  gltf.scene.traverse((o) => { if (!src && o.isMesh) src = o; });
  if (!src) throw new Error("No mesh found in the GLB");

  const geo = src.geometry;
  // Dequantize positions into original model space (see header): the
  // skin-weight thresholds and bone pivots below assume float positions
  // around ±1, but our GLB stores normalized int16 + a node scale.
  const pos = geo.attributes.position;
  {
    // THREE's getX/Y/Z already denormalize normalized attributes, so
    // this just bakes the node transform (scale 0.949) into float
    // positions in original model space.
    const out = new Float32Array(pos.count * 3);
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.set(pos.getX(i), pos.getY(i), pos.getZ(i)).applyMatrix4(src.matrixWorld);
      out[i * 3] = v.x; out[i * 3 + 1] = v.y; out[i * 3 + 2] = v.z;
    }
    geo.setAttribute("position", new THREE.BufferAttribute(out, 3));
    geo.computeBoundingBox();
    geo.computeBoundingSphere();
  }

  const old = src.material;
  // Meshy exports metalness=1; without an env map that renders black,
  // so rebuild the material (Claude's fix).
  const mat = new THREE.MeshPhysicalMaterial({
    map: old.map, normalMap: old.normalMap, roughness: 0.5, metalness: 0,
    clearcoat: 0.35, clearcoatRoughness: 0.4, side: THREE.DoubleSide,
  });
  if (old.normalScale) mat.normalScale.copy(old.normalScale);

  // Skin weights from vertex position (model space).
  const p = geo.attributes.position, n = p.count;
  const idx = new Uint16Array(n * 4), wt = new Float32Array(n * 4);
  const cand = [];
  for (let i = 0; i < n; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), ax = Math.abs(x);
    const wing = ss(0.3, 0.42, ax) * ss(-0.02, -0.2, y) * ss(-0.45, -0.25, z) * (1 - ss(0.45, 0.55, z)) * (1 - ss(-0.82, -0.9, y));
    const tail = ss(-0.46, -0.54, z) * ss(-0.5, -0.7, y);
    const foot = ss(-0.845, -0.865, y) * ss(0.07, 0.1, ax) * ss(-0.08, -0.04, z);
    const jaw = ss(0.54, 0.555, z) * ss(0.074, 0.068, y) * ss(-0.05, -0.035, y) * (1 - ss(0.09, 0.11, ax));
    const sprout = ss(0.71, 0.78, y);
    cand.length = 0;
    if (wing > 0.001) cand.push([x < 0 ? 1 : 2, wing]);
    if (tail > 0.001) cand.push([3, tail]);
    if (foot > 0.001) cand.push([x < 0 ? 4 : 5, foot]);
    if (jaw > 0.001) cand.push([6, jaw]);
    if (sprout > 0.001) cand.push([7, sprout]);
    cand.sort((a, b) => b[1] - a[1]);
    const use = cand.slice(0, 3);
    let sum = 0; for (const c of use) sum += c[1];
    const scale = sum > 1 ? 1 / sum : 1;
    let k = 0, used = 0;
    for (const c of use) { idx[i * 4 + k] = c[0]; wt[i * 4 + k] = c[1] * scale; used += c[1] * scale; k++; }
    idx[i * 4 + k] = 0; wt[i * 4 + k] = Math.max(0, 1 - used); // remainder on static root
  }
  geo.setAttribute("skinIndex", new THREE.Uint16BufferAttribute(idx, 4));
  geo.setAttribute("skinWeight", new THREE.Float32BufferAttribute(wt, 4));
  return { geo, mat };
}

export class TiaModel {
  static moods = MOODS;

  constructor() {
    this.group = new THREE.Group();
    this.group.name = "Tia";
    this.time = 0; this.spin = 0; this.mood = "idle"; this.loaded = false;
    // Walk patrol: model translates + yaws in the 3D scene itself.
    this.patrol = { x: 0, dir: 1, heading: 0 };
    this.w = {}; MOODS.forEach((m) => (this.w[m] = m === "idle" ? 1 : 0));
    this.P = { ...BASE }; this._tmp = { ...BASE };
    this._blink = { next: 1.6, t: 0, on: false };
    this._buildScene();
    this.ready = loadShared().then((shared) => {
      this._buildCharacter(shared);
      return this;
    });
  }

  setMood(name) {
    if (!(name in this.w)) { console.warn(`TiaModel: unknown mood "${name}"`); return; }
    this.mood = name;
  }

  /* ---------- lights, shadow, effects (available immediately) ---------- */
  _buildScene() {
    const g = this.group;
    g.add(new THREE.AmbientLight(0xffffff, 0.9));
    g.add(new THREE.HemisphereLight(0xffffff, 0xd8f0b8, 0.45));
    const key = new THREE.DirectionalLight(0xfff4e4, 2.0); key.position.set(2.5, 4, 5);
    const rim = new THREE.DirectionalLight(0xcfeaff, 1.5); rim.position.set(-3, 3, -4);
    const fill = new THREE.DirectionalLight(0xffffff, 0.4); fill.position.set(-3, 1, 4);
    for (const l of [key, rim, fill]) { l.target.position.set(0, 1, 0); g.add(l, l.target); }

    this.shadow = new THREE.Group();
    [[0.7, 0.06], [0.56, 0.07], [0.42, 0.08]].forEach(([r, o]) => {
      const m = new THREE.Mesh(
        new THREE.CircleGeometry(r * SCALE, 28),
        new THREE.MeshBasicMaterial({ color: 0x1a2a10, transparent: true, opacity: o * 0.6, depthWrite: false })
      );
      m.rotation.x = -Math.PI / 2; m.position.y = 0.004;
      this.shadow.add(m);
    });
    g.add(this.shadow);

    this.rig = new THREE.Group();   // patrol + jump + spin (outer space)
    this.stage = new THREE.Group(); // native model space, scaled to framing
    this.stage.scale.setScalar(SCALE);
    this.pivot = new THREE.Group(); // tilt + squash, anchored at the feet
    this.stage.add(this.pivot);
    this.rig.add(this.stage);
    g.add(this.rig);

    const fx = (this.fx = new THREE.Group());
    this.stage.add(fx);
    const sparkMat = new THREE.MeshBasicMaterial({ color: 0xffd84a });
    this.sparks = [];
    for (let i = 0; i < 12; i++) {
      const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.06, 0), sparkMat);
      m.visible = false;
      fx.add(m);
      this.sparks.push({ m, ph: i / 12, a: (i / 12) * TAU * 2.3, r: 0.9 + (i % 3) * 0.22, size: 0.8 + (i % 4) * 0.22 });
    }
    const dashMat = new THREE.MeshBasicMaterial({ color: 0xffc400 });
    this.dashes = [];
    for (const s of [-1, 1])
      [28, 52, 76].forEach((deg, i) => {
        const a = (deg * Math.PI) / 180;
        const m = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.2, 0.035), dashMat);
        m.position.set(s * Math.sin(a) * 1.35, 1.2 + Math.cos(a) * 1.35, 0);
        m.rotation.z = -s * a;
        m.visible = false;
        fx.add(m);
        this.dashes.push({ m, ph: i * 1.3 + (s > 0 ? 0.6 : 0) });
      });
  }

  /* ---------- per-instance rigged character (shared geo/material) ---------- */
  _buildCharacter({ geo, mat }) {
    const root = new THREE.Bone(); root.name = "root";
    const bones = { root };
    for (const k of BONE_ORDER.slice(1)) {
      const b = new THREE.Bone(); b.name = k;
      b.position.fromArray(PIVOT[k]);
      root.add(b); bones[k] = b;
    }
    this.bones = bones;

    const mesh = new THREE.SkinnedMesh(geo, mat);
    mesh.frustumCulled = false;
    mesh.userData.shared = true; // geo/mat/textures shared: never dispose here
    mesh.add(root);

    const holder = (this.holder = new THREE.Group());
    holder.position.y = FOOT_Y;
    holder.add(mesh);
    this.pivot.add(holder);
    holder.updateMatrixWorld(true);
    mesh.bind(new THREE.Skeleton(BONE_ORDER.map((k) => bones[k])), mesh.matrixWorld);
    this.mesh = mesh;

    // ---- overlays (in model space, children of holder) ----
    const dark = new THREE.MeshStandardMaterial({ color: 0x241510, roughness: 0.35 });
    const lidMat = new THREE.MeshStandardMaterial({ color: 0xfbecba, roughness: 0.6 });
    const browMat = new THREE.MeshStandardMaterial({ color: 0x3b2412, roughness: 0.5 });
    const browGeo = new THREE.CapsuleGeometry(0.02, 0.12, 3, 6); browGeo.rotateZ(Math.PI / 2);
    this.eyes = [-1, 1].map((s) => {
      const nrm = new THREE.Vector3(s * 0.52, 0.22, 1).normalize();
      const eyeRoot = new THREE.Group();
      eyeRoot.position.set(s * EYE_X, EYE_Y, EYE_Z);
      eyeRoot.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), nrm);
      const lid = new THREE.Group(); lid.position.y = EYE_R; // pivot at top of eye
      const lidMesh = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), lidMat);
      lidMesh.scale.set(EYE_R, EYE_R, 0.04); lidMesh.position.y = -EYE_R;
      lid.add(lidMesh); lid.visible = false; eyeRoot.add(lid);
      const arc = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.013, 6, 18, Math.PI), dark);
      arc.position.set(0, -0.02, 0.055); arc.visible = false; eyeRoot.add(arc);
      const brow = new THREE.Mesh(browGeo, browMat);
      brow.position.set(0, 0.215, -0.015); brow.visible = false; eyeRoot.add(brow);
      holder.add(eyeRoot);
      return { side: s, lid, arc, brow };
    });
    const cavity = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8),
      new THREE.MeshStandardMaterial({ color: 0x7a1f24, roughness: 0.6 }));
    cavity.scale.set(0.06, 0.025, 0.03); cavity.position.set(0, 0.052, 0.56);
    holder.add(cavity);

    this.loaded = true;
  }

  /* ---------------- per-frame update ---------------- */
  update(deltaTime) {
    const dt = Math.min(Math.max(deltaTime || 0, 0), 0.05);
    this.time += dt;
    const t = this.time, P = this.P;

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

    this.spin += this.w.celebrate * 5.2 * dt;
    if (this.w.celebrate < 0.35) {
      const target = Math.round(this.spin / TAU) * TAU;
      this.spin += (target - this.spin) * (1 - Math.exp(-7 * dt));
    }

    // Walk patrol in the 3D scene: model travels left/right and YAWS to
    // face its walking direction, turning smoothly at each edge.
    const pat = this.patrol, walkW = this.w.walk;
    if (walkW > 0.5) {
      const facing = Math.cos(pat.heading - pat.dir * 1.2);
      pat.x += pat.dir * 0.42 * Math.max(0.15, facing) * dt;
      if (pat.x > 0.55) { pat.x = 0.55; pat.dir = -1; }
      if (pat.x < -0.55) { pat.x = -0.55; pat.dir = 1; }
    } else {
      pat.x += (0 - pat.x) * (1 - Math.exp(-3 * dt)); // drift home
    }
    const headingTarget = walkW > 0.5 ? pat.dir * 1.2 : 0;
    pat.heading += (headingTarget - pat.heading) * (1 - Math.exp(-3.2 * dt));

    const b = this._blink;
    let blink = 0;
    b.next -= dt;
    if (!b.on && b.next <= 0) { b.on = true; b.t = 0; }
    if (b.on) {
      b.t += dt;
      if (b.t >= 0.16) { b.on = false; b.next = 2 + Math.random() * 3; }
      else blink = Math.sin((Math.PI * b.t) / 0.16);
    }

    // body (patrol/spin in outer space, jump scaled with the model)
    this.rig.position.set(P.x * SCALE + pat.x, P.jump * SCALE, 0);
    this.rig.rotation.y = this.spin + pat.heading;
    this.pivot.position.y = P.by;
    this.pivot.rotation.set(P.rx, P.ry, P.rz);
    this.pivot.scale.set(1 - P.sq * 0.5, 1 + P.sq, 1 - P.sq * 0.5);
    this.shadow.position.x = pat.x;
    this.shadow.scale.setScalar(Math.max(0.4, 1 - P.jump * 0.8));

    // effects
    this.fx.position.y = P.jump;
    for (const s of this.sparks) {
      const frac = (t * 0.55 + s.ph) % 1, ang = s.a + t * 1.2;
      s.m.visible = P.spark > 0.02;
      if (!s.m.visible) continue;
      s.m.position.set(Math.cos(ang) * s.r, 0.3 + frac * 1.9, Math.sin(ang) * s.r * 0.6);
      const sc = Math.max(0.0001, Math.sin(Math.PI * frac) * P.spark) * s.size;
      s.m.scale.set(sc, sc * 1.6, sc);
      s.m.rotation.y = t * 3;
    }
    for (const d of this.dashes) {
      const sc = P.dash * (0.8 + 0.2 * Math.sin(t * 16 + d.ph));
      d.m.visible = P.dash > 0.02;
      d.m.scale.setScalar(Math.max(sc, 0.0001));
    }

    if (!this.loaded) return;

    // bones — the actual rigged animation
    const bn = this.bones;
    bn.wingL.rotation.set(-P.sL, 0, -P.wL);
    bn.wingR.rotation.set(-P.sR, 0, P.wR);
    bn.tail.rotation.set(P.tailUp, P.tail, 0);
    bn.jaw.rotation.set(P.jaw * 0.5, 0, 0);
    bn.sprout.rotation.set(0, 0, P.sprout * 0.5);
    bn.footL.position.set(PIVOT.footL[0], PIVOT.footL[1] + P.fLy, PIVOT.footL[2] + P.fLz);
    bn.footR.position.set(PIVOT.footR[0], PIVOT.footR[1] + P.fRy, PIVOT.footR[2] + P.fRz);

    // eyes: blink + sad lids + happy arcs + worried brows
    const closed = Math.min(1, Math.max(P.lid, blink, P.arc));
    for (const e of this.eyes) {
      e.lid.visible = closed > 0.03;
      e.lid.scale.y = Math.max(closed, 0.001);
      e.lid.rotation.z = -e.side * 0.35 * P.lid;
      e.arc.visible = P.arc > 0.5;
      e.brow.visible = P.brow > 0.03;
      if (e.brow.visible) { e.brow.scale.setScalar(P.brow); e.brow.rotation.z = -e.side * 0.38; }
    }
  }

  dispose() {
    // Shared GLB geometry/material/textures stay cached for other
    // mascots; only this instance's overlays/fx/skeleton are dropped.
    if (this.mesh && this.mesh.skeleton) this.mesh.skeleton.dispose();
    this.group.traverse((o) => {
      if (o.userData && o.userData.shared) return;
      if (o.geometry) o.geometry.dispose();
      if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose());
    });
  }
}
