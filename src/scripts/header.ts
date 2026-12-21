const header = document.querySelector<HTMLElement>('[data-header]')!
const shell = header.querySelector<HTMLElement>('[data-shell]')!
const triggers = header.querySelectorAll<HTMLButtonElement>('[data-menu-trigger]')
const mobile = document.getElementById('mobile-nav')!
const toggle = header.querySelector<HTMLButtonElement>('[aria-controls="mobile-nav"]')!
const submenus = mobile.querySelectorAll<HTMLButtonElement>('button[aria-controls]')
let timer: number
let hovered: HTMLButtonElement | undefined

function panel(button: HTMLButtonElement) {
  return document.getElementById(button.getAttribute('aria-controls')!)!
}

function showMenu(active?: HTMLButtonElement) {
  clearTimeout(timer)
  hovered = undefined
  shell.inert = !active
  header.toggleAttribute('data-open', !!active)
  for (const trigger of triggers) {
    trigger.ariaExpanded = String(trigger === active)
    if (active) panel(trigger).hidden = trigger !== active
  }
}

function expand(active?: HTMLButtonElement) {
  for (const button of submenus) {
    button.ariaExpanded = String(active === button)
    panel(button).hidden = active !== button
  }
}

function setMobile(open: boolean) {
  mobile.hidden = !open
  toggle.ariaExpanded = String(open)
  toggle.ariaLabel = open ? 'Close menu' : 'Open menu'
  document.body.toggleAttribute('data-mobile-open', open)
  expand()
  showMenu()
}

for (const trigger of triggers) {
  trigger.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'mouse' && trigger.ariaExpanded !== 'true') {
      showMenu(trigger)
      hovered = trigger
    }
  })
  trigger.addEventListener('click', () => {
    const close = trigger.ariaExpanded === 'true' && hovered !== trigger
    showMenu(close ? undefined : trigger)
  })
  trigger.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowDown') return
    event.preventDefault()
    showMenu(trigger)
    panel(trigger).querySelector('a')?.focus()
  })
}
for (const link of header.querySelectorAll('nav a')) {
  link.addEventListener('pointerenter', () => showMenu())
  link.addEventListener('focus', () => showMenu())
}
for (const button of submenus) {
  button.addEventListener('click', () => expand(panel(button).hidden ? button : undefined))
}

toggle.addEventListener('click', () => setMobile(!!mobile.hidden))
matchMedia('(max-width: 1180px)').addEventListener('change', () => setMobile(false))
header.addEventListener('pointerleave', () => {
  clearTimeout(timer)
  timer = window.setTimeout(() => showMenu(), 140)
})
header.addEventListener('pointerenter', () => clearTimeout(timer))
header.addEventListener('focusout', (event) => {
  if (event.relatedTarget instanceof Node && !header.contains(event.relatedTarget)) showMenu()
})
header.addEventListener('click', (event) => {
  const link = event.target instanceof Element && event.target.closest('a')
  if (!link) return
  setMobile(false)
})
document.addEventListener('pointerdown', (event) => {
  if (event.target instanceof Node && !header.contains(event.target) && !shell.inert) showMenu()
})
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return
  const active = header.querySelector<HTMLButtonElement>('[data-menu-trigger][aria-expanded="true"]')
  if (!mobile.hidden || active) {
    setMobile(false)
    const returnTo = active ?? toggle
    returnTo.focus()
  }
})
function onScroll() {
  header.toggleAttribute('data-scrolled', window.scrollY > 8)
}
window.addEventListener('scroll', onScroll, { passive: true })
onScroll()
