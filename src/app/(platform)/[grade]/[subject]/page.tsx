import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { AtomIllustration, FlaskIllustration } from "@/components/Illustrations";
import { LabCard, PageHero } from "@/components/Cards";
import { getAllSubjectParams, getSubjectWithLabs } from "@/lib/data";

/** كل مسارات (صف/مادة) تُبنى مسبقاً كصفحات ثابتة. */
export function generateStaticParams() {
  return getAllSubjectParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ grade: string; subject: string }>;
}): Promise<Metadata> {
  const { grade: gradeSlug, subject: subjectSlug } = await params;
  const data = getSubjectWithLabs(gradeSlug, subjectSlug);
  if (!data) return {};
  return {
    title: `مخابر ${data.subject.title} — ${data.grade.title} | مخبرنا التفاعلي`,
    description: data.subject.description,
  };
}

export default async function SubjectPage({
  params,
}: {
  params: Promise<{ grade: string; subject: string }>;
}) {
  const { grade: gradeSlug, subject: subjectSlug } = await params;
  const data = getSubjectWithLabs(gradeSlug, subjectSlug);
  if (!data) notFound();
  const { grade, subject, labs } = data;
  const isPhysics = subject.slug === "physics";
  const units = Array.from(new Set(labs.map((lab) => lab.unit))).sort((a, b) => a - b);

  return (
    <main className="pb-4">
      <PageHero
        breadcrumb={[
          { label: "الرئيسية", href: "/" },
          { label: grade.title, href: `/${grade.slug}` },
          { label: subject.title },
        ]}
        eyebrow={`مخابر ${subject.title} — ${grade.title}`}
        title={`مخابر ${subject.title}`}
        text={subject.description}
        tint={
          isPhysics
            ? "from-teal-100/80 via-white to-emerald-50"
            : "from-lime-100/80 via-white to-emerald-50"
        }
        art={
          isPhysics ? (
            <AtomIllustration className="w-full" />
          ) : (
            <FlaskIllustration className="w-full" />
          )
        }
      />

      <section className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
        {labs.length === 0 ? (
          <div className="rounded-[2rem] border border-dashed border-emerald-700/30 bg-white/60 p-12 text-center text-emerald-900/70">
            لا توجد مخابر بعد — ستظهر هنا فور إضافتها.
          </div>
        ) : (
          <div className="space-y-10">
            {units.map((unit) => {
              const unitLabs = labs.filter((lab) => lab.unit === unit);
              return (
                <section key={unit} aria-labelledby={`unit-${unit}`}>
                  <h2 id={`unit-${unit}`} className="mb-5 text-2xl font-bold text-emerald-950">الوحدة {unit}</h2>
                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {unitLabs.map((lab, i) => (
                      <div key={lab.id} className="anim-fade-up" style={{ animationDelay: `${i * 0.1}s` }}>
                        <LabCard
                          href={`/${grade.slug}/${subject.slug}/${lab.slug}`}
                          lab={lab}
                          index={i}
                          subjectSlug={subject.slug}
                        />
                      </div>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
