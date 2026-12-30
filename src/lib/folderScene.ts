import {
  CanvasTexture, CatmullRomCurve3, CylinderGeometry, DirectionalLight, DoubleSide, Group, HemisphereLight, Material,
  Mesh, MeshStandardMaterial, Object3D, PCFSoftShadowMap, PerspectiveCamera, PlaneGeometry, Raycaster, Scene,
  SphereGeometry, SRGBColorSpace, TubeGeometry, Vector2, Vector3, WebGLRenderer,
} from "three";

export interface FolderCard {
  title: string;
  date: string;
  href: string;
  print: string;
}

type Ctx = CanvasRenderingContext2D;
type Outline = (x: Ctx) => void;
type Point = [number, number, number];

// Where each card sits, back to front, and the paper it is made of.
const PLACES = [
  { x: -1.42, y: 1.2, tilt: 0.17, stock: "#B9C2A0" },
  { x: 1.3, y: 1.14, tilt: -0.15, stock: "#D9A08C", titleRight: true },
  { x: 0.12, y: 1.62, tilt: 0.03, stock: "#AFC0C6" },
  { x: -0.85, y: 0.62, tilt: 0.075, stock: "#E9C987" },
  { x: 0.75, y: 0.36, tilt: -0.05, stock: "#F3ECDB" },
];

const TYPE = '"Special Elite", "Courier New", monospace';

// A fixed seed, so the paper wears the same way on every visit.
let seed = 11;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const ease = (t: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 4);

const canvas = (w: number, h: number): [HTMLCanvasElement, Ctx] => {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const x = c.getContext("2d");
  if (!x) throw new Error("No 2D canvas");
  return [c, x];
};

/** Old paper inside an outline: blotches, fibres, foxing and browned edges. */
const paper = (w: number, h: number, color: string, outline: Outline, age: number): [HTMLCanvasElement, Ctx] => {
  const [c, x] = canvas(w, h);
  outline(x);
  x.fillStyle = color;
  x.fill();
  x.save();
  x.clip();
  for (let i = 0; i < 26 * age; i++) {
    const r = 80 + rnd() * 300;
    const px = rnd() * w;
    const py = rnd() * h;
    const g = x.createRadialGradient(px, py, 0, px, py, r);
    const tone = rnd() > 0.5 ? "95,55,15" : "255,240,205";
    g.addColorStop(0, `rgba(${tone},${0.09 * age})`);
    g.addColorStop(1, `rgba(${tone},0)`);
    x.fillStyle = g;
    x.fillRect(0, 0, w, h);
  }
  for (let i = 0; i < 5200; i++) {
    x.strokeStyle = rnd() > 0.5 ? `rgba(80,45,15,${0.05 + rnd() * 0.1})` : `rgba(255,248,225,${0.05 + rnd() * 0.12})`;
    x.lineWidth = 0.6 + rnd();
    const px = rnd() * w;
    const py = rnd() * h;
    const a = rnd() * 6.3;
    const l = 3 + rnd() * 13;
    x.beginPath();
    x.moveTo(px, py);
    x.lineTo(px + Math.cos(a) * l, py + Math.sin(a) * l);
    x.stroke();
  }
  for (let i = 0; i < 60 * age; i++) {
    x.fillStyle = `rgba(110,62,20,${0.08 + rnd() * 0.2})`;
    x.beginPath();
    x.arc(rnd() * w, rnd() * h, 0.8 + rnd() * 3, 0, 7);
    x.fill();
  }
  for (const [width, alpha] of [[70, 0.05], [36, 0.07], [14, 0.1]]) {
    outline(x);
    x.strokeStyle = `rgba(92,50,14,${alpha * age})`;
    x.lineWidth = width;
    x.stroke();
  }
  x.restore();
  return [c, x];
};

