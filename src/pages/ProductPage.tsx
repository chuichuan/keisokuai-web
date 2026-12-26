import { Link } from 'react-router-dom'
import { siteConfig } from '../config/site'
import { capsules, editionRows, modules, operations, outputs } from '../content/product'
import { useLanguage } from '../i18n/LanguageContext'

export function ProductPage() {
  const { t, lang } = useLanguage()

  return (
    <div className="page">
      <section className="hero">
        <p className="kicker">{t.product.kicker}</p>
        <h1>{t.product.title}</h1>
        <p className="lead">{t.product.lead}</p>
        <div className="hero-actions">
          <Link className="btn primary" to="/docs">
            {t.product.ctaDocs}
          </Link>
          <Link className="btn" to="/dl">
            {t.product.ctaDl}
          </Link>
        </div>
        <ul className="hero-pills">
          <li>Go + OpenVINO</li>
          <li>Windows 11 & Linux</li>
          <li>1 TCP port</li>
          <li>22 live capsules</li>
          <li>30-day trial</li>
        </ul>
      </section>

      <section className="section">
        <h2>{t.product.positioningTitle}</h2>
        <div className="prose">
          {t.product.positioning.map((item) => (
            <p key={item}>{item}</p>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>{t.product.highlightsTitle}</h2>
        <div className="card-grid two">
          {t.product.highlights.map((item) => (
            <article key={item.title} className="card">
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>{t.product.capsulesTitle}</h2>
        <p className="muted">{t.product.capsulesLead}</p>
        <div className="card-grid">
          {capsules[lang].map((item) => (
            <article key={item.name} className="card">
              <h3>{item.name}</h3>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>{t.product.outputsTitle}</h2>
        <p className="muted">{t.product.outputsLead}</p>
        <ul className="check-list">
          {outputs[lang].map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="section">
        <h2>{t.product.opsTitle}</h2>
        <div className="card-grid two">
          {operations[lang].map((item) => (
            <article key={item.title} className="card">
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section bseq">
        <p className="kicker">{siteConfig.bseqCredit}</p>
        <h2>{t.product.bseqTitle}</h2>
        <p className="lead">{t.product.bseqLead}</p>
        <ul className="check-list">
          {t.product.bseqPoints.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="section">
        <h2>{t.product.editionsTitle}</h2>
        <p className="muted">{t.product.editionsLead}</p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                {editionRows[lang].headers.map((header) => (
                  <th key={header}>{header}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {editionRows[lang].rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell) => (
                    <td key={cell}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <h3 className="subhead">{lang === 'zh-TW' ? '加購模組' : lang === 'ja' ? '追加モジュール' : 'Add-on modules'}</h3>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>{lang === 'zh-TW' ? '模組' : lang === 'ja' ? 'モジュール' : 'Module'}</th>
                <th>{lang === 'zh-TW' ? '代碼' : lang === 'ja' ? 'コード' : 'Code'}</th>
              </tr>
            </thead>
            <tbody>
              {modules[lang].map((item) => (
                <tr key={item.code}>
                  <td>{item.name}</td>
                  <td>
                    <code>{item.code}</code>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="note">{t.product.trialCta}</p>
      </section>
    </div>
  )
}
