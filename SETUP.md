# راهنمای نسخه Jekyll

## انتشار روی GitHub Pages
در یک clone از مخزن، همه‌ی فایل‌های قبلی (به‌جز پوشه `.git`) را پاک کنید، محتوای این پوشه را جایش بریزید و سپس:

    git add -A
    git commit -m "Convert to Jekyll"
    git push

تنظیمات Pages همان Deploy from a branch بماند.

## اجرای محلی
    bundle install
    bundle exec jekyll serve

## افزودن پروژه جدید
1. تصاویر را در `projects/نام-پروژه/` بگذارید.
2. فایل `pages/نام-پروژه.html` بسازید:

        ---
        layout: project
        project: true
        permalink: /projects/نام-پروژه/
        title: "عنوان کامل (برای گوگل)"
        description: "توضیح یک‌خطی"
        image: "/projects/نام-پروژه/cover.jpg"
        card_title: "عنوان کارت"
        modal_title: "عنوان پنجره"
        order: 5
        ---
        محتوای HTML صفحه

کارت صفحه اصلی، sitemap و داده‌های ساختاریافته خودکار ساخته می‌شوند.

## بعد از انتشار
- سایت را در Google Search Console ثبت کنید و `sitemap.xml` را بفرستید.
- کد تأیید را در `google_site_verification` داخل `_config.yml` قرار دهید.
