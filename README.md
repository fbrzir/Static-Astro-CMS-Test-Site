[فارسی](#persian) | [English](#english)

<a id="persian"></a>

# سایت آزمایشی Static Astro CMS

> **هدف: فقط آزمون CMS.** این مخزن یک وب‌سایت fixture مستقل برای توسعه، اعتبارسنجی و آزمون رگرسیون Static Astro CMS است. این پروژه وب‌سایت production، تحویل مشتری یا جایگزین پرتفولیوی فرهاد برزنونی نیست.

این سایت آزمایشی عمداً از جهت‌گیری بصری و معماری اطلاعات [farhadbarzanooni.ir](https://github.com/fbrzir/farhadbarzanooni.ir) الهام می‌گیرد: یک پرتفولیوی دوزبانه عکاسی و هنرهای بصری با ژورنال، پروژه‌ها، گالری‌ها و صفحه‌های تحریریه‌ای.

## کاربرد این مخزن

از این سایت برای آزمودن نحوه شناسایی و مدیریت یک پروژه واقعی Astro توسط Static Astro CMS استفاده کنید؛ از جمله صفحات و مسیرهای پویا، کامپوننت‌ها و چیدمان‌های Astro، داده‌های JSON، محتوای Markdown، نوشته‌های وبلاگ، دسته‌ها، برچسب‌ها، منوهای ناوبری، تنظیمات سایت، تصاویر، آثار SVG، فونت‌ها، شیوه‌نامه‌ها، اسکریپت‌ها و بخش‌های قابل استفاده مجدد.

## مرزهای مهم

- این مخزن **فقط** برای آزمون Static Astro CMS است.
- از آن به‌عنوان منبع production برای farhadbarzanooni.ir استفاده نکنید.
- تغییرات اینجا نباید مخزن پرتفولیوی اصلی را تغییر دهند.
- نشان لوگوی کپی‌شده، فونت Vazirmatn و برخی فایل‌های SVG تصویری از مخزن پرتفولیوی اصلی به‌عنوان fixture آزمایشی گرفته شده‌اند.
- مجوز SIL Open Font License فونت در کنار آن قرار دارد.
- متن‌های تحریریه‌ای و پروژه‌های نمونه، محتوای نمایشی نوشته‌شده برای این سایت آزمایشی هستند.
- هیچ پنل مدیریت CMS یا API نوشتنی در سایت production منتشر نمی‌شود. استودیوی محلی CMS یک ابزار توسعه جداگانه است.

## پشته فنی

- تولید سایت استاتیک با Astro
- TypeScript
- JSON برای داده‌های ساختاریافته سایت
- فایل‌های Markdown برای محتوای وبلاگ
- متغیرهای سفارشی CSS برای پوسته‌ها و تایپوگرافی
- Node.js نسخه 22.23.4 یا جدیدتر

## اجرای محلی

```bash
npm install
npm run dev
```

نشانی محلی چاپ‌شده توسط Astro را باز کنید (معمولاً `http://localhost:4321`).

## بررسی‌های کیفیت

```bash
npm run check
npm run build
npm run preview
```

## نقشه مخزن

```text
src/
  components/       کامپوننت‌های قابل استفاده مجدد Astro
  content/blog/     نوشته‌های Markdown وبلاگ (انگلیسی و فارسی)
  data/             مجموعه‌های JSON و تنظیمات سایت
  layouts/          چیدمان‌های مشترک صفحات
  lib/              ابزارهای محتوا و مسیرها
  pages/            مسیرهای استاتیک و پویا Astro
  styles/           سبک‌های سراسری و توکن‌های طراحی
public/
  fonts/            فایل‌های فونت محلی و مجوزها
  images/           لوگو، تصاویر تحریریه‌ای و رسانه‌های آزمایشی
  scripts/          اسکریپت‌های سمت مرورگر
```

## چک‌لیست آزمون CMS

- [ ] اتصال این پروژه به Static Astro CMS
- [ ] بررسی کشف همه صفحات و الگوهای مسیر
- [ ] بررسی فهرست کامپوننت‌ها و چیدمان‌ها
- [ ] ایجاد یک کامپوننت جدید Astro
- [ ] جایگزینی یک کامپوننت با حفظ نسخه پشتیبان
- [ ] قرار دادن یک کامپوننت در صفحه
- [ ] ویرایش محتوای JSON و نوشته‌های Markdown
- [ ] مدیریت تصاویر و فایل‌های فونت
- [ ] بررسی منوها، دسته‌ها، برچسب‌ها و تنظیمات سایت
- [ ] اطمینان از نمایش ویرایش‌های محلی در VS Code و Astro HMR
- [ ] اطمینان از نبود پنل مدیریت یا API نوشتن CMS در خروجی production

## مجوز و نکات دارایی‌ها

فونت Vazirmatn کپی‌شده تحت SIL Open Font License 1.1 توزیع شده است؛ فایل `public/fonts/OFL.txt` را ببینید. سایر دارایی‌های رسانه‌ای و برند کپی‌شده فقط به‌عنوان fixture آزمایشی نگهداری می‌شوند و مالکیت اصلی آن‌ها محفوظ است. پیش از استفاده مجدد از این مخزن برای هدفی غیر از آزمون CMS، این دارایی‌ها را جایگزین یا حذف کنید.

## سطح آزمون موجود

### فهرست صفحات و مسیرها

| مسیر | کاربرد |
|---|---|
| `/`، `/fa/` | صفحه‌های اصلی انگلیسی و فارسی |
| `/about/`، `/fa/about/` | صفحه‌های معرفی و پروفایل تحریریه‌ای |
| `/photography/`، `/fa/photography/` | آرشیو تصاویر و گالری |
| `/projects/`، `/fa/projects/` | مجموعه پروژه‌ها |
| `/projects/[slug]/`، `/fa/projects/[slug]/` | جزئیات پویای پروژه |
| `/blog/`، `/fa/blog/` | آرشیو ژورنال |
| `/blog/[slug]/`، `/fa/blog/[slug]/` | مقاله‌های مبتنی بر Markdown |
| `/blog/category/[category]/` | آرشیو دسته‌ها |
| `/blog/tag/[tag]/` | آرشیو برچسب‌ها |
| `/fa/blog/category/[category]/` | آرشیو دسته‌های فارسی |
| `/fa/blog/tag/[tag]/` | آرشیو برچسب‌های فارسی |
| `/contact/`، `/fa/contact/` | فرم تماس و خبرنامه نمایشی |
| `/friends/`، `/fa/friends/` | محتوای نظرات و همکاران |
| `/services/`، `/fa/services/` | فهرست خدمات |
| `/search/`، `/fa/search/` | نمونه‌های رابط جست‌وجو |
| `/404` | صفحه یافت‌نشد |

### کامپوننت‌های قابل استفاده مجدد Astro

`SiteHeader`، `SiteFooter`، `HeroSection`، `SectionHeading`، `ProjectCard`، `BlogCard`، `GalleryGrid`، `StatsStrip`، `QuoteCard`، `ContactCTA`، `Breadcrumbs`، `TagList`، `NewsletterForm`، `SearchPanel`، `FeatureList`، `MediaMosaic`، `ImageCaption`، `Timeline`، `Callout` و `SocialLinks`.

### چیدمان‌ها

- `SiteLayout.astro` — پوسته مشترک دوزبانه سایت، سربرگ، پاورقی، پوسته و تایپوگرافی
- `ArticleLayout.astro` — چیدمان مقاله تحریریه‌ای با فراداده و برچسب‌ها
- `ProjectLayout.astro` — چیدمان جزئیات پروژه با مسیر راهنما و رسانه کاور

### داده‌ها و رسانه‌های آزمایشی

- `src/data/` — پروفایل سایت، منوها، بخش‌های صفحه اصلی، پروژه‌ها، فراداده وبلاگ، نظرات، پوسته، تایپوگرافی و تنظیمات سایت
- `src/content/blog/en/` و `src/content/blog/fa/` — منابع مقاله‌های Markdown
- `public/images/` — نشان لوگوی پرتفولیو اصلی، تصاویر تحریریه‌ای SVG کپی‌شده و آثار اضافی گالری
- `public/fonts/` — فونت متغیر Vazirmatn با فرمت WOFF2 و مجوز OFL آن که به‌صورت محلی میزبانی می‌شود
- `cms.config.json` — مجموعه‌ها، زبان‌ها و مسیرهای رسانه صریح برای آزمون CMS

فهرست صفحه‌ها و کامپوننت‌ها عمداً گسترده است تا فهرست کشف CMS انواع فایل، پسوندها، الگوهای مسیر، محتوای بومی‌سازی‌شده و روابط میان کامپوننت‌های قابل استفاده مجدد را بررسی کند.

---

<a id="english"></a>

# Static Astro CMS Test Site

> **Purpose: CMS testing only.** This repository is a dedicated fixture website for developing, validating, and regression-testing Static Astro CMS. It is not a production website, client deliverable, or replacement for the Farhad Barzanooni portfolio.

This test site intentionally resembles the visual direction and information architecture of [farhadbarzanooni.ir](https://github.com/fbrzir/farhadbarzanooni.ir): a bilingual photography and visual-art portfolio with a journal, projects, galleries, and editorial pages.

## What this repository is for

Use this site to test how Static Astro CMS discovers and manages a real Astro project: pages and dynamic routes, Astro components and layouts, JSON data, Markdown content, blog posts, categories, tags, navigation menus, site settings, images, SVG artwork, fonts, stylesheets, scripts, and reusable sections.

## Important boundaries

- This repository exists **only for Static Astro CMS testing**.
- Do not use it as the production source for farhadbarzanooni.ir.
- Changes here must not modify the original portfolio repository.
- The copied logo mark, Vazirmatn font, and selected illustrative SVG assets are test fixtures sourced from the original portfolio repository.
- The font's SIL Open Font License is included alongside the font.
- Editorial text and sample projects are demonstration content written for this test site.
- No CMS admin panel or write API is shipped in the production site. The CMS local studio is a separate development tool.

## Tech stack

- Astro static site generation
- TypeScript
- JSON for structured site data
- Markdown files for blog content
- CSS custom properties for themes and typography
- Node.js 22.23.4 or newer

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Astro (normally http://localhost:4321).

## Quality checks

```bash
npm run check
npm run build
npm run preview
```

## Repository map

```text
src/
  components/       Reusable Astro components
  content/blog/     Markdown blog entries (English and Persian)
  data/             JSON collections and site settings
  layouts/          Shared page layouts
  lib/              Content helpers and route utilities
  pages/             Static and dynamic Astro routes
  styles/            Global styles and design tokens
public/
  fonts/             Local font files and licenses
  images/             Logo, editorial illustrations, and test media
  scripts/            Public browser-side scripts
```

## CMS test checklist

- [ ] Connect this project to Static Astro CMS
- [ ] Verify discovery of all pages and route patterns
- [ ] Verify component and layout inventories
- [ ] Create a new Astro component
- [ ] Replace a component while preserving a backup
- [ ] Place a component into a page
- [ ] Edit JSON content and Markdown posts
- [ ] Manage images and font assets
- [ ] Inspect menus, categories, tags, and site settings
- [ ] Confirm local edits are visible to VS Code and Astro HMR
- [ ] Confirm the production build contains no CMS admin or write API

## License and asset notes

The copied Vazirmatn font is distributed under the SIL Open Font License 1.1; see `public/fonts/OFL.txt`. Other copied brand/media assets remain included solely as test fixtures and retain their original ownership. Replace or remove them before repurposing this repository for anything beyond CMS testing.


## Included test surface

### Page and route inventory

| Route | Purpose |
| --- | --- |
| `/`, `/fa/` | English and Persian homepages |
| `/about/`, `/fa/about/` | Editorial profile pages |
| `/photography/`, `/fa/photography/` | Image archive and gallery |
| `/projects/`, `/fa/projects/` | Project collection |
| `/projects/[slug]/`, `/fa/projects/[slug]/` | Dynamic project details |
| `/blog/`, `/fa/blog/` | Journal archives |
| `/blog/[slug]/`, `/fa/blog/[slug]/` | Markdown-driven articles |
| `/blog/category/[category]/` | Category archives |
| `/blog/tag/[tag]/` | Tag archives |
| `/fa/blog/category/[category]/` | Persian category archives |
| `/fa/blog/tag/[tag]/` | Persian tag archives |
| `/contact/`, `/fa/contact/` | Contact and demo newsletter forms |
| `/friends/`, `/fa/friends/` | Testimonials and collaborator content |
| `/services/`, `/fa/services/` | Service listings |
| `/search/`, `/fa/search/` | Search interface fixtures |
| `/404` | Not-found page |

### Reusable Astro components

`SiteHeader`, `SiteFooter`, `HeroSection`, `SectionHeading`, `ProjectCard`, `BlogCard`, `GalleryGrid`, `StatsStrip`, `QuoteCard`, `ContactCTA`, `Breadcrumbs`, `TagList`, `NewsletterForm`, `SearchPanel`, `FeatureList`, `MediaMosaic`, `ImageCaption`, `Timeline`, `Callout`, and `SocialLinks`.

### Layouts

- `SiteLayout.astro` — shared bilingual site shell, header, footer, theme and typography.
- `ArticleLayout.astro` — editorial article layout with metadata and tags.
- `ProjectLayout.astro` — project detail layout with breadcrumbs and cover media.

### Content and media fixtures

- `src/data/` — site profile, menus, home sections, projects, blog metadata, testimonials, theme, typography and site settings.
- `src/content/blog/en/` and `src/content/blog/fa/` — Markdown article sources.
- `public/images/` — original portfolio logo mark, copied SVG editorial illustrations and additional gallery artwork.
- `public/fonts/` — locally hosted variable Vazirmatn WOFF2 font and its OFL license.
- `cms.config.json` — explicit CMS test collections, locales and media paths.

The page and component list is intentionally broad so the CMS discovery inventory has different file kinds, extensions, route patterns, localized content, and reusable component relationships to inspect.
