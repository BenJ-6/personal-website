import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/projects' }),
  schema: z.object({
    name: z.string(),
    tagline: z.string(),
    description: z.string(),
    cover: z.string(),
    platform: z.enum(['web-demo', 'desktop', 'mobile']),
    features: z.array(z.string()).min(1),
    techStack: z.array(z.string()).min(1),
    github: z.url(),
    order: z.number().int().default(99),
  }),
});

const demos = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/demos' }),
  schema: z.object({
    name: z.string(),
    description: z.string(),
    cover: z.string(),
    type: z.enum(['iframe', 'external', 'media', 'github']),
    url: z.string(),
    poster: z.string().optional(),
    tags: z.array(z.string()).default([]),
    order: z.number().int().default(99),
  }),
});

export const collections = { projects, demos };
