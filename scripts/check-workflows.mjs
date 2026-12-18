#!/usr/bin/env node
/** Read-only supply-chain contract for the CI and publish workflows. */
import { readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const read = path => readFileSync(join(ROOT, path), 'utf8')
const ci = read('.github/workflows/ci.yml')
const publish = read('.github/workflows/publish.yml')
const problems = []

/** Escape a literal command so it can be anchored in a RegExp (dots, colons, plus signs). */
const escapeForRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/** One `- run:` step, matched as a whole line. */
const runStepPattern = (command) =>
  new RegExp(`^(?:\\s*-\\s*run:|\\s+run:)\\s*${escapeForRegExp(command)}\\s*$`, 'm')

if (runStepPattern('pnpm run test').test('      - run: pnpm run test:non-gate\n')) {
  problems.push('ciRequired matcher is broken: "pnpm run test" matched a "pnpm run test:non-gate" line')
}

for (const [path, text] of [['.github/workflows/ci.yml', ci], ['.github/workflows/publish.yml', publish]]) {
  for (const match of text.matchAll(/^\s*-\s+uses:\s+([^\s#]+)(?:\s+#.*)?$/gm)) {
    const spec = match[1]
    if (spec.startsWith('./')) continue
    const at = spec.lastIndexOf('@')
    const ref = at === -1 ? '' : spec.slice(at + 1)
    if (!/^[0-9a-f]{40}$/.test(ref)) problems.push(`${path}: action is not pinned to a full commit SHA: ${spec}`)
  }
  if (/pull_request_target\s*:/.test(text)) problems.push(`${path}: pull_request_target is forbidden for this repository`)
}

const ciRequired = [
  'pnpm install --frozen-lockfile',
  'pnpm run typecheck',
  'pnpm run lint',
  'node scripts/check-docs.mjs',
  'node scripts/namespace-contract.mjs',
  'node scripts/css-closure.mjs',
  'node scripts/i18n-orphans.mjs',
  'pnpm run build',
  'pnpm run test',
  'pnpm run test:non-gate',
  'node scripts/check-package.mjs',
  'node scripts/check-workflows.mjs',
  'node demo/check-static.mjs',
  'node demo/check-runtime.mjs',
  'node scripts/check-release-ready.mjs',
  'bash scripts/verify-carryin.sh',
  'pnpm pack --dry-run',
]
for (const command of ciRequired) {
  if (!runStepPattern(command).test(ci)) problems.push(`CI is missing: ${command}`)
}
if (/^\s*-\s+run:\s+\.\/node_modules\/\.bin\/vitest run\s*$/m.test(ci)) {
  problems.push('CI runs the full test suite after the complementary lane steps; every project must run exactly once')
}
if (!/concurrency:[\s\S]*cancel-in-progress:\s*true/.test(ci)) problems.push('CI must cancel superseded runs')

const publishRequired = [
  'workflow_dispatch:',
  'id-token: write',
  "github.ref != 'refs/heads/main'",
  'pnpm install --frozen-lockfile',
  'pnpm run verify',
  'pnpm pack --dry-run',
  'npm publish --access public',
]
for (const contract of publishRequired) if (!publish.includes(contract)) problems.push(`Publish is missing: ${contract}`)
if (/NPM_TOKEN\s*:|NODE_AUTH_TOKEN\s*:/.test(publish)) problems.push('Publish must not inject a long-lived npm token')
if (/npm publish[^\n]*--ignore-scripts/.test(publish)) problems.push('Publish must not bypass package lifecycle checks')

if (problems.length > 0) {
  console.error(`❌ workflow security contract found ${problems.length} problem(s):`)
  for (const problem of problems) console.error(`  · ${problem}`)
  process.exit(1)
}
console.log('✅ workflow security contract passed (SHA pins, CI gates, OIDC publish from main)')
