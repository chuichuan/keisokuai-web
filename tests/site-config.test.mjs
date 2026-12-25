import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

test('supportEmail starts empty and site config has no fabricated contact', () => {
  const source = readFileSync(new URL('../src/config/site.ts', import.meta.url), 'utf8')
  assert.match(source, /supportEmail:\s*''/)
  assert.doesNotMatch(source, /@/)
})
