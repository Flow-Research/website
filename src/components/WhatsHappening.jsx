import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight } from '@phosphor-icons/react'
import styles from './WhatsHappening.module.css'
import { whatsHappening } from '../data/whatsHappening.js'

function getScrollAmount(track) {
  const card = track.querySelector('[data-carousel-item]')
  if (!card) return track.clientWidth
  const gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap || '0') || 0
  return card.getBoundingClientRect().width + gap
}

export default function WhatsHappening() {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(true)
  const [isVisible, setIsVisible] = useState(false)

  const updateControls = () => {
    const track = trackRef.current
    if (!track) return
    const maxScrollLeft = track.scrollWidth - track.clientWidth
    setCanPrev(track.scrollLeft > 8)
    setCanNext(track.scrollLeft < maxScrollLeft - 8)
  }

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    updateControls()

    const onScroll = () => updateControls()
    track.addEventListener('scroll', onScroll, { passive: true })

    let resizeObserver
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => updateControls())
      resizeObserver.observe(track)
    }

    window.addEventListener('resize', updateControls)
    return () => {
      track.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', updateControls)
      if (resizeObserver) resizeObserver.disconnect()
    }
  }, [])

  useEffect(() => {
    const node = sectionRef.current
    if (!node) return
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true)
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const scrollByStep = (direction) => {
    const track = trackRef.current
    if (!track) return
    const amount = getScrollAmount(track)
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    track.scrollBy({ left: direction * amount, behavior: prefersReduced ? 'auto' : 'smooth' })
  }

  return (
    <section
      ref={sectionRef}
      id="whats-happening"
      className={`${styles.section} ${isVisible ? styles.sectionVisible : ''}`}
      aria-labelledby="whats-happening-heading"
    >
      <div className={styles.inner}>
        <div className={styles.headerRow}>
          <div className={styles.headerCopy}>
            <h2 id="whats-happening-heading" className={styles.title}>
              What&apos;s happening
            </h2>
            <p className={styles.description}>
              Discover what we&apos;re researching, building, and exploring at the intersection of AI,
              society, and the future of work.
            </p>
          </div>

          <div className={styles.nav} aria-label="Carousel navigation">
            <button
              type="button"
              className={styles.navButton}
              aria-label="Previous stories"
              onClick={() => scrollByStep(-1)}
              disabled={!canPrev}
            >
              <ArrowLeft size={18} weight="regular" aria-hidden="true" />
            </button>
            <button
              type="button"
              className={styles.navButton}
              aria-label="Next stories"
              onClick={() => scrollByStep(1)}
              disabled={!canNext}
            >
              <ArrowRight size={18} weight="regular" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className={styles.carousel}>
          <div className={styles.track} ref={trackRef} aria-label="What’s happening stories">
            {whatsHappening.map((item, index) => (
              <article
                key={item.id}
                data-carousel-item
                className={`${styles.card} ${item.featured ? styles.cardFeatured : ''}`}
                style={{ '--reveal-delay': `${Math.min(index * 70, 280)}ms` }}
              >
                <a
                  className={styles.cardLink}
                  href={item.href}
                  aria-label={`Read: ${item.title}`}
                  onClick={(e) => {
                    if (!item.href || item.href === '#') e.preventDefault()
                  }}
                >
                  <div className={styles.media}>
                    <img
                      className={styles.image}
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      decoding="async"
                      draggable="false"
                    />
                  </div>

                  <div className={styles.cardBody}>
                    <p className={styles.meta}>
                      <span className={styles.category}>{item.category}</span>
                      {(item.date || item.readingTime) && (
                        <span className={styles.metaDetail}>
                          {[item.date, item.readingTime].filter(Boolean).join(' · ')}
                        </span>
                      )}
                    </p>
                    <h3 className={styles.cardTitle}>{item.title}</h3>
                    <span className={styles.cardCta} aria-hidden="true">
                      <span className={styles.cardCtaText}>Read story</span>
                      <ArrowRight size={18} weight="regular" />
                    </span>
                  </div>
                </a>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
