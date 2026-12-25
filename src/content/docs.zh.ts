import type { DocChapter } from './types'

export const docsZh: DocChapter[] = [
  {
    id: 'quick-start',
    title: '快速開始',
    summary: '安裝、登入、新增攝影機、框選 ROI，並確認讀值。',
    sections: [
      {
        id: 'qs-overview',
        title: 'V11 能做什麼',
        paragraphs: [
          'KeisokuAI V11 從 RTSP、ONVIF、USB、圖片或影片讀取儀表、顯示器、標籤、燈號、開關與現場狀態。規則可結合外部數值判定 PASS／FAIL，再把結果送到 PLC、MQTT、REST、資料庫或 VMS。',
          '登入後先到首頁。功能分為監看作業、來源與分析、輸出整合、報表稽核、系統管理，兩次點擊內可到達。',
        ],
      },
      {
        id: 'qs-first',
        title: '第一次讀值',
        bullets: [
          '安裝後開啟 data\\initial_admin_password.txt，取得初始管理員密碼。',
          '以 admin 登入後立即變更密碼。變更後密碼檔會自動刪除。',
          '在「資料來源／輸入」新增 RTSP、USB、圖片、資料夾或影片，確認狀態為 running。',
          '在「工作區」框選緊密 ROI、加入膠囊並儲存，確認讀值、信心度與品質。',
          '若需要 PASS／FAIL 或寫入 PLC，請建立規則與輸出，並在正式使用前測試。',
        ],
        note: '本產品不是安全裝置。請勿把讀值或 PASS／FAIL 作為緊急停止或其他安全控制的唯一依據。',
      },
    ],
  },
  {
    id: 'install',
    title: 'Windows 與 Ubuntu 安裝',
    summary: '安裝程式、免安裝版、首次登入，以及以服務執行。',
    sections: [
      {
        id: 'install-win',
        title: 'Windows',
        paragraphs: [
          '以系統管理員執行 KeisokuAI_Setup.exe。V11 不會覆蓋 V10；兩者可並存，但請不要同時執行，因為預設都使用 8480 埠。',
          'AI 推論需要 Visual C++ 2015–2022 可轉散發套件（x64）。若要使用選用的 Intel GPU 推論，請更新 Intel 顯示驅動程式。Windows 11 內建桌面網頁執行階段；若沒有，請以 --browser 啟動。',
          '免安裝版：將 Windows\\KeisokuAI\\ 整個資料夾複製到本機磁碟後啟動。避免含空白的路徑，也不要放在網路磁碟。請一併複製 runtime\\ 與 models\\。',
        ],
      },
      {
        id: 'install-ubuntu',
        title: 'Ubuntu 24.04',
        commands: [
          { label: '安裝 .deb 套件', code: 'sudo apt install ./keisokuai_<version>_amd64.deb\nkeisokuai' },
          { label: 'USB 攝影機權限', code: 'sudo usermod -aG video $USER' },
        ],
        paragraphs: ['免安裝版：解壓縮 KeisokuAI-<version>-linux-x64.tar.gz，在資料夾內執行 ./keisokuai。加入 video 群組後請重新登入。'],
      },
      {
        id: 'install-service',
        title: '以服務執行',
        commands: [
          { label: 'Windows 服務', code: '.\\KeisokuAI.exe --install-service\n.\\KeisokuAI.exe --uninstall-service' },
          { label: '開放區域網路', code: '.\\KeisokuAI.exe --listen 0.0.0.0:8480\n.\\KeisokuAI.exe --install-service --listen 0.0.0.0:8480' },
          { label: 'Ubuntu systemd', code: 'sudo keisokuai --install-service\nsudo keisokuai --uninstall-service' },
        ],
        note: '產品預設只接受 127.0.0.1，並使用純 HTTP。若開放區域網路，請以防火牆限制來源 IP，不要直接暴露在網際網路上。可選 HTTPS 見「可選 HTTPS／TLS」。Ubuntu 以服務執行時資料在 /var/lib/keisokuai。產線螢幕可用 keisokuai --kiosk 全螢幕顯示。',
      },
    ],
  },
  {
    id: 'camera-roi',
    title: '攝影機與 ROI 設定',
    summary: 'RTSP、ONVIF、USB、檔案、擷取 FPS 與 ROI 框選。',
    sections: [
      {
        id: 'cam-sources',
        title: '新增來源',
        paragraphs: [
          '在「資料來源／輸入」選擇 RTSP、USB 攝影機、圖片、圖片資料夾或影片檔。狀態為 running 且幀數持續增加，即表示畫面正常。試用版最多 4 路，停用中的來源也計入。',
        ],
        bullets: [
          'RTSP：輸入串流網址，例如 rtsp://192.168.1.10:554/stream1。帳密請填在欄位，不要寫在網址中。',
          '擷取 FPS：儀表讀值通常 1～5 FPS 即足夠；越高 CPU 負載越大。',
          'ONVIF 搜尋可找出本機網段攝影機。其他網段請用掃描範圍，最多 1024 個位址。',
          'USB：接上攝影機後按「重新偵測」，並選擇裝置支援的解析度。',
          '圖片支援 jpg、png、bmp；影片支援 mp4、avi、mkv、mov。上傳檔存放在 data\\media\\，上限 4 GB。',
        ],
      },
      {
        id: 'cam-roi',
        title: '框選 ROI',
        bullets: [
          '在「工作區」選擇攝影機並切到「ROI 設定」，或按即時畫面的展開圖示。',
          '只框住要讀取的部分，並留少許邊界。',
          '範圍太大會降低精度與速度。鏡頭盡量正對目標，偏斜約 15° 以內。',
          '建議尺寸：指針錶直徑 200 像素以上、數字字高 30 像素以上、一維條碼最細線條 2 像素以上、QR Code 每格 3 像素以上。',
        ],
      },
    ],
  },
  {
    id: 'capsules',
    title: '辨識膠囊與穩定輸出',
    summary: '加入膠囊、校正指針錶，並避免讀值跳動。',
    sections: [
      {
        id: 'cap-add',
        title: '加入與調整膠囊',
        paragraphs: [
          '選取目標、選擇膠囊、調整參數後儲存。本版本參數名稱以中文顯示；說明書並列內部名稱，例如 decimals、allowlist。',
          '單針指針表必須先用「指針錶校正精靈」完成校正。刻度不等距時請用多點校正。',
        ],
        bullets: [
          '七段顯示器：除非特別需要 OCR，請維持 method = segments。LCD 請勾選 darkSegments。',
          '數位 OCR：白名單建議 0123456789.-；亮字暗底用 inverted，點陣字用 dot_matrix。',
          '文字 OCR：批號等單行標籤請勾選 singleLine。繁體標籤請改用繁體模型，並以現場標籤驗證。',
          '燈號與顏色：鎖定曝光與白平衡，再依實際亮／滅畫面設定 minValue。',
        ],
      },
      {
        id: 'cap-stable',
        title: '穩定輸出',
        table: {
          headers: ['模式', '適用'],
          rows: [
            ['關閉', '每張影像直接輸出'],
            ['靈敏', '只濾掉單張突跳；適合變化快的錶或輸送帶條碼'],
            ['平衡（預設）', '數值取 5 張中位數；文字／條碼需 5 張中 3 張一致；PASS／FAIL 需連續 3 張相同；暫時讀不到時保持 2 秒'],
            ['穩定', '溫度、壓力、液位、記錄紙等變化慢的對象'],
            ['自訂', '自行設定平滑、張數、死區、一致張數與保持秒數'],
          ],
        },
        note: '警戒／警報界限只改變儀表板顏色。需要通知或寫入 PLC 時，請另外建立規則。',
      },
    ],
  },
  {
    id: 'rules',
    title: '規則與警報',
    summary: 'PASS／FAIL 規則、持續時間、通知與警報處理。',
    sections: [
      {
        id: 'rule-create',
        title: '建立規則',
        bullets: [
          '在「分析引擎」新增「檢查」規則（條件成立＝合格）或「警報」規則（條件成立＝異常）。',
          '嚴重度可選資訊、警告、嚴重。',
          '條件可用條列式 AND／OR 或流程圖。運算子包含比較、介於、包含、正規式、改變時、超過 N 秒無讀值。',
          '以「持續（毫秒）才判定」忽略瞬間誤判。送出時機建議選「狀態改變時」。',
        ],
      },
      {
        id: 'rule-alarms',
        title: '警報',
        paragraphs: [
          '警報來源包括規則、攝影機離線超過設定時間（預設 2 分鐘），以及膠囊超過設定時間沒有讀值（預設 15 分鐘）。狀態依序為未確認、已確認、已結案。',
          '同一來源在結案前只保留一筆警報，再次發生只累加次數。短時間反覆發生會標為抖動並暫停通知。升級通知屬於授權模組，透過已設定的輸出送出。',
        ],
      },
    ],
  },
  {
    id: 'outputs',
    title: '輸出與整合',
    summary: '建立輸出、綁定讀值，並連接 PLC、MQTT、REST 與 VMS。',
    sections: [
      {
        id: 'out-create',
        title: '建立並測試輸出',
        bullets: [
          '在「輸出」新增類型與名稱、填寫參數、儲存後按「測試」。',
          '綁定讀值來源，選擇數值變化或每筆讀值。判定結果請在分析引擎的規則中設定。',
          '查看送出／失敗／佇列筆數。已儲存的密碼欄位會顯示 ***。',
        ],
      },
      {
        id: 'out-types',
        title: '輸出類型',
        table: {
          headers: ['類型', '用途'],
          rows: [
            ['Webhook（HTTP）', '以 POST 或 PUT 把 JSON 送到 HTTP 伺服器；可選 HMAC 簽章'],
            ['MQTT', '發布到 Broker；預設主題 keisoku/{cameraId}/{targetId}/{event}'],
            ['CSV／Excel', '寫入檔案；可加 UTF-8 BOM 以利試算表開啟'],
            ['SQL', 'SQL Server、MySQL 或 PostgreSQL'],
            ['Google 試算表', '以服務帳戶附加資料列'],
            ['Modbus TCP 伺服器', 'PLC／SCADA 讀取保持暫存器與線圈；預設 502 埠'],
            ['Milestone XProtect', 'Analytics Event 或 Generic Event'],
            ['Nx Witness', '舊版 Generic Event，或 REST API v4 事件與書籤'],
          ],
        },
        note: '請以允許的來源 IP／CIDR 限制 Modbus 用戶端。正式使用前請在實際網路測試外部連線。服務帳戶金鑰屬於機密資料。',
      },
      {
        id: 'out-webhook-hmac',
        title: 'Webhook HMAC 簽章',
        paragraphs: [
          'Webhook 輸出可保留既有 Bearer 權杖，並另外設定可選的 hmacSecret。設定後，每次請求會帶上 X-Keisoku-Timestamp（Unix 秒）與 X-Keisoku-Signature。簽章內容為 sha256= 加上以 hmacSecret 為金鑰、對 timestamp + "." + body 計算的 HMAC-SHA256 十六進位值。請求也會送出 User-Agent: Keisoku/11。',
          '接收端應拒絕缺少或不符的簽章，並拒絕與本機時間差距過大的時間戳。hmacSecret 留空則維持未簽章傳送。儲存後密鑰欄位顯示 ***。',
        ],
        commands: [
          {
            label: '已簽章的 Webhook 標頭',
            code: 'User-Agent: Keisoku/11\nAuthorization: Bearer <optional token>\nX-Keisoku-Timestamp: <unix seconds>\nX-Keisoku-Signature: sha256=<hex HMAC>',
          },
        ],
      },
    ],
  },
  {
    id: 'rest-api',
    title: 'REST API 概要',
    summary: '本機操作網址、服務金鑰、REST 推送，以及需授權的對外 API 模組。',
    sections: [
      {
        id: 'api-local',
        title: '本機介面',
        paragraphs: [
          '操作畫面預設位於 http://127.0.0.1:8480。啟用可選 HTTPS 後，請改用同一主機與連接埠的 https://。區域網路存取需要 --listen 0.0.0.0:8480 與防火牆規則。叢集主機使用 8490/TCP。',
        ],
      },
      {
        id: 'api-service-keys',
        title: '/api/v2 服務 API 金鑰',
        paragraphs: [
          '管理員可為呼叫 /api/v2 的 MES、看板與 VMS 整合端建立角色金鑰。金鑰以 ksv_ 開頭，角色與登入帳號相同：viewer、operator、engineer 或 admin。到期時間可選。',
          '這些金鑰與唯讀 /api/public/v1 金鑰不同，後者以 ksk_ 開頭。ksk_ 不能呼叫 /api/v2，ksv_ 也不能呼叫對外 API。',
          '請以 Authorization: Bearer ksv_... 或 X-API-Key: ksv_... 傳送。產品只保存 SHA-256 雜湊。完整金鑰只在建立時顯示一次，之後清單只顯示開頭碼。金鑰外洩時請立即撤銷。',
        ],
        bullets: [
          '可在「系統管理」→「服務 API 金鑰」管理，或使用 GET/POST /api/v2/service-keys 與 DELETE /api/v2/service-keys/{id}。',
          'POST 內容包含 label、role，以及可選的 description、expiresAt。201 回應只此一次包含 key。',
          'GET 回傳 id、label、role、prefix、時間與是否撤銷，不會回傳完整金鑰或雜湊。',
        ],
        commands: [
          {
            label: '以服務金鑰呼叫 /api/v2',
            code: 'curl -H "Authorization: Bearer ksv_..." http://127.0.0.1:8480/api/v2/cameras\ncurl -H "X-API-Key: ksv_..." http://127.0.0.1:8480/api/v2/cameras',
          },
        ],
        note: '請把 ksv_ 金鑰當成該角色的密碼。不要放進截圖、工單或原始碼。',
      },
      {
        id: 'api-users-session',
        title: '使用者管理與工作階段延長',
        paragraphs: [
          '管理員可在「系統管理」→「使用者帳號」管理帳號，或使用 GET/POST /api/v2/users、PUT /api/v2/users/{id}、POST /api/v2/users/{id}/password、DELETE /api/v2/users/{id}。清單不含密碼雜湊。',
          '最後一位啟用中的管理員不可停用、降級或刪除。管理員也不能刪除自己的帳號。重設密碼會登出該帳號的其他工作階段。',
          '登入工作階段有效 12 小時。GET /api/v2/auth/session 回報目前工作階段。POST /api/v2/auth/refresh 會輪替權杖並重新計算 12 小時。操作人員仍在操作時，畫面會自動延長，避免在 12 小時整點被登出。服務金鑰不能延長瀏覽器工作階段。',
        ],
      },
      {
        id: 'api-ingest',
        title: '外部數值的 REST 推送',
        paragraphs: [
          '登錄 REST 推送外部數值，將 ingestToken 改成不易猜測的字串，再由其他系統送值。ID 顯示在外部數值清單。其他電腦送值前需先開放區域網路存取。',
        ],
        commands: [
          {
            label: '數值推送',
            code: 'POST /api/v2/external-ingest/<ID>\nX-Ingest-Token: <token>\nContent-Type: application/json\n\n{"valueNum": 72.5}',
          },
          {
            label: '文字推送',
            code: 'POST /api/v2/external-ingest/<ID>\nX-Ingest-Token: <token>\nContent-Type: application/json\n\n{"valueText": "LOT-A"}',
          },
        ],
      },
      {
        id: 'api-public',
        title: '對外 API 模組',
        paragraphs: [
          '對外 API 是個別授權模組（public_api），全部唯讀，並使用 ksk_ 金鑰。帳號與 API 權杖保存在各主機，叢集不會同步。',
          'GET /api/public/v1/events?since= 在 SQL 過濾，並依時間由舊到新回傳。limit 為 1–1000，預設 200。回傳滿一頁時會附 nextAfter。下一次請帶 after= 該值，增量輪詢才不會漏掉超過 1000 筆的事件。',
        ],
        commands: [
          {
            label: '輪詢對外事件',
            code: 'GET /api/public/v1/events?since=2026-12-25T00:00:00Z&limit=200\nAuthorization: Bearer ksk_...\n\nGET /api/public/v1/events?since=2026-12-25T00:00:00Z&after=<nextAfter>&limit=200\nAuthorization: Bearer ksk_...',
          },
        ],
      },
    ],
  },
  {
    id: 'https-tls',
    title: '可選 HTTPS／TLS',
    summary: '預設維持純 HTTP，或在啟動器與引擎啟用 TLS 1.2 以上。',
    sections: [
      {
        id: 'tls-default',
        title: '預設仍為 HTTP',
        paragraphs: [
          '純 HTTP 仍是預設，既有安裝不必改啟動方式。只有瀏覽器或整合端必須使用 TLS 時才啟用 HTTPS。啟用後請以 https:// 與相同監聽位址開啟畫面。',
        ],
      },
      {
        id: 'tls-enable',
        title: '啟用 HTTPS',
        paragraphs: [
          '對 keisokud 或 KeisokuAI 啟動器傳入 -tls-cert 與 -tls-key，或設定 TLS_CERT_FILE 與 TLS_KEY_FILE。本機自簽憑證請用 --tls-self-signed。自簽模式不可與憑證檔同時使用。提供檔案時憑證與私鑰都必須設定。',
          'HTTPS 強制 TLS 1.2 以上。go2rtc 仍只聽 127.0.0.1。啟動器對外提供 HTTPS 時，內部引擎仍走本機 HTTP。',
        ],
        commands: [
          {
            label: '憑證檔',
            code: '.\\KeisokuAI.exe --listen 0.0.0.0:8480 --tls-cert C:\\certs\\site.crt --tls-key C:\\certs\\site.key\nkeisokud -listen 0.0.0.0:8480 -tls-cert /etc/keisoku/site.crt -tls-key /etc/keisoku/site.key',
          },
          {
            label: '環境變數',
            code: 'TLS_CERT_FILE=/etc/keisoku/site.crt\nTLS_KEY_FILE=/etc/keisoku/site.key',
          },
          {
            label: '本機自簽憑證',
            code: '.\\KeisokuAI.exe --tls-self-signed\nkeisokud --tls-self-signed',
          },
        ],
        note: '自簽憑證適合實驗室或封閉網路。瀏覽器在信任該憑證前會顯示警告。私鑰不要放在共用資料夾，也不要附在支援單。',
      },
    ],
  },
  {
    id: 'bseq-gating',
    title: 'BSeq 閘控與縮小',
    summary: '產品層級的 off／shadow／active 閘控，以及可選縮小濾鏡。',
    sections: [
      {
        id: 'bseq-modes',
        title: '三種閘控模式',
        paragraphs: [
          'Powered by BSeq™ from BreathFocus™。ROI 靜態畫面智慧閘控可在場景靜止時降低 CPU 負載。設定分三層：全域、攝影機、膠囊。攝影機或膠囊欄位空白時沿用上層。預設模式為 off。',
        ],
        table: {
          headers: ['模式', '行為'],
          rows: [
            ['off（預設）', '每一張畫面都做一般辨識'],
            ['shadow', '只記錄閘控判斷，不改變正式推論'],
            ['active', 'ROI 維持靜止時略過重複運算；畫面恢復變化後恢復完整辨識'],
          ],
        },
        bullets: [
          '新攝影機先用 shadow，確認結果安全後再切到 active。',
          '輸送帶卡料、地面洩漏、計數、有無物件、LED 序列等時間相依膠囊不能使用 active。',
          '指針與類比儀表在啟用閘控時預設 shadow，以便先確認慢速漂移。',
        ],
      },
      {
        id: 'bseq-api',
        title: '設定、指標與覆寫',
        paragraphs: [
          '以 GET/PUT /api/v2/bseq/settings 讀寫全域設定。以 GET /api/v2/bseq/metrics 讀取即時閘控指標。單一攝影機用 GET/PUT /api/v2/cameras/{cameraId}/bseq 覆寫，單一膠囊用 GET/PUT /api/v2/capsules/{capsuleId}/bseq。系統、攝影機與膠囊畫面提供相同控制。',
        ],
      },
      {
        id: 'bseq-downscale',
        title: '可選縮小濾鏡',
        paragraphs: [
          'ROI 必須縮小時，可加入可選的 BSEQ_DOWNSCALE 濾鏡，或使用 DOWNSCALE 濾鏡並選擇 bilinear、area 或 bseq。預設為 bilinear。本頁只說明產品選項。',
        ],
        note: '本文件維持產品層級說明，不含演算法內部。',
      },
    ],
  },
  {
    id: 'cluster-update',
    title: '叢集／故障接手／不停機更新',
    summary: '點對點備援、見證者、輪流更新與安裝程式更新。',
    sections: [
      {
        id: 'ha-cluster',
        title: '叢集故障接手',
        bullets: [
          '在設定檔加入 "cluster": { "enabled": true }，或設定 KEISOKU_CLUSTER=1 後重新啟動。',
          '主機每秒互送心跳。約 12 秒無回應視為離線，接手通常在約 13 秒內完成。',
          '每一路攝影機同一時間只由一台主機執行。失去多數票的主機會停止輸出。',
          '自動接手需要 3 個投票者。只有 2 台且沒有見證者時，只能手動切換。',
          '每台主機需要自己的基本授權與 cluster_ha 模組。試用叢集最多 2 台，且不能加入正式叢集。',
          '主機之間需開放 8490/TCP。叢集不需要對外開放操作畫面的 8480 埠。',
        ],
      },
      {
        id: 'ha-update',
        title: '不停機更新',
        paragraphs: [
          '在「系統管理」→「軟體更新」上傳已簽章的 .kupd 更新包。未簽章、被修改、不同主版本或不同作業系統的更新包會被拒絕。新版自我檢查、暖機、接手後觀察 10 分鐘。最多保留 2 個舊版。',
          'USB 攝影機與只允許單一連線的攝影機，交接時會停止約 1～3 秒。若需要完全不中斷，請改用 RTSP／ONVIF。主程式（啟動器）只能用安裝程式更新。',
          '叢集中請先設定至少 10 個字元的更新核准密碼，再一台一台輪流更新。任何一台退回時，整個輪流更新會停止。',
        ],
      },
    ],
  },
  {
    id: 'license',
    title: '授權與 30 天試用',
    summary: '試用限制、硬體 ID、安裝授權、維護期限與移機。',
    sections: [
      {
        id: 'lic-trial',
        title: '30 天試用',
        table: {
          headers: ['項目', '試用版'],
          rows: [
            ['期間', '第一次啟動起 30 天'],
            ['功能', '全部功能'],
            ['攝影機', '最多 4 路，停用中的來源也計入'],
            ['延長', '每台電腦可延長一次 30 天'],
          ],
        },
        paragraphs: [
          '試用到期或偵測到時鐘被往回調整時，會顯示「試用已停止」並停止辨識。設定仍可檢視。重新安裝不會重設試用。已使用 V10 的電腦安裝 V11 時，會得到全新的 V11 試用。',
        ],
      },
      {
        id: 'lic-install',
        title: '安裝授權',
        bullets: [
          '開啟「系統管理」→「狀態與授權」，複製以 KH1- 開頭的硬體 ID。',
          '在「系統管理」→「管理員」安裝 .klic 授權檔，不需要重新啟動。',
          'V11 授權以 K11- 開頭，不能用在 V10；V10 授權也不能安裝到 V11。',
          '每份授權每年可免費移機一次。因故障維修而更換電腦不計入次數。',
          '永久授權含維護期限。訂閱授權到期後有 30 天寬限期。',
        ],
        note: '請勿公開授權檔，也不要把硬體 ID 與帳密或任何密碼一起外傳。',
      },
    ],
  },
]
