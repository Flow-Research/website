import { expect, test, type Page } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

async function audit(page: Page) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze()
  expect(
    violations.map((v) => [
      v.id,
      v.nodes.length,
      v.nodes.slice(0, 2).map((n) => [n.target, n.failureSummary]),
    ]),
  ).toEqual([])
}

test('homepage is accessible and responsive', async ({ page }, info) => {
  await page.goto('/')
  await expect(page.locator('main h1')).toHaveCount(1)
  await expect(page.locator('[data-area]')).toHaveCount(10)
  const phone = info.project.name === 'phone'
  const columns = await page
    .locator('[data-grid]')
    .first()
    .evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(' ').length)
  expect(columns).toBe(phone ? 1 : 3)
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  await audit(page)
})

test('keyboard navigation, accordions and carousel', async ({ page }, info) => {
  await page.goto('/')
  await page.keyboard.press('Tab')
  await expect(page.getByText('Skip to main content')).toBeFocused()
  if (info.project.name === 'phone') {
    await page.getByRole('button', { name: 'Open menu' }).click()
    await page.locator('[aria-controls="mobile-menu-research"]').click()
    await expect(page.locator('#mobile-menu-research')).toBeVisible()
  } else {
    await page.locator('[data-menu-trigger="research"]').press('ArrowDown')
    await expect(page.locator('#mega-menu-research a').first()).toBeFocused()
  }
  await audit(page)
  await page.keyboard.press('Escape')
  await expect(page.locator('[data-header] [aria-expanded=true]')).toHaveCount(0)
  await page.locator('[data-next]').click()
  await expect(page.locator('[data-prev]')).toBeEnabled()
  for (const group of ['principles', 'faq']) {
    const items = page.locator('details[name=' + group + ']')
    await items.first().locator('summary').press('Enter')
    await expect(items.first()).toHaveAttribute('open', '')
    await items.nth(1).locator('summary').press('Space')
    await expect(items.first()).not.toHaveAttribute('open', '')
  }
})

test('site search, content pages and missing routes', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => {
    if (m.type() === 'error' && m.text().toLowerCase().includes('policy')) errors.push(m.text())
  })
  await page.goto('/search/')
  await page.getByRole('searchbox').fill('Garden')
  await page.getByRole('searchbox').press('Enter')
  await expect(page.locator('[data-results] a[href="/projects/garden/"]')).toBeVisible()
  await audit(page)
  await page.locator('[data-results] a[href="/projects/garden/"]').click()
  await expect(page.locator('h1')).toHaveText('Garden')
  await audit(page)
  expect(errors).toEqual([])
  const response = await page.goto('/missing-page-for-test')
  expect(response?.status()).toBe(404)
  await expect(page.locator('h1')).toHaveText('Page not found')
})

test('chat cites content and clears history', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Open Flow AI chat' }).click()
  await audit(page)
  await page.locator('textarea').fill('Garden')
  await page.locator('textarea').press('Enter')
  await expect(page.locator('[data-history] a[href="/projects/garden/"]')).toBeVisible({ timeout: 20000 })
  await audit(page)
  await page.locator('[data-reset]').click()
  await expect(page.locator('[data-history]')).toBeEmpty()
  await page.keyboard.press('Escape')
  await expect(page.locator('[data-launcher]')).toBeFocused()
})

test('research, directory and guide layouts', async ({ page }) => {
  for (const path of [
    '/research/neural-computers/',
    '/people/',
    '/resources/start-here/',
    '/events/',
    '/projects/workstream/',
  ]) {
    await page.goto(path)
    await expect(page.locator('main h1')).toHaveCount(1)
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', new RegExp(path + '$'))
    await audit(page)
  }
})

test('model integration uses site passages and disposes the session', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'LanguageModel', {
      value: {
        availability: async () => 'available',
        create: async ({ initialPrompts }: { initialPrompts: { content: string }[] }) => ({
          prompt: async () =>
            initialPrompts[0].content.includes('Garden is') ? 'Grounded reply' : 'Missing context',
          destroy: () => document.body.setAttribute('data-disposed', 'yes'),
        }),
      },
    })
  })
  await page.goto('/')
  await page.locator('[data-launcher]').click()
  await page.locator('textarea').fill('Garden')
  await page.locator('textarea').press('Enter')
  await expect(page.locator('[data-history]')).toContainText('Grounded reply')
  await expect(page.locator('body')).toHaveAttribute('data-disposed', 'yes')
})

test('homepage motion follows the visitor preference and reveals the stories', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/')
  const word = page.locator('[data-word]')
  const firstStory = page.locator('[data-carousel-item]').first()
  await expect(word).not.toHaveCSS('animation-name', 'none')
  await expect(firstStory).toHaveCSS('opacity', '0')
  await firstStory.scrollIntoViewIfNeeded()
  await expect(firstStory).toHaveCSS('opacity', '1')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(word).toHaveCSS('animation-name', 'none')
  await expect(firstStory).toHaveCSS('opacity', '1')
})
