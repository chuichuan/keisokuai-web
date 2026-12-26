import type { SiteLanguage } from '../config/site'
import type { WikiArticle, WikiCategory } from './types'

export const wikiCategories: Record<SiteLanguage, { id: WikiCategory; label: string }[]> = {
  'zh-TW': [
    { id: 'camera', label: '攝影機與串流' },
    { id: 'capsule', label: '膠囊與精度' },
    { id: 'bseq', label: 'BSeq 閘控' },
    { id: 'cluster', label: '叢集與接手' },
    { id: 'integrate', label: '整合與存取' },
    { id: 'troubleshoot', label: '疑難排解' },
  ],
  en: [
    { id: 'camera', label: 'Camera & streams' },
    { id: 'capsule', label: 'Capsules & accuracy' },
    { id: 'bseq', label: 'BSeq gating' },
    { id: 'cluster', label: 'Cluster & failover' },
    { id: 'integrate', label: 'Integration & access' },
    { id: 'troubleshoot', label: 'Troubleshooting' },
  ],
  ja: [
    { id: 'camera', label: 'カメラとストリーム' },
    { id: 'capsule', label: 'カプセルと精度' },
    { id: 'bseq', label: 'BSeq ゲーティング' },
    { id: 'cluster', label: 'クラスターと引き継ぎ' },
    { id: 'integrate', label: '連携とアクセス' },
    { id: 'troubleshoot', label: 'トラブルシュート' },
  ],
}

