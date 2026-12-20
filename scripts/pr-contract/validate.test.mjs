import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

import {
  REQUIRED_SECTIONS,
  VERIFICATION_FIELDS,
  parseChanges,
  parseHeadingBlocks,
  stripHtmlComments,
  validatePullRequest,
} from './validate.mjs'

const TEMPLATE = readFileSync(
  new URL('../../.github/pull_request_template.md', import.meta.url),
  'utf8',
)

function makeBody({
  whatChanged = 'Changed the thing.',
  why = 'Because it matters.',
  scope = 'In scope: the thing. Out of scope: other things.',
  documentation = 'N/A',
  checks = '- [x] `npm run lint`',
  result = 'PASS',
  evidence = '`npm run lint` exited 0.',
  reason = '',
  before = '',
  after = '',
  risk = 'Low risk; no follow-up.',
} = {}) {
  return [
    '## What changed',
    '',
    whatChanged,
    '',
    '## Why',
    '',
    why,
    '',
    '## Scope',
    '',
    scope,
    '',
    '## Documentation',
    '',
    documentation,
    '',
    '## Checks',
    '',
    checks,
    '',
    '## Verification',
    '',
    '### Result',
    '',
    result,
    '',
    '### Evidence',
    '',
    evidence,
    '',
    '### Reason',
    '',
    reason,
    '',
    '### Before',
    '',
    before,
    '',
    '### After',
    '',
    after,
    '',
    '## Risk and follow-up',
    '',
    risk,
    '',
  ].join('\n')
}

function makeEvent(overrides = {}) {
  return {
    pull_request: {
      draft: false,
      user: { login: 'octocat' },
      labels: [],
      body: makeBody(),
      ...overrides,
    },
  }
}

function validate({ event = makeEvent(), changes = [] } = {}) {
  return validatePullRequest({ event, changes })
}

test('accepts a valid non-UI PR', () => {
  const result = validate({ changes: ['README.md', 'scripts/tool.mjs'] })
  assert.equal(result.ok, true)
  assert.deepEqual(result.errors, [])
  assert.deepEqual(result.uiChanges, [])
})

test('fails when a required section is missing', () => {
  const body = makeBody().replace(
    /## Why\n\nBecause it matters\.\n\n/,
    '',
  )
  const result = validate({ event: makeEvent({ body }) })
  assert.equal(result.ok, false)
  assert.ok(result.errors.some((error) => error.includes('Why')))
})

test('fails when sections contain only template comments or whitespace', () => {
  const result = validate({ event: makeEvent({ body: TEMPLATE }) })
  assert.equal(result.ok, false)
  assert.ok(result.errors.some((error) => error.includes('"What changed" is empty')))
  assert.ok(result.errors.some((error) => error.includes('"Checks" must contain')))
})

test('treats comment-only evidence as missing evidence', () => {
  const result = validate({
    event: makeEvent({
      body: makeBody({ evidence: '<!-- paste output here -->' }),
    }),
  })
  assert.equal(result.ok, false)
  assert.ok(result.errors.some((error) => error.includes('"Evidence" is empty')))
})

test('does not count unchecked boxes as checks', () => {
  const result = validate({
    event: makeEvent({
      body: makeBody({ checks: '- [ ] `npm run lint`' }),
    }),
  })
  assert.equal(result.ok, false)
  assert.ok(
    result.errors.some((error) => error.includes('at least one checked command')),
  )
})

test('requires checked items to contain a real command', () => {
  const result = validate({
    event: makeEvent({
      body: makeBody({ checks: '- [x] tests pass' }),
    }),
  })
  assert.equal(result.ok, false)
  assert.ok(
    result.errors.some((error) => error.includes('must include a real command')),
  )
})

test('requires exactly one verification result', () => {
  const result = validate({
    event: makeEvent({ body: makeBody({ result: 'PASS FAIL' }) }),
  })
  assert.equal(result.ok, false)
  assert.ok(
    result.errors.some((error) => error.includes('exactly one of PASS, FAIL or INCONCLUSIVE')),
  )
})

test('requires a reason for FAIL', () => {
  const failing = validate({
    event: makeEvent({ body: makeBody({ result: 'FAIL', reason: '' }) }),
  })
  assert.equal(failing.ok, false)
  assert.ok(failing.errors.some((error) => error.includes('"Reason" is required')))

  const withReason = validate({
    event: makeEvent({
      body: makeBody({ result: 'FAIL', reason: 'The new check fails.' }),
    }),
  })
  assert.equal(withReason.ok, true)
})

