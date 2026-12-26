import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const decks = [
  'KeisokuAI_Sales_Deck_zh-TW.pdf',
  'KeisokuAI_Sales_Deck_EN.pdf',
  'KeisokuAI_Sales_Deck_JA.pdf',
]
const banned = /TigerSTOR|TigerVision|Indigo Amber|AI-Tiger/i

test('trilingual sales deck PDFs are published under public/downloads', () => {
  for (const name of decks) {
    const path = join(root, 'public/downloads', name)
    assert.equal(existsSync(path), true, `missing ${name}`)
    const bytes = readFileSync(path)
    assert.equal(bytes.subarray(0, 5).toString('utf8'), '%PDF-', `${name} is not a PDF`)
    assert.ok(bytes.length > 100_000, `${name} looks too small`)
    assert.doesNotMatch(bytes.toString('latin1'), banned, `${name} metadata still has a company name`)
  }
})

test('download page and i18n expose all three sales deck PDFs', () => {
  const page = readFileSync(join(root, 'src/pages/DownloadPage.tsx'), 'utf8')
  const site = readFileSync(join(root, 'src/config/site.ts'), 'utf8')
  const messages = readFileSync(join(root, 'src/i18n/messages.ts'), 'utf8')
  assert.match(page, /salesDecks/)
  assert.match(page, /publicAssetUrl/)
  assert.match(page, /download=\{filename\}/)
  for (const name of decks) {
    assert.match(site, new RegExp(name.replace('.', '\\.')))
  }
  for (const token of ['salesTitle', 'salesLead', 'salesDownload', 'salesZh', 'salesEn', 'salesJa', '繁體中文 PDF', 'English PDF', '日本語 PDF']) {
    const matches = messages.split(token).length - 1
    assert.ok(matches >= 3, `messages missing ${token} in all languages`)
  }
  assert.doesNotMatch(messages, banned)
  assert.doesNotMatch(page, banned)
})
