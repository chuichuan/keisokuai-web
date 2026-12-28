import { useEffect, useState } from 'react'
import { CodeBlock } from '../components/CodeBlock'
import { siteConfig } from '../config/site'
import { useLanguage } from '../i18n/LanguageContext'
import { publicAssetUrl } from '../lib/assets'
import { classifyAsset, pickLatestRelease, type GithubRelease } from '../lib/releases'

const WIN_HASH = 'Get-FileHash .\\KeisokuAI_Setup.exe -Algorithm SHA256'
const LINUX_HASH = 'sha256sum -c SHA256SUMS_Installers.txt'
const CHECK_ENV = 'runtime\\keisokud.exe --check-env\nKeisokuAI.exe --check-env'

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
          '作業系統：Windows 11 x64（含精簡 Nano Windows 11），或 Linux x86_64（.deb／.tar.gz）',
          'Windows 預設安裝到 C:\\KeisokuAIV12；安裝過程離線，發行包已內含 VC++ 執行期',
          '參考硬體：4 核等級 x86_64 CPU、16 GB 記憶體（例：4 路攝影機）',
          'GPU 推論為選用；無法使用 GPU 時自動改用 CPU',
          '攝影機：RTSP／NVR、ONVIF、USB（UVC），亦可使用圖片與影片檔。Nano Windows 11 的 USB 取像需要 Media Feature Pack；RTSP／影片檔不受影響',
          '上線前可執行 keisokud --check-env（可加 --json）',
        ]
      : lang === 'ja'
        ? [
            'OS：Windows 11 x64（Nano Windows 11 を含む）、または Linux x86_64（.deb／.tar.gz）',
            'Windows の既定インストール先は C:\\KeisokuAIV12。セットアップはオフラインで、VC++ ランタイムを同梱',
            '参考ハードウェア：4 コア級 x86_64 CPU、メモリー 16 GB（例：カメラ 4 台）',
            'GPU 推論は任意。GPU が使えない場合は自動的に CPU を使います',
            'カメラ：RTSP／NVR、ONVIF、USB（UVC）。画像・動画ファイルも使用可。Nano Windows 11 の USB 取得には Media Feature Pack が必要で、RTSP／動画ファイルは影響を受けません',
            '稼働前に keisokud --check-env（--json 可）を実行できます',
          ]
        : [
            'OS: Windows 11 x64, including stripped Nano Windows 11 images, or Linux x86_64 (.deb / .tar.gz)',
            'Windows default install folder is C:\\KeisokuAIV12. Setup stays offline and the package already includes the VC++ runtime',
            'Reference hardware: 4-core class x86_64 CPU and 16 GB RAM (e.g. 4 cameras)',
            'GPU inference is optional; if the GPU is unavailable, the CPU is used automatically',
            'Cameras: RTSP/NVR, ONVIF, USB (UVC); image and video files also work. USB capture on Nano Windows 11 needs the Media Feature Pack; RTSP and video files do not',
            'Run keisokud --check-env (optional --json) before go-live',
          ]

  return (
    <div className="page">
      <h1>{t.dl.title}</h1>
      <p className="lead">{t.dl.lead}</p>

      <section className="section download-package">
        <article className="card download-card">
          <p className="kicker">{t.dl.packageKicker}</p>
          <h2>{t.dl.packageTitle}</h2>
          <p className="muted">{t.dl.packageMeta}</p>
          <p>
            <a
              className="btn primary"
              href={siteConfig.downloadFolderUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.dl.downloadCta}
            </a>
          </p>
          <p className="download-url">
            <span className="muted">{t.dl.downloadUrlLabel}</span>
            <a href={siteConfig.downloadFolderUrl} target="_blank" rel="noopener noreferrer">
              {siteConfig.downloadFolderUrl}
            </a>
          </p>

          <div className="note access-note">
            <h3>{t.dl.accessTitle}</h3>
            <ul className="check-list">
              <li>{t.dl.accessPrivate}</li>
              <li>{t.dl.accessDenied}</li>
              <li>{t.dl.accessRequest}</li>
            </ul>
          </div>

          <h3>{t.dl.contentsTitle}</h3>
          <ul className="asset-list">
            <li>
              <span>
                {t.dl.windowsLabel}: <code>{siteConfig.windowsInstaller.name}</code>
              </span>
              <span className="muted">{siteConfig.windowsInstaller.sizeLabel}</span>
            </li>
            <li>
              <span>
                {t.dl.sha256Label}: <code className="hash">{siteConfig.windowsInstaller.sha256}</code>
              </span>
            </li>
            <li>
              <span>
                {t.dl.checksumLabel}: <code>{siteConfig.checksumFile}</code>
              </span>
            </li>
          </ul>
          <p className="muted">{t.dl.linuxNote}</p>
        </article>
      </section>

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
          <h2>{t.dl.githubTitle}</h2>
          <h3>
            {latest.name || latest.tag_name} <small>{latest.tag_name}</small>
          </h3>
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
            <a className="btn" href={siteConfig.githubReleasesUrl} target="_blank" rel="noopener noreferrer">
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
        <CodeBlock label="Linux" code={LINUX_HASH} />
        <CodeBlock label="Windows environment check" code={CHECK_ENV} />
      </section>
    </div>
  )
}
