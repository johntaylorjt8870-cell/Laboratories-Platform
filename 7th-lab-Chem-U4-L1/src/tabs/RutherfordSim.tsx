import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw, Rocket } from "lucide-react";
import { cn } from "@/utils/cn";
import { Btn, Segmented } from "@/components/ui";
import { R } from "@/lib/rich";

type Model = "thomson" | "nuclear";

interface Alpha {
  x: number;
  y: number;
  vx: number;
  vy: number;
  trail: { x: number; y: number }[];
  entered: boolean;
  crossed: boolean;
  cls: 0 | 1 | 2 | 3; // 0 غير مصنّف، 1 مستقيم، 2 منحرف، 3 مرتدّ
}

const W = 720;
const H = 360;
const SPEED = 6;
const K = 0.25; // شدّة التنافر في الرسم
const FOIL_X = [334, 362, 390];
const NUCLEI: { x: number; y: number }[] = (() => {
  const out: { x: number; y: number }[] = [];
  FOIL_X.forEach((fx, li) => {
    for (let j = 0; j < 4; j++) {
      out.push({
        x: fx + ((j * 7 + li * 3) % 5) - 2,
        y: (45 + j * 90 + li * 30 + (((j * 13 + li * 5) % 9) - 4)) % 360,
      });
    }
  });
  return out;
})();

function classify(a: Alpha): 1 | 2 | 3 {
  const ang = Math.abs((Math.atan2(a.vy, a.vx) * 180) / Math.PI);
  if (ang < 5) return 1;
  if (ang <= 90) return 2;
  return 3;
}

function gauss() {
  return (Math.random() + Math.random() + Math.random() + Math.random() - 2) * 1.7;
}

