import { useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'

export function CopyButton({ text }: { text: string }) {
  const { t } = useLanguage()
  const [copied, setCopied] = useState(false)

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }

  return (
    <button type="button" className="copy-btn" onClick={onCopy}>
      {copied ? t.common.copied : t.common.copy}
    </button>
  )
}
