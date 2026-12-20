export const FLOW_CHAT_CONFIG = {
  name: 'Flow AI',
  status: 'Here to help you explore',
  mode: 'Demo preview',
  welcomeHeadline: 'Hello. What would you like to explore?',
  welcomeText:
    "I'm Flow AI, your guide to Flow Research. Ask me about our research, initiatives, AI governance, and the future of work.",
  placeholder: 'Ask me anything...',
  starterPrompts: [
    {
      id: 'about',
      label: 'About Flow Research',
      prompt: 'What is Flow Research, and what do you do?',
    },
    {
      id: 'research',
      label: 'AI Research',
      prompt: 'What areas of artificial intelligence are you exploring?',
    },
    {
      id: 'governance',
      label: 'AI Governance',
      prompt: 'Why does responsible AI governance matter?',
    },
    {
      id: 'future-work',
      label: 'Future of Work',
      prompt: 'How is AI changing the future of work?',
    },
    {
      id: 'initiatives',
      label: 'Our Initiatives',
      prompt: 'What programmes and initiatives are you working on?',
    },
  ],
}

const DEMO_RESPONSES = [
  {
    match: ['what is flow research', 'who are you', 'about flow'],
    reply:
      "Flow Research is an African AI research and innovation organisation exploring how artificial intelligence can be developed thoughtfully and used in ways that benefit people.\n\nThis is a demo preview of the Flow AI interface. When connected to a knowledge base, it can guide visitors to the most relevant areas of Flow Research's work.",
  },
  {
    match: ['research', 'exploring', 'artificial intelligence', 'areas'],
    reply:
      "Flow Research explores questions at the intersection of AI, society, and practical systems. Public-facing themes on this site include AI research, systems and protocols, and how emerging technologies can be applied responsibly.\n\nFor the latest details, explore the Research Focus and What\u2019s happening sections on the site.",
  },
  {
    match: ['governance', 'responsible', 'ethic'],
    reply:
      "Responsible AI governance matters because AI systems can affect real people, institutions, and opportunities. Good governance helps make decisions clearer, risks easier to understand, and accountability easier to maintain.\n\nFlow Research treats responsible AI as part of building useful technology, not a separate afterthought.",
  },
  {
    match: ['future of work', 'work', 'jobs'],
    reply:
      "AI is changing how people learn, create, collaborate, and make decisions at work. The important question is not only what can be automated, but how tools can give people more agency, make contributions visible, and help them share in the value they create.\n\nFlow Research explores these questions through research, experiments, and community initiatives.",
  },
  {
    match: ['program', 'initiative', 'fellowship', 'community'],
    reply:
      "Flow Research highlights ways to get involved through project contributions, the Flow Fellowship, learning resources, and community conversations.\n\nYou can find the current options in the Join us section of this page. This demo response is a general guide and can be replaced with live programme information.",
  },
]

const FALLBACK_REPLY =
  "I can help you explore Flow Research in this demo preview. Try asking about our research focus, AI governance, the future of work, or ways to get involved.\n\nWhen connected to Flow Research\u2019s knowledge base, Flow AI will be able to provide more specific, up-to-date answers."

export function getDemoReply(message) {
  const text = message.toLowerCase()
  const found = DEMO_RESPONSES.find((entry) => entry.match.some((term) => text.includes(term)))
  return found ? found.reply : FALLBACK_REPLY
}

/**
 * Integration point for a real Flow Research assistant backend.
 * Replace this with an API call (e.g. fetch to a server endpoint) when available.
 *
 * Example:
 * const res = await fetch('/api/flow-ai', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ messages }) })
 * const data = await res.json()
 * return data.reply
 */
export async function sendMessageToFlowAI(messages) {
  const lastUser = [...messages].reverse().find((m) => m.role === 'user')
  const reply = getDemoReply(lastUser?.content || '')
  await new Promise((resolve) => setTimeout(resolve, 700 + Math.min(reply.length, 500)))
  return { reply, mode: 'demo' }
}
