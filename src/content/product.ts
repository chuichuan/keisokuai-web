import type { SiteLanguage } from '../config/site'
import type { CapsuleCard, ModuleRow } from './types'

export const capsules: Record<SiteLanguage, CapsuleCard[]> = {
  'zh-TW': [
    { name: 'OCR 與文字', detail: '數位面板數字、多國語言文字標籤，可用預期內容比對格式。' },
    { name: '七段顯示器', detail: '以 segments 方式讀取 LED／LCD 七段數字，預設不需 AI 模型。' },
    { name: '類比／指針錶', detail: '單針指針表、台灣多環水電表、直線液位計與記錄紙。' },
    { name: '條碼／QR Code', detail: '一維條碼與 QR、Data Matrix 等二維碼，可核對預期內容。' },
    { name: '閥門與開關', detail: '手動閥門 OPEN／CLOSED／PARTIAL，以及旋鈕、撥桿、按鈕狀態。' },
    { name: '指示燈與 LED', detail: '亮滅、顏色、LED 序列與燈盤矩陣。' },
    { name: '有無物件', detail: '依 ROI 邊緣密度判斷 PRESENT／ABSENT。' },
    { name: '輸送帶卡料', detail: '判斷 FLOWING／SLOWING／JAMMED。' },
    { name: '地面洩漏', detail: '學習乾淨地面後偵測積水或油污，狀態為 NORMAL／SUSPECT／SPILL。' },
    { name: '計數', detail: '藥錠／小零件計數，以及竹籤、管材等端面支數。' },
    { name: 'ANOMALY 黃金樣品', detail: '以 5～30 張正常 ROI 學習，標出油污、異物、缺件與偏移。可一鍵標記為正常並再學習。' },
  ],
  en: [
    { name: 'OCR and text', detail: 'Digital panel numbers and multilingual labels, with optional expected-content checks.' },
    { name: 'Seven-segment displays', detail: 'Reads LED/LCD seven-segment digits with the segments method; no AI model by default.' },
    { name: 'Analog / dial gauges', detail: 'Round dials, multi-dial utility meters, linear level gauges, and chart recorders.' },
    { name: 'Barcodes / QR codes', detail: '1D barcodes and 2D codes such as QR and Data Matrix, with optional content checks.' },
    { name: 'Valves and switches', detail: 'Manual valve OPEN/CLOSED/PARTIAL, plus rotary, toggle, and push-button state.' },
    { name: 'Indicator lamps and LEDs', detail: 'On/off, color, LED sequences, and light-matrix panels.' },
    { name: 'Presence', detail: 'PRESENT/ABSENT from edge density inside the ROI.' },
    { name: 'Conveyor jam', detail: 'FLOWING / SLOWING / JAMMED from frame-to-frame change.' },
    { name: 'Liquid spill', detail: 'Learns a clean floor, then detects water or oil as NORMAL / SUSPECT / SPILL.' },
    { name: 'Counting', detail: 'Pill or small-part counts, and end-face counts for skewers, rods, or pipes.' },
    { name: 'ANOMALY golden sample', detail: 'Learns from 5–30 normal ROI samples and flags oil stain, foreign object, missing part, and shift. One-click Mark as Normal & Retrain.' },
  ],
  ja: [
    { name: 'OCR と文字', detail: 'デジタル表示の数値と多言語ラベル。期待する内容で書式を照合できます。' },
    { name: '7セグ表示', detail: 'LED／LCD の 7 セグメント数字を segments 方式で読み取ります。既定では AI モデル不要です。' },
    { name: 'アナログ／指針メーター', detail: '丸型指針メーター、多連指針メーター、液面計、記録計チャート。' },
    { name: 'バーコード／QR', detail: '1 次元バーコードと QR、Data Matrix などの 2 次元コード。内容照合もできます。' },
    { name: 'バルブとスイッチ', detail: '手動バルブの OPEN／CLOSED／PARTIAL、およびつまみ、トグル、押しボタン。' },
    { name: '表示灯と LED', detail: '点灯／消灯、色、LED 列、ランプマトリクス。' },
    { name: '有無検知', detail: 'ROI 内のエッジ密度から PRESENT／ABSENT を判定します。' },
    { name: 'コンベア詰まり', detail: 'FLOWING／SLOWING／JAMMED を判定します。' },
    { name: '液体漏れ', detail: 'きれいな床を学習したあと、水や油を NORMAL／SUSPECT／SPILL で検出します。' },
    { name: 'カウント', detail: '錠剤や小部品の個数、竹串や管材などの端面本数。' },
    { name: 'ANOMALY 良品見本', detail: '正常 ROI 5～30 枚で学習し、油汚れ、異物、欠品、ずれを示します。ワンクリックで正常として再学習できます。' },
  ],
}

