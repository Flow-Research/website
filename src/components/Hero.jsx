import { useEffect, useRef, useState } from 'react'
import { ArrowDown } from '@phosphor-icons/react'
import styles from './Hero.module.css'

const rotatingWords = ['future', 'Ideas', 'Frontier', 'Insights', 'Cutting-edge']

export default function Hero() {
  const heroRef = useRef(null)
  const blobARef = useRef(null)
  const blobBRef = useRef(null)
  const [wordIndex, setWordIndex] = useState(0)
  const [reduceMotion, setReduceMotion] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduceMotion(media.matches)
    sync()
    media.addEventListener?.('change', sync)
    return () => media.removeEventListener?.('change', sync)
  }, [])

  useEffect(() => {
    if (reduceMotion) return
    const id = window.setInterval(() => {
      setWordIndex((i) => (i + 1) % rotatingWords.length)
    }, 2000)
    return () => window.clearInterval(id)
  }, [reduceMotion])

  useEffect(() => {
    const hero = heroRef.current
    const blobA = blobARef.current
    const blobB = blobBRef.current
    if (!hero || !blobA || !blobB) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let prefersReduced = reducedMotion.matches

    let rect = hero.getBoundingClientRect()
    let currentAX = rect.width * 0.2
    let currentAY = rect.height * 0.45
    let currentBX = rect.width * 0.8
    let currentBY = rect.height * 0.55
    let raf = 0

    const setBlob = (el, x, y) => {
      el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
    }

    const updateRect = () => { rect = hero.getBoundingClientRect() }

    const tick = () => {
      const t = performance.now() * 0.00018 // slow end-to-end movement

      // Sweep across the hero section end-to-end
      const sweepA = (Math.sin(t) + 1) / 2 // 0..1
      const sweepB = (Math.sin(t * 0.85 + 1.2) + 1) / 2
      const targetAX = rect.width * (0.08 + sweepA * 0.84)
      const targetAY = rect.height * (0.35 + Math.cos(t * 0.9) * 0.12)
      const targetBX = rect.width * (0.92 - sweepB * 0.84)
      const targetBY = rect.height * (0.58 + Math.sin(t * 0.7 + 0.8) * 0.10)

      // liquid-like easing
      currentAX += (targetAX - currentAX) * 0.025
      currentAY += (targetAY - currentAY) * 0.025
      currentBX += (targetBX - currentBX) * 0.018
      currentBY += (targetBY - currentBY) * 0.018

      setBlob(blobA, currentAX, currentAY)
      setBlob(blobB, currentBX, currentBY)

      raf = window.requestAnimationFrame(tick)
    }

    const start = () => {
      if (raf) return
      raf = window.requestAnimationFrame(tick)
    }
    const stop = () => {
      if (raf) window.cancelAnimationFrame(raf)
      raf = 0
    }

    const handleMotionChange = () => {
      prefersReduced = reducedMotion.matches
      if (prefersReduced) {
        stop()
        updateRect()
        setBlob(blobA, rect.width * 0.35, rect.height * 0.42)
        setBlob(blobB, rect.width * 0.68, rect.height * 0.56)
      } else {
        start()
      }
    }

    updateRect()
    setBlob(blobA, currentAX, currentAY)
    setBlob(blobB, currentBX, currentBY)

    window.addEventListener('resize', updateRect)
    reducedMotion.addEventListener?.('change', handleMotionChange)

    if (!prefersReduced) start()
    else handleMotionChange()

    return () => {
      stop()
      window.removeEventListener('resize', updateRect)
      reducedMotion.removeEventListener?.('change', handleMotionChange)
    }
  }, [])

  const handleScrollDown = (e) => {
    e.preventDefault()
    const next = document.getElementById('research-themes')
    if (next) {
      next.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return
    }
    window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })
  }

  return (
    <section ref={heroRef} className={styles.hero} aria-label="Research areas introduction">
      <div className={styles.liquidBg} aria-hidden="true">
        <div ref={blobARef} className={`${styles.blob} ${styles.blobA}`} />
        <div ref={blobBRef} className={`${styles.blob} ${styles.blobB}`} />
      </div>
      <div className={styles.inner}>
        <div className={styles.copy}>
          <h1 className={styles.title}>
            <span>Research the </span>
            <span className={styles.flipWord} aria-live="polite">
              <span key={wordIndex} className={styles.flipWordInner}>
                {rotatingWords[wordIndex]}.
              </span>
            </span>
            <span> Build what’s next.</span>
          </h1>
          <p className={styles.lead}>
            Flow Research is an independent research lab exploring digital autonomy, applied AI, and protocol design. We investigate emerging ideas, share our findings, and translate research into practical software built for real-world impact.
          </p>
        </div>

        <a className={styles.scrollDown} href="#research-themes" onClick={handleScrollDown}>
          <span className={styles.scrollDownText}>Scroll down</span>
          <span className={styles.scrollDownIcon} aria-hidden="true">
            <ArrowDown size={18} weight="regular" />
          </span>
        </a>
      </div>
    </section>
  )
}
