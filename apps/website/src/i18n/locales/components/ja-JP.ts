import type { ApiDescriptionResources } from '../../api-description-resources';

export const messages = {
  components: {
    kbd: {
      api: {
        'kbd-props.properties.size.description': 'キーのサイズ。',
        'kbd-group-props.properties.size.description': 'ショートカット内のキーの既定サイズ。',
      },
    },
    accordion: {
      api: {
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
        'accordion-props.properties.size.description': 'すべてのエントリが共有する視覚的的密度。',
        'accordion-props.properties.variant.description': 'テーマ契約の表面スタイル。',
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
        'accordion-root-props.properties.size.description':
          'すべてのエントリが共有する視覚的的密度。',
        'accordion-root-props.properties.variant.description': 'テーマ契約の表面スタイル。',
        'accordion-item-props.properties.value.description':
          'このエントリをルートノードと調整するために使用される安定した値です。',
        'accordion-item-props.properties.disabled.description':
          'このエントリの切り替えを阻止し、方向キーを使ってナビゲーションする際に、このエントリをスキップしてください。',
        'accordion-trigger-props.properties.children.description':
          '目に見えるタイトルと、それを引き起こす内容。',
        'accordion-trigger-props.properties.icon.description':
          'デフォルトのVirgoアレイドナーインジケーターを表示します。',
        'accordion-trigger-props.properties.render.description':
          'カスタムボタンのレンダリングに、提供されているすべての属性とrefを渡します。',
      },
    },
    alert: {
      api: {
        'alert-props.properties.intent.description': '意味のある状態のスタイル。',
        'alert-props.properties.variant.description': '表面のスタイル。',
        'alert-props.properties.icon.description':
          'Alert.Iconのレンダリング状態アイコンをカバーします。falseを使用してアイコンを隠します。',
        'alert-root-props.properties.intent.description': '意味のある状態のスタイル。',
        'alert-root-props.properties.variant.description': '表面のスタイル。',
        'alert-root-props.properties.icon.description':
          'Alert.Iconのレンダリング状態アイコンをカバーします。falseを使用してアイコンを隠します。',
        'alert-close-props.properties.on-click.description':
          '通知先方へ：Alert.Closeは自動的にアラートを削除しません。',
      },
    },
    avatar: {
      api: {
        'avatar-props.properties.src.description': '身分を示す画像の出典。',
        'avatar-props.properties.alt.description':
          '画像のアバターテキストのアクセシビリティ。画像の装飾には空文字列を使用します。',
        'avatar-props.properties.fallback.description':
          '画像が提供されていない、または読み取り時にエラーが発生した場合に表示される内容はありません。',
        'avatar-props.properties.size.description': 'アバターのサイズ。',
        'avatar-props.properties.shape.description': 'アバターの輪郭。',
        'avatar-props.properties.loading.description': '生の画像の読み込み動作。',
      },
    },
    badge: {
      api: {
        'badge-props.properties.count.description': '数字や短いテキストの内容です。',
        'badge-props.properties.max.description': '表示される数字の上限の数。',
        'badge-props.properties.show-zero.description': '数値がゼロの場合でも、表示され続けます。',
        'badge-props.properties.dot.description':
          '表示状態のマークを表示し、カウント内容を代替します。',
        'badge-props.properties.animation.description':
          '丸型アニメーション。デフォルトでは静的な状態です。Breathe機能を有効にすると、呼吸効果が表示されます。カウント数はアニメーションには反映されず、システムが動的効果を減少させる機能を有効にすると、カウント数の計算は自動的に停止します。',
        'badge-props.properties.intent.description': '意味のある色。',
        'badge-props.properties.children.description':
          '選択可能なホスト要素。子要素がない場合、Badgeは行内でレンダリングされます。',
      },
    },
    breadcrumb: {
      api: {
        'breadcrumb-props.properties.class-name.description':
          'ブレッドナビゲーションに適用されるカスタムクラス。',
        'breadcrumb-props.properties.children.description':
          'パス順に並べられたブレッドエントリの表示。',
        'breadcrumb-props.properties.separator.description': 'エントリ間の装飾内容。',
        'breadcrumb-item-props.properties.children.description':
          'エントリーデータが表示されます。これには、動的なReactNodeの値も含まれます。',
        'breadcrumb-item-props.properties.icon.description':
          'エントリ内容の前に表示される、選択可能の装飾アイコンです。',
        'breadcrumb-item-props.properties.class-name.description':
          'リンクや現在のページの要素に適用されるカスタムクラスです。',
        'breadcrumb-item-props.properties.render.description':
          'ルーティング適応関数では、属性、内容、およびrefをネイティブリンクに転送する必要があります。',
        'breadcrumb-item-props.properties.href.description': '生のリンクターゲット。',
      },
    },
    button: {
      api: {
        'text-button-props.properties.children.description': '操作可能なテキストラベル。',
        'text-button-props.properties.icon-only.description':
          'デフォルトのテキストボタンのレイアウトを保持します。',
        'text-button-props.properties.shape.description':
          'テキストボタンは、純粋なアイコンの形態ではサポートされていません。',
        'text-button-props.properties.leading-icon.description': 'タグの前の装飾内容。',
        'text-button-props.properties.trailing-icon.description': 'タグの後の装飾内容。',
        'text-button-props.properties.variant.description': 'ボタンの視覚的スタイル。',
        'text-button-props.properties.size.description': 'ボタンの視覚的なサイズ。',
        'icon-only-button-props.properties.icon-only.description':
          'レンダリングはコンパクトなコントロールであり、子コンテンツは操作アイコンです。',
        'icon-only-button-props.properties.aria-label.description':
          '操作には目に見えるテキストタグがないため、アクセシビリティに配慮した名称を提供する必要があります。',
        'icon-only-button-props.properties.children.description':
          'ボタンに表示される唯一のコンテンツであるアイコン。',
        'icon-only-button-props.properties.shape.description': '純粋なアイコンボタンの形状です。',
        'icon-only-button-props.properties.leading-icon.description':
          '純粋のアイコンモードでは、後方のアイコンはサポートされていません。',
        'icon-only-button-props.properties.trailing-icon.description':
          '純粋のアイコンモードでは、後方のアイコンはサポートされていません。',
        'icon-only-button-props.properties.variant.description': 'ボタンの視覚的スタイル。',
        'icon-only-button-props.properties.size.description': 'ボタンの視覚的なサイズ。',
        'button-props.description':
          '純粋なアイコンボタンには必ずaria-labelを指定し、形状も設定可能です。テキスト入力のボタンにはleadingIconとtrailingIconを設定できます。',
        'button-props.properties.children.description':
          '操作可能なテキストラベル。  \nボタンに表示される唯一のアイコン。',
        'button-props.properties.icon-only.description':
          'デフォルトのテキストボタンのレイアウトを保持します。  \n操作アイコンのみを含む、コンパクトなコントロールを表示します。',
        'button-props.properties.shape.description':
          'テキストボタンは、アイコンボタンの幾何学的形状を使用していません。  \nアイコンボタンの幾何学的形状のみを使用しています。',
        'button-props.properties.leading-icon.description': 'タグの前にある装飾内容。',
        'button-props.properties.trailing-icon.description': 'タグ後の装飾内容。',
        'button-props.properties.variant.description': 'ボタンの視覚的スタイル。',
        'button-props.properties.size.description': 'ボタンの視覚的なサイズ。',
        'button-props.properties.aria-label.description':
          '現在の要素のアクセス可能な名称です。  \n操作に目立つテキストがない場合は、必ずアクセス可能な名称を指定する必要があります。',
        'button-group-props.description':
          '組み合わせに関する独立した操作は行わず、共通の選択値は管理されません。',
        'button-group-props.properties.variant.description':
          'ボタンは、間隔を保ちながら、隣接するエッジに接続されます。接続モードでは、直接のButtonサブ要素が使用されます。',
        'button-group-props.properties.size.description':
          'グループ内のボタンの共通のサイズ。ボタンに明示的に指定されたサイズが優先されます。',
        'button-group-props.properties.layout.description':
          'Customを使用すると、既存のレイアウトスタイルを完全に保持できます。',
        'button-group-props.properties.orientation.description': 'コントロールの配置方向。',
        'button-group-props.properties.align.description': '主軸の合わせ方。',
        'button-group-props.properties.gap.description':
          'コントロール間のスペースを決定するためのトークンです。',
        'button-group-props.properties.render.description':
          'Surfaceやその他のdivコンポーネントを使用して根本ノードを再利用する場合、DOMのサイズは増加しません。',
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
        'calendar-props.properties.size.description': '視覚的密度。',
        'calendar-props.properties.fullscreen.description':
          '容器に広がるように配置され、広々とした日付のセルや年/月の切り替え機能が提供されています。',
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
    card: {
      api: {
        'card-props.properties.variant.description':
          '既存の Surface トークンにマッピングされた構造スタイル。',
        'card-props.properties.size.description': '内部のスペース比率。',
        'card-root-props.properties.variant.description':
          '既存の Surface トークンにマッピングされた構造スタイル。',
        'card-root-props.properties.size.description': '内部のスペース比率。',
        'card-title-props.properties.as.description':
          'タイトルの階層は利用者が選択します。デフォルトでは中性のdivが使用されます。',
      },
    },
    carousel: {
      api: {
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
        'carousel-props.properties.size.description':
          'ナビゲーション、インジケーター、および再生コントロール要素のサイズ。',
        'carousel-props.properties.motion.description':
          'ページの遷移方法；動的効果を減らす際にはアニメーションを無効にします。',
        'carousel-props.properties.arrows.description':
          '円形の「前ページ/次ページ」ボタンは、デフォルトでは隠されています。また、ポップアップ状態やフォーカスがある時に表示されるように設定することもできます。または、常に表示されるようにすることも可能です。',
        'carousel-props.properties.stack-below.description':
          '視点の幅がそのピクセル値以下の場合、すべてのページを重ねて表示します。',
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
        'carousel-indicators-props.properties.variant.description':
          '直接にナビゲートできる円形のマークや、段階的な進捗バーです。',
        'carousel-indicators-props.properties.placement.description':
          'インジケーターを、通常の文書の流れの中に、またはウィンドウ内の下部に配置してください。',
        'carousel-indicators-props.properties.get-slide-label.description':
          '0から始まるページ番号に基づいて、ナビゲーションボタンのアクセシビリティに配慮した名称を提供します。',
      },
    },
    checkbox: {
      api: {
        'checkbox-props.properties.children.description':
          'チェックボックスの隣にある、選択可能な表示ラベル。',
        'checkbox-props.properties.class-name.description':
          'チェックボックスのルートタグに適用されるカスタムクラスです。',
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
        'collapsible-content-props.properties.motion.description':
          '過渡内容の自然な高さ。collapse機能を使用して、内容を折りたたんでおき、逆方向での過渡を可能にします。折りたたんだ内容は操作できません。',
        'collapsible-content-props.properties.keep-mounted.description':
          '保存されたコンテンツは、消費者がアニメーションを制作するために使用できます。このコンテンツはインタラクティブではなく、また、補助技術ツリーにも登録されません。',
        'collapsible-trigger-props.properties.indicator.description':
          'カスタムデコレーションのアイデンティティ；nullの場合はアイデンティティを隠す。',
        'collapsible-trigger-props.properties.render.description':
          'カスタムボタンのレンダリングに、提供されているすべての属性とrefを渡します。',
      },
    },
    'color-picker': {
      api: {
        'color-picker-panel-props.properties.align-offset.description':
          '画面内に収める前の交差軸の調整量（ピクセル）。正の値で右または下に移動します。',
        'color-picker-content-props.properties.align-offset.description':
          '画面内に収める前の交差軸の調整量（ピクセル）。正の値で右または下に移動します。',
        'color-picker-props.properties.size.description': '視覚的密度。',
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
        'color-picker-trigger-props.properties.variant.description':
          '内蔵されたコンパクトな色块、または固定幅の色点や色値トリガー。',
        'color-picker-trigger-props.properties.value-label.description':
          'カスタムタグ（例えば currentColor）を表示します。現在のHEX値に代わって使用されます。',
        'color-picker-trigger-props.properties.render.description':
          '転送用のボタンを提供し、そこには生の属性とrefが表示されます。',
        'color-picker-panel-props.properties.size.description':
          '内蔵パネルコントロールの視覚的密度。',
        'color-picker-panel-props.properties.variant.description':
          '内蔵されたシンプルなHEXパネル、または完全なHEX/RGBパネル。',
        'color-picker-panel-props.properties.alpha.description':
          '不透明度の表示に使用されるスライダーと、パーセントでの入力が可能です。',
        'color-picker-panel-props.properties.labels.description':
          '内蔵パネルコントロール要素のローカライズされた、アバンダンスな名称です。',
        'color-picker-panel-props.properties.placement.description':
          '論理的な開始/終了の合わせ方は、トリガーの文字の向きに従います。',
        'color-picker-panel-props.properties.offset.description':
          'トリガーとパネルとの間隔、単位はピクセルです。',
        'color-picker-area-props.properties.saturation-label.description':
          'キーボードを独立して使用できる、飽和度スライダーの名前です。',
        'color-picker-area-props.properties.brightness-label.description':
          '独立して使用できるキーボードの明るさスライダーの名前。',
        'color-picker-channel-field-props.properties.channel.description':
          '0から255までの整数で編集されたsRGBチャンネル。',
        'color-picker-content-props.properties.placement.description':
          '論理的な開始/終了の合わせ方は、トリガーの文字の向きに従います。',
        'color-picker-content-props.properties.offset.description':
          'トリガーとパネルとの間隔、単位はピクセルです。',
        'color-picker-hex-field-props.properties.letter-case.description':
          '文字の大文字・小文字の表示を保ち、提出されるテキストは規則正しい小文字形式でなければなりません。',
        'color-picker-hex-field-props.properties.include-alpha.description':
          'テキストに透明度のバイトが含まれているかどうか；オフ時のRGB編集では、透明度は保持されます。',
        'color-picker-swatch-props.properties.value.description':
          'このボタンが表すsRGB HEXカラーには、透明度が含まれます。',
        'color-picker-value-props.properties.letter-case.description':
          '文字の大文字/小文字を表示します。',
      },
    },
    combobox: {
      api: {
        'combobox-props.properties.size.description': '入力欄と候補項目の密度。',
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
        'combobox-group-props.properties.label.description':
          '分組のタイトルやアバンダントな名前が表示されます。',
        'combobox-option-props.properties.value.description':
          '唯一であり、空ではない選択された値。',
        'combobox-option-props.properties.text-value.description':
          '入力フィールドに入力するための、純粋なテキストデータです。',
        'combobox-option-props.properties.keywords.description': '追加の検索語句。',
        'combobox-option-props.properties.disabled.description':
          '見えますが、選択や強調はできません。',
        'combobox-input-props.properties.prefix.description':
          '入力欄の前にある、選択可能な装飾内容です。',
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
        'command-item-props.properties.icon.description': '装飾性のプレースホールアイコン。',
        'command-item-props.properties.shortcut.description':
          '表示用のキー提示のみで、ショートカットキーは登録されません。',
        'command-item-props.properties.value.description':
          '高亮表示および実行命令を識別するためのユニークな識別子です。',
        'command-item-props.properties.keywords.description': 'このコマンドの追加検索語句です。',
        'command-item-props.properties.disabled.description':
          '有効にすると、互いの操作が禁止されます。',
        'command-item-props.properties.text-value.description':
          '内容豊かな検索用のテキストタグです。',
        'command-item-props.properties.on-select.description':
          'ユーザーがキーボードやポインターを使ってそのコマンドを実行する際に呼び出されます。',
        'command-dialog-props.properties.class-name.description':
          'ダイアログボックス内のコマンドのルートノードに適用されるクラス名。',
        'command-dialog-props.properties.content-class-name.description':
          'ダイアログボックスのパネルのクラス名です。',
        'command-dialog-props.properties.overlay-class-name.description':
          'モダムシャドウのクラス名です。',
        'command-dialog-props.properties.aria-label.description':
          'コマンドダイアログボックスの利便性の高い名称です。',
        'command-dialog-props.properties.open.description': '制御された表示状態。',
        'command-dialog-props.properties.default-open.description':
          'openされていない時の初期表示状態。',
        'command-dialog-props.properties.on-open-change.description':
          'コンポーネントの開閉を要求する際に呼び出されます。',
        'command-dialog-props.properties.modal.description':
          '開く際に、ダイアログボックスの外部とのやり取りを防ぎます。',
        'command-dialog-props.properties.default-value.description':
          '初期に強調されたコマンドの値。',
        'command-dialog-props.properties.value.description': '制御された高輝度の命令値。',
        'command-dialog-props.properties.search.description':
          '制御された検索テキストは、ハイライトされたコマンドとは独立しています。',
        'command-dialog-props.properties.default-search.description':
          '非制御モードでの初期検索テキスト。',
        'command-dialog-props.properties.on-search-change.description':
          'ユーザーがテキストを編集・検索する際に呼び出されます。',
        'command-dialog-props.properties.on-value-change.description':
          '高亮表示の項目が変わったときに呼び出します。コマンドを実行するには、Item.onSelectを使用してください。',
        'command-dialog-props.properties.should-filter.description':
          '内蔵フィルタリングを無効にし、集合体とキーボードプロトコルを保持する。',
        'command-dialog-props.properties.filter.description':
          '検索テキストとキーワードが一致しているかどうを判断します。',
      },
    },
    'context-menu': {
      api: {
        'context-menu-content-props.properties.align-offset.description':
          '画面内に収める前の交差軸の調整量（ピクセル）。正の値で右または下に移動します。',
        'context-menu-props.description':
          'スタイル付きのコンテキストメニューで、メニューを操作する対象のオブジェクトに使用されます。',
        'context-menu-props.properties.size.description':
          'メニューの行の密度です。ネストされたメニューは、この設定を引き継ぎます。',
        'context-menu-props.properties.open.description': '制御モード下でのメニューの表示状態。',
        'context-menu-props.properties.default-open.description':
          '非制御モード下での初期表示状態。',
        'context-menu-props.properties.on-open-change.description':
          'メニューの表示状態が変わったときに呼び出されます。',
        'context-menu-props.properties.disabled.description': 'メニューの開閉操作を禁止します。',
        'context-menu-content-props.properties.placement.description':
          '優先選択されるエリアの位置です。自動的に反転やオフセットが行われ、視界内に保持されます。',
        'context-menu-content-props.properties.offset.description':
          'アンカーポイントとエンパーリングの間の距離、単位はピクセルです。',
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
        'cursor-follower-props.properties.placement.description':
          'ポインタの優先的な方向や配置方法について。',
        'cursor-follower-props.properties.offset.description': '指標間の距離、単位はピクセルです。',
        'cursor-follower-props.properties.offset-x.description':
          '水平アンカーポイントの調整量、単位はピクセルです。',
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
        'cursor-snapshot.properties.x.description': '指標の横軸の座標値。単位はCSSピクセルです。',
        'cursor-snapshot.properties.y.description': '指標の縦軸の値。単位はCSSピクセルです。',
        'cursor-snapshot.properties.active.description':
          '現在の作用域が、ポインタのフィードバックを引き継ぐかどうか。',
        'cursor-snapshot.properties.visible.description':
          '現在、カーソルのグラフィックが表示されているかどうか。',
        'cursor-snapshot.properties.pointer-type.description': '指標イベント報告のデバイスタイプ。',
        'cursor-snapshot.properties.buttons.description':
          '現在押しているポインターキーに対応する掩码です。',
        'cursor-provider-props.properties.size.description':
          'デフォルトのVirgoの外観：sm=16px、md=20px、lg=24px。カスタム外観の場合は、サイズを自由に設定できます。',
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
        'cursor-visual-props.properties.size.description':
          'サイズは sm が 16px、md が 20px、lg が 24px です。',
      },
    },
    'date-picker': {
      api: {
        'date-picker-content-props.properties.align-offset.description':
          '画面内に収める前の交差軸の調整量（ピクセル）。正の値で右または下に移動します。',
        'date-picker-props.properties.size.description': '視覚的密度。',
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
        'date-picker-range-props.properties.size.description': '視覚的密度。',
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
        'date-picker-content-props.properties.placement.description':
          '論理的な開始/終了の合わせ方は、トリガーの文字の向きに従います。',
        'date-picker-content-props.properties.offset.description':
          'トリガーとパネルとの間隔、単位はピクセルです。',
        'date-picker-input-props.properties.type.description':
          '生年月日の入力は、ブラウザの言語に従います。テキスト入力では、アプリケーションが自動的にYYYY-MM-DDの形式で日付を表示し、日付の有効性をチェックします。',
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
        'date-picker-range-input-props.properties.type.description':
          'テキスト入力では、アプリケーションが管理する日付の形式がサポートされています。生の日付入力は、ブラウザの言語に従います。',
        'date-picker-range-input-props.properties.edge.description':
          'この入力編集の区間の端末点です。',
        'date-picker-trigger-props.properties.render.description':
          '転送用のボタンを提供し、そこには生の属性とrefが表示されます。',
        'date-range.description':
          '開始日と終了日を含む期間です。端末が空の場合は、片側の日付条件、または現在選択中の期間を表します。',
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
        'dialog-trigger-props.properties.variant.description':
          'カスタムレンダリング時のVirgoボタンのスタイルは指定されていません。',
        'dialog-trigger-props.properties.size.description':
          'カスタムレンダリング時のVirgoボタンのサイズは指定されていません。',
        'dialog-trigger-props.properties.render.description':
          'カスタムボタンのレンダリングに、提供されているすべての属性とrefを渡します。',
        'dialog-portal-props.properties.children.description':
          '転送コンテナにマウントされるシャドウと内容。',
        'dialog-content-props.properties.size.description':
          'ダイアログボックスのウィンドウの幅と内部のスペース。',
        'dialog-content-props.properties.on-open-auto-focus.description':
          'デフォルトの動作を阻止するには、初期の焦点を自分で指定することができます。',
        'dialog-content-props.properties.on-close-auto-focus.description':
          'デフォルトの動作を阻止すると、フォーカスは自動的に回復できます。',
        'dialog-content-props.properties.on-escape-key-down.description':
          'デフォルトの動作を阻止することで、Escキーを押してもダイアログボックスが開いたままになる。',
        'dialog-content-props.properties.on-pointer-down-outside.description':
          'デフォルトの動作を阻止することで、外部からの操作を無視できます。',
        'dialog-close-props.properties.variant.description':
          'カスタムレンダリング時のVirgoボタンのスタイルは指定されていません。',
        'dialog-close-props.properties.size.description':
          'カスタムレンダリング時のVirgoボタンのサイズは指定されていません。',
        'dialog-close-props.properties.render.description':
          'カスタムボタンのレンダリングに、提供されているすべての属性とrefを渡します。',
      },
    },
    dock: {
      api: {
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
        'dock-root-props.properties.chrome-visibility.description':
          '外殻、移動用ハンドル、および内蔵のロック機能/固定機能の表示タイミング。',
        'dock-handle-props.properties.position.description':
          'モバイルハンドルが Dock.Root 内での論理的な位置。',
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
      },
    },
    drawer: {
      api: {
        'drawer-props.properties.open.description': '制御された表示状態。',
        'drawer-props.properties.default-open.description': 'openされていない時の初期表示状態。',
        'drawer-props.properties.on-open-change.description':
          'コンポーネントの開閉を要求する際に呼び出されます。',
        'drawer-props.properties.modal.description':
          '開く際に、ダイアログボックスの外部とのやり取りを防ぎます。',
        'drawer-root-props.properties.open.description': '制御された表示状態。',
        'drawer-root-props.properties.default-open.description':
          'openされていない時の初期表示状態。',
        'drawer-root-props.properties.on-open-change.description':
          'コンポーネントの開閉を要求する際に呼び出されます。',
        'drawer-root-props.properties.modal.description':
          '開く際に、ダイアログボックスの外部とのやり取りを防ぎます。',
        'drawer-trigger-props.properties.variant.description':
          'カスタムレンダリング時のVirgoボタンのスタイルは指定されていません。',
        'drawer-trigger-props.properties.size.description':
          'カスタムレンダリング時のVirgoボタンのサイズは指定されていません。',
        'drawer-trigger-props.properties.render.description':
          'カスタムボタンのレンダリングに、提供されているすべての属性とrefを渡します。',
        'drawer-portal-props.properties.children.description':
          '転送コンテナにマウントされるシャドウと内容。',
        'drawer-content-props.properties.placement.description': 'パネルが入るスクリーンの端。',
        'drawer-content-props.properties.size.description':
          '左右の引き出しの幅、または上下的な引き出しの高さ。',
        'drawer-content-props.properties.on-open-auto-focus.description':
          'デフォルトの動作を阻止するには、初期の焦点を自分で指定することができます。',
        'drawer-content-props.properties.on-close-auto-focus.description':
          'デフォルトの動作を阻止すると、フォーカスは自動的に回復できます。',
        'drawer-content-props.properties.on-escape-key-down.description':
          'デフォルトの動作を阻止することで、Escキーを押してもダイアログボックスが開いたままになる。',
        'drawer-content-props.properties.on-pointer-down-outside.description':
          'デフォルトの動作を阻止することで、外部からの操作を無視できます。',
        'drawer-close-props.properties.variant.description':
          '可視文字を表示する際の Virgo Button のスタイル。',
        'drawer-close-props.properties.size.description': 'Virgo Buttonのサイズ。',
        'drawer-close-props.properties.render.description':
          'カスタムボタンのレンダリングに、提供されているすべての属性とrefを渡します。',
      },
    },
    dropdown: {
      api: {
        'dropdown-props.properties.size.description': '内蔵コントロールのサイズ仕様。',
        'dropdown-props.properties.trigger.description':
          '指標のアクティベーション方法：2つのモードともに、キーボードやタッチパッドでのアクティベーションがサポートされています。',
        'dropdown-props.properties.open.description': '制御された表示状態。',
        'dropdown-props.properties.default-open.description': 'openされていない時の初期表示状態。',
        'dropdown-props.properties.on-open-change.description':
          'コンポーネントの開閉を要求する際に呼び出されます。',
        'dropdown-props.properties.disabled.description':
          '有効にすると、互いの操作が禁止されます。',
        'dropdown-text-trigger-props.properties.icon-only.description':
          '見えるラベルが付いたトリガーは、テキストレイアウトを使用しています。',
        'dropdown-text-trigger-props.properties.variant.description':
          '内蔵ボタンの視覚的スタイル。',
        'dropdown-text-trigger-props.properties.danger.description':
          '危険な操作については、慎重に行う必要があります。',
        'dropdown-text-trigger-props.properties.indicator.description':
          '装飾性の後置アイコン；falseはアイコンを隠し、デフォルトではChevronDownIconが使用されます。',
        'dropdown-text-trigger-props.properties.render.description':
          'カスタムボタンのレンダリングに、提供されているすべての属性とrefを渡します。',
        'dropdown-icon-trigger-props.properties.icon-only.description':
          '四角形の純粋なアイコンボタンを使用し、アクセシビリティに配慮した名称を提供します。',
        'dropdown-icon-trigger-props.properties.aria-label.description':
          'ボタンにアクセシビリティに配慮した名称を提供します。',
        'dropdown-icon-trigger-props.properties.variant.description':
          '内蔵ボタンの視覚的スタイル。',
        'dropdown-icon-trigger-props.properties.danger.description':
          '危険な操作については、慎重に行う必要があります。',
        'dropdown-icon-trigger-props.properties.indicator.description':
          '装飾性の後置アイコン；falseはアイコンを隠し、デフォルトではChevronDownIconが使用されます。',
        'dropdown-icon-trigger-props.properties.render.description':
          'カスタムボタンのレンダリングに、提供されているすべての属性とrefを渡します。',
        'dropdown-trigger-props.description':
          'iconOnlyを設定した場合は、aria-labelを使用してアバタリティ名を指定する必要があります。',
        'dropdown-trigger-props.properties.icon-only.description':
          '四角形の純粋なアイコンボタンを使用し、アクセシビリティに配慮した名称を提供します。',
        'dropdown-trigger-props.properties.variant.description': '内蔵ボタンの視覚的スタイル。',
        'dropdown-trigger-props.properties.danger.description':
          '危険な操作については、慎重に行う必要があります。',
        'dropdown-trigger-props.properties.indicator.description':
          '装飾性の後置アイコン；falseはアイコンを隠し、デフォルトではChevronDownIconが使用されます。',
        'dropdown-trigger-props.properties.render.description':
          'カスタムボタンのレンダリングに、提供されているすべての属性とrefを渡します。',
        'dropdown-trigger-props.properties.aria-label.description':
          'ボタンにアクセシビリティに配慮した名称を提供します。',
        'dropdown-content-props.properties.arrow.description':
          'トリガーを指す装飾アレイを表示します。',
        'dropdown-content-props.properties.placement.description':
          '最初の選択肢は物理的な位置です。視界の端で反転やオフセットを行います。',
        'dropdown-content-props.properties.offset.description':
          'トリガーとフルーム間のピクセル間隔。',
        'dropdown-item-props.properties.icon.description': 'タグの前の装飾アイコン。',
        'dropdown-item-props.properties.danger.description':
          '危険な操作については、慎重に行う必要があります。',
        'dropdown-item-props.properties.checked.description':
          'チェックが付けられた場合、エントリはメニューテーマに変わります。',
        'dropdown-item-props.properties.on-select.description':
          'イベントのデフォルトの動作を阻止することで、メニューが開いたままになることができます。',
        'dropdown-button-props.properties.menu-label.description':
          '独立メニューボタンのためのアクセシビリティのあるラベル。',
        'dropdown-button-props.properties.menu-icon.description':
          '分離ボタン内の独立メニューのトリガー上のアイコンを分離します。',
        'dropdown-button-props.properties.variant.description': '内蔵ボタンの視覚的スタイル。',
        'dropdown-button-props.properties.danger.description':
          '危険な操作については、慎重に行う必要があります。',
      },
    },
    empty: {
      api: {
        'empty-props.properties.size.description': '空状態の間隔とレイアウトの比率。',
        'empty-root-props.properties.size.description': '空状態の間隔とレイアウトの比率。',
      },
    },
    field: {
      api: {
        'field-props.properties.layout.description':
          '現在のフィールドのタグとコントロールの配置方法は、省略された場合はFormのレイアウトを継承します。',
        'field-props.properties.control-id.description':
          'フィールド内の個々のコントロールのIDです。省略された場合は自動的に生成されます。',
        'field-props.properties.disabled.description': 'コントロールのデフォルトの無効状態。',
        'field-props.properties.read-only.description':
          '編集を阻止しつつ、フォーカス機能とフォームの送信機能を保持する。',
        'field-props.properties.required.description':
          'コントロールを必須項目としてマークし、表示ラベルの指示符を表示します。',
        'field-props.properties.invalid.description':
          '使用者が提供するチェック状態については、フィールドはデータのチェックを行いません。',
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
        'field-control-props.properties.render.description':
          'フィールドが提供するセマンティック属性を使用して、カスタムコントロールをレンダリングします。',
      },
    },
    'floating-action': {
      api: {
        'floating-action-content-props.properties.align-offset.description':
          '画面内に収める前の交差軸の調整量（ピクセル）。正の値で右または下に移動します。',
        'floating-action-props.properties.aria-label.description':
          '操作には目に見えるテキストタグがないため、アクセシビリティに配慮した名称を提供する必要があります。',
        'floating-action-props.properties.children.description':
          'ボタンに表示される唯一のコンテンツであるアイコン。',
        'floating-action-props.properties.size.description': 'ボタンの視覚的なサイズ。',
        'floating-action-props.properties.leading-icon.description':
          '純粋のアイコンモードでは、後方のアイコンはサポートされていません。',
        'floating-action-props.properties.trailing-icon.description':
          '純粋のアイコンモードでは、後方のアイコンはサポートされていません。',
        'floating-action-props.properties.variant.description': 'ボタンの視覚的スタイル。',
        'floating-action-group-props.properties.open.description': '制御された表示状態。',
        'floating-action-group-props.properties.default-open.description':
          'openされていない時の初期表示状態。',
        'floating-action-group-props.properties.on-open-change.description':
          'コンポーネントの開閉を要求する際に呼び出されます。',
        'floating-action-group-props.properties.trigger.description':
          '指標のアクティベーション方法：2つのモードともに、キーボードやタッチパッドでの操作が可能です。',
        'floating-action-group-props.properties.disabled.description':
          '有効にすると、互いの操作が禁止されます。',
        'floating-action-group-props.properties.anchor.description':
          'フルームは、トリガーバナーや完全なルートコントロールに比べて、より適切な位置に配置されます。',
        'floating-action-group-props.properties.auto-focus.description':
          '展開するときは、焦点をフルボタンの上に移動します。falseに設定すると、編集可能な入力フィーオレンスが保持されます。',
        'floating-action-group-props.properties.restore-focus-on-close.description':
          'プログラムが終了した後、焦点はトリガーに戻ります。Escapeは常に焦点に戻ります。',
        'floating-action-trigger-props.properties.aria-label.description':
          '純粋なアイコンコントロール要素には、必ず提供されるべきアバンダンス名です。',
        'floating-action-trigger-props.properties.variant.description':
          '内蔵ボタンの視覚的スタイル。',
        'floating-action-trigger-props.properties.size.description':
          '内蔵コントロールのサイズ仕様。',
        'floating-action-trigger-props.properties.render.description':
          '転送用のボタンを提供し、そこには生の属性とrefが表示されます。',
        'floating-action-content-props.properties.placement.description':
          '論理的な開始/終了の合わせ方は、トリガーの文字の向きに従います。',
        'floating-action-content-props.properties.offset.description':
          'トリガーとパネルとの間隔、単位はピクセルです。',
      },
    },
    form: {
      api: {
        'form-props.properties.layout.description': 'フィールドタグとコントロールの配置方法。',
        'form-props.properties.size.description': 'フィールド間のスペース。',
        'form-props.properties.disabled.description':
          'コントロールのデフォルトの無効状態は、個々のフィールドによって上書きされることができます。',
        'form-props.properties.read-only.description':
          'コントロールのデフォルトの読み取り不可能な状態では、フォームデータは管理されません。',
      },
    },
    input: {
      api: {
        'textarea-props.properties.on-height-change.description':
          'autoSize の初回計測時とサイズ変更時に、高さと行の高さ（ピクセル）、表示行数を通知します。',
        'textarea-props.properties.auto-size.description':
          '内容に合わせて高さを調整します。省略時は手動で変更できます。',
        'textarea-props.properties.min-rows.description':
          '自動調整時の最小表示行数。既定値は rows または 1 です。',
        'textarea-props.properties.max-rows.description':
          '自動調整時にスクロールを開始する最大行数。既定では制限なしです。',
        'input-stepper-repeat-options.properties.delay.description':
          'ボタンを長押しした後、以前の遅延時間を繰り返し行います。単位はミリ秒です。',
        'input-stepper-repeat-options.properties.interval.description':
          '繰り返すステップ間の間隔、単位はミリ秒、最小値は16。',
        'input-props.properties.size.description': '入力欄の視覚的なサイズ。',
        'input-props.properties.root-class-name.description':
          '入力欄の外側にあるビジネスクラスの名前；classNameは、ネイティブ入力のスタイルを設定します。',
        'input-props.properties.prefix.description':
          'テキスト入力コントロールの前にある装飾的なテキスト、単位、またはアイコンです。',
        'input-props.properties.suffix.description':
          'テキスト入力コントロールの後の、装飾的なテキスト、単位、またはアイコンです。',
        'input-props.properties.clearable.description':
          '入力フィールドに値がある場合は、クリア操作が表示されます。',
        'input-props.properties.steppers.description':
          '「type="number"」の場合は、テーマに応じてボタンのサイズを変更することができ、元の設定であるmin、max、stepに従います。他のタイプや「step="any"」の場合は、この規則は適用されません。ボタンのデフォルトの幅は24pxで、外側の--input-stepper-widthパラメータを使って調整できます。',
        'input-props.properties.stepper-repeat.description':
          '数値の増減ボタンの長押しによる繰り返し動作。falseを選ぶと、繰り返し動作を無効にでき、オブジェクトの起動の遅延や繰り返しの間隔はカスタマイズ可能です。',
        'input-props.properties.stepper-reverse.description':
          '数値の矢印の向きを反転させる操作：上向きは減少、下向きは増加です。ボタンを長押ししたり、キーボードの上下キーを使う際も、同じ方向の動作が行われます。',
        'input-props.properties.invalid.description':
          'trueの場合、アプリケーションは無効なスタイルを適用し、aria-invalid属性も設定されます。',
        'input-password-props.properties.prefix.description':
          'テキスト入力コントロールの前にある装飾的なテキスト、単位、またはアイコンです。',
        'input-password-props.properties.size.description': '入力欄の視覚的なサイズ。',
        'input-password-props.properties.root-class-name.description':
          '入力欄の外側にあるビジネスクラスの名前；classNameは、ネイティブ入力のスタイルを設定します。',
        'input-password-props.properties.suffix.description':
          'テキスト入力コントロールの後の、装飾的なテキスト、単位、またはアイコンです。',
        'input-password-props.properties.clearable.description':
          '入力フィールドに値がある場合は、クリア操作が表示されます。',
        'input-password-props.properties.invalid.description':
          'trueの場合、アプリケーションは無効なスタイルを適用し、aria-invalid属性も設定されます。',
        'textarea-props.properties.size.description': 'テキストエリアの視覚的密度と最小高さ。',
        'textarea-props.properties.invalid.description':
          'trueの場合、アプリケーションは無効なスタイルを適用し、aria-invalid属性も設定されます。',
      },
    },
    layout: {
      api: {
        'layout-sidebar-display-state.description':
          'サイドバーの展開、アイコンバーと完全に隠すという、3つの独立した状態があります。',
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
        'layout-sidebar-state.properties.state.description': '現在の解析結果による表示状態です。',
        'layout-sidebar-state.properties.set-state.description':
          '表示状態を変更するよう要求します。',
        'layout-sidebar-state.properties.collapsed.description':
          'サイドバーが現在、折りたたまれているかどうか。',
        'layout-sidebar-trigger-props.properties.action.description':
          'サイドバーや外側の SidebarProvider と共有される操作。',
        'layout-sidebar-trigger-props.properties.render.description':
          'カスタムトリガーでは、提供される属性や参照を転送する必要があります。',
        'layout-sidebar-resize-snap.description':
          '広げる際に選択可能なアイコンバーと、隠すことができるアンドレーションの閾値。',
        'layout-sidebar-resize-snap.properties.collapse-at.description':
          '元のドラッグ幅がこの値に達したり、この値以下になった場合、アイコンバーンマークが表示されます。',
        'layout-sidebar-resize-snap.properties.hide-at.description':
          '選択可能な隠し値。元のドラッグ幅がこの値に達するか、それ以下の場合にのみ隠すことができます。この値は、collapseAtよりも低くなければなりません。',
        'layout-sidebar-resize-snap.properties.hysteresis.description':
          '吸着状態から離れる前に、さらに外側に押し出す必要がある距離。',
        'layout-sidebar-resize-result.description':
          '最終的な拡張要求は、ユーザーが設定を保存するために使用できます。',
        'layout-sidebar-resize-result.properties.width.description':
          '覚えておくべき展開幅の値は、単位はpxです。この値は、アイコンバーンの幅や隠し幅とは独立しています。',
        'layout-sidebar-resize-result.properties.state.description': '最終的な要求の表示状態。',
        'layout-sidebar-resize-result.properties.cancelled.description':
          '指標のドラッグがキャンセルされ、初期状態と幅が復元されました。',
        'layout-surface.description':
          '表面レンダリングでは、すべての背景とマテリアルが処理されます。',
        'layout-surface.properties.tone.description': '意味の表面の色。',
        'layout-surface.properties.material.description':
          '表面のスタイルは、色調や背景とは独立しています。',
        'layout-surface.properties.background.description':
          '素材の下に選択可能な装飾背景があります。画像は重複しません。',
        'layout-surface.properties.elevation.description': '現在のテーマの適応レベル。',
        'layout-surface.properties.radius.description': '現在は丸角のトークンがあります。',
        'layout-surface.properties.border.description':
          '意味の枠組み。glassの値はデフォルトでs subtleです。他の素材の場合はデフォルトでnoneです。',
        'layout-props.properties.class-name.description':
          'レイアウトコンテナに適用されるカスタムクラス。',
        'layout-props.properties.min-height.description': 'レイアウトコンテナの最小高さ。',
        'layout-props.properties.surface.description':
          'このエリアの背景や境界線などの表面属性を設定します。',
        'layout-props.properties.children.description':
          '文書の順序に従ってレンダリングされる構造領域。',
        'layout-props.properties.direction.description': '直接子領域の配列方向。',
        'layout-header-props.properties.class-name.description':
          'タイトルエリアに適用されるカスタムクラス。',
        'layout-header-props.properties.height.description':
          'ページヘッドの高さは、CSSの長さやピクセル数で指定できます。',
        'layout-header-props.properties.position.description':
          'ページヘッドが文書や視口に対してどのように位置づけられているか。',
        'layout-header-props.properties.top.description':
          'ページヘッドの上部のオフセットを設定します。',
        'layout-header-props.properties.gap.description':
          '組み合わせた記号、内容、および操作間の間隔。',
        'layout-header-props.properties.padding-inline.description':
          '組み合わせたタイトル領域のロジカルな内側の余白。',
        'layout-header-props.properties.content-align.description':
          '選択可能なコンテンツのスロットが、利用可能なスペース内で水平に整列されている方法。',
        'layout-header-props.properties.logo.description':
          'ページヘッドの開始位置にあるブランドに関する内容です。',
        'layout-header-props.properties.actions.description': 'ページヘッダーの操作領域。',
        'layout-header-props.properties.surface.description':
          'このエリアの背景や境界線などの表面属性を設定します。',
        'layout-lane-props.properties.class-name.description':
          'Laneの境界に適用されるカスタムクラス。',
        'layout-lane-props.properties.width.description':
          'レーン幅は、内部にネストされているコンテンツの幅とは独立しています。',
        'layout-lane-props.properties.max-width.description': 'レーン幅の上限値。',
        'layout-lane-props.properties.min-height.description':
          'Laneの選択可能な最小ブロックサイズ。',
        'layout-lane-props.properties.inset.description':
          'レーンの境界と、通常の文書の流れにおけるサブコンテンツとの間の、簡略化された間隔です。',
        'layout-lane-props.properties.inset-inline.description':
          '論理的な行内の間隔は、行内の軸上でインセットとしてカバーされます。',
        'layout-lane-props.properties.inset-block.description':
          'ロジカルブロックの間隔は、ブロック軸上でインセットとしてカバーされます。',
        'layout-lane-props.properties.surface.description':
          'このエリアの背景や境界線などの表面属性を設定します。',
        'layout-lane-props.properties.children.description':
          'この空間の区分内にある構造のサブコンテンツです。',
        'layout-lane-props.properties.direction.description': '直接なレーンの内容の配列方向。',
        'layout-sidebar-props.properties.width.description':
          '拡張された幅。デフォルトでは、3つのサイズ指定用のトークン（240px）となります。',
        'layout-sidebar-props.properties.collapsed-width.description':
          '狭い欄の幅。エッジや外部のトリガーと組み合わせて、数字0を使用することで、このエリアを非表示にすることができます。',
        'layout-sidebar-props.properties.collapsible.description':
          '内蔵のサイドバー折りたたみコントロールを有効にします。',
        'layout-sidebar-props.properties.header.description':
          'サイドバーのメインコンテンツの上の内容は、状態に応じてレンダリングされます。',
        'layout-sidebar-props.properties.footer.description':
          'サイドバーのメインコンテンツの下の内容は、状態に応じてレンダリングされます。',
        'layout-sidebar-props.properties.trigger.description':
          '省略時はデフォルトのボタンが表示されます。nullの場合はボタンが隠れます。カスタムトリガーではSidebarTriggerを使用します。',
        'layout-sidebar-props.properties.trigger-placement.description':
          '折りたり可能なコントロールを下部または外側の端に配置してください。',
        'layout-sidebar-props.properties.collapse-below.description':
          '視点の幅、単位はピクセルです。表示範囲に入ると折りたたまり、表示範囲を離れると以前の状態に戻ります。',
        'layout-sidebar-props.properties.resizable.description':
          'ポインタを使って、展開されているサイドバーの幅を調整できるようになります。',
        'layout-sidebar-props.properties.min-width.description':
          '最小で拡張される幅（px単位）。これにより、レールや「隠し状態」の制約がなくなります。',
        'layout-sidebar-props.properties.max-width.description':
          '最大で拡大される幅、単位：ピクセル。',
        'layout-sidebar-props.properties.on-width-change.description':
          '幅の変更が可能な期間に呼び出されます。',
        'layout-sidebar-props.properties.resize-snap.description':
          '必要に応じてアイコンバーンダを有効にするか、隠すためのアダプターの閾値を設定できます。最小および最大の幅は、展開可能な幅にのみ制約されます。',
        'layout-sidebar-props.properties.on-resize-end.description':
          'ポインターが解放されたり、キャンセルされたり、またはキーボードの調整が終了した時に呼び出されます。',
        'layout-sidebar-props.properties.mode.description':
          '行内のレイアウト、内容のカバー、または容器内に浮かぶサイドバーを選択します。',
        'layout-sidebar-props.properties.offset.description':
          'フローティングモード時の、コンテナエリアの境界との距離。',
        'layout-sidebar-props.properties.side.description': 'サイドバーが停止する論理的な位置。',
        'layout-sidebar-props.properties.surface.description':
          'このエリアの背景や境界線などの表面属性を設定します。',
        'layout-sidebar-props.properties.state.description': '制御された表示状態。',
        'layout-sidebar-props.properties.default-state.description': '初期の非制御表示状態。',
        'layout-sidebar-props.properties.on-state-change.description':
          '独立なサイドバーの状態変更時に呼び出される場合、共有領域内の状態制御はSidebarProviderに配置されるべきです。',
        'layout-sidebar-props.properties.children.description':
          'サイドバーの内容や、現在の状態に応じて呼び出されるレンダリング関数です。',
        'layout-content-props.properties.class-name.description':
          'メインコンテンツエリアに適用されるカスタムクラス。',
        'layout-content-props.properties.padding.description':
          '間隔の尺度から選択された、コンテンツの内側の余白です。',
        'layout-content-props.properties.scrollable.description':
          'コンテンツエリアが独立してスクロールできるようにする。',
        'layout-content-props.properties.surface.description':
          'このエリアの背景や境界線などの表面属性を設定します。',
        'layout-content-props.properties.as.description':
          'ページの主要なエリアや、埋め込みされるコンテンツのエリアで使用されるセマンティック要素です。',
        'layout-footer-props.properties.class-name.description':
          'アプリケーションを下部エリアのカスタムクラスに適用します。',
        'layout-footer-props.properties.surface.description':
          'このエリアの背景や境界線などの表面属性を設定します。',
        'layout-floating-props.properties.placement.description':
          '最近のコンテンツやレイアウト内のロジカルな隅部。',
        'layout-floating-props.properties.offset.description':
          '二つの端との距離は、デフォルトで spacing-24 です。',
      },
    },
    menu: {
      api: {
        'menu-content-props.properties.align-offset.description':
          '画面内に収める前の交差軸の調整量（ピクセル）。正の値で右または下に移動します。',
        'menu-content-props.properties.placement.description':
          '優先選択されるエリアの位置です。自動的に反転やオフセットが行われ、視界内に保持されます。',
        'menu-content-props.properties.offset.description':
          'アンカーポイントとエンパーリングの間の距離、単位はピクセルです。',
        'menu-radio-group-props.properties.value.description':
          '制御されたメニューバーオプションの値。',
        'menu-radio-group-props.properties.default-value.description':
          '初期に選択されたメニューのオプション値。',
        'menu-radio-group-props.properties.on-value-change.description':
          '新しいメニューバーオプションを選択したときに、その値を返します。',
        'menu-props.properties.size.description': '内蔵コントロールのサイズ仕様。',
        'menu-props.properties.open.description': '制御モード下でのメニューの表示状態。',
        'menu-props.properties.default-open.description': '非制御モード下での初期表示状態。',
        'menu-props.properties.on-open-change.description':
          'メニューの表示状態が変わったときに呼び出されます。',
        'menu-props.properties.disabled.description': 'メニューの開閉操作を禁止します。',
        'menu-trigger-props.properties.variant.description': '内蔵ボタンの視覚的スタイル。',
        'menu-trigger-props.properties.render.description':
          'カスタムトリガーには、フォワードボタンの属性と引用符が必要です。',
        'menu-item-visual-props.properties.icon.description': 'タグの前の装飾アイコン。',
        'menu-item-visual-props.properties.shortcut.description':
          '表示用のみで、ショートキーには割り当てられていません。',
        'menu-item-visual-props.properties.danger.description':
          '危険な操作については、慎重に行う必要があります。',
        'menu-item-props.properties.on-select.description':
          'event.preventDefault()を使用して選択をキャンセルします。',
        'menu-item-props.properties.close-on-select.description':
          '操作のデフォルト値はtrueです。チェックボックスや単選リストのデフォルト値はfalseです。',
        'menu-item-props.properties.text-value.description':
          '内容豊かな検索タグ。UIでは、ショートカットキーの表示は除外されます。',
        'menu-item-props.properties.icon.description': 'タグの前の装飾アイコン。',
        'menu-item-props.properties.shortcut.description':
          '表示用のみで、ショートキーには割り当てられていません。',
        'menu-item-props.properties.danger.description':
          '危険な操作については、慎重に行う必要があります。',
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
        'menu-checkbox-item-props.properties.icon.description': 'タグの前の装飾アイコン。',
        'menu-checkbox-item-props.properties.shortcut.description':
          '表示用のみで、ショートキーには割り当てられていません。',
        'menu-checkbox-item-props.properties.danger.description':
          '危険な操作については、慎重に行う必要があります。',
        'menu-radio-item-props.properties.value.description': '単選ラジオボックス内の唯一の値。',
        'menu-radio-item-props.properties.on-select.description':
          'event.preventDefault()を使用して選択をキャンセルします。',
        'menu-radio-item-props.properties.close-on-select.description':
          '操作のデフォルト値はtrueです。チェックボックスや単選リストのデフォルト値はfalseです。',
        'menu-radio-item-props.properties.text-value.description':
          '内容豊かな検索タグ。UIでは、ショートカットキーの表示は除外されます。',
        'menu-radio-item-props.properties.icon.description': 'タグの前の装飾アイコン。',
        'menu-radio-item-props.properties.shortcut.description':
          '表示用のみで、ショートキーには割り当てられていません。',
        'menu-radio-item-props.properties.danger.description':
          '危険な操作については、慎重に行う必要があります。',
        'menu-submenu-trigger-props.properties.icon.description': 'タグの前の装飾アイコン。',
        'menu-submenu-trigger-props.properties.render.description':
          'カスタムトリガーには、フォワードボタンの属性と引用符が必要です。',
        'menu-group-props.properties.label.description': '目に見えるメニューのグループタグです。',
        'menu-submenu-props.properties.open.description': '制御モード下でのメニューの表示状態。',
        'menu-submenu-props.properties.default-open.description':
          '非制御モード下での初期表示状態。',
        'menu-submenu-props.properties.on-open-change.description':
          'メニューの表示状態が変わったときに呼び出されます。',
        'menu-submenu-props.properties.disabled.description': 'メニューの開閉操作を禁止します。',
      },
    },
    menubar: {
      api: {
        'menubar-content-props.properties.align-offset.description':
          '画面内に収める前の交差軸の調整量（ピクセル）。正の値で右または下に移動します。',
        'menubar-props.properties.size.description': '内蔵コントロールのサイズ仕様。',
        'menubar-props.properties.value.description':
          '開いているトップメニューの値；nullの場合は、すべてのメニューを閉じます。',
        'menubar-props.properties.default-value.description':
          '初期に表示されるトップメニューです。null の場合は、すべての項目が閉じていることを意味します。',
        'menubar-props.properties.on-value-change.description':
          '新しく開設されたメニューの情報を報告します。すべてのメニューを閉じた場合は、nullを返します。',
        'menubar-content-props.properties.placement.description':
          '優先選択されるエリアの位置です。自動的に反転やオフセットが行われ、視界内に保持されます。',
        'menubar-content-props.properties.offset.description':
          'アンカーポイントとエンパーリングの間の距離、単位はピクセルです。',
        'menubar-menu-props.properties.value.description':
          'メニューバーで、そのトップレベルのメニューを選択します。',
        'menubar-menu-props.properties.disabled.description': 'メニューの開閉操作を禁止します。',
        'menubar-trigger-props.properties.render.description':
          'カスタムトリガーには、フォワードボタンの属性と引用符が必要です。',
      },
    },
    'navigation-menu': {
      api: {
        'navigation-menu-props.properties.variant.description':
          'テーマ契約のナビゲーションスタイル。',
        'navigation-menu-props.properties.submenu.description':
          'ネストされたナビゲーションコンテンツの表示方法。',
        'navigation-menu-props.properties.orientation.description':
          '方向キーを使ってナビゲーションを行う際の方向です。',
        'navigation-menu-props.properties.value.description': '制御されたアクティブなエントリ値。',
        'navigation-menu-props.properties.default-value.description':
          '非制御モードで最初にアクティブになるエントリの値。',
        'navigation-menu-props.properties.on-value-change.description':
          'リンクが有効になる際に呼び出されます。',
        'navigation-menu-root-props.properties.variant.description':
          'テーマ契約のナビゲーションスタイル。',
        'navigation-menu-root-props.properties.submenu.description':
          'ネストされたナビゲーションコンテンツの表示方法。',
        'navigation-menu-root-props.properties.orientation.description':
          '方向キーを使ってナビゲーションを行う際の方向です。',
        'navigation-menu-root-props.properties.value.description':
          '制御されたアクティブなエントリ値。',
        'navigation-menu-root-props.properties.default-value.description':
          '非制御モードで最初にアクティブになるエントリの値。',
        'navigation-menu-root-props.properties.on-value-change.description':
          'リンクが有効になる際に呼び出されます。',
        'navigation-menu-item-props.properties.icon.description':
          'この項目のリンクやトリガーで共通する装飾アイコンです。',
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
        'navigation-menu-link-props.properties.children.description':
          'リンクタグやカスタムリンク内容です。',
        'navigation-menu-link-props.properties.render.description':
          'カスタムリンクのレンダリングを行い、提供されているすべての属性とrefを転送します。',
        'navigation-menu-trigger-props.properties.children.description':
          'サブメニュートリガーの表示されるラベル。',
        'navigation-menu-trigger-props.properties.indicator.description':
          'レンダリングの表示の有無を示すインディケータです。',
        'navigation-menu-trigger-props.properties.render.description':
          'カスタムボタンのレンダリングに、提供されているすべての属性とrefを渡します。',
        'navigation-menu-content-props.properties.arrow.description':
          'フルームサブメニューに、トリガーを指す装飾アレイキーが表示されます。インラインスプリントサブメニューでは、この属性は無視されます。',
      },
    },
    pagination: {
      api: {
        'pagination-labels.properties.navigation.description':
          'ページングナビゲーションエリアの、アクセスしやすい名称です。',
        'pagination-labels.properties.previous.description':
          '現在のページ番号は、1から始まります。',
        'pagination-labels.properties.next.description': '現在の各ページでの項目数。',
        'pagination-labels.properties.page.description':
          '数字ページ番号ボタンのためのアクセシビリティラベルを生成します。',
        'pagination-labels.properties.jump-backward.description':
          '前に進んで、一連のページを飛ばす操作タブ。',
        'pagination-labels.properties.jump-forward.description':
          '一連のページを後ろにスキップする操作タグ。',
        'pagination-labels.properties.page-size.description': '各ページの項目数選択器のラベル。',
        'pagination-labels.properties.items-per-page.description':
          'ページ単位の行数を指定するオプションをフォーマットします。',
        'pagination-labels.properties.jump-to.description': 'ジャンプ先のページ番号入力欄のタグ。',
        'pagination-labels.properties.page-unit.description': 'ページ番号の横に表示される単位。',
        'pagination-labels.properties.selected.description':
          '選択された数量の接尾文字は、selectedCountがゼロより大きい場合にのみ、合計数に追加されます。',
        'pagination-labels.properties.total.description':
          'フォーマット化された総数と、現在表示されている範囲。最初と最後を含みます。',
        'pagination-props.properties.size.description':
          'ページ番号、各ページの行数の選択、および迅速にジャンプできるサイズ。',
        'pagination-props.properties.align.description': '利用可能な幅内での配置方法。',
        'pagination-props.properties.show-all.description':
          '同時に、総数、ページ単位の件数、および迅速なジャンプ機能も有効にします。各独立したスイッチは優先的に機能します。',
        'pagination-props.properties.selected-count.description':
          '跨ページで選択されたエントリ数は、合計数に加算されます。もし入力されていない場合や数が0の場合は、表示されません。',
        'pagination-props.properties.show-total.description':
          '表示される総数、または現在の範囲に基づく要約です。',
        'pagination-props.properties.show-size-changer.description':
          'ページ単位の項目数選択器を表示します。',
        'pagination-props.properties.show-quick-jumper.description':
          '指定されたページ番号を表示するジャンプ入力欄です。',
        'pagination-props.properties.page-size-options.description':
          '正の整数オプションは、常に現在のページごとの行数を含みます。',
        'pagination-props.properties.previous-label.description': '前のページのボタンの表示内容。',
        'pagination-props.properties.next-label.description': '次のページのボタンの表示内容。',
        'pagination-props.properties.labels.description':
          'ご覧の通り、文案やアバナティブな名称は、デフォルトで英語で表記されています。',
        'pagination-props.properties.on-change.description':
          '同時に、報告を要求するページの番号や、各ページに表示される項目の数も報告してください。',
        'pagination-props.properties.disabled.description':
          '有効にすると、互いの操作が禁止されます。',
        'pagination-props.properties.page.description': '制御されたページ番号、1から始まります。',
        'pagination-props.properties.total.description': 'すべてのページにおけるエントリの総数。',
        'pagination-props.properties.default-page.description':
          '初期ページ番号は、1から始まります。',
        'pagination-props.properties.page-size.description': '制御された各ページの行数。',
        'pagination-props.properties.default-page-size.description':
          '初期の各ページに表示される項目の数。',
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
        'popover-trigger-props.properties.variant.description':
          'カスタムレンダリング時のVirgoボタンのスタイルは指定されていません。',
        'popover-trigger-props.properties.size.description':
          'カスタムレンダリング時のVirgoボタンのサイズは指定されていません。',
        'popover-trigger-props.properties.render.description':
          '転送用のボタンを提供し、そこには生の属性とrefが表示されます。',
        'popover-content-props.properties.arrow.description':
          'トリガーを指す装飾アレイを表示します。',
        'popover-content-props.properties.placement.description':
          '論理的な開始/終了の合わせ方は、トリガーの文字の向きに従います。',
        'popover-content-props.properties.offset.description':
          'トリガーとパネルとの間隔、単位はピクセルです。',
      },
    },
    progress: {
      api: {
        'progress-props.properties.value.description': '現在の完了した量。',
        'progress-props.properties.max.description': '完全な軌道の表現における総量。',
        'progress-props.properties.size.description': '軌道の厚さ。',
        'progress-props.properties.intent.description': '意味表示の色。',
        'progress-props.properties.label.description': '軌道上方に表示可能な選択可能なラベル。',
        'progress-props.properties.show-value.description':
          '軌道の上に、規格化されたパーセンテージが表示されます。',
      },
    },
    radio: {
      api: {
        'radio-props.properties.children.description':
          '単選コントロールの横にある、選択可能なタブです。',
        'radio-props.properties.class-name.description':
          'Radioのルートタグに適用されるカスタムクラスです。',
        'radio-group-props.properties.class-name.description':
          'RadioGroupのルートノードに適用されるカスタムクラスです。',
        'radio-group-props.properties.default-value.description': '非制御モードでの初期選択値。',
        'radio-group-props.properties.children.description':
          '共有グループで選択された値の単一オプション。',
        'radio-group-props.properties.value.description': '制御された選択値。',
        'radio-group-props.properties.disabled.description':
          'すべてのラジオチェックコントロールをグループで無効にします。',
        'radio-group-props.properties.name.description':
          'グループに転送する際の、共有された生の名前をラジオ入力に指定します。',
        'radio-group-props.properties.on-value-change.description':
          '選択された値が変わったときに呼び出されます。',
        'radio-group-props.properties.orientation.description': 'グループのレイアウトの向き。',
      },
    },
    result: {
      api: {
        'result-props.properties.status.description': '結果や異常な状態。',
        'result-props.properties.icon.description':
          'デフォルトの状態マップのアイコンの装飾パターンを変更します。',
        'result-props.properties.title.description':
          '結果のタイトルとして使用され、結果のセクションに名前を付けるために使われます。',
        'result-props.properties.description.description': '補助的な説明と回復のガイドライン。',
        'result-props.properties.heading-level.description': '文書の階層に合ったタイトルのレベル。',
        'result-props.properties.primary-action.description': '主な復旧または継続する操作。',
        'result-props.properties.secondary-action.description':
          '選択可能な二次的なナビゲーションや復元操作。',
        'result-props.properties.extra.description':
          '下に表示されている追加の業務内容を操作します。',
        'result-title-props.properties.as.description':
          '組み合わせたタイトルで使用されるヘッダー要素。',
      },
    },
    'segmented-control': {
      api: {
        'segmented-control-props.properties.variant.description':
          'セグメント化されたコントロールの視覚的スタイル。',
        'segmented-control-props.properties.size.description':
          'セグメント化されたコントロールの視覚的密度。',
        'segmented-control-props.properties.motion.description':
          '指示器の遷移スタイルを選択します。',
        'segmented-control-props.properties.class-name.description':
          'セグメント化されたコントロールのルートノードに適用されるカスタムクラス。',
        'segmented-control-props.properties.default-value.description':
          '非制御モードでの初期選択値。',
        'segmented-control-props.properties.children.description':
          '共有グループで選択された値の単一オプション。',
        'segmented-control-props.properties.value.description': '制御された選択値。',
        'segmented-control-props.properties.disabled.description':
          'すべてのラジオチェックコントロールをグループで無効にします。',
        'segmented-control-props.properties.name.description':
          'グループに転送する際の、共有された生の名前をラジオ入力に指定します。',
        'segmented-control-props.properties.on-value-change.description':
          '選択された値が変わったときに呼び出されます。',
        'segmented-control-item-props.properties.value.description':
          'このセクションで示される値です。',
        'segmented-control-item-props.properties.children.description':
          '段階的に表示されるタグや内容。',
        'segmented-control-item-props.properties.icon.description':
          'セグメントタグの前に表示される、選択可能な装飾アイコンです。',
        'segmented-control-item-props.properties.tooltip.description':
          'マウスをクリックしたり、キーボードでフォーカスをかけたときにヒントが表示されます。falseの場合は、ヒントが表示されません。',
        'segmented-control-item-props.properties.class-name.description':
          'セグメントのルートノードに適用されるカスタムクラス。',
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
        'select-content-props.properties.scroll-arrows.description':
          'リストが表示範囲を超えると矢印を表示します。マウスを重ねるとスクロールします。',
        'select-content-props.properties.align-item-with-trigger.description':
          '矢印キーで開くと選択中の項目にフォーカスします。上下に開く際に余白があればトリガーと中央を揃えます。',
        'select-group-props.properties.label.description':
          'グループの見出し。既定でアクセシブルな名前にも使われます。',
        'select-props.properties.children.description': 'このセレクターのトリガーとオプション。',
        'select-props.properties.size.description': 'トリガーと項目のサイズと間隔を設定します。',
        'select-props.properties.invalid.description': 'マーク選択値が有効ではありません。',
        'select-props.properties.class-name.description':
          '選択子のルートコンテナのクラス名に適用されます。',
        'select-props.properties.default-value.description': '非制御モードでの初期選択値。',
        'select-props.properties.id.description':
          'インタラクティブトリガーの識別子に適用されます。',
        'select-props.properties.value.description': 'オプションに合致する制御値。',
        'select-props.properties.disabled.description': '有効にすると、互いの操作が禁止されます。',
        'select-props.properties.name.description':
          'フォームのフィールド名。同じフィールド名で複数の値を送信する場合です。',
        'select-props.properties.read-only.description':
          'フォーカス機能を保持しつつ、リストの開きや選択の変更を防ぎます。',
        'select-props.properties.open.description': '制御された表示状態。',
        'select-props.properties.default-open.description': 'openされていない時の初期表示状態。',
        'select-props.properties.on-open-change.description':
          'コンポーネントの開閉を要求する際に呼び出されます。',
        'select-props.properties.on-value-change.description':
          '新しいオプションを選択したときに、その値を返します。',
        'select-multiple-props.properties.children.description':
          'このセレクターのトリガーとオプション。',
        'select-multiple-props.properties.size.description': '内蔵コントロールのサイズ仕様。',
        'select-multiple-props.properties.invalid.description':
          'マーク選択値が有効ではありません。',
        'select-multiple-props.properties.class-name.description':
          '選択子のルートコンテナのクラス名に適用されます。',
        'select-multiple-props.properties.default-value.description': '初期選択値。',
        'select-multiple-props.properties.id.description':
          'インタラクティブトリガーの識別子に適用されます。',
        'select-multiple-props.properties.value.description':
          '制御された選択値。空の配列は、何も選択されていないことを意味します。',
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
        'select-multiple-props.properties.on-value-change.description':
          'オプションを選択するか、選択されている値を解除するときに呼び出されます。',
        'select-trigger-props.properties.children.description':
          '選択されているタグに代わる、カスタムな内容です。',
        'select-trigger-props.properties.placeholder.description':
          '選択されていない項目の場合に表示される内容。',
        'select-trigger-props.properties.render-value.description':
          'カスタムで選択された値が表示され、オプションの名前やキーボードの動作は保持されます。',
        'select-trigger-props.properties.indicator.description':
          'カスタムデコレーションのアイデンティティ；nullの場合はアイデンティティを隠す。',
        'select-trigger-props.properties.aria-invalid.description':
          '入力値が、アプリケーションが期待する形式に合致していないことを示しています。',
        'select-content-props.properties.children.description':
          '浮層に表示されるオプションのリスト。',
        'select-content-props.properties.offset.description':
          'トリガーとフルーム間のピクセル間隔。',
        'select-content-props.properties.placement.description':
          '優先展開する方向；スペースが不足の場合は自動的に反転し、視界内に収まります。',
        'select-option-props.properties.children.description':
          'このオプションの表示されるタブ名です。',
        'select-option-props.properties.intent.description':
          '選択された値と、削除可能な選択されたタグのセマンティックカラー；ドロップダウンオプションは中立のスタイルを維持します。',
        'select-option-props.properties.value.description': 'このオプションの唯一の識別子です。',
        'select-option-props.properties.disabled.description':
          'この項目を選択することを禁止します。キーボードでのナビゲーション時には、この項目はスキップされます。',
      },
    },
    separator: {
      api: {
        'separator-props.properties.orientation.description':
          'レイアウトとセマンティックの方向性。',
        'separator-props.properties.decorative.description':
          '区切符の意味を取り除き、視覚的な区切り線のみを保持します。',
        'separator-props.properties.children.description':
          '水平セパレーションラインのための、非インタラクティブなタグのオプション。',
        'separator-props.properties.label-align.description':
          '水平セパレーション線上のタグの位置；start/endは文字の向きに従います。',
      },
    },
    skeleton: {
      api: {
        'skeleton-props.properties.variant.description': '位置を占める形状。',
        'skeleton-props.properties.animated.description':
          'トークンに基づくロードパルスを有効にします。',
      },
    },
    slider: {
      api: {
        'slider-props.properties.size.description': '視覚的密度。',
        'slider-props.properties.value.description':
          '制御された数値であり、min/max/stepの制約に従います。',
        'slider-props.properties.default-value.description':
          '初期値は、デフォルトで最小値と最大値の中点を使用します。',
        'slider-props.properties.on-value-change.description':
          '生のポインターやキーボード操作によって数値が変更されたときに呼び出されます。',
        'slider-range-props.properties.size.description': '視覚的密度。',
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
    spinner: {
      api: {
        'spinner-props.properties.size.description': 'スピナーのサイズ。',
        'spinner-props.properties.intent.description':
          '色の出典。currentは周囲のテキストの色を継承します。',
      },
    },
    statistic: {
      api: {
        'statistic-animation-options.properties.from.description':
          '初回のデジタルアニメーションの初期値。',
        'statistic-animation-options.properties.duration.description':
          '初回のアニメーションの長さはミリ秒単位で、デフォルトでは560ミリ秒のアニメーショントークンが使用されます。',
        'statistic-animation-options.properties.update-duration.description':
          '後続の数値変化のアニメーションの持続時間はミリ秒単位で、デフォルトでは360ミリ秒のアニメーショントークンが使用されます。',
        'statistic-props.properties.label.description': '指標のアクセス可能なタグ。',
        'statistic-props.properties.value.description':
          '表示される指標の数値には、ゼロの値も表示されます。',
        'statistic-props.properties.animation.description':
          '限定的数值でアニメーションを有効にし、減速効果のあるトークンを使用し、動的効果の減少に関する設定に従ってください。',
        'statistic-props.properties.formatter.description':
          '数値をフォーマット化し、アニメーションの中間値を設定します。valueは数字を渡し、単位はsuffixで指定されます。',
        'statistic-props.properties.prefix.description': '数値の前の内容、例えば通貨記号など。',
        'statistic-props.properties.suffix.description':
          '数値の後ろに来る内容、例えば単位などです。',
        'statistic-props.properties.trend.description':
          '変化内容については、通常、Statistic.Trendというコンパニオを使用します。',
        'statistic-props.properties.description.description': '指標の補助説明。',
        'statistic-props.properties.loading.description':
          'Skeletonを使用して数値を置き換え、aria-busyの状態を設定します。',
        'statistic-value-props.properties.value.description':
          'コンバインスロッチの値。明示的な子供の優先度。',
        'statistic-value-props.properties.animation.description':
          '選択可能な数字アニメーションは、Statistic.Rootの動作と一致します。',
        'statistic-value-props.properties.formatter.description':
          '数値をフォーマット化し、アニメーションの中間値を設定します。',
        'statistic-trend-props.properties.direction.description':
          '変化の方向、およびセマンティックの色をそれぞれ設定します。',
        'statistic-trend-props.properties.intent.description':
          '変化する意味：正の方向、負の方向、または中性の方向。',
      },
    },
    steps: {
      api: {
        'steps-props.properties.orientation.description': '順序良く並べられた手順の方向性。',
        'steps-item-props.properties.status.description': '業務によって制御される進捗状態です。',
        'steps-trigger-props.description':
          '文字ボタンをデフォルトで使用します。純粋なアイコンフィルターの場合は、アバンダントネームを必ず指定してください。',
        'steps-trigger-props.properties.children.description':
          '操作可能なテキストラベル。  \nボタンに表示される唯一のアイコン。',
        'steps-trigger-props.properties.icon-only.description':
          'デフォルトのテキストボタンのレイアウトを保持します。  \n操作アイコンのみを含む、コンパクトなコントロールを表示します。',
        'steps-trigger-props.properties.shape.description':
          'テキストボタンは、アイコンボタンの幾何学的形状を使用していません。  \nアイコンボタンの幾何学的形状のみを使用しています。',
        'steps-trigger-props.properties.leading-icon.description': 'タグの前にある装飾内容。',
        'steps-trigger-props.properties.trailing-icon.description': 'タグ後の装飾内容。',
        'steps-trigger-props.properties.variant.description': 'ボタンの視覚的スタイル。',
        'steps-trigger-props.properties.size.description': 'ボタンの視覚的なサイズ。',
        'steps-trigger-props.properties.aria-label.description':
          '現在の要素のアクセス可能な名称です。  \n操作に目立つテキストがない場合は、必ずアクセス可能な名称を指定する必要があります。',
      },
    },
    surface: {
      api: {
        'surface-radius.description':
          '現在、Radius Foundationという鍵があり、これはUIの利用者に向けて、軽量なインターフェースを提供しています。',
        'surface-background.description':
          '単に背景を装飾するためにのみ使用されます。意味のある画像コンテンツには、img要素を使用すべきです。',
        'surface-background.properties.type.description':
          'CSSの色、グラデーション、または装飾用の画像を選択してください。',
        'surface-props.properties.tone.description': '意味の表面の色。',
        'surface-props.properties.material.description':
          '表面のスタイルは、色調や背景とは独立しています。',
        'surface-props.properties.background.description':
          '素材の下に選択可能な装飾背景があります。画像は重複しません。',
        'surface-props.properties.elevation.description': '現在のテーマの適応レベル。',
        'surface-props.properties.radius.description': '現在は丸角のトークンがあります。',
        'surface-props.properties.border.description':
          '意味の枠組み。glassの値はデフォルトでs subtleです。他の素材の場合はデフォルトでnoneです。',
      },
    },
    switch: {
      api: {
        'switch-props.properties.appearance.description':
          '標準的なカプセル型スイッチやコンソールのプッシュボタンの外観です。',
        'switch-props.properties.size.description': 'デフォルトのコンパクトなビジュアルサイズ。',
        'switch-props.properties.checked-content.description':
          '選択された時、スイッチ内部に表示される装飾内容です。',
        'switch-props.properties.unchecked-content.description':
          '選択されていない場合、スイッチ内部に表示される装飾内容。',
        'switch-props.properties.children.description':
          'スイッチコントロールの隣にある、選択可能な表示可能なタブ。',
        'switch-props.properties.class-name.description':
          'Switchのルートタグに適用されるカスタムクラス。',
        'switch-props.properties.on-checked-change.description':
          '選択状態が変わったときに呼び出されます。',
      },
    },
    table: {
      api: {
        'table-props.properties.density.description':
          'セルパディングと、最小ヘッダー/ボディ行の高さ。',
        'table-props.properties.border.description':
          'フレームのスタイル。separatorsは隣接する行を区切るだけで、外側の境界線は描かれません。',
        'table-props.properties.header-dividers.description':
          '列のタイトル間の短い縦線の区切り線は、デフォルトで表示されます。',
        'table-props.properties.resizable.description':
          'すべての列での指標のドラッグやキーボードによる列の幅調整を一元化し、デフォルトではこの機能はオフになっています。',
        'table-props.properties.min-column-width.description':
          '列の幅を調整する際に許容される最小ピクセル幅。',
        'table-props.properties.max-column-width.description':
          '列の幅を調整する際に許容される最大ピクセル幅です。デフォルトでは制限がありません。',
        'table-props.properties.column-widths.description':
          '表示される列の順序に従って、制御される列の幅を設定します。ドラッグを解除した後でも、この設定は有効です。',
        'table-props.properties.on-column-widths-change.description':
          'マウスやキーボードを使って列の幅を調整した後に発動します。列の表示や順序は、使用する側が管理します。',
        'table-props.properties.striped.description': '表の主体行の背景を交互に表示します。',
        'table-props.properties.hoverable.description': '高くなったポインターが浮かぶ行。',
        'table-props.properties.sticky-header.description':
          '列のタイトルを、最も近いスクロール視界内に固定します。',
        'table-fixed-cell-props.properties.fixed.description':
          'セルを、スクロール視界のロジカルな開始側または終了側に固定します。',
        'table-fixed-cell-props.properties.sticky-offset.description':
          '同側の前置固定列の累計幅、単位はピクセルです。',
        'table-sort-button-props.properties.sort-mode.description':
          '矢印のようなものと、3状態のサイクル、または単一の矢印がその方向を切り替えるようなものです。',
        'table-sort-button-props.properties.direction.description': '制御された順序の方向。',
        'table-sort-button-props.properties.default-direction.description':
          '非制御モード下の初期の順序の方向。',
        'table-sort-button-props.properties.directions.description':
          'ソート方向のループの順序は、最終的には未ソートの状態に戻ります。昇順または降順のどちらかのみを含むことができます。',
        'table-sort-button-props.properties.on-direction-change.description':
          'リクエストのループの中で次に来る順序の方向。',
        'table-header-sort-control.properties.enabled.description':
          '表示の並べ替えボタンを表示します。オフの状態でも矢印の形を保持します。デフォルトは「true」です。',
        'table-header-sort-control.properties.mode.description':
          'アレイド型の形状と切り替えの順序は、デフォルトでは both です。',
        'table-header-sort-control.properties.direction.description':
          '制御された並べ替え方向。これは表のヘッダーにある aria-sort にマップされます。デフォルトでは none です。',
        'table-header-sort-control.properties.on-direction-change.description':
          'リクエストの順序の方向が変わったときに呼び出されます。データの排序は利用者が管理します。',
        'table-header-controls.properties.layout.description':
          'タイトルは始めの側に固定されます。または、タイトルとコントロールを一つの全体として配置します。',
        'table-header-controls.properties.align.description':
          '残りのスペースにあるコントロールを整列させるか、タイトルとコントロールの全体を整列させます。デフォルトでは「end」となります。',
        'table-header-controls.properties.sort.description':
          'ソートコントロール；省略された場合やfalseの場合は非表示になります。',
        'table-header-controls.properties.filter.description':
          'フィルタリングの制御：列の名前がそのラベルを提供します。省略されたり、偽の値を与えた場合は、その列は表示されません。',
        'table-header-controls.properties.search.description':
          'クエリコントロールでは、列名が自動的にタグとして表示されます。省略またはfalseの場合は、非表示になります。',
        'table-head-props.properties.controls.description':
          '一貫した設定によるソート、フィルタリング、クエリの処理方法。順序は固定されており、共通のコントロールグループの配置方法も同じです。',
        'table-head-props.properties.min-width.description':
          '現在の最小調整幅は、表のデフォルト値をカバーします。',
        'table-head-props.properties.max-width.description':
          '現在の列の最大調整幅は、表のデフォルト値を上回ります。',
        'table-head-props.properties.align.description':
          'controlsが提供されない場合は、タイトルは自動的に整列されます。controlsalignが提供された後は、controlsalignによって整列が統一されます。',
        'table-head-props.properties.fixed.description':
          'セルを、スクロール視界のロジカルな開始側または終了側に固定します。',
        'table-head-props.properties.sticky-offset.description':
          '同側の前置固定列の累計幅、単位はピクセルです。',
        'table-cell-props.properties.align.description':
          '論理的な方向の配置方法では、数字の列には「end」を使用します。',
        'table-cell-props.properties.fixed.description':
          'セルを、スクロール視界のロジカルな開始側または終了側に固定します。',
        'table-cell-props.properties.sticky-offset.description':
          '同側の前置固定列の累計幅、単位はピクセルです。',
        'table-row-props.properties.selected.description':
          '利用者が制御する選択された外観には、データグリッドの選択セマンティックは追加されません。',
        'table-filter-option.properties.value.description': '選択肢の唯一の値。',
        'table-filter-option.properties.label.description':
          '選択可能なフィルターオプションの表示ラベル。',
        'table-filter-option.properties.disabled.description':
          '有効にすると、互いの操作が禁止されます。',
        'table-filter-props.properties.tooltip.description':
          'ヒントの内容については、デフォルトで「フィルタリング」という共通のテキストを使用します。falseの場合は、ヒントを隠します。',
        'table-filter-props.properties.size.description':
          '確定とリセットの操作ボタンのサイズを決めます。',
        'table-filter-props.properties.label.description':
          'スクリーンショットやポップアップメニューでアクセス可能な列名を選択するために使用されます。',
        'table-filter-props.properties.options.description': 'チェックできるオプション。',
        'table-filter-props.properties.value.description':
          '制御された有効なフィルタリング値。空の配列はフィルタリングしないことを意味します。',
        'table-filter-props.properties.default-value.description':
          '非制御モードで初期に有効になるフィルタリング値。',
        'table-filter-props.properties.on-value-change.description':
          '確認またはリセット時にトリガーされます。下矢印を選択することで、下書き値のみを変更することができます。',
        'table-filter-props.properties.disabled.description': 'フィルタリングの入力を無効にする。',
        'table-filter-props.properties.class-name.description':
          'フィルタリングのルートノードに適用されるカスタムクラス名。',
        'table-selection-option.properties.key.description': 'カスタム操作の安定性情報。',
        'table-selection-option.properties.label.description': 'メニュー項目の内容。',
        'table-selection-option.properties.on-select.description':
          '現在のページで選択可能なキーと既に選択されているキーに基づき、新しい選択肢を表示します。',
        'table-selection-option.properties.disabled.description': 'この操作を使用禁止します。',
        'table-selection-props.properties.row-keys.description':
          '現在のページで選択可能な行のキーは、表示順に並べられています。無効な行は除外されます。',
        'table-selection-props.properties.value.description':
          '制御された選択されたキーには、他のページの選択肢が含まれていることがあります。',
        'table-selection-props.properties.default-value.description':
          '非制御モード下での初期に選択されたキー。',
        'table-selection-props.properties.on-value-change.description':
          'チェックボックスやメニューの操作によって選択が変わったときに、一度トリガーされます。',
        'table-selection-props.properties.selections.description':
          '選択可能なバッチメニュー。trueの場合、全選択、非選択、クリア機能が提供されます。配列を使用して、内蔵操作やカスタム操作を並べ替えることができます。falseまたは空の配列の場合は、矢印が隠れます。',
        'table-selection-props.properties.label.description':
          'ページ全体を選択できるチェックボックスのアクセス可能な名称。',
        'table-selection-props.properties.menu-label.description':
          '一括で選択できる、アクセス可能なメニューのエントリーナンバー。',
        'table-selection-props.properties.disabled.description':
          'チェックボックスとメニューを無効にする。現在のページに選択可能な行がない場合も、これらは無効になる。',
        'table-search-props.properties.label.description':
          'クリック可能なボタンや入力フィールドにアクセス可能な列名を使用します。',
        'table-search-props.properties.value.description': '制御された、有効なテキストの照会。',
        'table-search-props.properties.default-value.description':
          '非制御モードで初期に有効になるクエリテキスト。',
        'table-search-props.properties.on-value-change.description':
          'クエリを送信するか、クリアする際にトリガーされます。',
        'table-search-props.properties.placeholder.description':
          'オプションの入力フィールドの空欄文。',
        'table-search-props.properties.tooltip.description':
          'カスタムプロンプトテキスト；falseはプロンプトを隠します。',
        'table-search-props.properties.size.description':
          'クエリコントロールのサイズを確認します。デフォルトは「small」です。',
        'table-search-props.properties.action-size.description':
          '検索ポップアップ層のボタンのサイズ。',
        'table-search-props.properties.disabled.description': 'クエリの入力を禁止します。',
      },
    },
    tabs: {
      api: {
        'tabs-props.properties.variant.description': 'タグリストの視覚的スタイル。',
        'tabs-props.properties.align.description': 'タブページがリスト内で水平に整列される方法。',
        'tabs-props.properties.class-name.description':
          'タブのルートノードに適用されるカスタムクラス。',
        'tabs-props.properties.default-value.description':
          '非制御モードで初期にアクティブになったタブの値。',
        'tabs-props.properties.children.description':
          'タグコントロールおよびそれに関連するパネル。',
        'tabs-props.properties.value.description': '制御されたアクティブなタブページの値。',
        'tabs-props.properties.on-value-change.description':
          'タブページがアクティブになると、呼び出されます。',
        'tabs-props.properties.addable.description':
          '編集可能なカードタブページについて、tablistの末尾に操作を追加します。',
        'tabs-props.properties.on-add.description':
          'タブページを追加する操作が実行される際に呼び出されます。',
        'tabs-props.properties.add-label.description':
          '純粋なアイコンの追加操作における、使いやすい名称です。',
        'tab-list-props.properties.class-name.description':
          'TabListの根ノードに適用されるカスタムクラスです。',
        'tab-props.properties.children.description': 'タブのラベルが表示されています。',
        'tab-props.properties.icon.description':
          'タブのタブの前にある、選択可能な装飾アイコンです。',
        'tab-props.properties.tab-class-name.description':
          'フォーカス可能なタブのボタンのビジネスクラス名です。',
        'tab-props.properties.label-class-name.description': 'タグスロットのビジネスクラス名です。',
        'tab-props.properties.class-name.description':
          'タグエントリのパッケージ要素に適用されるカスタムクラス。',
        'tab-props.properties.value.description': 'このタブレットを、そのパネルと関連付ける値。',
        'tab-props.properties.closable.description':
          'カードタブページで、ポインターの表示を閉じる操作を行い、Deleteキーを有効にします。',
        'tab-props.properties.on-close.description':
          '閉じる操作が実行される際には、このタブの値を呼び出します。',
        'tab-props.properties.close-label.description':
          '純粋なアイコンの閉じる操作のための、使いやすい名称です。',
        'tab-panel-props.properties.class-name.description':
          'TabPanelのルートノードに適用されるカスタムクラス。',
        'tab-panel-props.properties.value.description': 'このパネルのタブの値を制御します。',
      },
    },
    tag: {
      api: {
        'tag-props.properties.intent.description': '意味のある色のスタイル。',
        'tag-props.properties.variant.description': '表面のスタイル。',
        'tag-props.properties.size.description': 'コンパクトな視覚サイズ。',
        'tag-props.properties.icon.description': '装飾性のプレースホールアイコン。',
        'tag-props.properties.closable.description':
          'キーボードでのアクセスが可能なコントロールの表示。',
        'tag-props.properties.disabled.description':
          'このタブレットを操作できる状態では、コントロールを無効にすることができます。',
        'tag-props.properties.close-label.description': 'コントロールのアバンダント名を閉じます。',
        'tag-props.properties.on-close.description':
          '利用者への通知：タグは自動的に削除されません。',
      },
    },
    timeline: {
      api: {
        'timeline-props.properties.size.description': '視覚的な距離。',
        'timeline-item-props.properties.status.description': '事件の進行状況の表示方法。',
      },
    },
    'time-picker': {
      api: {
        'time-picker-props.properties.loop.description':
          'キーボードのナビゲーションは、最初と最後の選択肢の間を循環し、スクロールボタンはリストの端で循環します。',
        'time-picker-props.properties.show-seconds.description':
          '秒の列を表示するかどうか。設定されていない場合は、値やステップの精度に基づいて自動的に推測されます。',
        'time-picker-props.properties.show-clear.description':
          '表示されている空き操作については、必須項目は削除できません。',
        'time-picker-props.properties.show-confirm.description':
          '表示が閉じられたことを確認し、値を選択した後も即座に更新されます。',
        'time-picker-props.properties.size.description': '視覚的密度。',
        'time-picker-props.properties.value.description':
          '制御されたローカルタイム、形式はHH:mmまたはHH:mm:ssです。タイムゾン変換は行われません。',
        'time-picker-props.properties.default-value.description':
          '初期のローカルタイム。空文字列は値がないことを表します。',
        'time-picker-props.properties.on-value-change.description':
          '生まれ時の編集で値が変更される際に呼び出されます。これには、データのクリアも含まれます。',
      },
    },
    toast: {
      api: {
        'toast-props.properties.timer-key.description':
          'キーを変更すると通知を再マウントせずに自動終了のタイマーをリセットします。',
        'toast-root-props.properties.timer-key.description':
          'キーを変更すると通知を再マウントせずに自動終了のタイマーをリセットします。',
        'toast-options.properties.id.description':
          '同じ ID で通知を置き換え、タイマーをリセットします。',
        'toast-options.properties.description.description': 'メッセージの下に表示する補足情報。',
        'toast-options.properties.appearance.description':
          'パネル形式の通知または内容に合わせたコンパクトな通知。',
        'toast-options.properties.priority.description': '読み上げの優先度。',
        'toast-options.properties.duration.description':
          '自動で閉じるまでのミリ秒数。0 で表示を維持します。',
        'toast-options.properties.icon.description':
          'ステータスアイコンを置き換えます。false で非表示にします。',
        'toast-options.properties.intent.description': 'アイコンとアクセントカラーを決める状態。',
        'toaster-props.properties.manager.description':
          '通知スタックごとにレンダーの外か状態の初期化関数でマネージャーを一度だけ作成します。',
        'toaster-props.properties.placement.description': 'ビューポート内の通知スタックの位置。',
        'toaster-props.properties.portal.description':
          'テーマと方向を維持してレイアウトの外に通知を表示します。false でインライン表示します。',
        'toaster-props.properties.hotkey.description': '通知領域にフォーカスを移すショートカット。',
        'toast-provider-props.properties.children.description':
          'このプロセッサの通知や表示領域を共有します。',
        'toast-provider-props.properties.hotkey.description':
          'メッセージウィンドウに焦点を当てるためのキーボードショートカット。',
        'toast-props.properties.intent.description': 'アイコンと強調色の意味的な状態を決定します。',
        'toast-props.properties.appearance.description':
          'メッセージカードや、内容の幅に応じて表示されるコンパクトなフィードバック。',
        'toast-props.properties.icon.description':
          'カバー状態のアイコン；falseを使用してアイコンを隠します。',
        'toast-props.properties.open.description': '制御された表示状態。',
        'toast-props.properties.default-open.description': 'openされていない時の初期表示状態。',
        'toast-props.properties.on-open-change.description':
          'コンポーネントの開閉を要求する際に呼び出されます。',
        'toast-props.properties.duration.description':
          '自動閉じるための遅延時間。単位はミリ秒です。0を使用すると、メッセージが開いたままになります。',
        'toast-props.properties.priority.description': '放送の優先度。',
        'toast-root-props.properties.intent.description':
          'アイコンと強調色の意味的な状態を決定します。',
        'toast-root-props.properties.appearance.description':
          'メッセージカードや、内容の幅に応じて表示されるコンパクトなフィードバック。',
        'toast-root-props.properties.icon.description':
          'カバー状態のアイコン；falseを使用してアイコンを隠します。',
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
          'メッセージをページのレイアウト外にマウントし、テーマや方向を継承します。falseに設定すると、元の位置でレンダリングされます。',
        'toast-viewport-props.properties.placement.description': '通知スタックが視界内での位置。',
      },
    },
    toolbar: {
      api: {
        'toolbar-props.description':
          '名称が付けられた独立した操作エリアがあり、単一のタブの固定点や方向キーによるナビゲーションがサポートされています。',
        'toolbar-props.properties.loop.description':
          '方向キーを、最後に残っている利用可能なコントロールから最初のコントロールに戻します。',
        'toolbar-props.properties.size.description':
          'グループ内のボタンの共通のサイズ。ボタンに明示的に指定されたサイズが優先されます。',
        'toolbar-props.properties.layout.description':
          'Customを使用すると、既存のレイアウトスタイルを完全に保持できます。',
        'toolbar-props.properties.orientation.description': 'コントロールの配置方向。',
        'toolbar-props.properties.align.description': '主軸の合わせ方。',
        'toolbar-props.properties.gap.description':
          'コントロール間のスペースを決定するためのトークンです。',
        'toolbar-props.properties.render.description':
          'Surfaceやその他のdivコンポーネントを使用して根本ノードを再利用する場合、DOMのサイズは増加しません。',
      },
    },
    tooltip: {
      api: {
        'tooltip-content-props.properties.align-offset.description':
          '画面内に収める前の交差軸の調整量（ピクセル）。正の値で右または下に移動します。',
        'tooltip-provider-props.properties.open-delay.description':
          'ホバー時の既定の遅延（ミリ秒）。キーボードフォーカスではすぐに開きます。',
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
        'tooltip-provider-props.properties.children.description':
          'これらのデフォルトのテキストヒントを共有します。',
        'tooltip-provider-props.properties.size.description':
          '後代が表示するデフォルトの内容の密度も、コントロール内に内包されているヒントにも適用されます。',
        'tooltip-provider-props.properties.arrow.description':
          '後代は、三角矢印を表示するかどうかをデフォルトで選択できます。',
        'tooltip-trigger-props.properties.variant.description': '内蔵ボタンの視覚的スタイル。',
        'tooltip-trigger-props.properties.size.description': '内蔵コントロールのサイズ仕様。',
        'tooltip-trigger-props.properties.render.description':
          '提供されているすべての属性とrefを、ネイティブボタンに転送します。',
        'tooltip-content-props.properties.size.description':
          '内容の密度は、Tooltip.Triggerのボタンのサイズとは独立して設定されます。',
        'tooltip-content-props.properties.arrow.description':
          'トリガーを指す装飾アレイを表示します。',
        'tooltip-content-props.properties.tone.description':
          'テーマに合わせたセマンティックカラーを設定します。',
        'tooltip-content-props.properties.anchor-ref.description':
          '指定可能な位置情報の要素があります。ハイライト表示、フォーカス表示、およびアンビリッチ機能は、引き続きトリガーボタンによって処理されます。',
        'tooltip-content-props.properties.placement.description':
          'テキストの提示における優先の方向と配置方法。',
        'tooltip-content-props.properties.offset.description':
          'トリガーとフルーム間のピクセル間隔。',
      },
    },
    tree: {
      api: {
        'tree-props.properties.size.description': '行の密度。',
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
  } satisfies ApiDescriptionResources,
};
