import type { DocChapter } from './types'

export const docsJa: DocChapter[] = [
  {
    id: 'quick-start',
    title: 'クイックスタート',
    summary: 'インストール、ログイン、カメラ追加、ROI 作成、読取確認。',
    sections: [
      {
        id: 'qs-overview',
        title: 'V11 でできること',
        paragraphs: [
          'KeisokuAI V11 は RTSP、ONVIF、USB、画像、動画からメーター、表示器、ラベル、表示灯、スイッチ、現場状態を読み取ります。ルールで外部値と組み合わせて PASS/FAIL を判定し、PLC、MQTT、REST、データベース、VMS へ送れます。',
          'ログイン後はホーム画面です。機能は監視・運用、入力・解析、出力・連携、記録・監査、システムに分かれ、どの機能も 2 クリック以内で開けます。',
        ],
      },
      {
        id: 'qs-first',
        title: '最初の読取',
        bullets: [
          'インストール後、data\\initial_admin_password.txt を開いて初期管理者パスワードを確認します。',
          'admin でログインしたらすぐにパスワードを変更します。変更後、パスワードファイルは自動削除されます。',
          '「データソース／入力」で RTSP、USB、画像、フォルダー、動画を追加し、状態が running であることを確認します。',
          '「ワークスペース」で ROI をきつく囲み、カプセルを追加して保存し、読取値・信頼度・品質を確認します。',
          'PASS/FAIL や PLC 書き込みが必要なら、ルールと出力を作成し、本番前にテストします。',
        ],
        note: '本製品は安全装置ではありません。読取値や PASS/FAIL を非常停止などの唯一の根拠にしないでください。',
      },
    ],
  },
  {
    id: 'install',
    title: 'Windows / Ubuntu のインストール',
    summary: 'インストーラー、ポータブル版、初回ログイン、サービス実行。',
    sections: [
      {
        id: 'install-win',
        title: 'Windows',
        paragraphs: [
          '管理者アカウントで KeisokuAI_Setup.exe を実行します。V11 は V10 を上書きしません。両方を入れられますが、既定でどちらもポート 8480 を使うため同時起動しないでください。',
          'AI 推論には Visual C++ 2015–2022 再頒布可能パッケージ（x64）が必要です。任意の Intel GPU 推論を使う場合は Intel グラフィックスドライバーを更新します。Windows 11 にはデスクトップ用ランタイムが含まれます。ない場合は --browser で起動します。',
          'ポータブル版：Windows\\KeisokuAI\\ フォルダー全体をローカルディスクへコピーして起動します。空白を含むパスやネットワークドライブは避け、runtime\\ と models\\ も一緒にコピーしてください。',
        ],
      },
      {
        id: 'install-ubuntu',
        title: 'Ubuntu 24.04',
        commands: [
          { label: '.deb パッケージをインストール', code: 'sudo apt install ./keisokuai_<version>_amd64.deb\nkeisokuai' },
          { label: 'USB カメラの権限', code: 'sudo usermod -aG video $USER' },
        ],
        paragraphs: ['ポータブル版：KeisokuAI-<version>-linux-x64.tar.gz を展開し、フォルダー内で ./keisokuai を実行します。video グループ追加後は再ログインしてください。'],
      },
      {
        id: 'install-service',
        title: 'サービスとして実行',
        commands: [
          { label: 'Windows サービス', code: '.\\KeisokuAI.exe --install-service\n.\\KeisokuAI.exe --uninstall-service' },
          { label: 'LAN からの接続を許可', code: '.\\KeisokuAI.exe --listen 0.0.0.0:8480\n.\\KeisokuAI.exe --install-service --listen 0.0.0.0:8480' },
          { label: 'Ubuntu systemd', code: 'sudo keisokuai --install-service\nsudo keisokuai --uninstall-service' },
        ],
        note: '既定では 127.0.0.1 のみ受け付け、平文 HTTP を使います。LAN を開放する場合はファイアウォールで接続元を制限し、インターネットへ直接公開しないでください。任意の HTTPS は「任意の HTTPS / TLS」を参照してください。Ubuntu のサービス実行時、データは /var/lib/keisokuai に保存されます。ライン表示には keisokuai --kiosk を使えます。',
      },
    ],
  },
  {
    id: 'camera-roi',
    title: 'カメラと ROI の設定',
    summary: 'RTSP、ONVIF、USB、ファイル、取得 FPS、ROI 作成。',
    sections: [
      {
        id: 'cam-sources',
        title: 'ソースを追加する',
        paragraphs: [
          '「データソース／入力」で RTSP、USB カメラ、画像、画像フォルダー、動画ファイルを選びます。状態が running でフレーム数が増えれば正常です。試用版は最大 4 台で、無効なソースも数に入ります。',
        ],
        bullets: [
          'RTSP：rtsp://192.168.1.10:554/stream1 のような URL を入力します。ユーザー名とパスワードは欄に入れ、URL には含めません。',
          '取得 FPS：メーター読取は通常 1～5 FPS で十分です。上げるほど CPU 負荷が高くなります。',
          'ONVIF 検索で同一セグメントのカメラを探せます。別セグメントは最大 1024 アドレスの範囲スキャンを使います。',
          'USB：接続後に「再検出」を押し、機器が対応する解像度を選びます。',
          '画像は jpg、png、bmp。動画は mp4、avi、mkv、mov。アップロードは data\\media\\ に保存され、上限は 4 GB です。',
        ],
      },
      {
        id: 'cam-roi',
        title: 'ROI を作成する',
        bullets: [
          '「ワークスペース」でカメラを選び「ROI 設定」へ切り替えるか、ライブ映像の拡大アイコンを使います。',
          '読み取る部分だけを、少し余白を付けて囲みます。',
          '範囲が広すぎると精度と速度が落ちます。可能な限り対象へ正対し、傾きは約 15° 以内にします。',
          '推奨サイズ：メーター直径 200 px 以上、数字の高さ 30 px 以上、1 次元バーコードの最小バー 2 px 以上、QR の 1 セル 3 px 以上。',
        ],
      },
    ],
  },
  {
    id: 'capsules',
    title: 'カプセルと出力の安定化',
    summary: 'カプセル追加、メーター校正、読取値のちらつき防止。',
    sections: [
      {
        id: 'cap-add',
        title: 'カプセルを追加して調整する',
        paragraphs: [
          'ターゲットを選び、カプセルを追加し、パラメーターを調整して保存します。本バージョンのパラメーター名は中国語表示です。説明書では decimals や allowlist などの内部名を併記しています。',
          'アナログメーターは使用前に校正ウィザードが必要です。目盛が等間隔でない場合は多点校正を使います。',
        ],
        bullets: [
          '7セグ：OCR が特に必要でない限り method = segments のままにします。LCD では darkSegments をオンにします。',
          'デジタル OCR：許可文字は 0123456789.- を推奨。明るい文字は inverted、ドット文字は dot_matrix。',
          '文字 OCR：ロット番号など 1 行ラベルは singleLine をオン。繁体字ラベルは繁体字モデルを使い、現場で確認します。',
          '表示灯と色：露出とホワイトバランスを固定し、実際の点灯／消灯画面から minValue を決めます。',
        ],
      },
      {
        id: 'cap-stable',
        title: '出力の安定化',
        table: {
          headers: ['モード', '用途'],
          rows: [
            ['オフ', '各フレームの結果をそのまま出力'],
            ['高感度', '1 フレームの飛びだけ除去。変化の速い計器やコンベア上のバーコード向け'],
            ['バランス（既定）', '数値は 5 フレームの中央値。文字／バーコードは 5 中 3 一致。PASS/FAIL は 3 フレーム連続。読めないときは前回値を 2 秒保持'],
            ['安定', '温度、圧力、液面、記録紙など変化の遅い対象'],
            ['カスタム', '平滑化、フレーム数、不感帯、一致数、保持秒数を指定'],
          ],
        },
        note: '注意／警報リミットはダッシュボードの色だけを変えます。通知や PLC 書き込みが必要ならルールを作成してください。',
      },
    ],
  },
  {
    id: 'rules',
    title: 'ルールとアラーム',
    summary: 'PASS/FAIL ルール、継続時間、通知、アラーム対応。',
    sections: [
      {
        id: 'rule-create',
        title: 'ルールを作成する',
        bullets: [
          '「分析エンジン」で検査ルール（条件成立 = 合格）またはアラームルール（条件成立 = 異常）を追加します。',
          '重大度は情報、警告、重大から選びます。',
          '条件はリスト AND/OR またはフローチャートで作成します。比較、範囲、含む、正規表現、変化時、N 秒間読取なしが使えます。',
          '「判定までの継続時間（ms）」で瞬間的な誤判定を防ぎます。送信タイミングは「状態変化時」を推奨します。',
        ],
      },
      {
        id: 'rule-alarms',
        title: 'アラーム',
        paragraphs: [
          'アラームはルール、設定時間（既定 2 分）を超えるカメラオフライン、設定時間（既定 15 分）を超える読取停止から発生します。状態は未確認、確認済み、解決の順です。',
          '同じ発生元は解決まで 1 件だけ残り、再発すると回数が増えます。短時間の繰り返しはフラッピングとして通知を一時停止します。エスカレーションはライセンスモジュールで、設定済みの出力から送ります。',
        ],
      },
    ],
  },
  {
    id: 'outputs',
    title: '出力と連携',
    summary: '出力の作成、読取値のバインド、PLC、MQTT、REST、VMS 連携。',
    sections: [
      {
        id: 'out-create',
        title: '出力を作成してテストする',
        bullets: [
          '「出力」でタイプと名前を追加し、パラメーターを入れて保存したあと「テスト」を押します。',
          '読取値ソースをバインドし、値の変化または全読取値を選びます。判定結果の送信は分析エンジンのルールで設定します。',
          '送信・失敗・キュー件数を確認します。保存済みのパスワード欄は *** と表示されます。',
        ],
      },
      {
        id: 'out-types',
        title: '出力タイプ',
        table: {
          headers: ['タイプ', '役割'],
          rows: [
            ['Webhook（HTTP）', 'JSON を HTTP サーバーへ POST または PUT。任意の HMAC 署名'],
            ['MQTT', 'ブローカーへ配信。既定トピックは keisoku/{cameraId}/{targetId}/{event}'],
            ['CSV／Excel', 'ファイルへ書き込み。表計算向けに UTF-8 BOM を付けられます'],
            ['SQL', 'SQL Server、MySQL、PostgreSQL'],
            ['Google スプレッドシート', 'サービスアカウントで行を追加'],
            ['Modbus TCP サーバー', 'PLC／SCADA が保持レジスターとコイルを読取。既定ポート 502'],
            ['Milestone XProtect', 'Analytics Event または Generic Event'],
            ['Nx Witness', '旧 API の Generic Event、または REST API v4 のイベントとブックマーク'],
          ],
        },
        note: 'Modbus の接続元は許可 IP／CIDR で制限してください。本番前に実ネットワークで外部連携をテストしてください。サービスアカウントキーは機密情報です。',
      },
      {
        id: 'out-webhook-hmac',
        title: 'Webhook の HMAC 署名',
        paragraphs: [
          'Webhook 出力は既存の Bearer トークンを残したまま、任意の hmacSecret を設定できます。設定すると、各リクエストに X-Keisoku-Timestamp（Unix 秒）と X-Keisoku-Signature が付きます。署名は sha256= に続き、hmacSecret を鍵として timestamp + "." + body の HMAC-SHA256 を 16 進で付けた値です。リクエストは User-Agent: Keisoku/11 も送ります。',
          '受信側は署名の欠落や不一致を拒否し、端末時刻から大きくずれたタイムスタンプも拒否してください。hmacSecret を空にすると署名なしの送信のままです。保存後の秘密欄は *** と表示されます。',
        ],
        commands: [
          {
            label: '署名付き Webhook ヘッダー',
            code: 'User-Agent: Keisoku/11\nAuthorization: Bearer <optional token>\nX-Keisoku-Timestamp: <unix seconds>\nX-Keisoku-Signature: sha256=<hex HMAC>',
          },
        ],
      },
    ],
  },
  {
    id: 'rest-api',
    title: 'REST API 概要',
    summary: 'ローカル画面のアドレス、サービスキー、REST プッシュ、ライセンスが必要な公開 API。',
    sections: [
      {
        id: 'api-local',
        title: 'ローカル画面',
        paragraphs: [
          '操作画面の既定アドレスは http://127.0.0.1:8480 です。任意の HTTPS を有効にしたあとは、同じホストとポートの https:// を使います。LAN から使うには --listen 0.0.0.0:8480 とファイアウォール設定が必要です。クラスターは 8490/TCP を使います。',
        ],
      },
      {
        id: 'api-service-keys',
        title: '/api/v2 のサービス API キー',
        paragraphs: [
          '管理者は、/api/v2 を呼ぶ MES、ダッシュボード、VMS 連携向けにロール付きサービスキーを作成できます。キーは ksv_ で始まり、ログインアカウントと同じ viewer、operator、engineer、admin を使います。有効期限は任意です。',
          'これらのキーは、読み取り専用 /api/public/v1 の ksk_ キーとは別物です。ksk_ では /api/v2 を呼べず、ksv_ では公開 API を呼べません。',
          'キーは Authorization: Bearer ksv_... または X-API-Key: ksv_... で送ります。製品は SHA-256 ハッシュだけを保存します。完全なキーは作成時に一度だけ表示され、その後の一覧は先頭部分だけです。漏えいしたらすぐに失効してください。',
        ],
        bullets: [
          '「システム」→「サービス API キー」で管理するか、GET/POST /api/v2/service-keys と DELETE /api/v2/service-keys/{id} を使います。',
          'POST の本文は label、role、任意の description と expiresAt です。201 応答の key は一度だけ含まれます。',
          'GET は id、label、role、prefix、時刻、失効かどうかを返し、完全なキーやハッシュは返しません。',
        ],
        commands: [
          {
            label: 'サービスキーで /api/v2 を呼ぶ',
            code: 'curl -H "Authorization: Bearer ksv_..." http://127.0.0.1:8480/api/v2/cameras\ncurl -H "X-API-Key: ksv_..." http://127.0.0.1:8480/api/v2/cameras',
          },
        ],
        note: 'ksv_ キーはそのロールのパスワードとして扱ってください。スクリーンショット、チケット、ソース管理に入れないでください。',
      },
      {
        id: 'api-users-session',
        title: 'ユーザー管理とセッション延長',
        paragraphs: [
          '管理者は「システム」→「ユーザーアカウント」でアカウントを管理するか、GET/POST /api/v2/users、PUT /api/v2/users/{id}、POST /api/v2/users/{id}/password、DELETE /api/v2/users/{id} を使います。一覧にパスワードハッシュは含まれません。',
          '最後の有効な管理者は無効化、降格、削除できません。管理者は自分のアカウントも削除できません。パスワード再設定はそのアカウントの他セッションをログアウトします。',
          'ログインセッションは 12 時間有効です。GET /api/v2/auth/session が現在のセッションを返します。POST /api/v2/auth/refresh はトークンを入れ替え、12 時間をやり直します。操作員が操作を続けているあいだ、画面は自動で延長するため、12 時間ちょうどで切断されません。サービスキーではブラウザーセッションを延長できません。',
        ],
      },
      {
        id: 'api-ingest',
        title: '外部値の REST プッシュ',
        paragraphs: [
          'REST プッシュの外部値を登録し、ingestToken を推測されにくい文字列に変えてから他システムが送信します。ID は外部値一覧に表示されます。ほかの PC から送る場合は、先に LAN 接続を許可してください。',
        ],
        commands: [
          {
            label: '数値の送信',
            code: 'POST /api/v2/external-ingest/<ID>\nX-Ingest-Token: <token>\nContent-Type: application/json\n\n{"valueNum": 72.5}',
          },
          {
            label: '文字列の送信',
            code: 'POST /api/v2/external-ingest/<ID>\nX-Ingest-Token: <token>\nContent-Type: application/json\n\n{"valueText": "LOT-A"}',
          },
        ],
      },
      {
        id: 'api-public',
        title: '公開 API モジュール',
        paragraphs: [
          '公開 API は個別ライセンスのモジュール（public_api）です。すべて読み取り専用で、ksk_ キーを使います。アカウントと API トークンは各ホストに残り、クラスターでは同期されません。',
          'GET /api/public/v1/events?since= は SQL で絞り込み、時刻の古い順に返します。limit は 1–1000、既定は 200 です。1 ページ分が埋まったときは nextAfter が付きます。次の要求で after= にその値を渡すと、1000 件を超えるイベントを落とさずに増分ポーリングできます。',
        ],
        commands: [
          {
            label: '公開イベントをポーリング',
            code: 'GET /api/public/v1/events?since=2026-12-25T00:00:00Z&limit=200\nAuthorization: Bearer ksk_...\n\nGET /api/public/v1/events?since=2026-12-25T00:00:00Z&after=<nextAfter>&limit=200\nAuthorization: Bearer ksk_...',
          },
        ],
      },
    ],
  },
  {
    id: 'https-tls',
    title: '任意の HTTPS / TLS',
    summary: '既定は平文 HTTP のまま、ランチャーまたはエンジンで TLS 1.2 以上を有効化。',
    sections: [
      {
        id: 'tls-default',
        title: '既定は HTTP のまま',
        paragraphs: [
          '平文 HTTP が既定なので、既存の導入はそのまま動きます。ブラウザーや連携先が TLS を必要とするときだけ HTTPS を有効にします。有効化後は同じ待受アドレスの https:// で画面を開きます。',
        ],
      },
      {
        id: 'tls-enable',
        title: 'HTTPS を有効にする',
        paragraphs: [
          'keisokud または KeisokuAI ランチャーに -tls-cert と -tls-key を渡すか、TLS_CERT_FILE と TLS_KEY_FILE を設定します。ローカルの自己署名証明書には --tls-self-signed を使います。自己署名と証明書ファイルは同時に使えません。ファイルを指定する場合は証明書と鍵の両方が必要です。',
          'HTTPS は TLS 1.2 以上を強制します。go2rtc は引き続き 127.0.0.1 だけで待ち受けます。ランチャーが HTTPS を終端する場合、内部エンジンはローカル HTTP のままです。',
        ],
        commands: [
          {
            label: '証明書ファイル',
            code: '.\\KeisokuAI.exe --listen 0.0.0.0:8480 --tls-cert C:\\certs\\site.crt --tls-key C:\\certs\\site.key\nkeisokud -listen 0.0.0.0:8480 -tls-cert /etc/keisoku/site.crt -tls-key /etc/keisoku/site.key',
          },
          {
            label: '環境変数',
            code: 'TLS_CERT_FILE=/etc/keisoku/site.crt\nTLS_KEY_FILE=/etc/keisoku/site.key',
          },
          {
            label: 'ローカル自己署名証明書',
            code: '.\\KeisokuAI.exe --tls-self-signed\nkeisokud --tls-self-signed',
          },
        ],
        note: '自己署名証明書はラボや閉域網向けです。証明書を信頼するまでブラウザーは警告します。秘密鍵を共有フォルダーに置かず、サポートチケットにも添付しないでください。',
      },
    ],
  },
  {
    id: 'bseq-gating',
    title: 'BSeq ゲーティングと縮小',
    summary: '製品レベルの off / shadow / active ゲーティングと任意の縮小フィルター。',
    sections: [
      {
        id: 'bseq-modes',
        title: '3 つのゲーティングモード',
        paragraphs: [
          'Powered by BSeq™ from BreathFocus™。ROI 静止画のスマートゲーティングは、シーンが静止しているときの CPU 負荷を下げます。設定はグローバル、カメラ、カプセルの 3 層です。カメラまたはカプセルの欄が空なら上位を継承します。既定モードは off です。',
        ],
        table: {
          headers: ['モード', '動作'],
          rows: [
            ['off（既定）', '毎フレーム通常の認識を行う'],
            ['shadow', 'ゲーティング判断を記録するだけで、本番の推論は変えない'],
            ['active', 'ROI が静止しているあいだ繰り返し処理を省略し、変化が戻ると通常認識に戻る'],
          ],
        },
        bullets: [
          '新しいカメラはまず shadow で始め、結果が安全だと確認してから active に切り替えます。',
          'コンベア詰まり、液体漏れ、カウント、有無検知、LED 列など時間依存カプセルは active を使えません。',
          '指針・アナログメーターはゲーティング有効時に shadow が既定で、遅いドリフトを先に確認できます。',
        ],
      },
      {
        id: 'bseq-api',
        title: '設定、メトリクス、上書き',
        paragraphs: [
          'グローバル設定は GET/PUT /api/v2/bseq/settings で読み書きします。ライブのゲーティング指標は GET /api/v2/bseq/metrics です。カメラ単位は GET/PUT /api/v2/cameras/{cameraId}/bseq、カプセル単位は GET/PUT /api/v2/capsules/{capsuleId}/bseq で上書きします。システム、カメラ、カプセル画面にも同じ操作があります。',
        ],
      },
      {
        id: 'bseq-downscale',
        title: '任意の縮小フィルター',
        paragraphs: [
          'ROI を縮小する必要がある場合は、任意の BSEQ_DOWNSCALE フィルター、または method に bilinear、area、bseq を指定した DOWNSCALE フィルターを追加します。既定は bilinear です。このページは製品オプションだけを説明します。',
        ],
        note: 'この文書は製品レベルの案内に留め、アルゴリズム内部は説明しません。',
      },
    ],
  },
  {
    id: 'cluster-update',
    title: 'クラスター／フェイルオーバー／無停止更新',
    summary: 'ピアツーピア冗長化、ウィットネス、順次更新、インストーラー更新。',
    sections: [
      {
        id: 'ha-cluster',
        title: 'クラスターのフェイルオーバー',
        bullets: [
          '設定ファイルに "cluster": { "enabled": true } を追加するか、KEISOKU_CLUSTER=1 を設定して再起動します。',
          'ホストは毎秒ハートビートを送ります。約 12 秒応答がないホストはオフラインとみなし、引き継ぎは通常約 13 秒以内です。',
          '各カメラを実行するのは常に 1 台だけです。過半数を失ったホストは出力を停止します。',
          '自動フェイルオーバーには投票者が 3 つ必要です。ホスト 2 台でウィットネスがない場合は手動切り替えのみです。',
          '各ホストに自身の基本ライセンスと cluster_ha モジュールが必要です。試用クラスターは最大 2 台で、正式クラスターには参加できません。',
          'ホスト間で 8490/TCP を開放します。クラスターのために操作画面の 8480 番を外部公開する必要はありません。',
        ],
      },
      {
        id: 'ha-update',
        title: '無停止更新',
        paragraphs: [
          '「システム」→「ソフトウェア更新」で署名済み .kupd をアップロードします。未署名、改変、別メジャーバージョン、別 OS のパッケージは拒否されます。新バージョンは自己診断、暖機、引き継ぎのあと 10 分間監視されます。旧バージョンは最大 2 つ保持されます。',
          'USB カメラや 1 接続のみのカメラは、引き継ぎ時に約 1～3 秒停止します。完全に止めたくない場合は RTSP／ONVIF を使います。ランチャー自体はインストーラーでのみ更新できます。',
          'クラスターでは 10 文字以上の更新承認パスワードを設定し、ホストを 1 台ずつ更新します。いずれかが戻した場合、順次更新全体が停止します。',
        ],
      },
    ],
  },
  {
    id: 'license',
    title: 'ライセンスと 30 日間の試用',
    summary: '試用制限、ハードウェア ID、ライセンス導入、保守期限、移設。',
    sections: [
      {
        id: 'lic-trial',
        title: '30 日間の試用',
        table: {
          headers: ['項目', '試用版'],
          rows: [
            ['期間', '初回起動から 30 日'],
            ['機能', '全機能'],
            ['カメラ', '最大 4 台。無効なソースも数に含む'],
            ['延長', '1 台につき 30 日延長を 1 回'],
          ],
        },
        paragraphs: [
          '試用終了、または時計が過去に戻されたことを検出すると「試用停止」と表示され、認識が止まります。設定は閲覧できます。再インストールしても試用期間はリセットされません。V10 を使っていた PC に V11 を入れると、新しい V11 試用が始まります。',
        ],
      },
      {
        id: 'lic-install',
        title: 'ライセンスを導入する',
        bullets: [
          '「システム」→「状態・ライセンス」で KH1- で始まるハードウェア ID をコピーします。',
          '「システム」→「管理者」で .klic をインストールします。再起動は不要です。',
          'V11 ライセンスは K11- で始まり、V10 では使えません。V10 ライセンスも V11 には入れられません。',
          '各ライセンスは年 1 回まで無償で移設できます。故障修理による交換は回数に含みません。',
          '永久ライセンスには保守期限があります。サブスクリプションは期限後 30 日の猶予があります。',
        ],
        note: 'ライセンスファイルを公開したり、ハードウェア ID を認証情報やパスワードと一緒に送ったりしないでください。',
      },
    ],
  },
]

