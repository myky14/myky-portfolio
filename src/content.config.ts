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

const pages = defineCollection({
  loader: glob({
    pattern: '*.md',
    base: './src/content/pages',
  }),
  schema: z.object({
    page_id: z.literal('home'),
    language: z.enum(['en', 'vi']),
    seo: z.object({
      title: z.string(),
      description: z.string(),
    }),
    hero: z.object({
      eyebrow: z.string(),
      greeting: z.string(),
      name: z.string(),
      role: z.string(),
      location: z.string(),
      availability: z.string(),
      tagline: z.string(),
      cta_primary: z.string(),
      cta_secondary: z.string(),
      meta: z.object({
        role: z.string(),
        location: z.string(),
        contact: z.string(),
      }),
    }),
    about: z.object({
      eyebrow: z.string(),
      title: z.string(),
      body: z.array(z.string()).min(1),
      highlights: z.array(z.object({
        label: z.string(),
        value: z.string(),
      })).default([]),
    }),
    experience: z.object({
      eyebrow: z.string(),
      title: z.string(),
      items: z.array(z.object({
        period: z.string(),
        title: z.string(),
        organization: z.string(),
        description: z.string(),
        tags: z.array(z.string()).default([]),
      })),
    }),
    contact: z.object({
      eyebrow: z.string(),
      title: z.string(),
      body: z.string(),
      email_label: z.string(),
      linkedin_label: z.string(),
    }),
    resume: z.object({
      eyebrow: z.string(),
      title: z.string(),
      body: z.string(),
      download_label: z.string(),
      unavailable_label: z.string(),
    }),
  }),
});

export const collections = { projects, academicProjects, pages };
