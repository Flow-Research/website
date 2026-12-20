import { ArrowUpRight, DiscordLogo, GithubLogo, XLogo } from '@phosphor-icons/react'
import styles from './Footer.module.css'
import logo from '../images/logo.svg'

const footerGroups = [
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '#be-part-heading' },
      { label: 'Our Approach', href: '#be-part-heading' },
      { label: 'Research Focus', href: '#research-themes' },
      { label: 'Teams', href: '#teams-banner-heading' },
    ],
  },
  {
    title: 'Research',
    links: [
      { label: 'AI Research', href: '#research-themes' },
      { label: 'Systems & Protocols', href: '#research-themes' },
      { label: 'Perspectives', href: '#whats-happening' },
      { label: "What's happening", href: '#whats-happening' },
    ],
  },
  {
    title: 'Initiatives',
    links: [
      { label: 'Projects', href: '#projects' },
      { label: 'Experiments', href: '#whats-happening' },
      { label: 'Fellowship', href: '#impact-heading' },
      { label: 'Collaborations', href: '#impact-heading' },
    ],
  },
  {
    title: 'Connect',
    links: [
      { label: 'Join the community', href: '#impact-heading' },
      { label: 'Partner with us', href: '#impact-heading' },
      { label: 'Work with us', href: '#be-part-heading' },
      { label: 'Resources', href: '#resources-heading' },
    ],
  },
]

const socials = [
  { label: 'GitHub', href: 'https://github.com/Flow-Research', icon: GithubLogo },
  { label: 'X', href: 'https://x.com/FlowResearch_', icon: XLogo },
  { label: 'Discord', href: 'https://discord.gg/sFrGu22Rq', icon: DiscordLogo },
]

const legalLinks = []

function FooterLink({ href, external, className, children }) {
  return (
    <a
      className={className}
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
    >
      <span>{children}</span>
      {external && <ArrowUpRight size={14} className={styles.externalIcon} aria-hidden="true" />}
    </a>
  )
}

export default function Footer() {
  return (
    <footer className={styles.footer} aria-label="Site footer">
      <div className={styles.inner}>
        <div className={styles.main}>
          <div className={styles.brandBlock}>
            <a className={styles.brand} href="#page-content" aria-label="Flow Research home">
              <img src={logo} alt="Flow Research" className={styles.brandLogo} />
            </a>
            <p className={styles.tagline}>
              Advancing AI research and innovation to shape a more inclusive, responsible, and
              human-centred future.
            </p>

            <div className={styles.socials} aria-label="Social media">
              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  className={styles.socialLink}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                >
                  <Icon size={18} weight="regular" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <nav className={styles.nav} aria-label="Footer navigation">
            {footerGroups.map((group) => (
              <div className={styles.navGroup} key={group.title}>
                <h3 className={styles.navTitle}>{group.title}</h3>
                <ul className={styles.navList}>
                  {group.links.map((link) => (
                    <li key={`${group.title}-${link.label}`}>
                      <FooterLink
                        href={link.href}
                        external={link.external}
                        className={styles.navLink}
                      >
                        {link.label}
                      </FooterLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>© 2026 Flow Research. All rights reserved.</p>
          {legalLinks.length > 0 && (
            <ul className={styles.legalList}>
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <FooterLink href={link.href} external={link.external} className={styles.legalLink}>
                    {link.label}
                  </FooterLink>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className={styles.wordmarkWrap} aria-hidden="true">
        <p className={styles.wordmark}>Flow Research</p>
      </div>
    </footer>
  )
}
