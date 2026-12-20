import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const featured = defineCollection({
  loader: glob({ pattern: '**/index.md', base: './src/content/featured' }),
  schema: ({ image }) =>
    z.object({
      date: z.coerce.date(),
      title: z.string(),
      cover: image(),
      github: z.string().optional().default(''),
      external: z.string().optional().default(''),
      cta: z.string().optional(),
      tech: z.array(z.string()).default([]),
    }),
});

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    date: z.coerce.date(),
    title: z.string(),
    github: z.string().optional().default(''),
    external: z.string().optional().default(''),
    ios: z.string().optional(),
    android: z.string().optional(),
    tech: z.array(z.string()).default([]),
    company: z.string().optional().default(''),
    showInProjects: z.boolean().optional().default(true),
  }),
});

const jobs = defineCollection({
  loader: glob({ pattern: '**/index.md', base: './src/content/jobs' }),
  schema: z.object({
    date: z.coerce.date(),
    title: z.string(),
    company: z.string(),
    location: z.string().optional(),
    range: z.string(),
    url: z.string(),
  }),
});

export const collections = { featured, projects, jobs };
