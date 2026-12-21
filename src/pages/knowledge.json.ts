import { getCollection } from 'astro:content'
import { commonQuestions } from '@/data/commonQuestions'
import { joinUsCards } from '@/data/joinUs'
import type { APIRoute } from 'astro'

export const GET: APIRoute = async () => {
  const entries = [
    ...commonQuestions.map((item) => ({
      title: item.question,
      text: item.answer,
      url: '/#faq-button-' + item.id,
    })),
    ...joinUsCards.map((item) => ({ title: item.title, text: item.description, url: item.href })),
    ...(await getCollection('projects')).map(({ id, data }) => ({
      title: data.name,
      text: data.description,
      url: '/projects/' + id + '/',
    })),
    ...(await getCollection('research')).flatMap(({ data }) =>
      data.areas.map((area) => ({
        title: area.label,
        text: area.question + ' ' + data.description,
        url: '/research/' + area.id + '/',
      })),
    ),
    ...(await getCollection('resources')).map(({ id, data }) => ({
      title: data.title,
      text: data.description,
      url: data.href ?? '/resources/' + id + '/',
    })),
    ...(await getCollection('stories'))
      .filter((s) => s.body?.trim() || s.data.href)
      .map(({ id, data, body }) => ({
        title: data.title,
        text: body?.slice(0, 500) || data.category,
        url: data.href ?? '/stories/' + id + '/',
      })),
  ]
  for (const name of ['events', 'publications', 'people'] as const) {
    for (const { id, data } of await getCollection(name))
      entries.push({ title: data.title, text: data.description, url: '/' + name + '/' + id + '/' })
  }
  return Response.json(entries)
}