export default function RutherfordSim() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sim = useRef({
    particles: [] as Alpha[],
    counts: { s: 0, d: 0, b: 0 },
    acc: 0,
    running: true,
    model: "nuclear" as Model,
    rate: 5,
    slow: false,
    single: 0,
  });
  const [model, setModel] = useState<Model>("nuclear");
  const [running, setRunning] = useState(true);
  const [rate, setRate] = useState(5);
  const [stats, setStats] = useState({ s: 0, d: 0, b: 0 });

  useEffect(() => {
    sim.current.model = model;
    reset();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [model]);
  useEffect(() => {
    sim.current.running = running;
  }, [running]);
  useEffect(() => {
    sim.current.rate = rate;
  }, [rate]);

  const reset = () => {
    sim.current.particles = [];
    sim.current.counts = { s: 0, d: 0, b: 0 };
    sim.current.acc = 0;
    setStats({ s: 0, d: 0, b: 0 });
  };

  const fireOne = () => {
    sim.current.slow = true;
    sim.current.single = 1;
    sim.current.particles.push({ x: 40, y: 20 + Math.random() * 320, vx: SPEED, vy: 0, trail: [], entered: false, crossed: false, cls: 0 });
  };

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.scale(dpr, dpr);

    let raf = 0;
    let last = performance.now();
    let statTimer = 0;

    const count = (a: Alpha, c: 1 | 2 | 3) => {
      a.cls = c;
      const k = sim.current.counts;
      if (c === 1) k.s++;
      else if (c === 2) k.d++;
      else k.b++;
    };

    const update = (a: Alpha) => {
      const nuclear = sim.current.model === "nuclear";
      const sub = 4;
      const dt = (sim.current.slow ? 0.35 : 1) / sub;
      for (let s = 0; s < sub; s++) {
        if (nuclear) {
          for (let i = 0; i < NUCLEI.length; i++) {
            const n = NUCLEI[i];
            const dx = a.x - n.x;
            if (dx > 40 || dx < -40) continue;
            const dy = a.y - n.y;
            const r2 = dx * dx + dy * dy;
            if (r2 > 1600) continue;
            const r = Math.sqrt(r2) + 0.001;
            const f = ((K * SPEED * SPEED) / (r2 + 0.04)) * Math.exp(-r / 14);
            a.vx += (dx / r) * f * dt;
            a.vy += (dy / r) * f * dt;
          }
        }
        a.x += a.vx * dt;
        a.y += a.vy * dt;
      }
      if (!a.crossed && a.x > 362) {
        a.crossed = true;
        if (!nuclear) {
          const th = gauss() * 0.009;
          const c = Math.cos(th);
          const s = Math.sin(th);
          const vx = a.vx * c - a.vy * s;
          const vy = a.vx * s + a.vy * c;
          a.vx = vx;
          a.vy = vy;
        }
      }
      if (a.x > 330) a.entered = true;
      a.trail.push({ x: a.x, y: a.y });
      if (a.trail.length > 22) a.trail.shift();
      if (a.cls === 0) {
        if (a.vx > 0 && a.x > 450) count(a, classify(a));
        else if (a.vx < 0 && a.x < 310 && a.entered) count(a, 3);
      }
    };

    const draw = () => {
      const m = sim.current.model;
      ctx.clearRect(0, 0, W, H);
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, "#102a1e");
      bg.addColorStop(1, "#0b1d15");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);
      // شبكة خفيفة
      ctx.strokeStyle = "rgba(156,199,168,0.07)";
      ctx.lineWidth = 1;
      for (let x = 0; x <= W; x += 30) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H);
        ctx.stroke();
      }
      for (let y = 0; y <= H; y += 30) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }
      // المصدر
      const sg = ctx.createLinearGradient(0, 0, 40, 0);
      sg.addColorStop(0, "#3a6b50");
      sg.addColorStop(1, "#1d3d2e");
      ctx.fillStyle = sg;
      ctx.fillRect(0, 0, 38, H);
      ctx.fillStyle = "#6ba97f";
      for (let y = 18; y < H; y += 24) {
        ctx.beginPath();
        ctx.arc(30, y, 3, 0, 6.3);
        ctx.fill();
      }
      // الرقاقة
      const fg = ctx.createLinearGradient(318, 0, 410, 0);
      fg.addColorStop(0, "rgba(236,206,124,0.04)");
      fg.addColorStop(0.5, "rgba(236,206,124,0.2)");
      fg.addColorStop(1, "rgba(236,206,124,0.04)");
      ctx.fillStyle = fg;
      ctx.fillRect(318, 0, 92, H);
      ctx.strokeStyle = "rgba(236,206,124,0.5)";
      ctx.setLineDash([6, 6]);
      ctx.strokeRect(318, 0, 92, H);
      ctx.setLineDash([]);

      if (m === "nuclear") {
        ctx.strokeStyle = "rgba(156,199,168,0.28)";
        NUCLEI.forEach((n) => {
          ctx.beginPath();
          ctx.arc(n.x, n.y, 22, 0, 6.3);
          ctx.stroke();
        });
        ctx.fillStyle = "#ff7b66";
        NUCLEI.forEach((n) => {
          ctx.beginPath();
          ctx.arc(n.x, n.y, 3.4, 0, 6.3);
          ctx.fill();
        });
      } else {
        ctx.fillStyle = "rgba(255,123,102,0.55)";
        ctx.font = "16px serif";
        ctx.textAlign = "center";
        for (let y = 22; y < H; y += 34) for (let x = 340; x < 400; x += 24) ctx.fillText("+", x + ((y / 34) % 2 ? 8 : 0), y);
        ctx.fillStyle = "rgba(120,190,255,0.8)";
        for (let y = 30; y < H; y += 34) for (let x = 348; x < 400; x += 24) {
          ctx.beginPath();
          ctx.arc(x + ((y / 34) % 2 ? 10 : 0) - 6, y + 8, 1.8, 0, 6.3);
          ctx.fill();
        }
      }

      // الجسيمات
      sim.current.particles.forEach((a) => {
        const col = a.cls === 0 ? "125,200,255" : a.cls === 1 ? "125,200,255" : a.cls === 2 ? "255,214,102" : "255,123,102";
        for (let i = 1; i < a.trail.length; i++) {
          const t = i / a.trail.length;
          ctx.strokeStyle = `rgba(${col},${t * 0.85})`;
          ctx.lineWidth = 1 + t * 2;
          ctx.beginPath();
          ctx.moveTo(a.trail[i - 1].x, a.trail[i - 1].y);
          ctx.lineTo(a.trail[i].x, a.trail[i].y);
          ctx.stroke();
        }
        ctx.fillStyle = `rgb(${col})`;
        ctx.shadowColor = `rgb(${col})`;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(a.x, a.y, 3.4, 0, 6.3);
        ctx.fill();
        ctx.shadowBlur = 0;
      });
    };

    const frame = (t: number) => {
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      const S = sim.current;
      if (S.running) {
        if (!S.slow) {
          S.acc += S.rate * 4 * dt;
          while (S.acc >= 1) {
            S.acc -= 1;
            S.particles.push({ x: 40, y: 12 + Math.random() * 336, vx: SPEED, vy: 0, trail: [], entered: false, crossed: false, cls: 0 });
          }
        }
        const steps = Math.max(1, Math.round(dt * 60));
        for (let k = 0; k < steps; k++) S.particles.forEach(update);
        S.particles = S.particles.filter((a) => {
          const out = a.x < -10 || a.x > W + 10 || a.y < -10 || a.y > H + 10;
          if (out && a.cls === 0) count(a, classify(a));
          return !out;
        });
        if (S.slow && S.particles.length === 0) S.slow = false;
      }
      draw();
      statTimer += dt;
      if (statTimer > 0.15) {
        statTimer = 0;
        const c = S.counts;
        setStats((o) => (o.s === c.s && o.d === c.d && o.b === c.b ? o : { s: c.s, d: c.d, b: c.b }));
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  const total = stats.s + stats.d + stats.b;
  const pct = (v: number) => (total ? ((v / total) * 100).toFixed(total > 200 ? 1 : 0) : "0");

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-3">
        <Segmented<Model>
          value={model}
          onChange={setModel}
          options={[
            { value: "thomson", label: "نموذج تومسون (متوقَّع)" },
            { value: "nuclear", label: "ذرّة بنواة صغيرة (الواقع)" },
          ]}
        />
      </div>

      <div className="overflow-hidden rounded-3xl bg-[#0b1d15] shadow-xl ring-2 ring-leaf-700/40">
        <canvas ref={canvasRef} style={{ width: "100%", aspectRatio: `${W} / ${H}`, display: "block" }} aria-label="محاكاة تجربة رقاقة الذهب" />
        <div dir="rtl" className="flex flex-wrap items-center justify-between gap-2 bg-[#102a1e] px-4 py-2 text-xs font-medium text-leaf-200">
          <span>◀ مصدر جسيمات ألفا (موجبة الشحنة)</span>
          <span className="text-gold-300">رقاقة ذهب رقيقة جداً</span>
          <span>الشاشة الكاشفة ▶</span>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-3">
        <Btn variant={running ? "soft" : "primary"} onClick={() => setRunning(!running)}>
          {running ? <Pause size={16} /> : <Play size={16} />}
          {running ? "إيقاف مؤقت" : "تشغيل"}
        </Btn>
        <Btn variant="gold" onClick={fireOne}>
          <Rocket size={16} /> جسيم واحد بالتصوير البطيء
        </Btn>
        <Btn variant="ghost" onClick={reset}>
          <RotateCcw size={15} /> تصفير العدّادات
        </Btn>
        <label className="ms-auto flex items-center gap-2 text-sm text-leaf-800">
          معدّل الإطلاق
          <input type="range" min={1} max={10} value={rate} onChange={(e) => setRate(+e.target.value)} className="!w-28" aria-label="معدل الإطلاق" />
        </label>
      </div>

      <div className="mt-4 grid gap-2.5 sm:grid-cols-4">
        {[
          { t: "مرّت مستقيمة", v: stats.s, c: "bg-sky-50 text-sky-600 ring-sky-400/30", d: "انحراف أقل من 5°" },
          { t: "انحرفت", v: stats.d, c: "bg-gold-50 text-gold-700 ring-gold-300/60", d: "بين 5° و90°" },
          { t: "ارتدّت للخلف", v: stats.b, c: "bg-coral-50 text-coral-600 ring-coral-400/30", d: "أكثر من 90°" },
        ].map((x) => (
          <div key={x.t} className={cn("rounded-2xl p-3 text-center ring-1", x.c)}>
            <div className="text-xs font-semibold">{x.t}</div>
            <div className="kx text-3xl leading-tight">{x.v}</div>
            <div className="kx text-sm opacity-80">{pct(x.v)}%</div>
            <div className="text-[11px] opacity-70">{x.d}</div>
          </div>
        ))}
        <div className="rounded-2xl bg-leaf-50 p-3 text-center text-leaf-800 ring-1 ring-leaf-200">
          <div className="text-xs font-semibold">المجموع</div>
          <div className="kx text-3xl leading-tight">{total}</div>
          <div className="text-[11px] opacity-70">جسيم أُطلق</div>
        </div>
      </div>

      <div key={model} className="fade-up mt-4 rounded-2xl bg-white p-4 text-[15px] leading-8 ring-1 ring-leaf-200">
        {model === "thomson" ? (
          <R>في نموذج تومسون تكون الشحنة الموجبة موزّعة في الذرّة كلها، فلا يوجد ما يصدّ الجسيمات بقوّة. المتوقّع: **تعبر كلها تقريباً مستقيمة** مع انحراف طفيف جداً. وهذا ما تراه في المحاكاة.</R>
        ) : (
          <R>الذرّة الحقيقية: نواة موجبة صغيرة جداً وكثيفة، وحولها فراغ. النتيجة: **معظم الجسيمات تعبر** لأن معظم الذرّة فراغ، و**قلّة تنحرف** عند اقترابها من النواة الموجبة، و**قلّة نادرة جداً ترتدّ** عند اصطدام شبه مباشر. هذه النتيجة المفاجئة دفعت رذرفورد إلى اقتراح النواة.</R>
        )}
        <p className="mt-1 text-xs text-leaf-700/80">تنبيه: نسب الرسم مبالغ فيها (النواة في الواقع أصغر بنحو 100000 مرة من الذرّة، وعدد الذرّات في الرقاقة أكبر بكثير) لتظهر الفكرة بوضوح.</p>
      </div>
    </div>
  );
}
