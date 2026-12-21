const section = document.getElementById('research-themes')!
const links = section.querySelectorAll<HTMLAnchorElement>('nav a')
const themes = [...section.querySelectorAll<HTMLElement>('[data-theme]')]
const note = section.querySelector<HTMLElement>('[role=status]')!
const empty = section.querySelector<HTMLElement>('[data-empty]')!

function updateActiveTheme() {
  const visible = themes.filter((theme) => !theme.hidden)
  const active =
    visible.findLast((theme) => theme.getBoundingClientRect().top <= innerHeight * 0.2) ?? visible[0]
  for (const link of links) {
    if (active && link.hash === '#' + active.id) link.setAttribute('aria-current', 'true')
    else link.removeAttribute('aria-current')
  }
}

function filter(query: string) {
  const search = query.toLowerCase()
  let count = 0
  themes.forEach((theme, index) => {
    const match = [...theme.querySelectorAll('[data-heading] > *')].some((el) =>
      el.textContent.toLowerCase().includes(search),
    )
    let shown = 0
    for (const card of theme.querySelectorAll<HTMLElement>('[data-area]')) {
      card.hidden = !match && !card.querySelector('h3')!.textContent.toLowerCase().includes(search)
      if (!card.hidden) shown++
    }
    theme.querySelector('[data-grid]')!.toggleAttribute('data-three', shown === 3)
    theme.hidden = shown === 0
    links[index].parentElement!.hidden = theme.hidden
    count += shown
  })
  note.hidden = !query
  note.querySelector('[data-count]')!.textContent =
    `Showing ${count} ${count === 1 ? 'result' : 'results'} for "${query}"`
  empty.hidden = count > 0
  empty.textContent = count
    ? ''
    : `No research areas match "${query}". Try a different search term, or clear the filter to see all areas.`
  if (query) section.scrollIntoView()
  updateActiveTheme()
}

note.querySelector('button')!.addEventListener('click', () => filter(''))
window.addEventListener('research:filter', (event) => {
  if (event instanceof CustomEvent) filter(String(event.detail?.query ?? '').trim())
})
window.addEventListener('scroll', updateActiveTheme, { passive: true })
window.addEventListener('resize', updateActiveTheme)
updateActiveTheme()
