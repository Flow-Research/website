import { passages } from './search'

interface LocalModel {
  availability(): Promise<string>
  create(options: { initialPrompts: { role: 'system'; content: string }[] }): Promise<{
    prompt: (question: string, options: { signal: AbortSignal }) => Promise<string>
    destroy: () => void
  }>
}

export async function answer(question: string) {
  const matches = (await passages(question)).slice(0, 3)
  if (!matches.length)
    return {
      reply: 'I couldn’t find a match in the site content. Try a project name or a research topic.',
      sources: [],
      generated: false,
    }
  const model = (globalThis as typeof globalThis & { LanguageModel?: LocalModel }).LanguageModel
  if (model) {
    try {
      // Avoid starting a model download or sending questions to a third party.
      if ((await model.availability()) === 'available') {
        const context = matches.map((m) => m.title + ' — ' + m.text).join('\n')
        const session = await model.create({
          initialPrompts: [
            {
              role: 'system',
              content:
                'Answer questions about Flow Research in two concise sentences using only these excerpts. If unsure, say so. Do not include URLs.\n' +
                context,
            },
          ],
        })
        try {
          const reply = await session.prompt(question, { signal: AbortSignal.timeout(15000) })
          if (reply.trim()) return { reply, sources: matches, generated: true }
        } finally {
          session.destroy()
        }
      }
    } catch {
      /* The browser can revoke model access or run out of memory. */
    }
  }
  return { reply: matches[0].text, sources: matches, generated: false }
}
