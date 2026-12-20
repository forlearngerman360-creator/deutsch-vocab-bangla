// tia-model.js — AL's real Meshy 3D Tia (GLB, no rig) with procedural
// mood animation via group transforms. Same interface as before:
// group, setMood(name), update(dt), dispose(), plus ready (Promise).
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { TIA_GLB_BASE64 } from "./tia-glb.js";

const MOODS = ["idle", "walk", "happy", "sad", "curious", "celebrate", "talk"];
const BASE = { x: 0, y: 0, rx: 0, ry: 0, rz: 0, sq: 0, spark: 0 };

// Procedural poses (blended by mood weight, smooth lerp transitions).
const POSES = {
  idle(t, p) {
    p.y = Math.sin(t * 2.2) * 0.05;
    p.sq = Math.sin(t * 2.2 + 1) * 0.018;
    p.rz = Math.sin(t * 1.1) * 0.035;
    p.ry = Math.sin(t * 0.6) * 0.14;
    p.rx = Math.sin(t * 1.1 + 1) * 0.02;
  },
  walk(t, p) {
    const f = t * 7, s = Math.sin(f);
    p.rz = s * 0.16;
    p.y = Math.abs(Math.cos(f)) * 0.09;
    p.ry = s * 0.1; p.rx = 0.05;
    p.sq = Math.abs(s) * 0.02;
  },
  happy(t, p) {
    const u = Math.abs(Math.sin(t * 4.4));
    p.y = u * 0.55;
    p.sq = u * 0.08 - Math.pow(1 - u, 6) * 0.13;
    p.rz = Math.sin(t * 2.2) * 0.08;
    p.ry = Math.sin(t * 4.4) * 0.12;
    p.rx = -0.05; p.spark = 0.6;
  },
  sad(t, p) {
    p.y = -0.1 + Math.sin(t * 1.3) * 0.015;
    p.rx = 0.3;
    p.rz = Math.sin(t * 0.9) * 0.06;
    p.ry = Math.sin(t * 0.9 + 1) * 0.06;
    p.sq = -0.035;
  },
  curious(t, p) {
    p.rz = -0.22 + Math.sin(t * 1.6) * 0.03;
    p.ry = 0.38;
    p.rx = -0.06;
    p.y = Math.sin(t * 2) * 0.03 + 0.04;
    p.sq = 0.02;
  },
  celebrate(t, p) {
    const u = Math.abs(Math.sin(t * 6.5));
    p.y = u * 0.34;
    p.sq = u * 0.05 - Math.pow(1 - u, 6) * 0.08;
    p.rz = Math.sin(t * 3.25) * 0.15;
    p.spark = 1;
  },
  talk(t, p) {
    p.y = Math.sin(t * 4.4) * 0.04;
    p.rx = Math.sin(t * 4.4) * 0.07;
    p.rz = Math.sin(t * 1.7) * 0.045;
    p.ry = Math.sin(t * 1.1) * 0.1;
    p.sq = Math.abs(Math.sin(t * 8.8)) * 0.015;
  },
};

// Parse the GLB once; every mascot instance clones it (shared
// geometry/material/textures, cheap).
let scenePromise = null;
function loadScene() {
  if (!scenePromise) {
    scenePromise = (async () => {
      const bin = atob(TIA_GLB_BASE64);
      const buf = new ArrayBuffer(bin.length);
      const bytes = new Uint8Array(buf);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const loader = new GLTFLoader();
      loader.setMeshoptDecoder(MeshoptDecoder);
      const gltf = await loader.parseAsync(buf, "");
      return gltf.scene;
    })();
  }
  return scenePromise;
}

export class TiaModel {
  static moods = MOODS;

  constructor() {
    this.group = new THREE.Group();
    this.group.name = "TiaGLB";
    this.time = 0;
    this.spin = 0;
    this.mood = "idle";
    this.w = {};
    MOODS.forEach((m) => (this.w[m] = m === "idle" ? 1 : 0));
    this.P = { ...BASE };
    this._tmp = { ...BASE };

    // Studio lighting (model has PBR textures, no lights of its own).
    this.group.add(new THREE.AmbientLight(0xffffff, 1.1));
    this.group.add(new THREE.HemisphereLight(0xffffff, 0xd8f0b8, 0.7));
    const key = new THREE.DirectionalLight(0xfff4e4, 2.4);
    key.position.set(2.5, 4, 5);
    const rim = new THREE.DirectionalLight(0xcfeaff, 1.6);
    rim.position.set(-3, 3, -4);
    const fill = new THREE.DirectionalLight(0xffffff, 0.6);
    fill.position.set(-3, 1, 4);
    for (const l of [key, rim, fill]) {
      l.target.position.set(0, 1.4, 0);
      this.group.add(l, l.target);
    }

    // rig: spin (celebrate) -> tilt (pivot at feet) -> holder (model)
    this.spinG = new THREE.Group();
    this.tiltG = new THREE.Group();
    this.tiltG.position.y = 0.12;
    this.holder = new THREE.Group();
    this.tiltG.add(this.holder);
    this.spinG.add(this.tiltG);
    this.group.add(this.spinG);

    // Celebrate/happy sparkles.
    this.sparks = [];
    const sparkMat = new THREE.MeshBasicMaterial({ color: 0xffd84a });
    for (let i = 0; i < 12; i++) {
      const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.07, 0), sparkMat);
      m.visible = false;
      this.group.add(m);
      this.sparks.push({ m, ph: i / 12, a: (i / 12) * Math.PI * 4.6, r: 1.15 + (i % 3) * 0.25 });
    }

    this.ready = loadScene().then((scene) => {
      const model = scene.clone(true);
      // Center + scale to mascot framing: height 2.85, feet near y=0.12.
      const box = new THREE.Box3().setFromObject(model);
      const size = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());
      const s = 2.85 / size.y;
      model.scale.setScalar(s);
      model.position.set(-center.x * s, -box.min.y * s, -center.z * s);
      this.holder.add(model);
      return true;
    });
  }

  setMood(name) {
    if (!(name in this.w)) { console.warn(`TiaModel: unknown mood "${name}"`); return; }
    this.mood = name;
  }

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

    // Celebrate spin, unwinding to the nearest full turn afterwards.
    this.spin += this.w.celebrate * 5.2 * dt;
    if (this.w.celebrate < 0.35) {
      const target = Math.round(this.spin / (Math.PI * 2)) * Math.PI * 2;
      this.spin += (target - this.spin) * (1 - Math.exp(-7 * dt));
    }

    this.spinG.rotation.y = this.spin;
    this.spinG.position.set(P.x, P.y, 0);
    this.tiltG.rotation.set(P.rx, P.ry, P.rz);
    this.tiltG.scale.set(1 - P.sq * 0.5, 1 + P.sq, 1 - P.sq * 0.5);

    for (const s of this.sparks) {
      const frac = (t * 0.55 + s.ph) % 1, ang = s.a + t * 1.2;
      s.m.visible = P.spark > 0.02;
      if (!s.m.visible) continue;
      s.m.position.set(Math.cos(ang) * s.r, 0.5 + frac * 2.6, Math.sin(ang) * s.r * 0.6);
      const sc = Math.max(0.0001, Math.sin(Math.PI * frac) * P.spark);
      s.m.scale.set(sc, sc * 1.6, sc);
      s.m.rotation.y = t * 3;
    }
  }

  dispose() {
    // Geometry/material/textures are shared across clones: only drop
    // this instance's sparkles; shared GLB resources stay cached.
    for (const s of this.sparks) s.m.geometry.dispose();
  }
}
