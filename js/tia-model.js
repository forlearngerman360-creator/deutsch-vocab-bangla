// Tia 3D model — GPT version supplied by AL (2026-12-20), replacing the
// Gemini version (kept locally as tia-model-gemini.js.bak, not pushed).
// Design unchanged; small bug fixes marked "FIX:" below.
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

export class TiaModel {
    constructor() {
        this.group = new THREE.Group();
        this.group.name = 'TiaMascot';
        this.clock = 0;
        this.mood = 'idle';
        this.previousMood = 'idle';
        this.moodTransition = 1;
        this.transitionDuration = 0.45;
        this._spinY = 0; // FIX: celebrate spin accumulator
        this.parts = {};
        this.materials = {};
        this._createMaterials();
        this._createLighting();
        this._createBody();
        this._createFace();
        this._createWings();
        this._createFeet();
        this._createHeadDecoration();
        this._createSparkles();
        this.group.scale.setScalar(1);
        this._moodSettings = {
            idle: { bodyTilt: 0, faceTilt: 0, wingLeft: 0.08, wingRight: -0.08, wingHeight: 0, footLift: 0, bodyScale: 1, beakOpen: 0.05, eyeScale: 1, headDroop: 0, pointWing: 0, spin: 0, bounce: 0, happyEyes: false },
            walk: { bodyTilt: 0.08, faceTilt: 0, wingLeft: -0.15, wingRight: 0.15, wingHeight: 0, footLift: 0.35, bodyScale: 1, beakOpen: 0.02, eyeScale: 1, headDroop: 0, pointWing: 0, spin: 0, bounce: 0, happyEyes: false },
            happy: { bodyTilt: 0, faceTilt: 0, wingLeft: -1.05, wingRight: 1.05, wingHeight: 0.35, footLift: 0.45, bodyScale: 1, beakOpen: 0.65, eyeScale: 0.15, headDroop: 0, pointWing: 0, spin: 0, bounce: 0.35, happyEyes: true },
            sad: { bodyTilt: -0.04, faceTilt: -0.12, wingLeft: 0.65, wingRight: -0.65, wingHeight: -0.25, footLift: 0, bodyScale: 0.98, beakOpen: 0, eyeScale: 0.85, headDroop: 0.25, pointWing: 0, spin: 0, bounce: 0, happyEyes: false },
            curious: { bodyTilt: 0, faceTilt: -0.22, wingLeft: 0.1, wingRight: -0.65, wingHeight: 0, footLift: 0, bodyScale: 1, beakOpen: 0.12, eyeScale: 1, headDroop: 0, pointWing: 1, spin: 0, bounce: 0, happyEyes: false },
            celebrate: { bodyTilt: 0, faceTilt: 0, wingLeft: -1.2, wingRight: 1.2, wingHeight: 0.4, footLift: 0.4, bodyScale: 1, beakOpen: 0.7, eyeScale: 0.15, headDroop: 0, pointWing: 0, spin: 1, bounce: 0.4, happyEyes: true },
            talk: { bodyTilt: 0, faceTilt: 0, wingLeft: 0.05, wingRight: -0.05, wingHeight: 0, footLift: 0, bodyScale: 1, beakOpen: 0.45, eyeScale: 1, headDroop: 0, pointWing: 0, spin: 0, bounce: 0, happyEyes: false }
        };
        this._current = { ...this._moodSettings.idle };
        this._target = { ...this._moodSettings.idle };
        this.setMood('idle');
    }

    _createMaterials() {
        const createMaterial = (color, roughness = 0.32, metalness = 0) =>
            new THREE.MeshStandardMaterial({ color, roughness, metalness });
        this.materials.green = createMaterial('#65C83D', 0.3);
        this.materials.greenLight = createMaterial('#83E34B', 0.32);
        this.materials.greenDark = createMaterial('#399B2D', 0.38);
        this.materials.greenFeather = createMaterial('#72D344', 0.32);
        this.materials.cream = createMaterial('#FFF1D4', 0.42);
        this.materials.belly = createMaterial('#FFF0D2', 0.45);
        this.materials.orange = createMaterial('#FF9E19', 0.28);
        this.materials.orangeDark = createMaterial('#DB7110', 0.35);
        this.materials.pink = createMaterial('#FF9BA9', 0.5);
        this.materials.eyeBlack = new THREE.MeshPhysicalMaterial({
            color: '#080A0E', roughness: 0.08, metalness: 0,
            clearcoat: 1, clearcoatRoughness: 0.03
        });
        this.materials.eyeOutline = createMaterial('#513B29', 0.3);
        this.materials.eyeWhite = new THREE.MeshBasicMaterial({ color: '#FFFFFF' });
        this.materials.leaf = createMaterial('#51B932', 0.35);
        this.materials.gold = createMaterial('#FFC329', 0.3, 0.04);
        this.materials.mouth = createMaterial('#7C2819', 0.45);
    }

