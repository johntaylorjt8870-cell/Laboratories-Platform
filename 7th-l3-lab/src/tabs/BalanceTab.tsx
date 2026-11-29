import { useState } from "react";
import { Scale, CheckCircle2, Circle, RotateCw, BookOpen, FlipHorizontal } from "lucide-react";
import { Card, SectionTitle, Definition, Slider, Callout, Btn, Check } from "../components/ui";
import { M, MB } from "../components/Math";
import { Arrow, SvgMath, SvgTag, SvgDefs, C } from "../components/svgKit";
import { useFrame } from "../lib/motion";
import type { TabProps } from "./IntroTab";

/* ---------- مختبر الشروط الثلاثة ---------- */
function ThreeConditions() {
  const [F1, setF1] = useState(40);
  const [F2, setF2] = useState(40);
  const [d, setD] = useState(0);
  const [opposite, setOpposite] = useState(true);
  const [st, setSt] = useState({ pos: 0, ang: 0 });

  const s2 = opposite ? 1 : -1;
  const Fx = -F1 + s2 * F2;
  const tau = -d * (F1 + s2 * F2);

  const c1 = d === 0;
  const c2 = opposite;
  const c3 = F1 === F2;
  const all = c1 && c2 && c3;

  useFrame((dt) => {
    setSt((p) => {
      let pos = p.pos + Fx * dt * 1.6;
      if (pos > 300) pos -= 600;
      if (pos < -300) pos += 600;
      return { pos, ang: p.ang + tau * 0.45 * dt };
    });
  });

  const yo = d * 18;
  const SC = 2.2;
  const cx = 400;
  const cy = 170;
  const conds = [
    { ok: c1, t: "منطبقتان حاملاً", hint: d === 0 ? "الحاملان منطبقان" : "الحاملان متوازيان ومنفصلان!" },
    { ok: c2, t: "متعاكستان جهةً", hint: opposite ? "إحداهما يساراً والأخرى يميناً" : "القوتان في الجهة نفسها" },
    { ok: c3, t: "متساويتان شدّةً", hint: F1 === F2 ? "الشدّتان متساويتان" : "الشدّتان مختلفتان" },
  ];

  let verdict: string;
  if (all) verdict = "قوتان متعاكستان مباشرة ← المحصّلة صفر ← الجسم متوازن ولا يتحرك ولا يدور.";
  else if (!c1 && Fx === 0) verdict = "المحصّلة الانسحابية صفر لكن الحاملين مختلفان، فيدور الجسم! (عزم مزدوج)";
  else if (!c1) verdict = "الحاملان مختلفان: يتحرك الجسم ويدور معاً.";
  else if (Fx === 0) verdict = "المحصّلة صفر.";
  else verdict = "المحصّلة ليست صفراً: يتحرك الجسم في جهة القوة الأكبر.";

  return (
    <Card className="p-5 md:p-7">
      <SectionTitle icon={<Scale />} title="مختبر الشروط الثلاثة" sub="اجعل الأضواء الثلاثة خضراء معاً لتحصل على قوتين متعاكستين مباشرة" />
      <div className="grid gap-3 sm:grid-cols-3 mb-4">
        {conds.map((c, i) => (
          <div
            key={i}
            className={`rounded-2xl border-2 p-3 flex items-start gap-3 transition ${c.ok ? "border-leaf-500 bg-leaf-100" : "border-rose/50 bg-rose/5"}`}
          >
            {c.ok ? <CheckCircle2 className="text-leaf-600 shrink-0" /> : <Circle className="text-rose shrink-0" />}
            <div>
              <div className="font-bold">{c.t}</div>
              <div className="text-xs text-leaf-700/80">{c.hint}</div>
            </div>
          </div>
        ))}
      </div>

      <svg viewBox="0 0 800 340" className="w-full rounded-2xl border border-leaf-200 bg-white" style={{ direction: "ltr" }}>
        <SvgDefs />
        <defs>
          <pattern id="grid3" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0H0V40" fill="none" stroke="#e5eee2" strokeWidth="1" />
          </pattern>
          <linearGradient id="plank" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7fb67c" />
            <stop offset="1" stopColor="#3b6f40" />
          </linearGradient>
        </defs>
        <rect width="800" height="340" fill="url(#grid3)" />
        {all && <rect width="800" height="340" fill="#4e8a50" opacity="0.07" />}
        <line x1="0" y1={cy} x2="800" y2={cy} stroke="#9bb79a" strokeDasharray="4 8" />
        <g transform={`translate(${st.pos} 0)`}>
          <g transform={`rotate(${st.ang} ${cx} ${cy})`}>
            <g filter="url(#shadow)">
              <rect x={cx - 100} y={cy - 26} width="200" height="52" rx="14" fill="url(#plank)" />
            </g>
            <line x1={cx - 100} y1={cy} x2={cx + 100} y2={cy} stroke="#fff" strokeOpacity="0.35" />
            <circle cx={cx} cy={cy} r="5" fill="#fff" />
            <Arrow x={cx} y={cy - yo} len={-F1 * SC} color={C.f1} thick={8} />
            <Arrow x={cx} y={cy + yo} len={s2 * F2 * SC} color={C.f2} thick={8} />
            {yo !== 0 && (
              <>
                <line x1={cx - 60} y1={cy - yo} x2={cx + 60} y2={cy - yo} stroke={C.f1} strokeDasharray="5 5" opacity="0.7" />
                <line x1={cx - 60} y1={cy + yo} x2={cx + 60} y2={cy + yo} stroke={C.f2} strokeDasharray="5 5" opacity="0.7" />
              </>
            )}
          </g>
          {/* وسوم تبقى أفقية */}
          {(() => {
            const rad = (st.ang * Math.PI) / 180;
            const rot = (x: number, y: number) => {
              const dx = x - cx;
              const dy = y - cy;
              return { x: cx + dx * Math.cos(rad) - dy * Math.sin(rad), y: cy + dx * Math.sin(rad) + dy * Math.cos(rad) };
            };
            const p1 = rot(cx - F1 * SC - 52, cy - yo - (opposite ? 0 : 0));
            const p2 = rot(cx + s2 * F2 * SC + s2 * 52, cy + yo + (opposite ? 0 : 26));
            return (
              <>
                <SvgMath x={p1.x} y={p1.y} tex={`F_1=${F1}`} color={C.f1} w={90} size={16} bg="#fff" />
                <SvgMath x={p2.x} y={p2.y} tex={`F_2=${F2}`} color={C.f2} w={90} size={16} bg="#fff" />
              </>
            );
          })()}
        </g>
        <SvgTag x={400} y={34} text={all ? "توازن تام" : Fx === 0 && c1 ? "محصّلة صفر" : "الجسم غير متوازن"} color={all ? C.leafDark : C.rose} />
      </svg>

      <div className={`mt-3 rounded-2xl p-4 font-semibold pop-in ${all ? "bg-leaf-700 text-white" : "bg-amber-50 text-amber-900 border border-amber-200"}`} key={String(all) + String(c1)}>
        {verdict}
      </div>

      <div className="grid gap-4 md:grid-cols-3 mt-4">
        <Slider label="القوة الأولى" tex="F_1" value={F1} min={10} max={80} step={5} onChange={setF1} color={C.f1} />
        <Slider label="القوة الثانية" tex="F_2" value={F2} min={10} max={80} step={5} onChange={setF2} color={C.f2} />
        <Slider label="انزياح حامل الثانية" value={d} min={-2} max={2} step={0.5} onChange={setD} color={C.res} unit="cm" />
      </div>
      <div className="flex flex-wrap gap-2 mt-4">
        <Btn variant="soft" onClick={() => setOpposite((o) => !o)}>
          <FlipHorizontal size={16} /> اقلب جهة القوة الثانية
        </Btn>
        <Btn variant="soft" onClick={() => { setF1(40); setF2(40); setD(0); setOpposite(true); setSt({ pos: 0, ang: 0 }); }}>
          <RotateCw size={16} /> الوضع المتوازن
        </Btn>
        <Btn variant="ghost" onClick={() => setSt({ pos: 0, ang: 0 })}>إعادة الجسم للمركز</Btn>
      </div>
    </Card>
  );
}

