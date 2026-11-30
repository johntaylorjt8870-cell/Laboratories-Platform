import { useEffect, useId, useMemo, useState } from "react";
import { Check, ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from "lucide-react";
import { MOLECULES, bySym, cpk, cpkText, deg, valenceOf, type Molecule } from "../lib/chem";
import { R, Tex } from "./Tex";
import { Pill } from "./ui";

export type Mode = "dots" | "lines" | "ball";

const ELCOL: Record<string, string> = { H: "#c9761f", C: "#59615c", N: "#4f7fc4", O: "#d1574a", F: "#2f9a58", Cl: "#2a8a68" };
const GOLD = "#f0b429";
const ringOf = (s: string) => (s === "H" ? 36 : 44);
const DOT_R = 27;

interface Dot {
  atom: number;
  s0: { x: number; y: number };
  s2: { x: number; y: number };
  kind: "shared" | "lone";
}

function layout(mol: Molecule) {
  const dots: Dot[] = [];
  mol.atoms.forEach((a, ai) => {
    const v = valenceOf(bySym(a.sym));
    // المرحلة 0/1: توزيع نقاط لويس (مفرد ثم مزدوج)
    const sides = [-90, 0, 90, 180];
    const counts = [0, 0, 0, 0];
    const order: number[] = [];
    for (let k = 0; k < v; k++) {
      const s = k % 4;
      order.push(s);
      counts[s]++;
    }
    const seen = [0, 0, 0, 0];
    const s0 = order.map((s) => {
      const ang = deg(sides[s]);
      const off = counts[s] === 2 ? (seen[s]++ === 0 ? -4.6 : 4.6) : 0;
      return { ang, off };
    });
    // وجهات المرحلة 2
    const targets: { x: number; y: number; kind: "shared" | "lone" }[] = [];
    mol.bonds.forEach((b) => {
      if (b.a !== ai && b.b !== ai) return;
      const o = mol.atoms[b.a === ai ? b.b : b.a];
      const ax = a.x;
      const ay = a.y;
      const dx = o.x - ax;
      const dy = o.y - ay;
      const L = Math.hypot(dx, dy);
      const ux = dx / L;
      const uy = dy / L;
      const nx = -uy;
      const ny = ux;
      for (let p = 0; p < b.order; p++) {
        const cx = (ax + o.x) / 2 + nx * (p - (b.order - 1) / 2) * 13;
        const cy = (ay + o.y) / 2 + ny * (p - (b.order - 1) / 2) * 13;
        targets.push({ x: cx - ux * 5, y: cy - uy * 5, kind: "shared" });
      }
    });
    a.lone.forEach((an) => {
      const r = deg(an);
      const cx = a.x + DOT_R * Math.cos(r);
      const cy = a.y + DOT_R * Math.sin(r);
      const nx = -Math.sin(r);
      const ny = Math.cos(r);
      targets.push({ x: cx + nx * 4.6, y: cy + ny * 4.6, kind: "lone" });
      targets.push({ x: cx - nx * 4.6, y: cy - ny * 4.6, kind: "lone" });
    });
    for (let k = 0; k < v; k++) {
      const o = s0[k];
      const px = Math.cos(o.ang);
      const py = Math.sin(o.ang);
      const t = targets[k] ?? { x: a.x, y: a.y, kind: "lone" as const };
      dots.push({
        atom: ai,
        s0: { x: DOT_R * px + -py * o.off, y: DOT_R * py + px * o.off },
        s2: { x: t.x, y: t.y },
        kind: t.kind,
      });
    }
  });
  return dots;
}

export function LewisSvg({ mol, stage, mode, focus }: { mol: Molecule; stage: number; mode: Mode; focus?: number | null }) {
  const uid = useId().replace(/:/g, "");
  const dots = useMemo(() => layout(mol), [mol]);
  const sep = stage === 0;
  const pos = (i: number) => (sep ? { x: mol.atoms[i].sx, y: mol.atoms[i].sy } : { x: mol.atoms[i].x, y: mol.atoms[i].y });
  const tr = "transform 0.95s cubic-bezier(.5,.05,.2,1)";
  const ball = mode === "ball";
  const lines = mode === "lines" && stage >= 2;

  return (
    <svg viewBox="0 -16 420 310" className="w-full h-auto block max-h-[400px]" role="img" aria-label={`تمثيل لويس لـ ${mol.name}`}>
      <defs>
        <filter id={`g${uid}`} x="-120%" y="-120%" width="340%" height="340%">
          <feGaussianBlur stdDeviation="2" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        {mol.atoms.map((a, i) => (
          <clipPath key={i} id={`c${uid}${i}`}>
            <circle cx={mol.atoms[i].x} cy={mol.atoms[i].y} r={ringOf(a.sym)} />
          </clipPath>
        ))}
        <radialGradient id={`s${uid}`} cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.12" />
        </radialGradient>
      </defs>
      <rect x="0" y="-16" width="420" height="310" fill="#f7fbf8" />
      <g opacity="0.55">
        {Array.from({ length: 9 }).map((_, i) => (
          <line key={i} x1={i * 55} y1="-16" x2={i * 55} y2="294" stroke="#e1eee5" />
        ))}
      </g>

      {/* حلقات السطح (تتداخل من المرحلة 1) */}
      {!ball &&
        mol.atoms.map((a, i) => {
          const p = pos(i);
          const ok = stage >= 3;
          const f = focus === i;
          return (
            <circle
              key={i}
              cx={0}
              cy={0}
              r={ringOf(a.sym) + (f ? 3 : 0)}
              style={{ transform: `translate(${p.x}px,${p.y}px)`, transition: tr + ",r .3s, fill .4s, stroke .4s" }}
              fill={ok ? "rgba(77,148,104,.14)" : "rgba(119,176,138,.12)"}
              stroke={ok ? "#2f8f5b" : f ? "#c9761f" : "#8ec2a0"}
              strokeWidth={ok || f ? 2 : 1.4}
              strokeDasharray={ok ? undefined : "5 4"}
            />
          );
        })}

      {/* عدسة المشاركة */}
      {!ball && stage >= 2 &&
        mol.bonds.map((b, i) => (
          <g key={i} clipPath={`url(#c${uid}${b.a})`} className="anim-fade-up">
            <circle cx={mol.atoms[b.b].x} cy={mol.atoms[b.b].y} r={ringOf(mol.atoms[b.b].sym)} fill="rgba(240,180,41,.28)" stroke="#e0a82a" strokeWidth="1.4" />
          </g>
        ))}

      {/* خطوط الروابط */}
      {(lines || ball) &&
        mol.bonds.map((b, i) => {
          const A = mol.atoms[b.a];
          const B = mol.atoms[b.b];
          const dx = B.x - A.x;
          const dy = B.y - A.y;
          const L = Math.hypot(dx, dy);
          const nx = -dy / L;
          const ny = dx / L;
          const w = ball ? 7 : 3;
          return (
            <g key={i} className="anim-fade-up">
              {Array.from({ length: b.order }).map((_, p) => {
                const o = ball ? (p - (b.order - 1) / 2) * 7 : (p - (b.order - 1) / 2) * 7;
                return <line key={p} x1={A.x + nx * o} y1={A.y + ny * o} x2={B.x + nx * o} y2={B.y + ny * o} stroke={ball ? "#9aa59f" : "#2e5f43"} strokeWidth={ball && b.order > 1 ? 4 : w} strokeLinecap="round" />;
              })}
            </g>
          );
        })}

      {/* الذرّات */}
      {mol.atoms.map((a, i) => {
        const p = pos(i);
        return (
          <g key={i} style={{ transform: `translate(${p.x}px,${p.y}px)`, transition: tr }}>
            {ball ? (
              <>
                <circle r={a.sym === "H" ? 17 : 23} fill={cpk[a.sym]} stroke="#37443d" strokeWidth="1" />
                <circle r={a.sym === "H" ? 17 : 23} fill={`url(#s${uid})`} />
                <text y={5.5} textAnchor="middle" className="kx" fontSize="16" fontWeight={700} fill={cpkText[a.sym]}>{a.sym}</text>
              </>
            ) : (
              <>
                <circle r={14} fill="#fff" stroke="#2e6f4a" strokeWidth="1.8" />
                <text y={5.4} textAnchor="middle" className="kx" fontSize="15.5" fontWeight={700} fill="#1d3b2b">{a.sym}</text>
              </>
            )}
          </g>
        );
      })}

      {/* الإلكترونات */}
      {!ball &&
        dots.map((d, k) => {
          const base = pos(d.atom);
          const A = mol.atoms[d.atom];
          const shared = stage >= 2 && d.kind === "shared";
          const hide = shared && lines;
          const p = stage >= 2 ? d.s2 : { x: base.x + d.s0.x, y: base.y + d.s0.y };
          const col = shared ? GOLD : ELCOL[A.sym] ?? "#2a8a68";
          return (
            <g key={k} style={{ transform: `translate(${p.x}px,${p.y}px)`, transition: tr, opacity: hide ? 0 : 1 }}>
              <circle r={shared ? 4.9 : 4.2} fill={col} stroke="#fff" strokeWidth="1" filter={shared ? `url(#g${uid})` : undefined} />
            </g>
          );
        })}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
export function atomCounts(mol: Molecule) {
  return mol.atoms.map((a, i) => {
    const shared = mol.bonds.filter((b) => b.a === i || b.b === i).reduce((s, b) => s + b.order * 2, 0);
    const lone = a.lone.length * 2;
    const target = a.sym === "H" ? 2 : 8;
    return { sym: a.sym, shared, lone, total: shared + lone, target, v: valenceOf(bySym(a.sym)) };
  });
}

const orderName = ["", "وحيدة", "مضاعفة", "ثلاثية"];

const STAGES = ["ذرّات منفصلة", "تتقارب وتتداخل", "تشارك الأزواج", "تحقّق الاستقرار"];

export function LewisPlayer({ molId, pickable = true, startStage = 0 }: { molId?: string; pickable?: boolean; startStage?: number }) {
  const [id, setId] = useState(molId ?? "h2o");
  const mol = MOLECULES.find((m) => m.id === id)!;
  const [stage, setStage] = useState(startStage);
  const [mode, setMode] = useState<Mode>("dots");
  const [play, setPlay] = useState(false);
  const [focus, setFocus] = useState<number | null>(null);
  const counts = useMemo(() => atomCounts(mol), [mol]);

  useEffect(() => {
    if (molId) setId(molId);
  }, [molId]);

  useEffect(() => {
    if (!play) return;
    const t = setTimeout(() => (stage >= 3 ? setPlay(false) : setStage(stage + 1)), 2300);
    return () => clearTimeout(t);
  }, [play, stage]);

  const sharedPairs = mol.bonds.reduce((s, b) => s + b.order, 0);
  const kinds = Array.from(new Set(mol.bonds.map((b) => b.order)));

  const stageText = [
    "كل ذرّة منفصلة تحمل إلكترونات سطحها بالتوزيع النقطي للويس: نقطة لكل إلكترون سطحي.",
    "تقترب الذرّات فتتداخل أسطحها. كل ذرّة تسعى لإكمال سطحها: 2 للهيدروجين و8 لبقية الذرّات هنا.",
    "تتشارك الذرّات أزواجاً إلكترونية (الذهبية = أزواج مشتركة)، وتبقى بقية الإلكترونات أزواجاً غير مشتركة.",
    "كل ذرّة تعدّ الأزواج المشتركة مع أزواجها غير المشتركة فيكتمل سطحها: الاستقرار تحقّق.",
  ];

  return (
    <div className="rounded-2xl border border-g-200 bg-white/70 overflow-hidden">
      {pickable && (
        <div className="p-3 border-b border-g-100 bg-g-50/70 flex flex-wrap gap-1.5">
          {MOLECULES.map((m) => (
            <button key={m.id} onClick={() => { setId(m.id); setStage(0); setPlay(false); }} className={`btn !py-1 !px-3 border ${m.id === id ? "pill-on" : "btn-soft"}`}>
              <Tex c={m.tex} />
            </button>
          ))}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2 p-3 border-b border-g-100">
        {STAGES.map((t, i) => (
          <button key={i} onClick={() => { setPlay(false); setStage(i); }} className={`btn !py-1 !px-2.5 !text-[13px] border ${stage === i ? "pill-on" : "btn-soft"}`}>
            <span className={`w-5 h-5 rounded-full grid place-items-center text-[11px] ${stage === i ? "bg-white/25" : "bg-g-200"}`}><Tex c={String(i + 1)} /></span>
            {t}
          </button>
        ))}
        <div className="flex gap-1.5 me-auto">
          <button className="btn btn-ghost !p-2" onClick={() => setStage(Math.max(0, stage - 1))} aria-label="السابق"><ChevronRight size={16} /></button>
          <button className="btn btn-ghost !p-2" onClick={() => setStage(Math.min(3, stage + 1))} aria-label="التالي"><ChevronLeft size={16} /></button>
          <button className="btn btn-primary !py-1.5" onClick={() => { if (!play && stage >= 3) setStage(0); setPlay(!play); }}>
            {play ? <Pause size={15} /> : <Play size={15} />} {play ? "إيقاف" : "تشغيل"}
          </button>
          <button className="btn btn-ghost !p-2" onClick={() => { setPlay(false); setStage(0); }} aria-label="إعادة"><RotateCcw size={16} /></button>
        </div>
      </div>

      <div className="grid md:grid-cols-[1.3fr_1fr]">
        <div className="relative">
          <LewisSvg mol={mol} stage={stage} mode={mode} focus={focus} />
          <div className="absolute top-2 start-2 flex gap-1.5">
            <Pill on={mode === "dots"} onClick={() => setMode("dots")}>نقاط</Pill>
            <Pill on={mode === "lines"} onClick={() => setMode("lines")}>خطوط</Pill>
            <Pill on={mode === "ball"} onClick={() => setMode("ball")}>كرات</Pill>
          </div>
          <div className="absolute bottom-2 end-3 text-2xl font-bold text-g-800/80">
            <Tex c={mol.tex} />
          </div>
        </div>

        <div className="p-4 border-t md:border-t-0 md:border-s border-g-100 space-y-3">
          <div>
            <div className="font-bold text-g-900 mb-1">{mol.name}</div>
            <div className="text-[14.5px] leading-[1.9] text-g-900/90"><R>{stageText[stage]}</R></div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-sm">
            <div className="rounded-xl bg-sand-50 border border-sand-200 px-3 py-2">
              <div className="text-[11.5px] font-semibold text-sand-600">الأزواج المشتركة</div>
              <div className="font-bold flex items-center gap-2"><Tex c={String(sharedPairs)} /> <span className="text-xs font-semibold">{kinds.length === 1 && sharedPairs === mol.bonds.length ? `رابطة ${orderName[kinds[0]]}` : "روابط وحيدة"}{sharedPairs > 1 && mol.bonds.length > 1 ? "" : ""}</span></div>
            </div>
            <div className="rounded-xl bg-g-50 border border-g-200 px-3 py-2">
              <div className="text-[11.5px] font-semibold text-g-700/80">الحالة (درجة الغرفة)</div>
              <div className="font-bold">{mol.state}</div>
            </div>
          </div>

          <div className="space-y-1.5">
            {counts.map((c, i) => {
              const ok = c.total === c.target;
              return (
                <button
                  key={i}
                  onMouseEnter={() => setFocus(i)}
                  onMouseLeave={() => setFocus(null)}
                  onFocus={() => setFocus(i)}
                  onBlur={() => setFocus(null)}
                  className={`w-full flex items-center justify-between gap-2 rounded-xl border px-3 py-1.5 text-[13.5px] transition ${stage >= 3 ? (ok ? "bg-[#e1f3e8] border-ok" : "bg-[#fbe9e6] border-bad") : "bg-white border-g-200"}`}
                >
                  <span className="flex items-center gap-2"><span className="font-bold"><Tex c={`\\ce{${c.sym}}`} /></span> <span className="text-g-700">سطح الذرّة</span></span>
                  {stage >= 3 ? (
                    <span className="flex items-center gap-1.5">
                      <Tex c={`${c.lone} + ${c.shared} = ${c.total}`} />
                      {ok && <Check size={15} className="text-ok" />}
                    </span>
                  ) : stage === 2 ? (
                    <span className="text-xs text-g-700"><Tex c={`${c.lone}`} /> غير مشترك + <Tex c={`${c.shared}`} /> مشترك</span>
                  ) : (
                    <span className="text-xs text-g-700">إلكترونات السطح <Tex c={`${c.v}`} /></span>
                  )}
                </button>
              );
            })}
          </div>
          {stage >= 3 && <div className="text-[13.5px] text-g-800 leading-[1.9]"><R>{mol.note}</R></div>}
        </div>
      </div>
    </div>
  );
}
