import assert from 'node:assert/strict';

export const translations = {
  'zh-CN': {
    heading: 'API 参考',
    accessibility: '无障碍',
    install: '安装',
    usage: '用法',
    entry: '公共入口',
    ui: 'React 和 React DOM 18 及以上版本可直接按名称导入组件。Vite 和 Next.js 生产构建会自动带上组件 CSS 和共享 Tokens。升级后移除重复的全局样式导入，@virgo-design/ui/styles.css 仍提供全量样式。若只用 Virgo 主题，安装 @virgo-design/themes 并导入 @virgo-design/themes/virgo.css。动态加载通知时使用 @virgo-design/ui/toast。内置文案由 LocaleProvider 提供。',
    tailwind:
      '在导入 Tailwind 前声明层顺序。把 UI 放在基础重置和工具类之间。宽度设在 Select 根元素，边框和文字用 Select.Trigger 的 className。弹层会继承主题和方向，局部变量可用同一作用域内的 PortalProvider 容器。',
    controls: '控件样式',
    styling:
      '在控件或其容器上设置变量。Switch 的 data-slot 包括 control、visual-control、rail、thumb 和 label。滑块移动距离会扣除两侧留白。Slider 使用数字，Slider.Range 使用数组，两者共用滑轨和滑块变量。',
    fields: '快捷键、输入框和浮层',
    select:
      'Select 默认在触发器旁展开。alignItemWithTrigger 在上下展开时尽量让选中项与触发器居中对齐。Select、Menu、子菜单、Popover 和 Tooltip 的 alignOffset 在边界修正前向右或向下偏移。单个 Tooltip 可覆盖 openDelay，键盘聚焦时立即显示。Textarea 用 autoSize 和行数上下限控制高度。Kbd 只显示按键。 单选启用 typeaheadOnTrigger 后可在列表收起时输入前缀选值，复杂标签用 textValue 指定匹配文本。开启 alignItemWithTrigger 后，方向键打开列表时聚焦当前选项。长列表可用 scrollArrows 显示悬停滚动箭头。启用 autoSize 时，onHeightChange 返回高度、单行高度和可见行数。',
    notifications: '通知',
    toast:
      '每个 Toaster 在客户端组件内创建独立的管理器，避免不同请求共享队列。show、success、info、warning、error 返回 ID。同一 ID 替换原消息，update 合并字段，两者都会重启计时并保留焦点。dismiss(id) 关闭一条，dismiss() 清空全部。自定义操作可用 Toast 的组合部件。 弹窗打开时，按 F8 聚焦通过 Portal 显示的通知，按 Esc 返回最上层弹窗。',
    primitives:
      'React 与 React DOM 18 及以上版本可用。无样式组件负责状态、交互和无障碍行为。应用负责内容、业务数据、遮罩与布局。按类名设置样式，无需包内 CSS。从包根导入 PortalProvider、类型和组件族，使用 Dialog.Content 等组合部件。',
    icons:
      'React 18 及以上版本可用。单色 SVG 继承 currentColor，尺寸由调用方控制。从 `@virgo-design/icons/languages` 导入保留原色的 TypeScriptIcon 等组件，或使用 languageIconUrls 在语言菜单中显示图标。装饰图标默认隐藏。独立的有意义图标需提供 role="img" 和可访问名称。纯图标按钮应给按钮命名。目录支持五种语言混合检索，开发工具、品牌资源与完整注册表有独立入口。',
    tokens:
      '基础值、语义角色和组件令牌构成主题契约。全局引入一次样式，JavaScript 导入不会加载 CSS。用 tokenVars 引用变量，用 validateThemeContract 检查自定义主题。',
    workspaceTypography:
      '应用内笔记使用 `typography.workspace`，编辑和阅读共用标题、六级小标题、正文与说明文字。长文页面可用 `typography.document`。CSS 中的一级标题字号对应 `--vd-typography-workspace-heading-1-font-size`。在根元素设置 `lang` 以选择字体。',
    colors:
      '无需 React 或浏览器。generateColorScale 返回十级十六进制色阶，第六级保留标准化后的基色。调色板支持 oklch、hsl 和 hsv。语义角色与 CSS 变量由 Tokens 提供。',
    themes:
      '在浏览器渲染前用 initializeTheme 恢复偏好或默认主题，用 setTheme 切换。data-virgo-theme 选择预设，data-theme 独立控制明暗。可加载全部六套主题或单独的 /soft.css 等样式。 用 loadThemeStyles(id) 按需加载官方主题，成功后再切换。',
    fonts:
      '按需导入字体 CSS 来声明 @font-face，用 cssFamily 设置 font-family。只导入 sansFonts 和 monoFonts 元数据不会加载字体。字体文件由应用提供。',
    charts:
      'React 与 React DOM 18 及以上版本可用。样式按 Tokens、Themes、Charts、应用样式的顺序加载。应用提供数据、本地化标签和格式化函数。/echarts 提供完整选项，/sparkline 单独渲染 SVG，无需加载 ECharts。',
    create: '使用 Vite + React 或 Next.js App Router 创建独立项目。',
    cli: '使用 Node.js 24.14 以上的 24.x 和 pnpm 11.9 以上的 11.x。目标目录须为空或尚未创建。默认目录为 ./virgo-app，端口为 6300。按 Enter 接受默认值，Tab 编辑，Esc 返回，Ctrl+C 取消。',
    templates:
      'Minimal 提供计数器，Starter 提供工作台、语言和外观设置，Pro 包含完整示例数据。每档支持六种组合。非交互环境请传入目录和模板 ID，用 --list 查看全部 ID。',
    dev: '仓库内先构建模板。--startup 检查生产服务，--local-packages 仅在临时测试项目中覆盖依赖版本。',
  },
  'zh-TW': {
    heading: 'API 參考',
    accessibility: '無障礙',
    install: '安裝',
    usage: '使用方式',
    entry: '公開入口',
    ui: 'React 與 React DOM 18 以上版本可直接具名匯入元件。Vite 與 Next.js 正式建置會自動載入元件 CSS 和共用 Tokens。升級後請移除重複的全域樣式匯入，@virgo-design/ui/styles.css 仍提供完整樣式。若只用 Virgo 主題，安裝 @virgo-design/themes 並匯入 @virgo-design/themes/virgo.css。動態載入通知時使用 @virgo-design/ui/toast。內建文字由 LocaleProvider 提供。',
    tailwind:
      '匯入 Tailwind 前先宣告圖層順序。將 UI 放在基礎重設與工具類別之間。在 Select 根元素設定寬度，用 Select.Trigger 的 className 調整框線與文字。浮層繼承佈景主題與方向，區域變數可透過同一範圍內的 PortalProvider 容器提供。',
    controls: '控制項樣式',
    styling:
      '在控制項或容器設定變數。Switch 的 data-slot 包含 control、visual-control、rail、thumb 與 label。滑塊移動距離會扣除兩側留白。Slider 使用數字，Slider.Range 使用陣列，兩者共用滑軌與滑塊變數。',
    fields: '快速鍵、輸入框與浮層',
    select:
      'Select 預設在觸發器旁展開。alignItemWithTrigger 在上下展開時盡量讓選取項目與觸發器置中對齊。Select、Menu、子選單、Popover 與 Tooltip 的 alignOffset 在邊界修正前向右或向下偏移。個別 Tooltip 可覆寫 openDelay，鍵盤聚焦時立即顯示。Textarea 以 autoSize 和行數上下限控制高度。Kbd 只顯示按鍵。 單選啟用 typeaheadOnTrigger 後，可在清單收合時輸入開頭文字選取項目，以 textValue 指定比對文字。啟用 alignItemWithTrigger 後，以方向鍵開啟時聚焦目前選項。長清單可用 scrollArrows 顯示捲動箭頭。啟用 autoSize 時，onHeightChange 會回報高度、單行高度及可見行數。',
    notifications: '通知',
    toast:
      '每個 Toaster 在用戶端元件內建立獨立管理器，避免不同請求共用佇列。show、success、info、warning、error 會傳回 ID。重用 ID 可取代訊息，update 會合併欄位，兩者都會重新計時並保留焦點。dismiss(id) 關閉一則，dismiss() 全部清除。自訂操作可用 Toast 的組合部件。 對話框開啟時，按 F8 聚焦透過 Portal 顯示的通知，按 Esc 返回最上層對話框。',
    primitives:
      '支援 React 與 React DOM 18 以上版本。無樣式元件處理狀態、互動及無障礙行為。應用程式提供內容、資料、遮罩與版面。透過類別名稱設定樣式，無須載入套件 CSS。從套件根目錄匯入 PortalProvider、型別與元件家族，使用 Dialog.Content 等組合部件。',
    icons:
      '支援 React 18 以上版本。單色 SVG 繼承 currentColor，大小由使用者設定。從 `@virgo-design/icons/languages` 匯入保留原色的 TypeScriptIcon 等元件，或使用 languageIconUrls 在語言選單中顯示圖示。裝飾圖示預設隱藏。具有意義的獨立圖示需提供 role="img" 和無障礙名稱。純圖示按鈕應為按鈕命名。目錄支援五種語言混合搜尋，開發工具、品牌資源與完整登錄表有獨立入口。',
    tokens:
      '基礎值、語意角色和元件權杖構成佈景主題契約。全域匯入一次樣式，JavaScript 不會自動載入 CSS。使用 tokenVars 參照變數，以 validateThemeContract 檢查自訂佈景主題。',
    workspaceTypography:
      '應用程式內的筆記使用 `typography.workspace`，編輯與閱讀共用標題、六層章節標題、內文與說明文字。長文頁面可用 `typography.document`。CSS 中的第一層標題字級對應 `--vd-typography-workspace-heading-1-font-size`。在根元素設定 `lang` 來選擇字型。',
    colors:
      '無須 React 或瀏覽器。generateColorScale 會傳回十級十六進位色階，第六級保留正規化的基色。調色盤支援 oklch、hsl 與 hsv。語意角色與 CSS 變數由 Tokens 提供。',
    themes:
      '在瀏覽器繪製前用 initializeTheme 還原偏好或預設主題，用 setTheme 切換。data-virgo-theme 選擇預設集，data-theme 獨立控制明暗。可載入全部六套主題或個別的 /soft.css 等樣式。 用 loadThemeStyles(id) 按需載入官方主題，成功後再切換。',
    fonts:
      '按需匯入字型 CSS 宣告 @font-face，以 cssFamily 設定 font-family。單獨匯入 sansFonts 與 monoFonts 中繼資料不會載入字型。字型檔案由應用程式提供。',
    charts:
      '支援 React 與 React DOM 18 以上版本。樣式依 Tokens、Themes、Charts、應用程式的順序載入。應用程式提供資料、在地化標籤與格式化函式。/echarts 提供完整選項，/sparkline 單獨繪製 SVG，無須載入 ECharts。',
    create: '使用 Vite + React 或 Next.js App Router 建立獨立專案。',
    cli: '使用 Node.js 24.14 以上的 24.x 與 pnpm 11.9 以上的 11.x。目標目錄必須為空或尚未建立。預設目錄為 ./virgo-app，連接埠為 6300。按 Enter 接受預設值，Tab 編輯，Esc 返回，Ctrl+C 取消。',
    templates:
      'Minimal 提供計數器，Starter 提供工作台、語言和外觀設定，Pro 包含完整範例資料。每種層級有六種組合。非互動環境請傳入目錄與範本 ID，用 --list 查看所有 ID。',
    dev: '在儲存庫內先建置範本。--startup 檢查正式環境服務，--local-packages 僅在暫存測試專案內覆寫相依版本。',
  },
  'ja-JP': {
    heading: 'API リファレンス',
    accessibility: 'アクセシビリティ',
    install: 'インストール',
    usage: '使い方',
    entry: '公開エントリーポイント',
    ui: 'React と React DOM 18 以降に対応しています。名前付きインポートを使うと、Vite と Next.js の本番ビルドにコンポーネントの CSS と共通の Tokens が自動で含まれます。更新後は重複する読み込みを削除してください。@virgo-design/ui/styles.css には全スタイルが含まれます。Virgo だけを使う場合は @virgo-design/themes をインストールして @virgo-design/themes/virgo.css を読み込みます。通知の遅延読み込みには @virgo-design/ui/toast を使います。組み込みの文言は LocaleProvider で設定します。',
    tailwind:
      'Tailwind の読み込み前にレイヤーの順序を指定します。リセットとユーティリティの間に UI を配置します。幅は Select のルートに、枠線や文字は Select.Trigger の className に指定します。パネルはテーマと方向を引き継ぎます。ローカル変数には同じスコープ内の PortalProvider を使います。',
    controls: 'コントロールのスタイル',
    styling:
      '変数は要素または親に設定します。Switch の data-slot は control、visual-control、rail、thumb、label です。つまみの移動幅からは両端の余白が引かれます。Slider には数値、Slider.Range には配列を渡します。トラックとつまみの変数は共通です。',
    fields: 'ショートカット、入力欄、パネル',
    select:
      'Select は通常トリガーの隣に開きます。上下に開く場合、alignItemWithTrigger は選択項目をトリガーの中央に合わせます。Select、Menu、サブメニュー、Popover、Tooltip の alignOffset は境界補正前に右または下へ移動します。Tooltip ごとに openDelay を変更できます。キーボードでフォーカスすると即時表示されます。Textarea は autoSize と行数の上下限で高さを調整します。Kbd はキー表示専用です。 単一選択で typeaheadOnTrigger を有効にすると、リストを閉じたまま先頭の文字で選択できます。検索文字列は textValue で指定します。alignItemWithTrigger を有効にすると矢印キーで開いたときに選択中の項目にフォーカスします。長いリストでは scrollArrows でスクロール用の矢印を表示できます。autoSize の使用時に onHeightChange で高さ、行の高さ、表示行数を取得できます。',
    notifications: '通知',
    toast:
      'リクエスト間でキューを共有しないよう、クライアント内で Toaster ごとに管理インスタンスを作ります。show、success、info、warning、error は ID を返します。同じ ID で置換し、update で部分更新できます。いずれもタイマーを再開しフォーカスを維持します。dismiss(id) で一件、dismiss() で全件を閉じます。独自操作には Toast の各パーツを使います。 ダイアログを開いたまま F8 で Portal 内の通知に移動し、Esc で最前面のダイアログに戻れます。',
    primitives:
      'React と React DOM 18 以降に対応します。スタイルなしのコンポーネントが状態、操作、アクセシビリティを管理します。文言、データ、背景、レイアウトはアプリで指定します。クラスで装飾でき、パッケージの CSS は不要です。ルートから PortalProvider、型、各コンポーネントを読み込み、Dialog.Content などを組み合わせます。',
    icons:
      'React 18 以降で利用できます。単色の SVG は currentColor を継承し、サイズを指定できます。元の色を保つ TypeScriptIcon などは `@virgo-design/icons/languages` から読み込みます。言語メニューには languageIconUrls も使えます。装飾アイコンは読み上げ対象外です。単独で意味を持つ場合は role="img" と名前を付け、アイコンだけのボタンではボタンに名前を付けます。カタログでは 5 言語を混在させて検索できます。ツール、ブランド素材、全件レジストリには個別の入口があります。',
    tokens:
      '基礎値、意味別の役割、コンポーネントトークンがテーマの仕様を定めます。CSS はグローバルで一度読み込みます。JavaScript の import だけでは読み込まれません。tokenVars で変数を参照し、validateThemeContract で独自テーマを検証します。',
    workspaceTypography:
      'アプリ内のメモでは `typography.workspace` を使い、編集時と閲覧時でタイトル、6 段階の見出し、本文、キャプションを揃えます。長文の記事には `typography.document` を使えます。CSS の見出し 1 のサイズは `--vd-typography-workspace-heading-1-font-size` です。ルート要素の `lang` でフォントを選択します。',
    colors:
      'React やブラウザーは不要です。generateColorScale は 16 進数で 10 段階の色を返し、6 番目に正規化した基準色を保持します。パレットは oklch、hsl、hsv に対応します。意味別の色と CSS 変数は Tokens が提供します。',
    themes:
      '描画前にブラウザーで initializeTheme を呼び、保存済みまたは既定のテーマを復元します。切り替えは setTheme を使います。data-virgo-theme でプリセット、data-theme で明暗を指定します。全 6 種類または /soft.css など一つだけを読み込めます。 loadThemeStyles(id) で必要な公式テーマを読み込み、成功後に切り替えます。',
    fonts:
      '必要なフォント CSS で @font-face を宣言し、cssFamily を font-family に指定します。sansFonts と monoFonts のメタデータだけではフォントは読み込まれません。ファイルはアプリから配信します。',
    charts:
      'React と React DOM 18 以降で、CSS は Tokens、Themes、Charts、アプリの順に読み込みます。データ、翻訳したラベル、書式設定はアプリで用意します。/echarts は全オプションを提供し、/sparkline は ECharts を読み込まずに SVG を描画します。',
    create: 'Vite + React または Next.js App Router で独立したプロジェクトを作成します。',
    cli: 'Node.js 24.x の 24.14 以降と pnpm 11.x の 11.9 以降を使います。新規または空のディレクトリを選びます。既定値は ./virgo-app とポート 6300 です。Enter で確定、Tab で編集、Esc で戻り、Ctrl+C で中止します。',
    templates:
      'Minimal はカウンター、Starter はワークプレイスと言語・外観設定、Pro はデモデータを含むアプリです。各 6 通りあります。非対話環境ではディレクトリとテンプレート ID を指定します。--list で一覧を表示します。',
    dev: 'リポジトリでは先にテンプレートをビルドします。--startup で本番サーバーを確認し、--local-packages で一時テスト環境のみ依存バージョンを上書きします。',
  },
  'ko-KR': {
    heading: 'API 참조',
    accessibility: '접근성',
    install: '설치',
    usage: '사용법',
    entry: '공개 진입점',
    ui: 'React와 React DOM 18 이상에서 이름을 지정해 컴포넌트를 가져오면 Vite와 Next.js 프로덕션 빌드에 컴포넌트 CSS와 공통 Tokens가 자동으로 포함됩니다. 업그레이드 후 중복된 전역 스타일을 제거하세요. @virgo-design/ui/styles.css에는 모든 스타일이 들어 있습니다. Virgo 테마만 쓰려면 @virgo-design/themes를 설치하고 @virgo-design/themes/virgo.css를 가져오세요. 알림을 지연 로드할 때는 @virgo-design/ui/toast를 사용하세요. 기본 문구는 LocaleProvider로 설정합니다.',
    tailwind:
      'Tailwind를 가져오기 전에 레이어 순서를 선언합니다. 기본 초기화와 유틸리티 사이에 UI를 배치합니다. 너비는 Select 루트에, 테두리와 글자는 Select.Trigger의 className에 지정합니다. 패널은 테마와 방향을 상속합니다. 지역 변수는 같은 범위의 PortalProvider로 전달합니다.',
    controls: '컨트롤 스타일',
    styling:
      '컨트롤이나 상위 요소에 변수를 지정합니다. Switch의 data-slot은 control, visual-control, rail, thumb, label입니다. 손잡이 이동 거리는 양쪽 여백을 제외합니다. Slider에는 숫자, Slider.Range에는 배열을 전달합니다. 트랙과 손잡이 변수는 공통입니다.',
    fields: '단축키, 입력란 및 패널',
    select:
      'Select는 기본적으로 트리거 옆에 열립니다. 위아래로 열릴 때 alignItemWithTrigger로 선택 항목과 트리거의 중심을 맞춥니다. Select, Menu, 하위 메뉴, Popover, Tooltip의 alignOffset은 경계 보정 전에 오른쪽이나 아래로 이동합니다. 각 Tooltip에서 openDelay를 재정의할 수 있으며 키보드 포커스에는 즉시 열립니다. Textarea는 autoSize와 행 수 제한으로 높이를 조절합니다. Kbd는 키를 표시합니다. 단일 선택에서 typeaheadOnTrigger를 켜면 목록을 열지 않고 이름의 첫 글자를 입력해 선택할 수 있습니다. textValue로 검색할 문자열을 지정합니다. alignItemWithTrigger를 켜고 화살표 키로 열면 선택된 항목에 초점을 맞춥니다. 긴 목록에는 scrollArrows로 스크롤 화살표를 표시합니다. autoSize 사용 시 onHeightChange로 높이, 행 높이, 표시 행 수를 받습니다.',
    notifications: '알림',
    toast:
      '요청 사이에 대기열이 공유되지 않도록 클라이언트 컴포넌트에서 Toaster마다 관리자를 만듭니다. show, success, info, warning, error는 ID를 반환합니다. 같은 ID를 쓰면 메시지를 바꾸고 update는 필드를 병합합니다. 둘 다 타이머를 다시 시작하고 포커스를 유지합니다. dismiss(id)는 한 건, dismiss()는 전체를 닫습니다. 사용자 지정 작업에는 Toast의 개별 요소를 사용합니다. 대화 상자가 열려 있어도 F8로 Portal의 알림에 초점을 옮기고 Esc로 맨 위 대화 상자에 돌아갈 수 있습니다.',
    primitives:
      'React와 React DOM 18 이상을 지원합니다. 스타일이 없는 컴포넌트가 상태, 상호작용, 접근성을 관리합니다. 앱은 문구, 데이터, 배경과 레이아웃을 제공합니다. 클래스에 스타일을 적용하며 패키지 CSS는 필요 없습니다. 루트에서 PortalProvider, 타입, 컴포넌트를 가져와 Dialog.Content 등을 조합합니다.',
    icons:
      'React 18 이상에서 단색 SVG는 currentColor를 상속하며 크기를 지정할 수 있습니다. `@virgo-design/icons/languages`에서 원래 색상을 유지하는 TypeScriptIcon 등의 컴포넌트를 가져오세요. 언어 메뉴에는 languageIconUrls도 쓸 수 있습니다. 장식 아이콘은 보조 기술에서 숨깁니다. 단독으로 의미를 전달하면 role="img"와 접근 가능한 이름을 지정합니다. 아이콘 버튼에는 버튼 이름을 지정합니다. 카탈로그에서 5개 언어를 섞어 검색할 수 있습니다. 도구와 브랜드 자료, 전체 레지스트리는 별도 경로를 사용합니다.',
    tokens:
      '기본값, 의미별 역할, 컴포넌트 토큰이 테마 규약을 구성합니다. JavaScript만 가져오면 CSS가 로드되지 않으므로 전역 스타일을 한 번 불러옵니다. tokenVars로 변수를 참조하고 validateThemeContract로 사용자 테마를 확인합니다.',
    workspaceTypography:
      '앱 내 메모에는 `typography.workspace`를 사용해 편집과 읽기에서 제목, 여섯 단계의 소제목, 본문, 설명의 서식을 통일합니다. 긴 글에는 `typography.document`를 사용할 수 있습니다. CSS에서 1단계 소제목 크기는 `--vd-typography-workspace-heading-1-font-size`입니다. 루트 요소의 `lang`으로 글꼴을 선택합니다.',
    colors:
      'React나 브라우저가 필요 없습니다. generateColorScale은 16진수 색상 10단계를 반환하며 6단계에 정규화한 기본색을 유지합니다. 팔레트는 oklch, hsl, hsv를 지원합니다. 의미별 색상과 CSS 변수는 Tokens에서 제공합니다.',
    themes:
      '브라우저 렌더링 전에 initializeTheme으로 저장된 테마나 기본 테마를 복원하고 setTheme으로 전환합니다. data-virgo-theme은 프리셋을, data-theme은 밝기 모드를 설정합니다. 6개 테마 전체나 /soft.css 등 한 가지를 불러올 수 있습니다. loadThemeStyles(id)로 필요한 공식 테마를 불러온 뒤 전환하세요.',
    fonts:
      '필요한 글꼴 CSS로 @font-face를 선언하고 cssFamily를 font-family에 지정합니다. sansFonts와 monoFonts 메타데이터만으로는 글꼴이 로드되지 않습니다. 파일은 앱에서 제공합니다.',
    charts:
      'React와 React DOM 18 이상에서 CSS는 Tokens, Themes, Charts, 앱 순으로 불러옵니다. 앱이 데이터, 번역된 레이블 및 서식 함수를 제공합니다. /echarts는 전체 옵션을 제공하며 /sparkline은 ECharts 없이 SVG를 그립니다.',
    create: 'Vite + React 또는 Next.js App Router로 독립 프로젝트를 만듭니다.',
    cli: 'Node.js 24.x 중 24.14 이상과 pnpm 11.x 중 11.9 이상을 사용합니다. 새 디렉터리나 빈 디렉터리를 선택합니다. 기본값은 ./virgo-app과 포트 6300입니다. Enter로 수락하고 Tab으로 편집하며 Esc로 돌아가고 Ctrl+C로 취소합니다.',
    templates:
      'Minimal은 카운터, Starter는 작업 공간과 언어 및 화면 설정, Pro는 데모 데이터를 포함한 앱을 제공합니다. 단계마다 6가지 조합이 있습니다. 비대화형 환경에서는 디렉터리와 템플릿 ID를 지정합니다. --list로 ID를 확인합니다.',
    dev: '저장소에서 템플릿을 먼저 빌드합니다. --startup으로 프로덕션 서버를 확인하며 --local-packages는 임시 테스트 프로젝트에서만 의존성 버전을 재정의합니다.',
  },
};

