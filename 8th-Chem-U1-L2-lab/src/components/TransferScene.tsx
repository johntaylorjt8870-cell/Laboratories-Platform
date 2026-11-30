import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from "lucide-react";
import { bySym, cfgTex, chargeTex, ionTex, shellsFor, type IonicSpec } from "../lib/chem";
import { shellR } from "./AtomSvg";
import { R, Tex } from "./Tex";

const S = 0.9;
const CORAL = "#e8743b";
const GOLD = "#e9a912";

interface Atom {
  sym: string;
  x: number;
  y: number;
  role: "d" | "a";
  z: number;
  shells: number[];
  charge: number;
}
interface Dot {
  x: number;
  y: number;
  kind: "inner" | "val" | "moved";
  t?: number;
}

const rad = (d: number) => (d * Math.PI) / 180;
const pos = (a: Atom, shell: number, ang: number) => ({
  x: a.x + shellR(shell) * S * Math.cos(rad(ang)),
  y: a.y + shellR(shell) * S * Math.sin(rad(ang)),
});

function build(spec: IonicSpec) {
  const atoms: Atom[] = [
    ...spec.donors.map((d) => ({ sym: d.sym, x: d.x, y: d.y, role: "d" as const })),
    ...spec.acceptors.map((d) => ({ sym: d.sym, x: d.x, y: d.y, role: "a" as const })),
  ].map((a) => {
    const el = bySym(a.sym);
    return { ...a, z: el.z, shells: shellsFor(el.z), charge: 0 };
  });
  const nd = spec.donors.length;
  const dIdx = (d: number) => d;
  const aIdx = (a: number) => nd + a;

  // شحنات الأيونات
  spec.transfers.forEach((t) => {
    atoms[dIdx(t.d)].charge += 1;
    atoms[aIdx(t.a)].charge -= 1;
  });

  const dots: Dot[][] = atoms.map(() => []);
  const dest: { sx: number; sy: number; ex: number; ey: number }[] = [];

  // الإلكترونات الداخلية
  atoms.forEach((a, ai) => {
    a.shells.forEach((k, i) => {
      const isLast = i === a.shells.length - 1;
      if (isLast) return;
      for (let j = 0; j < k; j++) {
        const p = pos(a, i, -90 + i * 17 + (360 * j) / k);
        dots[ai].push({ ...p, kind: "inner" });
      }
    });
  });

  // نقاط البداية عند المانح
  const starts: { x: number; y: number }[] = [];
  spec.transfers.forEach((t, ti) => {
    const d = atoms[dIdx(t.d)];
    const a = atoms[aIdx(t.a)];
    const dir = (Math.atan2(a.y - d.y, a.x - d.x) * 180) / Math.PI;
    const group = spec.transfers.map((x, i) => ({ x, i })).filter((g) => g.x.d === t.d && g.x.a === t.a);
    const g = group.findIndex((q) => q.i === ti);
    const ang = dir + (g - (group.length - 1) / 2) * 26;
    starts[ti] = pos(d, d.shells.length - 1, ang);
    dots[dIdx(t.d)].push({ ...starts[ti], kind: "moved", t: ti });
  });

  // مواضع الوصول عند اللافلز
  atoms.forEach((a, ai) => {
    if (a.role !== "a") return;
    const aj = ai - nd;
    const inc = spec.transfers.map((t, ti) => ({ t, ti })).filter((q) => q.t.a === aj);
    const donorsSet = new Set(inc.map((q) => q.t.d));
    const off = donorsSet.size === 1 && inc.length % 2 === 0 ? 22.5 : 0;
    const slots = Array.from({ length: 8 }, (_, k) => off + 45 * k);
    const used = new Set<number>();
    const last = a.shells.length - 1;
    inc.forEach(({ t, ti }) => {
      const d = atoms[dIdx(t.d)];
      const dir = (Math.atan2(d.y - a.y, d.x - a.x) * 180) / Math.PI;
      let best = -1;
      let bd = 1e9;
      slots.forEach((s, k) => {
        if (used.has(k)) return;
        let diff = Math.abs((((s - dir) % 360) + 540) % 360 - 180);
        diff = Math.abs(diff);
        if (diff < bd - 1e-6) {
          bd = diff;
          best = k;
        }
      });
      used.add(best);
      const p = pos(a, last, slots[best]);
      dest[ti] = { sx: starts[ti].x, sy: starts[ti].y, ex: p.x, ey: p.y };
      dots[ai].push({ ...p, kind: "moved", t: ti });
    });
    slots.forEach((s, k) => {
      if (used.has(k)) return;
      dots[ai].push({ ...pos(a, last, s), kind: "val" });
    });
  });

  return { atoms, dots, dest, nd };
}

