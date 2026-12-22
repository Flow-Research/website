# Publishing and directories

The homepage is the listing for projects, research areas, resources, and
stories. People, events, and publications each have their own directory.
The [collection schemas](../../src/content.config.ts) define valid entries.
The routes below decide where visitors can read them.

## Routes and destinations

| Collection | Visitor destination | How the route is chosen |
| --- | --- | --- |
| Research | `/research/<area-id>/` | The [research route](../../src/pages/research/%5Bid%5D.astro) creates one page per area. The theme ID names a homepage anchor. |
| Projects | `/projects/<id>/` | The [project route](../../src/pages/projects/%5Bid%5D.astro) renders Markdown and links to the repository. Garden and Workstream use the Markdown body as their introduction. |
| Resources | `/resources/<id>/` or a direct link | An explicit `href` sends the visitor to a site path or external URL and suppresses the local page. Otherwise the back link goes to `/#resources`. |
| Stories | `/stories/<id>/`, an external link, or a preview | The body and `href` determine the outcome. |
| People | `/people/` and `/people/<id>/` | Profiles show the role and biography. The directory also links to each project's GitHub contributors. |
| Publications | `/publications/` and `/publications/<id>/` | The detail page shows authors and date. An optional paper URL adds a link. |
| Events | `/events/` and `/events/<id>/` | The detail page shows location and time in UTC. An optional registration URL adds a link. |

The [directory route](../../src/pages/%5Bcollection%5D/index.astro) builds
all three directories even when their collections are empty. Events and
publications show a message with research and community links. The
[shared detail route](../../src/pages/%5Bcollection%5D/%5Bid%5D.astro)
also handles resources.

## Project pages

Edit the introduction and repository URL in the [project entries](../../src/content/projects/).
[ProjectPage](../../src/components/projects/ProjectPage.astro) shares the opening
and contribution layout. [Garden](../../src/components/projects/Garden.astro)
contains the audience steps, capabilities and connections.
[Workstream](../../src/components/projects/Workstream.astro) contains illustrative
records, recognition and availability. Both pages describe projects in development.

The [project stylesheet](../../src/styles/projects.css) defines the project colors,
fonts and shared Tailwind utilities for both pages.
Other project entries use the standard detail layout.

## Stories

The [carousel](../../src/components/WhatsHappening.astro) and
[story route](../../src/pages/stories/%5B...id%5D.astro) apply these rules
in order. The feed and knowledge index include only stories with a destination.

| Entry | Card destination | Local page |
| --- | --- | --- |
| External `href`, with or without a body | External URL | No |
| No `href`, nonblank body | Story URL | Yes |
| No `href`, empty or whitespace-only body | Preview only | No |

The `featured` flag changes presentation. It does not publish an article.
The date and reading time are display strings. The carousel sorts by
`order`, so changing the displayed date alone leaves the position unchanged.

## Current content

The initial Astro build includes ten research areas, Garden and Workstream,
and three local resource pages (Start here, Contribute, and Fellowship).
The Publications resource opens the directory and Open source goes to GitHub.
All five story cards are previews. There are no individual people, event,
or publication entries yet.

After editing an entry, [check its destination](../guides/edit-content.md)
and any feed or search result that points to it.
