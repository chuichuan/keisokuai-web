export type ReleaseAsset = {
  name: string
  browser_download_url: string
  size: number
}

export type GithubRelease = {
  tag_name: string
  name: string | null
  body: string | null
  published_at: string | null
  html_url: string
  prerelease: boolean
  draft: boolean
  assets: ReleaseAsset[]
}

export type AssetKind =
  | 'windows-installer'
  | 'windows-portable'
  | 'ubuntu-deb'
  | 'ubuntu-tarball'
  | 'checksum'
  | 'other'

export function classifyAsset(name: string): AssetKind {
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

export function pickLatestRelease(releases: GithubRelease[]): GithubRelease | null {
  return releases.find((release) => !release.draft) ?? null
}
