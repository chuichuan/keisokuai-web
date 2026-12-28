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
  downloadFolderUrl: 'https://drive.google.com/drive/folders/1D_8sxWU_ajSim4lM6Fq2rvica5s5lYTe',
  downloadCommit: '6d707e2',
  downloadBuildDate: '2026-12-27',
  windowsInstaller: {
    name: 'KeisokuAI_Setup.exe',
    sizeLabel: '164.2 MB',
    sha256: '2fe907e8a2994cc23b16186fb5ed7039c980e7b38d9702e7523c38900007a1bd',
  },
  checksumFile: 'SHA256SUMS_Installers.txt',
  linuxPackages: ['KeisokuAI-6d707e2-linux-x64.tar.gz', 'keisokuai_6d707e2_amd64.deb'] as const,
  salesDecks: [
    { lang: 'zh-TW', file: 'downloads/KeisokuAI_Sales_Deck_zh-TW.pdf' },
    { lang: 'en', file: 'downloads/KeisokuAI_Sales_Deck_EN.pdf' },
    { lang: 'ja', file: 'downloads/KeisokuAI_Sales_Deck_JA.pdf' },
  ] as const,
}

export type SiteLanguage = (typeof siteConfig.languages)[number]
