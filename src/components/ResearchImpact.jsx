import { ArrowRight, DiscordLogo } from '@phosphor-icons/react'
import shared from './SimpleCardsSection.module.css'
import styles from './ResearchImpact.module.css'
import { joinUsCards } from '../data/joinUs.js'

export default function ResearchImpact() {
  return (
    <section className={shared.section} aria-labelledby="impact-heading">
      <div className={shared.inner}>
        <div className={styles.layout}>
          <div className={styles.copy}>
            <p className={shared.eyebrow}>Join us</p>
            <h2 id="impact-heading" className={`${shared.title} ${styles.title}`}>
              The lab is open to
              <br />
              conversation, scrutiny, and
              <br />
              serious collaboration.
            </h2>
            <p className={shared.description}>
              If a question, project or idea here resonates, there is a place to begin. You might write code,
              investigate a problem, improve a design or help someone understand a difficult idea.
            </p>
          </div>

          <div className={styles.bento} aria-label="Ways to get involved">
            {joinUsCards.map((item) => (
              <article
                key={item.id}
                className={[
                  styles.tile,
                  item.featured ? styles.tileFeatured : '',
                  item.wide ? styles.tileWide : '',
                  item.tone === 'soft' ? styles.tileSoft : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                {item.cover && (
                  <div className={styles.tileCover}>
                    <img src={item.cover} alt={item.coverAlt || ''} className={styles.tileCoverImage} loading="lazy" />
                    <span className={styles.tileCoverScrim} aria-hidden="true" />
                  </div>
                )}

                <div className={styles.tileContent}>
                  {item.number ? (
                    <span className={styles.tileNumber}>{item.number}</span>
                  ) : (
                    <span className={styles.tileEyebrow}>{item.eyebrow}</span>
                  )}

                  <h3 className={styles.tileTitle}>
                    {item.icon === 'discord' && (
                      <DiscordLogo size={28} weight="fill" className={styles.tileTitleIcon} aria-hidden="true" />
                    )}
                    {item.title}
                  </h3>
                  <p className={styles.tileDesc}>{item.description}</p>

                  {item.href ? (
                    <a
                      className={styles.tileAction}
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                    >
                      {item.action}
                      <ArrowRight size={16} weight="bold" aria-hidden="true" />
                    </a>
                  ) : (
                    <button type="button" className={styles.tileAction}>
                      {item.action}
                      <ArrowRight size={16} weight="bold" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
