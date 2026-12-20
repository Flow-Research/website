import styles from './SimpleCardsSection.module.css'
import { programs } from '../data/programs.js'

export default function ProgramsSection() {
  return (
    <section className={`${styles.section} ${styles.sectionAlt}`} aria-labelledby="programs-heading">
      <div className={styles.inner}>
        <div className={styles.headerRow}>
          <div>
            <p className={styles.eyebrow}>Programs</p>
            <h2 id="programs-heading" className={styles.title}>Shaping the future together</h2>
            <p className={styles.description}>
              We collaborate with the academic community and partners to support foundational research and the next generation of researchers.
            </p>
          </div>
          <a className={styles.headerLink} href="https://research.google/programs-and-events/">
            See all programs
          </a>
        </div>

        <div className={styles.gridFour}>
          {programs.map((item) => (
            <a key={item.label} className={styles.card} href={item.href}>
              <div className={styles.iconWrap}>
                <img src={item.icon} alt="" aria-hidden="true" className={styles.icon} loading="lazy" />
              </div>
              <div className={styles.cardBody}>
                <h3 className={styles.cardTitle}>{item.label}</h3>
                <p className={styles.cardDesc}>{item.description}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
