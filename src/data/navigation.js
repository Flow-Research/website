export const researchAreasNav = [
  {
    title: 'AI Research',
    items: [
      { label: 'AI for Education', href: '#', icon: '/assets/icons/ai_for_education_nav.svg', alt: 'AI for Education icon' },
      { label: 'Neural Computers', href: '#', icon: '/assets/icons/earth_AI_nav.svg', alt: 'Neural Computers icon' },
      { label: 'Decentralised Training', href: '#', icon: '/assets/icons/health_AI_nav.svg', alt: 'Decentralised Training icon' },
      { label: 'World Models', href: '#', icon: '/assets/icons/science_AI_nav.svg', alt: 'World Models icon' },
    ],
  },
  {
    title: 'Systems & Protocols',
    items: [
      { label: 'Blockchain Engineering', href: '#', icon: '/assets/icons/human_computer_interaction_nav.svg', alt: 'Blockchain Engineering icon' },
      { label: 'Local-first Systems', href: '#', icon: '/assets/icons/networking_nav.svg', alt: 'Local-first Systems icon' },
      { label: 'Security', href: '#', icon: '/assets/icons/quantum_AI_nav.svg', alt: 'Security icon' },
      { label: 'Protocol Engineering', href: '#', icon: '/assets/icons/responsible_AI_nav.svg', alt: 'Protocol Engineering icon' },
      { label: 'DePINs', href: '#', icon: '/assets/icons/anti_abuse_nav.svg', alt: 'DePINs icon' },
      { label: 'Crypto Economics', href: '#', icon: '/assets/icons/software_engineering_nav.svg', alt: 'Crypto Economics icon' },
      { label: 'Economic Value and Sustainability', href: '#', icon: '/assets/icons/software_systems_nav.svg', alt: 'Economic Value and Sustainability icon' },
    ],
  },
];

export const learnMoreNav = [
  { label: 'Publications', href: '#', icon: '/assets/icons/publications_nav.svg', alt: 'Publications icon' },
  { label: 'Projects', href: '#', icon: '/assets/icons/projects_nav.svg', alt: 'Projects icon' },
];

export const resourcesNav = [
  { label: 'Datasets', description: 'Access high-quality datasets to accelerate your research.', href: '#', icon: '/assets/icons/dataset_nav.svg', alt: 'Datasets icon' },
  { label: 'Tools & services', description: 'Explore our latest AI models and products.', href: '#', icon: '/assets/icons/models_products_nav.svg', alt: 'Tools and services icon' },
  { label: 'Open source', description: 'Discover open-source code and collaborate with the community.', href: '#', icon: '/assets/icons/software_engineering_nav.svg', alt: 'Open source icon' },
  { label: 'Dive Deeper', description: 'Get detailed AI feedback on complex documents', href: '#', icon: '/assets/icons/deep_review_nav.svg', alt: 'Deep Review icon', external: true },
];

export const careersNav = [
  { label: 'Faculty programs', description: 'Participating in the academic research community through meaningful engagement with university faculty.', href: '#', icon: '/assets/icons/faculty_programs_nav.svg', alt: 'Faculty programs icon' },
  { label: 'Student programs', description: 'Supporting the next generation of researchers through a wide range of programming.', href: '#', icon: '/assets/icons/student_programs_nav.svg', alt: 'Student programs icon' },
  { label: 'R&D programs', description: 'Collaborating with industry and academic experts to support foundational science and innovation.', href: '#', icon: '/assets/icons/RD-programs_nav_f.svg', alt: 'R&D programs icon' },
  { label: 'Locations', description: 'Find your place in our global offices and research labs.', href: '#', icon: '/assets/icons/locations_nav.svg', alt: 'Locations icon' },
];

export const aboutNav = [
  { label: 'People', description: 'Our researchers drive advancements in computer science through both fundamental and applied research.', href: '#', icon: '/assets/icons/earth_AI_nav.svg', alt: 'People icon' },
  { label: 'Teams', description: "Collaborative groups tackling the world's most challenging AI problems.", href: '#', icon: '/assets/icons/teams_nav.svg', alt: 'Teams icon' },
];

export const topNav = [
  { id: 'research', label: 'Research', href: '#' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'resources', label: 'Resources', href: '#' },
  { id: 'learn', label: 'Learn', href: '#' },
  { id: 'careers', label: 'Careers', href: '#' },
  { id: 'blog', label: 'Blog', href: '#whats-happening' },
  { id: 'about', label: 'About', href: '#' },
];

export const researchMenu = {
  id: 'research',
  eyebrow: 'Research',
  heading: 'Explore our research',
  cta: { label: 'View projects', href: '#projects' },
  groups: researchAreasNav,
};

export const resourcesMenu = {
  id: 'resources',
  eyebrow: 'Resources',
  heading: 'Tools, data, and open source',
  cta: { label: 'Browse resources', href: '#resources' },
  items: resourcesNav,
  featured: {
    eyebrow: 'Featured',
    title: 'Dive Deeper',
    description: 'Get detailed AI feedback on complex documents.',
    href: '#',
    icon: '/assets/icons/deep_review_nav.svg',
    external: true,
  },
};

