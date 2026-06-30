import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({
    pattern: '**/*.{md,mdx}',
    base: './src/content/projects',
    generateId: ({ entry }) => entry.replace(/\.(md|mdx)$/, ''),
  }),
  schema: z.object({
    project_id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    language: z.enum(['en', 'vi']),
    tier: z.enum(['featured', 'pillar']),
    order: z.number().int().positive(),
    title: z.string(),
    subtitle: z.string(),
    tags: z.array(z.string()).min(1),
    github: z.string().url().optional(),
    demo: z.string().url().optional(),
    course: z.string().optional(),
    score: z.union([z.string(), z.number()]).transform(String).optional(),
    team_size: z.union([z.string(), z.number()]).transform(String).optional(),
    status: z.string().optional(),
    role_highlight: z.string().optional(),
  }),
});

const academicProjects = defineCollection({
  loader: glob({
    pattern: '**/*.{md,mdx}',
    base: './src/content/academic-projects',
    generateId: ({ entry }) => entry.replace(/\.(md|mdx)$/, ''),
  }),
  schema: z.object({
    project_id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    language: z.enum(['en', 'vi']),
    order: z.number().int().positive(),
    title: z.string(),
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    github: z.string().url().optional(),
    course: z.string().optional(),
    year: z.union([z.string(), z.number()]).transform(String).optional(),
    status: z.string().optional(),
  }),
});

export const collections = { projects, academicProjects };
