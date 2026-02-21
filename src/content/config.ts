import { defineCollection, z } from 'astro:content';

const puttersCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    // Note: 'slug' is a reserved field in Astro 5 content collections
    // We keep it in frontmatter for compatibility but access it via entry.id
    slug: z.string().optional(),
    year: z.number(),
    family: z.string(),
    type: z.enum(['blade', 'mid-mallet', 'mallet']),
    priceRange: z.string(),
    dataConfidence: z.string(),
    lastUpdated: z.string(),
    era: z.string(),
    productionStatus: z.string(),
    // Optional extended fields
    originalRetailPrice: z.string().optional(),
    material: z.string().optional(),
    faceTechnology: z.string().optional(),
    neckHostel: z.string().optional(),
    balance: z.string().optional(),
    weightTechnology: z.string().optional(),
    standardGrip: z.string().optional(),
    description: z.string().optional(),
    comparableModels: z.array(z.string()).optional(),
    tags: z.array(z.string()).optional(),
  }),
});

export const collections = {
  putters: puttersCollection,
};
