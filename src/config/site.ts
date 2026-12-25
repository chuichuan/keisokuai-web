/** Central site settings. Fill in supportEmail when a public address is ready. */
export const siteConfig = {
  productName: 'KeisokuAI',
  productVersion: 'V11',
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
}

export type SiteLanguage = (typeof siteConfig.languages)[number]
