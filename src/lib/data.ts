/**
 * محتوى المنصة — بيانات ثابتة داخل الكود.
 *
 * لا قاعدة بيانات، لا طلبات شبكة، لا API: كل ما هنا يُبنى وقت الـ build
 * داخل ملفات HTML، لذلك يعمل الموقع على GitHub Pages بلا خادم.
 *
 * لإضافة صف / مادة: عدّل المصفوفات أدناه ثم ارفع التغيير إلى main.
 * لإضافة مخبر: ضَع مجلد المخبر في جذر المستودع، ثم أضفه إلى READY_LABS
 * (أو EXTRA_LABS) مع اسم المجلد — يُبنى ويُعرض بملء الشاشة تلقائياً.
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
  /**
   * اسم مجلد المخبر المبني داخل public/labs/ (مثل "7th-l3-lab").
   * null = المخبر غير جاهز بعد، فتُعرض بطاقة «قريباً» بدل المسرح.
   */
  folder: string | null;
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
    folder: null,
  })),
);

/* ------------------------------------------------------------------ */
/* 4) المخابر الجاهزة — السجلّ الوحيد للمخابر في المنصة                 */
/*                                                                    */
/*    المفتاح: «الصف|المادة|الدرس»                                     */
/*    folder: اسم مجلد المخبر في جذر المستودع (يُبنى بـ Vite إلى ملف   */
/*            واحد public/labs/<folder>/index.html ثم يُعرض بملء       */
/*            الشاشة في صفحة المخبر).                                  */
/*                                                                    */
/*    ➕ لإضافة مخبر جديد: ضَع مجلده في جذر المستودع وأضف سطراً هنا.     */
/*       لا حاجة لتعديل أي ملف عرض — صفحة المخبر تقرأ هذا السجلّ فقط.   */
/* ------------------------------------------------------------------ */

const READY_LABS: Record<
  string,
  { title: string; description: string; folder: string }
> = {
  // الصف السابع — الفيزياء — الدرس الثالث
  "grade-7|physics|lesson-3": {
    title: "القوى على حامل واحد",
    description:
      "مختبر تفاعلي: محصّلة قوتين على خط واحد، التوازن، الفعل وردّ الفعل والجمع الجبري — جرّب وشاهد بنفسك.",
    folder: "7th-l3-lab",
  },
  // الصف السابع — الكيمياء — الوحدة الأولى، الدرس الأول
  "grade-7|chemistry|lesson-1": {
    title: "الذرّة ومكوّناتها",
    description:
      "مختبر تفاعلي: مكوّنات الذرّة وشحناتها، النواة والإلكترونات، العدد الذري والعدد الكلي، وكتابة الرمز الذري — مع محاكاة وأنشطة واختبار شامل.",
    folder: "7th-lab-Chem-U4-L1",
  },
  // الصف السابع — الكيمياء — الوحدة الأولى، الدرس الثاني
  "grade-7|chemistry|lesson-2": {
    title: "العناصر والمركّبات",
    description:
      "مختبر تفاعلي: الذرّة والعنصر، الجزيء والمركّب وتمييزهما، الرموز الكيميائية، وقراءة الصيغ الكيميائية وبناؤها — مع تجربتي الكتاب (تسخين السكر والتحليل الكهربائي للماء)، والغازات وأثرها في البيئة، ومحاكاة ثلاثية الأبعاد واختبار شامل.",
    folder: "7th-lab-Chem-U4-L2",
  },
  // الصف الثامن — الكيمياء — الوحدة الأولى، الدرس الأول
  "grade-8|chemistry|lesson-1": {
    title: "الذرّة والعنصر",
    description:
      "مختبر تفاعلي: الإلكترون وطومسون، تجربة رذرفورد، نموذج بور، السويات الرئيسية والتوزيع الإلكتروني، العدد الذري والعنصر، قاعدة الثمانية والأيونات، تمثيل لويس والنظائر — مع اختبار شامل.",
    folder: "8th-Chem-U1-L1-Lab",
  },
  // الصف الثامن — الكيمياء — الوحدة الأولى، الدرس الثاني
  "grade-8|chemistry|lesson-2": {
    title: "الروابط الكيميائية",
    description:
      "مختبر تفاعلي: الذرّة والأيونات، الفلزّ واللافلزّ، الرابطة الأيونية والمشتركة وتمثيل لويس وخواص المركّبات — مع أسئلة الكتاب وإثراء واختبار شامل.",
    folder: "8th-Chem-U1-L2-lab",
  },
  // الصف الثامن — الكيمياء — الوحدة الأولى، الدرس الثالث
  "grade-8|chemistry|lesson-3": {
    title: "صيغة المركّبات الكيميائية",
    description:
      "مختبر تفاعلي: قراءة الصيغة الكيميائية، التكافؤ في المركّبات المشتركة والأيونية، جدول التكافؤات والجذور الكيميائية، كتابة الصيغ بالتبادل وتسمية المركّبات — مع أسئلة الكتاب وإثراء وخلاصة.",
    folder: "8th-Chem-U1-L3-Lab",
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
    lab.folder = ready.folder;
  }
}

