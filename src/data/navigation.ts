import { getCollection } from 'astro:content'

export const topNav = [
  { id: 'research', label: 'Research', href: '#research-themes' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'resources', label: 'Resources', href: '#resources' },
  { id: 'learn', label: 'Learn', href: '/resources/start-here/' },
  { id: 'careers', label: 'Get involved', href: '#impact-heading' },
  { id: 'blog', label: 'Stories', href: '#whats-happening' },
  { id: 'about', label: 'About', href: '#be-part-heading' },
]

export async function navigation() {
  const themes = await getCollection('research')
  const resources = await getCollection('resources')
  const researchMenu = {
    id: 'research',
    eyebrow: 'Research',
    heading: 'Explore our research',
    cta: { label: 'View projects', href: '#projects' },
    groups: themes
      .sort((a, b) => a.data.order - b.data.order)
      .map(({ data }) => ({
        title: data.title,
        items: data.areas.map((area) => ({ ...area, href: '/research/' + area.id + '/' })),
      })),
  }
  const resourcesMenu = {
    id: 'resources',
    eyebrow: 'Resources',
    heading: 'Explore the lab',
    cta: { label: 'Browse resources', href: '#resources' },
    items: resources
      .sort((a, b) => a.data.order - b.data.order)
      .map(({ id, data }) => ({
        label: data.title,
        description: data.description,
        icon: data.icon,
        href: data.href ?? '/resources/' + id + '/',
      })),
    featured: {
      eyebrow: 'Featured',
      title: 'Garden',
      description: 'A shared workspace for people and AI agents.',
      href: '/projects/garden/',
      icon: '/assets/icons/projects_nav.svg',
    },
  }
  return { researchMenu, resourcesMenu }
}
