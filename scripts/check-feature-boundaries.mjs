#!/usr/bin/env node
// Fails when a feature in packages/app/features imports another feature.
// Features must share code through @airhomestays/ui, core, api or i18n.
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, join, relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const featuresDir = resolve(
  process.argv[2] ??
    join(
      dirname(fileURLToPath(import.meta.url)),
      '..',
      'packages/app/features',
    ),
)
const importPattern =
  /(?:import|export)\s[^'"]*?from\s*['"]([^'"]+)['"]|import\(\s*['"]([^'"]+)['"]\s*\)|require\(\s*['"]([^'"]+)['"]\s*\)/g

function walk(dir) {
  return readdirSync(dir).flatMap(name => {
    const path = join(dir, name)
    if (statSync(path).isDirectory())
      return name === 'node_modules' ? [] : walk(path)
    return /\.(ts|tsx|js|jsx)$/.test(name) ? [path] : []
  })
}

function featureOf(path) {
  const rel = relative(featuresDir, path)
  if (rel.startsWith('..')) return null
  return rel.split(sep)[0]
}

const violations = []
for (const file of walk(featuresDir)) {
  const own = featureOf(file)
  const source = readFileSync(file, 'utf8')
  for (const match of source.matchAll(importPattern)) {
    const spec = match[1] ?? match[2] ?? match[3]
    let target = null
    if (spec.startsWith('.')) {
      target = featureOf(resolve(dirname(file), spec))
    } else {
      const pkg = spec.match(/^@airhomestays\/app\/features\/([^/]+)/)
      if (pkg) target = pkg[1]
    }
    if (target && target !== own) {
      violations.push(
        `${relative(process.cwd(), file)}: imports feature "${target}" via "${spec}"`,
      )
    }
  }
}

if (violations.length > 0) {
  console.error(
    'Features must not import other features:\n' +
      violations.map(v => `  ${v}`).join('\n'),
  )
  process.exit(1)
}
console.log('Feature boundaries OK')
