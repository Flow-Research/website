import { GithubLogo, LinkedinLogo, YoutubeLogo, XLogo } from '@phosphor-icons/react'
import styles from './FollowAndInitiatives.module.css'

const socials = [
  { label: 'Follow us on X', href: 'https://x.com/GoogleResearch', icon: XLogo },
  { label: 'Follow us on LinkedIn', href: 'https://www.linkedin.com/showcase/googleresearch/', icon: LinkedinLogo },
  { label: 'Follow us on YouTube', href: 'https://www.youtube.com/c/GoogleResearch', icon: YoutubeLogo },
  { label: 'Follow us on GitHub', href: 'https://github.com/google-research', icon: GithubLogo },
]

const initiatives = [
  {
    name: 'Google AI',
    description: 'Discover how Google AI is committed to enriching knowledge and solving complex challenges',
    links: [
      { label: 'Products', href: 'https://ai.google/products/' },
      { label: 'Build', href: 'https://ai.google/build/' },
      { label: 'Research', href: 'https://ai.google/research/' },
      { label: 'Responsibility', href: 'https://ai.google/public-policy-perspectives/' },
      { label: 'Societal Impact', href: 'https://ai.google/societal-impact/' },
      { label: 'About', href: 'https://ai.google/our-ai-journey/?section=intro' },
    ],
  },
  {
    name: 'Google Cloud',
    description: 'High-performance infrastructure for cloud computing, data analytics & machine learning',
    links: [
      { label: 'Overview', href: 'https://cloud.google.com/' },
      { label: 'Solutions', href: 'https://cloud.google.com/solutions' },
      { label: 'Products', href: 'https://cloud.google.com/products' },
      { label: 'Pricing', href: 'https://cloud.google.com/pricing' },
      { label: 'Resources', href: 'https://cloud.google.com/resources' },
    ],
  },
  {
    name: 'Google DeepMind',
    description: 'Our mission is to build AI responsibly to benefit humanity',
    links: [
      { label: 'Models', href: 'https://deepmind.google/models/' },
      { label: 'Research', href: 'https://deepmind.google/research/' },
      { label: 'Science', href: 'https://deepmind.google/science/' },
      { label: 'About', href: 'https://deepmind.google/about/' },
    ],
  },
  {
    name: 'Google Labs',
    description: 'Explore the future of AI responsibly with Google Labs',
    links: [
      { label: 'About', href: 'https://labs.google/#about' },
      { label: 'Experiments', href: 'https://labs.google/#experiments' },
      { label: 'Stay connected', href: 'https://labs.google/#stay-connected' },
    ],
  },
]

export default function FollowAndInitiatives() {
  return (
    <section className={styles.section} aria-label="Follow us and other initiatives">
      <div className={styles.inner}>
        <div className={styles.followRow}>
          <p className={styles.followLabel}>Follow us</p>
          <ul className={styles.socials}>
            {socials.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a className={styles.socialLink} href={href} aria-label={label} target="_blank" rel="noopener noreferrer">
                  <Icon size={20} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.initiativesHeader}>
          <h2 className={styles.initiativesTitle}>Explore our other initiatives</h2>
        </div>

        <div className={styles.initiativesGrid}>
          {initiatives.map((group) => (
            <div className={styles.initiative} key={group.name}>
              <h3 className={styles.initiativeName}>{group.name}</h3>
              <p className={styles.initiativeDesc}>{group.description}</p>
              <ul className={styles.initiativeLinks}>
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a className={styles.initiativeLink} href={link.href} target="_blank" rel="noopener noreferrer">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
