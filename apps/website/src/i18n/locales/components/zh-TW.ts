import type { ApiDescriptionResources } from '../../api-description-resources';

export const messages = {
  components: {
    kbd: {
      api: {
        'kbd-props.properties.size.description': '按鍵尺寸。',
        'kbd-group-props.properties.size.description': '組合快速鍵中按鍵的預設尺寸。',
      },
    },
    accordion: {
      api: {
        'accordion-props.properties.type.description':
          'single 只展開一項，multiple 使用展開項的值陣列。',
        'accordion-props.properties.value.description':
          '受控的展開條目值。全部條目關閉時使用空字串。\n受控的展開條目值。',
        'accordion-props.properties.default-value.description':
          '非受控模式下最初展開的條目值。\n非受控模式下最初展開的條目值。',
        'accordion-props.properties.on-value-change.description':
          '展開條目變化時呼叫。\n展開條目變化時呼叫。',
        'accordion-props.properties.heading-level.description': '各條目標題區使用的標題層級。',
        'accordion-props.properties.size.description': '所有條目共享的視覺密度。',
        'accordion-props.properties.variant.description': 'Theme Contract 表面樣式。',
        'accordion-root-props.properties.type.description':
          'single 只展開一項，multiple 使用展開項的值陣列。',
        'accordion-root-props.properties.value.description':
          '受控的展開條目值。全部條目關閉時使用空字串。\n受控的展開條目值。',
        'accordion-root-props.properties.default-value.description':
          '非受控模式下最初展開的條目值。\n非受控模式下最初展開的條目值。',
        'accordion-root-props.properties.on-value-change.description':
          '展開條目變化時呼叫。\n展開條目變化時呼叫。',
        'accordion-root-props.properties.heading-level.description': '各條目標題區使用的標題層級。',
        'accordion-root-props.properties.size.description': '所有條目共享的視覺密度。',
        'accordion-root-props.properties.variant.description': 'Theme Contract 表面樣式。',
        'accordion-item-props.properties.value.description': '用於與根節點協調此條目的穩定值。',
        'accordion-item-props.properties.disabled.description':
          '阻止切換此條目，並在方向鍵導覽時跳過它。',
        'accordion-trigger-props.properties.children.description': '可見的標題和觸發內容。',
        'accordion-trigger-props.properties.icon.description': '顯示預設 Virgo 箭頭指示器。',
        'accordion-trigger-props.properties.render.description':
          '渲染自定義按鈕，轉發全部提供的屬性與 ref。',
      },
    },
    alert: {
      api: {
        'alert-props.properties.intent.description': '語義狀態樣式。',
        'alert-props.properties.variant.description': '表面樣式。',
        'alert-props.properties.icon.description':
          '覆蓋 Alert.Icon 渲染的狀態圖示。使用 false 隱藏圖示。',
        'alert-root-props.properties.intent.description': '語義狀態樣式。',
        'alert-root-props.properties.variant.description': '表面樣式。',
        'alert-root-props.properties.icon.description':
          '覆蓋 Alert.Icon 渲染的狀態圖示。使用 false 隱藏圖示。',
        'alert-close-props.properties.on-click.description':
          '通知使用方；Alert.Close 不會自行移除 Alert。',
      },
    },
    avatar: {
      api: {
        'avatar-props.properties.src.description': '表示身份的影象來源。',
        'avatar-props.properties.alt.description': '影象的無障礙替代文字。裝飾影象使用空字串。',
        'avatar-props.properties.fallback.description': '未提供影象或載入失敗時顯示的內容。',
        'avatar-props.properties.size.description': 'Avatar 尺寸。',
        'avatar-props.properties.shape.description': 'Avatar 輪廓。',
        'avatar-props.properties.loading.description': '原生影象載入行為。',
      },
    },
    badge: {
      api: {
        'badge-props.properties.count.description': '數字或簡短文字內容。',
        'badge-props.properties.max.description': '顯示的數字計數上限。',
        'badge-props.properties.show-zero.description': '計數為零時仍顯示。',
        'badge-props.properties.dot.description': '顯示狀態圓點，替代計數內容。',
        'badge-props.properties.animation.description':
          '圓點動畫。預設靜態；breathe 開啟呼吸效果。計數不參與動畫，系統啟用減少動態效果時自動停止。',
        'badge-props.properties.intent.description': '語義顏色。',
        'badge-props.properties.children.description':
          '可選宿主元素。沒有 children 時，Badge 行內渲染。',
      },
    },
    breadcrumb: {
      api: {
        'breadcrumb-props.properties.class-name.description': '應用到麵包屑導覽的自定義 class。',
        'breadcrumb-props.properties.children.description': '按路徑順序渲染的麵包屑條目。',
        'breadcrumb-props.properties.separator.description': '條目之間的裝飾內容。',
        'breadcrumb-item-props.properties.children.description':
          '可見條目內容，包括動態 ReactNode 值。',
        'breadcrumb-item-props.properties.icon.description': '條目內容之前的可選裝飾圖示。',
        'breadcrumb-item-props.properties.class-name.description':
          '應用到連結或當前頁面元素的自定義 class。',
        'breadcrumb-item-props.properties.render.description':
          '路由適配函式，需要將屬性、內容和 ref 轉發給原生連結。',
        'breadcrumb-item-props.properties.href.description': '原生連結目標。',
      },
    },
    button: {
      api: {
        'text-button-props.properties.children.description': '操作的可見文字標籤。',
        'text-button-props.properties.icon-only.description': '保留預設文字按鈕版面配置。',
        'text-button-props.properties.shape.description': '文字按鈕不支援純圖示形狀。',
        'text-button-props.properties.leading-icon.description': '標籤之前的裝飾內容。',
        'text-button-props.properties.trailing-icon.description': '標籤之後的裝飾內容。',
        'text-button-props.properties.variant.description': '按鈕視覺樣式。',
        'text-button-props.properties.size.description': '按鈕視覺尺寸。',
        'icon-only-button-props.properties.icon-only.description':
          '渲染緊湊控制元件，子內容為操作圖示。',
        'icon-only-button-props.properties.aria-label.description':
          '操作沒有可見文字標籤，因此必須提供無障礙名稱。',
        'icon-only-button-props.properties.children.description': '按鈕唯一可見內容中的圖示。',
        'icon-only-button-props.properties.shape.description': '純圖示按鈕形狀。',
        'icon-only-button-props.properties.leading-icon.description':
          '純圖示模式下不支援後置圖示。',
        'icon-only-button-props.properties.trailing-icon.description':
          '純圖示模式下不支援後置圖示。',
        'icon-only-button-props.properties.variant.description': '按鈕視覺樣式。',
        'icon-only-button-props.properties.size.description': '按鈕視覺尺寸。',
        'button-props.description':
          '純圖示按鈕必須提供 aria-label，可設定 shape。文字按鈕可設定 leadingIcon 與 trailingIcon。',
        'button-props.properties.children.description':
          '操作的可見文字標籤。\n按鈕唯一可見內容中的圖示。',
        'button-props.properties.icon-only.description':
          '保留預設文字按鈕版面配置。\n渲染緊湊控制元件，子內容為操作圖示。',
        'button-props.properties.shape.description': '文字按鈕不支援純圖示形狀。\n純圖示按鈕形狀。',
        'button-props.properties.leading-icon.description': '標籤之前的裝飾內容。',
        'button-props.properties.trailing-icon.description': '標籤之後的裝飾內容。',
        'button-props.properties.variant.description': '按鈕視覺樣式。',
        'button-props.properties.size.description': '按鈕視覺尺寸。',
        'button-props.properties.aria-label.description':
          '定義當前元素的文字標籤。\n操作沒有可見文字標籤，因此必須提供無障礙名稱。',
        'button-group-props.description': '組合相關的獨立操作，不管理共同的選中值。',
        'button-group-props.properties.variant.description':
          '按鈕保留間隔或連線相鄰邊緣。相連模式使用直接 Button 子元素。',
        'button-group-props.properties.size.description':
          '組內按鈕的共同尺寸，按鈕顯式指定的尺寸優先。',
        'button-group-props.properties.layout.description':
          '使用 custom 完整保留現有版面配置樣式。',
        'button-group-props.properties.orientation.description': '控制元件排列方向。',
        'button-group-props.properties.align.description': '主軸對齊方式。',
        'button-group-props.properties.gap.description': '控制元件之間使用的間距 token。',
        'button-group-props.properties.render.description':
          '透過 Surface 或其他 div 元件複用根節點，不增加 DOM 包裹。',
      },
    },
    calendar: {
      api: {
        'calendar-header-render-props.properties.month.description':
          '當前顯示的月份，格式為 YYYY-MM。',
        'calendar-header-render-props.properties.mode.description': '面板顯示日期或全年月份。',
        'calendar-header-render-props.properties.disabled.description': '啟用後禁止互動。',
        'calendar-header-render-props.properties.min-month.description':
          '頁頭可以導覽到的最早月份。',
        'calendar-header-render-props.properties.max-month.description':
          '頁頭可以導覽到的最晚月份。',
        'calendar-header-render-props.properties.on-month-change.description':
          '請求切換到指定月份，不改變選中日期。',
        'calendar-header-render-props.properties.on-mode-change.description':
          '請求在日期和月份網格間切換。',
        'calendar-props.properties.size.description': '視覺密度。',
        'calendar-props.properties.fullscreen.description':
          '鋪滿容器，提供寬敞的日期單元格和年/月切換控制元件。',
        'calendar-props.properties.value.description':
          '所選日期，格式為 YYYY-MM-DD，空字串表示未選擇。',
        'calendar-props.properties.default-value.description': '初始所選日期。',
        'calendar-props.properties.on-value-change.description': '選擇啟用的日期時呼叫。',
        'calendar-props.properties.month.description': '受控的顯示月份，格式為 YYYY-MM。',
        'calendar-props.properties.default-month.description':
          '初始月份，預設使用所選日期或今天所在的月份。',
        'calendar-props.properties.on-month-change.description': '請求月份導覽時呼叫。',
        'calendar-props.properties.mode.description': '受控的面板模式：日期網格或十二個月的網格。',
        'calendar-props.properties.default-mode.description': '初始面板模式。',
        'calendar-props.properties.on-mode-change.description': '面板模式變化時呼叫。',
        'calendar-props.properties.render-header.description':
          '自定義頭部，保留面板狀態和導覽約束。',
        'calendar-props.properties.render-date-content.description':
          '在日期數字下方追加非互動內容。',
        'calendar-props.properties.highlight-range.description':
          '高亮包含起止日期的區間，不改變單日選擇值。',
        'calendar-props.properties.min.description': '最早可選日期，包含該日期。',
        'calendar-props.properties.max.description': '最晚可選日期，包含該日期。',
        'calendar-props.properties.is-date-unavailable.description':
          '由使用方指定額外的不可用日期。',
        'calendar-props.properties.locale.description':
          '用於月份、星期和日期名稱的 Intl 區域設定。',
        'calendar-props.properties.week-starts-on.description':
          '每週的第一天，從 0（週日）到 6（週六）。',
        'calendar-props.properties.show-outside-days.description': '顯示相鄰月份的日期。',
        'calendar-props.properties.fixed-weeks.description':
          '固定顯示六行周；設為 false 時只顯示當前月份需要的行數。',
        'calendar-props.properties.disabled.description': '禁用所有選擇與鍵盤導覽。',
        'calendar-props.properties.read-only.description': '允許導覽，同時阻止選擇。',
        'calendar-props.properties.auto-focus.description':
          '掛載時聚焦啟用的所選日期或第一個可用日期。',
        'calendar-props.properties.previous-month-content.description': '上個月按鈕的裝飾內容。',
        'calendar-props.properties.next-month-content.description': '下個月按鈕的裝飾內容。',
        'calendar-props.properties.previous-month-label.description': '本地化的上個月按鈕標籤。',
        'calendar-props.properties.next-month-label.description': '本地化的下個月按鈕標籤。',
        'calendar-props.properties.previous-year-label.description': '本地化的上一年按鈕標籤。',
        'calendar-props.properties.next-year-label.description': '本地化的下一年按鈕標籤。',
      },
    },
    card: {
      api: {
        'card-props.properties.variant.description': '對映到現有 Surface token 的結構樣式。',
        'card-props.properties.size.description': '內部間距比例。',
        'card-root-props.properties.variant.description': '對映到現有 Surface token 的結構樣式。',
        'card-root-props.properties.size.description': '內部間距比例。',
        'card-title-props.properties.as.description': '由使用方選擇標題層級，預設使用中性 div。',
      },
    },
    carousel: {
      api: {
        'carousel-item-props.properties.index.description': '受控的從 0 開始的頁碼。',
        'carousel-state.properties.index.description': '當前幻燈片索引，從 0 開始。',
        'carousel-state.properties.count.description': '輪播的幻燈片總數。',
        'carousel-state.properties.layout.description': '實際使用的分頁或堆疊版面配置。',
        'carousel-state.properties.can-previous.description': '當前是否可以切換到上一張。',
        'carousel-state.properties.can-next.description': '當前是否可以切換到下一張。',
        'carousel-state.properties.auto-play.description': '是否啟用了自動播放。',
        'carousel-state.properties.playing.description': '當前是否正在自動切換。',
        'carousel-state.properties.paused.description': '是否已暫停自動播放。',
        'carousel-state.properties.set-paused.description': '暫停或恢復自動播放。',
        'carousel-state.properties.go-to.description': '跳轉到從 0 開始的幻燈片索引。',
        'carousel-state.properties.previous.description': '請求切換到上一張。',
        'carousel-state.properties.next.description': '請求切換到下一張。',
        'carousel-props.properties.size.description': '導覽、指示器與播放控制元件的尺寸。',
        'carousel-props.properties.motion.description': '頁面過渡方式；減少動態效果時禁用動畫。',
        'carousel-props.properties.arrows.description':
          '圓形上/下一頁按鈕，預設隱藏；也可設為懸停或焦點時顯示，或始終顯示。',
        'carousel-props.properties.stack-below.description':
          '視口寬度低於該畫素值時將所有頁面堆疊顯示。',
        'carousel-props.properties.count.description': '頁面數量。',
        'carousel-props.properties.index.description': '受控的從 0 開始的頁碼。',
        'carousel-props.properties.default-index.description': '初始頁碼。',
        'carousel-props.properties.on-index-change.description': '請求切換頁面時呼叫。',
        'carousel-props.properties.loop.description': '在首尾迴圈導覽。',
        'carousel-props.properties.auto-play.description':
          '啟用自動切換；懸停、焦點、拖動、隱藏文件或減少動態效果時暫停。',
        'carousel-props.properties.interval.description': '自動切換的間隔，單位毫秒。',
        'carousel-props.properties.draggable.description':
          '允許在非互動內容上透過滑鼠或觸控橫向拖動。',
        'carousel-props.properties.wheel.description':
          '啟用橫向觸控板與 Shift 滾輪導覽，保留縱向滾動。',
        'carousel-props.properties.layout.description': '分頁導覽或全部可訪問的堆疊內容。',
        'carousel-indicators-props.properties.variant.description':
          '可直接導覽的圓點或分段進度條。',
        'carousel-indicators-props.properties.placement.description':
          '將指示器放在常規文件流中，或視口內部的底部。',
        'carousel-indicators-props.properties.get-slide-label.description':
          '按從 0 開始的頁碼提供導覽按鈕的無障礙名稱。',
      },
    },
    checkbox: {
      api: {
        'checkbox-props.properties.children.description': '核取方塊旁的可選可見標籤。',
        'checkbox-props.properties.class-name.description':
          '應用到 Checkbox 根標籤的自定義 class。',
        'checkbox-props.properties.indeterminate.description': '將原生核取方塊顯示為部分選中狀態。',
        'checkbox-group-props.properties.value.description': '受控的選中值。',
        'checkbox-group-props.properties.default-value.description': '非受控模式下的初始選中值。',
        'checkbox-group-props.properties.on-value-change.description': '選中值變化時呼叫。',
        'checkbox-group-props.properties.name.description': '轉發到分組核取方塊的共享原生 name。',
        'checkbox-group-props.properties.disabled.description': '禁用分組中的所有核取方塊。',
        'checkbox-group-props.properties.children.description': '共享組選中值的核取方塊。',
      },
    },
    collapsible: {
      api: {
        'collapsible-props.properties.open.description': '受控的展開狀態。',
        'collapsible-props.properties.default-open.description': '非受控使用時的初始展開狀態。',
        'collapsible-props.properties.on-open-change.description': '展開狀態變化時呼叫。',
        'collapsible-root-props.properties.open.description': '受控的展開狀態。',
        'collapsible-root-props.properties.default-open.description':
          '非受控使用時的初始展開狀態。',
        'collapsible-root-props.properties.on-open-change.description': '展開狀態變化時呼叫。',
        'collapsible-content-props.properties.motion.description':
          '過渡內容的自然高度。collapse 保留收起內容以便反向過渡；收起內容不可互動。',
        'collapsible-content-props.properties.keep-mounted.description':
          '保留收起的內容供消費者製作動畫；內容不可互動，也不進入輔助技術樹。',
        'collapsible-trigger-props.properties.indicator.description':
          '自定義裝飾指示器；null 隱藏指示器。',
        'collapsible-trigger-props.properties.render.description':
          '渲染轉發所有原生屬性和 ref 的自定義按鈕。',
      },
    },
    'color-picker': {
      api: {
        'color-picker-panel-props.properties.align-offset.description':
          '限制浮層在可視範圍內之前的交叉軸位移量，單位為像素。正值向右或向下移動。',
        'color-picker-content-props.properties.align-offset.description':
          '限制浮層在可視範圍內之前的交叉軸位移量，單位為像素。正值向右或向下移動。',
        'color-picker-props.properties.size.description': '視覺密度。',
        'color-picker-props.properties.open.description': '受控的取色面板展開狀態。',
        'color-picker-props.properties.default-open.description': '取色面板的初始展開狀態。',
        'color-picker-props.properties.on-open-change.description': '取色面板開啟或關閉時呼叫。',
        'color-picker-props.properties.value.description':
          '受控的 sRGB 顏色，格式為 #rrggbb 或 #rrggbbaa。',
        'color-picker-props.properties.default-value.description': '初始顏色。',
        'color-picker-props.properties.on-value-change.description':
          '任一取色部件選擇有效 HEX 顏色時呼叫。',
        'color-picker-props.properties.name.description': '所選 HEX 顏色的原生表單名稱。',
        'color-picker-props.properties.disabled.description': '禁用取色控制元件與色板。',
        'color-picker-props.properties.read-only.description': '阻止顏色修改，同時保留當前表單值。',
        'color-picker-trigger-props.properties.variant.description':
          '內建緊湊色塊或固定寬度的色點與顏色值觸發器。',
        'color-picker-trigger-props.properties.value-label.description':
          '顯示自定義標籤（例如 currentColor），替代當前 HEX 值。',
        'color-picker-trigger-props.properties.render.description':
          '提供轉發原生屬性和 ref 的按鈕。',
        'color-picker-panel-props.properties.size.description': '內建面板控制元件的視覺密度。',
        'color-picker-panel-props.properties.variant.description':
          '內建簡潔 HEX 面板或完整 HEX/RGB 面板。',
        'color-picker-panel-props.properties.alpha.description': '顯示不透明度滑桿與百分比輸入。',
        'color-picker-panel-props.properties.labels.description':
          '內建面板控制元件的本地化無障礙名稱。',
        'color-picker-panel-props.properties.placement.description':
          '邏輯 Start/End 對齊跟隨觸發器的方向。',
        'color-picker-panel-props.properties.offset.description': '觸發器與面板間距，單位為畫素。',
        'color-picker-area-props.properties.saturation-label.description':
          '可獨立使用鍵盤的飽和度滑塊名稱。',
        'color-picker-area-props.properties.brightness-label.description':
          '可獨立使用鍵盤的明度滑塊名稱。',
        'color-picker-channel-field-props.properties.channel.description':
          '以 0 到 255 的整數編輯的 sRGB 通道。',
        'color-picker-content-props.properties.placement.description':
          '邏輯 Start/End 對齊跟隨觸發器的方向。',
        'color-picker-content-props.properties.offset.description':
          '觸發器與面板間距，單位為畫素。',
        'color-picker-hex-field-props.properties.letter-case.description':
          '顯示字母大小寫；提交顏色保持規範的小寫格式。',
        'color-picker-hex-field-props.properties.include-alpha.description':
          '文字是否包含透明度位元組；關閉時 RGB 編輯仍保留透明度。',
        'color-picker-swatch-props.properties.value.description':
          '此按鈕代表的 sRGB HEX 顏色，可包含透明度。',
        'color-picker-value-props.properties.letter-case.description': '顯示字母大小寫。',
      },
    },
    combobox: {
      api: {
        'combobox-props.properties.size.description': '輸入框與候選項的密度。',
        'combobox-props.properties.value.description': '選中的候選項值，空字串表示未選擇。',
        'combobox-props.properties.default-value.description': '初始選中值。',
        'combobox-props.properties.on-value-change.description':
          '選擇候選項或顯式清除時呼叫，輸入文字時不呼叫。',
        'combobox-props.properties.input-value.description': '當前輸入文字，與選中值相互獨立。',
        'combobox-props.properties.default-input-value.description': '自動補全場景的初始輸入文字。',
        'combobox-props.properties.on-input-value-change.description':
          '輸入文字變化或候選項填入輸入框時呼叫。',
        'combobox-props.properties.open.description': '受控浮層狀態。',
        'combobox-props.properties.default-open.description': '初始浮層狀態。',
        'combobox-props.properties.on-open-change.description': '請求開啟或關閉浮層時呼叫。',
        'combobox-props.properties.disabled.description': '禁用輸入、選擇和清除。',
        'combobox-props.properties.read-only.description':
          '保留輸入框的聚焦能力，同時阻止編輯與選擇。',
        'combobox-props.properties.name.description': '提交選中值的隱藏表單控制元件名稱。',
        'combobox-props.properties.should-filter.description':
          '使用方或遠端結果列表可以關閉客戶端篩選。',
        'combobox-props.properties.filter.description':
          '自定義同步篩選函式，預設使用忽略大小寫的子字串匹配。',
        'combobox-content-props.properties.portal.description': '渲染到 document body 的 Portal。',
        'combobox-content-props.properties.placement.description':
          '首選的邏輯方向浮層位置，碰撞處理可能翻轉或移動浮層。',
        'combobox-content-props.properties.offset.description': '輸入框與浮層之間的畫素間距。',
        'combobox-group-props.properties.label.description': '可見分組標題及無障礙名稱。',
        'combobox-option-props.properties.value.description': '唯一且非空的選中值。',
        'combobox-option-props.properties.text-value.description': '用於篩選及填入輸入框的純文字。',
        'combobox-option-props.properties.keywords.description': '額外搜尋詞。',
        'combobox-option-props.properties.disabled.description': '可見，但不可選擇或高亮。',
        'combobox-input-props.properties.prefix.description': '輸入框前方的可選裝飾內容。',
      },
    },
    command: {
      api: {
        'command-props.properties.search.description': '受控搜尋文字，獨立於高亮命令。',
        'command-props.properties.default-search.description': '非受控模式下的初始搜尋文字。',
        'command-props.properties.on-search-change.description': '使用者編輯查詢文字時呼叫。',
        'command-props.properties.value.description': '受控的高亮命令值。',
        'command-props.properties.default-value.description': '初始高亮的命令值。',
        'command-props.properties.on-value-change.description':
          '高亮項變化時呼叫。執行命令請使用 Item.onSelect。',
        'command-props.properties.should-filter.description': '禁用內建過濾，保留集合與鍵盤協議。',
        'command-props.properties.filter.description': '判斷命令是否匹配搜尋文字和關鍵詞。',
        'command-root-props.properties.search.description': '受控搜尋文字，獨立於高亮命令。',
        'command-root-props.properties.default-search.description': '非受控模式下的初始搜尋文字。',
        'command-root-props.properties.on-search-change.description': '使用者編輯查詢文字時呼叫。',
        'command-root-props.properties.value.description': '受控的高亮命令值。',
        'command-root-props.properties.default-value.description': '初始高亮的命令值。',
        'command-root-props.properties.on-value-change.description':
          '高亮項變化時呼叫。執行命令請使用 Item.onSelect。',
        'command-root-props.properties.should-filter.description':
          '禁用內建過濾，保留集合與鍵盤協議。',
        'command-root-props.properties.filter.description': '判斷命令是否匹配搜尋文字和關鍵詞。',
        'command-group-props.properties.heading.description': '標識命令分組的可見標題。',
        'command-item-props.properties.icon.description': '裝飾性前置圖示。',
        'command-item-props.properties.shortcut.description':
          '僅用於顯示的按鍵提示，不註冊快捷鍵。',
        'command-item-props.properties.value.description': '用於高亮和執行命令的唯一標識。',
        'command-item-props.properties.keywords.description': '此命令的附加搜尋詞。',
        'command-item-props.properties.disabled.description': '啟用後禁止互動。',
        'command-item-props.properties.text-value.description': '富內容命令用於搜尋的純文字標籤。',
        'command-item-props.properties.on-select.description':
          '使用者透過鍵盤或指標執行該命令時呼叫。',
        'command-dialog-props.properties.class-name.description':
          '應用到對話方塊內命令根節點的類名。',
        'command-dialog-props.properties.content-class-name.description': '對話方塊面板的類名。',
        'command-dialog-props.properties.overlay-class-name.description': '模態遮罩的類名。',
        'command-dialog-props.properties.aria-label.description': '命令對話方塊的無障礙名稱。',
        'command-dialog-props.properties.open.description': '受控的顯示狀態。',
        'command-dialog-props.properties.default-open.description': '未傳 open 時的初始顯示狀態。',
        'command-dialog-props.properties.on-open-change.description': '元件請求開啟或關閉時呼叫。',
        'command-dialog-props.properties.modal.description': '開啟時阻止與對話方塊外部內容互動。',
        'command-dialog-props.properties.default-value.description': '初始高亮的命令值。',
        'command-dialog-props.properties.value.description': '受控的高亮命令值。',
        'command-dialog-props.properties.search.description': '受控搜尋文字，獨立於高亮命令。',
        'command-dialog-props.properties.default-search.description':
          '非受控模式下的初始搜尋文字。',
        'command-dialog-props.properties.on-search-change.description':
          '使用者編輯查詢文字時呼叫。',
        'command-dialog-props.properties.on-value-change.description':
          '高亮項變化時呼叫。執行命令請使用 Item.onSelect。',
        'command-dialog-props.properties.should-filter.description':
          '禁用內建過濾，保留集合與鍵盤協議。',
        'command-dialog-props.properties.filter.description': '判斷命令是否匹配搜尋文字和關鍵詞。',
      },
    },
    'context-menu': {
      api: {
        'context-menu-content-props.properties.align-offset.description':
          '限制浮層在可視範圍內之前的交叉軸位移量，單位為像素。正值向右或向下移動。',
        'context-menu-props.description': '帶樣式的上下文選單，用於操作觸發選單的物件。',
        'context-menu-props.properties.size.description': '選單行密度，巢狀選單會繼承此設定。',
        'context-menu-props.properties.open.description': '受控模式下的選單顯示狀態。',
        'context-menu-props.properties.default-open.description': '非受控模式下的初始顯示狀態。',
        'context-menu-props.properties.on-open-change.description': '選單顯示狀態變化時呼叫。',
        'context-menu-props.properties.disabled.description': '禁用選單開啟操作。',
        'context-menu-content-props.properties.placement.description':
          '首選彈層位置；會自動翻轉和偏移以保持在視口內。',
        'context-menu-content-props.properties.offset.description':
          '錨點與彈層之間的距離，單位為畫素。',
        'context-menu-trigger-props.description': '透過右鍵或鍵盤操作開啟上下文選單的目標元素。',
        'context-menu-trigger-props.properties.disabled.description':
          '禁用此目標元素的上下文選單觸發操作。',
        'context-menu-trigger-props.properties.render.description':
          '渲染自定義目標元素，並轉發提供的屬性和 ref。',
      },
    },
    cursor: {
      api: {
        'cursor-follower-props.properties.placement.description':
          '相對於指標的首選方向和對齊方式。',
        'cursor-follower-props.properties.offset.description': '與指標的間距，單位為畫素。',
        'cursor-follower-props.properties.offset-x.description': '水平錨點調整量，單位為畫素。',
        'cursor-follow-options.properties.tooltip.description':
          '允許後代 Tooltip 跟隨滑鼠懸停，鍵盤聚焦仍錨定元素。',
        'cursor-pointer.properties.get-snapshot.description':
          '穩定的外部儲存。在 effect 中訂閱，獲取每幀合併的更新，無需 React 重新渲染。',
        'cursor-pointer.properties.subscribe.description': '訂閱指標快照並返回取消訂閱函式。',
        'cursor-pointer.properties.reset.description':
          '隱藏並重置全部指標反饋，例如在客戶端導覽之前呼叫。',
        'cursor-pointer.properties.follow.description': '設定哪些浮層跟隨指標。',
        'cursor-pointer.properties.scope-ref.description': '指向此指標作用域容器的引用。',
        'cursor-snapshot.properties.x.description': '指標橫座標，單位為 CSS 畫素。',
        'cursor-snapshot.properties.y.description': '指標縱座標，單位為 CSS 畫素。',
        'cursor-snapshot.properties.active.description': '當前作用域是否接管指標反饋。',
        'cursor-snapshot.properties.visible.description': '當前是否顯示游標圖形。',
        'cursor-snapshot.properties.pointer-type.description': '指標事件報告的裝置型別。',
        'cursor-snapshot.properties.buttons.description': '當前按下的指標按鍵位掩碼。',
        'cursor-provider-props.properties.size.description':
          '預設 Virgo 外觀：sm=16px、md=20px、lg=24px。自定義外觀自行設定尺寸。',
        'cursor-provider-props.properties.cursor.description': '在指標位置繪製的自定義圖形。',
        'cursor-provider-props.properties.follow.description': '設定哪些浮層跟隨指標。',
        'cursor-provider-props.properties.disabled.description': '啟用後禁止互動。',
        'cursor-provider-props.properties.reset-key.description':
          '此值變化時重置反饋；SPA 導覽可傳入路由的 location key。',
        'cursor-provider-props.properties.hotspot.description':
          '自定義視覺內與指標重合的畫素座標。',
        'cursor-provider-props.properties.visual-class-name.description':
          '應用到 portal 中非互動視覺層的 class。',
        'cursor-visual-props.properties.size.description': 'sm=16px、md=20px、lg=24px。',
      },
    },
    'date-picker': {
      api: {
        'date-picker-content-props.properties.align-offset.description':
          '限制浮層在可視範圍內之前的交叉軸位移量，單位為像素。正值向右或向下移動。',
        'date-picker-props.properties.size.description': '視覺密度。',
        'date-picker-props.properties.value.description':
          '受控日期，格式為 YYYY-MM-DD，空字串表示未選擇。',
        'date-picker-props.properties.default-value.description': '初始選中日期。',
        'date-picker-props.properties.on-value-change.description': '輸入編輯或日曆選擇時呼叫。',
        'date-picker-props.properties.open.description': '受控的日曆浮層狀態。',
        'date-picker-props.properties.default-open.description': '日曆浮層的初始狀態。',
        'date-picker-props.properties.on-open-change.description': '請求開啟或關閉浮層時呼叫。',
        'date-picker-props.properties.name.description': '所選值的表單控制元件名稱。',
        'date-picker-props.properties.min.description': '最早可選日期，包含該日期。',
        'date-picker-props.properties.max.description': '最晚可選日期，包含該日期。',
        'date-picker-props.properties.disabled.description': '禁用輸入與浮層。',
        'date-picker-props.properties.read-only.description':
          '保持輸入可聚焦，同時阻止編輯和日曆選擇。',
        'date-picker-range-props.properties.size.description': '視覺密度。',
        'date-picker-range-props.properties.value.description':
          '受控的起止日期，格式為 YYYY-MM-DD。',
        'date-picker-range-props.properties.default-value.description': '初始日期區間。',
        'date-picker-range-props.properties.on-value-change.description':
          '輸入編輯或每次選擇日期時呼叫；第一次選擇的結束日期為空。',
        'date-picker-range-props.properties.names.description':
          '開始日期與結束日期輸入的獨立表單控制元件名稱。',
        'date-picker-range-props.properties.disabled.description': '禁用輸入與浮層。',
        'date-picker-range-props.properties.max.description': '最晚可選日期，包含該日期。',
        'date-picker-range-props.properties.min.description': '最早可選日期，包含該日期。',
        'date-picker-range-props.properties.read-only.description':
          '保持輸入可聚焦，同時阻止編輯和日曆選擇。',
        'date-picker-range-props.properties.open.description': '受控的日曆浮層狀態。',
        'date-picker-range-props.properties.default-open.description': '日曆浮層的初始狀態。',
        'date-picker-range-props.properties.on-open-change.description':
          '請求開啟或關閉浮層時呼叫。',
        'date-picker-calendar-props.properties.auto-focus.description':
          '掛載時聚焦啟用的所選日期或第一個可用日期。',
        'date-picker-calendar-props.properties.disabled.description': '禁用所有選擇與鍵盤導覽。',
        'date-picker-calendar-props.properties.month.description':
          '受控的顯示月份，格式為 YYYY-MM。',
        'date-picker-calendar-props.properties.read-only.description': '允許導覽，同時阻止選擇。',
        'date-picker-calendar-props.properties.mode.description':
          '受控的面板模式：日期網格或十二個月的網格。',
        'date-picker-calendar-props.properties.default-month.description':
          '初始月份，預設使用所選日期或今天所在的月份。',
        'date-picker-calendar-props.properties.on-month-change.description': '請求月份導覽時呼叫。',
        'date-picker-calendar-props.properties.default-mode.description': '初始面板模式。',
        'date-picker-calendar-props.properties.on-mode-change.description': '面板模式變化時呼叫。',
        'date-picker-calendar-props.properties.render-header.description':
          '自定義頭部，保留面板狀態和導覽約束。',
        'date-picker-calendar-props.properties.render-date-content.description':
          '在日期數字下方追加非互動內容。',
        'date-picker-calendar-props.properties.highlight-range.description':
          '高亮包含起止日期的區間，不改變單日選擇值。',
        'date-picker-calendar-props.properties.is-date-unavailable.description':
          '由使用方指定額外的不可用日期。',
        'date-picker-calendar-props.properties.locale.description':
          '用於月份、星期和日期名稱的 Intl 區域設定。',
        'date-picker-calendar-props.properties.week-starts-on.description':
          '每週的第一天，從 0（週日）到 6（週六）。',
        'date-picker-calendar-props.properties.show-outside-days.description':
          '顯示相鄰月份的日期。',
        'date-picker-calendar-props.properties.fixed-weeks.description':
          '固定顯示六行周；設為 false 時只顯示當前月份需要的行數。',
        'date-picker-calendar-props.properties.previous-month-content.description':
          '上個月按鈕的裝飾內容。',
        'date-picker-calendar-props.properties.next-month-content.description':
          '下個月按鈕的裝飾內容。',
        'date-picker-calendar-props.properties.previous-month-label.description':
          '本地化的上個月按鈕標籤。',
        'date-picker-calendar-props.properties.next-month-label.description':
          '本地化的下個月按鈕標籤。',
        'date-picker-calendar-props.properties.previous-year-label.description':
          '本地化的上一年按鈕標籤。',
        'date-picker-calendar-props.properties.next-year-label.description':
          '本地化的下一年按鈕標籤。',
        'date-picker-content-props.properties.placement.description':
          '邏輯 Start/End 對齊遵循觸發按鈕的方向。',
        'date-picker-content-props.properties.offset.description':
          '觸發按鈕與面板的間距，單位為畫素。',
        'date-picker-input-props.properties.type.description':
          '原生日期輸入遵循瀏覽器語言；文字輸入允許應用自行設定 YYYY-MM-DD 佔位提示並校驗日期。',
        'date-picker-range-calendar-props.properties.disabled.description':
          '禁用所有選擇與鍵盤導覽。',
        'date-picker-range-calendar-props.properties.month.description':
          '受控的第一個顯示月份，格式為 YYYY-MM。',
        'date-picker-range-calendar-props.properties.read-only.description':
          '允許導覽，同時阻止選擇。',
        'date-picker-range-calendar-props.properties.default-month.description':
          '初始月份，預設使用所選日期或今天所在的月份。',
        'date-picker-range-calendar-props.properties.on-month-change.description':
          '請求切換第一個顯示月份時呼叫。',
        'date-picker-range-calendar-props.properties.render-date-content.description':
          '在日期數字下方追加非互動內容。',
        'date-picker-range-calendar-props.properties.is-date-unavailable.description':
          '由使用方指定額外的不可用日期。',
        'date-picker-range-calendar-props.properties.locale.description':
          '用於月份、星期和日期名稱的 Intl 區域設定。',
        'date-picker-range-calendar-props.properties.week-starts-on.description':
          '每週的第一天，從 0（週日）到 6（週六）。',
        'date-picker-range-calendar-props.properties.fixed-weeks.description':
          '固定顯示六行周；設為 false 時只顯示當前月份需要的行數。',
        'date-picker-range-calendar-props.properties.previous-month-content.description':
          '上個月按鈕的裝飾內容。',
        'date-picker-range-calendar-props.properties.next-month-content.description':
          '下個月按鈕的裝飾內容。',
        'date-picker-range-calendar-props.properties.previous-month-label.description':
          '本地化的上個月按鈕標籤。',
        'date-picker-range-calendar-props.properties.next-month-label.description':
          '本地化的下個月按鈕標籤。',
        'date-picker-range-calendar-props.properties.previous-year-label.description':
          '本地化的上一年按鈕標籤。',
        'date-picker-range-calendar-props.properties.next-year-label.description':
          '本地化的下一年按鈕標籤。',
        'date-picker-range-input-props.properties.type.description':
          '文字輸入支援應用管理的日期格式；原生日期輸入遵循瀏覽器語言。',
        'date-picker-range-input-props.properties.edge.description': '此輸入編輯的區間端點。',
        'date-picker-trigger-props.properties.render.description':
          '提供一個轉發所給原生屬性與 ref 的按鈕。',
        'date-range.description': '包含起止日期的區間；端點為空表示單邊日期條件或正在選擇的區間。',
      },
    },
    dialog: {
      api: {
        'dialog-props.properties.open.description': '受控的顯示狀態。',
        'dialog-props.properties.default-open.description': '未傳 open 時的初始顯示狀態。',
        'dialog-props.properties.on-open-change.description': '元件請求開啟或關閉時呼叫。',
        'dialog-props.properties.modal.description': '開啟時阻止與對話方塊外部內容互動。',
        'dialog-root-props.properties.open.description': '受控的顯示狀態。',
        'dialog-root-props.properties.default-open.description': '未傳 open 時的初始顯示狀態。',
        'dialog-root-props.properties.on-open-change.description': '元件請求開啟或關閉時呼叫。',
        'dialog-root-props.properties.modal.description': '開啟時阻止與對話方塊外部內容互動。',
        'dialog-trigger-props.properties.variant.description':
          '未提供自定義 render 時的 Virgo Button 樣式。',
        'dialog-trigger-props.properties.size.description':
          '未提供自定義 render 時的 Virgo Button 尺寸。',
        'dialog-trigger-props.properties.render.description':
          '渲染自定義按鈕，轉發全部提供的屬性與 ref。',
        'dialog-portal-props.properties.children.description': '掛載到傳送容器的遮罩和內容。',
        'dialog-content-props.properties.size.description': '對話方塊面板的寬度與內部間距。',
        'dialog-content-props.properties.on-open-auto-focus.description':
          '阻止預設行為可自行指定初始焦點。',
        'dialog-content-props.properties.on-close-auto-focus.description':
          '阻止預設行為可自行恢復焦點。',
        'dialog-content-props.properties.on-escape-key-down.description':
          '阻止預設行為可讓 Esc 保持對話方塊開啟。',
        'dialog-content-props.properties.on-pointer-down-outside.description':
          '阻止預設行為可忽略外部按下操作。',
        'dialog-close-props.properties.variant.description':
          '未提供自定義 render 時的 Virgo Button 樣式。',
        'dialog-close-props.properties.size.description':
          '未提供自定義 render 時的 Virgo Button 尺寸。',
        'dialog-close-props.properties.render.description':
          '渲染自定義按鈕，轉發全部提供的屬性與 ref。',
      },
    },
    dock: {
      api: {
        'dock-root-props.properties.placement.description': '受控的邊緣位置。',
        'dock-root-props.properties.default-placement.description':
          '受控位置決定初始狀態。\n沒有持久化值時的初始位置。',
        'dock-root-props.properties.persist.description':
          '受控模式下，持久化由外部狀態管理方處理。\n透過瀏覽器儲存在重新整理後保留非受控位置。',
        'dock-root-props.properties.children.description': '內容或接收停靠狀態和操作的渲染函式。',
        'dock-root-props.properties.on-placement-change.description':
          '指標或鍵盤互動改變位置時呼叫。',
        'dock-root-props.properties.allowed-edges.description': '可用於定位與重新定位的邊緣。',
        'dock-root-props.properties.snap-divisions.description':
          '各邊緣上的等分吸附區間數；false 表示連續自由定位。',
        'dock-root-props.properties.disabled.description': '禁用拖拽與鍵盤重新定位。',
        'dock-root-props.properties.locked.description': '阻止指標與鍵盤移動，不改變定位模式。',
        'dock-root-props.properties.default-locked.description': '非受控模式下的初始移動鎖定狀態。',
        'dock-root-props.properties.on-locked-change.description': '移動鎖定狀態變化時呼叫。',
        'dock-root-props.properties.pinned.description':
          '將當前 Dock 框架固定在視口中，不發生跳動；未鎖定或禁用時仍可移動。',
        'dock-root-props.properties.default-pinned.description': '非受控模式下的初始固定定位狀態。',
        'dock-root-props.properties.on-pinned-change.description': '視口固定狀態變化時呼叫。',
        'dock-root-props.properties.chrome-visibility.description':
          '外殼、移動手柄與內建鎖定 / 固定控制元件的顯示時機。',
        'dock-handle-props.properties.position.description': '移動手柄在 Dock.Root 中的邏輯位置。',
        'dock-persist-options.properties.key.description':
          'Virgo Design 儲存名稱空間內由使用方提供的穩定標識。',
        'dock-persist-options.properties.storage.description':
          '非受控位置持久化所用的瀏覽器儲存生命週期。',
        'dock-placement.properties.edge.description': '所在 Dock.Boundary 的邊緣。',
        'dock-placement.properties.position.description': '當前邊緣上的歸一化位置，範圍為 0 到 1。',
        'dock-state.properties.placement.description': '當前停靠邊及沿邊位置。',
        'dock-state.properties.orientation.description': '停靠欄沿所選邊的排列方向。',
        'dock-state.properties.dragging.description': '是否正在拖動。',
        'dock-state.properties.locked.description': '是否鎖定停靠欄的位置。',
        'dock-state.properties.pinned.description': '是否固定到視口。',
        'dock-state.properties.set-locked.description': '請求更改移動鎖定狀態。',
        'dock-state.properties.set-pinned.description': '請求固定或取消固定停靠欄。',
        'dock-state.properties.set-placement.description': '請求更改停靠邊與位置。',
      },
    },
    drawer: {
      api: {
        'drawer-props.properties.open.description': '受控的顯示狀態。',
        'drawer-props.properties.default-open.description': '未傳 open 時的初始顯示狀態。',
        'drawer-props.properties.on-open-change.description': '元件請求開啟或關閉時呼叫。',
        'drawer-props.properties.modal.description': '開啟時阻止與對話方塊外部內容互動。',
        'drawer-root-props.properties.open.description': '受控的顯示狀態。',
        'drawer-root-props.properties.default-open.description': '未傳 open 時的初始顯示狀態。',
        'drawer-root-props.properties.on-open-change.description': '元件請求開啟或關閉時呼叫。',
        'drawer-root-props.properties.modal.description': '開啟時阻止與對話方塊外部內容互動。',
        'drawer-trigger-props.properties.variant.description':
          '未提供自定義 render 時的 Virgo Button 樣式。',
        'drawer-trigger-props.properties.size.description':
          '未提供自定義 render 時的 Virgo Button 尺寸。',
        'drawer-trigger-props.properties.render.description':
          '渲染自定義按鈕，轉發全部提供的屬性與 ref。',
        'drawer-portal-props.properties.children.description': '掛載到傳送容器的遮罩和內容。',
        'drawer-content-props.properties.placement.description': '面板進入的螢幕邊緣。',
        'drawer-content-props.properties.size.description': '左右抽屜的寬度，或上下抽屜的高度。',
        'drawer-content-props.properties.on-open-auto-focus.description':
          '阻止預設行為可自行指定初始焦點。',
        'drawer-content-props.properties.on-close-auto-focus.description':
          '阻止預設行為可自行恢復焦點。',
        'drawer-content-props.properties.on-escape-key-down.description':
          '阻止預設行為可讓 Esc 保持對話方塊開啟。',
        'drawer-content-props.properties.on-pointer-down-outside.description':
          '阻止預設行為可忽略外部按下操作。',
        'drawer-close-props.properties.variant.description': '提供可見文字時的 Virgo Button 樣式。',
        'drawer-close-props.properties.size.description': 'Virgo Button 尺寸。',
        'drawer-close-props.properties.render.description':
          '渲染自定義按鈕，轉發全部提供的屬性與 ref。',
      },
    },
    dropdown: {
      api: {
        'dropdown-props.properties.size.description': '內建控制元件的尺寸規格。',
        'dropdown-props.properties.trigger.description':
          '指標啟用方式；兩種模式均支援鍵盤與觸控啟用。',
        'dropdown-props.properties.open.description': '受控的顯示狀態。',
        'dropdown-props.properties.default-open.description': '未傳 open 時的初始顯示狀態。',
        'dropdown-props.properties.on-open-change.description': '元件請求開啟或關閉時呼叫。',
        'dropdown-props.properties.disabled.description': '啟用後禁止互動。',
        'dropdown-text-trigger-props.properties.icon-only.description':
          '帶可見標籤的觸發器使用文字版面配置。',
        'dropdown-text-trigger-props.properties.variant.description': '內建按鈕的視覺樣式。',
        'dropdown-text-trigger-props.properties.danger.description': '標識需要謹慎執行的危險操作。',
        'dropdown-text-trigger-props.properties.indicator.description':
          '裝飾性後置圖示；false 隱藏圖示，預設使用 ChevronDownIcon。',
        'dropdown-text-trigger-props.properties.render.description':
          '自定義按鈕渲染；須轉發全部傳入屬性及 ref。',
        'dropdown-icon-trigger-props.properties.icon-only.description':
          '使用方形純圖示按鈕，並提供無障礙名稱。',
        'dropdown-icon-trigger-props.properties.aria-label.description': '為按鈕提供無障礙名稱。',
        'dropdown-icon-trigger-props.properties.variant.description': '內建按鈕的視覺樣式。',
        'dropdown-icon-trigger-props.properties.danger.description': '標識需要謹慎執行的危險操作。',
        'dropdown-icon-trigger-props.properties.indicator.description':
          '裝飾性後置圖示；false 隱藏圖示，預設使用 ChevronDownIcon。',
        'dropdown-icon-trigger-props.properties.render.description':
          '自定義按鈕渲染；須轉發全部傳入屬性及 ref。',
        'dropdown-trigger-props.description': '設定 iconOnly 後須透過 aria-label 提供無障礙名稱。',
        'dropdown-trigger-props.properties.icon-only.description':
          '使用方形純圖示按鈕，並提供無障礙名稱。',
        'dropdown-trigger-props.properties.variant.description': '內建按鈕的視覺樣式。',
        'dropdown-trigger-props.properties.danger.description': '標識需要謹慎執行的危險操作。',
        'dropdown-trigger-props.properties.indicator.description':
          '裝飾性後置圖示；false 隱藏圖示，預設使用 ChevronDownIcon。',
        'dropdown-trigger-props.properties.render.description':
          '自定義按鈕渲染；須轉發全部傳入屬性及 ref。',
        'dropdown-trigger-props.properties.aria-label.description': '為按鈕提供無障礙名稱。',
        'dropdown-content-props.properties.arrow.description': '顯示指向觸發器的裝飾箭頭。',
        'dropdown-content-props.properties.placement.description':
          '首選物理位置；在視口邊緣翻轉與偏移。',
        'dropdown-content-props.properties.offset.description': '觸發器與浮層之間的畫素間距。',
        'dropdown-item-props.properties.icon.description': '標籤前的裝飾圖示。',
        'dropdown-item-props.properties.danger.description': '標識需要謹慎執行的危險操作。',
        'dropdown-item-props.properties.checked.description':
          '提供 checked 時，條目變為 menuitemradio。',
        'dropdown-item-props.properties.on-select.description': '阻止事件預設行為可保持選單開啟。',
        'dropdown-button-props.properties.menu-label.description': '獨立選單按鈕的無障礙標籤。',
        'dropdown-button-props.properties.menu-icon.description':
          '分離按鈕中獨立選單觸發器上的圖示。',
        'dropdown-button-props.properties.variant.description': '內建按鈕的視覺樣式。',
        'dropdown-button-props.properties.danger.description': '標識需要謹慎執行的危險操作。',
      },
    },
    empty: {
      api: {
        'empty-props.properties.size.description': '空狀態的間距與排版比例。',
        'empty-root-props.properties.size.description': '空狀態的間距與排版比例。',
      },
    },
    field: {
      api: {
        'field-props.properties.layout.description':
          '當前欄位的標籤與控制元件排列方式，省略時繼承 Form 版面配置。',
        'field-props.properties.control-id.description':
          '欄位內單個控制元件的 ID，省略時自動生成。',
        'field-props.properties.disabled.description': '控制元件的預設禁用狀態。',
        'field-props.properties.read-only.description': '阻止編輯，同時保留聚焦與表單提交能力。',
        'field-props.properties.required.description': '將控制元件標為必填並顯示標籤指示符。',
        'field-props.properties.invalid.description':
          '由使用方提供的校驗狀態，Field 不執行資料校驗。',
        'field-control-attributes.properties.id.description': '與標籤關聯的控制元件標識。',
        'field-control-attributes.properties.disabled.description': '啟用後禁止互動。',
        'field-control-attributes.properties.read-only.description': '是否允許聚焦但禁止編輯。',
        'field-control-attributes.properties.required.description': '提交時是否需要填寫。',
        'field-control-attributes.properties.aria-describedby.description':
          '說明和反饋元素的標識，以空格分隔。',
        'field-control-attributes.properties.aria-invalid.description': '向輔助技術提供校驗狀態。',
        'field-control-attributes.properties.aria-required.description':
          '向輔助技術宣告必須填寫此控制元件。',
        'field-control-props.properties.render.description':
          '使用欄位提供的語義屬性渲染自定義控制元件。',
      },
    },
    'floating-action': {
      api: {
        'floating-action-content-props.properties.align-offset.description':
          '限制浮層在可視範圍內之前的交叉軸位移量，單位為像素。正值向右或向下移動。',
        'floating-action-props.properties.aria-label.description':
          '操作沒有可見文字標籤，因此必須提供無障礙名稱。',
        'floating-action-props.properties.children.description': '按鈕唯一可見內容中的圖示。',
        'floating-action-props.properties.size.description': '按鈕視覺尺寸。',
        'floating-action-props.properties.leading-icon.description': '純圖示模式下不支援後置圖示。',
        'floating-action-props.properties.trailing-icon.description':
          '純圖示模式下不支援後置圖示。',
        'floating-action-props.properties.variant.description': '按鈕視覺樣式。',
        'floating-action-group-props.properties.open.description': '受控的顯示狀態。',
        'floating-action-group-props.properties.default-open.description':
          '未傳 open 時的初始顯示狀態。',
        'floating-action-group-props.properties.on-open-change.description':
          '元件請求開啟或關閉時呼叫。',
        'floating-action-group-props.properties.trigger.description':
          '指標啟用方式；兩種模式均支援鍵盤與觸控點選。',
        'floating-action-group-props.properties.disabled.description': '啟用後禁止互動。',
        'floating-action-group-props.properties.anchor.description':
          '浮層相對於觸發按鈕或完整的根控制元件定位。',
        'floating-action-group-props.properties.auto-focus.description':
          '展開時將焦點移入浮層；設為 false 時保留可編輯輸入的焦點。',
        'floating-action-group-props.properties.restore-focus-on-close.description':
          '程式關閉後將焦點返回觸發器；Escape 始終返回焦點。',
        'floating-action-trigger-props.properties.aria-label.description':
          '純圖示控制元件必須提供的無障礙名稱。',
        'floating-action-trigger-props.properties.variant.description': '內建按鈕的視覺樣式。',
        'floating-action-trigger-props.properties.size.description': '內建控制元件的尺寸規格。',
        'floating-action-trigger-props.properties.render.description':
          '提供轉發原生屬性與 ref 的按鈕。',
        'floating-action-content-props.properties.placement.description':
          '邏輯 Start/End 對齊遵循觸發器的文字方向。',
        'floating-action-content-props.properties.offset.description':
          '觸發器與面板之間的間距，單位為畫素。',
      },
    },
    form: {
      api: {
        'form-props.properties.layout.description': '欄位標籤與控制元件的排列方式。',
        'form-props.properties.size.description': '欄位之間的間距。',
        'form-props.properties.disabled.description': '控制元件的預設禁用狀態，單個欄位可以覆蓋。',
        'form-props.properties.read-only.description': '控制元件的預設只讀狀態，不管理表單資料。',
      },
    },
    input: {
      api: {
        'textarea-props.properties.on-height-change.description':
          'autoSize 首次測量或尺寸變更時觸發，提供高度、單行高度（像素）及可見行數。',
        'textarea-props.properties.auto-size.description':
          '高度隨內容變化。省略時保留手動調整大小的行為。',
        'textarea-props.properties.min-rows.description':
          '自動調整高度時的最少可見行數，預設使用 rows 或 1。',
        'textarea-props.properties.max-rows.description':
          '自動調整高度時開始捲動前的最大行數，預設不限制。',
        'input-stepper-repeat-options.properties.delay.description':
          '按住按鈕後開始重複步進之前的延遲，單位毫秒。',
        'input-stepper-repeat-options.properties.interval.description':
          '重複步進的間隔，單位毫秒，最小為 16。',
        'input-props.properties.size.description': '輸入框的視覺尺寸。',
        'input-props.properties.root-class-name.description':
          '輸入框外框的業務類名；className 設定原生輸入樣式。',
        'input-props.properties.prefix.description':
          '文字輸入控制元件之前的裝飾性文字、單位或圖示。',
        'input-props.properties.suffix.description':
          '文字輸入控制元件之後的裝飾性文字、單位或圖示。',
        'input-props.properties.clearable.description': '輸入框有值時顯示清空操作。',
        'input-props.properties.steppers.description':
          '為 type="number" 顯示主題化增減按鈕，遵循原生 min、max 和 step；其他型別或 step="any" 時忽略。按鈕預設寬 24px，可透過外框的 --input-stepper-width 調整。',
        'input-props.properties.stepper-repeat.description':
          '數值增減按鈕的長按重複行為。false 關閉重複，物件可自定義啟動延遲和重複間隔。',
        'input-props.properties.stepper-reverse.description':
          '反轉數值箭頭操作：向上減少，向下增加；長按按鈕和鍵盤上下鍵也使用相同方向。',
        'input-props.properties.invalid.description': '為 true 時應用無效樣式並設定 aria-invalid。',
        'input-password-props.properties.prefix.description':
          '文字輸入控制元件之前的裝飾性文字、單位或圖示。',
        'input-password-props.properties.size.description': '輸入框的視覺尺寸。',
        'input-password-props.properties.root-class-name.description':
          '輸入框外框的業務類名；className 設定原生輸入樣式。',
        'input-password-props.properties.suffix.description':
          '文字輸入控制元件之後的裝飾性文字、單位或圖示。',
        'input-password-props.properties.clearable.description': '輸入框有值時顯示清空操作。',
        'input-password-props.properties.invalid.description':
          '為 true 時應用無效樣式並設定 aria-invalid。',
        'textarea-props.properties.size.description': '文字區域的視覺密度與最小高度。',
        'textarea-props.properties.invalid.description':
          '為 true 時應用無效樣式並設定 aria-invalid。',
      },
    },
    layout: {
      api: {
        'layout-sidebar-display-state.description': '側邊欄的展開、圖示欄與完全隱藏三種獨立狀態。',
        'layout-sidebar-provider-props.description':
          '單個側邊欄的共享狀態與外部觸發器作用域。Provider 的狀態優先於內部 Sidebar 的狀態屬性。',
        'layout-sidebar-provider-props.properties.id.description':
          '此 Provider 控制的單個 Sidebar 的 ID。省略時自動生成。',
        'layout-sidebar-provider-props.properties.state.description':
          'Sidebar 與觸發器共享的受控顯示狀態。',
        'layout-sidebar-provider-props.properties.default-state.description':
          '初始非受控顯示狀態。',
        'layout-sidebar-provider-props.properties.on-state-change.description':
          '觸發器、拖動吸附或響應式行為請求改變狀態時呼叫。',
        'layout-sidebar-provider-props.properties.children.description':
          '此作用域內的 Sidebar 及內部或外部觸發器。',
        'layout-sidebar-state.properties.state.description': '當前解析後的顯示狀態。',
        'layout-sidebar-state.properties.set-state.description': '請求改變顯示狀態。',
        'layout-sidebar-state.properties.collapsed.description': '側邊欄當前是否處於摺疊狀態。',
        'layout-sidebar-trigger-props.properties.action.description':
          '與 Sidebar 或外層 SidebarProvider 共享的操作。',
        'layout-sidebar-trigger-props.properties.render.description':
          '自定義觸發器，需轉發提供的屬性和引用。',
        'layout-sidebar-resize-snap.description': '拖寬時可選的圖示欄與隱藏吸附閾值。',
        'layout-sidebar-resize-snap.properties.collapse-at.description':
          '原始拖動寬度達到或低於此值時吸附成圖示欄。',
        'layout-sidebar-resize-snap.properties.hide-at.description':
          '可選隱藏閾值。原始拖動寬度達到或低於此值時隱藏；必須低於 collapseAt。',
        'layout-sidebar-resize-snap.properties.hysteresis.description':
          '脫離吸附狀態前需額外向外拖動的距離。',
        'layout-sidebar-resize-result.description': '最終拖寬請求，可用於由使用方儲存偏好。',
        'layout-sidebar-resize-result.properties.width.description':
          '記住的展開寬度，單位為 px，獨立於圖示欄與隱藏寬度。',
        'layout-sidebar-resize-result.properties.state.description': '最終請求的顯示狀態。',
        'layout-sidebar-resize-result.properties.cancelled.description':
          '指標拖動是否已取消並恢復起始狀態與寬度。',
        'layout-surface.description': 'Surface 渲染全部背景與材質。',
        'layout-surface.properties.tone.description': '語義表面顏色。',
        'layout-surface.properties.material.description': '表面樣式，獨立於色調與背景。',
        'layout-surface.properties.background.description':
          '材質下方的可選裝飾背景。影象不會重複。',
        'layout-surface.properties.elevation.description': '現有的主題適配層級。',
        'layout-surface.properties.radius.description': '現有圓角 token。',
        'layout-surface.properties.border.description':
          '語義邊框。glass 預設為 subtle，其他材質預設為 none。',
        'layout-props.properties.class-name.description': '應用到版面配置容器的自定義 class。',
        'layout-props.properties.min-height.description': '版面配置容器的最小高度。',
        'layout-props.properties.surface.description': '設定該區域的背景和邊框等表面屬性。',
        'layout-props.properties.children.description': '按文件順序渲染的結構區域。',
        'layout-props.properties.direction.description': '直接子區域的排列方向。',
        'layout-header-props.properties.class-name.description': '應用到標題區的自定義 class。',
        'layout-header-props.properties.height.description': '頁頭高度，可傳 CSS 長度或畫素數。',
        'layout-header-props.properties.position.description': '頁頭相對於文件或視口的定位方式。',
        'layout-header-props.properties.top.description': '定位頁頭的頂部偏移。',
        'layout-header-props.properties.gap.description': '組合的標誌、內容與操作之間的間距。',
        'layout-header-props.properties.padding-inline.description': '組合標題區的邏輯行內內邊距。',
        'layout-header-props.properties.content-align.description':
          '可選內容插槽在可用空間內的水平對齊方式。',
        'layout-header-props.properties.logo.description': '頁頭起始位置的品牌內容。',
        'layout-header-props.properties.actions.description': '頁頭末端的操作區。',
        'layout-header-props.properties.surface.description': '設定該區域的背景和邊框等表面屬性。',
        'layout-lane-props.properties.class-name.description': '應用到 Lane 邊界的自定義 class。',
        'layout-lane-props.properties.width.description': 'Lane 寬度，獨立於內部巢狀內容的寬度。',
        'layout-lane-props.properties.max-width.description': 'Lane 寬度的可選上限。',
        'layout-lane-props.properties.min-height.description': 'Lane 的可選最小塊尺寸。',
        'layout-lane-props.properties.inset.description':
          'Lane 邊界與常規文件流子內容之間的簡寫間距。',
        'layout-lane-props.properties.inset-inline.description':
          '邏輯行內間距，在行內軸上覆蓋 inset。',
        'layout-lane-props.properties.inset-block.description': '邏輯塊間距，在塊軸上覆蓋 inset。',
        'layout-lane-props.properties.surface.description': '設定該區域的背景和邊框等表面屬性。',
        'layout-lane-props.properties.children.description': '此空間分割槽內的結構子內容。',
        'layout-lane-props.properties.direction.description': '直接 Lane 子內容的排列方向。',
        'layout-sidebar-props.properties.width.description':
          '展開寬度，預設為三個 sizing-80 token（240px）。',
        'layout-sidebar-props.properties.collapsed-width.description':
          '窄欄寬度。配合邊緣或外部觸發器使用數字 0，可隱藏此區域。',
        'layout-sidebar-props.properties.collapsible.description': '啟用內建側邊欄摺疊控制元件。',
        'layout-sidebar-props.properties.header.description':
          '側邊欄主體上方的內容，可按狀態渲染。',
        'layout-sidebar-props.properties.footer.description':
          '側邊欄主體下方的內容，可按狀態渲染。',
        'layout-sidebar-props.properties.trigger.description':
          '省略時顯示預設按鈕；null 隱藏按鈕。自定義觸發器使用 SidebarTrigger。',
        'layout-sidebar-props.properties.trigger-placement.description':
          '將摺疊控制元件放在底部或外側邊緣。',
        'layout-sidebar-props.properties.collapse-below.description':
          '視口寬度，單位為 px。進入範圍時摺疊，離開時恢復之前狀態。',
        'layout-sidebar-props.properties.resizable.description':
          '允許透過指標與鍵盤調整已展開側邊欄的寬度。',
        'layout-sidebar-props.properties.min-width.description':
          '展開寬度的最小值，單位為 px，不約束圖示欄或隱藏狀態。',
        'layout-sidebar-props.properties.max-width.description': '展開寬度的最大值，單位為 px。',
        'layout-sidebar-props.properties.on-width-change.description': '可調整寬度變化期間呼叫。',
        'layout-sidebar-props.properties.resize-snap.description':
          '按需啟用圖示欄與隱藏吸附閾值；最小與最大寬度仍僅約束展開寬度。',
        'layout-sidebar-props.properties.on-resize-end.description':
          '指標釋放、取消或一次鍵盤調整結束時呼叫。',
        'layout-sidebar-props.properties.mode.description':
          '選擇行內、覆蓋內容或容器內懸浮的側邊欄版面配置。',
        'layout-sidebar-props.properties.offset.description': '浮動模式下與容器區域邊緣的距離。',
        'layout-sidebar-props.properties.side.description': '側邊欄停靠的邏輯邊。',
        'layout-sidebar-props.properties.surface.description': '設定該區域的背景和邊框等表面屬性。',
        'layout-sidebar-props.properties.state.description': '受控顯示狀態。',
        'layout-sidebar-props.properties.default-state.description': '初始非受控顯示狀態。',
        'layout-sidebar-props.properties.on-state-change.description':
          '獨立 Sidebar 請求改變狀態時呼叫；共享作用域中的狀態控制應放在 SidebarProvider。',
        'layout-sidebar-props.properties.children.description':
          '側邊欄內容或接收當前狀態的渲染函式。',
        'layout-content-props.properties.class-name.description':
          '應用到主內容區域的自定義 class。',
        'layout-content-props.properties.padding.description': '從間距尺度中選擇的內容內邊距。',
        'layout-content-props.properties.scrollable.description': '允許內容區域獨立滾動。',
        'layout-content-props.properties.surface.description': '設定該區域的背景和邊框等表面屬性。',
        'layout-content-props.properties.as.description':
          '頁面主要區域或嵌入內容區域使用的語義元素。',
        'layout-footer-props.properties.class-name.description': '應用到底部區域的自定義 class。',
        'layout-footer-props.properties.surface.description': '設定該區域的背景和邊框等表面屬性。',
        'layout-floating-props.properties.placement.description':
          '最近的 Content 或 Layout 內的邏輯角落。',
        'layout-floating-props.properties.offset.description':
          '與兩條邊緣的距離，預設為 spacing-24。',
      },
    },
    menu: {
      api: {
        'menu-content-props.properties.align-offset.description':
          '限制浮層在可視範圍內之前的交叉軸位移量，單位為像素。正值向右或向下移動。',
        'menu-content-props.properties.placement.description':
          '首選彈層位置；會自動翻轉和偏移以保持在視口內。',
        'menu-content-props.properties.offset.description': '錨點與彈層之間的距離，單位為畫素。',
        'menu-radio-group-props.properties.value.description': '受控的選單單選項值。',
        'menu-radio-group-props.properties.default-value.description': '初始選中的選單單選項值。',
        'menu-radio-group-props.properties.on-value-change.description':
          '選中新的選單單選項時傳回其值。',
        'menu-props.properties.size.description': '內建控制元件的尺寸規格。',
        'menu-props.properties.open.description': '受控模式下的選單顯示狀態。',
        'menu-props.properties.default-open.description': '非受控模式下的初始顯示狀態。',
        'menu-props.properties.on-open-change.description': '選單顯示狀態變化時呼叫。',
        'menu-props.properties.disabled.description': '禁用選單開啟操作。',
        'menu-trigger-props.properties.variant.description': '內建按鈕的視覺樣式。',
        'menu-trigger-props.properties.render.description': '自定義觸發器，需轉發按鈕屬性和引用。',
        'menu-item-visual-props.properties.icon.description': '標籤前的裝飾圖示。',
        'menu-item-visual-props.properties.shortcut.description': '僅用於顯示，不繫結快捷鍵。',
        'menu-item-visual-props.properties.danger.description': '標識需要謹慎執行的危險操作。',
        'menu-item-props.properties.on-select.description':
          '使用 event.preventDefault() 取消選擇。',
        'menu-item-props.properties.close-on-select.description':
          '操作預設使用 true，複選 / 單選條目預設使用 false。',
        'menu-item-props.properties.text-value.description':
          '富內容的搜尋標籤。UI 會排除快捷鍵顯示文字。',
        'menu-item-props.properties.icon.description': '標籤前的裝飾圖示。',
        'menu-item-props.properties.shortcut.description': '僅用於顯示，不繫結快捷鍵。',
        'menu-item-props.properties.danger.description': '標識需要謹慎執行的危險操作。',
        'menu-checkbox-item-props.properties.checked.description': '受控勾選狀態，支援部分選中。',
        'menu-checkbox-item-props.properties.default-checked.description':
          '非受控模式下的初始勾選狀態。',
        'menu-checkbox-item-props.properties.on-checked-change.description':
          '使用者切換勾選狀態時呼叫。',
        'menu-checkbox-item-props.properties.on-select.description':
          '使用 event.preventDefault() 取消選擇。',
        'menu-checkbox-item-props.properties.close-on-select.description':
          '操作預設使用 true，複選 / 單選條目預設使用 false。',
        'menu-checkbox-item-props.properties.text-value.description':
          '富內容的搜尋標籤。UI 會排除快捷鍵顯示文字。',
        'menu-checkbox-item-props.properties.icon.description': '標籤前的裝飾圖示。',
        'menu-checkbox-item-props.properties.shortcut.description': '僅用於顯示，不繫結快捷鍵。',
        'menu-checkbox-item-props.properties.danger.description': '標識需要謹慎執行的危險操作。',
        'menu-radio-item-props.properties.value.description': '單選組內的唯一值。',
        'menu-radio-item-props.properties.on-select.description':
          '使用 event.preventDefault() 取消選擇。',
        'menu-radio-item-props.properties.close-on-select.description':
          '操作預設使用 true，複選 / 單選條目預設使用 false。',
        'menu-radio-item-props.properties.text-value.description':
          '富內容的搜尋標籤。UI 會排除快捷鍵顯示文字。',
        'menu-radio-item-props.properties.icon.description': '標籤前的裝飾圖示。',
        'menu-radio-item-props.properties.shortcut.description': '僅用於顯示，不繫結快捷鍵。',
        'menu-radio-item-props.properties.danger.description': '標識需要謹慎執行的危險操作。',
        'menu-submenu-trigger-props.properties.icon.description': '標籤前的裝飾圖示。',
        'menu-submenu-trigger-props.properties.render.description':
          '自定義觸發器，需轉發按鈕屬性和引用。',
        'menu-group-props.properties.label.description': '可見的選單分組標籤。',
        'menu-submenu-props.properties.open.description': '受控模式下的選單顯示狀態。',
        'menu-submenu-props.properties.default-open.description': '非受控模式下的初始顯示狀態。',
        'menu-submenu-props.properties.on-open-change.description': '選單顯示狀態變化時呼叫。',
        'menu-submenu-props.properties.disabled.description': '禁用選單開啟操作。',
      },
    },
    menubar: {
      api: {
        'menubar-content-props.properties.align-offset.description':
          '限制浮層在可視範圍內之前的交叉軸位移量，單位為像素。正值向右或向下移動。',
        'menubar-props.properties.size.description': '內建控制元件的尺寸規格。',
        'menubar-props.properties.value.description': '開啟的頂層選單值；null 關閉全部選單。',
        'menubar-props.properties.default-value.description':
          '初始展開的頂層選單，null 表示全部關閉。',
        'menubar-props.properties.on-value-change.description':
          '報告新展開的選單，全部關閉時傳回 null。',
        'menubar-content-props.properties.placement.description':
          '首選彈層位置；會自動翻轉和偏移以保持在視口內。',
        'menubar-content-props.properties.offset.description': '錨點與彈層之間的距離，單位為畫素。',
        'menubar-menu-props.properties.value.description': '在選單欄中標識該頂層選單。',
        'menubar-menu-props.properties.disabled.description': '禁用選單開啟操作。',
        'menubar-trigger-props.properties.render.description':
          '自定義觸發器，需轉發按鈕屬性和引用。',
      },
    },
    'navigation-menu': {
      api: {
        'navigation-menu-props.properties.variant.description': 'Theme Contract 導覽樣式。',
        'navigation-menu-props.properties.submenu.description': '巢狀導覽內容的呈現方式。',
        'navigation-menu-props.properties.orientation.description': '方向鍵導覽使用的方向。',
        'navigation-menu-props.properties.value.description': '受控的啟用條目值。',
        'navigation-menu-props.properties.default-value.description':
          '非受控模式下最初啟用的條目值。',
        'navigation-menu-props.properties.on-value-change.description': '連結啟用條目時呼叫。',
        'navigation-menu-root-props.properties.variant.description': 'Theme Contract 導覽樣式。',
        'navigation-menu-root-props.properties.submenu.description': '巢狀導覽內容的呈現方式。',
        'navigation-menu-root-props.properties.orientation.description': '方向鍵導覽使用的方向。',
        'navigation-menu-root-props.properties.value.description': '受控的啟用條目值。',
        'navigation-menu-root-props.properties.default-value.description':
          '非受控模式下最初啟用的條目值。',
        'navigation-menu-root-props.properties.on-value-change.description': '連結啟用條目時呼叫。',
        'navigation-menu-item-props.properties.icon.description':
          '此條目的 Link 或 Trigger 共用的裝飾圖示。',
        'navigation-menu-item-props.properties.value.description':
          '用於與根節點啟用狀態協調此條目的穩定值。',
        'navigation-menu-item-props.properties.disabled.description':
          '阻止啟用此條目的連結或展開觸發器。',
        'navigation-menu-item-props.properties.expanded.description':
          '此條目巢狀內容的受控展開狀態。',
        'navigation-menu-item-props.properties.default-expanded.description':
          '非受控模式下的初始展開狀態。',
        'navigation-menu-item-props.properties.on-expanded-change.description':
          '巢狀內容展開或收起時呼叫。',
        'navigation-menu-link-props.properties.children.description': '連結標籤或自定義連結內容。',
        'navigation-menu-link-props.properties.render.description':
          '渲染自定義連結，轉發全部提供的屬性與 ref。',
        'navigation-menu-trigger-props.properties.children.description': '子選單觸發器的可見標籤。',
        'navigation-menu-trigger-props.properties.indicator.description': '是否渲染展開指示器。',
        'navigation-menu-trigger-props.properties.render.description':
          '渲染自定義按鈕，轉發全部提供的屬性與 ref。',
        'navigation-menu-content-props.properties.arrow.description':
          '在浮層子選單中顯示指向觸發器的裝飾箭頭；內聯子選單忽略此屬性。',
      },
    },
    pagination: {
      api: {
        'pagination-labels.properties.navigation.description': '分頁導覽區域的無障礙名稱。',
        'pagination-labels.properties.previous.description': '當前頁碼，從 1 開始。',
        'pagination-labels.properties.next.description': '當前每頁條數。',
        'pagination-labels.properties.page.description': '生成數字頁碼按鈕的無障礙標籤。',
        'pagination-labels.properties.jump-backward.description': '向前跳過一組頁面的操作標籤。',
        'pagination-labels.properties.jump-forward.description': '向後跳過一組頁面的操作標籤。',
        'pagination-labels.properties.page-size.description': '每頁條數選擇器的標籤。',
        'pagination-labels.properties.items-per-page.description': '格式化每頁條數選項。',
        'pagination-labels.properties.jump-to.description': '跳轉頁碼輸入框的標籤。',
        'pagination-labels.properties.page-unit.description': '頁碼旁顯示的單位。',
        'pagination-labels.properties.selected.description':
          '已選數量的字尾文案，僅在 selectedCount 大於零時追加到總數後。',
        'pagination-labels.properties.total.description':
          '格式化總數和當前顯示範圍，包含首尾兩項。',
        'pagination-props.properties.size.description': '頁碼、每頁條數選擇與快速跳轉的尺寸。',
        'pagination-props.properties.align.description': '可用寬度內的對齊方式。',
        'pagination-props.properties.show-all.description':
          '同時啟用總數、每頁條數和快速跳轉；各獨立開關優先。',
        'pagination-props.properties.selected-count.description':
          '跨頁已選條目數，追加在總數後；未傳入或為零時隱藏。',
        'pagination-props.properties.show-total.description': '顯示總數或自定義當前範圍的摘要。',
        'pagination-props.properties.show-size-changer.description': '顯示每頁條數選擇器。',
        'pagination-props.properties.show-quick-jumper.description': '顯示指定頁碼的跳轉輸入框。',
        'pagination-props.properties.page-size-options.description':
          '正整數選項，始終包含當前每頁條數。',
        'pagination-props.properties.previous-label.description': '上一頁按鈕的可見內容。',
        'pagination-props.properties.next-label.description': '下一頁按鈕的可見內容。',
        'pagination-props.properties.labels.description': '可見文案與無障礙名稱，預設為英文。',
        'pagination-props.properties.on-change.description': '同時報告請求的頁碼和每頁條數。',
        'pagination-props.properties.disabled.description': '啟用後禁止互動。',
        'pagination-props.properties.page.description': '受控頁碼，從 1 開始。',
        'pagination-props.properties.total.description': '所有頁面的條目總數。',
        'pagination-props.properties.default-page.description': '初始頁碼，從 1 開始。',
        'pagination-props.properties.page-size.description': '受控的每頁條數。',
        'pagination-props.properties.default-page-size.description': '初始每頁條數。',
      },
    },
    popover: {
      api: {
        'popover-content-props.properties.align-offset.description':
          '限制浮層在可視範圍內之前的交叉軸位移量，單位為像素。正值向右或向下移動。',
        'popover-props.properties.open.description': '受控的顯示狀態。',
        'popover-props.properties.default-open.description': '未傳 open 時的初始顯示狀態。',
        'popover-props.properties.on-open-change.description': '元件請求開啟或關閉時呼叫。',
        'popover-props.properties.trigger.description':
          '指標啟用方式；兩種模式均支援鍵盤與觸控點選。',
        'popover-props.properties.disabled.description': '啟用後禁止互動。',
        'popover-props.properties.anchor.description': '浮層相對於觸發按鈕或完整的根控制元件定位。',
        'popover-props.properties.auto-focus.description':
          '展開時將焦點移入浮層；設為 false 時保留可編輯輸入的焦點。',
        'popover-props.properties.restore-focus-on-close.description':
          '程式關閉後將焦點返回觸發器；Escape 始終返回焦點。',
        'popover-trigger-props.properties.variant.description':
          '未提供自定義 render 時的 Virgo Button 樣式。',
        'popover-trigger-props.properties.size.description':
          '未提供自定義 render 時的 Virgo Button 尺寸。',
        'popover-trigger-props.properties.render.description': '提供轉發原生屬性與 ref 的按鈕。',
        'popover-content-props.properties.arrow.description': '顯示指向觸發器的裝飾箭頭。',
        'popover-content-props.properties.placement.description':
          '邏輯 Start/End 對齊遵循觸發器的文字方向。',
        'popover-content-props.properties.offset.description':
          '觸發器與面板之間的間距，單位為畫素。',
      },
    },
    progress: {
      api: {
        'progress-props.properties.value.description': '當前完成量。',
        'progress-props.properties.max.description': '完整軌道表示的總量。',
        'progress-props.properties.size.description': '軌道厚度。',
        'progress-props.properties.intent.description': '語義指示器顏色。',
        'progress-props.properties.label.description': '軌道上方的可選可見標籤。',
        'progress-props.properties.show-value.description': '在軌道上方顯示歸一化百分比。',
      },
    },
    radio: {
      api: {
        'radio-props.properties.children.description': '單選控制元件旁的可選可見標籤。',
        'radio-props.properties.class-name.description': '應用到 Radio 根標籤的自定義 class。',
        'radio-group-props.properties.class-name.description':
          '應用到 RadioGroup 根節點的自定義 class。',
        'radio-group-props.properties.default-value.description': '非受控模式下的初始選中值。',
        'radio-group-props.properties.children.description': '共享組選中值的單選項。',
        'radio-group-props.properties.value.description': '受控的選中值。',
        'radio-group-props.properties.disabled.description': '禁用分組中的所有單選控制元件。',
        'radio-group-props.properties.name.description': '轉發到分組 radio 輸入的共享原生 name。',
        'radio-group-props.properties.on-value-change.description': '選中值變化時呼叫。',
        'radio-group-props.properties.orientation.description': '分組的版面配置方向。',
      },
    },
    result: {
      api: {
        'result-props.properties.status.description': '結果或異常狀態。',
        'result-props.properties.icon.description': '替換預設狀態圖示的裝飾圖案。',
        'result-props.properties.title.description': '結果標題，用於命名結果區域。',
        'result-props.properties.description.description': '輔助說明和恢復指引。',
        'result-props.properties.heading-level.description': '與文件層級匹配的標題級別。',
        'result-props.properties.primary-action.description': '主要的恢復或繼續操作。',
        'result-props.properties.secondary-action.description': '可選的次要導覽或恢復操作。',
        'result-props.properties.extra.description': '操作下方的額外業務內容。',
        'result-title-props.properties.as.description': '組合標題使用的標題元素。',
      },
    },
    'segmented-control': {
      api: {
        'segmented-control-props.properties.variant.description': '分段控制元件的視覺樣式。',
        'segmented-control-props.properties.size.description': '分段控制元件的視覺密度。',
        'segmented-control-props.properties.motion.description': '選中指示器的過渡樣式。',
        'segmented-control-props.properties.class-name.description':
          '應用到分段控制元件根節點的自定義 class。',
        'segmented-control-props.properties.default-value.description':
          '非受控模式下的初始選中值。',
        'segmented-control-props.properties.children.description': '共享組選中值的單選項。',
        'segmented-control-props.properties.value.description': '受控的選中值。',
        'segmented-control-props.properties.disabled.description': '禁用分組中的所有單選控制元件。',
        'segmented-control-props.properties.name.description':
          '轉發到分組 radio 輸入的共享原生 name。',
        'segmented-control-props.properties.on-value-change.description': '選中值變化時呼叫。',
        'segmented-control-item-props.properties.value.description': '此分段表示的值。',
        'segmented-control-item-props.properties.children.description': '分段的可見標籤或內容。',
        'segmented-control-item-props.properties.icon.description':
          '顯示在分段標籤前的可選裝飾圖示。',
        'segmented-control-item-props.properties.tooltip.description':
          '滑鼠懸停或鍵盤聚焦時顯示提示；false 不顯示。',
        'segmented-control-item-props.properties.class-name.description':
          '應用到分段根節點的自定義 class。',
      },
    },
    select: {
      api: {
        'select-content-props.properties.align-offset.description':
          '限制浮層在可視範圍內之前的交叉軸位移量，單位為像素。正值向右或向下移動。',
        'select-props.properties.typeahead-on-trigger.description':
          '單選清單收合時，在觸發按鈕上輸入標籤開頭的文字即可選取。',
        'select-option-props.properties.text-value.description':
          '為含圖示或自訂內容的選項指定鍵盤比對文字，預設使用標籤文字。',
        'select-content-props.properties.scroll-arrows.description':
          '清單超出可用高度時顯示捲動箭頭，將滑鼠游標移至箭頭上即可捲動。',
        'select-content-props.properties.align-item-with-trigger.description':
          '以方向鍵開啟時聚焦目前選項。向上或向下展開且空間足夠時，選取項目與觸發按鈕置中對齊。',
        'select-group-props.properties.label.description': '可見的群組標題，預設用作無障礙名稱。',
        'select-props.properties.children.description': '此選擇器的觸發器與選項。',
        'select-props.properties.size.description': '控制觸發按鈕與選項的大小及間距。',
        'select-props.properties.invalid.description': '標記選擇值無效。',
        'select-props.properties.class-name.description': '應用到選擇器根容器的類名。',
        'select-props.properties.default-value.description': '非受控模式下的初始選中值。',
        'select-props.properties.id.description': '應用到互動觸發器的標識。',
        'select-props.properties.value.description': '與選項匹配的受控值。',
        'select-props.properties.disabled.description': '啟用後禁止互動。',
        'select-props.properties.name.description': '表單欄位名。多選時同一欄位名提交多個值。',
        'select-props.properties.read-only.description':
          '保留聚焦能力，同時阻止開啟列表或改變選擇。',
        'select-props.properties.open.description': '受控的顯示狀態。',
        'select-props.properties.default-open.description': '未傳 open 時的初始顯示狀態。',
        'select-props.properties.on-open-change.description': '元件請求開啟或關閉時呼叫。',
        'select-props.properties.on-value-change.description': '選中新選項時傳回其值。',
        'select-multiple-props.properties.children.description': '此選擇器的觸發器與選項。',
        'select-multiple-props.properties.size.description': '內建控制元件的尺寸規格。',
        'select-multiple-props.properties.invalid.description': '標記選擇值無效。',
        'select-multiple-props.properties.class-name.description': '應用到選擇器根容器的類名。',
        'select-multiple-props.properties.default-value.description': '初始選中值。',
        'select-multiple-props.properties.id.description': '應用到互動觸發器的標識。',
        'select-multiple-props.properties.value.description': '受控選中值，空陣列表示沒有選擇。',
        'select-multiple-props.properties.disabled.description': '啟用後禁止互動。',
        'select-multiple-props.properties.name.description':
          '表單欄位名。多選時同一欄位名提交多個值。',
        'select-multiple-props.properties.read-only.description':
          '保留聚焦能力，同時阻止開啟列表或改變選擇。',
        'select-multiple-props.properties.open.description': '受控的顯示狀態。',
        'select-multiple-props.properties.default-open.description': '未傳 open 時的初始顯示狀態。',
        'select-multiple-props.properties.on-open-change.description': '元件請求開啟或關閉時呼叫。',
        'select-multiple-props.properties.on-value-change.description':
          '勾選選項或移除選中值時呼叫。',
        'select-trigger-props.properties.children.description': '替代選中標籤的自定義內容。',
        'select-trigger-props.properties.placeholder.description': '沒有選中項時顯示的內容。',
        'select-trigger-props.properties.render-value.description':
          '自定義選中值呈現，保留選項名稱和鍵盤行為。',
        'select-trigger-props.properties.indicator.description':
          '自定義裝飾指示器；null 隱藏指示器。',
        'select-trigger-props.properties.aria-invalid.description':
          '表示輸入值不符合應用期望的格式。',
        'select-content-props.properties.children.description': '浮層中顯示的選項列表。',
        'select-content-props.properties.offset.description': '觸發器與浮層之間的畫素間距。',
        'select-content-props.properties.placement.description':
          '優先展開方向；空間不足時自動翻轉並約束在視口內。',
        'select-option-props.properties.children.description': '此選項的可見標籤。',
        'select-option-props.properties.intent.description':
          '選中值和可移除已選標籤的語義顏色；下拉選項保持中性樣式。',
        'select-option-props.properties.value.description': '此選項的唯一標識。',
        'select-option-props.properties.disabled.description': '禁止選擇此項，鍵盤導覽時跳過。',
      },
    },
    separator: {
      api: {
        'separator-props.properties.orientation.description': '版面配置與語義方向。',
        'separator-props.properties.decorative.description': '移除分隔符語義，僅保留視覺分隔線。',
        'separator-props.properties.children.description': '水平分隔線的可選非互動標籤。',
        'separator-props.properties.label-align.description':
          '水平分隔線上的標籤位置；start/end 遵循文字方向。',
      },
    },
    skeleton: {
      api: {
        'skeleton-props.properties.variant.description': '佔位形狀。',
        'skeleton-props.properties.animated.description': '啟用基於 token 的載入脈衝。',
      },
    },
    slider: {
      api: {
        'slider-props.properties.size.description': '視覺密度。',
        'slider-props.properties.value.description': '受控數值，遵守 min/max/step 約束。',
        'slider-props.properties.default-value.description':
          '初始數值，預設使用最小值與最大值的中點。',
        'slider-props.properties.on-value-change.description': '原生指標或鍵盤操作改變數值時呼叫。',
        'slider-range-props.properties.size.description': '視覺密度。',
        'slider-range-props.properties.value.description':
          '按順序排列的受控數值；滑塊不能越過相鄰滑塊。',
        'slider-range-props.properties.default-value.description':
          '初始滑塊數值，預設使用 min 和 max。',
        'slider-range-props.properties.min.description': '所有滑塊共享的最小範圍值。',
        'slider-range-props.properties.max.description': '所有滑塊共享的最大範圍值。',
        'slider-range-props.properties.step.description': '從 min 開始的數值步長。',
        'slider-range-props.properties.thumb-labels.description':
          '按數值順序指定每個滑塊的無障礙名稱。',
        'slider-range-props.properties.get-value-text.description':
          '格式化滑塊的無障礙數值文字和可見提示。',
        'slider-range-props.properties.on-value-change.description':
          '指標或鍵盤改變數值時返回有序數值陣列。',
        'slider-range-props.properties.on-thumb-focus.description':
          '滑塊獲得焦點時返回其從零開始的索引。',
        'slider-range-props.properties.name.description': '原生表單提交時使用的重複欄位名稱。',
        'slider-range-props.properties.disabled.description': '禁用互動，並從表單提交中排除數值。',
        'slider-range-props.properties.read-only.description':
          '保持可聚焦和表單數值，同時禁止編輯。',
        'slider-range-props.properties.required.description': '透過統一欄位語義標記為必填。',
      },
    },
    spinner: {
      api: {
        'spinner-props.properties.size.description': 'Spinner 尺寸。',
        'spinner-props.properties.intent.description': '顏色來源。current 繼承周圍文字顏色。',
      },
    },
    statistic: {
      api: {
        'statistic-animation-options.properties.from.description': '首次數字動畫的起始值。',
        'statistic-animation-options.properties.duration.description':
          '首次動畫時長，單位為毫秒，預設使用 560 毫秒動效 Token。',
        'statistic-animation-options.properties.update-duration.description':
          '後續數值變化的動畫時長，單位為毫秒，預設使用 360 毫秒動效 Token。',
        'statistic-props.properties.label.description': '指標的可訪問標籤。',
        'statistic-props.properties.value.description': '顯示的指標數值，零也會顯示。',
        'statistic-props.properties.animation.description':
          '為有限數值啟用動畫，使用減速動效 Token，並遵循減少動態效果設定。',
        'statistic-props.properties.formatter.description':
          '格式化數值和動畫中間值。value 傳入數字，單位透過 suffix 提供。',
        'statistic-props.properties.prefix.description': '數值前的內容，例如貨幣符號。',
        'statistic-props.properties.suffix.description': '數值後的內容，例如單位。',
        'statistic-props.properties.trend.description': '變化內容，通常使用 Statistic.Trend 組合。',
        'statistic-props.properties.description.description': '指標的輔助說明。',
        'statistic-props.properties.loading.description':
          '使用 Skeleton 替換數值，並提供 aria-busy 狀態。',
        'statistic-value-props.properties.value.description':
          '組合插槽的數值。顯式 children 優先。',
        'statistic-value-props.properties.animation.description':
          '可選數字動畫，與 Statistic.Root 的行為一致。',
        'statistic-value-props.properties.formatter.description': '格式化數值及動畫中間值。',
        'statistic-trend-props.properties.direction.description': '變化方向，與語義顏色分別設定。',
        'statistic-trend-props.properties.intent.description': '變化的語義：正向、負向或中性。',
      },
    },
    steps: {
      api: {
        'steps-props.properties.orientation.description': '有序步驟的排列方向。',
        'steps-item-props.properties.status.description': '由業務控制的進度狀態。',
        'steps-trigger-props.description': '預設使用文字按鈕。純圖示觸發器必須提供無障礙名稱。',
        'steps-trigger-props.properties.children.description':
          '操作的可見文字標籤。\n按鈕唯一可見內容中的圖示。',
        'steps-trigger-props.properties.icon-only.description':
          '保留預設文字按鈕版面配置。\n呈現僅包含操作圖示的緊湊控制元件。',
        'steps-trigger-props.properties.shape.description':
          '文字按鈕不使用僅圖示按鈕的幾何形狀。\n僅圖示按鈕的幾何形狀。',
        'steps-trigger-props.properties.leading-icon.description': '標籤前的裝飾內容。',
        'steps-trigger-props.properties.trailing-icon.description': '標籤後的裝飾內容。',
        'steps-trigger-props.properties.variant.description': '按鈕的視覺樣式。',
        'steps-trigger-props.properties.size.description': '按鈕的視覺尺寸。',
        'steps-trigger-props.properties.aria-label.description':
          '當前元素的可訪問名稱。\n操作沒有可見文字時必須提供可訪問名稱。',
      },
    },
    surface: {
      api: {
        'surface-radius.description': '現有 Radius Foundation 鍵，為 UI 使用方提供輕量介面。',
        'surface-background.description': '僅用於裝飾背景。有意義的影象內容應使用 img 元素。',
        'surface-background.properties.type.description': '選擇 CSS 顏色、漸變或裝飾圖片。',
        'surface-props.properties.tone.description': '語義表面顏色。',
        'surface-props.properties.material.description': '表面樣式，獨立於色調與背景。',
        'surface-props.properties.background.description': '材質下方的可選裝飾背景。影象不會重複。',
        'surface-props.properties.elevation.description': '現有的主題適配層級。',
        'surface-props.properties.radius.description': '現有圓角 token。',
        'surface-props.properties.border.description':
          '語義邊框。glass 預設為 subtle，其他材質預設為 none。',
      },
    },
    switch: {
      api: {
        'switch-props.properties.appearance.description': '標準膠囊形開關或控制檯推子外觀。',
        'switch-props.properties.size.description': '預設與緊湊視覺尺寸。',
        'switch-props.properties.checked-content.description': '選中時顯示在開關內部的裝飾內容。',
        'switch-props.properties.unchecked-content.description':
          '未選中時顯示在開關內部的裝飾內容。',
        'switch-props.properties.children.description': '開關控制元件旁的可選可見標籤。',
        'switch-props.properties.class-name.description': '應用到 Switch 根標籤的自定義 class。',
        'switch-props.properties.on-checked-change.description': '選中狀態變化時呼叫。',
      },
    },
    table: {
      api: {
        'table-props.properties.density.description':
          '統一控制單元格內邊距及表頭、資料行的最小高度。',
        'table-props.properties.border.description':
          '邊框樣式。separators 僅分隔相鄰行，不繪製外邊緣。',
        'table-props.properties.header-dividers.description': '列標題之間的短豎分隔線，預設顯示。',
        'table-props.properties.resizable.description':
          '統一開啟所有列的指標拖動和鍵盤列寬調整，預設關閉。',
        'table-props.properties.min-column-width.description': '調整列寬時允許的最小畫素寬度。',
        'table-props.properties.max-column-width.description':
          '調整列寬時允許的最大畫素寬度，預設不限制。',
        'table-props.properties.column-widths.description':
          '按可見列順序傳入受控列寬；關閉拖動時仍然生效。',
        'table-props.properties.on-column-widths-change.description':
          '滑鼠或鍵盤調整列寬後觸發；列標識與順序由使用方管理。',
        'table-props.properties.striped.description': '交替顯示錶格主體行的背景。',
        'table-props.properties.hoverable.description': '高亮指標懸停的行。',
        'table-props.properties.sticky-header.description': '將列標題固定在最近的滾動視口內。',
        'table-fixed-cell-props.properties.fixed.description':
          '將單元格固定在滾動視口的邏輯起始側或末尾側。',
        'table-fixed-cell-props.properties.sticky-offset.description':
          '同側前置固定列的累計寬度，單位為畫素。',
        'table-sort-button-props.properties.sort-mode.description':
          '雙箭頭三態，或單箭頭在對應方向與未排序之間切換。',
        'table-sort-button-props.properties.direction.description': '受控的排序方向。',
        'table-sort-button-props.properties.default-direction.description':
          '非受控模式下的初始排序方向。',
        'table-sort-button-props.properties.directions.description':
          '按指定方向順序切換，再回到未排序；預設支援升序和降序。',
        'table-sort-button-props.properties.on-direction-change.description':
          '請求下一個排序方向：未排序 → 升序 → 降序 → 未排序。',
        'table-header-sort-control.properties.enabled.description':
          '顯示排序按鈕，關閉時保留箭頭形態，預設 true。',
        'table-header-sort-control.properties.mode.description': '箭頭形態與切換順序，預設 both。',
        'table-header-sort-control.properties.direction.description':
          '受控排序方向，同時對映到表頭的 aria-sort，預設 none。',
        'table-header-sort-control.properties.on-direction-change.description':
          '請求排序方向變化時呼叫；資料排序由使用方管理。',
        'table-header-controls.properties.layout.description':
          '標題固定在起始側，或將標題和控制元件作為一個整體對齊。',
        'table-header-controls.properties.align.description':
          '對齊剩餘空間中的控制元件，或對齊標題與控制元件組成的整體，預設 end。',
        'table-header-controls.properties.sort.description': '排序控制元件；省略或 false 時隱藏。',
        'table-header-controls.properties.filter.description':
          '篩選控制元件，列名自動作為其標籤；省略或 false 時隱藏。',
        'table-header-controls.properties.search.description':
          '查詢控制元件，列名自動作為其標籤；省略或 false 時隱藏。',
        'table-head-props.properties.controls.description':
          '統一配置排序、篩選和查詢，順序固定，共用控制元件組對齊方式。',
        'table-head-props.properties.min-width.description': '當前列最小調整寬度，覆蓋表格預設值。',
        'table-head-props.properties.max-width.description': '當前列最大調整寬度，覆蓋表格預設值。',
        'table-head-props.properties.align.description':
          '未提供 controls 時對齊標題；提供後由 controls.align 統一控制對齊。',
        'table-head-props.properties.fixed.description':
          '將此列固定在滾動視口的邏輯起始側或末尾側。',
        'table-head-props.properties.sticky-offset.description':
          '同側前置固定列的累計寬度，單位為畫素。',
        'table-cell-props.properties.align.description': '邏輯方向的對齊方式，end 適用於數字列。',
        'table-cell-props.properties.fixed.description':
          '將單元格固定在滾動視口的邏輯起始側或末尾側。',
        'table-cell-props.properties.sticky-offset.description':
          '同側前置固定列的累計寬度，單位為畫素。',
        'table-row-props.properties.selected.description':
          '由使用方控制的選中外觀，不新增資料網格的選擇語義。',
        'table-filter-option.properties.value.description': '篩選選項的唯一值。',
        'table-filter-option.properties.label.description': '篩選選項的可見標籤。',
        'table-filter-option.properties.disabled.description': '啟用後禁止互動。',
        'table-filter-props.properties.tooltip.description':
          '提示內容，預設使用通用文案“篩選”；false 隱藏提示。',
        'table-filter-props.properties.size.description': '確定與重置操作按鈕的尺寸。',
        'table-filter-props.properties.label.description': '用於篩選按鈕和彈層可訪問名稱的列名。',
        'table-filter-props.properties.options.description': '可供勾選的篩選項。',
        'table-filter-props.properties.value.description': '受控的已生效篩選值，空陣列表示不篩選。',
        'table-filter-props.properties.default-value.description': '非受控模式下初始生效的篩選值。',
        'table-filter-props.properties.on-value-change.description':
          '確認或重置時觸發；勾選只改變草稿值。',
        'table-filter-props.properties.disabled.description': '禁用篩選入口。',
        'table-filter-props.properties.class-name.description': '應用到篩選根節點的自定義類名。',
        'table-selection-option.properties.key.description': '自定義操作的穩定標識。',
        'table-selection-option.properties.label.description': '選單項內容。',
        'table-selection-option.properties.on-select.description':
          '根據當前頁可選鍵和已選鍵返回新的選擇。',
        'table-selection-option.properties.disabled.description': '禁用此操作。',
        'table-selection-props.properties.row-keys.description':
          '當前頁可選行的鍵，按顯示順序排列；排除禁用行。',
        'table-selection-props.properties.value.description':
          '受控的已選鍵，可以包含其他頁的選擇。',
        'table-selection-props.properties.default-value.description': '非受控模式下的初始已選鍵。',
        'table-selection-props.properties.on-value-change.description':
          '核取方塊或選單操作改變選擇時觸發一次。',
        'table-selection-props.properties.selections.description':
          '可選批次選單。true 提供全選、反選和清空；陣列可排列內建和自定義操作；false 或空陣列隱藏箭頭。',
        'table-selection-props.properties.label.description': '當頁全選核取方塊的可訪問名稱。',
        'table-selection-props.properties.menu-label.description': '批次選擇選單入口的可訪問名稱。',
        'table-selection-props.properties.disabled.description':
          '禁用核取方塊和選單；當前頁無可選行時也會禁用。',
        'table-search-props.properties.label.description': '用於查詢按鈕和輸入框可訪問名稱的列名。',
        'table-search-props.properties.value.description': '受控的已生效文字查詢。',
        'table-search-props.properties.default-value.description':
          '非受控模式下初始生效的查詢文字。',
        'table-search-props.properties.on-value-change.description': '提交查詢或清空時觸發。',
        'table-search-props.properties.placeholder.description': '可選的輸入框佔位文案。',
        'table-search-props.properties.tooltip.description': '自定義提示文案；false 隱藏提示。',
        'table-search-props.properties.size.description': '查詢控制元件的尺寸，預設 small。',
        'table-search-props.properties.action-size.description': '搜尋彈出層按鈕的尺寸。',
        'table-search-props.properties.disabled.description': '禁用查詢入口。',
      },
    },
    tabs: {
      api: {
        'tabs-props.properties.variant.description': '標籤列表的視覺樣式。',
        'tabs-props.properties.align.description': '標籤頁在列表內的水平對齊方式。',
        'tabs-props.properties.class-name.description': '應用到 Tabs 根節點的自定義 class。',
        'tabs-props.properties.default-value.description': '非受控模式下初始啟用的標籤頁值。',
        'tabs-props.properties.children.description': '標籤控制元件及其關聯面板。',
        'tabs-props.properties.value.description': '受控的啟用標籤頁值。',
        'tabs-props.properties.on-value-change.description': '啟用標籤頁變化時呼叫。',
        'tabs-props.properties.addable.description':
          '為可編輯 card 標籤頁在 tablist 末尾新增操作。',
        'tabs-props.properties.on-add.description': '新增標籤頁操作啟用時呼叫。',
        'tabs-props.properties.add-label.description': '純圖示新增操作的無障礙名稱。',
        'tab-list-props.properties.class-name.description': '應用到 TabList 根節點的自定義 class。',
        'tab-props.properties.children.description': '可見標籤頁標籤。',
        'tab-props.properties.icon.description': '標籤頁標籤之前的可選裝飾圖示。',
        'tab-props.properties.tab-class-name.description': '可聚焦標籤按鈕的業務類名。',
        'tab-props.properties.label-class-name.description': '標籤槽位的業務類名。',
        'tab-props.properties.class-name.description': '應用到標籤條目包裹元素的自定義 class。',
        'tab-props.properties.value.description': '將此標籤頁與其面板關聯的值。',
        'tab-props.properties.closable.description':
          '為 card 標籤頁顯示指標關閉操作，並啟用 Delete 鍵。',
        'tab-props.properties.on-close.description': '關閉操作啟用時，以此標籤頁的值呼叫。',
        'tab-props.properties.close-label.description': '純圖示關閉操作的無障礙名稱。',
        'tab-panel-props.properties.class-name.description':
          '應用到 TabPanel 根節點的自定義 class。',
        'tab-panel-props.properties.value.description': '控制此面板的標籤頁值。',
      },
    },
    tag: {
      api: {
        'tag-props.properties.intent.description': '語義顏色樣式。',
        'tag-props.properties.variant.description': '表面樣式。',
        'tag-props.properties.size.description': '緊湊視覺尺寸。',
        'tag-props.properties.icon.description': '裝飾性前置圖示。',
        'tag-props.properties.closable.description': '顯示支援鍵盤訪問的關閉控制元件。',
        'tag-props.properties.disabled.description': '此標籤可互動時，禁用關閉控制元件。',
        'tag-props.properties.close-label.description': '關閉控制元件的無障礙名稱。',
        'tag-props.properties.on-close.description': '通知使用方；Tag 不會自行移除。',
      },
    },
    timeline: {
      api: {
        'timeline-props.properties.size.description': '視覺間距。',
        'timeline-item-props.properties.status.description': '事件進度的呈現方式。',
      },
    },
    'time-picker': {
      api: {
        'time-picker-props.properties.loop.description':
          '鍵盤導覽在首末可選值之間迴圈，滾輪在列表邊緣迴圈。',
        'time-picker-props.properties.show-seconds.description':
          '是否顯示秒列，未設定時根據值或 step 精度自動推斷。',
        'time-picker-props.properties.show-clear.description': '顯示清空操作，必填欄位不可清空。',
        'time-picker-props.properties.show-confirm.description':
          '顯示關閉面板的完成操作，選擇數值時仍立即更新。',
        'time-picker-props.properties.size.description': '視覺密度。',
        'time-picker-props.properties.value.description':
          '受控本地時間，格式為 HH:mm 或 HH:mm:ss，不進行時區轉換。',
        'time-picker-props.properties.default-value.description':
          '初始本地時間，空字串表示沒有值。',
        'time-picker-props.properties.on-value-change.description':
          '原生時間編輯改變數值時呼叫，包括清空。',
      },
    },
    toast: {
      api: {
        'toast-props.properties.timer-key.description':
          '變更此鍵可重新開始自動關閉倒數，保留目前的訊息節點。',
        'toast-root-props.properties.timer-key.description':
          '變更此鍵可重新開始自動關閉倒數，保留目前的訊息節點。',
        'toast-options.properties.id.description': '重複使用相同 ID 會取代目前的訊息並重設計時器。',
        'toast-options.properties.description.description': '在訊息下方顯示的補充資訊。',
        'toast-options.properties.appearance.description': '面板通知或依內容寬度顯示的精簡提示。',
        'toast-options.properties.priority.description': '螢幕閱讀器的播報優先順序。',
        'toast-options.properties.duration.description': '自動關閉前的毫秒數。設為 0 可維持顯示。',
        'toast-options.properties.icon.description': '取代狀態圖示。設為 false 可隱藏。',
        'toast-options.properties.intent.description': '決定圖示和強調色的語意狀態。',
        'toaster-props.properties.manager.description':
          '每個通知堆疊使用一個管理器。請在渲染週期外或狀態初始化函式中建立一次。',
        'toaster-props.properties.placement.description': '通知堆疊在可視區域中的位置。',
        'toaster-props.properties.portal.description':
          '將通知掛載到頁面版面外並保留主題與方向，設為 false 時在原位置顯示。',
        'toaster-props.properties.hotkey.description': '將焦點移入通知區域的快速鍵。',
        'toast-provider-props.properties.children.description': '共享此提供器的通知和顯示區域。',
        'toast-provider-props.properties.hotkey.description': '將焦點移入訊息視口的鍵盤快捷鍵。',
        'toast-props.properties.intent.description': '決定圖示和強調色的語義狀態。',
        'toast-props.properties.appearance.description': '訊息卡片或按內容寬度呈現的緊湊反饋。',
        'toast-props.properties.icon.description': '覆蓋狀態圖示；使用 false 隱藏圖示。',
        'toast-props.properties.open.description': '受控的顯示狀態。',
        'toast-props.properties.default-open.description': '未傳 open 時的初始顯示狀態。',
        'toast-props.properties.on-open-change.description': '元件請求開啟或關閉時呼叫。',
        'toast-props.properties.duration.description':
          '自動關閉延遲，單位為毫秒。使用 0 保持訊息開啟。',
        'toast-props.properties.priority.description': '播報優先順序。',
        'toast-root-props.properties.intent.description': '決定圖示和強調色的語義狀態。',
        'toast-root-props.properties.appearance.description':
          '訊息卡片或按內容寬度呈現的緊湊反饋。',
        'toast-root-props.properties.icon.description': '覆蓋狀態圖示；使用 false 隱藏圖示。',
        'toast-root-props.properties.open.description': '受控的顯示狀態。',
        'toast-root-props.properties.default-open.description': '未傳 open 時的初始顯示狀態。',
        'toast-root-props.properties.on-open-change.description': '元件請求開啟或關閉時呼叫。',
        'toast-root-props.properties.duration.description':
          '自動關閉延遲，單位為毫秒。使用 0 保持訊息開啟。',
        'toast-root-props.properties.priority.description': '播報優先順序。',
        'toast-action-props.properties.render.description':
          '渲染自定義按鈕，轉發提供的屬性與 ref。',
        'toast-close-props.properties.render.description': '渲染自定義按鈕，轉發提供的屬性與 ref。',
        'toast-viewport-props.properties.portal.description':
          '將訊息掛載到頁面版面配置外，並繼承主題和方向。設為 false 可在原位置渲染。',
        'toast-viewport-props.properties.placement.description': '通知堆疊在視口中的位置。',
      },
    },
    toolbar: {
      api: {
        'toolbar-props.description': '有名稱的獨立操作區，支援單個 Tab 停靠點和方向鍵導覽。',
        'toolbar-props.properties.loop.description': '方向鍵從最後一個可用控制元件迴圈到第一個。',
        'toolbar-props.properties.size.description': '組內按鈕的共同尺寸，按鈕顯式指定的尺寸優先。',
        'toolbar-props.properties.layout.description': '使用 custom 完整保留現有版面配置樣式。',
        'toolbar-props.properties.orientation.description': '控制元件排列方向。',
        'toolbar-props.properties.align.description': '主軸對齊方式。',
        'toolbar-props.properties.gap.description': '控制元件之間使用的間距 token。',
        'toolbar-props.properties.render.description':
          '透過 Surface 或其他 div 元件複用根節點，不增加 DOM 包裹。',
      },
    },
    tooltip: {
      api: {
        'tooltip-content-props.properties.align-offset.description':
          '限制浮層在可視範圍內之前的交叉軸位移量，單位為像素。正值向右或向下移動。',
        'tooltip-provider-props.properties.open-delay.description':
          '游標停留時的預設延遲毫秒數。鍵盤聚焦時立即顯示。',
        'tooltip-props.properties.anchor-ref.description':
          '受控提示可使用已有元素作為外部錨點；使用方處理懸停和聚焦。',
        'tooltip-props.properties.open.description': '受控的顯示狀態。',
        'tooltip-props.properties.default-open.description': '未傳 open 時的初始顯示狀態。',
        'tooltip-props.properties.on-open-change.description': '元件請求開啟或關閉時呼叫。',
        'tooltip-props.properties.disabled.description': '啟用後禁止互動。',
        'tooltip-props.properties.open-delay.description':
          '懸停延遲，單位為毫秒；鍵盤聚焦立即開啟。',
        'tooltip-props.properties.close-on-click.description':
          '啟用時關閉。設定為 false 時，在懸停或鍵盤聚焦期間保留動態反饋。',
        'tooltip-props.properties.smooth-transition.description':
          '在啟用此選項的提示之間平滑切換；普通提示保留自身延遲與淡入淡出。',
        'tooltip-provider-props.properties.children.description': '共享這些預設樣式的文字提示。',
        'tooltip-provider-props.properties.size.description':
          '後代提示的預設內容密度，也適用於控制元件內建的提示。',
        'tooltip-provider-props.properties.arrow.description': '後代提示預設是否顯示三角箭頭。',
        'tooltip-trigger-props.properties.variant.description': '內建按鈕的視覺樣式。',
        'tooltip-trigger-props.properties.size.description': '內建控制元件的尺寸規格。',
        'tooltip-trigger-props.properties.render.description':
          '將全部提供的屬性與 ref 轉發到原生按鈕。',
        'tooltip-content-props.properties.size.description':
          '內容密度，獨立於 Tooltip.Trigger 的按鈕尺寸。',
        'tooltip-content-props.properties.arrow.description': '顯示指向觸發器的裝飾箭頭。',
        'tooltip-content-props.properties.tone.description': '適配主題的語義顏色。',
        'tooltip-content-props.properties.anchor-ref.description':
          '可指定定位元素；懸停、聚焦和無障礙描述仍由觸發按鈕負責。',
        'tooltip-content-props.properties.placement.description': '文字提示的首選方向與對齊方式。',
        'tooltip-content-props.properties.offset.description': '觸發器與浮層之間的畫素間距。',
      },
    },
    tree: {
      api: {
        'tree-props.properties.size.description': '行密度。',
        'tree-props.properties.expanded-values.description': '已展開的分支值。',
        'tree-props.properties.default-expanded-values.description': '非受控模式下初始展開的分支。',
        'tree-props.properties.on-expanded-values-change.description': '展開或收起分支時呼叫。',
        'tree-props.properties.selected-values.description': '選中項的值，單選模式最多保留一個值。',
        'tree-props.properties.default-selected-values.description': '非受控模式下初始選中的條目。',
        'tree-props.properties.on-selected-values-change.description':
          '顯式選擇時呼叫，與焦點移動相互獨立。',
        'tree-props.properties.selection-mode.description':
          '單選、無需修飾鍵的多選，或僅導覽模式。',
        'tree-props.properties.disabled.description': '禁用整棵樹的互動。',
        'tree-item-props.properties.value.description': '當前樹內唯一的值。',
        'tree-item-props.properties.branch.description': '標識包含 Tree.Group 的可展開節點。',
        'tree-item-props.properties.disabled.description': '將該項排除在鍵盤導覽與選擇之外。',
        'tree-item-props.properties.text-value.description': '富內容項用於字首搜尋的純文字標籤。',
      },
    },
  } satisfies ApiDescriptionResources,
};
