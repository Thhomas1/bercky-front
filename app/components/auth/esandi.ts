import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { LineMaterial } from "three/examples/jsm/lines/LineMaterial.js";
import { LineSegments2 } from "three/examples/jsm/lines/LineSegments2.js";
import { LineSegmentsGeometry } from "three/examples/jsm/lines/LineSegmentsGeometry.js";

const INK = 0x1f45e6;
const WALL = 0xffffff;
const PIER = 0xdce4ff;
const GLASS = 0xedf2ff;
const ACCENT = 0xcbd7ff;

const PIER_W = 40;
const SIDE = 80;
const CENTER = 140;
const MARGIN = 9;
const PLINTH = 58;
const GR_B = 70;
const GR_T = 176;
const UP_B = 230;
const UP_T = 352;
const COR_B = 402;

type Part = { g: THREE.BufferGeometry; color: number; smooth?: boolean };

function buildModel() {
  const parts: Part[] = [];
  const fine: number[] = [];

  const push = (g: THREE.BufferGeometry, color: number, smooth = false) =>
    parts.push({ g, color, smooth });

  const box = (
    x0: number,
    x1: number,
    y0: number,
    y1: number,
    z0: number,
    z1: number,
    color = WALL,
  ) => {
    const g = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0);
    g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    push(g, color);
  };

  const extrude = (
    shape: THREE.Shape,
    z0: number,
    depth: number,
    color = WALL,
  ) => {
    const g = new THREE.ExtrudeGeometry(shape, {
      depth,
      bevelEnabled: false,
      curveSegments: 24,
    });
    g.translate(0, 0, z0);
    push(g, color);
  };

  const flat = (shape: THREE.Shape, z: number, color = GLASS) => {
    const g = new THREE.ShapeGeometry(shape, 24);
    g.translate(0, 0, z);
    push(g, color);
  };

  const archPath = <T extends THREE.Path>(
    p: T,
    x: number,
    w: number,
    y0: number,
    spring: number,
    ctrl: number,
  ) => {
    p.moveTo(x, y0);
    p.lineTo(x + w, y0);
    p.lineTo(x + w, spring);
    p.quadraticCurveTo(x + w / 2, ctrl, x, spring);
    p.lineTo(x, y0);
    return p;
  };

  const rectPath = <T extends THREE.Path>(
    p: T,
    x: number,
    w: number,
    y0: number,
    y1: number,
  ) => {
    p.moveTo(x, y0);
    p.lineTo(x + w, y0);
    p.lineTo(x + w, y1);
    p.lineTo(x, y1);
    p.lineTo(x, y0);
    return p;
  };

  const strips = [
    ...Array(5).fill(SIDE),
    CENTER,
    ...Array(5).fill(SIDE),
  ] as number[];
  const total = strips.reduce((a, b) => a + b, 0) + PIER_W * 12;
  const L = -total / 2;
  const R = total / 2;
  const xs: { x: number; w: number }[] = [];
  let cursor = L + PIER_W;
  for (const w of strips) {
    xs.push({ x: cursor, w });
    cursor += w + PIER_W;
  }
  const piers = strips.map(
    (_, i) => L + strips.slice(0, i).reduce((a, b) => a + b, 0) + PIER_W * i,
  );
  piers.push(R - PIER_W);

  const wall = rectPath(new THREE.Shape(), L, R - L, PLINTH, COR_B);
  xs.forEach(({ x, w }, i) => {
    const center = i === 5;
    const wx = x + MARGIN;
    const ww = w - 2 * MARGIN;
    const p = ww * (center ? 0.13 : 0.16);
    const spring = UP_T - p;
    const ctrl = UP_T + p;
    wall.holes.push(archPath(new THREE.Path(), wx, ww, UP_B, spring, ctrl));
    wall.holes.push(rectPath(new THREE.Path(), wx, ww, GR_B, GR_T));

    flat(archPath(new THREE.Shape(), wx, ww, UP_B, spring, ctrl), -10);
    flat(rectPath(new THREE.Shape(), wx, ww, GR_B, GR_T), -10);

    const cols = center ? [0.28, 0.44, 0.28] : [0.5, 0.5];
    const edges = [wx];
    for (const c of cols) edges.push(edges[edges.length - 1] + ww * c);
    for (const ex of edges.slice(1, -1)) {
      const t = (ex - wx) / ww;
      const ay = spring + 4 * p * t * (1 - t);
      box(ex - 2, ex + 2, UP_B, ay, -10, -6);
      box(ex - 2, ex + 2, GR_B, GR_T, -10, -6);
    }
    for (const ty of [
      spring + (UP_B - spring) * 0.1,
      spring + (UP_B - spring) * 0.72,
    ])
      box(wx, wx + ww, ty - 1, ty + 1, -10, -8);
    for (const ty of [GR_T - (GR_T - GR_B) * 0.24, GR_T - (GR_T - GR_B) * 0.66])
      box(wx, wx + ww, ty - 1, ty + 1, -10, -8);
    for (let k = 0; k < edges.length - 1; k++) {
      const m = (edges[k] + edges[k + 1]) / 2;
      box(m - 0.8, m + 0.8, GR_B, GR_T - (GR_T - GR_B) * 0.24, -9, -8);
    }

    const hs = spring - 3;
    const hp = UP_T + 9;
    const hood = new THREE.Shape();
    hood.moveTo(wx - 8, hs - 7);
    hood.lineTo(wx - 8, hs);
    hood.quadraticCurveTo(wx + ww / 2, 2 * hp - hs, wx + ww + 8, hs);
    hood.lineTo(wx + ww + 8, hs - 7);
    hood.lineTo(wx + ww + 2, hs - 7);
    hood.lineTo(wx + ww + 2, spring);
    hood.quadraticCurveTo(wx + ww / 2, ctrl + 2, wx - 2, spring);
    hood.lineTo(wx - 2, hs - 7);
    hood.lineTo(wx - 8, hs - 7);
    extrude(hood, 0, 4);

    box(wx - 6, wx + ww + 6, UP_B - 5, UP_B, 0, 7);
    box(wx - 6, wx + ww + 6, GR_B - 5, GR_B, 0, 7);
    if (!center) box(x, x + w, 196, 210, 0, 2);

    if (!center) {
      const bw = ww * 0.55;
      const cx = x + w / 2;
      box(cx - bw / 2, cx + bw / 2, 14, 34, 8, 9.5, GLASS);
    }
  });
  extrude(wall, -14, 14);

  for (const px of piers) {
    box(px, px + PIER_W, PLINTH, COR_B, 0, 6, PIER);
    for (let y = PLINTH + 10, row = 0; y < COR_B - 2; y += 10, row++) {
      fine.push(px + 1, y, 6.05, px + PIER_W - 1, y, 6.05);
      const off = row % 2 ? 10 : 0;
      for (let bx = px + off + 10; bx < px + PIER_W - 2; bx += 20)
        fine.push(bx, y, 6.05, bx, y - 10, 6.05);
    }
  }

  box(L, R, PLINTH, COR_B, -120, -14);
  box(L - 6, R + 6, 0, PLINTH, -126, 8);
  box(L - 6, R + 6, PLINTH - 6, PLINTH, -126, 10);

  box(L - 4, R + 4, COR_B, COR_B + 4, -118, 7);
  for (let x = L - 2; x < R; x += 7) box(x, x + 3, COR_B + 4, COR_B + 9, 2, 9);
  box(L - 10, R + 10, COR_B + 9, COR_B + 18, -122, 11);
  box(L - 22, R + 22, COR_B + 18, COR_B + 26, -128, 16);

  const AT0 = COR_B + 26;
  const AT1 = AT0 + 44;
  box(L - 6, R + 6, AT0, AT1, -110, 2);
  xs.forEach(({ x, w }, i) => {
    if (i === 5) return;
    const cx = x + w / 2;
    const lw = w * 0.52;
    const lun = new THREE.Shape();
    lun.moveTo(cx - lw / 2, AT0 + 10);
    lun.lineTo(cx + lw / 2, AT0 + 10);
    lun.lineTo(cx + lw / 2, AT0 + 24);
    lun.quadraticCurveTo(cx, AT0 + 42, cx - lw / 2, AT0 + 24);
    lun.lineTo(cx - lw / 2, AT0 + 10);
    extrude(lun, 2, 2, GLASS);
  });
  box(L - 16, R + 16, AT1, AT1 + 12, -116, 10);

  const cw = CENTER + PIER_W * 1.4;
  box(-cw / 2, cw / 2, AT0, AT1 + 30, -70, 10);
  box(-cw / 2 - 8, cw / 2 + 8, AT1 + 30, AT1 + 38, -74, 14);
  const cy = AT0 + 30;
  const clock = new THREE.CylinderGeometry(25, 25, 5, 64);
  clock.rotateX(Math.PI / 2);
  clock.translate(0, cy, 12.5);
  push(clock, WALL);
  const face = new THREE.CircleGeometry(19, 64);
  face.translate(0, cy, 15.05);
  push(face, GLASS);
  for (let k = 0; k < 12; k++) {
    const a = (k * Math.PI) / 6;
    const len = k % 3 ? 3 : 5;
    const g = new THREE.BoxGeometry(1.2, len, 0.6);
    g.translate(0, 17 - len / 2, 0);
    g.rotateZ(-a);
    g.translate(0, cy, 15.4);
    push(g, WALL);
  }
  const hand = (len: number, a: number) => {
    const g = new THREE.BoxGeometry(1.6, len, 1);
    g.translate(0, len / 2, 0);
    g.rotateZ(-a);
    g.translate(0, cy, 16);
    push(g, WALL);
  };
  hand(13, 0);
  hand(9, Math.PI / 4);

  const BT = AT1 + 38;
  box(-14, 14, BT, BT + 32, -40, -12);
  const bell = new THREE.Shape();
  bell.moveTo(-6, BT + 2);
  bell.lineTo(6, BT + 2);
  bell.lineTo(6, BT + 18);
  bell.quadraticCurveTo(0, BT + 28, -6, BT + 18);
  bell.lineTo(-6, BT + 2);
  flat(bell, -11.9);
  const roof = new THREE.ConeGeometry(23, 18, 4);
  roof.rotateY(Math.PI / 4);
  roof.translate(0, BT + 41, -26);
  push(roof, WALL);
  box(-1.2, 1.2, BT + 50, BT + 70, -27.2, -24.8);
  box(-6, 6, BT + 62, BT + 64.4, -27.2, -24.8);

  const md = new THREE.CylinderGeometry(15, 15, 3, 48);
  md.rotateX(Math.PI / 2);
  md.translate(0, 203, 1.5);
  push(md, WALL);
  const star = new THREE.Shape();
  for (let k = 0; k < 10; k++) {
    const r = k % 2 ? 3.4 : 8;
    const a = (k * Math.PI) / 5;
    const px = Math.sin(a) * r;
    const py = 203 + Math.cos(a) * r;
    if (k === 0) star.moveTo(px, py);
    else star.lineTo(px, py);
  }
  extrude(star, 3, 1.2, GLASS);
  for (const sx of [-24, 24]) box(sx - 3, sx + 3, 199, 207, 0, 4);

  const SZ = 78;
  const step = (w: number, d: number, y0: number) =>
    box(-w / 2, w / 2, y0, y0 + 10, SZ - d / 2, SZ + d / 2, ACCENT);
  step(220, 120, 0);
  step(184, 98, 10);
  step(148, 76, 20);
  box(-31, 31, 30, 38, SZ - 31, SZ + 31, ACCENT);
  const ped = new THREE.CylinderGeometry(
    20 * Math.SQRT2,
    27 * Math.SQRT2,
    48,
    4,
  );
  ped.rotateY(Math.PI / 4);
  ped.translate(0, 62, SZ);
  push(ped, WALL);
  const plaque = new THREE.BoxGeometry(18, 24, 2);
  plaque.rotateX(-Math.atan(7 / 48));
  plaque.translate(0, 60, SZ + 24);
  push(plaque, GLASS);
  box(-24, 24, 86, 92, SZ - 24, SZ + 24, ACCENT);
  box(-17, 17, 92, 96, SZ - 15, SZ + 15);

  const F = 96;
  const FZ = SZ;
  for (const sx of [-5.5, 5.5]) {
    box(sx - 5, sx + 5, F, F + 3, FZ - 4, FZ + 7);
    const leg = new THREE.CylinderGeometry(4.6, 4.2, 26, 24);
    leg.translate(sx, F + 16, FZ);
    push(leg, WALL, true);
  }
  const coat = new THREE.CylinderGeometry(13, 15, 38, 32, 1);
  coat.scale(1, 1, 0.62);
  coat.translate(0, F + 46, FZ);
  push(coat, WALL, true);
  const chest = new THREE.SphereGeometry(
    13.2,
    10,
    6,
    0,
    Math.PI * 2,
    0,
    Math.PI / 2,
  );
  chest.scale(1.05, 0.42, 0.64);
  chest.translate(0, F + 65, FZ);
  push(chest, WALL, true);
  for (const [sx, a, z] of [
    [-1, 0.28, 7.4],
    [1, -0.24, 8.6],
  ] as const) {
    const arm = new THREE.CylinderGeometry(2.8, 3.1, 30, 24);
    arm.rotateZ(Math.PI / 2 + a);
    arm.translate(sx * 0.6, F + 53 + sx * 0.8, FZ + z);
    push(arm, WALL, true);
    const upper = new THREE.CylinderGeometry(3.2, 3, 18, 24);
    upper.rotateZ(sx * 0.12);
    upper.translate(sx * 14.6, F + 58, FZ + 1);
    push(upper, WALL, true);
  }
  const neck = new THREE.CylinderGeometry(2.8, 3.2, 5, 24);
  neck.translate(0, F + 71, FZ);
  push(neck, WALL, true);
  const head = new THREE.SphereGeometry(6.6, 32, 20);
  head.scale(1, 1.15, 1);
  head.translate(0, F + 80, FZ);
  push(head, WALL, true);
  const hair = new THREE.SphereGeometry(
    7.1,
    12,
    5,
    0,
    Math.PI * 2,
    0,
    Math.PI * 0.42,
  );
  hair.scale(1, 1.15, 1.03);
  hair.translate(0, F + 80.6, FZ - 0.3);
  push(hair, WALL, true);
  box(16, 22, F, F + 17, FZ - 4, FZ + 4);
  box(14, 24, F + 17, F + 21, FZ - 6, FZ + 6);
  box(15, 23, F + 21, F + 25, FZ - 5, FZ + 5);

  box(L - 400, R + 400, -3, 0, -320, 420);

  return { parts, fine, width: total };
}

