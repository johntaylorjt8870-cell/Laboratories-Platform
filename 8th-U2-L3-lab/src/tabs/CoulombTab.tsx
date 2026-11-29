import { useMemo, useState } from "react";
import { M, Num, fmt, sci } from "../components/Math";
import { Badge, Button, Callout, Card, ResultBox, SectionTitle, Slider, Step } from "../components/ui";
import { ArrowH, Defs, Tag } from "../components/svg";
import { DeepDive, KeyIdeas, Misconceptions } from "../components/Explain";

const K = 9e9;

function BigCharge({ x, y, q, r }: { x: number; y: number; q: number; r: number }) {
  const fill = q > 0 ? "url(#gPos)" : q < 0 ? "url(#gNeg)" : "url(#gNeu)";
  const glow = q > 0 ? "#e0885a" : q < 0 ? "#4f9668" : "#94a3b8";
  return (
    <g>
      <circle cx={x} cy={y} r={r + 10} fill={glow} opacity="0.18" />
      <circle cx={x} cy={y} r={r} fill={fill} stroke="#0f2118" strokeWidth="0.8" filter="url(#fShadow)" />
      <ellipse cx={x - r * 0.3} cy={y - r * 0.35} rx={r * 0.3} ry={r * 0.18} fill="#fff" opacity="0.5" />
      {q !== 0 && (
        <g stroke="#fff" strokeWidth="3" strokeLinecap="round">
          <line x1={x - r * 0.45} y1={y} x2={x + r * 0.45} y2={y} />
          {q > 0 && <line x1={x} y1={y - r * 0.45} x2={x} y2={y + r * 0.45} />}
        </g>
      )}
    </g>
  );
}

function ForceScene({ q1, q2, d, F }: { q1: number; q2: number; d: number; F: number }) {
  const product = q1 * q2;
  const kind = product === 0 ? "none" : product > 0 ? "rep" : "att";
  const spread = 90 + (d / 5) * 220;
  const cx = 240, y = 110;
  const x1 = cx - spread / 2, x2 = cx + spread / 2;
  const r1 = 12 + Math.min(14, Math.sqrt(Math.abs(q1)) * 1.6);
  const r2 = 12 + Math.min(14, Math.sqrt(Math.abs(q2)) * 1.6);
  const len = F <= 0 ? 0 : Math.min(110, 18 + Math.log10(F + 1) * 32);
  const color = kind === "rep" ? "#b91c1c" : "#1d4ed8";
  const dir1 = kind === "rep" ? -1 : 1;
  // decorative field lines between charges
  const lines = useMemo(() => {
    if (kind === "none") return [];
    return [-40, -20, 20, 40].map((off) => {
      const mid = (x1 + x2) / 2;
      return kind === "att"
        ? `M${x1 + r1} ${y} Q ${mid} ${y + off * 1.8} ${x2 - r2} ${y}`
        : `M${x1 - r1} ${y} Q ${x1 - r1 - 40} ${y + off * 1.6} ${x1 - r1 - 60} ${y + off * 1.4} M${x2 + r2} ${y} Q ${x2 + r2 + 40} ${y + off * 1.6} ${x2 + r2 + 60} ${y + off * 1.4}`;
    });
  }, [kind, x1, x2, r1, r2]);
  return (
    <svg viewBox="0 0 480 210" className="w-full" role="img" aria-label="القوة الكهربائية بين شحنتين">
      <Defs />
      <rect width="480" height="210" fill="url(#pGrid)" opacity="0.5" />
      <line x1="16" y1={y} x2="464" y2={y} stroke="#94a3b8" strokeDasharray="5 5" />
      <Tag x={462} y={y - 10} anchor="end" size={9} fill="#64748b">حامل القوة: المستقيم المار بالشحنتين</Tag>
      {lines.map((p, i) => <path key={i} d={p} fill="none" stroke={color} strokeOpacity="0.18" strokeWidth="1.2" />)}
      {kind !== "none" && (
        <>
          <ArrowH x={x1 + dir1 * r1} y={y} length={dir1 * len} color={color} width={4.5} />
          <ArrowH x={x2 - dir1 * r2} y={y} length={-dir1 * len} color={color} width={4.5} />
          <foreignObject x={x1 + (dir1 < 0 ? -len - r1 - 10 : r1)} y={y - 44} width={len + 20} height="26"><div dir="ltr" className="text-center text-[12px] font-bold" style={{ color }}><M tex="\vec{F}_{2/1}" /></div></foreignObject>
          <foreignObject x={x2 + (dir1 < 0 ? r2 - 10 : -len - r2)} y={y - 44} width={len + 20} height="26"><div dir="ltr" className="text-center text-[12px] font-bold" style={{ color }}><M tex="\vec{F}_{1/2}" /></div></foreignObject>
        </>
      )}
      <BigCharge x={x1} y={y} q={q1} r={r1} />
      <BigCharge x={x2} y={y} q={q2} r={r2} />
      <foreignObject x={x1 - 40} y={y + r1 + 4} width="80" height="24"><div dir="ltr" className="text-center text-[12px]"><M tex="q_1" /></div></foreignObject>
      <foreignObject x={x2 - 40} y={y + r2 + 4} width="80" height="24"><div dir="ltr" className="text-center text-[12px]"><M tex="q_2" /></div></foreignObject>
      {/* ruler */}
      <g transform={`translate(0 ${y + 58})`}>
        <rect x={x1} y="0" width={x2 - x1} height="10" fill="#fde68a" stroke="#ca8a04" strokeWidth="0.8" />
        {Array.from({ length: 11 }).map((_, i) => <line key={i} x1={x1 + ((x2 - x1) * i) / 10} y1="0" x2={x1 + ((x2 - x1) * i) / 10} y2={i % 5 === 0 ? 10 : 5} stroke="#92400e" strokeWidth="0.8" />)}
        <foreignObject x={cx - 50} y="12" width="100" height="26"><div dir="ltr" className="text-center text-[12px] text-moss-800"><M tex={`d = ${d}\\ \\mathrm{m}`} /></div></foreignObject>
      </g>
      <Tag x={cx} y={22} size={12} fill={kind === "none" ? "#64748b" : color}>{kind === "rep" ? "قوة تنافر (دفع)" : kind === "att" ? "قوة تجاذب (جذب)" : "لا قوة: إحدى الشحنتين معدومة"}</Tag>
    </svg>
  );
}

