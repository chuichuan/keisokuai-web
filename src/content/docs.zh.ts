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
        note: '產品預設只接受 127.0.0.1。若開放區域網路，請以防火牆限制來源 IP，不要直接暴露在網際網路上。Ubuntu 以服務執行時資料在 /var/lib/keisokuai。產線螢幕可用 keisokuai --kiosk 全螢幕顯示。',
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
            ['Webhook（HTTP）', '以 POST 或 PUT 把 JSON 送到 HTTP 伺服器'],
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
    ],
  },
  {
    id: 'rest-api',
    title: 'REST API 概要',
    summary: '本機操作網址、REST 推送，以及需授權的對外 API 模組。',
    sections: [
      {
        id: 'api-local',
        title: '本機介面',
        paragraphs: [
          '操作畫面預設位於 http://127.0.0.1:8480。區域網路存取需要 --listen 0.0.0.0:8480 與防火牆規則。叢集主機使用 8490/TCP。',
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
          '對外 API 是個別授權模組（public_api）。帳號與 API 權杖保存在各主機，叢集不會同步。本站不臆造未記載的端點；對外 API 的完整介面請以已授權產品文件為準。',
        ],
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
