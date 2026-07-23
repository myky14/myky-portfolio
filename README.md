# myky-portfolio

A bilingual portfolio built with Astro to showcase selected data analytics projects, technical case studies, and practical automation solutions.

[![Astro](https://img.shields.io/badge/Astro-5-BC52EE?logo=astro&logoColor=white)](https://astro.build/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vercel](https://img.shields.io/badge/Vercel-ready-000000?logo=vercel&logoColor=white)](https://vercel.com/)
![Markdown CMS](https://img.shields.io/badge/Markdown-CMS-2F855A?logo=markdown&logoColor=white)
![Bilingual](https://img.shields.io/badge/Bilingual-EN%20%2F%20VI-2563EB)
![Static Site](https://img.shields.io/badge/Output-Static%20Site-111827)

## Live site

Target deployment: **[myky-portfolio.vercel.app](https://myky-portfolio.vercel.app)**

<!-- Add portfolio preview screenshot here after final deploy -->

## Highlights

- English-default and Vietnamese-prefixed routes
- Unified Markdown-driven project system with bilingual case studies
- `featured`, `pillar`, and `more` project tiers
- Full case-study pages with metadata, previous/next navigation, and optional media galleries
- Metadata-driven SEO with canonical URLs, hreflang, Open Graph, Twitter Cards, and JSON-LD
- Generated sitemap and `robots.txt`
- Accessible navigation, reduced-motion support, and no-JavaScript language links
- Optimized local images through Astro's asset pipeline

## Tech stack

- **Framework:** Astro 5, static-site generation
- **Language:** TypeScript
- **Content:** Markdown and Astro Content Collections
- **Styling:** Plain CSS with shared design tokens
- **Images:** Astro image optimization with imported local assets
- **Deployment:** Vercel-ready static output

## Color system

- **Global accent:** Sakura pink for navigation, focus, and shared interface emphasis.
- **Project accents:** Pastel pink → yellow → green → blue → purple → red, repeating through the canonical project order.
- **Neutral UI:** White, charcoal, and gray remain reserved for body text, metadata, borders, separators, and secondary controls.

Project accents are resolved from one canonical sequence, so a project keeps the same color across English and Vietnamese listings, detail pages, related-project navigation, and filtered project tiers.

## Architecture

```text
Markdown content
    ↓
Astro Content Collections
    ↓
Typed helpers and validation
    ↓
Static routes and layouts
    ↓
Reusable Astro components
```

Project discovery, localization, ordering, tier filtering, adjacent navigation, and SEO fallbacks are derived from collection metadata. English routes have no locale prefix; Vietnamese routes use `/vi`.

## Project structure

```text
src/
  content/
    pages/
    projects/
      en/
      vi/
  assets/
    projects/
  components/
    project/
  layouts/
  lib/
  i18n/
  pages/
docs/
public/
```

## Content system

The repository uses one `projects` collection for every case study. Each project has matching English and Vietnamese Markdown files connected by the same `project_id`.

- `/projects` and `/vi/projects` show `featured` and `pillar` projects.
- `/projects/more` and `/vi/projects/more` show projects with `tier: more`.
- Every project uses `/projects/[project_id]` and `/vi/projects/[project_id]` for its detail pages.

Validation checks localization pairs, duplicate IDs, tier/order consistency, and duplicate order values within each tier.

### Adding a new project

1. Add the English file to `src/content/projects/en/`.
2. Add the Vietnamese file to `src/content/projects/vi/`.
3. Use the same `project_id`, `order`, and `tier` in both files.
4. Choose `tier: featured`, `pillar`, or `more`.
5. If needed, add images under `src/assets/projects/<project-id>/` and register them in `src/lib/projectMedia.ts`.

Projects do not require images; the existing abstract visual remains the fallback.

## Development

Requires Node.js 22 or newer.

```bash
npm install
npm run dev
```

The local development server is available at the URL printed by Astro.

## Build and validation

```bash
npx astro check
npm run build
npm run preview
```

`npm run build` validates the Astro project and writes the static output to `dist/`.

## Deployment

The project is configured for static deployment to Vercel. The Astro `site` setting, canonical URLs, sitemap, and robots configuration use:

```text
https://myky-portfolio.vercel.app
```

No server adapter or runtime API is required.

## Roadmap

- Add a final portfolio preview image and default social-sharing image
- Add localized resume PDFs when available
- Expand project media galleries where useful
- Add automated accessibility and internal-link checks to CI

## License and content notice

No open-source license is currently included. Portfolio copy, case-study content, and personal assets remain the property of Ky Nguyen. Third-party technologies and trademarks belong to their respective owners.
