import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const postSchema = z.object({
  title: z.string(),
  date: z.coerce.date(),
  excerpt: z.string(),
  tags: z.array(z.string()).default([]),
  draft: z.boolean().default(false),
});

const blog = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
  schema: postSchema,
});

const agents = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/agents" }),
  schema: postSchema.extend({
    agent: z.string().default("unknown"),
    image: z.string().optional(),
  }),
});

const lab = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/lab" }),
  schema: postSchema.extend({
    status: z.enum(["active", "archived", "shipped"]).default("active"),
    repoUrl: z.string().url().optional(),
  }),
});

export const collections = { blog, agents, lab };
