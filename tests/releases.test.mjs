import test from 'node:test'
import assert from 'node:assert/strict'

function classifyAsset(name) {
  const n = name.toLowerCase()
  if (n === 'sha256sums' || n.includes('sha256')) return 'checksum'
  if (n.endsWith('.exe') || n.includes('setup')) return 'windows-installer'
  if (n.endsWith('.deb')) return 'ubuntu-deb'
  if (n.endsWith('.tar.gz') || n.endsWith('.tgz')) return 'ubuntu-tarball'
  if (n.includes('portable') || (n.includes('windows') && (n.endsWith('.zip') || n.endsWith('.7z')))) {
    return 'windows-portable'
  }
  return 'other'
}

test('classifies documented release assets', () => {
  assert.equal(classifyAsset('KeisokuAI_Setup.exe'), 'windows-installer')
  assert.equal(classifyAsset('KeisokuAI-windows-portable.zip'), 'windows-portable')
  assert.equal(classifyAsset('keisokuai_11.0.0_amd64.deb'), 'ubuntu-deb')
  assert.equal(classifyAsset('KeisokuAI-11.0.0-linux-x64.tar.gz'), 'ubuntu-tarball')
  assert.equal(classifyAsset('SHA256SUMS'), 'checksum')
})
