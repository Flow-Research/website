export const FLOW_CHAT_CONFIG = {
  name: 'Flow AI',
  status: 'Here to help you explore',
  mode: 'Site guide',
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
      label: 'Projects',
      prompt: 'What are Garden and Workstream?',
    },
    {
      id: 'initiatives',
      label: 'Our Initiatives',
      prompt: 'How can I contribute to a project?',
    },
  ],
}
