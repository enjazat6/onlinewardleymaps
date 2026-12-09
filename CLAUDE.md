# onlinewardleymaps (نسخة معرّبة)

أداة خرائط وردلي للتخطيط الاستراتيجي، بواجهة عربية كاملة. التطبيق في `frontend/` (Next.js).

- التشغيل محلياً: `cd frontend && yarn install && yarn dev`
- النسخة المنشورة: https://enjazat6.github.io/onlinewardleymaps/ وتُبنى تلقائياً من `.github/workflows/github-pages.yml` عند أي تعديل في `frontend/`.
- البناء الثابت: `STATIC_EXPORT=1 BASE_PATH=/onlinewardleymaps npx next build` ويخرج في `frontend/out`. في هذا الوضع تُحمَّل كل اللغات داخل الصفحة لأن Next.js لا يدعم توجيه اللغات في البناء الثابت.
- الترجمات في `frontend/public/locales/<lang>/common.json`. العربية `ar`.
- عند إضافة نص جديد للواجهة أضف ترجمته العربية، وتحقق بالأمر `yarn check-translations`.
- أوامر صيغة الخريطة تبقى بالإنجليزية، والأسماء يمكن كتابتها بالعربية (انظر README.ar.md).
- مساحة الخريطة ومحرر النص يبقيان من اليسار لليمين عمداً.
