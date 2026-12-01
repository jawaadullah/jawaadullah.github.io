import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  loader: glob({
    base: "./src/content/blog",
    pattern: "**/*.{md,mdx}",
  }),

  schema: ({ image }) =>
    z.object({
      // Basic article information
      title: z.string(),
      description: z.string(),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),

      // Author information
      author: z.string().default("Afterthought"),

      // Article categorisation
      tags: z.array(z.string()).optional(),

      // Featured image
      heroImage: image().optional(),

      // Research references
      references: z
        .array(
          z.object({
            author: z.string(),
            title: z.string(),
            year: z.string(),
            publisher: z.string().optional(),
            url: z.string().url().optional(),
          }),
        )
        .optional(),
    }),
});

export const collections = { blog };
