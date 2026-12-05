import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { afterEach, test } from 'node:test'
import { fileURLToPath } from 'node:url'

const script = join(
  dirname(fileURLToPath(import.meta.url)),
  'check-feature-boundaries.mjs',
)
let dir

function write(path, content) {
  mkdirSync(dirname(join(dir, path)), { recursive: true })
  writeFileSync(join(dir, path), content)
}

function run() {
  return spawnSync(process.execPath, [script, dir], { encoding: 'utf8' })
}

afterEach(() => rmSync(dir, { recursive: true, force: true }))

test('passes when features import only their own files and shared packages', () => {
  dir = mkdtempSync(join(tmpdir(), 'features-'))
  write(
    'auth/screens/Login.tsx',
    "import { Button } from '@airhomestays/ui'\nimport { useLogin } from '../hooks/useLogin'\n",
  )
  write('auth/hooks/useLogin.ts', 'export const useLogin = () => null\n')

  const result = run()

  assert.equal(result.status, 0, result.stderr)
})

test('fails on a relative import into another feature', () => {
  dir = mkdtempSync(join(tmpdir(), 'features-'))
  write(
    'auth/screens/Login.tsx',
    "import { x } from '../../explore/hooks/useSearch'\n",
  )
  write('explore/hooks/useSearch.ts', 'export const x = 1\n')

  const result = run()

  assert.equal(result.status, 1)
  assert.match(result.stderr, /imports feature "explore"/)
})

test('fails on a package import of another feature', () => {
  dir = mkdtempSync(join(tmpdir(), 'features-'))
  write(
    'trips/index.ts',
    "export { x } from '@airhomestays/app/features/booking'\n",
  )

  const result = run()

  assert.equal(result.status, 1)
  assert.match(result.stderr, /imports feature "booking"/)
})
