# Edit and verify website content

Use [local setup](../../CONTRIBUTING.md#local-setup) to start Astro.
Review the [collection fields](../../CONTRIBUTING.md#content) before editing.
The build publishes entries automatically. A preview card is visible to
visitors even when it has no article.

## Turn a story preview into an article

1. Open a preview such as [featured-research.md](../../src/content/stories/featured-research.md).
   Keep the filename to preserve the intended URL.
2. Check the title, category, date, reading time, image, and alt text.
   Remove `href` if the article should live on this site.
3. Write the article in Markdown below the closing `---`. Leave a blank
   line before the first paragraph.
4. Open `/#whats-happening` and follow the card. For this example, expect
   `/stories/featured-research/`. Check the heading, image, body, and back link.
5. After building, look for the story URL in `dist/rss.xml` and
   `dist/knowledge.json`. If the card still points elsewhere, check for
   an [overriding destination](../features/publishing.md#stories).

For an externally hosted article, set `href` to the full article URL.
Check the card and feed link. There should be no local article page.

## Update a research question

1. Find the area in [research.json](../../src/content/research.json).
   For example, `neural-computers` belongs to `applied-ai-sciences`.
2. Edit the label or question. Preserve the area ID for existing links
   and the theme ID for homepage anchors. For a new area, choose an ID
   unique across all themes, using lowercase letters, digits, and hyphens.
3. For a new photo, add a `.jpg` in [the photos folder](../../src/images/photos/),
   set `image` to its filename, and describe the photo in `alt`.
4. Follow the homepage card to `/research/neural-computers/` for the example.
   Check the question, related areas, and return link to `/#applied-ai-sciences`.
5. If you changed the number of areas, review the expected card count and
   grid layout in [the homepage test](../../tests/site.spec.ts).

## Check the production output

Run these commands from the repository root. Start the preview after the
automated checks finish.

```sh
pnpm run build
pnpm run check:links
pnpm run test:e2e
pnpm run preview
```

Open the preview address printed by Astro. Search for the edited title,
then ask Flow AI about it. Check [which fields each index includes](../features/search-and-chat.md)
before treating different results as a bug. Capture the changed page for
the [pull request](../../CONTRIBUTING.md#pull-request-contract).