export const outputs: Record<SiteLanguage, string[]> = {
  'zh-TW': [
    'Modbus TCP 伺服器：PLC／SCADA 以 FC3／FC1 讀取讀值與判定，產品本身不接受寫入。',
    'MQTT 發布，以及 MQTT 訂閱作為外部數值。',
    'Webhook（HTTP JSON）與 REST 推送外部數值。',
    'VMS 事件與書籤整合。',
    'CSV／Excel、SQL 資料庫、雲端試算表。',
    '離線緩衝：斷線時依輸出暫存，恢復後依原順序補送。',
  ],
  en: [
    'Modbus TCP server: PLC/SCADA reads values and results with FC3/FC1. The product does not accept writes.',
    'MQTT publish, plus MQTT subscribe as an external value.',
    'Webhook (HTTP JSON) and REST push for external values.',
    'VMS events and bookmarks.',
    'CSV/Excel, SQL databases, and cloud spreadsheets.',
    'Offline buffer: unsent data is stored per output and resent in order after reconnect.',
  ],
  ja: [
    'Modbus TCP サーバー：PLC／SCADA が FC3／FC1 で値と判定を読み取ります。本製品は書き込みを受け付けません。',
    'MQTT 配信と、外部値としての MQTT 購読。',
    'Webhook（HTTP JSON）と、外部値の REST プッシュ。',
    'VMS のイベントとブックマーク連携。',
    'CSV／Excel、SQL データベース、クラウドスプレッドシート。',
    'オフラインバッファ：切断中は出力ごとに保存し、復旧後に元の順序で再送します。',
  ],
}

export const operations: Record<SiteLanguage, { title: string; body: string }[]> = {
  'zh-TW': [
    { title: '多主機叢集與故障接手', body: '不需要中央伺服器。主機點對點互相接手攝影機與輸出。自動接手需要 3 個投票者：3 台主機，或 2 台主機加見證者。' },
    { title: '不停機線上更新', body: '新版在旁邊暖機、接手後觀察 10 分鐘；當機、無回應、攝影機恢復不足、輸出失敗或授權不被接受時自動退回舊版。' },
    { title: '多據點中央管理', body: '各據點以 HTTPS 只往外回報。中央可看連線健康、最新讀值、跨據點比較與警報，不會遠端改寫據點設定。' },
    { title: '授權指定介面語言', body: '授權檔可指定預設介面語言（繁中／English／日本語）。使用者仍可隨時自行切換。' },
  ],
  en: [
    { title: 'Multi-host cluster and failover', body: 'No central server. Hosts take over cameras and outputs peer to peer. Automatic failover needs 3 voters: 3 hosts, or 2 hosts plus a witness.' },
    { title: 'Zero-downtime online update', body: 'The new version warms up beside the running one, then is watched for 10 minutes. Crash, no response, camera recovery below 95%, abnormal output failures, or a rejected license trigger automatic rollback.' },
    { title: 'Central multi-site management', body: 'Sites report outbound over HTTPS only. The hub shows health, latest values, cross-site comparison, and alarms, and does not change site settings remotely.' },
    { title: 'License-set interface language', body: 'A license file can set the default UI language (Traditional Chinese / English / Japanese). Each user can still switch language at any time.' },
  ],
  ja: [
    { title: 'マルチホストクラスターとフェイルオーバー', body: '中央サーバーは不要です。ホスト同士がカメラと出力を引き継ぎます。自動フェイルオーバーには投票者が 3 つ必要です（ホスト 3 台、またはホスト 2 台＋ウィットネス）。' },
    { title: '無停止オンライン更新', body: '新バージョンを横で暖機し、引き継ぎ後 10 分間監視します。クラッシュ、無応答、カメラ復旧不足、出力失敗、ライセンス拒否のいずれかで自動的に旧バージョンへ戻します。' },
    { title: '複数拠点の集中管理', body: '拠点は HTTPS の外向き通信だけで報告します。中央は健全性、最新値、拠点間比較、アラームを表示し、拠点の設定を遠隔変更しません。' },
    { title: 'ライセンスによる表示言語', body: 'ライセンスファイルで既定の表示言語（繁体字中国語／English／日本語）を指定できます。各ユーザーはいつでも切り替えられます。' },
  ],
}

