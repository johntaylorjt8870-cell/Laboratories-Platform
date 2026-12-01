import { useState } from "react";
import { Play, RotateCcw, Pin } from "lucide-react";
import { useAnimation } from "@/lib/hooks";
import { clamp, fmt, r, tex } from "@/lib/physics";
import { Arrow, Crate, Dim, Ground, SvgText, SvgVar } from "@/components/svgkit";
import { Btn, Callout, LabBox, LabSlider, M, MB, MiniCheck, N, Panel, RealLife, SectionTitle, Seg, Stat, TabIntro } from "@/components/ui";

/* ───────── مشهد الرفع ───────── */
function LiftScene({ F, d, p }: { F: number; d: number; p: number }) {
  const GY = 322;
  const PXM = 27;
  const h = d * p;
  const w = 56 + F * 0.28;
  const ch = 44 + F * 0.22;
  const baseY = GY - h * PXM;
  const cx = 250;
  const topY = baseY - ch;
  const targetY = GY - d * PXM;
  return (
    <svg viewBox="0 0 400 360" className="ltr h-auto w-full rounded-2xl" role="img" aria-label="مشهد رفع صندوق بواسطة رافعة إلى ارتفاع d بقوة F">
      <rect width="400" height="360" fill="url(#g-sky2)" />
      {/* مسطرة الارتفاع */}
      <g>
        <line x1={60} y1={GY} x2={60} y2={GY - 10 * PXM} stroke="#4d6a60" strokeWidth={1.6} />
        {Array.from({ length: 11 }).map((_, i) => (
          <g key={i}>
            <line x1={60} y1={GY - i * PXM} x2={i % 2 === 0 ? 72 : 67} y2={GY - i * PXM} stroke="#4d6a60" strokeWidth={1.4} />
            {i % 2 === 0 && (
              <text x={50} y={GY - i * PXM + 4} textAnchor="end" fontSize={11.5} className="kx" fill="#4d6a60">
                {i}
              </text>
            )}
          </g>
        ))}
        <text x={60} y={30} textAnchor="middle" fontSize={13} className="kx" fill="#4d6a60">
          m
        </text>
      </g>
      {/* مستوى الهدف */}
      <g>
        <line x1={64} y1={targetY} x2={372} y2={targetY} stroke="#cfa94f" strokeWidth={2} strokeDasharray="7 6" className="anim-dash" />
        <rect x={296} y={targetY - 22} width={78} height={20} rx={10} fill="#f4ecd4" stroke="#dcc17a" />
        <text x={335} y={targetY - 8} textAnchor="middle" fontSize={12.5} className="kx" fill="#5a4413" fontWeight={600}>
          d = {fmt(d, 1)} m
        </text>
      </g>
      {/* الرافعة */}
      <g>
        <rect x={150} y={20} width={210} height={12} rx={5} fill="#e8b94a" />
        <rect x={150} y={32} width={210} height={4} fill="#c8953c" />
        <rect x={236} y={32} width={28} height={14} rx={4} fill="#34505c" />
        <line x1={cx} y1={46} x2={cx} y2={topY - 18} stroke="#34505c" strokeWidth={2.6} />
        <path d={`M${cx} ${topY - 18} L${cx - w / 2 + 8} ${topY} M${cx} ${topY - 18} L${cx + w / 2 - 8} ${topY}`} stroke="#6b7f86" strokeWidth={2.2} fill="none" />
        <circle cx={cx} cy={topY - 18} r={4} fill="#34505c" />
      </g>
      <Ground y={GY} x0={0} x1={400} depth={40} />
      {/* الصندوق */}
      <Crate x={cx} y={baseY} w={w} h={ch} label={<>{F}</>} labelSize={17} />
      {/* سهم القوة */}
      <Arrow x1={cx - w / 2 - 22} y1={baseY - ch / 2 + 22} x2={cx - w / 2 - 22} y2={baseY - ch / 2 - 22 - F * 0.35} color="#d9604a" w={5} />
      <SvgVar x={cx - w / 2 - 38} y={baseY - ch / 2 - F * 0.17} v="F" size={22} fill="#d9604a" anchor="end" />
      {/* بعد رأسي */}
      {h > 0.05 && (
        <g>
          <line x1={110} y1={GY} x2={110} y2={baseY} stroke="#2e6c4e" strokeWidth={2.4} />
          <polygon points={`110,${baseY} 105,${baseY + 10} 115,${baseY + 10}`} fill="#2e6c4e" />
          <rect x={80} y={(GY + baseY) / 2 - 11} width={60} height={22} rx={11} fill="#fff" stroke="#2e6c4e" strokeWidth={1.4} />
          <text x={110} y={(GY + baseY) / 2 + 5} textAnchor="middle" fontSize={13} className="kx" fill="#2e6c4e" fontWeight={600}>
            {fmt(h, 1)} m
          </text>
        </g>
      )}
    </svg>
  );
}

