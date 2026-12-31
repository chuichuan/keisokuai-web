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
const itemsBlock = data.slice(data.indexOf('export const knownIssues:'))

const bannedCompanies =
  /BreathFocus|Intel|Google|Microsoft|OpenVINO|Nx Witness|Milestone|TigerSTOR|TigerVision|Visual C\+\+|GitHub|Amazon|NVIDIA|AMD/i
const sourcePathLeak =
  /internal\/|src\/|`[^`]+`|GET \/[A-Za-z]|\/api\/|[A-Za-z]:\\|\\\\[A-Za-z]|[A-Za-z0-9_./-]+\.(?:go|ts|tsx|py|json|md|exe|dll)\b/i
const emailLeak = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i
const sensitiveLeak =
  /unlimited trial|不限時|期限が付かない|沒有到期|trial can|bypass|exploit|unsigned|數位簽章|デジタル署名|password file|密碼檔|パスワードファイル|30-day trial|試用 30|試用日数|license major|授權主版本|ライセンスの主番号|unencrypted|未加密|非暗号|third-party|第三方|外部部品|development-only package|開發工具鏈|開発用部品|Authenticode|cluster_disabled|signtool|KEISOKU_SIGN_CERT/i

const openIds = ['KI-021', 'KI-029', 'KI-031', 'KI-033', 'WIN-004', 'WIN-008', 'WIN-020']
const openReasons = {
  'KI-021': 'by-design',
  'KI-029': 'by-design',
  'KI-031': 'by-design',
  'KI-033': 'by-design',
  'WIN-004': 'model-limitation',
  'WIN-008': 'needs-certificate',
  'WIN-020': 'needs-update-key',
}

function summaryField(block, lang) {
  const pattern = lang === 'zh-TW' ? /'zh-TW':\s*'([^']*)'/ : new RegExp(`${lang}:\\s*'([^']*)'`)
  const match = block.match(pattern)
  return match?.[1] ?? ''
}

function itemBlock(id) {
  const start = data.indexOf(`id: '${id}'`)
  assert.ok(start >= 0, `missing ${id}`)
  const next = data.indexOf('\n  {\n    id:', start + 1)
  return data.slice(start, next === -1 ? data.length : next)
}

test('known issues data has 56 public items for the current 4th-edition download', () => {
  assert.equal(ids.length, 56)
  assert.equal(new Set(ids).size, 56)
  assert.equal(summaries.length, 56)
  assert.match(data, /appliesTo: '6d707e2'/)
  assert.equal([...itemsBlock.matchAll(/appliesTo: '6d707e2'/g)].length, 56)
  assert.doesNotMatch(data, /\btitle:/)
  assert.doesNotMatch(data, /\barea:/)
  assert.match(data, /fixedIn\?: string/)
  assert.match(data, /openReason\?: KnownIssueOpenReason/)
})

test('49 items are fixed in the two batches and 7 remain open with public reasons', () => {
  assert.equal([...itemsBlock.matchAll(/status: 'fixed'/g)].length, 49)
  assert.equal([...itemsBlock.matchAll(/status: 'open'/g)].length, 7)
  assert.equal([...itemsBlock.matchAll(/fixedIn: 'a948579'/g)].length, 26)
  assert.equal([...itemsBlock.matchAll(/fixedIn: '0168b5d'/g)].length, 17)
  assert.equal([...itemsBlock.matchAll(/fixedIn: '91af2e6'/g)].length, 4)
  assert.equal([...itemsBlock.matchAll(/fixedIn: '5851ca0'/g)].length, 2)
  for (const id of ids) {
    const block = itemBlock(id)
    if (openIds.includes(id)) {
      assert.match(block, /status: 'open'/)
      assert.match(block, new RegExp(`openReason: '${openReasons[id]}'`))
      assert.doesNotMatch(block, /fixedIn:/)
    } else {
      assert.match(block, /status: 'fixed'/)
      assert.match(block, /fixedIn: '(?:a948579|0168b5d|91af2e6|5851ca0)'/)
      assert.doesNotMatch(block, /openReason:/)
    }
  }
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
    const block = itemBlock(id)
    assert.match(block, new RegExp(expected['zh-TW'].replace(/[.*+?^${}()|[\]\\]/g, '\\$&')))
    assert.match(block, new RegExp(expected.en.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')))
    assert.match(block, new RegExp(expected.ja.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')))
  }

  const ki001 = itemBlock('KI-001')
  assert.doesNotMatch(ki001, /unlimited|不限時|期限が付かない|到期/)
})

test('known issues page, support, and downloads are wired in all 3 languages', () => {
  assert.match(app, /path="known-issues"/)
  assert.match(support, /to="\/known-issues"/)
  assert.match(download, /to="\/known-issues"/)
  assert.match(page, /fixedIn/)
  assert.match(page, /t\.knownIssues\.fixedIn/)
  assert.match(page, /filterStatus/)
  assert.match(page, /openReason/)
  assert.match(page, /setStatus/)
  for (const token of [
    '已知問題',
    'Known Issues',
    '既知の問題',
    '已知問題：49 項已修正，7 項待處理',
    'Known issues: 49 fixed, 7 still open',
    '既知の問題：49 件修正済み、7 件未対応',
    '未修正',
    "statusOpen: 'Open'",
    '已修正',
    "statusFixed: 'Fixed'",
    '修正済み',
    '已於 V12.0 第 5 版修正 · {commit}',
    'Fixed in V12.0 (5th Dev build) · {commit}',
    'V12.0 第 5 版で修正済み · {commit}',
    '設計如此',
    'by design',
    '仕様どおり',
    '需要憑證',
    'needs certificate',
    '証明書が必要',
    '需要更新金鑰',
    'needs update key',
    '更新キーが必要',
    '模型限制',
    'model limitation',
    'モデルの制限',
    '第 5 版',
    '5th edition',
    '第 5 版',
  ]) {
    assert.match(messages, new RegExp(token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')))
  }
})

test('download package card still describes the 4th edition until the 5th package is uploaded', () => {
  assert.match(messages, /開發無限制版（第 4 版）/)
  assert.match(messages, /Unrestricted Dev Build \(4th Edition\)/)
  assert.match(messages, /開発向け無制限版（第 4 版）/)
  assert.match(site, /downloadCommit:\s*'6d707e2'/)
  assert.doesNotMatch(site, /0168b5d|a948579/)
})
