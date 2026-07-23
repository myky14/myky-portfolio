import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const seoSchema = z.object({
  title: z.string().optional(),
  description: z.string().optional(),
  image: z.string().optional(),
  keywords: z.array(z.string()).optional(),
}).optional();

const projects = defineCollection({
  loader: glob({
    pattern: '**/*.{md,mdx}',
    base: './src/content/projects',
    generateId: ({ entry }) => entry.replace(/\.(md|mdx)$/, ''),
  }),
  schema: z.object({
    project_id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    language: z.enum(['en', 'vi']),
    tier: z.enum(['featured', 'pillar', 'more']),
    order: z.number().int().min(0),
    title: z.string(),
    subtitle: z.string(),
    seo: seoSchema,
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

const pages = defineCollection({
  loader: glob({
    pattern: '*.md',
    base: './src/content/pages',
  }),
  schema: z.object({
    page_id: z.literal('home'),
    language: z.enum(['en', 'vi']),
    seo: z.object({
      title: z.string().optional(),
      description: z.string().optional(),
      image: z.string().optional(),
      keywords: z.array(z.string()).optional(),
    }).optional(),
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
        description: z.union([z.string(), z.array(z.string()).min(1)]),
        tags: z.array(z.string()).default([]),
      })),
    }),
    certifications: z.object({
      eyebrow: z.string(),
      title: z.string(),
      description: z.string(),
      labels: z.object({
        issued: z.string(),
        valid_through: z.string(),
        skills: z.string(),
        view: z.string(),
        verify: z.string(),
      }),
      items: z.array(z.object({
        id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
        title: z.string(),
        issuer: z.string(),
        issued: z.string(),
        valid_through: z.string().optional(),
        skills: z.array(z.string()).min(1).max(5),
        credential: z.string().optional(),
        verify_url: z.string().url().optional(),
        levels: z.array(z.object({
          label: z.string(),
          credential: z.string(),
        })).optional(),
      })).length(3),
    }),
    contact: z.object({
      eyebrow: z.string(),
      title: z.string(),
      body: z.string(),
      email_label: z.string(),
      linkedin_label: z.string(),
      github_label: z.string(),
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

export const collections = { projects, pages };
