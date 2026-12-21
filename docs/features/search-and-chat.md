# Search and Flow AI

A term can appear in production search and be missing from chat. Production
search reads rendered pages. Chat reads selected passages, so a sentence
in a project's Markdown body may only appear in search.

## Site search

[The search page](../../src/pages/search.astro) reads `q` from the URL,
trims it, and uses up to 150 characters. For example, `/search/?q=Garden`
should include a link to `/projects/garden/`. The query is visible in the URL.
With JavaScript disabled, the page offers a link to browse research areas.

[The search module](../../src/lib/search.ts) loads Pagefind in a production
build and displays up to 20 results. Development search uses the same
passages as chat. An empty result set prompts the visitor to try another
term. A failed index request produces a separate unavailable message.

## What chat can find

[The knowledge endpoint](../../src/pages/knowledge.json.ts) builds a public
array of titles, text, and destination URLs.

| Source | Passage text |
| --- | --- |
| FAQ and join cards | Answer or card description |
| Research areas | Area question and theme description |
| Projects, resources, events, publications, and people | Entry description |
| Stories with a destination | First 500 characters of the body, or the category if the body is empty |

An external story can still expose body text in the index. Keep all source
content public, including text that does not appear on a local page.

The browser caches the index for the page and retries after a failed fetch
on the next request. It extracts distinct lowercase ASCII words and numbers,
drops common words, and scores substring matches. Each term earns three
points for a title match or one for a text match. Only positive scores appear.

## How Flow AI answers

1. The visitor selects a [suggested question](../../src/data/flowChat.ts)
   or types up to 1,000 characters. Enter sends a message. Shift+Enter adds
   a line break.
2. [The assistant](../../src/lib/assistant.ts) takes up to three matches.
   With none, it suggests a project name or research topic and skips the model.
3. If the browser reports an available `LanguageModel`, the assistant creates
   a session with the excerpts and asks the current question. It sets a
   15-second timeout on the prompt and destroys the session afterward.
   A nonblank reply appears as **On-device AI**.
4. If the model is unavailable, fails, or returns an empty reply, **Site
   results** shows the top excerpt. Both paths link to the retrieved sources.
   If the index itself fails, the panel asks the visitor to try again.

The site does not send chat questions to a remote model or initiate a model
download. [The panel](../../src/scripts/chat.ts) keeps messages on the current
page. Closing and reopening preserves them. Each prompt uses a fresh session
without earlier messages. **Start a new conversation** clears the display
and ignores any late reply from the previous conversation.

## Verify a change

Search for Garden in a production preview and follow the project link.
Ask Flow AI about Garden and check its source link. Reset the conversation,
then press Escape and check that focus returns to the launcher. Try an
unmatched term such as `zzqxv917` to check the no-match message.

The [model integration test](../../tests/site.spec.ts) uses a simulated
browser model to check context and session cleanup. It cannot establish
the accuracy of a real model's answers.
