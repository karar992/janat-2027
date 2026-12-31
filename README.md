# JANAT 2027

تجربة تفاعلية عربية بمناسبة رأس السنة 2027، مصممة خصيصاً لجَنات. المشروع يعمل بالكامل كواجهة React ثابتة دون Backend.

## التشغيل محلياً

```bash
npm install
npm run dev
```

افتح عنوان Vite الظاهر في الطرفية، عادةً `http://localhost:5173`.

## البناء

```bash
npm run build
npm run preview
```

مجلد النشر هو `dist`.

## النصوص القابلة للتعديل

- `src/data/messages.ts`: الرسالة المخفية.
- `src/data/questions.ts`: أسئلة الاختبار وتعليقات الإجابات.
- `src/data/wishes.ts`: أمنيات نجوم الأمنيات.
- `src/data/gifts.ts`: رسائل الصناديق والهدايا.

## النشر على GitHub

```bash
git init
git add .
git commit -m "Create JANAT 2027 experience"
git branch -M main
git remote add origin https://github.com/USERNAME/REPOSITORY.git
git push -u origin main
```

استبدل `USERNAME` و`REPOSITORY` باسم حسابك واسم المستودع.

## Cloudflare Pages

1. افتح Cloudflare Dashboard ثم Pages.
2. اختر **Create application** ثم اربط مستودع GitHub.
3. Build command: `npm run build`
4. Build output directory: `dist`
5. Framework preset: `Vite`
6. أنشئ النشر.

## الموسيقى

المشروع يستخدم YouTube IFrame Player API لتشغيل رابط الأغنية المرفق. يبدأ طلب التشغيل مباشرةً مع إدخال الرمز الصحيح، وتبقى أدوات التحكم متاحة بين المراحل. يمكن تصغير مشغل الفيديو لتوفير مساحة على الهاتف، كما يظهر رابط مباشر ليوتيوب إذا منع المتصفح التشغيل أو تعذر تحميل المشغل.
