import { useState } from "react";
import { Play, RotateCcw, ArrowLeft, ArrowRight, Undo2, Shuffle, BookOpen } from "lucide-react";
import { Card, SectionTitle, Btn, Callout, EqSteps } from "../components/ui";
import { M } from "../components/Math";
import { SvgDefs, SvgMath, SvgTag, Person, C } from "../components/svgKit";
import { useFrame } from "../lib/motion";
import type { TabProps } from "./IntroTab";

type Place = "bench" | "A" | "B";
const PLAYERS = [
  { id: 0, v: 230, skin: "#e8b98f", hair: "#3b2a1e" },
  { id: 1, v: 350, skin: "#c68a63", hair: "#222" },
  { id: 2, v: 220, skin: "#f0c9a3", hair: "#6b4a2a" },
  { id: 3, v: 360, skin: "#e8b98f", hair: "#222" },
  { id: 4, v: 340, skin: "#c68a63", hair: "#3b2a1e" },
  { id: 5, v: 280, skin: "#f0c9a3", hair: "#3b2a1e" },
  { id: 6, v: 310, skin: "#e8b98f", hair: "#6b4a2a" },
  { id: 7, v: 190, skin: "#c68a63", hair: "#222" },
];
const BLUE = ["#2f7fb0", "#3d8fc2", "#2a6f9c", "#4d9bc8", "#2d86ba"];
const ORANGE = ["#d98324", "#e39338", "#c97618", "#e7a355", "#d58a30"];
const LIMIT = 120;

const BOOK_ASSIGN: Place[] = ["A", "A", "A", "B", "B", "bench", "bench", "bench"];

