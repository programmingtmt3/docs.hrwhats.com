# مركز مساعدة HRwhats — Next.js + TypeScript + Tailwind

موقع مركز المساعدة العام (عربي/إنجليزي، فاتح/داكن، بحث فوري). **للقراءة فقط.**

> لوحة التحكم انتقلت إلى لوحة الدعم: **support.hrwhats.com/docs** (للمدراء).
> المقالات والأقسام والإعدادات والصور كلها هناك، وروابط `/admin` هنا تتحول إليها تلقائيًا.

## التشغيل

```bash
npm install
cp .env.example .env.local   # SUPPORT_API_URL = عنوان لوحة الدعم
npm run dev                  # http://localhost:3000
```

## من أين تأتي البيانات

- موقع Docs يقرأ الأقسام والمقالات المنشورة والإعدادات من `GET /api/support/docs` في Support.
- جداول المحتوى موجودة في قاعدة Support وتُنشأ بـ `php artisan migrate`.
- الصور تُرفع من محرر لوحة الدعم وتُخدم من `support.hrwhats.com/docs-media/...`.
- الصفحات `force-dynamic`، فأي حفظ في اللوحة يظهر فورًا.

## النقل من النسخة القديمة (مرة واحدة)

في مشروع `support-hrwhats`:

```bash
php artisan migrate
# من قاعدة docs القديمة (ضع DOCS_DB_URL في .env):
php artisan docs:import --uploads=/path/to/docs/data/uploads
# أو من ملف JSON:
php artisan docs:import --json=/path/to/docs/data/content.json --uploads=/path/to/docs/data/uploads
```

انشر Support أولاً وتحقق أن `/api/support/docs` يستجيب ويحتوي على المحتوى المستورد.
ثم انشر Docs مع `SUPPORT_API_URL` وتحقق من `/api/health` فيه.
