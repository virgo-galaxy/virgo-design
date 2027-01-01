import type { ApiDescriptionResources } from '../../api-description-resources';

export const messages = {
  primitives: {
    slider: {
      api: {
        'slider-props.properties.value.description': '受控數值，遵守 min/max/step 約束。',
        'slider-props.properties.default-value.description':
          '初始數值，預設使用最小值與最大值的中點。',
        'slider-props.properties.on-value-change.description': '原生指標或鍵盤操作改變數值時呼叫。',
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
    'color-picker': {
      api: {
        'color-picker-content-props.properties.align-offset.description':
          '限制浮層在可視範圍內之前的交叉軸位移量，單位為像素。正值向右或向下移動。',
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
        'color-picker-swatch-props.properties.value.description':
          '此按鈕代表的 sRGB HEX 顏色，可包含透明度。',
        'color-picker-value-props.properties.letter-case.description': '顯示字母大小寫。',
        'color-picker-trigger-props.properties.render.description':
          '提供轉發原生屬性和 ref 的按鈕。',
        'color-picker-content-props.properties.placement.description':
          '邏輯 Start/End 對齊跟隨觸發器的方向。',
        'color-picker-content-props.properties.offset.description':
          '觸發器與面板間距，單位為畫素。',
        'color-picker-hex-field-props.properties.letter-case.description':
          '顯示字母大小寫；提交顏色保持規範的小寫格式。',
        'color-picker-hex-field-props.properties.include-alpha.description':
          '文字是否包含透明度位元組；關閉時 RGB 編輯仍保留透明度。',
        'color-picker-channel-field-props.properties.channel.description':
          '以 0 到 255 的整數編輯的 sRGB 通道。',
        'color-picker-area-props.properties.saturation-label.description':
          '可獨立使用鍵盤的飽和度滑塊名稱。',
        'color-picker-area-props.properties.brightness-label.description':
          '可獨立使用鍵盤的明度滑塊名稱。',
      },
    },
    'time-picker': {
      api: {
        'time-picker-props.properties.value.description':
          '受控本地時間，格式為 HH:mm 或 HH:mm:ss，不進行時區轉換。',
        'time-picker-props.properties.default-value.description':
          '初始本地時間，空字串表示沒有值。',
        'time-picker-props.properties.on-value-change.description':
          '原生時間編輯改變數值時呼叫，包括清空。',
      },
    },
    'date-picker': {
      api: {
        'date-picker-content-props.properties.align-offset.description':
          '限制浮層在可視範圍內之前的交叉軸位移量，單位為像素。正值向右或向下移動。',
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
        'date-picker-input-props.properties.type.description':
          '原生日期輸入遵循瀏覽器語言；文字輸入允許應用自行設定 YYYY-MM-DD 佔位提示並校驗日期。',
        'date-picker-trigger-props.properties.render.description':
          '提供一個轉發所給原生屬性與 ref 的按鈕。',
        'date-picker-content-props.properties.placement.description':
          '邏輯 Start/End 對齊遵循觸發按鈕的方向。',
        'date-picker-content-props.properties.offset.description':
          '觸發按鈕與面板的間距，單位為畫素。',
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
        'date-range.description': '包含起止日期的區間；端點為空表示單邊日期條件或正在選擇的區間。',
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
        'date-picker-range-input-props.properties.type.description':
          '文字輸入支援應用管理的日期格式；原生日期輸入遵循瀏覽器語言。',
        'date-picker-range-input-props.properties.edge.description': '此輸入編輯的區間端點。',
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
    timeline: {
      api: {},
    },
    form: {
      api: {
        'form-props.properties.disabled.description': '控制元件的預設禁用狀態，單個欄位可以覆蓋。',
        'form-props.properties.read-only.description': '控制元件的預設只讀狀態，不管理表單資料。',
      },
    },
    field: {
      api: {
        'field-props.properties.control-id.description':
          '欄位內單個控制元件的 ID，省略時自動生成。',
        'field-props.properties.disabled.description': '控制元件的預設禁用狀態。',
        'field-props.properties.read-only.description': '阻止編輯，同時保留聚焦與表單提交能力。',
        'field-props.properties.required.description': '將控制元件標為必填並顯示標籤指示符。',
        'field-props.properties.invalid.description':
          '由使用方提供的校驗狀態，Field 不執行資料校驗。',
        'field-control-props.properties.render.description':
          '使用欄位提供的語義屬性渲染自定義控制元件。',
        'field-control-attributes.properties.id.description': '與標籤關聯的控制元件標識。',
        'field-control-attributes.properties.disabled.description': '啟用後禁止互動。',
        'field-control-attributes.properties.read-only.description': '是否允許聚焦但禁止編輯。',
        'field-control-attributes.properties.required.description': '提交時是否需要填寫。',
        'field-control-attributes.properties.aria-describedby.description':
          '說明和反饋元素的標識，以空格分隔。',
        'field-control-attributes.properties.aria-invalid.description': '向輔助技術提供校驗狀態。',
        'field-control-attributes.properties.aria-required.description':
          '向輔助技術宣告必須填寫此控制元件。',
      },
    },
    table: {
      api: {
        'table-row-props.properties.selected.description':
          '由使用方控制的選中外觀，不新增資料網格的選擇語義。',
        'table-head-props.properties.sort-direction.description':
          '當前列的排序方向，對映到 aria-sort。',
        'table-sort-button-props.properties.direction.description': '受控的排序方向。',
        'table-sort-button-props.properties.default-direction.description':
          '非受控模式下的初始排序方向。',
        'table-sort-button-props.properties.directions.description':
          '排序方向的迴圈順序，最後回到未排序；可只包含升序或降序。',
        'table-sort-button-props.properties.on-direction-change.description':
          '請求迴圈中的下一個排序方向。',
      },
    },
    tree: {
      api: {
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
    combobox: {
      api: {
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
        'combobox-option-props.properties.value.description': '唯一且非空的選中值。',
        'combobox-option-props.properties.text-value.description': '用於篩選及填入輸入框的純文字。',
        'combobox-option-props.properties.keywords.description': '額外搜尋詞。',
        'combobox-option-props.properties.disabled.description': '可見，但不可選擇或高亮。',
        'combobox-group-props.properties.label.description': '可見分組標題及無障礙名稱。',
      },
    },
    accordion: {
      api: {
        'accordion-single-props.properties.type.description':
          'single 只展開一項，multiple 使用展開項的值陣列。',
        'accordion-single-props.properties.value.description':
          '受控的展開條目值。全部條目關閉時使用空字串。',
        'accordion-single-props.properties.default-value.description':
          '非受控模式下最初展開的條目值。',
        'accordion-single-props.properties.on-value-change.description': '展開條目變化時呼叫。',
        'accordion-single-props.properties.heading-level.description':
          '各條目標題區使用的標題層級。',
        'accordion-multiple-props.properties.type.description':
          'single 只展開一項，multiple 使用展開項的值陣列。',
        'accordion-multiple-props.properties.value.description': '受控的展開條目值。',
        'accordion-multiple-props.properties.default-value.description':
          '非受控模式下最初展開的條目值。',
        'accordion-multiple-props.properties.on-value-change.description': '展開條目變化時呼叫。',
        'accordion-multiple-props.properties.heading-level.description':
          '各條目標題區使用的標題層級。',
        'accordion-props.properties.type.description':
          'single 只展開一項，multiple 使用展開項的值陣列。',
        'accordion-props.properties.value.description':
          '受控的展開條目值。全部條目關閉時使用空字串。\n受控的展開條目值。',
        'accordion-props.properties.default-value.description':
          '非受控模式下最初展開的條目值。\n非受控模式下最初展開的條目值。',
        'accordion-props.properties.on-value-change.description':
          '展開條目變化時呼叫。\n展開條目變化時呼叫。',
        'accordion-props.properties.heading-level.description': '各條目標題區使用的標題層級。',
        'accordion-root-props.properties.type.description':
          'single 只展開一項，multiple 使用展開項的值陣列。',
        'accordion-root-props.properties.value.description':
          '受控的展開條目值。全部條目關閉時使用空字串。\n受控的展開條目值。',
        'accordion-root-props.properties.default-value.description':
          '非受控模式下最初展開的條目值。\n非受控模式下最初展開的條目值。',
        'accordion-root-props.properties.on-value-change.description':
          '展開條目變化時呼叫。\n展開條目變化時呼叫。',
        'accordion-root-props.properties.heading-level.description': '各條目標題區使用的標題層級。',
        'accordion-item-props.properties.value.description': '用於與根節點協調此條目的穩定值。',
        'accordion-item-props.properties.disabled.description':
          '阻止切換此條目，並在方向鍵導覽時跳過它。',
        'accordion-trigger-props.properties.render.description':
          '渲染自定義按鈕，轉發全部提供的屬性與 ref。',
      },
    },
    breadcrumb: {
      api: {
        'breadcrumb-props.properties.children.description': '按路徑順序渲染的麵包屑條目。',
        'breadcrumb-props.properties.separator.description': '條目之間的裝飾內容。',
        'breadcrumb-link-item-props.properties.render.description':
          '路由適配函式，需要將屬性、內容和 ref 轉發給原生連結。',
        'breadcrumb-link-item-props.properties.href.description': '原生連結目標。',
        'breadcrumb-link-item-props.properties.children.description': '可見條目內容。',
        'breadcrumb-current-item-props.properties.href.description': '當前頁不設定連結地址。',
        'breadcrumb-current-item-props.properties.render.description':
          '當前頁使用不可互動的文字標籤。',
        'breadcrumb-current-item-props.properties.children.description': '可見的當前頁面內容。',
        'breadcrumb-item-props.properties.render.description':
          '路由適配函式，需要將屬性、內容和 ref 轉發給原生連結。',
        'breadcrumb-item-props.properties.href.description': '原生連結目標。',
        'breadcrumb-item-props.properties.children.description':
          '可見條目內容。\n可見的當前頁面內容。',
      },
    },
    button: {
      api: {
        'button-props.description': '無樣式 Button primitive 暴露的原生按鈕屬性。',
      },
    },
    checkbox: {
      api: {
        'checkbox-props.properties.indeterminate.description': '將原生核取方塊顯示為部分選中狀態。',
        'checkbox-group-props.properties.value.description': '受控的選中值。',
        'checkbox-group-props.properties.default-value.description': '非受控模式下的初始選中值。',
        'checkbox-group-props.properties.on-value-change.description': '選中值變化時呼叫。',
        'checkbox-group-props.properties.name.description': '轉發到分組核取方塊的共享原生 name。',
        'checkbox-group-props.properties.disabled.description': '禁用分組中的所有核取方塊。',
        'checkbox-group-props.properties.children.description': '共享組選中值的核取方塊。',
      },
    },
    carousel: {
      api: {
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
      },
    },
    collapsible: {
      api: {
        'collapsible-props.properties.open.description': '受控開啟狀態。',
        'collapsible-props.properties.default-open.description': '非受控模式下的初始開啟狀態。',
        'collapsible-props.properties.on-open-change.description': '開啟狀態變化時呼叫。',
        'collapsible-root-props.properties.open.description': '受控開啟狀態。',
        'collapsible-root-props.properties.default-open.description':
          '非受控模式下的初始開啟狀態。',
        'collapsible-root-props.properties.on-open-change.description': '開啟狀態變化時呼叫。',
        'collapsible-trigger-props.properties.render.description':
          '渲染自定義按鈕，轉發全部提供的屬性與 ref。',
        'collapsible-content-props.properties.keep-mounted.description':
          '保留收起的內容供消費者製作動畫；內容不可互動，也不進入輔助技術樹。',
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
        'command-item-props.properties.value.description': '用於高亮和執行命令的唯一標識。',
        'command-item-props.properties.keywords.description': '此命令的附加搜尋詞。',
        'command-item-props.properties.disabled.description': '啟用後禁止互動。',
        'command-item-props.properties.text-value.description': '富內容命令用於搜尋的純文字標籤。',
        'command-item-props.properties.on-select.description':
          '使用者透過鍵盤或指標執行該命令時呼叫。',
      },
    },
    'context-menu': {
      api: {
        'context-menu-content-props.properties.align-offset.description':
          '限制浮層在可視範圍內之前的交叉軸位移量，單位為像素。正值向右或向下移動。',
        'context-menu-content-props.properties.placement.description':
          '首選彈層位置；會自動翻轉和偏移以保持在視口內。',
        'context-menu-content-props.properties.offset.description':
          '錨點與彈層之間的距離，單位為畫素。',
        'context-menu-props.properties.open.description': '受控模式下的選單顯示狀態。',
        'context-menu-props.properties.default-open.description': '非受控模式下的初始顯示狀態。',
        'context-menu-props.properties.on-open-change.description': '選單顯示狀態變化時呼叫。',
        'context-menu-props.properties.disabled.description': '禁用選單開啟操作。',
        'context-menu-trigger-props.description': '透過右鍵或鍵盤操作開啟上下文選單的目標元素。',
        'context-menu-trigger-props.properties.disabled.description':
          '禁用此目標元素的上下文選單觸發操作。',
        'context-menu-trigger-props.properties.render.description':
          '渲染自定義目標元素，並轉發提供的屬性和 ref。',
      },
    },
    cursor: {
      api: {
        'cursor-snapshot.properties.x.description': '指標橫座標，單位為 CSS 畫素。',
        'cursor-snapshot.properties.y.description': '指標縱座標，單位為 CSS 畫素。',
        'cursor-snapshot.properties.active.description': '當前作用域是否接管指標反饋。',
        'cursor-snapshot.properties.visible.description': '當前是否顯示游標圖形。',
        'cursor-snapshot.properties.pointer-type.description': '指標事件報告的裝置型別。',
        'cursor-snapshot.properties.buttons.description': '當前按下的指標按鍵位掩碼。',
        'cursor-follow-options.properties.tooltip.description':
          '允許後代 Tooltip 跟隨滑鼠懸停，鍵盤聚焦仍錨定元素。',
        'cursor-pointer.properties.get-snapshot.description':
          '穩定的外部儲存。在 effect 中訂閱，獲取每幀合併的更新，無需 React 重新渲染。',
        'cursor-pointer.properties.subscribe.description': '訂閱指標快照並返回取消訂閱函式。',
        'cursor-pointer.properties.reset.description':
          '隱藏並重置全部指標反饋，例如在客戶端導覽之前呼叫。',
        'cursor-pointer.properties.follow.description': '設定哪些浮層跟隨指標。',
        'cursor-pointer.properties.scope-ref.description': '指向此指標作用域容器的引用。',
        'cursor-provider-props.properties.cursor.description': '在指標位置繪製的自定義圖形。',
        'cursor-provider-props.properties.follow.description': '設定哪些浮層跟隨指標。',
        'cursor-provider-props.properties.disabled.description': '啟用後禁止互動。',
        'cursor-provider-props.properties.reset-key.description':
          '此值變化時重置反饋；SPA 導覽可傳入路由的 location key。',
        'cursor-provider-props.properties.hotspot.description':
          '自定義視覺內與指標重合的畫素座標。',
        'cursor-provider-props.properties.visual-class-name.description':
          '應用到 portal 中非互動視覺層的 class。',
        'cursor-follower-props.properties.placement.description':
          '相對於指標的首選方向和對齊方式。',
        'cursor-follower-props.properties.offset.description': '與指標的間距，單位為畫素。',
        'cursor-follower-props.properties.offset-x.description': '水平錨點調整量，單位為畫素。',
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
        'dialog-trigger-props.properties.render.description':
          '渲染自定義按鈕，轉發全部提供的屬性與 ref。',
        'dialog-portal-props.properties.children.description': '掛載到傳送容器的遮罩和內容。',
        'dialog-content-props.properties.on-open-auto-focus.description':
          '阻止預設行為可自行指定初始焦點。',
        'dialog-content-props.properties.on-close-auto-focus.description':
          '阻止預設行為可自行恢復焦點。',
        'dialog-content-props.properties.on-escape-key-down.description':
          '阻止預設行為可讓 Esc 保持對話方塊開啟。',
        'dialog-content-props.properties.on-pointer-down-outside.description':
          '阻止預設行為可忽略外部按下操作。',
        'dialog-close-props.properties.render.description':
          '渲染自定義按鈕，轉發全部提供的屬性與 ref。',
      },
    },
    dock: {
      api: {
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
        'dock-handle-props.properties.position.description': '移動手柄在 Dock.Root 中的邏輯位置。',
      },
    },
    dropdown: {
      api: {
        'dropdown-props.properties.trigger.description':
          '指標啟用方式；兩種模式均支援鍵盤與觸控啟用。',
        'dropdown-props.properties.open.description': '受控的顯示狀態。',
        'dropdown-props.properties.default-open.description': '未傳 open 時的初始顯示狀態。',
        'dropdown-props.properties.on-open-change.description': '元件請求開啟或關閉時呼叫。',
        'dropdown-props.properties.disabled.description': '啟用後禁止互動。',
        'dropdown-trigger-props.properties.render.description':
          '渲染自定義按鈕，轉發全部提供的屬性與 ref。',
        'dropdown-content-props.properties.placement.description':
          '首選物理位置；在視口邊緣翻轉與偏移。',
        'dropdown-content-props.properties.offset.description': '觸發器與浮層之間的畫素間距。',
        'dropdown-item-props.properties.checked.description':
          '提供 checked 時，條目變為 menuitemradio。',
        'dropdown-item-props.properties.on-select.description': '阻止事件預設行為可保持選單開啟。',
      },
    },
    input: {
      api: {
        'input-props.description': '無樣式 Input primitive 暴露的原生輸入屬性。',
      },
    },
    textarea: {
      api: {
        'textarea-props.description': '無樣式 Textarea primitive 暴露的原生文字區域屬性。',
      },
    },
    layout: {
      api: {
        'layout-props.properties.children.description': '按文件順序渲染的結構區域。',
        'layout-props.properties.direction.description': '直接子區域的排列方向。',
        'layout-lane-props.properties.children.description': '此空間分割槽內的結構子內容。',
        'layout-lane-props.properties.direction.description': '直接 Lane 子內容的排列方向。',
        'layout-sidebar-display-state.description': '側邊欄的展開、圖示欄與完全隱藏三種獨立狀態。',
        'layout-sidebar-state.properties.state.description': '當前解析後的顯示狀態。',
        'layout-sidebar-state.properties.set-state.description': '請求改變顯示狀態。',
        'layout-sidebar-state.properties.collapsed.description': '側邊欄當前是否處於摺疊狀態。',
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
        'layout-sidebar-props.properties.state.description': '受控顯示狀態。',
        'layout-sidebar-props.properties.default-state.description': '初始非受控顯示狀態。',
        'layout-sidebar-props.properties.on-state-change.description':
          '獨立 Sidebar 請求改變狀態時呼叫；共享作用域中的狀態控制應放在 SidebarProvider。',
        'layout-sidebar-props.properties.children.description':
          '側邊欄內容或接收當前狀態的渲染函式。',
        'layout-sidebar-trigger-props.properties.action.description':
          '與 Sidebar 或外層 SidebarProvider 共享的操作。',
        'layout-sidebar-trigger-props.properties.render.description':
          '自定義觸發器，需轉發提供的屬性和引用。',
        'layout-content-props.properties.as.description':
          '頁面主要區域或嵌入內容區域使用的語義元素。',
      },
    },
    menu: {
      api: {
        'menu-content-props.properties.align-offset.description':
          '限制浮層在可視範圍內之前的交叉軸位移量，單位為像素。正值向右或向下移動。',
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
        'menu-content-props.properties.placement.description':
          '首選彈層位置；會自動翻轉和偏移以保持在視口內。',
        'menu-content-props.properties.offset.description': '錨點與彈層之間的距離，單位為畫素。',
        'menu-item-props.properties.on-select.description':
          '使用 event.preventDefault() 取消選擇。',
        'menu-item-props.properties.close-on-select.description':
          '操作預設使用 true，複選 / 單選條目預設使用 false。',
        'menu-item-props.properties.text-value.description':
          '富內容的搜尋標籤。UI 會排除快捷鍵顯示文字。',
        'menu-props.properties.open.description': '受控模式下的選單顯示狀態。',
        'menu-props.properties.default-open.description': '非受控模式下的初始顯示狀態。',
        'menu-props.properties.on-open-change.description': '選單顯示狀態變化時呼叫。',
        'menu-props.properties.disabled.description': '禁用選單開啟操作。',
        'menu-radio-group-props.properties.value.description': '受控的選單單選項值。',
        'menu-radio-group-props.properties.default-value.description': '初始選中的選單單選項值。',
        'menu-radio-group-props.properties.on-value-change.description':
          '選中新的選單單選項時傳回其值。',
        'menu-radio-item-props.properties.value.description': '單選組內的唯一值。',
        'menu-radio-item-props.properties.on-select.description':
          '使用 event.preventDefault() 取消選擇。',
        'menu-radio-item-props.properties.close-on-select.description':
          '操作預設使用 true，複選 / 單選條目預設使用 false。',
        'menu-radio-item-props.properties.text-value.description':
          '富內容的搜尋標籤。UI 會排除快捷鍵顯示文字。',
        'menu-submenu-props.properties.open.description': '受控模式下的選單顯示狀態。',
        'menu-submenu-props.properties.default-open.description': '非受控模式下的初始顯示狀態。',
        'menu-submenu-props.properties.on-open-change.description': '選單顯示狀態變化時呼叫。',
        'menu-submenu-props.properties.disabled.description': '禁用選單開啟操作。',
        'menu-trigger-props.properties.render.description': '自定義觸發器，需轉發按鈕屬性和引用。',
      },
    },
    menubar: {
      api: {
        'menubar-content-props.properties.align-offset.description':
          '限制浮層在可視範圍內之前的交叉軸位移量，單位為像素。正值向右或向下移動。',
        'menubar-content-props.properties.placement.description':
          '首選彈層位置；會自動翻轉和偏移以保持在視口內。',
        'menubar-content-props.properties.offset.description': '錨點與彈層之間的距離，單位為畫素。',
        'menubar-menu-props.properties.value.description': '在選單欄中標識該頂層選單。',
        'menubar-menu-props.properties.disabled.description': '禁用選單開啟操作。',
        'menubar-props.properties.value.description': '開啟的頂層選單值；null 關閉全部選單。',
        'menubar-props.properties.default-value.description':
          '初始展開的頂層選單，null 表示全部關閉。',
        'menubar-props.properties.on-value-change.description':
          '報告新展開的選單，全部關閉時傳回 null。',
        'menubar-trigger-props.properties.render.description':
          '自定義觸發器，需轉發按鈕屬性和引用。',
      },
    },
    'navigation-menu': {
      api: {
        'navigation-menu-props.properties.orientation.description': '方向鍵導覽使用的方向。',
        'navigation-menu-props.properties.value.description': '受控的啟用條目值。',
        'navigation-menu-props.properties.default-value.description':
          '非受控模式下最初啟用的條目值。',
        'navigation-menu-props.properties.on-value-change.description': '連結啟用條目時呼叫。',
        'navigation-menu-root-props.properties.orientation.description': '方向鍵導覽使用的方向。',
        'navigation-menu-root-props.properties.value.description': '受控的啟用條目值。',
        'navigation-menu-root-props.properties.default-value.description':
          '非受控模式下最初啟用的條目值。',
        'navigation-menu-root-props.properties.on-value-change.description': '連結啟用條目時呼叫。',
        'navigation-menu-group-props.description':
          '放在 List 內，並透過 aria-labelledby 引用 GroupLabel 的 id。',
        'navigation-menu-group-label-props.description':
          '非互動分組標題，接受標準 div 屬性與 ref。',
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
        'navigation-menu-link-props.properties.render.description':
          '渲染自定義連結，轉發全部提供的屬性與 ref。',
        'navigation-menu-trigger-props.properties.render.description':
          '渲染自定義按鈕，轉發全部提供的屬性與 ref。',
      },
    },
    pagination: {
      api: {
        'pagination-state.properties.page.description': '當前頁碼，從 1 開始。',
        'pagination-state.properties.page-size.description': '當前每頁條數。',
        'pagination-state.properties.page-count.description': '可用總頁數。',
        'pagination-state.properties.total.description': '所有頁面的條目總數。',
        'pagination-state.properties.range.description': '當前首尾條目序號，無資料時為 [0, 0]。',
        'pagination-state.properties.items.description': '按顯示順序排列的頁碼與省略標記。',
        'pagination-state.properties.disabled.description': '啟用後禁止互動。',
        'pagination-state.properties.set-page.description': '請求跳轉到指定頁碼，從 1 開始。',
        'pagination-state.properties.set-page-size.description':
          '在一次變更通知中改變每頁條數並返回第一頁。',
        'pagination-props.properties.total.description': '所有頁面的條目總數。',
        'pagination-props.properties.page.description': '受控頁碼，從 1 開始。',
        'pagination-props.properties.default-page.description': '初始頁碼，從 1 開始。',
        'pagination-props.properties.page-size.description': '受控的每頁條數。',
        'pagination-props.properties.default-page-size.description': '初始每頁條數。',
        'pagination-props.properties.on-change.description': '同時報告請求的頁碼和每頁條數。',
        'pagination-props.properties.disabled.description': '啟用後禁止互動。',
        'pagination-props.properties.children.description':
          '分頁控制元件或接收當前狀態的渲染函式。',
        'pagination-item-props.properties.page.description': '此操作要跳轉到的目標頁碼。',
        'pagination-item-props.properties.current.description':
          '僅數字條目代表當前頁面，上一頁 / 下一頁或跳轉操作不代表當前頁面。',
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
        'popover-trigger-props.properties.render.description': '提供轉發原生屬性與 ref 的按鈕。',
        'popover-content-props.properties.placement.description':
          '邏輯 Start/End 對齊遵循觸發器的文字方向。',
        'popover-content-props.properties.offset.description':
          '觸發器與面板之間的間距，單位為畫素。',
      },
    },
    radio: {
      api: {
        'radio-group-props.properties.value.description': '受控的選中值。',
        'radio-group-props.properties.default-value.description': '非受控模式下的初始選中值。',
        'radio-group-props.properties.on-value-change.description': '選中值變化時呼叫。',
        'radio-group-props.properties.name.description': '轉發到分組 radio 輸入的共享原生 name。',
        'radio-group-props.properties.disabled.description': '禁用分組中的所有單選控制元件。',
        'radio-group-props.properties.orientation.description': '分組的版面配置方向。',
        'radio-group-props.properties.children.description': '共享組選中值的單選項。',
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
        'select-content-props.properties.align-item-with-trigger.description':
          '以方向鍵開啟時聚焦目前選項。向上或向下展開且空間足夠時，選取項目與觸發按鈕置中對齊。',
        'select-state.properties.multiple.description': '區分單選值和多選值陣列。',
        'select-state.properties.value.description': '當前選中值。單選時可能為空。',
        'select-props.properties.children.description': '此選擇器的觸發器與選項。',
        'select-props.properties.id.description': '應用到互動觸發器的標識。',
        'select-props.properties.value.description': '與選項匹配的受控值。',
        'select-props.properties.default-value.description': '非受控模式下的初始選中值。',
        'select-props.properties.on-value-change.description': '選中新選項時傳回其值。',
        'select-props.properties.open.description': '受控的顯示狀態。',
        'select-props.properties.default-open.description': '未傳 open 時的初始顯示狀態。',
        'select-props.properties.on-open-change.description': '元件請求開啟或關閉時呼叫。',
        'select-props.properties.disabled.description': '啟用後禁止互動。',
        'select-props.properties.read-only.description':
          '保留聚焦能力，同時阻止開啟列表或改變選擇。',
        'select-props.properties.name.description': '表單欄位名。多選時同一欄位名提交多個值。',
        'select-multiple-props.properties.value.description': '受控選中值，空陣列表示沒有選擇。',
        'select-multiple-props.properties.default-value.description': '初始選中值。',
        'select-multiple-props.properties.on-value-change.description':
          '勾選選項或移除選中值時呼叫。',
        'select-multiple-props.properties.id.description': '應用到互動觸發器的標識。',
        'select-multiple-props.properties.children.description': '此選擇器的觸發器與選項。',
        'select-multiple-props.properties.disabled.description': '啟用後禁止互動。',
        'select-multiple-props.properties.name.description':
          '表單欄位名。多選時同一欄位名提交多個值。',
        'select-multiple-props.properties.read-only.description':
          '保留聚焦能力，同時阻止開啟列表或改變選擇。',
        'select-multiple-props.properties.open.description': '受控的顯示狀態。',
        'select-multiple-props.properties.default-open.description': '未傳 open 時的初始顯示狀態。',
        'select-multiple-props.properties.on-open-change.description': '元件請求開啟或關閉時呼叫。',
        'select-remove-props.properties.value.description': '要移除的選中值，移除後聚焦觸發器。',
        'select-content-props.properties.placement.description':
          '優先展開方向；空間不足時自動翻轉並約束在視口內。',
        'select-content-props.properties.offset.description': '觸發器與浮層之間的畫素間距。',
        'select-option-props.properties.value.description': '此選項的唯一標識。',
        'select-option-props.properties.disabled.description': '禁止選擇此項，鍵盤導覽時跳過。',
      },
    },
    switch: {
      api: {
        'switch-props.properties.on-checked-change.description': '選中狀態變化時呼叫。',
      },
    },
    tabs: {
      api: {
        'tabs-props.properties.children.description': '標籤控制元件及其關聯面板。',
        'tabs-props.properties.value.description': '受控的啟用標籤頁值。',
        'tabs-props.properties.default-value.description': '非受控模式下初始啟用的標籤頁值。',
        'tabs-props.properties.on-value-change.description': '啟用標籤頁變化時呼叫。',
        'tab-props.properties.value.description': '將此標籤頁與其面板關聯的值。',
        'tab-panel-props.properties.value.description': '控制此面板的標籤頁值。',
      },
    },
    toast: {
      api: {
        'toast-props.properties.timer-key.description':
          '變更此鍵可重新開始自動關閉倒數，保留目前的訊息節點。',
        'toast-root-props.properties.timer-key.description':
          '變更此鍵可重新開始自動關閉倒數，保留目前的訊息節點。',
        'toast-provider-props.properties.children.description': '共享此提供器的通知和顯示區域。',
        'toast-provider-props.properties.hotkey.description': '將焦點移入訊息視口的鍵盤快捷鍵。',
        'toast-props.properties.open.description': '受控的顯示狀態。',
        'toast-props.properties.default-open.description': '未傳 open 時的初始顯示狀態。',
        'toast-props.properties.on-open-change.description': '元件請求開啟或關閉時呼叫。',
        'toast-props.properties.duration.description':
          '自動關閉延遲，單位為毫秒。使用 0 保持訊息開啟。',
        'toast-props.properties.priority.description': '播報優先順序。',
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
          '將訊息視口掛載到 document.body，並繼承宣告位置的主題和方向。',
      },
    },
    tooltip: {
      api: {
        'tooltip-content-props.properties.align-offset.description':
          '限制浮層在可視範圍內之前的交叉軸位移量，單位為像素。正值向右或向下移動。',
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
        'tooltip-trigger-props.properties.render.description':
          '將全部提供的屬性與 ref 轉發到原生按鈕。',
        'tooltip-content-props.properties.anchor-ref.description':
          '可指定定位元素；懸停、聚焦和無障礙描述仍由觸發按鈕負責。',
        'tooltip-content-props.properties.placement.description': '文字提示的首選方向與對齊方式。',
        'tooltip-content-props.properties.offset.description': '觸發器與浮層之間的畫素間距。',
      },
    },
  } satisfies ApiDescriptionResources,
};