    _createLighting() {
        const ambient = new THREE.AmbientLight('#FFFFFF', 1.8);
        this.group.add(ambient);
        const key = new THREE.DirectionalLight('#FFF4DF', 3.0);
        key.position.set(-4, 6, 7);
        this.group.add(key);
        const fill = new THREE.DirectionalLight('#D7F9FF', 1.5);
        fill.position.set(5, 2, 5);
        this.group.add(fill);
        const rim = new THREE.DirectionalLight('#B5FF8C', 2.2);
        rim.position.set(0, 5, -5);
        this.group.add(rim);
    }

    _sphere(parent, name, material, position, scale, segments = 32) {
        const geometry = new THREE.SphereGeometry(1, segments, Math.max(16, segments / 2));
        const mesh = new THREE.Mesh(geometry, material);
        mesh.name = name;
        mesh.position.set(...position);
        mesh.scale.set(...scale);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        parent.add(mesh);
        return mesh;
    }

    _group(parent, name, position = [0, 0, 0]) {
        const group = new THREE.Group();
        group.name = name;
        group.position.set(...position);
        parent.add(group);
        return group;
    }

    _capsule(parent, name, material, position, radius, length) {
        const geometry = new THREE.CapsuleGeometry(radius, length, 4, 12);
        const mesh = new THREE.Mesh(geometry, material);
        mesh.name = name;
        mesh.position.set(...position);
        mesh.castShadow = true;
        parent.add(mesh);
        return mesh;
    }

    _createBody() {
        const bodyGroup = this._group(this.group, 'BodyGroup', [0, 0, 0]);
        this.parts.bodyGroup = bodyGroup;
        const geometry = new THREE.SphereGeometry(1, 48, 40);
        const positions = geometry.attributes.position;
        for (let i = 0; i < positions.count; i++) {
            const y = positions.getY(i);
            const widthFactor = 1 + (-y * 0.13);
            positions.setX(i, positions.getX(i) * widthFactor);
            positions.setZ(i, positions.getZ(i) * widthFactor);
        }
        geometry.computeVertexNormals();
        const body = new THREE.Mesh(geometry, this.materials.green);
        body.name = 'TiaUnifiedBody';
        body.position.set(0, 1.12, 0);
        body.scale.set(0.77, 1.05, 0.60);
        body.castShadow = true;
        body.receiveShadow = true;
        bodyGroup.add(body);
        this.parts.body = body;
        this.parts.belly = this._sphere(bodyGroup, 'CreamBelly', this.materials.belly,
            [0, 0.93, 0.545], [0.49, 0.53, 0.075], 40);
        const faceRig = this._group(bodyGroup, 'FaceRig', [0, 1.92, 0.47]);
        this.parts.faceRig = faceRig;
        this.parts.face = this._sphere(faceRig, 'CreamFaceMask', this.materials.cream,
            [0, 0, 0], [0.665, 0.57, 0.145], 48);
        this.parts.face.position.z = 0.015;
    }

