// @ts-nocheck
import { useEffect, useRef, useMemo } from 'react';
import * as THREE from 'three';
import * as THREE from 'three';

/*
 * Простые «игрушечные» 3D-модели для каждой работы, собранные из примитивов
 * three.js: мягкий свет, пастельные материалы, лёгкое покачивание.
 */

type Ctx = {
  scene: THREE.Scene;
  group: THREE.Group;
  add: (...o: THREE.Object3D[]) => void;
};

/** Прозрачный материал с управляемой прозрачностью (для «пара» и пылинок). */
const ghost = (color: number) =>
  new THREE.MeshStandardMaterial({ color, roughness: 0.9, transparent: true, opacity: 1 });

type Builder = (ctx: Ctx) => ((t: number) => void) | null;

const M = (color: number, opts: Partial<THREE.MeshStandardMaterialParameters> = {}) =>
  new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0.05, ...opts });

function box(w: number, h: number, d: number, mat: THREE.Material, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  return m;
}

function ball(r: number, mat: THREE.Material, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 18), mat);
  m.position.set(x, y, z);
  return m;
}

const WHITE = M(0xf8fafc);
const BLUE = M(0x93c5fd);
const BLUE_D = M(0x60a5fa);
const TEAL = M(0x67e8f9);
const FOAM = M(0xe0f2fe);
const INK = M(0x334155);

/** Стекло/глянец для бликов. */
const GLASS = new THREE.MeshPhysicalMaterial({
  color: 0xbae6fd, roughness: 0.08, metalness: 0, transmission: 0.55, transparent: true, opacity: 0.8,
});

/** Скорлупа мыльного пузыря. */
function bubble(r: number, x: number, y: number, z: number) {
  const m = new THREE.Mesh(
    new THREE.SphereGeometry(r, 20, 14),
    new THREE.MeshPhysicalMaterial({
      color: 0xe0f7ff, transparent: true, opacity: 0.35, roughness: 0.05, metalness: 0,
      clearcoat: 1, clearcoatRoughness: 0.1,
    })
  );
  m.position.set(x, y, z);
  return m;
}

/* ——— Модели работ ——— */

// Пыль: полка с книгами + летящие «пылинки».
const dust: Builder = ({ add }) => {
  add(box(1.6, 0.1, 0.6, BLUE_D, 0, -0.1, 0));
  add(box(0.12, 0.55, 0.4, WHITE, -0.55, 0.23, 0));
  add(box(0.12, 0.45, 0.4, TEAL, -0.38, 0.18, 0));
  add(box(0.12, 0.5, 0.4, BLUE, -0.22, 0.2, 0));
  const motes: THREE.Mesh[] = [];
  for (let i = 0; i < 7; i++) {
    const p = ball(0.045 + (i % 3) * 0.02, FOAM, -0.6 + i * 0.2, 0.5 + (i % 2) * 0.25, (i % 3) * 0.15 - 0.1);
    motes.push(p);
    add(p);
  }
  return (t) => motes.forEach((p, i) => {
    p.position.y = 0.55 + Math.sin(t * 1.4 + i * 1.7) * 0.16;
    p.position.x += Math.sin(t * 0.8 + i) * 0.0006;
  });
};

