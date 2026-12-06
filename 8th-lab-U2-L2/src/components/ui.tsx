import {
  useEffect,
  useRef,
  type CSSProperties,
  type ReactNode,
} from "react";
import { IconBolt, IconChevronDown, IconCheck, IconStar, IconWarn, IconFlask } from "./icons";

/* ---------------- كشف عند التمرير ---------------- */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("on");
          io.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

/* ---------------- تنبيهات ملوّنة ---------------- */
export type Tone = "def" | "law" | "tip" | "warn" | "real" | "story";

const TONES: Record<
  Tone,
  { box: string; chip: string; title: string; edge: string; label: string }
> = {
  def: {
    box: "bg-forest-50 border-forest-300",
    chip: "bg-forest-600 text-white",
    title: "text-forest-800",
    edge: "border-s-forest-600",
    label: "تعريف",
  },
  law: {
    box: "bg-volt-100 border-volt-300",
    chip: "bg-volt-500 text-white",
    title: "text-volt-700",
    edge: "border-s-volt-500",
    label: "قانون",
  },
  tip: {
    box: "bg-skyel-300/15 border-skyel-300",
    chip: "bg-skyel-500 text-white",
    title: "text-skyel-700",
    edge: "border-s-skyel-500",
    label: "إثراء",
  },
  warn: {
    box: "bg-danger-100 border-danger-500/40",
    chip: "bg-danger-500 text-white",
    title: "text-danger-700",
    edge: "border-s-danger-500",
    label: "انتبه!",
  },
  real: {
    box: "bg-white border-forest-200",
    chip: "bg-forest-900 text-volt-300",
    title: "text-forest-800",
    edge: "border-s-forest-900",
    label: "من الحياة",
  },
  story: {
    box: "bg-forest-50/70 border-forest-200",
    chip: "bg-forest-800 text-forest-100",
    title: "text-forest-800",
    edge: "border-s-forest-800",
    label: "قصة",
  },
};

const TONE_ICON: Record<Tone, (p: { className?: string }) => ReactNode> = {
  def: IconCheck,
  law: IconBolt,
  tip: IconStar,
  warn: IconWarn,
  real: IconBolt,
  story: IconFlask,
};

export function Callout({
  tone = "tip",
  title,
  icon,
  children,
  className = "",
}: {
  tone?: Tone;
  title?: string;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  const t = TONES[tone];
  const Icon = TONE_ICON[tone];
  return (
    <div className={`flex gap-3 rounded-2xl border border-s-4 p-4 sm:p-5 ${t.box} ${t.edge} ${className}`}>
      <span className={`grid size-9 shrink-0 place-items-center rounded-xl ${t.chip}`}>
        {icon ?? <Icon className="size-5" />}
      </span>
      <div className="min-w-0">
        <p className={`mb-1 text-sm font-bold ${t.title}`}>{title ?? t.label}</p>
        <div className="text-[15px] leading-7 text-ink/90">{children}</div>
      </div>
    </div>
  );
}

/* ---------------- لوحة تجربة ---------------- */
export function Lab({
  icon,
  title,
  badge = "تجربة حيّة",
  children,
  className = "",
}: {
  icon: ReactNode;
  title: string;
  badge?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`overflow-hidden rounded-[24px] border border-forest-200 bg-white shadow-lift ${className}`}>
      <header className="flex flex-wrap items-center justify-between gap-3 bg-forest-950 px-5 py-3.5">
        <div className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-xl bg-volt-400 text-forest-950">{icon}</span>
          <h3 className="font-bold text-forest-50">{title}</h3>
        </div>
        <span className="rounded-full border border-volt-400/40 bg-volt-400/10 px-3 py-1 text-xs font-bold text-volt-300">
          ⚡ {badge}
        </span>
      </header>
      <div className="p-4 sm:p-6">{children}</div>
    </section>
  );
}

/* ---------------- عنوان قسم فرعي ---------------- */
export function SectionHead({
  icon,
  title,
  desc,
}: {
  icon: ReactNode;
  title: string;
  desc?: string;
}) {
  return (
    <div className="mb-4 flex items-start gap-3">
      <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-forest-200 bg-forest-50 text-forest-700">
        {icon}
      </span>
      <div>
        <h3 className="text-lg font-bold text-forest-900 sm:text-xl">{title}</h3>
        {desc && <p className="mt-0.5 text-sm text-ink/60">{desc}</p>}
      </div>
    </div>
  );
}

