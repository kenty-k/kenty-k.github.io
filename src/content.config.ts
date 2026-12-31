/**
 * Content collections. Every Markdown file under src/content/ is validated against
 * these schemas at build time — a typo in a field name or a malformed URL fails the build.
 * How to add content: docs/CONTENT_GUIDE.md
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Text in both languages. */
const bilingual = z.strictObject({ en: z.string().min(1), ja: z.string().min(1) });

/** A URL, or '' / omitted when there is nothing to link yet (the link is then hidden). */
const optionalUrl = z
  .union([z.literal(''), z.url({ protocol: /^https?$/ })])
  .optional()
  .transform((v) => v || undefined);

const emptyToUndefined = (v: unknown) => (v === '' || v === null ? undefined : v);

const about = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/about' }),
  schema: z.strictObject({
    /** Hero headline sentence. */
    headline: z.string(),
    /** One or two sentences under the headline; also the Quick Profile intro. */
    intro: z.string(),
    /** Used for <meta name="description"> and link previews (≤ 160 characters). */
    metaDescription: z.string().max(160),
    /** Short statements shown beside the About text (personal views). */
    beliefs: z.array(z.strictObject({ label: z.string(), text: z.string() })).default([]),
  }),
});

const publications = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/publications' }),
  schema: ({ image }) =>
    z.strictObject({
      title: z.string(),
      /** In publication order, exactly as printed on the paper. */
      authors: z.array(z.string()).min(1),
      /** The author name to emphasise. */
      highlightAuthor: z.string().default('Kento Kawai'),
      venue: z.string(),
      venueShort: z.string().optional(),
      year: z.number().int().min(2000).max(2100),
      kind: z.enum(['paper', 'challenge-report', 'preprint', 'thesis']).default('paper'),
      /** Plain-language summary for non-specialists. */
      summary: bilingual,
      /** One precise sentence for specialists (method, baseline, result). */
      technical: bilingual.optional(),
      pdfUrl: optionalUrl,
      arxivUrl: optionalUrl,
      projectUrl: optionalUrl,
      githubUrl: optionalUrl,
      doiUrl: optionalUrl,
      bibtex: z.string().optional(),
      /** Thumbnail in src/assets/publications/ — only material you have the right to use. */
      image: z.preprocess(emptyToUndefined, image().optional()),
      imageAlt: bilingual.optional(),
      imageCredit: z.string().optional(),
      featured: z.boolean().default(false),
      /** true = never built into the public site. */
      draft: z.boolean().default(false),
    }),
});

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.strictObject({
      title: z.string(),
      titleJa: z.string().optional(),
      tagline: bilingual.optional(),
      category: z.string(),
      /** Featured projects get the large showcase layout. */
      featured: z.boolean().default(false),
      order: z.number().default(100),
      /** Only 'published' entries are built. */
      status: z.enum(['published', 'draft']).default('draft'),
      /** Shown as "Independent project" — keeps personal work apart from employment. */
      independent: z.boolean().default(true),
      description: bilingual,
      technologies: z.array(z.string()).default([]),
      demoUrl: optionalUrl,
      projectUrl: optionalUrl,
      githubUrl: optionalUrl,
      /** Screenshot in src/assets/projects/. */
      image: z.preprocess(emptyToUndefined, image().optional()),
      imageAlt: bilingual.optional(),
      /** What the screenshot shows, stated under it. */
      imageCaption: bilingual.optional(),
      /** Credit for third-party material visible in the screenshot. */
      imageCredit: z.string().optional(),
      /** A demo to spotlight inside the project. */
      spotlight: z
        .strictObject({
          title: z.string(),
          label: bilingual,
          description: bilingual,
          steps: z.array(bilingual).default([]),
          note: bilingual.optional(),
          url: z.url(),
        })
        .optional(),
      /** Scope note shown above the demo list (what the demos can and cannot do). */
      demosNote: bilingual.optional(),
      /**
       * true = list the demos from src/data/orimiru-demos.json (kept in step with the live
       * site by `npm run sync:orimiru`) instead of the hand-written `demos` below.
       */
      syncedDemos: z.boolean().default(false),
      /** Demo ids to leave out of the synced list, e.g. ['robot-rl']. */
      excludeDemos: z.array(z.string()).default([]),
      /** Id of the demo shown in the spotlight above the list (not repeated in it). */
      spotlightDemoId: z.string().optional(),
      /** Further live demos, listed as compact rows. */
      demos: z
        .array(
          z.strictObject({
            title: z.string(),
            description: bilingual,
            url: z.url(),
            beta: z.boolean().default(false),
          }),
        )
        .default([]),
    }),
});

const experience = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/experience' }),
  schema: z.strictObject({
    kind: z.enum(['experience', 'education']),
    organization: bilingual,
    role: bilingual,
    /** Free text such as "2025" or "Apr 2025". Omit when not confirmed — nothing is shown. */
    start: z.string().optional(),
    end: z.string().optional(),
    current: z.boolean().default(false),
    note: bilingual.optional(),
    url: optionalUrl,
    order: z.number().default(100),
    draft: z.boolean().default(false),
  }),
});

const interests = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/interests' }),
  schema: z.discriminatedUnion('group', [
    /** Research area: a title, a one-sentence goal and its topics. */
    z.strictObject({
      group: z.literal('research'),
      title: bilingual,
      goal: bilingual,
      topics: z.array(z.string()).default([]),
      order: z.number().default(100),
    }),
    /** Beyond research: short personal interests. */
    z.strictObject({
      group: z.literal('beyond'),
      items: z.array(z.strictObject({ title: bilingual, note: bilingual.optional() })),
    }),
    /** Open questions being explored. */
    z.strictObject({
      group: z.literal('exploring'),
      items: z.array(z.strictObject({ question: bilingual, lens: z.enum(['technical', 'business']) })),
    }),
  ]),
});

export const collections = { about, publications, projects, experience, interests };
