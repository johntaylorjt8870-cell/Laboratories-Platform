import { useState, type ReactNode } from "react";
import { Check, ClipboardCheck, Eye, FileQuestion, Lightbulb, RotateCcw, Table2, Trophy, X } from "lucide-react";
import { cn } from "@/utils/cn";
import AtomViz from "@/components/AtomViz";
import { Btn, Callout, Panel, Segmented, TabIntro } from "@/components/ui";
import { R, Tex, parseIntSafe, symTex } from "@/lib/rich";
import QuizTab from "./QuizTab";
import type { TabProps } from "./types";

/* ───────── جدول قابل للتعبئة ───────── */

interface Col {
  key: string;
  label: string;
  tone?: string;
}
interface Row {
  id: string;
  head: ReactNode;
  ans: Record<string, number>;
}

function FillTable({ cols, rows, hintCols, hintLabel }: { cols: Col[]; rows: Row[]; hintCols: string[]; hintLabel: string }) {
  const [vals, setVals] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);
  const k = (r: string, c: string) => `${r}:${c}`;
  const total = rows.length * cols.length;
  const correct = rows.reduce((s, r) => s + cols.filter((c) => parseIntSafe(vals[k(r.id, c.key)] ?? "") === r.ans[c.key]).length, 0);

  const fillHint = () => {
    const nv = { ...vals };
    rows.forEach((r) => hintCols.forEach((c) => (nv[k(r.id, c)] = String(r.ans[c]))));
    setVals(nv);
  };
  const fillAll = () => {
    const nv: Record<string, string> = {};
    rows.forEach((r) => cols.forEach((c) => (nv[k(r.id, c.key)] = String(r.ans[c.key]))));
    setVals(nv);
    setChecked(true);
  };

  return (
    <div>
      <div className="thin-scroll overflow-x-auto rounded-3xl ring-1 ring-leaf-200">
        <table className="w-full min-w-[560px] border-collapse bg-white text-center">
          <thead>
            <tr className="bg-gradient-to-b from-leaf-100 to-leaf-50 text-[13px] text-leaf-800">
              <th className="px-3 py-3 text-start font-bold">العنصر</th>
              {cols.map((c) => (
                <th key={c.key} className={cn("px-2 py-3 font-bold", c.tone)}>
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-t border-leaf-100">
                <td className="px-3 py-2.5 text-start">{r.head}</td>
                {cols.map((c) => {
                  const v = vals[k(r.id, c.key)] ?? "";
                  const ok = parseIntSafe(v) === r.ans[c.key];
                  const state = !checked ? "idle" : v.trim() === "" ? "empty" : ok ? "ok" : "bad";
                  return (
                    <td key={c.key} className="px-1.5 py-2">
                      <input
                        dir="ltr"
                        inputMode="numeric"
                        value={v}
                        onChange={(e) => setVals((o) => ({ ...o, [k(r.id, c.key)]: e.target.value }))}
                        aria-label={`${c.label}`}
                        className={cn(
                          "kx h-11 w-16 rounded-xl border-2 bg-white text-center text-xl outline-none transition focus:border-leaf-500",
                          state === "idle" && "border-leaf-200",
                          state === "empty" && "border-gold-300 bg-gold-50",
                          state === "ok" && "border-leaf-500 bg-leaf-100 text-leaf-800",
                          state === "bad" && "shake border-coral-500 bg-coral-50 text-coral-600",
                        )}
                      />
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <Btn onClick={() => setChecked(true)}>
          <Check size={17} /> تحقّق
        </Btn>
        <Btn variant="soft" onClick={fillHint}>
          <Lightbulb size={16} /> <R>{hintLabel}</R>
        </Btn>
        <Btn variant="outline" onClick={fillAll}>
          <Eye size={16} /> أظهر الحل
        </Btn>
        <Btn
          variant="ghost"
          onClick={() => {
            setVals({});
            setChecked(false);
          }}
        >
          <RotateCcw size={15} /> مسح
        </Btn>
        {checked && (
          <span className={cn("pop-in ms-auto rounded-full px-4 py-1.5 text-sm font-bold", correct === total ? "bg-leaf-600 text-white" : "bg-gold-100 text-gold-700")}>
            {correct === total ? "ممتاز! كل الخانات صحيحة ✔" : <>صحيح <span className="kx">{correct}</span> من <span className="kx">{total}</span></>}
          </span>
        )}
      </div>
    </div>
  );
}

const SymHead = ({ a, z, s, name }: { a: number; z: number; s: string; name: string }) => (
  <div className="flex items-center gap-2.5">
    <span className="text-2xl text-leaf-900">
      <Tex>{symTex(a, z, s)}</Tex>
    </span>
    <span className="hidden text-xs text-leaf-700 sm:inline">{name}</span>
  </div>
);

const P127_COLS: Col[] = [
  { key: "p", label: "عدد البروتونات", tone: "text-coral-600" },
  { key: "a", label: "مجموع البروتونات والنيوترونات", tone: "text-leaf-800" },
  { key: "n", label: "عدد النيوترونات", tone: "text-slate-600" },
  { key: "e", label: "عدد الإلكترونات", tone: "text-sky-600" },
];
const P127_ROWS: Row[] = [
  { id: "H", head: <Mini p={1} n={0} name="الهيدروجين" />, ans: { p: 1, a: 1, n: 0, e: 1 } },
  { id: "Li", head: <Mini p={3} n={4} name="الليثيوم" />, ans: { p: 3, a: 7, n: 4, e: 3 } },
  { id: "C", head: <Mini p={6} n={6} name="الكربون" />, ans: { p: 6, a: 12, n: 6, e: 6 } },
];
function Mini({ p, n, name }: { p: number; n: number; name: string }) {
  return (
    <div className="flex items-center gap-2">
      <div className="w-16 shrink-0">
        <AtomViz protons={p} neutrons={n} animate={false} />
      </div>
      <span className="text-sm font-bold text-leaf-900">{name}</span>
    </div>
  );
}

const P129_COLS: Col[] = [
  { key: "z", label: "العدد الذري", tone: "text-coral-600" },
  { key: "p", label: "عدد البروتونات", tone: "text-coral-600" },
  { key: "n", label: "عدد النيوترونات", tone: "text-slate-600" },
  { key: "e", label: "عدد الإلكترونات", tone: "text-sky-600" },
  { key: "a", label: "العدد الكلي", tone: "text-leaf-800" },
];
const P129_ROWS: Row[] = [
  { id: "Al", head: <SymHead a={27} z={13} s="Al" name="ألمنيوم" />, ans: { z: 13, p: 13, n: 14, e: 13, a: 27 } },
  { id: "N", head: <SymHead a={14} z={7} s="N" name="آزوت" />, ans: { z: 7, p: 7, n: 7, e: 7, a: 14 } },
  { id: "Cl", head: <SymHead a={37} z={17} s="Cl" name="كلور" />, ans: { z: 17, p: 17, n: 20, e: 17, a: 37 } },
  { id: "S", head: <SymHead a={32} z={16} s="S" name="كبريت" />, ans: { z: 16, p: 16, n: 16, e: 16, a: 32 } },
  { id: "K", head: <SymHead a={39} z={19} s="K" name="بوتاسيوم" />, ans: { z: 19, p: 19, n: 20, e: 19, a: 39 } },
];

/* ───────── أسئلة ص 130 ───────── */

function Verdict({ ok, children }: { ok: boolean; children: ReactNode }) {
  return (
    <div className={cn("pop-in mt-2 flex items-start gap-2 rounded-xl px-3 py-2 text-sm leading-7", ok ? "bg-leaf-100 text-leaf-900" : "bg-coral-50 text-[#7a2a1f]")}>
      {ok ? <Check size={16} className="mt-1 shrink-0 text-leaf-600" /> : <X size={16} className="mt-1 shrink-0 text-coral-600" />}
      <div>{children}</div>
    </div>
  );
}

const PARTICLES = ["البروتونات", "النيوترونات", "الإلكترونات"];
const selectCls = (s: boolean | null) =>
  cn(
    "mx-1 rounded-xl border-2 bg-white px-2.5 py-1 text-[15px] font-semibold outline-none focus:border-leaf-500",
    s === null ? "border-leaf-200" : s ? "border-leaf-500 bg-leaf-50" : "border-coral-500 bg-coral-50",
  );

function Complete() {
  const [a1, setA1] = useState(["", ""]);
  const [a2, setA2] = useState("");
  const [a3, setA3] = useState(["", "", ""]);
  const [c1, setC1] = useState(false);
  const [c2, setC2] = useState(false);
  const [c3, setC3] = useState(false);
  const ok1 = [...a1].sort().join() === ["البروتونات", "النيوترونات"].sort().join();
  const ok2 = a2 === "سالبة";
  const nums = [26, 26, 30];
  const ok3 = a3.every((v, i) => parseIntSafe(v) === nums[i]);

  const numInput = (i: number) => (
    <input
      dir="ltr"
      inputMode="numeric"
      value={a3[i]}
      onChange={(e) => setA3((o) => o.map((x, k) => (k === i ? e.target.value : x)))}
      className={cn(
        "kx mx-1 h-10 w-16 rounded-xl border-2 bg-white text-center text-lg outline-none focus:border-leaf-500",
        !c3 ? "border-leaf-200" : parseIntSafe(a3[i]) === nums[i] ? "border-leaf-500 bg-leaf-50" : "border-coral-500 bg-coral-50",
      )}
    />
  );

  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-white p-4 ring-1 ring-leaf-200">
        <p className="leading-[3]">
          <b className="kx ml-2">1.</b>تحتوي نواة الذرّة على نوعين من الجسيمات هما
          {[0, 1].map((i) => (
            <select key={i} value={a1[i]} onChange={(e) => setA1((o) => o.map((x, k) => (k === i ? e.target.value : x)))} className={selectCls(c1 ? ok1 : null)}>
              <option value="">اختر…</option>
              {PARTICLES.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
          ))}
          .
        </p>
        <Btn size="sm" variant="soft" onClick={() => setC1(true)}>تحقّق</Btn>
        {c1 && <Verdict ok={ok1}>{ok1 ? "صحيح: النواة فيها البروتونات والنيوترونات." : "الإلكترونات ليست داخل النواة؛ النواة فيها البروتونات والنيوترونات."}</Verdict>}
      </div>

      <div className="rounded-2xl bg-white p-4 ring-1 ring-leaf-200">
        <p className="leading-[3]">
          <b className="kx ml-2">2.</b>الإلكترونات تحمل شحنة كهربائية
          <select value={a2} onChange={(e) => setA2(e.target.value)} className={selectCls(c2 ? ok2 : null)}>
            <option value="">اختر…</option>
            <option>موجبة</option>
            <option>سالبة</option>
            <option>معتدلة</option>
          </select>
          .
        </p>
        <Btn size="sm" variant="soft" onClick={() => setC2(true)}>تحقّق</Btn>
        {c2 && <Verdict ok={ok2}>{ok2 ? "صحيح: شحنة الإلكترون سالبة." : "الإلكترونات سالبة الشحنة، والبروتونات موجبة، والنيوترونات معتدلة."}</Verdict>}
      </div>

      <div className="rounded-2xl bg-white p-4 ring-1 ring-leaf-200">
        <p className="leading-[3]">
          <b className="kx ml-2">3.</b>يرمز لذرّة عنصر الحديد <Tex>{symTex(56, 26, "Fe")}</Tex>، فإنّ عدد إلكتروناتها {numInput(0)} وعدد بروتوناتها {numInput(1)} وعدد نيوتروناتها {numInput(2)}.
        </p>
        <Btn size="sm" variant="soft" onClick={() => setC3(true)}>تحقّق</Btn>
        {c3 && (
          <Verdict ok={ok3}>
            <R>{ok3 ? "صحيح: الإلكترونات 26 والبروتونات 26 والنيوترونات $56-26=30$." : "الإلكترونات = البروتونات = العدد الذري 26، والنيوترونات $=56-26=30$."}</R>
          </Verdict>
        )}
      </div>
    </div>
  );
}

const TF: { t: string; a: boolean; why: string }[] = [
  { t: "عدد الإلكترونات في الذرّة المتعادلة كهربائياً يساوي عدد النيوترونات.", a: false, why: "الصحيح أنه يساوي عدد البروتونات." },
  { t: "تدور الإلكترونات حول النواة.", a: true, why: "الإلكترونات تسبح في الفراغ حول النواة." },
  { t: "العدد الكلي يمثّل مجموع عدد البروتونات والإلكترونات في الذرّة.", a: false, why: "الصحيح أنه مجموع البروتونات والنيوترونات في النواة." },
  { t: "العدد الذري يمثّل عدد الإلكترونات في الذرّة.", a: true, why: "وذلك في الذرّة المتعادلة؛ والعدد الذري في تعريفه عدد البروتونات." },
];

function TrueFalse() {
  const [ans, setAns] = useState<(boolean | null)[]>([null, null, null, null]);
  return (
    <div className="space-y-3">
      {TF.map((x, i) => {
        const a = ans[i];
        return (
          <div key={i} className="rounded-2xl bg-white p-4 ring-1 ring-leaf-200">
            <p className="mb-3 font-medium leading-8 text-leaf-950">
              <b className="kx ml-2">{i + 1}.</b>
              <R>{x.t}</R>
            </p>
            <div className="flex gap-2">
              {[true, false].map((v) => (
                <button
                  key={String(v)}
                  disabled={a !== null}
                  onClick={() => setAns((o) => o.map((y, k) => (k === i ? v : y)))}
                  className={cn(
                    "rounded-xl border-2 px-6 py-1.5 font-bold transition active:scale-95",
                    a === null && "border-leaf-200 text-leaf-800 hover:border-leaf-500 hover:bg-leaf-50",
                    a === v && (v === x.a ? "border-leaf-600 bg-leaf-100 text-leaf-800" : "border-coral-500 bg-coral-50 text-coral-600"),
                    a !== null && a !== v && "border-leaf-100 opacity-45",
                  )}
                >
                  {v ? "صواب" : "خطأ"}
                </button>
              ))}
              {a !== null && (
                <button onClick={() => setAns((o) => o.map((y, k) => (k === i ? null : y)))} className="ms-auto text-sm font-semibold text-leaf-600 underline underline-offset-4">
                  <RotateCcw size={13} className="me-1 inline" /> إعادة
                </button>
              )}
            </div>
            {a !== null && (
              <Verdict ok={a === x.a}>
                <b>{x.a ? "العبارة صحيحة. " : "العبارة خاطئة. "}</b>
                <R>{x.why}</R>
              </Verdict>
            )}
          </div>
        );
      })}
    </div>
  );
}

type Sub = "p127" | "p129" | "p130" | "quiz";

export default function PracticeTab({ onQuizScore, quizBest }: TabProps) {
  const [sub, setSub] = useState<Sub>("p127");
  return (
    <div className="space-y-6">
      <TabIntro
        icon={ClipboardCheck}
        step="الفكرة 9"
        title="تدريب واختبار"
        page="127 – 130"
        lead="أكمل جداول الكتاب وأجب عن أسئلته بصورتها التفاعلية، ثم اختبر نفسك في اختبار نهائي من عشرة أسئلة بثلاثة مستويات، مع تفسير كل إجابة بعد التسليم."
      />

      <div className="flex flex-wrap items-center gap-3">
        <Segmented<Sub>
          value={sub}
          onChange={setSub}
          options={[
            { value: "p127", label: "جدول ص 127", icon: Table2 },
            { value: "p129", label: "جدول ص 129", icon: Table2 },
            { value: "p130", label: "أسئلة ص 130", icon: FileQuestion },
            { value: "quiz", label: "الاختبار النهائي", icon: Trophy },
          ]}
        />
        {quizBest !== null && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-100 px-3.5 py-1 text-sm font-bold text-gold-700">
            <Trophy size={14} /> أفضل نتيجة: <span className="kx">{quizBest}/10</span>
          </span>
        )}
      </div>

      <div key={sub} className="fade-up space-y-5">
        {sub === "p127" && (
          <Panel title="جدول الصفحة 127 — أكمله بنفسك" icon={Table2}>
            <p className="mb-4 text-[15px] leading-8">استعن بالرسم الذي في كل صف، وأكمل الجدول بالأعداد المناسبة. سيتحقّق النظام من إجابتك ويعرض لك التصحيح.</p>
            <FillTable cols={P127_COLS} rows={P127_ROWS} hintCols={["p"]} hintLabel="تلميح: اكتب البروتونات" />
            <Callout kind="tip" className="mt-4">
              <R>العدد الكلي = البروتونات + النيوترونات، والإلكترونات = البروتونات. وانتبه: الهيدروجين في الرسم بلا نيوترون.</R>
            </Callout>
          </Panel>
        )}

        {sub === "p129" && (
          <Panel title="جدول الصفحة 129 — الأعداد المطلوبة" icon={Table2}>
            <p className="mb-4 text-[15px] leading-8">اقرأ كل رمز (العدد الكلي أعلى، والعدد الذري أسفل) ثم أكمل بقية الأعداد.</p>
            <FillTable cols={P129_COLS} rows={P129_ROWS} hintCols={["z", "a"]} hintLabel="تلميح: اقرأ $Z$ و$A$ من الرمز" />
          </Panel>
        )}

        {sub === "p130" && (
          <>
            <Panel title="السؤال الثاني: أكمل" icon={FileQuestion}>
              <Complete />
            </Panel>
            <Panel title="السؤال الثالث: صواب أم خطأ؟" icon={FileQuestion}>
              <TrueFalse />
            </Panel>
          </>
        )}

        {sub === "quiz" && <QuizTab onScore={onQuizScore} />}
      </div>
    </div>
  );
}