/** A rounded rectangle whose edge wanders slightly, as handled paper does. */
const worn = (x0: number, y0: number, x1: number, y1: number, r: number, wobble: number): Outline => {
  const pts: [number, number][] = [];
  const put = (x: number, y: number) => pts.push([x + (rnd() - 0.5) * wobble, y + (rnd() - 0.5) * wobble]);
  const line = (ax: number, ay: number, bx: number, by: number) => {
    const n = Math.max(2, Math.round(Math.hypot(bx - ax, by - ay) / 40));
    for (let i = 0; i <= n; i++) put(ax + ((bx - ax) * i) / n, ay + ((by - ay) * i) / n);
  };
  const corner = (cx: number, cy: number, from: number) => {
    for (let i = 0; i <= 8; i++) {
      const a = from + ((i / 8) * Math.PI) / 2;
      put(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
    }
  };
  corner(x0 + r, y0 + r, Math.PI);
  line(x0 + r, y0, x1 - r, y0);
  corner(x1 - r, y0 + r, -Math.PI / 2);
  line(x1, y0 + r, x1, y1 - r);
  corner(x1 - r, y1 - r, 0);
  line(x1 - r, y1, x0 + r, y1);
  corner(x0 + r, y1 - r, Math.PI / 2);
  line(x0, y1 - r, x0, y0 + r);
  return (x) => {
    x.beginPath();
    pts.forEach(([px, py], i) => (i ? x.lineTo(px, py) : x.moveTo(px, py)));
    x.closePath();
  };
};

/** Typewriter text: letters sit and take ink unevenly. */
const typed = (x: Ctx, text: string, px: number, py: number, size: number, { right = false, color = "42,28,20" } = {}) => {
  x.font = `${size}px ${TYPE}`;
  if (right) px -= x.measureText(text).width;
  for (const letter of text) {
    x.fillStyle = `rgba(${color},${0.74 + rnd() * 0.24})`;
    x.fillText(letter, px, py + (rnd() - 0.5) * size * 0.05);
    px += x.measureText(letter).width;
  }
};

const crease = (x: Ctx, ax: number, ay: number, bx: number, by: number) => {
  for (const [shift, color] of [[0, "rgba(80,42,10,.26)"], [2.5, "rgba(255,240,205,.38)"]] as const) {
    x.strokeStyle = color;
    x.lineWidth = 2;
    x.beginPath();
    x.moveTo(ax + shift, ay + shift);
    for (let i = 1; i <= 12; i++) {
      x.lineTo(ax + ((bx - ax) * i) / 12 + shift + (rnd() - 0.5) * 4, ay + ((by - ay) * i) / 12 + shift + (rnd() - 0.5) * 4);
    }
    x.stroke();
  }
};

const loadImage = (src: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });

/** A library card: typed heading, red rule, and a faded print of the project. */
const drawCard = (card: FolderCard, img: HTMLImageElement, stock: string, titleRight = false) => {
  const w = 1000;
  const h = 860;
  const [c, x] = paper(w, h, stock, worn(8, 8, w - 8, h - 8, 20, 1.6), 0.55);
  typed(x, card.title, titleRight ? w - 58 : 58, 92, 60, { right: titleRight });
  if (!titleRight) typed(x, card.date, w - 58, 86, 34, { right: true, color: "90,48,24" });
  x.fillStyle = "rgba(172,58,36,.72)";
  x.fillRect(16, 122, w - 32, 3.5);
  x.drawImage(img, 58, 156, 884, 663);
  x.strokeStyle = "rgba(60,35,15,.45)";
  x.lineWidth = 2;
  x.strokeRect(58, 156, 884, 663);
  return c;
};

const drawBack = () => paper(1500, 980, "#C9A46A", worn(10, 10, 1490, 970, 34, 2.4), 1)[0];

const drawFront = (years: string) => {
  const w = 1500;
  const h = 850;
  const [c, x] = paper(w, h, "#DDBE86", worn(10, 10, w - 10, h - 10, 40, 2.4), 1);
  for (const y of [h - 46, h - 74]) {
    x.fillStyle = "rgba(90,50,15,.3)";
    x.fillRect(12, y, w - 24, 2.5);
  }
  crease(x, w - 190, 12, w - 12, 170);
  crease(x, 14, h - 260, 240, h - 80);
  crease(x, 930, 14, 1010, 190);

  // The ring a cup left behind.
  x.save();
  x.translate(1190, 570);
  const ring = x.createRadialGradient(0, 0, 100, 0, 0, 146);
  for (const [stop, alpha] of [[0, 0], [0.45, 0.1], [0.72, 0.16], [0.82, 0.42], [0.9, 0.3], [1, 0]]) {
    ring.addColorStop(stop, `rgba(98,52,20,${alpha})`);
  }
  x.fillStyle = ring;
  for (const [from, to, alpha] of [[0.3, 4.9, 0.8], [1.2, 3.6, 0.5], [4.2, 6.6, 0.35]]) {
    x.globalAlpha = alpha;
    x.beginPath();
    x.arc(0, 0, 146, from, to);
    x.arc(0, 0, 100, to, from, true);
    x.fill();
  }
  x.restore();

  // A pasted label.
  const [label, y] = paper(620, 350, "#F6EFDF", worn(6, 6, 614, 344, 12, 1.6), 0.4);
  y.strokeStyle = "rgba(172,58,36,.85)";
  y.lineWidth = 6;
  y.strokeRect(24, 24, 572, 302);
  y.lineWidth = 2;
  y.strokeRect(35, 35, 550, 280);
  typed(y, "Laxmi Lamichhane", 72, 122, 48);
  typed(y, "Selected work", 72, 202, 36);
  typed(y, years, 72, 280, 36);
  y.fillStyle = "rgba(42,28,20,.35)";
  for (const ly of [138, 217, 295]) y.fillRect(66, ly, 486, 2);
  x.translate(150, 230);
  x.rotate(-0.022);
  x.shadowColor = "rgba(50,25,8,.4)";
  x.shadowBlur = 12;
  x.shadowOffsetY = 4;
  x.drawImage(label, 0, 0);
  return c;
};

