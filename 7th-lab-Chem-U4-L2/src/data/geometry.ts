/* نماذج ثلاثية الأبعاد تمثيلية (وحدات تقريبية بالأنغستروم) — لعرض الجزيئات وشبكة كلوريد الصوديوم */

export type V3 = [number, number, number];
export interface Atom3 {
  s: string;
  p: V3;
  /** نصف قطر مخصّص (للأيونات) */
  r?: number;
  label?: string;
}
/** [أ, ب, رتبة الرابطة: 1 | 1.5 | 2 | 3] */
export type Bond3 = [number, number, number];
export interface Model3 {
  atoms: Atom3[];
  bonds: Bond3[];
}

const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const len = (a: V3) => Math.sqrt(dot(a, a));
const unit = (a: V3): V3 => mul(a, 1 / (len(a) || 1));
const rad = (d: number) => (d * Math.PI) / 180;

function perp(a: V3): V3 {
  const ax = Math.abs(a[0]);
  const ay = Math.abs(a[1]);
  const az = Math.abs(a[2]);
  const ref: V3 = ax <= ay && ax <= az ? [1, 0, 0] : ay <= az ? [0, 1, 0] : [0, 0, 1];
  return unit(cross(a, ref));
}
/** اتجاها الرابطتين المتبقيتين لذرّة رباعية الأوجه إذا عُرف اتجاها رابطتين */
function tetraTwo(a: V3, b: V3): [V3, V3] {
  const m = unit(mul(add(a, b), -1));
  const n = unit(cross(a, b));
  const c = Math.cos(rad(54.75));
  const s = Math.sin(rad(54.75));
  return [add(mul(m, c), mul(n, s)), add(mul(m, c), mul(n, -s))];
}
/** الاتجاهات الثلاثة المتبقية لذرّة رباعية الأوجه إذا عُرف اتجاه رابطة واحدة (مجموعة CH3) */
function tetraThree(a: V3): [V3, V3, V3] {
  const p = perp(a);
  const q = cross(a, p);
  const c = -1 / 3;
  const s = Math.sqrt(8) / 3;
  const d = (phi: number): V3 => add(mul(a, c), mul(add(mul(p, Math.cos(rad(phi))), mul(q, Math.sin(rad(phi)))), s));
  return [d(0), d(120), d(240)];
}

/* ---------- جزيئات بسيطة ---------- */
const diatomic = (s: string, d: number, order: number): Model3 => ({
  atoms: [{ s, p: [-d / 2, 0, 0] }, { s, p: [d / 2, 0, 0] }],
  bonds: [[0, 1, order]],
});

const ozone = (): Model3 => ({
  atoms: [
    { s: "O", p: [0, 0.34, 0] },
    { s: "O", p: [-1.09, -0.33, 0] },
    { s: "O", p: [1.09, -0.33, 0] },
  ],
  bonds: [[0, 1, 1.5], [0, 2, 1.5]],
});

const water = (): Model3 => ({
  atoms: [{ s: "O", p: [0, 0, 0] }, { s: "H", p: [-0.76, 0.59, 0] }, { s: "H", p: [0.76, 0.59, 0] }],
  bonds: [[0, 1, 1], [0, 2, 1]],
});

const co2 = (): Model3 => ({
  atoms: [{ s: "C", p: [0, 0, 0] }, { s: "O", p: [-1.16, 0, 0] }, { s: "O", p: [1.16, 0, 0] }],
  bonds: [[0, 1, 2], [0, 2, 2]],
});

const co = (): Model3 => ({
  atoms: [{ s: "C", p: [-0.56, 0, 0] }, { s: "O", p: [0.56, 0, 0] }],
  bonds: [[0, 1, 3]],
});

const so2 = (): Model3 => ({
  atoms: [{ s: "S", p: [0, 0.36, 0] }, { s: "O", p: [-1.23, -0.36, 0] }, { s: "O", p: [1.23, -0.36, 0] }],
  bonds: [[0, 1, 2], [0, 2, 2]],
});

const ammonia = (): Model3 => {
  const hs: V3[] = [90, 210, 330].map((f) => [0.937 * Math.cos(rad(f)), -0.376, 0.937 * Math.sin(rad(f))] as V3);
  return {
    atoms: [{ s: "N", p: [0, 0.1, 0] }, ...hs.map((p) => ({ s: "H", p: add(p, [0, 0.1, 0]) as V3 }))],
    bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1]],
  };
};

const methane = (): Model3 => {
  const k = 0.63;
  const hs: V3[] = [[k, k, k], [k, -k, -k], [-k, k, -k], [-k, -k, k]];
  return {
    atoms: [{ s: "C", p: [0, 0, 0] }, ...hs.map((p) => ({ s: "H", p }))],
    bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]],
  };
};

const sulfur8 = (): Model3 => {
  const atoms: Atom3[] = [];
  const bonds: Bond3[] = [];
  for (let k = 0; k < 8; k++) {
    const a = rad(k * 45);
    atoms.push({ s: "S", p: [2.3 * Math.cos(a), k % 2 === 0 ? 0.5 : -0.5, 2.3 * Math.sin(a)] });
  }
  for (let k = 0; k < 8; k++) bonds.push([k, (k + 1) % 8, 1]);
  return { atoms, bonds };
};

/** سلسلة كربونية متعرّجة: الإيثانول والبيوتان */
const zig = (n: number): V3[] => {
  const c = Math.cos(rad(35.25));
  const s = Math.sin(rad(35.25));
  const pts: V3[] = [[0, 0, 0]];
  for (let k = 1; k < n; k++) {
    const prev = pts[k - 1];
    pts.push(add(prev, mul([c, k % 2 === 1 ? s : -s, 0], 1.54)));
  }
  return pts;
};

