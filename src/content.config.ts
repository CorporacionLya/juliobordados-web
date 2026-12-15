import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const products = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/products' }),
  schema: z.object({
    sku: z.string(),
    title: z.string(),
    shortDescription: z.string(),
    categoryLevel1: z.string(),
    categoryLevel2: z.string(),
    categoryLevel3: z.string(),
    minOrder: z.number().int().positive(),
    featured: z.boolean().default(false),
    personalization: z.array(z.string()),
    extraPersonalization: z.array(z.string()).optional(),
    materials: z.string(),
    colors: z.array(z.string()),
    sizes: z.array(z.string()).optional(),
    images: z.array(z.string()).min(2).max(4),
    leadTime: z.string(),
  }),
});

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishDate: z.string(),
    category: z.string(),
    readTime: z.string(),
    featuredImage: z.string().optional(),
  }),
});

export const collections = { products, guides };