const wikiEn: WikiArticle[] = [
  {
    id: 'rtsp-onvif-usb',
    category: 'camera',
    title: 'RTSP, ONVIF, and USB setup',
    summary: 'Get a stable picture before you tune any capsule.',
    paragraphs: [
      'Confirm an RTSP URL in a media player before adding it. Keep credentials in the username and password fields. If CPU load is high, use a substream or lower capture FPS to 1–5 for meter reading.',
      'ONVIF local search uses multicast, which routers usually do not forward. For other subnets, scan a range of at most 1024 addresses. Range scan probes ports 80, 8000, 8080, and 8899.',
      'USB cameras need OS camera permission. On Linux the product user must be in the video group. Internal go2rtc stays on 127.0.0.1, so plant firewalls do not need extra video ports. On Nano Windows 11, USB capture needs the Media Feature Pack; RTSP and file sources still work.',
    ],
    bullets: [
      'Prefer wired Ethernet for IP cameras.',
      'Lock exposure, white balance, and focus.',
      'Keep GOP at about 1–2 times the frame rate when you can set it.',
    ],
  },
  {
    id: 'lighting-roi',
    category: 'camera',
    title: 'Lighting, glare, and ROI sizing',
    summary: 'Most field errors come from the picture, not the capsule name.',
    paragraphs: [
      'Use even, stable lighting. Avoid direct sun and flickering lamps. For lamps and color, lock white balance. Offset the camera 10–20° from glass or acrylic, or add a polarizer or hood.',
      'Draw the ROI tightly around the target. Perspective tilt above about 10% starts to hurt chart paper, level gauges, and seven-segment reads. Add the perspective filter when you cannot face the target.',
    ],
    bullets: [
      'Dial diameter ≥ 200 px; each small utility dial ≥ 80 px.',
      'Digit height ≥ 30 px; text height ≥ 25 px.',
      'Counting objects ≥ 10 px diameter; backlight helps pills and skewers.',
      'Keep stream or JPEG quality at 50 or higher.',
    ],
  },
  {
    id: 'capsule-choice',
    category: 'capsule',
    title: 'Choosing a capsule',
    summary: 'Match the capsule to the physical object, then tighten the ROI.',
    paragraphs: [
      'Use seven-segment for LED/LCD seven-segment digits. Use digital OCR for ordinary fonts. Use text OCR for labels. Use barcode for 1D/2D codes. Use round dial only after calibration.',
      'Full-edition capsules include LED sequence, light matrix, extra switch types, valve position, counting, presence, conveyor jam, and liquid spill. Test / trial builds hide those Full-only capsules. V12 also includes the ANOMALY golden-sample capsule for oil stain, foreign object, missing part, and shift.',
    ],
    bullets: [
      'One lamp, one switch, or one valve per ROI.',
      'For counting, spread objects flat and use a contrasting tray.',
      'Conveyor jam needs capture FPS of 2 or higher and a ROI that excludes walking people.',
      'Liquid spill must start on a clean floor so background learning can finish.',
    ],
  },
  {
    id: 'accuracy-tuning',
    category: 'capsule',
    title: 'Accuracy tuning checklist',
    summary: 'Stabilize the picture, then the reading, then the rule.',
    paragraphs: [
      'If OCR or seven-segment misreads, frame only the digits, set allowlist and expected digits or fixed decimals, and add perspective, upscale, CLAHE, or sharpen filters. Then set Stable output to Stable.',
      'If a dial is wrong, re-run calibration with an accurate center, check counter-clockwise increase, needle color, and scan radii. Use multi-point calibration when the camera cannot face the dial.',
      'If readings flicker, use Stable output, set max rate of change, and add Must persist (ms) on the rule. Limits only change color; rules send notifications.',
    ],
  },
  {
    id: 'bseq-deploy',
    category: 'bseq',
    title: 'BSeq gating deployment guide',
    summary: 'Product-level guidance for shadow, active, and time-dependent capsules.',
    paragraphs: [
      'Powered by BSeq™ from BreathFocus™. ROI static-frame smart gating reduces CPU load when a scene stays still. Settings are three-level: global, camera, and capsule. The default mode is off. Use shadow mode first: it records gating decisions without changing production inference. Switch to active only after shadow results look safe on that camera. V12 Auto-Calibration samples live noise and suggests safe thresholds. One-Click Enable and the Load-Savings Dashboard sit on the System page.',
      'Active mode is a fit for mostly static ROIs such as dial gauges, utility meters, level gauges, seven-segment or digital panels, lamps, color checks, and valve or switch positions that change infrequently.',
      'Keep time-dependent capsules out of active gating. Conveyor jam compares consecutive frames. Liquid spill learns a background and watches for new regions. Presence checks and counting on a moving line also depend on change over time. Leave those capsules in normal recognition, or evaluate them only in shadow. Pointer and analog gauges default to shadow when gating is enabled.',
      'Read or change settings with GET/PUT /api/v2/bseq/settings, inspect GET /api/v2/bseq/metrics, and override one camera or capsule with the matching /bseq routes. The optional BSEQ_DOWNSCALE filter, or DOWNSCALE with bilinear, area, or bseq, is a product option for ROIs that must be scaled down. Verified Linux 4-core Go benchmark: static-frame gate 536 µs → 125 µs with about 50% less memory; 4-ROI same-frame work 166 µs serial → 103 µs parallel. This article does not describe algorithm internals.',
    ],
    bullets: [
      'Start every new camera in shadow.',
      'Do not enable active gating on conveyor, spill, or other motion-over-time checks.',
      'Re-check CPU load and reading freshness after switching to active.',
    ],
  },
  {
    id: 'cluster-witness',
    category: 'cluster',
    title: 'Cluster, witness, and failover practice',
    summary: 'Three voters, weights, and safe output behavior.',
    paragraphs: [
      'Use 3 hosts, or 2 hosts plus a witness, if you need automatic failover. A witness votes only; it does not run cameras and does not need a license. Two hosts without a witness can only switch manually after the peer is confirmed offline.',
      'Set host weights from 0 to 1000. After a failure, the online host with the highest weight takes the cameras. The original host gets them back after it stays stable, default 120 seconds.',
      'Data outputs such as database, MQTT, webhook, and files are resent by the takeover host and de-duplicated by event ID. PLC / action outputs are not resent after failover. Receivers should de-duplicate by event ID because the last second of data at a crash can be lost or sent twice.',
    ],
    bullets: [
      'Open 8490/TCP only between cluster hosts.',
      'Treat the join key as a cluster password.',
      'If a host is Isolated, it cannot reach the majority and runs only its own base cameras.',
      'Keep at least a majority of voters online; if the majority is lost, all hosts stop outputs.',
    ],
  },
  {
    id: 'service-keys',
    category: 'integrate',
    title: 'Service API keys for MES and dashboards',
    summary: 'Issue role-scoped ksv_ keys for /api/v2, and keep them separate from ksk_ public keys.',
    paragraphs: [
      'Create one service key per integrating system. Choose viewer, operator, engineer, or admin to match the least privilege that system needs, and set an expiry when the integration is temporary. Administrators manage keys in System Settings, or with GET/POST /api/v2/service-keys and DELETE /api/v2/service-keys/{id}.',
      'ksv_ keys call /api/v2. ksk_ keys are only for the licensed read-only /api/public/v1 module. Send a service key as Authorization: Bearer ksv_... or X-API-Key: ksv_.... The product stores a SHA-256 hash only. Copy the full key when it is shown once; it cannot be retrieved later.',
    ],
    bullets: [
      'Revoke a key as soon as a laptop, ticket, or repository may have exposed it.',
      'Do not reuse one admin key across MES, dashboards, and VMS connectors.',
      'LAN callers still need --listen and firewall rules; a key does not open the host by itself.',
    ],
    commands: [
      {
        label: 'Example request',
        code: 'curl -H "Authorization: Bearer ksv_..." http://127.0.0.1:8480/api/v2/cameras',
      },
    ],
  },
  {
    id: 'users-session',
    category: 'integrate',
    title: 'User accounts and session auto-refresh',
    summary: 'Keep at least one active administrator, and let the UI renew a 12-hour session.',
    paragraphs: [
      'Administrators add users, change roles, disable accounts, reset passwords, or delete accounts from System Settings. The same actions are available at GET/POST /api/v2/users, PUT /api/v2/users/{id}, POST /api/v2/users/{id}/password, and DELETE /api/v2/users/{id}. Password hashes are never returned.',
      'The last active administrator cannot be disabled, demoted, or deleted, so the host cannot lock itself out. An administrator cannot delete their own account. After a password reset, that user’s other sessions are signed out.',
      'A browser session lasts 12 hours. The UI calls GET /api/v2/auth/session and POST /api/v2/auth/refresh while the operator is still active, so a long shift is not cut off at the 12-hour mark. Idle sessions still expire.',
    ],
    bullets: [
      'Keep a second administrator account before you disable or delete the first.',
      'Use a unique password of at least 10 characters that does not contain the user name.',
    ],
  },
  {
    id: 'https-tls',
    category: 'integrate',
    title: 'Optional HTTPS on the plant network',
    summary: 'Leave HTTP as the default, or turn on TLS 1.2+ with a certificate or a local self-signed cert.',
    paragraphs: [
      'Plain HTTP remains the default for backward compatibility. Enable HTTPS on keisokud or the KeisokuAI launcher with -tls-cert and -tls-key, with TLS_CERT_FILE and TLS_KEY_FILE, or with --tls-self-signed. Certificate mode and self-signed mode cannot be combined.',
      'HTTPS enforces TLS 1.2 or newer. go2rtc stays strictly on 127.0.0.1. After HTTPS is enabled, open the UI with https://. A self-signed certificate is for lab or closed networks until clients trust it.',
    ],
    bullets: [
      'Restrict LAN listeners with the firewall even when TLS is on.',
      'Store private keys with the same care as other secrets.',
    ],
    commands: [
      {
        label: 'Enable TLS with files',
        code: 'keisokud -listen 0.0.0.0:8480 -tls-cert /etc/keisoku/site.crt -tls-key /etc/keisoku/site.key',
      },
    ],
  },
  {
    id: 'webhook-events',
    category: 'integrate',
    title: 'Webhook HMAC and incremental event polling',
    summary: 'Verify signed webhook deliveries, and page public events with since, after, and nextAfter.',
    paragraphs: [
      'On a Webhook output, keep Bearer auth if the receiver already uses it, and optionally set hmacSecret. Signed requests include X-Keisoku-Timestamp, X-Keisoku-Signature, and User-Agent: Keisoku/11. Recompute the HMAC over timestamp + "." + body and reject mismatches.',
      'Public GET /api/public/v1/events?since= filters in SQL and returns chronological pages. When a page is full, read nextAfter and request the next page with after=. That keeps incremental polling from dropping events past 1000 rows. Public polling still uses a ksk_ key.',
    ],
    commands: [
      {
        label: 'Next events page',
        code: 'GET /api/public/v1/events?since=<start>&after=<nextAfter>&limit=200\nAuthorization: Bearer ksk_...',
      },
    ],
  },
  {
    id: 'module-console',
    category: 'integrate',
    title: 'Module Console and capsule lifecycle',
    summary: 'Pause, resume, or reload non-critical capsules without stopping ingest.',
    paragraphs: [
      'KeisokuAI V12 runs 22 live module capsules under a supervisor. Open System → Module Console to see health, dependencies, paused state, and telemetry in Traditional Chinese, English, or Japanese.',
      'Non-critical capsules can pause, resume, or reload while camera ingest and inference keep running. store, HTTP, and license stay protected. A failed UI capsule shows a retry card and does not blank the rest of the console.',
    ],
    bullets: [
      'Viewers can read GET /api/v2/system/capsules. Engineers can reload. Administrators can pause or resume allowed capsules.',
      'Pausing outputs keeps cameras running and queues new events in the offline buffer.',
    ],
  },
  {
    id: 'single-port',
    category: 'integrate',
    title: 'Single-port plant access',
    summary: 'Open one TCP port for the UI, APIs, events, and live video.',
    paragraphs: [
      'Factory firewalls need only 1 TCP port, usually 8480. The Web UI, /api/v2, /api/public/v1, live events, and same-origin video share that port. Live video uses /api/v2/stream/{cameraId} and falls through WebSocket MSE, fMP4, then MJPEG.',
      'Internal go2rtc stays on 127.0.0.1. Browsers never connect to it directly. License / System shows single-port mode, the listen port, TLS, and the localhost-only restream bind.',
    ],
    bullets: [
      'Leave the dedicated public API listen address empty for single-port mode.',
      'Cluster hosts still need 8490/TCP between themselves.',
    ],
  },
  {
    id: 'quick-setup',
    category: 'camera',
    title: 'Flat tiles and 3-step Quick Setup',
    summary: 'Read the line at a glance, then finish a first ROI in three steps.',
    paragraphs: [
      'The Dashboard is a flat camera grid with live readings, OK/NG, anomaly heatmap badges, and BSeq load-savings %. Click a tile to open the Slide-Over Settings Drawer.',
      'Quick Setup has three steps: pick a camera, draw an ROI and choose a template, then run a live test read. Templates are Pressure Gauge, Digital Temp Meter, Tower Light, Liquid Level, and Production Line Anomaly.',
    ],
  },
  {
    id: 'anomaly-golden',
    category: 'capsule',
    title: 'ANOMALY golden-sample checks',
    summary: 'Train from normal samples, then retrain after a confirmed false alarm.',
    paragraphs: [
      'Collect 5–30 normal ROI samples and train. Without a model file the capsule uses bseq-patch. Place anomaly_backbone in models/ to use the OpenVINO feature backbone, with automatic fallback if that model cannot load.',
      'Verified 12-sample synthetic benchmark: 121 ms training, 1.9–2.8 ms inference, 64/64 = 100% on oil stain, foreign object, missing part, and shift. After a confirmed false NG, use Mark as Normal & Retrain. Enable micro-shake and illumination compensation when the camera or lighting moves slightly. Trend checks watch sudden drift, a stuck value, and abnormal oscillation.',
    ],
    commands: [
      {
        label: 'Mark as normal and retrain',
        code: 'POST /api/v2/capsules/<capsuleId>/anomaly/feedback/normal',
      },
    ],
  },
  {
    id: 'nano-deploy',
    category: 'troubleshoot',
    title: 'Nano Windows 11 and Linux packages',
    summary: 'Offline self-contained install, environment check, and Linux archives.',
    paragraphs: [
      'The Windows installer is 12.0.0 and defaults to C:\\KeisokuAIV12. Setup stays offline and already includes the VC++ runtime. Camera enumeration uses SetupAPI. Official Nano Windows 11 DLL audit reports 0 missing and 0 banned imports.',
      'Run keisokud --check-env before go-live. Linux packages are .deb and .tar.gz. USB capture on Nano Windows 11 needs the Media Feature Pack; RTSP, HTTP, and video files do not.',
    ],
    commands: [
      { label: 'Environment check', code: 'runtime\\keisokud.exe --check-env --json' },
    ],
  },
  {
    id: 'troubleshoot-faq',
    category: 'troubleshoot',
    title: 'Troubleshooting FAQ',
    summary: 'Common startup, camera, license, output, and update checks.',
    paragraphs: [
      'If the window does not open, confirm the folder is complete, including runtime, and read data\\logs\\engine.log. On Nano Windows 11 without a browser, the engine keeps running and prints http://127.0.0.1:8480. Run keisokud --check-env and read data\\logs\\check-env.txt. If port 8480 is busy, stop the other program or start with --listen 127.0.0.1:<another port>.',
      'A fifth camera on a trial hits the 4-camera limit. Trial stopped means the trial ended or the clock moved backward. License IDs start with K11-. A V10 license cannot activate KeisokuAI V12.',
      'If an output failed or queued count keeps rising, click Test and check network, address, credentials, and the receiving system. For cluster join failures, check address, port, join key, cluster_ha, same customer and site, and the host limit.',
    ],
    bullets: [
      'Logs: data\\logs\\engine.log. USB issues: data\\logs\\go2rtc.log.',
      'When contacting support, send Version, Hardware ID, time of the problem, steps, screenshots, and engine.log.',
      'Do not send license files, passwords, or the rest of the data folder.',
    ],
  },
]