    _createFace() {
        const face = this.parts.faceRig;
        this.parts.eyes = [];
        for (const side of [-1, 1]) {
            const eyeGroup = this._group(face, side === -1 ? 'LeftEye' : 'RightEye',
                [side * 0.285, 0.105, 0.145]);
            this._sphere(eyeGroup, 'EyeOuterRing', this.materials.eyeOutline,
                [0, 0, 0], [0.225, 0.25, 0.065], 32);
            const pupil = this._sphere(eyeGroup, 'HugeBlackEye', this.materials.eyeBlack,
                [0, 0, 0.043], [0.198, 0.221, 0.078], 40);
            const highlight = this._sphere(eyeGroup, 'EyeHighlight', this.materials.eyeWhite,
                [-0.064, 0.092, 0.113], [0.047, 0.053, 0.018], 20);
            this._sphere(eyeGroup, 'EyeSmallHighlight', this.materials.eyeWhite,
                [0.075, -0.045, 0.113], [0.018, 0.021, 0.012], 16);
            this.parts.eyes.push({ group: eyeGroup, pupil, highlight, baseScale: pupil.scale.clone() });
        }
        this.parts.cheeks = [];
        for (const side of [-1, 1]) {
            const cheek = this._sphere(face,
                side === -1 ? 'LeftRosyCheek' : 'RightRosyCheek', this.materials.pink,
                [side * 0.475, -0.19, 0.13], [0.14, 0.105, 0.035], 28);
            this.parts.cheeks.push(cheek);
        }
        const beak = this._group(face, 'BeakGroup', [0, -0.105, 0.235]);
        this.parts.beak = beak;
        const upperBeakGeometry = new THREE.ConeGeometry(0.115, 0.19, 5, 1);
        const upperBeak = new THREE.Mesh(upperBeakGeometry, this.materials.orange);
        upperBeak.position.set(0, -0.005, 0.015);
        // FIX: cone apex points +Y by default (up, into the face). Rotate so
        // the tip points down-forward like a parrot beak, slightly flattened.
        upperBeak.rotation.x = Math.PI - 0.35;
        upperBeak.scale.set(1.15, 1, 0.75);
        upperBeak.castShadow = true;
        beak.add(upperBeak);
        this.parts.upperBeak = upperBeak;
        this.parts.mouth = this._sphere(beak, 'MouthInterior', this.materials.mouth,
            [0, -0.055, 0.075], [0.072, 0.025, 0.015], 20);
        this.parts.lowerBeak = this._sphere(beak, 'LowerBeak', this.materials.orangeDark,
            [0, -0.095, 0.065], [0.074, 0.035, 0.035], 20);
        this.parts.brows = [];
        for (const side of [-1, 1]) {
            const brow = this._capsule(face, 'Eyebrow', this.materials.greenDark,
                [side * 0.28, 0.37, 0.13], 0.018, 0.09);
            brow.rotation.z = side * -0.15;
            this.parts.brows.push(brow);
        }
        this.parts.happyEyes = [];
        for (const side of [-1, 1]) {
            // FIX: control point was below the endpoints, making a ∪ (smile)
            // arc; happy closed eyes are ∩, so the control point goes above.
            const curve = new THREE.QuadraticBezierCurve3(
                new THREE.Vector3(-0.15, 0.01, 0),
                new THREE.Vector3(0, 0.11, 0),
                new THREE.Vector3(0.15, 0.01, 0)
            );
            const geometry = new THREE.TubeGeometry(curve, 16, 0.022, 8, false);
            const happyEye = new THREE.Mesh(geometry, this.materials.eyeOutline);
            happyEye.position.set(side * 0.285, 0.105, 0.22);
            happyEye.visible = false;
            face.add(happyEye);
            this.parts.happyEyes.push(happyEye);
        }
    }

    _createWing(side) {
        const name = side === -1 ? 'LeftWing' : 'RightWing';
        const pivot = this._group(this.parts.bodyGroup, name + 'Pivot',
            [side * 0.68, 1.30, 0.02]);
        this.parts[name] = pivot;
        this._sphere(pivot, 'WingBase', this.materials.greenDark,
            [side * 0.055, 0, 0], [0.24, 0.32, 0.17], 28);
        const featherOffsets = [
            [-0.10, -0.18, 0.02], [-0.02, -0.08, 0.035],
            [0.08, 0.02, 0.045], [0.15, 0.12, 0.035]
        ];
        featherOffsets.forEach((offset, index) => {
            const feather = this._sphere(pivot, 'WingFeather' + index,
                index % 2 === 0 ? this.materials.green : this.materials.greenFeather,
                [side * offset[0], offset[1], offset[2]], [0.105, 0.205, 0.095], 24);
            feather.rotation.z = side * -0.45;
        });
        this._sphere(pivot, 'WingTip', this.materials.greenLight,
            [side * 0.12, 0.23, 0.04], [0.095, 0.15, 0.085], 20);
        return pivot;
    }

    _createWings() {
        this.parts.leftWing = this._createWing(-1);
        this.parts.rightWing = this._createWing(1);
    }

