# Static Astro CMS Test Site

> **Purpose: CMS testing only.** This repository is a dedicated fixture website for developing, validating, and regression-testing Static Astro CMS. It is not a production website, client deliverable, or replacement for the Farhad Barzanooni portfolio.

This test site intentionally resembles the visual direction and information architecture of [farhadbarzanooni.ir](https://github.com/fbrzir/farhadbarzanooni.ir): a bilingual photography and visual-art portfolio with a journal, projects, galleries, and editorial pages.

## What this repository is for

Use this site to test how Static Astro CMS discovers and manages a real Astro project, including:

- Pages and dynamic routes
- Astro components, layouts, and reusable sections
- JSON data and Markdown content
- Blog posts, categories, tags, and archives
- Navigation menus and site settings
- Images, SVG artwork, fonts, and other media
- Stylesheets, scripts, and design tokens
- Creating, editing, replacing, and reusing components
- Local content workflows and production static builds

## Important boundaries

- This repository exists **only for Static Astro CMS testing**.
- Do not use it as the production source for farhadbarzanooni.ir.
- Changes here must not modify the original portfolio repository.
- The copied logo mark, Vazirmatn font, and selected illustrative SVG assets are test fixtures sourced from the original portfolio repository. The font's SIL Open Font License is included alongside the font.
- Editorial text and sample projects are demonstration content written for this test site.
- No CMS admin panel or write API is shipped in the production site. The CMS local studio is a separate development tool.

## Tech stack

- Astro (static site generation)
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

The original portfolio's copied font is distributed under the SIL Open Font License 1.1; see `public/fonts/OFL.txt`. Other copied brand/media assets remain included solely as test fixtures and retain their original ownership. Replace or remove them before repurposing this repository for anything beyond CMS testing.