export default function TugTab({ go }: TabProps) {
  const [assign, setAssign] = useState<Place[]>(BOOK_ASSIGN);
  const [run, setRun] = useState(false);
  const [shift, setShift] = useState(0);
  const [pred, setPred] = useState<"A" | "B" | "Z" | null>(null);
  const [tt, setTt] = useState(0);

  const A = PLAYERS.filter((p) => assign[p.id] === "A");
  const B = PLAYERS.filter((p) => assign[p.id] === "B");
  const sA = A.reduce((a, p) => a + p.v, 0);
  const sB = B.reduce((a, p) => a + p.v, 0);
  const net = sA - sB;
  const winner: "A" | "B" | null = shift <= -LIMIT ? "A" : shift >= LIMIT ? "B" : null;
  const nobody = A.length === 0 || B.length === 0;
  const truth: "A" | "B" | "Z" = net > 0 ? "A" : net < 0 ? "B" : "Z";

  useFrame((dt, t) => {
    setTt(t);
    if (!run || winner) return;
    if (net !== 0) {
      const speed = Math.sign(net) * (14 + Math.abs(net) * 0.22);
      setShift((s) => Math.max(-LIMIT, Math.min(LIMIT, s - speed * dt)));
    }
  });

  const resetPull = () => {
    setRun(false);
    setShift(0);
  };
  const move = (id: number, to: Place) => {
    if (to !== "bench" && assign.filter((x) => x === to).length >= 5) return;
    setAssign((s) => s.map((p, i) => (i === id ? to : p)));
    resetPull();
  };

  const g = 262;
  const wob = run && !winner ? Math.sin(tt * 9) * 1.6 : 0;
  const shake = run && !winner && net === 0 ? Math.sin(tt * 30) * 2.2 : 0;
  const cx = 400 + shift + shake;
  const posA = (i: number) => cx - 66 - i * 46;
  const posB = (i: number) => cx + 66 + i * 46;
  const ropeY = g - 60;
  const leftEnd = A.length ? posA(A.length - 1) + 30 : cx - 40;
  const rightEnd = B.length ? posB(B.length - 1) - 30 : cx + 40;

  const showResult = (run && winner) || (shift !== 0 && !run);

  return (
    <div className="space-y-6">
      <Card className="p-5 md:p-7">
        <SectionTitle number="7" title="تحدّي شدّ الحبل" sub="طبّق الجمع والطرح: كوّن فريقين وتوقّع الفائز ثم دعهما يشدّان" />
        <p className="leading-loose text-[0.97rem]">
          الحبل هو الحامل الواحد. كل فريق يجمع قوى أفراده <b>(قوى بجهة واحدة)</b>، ثم نطرح الفريقين من بعضهما <b>(قوتان متعاكستان)</b> فتظهر المحصّلة ويحدّد جهتها الفريق الأقوى.
        </p>
      </Card>

      <Card className="p-5 md:p-7">
        <svg viewBox="0 0 800 330" className="w-full rounded-2xl border border-leaf-200 bg-white" style={{ direction: "ltr" }}>
          <SvgDefs />
          <rect width="800" height="330" fill="url(#sky)" />
          <rect y={g - 6} width="800" height="80" fill="url(#ground)" />
          <rect y={g - 6} width="800" height="5" fill="#6aa46a" />
          {/* خطوط الفوز */}
          <line x1={400 - LIMIT} y1="80" x2={400 - LIMIT} y2={g + 40} stroke={C.f1} strokeWidth="3" strokeDasharray="8 6" />
          <line x1={400 + LIMIT} y1="80" x2={400 + LIMIT} y2={g + 40} stroke={C.f2} strokeWidth="3" strokeDasharray="8 6" />
          <line x1="400" y1="100" x2="400" y2={g + 40} stroke="#2f5837" strokeWidth="3" opacity="0.5" />
          <SvgTag x={400 - LIMIT} y={64} text="خط فوز الأزرق" color={C.f1} size={12} w={110} />
          <SvgTag x={400 + LIMIT} y={64} text="خط فوز البرتقالي" color={C.f2} size={12} w={120} />
          {/* الحبل */}
          <path d={`M${leftEnd},${ropeY + 2} L${rightEnd},${ropeY + 2}`} stroke="#8a6b45" strokeWidth="8" strokeLinecap="round" />
          <path d={`M${leftEnd},${ropeY + 2} L${rightEnd},${ropeY + 2}`} stroke="#d1b07a" strokeWidth="2.5" strokeDasharray="7 7" />
          <polygon points={`${cx},${ropeY + 6} ${cx - 10},${ropeY + 34} ${cx + 10},${ropeY + 34}`} fill={C.rose} />
          <circle cx={cx} cy={ropeY + 2} r="8" fill="#fff" stroke={C.rose} strokeWidth="3" />
          {/* اللاعبون */}
          {A.map((p, i) => (
            <g key={p.id}>
              <Person x={posA(i)} y={g} dir={1} lean={8 + p.v / 45 + wob} shirt={BLUE[i % 5]} skin={p.skin} hair={p.hair} scale={0.78} />
              <SvgMath x={posA(i)} y={g + 30} tex={`${p.v}`} size={13} w={50} color="#fff" bg={BLUE[i % 5]} />
            </g>
          ))}
          {B.map((p, i) => (
            <g key={p.id}>
              <Person x={posB(i)} y={g} dir={-1} lean={8 + p.v / 45 - wob} shirt={ORANGE[i % 5]} skin={p.skin} hair={p.hair} scale={0.78} />
              <SvgMath x={posB(i)} y={g + 30} tex={`${p.v}`} size={13} w={50} color="#fff" bg={ORANGE[i % 5]} />
            </g>
          ))}
          {/* لوحة النتيجة */}
          <SvgMath x={110} y={26} tex={`F'=${sA}\\,\\mathrm{N}`} color="#fff" bg={C.f1} w={150} size={17} />
          <SvgMath x={690} y={26} tex={`F''=${sB}\\,\\mathrm{N}`} color="#fff" bg={C.f2} w={150} size={17} />
          {winner && (
            <g className="pop-in">
              <rect x="230" y="110" width="340" height="62" rx="20" fill={winner === "A" ? C.f1 : C.f2} stroke="#fff" strokeWidth="4" />
              <text x="400" y="150" textAnchor="middle" fontSize="26" fontWeight="700" fill="#fff" direction="rtl">
                {winner === "A" ? "فاز الفريق الأزرق!" : "فاز الفريق البرتقالي!"}
              </text>
            </g>
          )}
          {run && !winner && net === 0 && <SvgTag x={400} y={130} text="متعادلان: المحصّلة صفر والحبل لا يتحرك" color={C.rose} w={340} />}
        </svg>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-sm font-semibold text-leaf-700">توقّعك:</span>
          {(
            [
              ["A", "الأزرق", C.f1],
              ["Z", "تعادل", "#4e8a50"],
              ["B", "البرتقالي", C.f2],
            ] as const
          ).map(([k, t, c]) => (
            <button
              key={k}
              onClick={() => { setPred(k); resetPull(); }}
              className="rounded-full px-4 py-1.5 text-sm font-bold border-2 cursor-pointer transition"
              style={{ borderColor: c, background: pred === k ? c : "#fff", color: pred === k ? "#fff" : c }}
            >
              {t}
            </button>
          ))}
          <div className="ms-auto flex gap-2">
            <Btn disabled={nobody || !!winner} onClick={() => setRun(true)}><Play size={16} /> ابدأ الشدّ</Btn>
            <Btn variant="ghost" onClick={resetPull}><RotateCcw size={16} /> إعادة</Btn>
          </div>
        </div>
        {nobody && <div className="mt-3 text-sm text-rose font-semibold">ضع لاعباً واحداً على الأقل في كل فريق.</div>}

        {/* لوحة التشكيل */}
        <div className="mt-5 grid gap-3 lg:grid-cols-3" dir="ltr">
          {(["A", "bench", "B"] as const).map((place) => {
            const list = PLAYERS.filter((p) => assign[p.id] === place);
            const title = place === "A" ? "الفريق الأزرق" : place === "B" ? "الفريق البرتقالي" : "الاحتياط";
            const col = place === "A" ? C.f1 : place === "B" ? C.f2 : "#4e8a50";
            return (
              <div key={place} className="rounded-2xl border-2 p-3" style={{ borderColor: col + "66", background: col + "0f" }}>
                <div className="font-bold mb-2 text-center" style={{ color: col }} dir="rtl">{title}</div>
                <div className="flex flex-wrap gap-2 justify-center min-h-12">
                  {list.map((p) => (
                    <div key={p.id} className="flex items-center rounded-full bg-white border border-leaf-200 shadow-sm overflow-hidden">
                      {place !== "A" && (
                        <button onClick={() => move(p.id, "A")} className="px-2 py-1.5 hover:bg-f1/15 cursor-pointer" style={{ color: C.f1 }} title="إلى الفريق الأزرق"><ArrowLeft size={15} /></button>
                      )}
                      {place !== "bench" && (
                        <button onClick={() => move(p.id, "bench")} className="px-2 py-1.5 hover:bg-leaf-100 cursor-pointer text-leaf-600" title="إلى الاحتياط"><Undo2 size={14} /></button>
                      )}
                      <span className="px-2 font-bold text-sm"><M tex={`${p.v}\\,\\mathrm{N}`} /></span>
                      {place !== "B" && (
                        <button onClick={() => move(p.id, "B")} className="px-2 py-1.5 hover:bg-f2/15 cursor-pointer" style={{ color: C.f2 }} title="إلى الفريق البرتقالي"><ArrowRight size={15} /></button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <Btn variant="soft" onClick={() => { setAssign(BOOK_ASSIGN); resetPull(); }}><BookOpen size={16} /> مسألة الكتاب (ص 36)</Btn>
          <Btn variant="soft" onClick={() => {
            const ids = [0, 1, 2, 3, 4, 5, 6, 7].sort(() => Math.random() - 0.5);
            const next: Place[] = Array(8).fill("bench");
            ids.slice(0, 3).forEach((i) => (next[i] = "A"));
            ids.slice(3, 6).forEach((i) => (next[i] = "B"));
            setAssign(next);
            resetPull();
          }}><Shuffle size={16} /> تشكيل عشوائي</Btn>
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <div>
          <div className="font-bold text-leaf-800 mb-2">الحل خطوة بخطوة</div>
          <EqSteps
            steps={[
              { label: "الفريق الأزرق", tex: `F' = ${A.length ? A.map((p) => p.v).join(" + ") : "0"} = ${sA}\\,\\mathrm{N}` },
              { label: "الفريق البرتقالي", tex: `F'' = ${B.length ? B.map((p) => p.v).join(" + ") : "0"} = ${sB}\\,\\mathrm{N}` },
              { label: "القانون", tex: net >= 0 ? "F = F' - F''" : "F = F'' - F'" },
              { label: "التعويض", tex: net >= 0 ? `F = ${sA} - ${sB}` : `F = ${sB} - ${sA}` },
            ]}
            result={`F = ${Math.abs(net)}\\,\\mathrm{N}`}
          />
        </div>
        <div className="space-y-3">
          <div className="rounded-2xl border border-leaf-200 bg-white p-4">
            <div className="font-bold text-leaf-800 mb-1">الجهة والفائز</div>
            <p>
              {net === 0
                ? "القوتان متساويتان ومتعاكستان مباشرة: المحصّلة صفر ولا فائز."
                : <>المحصّلة نحو الفريق <b style={{ color: net > 0 ? C.f1 : C.f2 }}>{net > 0 ? "الأزرق" : "البرتقالي"}</b> (جهة القوة الأكبر)، فهو الفائز.</>}
            </p>
            {pred && showResult && (
              <div className={`mt-2 rounded-xl p-2.5 text-sm font-semibold pop-in ${pred === truth ? "bg-leaf-100 text-leaf-800" : "bg-amber-50 text-amber-900"}`}>
                {pred === truth ? "توقّعك صحيح! 🎯" : "توقّعك لم يكن صحيحاً — قارن مجموعَي القوى بدقة."}
              </div>
            )}
          </div>
          <Callout tone="fact" title="إثراء: ليس المهم عدد اللاعبين!">
            فريق من لاعبين اثنين قد يهزم فريقاً من ثلاثة إذا كان مجموع قواهما أكبر. جرّب: <M tex="360+350=710\,\mathrm{N}" /> مقابل <M tex="230+220+190=640\,\mathrm{N}" />.
            <div className="mt-3"><Btn onClick={() => go("quiz")}>التالي: اختبر نفسك</Btn></div>
          </Callout>
        </div>
      </div>
    </div>
  );
}