/* ---------- كتاب على طاولة ---------- */
const BOOK_W = 5;
const TABLE_MAX = 30;
const BOOK_COLORS = ["#2f7fb0", "#d98324", "#3b6f40", "#8a4fa0", "#c9566b", "#1f8a8a", "#a5834f", "#4d9bc8"];

function BookTable() {
  const [n, setN] = useState(2);
  const W = n * BOOK_W;
  const R = Math.min(W, TABLE_MAX);
  const broken = W > TABLE_MAX;
  const SC = 2.4;
  const bx = 400;
  const top = 206;
  const bh = 22;
  const cy = top - (n * bh) / 2;
  return (
    <Card className="p-5 md:p-7">
      <SectionTitle icon={<BookOpen />} title="كتاب على الطاولة: قوتان متعاكستان مباشرة في حياتنا" sub="الطاولة «تعرف» كم تدفع نحو الأعلى! أضف كتباً وراقب" />
      <svg viewBox="0 0 800 330" className="w-full rounded-2xl border border-leaf-200 bg-white" style={{ direction: "ltr" }}>
        <SvgDefs />
        <rect width="800" height="330" fill="url(#sky)" />
        <rect y="290" width="800" height="40" fill="#b79c6a" />
        <g style={{ transformOrigin: "400px 206px", transform: broken ? "rotate(7deg) translateY(30px)" : "none", transition: "transform .7s cubic-bezier(.5,0,.8,.4)" }}>
          <rect x="250" y="206" width="300" height="16" rx="5" fill="#a5834f" />
          <rect x="250" y="206" width="300" height="5" rx="3" fill="#c7a56d" />
          <rect x="274" y="222" width="16" height="68" fill="#8a6b45" />
          <rect x="510" y="222" width="16" height="68" fill="#8a6b45" />
          <g style={{ transform: broken ? "translateY(40px)" : "none", transition: "transform .7s ease-in" }}>
            {Array.from({ length: n }).map((_, i) => (
              <g key={i}>
                <rect x={bx - 62 + (i % 2) * 4} y={top - (i + 1) * bh} width="124" height={bh - 1} rx="3" fill={BOOK_COLORS[i % BOOK_COLORS.length]} />
                <rect x={bx - 62 + (i % 2) * 4} y={top - (i + 1) * bh + 4} width="124" height="3" fill="#fff" opacity="0.4" />
              </g>
            ))}
          </g>
        </g>
        {!broken && (
          <g>
            <g transform={`rotate(90 ${bx} ${cy})`}>
              <Arrow x={bx} y={cy} len={W * SC} color={C.f1} thick={8} />
            </g>
            <g transform={`rotate(-90 ${bx} ${cy})`}>
              <Arrow x={bx} y={cy} len={R * SC} color={C.f2} thick={8} />
            </g>
          </g>
        )}
        {broken && (
          <g transform={`rotate(90 ${bx} 140)`}>
            <Arrow x={bx} y={140} len={(W - R) * SC + 30} color={C.rose} thick={8} />
          </g>
        )}
        <SvgMath x={bx + 100} y={Math.max(cy + W * SC * 0.5, 60)} anchor="start" tex={`W=${W}\\,\\mathrm{N}`} color={C.f1} bg="#fff" w={130} />
        <SvgMath x={bx - 100} y={Math.max(cy - R * SC * 0.5, 40)} anchor="end" tex={`R=${R}\\,\\mathrm{N}`} color={C.f2} bg="#fff" w={130} />
        <SvgTag x={150} y={50} text={broken ? "تجاوز الحمل قدرة الطاولة!" : "الوزن = ردّ فعل الطاولة: توازن"} color={broken ? C.rose : "#2f5837"} w={220} />
      </svg>
      <div className="grid gap-4 md:grid-cols-[1fr_1fr] mt-4 items-start">
        <Slider label="عدد الكتب (كل كتاب 5 N)" value={n} min={1} max={8} step={1} onChange={setN} color="#4e8a50" unit="" />
        <div className="rounded-2xl bg-leaf-50 border border-leaf-200 p-4 space-y-1 text-[0.95rem]">
          <div><b className="text-f1">W</b>: وزن الكتب — قوة الأرض نحو <b>الأسفل</b></div>
          <div><b className="text-f2">R</b>: ردّ فعل الطاولة (قوة الدعم) نحو <b>الأعلى</b></div>
          <div className="pt-1"><M tex={broken ? `W=${W} > R_{\\max}=${TABLE_MAX}\\,\\mathrm{N}` : `F = W - R = ${W} - ${R} = 0\\,\\mathrm{N}`} /></div>
        </div>
      </div>
      <div className="mt-4">
        <Callout tone="warn" title="سؤال ذكي: هل W و R هما «الفعل ورد الفعل»؟">
          لا! القوتان <M tex="W" /> و <M tex="R" /> تؤثران في <b>الجسم نفسه</b> (الكتب) وتلغي إحداهما الأخرى. أما الفعل ورد الفعل فيؤثر كلٌّ منهما في جسم مختلف — سنكتشف ذلك في تبويب «الفعل ورد الفعل».
        </Callout>
      </div>
    </Card>
  );
}

