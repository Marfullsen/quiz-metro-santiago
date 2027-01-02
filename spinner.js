import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

window.createSpinner = container => {
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x4a90d9);
    scene.fog = new THREE.FogExp2(0x4a90d9, 0.008);

    const camera = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, 0.1, 1000);
    camera.position.set(0, 0, 6);
    

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(innerWidth, innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, -0.5, 0);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minDistance = 4;
    controls.maxDistance = 20;
    controls.maxPolarAngle = Math.PI * 0.85;
    controls.enabled = false;
    renderer.domElement.style.cursor = 'pointer';

    function createSkyTexture() {
        const c = document.createElement('canvas');
        c.width = 1024; c.height = 512;
        const ctx = c.getContext('2d');
        const grad = ctx.createLinearGradient(0, 0, 0, c.height);
        grad.addColorStop(0.0, '#1f64b8');
        grad.addColorStop(0.42, '#4a90d9');
        grad.addColorStop(0.75, '#8ec5f5');
        grad.addColorStop(1.0, '#d8ecfc');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, c.width, c.height);
        for (let i = 0; i < 48; i++) {
        const x = Math.random() * c.width;
        const y = Math.random() * c.height * 0.65;
        const rx = 50 + Math.random() * 140;
        const ry = 14 + Math.random() * 34;
        const cg = ctx.createRadialGradient(x, y, 2, x, y, rx);
        cg.addColorStop(0, 'rgba(255, 255, 255, 0.24)');
        cg.addColorStop(1, 'rgba(255, 255, 255, 0.0)');
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(1, ry / rx);
        ctx.fillStyle = cg;
        ctx.beginPath();
        ctx.arc(0, 0, rx, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        }
        const tex = new THREE.CanvasTexture(c);
        tex.colorSpace = THREE.SRGBColorSpace;
        return tex;
    }

    const skyTex = createSkyTexture();
    scene.add(new THREE.Mesh(
        new THREE.SphereGeometry(80, 32, 24),
        new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, depthWrite: false })
    ));

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    envScene.add(new THREE.Mesh(
        new THREE.SphereGeometry(10, 16, 12),
        new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide })
    ));
    scene.environment = pmrem.fromScene(envScene, 0.04).texture;
    pmrem.dispose();

    function createBrushedMetalTexture() {
        const c = document.createElement('canvas');
        c.width = 512; c.height = 128;
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#b0b0b0';
        ctx.fillRect(0, 0, c.width, c.height);
        for (let i = 0; i < 650; i++) {
        const y = Math.random() * c.height;
        const alpha = 0.04 + Math.random() * 0.1;
        ctx.fillStyle = Math.random() > 0.5 ? `rgba(255,255,255,${alpha})` : `rgba(40,40,40,${alpha})`;
        ctx.fillRect(0, y, c.width, 1 + Math.random() * 1.5);
        }
        const tex = new THREE.CanvasTexture(c);
        tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
        tex.repeat.set(4, 1);
        return tex;
    }

    const brushedTex = createBrushedMetalTexture();
    scene.add(new THREE.HemisphereLight(0xdff0ff, 0x3b4d5e, 0.85));

    const sunLight = new THREE.DirectionalLight(0xfff7e8, 1.85);
    sunLight.position.set(5, 8, 6);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(2048, 2048);
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0x88bfff, 0.65);
    rimLight.position.set(-5, 3, -6);
    scene.add(rimLight);

    const metalMaterial = new THREE.MeshStandardMaterial({ color: 0xb0b0b0, map: brushedTex, roughnessMap: brushedTex, metalness: 0.88, roughness: 0.24 });
    const darkMetalMaterial = new THREE.MeshStandardMaterial({ color: 0x555555, metalness: 0.78, roughness: 0.36 });
    const diamondMaterial = new THREE.MeshPhysicalMaterial({ color: '#cc2233', metalness: 0.12, roughness: 0.22, clearcoat: 0.9, clearcoatRoughness: 0.12 });
    const backFaceMaterial = new THREE.MeshStandardMaterial({ color: 0x881122, metalness: 0.15, roughness: 0.45 });

    const rootGroup = new THREE.Group();
    rootGroup.rotation.x = -0.1;
    rootGroup.rotation.z = 0.03;
    scene.add(rootGroup);

    const spinnerGroup = new THREE.Group();
    rootGroup.add(spinnerGroup);

    const ringOuterShape = new THREE.Shape();
    ringOuterShape.absellipse(0, 0, 2.75, 2.02, 0, Math.PI * 2, false, 0);
    const ringHole = new THREE.Path();
    ringHole.absellipse(0, 0, 2.38, 1.66, 0, Math.PI * 2, true, 0);
    ringOuterShape.holes.push(ringHole);

    const ringGeo = new THREE.ExtrudeGeometry(ringOuterShape, { depth: 0.42, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.025, bevelSegments: 4, curveSegments: 96 });
    ringGeo.center();
    const mainRing = new THREE.Mesh(ringGeo, metalMaterial);
    mainRing.castShadow = true;
    mainRing.receiveShadow = true;
    spinnerGroup.add(mainRing);

    const innerRimShape = new THREE.Shape();
    innerRimShape.absellipse(0, 0, 2.39, 1.67, 0, Math.PI * 2, false, 0);
    const innerRimHole = new THREE.Path();
    innerRimHole.absellipse(0, 0, 2.32, 1.6, 0, Math.PI * 2, true, 0);
    innerRimShape.holes.push(innerRimHole);

    const innerRimGeo = new THREE.ExtrudeGeometry(innerRimShape, { depth: 0.45, bevelEnabled: false, curveSegments: 84 });
    innerRimGeo.center();
    spinnerGroup.add(new THREE.Mesh(innerRimGeo, darkMetalMaterial));

    const axleGeo = new THREE.CylinderGeometry(0.055, 0.055, 6.0, 24);
    axleGeo.rotateZ(Math.PI / 2);
    const axle = new THREE.Mesh(axleGeo, darkMetalMaterial);
    axle.castShadow = true;
    spinnerGroup.add(axle);

    function createDiamond(xPos) {
        const group = new THREE.Group();
        const shape = new THREE.Shape();
        shape.moveTo(0, 1.24).lineTo(0.72, 0).lineTo(0, -1.24).lineTo(-0.72, 0).closePath();

        const frontGeo = new THREE.ExtrudeGeometry(shape, { depth: 0.24, bevelEnabled: true, bevelThickness: 0.035, bevelSize: 0.028, bevelSegments: 3 });
        frontGeo.center();
        const frontMesh = new THREE.Mesh(frontGeo, diamondMaterial);
        frontMesh.castShadow = true;
        frontMesh.receiveShadow = true;
        group.add(frontMesh);

        const backGeo = new THREE.ExtrudeGeometry(shape, { depth: 0.08, bevelEnabled: false });
        backGeo.center();
        const backMesh = new THREE.Mesh(backGeo, backFaceMaterial);
        backMesh.position.z = -0.14;
        group.add(backMesh);

        group.position.set(xPos, 0, 0);
        return group;
    }

    const spacing = 1.48;
    spinnerGroup.add(createDiamond(-spacing), createDiamond(0), createDiamond(spacing));

    const yokePoints = [];
    for (let i = 0; i <= 36; i++) {
        const theta = Math.PI + (i / 36) * Math.PI;
        yokePoints.push(new THREE.Vector3(Math.cos(theta) * 2.98, Math.sin(theta) * 2.28, 0));
    }
    const yoke = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(yokePoints), 72, 0.11, 20, false), darkMetalMaterial);
    yoke.castShadow = true;
    rootGroup.add(yoke);

    function createSideBracket(side) {
        const bGroup = new THREE.Group();
        const block = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.56, 0.34), darkMetalMaterial);
        block.position.set(side * 2.98, 0, 0);
        block.castShadow = true;
        bGroup.add(block);

        const capGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.42, 20);
        capGeo.rotateZ(Math.PI / 2);
        const cap = new THREE.Mesh(capGeo, metalMaterial);
        cap.position.set(side * 3.12, 0, 0);
        bGroup.add(cap);
        return bGroup;
    }

    rootGroup.add(createSideBracket(-1), createSideBracket(1));

    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.38, 24), metalMaterial);
    collar.position.set(0, -2.35, 0);
    collar.castShadow = true;
    rootGroup.add(collar);

    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.19, 4.5, 24), darkMetalMaterial);
    pole.position.set(0, -4.68, 0);
    pole.castShadow = true;
    rootGroup.add(pole);

    const cloudMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.15, side: THREE.DoubleSide });
    for (let i = 0; i < 5; i++) {
        const cloud = new THREE.Mesh(new THREE.PlaneGeometry(20, 10), cloudMat);
        cloud.position.set((Math.random() - 0.5) * 30, (Math.random() - 0.5) * 15 + 5, -15 - Math.random() * 10);
        cloud.rotation.z = Math.random() * 0.3;
        scene.add(cloud);
    }

    let spinVelocity = 0;
    let downX = 0, downY = 0;

    renderer.domElement.addEventListener('pointerdown', (e) => {
        downX = e.clientX;
        downY = e.clientY;
    });

    renderer.domElement.addEventListener('pointerup', (e) => {
        if (Math.hypot(e.clientX - downX, e.clientY - downY) <= 6) {
        spinVelocity += 0.05;
        window.playSound?.('spin');
        }
    });

  const frame = () => {
    spinnerGroup.rotation.x += 0.012 + spinVelocity;
    spinVelocity *= 0.965;
    if (Math.abs(spinVelocity) < 0.0005) spinVelocity = 0;
    controls.update();
    renderer.render(scene, camera);
  };
  return on => {
    if (on) {
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    }
    renderer.setAnimationLoop(on ? frame : null);
  };
};