test('requires a reason for INCONCLUSIVE and allows it without UI screenshots', () => {
  const missingReason = validate({
    event: makeEvent({
      body: makeBody({ result: 'INCONCLUSIVE', reason: '' }),
    }),
    changes: ['src/App.jsx'],
  })
  assert.equal(missingReason.ok, false)
  assert.ok(missingReason.errors.some((error) => error.includes('"Reason" is required')))

  const withReason = validate({
    event: makeEvent({
      body: makeBody({
        result: 'INCONCLUSIVE',
        reason: 'Preview could not be rendered locally.',
      }),
    }),
    changes: ['src/App.jsx'],
  })
  assert.equal(withReason.ok, true)
})

test('requires before and after https screenshot links for UI changes', () => {
  const missing = validate({ changes: ['src/App.jsx'] })
  assert.equal(missing.ok, false)
  assert.ok(missing.errors.some((error) => error.includes('"Before"')))
  assert.ok(missing.errors.some((error) => error.includes('"After"')))

  const withScreenshots = validate({
    event: makeEvent({
      body: makeBody({
        before: '![before](https://example.com/before.png)',
        after: '![after](https://example.com/after.png)',
      }),
    }),
    changes: ['src/App.jsx'],
  })
  assert.equal(withScreenshots.ok, true)
  assert.deepEqual(withScreenshots.uiChanges, ['src/App.jsx'])
})

test('treats index.html and public assets as UI changes', () => {
  for (const changed of ['index.html', 'public/assets/icons/favicon.svg']) {
    const result = validate({ changes: [changed] })
    assert.equal(result.ok, false, changed)
    assert.deepEqual(result.uiChanges, [changed])
  }
})

test('detects deleted UI files from --name-status output', () => {
  const changes = parseChanges('D\tsrc/components/Old.jsx')
  const result = validate({ changes })
  assert.equal(result.ok, false)
  assert.deepEqual(result.uiChanges, ['src/components/Old.jsx'])
})

test('detects renames involving UI paths', () => {
  const incoming = parseChanges('R100\tsrc/components/Old.jsx\tsrc/components/New.jsx')
  const incomingResult = validate({ changes: incoming })
  assert.equal(incomingResult.ok, false)
  assert.deepEqual(incomingResult.uiChanges.sort(), [
    'src/components/New.jsx',
    'src/components/Old.jsx',
  ])

  const outgoing = parseChanges('R100\tsrc/foo.js\tscripts/foo.mjs')
  const outgoingResult = validate({ changes: outgoing })
  assert.equal(outgoingResult.ok, false)
  assert.ok(outgoingResult.uiChanges.includes('src/foo.js'))
})

test('skips draft PRs', () => {
  const result = validate({
    event: makeEvent({ draft: true, body: '' }),
  })
  assert.equal(result.ok, true)
  assert.equal(result.skipped, true)
})

test('exempts dependabot[bot] only', () => {
  const dependabot = validate({
    event: makeEvent({ user: { login: 'dependabot[bot]' }, body: '' }),
  })
  assert.equal(dependabot.ok, true)
  assert.equal(dependabot.skipped, true)

  const anotherBot = validate({
    event: makeEvent({ user: { login: 'renovate[bot]' }, body: '' }),
  })
  assert.equal(anotherBot.ok, false)
  assert.equal(anotherBot.skipped, false)
})

test('exempts PRs with the pr-contract-exempt label', () => {
  const result = validate({
    event: makeEvent({
      labels: [{ name: 'pr-contract-exempt' }],
      body: '',
    }),
  })
  assert.equal(result.ok, true)
  assert.equal(result.skipped, true)
})

test('template headings match the validator contract', () => {
  const cleaned = stripHtmlComments(TEMPLATE)
  const sections = parseHeadingBlocks(cleaned, 2).map((block) => block.heading)
  const fields = parseHeadingBlocks(cleaned, 3).map((block) => block.heading)

  assert.deepEqual(sections, REQUIRED_SECTIONS)
  assert.deepEqual(fields, VERIFICATION_FIELDS)
})
