import { readFileSync, existsSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { parseHTML } from 'linkedom'
const root = 'dist'
const pages = new Map()
for (const file of readdirSync(root, { recursive: true }).filter((file) => file.endsWith('.html'))) {
  const { document } = parseHTML(readFileSync(join(root, file), 'utf8'))
  pages.set(file, document)
}
const broken = new Set()
const external = new Set()
for (const [file, document] of pages) {
  const base = new URL('/' + file, 'https://local.test')
  for (const element of document.querySelectorAll('a[href],img[src],script[src],link[href]')) {
    const href = element.getAttribute('href') ?? element.getAttribute('src')
    if (!href || href === '#') {
      broken.add(file + ' → empty link')
      continue
    }
    const url = new URL(href, base)
    if (url.origin !== base.origin) {
      if (element.localName === 'a' && url.protocol === 'https:') external.add(url.href)
      continue
    }
    const target =
      decodeURIComponent(url.pathname.slice(1)) + (url.pathname.endsWith('/') ? 'index.html' : '')
    if (
      !existsSync(join(root, target)) ||
      (url.hash && !pages.get(target)?.getElementById(decodeURIComponent(url.hash.slice(1))))
    )
      broken.add(file + ' → ' + href)
  }
}
if (process.argv.includes('--external'))
  for (const url of external) {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(15000) })
      await response.body?.cancel()
      if (!response.ok) broken.add(url + ' → ' + response.status)
    } catch {
      broken.add(url + ' unreachable')
    }
  }
console.log('Checked ' + pages.size + ' pages. ' + external.size + ' external URLs found.')
if (broken.size) {
  console.error([...broken])
  process.exitCode = 1
}