/* ───────── الرسم البياني F–d ───────── */
function AreaGraph({ F, d, p }: { F: number; d: number; p: number }) {
  const X0 = 52;
  const Y0 = 292;
  const PXD = 33;
  const PYF = 2.5;
  const wpx = d * PXD;
  const hpx = F * PYF;
  const W = F * d;
  return (
    <svg viewBox="0 0 400 360" className="ltr h-auto w-full rounded-2xl" role="img" aria-label="رسم بياني للقوة مقابل المسافة؛ مساحة المستطيل تمثل العمل">
      <rect width="400" height="360" fill="#fff" />
      <rect x={X0} y={Y0 - 100 * PYF} width={10.4 * PXD} height={100 * PYF} fill="url(#p-grid)" />
      {/* محاور */}
      <Arrow x1={X0} y1={Y0} x2={X0 + 10.8 * PXD} y2={Y0} color="#14302a" w={2.4} head={10} />
      <Arrow x1={X0} y1={Y0} x2={X0} y2={Y0 - 100 * PYF - 14} color="#14302a" w={2.4} head={10} />
      {[0, 2, 4, 6, 8, 10].map((v) => (
        <g key={v}>
          <line x1={X0 + v * PXD} y1={Y0} x2={X0 + v * PXD} y2={Y0 + 6} stroke="#14302a" strokeWidth={1.4} />
          <text x={X0 + v * PXD} y={Y0 + 21} textAnchor="middle" fontSize={11.5} className="kx" fill="#4d6a60">
            {v}
          </text>
        </g>
      ))}
      {[0, 25, 50, 75, 100].map((v) => (
        <g key={v}>
          <line x1={X0 - 6} y1={Y0 - v * PYF} x2={X0} y2={Y0 - v * PYF} stroke="#14302a" strokeWidth={1.4} />
          <text x={X0 - 10} y={Y0 - v * PYF + 4} textAnchor="end" fontSize={11.5} className="kx" fill="#4d6a60">
            {v}
          </text>
        </g>
      ))}
      <text x={X0 + 10.35 * PXD} y={Y0 + 34} textAnchor="end" fontSize={13} className="kx" fill="#14302a" fontWeight={600}>
        d (m)
      </text>
      <text x={X0 + 6} y={Y0 - 100 * PYF - 18} textAnchor="start" fontSize={13} className="kx" fill="#14302a" fontWeight={600}>
        F (N)
      </text>

      {/* المستطيل = العمل */}
      <rect x={X0} y={Y0 - hpx} width={wpx} height={hpx} fill="#5fa07e" opacity={0.18} />
      <rect x={X0} y={Y0 - hpx} width={wpx * p} height={hpx} fill="#3f8562" opacity={0.78} />
      <rect x={X0} y={Y0 - hpx} width={wpx} height={hpx} fill="none" stroke="#26573f" strokeWidth={2.4} />
      {/* خط القوة الثابتة */}
      <line x1={X0} y1={Y0 - hpx} x2={X0 + wpx} y2={Y0 - hpx} stroke="#d9604a" strokeWidth={3.4} />
      <line x1={X0 + wpx * p} y1={Y0} x2={X0 + wpx * p} y2={Y0 - hpx} stroke="#14302a" strokeWidth={1.6} strokeDasharray="4 4" opacity={p > 0 && p < 1 ? 1 : 0} />
      {/* إسقاطات */}
      <line x1={X0} y1={Y0 - hpx} x2={X0 - 4} y2={Y0 - hpx} stroke="#d9604a" strokeWidth={2} />
      <circle cx={X0} cy={Y0 - hpx} r={4.5} fill="#d9604a" />
      <circle cx={X0 + wpx} cy={Y0} r={4.5} fill="#2e6c4e" />
      {/* قيمة العمل */}
      {wpx > 70 && hpx > 46 ? (
        <g>
          <SvgText x={X0 + wpx / 2} y={Y0 - hpx / 2 - 6} size={13} fill="#fff" weight={700}>
            المساحة = العمل
          </SvgText>
          <text x={X0 + wpx / 2} y={Y0 - hpx / 2 + 22} textAnchor="middle" fontSize={24} className="kx" fill="#fff" fontWeight={700} stroke="#14302a" strokeWidth={0.5}>
            {fmt(W * p, 0)} J
          </text>
        </g>
      ) : (
        <g>
          <rect x={X0 + wpx + 8} y={Y0 - hpx / 2 - 14} width={86} height={28} rx={14} fill="#26573f" />
          <text x={X0 + wpx + 51} y={Y0 - hpx / 2 + 5} textAnchor="middle" fontSize={15} className="kx" fill="#fff" fontWeight={700}>
            W = {fmt(W, 0)} J
          </text>
        </g>
      )}
      <Dim x1={X0} x2={X0 + wpx} y={Y0 + 60} color="#2e6c4e" size={13}>
        {fmt(d, 1)} m
      </Dim>
    </svg>
  );
}