    _createFeet() {
        this.parts.feet = [];
        for (const side of [-1, 1]) {
            const footGroup = this._group(this.parts.bodyGroup,
                side === -1 ? 'LeftFoot' : 'RightFoot', [side * 0.29, 0.115, 0.12]);
            const ankle = this._sphere(footGroup, 'FootAnkle', this.materials.orange,
                [0, 0.04, 0], [0.105, 0.105, 0.11], 20);
            for (let i = -1; i <= 1; i++) {
                const toe = this._capsule(footGroup, 'Toe', this.materials.orange,
                    [i * 0.065, -0.025, 0.105], 0.045, 0.095);
                toe.rotation.x = Math.PI / 2;
                toe.rotation.z = -i * 0.16;
            }
            this.parts.feet.push({ group: footGroup, ankle });
        }
    }

    _createLeafMesh(material, name) {
        const shape = new THREE.Shape();
        shape.moveTo(0, 0);
        shape.bezierCurveTo(-0.24, 0.12, -0.28, 0.42, 0, 0.53);
        shape.bezierCurveTo(0.28, 0.42, 0.24, 0.12, 0, 0);
        const geometry = new THREE.ExtrudeGeometry(shape, {
            depth: 0.035, bevelEnabled: true, bevelSegments: 2,
            steps: 1, bevelSize: 0.012, bevelThickness: 0.012
        });
        const mesh = new THREE.Mesh(geometry, material);
        mesh.name = name;
        mesh.castShadow = true;
        return mesh;
    }

    _createHeadDecoration() {
        const decoration = this._group(this.parts.bodyGroup, 'HeadDecoration', [0, 2.15, 0.02]);
        this.parts.decoration = decoration;
        const leaf = this._createLeafMesh(this.materials.leaf, 'GreenLeaf');
        leaf.position.set(-0.12, 0.07, 0.02);
        leaf.rotation.z = -0.55;
        leaf.rotation.x = -0.18;
        decoration.add(leaf);
        const veinGeometry = new THREE.BufferGeometry().setFromPoints([
            new THREE.Vector3(-0.12, 0.07, 0.065),
            new THREE.Vector3(-0.19, 0.30, 0.065)
        ]);
        decoration.add(new THREE.Line(veinGeometry,
            new THREE.LineBasicMaterial({ color: '#A0E979' })));
        const feather = this._createLeafMesh(this.materials.gold, 'GoldenFeather');
        feather.scale.set(0.78, 1.2, 0.85);
        feather.position.set(0.12, 0.08, 0.035);
        feather.rotation.z = 0.48;
        feather.rotation.x = -0.12;
        decoration.add(feather);
        const shaftGeometry = new THREE.BufferGeometry().setFromPoints([
            new THREE.Vector3(0.12, 0.08, 0.08),
            new THREE.Vector3(0.24, 0.60, 0.08)
        ]);
        decoration.add(new THREE.Line(shaftGeometry,
            new THREE.LineBasicMaterial({ color: '#EBA20E' })));
    }

    _createSparkles() {
        this.parts.sparkles = [];
        for (let i = 0; i < 8; i++) {
            const sparkleGroup = new THREE.Group();
            const material = new THREE.MeshBasicMaterial({
                color: i % 2 === 0 ? '#FFD34F' : '#FFFFFF'
            });
            const sparkle = new THREE.Mesh(
                new THREE.OctahedronGeometry(0.055, 0), material);
            sparkleGroup.add(sparkle);
            sparkleGroup.position.set(
                Math.cos(i * Math.PI / 4) * 1.05,
                1.4 + Math.sin(i * Math.PI / 4) * 0.9, 0.3);
            sparkleGroup.visible = false;
            this.group.add(sparkleGroup);
            this.parts.sparkles.push(sparkleGroup);
        }
    }

    setMood(name) {
        if (!this._moodSettings[name]) {
            console.warn(`TiaModel: Unknown mood "${name}"`);
            return;
        }
        if (this.mood === name) return;
        this.previousMood = this.mood;
        this.mood = name;
        this._target = { ...this._moodSettings[name] };
        this.moodTransition = 0;
    }

    _lerpMood(deltaTime) {
        this.moodTransition = Math.min(1,
            this.moodTransition + deltaTime / this.transitionDuration);
        const t = this.moodTransition;
        const smooth = t * t * (3 - 2 * t);
        for (const key of Object.keys(this._target)) {
            if (key === 'happyEyes') {
                this._current[key] = this._target[key];
                continue;
            }
            this._current[key] = THREE.MathUtils.lerp(
                this._current[key], this._target[key], smooth);
        }
    }

