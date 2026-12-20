export const researchThemes = [
  {
    id: 'applied-ai-sciences',
    navLabel: 'AI Research',
    title: 'AI Research',
    description:
      'How AI can be trained across many independent devices, remember and use tools over longer horizons, and model the world it acts in.',
    areas: [
      {
        label: 'Neural Computers',
        href: 'https://research.google/research-areas/google-earth-ai/',
        image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=1600&q=80',
        alt: 'Close-up of a computer processor chip on a circuit board',
      },
      {
        label: 'Decentralised Training',
        href: 'https://research.google/research-areas/health-ai/',
        image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1600&q=80',
        alt: 'Server racks with network cables in a data center',
      },
      {
        label: 'World Models',
        href: 'https://research.google/research-areas/science-ai/',
        image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=80',
        alt: 'View of Earth from space with city lights and network connections',
      },
    ],
  },
  {
    id: 'people-systems-quantum-ai',
    navLabel: 'Systems & Protocols',
    title: 'Systems & Protocols',
    description:
      'The infrastructure, incentives and protocols that let people and agents coordinate safely and share the value they create.',
    areas: [
      {
        label: 'Blockchain Engineering',
        href: 'https://research.google/research-areas/human-computer-interaction-and-visualization/',
        image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=1600&q=80',
        alt: 'Abstract blockchain network visualization with glowing blocks',
      },
      {
        label: 'Local-first Systems',
        href: 'https://research.google/research-areas/networking/',
        image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=1600&q=80',
        alt: 'Multiple personal devices on a desk representing local-first computing',
      },
      {
        label: 'Security',
        href: 'https://research.google/research-areas/quantum-computing/',
        image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1600&q=80',
        alt: 'Cybersecurity-themed circuit board with glowing electronic components',
      },
      {
        label: 'Protocol Engineering',
        href: 'https://research.google/research-areas/responsible-ai/',
        image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1600&q=80',
        alt: 'Network cables connected to infrastructure hardware',
      },
      {
        label: 'DePINs',
        href: 'https://research.google/research-areas/anti-abuse/',
        image: 'https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?auto=format&fit=crop&w=1600&q=80',
        alt: 'Wind turbines and renewable infrastructure in a field',
      },
      {
        label: 'Crypto Economics',
        href: 'https://research.google/research-areas/software-engineering/',
        image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1600&q=80',
        alt: 'Financial market charts displayed on trading screens',
      },
      {
        label: 'Economic Value and Sustainability',
        href: 'https://research.google/research-areas/software-systems/',
        image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1600&q=80',
        alt: 'Green landscape with sustainable energy infrastructure',
      },
    ],
  },
];

// Flat list useful for search (includes nav-only areas that may not appear as cards)
export const allResearchAreas = [
  ...researchThemes.flatMap((theme) =>
    theme.areas.map((area) => ({ ...area, theme: theme.title, themeId: theme.id }))
  ),
  {
    label: 'AI for Education',
    href: 'https://research.google/research-areas/ai-for-education/',
    theme: 'AI Research',
    themeId: 'applied-ai-sciences',
    description: 'Advancing learning and education with AI.',
  },
];