export const languages = {
  'en-US': 'English',
  'zh-CN': '简体中文',
  'zh-TW': '繁體中文',
  'ja-JP': '日本語',
  'ko-KR': '한국어',
};

export function localFile(filename, locale) {
  return locale === 'en-US' ? filename : filename.replace(/\.md$/, '.' + locale + '.md');
}

export function packageGuide({ slug, guide, exports }, locale) {
  if (locale === 'en-US') return guide;
  const t = translations[locale];
  assert(t?.[slug], 'Missing guide for ' + slug + ' in ' + locale);
  // Keep commands, public identifiers and compilable code in the package README.
  const snippets = guide.match(/```[^\n]*\n[\s\S]*?```/g) ?? [];
  const exampleCount = { ui: 6, create: 6, tokens: 3 }[slug] ?? 2;
  assert.equal(snippets.length, exampleCount, 'Check localized examples for ' + slug);
  const [install, example, third, fourth, fifth, sixth] = snippets;
  const sections = [t[slug], '## ' + t.install];
  if (slug === 'create') sections.push(t.cli);
  sections.push(install, '## ' + t.usage);
  if (slug === 'create') sections.push(t.templates);
  sections.push(example);
  if (slug === 'tokens') sections.push(t.workspaceTypography, third);
  if (slug === 'ui') {
    sections.push(
      '## Tailwind CSS v4',
      t.tailwind,
      third,
      '### ' + t.controls,
      t.styling,
      fourth,
      '### ' + t.fields,
      t.select,
      fifth,
      '### ' + t.notifications,
      t.toast,
      sixth,
    );
  }
  if (slug === 'create') {
    sections.push(third, fourth, t.dev, fifth, sixth);
  }
  if (exports.length)
    sections.push('## ' + t.entry, exports.map((name) => '- `' + name + '`').join('\n'));
  return sections.join('\n\n');
}
