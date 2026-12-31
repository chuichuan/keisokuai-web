import type { SiteLanguage } from '../config/site'
import type {
  KnownIssueCategory,
  KnownIssueConfirmedOn,
  KnownIssueOpenReason,
  KnownIssueSeverity,
} from '../data/knownIssues'

export type Messages = {
  nav: { product: string; docs: string; wiki: string; knownIssues: string; support: string; dl: string }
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
    pills: string[]
    positioningTitle: string
    positioning: string[]
    highlightsTitle: string
    highlights: { title: string; body: string }[]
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
    knownIssuesTitle: string
    knownIssuesLead: string
    knownIssuesCta: string
  }
  knownIssues: {
    kicker: string
    title: string
    lead: string
    appliesTo: string
    nextPackage: string
    noteAccumulated: string
    noteFixes: string
    noteOpen: string
    noteUntested: string
    summaryTitle: string
    summaryStatus: string
    all: string
    search: string
    filterStatus: string
    filterSeverity: string
    filterCategory: string
    showing: string
    colId: string
    colSeverity: string
    colCategory: string
    colConfirmed: string
    colStatus: string
    colSummary: string
    statusOpen: string
    statusFixed: string
    fixedIn: string
    severity: Record<KnownIssueSeverity, string>
    category: Record<KnownIssueCategory, string>
    confirmedOn: Record<KnownIssueConfirmedOn, string>
    openReason: Record<KnownIssueOpenReason, string>
  }
  dl: {
    title: string
    lead: string
    githubTitle: string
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
    packageKicker: string
    packageTitle: string
    packageMeta: string
    downloadCta: string
    downloadUrlLabel: string
    accessTitle: string
    accessPrivate: string
    accessDenied: string
    accessRequest: string
    contentsTitle: string
    windowsLabel: string
    checksumLabel: string
    sha256Label: string
    linuxNote: string
    knownIssuesCta: string
    knownIssuesLead: string
  }
}

