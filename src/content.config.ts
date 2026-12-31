import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const posts = defineCollection({
  loader: glob({
    pattern: "*.md",
    base: "./src/posts",
    // 2025-03-06-inductive-bias.md -> /posts/inductive-bias/
    generateId: ({ entry }) => entry.replace(/^\d{4}-\d{2}-\d{2}-|\.md$/g, ""),
  }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    categories: z.array(z.string()).default([]),
  }),
});

export const collections = { posts };
