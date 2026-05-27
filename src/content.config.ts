import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    h1: z.string(),
    description: z.string(),
    excerpt: z.string(),
    publishDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    cluster: z.enum(['6aus49', 'eurojackpot', 'erklaerungen']),
    pageType: z.enum(['hub', 'priority', 'supporting']),
    isPriority: z.boolean().default(false),
    mainKeyword: z.string(),
    readMinutes: z.number(),
    author: z.string().default('Redaktion'),
    relatedLinks: z.array(z.object({
      url: z.string(),
      label: z.string(),
    })).optional(),
    useFrequenzData: z.enum(['6aus49', 'eurojackpot']).optional(),
    faqs: z.array(z.object({
      question: z.string(),
      answer: z.string(),
    })).optional(),
  }),
});

export const collections = { blog };
