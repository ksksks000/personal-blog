import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const schema = z.object({
  title: z.string(),
  date: z.coerce.date(),
  summary: z.string().default(''),
  tags: z.array(z.string()).default([]),
  draft: z.boolean().default(false),
  placeholder: z.boolean().default(false),
});
const collection = (folder: string) => defineCollection({
  loader: glob({ pattern: '**/*.md', base: `./src/content/${folder}` }), schema,
});
export const collections = {
  project: collection('projects'), article: collection('articles'),
  image: collection('images'), video: collection('videos'),
};
