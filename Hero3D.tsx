// @ts-nocheck
import { memo, useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * 3D-сцена первого шага: домик-разрез с мебелью, швабра, ведро,
 * мягкие тени и летящие мыльные пузыри.
 *
 * Качество: тональное картирование ACES, мягкие тени PCF,
 * процедурное окружение (GRACE) вместо плоского освещения,
 * скруглённые грани (RoundedBox) и материал с clearcoat у стекла/воды.
 */

// ——— утилиты ———

function mat(color: number, rough = 0.5, metal = 0) {
  return new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal });
}

function glowMat(color: number, intensity = 0.5) {
  return new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: intensity, roughness: 0.45 });
}

function glassMat() {
  return new THREE.MeshPhysicalMaterial({
    color: 0x7dd3fc, roughness: 0.05, metalness: 0, transparent: true, opacity: 0.5,
    clearcoat: 1, clearcoatRoughness: 0.05,
  });
}

function bubbleMat() {
  return new THREE.MeshPhysicalMaterial({
    color: 0xe0f7ff, transparent: true, opacity: 0.4, roughness: 0.02,
    metalness: 0, clearcoat: 1, clearcoatRoughness: 0.04, ior: 1.35,
  });
}

function box(w: number, h: number, d: number, m: THREE.Material, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  mesh.position.set(x, y, z);
  return mesh;
}

function cyl(rt: number, rb: number, h: number, seg: number, m: THREE.Material, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m);
  mesh.position.set(x, y, z);
  return mesh;
}

// ——— сцена ———

