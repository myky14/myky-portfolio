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

For smaller secondary work, add compact entries to `src/content/academic-projects/en/` and `src/content/academic-projects/vi/` using the same `project_id`. These appear only on `/projects/more` and `/vi/projects/more`, not as full case-study detail pages.
