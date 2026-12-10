import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * The Back Office — field notes on running a Shopify store with AI agents.
 *
 * One Markdown file per note in `src/content/back-office/`. The file name is
 * the URL slug. The template renders the title, the short answer, the skills
 * used, the FAQ (with FAQPage JSON-LD) and the source credits from the
 * frontmatter, so the body holds only the story and the steps.
 */
const backOffice = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/back-office' }),
  schema: z.object({
    title: z.string(),
    // <title> tag, max 60 chars. Falls back to `title`.
    seoTitle: z.string().max(60).optional(),
    // 120–155 chars: used as the meta description and the listing teaser.
    description: z.string().max(160),
    // 40–60 words: the direct answer, shown first and quoted by AI assistants.
    answer: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    // Skills used in the note, as `<category>/<skill-folder>`.
    skills: z.array(z.string()).default([]),
    // Where the idea came from. Credit every community thread used.
    sources: z.array(z.object({ title: z.string(), url: z.string().url() })).default([]),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    // Work order number on the social image (No. 001, 002, ...). Never reuse one.
    no: z.number().int().positive().optional(),
    // Short task line on the work order ticket, max 24 chars, e.g. "count AI orders".
    task: z.string().max(24).optional(),
    // Stamp on the work order. Set it when the note uses a writing skill in a read-only mode.
    stamp: z.enum(['AUDIT', 'REPORT', 'PREVIEW → APPLY']).optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { 'back-office': backOffice };
