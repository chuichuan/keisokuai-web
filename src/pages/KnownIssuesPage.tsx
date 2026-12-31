import { useMemo, useState } from 'react'
import {
  countKnownIssuesBySeverity,
  knownIssueCategories,
  knownIssueSeverities,
  knownIssues,
  knownIssuesMeta,
  type KnownIssue,
  type KnownIssueCategory,
  type KnownIssueConfirmedOn,
  type KnownIssueSeverity,
} from '../data/knownIssues'
import { useLanguage } from '../i18n/LanguageContext'

function severityClass(severity: KnownIssueSeverity) {
  return `severity-badge severity-${severity.toLowerCase()}`
}

export function KnownIssuesPage() {
  const { t, lang } = useLanguage()
  const [query, setQuery] = useState('')
  const [severity, setSeverity] = useState<KnownIssueSeverity | 'all'>('all')
  const [category, setCategory] = useState<KnownIssueCategory | 'all'>('all')
  const counts = countKnownIssuesBySeverity()

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return knownIssues.filter((item) => {
      if (severity !== 'all' && item.severity !== severity) return false
      if (category !== 'all' && item.category !== category) return false
      if (!q) return true
      const hay = [
        item.id,
        item.severity,
        t.knownIssues.severity[item.severity],
        item.category,
        t.knownIssues.category[item.category],
        item.status,
        item.fixedIn ?? '',
        t.knownIssues.confirmedOn[item.confirmedOn],
        item.public[lang],
        item.public['zh-TW'],
        item.public.en,
        item.public.ja,
      ]
        .join(' ')
        .toLowerCase()
      return hay.includes(q)
    })
  }, [category, lang, query, severity, t])

  function statusLabel(item: KnownIssue) {
    if (item.status === 'fixed' && item.fixedIn) {
      return t.knownIssues.fixedIn.replace('{version}', item.fixedIn)
    }
    return t.knownIssues.statusOpen
  }

  function confirmedLabel(value: KnownIssueConfirmedOn) {
    return t.knownIssues.confirmedOn[value]
  }

  return (
    <div className="page">
      <p className="kicker">{t.knownIssues.kicker}</p>
      <h1>{t.knownIssues.title}</h1>
      <p className="lead">{t.knownIssues.lead}</p>
      <p className="muted">
        {t.knownIssues.appliesTo}: {knownIssuesMeta.edition} · {knownIssuesMeta.appliesTo} · {knownIssuesMeta.buildDate}
      </p>

      <section className="note known-issues-note">
        <p>{t.knownIssues.noteAccumulated}</p>
        <p>{t.knownIssues.noteFixes}</p>
        <p>{t.knownIssues.noteUntested}</p>
      </section>

      <section className="section">
        <h2>{t.knownIssues.summaryTitle}</h2>
        <div className="severity-bar" role="group" aria-label={t.knownIssues.summaryTitle}>
          <button
            type="button"
            className={severity === 'all' ? 'severity-stat active' : 'severity-stat'}
            onClick={() => setSeverity('all')}
          >
            <strong>{knownIssues.length}</strong>
            <span>{t.knownIssues.all}</span>
          </button>
          {knownIssueSeverities.map((level) => (
            <button
              key={level}
              type="button"
              className={severity === level ? `severity-stat active ${severityClass(level)}` : `severity-stat ${severityClass(level)}`}
              onClick={() => setSeverity(level)}
            >
              <strong>{counts[level]}</strong>
              <span>{t.knownIssues.severity[level]}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="section known-issues-toolbar">
        <label className="known-issues-search">
          <span className="sr-only">{t.knownIssues.search}</span>
          <input
            className="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t.knownIssues.search}
            aria-label={t.knownIssues.search}
          />
        </label>
        <div className="chip-row" role="group" aria-label={t.knownIssues.filterSeverity}>
          <button type="button" className={severity === 'all' ? 'chip active' : 'chip'} onClick={() => setSeverity('all')}>
            {t.knownIssues.all}
          </button>
          {knownIssueSeverities.map((level) => (
            <button
              key={level}
              type="button"
              className={severity === level ? 'chip active' : 'chip'}
              onClick={() => setSeverity(level)}
            >
              {t.knownIssues.severity[level]}
            </button>
          ))}
        </div>
        <div className="chip-row" role="group" aria-label={t.knownIssues.filterCategory}>
          <button type="button" className={category === 'all' ? 'chip active' : 'chip'} onClick={() => setCategory('all')}>
            {t.knownIssues.all}
          </button>
          {knownIssueCategories.map((item) => (
            <button
              key={item}
              type="button"
              className={category === item ? 'chip active' : 'chip'}
              onClick={() => setCategory(item)}
            >
              {t.knownIssues.category[item]}
            </button>
          ))}
        </div>
        <p className="muted">
          {t.knownIssues.showing.replace('{count}', String(filtered.length)).replace('{total}', String(knownIssues.length))}
        </p>
      </section>

      {filtered.length === 0 ? (
        <p className="empty-state">{t.common.noResults}</p>
      ) : (
        <>
          <div className="table-wrap known-issues-table">
            <table>
              <thead>
                <tr>
                  <th>{t.knownIssues.colId}</th>
                  <th>{t.knownIssues.colSeverity}</th>
                  <th>{t.knownIssues.colCategory}</th>
                  <th>{t.knownIssues.colConfirmed}</th>
                  <th>{t.knownIssues.colStatus}</th>
                  <th>{t.knownIssues.colSummary}</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <code>{item.id}</code>
                    </td>
                    <td>
                      <span className={severityClass(item.severity)}>{t.knownIssues.severity[item.severity]}</span>
                    </td>
                    <td>{t.knownIssues.category[item.category]}</td>
                    <td>{confirmedLabel(item.confirmedOn)}</td>
                    <td>
                      <span className={item.status === 'fixed' ? 'status-badge fixed' : 'status-badge open'}>
                        {statusLabel(item)}
                      </span>
                    </td>
                    <td>{item.public[lang]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="known-issues-cards">
            {filtered.map((item) => (
              <article key={item.id} className="card known-issue-card">
                <div className="known-issue-card-head">
                  <code>{item.id}</code>
                  <span className={severityClass(item.severity)}>{t.knownIssues.severity[item.severity]}</span>
                </div>
                <p className="muted">
                  {t.knownIssues.category[item.category]} · {confirmedLabel(item.confirmedOn)}
                </p>
                <p>
                  <span className={item.status === 'fixed' ? 'status-badge fixed' : 'status-badge open'}>
                    {statusLabel(item)}
                  </span>
                </p>
                <p>{item.public[lang]}</p>
              </article>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
