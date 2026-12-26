/** Central site settings. Fill in supportEmail when a public address is ready. */
export const siteConfig = {
  productName: 'KeisokuAI',
  productVersion: 'V12',
  productRelease: '12.0.0',
  defaultLanguage: 'zh-TW' as const,
  languages: ['zh-TW', 'en', 'ja'] as const,
  supportEmail: '',
  githubRepo: 'chuichuan/keisokuai-web',
  githubUrl: 'https://github.com/chuichuan/keisokuai-web',
  githubIssuesUrl: 'https://github.com/chuichuan/keisokuai-web/issues',
  githubReleasesUrl: 'https://github.com/chuichuan/keisokuai-web/releases',
  githubReleasesApi: 'https://api.github.com/repos/chuichuan/keisokuai-web/releases',
  pagesUrl: 'https://chuichuan.github.io/keisokuai-web/',
  bseqCredit: 'Powered by BSeq™ from BreathFocus™',
  salesDecks: [
    { lang: 'zh-TW', file: 'downloads/KeisokuAI_Sales_Deck_zh-TW.pdf' },
    { lang: 'en', file: 'downloads/KeisokuAI_Sales_Deck_EN.pdf' },
    { lang: 'ja', file: 'downloads/KeisokuAI_Sales_Deck_JA.pdf' },
  ] as const,
}

export type SiteLanguage = (typeof siteConfig.languages)[number]