/* ───────── مثلث القانون ───────── */
type Hide = "W" | "F" | "d";

function Triangle({ hide, setHide }: { hide: Hide; setHide: (h: Hide) => void }) {
  const spots: { k: Hide; x: number; y: number; unit: string }[] = [
    { k: "W", x: 160, y: 100, unit: "J" },
    { k: "F", x: 98, y: 205, unit: "N" },
    { k: "d", x: 222, y: 205, unit: "m" },
  ];
  return (
    <svg viewBox="0 0 320 280" className="ltr mx-auto h-auto w-full max-w-[340px]" role="group" aria-label="مثلث قانون العمل: اضغط على المتغير لإخفائه">
      <polygon points="160,14 16,256 304,256" fill="#fff" stroke="#2e6c4e" strokeWidth={4} strokeLinejoin="round" filter="url(#f-soft)" />
      <line x1={80} y1={150} x2={240} y2={150} stroke="#2e6c4e" strokeWidth={3} />
      <line x1={160} y1={150} x2={160} y2={256} stroke="#2e6c4e" strokeWidth={3} />
      {spots.map((s) => {
        const hidden = hide === s.k;
        return (
          <g
            key={s.k}
            role="button"
            tabIndex={0}
            aria-label={`أخفِ ${s.k}`}
            aria-pressed={hidden}
            style={{ cursor: "pointer" }}
            onClick={() => setHide(s.k)}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setHide(s.k)}
          >
            <circle cx={s.x} cy={s.y} r={36} fill={hidden ? "#f4ecd4" : "#e8f3ec"} stroke={hidden ? "#cfa94f" : "#93c2a6"} strokeWidth={hidden ? 3.4 : 2} strokeDasharray={hidden ? "6 5" : undefined} />
            {hidden ? (
              <text x={s.x} y={s.y + 14} textAnchor="middle" fontSize={40} fontWeight={700} fill="#8f6a22" className="kx">
                ?
              </text>
            ) : (
              <>
                <SvgVar x={s.x} y={s.y + 5} v={s.k} size={34} fill="#14302a" />
                <text x={s.x} y={s.y + 25} textAnchor="middle" fontSize={12} className="kx" fill="#4d6a60">
                  {s.unit}
                </text>
              </>
            )}
          </g>
        );
      })}
    </svg>
  );
}

const BASE_DEFAULT = { F: 20, d: 2 };