function InverseSquarePlot({ d, q1, q2 }: { d: number; q1: number; q2: number }) {
  const W = 340, H = 200, pad = 40;
  const Fat = (x: number) => (K * Math.abs(q1 * q2) * 1e-12) / (x * x);
  const Fmax = Fat(0.3);
  const X = (x: number) => pad + ((x - 0.3) / 4.7) * (W - pad - 12);
  const Y = (f: number) => H - pad - (f / Fmax) * (H - pad - 14);
  const pts = useMemo(() => {
    const arr: string[] = [];
    for (let x = 0.3; x <= 5.001; x += 0.05) arr.push(`${X(x)},${Y(Fat(x))}`);
    return arr.join(" ");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q1, q2]);
  const dc = Math.max(0.3, d);
  const area = `${pts} ${X(5)},${H - pad} ${X(0.3)},${H - pad}`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ direction: "ltr" }} role="img" aria-label="منحنى القوة مقابل المسافة">
      <Defs />
      <defs>
        <linearGradient id="gArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#478b5f" stopOpacity="0.35" /><stop offset="1" stopColor="#478b5f" stopOpacity="0.02" /></linearGradient>
      </defs>
      {[1, 2, 3, 4, 5].map((x) => <line key={x} x1={X(x)} y1={14} x2={X(x)} y2={H - pad} stroke="#e1efe4" />)}
      {[0.25, 0.5, 0.75, 1].map((f) => <line key={f} x1={pad} y1={Y(f * Fmax)} x2={W - 12} y2={Y(f * Fmax)} stroke="#e1efe4" />)}
      <polygon points={area} fill="url(#gArea)" />
      <polyline points={pts} fill="none" stroke="#356f4a" strokeWidth="2.5" />
      <line x1={pad} y1={H - pad} x2={W - 6} y2={H - pad} stroke="#1f3b2b" strokeWidth="1.5" markerEnd="url(#mArrowG)" />
      <line x1={pad} y1={H - pad} x2={pad} y2={6} stroke="#1f3b2b" strokeWidth="1.5" markerEnd="url(#mArrowG)" />
      <text x={W - 10} y={H - pad + 16} fontSize="11" textAnchor="end" fill="#1f3b2b" fontStyle="italic">d (m)</text>
      <text x={pad + 6} y={14} fontSize="11" fill="#1f3b2b" fontStyle="italic">F (N)</text>
      {[1, 2, 3, 4, 5].map((x) => <text key={x} x={X(x)} y={H - pad + 14} fontSize="10" textAnchor="middle" fill="#64748b">{x}</text>)}
      {/* doubling demo: d and 2d */}
      {dc * 2 <= 5 && (
        <g>
          <line x1={X(dc * 2)} y1={H - pad} x2={X(dc * 2)} y2={Y(Fat(dc * 2))} stroke="#1d4ed8" strokeDasharray="3 3" />
          <circle cx={X(dc * 2)} cy={Y(Fat(dc * 2))} r="5" fill="#1d4ed8" stroke="#fff" strokeWidth="2" />
          <text x={X(dc * 2)} y={Y(Fat(dc * 2)) - 10} fontSize="10" textAnchor="middle" fill="#1d4ed8" fontWeight="700">F/4 at 2d</text>
        </g>
      )}
      <line x1={X(dc)} y1={H - pad} x2={X(dc)} y2={Y(Fat(dc))} stroke="#c9733f" strokeDasharray="3 3" />
      <line x1={pad} y1={Y(Fat(dc))} x2={X(dc)} y2={Y(Fat(dc))} stroke="#c9733f" strokeDasharray="3 3" />
      <circle cx={X(dc)} cy={Y(Fat(dc))} r="6" fill="#c9733f" stroke="#fff" strokeWidth="2" filter="url(#fSoft)" />
    </svg>
  );
}

