import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { CodeBlock } from '../components/CodeBlock'
import { wikiArticles, wikiCategories } from '../content/wiki'
import type { WikiCategory } from '../content/types'
import { useLanguage } from '../i18n/LanguageContext'

export function WikiPage() {
  const { t, lang } = useLanguage()
  const { articleId } = useParams()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<WikiCategory | 'all'>('all')
  const articles = wikiArticles[lang]

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return articles.filter((article) => {
      if (category !== 'all' && article.category !== category) return false
      if (!q) return true
      const hay = [
        article.title,
        article.summary,
        ...article.paragraphs,
        ...(article.bullets ?? []),
        ...(article.commands ?? []).flatMap((command) => [command.label, command.code]),
      ]
        .join(' ')
        .toLowerCase()
      return hay.includes(q)
    })
  }, [articles, category, query])

  const current = filtered.find((article) => article.id === articleId) ?? filtered[0]

  return (
    <div className="page docs-layout">
      <aside className="sidebar">
        <h1>{t.wiki.title}</h1>
        <p className="muted">{t.wiki.lead}</p>
        <input
          className="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t.wiki.filter}
          aria-label={t.wiki.filter}
        />
        <div className="chip-row">
          <button type="button" className={category === 'all' ? 'chip active' : 'chip'} onClick={() => setCategory('all')}>
            {t.wiki.all}
          </button>
          {wikiCategories[lang].map((item) => (
            <button
              key={item.id}
              type="button"
              className={category === item.id ? 'chip active' : 'chip'}
              onClick={() => setCategory(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <nav>
          {filtered.map((article) => (
            <Link
              key={article.id}
              to={`/wiki/${article.id}`}
              className={article.id === current.id ? 'side-link active' : 'side-link'}
            >
              {article.title}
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
        <p className="kicker">{wikiCategories[lang].find((item) => item.id === current.category)?.label}</p>
        <h2>{current.title}</h2>
        <p className="lead">{current.summary}</p>
        {current.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        {current.bullets ? (
          <ul>
            {current.bullets.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : null}
        {current.commands?.map((command) => (
          <CodeBlock key={command.label} label={command.label} code={command.code} />
        ))}
      </article>
      )}
    </div>
  )
}
