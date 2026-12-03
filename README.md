[English](README.en.md) | [فارسی](README.fa.md)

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


## معرفی فارسی

این مخزن یک وب‌سایت آزمایشی مستقل برای توسعه، اعتبارسنجی و آزمون رگرسیون **Static Astro CMS** است. این پروژه وب‌سایت تولیدی یا جایگزین پرتفولیوی اصلی فرهاد برزنونی نیست.

### کاربرد
از این سایت برای آزمایش شناسایی صفحات و مسیرها، کامپوننت‌ها، چیدمان‌ها، داده‌های JSON، محتوای Markdown، نوشته‌های وبلاگ، دسته‌ها، برچسب‌ها، منوها، تنظیمات سایت، تصاویر، فونت‌ها، استایل‌ها و اسکریپت‌ها استفاده می‌شود.

### مرزهای مهم
- این مخزن فقط برای آزمون Static Astro CMS است.
- تغییرات آن نباید مخزن پرتفولیوی اصلی را تغییر دهند.
- متن‌ها و پروژه‌های نمونه، محتوای نمایشی هستند.
- پنل مدیریت یا API نوشتن CMS در سایت نهایی منتشر نمی‌شود؛ استودیوی محلی CMS ابزار توسعه جداگانه است.

### فناوری‌ها و اجرا
Astro، TypeScript، JSON، Markdown، CSS و Node.js نسخه 22.23.4 یا جدیدتر.

```bash
npm install
npm run dev
npm run check
npm run build
npm run preview
```

چک‌لیست CMS در همین README برای بررسی اتصال، کشف مسیرها و کامپوننت‌ها، ویرایش محتوا و اطمینان از نبود پنل مدیریتی در خروجی production نگهداری می‌شود.
