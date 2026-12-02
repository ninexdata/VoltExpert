import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Elektro vodič: one Markdown file per article in src/content/vodic/.
// quarters: [] = evergreen (shown all year); [1, 4] = highlighted in Q1 and Q4.
const vodic = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/vodic' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string(),
    description: z.string().max(170),
    card: z.string(),
    icon: z.enum(['bolt', 'alert', 'home', 'search', 'calc', 'wave', 'check']),
    topic: z.enum(['kvarovi', 'zastita', 'instalacije', 'potrosnja']),
    quarters: z.array(z.number().int().min(1).max(4)),
    summary: z.string(),
    services: z.array(z.string()),
    related: z.array(z.string()),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).min(3).max(6),
    sources: z.array(z.object({ title: z.string(), url: z.string().url().optional(), note: z.string().optional() })).min(2),
    checked: z.coerce.date(),
    published: z.coerce.date(),
  }),
});

export const collections = { vodic };
