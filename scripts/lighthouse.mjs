import { mkdirSync, writeFileSync } from 'node:fs'
import { preview } from 'astro'
import lighthouse from 'lighthouse'
import { launch } from 'chrome-launcher'

const server = await preview({ server: { host: '127.0.0.1', port: 4387 } })
let chrome
try {
  chrome = await launch({ chromeFlags: ['--headless', '--disable-dev-shm-usage'] })
  const result = await lighthouse('http://127.0.0.1:' + server.port + '/', {
    port: chrome.port,
    output: 'html',
    onlyCategories: ['performance', 'accessibility', 'seo'],
    logLevel: 'error',
  })
  mkdirSync('.lighthouse', { recursive: true })
  writeFileSync('.lighthouse/home.html', result.report)
  for (const [category, min] of Object.entries({ performance: 0.8, accessibility: 0.95, seo: 0.9 })) {
    const score = result.lhr.categories[category].score
    console.log(category, score)
    if (score == null || score < min) process.exitCode = 1
  }
  for (const item of Object.values(result.lhr.audits))
    if (item.score === 0) console.log(item.id, item.displayValue ?? '')
} finally {
  await chrome?.kill()
  await server.stop()
}
