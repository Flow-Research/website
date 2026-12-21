import rss from '@astrojs/rss'
import { getCollection } from 'astro:content'
import type { APIRoute } from 'astro'
export const GET: APIRoute = async ({ site }) => {
  const stories = (await getCollection('stories')).filter((s) => s.body?.trim() || s.data.href)
  const publications = await getCollection('publications')
  const themes = await getCollection('research')
  return rss({
    site: site!,
    title: 'Flow Research',
    description: 'Research questions, publications and stories from Flow Research.',
    items: [
      ...stories
        .sort((a, b) => a.data.order - b.data.order)
        .map(({ id, data }) => ({
          title: data.title,
          description: data.category,
          link: data.href ?? `/stories/${id}/`,
        })),
      ...publications.map(({ id, data }) => ({
        title: data.title,
        description: data.description,
        pubDate: data.date,
        link: `/publications/${id}/`,
      })),
      ...themes.flatMap(({ data }) =>
        data.areas.map((area) => ({
          title: area.label,
          description: area.question,
          link: `/research/${area.id}/`,
        })),
      ),
    ],
  })
}