const wikiZh: WikiArticle[] = [
  {
    id: 'rtsp-onvif-usb',
    category: 'camera',
    title: 'RTSP、ONVIF 與 USB 設定',
    summary: '先取得穩定畫面，再調整膠囊。',
    paragraphs: [
      '新增 RTSP 前，先用媒體播放器確認網址可播放。帳密請填在欄位。CPU 負載高時改用子碼流，或把儀表讀值的擷取 FPS 降到 1～5。',
      'ONVIF 本機網段搜尋使用多播，路由器通常不轉送。其他網段請掃描範圍，最多 1024 個位址。範圍掃描會探測 80、8000、8080、8899 埠。',
      'USB 攝影機需要作業系統的相機權限。Linux 上執行產品的使用者必須屬於 video 群組。內部 go2rtc 只聽 127.0.0.1，工廠防火牆不必再開影像埠。Nano Windows 11 的 USB 取像需要 Media Feature Pack；RTSP 與檔案來源仍可使用。',
    ],
    bullets: ['網路攝影機優先使用有線網路。', '鎖定曝光、白平衡與對焦。', '可設定時，GOP 建議為張數的 1～2 倍。'],
  },
  {
    id: 'lighting-roi',
    category: 'camera',
    title: '照明、反光與 ROI 尺寸',
    summary: '現場誤差多半來自畫面，而不是膠囊名稱。',
    paragraphs: [
      '使用均勻、穩定的照明，避免陽光直射與閃爍光源。燈號與顏色請鎖定白平衡。錶面玻璃或壓克力請把攝影機偏離 10～20°，或加偏光鏡、遮光罩。',
      'ROI 只框住目標。透視傾斜超過約 10% 時，記錄紙、液位與七段會開始變差。無法正對時請加透視校正濾鏡。',
    ],
    bullets: [
      '指針錶直徑 ≥ 200 像素；多環水電表每個小錶 ≥ 80 像素。',
      '數字字高 ≥ 30 像素；文字字高 ≥ 25 像素。',
      '計數物件直徑 ≥ 10 像素；藥錠與竹籤適合背光。',
      '串流或 JPEG 品質請維持 50 以上。',
    ],
  },
  {
    id: 'capsule-choice',
    category: 'capsule',
    title: '如何選擇膠囊',
    summary: '先對準實物選擇膠囊，再把 ROI 框緊。',
    paragraphs: [
      '七段 LED／LCD 用七段顯示器；一般字型用數位 OCR；標籤用文字 OCR；條碼用條碼膠囊；指針錶必須先校正。',
      '完整版膠囊包含 LED 序列、燈盤矩陣、其他開關類型、閥門位置、計數、有無物件、輸送帶卡料與地面洩漏。測試試用版不會顯示這些完整版膠囊。V12 另含 ANOMALY 黃金樣品膠囊，用於油污、異物、缺件與偏移。',
    ],
    bullets: [
      '一顆燈、一個開關或一支閥門各建一個 ROI。',
      '計數前先把物件攤平，並使用對比明顯的托盤。',
      '輸送帶卡料建議擷取 FPS 2 以上，ROI 不要包含走動的人員。',
      '地面洩漏啟動時地面必須乾淨，背景學習才能完成。',
    ],
  },
  {
    id: 'accuracy-tuning',
    category: 'capsule',
    title: '精度調整檢查清單',
    summary: '先穩畫面，再穩讀值，最後才調規則。',
    paragraphs: [
      'OCR 或七段讀錯時，ROI 只框數字，設定白名單與預期位數或固定小數，並加入透視、放大、CLAHE 或銳化濾鏡，再把穩定輸出改成「穩定」。',
      '指針錶不準時，重新校正並確認中心、逆時針增加、指針顏色與掃描半徑。無法正對時改用多點校正。',
      '讀值跳動時使用穩定輸出、設定最大變化率，並在規則加上持續毫秒。界限只改顏色；通知要靠規則。',
    ],
  },
  {
    id: 'bseq-deploy',
    category: 'bseq',
    title: 'BSeq 閘控部署指南',
    summary: 'shadow、active 與時間相依膠囊的產品層級建議。',
    paragraphs: [
      'Powered by BSeq™ from BreathFocus™。ROI 靜態畫面智慧閘控可在場景靜止時降低 CPU 負載。設定分三層：全域、攝影機、膠囊。預設模式為 off。請先用 shadow：只記錄閘控判斷，不改變正式推論。確認該攝影機的 shadow 結果安全後，再切到 active。V12 自動校正會取樣現場雜訊並建議安全門檻。一鍵啟用與負載節省儀表板位於系統頁。',
      'active 適合大致靜態的 ROI，例如指針錶、水電表、液位計、七段或數位面板、燈號、顏色，以及不常變動的閥門或開關位置。',
      '時間相依膠囊不要進入 active 閘控。輸送帶卡料比較連續畫面；地面洩漏學習背景並監看新區域；移動產線上的有無物件與計數也依賴時間變化。這些膠囊請維持一般辨識，或只在 shadow 評估。指針與類比儀表在啟用閘控時預設 shadow。',
      '以 GET/PUT /api/v2/bseq/settings 讀寫設定，以 GET /api/v2/bseq/metrics 查看指標，並可用對應的 /bseq 路由覆寫單一攝影機或膠囊。可選的 BSEQ_DOWNSCALE 濾鏡，或 method 為 bilinear、area、bseq 的 DOWNSCALE，用於必須縮小的 ROI。Linux 4 核 Go 基準測試：靜態畫面閘門 536 µs → 125 µs，記憶體約少 50%；同一畫面 4 ROI 由序列 166 µs 降至並行 103 µs。本文不描述演算法內部。',
    ],
    bullets: ['每台新攝影機先用 shadow。', '輸送帶、洩漏或其他依時間變化的檢查不要開 active。', '切到 active 後重新確認 CPU 負載與讀值新鮮度。'],
  },
  {
    id: 'cluster-witness',
    category: 'cluster',
    title: '叢集、見證者與故障接手實務',
    summary: '三個投票者、權重，以及安全的輸出行為。',
    paragraphs: [
      '若需要自動接手，請使用 3 台主機，或 2 台主機加見證者。見證者只投票，不執行攝影機，也不需要授權。只有 2 台且沒有見證者時，必須確認對方離線後才能手動切換。',
      '權重範圍 0～1000。故障時由仍在線且權重最高的主機接手。原主機穩定一段時間（預設 120 秒）後自動交回。',
      '資料庫、MQTT、Webhook、檔案等資料類輸出會由接手主機補送，並以事件 ID 去重。PLC／動作類輸出在故障接手後不補送。當機瞬間最後約 1 秒資料可能遺失或重送一次，接收端請以事件 ID 去除重複。',
    ],
    bullets: [
      '8490/TCP 只在叢集主機之間開放。',
      '加入金鑰等同叢集密碼。',
      '主機顯示失聯（隔離）時，表示聯絡不到多數主機，只執行自己的基本路數。',
      '請保持多數投票者在線；失去多數時全部主機停止輸出。',
    ],
  },
  {
    id: 'service-keys',
    category: 'integrate',
    title: '給 MES 與看板的服務 API 金鑰',
    summary: '為 /api/v2 核發角色 ksv_ 金鑰，並與 ksk_ 對外金鑰分開。',
    paragraphs: [
      '每個整合系統各建一把服務金鑰。依該系統所需的最低權限選擇 viewer、operator、engineer 或 admin；短期整合可設定到期時間。管理員可在系統管理畫面，或以 GET/POST /api/v2/service-keys 與 DELETE /api/v2/service-keys/{id} 管理。',
      'ksv_ 金鑰呼叫 /api/v2。ksk_ 金鑰只用於需授權的唯讀 /api/public/v1 模組。請以 Authorization: Bearer ksv_... 或 X-API-Key: ksv_... 傳送。產品只保存 SHA-256 雜湊。完整金鑰只顯示一次，之後無法再取出。',
    ],
    bullets: [
      '筆電、工單或儲存庫可能外洩時，立即撤銷金鑰。',
      '不要讓 MES、看板與 VMS 共用同一把 admin 金鑰。',
      '區域網路呼叫仍需要 --listen 與防火牆規則；金鑰本身不會開放主機。',
    ],
    commands: [
      {
        label: '請求範例',
        code: 'curl -H "Authorization: Bearer ksv_..." http://127.0.0.1:8480/api/v2/cameras',
      },
    ],
  },
  {
    id: 'users-session',
    category: 'integrate',
    title: '使用者帳號與工作階段自動延長',
    summary: '至少保留一位啟用中的管理員，並讓畫面延長 12 小時工作階段。',
    paragraphs: [
      '管理員可在系統管理新增使用者、變更角色、停用帳號、重設密碼或刪除帳號。相同操作也可使用 GET/POST /api/v2/users、PUT /api/v2/users/{id}、POST /api/v2/users/{id}/password、DELETE /api/v2/users/{id}。密碼雜湊不會回傳。',
      '最後一位啟用中的管理員不可停用、降級或刪除，避免主機把自己鎖在外面。管理員也不能刪除自己的帳號。重設密碼後，該使用者的其他工作階段會被登出。',
      '瀏覽器工作階段有效 12 小時。操作人員仍在操作時，畫面會呼叫 GET /api/v2/auth/session 與 POST /api/v2/auth/refresh，避免長班在 12 小時整點被切斷。閒置工作階段仍會到期。',
    ],
    bullets: [
      '停用或刪除第一位管理員前，先保留第二個管理員帳號。',
      '密碼至少 10 個字元，且不可包含使用者名稱。',
    ],
  },
  {
    id: 'https-tls',
    category: 'integrate',
    title: '廠區網路的可選 HTTPS',
    summary: '預設維持 HTTP，或以憑證或本機自簽憑證啟用 TLS 1.2 以上。',
    paragraphs: [
      '為了相容既有安裝，純 HTTP 仍是預設。對 keisokud 或 KeisokuAI 啟動器使用 -tls-cert 與 -tls-key、TLS_CERT_FILE 與 TLS_KEY_FILE，或 --tls-self-signed 即可啟用 HTTPS。憑證模式與自簽模式不能同時使用。',
      'HTTPS 強制 TLS 1.2 以上。go2rtc 仍只聽 127.0.0.1。啟用後請以 https:// 開啟畫面。自簽憑證適合實驗室或封閉網路，直到用戶端信任該憑證。',
    ],
    bullets: [
      '即使已啟用 TLS，區域網路監聽仍請以防火牆限制。',
      '私鑰請與其他機密資料同樣保管。',
    ],
    commands: [
      {
        label: '以憑證檔啟用 TLS',
        code: 'keisokud -listen 0.0.0.0:8480 -tls-cert /etc/keisoku/site.crt -tls-key /etc/keisoku/site.key',
      },
    ],
  },
  {
    id: 'webhook-events',
    category: 'integrate',
    title: 'Webhook HMAC 與事件增量輪詢',
    summary: '驗證已簽章的 Webhook，並以 since、after、nextAfter 分頁讀取對外事件。',
    paragraphs: [
      'Webhook 輸出若接收端已使用 Bearer，可繼續沿用，並可選擇設定 hmacSecret。已簽章請求會帶 X-Keisoku-Timestamp、X-Keisoku-Signature，以及 User-Agent: Keisoku/11。請對 timestamp + "." + body 重算 HMAC，不符即拒絕。',
      '對外 GET /api/public/v1/events?since= 在 SQL 過濾，並依時間分頁。一頁已滿時讀取 nextAfter，下一頁帶 after=。這樣增量輪詢才不會漏掉超過 1000 筆的事件。對外輪詢仍使用 ksk_ 金鑰。',
    ],
    commands: [
      {
        label: '下一頁事件',
        code: 'GET /api/public/v1/events?since=<start>&after=<nextAfter>&limit=200\nAuthorization: Bearer ksk_...',
      },
    ],
  },
  {
    id: 'module-console',
    category: 'integrate',
    title: '模組控制台與膠囊生命週期',
    summary: '暫停、恢復或重載非關鍵膠囊，不必停止取像。',
    paragraphs: [
      'KeisokuAI V12 由監督器執行 22 顆即時模組膠囊。開啟「系統」→「模組控制台」，可用繁體中文、English 或日本語查看健康、相依、暫停狀態與遙測。',
      '非關鍵膠囊可暫停、恢復或重載，攝影機取像與推論繼續執行。store、HTTP、license 維持受保護。畫面膠囊失敗時只顯示重試卡，不會讓整個主控台空白。',
    ],
    bullets: [
      'viewer 可讀 GET /api/v2/system/capsules。工程師可重載。管理員可暫停或恢復允許的膠囊。',
      '暫停輸出時攝影機繼續執行，新事件進入離線緩衝。',
    ],
  },
  {
    id: 'single-port',
    category: 'integrate',
    title: '單一埠廠區存取',
    summary: '操作畫面、API、事件與即時影像只需開放 1 個 TCP 埠。',
    paragraphs: [
      '工廠防火牆只需 1 個 TCP 埠，通常為 8480。操作畫面、/api/v2、/api/public/v1、即時事件與同源影像共用該埠。即時影像走 /api/v2/stream/{cameraId}，並依序使用 WebSocket MSE、fMP4、MJPEG。',
      '內部 go2rtc 只聽 127.0.0.1。瀏覽器不會直接連它。「授權／系統狀態」會顯示單一埠模式、監聽埠、TLS，以及只綁本機的轉流。',
    ],
    bullets: [
      '單一埠模式請把專用對外 API 監聽位址留空。',
      '叢集主機之間仍需 8490/TCP。',
    ],
  },
  {
    id: 'quick-setup',
    category: 'camera',
    title: '平舖磚與三步快速設定',
    summary: '一眼看完整條線，再用三步完成第一個 ROI。',
    paragraphs: [
      '監控看板是攝影機平舖格，顯示即時讀值、OK／NG、異常熱圖標記與 BSeq 負載節省比例。點磚塊會打開右側設定抽屜。',
      '快速設定共三步：選擇攝影機、框選 ROI 並挑選範本、執行即時試讀。範本為壓力錶、溫控數位錶、三色燈、液位、產線異常。',
    ],
  },
  {
    id: 'anomaly-golden',
    category: 'capsule',
    title: 'ANOMALY 黃金樣品檢查',
    summary: '以正常樣品訓練，確認誤報後再學習。',
    paragraphs: [
      '收集 5～30 張正常 ROI 並訓練。沒有模型檔時使用 bseq-patch。把 anomaly_backbone 放到 models/ 後改用 OpenVINO 特徵骨幹；載入失敗會自動退回。',
      '已驗證的 12 張合成樣品基準：訓練 121 ms、推論 1.9–2.8 ms，油污／異物／缺件／偏移 64/64＝100%。確認誤報的 NG 後，使用「標記為正常並再學習」。鏡頭或光線輕微變動時可開啟微晃與光影補償。趨勢檢查會監看突然漂移、數值卡住與異常抖動。',
    ],
    commands: [
      {
        label: '標記為正常並再學習',
        code: 'POST /api/v2/capsules/<capsuleId>/anomaly/feedback/normal',
      },
    ],
  },
  {
    id: 'nano-deploy',
    category: 'troubleshoot',
    title: 'Nano Windows 11 與 Linux 套件',
    summary: '離線自帶執行環境、環境檢查與 Linux 封裝。',
    paragraphs: [
      'Windows 安裝程式為 12.0.0，預設安裝到 C:\\KeisokuAIV12。安裝過程離線，並已內含 VC++ 執行期。攝影機列舉使用 SetupAPI。官方 Nano Windows 11 DLL 稽核為 0 缺少、0 禁止。',
      '上線前請執行 keisokud --check-env。Linux 提供 .deb 與 .tar.gz。Nano Windows 11 的 USB 取像需要 Media Feature Pack；RTSP、HTTP 與影片檔不需要。',
    ],
    commands: [
      { label: '環境檢查', code: 'runtime\\keisokud.exe --check-env --json' },
    ],
  },
  {
    id: 'troubleshoot-faq',
    category: 'troubleshoot',
    title: '疑難排解 FAQ',
    summary: '啟動、攝影機、授權、輸出與更新的常見檢查。',
    paragraphs: [
      '視窗沒出現時，確認資料夾完整（含 runtime），並查看 data\\logs\\engine.log。Nano Windows 11 若沒有瀏覽器，引擎會繼續執行並顯示 http://127.0.0.1:8480。請執行 keisokud --check-env，並查看 data\\logs\\check-env.txt。8480 埠被占用時，結束占用程式，或以 --listen 127.0.0.1:<其他埠> 啟動。',
      '試用版無法新增第 5 路攝影機。顯示「試用已停止」代表試用到期或時鐘被往回調。授權 ID 以 K11- 開頭。V10 授權不能啟用 KeisokuAI V12。',
      '輸出失敗或佇列持續增加時，按「測試」並檢查網路、位址、帳密與對方系統。加入叢集失敗時，檢查位址、連接埠、加入金鑰、cluster_ha、同一客戶與站點，以及主機上限。',
    ],
    bullets: [
      '系統紀錄：data\\logs\\engine.log。USB 問題：data\\logs\\go2rtc.log。',
      '洽詢支援時請提供版本、硬體 ID、發生時間、步驟、截圖與 engine.log。',
      '請勿傳送授權檔、密碼或 data 資料夾的其他內容。',
    ],
  },
]

