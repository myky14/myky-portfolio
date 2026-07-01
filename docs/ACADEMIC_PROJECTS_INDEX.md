# Academic and secondary projects

Academic and secondary projects are part of the same `projects` Content Collection as featured and pillar projects. They are distinguished only by:

```yaml
tier: more
```

Their bilingual files live alongside every other project:

```text
src/content/projects/en/<project_id>.md
src/content/projects/vi/<project_id>.md
```

The compact listings are generated at:

- `/projects/more`
- `/vi/projects/more`

Each entry still has a complete shared detail page:

- `/projects/[project_id]`
- `/vi/projects/[project_id]`

Adding a secondary project follows the same pairing and validation rules documented in `PROJECTS_INDEX.md`. There is no separate `academic-projects` collection, loader, schema, or route family.
