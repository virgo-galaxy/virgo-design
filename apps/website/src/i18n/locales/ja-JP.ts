import type { LocaleOf } from '../locale-types';
import type { enUS } from '../registry';

export const messages = {
  home: {
    header: {
      home: 'ホーム',
      design: 'デザイン',
      development: '開発',
      language: '言語',
      navigation: 'ホームページナビゲーション',
    },
    seo: {
      title: 'Virgo Design — React UI コンポーネントライブラリとデザインシステム',
      description:
        'Virgo Design は、React 向けのオープンソースの AI ネイティブなデザインシステムです。コンポーネント、テーマ、アプリテンプレートを使って UI を構築できます。Virgo Design Skill で、コーディングエージェントもプロジェクトのバージョンに合った API を参照できます。',
    },
    skill: {
      label: 'AI スキル',
      title: 'Virgo Design Skill',
      description:
        'プロジェクトにインストール済みの Virgo パッケージに合わせて、コーディングエージェントが React ページを実装・レビューできるようにします。',
      install: 'GitHub からインストール',
      instructions:
        'プロジェクトのディレクトリで次のコマンドを実行し、エージェントを選択します。手動の場合は、資料とスクリプトを含む virgo-design スキルのディレクトリ全体をコピーしてください。',
      copied: 'コピーしました',
      copyInstall: 'インストールコマンドをコピー',
      try: 'エージェントで試す',
      prompt:
        'Virgo Design で検索と編集用ドロワーを備えたユーザー一覧を作成してください。インストール済みの API を確認し、既存のテーマと翻訳を使って、キーボード操作を検証してください。',
      copyPrompt: 'プロンプト例をコピー',
      details:
        '任意のローカルスクリプトはパッケージのバージョンとドキュメントだけを読み取り、アプリのコードは実行しません。オフライン資料のない旧版では TypeScript の型宣言を確認できます。',
      source: 'スキルのソース',
    },
    hero: {
      firstLine: 'コンポーネントから',
      secondLine: 'アプリまで。',
      description: 'React 向けの AI ネイティブなデザインシステム。',
      start: 'はじめる',
      pro: 'Pro を試す',
      license: 'MIT ライセンス · React · TypeScript',
      demo: 'ワークスペースの操作デモ',
    },
    themes: {
      firstLine: '同じ画面に、',
      secondLine: '多彩な表情。',
      description: 'テーマや表示モードを切り替えて、違いを確認できます。',
      choices: 'テーマのプレビュー',
      light: '薄色テーマのプレビュー',
      dark: '暗いテーマのプレビュー',
    },
    templates: {
      title: '用途に合うテンプレートから。',
      description: 'テンプレート、フレームワーク、スタイルを選んでください。',
      choices: 'アプリケーション・テンプレート',
      minimal: {
        name: 'Minimal',
        description: '軽量スタート',
      },
      starter: {
        name: 'Starter',
        description: 'アプリケーション基盤',
      },
      pro: {
        name: 'Pro',
        description: '完全な参照',
      },
      framework: 'フレームワーク',
      styling: 'スタイル',
      combinations: '3種類のテンプレート × 2種類のフレーム構造 × 3種類のスタイル',
      preview: '{{name}} テンプレートのプレビュー',
      dashboard: 'ダッシュボード',
      workspace: 'ワークスペース',
      workspaceDescription: 'ワークスペースのホームです。',
      count: 'カウント {{count}}',
      minimalHint: '小さな出発点から、自分のアプリケーションを構築し始めましょう。',
      projects: 'プロジェクト',
      activeTasks: '進行中のタスク',
      members: 'メンバー',
    },
    demo: {
      workspace: 'ワークスペース',
      tabs: 'ワークスペースの内容',
      tasks: 'タスク',
      files: 'ファイル',
      newTask: '新規タスク',
      newTaskDescription: 'デモ用のワークスペースにタスクを追加します。',
      taskName: 'タスク名',
      taskPlaceholder: '何を作りますか？',
      cancel: 'キャンセル',
      add: '追加',
      foundation: 'デザインの基盤を整える',
      build: 'ワークスペースを構築する',
      review: 'コンポーネントを確認する',
      release: '初版をリリースする',
      update: 'コンポーネントを更新する',
      docs: 'ドキュメントを改善する',
      tokens: 'テーマトークンを調整する',
      complete: '「{{task}}」を完了する',
      status: '「{{task}}」の状態',
      progress: '進行中',
      done: '完了',
      todo: '未着手',
      dueDate: 'リリース日',
      calendar: 'リリース日を選択',
      overview: '概要',
      week: '週',
      month: '月',
      period: 'グラフの期間',
      activity: 'アクティビティ',
      showCompleted: '完了済みを表示',
      completed: '完了したタスク {{count}} 件',
    },
    command: {
      copy: 'コピー・作成コマンド',
      copied: 'コマンドの複製作成が完了しました。',
      copying: 'コピー中…',
      failed: 'コピーに失敗しました。再試行してください。',
    },
    footer: {
      title: 'アプリを作りましょう。',
      docs: 'ドキュメントを読む',
      documentation: 'ドキュメント',
      links: 'プロジェクトのリンク',
    },
  },
  themes: {
    title: 'テーマ',
    description:
      'デザイン変数に基づくテーマプランにより、インターフェースとグラフに調和のとれたビジュアルスタイルを提供します。',
    model: {
      title: 'テーマ、トークン、そして明暗の外観',
      description:
        'テーマはビジュアルコミットメントを実現します。コンポーネントは、構造、セマンティク、インタラクションの面で引き続き責任を負います。',
      ownership:
        'トークンは、セマンティックカラーとバージョンを含むビジュアルコミットメントを定義します。テーマは、具体的なビジュアル実装を提供します。UIとチャートはこれらの変数を使用しますが、どちらも特定のオフィシャルテーマに依存しません。',
      appearance:
        'テーマのスタイルと明るさの外観は、別々の次元を持つものです。Soft + LightとSoft + Darkは、同じコンポーネントを使用します。Autoモードでは、既存の外観状態に基づいて機能します。Proモードでは、それに対応する設定名は「システム」となります。',
      baseline:
        'Virgoは、既存のウェブサイトとGolden Proのビジュアル基準を維持しています。色、間隔、レイアウト、丸みを帯びたテキストの基本スケールは、参照データとして残されています。テーマのビジュアルは、独立したセマンティックロールによって制御されます。',
    },
    experience: {
      title: '公式テーマを体験する',
      description:
        'トップバーを使ってテーマを切り替え、同じインターフェースでコンポーネント、グラフ、フロート層の視覚的表現を確認できます。',
    },
    install: {
      title: 'インストールと切り替え',
      description:
        'UI は共通の Tokens とコンポーネントのスタイルを自動で読み込みます。使用するテーマの CSS を読み込み、初回描画前にテーマを初期化します。',
      persistence:
        '実行時には、html設定でdata-virgo-themeを指定し、選択した値をvirgo-design.theme-style.v1に保存します。トップバーとSettingsは同様のサブスクリプトを共有し、他のタブではstorageイベントを通じて同期されます。ストレージが利用できない場合でも、現在のページを切り替えることができます。通常のテーマを切り替える際には、明暗の好みを保持します。SSRでは、各リクエストごとにregistry/runtimeを作成し、同じ解析結果をhydrateします。設定の保存は、CSSの前の同期ヘッドブートストラップを通じて復元されます。',
    },
    registry: {
      title: 'テーマ一覧',
      description:
        '固定の公式ID、テーマプリセットのメタデータ、契約のバージョン、およびサポートされている明るい/暗い外観。デフォルト値はvirgoです。サードパーティのテーマは、初期化前に登録する必要があります。',
      name: '名前',
      direction: '視覚の方向',
    },
    directions: {
      virgo:
        '現在のVirgoビジュアル基準は以下の特徴を持っています：青色の強調、バランスの取れたコントロール要素、そして既存の表面階層。',
      minimal:
        '中性な表面を主とし、丸みを帯びた形、静かな階層、軽やかなフレーム、そして非常に弱い影を抑える。',
      soft: '柔らかなグレースケール、より滑らかなコントロールのデザイン、やや広がったコントロールのサイズ、そして柔らかいシャドウ効果。',
      glass:
        '中性色の透明感は白/黒で表現され、リアリティのある背景用のレンズが使用されています。ハイライトのエッジや柔らかいフラットエッジの深さには制御がかけられています。青色は操作や選択のためにのみ使用されます。ぼかしをかけた場合でも、読み取り可能なリアルな色合いを提供することはできません。',
      retro:
        'コンパクトなコントロール要素、まっすぐな角、硬い境界線、内凹と外凸の影、そして明確な押下の感触。',
      contrast:
        '強調前後の背景の分離、境界の明確化、焦点、選択、非表示状態の明確な表示。シャドウや微妙なグレースケールへの依存を減らす。',
    },
    authoring: {
      title: '第三者のテーマを作成する',
      description:
        'Light/Dark の宣言を確認し、作用域にわたってCSSを生成します。また、同じトークンを使用してメタデータを登録し、既存のコンポーネントやビジネスレイアウトを再利用します。',
      contract:
        'TokensからthemeContractRolesとTHEME_CONTRACT_VERSIONをインポートし、現在の正式な契約内容を確認します。欠落しているoptional roleやカバレッジ率を確認し、有効な部分は視覚的に実装可能です。実際のトークン声明を登録し、サーバー、ヘッドページのブートストラップ、クライアントのhydrationに使用するレジストリ定義を統一します。名前と説明は消費者が管理します。既に存在する公共コンポーネントの変数は、明確なシングルインスタンスのカスタマイズに引き続き使用可能です。',
      scopes:
        '局部の data-virgo-theme 作用域では、視覚的なカバーを Virgo のデフォルト値にリセットします。data-theme は明るい/暗い外観を指定します。独立したテーマでは、共通の PortalProvider を使用し、Dialog と Tooltip はそれぞれの作用域を継承します。一般的なアプリケーションのボディフロートは、直接 html から継承されます。',
      audit:
        '二種類の明暗の外観、キーボードの焦点、ホバー状態、押下、無効化、選択状態、長文の表示、狭い視界、動的効果の減少、グラフの更新、および開いているフルスルーウィンドウをチェックします。Glassでは、中性の透明なマテリアル、控えめなレンズ層、そしてフラストレーションのない実色のバックエリアが使用されています。高コントラストは明示的なテーマであり、ブラウザのforced-colorsやフルスルーモードとは独立しています。',
    },
    specimen: {
      title: 'テーマのプレビュー',
      description: '同じグループの例で、色、境界、丸み、階層について観察します。',
      controls: 'コントロール',
      input: 'テキスト入力',
      placeholder: 'いくつかのテキストを入力してください。',
      select: '選択器',
      options: {
        one: '選択肢一',
        two: '選択肢二',
        three: '選択肢三',
      },
      checkbox: 'チェックボックス',
      disabled: 'ボタンを無効にする',
      table: '表例：',
      name: '名前',
      category: '分類',
      value: '数値',
      sampleName: '例：{{label}}',
      categories: {
        one: 'カテゴリー一',
        two: 'カテゴリー二',
      },
      chart: '図例表示',
      series: 'シリーズA',
      materialTitle: '表面の材質',
      material: '背景、境界、そして影の形成する階層を観察します。',
      openTooltip: 'テキストヒント',
      tooltip: 'ホバー状態やキーボードの焦点が当たった時に表示される短いテキストプロンプトです。',
      openPopover: '気泡の層',
      popoverTitle: 'バブルカードの例',
      popoverDescription: '浮層内には、簡単なタイトルと本文を表示します。',
      openDialog: 'ダイアログボックス',
      dialogTitle: 'ダイアログボックスの例',
      dialogDescription: '独立したフルームを通じて、タイトル、内容、操作を表示します。',
      dialogBody: '現在のテーマ下にある表面、テキスト、境界、そして影を観察します。',
      close: '閉じる',
    },
  },
  fonts: {
    title: 'フォント',
    description:
      'インターフェース、多言語コンテンツ、およびコード用の、自己ホスト型のサンルーフやモノスペースフォントです。',
    catalogue: {
      title: 'フォントのプレビュー',
      description:
        'フォントの種類を選択し、自分のテキストを入力し、各フォントのCSSコードをコピーして導入します。',
      categories: 'フォントの種類',
      sans: 'Sans',
      mono: 'Mono',
      previewText: '预览文本',
      placeholder: '予想したいテキストを入力してください…',
      copyImport: '{{name}} をコピーして、コードをインポートする。',
      copying: 'コピー中…',
      copied: 'コードの複製と導入が完了しました。',
      copyFailed: 'コピーに失敗しました。再試行してください。',
    },
    usage: {
      title: 'ロードと使用',
      description:
        'フォントをCSSにインポートした後、対応するfont-familyを設定します。フォントファイルは、自分のアプリケーションから提供されます。',
      individual: '必要に応じてロードする',
      metadata: 'フォントのメタデータ',
      metadataDescription:
        'バッグ内でフォント名をエクスポートすることで、コード内での使用が容易になります。メタデータのみをインポートしても、フォントはロードされません。CSSではフォントは表示されません。',
      aggregate: 'デフォルトのフォント組み合わせ',
      aggregateDescription:
        'default.css には、Interフォント、五つの地域向けのNoto Sansフォント、そしてJetBrains Monoフォントが含まれています。sans.cssやmono.cssを導入すると、それぞれのフォントが使用できます。',
    },
    internationalSans: {
      title: '国際化 サンス',
      description:
        '地域言語をサポートするSansフォントスタック：ラテン文字はInterフォントを使用し、CJK文字は対応するNoto Sansフォントを使用します。',
      localeSelector: '国際化サンス語地域',
      activeStack: 'フォントファミリー',
      locale: '言語の地域',
      latin: 'ラテン文字',
      script: 'ローカルテキスト',
      stack: '解析後のフォントスタック',
      locales: {
        latin: 'ラテン文字',
        zhHans: '簡体字中国語',
        zhHantTW: '繁体字中国語（台湾）',
        zhHantHK: '繁体字中国語（香港）',
        ja: '日本語',
        ko: '韓国語',
      },
    },
  },
  themeStyleControl: {
    label: 'テーマ',
    names: {
      virgo: 'Virgo（既定）',
      minimal: '極簡潔',
      soft: '柔らかい',
      glass: 'ガラス',
      retro: 'レトロ',
      contrast: 'コントラスト',
    },
    descriptions: {
      virgo: '現在のデフォルトの視覚体験',
      minimal: '極めてシンプルで、控えめで、平面的なデザイン',
      soft: 'より滑らかで、より柔らかい',
      glass: '半透明、ガラス質、軽やかな層',
      retro: '直角の角と立体的な枠線を使ったクラシックなデスクトップ風',
      contrast: '強力な前後景の分離、明確な境界線、焦点、選択状態、および非使用状態の明確な表示',
    },
  },
  charts: {
    title: 'チャート',
    description:
      'ReactとApache EChartsを基にしたグラフコンポーネントにより、データ可視化に統一されたテーマスタイルとインタラクティブなフィードバックを提供します。',
    created: '作成済み',
    completed: '完了',
    update: 'データの更新',
    reset: 'リセット',
    data: '原始データを確認する',
    empty: 'グラフデータなし',
    line: '折れ線グラフ',
    area: '面積図',
    bar: '柱状図',
    grouped: 'グループ分けされた棒グラフ',
    stacked: '積み上げ棒グラフ',
    pie: '円形図',
    donut: '環状図',
    labelLine: 'タグガイドライン',
    engine: 'エンジンと高度な使い方',
    engineDescription: 'Virgo Charts は Apache ECharts によって動かれています。',
    engineBoundary:
      'EChartsは、レンダリング、軸配置、グラフ、アニメーション、インタラクティブを担当しています。Virgoは、React API、セマティックテーマ、フォーマット設定、アクセシビリティに関する規約を提供します。Sparklineは、軽量なネイティブSVGを使用しています。',
    rendererDescription:
      'デフォルトではSVGを使用してレンダリングされます。大量のデータやCanvasが必要な場合は、RootやResponsiveで renderer="canvas"を設定できます。',
    declarative: 'A. Virgo の宣言的 API',
    advanced: 'B. 生のEChartsOption',
    advancedDescription:
      '独立の入力ポートでは、ラジコグラフ、ビューA、散点図、熱力図、サンキーチャート、矩形ツリー、漏斗図、K線図、関係図、地理図、DataZoomがサポートされています。完全なエンジンは、高度な機能を使用する場合にのみロードされます。',
    loadingAdvanced: '高級サンプルの読み込み中…',
    radar: 'レーダーチャート',
    heatmap: 'カレンダー熱力図',
    activity: '活動',
    quality: '品質',
    sparkline: 'ミニトレンドチャート',
    interactions: 'インタラクションとアニメーション',
    interactionDescription:
      '特定の位置にホバーしたり、フォーカスを当てて、同じ位置にある複数のシリーズを確認できます。方向キーを使ってデータポイントを切り替え、図例ボタンを使ってシリーズの表示を切り替えられます。数値を更新すると、グラフの滑らかな変化が確認できます。',
    responsive: '反応性',
    responsiveDescription: 'コンテナの幅を調整し、自動適応の目盛りを確認してください。',
    width: '预览の幅',
    renderer: 'レンダリング方法',
    edgeCases: '負の値、ゼロ、および欠落値',
    edgeDescription:
      'ゼロは有効なデータです。欠損値によりパスが途切れ、正負の値はそれぞれゼロの基準線から伸びています。',
    composition: '組み合わせ',
    compositionDescription:
      'ルート管理データ、フォーマット化、およびシリーズの表示/非表示処理。カテシアン座標軸の組み合わせやシリーズの宣言は、適応層によってEChartsの設定に変換されます。Virgoは、ツールチップやグラフの表示を提供します。',
    api: 'API',
    apiDescription:
      '@virgo-design/charts からチャートをインポートします。リリースパッケージを使用する際には、スタイルシートを明示的にインポートします。',
    part: '部品',
    props: '主要なパラメータ',
    behavior: '職務/責任',
    accessibility: 'アクセシビリティ',
    accessibilityDescription:
      '必填のタイトル、説明、データポイントの名前、方向キーの焦点、そして元のデータ表。これにより、グラフは視覚的な表現とは独立して理解されるようになります。ダイナミックエフェクトの設定を減らすことで、描画や変形、扇型の移動のアニメーションがオフになります。',
    theme: '意味のスタイル',
    themeDescription:
      '--chart-* 変数を通じて、軸線、グリッド、シリーズの色、ツールトップ、凡例、アクティブなポイント、アニメーションの長さなどをカスタマイズできます。これにより、グラフをコピーする必要がなくなります。Virgo、Minimal、Soft、Glass、Retro、Contrastは、Theme Contractを通じてそれぞれのLight/Darkビジュアル値を提供しています。',
    basics: 'グラフの種類',
    basicsDescription:
      '各種グラフは、共通の縮尺、フォーマット、テーマ、およびインタラクションを共有しています。円グラフや環状グラフのアクティブなセクターは外側に浮かび上がり、影やツールチップが表示されます。',
    total: '合計',
    alpha: 'デザイン',
    beta: '研究開発',
    gamma: '研究',
  },
  icons: {
    title: 'アイコン',
    description:
      '一連の輪郭とフィールドアイコンが、インターフェース内の操作、ナビゲーション、および状態を明確に表現しています。',
    reviewControls: 'プレビューコントロール',
    toggleGrid: 'グリッドの切り替え',
    grid: 'グリッド（{{state}}）',
    on: '開く',
    off: '閉じる',
    canonicalIcon: '標準的なアイコン',
    actualSize: '実際のサイズ',
    preview: 'インターフェースのプレビュー',
    previewNote: 'ボタンのアイコンは、20×20pxのサイズでレンダリングされます。',
    icon: 'アイコン',
    search: 'アイコンを検索…',
    categories: '分類',
    animationFilter: 'アニメーションの選択',
    animated: '動的な効果があります',
    nonAnimated: 'アニメーションではない',
    animationNote:
      '同じアイコンのファミリーに属する異なるバリエーションは、動作効果を共有しており、プレビュー再生を一時停止することができます。',
    animationPlayback: 'アニメーションの再生',
    playOnce: '一度',
    playThreeTimes: '3回',
    playAlways: '持続的な循環',
    pauseAnimations: '一時停止',
    playAnimations: '再生',
    animationIdeas: {
      bell: '鈴の音が軽く左右に揺れ、そして再び直立の位置に戻る。',
      devicePlug: 'プラグをまず外し、その後画面の方向に向かって挿入してください。',
      'external-link':
        '缺口の両端を外側に引き開き、矢印が力を蓄えた後、右上に向かって突き出ます。その後、元の位置に戻ります。',
      bot: 'アンテナは左右に揺れ動きますが、ロボットの体は動かない状態を保っています。',
      check: 'まず、短い辺を描き、その後で上向きの長い辺を描きます。',
      close: '二本交差する斜線を順番に描き出します。',
      cybertruck: '車体と車輪が軽く揺れ動き、サスペンションの揺れが感じられます。',
      eye: '目を素早く閉じて瞬きをし、その後再び開きます。',
      gauge: '指標は左から右へと動き、その後再び元の位置に戻ります。',
      globe: '経線は地球の周りを回転しています。',
      layers: 'レイヤーを広げてから、再び折りたたんで収納します。',
      lock: 'ロック梁を持ち上げてから再び閉じる。ロック体は動かない状態を維持する。',
      moon: '月形が軽く揺れ、そして元の位置に戻る。',
      pin: '図钉が左右に揺れ動き、その後元の位置に戻ります。',
      search: '拡大して検索用のレンズを使用し、その後元のサイズに戻します。',
      shapes: '三つの形が交互に位置を交換します。',
      sun: '光が太陽の中心を囲んで軽く回転している。',
      arrow: '矢印の方向に沿って、軽くタップし、その後元の位置に戻ります。',
      chevron: '滑らかな動きで反対方向に動き、再び元の位置に戻る。',
      chevrons: '矢印の方向に沿って、軽く浮かせてから、元の位置に戻ります。',
      code: '括弧が展開されるときは、斜線が消えてしまいます。括弧が閉じられるときは、斜線が再び現れます。',
      trash: '蓋を開け、そして再び優しく閉じます。',
      copy: '二枚の紙を優しく分けて、再び元の位置に戻す。',
      upload: '矢印はトレイから上に浮かび、その後元の位置に戻ります。',
      download: '矢印はトレイに向かって下がり、その後元の位置に戻ります。',
      settings: '歯車をわずかに動かし、その後元の位置に戻る。',
    },
    all: '全部',
    noSuggestions: '選択できる提案はありません',
    noResults: '検索条件に合致するアイコンはありません。',
    results: '{{count}}個のアイコン',
    catalogue: 'アイコンディレクト',
    back: '一覧に戻る',
    studio: 'アイコンスタジオ',
    category: '分類',
    aliases: '別名/別称',
    tags: 'タグ',
    status: 'ステータス',
    previewSection: 'アイコンのプレビュー',
    codeSection: 'コード例',
    codeFormat: 'コードのフォーマット',
    codeExample: 'アイコンのサンプルコード例',
    copyCode: 'コードをコピー',
    copying: 'コピー中…',
    component: 'Reactコンポーネント',
    family: 'アイコンファミリー',
    variant: 'バリエーション',
    variantNames: {
      outline: 'アウトライン',
      filled: '塗りつぶし',
      color: 'カラー',
    },
    downloadSvg: 'SVGをダウンロードする',
    copied: 'コピーしました',
    copyFailed: 'コピーに失敗しました。再試行してください。',
    downloaded: 'ダウンロードの準備ができました。',
    downloadFailed: 'ダウンロードに失敗しました。再試行してください。',
    related: '関連するアイコン',
    size: 'サイズ',
    originalBrandColors: 'オリジナルブランドの色合わせと比率',
    originalArtworkColors: '元のイラストの色合わせと比率',
    color: '色 / currentColor',
    chooseColor: 'アイコンの色を選択する',
    colorPicker: 'アイコンカラーパッド',
    resetColor: 'currentColor を復元する',
    background: '現在の背景',
    light: 'ライト',
    dark: 'ダーク',
    notFound: 'このアイコンが見つかりません。',
    pasteSvg: 'SVGを貼付する',
    customName: '標準名称',
    validate: 'SVGの検証',
    valid: '有効な Virgo アイコン',
    studioDescription:
      '24×24ピクセルのキャンバス上に、埋め込みパスを貼り付けます。導入する前に、他の形状をパスに変換してください。',
    validation: {
      structure:
        '1つのSVGと自己閉じるパスのみがサポートされています。スクリプト、グループ、エンティティ、その他の形状はサポートされていません。',
      viewBox: 'viewBoxの値は必ず0 0 24 24でなければなりません。',
      color:
        'fill="currentColor"を使用して、カラフルなアノテーションや固定された色を除去してください。',
      attribute:
        'サポートされていない、または重複している属性を削除してください。これには、幅高さ、スタイル、変換、アーチキング設定などが含まれます。',
      geometry: '有効なSVGのパスコマンドと限られた座標を使用してください。',
      name: '小文字のケーバブケース形式で名前を記入してください。例：custom-star。',
    },
    categoryNames: {
      actions: '操作',
      navigation: 'ナビゲーション',
      layout: 'レイアウト',
      status: 'ステータス',
      system: 'システム',
      files: 'ファイル',
      people: 'ユーザー',
      development: '開発',
      design: 'デザイン',
      languages: '言語と形式',
      brands: 'ブランド',
    },
    statusNames: {
      stable: '安定',
      experimental: '実験的',
      deprecated: '使用を終了しました',
    },
  },
  app: {
    navigation: {
      colors: 'カラー',
      fonts: 'フォント',
      themes: 'テーマ',
      icons: 'アイコン',
      charts: 'チャート',
      skipToContent: '主要コンテンツにジャンプ',
      label: 'メインナビゲーション',
      tokens: 'トークン',
      components: 'コンポーネント',
      primitives: 'プリミティブ',
    },
    controls: {
      loadingPage: 'ページを読み込み中…',
      globalControls: '共通設定',
      switchToLightMode: 'ライトモードに切り替える',
      switchToDarkMode: 'ダークモードに切り替える',
    },
  },
  foundations: {
    colors: {
      title: 'カラー',
      description:
        '基本カラーパレット、ブランドカラーレイアウト、そしてニュートラルカラーレイアウトは、インターフェースに統一された色の基盤を提供します。',
      foundationColors: '基本色',
      chromaticFamilies: '色彩の家族',
      brandScale: 'ブランドカラーの階調',
      neutralScale: '中性色階のセット',
      journey: {
        create: '作成する',
        createDescription: 'カラーパネルと色彩パラメータ',
        explore: '探求する',
        exploreDescription: '流動する色彩',
        export: 'エクスポート',
        exportDescription: '基本色のコード',
        summary: 'Virgo Designの基本色の素材や、その生産過程についての情報を調査します。',
        detail:
          '基本色を作成し、確認した後、現在の色階調をエクスポートして、製品の実装に使用します。',
      },
      colorCopied: '{{token}}：{{value}} をコピーしました。',
      copyStep: '{{family}}の第{{step}}段階をコピーする',
    },
    colorStudio: {
      carousel: {
        chromatic: 'カラー編集ワークスペース',
        brandNeutral: 'ブランドと中性エディットワークスペース',
      },
      baseLabel: '基本色',
      picker: {
        hex: 'HEXカラー',
        open: '色を取り出すためのツールを開いてください。',
        title: '色選択器',
      },
      hero: {
        eyebrow: '01・作成',
        title: '色彩実験室',
        description:
          '140種の基本色：12種の基本色彩ファミリー、1種のブランド用色階調、1種の中性色階調。',
      },
      settings: {
        eyebrow: '設定する',
        title: 'カラーマップエンジン',
        paletteMode: 'カラーマップモード',
        modeOfficial: '公式なもの',
        modeLinked: '生成される',
        modeCustom: 'カスタマイズ',
        modeOfficialDescription: 'Virgo Designの公式な12種類の基本色システムを直接使用します。',
        modeLinkedDescription:
          '共有カラーパネルのアンカーポイントを入力すると、アルゴリズムによって12種類の色彩ファミリーが生成されます。',
        modeCustomDescription: 'それぞれの12種類の色彩ファミリーの基本色を編集します。',
        modeOfficialNote: 'Virgo Chromatic Foundation V1',
        modeOfficialNoteDescription: '12の公式基本色・OKLCHの10段階の色階',
        modeLinkedNote: '関連性の生成',
        modeLinkedNoteDescription:
          '共有のアンカーポイントを使用して、全部で12の色相ファミリーを生成します。',
        modeCustomNote: '独立した色彩ファミリー',
        modeCustomNoteDescription:
          '各カラーファミリーは、自分たちで編集可能な第6段階の基本色を使用しています。',
        officialControlsHint:
          '公式モードでは、Virgoの基本カラーパレットを使用します。「生成」に切り替えると、色相の範囲や分布曲線を調整できます。',
        customControlsHint:
          'カスタムモードでは、各ファミリーを直接編集できます。横方向の色相分布のパラメータは適用されません。',
        paletteAnchor: 'カラーパネルのアンカーポイント',
        paletteAnchorHint:
          '関連するカラーパレットを使用する際に、12種類のファミリーが生成されます。Virgo Designの公式な基礎カラーパレットは独立して保持されます。',
        colorModel: '色彩モデル',
        recommended: '推薦 OKLCH',
        hueSpread: '色相の範囲',
        distributionCurve: '分布曲線',
        familyEditorEyebrow: '独立編集',
        familyEditorTitle: '色彩ファミリーエディター',
        familyEditorDescription:
          '各カラーファミリーの基本色をそれぞれ調整します。各値は、その色階の第6階級として扱われます。',
      },
      preview: {
        eyebrow: 'プレビュー',
        title: '色彩の家族',
        paletteAnchor: 'カラーパネルのアンカーポイント',
        foundationEyebrow: '公式のベースカラーパネル',
        foundationTitle: '12の公式の基本色',
        foundationDescription:
          'この基本カラーパネルには、ブランド色が内蔵されておらず、青色も特権色として設定されていません。',
        customEyebrow: 'カスタムのベースカラーパレット',
        customTitle: '12個の独立した基本色',
        customDescription:
          '各家族の基本色は直接編集できますが、縦方向の色階調はアルゴリズムによって生成されます。',
        selectedFamily: '現在の色彩ファミリー',
        live: 'リアルタイム',
      },
      extensions: {
        swipeHint: '左右にスワイプして切り替えます。',
        algorithm: '生成アルゴリズム',
        brand: {
          eyebrow: 'ブランドカラーの基礎',
          title: 'ブランド',
          description:
            '独立した10段階の色相。公式の基本色は#1664F9です。基本色を変更した後、標準のOKLCHアルゴリズムを使用して、10段階の色板をリアルタイムで再計算します。',
          base: 'ブランドの基本色',
        },
        neutral: {
          eyebrow: 'ニュートラルカラーの基礎',
          title: '中性',
          description:
            '背景、表面、フレーム、テキストに使用される、10段階の冷色系グラフィックノンイエローカラーです。公式のベースカラーは#5E616Dです。',
          base: '中性の基本色',
        },
      },
      actions: {
        reset: 'リセット',
        explorePalette: '完全なカラーパネルを確認する',
      },
    },
    paletteGallery: {
      stepLabel: 'ステップ {{step}}',
      eyebrow: '02・探索',
      title: '流動する色彩',
      description:
        '12種の基本色彩のファミリー、そしてブランド色とニュートラル色を加えて、合計140種の基本色が存在します。任意のグループをクリックして、対応する10段階の色相を確認できます。',
      colorFamilies: '基本色彩グループ',
      baseColor: '基本色',
      tonalScale: '十段階の色合わせ',
      kinds: {
        chromatic: '基本色彩のファミリー',
        brand: 'ブランドカラーの基礎',
        neutral: 'ニュートラルカラーの基礎',
      },
      foundationLabels: {
        brand: 'ブランド',
        neutral: '中性',
      },
      families: {
        red: '赤い通路',
        vermilion: '朱色',
        orange: 'オレンジ',
        amber: '琥珀',
        yellow: '黄色',
        chartreuse: '黄色と緑色',
        green: '緑色通路',
        teal: '青緑色',
        blue: '青いチャンネル',
        indigo: '藍色',
        violet: '紫蘭',
        magenta: 'マゼルト',
      },
      exportFoundationColors: '基本色をエクスポートする',
    },
    colorExport: {
      eyebrow: '03・エクスポート',
      title: 'コードの生成',
      description:
        '現在の140個の基本色をエクスポートします。これには、いかなるセマティックテーマのマッピングも含まれていません。',
      format: 'エクスポート形式',
      scaleNaming: '色階の命名',
      copy: 'コピー',
      copied: 'コピーしました',
      copyFailed: 'コピーに失敗しました。再試行してください。',
      note: 'このエクスポートでは、現在の基本色のみが含まれています。正式なColor Semantic Tokenは、Tokens / Colorsにあります。',
    },
  },
  tokens: {
    navigation: {
      label: '変数ナビゲーション',
      sidebar: '変数のサイドバー',
      mobileLabel: 'モバイル端末の変数ナビゲーション',
      menu: '変数のカタログ',
      overview: '概要',
      foundations: '基本値',
      semantic: '意味論的変数',
    },
    overview: {
      title: 'デザイン：トークン',
      description:
        '基本スケールと意味的変数については、インターフェース内の色、レイアウト、間隔、動的効果などを統一して定義します。',
      foundationsDescription:
        '再利用可能なレイアウト、間隔、サイズ、形状、階層構造、および動的効果のスケール。',
      semanticDescription:
        '名前付きのキャラクターを通じて、基本値のインターフェース内での具体的な用途を定義します。',
      typographyDescription: 'フォントのキャラクター、文字サイズ、文字の重さ、行の高さ。',
      layoutDescription: '組織的なインターフェース要素の間隔やサイズの規格について使用されます。',
      shapeDepthDescription:
        'フレーム、丸みを帯びたエッジ、そして明るい/暗いモードに基づくシャドウの階層。',
      motionDescription: 'アニメーションの長さの尺度と、動きの滑らかさに関する曲線。',
      colorsDescription: '文字、表面、境界線、インタラクション、および状態の色やカラー設定。',
      semanticTypographyDescription:
        '文書、製品のインターフェース、およびコードのレイアウトにおける役割。',
    },
    colors: {
      title: '意味のある色',
      description:
        '同じセマンティックな語彙を使って、生産に利用できる2つのテーマに分けて解析します。実際のインターフェース、インタラクションの状態、情報のフィードバック、データの可視化において、各キャラクターをチェックします。',
      semanticRoles: '意味論的役割',
      colorGroups: '色のグループ',
      resolvedThemes: '解析テーマの設定',
      sourceTitle: 'トークンの出所',
      sourceDescription:
        '以下のすべての数値は、@virgo-design/tokensによって直接解析されています。これらは、インターフェースのレイアクティブ、インタラクションの状態、情報のフィードバック、およびデータの可視化をカバーしています。',
      previewEyebrow: '意味のある色',
      previewTitle: '解析されたテーマ',
      previewDescription:
        'プレビューはページの明暗モードに沿って行われます。「明暗対照」をオンにすると、2つのモードを同時に確認できます。',
      previewLabel: '意味のある色のプレビュー',
      compareThemes: '明暗対照',
      comparisonLabel: 'カラーセマティック：明るい色と暗い色のテーマの対比',
      themeLabel: 'テーマの解析',
      light: {
        title: 'ライト',
        description:
          '中性な日光色のキャンバスで、影を使って階層を表現し、より深い色合いを使用しています。',
      },
      dark: {
        title: 'ダーク',
        description:
          '石墨画布は、より明るい浮き層と淡い色の方向性を通じて、階層性を表現しています。',
      },
      groups: {
        interface: 'テキスト・表面・フレーム・アイコン・フィット',
        brand: 'ブランドとのインタラクション',
        status: '状態フィードバック',
        data: 'データ可視化',
      },
      interfaceDescription:
        '実際の製品インターフェースにおける、5つのセグメントの意味的色の組み合わせ。',
      brandDescription:
        '主色、ハイライト、タッチ、弱体化、リンク、前景色、および焦点色を含みます。',
      statusDescription:
        '実際の色と弱化された状態の組み合わせを確認してください。色の値は直接 Token から取得されます。実際の背景とテキストの比率は、WCAG AA 4.5:1の基準を満たす必要があります。',
      statusReview: {
        solid: '実色',
        subtle: '柔らかい色',
        families: {
          success: '成功',
          warning: '警告',
          danger: '危険な操作',
          info: '情報・メッセージ',
        },
        contrast: 'コントラスト',
        pass: 'AAは通過しました。',
        fail: 'AAは合格されませんでした。',
        unavailable: '評価されていない',
        solidUsage: '強い状態エリア・ツールチップ、実物のバッジ、状態のピル',
        subtleUsage: '低強調エリア・アラート、状態カード',
        indicator: '指示色の組み合わせ・アクセント/フォーゴント',
        indicatorUsage:
          'アクセントは、アイコンや指示ポイント、チェックフレームに使用されます。フォーグランドとアクセントを組み合わせることで、コンパクトな実体のマークが作成されます。テキストを表示する強調された領域には、solid/onSolidを使用します。',
      },
      dataDescription: '分類、連続性、および発散色は、データ自体を表現するためにのみ使用されます。',
      workspaceTitle: '設計レビュー',
      workspaceMeta: '製品チームと共有・ちょうど更新しました',
      documentTitle: 'セマンティックカラーの使用例',
      documentBody: '意味論的役割は安定しており、各テーマはそれらを異なる基本色で表現します。',
      documentMeta: '元情報には三級のテキストを、本文には二級のテキストを使用します。',
      placeholder: '協力者を招待する…',
      save: '招待する',
      disabledContent: 'アーカイブされたプロジェクトは読み取り専用の状態です。',
      quickActions: '迅速な操作',
      open: '開く',
      createProject: 'プロジェクトを作成する',
      hover: 'ホバー',
      active: '押す',
      selected: '現在のページ',
      linkExample: 'トークンの出所を確認する',
      fill: {
        default: '既定',
        hover: 'ホバー',
        active: '押す',
        selected: '現在のページ',
        'selected-hover': '選択して、ホバーする',
        disabled: '無効',
      },
      status: {
        success: '公開成功',
        successMessage: '変更は既に全員に表示されています。',
        warning: '確認する必要があります。',
        warningMessage: 'まだ2つのフィールドがあり、それらを処理する必要があります。',
        danger: '同期失敗',
        dangerMessage: '再接続してからもう一度試してください。',
        info: '新バージョンを発見',
        infoMessage: 'セマンティックな更新があります。',
      },
      data: {
        categorical: '顧客獲得の手段',
        sequential: '毎週の強度',
        diverging: '純粛変化',
        series: '一連のシリーズ',
        lowHigh: '低い → 高い',
        negativePositive: '負の方向　0　正の方向',
        loss: '損失',
        profit: '収益',
      },
      export: {
        eyebrow: '意味の導出',
        title: 'コードの生成',
        description:
          '正式な薄色と濃い色のカラーセマティックテーマから直接生成されたCSSカスタムプロパティです。',
        copy: 'コピー',
        copied: 'コピーしました',
        copyFailed: 'コピーに失敗しました。再試行してください。',
        note: 'このエクスポートは @virgo-design/tokens のテーマによって生成されました。Website-localのセマンティックマップは作成されていません。',
      },
    },
    typography: {
      title: '意味論的なレイアウト',
      description:
        '実際のコンテンツと製品のインターフェースの階層、そして@virgo-design/tokensによって直接解析される正式なドキュメントやインターフェースのレイアウトに関する情報です。',
      semanticTypography: {
        eyebrow: '意味論的なレイアウト',
        title: '文書とインターフェースのセマンティックレイアウト',
        description:
          '正式な文書やインターフェースのキャラクター引用のレイアウトには、基本的なスケールを重複して表示しないようにしています。',
        workspace: {
          title: 'ワークスペースの文書',
          description:
            'アプリ内のノートや共同編集する文書を、編集時も閲覧時も同じ組版で表示します。',
        },
        code: {
          title: 'コードのレイアウト',
          description:
            'コードの正文と説明のサイズは同じに設定されています。指定されていない場合は、文字の配置は引き続き継承されます。',
        },
        columns: {
          letterSpacing: '文字間隔',
          role: '意味論的トークン',
          fontFamily: 'フォントファミリー',
          fontSize: 'フォントサイズ',
          fontWeight: '文字の太さ',
          lineHeight: '行高',
        },
        document: {
          title: '文書のレイアウト',
          description: '文書の階層表示、長文の読み取り、および補足情報のレイアウトに使用されます。',
        },
        ui: {
          title: 'インターフェースのレイアウト',
          description:
            '製品レベル、コントロール、タグ、および高密度なインターフェースコンテンツのレイアウトに使用されます。',
        },
      },
      compositionPreview: {
        eyebrow: 'コンバインのプレビュー',
        title: '実際の排版シーン',
        description:
          '連続文書と実際の製品のインターフェースにおいて、レイアウトの階層、密度、および読み取りのリズムを確認します。',
        workspace: {
          caption: 'ホームラボ · 実験ノート 01',
          title: 'コンテキストスイッチの仕組み',
          intro:
            '1 つのコアで 2 つのタスクが実行を待っています。一方が CPU を譲ると、もう一方はどうやって中断した場所から再開できるのでしょうか。',
          heading: '中断した位置を記録する',
          body: 'カーネルは実行の再開に必要なレジスタを保存します。タスクは次に実行されるとき、自分のスタックを再び使います。',
        },
        document: {
          eyebrow: '文書のプレビュー',
          title: '文書の階層',
          description:
            '連続した文書や記事のレイアウトを通じて、実際の文脈の中で、タイトル、各レベルのタイトル、本文、および注釈を比較します。',
          kicker: 'Virgo Design · トークン',
          titleLargeSample: '明確なシステムにより、野心を持った仕事も簡単に行えます。',
          titleMediumSample: '耐久性のあるインターフェースのレイアウト基盤を構築する',
          lead: '文書に必要なのは、目を引くタイトルだけではありません。各段階のテキストは、注意を引くように設計されるべきであり、同時に読みやすく、自然な流れを保つことが重要です。',
          heading1: 'まず階層を構築し、その後で装飾を行います。',
          body1:
            '色や画像、動きの効果がページに表示される前に、レイアウトによってアイデアに構造が与えられています。信頼性の高いスケール設定により、読者は現在の位置や次に注目すべき内容を理解することができます。',
          heading2: '内容によって読書のペースを決めましょう。',
          body2:
            'タイトルは読みやすい入口を作り出し、本文は完全な論述を担うべきです。それらの間隔や比率は相互に関連しているべきであり、機械的な繰り返しではないべきです。',
          asideKicker: '読み方の原則',
          heading3: '各レベルは明確に保たれています。',
          body3:
            '同じ基盤は、力強い始まり、落ち着いた説明、そして読者が後に再度検索するであろう詳細を同時に支える必要があります。',
          heading4: 'スキャンを楽に行えるようにする',
          body4: '明確なタイトルの階層構造により、文書全体の構造を一目で把握できます。',
          heading5: '段落を快適に保つようにする',
          body5: '本文には、持続的かつ集中した読書を支えるための十分な呼吸のスペースが必要です。',
          heading6: '目的を持って注釈を使用する',
          body6:
            '補足情報は明確で読みやすくなければならず、同時に主要な物語と注意を奪うことなくなければなりません。',
          caption: '文書のレイアウト・セマンティックなレイアウトのトークン解析によって行われます。',
        },
        ui: {
          eyebrow: 'インターフェースのプレビュー',
          title: '製品のインターフェース階層',
          description:
            '実際の作業領域の設定インターフェースを通じて、表示内容、タイトル、本文、タグ、メタ情報、およびコントロールのテキストを比較して表示します。',
          workspace: 'ワークスペース',
          navigation: '作業エリアのナビゲーション設定',
          overview: '概要',
          members: 'メンバー',
          integrations: '統合',
          billing: '請求書',
          sidebarMeta: 'Virgo Design · チームプラン',
          settings: '設定',
          pageTitle: '作業エリアの設定',
          pageDescription: '管理チームの個人情報、アクセス権限、および協力に関するデフォルト設定。',
          save: '変更を保存します。',
          currentWorkspace: '現在の作業エリア',
          workspaceName: 'Virgo Design',
          workspaceMeta: '製品デザイン・最新に更新されました',
          activeMembers: '活発なメンバー',
          general: 'ユニバーサル',
          generalDescription: 'これらの情報は、ワークスペース全体でチームメンバーに表示されます。',
          workspaceLabel: '作業エリアの名前',
          workspaceHint: 'ナビゲーション、招待、およびリンクの共有に表示されます。',
          slugLabel: '作業エリアのウェブサイト',
          slugHint: 'virgo.design/workspaces/virgo-design',
          accessTitle: 'メンバーの訪問',
          accessDescription:
            '新しいメンバーは、その役割に応じて設定された権限に基づいてワークスペースに参加します。',
          private: '私有財産',
          restricted: '招待が必要です',
        },
      },
    },
    foundations: {
      typography: {
        title: 'レイアウトのスケール',
        description:
          'Virgo Designのフォントファイル、文字サイズ、文字の太さ、行の高さに関する基本規格。',
        fontFamily: 'フォントのキャラクター',
        fontResources: 'フォントリソースと多言語のプレビューを確認する',
        fontFamilyDescription:
          'Virgo Designの正式なSansとMonoフォントのロールオブ、およびそのバックアップスタッフ。',
        fontFamilyRoles: {
          sans: 'Sans',
          mono: 'Mono',
        },
        fontFamilyStack: 'フォントスタック',
        fontFamilySpecimen: 'Virgo Design\n使い方が自然にわかるツールを作る。',
        fontSize: 'フォントサイズ',
        fontWeight: '文字の太さ',
        fontWeights: {
          regular: '通常のもの',
          medium: '中',
          semibold: '半太字体',
          bold: '太字',
        },
        lineHeight: '行高',
        lineHeightDescription: '基本尺度・現在の4段階の行の高さのトークン、およびその正確な数値。',
        lineHeightSample: {
          first: '基礎材料',
          second: '組み合わせ可能な状態を維持する。',
        },
      },
      layout: {
        title: '間隔とサイズ',
        description:
          '間隔は、エレメント間の距離を制御し、サイズはオブジェクト自体の寸法を制御します。',
        spacing: '間隔',
        spacingDescription:
          'パディング、マージン、ギャップ、そして空間的なリズムに関するファウンダー値。',
        sizing: 'サイズ',
        sizingDescription:
          '将来のアイコン、コントロール、アバター、ハンドルなどに使用するための、元の寸法です。',
        preview: {
          eyebrow: 'スケールのプレビュー',
          title: 'スケールのプレビュー',
          description:
            '中性の空間とサイズの例を通じて、現在の間隔やサイズの基本尺度を直感的に示します。',
          sample: '内容',
          spacing: {
            title: '間隔',
            description:
              '内間隔と間隔の例を通じて、単一の基本数値とその組み合わせの関係を示します。',
            padding: '内側の余白の比較',
            gap: '間隔の比較',
            combinations: '間隔の組み合わせ',
            combinationValues: '内側の余白：{{padding}} · 間隔：{{gap}}',
          },
          sizing: {
            title: 'サイズ',
            description:
              '以下の例は、スケール関係を示すためのものであり、正式なコンポーネントの意味を定義するものではありません。',
            heights: '高度の違い',
            icons: 'クラスアイコンのサイズ比較',
            objects: '小型オブジェクトのサイズ比較',
            mediumLargeObjects: '中型と大型のオブジェクトのサイズ比較',
          },
        },
      },
      shapeDepth: {
        title: '形状と階層',
        description:
          '表面を構成するためのフレーム、丸みを帯びたエッジ、そしてテーマに応じて調整される階層的な素材については、ここではコンポーネントのセマンティクスを割り当てていません。',
        borderWidth: 'フレームの幅',
        borderStyle: 'フレームのスタイル',
        radius: '丸みを帯びた形',
        elevation: '階層',
        elevationDescription:
          '6段階の安定した深さの階層構造で、具体的な影の表現は現在のテーマに応じて調整されます。',
        preview: {
          eyebrow: 'スケールのプレビュー',
          title: 'スケールのプレビュー',
          description:
            '中性の境界と丸みを伴った例を通じて、現在のフレームと丸みの基本的なスケールを直感的に示します。',
          disclaimer:
            '以下の例は、スケール関係を示すためのものであり、正式なコンポーネントの意味を定義するものではありません。',
          border: {
            title: 'フレーム',
            description: '同じ形状の枠の幅やデザインを比較してみてください。',
            widths: 'フレームの幅の比較',
            styles: 'フレームのスタイル比較',
          },
          radius: {
            title: '丸みを帯びた形',
            description:
              '小型および中型のオブジェクトにおいて、円形のカーテン角度を比較し、完全な円形のカーテンを個別に表示します。',
            small: '小型の形状は丸みを帯びています。',
            medium: '中型の表面は丸みを帯びています',
            full: '完全な丸みを帯びた形',
          },
        },
        depthPreview: {
          eyebrow: 'スケールのプレビュー',
          title: '階層',
          description:
            '中性の表面的な例を通じて、六段階の安定性レベルが現在のテーマ下でどのように表れるかを直感的に示します。',
          disclaimer:
            '以下の例は、スケール関係を示すためのものであり、正式なコンポーネントの意味を定義するものではありません。',
          elevation: {
            title: '階層',
            description:
              '全く同じ中性な表面の上で、現在のテーマの階層の影のみを変更して比較を行います。',
            scale: '階層の比較',
            layered: '階層の比較',
          },
        },
      },
      motion: {
        title: '動的な効果',
        description:
          '短い時間で構成された、ゆっくりと動く素材です。ウェブサイトにおけるこのようなアニメーションは、基本的な動き効果には該当しません。',
        duration: '持続時間の尺度',
        durationDescription: '共通の時間尺度を通じて、6つの段階の持続時間を直接比較する。',
        easing: '緩やかな動きの曲線',
        easingDescription: '各曲線は、同じ時間と進行度の軸を使用しており、直接比較が容易です。',
        disclaimer:
          '以下の例は、時間のスケールや動きのカーブのみを示しており、インタラクティブな意味合いは定義されていません。',
        axes: {
          time: '時間',
          progress: '進捗状況',
        },
      },
    },
  },
  examples: {
    standalone: {
      label: '{{id}} の例',
    },
    steps: {
      copy: {
        title0: '手順',
        description0:
          '順序立てられた手順の説明、業務の進捗状況、および選択可能な手順の操作について。',
        stage1: '作成する',
        stage2: '探求する',
        stage3: 'エクスポート',
        task1: '基本色を選択する',
        task2: 'コントラストの比較',
        task3: 'カラーパレットのコピー',
        label: '色のワークフロー',
      },
    },
    carousel: {
      copy: {
        title0: '内容と完全なサンプルエリア',
        description0:
          '軽量なコンテンツでは、loopやautoPlay、intervalを使用します。完全なページでは、wheelとstackBelowを使用します。切り替え時には、下書き状態を保持し、現在のページでは操作できません。方向キーは視界の操作のみを担い、入力フィールドには介入しません。ポップアップやフォーカスがページに入ると、ループ再生が一時停止します。また、Playbackを使って再生を一時停止することもできます。',
        highlights: '例文集選',
        highlightTitle: '内容はあなたが決めます。',
        highlightBody: '異なる例文内容は、同じナビゲーション構造を使用しています。',
        editor: 'インタラクティブな例示エリア',
        project: '項目例示エリア',
        team: 'グループ分けの例のエリア',
        draft: '下書き {{index}}',
        initialDraft: 'ずっと保持している下書き',
        preserved: 'フィールドを変更した後、切り替えてから再び入力すると、入力内容は保持されます。',
        slide: '第 {{index}}ページに移動する',
      },
    },
    collapsible: {
      copy: {
        title0: '展開・収納',
        description0:
          'コンテンツの動き：「collapse」 – コンテンツの自然な高さに沿ったスムーズな遷移。折りたたまれた状態のコントロールは操作不可能となり、動的効果の設定も抑えられます。',
        trigger: '色の詳細',
        content: '内容を展開し、通常の文書エリアを維持します。',
      },
    },
    timeline: {
      copy: {
        created: '事件A',
        createdHint: '例示的なイベント説明。',
        review: '事件B',
        reviewHint: '補足的な出来事の説明。',
        release: '事件C',
        title0: '事件と時間',
        description0: '生のリストとtimeの意味性は、読み取り順序を保持しています。',
        title1: 'コンパクトカスタマイズされた指示符',
        description1: '既存のアイコンを組み合わせて時系列を表示します。',
      },
    },
    calendar: {
      copy: {
        selected: '選択された日付',
        month: '表示される月',
        title0: 'ローカライズされた月のナビゲーション',
        description0: '焦点ナビゲーションでは、日付を選択することはありません。',
        title1: '範囲と利用できない日付',
        description1: '制御された月間ナビゲーションと利用できない週末。',
        title2: '基本カレンダーパネル',
        description2:
          '容器に満たされたカレンダーパネルで、年や月を選択することができ、月表示と年表示を切り替えることができます。',
      },
    },
    datePicker: {
      copy: {
        title2: '日付の範囲',
        description2:
          '2つの隣接する月には共通の日付範囲があります。また、開始日と終了日を直接入力することもできます。',
        rangeLabel: '作成時期の範囲',
        endDate: '終了日',
        rangeHint:
          'まず、開始日を選択し、次に終了日を選択します。2回目の選択では、完了する範囲を指定します。',
        label: '期限',
        hint: '2026年10月から12月の期間を選択してください。',
        readonly: '読み取り専用の日付',
        disabled: '禁止日付',
        title0: 'カレンダーフルースラムに入力する',
        description0: '生年月日の入力とカレンダーの選択は、共通の値を共有します。',
        title1: '読み取り専用/日付の禁止',
        description1: '全体の選択框は、Fieldの状態を継承します。',
      },
    },
    timePicker: {
      copy: {
        label: '開始時間',
        hint: 'オフィス時間：09:00–18:00。現地時間です。タイムゾン変換は行われません。',
        seconds: '秒単位の時間',
        readonly: '読み取り専用の時間',
        disabled: '禁止時間',
        title0: 'ローカルタイムと精度',
        description0: '値の表示形式はHH:mmを使用し、元のmin/max/stepの形式を保持します。',
        title1: '秒とフィールドの状態',
        description1:
          'showSecondsを使用し、オプションで空行や完了の操作を行っても、ネイティブのstep設定によって精度を保つことができます。',
      },
    },
    colorPicker: {
      copy: {
        simple: '簡易な色選びツールを開く',
        title3: '簡潔なHEXパネル',
        description3:
          '内蔵型のコンパクトパネルを搭載しており、彩度、明度、色相、およびHEX編集機能を提供します。',
        value: '色の値を開いて、色を選ぶためのツールを使う。',
        swatch: '色块の抽出ツールを開いてください。',
        opacity: '不透明度',
        format: '色のフォーマット',
        red: '赤い通路',
        green: '緑色通路',
        blue: '青いチャンネル',
        title2: '色块と色値のトリガー',
        description2:
          '2種類のトリガーは、HEX/RGBの編集機能や色相、不透明度の制御を共有しています。',
        open: '色を取り出すためのツールを開いてください。',
        panel: '色選択器',
        hex: 'HEXカラー',
        saturation: '飽和度',
        brightness: '明度',
        hue: '色相',
        label: '強調色',
        hint: '内蔵パネルやプレセットカラーパネルから色を選択します。',
        readonly: '読み取り専用の色',
        disabled: '禁止されている色',
        title0: '色の選択パネルとカラーパネル',
        description0: 'HEX値は、内蔵パネルや色値トリガー、カラーパネルと接続されています。',
        title1: 'サイズと読み取り不可能な状態',
        description1:
          'フィールドの状態により、ネイティブの色の選択やカラーパッドの変更が制限されます。',
      },
    },
    slider: {
      copy: {
        label: '音量の大きさ',
        hint: '方向キーを使って調整し、HomeとEndの位置を範囲の端に合わせます。',
        step: 'ステップサイズは2です',
        readonly: '読み方の量だけ',
        disabled: '音量を禁止する',
        title0: '制御された数値',
        description0: '数値の変化は、例による管理です。',
        title1: '歩幅と状態',
        description1: '生起範囲の制約、および読み取り専用/無効なコンビネーション。',
        title2: '範囲と区内の数値',
        description2:
          '2つか3つの順序付きスライダーがあり、それぞれが隣接する値のキーボードの制約を守っています。',
        minimum: '最小値',
        current: '現在',
        maximum: '最大値',
        interval: '範囲',
        bounded: '区内の数値',
      },
    },
    dialog: {
      copy: {
        editWorkspace: '編集例示エリア',
        workspaceSettings: '例えば、セッティング設定',
        updateTheNameShownThroughoutVirgoDesign: '更新された例の値。',
        workspaceName: '例えば、エリアの名前は',
        cancel: 'キャンセル',
        saveChanges: '変更を保存します。',
        open: '開く',
        dialog: 'ダイアログボックス',
        chooseTheSmallestDialogThatComfortablyFitsTheTask:
          'タスクを快適に収容できる最小のダイアログボックスを選択してください。',
        dialogContentScalesWithoutChangingItsBehavior:
          'ダイアログボックスの内容はサイズに応じて変化しますが、動作は一貫しています。',
        done: '完了',
        dialogSizes: 'ダイアログのサイズ',
        smallMediumAndLargeDialogsShareTheSameAnatomyAnd:
          '小規模、中規模、大規模のダイアログボックスは、同じ構造と動作を共有しています。',
        formDialog: 'フォームのダイアログボックス',
        controlledStateLetsFormSubmissionCloseTheDialogAfterHandling:
          '制御状態では、フォームの処理が完了した後にダイアログボックスを閉じることができます。',
        openDialog: 'ダイアログボックスを開く',
        inviteCollaborators: '項目を確認する',
        shareThisWorkspaceWithPeopleOnYourTeam:
          'このダイアログボックスには、例文とコントロールが含まれています。',
        invitationsUseEachCollaboratorSWorkspaceEmailAddress:
          'コントロールとその説明は関連性を保っています。',
        continue: '続けてください。',
      },
      details: {
        virgoWorkspace: '例示値',
      },
    },
    drawer: {
      copy: {
        closeDrawer: '引き出しを閉じる',
        openInspectorAnatomy: 'チェッカー構造を開いてみる',
        inspectorAnatomy: 'チェッカーの構造',
        scrollTheBodyToReviewAllFields:
          '本文をスクロールして、すべてのフィールドを確認してください。',
        inspectorField: 'チェッカーフィールド',
        aDetailForTheCurrentSelection: '：現在選択されている詳細。',
        cancel: 'キャンセル',
        done: '完了',
        editWorkspace: '編集例示エリア',
        workspaceDetails: '例示エリアの詳細',
        updateTheNameShownThroughoutTheWorkspace:
          '例示領域に表示されている名前を更新してください。',
        workspaceName: '例えば、エリアの名前は',
        saveChanges: '変更を保存します。',
        workspace: '例示エリア：',
        openNonModalInspector: '非モダムエディターを開く',
        inspector: 'チェッカー',
        theCanvasRemainsAvailableBehindThisPanel:
          'このパネルの後ろにあるキャンバスは、まだ操作可能です。',
        inspectTheSelectionWithoutAModalOverlay: 'モーダルを開かずに選択内容を確認します。',
        canvasAction: 'キャンバスの操作',
        canvasActions: 'キャンバス操作回数：',
        open: '開く',
        a: 'A',
        panelEnteringFromThe: 'パネルが入る位置：',
        edge: '端緒。',
        drawerBehaviorFocusAndDismissalComeDirectlyFromTheDialog:
          'ドロワーの行動、焦点、および閉じる操作は、Dialogプリミティブを直接再利用しています。',
        screenEdges: '画面の端',
        eachDrawerIsIndependentlyTriggeredFromOnePhysicalEdge:
          '各引き出しは、物理的なエッジから独立して起動可能です。',
        panelSizes: 'パネルのサイズ',
        sideDrawersUseWidthTopAndBottomDrawersUseHeight:
          'サイドの引き出しの使用幅、上部と下部の引き出しの使用高さ。',
        scrollableBody: 'スクロール可能な本文',
        headerAndFooterStayStableAroundAnIndependentlyScrollingBody:
          'タイトル欄と下部は、本文を独立してスクロールする際に安定して存在します。',
        controlledForm: '制御されたフォーム',
        saveHandlesTheFormAndThenClosesThisDrawerOnly:
          'フォームを保存する前に、まずそのフォームを処理してから、この引き出しを閉じます。',
        nonModalInspector: '非モダムのチェッカー',
        keepTheSurroundingWorkspaceDirectlyInteractive:
          '周囲の例示領域との直接のインタラクションを保持する。',
        openSettings: '設定を開く',
        workspaceSettings: '例えば、セッティング設定',
        configurePreferencesForThisWorkspace: 'この例のエリアの設定を指定します。',
        compactNavigation: 'コンパクトナビゲーション',
        useLessSpaceForPrimaryNavigation:
          'ホームページのメインナビゲーションが占めるスペースを減らす。',
        save: '保存',
      },
      details: {
        virgoWorkspace: '例示値',
        valueDrawer: '{{v0}} 引き出し',
      },
    },
    popover: {
      copy: {
        clickForDetails: '詳細情報を表示するには、このボタンをクリックしてください。',
        projectNotes: '項目備考',
        useTabToMoveThroughControlsAndEscapeToReturn:
          'Tabキーを使ってコントロール間を移動し、Escapeキーを押して元に戻る。',
        previewNote: '预览メモ：',
        addANote: '備考を追加する',
        done: '完了',
        workspaceProfile: '例示エリアの詳細',
        vd: 'EX',
        aCustomAvatarTriggerRenderedWithoutVirgoButton:
          'カスタムアイコンフィルターを使用してレンダリングを行い、Virgo Buttonは使用しない。',
        disabledPopover: '無効なポップオーバー',
        unavailable: '使用できない',
        editWorkspace: '編集例示エリア',
        editWorkspaceSettings: '編集例示的な区域設定',
        workspaceSettings: '例えば、セッティング設定',
        workspaceName: '例えば、エリアの名前は',
        notifyWorkspaceMembers: '例示オプションを有効にする',
        cancel: 'キャンセル',
        saveChanges: '変更を保存します。',
        workspace: '例示エリア：',
        nextControl: '次のコントロール',
        hoverForDetails: 'ホバーして詳細を確認する',
        sharingSettings: '例示的な設定',
        sharingSettingsPanel: '例示的な設定パネル',
        sharing: '例：',
        visibility: '可視性：',
        changeVisibility: '可視性の変更',
        twelvePopoverPlacements: '十二のポジション',
        scrollOrResizeToSeeThePanelFollowItsTrigger:
          'サイズをスクロールしたり調整したりしてみてください。パネルがトリガーに沿って動くのを確認できます。',
        clickDetails: '詳細をクリックしてください',
        aNonModalPanelStaysConnectedToItsTrigger:
          '非モダンなパネルは、トリガーと連携して保持されます。',
        hoverDetails: 'ホバー詳細',
        theRootPreventsDisclosureWhileDisabled: '禁止時に、ルートノードの展開が阻止されます。',
        customTrigger: 'カスタムトリガー',
        aNativeButtonForwardsAllTriggerPropsAndRef:
          'プリミティブボタンは、すべてのトリガー属性とrefを転送します。',
        editInContext: 'その場で編集する',
        saveUpdatesTheExampleSOwnStateAndReturnsFocus:
          '更新後の例の状態を保存し、焦点をトリガーに戻します。',
        placementAndOffset: '位置とオフセット',
        twelvePositionsWithA12pxOffsetAndOptionalArrow:
          '12個の位置があり、12pxのオフセットと選択可能なアレイキャラクターが用意されています。',
        nestedMenu: 'ネストされたメニュー',
        escapeClosesTheChildMenuBeforeItsParentPanel:
          'エスケープでは、まずサブメニューを閉じてから、父パネルを閉じます。',
        workspaceDetails: '例示エリアの詳細',
        aSharedSpaceForYourTeamSDesignsComponentsAnd: 'タイトルと説明が含まれた例文内容です。',
        gotIt: 'わかったよ',
      },
      details: {
        virgoWorkspace: '例示値',
        private: '私有財産',
        team: 'グループ分け',
        public: '公開',
      },
    },
    tooltip: {
      copy: {
        workspaceSettings: '例えば、セッティング設定',
        openWorkspaceSettings: '例示的な区域設定を開きます',
        settingsOpened: '開封回数の設定：',
        toggleDetails: '切り替えの詳細',
        theDescriptionChangesWithoutClosingTheTooltip:
          '原位変化の説明を行います。プロンプトを閉じないようにします。',
        aLittleMoreContext: 'より多くのコンテキスト情報',
        moveIntoThisTextToKeepReading: 'このテキストエリアに入力し、続けて読んでください。',
        aCustomCursorAnOrdinaryTooltip: 'カスタムカーソンと通常のツールチップ。',
        copyLink: 'リンクのコピー',
        copyAShareableLink: 'コピーすることで、共有リンクを入手できます。',
        customViolet: 'カスタム紫色',
        customBackgroundAndForeground: '背景色と前景色をカスタマイズ。',
        rtlPreview: 'RTLプレビュー',
        workspaceDetails: '作業エリアのサイズ・例示エリアの詳細',
        disabledTooltip: '禁止のヒント',
        unavailable: '使用できない',
        changingDescription: '動的な記述',
        instantPreview: '即時プレビュー',
        noHoverDelayForThisExample: 'この例では、ハイライトの遅延はありません。',
        showArrow: '矢印を表示する',
        twelveTooltipPlacements: '12のヒントの位置',
        tooltip: 'ヒント',
        smallTooltip: '小さなヒント',
        compactDescription: '簡潔な説明',
        mediumTooltip: '中型のヒント',
        defaultDescription: 'デフォルトの説明',
        smoothTransition: '滑らかなトランジションパス',
        exploreYourWorkspace: '探索エリアを確認します。',
        description: '記述',
        cursorIntegration: 'カーソル統合',
        theCursorProviderOwnsTheCustomVisualAndEnablesPointer:
          'カーソルプロバイダーの設定では、カスタムビジュアライズ機能を使用し、ポインターの追従機能も有効にします。ツールトップの機能については、既存のAPIを維持します。',
        hoverAndFocus: 'ホバーリングとフォーカス',
        keyboardFocusOpensImmediatelyEscapeDismissesTheDescription:
          'キーボードのフォーカスを即座にオンにし、エスケープを押して説明を閉じます。',
        noHoverDelay: 'フリーフロー無しの遅延',
        optIntoImmediatePointerFeedback: '即時の指標フィードバックを有効にします。',
        disableOnlyTheDescriptiveOverlay: '浮層の描写をのみ禁止する。',
        smoothHandoff: 'スムーズな切り替え',
        moveBetweenTheButtonsWithoutARepeatedHoverDelay:
          'ボタン間を移動する際、繰り返すホバー待ちの処理は不要です。',
        placementAndArrow: '位置と矢印',
        thePublicArrowOptionRemainsIndependentOfPlacement:
          '公開する矢印のオプションは、位置とは独立して設定されます。',
        semanticTones: '意味の色合い',
        eachSemanticSolidHasACorrespondingOnSolidForeground:
          '各種セマティックな純色には、それに対応する on-solid の前景があります。',
        customTone: 'カスタムカラー',
        setTheBackgroundAndForegroundTogetherUsingExistingPaletteTokens:
          '既存のカラーマップトークンを使用して、背景と前景を一括して設定します。',
        realControl: '実際のコントロール',
        theTooltipDescribesAnActionWithoutConsumingIt:
          'ヒントは操作の説明を目的とし、操作を遮断することはありません。',
        changingContent: 'ダイナミックコンテンツ',
        theDescriptionGrowsWhileOpenTheTimerIsOwnedAnd:
          '説明：開くときにサイズが増加し、タイマーはこの例に基づいて作成およびクリアされます。',
        logicalDirection: '論理的な方向',
        aLocalRtlContextResolvesLogicalStartAlignment:
          'ローカルなRTLコンテキスト解析ロジックは、開始位置が整列しています。',
        contentSizes: '内容のサイズ',
        descriptionSizeIsIndependentOfTheTriggerButtonSize:
          '記述するサイズは、トリガーバツェンのサイズとは独立しています。',
        feedbackOnActivation: 'フィードバックの有効化',
        keepTheDescriptionOpenWhileItsActionLabelChanges:
          'タグの操作が変わったとき、説明は開いたままにします。',
        hoverOrFocusMe: 'ここにホバーするか、焦点を当てる',
        smallDetailsRightWhereYouNeedThem: '必要な箇所に詳細を記載してください。',
      },
      details: {
        hideDetails: '詳細を隠す',
        showDetails: '詳細を表示する',
        workspaceDetailsAreReadyTheTooltipKeepsItsArrowConnected:
          '例示エリアの詳細は準備完了です。説明の文字数が変動する場合でも、ポインタは引き続き連結された状態を維持します。',
        workspaceDetails: '例示エリアの詳細',
        overview: '概要',
        members: '項目',
        activity: '活動',
        settings: '設定',
      },
    },
    toast: {
      copy: {
        dismissNotification: 'メッセージを閉じる',
        show: '表示される',
        statusNotifications: '状態メッセージ',
        notification: 'メッセージ #',
        usesSemanticStatusTokens: 'セマンティック状態のトークンを使用します。',
        positionedNotifications: '位置情報のメッセージ',
        thisExamplePositionsItsViewportInsideTheCanvas:
          'この例では、視界をキャンバー内に配置します。',
        addTwoToasts: '2つのメッセージを追加する',
        stackedNotifications: 'スタックメッセージ',
        hoverOrFocusToPauseItsTimer:
          'ホバーまたはフォーカス機能は、タイムキーパーを一時停止できます。',
        archiveWithUndo: 'アーカイブし、取消機能もサポートしています。',
        archiveNotifications: 'アーカイブメッセージ',
        documentArchived: '文書はアーカイブされました。',
        youCanUndoThisAction: 'この操作を取り消すことができます。',
        undo: '撤回',
        statusVariants: '状態のバリエーション',
        semanticStatusAndLiveAnnouncementsInALocalPreviewViewport:
          '局部プレビューの視界内のセマンティック状態と、リアルタイムでの放送。',
        actionAndDismissal: '操作と閉じる',
        theApplicationOwnsTheUndoActionAndReplayControl:
          'アプリケーションは、取消操作と再実行の処理を行います。',
        stackingAndTimers: '積み重ねとタイムキング',
        hoverOrFocusAToastToPauseOnlyItsRemaining:
          '特定のメッセージをハイライトまたはフォーカスすると、そのメッセージの残りの表示時間だけが一時停止します。',
        viewportPlacement: '視点の位置',
        aPositionedPreviewCanvasContainsAllSixViewportPlacements:
          '位置指定のプレビューブランニングでは、全6つの視点が収まる位置が表示されます。',
        yourDocumentMovedToTheArchive: '文書はアーカイブに移動しました。',
      },
      details: {
        notification: 'メッセージ',
        documentIsArchived: '文書はアーカイブされました。',
        documentIsInYourWorkspace: '文書は、例示エリア内にあります。',
      },
    },
    floatingAction: {
      copy: {
        settingsUnavailable: '設定が使用できない',
        quickActions: '迅速な操作',
        openDashboard: 'ビューAを開く',
        showHelp: 'ヘルプを表示する',
        selected: '選択済み：',
        actionVariants: '操作のバリエーション',
        fourEmphasisLevelsUseTheSameCircularActionAnatomy:
          '4種類の強調レベルは、同じ円形の操作構造を共有しています。',
        disabledAction: '禁止されている操作',
        theDisabledStateStaysVisibleButCannotExecuteAnAction:
          '禁止状態は表示されるが、操作は行えない。',
        controlledActionGroup: '制御された操作グループ',
        choosingAnActionUpdatesLocalFeedbackAndClosesThisGroup:
          'この操作を選択して、部分的なフィードバックを更新し、この操作グループのみをオフにします。',
        expansionDirections: '展開方向',
        placementChoosesWhereThisActionGroupExpandsRelativeToIts:
          '配置とは、操作グループがトリガーに対してどの位置に配置されるかを決定するものです。',
        help: '助ける',
      },
      details: {
        chooseAnAction: '操作を選択してください。',
        dashboard: 'ビューA',
        help: '助ける',
        toggleValueActions: '{{v0}} 操作の切り替え',
        valueActions: '{{v0}} 操作',
        valueSettings: '{{v0}} の設定',
      },
    },
    command: {
      copy: {
        noMatchingCommands: 'マッチするコマンドはありません。',
        openDashboard: 'ビューAを開く',
        switchWorkspace: 'エリアを切り替える例',
        openPreferences: 'パーソナル設定を開く',
        unavailableCommand: '命令を使用できない',
        openCommandPalette: 'コマンドパネルを開く',
        focusTheButtonThenPressCtrlK:
          'フォーカスボタンをクリックした後、⌘/Ctrl Kを押してください。',
        searchCommandPalette: '検索コマンドパネル',
        typeACommand: 'コマンドを入力してください…',
        selected: '選択済み：',
        prefixFilter: '接頭字によるフィルタリング',
        tryPref: 'オプション-Bを試してみてください…',
        noPrefixMatch: 'マッチするプレフィスがありません。',
        searchInlineCommands: '検索行内のコマンド',
        searchCommands: '検索コマンド…',
        inlineCommandList: '業界内の命令リスト',
        searchByLabelOrKeywordTheSelectedValueIsLocal:
          'タグやキーワードで検索する；選択された値を部分的なフィードバックとして使用します。',
        dialogPalette: 'ダイアログボックスのコマンドパネル',
        focusThisExampleThenPressCtrlKOrUseIts:
          'この例に焦点を当てた後、⌘/Ctrlキーを押すか、ボタンを使用してください。',
        customFilter: 'カスタムフィルタリング',
        matchTheBeginningOfEachCommandValue: '各コマンドの値の開始部分を一致させます。',
        heroCommandSearch: 'メイスエルコマンド検索',
      },
      details: {
        workspace: '使用例',
        settings: '設定',
        noCommandSelected: 'まだ命令を選択していません。',
        none: '無',
      },
    },
    cursor: {
      copy: {
        hoverOrFocus: 'ホバーするか、焦点を合わせる',
        oneTooltipTwoAnchorModes: '1つのツールトップ、2種類のアンカーポイントモード。',
        elementAnchor: '要素のアンカーポイント',
        pointerFollow: '指標に従って',
        yourOwnVisualTheSamePointerInfrastructure:
          'カスタムビジュアライズ、共通のポインタ基礎能力。',
        customCrosshair: 'カスタムの十字マウスカーソー',
        moveYourMouseThroughThisSurface: 'マウスをこの表面の上に移動させてください。',
        aPreciseLittlePointer: '小さくて正確な指針',
        viewportCoordinatesUpdateWithoutRenderingThisTree:
          '視点座標の更新により、このコンポーネントツリーを再レンダリングする必要はありません。',
        virgoCursorWithinThisScope: 'この範囲内ではVirgoカーソンを使用します。',
        outerScope: '外側の作用域',
        nativeCursorInThisNestedRegion:
          'このネストされたエリアでは、ネイティブのカーソンを使用しています。',
        outsideAllProviders: 'すべてのプロバイダー以外',
        px: 'px',
        a: 'A',
        pxCursorWithContextCloseBehind: 'pxカーソルにより、コンテキストが直後に表示されます。',
        moveAcrossTheButtonThenTryTabAndEscape:
          'ボタンを移動させた後、再びTabキーとEscapeキーを試してみてください。',
        exploreWithYourPointer: '指標を使って探索する',
        contextThatFollowsYourIntent: '操作に応じて、コンテキストが表示されます。',
        defaultVirgoCursor: 'デフォルトのVirgoカーソル',
        aSoftGlassPointerWithNativeMouseTargeting:
          '原生のマウスポジショニング機能を備えた、柔らかいガラス製のポインタです。',
        threeSizes: '3種類のサイズ',
        small16pxMedium20pxByDefaultAndLarge24pxEach:
          '小さなサイズは16px、中サイズはデフォルトで20px、大きなサイズは24pxです。各サイズは、ポインターのホットスポットに合わせて設定されています。',
        customCursor: 'カスタムカーソル',
        replaceTheVisualAndSetItsPixelHotspot: '視覚を交換し、ピクセルホットスポットを設定します。',
        providerScope: 'プロバイダー領域',
        nestedScopesOwnTheirPointerDisabledRegionsRestoreTheNative:
          'ネストされたスコープ管理は、各ポインタを独立して扱い、無効な領域では元のカーソルが復元されます。',
        cursorTooltipFollow: 'カーソルとツールチップが追従する',
        theTooltipConsumesMouseCoordinatesTabStillAnchorsToThe:
          'ツールトップではマウスの座標を使用し、Tabキーを押してもまだボタンがアンカリングされている状態です。',
        elementAnchorVsPointerFollow: '要素のアンカーポイントとポインターの追従',
        theSameTooltipCompositionWorksInBothModes:
          '同じツールチップの組み合わせは、2つのモードをサポートしています。',
        reusablePointerFeedback: '再利用可能なポインタのフィードバック',
        cursorFollowerAndThePointerStoreAlsoSupportCanvasAnd:
          'Cursor.Followerおよびポインタの保存も、キャンバスやエディターのフィードバックをサポートしています。',
        followYourCuriosity: '自由に探求する',
        aLittleContextCloseBehind: '文脈はその後に続いています。',
      },
      details: {
        default: '・ デフォルト',
      },
    },
    menuSystem: {
      copy: {
        actions: '操作',
        new: '新規作成',
        rename: '名前を変更する',
        paste: '貼付',
        export: 'エクスポート',
        image: '画像',
        share: '共有',
        copyLink: 'リンクのコピー',
        copySelection: '選択範囲のコピー',
        delete: '削除',
        heroDocumentContext: '主サンプル文書のコンテキスト',
        document: '文書',
        rightClickHereShiftF10: 'ここを右クリックする・Shift+F10',
        documentActions: '文書操作',
        heroApplicationActions: '主サンプルアプリケーション操作',
        file: 'ファイル',
        save: '保存',
        edit: '編集',
        undo: '撤回',
        redo: '再作業',
        view: 'ビュー',
        showToolbar: 'ツールバーを表示する',
      },
      details: {
        new: '新規作成',
        rename: '名前を変更する',
        exportPdf: 'PDF形式にエクスポートする',
        exportPng: 'PNG形式にエクスポート',
        exportSvg: 'SVGをエクスポートする',
        copyLink: 'リンクのコピー',
        copySelection: '選択範囲のコピー',
        delete: '削除',
      },
    },
    menu: {
      copy: {
        actions: '操作',
        new: '新規作成',
        rename: '名前を変更する',
        paste: '貼付',
        export: 'エクスポート',
        image: '画像',
        share: '共有',
        copyLink: 'リンクのコピー',
        copySelection: '選択範囲のコピー',
        delete: '削除',
        viewOptions: 'ビューオプション',
        showGrid: 'グリッドを表示する',
        showGuides: '参照線を表示する',
        grid: 'グリッド',
        zoomOptions: 'スケールオプション',
        zoom: 'スケール',
        select: '選択器',
        unavailable: '使用できない',
        actionsAndSubmenus: '操作とサブメニュー',
        exploreExportImageEscapeReturnsOneLevelAtATime:
          '探索・エクスポート → 画像；エスケープは毎回1層分を復元します。',
        checkboxPreferences: 'チェックを入れる傾向',
        aPersistentPreferenceDoesNotCloseTheMenuAfterSelection:
          '持続的に有効な設定を選択した後、メニューは閉じません。',
        radioPreferences: '単選の好み',
        keepOneSelectedValueInsideAPersistentMenuGroup:
          '継続的に開いているメニューグループ内で、一つの選択肢を保持します。',
        menuDensity: 'メニューの密度',
        rowsInheritTheRootSizeAndActiveTheme:
          '行の継承する根ノードのサイズを、現在のテーマのサイズに合わせます。',
      },
      details: {
        on: '開始する',
        off: '閉じる',
        new: '新規作成',
        rename: '名前を変更する',
        exportPdf: 'PDF形式にエクスポートする',
        exportPng: 'PNG形式にエクスポート',
        exportSvg: 'SVGをエクスポートする',
        copyLink: 'リンクのコピー',
        copySelection: '選択範囲のコピー',
        delete: '削除',
        chooseAnAction: '操作を選択してください。',
        chooseAMenu: 'メニューを選んでください。',
        valueSelected: '{{v0}}を選択しました。',
      },
    },
    contextMenu: {
      copy: {
        canvasPreferences: 'キャンバスの好み',
        canvasPreferencesRightClick: 'キャンバスの好み・右クリック',
        snapToGrid: '吸着グリッド',
        showGuides: '参照線を表示する',
        canvasUnits: 'キャンバス単位',
        canvasUnitsRightClick: 'キャンバス単位・右クリック',
        units: '単位',
        pixels: 'ピクセル',
        points: '点',
        units9: '単位：',
        actions: '操作',
        new: '新規作成',
        rename: '名前を変更する',
        paste: '貼付',
        export: 'エクスポート',
        image: '画像',
        share: '共有',
        copyLink: 'リンクのコピー',
        copySelection: '選択範囲のコピー',
        delete: '削除',
        documentContext: '文書のコンテキスト',
        document: '文書',
        rightClickHereShiftF10: 'ここを右クリックする・Shift+F10',
        documentActions: '文書操作',
        objectContext: '対象のコンテキスト',
        rightClickTheTargetOrFocusItAndPressShift:
          '目的のオブジェクトを右クリックするか、フォーカスした後で Shift+F10 を押してください。',
        contextPreferences: '文脈に合った好み',
        contextMenusShareThePersistentCheckboxItemModel:
          'コンテキストメニューでは、継続的に有効なチェック項目のモデルが共有されます。',
        contextUnits: '文脈単位',
        aNamedRadioGroupSuppliesMutuallyExclusivePreferences:
          '命名单選組は、排他的嗜好を提供しています。',
      },
      details: {
        on: '開始する',
        off: '閉じる',
        new: '新規作成',
        rename: '名前を変更する',
        exportPdf: 'PDF形式にエクスポートする',
        exportPng: 'PNG形式にエクスポート',
        exportSvg: 'SVGをエクスポートする',
        copyLink: 'リンクのコピー',
        copySelection: '選択範囲のコピー',
        delete: '削除',
        noContextActionSelected: 'まだコンテキスト操作を選択していません。',
      },
    },
    menubar: {
      copy: {
        actions: '操作',
        new: '新規作成',
        rename: '名前を変更する',
        paste: '貼付',
        export: 'エクスポート',
        image: '画像',
        share: '共有',
        copyLink: 'リンクのコピー',
        copySelection: '選択範囲のコピー',
        delete: '削除',
        applicationActions: 'アプリケーション操作',
        file: 'ファイル',
        edit: '編集',
        undo: '撤回',
        redo: '再作業',
        copy: 'コピー',
        view: 'ビュー',
        showToolbar: 'ツールバーを表示する',
        showGuides: '参照線を表示する',
        help: '助ける',
        shortcutLabelsAreDisplayOnlyThisDemoDoesNotBind:
          'ショートカットタグは表示用にのみ使用され、このデモではグローバルキーに接続されていません。',
        applicationMenus: 'アプリケーションメニュー',
        arrowKeysSwitchGroupsItemActionsAndPersistentPreferencesShare:
          '方向キーを使ってグループを切り替えます。エントリーレイアウトの操作は、持続的に有効な設定を共有するメニューポリシーに従います。',
      },
      details: {
        new: '新規作成',
        rename: '名前を変更する',
        exportPdf: 'PDF形式にエクスポートする',
        exportPng: 'PNG形式にエクスポート',
        exportSvg: 'SVGをエクスポートする',
        copyLink: 'リンクのコピー',
        copySelection: '選択範囲のコピー',
        delete: '削除',
        chooseAnApplicationAction: 'アプリケーション操作を選択してください。',
        undo: '撤回',
        redo: '再作業',
        copy: 'コピー',
      },
    },
    layout: {
      copy: {
        header: 'ヘッダー',
        content: '内容',
        footer: 'フッター',
        logo: 'マーク',
        workspaceNavigation: '例示的なナビゲーション',
        externalSidebarControlRegion: '外部のサイドバーコントロール領域',
        help: '助ける',
        quickActions: '迅速な操作',
        contentActions: '内容の操作',
        inspectLayout: 'レイアウトを確認する',
        showTips: '表示メッセージ',
        floatingSidebar: 'フローティングサイドバー',
        floatingNavigation: 'フローティングナビゲーション',
        menu1: 'メニュー1',
        menu2: 'メニュー 2',
        submenu1: 'サブメニュー1',
        submenu2: 'サブメニュー2',
        menu3: 'メニュー3',
        sidebar: 'サイドバー',
        groupedSidebarExample: 'グループ分けのサブコンテンツの例',
        headerNavigation: 'タイトル欄のナビゲーション',
        overlaySidebarRegion: 'カバーされるサイドバーエリア',
        rail: '狭い欄',
        collapsibleSidebarRegion: '折りたり可能なサイドバーエリア',
        stickyGroupLabels: '吸着グループタグ',
        composeSidebarWithGroupedNavigationAndCssStickyGroupLabels:
          'サイドバーを、グループナビゲーションやCSSのスティッキーバググループタグと組み合わせます。',
        headerContentAndFooter: 'タイトル欄、内容、下部',
        composeSemanticRegionsWithVerticalAndHorizontalLayoutContainers:
          '垂直と水平のレイアウトを組み合わせて、セマティックな領域を定義します。',
        leftSidebar: '左側の欄',
        rightSidebar: '右側の欄',
        fullHeightSidebar: '全高のサイドバー',
        railAndSidebar: '狭い欄と横の欄',
        placeACompactRailBesideAWiderSidebarBeforeThe:
          'メインコンテンツエリアの前に、コンパクトな幅の狭いバーと、より幅の広いサイドバーを並べて配置します。',
        surfaceRegions: '表面領域',
        applySurfaceTreatmentsIndependentlyToHeaderSidebarContentAndFooter:
          'ヘッダー、サイドバー、コンテンツ、およびフッターについて、それぞれ別々にSurfaceのスタイルを設定します。',
        resizableSidebar: '幅広く調整可能なサイドバー',
        dragTheDividerOrUseTheKeyboardToResizeSidebar:
          '範囲内で幅を調整し、アイコンバーンダーに吸着させ、さらにドラッグして隠す。その後、Providerのアビリティ内の外部トリガーを使って再び呼び戻す。',
        stickyHeader: '吸着タイトルエリア',
        scrollTheStructureWhileHeaderRemainsPinnedToTheTop:
          'スクロールする際、ヘッダーはスクロール領域の上部に保持されます。',
        laneBoundary: 'レーン境界',
        createASharedSpatialLaneForBreadcrumbDockNavigationAnd:
          'Breadcrumb、Dock、ナビゲーション、およびネストされたエリアのために共有スペースのセクションを作成します。コンテンツは自身の幅を保持します。',
        logoNavigationAndActions: 'マーク、ナビゲーション、操作',
        navigationStaysInsideHeaderWhileSurfaceSelectsItsBackground:
          'ナビゲーションはヘッダー内にあり、表面の設定は背景です。',
        collapsibleSidebar: '折りたり可能なサイドバー',
        navigationAndContainerSizingAreIncludedInThisStandaloneExample:
          'この独立した例には、ナビゲーション機能とコンテナのサイズが含まれています。',
        externalSidebarControl: '外部のサイドバーコントロール',
        overlaySidebar: 'カバー型のサイドバー',
        floatingNavigationInsideACanvas: 'フレーム内のフローティングナビゲーション',
        theSidebarRemainsLocalToItsContainingContentRegionIncluding:
          'サイドバーは、その内容の範囲内に限定され、コンパクトなナビゲーションとネストされたポップアップパネルが含まれています。',
        canvasLocalActions: 'キャンバス内での操作',
        theLayoutPositionsAStandaloneActionAndAControlledAction:
          'レイアウトでは、独立した操作と制御された操作を、それぞれのコンテンツ領域に配置します。',
        composition: '組み合わせ',
        typicalExamples: '典型的な例',
      },
      details: {
        expanded: '展開する',
        collapsed: 'アイコンバーター',
        hidden: '隠す',
        showSidebar: 'サイドバーを表示する',
        resizeInstructions:
          '分割線を内側にドラッグして、アイコンバーターに合わせて配置します。その後、さらにドラッグして隠すようにします。タイトル欄のボタンを使って、デフォルトの展開状態や224pxの幅に戻すことができます。方向キーを使って幅を調整できます。HomeとEndを使って、展開する幅の下限と上限を選択できます。',
        expandedWidth: '保存された展開時の幅：{{width}}px',
        resizeRange: '拡張サイズ：200–320px　レールの幅：48px　非表示：0px',
        resizeCommitted: 'ドラッグが終了しました：{{state}} · 記録された幅：{{width}}px',
        menu1: 'メニュー1',
        menu2: 'メニュー 2',
        menu3: 'メニュー3',
        expandSidebar: 'サイドバーを展開',
        collapseSidebar: 'サイドバーを折りたたむ',
        label1: 'グループ1',
        item1: '項目1',
        item2: '項目2',
        item3: '項目3',
        label2: 'グループ2',
        label3: 'グループ3',
        label4: 'グループ4',
        label5: 'グループ5',
        label6: 'グループ6',
        nav01: 'ナビゲーション 01',
        nav02: 'ナビゲーション 02',
        nav03: 'ナビゲーション 03',
      },
    },
    breadcrumb: {
      copy: {
        home: 'ホーム',
        applicationCenter: 'グループA',
        applicationList: 'グループB',
        anApplication: '項目 A',
        userIdentifier: '条目の識別',
        users: '項目数',
        basicHierarchy: '基礎レベル',
        theFinalItemIdentifiesTheCurrentPage: '最後の項目は、現在のページを示しています。',
        itemIcons: 'エントリーマーク',
        decorativeIconsAccompanyNormalLinkLabels: '装飾アイコンと通常のリンクタグの組み合わせ。',
        customSeparator: 'カスタム区切符',
        changeTheDecorativeSeparatorWithoutChangingNavigationSemantics:
          '装飾の区切り文字を変更しても、ナビゲーションの意味は変わりません。',
        dynamicValues: '動的値',
        runtimeValuesRenderThroughNormalReactChildren:
          '実行時の値は、通常のReactの子要素を通じてレンダーされます。',
      },
      details: {
        newUser: '新しい項目',
      },
    },
    dropdown: {
      copy: {
        profile: '例の詳細',
        settings: '設定',
        inviteMember: '項目を確認する',
        deleteWorkspace: '例示エリアの削除',
        clickMe: 'ここをクリックしてください',
        controlledMenu: '制御されたメニュー',
        menu: 'メニュー',
        nextControl: '次のコントロール',
        moreWorkspaceActions: 'より多くの例示的な操作',
        disabledMenu: '使用禁止のメニュー',
        unavailableAction: '使用できない操作',
        hoverMe: 'ここにホバーする',
        showArrow: '矢印を表示する',
        twelvePlacements: '十二の位置',
        firstMenuItem: '最初のメニュー項目',
        secondMenuItem: '二つ目のメニュー項目',
        thirdMenuItem: '第三のメニュー項目',
        save: '保存',
        account: 'グループ分け',
        disabled: '無効',
        unavailable: '使用できない',
        danger: '危険な操作',
        clickMenu: 'メニューをクリックしてください。',
        disabledAndDestructiveItemsRetainTheirNativeMenuBehavior:
          '禁止および破壊的なエントリは、元のメニューの機能を保持します。',
        hoverMenu: 'ホバーメニュー',
        disabledTrigger: 'トリガーを無効化する',
        anUnavailableRootPreventsTheMenuFromOpening:
          '根ノードが使用できない場合、メニューは開きません。',
        placementAndArrow: '位置と矢印',
        twelvePositionsWithAnArrowThatCanBeDisabledIndependently:
          '12か所の位置があり、矢印は個別にオフ可能です。',
        splitButton: '分裂ボタン',
        theMainButtonActsItsNeighborOpensRelatedActions:
          'メインボタンを押すと、関連する操作が実行されます。隣接するボタンを押すと、それぞれの関連操作が実行されます。',
        splitButtonStates: '分裂ボタンの状態',
        disabledAndDangerStylesApplyToTheSplitAction:
          '禁止と danger スタイルは、分裂操作に適用されます。',
        tooltipOnACustomTrigger: 'カスタムトリガー上のヒント',
        composeDescriptiveHelpWithoutNestingButtons:
          '組み合わせによる記述的な支援を行い、ネストされたボタンを避けます。',
        keyboardNavigationAndOpenStateBelongToThisExample:
          'この例では、キーボードのナビゲーションや開放状態の管理が行っています。',
        menuDensity: 'メニューの密度',
        fourTriggerSizesCoordinateTheRowAndTypographyDensity:
          '4種類のトリガーのサイズを調整し、行の高さとレイアウトの密度を考慮してください。',
        workspaceActions: '例えばの操作',
        clickToExplore: 'クリックして探索する',
      },
      details: {
        open: '展開済み',
        closed: '折りたされました',
        profileSelected: '例の詳細を選択しました。',
        settingsSelected: '設定を選択しました。',
        deleteSelected: '削除することを選択しました。',
        chooseAnAction: '操作を選択してください。',
        nextControlReached: '次のコントロールに到着しました。',
        chooseAPositionedAction: '位置決定の操作を選択してください。',
        valueFirstItemSelected: '{{v0}}：最初のエントリが選択されました。',
        valueSecondItemSelected: '{{v0}}：第二項目を選択しました。',
        valueThirdItemSelected: '{{v0}}：第三のエントリが選択されました。',
        saved: '保存済みです。',
        accountOpened: 'グループ分けが開いています',
        dangerActionSelected: '危険な操作を選択しました。',
        chooseAnActionToTryTheMenu: '操作を選択し、メニューを試用してください。',
      },
    },
    navigationMenu: {
      copy: {
        groupedNavigation: 'グループ分けナビゲーション',
        workspace: '使用例',
        overview: '概要',
        projects: '項目数',
        settings: '設定',
        profile: '例の詳細',
        billing: 'グループB',
        topNavigation: 'トップナビゲーション',
        home: 'ホーム',
        solution: 'グループB',
        docs: '文書',
        productNavigation: 'ネストされたナビゲーション',
        products: 'グループA',
        cloud: '作業スペース',
        storage: 'クラウドドキュメント',
        ai: '設計システム',
        hoverSubmenuNavigation: 'ホバー子メニューのナビゲーション',
        navigationOne: 'ナビゲーション一',
        option1: 'オプション1',
        option2: 'オプション2',
        option3: 'オプション3',
        option4: 'オプション4',
        navigationTwo: 'ナビゲーション二',
        option5: 'オプション5',
        option6: '選択肢6',
        submenu: 'サブメニュー',
        option7: 'オプション7',
        option8: 'オプション8',
        navigationThree: 'ナビゲーション三',
        preferences: '好みの設定',
        account: 'グループ分け',
        sectionNavigation: '章のナビゲーション',
        colors: 'カラー',
        typography: 'レイアウト',
        layout: 'レイアウト',
        sectionNavigationWithIcons: 'アイコン付きの章内ナビゲーション',
        leftNavigation: '左側ナビゲーション',
        dashboard: 'ビューA',
        labelRelatedDestinationsWithGroupAndGrouplabel:
          'GroupとGroupLabelを使用して、関連するターゲットをマークします。',
        horizontalDestinationLinks: '水平目標リンク。',
        verticalNavigation: '垂直ナビゲーション',
        iconsAndADisabledDestinationInAVerticalList:
          'アイコンが表示されているか、目的が無効になっているかを示す垂直のリスト。',
        segmentedNavigation: '段階的なナビゲーション',
        groupPeerDestinationsWithDecorativeSeparators:
          '装飾の区切り文字を使って、同じレベルの目標を整理します。',
        segmentedLinksWithIcons: 'アイコン付きのセグメントリンク',
        iconsSupplementDestinationLabels: 'アイコンを使った目標タグの補充。',
        verticalHoverSubmenu: '垂直に表示されるサブメニュー',
        aThirdLevelSharesTheNormalPointerAndKeyboardNavigation:
          '第三層では、通常の指標とキーボードナビゲーションモデルが共用されています。Contentの矢印は、トリガーとなる小さな矢印として表示されることができます。',
        inlineNestedNavigation: '業界内のナビゲーション構造',
        disclosureRevealsDestinationsInNormalDocumentFlow:
          '展開後、通常の文書の流れの中で目標が表示されます。',
        headerNavigation: 'タイトル欄のナビゲーション',
        about: '概要',
      },
    },
    pagination: {
      copy: {
        basicPagination: '基本ページング',
        total: '合計',
        pageSize: '各ページの項目数',
        quickJump: '迅速なジャンプ',
        paginationAlignment: 'ページングの配置',
        left: '左側',
        center: '中央に位置する',
        right: '右側',
        allOptionsPagination: '全てのオプションがページ別に表示されます。',
        page: 'ページ番号',
        itemsPerPage: '各ページの項目数',
        disabledPagination: 'ページングを禁止する',
        emptyPagination: '空集合のページング',
        longPagination: '複数ページに分けて表示',
        pageSizePagination: '各ページの項目数：ページ分割',
        quickJumpPagination: '迅速なページ切り替え',
        rangePagination: '範囲別のページング',
        textNavigationPagination: 'テキストナビゲーションのページング',
        totalPagination: '総数のページング',
        nativePageButtonsRespectCollectionBoundaries:
          '生まれつきのページ番号ボタンは、集合の境界に従って動作します。',
        morePages: 'より多くのページ番号',
        theFirstAndLastPagesRemainVisibleWithBoundedJump:
          '最初のページと最後のページは表示される状態を維持し、ジャンプ操作には境界があります。',
        changingThePageSizeReturnsToPageOne:
          'ページの行数を変更する際には、最初のページに戻ります。',
        enterAValidPageNumberEscapeClearsTheDraft:
          '有効なページ番号を入力してください。エスケープキーを押して、下書きを消去できます。',
        totalCount: '総条数',
        showTheCollectionCountIndependently: '独立して集団の総数を表示します。',
        itemRange: '項目の範囲',
        renderTheVisibleRangeAndTotalWithACallback:
          'コールバックを通じて、表示可能な範囲と合計数を確認できます。',
        textNavigation: 'テキストナビゲーション',
        replaceDirectionalIconsWithTextLabels: '方向アイコンに文字タグを使用して置き換えます。',
        disabledCollection: '禁止された集合',
        allControlsHonorTheDisabledState: 'すべてのコントロールは、無効な状態に従います。',
        emptyCollection: '空集合',
        keepAStablePageOneLayoutWithAZeroItem:
          '安定した最初のページのレイアウトを維持し、エントリの範囲はゼロです。',
        allOptions: 'すべてのオプション',
        ownBothPageAndPageSizeWhileTogglingTheOptional:
          '管理ページ番号と各ページの行数を設定し、選択可能なコントロールを切り替えます。',
        groupAlignment: 'グループの配置を揃える',
        alignTheWholePaginationGroupWithinItsContainer:
          '全体のページンググループをコンテナ内で整列させます。',
        localizedLabels: 'ローカライズタグ',
        controlVisibleAndAccessibleLabelsTogether:
          '統一管理で、可視性とアバナリティのラベルを設定します。',
        referencePagination: '参照ページング',
      },
      details: {
        valuePagination: '{{v0}} ページング',
        valueValueOfValueItems: '{{v2}} 件中 {{v0}}～{{v1}} 件',
        pagination: 'ページング',
        previousPage: '前のページ',
        nextPage: '次のページ',
        pageValue: '{{v0}} ページ目',
        jumpBackward5Pages: '前に飛び、5ページ進む',
        jumpForward5Pages: '5ページ戻る',
        pageSize: '各ページの項目数',
        valueItemsPerPage: '1 ページあたり {{v0}} 件',
        jumpTo: 'ジャンプする',
        page: 'ページ',
        selected: '（{{count}} 件選択中）',
        valueItemsInTotal: '全 {{v0}} 件',
      },
    },
    tabs: {
      copy: {
        overview: '概要',
        accessibility: 'アクセシビリティ',
        aConciseSummaryOfTheCurrentProject: '現在のエントリーの簡単な概要です。',
        publicComponentPropsAndCompositionGuidance:
          '公開されているコンポーネントの属性や組み合わせに関するガイドライン。',
        keyboardAndAssistiveTechnologyBehavior: 'キーボードと補助技術の動作。',
        projectSections: '項目の章節',
        documents: '文書',
        tab1: 'タブページ 1',
        tab2: 'タブページ 2',
        tab3: 'タブページ 3',
        contentForTheFirstTab: '最初のタブの内容です。',
        contentForTheSecondTab: '2番目のタブの内容です。',
        contentForTheThirdTab: '3番目のタブの内容です。',
        sectionsWithDisabledTab: '禁止タグが含まれている章',
        theApiTabIsCurrentlyUnavailable: 'APIのタブページは現在使用できません。',
        unavailableContent: '使用できない内容。',
        disabledTabsAreSkipped: '禁止されたタブはスキップされます。',
        openDocuments: '開いている文書',
        editableContentFor: '編集可能な内容：',
        noDocumentsAreOpenUseAddTabToCreateOne:
          '開いていない文書です。タブを追加して文書を作成してください。',
        settingsSections: '章の設定',
        account: 'グループ分け',
        preferences: '好みの設定',
        about: '概要',
        search: '検索',
        profileAndIdentityPreferences: '例の詳細とアイデンティティの好み。',
        workspaceLevelConfiguration: '例示的な地域レベルの設定。',
        productAndVersionInformation: 'このパネルのサンプルコンテンツです。',
        searchConfiguration: '検索設定。',
        projectViews: 'エントリービュー',
        activity: '活動',
        settings: '設定',
        recentChangesAndActivityAcrossTheWorkspace: '例示区域の最近の変更と活動情報。',
        projectLevelPreferencesAndConfiguration: 'エントリーレベルの好みと設定。',
        linkedPanels: '関連パネル',
        labelsOfDifferentWidthsExerciseTheSelectedIndicator:
          '異なる幅のラベルを使用して、選択されたインジケーターを確認します。',
        disabledTab: 'タブページの使用を禁止する',
        disabledTabsRemainVisibleButAreSkippedByInteraction:
          '禁止されたタブページは依然として表示されるが、アクセスはそのタブページをスキップする。',
        horizontalAlignment: '水平を揃える',
        onlyStartCenterAlignmentChanges: 'start/centerの配置を変更するだけです。',
        decorativeIcons: '装飾アイコン',
        textLabelsRetainTheAccessibleName:
          'テキストタグには、アバナリティに適した名称が保持されます。',
        plainTabs: 'プレインタブレット',
        compactTabsUseSeparatorsHoverFeedbackAndAColorOnly:
          'コンパクトなラベルには、区切り文字の使用、ハイライト表示のフィードバック、そして色だけを変更するアクティブ状態があります。',
        cardTabs: 'カードタブページ',
        documentLikeTabsPreserveNormalTabAndPanelSemantics:
          'ドキュメント型タグは、通常のタブページやパネルの意味を持ち続けます。',
        editableCardTabs: '編集可能なカードタブ',
        addAndRemoveDocumentsWhileKeepingTheAdjacentActiveTab:
          'ドキュメントを追加したり削除したりする際に、隣接するアクティブなタグを保持します。',
      },
      details: {
        addDocumentTab: '新しいドキュメントタブのページが追加されました。',
        valueProjectSections: '{{v0}} エントリーチャプター',
        tab1: 'タブページ 1',
        tab2: 'タブページ 2',
        tab3: 'タブページ 3',
        tabValue: 'タブページ {{v0}}',
        closeValue: '閉じる {{v0}}',
        overview: '概要',
        accessibility: 'アクセシビリティ',
      },
    },
    accordion: {
      copy: {
        anatomy: '構成構造',
        rootCoordinatesItemTriggerAndContentWithoutOwningApplicationContent:
          'ルートは、アイテムやトリガー、コンテンツを調整する役割を担い、アプリケーションのコンテンツは管理しません。',
        behavior: '行動',
        stateCanBeControlledOrUncontrolledWithOneOrSeveral:
          '状態は制御可能かつ非制御可能であり、1つまたは複数のエントリを展開することができます。',
        keyboard: 'キーボード',
        arrowKeysHomeAndEndMoveFocusBetweenEnabledHeadings:
          '方向キー、Homeキー、Endキーは、タイトル間で焦点を移動させるために使用されます。',
        visualVariants: '視覚的変種',
        defaultBorderedAndGhostTreatmentShareTheSameContent:
          'デフォルト、ボーダー、ゴーストのスタイルは、同じ内容を共有しています。',
        accordionSizes: 'アコーディオンのサイズ',
        sizeAdjustsHeadingHeightTypeIconAndSpacingTogether:
          'サイズの同期調整により、タイトルヘッドの高さ、フォント、アイコン、および間隔を調整します。',
        singleSelection: '単選',
        atMostOneSectionIsOpen: '最大で1章分の内容を展開できます。',
        multipleSelection: '複数選択',
        sectionsOpenIndependently: '章は独立して展開されます。',
      },
    },
    avatar: {
      copy: {
        exampleCollection: '例文集',
        demoUser: 'デモユーザー',
        exampleB: '例：B',
        exampleAvatar: '例えばのアバター',
        unavailablePortrait: '使用できないアバター',
        online: 'オンライン',
        person: '個人',
        exampleLabel: '使用例',
        smallAvatar: '小さなアバター',
        mediumAvatar: '中型のアバター',
        largeAvatar: '大型のアバター',
        imageAndFallback: '画像とバックアップコンテンツ',
        supplyAnImageUrlOrAShortIdentityFallback:
          '画像のURL、または簡易的なアイデンティティ用のバックコンテンツを提供します。',
        sizes: 'サイズ',
        useTheThreeTokenSizesWithoutChangingIdentityContent:
          '3種類のトークンサイズを使用し、アイデンティティの内容は一貫しています。',
        shapes: '形状',
        circleForAPersonSquareForATeamOrEntity:
          '個人は円形を使用し、グループや実体は四角形を使用します。',
        presenceBadge: 'オンライン状態のマーク',
        aBadgeSuppliesPresenceWithoutExpandingTheAvatarApi:
          'Badgeはオンライン状態を提供し、Avatar APIを拡張する必要はありません。',
        avatarGroup: 'アバターのグループ分け',
        groupASmallCollectionWithAnAccessibleDescription:
          '障害のない説明を通じて、小規模な集合体を組織します。',
      },
    },
    badge: {
      copy: {
        inbox: '内容',
        updates: '更新する',
        release: 'タグA',
        inboxOpened: '内容の開封回数：',
        queued: '並んでいる',
        zeroHidden: 'ゼロ値を隠す',
        zeroShown: 'ゼロ値を表示する',
        countsAndOverflow: 'カウントとオーバーフロー',
        attachedCountsCapAtMaxWhileTextLabelsRemainUnchanged:
          '付着数はmaxを上限値とし、テキストラベルは変更されません。',
        zeroCounts: 'ゼロの数',
        chooseExplicitlyWhetherAZeroCountIsVisible:
          'ゼロカウントを表示するかどうかを明示的に選択します。',
        statusDots: '状態のドット',
        nameAMeaningfulStatusDotForAssistiveTechnology:
          '意味のある状態のポイントに、補助技術の名称を提供します。',
        interactiveHost: '対話可能な宿主',
        theAttachedIndicatorDoesNotInterceptTheButtonSClick:
          'アタッチメーターは、ボタンのクリックを遮断しません。',
        standaloneBadges: '独立したロゴ',
        useAnInlineCountOrReleaseLabelWithoutAnAttached:
          '行内の計数やタグを使用する場合、宿主に接続する必要はありません。',
        online: 'オンライン',
      },
      details: {
        valueStatus: '{{v0}} 状態',
        valueMember: '{{v0}} 項目',
      },
    },
    card: {
      copy: {
        exampleActions: '例えばの操作',
        cancel: 'キャンセル',
        confirm: '確認',
        aCompactGroupOfRelatedProjectInformation: '一連の、関連性の高い項目情報です。',
        exampleTitle: 'タイトル例',
        coveragePass: 'カバー検査',
        directChildrenParticipateInTheCardSStructuralFlow:
          '直接子コンテンツがカードの構造レイアウトに参加する。',
        sharedUiComponentsAndDesignTokens: '例文の内容です。',
        aConsistentFoundationForYourProduct: '補足例示内容。',
        demoUser: 'デモユーザー',
        exampleDescription: '例示説明',
        outlined: '線の引き方',
        subtleBorderAndSmallStructuralSpacing: '柔らかいフレームと小さな構造の間隔。',
        elevated: '階層',
        elevatedSurfaceAndLargeStructuralSpacing: '階層構造の表面と大型構造との間隔。',
        basicContent: '基本内容',
        useBodyForACompactGroupOfRelatedInformation:
          'Bodyの組織がコンパクトであることに関する情報を使用する。',
        headerAndDescription: 'タイトル欄と説明',
        chooseADocumentHeadingLevelExplicitly: '文書のタイトルの階層を明示的に選択します。',
        footerActions: '底部の操作',
        buttonsRemainExplicitChildrenRatherThanImplicitCardInteractions:
          'ボタンは、隠しカードのインタラクションではなく、表示される内容です。',
        outlinedAndElevated: '線の引き方と階層',
        surfaceBackedTreatmentsWithDifferentStructuralSpacing:
          'Surfaceに基づくスタイルは、異なる構造の間隔に合わせて設定されます。',
        profileComposition: '情報の組み合わせ',
        combineAnIdentityDescriptionAndStatusInsideACard:
          'カードの中で、アイデンティティ、説明、そして状態を組み合わせます。',
        arbitraryChildren: '任意の子内容',
        normalChildrenCanParticipateWithoutEveryCompoundSlot:
          '通常のサブコンテンツは、すべての複合スロットを使用する必要はありません。',
        headerBodyFooter: 'ヘッダー · 本文 · フッター',
        structureASmallRelatedBlockOfContent: '小規模の関連内容をまとめます。',
        cardsInheritSurfaceTokensAndKeepActionsExplicit:
          'カードはSurfaceトークンを継承し、操作は明示的に保たれます。',
        review: '評価/審査',
      },
      details: {
        useTheFooterActions: '以下のページフッターを使って操作してください。',
        actionCancelled: '操作はキャンセルされました。',
        actionCompleted: '操作は完了しました。',
      },
    },
    empty: {
      copy: {
        documentCreated: '文書が作成されました。',
        resetExample: 'リセット例',
        documentsEmptyState: '文書の空の状態',
        noDocuments: '文書なし',
        createYourFirstDocumentToGetStarted: '最初の文書を作成し、使用を開始します。',
        createDocument: 'ドキュメントの作成',
        emptyDocuments: '空のドキュメントリスト',
        emptyProjects: '空のエントリーリスト',
        noProjectsYet: '該当する項目なし',
        createAProjectToOrganizeYourTeamSWork:
          '内容を表示するために、1つのエントリを追加してください。',
        noSearchResults: '検索結果なし',
        noMatchingResults: 'マッチング結果なし',
        tryADifferentSearchTerm: '他の検索語を試してみてください。',
        basicMessages: '基本的なメッセージ',
        consumersOwnAllTitlesAndDescriptions:
          'すべてのタイトルと説明は、利用者によって提供されました。',
        iconAndAction: 'アイコンと操作',
        theApplicationHandlesTheActionAndReplacesItsOwnEmpty:
          'アプリケーション処理操作を行い、自身の空の状態を置き換えます。',
        compactSearchState: 'コンパクトな検索状態',
        theSmallSizeFitsAConstrainedSurface: '小さなサイズは、限られたスペースに適しています。',
        iconTitleDescriptionAction: 'アイコン · タイトル · 説明 · 操作',
        emptyDocumentsHeroState: 'ドキュメントの空の状態のメインスクリーン例',
      },
    },
    form: {
      copy: {
        email: 'メールアドレス',
        private: '例示的な補助テキスト。',
        project: '項目',
        choose: 'エントリを選択する',
        notes: '備考：',
        accept: '受諾条項',
        notify: 'メッセージを有効にする',
        plan: '案内計画',
        basic: '基本的な使い方',
        pro: '専門的',
        save: '保存',
        ready: '提出可能です。',
        saved: '保存済み：{{email}}',
        title0: '統一コントロール',
        description0: '現在のコントロールは、フィールドのセマンティクスを継承しています。',
        title1: '水平レイアウト',
        description1:
          'ワイドスクリーンに対応するラベル表示、スキンボディに対しては自動的にスタックされます。',
        title2: '生の提出',
        description2: '利用者がFormDataの管理、チェック、およびフィードバックを行います。',
      },
    },
    field: {
      copy: {
        email: 'メールアドレス',
        private: '例示的な補助テキスト。',
        error: '有効なメールアドレスを入力してください。',
        validate: '検証',
        disabled: '禁止されている名称',
        readonly: '読み取り専用の名称',
        custom: 'カスタムコントロール',
        title0: 'タグと説明',
        description0: '自動生成されるIDは、各コントロールとその説明を関連付けます。',
        title1: '使用者によるチェック',
        description1: '検証ロジックは例示的なものであり、フィールドには属していません。',
        title2: '禁止・読み取り専用',
        description2:
          'コントロールの明示的な属性は、フィールドのデフォルト値を上書くことができます。',
      },
    },
    table: {
      copy: {
        compositionTitle: '組み合わせ可能な列の制御',
        compositionDescription:
          'ソート、フィルタリング、クエリの順序は固定されています。タイトルは左揃えにするか、またはコントロールと一緒に整列させることもできます。単一の矢印を使って、ソートされていない状態と方向を切り替えることができます。両端の列は常に表示されるようになっており、列の幅の調整は全体的なスイッチによって制御されます。',
        selectionTitle: '一括でメニューを選択する',
        selectionDescription:
          'ページ全体を選択できるチェックボックスの横にある選択可能なハイライトメニューを利用でき、内蔵の選択肢やカスタムで設定可能な選択肢もあります。',
        showSelectionMenu: '一括選択メニューを表示する',
        selectOddRows: '奇数行を選択する',
        selectEvenRows: '偶数行を選択する',
        filteringTitle: '列の選択と列の幅の調整',
        filteringDescription:
          '表頭の項目をチェックし、フィルタリング条件を確認します。デフォルトでは表頭の区切り線が表示されます。列の幅を調整する機能を有効にすると、区切り線をドラッグするか、方向キーを使って調整できます。',
        resizeColumns: '列の幅調整を開始する',
        headerDividers: '表頭の区切り線を表示する',
        assignee: 'グループ分け',
        title3: '三態ソート',
        description3:
          '表頭をクリックすると、昇順、降順、または元の順序で切り替えられます。Table.SortButtonも別々に使用することができます。',
        colorLayers:
          '表頭、ゼブラ模様、ホバー状態、選択された行は、明暗の外観に応じて異なる色階を使用しています。表の公開されているCSS変数によって色をカスタマイズできます：',
        records: 'エントリーリコーズ',
        project: '項目',
        count: 'コンポーネント',
        total: '合計',
        empty: '該当する項目なし',
        add: 'エントリを作成すると、この表にそのエントリが表示されます。',
        title0: '記録と集計',
        description0: '生の表頭、タイトル、および集計ページのフッター。',
        title1: '密度とフレーム',
        description1:
          'コンパクトなデザイン、デフォルトの設定、そして快適な使い心地――これらは、セルのパディングやヘッダー/行の最小高さを調整する機能です。また、表面フレームによって、内部の行の区切りが明確になります。',
        geometry:
          '表上に記載されている以下のCSS変数を使用して、幾何学的サイズをカスタマイズします。内容が改行される際、行の高さは最小高さを自然に超えるようになります。',
        title2: '空の状態と固定された表頭',
        description2:
          '空のコンポーネントは、列をまたぐセル内に配置され、スクロールは視界によって処理されます。',
      },
    },
    tree: {
      copy: {
        files: '例示エリアのファイル',
        source: '元ファイル',
        components: 'コンポーネント',
        locked: 'ロックされたファイル',
        toggle: 'ソースフォルダを切り替える',
        selected: '選択済：{{value}}',
        instructions:
          '方向キーを使ってフォーカスを移動し、スペースキーを使って選択を切り替えます。',
        title0: 'ツリー形のコントロール',
        description0: '展開と焦点は、視認可能な階層に従って配置されます。',
        title1: '制御された展開と選択',
        description1:
          'アプリケーション管理では、2つの配列を使用することができます。また、現在焦点を当てている分岐を折りたたむこともできます。',
        title2: '複数選択',
        description2:
          'スペースを使ってフォーカス項目の選択状態を切り替えることができ、修飾キーは不要です。',
      },
    },
    combobox: {
      copy: {
        project: '項目',
        search: '検索提案',
        unavailable: '旧バージョン — 使用できません',
        empty: '該当するオプションはありません',
        hint: '方向キーとEnterキーを使って選択します。',
        selected: '選択済：{{value}}',
        current: '現在',
        future: '近日発売予定',
        title0: '検索と選択',
        description0: '選択肢を入力し、選んだ後で入力欄に入力してください。',
        title1: '自動補完モード',
        description1: '利用者が提案を行い、クエリを管理し、同じインターフェースを再利用します。',
        title2: '制御値とフロート層',
        description2: 'テキストを入力する際、値の選択とフルーム状態は相互に独立しています。',
        title3: 'グループ分けの候補者',
        description3: '命名グループは、キーボードの共有とフィルタリングプロトコルを共有します。',
      },
    },
    tag: {
      copy: {
        removeTag: 'タグを削除する',
        closableTagCollection: 'タグ集合を閉じることができます',
        locked: 'ロックされました',
        resetTags: 'タグのリセット',
        workspace: '使用例',
        stable: '安定',
        configuration: '設定/配置',
        semanticIntents: '意味の意図',
        useTheBrandAndStatusPaletteForMeaningfulLabels:
          'ブランドと状態のカラーマップを使用して、意味のあるタグを表示します。',
        variants: '変種',
        softSolidAndOutlineExpressDifferentVisualEmphasis:
          'ソフト、ソリッド、アウトラインという3つの表現方法は、視覚的な強調度合を異なるものにします。',
        sizes: 'サイズ',
        chooseOneCompactDensityLevelForACollection:
          '一致したコンパクトな密度を選ぶために、集合を選択します。',
        decorativeIcons: '装飾アイコン',
        iconsSupportTheTextWithoutReplacingItsMeaning:
          'アイコンの説明テキストは、その意味を代替するものではありません。',
        closableCollection: '閉じることができる集合',
        theApplicationRemovesTheSelectedItemAndCanRestoreThe:
          '選択したエントリを削除することで、集合を復元できます。',
        designSystem: '設計システム',
        removePrototype: 'プロトタイプを削除する',
        prototype: '原型',
      },
      details: {
        designTokens: 'デザイン：トークン',
        removeValue: '{{v0}} を削除する',
      },
    },
    progress: {
      copy: {
        threeOfFour: '4項目のうち3項目を完了',
        valuesAndBoundaries: '数値と境界',
        completionIsNormalizedAgainstMaxIncludingZeroAndComplete:
          '完了した量は、最大値に対して規格化されており、ゼロ値や完了した状態も含まれています。',
        trackSizes: '軌道のサイズ',
        trackThicknessChangesWithoutChangingTheSemanticValue:
          '軌道の厚さが変わっても、意味値は変わりません。',
        semanticIntents: '意味の意図',
        statusColorsExpressMeaningfulTaskOutcomes:
          '状態の色は、意味のあるタスクの結果を表しています。',
        deployingDesignTokens: '例示的な進捗状況',
        threeOfFourChecks: '4つの検査のうち、3つを完了しました。',
      },
      details: {
        valueOf100: '100 件中 {{v0}} 件',
      },
    },
    skeleton: {
      copy: {
        loadingCard: '読み込み中のカード',
        animated: '動的な効果があります',
        static: '静的',
        loadingContent: 'コンテンツの読み込み',
        placeholderShapes: '位置を占める形状',
        textLinesRectangularMediaAndCircularIdentities:
          'テキスト行、矩形のメディア、そして円形のアイデンティティ画像。',
        cardPlaceholder: 'カードの占有',
        nativeDimensionsPreserveAFutureCardSLayout:
          '元のサイズは、カードが読み込まれる際のレイアウトを保持します。',
        motionControl: '動きの効果の制御',
        pulseCanBeDisabledAndRespectsReducedMotionPreferences:
          'パルスはオフにでき、動的な効果を減らすことを優先します。',
        loadingCardPreview: 'カードの预览を読み込む',
      },
    },
    spinner: {
      copy: {
        finishDemoTask: 'デモンストレーションのタスクを完了する',
        syncingChanges: '同期変更中です',
        smallLoadingIndicator: '小型のロードインインジケーター',
        mediumLoadingIndicator: '中型のロードインインジケーター',
        largeLoadingIndicator: '大型のロードインアイドル',
        sizesAndIntents: 'サイズと意味の意図',
        useCurrentcolorOrASemanticIntentForALoadingIndicator:
          'currentColorやセマンティックの意図に基づいて、ロードアイコンディショナルを表示します。',
        inlineFeedback: '業界内からのフィードバック',
        composeAnIndicatorWithAShortTaskLabel:
          'インジケーターを、短いタスクのタグと組み合わせてください。',
        buttonComposition: 'ボタンの組み合わせ',
        loadingStateBelongsToTheApplicationNotToSpinner:
          'ロード状態は、Spinnerではなく、アプリケーションによって管理されます。',
        themeEnvironments: 'テーマ環境',
        semanticColorsFollowTheContainingTheme: '意味のある色は、そのテーマに従って決まります。',
        saving: '保存中です。',
        loadingAccountData: 'グループデータの読み取り中です',
      },
      details: {
        saving: '保存中です。',
        saveChanges: '変更を保存します。',
        loadingInValueTheme: '{{v0}} テーマにて読み込み中',
      },
    },
    alert: {
      copy: {
        deploymentFailed: '操作に失敗しました',
        retryAfterCheckingTheServiceConnection: '再度実行してみてください。',
        retry: '再試みる',
        retryRequests: '再試行の要求：',
        reviewRequested: '例文メッセージ',
        aTeammateRequestedFeedbackOnThisWorkspace: 'これは、閉じることができる例文です。',
        restoreAlert: '復元プロンプト',
        changesSaved: '保存済みのファイルを変更する',
        scheduledMaintenance: '警告例示',
        editingWillBeUnavailableForApproximatelyTenMinutes: 'これは、例示的な警告メッセージです。',
        workspacePolicy: '例示エリア戦略',
        thisProjectFollowsTheSharedRetentionPolicy: 'これは、補足的な例示説明です。',
        semanticIntents: '意味の意図',
        iconsReinforceStatusWithoutRelyingOnlyOnColor:
          'アイコンの強化状態を設け、色だけに頼ることを避けます。',
        titleAndDescription: 'タイトルと説明',
        aConciseTitleCanStandAloneOrIncludeRecoveryGuidance:
          '短いタイトルは、単独で使用することもできますし、復元ガイドと組み合わせて使用することもできます。',
        applicationAction: 'アプリケーション操作',
        theOwnerSuppliesARealControlAndHandlesItsBehavior:
          '使用者は、実際のコントロールを提供し、その動作を処理します。',
        closableAlert: '警告を閉じることができます',
        closeNotifiesTheOwnerTheDemoRemovesAndRestoresThe:
          '閉じる際に、利用者に通知を送信します。デモンストレーション中のメッセージは、削除または復元されます。',
        customIcon: 'カスタムアイコン',
        useADomainIconWhileIntentContinuesToOwnColor:
          'カスタムアイコンとセマティックカラーを使用する。',
        configurationProblem: '設定に関する問題',
        updateTheSettingsBeforeDeploy: '次に、例の値を確認した後、再試行します。',
      },
      details: {
        workspaceNotice: '例示エリアのメッセージ',
        thisMessageRemainsPartOfThePageUntilItsOwner:
          'このメッセージは、利用者が削除するまで、ページ上に保持されます。',
        newSettingsAvailable: '新しい設定が利用可能です',
        reviewTheLatestWorkspacePreferencesWhenConvenient:
          '都合のある時に、最新の例示領域の設定内容を確認できます。',
        deploymentComplete: '操作が完了しました。',
        theProductionWorkspaceIsRunningTheLatestVersion: '例示的な操作が正常に完了しました。',
        configurationProblem: '設定に関する問題',
        updateTheSettingsBeforeTheNextDeployment: '次に、例の値を確認した後、再試行します。',
        connectionFailed: '接続に失敗しました',
        virgoCouldNotReachTheDeploymentService: '例示的な操作は完了できませんでした。',
      },
    },
    checkbox: {
      copy: {
        unchecked: '選択されていません',
        checked: '選択済みです',
        indeterminate: '進捗が不明です',
        checkAll: '全部選択',
        checkAllOptions: '全選オプション',
        optionA: 'オプションA',
        optionB: '選択肢B',
        optionC: '選択肢C',
        options: '選択肢',
        selectionStates: '選択状態',
        uncheckedCheckedAndIndeterminateChoicesUseTheSameGeometry:
          '選択されていない、選択中、および一部選択中の場合にも、同じ形状が使用されます。',
        disabledSelection: '選択を禁止する',
        disabledPreservesAllThreeSelectionStates: '禁止時に、全ての3つの選択状態を保持します。',
        multipleValues: '複数の値',
        aGroupCoordinatesRelatedNativeCheckboxValues:
          'グループ化された調整に関連する生のチェックボールドの値です。',
        computeTheAggregateStateFromTheSelectedValues:
          '選択された値に基づいて、全体の状態を計算します。',
        syncChanges: '同期変更',
        bodyMedium: 'Body Medium',
      },
    },
    input: {
      copy: {
        clearableValue: '空にできる項目名',
        exampleValue: '項目名',
        emptyValue: '名前のない項目',
        exampleName: '例えば、エリアの名前は',
        search: '検索',
        searchComponents: '検索コンポーネント',
        approvedName: '承認された名称',
        account: 'グループ分け',
        amount: '数値',
        disabledAmount: '禁止された数値',
        widthInPixels: '幅（ピクセル）',
        heightInPixels: '高さ（ピクセル）',
        currentPassword: '現在のパスワード',
        defaultInput: 'デフォルトの入力欄',
        typeSomething: '入力内容',
        disabledInput: '入力欄の使用を禁止する',
        readOnlyInput: '読み取り専用の入力フィールド',
        invalidInput: '無効な入力フィールド',
        unavailableContent: 'この内容は利用できません。',
        multilineExample: '複数行のテキストの例です。',
        needsRevision: '修正が必要です',
        defaultTextarea: 'デフォルトのテキストエリア',
        describeTheContent: '記述項目',
        disabledTextarea: '禁止テキストエリア',
        readOnlyTextarea: '読み取り専用のテキストエリア',
        invalidTextarea: '無効なテキストエリア',
        inputSizes: '入力サイズ',
        fourControlHeightsShareOneTextEntryContract:
          '4種類のコントロールは、共通のテキスト入力プロトコルを使用しています。',
        placeholderAndValue: '位置を占めるテキストと値',
        emptyHintsAndEditableDefaultValuesUseNativeInputSemantics:
          '空値のヒント表示や編集可能なデフォルト値は、ネイティブの入力セマンティックを使用しています。',
        prefixAndSuffix: '接頭と接尾語',
        decorativeIconsStayOutsideTheTabOrder:
          '文字、単位、またはアイコンは、装飽的な接頭辞として使用できます。意味のある単位は、アクセス可能なラベルとして記載されるべきです。',
        clearableInput: '入力欄を空にできます。',
        clearTheCurrentValueWhileRetainingTypingFocus:
          '現在の値をクリアし、入力フィーオレンスを保持します。',
        passwordReveal: 'パスワードが表示されています',
        toggleVisibilityWithoutReplacingTheEnteredValue:
          '可視性を切り替えますが、既に入力された値は変更しません。',
        inputStates: '入力状態',
        defaultDisabledReadOnlyAndInvalidStatesShareNativeText:
          'デフォルト、無効、読み取り専用、および無効な状態は、すべて「生のテキスト」という意味を持つものです。',
        textareaSizes: 'テキストエリアのサイズ',
        densityAndMinimumHeightVaryRowsStillDescribeContent:
          '密度と最小高さは変更可能であり、行の構造は引き続き記述されます。',
        textareaStates: 'テキストエリアの状態',
        multilineContentReusesTheInputFamilySStateLanguage:
          '複数の内容を再利用する際の、Inputファミリーの状態表現。',
        bodyMedium: 'Body Medium',
      },
      details: {
        valueInput: '{{v0}} 入力欄',
        valueTextarea: '{{v0}} テキストエリア',
        valueMultilineInput: '{{v0}} 複数行の入力欄',
      },
    },
    radio: {
      copy: {
        optionA: 'オプションA',
        optionB: '選択肢B',
        disabledUnchecked: '使用禁止中であり、選択されていません。',
        disabledChecked: '使用禁止中、選択中',
        horizontalOptions: '水平オプションの項目',
        optionC: '選択肢C',
        verticalOptions: '垂直オプションの項目',
        nativeRadioSelection: '原生単選',
        aNativeNameGroupsMutuallyExclusiveOptions:
          '生まれつきの名前は、排他的なオプションを一緒にまとめます。',
        horizontalGroup: '水平分類',
        groupChoicesWithoutChangingSingleSelectionSemantics:
          'オプションをグループ分けしても、単選の意味は変わりません。',
        verticalGroup: '垂直グループ分け',
        disabledSelection: '選択を禁止する',
        disabledOptionsPreserveTheirSelectionState: '禁止オプションは選択状態を保持します。',
        options: '選択肢',
        bodyMedium: 'Body Medium',
      },
    },
    select: {
      copy: {
        allItems: '全ての項目',
        multipleSelection: '複数選択',
        multipleSelectionDescription:
          '複数のオプションを連続して選択すると、リストは開いた状態のままです。タブ上のボタンを使って選択を解除できます。',
        chooseItem: '選択する項目',
        chooseAnItem: 'エントリを選択する',
        itemD: 'クラウドドキュメント',
        runtime: '実行時',
        selectedItem: '選択されたエントリ',
        environment: '選択肢',
        local: 'オプションA',
        homeLab: '選択肢B',
        production: '選択肢C',
        keyboardItem: 'キーボードの項目選択',
        focusThenUseArrowdown: 'フォーカスした後、ArrowDownを使用する',
        longItem: '長い名前の項目',
        shortName: '短い名称',
        aVeryLongProjectNameThatShouldNotWidenThe:
          '非常に長いエントリーナンバーは、ページの幅を広くしてはいけません。',
        anotherItem: '別の項目',
        defaultItem: 'デフォルトのエントリ',
        item: '項目',
        disabledItem: '禁止されているエントリー',
        invalidItem: '無効なエントリ',
        triggerSizes: 'トリガーのサイズ',
        theListboxFollowsTheTriggerSDensity: 'リストボックスは、トリガーの密度に従って動作します。',
        placeholderAndValue: '位置を占めるテキストと値',
        theSelectedOptionIsTheSourceOfTheTriggerS:
          'トリガーに表示されるテキストは、選択されたオプションから来ています。',
        selectionStates: '選択状態',
        defaultDisabledAndInvalidTriggersRetainTheSameListboxModel:
          'デフォルト、無効化、および有効でないトリガーは、同じリストボックスモデルを保持します。',
        disabledOptions: '使用禁止のオプション',
        keepAnUnavailableDestinationInContextWithoutAllowingSelection:
          '使用可能でないターゲットのコンテキストは保持されますが、選択は禁止されています。',
        longContent: '長い内容',
        constrainTheTriggerWhilePreservingCompleteOptionLabels:
          'ボタンの幅は固定です。リストの端の矢印にマウスを重ねるとスクロールして項目全体を確認できます。',
        keyboardSelection: 'キーボードの選択',
        focusTheTriggerUseArrowdownHomeEndEnterAndEscape:
          'フォーカスして先頭の文字を入力するか、↓、Home、End、Enter、Esc で操作します。',
        referenceItem: '参照項目',
        bodyMedium: 'Body Medium',
      },
      details: {
        valueItem: '{{v0}} 項目',
        itemA: '項目 A',
        itemB: 'アプリケーションプラットフォーム',
        itemC: '作業スペース',
      },
    },
    switch: {
      copy: {
        notificationsOff: 'メッセージの閉じ込め',
        notificationsOn: 'メッセージのオンライン',
        verified: '確認済み',
        defaultSwitch: 'デフォルトのスイッチ',
        smallSwitch: '小型スイッチ',
        power: '電源',
        binary: '二進数',
        offAndOn: '閉じると、開く',
        anImmediateBinaryStateWithAFamiliarPillControl:
          '既に慣れているカプセル型コントロール要素を使用し、即時的な二値状態を扱います。',
        switchSizes: 'スイッチのサイズ',
        defaultForNormalInterfacesSmallForDenseControls:
          'デフォルトは通常のインターフェースに使用され、smallはコンパクトなコントロールに使用されます。',
        textCues: 'テキストヒント',
        shortDecorativeStateLabelsSupplementTheAccessibleSwitchName:
          '短い装飾的なステータスラベルが、アバンダンススイッチの名前を補完しています。',
        iconCues: 'アイコンが表示されている',
        virgoIconsCanIndicateTheVisualOffAndOnStates:
          'Virgoのアイコンは、視覚的なオン/オフ状態を示すことができます。',
        toggleAndFader: 'トグルとファーディング',
        bothAppearancesRetainTheSameNativeSwitchSemantics:
          '二つの外観は、同じオリジナルのスイッチの意味を持ち続けます。',
        disabledAppearances: '禁止された外観',
        disabledSwitchesRetainTheirOffAndOnPositions:
          '禁止スイッチは、オンとオフの状態を保持します。',
        syncChanges: '同期変更',
        '4424px': '44 × 24px',
        bodyMedium: 'Body Medium',
      },
      details: {
        valueOff: '{{v0}} を閉じる',
        valueOn: '{{v0}} を開始する',
        disabledValueOff: '{{v0}} を無効にして閉じる',
        disabledValueOn: '{{v0}} を無効化',
      },
    },
    segmentedControl: {
      copy: {
        viewMode: 'ビュー・モード',
        code: 'コード',
        preview: 'プレビュー',
        period: '時間の範囲',
        day: '日',
        week: '週',
        month: '月',
        availableViews: '利用可能なビュー',
        deploy: '操作A',
        light: 'ライト',
        dark: 'ダーク',
        optionA: 'オプションA',
        optionB: '選択肢B',
        optionC: '選択肢C',
        visualVariants: '視覚的変種',
        onlyTheVisualTreatmentChanges: '視覚スタイルを変更するだけです。',
        indicatorMotion: 'インジケーターの動きの効果',
        compareStaticAndSlidingIndicatorsAcrossVisualVariants:
          '各ビジュアルバリエーションにおける静的なインジケータとスライド式インジケータを比較してみましょう。',
        controlSizes: 'コントロールのサイズ',
        onlySizeChangesSelectionAndVisualTreatmentStayFixed:
          'サイズのみを変更する；視覚的なスタイルを維持することを選択する。',
        optionContent: 'オプション内容',
        addALeadingIconToALabelOrKeepOptionsTextOnly:
          'テキストの前にアイコンを追加することもできますし、純粋なテキストオプションを使用することもできます。',
        disabledOption: '使用禁止のオプション',
        unavailableChoicesRemainVisibleInContext:
          '使用できないオプションは、引き続きコンテキスト内に保持されています。',
        theme: 'テーマ',
        labelSmall: 'Label Small',
      },
      details: {
        valueValueMotion: '{{v0}} {{v1}} の動きのエフェクト',
        valueTheme: '{{v0}} テーマ',
        valueOptions: '{{v0}} オプション',
      },
    },
    button: {
      copy: {
        addItem: 'エントリを追加する',
        settings: '設定',
        secondarySettings: '次要設定',
        outlinedSettings: '描画の設定',
        create: '作成する',
        options: '選択肢',
        approved: '承認されました',
        mini: 'ミニ',
        small: '小型',
        medium: '中',
        large: '大型',
        default: '既定',
        disabled: '無効',
        secondary: '次要なもの',
        secondaryDisabled: '次要ボタンを無効にする',
        primaryButton: 'プライマリ',
        secondaryButton: 'セカンダリ',
        outlineButton: 'アウトライン',
        textButton: 'テキスト',
        basicVariants: '基本的な変種',
        chooseAnEmphasisLevelThatMatchesTheImportanceOfThe:
          '選択した内容が操作の重要性に合致するように、強調のレベルを設定します。',
        buttonSizes: 'ボタンのサイズ',
        useTheSizeThatMatchesTheDensityAndProminenceOf:
          'インターフェースの密度や重要性に合ったサイズを使用してください。',
        buttonsWithIcons: 'アイコン付きのボタン',
        iconsCanLeadTrailOrFrameAVisibleActionLabel:
          'アイコンは、操作タブの前、後、または両側に配置できます。',
        iconOnlyButtons: '純粋なアイコンボタン',
        iconOnlyControlsKeepAnAccessibleNameThroughAriaLabel:
          '純粋なアイコンパネルコントロールは、aria-labelを使用して、アバナリティ名を保持しています。',
        disabledState: '禁止状態',
        disabledButtonsRemainVisibleWhilePreventingInteraction:
          'ボタンはまだ表示されていますが、操作はできません。',
        createProject: 'エントリを作成する',
      },
    },
    surface: {
      copy: {
        customColor: 'カスタムカラー',
        aFlatDecorativeBackgroundBelowNormalContent: '通常の内容の下にある、無地の装飾背景です。',
        customGradient: 'カスタムグラデーション',
        consumersOwnTheForegroundContrast: '前景のコントラストは、使用する側が責任を持ちます。',
        level: '階層',
        visualTestCard: '視覚テストカード',
        useAnImgWithAltTextWhenThePictureCarries:
          '画像に情報を表示する場合は、altテキスト付きのimgを使用してください。',
        containRightCenterNoRepeat: 'コンテンツ・右側を中央に配置・重複しない',
        imageGlass: '画像とガラス',
        theDecorativeSceneIsSoftenedWithoutApplyingABlurTo:
          '柔らかい装飾のシーンを設定し、内容に対してはぼかしを適用しない。',
        workspace: '使用例',
        sidebar: 'サイドバー',
        content: '内容',
        aNestedSemanticSurface: '嵌套された意味の表面。',
        sameSceneDifferentMaterial: '同じシーン、異なる素材。',
        interact: 'インタラクション',
        successfulInteractions: '成功したインタラクションの回数：',
        outsideTheEdge: '端から端まで伸びています',
        onlyTheDecorativeMaterialIsRoundedChildrenMayExtendBeyond:
          '装飾材質は丸みを帯びた形をしており、子内容は外部にまで延長されることができます。',
        floatingContentStaysOutsideTheRoundedPanel:
          'フローティングコンテンツは、丸みを帯びたパネルの外側に保持されます。',
        themeAwareContentAndContainerColor: 'テーマに合わせた内容と、コンテナの色を設定します。',
        semanticTones: '意味の色合い',
        containerTonesFollowTheActiveThemeSizingAndPaddingRemain:
          '容器の色調は、現在のテーマに合わせて設定されます。サイズや内側の余白は、依然として使用者が決定します。',
        solidTranslucentAndGlass: '固体、透明体、そしてガラス',
        compareThreeMaterialsOverTheSameVisualTestCardWithoutBlurring:
          '同じ視覚テストカード上で、3種類の素材を比較しています。その内容はぼやけません。',
        colorAndGradientBackgrounds: '色とグラデーションの背景',
        provideADecorativeFoundationAndChooseAForegroundThatRemains:
          '装飾の基礎を提供し、読みやすい前景を維持することを選択します。',
        imageBackground: '画像の背景',
        thisVisualTestCardIsEmbeddedSvgNoExternalResourcesAreRequired:
          'この視覚テストカードにはSVGが内包されており、外部リソースは必要ありません。',
        imageWithGlassMaterial: '画像とガラス素材',
        theImageSitsBelowTheMaterialWhileTextAndInteractive:
          '画像はマテリアルの下に位置しており、テキストやインタラクティブの内容は依然として明確に表示されています。',
        containAndPosition: 'コンテインツとポジショニング',
        containKeepsTheWholeTestCardVisibleAndPositionsItWithout:
          'コンテインパッドは、完全なテストカードを保持し、重複しないように位置を特定します。',
        elevation: '階層',
        sixExistingElevationLevelsAreInterpretedByTheActiveTheme:
          '現在のトピックで説明されている、6種類の既存のレベルについて。',
        borderStrength: 'フレームの強度',
        chooseNoneSubtleDefaultOrStrongWithoutIntroducingCustomBorder:
          'カスタムのボーダー色を指定しないで、デフォルトのままにしておきます。',
        cornerShape: '丸みを帯びた形',
        radiusUsesFoundationKeysIncludingAFullyRoundedSilhouette:
          '丸みを帯びたデザインの基本システムを使用しており、完全に丸みを帯びた輪郭が特徴です。',
        layoutAndNestedSurfaces: 'レイアウトとネストされた表面',
        layoutControlsRegionsEachRegionSelectsItsMaterialAndNested:
          'レイアウトの制御エリアでは、各エリアごとに独自の素材や組み合わせた内容の色調を選択できます。',
        contentOutsideRoundedEdges: '丸みを帯びた外側の部分の内容',
        roundedMaterialDoesNotClipOrdinaryChildrenThisLocalCanvas:
          '丸みを帯びた素材は、通常の子内容を切り取ることはありません。画布の一部には、余分な部分を保持するためのスペースが残されています。',
        aSharedMaterialLanguage: '統一された素材言語',
        spaceDressed: '空間に外観を与える。',
        tryTheContent: '試用内容',
      },
      details: {
        hideContent: '隠し内容',
        showFloatingContent: 'フロート内容を表示する',
        contentStaysInteractive: '内容は操作可能な状態を維持します。',
        valueSuccessfulInteractions: '操作成功 {{v0}} 回',
      },
    },
    dock: {
      copy: {
        top: '上部',
        right: '右側',
        bottom: '底部部分',
        left: '左側',
        start: '始まり',
        end: '最後',
        dockPlacementControls: 'ドックの位置制御',
        moveInspector: 'モバイルチェッカー',
        inspector: 'チェッカー',
        moveFreePositionedDock: '移動可能な自由なドックの位置',
        free: '自由',
        dragContinuouslyAlongAnEdgeArrowKeysFineTuneThe:
          'エッジに沿って連続してドラッグし、方向キーを使って位置を1%刻みで微調整します。',
        handlePositionControls: 'ハンドル位置の制御',
        handle: 'ハンドル',
        handlePositionExample: 'ハンドル位置の例',
        toolbar: 'ツールバー',
        dockScrollPreview: 'ドックでのスクロールプレビュー',
        moveInspectorDock: 'モバイルチェッカー ドック',
        scrollPreview: 'スクロールして预览する',
        aPlaceForYourTools: 'ツールのために、一定のスペースを確保する。',
        pinTheInspectorThenScrollThisCanvas:
          '固定検査器を使用し、その後でグラフィックをスクロールします。',
        theContentMovesAPinnedInspectorStaysInView:
          'コンテンツがスクロールする際、既に固定されているチェッカーは表示され続けます。',
        lockAndPin: 'ロックアップと固定',
        everyDockIncludesLockAndPinControlsWithTooltipsLock:
          '各ドックには、ロック機能と固定機能、そしてヒントが付いています。ロック機能は移動を防ぎ、固定機能により、ドックはプレビュー時のスクロール中にその位置を維持します。',
        placementControl: '位置の制御',
        controlTopRightBottomAndLeftPlacementFromApplicationState:
          'アプリケーションの状態を通じて、top、right、bottom、leftの位置を制御し、同時にドラッグによる更新を保つ。',
        freePositioning: '自由な位置決め',
        disableGridQuantizationForContinuousNormalizedPointerPlacementWhileRetaining:
          'グリッド量化を無効にし、連続的な正規化されたポインタの位置決めを実現します。同時に、正確なデフォルトの位置とキーボードでの微調整も保持されます。',
        persistentPlacement: '持続可能な位置情報',
        persistUncontrolledPlacementWithAnExplicitKeyInLocalstorageOr:
          '明示的なキーを使用して、制御されていない場所をlocalStorageやsessionStorageに保存すると、エッジの制限は依然として有効です。',
        handlePosition: 'ハンドル位置',
        placeTheDedicatedMovementHandleAtTheLogicalStartOr:
          '専用のモバイルハンドルを Dockのロジカルな始まりまたは終わりの端に置き、方向を変えて水平または垂直の端にマッピングします。',
        moveReferenceDock: '移動可能な参照：ドック',
        dock: 'ドック',
      },
      details: {
        local: 'ローカル',
        survivesReloadsAndLaterVisits: '更新するか、次回のアクセス時に保持されます。',
        session: '会話',
        survivesReloadsForTheCurrentTabSession:
          '現在のタブセッションが更新された後も保持されます。',
        moveValueDock: '移動可能な {{v0}} ドック',
      },
    },
    separator: {
      copy: {
        designSystems: 'タイトル：A',
        sharedTokensAndComponentsKeepProductSurfacesCoherent: '第1節の例題内容。',
        coveragePass: 'タイトル：B',
        smallStableApisCompleteTheComponentMap: '第二節の例題内容。',
        accountDetails: 'グループの詳細',
        notificationPreferences: 'メッセージの好み',
        securitySettings: 'グループC',
        shapeTheNextReleaseInOneSharedWorkspace: '線上と線下の区切られた例文内容。',
        workingDraft: 'タグA',
        keepDecisionsCloseToTheDetailsTheyChange: '区切線の前のサンプルコンテンツ。',
        inReview: 'タグB',
        aClearHandoffGivesTheNextStepRoomToBegin: '区切線の後の例文内容。',
        readyToShip: 'タグ：C',
        overview: '概要',
        activity: '活動',
        settings: '設定',
        aPauseWithAPurpose: '意味のある区切り',
        placeAShortMilestoneWithinAHorizontalRuleUsingLabelalign:
          'labelAlignを使って、水平の区切り線上に短いマイルストーンを配置します。',
        horizontalSeparator: '水平の区切り線',
        separateStackedContentWithExplicitSemantics:
          '明確な意味で、上下に積み重なった内容を区切る必要があります。',
        verticalSeparator: '垂直の区切り線',
        useAFlexRowToGiveVerticalRulesANatural:
          'flex行を使って、垂直の区切り線を自然に広がらせます。',
        decorativeRule: '装飾用の区切り線',
        aVisualOnlyDividerCanComplementExistingDocumentStructure:
          '視覚的な区切り線は、既存の文書構造を補完するために使用されます。',
        aria: 'ARIA',
        billing: 'グループB',
      },
    },
  },
  primitives: {
    catalogue: {
      title: 'プリミティブ',
      description:
        'スタイルなしのReactインタラクティブプロトコルにより、カスタムコンポーネントにキーボード操作、フォーカス管理、およびアバンダンス機能が提供されます。',
      headless: '無いスタイル',
      names: {
        carousel: 'カルーセル',
        slider: 'スライダー',
        'color-picker': 'カラーピッカー',
        'time-picker': '時刻選択',
        'date-picker': '日付選択',
        calendar: 'カレンダー',
        timeline: 'タイムライン',
        form: 'フォーム',
        field: '入力フィールド',
        table: 'テーブル',
        tree: 'ツリー',
        combobox: 'コンボボックス',
        cursor: 'カーソル',
        button: 'ボタン',
        command: 'コマンドパレット',
        checkbox: 'チェックボックス',
        input: 'テキスト入力',
        radio: 'ラジオボタン',
        select: 'セレクト',
        switch: 'スイッチ',
        textarea: 'テキストエリア',
        accordion: 'アコーディオン',
        collapsible: '折りたたみ',
        tabs: 'タブ',
        breadcrumb: 'パンくずリスト',
        'navigation-menu': 'ナビゲーションメニュー',
        pagination: 'ページネーション',
        'context-menu': 'コンテキストメニュー',
        dropdown: 'ドロップダウン',
        menu: 'メニュー',
        menubar: 'メニューバー',
        dialog: 'ダイアログ',
        popover: 'ポップオーバー',
        tooltip: 'ツールチップ',
        toast: 'トースト',
        layout: 'レイアウト',
        dock: 'ドック',
      },
    },
    categories: {
      'Actions & Commands': 'アクションとコマンド',
      'Form Controls': 'フォーム操作',
      Disclosure: '開閉',
      Navigation: 'ナビゲーション',
      Menus: 'メニュー',
      Overlays: 'オーバーレイ',
      Feedback: 'フィードバック',
      Structure: '構造',
    },
    detail: {
      package: 'ソフトウェアパッケージ',
      importDescription:
        'ソフトウェアパッケージのエントリポイントから直接、公開されたオリジナル言語をインポートします。',
      anatomy: '構成構造',
      anatomyDescription: 'この原語の公開されている構成要素です。',
      parts: '{{name}}の構成要素',
      behavior: '行動',
      accessibility: 'アクセシビリティ',
      typescriptApi: 'TypeScript のインターフェース',
      publicApi: '公共API',
    },
    docs: {
      carousel: {
        description: '任意の内容を扱う、ページング機能を備えたエクスプローラーです。',
        behavior:
          '制御されたページ番号、循環再生、自動再生、指標のドラッグ機能、および選択可能な横向きのホイールナビゲーション機能があります。',
        accessibility:
          '現在のページでは操作ができません。キーボードでのナビゲーションは、内部の入力コントロールの動作は保持されます。操作中、文書が隠れている場合、または動的効果が減少している場合には、自動再生は一時停止します。',
      },
      slider: {
        description:
          '生の数値スライダーでは、範囲の制約、キーボード操作、および統一されたフィールドの意味性がサポートされています。',
        behavior:
          '生の数値スライダーでは、範囲の制約、キーボード操作、および統一されたフィールドの意味性がサポートされています。',
        accessibility:
          '生の数値スライダーでは、範囲の制約、キーボード操作、および統一されたフィールドの意味性がサポートされています。',
      },
      'color-picker': {
        description:
          '生まれながらにして選ばれた色や再利用可能なHEXカラーブロックを通じて、不透明なsRGBカラーを選択できます。',
        behavior:
          '生まれながらにして選ばれた色や再利用可能なHEXカラーブロックを通じて、不透明なsRGBカラーを選択できます。',
        accessibility:
          '生まれながらにして選ばれた色や再利用可能なHEXカラーブロックを通じて、不透明なsRGBカラーを選択できます。',
      },
      'time-picker': {
        description:
          'ローカルタイムの入力に対応しており、ネイティブのセグメント編集、精度の設定、およびブラウザの制約チェックが可能です。',
        behavior:
          'ローカルタイムの入力に対応しており、ネイティブのセグメント編集、精度の設定、およびブラウザの制約チェックが可能です。',
        accessibility:
          'ローカルタイムの入力に対応しており、ネイティブのセグメント編集、精度の設定、およびブラウザの制約チェックが可能です。',
      },
      'date-picker': {
        description: '生年月日の入力とカレンダーのフルームには、同じ日付値が使用されます。',
        behavior: '生年月日の入力とカレンダーのフルームには、同じ日付値が使用されます。',
        accessibility: '生年月日の入力とカレンダーのフルームには、同じ日付値が使用されます。',
      },
      calendar: {
        description:
          'ローカライズされた月間カレンダーグリッドでは、個別の選択や表示状態、日付の制約、キーボードでのナビゲーションがサポートされています。',
        behavior:
          'ローカライズされた月間カレンダーグリッドでは、個別の選択や表示状態、日付の制約、キーボードでのナビゲーションがサポートされています。',
        accessibility:
          'ローカライズされた月間カレンダーグリッドでは、個別の選択や表示状態、日付の制約、キーボードでのナビゲーションがサポートされています。',
      },
      timeline: {
        description: '時間、説明、進捗スタイルを持つ順序付けされたイベントシーケル。',
        behavior: '時間、説明、進捗スタイルを持つ順序付けされたイベントシーケル。',
        accessibility: '時間、説明、進捗スタイルを持つ順序付けされたイベントシーケル。',
      },
      form: {
        description:
          '生のフォームの組み合わせと統一されたフィールドのレイアウト。データの管理、チェック、および送信状態の処理。',
        behavior:
          '生のフォームの組み合わせと統一されたフィールドのレイアウト。データの管理、チェック、および送信状態の処理。',
        accessibility: '生のフォームセマンティクスです。送信は利用者が処理します。',
      },
      field: {
        description:
          '単一のコントロールフィールドで、タグ、説明、メッセージ、ステータスが自動的に関連付けられます。',
        behavior:
          '単一のコントロールフィールドで、タグ、説明、メッセージ、ステータスが自動的に関連付けられます。',
        accessibility:
          '各フィールドには、それぞれのコントロールが対応しています。ラベルと説明のIDの関連性を保つようにしてください。',
      },
      table: {
        description:
          'セマンティック表では、密度、配置、境界線、スクロール機能が提供され、データの操作はアプリケーションによって管理されます。',
        behavior:
          'セマンティック表では、密度、配置、境界線、スクロール機能が提供され、データの操作はアプリケーションによって管理されます。',
        accessibility: '生の表の意味論と、正しい表のヘッダーの作用域。',
      },
      tree: {
        description:
          'アクセス可能なネストされた階層があり、明示的な選択、制御された展開、およびキーボードによるナビゲーションがサポートされています。',
        behavior:
          'アクセス可能なネストされた階層があり、明示的な選択、制御された展開、およびキーボードによるナビゲーションがサポートされています。',
        accessibility:
          '表示可能なタブのポップアップポイントで、方向キーによるナビゲーション、独立した選択、およびプレフィックスによる検索が可能です。',
      },
      combobox: {
        description:
          '編集可能な単選リストです。フィルタリング機能のサポートがあり、入力法に安全なキーボードインタラクションや、共有フルセットの位置決めも可能です。',
        behavior:
          '編集可能な単選リストです。フィルタリング機能のサポートがあり、入力法に安全なキーボードインタラクションや、共有フルセットの位置決めも可能です。',
        accessibility:
          '入力フィールドは焦点を保ち、活動中の後代は、無効またはフィルタリングされた候補項目は除外されます。',
      },
      cursor: {
        description:
          '限定された範囲内のポインタの状態や、非インタラクティブなフォロー要素については、カーソルの視覚的外観については特に規定されていません。',
        behaviors: {
          item1: '各アニメーションフレームごとに、マウスの座標を安定した外部記憶装置に統合します。',
          item2:
            '最近のプロバイダーによって管理されています。離脱、焦点の合わない状態、スクロール、アンロード、またはKeyの変更によってリセットされます。',
          item3:
            '視点の反転やオフセットを通じて、装飾的なフォロー要素を配置することができます。ツールトップのメッセージも同じコンテキストを使用できます。',
        },
        accessibility: {
          item1:
            'タッチやキーボード操作によって、カスタムポインターが必ず使用されることはありません。',
          item2:
            '要素に従うことは不可能であり、補助技術に対しては隠すことができます。必要なフィードバックは、アクセス可能なコンテンツ内に配置されるべきです。',
        },
      },
      button: {
        description:
          'プラットフォームのセマンティクス、イベント、および禁止されたアクティビティに対応するボタンを保持します。',
        partNote: '単一の生のボタン要素であり、複合的な構成要素はありません。',
        behaviors: {
          item1:
            'デフォルトでは「type="button」と指定されますが、明示的にネイティブボタンの種類を指定することもできます。',
          item2: '転送元の属性、イベント、禁止状態、および要素のref情報。',
        },
        accessibility: {
          item1:
            'ネイティブのボタンのセマンティクスを使用し、ネイティブのキーボードでアクティブ化します。',
        },
      },
      command: {
        description:
          'キーボードナビゲーション機能を利用して、フィルタリングや選択が可能な、検索可能なコマンド集合をサポートしています。',
        behaviors: {
          item1:
            'カバー可能なフィルタリング機能を通じて、エントリーデータの値、タグ、およびキーワードを選別します。',
          item2:
            '焦点は入力欄に保持されます。方向キー、Home、End、Enterはナビゲーションや選択に使用されます。',
          item3: '制御された検索、現在の値の状態、および動的エントリの登録をサポートしています。',
        },
        accessibility: {
          item1: 'コンボボックスの入力をリストボックスに接続し、現在の子要素を公開します。',
          item2:
            'このエントリでは、optionのセマンティックを使用しています。これには、選択状態と無効状態が含まれます。',
        },
      },
      checkbox: {
        description:
          '一部の選択状態と、選択可能な制御付きグループとの調和を図った、オリジナルのチェックボックスをサポートしています。',
        behaviors: {
          item1:
            'レンダリングによる生のチェックボックスの表示が可能で、ブラウザでの選択や無効化の動作もサポートしています。',
          item2:
            '持続的な不確定な状態を追加し、選択可能な制御されたまたは非制御されたグループ値も含まれます。',
          item3:
            'グループ分けにより、共有可能なネイティブ名や、使用禁止の状態を設定することができます。',
        },
        accessibility: {
          item1: '生のチェックボックスを使用して入力します。',
          item2: '選択された複合ボックスには、aria-checked="mixed"の属性が付いています。',
        },
      },
      input: {
        description:
          '透明な生の入力フィールドで、refの転送や完全なプラットフォームの属性をサポートしています。',
        partNote: '単一の生の入力要素であり、複合的な構成要素はありません。',
        behaviors: {
          item1:
            'デフォルトでは「type="text」と設定され、完全なネイティブのinput属性が使用されます。',
          item2:
            '転送されるイベントには、「change」イベント、無効化、読み取り専用の状態、そして要素の参照が含まれます。',
        },
        accessibility: {
          item1: '生のinputの意味を保持する；利用者はアバナティブタグを提供する。',
        },
      },
      radio: {
        description:
          '生の単一選択入力機能があり、選択可能な単一値のグループ状態や方向のセマンティックをサポートしています。',
        behaviors: {
          item1:
            'レンダリング時に生のラジオ入力を使用でき、選択した値を一つのグループにまとめることができます。',
          item2:
            '制御されたまたは非制御されたグループ状態のサポート、共有名前、およびグループレベルでの禁止機能が可能です。',
        },
        accessibility: {
          item1: 'Radiogroup内で、ネイティブのラジオ入力を使用します。',
          item2: 'グループ分けによる露出の水平方向または垂直方向の意味。',
        },
      },
      select: {
        description:
          '単一選択、複数選択、文字入力による検索、キーボード操作、フォーム送信に対応したスタイルなしのリストボックスです。',
        behaviors: {
          item1:
            '選択値と開閉状態は制御・非制御の両方に対応します。Select.Multiple は選択を切り替えても閉じません。',
          item2:
            '方向キー、Home、End、Enter、Escape、および文字入力を使った検索がサポートされています。',
          item3: 'name を指定すると、非表示の input から単一の値または同名の複数の値を送信します。',
        },
        accessibility: {
          item1:
            'トリガーがリストボックスを制御し、展開状態を表示します。複数選択時は、aria-multiselectable属性を設定します。',
          item2:
            'オプションは、選択された状態と無効な状態の意味を明確にし、キーボードの焦点を管理します。',
        },
      },
      switch: {
        description:
          '強化されたスイッチの意味性と、選択された状態を通知するオリジナルのチェックボックス。',
        partNote:
          'スイッチセマティクスを持つ単独の生のチェックボックス入力形式で、複合的な構成要素はありません。',
        behaviors: {
          item1:
            'ネイティブコントロールされた状態と、非コントロールされた状態の両方をサポートしています。',
          item2: '原生のchangeイベントがキャンセルされない場合にonCheckedChangeを呼び出します。',
        },
        accessibility: {
          item1: '「role="switch"」を使用したオリジナルのチェックボックスを使って入力します。',
        },
      },
      textarea: {
        description:
          'ref の転送機能と、オリジナルな状態や行動を表す透明なオリジナルテキストエリアをサポートしています。',
        partNote: '単一の生のtextarea要素であり、複合的な構成要素はありません。',
        behaviors: {
          item1: '生の textarea 属性を受け入れ、ブラウザの編集機能を利用可能です。',
        },
        accessibility: {
          item1:
            '生の textarea のセマンティックを保持する。利用者はアバナティブタグを提供する必要があります。',
        },
      },
      accordion: {
        description:
          '状態の調整とループの焦点管理を通じて、単一または複数の展開可能な章をサポートします。',
        behaviors: {
          item1: '制御されたまたは非制御された、単項または複項の展開モードをサポートしています。',
          item2: '方向キー、Homeキー、Endキーは、トリガーが有効な間、焦点を移動させます。',
          item3:
            '禁止されているエントリは切り替えできず、ループフォーカスはそれらをスキップします。',
        },
        accessibility: {
          item1: '各トリガーは、内容領域と安定した、アバンダンスフルなIDで関連付けられています。',
          item2: 'エントリーフィルターは、設定可能なセマンティックタイトル階層内に位置しています。',
        },
      },
      collapsible: {
        description:
          '制御されたまたは非制御された状態をサポートし、トリガーセマンティクスと関連付けられた展開領域を定義します。',
        behaviors: {
          item1: '制御されたまたは非制御のオン状態での使用をサポートしています。',
          item2: 'トリガーがキャンセルされない限り、トリガーの内容は変更されません。',
        },
        accessibility: {
          item1:
            'トリガーとコンテンツは、aria-controlsやタグ付きのエリアのセマンティクに基づいて関連付けられています。',
          item2: 'トリガーは、現在の展開状態を表示します。',
        },
      },
      tabs: {
        description:
          '自動選択や方向キーによるナビゲーションが可能な、アクセシビリティに優れたタブページの集合をサポートしています。',
        behaviors: {
          item1:
            '制御されたまたは非制御されたアクティベーション値をサポートしています。デフォルトでは、最初に有効なタグが選択されます。',
          item2:
            'ArrowLeft、ArrowRight、Home、Endは、フォーカスと選択を移動させ、無効なタグをスキップします。',
        },
        accessibility: {
          item1: 'tablist、tab、tabpanelの役割を明らかにする。',
          item2: '各タグとパネルには、適切なIDと制御関係が設定されています。',
        },
      },
      breadcrumb: {
        description:
          'ラベル付きのパンクレーバーナビゲーションは、順序付きのエントリと現在のページの意味を含んでいます。',
        behaviors: {
          item1: 'パスに従ってエントリをレンダリングし、補助技術で隠される区切り文字を挿入します。',
          item2:
            'hrefがある場合、その項目はネイティブリンクです。そうでない場合は、現在のページを示すspanです。',
        },
        accessibility: {
          item1: 'ラベル付きのナビゲーションランドマークや順序付きリストを使用する。',
          item2: '現在のエントリには、デフォルトで aria-current="page" という属性が付いています。',
        },
      },
      'navigation-menu': {
        description:
          '調整レベルや垂直ナビゲーションにおけるトップレベルのリンクと展開されたコンテンツの関係です。',
        behaviors: {
          item1: 'リンクの活性化を調整し、制御された状態または非制御の状態での展開を考慮する。',
          item2:
            '方向キーは水平または垂直方向に沿って動き、禁止されているコントロールはスキップされます。',
          item3:
            'エスケープを使用してネストされたコンテンツを閉じたとき、フォーカスはトリガーに戻ります。',
        },
        accessibility: {
          item1: 'ネイティブのナビゲーションランドマークとリスト構造を使用する。',
          item2:
            'アクティブなリンクはaria-current属性を使用して表示され、展開トリガーは関連する内容を展開するために使用されます。',
        },
      },
      pagination: {
        description:
          '有限な結果集合に対して、境界が設定されたページ状態や、オリジナルのページ番号コントロールを提供します。',
        behaviors: {
          item1:
            '境界があるページ番号の範囲を計算し、最大の合計数に対して、コンパクトなエントリーリストを提供します。',
          item2:
            '制御されたまたは非制御されたページ番号、および各ページの行数の状態をサポートしています。',
          item3:
            '総数が変わった場合、無効になるか、または期限切れになるページ番号を特定の範囲内に制限します。',
        },
        accessibility: {
          item1: 'ラベル付きのページナビゲーションラベルを使用してください。',
          item2:
            '数字ページ番号ボタンには、現在のページに対応するaria-current属性が付加されています。',
        },
      },
      'context-menu': {
        description:
          '指標座標または、ネイティブのコンテキストメニューを通じてキーボード操作で開かれるメニューです。',
        behaviors: {
          item1: '指標の座標が開いている場合、再度呼び出す際に再定位します。',
          item2: 'また、Shift+F10やコンテキストメニューのキーを使って開くこともできます。',
          item3: '再利用可能なメニューの項目、選択状態、選択肢、サブメニュー、および閉じる行動。',
        },
        accessibility: {
          item1:
            '開くときは、焦点がメニューに移動し、閉じるときはコンテキストのターゲットに戻ります。',
          item2:
            'エントリは、menuitem、menuitemcheckbox、またはmenuitemradioのセマンティクを必要に応じて表示します。',
        },
      },
      dropdown: {
        description:
          'クリックする、キーボードを使う、タッチパッドを使う、または選択可能なホバリングによって開くことができる位置決め操作メニューです。',
        behaviors: {
          item1:
            'クリックによるアクティベーションと、選択可能なホバーによるアクティベーションをサポートしています。また、キーボードやタッチ操作によるアクティベーションも引き続きサポートされています。',
          item2: '視界の端にポータルコンテンツを配置し、反転させたり、オフセットを加えたりする。',
          item3:
            '循環キーボードナビゲーション、検索入力、選択の取消し、および外部のオフ機能をサポートしています。',
        },
        accessibility: {
          item1:
            'トリガー管理機能により、タグ付きのメニューが表示され、展開状態が明らかになります。',
          item2: '焦点が有効なメニュー項目に移動し、適切な時にトリガーに戻ります。',
        },
      },
      menu: {
        description:
          '組み合わせ可能な操作メニューで、選択、入力検索、項目の選択、およびサブメニューの操作が可能です。',
        behaviors: {
          item1:
            '制御されたまたは非制御の開放状態、入力検索、循環焦点、および選択の取消が可能です。',
          item2:
            'チェックボックスや単選リストの項目は、デフォルトで選択状態のまま、閉じられません。',
          item3:
            'ネストされたサブメニューの調整、ポインタのパス、キーボードの方向、および階層構造については、Escapeキーを使って閉じることができます。',
        },
        accessibility: {
          item1:
            'メニューやメニュー項目の役割を使用し、必要に応じて選択可能なバリアントを使用します。',
          item2:
            'キーボードナビゲーションでは、方向キー、Home、End、Enter、Escape、Tabを使ってアプリケーションを終了できます。',
        },
      },
      menubar: {
        description: '循環焦点とメニュー間のキーボードナビゲーションを統合したメニュー行。',
        behaviors: {
          item1: '開いているトップレベルのメニューを調整し、完全なメニューのエントリを共有する。',
          item2:
            '水平方向のキー、Home、Endは、メニュートリガー間で唯一の「Tab」の停止ポイントとして機能します。',
          item3:
            '開いているメニューは、ボタンを押すかハイライトすることで切り替えられます。空のメニューバーは常に閉じた状態です。',
        },
        accessibility: {
          item1:
            'メニューバーとメニュー項目の意味を使用し、最上層のタブの停止ポイントを保持します。',
          item2: 'エスケープを使って現在のメニューを閉じ、フォーカスをトリガーに戻します。',
        },
      },
      dialog: {
        description:
          'フォーカス管理、 dismissal、および階層的な隔離機能を備えた、モダルまたはノンモダルのダイアログ機能です。',
        behaviors: {
          item1: '制御されたまたは非制御のモダルや非モダルな開閉状態をサポートしています。',
          item2:
            'ポータルを通じてコンテンツをレンダリングし、ネストされた層を調整し、外部の処理やエスケープを閉じ、焦点を復元します。',
          item3:
            'モダルダイアログボックスの背景は隔離され、タブナビゲーションは内部に限定されます。',
        },
        accessibility: {
          item1:
            '内容は「dialog」セマンティックを使用し、マウントされたタイトルと説明のIDと関連付けられています。',
          item2:
            '開くときは、焦点がダイアログボックスに移動し、閉じるときはトリガーが戻ります。ただし、関連するイベントがキャンセルされない限りです。',
        },
      },
      popover: {
        description:
          'クリックするか、焦点を合わせた状態でアクティブになる、フォーカスに同期した非モダンなポップアップパネルをサポートしています。',
        behaviors: {
          item1:
            'クリックするかホバーすることでアクティブ化が可能です。また、制御された状態、位置指定、および外部のオフ機能もあります。',
          item2: '調整ネストされたポータル層と、選択可能な焦点の復元。',
          item3:
            '指標が隙間を横切るか、焦点が内部にある場合、インタラクティブなホバリングが行われた際に、内容は開いた状態を維持します。',
        },
        accessibility: {
          item1:
            '非モダムなダイアログのセマンティックを使用し、トリガーからデフォルトの名前を派生させます。',
          item2:
            'キーボードの焦点がインタラクティブなコンテンツに移動し、Escapeキーを押すと、トリガーの焦点が元に戻ります。',
        },
      },
      tooltip: {
        description:
          '遅延ホイスト機能や、フォーカス調整、位置決め、そして選択可能なスムーズな切り替え機能を備えた説明メッセージです。',
        behaviors: {
          item1:
            'closeOnClickの値はデフォルトでtrueです。falseに設定した場合、トリガーがアクティブな間、ダイナミックな説明が表示され続けます。',
          item2:
            '設定可能なホバー待ち時間の後に開きます。または、キーボードの焦点が合ったときに即座に開きます。',
          item3:
            '制御された状態、視点感知の位置決め、隙間を超える機能、そして選択可能なスムーズな切り替えをサポートしています。',
          item4:
            'エスケープ、無効状態、アンブレード、またはトリガーによって視界からの退出が行われます。',
        },
        accessibility: {
          item1:
            'ポップアップメッセージをトリガーの説明にリンクさせます。フォーカスは移動しません。',
          item2: 'タッチホールドを無視し、ネイティブのトリガー操作を保持する。',
        },
      },
      toast: {
        description:
          'ポータルを通じて、現実世界のメッセージを表示します。タイマーによる自動終了、一時停止、およびフォーカスキーボードのショートカット機能もサポートしています。',
        behaviors: {
          item1:
            'ポータルを通じて、開いているメッセージを共有ビューに配置できます。制御された状態か、非制御の状態かに関わらず、この機能は利用可能です。',
          item2: '指標または焦点が内部にある場合、タイムキーパーは自動的に停止します。',
          item3:
            '複数のメッセージを重ねることができ、プロバイダーのショートカットキーを使ってフォーカスを視界に移動できます。',
        },
        accessibility: {
          item1:
            '礼儀正しいステータス表示や即時アラートを使用し、リアルタイムでのエリアセマティクスを実現します。',
          item2:
            'マウントされたタイトルと説明は、アバンダント性のある関連性を持ち、焦点を奪わないようになっています。',
        },
      },
      layout: {
        description:
          'コラボレーション側のフリップ状態と構造の順序を調整する、セマンティックなページ領域。',
        behaviors: {
          item1:
            'デフォルトでは垂直に配置される構造領域ですが、必要に応じて水平に配置することもできます。',
          item2:
            '中性なLaneの境界を提供し、方向の組み合わせはセマンティックなコンテンツのサイズとは独立しています。',
          item3:
            '制御されたまたは非制御されたフラグの折りたたみ状態を調整し、カスタムトリガーのレンダリングを行います。',
          item4:
            '複数の独立したサイドバーをサポートしており、レンダリング関数を通じてサイドバーの状態にアクセスできます。',
        },
        accessibility: {
          item1:
            'ヘッダー、サイドアス、メイン、フッターは、生のセマンティック要素を使用してレンダリングされ、Laneは中性のdivとして保持されます。',
          item2:
            'サイドバーのトリガーが展開状態を表示し、キーボードを通じてその状態を変更することができます。',
        },
      },
      dock: {
        description:
          '境界に制約された可動域で、規格化された吸附や連続的な位置・方向の状態をサポートしています。',
        behaviors: {
          item1: '位置を、局所的な境界の4つの辺の中から設定可能なサブセットに限定します。',
          item2:
            '設定可能な等分吸附や、連続的な自由位置決め機能をサポートしています。また、水平方向や垂直方向への派生も可能です。',
          item3:
            '指標のドラッグ機能をサポートしています。また、方向キー、Homeキー、Endキー、およびAlt+矢印キーを使って、エッジ間での再配置も可能です。',
          item4:
            '利用者が明示的に提供するキーを使用して、非制御の位置情報を localStorage または sessionStorage に保存することができます。',
          item5:
            '水平および垂直の方向において、専用の移動ハンドルをロジカルな始点または終点に配置します。',
          item6:
            '独立して制御可能な状態、または制御されていない状態のロックや固定を提供します：ロック状態では移動が禁止され、固定状態では移動は可能です。',
        },
        accessibility: {
          item1:
            'プレミアムボタンを専用のモバイルハンドルとして使用し、ドック内のコンテンツが独立して操作できるようにします。',
          item2:
            'ハンドルには、デフォルトでアノテーションなしの名前、ロジカルな開始/終了位置、そしてマウスを動かしたり、エッジを切り替えるためのキーボードショートカットが表示されます。',
        },
      },
    },
    examples: {
      previousSlide: '前のページ',
      nextSlide: '次のページ',
      previousMonth: '先月',
      nextMonth: '来月',
      chooseDate: '日付を選択する',
      overview: '概要',
      accordionContentIsDisclosedByItsTrigger:
        'アコーディオンの内容は、そのトリガーによって展開されます。',
      details: '例の詳細',
      aSecondIndependentlyAddressableSection: '二番目の、独立してアクセス可能な章です。',
      primitives: 'プリミティブ',
      navigation: 'ナビゲーション',
      breadcrumb: 'パンくずリスト',
      frequency: '周波数',
      daily: '毎日',
      weekly: '毎週',
      projectDetails: 'エントリーデータの詳細',
      createdWithATriggerAndADisclosureRegion: 'トリガーと展開領域を通じて作成されます。',
      findACommand: '検索コマンド',
      searchCommands: '検索コマンド',
      noMatchingCommand: 'マッチするコマンドはありません。',
      actions: '操作',
      newFile: '新しいファイルの作成',
      openSettings: '設定を開く',
      rightClickThisFile: 'このファイルを右クリックしてください。',
      rename: '名前を変更する',
      duplicate: 'コピーを作成する',
      editProfile: '編集例示の詳細',
      profile: '例の詳細',
      updateYourPublicDetails: '公開情報の更新。',
      displayName: '表示名',
      done: '完了',
      archive: 'アーカイブ',
      movePrimitiveDock: 'モバイルプラットフォームのドック',
      dock: 'ドック',
      header: 'ヘッダー',
      toggleSidebar: 'サイドバーを切り替える',
      exampleSidebar: '例えば、サイドバーとして表示される内容',
      sidebar: 'サイドバー',
      mainContent: '主内容',
      footer: 'フッター',
      openMenu: 'メニューを開く',
      copy: 'コピー',
      paste: '貼付',
      export: 'エクスポート',
      exampleApplication: '例示的なアプリケーション',
      file: 'ファイル',
      new: '新規作成',
      save: '保存',
      edit: '編集',
      undo: '撤回',
      redo: '再作業',
      exampleNavigation: '例示的なナビゲーション',
      learn: '学習する',
      guides: 'ガイド',
      examples: '使用例',
      previous: '前へ',
      next: '次へ',
      openPopover: 'ポップアップパネルを開く',
      thisPanelIsPositionedRelativeToItsTrigger:
        'このパネルは、トリガーに比べて位置が決められています。',
      close: '閉じる',
      density: '密度',
      compact: 'コンパクト',
      comfortable: '快適',
      project: '項目',
      chooseProject: '選択する項目',
      virgoDocs: '項目 A',
      primitiveInformation: '元語情報',
      aHeadlessTabPanel: '無形式のタグページボード。',
      composableRootListTabAndPanelParts:
        '組み合わせ可能な root、list、tab、および panel の部分です。',
      showToast: 'メッセージを表示する',
      saved: '保存済みです。',
      yourChangesAreReady: '変更は完了しました。',
      dismiss: '閉じる',
      hoverOrFocus: 'ホバーするか、焦点を合わせる',
      helpfulContext: '文脈に関するヒント',
      nativeButton: '生まれたボタン',
      projectName: '項目名',
      notifications: 'メッセージ',
      notes: '備考：',
      moveYourMouseHere: 'マウスをここに移動してください',
      pointerFeedback: 'カーソル',
      headlessByDefault: 'デフォルトではスタイルがありません。',
    },
  },
  components: {
    catalogue: {
      title: 'コンポーネント',
      description:
        '直接使用可能なReactのインターフェースコンポーネントにより、一般的なインターフェースのニーズに対して、統一されたスタイルとインタラクションを提供します。',
      component: 'コンポーネント {{index}}',
      groups: {
        general: '基本',
        layout: 'レイアウト',
        navigation: 'ナビゲーション',
        'data-entry': 'データ入力',
        interaction: '操作',
        'data-display': 'データ表示',
        feedback: 'フィードバック',
        actions: 'アクション',
      },
      sidebarLabels: {
        statistic: '統計値',
        result: '処理結果',
        carousel: 'カルーセル',
        steps: 'ステップ',
        collapsible: '折りたたみ',
        slider: 'スライダー',
        'color-picker': 'カラーピッカー',
        'time-picker': '時刻選択',
        'date-picker': '日付選択',
        calendar: 'カレンダー',
        timeline: 'タイムライン',
        form: 'フォーム',
        field: '入力フィールド',
        table: 'テーブル',
        tree: 'ツリー',
        combobox: 'コンボボックス',
        toolbar: 'ツールバー',
        button: 'ボタン',
        surface: 'サーフェス',
        dock: 'ドック',
        layout: 'レイアウト',
        separator: '区切り線',
        breadcrumb: 'パンくずリスト',
        dropdown: 'ドロップダウン',
        'navigation-menu': 'ナビゲーションメニュー',
        pagination: 'ページネーション',
        tabs: 'タブ',
        checkbox: 'チェックボックス',
        input: 'テキスト入力',
        radio: 'ラジオボタン',
        'segmented-control': 'セグメント切り替え',
        select: 'セレクト',
        switch: 'スイッチ',
        cursor: 'カーソル',
        accordion: 'アコーディオン',
        avatar: 'アバター',
        badge: 'バッジ',
        card: 'カード',
        empty: '空の状態',
        popover: 'ポップオーバー',
        kbd: 'キーボードのキー',
        tag: 'タグ',
        tooltip: 'ツールチップ',
        alert: 'アラート',
        dialog: 'ダイアログ',
        drawer: 'ドロワー',
        progress: '進捗表示',
        skeleton: 'スケルトン',
        spinner: 'スピナー',
        toast: 'トースト',
        command: 'コマンドパレット',
        'context-menu': 'コンテキストメニュー',
        'floating-action': 'フローティングボタン',
        menu: 'メニュー',
        menubar: 'メニューバー',
      },
      metadata: {
        statistic: 'ラベル、数値、接頭語、変化傾向、および補助的な説明を含む統計指標です。',
        result: '状態、タイトル、復元操作、および補助的な内容を含む結果のフィードバック。',
        carousel: 'コンテンツの繰り返し表示',
        steps: '手順',
        collapsible: '折りたり可能なエリア',
        slider:
          '生の数値スライダーでは、範囲の制約、キーボード操作、および統一されたフィールドの意味性がサポートされています。',
        'color-picker':
          '生まれながらにして選ばれた色や再利用可能なHEXカラーブロックを通じて、不透明なsRGBカラーを選択できます。',
        'time-picker':
          'ローカルタイムの入力に対応しており、ネイティブのセグメント編集、精度の設定、およびブラウザの制約チェックが可能です。',
        'date-picker': '生年月日の入力とカレンダーのフルームには、同じ日付値が使用されます。',
        calendar:
          'ローカライズされた月間カレンダーグリッドでは、個別の選択や表示状態、日付の制約、キーボードでのナビゲーションがサポートされています。',
        timeline: '時間、説明、進捗スタイルを持つ順序付けされたイベントシーケル。',
        form: '生のフォームの組み合わせと統一されたフィールドのレイアウト。データの管理、チェック、および送信状態の処理。',
        field:
          '単一のコントロールフィールドで、タグ、説明、メッセージ、ステータスが自動的に関連付けられます。',
        table:
          'セマンティック表では、密度、配置、境界線、スクロール機能が提供され、データの操作はアプリケーションによって管理されます。',
        tree: 'アクセス可能なネストされた階層があり、明示的な選択、制御された展開、およびキーボードによるナビゲーションがサポートされています。',
        combobox:
          '編集可能な単選リストです。フィルタリング機能のサポートがあり、入力法に安全なキーボードインタラクションや、共有フルセットの位置決めも可能です。',
        toolbar:
          '組み合わせた独立操作やポップアップウィンドウのトリガーバナーを使用し、方向キーでのナビゲーションもサポートしています。',
        button: 'テキストタグやアバターマークを通じて、即時操作を実行できます。',
        surface:
          '既存のスペースに、視覚的な外観や装飾の背景、素材を提供するだけで、内容を配置したり、構造的な意味を与えることはありません。',
        dock: '移動可能なインターフェース領域を境界の端に取り付けることができ、吸附や連続的な位置決め、独立した移動のロック機能、および選択可能なブラウザでの持続的な表示がサポートされています。',
        layout:
          '組合的な意味領域と独立した空間の区切り方があり、折りたり可能なサイドバー、stickyまたは固定のタイトルエリア、応答性のあるサイズ、共有可能なSurfaceスタイルをサポートしています。ナビゲーションは独立して機能します。',
        separator: '視覚的、意味的な、またはその両方の観点から、隣接するコンテンツを区別する。',
        breadcrumb:
          '原生リンクを通じて、現在のページのプロジェクト表示階層内の現在の位置に接続します。',
        dropdown:
          'ホバー操作やクリックによるアクティベーションが可能です。また、12か所に配置されたボタンや分割ボタンのコンテキスト操作メニューもあります。',
        'navigation-menu':
          '水平または垂直のナビゲーションリンクを表示でき、アクティブ化、非表示、およびネストされた展開機能をサポートしています。',
        pagination:
          '境界線のあるページ番号、選択可能な総数、各ページの行数の設定、および迅速なジャンプによるページング機能を利用する。',
        tabs: '標準のタブページの意味論、キーボードでのナビゲーション、およびライン、プレイン、またはカードスタイルの切り替えによって、関連するコンテンツパネルを操作できます。',
        checkbox:
          '独立なブールオプションを切り替えることができ、グループ内での複数選択や、部分的な選択も可能です。',
        input:
          '単行テキストの受信機能があり、装飾のオプション、クリア機能、パスワードの表示、および元の入力形式をサポートしています。',
        radio: '標準の円形単選コントロールを使用し、グループ内から値を選択します。',
        'segmented-control':
          '連続するセグメント形式で、厳密に排他的オプションを表示します。これは、単選式のセグメントの意味に基づいています。',
        select:
          'キーボードで一つまたは複数の値を選択できます。Select.Group で関連する項目にグループ名を付け、Select.Separator で区切り線を表示します。',
        switch:
          '慣れ親しんだカプセル型のコントロールやコンソールのプッシュボタンを通じて、即時の二値状態を切り替えることができます。',
        cursor:
          '限定された範囲内でのマウス追跡、半透明のVirgoポインタ、そして再利用可能なポインタの追跡フィードバック。',
        accordion:
          '関連する章節を、独立してまたは相互に展開可能な、サポートテーマの変更に利用できるパネルとして整理します。',
        avatar:
          '画像や信頼性の高いバックアップコンテンツを通じて、個人、チーム、または組織を表現します。',
        badge:
          'コンパクトなカウントや状態マークを他の要素に付与することも可能です。これは、画面内で表示されることもあります。',
        card: '関連する内容を一つにまとめ、インタラクティブな意味合いを加えない。',
        empty: '組織が提供する空のコンテンツメッセージと、選択可能な操作。',
        popover:
          'コンテキスト情報やインタラクティブなコンテンツ用の、非モダンなフローティングパネルです。',
        kbd: '単独のキーやショートカットの組み合わせを表示します。',
        tag: 'コンパクトで独立した分類や状態のメタ情報を表示します。',
        tooltip:
          'ホバー状態やキーボードの焦点を当てた時に、短い非インタラクティブな説明が表示されます。',
        alert:
          '意味のある意図、構造化された内容、および選択可能な使用方法を通じて、行内ページやフォームのフィードバックを継続的に表示します。',
        dialog:
          'モダムまたはノーモダムのVirgoフロートパネルに、重要な内容や短いタスクが表示されます。',
        drawer:
          '画面の端から、Dialogによってドライブされる一時的なワークスペースパネルが表示されます。これには、独立したインタラクティブプロトコルは必要ありません。',
        progress: '進捗状況を表す、既に完了した作業の量を指します。',
        skeleton: 'レイアウトの読み込み時に、視覚的な内容の占有領域を提供します。',
        spinner: '指示が不確定な長さの作業を行い、非同期状態を管理しません。',
        toast:
          '通知カードやコンパクトなフィードバックを通じて、短い非ブロッキングの結果を伝えることができます。オプション設定やタイムアウト機能もサポートされています。',
        command:
          '行内リストやダイアログボックスのコマンドパネルで検索し、アプリケーションコマンドを実行します。',
        'context-menu':
          '現在のコンテキストに対して操作を行い、ポインターの位置やキーボードを通じて開くことができます。',
        'floating-action':
          '階層構造の円形操作は、単独で使用することも、障害のないポップオーバー内で組み合わせて使用することもできます。位置決めは、コンテナのレイアウトによって行われます。',
        menu: 'ボタンによって引き起こされる操作には、共有されたチェックボックス、単選リスト、およびネストされたメニュー項目が含まれます。',
        menubar:
          '水平の焦点の移動とメニューの開きを調整しながら、アプリケーション操作のグループを整理します。',
      },
    },
    carousel: {
      overview: {
        description:
          '画像や完全にインタラクティブなページのスライドショー用のエクスプレッションフレームワークです。このコンポーネントは、ナビゲーション、トランジショナル処理、アバナシティ機能、再生機能を担当し、コンテンツはユーザーが提供します。',
      },
      specimen: {
        referenceSpecimen: '参考例',
        contract: '同じ外観、自由な内容',
      },
    },
    collapsible: {
      overview: {
        description:
          '展開ボタンと名前を表示するエリアから構成されており、制御された展開と非制御された展開の両方をサポートしています。',
      },
      specimen: {
        referenceSpecimen: '参考例',
        contract: '業務担当のコンポーネント',
      },
    },
    steps: {
      overview: {
        description:
          '順序立てられた手順の説明、業務の進捗状況、および選択可能な手順の操作について。',
      },
      specimen: {
        referenceSpecimen: '参考例',
        contract: '業務担当のコンポーネント',
      },
    },
    timeline: {
      overview: {
        description: '時間、説明、進捗スタイルを持つ順序付けされたイベントシーケル。',
      },
      specimen: {
        referenceSpecimen: '参考例',
        contract: '意味の組み合わせ',
      },
    },
    calendar: {
      overview: {
        description:
          'ローカライズされたカレンダーは、コンパクトなデザインやフルスペースのパネルを提供しており、月/年表示、日付の制約、キーボードでのナビゲーション機能もサポートしています。',
      },
      specimen: {
        referenceSpecimen: '参考例',
        contract: '意味の組み合わせ',
      },
    },
    datePicker: {
      overview: {
        description: '生年月日の入力とカレンダーのフルームには、同じ日付値が使用されます。',
      },
      specimen: {
        referenceSpecimen: '参考例',
        contract: '意味の組み合わせ',
      },
    },
    timePicker: {
      overview: {
        description:
          'テーマに沿った時間の選択を行い、生の編集や制約チェックを保持することができます。循環、秒数の設定、および操作のクリアや完了を行うことも可能です。',
      },
      specimen: {
        referenceSpecimen: '参考例',
        contract: '意味の組み合わせ',
      },
    },
    colorPicker: {
      overview: {
        description:
          '色块や色値トリガー、HEX/RGB形式での編集機能、色相、および選択可能な不透明度のsRGBカラー抽出機能をサポートしています。',
      },
      specimen: {
        referenceSpecimen: '参考例',
        contract: '意味の組み合わせ',
      },
    },
    slider: {
      overview: {
        description:
          '単一値と複数のスライダーによる値の入力が可能で、範囲制約、キーボード操作、および統一されたフィールドの意味性がサポートされています。',
      },
      specimen: {
        referenceSpecimen: '参考例',
        contract: '意味の組み合わせ',
      },
    },
    accordion: {
      overview: {
        description:
          'アクセス可能なタイトルボタンやタグ付きのコンテンツエリアを通じて、関連する章を順次展開します。',
      },
      facts: {
        modes: 'モード',
        sizes: 'サイズ',
        variants: '変種',
      },
      specimen: {
        referenceSpecimen: '参考例',
        ariaHeadings: 'ARIA タイトル',
        arrowNavigation: '方向キーでナビゲーションを行う',
        defaultStyle: 'デフォルトのスタイル',
      },
      variants: {
        title: '変種',
        description:
          'デフォルトでは区切り線を使用し、Borderedではエントリを同じレイアウトにまとめます。Ghostを使えば、視覚的な区切りを取り除くことができます。',
      },
      sizes: {
        title: 'サイズ',
        description:
          'サイズを統一して調整し、タイトルやフォント、アイコン、内容間の距離を決めて、全体の密度を保つ。',
      },
      modes: {
        title: '選択モード',
        description:
          'シングルモードでは、最大1つの章のみを展開できます。マルチモードでは、各章を独立して切り替えることができます。',
      },
    },
    alert: {
      overview: {
        description:
          '意味のある意図、構造化された内容、およびアプリケーション管理の操作を通じて、現在のコンテキスト内でページレベルのフィードバックを継続的に提供します。',
      },
      facts: {
        intents: '意味の意図',
        variants: '変種',
        default: '既定',
        soft: '柔らかい',
      },
      specimen: {
        referenceSpecimen: '参考例',
        persistent: '継続して表示される',
        inline: '業界内',
        themeAware: '適応可能なテーマ',
      },
      intents: {
        title: '意味の意図',
        description: '状態アイコンは、さまざまな意味を強調し、色だけで情報を伝えることを避けます。',
      },
      content: {
        title: '内容構造',
        description:
          '簡単なタイトルのみを使用できます。説明や復元の手順が必要な場合にのみ、詳細な説明を追加してください。',
      },
      action: {
        title: 'アプリケーション操作',
        description:
          'アクションとは、レイアウトのスロットのことです。アプリケーションはコントロールを提供し、その動作を管理します。',
      },
      close: {
        title: '閉じることができます',
        description:
          'この操作は、利用者にのみ通知されます。この例では、アプリケーションの状態を削除することで、復元も可能です。',
      },
      customIcon: {
        title: 'カスタムアイコン',
        description: 'カスタムのステータスアイコンとセマティックカラーを使用する。',
      },
    },
    avatar: {
      overview: {
        description:
          'トークンに基づくサイズ設定、信頼性の高いバックアップコンテンツ、そして簡単に分類されたアイデンティティ画像の表示を使用します。',
      },
      facts: {
        sources: '出典',
        image: '画像',
        fallback: '予備内容',
        text: 'テキスト',
        composition: '組み合わせ',
        group: 'グループ分け',
      },
      specimen: {
        referenceSpecimen: '参考例',
        image: '画像',
        fallback: '予備内容',
        presenceAndGroup: 'オンライン状態とグループ分け',
      },
      content: {
        title: '画像とバックアップコンテンツ',
        description:
          '画像の出典がない場合や、読み込みに失敗した場合には、バックアップのコンテンツが表示されます。',
      },
      sizes: {
        title: 'サイズと形状',
        description:
          '3種類の固定サイズに対応しており、円形の個人アバターと四角形の実物画像が利用可能です。',
      },
      composition: {
        title: 'バッジとグループの組み合わせ',
        description:
          'オンライン状態はBadgeが担当しています。グループは軽量のビジュアルコレクションとして保持されます。',
      },
    },
    badge: {
      overview: {
        description:
          '宿主要素に付随する小さなカウントや状態マークも、独立して行内で表示されることがあります。',
      },
      facts: {
        forms: '形態',
        count: '数え上げる',
        status: 'ステータス',
        dot: '丸い点',
        standalone: '独立して使用する',
        inline: '業界内',
      },
      specimen: {
        referenceSpecimen: '参考例',
        attachedCount: '付着回数',
        statusDot: '状態のドット',
        inlineMetadata: '業界内の基本情報',
      },
      counts: {
        title: 'カウントとオーバーフロー',
        description:
          '数値のカウントはコンパクトに保たれ、上限はmaxです。明示的にshowZeroを設定しない限り、ゼロ値は表示されません。',
      },
      status: {
        title: '丸印と意味の意図',
        description:
          '意味のあるポイントには、アバナティブタグを使用します。セマンティックの意図は、任意の色に依存しません。',
      },
      composition: {
        title: 'ボタン、アイコン、そして独立したマーク',
        description:
          'インジケーターはポインタのイベントを無視し、パッケージされたコントロールは通常通りの操作が可能です。',
      },
      motion: {
        title: '呼吸のドット',
        description:
          'animation="breathe" を通じてオンにします。システムが動的効果を減少させたときに、静的な状態を維持します。',
        static: '静的なポイント',
        breathing: '呼吸のドット',
      },
    },
    breadcrumb: {
      overview: {
        description:
          '生のリンク、順序付きのリストのセマンティック、そして明確な現在のページのマークを通じて、階層内の現在の位置を表現します。',
      },
      facts: {
        items: '項目数',
        separator: '区切符',
        custom: 'カスタマイズ',
        semantics: '意味論',
        native: '原生体',
      },
      specimen: {
        referenceSpecimen: '参考例',
        nativeLinks: 'プレゼントリンク',
        orderedPath: '順序付けられたパス',
        currentPage: '現在のページ',
      },
      basic: {
        title: '基本的な使い方',
        description:
          '上級のパスにはネイティブリンクが使用され、最後の項目は現在のページを示しています。',
      },
      icons: {
        title: 'アイコン',
        description:
          '装飾アイコンは、バーアイコンと組み合わせることができ、デフォルトの区切り記号やリンクの意味は変更されません。',
      },
      separator: {
        title: '区切符',
        description:
          '装飾の区切り文字のみを変更する。エントリの内容と階層は一致している必要がある。',
      },
      dynamicValue: {
        title: '動的値',
        description:
          '実行時の値は、ReactNodeのエントリ内容によって自然に表示され、ルーティングの統合は不要です。',
      },
    },
    kbd: {
      description: '単独のキーやショートカットの組み合わせを表示します。',
      referenceSpecimen: '表示例',
      actions: 'キーの組み合わせ',
      keyboard: 'Kbd はキーを表示します。ショートカットの処理はアプリ側で行います。',
      exampleDescription:
        'グループ内のキーのサイズをそろえ、記号の組み合わせに読み上げ用の名前を付けます。',
      command: 'コマンド、シフト、P',
      control: 'コントロール、K',
      search: '検索',
      dismiss: '閉じる',
    },
    toolbar: {
      exampleDescription:
        '独立ボタンを使って、アイコンや文字を更新したり、メニューを開くこともできます。',
      description:
        '組み合わせた独立操作とポップアップウィンドウのトリガーバナーを使用し、共通の選択値は管理されません。',
      referenceSpecimen: '参考例',
      actions: 'ツールバーの操作',
      keyboard:
        'タブを使って入力や離脱を行うことができます。方向キー、Homeキー、Endキーは、利用可能なコントロール間で移動できます。入力欄や開いているメニューは、そのままキーボード操作が可能です。',
      export: 'エクスポート',
      theme: 'テーマのアイコンを切り替える',
      more: 'より多くの操作',
      profile: 'マイページ',
      settings: '設定',
    },
    button: {
      groups: {
        title: 'ボタン群',
        description:
          '組み合わせに関する独立した操作は、間隔や連続するエッジをサポートしています。共通の選択値は管理されません。',
        reset: 'デフォルト設定に戻す',
        done: '完了',
        editing: '編集操作',
        copy: 'コピー',
        paste: '貼付',
      },
      overview: {
        description:
          'クリックやキーボード操作でアクションを実行します。Virgo のプリミティブをベースに、デザイントークンでスタイルを統一しています。',
      },
      facts: {
        variants: '変種',
        sizes: 'サイズ',
        states: '状態',
      },
      specimen: {
        referenceSpecimen: '参考例',
      },
      variants: {
        title: 'バリエーション',
        description: '操作の重要度に合わせて 4 種類のスタイルから選べます。',
      },
      sizes: {
        title: 'サイズ',
        description: '4種類の高さは、Virgoのサイズ基準体系に直接対応しています。',
      },
      icons: {
        title: 'アイコン',
        description:
          'アイコンは currentColor を継承し、サイズや間隔は Button によって管理されます。',
      },
      states: {
        title: '状態',
        description:
          'ホバー状態やアクティブ状態は直接互いに操作できます。Tabキーを使って、フォーカスが表示される部分を確認できます。',
      },
    },
    card: {
      overview: {
        description:
          'Surface Tokenに基づいたコンテンツの構造を採用し、明示的なインタラクションは導入されません。',
      },
      facts: {
        variants: '変種',
        sizes: 'サイズ',
        slots: 'スロット',
      },
      specimen: {
        referenceSpecimen: '参考例',
        surfaceBacked: 'Surfaceに基づいて',
        consumerOwnedContent: '内容は利用者が提供します。',
        explicitActions: '明示的な操作',
      },
      structure: {
        title: '基本的な使い方とタイトルエリア',
        description: 'カードに関する組織の内容；文書のタイトルの階層は、利用者が選択します。',
      },
      actions: {
        title: '底部の操作',
        description: '操作は、フッタースロットに明示的なコントロールとして組み込まれます。',
      },
      variants: {
        title: '線の引き方と階層',
        description:
          'このバリエーションは、既存のSurfaceのフレーム、色調、丸みを帯びたエッジ、および階層構造のトークンと直接対応しています。',
      },
      composition: {
        title: 'アバター、バッジ、および任意の組み合わせ',
        description:
          'カードは通常の子供たちを受け入れます。内容に制限はなく、その構造をそのまま使用できます。',
      },
    },
    checkbox: {
      overview: {
        description:
          '統一された標準形状のボールおよび複数選択型コントロールを採用しています。ネイティブのチェックボックスに基づき、選択範囲の拡張やグループ選択機能が追加されています。',
      },
      facts: {
        selection: '選択する',
        disabled: '無効',
        group: 'グループ分け',
        yes: '支持する',
      },
      specimen: {
        referenceSpecimen: '参考例',
        '16pxControl': 'コントロールのサイズ：16px',
        radius4: '丸みを帯びた4',
      },
      basic: {
        title: '基本的な使い方',
        description:
          'チェックボックスは、選択されていない状態、選択されている状態、および一部選択されている状態で、同じ視覚的サイズを使用します。',
      },
      disabled: {
        title: '無効',
        description:
          '無効化時に、選択されていない状態、選択中の状態、および一部選択された状態を保持し、独立したビジュアルバリエーションを導入しない。',
      },
      group: {
        title: 'グループ分け',
        description:
          'チェックボックスのグループは、複数の値をまとめて管理します。各チェックボックスは、元のフォームの意味を保持します。',
      },
      checkAll: {
        title: '全部選択',
        description:
          '不確定な状態は、グループ内の一部の項目が選択されていることを自然に表しています。',
      },
    },
    command: {
      overview: {
        description:
          '検索アプリケーションの操作では、フォーカスを単一の入力フィールドに保ち、現在の結果を実行します。',
      },
      facts: {
        modes: 'モード',
        inlineDialog: '業界内・ダイアログボックス',
        search: '検索',
        builtIn: '内蔵',
        results: '結果',
        grouped: 'グループ分け',
      },
      specimen: {
        referenceSpecimen: '参考例',
        singleInput: '単一入力欄',
        groupedResults: 'グループ分けの結果',
        keyboardFirst: 'キーボード優先',
      },
      inline: {
        title: '業界内の命令リスト',
        description:
          '設定を入力するか、ホームキーを使って現在のオプションを切り替えます。Enterキーを押して選択を行います。',
      },
      dialog: {
        title: 'ダイアログボックスのコマンドパネル',
        description:
          'ボタンをクリックして開くか、この例をフォーカスした後で⌘/Ctrl Kを押してください。このショートカットキーは、ページの他の部分でのキーの使用を妨げません。',
      },
      filter: {
        title: 'カスタムフィルタリング',
        description: 'このリストは、各コマンドの値の開始部分のみをマッチします。',
      },
    },
    cursor: {
      overview: {
        description:
          '小さなガラス製の指標が、コンテキストをすぐそばに表示します。画布、エディター、またはアプリケーション全体に限定することができます。',
      },
      facts: {
        input: '入力する',
        mouseAware: 'マウスを感知する',
        visual: '視覚的表現',
        yoursOrVirgo: '独自アイコンまたは Virgo',
        feedback: 'フィードバック',
        pointerFollow: '指標に従って',
      },
      specimen: {
        summary: '動的なコンテキスト',
        referenceSpecimen: '参考例',
        scopedInput: '入力範囲を限定する',
        customVisuals: 'カスタムビジュアライズ',
        keyboardReady: 'キーボードのサポート',
      },
      lifecycle: {
        title: 'ライフサイクル',
        description:
          'カーソル管理は、追跡と視覚的表示を担当しており、利用者は最近の作用域を購読します。',
        note: 'マウスの座標は、各アニメーションフレームごとに一度だけ統合されます。作用域の外除く、スクロール、ウィンドウの焦点の喪失、可視性の変化、キャンセル、ルートリダイナス、アンブレードの操作は、ポインターの追跡フィードバックを消去します。タッチやタブレットによる入力は、元の入力行動を保持します。キーボードによって引き起こされるツールチップは、要素のアンカーポイントと説明の関連性を保持します。',
      },
    },
    dialog: {
      overview: {
        description:
          '明確なタイトル、構造化された内容、そして予測可能な操作を通じて、注意を意思決定や短いタスクに集中させます。',
      },
      facts: {
        sizes: 'サイズ',
        default: '既定',
        modal: 'モダリティ',
        style: 'スタイル',
        themeContract: 'Theme Contract',
      },
      specimen: {
        referenceSpecimen: '参考例',
        focusTrapped: '焦点は内部に限定される',
        escapeReady: 'エスケープ機能をサポートしています。',
        themeAware: '適応可能なテーマ',
      },
      sizes: {
        title: 'サイズ',
        description:
          'タスクに適切に収まりうる最小のパネルを選択してください。サイズは、幅、間隔、タイトルレイヤーを同期して変更されます。',
      },
      form: {
        title: 'フォームのダイアログボックス',
        description:
          '制御状態では、データ処理が完了した後にダイアログボックスを閉じることができます。',
      },
    },
    dock: {
      overview: {
        description:
          '移動可能なインターフェース領域を境界の端に取り付けることができ、吸附や連続的な位置決め、独立した移動のロック機能、および選択可能なブラウザでの持続的な表示がサポートされています。',
      },
      facts: {
        edges: '端緒',
        positioning: '位置決定',
        orientations: '方向',
        storage: '保存',
      },
      specimen: {
        summary: '上部・12個の吸着エリア',
        referenceSpecimen: '参考例',
        interactionChrome: 'インタラクティブなコントロール',
        snapFreePlacement: '吸着と自由な位置決め',
        keyboardRepositioning: 'キーボードの再配置',
        startEndHandle: '開始位置／終了位置のハンドル',
      },
      controlledPlacement: {
        title: '位置の制御',
        description:
          '製品の状態を通じて、top、right、bottom、leftの位置を制御することができます。指標とキーボードのインタラクションは、依然として正規化された位置を報告し続けます。',
      },
      freePositioning: {
        title: '自由な位置決め',
        description:
          'snapDivisions を false に設定すると、連続的な归一化された指標の移動、正確なデフォルト位置、および1%のキーボードでの微調整が可能になります。',
      },
      persistentPlacement: {
        title: '持続可能な位置情報',
        description:
          '非制御の Dockは、ユーザーが明示的に提供するキーを使用して、ローカルまたはセッションストレージから規格化された位置に戻ることができます。',
      },
      handlePosition: {
        title: 'ハンドル位置',
        description:
          'ドックのハンドルは、デフォルトではロジカルな開始点に設定されています。また、ロジカルの終わりに移動することも可能です。そのため、APIを水平または垂直の物理的な方向に結びつける必要はありません。',
      },
      lockPin: {
        title: 'ロックアップと固定',
        description:
          '各ドックには、ヒント付きのロック機能や固定機能が含まれており、ハイライトされたりフォーカスされたときに表示されます。ロック機能はコンテンツの移動を阻止し、固定機能はコンテンツがスクロールされる際にドックの位置を維持します。',
      },
    },
    drawer: {
      overview: {
        description:
          '任意の画面の端から、一時的なチェッカーや設定パネル、または補助的なサンプルエリアを開き、同時にDialogのインタラクティブモデルを保持します。',
      },
      facts: {
        placements: '位置',
        sizes: 'サイズ',
        default: '既定',
        right: '右側',
      },
      specimen: {
        referenceSpecimen: '参考例',
        dialogBehavior: '対話 インタラクティブな行動',
        edgeMotion: 'エッジの動きの効果',
        scrollableBody: 'スクロール可能な本文',
      },
      placements: {
        title: '位置',
        description: '下層の例のコンテキストを最も保持できる、物理的な画面の端を選びます。',
      },
      sizes: {
        title: 'サイズ',
        description:
          'サイズの制御では、サイドの引き出しの幅や、上部または下部の引き出しの高さを調整します。',
      },
      anatomy: {
        title: 'タイトル欄、本文、そして下部',
        description:
          '本文はスケーラブルであり、独立してスクロール可能です。タイトルエリアと操作エリアは安定して保たれます。',
      },
      form: {
        title: 'フォームの内容',
        description:
          '制御された状態では、アプリケーションがフォームを検証し、保存した後でパネルを閉じることができます。',
      },
      nonModal: {
        title: '非モダム式引き出し',
        description: '周囲の例示領域で直接操作が必要な場合は、非モダルな動作を使用します。',
      },
    },
    dropdown: {
      overview: {
        description:
          '関連する操作が手元にあります。メニューは必要な場所で開き、明確な選択肢と馴染みのあるキーボード操作が可能です。',
      },
      facts: {
        triggers: 'トリガー方式',
        hoverClick: 'ホバー / クリック',
        placement: '位置',
        '12Positions': '12の位置',
        actions: '操作',
        splitButton: '分裂ボタン',
      },
      specimen: {
        summary: '文脈に沿った操作',
        referenceSpecimen: '参考例',
        virgoIcons: 'Virgo アイコン',
        keyboardReady: 'キーボードのサポート',
        themeAware: '適応可能なテーマ',
      },
      triggers: {
        title: 'ホバーとクリック',
        description:
          '2種類のアクティベーションモードがあります。無効化されたエントリは操作できません。破壊的な操作は「danger」スタイルで行われます。',
      },
      placement: {
        title: '位置と矢印',
        description:
          '12の優先される位置。メニューは視界の端で反転し、オフセットされます。選択可能な矢印は、トリガーに沿って動きます。',
      },
      split: {
        title: '分裂ボタンとカスタムトリガー',
        description:
          'メインボタンをクリックすると、関連する操作が実行されます。デフォルトの省略記号、またはカスタムのVirgoアイコンを使用することができます。',
      },
      controlled: {
        title: '制御された状態とキーボード',
        description:
          '方向キー、Homeキー、Endキーを使ってテキストを入力しながらナビゲートします。Escapeキーを押すと、フォーカスが元に戻ります。Tabキーを押すと、次のコントロールに移動します。',
      },
      density: {
        title: 'サイズ',
        description:
          '4種類のトリガーのサイズが一致しており、メニューの密度も適切に設定されています。既存のButtonやレイアウト用のトークンを使用しています。',
      },
    },
    empty: {
      overview: {
        description:
          'アプリケーションが提供する空のコンテンツ文案は、意味を持ち、組み合わせ可能な構造で表現されています。',
      },
      facts: {
        slots: 'スロット',
        sizes: 'サイズ',
        intent: '意味の意図',
        neutral: '中性',
      },
      specimen: {
        referenceSpecimen: '参考例',
        consumerCopy: '使用する際のキャッチコピー',
        composableSlots: '組み合わせ可能なスロット',
        neutralGuidance: '中性な導入',
      },
      basic: {
        title: '基本的な使い方と説明',
        description:
          '各単語は使用者によって提供されます。Emptyは、安定した構造と表示のみを提供します。',
      },
      complete: {
        title: 'アイコン、説明、操作',
        description:
          '選択可能なスロットの組み合わせには、既存のアイコンやコントロールが含まれます。ビジネスロジックは追加されません。',
      },
      searchCompact: {
        title: '検索とコンパクトな状態',
        description: '小さなサイズは限られた空間に適しており、同じ構造を維持できます。',
      },
    },
    form: {
      overview: {
        description:
          '生のフォームの組み合わせと統一されたフィールドのレイアウト。データの管理、チェック、および送信状態の処理。',
      },
      specimen: {
        referenceSpecimen: '参考例',
        contract: '意味の組み合わせ',
      },
    },
    field: {
      overview: {
        description:
          '単一のコントロールフィールドで、タグ、説明、メッセージ、ステータスが自動的に関連付けられます。',
      },
      specimen: {
        referenceSpecimen: '参考例',
        contract: '意味の組み合わせ',
      },
    },
    table: {
      overview: {
        description:
          'セマンティック表では、密度、配置、境界線、スクロール機能が提供され、データの操作はアプリケーションによって管理されます。',
      },
      specimen: {
        referenceSpecimen: '参考例',
        contract: '意味の組み合わせ',
      },
    },
    tree: {
      overview: {
        description:
          'アクセス可能なネストされた階層があり、明示的な選択、制御された展開、およびキーボードによるナビゲーションがサポートされています。',
      },
      specimen: {
        referenceSpecimen: '参考例',
        contract: '意味の組み合わせ',
      },
    },
    combobox: {
      overview: {
        description:
          '編集可能な単選リストです。フィルタリング機能のサポートがあり、入力法に安全なキーボードインタラクションや、共有フルセットの位置決めも可能です。',
      },
      specimen: {
        referenceSpecimen: '参考例',
        contract: '意味の組み合わせ',
      },
    },
    floatingAction: {
      overview: {
        description:
          '階層構造の円形操作は、単独で使用することも、障害のないポップオーバー内で組み合わせて使用することもできます。位置決めは、コンテナのレイアウトによって行われます。',
      },
      facts: {
        parts: '構成要素',
        states: '状態',
        patterns: 'モード',
      },
      specimen: {
        referenceSpecimen: '参考例',
        buttonSemantics: 'ボタンの意味論',
        circularShape: '円形の外観',
        tokenElevation: 'トークン階層',
      },
      basic: {
        title: '基本的な使い方',
        description:
          'Virgo Buttonのバリエーション、サイズ、キーボードのアクティブ化や非アクティブ化の動作を独立して操作できます。',
      },
      group: {
        title: 'ボタンとポップオーバーの組み合わせ',
        description:
          'グループ、トリガー、コンテンツは、円形ボタンの操作をポップオーバーの開閉状態、焦点処理、および閉じる動作と組み合わせています。',
      },
      placement: {
        title: 'ポポオの位置',
        description:
          'グループ操作では、Popoverの位置設定が引き継がれます。個別の操作の位置は、依然としてコンテナのレイアウトによって決まります。',
      },
    },
    input: {
      overview: {
        description:
          '単行または複数行のテキスト入力用のテキスト入力フォーマットです。Virgoのプリミティブベースに基づき、装飾内容、クリア可能な値、パスワード表示機能などは、Buttonと同じサイズ、レイアウト、色合い、アニメーションの基礎体系を使用しています。',
      },
      facts: {
        controls: 'コントロール',
        sizes: 'サイズ',
        states: '状態',
      },
      specimen: {
        referenceSpecimen: '参考例',
      },
      sizes: {
        title: 'サイズ',
        description:
          '4種類のコントロールの高さは、Virgoのサイズ基準とButtonの比率に合わせて設定されています。',
      },
      content: {
        title: '内容',
        description:
          '占有テキストと入力値は、ネイティブの入力セマンティクスとVirgoの本文レイアウトを使用しています。',
      },
      icons: {
        title: '接頭と接尾語',
        description:
          '接頭語は、文字、単位、またはアイコンを使用できます。文字は内容の幅に応じて表示され、アイコンは入力欄のサイズに応じて変わります。装飾的なスロットはタブの順序に従わず、意味のある単位はアクセス可能なラベルに同時に記載されるべきです。',
      },
      actions: {
        title: '操作',
        description:
          'クリア機能、パスワード、数値の入力はキーボードからアクセス可能です。数値の増減ボタンは、ネイティブの min、max、step の規則に従います。',
      },
      states: {
        title: '状態',
        description:
          'ホバーやフォーカスは直接互いに操作できます。Tabキーを使うか、入力フィールドをクリックしてフォーカスのスタイルを確認できます。',
      },
      textarea: {
        title: 'Textarea',
        description:
          '複数行の入力は、Inputファミリーの状態表現を引き続き使用し、元のtextareaの意味も保持されます。',
      },
    },
    layout: {
      overview: {
        description:
          '垂直方向、水平方向、および組み合わせによって、セマンティックな領域と独立した空間の区分に適したページレベルの骨格を提供します。',
      },
      facts: {
        directions: '方向',
        structures: '構造',
        composition: '組み合わせ',
        nested: 'ネスト',
      },
      specimen: {
        referenceSpecimen: '参考例',
        verticalComposition: '垂直組合',
        laneOwnedBodyRegion: 'レーン管理の本文エリア',
        semanticPageSkeleton: '意味を持ったページの骨格構造',
      },
      structures: {
        title: 'レイアウト構造',
        description:
          'ヘッダー、レーン、サイドバー、コンテンツ、フッター、そしてコンパクトなレールという、5種類の構成要素から成ります。',
      },
      behaviors: {
        title: 'レイアウト行為',
        description:
          '表面の処理、サイズの調整、ステッカー式または固定式の配置、そしてレーンの境界は、構造的かつ組み合わせ可能であるべきです。',
        note: '上記の構造を、ナビゲーション、表面表示、およびインタラクティブなコントロールと組み合わせます。',
      },
      header: {
        title: 'ヘッダー コンバイン',
        description:
          'ロゴは水平ナビゲーションメニューと共通のヘッダーを共有し、Surfaceは背景を提供します。',
      },
      sidebar: {
        title: '折りたり可能なサイドバー',
        description:
          '底部のコントロールを使って、完全なナビゲーションとアイコンバーンダ間を切り替えることができます。',
      },
      controlled: {
        title: 'ヘッダー トリガー',
        description:
          '制御可能なサイドバーでは、ヘッダーに切り替えボタンを配置し、折りたたみ状態の管理が可能です。',
      },
      overlay: {
        title: 'カバー型のサイドバー',
        description:
          '折りたり可能な幅がゼロのサイドバーは、コンテンツの上に展開されます。外部のヘッダーコントロールは常に利用可能です。',
      },
      floatingSidebar: {
        title: 'フローティングサイドバー',
        description:
          '独立なサイドバーは、コンテンツ全体に配置されています。折りたたんでカプセル型にすることもでき、またはアイテムを開いてサブメニューを確認することもできます。',
      },
      floatingActions: {
        title: 'フローティング操作',
        description:
          '独立操作と展開可能な操作は、コンテンツの右下隅に位置しています。試すことができるボタン、エスケープ、外部のクリックも可能です。',
      },
      groupedSidebar: {
        title: 'グループ分けのナビゲーションバー',
        description:
          'スクロールすると、各グループのタブは表示され続け、次のグループがそれを置き換えるまでその状態を維持します。アンカップリングの位置決めは、例示スタイルによって提供されます。',
      },
    },
    menuSystem: {
      facts: {
        items: '項目数',
        shared: '共有',
        input: '入力する',
        keyboard: 'キーボード',
        composition: '組み合わせ',
        nestedMenus: 'ネストされたメニュー',
      },
      specimen: {
        referenceSpecimen: '参考例',
      },
      menu: {
        overview: {
          description:
            '実行する操作を選択します。ボタンによって引き起こされる操作、ネストされたサブメニュー、そして継続的に有効なパラメータ設定は、メニュープロトコルを共有します。',
        },
        specimen: {
          buttonTrigger: 'ボタン トリガー',
          nestedSubmenu: 'ネストされたサブメニュー',
          sharedMenuParts: '共有メニューの構成要素',
        },
      },
      menuActions: {
        title: '操作とサブメニュー',
        description:
          '「アクション」をクリックしてください。Export→Imageを選択するか、方向キーを使ってナビゲーションを行ってください。Escapeを押すと、各レベルに戻ります。',
      },
      menuPreferences: {
        title: 'チェックボックスと単選式の項目',
        description:
          '選択した後、好みの設定メニューは開いたままになります。ショートカットタグは表示目的のみに使用されます。',
      },
      menuDensity: {
        title: '密度',
        description: 'メニューレイは、ルートノードのサイズやページのテーマを継承します。',
      },
      contextMenu: {
        overview: {
          description:
            'ポインタが指しているオブジェクトに対して操作を実行します。目的のオブジェクトを右クリックするか、フォーカスした状態で Shift+F10 を押すか、コンテキストメニューを使用します。',
        },
        specimen: {
          objectScoped: '対象に限定する',
          pointerAnchored: 'アンカリングポインター',
          keyboardAccessible: 'キーボードでのアクセスが可能です',
        },
      },
      contextTarget: {
        title: 'ポインターとキーボードのコンテキスト',
        description:
          'ポップアップメニューのアンカップリントを表示し、視界の端に位置を調整します。キーボードが開いたとき、アンカップリントされた対象が焦点になります。',
      },
      contextSettings: {
        title: '共有エントリシステム',
        description:
          'コンテキストメニューでは、同じく持続的に有効なオプション項目と、グループ内で選択可能な項目がサポートされています。',
      },
      menubar: {
        overview: {
          description:
            'アプリケーションレベルの操作グループ。方向キーを使ってメニュー間を移動できます。開いているメニューは、ポインターを使って隣接するトリガー間で切り替えられます。',
        },
        specimen: {
          appLevelNavigation: 'アプリケーションレベルのナビゲーション',
          sharedMenuContent: '共有メニュー内容',
          arrowKeyFlow: '方向キーの操作方法',
        },
      },
      menubarApplication: {
        title: 'アプリケーションメニュー',
        description:
          'File、Edit、またはViewを使用します。左右の方向キーを使ってグループを切り替え、下方向キーを使ってグループを開きます。Tabキーを使ってメニューバーから離れます。',
      },
    },
    navigationMenu: {
      overview: {
        description:
          '水平リンク、垂直の目標、およびネストされた展開に対して、ナビゲーションのセマンティクスを提供します。ルーティングやアプリケーションのエクスプロレーションレイアウトは管理しません。',
      },
      facts: {
        orientations: '方向',
        variant: '変種',
        themes: 'テーマ',
      },
      specimen: {
        referenceSpecimen: '参考例',
        hoverAndFocus: 'ホバーリングとフォーカス',
        sharedLayerSystem: '共有フロート層システム',
        keyboardNavigation: 'キーボードナビゲーション',
      },
      navigationOrientations: {
        title: 'ナビゲーションの方向',
        description:
          '同じ項目のモデルでは、コンパクトなトップ行や垂直の目標リストをサポートしています。',
      },
      navigationSegmented: {
        title: '段階的なナビゲーション',
        description:
          'コンパクトな表面構造により、同じカテゴリーのターゲットをグループ分けし、同時にナビゲーションの意味やリンクの動作を維持します。',
      },
      navigationPopover: {
        title: 'ホバーするサブメニュー',
        description:
          'ホバーして表示されるナビゲーション項目の横に、目標リストが表示されます。サブメニューに移動すると、さらに次のレベルを探索できます。',
      },
      navigationNested: {
        title: 'ネストされたナビゲーション',
        description:
          'トリガーを展開することで、文書の流れの中で関連する目標が表示され、ナビゲーションの意味性が保持されます。',
      },
      navigationGrouped: {
        title: 'グループ分けナビゲーション',
        description:
          'GroupとGroupLabelを使用して、関連する目標を組織します。各グループは独立したキーボードナビゲーション範囲を保持します。',
      },
    },
    pagination: {
      overview: {
        description:
          '自分のペースでコンテンツを閲覧できます。明確なページ番号の位置表示、集中したナビゲーション機能、そして選択可能なコントロールが、現在のタスクに合わせて設置されています。',
      },
      facts: {
        alignment: '整列する',
        '3Positions': '3つの位置',
        options: '選択肢',
        '3Controls': '3つのコントロール',
        state: '状態',
        bothModes: '二つのモード',
      },
      specimen: {
        summary: 'ページ番号ナビゲーション',
        referenceSpecimen: '参考例',
        currentPage: '現在のページ',
        boundedPages: 'ページ番号の境界',
        quickNavigation: '迅速ナビゲーション',
      },
      basic: {
        title: '基本的な使い方',
        description:
          '5ページ以降では、ネイティブのボタンを使用しています。ホームページと最終ページでは、対応するナビゲーション機能は使用できません。',
      },
      more: {
        title: 'より多くのページ番号',
        description:
          'ホームページと最終ページは常に表示されます。省略点をホバーしたり、焦点を当てたりすると、5ページにジャンプする操作が表示されます。',
      },
      size: {
        title: '各ページの項目数',
        description:
          '各ページに表示される項目の数は、個別に表示できます。Virgoのドロップダウン機能により、現在の項目の数を表示でき、キーボードでのナビゲーションも可能です。項目の数を変更する際には、最初のページに戻ります。',
      },
      jump: {
        title: '迅速なジャンプ',
        description:
          'ページ番号を入力した後、Enterキーを押してください。範囲を超える場合や数字以外の入力は無効とされます。Escapeキーを押すと、草稿は消去されます。',
      },
      total: {
        title: '総数と範囲',
        description:
          '総数を個別に表示することもできますし、totalコールバックを通じて表示される項目の範囲も確認できます。',
      },
      all: {
        title: 'すべてのオプション',
        description:
          'showAllでは、総数、ページごとの条数、ジャンプ機能を同時に有効にすることができ、これらの項目はそれぞれ独立してカスタマイズ可能です。この例では、ページ番号とページごとの条数を同時に管理しています。',
      },
      align: {
        title: '整列する',
        description: '全体のページンググループを、コンテナの左側、中央、または右側に合わせます。',
      },
      labels: {
        title: 'ナビゲーションタグ',
        description:
          '矢印アイコンを文字で置き換えることができます。また、コントロールやそのバリアフリーな名称についても対応可能です。',
      },
      states: {
        title: '禁止状態と空の状態',
        description:
          'すべてのコントロールは、無効状態に従って動作します。空の集合は、最初のページのレイアウトが維持され、エントリの範囲はゼロです。',
      },
    },
    popover: {
      overview: {
        description:
          '必要な箇所にコンテキストを補完します。詳細、フォーム、および操作は、トリガーと連携するコンパクトなパネルで共有されます。',
      },
      facts: {
        content: '内容',
        flexible: '柔軟',
        triggers: 'トリガー方式',
        '2Modes': '2種類のモード',
        focus: '焦点',
        nonModal: '非モダンなモード',
      },
      specimen: {
        summary: '文脈内容',
        referenceSpecimen: '参考例',
        anyContent: '任意の内容',
        keyboardReady: 'キーボードのサポート',
        themeAware: '適応可能なテーマ',
      },
      triggers: {
        title: 'クリックとホールド',
        description:
          'クリックするとフォーカスパネルが表示されます。ポップアップ時には迅速なプレビューが提供され、キーボードの焦点は移動しません。インタラクティブなコンテンツがフォーカスされている間は、パネルは開いた状態を維持します。',
      },
      form: {
        title: 'その場で編集する',
        description:
          '実際のフォームが含まれる制御付きパネルです。保存すると、例示領域の名前が更新され、焦点は「Edit Example」に戻ります。',
      },
      placement: {
        title: '位置とオフセット',
        description:
          'トリガーエリアの周囲にある12個の物理位置。パネルは視界の端で反転し、オフセットされます。これらの例では、12pxのオフセットと矢印が使用されています。',
      },
      nested: {
        title: 'パネル内の操作',
        description:
          'Popoverで「Dropdown」を開きます。まずメニューを閉じてから操作を行います。操作時に、親パネルは開いた状態を維持します。',
      },
    },
    statistic: {
      description: 'ラベル、数値、接頭語、変化傾向、および補助的な説明を含む統計指標です。',
      specimen: '参考例',
      caption: '意味論的指標・トークンフォント・組み合わせ可能な構造',
      variants: '数値、傾向、およびロードング',
      variantDescription:
        '変化の方向や意味的な色合いは、それぞれ設定できます。ロード状態の指標のレイアウトスペースも保持されます。',
      composition: '組合構造',
      compositionDescription:
        '組み合わせたタグと数値は、指標のグリッドは依然として製品ページによって整理されます。',
      label: '収入',
      support: '先月と比べて',
      other: '活発な記事/アクティブなエントリー',
      loading: '合計が決定するまで',
      animation: '数字アニメーション',
      animationDescription:
        '初回のゼロからの成長時には、データが変化する際に、現在の値から新しい値へとスムーズに遷移します。動的な効果の使用頻度を調整するために、先に速く、その後はゆっくりと遷移するような効果を使用します。動的な効果を減少させる際には、結果を直接表示します。',
      animatedValue: '項目数',
      replay: '再放送する',
    },
    result: {
      '403': 'アクセス権限がありません',
      '404': 'ページが見つかりません',
      '500': 'サービスが異常です',
      description: '状態、タイトル、復元操作、および補助的な内容を含む結果のフィードバック。',
      specimen: '参考例',
      caption: '七つの結果・復元操作・組み合わせ可能な構造',
      variants: '結果と異常状態',
      variantDescription: '成功、エラー、警告、ヒント、403、404、500の場合、同じ構造を使用します。',
      composition: '組合構造',
      compositionDescription:
        'アイコンを交換するか、業務内容を追加するだけで、結果ページのレイアウトを再構築する必要はありません。',
      title: '保存済みのファイルを変更する',
      support: 'このエントリーは、次の評価に進む準備ができています。',
      primary: '続けてください。',
      secondary: '戻る',
      extra: '参照番号：VD-2026',
      success: '成功',
      error: 'エラー',
      warning: '警告',
      info: 'ヒント',
    },
    progress: {
      overview: {
        description: '既に完了したタスクについて、確実な進捗状況を示します。',
      },
      facts: {
        state: '状態',
        determinate: '進捗を確認する',
        sizes: 'サイズ',
        intents: '意味の意図',
      },
      specimen: {
        referenceSpecimen: '参考例',
        clampedValues: '制限される数値範囲',
        visibleStatus: '可視状態',
        semanticIntent: '意味の意図',
      },
      values: {
        title: '数値と境界',
        description:
          '数値は、最大値に対して正規化されており、開始点と完了点の境界が正確に表現されています。',
      },
      sizes: {
        title: 'サイズ',
        description: 'サイズが変わっても、軌道の厚さは変わらない。意味値は変わらない。',
      },
      intents: {
        title: '意味の意図',
        description: '意味のあるタスク結果を表すために、Virgoのステータスカラーを使用しています。',
      },
    },
    radio: {
      overview: {
        description:
          '標準の円形単選コントロールを使用し、互いに排他的オプションの中から選択します。',
      },
      facts: {
        orientation: '方向',
        states: '状態',
        selection: '選択する',
        single: '単選',
      },
      specimen: {
        referenceSpecimen: '参考例',
        '16pxControl': 'コントロールのサイズ：16px',
        singleSelection: '単選',
      },
      basic: {
        title: '基本的な使い方',
        description:
          '標準の単選コントロールは、相互に排他的なオプションの中から一つを選択することを表します。',
      },
      orientation: {
        title: '方向',
        description:
          'RadioGroupは、水平および垂直のレイアウトオプションをサポートしており、選択されたセマンティクスは変更されません。',
      },
      disabled: {
        title: '無効',
        description:
          '無効化時、選択されていない状態や選択された状態は保持され、新しいビジュアルモードは追加されません。',
      },
    },
    segmentedControl: {
      overview: {
        description:
          'コンパクトなチェック型コントロールで、少数の相互排他モードやビュー間での切り替えに使用されます。',
      },
      facts: {
        variants: '変種',
        sizes: 'サイズ',
        motion: '動的な効果',
      },
      specimen: {
        referenceSpecimen: '参考例',
        '28pxHeight': '高さ 28px',
        slidingIndicator: 'スライドインジケーター',
      },
      segmentedVariants: {
        title: '変種',
        description:
          '視覚スタイルのみを変更します。サイズ、動きの効果、内容、および選択された値は変更なしです。',
      },
      segmentedMotion: {
        title: '動的な効果',
        description:
          '各ビジュアルバリエーションについては、選択されているインジケーターの動作効果のみを変更します。',
      },
      segmentedSizes: {
        title: 'サイズ',
        description:
          'コントロールのサイズのみを変更します。その他の属性はデフォルト値を使用します。',
      },
      segmentedContent: {
        title: '内容',
        description:
          'オプションでは、テキストタグと前払いのアイコンがサポートされています。ビジュアルスタイル、サイズ、動的エフェクトは、デフォルト値を使用します。',
      },
    },
    select: {
      overview: {
        description:
          '単一選択と複数選択でサイズとキーボード操作が共通です。Select.Multiple ではチェックボックスと削除可能なタグを使います。',
      },
      facts: {
        mode: 'モード',
        sizes: 'サイズ',
        states: '状態',
      },
      specimen: {
        referenceSpecimen: '参考例',
      },
      sizes: {
        title: 'サイズ',
        description:
          '4種類のトリガーの高さは、InputやButtonと同じ高さに設定されています。ダウンロードリストの密度も同じです。',
      },
      content: {
        title: '内容',
        description:
          '占有テキストと選択された値は同じトリガーを共有し、表示されるテキストは依然として選択されたオプションから来ています。',
      },
      states: {
        title: '状態',
        description:
          'ホバー機能とフォーカス機能は直接互いに操作できます。開いた状態では、トリガーが強調表示されます。無効状態では、セマンティックな色が使用されます。',
      },
      options: {
        title: '選択肢と行動',
        description:
          '単選および複選の場合、選択、無効化、長文の内容、ポインターやキーボードとのインタラクションがサポートされています。',
      },
    },
    separator: {
      overview: {
        description:
          'トークンに基づく区切り線は、一般的なレイアウトにおいて、視覚的および意味的な区別を行うために使用されます。',
      },
      facts: {
        orientations: '方向',
        semantics: '意味論',
        decorative: '装飾的',
        optional: '選択可能',
      },
      specimen: {
        referenceSpecimen: '参考例',
        ruleBasedRhythm: '区切線のリズム',
        horizontalByDefault: 'デフォルトの水平',
        decorativeOrSemantic: '装飾や意味',
      },
      horizontal: {
        title: '水平',
        description:
          'デフォルトの方向は、上下に積み重なったコンテンツを明確に区別するために使用されます。',
      },
      label: {
        title: '意味のある区切り',
        description:
          'childrenを使って、水平の区切り線に短いラベルを付与します。labelAlignはstart、center（デフォルト）、またはendを指定できます。startとendは、読み取りの方向に従います。orientationは、区切り線が水平か垂直かを決定します。',
      },
      vertical: {
        title: '垂直方向',
        description: '垂直の区切り線は、隣接する行内の項目間で自然に伸びています。',
      },
      decorative: {
        title: '内容ブロック間の装飾的な区切り',
        description:
          '既存の構造が区切りを表現する場合、装飾的な区切り線は単に視覚的な効果を担うだけです。',
      },
    },
    skeleton: {
      overview: {
        description:
          '実際のコンテンツが読み込まれる際には、視覚的な占拠を保ちながら、レイアウトを安定させます。',
      },
      facts: {
        shapes: '形状',
        textBlockCircle: 'テキスト・塊状・円形',
        motion: '動的な効果',
        optional: '選択可能',
        purpose: '用途',
        layoutPreservation: 'レイアウトを維持する',
      },
      specimen: {
        summary: 'カードの配置・アニメーション',
        referenceSpecimen: '参考例',
        predictableDimensions: '予測可能なサイズ',
        contentLoading: '内容の読み込み中',
        reducedMotionAware: '適応により、動的効果の好みが減少する',
      },
      variants: {
        title: 'テキスト、矩形、円形',
        description:
          '少量の形状がテキスト行、メディアブロック、およびアバターの占有領域を覆っています。',
      },
      card: {
        title: 'カードの占有',
        description:
          '生のサイズと通常のレイアウトの組み合わせにより、APIの使いやすさが保たれます。',
      },
      motion: {
        title: '動きの効果の制御',
        description:
          'パルス動作はデフォルトで有効になっていますが、これをオフにすることもできます。また、動的効果を減らすことを優先する方針に従って操作されます。',
      },
    },
    spinner: {
      overview: {
        description: 'currentColorを使った、不確定なロードフィードバックの表示。',
      },
      facts: {
        state: '状態',
        indeterminate: '進捗が不明です',
        sizes: 'サイズ',
        intent: '意味の意図',
        brandAware: '適合するブランド',
      },
      specimen: {
        referenceSpecimen: '参考例',
        inlineFeedback: '業界内からのフィードバック',
        composable: '組み合わせ可能',
        themeAwareColor: '適合するテーマの色',
      },
      sizes: {
        title: 'サイズと意味の意図',
        description:
          '3種類のトークンサイズと、少量のセマンティックカラーを使用して、行内でのロード要件を満たします。',
      },
      composition: {
        title: '業界内でのボタンの組み合わせ',
        description:
          'スピナーは非同期状態を管理しません。既存のコントロールに組み込むことができます。',
      },
      environments: {
        title: '薄色と濃色の環境',
        description: '現在の色とセマンティックな色は、2つの環境でテーマに合わせて表示されます。',
      },
    },
    surface: {
      overview: {
        description:
          'レイアウトは空間を定義し、スーパーエリアは視覚的な外観を提供します。セマティックな色、素材、および階層は、タイトルエリア、パネル、およびフロートするコンテンツに統一された言語を提供します。',
        note: '通常の構造エリア上に構築されたガラス製のタイトルエリア。',
      },
      facts: {
        tones: '色調',
        materials: '材質',
        elevation: '階層',
      },
      specimen: {
        referenceSpecimen: '参考例',
        themeAwareTint: 'テーマに合わせた色調の設定',
        nativeContent: '生のコンテンツ',
        cssMaterial: 'CSS マテリアル',
      },
      semantic: {
        title: '意味の表面',
        description:
          '4種類のコンテナの色調は、既存のセマンティック表面のトークンを使用しています。デフォルトでは、内側の余白、サイズ、境界線、または丸みを追加しません。サンプルの間隔は、このページで提供されます。',
      },
      material: {
        title: '材質',
        description:
          '各表面の後方には、同じ視覚テストカードを使用します：solidは意味的な埋め込みを保持し、translucentはシーンを透過させ、glassはその柔軟性を高めます。上段の薄色/深色モードを切り替えることで、色合いを比較できます。',
      },
      background: {
        title: '背景',
        description:
          '装飾色、グラデーション、オフライン画像の例は、別々にコピー可能です。意味のある画像にはaltテキスト付きのimgを使用し、カスタム背景には読みやすい明るい色を選ぶべきです。',
      },
      depth: {
        title: '階層と形状',
        description:
          '現在、Elevation 0–5、セマティックボーダー、および丸みを帯びたエッジのトークンは、マテリアルとは独立して機能しており、新しいFoundationの比率を導入することはありません。',
      },
      composition: {
        title: '組み合わせ',
        description:
          'レイアウトでは、タイトルエリア、サイドバー、コンテンツエリアを管理します。Surfaceでは、外観が提供されます。ネストされた表面は、自身のマテリアルを保持し、バッジ、シャドウ、フロートコンテンツにスペースを残します。',
      },
    },
    switch: {
      overview: {
        description:
          '慣れ親しんだカプセル型のコントロールや、より技術的なデザインのコンソールウィンドウを通じて、即時の二値状態を切り替えることができます。',
      },
      facts: {
        appearances: '外観',
        sizes: 'サイズ',
        states: '状態',
      },
      specimen: {
        referenceSpecimen: '参考例',
        nativeSwitchSemantics: '生まれつきのスイッチの意味',
      },
      basic: {
        title: '基本的な使い方',
        description:
          '標準のカプセル型スイッチは、スライダーの位置とブランドの埋め込みによって、オンとオフの状態を表現します。',
      },
      sizes: {
        title: 'サイズ',
        description:
          'スイッチには2種類のサイズがあります：デフォルトのサイズは通常のインターフェース用で、小さなサイズはコンパクトなコントロール用です。',
      },
      content: {
        title: '内容',
        description:
          '外観を変更する際には、コンパクトな装飾が追加できます。ただし、バリアフリースイッチの状態は変更されません。',
      },
      appearances: {
        title: '外観',
        description:
          'ファーディングは、生のスイッチの機能を保持し、細かいコンソールトラックやコンパクトなスライダブロックを使用しています。',
      },
      disabled: {
        title: '無効',
        description:
          '二つの外観の下で、使用禁止時には、閉じた状態と開いた状態を保持し、新しい意味のパターンを導入しない。',
      },
    },
    tabs: {
      overview: {
        description:
          '標準のタブページの意味性、自動的なキーボードのアクティブ化、およびライン、プレイン、またはカードのビジュアルスタイルを通じて、関連するコンテンツパネル間をナビゲートします。',
      },
      facts: {
        variants: '変種',
        alignment: '整列する',
        panels: 'パネル',
        linked: '関連性',
      },
      specimen: {
        referenceSpecimen: '参考例',
        automaticActivation: '自動的に有効化される',
        slidingIndicator: 'スライドインジケーター',
        linkedPanels: '関連パネル',
      },
      basic: {
        title: '基本的な使い方',
        description:
          '異なる幅のタグを選択し、独立したインジケーターの位置や幅の遷移を確認してください。',
      },
      disabled: {
        title: '無効',
        description:
          'タブページは表示されるままにしておきますが、ポインターやキーボードでのナビゲーションでは、そのタブページはスキップされます。',
      },
      alignment: {
        title: '整列する',
        description: '水平の配置を変更するだけです。タグの内容とラインのスタイルは一致しています。',
      },
      icons: {
        title: 'アイコン',
        description:
          '装飾用の Virgo アイコンにはタブの状態に応じた色が適用され、テキストラベルはアクセシブルな名前として使われます。',
      },
      plain: {
        title: '簡潔なスタイル',
        description:
          'プレインタブページは、軽量な選択スタイルを採用しています。区切り線によって隣接するタブを整理し、ポップアップ時には柔らかい表面が表示され、タブをアクティブにすると色が変わります。',
      },
      card: {
        title: 'カードのスタイル',
        description:
          'カードのタブページでは、アンダーラインの代わりに連結されたドキュメント形式の表現が使用され、同じタブページやパネルの意味はそのまま保持されます。',
      },
      editableCard: {
        title: '編集可能なカード',
        description:
          '「閉じる」操作では、隣接するアクティブなタブが保持されます。一方、「追加」操作では、新しいタブが作成され、アクティブになります。',
      },
    },
    tag: {
      overview: {
        description:
          'コンパクトな独立タグは、分類や状態、および簡単なメタ情報の表示に使用されます。',
      },
      facts: {
        variants: '変種',
        sizes: 'サイズ',
        behaviors: '行動',
        closable: '閉じることができます',
      },
      specimen: {
        referenceSpecimen: '参考例',
        classification: '分類',
        semanticColor: '意味のある色',
        removableMetadata: '削除可能なメタ情報',
      },
      intents: {
        title: '意味の意図',
        description:
          'パレットは、薄色と濃色のテーマにおいて、既存のVirgoブランドやステートトークンを使用しています。',
      },
      variants: {
        title: '変種とサイズ',
        description:
          'ソフト、ソリッド、アウトラインのスタイルは、3種類のコンパクト密度を共有しています。',
      },
      composition: {
        title: 'アイコンと閉じることができる集合',
        description:
          'アイコンは単に装飽目的のものです。ボタンを閉じることで、通知はユーザーに送信されます。この例では、アプリケーションの状態を通じて、対応する項目が削除されます。',
      },
    },
    toast: {
      overview: {
        description:
          '短いフィードバックは、自動的に表示されます。現在のタスクを中断したり、フォーカスを移動させたりすることはありません。',
      },
      facts: {
        placement: '位置',
        priority: '優先順位',
        politeAssertive: '礼儀正しく、即時に報道する',
        actions: '操作',
        optional: '選択可能',
      },
      specimen: {
        referenceSpecimen: '参考例',
        nonBlockingFeedback: '非ブロッキングフィードバック',
        semanticStatus: '意味の状態',
        actionableDismissal: '操作可能な閉じること',
      },
      status: {
        title: '状態のバリエーション',
        description: '各セマティクス意図の使用状態は、トークンやVirgoアイコンで表されます。',
      },
      stack: {
        title: '操作と積み重ね',
        description:
          '複数のメッセージを作成します。特定のメッセージをハイライトまたはフォーカスするときは、そのメッセージの残りの表示時間のみが一時停止します。',
      },
      placement: {
        title: '視点の位置',
        description:
          '位置を選択し、预览画布上にメッセージを表示します。他の例では、各ウィンドウとメッセージがそれぞれ保持されます。',
      },
    },
    tooltip: {
      overview: {
        description:
          '操作を中断することなく、コンテキストを補完します。ハイライト表示やフォーカス機能を使って、簡単な説明を確認できます。12箇所は常にコントロールに接続されています。',
      },
      facts: {
        placement: '位置',
        '12Positions': '12の位置',
        trigger: 'トリガー方式',
        hoverFocus: 'ホバー / フォーカス',
        content: '内容',
        descriptive: '記述的',
      },
      specimen: {
        summary: '文脈の助け',
        referenceSpecimen: '参考例',
        nativeActions: '生まれながらの操作',
        keyboardReady: 'キーボードのサポート',
        themeAware: '適応可能なテーマ',
      },
      basic: {
        title: 'ホバーリングとフォーカス',
        description:
          '短い遅延の後でハイライトすると、キーボードのフォーカスが即座に設定されます。Escapeキーを押すと、ポップアップメッセージが閉じられ、フォーカスはコントロールに保持されます。',
      },
      smoothTransition: {
        title: '滑らかなトランジションパス',
        description:
          'この例では、スムーズなトランジションパッドが有効になっています。4つのボタンの間を移動すると、ポップアップメッセージが1つのコントロールから別のコントロールに切り替わります。これにより、繰り返すような遅延やフェードアウの処理が不要になります。',
      },
      placement: {
        title: '位置と矢印',
        description:
          'トリガーが存在する周辺の12箇所の物理位置。矢印はトリガーの中心に沿って動きます。パネルは視界の端で反転し、オフセットされます。',
      },
      tone: {
        title: '意味のある色',
        description:
          'セマティックな色調では、無地の背景とオンソリッドの前景を組み合わせています。カスタム色調では、カラーパレットのトークンを使って、両者を設定することができます。',
      },
      actions: {
        title: '実際のコントロール',
        description:
          '設定アイコンとボタンの組み合わせを使用しています。指示は操作内容を説明しており、クリックしても引き続き操作が実行されます。アイコンボタンには、アクセシビリティに配慮した名称が保持されています。',
      },
      dynamic: {
        title: '内容と方向',
        description:
          '最初の記述は、開く際にサイズが増大し、自動的な再整列を確認するためのものです。二番目の記述は、ローカルなRTL方向と論理的な開始位置の整列を使用しています。',
      },
      sizes: {
        title: '内容のサイズ',
        description:
          '内容のサイズは、トリガーバナーとは独立して設定されます。mediumの場合はデフォルトのまま、smallの場合はツールバーにコンパクトな説明が表示されます。',
      },
      activation: {
        title: 'アクティブ化時にフィードバックを保持する',
        description:
          'closeOnClick=false の場合、ポップアップがアクティブ状態のまま開かれた状態を維持し、テキストは元の位置に更新されます。Escapeキーを押すか、ホールドアップ/フォーカス状態を終了させると、ポップアップは閉じられます。',
      },
      cursor: {
        title: 'カーソル統合',
        description:
          'Cursor.Providerで指標の追従機能を有効にします。これは、カスタムビジュアライズとトラッキングを管理します。通常のツールチップは、マウスをホールドしたときに自動的に追従しますが、キーボードでフォーカスされた状態でも、要素は固定されます。',
      },
    },
  },
  docs: {
    apiReference: {
      defaultTitle: 'API',
      defaultDescription:
        '{{packageName}} が公開する TypeScript API です。標準の React 属性と DOM 属性は表から省略しています。',
      jump: '属性表にジャンプ',
      propertiesRegion: '{{name}} 属性',
      columns: {
        property: 'プロパティ',
        type: '型',
        default: '既定値',
        description: '説明',
      },
      required: '必須入力',
      inheritedFromPrimitives: '元語から受け継がれたもの',
      publicTypes: '公共タイプ',
    },
    componentExample: {
      height: '高さ：{{value}}',
      fontSize: 'フォントサイズ：{{value}}',
      radius: '丸い角の {{value}}',
      openInNewWindow: '新しいウィンドウで開きます',
      openNamedInNewWindow: '新しいウィンドウで{{title}}を開きます。',
      viewSource: 'ソースコードを確認する',
      hideSource: '隠蔽されたソースコード',
      viewSourceFor: '{{title}} のソースコードを確認する',
      hideSourceFor: '{{title}} のソースコードを隠す',
      sourceFiles: '{{title}} のソースコードファイル',
      copySource: 'ソースコードのコピー',
      copySourceFor: '{{title}} のソースコードをコピーする',
      copied: 'コピーしました',
      copyFailedTryAgain: 'コピーに失敗しました。再試行してください。',
      copyingSource: 'ソースコードのコピー中です…',
      copyFailedManual:
        'コピーに失敗しました。下のソースコードを選択し、手動でコピーしてください。',
      reactSourceCodeFor: '{{title}} の React ソースコード',
      scssSourceCodeFor: '{{title}} の SCSS ソースコード',
      expandAll: 'すべて展開',
      collapseAll: 'すべて折りたたむ',
    },
    detailShell: {
      footerLabel: '文書のページ下部',
      poweredBy: 'Virgo Designによって動かされている',
      projectLinks: 'エントリーリンク',
    },
    sidebar: {
      componentsLabel: 'コンポーネント一覧',
      componentNavigation: 'コンポーネントのナビゲーション',
      primitivesLabel: 'プリミティブ一覧',
      primitiveNavigation: 'プリミティブのナビゲーション',
    },
    primitiveSpecimen: {
      title: '基本例題',
      description:
        '直接レンダリングのプロシージャル言語を使用し、Virgo UIのビジュアルスタイルは付加されません。',
    },
    relationships: {
      heading: '関連性',
      composesWith: '一般的な組み合わせ',
      builtWith: '基づいて',
      usedBy: '使用される',
      primitiveLabel: '{{name}}の元語',
    },
  },
} satisfies LocaleOf<typeof enUS>;
