# مخبرنا التفاعلي — Laboratories Platform

منصة مخابر تفاعلية لمادتي **الفيزياء والكيمياء** للصفوف السابع والثامن والتاسع.

الموقع **ثابت بالكامل** (Static Export) ويُنشَر مجاناً على **GitHub Pages**:

> 🔗 **https://johntaylorjt8870-cell.github.io/Laboratories-Platform/**

- بلا خادم، بلا قاعدة بيانات، بلا API.
- بلا تسجيل دخول وبلا حفظ بيانات — الزائر يفتح الرابط فقط.
- كل شيء يُبنى إلى ملفات HTML/CSS/JS داخل `out/`.

---

## كيف يعمل النشر؟

الملف `.github/workflows/deploy-pages.yml` يقوم بكل شيء تلقائياً:

| الحدث | ما يحدث |
| --- | --- |
| دفع إلى `main` | بناء الموقع ثم نشره على GitHub Pages |
| Pull Request | بناء + فحص (typecheck / lint) **بدون** نشر |
| يدوياً (Actions → Run workflow) | بناء ثم نشر |

بعد أول نشر، يصبح الرابط أعلاه هو النسخة الحيّة.

### إعداد لمرة واحدة (إن لم يكن مفعّلاً)

`Settings → Pages → Build and deployment → Source: GitHub Actions`

---

## التطوير محلياً

```bash
npm install
npm run build:labs     # يبني المخابر إلى public/labs (مرة، وبعد تعديل أي مخبر)
npm run dev            # http://localhost:3000
```

لا حاجة لأي متغيّرات بيئة أو قاعدة بيانات.

## تجربة نسخة الإنتاج كما ستظهر على Pages

```bash
npm run build:labs
NEXT_PUBLIC_BASE_PATH=/Laboratories-Platform npm run build
NEXT_PUBLIC_BASE_PATH=/Laboratories-Platform npm run preview
# http://localhost:4173/Laboratories-Platform/
```

## الفحوصات

```bash
npm run typecheck
npm run lint
npm run build
```

---

## إضافة محتوى (صفوف / مواد / مخابر)

كل المحتوى في ملف واحد: **`src/lib/data.ts`**

- `GRADE_SEED` — الصفوف.
- `SUBJECT_SEED` — المواد داخل كل صف (فيزياء / كيمياء).
- `LAB_SEED` — بطاقات المخابر داخل كل مادة (حالتها `"soon"` = بطاقة «قريباً»).
- `READY_LABS` — **سجلّ المخابر الجاهزة**: العنوان + الوصف + `folder` (اسم مجلد المخبر).
- `EXTRA_LABS` — مخابر خارج تسلسل الدروس (وحدة أخرى مثلاً)، بنفس شكل السجلّ.

كل صفحة تُولَّد تلقائياً وقت البناء عبر `generateStaticParams`، فلا حاجة لإضافة مسارات يدوياً.

---

## ➕ إضافة مخبر جديد (٣ خطوات فقط)

1. **ارفع مجلد المخبر** إلى جذر المستودع كما هو (مشروع Vite + React مستقل:
   `package.json` و`src/` و`vite.config.ts`). لا يُعدَّل محتواه إطلاقاً.
2. **سجّله في `src/lib/data.ts`** داخل `READY_LABS` (أو `EXTRA_LABS`):

   ```ts
   "grade-9|physics|lesson-2": {
     title: "اسم المخبر",
     description: "وصف يظهر في البطاقة.",
     folder: "اسم-مجلد-المخبر",
   },
   ```

3. **ارفع إلى `main`** — الباقي تلقائي:
   - `npm run build:labs` يكتشف المجلد ويبنيه إلى `public/labs/<folder>/index.html`.
   - صفحة المخبر تعرضه **بملء الشاشة** بنفس القالب (شريط علوي + زر عودة).

> لا حاجة لتعديل أي ملف عرض أو سكربت: الاكتشاف تلقائي
> (`scripts/lab-dirs.mjs`)، والسكربت يوقف البناء إن كان هناك `folder`
> مسجّل بلا مجلد، ويحذّر إن كان هناك مجلد بلا بطاقة.

