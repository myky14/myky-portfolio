# Projects content system

The portfolio uses one Astro Content Collection named `projects`. Every project, regardless of prominence, uses the same schema, helpers, detail layout, and routes.

## Content structure

```text
src/content/projects/
  en/
    <project_id>.md
  vi/
    <project_id>.md
```

Each project requires one English file and one Vietnamese file. The pair must share the same `project_id`, `tier`, and `order`.

## Tiers and listings

| Tier | Purpose | Listing |
|---|---|---|
| `featured` | The single highlighted project | `/projects` and `/vi/projects` |
| `pillar` | Primary selected projects | `/projects` and `/vi/projects` |
| `more` | Secondary or academic projects | `/projects/more` and `/vi/projects/more` |

All tiers use the same detail routes:

- English: `/projects/[project_id]`
- Vietnamese: `/vi/projects/[project_id]`

Listings discover projects from collection metadata and sort them by `order`. There is no separate academic collection or separate detail route.

## Frontmatter

Required fields:

- `project_id`
- `language`: `en` or `vi`
- `tier`: `featured`, `pillar`, or `more`
- `order`
- `title`
- `subtitle`
- `tags`

Optional fields include `github`, `demo`, `course`, `score`, `team_size`, `status`, `role_highlight`, and `seo`.

Validation requires unique project/language pairs, both language versions, matching `tier` and `order` across translations, and unique order values within each tier. `boc-allocation-review-agent` remains the only featured project. There is no fixed project-count limit.

## Add a project

1. Add `src/content/projects/en/<project_id>.md`.
2. Add `src/content/projects/vi/<project_id>.md`.
3. Use the same `project_id`, `tier`, and `order` in both files.
4. Keep localized titles, subtitles, metadata values, and Markdown bodies in their respective files.

No page, route, helper, or component change is required for a project without custom media.

## Add project media

1. Add images under `src/assets/projects/<project_id>/`.
2. Import the assets in `src/lib/projectMedia.ts`.
3. Add a registry entry keyed by `project_id`, with an optional `hero` and optional `gallery`.
4. Provide English and Vietnamese title, alt text, and optional caption values.

The registry keeps assets compatible with Astro image optimization. Projects without registered media use the existing abstract visual fallback.

## Supplementary sections

A project may place a thematic break (`---`) in its Markdown body. Content before the first break renders as the main case study. Content after it renders in the existing collapsed supplementary section with a localized heading.

This convention is generic and does not depend on a particular `project_id`.

See `project-case-study-template.md` for a starter file.