/* ---------------- منزلق ---------------- */
export function SliderRow({
  label,
  value,
  onChange,
  min,
  max,
  step,
  unit,
  color = "forest",
  format,
}: {
  label: ReactNode;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step: number;
  unit: string;
  color?: "forest" | "volt" | "sky" | "danger";
  format?: (v: number) => string;
}) {
  const hex = { forest: "#22704c", volt: "#c97f14", sky: "#2a6f9e", danger: "#c2543f" }[color];
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div className="mb-1 flex items-center justify-between gap-2">
        <span className="text-sm font-bold text-forest-800">{label}</span>
        <span dir="ltr" className="rounded-md bg-forest-950 px-2.5 py-0.5 font-mono text-sm font-semibold text-volt-300">
          {format ? format(value) : value} <span className="text-[10px] text-forest-300">{unit}</span>
        </span>
      </div>
      <input
        dir="ltr"
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ "--fill": `${pct}%`, "--range-color": hex } as CSSProperties}
      />
      <div dir="ltr" className="-mt-1 flex justify-between font-mono text-[10px] text-forest-500">
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </div>
  );
}

/* ---------------- عدّاد عقربي ---------------- */
export function Gauge({
  value,
  max,
  min = 0,
  unit,
  label,
  color = "forest",
}: {
  value: number;
  max: number;
  min?: number;
  unit: string;
  label?: string;
  color?: "forest" | "volt" | "sky" | "danger";
}) {
  const hex = { forest: "#22704c", volt: "#e89f22", sky: "#3f97d6", danger: "#c2543f" }[color];
  const frac = Math.min(1, Math.max(0, (value - min) / (max - min)));
  const angle = -90 + 180 * frac;
  const R = 84;
  const C = Math.PI * R;
  const ticks = 5;
  const fmt = (v: number) => {
    const r = Math.round(v * 100) / 100;
    return r.toString();
  };
  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 220 132" className="w-full max-w-[250px]">
        <path d="M 26 118 A 84 84 0 0 1 194 118" fill="none" stroke="#dcefe3" strokeWidth="13" strokeLinecap="round" />
        <path
          d="M 26 118 A 84 84 0 0 1 194 118"
          fill="none"
          stroke={hex}
          strokeWidth="13"
          strokeLinecap="round"
          strokeDasharray={C}
          strokeDashoffset={C * (1 - frac)}
          style={{ transition: "stroke-dashoffset .55s cubic-bezier(.3,1.2,.5,1)" }}
        />
        {Array.from({ length: ticks + 1 }).map((_, i) => {
          const a = ((-90 + (180 * i) / ticks) * Math.PI) / 180;
          const sin = Math.sin(a);
          const cos = Math.cos(a);
          const tv = min + ((max - min) * i) / ticks;
          return (
            <g key={i}>
              <line
                x1={110 + sin * 66}
                y1={118 - cos * 66}
                x2={110 + sin * 74}
                y2={118 - cos * 74}
                stroke="#7ba58c"
                strokeWidth="2"
              />
              <text
                x={110 + sin * 53}
                y={118 - cos * 53 + 3}
                textAnchor="middle"
                fontSize="9.5"
                fill="#58705f"
                fontFamily="IBM Plex Mono, monospace"
              >
                {fmt(tv)}
              </text>
            </g>
          );
        })}
        <g
          style={{
            transform: `rotate(${angle}deg)`,
            transformOrigin: "110px 118px",
            transition: "transform .55s cubic-bezier(.3,1.25,.5,1)",
          }}
        >
          <line x1="110" y1="118" x2="110" y2="48" stroke="#17251e" strokeWidth="3" strokeLinecap="round" />
          <circle cx="110" cy="48" r="3" fill="#17251e" />
        </g>
        <circle cx="110" cy="118" r="9" fill="#123a2a" />
        <circle cx="110" cy="118" r="3" fill="#f2b647" />
      </svg>
      <div dir="ltr" className="-mt-1 rounded-lg bg-forest-950 px-3.5 py-1 font-mono text-lg font-semibold tracking-wide text-volt-300">
        {fmt(value)} <span className="text-[11px] text-forest-300">{unit}</span>
      </div>
      {label && <div className="mt-1.5 text-xs font-bold text-forest-700">{label}</div>}
    </div>
  );
}

