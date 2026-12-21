# Flow Research website documentation

The website publishes research questions, open-source projects, stories, and
resources. Astro builds the pages from this repository. Visitors can browse
them, search the site, or ask Flow AI for excerpts and links.

## Where to start

| If you want to… | Read |
| --- | --- |
| Run the site or prepare a pull request | [Contributing](../CONTRIBUTING.md) and the [contribute skill](../.agents/skills/contribute/SKILL.md) |
| Trace an edit from source to the deployed site | [Site architecture](architecture/site.md) |
| Change menus, the research grid, stories, or FAQs | [Homepage and navigation](features/homepage.md) |
| Understand which entries create pages, links, or previews | [Publishing and directories](features/publishing.md) |
| Publish a story or update a research area | [Editing content](guides/edit-content.md) |
| Investigate a missing result or a chat reply | [Search and Flow AI](features/search-and-chat.md) |
| Check a change or prepare a deployment | [Verification and deployment](reference/verification.md) |

## Keeping these docs current

Read the relevant feature page and architecture notes alongside the code and
tests. Resolve discrepancies in the same pull request as the change.

Before implementing a new feature, add a page in `docs/features/` and link it
above. Describe the visitor's task, which code owns it, what can go wrong,
and how to verify the outcome. Label proposed behavior until it ships.
Update the verification table when a new user path ships.

Record designs shared across features in `docs/architecture/`. For decisions
that span sessions or contributors, add a dated note in `docs/decisions/`.
Explain the alternatives and why the team chose one. Link the note from
the affected page.
