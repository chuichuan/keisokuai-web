import { useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { siteConfig, type SiteLanguage } from '../config/site'
import { useLanguage } from '../i18n/LanguageContext'

const LANGS: { id: SiteLanguage; label: string }[] = [
  { id: 'zh-TW', label: '繁體中文' },
  { id: 'en', label: 'English' },
  { id: 'ja', label: '日本語' },
]

export function Layout() {
  const { t, lang, setLang } = useLanguage()
  const [open, setOpen] = useState(false)

  const links = [
    { to: '/', label: t.nav.product, end: true },
    { to: '/docs', label: t.nav.docs },
    { to: '/wiki', label: t.nav.wiki },
    { to: '/known-issues', label: t.nav.knownIssues },
    { to: '/support', label: t.nav.support },
    { to: '/dl', label: t.nav.dl },
  ]

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main">
        {t.common.skip}
      </a>
      <header className="topbar">
        <div className="topbar-inner">
          <NavLink to="/" className="brand" onClick={() => setOpen(false)}>
            <span className="brand-mark" aria-hidden="true" />
            <span>
              <strong>{siteConfig.productName}</strong>
              <small>{siteConfig.productVersion}</small>
            </span>
          </NavLink>
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {t.common.menu}
          </button>
          <nav id="site-nav" className={open ? 'nav open' : 'nav'}>
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}
            <label className="lang-switch">
              <span className="sr-only">{t.common.language}</span>
              <select value={lang} onChange={(e) => setLang(e.target.value as SiteLanguage)}>
                {LANGS.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </select>
            </label>
          </nav>
        </div>
      </header>
      <main id="main">
        <Outlet />
      </main>
      <footer className="footer">
        <div className="footer-inner">
          <p>
            {siteConfig.productName} {siteConfig.productVersion} · {t.footer.tagline}
          </p>
          <p className="muted">{t.footer.safety}</p>
        </div>
      </footer>
    </div>
  )
}
