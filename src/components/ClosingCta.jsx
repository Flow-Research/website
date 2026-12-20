import { ArrowRight } from '@phosphor-icons/react'
import styles from './ClosingCta.module.css'

const CTA_IMAGE =
  'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1800&q=80'

export default function ClosingCta() {
  return (
    <section className={styles.section} aria-labelledby="closing-cta-heading">
      <div className={styles.media} aria-hidden="true">
        <img
          src={CTA_IMAGE}
          alt=""
          className={styles.image}
          loading="lazy"
          decoding="async"
        />
        <div className={styles.scrim} />
      </div>

      <div className={styles.overlay}>
        <div className={styles.card}>
          <p className={styles.eyebrow}>Flow Research</p>
          <h2 id="closing-cta-heading" className={styles.title}>
            Building the future of AI starts with what we do today.
          </h2>
          <p className={styles.description}>
            Explore our research, engage with emerging ideas, and collaborate with us to shape a
            more responsible, inclusive, and human-centred AI future.
          </p>

          <div className={styles.actions}>
            <a className={styles.primaryCta} href="#projects">
              <span>Explore Our Work</span>
              <ArrowRight size={18} weight="bold" aria-hidden="true" />
            </a>
            <a className={styles.secondaryCta} href="#impact-heading">
              Partner With Us
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