export const modules: Record<SiteLanguage, ModuleRow[]> = {
  'zh-TW': [
    { name: '通知輸出包', code: 'out_notify' },
    { name: 'IT／雲端應用輸出包', code: 'out_it' },
    { name: 'PLC／工業通訊輸出包', code: 'out_plc' },
    { name: '資料庫／雲端 IoT 輸出包', code: 'out_db_cloud' },
    { name: 'VMS 整合包', code: 'out_vms' },
    { name: 'RTSP 再串流', code: 'rtsp_restream' },
    { name: '對外 API', code: 'public_api' },
    { name: '綜合分析', code: 'analysis' },
    { name: '測試序列', code: 'test_sequence' },
    { name: '多據點中央管理', code: 'multisite_central' },
    { name: '自動報表', code: 'reports' },
    { name: '警報升級', code: 'alarm_escalation' },
    { name: '稽核匯出／驗證與電子簽章', code: 'audit_esign' },
    { name: '多機協作與故障接手', code: 'cluster_ha' },
  ],
  en: [
    { name: 'Notification outputs', code: 'out_notify' },
    { name: 'IT / SaaS outputs', code: 'out_it' },
    { name: 'PLC / industrial outputs', code: 'out_plc' },
    { name: 'Database / cloud IoT outputs', code: 'out_db_cloud' },
    { name: 'VMS integration', code: 'out_vms' },
    { name: 'RTSP restream', code: 'rtsp_restream' },
    { name: 'Public API', code: 'public_api' },
    { name: 'Analysis', code: 'analysis' },
    { name: 'Test sequences', code: 'test_sequence' },
    { name: 'Multi-site central (hub)', code: 'multisite_central' },
    { name: 'Automatic reports', code: 'reports' },
    { name: 'Alarm escalation', code: 'alarm_escalation' },
    { name: 'Audit export / verify and e-signature', code: 'audit_esign' },
    { name: 'Multi-host cluster and failover', code: 'cluster_ha' },
  ],
  ja: [
    { name: '通知出力パック', code: 'out_notify' },
    { name: 'IT／SaaS 出力パック', code: 'out_it' },
    { name: 'PLC／産業通信出力パック', code: 'out_plc' },
    { name: 'DB／クラウド IoT 出力パック', code: 'out_db_cloud' },
    { name: 'VMS 連携パック', code: 'out_vms' },
    { name: 'RTSP 再配信', code: 'rtsp_restream' },
    { name: '外部公開 API', code: 'public_api' },
    { name: '総合分析', code: 'analysis' },
    { name: 'テストシーケンス', code: 'test_sequence' },
    { name: '多拠点集中管理', code: 'multisite_central' },
    { name: '自動レポート', code: 'reports' },
    { name: 'アラームエスカレーション', code: 'alarm_escalation' },
    { name: '監査エクスポート／検証・電子署名', code: 'audit_esign' },
    { name: 'マルチホスト連携・フェイルオーバー', code: 'cluster_ha' },
  ],
}

export const editionRows: Record<SiteLanguage, { headers: string[]; rows: string[][] }> = {
  'zh-TW': {
    headers: ['項目', '試用版', '基本授權', '加購模組'],
    rows: [
      ['期間', '首次啟動起 30 天，可申請一次延長', '永久授權或訂閱授權', '依各模組授權'],
      ['功能', '全功能（所有膠囊、輸出與模組）', '讀值／膠囊、攝影機路數、規則、FILE_EXPORT、WEBHOOK', '通知、PLC、資料庫、VMS、叢集等'],
      ['攝影機', '最多 4 路', '依授權路數', '叢集可用共用通道池合計路數'],
      ['膠囊範圍', '正式試用含完整功能', '依授權清單', '完整版膠囊於測試試用版不顯示'],
    ],
  },
  en: {
    headers: ['Item', 'Trial', 'Base license', 'Add-on modules'],
    rows: [
      ['Term', '30 days from first start; one extension available', 'Perpetual or subscription', 'Per module license'],
      ['Features', 'All features (every capsule, output, and module)', 'Readings/capsules, camera channels, rules, FILE_EXPORT, WEBHOOK', 'Notify, PLC, database, VMS, cluster, and more'],
      ['Cameras', 'Up to 4 channels', 'Channel count from the license', 'A cluster can pool licensed channels'],
      ['Capsules', 'Official trial includes full features', 'As listed on the license', 'Full-only capsules are hidden in test / trial builds'],
    ],
  },
  ja: {
    headers: ['項目', '試用版', '基本ライセンス', '追加モジュール'],
    rows: [
      ['期間', '初回起動から 30 日。延長は 1 回', '永久ライセンスまたはサブスクリプション', 'モジュールごとのライセンス'],
      ['機能', '全機能（すべてのカプセル、出力、モジュール）', '読取／カプセル、カメラ台数、ルール、FILE_EXPORT、WEBHOOK', '通知、PLC、DB、VMS、クラスターなど'],
      ['カメラ', '最大 4 台', 'ライセンスの台数', 'クラスターでは共有チャンネルプールで合算可'],
      ['カプセル', '正式な試用は全機能', 'ライセンスの一覧による', 'フル版カプセルはテスト試用版に表示されない'],
    ],
  },
}