    update(deltaTime = 1 / 60) {
        const dt = Math.min(deltaTime, 0.05);
        this.clock += dt;
        this._lerpMood(dt);
        const time = this.clock;
        const mood = this.mood;
        const p = this._current;
        const body = this.parts.bodyGroup;
        const face = this.parts.faceRig;
        const leftWing = this.parts.leftWing;
        const rightWing = this.parts.rightWing;
        let bob = Math.sin(time * 2.5) * 0.035;
        let rotation = 0;
        let leftWingRotation = p.wingLeft;
        let rightWingRotation = p.wingRight;
        let footLeft = 0;
        let footRight = 0;
        let faceTilt = p.faceTilt;
        let bounce = 0;

        if (mood === 'idle') {
            bob = Math.sin(time * 2.4) * 0.035;
            leftWingRotation += Math.sin(time * 2.1) * 0.06;
            rightWingRotation -= Math.sin(time * 2.1) * 0.06;
            const wave = Math.max(0, Math.sin(time * 0.75 - 1.5));
            rightWingRotation -= wave * 0.5;
            const blinkCycle = time % 4.2;
            let blink = 1;
            if (blinkCycle > 3.85 && blinkCycle < 4.05) blink = 0.12;
            this._setEyeScale(blink);
        } else if (mood === 'walk') {
            const walkSpeed = 8;
            bob = Math.abs(Math.sin(time * walkSpeed)) * 0.09;
            rotation = Math.sin(time * walkSpeed) * 0.12;
            footLeft = Math.max(0, Math.sin(time * walkSpeed)) * 0.28;
            footRight = Math.max(0, Math.sin(time * walkSpeed + Math.PI)) * 0.28;
            leftWingRotation += Math.sin(time * walkSpeed) * 0.18;
            rightWingRotation += Math.sin(time * walkSpeed + Math.PI) * 0.18;
            faceTilt = Math.sin(time * walkSpeed) * 0.025;
            this._setEyeScale(1);
        } else if (mood === 'happy') {
            bounce = Math.abs(Math.sin(time * 5)) * 0.30;
            bob = bounce;
            leftWingRotation = -1.05 + Math.sin(time * 5) * 0.12;
            rightWingRotation = 1.05 - Math.sin(time * 5) * 0.12;
            footLeft = 0.2;
            footRight = 0.2;
            this._setHappyEyes(true);
        } else if (mood === 'sad') {
            bob = Math.sin(time * 1.2) * 0.018;
            leftWingRotation = 0.7 + Math.sin(time * 1.3) * 0.04;
            rightWingRotation = -0.7 - Math.sin(time * 1.3) * 0.04;
            faceTilt = -0.16;
            this._setEyeScale(0.85);
            this._setWorriedBrows(true);
        } else if (mood === 'curious') {
            bob = Math.sin(time * 2) * 0.025;
            faceTilt = -0.24 + Math.sin(time * 1.8) * 0.025;
            rightWingRotation = -0.95;
            leftWingRotation = 0.08;
            this._lookAtPoint();
            this._setEyeScale(1);
        } else if (mood === 'celebrate') {
            bounce = Math.abs(Math.sin(time * 7)) * 0.36;
            bob = bounce;
            rotation = Math.sin(time * 3) * 0.24;
            leftWingRotation = -1.1 + Math.sin(time * 9) * 0.35;
            rightWingRotation = 1.1 - Math.sin(time * 9) * 0.35;
            footLeft = Math.abs(Math.sin(time * 7)) * 0.3;
            footRight = Math.abs(Math.sin(time * 7 + Math.PI)) * 0.3;
            this._setHappyEyes(true);
            this._updateSparkles(true, time);
            // FIX: celebrate had spin:1 in settings but rotation.y was never
            // applied — the dance now actually spins (mod 2π, no unwind).
            this._spinY = (this._spinY + dt * 5) % (Math.PI * 2);
        } else if (mood === 'talk') {
            bob = Math.sin(time * 4) * 0.025;
            faceTilt = Math.sin(time * 3) * 0.035;
            const talking = Math.abs(Math.sin(time * 9));
            this.parts.beak.scale.y = 0.85 + talking * 0.7;
            // FIX: mouth base scale.y is 0.025 (unit sphere); writing
            // 0.3+talking*1.5 made a giant ellipsoid. Scale relative to base.
            this.parts.mouth.scale.y = 0.025 + talking * 0.055;
            this.parts.lowerBeak.position.y = -0.095 - talking * 0.045;
            this._setEyeScale(1);
        }

        // FIX: ease spin back to facing forward after celebrate ends.
        if (mood !== 'celebrate' && this._spinY !== 0) {
            const target = this._spinY > Math.PI ? Math.PI * 2 : 0;
            this._spinY += (target - this._spinY) * Math.min(1, dt * 8);
            if (Math.abs(target - this._spinY) < 0.01) this._spinY = 0;
        }
        body.rotation.y = this._spinY;

        // FIX: pupil look offset from curious used to stick in other moods.
        if (mood !== 'curious') {
            for (const eye of this.parts.eyes) eye.pupil.position.x = 0;
        }

        body.position.y = bob;
        body.rotation.z = rotation + p.bodyTilt;
        body.scale.set(1, p.bodyScale, 1);
        face.rotation.z = faceTilt;
        leftWing.rotation.z = leftWingRotation;
        rightWing.rotation.z = rightWingRotation;
        leftWing.position.y = 1.30 + p.wingHeight;
        rightWing.position.y = 1.30 + p.wingHeight;
        this.parts.feet[0].group.position.y = 0.115 + footLeft;
        this.parts.feet[1].group.position.y = 0.115 + footRight;
        this.parts.feet[0].group.rotation.z = footLeft * 0.4;
        this.parts.feet[1].group.rotation.z = -footRight * 0.4;

        if (mood !== 'talk') {
            this.parts.beak.scale.y = THREE.MathUtils.lerp(
                this.parts.beak.scale.y, 1 + p.beakOpen * 0.35, 0.15);
            this.parts.mouth.scale.y = THREE.MathUtils.lerp(
                this.parts.mouth.scale.y, 0.012 + p.beakOpen * 0.045, 0.15);
            this.parts.lowerBeak.position.y = -0.095 - p.beakOpen * 0.035;
        }

        if (mood !== 'happy' && mood !== 'celebrate') this._setHappyEyes(false);
        if (mood !== 'sad') this._setWorriedBrows(false);
        if (mood !== 'celebrate') this._updateSparkles(false, time);

        this.parts.decoration.rotation.z = Math.sin(time * 2) * 0.035;
        this.parts.decoration.rotation.x = Math.sin(time * 1.8) * 0.025;
    }