export function mountEsandi(host: HTMLElement, onReady: () => void) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);
  host.appendChild(renderer.domElement);
  renderer.domElement.style.display = "block";

  const scene = new THREE.Scene();
  const { parts, fine } = buildModel();

  const byColor = new Map<number, THREE.BufferGeometry[]>();
  const edgePositions: number[] = [];
  const hulls: THREE.BufferGeometry[] = [];
  for (const { g, color, smooth } of parts) {
    if (smooth) {
      const h = (
        g.index ? g.toNonIndexed() : g.clone()
      ) as THREE.BufferGeometry;
      const pos = h.attributes.position;
      const nor = h.attributes.normal;
      for (let i = 0; i < pos.count; i++) {
        pos.setXYZ(
          i,
          pos.getX(i) + nor.getX(i) * 0.9,
          pos.getY(i) + nor.getY(i) * 0.9,
          pos.getZ(i) + nor.getZ(i) * 0.9,
        );
      }
      h.deleteAttribute("uv");
      h.deleteAttribute("normal");
      hulls.push(h);
    }
    const ng = g.index ? g.toNonIndexed() : g;
    ng.deleteAttribute("uv");
    ng.deleteAttribute("normal");
    const list = byColor.get(color) ?? [];
    list.push(ng);
    byColor.set(color, list);
    const e = new THREE.EdgesGeometry(g, 24);
    edgePositions.push(...(e.attributes.position.array as Float32Array));
    e.dispose();
    if (ng !== g) g.dispose();
  }

  const disposables: { dispose: () => void }[] = [];
  for (const [color, list] of byColor) {
    const merged = mergeGeometries(list);
    list.forEach((g) => g.dispose());
    const mat = new THREE.MeshBasicMaterial({
      color,
      polygonOffset: true,
      polygonOffsetFactor: 1,
      polygonOffsetUnits: 1,
    });
    scene.add(new THREE.Mesh(merged, mat));
    disposables.push(merged, mat);
  }

  const hull = mergeGeometries(hulls);
  hulls.forEach((g) => g.dispose());
  const hullMat = new THREE.MeshBasicMaterial({
    color: INK,
    side: THREE.BackSide,
  });
  scene.add(new THREE.Mesh(hull, hullMat));
  disposables.push(hull, hullMat);

  const lineMat = new LineMaterial({ color: INK, linewidth: 1.25 });
  const lines = new LineSegmentsGeometry().setPositions(edgePositions);
  scene.add(new LineSegments2(lines, lineMat));
  const fineMat = new LineMaterial({
    color: INK,
    linewidth: 0.8,
    transparent: true,
    opacity: 0.35,
  });
  const fineGeo = new LineSegmentsGeometry().setPositions(fine);
  scene.add(new LineSegments2(fineGeo, fineMat));
  disposables.push(lineMat, lines, fineMat, fineGeo);

  const camera = new THREE.PerspectiveCamera(30, 1, 10, 6000);
  const target = new THREE.Vector3(40, 418, 0);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

  const resize = () => {
    const w = host.clientWidth;
    const h = host.clientHeight;
    renderer.setSize(w, h, false);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    const frac = Math.min(0.68, Math.max(0.4, (h - 300) / h));
    const span = 600 / frac;
    camera.fov = THREE.MathUtils.radToDeg(2 * Math.atan(span / 2 / 1650));
    target.y = span / 2 - 24;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    lineMat.resolution.set(w, h);
    fineMat.resolution.set(w, h);
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(host);

  const onMove = (e: PointerEvent) => {
    pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
  };
  if (!reduced) window.addEventListener("pointermove", onMove);

  const start = performance.now();
  let raf = 0;
  let ready = false;
  const frame = (now: number) => {
    const t = (now - start) / 1000;
    const intro = reduced ? 1 : 1 - Math.pow(1 - Math.min(t / 2.4, 1), 3);
    pointer.x += (pointer.tx - pointer.x) * 0.04;
    pointer.y += (pointer.ty - pointer.y) * 0.04;
    const drift = reduced ? 0 : Math.sin(t * 0.12) * 0.05;
    const az = -0.38 + 0.22 * (1 - intro) + drift + pointer.x * 0.06;
    const dist = 1650 + 500 * (1 - intro);
    const el = 0.02 + pointer.y * 0.02;
    camera.position.set(
      target.x + Math.sin(az) * dist,
      90 + Math.sin(el) * dist,
      Math.cos(az) * dist,
    );
    camera.lookAt(target);
    renderer.render(scene, camera);
    if (!ready) {
      ready = true;
      onReady();
    }
    if (!reduced) raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);

  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
    window.removeEventListener("pointermove", onMove);
    disposables.forEach((d) => d.dispose());
    renderer.dispose();
    renderer.domElement.remove();
  };
}
