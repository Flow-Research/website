---
name: contribute
description: Use before making or preparing a pull request for Flow Research website changes, including Astro features, content, bug fixes, refactors, documentation, CI, and deployment.
---

# Contribute to the Flow Research website

Read `CONTRIBUTING.md` for setup, publishing rules, and the PR contract.
Use the local pstack skills below when available. Follow the same sequence
and provide the same evidence without them.

## Scope and implement

1. Base new work on `dev` and target `dev` for pull requests. Read the issue
   or request. State one outcome, the affected pages or systems, and non-goals.
   Capture the current behavior before editing when screenshots will be required.
2. Read [the documentation index](../../../docs/README.md). Select the relevant
   feature, architecture, and design documents. Read them alongside the code,
   callers, and tests to find where the behavior belongs.
3. Before implementing a new feature, add or update its page in `docs/features/`.
   Describe the intended behavior, boundaries, failure cases, and verification
   steps. Link new pages from the index. Record decisions that span sessions
   or contributors in `docs/decisions/`.
4. Change the smallest unit you can verify independently. Identify any new
   data writes, permissions, external requests, or deployment requirements.
   Keep unrelated cleanup separate. When committing, use one commit per
   independently verifiable unit.

## Find the right place to edit

- **Pages and UI** — Start in `src/pages/`. Shared navigation, footer, and
  chat live in `src/layouts/Layout.astro`. Reuse existing Astro components,
  native controls, and tokens in `src/styles/variables.css`. Use TypeScript
  for browser interactions.
- **Content** — Check `src/content.config.ts` and a sibling entry under
  `src/content/`. Filenames and research IDs determine URLs. Check inbound
  links before renaming them. Verify the listing and its destination, including
  external links and preview-only cards. The build publishes entries automatically.
- **Search and chat** — Keep collections and FAQ content public and questions
  in the browser. Development search uses `/knowledge.json`. Test Pagefind on
  the production build and check chat's excerpt and link fallback without a model.

## Prove the outcome

Use Node.js 24 and `pnpm install --frozen-lockfile` for a fresh checkout.
The pinned pnpm version is in `package.json`. Choose checks that exercise
the change. Read `package.json` and the relevant CI workflow for the full set.

- For source changes, run `pnpm run format:check`, `pnpm run lint`, and
  `pnpm run type-check`. The format check covers only `src/`.
- For pages, content, and interactions, run `pnpm run build` before
  `pnpm run check:links` and `pnpm run test:e2e`. Add or update coverage in
  `tests/site.spec.ts` for changed user paths. Verify desktop and phone behavior.
  Check keyboard focus, zoom, and screen-reader navigation for interactive changes.
- For performance changes, run `pnpm run lighthouse`. For deployment changes,
  inspect the built URLs, Pagefind index, feed, and sitemap. Verify affected
  headers and 404 status on the target host when available.
- For PR contract changes, run `pnpm run pr:test` and exercise `pnpm run pr:validate`
  with the event and file list described in `CONTRIBUTING.md`.

Record what you tried, expected, and observed. A passing type check alone
cannot establish that a user flow works.

## Review and hand off

Read the final diff, including new files. Remove unrelated or generated
changes from the proposed patch. Check callers, public URLs, accessibility,
and deployment impact. For changed behavior, update the matching
feature or design document in the same PR. Check its verification steps
against the observed behavior and add any new user path.

Use `.github/pull_request_template.md` for every PR. Fill all seven sections.
Explain the outcome, reason or linked issue, scope and exclusions, documentation
links, checks and results, verification, risks, rollback, and follow-up.
In **Documentation**, link the matching feature or design document whenever
the PR adds or changes behavior. Use `N/A` only when no documentation applies.
Check only commands actually run and wrap each command in backticks.

- Set **Result** to exactly `PASS`, `FAIL`, or `INCONCLUSIVE`. Include concrete
  **Evidence** and give a **Reason** for failure or missing proof.
- Changes under `src/**` or `public/**`, or to root `index.html`, require HTTPS
  screenshot links in **Before** and **After**, including renames and deletions.
  The only exception is `INCONCLUSIVE` with a reason. Report any observed
  failures even if screenshots are missing.

Leave the merge decision to a maintainer.

## Local pstack skills

Use `how` for unfamiliar code and `architect` for structural decisions.
Use `technical-writing` for documentation and `unslop` for a prose review.
Before handoff, use `blast-radius` to check affected callers and
`principle-prove-it-works` to assess the evidence.