// Полы: швабра с ведром и бликующей «помытой» полосой.
const floors: Builder = ({ add }) => {
  const shine = new THREE.Mesh(
    new THREE.PlaneGeometry(2, 1.2),
    new THREE.MeshPhysicalMaterial({ color: 0xa5f3fc, roughness: 0.05, transparent: true, opacity: 0.5 })
  );
  shine.rotation.x = -Math.PI / 2;
  shine.position.y = -0.49;
  add(shine);
  const mop = new THREE.Group();
  const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.5, 12), INK);
  stick.position.y = 0.35;
  mop.add(stick);
  const head = box(0.5, 0.12, 0.24, WHITE, 0, -0.42, 0);
  mop.add(head);
  for (let i = 0; i < 5; i++) mop.add(box(0.06, 0.18, 0.1, FOAM, -0.2 + i * 0.1, -0.56, 0));
  mop.rotation.z = 0.32;
  mop.position.set(0.25, 0.05, 0);
  add(mop);
  const bucket = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.22, 0.42, 20), BLUE_D);
  bucket.position.set(-0.55, -0.28, 0.1);
  add(bucket);
  const water = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.03, 20), GLASS);
  water.position.set(-0.55, -0.1, 0.1);
  add(water);
  const b1 = bubble(0.09, -0.45, 0.05, 0.2);
  const b2 = bubble(0.06, -0.68, 0.15, 0.05);
  add(b1, b2);
  return (t) => {
    mop.rotation.z = 0.32 + Math.sin(t * 1.6) * 0.14;
    mop.position.x = 0.25 + Math.cos(t * 1.6) * 0.12;
    b1.position.y = 0.05 + Math.sin(t * 1.2) * 0.05;
    b2.position.y = 0.15 + Math.cos(t * 1.5) * 0.05;
  };
};

// Мусор: бак с открытой крышкой, пакет и вылетающие фантики.
const trash: Builder = ({ add }) => {
  const bin = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.34, 0.8, 20), M(0x64748b));
  bin.position.y = -0.15;
  add(bin);
  const bag = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.3, 0.3, 20), WHITE);
  bag.position.y = 0.22;
  add(bag);
  const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.07, 20), M(0x475569));
  lid.position.set(-0.35, 0.55, 0);
  lid.rotation.z = -0.9;
  add(lid);
  const flies: THREE.Mesh[] = [];
  const cols = [0xf472b6, 0xfbbf24, 0x34d399];
  for (let i = 0; i < 3; i++) {
    const f = box(0.14, 0.1, 0.05, M(cols[i]), 0, 0.6 + i * 0.16, (i - 1) * 0.18);
    flies.push(f);
    add(f);
  }
  return (t) => flies.forEach((f, i) => {
    f.position.y = 0.62 + Math.abs(Math.sin(t * 1.8 + i * 2)) * 0.3;
    f.rotation.set(t * (1 + i * 0.3), t * (0.6 + i * 0.2), 0);
  });
};

// Посуда: стопка тарелок, ложка и мыльные пузыри.
const dishes: Builder = ({ add }) => {
  const colors = [BLUE_D, WHITE, TEAL];
  for (let i = 0; i < 3; i++) {
    const pl = new THREE.Mesh(new THREE.CylinderGeometry(0.42 - i * 0.03, 0.3 - i * 0.03, 0.09, 28), colors[i]);
    pl.position.y = -0.42 + i * 0.1;
    add(pl);
  }
  const spoon = new THREE.Group();
  spoon.add(new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.5, 10), M(0xcbd5e1, { metalness: 0.6, roughness: 0.25 })));
  const bowl = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 10), M(0xcbd5e1, { metalness: 0.6, roughness: 0.25 }));
  bowl.scale.y = 0.45;
  bowl.position.y = -0.3;
  spoon.add(bowl);
  spoon.position.set(0.5, -0.18, 0.15);
  spoon.rotation.z = -0.5;
  add(spoon);
  const bs = [bubble(0.1, -0.4, 0.15, 0.2), bubble(0.07, -0.25, 0.4, 0), bubble(0.12, 0.15, 0.5, 0.25), bubble(0.06, 0.4, 0.3, -0.15)];
  bs.forEach((b) => add(b));
  return (t) => bs.forEach((b, i) => {
    b.position.y += 0.0025;
    if (b.position.y > 0.9) b.position.y = -0.2;
    b.position.x += Math.sin(t * 2 + i * 1.9) * 0.001;
  });
};

