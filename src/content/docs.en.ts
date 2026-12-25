import type { DocChapter } from './types'

export const docsEn: DocChapter[] = [
  {
    id: 'quick-start',
    title: 'Quick Start',
    summary: 'Install, sign in, add a camera, draw an ROI, and confirm a reading.',
    sections: [
      {
        id: 'qs-overview',
        title: 'What V11 does',
        paragraphs: [
          'KeisokuAI V11 reads gauges, displays, labels, lamps, switches, and line conditions from RTSP, ONVIF, USB, image, or video sources. Rules can combine readings with external values to decide PASS or FAIL, then send results to PLC, MQTT, REST, databases, or VMS.',
          'After sign-in you land on Home. Features are grouped into Operate, Sources & analysis, Integrations, Records, and System. Every feature is at most two clicks away.',
        ],
      },
      {
        id: 'qs-first',
        title: 'First reading in a few steps',
        bullets: [
          'Install the product and open data\\initial_admin_password.txt for the initial admin password.',
          'Sign in as admin, then change the password. The password file is deleted after the change.',
          'Open Sources / Inputs, add an RTSP, USB, image, folder, or video source, and confirm the status is running.',
          'Open Workspace, draw a tight ROI, add a capsule, save, and check the reading, confidence, and quality.',
          'If you need PASS/FAIL or a PLC write, create a rule and an output, then test the output before production use.',
        ],
        note: 'The product is not a safety device. Do not use readings or PASS/FAIL as the sole basis for emergency stops or other safety controls.',
      },
    ],
  },
  {
    id: 'install',
    title: 'Windows & Ubuntu Installation',
    summary: 'Installer, portable packages, first sign-in, and running as a service.',
    sections: [
      {
        id: 'install-win',
        title: 'Windows',
        paragraphs: [
          'Run KeisokuAI_Setup.exe with an administrator account. V11 does not overwrite V10; both can be installed, but do not run them at the same time because both use port 8480 by default.',
          'Install the Visual C++ 2015–2022 Redistributable (x64) for AI inference. Update the Intel graphics driver if you want optional Intel GPU inference. Windows 11 includes the desktop web runtime; without it, start with --browser.',
          'Portable use: copy the entire Windows\\KeisokuAI\\ folder to a local disk and start the launcher. Avoid paths with spaces and do not place the folder on a network drive. Copy runtime\\ and models\\ with the rest of the folder.',
        ],
      },
      {
        id: 'install-ubuntu',
        title: 'Ubuntu 24.04',
        commands: [
          { label: 'Install the .deb package', code: 'sudo apt install ./keisokuai_<version>_amd64.deb\nkeisokuai' },
          { label: 'USB camera permission', code: 'sudo usermod -aG video $USER' },
        ],
        paragraphs: [
          'Portable use: extract KeisokuAI-<version>-linux-x64.tar.gz and run ./keisokuai in the folder. Sign in again after adding the user to the video group.',
        ],
      },
      {
        id: 'install-service',
        title: 'Run as a service',
        commands: [
          { label: 'Windows service', code: '.\\KeisokuAI.exe --install-service\n.\\KeisokuAI.exe --uninstall-service' },
          { label: 'Allow LAN access', code: '.\\KeisokuAI.exe --listen 0.0.0.0:8480\n.\\KeisokuAI.exe --install-service --listen 0.0.0.0:8480' },
          { label: 'Ubuntu systemd', code: 'sudo keisokuai --install-service\nsudo keisokuai --uninstall-service' },
        ],
        note: 'By default the product accepts only 127.0.0.1. If you open LAN access, restrict source IPs with the firewall and never expose the host directly to the internet. Ubuntu service data lives in /var/lib/keisokuai. Use keisokuai --kiosk for a full-screen line display.',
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
          'On Sources / Inputs choose RTSP, USB camera, Image, Image folder, or Video file. A source is running when its status is running and the frame count keeps rising. The trial allows 4 cameras; disabled sources still count.',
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
            ['Webhook (HTTP)', 'POST or PUT JSON to an HTTP server'],
            ['MQTT', 'Publish to a broker; default topic keisoku/{cameraId}/{targetId}/{event}'],
            ['CSV / Excel', 'Write files; UTF-8 BOM is available for spreadsheet tools'],
            ['SQL', 'SQL Server, MySQL, or PostgreSQL'],
            ['Google Sheets', 'Append rows with a service account'],
            ['Modbus TCP server', 'PLC/SCADA reads holding registers and coils; default port 502'],
            ['Milestone XProtect', 'Analytics Event or Generic Event'],
            ['Nx Witness', 'Legacy Generic Event, or REST API v4 events and bookmarks'],
          ],
        },
        note: 'Restrict Modbus clients with allowed source IP/CIDR. Test every external connection on the real network before production. Service-account keys are confidential.',
      },
    ],
  },
  {
    id: 'rest-api',
    title: 'REST API Overview',
    summary: 'Local UI address, REST ingest, and the licensed public API module.',
    sections: [
      {
        id: 'api-local',
        title: 'Local interface',
        paragraphs: [
          'The operation UI listens on http://127.0.0.1:8480 by default. LAN access requires --listen 0.0.0.0:8480 and firewall rules. Cluster hosts use 8490/TCP.',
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
          'The public API is a separately licensed module (public_api). Accounts and API tokens stay on each host and are not synchronized by the cluster. This site does not invent undocumented endpoints; use the licensed product documentation for the public API surface.',
        ],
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
          'When the trial ends, or if the clock is set back, Trial stopped appears and cameras stop. Settings remain visible. Reinstalling does not reset the trial. A V10 computer that installs V11 receives a fresh V11 trial.',
        ],
      },
      {
        id: 'lic-install',
        title: 'Activate a license',
        bullets: [
          'Open System → Status & license and copy the Hardware ID that starts with KH1-.',
          'Install the .klic file on System → Administrator. No restart is required.',
          'V11 licenses start with K11- and cannot be used on V10. V10 licenses cannot be installed on V11.',
          'Each license can be transferred free of charge once per year. Hardware repair replacements do not count.',
          'Perpetual licenses include a maintenance date. Subscriptions have a 30-day grace period after expiry.',
        ],
        note: 'Never publish a license file, Hardware ID dump together with credentials, or any password.',
      },
    ],
  },
]
