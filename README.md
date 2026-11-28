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
npm run dev            # http://localhost:3000
```

لا حاجة لأي متغيّرات بيئة أو قاعدة بيانات.

## تجربة نسخة الإنتاج كما ستظهر على Pages

```bash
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
- `LAB_SEED` — بطاقات المخابر داخل كل مادة.

لتفعيل مخبر جديد وجعله قابلاً للفتح، غيّر `status` من `"soon"` إلى `"ready"`.
كل صفحة تُولَّد تلقائياً وقت البناء عبر `generateStaticParams`، فلا حاجة لإضافة مسارات يدوياً.

> ملاحظة: المخابر الحالية كلها `"soon"` (بطاقات «قريباً») لأنها لم تُضف بعد.

---

## البنية

```
src/
├─ app/
│  ├─ page.tsx                              الصفحة الرئيسية
│  ├─ [grade]/page.tsx                      اختيار المادة
│  ├─ [grade]/[subject]/page.tsx            بطاقات المخابر
│  ├─ [grade]/[subject]/[lab]/page.tsx      صفحة المخبر
│  └─ not-found.tsx                         صفحة 404
├─ components/                              الواجهة (بطاقات، رسوم، KaTeX، واتساب)
└─ lib/data.ts                              المحتوى الثابت (المصدر الوحيد للبيانات)

.github/workflows/deploy-pages.yml          البناء والنشر على GitHub Pages
scripts/preview.mjs                         معاينة محلية تحاكي GitHub Pages
```

النشر يستهدف مسار المستودع: `NEXT_PUBLIC_BASE_PATH=/Laboratories-Platform`
(يُضبط تلقائياً داخل الـ workflow).
