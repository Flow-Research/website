import { defineConfig } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'
import sitemap from '@astrojs/sitemap'

export default defineConfig({
  vite: { plugins: [tailwindcss()] },
  markdown: { syntaxHighlight: false },
  site: process.env.SITE_URL || 'https://flowresearch.tech',
  integrations: [sitemap({ filter: (url) => !url.endsWith('/search/') })],
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "object-src 'none'",
        "base-uri 'none'",
        "form-action 'self'",
      ],
      scriptDirective: { resources: ["'self'", "'wasm-unsafe-eval'"] },
      styleDirective: { resources: ["'self'"] },
    },
  },
})
