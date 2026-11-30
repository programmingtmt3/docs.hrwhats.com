# مركز مساعدة HRwhats

موقع عام لعرض المقالات المنشورة والأقسام باللغتين العربية والإنجليزية. تتم إدارة المحتوى في منصة Support.

## التشغيل

```bash
npm ci
npm run dev
```

يقرأ الموقع المقالات المنشورة والأقسام والإعدادات من واجهة Support العامة على `https://support.hrwhats.com/api/support/docs`. لتغيير عنوان الواجهة، عيّن `SUPPORT_DOCS_URL` في ملف `.env.local` حسب `.env.example`. تُعرض الصور من روابطها في المقالات.

يعرض `/api/health` حالة الاتصال بواجهة Support.