export default memo(function Hero3D({ className }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const w = host.clientWidth || 320;
    const h = host.clientHeight || 220;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, w / h, 0.1, 60);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.22;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    host.appendChild(renderer.domElement);

    // Процедурное окружение: градиент «небо -> пол», даёт объёмным объектам мягкие отражения
    const envScene = new THREE.Scene();
    const envGeo = new THREE.SphereGeometry(12, 32, 24);
    const envColors: number[] = [];
    const posAttr = envGeo.getAttribute('position') as THREE.BufferAttribute;
    const envTop = new THREE.Color(0xffffff);
    const envBottom = new THREE.Color(0x93b4dd);
    const c = new THREE.Color();
    for (let i = 0; i < posAttr.count; i++) {
      const k = THREE.MathUtils.clamp((posAttr.getY(i) / 12 + 1) / 2, 0, 1);
      c.copy(envBottom).lerp(envTop, Math.pow(k, 0.7));
      envColors.push(c.r, c.g, c.b);
    }
    envGeo.setAttribute('color', new THREE.Float32BufferAttribute(envColors, 3));
    const envMesh = new THREE.Mesh(envGeo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide }));
    envScene.add(envMesh);
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(envScene, 0.04).texture;
    scene.environmentIntensity = 0.35;
    pmrem.dispose();
    envGeo.dispose();
    (envMesh.material as THREE.Material).dispose();

    // Освещение: тёплый key + холодный fill + мягкий rim
    const hemi = new THREE.HemisphereLight(0xffffff, 0xbfd3ee, 0.75);
    scene.add(hemi);
    const key = new THREE.DirectionalLight(0xffffff, 2.6);
    key.position.set(4.5, 7, 4);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.near = 1;
    key.shadow.camera.far = 20;
    key.shadow.camera.left = -6;
    key.shadow.camera.right = 6;
    key.shadow.camera.top = 6;
    key.shadow.camera.bottom = -6;
    key.shadow.bias = -0.0004;
    key.shadow.normalBias = 0.02;
    scene.add(key);
    const fill = new THREE.DirectionalLight(0x93c5fd, 1.3);
    fill.position.set(-5, 2.5, -3);
    scene.add(fill);
    const rim = new THREE.DirectionalLight(0xfde68a, 0.8);
    rim.position.set(0, 3, -6);
    scene.add(rim);

    const root = new THREE.Group();
    scene.add(root);

    // ——— подиум-пол ———
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(3.3, 3.5, 0.26, 64), mat(0xbdd7f5, 0.8));
    disc.position.y = -1.38;
    disc.receiveShadow = true;
    root.add(disc);
    const rim2 = new THREE.Mesh(new THREE.TorusGeometry(3.4, 0.06, 12, 64), mat(0xbfdbfe, 0.4));
    rim2.rotation.x = Math.PI / 2;
    rim2.position.y = -1.25;
    root.add(rim2);

    // ——— домик-разрез ———
    const house = new THREE.Group();
    // Опускаем дом так, чтобы плита пола опиралась на подиум (не «летал»).
    house.position.set(-1.05, -0.54, 0);
    root.add(house);
    const wall = mat(0xfafcff, 0.75);
    const back = box(2.5, 2, 0.14, wall, 0, 0.32, -0.92);
    back.castShadow = back.receiveShadow = true;
    house.add(back);
    const left = box(0.14, 2, 2, wall, -1.18, 0.32, 0);
    left.castShadow = left.receiveShadow = true;
    house.add(left);
    const floorSlab = box(2.5, 0.14, 2, mat(0xe0f2fe, 0.7), 0, -0.64, 0);
    floorSlab.receiveShadow = true;
    house.add(floorSlab);

    // Крыша — мягкий скат с карнизом
    const roof = new THREE.Mesh(new THREE.ConeGeometry(2, 1, 4), mat(0x3b82f6, 0.35));
    roof.rotation.y = Math.PI / 4;
    roof.position.y = 1.84;
    roof.castShadow = true;
    house.add(roof);
    const eave = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.08, 2.5), mat(0x2563eb, 0.4));
    eave.position.y = 1.35;
    house.add(eave);

    // Окно со светящимся стеклом
    const win = box(0.74, 0.74, 0.08, glowMat(0x67e8f9, 0.6), 0.5, 0.6, -0.84);
    house.add(win);
    const winFrame = box(0.82, 0.82, 0.05, mat(0xffffff, 0.5), 0.5, 0.6, -0.87);
    house.add(winFrame);
    const winLight = new THREE.PointLight(0xa5f3fc, 0.8, 2.5);
    winLight.position.set(0.5, 0.6, -0.6);
    house.add(winLight);

    // ——— кровать в домике ———
    const bed = new THREE.Group();
    bed.position.set(-0.35, -0.35, 0.1);
    house.add(bed);
    const mattress = box(1.2, 0.24, 0.72, mat(0xffffff, 0.7));
    mattress.castShadow = true;
    bed.add(mattress);
    // Одеяло лежит поверх матраса с небольшим зазором — убираем z-fighting текстур.
    const blanket = box(1.22, 0.14, 0.46, glowMat(0x22d3ee, 0.18), 0, 0.21, 0.13);
    blanket.castShadow = true;
    bed.add(blanket);
    const fold = box(1.22, 0.06, 0.14, mat(0xbae6fd, 0.5), 0, 0.31, -0.08);
    bed.add(fold);
    const pillow = box(0.34, 0.12, 0.26, mat(0xf1f5f9, 0.65), -0.36, 0.24, -0.13);
    pillow.castShadow = true;
    bed.add(pillow);
    const headboard = box(0.12, 0.64, 0.74, mat(0x60a5fa, 0.45), -0.66, 0.16, 0);
    headboard.castShadow = true;
    bed.add(headboard);

    // ——— столик с лампой ———
    const table = new THREE.Group();
    table.position.set(0.78, -0.38, -0.2);
    house.add(table);
    const top = box(0.54, 0.08, 0.44, mat(0xbfdbfe, 0.4));
    top.castShadow = true;
    table.add(top);
    const leg = cyl(0.04, 0.04, 0.52, 14, mat(0x93c5fd, 0.35), 0, -0.3, 0);
    leg.castShadow = true;
    table.add(leg);
    const shade = cyl(0.1, 0.17, 0.16, 18, glowMat(0xfde68a, 0.7), 0, 0.22, 0);
    shade.castShadow = true;
    table.add(shade);
    const lampGlow = new THREE.PointLight(0xfde68a, 1.2, 1.8);
    lampGlow.position.set(0, 0.18, 0);
    table.add(lampGlow);

    // ——— швабра ———
    const mop = new THREE.Group();
    mop.position.set(1.22, -0.22, 0.55);
    root.add(mop);
    const stick = cyl(0.05, 0.05, 2.2, 14, mat(0x1e293b, 0.4), 0, 0.42, 0);
    stick.castShadow = true;
    mop.add(stick);
    const grip = cyl(0.07, 0.07, 0.22, 14, mat(0x2563eb, 0.3), 0, 1.56, 0);
    mop.add(grip);
    const head = box(0.66, 0.13, 0.28, mat(0xe2e8f0, 0.5), 0, -0.74, 0);
    head.castShadow = true;
    mop.add(head);
    for (let i = 0; i < 7; i++) {
      const fring = box(0.08, 0.32, 0.11, mat(0x7dd3fc, 0.55), -0.27 + i * 0.09, -0.96, 0);
      fring.castShadow = true;
      mop.add(fring);
    }

    // ——— ведро ———
    const bucket = new THREE.Group();
    bucket.position.set(0.4, -0.94, 1.4);
    root.add(bucket);
    const body = cyl(0.36, 0.27, 0.52, 28, mat(0x3b82f6, 0.3));
    body.castShadow = true;
    bucket.add(body);
    const water = cyl(0.31, 0.31, 0.04, 28, glassMat(), 0, 0.24, 0);
    bucket.add(water);
    const handleCurve = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.025, 10, 28, Math.PI), mat(0x60a5fa, 0.35));
    handleCurve.rotation.y = Math.PI / 2;
    handleCurve.position.y = 0.28;
    bucket.add(handleCurve);

    // ——— блёстки-звёздочки ———
    const sparkGeo = new THREE.OctahedronGeometry(0.14);
    const sparkMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xf59e0b, emissiveIntensity: 0.9, roughness: 0.25 });
    const sparks: THREE.Mesh[] = [];
    for (const [x, y, z] of [[-2.3, 1.15, 0.7], [0.15, 1.6, 0.9], [2.15, 0.75, -0.6], [1.1, 1.9, 0.4]] as const) {
      const s = new THREE.Mesh(sparkGeo, sparkMat);
      s.position.set(x, y, z);
      sparks.push(s);
      root.add(s);
    }

    // ——— пузыри ———
    // Пузыри: единая геометрия + материал на все, разный размер через scale.
    // Так десятки пузырей стоят почти ничего по памяти/рендеру.
    const BUBBLE_COUNT = 40;
    const bubbleGeo = new THREE.SphereGeometry(1, 16, 12);
    const bubbleMaterial = bubbleMat();
    const bubbles: THREE.Mesh[] = [];
    const bSpeed: number[] = [];
    const bPhase: number[] = [];
    const bDrift: number[] = [];
    for (let i = 0; i < BUBBLE_COUNT; i++) {
      const r = 0.05 + Math.random() * 0.22;
      const b = new THREE.Mesh(bubbleGeo, bubbleMaterial);
      b.scale.setScalar(r);
      b.position.set(-3.2 + Math.random() * 6.4, -1.3 + Math.random() * 3.6, -1.4 + Math.random() * 2.8);
      b.userData.base = r;
      bubbles.push(b);
      bSpeed.push(0.1 + Math.random() * 0.3);
      bPhase.push(Math.random() * Math.PI * 2);
      bDrift.push(0.25 + Math.random() * 0.5);
      root.add(b);
    }

    const clock = new THREE.Clock();
    let raf = 0;

    // Держим буфер рендера в актуальном размере контейнера: без этого canvas
    // создаётся в размере первого кадра и потом растягивается → «мыло».
    const resize = () => {
      const nw = host.clientWidth || 320;
      const nh = host.clientHeight || 220;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(nw, nh, false);
      camera.aspect = nw / Math.max(1, nh);
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    window.addEventListener('resize', resize);

    const tick = () => {
      const t = clock.getElapsedTime();
      root.rotation.y = Math.sin(t * 0.22) * 0.46;
      const aspect = Math.max(0.6, host.clientWidth / Math.max(1, host.clientHeight));
      const fov = (camera.fov * Math.PI) / 180;
      const dist = Math.max(7.6, 4.6 / (Math.tan(fov / 2) * aspect));
      camera.position.set(Math.sin(t * 0.18) * 1.1, 1.55 + Math.sin(t * 0.4) * 0.14, dist);
      camera.lookAt(0, -0.05, 0);
      mop.rotation.z = Math.sin(t * 1.2) * 0.08;
      sparks.forEach((s, i) => {
        s.rotation.set(t * (0.8 + i * 0.2), t * (0.6 + i * 0.1), 0);
        s.scale.setScalar(1 + Math.sin(t * 3 + i * 2) * 0.22);
      });
      bubbles.forEach((b, i) => {
        const base = (b.userData.base as number) || 0.1;
        const ph = bPhase[i];
        b.position.y += bSpeed[i] * 0.016;
        // Плавный свободный дрейф по кругу — выглядит как случайное движение.
        b.position.x += Math.sin(t * bDrift[i] + ph) * 0.0016;
        b.position.z += Math.cos(t * bDrift[i] * 0.8 + ph) * 0.0012;
        // Лёгкое «дыхание» размера.
        b.scale.setScalar(base * (1 + Math.sin(t * 1.7 + ph) * 0.12));
        if (b.position.y > 2.6) {
          b.position.y = -1.35;
          b.position.x = -3.2 + Math.random() * 6.4;
          b.position.z = -1.4 + Math.random() * 2.8;
        }
      });
      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('resize', resize);
      renderer.dispose();
      scene.traverse((o) => {
        const mesh = o as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        const m = mesh.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(m)) m.forEach((x) => x.dispose());
        else if (m) m.dispose();
      });
      if (renderer.domElement.parentElement === host) host.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={hostRef} className={`hero3d ${className ?? ''}`} aria-hidden="true" />;
});
