import type { SiteLanguage } from '../config/site'

export type Messages = {
  nav: { product: string; docs: string; wiki: string; support: string; dl: string }
  common: {
    copy: string
    copied: string
    search: string
    menu: string
    language: string
    skip: string
    onThisPage: string
    noResults: string
  }
  footer: { tagline: string; safety: string }
  product: {
    kicker: string
    title: string
    lead: string
    ctaDocs: string
    ctaDl: string
    positioningTitle: string
    positioning: string[]
    capsulesTitle: string
    capsulesLead: string
    outputsTitle: string
    outputsLead: string
    opsTitle: string
    bseqTitle: string
    bseqLead: string
    bseqPoints: string[]
    editionsTitle: string
    editionsLead: string
    trialCta: string
  }
  docs: { title: string; lead: string; filter: string }
  wiki: { title: string; lead: string; all: string; filter: string }
  support: {
    title: string
    lead: string
    workflowTitle: string
    issuesCta: string
    emailTitle: string
    emailEmpty: string
    checklistTitle: string
    secretsTitle: string
    secrets: string[]
  }
  dl: {
    title: string
    lead: string
    loading: string
    emptyTitle: string
    emptyLead: string
    rateLimit: string
    releasesCta: string
    requirementsTitle: string
    trialTitle: string
    verifyTitle: string
    notes: string
    assets: string
    checksum: string
    published: string
    salesTitle: string
    salesLead: string
    salesMeta: string
    salesDownload: string
    salesZh: string
    salesEn: string
    salesJa: string
  }
}

