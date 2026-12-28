import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const site = readFileSync(new URL('../src/config/site.ts', import.meta.url), 'utf8')
const page = readFileSync(new URL('../src/pages/DownloadPage.tsx', import.meta.url), 'utf8')
const messages = readFileSync(new URL('../src/i18n/messages.ts', import.meta.url), 'utf8')
const product = readFileSync(new URL('../src/pages/ProductPage.tsx', import.meta.url), 'utf8')
const banned = /TigerSTOR|TigerVision|Indigo Amber|AI-Tiger/i
const folderUrl = 'https://drive.google.com/drive/folders/1D_8sxWU_ajSim4lM6Fq2rvica5s5lYTe'
const sha256 = '2fe907e8a2994cc23b16186fb5ed7039c980e7b38d9702e7523c38900007a1bd'

test('site config keeps the live private download folder and installer metadata', () => {
  assert.match(site, /supportEmail:\s*''/)
  assert.match(site, new RegExp(folderUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')))
  assert.match(site, /downloadCommit:\s*'6d707e2'/)
  assert.match(site, /downloadBuildDate:\s*'2026-12-27'/)
  assert.match(site, /KeisokuAI_Setup\.exe/)
  assert.match(site, /164\.2 MB/)
  assert.match(site, new RegExp(sha256))
  assert.match(site, /SHA256SUMS_Installers\.txt/)
  assert.match(site, /KeisokuAI-6d707e2-linux-x64\.tar\.gz/)
  assert.match(site, /keisokuai_6d707e2_amd64\.deb/)
  assert.doesNotMatch(site, /@/)
})

test('download page exposes the folder link with a safe external target', () => {
  assert.match(page, /siteConfig\.downloadFolderUrl/)
  assert.match(page, /target="_blank"/)
  assert.match(page, /rel="noopener noreferrer"/)
  assert.match(page, /t\.dl\.downloadCta/)
  assert.match(page, /t\.dl\.accessPrivate/)
  assert.match(page, /t\.dl\.accessDenied/)
  assert.match(page, /t\.dl\.accessRequest/)
  assert.match(page, /siteConfig\.windowsInstaller\.sha256/)
  assert.match(page, /SHA256SUMS_Installers\.txt/)
  assert.doesNotMatch(page, /emptyTitle|emptyLead|尚未發布安裝檔|No installer published yet/)
  assert.doesNotMatch(page, banned)
})

test('homepage download CTA still points at the DL page', () => {
  assert.match(product, /to="\/dl"/)
  assert.match(product, /t\.product\.ctaDl/)
})

test('download copy covers access policy and package details in all 3 languages', () => {
  const i18nTokens = [
    'packageTitle',
    'downloadCta',
    'accessTitle',
    'accessPrivate',
    'accessDenied',
    'accessRequest',
    'linuxNote',
    '需要存取權',
    'You need access',
    'アクセスが必要です',
    '開發無限制版',
    'Unrestricted Dev Build',
    '開発向け無制限版',
    '6d707e2',
  ]
  for (const token of i18nTokens) {
    const matches = messages.split(token).length - 1
    const minimum = /[\u3040-\u30ff\u4e00-\u9fff]/.test(token) || token.includes(' ') ? 1 : 3
    assert.ok(matches >= minimum, `messages missing ${token}`)
  }
  const published = `${site}\n${page}\n${messages}`
  for (const token of [
    'KeisokuAI_Setup.exe',
    'SHA256SUMS_Installers.txt',
    'KeisokuAI-6d707e2-linux-x64.tar.gz',
    'keisokuai_6d707e2_amd64.deb',
  ]) {
    assert.match(published, new RegExp(token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')))
  }
  assert.match(messages, /私人／受限的 Google Drive 資料夾/)
  assert.match(messages, /private \/ restricted Google Drive folder/)
  assert.match(messages, /非公開／制限付きの Google Drive フォルダー/)
  assert.match(messages, /要求存取權/)
  assert.match(messages, /Request Access/)
  assert.match(messages, /アクセスをリクエスト/)
  assert.doesNotMatch(messages, banned)
  assert.doesNotMatch(messages, /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i)
})
