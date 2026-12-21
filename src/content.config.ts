import { defineCollection } from 'astro:content'
import { file, glob } from 'astro/loaders'
import { z } from 'astro/zod'

const markdown = (name: string) => glob({ pattern: '**/*.md', base: './src/content/' + name })
const webUrl = z.url({ protocol: /^https?$/ })
const summary = z.object({ title: z.string(), description: z.string() })
const research = defineCollection({
  loader: file('src/content/research.json'),
  schema: z.object({
    order: z.number(),
    navLabel: z.string(),
    title: z.string(),
    description: z.string(),
    areas: z.array(
      z.object({
        id: z.string().regex(/^[a-z0-9-]+$/),
        label: z.string(),
        image: z.string(),
        alt: z.string(),
        icon: z.string(),
        question: z.string(),
      }),
    ),
  }),
})
const projects = defineCollection({
  loader: markdown('projects'),
  schema: z.object({
    index: z.string(),
    name: z.string(),
    label: z.string(),
    description: z.string(),
    openSourceUrl: webUrl,
  }),
})
const resources = defineCollection({
  loader: markdown('resources'),
  schema: summary.extend({
    order: z.number(),
    icon: z.string(),
    href: z.union([webUrl, z.string().regex(/^\/(?!\/)/)]).optional(),
  }),
})
const publications = defineCollection({
  loader: markdown('publications'),
  schema: summary.extend({
    authors: z.array(z.string()).min(1),
    date: z.coerce.date(),
    url: webUrl.optional(),
  }),
})
const people = defineCollection({ loader: markdown('people'), schema: summary.extend({ role: z.string() }) })
const events = defineCollection({
  loader: markdown('events'),
  schema: summary.extend({
    date: z.coerce.date(),
    location: z.string(),
    registration: webUrl.optional(),
  }),
})
const stories = defineCollection({
  loader: markdown('stories'),
  schema: z.object({
    order: z.number(),
    title: z.string(),
    category: z.string(),
    date: z.string(),
    readingTime: z.string(),
    image: z.string(),
    alt: z.string(),
    featured: z.boolean().default(false),
    href: webUrl.optional(),
  }),
})
export const collections = { research, projects, resources, publications, people, events, stories }
