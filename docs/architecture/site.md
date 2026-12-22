# How the website is built

The site consists of static files. A content change reaches visitors when a
new build replaces the deployed files. The host serves HTML, assets, and
indexes. Search and chat run in the visitor's browser.

## From source to HTML

1. [Astro's collection configuration](../../src/content.config.ts) loads one
   JSON file for research and Markdown for six other collections. It validates
   entries against their schemas. Navigation, common questions, and suggested
   chat prompts live separately in [TypeScript data files](../../src/data/).
2. [Page routes](../../src/pages/) select entries with `getCollection()`.
   Dynamic routes use `getStaticPaths()` to decide which URLs exist. A
   collection can supply a homepage card without generating a page.
   See the [route table](../features/publishing.md).
3. [Layout](../../src/layouts/Layout.astro) wraps the page in a shared header,
   main region, footer, and chat panel. [Detail](../../src/layouts/Detail.astro)
   adds a section link, heading, description, and space for the body.
   The [global stylesheet](../../src/styles/global.css) loads Tailwind CSS v4
   through Vite. It keeps the site's reset in the base layer and uses
   [theme variables](../../src/styles/variables.css) for shared design tokens.
   The build scans Astro components, layouts, pages and browser scripts for utilities.
4. [Photo](../../src/components/Photo.astro) resolves a filename against
   `src/images/photos/*.jpg`. Astro generates responsive AVIF images with
   WebP fallbacks. A missing filename stops the build with `Unknown local photo`.

## How visitors discover pages

The [build script](../../package.json) runs Astro first, then Pagefind over
`dist/`. This order matters because each output draws from a different source.

| Output | Source and selection |
| --- | --- |
| `/pagefind/` | Rendered HTML. Layout marks the main region with `data-pagefind-body`, leaving shared navigation, footer, and chat outside it. |
| [`/knowledge.json`](../../src/pages/knowledge.json.ts) | Selected collection fields, common questions, and join cards. Chat and development search use this file. |
| [`/rss.xml`](../../src/pages/rss.xml.ts) | Linked stories in ascending display order, then publications, then research areas. Only publications supply a publication date. |
| `/sitemap-index.xml` | The [sitemap integration](../../astro.config.mjs) excludes the search route. [robots.txt](../../src/pages/robots.txt.ts) points crawlers to the index. |

The shared layout uses the build's site origin for canonical and social URLs.
It emits Organization data on the homepage and accepts route-specific JSON-LD,
including SoftwareSourceCode for projects and Article for local stories.
Search and the error page request `noindex`. The layout omits their canonical
link, JSON-LD, and Pagefind marker.

## What runs in the browser

[Browser scripts](../../src/scripts/) manage menus, motion, theme navigation,
and chat. The search page loads its index on demand. The assistant can use an
already available browser model. See [Search and Flow AI](../features/search-and-chat.md)
for the data each path reads and the behavior when a dependency fails.

The [deployment checklist](../reference/verification.md#deployment) covers
settings the static files cannot enforce, including the HTTP status for
missing paths and host response headers.
