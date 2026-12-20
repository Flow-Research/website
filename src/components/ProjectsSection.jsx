import { useEffect, useRef, useState } from 'react'
import styles from './ProjectsSection.module.css'
import { projects } from '../data/projects.js'

function ProjectImage({ image, alt, name }) {
  return (
    <div className={styles.media}>
      {image ? (
        <img
          className={styles.image}
          src={image}
          alt={alt || `${name} project preview`}
          loading="lazy"
        />
      ) : (
        <div className={styles.placeholder} aria-label={`${name} image placeholder`} role="img">
          <div className={styles.placeholderInner}>
            <div className={styles.placeholderFrame} aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                width="28"
                height="28"
                fill="none"
                className={styles.placeholderIcon}
              >
                <path
                  d="M4 7.5A2.5 2.5 0 0 1 6.5 5h11A2.5 2.5 0 0 1 20 7.5v9a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 16.5v-9Z"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
                <path
                  d="M8.2 10.2a1.1 1.1 0 1 0 0-2.2 1.1 1.1 0 0 0 0 2.2Z"
                  fill="currentColor"
                  opacity=".75"
                />
                <path
                  d="m7 16 3.2-3.2a1 1 0 0 1 1.42 0L13 14.2l1.45-1.45a1 1 0 0 1 1.42 0L18 14.9"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <span className={styles.placeholderText}>Project image</span>
          </div>
        </div>
      )}
    </div>
  )
}

export default function ProjectsSection() {
  const conferenceRef = useRef(null)
  const [conferenceVisible, setConferenceVisible] = useState(false)

  useEffect(() => {
    const node = conferenceRef.current
    if (!node) return
    if (typeof IntersectionObserver === 'undefined') {
      setConferenceVisible(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setConferenceVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <section className={styles.section} aria-labelledby="projects-heading" id="projects">
      <div className={styles.inner}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>Projects</p>
          <div className={styles.headerRow}>
            <h2 id="projects-heading" className={styles.heading}>
              Projects are how we pressure-test the research
            </h2>
            <p className={styles.lead}>
              We build tools around the problems that surface in real work: keeping context,
              <br className={styles.lineBreak} />
              connecting the right information, reviewing results and recognising contribution.
              <br className={styles.lineBreak} />
              Garden and Workstream are at the centre of that effort.
            </p>
          </div>
        </div>

        <div className={styles.grid}>
          {projects.map((project) => (
            <article className={styles.card} key={project.id}>
              <ProjectImage image={project.image} alt={project.imageAlt} name={project.name} />
              <div className={styles.body}>
                <div className={styles.meta}>
                  <span className={styles.index}>{project.index}</span>
                  {project.label ? (
                    <>
                      <span className={styles.metaDivider} aria-hidden="true" />
                      <span className={styles.label}>{project.label}</span>
                    </>
                  ) : null}
                </div>
                <h3 className={styles.name}>{project.name}</h3>
                <p className={styles.description}>{project.description}</p>
                <div className={styles.cardActions}>
                  {project.exploreUrl ? (
                    <button
                      type="button"
                      className={`${styles.cardActionButton} ${styles.cardActionPrimary}`}
                      aria-label={`Explore ${project.name}`}
                    >
                      Explore
                    </button>
                  ) : null}
                  {project.openSourceUrl ? (
                    <button
                      type="button"
                      className={`${styles.cardActionButton} ${styles.cardActionSecondary}`}
                      aria-label={`View open source for ${project.name}`}
                    >
                      View Open Source
                    </button>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </div>

        <article
          ref={conferenceRef}
          className={`${styles.conferenceHero} ${conferenceVisible ? styles.isVisible : ''}`}
          aria-labelledby="conference-title"
        >
          <div
            className={styles.conferenceHeroMedia}
            role="img"
            aria-label="Large technology conference audience facing an illuminated stage with purple and blue lighting"
          />
          <div className={styles.conferenceHeroOverlay} aria-hidden="true" />
          <div className={styles.conferenceHeroContent}>
            <h3 id="conference-title" className={styles.conferenceHeroTitle}>
              Advancing the future of AI through African innovation.
            </h3>
            <button type="button" className={styles.conferenceHeroButton}>
              Register now
            </button>
          </div>
          <p className={styles.conferenceBrand} aria-label="Flow Research">
            <span className={styles.conferenceBrandStrong}>Flow</span> Research
          </p>
        </article>
      </div>
    </section>
  )
}
