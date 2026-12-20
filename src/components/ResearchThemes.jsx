import { useEffect, useMemo, useState } from 'react'
import { ArrowRight } from '@phosphor-icons/react'
import styles from './ResearchThemes.module.css'
import { researchThemes } from '../data/researchAreas.js'

export default function ResearchThemes() {
  const [activeId, setActiveId] = useState(researchThemes[0].id)
  const [filter, setFilter] = useState('')

  useEffect(() => {
    const handler = (e) => {
      const q = (e.detail?.query || '').trim()
      setFilter(q)
      // scroll to themes when a search happens
      if (q) {
        const el = document.getElementById('research-themes')
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }
    window.addEventListener('research:filter', handler)
    return () => window.removeEventListener('research:filter', handler)
  }, [])

  // Track active section on scroll
  useEffect(() => {
    const ids = researchThemes.map((t) => t.id)
    const observers = []
    const visible = new Map()

    const update = () => {
      // pick the topmost visible section
      let bestId = ids[0]
      let bestTop = Infinity
      ids.forEach((id) => {
        const entry = visible.get(id)
        if (entry && entry.isIntersecting) {
          if (entry.top < bestTop) {
            bestTop = entry.top
            bestId = id
          }
        }
      })
      // fallback: based on scroll position
      if (bestTop === Infinity) {
        let current = ids[0]
        ids.forEach((id) => {
          const el = document.getElementById(id)
          if (!el) return
          const rect = el.getBoundingClientRect()
          if (rect.top <= 140) current = id
        })
        bestId = current
      }
      setActiveId(bestId)
    }

    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            visible.set(id, { isIntersecting: entry.isIntersecting, top: entry.boundingClientRect.top })
          })
          update()
        },
        { rootMargin: '-15% 0px -60% 0px', threshold: [0, 0.1] }
      )
      obs.observe(el)
      observers.push(obs)
    })

    return () => observers.forEach((o) => o.disconnect())
  }, [])

  const normalized = filter.toLowerCase()

  const filteredThemes = useMemo(() => {
    if (!normalized) return researchThemes
    return researchThemes
      .map((theme) => {
        const themeMatch =
          theme.title.toLowerCase().includes(normalized) ||
          theme.description.toLowerCase().includes(normalized)
        const areas = themeMatch
          ? theme.areas
          : theme.areas.filter((a) => a.label.toLowerCase().includes(normalized))
        return { ...theme, areas }
      })
      .filter((theme) => theme.areas.length > 0)
  }, [normalized])

  const totalMatches = filteredThemes.reduce((sum, t) => sum + t.areas.length, 0)

  const handleNavClick = (e, id) => {
    e.preventDefault()
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      // update hash without jump
      window.history.pushState(null, '', `#${id}`)
    }
  }

  return (
    <section className={styles.section} id="research-themes" aria-labelledby="research-themes-heading">
      <div className={styles.inner}>
        <aside className={styles.rail} aria-label="Research themes navigation">
          <p className={styles.eyebrow} id="research-themes-heading">Research Focus</p>
          <nav aria-label="Jump to research theme">
            <ul className={styles.themeNav}>
              {researchThemes.map((theme) => (
                <li key={theme.id}>
                  <a
                    href={`#${theme.id}`}
                    className={`${styles.themeNavLink} ${activeId === theme.id ? styles.themeNavLinkActive : ''}`}
                    aria-current={activeId === theme.id ? 'true' : undefined}
                    onClick={(e) => handleNavClick(e, theme.id)}
                  >
                    {theme.navLabel}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <div className={styles.content}>
          {filter && (
            <div className={styles.filterNote} role="status" aria-live="polite">
              <span>
                Showing <strong>{totalMatches}</strong> {totalMatches === 1 ? 'result' : 'results'} for &quot;<strong>{filter}</strong>&quot;
              </span>
              <button type="button" className={styles.clearFilter} onClick={() => setFilter('')}>
                Clear filter
              </button>
            </div>
          )}

          {filteredThemes.length === 0 ? (
            <p className={styles.noResults}>
              No research areas match &quot;<strong>{filter}</strong>&quot;. Try a different search term, or clear the filter to see all areas.
            </p>
          ) : (
            filteredThemes.map((theme) => (
              <div key={theme.id} id={theme.id} className={styles.themeBlock}>
                <div className={styles.themeHeader}>
                  <h2 className={styles.themeTitle}>{theme.title}</h2>
                  <p className={styles.themeDesc}>{theme.description}</p>
                </div>
                <div
                  className={`${styles.cardsGrid} ${theme.areas.length === 3 ? styles.cardsGridThree : ''}`}
                >
                  {theme.areas.map((area) => (
                    <div key={area.label} className={styles.card}>
                      <div className={styles.cardMedia}>
                        <img
                          className={styles.cardImage}
                          src={area.image}
                          alt={area.alt}
                          loading="lazy"
                          decoding="async"
                          width="800"
                          height="600"
                        />
                      </div>
                      <h3 className={styles.cardTitle}>{area.label}</h3>
                      <span className={styles.cardCta}>
                        <span>Learn more</span>
                        <ArrowRight size={16} className={styles.cardCtaIcon} aria-hidden="true" />
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  )
}
