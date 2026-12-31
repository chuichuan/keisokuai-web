import { Link } from 'react-router-dom'
import { siteConfig } from '../config/site'
import { useLanguage } from '../i18n/LanguageContext'

export function SupportPage() {
  const { t, lang } = useLanguage()
  const email = siteConfig.supportEmail.trim()

  const steps =
    lang === 'zh-TW'
      ? [
          '先查說明書與知識庫，確認是否為已知限制或設定問題。',
          '依下方檢查清單收集作業系統、版本、紀錄與攝影機類型。',
          '到 GitHub Issues 開立錯誤回報、技術問題或功能建議。',
          '等待回覆時請勿重複開立相同議題。',
        ]
      : lang === 'ja'
        ? [
            'まず説明書とナレッジを確認し、既知の制限や設定の問題でないかを見ます。',
            '下のチェックリストで OS、バージョン、ログ、カメラ種別を揃えます。',
            'GitHub Issues で不具合、技術的な質問、機能要望を登録します。',
            '回答待ちのあいだ、同じ内容の Issue を重複して作らないでください。',
          ]
        : [
            'Check Docs and Wiki first for known limits or setup issues.',
            'Collect OS, version, logs, and camera type with the checklist below.',
            'Open a GitHub Issue for a bug report, technical question, or feature request.',
            'Do not file duplicate issues while waiting for a reply.',
          ]

  const checklist =
    lang === 'zh-TW'
      ? [
          '作業系統與版本（Windows 11 x64，含 Nano Windows 11，或 Linux x86_64）',
          '「授權／系統狀態」頁的 KeisokuAI 版本（V12／12.0.0）、硬體 ID、推論後端、單一埠模式',
          'data\\logs\\engine.log；環境檢查請附 data\\logs\\check-env.txt；USB 問題另附 go2rtc.log',
          '攝影機類型：RTSP、ONVIF、USB、圖片或影片',
          '發生時間、操作步驟與畫面截圖',
        ]
      : lang === 'ja'
        ? [
            'OS とバージョン（Windows 11 x64。Nano Windows 11 を含む。または Linux x86_64）',
            '「ライセンス／システム」画面の KeisokuAI バージョン（V12／12.0.0）、ハードウェア ID、推論バックエンド、単一ポートモード',
            'data\\logs\\engine.log。環境確認では data\\logs\\check-env.txt、USB の問題では go2rtc.log も添付',
            'カメラ種別：RTSP、ONVIF、USB、画像、動画',
            '発生時刻、操作手順、スクリーンショット',
          ]
        : [
            'Operating system and version (Windows 11 x64, including Nano Windows 11, or Linux x86_64)',
            'KeisokuAI version (V12 / 12.0.0), Hardware ID, inference backend, and single-port mode from License / System',
            'data\\logs\\engine.log; add data\\logs\\check-env.txt for environment checks and go2rtc.log for USB camera issues',
            'Camera type: RTSP, ONVIF, USB, image, or video',
            'Time of the problem, steps taken, and screenshots',
          ]

  return (
    <div className="page narrow">
      <h1>{t.support.title}</h1>
      <p className="lead">{t.support.lead}</p>

      <section className="section">
        <article className="card known-issues-link-card">
          <h2>{t.support.knownIssuesTitle}</h2>
          <p>{t.support.knownIssuesLead}</p>
          <Link className="btn primary" to="/known-issues">
            {t.support.knownIssuesCta}
          </Link>
        </article>
      </section>

      <section className="section">
        <h2>{t.support.workflowTitle}</h2>
        <ol className="steps">
          {steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <p>
          <a className="btn primary" href={siteConfig.githubIssuesUrl} target="_blank" rel="noreferrer">
            {t.support.issuesCta}
          </a>
        </p>
      </section>

      <section className="section">
        <h2>{t.support.emailTitle}</h2>
        {email ? (
          <p>
            <a href={`mailto:${email}`}>{email}</a>
          </p>
        ) : (
          <p className="note">{t.support.emailEmpty}</p>
        )}
      </section>

      <section className="section">
        <h2>{t.support.checklistTitle}</h2>
        <ul className="check-list">
          {checklist.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="section warn-box">
        <h2>{t.support.secretsTitle}</h2>
        <ul>
          {t.support.secrets.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
    </div>
  )
}
