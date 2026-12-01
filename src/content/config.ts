import { defineCollection, z } from 'astro:content';

const portfolio = defineCollection({
  schema: z.object({
    title: z.string(),
    images: z.array(z.object({
      src: z.string(),
      title: z.string().optional(),
      alt: z.string().optional(),
      description: z.string().optional(),
      href: z.string().optional(),
    })),
  }),
});

export const collections = { portfolio };   
