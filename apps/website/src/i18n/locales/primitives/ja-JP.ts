import type { ApiDescriptionResources } from '../../api-description-resources';

export const messages = {
  primitives: {
    slider: {
      api: {
        'slider-props.properties.value.description':
          '制御された数値であり、min/max/stepの制約に従います。',
        'slider-props.properties.default-value.description':
          '初期値は、デフォルトで最小値と最大値の中点を使用します。',
        'slider-props.properties.on-value-change.description':
          '生のポインターやキーボード操作によって数値が変更されたときに呼び出されます。',
        'slider-range-props.properties.value.description':
          '順番に並べられた制御された数値；スライダーは隣接するスライダーを超えてはいけません。',
        'slider-range-props.properties.default-value.description':
          '初期のスライダーの値は、デフォルトで min と max を使用します。',
        'slider-range-props.properties.min.description':
          'すべてのスライダーが共有する最小の値の範囲。',
        'slider-range-props.properties.max.description':
          'すべてのスライダーが共有する最大値の範囲。',
        'slider-range-props.properties.step.description': 'minから始まる数値のステップサイズ。',
        'slider-range-props.properties.thumb-labels.description':
          '各スライダーのアクセシビリティに合わせて、数値の順序に従って名前を指定します。',
        'slider-range-props.properties.get-value-text.description':
          'フォーマット設定のスライダーで、読みやすい数値表示と表示可能なヒントがあります。',
        'slider-range-props.properties.on-value-change.description':
          '指標やキーボードで数値が変更されたとき、順序付きの数値配列に戻ります。',
        'slider-range-props.properties.on-thumb-focus.description':
          'スライダが焦点を得たとき、ゼロからのインデックスに戻ります。',
        'slider-range-props.properties.name.description':
          '生のフォーム送信時に使用される重複するフィールド名前です。',
        'slider-range-props.properties.disabled.description':
          'インタラクションを禁止し、フォームの送信時に数値を除外します。',
        'slider-range-props.properties.read-only.description':
          'フォーカス可能な状態とフォームの数値を維持し、同時に編集を禁止します。',
        'slider-range-props.properties.required.description':
          '統一されたフィールドのセマンティックマークにより、必須項目と表示されます。',
      },
    },
    'color-picker': {
      api: {
        'color-picker-content-props.properties.align-offset.description':
          '画面内に収める前の交差軸の調整量（ピクセル）。正の値で右または下に移動します。',
        'color-picker-props.properties.open.description': '制御された色選択パネルの展開状態。',
        'color-picker-props.properties.default-open.description': 'カラーガイドの初期の展開状態。',
        'color-picker-props.properties.on-open-change.description':
          '色の選択パネルが開いたり閉じたりする際に呼び出されます。',
        'color-picker-props.properties.value.description':
          '制御されたSRGB色合わせ、フォーマットは#rrggbbまたは#rrggbbaaです。',
        'color-picker-props.properties.default-value.description': '初期の色。',
        'color-picker-props.properties.on-value-change.description':
          '任意の色選択パーツが有効なHEX色を選択した場合に呼び出されます。',
        'color-picker-props.properties.name.description': '選択されたHEX色の元のフォーム名です。',
        'color-picker-props.properties.disabled.description':
          '色を取得するためのコントロールやカラーパレットを無効にします。',
        'color-picker-props.properties.read-only.description':
          '色の変更を阻止し、同時に現在のフォーム値を保持します。',
        'color-picker-swatch-props.properties.value.description':
          'このボタンが表すsRGB HEXカラーには、透明度が含まれます。',
        'color-picker-value-props.properties.letter-case.description':
          '文字の大文字/小文字を表示します。',
        'color-picker-trigger-props.properties.render.description':
          '転送用のボタンを提供し、そこには生の属性とrefが表示されます。',
        'color-picker-content-props.properties.placement.description':
          '論理的な開始/終了の合わせ方は、トリガーの文字の向きに従います。',
        'color-picker-content-props.properties.offset.description':
          'トリガーとパネルとの間隔、単位はピクセルです。',
        'color-picker-hex-field-props.properties.letter-case.description':
          '文字の大文字・小文字の表示を保ち、提出されるテキストは規則正しい小文字形式でなければなりません。',
        'color-picker-hex-field-props.properties.include-alpha.description':
          'テキストに透明度のバイトが含まれているかどうか；オフ時のRGB編集では、透明度は保持されます。',
        'color-picker-channel-field-props.properties.channel.description':
          '0から255までの整数で編集されたsRGBチャンネル。',
        'color-picker-area-props.properties.saturation-label.description':
          'キーボードを独立して使用できる、飽和度スライダーの名前です。',
        'color-picker-area-props.properties.brightness-label.description':
          '独立して使用できるキーボードの明るさスライダーの名前。',
      },
    },
    'time-picker': {
      api: {
        'time-picker-props.properties.value.description':
          '制御されたローカルタイム、形式はHH:mmまたはHH:mm:ssです。タイムゾン変換は行われません。',
        'time-picker-props.properties.default-value.description':
          '初期のローカルタイム。空文字列は値がないことを表します。',
        'time-picker-props.properties.on-value-change.description':
          '生まれ時の編集で値が変更される際に呼び出されます。これには、データのクリアも含まれます。',
      },
    },
    'date-picker': {
      api: {
        'date-picker-content-props.properties.align-offset.description':
          '画面内に収める前の交差軸の調整量（ピクセル）。正の値で右または下に移動します。',
        'date-picker-props.properties.value.description':
          '制御された日付形式はYYYY-MM-DDです。空の文字列は選択されていないことを表します。',
        'date-picker-props.properties.default-value.description': '初期選択された日付。',
        'date-picker-props.properties.on-value-change.description':
          '編集やカレンダーの選択時に呼び出されます。',
        'date-picker-props.properties.open.description': '制御されたカレンダーのフルーレ状態。',
        'date-picker-props.properties.default-open.description':
          'カレンダーのフロート層の初期状態。',
        'date-picker-props.properties.on-open-change.description':
          'フルーレを開くまたは閉じる際に呼び出されます。',
        'date-picker-props.properties.name.description': '選択した値のフォームコントロール名です。',
        'date-picker-props.properties.min.description': '最初の選択可能な日付、その日付を含む。',
        'date-picker-props.properties.max.description':
          '最も遅く選べる日付で、その日付を含みます。',
        'date-picker-props.properties.disabled.description': '入力禁止とフルーム層。',
        'date-picker-props.properties.read-only.description':
          '入力内容はフォーカス可能に保ちながら、編集やカレンダーの選択を妨げます。',
        'date-picker-input-props.properties.type.description':
          '生年月日の入力は、ブラウザの言語に従います。テキスト入力では、アプリケーションが自動的にYYYY-MM-DDの形式で日付を表示し、日付の有効性をチェックします。',
        'date-picker-trigger-props.properties.render.description':
          '転送用のボタンを提供し、そこには生の属性とrefが表示されます。',
        'date-picker-content-props.properties.placement.description':
          '論理的な開始/終了の合わせ方は、トリガーの文字の向きに従います。',
        'date-picker-content-props.properties.offset.description':
          'トリガーとパネルとの間隔、単位はピクセルです。',
        'date-picker-calendar-props.properties.auto-focus.description':
          'マウント時に、選択された日付または最初に利用可能な日付に焦点を当てます。',
        'date-picker-calendar-props.properties.disabled.description':
          'すべての選択肢とキーボードによるナビゲーションを禁止します。',
        'date-picker-calendar-props.properties.month.description':
          '制御された表示月号の形式は、YYYY-MMです。',
        'date-picker-calendar-props.properties.read-only.description':
          'ナビゲーションを許可しつつ、選択を禁止する。',
        'date-picker-calendar-props.properties.mode.description':
          '制御されたパネルモード：日付のグリッド、または12ヶ月のグリッド。',
        'date-picker-calendar-props.properties.default-month.description':
          '初期の月は、デフォルトで選択した日付、または今日が属する月を使用します。',
        'date-picker-calendar-props.properties.on-month-change.description':
          '月間ナビゲーションを要求する際に呼び出されます。',
        'date-picker-calendar-props.properties.default-mode.description': '初期パネルモード。',
        'date-picker-calendar-props.properties.on-mode-change.description':
          'パネルモードが変わったときに呼び出されます。',
        'date-picker-calendar-props.properties.render-header.description':
          'カスタムヘッダーを設定し、パネルの状態やナビゲーションの制約を保持します。',
        'date-picker-calendar-props.properties.render-date-content.description':
          '日付の数字の下に、非インタラクティブなコンテンツを追加してください。',
        'date-picker-calendar-props.properties.highlight-range.description':
          '高亮表示開始と終了の日付の範囲を、1日間の選択値を変更しないようにする。',
        'date-picker-calendar-props.properties.is-date-unavailable.description':
          '使用者が指定する、追加の使用不可な日付。',
        'date-picker-calendar-props.properties.locale.description':
          '月、曜日、日付の名称に使用される Intl 言語設定。',
        'date-picker-calendar-props.properties.week-starts-on.description':
          '毎週の最初の日は、0（日曜日）から6（土曜日）までです。',
        'date-picker-calendar-props.properties.show-outside-days.description':
          '隣接する月の日付を表示します。',
        'date-picker-calendar-props.properties.fixed-weeks.description':
          '固定で6行の週報を表示します。falseに設定した場合は、現在の月に必要な行数だけを表示します。',
        'date-picker-calendar-props.properties.previous-month-content.description':
          '先月のボタンの装飾内容。',
        'date-picker-calendar-props.properties.next-month-content.description':
          '来月のボタンの装飾内容です。',
        'date-picker-calendar-props.properties.previous-month-label.description':
          'ローカライズされた先月のボタンラベルです。',
        'date-picker-calendar-props.properties.next-month-label.description':
          'ローカライズされた来月のボタンテーマ。',
        'date-picker-calendar-props.properties.previous-year-label.description':
          'ローカライズされた前年度のボタンテーマです。',
        'date-picker-calendar-props.properties.next-year-label.description':
          'ローカライズされた、来年のボタンテーマです。',
        'date-range.description':
          '開始日と終了日を含む期間です。端末が空の場合は、片側の日付条件、または現在選択中の期間を表します。',
        'date-picker-range-props.properties.value.description':
          '制御された開始・終了日付、形式は YYYY-MM-DD です。',
        'date-picker-range-props.properties.default-value.description': '初期の日付の範囲。',
        'date-picker-range-props.properties.on-value-change.description':
          '入力する際、または毎回日付を選択する際に呼び出されます。最初に選択した終了日付は空です。',
        'date-picker-range-props.properties.names.description':
          '開始日と終了日、入力された独立したフォームコントロールの名前。',
        'date-picker-range-props.properties.disabled.description': '入力禁止とフルーム層。',
        'date-picker-range-props.properties.max.description':
          '最も遅く選べる日付で、その日付を含みます。',
        'date-picker-range-props.properties.min.description':
          '最初の選択可能な日付、その日付を含む。',
        'date-picker-range-props.properties.read-only.description':
          '入力内容はフォーカス可能に保ちながら、編集やカレンダーの選択を妨げます。',
        'date-picker-range-props.properties.open.description':
          '制御されたカレンダーのフルーレ状態。',
        'date-picker-range-props.properties.default-open.description':
          'カレンダーのフロート層の初期状態。',
        'date-picker-range-props.properties.on-open-change.description':
          'フルーレを開くまたは閉じる際に呼び出されます。',
        'date-picker-range-input-props.properties.type.description':
          'テキスト入力では、アプリケーションが管理する日付の形式がサポートされています。生の日付入力は、ブラウザの言語に従います。',
        'date-picker-range-input-props.properties.edge.description':
          'この入力編集の区間の端末点です。',
        'date-picker-range-calendar-props.properties.disabled.description':
          'すべての選択肢とキーボードによるナビゲーションを禁止します。',
        'date-picker-range-calendar-props.properties.month.description':
          '制御された表示月号の形式は、YYYY-MMです。',
        'date-picker-range-calendar-props.properties.read-only.description':
          'ナビゲーションを許可しつつ、選択を禁止する。',
        'date-picker-range-calendar-props.properties.default-month.description':
          '初期の月は、デフォルトで選択した日付、または今日が属する月を使用します。',
        'date-picker-range-calendar-props.properties.on-month-change.description':
          '月間ナビゲーションを要求する際に呼び出されます。',
        'date-picker-range-calendar-props.properties.render-date-content.description':
          '日付の数字の下に、非インタラクティブなコンテンツを追加してください。',
        'date-picker-range-calendar-props.properties.is-date-unavailable.description':
          '使用者が指定する、追加の使用不可な日付。',
        'date-picker-range-calendar-props.properties.locale.description':
          '月、曜日、日付の名称に使用される Intl 言語設定。',
        'date-picker-range-calendar-props.properties.week-starts-on.description':
          '毎週の最初の日は、0（日曜日）から6（土曜日）までです。',
        'date-picker-range-calendar-props.properties.fixed-weeks.description':
          '固定で6行の週報を表示します。falseに設定した場合は、現在の月に必要な行数だけを表示します。',
        'date-picker-range-calendar-props.properties.previous-month-content.description':
          '先月のボタンの装飾内容。',
        'date-picker-range-calendar-props.properties.next-month-content.description':
          '来月のボタンの装飾内容です。',
        'date-picker-range-calendar-props.properties.previous-month-label.description':
          'ローカライズされた先月のボタンラベルです。',
        'date-picker-range-calendar-props.properties.next-month-label.description':
          'ローカライズされた来月のボタンテーマ。',
        'date-picker-range-calendar-props.properties.previous-year-label.description':
          'ローカライズされた前年度のボタンテーマです。',
        'date-picker-range-calendar-props.properties.next-year-label.description':
          'ローカライズされた、来年のボタンテーマです。',
      },
    },
    calendar: {
      api: {
        'calendar-header-render-props.properties.month.description':
          '現在表示されている月は、YYYY-MMという形式です。',
        'calendar-header-render-props.properties.mode.description':
          'パネルには、日付や年間の月が表示されています。',
        'calendar-header-render-props.properties.disabled.description':
          '有効にすると、互いの操作が禁止されます。',
        'calendar-header-render-props.properties.min-month.description':
          'ページのタイトルでナビゲートできる、最も早い月の情報。',
        'calendar-header-render-props.properties.max-month.description':
          'ページヘッダーからナビゲートできる最も遅い月。',
        'calendar-header-render-props.properties.on-month-change.description':
          '指定された月に切り替えるよう要求しますが、選択されている日付は変更されません。',
        'calendar-header-render-props.properties.on-mode-change.description':
          '日付と月のグリッド間で切り替えを要求します。',
        'calendar-props.properties.value.description':
          '選択した日付の形式はYYYY-MM-DDです。空の文字列は選択されていないことを意味します。',
        'calendar-props.properties.default-value.description': '初期に選択された日付。',
        'calendar-props.properties.on-value-change.description':
          '使用を開始する日付を選択する際に呼び出されます。',
        'calendar-props.properties.month.description': '制御された表示月号の形式は、YYYY-MMです。',
        'calendar-props.properties.default-month.description':
          '初期の月は、デフォルトで選択した日付、または今日が属する月を使用します。',
        'calendar-props.properties.on-month-change.description':
          '月間ナビゲーションを要求する際に呼び出されます。',
        'calendar-props.properties.mode.description':
          '制御されたパネルモード：日付のグリッド、または12ヶ月のグリッド。',
        'calendar-props.properties.default-mode.description': '初期パネルモード。',
        'calendar-props.properties.on-mode-change.description':
          'パネルモードが変わったときに呼び出されます。',
        'calendar-props.properties.render-header.description':
          'カスタムヘッダーを設定し、パネルの状態やナビゲーションの制約を保持します。',
        'calendar-props.properties.render-date-content.description':
          '日付の数字の下に、非インタラクティブなコンテンツを追加してください。',
        'calendar-props.properties.highlight-range.description':
          '高亮表示開始と終了の日付の範囲を、1日間の選択値を変更しないようにする。',
        'calendar-props.properties.min.description': '最初の選択可能な日付、その日付を含む。',
        'calendar-props.properties.max.description': '最も遅く選べる日付で、その日付を含みます。',
        'calendar-props.properties.is-date-unavailable.description':
          '使用者が指定する、追加の使用不可な日付。',
        'calendar-props.properties.locale.description':
          '月、曜日、日付の名称に使用される Intl 言語設定。',
        'calendar-props.properties.week-starts-on.description':
          '毎週の最初の日は、0（日曜日）から6（土曜日）までです。',
        'calendar-props.properties.show-outside-days.description': '隣接する月の日付を表示します。',
        'calendar-props.properties.fixed-weeks.description':
          '固定で6行の週報を表示します。falseに設定した場合は、現在の月に必要な行数だけを表示します。',
        'calendar-props.properties.disabled.description':
          'すべての選択肢とキーボードによるナビゲーションを禁止します。',
        'calendar-props.properties.read-only.description':
          'ナビゲーションを許可しつつ、選択を禁止する。',
        'calendar-props.properties.auto-focus.description':
          'マウント時に、選択された日付または最初に利用可能な日付に焦点を当てます。',
        'calendar-props.properties.previous-month-content.description': '先月のボタンの装飾内容。',
        'calendar-props.properties.next-month-content.description': '来月のボタンの装飾内容です。',
        'calendar-props.properties.previous-month-label.description':
          'ローカライズされた先月のボタンラベルです。',
        'calendar-props.properties.next-month-label.description':
          'ローカライズされた来月のボタンテーマ。',
        'calendar-props.properties.previous-year-label.description':
          'ローカライズされた前年度のボタンテーマです。',
        'calendar-props.properties.next-year-label.description':
          'ローカライズされた、来年のボタンテーマです。',
      },
    },
    timeline: {
      api: {},
    },
    form: {
      api: {
        'form-props.properties.disabled.description':
          'コントロールのデフォルトの無効状態は、個々のフィールドによって上書きされることができます。',
        'form-props.properties.read-only.description':
          'コントロールのデフォルトの読み取り不可能な状態では、フォームデータは管理されません。',
      },
    },
    field: {
      api: {
        'field-props.properties.control-id.description':
          'フィールド内の個々のコントロールのIDです。省略された場合は自動的に生成されます。',
        'field-props.properties.disabled.description': 'コントロールのデフォルトの無効状態。',
        'field-props.properties.read-only.description':
          '編集を阻止しつつ、フォーカス機能とフォームの送信機能を保持する。',
        'field-props.properties.required.description':
          'コントロールを必須項目としてマークし、表示ラベルの指示符を表示します。',
        'field-props.properties.invalid.description':
          '使用者が提供するチェック状態については、フィールドはデータのチェックを行いません。',
        'field-control-props.properties.render.description':
          'フィールドが提供するセマンティック属性を使用して、カスタムコントロールをレンダリングします。',
        'field-control-attributes.properties.id.description':
          'タグに関連するコントロールの識別子。',
        'field-control-attributes.properties.disabled.description':
          '有効にすると、互いの操作が禁止されます。',
        'field-control-attributes.properties.read-only.description':
          'フォーカスを許可するかどうかを指定しますが、編集は禁止されます。',
        'field-control-attributes.properties.required.description':
          '提出時、必ず記入する必要がありますか。',
        'field-control-attributes.properties.aria-describedby.description':
          '説明とフィードバックの要素のマークは、スペースで区切られます。',
        'field-control-attributes.properties.aria-invalid.description':
          '補助技術に検証状態を提供します。',
        'field-control-attributes.properties.aria-required.description':
          '補助技術に関する説明では、このコントロールを必ず入力する必要があります。',
      },
    },
    table: {
      api: {
        'table-row-props.properties.selected.description':
          '利用者が制御する選択された外観には、データグリッドの選択セマンティックは追加されません。',
        'table-head-props.properties.sort-direction.description':
          '現在の列のソート方向は、aria-sortにマッピングされています。',
        'table-sort-button-props.properties.direction.description': '制御された順序の方向。',
        'table-sort-button-props.properties.default-direction.description':
          '非制御モード下の初期の順序の方向。',
        'table-sort-button-props.properties.directions.description':
          'ソート方向のループの順序は、最終的には未ソートの状態に戻ります。昇順または降順のどちらかのみを含むことができます。',
        'table-sort-button-props.properties.on-direction-change.description':
          'リクエストのループの中で次に来る順序の方向。',
      },
    },
    tree: {
      api: {
        'tree-props.properties.expanded-values.description': '展開されたサブディレクティブの値。',
        'tree-props.properties.default-expanded-values.description':
          '非制御モードでの初期展開された分岐。',
        'tree-props.properties.on-expanded-values-change.description':
          '分岐を展開または収納する際に呼び出されます。',
        'tree-props.properties.selected-values.description':
          '選択した項目の値は、ラジオ選択モードでは最大1つの値のみが保持されます。',
        'tree-props.properties.default-selected-values.description':
          '非制御モードで初期に選ばれたエントリ。',
        'tree-props.properties.on-selected-values-change.description':
          '明示的に選択する際に呼び出され、焦点の移動とは独立しています。',
        'tree-props.properties.selection-mode.description':
          '単選、装飾キー不要の複選、またはナビゲーションモードのみ。',
        'tree-props.properties.disabled.description': 'その木全体の操作を禁止します。',
        'tree-item-props.properties.value.description': '現在のツリー内で唯一存在する値。',
        'tree-item-props.properties.branch.description':
          'このマークは、Tree.Groupに含まれる展開可能なノードを示しています。',
        'tree-item-props.properties.disabled.description':
          'その項目を、キーボードのナビゲーションや選択から除外します。',
        'tree-item-props.properties.text-value.description':
          '内容豊かな項目は、プレフィス検索に使用される纯文本タグです。',
      },
    },
    combobox: {
      api: {
        'combobox-props.properties.value.description':
          '選択された候補値のうち、空文字列は選択されていないことを表します。',
        'combobox-props.properties.default-value.description': '初期選択値。',
        'combobox-props.properties.on-value-change.description':
          '選択肢を選ぶときや、明示的に削除する際に呼び出されます。テキストを入力する際には呼び出されません。',
        'combobox-props.properties.input-value.description':
          '現在入力されているテキストは、選択されている値とは独立しています。',
        'combobox-props.properties.default-input-value.description':
          '自動補完機能の初期入力テキストです。',
        'combobox-props.properties.on-input-value-change.description':
          'テキストの変更や選択肢を入力する際に呼び出されます。',
        'combobox-props.properties.open.description': '制御された浮遊層状態。',
        'combobox-props.properties.default-open.description': '初期の浮遊層の状態。',
        'combobox-props.properties.on-open-change.description':
          'フルーレを開くまたは閉じる際に呼び出されます。',
        'combobox-props.properties.disabled.description':
          '入力、選択、および削除の機能を無効にします。',
        'combobox-props.properties.read-only.description':
          '入力フィールドのフォーカス機能を保持しつつ、編集や選択を妨げる。',
        'combobox-props.properties.name.description':
          '選択した値を含む、隠しフォームコントロールの名前を入力してください。',
        'combobox-props.properties.should-filter.description':
          '利用者またはリモート側の結果リストでは、クライアントのフィルタリング機能を無効にすることができます。',
        'combobox-props.properties.filter.description':
          'カスタム同期フィルタリング関数を使用します。デフォルトでは、大文字小文字を無視して子ストリング文字列のマッチングを行います。',
        'combobox-content-props.properties.portal.description':
          'Document bodyにレンダリングされるPortal。',
        'combobox-content-props.properties.placement.description':
          '優先される論理的な方向は、フルームの位置です。衝突処理の際には、フルームが反転したり、移動したりする可能性があります。',
        'combobox-content-props.properties.offset.description':
          '入力欄とフルーム層の間のピクセル間隔。',
        'combobox-option-props.properties.value.description':
          '唯一であり、空ではない選択された値。',
        'combobox-option-props.properties.text-value.description':
          '入力フィールドに入力するための、純粋なテキストデータです。',
        'combobox-option-props.properties.keywords.description': '追加の検索語句。',
        'combobox-option-props.properties.disabled.description':
          '見えますが、選択や強調はできません。',
        'combobox-group-props.properties.label.description':
          '分組のタイトルやアバンダントな名前が表示されます。',
      },
    },
    accordion: {
      api: {
        'accordion-single-props.properties.type.description':
          'シングル場合は1項目のみを展開し、マルチプル場合は展開される項目の値の配列を使用します。',
        'accordion-single-props.properties.value.description':
          '制御されたエントリ値。すべてのエントリが閉じられた場合は、空文字列を使用します。',
        'accordion-single-props.properties.default-value.description':
          '非制御モードで最初に展開されるエントリの値。',
        'accordion-single-props.properties.on-value-change.description':
          'エントリを展開する際に呼び出されます。',
        'accordion-single-props.properties.heading-level.description':
          '各目標テキストエリアで使用されるタイトルの階層構造。',
        'accordion-multiple-props.properties.type.description':
          'シングル場合は1項目のみを展開し、マルチプル場合は展開される項目の値の配列を使用します。',
        'accordion-multiple-props.properties.value.description': '制御された展開項目の値。',
        'accordion-multiple-props.properties.default-value.description':
          '非制御モードで最初に展開されるエントリの値。',
        'accordion-multiple-props.properties.on-value-change.description':
          'エントリを展開する際に呼び出されます。',
        'accordion-multiple-props.properties.heading-level.description':
          '各目標テキストエリアで使用されるタイトルの階層構造。',
        'accordion-props.properties.type.description':
          'シングル場合は1項目のみを展開し、マルチプル場合は展開される項目の値の配列を使用します。',
        'accordion-props.properties.value.description':
          '制御された展開項目の値。すべての項目が閉じられた場合は、空の文字列を使用します。',
        'accordion-props.properties.default-value.description':
          '非制御モードで最初に表示されるエントリの値。',
        'accordion-props.properties.on-value-change.description':
          'エントリを展開する際に呼び出されます。',
        'accordion-props.properties.heading-level.description':
          '各目標テキストエリアで使用されるタイトルの階層構造。',
        'accordion-root-props.properties.type.description':
          'シングル場合は1項目のみを展開し、マルチプル場合は展開される項目の値の配列を使用します。',
        'accordion-root-props.properties.value.description':
          '制御された展開項目の値。すべての項目が閉じられた場合は、空の文字列を使用します。',
        'accordion-root-props.properties.default-value.description':
          '非制御モードで最初に表示されるエントリの値。',
        'accordion-root-props.properties.on-value-change.description':
          'エントリを展開する際に呼び出されます。',
        'accordion-root-props.properties.heading-level.description':
          '各目標テキストエリアで使用されるタイトルの階層構造。',
        'accordion-item-props.properties.value.description':
          'このエントリをルートノードと調整するために使用される安定した値です。',
        'accordion-item-props.properties.disabled.description':
          'このエントリの切り替えを阻止し、方向キーを使ってナビゲーションする際に、このエントリをスキップしてください。',
        'accordion-trigger-props.properties.render.description':
          'カスタムボタンのレンダリングに、提供されているすべての属性とrefを渡します。',
      },
    },
    breadcrumb: {
      api: {
        'breadcrumb-props.properties.children.description':
          'パス順に並べられたブレッドエントリの表示。',
        'breadcrumb-props.properties.separator.description': 'エントリ間の装飾内容。',
        'breadcrumb-link-item-props.properties.render.description':
          'ルーティング適応関数では、属性、内容、およびrefをネイティブリンクに転送する必要があります。',
        'breadcrumb-link-item-props.properties.href.description': '生のリンク先。',
        'breadcrumb-link-item-props.properties.children.description': '項目の内容が表示されます。',
        'breadcrumb-current-item-props.properties.href.description':
          '現在のページには、リンク先のアドレスが設定されていません。',
        'breadcrumb-current-item-props.properties.render.description':
          '現在のページでは、操作できないテキストタグが使用されています。',
        'breadcrumb-current-item-props.properties.children.description':
          '現在のページの内容が表示されています。',
        'breadcrumb-item-props.properties.render.description':
          'ルーティング適応関数では、属性、内容、およびrefをネイティブリンクに転送する必要があります。',
        'breadcrumb-item-props.properties.href.description': '生のリンクターゲット。',
        'breadcrumb-item-props.properties.children.description':
          '目に見える項目の内容。\n現在のページに表示されている内容。',
      },
    },
    button: {
      api: {
        'button-props.description':
          '無スタイルのボタンプリミティブは、オープンなボタンの属性を露わにしています。',
      },
    },
    checkbox: {
      api: {
        'checkbox-props.properties.indeterminate.description':
          'プレースホールのチェックボックスを、部分的に選択された状態で表示します。',
        'checkbox-group-props.properties.value.description': '制御された選択値。',
        'checkbox-group-props.properties.default-value.description': '非制御モードでの初期選択値。',
        'checkbox-group-props.properties.on-value-change.description':
          '選択された値が変わったときに呼び出されます。',
        'checkbox-group-props.properties.name.description':
          'グループのチェックボックスに転送される共有のネイティブ名。',
        'checkbox-group-props.properties.disabled.description':
          'すべてのチェックボックスを、そのグループから無効にします。',
        'checkbox-group-props.properties.children.description':
          '共有グループで選択された値のチェックボックス。',
      },
    },
    carousel: {
      api: {
        'carousel-props.properties.count.description': 'ページの数。',
        'carousel-props.properties.index.description': '制御された、0から始まるページ番号。',
        'carousel-props.properties.default-index.description': '最初のページ番号。',
        'carousel-props.properties.on-index-change.description':
          'ページを切り替える際に呼び出されます。',
        'carousel-props.properties.loop.description': '首尾を繰り返すナビゲーション。',
        'carousel-props.properties.auto-play.description':
          '自動切替機能を有効にする。ホバー、フォーカス、ドラッグ、文書の非表示、または動的効果を減少させる際に、処理が一時停止する。',
        'carousel-props.properties.interval.description': '自動切替の間隔、単位はミリ秒です。',
        'carousel-props.properties.draggable.description':
          '非インタラクティブなコンテンツにおいて、マウスやタッチパッドを使って横向きにドラッグすることを許可します。',
        'carousel-props.properties.wheel.description':
          '横方向のタッチパッドとShiftローラーのナビゲーション機能を有効にし、縦方向のスクロール機能は維持します。',
        'carousel-props.properties.layout.description':
          'ページングナビゲーションや、すべてアクセス可能なプレースホールの内容。',
        'carousel-item-props.properties.index.description': '制御された、0から始まるページ番号。',
        'carousel-state.properties.index.description':
          '現在のスライドのインデックスは、0から始まります。',
        'carousel-state.properties.count.description': 'スライドショーで表示されるスライドの総数。',
        'carousel-state.properties.layout.description':
          '実際に使用されているページングやスタックレイアムの構造。',
        'carousel-state.properties.can-previous.description':
          '現在、前のバージョンに切り替えることができますか？',
        'carousel-state.properties.can-next.description':
          '現在、次のカットに切り替えることができますか。',
        'carousel-state.properties.auto-play.description': '自動再生が有効になっているかどうか。',
        'carousel-state.properties.playing.description':
          '現在、自動的に切り替えが行われているかどうか。',
        'carousel-state.properties.paused.description': '自動再生が一時停止されているかどうか。',
        'carousel-state.properties.set-paused.description': '自動再生を一時停止または再開する。',
        'carousel-state.properties.go-to.description':
          '0から始まるスライドのインデックスにジャンプします。',
        'carousel-state.properties.previous.description': '前のページに切り替えてください。',
        'carousel-state.properties.next.description': '次のページに切り替えてください。',
      },
    },
    collapsible: {
      api: {
        'collapsible-props.properties.open.description': '制御されたオン状態。',
        'collapsible-props.properties.default-open.description': '非制御モードでの初期の開放状態。',
        'collapsible-props.properties.on-open-change.description':
          '状態が変化したときに呼び出されます。',
        'collapsible-root-props.properties.open.description': '制御されたオン状態。',
        'collapsible-root-props.properties.default-open.description':
          '非制御モードでの初期の開放状態。',
        'collapsible-root-props.properties.on-open-change.description':
          '状態が変化したときに呼び出されます。',
        'collapsible-trigger-props.properties.render.description':
          'カスタムボタンのレンダリングに、提供されているすべての属性とrefを渡します。',
        'collapsible-content-props.properties.keep-mounted.description':
          '保存されたコンテンツは、消費者がアニメーションを制作するために使用できます。このコンテンツはインタラクティブではなく、また、補助技術ツリーにも登録されません。',
      },
    },
    command: {
      api: {
        'command-props.properties.search.description':
          '制御された検索テキストは、ハイライトされたコマンドとは独立しています。',
        'command-props.properties.default-search.description': '非制御モードでの初期検索テキスト。',
        'command-props.properties.on-search-change.description':
          'ユーザーがテキストを編集・検索する際に呼び出されます。',
        'command-props.properties.value.description': '制御された高輝度の命令値。',
        'command-props.properties.default-value.description': '初期に強調されたコマンドの値。',
        'command-props.properties.on-value-change.description':
          '高亮表示の項目が変わったときに呼び出します。コマンドを実行するには、Item.onSelectを使用してください。',
        'command-props.properties.should-filter.description':
          '内蔵フィルタリングを無効にし、集合体とキーボードプロトコルを保持する。',
        'command-props.properties.filter.description':
          '検索テキストとキーワードが一致しているかどうを判断します。',
        'command-root-props.properties.search.description':
          '制御された検索テキストは、ハイライトされたコマンドとは独立しています。',
        'command-root-props.properties.default-search.description':
          '非制御モードでの初期検索テキスト。',
        'command-root-props.properties.on-search-change.description':
          'ユーザーがテキストを編集・検索する際に呼び出されます。',
        'command-root-props.properties.value.description': '制御された高輝度の命令値。',
        'command-root-props.properties.default-value.description': '初期に強調されたコマンドの値。',
        'command-root-props.properties.on-value-change.description':
          '高亮表示の項目が変わったときに呼び出します。コマンドを実行するには、Item.onSelectを使用してください。',
        'command-root-props.properties.should-filter.description':
          '内蔵フィルタリングを無効にし、集合体とキーボードプロトコルを保持する。',
        'command-root-props.properties.filter.description':
          '検索テキストとキーワードが一致しているかどうを判断します。',
        'command-group-props.properties.heading.description':
          '識別コマンドグループの表示可能なタイトル。',
        'command-item-props.properties.value.description':
          '高亮表示および実行命令を識別するためのユニークな識別子です。',
        'command-item-props.properties.keywords.description': 'このコマンドの追加検索語句です。',
        'command-item-props.properties.disabled.description':
          '有効にすると、互いの操作が禁止されます。',
        'command-item-props.properties.text-value.description':
          '内容豊かな検索用のテキストタグです。',
        'command-item-props.properties.on-select.description':
          'ユーザーがキーボードやポインターを使ってそのコマンドを実行する際に呼び出されます。',
      },
    },
    'context-menu': {
      api: {
        'context-menu-content-props.properties.align-offset.description':
          '画面内に収める前の交差軸の調整量（ピクセル）。正の値で右または下に移動します。',
        'context-menu-content-props.properties.placement.description':
          '優先選択されるエリアの位置です。自動的に反転やオフセットが行われ、視界内に保持されます。',
        'context-menu-content-props.properties.offset.description':
          'アンカーポイントとエンパーリングの間の距離、単位はピクセルです。',
        'context-menu-props.properties.open.description': '制御モード下でのメニューの表示状態。',
        'context-menu-props.properties.default-open.description':
          '非制御モード下での初期表示状態。',
        'context-menu-props.properties.on-open-change.description':
          'メニューの表示状態が変わったときに呼び出されます。',
        'context-menu-props.properties.disabled.description': 'メニューの開閉操作を禁止します。',
        'context-menu-trigger-props.description':
          '右クリックやキーボード操作によって、コンテキストメニューを開いて目的の要素を選択します。',
        'context-menu-trigger-props.properties.disabled.description':
          'このターゲット要素のコンテキストメニューをトリガーする操作を禁止します。',
        'context-menu-trigger-props.properties.render.description':
          'カスタムの目的の要素をレンダリングし、提供された属性とrefを転送します。',
      },
    },
    cursor: {
      api: {
        'cursor-snapshot.properties.x.description': '指標の横軸の座標値。単位はCSSピクセルです。',
        'cursor-snapshot.properties.y.description': '指標の縦軸の値。単位はCSSピクセルです。',
        'cursor-snapshot.properties.active.description':
          '現在の作用域が、ポインタのフィードバックを引き継ぐかどうか。',
        'cursor-snapshot.properties.visible.description':
          '現在、カーソルのグラフィックが表示されているかどうか。',
        'cursor-snapshot.properties.pointer-type.description': '指標イベント報告のデバイスタイプ。',
        'cursor-snapshot.properties.buttons.description':
          '現在押しているポインターキーに対応する掩码です。',
        'cursor-follow-options.properties.tooltip.description':
          '後代のツールトップがマウスオーバー時に表示されることを許可します。ただし、キーボードでのフォーカス時には、アイテムは引き続きアンカップリングされるべきです。',
        'cursor-pointer.properties.get-snapshot.description':
          '安定した外部ストレージ。effect内でサブスクライブし、各フレームでの更新を取得でき、Reactの再レンダリングは不要です。',
        'cursor-pointer.properties.subscribe.description':
          'ピンタッチのスナップショットを購読し、購読をキャンセルする関数を返します。',
        'cursor-pointer.properties.reset.description':
          'すべてのポインタのフィードバックを隠し、リセットします。例えば、クライアントのナビゲーションの前にこの操作を呼び出します。',
        'cursor-pointer.properties.follow.description':
          'どのフルームがポインターに従うように設定するか。',
        'cursor-pointer.properties.scope-ref.description': 'このポインタの作用域コンテナへの参照。',
        'cursor-provider-props.properties.cursor.description':
          '指標の位置に描かれた、ユーザー定義の図形。',
        'cursor-provider-props.properties.follow.description':
          'どのフルームがポインターに従うように設定するか。',
        'cursor-provider-props.properties.disabled.description':
          '有効にすると、互いの操作が禁止されます。',
        'cursor-provider-props.properties.reset-key.description':
          'この値が変わった場合は、フィードバックをリセットします。SPAナビゲーションでは、ルートのlocation keyを渡すことができます。',
        'cursor-provider-props.properties.hotspot.description':
          'カスタムビジュアライズ内で、ポインターが重なるピクセル座標。',
        'cursor-provider-props.properties.visual-class-name.description':
          'ポータルの中間インタラクティブビジュアル層に適用されるクラスです。',
        'cursor-follower-props.properties.placement.description':
          'ポインタの優先的な方向や配置方法について。',
        'cursor-follower-props.properties.offset.description': '指標間の距離、単位はピクセルです。',
        'cursor-follower-props.properties.offset-x.description':
          '水平アンカーポイントの調整量、単位はピクセルです。',
      },
    },
    dialog: {
      api: {
        'dialog-props.properties.open.description': '制御された表示状態。',
        'dialog-props.properties.default-open.description': 'openされていない時の初期表示状態。',
        'dialog-props.properties.on-open-change.description':
          'コンポーネントの開閉を要求する際に呼び出されます。',
        'dialog-props.properties.modal.description':
          '開く際に、ダイアログボックスの外部とのやり取りを防ぎます。',
        'dialog-root-props.properties.open.description': '制御された表示状態。',
        'dialog-root-props.properties.default-open.description':
          'openされていない時の初期表示状態。',
        'dialog-root-props.properties.on-open-change.description':
          'コンポーネントの開閉を要求する際に呼び出されます。',
        'dialog-root-props.properties.modal.description':
          '開く際に、ダイアログボックスの外部とのやり取りを防ぎます。',
        'dialog-trigger-props.properties.render.description':
          'カスタムボタンのレンダリングに、提供されているすべての属性とrefを渡します。',
        'dialog-portal-props.properties.children.description':
          '転送コンテナにマウントされるシャドウと内容。',
        'dialog-content-props.properties.on-open-auto-focus.description':
          'デフォルトの動作を阻止するには、初期の焦点を自分で指定することができます。',
        'dialog-content-props.properties.on-close-auto-focus.description':
          'デフォルトの動作を阻止すると、フォーカスは自動的に回復できます。',
        'dialog-content-props.properties.on-escape-key-down.description':
          'デフォルトの動作を阻止することで、Escキーを押してもダイアログボックスが開いたままになる。',
        'dialog-content-props.properties.on-pointer-down-outside.description':
          'デフォルトの動作を阻止することで、外部からの操作を無視できます。',
        'dialog-close-props.properties.render.description':
          'カスタムボタンのレンダリングに、提供されているすべての属性とrefを渡します。',
      },
    },
    dock: {
      api: {
        'dock-persist-options.properties.key.description':
          'Virgo Designのストレージ命名空間内には、ユーザーが提供する安定した識別子が含まれています。',
        'dock-persist-options.properties.storage.description':
          '非制御の位置情報の持続性に使用される、ブラウザのストレージのライフサイクル。',
        'dock-placement.properties.edge.description': 'ドックの境界線の端に位置しています。',
        'dock-placement.properties.position.description':
          '現在のエッジ上の規格化された位置は、0から1の範囲です。',
        'dock-state.properties.placement.description': '現在の停車位置、および沿線の位置。',
        'dock-state.properties.orientation.description':
          '選択されたエッジに沿った、ドックの方向です。',
        'dock-state.properties.dragging.description': 'ドラッグしているかどうか。',
        'dock-state.properties.locked.description': 'ドッキングバーの位置をロックするかどうか。',
        'dock-state.properties.pinned.description': '視界に固定されるかどうか。',
        'dock-state.properties.set-locked.description': '移動ロック状態の変更を要求します。',
        'dock-state.properties.set-pinned.description':
          '固定またはキャッチフレーズの削除を要求します。',
        'dock-state.properties.set-placement.description': '停靠辺と位置の変更を要求します。',
        'dock-root-props.properties.placement.description': '制御されたエッジポジション。',
        'dock-root-props.properties.default-placement.description':
          '制御された位置が初期状態を決定します。  \n永続化された値がない場合の初期位置です。',
        'dock-root-props.properties.persist.description':
          '制御モード下では、持久性の処理は外部の状態管理側が行います。  \nブラウザを通じて保存されたデータは、リフレッシュ後に制御されていない状態で保持されます。',
        'dock-root-props.properties.children.description':
          '内容や、停止状態、および操作に関するレンダリング関数です。',
        'dock-root-props.properties.on-placement-change.description':
          '指標やキーボードのインタラクションが位置の変更を呼び出す場合。',
        'dock-root-props.properties.allowed-edges.description':
          '位置決定や再位置決定に使用できるエッジです。',
        'dock-root-props.properties.snap-divisions.description':
          '各端辺上の等分された吸附区間の数；falseは連続的な自由位置決めを表します。',
        'dock-root-props.properties.disabled.description':
          'ドラッグ禁止、およびキーボードによる再位置付けを制限します。',
        'dock-root-props.properties.locked.description':
          '指標やキーボードの動きを阻止し、位置決めモードを変更しない。',
        'dock-root-props.properties.default-locked.description':
          '非制御モード下での初期の移動ロック状態。',
        'dock-root-props.properties.on-locked-change.description':
          '移動ロック状態が変わったときに呼び出されます。',
        'dock-root-props.properties.pinned.description':
          '現在のドックフレームを視界内に固定し、揺れがないようにします。ロックされていなかったり、無効にされていなかったりする場合でも、動かすことができます。',
        'dock-root-props.properties.default-pinned.description':
          '非制御モード下の初期の固定位置状態。',
        'dock-root-props.properties.on-pinned-change.description':
          '視点の固定状態が変わったときに呼び出されます。',
        'dock-handle-props.properties.position.description':
          'モバイルハンドルが Dock.Root 内での論理的な位置。',
      },
    },
    dropdown: {
      api: {
        'dropdown-props.properties.trigger.description':
          '指標のアクティベーション方法：2つのモードともに、キーボードやタッチパッドでのアクティベーションがサポートされています。',
        'dropdown-props.properties.open.description': '制御された表示状態。',
        'dropdown-props.properties.default-open.description': 'openされていない時の初期表示状態。',
        'dropdown-props.properties.on-open-change.description':
          'コンポーネントの開閉を要求する際に呼び出されます。',
        'dropdown-props.properties.disabled.description':
          '有効にすると、互いの操作が禁止されます。',
        'dropdown-trigger-props.properties.render.description':
          'カスタムボタンのレンダリングに、提供されているすべての属性とrefを渡します。',
        'dropdown-content-props.properties.placement.description':
          '最初の選択肢は物理的な位置です。視界の端で反転やオフセットを行います。',
        'dropdown-content-props.properties.offset.description':
          'トリガーとフルーム間のピクセル間隔。',
        'dropdown-item-props.properties.checked.description':
          'チェックが付けられた場合、エントリはメニューテーマに変わります。',
        'dropdown-item-props.properties.on-select.description':
          'イベントのデフォルトの動作を阻止することで、メニューが開いたままになることができます。',
      },
    },
    input: {
      api: {
        'input-props.description': '無スタイルのInputプリミティブが露わにしている生の入力属性。',
      },
    },
    textarea: {
      api: {
        'textarea-props.description':
          '無スタイルのTextareaプリミティブが露わにしている、生のテキスト領域の属性です。',
      },
    },
    layout: {
      api: {
        'layout-props.properties.children.description':
          '文書の順序に従ってレンダリングされる構造領域。',
        'layout-props.properties.direction.description': '直接子領域の配列方向。',
        'layout-lane-props.properties.children.description':
          'この空間の区分内にある構造のサブコンテンツです。',
        'layout-lane-props.properties.direction.description': '直接なレーンの内容の配列方向。',
        'layout-sidebar-display-state.description':
          'サイドバーの展開、アイコンバーと完全に隠すという、3つの独立した状態があります。',
        'layout-sidebar-state.properties.state.description': '現在の解析結果による表示状態です。',
        'layout-sidebar-state.properties.set-state.description':
          '表示状態を変更するよう要求します。',
        'layout-sidebar-state.properties.collapsed.description':
          'サイドバーが現在、折りたたまれているかどうか。',
        'layout-sidebar-provider-props.description':
          '単一のサイドバーの共有状態と外部のトリガー領域。プロバイダーの状態は、内部サイドバーの状態属性よりも優先されます。',
        'layout-sidebar-provider-props.properties.id.description':
          'このプロバイダが管理する、単一のサイドバーのIDです。省略された場合は自動的に生成されます。',
        'layout-sidebar-provider-props.properties.state.description':
          'サイドバーとトリガーが共有する制御された表示状態。',
        'layout-sidebar-provider-props.properties.default-state.description':
          '初期の非制御表示状態。',
        'layout-sidebar-provider-props.properties.on-state-change.description':
          'トリガーやドラッグ＆ドレッサー、または反応性の動作が状態の変更を要求する際に呼び出されます。',
        'layout-sidebar-provider-props.properties.children.description':
          'このセクション内のサイドバー、および内部または外部のトリガー。',
        'layout-sidebar-props.properties.state.description': '制御された表示状態。',
        'layout-sidebar-props.properties.default-state.description': '初期の非制御表示状態。',
        'layout-sidebar-props.properties.on-state-change.description':
          '独立なサイドバーの状態変更時に呼び出される場合、共有領域内の状態制御はSidebarProviderに配置されるべきです。',
        'layout-sidebar-props.properties.children.description':
          'サイドバーの内容や、現在の状態に応じて呼び出されるレンダリング関数です。',
        'layout-sidebar-trigger-props.properties.action.description':
          'サイドバーや外側の SidebarProvider と共有される操作。',
        'layout-sidebar-trigger-props.properties.render.description':
          'カスタムトリガーでは、提供される属性や参照を転送する必要があります。',
        'layout-content-props.properties.as.description':
          'ページの主要なエリアや、埋め込みされるコンテンツのエリアで使用されるセマンティック要素です。',
      },
    },
    menu: {
      api: {
        'menu-content-props.properties.align-offset.description':
          '画面内に収める前の交差軸の調整量（ピクセル）。正の値で右または下に移動します。',
        'menu-checkbox-item-props.properties.checked.description':
          '制御されたチェック状態で、一部の項目を選択することができます。',
        'menu-checkbox-item-props.properties.default-checked.description':
          '非制御モード下での初期のチェック状態。',
        'menu-checkbox-item-props.properties.on-checked-change.description':
          'ユーザーが切り替えやチェックを選択したときに呼び出されます。',
        'menu-checkbox-item-props.properties.on-select.description':
          'event.preventDefault()を使用して選択をキャンセルします。',
        'menu-checkbox-item-props.properties.close-on-select.description':
          '操作のデフォルト値はtrueです。チェックボックスや単選リストのデフォルト値はfalseです。',
        'menu-checkbox-item-props.properties.text-value.description':
          '内容豊かな検索タグ。UIでは、ショートカットキーの表示は除外されます。',
        'menu-content-props.properties.placement.description':
          '優先選択されるエリアの位置です。自動的に反転やオフセットが行われ、視界内に保持されます。',
        'menu-content-props.properties.offset.description':
          'アンカーポイントとエンパーリングの間の距離、単位はピクセルです。',
        'menu-item-props.properties.on-select.description':
          'event.preventDefault()を使用して選択をキャンセルします。',
        'menu-item-props.properties.close-on-select.description':
          '操作のデフォルト値はtrueです。チェックボックスや単選リストのデフォルト値はfalseです。',
        'menu-item-props.properties.text-value.description':
          '内容豊かな検索タグ。UIでは、ショートカットキーの表示は除外されます。',
        'menu-props.properties.open.description': '制御モード下でのメニューの表示状態。',
        'menu-props.properties.default-open.description': '非制御モード下での初期表示状態。',
        'menu-props.properties.on-open-change.description':
          'メニューの表示状態が変わったときに呼び出されます。',
        'menu-props.properties.disabled.description': 'メニューの開閉操作を禁止します。',
        'menu-radio-group-props.properties.value.description':
          '制御されたメニューバーオプションの値。',
        'menu-radio-group-props.properties.default-value.description':
          '初期に選択されたメニューのオプション値。',
        'menu-radio-group-props.properties.on-value-change.description':
          '新しいメニューバーオプションを選択したときに、その値を返します。',
        'menu-radio-item-props.properties.value.description': '単選ラジオボックス内の唯一の値。',
        'menu-radio-item-props.properties.on-select.description':
          'event.preventDefault()を使用して選択をキャンセルします。',
        'menu-radio-item-props.properties.close-on-select.description':
          '操作のデフォルト値はtrueです。チェックボックスや単選リストのデフォルト値はfalseです。',
        'menu-radio-item-props.properties.text-value.description':
          '内容豊かな検索タグ。UIでは、ショートカットキーの表示は除外されます。',
        'menu-submenu-props.properties.open.description': '制御モード下でのメニューの表示状態。',
        'menu-submenu-props.properties.default-open.description':
          '非制御モード下での初期表示状態。',
        'menu-submenu-props.properties.on-open-change.description':
          'メニューの表示状態が変わったときに呼び出されます。',
        'menu-submenu-props.properties.disabled.description': 'メニューの開閉操作を禁止します。',
        'menu-trigger-props.properties.render.description':
          'カスタムトリガーには、フォワードボタンの属性と引用符が必要です。',
      },
    },
    menubar: {
      api: {
        'menubar-content-props.properties.align-offset.description':
          '画面内に収める前の交差軸の調整量（ピクセル）。正の値で右または下に移動します。',
        'menubar-content-props.properties.placement.description':
          '優先選択されるエリアの位置です。自動的に反転やオフセットが行われ、視界内に保持されます。',
        'menubar-content-props.properties.offset.description':
          'アンカーポイントとエンパーリングの間の距離、単位はピクセルです。',
        'menubar-menu-props.properties.value.description':
          'メニューバーで、そのトップレベルのメニューを選択します。',
        'menubar-menu-props.properties.disabled.description': 'メニューの開閉操作を禁止します。',
        'menubar-props.properties.value.description':
          '開いているトップメニューの値；nullの場合は、すべてのメニューを閉じます。',
        'menubar-props.properties.default-value.description':
          '初期に表示されるトップメニューです。null の場合は、すべての項目が閉じていることを意味します。',
        'menubar-props.properties.on-value-change.description':
          '新しく開設されたメニューの情報を報告します。すべてのメニューを閉じた場合は、nullを返します。',
        'menubar-trigger-props.properties.render.description':
          'カスタムトリガーには、フォワードボタンの属性と引用符が必要です。',
      },
    },
    'navigation-menu': {
      api: {
        'navigation-menu-props.properties.orientation.description':
          '方向キーを使ってナビゲーションを行う際の方向です。',
        'navigation-menu-props.properties.value.description': '制御されたアクティブなエントリ値。',
        'navigation-menu-props.properties.default-value.description':
          '非制御モードで最初にアクティブになるエントリの値。',
        'navigation-menu-props.properties.on-value-change.description':
          'リンクが有効になる際に呼び出されます。',
        'navigation-menu-root-props.properties.orientation.description':
          '方向キーを使ってナビゲーションを行う際の方向です。',
        'navigation-menu-root-props.properties.value.description':
          '制御されたアクティブなエントリ値。',
        'navigation-menu-root-props.properties.default-value.description':
          '非制御モードで最初にアクティブになるエントリの値。',
        'navigation-menu-root-props.properties.on-value-change.description':
          'リンクが有効になる際に呼び出されます。',
        'navigation-menu-group-props.description':
          'リスト内に配置し、aria-labelledby属性を使ってGroupLabelのIDを参照します。',
        'navigation-menu-group-label-props.description':
          '非インタラクティブなグループのタイトルには、標準のdiv属性とrefが使用されます。',
        'navigation-menu-item-props.properties.value.description':
          'このエントリの安定した値を、根ノードのアクティブ状態と調整するために使用されます。',
        'navigation-menu-item-props.properties.disabled.description':
          'このエントリのリンクをアクティブ化したり、トリガーを展開することを阻止します。',
        'navigation-menu-item-props.properties.expanded.description':
          'このエントリの、嵌套されている内容の制御された展開状態。',
        'navigation-menu-item-props.properties.default-expanded.description':
          '非制御モードでの初期展開状態。',
        'navigation-menu-item-props.properties.on-expanded-change.description':
          '嵌套内容が展開または収納されるときに呼び出されます。',
        'navigation-menu-link-props.properties.render.description':
          'カスタムリンクのレンダリングを行い、提供されているすべての属性とrefを転送します。',
        'navigation-menu-trigger-props.properties.render.description':
          'カスタムボタンのレンダリングに、提供されているすべての属性とrefを渡します。',
      },
    },
    pagination: {
      api: {
        'pagination-state.properties.page.description': '現在のページ番号は、1から始まります。',
        'pagination-state.properties.page-size.description': '現在の各ページでの項目数。',
        'pagination-state.properties.page-count.description': '利用可能な総ページ数。',
        'pagination-state.properties.total.description': 'すべてのページにおけるエントリの総数。',
        'pagination-state.properties.range.description':
          '現在の最初と最後のエントリの番号です。データがない場合は[0, 0]となります。',
        'pagination-state.properties.items.description':
          '表示順序に従って並べられたページ番号と省略マーク。',
        'pagination-state.properties.disabled.description':
          '有効にすると、互いの操作が禁止されます。',
        'pagination-state.properties.set-page.description':
          '指定されたページ番号にジャンプしてください。1から始めます。',
        'pagination-state.properties.set-page-size.description':
          '変更通知の中で、各ページの行数を変更し、最初のページに戻ります。',
        'pagination-props.properties.total.description': 'すべてのページにおけるエントリの総数。',
        'pagination-props.properties.page.description': '制御されたページ番号、1から始まります。',
        'pagination-props.properties.default-page.description':
          '初期ページ番号は、1から始まります。',
        'pagination-props.properties.page-size.description': '制御された各ページの行数。',
        'pagination-props.properties.default-page-size.description':
          '初期の各ページに表示される項目の数。',
        'pagination-props.properties.on-change.description':
          '同時に、報告を要求するページの番号や、各ページに表示される項目の数も報告してください。',
        'pagination-props.properties.disabled.description':
          '有効にすると、互いの操作が禁止されます。',
        'pagination-props.properties.children.description':
          'ページングコントロール、または現在の状態を表示する関数です。',
        'pagination-item-props.properties.page.description':
          'この操作でジャンプしようとする目標のページ番号です。',
        'pagination-item-props.properties.current.description':
          '数字の項目は現在のページを表しています。前のページ/次のページへのジャンプは、現在のページを意味しません。',
      },
    },
    popover: {
      api: {
        'popover-content-props.properties.align-offset.description':
          '画面内に収める前の交差軸の調整量（ピクセル）。正の値で右または下に移動します。',
        'popover-props.properties.open.description': '制御された表示状態。',
        'popover-props.properties.default-open.description': 'openされていない時の初期表示状態。',
        'popover-props.properties.on-open-change.description':
          'コンポーネントの開閉を要求する際に呼び出されます。',
        'popover-props.properties.trigger.description':
          '指標のアクティベーション方法：2つのモードともに、キーボードやタッチパッドでの操作が可能です。',
        'popover-props.properties.disabled.description': '有効にすると、互いの操作が禁止されます。',
        'popover-props.properties.anchor.description':
          'フルームは、トリガーバナーや完全なルートコントロールに比べて、より適切な位置に配置されます。',
        'popover-props.properties.auto-focus.description':
          '展開するときは、焦点をフルボタンの上に移動します。falseに設定すると、編集可能な入力フィーオレンスが保持されます。',
        'popover-props.properties.restore-focus-on-close.description':
          'プログラムが終了した後、焦点はトリガーに戻ります。Escapeは常に焦点に戻ります。',
        'popover-trigger-props.properties.render.description':
          '転送用のボタンを提供し、そこには生の属性とrefが表示されます。',
        'popover-content-props.properties.placement.description':
          '論理的な開始/終了の合わせ方は、トリガーの文字の向きに従います。',
        'popover-content-props.properties.offset.description':
          'トリガーとパネルとの間隔、単位はピクセルです。',
      },
    },
    radio: {
      api: {
        'radio-group-props.properties.value.description': '制御された選択値。',
        'radio-group-props.properties.default-value.description': '非制御モードでの初期選択値。',
        'radio-group-props.properties.on-value-change.description':
          '選択された値が変わったときに呼び出されます。',
        'radio-group-props.properties.name.description':
          'グループに転送する際の、共有された生の名前をラジオ入力に指定します。',
        'radio-group-props.properties.disabled.description':
          'すべてのラジオチェックコントロールをグループで無効にします。',
        'radio-group-props.properties.orientation.description': 'グループのレイアウトの向き。',
        'radio-group-props.properties.children.description':
          '共有グループで選択された値の単一オプション。',
      },
    },
    select: {
      api: {
        'select-content-props.properties.align-offset.description':
          '画面内に収める前の交差軸の調整量（ピクセル）。正の値で右または下に移動します。',
        'select-props.properties.typeahead-on-trigger.description':
          '単一選択ではリストを閉じたまま、トリガー上でラベルの先頭を入力して選択できます。',
        'select-option-props.properties.text-value.description':
          'アイコンなどを含む項目の検索文字列です。既定ではラベルの文字を使います。',
        'select-content-props.properties.align-item-with-trigger.description':
          '矢印キーで開くと選択中の項目にフォーカスします。上下に開く際に余白があればトリガーと中央を揃えます。',
        'select-state.properties.multiple.description': '単選値と複選値の配列を区別する。',
        'select-state.properties.value.description':
          '現在選択されている値。単選リストの場合、空のままになることもあります。',
        'select-props.properties.children.description': 'このセレクターのトリガーとオプション。',
        'select-props.properties.id.description':
          'インタラクティブトリガーの識別子に適用されます。',
        'select-props.properties.value.description': 'オプションに合致する制御値。',
        'select-props.properties.default-value.description': '非制御モードでの初期選択値。',
        'select-props.properties.on-value-change.description':
          '新しいオプションを選択したときに、その値を返します。',
        'select-props.properties.open.description': '制御された表示状態。',
        'select-props.properties.default-open.description': 'openされていない時の初期表示状態。',
        'select-props.properties.on-open-change.description':
          'コンポーネントの開閉を要求する際に呼び出されます。',
        'select-props.properties.disabled.description': '有効にすると、互いの操作が禁止されます。',
        'select-props.properties.read-only.description':
          'フォーカス機能を保持しつつ、リストの開きや選択の変更を防ぎます。',
        'select-props.properties.name.description':
          'フォームのフィールド名。同じフィールド名で複数の値を送信する場合です。',
        'select-multiple-props.properties.value.description':
          '制御された選択値。空の配列は、何も選択されていないことを意味します。',
        'select-multiple-props.properties.default-value.description': '初期選択値。',
        'select-multiple-props.properties.on-value-change.description':
          'オプションを選択するか、選択されている値を解除するときに呼び出されます。',
        'select-multiple-props.properties.id.description':
          'インタラクティブトリガーの識別子に適用されます。',
        'select-multiple-props.properties.children.description':
          'このセレクターのトリガーとオプション。',
        'select-multiple-props.properties.disabled.description':
          '有効にすると、互いの操作が禁止されます。',
        'select-multiple-props.properties.name.description':
          'フォームのフィールド名。同じフィールド名で複数の値を送信する場合です。',
        'select-multiple-props.properties.read-only.description':
          'フォーカス機能を保持しつつ、リストの開きや選択の変更を防ぎます。',
        'select-multiple-props.properties.open.description': '制御された表示状態。',
        'select-multiple-props.properties.default-open.description':
          'openされていない時の初期表示状態。',
        'select-multiple-props.properties.on-open-change.description':
          'コンポーネントの開閉を要求する際に呼び出されます。',
        'select-remove-props.properties.value.description':
          '削除する対象の値を選択し、削除後はフォーカストリガーを使用します。',
        'select-content-props.properties.placement.description':
          '優先展開する方向；スペースが不足の場合は自動的に反転し、視界内に収まります。',
        'select-content-props.properties.offset.description':
          'トリガーとフルーム間のピクセル間隔。',
        'select-option-props.properties.value.description': 'このオプションの唯一の識別子です。',
        'select-option-props.properties.disabled.description':
          'この項目を選択することを禁止します。キーボードでのナビゲーション時には、この項目はスキップされます。',
      },
    },
    switch: {
      api: {
        'switch-props.properties.on-checked-change.description':
          '選択状態が変わったときに呼び出されます。',
      },
    },
    tabs: {
      api: {
        'tabs-props.properties.children.description':
          'タグコントロールおよびそれに関連するパネル。',
        'tabs-props.properties.value.description': '制御されたアクティブなタブページの値。',
        'tabs-props.properties.default-value.description':
          '非制御モードで初期にアクティブになったタブの値。',
        'tabs-props.properties.on-value-change.description':
          'タブページがアクティブになると、呼び出されます。',
        'tab-props.properties.value.description': 'このタブレットを、そのパネルと関連付ける値。',
        'tab-panel-props.properties.value.description': 'このパネルのタブの値を制御します。',
      },
    },
    toast: {
      api: {
        'toast-props.properties.timer-key.description':
          'キーを変更すると通知を再マウントせずに自動終了のタイマーをリセットします。',
        'toast-root-props.properties.timer-key.description':
          'キーを変更すると通知を再マウントせずに自動終了のタイマーをリセットします。',
        'toast-provider-props.properties.children.description':
          'このプロセッサの通知や表示領域を共有します。',
        'toast-provider-props.properties.hotkey.description':
          'メッセージウィンドウに焦点を当てるためのキーボードショートカット。',
        'toast-props.properties.open.description': '制御された表示状態。',
        'toast-props.properties.default-open.description': 'openされていない時の初期表示状態。',
        'toast-props.properties.on-open-change.description':
          'コンポーネントの開閉を要求する際に呼び出されます。',
        'toast-props.properties.duration.description':
          '自動閉じるための遅延時間。単位はミリ秒です。0を使用すると、メッセージが開いたままになります。',
        'toast-props.properties.priority.description': '放送の優先度。',
        'toast-root-props.properties.open.description': '制御された表示状態。',
        'toast-root-props.properties.default-open.description':
          'openされていない時の初期表示状態。',
        'toast-root-props.properties.on-open-change.description':
          'コンポーネントの開閉を要求する際に呼び出されます。',
        'toast-root-props.properties.duration.description':
          '自動閉じるための遅延時間。単位はミリ秒です。0を使用すると、メッセージが開いたままになります。',
        'toast-root-props.properties.priority.description': '放送の優先度。',
        'toast-action-props.properties.render.description':
          'カスタムボタンのレンダリングを行い、提供される属性とrefを渡します。',
        'toast-close-props.properties.render.description':
          'カスタムボタンのレンダリングを行い、提供される属性とrefを渡します。',
        'toast-viewport-props.properties.portal.description':
          'メッセージのウィンドウを document.body にマウントし、位置と方向のテーマを継承します。',
      },
    },
    tooltip: {
      api: {
        'tooltip-content-props.properties.align-offset.description':
          '画面内に収める前の交差軸の調整量（ピクセル）。正の値で右または下に移動します。',
        'tooltip-props.properties.anchor-ref.description':
          '制御されたヒントでは、既存の要素を外部のアンカーポイントとして使用することができます。ユーザーは、ハイライトやフォーカス処理を操作できます。',
        'tooltip-props.properties.open.description': '制御された表示状態。',
        'tooltip-props.properties.default-open.description': 'openされていない時の初期表示状態。',
        'tooltip-props.properties.on-open-change.description':
          'コンポーネントの開閉を要求する際に呼び出されます。',
        'tooltip-props.properties.disabled.description': '有効にすると、互いの操作が禁止されます。',
        'tooltip-props.properties.open-delay.description':
          'ホバリングの遅延時間はミリ秒単位です。キーボードのフォーカスは即座に実行されます。',
        'tooltip-props.properties.close-on-click.description':
          'アクティブ時にオフにします。falseに設定すると、ハイライトされた状態やキーボードが焦点を当てた状態で、動的なフィードバックが保持されます。',
        'tooltip-props.properties.smooth-transition.description':
          'このオプションを有効にする際に、ポップアップメッセージ間でスムーズに切り替えられます。通常のポップアップメッセージは、自身の遅延やフェードアウの効果を保持します。',
        'tooltip-trigger-props.properties.render.description':
          '提供されているすべての属性とrefを、ネイティブボタンに転送します。',
        'tooltip-content-props.properties.anchor-ref.description':
          '指定可能な位置情報の要素があります。ハイライト表示、フォーカス表示、およびアンビリッチ機能は、引き続きトリガーボタンによって処理されます。',
        'tooltip-content-props.properties.placement.description':
          'テキストの提示における優先の方向と配置方法。',
        'tooltip-content-props.properties.offset.description':
          'トリガーとフルーム間のピクセル間隔。',
      },
    },
  } satisfies ApiDescriptionResources,
};
