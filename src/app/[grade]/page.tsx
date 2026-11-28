import { notFound } from "next/navigation";
import { CradleIllustration } from "@/components/Illustrations";
import { PageHero, SubjectCard } from "@/components/Cards";
import { Num } from "@/components/Tex";
import { getGradeWithSubjects } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function GradePage({
  params,
}: {
  params: Promise<{ grade: string }>;
}) {
  const { grade: gradeSlug } = await params;
  const data = await getGradeWithSubjects(gradeSlug);
  if (!data) notFound();
  const { grade, subjects } = data;

  return (
    <main className="pb-4">
      <PageHero
        breadcrumb={[{ label: "الرئيسية", href: "/" }, { label: grade.title }]}
        eyebrow="اختر المادة"
        title={
          <>
            {grade.title} <Num value={grade.number} className="text-emerald-600/60" />
          </>
        }
        text="اختر المادة التي تريد دخول مخابرها: الفيزياء أو الكيمياء."
        art={<CradleIllustration className="w-full" />}
      />
      <section className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
        <div className="grid gap-6 md:grid-cols-2">
          {subjects.map((s, i) => (
            <div key={s.id} className="anim-fade-up" style={{ animationDelay: `${i * 0.12}s` }}>
              <SubjectCard href={`/${grade.slug}/${s.slug}`} subject={s} />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
