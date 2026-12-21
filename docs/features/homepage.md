# Homepage and navigation

The [homepage](../../src/pages/index.astro) arranges the hero, research
introduction, projects, research themes, resources, stories, impact, teams,
common questions, and closing invitation. Change section order there. Edit
the shared header and footer through [Layout](../../src/layouts/Layout.astro)
when a change should appear on detail pages too.

## Moving through the site

The first keyboard stop is **Skip to main content**. Its target is
`#page-content`. Keep that ID on the main region when changing the layout.

The [header script](../../src/scripts/header.ts) connects menu buttons to
panels through `aria-controls`. On desktop, hovering or clicking opens a
menu. Arrow Down opens it and focuses the first link. On a phone, **Open
menu** reveals sections that expand one at a time. Escape closes navigation
and restores focus to the desktop trigger or mobile menu button.

The [research section](../../src/components/ResearchThemes.astro) orders
themes by `order`. Its navigation jumps to theme IDs on the homepage.
The [theme script](../../src/scripts/themes.ts) updates `aria-current` as the
visitor scrolls. An area card opens a separate page with the research
question, theme context, project links, and other questions in that theme.

## Reading and interaction

- The [hero](../../src/scripts/hero.ts) changes the highlighted word every
  two seconds while visible. Reduced motion stops cycling and movement.
  The homepage also skips scroll reveals when reduced motion is requested.
- The [story carousel](../../src/components/WhatsHappening.astro) uses
  Previous stories and Next stories controls. A preview has no destination.
  See [story publishing rules](publishing.md#stories).
- Principles and FAQs use two independent groups of native `details`
  elements. Opening another item closes its sibling in the same group.
  [Common questions](../../src/data/commonQuestions.ts) also supply chat
  answers. Preserve the question ID when changing wording so source links
  still reach the matching FAQ.

## Verify a change

On desktop, use Tab and Arrow Down to enter the research menu. On a phone,
expand its mobile equivalent. Press Escape and check focus. Follow an area
card and use its back link to return to the right theme. Advance the carousel
and open two FAQs using Enter and Space. Check that the first FAQ closes.

The [browser tests](../../tests/site.spec.ts) run with reduced motion.
Check animation separately with motion enabled and confirm it stops when
the preference changes.