/** Build the folder inside `host`. Resolves to a function that takes it down again. */
export const mountFolder = async (host: HTMLElement, items: FolderCard[], signal: AbortSignal) => {
  const [prints] = await Promise.all([
    Promise.all(items.map((item) => loadImage(item.print))),
    document.fonts.load('40px "Special Elite"').catch(() => undefined),
  ]);
  if (signal.aborted) return () => undefined;

  seed = 11;
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const renderer = new WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFSoftShadowMap;

  const scene = new Scene();
  const camera = new PerspectiveCamera(26, 1, 0.1, 100);
  scene.add(new HemisphereLight("#fffaf0", "#8a6a54", 2.15));
  const lamp = new DirectionalLight("#fff0d6", 2);
  lamp.position.set(-4, 6, 8);
  lamp.castShadow = true;
  lamp.shadow.mapSize.set(2048, 2048);
  lamp.shadow.radius = 7;
  lamp.shadow.normalBias = 0.02;
  Object.assign(lamp.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5 });
  scene.add(lamp);

  const all = new Group();
  all.position.y = -0.2;
  scene.add(all);

  const add = (mesh: Mesh, parent: Object3D) => {
    mesh.castShadow = mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };

  // Paper bends a little, so every sheet gets its own curve.
  const sheet = (art: HTMLCanvasElement, w: number, h: number, bend: (x: number, y: number) => number, parent: Object3D) => {
    const map = new CanvasTexture(art);
    map.colorSpace = SRGBColorSpace;
    map.anisotropy = 16;
    const geometry = new PlaneGeometry(w, h, 40, 28);
    const position = geometry.attributes.position;
    for (let i = 0; i < position.count; i++) {
      position.setZ(i, bend(position.getX(i) / (w / 2), position.getY(i) / (h / 2)));
    }
    geometry.computeVertexNormals();
    const material = new MeshStandardMaterial({
      map, bumpMap: map, bumpScale: 0.7, roughness: 1, side: DoubleSide, alphaTest: 0.5, alphaToCoverage: true,
    });
    return add(new Mesh(geometry, material), parent);
  };
  const wire = (points: Point[], radius: number, material: Material, parent: Object3D) =>
    add(new Mesh(new TubeGeometry(new CatmullRomCurve3(points.map((p) => new Vector3(...p))), 220, radius, 8), material), parent);

  sheet(drawBack(), 5.5, 3.6, (x, y) => -0.05 * x * x + 0.04 * y, all).position.set(0, -0.75, -0.42);
  const hinge = new Group();
  hinge.position.set(0, -2.55, 0.12);
  all.add(hinge);
  const years = items.map((item) => Number(item.date.slice(-4)));
  const front = sheet(
    drawFront(`${Math.min(...years)} - ${Math.max(...years)}`),
    5.5,
    3.12,
    (x, y) => 0.06 * (1 - x * x) * (y + 1) + 0.07 * Math.max(0, x + y - 1.2),
    hinge,
  );
  front.position.y = 1.56;

  // String wound round a paper button.
  const [bx, by] = [0.55, 1.05];
  const button = add(new Mesh(new CylinderGeometry(0.15, 0.15, 0.04, 40), new MeshStandardMaterial({ color: "#8E3422", roughness: 0.95 })), front);
  button.rotation.x = Math.PI / 2;
  button.position.set(bx, by, 0.13);
  const rivet = add(new Mesh(new SphereGeometry(0.05, 24, 16), new MeshStandardMaterial({ color: "#B08A4A", roughness: 0.45, metalness: 0.55 })), front);
  rivet.position.set(bx, by, 0.155);
  rivet.scale.z = 0.5;
  const winds = Array.from({ length: 40 }, (_, i): Point => {
    const a = 2.6 - (i / 39) * (2.7 + Math.PI * 4);
    const r = 0.165 + (i % 3) * 0.003;
    return [bx + Math.cos(a) * r, by + Math.sin(a) * r, 0.125 + i * 0.0005];
  });
  wire(
    [...winds, [0.71, 0.82, 0.14], [0.62, 0.36, 0.13], [0.8, 0.05, 0.13], [0.7, -0.22, 0.13]],
    0.013,
    new MeshStandardMaterial({ color: "#E9DCC0", roughness: 1 }),
    front,
  );

  const cards = items.map((item, i) => {
    const place = PLACES[i];
    const group = new Group();
    const curl = (0.03 + (i % 3) * 0.02) * (i % 2 ? 1 : -0.6);
    const face = sheet(drawCard(item, prints[i], place.stock, place.titleRight), 3, 2.58, (x, y) => curl * (x * x - 0.4) + 0.02 * x * y, group);
    group.position.z = -0.3 + i * 0.085;
    all.add(group);
    return { ...place, href: item.href, group, face, lift: 0 };
  });
  const clip = wire(
    [
      [-0.07, -0.18, 0.03], [-0.07, 0.16, 0.03], [0, 0.23, 0.03], [0.07, 0.16, 0.03], [0.07, -0.26, 0.03], [0, -0.34, 0.03],
      [-0.115, -0.26, 0.03], [-0.115, 0.22, 0.03], [0, 0.32, 0.03], [0.115, 0.22, 0.03], [0.115, -0.16, 0.03],
    ],
    0.013,
    new MeshStandardMaterial({ color: "#8d8577", roughness: 0.4, metalness: 0.5 }),
    cards[cards.length - 1].group,
  );
  clip.position.set(0.15, 1.2, 0.02);
  clip.rotation.z = 0.05;

  const pointer = { at: new Vector2(), on: false };
  const ray = new Raycaster();
  const targets = [front, ...cards.map((c) => c.face)];
  const point = (e: MouseEvent) => {
    const box = host.getBoundingClientRect();
    pointer.at.set(((e.clientX - box.left) / box.width) * 2 - 1, 1 - ((e.clientY - box.top) / box.height) * 2);
  };
  const cardAtPointer = () => {
    ray.setFromCamera(pointer.at, camera);
    const hit = ray.intersectObjects(targets, false)[0]?.object;
    return cards.find((c) => c.face === hit);
  };
  const listen = { signal };
  host.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    point(e);
    pointer.on = true;
  }, listen);
  host.addEventListener("pointerleave", () => (pointer.on = false), listen);
  host.addEventListener("click", (e) => {
    point(e);
    const card = cardAtPointer();
    if (card) window.open(card.href, "_blank", "noopener,noreferrer");
  }, listen);

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = host;
    if (!w || !h) return;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.position.z = Math.max(13.5, 14.2 / camera.aspect);
    camera.updateProjectionMatrix();
  };
  const sizes = new ResizeObserver(resize);

  let time = 0;
  let last = 0;
  const frame = (now: number) => {
    const dt = Math.min(0.033, (now - last) / 1000 || 0.016);
    last = now;
    time += dt;
    const k = 1 - Math.exp(-5 * dt);
    const follow = pointer.on && !still;
    all.rotation.y += ((follow ? pointer.at.x * 0.3 : -0.16) - all.rotation.y) * k;
    all.rotation.x += ((follow ? -pointer.at.y * 0.12 : 0.03) - all.rotation.x) * k;
    hinge.rotation.x = 0.3 * (still ? 1 : ease(time / 1.1));
    const hot = pointer.on ? cardAtPointer() : undefined;
    host.style.cursor = hot ? "pointer" : "";
    cards.forEach((c, i) => {
      const p = still ? 1 : ease((time - 0.25 - i * 0.09) / 1.1);
      c.lift += ((c === hot ? 1 : 0) - c.lift) * k * 1.4;
      c.group.position.x = c.x * (0.4 + 0.6 * p);
      c.group.position.y = -1.3 + (c.y + 1.3) * p + c.lift * 0.35;
      c.group.rotation.z = c.tilt * p * (1 - c.lift * 0.5);
    });
    renderer.render(scene, camera);
  };
  // Nothing is drawn while the folder is off screen.
  const views = new IntersectionObserver(([entry]) => renderer.setAnimationLoop(entry.isIntersecting ? frame : null));

  host.append(renderer.domElement);
  resize();
  sizes.observe(host);
  views.observe(host);

  return () => {
    sizes.disconnect();
    views.disconnect();
    renderer.setAnimationLoop(null);
    scene.traverse((object) => {
      if (!(object instanceof Mesh)) return;
      object.geometry.dispose();
      const material = object.material as MeshStandardMaterial;
      material.map?.dispose();
      material.dispose();
    });
    renderer.dispose();
    renderer.domElement.remove();
  };
};
