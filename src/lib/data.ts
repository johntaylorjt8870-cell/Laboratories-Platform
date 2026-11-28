import { and, asc, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { grades, labs, subjects } from "@/db/schema";
import { GRADE_SEED, LAB_PLACEHOLDERS, SUBJECT_SEED } from "@/db/seed-data";

let seedPromise: Promise<void> | null = null;

/** تهيئة أولية لمرة واحدة: الصفوف والمواد وبطاقات المخابر الفارغة (تصميم فقط). */
async function runSeed() {
  const [{ count }] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(grades);
  if (count > 0) return;

  const insertedGrades = await db
    .insert(grades)
    .values(GRADE_SEED.map((g, i) => ({ ...g, sortOrder: i })))
    .onConflictDoNothing()
    .returning();

  for (const g of insertedGrades) {
    const insertedSubjects = await db
      .insert(subjects)
      .values(
        SUBJECT_SEED.map((s, i) => ({ ...s, gradeId: g.id, sortOrder: i })),
      )
      .onConflictDoNothing()
      .returning();

    for (const s of insertedSubjects) {
      await db
        .insert(labs)
        .values(
          LAB_PLACEHOLDERS.map((l, i) => ({
            ...l,
            subjectId: s.id,
            status: "soon",
            description: "قيد الإعداد — سيُضاف المخبر قريباً.",
            sortOrder: i,
          })),
        )
        .onConflictDoNothing();
    }
  }
}

export function ensureSeed() {
  if (!seedPromise) {
    seedPromise = runSeed().catch((err) => {
      seedPromise = null;
      throw err;
    });
  }
  return seedPromise;
}

export async function getGrades() {
  await ensureSeed();
  return db.select().from(grades).orderBy(asc(grades.sortOrder));
}

export async function getGradeWithSubjects(gradeSlug: string) {
  await ensureSeed();
  const [grade] = await db
    .select()
    .from(grades)
    .where(eq(grades.slug, gradeSlug))
    .limit(1);
  if (!grade) return null;

  const rows = await db
    .select({
      id: subjects.id,
      slug: subjects.slug,
      title: subjects.title,
      description: subjects.description,
      readyCount: sql<number>`(select count(*)::int from ${labs} where ${labs.subjectId} = ${subjects.id} and ${labs.status} = 'ready')`,
      totalCount: sql<number>`(select count(*)::int from ${labs} where ${labs.subjectId} = ${subjects.id})`,
    })
    .from(subjects)
    .where(eq(subjects.gradeId, grade.id))
    .orderBy(asc(subjects.sortOrder));

  return { grade, subjects: rows };
}

export async function getSubjectWithLabs(
  gradeSlug: string,
  subjectSlug: string,
) {
  await ensureSeed();
  const [grade] = await db
    .select()
    .from(grades)
    .where(eq(grades.slug, gradeSlug))
    .limit(1);
  if (!grade) return null;

  const [subject] = await db
    .select()
    .from(subjects)
    .where(and(eq(subjects.gradeId, grade.id), eq(subjects.slug, subjectSlug)))
    .limit(1);
  if (!subject) return null;

  const labList = await db
    .select()
    .from(labs)
    .where(eq(labs.subjectId, subject.id))
    .orderBy(asc(labs.sortOrder), asc(labs.id));

  return { grade, subject, labs: labList };
}

export async function getLab(
  gradeSlug: string,
  subjectSlug: string,
  labSlug: string,
) {
  const data = await getSubjectWithLabs(gradeSlug, subjectSlug);
  if (!data) return null;
  const lab = data.labs.find((l) => l.slug === labSlug);
  if (!lab) return null;
  return { ...data, lab };
}