// Окна: рама со стеклом, блик и «протирочный» круговой жест тряпки.
const windows: Builder = ({ add }) => {
  const frame = box(1.5, 1.5, 0.12, WHITE);
  add(frame);
  const pane = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.3), GLASS);
  pane.position.z = 0.07;
  add(pane);
  const bar1 = box(0.07, 1.34, 0.16, WHITE, 0, 0, 0.03);
  const bar2 = box(1.34, 0.07, 0.16, WHITE, 0, 0, 0.03);
  add(bar1, bar2);
  const spark = ball(0.07, M(0xfde68a, { emissive: 0xfbbf24, emissiveIntensity: 0.7 }), -0.45, 0.45, 0.12);
  add(spark);
  const cloth = new THREE.Group();
  cloth.add(box(0.26, 0.26, 0.09, TEAL));
  cloth.add(box(0.1, 0.1, 0.12, BLUE_D, 0.02, 0.02, 0.06));
  cloth.position.set(0.32, -0.32, 0.16);
  add(cloth);
  return (t) => {
    const a = t * 1.7;
    cloth.position.x = Math.cos(a) * 0.4;
    cloth.position.y = Math.sin(a * 1.3) * 0.35;
    spark.scale.setScalar(1 + Math.sin(t * 4) * 0.25);
  };
};

// Кухня: плита с конфорками, кастрюля с паром.
const kitchenW: Builder = ({ add }) => {
  add(box(1.3, 0.7, 0.8, WHITE, 0, -0.2, 0));
  add(box(1.32, 0.08, 0.82, INK, 0, 0.16, 0));
  for (const [x, z] of [[-0.32, -0.16], [0.32, -0.16], [-0.32, 0.18], [0.32, 0.18]] as const) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.025, 10, 24), INK);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(x, 0.21, z);
    add(ring);
  }
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.19, 0.24, 20), BLUE_D);
  pot.position.set(0.32, 0.33, -0.16);
  add(pot);
  const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.21, 0.04, 20), INK);
  lid.position.set(0.32, 0.47, -0.16);
  add(lid);
  const steam: THREE.Mesh[] = [];
  for (let i = 0; i < 3; i++) {
    const s = ball(0.06 + i * 0.015, ghost(0xe0f2fe), 0.3 + i * 0.05, 0.6, -0.16);
    steam.push(s);
    add(s);
  }
  return (t) => steam.forEach((s, i) => {
    const ph = (t * 0.35 + i * 0.33) % 1;
    s.position.y = 0.6 + ph * 0.6;
    (s.material as THREE.Material).opacity = 1 - ph;
  });
};

// Кровать: изголовье, матрас, одеяло и подушка — «заправить кровать».
const bedW: Builder = ({ add }) => {
  add(box(1.5, 0.62, 0.14, BLUE_D, 0, 0.05, -0.55));
  add(box(1.5, 0.26, 1.25, WHITE, 0, -0.18, 0));
  const blanket = box(1.52, 0.16, 0.8, TEAL, 0, -0.05, 0.24);
  add(blanket);
  const fold = box(1.52, 0.06, 0.2, FOAM, 0, 0.06, -0.14);
  add(fold);
  const pillow = box(0.5, 0.14, 0.3, WHITE, -0.32, 0.03, -0.36);
  pillow.rotation.x = -0.15;
  add(pillow);
  for (const x of [-0.68, 0.68]) add(box(0.09, 0.28, 0.09, INK, x, -0.44, 0.5));
  return (t) => {
    blanket.position.z = 0.24 + Math.sin(t * 1.2) * 0.03;
    fold.position.z = -0.14 + Math.sin(t * 1.2) * 0.03;
  };
};

