import { expect, test } from '@playwright/test'

test('explore Garden and follow its Workstream connection', async ({ page }, info) => {
  await page.goto('/')
  await page.getByRole('link', { name: 'Explore Garden', exact: true }).click()
  const main = page.getByRole('main')
  const workspace = main.getByRole('img', { name: /Illustration of Garden/ })
  await expect(workspace).toBeVisible()
  await expect(workspace.getByText('Ask your agent')).toBeVisible()
  await expect(main.getByRole('article')).toHaveCount(6)
  await expect(main.getByRole('link', { name: 'Read the setup guide' })).toHaveAttribute(
    'href',
    'https://github.com/Flow-Research/garden#readme',
  )
  await expect(main.getByText('IN DEVELOPMENT')).toBeVisible()
  expect(await main.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true)

  await main.getByRole('link', { name: /^Workstream/ }).click()
  await expect(page).toHaveURL(/\/projects\/workstream\/$/)
  await expect(main.getByText('IN DEVELOPMENT')).toBeVisible()
  const diagram = main.getByRole('region', { name: 'Task flow diagram' })
  await expect(diagram).toBeVisible()
  if (info.project.name === 'phone') {
    await diagram.press('ArrowRight')
    await expect.poll(() => diagram.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0)
  }
  expect(await main.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true)
  await expect(main.locator('tbody tr')).toHaveCount(5)
  await expect(main.getByRole('row', { name: /Draft the summary/ })).toContainText('Revision needed')
  const contribution = main.getByRole('region', { name: 'Help improve Workstream' })
  await expect(contribution.locator('code')).toHaveText(
    'git clone https://github.com/Flow-Research/workstream',
  )
  await contribution.getByRole('link', { name: 'How to contribute' }).click()
  await expect(page).toHaveURL(/\/resources\/contribute\/$/)
})