function ThreeCharges({ show }: { show: boolean }) {
  return (
    <svg viewBox="0 0 480 190" className="w-full" role="img" aria-label="ثلاث شحنات على استقامة واحدة">
      <Defs />
      <rect width="480" height="190" fill="url(#pGrid)" opacity="0.5" />
      <line x1="20" y1="100" x2="470" y2="100" stroke="#94a3b8" strokeWidth="1.5" />
      {/* distance bars */}
      <g stroke="#2b593d" strokeWidth="1.2">
        <line x1="90" y1="140" x2="210" y2="140" /><line x1="90" y1="134" x2="90" y2="146" /><line x1="210" y1="134" x2="210" y2="146" />
        <line x1="210" y1="140" x2="440" y2="140" /><line x1="440" y1="134" x2="440" y2="146" />
      </g>
      <foreignObject x="110" y="146" width="80" height="24"><div dir="ltr" className="text-center text-[11px] text-moss-800"><M tex="AB = 20\ \mathrm{cm}" /></div></foreignObject>
      <foreignObject x="280" y="146" width="90" height="24"><div dir="ltr" className="text-center text-[11px] text-moss-800"><M tex="BC = 40\ \mathrm{cm}" /></div></foreignObject>
      {[
        { x: 90, q: 1, l: "A", v: "q_1 = 5\\ \\mu\\mathrm{C}" },
        { x: 210, q: 1, l: "B", v: "q_2 = 6\\ \\mu\\mathrm{C}" },
        { x: 440, q: -1, l: "C", v: "q_3 = -8\\ \\mu\\mathrm{C}" },
      ].map((p) => (
        <g key={p.l}>
          <BigCharge x={p.x} y={100} q={p.q} r={15} />
          <text x={p.x} y="128" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1f3b2b">{p.l}</text>
          <foreignObject x={p.x - 50} y="40" width="100" height="26"><div dir="ltr" className="text-center text-[11px]"><M tex={p.v} /></div></foreignObject>
        </g>
      ))}
      {show && (
        <g className="animate-fade-in">
          <ArrowH x={75} y={86} length={-62} color="#b91c1c" width={4} />
          <foreignObject x="0" y="54" width="90" height="26"><div dir="ltr" className="text-center text-[11px] font-bold text-red-700"><M tex="F_{2/1} = 6.75\ \mathrm{N}" /></div></foreignObject>
          <ArrowH x={105} y={114} length={22} color="#1d4ed8" width={4} />
          <foreignObject x="100" y="118" width="110" height="26"><div dir="ltr" className="text-center text-[11px] font-bold text-blue-700"><M tex="F_{3/1} = 1\ \mathrm{N}" /></div></foreignObject>
          <ArrowH x={75} y={178} length={-52} color="#15803d" width={4} />
          <foreignObject x="76" y="164" width="120" height="26"><div dir="ltr" className="text-center text-[11px] font-bold text-green-700"><M tex="F_R = 5.75\ \mathrm{N}" /></div></foreignObject>
        </g>
      )}
    </svg>
  );
}

