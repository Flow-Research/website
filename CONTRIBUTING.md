# Contributing

Read the [website documentation](docs/README.md) for architecture, feature behavior,
editing guides, and verification steps.

## Local setup

Use Node.js 24 to match CI. The repository pins pnpm in `package.json`.
If pnpm is not installed, enable it with `corepack enable`.

```bash
pnpm install --frozen-lockfile
pnpm run dev
```

Astro serves the homepage from `src/pages/index.astro`. The shared document,
navigation, footer, and chat live in `src/layouts/Layout.astro`. Use `.astro` components
for static sections and native HTML controls such as `<details>` for accordions.
Use TypeScript for browser interactions and import individual SVGs from
`@phosphor-icons/core` in Astro components.

Imports starting with `@/` resolve to `src/`. Use the detail layout for pages
with a heading, introduction and body. Use the directory card for lists of
related pages.

## Styling

Use Tailwind CSS v4 utilities in Astro templates. Keep complete class names
in the source so Tailwind can find them. Use `class:list` for conditional
styles. For instance, `class:list={['grid', wide && 'col-span-full']}` adds
the column span only when the item is wide.

The shared layout loads `src/styles/global.css`. It imports the theme and
defines the site's base styles and shared utilities. Edit shared colors, fonts
and transitions in `src/styles/variables.css`. Use `site-frame` for
the standard responsive page width. Gradients and animations live in
`src/styles/effects.css`.

## Content

Astro validates the seven collections in `src/content.config.ts`. Use a unique,
lowercase filename such as `reviewing-agent-work.md` for each Markdown entry.
The filename becomes the URL slug. Review content before merging because the
build publishes entries automatically.

| Under `src/content/` | What to edit |
| --- | --- |
| `research.json` | Add areas under a theme with a unique ID, label, question, icon, image filename and alt text. IDs determine the research page URLs. |
| `projects/` | Copy an existing project and update its index, name, label, description, repository and Markdown body. |
| `stories/` | Copy a card and set its order, title, category, date, reading time, image and alt text. A body creates a story page. An external href takes precedence. Cards with neither remain previews. |
| `people/` | Use title for the name, plus description, role and a biography. |
| `publications/` | Supply title, description, authors as a list, an ISO date and an optional paper URL in `url`. |
| `events/` | Supply title, description, ISO date including time zone, location and optional registration URL. |
| `resources/` | Supply title, description, order and icon. Add a body or link directly to a destination with `href`. |

Store photos as JPEGs in `src/images/photos/` and reference just the filename.
The current photo filenames retain the image IDs from the original Unsplash URLs.
The Garden issue board comes from the [Garden README](https://github.com/Flow-Research/garden/blob/main/docs/assets/readme/issues-board.webp).
The Workstream illustration follows its [documented process](https://github.com/Flow-Research/workstream#how-workstream-works).

## Search and chat

The production build indexes page content with Pagefind. Development search
uses the smaller local index at `/knowledge.json`. The assistant retrieves
passages from that index, then uses the browser's on-device model if already
available. Otherwise it shows an excerpt and links. Model responses can be
inaccurate. Questions stay in the browser. Only include public information
in the collections and FAQ.

## Checks

```bash
pnpm run format:check
pnpm run lint
pnpm run type-check
pnpm run pr:test
pnpm run build
pnpm run check:links
pnpm run test:e2e
pnpm run lighthouse
```

Use `pnpm run format` to apply Prettier. Playwright uses installed Chrome by
default. For bundled Chromium, run `pnpm exec playwright install chromium` and
`CHROME_CHANNEL=chromium pnpm run test:e2e`. Lighthouse uses Chrome and saves
its report in `.lighthouse/home.html`. Run `pnpm run check:links -- --external`
for the network checks that also run weekly.

Check keyboard focus, zoom and screen-reader navigation manually when changing
interactive components. The automated accessibility checks cover only a
subset of WCAG 2.2 AA.

## Deployment

Set `SITE_URL` at build time if the canonical origin differs from
`https://flowresearch.tech`. Publish the complete `dist/` directory after
`pnpm run build`, including `pagefind/`, `rss.xml` and `sitemap-index.xml`.
The host should serve `404.html` with a 404 status. Astro embeds a content
security policy in each page. Hosts that support `_headers` apply additional
response headers. For other hosts, configure the rules in `public/_headers`
in the hosting platform and verify the deployed headers.

The dependency overrides in `pnpm-workspace.yaml` pin the patched CSS
parser under SVGO. Remove them once its dependency ranges accept the patched
release and the audit passes.

## Pull request contract

Every PR body must use `.github/pull_request_template.md` and keep these
sections non-empty (HTML comments do not count):

- What changed
- Why
- Scope
- Documentation
- Checks
- Verification
- Risk and follow-up

In **Checks**, check only commands you actually ran and put each command in
backticks. Unchecked boxes do not count.

In **Verification**:

- **Result** is exactly one of `PASS`, `FAIL`, or `INCONCLUSIVE`.
- **Evidence** must be non-empty (logs, command output, or https links).
- **Reason** is required for `FAIL` and `INCONCLUSIVE`.
- **Before** and **After** need https screenshot links when files under
  `src/**`, `index.html`, or `public/**` change (including deletions and
  renames), unless the result is `INCONCLUSIVE` with a reason.

Draft PRs are skipped automatically. `dependabot[bot]` PRs are exempt, and a
`pr-contract-exempt` label exempts a PR.

Validate locally against a saved event payload and changed-files list:

```bash
pnpm run pr:validate -- --event event.json --changes changed-files.txt
pnpm run pr:test
```

The PR contract checks the shape and evidence in the PR description. It does
**not** prove that tests passed or that the listed commands were actually run.

## Reviewing the contract itself

The validator and workflow live in the same repository as the code, so a PR can
edit its own validator. Use `CODEOWNERS` and branch protection rules to require
maintainer review for `.github/workflows/`, `.github/pull_request_template.md`,
and `scripts/pr-contract/`.
