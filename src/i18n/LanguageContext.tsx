import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { siteConfig, type SiteLanguage } from '../config/site'
import { messages, type Messages } from './messages'

const STORAGE_KEY = 'keisokuai-web-lang'

type LanguageContextValue = {
  lang: SiteLanguage
  setLang: (lang: SiteLanguage) => void
  t: Messages
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

function isLanguage(value: string | null): value is SiteLanguage {
  return value === 'zh-TW' || value === 'en' || value === 'ja'
}

function htmlLang(lang: SiteLanguage): string {
  if (lang === 'zh-TW') return 'zh-Hant'
  if (lang === 'ja') return 'ja'
  return 'en'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<SiteLanguage>(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    return isLanguage(stored) ? stored : siteConfig.defaultLanguage
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, lang)
    document.documentElement.lang = htmlLang(lang)
    document.title = `${siteConfig.productName} ${siteConfig.productVersion}`
  }, [lang])

  const value = useMemo(
    () => ({
      lang,
      setLang: setLangState,
      t: messages[lang],
    }),
    [lang],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
