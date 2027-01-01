import type { ApiDescriptionResources } from '../../api-description-resources';

export const messages = {
  primitives: {
    slider: {
      api: {
        'slider-props.properties.value.description':
          '제어 가능한 수치이며, min/max/step 조건을 준수합니다.',
        'slider-props.properties.default-value.description':
          '초기 값으로, 기본적으로 최소값과 최대값의 중간값을 사용합니다.',
        'slider-props.properties.on-value-change.description':
          '원시 포인터 또는 키보드 조작으로 인해 값이 변경될 때 호출됩니다.',
        'slider-range-props.properties.value.description':
          '순서대로 배열된 제어 가능한 값들입니다. 슬라이더는 인접한 슬라이더를 넘어서지 못합니다.',
        'slider-range-props.properties.default-value.description':
          '초기 슬라이더 값으로, 기본적으로 min과 max를 사용합니다.',
        'slider-range-props.properties.min.description':
          '모든 슬라이더들이 공유하는 최소 범위 값입니다.',
        'slider-range-props.properties.max.description':
          '모든 슬라이더들이 공유할 수 있는 최대 범위 값입니다.',
        'slider-range-props.properties.step.description': 'min부터 시작하는 수치의 단계적 증가량.',
        'slider-range-props.properties.thumb-labels.description':
          '각 슬라이더의 접근성 이름을 숫자 순서대로 지정합니다.',
        'slider-range-props.properties.get-value-text.description':
          '포맷 슬라이더의 접근성 있는 숫자 텍스트와 가시적인 팁.',
        'slider-range-props.properties.on-value-change.description':
          '포인터나 키보드가 값을 변경할 때, 정렬된 값 배열로 돌아갑니다.',
        'slider-range-props.properties.on-thumb-focus.description':
          '슬라이더가 포커스가 되면, 0부터 시작하는 인덱스를 반환합니다.',
        'slider-range-props.properties.name.description':
          '원시 양식 제출 시 사용되는 중복된 필드 이름입니다.',
        'slider-range-props.properties.disabled.description':
          '대화형 기능을 비활성화하고, 폼 제출 시 숫자 값을 제외합니다.',
        'slider-range-props.properties.read-only.description':
          '초점을 맞추고 양식의 값을 유지하며, 동시에 편집을 금지합니다.',
        'slider-range-props.properties.required.description':
          '일치하는 필드 의미를 통해 필수 항목으로 표시됩니다.',
      },
    },
    'color-picker': {
      api: {
        'color-picker-content-props.properties.align-offset.description':
          '화면 안으로 위치를 조정하기 전 교차축 이동 거리입니다. 양수는 오른쪽 또는 아래로 이동합니다(픽셀).',
        'color-picker-props.properties.open.description': '제어 가능한 패널의 개방 상태.',
        'color-picker-props.properties.default-open.description': '초기 패널이 열린 상태.',
        'color-picker-props.properties.on-open-change.description':
          '색상 조정 패널이 열리거나 닫힐 때 호출됩니다.',
        'color-picker-props.properties.value.description':
          '제어된 sRGB 색상, 형식은 #rrggbb 또는 #rrggbbaa입니다.',
        'color-picker-props.properties.default-value.description': '초기 색상.',
        'color-picker-props.properties.on-value-change.description':
          '어떤 색상 선택 부분이 유효한 HEX 색상을 선택할 때 호출됩니다.',
        'color-picker-props.properties.name.description': '선택된 HEX 색상의 원본 폼 이름입니다.',
        'color-picker-props.properties.disabled.description':
          '색상 추출 컨트롤과 색상판을 비활성화합니다.',
        'color-picker-props.properties.read-only.description':
          '색상 변경을 방지하고, 동시에 현재 폼 값을 유지합니다.',
        'color-picker-swatch-props.properties.value.description':
          '이 버튼이 나타내는 sRGB HEX 색상에는 불투명도가 포함될 수 있습니다.',
        'color-picker-value-props.properties.letter-case.description': '문자의 대소를 표시합니다.',
        'color-picker-trigger-props.properties.render.description':
          '원본 속성과 ref를 전달할 수 있는 버튼을 제공합니다.',
        'color-picker-content-props.properties.placement.description':
          '논리적 시작/종료의 정렬은 트리거의 텍스트 방향을 따릅니다.',
        'color-picker-content-props.properties.offset.description':
          '트리거와 패널 사이의 간격, 단위는 픽셀입니다.',
        'color-picker-hex-field-props.properties.letter-case.description':
          '문자의 대소문자를 표시합니다. 제출된 소문자는 규정된 형태를 유지합니다.',
        'color-picker-hex-field-props.properties.include-alpha.description':
          '텍스트에 투명도 비트가 포함되어 있는지; RGB 편집 기능을 끄더라도 투명도는 유지됩니다.',
        'color-picker-channel-field-props.properties.channel.description':
          '0부터 255까지의 정수로 편집된 sRGB 채널입니다.',
        'color-picker-area-props.properties.saturation-label.description':
          '키보드를 사용할 수 있는 슬라이더의 이름입니다.',
        'color-picker-area-props.properties.brightness-label.description':
          '키보드를 사용할 수 있는 밝기 슬라이더의 이름입니다.',
      },
    },
    'time-picker': {
      api: {
        'time-picker-props.properties.value.description':
          '제어된 로컬 시간, 형식은 HH:mm 또는 HH:mm:ss입니다. 시간대 변환은 이루어지지 않습니다.',
        'time-picker-props.properties.default-value.description':
          '초기 로컨트리 타임존입니다. 빈 문자열은 값이 없음을 나타냅니다.',
        'time-picker-props.properties.on-value-change.description':
          '원시 시간 편집 시 값이 변경될 때 호출되며, 여기에는 데이터를 삭제하는 경우도 포함됩니다.',
      },
    },
    'date-picker': {
      api: {
        'date-picker-content-props.properties.align-offset.description':
          '화면 안으로 위치를 조정하기 전 교차축 이동 거리입니다. 양수는 오른쪽 또는 아래로 이동합니다(픽셀).',
        'date-picker-props.properties.value.description':
          '제어된 날짜 형식은 YYYY-MM-DD이며, 빈 문자열은 선택되지 않음을 나타냅니다.',
        'date-picker-props.properties.default-value.description': '초기 선택된 날짜.',
        'date-picker-props.properties.on-value-change.description':
          '편집 또는 캘린더 선택 시 호출됩니다.',
        'date-picker-props.properties.open.description': '제어 가능한 달력 플로터 상태입니다.',
        'date-picker-props.properties.default-open.description': '달력의 초기 상태입니다.',
        'date-picker-props.properties.on-open-change.description':
          '플로터를 열거나 닫을 때 호출됩니다.',
        'date-picker-props.properties.name.description': '선택된 값의 폼 컨트롤 이름입니다.',
        'date-picker-props.properties.min.description':
          '가장 이전에 선택할 수 있는 날짜, 해당 날짜를 포함합니다.',
        'date-picker-props.properties.max.description':
          '가장 늦게 선택할 수 있는 날짜, 해당 날짜를 포함합니다.',
        'date-picker-props.properties.disabled.description':
          '입력 및 플로터 기능을 비활성화합니다.',
        'date-picker-props.properties.read-only.description':
          '입력 내용을 집중할 수 있도록 유지하면서, 편집 및 캘린터 선택을 방지합니다.',
        'date-picker-input-props.properties.type.description':
          '원본 날짜 입력은 브라우저 언어를 따릅니다. 텍스트 입력 시, 애플리케이션이 자체적으로 YYYY-MM-DD 형식의 날짜 입력을 허용하며, 날짜를 확인하는 기능도 제공됩니다.',
        'date-picker-trigger-props.properties.render.description':
          '원본 속성과 ref를 전달할 수 있는 버튼을 제공합니다.',
        'date-picker-content-props.properties.placement.description':
          '논리적 시작/종료의 정렬은 트리거의 텍스트 방향을 따릅니다.',
        'date-picker-content-props.properties.offset.description':
          '트리거와 패널 사이의 간격, 단위는 픽셀입니다.',
        'date-picker-calendar-props.properties.auto-focus.description':
          '마운트할 때 선택된 날짜 또는 첫 번째 사용 가능한 날짜에 초점이 맞춰집니다.',
        'date-picker-calendar-props.properties.disabled.description':
          '키보드 탐색을 위한 모든 선택 항목을 비활성화합니다.',
        'date-picker-calendar-props.properties.month.description':
          '제어되는 달의 표시 형식은 YYYY-MM입니다.',
        'date-picker-calendar-props.properties.read-only.description':
          '내비게이션은 허용되지만, 선택은 제한됩니다.',
        'date-picker-calendar-props.properties.mode.description':
          '제어 가능한 패널 모드: 날짜 그리드 또는 12개월 그리드.',
        'date-picker-calendar-props.properties.default-month.description':
          '초기 달로, 기본적으로 선택된 날짜 또는 오늘과 같은 달을 사용합니다.',
        'date-picker-calendar-props.properties.on-month-change.description':
          '요청된 달의 내비게이션을 시각화할 때 호출됩니다.',
        'date-picker-calendar-props.properties.default-mode.description': '초기 패널 모드.',
        'date-picker-calendar-props.properties.on-mode-change.description':
          '패널 모드가 변경될 때 호출됩니다.',
        'date-picker-calendar-props.properties.render-header.description':
          '사용자 정의 헤드레이트를 설정합니다. 패널의 상태와 내비게이션 관련 제약은 그대로 유지됩니다.',
        'date-picker-calendar-props.properties.render-date-content.description':
          '날짜 숫자 아래에 비교적이 아닌 내용을 추가합니다.',
        'date-picker-calendar-props.properties.highlight-range.description':
          '시작 및 종료 날짜를 포함하는 구간을 강조하지만, 단일 날짜의 선택 값에는 변경되지 않습니다.',
        'date-picker-calendar-props.properties.is-date-unavailable.description':
          '사용자가 지정한 추가의 사용 불가일.',
        'date-picker-calendar-props.properties.locale.description':
          '달, 요일, 날짜 명칭에 사용되는 Intl 설정.',
        'date-picker-calendar-props.properties.week-starts-on.description':
          '매주 첫 번째 날, 0(일요일)부터 6(토일요일)까지.',
        'date-picker-calendar-props.properties.show-outside-days.description':
          '인접한 달의 날짜를 표시합니다.',
        'date-picker-calendar-props.properties.fixed-weeks.description':
          '주간을 6개의 행으로 고정적으로 표시합니다. false로 설정하면 현재 달에 필요한 행 수만 표시됩니다.',
        'date-picker-calendar-props.properties.previous-month-content.description':
          '지난달 버튼의 장식 내용입니다.',
        'date-picker-calendar-props.properties.next-month-content.description':
          '다음 달에 사용할 버튼의 장식 내용입니다.',
        'date-picker-calendar-props.properties.previous-month-label.description':
          '현지화된 지난달 버튼 태그입니다.',
        'date-picker-calendar-props.properties.next-month-label.description':
          '현지화된 다음 달 버튼 태그입니다.',
        'date-picker-calendar-props.properties.previous-year-label.description':
          '현지화된 지난해의 버튼 태그입니다.',
        'date-picker-calendar-props.properties.next-year-label.description':
          '현지화된 다음 해의 버튼 태그입니다.',
        'date-range.description':
          '시작 및 종료 날짜를 포함하는 구간입니다. 끝점이 비어 있는 경우, 이는 단일 쪽의 날짜 조건 또는 현재 선택 중인 구간을 나타냅니다.',
        'date-picker-range-props.properties.value.description':
          '통제된 시작 및 종료 날짜, 형식은 YYYY-MM-DD입니다.',
        'date-picker-range-props.properties.default-value.description': '초기 날짜 범위.',
        'date-picker-range-props.properties.on-value-change.description':
          '편집할 때 또는 날짜를 선택할 때마다 호출됩니다; 첫 번째로 선택된 종료 날짜는 비어 있습니다.',
        'date-picker-range-props.properties.names.description':
          '시작일과 종료일, 입력된 독립적인 폼 컨트롤의 이름입니다.',
        'date-picker-range-props.properties.disabled.description':
          '입력 및 플로터 기능을 비활성화합니다.',
        'date-picker-range-props.properties.max.description':
          '가장 늦게 선택할 수 있는 날짜, 해당 날짜를 포함합니다.',
        'date-picker-range-props.properties.min.description':
          '가장 이전에 선택할 수 있는 날짜, 해당 날짜를 포함합니다.',
        'date-picker-range-props.properties.read-only.description':
          '입력 내용을 집중할 수 있도록 유지하면서, 편집 및 캘린터 선택을 방지합니다.',
        'date-picker-range-props.properties.open.description':
          '제어 가능한 달력 플로터 상태입니다.',
        'date-picker-range-props.properties.default-open.description': '달력의 초기 상태입니다.',
        'date-picker-range-props.properties.on-open-change.description':
          '플로터를 열거나 닫을 때 호출됩니다.',
        'date-picker-range-input-props.properties.type.description':
          '텍스트 입력은 애플리케이션 관리에 의해 정의된 날짜 형식을 지원합니다. 원본 날짜 입력은 브라우저 언어에 따라 결정됩니다.',
        'date-picker-range-input-props.properties.edge.description':
          '이 입력된 편집 가능한 구간의 끝점입니다.',
        'date-picker-range-calendar-props.properties.disabled.description':
          '키보드 탐색을 위한 모든 선택 항목을 비활성화합니다.',
        'date-picker-range-calendar-props.properties.month.description':
          '제어되는 달의 표시 형식은 YYYY-MM입니다.',
        'date-picker-range-calendar-props.properties.read-only.description':
          '내비게이션은 허용되지만, 선택은 제한됩니다.',
        'date-picker-range-calendar-props.properties.default-month.description':
          '초기 달로, 기본적으로 선택된 날짜 또는 오늘과 같은 달을 사용합니다.',
        'date-picker-range-calendar-props.properties.on-month-change.description':
          '요청된 달의 내비게이션을 시각화할 때 호출됩니다.',
        'date-picker-range-calendar-props.properties.render-date-content.description':
          '날짜 숫자 아래에 비교적이 아닌 내용을 추가합니다.',
        'date-picker-range-calendar-props.properties.is-date-unavailable.description':
          '사용자가 지정한 추가의 사용 불가일.',
        'date-picker-range-calendar-props.properties.locale.description':
          '달, 요일, 날짜 명칭에 사용되는 Intl 설정.',
        'date-picker-range-calendar-props.properties.week-starts-on.description':
          '매주 첫 번째 날, 0(일요일)부터 6(토일요일)까지.',
        'date-picker-range-calendar-props.properties.fixed-weeks.description':
          '주간을 6개의 행으로 고정적으로 표시합니다. false로 설정하면 현재 달에 필요한 행 수만 표시됩니다.',
        'date-picker-range-calendar-props.properties.previous-month-content.description':
          '지난달 버튼의 장식 내용입니다.',
        'date-picker-range-calendar-props.properties.next-month-content.description':
          '다음 달에 사용할 버튼의 장식 내용입니다.',
        'date-picker-range-calendar-props.properties.previous-month-label.description':
          '현지화된 지난달 버튼 태그입니다.',
        'date-picker-range-calendar-props.properties.next-month-label.description':
          '현지화된 다음 달 버튼 태그입니다.',
        'date-picker-range-calendar-props.properties.previous-year-label.description':
          '현지화된 지난해의 버튼 태그입니다.',
        'date-picker-range-calendar-props.properties.next-year-label.description':
          '현지화된 다음 해의 버튼 태그입니다.',
      },
    },
    calendar: {
      api: {
        'calendar-header-render-props.properties.month.description':
          '현재 표시되는 달의 형식은 YYYY-MM입니다.',
        'calendar-header-render-props.properties.mode.description':
          '패널에는 날짜나 연도별 달들이 표시됩니다.',
        'calendar-header-render-props.properties.disabled.description':
          '사용 후에는 상호작용이 금지됩니다.',
        'calendar-header-render-props.properties.min-month.description':
          '페이지 상단에서 접근할 수 있는 가장 이전 달로 이동할 수 있습니다.',
        'calendar-header-render-props.properties.max-month.description':
          '페이지 상단에서 접근할 수 있는 가장 최근의 달에 대한 정보입니다.',
        'calendar-header-render-props.properties.on-month-change.description':
          '지정된 달로 전환 요청을 보냈습니다. 하지만 선택된 날짜는 변경되지 않았습니다.',
        'calendar-header-render-props.properties.on-mode-change.description':
          '요청은 날짜와 월별 정보 사이에서 전환됩니다.',
        'calendar-props.properties.value.description':
          '선택된 날짜는 YYYY-MM-DD 형식으로 입력해야 합니다. 빈 문자열은 선택하지 않은 것을 의미합니다.',
        'calendar-props.properties.default-value.description': '초기 선택된 날짜.',
        'calendar-props.properties.on-value-change.description':
          '사용할 날짜를 선택할 때 호출됩니다.',
        'calendar-props.properties.month.description': '제어되는 달의 표시 형식은 YYYY-MM입니다.',
        'calendar-props.properties.default-month.description':
          '초기 달로, 기본적으로 선택된 날짜 또는 오늘과 같은 달을 사용합니다.',
        'calendar-props.properties.on-month-change.description':
          '요청된 달의 내비게이션을 시각화할 때 호출됩니다.',
        'calendar-props.properties.mode.description':
          '제어 가능한 패널 모드: 날짜 그리드 또는 12개월 그리드.',
        'calendar-props.properties.default-mode.description': '초기 패널 모드.',
        'calendar-props.properties.on-mode-change.description': '패널 모드가 변경될 때 호출됩니다.',
        'calendar-props.properties.render-header.description':
          '사용자 정의 헤드레이트를 설정합니다. 패널의 상태와 내비게이션 관련 제약은 그대로 유지됩니다.',
        'calendar-props.properties.render-date-content.description':
          '날짜 숫자 아래에 비교적이 아닌 내용을 추가합니다.',
        'calendar-props.properties.highlight-range.description':
          '시작 및 종료 날짜를 포함하는 구간을 강조하지만, 단일 날짜의 선택 값에는 변경되지 않습니다.',
        'calendar-props.properties.min.description':
          '가장 이전에 선택할 수 있는 날짜, 해당 날짜를 포함합니다.',
        'calendar-props.properties.max.description':
          '가장 늦게 선택할 수 있는 날짜, 해당 날짜를 포함합니다.',
        'calendar-props.properties.is-date-unavailable.description':
          '사용자가 지정한 추가의 사용 불가일.',
        'calendar-props.properties.locale.description': '달, 요일, 날짜 명칭에 사용되는 Intl 설정.',
        'calendar-props.properties.week-starts-on.description':
          '매주 첫 번째 날, 0(일요일)부터 6(토일요일)까지.',
        'calendar-props.properties.show-outside-days.description': '인접한 달의 날짜를 표시합니다.',
        'calendar-props.properties.fixed-weeks.description':
          '주간을 6개의 행으로 고정적으로 표시합니다. false로 설정하면 현재 달에 필요한 행 수만 표시됩니다.',
        'calendar-props.properties.disabled.description':
          '키보드 탐색을 위한 모든 선택 항목을 비활성화합니다.',
        'calendar-props.properties.read-only.description':
          '내비게이션은 허용되지만, 선택은 제한됩니다.',
        'calendar-props.properties.auto-focus.description':
          '마운트할 때 선택된 날짜 또는 첫 번째 사용 가능한 날짜에 초점이 맞춰집니다.',
        'calendar-props.properties.previous-month-content.description':
          '지난달 버튼의 장식 내용입니다.',
        'calendar-props.properties.next-month-content.description':
          '다음 달에 사용할 버튼의 장식 내용입니다.',
        'calendar-props.properties.previous-month-label.description':
          '현지화된 지난달 버튼 태그입니다.',
        'calendar-props.properties.next-month-label.description':
          '현지화된 다음 달 버튼 태그입니다.',
        'calendar-props.properties.previous-year-label.description':
          '현지화된 지난해의 버튼 태그입니다.',
        'calendar-props.properties.next-year-label.description':
          '현지화된 다음 해의 버튼 태그입니다.',
      },
    },
    timeline: {
      api: {},
    },
    form: {
      api: {
        'form-props.properties.disabled.description':
          '컨트롤의 기본 비활성 상태; 단일 필드를 사용하여 이 설정을 덮어쓸 수 있습니다.',
        'form-props.properties.read-only.description':
          '컨트롤의 경우, 기본적으로 읽기 전용 상태입니다. 이 상태에서는 폼의 값을 관리할 수 없습니다.',
      },
    },
    field: {
      api: {
        'field-props.properties.control-id.description':
          '필드 내에서 개별 컨트롤의 ID입니다. 생략될 경우 자동으로 생성됩니다.',
        'field-props.properties.disabled.description': '컨트롤의 기본 비활성 상태입니다.',
        'field-props.properties.read-only.description':
          '편집을 방지하면서도, 폼의 제출 기능은 유지됩니다.',
        'field-props.properties.required.description':
          '컨트롤을 필수 입력란으로 표시하고 표시 태그를 나타냅니다.',
        'field-props.properties.invalid.description':
          '사용자가 제공하는 검증 상태입니다. 필드는 데이터 검증을 수행하지 않습니다.',
        'field-control-props.properties.render.description':
          '필드에서 제공하는 의미적 속성을 사용하여 사용자 정의 컨트롤을 렌더링합니다.',
        'field-control-attributes.properties.id.description':
          '태그와 연결된 컨트롤의 식별자입니다.',
        'field-control-attributes.properties.disabled.description':
          '사용 후에는 상호작용이 금지됩니다.',
        'field-control-attributes.properties.read-only.description':
          '편집을 금지하고 대신 초점을 맞추도록 허용하는지 여부입니다.',
        'field-control-attributes.properties.required.description':
          '제출 시 필요한 항목을 기재해야 하나요?',
        'field-control-attributes.properties.aria-describedby.description':
          '설명과 피드백 요소들의 식별자를 공백으로 구분하여 입력하세요.',
        'field-control-attributes.properties.aria-invalid.description':
          '보조 기술에 검증 상태를 제공합니다.',
        'field-control-attributes.properties.aria-required.description':
          '보조 기술 관련 문서에는 반드시 이 컨트롤을 입력해야 합니다.',
      },
    },
    table: {
      api: {
        'table-row-props.properties.selected.description':
          '사용자가 제어하는 선택된 외관은 데이터 그리드의 선택 의미를 추가하지 않습니다.',
        'table-head-props.properties.sort-direction.description':
          '현재 열의 정렬 방향, aria-sort에 매핑됩니다.',
        'table-sort-button-props.properties.direction.description': '제어 가능한 정렬 방향.',
        'table-sort-button-props.properties.default-direction.description':
          '비제어 모드에서의 초기 정렬 방향.',
        'table-sort-button-props.properties.directions.description':
          '정렬 방향의 순서가 마지막에 다시 비정렬된 상태로 돌아옵니다. 오름차순 또는 내림차순으로만 구성될 수 있습니다.',
        'table-sort-button-props.properties.on-direction-change.description':
          '요청 순서에서 다음으로 진행할 방향.',
      },
    },
    tree: {
      api: {
        'tree-props.properties.expanded-values.description': '확장된 분기 값들.',
        'tree-props.properties.default-expanded-values.description':
          '비제어 모드에서 초기로 펼쳐진 분기들.',
        'tree-props.properties.on-expanded-values-change.description':
          '분기가 펼쳐지거나 접혀질 때 호출됩니다.',
        'tree-props.properties.selected-values.description':
          '선택된 항목의 값은, 단일 선택 모드에서 최대 하나의 값만 남아 있습니다.',
        'tree-props.properties.default-selected-values.description':
          '비제어 모드에서 초기 선택된 항목.',
        'tree-props.properties.on-selected-values-change.description':
          '명시적으로 선택할 때 호출되며, 포커스 이동과는 독립적입니다.',
        'tree-props.properties.selection-mode.description':
          '단일 선택, 수정 키가 없는 다단 선택, 또는 단순한 내비게이션 모드만 사용할 수도 있습니다.',
        'tree-props.properties.disabled.description': '전체 나무의 상호작용을 비활성화합니다.',
        'tree-item-props.properties.value.description': '현재 트리 내에서 유일한 값입니다.',
        'tree-item-props.properties.branch.description':
          '이벤트에는 Tree.Group에 속한, 펼쳐질 수 있는 노드들이 포함됩니다.',
        'tree-item-props.properties.disabled.description':
          '해당 항목을 키보드 탐색 및 선택 기능에서 제외합니다.',
        'tree-item-props.properties.text-value.description':
          '콘텐츠가 풍부한 항목들은 전체 검색을 위한 텍스트 태그로 사용됩니다.',
      },
    },
    combobox: {
      api: {
        'combobox-props.properties.value.description':
          '선택된 옵션 값들 중, 비어 있는 문자열은 선택되지 않은 것을 나타냅니다.',
        'combobox-props.properties.default-value.description': '초기 선택된 값입니다.',
        'combobox-props.properties.on-value-change.description':
          '선택된 옵션을 선택하거나 명시적으로 삭제할 때 호출됩니다. 텍스트를 입력할 때는 호출되지 않습니다.',
        'combobox-props.properties.input-value.description':
          '현재 입력된 텍스트는, 선택된 값과는 무관합니다.',
        'combobox-props.properties.default-input-value.description':
          '자동 완성 기능의 초기 입력 텍스트입니다.',
        'combobox-props.properties.on-input-value-change.description':
          '텍스트가 변경되거나 대화식 옵션이 입력될 때 이 함수가 호출됩니다.',
        'combobox-props.properties.open.description': '제어된 플루터 상태.',
        'combobox-props.properties.default-open.description': '초기 부유층 상태.',
        'combobox-props.properties.on-open-change.description':
          '플로터를 열거나 닫을 때 호출됩니다.',
        'combobox-props.properties.disabled.description': '입력, 선택, 삭제 기능을 비활성화합니다.',
        'combobox-props.properties.read-only.description':
          '입력 상자의 초점 기능을 유지하면서, 동시에 편집 및 선택을 방지합니다.',
        'combobox-props.properties.name.description':
          '선택된 값을 제출하여 숨겨진 폼 컨트롤의 이름을 표시합니다.',
        'combobox-props.properties.should-filter.description':
          '사용자 또는 원격 결과 목록에서 클라이언트 필터링 기능을 해제할 수 있습니다.',
        'combobox-props.properties.filter.description':
          '사용자 정의 동기화 필터링 함수입니다. 기본적으로 소문자를 무시하는 부분 문자열을 사용하여 매칭합니다.',
        'combobox-content-props.properties.portal.description':
          'document body 부분에 렌더링되는 Portal입니다.',
        'combobox-content-props.properties.placement.description':
          '우선적으로 고려되는 논리적 방향의 플루터 위치로, 충돌 처리 시 플루터가 뒤집히거나 이동할 수 있습니다.',
        'combobox-content-props.properties.offset.description':
          '입력란과 플로터 사이의 픽셀 간격입니다.',
        'combobox-option-props.properties.value.description':
          '유일하고 비어 있지 않은 선택된 값입니다.',
        'combobox-option-props.properties.text-value.description':
          '입력란에 검색 및 입력할 수 있는 텍스트입니다.',
        'combobox-option-props.properties.keywords.description': '추가 검색어.',
        'combobox-option-props.properties.disabled.description':
          '보시할 수 있지만, 선택하거나 강조할 수는 없습니다.',
        'combobox-group-props.properties.label.description':
          '분할된 탭의 제목 및 접근성 관련 이름이 표시됩니다.',
      },
    },
    accordion: {
      api: {
        'accordion-single-props.properties.type.description':
          '단일 값을 나타내려면 ‘single’을 사용하고, 여러 값을 나타내려면 ‘multiple’을 사용합니다.',
        'accordion-single-props.properties.value.description':
          '제어되는 항목의 값입니다. 모든 항목을 닫았을 때는 빈 문자열이 사용됩니다.',
        'accordion-single-props.properties.default-value.description':
          '비제어 모드에서 처음으로 표시된 항목의 값입니다.',
        'accordion-single-props.properties.on-value-change.description':
          '항목을 확장할 때 호출됩니다.',
        'accordion-single-props.properties.heading-level.description':
          '각 목적문구 영역에서 사용되는 제목의 레벨.',
        'accordion-multiple-props.properties.type.description':
          '단일 값을 나타내려면 ‘single’을 사용하고, 여러 값을 나타내려면 ‘multiple’을 사용합니다.',
        'accordion-multiple-props.properties.value.description': '제어되는 열거 항목 값입니다.',
        'accordion-multiple-props.properties.default-value.description':
          '비제어 모드에서 처음으로 표시된 항목의 값입니다.',
        'accordion-multiple-props.properties.on-value-change.description':
          '항목을 확장할 때 호출됩니다.',
        'accordion-multiple-props.properties.heading-level.description':
          '각 목적문구 영역에서 사용되는 제목의 레벨.',
        'accordion-props.properties.type.description':
          '단일 값을 나타내려면 ‘single’을 사용하고, 여러 값을 나타내려면 ‘multiple’을 사용합니다.',
        'accordion-props.properties.value.description':
          '제어되는 확장 항목 값입니다. 모든 항목을 닫았을 때는 비어 있는 문자열이 사용됩니다.',
        'accordion-props.properties.default-value.description':
          '비제어 모드에서 처음으로 표시되는 항목의 값입니다.',
        'accordion-props.properties.on-value-change.description':
          '항목을 펼치는 경우에 호출됩니다.  \n항목을 펼치는 경우에 호출됩니다.',
        'accordion-props.properties.heading-level.description':
          '각 목적문구 영역에서 사용되는 제목의 레벨.',
        'accordion-root-props.properties.type.description':
          '단일 값을 나타내려면 ‘single’을 사용하고, 여러 값을 나타내려면 ‘multiple’을 사용합니다.',
        'accordion-root-props.properties.value.description':
          '제어되는 확장 항목 값입니다. 모든 항목을 닫았을 때는 비어 있는 문자열이 사용됩니다.',
        'accordion-root-props.properties.default-value.description':
          '비제어 모드에서 처음으로 표시되는 항목의 값입니다.',
        'accordion-root-props.properties.on-value-change.description':
          '항목을 펼치는 경우에 호출됩니다.  \n항목을 펼치는 경우에 호출됩니다.',
        'accordion-root-props.properties.heading-level.description':
          '각 목적문구 영역에서 사용되는 제목의 레벨.',
        'accordion-item-props.properties.value.description':
          '이 항목을 루트 노드와 조정하기 위한 안정적인 값입니다.',
        'accordion-item-props.properties.disabled.description':
          '이 항목의 전환을 막고, 방향키로 이동할 때 이를 건너뛰도록 합니다.',
        'accordion-trigger-props.properties.render.description':
          '사용자 정의 버튼을 렌더링할 때, 제공된 모든 속성과 ref를 전달합니다.',
      },
    },
    breadcrumb: {
      api: {
        'breadcrumb-props.properties.children.description':
          '경로 순서대로 렌더링된 파일럭스 항목들입니다.',
        'breadcrumb-props.properties.separator.description': '항목들 간의 장식적인 내용입니다.',
        'breadcrumb-link-item-props.properties.render.description':
          '루트 적응 함수는 속성, 내용, 그리고 ref을 네이티브 링크로 전달해야 합니다.',
        'breadcrumb-link-item-props.properties.href.description': '원본 링크 대상.',
        'breadcrumb-link-item-props.properties.children.description':
          '항목 내용을 확인할 수 있습니다.',
        'breadcrumb-current-item-props.properties.href.description':
          '현재 페이지에는 링크 주소가 설정되어 있지 않습니다.',
        'breadcrumb-current-item-props.properties.render.description':
          '현재 페이지에서는 상호작용이 불가능한 텍스트 태그가 사용되고 있습니다.',
        'breadcrumb-current-item-props.properties.children.description':
          '현재 페이지에 표시되는 콘텐츠입니다.',
        'breadcrumb-item-props.properties.render.description':
          '루트 적응 함수는 속성, 내용, 그리고 ref을 네이티브 링크로 전달해야 합니다.',
        'breadcrumb-item-props.properties.href.description': '원본 링크 대상.',
        'breadcrumb-item-props.properties.children.description':
          '보이는 항목 내용입니다.  \n현재 페이지의 내용입니다.',
      },
    },
    button: {
      api: {
        'button-props.description':
          '스타일이 없는 버튼 프리미티브는 원본 버튼 속성을 노출시킵니다.',
      },
    },
    checkbox: {
      api: {
        'checkbox-props.properties.indeterminate.description':
          '원본 선택란을 부분적으로 선택된 상태로 표시합니다.',
        'checkbox-group-props.properties.value.description': '제어되는 선택값.',
        'checkbox-group-props.properties.default-value.description':
          '비제어 모드에서의 초기 선택값입니다.',
        'checkbox-group-props.properties.on-value-change.description':
          '선택된 값이 변할 때 호출됩니다.',
        'checkbox-group-props.properties.name.description':
          '공유된 네이버 이름은 그룹화된 체크박스로 전달됩니다.',
        'checkbox-group-props.properties.disabled.description':
          '그룹 내의 모든 체크박스를 비활성화합니다.',
        'checkbox-group-props.properties.children.description':
          '공유 그룹에서 선택된 값의 확인란입니다.',
      },
    },
    carousel: {
      api: {
        'carousel-props.properties.count.description': '페이지 수.',
        'carousel-props.properties.index.description': '제어된, 0부터 시작하는 페이지 번호.',
        'carousel-props.properties.default-index.description': '초기 페이지 번호.',
        'carousel-props.properties.on-index-change.description':
          '페이지 전환 요청이 있을 때 호출됩니다.',
        'carousel-props.properties.loop.description': '캐러스와 로프트 탐색 중입니다.',
        'carousel-props.properties.auto-play.description':
          '자동 전환 기능을 활성화합니다. 문서가 매달리거나, 초점이 맞거나, 드래그되거나, 숨겨지거나, 동적인 효과가 줄어들 때 일시 중지됩니다.',
        'carousel-props.properties.interval.description': '자동 전환의 간격, 단위: 마이크로초.',
        'carousel-props.properties.draggable.description':
          '마우스나 터치 장치를 사용하여 비교태적 콘텐츠를 가로로 드래그할 수 있습니다.',
        'carousel-props.properties.wheel.description':
          '가로 방향의 터치패드와 Shift 휠을 사용한 탐색 기능을 활성화하고, 세로 방향의 스크롤 기능은 그대로 유지합니다.',
        'carousel-props.properties.layout.description':
          '페이지 분할된 내비게이션 또는 전체 접근 가능한 쌓아 올린 콘텐츠.',
        'carousel-item-props.properties.index.description': '제어된, 0부터 시작하는 페이지 번호.',
        'carousel-state.properties.index.description': '현재 슬라이드의 인덱스는 0부터 시작됩니다.',
        'carousel-state.properties.count.description': '회전하는 슬라이드의 총 수입니다.',
        'carousel-state.properties.layout.description':
          '실제로 사용되는 페이지 분할 또는 쌓기 형태의 레이아웃입니다.',
        'carousel-state.properties.can-previous.description':
          '현재 상태에서 이전 상태로 전환할 수 있나요?',
        'carousel-state.properties.can-next.description':
          '지금 바로 다음 화면으로 전환할 수 있나요?',
        'carousel-state.properties.auto-play.description': '자동 재생 기능이 활성화되었나요?',
        'carousel-state.properties.playing.description': '현재 자동으로 전환 중인가요?',
        'carousel-state.properties.paused.description': '자동 재생이 중단된 상태인가요?',
        'carousel-state.properties.set-paused.description':
          '자동 재생 기능을 일시 중지하거나 다시 활성화합니다.',
        'carousel-state.properties.go-to.description':
          '0부터 시작하는 슬라이드 인덱스로 이동합니다.',
        'carousel-state.properties.previous.description': '요청을 이전 버전으로 전환해 주세요.',
        'carousel-state.properties.next.description': '요청을 다음 화면으로 전환해 주세요.',
      },
    },
    collapsible: {
      api: {
        'collapsible-props.properties.open.description': '제어된 상태로 열림.',
        'collapsible-props.properties.default-open.description':
          '비제어 모드에서의 초기 켜진 상태입니다.',
        'collapsible-props.properties.on-open-change.description': '상태가 변할 때 호출됩니다.',
        'collapsible-root-props.properties.open.description': '제어된 상태로 열림.',
        'collapsible-root-props.properties.default-open.description':
          '비제어 모드에서의 초기 켜진 상태입니다.',
        'collapsible-root-props.properties.on-open-change.description':
          '상태가 변할 때 호출됩니다.',
        'collapsible-trigger-props.properties.render.description':
          '사용자 정의 버튼을 렌더링할 때, 제공된 모든 속성과 ref를 전달합니다.',
        'collapsible-content-props.properties.keep-mounted.description':
          '보관된 콘텐츠는 소비자가 애니메이션을 제작하는 데 사용될 수 있습니다. 이 콘텐츠은 상호작용이 불가능하며, 보조 기술 트리에도 포함되지 않습니다.',
      },
    },
    command: {
      api: {
        'command-props.properties.search.description':
          '제어된 검색 텍스트는 강조된 명령과는 독립적입니다.',
        'command-props.properties.default-search.description':
          '비제어 모드에서의 초기 검색 텍스트입니다.',
        'command-props.properties.on-search-change.description':
          '사용자가 텍스트를 편집할 때 이 함수가 호출됩니다.',
        'command-props.properties.value.description': '제어 가능한 고효율 명령 값.',
        'command-props.properties.default-value.description': '초기에서 강조된 명령값입니다.',
        'command-props.properties.on-value-change.description':
          '강조된 항목이 변경될 때 호출됩니다. 명령어 실행 시 Item.onSelect를 사용하세요.',
        'command-props.properties.should-filter.description':
          '내장된 필터 기능을 비활성화하고, 집합 및 키보드 프로토콜을 유지합니다.',
        'command-props.properties.filter.description':
          '검색 텍스트와 키워드가 일치하는지 여부를 판단합니다.',
        'command-root-props.properties.search.description':
          '제어된 검색 텍스트는 강조된 명령과는 독립적입니다.',
        'command-root-props.properties.default-search.description':
          '비제어 모드에서의 초기 검색 텍스트입니다.',
        'command-root-props.properties.on-search-change.description':
          '사용자가 텍스트를 편집할 때 이 함수가 호출됩니다.',
        'command-root-props.properties.value.description': '제어 가능한 고효율 명령 값.',
        'command-root-props.properties.default-value.description': '초기에서 강조된 명령값입니다.',
        'command-root-props.properties.on-value-change.description':
          '강조된 항목이 변경될 때 호출됩니다. 명령어 실행 시 Item.onSelect를 사용하세요.',
        'command-root-props.properties.should-filter.description':
          '내장된 필터 기능을 비활성화하고, 집합 및 키보드 프로토콜을 유지합니다.',
        'command-root-props.properties.filter.description':
          '검색 텍스트와 키워드가 일치하는지 여부를 판단합니다.',
        'command-group-props.properties.heading.description':
          '표시 명령어 그룹의 가시적인 제목입니다.',
        'command-item-props.properties.value.description':
          '명령을 강조하고 실행하기 위한 고유한 식별자입니다.',
        'command-item-props.properties.keywords.description': '이 명령어에 추가할 검색어입니다.',
        'command-item-props.properties.disabled.description': '사용 후에는 상호작용이 금지됩니다.',
        'command-item-props.properties.text-value.description':
          '콘텐츠가 풍부한 명령어는 검색용 텍스트 태그입니다.',
        'command-item-props.properties.on-select.description':
          '사용자가 키보드나 포인터를 사용하여 이 명령을 실행할 때 호출됩니다.',
      },
    },
    'context-menu': {
      api: {
        'context-menu-content-props.properties.align-offset.description':
          '화면 안으로 위치를 조정하기 전 교차축 이동 거리입니다. 양수는 오른쪽 또는 아래로 이동합니다(픽셀).',
        'context-menu-content-props.properties.placement.description':
          '최적의 스테이블 위치; 자동으로 뒤집히거나 이동하여 시야 내에 유지됩니다.',
        'context-menu-content-props.properties.offset.description':
          '앵점과 댄딕 사이의 거리, 단위는 픽셀입니다.',
        'context-menu-props.properties.open.description': '제어 모드에서의 메뉴 표시 상태입니다.',
        'context-menu-props.properties.default-open.description':
          '비제어 모드에서의 초기 표시 상태입니다.',
        'context-menu-props.properties.on-open-change.description':
          '메뉴 표시 상태가 변할 때 호출됩니다.',
        'context-menu-props.properties.disabled.description': '메뉴 열기 기능을 비활성화합니다.',
        'context-menu-trigger-props.description':
          '오른쪽 클릭 또는 키보드 조작을 통해 컨텍스트 메뉴를 열어 목표 요소를 선택합니다.',
        'context-menu-trigger-props.properties.disabled.description':
          '이 목적 요소의 컨텍스트 메뉴를 활성화하지 않도록 설정합니다.',
        'context-menu-trigger-props.properties.render.description':
          '사용자 정의 목표 요소를 렌더링하고, 제공된 속성과 ref를 전달합니다.',
      },
    },
    cursor: {
      api: {
        'cursor-snapshot.properties.x.description':
          '포인터의 가로 방향 좌표이며, 단위는 CSS 픽셀입니다.',
        'cursor-snapshot.properties.y.description': '포인터의 종관 좌표, 단위는 CSS 픽셀입니다.',
        'cursor-snapshot.properties.active.description':
          '현재 범위가 포인트 피드백을 수신하는지 확인합니다.',
        'cursor-snapshot.properties.visible.description':
          '현재 커서 그래픽이 표시되는지 여부입니다.',
        'cursor-snapshot.properties.pointer-type.description':
          '포인터 이벤트 보고의 장치 유형입니다.',
        'cursor-snapshot.properties.buttons.description':
          '현재 누르고 있는 포인터 키의 마스크 코드입니다.',
        'cursor-follow-options.properties.tooltip.description':
          '후손들이 마우스 오버 시, 툴팁을 표시할 수 있도록 허용합니다. 키보드 포커스가 유지되는 동안에는 해당 요소가 계속 표시됩니다.',
        'cursor-pointer.properties.get-snapshot.description':
          '안정적인 외부 저장소. 효과 내에서 구독하여, 매 프레임마다의 업데이트를 받으며, React를 다시 렌더링할 필요가 없습니다.',
        'cursor-pointer.properties.subscribe.description':
          '구독 포인터 스냐즈를 가져오고 구독을 취소하는 함수를 반환합니다.',
        'cursor-pointer.properties.reset.description':
          '모든 포인트 피드백을 숨기고 초기화합니다. 예를 들어, 클라이언트가 탐색을 시작하기 전에 이 작업을 수행할 수 있습니다.',
        'cursor-pointer.properties.follow.description':
          '어떤 플로터가 포인터를 따라갈지를 설정합니다.',
        'cursor-pointer.properties.scope-ref.description':
          '이 포인터의 범위에 속하는 컨테이너에 대한 참조입니다.',
        'cursor-provider-props.properties.cursor.description':
          '포인터 위치에 그려진 사용자 정의 도형입니다.',
        'cursor-provider-props.properties.follow.description':
          '어떤 플로터가 포인터를 따라갈지를 설정합니다.',
        'cursor-provider-props.properties.disabled.description':
          '사용 후에는 상호작용이 금지됩니다.',
        'cursor-provider-props.properties.reset-key.description':
          '이 값이 변경될 때 피드백이 재설정됩니다. SPA 내의 네비게이트에서는 라우팅의 location key를 전달할 수 있습니다.',
        'cursor-provider-props.properties.hotspot.description':
          '사용자가 지정한 시각적 영역 내에서 포인터와 겹칠 수 있는 픽셀 좌표입니다.',
        'cursor-provider-props.properties.visual-class-name.description':
          '포털의 중간 상호작용 비주얼레이션 레이어에 적용되는 클래스입니다.',
        'cursor-follower-props.properties.placement.description':
          '포인터의 우선적인 방향과 정렬 방식에 대한 내용입니다.',
        'cursor-follower-props.properties.offset.description':
          '포인터와의 간격, 단위는 픽셀입니다.',
        'cursor-follower-props.properties.offset-x.description':
          '수평적인 앵커 포인트의 조정량, 단위는 픽셀입니다.',
      },
    },
    dialog: {
      api: {
        'dialog-props.properties.open.description': '제어 가능한 표시 상태.',
        'dialog-props.properties.default-open.description':
          'open이 전송되지 않을 경우의 초기 표시 상태입니다.',
        'dialog-props.properties.on-open-change.description':
          '컴포넌트가 열리거나 닫히는 경우에 호출됩니다.',
        'dialog-props.properties.modal.description':
          '열 때 대화상자의 외부 내용과의 상호작용을 방지합니다.',
        'dialog-root-props.properties.open.description': '제어 가능한 표시 상태.',
        'dialog-root-props.properties.default-open.description':
          'open이 전송되지 않을 경우의 초기 표시 상태입니다.',
        'dialog-root-props.properties.on-open-change.description':
          '컴포넌트가 열리거나 닫히는 경우에 호출됩니다.',
        'dialog-root-props.properties.modal.description':
          '열 때 대화상자의 외부 내용과의 상호작용을 방지합니다.',
        'dialog-trigger-props.properties.render.description':
          '사용자 정의 버튼을 렌더링할 때, 제공된 모든 속성과 ref를 전달합니다.',
        'dialog-portal-props.properties.children.description':
          '전송 컨테이너에 마운트되는 셰이더와 콘텐츠입니다.',
        'dialog-content-props.properties.on-open-auto-focus.description':
          '디폴트 동작을 방지하기 위해 초기 초점을 자유롭게 지정할 수 있습니다.',
        'dialog-content-props.properties.on-close-auto-focus.description':
          '디폴트 동작을 방지하려면 자체적으로 포커스를 복원할 수 있습니다.',
        'dialog-content-props.properties.on-escape-key-down.description':
          '디폴트 동작을 방지함으로써 Esc 키를 누르면 대화상자가 계속 열려 있습니다.',
        'dialog-content-props.properties.on-pointer-down-outside.description':
          '디폴트 동작을 방지하면 외부 버튼의 조작이 무시됩니다.',
        'dialog-close-props.properties.render.description':
          '사용자 정의 버튼을 렌더링할 때, 제공된 모든 속성과 ref를 전달합니다.',
      },
    },
    dock: {
      api: {
        'dock-persist-options.properties.key.description':
          'Virgo Design은 사용자가 제공하는 안정적인 식별 정보를 저장하는 공간입니다.',
        'dock-persist-options.properties.storage.description':
          '브라우저의 저장 공간의 사용 기간은 통제되지 않은 방식으로 유지됩니다.',
        'dock-placement.properties.edge.description': 'Dock.Boundary의 가장자리에 위치합니다.',
        'dock-placement.properties.position.description':
          '현재 가장자리의 정규화된 위치이며, 범위는 0에서 1까지입니다.',
        'dock-state.properties.placement.description':
          '현재 정박하는 변과 그 변을 따라 위치한 부분입니다.',
        'dock-state.properties.orientation.description':
          '정박란은 선택된 면의 배열 방향에 따라 배치됩니다.',
        'dock-state.properties.dragging.description': '드래그하고 있는지 확인해 주세요.',
        'dock-state.properties.locked.description': '드래그앱 탭 위치를 잠그할지 여부입니다.',
        'dock-state.properties.pinned.description': '시야에 고정되는지 여부입니다.',
        'dock-state.properties.set-locked.description':
          '이동 중 잠금 상태를 변경하려는 요청입니다.',
        'dock-state.properties.set-pinned.description': '정지 또는 정지 기능의 취소를 요청합니다.',
        'dock-state.properties.set-placement.description':
          '도킹된 변과 위치를 변경하려는 요청입니다.',
        'dock-root-props.properties.placement.description': '제어된 경계 위치.',
        'dock-root-props.properties.default-placement.description':
          '제어된 위치가 초기 상태를 결정합니다.  \n지속성 값이 없는 경우의 초기 위치입니다.',
        'dock-root-props.properties.persist.description':
          '지속성 기능은 제어된 모드에서만 사용할 수 있습니다.  \n브라우저의 저장소를 사용하여, 재로드 시에도 지속성 기능이 유지됩니다.',
        'dock-root-props.properties.children.description':
          '콘텐츠 또는 수신되는 정박 상태 및 관련 조작의 렌더링 함수입니다.',
        'dock-root-props.properties.on-placement-change.description':
          '포인터나 키보드 인터페이스가 위치를 변경할 때 호출됩니다.',
        'dock-root-props.properties.allowed-edges.description':
          '모서리를 위치시키거나 재위치시키는 데 사용될 수 있습니다.',
        'dock-root-props.properties.snap-divisions.description':
          '각 모서리에 있는 균일한 부착 구간의 수; false는 연속적인 자유 위치를 나타냅니다.',
        'dock-root-props.properties.disabled.description':
          '드래그 기능과 키보드를 사용한 재배치 기능을 비활성화합니다.',
        'dock-root-props.properties.locked.description':
          '포인터와 키보드의 이동을 막아주되, 포지셔닝 모드는 변경하지 않습니다.',
        'dock-root-props.properties.default-locked.description':
          '비제어 모드에서의 초기 이동 잠금 상태입니다.',
        'dock-root-props.properties.on-locked-change.description':
          '이동 잠금 상태가 변할 때 호출됩니다.',
        'dock-root-props.properties.pinned.description':
          '현재 도크 프레임을 시야 중에 고정시켜, 움직임이 발생하지 않습니다. 잠금이나 비활성화 상태가 아닌 경우, 여전히 이동할 수 있습니다.',
        'dock-root-props.properties.default-pinned.description':
          '비제어 모드에서의 초기 고정된 위치 상태.',
        'dock-root-props.properties.on-pinned-change.description':
          '시야 고정 상태가 변할 때 호출됩니다.',
        'dock-handle-props.properties.position.description':
          '모바일 핸들이 Dock.Root 내에서 가진 논리적 위치입니다.',
      },
    },
    dropdown: {
      api: {
        'dropdown-props.properties.trigger.description':
          '포인터 활성화 방식: 두 가지 모드 모두 키보드 및 터치 입력을 지원합니다.',
        'dropdown-props.properties.open.description': '제어 가능한 표시 상태.',
        'dropdown-props.properties.default-open.description':
          'open이 전송되지 않을 경우의 초기 표시 상태입니다.',
        'dropdown-props.properties.on-open-change.description':
          '컴포넌트가 열리거나 닫히는 경우에 호출됩니다.',
        'dropdown-props.properties.disabled.description': '사용 후에는 상호작용이 금지됩니다.',
        'dropdown-trigger-props.properties.render.description':
          '사용자 정의 버튼을 렌더링할 때, 제공된 모든 속성과 ref를 전달합니다.',
        'dropdown-content-props.properties.placement.description':
          '최우선 물리적 위치; 시점의 가장자리에서 뒤집기 및 오프셋.',
        'dropdown-content-props.properties.offset.description':
          '트리거와 부메운층 사이의 픽셀 간격.',
        'dropdown-item-props.properties.checked.description':
          '체크된 상태로 제공될 경우, 항목은 메뉴 항목으로 변경됩니다.',
        'dropdown-item-props.properties.on-select.description':
          '이벤트의 기본 동작을 방지하면 메뉴가 열린 상태로 유지됩니다.',
      },
    },
    input: {
      api: {
        'input-props.description': '스타일이 없는 Input primitive은 원본 입력 속성을 노출시킵니다.',
      },
    },
    textarea: {
      api: {
        'textarea-props.description':
          '스타일이 없는 Textarea 프리미티브는 원본 텍스트 영역의 속성을 노출시킵니다.',
      },
    },
    layout: {
      api: {
        'layout-props.properties.children.description':
          '문서의 순서에 따라 렌더링되는 구조 영역입니다.',
        'layout-props.properties.direction.description': '직접적인 하위 영역의 배열 방향입니다.',
        'layout-lane-props.properties.children.description':
          '이 공간 구역 내의 구조 자세 내용입니다.',
        'layout-lane-props.properties.direction.description': 'Lane 자식 컨텐츠의 배열 방향입니다.',
        'layout-sidebar-display-state.description':
          '구체적으로 말하자면, 아이콘 레일과 완전히 숨겨진 사이드바의 상태입니다.',
        'layout-sidebar-state.properties.state.description': '현재 분석된 후의 표시 상태입니다.',
        'layout-sidebar-state.properties.set-state.description':
          '표시 상태를 변경하려는 요청입니다.',
        'layout-sidebar-state.properties.collapsed.description':
          '사이드바가 접혀 있는 상태인지 여부입니다.',
        'layout-sidebar-provider-props.description':
          '개별 사이드바의 공유 상태와 외부 트리거 범위. 프로바이어의 상태가 내부 사이드바의 상태 속성보다 우선합니다.',
        'layout-sidebar-provider-props.properties.id.description':
          '이 프로바이어가 제어하는 단일 사이드바의 ID입니다. 생략될 경우 자동으로 생성됩니다.',
        'layout-sidebar-provider-props.properties.state.description':
          '사이드바와 트리거가 공유하는 제어된 표시 상태입니다.',
        'layout-sidebar-provider-props.properties.default-state.description':
          '초기 비제어 표시 상태입니다.',
        'layout-sidebar-provider-props.properties.on-state-change.description':
          '트리거, 드래그 앤드레이트 또는 반응형 동작이 상태를 변경할 때 호출됩니다.',
        'layout-sidebar-provider-props.properties.children.description':
          '이 범위 내의 Sidebar 및 내부 또는 외부 트리거들.',
        'layout-sidebar-props.properties.state.description': '제어된 표시 상태.',
        'layout-sidebar-props.properties.default-state.description': '초기 비제어 표시 상태입니다.',
        'layout-sidebar-props.properties.on-state-change.description':
          '독립적인 사이드바의 상태 변경 시 호출됩니다. 공유 범위 내의 상태 제어는 SidebarProvider에 위치해야 합니다.',
        'layout-sidebar-props.properties.children.description':
          '쪽에 표시되는 내용 또는 현재 상태를 나타내는 렌더링 함수입니다.',
        'layout-sidebar-trigger-props.properties.action.description':
          'Sidebar 또는 외부 SidebarProvider와 공유되는 기능들입니다.',
        'layout-sidebar-trigger-props.properties.render.description':
          '사용자 정의 트리거는 제공된 속성과 참조를 전달해야 합니다.',
        'layout-content-props.properties.as.description':
          '페이지의 주요 영역 또는 인크스트레이션 콘텐츠 영역에서 사용되는 세마틴 요소들입니다.',
      },
    },
    menu: {
      api: {
        'menu-content-props.properties.align-offset.description':
          '화면 안으로 위치를 조정하기 전 교차축 이동 거리입니다. 양수는 오른쪽 또는 아래로 이동합니다(픽셀).',
        'menu-checkbox-item-props.properties.checked.description':
          '제어 가능한 선택 상태로, 일부 항목을 선택할 수 있습니다.',
        'menu-checkbox-item-props.properties.default-checked.description':
          '비제어 모드에서의 초기 선택 상태.',
        'menu-checkbox-item-props.properties.on-checked-change.description':
          '사용자가 상태를 전환할 때 호출됩니다.',
        'menu-checkbox-item-props.properties.on-select.description':
          'event.preventDefault()를 사용하여 선택을 취소합니다.',
        'menu-checkbox-item-props.properties.close-on-select.description':
          '기본 설정으로는 true를 사용하며, / 또는 단일 선택 항목의 경우 false를 사용합니다.',
        'menu-checkbox-item-props.properties.text-value.description':
          '콘텐츠가 풍부한 검색 태그입니다. UI는 단축키와 관련된 텍스트를 표시하지 않습니다.',
        'menu-content-props.properties.placement.description':
          '최적의 스테이블 위치; 자동으로 뒤집히거나 이동하여 시야 내에 유지됩니다.',
        'menu-content-props.properties.offset.description':
          '앵점과 댄딕 사이의 거리, 단위는 픽셀입니다.',
        'menu-item-props.properties.on-select.description':
          'event.preventDefault()를 사용하여 선택을 취소합니다.',
        'menu-item-props.properties.close-on-select.description':
          '기본 설정으로는 true를 사용하며, / 또는 단일 선택 항목의 경우 false를 사용합니다.',
        'menu-item-props.properties.text-value.description':
          '콘텐츠가 풍부한 검색 태그입니다. UI는 단축키와 관련된 텍스트를 표시하지 않습니다.',
        'menu-props.properties.open.description': '제어 모드에서의 메뉴 표시 상태입니다.',
        'menu-props.properties.default-open.description': '비제어 모드에서의 초기 표시 상태입니다.',
        'menu-props.properties.on-open-change.description': '메뉴 표시 상태가 변할 때 호출됩니다.',
        'menu-props.properties.disabled.description': '메뉴 열기 기능을 비활성화합니다.',
        'menu-radio-group-props.properties.value.description': '제어 가능한 메뉴 옵션 값입니다.',
        'menu-radio-group-props.properties.default-value.description':
          '초기 선택된 메뉴 항목의 값입니다.',
        'menu-radio-group-props.properties.on-value-change.description':
          '새로운 메뉴 항목을 선택할 때 그 값을 반환합니다.',
        'menu-radio-item-props.properties.value.description':
          '단일 선택 그룹 내의 유일한 값입니다.',
        'menu-radio-item-props.properties.on-select.description':
          'event.preventDefault()를 사용하여 선택을 취소합니다.',
        'menu-radio-item-props.properties.close-on-select.description':
          '기본 설정으로는 true를 사용하며, / 또는 단일 선택 항목의 경우 false를 사용합니다.',
        'menu-radio-item-props.properties.text-value.description':
          '콘텐츠가 풍부한 검색 태그입니다. UI는 단축키와 관련된 텍스트를 표시하지 않습니다.',
        'menu-submenu-props.properties.open.description': '제어 모드에서의 메뉴 표시 상태입니다.',
        'menu-submenu-props.properties.default-open.description':
          '비제어 모드에서의 초기 표시 상태입니다.',
        'menu-submenu-props.properties.on-open-change.description':
          '메뉴 표시 상태가 변할 때 호출됩니다.',
        'menu-submenu-props.properties.disabled.description': '메뉴 열기 기능을 비활성화합니다.',
        'menu-trigger-props.properties.render.description':
          '사용자 정의 트리거는 전달 버튼 속성과 참조가 필요합니다.',
      },
    },
    menubar: {
      api: {
        'menubar-content-props.properties.align-offset.description':
          '화면 안으로 위치를 조정하기 전 교차축 이동 거리입니다. 양수는 오른쪽 또는 아래로 이동합니다(픽셀).',
        'menubar-content-props.properties.placement.description':
          '최적의 스테이블 위치; 자동으로 뒤집히거나 이동하여 시야 내에 유지됩니다.',
        'menubar-content-props.properties.offset.description':
          '앵점과 댄딕 사이의 거리, 단위는 픽셀입니다.',
        'menubar-menu-props.properties.value.description':
          '메뉴 표시줄에서 해당 최상위 메뉴를 표시합니다.',
        'menubar-menu-props.properties.disabled.description': '메뉴 열기 기능을 비활성화합니다.',
        'menubar-props.properties.value.description':
          '열린 상위 메뉴 값; null은 모든 메뉴를 닫습니다.',
        'menubar-props.properties.default-value.description':
          '초기화될 최상위 메뉴; null 값은 모든 메뉴가 닫혀 있음을 나타냅니다.',
        'menubar-props.properties.on-value-change.description':
          '새로 열린 메뉴들을 보고하는 보고서입니다. 모든 메뉴를 닫았을 경우 null을 반환합니다.',
        'menubar-trigger-props.properties.render.description':
          '사용자 정의 트리거는 전달 버튼 속성과 참조가 필요합니다.',
      },
    },
    'navigation-menu': {
      api: {
        'navigation-menu-props.properties.orientation.description':
          '방향키를 사용하여 방향을 조절합니다.',
        'navigation-menu-props.properties.value.description': '제어되는 활성화 항목 값입니다.',
        'navigation-menu-props.properties.default-value.description':
          '비제어 모드에서 처음으로 활성화된 항목의 값입니다.',
        'navigation-menu-props.properties.on-value-change.description':
          '링크가 활성화될 때 호출됩니다.',
        'navigation-menu-root-props.properties.orientation.description':
          '방향키를 사용하여 방향을 조절합니다.',
        'navigation-menu-root-props.properties.value.description': '제어되는 활성화 항목 값입니다.',
        'navigation-menu-root-props.properties.default-value.description':
          '비제어 모드에서 처음으로 활성화된 항목의 값입니다.',
        'navigation-menu-root-props.properties.on-value-change.description':
          '링크가 활성화될 때 호출됩니다.',
        'navigation-menu-group-props.description':
          '리스트 내에 배치되며, aria-labelledby 속성을 사용하여 GroupLabel의 id를 참조합니다.',
        'navigation-menu-group-label-props.description':
          '비교태그 그룹의 제목으로, 표준 div 속성과 ref를 사용할 수 있습니다.',
        'navigation-menu-item-props.properties.value.description':
          '이 항목의 안정적인 값을 루트 노드의 활성 상태와 조정하는 데 사용됩니다.',
        'navigation-menu-item-props.properties.disabled.description':
          '이 항목의 링크를 활성화하거나 트리거를 확장하는 것을 방지합니다.',
        'navigation-menu-item-props.properties.expanded.description':
          '이 항목의 중첩된 내용의 제어된 확장 상태입니다.',
        'navigation-menu-item-props.properties.default-expanded.description':
          '비제어 모드에서의 초기 확장 상태입니다.',
        'navigation-menu-item-props.properties.on-expanded-change.description':
          '중첩된 콘텐츠가 확장되거나 축소될 때 호출됩니다.',
        'navigation-menu-link-props.properties.render.description':
          '사용자 정의 링크를 렌더링할 때, 제공된 모든 속성과 ref를 전달합니다.',
        'navigation-menu-trigger-props.properties.render.description':
          '사용자 정의 버튼을 렌더링할 때, 제공된 모든 속성과 ref를 전달합니다.',
      },
    },
    pagination: {
      api: {
        'pagination-state.properties.page.description': '현재 페이지 번호, 1부터 시작합니다.',
        'pagination-state.properties.page-size.description': '현재 페이지당 항목 수입니다.',
        'pagination-state.properties.page-count.description': '사용 가능한 총 페이지 수.',
        'pagination-state.properties.total.description': '모든 페이지의 항목 총수입니다.',
        'pagination-state.properties.range.description':
          '현재 처음 및 마지막 항목의 순번입니다. 데이터가 없는 경우 [0, 0]입니다.',
        'pagination-state.properties.items.description':
          '표시 순서에 따라 나열된 페이지 번호와 생략된 부분 표시.',
        'pagination-state.properties.disabled.description': '사용 후에는 상호작용이 금지됩니다.',
        'pagination-state.properties.set-page.description':
          '지정된 페이지 번호로 이동하도록 요청됩니다. 페이지 번호는 1부터 시작합니다.',
        'pagination-state.properties.set-page-size.description':
          '변경 알림에서 페이지당 항목 수를 변경하고 첫 페이지로 돌아갑니다.',
        'pagination-props.properties.total.description': '모든 페이지의 항목 총수입니다.',
        'pagination-props.properties.page.description':
          '제어 가능한 페이지 번호, 1부터 시작합니다.',
        'pagination-props.properties.default-page.description':
          '초기 페이지 번호는 1부터 시작됩니다.',
        'pagination-props.properties.page-size.description': '제어 가능한 페이지당 항목 수.',
        'pagination-props.properties.default-page-size.description': '초기 페이지당 항목 수입니다.',
        'pagination-props.properties.on-change.description':
          '동시에, 요청된 보고서의 페이지 번호와 각 페이지에 포함된 항목의 수도 함께 보고해야 합니다.',
        'pagination-props.properties.disabled.description': '사용 후에는 상호작용이 금지됩니다.',
        'pagination-props.properties.children.description':
          '페이지 분할 컨트롤 또는 현재 상태를 렌더링하는 함수입니다.',
        'pagination-item-props.properties.page.description':
          '이 작업을 수행할 때 이동해야 할 목적 페이지의 번호입니다.',
        'pagination-item-props.properties.current.description':
          '번호가 매겨진 항목들은 현재 페이지를 나타냅니다. 이전/다음으로 이동하는 기능은 포함되어 있지 않습니다.',
      },
    },
    popover: {
      api: {
        'popover-content-props.properties.align-offset.description':
          '화면 안으로 위치를 조정하기 전 교차축 이동 거리입니다. 양수는 오른쪽 또는 아래로 이동합니다(픽셀).',
        'popover-props.properties.open.description': '제어 가능한 표시 상태.',
        'popover-props.properties.default-open.description':
          'open이 전송되지 않을 경우의 초기 표시 상태입니다.',
        'popover-props.properties.on-open-change.description':
          '컴포넌트가 열리거나 닫히는 경우에 호출됩니다.',
        'popover-props.properties.trigger.description':
          '포인터 활성화 방식: 두 가지 모드 모두 키보드 조작과 터치 조작을 지원합니다.',
        'popover-props.properties.disabled.description': '사용 후에는 상호작용이 금지됩니다.',
        'popover-props.properties.anchor.description':
          '플로터는 트리거 버튼이나 전체 루트 컨트롤에 비해 더 높은 위치에 위치합니다.',
        'popover-props.properties.auto-focus.description':
          '패널의 초점을 열린 상태로 이동시킵니다. 이렇게 하면 편집 가능한 입력 포인트가 유지됩니다.',
        'popover-props.properties.restore-focus-on-close.description':
          '프로그램이 종료되면 포커스가 트리거로 돌아갑니다. Escape는 항상 포커스로 돌아갑니다.',
        'popover-trigger-props.properties.render.description':
          '원본 속성과 ref를 전달할 수 있는 버튼을 제공합니다.',
        'popover-content-props.properties.placement.description':
          '논리적 시작/종료의 정렬은 트리거의 텍스트 방향을 따릅니다.',
        'popover-content-props.properties.offset.description':
          '트리거와 패널 사이의 간격, 단위는 픽셀입니다.',
      },
    },
    radio: {
      api: {
        'radio-group-props.properties.value.description': '제어되는 선택값.',
        'radio-group-props.properties.default-value.description':
          '비제어 모드에서의 초기 선택값입니다.',
        'radio-group-props.properties.on-value-change.description':
          '선택된 값이 변할 때 호출됩니다.',
        'radio-group-props.properties.name.description':
          '그룹에 전달되는 라디오 입력의 공유된 원본 이름입니다.',
        'radio-group-props.properties.disabled.description':
          '그룹 내의 모든 단일 선택 컨트롤을 비활성화합니다.',
        'radio-group-props.properties.orientation.description': '그룹의 레이아웃 방향입니다.',
        'radio-group-props.properties.children.description': '공유 그룹에서 선택된 값의 단일 옵션.',
      },
    },
    select: {
      api: {
        'select-content-props.properties.align-offset.description':
          '화면 안으로 위치를 조정하기 전 교차축 이동 거리입니다. 양수는 오른쪽 또는 아래로 이동합니다(픽셀).',
        'select-props.properties.typeahead-on-trigger.description':
          '단일 선택 목록이 닫힌 상태에서 트리거에 항목 이름의 첫 글자를 입력해 선택합니다.',
        'select-option-props.properties.text-value.description':
          '아이콘 등이 포함된 항목을 키보드로 찾을 때 사용할 문자열입니다. 기본값은 항목의 텍스트입니다.',
        'select-content-props.properties.align-item-with-trigger.description':
          '화살표 키로 열면 현재 선택된 항목에 초점을 맞춥니다. 위아래로 열 때 공간이 충분하면 트리거와 중심을 맞춥니다.',
        'select-state.properties.multiple.description':
          '단일 선택 값과 다중 선택 값 배열을 구분합니다.',
        'select-state.properties.value.description':
          '현재 선택된 값입니다. 선택 시 비어 있을 수 있습니다.',
        'select-props.properties.children.description': '이 선택지에 속하는 트리거와 옵션들.',
        'select-props.properties.id.description': '인터랙티브 트리거에 적용되는 식별자입니다.',
        'select-props.properties.value.description': '옵션과 일치하는 제어값입니다.',
        'select-props.properties.default-value.description': '비제어 모드에서의 초기 선택값입니다.',
        'select-props.properties.on-value-change.description':
          '새로운 옵션을 선택했을 때, 그 값을 반환합니다.',
        'select-props.properties.open.description': '제어 가능한 표시 상태.',
        'select-props.properties.default-open.description':
          'open이 전송되지 않을 경우의 초기 표시 상태입니다.',
        'select-props.properties.on-open-change.description':
          '컴포넌트가 열리거나 닫히는 경우에 호출됩니다.',
        'select-props.properties.disabled.description': '사용 후에는 상호작용이 금지됩니다.',
        'select-props.properties.read-only.description':
          '집중 기능을 유지하면서, 목록을 열거나 선택을 변경하는 것을 방지합니다.',
        'select-props.properties.name.description':
          '서식 필드명. 동일한 필드명으로 여러 값을 제출할 수 있습니다.',
        'select-multiple-props.properties.value.description':
          '제어된 선택 값: 빈 배열은 선택된 것이 없음을 나타냅니다.',
        'select-multiple-props.properties.default-value.description': '초기 선택된 값입니다.',
        'select-multiple-props.properties.on-value-change.description':
          '옵션을 선택하거나 선택된 값을 제거하면 이 함수가 호출됩니다.',
        'select-multiple-props.properties.id.description':
          '인터랙티브 트리거에 적용되는 식별자입니다.',
        'select-multiple-props.properties.children.description':
          '이 선택지에 속하는 트리거와 옵션들.',
        'select-multiple-props.properties.disabled.description':
          '사용 후에는 상호작용이 금지됩니다.',
        'select-multiple-props.properties.name.description':
          '서식 필드명. 동일한 필드명으로 여러 값을 제출할 수 있습니다.',
        'select-multiple-props.properties.read-only.description':
          '집중 기능을 유지하면서, 목록을 열거나 선택을 변경하는 것을 방지합니다.',
        'select-multiple-props.properties.open.description': '제어 가능한 표시 상태.',
        'select-multiple-props.properties.default-open.description':
          'open이 전송되지 않을 경우의 초기 표시 상태입니다.',
        'select-multiple-props.properties.on-open-change.description':
          '컴포넌트가 열리거나 닫히는 경우에 호출됩니다.',
        'select-remove-props.properties.value.description':
          '제거하려는 선택된 값들입니다. 제거된 후에는 포커스 트리거가 작동합니다.',
        'select-content-props.properties.placement.description':
          '가장 적합한 위치 배치: 뷰포트의 경계에서의 뒤집기 및 이동.',
        'select-content-props.properties.offset.description': '트리거와 부메운층 사이의 픽셀 간격.',
        'select-option-props.properties.value.description': '이 옵션의 유일한 식별자입니다.',
        'select-option-props.properties.disabled.description':
          '이 항목을 선택하는 것은 금지됩니다. 키보드로 이동할 때 이 항목은 건너뛸 수 있습니다.',
      },
    },
    switch: {
      api: {
        'switch-props.properties.on-checked-change.description':
          '선택된 상태가 변할 때 호출됩니다.',
      },
    },
    tabs: {
      api: {
        'tabs-props.properties.children.description': '태그 컨트롤 및 관련 패널.',
        'tabs-props.properties.value.description': '제어되는 활성화된 탭 값입니다.',
        'tabs-props.properties.default-value.description':
          '비제어 모드에서 초기 활성화된 탭 값입니다.',
        'tabs-props.properties.on-value-change.description':
          '활성화된 탭 페이지가 변경될 때 호출됩니다.',
        'tab-props.properties.value.description': '이 탭 페이지를 해당 패널과 연결하는 값입니다.',
        'tab-panel-props.properties.value.description': '이 패널의 탭 값을 제어합니다.',
      },
    },
    toast: {
      api: {
        'toast-props.properties.timer-key.description':
          '키를 바꾸면 알림을 다시 마운트하지 않고 자동 닫힘 시간을 초기화합니다.',
        'toast-root-props.properties.timer-key.description':
          '키를 바꾸면 알림을 다시 마운트하지 않고 자동 닫힘 시간을 초기화합니다.',
        'toast-provider-props.properties.children.description':
          '이 제공자의 알림 및 표시 영역을 공유합니다.',
        'toast-provider-props.properties.hotkey.description':
          '메시지 창의 초점을 이동시키는 키보드 단축키입니다.',
        'toast-props.properties.open.description': '제어 가능한 표시 상태.',
        'toast-props.properties.default-open.description':
          'open이 전송되지 않을 경우의 초기 표시 상태입니다.',
        'toast-props.properties.on-open-change.description':
          '컴포넌트가 열리거나 닫히는 경우에 호출됩니다.',
        'toast-props.properties.duration.description':
          '자동 종료 지연 시간, 단위는 마이크로초입니다. 0을 사용하면 메시지가 열린 상태를 유지합니다.',
        'toast-props.properties.priority.description': '방송의 우선순위.',
        'toast-root-props.properties.open.description': '제어 가능한 표시 상태.',
        'toast-root-props.properties.default-open.description':
          'open이 전송되지 않을 경우의 초기 표시 상태입니다.',
        'toast-root-props.properties.on-open-change.description':
          '컴포넌트가 열리거나 닫히는 경우에 호출됩니다.',
        'toast-root-props.properties.duration.description':
          '자동 종료 지연 시간, 단위는 마이크로초입니다. 0을 사용하면 메시지가 열린 상태를 유지합니다.',
        'toast-root-props.properties.priority.description': '방송의 우선순위.',
        'toast-action-props.properties.render.description':
          '사용자 정의 버튼을 렌더링할 때, 제공된 속성과 ref를 함께 전달합니다.',
        'toast-close-props.properties.render.description':
          '사용자 정의 버튼을 렌더링할 때, 제공된 속성과 ref를 함께 전달합니다.',
        'toast-viewport-props.properties.portal.description':
          '메시지 시점을 document.body에 마운트시키고, 위치와 방향에 대한 선언을 상속받습니다.',
      },
    },
    tooltip: {
      api: {
        'tooltip-content-props.properties.align-offset.description':
          '화면 안으로 위치를 조정하기 전 교차축 이동 거리입니다. 양수는 오른쪽 또는 아래로 이동합니다(픽셀).',
        'tooltip-props.properties.anchor-ref.description':
          '제어된 팝업은 기존의 요소를 외부 앵커로 사용할 수 있습니다. 사용자는 홀짝임 및 포커스 처리를 할 수 있습니다.',
        'tooltip-props.properties.open.description': '제어 가능한 표시 상태.',
        'tooltip-props.properties.default-open.description':
          'open이 전송되지 않을 경우의 초기 표시 상태입니다.',
        'tooltip-props.properties.on-open-change.description':
          '컴포넌트가 열리거나 닫히는 경우에 호출됩니다.',
        'tooltip-props.properties.disabled.description': '사용 후에는 상호작용이 금지됩니다.',
        'tooltip-props.properties.open-delay.description':
          '잠시 멈추는 데서의 지연 시간, 단위는 마이크로초입니다; 키보드가 집중되면 즉시 활성화됩니다.',
        'tooltip-props.properties.close-on-click.description':
          '활성화 시에는 꺼짐 상태입니다. false로 설정하면, 홀딩 또는 키보드 포커싱 중에도 동적 피드백이 유지됩니다.',
        'tooltip-props.properties.smooth-transition.description':
          '이 옵션을 활성화할 때, 각 팝업 메시지 사이에서 부드럽게 전환됩니다. 일반적인 팝업 메시지는 자체적인 지연 시간과 팝업 효과를 유지합니다.',
        'tooltip-trigger-props.properties.render.description':
          '제공된 모든 속성과 ref를 네이티브 버튼으로 전달합니다.',
        'tooltip-content-props.properties.anchor-ref.description':
          '정렬할 요소를 지정할 수 있습니다. 잠시 보기, 초점 맞추기 및 접근성 관련 설명은 여전히 해당 버튼이 담당합니다.',
        'tooltip-content-props.properties.placement.description':
          '텍스트 알림의 우선적인 방향과 정렬 방법.',
        'tooltip-content-props.properties.offset.description':
          '트리거와 부메운층 사이의 픽셀 간격.',
      },
    },
  } satisfies ApiDescriptionResources,
};