export const messages: Record<SiteLanguage, Messages> = {
  'zh-TW': {
    nav: { product: '產品介紹', docs: '說明書', wiki: '知識庫', knownIssues: '已知問題', support: '支援', dl: '下載' },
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
      kicker: '工業視覺 AI 平台 · 12.0.0',
      title: 'KeisokuAI V12',
      lead: '在 Windows 11 與 Linux 工業電腦上，以模組膠囊核心讀取儀表、燈號、條碼、黃金樣品異常與現場狀態，並把結果送到 PLC、MQTT、REST 與 VMS。工廠防火牆預設只需開放 1 個 TCP 埠。',
      ctaDocs: '閱讀說明書',
      ctaDl: '前往下載',
      pills: ['Go + OpenVINO', 'Windows 11 與 Linux', '1 個 TCP 埠', '22 顆即時膠囊', '30 天試用'],
      positioningTitle: '產品定位',
      positioning: [
        'KeisokuAI V12（12.0.0）是工業視覺 AI 平台：純 Go 後端、React／TypeScript 前端，推論使用 OpenVINO。相依套件僅使用可商用授權，不含 GPL／AGPL。',
        '推論可在純 CPU 邊緣主機上執行；亦可選用內建顯示晶片。無法使用 GPU 時會自動改用 CPU。',
        '軟體版本為 12.0.0。授權主版本仍為 11，授權 ID 以 K11- 開頭。V10 授權不能啟用本產品。',
        '辨識與一般操作不需要網際網路；只有雲端試算表等雲端輸出才需要連到該服務。',
      ],
      highlightsTitle: 'V12 重點',
      highlights: [
        {
          title: '模組膠囊核心（22 顆即時膠囊）',
          body: '非關鍵膠囊可暫停、恢復或重載，攝影機取像與推論繼續執行。單一畫面錯誤不會拖垮其他頁。系統管理提供三語模組控制台。',
        },
        {
          title: '單一埠整合架構',
          body: '操作畫面、內部 API、對外整合 API、即時事件與同源即時影像（WebSocket MSE → fMP4 → MJPEG 代理）都走同一個 HTTP／HTTPS 埠。內部 go2rtc 只綁 127.0.0.1。',
        },
        {
          title: '平舖看板與三步快速設定',
          body: '攝影機平舖磚顯示即時讀值、OK／NG、異常熱圖與 BSeq 節省比例。右側設定抽屜可立即修改。導覽收成監控看板／工作區／警報／系統四區，進階設定可收合。三步精靈提供壓力錶、溫控數位錶、三色燈、液位、產線異常五種範本。',
        },
        {
          title: 'BSeq 加速與多 ROI',
          body: '靜態畫面 ROI 閘控支援自動校正（取樣現場雜訊並建議安全門檻）、一鍵啟用與負載節省儀表板，以及有界並行多 ROI。Linux 4 核 Go 基準：靜態閘門 536 µs → 125 µs（記憶體約少 50%）；同畫面 4 ROI 由序列 166 µs 降至並行 103 µs。',
        },
        {
          title: 'ANOMALY 黃金樣品膠囊',
          body: '以 5～30 張正常樣品學習。12 張合成樣品基準：訓練 121 ms、推論 1.9–2.8 ms，油污／異物／缺件／偏移 64/64＝100%。內建零依賴 bseq-patch；models/ 放入模型後自動改用 OpenVINO 特徵骨幹。可一鍵「標記為正常並再學習」，並提供 ROI 微晃與光影補償（約 1.68 ms）與數值趨勢異常（突跳、卡住、異常抖動）。',
        },
        {
          title: 'Nano Windows 11 與 Linux 自帶執行環境',
          body: 'Windows 離線安裝程式 12.0.0，預設 C:\\KeisokuAIV12，內含 VC++ 執行期、SetupAPI 攝影機列舉、keisokud --check-env。官方 Nano Win11 DLL 稽核為 0 缺少／0 禁止。Linux 提供 .tar.gz 與 .deb。',
        },
      ],
      capsulesTitle: '工業視覺膠囊',
      capsulesLead: '在 ROI 上加入辨識膠囊，讀取數值、文字、現場狀態與黃金樣品異常。正式版顯示所有膠囊；測試試用版不含標示為完整版的膠囊。',
      outputsTitle: '輸出與整合',
      outputsLead: '基本授權包含讀值、膠囊、攝影機路數、規則，以及 FILE_EXPORT 與 WEBHOOK。其餘輸出與功能以模組授權。',
      opsTitle: '叢集、更新與多據點',
      bseqTitle: 'ROI 靜態畫面智慧閘控',
      bseqLead: '在靜態場景降低 CPU 負載。V12 加上自動校正、一鍵啟用、負載節省儀表板與有界並行多 ROI。另可選用無振鈴縮小濾鏡。',
      bseqPoints: [
        '針對 ROI 靜態畫面做智慧閘控，減少靜止場景的重複運算。',
        '自動校正會取樣連續畫面的現場雜訊，並建議安全的靈敏度與遲滯。',
        'shadow 模式只觀察閘控判斷，不改變正式推論行為，適合上線前評估。',
        'active 模式在畫面維持靜態時降低負載；畫面恢復變化後恢復完整辨識。',
        '系統頁顯示略過率、節省比例、延遲、FPS 與各 ROI 狀態。',
        'Linux 4 核 Go 基準測試：靜態畫面閘門由 536 µs 降至 125 µs，記憶體約減少 50%；同一畫面 4 個 ROI 由序列 166 µs 降至並行 103 µs。',
        '此處僅提供產品層級說明與已量測結果，不含演算法內部細節。',
      ],
      editionsTitle: '版本、授權與加購模組',
      editionsLead: '說明書以試用版、基本授權、預覽／完整膠囊與加購模組說明授權範圍。本站不列出價格。',
      trialCta: '試用 30 天、全功能、最多 4 路攝影機。',
    },
    docs: {
      title: '線上說明書',
      lead: '依 V12（12.0.0）操作與整合重點整理的章節。可用側欄、本頁目錄與搜尋快速定位。',
      filter: '搜尋章節與內容',
    },
    wiki: {
      title: '現場工程知識庫',
      lead: '給現場工程師的實務條目，內容依 V12 產品行為整理，並可依分類篩選。',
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
      knownIssuesTitle: '已知問題',
      knownIssuesLead: '目前公開 56 項已知問題：49 項已修正，7 項待處理。修正會隨下一版開發包（第 5 版）提供。回報前請先對過這份清單。',
      knownIssuesCta: '已知問題：49 項已修正，7 項待處理',
    },
    knownIssues: {
      kicker: 'KeisokuAI V12.0 · 目前下載 6d707e2',
      title: '已知問題',
      lead: '這份清單整理 KeisokuAI V12.0 開發無限制版目前已知、且適合公開的問題。49 項已修正，修正會隨下一版開發包（第 5 版）提供；7 項仍待處理。',
      appliesTo: '目前可下載版本',
      nextPackage: '修正將納入',
      noteAccumulated: '本清單累積自自動化完整功能測試，以及一台 Windows 實機測試。',
      noteFixes: '已修正項目會在下一版開發包（第 5 版）提供，並標示修正批次的短提交編號。',
      noteOpen: '待處理項目會列出原因類別：設計如此、需要憑證、需要更新金鑰，或模型限制。',
      noteUntested: '線上更新仍待更新金鑰；其餘待處理項目依設計、憑證或模型限制保留。',
      summaryTitle: '依嚴重度統計',
      summaryStatus: '依狀態統計',
      all: '全部',
      search: '搜尋編號、分類或說明',
      filterStatus: '依狀態篩選',
      filterSeverity: '依嚴重度篩選',
      filterCategory: '依分類篩選',
      showing: '顯示 {count} / {total} 項',
      colId: '編號',
      colSeverity: '嚴重度',
      colCategory: '分類',
      colConfirmed: '確認環境',
      colStatus: '狀態',
      colSummary: '說明',
      statusOpen: '未修正',
      statusFixed: '已修正',
      fixedIn: '已於 V12.0 第 5 版修正 · {commit}',
      severity: { Critical: '嚴重', High: '高', Medium: '中', Low: '低' },
      category: {
        Packaging: '包裝與發行',
        Docs: '文件',
        UX: '使用體驗',
        'Not testable': '無法測試',
        i18n: '多語',
        'Test gap': '測試缺口',
        Bug: '錯誤',
        Security: '安全性',
        Performance: '效能',
      },
      confirmedOn: {
        vm: '自動化測試環境',
        'windows-real': 'Windows 實機',
        both: '兩者皆有',
      },
      openReason: {
        'by-design': '設計如此',
        'needs-certificate': '需要憑證',
        'needs-update-key': '需要更新金鑰',
        'model-limitation': '模型限制',
      },
    },
    dl: {
      title: '下載',
      lead: '下載 KeisokuAI V12.0 開發無限制版（第 4 版，commit 6d707e2，2026-12-27）。安裝檔放在私人 Google Drive 資料夾，需先取得授權。',
      githubTitle: '公開 GitHub Releases',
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
      packageKicker: '目前可下載版本',
      packageTitle: 'KeisokuAI V12.0 開發無限制版（第 4 版）',
      packageMeta: 'V12.0.0 · 6d707e2 · 2026-12-27 · 開發無限制版',
      downloadCta: '開啟下載資料夾',
      downloadUrlLabel: '下載連結',
      accessTitle: '存取權說明',
      accessPrivate: '此為私人／受限的 Google Drive 資料夾。',
      accessDenied: '尚未以電子郵件授權的訪客，會看到 Google Drive 的「需要存取權」畫面。',
      accessRequest: '下載前請先透過該畫面的「要求存取權」，或經由本站支援管道提出申請，並由擁有者以電子郵件明確授權。',
      contentsTitle: '資料夾內容',
      windowsLabel: 'Windows 10/11／Nano Windows 11 64 位元安裝程式',
      checksumLabel: '校驗清單',
      sha256Label: 'SHA256',
      linuxNote: 'Linux x64 套件（KeisokuAI-6d707e2-linux-x64.tar.gz、keisokuai_6d707e2_amd64.deb）會在加入後，或依申請提供於同一資料夾。',
      knownIssuesCta: '已知問題：49 項已修正，7 項待處理',
      knownIssuesLead: '下載前請先查看公開已知問題。49 項修正會隨下一版開發包（第 5 版）提供；目前下載仍為第 4 版。',
    },
  },
  en: {
    nav: { product: 'Product', docs: 'Docs', wiki: 'Wiki', knownIssues: 'Known Issues', support: 'Support', dl: 'DL' },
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
      kicker: 'Industrial vision AI platform · 12.0.0',
      title: 'KeisokuAI V12',
      lead: 'Read gauges, lamps, barcodes, golden-sample anomalies, and line state on Windows 11 and Linux industrial PCs, then send results to PLC, MQTT, REST, and VMS. Factory firewalls need only 1 TCP port open by default.',
      ctaDocs: 'Read the docs',
      ctaDl: 'Go to downloads',
      pills: ['Go + OpenVINO', 'Windows 11 & Linux', '1 TCP port', '22 live capsules', '30-day trial'],
      positioningTitle: 'Positioning',
      positioning: [
        'KeisokuAI V12 (12.0.0) is an industrial vision AI platform with a pure Go backend, a React/TypeScript frontend, and OpenVINO inference. Dependencies use commercial-safe licenses only, with no GPL/AGPL.',
        'Inference runs on pure CPU edge hosts. Integrated graphics are optional; if the GPU is unavailable, the CPU is used automatically.',
        'The software version is 12.0.0. The license major version remains 11, and license IDs start with K11-. V10 licenses cannot activate this product.',
        'Recognition and normal operation work offline. An internet connection is needed only for cloud outputs such as spreadsheet sync.',
      ],
      highlightsTitle: 'V12 highlights',
      highlights: [
        {
          title: 'Modular capsule kernel (22 live capsules)',
          body: 'Non-critical capsules can pause, resume, or reload while camera ingest and inference keep running. A UI error stays inside its capsule. System includes a live 3-language Module Console.',
        },
        {
          title: 'Single-port unified architecture',
          body: 'The Web UI, internal API, external integration API, real-time events, and same-origin live video (WebSocket MSE → fMP4 → MJPEG proxy) share one HTTP/HTTPS port. Internal go2rtc stays bound to 127.0.0.1.',
        },
        {
          title: 'Flat Tile dashboard and 3-step Quick Setup',
          body: 'A glanceable camera grid shows live readings, OK/NG, anomaly heatmap badges, and BSeq load-savings %. A Slide-Over Settings Drawer edits without nested menus. Navigation is four tabs: Dashboard / Workspace / Alarms / System, with collapsible Advanced Settings. The 3-step wizard includes Pressure Gauge, Digital Temp Meter, Tower Light, Liquid Level, and Production Line Anomaly templates.',
        },
        {
          title: 'BSeq / BreathFocus acceleration and multi-ROI',
          body: 'Native BSeq static-frame ROI gating adds Auto-Calibration (samples live noise to suggest safe thresholds), One-Click Enable, a live Load-Savings Dashboard, and bounded parallel multi-ROI execution. Verified Linux 4-core Go benchmark: static-frame gate 536 µs → 125 µs (~50% less memory); 4-ROI same-frame work 166 µs serial → 103 µs parallel.',
        },
        {
          title: 'ANOMALY golden-sample vision capsule',
          body: 'Learns from 5–30 normal samples. Verified 12-sample synthetic benchmark: 121 ms training, 1.9–2.8 ms inference, 64/64 = 100% on oil stain, foreign object, missing part, and shift. Built-in zero-dependency bseq-patch engine, with automatic upgrade to an OpenVINO feature backbone when a model is placed in models/. One-click “Mark as Normal & Retrain”, ROI micro-shake and illumination compensation (~1.68 ms), and time-series trend checks for sudden drift, frozen values, and abnormal oscillation.',
        },
        {
          title: 'Nano Windows 11 and Linux self-contained deployment',
          body: 'Offline Windows installer 12.0.0, default folder C:\\KeisokuAIV12, bundled VC++ runtime, native SetupAPI camera enumeration, and keisokud --check-env. Official Nano Win11 DLL audit: 0 missing / 0 banned. Linux ships .tar.gz and .deb packages.',
        },
      ],
      capsulesTitle: 'Industrial vision capsules',
      capsulesLead: 'Add a recognition capsule to an ROI to read values, text, line state, and golden-sample anomalies. The official release shows every capsule; test / trial builds hide capsules marked Full.',
      outputsTitle: 'Outputs and integrations',
      outputsLead: 'The base license covers readings, capsules, camera channels, rules, and the FILE_EXPORT and WEBHOOK outputs. Other outputs and features are licensed as modules.',
      opsTitle: 'Cluster, updates, and multi-site',
      bseqTitle: 'ROI static-frame smart gating',
      bseqLead: 'Reduce CPU load on static scenes. V12 adds Auto-Calibration, One-Click Enable, a Load-Savings Dashboard, and bounded parallel multi-ROI work. An optional zero-ringing downscale filter is also available.',
      bseqPoints: [
        'Smart gating on static ROI frames reduces repeat work when the scene is still.',
        'Auto-Calibration samples live consecutive-frame noise and suggests safe sensitivity and hysteresis.',
        'Shadow mode observes gating decisions without changing production inference, so it is suitable for evaluation.',
        'Active mode lowers load while the view stays static and returns to full recognition when the scene changes.',
        'The System page shows skip rate, savings, latency, FPS, and per-ROI state.',
        'Verified Linux 4-core Go benchmark: static-frame gate dropped from 536 µs to 125 µs with about 50% less memory; 4-ROI same-frame execution improved from 166 µs serial to 103 µs parallel.',
        'This section is product-level copy plus measured results, and does not describe algorithm internals.',
      ],
      editionsTitle: 'Editions, licensing, and add-on modules',
      editionsLead: 'The manual describes the trial, the base license, Preview / Full capsules, and separately licensed modules. This site does not publish prices.',
      trialCta: '30-day trial, all features, up to 4 cameras.',
    },
    docs: {
      title: 'Online documentation',
      lead: 'Chapters distilled from KeisokuAI V12 (12.0.0) operation and integration notes, with a sidebar, in-page contents, and search.',
      filter: 'Search chapters and text',
    },
    wiki: {
      title: 'Field engineering wiki',
      lead: 'Practical articles for field engineers, grounded in V12 product behavior and filterable by category.',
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
      knownIssuesTitle: 'Known issues',
      knownIssuesLead:
        'This list currently has 56 public known issues: 49 fixed and 7 still open. Fixes will ship in the next Dev package (5th edition). Check it before filing a report.',
      knownIssuesCta: 'Known issues: 49 fixed, 7 still open',
    },
    knownIssues: {
      kicker: 'KeisokuAI V12.0 · current download 6d707e2',
      title: 'Known Issues',
      lead: 'This list covers public-safe known issues for the KeisokuAI V12.0 Unrestricted Dev Build. 49 items are fixed and will ship in the next Dev package (5th edition); 7 remain open.',
      appliesTo: 'Current download',
      nextPackage: 'Fixes ship in',
      noteAccumulated: 'This list is accumulated from automated full-feature testing and a real Windows laptop test.',
      noteFixes: 'Fixed items will ship in the next Dev package (5th edition) and show the short commit of the fix batch.',
      noteOpen: 'Open items list a reason category: by design, needs certificate, needs update key, or model limitation.',
      noteUntested: 'Online update still needs an update key. The other open items remain by design, certificate, or model limits.',
      summaryTitle: 'Counts by severity',
      summaryStatus: 'Counts by status',
      all: 'All',
      search: 'Search ID, category, or summary',
      filterStatus: 'Filter by status',
      filterSeverity: 'Filter by severity',
      filterCategory: 'Filter by category',
      showing: 'Showing {count} of {total}',
      colId: 'ID',
      colSeverity: 'Severity',
      colCategory: 'Category',
      colConfirmed: 'Confirmed on',
      colStatus: 'Status',
      colSummary: 'Summary',
      statusOpen: 'Open',
      statusFixed: 'Fixed',
      fixedIn: 'Fixed in V12.0 (5th Dev build) · {commit}',
      severity: { Critical: 'Critical', High: 'High', Medium: 'Medium', Low: 'Low' },
      category: {
        Packaging: 'Packaging',
        Docs: 'Docs',
        UX: 'UX',
        'Not testable': 'Not testable',
        i18n: 'i18n',
        'Test gap': 'Test gap',
        Bug: 'Bug',
        Security: 'Security',
        Performance: 'Performance',
      },
      confirmedOn: {
        vm: 'VM',
        'windows-real': 'Windows real machine',
        both: 'Both',
      },
      openReason: {
        'by-design': 'by design',
        'needs-certificate': 'needs certificate',
        'needs-update-key': 'needs update key',
        'model-limitation': 'model limitation',
      },
    },
    dl: {
      title: 'Downloads',
      lead: 'Download KeisokuAI V12.0 Unrestricted Dev Build (4th Edition, commit 6d707e2, 2026-12-27). The installers live in a private Google Drive folder and require prior authorization.',
      githubTitle: 'Public GitHub Releases',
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
      packageKicker: 'Current download',
      packageTitle: 'KeisokuAI V12.0 Unrestricted Dev Build (4th Edition)',
      packageMeta: 'V12.0.0 · 6d707e2 · 2026-12-27 · Unrestricted Dev Build',
      downloadCta: 'Open download folder',
      downloadUrlLabel: 'Download link',
      accessTitle: 'Access policy',
      accessPrivate: 'This is a private / restricted Google Drive folder.',
      accessDenied: 'Anyone without prior email authorization will see Google Drive\'s "You need access" screen.',
      accessRequest: 'To download, first request access with Google Drive\'s Request Access control or through Support, then wait until the owner authorizes your email address.',
      contentsTitle: 'Folder contents',
      windowsLabel: 'Windows 10/11 / Nano Windows 11 64-bit installer',
      checksumLabel: 'Checksum list',
      sha256Label: 'SHA256',
      linuxNote: 'Linux x64 packages (KeisokuAI-6d707e2-linux-x64.tar.gz and keisokuai_6d707e2_amd64.deb) are available in the same folder once added, or upon request.',
      knownIssuesCta: 'Known issues: 49 fixed, 7 still open',
      knownIssuesLead: 'Review the public known issues before downloading. 49 fixes will ship in the next Dev package (5th edition); the current download is still the 4th edition.',
    },
  },
  ja: {
    nav: { product: '製品紹介', docs: '説明書', wiki: 'ナレッジ', knownIssues: '既知の問題', support: 'サポート', dl: 'ダウンロード' },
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
      kicker: '産業用画像認識 AI プラットフォーム · 12.0.0',
      title: 'KeisokuAI V12',
      lead: 'Windows 11 と Linux の産業用 PC で、メーター、表示灯、バーコード、良品見本の異常、現場状態を読み取り、PLC、MQTT、REST、VMS へ送ります。工場ファイアウォールは既定で TCP ポートを 1 つだけ開ければ足ります。',
      ctaDocs: '説明書を読む',
      ctaDl: 'ダウンロードへ',
      pills: ['Go + OpenVINO', 'Windows 11 と Linux', 'TCP ポート 1 つ', 'ライブカプセル 22', '30 日間の試用'],
      positioningTitle: '製品の位置づけ',
      positioning: [
        'KeisokuAI V12（12.0.0）は、純 Go バックエンド、React／TypeScript フロントエンド、OpenVINO 推論の産業用画像認識 AI プラットフォームです。依存関係は商用利用可能なライセンスのみで、GPL／AGPL は含みません。',
        '推論は CPU のみのエッジホストで実行できます。内蔵グラフィックスは任意で、GPU が使えない場合は自動的に CPU を使います。',
        'ソフトウェア版は 12.0.0 です。ライセンスのメジャー番号は 11 のままで、ライセンス ID は K11- で始まります。V10 ライセンスでは起動できません。',
        '認識と通常操作にインターネットは不要です。クラウドスプレッドシートなどクラウド出力を使うときだけ、その接続先への通信が必要です。',
      ],
      highlightsTitle: 'V12 の要点',
      highlights: [
        {
          title: 'モジュールカプセルコア（ライブカプセル 22）',
          body: '重要でないカプセルは、カメラ取り込みと推論を止めずに一時停止・再開・再読込できます。画面エラーはそのカプセル内に閉じます。システムに 3 言語のモジュールコンソールがあります。',
        },
        {
          title: '単一ポート統合アーキテクチャ',
          body: '操作画面、内部 API、外部連携 API、リアルタイムイベント、同一オリジンのライブ映像（WebSocket MSE → fMP4 → MJPEG プロキシ）が 1 つの HTTP／HTTPS ポートを共有します。内部 go2rtc は 127.0.0.1 のみにバインドします。',
        },
        {
          title: 'フラットタイル監視と 3 ステップ簡易セットアップ',
          body: 'カメラのフラットタイルに読取値、OK／NG、異常ヒートマップ、BSeq 節約率を表示します。右からの設定ドロワーで入れ子メニューなしに編集できます。ナビは監視ボード／ワークスペース／アラーム／システムの 4 タブで、詳細設定は折りたためます。3 ステップウィザードには圧力計、デジタル温度計、タワーライト、液面、ライン異常の 5 テンプレートがあります。',
        },
        {
          title: 'BSeq / BreathFocus 加速とマルチ ROI',
          body: '静止画 ROI ゲートに自動校正（現場ノイズを採取して安全なしきい値を提案）、ワンクリック有効化、負荷節約ダッシュボード、上限付き並列マルチ ROI を追加しました。Linux 4 コア Go ベンチマーク：静止画ゲート 536 µs → 125 µs（メモリー約 50% 減）、同一フレーム 4 ROI は直列 166 µs → 並列 103 µs。',
        },
        {
          title: 'ANOMALY 良品見本カプセル',
          body: '正常サンプル 5～30 枚で学習します。12 枚の合成ベンチマーク：学習 121 ms、推論 1.9–2.8 ms、油汚れ／異物／欠品／ずれ 64/64＝100%。依存なしの bseq-patch を内蔵し、models/ にモデルを置くと OpenVINO 特徴バックボーンへ自動切替します。ワンクリック「正常として再学習」、ROI の微小揺れと照明補正（約 1.68 ms）、急変・固着・異常振動の時系列トレンド検知があります。',
        },
        {
          title: 'Nano Windows 11 と Linux の自己完結配布',
          body: 'オフライン Windows インストーラー 12.0.0、既定フォルダー C:\\KeisokuAIV12、同梱 VC++ ランタイム、SetupAPI によるカメラ列挙、keisokud --check-env。公式 Nano Win11 DLL 監査は不足 0／禁止 0。Linux は .tar.gz と .deb を提供します。',
        },
      ],
      capsulesTitle: '産業用カプセル',
      capsulesLead: 'ROI に認識カプセルを追加し、値、文字、現場状態、良品見本の異常を読み取ります。正式版ではすべてのカプセルが表示され、テスト試用版では「フル版」のカプセルは一覧に出ません。',
      outputsTitle: '出力と連携',
      outputsLead: '基本ライセンスには読取、カプセル、カメラ台数、ルール、FILE_EXPORT と WEBHOOK が含まれます。その他の出力と機能はモジュール単位のライセンスです。',
      opsTitle: 'クラスター、更新、複数拠点',
      bseqTitle: 'ROI 静止画のスマートゲーティング',
      bseqLead: '静止シーンの CPU 負荷を下げます。V12 では自動校正、ワンクリック有効化、負荷節約ダッシュボード、上限付き並列マルチ ROI を追加しました。任意のゼロリンギング縮小フィルターもあります。',
      bseqPoints: [
        'ROI の静止フレームをスマートにゲートし、変化のない場面の繰り返し演算を減らします。',
        '自動校正は連続フレームの現場ノイズを採取し、安全な感度とヒステリシスを提案します。',
        'shadow モードはゲーティング判断を観察するだけで、本番の推論動作は変えません。導入前の評価に向きます。',
        'active モードは画面が静止している間の負荷を下げ、変化が戻ると通常の認識に戻します。',
        'システム画面にスキップ率、節約率、遅延、FPS、ROI ごとの状態を表示します。',
        'Linux 4 コア Go ベンチマーク：静止画ゲートは 536 µs から 125 µs へ低下し、メモリーは約 50% 減。同一フレーム 4 ROI は直列 166 µs から並列 103 µs へ改善しました。',
        'ここでの説明は製品レベルの案内と計測結果であり、アルゴリズム内部には触れません。',
      ],
      editionsTitle: 'エディション、ライセンス、追加モジュール',
      editionsLead: '説明書は試用版、基本ライセンス、プレビュー／フルのカプセル、個別ライセンスのモジュールで範囲を説明しています。本サイトに価格は掲載しません。',
      trialCta: '30 日間の試用、全機能、カメラ最大 4 台。',
    },
    docs: {
      title: 'オンライン説明書',
      lead: 'KeisokuAI V12（12.0.0）の操作と連携要点から整理した章です。サイドバー、ページ内目次、検索で探せます。',
      filter: '章と本文を検索',
    },
    wiki: {
      title: '現場エンジニア向けナレッジ',
      lead: 'V12 の製品動作に基づく実務記事です。カテゴリで絞り込めます。',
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
      knownIssuesTitle: '既知の問題',
      knownIssuesLead:
        '現在 56 件の既知の問題を公開しています。49 件は修正済み、7 件は未対応です。修正は次の開発パッケージ（第 5 版）で提供します。報告の前に確認してください。',
      knownIssuesCta: '既知の問題：49 件修正済み、7 件未対応',
    },
    knownIssues: {
      kicker: 'KeisokuAI V12.0 · 現在のダウンロード 6d707e2',
      title: '既知の問題',
      lead: 'KeisokuAI V12.0 開発向け無制限版について、現時点で公開できる既知の問題です。49 件は修正済みで、次の開発パッケージ（第 5 版）で提供します。7 件は未対応です。',
      appliesTo: '現在ダウンロードできる版',
      nextPackage: '修正の提供先',
      noteAccumulated: 'この一覧は、自動の全機能テストと Windows 実機テストの結果を積み上げたものです。',
      noteFixes: '修正済みの項目は次の開発パッケージ（第 5 版）で提供し、修正バッチの短いコミット番号を表示します。',
      noteOpen: '未対応の項目には理由区分を付けます。仕様どおり、証明書が必要、更新キーが必要、モデルの制限、のいずれかです。',
      noteUntested: 'オンライン更新は更新キー待ちです。ほかの未対応項目は仕様、証明書、またはモデル制限により残しています。',
      summaryTitle: '深刻度ごとの件数',
      summaryStatus: '状態ごとの件数',
      all: 'すべて',
      search: '番号、分類、説明を検索',
      filterStatus: '状態で絞り込む',
      filterSeverity: '深刻度で絞り込む',
      filterCategory: '分類で絞り込む',
      showing: '{total} 件中 {count} 件を表示',
      colId: '番号',
      colSeverity: '深刻度',
      colCategory: '分類',
      colConfirmed: '確認環境',
      colStatus: '状態',
      colSummary: '説明',
      statusOpen: '未修正',
      statusFixed: '修正済み',
      fixedIn: 'V12.0 第 5 版で修正済み · {commit}',
      severity: { Critical: '重大', High: '高', Medium: '中', Low: '低' },
      category: {
        Packaging: 'パッケージ',
        Docs: '文書',
        UX: '操作性',
        'Not testable': '未検証',
        i18n: '多言語',
        'Test gap': 'テスト不足',
        Bug: '不具合',
        Security: 'セキュリティ',
        Performance: '性能',
      },
      confirmedOn: {
        vm: '自動テスト環境',
        'windows-real': 'Windows 実機',
        both: '両方',
      },
      openReason: {
        'by-design': '仕様どおり',
        'needs-certificate': '証明書が必要',
        'needs-update-key': '更新キーが必要',
        'model-limitation': 'モデルの制限',
      },
    },
    dl: {
      title: 'ダウンロード',
      lead: 'KeisokuAI V12.0 開発向け無制限版（第 4 版、commit 6d707e2、2026-12-27）をダウンロードできます。インストーラーは非公開の Google Drive フォルダーにあり、事前の許可が必要です。',
      githubTitle: '公開 GitHub Releases',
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
      packageKicker: '現在ダウンロードできる版',
      packageTitle: 'KeisokuAI V12.0 開発向け無制限版（第 4 版）',
      packageMeta: 'V12.0.0 · 6d707e2 · 2026-12-27 · 開発向け無制限版',
      downloadCta: 'ダウンロードフォルダーを開く',
      downloadUrlLabel: 'ダウンロードリンク',
      accessTitle: 'アクセス権について',
      accessPrivate: 'このフォルダーは非公開／制限付きの Google Drive フォルダーです。',
      accessDenied: '事前にメールで許可されていない場合、Google Drive の「アクセスが必要です」画面が表示されます。',
      accessRequest: 'ダウンロードするには、その画面の「アクセスをリクエスト」、またはサポート経由で申請し、所有者がメールアドレスを明示的に許可する必要があります。',
      contentsTitle: 'フォルダーの内容',
      windowsLabel: 'Windows 10/11／Nano Windows 11 64 ビットインストーラー',
      checksumLabel: 'チェックサム一覧',
      sha256Label: 'SHA256',
      linuxNote: 'Linux x64 パッケージ（KeisokuAI-6d707e2-linux-x64.tar.gz、keisokuai_6d707e2_amd64.deb）は、追加後または申請に応じて同じフォルダーで提供します。',
      knownIssuesCta: '既知の問題：49 件修正済み、7 件未対応',
      knownIssuesLead: 'ダウンロード前に公開済みの既知の問題を確認してください。49 件の修正は次の開発パッケージ（第 5 版）で提供します。現在のダウンロードは第 4 版のままです。',
    },
  },
}
