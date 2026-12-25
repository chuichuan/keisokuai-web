import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { CodeBlock } from '../components/CodeBlock'
import { docsByLang } from '../content/docs'
import { useLanguage } from '../i18n/LanguageContext'

export function DocsPage() {
  const { t, lang } = useLanguage()
  const { chapterId } = useParams()
  const chapters = docsByLang[lang]
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return chapters
    return chapters.filter((chapter) => {
      const hay = [
        chapter.title,
        chapter.summary,
        ...chapter.sections.flatMap((section) => [
          section.title,
          ...(section.paragraphs ?? []),
          ...(section.bullets ?? []),
          ...(section.commands ?? []).flatMap((command) => [command.label, command.code]),
          ...(section.table?.headers ?? []),
          ...(section.table?.rows.flat() ?? []),
          section.note ?? '',
        ]),
      ]
        .join(' ')
        .toLowerCase()
      return hay.includes(q)
    })
  }, [chapters, query])

  const current = filtered.find((chapter) => chapter.id === chapterId) ?? filtered[0]

  return (
    <div className="page docs-layout">
      <aside className="sidebar">
        <h1>{t.docs.title}</h1>
        <p className="muted">{t.docs.lead}</p>
        <input
          className="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t.docs.filter}
          aria-label={t.docs.filter}
        />
        <nav>
          {filtered.map((chapter) => (
            <Link
              key={chapter.id}
              to={`/docs/${chapter.id}`}
              className={chapter.id === current.id ? 'side-link active' : 'side-link'}
            >
              {chapter.title}
            </Link>
          ))}
        </nav>
        {filtered.length === 0 ? <p className="muted">{t.common.noResults}</p> : null}
      </aside>
      {!current ? (
        <article className="doc-article">
          <p className="muted">{t.common.noResults}</p>
        </article>
      ) : (
      <article className="doc-article">
        <p className="kicker">{current.summary}</p>
        <h2>{current.title}</h2>
        <div className="toc">
          <strong>{t.common.onThisPage}</strong>
          <ul>
            {current.sections.map((section) => (
              <li key={section.id}>
                <button
                  type="button"
                  className="toc-link"
                  onClick={() => document.getElementById(section.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                >
                  {section.title}
                </button>
              </li>
            ))}
          </ul>
        </div>
        {current.sections.map((section) => (
          <section key={section.id} id={section.id} className="doc-section">
            <h3>{section.title}</h3>
            {section.paragraphs?.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {section.bullets ? (
              <ul>
                {section.bullets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
            {section.table ? (
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      {section.table.headers.map((header) => (
                        <th key={header}>{header}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {section.table.rows.map((row) => (
                      <tr key={row.join('|')}>
                        {row.map((cell) => (
                          <td key={cell}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}
            {section.commands?.map((command) => (
              <CodeBlock key={command.label} label={command.label} code={command.code} />
            ))}
            {section.note ? <p className="note">{section.note}</p> : null}
          </section>
        ))}
      </article>
      )}
    </div>
  )
}
