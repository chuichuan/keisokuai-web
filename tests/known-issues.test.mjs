import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const data = readFileSync(new URL('../src/data/knownIssues.ts', import.meta.url), 'utf8')
const page = readFileSync(new URL('../src/pages/KnownIssuesPage.tsx', import.meta.url), 'utf8')
const support = readFileSync(new URL('../src/pages/SupportPage.tsx', import.meta.url), 'utf8')
const download = readFileSync(new URL('../src/pages/DownloadPage.tsx', import.meta.url), 'utf8')
const app = readFileSync(new URL('../src/App.tsx', import.meta.url), 'utf8')
const messages = readFileSync(new URL('../src/i18n/messages.ts', import.meta.url), 'utf8')
const site = readFileSync(new URL('../src/config/site.ts', import.meta.url), 'utf8')

const ids = [...data.matchAll(/id: '((?:KI|WIN)-\d+)'/g)].map((match) => match[1])
const summaries = [...data.matchAll(/public:\s*\{([\s\S]*?)\n    \}/g)].map((match) => match[1])

const bannedCompanies =
  /BreathFocus|Intel|Google|Microsoft|OpenVINO|Nx Witness|Milestone|TigerSTOR|TigerVision|Visual C\+\+|GitHub|Amazon|NVIDIA|AMD/i
const sourcePathLeak =
  /internal\/|src\/|`[^`]+`|GET \/[A-Za-z]|\/api\/|[A-Za-z]:\\|\\\\[A-Za-z]|[A-Za-z0-9_./-]+\.(?:go|ts|tsx|py|json|md|exe|dll)\b/i
const emailLeak = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i
const sensitiveLeak =
  /unlimited trial|不限時|期限が付かない|沒有到期|trial can|bypass|exploit|unsigned|數位簽章|デジタル署名|password file|密碼檔|パスワードファイル|30-day trial|試用 30|試用日数|license major|授權主版本|ライセンスの主番号|unencrypted|未加密|非暗号|third-party|第三方|外部部品|development-only package|開發工具鏈|開発用部品/i

function summaryField(block, lang) {
  const pattern = lang === 'zh-TW' ? /'zh-TW':\s*'([^']*)'/ : new RegExp(`${lang}:\\s*'([^']*)'`)
  const match = block.match(pattern)
  return match?.[1] ?? ''
}

test('known issues data has 56 public items for 6d707e2', () => {
  assert.equal(ids.length, 56)
  assert.equal(new Set(ids).size, 56)
  assert.equal(summaries.length, 56)
  assert.match(data, /appliesTo: '6d707e2'/)
  const itemsBlock = data.slice(data.indexOf('export const knownIssues:'))
  assert.equal([...itemsBlock.matchAll(/appliesTo: '6d707e2'/g)].length, 56)
  assert.doesNotMatch(data, /\btitle:/)
  assert.doesNotMatch(data, /\barea:/)
  assert.match(data, /fixedIn\?: string/)
})

test('every known issue has zh-TW, en, and ja public summaries', () => {
  for (const [index, block] of summaries.entries()) {
    const zh = summaryField(block, 'zh-TW')
    const en = summaryField(block, 'en')
    const ja = summaryField(block, 'ja')
    assert.ok(zh.trim(), `${ids[index]} missing zh-TW summary`)
    assert.ok(en.trim(), `${ids[index]} missing en summary`)
    assert.ok(ja.trim(), `${ids[index]} missing ja summary`)
  }
})

test('known issues public copy leaks no source paths, emails, or company names', () => {
  assert.doesNotMatch(data, sourcePathLeak)
  assert.doesNotMatch(data, emailLeak)
  assert.doesNotMatch(page, emailLeak)
  assert.doesNotMatch(data, bannedCompanies)
  assert.doesNotMatch(page, bannedCompanies)
  assert.doesNotMatch(data, sensitiveLeak)
  assert.match(site, /supportEmail:\s*''/)
})

test('security, licensing, auth, and signing items stay generic', () => {
  const generic = {
    'KI-001': {
      'zh-TW': '授權相關的穩定性改善已排入後續更新。',
      en: 'A licensing-related robustness improvement is planned.',
      ja: 'ライセンス関連の堅牢性向上を予定しています。',
    },
    'KI-003': {
      'zh-TW': '授權相關的穩定性改善已排入後續更新。',
      en: 'A licensing-related robustness improvement is planned.',
      ja: 'ライセンス関連の堅牢性向上を予定しています。',
    },
    'KI-012': {
      'zh-TW': '登入相關的穩定性改善已排入後續更新。',
      en: 'A sign-in related robustness item is planned.',
      ja: 'ログイン関連の堅牢性向上を予定しています。',
    },
    'KI-019': {
      'zh-TW': '安全性強化項目已排入後續更新。',
      en: 'A security hardening item is planned.',
      ja: 'セキュリティ強化項目を予定しています。',
    },
    'KI-031': {
      'zh-TW': '授權相關的穩定性改善已排入後續更新。',
      en: 'A licensing-related robustness improvement is planned.',
      ja: 'ライセンス関連の堅牢性向上を予定しています。',
    },
    'WIN-008': {
      'zh-TW': '安全性強化項目已排入後續更新。',
      en: 'A security hardening item is planned.',
      ja: 'セキュリティ強化項目を予定しています。',
    },
  }

  for (const [id, expected] of Object.entries(generic)) {
    const start = data.indexOf(`id: '${id}'`)
    assert.ok(start >= 0, `missing ${id}`)
    const block = data.slice(start, data.indexOf('id: ', start + 1) === -1 ? data.length : data.indexOf('\n  {\n    id:', start + 1))
    assert.match(block, new RegExp(expected['zh-TW'].replace(/[.*+?^${}()|[\]\\]/g, '\\$&')))
    assert.match(block, new RegExp(expected.en.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')))
    assert.match(block, new RegExp(expected.ja.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')))
  }

  const ki001 = data.slice(data.indexOf("id: 'KI-001'"), data.indexOf("id: 'KI-002'"))
  assert.doesNotMatch(ki001, /unlimited|不限時|期限が付かない|到期/)
})

test('known issues page, support, and downloads are wired in all 3 languages', () => {
  assert.match(app, /path="known-issues"/)
  assert.match(support, /to="\/known-issues"/)
  assert.match(download, /to="\/known-issues"/)
  assert.match(page, /fixedIn/)
  assert.match(page, /t\.knownIssues\.fixedIn/)
  for (const token of [
    '已知問題',
    'Known Issues',
    '既知の問題',
    '已知問題（56 項，持續更新中）',
    'Known issues (56 items, still updating)',
    '既知の問題（56 件、継続更新中）',
    '未修正',
    "statusOpen: 'Open'",
    '已於 {version} 修正',
    'Fixed in {version}',
    '{version} で修正済み',
  ]) {
    assert.match(messages, new RegExp(token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')))
  }
})
