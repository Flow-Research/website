import { existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import process from 'node:process'
import { pathToFileURL } from 'node:url'

export const REQUIRED_SECTIONS = [
  'What changed',
  'Why',
  'Scope',
  'Documentation',
  'Checks',
  'Verification',
  'Risk and follow-up',
]

export const VERIFICATION_FIELDS = ['Result', 'Evidence', 'Reason', 'Before', 'After']

export const UI_PATHS = ['src/**', 'index.html', 'public/**']
export const EXEMPT_LABEL = 'pr-contract-exempt'
export const EXEMPT_BOTS = ['dependabot[bot]']
export const RESULTS = ['PASS', 'FAIL', 'INCONCLUSIVE']
export const TEMPLATE_PATH = '.github/pull_request_template.md'

const COMMAND_PREFIXES = [
  'npm',
  'npx',
  'pnpm',
  'yarn',
  'bun',
  'node',
  'git',
  'gh',
  'make',
  'cargo',
  'go',
  'python',
  'python3',
  'pytest',
  'ruff',
  'eslint',
  'tsc',
  'vite',
  'vitest',
  'jest',
  'deno',
  'docker',
  'bash',
  'sh',
  'curl',
]

const USAGE = `Usage: node scripts/pr-contract/validate.mjs [--event <path>] [--changes <path-or-list>]

Reads a GitHub pull_request event JSON file and validates the PR body against
the repository's pull request contract.

Options:
  --event <path>       Path to the pull_request event JSON (defaults to $GITHUB_EVENT_PATH).
  --changes <value>    Path to a git --name-status/--name-only output file, or a
                       comma/newline-separated list of changed paths.
  -h, --help           Show this help.
`

export function stripHtmlComments(text) {
  return String(text ?? '').replace(/<!--[\s\S]*?-->/g, '')
}

export function parseHeadingBlocks(text, level) {
  const lines = String(text ?? '').replace(/\r\n?/g, '\n').split('\n')
  const blocks = []
  let current = null
  let inFence = false
  const headingPattern = new RegExp(`^#{${level}}\\s+(.+?)\\s*$`)

  for (const line of lines) {
    if (/^\s*(```|~~~)/.test(line)) {
      inFence = !inFence
      if (current) current.lines.push(line)
      continue
    }

    const match = !inFence ? headingPattern.exec(line) : null
    if (match) {
      current = { heading: match[1].trim(), lines: [] }
      blocks.push(current)
      continue
    }

    if (current) current.lines.push(line)
  }

  return blocks
}

export function isUiPath(filePath) {
  const normalized = String(filePath).replace(/\\/g, '/').replace(/^\.\//, '')
  return UI_PATHS.some((pattern) => {
    if (pattern.endsWith('/**')) {
      const prefix = pattern.slice(0, -2)
      return normalized === prefix.slice(0, -1) || normalized.startsWith(prefix)
    }
    return normalized === pattern
  })
}

export function parseChanges(raw) {
  const paths = []
  const add = (value) => {
    const trimmed = value.trim()
    if (trimmed) paths.push(trimmed)
  }

  for (const line of String(raw ?? '').split(/\r?\n/)) {
    const trimmed = line.trim()
    if (!trimmed) continue

    const parts = trimmed.split('\t')
    if (parts.length >= 2 && /^[ACDMRTUXB]\d*$/.test(parts[0])) {
      if (parts[0].startsWith('R') || parts[0].startsWith('C')) {
        add(parts[1])
        add(parts[2])
      } else {
        add(parts[1])
      }
      continue
    }

    for (const part of trimmed.split(',')) add(part)
  }

  return [...new Set(paths)]
}

export function skipReason(pr) {
  if (pr?.draft === true) {
    return 'Draft PRs are skipped by the PR contract.'
  }

  const login = pr?.user?.login
  if (EXEMPT_BOTS.includes(login)) {
    return `Author ${login} is exempt from the PR contract.`
  }

  const labels = (pr?.labels ?? [])
    .map((label) => (typeof label === 'string' ? label : label?.name))
    .filter(Boolean)

  if (labels.some((label) => label.toLowerCase() === EXEMPT_LABEL)) {
    return `Label "${EXEMPT_LABEL}" exempts this PR from the PR contract.`
  }

  return null
}

function bodyText(lines) {
  return lines.join('\n').replace(/\s+/g, ' ').trim()
}

function hasHttpsUrl(text) {
  return /https:\/\/[^\s<>()]+/i.test(text)
}

function isCommand(value) {
  const command = value.trim()
  if (!command) return false
  const first = command.split(/\s+/)[0]
  return (
    COMMAND_PREFIXES.includes(first) ||
    first.startsWith('./') ||
    first.startsWith('/')
  )
}

function findBlock(blocks, name, errors, kind) {
  const matches = blocks.filter(
    (block) => block.heading.toLowerCase() === name.toLowerCase(),
  )

  if (matches.length === 0) {
    errors.push(`Missing required ${kind} "${name}".`)
    return null
  }

  if (matches.length > 1) {
    errors.push(`Duplicate ${kind} "${name}" (found ${matches.length}).`)
    return null
  }

  return matches[0]
}

function validateChecks(lines, errors) {
  const commands = []

  for (const line of lines) {
    const match = /^\s*[-*]\s+\[([ xX])\]\s+(.*)$/.exec(line)
    if (!match) continue
    if (match[1].toLowerCase() !== 'x') continue

    const item = match[2].trim()
    const backticked = [...item.matchAll(/`([^`]+)`/g)]
      .map((m) => m[1].trim())
      .filter(isCommand)

    if (backticked.length === 0) {
      errors.push(
        `Checked item in "Checks" must include a real command in backticks: "${item}"`,
      )
    } else {
      commands.push(...backticked)
    }
  }

  if (commands.length === 0) {
    errors.push(
      'Section "Checks" must contain at least one checked command (unchecked boxes do not count).',
    )
  }
}

function validateResult(lines, errors) {
  const text = bodyText(lines)
  const tokens = [...text.matchAll(/\b(PASS|FAIL|INCONCLUSIVE)\b/g)].map(
    (match) => match[1],
  )

  if (tokens.length !== 1) {
    errors.push(
      'Verification "Result" must contain exactly one of PASS, FAIL or INCONCLUSIVE.',
    )
    return null
  }

  return tokens[0]
}

export function validatePullRequest({ event, changes = [] }) {
  const pr = event?.pull_request
  if (!pr || typeof pr !== 'object') {
    return {
      ok: false,
      skipped: false,
      errors: ['Event payload is missing pull_request.'],
      uiChanges: [],
    }
  }

  const reason = skipReason(pr)
  if (reason) {
    return {
      ok: true,
      skipped: true,
      skipReason: reason,
      errors: [],
      uiChanges: [],
    }
  }

  const errors = []
  const body = typeof pr.body === 'string' ? pr.body : ''
  const sections = parseHeadingBlocks(stripHtmlComments(body), 2)
  const sectionMap = new Map()

  for (const name of REQUIRED_SECTIONS) {
    const block = findBlock(sections, name, errors, 'section')
    sectionMap.set(name, block)
    if (block && name !== 'Verification' && !bodyText(block.lines)) {
      errors.push(`Section "${name}" is empty.`)
    }
  }

  const checks = sectionMap.get('Checks')
  if (checks) validateChecks(checks.lines, errors)

  let result = null
  const fields = new Map()
  const verification = sectionMap.get('Verification')

  if (verification) {
    const verificationBlocks = parseHeadingBlocks(
      verification.lines.join('\n'),
      3,
    )

    for (const fieldName of VERIFICATION_FIELDS) {
      const block = findBlock(
        verificationBlocks,
        fieldName,
        errors,
        'verification field',
      )
      fields.set(fieldName, block)
    }

    const resultBlock = fields.get('Result')
    if (resultBlock) result = validateResult(resultBlock.lines, errors)

    const evidenceBlock = fields.get('Evidence')
    if (evidenceBlock && !bodyText(evidenceBlock.lines)) {
      errors.push('Verification "Evidence" is empty.')
    }

    const reasonBlock = fields.get('Reason')
    if (
      (result === 'FAIL' || result === 'INCONCLUSIVE') &&
      reasonBlock &&
      !bodyText(reasonBlock.lines)
    ) {
      errors.push(`Verification "Reason" is required when Result is ${result}.`)
    }
  }

  const uiChanges = [
    ...new Set(
      changes
        .map((filePath) => String(filePath).trim())
        .filter(Boolean)
        .filter(isUiPath),
    ),
  ]

  if (uiChanges.length > 0 && result !== 'INCONCLUSIVE') {
    const beforeBlock = fields.get('Before')
    const afterBlock = fields.get('After')
    const before = beforeBlock ? beforeBlock.lines.join('\n') : ''
    const after = afterBlock ? afterBlock.lines.join('\n') : ''

    if (!hasHttpsUrl(before)) {
      errors.push(
        'UI changes require an https screenshot link in Verification "Before".',
      )
    }
    if (!hasHttpsUrl(after)) {
      errors.push(
        'UI changes require an https screenshot link in Verification "After".',
      )
    }
  }

  return {
    ok: errors.length === 0,
    skipped: false,
    errors,
    uiChanges,
    result,
  }
}

function parseArgs(argv) {
  const args = {}

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i]
    if (arg === '--event' || arg === '--changes') {
      const value = argv[i + 1]
      if (!value || value.startsWith('--')) {
        throw new Error(`Missing value for ${arg}.`)
      }
      args[arg === '--event' ? 'event' : 'changes'] = value
      i += 1
    } else if (arg === '--help' || arg === '-h') {
      args.help = true
    } else {
      throw new Error(`Unknown argument: ${arg}`)
    }
  }

  return args
}

async function readChanges(value) {
  if (!value) return []
  if (existsSync(value)) {
    return parseChanges(await readFile(value, 'utf8'))
  }
  return parseChanges(value)
}

export async function main(argv = process.argv.slice(2)) {
  const args = parseArgs(argv)
  if (args.help) {
    console.log(USAGE)
    return 0
  }

  const eventPath = args.event || process.env.GITHUB_EVENT_PATH
  if (!eventPath) {
    console.error('Missing --event path and GITHUB_EVENT_PATH is not set.')
    return 2
  }

  const event = JSON.parse(await readFile(eventPath, 'utf8'))
  const changes = await readChanges(args.changes)
  const result = validatePullRequest({ event, changes })

  if (result.skipped) {
    console.log(`PR contract skipped: ${result.skipReason}`)
    return 0
  }

  if (!result.ok) {
    console.error('PR contract validation failed:')
    for (const error of result.errors) {
      console.error(`- ${error}`)
    }
    return 1
  }

  const uiSummary =
    result.uiChanges.length > 0 ? result.uiChanges.join(', ') : 'none'
  console.log(`PR contract passed. UI changes: ${uiSummary}.`)
  return 0
}

const isMain =
  Boolean(process.argv[1]) &&
  import.meta.url === pathToFileURL(process.argv[1]).href

if (isMain) {
  main()
    .then((code) => {
      process.exitCode = code
    })
    .catch((error) => {
      console.error(error instanceof Error ? error.message : String(error))
      process.exitCode = 2
    })
}
