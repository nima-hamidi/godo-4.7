<div dir="rtl">

# گودو به فارسی — راهنمای Godot Engine 4.7

**مستندات Godot، ترجمه‌شده به فارسی محاوره‌ای و راست‌چین؛ با نسخهٔ کامل آنلاین و آفلاین.**

فایل‌های منبعِ نسخهٔ آفلاین حدود **۴۳۰ مگابایت** هستند و در Google Drive نگه‌داری می‌شوند. مخزن Git فقط کد سایت و فهرست این فایل‌ها را دارد؛ GitHub Actions موقع انتشار ZIPها را از Drive می‌گیرد، در خروجی موقت باز می‌کند و نسخهٔ کامل مستندات را در GitHub Pages منتشر می‌کند. بنابراین لازم نیست بستهٔ ۴۳۰ مگابایتی وارد تاریخچهٔ Git شود یا در این ورک‌اسپیس جا بگیرد.

- 🌐 **پرتال سایت:** [nima-hamidi.github.io/godo-4.7](https://nima-hamidi.github.io/godo-4.7/)
- 📖 **مستندات کامل پس از انتشار:** [باز کردن راهنمای Godot 4.7](https://nima-hamidi.github.io/godo-4.7/docs/index.html)
- 📦 **فایل‌های منبع در Drive:** [باز کردن پوشهٔ Google Drive](https://drive.google.com/drive/folders/19NGOBVHQSZGneexLd55rAArnf4z812rE)
- 📘 **مرجع رسمی انگلیسی:** [Godot Engine 4.7 documentation](https://docs.godotengine.org/en/stable/index.html)

## محدودیت حجم GitHub

- GitHub برای فایل‌های عادیِ Git بالای **۵۰ MiB** هشدار می‌دهد و فایل‌های بزرگ‌تر از **۱۰۰ MiB** را رد می‌کند؛ اندازهٔ پیشنهادی مخزن هم ترجیحاً زیر **۱ GB** است.
- GitHub Pages می‌تواند سایتی تا **۱ GB** منتشر کند و اندازهٔ پیشنهادی مخزن منبعش هم زیر **۱ GB** است.
- به همین خاطر ZIPهای منبع را به Git اضافه نمی‌کنیم: Actions آن‌ها را موقتاً از Drive می‌گیرد و فقط سایت استخراج‌شده را برای Pages می‌سازد. اسکریپت قبل از انتشار، اندازه را می‌سنجد و اگر از ۱ GB رد شود، با خطای روشن متوقف می‌شود.

منبع: [محدودیت فایل و اندازهٔ مخزن در GitHub](https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github) · [محدودیت‌های GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)

## راه‌اندازی نسخهٔ آفلاین

1. فایل‌های ZIP لازم رو از [پوشهٔ Drive](https://drive.google.com/drive/folders/19NGOBVHQSZGneexLd55rAArnf4z812rE) دانلود کن. برای کل مستندات، همهٔ ZIPها رو بگیر؛ اگر فقط یه موضوع رو لازم داری، فایل‌های همون بخش رو بردار.
2. فایل‌ها رو همگی توی **یک پوشه** استخراج کن؛ ساختار پوشه‌ها رو جابه‌جا نکن.
3. فایل `index.html` بسته رو با Chrome، Firefox یا Edge باز کن. فونت‌ها، تصویرها و صفحه‌ها داخل بسته هستن و بعد از استخراج اینترنت لازم نیست.

توی پرتال، «دیدن فایل‌ها» رو بزن تا بسته‌های هر بخش رو جدا ببینی. فایل‌های تکه‌تکه‌شدهٔ یک بخش باید کنار هم استخراج بشن.

## محتوای پوشه

| بخش | فایل‌های ZIP |
| --- | --- |
| شروع به کار | `60_getting_started_00.zip` |
| آموزش‌ها و تمرین‌ها | `20_tutorials_00.zip` تا `20_tutorials_07.zip` |
| جزئیات موتور | `50_engine_details_00.zip` تا `50_engine_details_01.zip` |
| مرجع کلاس‌ها و API | `10_classes_00.zip` تا `10_classes_19.zip` |
| تصویرها و رسانه‌ها | `30_images_00.zip` تا `30_images_02.zip` |
| جامعه، درباره و دانلودها | `70_community_00.zip`، `80_about_00.zip`، `90_downloads_00.zip` |
| فایل‌های پایه و منبع | `00_core.zip` و `40_sources_00.zip` |

فهرست ۳۹ آرشیو و شناسه‌هایشان در [`scripts/drive-archives.tsv`](scripts/drive-archives.tsv) است. `scripts/build-pages.sh` آن‌ها را می‌گیرد، اعتبار ZIPها و مسیرهایشان را بررسی می‌کند و سایت را در `_site/` می‌سازد.

## اجرای محلی پرتال

برای دیدن پرتال سبک، هیچ وابستگی یا مرحلهٔ build لازم نیست:

```bash
python3 -m http.server 8000
```

بعد برو به `http://localhost:8000`. لینک مستندات کامل وقتی کار می‌کند که نسخهٔ GitHub Pages منتشر شده باشد.

## انتشار در GitHub Pages

در **Settings → Pages → Build and deployment** گزینهٔ **GitHub Actions** رو انتخاب کن. پس از ادغام تغییرات در شاخهٔ اصلی، ورک‌فلو `.github/workflows/pages.yml` بسته‌های Drive را دریافت می‌کند و نسخهٔ کامل را منتشر می‌کند. اگر Pages را بعداً فعال کردی، از **Actions → Publish Persian Godot Docs to GitHub Pages → Run workflow** هم می‌تونی انتشار را شروع کنی.

اگر خروجی استخراج‌شده بیشتر از ۱ GB باشد، GitHub Pages نمی‌تواند کلش را منتشر کند؛ آن موقع باید حجم را کم کنیم یا برای فایل‌های حجیم از میزبان دیگری استفاده کنیم.

## وضعیت و مجوزها

طبق راهنمای بستهٔ Drive، ۱٬۵۹۸ صفحهٔ ترجمه‌شده برای این نسخه آماده است. ترجمه با ابزار ماشینی تهیه و بعد ویرایش شده؛ ممکن است هنوز بعضی جمله‌ها نیاز به بازبینی داشته باشند، پس برای نکات فنی حساس نسخهٔ انگلیسی مرجع نهایی است. این یک پروژهٔ آموزشیِ غیررسمی و جامعه‌محور است و به تیم Godot وابسته نیست. جزئیات انتساب و مجوزها در [CREDITS.md](CREDITS.md) آمده.

</div>
