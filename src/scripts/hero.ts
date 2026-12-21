const hero = document.querySelector<HTMLElement>('[data-hero]')!
const blobA = hero.querySelector<HTMLElement>('[data-blob-a]')!
const blobB = hero.querySelector<HTMLElement>('[data-blob-b]')!
const word = hero.querySelector<HTMLElement>('[data-word]')!
const words = ['future', 'Ideas', 'Frontier', 'Insights', 'Cutting-edge']
let index = 0
let timer: number
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

let rect = hero.getBoundingClientRect()
let currentAX = rect.width * 0.2
let currentAY = rect.height * 0.45
let currentBX = rect.width * 0.8
let currentBY = rect.height * 0.55
let raf = 0

const setBlob = (el: HTMLElement, x: number, y: number) => {
  el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
}

const updateRect = () => {
  rect = hero.getBoundingClientRect()
}

const tick = () => {
  const t = performance.now() * 0.00018 // slow end-to-end movement

  // Sweep across the hero section end-to-end
  const sweepA = (Math.sin(t) + 1) / 2 // 0..1
  const sweepB = (Math.sin(t * 0.85 + 1.2) + 1) / 2
  const targetAX = rect.width * (0.08 + sweepA * 0.84)
  const targetAY = rect.height * (0.35 + Math.cos(t * 0.9) * 0.12)
  const targetBX = rect.width * (0.92 - sweepB * 0.84)
  const targetBY = rect.height * (0.58 + Math.sin(t * 0.7 + 0.8) * 0.1)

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

let inView = true
const handleMotionChange = () => {
  window.clearInterval(timer)
  if (!inView) {
    stop()
    return
  }
  if (reducedMotion.matches) {
    stop()
    updateRect()
    setBlob(blobA, rect.width * 0.35, rect.height * 0.42)
    setBlob(blobB, rect.width * 0.68, rect.height * 0.56)
  } else {
    start()
    timer = window.setInterval(() => {
      index = (index + 1) % words.length
      word.textContent = words[index] + '.'
      for (const animation of word.getAnimations()) {
        animation.cancel()
        animation.play()
      }
    }, 2000)
  }
}

updateRect()
setBlob(blobA, currentAX, currentAY)
setBlob(blobB, currentBX, currentBY)

window.addEventListener('resize', updateRect)
reducedMotion.addEventListener?.('change', handleMotionChange)

handleMotionChange()

new IntersectionObserver(([entry]) => {
  if (inView !== entry.isIntersecting) {
    inView = entry.isIntersecting
    handleMotionChange()
  }
}).observe(hero)