const ethanol = (): Model3 => {
  const [c1, c2] = zig(2);
  const d1 = unit(sub(c2, c1));
  const d2: V3 = [Math.cos(rad(35.25)), -Math.sin(rad(35.25)), 0];
  const o = add(c2, mul(d2, 1.43));
  const atoms: Atom3[] = [{ s: "C", p: c1 }, { s: "C", p: c2 }, { s: "O", p: o }];
  const bonds: Bond3[] = [[0, 1, 1], [1, 2, 1]];
  const add_h = (parent: number, from: V3, dir: V3, l: number) => {
    atoms.push({ s: "H", p: add(from, mul(dir, l)) });
    bonds.push([parent, atoms.length - 1, 1]);
  };
  tetraThree(d1).forEach((d) => add_h(0, c1, d, 1.09));
  tetraTwo(mul(d1, -1), d2).forEach((d) => add_h(1, c2, d, 1.09));
  add_h(2, o, tetraThree(mul(d2, -1))[0], 0.96);
  return { atoms, bonds };
};

const butane = (): Model3 => {
  const pts = zig(4);
  const atoms: Atom3[] = pts.map((p) => ({ s: "C", p }));
  const bonds: Bond3[] = [[0, 1, 1], [1, 2, 1], [2, 3, 1]];
  const add_h = (parent: number, dir: V3) => {
    atoms.push({ s: "H", p: add(pts[parent], mul(dir, 1.09)) });
    bonds.push([parent, atoms.length - 1, 1]);
  };
  tetraThree(unit(sub(pts[1], pts[0]))).forEach((d) => add_h(0, d));
  tetraTwo(unit(sub(pts[0], pts[1])), unit(sub(pts[2], pts[1]))).forEach((d) => add_h(1, d));
  tetraTwo(unit(sub(pts[1], pts[2])), unit(sub(pts[3], pts[2]))).forEach((d) => add_h(2, d));
  tetraThree(unit(sub(pts[2], pts[3]))).forEach((d) => add_h(3, d));
  return { atoms, bonds };
};

const sulfuric = (): Model3 => {
  const t: V3[] = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]].map((v) => unit(v as V3));
  const atoms: Atom3[] = [{ s: "S", p: [0, 0, 0] }];
  const bonds: Bond3[] = [];
  // أكسجينان بروابط مزدوجة
  [0, 1].forEach((k) => {
    atoms.push({ s: "O", p: mul(t[k], 1.43) });
    bonds.push([0, atoms.length - 1, 2]);
  });
  // مجموعتا OH
  [2, 3].forEach((k) => {
    const op = mul(t[k], 1.57);
    atoms.push({ s: "O", p: op });
    const oi = atoms.length - 1;
    bonds.push([0, oi, 1]);
    const pp = perp(t[k]);
    const u = add(mul(t[k], 0.309), mul(pp, 0.951));
    atoms.push({ s: "H", p: add(op, mul(u, 0.97)) });
    bonds.push([oi, atoms.length - 1, 1]);
  });
  return { atoms, bonds };
};

const nitric = (): Model3 => ({
  atoms: [
    { s: "N", p: [0, 0, 0] },
    { s: "O", p: [0, 1.21, 0] },
    { s: "O", p: [1.05, -0.605, 0] },
    { s: "O", p: [-1.22, -0.7, 0] },
    { s: "H", p: [-1.906, -0.014, 0] },
  ],
  bonds: [[0, 1, 2], [0, 2, 1.5], [0, 3, 1], [3, 4, 1]],
});

export const MODELS: Record<string, Model3> = {
  He: { atoms: [{ s: "He", p: [0, 0, 0] }], bonds: [] },
  H2: diatomic("H", 0.74, 1),
  O2: diatomic("O", 1.21, 2),
  O3: ozone(),
  N2: diatomic("N", 1.1, 3),
  F2: diatomic("F", 1.42, 1),
  Cl2: diatomic("Cl", 2.0, 1),
  Br2: diatomic("Br", 2.28, 1),
  S8: sulfur8(),
  H2O: water(),
  CO2: co2(),
  CO: co(),
  NH3: ammonia(),
  SO2: so2(),
  CH4: methane(),
  C2H5OH: ethanol(),
  H2SO4: sulfuric(),
  HNO3: nitric(),
  C4H10: butane(),
};

/** شبكة كلوريد الصوديوم n×n×n — أيونات متناوبة */
export function naclLattice(n: number): Model3 {
  const atoms: Atom3[] = [];
  const idx = new Map<string, number>();
  const half = (n - 1) / 2;
  for (let x = 0; x < n; x++)
    for (let y = 0; y < n; y++)
      for (let z = 0; z < n; z++) {
        const isNa = (x + y + z) % 2 === 0;
        idx.set(`${x},${y},${z}`, atoms.length);
        atoms.push({
          s: isNa ? "Na" : "Cl",
          p: [(x - half) * 2.8, (y - half) * 2.8, (z - half) * 2.8],
          r: isNa ? 0.62 : 0.95,
          label: isNa ? "+" : "−",
        });
      }
  const bonds: Bond3[] = [];
  for (let x = 0; x < n; x++)
    for (let y = 0; y < n; y++)
      for (let z = 0; z < n; z++) {
        const a = idx.get(`${x},${y},${z}`)!;
        for (const [dx, dy, dz] of [[1, 0, 0], [0, 1, 0], [0, 0, 1]]) {
          const b = idx.get(`${x + dx},${y + dy},${z + dz}`);
          if (b !== undefined) bonds.push([a, b, 0.5]);
        }
      }
  return { atoms, bonds };
}

/** قطعة صغيرة من الشبكة (2×2×2) للرسوم المصغّرة */
MODELS.NaCl2 = naclLattice(2);
