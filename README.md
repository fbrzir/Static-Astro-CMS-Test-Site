<p dir="rtl" align="right"><a dir="auto" href="#persian">فارسی</a> | <a dir="auto" href="#english"><bdi dir="ltr">English</bdi></a></p>

<a id="persian"></a>

<h1 dir="rtl" align="right">سایت آزمایشی <bdi dir="ltr">Static Astro CMS</bdi></h1>

<blockquote dir="rtl" align="right"><p dir="rtl" align="right"><strong>هدف: فقط آزمون <bdi dir="ltr">CMS</bdi>.</strong> این مخزن یک وب‌سایت <bdi dir="ltr">fixture</bdi> مستقل برای توسعه، اعتبارسنجی و آزمون رگرسیون <bdi dir="ltr">Static Astro CMS</bdi> است. این پروژه وب‌سایت <bdi dir="ltr">production</bdi>، تحویل مشتری یا جایگزین پرتفولیوی فرهاد برزنونی نیست.</p></blockquote>

<p dir="rtl" align="right">این سایت آزمایشی عمداً از جهت‌گیری بصری و معماری اطلاعات <a dir="auto" href="https://github.com/fbrzir/farhadbarzanooni.ir"><bdi dir="ltr">farhadbarzanooni.ir</bdi></a> الهام می‌گیرد: یک پرتفولیوی دوزبانه عکاسی و هنرهای بصری با ژورنال، پروژه‌ها، گالری‌ها و صفحه‌های تحریریه‌ای.</p>

<h2 dir="rtl" align="right">کاربرد این مخزن</h2>

<p dir="rtl" align="right">از این سایت برای آزمودن نحوه شناسایی و مدیریت یک پروژه واقعی <bdi dir="ltr">Astro</bdi> توسط <bdi dir="ltr">Static Astro CMS</bdi> استفاده کنید؛ از جمله صفحات و مسیرهای پویا، کامپوننت‌ها و چیدمان‌های <bdi dir="ltr">Astro</bdi>، داده‌های <bdi dir="ltr">JSON</bdi>، محتوای <bdi dir="ltr">Markdown</bdi>، نوشته‌های وبلاگ، دسته‌ها، برچسب‌ها، منوهای ناوبری، تنظیمات سایت، تصاویر، آثار <bdi dir="ltr">SVG</bdi>، فونت‌ها، شیوه‌نامه‌ها، اسکریپت‌ها و بخش‌های قابل استفاده مجدد.</p>

<h2 dir="rtl" align="right">مرزهای مهم</h2>

<ul dir="rtl" align="right">
<li dir="rtl" align="right">این مخزن <strong>فقط</strong> برای آزمون <bdi dir="ltr">Static Astro CMS</bdi> است.</li>
<li dir="rtl" align="right">از آن به‌عنوان منبع <bdi dir="ltr">production</bdi> برای <bdi dir="ltr">farhadbarzanooni.ir</bdi> استفاده نکنید.</li>
<li dir="rtl" align="right">تغییرات اینجا نباید مخزن پرتفولیوی اصلی را تغییر دهند.</li>
<li dir="rtl" align="right">نشان لوگوی کپی‌شده، فونت <bdi dir="ltr">Vazirmatn</bdi> و برخی فایل‌های <bdi dir="ltr">SVG</bdi> تصویری از مخزن پرتفولیوی اصلی به‌عنوان <bdi dir="ltr">fixture</bdi> آزمایشی گرفته شده‌اند.</li>
<li dir="rtl" align="right">مجوز <bdi dir="ltr">SIL Open Font License</bdi> فونت در کنار آن قرار دارد.</li>
<li dir="rtl" align="right">متن‌های تحریریه‌ای و پروژه‌های نمونه، محتوای نمایشی نوشته‌شده برای این سایت آزمایشی هستند.</li>
<li dir="rtl" align="right">هیچ پنل مدیریت <bdi dir="ltr">CMS</bdi> یا <bdi dir="ltr">API</bdi> نوشتنی در سایت <bdi dir="ltr">production</bdi> منتشر نمی‌شود. استودیوی محلی <bdi dir="ltr">CMS</bdi> یک ابزار توسعه جداگانه است.</li>
</ul>

<h2 dir="rtl" align="right">پشته فنی</h2>