// Глажка: гладильная доска, утюг с паром.
const ironing: Builder = ({ add }) => {
  const board = box(1.6, 0.09, 0.6, FOAM, 0, -0.05, 0);
  add(board);
  for (const x of [-0.5, 0.5]) {
    const leg = box(0.06, 0.7, 0.06, INK, x, -0.44, 0);
    leg.rotation.z = x > 0 ? 0.16 : -0.16;
    add(leg);
  }
  const shirt = box(0.8, 0.045, 0.42, WHITE, -0.15, 0.02, 0);
  add(shirt);
  const iron = new THREE.Group();
  const body = box(0.42, 0.16, 0.24, BLUE_D);
  iron.add(body);
  const sole = box(0.44, 0.04, 0.25, INK, 0, -0.09, 0);
  iron.add(sole);
  const handle = box(0.3, 0.05, 0.06, INK, -0.02, 0.13, 0);
  iron.add(handle);
  iron.position.set(0.45, 0.13, 0);
  add(iron);
  const steam: THREE.Mesh[] = [];
  for (let i = 0; i < 4; i++) {
    const s = ball(0.05, ghost(0xe0f2fe), 0.28 + i * 0.05, 0.25, (i % 2) * 0.1 - 0.05);
    steam.push(s);
    add(s);
  }
  return (t) => {
    iron.position.x = 0.35 + Math.sin(t * 1.9) * 0.22;
    shirt.scale.x = 1 + Math.sin(t * 1.9) * 0.02;
    steam.forEach((s, i) => {
      const ph = (t * 0.5 + i * 0.25) % 1;
      s.position.y = 0.25 + ph * 0.5;
      (s.material as THREE.Material).opacity = 1 - ph;
    });
  };
};

// Балкон: перила, окно, растение и вытряхиваемый коврик.
const balcony: Builder = ({ add }) => {
  add(box(1.7, 0.1, 0.9, FOAM, 0, -0.45, 0));
  add(box(0.07, 0.9, 0.07, WHITE, -0.8, 0, 0.4));
  add(box(0.07, 0.9, 0.07, WHITE, 0.8, 0, 0.4));
  add(box(1.7, 0.07, 0.07, WHITE, 0, 0.42, 0.4));
  add(box(1.7, 0.05, 0.05, WHITE, 0, 0.12, 0.4));
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.1, 0.18, 16), M(0xfda4af));
  pot.position.set(0.6, -0.31, 0.15);
  add(pot);
  const plant = ball(0.16, M(0x4ade80), 0.6, -0.12, 0.15);
  plant.scale.y = 1.3;
  add(plant);
  const rug = box(0.55, 0.7, 0.06, BLUE, -0.45, 0.3, 0.42);
  add(rug);
  const dustP: THREE.Mesh[] = [];
  for (let i = 0; i < 4; i++) {
    const p = ball(0.035, ghost(0xe0f2fe), -0.45, 0.1, 0.5);
    dustP.push(p);
    add(p);
  }
  return (t) => {
    rug.rotation.z = Math.sin(t * 2.4) * 0.18;
    dustP.forEach((p, i) => {
      const ph = (t * 1.2 + i * 0.5) % 1;
      p.position.y = 0.15 - ph * 0.5;
      p.position.x = -0.45 + Math.sin(i * 2.1) * 0.25 * ph;
      (p.material as THREE.Material).opacity = 1 - ph;
    });
  };
};

// Свой вариант: щётка с мыльной пеной.
const customW: Builder = ({ add }) => {
  const brush = new THREE.Group();
  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.8, 14), BLUE_D);
  handle.rotation.z = Math.PI / 2;
  brush.add(handle);
  const head = box(0.3, 0.16, 0.3, INK, 0.45, -0.05, 0);
  brush.add(head);
  for (let x = 0; x < 3; x++)
    for (let z = 0; z < 3; z++)
      brush.add(box(0.045, 0.14, 0.045, WHITE, 0.36 + x * 0.09, -0.19, -0.09 + z * 0.09));
  brush.position.set(-0.2, 0.05, 0);
  add(brush);
  const foam: THREE.Mesh[] = [];
  for (let i = 0; i < 5; i++) {
    const f = ball(0.08 + (i % 2) * 0.05, FOAM, 0.25 + i * 0.12, -0.2, (i % 3) * 0.1 - 0.1);
    foam.push(f);
    add(f);
  }
  const bs = [bubble(0.11, -0.35, 0.4, 0.1), bubble(0.07, 0.1, 0.55, 0.2)];
  bs.forEach((b) => add(b));
  return (t) => {
    brush.rotation.z = Math.sin(t * 1.7) * 0.12;
    foam.forEach((f, i) => {
      f.position.y = -0.2 + Math.abs(Math.sin(t * 1.5 + i)) * 0.1;
    });
    bs.forEach((b, i) => {
      b.position.y = 0.4 + i * 0.15 + Math.sin(t * 1.1 + i * 2) * 0.08;
    });
  };
};