const wikiJa: WikiArticle[] = [
  {
    id: 'rtsp-onvif-usb',
    category: 'camera',
    title: 'RTSP、ONVIF、USB の設定',
    summary: 'カプセルを調整する前に、安定した映像を確保します。',
    paragraphs: [
      'RTSP を追加する前に、メディアプレーヤーで URL が再生できるか確認します。認証情報は入力欄に入れます。CPU 負荷が高い場合はサブストリームを使うか、メーター読取の取得 FPS を 1～5 に下げます。',
      'ONVIF の同一セグメント検索はマルチキャストを使うため、通常ルーターは転送しません。別セグメントは最大 1024 アドレスの範囲スキャンを使います。範囲スキャンは 80、8000、8080、8899 番を調べます。',
      'USB カメラには OS のカメラ権限が必要です。Linux では実行ユーザーを video グループに入れます。内部 go2rtc は 127.0.0.1 のみで待ち受けるため、工場ファイアウォールに映像用の追加ポートは不要です。Nano Windows 11 の USB 取得には Media Feature Pack が必要で、RTSP とファイルソースはそのまま使えます。',
    ],
    bullets: ['IP カメラは有線 LAN を優先します。', '露出、ホワイトバランス、ピントを固定します。', '設定できる場合、GOP はフレームレートの 1～2 倍が目安です。'],
  },
  {
    id: 'lighting-roi',
    category: 'camera',
    title: '照明、反射、ROI サイズ',
    summary: '現場の誤差はカプセル名より映像に起因することが多いです。',
    paragraphs: [
      '均一で安定した照明を使い、直射日光やちらつく光源を避けます。表示灯と色ではホワイトバランスを固定します。ガラスやアクリルではカメラを 10～20° ずらすか、偏光フィルターやフードを使います。',
      'ROI は対象だけを囲みます。透視の傾きが約 10% を超えると、記録紙、液面、7セグの精度が落ち始めます。正対できない場合は射影補正フィルターを追加します。',
    ],
    bullets: [
      'メーター直径 200 px 以上。多連メーターの各小メーターは 80 px 以上。',
      '数字の高さ 30 px 以上。文字の高さ 25 px 以上。',
      '計数対象の直径 10 px 以上。錠剤や竹串は背面照明が有効です。',
      'ストリームまたは JPEG 品質は 50 以上にします。',
    ],
  },
  {
    id: 'capsule-choice',
    category: 'capsule',
    title: 'カプセルの選び方',
    summary: '対象物に合わせてカプセルを選び、ROI をきつくします。',
    paragraphs: [
      '7セグ LED／LCD には 7セグ表示、一般書体にはデジタル OCR、ラベルには文字 OCR、コードにはバーコードを使います。アナログメーターは校正してから使います。',
      'フル版カプセルには LED 列、ランプマトリクス、追加のスイッチ、バルブ位置、カウント、有無、コンベア詰まり、液体漏れがあります。テスト試用版ではこれらのフル版カプセルは表示されません。V12 には、油汚れ、異物、欠品、ずれ向けの ANOMALY 良品見本カプセルもあります。',
    ],
    bullets: [
      '表示灯、スイッチ、バルブは 1 対象につき 1 ROI にします。',
      'カウント前に対象を広げ、コントラストのあるトレーを使います。',
      'コンベア詰まりは取得 FPS 2 以上を推奨し、人が歩く場所を ROI に入れません。',
      '液体漏れは起動時に床がきれいである必要があります。',
    ],
  },
  {
    id: 'accuracy-tuning',
    category: 'capsule',
    title: '精度調整チェックリスト',
    summary: '映像、読取値、ルールの順に安定させます。',
    paragraphs: [
      'OCR や 7セグが誤読する場合は、数字だけを囲み、許可文字と期待桁数または固定小数を設定し、射影、拡大、CLAHE、シャープを追加します。その後、出力の安定化を「安定」にします。',
      'メーターが合わない場合は、中心を正確に指定して再校正し、反時計回りの増加、指針色、走査半径を確認します。正対できない場合は多点校正を使います。',
      '読取値がふらつく場合は安定化、最大変化率、ルールの継続時間を使います。リミットは色だけを変え、通知はルールで送ります。',
    ],
  },
  {
    id: 'bseq-deploy',
    category: 'bseq',
    title: 'BSeq ゲーティング導入ガイド',
    summary: 'shadow、active、時間依存カプセルの製品レベル案内。',
    paragraphs: [
      'Powered by BSeq™ from BreathFocus™。ROI 静止画のスマートゲーティングは、シーンが静止しているときの CPU 負荷を下げます。設定はグローバル、カメラ、カプセルの 3 層です。既定モードは off です。まず shadow を使います。ゲーティング判断を記録するだけで、本番の推論は変えません。そのカメラで shadow の結果が安全だと確認してから active に切り替えます。V12 の自動校正は現場ノイズを採取し、安全なしきい値を提案します。ワンクリック有効化と負荷節約ダッシュボードはシステム画面にあります。',
      'active は、指針メーター、多連メーター、液面計、7セグやデジタル表示、表示灯、色判定、変化の少ないバルブやスイッチなど、ほぼ静止した ROI に向きます。',
      '時間依存カプセルは active ゲーティングの対象外にします。コンベア詰まりは連続フレームを比較します。液体漏れは背景を学習して新しい領域を見ます。動くライン上の有無検知やカウントも時間変化に依存します。これらは通常認識のままにするか、shadow だけで評価します。指針・アナログメーターはゲーティング有効時に shadow が既定です。',
      '設定の読み書きは GET/PUT /api/v2/bseq/settings、指標は GET /api/v2/bseq/metrics、カメラまたはカプセルの上書きは対応する /bseq ルートです。任意の BSEQ_DOWNSCALE フィルター、または bilinear、area、bseq を指定した DOWNSCALE は、ROI を縮小する必要がある場合の製品オプションです。Linux 4 コア Go ベンチマーク：静止画ゲート 536 µs → 125 µs、メモリー約 50% 減。同一フレーム 4 ROI は直列 166 µs から並列 103 µs。この記事はアルゴリズム内部を説明しません。',
    ],
    bullets: ['新しいカメラはまず shadow で始めます。', 'コンベア、漏れ、その他の時間変化チェックでは active を有効にしません。', 'active に切り替えたあと、CPU 負荷と読取の鮮度を再確認します。'],
  },
  {
    id: 'cluster-witness',
    category: 'cluster',
    title: 'クラスター、ウィットネス、フェイルオーバーの実務',
    summary: '投票者 3 つ、重み、安全な出力動作。',
    paragraphs: [
      '自動フェイルオーバーが必要なら、ホスト 3 台、またはホスト 2 台＋ウィットネスを使います。ウィットネスは投票だけで、カメラは実行せず、ライセンスも不要です。ホスト 2 台でウィットネスがない場合は、相手がオフラインだと確認してから手動切り替えします。',
      '重みは 0～1000 です。障害時はオンラインで重みが最大のホストがカメラを引き継ぎます。元のホストが安定すると（既定 120 秒）、カメラは自動で戻ります。',
      'データベース、MQTT、Webhook、ファイルなどのデータ系出力は引き継ぎホストが再送し、イベント ID で重複を除きます。PLC／動作系出力はフェイルオーバー後に再送しません。クラッシュ時の最後の約 1 秒は失われるか 1 回重複することがあるため、受信側でイベント ID により重複を除いてください。',
    ],
    bullets: [
      '8490/TCP はクラスターホスト間だけで開放します。',
      '参加キーはクラスターのパスワードとして扱います。',
      'ホストが孤立と表示される場合、過半数と連絡できず、自身の基本台数だけを実行します。',
      '投票者の過半数をオンラインに保ちます。過半数を失うと全ホストが出力を停止します。',
    ],
  },
  {
    id: 'service-keys',
    category: 'integrate',
    title: 'MES とダッシュボード向けサービス API キー',
    summary: '/api/v2 用のロール付き ksv_ キーを発行し、ksk_ 公開キーとは分けます。',
    paragraphs: [
      '連携システムごとにサービスキーを 1 つ作ります。そのシステムに必要な最小権限として viewer、operator、engineer、admin を選び、一時的な連携なら有効期限を付けます。管理者はシステム画面、または GET/POST /api/v2/service-keys と DELETE /api/v2/service-keys/{id} で管理します。',
      'ksv_ キーは /api/v2 を呼びます。ksk_ キーはライセンスが必要な読み取り専用 /api/public/v1 専用です。サービスキーは Authorization: Bearer ksv_... または X-API-Key: ksv_... で送ります。製品は SHA-256 ハッシュだけを保存します。完全なキーは一度だけ表示され、あとから取り出せません。',
    ],
    bullets: [
      'ノート PC、チケット、リポジトリに漏れた可能性があるキーはすぐに失効します。',
      'MES、ダッシュボード、VMS で 1 つの admin キーを共用しません。',
      'LAN からの呼び出しには引き続き --listen とファイアウォール規則が必要です。キーだけではホストは開きません。',
    ],
    commands: [
      {
        label: 'リクエスト例',
        code: 'curl -H "Authorization: Bearer ksv_..." http://127.0.0.1:8480/api/v2/cameras',
      },
    ],
  },
  {
    id: 'users-session',
    category: 'integrate',
    title: 'ユーザーアカウントとセッション自動延長',
    summary: '有効な管理者を少なくとも 1 人残し、画面が 12 時間セッションを延長します。',
    paragraphs: [
      '管理者はシステム画面でユーザー追加、ロール変更、無効化、パスワード再設定、削除ができます。同じ操作は GET/POST /api/v2/users、PUT /api/v2/users/{id}、POST /api/v2/users/{id}/password、DELETE /api/v2/users/{id} でも行えます。パスワードハッシュは返りません。',
      '最後の有効な管理者は無効化、降格、削除できないため、ホストが自分を締め出すことはありません。管理者は自分のアカウントも削除できません。パスワード再設定後、そのユーザーの他セッションはログアウトされます。',
      'ブラウザーセッションは 12 時間有効です。操作員が操作を続けているあいだ、画面は GET /api/v2/auth/session と POST /api/v2/auth/refresh を呼び、長いシフトが 12 時間ちょうどで切れないようにします。操作のないセッションは期限切れになります。',
    ],
    bullets: [
      '最初の管理者を無効化または削除する前に、2 人目の管理者を残します。',
      'パスワードは 10 文字以上で、ユーザー名を含めないでください。',
    ],
  },
  {
    id: 'https-tls',
    category: 'integrate',
    title: '工場ネットワークでの任意 HTTPS',
    summary: '既定は HTTP のまま、証明書またはローカル自己署名で TLS 1.2 以上を有効化します。',
    paragraphs: [
      '既存導入との互換のため、平文 HTTP が既定です。keisokud または KeisokuAI ランチャーで -tls-cert と -tls-key、TLS_CERT_FILE と TLS_KEY_FILE、または --tls-self-signed を使うと HTTPS を有効にできます。証明書モードと自己署名モードは併用できません。',
      'HTTPS は TLS 1.2 以上を強制します。go2rtc は引き続き 127.0.0.1 だけで待ち受けます。有効化後は https:// で画面を開きます。自己署名証明書は、クライアントが信頼するまでラボや閉域網向けです。',
    ],
    bullets: [
      'TLS を有効にしても、LAN 待受はファイアウォールで制限します。',
      '秘密鍵は他の機密情報と同じ注意で保管します。',
    ],
    commands: [
      {
        label: '証明書ファイルで TLS を有効化',
        code: 'keisokud -listen 0.0.0.0:8480 -tls-cert /etc/keisoku/site.crt -tls-key /etc/keisoku/site.key',
      },
    ],
  },
  {
    id: 'webhook-events',
    category: 'integrate',
    title: 'Webhook HMAC とイベントの増分ポーリング',
    summary: '署名付き Webhook を検証し、since、after、nextAfter で公開イベントをページングします。',
    paragraphs: [
      'Webhook 出力では、受信側がすでに Bearer を使うならそのまま残し、任意で hmacSecret を設定できます。署名付きリクエストには X-Keisoku-Timestamp、X-Keisoku-Signature、User-Agent: Keisoku/11 が付きます。timestamp + "." + body で HMAC を再計算し、不一致は拒否してください。',
      '公開 GET /api/public/v1/events?since= は SQL で絞り込み、時刻順にページを返します。ページが埋まったら nextAfter を読み、次ページに after= を付けます。これにより 1000 件を超えるイベントを落とさず増分ポーリングできます。公開ポーリングは引き続き ksk_ キーを使います。',
    ],
    commands: [
      {
        label: '次のイベントページ',
        code: 'GET /api/public/v1/events?since=<start>&after=<nextAfter>&limit=200\nAuthorization: Bearer ksk_...',
      },
    ],
  },
  {
    id: 'module-console',
    category: 'integrate',
    title: 'モジュールコンソールとカプセル寿命',
    summary: '取り込みを止めずに、重要でないカプセルを一時停止・再開・再読込します。',
    paragraphs: [
      'KeisokuAI V12 はスーパーバイザーの下でライブのモジュールカプセル 22 個を動かします。「システム」→「モジュールコンソール」で、繁体字中国語、English、日本語の健全性、依存、一時停止状態、テレメトリを確認できます。',
      '重要でないカプセルは、カメラ取り込みと推論を止めずに一時停止、再開、再読込できます。store、HTTP、license は保護されたままです。画面カプセルが失敗しても再試行カードだけが出て、コンソール全体は白くなりません。',
    ],
    bullets: [
      'viewer は GET /api/v2/system/capsules を読めます。エンジニアは再読込、管理者は許可されたカプセルの一時停止と再開ができます。',
      '出力を一時停止してもカメラは動き続け、新しいイベントはオフラインバッファへ入ります。',
    ],
  },
  {
    id: 'single-port',
    category: 'integrate',
    title: '単一ポートの工場アクセス',
    summary: '画面、API、イベント、ライブ映像のために TCP ポートを 1 つだけ開けます。',
    paragraphs: [
      '工場ファイアウォールは TCP ポートを 1 つ、通常は 8480 だけ開けば足ります。操作画面、/api/v2、/api/public/v1、リアルタイムイベント、同一オリジン映像がそのポートを共有します。ライブ映像は /api/v2/stream/{cameraId} を使い、WebSocket MSE、fMP4、MJPEG の順に切り替わります。',
      '内部 go2rtc は 127.0.0.1 のみで待ち受けます。ブラウザーは直接接続しません。「ライセンス／システム」に単一ポートモード、待受ポート、TLS、ローカルホスト限定の再配信バインドが表示されます。',
    ],
    bullets: [
      '単一ポートモードでは、公開 API の専用待受アドレスを空欄にします。',
      'クラスターホスト同士は引き続き 8490/TCP が必要です。',
    ],
  },
  {
    id: 'quick-setup',
    category: 'camera',
    title: 'フラットタイルと 3 ステップ簡易セットアップ',
    summary: 'ラインを一目で確認し、3 ステップで最初の ROI を仕上げます。',
    paragraphs: [
      '監視ボードはカメラのフラットグリッドで、ライブ読取値、OK／NG、異常ヒートマップ、BSeq 負荷節約率を表示します。タイルを押すと右から設定ドロワーが開きます。',
      '簡易セットアップは 3 ステップです。カメラを選び、ROI を囲んでテンプレートを選び、ライブの試し読みを実行します。テンプレートは圧力計、デジタル温度計、タワーライト、液面、ライン異常です。',
    ],
  },
  {
    id: 'anomaly-golden',
    category: 'capsule',
    title: 'ANOMALY 良品見本チェック',
    summary: '正常サンプルで学習し、誤報と確認したあと再学習します。',
    paragraphs: [
      '正常 ROI を 5～30 枚集めて学習します。モデルファイルがなければ bseq-patch を使います。models/ に anomaly_backbone を置くと OpenVINO 特徴バックボーンを使い、読み込めない場合は自動で戻ります。',
      '検証済みの 12 枚合成ベンチマーク：学習 121 ms、推論 1.9–2.8 ms、油汚れ／異物／欠品／ずれ 64/64＝100%。誤報の NG と確認したら「正常として再学習」を使います。カメラや照明が少し動く場合は微小揺れと照明補正を有効にします。トレンド検査は急なドリフト、値の固着、異常な振動を監視します。',
    ],
    commands: [
      {
        label: '正常として再学習',
        code: 'POST /api/v2/capsules/<capsuleId>/anomaly/feedback/normal',
      },
    ],
  },
  {
    id: 'nano-deploy',
    category: 'troubleshoot',
    title: 'Nano Windows 11 と Linux パッケージ',
    summary: 'オフラインの自己完結インストール、環境チェック、Linux 配布物。',
    paragraphs: [
      'Windows インストーラーは 12.0.0 で、既定のインストール先は C:\\KeisokuAIV12 です。セットアップはオフラインで、VC++ ランタイムを同梱します。カメラ列挙は SetupAPI を使います。公式 Nano Windows 11 DLL 監査は不足 0、禁止 0 です。',
      '稼働前に keisokud --check-env を実行します。Linux は .deb と .tar.gz です。Nano Windows 11 の USB 取得には Media Feature Pack が必要で、RTSP、HTTP、動画ファイルは不要です。',
    ],
    commands: [
      { label: '環境チェック', code: 'runtime\\keisokud.exe --check-env --json' },
    ],
  },
  {
    id: 'troubleshoot-faq',
    category: 'troubleshoot',
    title: 'トラブルシュート FAQ',
    summary: '起動、カメラ、ライセンス、出力、更新のよくある確認。',
    paragraphs: [
      'ウィンドウが開かない場合は、runtime を含むフォルダーが揃っているか確認し、data\\logs\\engine.log を見ます。ブラウザーのない Nano Windows 11 では、エンジンが動き続け http://127.0.0.1:8480 を表示します。keisokud --check-env を実行し、data\\logs\\check-env.txt を確認します。8480 番が使用中なら、そのプログラムを止めるか --listen 127.0.0.1:<別ポート> で起動します。',
      '試用版で 5 台目のカメラは追加できません。「試用停止」は試用終了または時計の巻き戻しです。ライセンス ID は K11- で始まります。V10 ライセンスでは KeisokuAI V12 を起動できません。',
      '出力の失敗やキューが増え続ける場合は「テスト」を押し、ネットワーク、アドレス、認証情報、受信側を確認します。クラスター参加に失敗する場合は、アドレス、ポート、参加キー、cluster_ha、同じ顧客とサイト、ホスト上限を確認します。',
    ],
    bullets: [
      'ログ：data\\logs\\engine.log。USB の問題：data\\logs\\go2rtc.log。',
      'サポートへはバージョン、ハードウェア ID、発生時刻、手順、スクリーンショット、engine.log を送ります。',
      'ライセンスファイル、パスワード、data フォルダーのその他の内容は送らないでください。',
    ],
  },
]

export const wikiArticles: Record<SiteLanguage, WikiArticle[]> = {
  'zh-TW': wikiZh,
  en: wikiEn,
  ja: wikiJa,
}