**قائمة المخابر الحالية:** `7th-l3-lab` (فيزياء ٧ — الدرس ٣)،
`7th-lab-Chem-U4-L1` (كيمياء ٧ — الوحدة ١ الدرس ١: الذرّة)،
`7th-lab-Chem-U4-L2` (كيمياء ٧ — الوحدة ١ الدرس ٢: العناصر والمركّبات)،
`7th-Phy-U1-L4-Lab` (فيزياء ٧ — الوحدة ١ الدرس ٤)،
`7th-lab-phys-U1-L5` (فيزياء ٧ — الوحدة ١ الدرس ٥: الآلات البسيطة)،
`8th-Chem-U1-L1-Lab` (كيمياء ٨ — الوحدة ١ الدرس ١)،
`8th-Chem-U1-L2-lab` (كيمياء ٨ — الوحدة ١ الدرس ٢)،
`8th-Chem-U1-L3-Lab` (كيمياء ٨ — الوحدة ١ الدرس ٣)،
`8th-Chem-U1-L4-Lab` (كيمياء ٨ — الوحدة ١ الدرس ٤)،
`8th-U2-L3-lab` (فيزياء ٨ — الوحدة ٢ الدرس ١: الكهرباء الساكنة)،
`8th-lab-U2-L2` (فيزياء ٨ — الوحدة ٢ الدرس ٢: التيار الكهربائي المتواصل).

---

## 🖥️ عرض المخبر بملء الشاشة (Full Page)

صفحة المخبر **هي المخبر نفسه**: يأخذ كامل ارتفاع الشاشة (`h-dvh`) بلا رأس
المنصة ولا تذييلها ولا بطاقة تعريف — والشريط العلوي الصغير يحمل:

| العنصر | الوظيفة |
| --- | --- |
| **عودة للمنصة** | يرجع إلى قائمة مخابر المادة |
| عنوان المخبر | المادة — الصف تحته |
| ↗ | فتح المخبر في نافذة جديدة |
| ⛶ | ملء الشاشة (Fullscreen API) |
| 👁 | إخفاء الشريط فيصبح المخبر ١٠٠٪ من الشاشة، ويظهر زر عائم لإرجاعه |

المخبر غير الجاهز (`"soon"`) يعرض شاشة «قريباً» بملء الشاشة مع زر العودة نفسه.

هذا القالب عامّ لكل المخابر الحالية والمستقبلية: مصدره `src/components/LabStage.tsx`
وتغذّيه بيانات `src/lib/data.ts` فقط.

---

## البنية

```
src/
├─ app/
│  ├─ layout.tsx                            <html>/<body> فقط (بلا رأس ولا تذييل)
│  ├─ (platform)/                           صفحات التصفّح — بالرأس والتذييل
│  │  ├─ layout.tsx                         SiteHeader + SiteFooter
│  │  ├─ page.tsx                           الصفحة الرئيسية
│  │  ├─ [grade]/page.tsx                   اختيار المادة
│  │  └─ [grade]/[subject]/page.tsx         بطاقات المخابر
│  ├─ (lab)/                                المخبر بملء الشاشة — بلا رأس ولا تذييل
│  │  └─ [grade]/[subject]/[lab]/page.tsx   مسرح المخبر (iframe + زر العودة)
│  └─ not-found.tsx                         صفحة 404
├─ components/
│  ├─ LabStage.tsx                          ⭐ قالب ملء الشاشة للمخابر (زر العودة والأدوات)
│  └─ …                                     الواجهة (بطاقات، رسوم، KaTeX، واتساب)
└─ lib/data.ts                              المحتوى الثابت + سجلّ المخابر (folder)

.github/workflows/deploy-pages.yml          البناء والنشر على GitHub Pages
scripts/lab-dirs.mjs                        اكتشاف مجلدات المخابر تلقائياً
scripts/build-labs.mjs                      بناء كل مخبر → public/labs
scripts/preview.mjs                         معاينة محلية تحاكي GitHub Pages
```

> أسماء مجلدات المجموعات `(platform)` و`(lab)` لا تظهر في الروابط —
> المسارات كما هي تماماً: `/grade-8/physics/unit-2-lesson-2/`.

النشر يستهدف مسار المستودع: `NEXT_PUBLIC_BASE_PATH=/Laboratories-Platform`
(يُضبط تلقائياً داخل الـ workflow).