// مخابر تُضاف خارج تسلسل «الدرس 1/2/3» (وحدة أخرى مثلاً) تُسجَّل هنا
// بنفس الشكل — نفس السجلّ، نفس طريقة العرض بملء الشاشة.
const EXTRA_LABS: {
  gradeSlug: string;
  subjectSlug: string;
  slug: string;
  title: string;
  description: string;
  unit: number;
  sortOrder: number;
  folder: string;
}[] = [
  {
    // الصف السابع — الفيزياء — الوحدة الأولى، الدرس الرابع
    gradeSlug: "grade-7",
    subjectSlug: "physics",
    slug: "unit-1-lesson-4",
    title: "العمل والاستطاعة",
    description:
      "مختبر تفاعلي: الجهد والعمل، قانون العمل W = F·d، إشارة العمل، الجول، الاستطاعة والواط والحصان البخاري — مع إثراء وحل مسائل واختبار شامل.",
    unit: 1,
    sortOrder: 3,
    folder: "7th-Phy-U1-L4-Lab",
  },
  {
    // الصف السابع — الفيزياء — الوحدة الأولى، الدرس الخامس
    gradeSlug: "grade-7",
    subjectSlug: "physics",
    slug: "unit-1-lesson-5",
    title: "الآلات البسيطة",
    description:
      "مختبر تفاعلي: الجهد والمقاومة والفائدة الآلية، المستوى المائل، الإسفين، البكرات، البرغي، أنواع الروافع وقانون الرافعة والاتزان، العجلة والمحور، والرفع بين العمل والاستطاعة — مع إثراء واختبار وملخّص شامل.",
    unit: 1,
    sortOrder: 4,
    folder: "7th-lab-phys-U1-L5",
  },
  {
    // الصف الثامن — الكيمياء — الوحدة الأولى، الدرس الرابع
    gradeSlug: "grade-8",
    subjectSlug: "chemistry",
    slug: "unit-1-lesson-4",
    title: "التفاعلات الكيميائية",
    description:
      "مختبر تفاعلي: التفاعل الكيميائي ودلائله، احتراق المغنزيوم، المتفاعلات والنواتج، المعادلة اللفظية، موقد بنزن، الاحتراق التام وغير التام، الغاز المنزلي وكشف ثنائي أكسيد الكربون — مع أسئلة الكتاب وإثراء وخلاصة.",
    unit: 1,
    sortOrder: 3,
    folder: "8th-Chem-U1-L4-Lab",
  },
  {
    // الصف الثامن — الفيزياء — الوحدة الثانية، الدرس الأول
    // (كان مسجّلاً خطأً بوصفه «الدرس الثاني» — صُحّح الاسم)
    gradeSlug: "grade-8",
    subjectSlug: "physics",
    slug: "unit-2-lesson-1",
    title: "الكهرباء الساكنة",
    description:
      "مختبر تفاعلي: الشحنة الكهربائية q = n·e، الكاشف الكهربائي، التكهرب بالدلك واللمس والتأثير، تجاذب الشحنات وتنافرها، قانون كولوم، والبرق — مع أسئلة الكتاب وإثراء واختبار شامل.",
    unit: 2,
    sortOrder: 2,
    folder: "8th-U2-L3-lab",
  },
  {
    // الصف الثامن — الفيزياء — الوحدة الثانية، الدرس الثاني
    gradeSlug: "grade-8",
    subjectSlug: "physics",
    slug: "unit-2-lesson-2",
    title: "التيار الكهربائي المتواصل",
    description:
      "مختبر تفاعلي: مفهوم التيار واتجاهه، شدة التيار I = Q/t والأمبيرمتر، التوتر الكهربائي V = W/Q والفولطمتر، قانون أوم، المقاومة الكهربائية وعواملها — مع اختيار من متعدد شامل.",
    unit: 2,
    sortOrder: 3,
    folder: "8th-lab-U2-L2",
  },
];

for (const extra of EXTRA_LABS) {
  const grade = GRADES.find((g) => g.slug === extra.gradeSlug)!;
  const subject = SUBJECTS.find(
    (s) => s.gradeId === grade.id && s.slug === extra.subjectSlug,
  )!;
  LABS.push({
    id: subject.id * 100 + 1000 + extra.sortOrder,
    subjectId: subject.id,
    slug: extra.slug,
    title: extra.title,
    description: extra.description,
    status: "ready",
    sortOrder: extra.sortOrder,
    unit: extra.unit,
    folder: extra.folder,
  });
}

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

/**
 * رابط ملف المخبر المبني، جاهزاً للاستعمال في <iframe>.
 *
 * يبني المخابرَ الأمرُ: npm run build:labs
 * فينتج عن كل مجلد مخبر ملفٌ واحد public/labs/<folder>/index.html،
 * وينسخه next build إلى out/. هنا نضيف basePath الخاص بـ GitHub Pages.
 *
 * يُرجع null للمخبر غير الجاهز (بطاقة «قريباً»).
 */
export function getLabAssetPath(
  lab: Pick<Lab, "status" | "folder">,
): string | null {
  if (lab.status !== "ready" || !lab.folder) return null;
  const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/+$/, "");
  return `${basePath}/labs/${lab.folder}/index.html`;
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
