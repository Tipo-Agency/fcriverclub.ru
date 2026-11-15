// Коллекция статей блога: src/content/blog/*.md (бриф авторов: docs/BLOG-BRIEF.md)
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    h1: z.string().optional(),
    rubric: z.enum(['bassejn', 'termy', 'zal', 'gruppovye', 'edinoborstva', 'yoga', 'deti', 'zdorove', 'klub']),
    date: z.coerce.date().catch(() => new Date('2026-11-01')),
    image: z.string(),
    keywords: z.array(z.string()).optional(),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
  }),
});

export const collections = { blog };
