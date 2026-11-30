/**
 * محتوى المنصة — بيانات ثابتة داخل الكود.
 *
 * لا قاعدة بيانات، لا طلبات شبكة، لا API: كل ما هنا يُبنى وقت الـ build
 * داخل ملفات HTML، لذلك يعمل الموقع على GitHub Pages بلا خادم.
 *
 * لإضافة صف / مادة / مخبر: عدّل المصفوفات أدناه ثم ارفع التغيير إلى main.
 */

export type Grade = {
  id: number;
  slug: string;
  title: string;
  ordinal: string;
  number: number;
  sortOrder: number;
};

export type Subject = {
  id: number;
  gradeId: number;
  slug: string;
  title: string;
  description: string;
  sortOrder: number;
};

export type LabStatus = "ready" | "soon";

export type Lab = {
  id: number;
  subjectId: number;
  slug: string;
  title: string;
  description: string;
  status: LabStatus;
  sortOrder: number;
  unit: number;
};

export type SubjectWithCounts = Subject & {
  readyCount: number;
  totalCount: number;
};

/* ------------------------------------------------------------------ */
/* 1) الصفوف                                                          */
/* ------------------------------------------------------------------ */

const GRADE_SEED = [
  { slug: "grade-7", title: "الصف السابع", ordinal: "السابع", number: 7 },
  { slug: "grade-8", title: "الصف الثامن", ordinal: "الثامن", number: 8 },
  { slug: "grade-9", title: "الصف التاسع", ordinal: "التاسع", number: 9 },
] as const;

/* ------------------------------------------------------------------ */
/* 2) المواد المتاحة في كل صف                                          */
/* ------------------------------------------------------------------ */

const SUBJECT_SEED = [
  {
    slug: "physics",
    title: "الفيزياء",
    description: "حركة، قوى، طاقة وكهرباء... تجارب تراها بعينك وتلمسها بيدك.",
  },
  {
    slug: "chemistry",
    title: "الكيمياء",
    description: "مواد، تفاعلات ومحاليل... اكتشف كيف يتغيّر العالم من حولك.",
  },
] as const;

/* ------------------------------------------------------------------ */
/* 3) المخابر المتاحة في كل مادة                                       */
/*    status: "ready" = يفتح ويُعرض،  "soon" = بطاقة «قريباً»           */
/* ------------------------------------------------------------------ */

const LAB_SEED: {
  slug: string;
  title: string;
  description: string;
  status: LabStatus;
}[] = [
  {
    slug: "lesson-1",
    title: "مخبر الدرس الأول",
    description: "قيد الإعداد — سيُضاف المخبر قريباً.",
    status: "soon",
  },
  {
    slug: "lesson-2",
    title: "مخبر الدرس الثاني",
    description: "قيد الإعداد — سيُضاف المخبر قريباً.",
    status: "soon",
  },
  {
    slug: "lesson-3",
    title: "مخبر الدرس الثالث",
    description: "قيد الإعداد — سيُضاف المخبر قريباً.",
    status: "soon",
  },
];

/* ------------------------------------------------------------------ */
/* بناء الفهرس الثابت (بمعرّفات ثابتة لا تتغيّر بين عمليات البناء)      */
/* ------------------------------------------------------------------ */

const GRADES: Grade[] = GRADE_SEED.map((g, i) => ({
  ...g,
  id: i + 1,
  sortOrder: i,
}));

const SUBJECTS: Subject[] = GRADES.flatMap((grade) =>
  SUBJECT_SEED.map((s, i) => ({
    ...s,
    id: grade.id * 100 + i + 1,
    gradeId: grade.id,
    sortOrder: i,
  })),
);

const LABS: Lab[] = SUBJECTS.flatMap((subject) =>
  LAB_SEED.map((l, i) => ({
    ...l,
    id: subject.id * 100 + i + 1,
    subjectId: subject.id,
    sortOrder: i,
    unit: 1,
  })),
);

// المخابر المفعّلة: مفتاح «الصف|المادة|الدرس» → بيانات البطاقة.
// مجلدات المخابر تبقى كما رُفعت بدون إعادة تسمية أو تعديل لمحتواها،
// ومصدر الـ iframe في صفحة المخبر يشير إلى /labs/<اسم المجلد>/index.html
const READY_LABS: Record<
  string,
  { title: string; description: string }
