import type { SiteLanguage } from '../config/site'
import { docsEn } from './docs.en'
import { docsJa } from './docs.ja'
import { docsZh } from './docs.zh'
import type { DocChapter } from './types'

export const docsByLang: Record<SiteLanguage, DocChapter[]> = {
  'zh-TW': docsZh,
  en: docsEn,
  ja: docsJa,
}
