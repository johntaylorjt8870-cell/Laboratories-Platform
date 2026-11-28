import Link from "next/link";
import type { ReactNode } from "react";
import {
  AtomIllustration,
  CradleIllustration,
  FlaskIllustration,
  TestTubesIllustration,
} from "./Illustrations";
import { Num, Tex } from "./Tex";

/* ---------- عناصر مساعدة ---------- */

/** سهم يشير لليسار = اتجاه التقدّم في الواجهة العربية */
export function ArrowLeft({ className = "size-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M19 12H5M11 6l-6 6 6 6" />
    </svg>
  );
}

export function Breadcrumb({
  items,
}: {
  items: { label: string; href?: string }[];
}) {
  return (
    <nav aria-label="مسار التنقل" className="mb-6">
      <ol className="flex flex-wrap items-center gap-2 text-sm">
        {items.map((it, i) => (
          <li key={it.label} className="flex items-center gap-2">
            {i > 0 && (
              <svg viewBox="0 0 24 24" className="size-4 text-emerald-700/50" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M15 6l-6 6 6 6" />
              </svg>
            )}
            {it.href ? (
              <Link href={it.href} className="rounded-full bg-white/70 px-3 py-1 font-medium text-emerald-800 ring-1 ring-emerald-900/10 transition hover:bg-emerald-100">
                {it.label}
              </Link>
            ) : (
              <span className="rounded-full bg-emerald-900 px-3 py-1 font-semibold text-white">{it.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHero({
  breadcrumb,
  eyebrow,
  title,
  text,
  art,
  tint = "from-emerald-100/80 via-white to-lime-50",
}: {
  breadcrumb: { label: string; href?: string }[];
  eyebrow: string;
  title: ReactNode;
  text: string;
  art: ReactNode;
  tint?: string;
}) {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-8 sm:px-6">
      <Breadcrumb items={breadcrumb} />
      <div
        className={`relative overflow-hidden rounded-[2.2rem] border border-emerald-900/10 bg-gradient-to-br ${tint} p-7 shadow-[0_30px_60px_-30px_rgba(6,78,59,0.35)] sm:p-10`}
      >
        <div className="pointer-events-none absolute -left-16 -top-16 size-64 rounded-full bg-emerald-300/30 blur-3xl" />
        <div className="relative flex flex-col items-center gap-6 md:flex-row md:justify-between">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-900/90 px-3.5 py-1 text-xs font-medium text-emerald-50">
              <span className="anim-blink size-1.5 rounded-full bg-lime-300" />
              {eyebrow}
            </span>
            <h1 className="mt-4 text-4xl font-bold leading-tight text-emerald-950 sm:text-5xl">{title}</h1>
            <p className="mt-4 text-base leading-8 text-emerald-900/75">{text}</p>
          </div>
          <div className="anim-float w-48 shrink-0 sm:w-60">{art}</div>
        </div>
      </div>
    </section>
  );
}

/* ---------- بطاقة الصف ---------- */

const GRADE_THEME = [
  {
    card: "from-emerald-50 via-white to-emerald-100/70 hover:shadow-emerald-700/25",
    num: "text-emerald-600/15",
    badge: "bg-emerald-600",
    chip: "text-emerald-800 bg-emerald-100/80 ring-emerald-600/20",
    formula: "v=\\dfrac{d}{t}",
    art: <CradleIllustration className="w-full" />,
  },
  {
    card: "from-teal-50 via-white to-teal-100/70 hover:shadow-teal-700/25",
    num: "text-teal-600/15",
    badge: "bg-teal-600",
    chip: "text-teal-800 bg-teal-100/80 ring-teal-600/20",
    formula: "F=m\\,a",
    art: <TestTubesIllustration className="w-full" />,
  },
  {
    card: "from-lime-50 via-white to-lime-100/70 hover:shadow-lime-700/25",
    num: "text-lime-600/20",
    badge: "bg-lime-600",
    chip: "text-lime-900 bg-lime-100/80 ring-lime-600/25",
    formula: "V=I\\,R",
    art: <AtomIllustration className="w-full" />,
  },
];

export function GradeCard({
  grade,
  index,
}: {
  grade: { slug: string; ordinal: string; number: number };
  index: number;
}) {
  const t = GRADE_THEME[index % GRADE_THEME.length];
  return (
    <Link
      href={`/${grade.slug}`}
      className={`group relative flex min-h-[21rem] flex-col justify-between overflow-hidden rounded-[2.2rem] border border-emerald-900/10 bg-gradient-to-br ${t.card} p-7 shadow-[0_20px_45px_-25px_rgba(6,78,59,0.4)] transition duration-300 hover:-translate-y-2 hover:shadow-2xl`}
    >
      {/* الرقم الكبير الزخرفي */}
      <span className={`pointer-events-none absolute -bottom-10 left-3 select-none text-[11rem] font-bold leading-none ${t.num}`}>
        <Num value={grade.number} />
      </span>
      <div className="absolute bottom-4 left-4 w-36 transition duration-500 group-hover:scale-110 group-hover:-rotate-3 sm:w-40">
        {t.art}
      </div>

      <div className="relative">
        <span className={`inline-flex items-center gap-2 rounded-full ${t.badge} px-3.5 py-1 text-xs font-semibold text-white shadow`}>
          الصف
          <Num value={grade.number} />
        </span>
        <h3 className="mt-4 text-4xl font-bold text-emerald-950">{grade.ordinal}</h3>
        <div className="mt-4 flex flex-wrap gap-2">
          <span className={`rounded-full px-3 py-1 text-sm font-medium ring-1 ${t.chip}`}>⚛ الفيزياء</span>
          <span className={`rounded-full px-3 py-1 text-sm font-medium ring-1 ${t.chip}`}>⚗ الكيمياء</span>
        </div>
        <div className={`mt-4 inline-block rounded-xl px-3 py-1 text-lg ring-1 ${t.chip}`}>
          <Tex tex={t.formula} />
        </div>
      </div>

      <span className="relative mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-emerald-950 px-5 py-2.5 text-sm font-semibold text-white transition group-hover:gap-4 group-hover:bg-emerald-800">
        ادخل إلى الصف
        <ArrowLeft />
      </span>
    </Link>
  );
}

/* ---------- بطاقة المادة ---------- */

const SUBJECT_THEME: Record<
  string,
  {
    card: string;
    tag: string;
    chip: string;
    formula: string;
    icon: string;
    art: ReactNode;
  }
> = {
  physics: {
    card: "from-teal-100/80 via-white to-emerald-50",
    tag: "bg-teal-700",
    chip: "bg-teal-100 text-teal-900 ring-teal-700/20",
    formula: "E=mc^2",
    icon: "⚛",
    art: <AtomIllustration className="w-full" />,
  },
  chemistry: {
    card: "from-lime-100/80 via-white to-emerald-50",
    tag: "bg-lime-700",
    chip: "bg-lime-100 text-lime-900 ring-lime-700/25",
    formula: "2H_2+O_2\\rightarrow 2H_2O",
    icon: "⚗",
    art: <FlaskIllustration className="w-full" />,
  },
};

export function SubjectCard({
  href,
  subject,
}: {
  href: string;
  subject: {
    slug: string;
    title: string;
    description: string;
    readyCount: number;
    totalCount: number;
  };
}) {
  const t = SUBJECT_THEME[subject.slug] ?? SUBJECT_THEME.physics;
  return (
    <Link
      href={href}
      className={`group relative flex min-h-[22rem] flex-col justify-between overflow-hidden rounded-[2.2rem] border border-emerald-900/10 bg-gradient-to-br ${t.card} p-8 shadow-[0_20px_45px_-25px_rgba(6,78,59,0.4)] transition duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-emerald-800/20`}
    >
      <div className="pointer-events-none absolute inset-0 opacity-60 [background-image:radial-gradient(circle_at_1px_1px,rgba(6,95,70,0.18)_1px,transparent_0)] [background-size:20px_20px] [mask-image:linear-gradient(to_left,black,transparent_65%)]" />
      <div className="absolute -bottom-4 left-2 w-52 transition duration-500 group-hover:scale-105 group-hover:rotate-2 sm:w-60">
        {t.art}
      </div>

      <div className="relative max-w-[16rem] sm:max-w-sm">
        <span className={`inline-flex items-center gap-2 rounded-2xl ${t.tag} px-4 py-1.5 text-sm font-semibold text-white shadow`}>
          <span className="text-base">{t.icon}</span>
          مادة
        </span>
        <h3 className="mt-4 text-5xl font-bold text-emerald-950">{subject.title}</h3>
        <p className="mt-3 text-sm leading-7 text-emerald-900/75">{subject.description}</p>
        <div className={`mt-4 inline-block rounded-xl px-3 py-1.5 text-lg ring-1 ${t.chip}`}>
          <Tex tex={t.formula} />
        </div>
      </div>

      <div className="relative mt-6 flex flex-wrap items-center gap-3">
        <span className="inline-flex items-center gap-2 rounded-full bg-emerald-950 px-5 py-2.5 text-sm font-semibold text-white transition group-hover:gap-4 group-hover:bg-emerald-800">
          افتح المخابر
          <ArrowLeft />
        </span>
        <span className={`rounded-full px-3 py-1.5 text-xs font-medium ring-1 ${t.chip}`}>
          {subject.readyCount > 0 ? (
            <>
              <Num value={subject.readyCount} /> مخابر جاهزة
            </>
          ) : (
            "المخابر قيد الإعداد"
          )}
        </span>
      </div>
    </Link>
  );
}

/* ---------- بطاقة المخبر ---------- */

export function LabCard({
  href,
  lab,
  index,
  subjectSlug,
}: {
  href: string;
  lab: { slug: string; title: string; description: string; status: string };
  index: number;
  subjectSlug: string;
}) {
  const ready = lab.status === "ready";
  const isPhysics = subjectSlug === "physics";
  const accent = isPhysics
    ? { bar: "from-teal-500 to-emerald-400", num: "bg-teal-700", ring: "ring-teal-700/20" }
    : { bar: "from-lime-500 to-emerald-400", num: "bg-lime-700", ring: "ring-lime-700/20" };

  const body = (
    <>
      <div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-l ${accent.bar}`} />
      <div className="pointer-events-none absolute -left-8 -top-8 size-32 rounded-full bg-emerald-200/40 blur-2xl transition group-hover:bg-lime-200/70" />
      <div className="relative flex items-start justify-between gap-3">
        <span className={`grid size-14 place-items-center rounded-2xl ${accent.num} text-2xl font-semibold text-white shadow-lg transition group-hover:rotate-6`}>
          <Num value={index + 1} />
        </span>
        <span
          className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ring-1 ${
            ready ? "bg-emerald-100 text-emerald-800 ring-emerald-600/30" : "bg-amber-50 text-amber-800 ring-amber-500/30"
          }`}
        >
          <span className={`size-1.5 rounded-full ${ready ? "bg-emerald-500" : "anim-blink bg-amber-500"}`} />
          {ready ? "جاهز للتجربة" : "قريباً"}
        </span>
      </div>

      <div className="relative mt-5 flex items-end justify-between gap-3">
        <div>
          <h3 className="text-xl font-bold text-emerald-950">{lab.title}</h3>
          <p className="mt-2 text-sm leading-7 text-emerald-900/65">{lab.description}</p>
        </div>
        <div className="w-16 shrink-0 opacity-90 transition duration-500 group-hover:scale-110 group-hover:-rotate-6">
          {isPhysics ? <AtomIllustration className="w-full" /> : <FlaskIllustration className="w-full" />}
        </div>
      </div>

      <div className={`relative mt-5 inline-flex items-center gap-2 text-sm font-semibold ${ready ? "text-emerald-800" : "text-emerald-900/50"}`}>
        {ready ? (
          <>
            ابدأ المخبر
            <ArrowLeft className="size-4 transition group-hover:-translate-x-1" />
          </>
        ) : (
          "سيتم إضافته قريباً"
        )}
      </div>
    </>
  );

  const cls = `group relative block overflow-hidden rounded-[1.8rem] border border-emerald-900/10 bg-white/85 p-6 pt-7 shadow-[0_16px_36px_-22px_rgba(6,78,59,0.45)] ring-1 ${accent.ring} backdrop-blur transition duration-300`;

  return ready ? (
    <Link href={href} className={`${cls} hover:-translate-y-1.5 hover:shadow-xl`}>
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
  );
}
