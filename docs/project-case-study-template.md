# Project case-study template

Copy the example below into `src/content/projects/<project-name>.md`, then replace every `TODO` before presenting the project as complete. Files in this documentation folder are not loaded by Astro’s project collection.

```md
---
# Public project title shown on cards, listings, and the case-study page.
title: TODO
# Unique lowercase URL segment. Use letters, numbers, and hyphens only.
slug: TODO-project-slug
# One or two factual sentences describing the question, work, and intended value.
description: TODO
# Year the work was completed or last materially updated.
year: TODO
# Your actual role in the project, such as Data Analyst or Analytics Intern.
role: TODO
# Organization, course, client, or "Independent Project". Do not imply a client engagement that did not occur.
company: TODO
# Honest working duration, such as "2 weeks" or "January–February 2026".
duration: TODO
# Current state, such as Draft, In progress, Complete, or Archived.
status: Draft
# Tools genuinely used. Keep names specific and avoid planned tools.
stack:
  - TODO
# Set true only when the project should appear on the homepage.
featured: false
# Optional public asset paths. Omit either field until the corresponding file exists.
# thumbnail: /projects/TODO/thumbnail.webp
# cover: /projects/TODO/cover.webp
# Optional URLs. Omit them until the destinations are public and project-specific.
# github: https://github.com/TODO
# demo: https://TODO.example.com
# Unique non-negative number controlling archive and previous/next order.
order: TODO
# Short discipline label shown on project cards.
category: TODO
# Optional verified finding. Omit this until analysis supports the wording.
# outcome: TODO
# Abstract visual variant used when no cover exists: retail, operations, or retention.
visual: retail
# Card accent variant: mint, blue, or amber.
theme: mint
---

## Overview

TODO: Summarize the project context, your contribution, and what the reader will learn.

## Problem

TODO: State the decision or user problem without inventing business impact.

## Objectives

- TODO: Add specific, testable analysis objectives.

## Dataset

TODO: Document the source, license or access conditions, grain, relevant fields, date coverage, limitations, and any privacy treatment.

## Process

TODO: Explain profiling, cleaning, transformation, analysis, validation, visualization, and review steps in the order performed.

## Architecture

TODO: Describe the real data flow, model, workbook structure, or reporting architecture. Add a diagram only when available.

## Implementation

TODO: Explain important SQL, Python, spreadsheet, BI-model, or dashboard decisions. Link to evidence where possible.

## Challenges

TODO: Describe genuine constraints, tradeoffs, failed approaches, and how they were handled.

## Results

TODO: Report only findings supported by the final analysis. Distinguish observations from recommendations.

## Metrics

TODO: Add verified values with definitions, units, time periods, and calculation methods. Remove this section if no meaningful metrics apply.

## Gallery

TODO: Add accessible screenshots or diagrams with useful captions and alt text.

## Lessons Learned

TODO: Record concrete technical and analytical lessons, plus what you would improve next.
```

Before publishing, confirm that every claim can be traced to the dataset, code, workbook, or project notes. Remove unused sections rather than filling them with generic prose.