/* ---------------- مفتاح شرائح ---------------- */
export function Seg<T extends string>({
  options,
  value,
  onChange,
  className = "",
}: {
  options: { id: T; label: ReactNode }[];
  value: T;
  onChange: (v: T) => void;
  className?: string;
}) {
  return (
    <div className={`flex gap-1 rounded-full border border-forest-200 bg-forest-50 p-1 ${className}`}>
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          onClick={() => onChange(o.id)}
          className={`flex-1 whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-bold transition-all duration-300 ${
            value === o.id ? "bg-forest-800 text-volt-300 shadow" : "text-forest-700 hover:bg-white"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

/* ---------------- نقاط متحركة على مسار ---------------- */
export function FlowDots({
  d,
  n = 8,
  dur = 7,
  r = 4,
  color = "#6db9ec",
  reverse = false,
  running = true,
  opacity = 1,
}: {
  d: string;
  n?: number;
  dur?: number;
  r?: number;
  color?: string;
  reverse?: boolean;
  running?: boolean;
  opacity?: number;
}) {
  if (!running) return null;
  return (
    <g opacity={opacity}>
      {Array.from({ length: n }).map((_, i) => (
        <circle key={i} r={r} fill={color} stroke="#0a2419" strokeWidth="0.6">
          <animateMotion
            dur={`${dur}s`}
            repeatCount="indefinite"
            path={d}
            begin={`${(-i * dur) / n}s`}
            keyPoints={reverse ? "1;0" : "0;1"}
            keyTimes="0;1"
            calcMode="linear"
          />
        </circle>
      ))}
    </g>
  );
}

/* ---------------- مصباح ---------------- */
export function BulbGlyph({
  cx,
  cy,
  r = 16,
  level = 0,
}: {
  cx: number;
  cy: number;
  r?: number;
  level?: number;
}) {
  const lit = level > 0.04;
  return (
    <g>
      {lit && (
        <>
          <circle cx={cx} cy={cy} r={r * 2.5} fill="#f2b647" opacity={level * 0.28} style={{ animation: "glowpulse 2.4s ease-in-out infinite" }} />
          <circle cx={cx} cy={cy} r={r * 1.6} fill="#f8d078" opacity={level * 0.4} />
        </>
      )}
      <circle cx={cx} cy={cy} r={r} fill={lit ? "#fff8e2" : "#eef3ee"} stroke="#8a7a4d" strokeWidth="2" />
      <path
        d={`M${cx - r * 0.5} ${cy + r * 0.45} l${r * 0.25} ${-r * 0.6} l${r * 0.25} ${r * 0.6} l${r * 0.25} ${-r * 0.6} l${r * 0.25} ${r * 0.6}`}
        fill="none"
        stroke={lit ? "#e89f22" : "#a9b3a9"}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={lit ? { animation: "glowpulse 1.6s ease-in-out infinite" } : undefined}
      />
    </g>
  );
}

/* ---------------- عنصر بطارية (خلية) ---------------- */
export function CellRow({ x, y, n = 1 }: { x: number; y: number; n?: number }) {
  const w = n * 26;
  return (
    <g>
      <line x1={x - 16} y1={y} x2={x} y2={y} stroke="#1c5a3e" strokeWidth="2.5" />
      {Array.from({ length: n }).map((_, i) => (
        <g key={i}>
          <line x1={x + i * 26} y1={y - 13} x2={x + i * 26} y2={y + 13} stroke="#c97f14" strokeWidth="2.5" strokeLinecap="round" />
          <line x1={x + i * 26 + 9} y1={y - 6.5} x2={x + i * 26 + 9} y2={y + 6.5} stroke="#2a6f9e" strokeWidth="5" strokeLinecap="round" />
          {i < n - 1 && <line x1={x + i * 26 + 9} y1={y} x2={x + (i + 1) * 26} y2={y} stroke="#1c5a3e" strokeWidth="2.5" />}
        </g>
      ))}
      <line x1={x + w - 17} y1={y} x2={x + w + 16} y2={y} stroke="#1c5a3e" strokeWidth="2.5" />
      <text x={x - 22} y={y - 10} fontSize="12" fill="#c97f14" fontFamily="IBM Plex Mono, monospace" textAnchor="middle">+</text>
      <text x={x + w + 22} y={y - 10} fontSize="12" fill="#2a6f9e" fontFamily="IBM Plex Mono, monospace" textAnchor="middle">−</text>
    </g>
  );
}

/* ---------------- رمز جهاز قياس ---------------- */
export function MeterCircle({
  cx,
  cy,
  r = 21,
  letter,
  color = "#1c5a3e",
}: {
  cx: number;
  cy: number;
  r?: number;
  letter: "A" | "V";
  color?: string;
}) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r + 4} fill="#f2f7f1" />
      <circle cx={cx} cy={cy} r={r} fill="#ffffff" stroke={color} strokeWidth="3" />
      <text
        x={cx}
        y={cy + r * 0.36}
        textAnchor="middle"
        fontSize={r * 1.05}
        fontWeight="700"
        fill={color}
        fontFamily="IBM Plex Mono, monospace"
      >
        {letter}
      </text>
    </g>
  );
}

/* ---------------- خطوة مرقّمة ---------------- */
export function Step({ n, children }: { n: number; children: ReactNode }) {
  return (
    <div className="flex items-start gap-3">
      <span dir="ltr" className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-forest-700 font-mono text-sm font-bold text-white">
        {n}
      </span>
      <div className="text-[15px] leading-7 text-ink/90">{children}</div>
    </div>
  );
}

/* ---------------- تعمّق أكثر ---------------- */
export function Deeper({ title = "تعمّق أكثر…", children }: { title?: string; children: ReactNode }) {
  return (
    <details className="deeper group px-4 py-3">
      <summary className="flex items-center justify-between gap-2 text-sm font-bold text-forest-700">
        <span className="flex items-center gap-2">
          <IconStar className="size-4 text-volt-500" />
          {title}
        </span>
        <IconChevronDown className="chev size-4" />
      </summary>
      <div className="mt-3 border-t border-forest-100 pt-3 text-[15px] leading-7 text-ink/85">{children}</div>
    </details>
  );
}
