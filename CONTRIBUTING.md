# Contributing

## Local setup

```bash
npm ci
npm run dev
```

## Checks

Run these before opening a PR:

```bash
npm run lint
npm run type-check
npm run build
npm run pr:test
```

`npm run type-check` runs `tsc --noEmit` with `checkJs: false`; it checks JSX
syntax and module resolution, not JavaScript types. The project is plain JSX
with no TypeScript migration.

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
npm run pr:validate -- --event event.json --changes changed-files.txt
npm run pr:test
```

The PR contract checks the shape and evidence in the PR description. It does
**not** prove that tests passed or that the listed commands were actually run.

## Reviewing the contract itself

The validator and workflow live in the same repository as the code, so a PR can
edit its own validator. Use `CODEOWNERS` and branch protection rules to require
maintainer review for `.github/workflows/`, `.github/pull_request_template.md`,
and `scripts/pr-contract/`.
