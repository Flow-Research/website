export type Result = { title: string; text: string; url: string }
interface Pagefind {
  search: (query: string) => Promise<{
    results: Array<{ data: () => Promise<{ url: string; meta: { title: string }; excerpt: string }> }>
  }>
}
export async function search(query: string): Promise<Result[]> {
  if (import.meta.env.DEV) return passages(query)
  const path = '/pagefind/pagefind.js'
  const pagefind: Pagefind = await import(/* @vite-ignore */ path)
  const { results } = await pagefind.search(query)
  return Promise.all(
    results.slice(0, 20).map(async (hit) => {
      const { url, meta, excerpt } = await hit.data()
      return { url, title: meta.title, text: excerpt.replace(/<\/?mark>/g, '') }
    }),
  )
}

let knowledge: Promise<Result[]> | undefined
export async function passages(query: string) {
  knowledge ??= fetch('/knowledge.json')
    .then((response) => {
      if (!response.ok) throw new Error('Knowledge unavailable')
      return response.json()
    })
    .catch((error) => {
      knowledge = undefined
      throw error
    })
  const terms = new Set(query.toLowerCase().match(/[a-z0-9]+/g))
  const stopWords = 'a an to of do what is are can i how the why you about and in on it with for does me your'
  for (const word of stopWords.split(' ')) terms.delete(word)
  const rows = await knowledge
  return rows
    .map((row) => {
      const title = row.title.toLowerCase(),
        text = row.text.toLowerCase()
      let score = 0
      for (const term of terms) {
        if (title.includes(term)) score += 3
        else if (text.includes(term)) score++
      }
      return { row, score }
    })
    .filter((match) => match.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((match) => match.row)
}
