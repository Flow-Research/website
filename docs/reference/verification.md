# Verification and deployment

Use Node.js 24 and the pinned pnpm version to match CI. Install with
`pnpm install --frozen-lockfile`, and run `pnpm run build` before checking
links, running Playwright, or measuring Lighthouse scores. These checks read the
last build in `dist/`. Rebuild after each source change.

## What the browser tests cover

[Playwright](../../playwright.config.ts) runs the [site tests](../../tests/site.spec.ts)
against Astro preview on port 4386 at 1440 × 900 and 390 × 844. Both use
reduced motion. The phone project uses a narrow viewport in a desktop browser.

| Visitor path | Automated evidence | Additional manual check |
| --- | --- | --- |
| Open the homepage | One main heading, area count, grid columns, no horizontal overflow | Zoom and read the page with a screen reader. |
| Navigate the homepage | Skip link, research menu, Escape, carousel controls, accordion groups | Confirm focus returns to the trigger and check motion preferences. |
| Find Garden | Search result, project heading, script and policy errors, missing route status and heading | Try an unmatched query and an unavailable index. |
| Browse related pages | Heading and canonical URL on selected research, people, guide, event, and project pages | Follow links from changed cards and back to the listing. |
| Ask Flow AI | Garden source, clear history, return focus to the launcher | Reset during a pending reply and check that it stays cleared. |
| Use an on-device model | Simulated model receives site context and releases its session | Check real model availability and fallback on a supported device. |

Selected states also run axe accessibility scans. See [the checks guide](../../CONTRIBUTING.md#checks)
for browser installation and manual accessibility checks.

## Repository checks

| Check | Scope |
| --- | --- |
| `pnpm run format:check`, `pnpm run lint`, `pnpm run type-check` | Prettier checks `src/`. ESLint, Astro, and TypeScript check the configured source files. |
| [Link checker](../../scripts/check-links.mjs) | `pnpm run check:links` checks built HTML links, assets, and fragments. Add `-- --external` for external HTTPS anchors. Check Markdown links separately. |
| [Lighthouse](../../scripts/lighthouse.mjs) | `pnpm run lighthouse` checks the homepage. Minimum scores are 80 for performance, 95 for accessibility, and 90 for SEO. The report is `.lighthouse/home.html`. |
| [PR contract](../../.github/workflows/pr-contract.yml) | Runs validator tests and checks the PR description against the changed files. The [contract](../../CONTRIBUTING.md#pull-request-contract) describes evidence and screenshot requirements. |

The contribution workflow targets `dev`. [Site CI](../../.github/workflows/ci.yml)
runs on pushes to `main` and pull requests targeting `main`. A PR into
`dev` can pass the separate PR contract without running site CI. Record
the local checks you actually ran. [Dependency audits](../../.github/workflows/security.yml)
also run weekly. [External link checks](../../.github/workflows/links.yml)
run weekly or on manual dispatch.

## Deployment

1. Set `SITE_URL` before building if the public origin differs from
   `https://flowresearch.tech`. Inspect a canonical link, the sitemap,
   and the feed for the intended origin.
2. Publish the complete `dist/` directory. Keep `_astro/`, `pagefind/`,
   `knowledge.json`, `rss.xml`, `robots.txt`, and the sitemap files together.
   The repository's CI workflow builds and tests the site. It has no publish step.
3. On the host, open a detail page directly and request a missing path.
   Expect the custom `404.html` with HTTP status 404. A successful HTTP
   response displaying the error page still fails this check.
4. Compare response headers with [the host rules](../../public/_headers).
   Configure equivalent rules if the host ignores that file. Astro separately
   embeds the [content security policy](../../astro.config.mjs) in HTML.
5. Search for Garden and open a source from chat. These paths exercise
   different files and can fail independently after an incomplete upload.
