import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    description: z.string(),
    year: z.union([z.string(), z.number()]).transform(String),
    role: z.string(),
    company: z.string(),
    duration: z.string(),
    status: z.string(),
    stack: z.array(z.string()),
    featured: z.boolean().default(false),
    thumbnail: z.string().min(1).optional(),
    cover: z.string().min(1).optional(),
    github: z.string().url().optional(),
    demo: z.string().url().optional(),
    order: z.number().int().nonnegative(),
    category: z.string().default('Data analysis'),
    outcome: z.string().optional(),
    visual: z.enum(['retail', 'operations', 'retention']).default('retail'),
    theme: z.enum(['mint', 'blue', 'amber']).default('mint'),
  }),
});

export const collections = { projects };