export default function BalanceTab({ go }: TabProps) {
  return (
    <div className="space-y-6">
      <Card className="p-5 md:p-7">
        <SectionTitle number="4" title="القوتان المتعاكستان مباشرة" sub="ص 34 من الكتاب" />
        <div className="grid gap-4 lg:grid-cols-2">
          <Definition title="القوتان المتعاكستان مباشرة">
            هما قوتان <b>منطبقتان حاملاً</b>، <b>متعاكستان جهةً</b>، <b>متساويتان شدّةً</b>، ولهما نقطة تأثير مشتركة.
          </Definition>
          <div className="rounded-2xl bg-leaf-800 text-leaf-50 p-5">
            <div className="text-xs text-leaf-300 mb-1">النتيجة</div>
            <div className="font-bold mb-2">محصّلة القوتين المتعاكستين مباشرة تساوي صفراً</div>
            <MB tex="F = F_2 - F_1 = 0 \quad\Longleftrightarrow\quad F_1 = F_2" />
            <div className="text-sm text-leaf-200 mt-1">لا يتغيّر أثرهما في الجسم: يبقى ساكناً (أو يتابع حركته بسرعة ثابتة).</div>
          </div>
        </div>
      </Card>
      <ThreeConditions />
      <BookTable />
      <div className="grid gap-4 md:grid-cols-2">
        <Check
          question={<>أي مما يلي <b>ليس</b> شرطاً للقوتين المتعاكستين مباشرة؟</>}
          options={["أن تنطبق حاملاً", "أن تتساويا شدّةً", "أن تؤثرا في جسمين مختلفين"]}
          correct={2}
          explain="القوتان المتعاكستان مباشرة تؤثران في الجسم نفسه. أما التأثير في جسمين مختلفين فهو من خصائص الفعل ورد الفعل."
        />
        <Callout tone="fact" title="إثراء: السكون ليس الحالة الوحيدة للتوازن">
          إذا كانت المحصّلة صفراً فالجسم إمّا ساكن أو يتحرك على خط مستقيم بسرعة ثابتة (مثل طائرة تحلّق بسرعة ثابتة: قوة الدفع تساوي مقاومة الهواء). هذه فكرة <b>قانون نيوتن الأول</b> الذي ستدرسه لاحقاً.
          <div className="mt-3"><Btn onClick={() => go("action")}>التالي: الفعل ورد الفعل</Btn></div>
        </Callout>
      </div>
    </div>
  );
}