> = {
  // الصف السابع — الفيزياء — الدرس الثالث (7th-l3-lab)
  "grade-7|physics|lesson-3": {
    title: "القوى على حامل واحد",
    description:
      "مختبر تفاعلي: محصّلة قوتين على خط واحد، التوازن، الفعل وردّ الفعل والجمع الجبري — جرّب وشاهد بنفسك.",
  },
  // الصف الثامن — الكيمياء — الوحدة الأولى، الدرس الأول (8th-Chem-U1-L1-Lab)
  "grade-8|chemistry|lesson-1": {
    title: "الذرّة والعنصر",
    description:
      "مختبر تفاعلي: الإلكترون وطومسون، تجربة رذرفورد، نموذج بور، السويات الرئيسية والتوزيع الإلكتروني، العدد الذري والعنصر، قاعدة الثمانية والأيونات، تمثيل لويس والنظائر — مع اختبار شامل.",
  },
};

for (const lab of LABS) {
  const subject = SUBJECTS.find((s) => s.id === lab.subjectId)!;
  const grade = GRADES.find((g) => g.id === subject.gradeId)!;
  const ready = READY_LABS[`${grade.slug}|${subject.slug}|${lab.slug}`];
  if (ready) {
    lab.title = ready.title;
    lab.description = ready.description;
    lab.status = "ready";
  }
}

// مخبر الصف الثامن — الفيزياء — الوحدة الثانية، الدرس الثاني.
// نضيفه كمدخل مستقل حتى لا تختلط أرقام الدروس بين الوحدات.
const grade8Physics = SUBJECTS.find((s) =>
  s.gradeId === GRADES.find((g) => g.slug === "grade-8")!.id && s.slug === "physics",
)!;
LABS.push({
  id: grade8Physics.id * 100 + 1002,
  subjectId: grade8Physics.id,
  slug: "unit-2-lesson-2",
  title: "مخبر الدرس الثاني — الوحدة الثانية",
  description: "مخبر تفاعلي حول الكهرباء الساكنة والشحنات الكهربائية وطرق التكهرب وقانون كولوم والبرق.",
  status: "ready",
  sortOrder: 3,
  unit: 2,
});

/* ------------------------------------------------------------------ */
/* قراءة المحتوى                                                      */
/* ------------------------------------------------------------------ */

export function getGrades(): Grade[] {
  return [...GRADES].sort((a, b) => a.sortOrder - b.sortOrder);
}

export function getGrade(gradeSlug: string): Grade | undefined {
  return GRADES.find((g) => g.slug === gradeSlug);
}

export function getGradeWithSubjects(
  gradeSlug: string,
): { grade: Grade; subjects: SubjectWithCounts[] } | null {
  const grade = getGrade(gradeSlug);
  if (!grade) return null;

  const subjects = SUBJECTS.filter((s) => s.gradeId === grade.id)
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((s) => {
      const list = LABS.filter((l) => l.subjectId === s.id);
      return {
        ...s,
        totalCount: list.length,
        readyCount: list.filter((l) => l.status === "ready").length,
      };
    });

  return { grade, subjects };
}

export function getSubjectWithLabs(
  gradeSlug: string,
  subjectSlug: string,
): { grade: Grade; subject: Subject; labs: Lab[] } | null {
  const grade = getGrade(gradeSlug);
  if (!grade) return null;

  const subject = SUBJECTS.find(
    (s) => s.gradeId === grade.id && s.slug === subjectSlug,
  );
  if (!subject) return null;

  const labs = LABS.filter((l) => l.subjectId === subject.id).sort(
    (a, b) => a.sortOrder - b.sortOrder || a.id - b.id,
  );

  return { grade, subject, labs };
}

export function getLab(gradeSlug: string, subjectSlug: string, labSlug: string) {
  const data = getSubjectWithLabs(gradeSlug, subjectSlug);
  if (!data) return null;

  const lab = data.labs.find((l) => l.slug === labSlug);
  if (!lab) return null;

  return { ...data, lab };
}

/* ------------------------------------------------------------------ */
/* مسارات البناء الثابت (generateStaticParams)                         */
/* ------------------------------------------------------------------ */

export function getAllGradeParams() {
  return GRADES.map((g) => ({ grade: g.slug }));
}

export function getAllSubjectParams() {
  return SUBJECTS.map((s) => ({
    grade: GRADES.find((g) => g.id === s.gradeId)!.slug,
    subject: s.slug,
  }));
}

export function getAllLabParams() {
  return LABS.map((l) => {
    const subject = SUBJECTS.find((s) => s.id === l.subjectId)!;
    const grade = GRADES.find((g) => g.id === subject.gradeId)!;
    return { grade: grade.slug, subject: subject.slug, lab: l.slug };
  });
}
