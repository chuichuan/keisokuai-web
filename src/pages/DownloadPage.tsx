import { useEffect, useState } from 'react'
import { CodeBlock } from '../components/CodeBlock'
import { siteConfig } from '../config/site'
import { useLanguage } from '../i18n/LanguageContext'
import { publicAssetUrl } from '../lib/assets'
import { classifyAsset, pickLatestRelease, type GithubRelease } from '../lib/releases'

const WIN_HASH = 'Get-FileHash .\\KeisokuAI_Setup.exe -Algorithm SHA256'
const LINUX_HASH = 'sha256sum -c SHA256SUMS'

export function DownloadPage() {
  const { t, lang } = useLanguage()
  const [releases, setReleases] = useState<GithubRelease[]>([])
  const [status, setStatus] = useState<'loading' | 'ready' | 'empty' | 'error'>('loading')

  useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        const response = await fetch(siteConfig.githubReleasesApi, {
          headers: { Accept: 'application/vnd.github+json' },
        })
        if (!response.ok) {
          if (!cancelled) setStatus(response.status === 403 ? 'error' : 'empty')
          return
        }
        const data = (await response.json()) as GithubRelease[]
        if (cancelled) return
        const published = data.filter((item) => !item.draft)
        setReleases(published)
        setStatus(published.length === 0 ? 'empty' : 'ready')
      } catch {
        if (!cancelled) setStatus('error')
      }
    }
    void load()
    return () => {
      cancelled = true
    }
  }, [])

  const latest = pickLatestRelease(releases)
  const salesLabels = {
    'zh-TW': t.dl.salesZh,
    en: t.dl.salesEn,
    ja: t.dl.salesJa,
  } as const

  const requirements =
    lang === 'zh-TW'
      ? [
          '作業系統：Windows 11 x64（亦可於 Windows 10 x64 執行），或 Ubuntu 24.04 LTS x86_64',
          '參考硬體：Intel Core i3-1320PE 等級 CPU、16 GB 記憶體（例：4 路攝影機）',
          'Windows 需 Visual C++ 2015–2022 可轉散發套件（x64）；GPU 推論為選用',
          '攝影機：RTSP／NVR、ONVIF、USB（UVC），亦可使用圖片與影片檔',
        ]
      : lang === 'ja'
        ? [
            'OS：Windows 11 x64（Windows 10 x64 でも動作）、または Ubuntu 24.04 LTS x86_64',
            '参考ハードウェア：Intel Core i3-1320PE クラスの CPU、メモリー 16 GB（例：カメラ 4 台）',
            'Windows では Visual C++ 2015–2022 再頒布可能パッケージ（x64）が必要。GPU 推論は任意',
            'カメラ：RTSP／NVR、ONVIF、USB（UVC）。画像・動画ファイルも使用可',
          ]
        : [
            'OS: Windows 11 x64 (also runs on Windows 10 x64), or Ubuntu 24.04 LTS x86_64',
            'Reference hardware: Intel Core i3-1320PE class CPU and 16 GB RAM (e.g. 4 cameras)',
            'Windows needs the Visual C++ 2015–2022 Redistributable (x64); GPU inference is optional',
            'Cameras: RTSP/NVR, ONVIF, USB (UVC); image and video files also work',
          ]

  return (
    <div className="page">
      <h1>{t.dl.title}</h1>
      <p className="lead">{t.dl.lead}</p>

      <section className="section sales-decks">
        <h2>{t.dl.salesTitle}</h2>
        <p className="muted">{t.dl.salesLead}</p>
        <div className="card-grid">
          {siteConfig.salesDecks.map((deck) => {
            const href = publicAssetUrl(deck.file)
            const filename = deck.file.split('/').pop() ?? deck.file
            const current = deck.lang === lang
            return (
              <article key={deck.file} className={current ? 'card deck-card current' : 'card deck-card'}>
                <h3>{salesLabels[deck.lang]}</h3>
                <p className="muted">{t.dl.salesMeta}</p>
                <a className="btn primary" href={href} download={filename}>
                  {t.dl.salesDownload}
                </a>
              </article>
            )
          })}
        </div>
      </section>

      {status === 'loading' ? <p className="muted">{t.dl.loading}</p> : null}

      {status === 'ready' && latest ? (
        <section className="section">
          <h2>
            {latest.name || latest.tag_name} <small>{latest.tag_name}</small>
          </h2>
          {latest.published_at ? (
            <p className="muted">
              {t.dl.published}: {new Date(latest.published_at).toLocaleString()}
            </p>
          ) : null}
          {latest.body ? (
            <>
              <h3>{t.dl.notes}</h3>
              <pre className="notes">{latest.body}</pre>
            </>
          ) : null}
          <h3>{t.dl.assets}</h3>
          <ul className="asset-list">
            {latest.assets.map((asset) => (
              <li key={asset.name}>
                <a href={asset.browser_download_url}>{asset.name}</a>
                <span className="muted">
                  {classifyAsset(asset.name)} · {(asset.size / (1024 * 1024)).toFixed(1)} MB
                </span>
              </li>
            ))}
          </ul>
          {releases.length > 1 ? (
            <ul className="release-history">
              {releases.slice(1).map((release) => (
                <li key={release.tag_name}>
                  <a href={release.html_url}>{release.tag_name}</a>
                </li>
              ))}
            </ul>
          ) : null}
        </section>
      ) : null}

      {status === 'empty' || status === 'error' ? (
        <section className="section empty-state">
          <h2>{t.dl.emptyTitle}</h2>
          <p>{status === 'error' ? t.dl.rateLimit : t.dl.emptyLead}</p>
          <p>
            <a className="btn primary" href={siteConfig.githubReleasesUrl} target="_blank" rel="noreferrer">
              {t.dl.releasesCta}
            </a>
          </p>
        </section>
      ) : null}

      <section className="section">
        <h2>{t.dl.requirementsTitle}</h2>
        <ul className="check-list">
          {requirements.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="section">
        <h2>{t.dl.trialTitle}</h2>
        <p>
          {lang === 'zh-TW'
            ? '安裝後尚未安裝授權檔時，以試用版執行：30 天、全功能、最多 4 路攝影機。每台電腦可申請一次 30 天延長。'
            : lang === 'ja'
              ? 'ライセンス未導入のあいだは試用版です。30 日間、全機能、カメラ最大 4 台。延長は 1 台につき 1 回です。'
              : 'Until a license file is installed, the product runs as a trial: 30 days, all features, up to 4 cameras. One 30-day extension is available per computer.'}
        </p>
      </section>

      <section className="section">
        <h2>{t.dl.verifyTitle}</h2>
        <CodeBlock label="Windows PowerShell" code={WIN_HASH} />
        <CodeBlock label="Ubuntu" code={LINUX_HASH} />
      </section>
    </div>
  )
}
