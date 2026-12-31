import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const docs = {
  'zh-TW': readFileSync(new URL('../src/content/docs.zh.ts', import.meta.url), 'utf8'),
  en: readFileSync(new URL('../src/content/docs.en.ts', import.meta.url), 'utf8'),
  ja: readFileSync(new URL('../src/content/docs.ja.ts', import.meta.url), 'utf8'),
}
const wiki = readFileSync(new URL('../src/content/wiki.ts', import.meta.url), 'utf8')
const site = [
  ...Object.values(docs),
  wiki,
  readFileSync(new URL('../src/config/site.ts', import.meta.url), 'utf8'),
  readFileSync(new URL('../src/i18n/messages.ts', import.meta.url), 'utf8'),
].join('\n')

function ids(source) {
  return [...source.matchAll(/^\s+id: '([^']+)'/gm)].map((match) => match[1])
}

function wikiSlice(langMarker, nextMarker) {
  const start = wiki.indexOf(langMarker)
  const end = nextMarker ? wiki.indexOf(nextMarker) : wiki.length
  assert.ok(start >= 0, `missing ${langMarker}`)
  return wiki.slice(start, end)
}

const required = [
  'ksv_',
  'ksk_',
  '/api/v2/service-keys',
  '/api/v2/users',
  '/api/v2/auth/session',
  '/api/v2/auth/refresh',
  'hmacSecret',
  'X-Keisoku-Signature',
  'Keisoku/11',
  'nextAfter',
  'tls-cert',
  'tls-key',
  'TLS_CERT_FILE',
  'TLS_KEY_FILE',
  '--tls-self-signed',
  '127.0.0.1',
  '/api/v2/bseq/settings',
  '/api/v2/bseq/metrics',
  'BSEQ_DOWNSCALE',
  'DOWNSCALE',
  'bilinear',
  'Powered by BSeq™ from BreathFocus™',
  '12.0.0',
  'KeisokuAIV12',
  'ANOMALY',
  '--check-env',
  'bseq-patch',
  '/api/v2/stream',
  'K11-',
]

test('docs and wiki keep the same ids in all 3 languages', () => {
  assert.deepEqual(ids(docs.en), ids(docs['zh-TW']))
  assert.deepEqual(ids(docs.en), ids(docs.ja))
  const wikiEn = ids(wikiSlice('const wikiEn', 'const wikiZh'))
  const wikiZh = ids(wikiSlice('const wikiZh', 'const wikiJa'))
  const wikiJa = ids(wikiSlice('const wikiJa', 'export const wikiArticles'))
  assert.deepEqual(wikiEn, wikiZh)
  assert.deepEqual(wikiEn, wikiJa)
  for (const id of ['https-tls', 'bseq-gating', 'api-service-keys', 'api-users-session', 'out-webhook-hmac', 'v12-kernel', 'single-port', 'dashboard-setup', 'anomaly-capsule']) {
    assert.ok(ids(docs.en).includes(id), `docs missing ${id}`)
  }
  for (const id of ['service-keys', 'users-session', 'https-tls', 'webhook-events', 'bseq-deploy', 'module-console', 'single-port', 'quick-setup', 'anomaly-golden', 'nano-deploy']) {
    assert.ok(wikiEn.includes(id), `wiki missing ${id}`)
  }
})

test('V12 integrator topics are documented in every language', () => {
  for (const [lang, source] of Object.entries(docs)) {
    for (const token of required) {
      assert.ok(source.includes(token), `${lang} docs missing ${token}`)
    }
  }
  const slices = {
    en: wikiSlice('const wikiEn', 'const wikiZh'),
    'zh-TW': wikiSlice('const wikiZh', 'const wikiJa'),
    ja: wikiSlice('const wikiJa', 'export const wikiArticles'),
  }
  for (const [lang, source] of Object.entries(slices)) {
    for (const token of required) {
      assert.ok(source.includes(token), `${lang} wiki missing ${token}`)
    }
  }
})

test('docs and wiki search haystacks include commands and tables', () => {
  const docsPage = readFileSync(new URL('../src/pages/DocsPage.tsx', import.meta.url), 'utf8')
  const wikiPage = readFileSync(new URL('../src/pages/WikiPage.tsx', import.meta.url), 'utf8')
  assert.match(docsPage, /section\.commands/)
  assert.match(docsPage, /section\.table/)
  assert.match(wikiPage, /article\.commands/)
})

test('site copy has no fabricated contacts, prices, or BSeq internals', () => {
  assert.doesNotMatch(site, /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i)
  assert.doesNotMatch(site, /\$\d|USD|NT\$|¥\d/)
  const bseqDocs = docs.en.slice(docs.en.indexOf("id: 'bseq-gating'"), docs.en.indexOf("id: 'cluster-update'"))
  assert.doesNotMatch(bseqDocs, /kernel|BgAlpha|MotionZ|binomial|Z threshold|formula/i)
})

test('site copy stays ODM-friendly and names V12', () => {
  const pages = [
    site,
    readFileSync(new URL('../src/content/product.ts', import.meta.url), 'utf8'),
    readFileSync(new URL('../src/pages/ProductPage.tsx', import.meta.url), 'utf8'),
    readFileSync(new URL('../src/pages/DownloadPage.tsx', import.meta.url), 'utf8'),
    readFileSync(new URL('../src/pages/SupportPage.tsx', import.meta.url), 'utf8'),
    readFileSync(new URL('../src/pages/KnownIssuesPage.tsx', import.meta.url), 'utf8'),
    readFileSync(new URL('../src/data/knownIssues.ts', import.meta.url), 'utf8'),
    readFileSync(new URL('../index.html', import.meta.url), 'utf8'),
  ].join('\n')
  assert.match(pages, /KeisokuAI V12/)
  assert.match(pages, /12\.0\.0/)
  assert.doesNotMatch(pages, /Intel|Google Sheets|Milestone|Nx Witness|Microsoft|Visual C\+\+|TigerSTOR|TigerVision/i)
  assert.doesNotMatch(pages, /KeisokuAI V11/)
})
