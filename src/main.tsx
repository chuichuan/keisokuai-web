import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App'
import { LanguageProvider } from './i18n/LanguageContext'
import './styles.css'

function redirectPathToHash() {
  if (window.location.hash) return
  const base = import.meta.env.BASE_URL
  const path = window.location.pathname
  const normalizedBase = base.endsWith('/') ? base : `${base}/`
  if (path === normalizedBase || path === normalizedBase.slice(0, -1) || path.endsWith('/index.html') || path.endsWith('/404.html')) {
    return
  }
  const rest = path.startsWith(normalizedBase) ? `/${path.slice(normalizedBase.length)}` : path
  if (rest && rest !== '/') {
    window.location.replace(`${normalizedBase}#${rest}${window.location.search}`)
  }
}

redirectPathToHash()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LanguageProvider>
      <HashRouter>
        <App />
      </HashRouter>
    </LanguageProvider>
  </StrictMode>,
)