    _setEyeScale(value) {
        // FIX: was scaling only the pupil, leaving the eye ring and
        // highlights full-size during blink/sad. Squash the whole eye group.
        for (const eye of this.parts.eyes) eye.group.scale.y = value;
    }

    _setHappyEyes(enabled) {
        this.parts.eyes.forEach((eye) => { eye.group.visible = !enabled; });
        this.parts.happyEyes.forEach(eye => { eye.visible = enabled; });
    }

    _setWorriedBrows(enabled) {
        this.parts.brows.forEach((brow, index) => {
            brow.rotation.z = enabled
                ? (index === 0 ? 0.55 : -0.55)
                : (index === 0 ? 0.15 : -0.15);
            brow.position.y = enabled ? 0.34 : 0.37;
        });
    }

    _lookAtPoint() {
        const offset = Math.sin(this.clock * 1.2) * 0.035;
        for (const eye of this.parts.eyes) eye.pupil.position.x = offset;
    }

    _updateSparkles(enabled, time) {
        this.parts.sparkles.forEach((sparkle, index) => {
            sparkle.visible = enabled;
            if (!enabled) return;
            const phase = time * 4 + index;
            sparkle.scale.setScalar(0.7 + Math.abs(Math.sin(phase)) * 0.6);
            sparkle.rotation.y = phase;
            sparkle.rotation.z = phase * 0.7;
            sparkle.position.y = 1.4 + Math.sin(index * Math.PI / 4) * 0.9
                + Math.sin(phase) * 0.12;
        });
    }

    getMood() { return this.mood; }
    setScale(scale) { this.group.scale.setScalar(scale); }
    setPosition(x, y, z) { this.group.position.set(x, y, z); }
    setRotation(y) { this.group.rotation.y = y; }

    dispose() {
        this.group.traverse(object => {
            if (object.geometry) object.geometry.dispose();
            if (object.material) {
                if (Array.isArray(object.material)) {
                    object.material.forEach(m => m.dispose());
                } else {
                    object.material.dispose();
                }
            }
        });
    }
}
