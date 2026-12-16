import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Topics a post can be filed under. Add new ones here and they get a tag page automatically.
export const TOPICS = ['life', 'music', 'photography', 'ece', 'ai', 'academics', 'projects'] as const;

const blog = defineCollection({
  // Files are named YYYY-MM-DD-slug.md; the URL is /blog/slug/.
  loader: glob({
    pattern: '**/*.{md,mdx}',
    base: './src/content/blog',
    generateId: ({ entry }) => entry.replace(/\.mdx?$/, '').replace(/^(.*\/)?\d{4}-\d{2}-\d{2}-/, '$1'),
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().optional(),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      tags: z.array(z.enum(TOPICS)).default([]),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { blog };