const TITLES = ["ذرّات متعادلة", "انتقال الإلكترون", "تكوّن الأيونات", "التجاذب الكهربائي"];

export function TransferScene({ spec }: { spec: IonicSpec }) {
  const [stage, setStage] = useState(0);
  const [play, setPlay] = useState(false);
  const m = useMemo(() => build(spec), [spec]);

  useEffect(() => {
    setStage(0);
    setPlay(false);
  }, [spec.id]);

  useEffect(() => {
    if (!play) return;
    const id = setTimeout(() => {
      if (stage >= 3) setPlay(false);
      else setStage(stage + 1);
    }, stage === 1 ? 3200 : 2400);
    return () => clearTimeout(id);
  }, [play, stage]);

  const { atoms, dots, dest, nd } = m;

  const texts = [
    "كل ذرّة متعادلة كهربائياً: عدد بروتوناتها (الموجبة) يساوي عدد إلكتروناتها (السالبة). الإلكترونات **البرتقالية** هي التي ستنتقل، و**الذهبية** إلكترونات سطح اللافلزّ، والنقاط المتقطّعة أماكن شاغرة.",
    "تقترب الذرّات فتنتقل إلكترونات سطح الفلزّ إلى الأماكن الشاغرة في سطح اللافلزّ. عدد الإلكترونات المفقودة = عدد الإلكترونات المكتسبة.",
    "بعد الانتقال: الفلزّ فقد سويته الأخيرة فصار أيوناً موجباً بسوية خارجية مكتملة، واللافلزّ اكتمل سطحه (8) فصار أيوناً سالباً.",
    spec.ratioText + " الأيونان المتعاكسان يتجاذبان بقوة كهربائية ساكنة: هذه هي **الرابطة الأيونية**.",
  ];

  const W = 600;
  const H = 330;

  return (
    <div className="rounded-2xl border border-g-200 bg-white/70 overflow-hidden">
      {/* أزرار المراحل */}
      <div className="flex flex-wrap items-center gap-2 p-3 border-b border-g-100 bg-g-50/60">
        {TITLES.map((t, i) => (
          <button key={i} onClick={() => { setPlay(false); setStage(i); }} className={`btn !py-1 !px-2.5 !text-[13px] border ${stage === i ? "pill-on" : "btn-soft"}`}>
            <span className={`w-5 h-5 rounded-full grid place-items-center text-[11px] ${stage === i ? "bg-white/25" : "bg-g-200"}`}><Tex c={String(i + 1)} /></span>
            {t}
          </button>
        ))}
        <div className="flex gap-1.5 me-auto ms-0">
          <button className="btn btn-ghost !p-2" onClick={() => setStage(Math.max(0, stage - 1))} aria-label="السابق"><ChevronRight size={16} /></button>
          <button className="btn btn-ghost !p-2" onClick={() => setStage(Math.min(3, stage + 1))} aria-label="التالي"><ChevronLeft size={16} /></button>
          <button className="btn btn-primary !py-1.5" onClick={() => { if (!play && stage >= 3) setStage(0); setPlay(!play); }}>
            {play ? <Pause size={15} /> : <Play size={15} />} {play ? "إيقاف" : "تشغيل"}
          </button>
          <button className="btn btn-ghost !p-2" onClick={() => { setPlay(false); setStage(0); }} aria-label="إعادة"><RotateCcw size={16} /></button>
        </div>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block max-h-[400px]" role="img" aria-label="مشهد انتقال الإلكترونات">
        <defs>
          <filter id="tsGlow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="2.2" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <radialGradient id="tsNuc" cx="35%" cy="30%" r="80%">
            <stop offset="0%" stopColor="#5fae82" />
            <stop offset="100%" stopColor="#1d3b2b" />
          </radialGradient>
          <marker id="tsArrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 z" fill="#2e6f4a" />
          </marker>
        </defs>
        <rect width={W} height={H} fill="#f7fbf8" />
        <g opacity="0.5">
          {Array.from({ length: 12 }).map((_, i) => (
            <line key={i} x1={i * 55} y1="0" x2={i * 55} y2={H} stroke="#e1eee5" />
          ))}
        </g>

        {/* هالة الأيونات */}
        {stage >= 2 &&
          atoms.map((a, i) => (
            <circle key={"halo" + i} cx={a.x} cy={a.y} r={shellR(Math.max(a.shells.length - (a.role === "d" ? 2 : 1), 0)) * S + 12} fill={a.role === "d" ? "#d4812c" : "#357e9e"} opacity={0.13} className="anim-pop" style={{ transformOrigin: `${a.x}px ${a.y}px` }} />
          ))}

        {/* الذرّات */}
        {atoms.map((a, ai) => (
          <g key={ai}>
            {a.shells.map((_, i) => {
              const isLast = i === a.shells.length - 1;
              const gone = a.role === "d" && isLast && stage >= 2;
              return <circle key={i} cx={a.x} cy={a.y} r={shellR(i) * S} fill="none" stroke={gone ? "#b9d3c1" : isLast ? "#e0a82a" : "#9cc5aa"} strokeDasharray={gone ? "3 4" : undefined} strokeWidth={isLast && !gone ? 1.4 : 1} opacity={gone ? 0.6 : 0.95} />;
            })}
            <circle cx={a.x} cy={a.y} r={15} fill="url(#tsNuc)" />
            <text x={a.x} y={a.y + 3.5} textAnchor="middle" className="kx" fontSize="10" fill="#fff" fontWeight={700}>
              {`+${a.z}`}
            </text>

            {dots[ai].map((d, di) => {
              if (d.kind === "inner") return <circle key={di} cx={d.x} cy={d.y} r={4} fill="#5c9a76" stroke="#2e5f43" strokeWidth={0.5} />;
              if (d.kind === "val") return <circle key={di} cx={d.x} cy={d.y} r={4.2} fill={GOLD} stroke="#b4821a" strokeWidth={0.6} filter="url(#tsGlow)" />;
              const t = d.t!;
              const isDonorDot = a.role === "d";
              if (isDonorDot) {
                // عند المانح: تظهر قبل الانتقال فقط
                if (stage === 0) return <circle key={di} cx={d.x} cy={d.y} r={4.4} fill={CORAL} stroke="#a64a1d" strokeWidth={0.6} filter="url(#tsGlow)" />;
                return null;
              }
              // عند اللافلز: شاغرة قبل الوصول، ثم إلكترون وصل
              if (stage === 0) return <circle key={di} cx={d.x} cy={d.y} r={4.4} fill="none" stroke={CORAL} strokeWidth={1.1} strokeDasharray="2 2" />;
              if (stage === 1) {
                const q = dest[t];
                const dx = q.ex - q.sx;
                const dy = q.ey - q.sy;
                const ctrlY = Math.min(q.sy, q.ey) - 80 - t * 14 - q.sy;
                return (
                  <g key={di + "-" + stage}>
                    <circle cx={d.x} cy={d.y} r={4.4} fill="none" stroke={CORAL} strokeWidth={1.1} strokeDasharray="2 2" opacity={0.7} />
                    <path d={`M${q.sx},${q.sy} Q${q.sx + dx / 2},${q.sy + ctrlY} ${q.ex},${q.ey}`} fill="none" stroke={CORAL} strokeWidth={1} strokeDasharray="4 5" opacity={0.55} />
                    <circle cx={q.sx} cy={q.sy} r={4.8} fill={CORAL} stroke="#a64a1d" strokeWidth={0.6} filter="url(#tsGlow)">
                      <animateMotion dur="1.9s" begin={`${t * 0.55}s`} fill="freeze" path={`M0,0 Q${dx / 2},${ctrlY} ${dx},${dy}`} calcMode="spline" keySplines="0.45 0 0.2 1" keyTimes="0;1" />
                    </circle>
                  </g>
                );
              }
              return <circle key={di} cx={d.x} cy={d.y} r={4.4} fill={CORAL} stroke="#a64a1d" strokeWidth={0.6} filter="url(#tsGlow)" />;
            })}

            {/* رمز الذرّة / الأيون */}
            <text x={a.x} y={a.y - shellR(Math.max(a.shells.length - 1, 0)) * S - 14} textAnchor="middle" className="kx" fontSize="19" fontWeight={700} fill={stage >= 2 ? (a.charge > 0 ? "#b86a1b" : "#2a6a88") : "#1d3b2b"}>
              {a.sym}
              {stage >= 2 && (
                <tspan dy="-8" fontSize="13">
                  {Math.abs(a.charge) > 1 ? Math.abs(a.charge) : ""}
                  {a.charge > 0 ? "+" : "\u2212"}
                </tspan>
              )}
            </text>
          </g>
        ))}

        {/* التجاذب */}
        {stage >= 3 &&
          spec.transfers
            .filter((t, i, arr) => arr.findIndex((q) => q.d === t.d && q.a === t.a) === i)
            .map((t, i) => {
              const d = atoms[t.d];
              const a = atoms[nd + t.a];
              const dirx = Math.sign(a.x - d.x);
              const dr = (shellR(Math.max(d.shells.length - 2, 0)) * S + 14) * dirx;
              const ar = (shellR(a.shells.length - 1) * S + 6) * dirx;
              const x1 = d.x + dr;
              const x2 = a.x - ar;
              const mid = (x1 + x2) / 2;
              return (
                <g key={i} className="anim-fade-up">
                  <line x1={x1} y1={d.y} x2={mid - dirx * 4} y2={d.y} stroke="#2e6f4a" strokeWidth="2.4" markerEnd="url(#tsArrow)" className="flow-dash" strokeDasharray="6 5" />
                  <line x1={x2} y1={d.y} x2={mid + dirx * 4} y2={d.y} stroke="#2e6f4a" strokeWidth="2.4" markerEnd="url(#tsArrow)" className="flow-dash" strokeDasharray="6 5" />
                  <text x={mid} y={d.y - 12} textAnchor="middle" fontSize="12.5" fontWeight={600} fill="#2e5f43">
                    تجاذب كهربائي
                  </text>
                </g>
              );
            })}
      </svg>

      {/* عدّادات حيّة */}
      <div className="grid gap-2 p-3 sm:grid-cols-2 lg:grid-cols-3 bg-g-50/60 border-t border-g-100">
        {atoms.map((a, i) => {
          const ion = stage >= 2;
          const ne = a.z - (ion ? a.charge : 0);
          const q = a.z - ne;
          const sh = shellsFor(ne);
          const isCat = ion && a.charge > 0;
          const isAn = ion && a.charge < 0;
          return (
            <div key={i} className={`rounded-xl border px-3 py-2 text-sm ${isCat ? "bg-[#fbefe0] border-[#efc99b]" : isAn ? "bg-[#e6f1f6] border-[#a9cfdb]" : "bg-white border-g-200"}`}>
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-[15px]"><Tex c={ionTex(a.sym, ion ? a.charge : 0)} /></span>
                <span className="text-xs text-g-700">{a.role === "d" ? "فلزّ (يفقد)" : "لافلزّ (يكتسب)"}</span>
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-0.5 text-[13px]">
                <Tex c={`N_p=${a.z}`} />
                <Tex c={`N_e=${ne}`} />
                <Tex c={`q=${a.z}-${ne}=${chargeTex(q)}`} />
                <Tex c={cfgTex(sh)} />
              </div>
            </div>
          );
        })}
      </div>

      <div className="px-4 py-3 text-[14.5px] leading-[1.95] border-t border-g-100 bg-white">
        <div className="font-bold text-g-800 mb-0.5">{TITLES[stage]}</div>
        <R>{texts[stage]}</R>
      </div>
    </div>
  );
}