export const messages: Record<SiteLanguage, Messages> = {
  'zh-TW': {
    nav: { product: '產品介紹', docs: '說明書', wiki: '知識庫', support: '支援', dl: '下載' },
    common: {
      copy: '複製',
      copied: '已複製',
      search: '搜尋',
      menu: '選單',
      language: '語言',
      skip: '跳到主要內容',
      onThisPage: '本頁目錄',
      noResults: '沒有符合的結果。',
    },
    footer: {
      tagline: '工業視覺 AI 儀表讀值與現場判定平台',
      safety: '本產品不是安全裝置。重要判定請建立人員複核或備援檢查。',
    },
    product: {
      kicker: '工業視覺 AI 平台',
      title: 'KeisokuAI V11',
      lead: '在 Windows 與 Ubuntu 工業電腦上，以純 CPU 邊緣推論讀取儀表、燈號、條碼與現場狀態，並把結果送到 PLC、MQTT、REST 與 VMS。',
      ctaDocs: '閱讀說明書',
      ctaDl: '前往下載',
      positioningTitle: '產品定位',
      positioning: [
        'KeisokuAI V11 是工業視覺 AI 平台，以 Go 與 Intel OpenVINO 建置，支援 Windows 與 Ubuntu。',
        '推論可在純 CPU 邊緣主機上執行；亦可選用 Intel 內建顯示晶片。無法使用 GPU 時會自動改用 CPU。',
        '授權、試用與安裝位置與 V10 分開。V11 授權 ID 以 K11- 開頭，只能用於 V11。',
        '辨識與一般操作不需要網際網路；只有雲端試算表等雲端輸出才需要連到該服務。',
      ],
      capsulesTitle: '工業視覺膠囊',
      capsulesLead: '在 ROI 上加入辨識膠囊，讀取數值、文字與現場狀態。正式版顯示所有膠囊；測試試用版不含標示為完整版的膠囊。',
      outputsTitle: '輸出與整合',
      outputsLead: '基本授權包含讀值、膠囊、攝影機路數、規則，以及 FILE_EXPORT 與 WEBHOOK。其餘輸出與功能以模組授權。',
      opsTitle: '叢集、更新與多據點',
      bseqTitle: 'ROI 靜態畫面智慧閘控',
      bseqLead: '在靜態場景降低 CPU 負載，並提供安全的 shadow 與 active 模式。另可選用無振鈴縮小濾鏡。',
      bseqPoints: [
        '針對 ROI 靜態畫面做智慧閘控，減少靜止場景的重複運算。',
        'shadow 模式只觀察閘控判斷，不改變正式推論行為，適合上線前評估。',
        'active 模式在畫面維持靜態時降低負載；畫面恢復變化後恢復完整辨識。',
        '可選用無振鈴縮小濾鏡，在需要縮小 ROI 時減少邊緣振鈴。',
        '此處僅提供產品層級說明，不含演算法內部細節。',
      ],
      editionsTitle: '版本、授權與加購模組',
      editionsLead: '說明書以試用版、基本授權、預覽／完整膠囊與加購模組說明授權範圍。本站不列出價格。',
      trialCta: '試用 30 天、全功能、最多 4 路攝影機。',
    },
    docs: {
      title: '線上說明書',
      lead: '依 V11 操作說明書整理的章節。可用側欄、本頁目錄與搜尋快速定位。',
      filter: '搜尋章節與內容',
    },
    wiki: {
      title: '現場工程知識庫',
      lead: '給現場工程師的實務條目，內容依 V11 說明書整理，並可依分類篩選。',
      all: '全部',
      filter: '搜尋知識庫',
    },
    support: {
      title: '技術支援',
      lead: '請先依檢查清單收集診斷資訊，再透過 GitHub Issues 回報錯誤、提出技術問題或功能建議。',
      workflowTitle: '支援流程',
      issuesCta: '開啟 GitHub Issues',
      emailTitle: '支援信箱',
      emailEmpty: '支援信箱尚未公布。請先透過 GitHub Issues 聯絡。',
      checklistTitle: '診斷檢查清單',
      secretsTitle: '請勿上傳機密資料',
      secrets: [
        '請勿上傳 license.key、.klic 授權檔、私鑰、服務帳戶 JSON、ksv_／ksk_ 金鑰或任何密碼。',
        '請勿傳送 data 資料夾中除 engine.log 以外的檔案。',
        '攝影機帳密請只放在產品欄位中，不要寫進網址或 Issue。',
      ],
    },
    dl: {
      title: '下載',
      lead: '從 GitHub Releases 取得 Windows 與 Ubuntu 安裝檔、版本說明與 SHA256SUMS。',
      loading: '正在讀取已發布版本…',
      emptyTitle: '尚未發布安裝檔',
      emptyLead: '目前沒有公開的 GitHub Release。安裝檔上架後，本頁會列出 Windows 與 Ubuntu 資產。',
      rateLimit: 'GitHub API 暫時無法使用或已達速率限制。請改開 Releases 頁面查看。',
      releasesCta: '開啟 GitHub Releases',
      requirementsTitle: '系統需求',
      trialTitle: '30 天試用',
      verifyTitle: 'SHA256 校驗',
      notes: '版本說明',
      assets: '檔案',
      checksum: '校驗檔',
      published: '發布時間',
      salesTitle: '產品介紹簡報',
      salesLead: '下載 24 頁 B2B 簡報 PDF，提供繁體中文、English 與日本語版本。',
      salesMeta: '24 頁 · PDF',
      salesDownload: '下載 PDF',
      salesZh: '繁體中文 PDF',
      salesEn: 'English PDF',
      salesJa: '日本語 PDF',
    },
  },
  en: {
    nav: { product: 'Product', docs: 'Docs', wiki: 'Wiki', support: 'Support', dl: 'DL' },
    common: {
      copy: 'Copy',
      copied: 'Copied',
      search: 'Search',
      menu: 'Menu',
      language: 'Language',
      skip: 'Skip to content',
      onThisPage: 'On this page',
      noResults: 'No matching results.',
    },
    footer: {
      tagline: 'Industrial vision AI for meter reading and line-side decisions',
      safety: 'This product is not a safety device. Keep human review or a redundant check for critical decisions.',
    },
    product: {
      kicker: 'Industrial vision AI platform',
      title: 'KeisokuAI V11',
      lead: 'Read gauges, lamps, barcodes, and line state on Windows and Ubuntu industrial PCs with pure CPU edge inference, then send results to PLC, MQTT, REST, and VMS.',
      ctaDocs: 'Read the docs',
      ctaDl: 'Go to downloads',
      positioningTitle: 'Positioning',
      positioning: [
        'KeisokuAI V11 is an industrial vision AI platform built with Go and Intel OpenVINO for Windows and Ubuntu.',
        'Inference runs on pure CPU edge hosts. Intel integrated graphics are optional; if the GPU is unavailable, the CPU is used automatically.',
        'Licenses, trials, and the install folder are separate from V10. V11 license IDs start with K11- and work only with V11.',
        'Recognition and normal operation work offline. An internet connection is needed only for cloud outputs such as spreadsheet sync.',
      ],
      capsulesTitle: 'Industrial vision capsules',
      capsulesLead: 'Add a recognition capsule to an ROI to read values, text, and line state. The official release shows every capsule; test / trial builds hide capsules marked Full.',
      outputsTitle: 'Outputs and integrations',
      outputsLead: 'The base license covers readings, capsules, camera channels, rules, and the FILE_EXPORT and WEBHOOK outputs. Other outputs and features are licensed as modules.',
      opsTitle: 'Cluster, updates, and multi-site',
      bseqTitle: 'ROI static-frame smart gating',
      bseqLead: 'Reduce CPU load on static scenes, with safe shadow and active modes. An optional zero-ringing downscale filter is also available.',
      bseqPoints: [
        'Smart gating on static ROI frames reduces repeat work when the scene is still.',
        'Shadow mode observes gating decisions without changing production inference, so it is suitable for evaluation.',
        'Active mode lowers load while the view stays static and returns to full recognition when the scene changes.',
        'An optional zero-ringing downscale filter reduces edge ringing when an ROI must be scaled down.',
        'This section is product-level copy only and does not describe algorithm internals.',
      ],
      editionsTitle: 'Editions, licensing, and add-on modules',
      editionsLead: 'The manual describes the trial, the base license, Preview / Full capsules, and separately licensed modules. This site does not publish prices.',
      trialCta: '30-day trial, all features, up to 4 cameras.',
    },
    docs: {
      title: 'Online documentation',
      lead: 'Chapters distilled from the V11 user manual, with a sidebar, in-page contents, and search.',
      filter: 'Search chapters and text',
    },
    wiki: {
      title: 'Field engineering wiki',
      lead: 'Practical articles for field engineers, grounded in the V11 manual and filterable by category.',
      all: 'All',
      filter: 'Search the wiki',
    },
    support: {
      title: 'Support',
      lead: 'Collect the diagnostic checklist first, then use GitHub Issues for bug reports, technical questions, and feature requests.',
      workflowTitle: 'Support workflow',
      issuesCta: 'Open GitHub Issues',
      emailTitle: 'Support email',
      emailEmpty: 'A support email is not published yet. Please use GitHub Issues.',
      checklistTitle: 'Diagnostic checklist',
      secretsTitle: 'Do not upload secrets',
      secrets: [
        'Never upload license.key, a .klic license file, private keys, service-account JSON, ksv_ / ksk_ keys, or any password.',
        'Do not send files from the data folder other than engine.log.',
        'Keep camera credentials in the product fields, not in URLs or issues.',
      ],
    },
    dl: {
      title: 'Downloads',
      lead: 'Published Windows and Ubuntu installers, release notes, and SHA256SUMS from GitHub Releases.',
      loading: 'Loading published releases…',
      emptyTitle: 'No installer published yet',
      emptyLead: 'There is no public GitHub Release yet. When installers are published, this page will list the Windows and Ubuntu assets.',
      rateLimit: 'The GitHub API is unavailable or rate-limited. Open the Releases page instead.',
      releasesCta: 'Open GitHub Releases',
      requirementsTitle: 'System requirements',
      trialTitle: '30-day trial',
      verifyTitle: 'SHA256 verification',
      notes: 'Release notes',
      assets: 'Assets',
      checksum: 'Checksums',
      published: 'Published',
      salesTitle: 'Sales presentation',
      salesLead: 'Download the 24-slide B2B presentation as a PDF in Traditional Chinese, English, or Japanese.',
      salesMeta: '24 slides · PDF',
      salesDownload: 'Download PDF',
      salesZh: '繁體中文 PDF',
      salesEn: 'English PDF',
      salesJa: '日本語 PDF',
    },
  },
  ja: {
    nav: { product: '製品紹介', docs: '説明書', wiki: 'ナレッジ', support: 'サポート', dl: 'ダウンロード' },
    common: {
      copy: 'コピー',
      copied: 'コピーしました',
      search: '検索',
      menu: 'メニュー',
      language: '言語',
      skip: '本文へ移動',
      onThisPage: 'このページの目次',
      noResults: '一致する結果はありません。',
    },
    footer: {
      tagline: 'メーター読取と現場判定のための産業用画像認識 AI',
      safety: '本製品は安全装置ではありません。重要な判定には人による確認や二重チェックを設けてください。',
    },
    product: {
      kicker: '産業用画像認識 AI プラットフォーム',
      title: 'KeisokuAI V11',
      lead: 'Windows と Ubuntu の産業用 PC で、CPU のみのエッジ推論によりメーター、表示灯、バーコード、現場状態を読み取り、PLC、MQTT、REST、VMS へ送ります。',
      ctaDocs: '説明書を読む',
      ctaDl: 'ダウンロードへ',
      positioningTitle: '製品の位置づけ',
      positioning: [
        'KeisokuAI V11 は、Go と Intel OpenVINO で構築した Windows / Ubuntu 向け産業用画像認識 AI プラットフォームです。',
        '推論は CPU のみのエッジホストで実行できます。Intel 内蔵グラフィックスは任意で、GPU が使えない場合は自動的に CPU を使います。',
        'ライセンス、試用、インストール先は V10 と別です。V11 のライセンス ID は K11- で始まり、V11 でのみ使えます。',
        '認識と通常操作にインターネットは不要です。クラウドスプレッドシートなどクラウド出力を使うときだけ、その接続先への通信が必要です。',
      ],
      capsulesTitle: '産業用カプセル',
      capsulesLead: 'ROI に認識カプセルを追加し、値、文字、現場状態を読み取ります。正式版ではすべてのカプセルが表示され、テスト試用版では「フル版」のカプセルは一覧に出ません。',
      outputsTitle: '出力と連携',
      outputsLead: '基本ライセンスには読取、カプセル、カメラ台数、ルール、FILE_EXPORT と WEBHOOK が含まれます。その他の出力と機能はモジュール単位のライセンスです。',
      opsTitle: 'クラスター、更新、複数拠点',
      bseqTitle: 'ROI 静止画のスマートゲーティング',
      bseqLead: '静止シーンの CPU 負荷を下げ、安全な shadow / active モードを提供します。任意のゼロリンギング縮小フィルターもあります。',
      bseqPoints: [
        'ROI の静止フレームをスマートにゲートし、変化のない場面の繰り返し演算を減らします。',
        'shadow モードはゲーティング判断を観察するだけで、本番の推論動作は変えません。導入前の評価に向きます。',
        'active モードは画面が静止している間の負荷を下げ、変化が戻ると通常の認識に戻します。',
        '任意のゼロリンギング縮小フィルターは、ROI を縮小するときの輪郭リンギングを抑えます。',
        'ここでの説明は製品レベルの案内であり、アルゴリズム内部には触れません。',
      ],
      editionsTitle: 'エディション、ライセンス、追加モジュール',
      editionsLead: '説明書は試用版、基本ライセンス、プレビュー／フルのカプセル、個別ライセンスのモジュールで範囲を説明しています。本サイトに価格は掲載しません。',
      trialCta: '30 日間の試用、全機能、カメラ最大 4 台。',
    },
    docs: {
      title: 'オンライン説明書',
      lead: 'V11 取扱説明書から整理した章です。サイドバー、ページ内目次、検索で探せます。',
      filter: '章と本文を検索',
    },
    wiki: {
      title: '現場エンジニア向けナレッジ',
      lead: 'V11 説明書に基づく実務記事です。カテゴリで絞り込めます。',
      all: 'すべて',
      filter: 'ナレッジを検索',
    },
    support: {
      title: 'サポート',
      lead: 'まず診断チェックリストを揃え、不具合報告、技術的な質問、機能要望は GitHub Issues へ送ってください。',
      workflowTitle: 'サポートの流れ',
      issuesCta: 'GitHub Issues を開く',
      emailTitle: 'サポートメール',
      emailEmpty: 'サポートメールはまだ公開されていません。GitHub Issues をご利用ください。',
      checklistTitle: '診断チェックリスト',
      secretsTitle: '機密情報をアップロードしない',
      secrets: [
        'license.key、.klic ライセンスファイル、秘密鍵、サービスアカウント JSON、ksv_／ksk_ キー、パスワードは送らないでください。',
        'data フォルダーからは engine.log 以外のファイルを送らないでください。',
        'カメラの認証情報は製品の入力欄に入れ、URL や Issue には書かないでください。',
      ],
    },
    dl: {
      title: 'ダウンロード',
      lead: 'GitHub Releases から Windows / Ubuntu のインストーラー、リリースノート、SHA256SUMS を取得します。',
      loading: '公開済みリリースを読み込んでいます…',
      emptyTitle: 'インストーラーはまだ公開されていません',
      emptyLead: '公開中の GitHub Release はありません。インストーラーが公開されると、このページに Windows と Ubuntu の資産が表示されます。',
      rateLimit: 'GitHub API が利用できないか、レート制限に達しています。Releases ページをご確認ください。',
      releasesCta: 'GitHub Releases を開く',
      requirementsTitle: '動作環境',
      trialTitle: '30 日間の試用',
      verifyTitle: 'SHA256 の確認',
      notes: 'リリースノート',
      assets: 'ファイル',
      checksum: 'チェックサム',
      published: '公開日時',
      salesTitle: '製品紹介資料',
      salesLead: '24 ページの B2B 資料を、繁體中文・English・日本語の PDF でダウンロードできます。',
      salesMeta: '24 ページ · PDF',
      salesDownload: 'PDF をダウンロード',
      salesZh: '繁體中文 PDF',
      salesEn: 'English PDF',
      salesJa: '日本語 PDF',
    },
  },
}