export default function LawTab() {
  const [F, setF] = useState(40);
  const [d, setD] = useState(4);
  const [p, setP] = useState(1);
  const [playing, setPlaying] = useState(false);
  const [base, setBase] = useState(BASE_DEFAULT);
  const [hide, setHide] = useState<Hide>("W");

  useAnimation(playing, (dt) => {
    setP((v) => {
      const n = Math.min(1, v + dt / 2.6);
      if (n >= 1) setPlaying(false);
      return n;
    });
  });

  const W = F * d;
  const W0 = base.F * base.d;
  const ratio = W / W0;
  const play = () => {
    setP(0);
    setPlaying(true);
  };

  const fmtR = (v: number) => (Math.abs(v - Math.round(v)) < 1e-9 ? String(Math.round(v)) : fmt(v, 2));

  const tri =
    hide === "W"
      ? { f: r`W = F \times d`, n: r`W = ${tex(F)} \times ${tex(d, 1)} = ${tex(W, 1)}\un{J}` }
      : hide === "F"
        ? { f: r`F = \dfrac{W}{d}`, n: r`F = \dfrac{${tex(W, 1)}}{${tex(d, 1)}} = ${tex(F)}\un{N}` }
        : { f: r`d = \dfrac{W}{F}`, n: r`d = \dfrac{${tex(W, 1)}}{${tex(F)}} = ${tex(d, 1)}\un{m}` };

  return (
    <div className="space-y-6">
      <TabIntro
        no={2}
        title="قانون العمل: كم جولاً أنجزنا؟"
        lead="العمل يتناسب **طرداً** مع شدة القوة ومع مسافة انتقال نقطة تأثيرها. فإذا ضاعفنا إحداهما تضاعف العمل. وعندما يكون اتجاه القوة موافقاً لاتجاه الانتقال فإن $W = F\,d$."
        formula={"W = F\\,d"}
        chips={["$W$: العمل (J)", "$F$: القوة (N)", "$d$: المسافة (m)"]}
      />

      <LabBox title="مصنع الجولات: ارفع حمولة وراقب المساحة تنمو" hint="غيّر القوة F والارتفاع d ثم اضغط «ارفع». لاحظ أن مساحة المستطيل في الرسم البياني تساوي العمل المنجز.">
        <div className="space-y-4">
          <div className="grid gap-3 md:grid-cols-2">
            <div className="overflow-hidden rounded-2xl border border-forest-100">
              <LiftScene F={F} d={d} p={p} />
            </div>
            <div className="overflow-hidden rounded-2xl border border-forest-100">
              <AreaGraph F={F} d={d} p={p} />
            </div>
          </div>

          <div className="grid gap-3 lg:grid-cols-[1fr_1fr_auto]">
            <LabSlider
              label={<>القوة <M>F</M></>}
              value={F}
              min={10}
              max={100}
              step={5}
              onChange={(v) => {
                setF(v);
                setP(1);
              }}
              tone="coral"
              readout={<N>{F} N</N>}
            />
            <LabSlider
              label={<>المسافة <M>d</M></>}
              value={d}
              min={1}
              max={10}
              step={0.5}
              onChange={(v) => {
                setD(v);
                setP(1);
              }}
              tone="lake"
              readout={<N>{fmt(d, 1)} m</N>}
            />
            <div className="flex items-stretch gap-2">
              <Btn onClick={play} className="flex-1 lg:min-w-32">
                <Play className="h-4 w-4" /> ارفع
              </Btn>
              <Btn variant="ghost" onClick={() => (setPlaying(false), setP(1))} title="إعادة">
                <RotateCcw className="h-4 w-4" />
              </Btn>
            </div>
          </div>

          <div className="rounded-2xl border border-forest-200 bg-forest-50/70 p-3 sm:p-4">
            <div className="mb-1 text-center text-sm font-semibold text-forest-800">التعويض خطوة بخطوة (من اليسار إلى اليمين)</div>
            <MB>{r`W = F \times d = ${tex(F)} \times ${tex(d, 1)} = ${tex(W, 1)}\un{J}`}</MB>
          </div>
        </div>
      </LabBox>

      <Panel>
        <SectionTitle icon={<Pin className="h-5 w-5" />} sub="ثبّت حالة مرجعية، ثم غيّر القوة أو المسافة وراقب كيف يتغيّر العمل بالنسبة إليها.">
          تجربة التناسب الطردي
        </SectionTitle>
        <div className="grid gap-4 lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <Stat label="الحالة المرجعية" tone="mist">
                <span className="text-lg">{base.F} N × {fmt(base.d, 1)} m</span>
                <div className="text-base">= {fmt(W0, 1)} J</div>
              </Stat>
              <Stat label="الحالة الحالية" tone="forest">
                <span className="text-lg">{F} N × {fmt(d, 1)} m</span>
                <div className="text-base">= {fmt(W, 1)} J</div>
              </Stat>
            </div>
            <div className="flex flex-wrap gap-2">
              <Btn variant="soft" onClick={() => setBase({ F, d })}>
                <Pin className="h-4 w-4" /> ثبّت الحالة الحالية مرجعاً
              </Btn>
              <Btn variant="ghost" onClick={() => (setBase(BASE_DEFAULT), setF(20), setD(2), setP(1))}>
                <RotateCcw className="h-4 w-4" /> مرجع افتراضي
              </Btn>
            </div>
            <Seg
              size="sm"
              value={"x"}
              onChange={(k) => {
                if (k === "f2") setF(clamp(base.F * 2, 10, 100));
                if (k === "d2") setD(clamp(base.d * 2, 1, 10));
                if (k === "d3") setD(clamp(base.d * 3, 1, 10));
                if (k === "fd") {
                  setF(clamp(base.F * 2, 10, 100));
                  setD(clamp(base.d * 2, 1, 10));
                }
                setP(1);
              }}
              options={[
                { id: "f2", label: <>ضاعِف القوة ×2</> },
                { id: "d2", label: <>ضاعِف المسافة ×2</> },
                { id: "d3", label: <>ثلاثة أمثال المسافة ×3</> },
                { id: "fd", label: <>ضاعِف الاثنين معاً</> },
              ]}
            />
          </div>

          <div className="rounded-2xl border border-sand-200 bg-sand-50 p-4">
            <div className="text-sm font-semibold text-[#5a4413]">نسبة العمل الحالي إلى المرجعي</div>
            <div className="mt-1 flex items-end gap-3">
              <span className="kx text-5xl font-bold text-forest-800">×{fmtR(ratio)}</span>
              <span className="pb-2 text-sm text-muted">
                أي <M>{r`\dfrac{F}{F_0}\times\dfrac{d}{d_0} = ${fmtR(F / base.F)}\times ${fmtR(d / base.d)} = ${fmtR(ratio)}`}</M>
              </span>
            </div>
            <div className="mt-3 h-4 overflow-hidden rounded-full bg-white ring-1 ring-sand-200">
              <div className="h-full rounded-full bg-gradient-to-l from-forest-500 to-sand-400 transition-all" style={{ width: `${clamp((ratio / 8) * 100, 4, 100)}%` }} />
            </div>
            <p className="mt-3 text-[15px] leading-8 text-[#5a4413]">
              {Math.abs(ratio - 1) < 1e-9 ? "المقدار لم يتغيّر: العمل نفسه." : ratio > 1 ? "زاد العمل لأن إحدى الكميتين (أو كلتيهما) زادت — هذا هو التناسب الطردي." : "نقص العمل لأن إحدى الكميتين نقصت."}{" "}
              {Math.abs(d / base.d - 3) < 1e-9 && Math.abs(F - base.F) < 1e-9 && <b>مثل سؤال الكتاب: ارتفاع ثلاثة أمثال ⇐ عمل ثلاثة أمثال.</b>}
            </p>
          </div>
        </div>
      </Panel>

      <LabBox title="مثلث القانون: اخفِ المجهول واحسبه" hint="اضغط على المتغيّر الذي تريد إيجاده؛ سيظهر القانون المناسب مع التعويض بالقيم الحالية.">
        <div className="grid items-center gap-5 md:grid-cols-[minmax(0,340px)_1fr]">
          <Triangle hide={hide} setHide={setHide} />
          <div className="space-y-3">
            <Seg
              value={hide}
              onChange={setHide}
              options={[
                { id: "W", label: <>أريد <M>W</M></> },
                { id: "F", label: <>أريد <M>F</M></> },
                { id: "d", label: <>أريد <M>d</M></> },
              ]}
            />
            <div className="rounded-2xl border border-forest-200 bg-white p-3">
              <MB>{tri.f}</MB>
              <div className="my-1 h-px bg-forest-100" />
              <MB small>{tri.n}</MB>
            </div>
            <Callout tone="sand" title="نصيحة الحل">
              اكتب القانون أولاً ثم عوّض بالقيم <b>مع وحداتها</b>. الناتج بالجول إذا كانت القوة بالنيوتن والمسافة بالمتر.
            </Callout>
          </div>
        </div>
      </LabBox>

      <RealLife
        items={[
          { emoji: "📚", title: "رفع كتب إلى الرف", text: "تحمل طالبة خمسة كتب وزنها الكلي $25\\,\\text{N}$ وترفعها إلى رف ارتفاعه $1.6\\,\\text{m}$.", math: r`W = 25 \times 1.6 = 40\un{J}` },
          { emoji: "🧱", title: "عامل بناء يرفع دلو مونة", text: "يرفع دلواً قوته $120\\,\\text{N}$ إلى سقالة ارتفاعها $6\\,\\text{m}$.", math: r`W = 120 \times 6 = 720\un{J}` },
          { emoji: "🛒", title: "دفع عربة في السوق", text: "تدفع بقوة $15\\,\\text{N}$ على امتداد $20\\,\\text{m}$ في اتجاه الحركة.", math: r`W = 15 \times 20 = 300\un{J}` },
        ]}
      />

      <MiniCheck
        id="law"
        question="تحتاج إلى عمل معين لرفع ثقل إلى ارتفاع ما. كم مرة يتضاعف العمل اللازم لرفع الثقل نفسه إلى ثلاثة أمثال الارتفاع؟"
        options={["لا يتغير", "مرتين", "ثلاث مرات", "تسع مرات"]}
        correct={2}
        explain="القوة (وزن الثقل) ثابتة والمسافة صارت ثلاثة أمثال؛ و$W=Fd$ فيصبح العمل ثلاثة أمثال."
      />
    </div>
  );
}