<ul dir="rtl" align="right">
<li dir="rtl" align="right">تولید سایت استاتیک با <bdi dir="ltr">Astro</bdi></li>
<li dir="ltr" align="left"><bdi dir="ltr">TypeScript</bdi></li>
<li dir="rtl" align="right"><bdi dir="ltr">JSON</bdi> برای داده‌های ساختاریافته سایت</li>
<li dir="rtl" align="right">فایل‌های <bdi dir="ltr">Markdown</bdi> برای محتوای وبلاگ</li>
<li dir="rtl" align="right">متغیرهای سفارشی <bdi dir="ltr">CSS</bdi> برای پوسته‌ها و تایپوگرافی</li>
<li dir="rtl" align="right"><bdi dir="ltr">Node.js</bdi> نسخه <bdi dir="ltr">22.23.4</bdi> یا جدیدتر</li>
</ul>

<h2 dir="rtl" align="right">اجرای محلی</h2>

```bash
npm install
npm run dev
```

<p dir="rtl" align="right">نشانی محلی چاپ‌شده توسط <bdi dir="ltr">Astro</bdi> را باز کنید (معمولاً <bdi dir="ltr"><code>http://localhost:4321</code></bdi>).</p>

<h2 dir="rtl" align="right">بررسی‌های کیفیت</h2>

```bash
npm run check
npm run build
npm run preview
```

<h2 dir="rtl" align="right">نقشه مخزن</h2>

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

<h2 dir="rtl" align="right">چک‌لیست آزمون <bdi dir="ltr">CMS</bdi></h2>

<ul dir="rtl" align="right">
<li dir="rtl" align="right">[ ] اتصال این پروژه به <bdi dir="ltr">Static Astro CMS</bdi></li>
<li dir="rtl" align="right">[ ] بررسی کشف همه صفحات و الگوهای مسیر</li>
<li dir="rtl" align="right">[ ] بررسی فهرست کامپوننت‌ها و چیدمان‌ها</li>
<li dir="rtl" align="right">[ ] ایجاد یک کامپوننت جدید <bdi dir="ltr">Astro</bdi></li>
<li dir="rtl" align="right">[ ] جایگزینی یک کامپوننت با حفظ نسخه پشتیبان</li>
<li dir="rtl" align="right">[ ] قرار دادن یک کامپوننت در صفحه</li>
<li dir="rtl" align="right">[ ] ویرایش محتوای <bdi dir="ltr">JSON</bdi> و نوشته‌های <bdi dir="ltr">Markdown</bdi></li>
<li dir="rtl" align="right">[ ] مدیریت تصاویر و فایل‌های فونت</li>
<li dir="rtl" align="right">[ ] بررسی منوها، دسته‌ها، برچسب‌ها و تنظیمات سایت</li>
<li dir="rtl" align="right">[ ] اطمینان از نمایش ویرایش‌های محلی در <bdi dir="ltr">VS Code</bdi> و <bdi dir="ltr">Astro HMR</bdi></li>
<li dir="rtl" align="right">[ ] اطمینان از نبود پنل مدیریت یا <bdi dir="ltr">API</bdi> نوشتن <bdi dir="ltr">CMS</bdi> در خروجی <bdi dir="ltr">production</bdi></li>
</ul>

<h2 dir="rtl" align="right">مجوز و نکات دارایی‌ها</h2>

<p dir="rtl" align="right">فونت <bdi dir="ltr">Vazirmatn</bdi> کپی‌شده تحت <bdi dir="ltr">SIL Open Font License 1.1</bdi> توزیع شده است؛ فایل <bdi dir="ltr"><code>public/fonts/OFL.txt</code></bdi> را ببینید. سایر دارایی‌های رسانه‌ای و برند کپی‌شده فقط به‌عنوان <bdi dir="ltr">fixture</bdi> آزمایشی نگهداری می‌شوند و مالکیت اصلی آن‌ها محفوظ است. پیش از استفاده مجدد از این مخزن برای هدفی غیر از آزمون <bdi dir="ltr">CMS</bdi>، این دارایی‌ها را جایگزین یا حذف کنید.</p>

<h2 dir="rtl" align="right">سطح آزمون موجود</h2>

<h3 dir="rtl" align="right">فهرست صفحات و مسیرها</h3>

<table dir="rtl" align="right">
<thead><tr>
<th dir="rtl">مسیر</th>
<th dir="rtl">کاربرد</th>
</tr></thead><tbody>
<tr>
<td dir="ltr"><bdi dir="ltr"><code>/</code></bdi>، <bdi dir="ltr"><code>/fa/</code></bdi></td>
<td dir="rtl">صفحه‌های اصلی انگلیسی و فارسی</td>
</tr>
<tr>
<td dir="ltr"><bdi dir="ltr"><code>/about/</code></bdi>، <bdi dir="ltr"><code>/fa/about/</code></bdi></td>
<td dir="rtl">صفحه‌های معرفی و پروفایل تحریریه‌ای</td>
</tr>
<tr>
<td dir="ltr"><bdi dir="ltr"><code>/photography/</code></bdi>، <bdi dir="ltr"><code>/fa/photography/</code></bdi></td>
<td dir="rtl">آرشیو تصاویر و گالری</td>
</tr>
<tr>
<td dir="ltr"><bdi dir="ltr"><code>/projects/</code></bdi>، <bdi dir="ltr"><code>/fa/projects/</code></bdi></td>
<td dir="rtl">مجموعه پروژه‌ها</td>
</tr>
<tr>
<td dir="ltr"><bdi dir="ltr"><code>/projects/[slug]/</code></bdi>، <bdi dir="ltr"><code>/fa/projects/[slug]/</code></bdi></td>
<td dir="rtl">جزئیات پویای پروژه</td>
</tr>
<tr>
<td dir="ltr"><bdi dir="ltr"><code>/blog/</code></bdi>، <bdi dir="ltr"><code>/fa/blog/</code></bdi></td>
<td dir="rtl">آرشیو ژورنال</td>
</tr>
<tr>
<td dir="ltr"><bdi dir="ltr"><code>/blog/[slug]/</code></bdi>، <bdi dir="ltr"><code>/fa/blog/[slug]/</code></bdi></td>
<td dir="rtl">مقاله‌های مبتنی بر <bdi dir="ltr">Markdown</bdi></td>
</tr>
<tr>
<td dir="ltr"><bdi dir="ltr"><code>/blog/category/[category]/</code></bdi></td>
<td dir="rtl">آرشیو دسته‌ها</td>
</tr>
<tr>
<td dir="ltr"><bdi dir="ltr"><code>/blog/tag/[tag]/</code></bdi></td>
<td dir="rtl">آرشیو برچسب‌ها</td>
</tr>
<tr>
<td dir="ltr"><bdi dir="ltr"><code>/fa/blog/category/[category]/</code></bdi></td>
<td dir="rtl">آرشیو دسته‌های فارسی</td>
</tr>
<tr>
<td dir="ltr"><bdi dir="ltr"><code>/fa/blog/tag/[tag]/</code></bdi></td>
<td dir="rtl">آرشیو برچسب‌های فارسی</td>
</tr>
<tr>
<td dir="ltr"><bdi dir="ltr"><code>/contact/</code></bdi>، <bdi dir="ltr"><code>/fa/contact/</code></bdi></td>
<td dir="rtl">فرم تماس و خبرنامه نمایشی</td>
</tr>
<tr>
<td dir="ltr"><bdi dir="ltr"><code>/friends/</code></bdi>، <bdi dir="ltr"><code>/fa/friends/</code></bdi></td>
<td dir="rtl">محتوای نظرات و همکاران</td>
</tr>
<tr>
<td dir="ltr"><bdi dir="ltr"><code>/services/</code></bdi>، <bdi dir="ltr"><code>/fa/services/</code></bdi></td>
<td dir="rtl">فهرست خدمات</td>
</tr>
<tr>
<td dir="ltr"><bdi dir="ltr"><code>/search/</code></bdi>، <bdi dir="ltr"><code>/fa/search/</code></bdi></td>
<td dir="rtl">نمونه‌های رابط جست‌وجو</td>
</tr>
<tr>
<td dir="ltr"><bdi dir="ltr"><code>/404</code></bdi></td>
<td dir="rtl">صفحه یافت‌نشد</td>
</tr>
</tbody></table>

<h3 dir="rtl" align="right">کامپوننت‌های قابل استفاده مجدد <bdi dir="ltr">Astro</bdi></h3>

<p dir="rtl" align="right"><bdi dir="ltr"><code>SiteHeader</code></bdi>، <bdi dir="ltr"><code>SiteFooter</code></bdi>، <bdi dir="ltr"><code>HeroSection</code></bdi>، <bdi dir="ltr"><code>SectionHeading</code></bdi>، <bdi dir="ltr"><code>ProjectCard</code></bdi>، <bdi dir="ltr"><code>BlogCard</code></bdi>، <bdi dir="ltr"><code>GalleryGrid</code></bdi>، <bdi dir="ltr"><code>StatsStrip</code></bdi>، <bdi dir="ltr"><code>QuoteCard</code></bdi>، <bdi dir="ltr"><code>ContactCTA</code></bdi>، <bdi dir="ltr"><code>Breadcrumbs</code></bdi>، <bdi dir="ltr"><code>TagList</code></bdi>، <bdi dir="ltr"><code>NewsletterForm</code></bdi>، <bdi dir="ltr"><code>SearchPanel</code></bdi>، <bdi dir="ltr"><code>FeatureList</code></bdi>، <bdi dir="ltr"><code>MediaMosaic</code></bdi>، <bdi dir="ltr"><code>ImageCaption</code></bdi>، <bdi dir="ltr"><code>Timeline</code></bdi>، <bdi dir="ltr"><code>Callout</code></bdi> و <bdi dir="ltr"><code>SocialLinks</code></bdi>.</p>

<h3 dir="rtl" align="right">چیدمان‌ها</h3>

<ul dir="rtl" align="right">
<li dir="rtl" align="right"><bdi dir="ltr"><code>SiteLayout.astro</code></bdi> — پوسته مشترک دوزبانه سایت، سربرگ، پاورقی، پوسته و تایپوگرافی</li>
<li dir="rtl" align="right"><bdi dir="ltr"><code>ArticleLayout.astro</code></bdi> — چیدمان مقاله تحریریه‌ای با فراداده و برچسب‌ها</li>
<li dir="rtl" align="right"><bdi dir="ltr"><code>ProjectLayout.astro</code></bdi> — چیدمان جزئیات پروژه با مسیر راهنما و رسانه کاور</li>
</ul>

<h3 dir="rtl" align="right">داده‌ها و رسانه‌های آزمایشی</h3>

<ul dir="rtl" align="right">
<li dir="rtl" align="right"><bdi dir="ltr"><code>src/data/</code></bdi> — پروفایل سایت، منوها، بخش‌های صفحه اصلی، پروژه‌ها، فراداده وبلاگ، نظرات، پوسته، تایپوگرافی و تنظیمات سایت</li>
<li dir="rtl" align="right"><bdi dir="ltr"><code>src/content/blog/en/</code></bdi> و <bdi dir="ltr"><code>src/content/blog/fa/</code></bdi> — منابع مقاله‌های <bdi dir="ltr">Markdown</bdi></li>
<li dir="rtl" align="right"><bdi dir="ltr"><code>public/images/</code></bdi> — نشان لوگوی پرتفولیو اصلی، تصاویر تحریریه‌ای <bdi dir="ltr">SVG</bdi> کپی‌شده و آثار اضافی گالری</li>
<li dir="rtl" align="right"><bdi dir="ltr"><code>public/fonts/</code></bdi> — فونت متغیر <bdi dir="ltr">Vazirmatn</bdi> با فرمت <bdi dir="ltr">WOFF2</bdi> و مجوز <bdi dir="ltr">OFL</bdi> آن که به‌صورت محلی میزبانی می‌شود</li>
<li dir="rtl" align="right"><bdi dir="ltr"><code>cms.config.json</code></bdi> — مجموعه‌ها، زبان‌ها و مسیرهای رسانه صریح برای آزمون <bdi dir="ltr">CMS</bdi></li>
</ul>

<p dir="rtl" align="right">فهرست صفحه‌ها و کامپوننت‌ها عمداً گسترده است تا فهرست کشف <bdi dir="ltr">CMS</bdi> انواع فایل، پسوندها، الگوهای مسیر، محتوای بومی‌سازی‌شده و روابط میان کامپوننت‌های قابل استفاده مجدد را بررسی کند.</p>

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
| `/`, `/fa/` | English and Persian homepages |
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