export const WORK_3D: Record<string, Builder> = {
  dust, floors, trash, dishes, window: windows, flame: kitchenW, bed: bedW, textile: ironing, box: balcony, custom: customW,
};

/* ——— Рендер ——— */

const builders = new Map<string, Builder>();

export function registerWork3D(id: string, builder: Builder) {
  if (!builders.has(id)) builders.set(id, builder);
}

// Регистрируем модели работ под id из works.ts.
Object.entries(WORK_3D).forEach(([k, v]) => registerWork3D(k, v));

export function hasWork3D(icon: string): boolean {
  return builders.has(icon);
}

type Scene3DProps = {
  modelId: string;
  className?: string;
};

const instances = new Set<(t: number) => void>();
let raf = 0;

function startLoop() {
  if (raf) return;
  const clock = new THREE.Clock();
  const tick = () => {
    const t = clock.getElapsedTime();
    instances.forEach((step) => step(t));
    raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);
}

function stopLoop() {
  if (instances.size === 0 && raf) {
    cancelAnimationFrame(raf);
    raf = 0;
  }
}

/**
 * Одна маленькая 3D-сцена: canvas + три света + модель из примитивов.
 * Модель слегка покачивается, камера смотрит сверху-спереди.
 */
export default function Work3D({ modelId, className }: Scene3DProps) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    const build = builders.get(modelId);
    if (!host || !build) return;

    const w = host.clientWidth || 120;
    const h = host.clientHeight || 120;

    const scene = new THREE.Scene();
    const group = new THREE.Group();
    scene.add(group);
    const ctx: Ctx = { scene, group, add: (...o) => group.add(...o) };

    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(1.3, 40),
      new THREE.MeshStandardMaterial({ color: 0xeef4ff, roughness: 0.9 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.62;
    ctx.add(floor);

    const animate = build(ctx);

    const camera = new THREE.PerspectiveCamera(38, w / h, 0.1, 20);
    camera.position.set(0, 1.15, 3.1);
    camera.lookAt(0, 0.05, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h);
    host.appendChild(renderer.domElement);

    // Держим рендер-буфер в актуальном размере, иначе canvas мылится при ресайзе.
    const resize = () => {
      const nw = host.clientWidth || 120;
      const nh = host.clientHeight || 120;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(nw, nh, false);
      camera.aspect = nw / Math.max(1, nh);
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    window.addEventListener('resize', resize);

    scene.add(new THREE.AmbientLight(0xffffff, 0.85));
    const key = new THREE.DirectionalLight(0xffffff, 1.6);
    key.position.set(2.5, 4, 3);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0x93c5fd, 0.8);
    fill.position.set(-3, 1.5, -2);
    scene.add(fill);

    const step = (t: number) => {
      group.rotation.y = Math.sin(t * 0.55) * 0.4;
      group.position.y = Math.sin(t * 1.1) * 0.03;
      if (animate) animate(t);
      renderer.render(scene, camera);
    };
    instances.add(step);
    startLoop();

    return () => {
      instances.delete(step);
      stopLoop();
      ro.disconnect();
      window.removeEventListener('resize', resize);
      renderer.dispose();
      scene.traverse((o) => {
        const mesh = o as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        const mat = mesh.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
        else if (mat) mat.dispose();
      });
      host.removeChild(renderer.domElement);
    };
  }, [modelId]);

  return <div ref={hostRef} className={`work3d ${className ?? ''}`} aria-hidden="true" />;
}
