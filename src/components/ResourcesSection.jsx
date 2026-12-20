import { ArrowRight, ArrowUpRight } from '@phosphor-icons/react'
import styles from './ResourcesSection.module.css'
import { resources } from '../data/resources.js'

export default function ResourcesSection() {
  return (
    <section className={styles.section} aria-labelledby="resources-heading">
      <div className={styles.inner}>
        <div className={styles.headerRow}>
          <div className={styles.headerCopy}>
            <p className={styles.eyebrow}>Resources</p>
            <h2 id="resources-heading" className={styles.title}>
              Supporting the research ecosystem
            </h2>
            <p className={styles.description}>
              Explore publications, projects, datasets, tools, and open-source work that help advance
              research and make ideas easier to build on.
            </p>
          </div>
        </div>

        <div className={styles.grid}>
          {resources.map((item) => (
            <div key={item.label} className={styles.card} role="group" aria-label={item.label}>
              <div className={styles.cardTop}>
                <div className={styles.iconWrap}>
                  <img
                    src={item.icon}
                    alt=""
                    aria-hidden="true"
                    className={styles.icon}
                    loading="lazy"
                  />
                </div>
                <span className={styles.cardIndex} aria-hidden="true">
                  {item.external ? <ArrowUpRight size={18} /> : <ArrowRight size={18} />}
                </span>
              </div>

              <div className={styles.cardBody}>
                <div className={styles.cardTitleRow}>
                  <h3 className={styles.cardTitle}>{item.label}</h3>
                  {item.external && <span className={styles.externalBadge}>External</span>}
                </div>
                <p className={styles.cardDesc}>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
