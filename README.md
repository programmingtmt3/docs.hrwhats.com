# مركز مساعدة HRwhats — Next.js + TypeScript + Tailwind

موقع مركز المساعدة العام (عربي/إنجليزي، فاتح/داكن، بحث فوري). **للقراءة فقط.**

> لوحة التحكم انتقلت إلى لوحة الدعم: **support.hrwhats.com/docs** (للمدراء).
> المقالات والأقسام والإعدادات والصور كلها هناك، وروابط `/admin` هنا تتحول إليها تلقائيًا.

## التشغيل

```bash
npm install
cp .env.example .env.local   # DATABASE_URL = قاعدة لوحة الدعم
npm run dev                  # http://localhost:3000
```

## من أين تأتي البيانات

- الجداول `docs_categories` و `docs_articles` و `docs_settings` في **قاعدة لوحة الدعم**،
  وتُنشأ هناك بـ `php artisan migrate`. الوصول كله من `lib/db.ts`.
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

ثم غيّر `DATABASE_URL` هنا إلى قاعدة لوحة الدعم.