export default function CoulombTab() {
  const [q1, setQ1] = useState(50);
  const [q2, setQ2] = useState(80);
  const [d, setD] = useState(1);
  const F = (K * Math.abs(q1 * q2) * 1e-12) / (d * d);
  const kind = q1 * q2 > 0 ? "تنافر" : q1 * q2 < 0 ? "تجاذب" : "—";
  const [whatIf, setWhatIf] = useState<null | { label: string; factor: number; tex: string }>(null);
  const [p2, setP2] = useState("");
  const [p2ok, setP2ok] = useState<boolean | null>(null);
  const [showP3, setShowP3] = useState(false);

  return (
    <div className="space-y-6">
      <SectionTitle
        kicker="الفكرة السادسة"
        title="قانون كولوم: كم تبلغ القوة؟"
        description="حتى الآن قلنا «تتجاذب» و«تتنافر»، لكن كم تبلغ هذه القوة بالنيوتن؟ هذا ما قاسه شارل كولوم عام 1785 بميزان فتل دقيق، واكتشف أن القوة تضعف بسرعة مذهلة مع البعد."
      />
      <KeyIdeas
        items={[
          <>القوة تتناسب <strong>طرداً</strong> مع حاصل ضرب الشحنتين <M tex="q_1 q_2" />.</>,
          <>القوة تتناسب <strong>عكساً مع مربع</strong> البعد <M tex="d^{2}" />: ضاعف البعد تصبح الربع.</>,
          <><M tex="F = K\frac{q_1 q_2}{d^{2}}" /> مع <M tex="K = 9\times10^{9}\ \mathrm{N\,m^{2}/C^{2}}" /> في الخلاء.</>,
          <>للقوة أربعة عناصر: نقطة التأثير، الحامل، الجهة، الشدة.</>,
        ]}
      />

      <div className="grid gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-3" title="مختبر كولوم" icon="⚖️" badge={<Badge tone="lab">محاكاة تفاعلية</Badge>} tone="lab">
          <div className="rounded-2xl bg-white p-2"><ForceScene q1={q1} q2={q2} d={d} F={F} /></div>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            <Slider label={<M tex="q_1" />} min={-100} max={100} step={5} value={q1} onChange={(v) => { setQ1(v); setWhatIf(null); }} display={<Num>{q1} μC</Num>} />
            <Slider label={<M tex="q_2" />} min={-100} max={100} step={5} value={q2} onChange={(v) => { setQ2(v); setWhatIf(null); }} display={<Num>{q2} μC</Num>} />
            <Slider label={<M tex="d" />} min={0.25} max={5} step={0.25} value={d} onChange={(v) => { setD(v); setWhatIf(null); }} display={<Num>{d} m</Num>} />
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            <div className="rounded-2xl border border-moss-200 bg-white p-4">
              <p className="mb-1 text-xs font-bold text-moss-600">الحساب المباشر (من اليسار إلى اليمين)</p>
              <M display tex="F = K\dfrac{|q_1\cdot q_2|}{d^{2}}" />
              <M display tex={`F = 9\\times10^{9}\\times\\dfrac{(${q1}\\times10^{-6})\\times(${q2}\\times10^{-6})}{(${d})^{2}}`} />
              <M display tex={`F = ${F >= 1000 || (F < 0.01 && F > 0) ? sci(F, 3) : fmt(F, 4)}\\ \\mathrm{N}`} className="font-bold" />
              <p className="text-sm text-moss-800">نوع القوة: <strong>{kind}</strong></p>
            </div>
            <div className="rounded-2xl border border-moss-200 bg-white p-3">
              <p className="mb-1 text-xs font-bold text-moss-600">منحنى التربيع العكسي: النقطة البرتقالية عند <M tex="d" />، والزرقاء عند <M tex="2d" /></p>
              <InverseSquarePlot d={d} q1={q1} q2={q2} />
            </div>
          </div>
          <div className="mt-4">
            <p className="mb-2 text-sm font-semibold text-moss-900">🧪 ماذا لو…؟ (اضغط لترى الأثر دون حساب)</p>
            <div className="flex flex-wrap gap-2">
              {[
                { label: "ضاعفنا المسافة", factor: 1 / 4, tex: "d \\to 2d \\;\\Rightarrow\\; F \\to \\dfrac{F}{2^{2}} = \\dfrac{F}{4}" },
                { label: "نصّفنا المسافة", factor: 4, tex: "d \\to \\dfrac{d}{2} \\;\\Rightarrow\\; F \\to \\dfrac{F}{(1/2)^{2}} = 4F" },
                { label: "جعلنا المسافة ثلاثة أمثال", factor: 1 / 9, tex: "d \\to 3d \\;\\Rightarrow\\; F \\to \\dfrac{F}{9}" },
                { label: "ضاعفنا إحدى الشحنتين", factor: 2, tex: "q_1 \\to 2q_1 \\;\\Rightarrow\\; F \\to 2F" },
                { label: "ضاعفنا الشحنتين معاً", factor: 4, tex: "q_1 \\to 2q_1,\\; q_2 \\to 2q_2 \\;\\Rightarrow\\; F \\to 4F" },
                { label: "ضاعفنا الشحنتين والمسافة", factor: 1, tex: "F \\to \\dfrac{(2q_1)(2q_2)}{(2d)^{2}} = \\dfrac{4}{4}F = F" },
              ].map((w) => (
                <Button key={w.label} variant={whatIf?.label === w.label ? "primary" : "ghost"} onClick={() => setWhatIf(w)}>{w.label}</Button>
              ))}
            </div>
            {whatIf && (
              <div className="mt-3 animate-fade-in rounded-2xl bg-emerald-50 p-4">
                <M display tex={whatIf.tex} />
                <p className="text-sm text-emerald-900">القوة الحالية <Num>{fmt(F, 3)} N</Num> تصبح <Num>{fmt(F * whatIf.factor, 3)} N</Num>.</p>
              </div>
            )}
          </div>
        </Card>

        <div className="space-y-6 lg:col-span-2">
          <Card title="من الكتاب: قانون كولوم" icon="📖" badge={<Badge>ص 80</Badge>} tone="book">
            <p className="text-sm leading-relaxed text-moss-900">إذا كان لدينا شحنتان نقطيتان <M tex="q_1" /> و <M tex="q_2" /> تبعدان عن بعضهما مسافة <M tex="d" /> في الخلاء، فإن القوة المتبادلة بينهما <M tex="F" />:</p>
            <ul className="mt-2 list-disc space-y-1 ps-5 text-sm text-moss-900">
              <li>تتناسب طرداً مع كلٍّ من الشحنتين <M tex="q_1" />، <M tex="q_2" />.</li>
              <li>تتناسب عكساً مع مربع البعد بينهما <M tex="d^{2}" />.</li>
            </ul>
            <div className="mt-3 rounded-2xl bg-white p-3">
              <M display tex="F = K\dfrac{q_1\cdot q_2}{d^{2}}" />
              <M display tex="K = 9\times10^{9}\ \mathrm{N\cdot m^{2}\cdot C^{-2}}" />
            </div>
            <p className="mt-2 text-xs text-moss-700"><M tex="K" /> ثابت كولوم، يتعلق بالوحدات المستعملة وبالوسط العازل الفاصل بين الشحنتين.</p>
            <p className="mt-2 text-xs text-moss-700"><strong>من هامش الكتاب:</strong> شارل أوغستان دي كولوم (<Num>1736–1806</Num>) فيزيائي فرنسي اكتشف القانون الذي يحمل اسمه، وسُمّيت وحدة الشحنة باسمه.</p>
          </Card>

          <Card title="عناصر قوة كولوم" icon="🧭" badge={<Badge>ص 80</Badge>} tone="book">
            <ul className="space-y-2 text-sm text-moss-900">
              <li><strong>نقطة التأثير:</strong> الشحنة المتأثرة.</li>
              <li><strong>الحامل:</strong> المستقيم المار من الشحنتين.</li>
              <li><strong>الجهة:</strong> تجاذبية إذا اختلفت الشحنتان نوعاً، وتنافرية إذا تماثلتا.</li>
              <li><strong>الشدة:</strong> <M tex="F = K\dfrac{q_1 q_2}{d^{2}}" /></li>
            </ul>
            <Callout tone="enrich" icon="📐" title="لماذا وحدة K بهذا الشكل؟">
              حتى «تُلغى» وحدات الشحنة والمسافة ولا يبقى سوى النيوتن: <M tex="\frac{\mathrm{N\,m^2}}{\mathrm{C^2}}\cdot\frac{\mathrm{C\cdot C}}{\mathrm{m^2}} = \mathrm{N}" />
            </Callout>
          </Card>
        </div>
      </div>

      <DeepDive
        sections={[
          {
            icon: "🔭",
            title: "ما معنى «شحنة نقطية»؟ ولماذا يشترطها القانون؟",
            body: (
              <>
                <p>الشحنة النقطية جسم مشحون أبعاده <strong>صغيرة جداً مقارنة بالمسافة</strong> بينه وبين الشحنة الأخرى، بحيث يمكن اعتبار شحنته كلها متركّزة في نقطة واحدة. عندها يكون لـ<M tex="d" /> معنى واضح: المسافة بين النقطتين.</p>
                <p>أمّا لو كان الجسمان كبيرين وقريبين، فأجزاؤهما على مسافات مختلفة، بل وتُعاد توزيع شحناتهما بالتأثير، فلا يصلح تطبيق القانون مباشرة. (الكرات المنتظمة الشحن تتصرّف كأن شحنتها في مركزها، فيصلح لها القانون مع قياس <M tex="d" /> من المركز إلى المركز).</p>
              </>
            ),
          },
          {
            icon: "📉",
            title: "لماذا «مربع» البعد تحديداً؟ (فكرة هندسية جميلة)",
            body: (
              <>
                <p>تخيّل أن تأثير الشحنة «ينتشر» في كل الاتجاهات كضوء مصباح. على بعد <M tex="d" /> يتوزّع هذا التأثير على سطح كرة مساحتها <M tex="4\pi d^{2}" />. ضاعف البعد تصبح المساحة أربعة أضعاف، فيتوزّع التأثير نفسه على مساحة أكبر بأربع مرات، ويصبح في كل نقطة ربع ما كان.</p>
                <p>هذا هو سبب ظهور <M tex="d^{2}" /> في قانون كولوم، وفي قانون الجذب العام لنيوتن، وفي شدة الإضاءة أيضاً: كلّها «قوانين التربيع العكسي» وأصلها هندسة الفضاء ثلاثي الأبعاد.</p>
                <div className="mt-2 rounded-2xl bg-white p-3 text-center"><M display tex="\frac{F_2}{F_1} = \left(\frac{d_1}{d_2}\right)^{2}" /><p className="text-xs text-moss-700">علاقة سريعة لمسائل تغيير المسافة: انسب المسافات ثم ربّع.</p></div>
              </>
            ),
          },
          {
            icon: "🧮",
            title: "طريقة الحل المنظّمة: خمس خطوات لا تخطئ معها",
            body: (
              <ol className="list-decimal space-y-1 ps-5">
                <li><strong>المعطيات بالوحدات الدولية:</strong> الشحنات بالكولوم (<M tex="1\ \mu\mathrm{C} = 10^{-6}\ \mathrm{C}" />)، المسافة بالمتر (<M tex="20\ \mathrm{cm} = 0.2\ \mathrm{m}" />).</li>
                <li><strong>القانون:</strong> اكتب <M tex="F = K\frac{q_1 q_2}{d^{2}}" /> بالرموز قبل الأرقام.</li>
                <li><strong>التعويض:</strong> ضع الأرقام بين أقواس، واحسب <strong>الأعداد أولاً ثم قوى العشرة</strong>: <M tex="10^{9}\times10^{-6}\times10^{-6} = 10^{-3}" />.</li>
                <li><strong>الشدة:</strong> استخدم القيم المطلقة للشحنات؛ الإشارة لا تدخل في الشدة.</li>
                <li><strong>الجهة:</strong> حدّدها من نوع الشحنتين (متماثلتان ⇒ دفع، مختلفتان ⇒ جذب) وارسم السهم على الشحنة المتأثرة.</li>
              </ol>
            ),
          },
          {
            icon: "🌊",
            title: "ما دور الوسط؟ لماذا الخلاء تحديداً؟",
            body: (
              <>
                <p>قيمة <M tex="K = 9\times10^{9}" /> صحيحة في الخلاء (وتقريباً في الهواء). لو وضعنا الشحنتين داخل وسط عازل آخر، تستقطب جزيئاته وتُضعف القوة بعامل يُسمّى <strong>ثابت العزل النسبي</strong>: في الماء نحو <Num>80</Num>، في الزجاج نحو <Num>5</Num>، في الزيت نحو <Num>2</Num>.</p>
                <p>لهذا تذوب الأملاح في الماء بسهولة: الجذب بين أيوناتها يضعف <Num>80</Num> مرة فتتفكّك. ولهذا أيضاً يقول الكتاب إن <M tex="K" /> «يتعلق بالوسط العازل الفاصل بين الشحنتين».</p>
              </>
            ),
          },
          {
            icon: "➕",
            title: "أكثر من شحنتين: مبدأ التراكب",
            body: (
              <>
                <p>إذا أثّرت عدة شحنات في شحنة واحدة، نحسب قوة كل شحنة <strong>على حدة</strong> بقانون كولوم (كأن الأخريات غير موجودة)، ثم نجمع القوى <strong>جمعاً متّجهياً</strong>. على استقامة واحدة: القوى في الجهة نفسها تُجمع، والمتعاكسة تُطرح وتأخذ المحصّلة جهة الأكبر. هذا بالضبط ما تفعله المسألة الثالثة في الكتاب (ص 86) أدناه.</p>
              </>
            ),
          },
        ]}
      />

      <Card title="التطبيق المحلول في الكتاب" icon="📝" badge={<Badge>ص 81</Badge>} tone="book">
        <p className="leading-relaxed text-moss-900">شحنتان نقطيتان ساكنتان <M tex="q_1 = 50\times10^{-6}\ \mathrm{C}" /> و <M tex="q_2 = 80\times10^{-6}\ \mathrm{C}" /> تبعدان عن بعضهما في الخلاء <M tex="d = 1\ \mathrm{m}" />. المطلوب: حساب شدة القوة المتبادلة بينهما موضّحاً ذلك بالرسم.</p>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          <div className="rounded-2xl bg-white p-4">
            <ol className="space-y-3">
              <Step n={1}><p className="text-sm font-semibold text-moss-700">القانون</p><M display tex="F = K\dfrac{q_1\cdot q_2}{d^{2}}" /></Step>
              <Step n={2}><p className="text-sm font-semibold text-moss-700">التعويض</p><M display tex="F = 9\times10^{9}\times\dfrac{(50\times10^{-6})\times(80\times10^{-6})}{1^{2}}" /></Step>
              <Step n={3}><p className="text-sm font-semibold text-moss-700">الحساب: الأعداد أولاً ثم الأسس</p><M display tex="50\times80 = 4000, \qquad 10^{9}\times10^{-6}\times10^{-6} = 10^{-3}" /><M display tex="F = 9\times4000\times10^{-3} = 36\ \mathrm{N}" className="font-bold" /></Step>
              <Step n={4}><p className="text-sm font-semibold text-moss-700">الجهة والرسم</p><p className="text-sm">الشحنتان موجبتان ⇒ تنافر: <M tex="\vec{F}_{2/1}" /> على <M tex="q_1" /> بعيداً عن <M tex="q_2" />، و<M tex="\vec{F}_{1/2}" /> على <M tex="q_2" /> بعيداً عن <M tex="q_1" />، وكلتاهما <Num>36 N</Num>.</p></Step>
            </ol>
          </div>
          <div className="space-y-3">
            <Button variant="soft" onClick={() => { setQ1(50); setQ2(80); setD(1); }}>▶ حمّل قيم المثال في المختبر أعلاه</Button>
            <Callout tone="enrich" icon="💪" title="هل 36 نيوتن كثيرة؟">نعم! تكفي لرفع كتلة تقارب <Num>3.6 kg</Num>. لكن شحنة <Num>50 μC</Num> على جسم صغير شحنة ضخمة يصعب تحقيقها في المختبر المدرسي؛ الشحنات الناتجة عن الدلك عادةً أقل بمليون مرة (نانوكولوم).</Callout>
            <Callout tone="enrich" icon="🌊" title="أثر الوسط">لو غمرنا الشحنتين في الماء، لصغرت القوة نحو <Num>80</Num> مرة وأصبحت <Num>0.45 N</Num> فقط.</Callout>
          </div>
        </div>
      </Card>

      <Card title="مسألة الكتاب الثانية: تغيير المسافة" icon="🎯" badge={<Badge>ص 85</Badge>} tone="book">
        <p className="leading-relaxed text-moss-900">شحنتان نقطيتان ساكنتان تبعدان مسافة <M tex="d_1" /> فتكون القوة بينهما <M tex="F_1 = 0.145\ \mathrm{N}" />. نقرّبهما حتى تصبح المسافة <strong>ربع</strong> ما كانت عليه. احسب شدة القوة عندئذٍ.</p>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <input dir="ltr" value={p2} placeholder="F₂ = ?" onChange={(e) => { setP2(e.target.value); setP2ok(null); }} className="num w-40 rounded-xl border border-moss-300 bg-white px-3 py-2 text-left focus:border-moss-600 focus:outline-none" />
          <span className="text-sm text-moss-700">N</span>
          <Button onClick={() => setP2ok(Math.abs(parseFloat(p2) - 2.32) < 0.01)}>تحقق</Button>
        </div>
        <ResultBox ok={p2ok}>
          {p2ok ? (
            <div>
              <p className="font-bold">صحيح! 🎉</p>
              <M display tex="d_2 = \dfrac{d_1}{4} \;\Rightarrow\; F_2 = K\dfrac{q_1 q_2}{(d_1/4)^{2}} = 16\,K\dfrac{q_1 q_2}{d_1^{2}} = 16F_1" />
              <M display tex="F_2 = 16\times0.145 = 2.32\ \mathrm{N}" />
            </div>
          ) : (
            <p>تلميح: القوة تتناسب عكساً مع <M tex="d^{2}" />. إذا صغرت المسافة إلى الربع، فبكم تتضاعف القوة؟ احسب <M tex="4^{2}" />.</p>
          )}
        </ResultBox>
      </Card>

      <Card title="مسألة الكتاب الثالثة: ثلاث شحنات على استقامة واحدة" icon="🧩" badge={<Badge>ص 86</Badge>} tone="book">
        <p className="leading-relaxed text-moss-900">ثلاث شحنات نقطية ساكنة <M tex="q_1 = 5\ \mu\mathrm{C}" />، <M tex="q_2 = 6\ \mu\mathrm{C}" />، <M tex="q_3 = -8\ \mu\mathrm{C}" /> على المستقيم نفسه عند النقاط <M tex="A, B, C" /> بحيث <M tex="AB = 20\ \mathrm{cm}" /> و <M tex="BC = 40\ \mathrm{cm}" />. احسب القوتين المؤثرتين في <M tex="q_1" /> ومحصلتهما.</p>
        <div className="mt-3 rounded-2xl bg-white p-2"><ThreeCharges show={showP3} /></div>
        <Button className="mt-3" onClick={() => setShowP3((v) => !v)}>{showP3 ? "إخفاء الحل" : "اعرض الحل خطوة بخطوة"}</Button>
        {showP3 && (
          <div className="mt-3 grid animate-fade-in gap-3 md:grid-cols-3">
            <div className="rounded-2xl bg-white p-4">
              <p className="mb-1 text-sm font-bold text-red-700">قوة <M tex="q_2" /> على <M tex="q_1" /> (تنافر)</p>
              <M display tex="d_{AB} = 20\ \mathrm{cm} = 0.2\ \mathrm{m}" />
              <M display tex="F_{2/1} = 9\times10^{9}\times\dfrac{(5\times10^{-6})(6\times10^{-6})}{(0.2)^{2}}" />
              <M display tex="= \dfrac{9\times30\times10^{-3}}{0.04} = \dfrac{0.27}{0.04} = 6.75\ \mathrm{N}" />
              <p className="text-xs text-moss-700">جهتها: على حامل AB، بعيداً عن B (دفع).</p>
            </div>
            <div className="rounded-2xl bg-white p-4">
              <p className="mb-1 text-sm font-bold text-blue-700">قوة <M tex="q_3" /> على <M tex="q_1" /> (تجاذب)</p>
              <M display tex="d_{AC} = 20 + 40 = 60\ \mathrm{cm} = 0.6\ \mathrm{m}" />
              <M display tex="F_{3/1} = 9\times10^{9}\times\dfrac{(5\times10^{-6})(8\times10^{-6})}{(0.6)^{2}}" />
              <M display tex="= \dfrac{9\times40\times10^{-3}}{0.36} = \dfrac{0.36}{0.36} = 1\ \mathrm{N}" />
              <p className="text-xs text-moss-700">جهتها: من A نحو C (جذب).</p>
            </div>
            <div className="rounded-2xl bg-emerald-50 p-4">
              <p className="mb-1 text-sm font-bold text-emerald-800">المحصلة (مبدأ التراكب)</p>
              <p className="text-sm text-moss-900">القوتان على حامل واحد ومتعاكستان، فالمحصلة هي الفرق وجهتها جهة الأكبر:</p>
              <M display tex="F_R = F_{2/1} - F_{3/1} = 6.75 - 1 = 5.75\ \mathrm{N}" className="font-bold" />
              <p className="text-xs text-moss-700">جهتها جهة <M tex="F_{2/1}" />: بعيداً عن B.</p>
            </div>
          </div>
        )}
      </Card>

      <Misconceptions
        items={[
          { wrong: <>«إذا ضاعفنا المسافة تصبح القوة النصف.»</>, right: <>تصبح <strong>الربع</strong>؛ العلاقة مع مربع المسافة.</> },
          { wrong: <>«الشحنة الأكبر تؤثر بقوة أكبر على الأصغر.»</>, right: <>القوتان متساويتان: <M tex="F_{1/2} = F_{2/1}" /> دائماً.</> },
          { wrong: <>«نعوّض المسافة بالسنتيمتر مباشرة.»</>, right: <>يجب التحويل إلى المتر، وإلا كانت النتيجة خاطئة بعامل <M tex="10^{4}" />.</> },
          { wrong: <>«الإشارة السالبة في الناتج تعني قوة سالبة.»</>, right: <>الشدة دائماً موجبة؛ إشارة حاصل الضرب تخبرنا فقط بنوع القوة (سالب = تجاذب).</> },
        ]}
      />

      <Card title="إثراء: كولوم مقابل نيوتن" icon="🌌" badge={<Badge tone="enrich">إثراء علمي</Badge>} tone="enrich">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <p className="text-sm leading-relaxed text-moss-900">قانون كولوم يشبه قانون الجذب العام لنيوتن شكلاً: كلاهما يتناسب عكساً مع مربع البعد. لكن القوة الكهربائية أقوى بشكل لا يُصدَّق. بين إلكترون وبروتون في ذرة الهيدروجين:</p>
            <M display tex="\dfrac{F_{\text{electric}}}{F_{\text{gravity}}} \approx 2\times10^{39}" />
            <p className="text-sm text-moss-900">أي أن الكهرباء أقوى من الجاذبية بـ <Num>2</Num> متبوعة بـ <Num>39</Num> صفراً! فلماذا لا نشعر بها؟ لأن المادة معتدلة تقريباً: الموجب والسالب يلغيان أثر بعضهما، بينما الجاذبية تتراكم دائماً.</p>
          </div>
          <div className="rounded-2xl bg-white p-4">
            <p className="mb-2 text-sm font-bold text-moss-800">مقارنة سريعة</p>
            <M display tex="F_e = K\dfrac{q_1 q_2}{d^{2}} \qquad F_g = G\dfrac{m_1 m_2}{d^{2}}" />
            <ul className="mt-2 list-disc space-y-1 ps-5 text-sm text-moss-900">
              <li><M tex="K = 9\times10^{9}" /> ضخم، بينما <M tex="G = 6.67\times10^{-11}" /> ضئيل.</li>
              <li>الجاذبية جذب فقط؛ أما الكهرباء فجذب أو دفع.</li>
              <li>كلاهما «قوة عن بُعد» لا تحتاج تلامساً.</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}
