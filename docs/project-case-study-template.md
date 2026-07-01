# Project case-study template

Create one file in `src/content/projects/en/<project-id>.md` and its translation in `src/content/projects/vi/<project-id>.md`.

Both files must use the same:

- `project_id`
- `tier`
- `order`
- technical metadata where applicable

English is served at `/projects/<project_id>`. Vietnamese is served at `/vi/projects/<project_id>`.

Files in this documentation folder are not loaded by Astro's project collection.

```md
---
project_id: TODO-project-id
language: en
tier: pillar
order: TODO
title: "TODO"
subtitle: "TODO"
tags: ["TODO"]
# Optional fields. Omit anything that is not true or not public yet.
# github: "https://github.com/TODO"
# course: "TODO"
# score: "TODO"
# team_size: 3
# status: "TODO"
# role_highlight: "TODO"
---

## Problem

TODO

## Role

TODO

## Process

TODO

## Results

TODO

## Takeaway

TODO

## Limitations

TODO

## If I did it again

TODO
```

For smaller secondary work, use the same project frontmatter and set `tier: more`. Add the English file to `src/content/projects/en/` and the Vietnamese file to `src/content/projects/vi/` with the same `project_id`. These appear on `/projects/more` and `/vi/projects/more`, and they still use the shared detail route.

## Optional supplementary content

Add a thematic break after the main case study when a project needs supplementary material:

```md
## If I did it again

Main case-study content.

---

## Supplementary topic

Supplementary content.
```

Everything after the first `---` renders inside the localized, collapsed supplementary section. The convention works for any project and requires no component change.

## Optional project media

Keep screenshots in `src/assets/projects/<project_id>/`, then import and register them under the matching `project_id` in `src/lib/projectMedia.ts`. The registry accepts an optional hero image and gallery items with localized titles, alt text, and captions. This preserves Astro image optimization; do not move project images to `public`.
