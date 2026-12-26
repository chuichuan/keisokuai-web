import type { DocChapter } from './types'

export const docsEn: DocChapter[] = [
  {
    id: 'quick-start',
    title: 'Quick Start',
    summary: 'Install, sign in, add a camera, draw an ROI, and confirm a reading.',
    sections: [
      {
        id: 'qs-overview',
        title: 'What V12 does',
        paragraphs: [
          'KeisokuAI V12 (12.0.0) reads gauges, displays, labels, lamps, switches, golden-sample anomalies, and line conditions from RTSP, ONVIF, USB, image, or video sources. Rules can combine readings with external values to decide PASS or FAIL, then send results to PLC, MQTT, REST, databases, or VMS.',
          'After sign-in you land on the Flat Tile Dashboard. Top navigation has four tabs: Dashboard, Workspace, Alarms, and System. Advanced Settings stay collapsed until you need cluster or low-level options. Older page URLs still work.',
        ],
      },
      {
        id: 'qs-first',
        title: 'First reading in a few steps',
        bullets: [
          'Install the product and open data\\initial_admin_password.txt for the initial admin password.',
          'Sign in as admin, then change the password. The password file is deleted after the change.',
          'Use the 3-Step Quick Setup Wizard, or add an RTSP, USB, image, folder, or video source and confirm the status is running.',
          'Draw a tight ROI, pick a template or capsule, save, and check the reading, confidence, and quality. The Slide-Over Settings Drawer can edit a tile without leaving the Dashboard.',
          'If you need PASS/FAIL or a PLC write, create a rule and an output, then test the output before production use.',
        ],
        note: 'The product is not a safety device. Do not use readings or PASS/FAIL as the sole basis for emergency stops or other safety controls.',
      },
    ],
  },
  {
    id: 'install',
    title: 'Windows & Linux Installation',
    summary: 'V12 installer 12.0.0, Nano Windows 11, Linux packages, first sign-in, and running as a service.',
    sections: [
      {
        id: 'install-win',
        title: 'Windows 11 and Nano Windows 11',
        paragraphs: [
          'Run KeisokuAI_Setup.exe with an administrator account. The V12 installer version is 12.0.0 and the default folder is C:\\KeisokuAIV12. Setup stays offline. The package already includes the VC++ runtime DLLs, so the target PC does not download them.',
          'The same package is built for stripped Nano Windows 11 images. Camera lists use native SetupAPI enumeration. If no browser is registered, the launcher keeps the engine running and prints the local URL, for example http://127.0.0.1:8480. USB capture needs the optional Media Feature Pack; RTSP, HTTP, video files, recognition, and the API do not.',
          'Before go-live, run keisokud --check-env or KeisokuAI.exe --check-env. Add --json for a machine-readable report. Results are also written to data\\logs\\check-env.txt. Official Nano Windows 11 DLL audit reports 0 missing and 0 banned imports.',
          'Portable use: copy the whole release folder to a local disk and start the launcher. Paths may contain spaces, brackets, or non-ASCII characters. Copy runtime\\ and models\\ with the rest of the folder.',
        ],
        commands: [
          { label: 'Environment check', code: 'runtime\\keisokud.exe --check-env\nruntime\\keisokud.exe --check-env --json\nKeisokuAI.exe --check-env' },
        ],
      },
      {
        id: 'install-ubuntu',
        title: 'Linux packages',
        commands: [
          { label: 'Install the .deb package', code: 'sudo apt install ./keisokuai_<version>_amd64.deb\nkeisokuai' },
          { label: 'USB camera permission', code: 'sudo usermod -aG video $USER' },
        ],
        paragraphs: [
          'Linux ships a .deb package and a KeisokuAI-<version>-linux-x64.tar.gz archive. Extract the tarball and run ./keisokuai in the folder. Sign in again after adding the user to the video group.',
        ],
      },
      {
        id: 'install-service',
        title: 'Run as a service',
        commands: [
          { label: 'Windows service', code: '.\\KeisokuAI.exe --install-service\n.\\KeisokuAI.exe --uninstall-service' },
          { label: 'Allow LAN access', code: '.\\KeisokuAI.exe --listen 0.0.0.0:8480\n.\\KeisokuAI.exe --install-service --listen 0.0.0.0:8480' },
          { label: 'Linux systemd', code: 'sudo keisokuai --install-service\nsudo keisokuai --uninstall-service' },
        ],
        note: 'By default the product accepts only 127.0.0.1 and uses plain HTTP. If you open LAN access, restrict source IPs with the firewall and never expose the host directly to the internet. Optional HTTPS is described in Optional HTTPS / TLS. Linux service data lives in /var/lib/keisokuai. Use keisokuai --kiosk for a full-screen line display.',
      },
    ],
  },
  {
    id: 'v12-kernel',
    title: 'Modular Capsule Kernel',
    summary: '22 live module capsules, pause/resume/reload, UI isolation, and the Module Console.',
    sections: [
      {
        id: 'kernel-lifecycle',
        title: 'Independent module lifecycle',
        paragraphs: [
          'V12 starts the engine through a supervisor. Twenty-two live module capsules cover store, license, OCR, ingest, BSeq, inference, rules, outputs, cluster, API, HTTP, golden-sample anomaly, and the other runtime modules. Non-critical capsules can pause, resume, or reload without stopping camera ingest or inference. Core capsules such as store, HTTP, and license stay protected.',
          'Each UI capsule has its own error boundary. If one screen fails, the rest of the console keeps working and shows a retry card for that capsule only.',
        ],
        bullets: [
          'GET /api/v2/system/capsules and GET /api/v2/kernel/modules report health, dependencies, and telemetry after sign-in.',
          'Engineers can reload a capsule. Administrators can pause or resume capsules that allow it.',
          'Pausing outputs keeps camera ingest and inference running; new events wait in the offline buffer.',
        ],
      },
      {
        id: 'kernel-console',
        title: '3-language Module Console',
        paragraphs: [
          'Open System → Module Console to see live health, paused state, dependencies, recent transitions, and telemetry. The console is available in Traditional Chinese, English, and Japanese.',
        ],
      },
    ],
  },
  {
    id: 'single-port',
    title: 'Single-Port Unified Architecture',
    summary: 'One TCP port for the UI, APIs, events, and same-origin live video.',
    sections: [
      {
        id: 'port-one',
        title: 'One factory firewall port',
        paragraphs: [
          'Factory firewalls need only 1 TCP port open by default: the main service port, usually 8480. The Web UI, internal /api/v2 API, external /api/public/v1 API, real-time events, and same-origin live video all use that HTTP or HTTPS port.',
          'Live video is proxied on the same origin: WebSocket MSE first, then fMP4, then MJPEG. The browser never talks to go2rtc. Internal go2rtc stays strictly bound to 127.0.0.1.',
        ],
        table: {
          headers: ['Use', 'Path'],
          rows: [
            ['Operator UI', '/'],
            ['Signed-in management API', '/api/v2/*'],
            ['Read-only public API', '/api/public/v1/*'],
            ['Live readings', 'WebSocket /api/v2/live/ws'],
            ['Live video', '/api/v2/stream/{cameraId}/ws, /mp4, /mjpeg'],
          ],
        },
        note: 'A dedicated public API listen address can stay filled for older integrations. Leave it empty for single-port mode. Cluster hosts still open 8490/TCP between themselves.',
      },
    ],
  },
  {
    id: 'dashboard-setup',
    title: 'Flat Tile Dashboard & Quick Setup',
    summary: 'Glanceable camera tiles, a settings drawer, four-tab navigation, and a 3-step wizard.',
    sections: [
      {
        id: 'dash-tiles',
        title: 'Flat Tile Dashboard',
        paragraphs: [
          'The Dashboard shows every camera as a flat tile with the live picture, latest reading, OK/NG, anomaly heatmap badge, and BSeq load-savings %. Click a tile to open the Slide-Over Settings Drawer and edit without nested menus.',
        ],
      },
      {
        id: 'dash-wizard',
        title: '3-Step Quick Setup Wizard',
        bullets: [
          'Step 1: pick a camera, a detected USB camera, or an RTSP / video URL.',
          'Step 2: draw the ROI and choose one of five industrial templates: Pressure Gauge, Digital Temp Meter, Tower Light, Liquid Level, or Production Line Anomaly.',
          'Step 3: run a live test read. After setup you can start one-click BSeq noise calibration.',
        ],
      },
    ],
  },
  {
    id: 'anomaly-capsule',
    title: 'ANOMALY Golden-Sample Capsule',
    summary: 'Learn from normal samples, retrain after false alarms, and watch trend anomalies.',
    sections: [
      {
        id: 'anomaly-learn',
        title: 'Learn from normal samples',
        paragraphs: [
          'The ANOMALY vision capsule learns from 5–30 normal ROI samples. With no external model it uses the built-in zero-dependency bseq-patch engine. If models/anomaly_backbone.onnx or .xml is present, it upgrades to the OpenVINO feature backbone and falls back to bseq-patch if that model cannot load.',
          'Verified 12-sample synthetic benchmark: 121 ms training, 1.9–2.8 ms inference, and 64/64 = 100% on oil stain, foreign object, missing part, and shift. These figures are from that synthetic set, not a plant-wide accuracy claim.',
        ],
      },
      {
        id: 'anomaly-ops',
        title: 'Retrain, compensation, and trends',
        bullets: [
          'One-click Mark as Normal & Retrain adds a confirmed false NG frame and retrains immediately. API: POST /api/v2/capsules/{id}/anomaly/feedback/normal.',
          'ROI micro-shake and illumination adaptive compensation takes about 1.68 ms and reduces false alarms from small camera movement or lighting change.',
          'Time-series trend anomaly detection watches sudden drift, a frozen or stuck value, and abnormal oscillation.',
        ],
      },
    ],
  },
  {
    id: 'camera-roi',
    title: 'Camera & ROI Setup',
    summary: 'RTSP, ONVIF, USB, files, capture FPS, and ROI drawing.',
    sections: [
      {
        id: 'cam-sources',
        title: 'Add a source',
        paragraphs: [
          'Add an RTSP, USB camera, Image, Image folder, or Video file source from Quick Setup or Workspace. A source is running when its status is running and the frame count keeps rising. The trial allows 4 cameras; disabled sources still count.',
        ],
        bullets: [
          'RTSP: enter the stream URL such as rtsp://192.168.1.10:554/stream1. Put the username and password in the fields, not in the URL.',
          'Capture FPS: 1–5 FPS is usually enough for meter reading. Higher FPS raises CPU load.',
          'ONVIF search can find cameras on the local segment. Other segments need a scan range of at most 1024 addresses.',
          'USB: click Rescan after plugging in a camera. Choose a resolution the device supports.',
          'Images: jpg, png, bmp. Videos: mp4, avi, mkv, mov. Uploads are stored in data\\media\\ and can be up to 4 GB.',
        ],
      },
      {
        id: 'cam-roi',
        title: 'Draw an ROI',
        bullets: [
          'In Workspace choose the camera and switch to ROI setup, or use the expand icon on a live tile.',
          'Draw a rectangle or polygon around only the part you need to read, with a small margin.',
          'A ROI that is too large lowers accuracy and speed. Face the camera toward the target within about 15° when you can.',
          'Recommended size: dial diameter at least 200 px, digit height at least 30 px, 1D barcode module at least 2 px, QR cell at least 3 px.',
        ],
      },
    ],
  },
  {
    id: 'capsules',
    title: 'Vision Capsules & Stabilizer',
    summary: 'Add capsules, calibrate dials, and keep readings from flickering.',
    sections: [
      {
        id: 'cap-add',
        title: 'Add and tune a capsule',
        paragraphs: [
          'Select a target, choose a capsule, adjust parameters, and save. Parameter labels appear in Chinese in this release; the manual lists each internal name such as decimals or allowlist.',
          'Round dial gauges must be calibrated with the dial calibration wizard before use. Linear scales use the same three-point idea when the scale is not equally spaced; use multi-point calibration.',
        ],
        bullets: [
          'Seven-segment: keep method = segments unless you specifically need OCR. Check darkSegments for LCD.',
          'Digital OCR: allowlist 0123456789.- ; use inverted for light-on-dark text and dot_matrix for dot-matrix digits.',
          'Text OCR: enable singleLine for lot codes. For Traditional Chinese labels, use a Traditional Chinese model and verify on site.',
          'Lights and color: lock exposure and white balance, then set minValue from real on/off frames.',
          'ANOMALY golden-sample: collect 5–30 normal ROI images, train, then watch the 0–100 score, OK/NG verdict, and heatmap. Use Mark as Normal & Retrain after a confirmed false alarm.',
        ],
      },
      {
        id: 'cap-stable',
        title: 'Stable output',
        table: {
          headers: ['Mode', 'Use'],
          rows: [
            ['Off', 'Emit every frame as-is'],
            ['Sensitive', 'Drop only single-frame spikes; fast gauges or barcodes on a conveyor'],
            ['Balanced (default)', 'Median of 5 frames; text/barcode needs 3 of 5; PASS/FAIL needs 3 matching frames; hold last value 2 s if unread'],
            ['Stable', 'Slow values such as temperature, pressure, level, or chart paper'],
            ['Custom', 'Choose smoothing, window, deadband, agreement count, and hold time'],
          ],
        },
        note: 'Warning and alarm limits only change dashboard color. Create a rule if you need a notification or a PLC write.',
      },
    ],
  },
  {
    id: 'rules',
    title: 'Rules & Alerts',
    summary: 'PASS/FAIL rules, persistence, notifications, and alarm handling.',
    sections: [
      {
        id: 'rule-create',
        title: 'Create a rule',
        bullets: [
          'On Analysis, add a Check rule (condition true = PASS) or an Alarm rule (condition true = FAIL).',
          'Set severity to Info, Warning, or Critical.',
          'Build conditions with list AND/OR or a flow chart. Operators include compare, between, contains, regex, on change, and no reading for N seconds.',
          'Use Must persist (ms) to ignore brief misreads. Choose when to send: on change (recommended), on change plus value change while failed, or every reading.',
        ],
      },
      {
        id: 'rule-alarms',
        title: 'Alarms',
        paragraphs: [
          'Alarms come from rules, a camera offline longer than the configured time (default 2 minutes), or a capsule with no reading (default 15 minutes). Status moves from unacknowledged to acknowledged to resolved.',
          'The same source keeps one open alarm; repeats increase the count. Rapid repeats are marked as flapping and notifications pause. Escalation is a licensed module and sends through configured outputs.',
        ],
      },
    ],
  },
  {
    id: 'outputs',
    title: 'Outputs & Integrations',
    summary: 'Create outputs, bind readings, and connect PLC, MQTT, REST, and VMS.',
    sections: [
      {
        id: 'out-create',
        title: 'Create and test an output',
        bullets: [
          'On Outputs, add a type and name, fill parameters, save, then click Test.',
          'Bind a reading source and choose on value change or every reading. Send rule results from the Analysis page.',
          'Watch sent / failed / queued counts. Password fields show *** when a value is already stored.',
        ],
      },
      {
        id: 'out-types',
        title: 'Output types',
        table: {
          headers: ['Type', 'Role'],
          rows: [
            ['Webhook (HTTP)', 'POST or PUT JSON to an HTTP server; optional HMAC signature'],
            ['MQTT', 'Publish to a broker; default topic keisoku/{cameraId}/{targetId}/{event}'],
            ['CSV / Excel', 'Write files; UTF-8 BOM is available for spreadsheet tools'],
            ['SQL', 'Write rows to a SQL database'],
            ['Cloud spreadsheets', 'Append rows with a service account'],
            ['Modbus TCP server', 'PLC/SCADA reads holding registers and coils; default port 502'],
            ['VMS analytics events', 'Analytics Event or Generic Event'],
            ['VMS REST events', 'Legacy Generic Event, or REST API events and bookmarks'],
          ],
        },
        note: 'Restrict Modbus clients with allowed source IP/CIDR. Test every external connection on the real network before production. Service-account keys are confidential.',
      },
      {
        id: 'out-webhook-hmac',
        title: 'Webhook HMAC signature',
        paragraphs: [
          'A Webhook output can keep the existing Bearer token and also set optional hmacSecret. When the secret is set, each request includes X-Keisoku-Timestamp (Unix seconds) and X-Keisoku-Signature. The signature is sha256= followed by the hex HMAC-SHA256 of timestamp + "." + body, using hmacSecret as the key. Requests also send User-Agent: Keisoku/11.',
          'Receivers should reject a missing or mismatched signature, and should reject timestamps that are too far from local time. Leave hmacSecret empty to keep unsigned deliveries. The stored secret is shown as *** after save.',
        ],
        commands: [
          {
            label: 'Signed webhook headers',
            code: 'User-Agent: Keisoku/11\nAuthorization: Bearer <optional token>\nX-Keisoku-Timestamp: <unix seconds>\nX-Keisoku-Signature: sha256=<hex HMAC>',
          },
        ],
      },
    ],
  },
  {
    id: 'rest-api',
    title: 'REST API Overview',
    summary: 'Local UI address, service keys, REST ingest, and the licensed public API module.',
    sections: [
      {
        id: 'api-local',
        title: 'Local interface',
        paragraphs: [
          'The operation UI listens on http://127.0.0.1:8480 by default. After optional HTTPS is enabled, use https:// on the same host and port. LAN access requires --listen 0.0.0.0:8480 and firewall rules. In single-port mode, the same port also serves /api/v2, /api/public/v1, live events, and same-origin video. Cluster hosts still use 8490/TCP between themselves.',
        ],
      },
      {
        id: 'api-service-keys',
        title: 'Service API keys for /api/v2',
        paragraphs: [
          'Administrators create role-scoped service keys for MES, dashboards, and VMS integrators that call /api/v2. Keys start with ksv_ and use the same roles as signed-in accounts: viewer, operator, engineer, or admin. An expiry time is optional.',
          'These keys are distinct from the read-only /api/public/v1 keys, which start with ksk_. A ksk_ key cannot call /api/v2, and a ksv_ key cannot call the public API.',
          'Send the key as Authorization: Bearer ksv_... or X-API-Key: ksv_.... The product stores only a SHA-256 hash. The full key is shown once at creation; afterwards the list shows the prefix only. Revoke a leaked key immediately.',
        ],
        bullets: [
          'Manage keys in System Settings → Service API keys, or with GET/POST /api/v2/service-keys and DELETE /api/v2/service-keys/{id}.',
          'POST body: label, role, optional description, optional expiresAt. The 201 response includes key once.',
          'GET returns id, label, role, prefix, timestamps, and whether the key is revoked. It never returns the full key or the hash.',
        ],
        commands: [
          {
            label: 'Call /api/v2 with a service key',
            code: 'curl -H "Authorization: Bearer ksv_..." http://127.0.0.1:8480/api/v2/cameras\ncurl -H "X-API-Key: ksv_..." http://127.0.0.1:8480/api/v2/cameras',
          },
        ],
        note: 'Treat a ksv_ key as a password for that role. Do not put it in screenshots, tickets, or source control.',
      },
      {
        id: 'api-users-session',
        title: 'User management and session refresh',
        paragraphs: [
          'Administrators manage accounts from System Settings → User accounts, or with GET/POST /api/v2/users, PUT /api/v2/users/{id}, POST /api/v2/users/{id}/password, and DELETE /api/v2/users/{id}. Lists never include password hashes.',
          'The last active administrator cannot be disabled, demoted, or deleted. An administrator cannot delete their own account. Resetting a password signs out that account’s other sessions.',
          'A signed-in session lasts 12 hours. GET /api/v2/auth/session reports the current session. POST /api/v2/auth/refresh rotates the token and starts a new 12-hour window. The UI renews the session automatically while the operator is still active, so work is not cut off at the 12-hour mark. Service keys cannot refresh a browser session.',
        ],
      },
      {
        id: 'api-ingest',
        title: 'REST push for external values',
        paragraphs: [
          'Register a REST push external value, set a hard-to-guess ingestToken, then send from another system. The ID is shown in the external-value list. LAN senders need network access enabled first.',
        ],
        commands: [
          {
            label: 'Numeric ingest',
            code: 'POST /api/v2/external-ingest/<ID>\nX-Ingest-Token: <token>\nContent-Type: application/json\n\n{"valueNum": 72.5}',
          },
          {
            label: 'Text ingest',
            code: 'POST /api/v2/external-ingest/<ID>\nX-Ingest-Token: <token>\nContent-Type: application/json\n\n{"valueText": "LOT-A"}',
          },
        ],
      },
      {
        id: 'api-public',
        title: 'Public API module',
        paragraphs: [
          'The public API is a separately licensed module (public_api). It is read-only and uses ksk_ keys. Accounts and API tokens stay on each host and are not synchronized by the cluster.',
          'GET /api/public/v1/events?since= filters in SQL and returns events in chronological order. Use limit (1–1000, default 200). When a full page is returned, the response includes nextAfter. Pass that value as after= on the next request so incremental polling does not drop events past 1000 rows.',
        ],
        commands: [
          {
            label: 'Poll public events',
            code: 'GET /api/public/v1/events?since=2026-12-25T00:00:00Z&limit=200\nAuthorization: Bearer ksk_...\n\nGET /api/public/v1/events?since=2026-12-25T00:00:00Z&after=<nextAfter>&limit=200\nAuthorization: Bearer ksk_...',
          },
        ],
      },
    ],
  },
  {
    id: 'https-tls',
    title: 'Optional HTTPS / TLS',
    summary: 'Keep plain HTTP by default, or enable TLS 1.2+ on the launcher or engine.',
    sections: [
      {
        id: 'tls-default',
        title: 'Default remains HTTP',
        paragraphs: [
          'Plain HTTP remains the default so existing installs keep working. Enable HTTPS only when browsers or integrators must use TLS. After HTTPS is on, open the UI with https:// and the same listen address.',
        ],
      },
      {
        id: 'tls-enable',
        title: 'Enable HTTPS',
        paragraphs: [
          'Pass a certificate and key to keisokud or the KeisokuAI launcher with -tls-cert and -tls-key, or set TLS_CERT_FILE and TLS_KEY_FILE. For a local self-signed certificate, use --tls-self-signed. Do not combine self-signed mode with certificate files. Both certificate and key are required when you supply files.',
          'HTTPS enforces TLS 1.2 or newer. go2rtc stays strictly on 127.0.0.1. When the launcher terminates HTTPS, the internal engine continues to use local HTTP.',
        ],
        commands: [
          {
            label: 'Certificate files',
            code: '.\\KeisokuAI.exe --listen 0.0.0.0:8480 --tls-cert C:\\certs\\site.crt --tls-key C:\\certs\\site.key\nkeisokud -listen 0.0.0.0:8480 -tls-cert /etc/keisoku/site.crt -tls-key /etc/keisoku/site.key',
          },
          {
            label: 'Environment variables',
            code: 'TLS_CERT_FILE=/etc/keisoku/site.crt\nTLS_KEY_FILE=/etc/keisoku/site.key',
          },
          {
            label: 'Local self-signed certificate',
            code: '.\\KeisokuAI.exe --tls-self-signed\nkeisokud --tls-self-signed',
          },
        ],
        note: 'A self-signed certificate is for lab or closed networks. Browsers will warn until the certificate is trusted. Keep private keys off shared folders and never attach them to support tickets.',
      },
    ],
  },
  {
    id: 'bseq-gating',
    title: 'BSeq Gating & Downscale',
    summary: 'Product-level off / shadow / active gating and optional downscale filters.',
    sections: [
      {
        id: 'bseq-modes',
        title: 'Three gating modes',
        paragraphs: [
          'Powered by BSeq™ from BreathFocus™. ROI static-frame smart gating can reduce CPU load when a scene stays still. Settings exist at three levels: global, camera, and capsule. Empty camera or capsule fields inherit the parent. The default mode is off. V12 adds Auto-Calibration, One-Click Enable, a Load-Savings Dashboard, and bounded parallel multi-ROI execution.',
        ],
        table: {
          headers: ['Mode', 'Behavior'],
          rows: [
            ['off (default)', 'Normal recognition on every frame'],
            ['shadow', 'Record gating decisions without changing production inference'],
            ['active', 'Skip repeat work while the ROI stays still; resume full recognition when the scene changes'],
          ],
        },
        bullets: [
          'Start a new camera in shadow, then switch to active only after the shadow results look safe.',
          'Time-dependent capsules such as conveyor jam, liquid spill, counting, presence, and LED sequence cannot use active.',
          'Pointer and analog gauges default to shadow when gating is enabled, so slow drift can be checked first.',
        ],
      },
      {
        id: 'bseq-api',
        title: 'Settings, metrics, and overrides',
        paragraphs: [
          'Read or update global settings with GET/PUT /api/v2/bseq/settings. Read live gating metrics with GET /api/v2/bseq/metrics. Override one camera with GET/PUT /api/v2/cameras/{cameraId}/bseq, or one capsule with GET/PUT /api/v2/capsules/{capsuleId}/bseq. The System, camera, and capsule screens expose the same controls. Auto-Calibration samples consecutive live frames for noise mean, standard deviation, and p95, then suggests sensitivity and hysteresis. One-Click Enable turns gating on after you accept those values. The Load-Savings Dashboard shows skip rate, savings, latency, FPS, and per-ROI state.',
        ],
      },
      {
        id: 'bseq-downscale',
        title: 'Optional downscale filters',
        paragraphs: [
          'When an ROI must be scaled down, add the optional BSEQ_DOWNSCALE filter, or the DOWNSCALE filter with method bilinear, area, or bseq. bilinear is the default. This page describes product options only.',
        ],
        note: 'Verified Linux 4-core Go benchmark: the static-frame gate dropped from 536 µs to 125 µs, with about 50% less memory. Four ROIs on the same frame improved from 166 µs serial to 103 µs parallel. This documentation stays at the product level and does not describe algorithm internals.',
      },
    ],
  },
  {
    id: 'cluster-update',
    title: 'Cluster / Failover / Zero-Downtime Update',
    summary: 'Peer-to-peer HA, witness nodes, rolling updates, and installer updates.',
    sections: [
      {
        id: 'ha-cluster',
        title: 'Cluster failover',
        bullets: [
          'Enable cluster in settings with "cluster": { "enabled": true } or KEISOKU_CLUSTER=1, then restart.',
          'Hosts send heartbeats every second. A host silent for about 12 seconds is treated as offline; takeover is typically within about 13 seconds.',
          'Each camera runs on only one host. A host that loses the majority stops its outputs.',
          'Automatic failover needs 3 voters. Two hosts without a witness can only switch manually.',
          'Each host needs its own base license plus the cluster_ha module. A trial cluster can have at most 2 hosts and cannot join a production cluster.',
          'Open 8490/TCP between hosts. The UI port 8480 does not need to be exposed for clustering.',
        ],
      },
      {
        id: 'ha-update',
        title: 'Zero-downtime update',
        paragraphs: [
          'Upload a signed .kupd bundle on System → Software update. Unsigned, modified, other-major-version, or other-OS bundles are rejected. The new version self-checks, warms up, takes over, and is watched for 10 minutes. Up to 2 old versions are kept.',
          'USB cameras and single-connection cameras pause about 1–3 seconds during handover. Use RTSP/ONVIF cameras if you need no gap. The launcher itself is updated only with the installer.',
          'In a cluster, set an update approval password of at least 10 characters, then update hosts one by one. If any host rolls back, the rolling update stops.',
        ],
      },
    ],
  },
  {
    id: 'license',
    title: 'Licensing & 30-Day Trial',
    summary: 'Trial limits, Hardware ID, license install, maintenance, and transfer.',
    sections: [
      {
        id: 'lic-trial',
        title: '30-day trial',
        table: {
          headers: ['Item', 'Trial'],
          rows: [
            ['Period', '30 days from the first start'],
            ['Features', 'All features'],
            ['Cameras', 'Up to 4 channels, including disabled sources'],
            ['Extension', 'One 30-day extension per computer'],
          ],
        },
        paragraphs: [
          'When the trial ends, or if the clock is set back, Trial stopped appears and cameras stop. Settings remain visible. Reinstalling does not reset the trial.',
        ],
      },
      {
        id: 'lic-install',
        title: 'Activate a license',
        bullets: [
          'Open System → Status & license and copy the Hardware ID that starts with KH1-.',
          'Install the .klic file on System → Administrator. No restart is required.',
          'License IDs start with K11-. The license major version remains 11 for KeisokuAI V12 software 12.0.0. V10 licenses cannot activate this product.',
          'Each license can be transferred free of charge once per year. Hardware repair replacements do not count.',
          'Perpetual licenses include a maintenance date. Subscriptions have a 30-day grace period after expiry.',
        ],
        note: 'Never publish a license file, Hardware ID dump together with credentials, or any password.',
      },
    ],
  },
]
