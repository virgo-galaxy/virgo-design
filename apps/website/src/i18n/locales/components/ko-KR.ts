import type { ApiDescriptionResources } from '../../api-description-resources';

export const messages = {
  components: {
    kbd: {
      api: {
        'kbd-props.properties.size.description': '키 크기입니다.',
        'kbd-group-props.properties.size.description': '단축키 그룹의 기본 키 크기입니다.',
      },
    },
    accordion: {
      api: {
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
        'accordion-props.properties.size.description': '모든 항목들이 공유하는 시각적 밀도.',
        'accordion-props.properties.variant.description': '테마 계약의 표면 스타일입니다.',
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
        'accordion-root-props.properties.size.description': '모든 항목들이 공유하는 시각적 밀도.',
        'accordion-root-props.properties.variant.description': '테마 계약의 표면 스타일입니다.',
        'accordion-item-props.properties.value.description':
          '이 항목을 루트 노드와 조정하기 위한 안정적인 값입니다.',
        'accordion-item-props.properties.disabled.description':
          '이 항목의 전환을 막고, 방향키로 이동할 때 이를 건너뛰도록 합니다.',
        'accordion-trigger-props.properties.children.description': '보이는 제목과 트리거된 내용.',
        'accordion-trigger-props.properties.icon.description':
          '기본적인 Virgo 화살표 표시기를 표시합니다.',
        'accordion-trigger-props.properties.render.description':
          '사용자 정의 버튼을 렌더링할 때, 제공된 모든 속성과 ref를 전달합니다.',
      },
    },
    alert: {
      api: {
        'alert-props.properties.intent.description': '의미 상태 스타일.',
        'alert-props.properties.variant.description': '표면 스타일.',
        'alert-props.properties.icon.description':
          'Alert.Icon의 렌더링된 상태 아이콘을 덮습니다. false 값을 사용하여 아이콘을 숨길 수 있습니다.',
        'alert-root-props.properties.intent.description': '의미 상태 스타일.',
        'alert-root-props.properties.variant.description': '표면 스타일.',
        'alert-root-props.properties.icon.description':
          'Alert.Icon의 렌더링된 상태 아이콘을 덮습니다. false 값을 사용하여 아이콘을 숨길 수 있습니다.',
        'alert-close-props.properties.on-click.description':
          '사용자에게 알림을 전달합니다. Alert.Close는 알림을 자체적으로 삭제하지 않습니다.',
      },
    },
    avatar: {
      api: {
        'avatar-props.properties.src.description': '신분을 나타내는 이미지의 출처입니다.',
        'avatar-props.properties.alt.description':
          '이미지의 접근성 지원 텍스트 설정입니다. 이미지 장식에는 빈 문자열을 사용합니다.',
        'avatar-props.properties.fallback.description':
          '이미지를 제공하지 않았거나, 로드 시에 오류가 발생한 경우에 표시될 내용이 없습니다.',
        'avatar-props.properties.size.description': '아바타의 크기입니다.',
        'avatar-props.properties.shape.description': '아바타의 윤곽.',
        'avatar-props.properties.loading.description': '원시 이미지 로드 동작입니다.',
      },
    },
    badge: {
      api: {
        'badge-props.properties.count.description': '숫자 또는 간단한 문자 내용입니다.',
        'badge-props.properties.max.description': '표시되는 숫자의 최대 카운트 범위입니다.',
        'badge-props.properties.show-zero.description':
          '수치가 0이 되었음에도 불구하고 여전히 표시됩니다.',
        'badge-props.properties.dot.description': '상태 점을 표시하여, 카운트 내용을 대체합니다.',
        'badge-props.properties.animation.description':
          '원형 애니메이션. 기본적으로 정적인 상태입니다; ‘breathe’ 기능을 활성화하면 호흡 효과가 나타납니다. 카운트는 애니메이션에 포함되지 않으며, 시스템이 동적인 효과를 줄이는 기능을 활성화할 때 자동으로 중단됩니다.',
        'badge-props.properties.intent.description': '의미적 색상.',
        'badge-props.properties.children.description':
          '선택적인 호스트 요소입니다. children가 없는 경우, Badge는 내부에서 렌더링됩니다.',
      },
    },
    breadcrumb: {
      api: {
        'breadcrumb-props.properties.class-name.description':
          '브레드크래프트 네비게이션에 적용되는 커스텀 클래스입니다.',
        'breadcrumb-props.properties.children.description':
          '경로 순서대로 렌더링된 파일럭스 항목들입니다.',
        'breadcrumb-props.properties.separator.description': '항목들 간의 장식적인 내용입니다.',
        'breadcrumb-item-props.properties.children.description':
          '동적 ReactNode 값을 포함한 항목 내용을 확인할 수 있습니다.',
        'breadcrumb-item-props.properties.icon.description':
          '항목 내용 앞에 위치하는 선택적 장식 아이콘입니다.',
        'breadcrumb-item-props.properties.class-name.description':
          '링크나 현재 페이지 요소에 적용되는 커스텀 클래스입니다.',
        'breadcrumb-item-props.properties.render.description':
          '루트 적응 함수는 속성, 내용, 그리고 ref을 네이티브 링크로 전달해야 합니다.',
        'breadcrumb-item-props.properties.href.description': '원본 링크 대상.',
      },
    },
    button: {
      api: {
        'text-button-props.properties.children.description': '작동 중인 텍스트 태그입니다.',
        'text-button-props.properties.icon-only.description':
          '기본 텍스트 버튼 레이아웃을 유지합니다.',
        'text-button-props.properties.shape.description':
          '텍스트 버튼은 순수한 아이콘 형태를 지원하지 않습니다.',
        'text-button-props.properties.leading-icon.description':
          '태그 앞에 있는 장식적인 내용들입니다.',
        'text-button-props.properties.trailing-icon.description':
          '태그 뒤에 있는 장식적인 내용입니다.',
        'text-button-props.properties.variant.description': '버튼의 시각적 스타일입니다.',
        'text-button-props.properties.size.description': '버튼의 시각적 크기입니다.',
        'icon-only-button-props.properties.icon-only.description':
          '렌더링된 컨트롤은 콤보형이며, 하위 내용은 작업 아이콘입니다.',
        'icon-only-button-props.properties.aria-label.description':
          '작업에는 보기 쉬운 텍스트 태그가 없으므로, 접근성에 맞는 이름을 제공해야 합니다.',
        'icon-only-button-props.properties.children.description':
          '버튼에서 유일하게 보이는 내용 중의 아이콘입니다.',
        'icon-only-button-props.properties.shape.description': '순수한 아이콘 버튼 모양입니다.',
        'icon-only-button-props.properties.leading-icon.description':
          '순수 아이콘 모드에서는 후면 아이콘을 사용할 수 없습니다.',
        'icon-only-button-props.properties.trailing-icon.description':
          '순수 아이콘 모드에서는 후면 아이콘을 사용할 수 없습니다.',
        'icon-only-button-props.properties.variant.description': '버튼의 시각적 스타일입니다.',
        'icon-only-button-props.properties.size.description': '버튼의 시각적 크기입니다.',
        'button-props.description':
          '순수 아이콘 버튼은 반드시 aria-label을 제공해야 하며, shape을 설정할 수 있습니다. 텍스트 버튼의 경우 leadingIcon과 trailingIcon을 설정할 수 있습니다.',
        'button-props.properties.children.description':
          '작업을 수행할 수 있는 가시적인 텍스트 태그입니다.  \n버튼의 유일하게 가시적인 내용은 아이콘입니다.',
        'button-props.properties.icon-only.description':
          '기본 텍스트 버튼 레이아웃을 유지합니다.  \n오직 작업 아이콘만 포함된 간결한 컨트롤을 표시합니다.',
        'button-props.properties.shape.description':
          '텍스트 버튼은 아이콘 버튼과 같은 기하학적 형태를 사용하지 않습니다.  \n기하학적 형태를 가진 아이콘 버튼만 사용됩니다.',
        'button-props.properties.leading-icon.description': '태그 앞의 장식 내용입니다.',
        'button-props.properties.trailing-icon.description': '태그 뒤에 붙는 장식적인 내용입니다.',
        'button-props.properties.variant.description': '버튼의 시각적 스타일입니다.',
        'button-props.properties.size.description': '버튼의 시각적 크기입니다.',
        'button-props.properties.aria-label.description':
          '현재 요소의 접근 가능한 이름입니다.  \n작업에 대한 보기 불가능한 텍스트가 있을 경우, 반드시 접근 가능한 이름을 제공해야 합니다.',
        'button-group-props.description':
          '조합과 관련된 개별적인 작업들은 관리되지 않으며, 공통된 선택된 값들도 관리되지 않습니다.',
        'button-group-props.properties.variant.description':
          '버튼들은 일정한 간격을 두고 배치되거나 인접한 가장자리와 연결됩니다. 연결 모드는 직접적인 Button 자식 요소를 사용합니다.',
        'button-group-props.properties.size.description':
          '그룹 내 버튼들의 공통 크기로, 버튼의 명시된 크기가 우선시됩니다.',
        'button-group-props.properties.layout.description':
          'custom 사용 시 기존의 레이아웃 스타일을 그대로 유지할 수 있습니다.',
        'button-group-props.properties.orientation.description': '컨트롤의 배열 방향입니다.',
        'button-group-props.properties.align.description': '축의 정렬 방식.',
        'button-group-props.properties.gap.description':
          '컨트롤들 사이에서 사용되는 간격 토큰입니다.',
        'button-group-props.properties.render.description':
          'Surface이나 다른 div 구성 요소를 사용하여 루트 노드를 재사용함으로써 DOM을 추가하지 않습니다.',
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
        'calendar-props.properties.size.description': '시각적 밀도.',
        'calendar-props.properties.fullscreen.description':
          '컨테이너를 가득 채우고, 넓은 날짜 칸과 연도/월을 전환할 수 있는 컨트롤을 제공합니다.',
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
    card: {
      api: {
        'card-props.properties.variant.description':
          '기존의 Surface 토큰에 매핑된 구조 스타일입니다.',
        'card-props.properties.size.description': '내부 간격 비율.',
        'card-root-props.properties.variant.description':
          '기존의 Surface 토큰에 매핑된 구조 스타일입니다.',
        'card-root-props.properties.size.description': '내부 간격 비율.',
        'card-title-props.properties.as.description':
          '제목의 레벨은 사용자가 선택할 수 있으며, 기본적으로 중립적인 div를 사용합니다.',
      },
    },
    carousel: {
      api: {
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
        'carousel-props.properties.size.description':
          '내비게이션, 표시기 및 재생 컨트롤의 크기입니다.',
        'carousel-props.properties.motion.description':
          '페이지 전환 방식; 동적 효과를 줄일 때 애니메이션을 비활성화합니다.',
        'carousel-props.properties.arrows.description':
          '원형의 앞/뒤 페이지 버튼은 기본적으로 숨겨져 있습니다. 또한, 가용 상태일 때나, 항상 표시되도록 설정할 수도 있습니다.',
        'carousel-props.properties.stack-below.description':
          '시야의 너비가 해당 픽셀 값보다 낮으면 모든 페이지를 겹쳐서 표시합니다.',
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
        'carousel-indicators-props.properties.variant.description':
          '직접적으로 이동할 수 있는 점 또는 단계별 진행 바입니다.',
        'carousel-indicators-props.properties.placement.description':
          '지표를 일반적인 문서 흐름 내에, 또는 시점 내부의 하단에 위치시킵니다.',
        'carousel-indicators-props.properties.get-slide-label.description':
          '0부터 시작하는 페이지 번호에 따라 접근성을 고려하여 탐색 버튼의 이름을 명확하게 표시합니다.',
      },
    },
    checkbox: {
      api: {
        'checkbox-props.properties.children.description':
          '체크박스 옆에 있는 선택 가능한 보이는 태그입니다.',
        'checkbox-props.properties.class-name.description':
          '체크박스의 루트 태그에 적용되는 커스텀 클래스입니다.',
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
        'collapsible-content-props.properties.motion.description':
          '전환되는 콘텐츠의 자연스러운 높이. collapse 기능을 사용하여 콘텐츠를 숨길 수 있으며, 이 경우 콘텐츠는 상호작용이 불가능합니다.',
        'collapsible-content-props.properties.keep-mounted.description':
          '보관된 콘텐츠는 소비자가 애니메이션을 제작하는 데 사용될 수 있습니다. 이 콘텐츠은 상호작용이 불가능하며, 보조 기술 트리에도 포함되지 않습니다.',
        'collapsible-trigger-props.properties.indicator.description':
          '사용자 정의 장식 표시기; null은 표시기를 숨깁니다.',
        'collapsible-trigger-props.properties.render.description':
          '사용자 정의 버튼을 렌더링할 때, 제공된 모든 속성과 ref를 전달합니다.',
      },
    },
    'color-picker': {
      api: {
        'color-picker-panel-props.properties.align-offset.description':
          '화면 안으로 위치를 조정하기 전 교차축 이동 거리입니다. 양수는 오른쪽 또는 아래로 이동합니다(픽셀).',
        'color-picker-content-props.properties.align-offset.description':
          '화면 안으로 위치를 조정하기 전 교차축 이동 거리입니다. 양수는 오른쪽 또는 아래로 이동합니다(픽셀).',
        'color-picker-props.properties.size.description': '시각적 밀도.',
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
        'color-picker-trigger-props.properties.variant.description':
          '내장된 컴팩트한 색상 블록 또는 고정된 너비의 색상 점과 색상 값 트리거.',
        'color-picker-trigger-props.properties.value-label.description':
          '사용자 정의 태그(예: currentColor)를 표시하며, 현재의 HEX 값을 대체합니다.',
        'color-picker-trigger-props.properties.render.description':
          '원본 속성과 ref를 전달할 수 있는 버튼을 제공합니다.',
        'color-picker-panel-props.properties.size.description': '내장 패널 컨트롤의 시각적 밀도.',
        'color-picker-panel-props.properties.variant.description':
          '내장된 간단한 HEX 패널 또는 완전한 HEX/RGB 패널.',
        'color-picker-panel-props.properties.alpha.description':
          '불투명도 슬라이더와 백분율 입력 기능을 표시합니다.',
        'color-picker-panel-props.properties.labels.description':
          '내장 패널 컨트롤의 현지화된, 장애인도 사용할 수 있는 이름입니다.',
        'color-picker-panel-props.properties.placement.description':
          '논리적 시작/종료의 정렬은 트리거의 텍스트 방향을 따릅니다.',
        'color-picker-panel-props.properties.offset.description':
          '트리거와 패널 사이의 간격, 단위는 픽셀입니다.',
        'color-picker-area-props.properties.saturation-label.description':
          '키보드를 사용할 수 있는 슬라이더의 이름입니다.',
        'color-picker-area-props.properties.brightness-label.description':
          '키보드를 사용할 수 있는 밝기 슬라이더의 이름입니다.',
        'color-picker-channel-field-props.properties.channel.description':
          '0부터 255까지의 정수로 편집된 sRGB 채널입니다.',
        'color-picker-content-props.properties.placement.description':
          '논리적 시작/종료의 정렬은 트리거의 텍스트 방향을 따릅니다.',
        'color-picker-content-props.properties.offset.description':
          '트리거와 패널 사이의 간격, 단위는 픽셀입니다.',
        'color-picker-hex-field-props.properties.letter-case.description':
          '문자의 대소문자를 표시합니다. 제출된 소문자는 규정된 형태를 유지합니다.',
        'color-picker-hex-field-props.properties.include-alpha.description':
          '텍스트에 투명도 비트가 포함되어 있는지; RGB 편집 기능을 끄더라도 투명도는 유지됩니다.',
        'color-picker-swatch-props.properties.value.description':
          '이 버튼이 나타내는 sRGB HEX 색상에는 불투명도가 포함될 수 있습니다.',
        'color-picker-value-props.properties.letter-case.description': '문자의 대소를 표시합니다.',
      },
    },
    combobox: {
      api: {
        'combobox-props.properties.size.description': '입력란과 대기 목록의 밀도.',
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
        'combobox-group-props.properties.label.description':
          '분할된 탭의 제목 및 접근성 관련 이름이 표시됩니다.',
        'combobox-option-props.properties.value.description':
          '유일하고 비어 있지 않은 선택된 값입니다.',
        'combobox-option-props.properties.text-value.description':
          '입력란에 검색 및 입력할 수 있는 텍스트입니다.',
        'combobox-option-props.properties.keywords.description': '추가 검색어.',
        'combobox-option-props.properties.disabled.description':
          '보시할 수 있지만, 선택하거나 강조할 수는 없습니다.',
        'combobox-input-props.properties.prefix.description':
          '입력란 앞에 나타나는 선택 가능한 장식 내용입니다.',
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
        'command-item-props.properties.icon.description': '장식적인 전면 아이콘.',
        'command-item-props.properties.shortcut.description':
          '단지 표시를 위한 키패스로, 단축키로 등록되지 않습니다.',
        'command-item-props.properties.value.description':
          '명령을 강조하고 실행하기 위한 고유한 식별자입니다.',
        'command-item-props.properties.keywords.description': '이 명령어에 추가할 검색어입니다.',
        'command-item-props.properties.disabled.description': '사용 후에는 상호작용이 금지됩니다.',
        'command-item-props.properties.text-value.description':
          '콘텐츠가 풍부한 명령어는 검색용 텍스트 태그입니다.',
        'command-item-props.properties.on-select.description':
          '사용자가 키보드나 포인터를 사용하여 이 명령을 실행할 때 호출됩니다.',
        'command-dialog-props.properties.class-name.description':
          '대화상자 내 명령 루트 노드의 클래스명에 적용됩니다.',
        'command-dialog-props.properties.content-class-name.description':
          '대화상자 패널의 클래스 이름입니다.',
        'command-dialog-props.properties.overlay-class-name.description':
          '클래스는 모달 배경에 적용됩니다.',
        'command-dialog-props.properties.aria-label.description':
          '명령 대화상자의 접근성 있는 이름입니다.',
        'command-dialog-props.properties.open.description': '제어 가능한 표시 상태.',
        'command-dialog-props.properties.default-open.description':
          'open이 전송되지 않을 경우의 초기 표시 상태입니다.',
        'command-dialog-props.properties.on-open-change.description':
          '컴포넌트가 열리거나 닫히는 경우에 호출됩니다.',
        'command-dialog-props.properties.modal.description':
          '열 때 대화상자의 외부 내용과의 상호작용을 방지합니다.',
        'command-dialog-props.properties.default-value.description':
          '초기에서 강조된 명령값입니다.',
        'command-dialog-props.properties.value.description': '제어 가능한 고효율 명령 값.',
        'command-dialog-props.properties.search.description':
          '제어된 검색 텍스트는 강조된 명령과는 독립적입니다.',
        'command-dialog-props.properties.default-search.description':
          '비제어 모드에서의 초기 검색 텍스트입니다.',
        'command-dialog-props.properties.on-search-change.description':
          '사용자가 텍스트를 편집할 때 이 함수가 호출됩니다.',
        'command-dialog-props.properties.on-value-change.description':
          '강조된 항목이 변경될 때 호출됩니다. 명령어 실행 시 Item.onSelect를 사용하세요.',
        'command-dialog-props.properties.should-filter.description':
          '내장된 필터 기능을 비활성화하고, 집합 및 키보드 프로토콜을 유지합니다.',
        'command-dialog-props.properties.filter.description':
          '검색 텍스트와 키워드가 일치하는지 여부를 판단합니다.',
      },
    },
    'context-menu': {
      api: {
        'context-menu-content-props.properties.align-offset.description':
          '화면 안으로 위치를 조정하기 전 교차축 이동 거리입니다. 양수는 오른쪽 또는 아래로 이동합니다(픽셀).',
        'context-menu-props.description':
          '스타일이 있는 컨텍스트 메뉴로, 메뉴를 조작하는 객체에 사용됩니다.',
        'context-menu-props.properties.size.description':
          '메뉴 행의 밀도, 중첩된 메뉴는 이 설정을 계속 따릅니다.',
        'context-menu-props.properties.open.description': '제어 모드에서의 메뉴 표시 상태입니다.',
        'context-menu-props.properties.default-open.description':
          '비제어 모드에서의 초기 표시 상태입니다.',
        'context-menu-props.properties.on-open-change.description':
          '메뉴 표시 상태가 변할 때 호출됩니다.',
        'context-menu-props.properties.disabled.description': '메뉴 열기 기능을 비활성화합니다.',
        'context-menu-content-props.properties.placement.description':
          '최적의 스테이블 위치; 자동으로 뒤집히거나 이동하여 시야 내에 유지됩니다.',
        'context-menu-content-props.properties.offset.description':
          '앵점과 댄딕 사이의 거리, 단위는 픽셀입니다.',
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
        'cursor-follower-props.properties.placement.description':
          '포인터의 우선적인 방향과 정렬 방식에 대한 내용입니다.',
        'cursor-follower-props.properties.offset.description':
          '포인터와의 간격, 단위는 픽셀입니다.',
        'cursor-follower-props.properties.offset-x.description':
          '수평적인 앵커 포인트의 조정량, 단위는 픽셀입니다.',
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
        'cursor-provider-props.properties.size.description':
          '기본적인 Virgo 외관: 크기는 sm 16px, md 20px, lg 24px입니다. 사용자 정의 외관의 경우 크기를 직접 설정할 수 있습니다.',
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
        'cursor-visual-props.properties.size.description':
          '크기는 sm 16px, md 20px, lg 24px입니다.',
      },
    },
    'date-picker': {
      api: {
        'date-picker-content-props.properties.align-offset.description':
          '화면 안으로 위치를 조정하기 전 교차축 이동 거리입니다. 양수는 오른쪽 또는 아래로 이동합니다(픽셀).',
        'date-picker-props.properties.size.description': '시각적 밀도.',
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
        'date-picker-range-props.properties.size.description': '시각적 밀도.',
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
        'date-picker-content-props.properties.placement.description':
          '논리적 시작/종료의 정렬은 트리거의 텍스트 방향을 따릅니다.',
        'date-picker-content-props.properties.offset.description':
          '트리거와 패널 사이의 간격, 단위는 픽셀입니다.',
        'date-picker-input-props.properties.type.description':
          '원본 날짜 입력은 브라우저 언어를 따릅니다. 텍스트 입력 시, 애플리케이션이 자체적으로 YYYY-MM-DD 형식의 날짜 입력을 허용하며, 날짜를 확인하는 기능도 제공됩니다.',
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
        'date-picker-range-input-props.properties.type.description':
          '텍스트 입력은 애플리케이션 관리에 의해 정의된 날짜 형식을 지원합니다. 원본 날짜 입력은 브라우저 언어에 따라 결정됩니다.',
        'date-picker-range-input-props.properties.edge.description':
          '이 입력된 편집 가능한 구간의 끝점입니다.',
        'date-picker-trigger-props.properties.render.description':
          '원본 속성과 ref를 전달할 수 있는 버튼을 제공합니다.',
        'date-range.description':
          '시작 및 종료 날짜를 포함하는 구간입니다. 끝점이 비어 있는 경우, 이는 단일 쪽의 날짜 조건 또는 현재 선택 중인 구간을 나타냅니다.',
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
        'dialog-trigger-props.properties.variant.description':
          '사용자 정의 렌더링 시 Virgo 버튼의 스타일이 제공되지 않았습니다.',
        'dialog-trigger-props.properties.size.description':
          '사용자 정의 렌더링 시 Virgo 버튼의 크기는 제공되지 않았습니다.',
        'dialog-trigger-props.properties.render.description':
          '사용자 정의 버튼을 렌더링할 때, 제공된 모든 속성과 ref를 전달합니다.',
        'dialog-portal-props.properties.children.description':
          '전송 컨테이너에 마운트되는 셰이더와 콘텐츠입니다.',
        'dialog-content-props.properties.size.description': '대화상자 패널의 너비와 내부 간격.',
        'dialog-content-props.properties.on-open-auto-focus.description':
          '디폴트 동작을 방지하기 위해 초기 초점을 자유롭게 지정할 수 있습니다.',
        'dialog-content-props.properties.on-close-auto-focus.description':
          '디폴트 동작을 방지하려면 자체적으로 포커스를 복원할 수 있습니다.',
        'dialog-content-props.properties.on-escape-key-down.description':
          '디폴트 동작을 방지함으로써 Esc 키를 누르면 대화상자가 계속 열려 있습니다.',
        'dialog-content-props.properties.on-pointer-down-outside.description':
          '디폴트 동작을 방지하면 외부 버튼의 조작이 무시됩니다.',
        'dialog-close-props.properties.variant.description':
          '사용자 정의 렌더링 시 Virgo 버튼의 스타일이 제공되지 않았습니다.',
        'dialog-close-props.properties.size.description':
          '사용자 정의 렌더링 시 Virgo 버튼의 크기는 제공되지 않았습니다.',
        'dialog-close-props.properties.render.description':
          '사용자 정의 버튼을 렌더링할 때, 제공된 모든 속성과 ref를 전달합니다.',
      },
    },
    dock: {
      api: {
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
        'dock-root-props.properties.chrome-visibility.description':
          '외관, 이동 가능한 핸들, 그리고 내장된 잠금/고정 제어 장치의 표시 타이밍.',
        'dock-handle-props.properties.position.description':
          '모바일 핸들이 Dock.Root 내에서 가진 논리적 위치입니다.',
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
      },
    },
    drawer: {
      api: {
        'drawer-props.properties.open.description': '제어 가능한 표시 상태.',
        'drawer-props.properties.default-open.description':
          'open이 전송되지 않을 경우의 초기 표시 상태입니다.',
        'drawer-props.properties.on-open-change.description':
          '컴포넌트가 열리거나 닫히는 경우에 호출됩니다.',
        'drawer-props.properties.modal.description':
          '열 때 대화상자의 외부 내용과의 상호작용을 방지합니다.',
        'drawer-root-props.properties.open.description': '제어 가능한 표시 상태.',
        'drawer-root-props.properties.default-open.description':
          'open이 전송되지 않을 경우의 초기 표시 상태입니다.',
        'drawer-root-props.properties.on-open-change.description':
          '컴포넌트가 열리거나 닫히는 경우에 호출됩니다.',
        'drawer-root-props.properties.modal.description':
          '열 때 대화상자의 외부 내용과의 상호작용을 방지합니다.',
        'drawer-trigger-props.properties.variant.description':
          '사용자 정의 렌더링 시 Virgo 버튼의 스타일이 제공되지 않았습니다.',
        'drawer-trigger-props.properties.size.description':
          '사용자 정의 렌더링 시 Virgo 버튼의 크기는 제공되지 않았습니다.',
        'drawer-trigger-props.properties.render.description':
          '사용자 정의 버튼을 렌더링할 때, 제공된 모든 속성과 ref를 전달합니다.',
        'drawer-portal-props.properties.children.description':
          '전송 컨테이너에 마운트되는 셰이더와 콘텐츠입니다.',
        'drawer-content-props.properties.placement.description':
          '패널이 들어가는 화면의 가장자리입니다.',
        'drawer-content-props.properties.size.description':
          '좌우서랍의 너비, 또는 상하서랍의 높이입니다.',
        'drawer-content-props.properties.on-open-auto-focus.description':
          '디폴트 동작을 방지하기 위해 초기 초점을 자유롭게 지정할 수 있습니다.',
        'drawer-content-props.properties.on-close-auto-focus.description':
          '디폴트 동작을 방지하려면 자체적으로 포커스를 복원할 수 있습니다.',
        'drawer-content-props.properties.on-escape-key-down.description':
          '디폴트 동작을 방지함으로써 Esc 키를 누르면 대화상자가 계속 열려 있습니다.',
        'drawer-content-props.properties.on-pointer-down-outside.description':
          '디폴트 동작을 방지하면 외부 버튼의 조작이 무시됩니다.',
        'drawer-close-props.properties.variant.description':
          '보이는 텍스트가 제공될 때의 Virgo 버튼 스타일입니다.',
        'drawer-close-props.properties.size.description': 'Virgo 버튼의 크기입니다.',
        'drawer-close-props.properties.render.description':
          '사용자 정의 버튼을 렌더링할 때, 제공된 모든 속성과 ref를 전달합니다.',
      },
    },
    dropdown: {
      api: {
        'dropdown-props.properties.size.description': '내장된 컨트롤의 크기 사양입니다.',
        'dropdown-props.properties.trigger.description':
          '포인터 활성화 방식: 두 가지 모드 모두 키보드 및 터치 입력을 지원합니다.',
        'dropdown-props.properties.open.description': '제어 가능한 표시 상태.',
        'dropdown-props.properties.default-open.description':
          'open이 전송되지 않을 경우의 초기 표시 상태입니다.',
        'dropdown-props.properties.on-open-change.description':
          '컴포넌트가 열리거나 닫히는 경우에 호출됩니다.',
        'dropdown-props.properties.disabled.description': '사용 후에는 상호작용이 금지됩니다.',
        'dropdown-text-trigger-props.properties.icon-only.description':
          '표시된 태그가 있는 트리거는 텍스트 레이아웃을 사용합니다.',
        'dropdown-text-trigger-props.properties.variant.description':
          '내장된 버튼의 시각적 스타일.',
        'dropdown-text-trigger-props.properties.danger.description':
          '위험한 작업은 신중하게 수행되어야 합니다.',
        'dropdown-text-trigger-props.properties.indicator.description':
          '장식적인 후면 아이콘; false는 아이콘을 숨김으로써, 기본적으로 ChevronDownIcon을 사용합니다.',
        'dropdown-text-trigger-props.properties.render.description':
          '사용자 정의 버튼을 렌더링할 때, 제공된 모든 속성과 ref를 전달합니다.',
        'dropdown-icon-trigger-props.properties.icon-only.description':
          '사각형 모양의 아이콘 버튼을 사용하며, 접근성에 맞는 이름을 제공합니다.',
        'dropdown-icon-trigger-props.properties.aria-label.description':
          '버튼에 접근성 있는 이름을 제공합니다.',
        'dropdown-icon-trigger-props.properties.variant.description':
          '내장된 버튼의 시각적 스타일.',
        'dropdown-icon-trigger-props.properties.danger.description':
          '위험한 작업은 신중하게 수행되어야 합니다.',
        'dropdown-icon-trigger-props.properties.indicator.description':
          '장식적인 후면 아이콘; false는 아이콘을 숨김으로써, 기본적으로 ChevronDownIcon을 사용합니다.',
        'dropdown-icon-trigger-props.properties.render.description':
          '사용자 정의 버튼을 렌더링할 때, 제공된 모든 속성과 ref를 전달합니다.',
        'dropdown-trigger-props.description':
          'iconOnly 설정 시, aria-label을 통해 접근성 이름을 제공해야 합니다.',
        'dropdown-trigger-props.properties.icon-only.description':
          '사각형 모양의 아이콘 버튼을 사용하며, 접근성에 맞는 이름을 제공합니다.',
        'dropdown-trigger-props.properties.variant.description': '내장된 버튼의 시각적 스타일.',
        'dropdown-trigger-props.properties.danger.description':
          '위험한 작업은 신중하게 수행되어야 합니다.',
        'dropdown-trigger-props.properties.indicator.description':
          '장식적인 후면 아이콘; false는 아이콘을 숨김으로써, 기본적으로 ChevronDownIcon을 사용합니다.',
        'dropdown-trigger-props.properties.render.description':
          '사용자 정의 버튼을 렌더링할 때, 제공된 모든 속성과 ref를 전달합니다.',
        'dropdown-trigger-props.properties.aria-label.description':
          '버튼에 접근성 있는 이름을 제공합니다.',
        'dropdown-content-props.properties.arrow.description':
          '터치 리터럴을 가리키는 데코레이팅 화살표가 표시됩니다.',
        'dropdown-content-props.properties.placement.description':
          '최우선 물리적 위치; 시점의 가장자리에서 뒤집기 및 오프셋.',
        'dropdown-content-props.properties.offset.description':
          '트리거와 부메운층 사이의 픽셀 간격.',
        'dropdown-item-props.properties.icon.description': '태그 앞의 장식 아이콘입니다.',
        'dropdown-item-props.properties.danger.description':
          '위험한 작업은 신중하게 수행되어야 합니다.',
        'dropdown-item-props.properties.checked.description':
          '체크된 상태로 제공될 경우, 항목은 메뉴 항목으로 변경됩니다.',
        'dropdown-item-props.properties.on-select.description':
          '이벤트의 기본 동작을 방지하면 메뉴가 열린 상태로 유지됩니다.',
        'dropdown-button-props.properties.menu-label.description':
          '독립적인 메뉴 버튼의 접근성 있는 태그입니다.',
        'dropdown-button-props.properties.menu-icon.description':
          '분리 버튼에서 개별 메뉴 트리거 위의 아이콘을 분리합니다.',
        'dropdown-button-props.properties.variant.description': '내장된 버튼의 시각적 스타일.',
        'dropdown-button-props.properties.danger.description':
          '위험한 작업은 신중하게 수행되어야 합니다.',
      },
    },
    empty: {
      api: {
        'empty-props.properties.size.description': '공백 상태의 간격 및 조판 비율.',
        'empty-root-props.properties.size.description': '공백 상태의 간격 및 조판 비율.',
      },
    },
    field: {
      api: {
        'field-props.properties.layout.description':
          '현재 필드의 태그 및 컨트롤 배열 방식은 생략될 경우 Form 레이아웃을 따릅니다.',
        'field-props.properties.control-id.description':
          '필드 내에서 개별 컨트롤의 ID입니다. 생략될 경우 자동으로 생성됩니다.',
        'field-props.properties.disabled.description': '컨트롤의 기본 비활성 상태입니다.',
        'field-props.properties.read-only.description':
          '편집을 방지하면서도, 폼의 제출 기능은 유지됩니다.',
        'field-props.properties.required.description':
          '컨트롤을 필수 입력란으로 표시하고 표시 태그를 나타냅니다.',
        'field-props.properties.invalid.description':
          '사용자가 제공하는 검증 상태입니다. 필드는 데이터 검증을 수행하지 않습니다.',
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
        'field-control-props.properties.render.description':
          '필드에서 제공하는 의미적 속성을 사용하여 사용자 정의 컨트롤을 렌더링합니다.',
      },
    },
    'floating-action': {
      api: {
        'floating-action-content-props.properties.align-offset.description':
          '화면 안으로 위치를 조정하기 전 교차축 이동 거리입니다. 양수는 오른쪽 또는 아래로 이동합니다(픽셀).',
        'floating-action-props.properties.aria-label.description':
          '작업에는 보기 쉬운 텍스트 태그가 없으므로, 접근성에 맞는 이름을 제공해야 합니다.',
        'floating-action-props.properties.children.description':
          '버튼에서 유일하게 보이는 내용 중의 아이콘입니다.',
        'floating-action-props.properties.size.description': '버튼의 시각적 크기입니다.',
        'floating-action-props.properties.leading-icon.description':
          '순수 아이콘 모드에서는 후면 아이콘을 사용할 수 없습니다.',
        'floating-action-props.properties.trailing-icon.description':
          '순수 아이콘 모드에서는 후면 아이콘을 사용할 수 없습니다.',
        'floating-action-props.properties.variant.description': '버튼의 시각적 스타일입니다.',
        'floating-action-group-props.properties.open.description': '제어 가능한 표시 상태.',
        'floating-action-group-props.properties.default-open.description':
          'open이 전송되지 않을 경우의 초기 표시 상태입니다.',
        'floating-action-group-props.properties.on-open-change.description':
          '컴포넌트가 열리거나 닫히는 경우에 호출됩니다.',
        'floating-action-group-props.properties.trigger.description':
          '포인터 활성화 방식: 두 가지 모드 모두 키보드 조작과 터치 조작을 지원합니다.',
        'floating-action-group-props.properties.disabled.description':
          '사용 후에는 상호작용이 금지됩니다.',
        'floating-action-group-props.properties.anchor.description':
          '플로터는 트리거 버튼이나 전체 루트 컨트롤에 비해 더 높은 위치에 위치합니다.',
        'floating-action-group-props.properties.auto-focus.description':
          '패널의 초점을 열린 상태로 이동시킵니다. 이렇게 하면 편집 가능한 입력 포인트가 유지됩니다.',
        'floating-action-group-props.properties.restore-focus-on-close.description':
          '프로그램이 종료되면 포커스가 트리거로 돌아갑니다. Escape는 항상 포커스로 돌아갑니다.',
        'floating-action-trigger-props.properties.aria-label.description':
          '순수 아이콘 컨트롤이 반드시 제공해야 하는 접근성 관련 이름입니다.',
        'floating-action-trigger-props.properties.variant.description':
          '내장된 버튼의 시각적 스타일.',
        'floating-action-trigger-props.properties.size.description':
          '내장된 컨트롤의 크기 사양입니다.',
        'floating-action-trigger-props.properties.render.description':
          '원본 속성과 ref를 전달할 수 있는 버튼을 제공합니다.',
        'floating-action-content-props.properties.placement.description':
          '논리적 시작/종료의 정렬은 트리거의 텍스트 방향을 따릅니다.',
        'floating-action-content-props.properties.offset.description':
          '트리거와 패널 사이의 간격, 단위는 픽셀입니다.',
      },
    },
    form: {
      api: {
        'form-props.properties.layout.description': '필드 태그와 컨트롤의 배열 방식.',
        'form-props.properties.size.description': '필드 간의 간격입니다.',
        'form-props.properties.disabled.description':
          '컨트롤의 기본 비활성 상태; 단일 필드를 사용하여 이 설정을 덮어쓸 수 있습니다.',
        'form-props.properties.read-only.description':
          '컨트롤의 경우, 기본적으로 읽기 전용 상태입니다. 이 상태에서는 폼의 값을 관리할 수 없습니다.',
      },
    },
    input: {
      api: {
        'textarea-props.properties.on-height-change.description':
          'autoSize의 첫 측정과 크기 변경 시 높이와 행 높이(픽셀), 표시되는 행 수를 전달합니다.',
        'textarea-props.properties.auto-size.description':
          '내용에 따라 높이를 조절합니다. 생략하면 수동으로 크기를 조절할 수 있습니다.',
        'textarea-props.properties.min-rows.description':
          '자동 조절 시 최소 표시 행 수입니다. 기본값은 rows 또는 1입니다.',
        'textarea-props.properties.max-rows.description':
          '자동 조절 시 스크롤을 시작하기 전 최대 표시 행 수입니다. 기본값은 제한 없음입니다.',
        'input-stepper-repeat-options.properties.delay.description':
          '버튼을 누른 상태에서, 이전의 지연 시간을 반복적으로 증가시키는 과정을 시작합니다. 단위는 마이크로초입니다.',
        'input-stepper-repeat-options.properties.interval.description':
          '반복적인 스텝의 간격, 단위는 밀리초, 최소값은 16입니다.',
        'input-props.properties.size.description': '입력란의 시각적 크기입니다.',
        'input-props.properties.root-class-name.description':
          '입력란의 외부 프레임에 표시되는 서비스 클래스명입니다; className은 원본 입력란의 스타일을 설정합니다.',
        'input-props.properties.prefix.description':
          '텍스트 입력 컨트롤 앞에 위치하는 장식적인 텍스트, 단위 또는 아이콘들입니다.',
        'input-props.properties.suffix.description':
          '텍스트 입력 컨트롤 뒤에 나타나는 장식적인 글자, 단위 또는 아이콘들입니다.',
        'input-props.properties.clearable.description':
          '입력란에 값이 있을 경우, 청소 기능이 표시됩니다.',
        'input-props.properties.steppers.description':
          '"type="number"" 형태의 주제화된 슬라이더 버튼은 기본적인 min, max, step 규칙을 따릅니다. 다른 형태나 step="any"인 경우는 무시됩니다. 버튼의 기본 너비는 24px이며, 외부 속성 --input-stepper-width를 통해 조절할 수 있습니다.',
        'input-props.properties.stepper-repeat.description':
          '수치 변경 버튼의 길게 누르기 동작을 반복합니다. false로 설정하면 반복 동작이 비활성화되며, 객체별로 시작 지연 시간과 반복 간격을 조절할 수 있습니다.',
        'input-props.properties.stepper-reverse.description':
          '수치 기호의 방향을 반전시키는 조작 방법: 위쪽으로 누르면 감소하고, 아래쪽으로 누르면 증가합니다. 버튼을 길게 누르거나 키보드의 위쪽/아래쪽 키를 사용할 때도 같은 방향으로 작동합니다.',
        'input-props.properties.invalid.description':
          'true일 때는 유효하지 않은 스타일을 적용하며 aria-invalid 속성을 설정합니다.',
        'input-password-props.properties.prefix.description':
          '텍스트 입력 컨트롤 앞에 위치하는 장식적인 텍스트, 단위 또는 아이콘들입니다.',
        'input-password-props.properties.size.description': '입력란의 시각적 크기입니다.',
        'input-password-props.properties.root-class-name.description':
          '입력란의 외부 프레임에 표시되는 서비스 클래스명입니다; className은 원본 입력란의 스타일을 설정합니다.',
        'input-password-props.properties.suffix.description':
          '텍스트 입력 컨트롤 뒤에 나타나는 장식적인 글자, 단위 또는 아이콘들입니다.',
        'input-password-props.properties.clearable.description':
          '입력란에 값이 있을 경우, 청소 기능이 표시됩니다.',
        'input-password-props.properties.invalid.description':
          'true일 때는 유효하지 않은 스타일을 적용하며 aria-invalid 속성을 설정합니다.',
        'textarea-props.properties.size.description': '텍스트 영역의 시각적 밀도와 최소 높이.',
        'textarea-props.properties.invalid.description':
          'true일 때는 유효하지 않은 스타일을 적용하며 aria-invalid 속성을 설정합니다.',
      },
    },
    layout: {
      api: {
        'layout-sidebar-display-state.description':
          '구체적으로 말하자면, 아이콘 레일과 완전히 숨겨진 사이드바의 상태입니다.',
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
        'layout-sidebar-state.properties.state.description': '현재 분석된 후의 표시 상태입니다.',
        'layout-sidebar-state.properties.set-state.description':
          '표시 상태를 변경하려는 요청입니다.',
        'layout-sidebar-state.properties.collapsed.description':
          '사이드바가 접혀 있는 상태인지 여부입니다.',
        'layout-sidebar-trigger-props.properties.action.description':
          'Sidebar 또는 외부 SidebarProvider와 공유되는 기능들입니다.',
        'layout-sidebar-trigger-props.properties.render.description':
          '사용자 정의 트리거는 제공된 속성과 참조를 전달해야 합니다.',
        'layout-sidebar-resize-snap.description':
          '넓은 화면에서 선택할 수 있는 아이콘 탭 및 숨겨진 끌어당김 임계값.',
        'layout-sidebar-resize-snap.properties.collapse-at.description':
          '원래 드래그할 수 있는 너비가 이 값에 도달하거나 그 이하일 경우, 아이콘 탭으로 자동으로 맞춰집니다.',
        'layout-sidebar-resize-snap.properties.hide-at.description':
          '선택적인 숨기기 임계값입니다. 원래 드래그된 너비가 이 값에 도달하거나 그 이하일 경우 숨길 수 있습니다. 이 값은 collapseAt보다 낮아야 합니다.',
        'layout-sidebar-resize-snap.properties.hysteresis.description':
          '끝에 달기 전에 추가로 밀어내야 할 거리가 있습니다.',
        'layout-sidebar-resize-result.description':
          '최종적으로 확장된 요청은 사용자가 선호하는 설정을 저장하는 데 사용될 수 있습니다.',
        'layout-sidebar-resize-result.properties.width.description':
          '기억된 확장된 너비는 픽셀 단위로 표시되며, 레일/숨겨진 너비와는 별개로 측정됩니다.',
        'layout-sidebar-resize-result.properties.state.description':
          '최종적으로 요청된 정보의 표시 상태입니다.',
        'layout-sidebar-resize-result.properties.cancelled.description':
          '포인터 드래그가 취소되었는지 확인하고, 시작 상태와 너비를 복원합니다.',
        'layout-surface.description': 'Surface 렌더링은 모든 배경과 재질을 포함합니다.',
        'layout-surface.properties.tone.description': '의미적 표면 색상.',
        'layout-surface.properties.material.description':
          '표면 스타일은 색상과 배경과는 독립적으로 결정됩니다.',
        'layout-surface.properties.background.description':
          '재질 아래에 선택할 수 있는 장식 배경입니다. 이미지는 중복되지 않습니다.',
        'layout-surface.properties.elevation.description': '기존의 주제 적응 레벨.',
        'layout-surface.properties.radius.description': '현재에는 둥근 모양의 토큰이 있습니다.',
        'layout-surface.properties.border.description':
          '의미적 테두. glass는 기본적으로 subtle로 설정되며, 다른 재료는 기본적으로 none으로 설정됩니다.',
        'layout-props.properties.class-name.description':
          '레이아웃 컨테이너에 적용되는 사용자 정의 클래스입니다.',
        'layout-props.properties.min-height.description': '레이아웃 컨테이너의 최소 높이입니다.',
        'layout-props.properties.surface.description':
          '이 영역의 배경 및 테두리 등의 표면 속성을 설정합니다.',
        'layout-props.properties.children.description':
          '문서의 순서에 따라 렌더링되는 구조 영역입니다.',
        'layout-props.properties.direction.description': '직접적인 하위 영역의 배열 방향입니다.',
        'layout-header-props.properties.class-name.description':
          '제목 영역에 적용되는 사용자 정의 클래스입니다.',
        'layout-header-props.properties.height.description':
          '페이지 헤더의 높이는 CSS 길이 또는 픽셀 수로 지정할 수 있습니다.',
        'layout-header-props.properties.position.description':
          '페이지 헤더가 문서 또는 시점과 비교하여 위치하는 방식.',
        'layout-header-props.properties.top.description':
          'positioned 헤더에 대한 최대 오프셋입니다.',
        'layout-header-props.properties.gap.description':
          '조합된 상표, 내용, 그리고 조작 사이의 간격.',
        'layout-header-props.properties.padding-inline.description':
          '조합된 제목 영역의 논리적 내부 여백.',
        'layout-header-props.properties.content-align.description':
          '선택 가능한 콘텐츠 슬롯이 사용 가능한 공간 내에서 어떻게 수평으로 배치되는지에 대한 설명입니다.',
        'layout-header-props.properties.logo.description':
          '페이지 헤드 시작 위치에 있는 브랜드 관련 내용입니다.',
        'layout-header-props.properties.actions.description': '페이지 상단의 작업 영역입니다.',
        'layout-header-props.properties.surface.description':
          '이 영역의 배경 및 테두리 등의 표면 속성을 설정합니다.',
        'layout-lane-props.properties.class-name.description':
          'Lane 경계에 적용되는 사용자 정의 클래스입니다.',
        'layout-lane-props.properties.width.description':
          '레인의 너비는 내부에 포함된 내용의 너비와는 별개로 결정됩니다.',
        'layout-lane-props.properties.max-width.description':
          '레인의 너비에 대한 선택 가능한 최대값입니다.',
        'layout-lane-props.properties.min-height.description':
          'Lane에서 선택할 수 있는 최소 블록 크기입니다.',
        'layout-lane-props.properties.inset.description':
          '레인 경계와 일반적인 문서 흐름의 하위 내용 사이의 간단한 간격입니다.',
        'layout-lane-props.properties.inset-inline.description':
          '논리 행 내부의 간격은 inset로 처리됩니다.',
        'layout-lane-props.properties.inset-block.description':
          '논리 블록 간격, 블록 축에서 인서트 효과를 적용합니다.',
        'layout-lane-props.properties.surface.description':
          '이 영역의 배경 및 테두리 등의 표면 속성을 설정합니다.',
        'layout-lane-props.properties.children.description':
          '이 공간 구역 내의 구조 자세 내용입니다.',
        'layout-lane-props.properties.direction.description': 'Lane 자식 컨텐츠의 배열 방향입니다.',
        'layout-sidebar-props.properties.width.description':
          '확장된 너비. 기본값은 3개의 sizing-80 토큰(240px)입니다.',
        'layout-sidebar-props.properties.collapsed-width.description':
          '좁은 칸의 너비입니다. 모서리나 외부 트리거와 함께 사용할 경우, 숫자 0을 사용하여 이 영역을 숨길 수 있습니다.',
        'layout-sidebar-props.properties.collapsible.description':
          '내장된 사이드바 접이 컨트롤을 활성화합니다.',
        'layout-sidebar-props.properties.header.description':
          '사이드바 바닥글 위쪽에 표시되는 콘텐츠입니다. 이 콘텐츠는 해당 상태로부터 선택적으로 파생된 것입니다.',
        'layout-sidebar-props.properties.footer.description':
          '사이드바 하단에 표시되는 콘텐츠는, 선택적으로 해당 상태로부터 파생된 것입니다.',
        'layout-sidebar-props.properties.trigger.description':
          '생략할 경우 기본 버튼이 표시되며, null 값일 경우 버튼이 숨겨집니다. 사용자 정의 트리거는 SidebarTrigger를 사용합니다.',
        'layout-sidebar-props.properties.trigger-placement.description':
          '접이 가능한 컨트롤을 하단이나 외부 가장자리에 배치하세요.',
        'layout-sidebar-props.properties.collapse-below.description':
          '시야의 너비, 단위는 px입니다. 범위에 들어갈 때는 접혀 있고, 범위를 벗어날 때는 이전 상태로 돌아옵니다.',
        'layout-sidebar-props.properties.resizable.description':
          '포인터를 사용하여 키보드로 확장된 사이드바의 너비를 조절할 수 있습니다.',
        'layout-sidebar-props.properties.min-width.description':
          '표시되는 폭의 최소값, 단위는 px입니다. 아이콘 탭이나 숨겨진 상태에서는 제한되지 않습니다.',
        'layout-sidebar-props.properties.max-width.description':
          '최대 확장된 너비, px 단위로 표시됩니다.',
        'layout-sidebar-props.properties.on-width-change.description':
          '너비 조정이 이루어지는 기간 동안 호출됩니다.',
        'layout-sidebar-props.properties.resize-snap.description':
          '선택적 참여 방식의 철도/숨겨진 스냅 점수제도. 확장된 최소/최대 범위는 여전히 확장된 너비에만 적용됩니다.',
        'layout-sidebar-props.properties.on-resize-end.description':
          '포인터를 해제하거나 취소할 때, 또는 키보드 조작이 끝날 때 호출됩니다.',
        'layout-sidebar-props.properties.mode.description':
          '내용물을 선택하거나, 내용을 덮거나, 또는 컨텐츠 내부에 부동된 사이드바 레이아웃을 선택할 수 있습니다.',
        'layout-sidebar-props.properties.offset.description':
          '부동 모드에서 컨테이너 영역의 가장자리와의 거리입니다.',
        'layout-sidebar-props.properties.side.description':
          '로지컬 엣지는 사이드바를 배치하는 데 사용됩니다.',
        'layout-sidebar-props.properties.surface.description':
          '이 영역의 배경 및 테두리 등의 표면 속성을 설정합니다.',
        'layout-sidebar-props.properties.state.description': '제어된 표시 상태.',
        'layout-sidebar-props.properties.default-state.description': '초기 비제어 표시 상태입니다.',
        'layout-sidebar-props.properties.on-state-change.description':
          '독립적인 사이드바의 상태 변경 시 호출됩니다. 공유 범위 내의 상태 제어는 SidebarProvider에 위치해야 합니다.',
        'layout-sidebar-props.properties.children.description':
          '쪽에 표시되는 내용 또는 현재 상태를 나타내는 렌더링 함수입니다.',
        'layout-content-props.properties.class-name.description':
          '주 내용 영역에 적용되는 사용자 정의 클래스입니다.',
        'layout-content-props.properties.padding.description':
          '간격 크기에서 선택된 내용의 내부 여백입니다.',
        'layout-content-props.properties.scrollable.description':
          '콘텐츠 영역이 독립적으로 스크롤될 수 있도록 허용됩니다.',
        'layout-content-props.properties.surface.description':
          '이 영역의 배경 및 테두리 등의 표면 속성을 설정합니다.',
        'layout-content-props.properties.as.description':
          '페이지의 주요 영역 또는 인크스트레이션 콘텐츠 영역에서 사용되는 세마틴 요소들입니다.',
        'layout-footer-props.properties.class-name.description':
          '애플리케이션을 하단 영역의 사용자 정의 클래스에 적용합니다.',
        'layout-footer-props.properties.surface.description':
          '이 영역의 배경 및 테두리 등의 표면 속성을 설정합니다.',
        'layout-floating-props.properties.placement.description':
          '최근에 업데이트된 콘텐츠 또는 레이아웃 내의 논리적 구석부분.',
        'layout-floating-props.properties.offset.description':
          '두 가장자리와의 거리입니다. 기본값은 spacing-24입니다.',
      },
    },
    menu: {
      api: {
        'menu-content-props.properties.align-offset.description':
          '화면 안으로 위치를 조정하기 전 교차축 이동 거리입니다. 양수는 오른쪽 또는 아래로 이동합니다(픽셀).',
        'menu-content-props.properties.placement.description':
          '최적의 스테이블 위치; 자동으로 뒤집히거나 이동하여 시야 내에 유지됩니다.',
        'menu-content-props.properties.offset.description':
          '앵점과 댄딕 사이의 거리, 단위는 픽셀입니다.',
        'menu-radio-group-props.properties.value.description': '제어 가능한 메뉴 옵션 값입니다.',
        'menu-radio-group-props.properties.default-value.description':
          '초기 선택된 메뉴 항목의 값입니다.',
        'menu-radio-group-props.properties.on-value-change.description':
          '새로운 메뉴 항목을 선택할 때 그 값을 반환합니다.',
        'menu-props.properties.size.description': '내장된 컨트롤의 크기 사양입니다.',
        'menu-props.properties.open.description': '제어 모드에서의 메뉴 표시 상태입니다.',
        'menu-props.properties.default-open.description': '비제어 모드에서의 초기 표시 상태입니다.',
        'menu-props.properties.on-open-change.description': '메뉴 표시 상태가 변할 때 호출됩니다.',
        'menu-props.properties.disabled.description': '메뉴 열기 기능을 비활성화합니다.',
        'menu-trigger-props.properties.variant.description': '내장된 버튼의 시각적 스타일.',
        'menu-trigger-props.properties.render.description':
          '사용자 정의 트리거는 전달 버튼 속성과 참조가 필요합니다.',
        'menu-item-visual-props.properties.icon.description': '태그 앞의 장식 아이콘입니다.',
        'menu-item-visual-props.properties.shortcut.description':
          '단순히 표시용으로만 사용되며, 단축키와는 연결되지 않습니다.',
        'menu-item-visual-props.properties.danger.description':
          '위험한 작업은 신중하게 수행되어야 합니다.',
        'menu-item-props.properties.on-select.description':
          'event.preventDefault()를 사용하여 선택을 취소합니다.',
        'menu-item-props.properties.close-on-select.description':
          '기본 설정으로는 true를 사용하며, / 또는 단일 선택 항목의 경우 false를 사용합니다.',
        'menu-item-props.properties.text-value.description':
          '콘텐츠가 풍부한 검색 태그입니다. UI는 단축키와 관련된 텍스트를 표시하지 않습니다.',
        'menu-item-props.properties.icon.description': '태그 앞의 장식 아이콘입니다.',
        'menu-item-props.properties.shortcut.description':
          '단순히 표시용으로만 사용되며, 단축키와는 연결되지 않습니다.',
        'menu-item-props.properties.danger.description':
          '위험한 작업은 신중하게 수행되어야 합니다.',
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
        'menu-checkbox-item-props.properties.icon.description': '태그 앞의 장식 아이콘입니다.',
        'menu-checkbox-item-props.properties.shortcut.description':
          '단순히 표시용으로만 사용되며, 단축키와는 연결되지 않습니다.',
        'menu-checkbox-item-props.properties.danger.description':
          '위험한 작업은 신중하게 수행되어야 합니다.',
        'menu-radio-item-props.properties.value.description':
          '단일 선택 그룹 내의 유일한 값입니다.',
        'menu-radio-item-props.properties.on-select.description':
          'event.preventDefault()를 사용하여 선택을 취소합니다.',
        'menu-radio-item-props.properties.close-on-select.description':
          '기본 설정으로는 true를 사용하며, / 또는 단일 선택 항목의 경우 false를 사용합니다.',
        'menu-radio-item-props.properties.text-value.description':
          '콘텐츠가 풍부한 검색 태그입니다. UI는 단축키와 관련된 텍스트를 표시하지 않습니다.',
        'menu-radio-item-props.properties.icon.description': '태그 앞의 장식 아이콘입니다.',
        'menu-radio-item-props.properties.shortcut.description':
          '단순히 표시용으로만 사용되며, 단축키와는 연결되지 않습니다.',
        'menu-radio-item-props.properties.danger.description':
          '위험한 작업은 신중하게 수행되어야 합니다.',
        'menu-submenu-trigger-props.properties.icon.description': '태그 앞의 장식 아이콘입니다.',
        'menu-submenu-trigger-props.properties.render.description':
          '사용자 정의 트리거는 전달 버튼 속성과 참조가 필요합니다.',
        'menu-group-props.properties.label.description': '보이는 메뉴 그룹 태그입니다.',
        'menu-submenu-props.properties.open.description': '제어 모드에서의 메뉴 표시 상태입니다.',
        'menu-submenu-props.properties.default-open.description':
          '비제어 모드에서의 초기 표시 상태입니다.',
        'menu-submenu-props.properties.on-open-change.description':
          '메뉴 표시 상태가 변할 때 호출됩니다.',
        'menu-submenu-props.properties.disabled.description': '메뉴 열기 기능을 비활성화합니다.',
      },
    },
    menubar: {
      api: {
        'menubar-content-props.properties.align-offset.description':
          '화면 안으로 위치를 조정하기 전 교차축 이동 거리입니다. 양수는 오른쪽 또는 아래로 이동합니다(픽셀).',
        'menubar-props.properties.size.description': '내장된 컨트롤의 크기 사양입니다.',
        'menubar-props.properties.value.description':
          '열린 상위 메뉴 값; null은 모든 메뉴를 닫습니다.',
        'menubar-props.properties.default-value.description':
          '초기화될 최상위 메뉴; null 값은 모든 메뉴가 닫혀 있음을 나타냅니다.',
        'menubar-props.properties.on-value-change.description':
          '새로 열린 메뉴들을 보고하는 보고서입니다. 모든 메뉴를 닫았을 경우 null을 반환합니다.',
        'menubar-content-props.properties.placement.description':
          '최적의 스테이블 위치; 자동으로 뒤집히거나 이동하여 시야 내에 유지됩니다.',
        'menubar-content-props.properties.offset.description':
          '앵점과 댄딕 사이의 거리, 단위는 픽셀입니다.',
        'menubar-menu-props.properties.value.description':
          '메뉴 표시줄에서 해당 최상위 메뉴를 표시합니다.',
        'menubar-menu-props.properties.disabled.description': '메뉴 열기 기능을 비활성화합니다.',
        'menubar-trigger-props.properties.render.description':
          '사용자 정의 트리거는 전달 버튼 속성과 참조가 필요합니다.',
      },
    },
    'navigation-menu': {
      api: {
        'navigation-menu-props.properties.variant.description': '테마 계약의 메뉴 스타일입니다.',
        'navigation-menu-props.properties.submenu.description':
          '중첩된 내비게이션 콘텐츠의 표현 방식.',
        'navigation-menu-props.properties.orientation.description':
          '방향키를 사용하여 방향을 조절합니다.',
        'navigation-menu-props.properties.value.description': '제어되는 활성화 항목 값입니다.',
        'navigation-menu-props.properties.default-value.description':
          '비제어 모드에서 처음으로 활성화된 항목의 값입니다.',
        'navigation-menu-props.properties.on-value-change.description':
          '링크가 활성화될 때 호출됩니다.',
        'navigation-menu-root-props.properties.variant.description':
          '테마 계약의 메뉴 스타일입니다.',
        'navigation-menu-root-props.properties.submenu.description':
          '중첩된 내비게이션 콘텐츠의 표현 방식.',
        'navigation-menu-root-props.properties.orientation.description':
          '방향키를 사용하여 방향을 조절합니다.',
        'navigation-menu-root-props.properties.value.description': '제어되는 활성화 항목 값입니다.',
        'navigation-menu-root-props.properties.default-value.description':
          '비제어 모드에서 처음으로 활성화된 항목의 값입니다.',
        'navigation-menu-root-props.properties.on-value-change.description':
          '링크가 활성화될 때 호출됩니다.',
        'navigation-menu-item-props.properties.icon.description':
          '이 항목의 Link 또는 Trigger에서 공용되는 장식 아이콘입니다.',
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
        'navigation-menu-link-props.properties.children.description':
          '링크 태그 또는 사용자 정의 링크 내용입니다.',
        'navigation-menu-link-props.properties.render.description':
          '사용자 정의 링크를 렌더링할 때, 제공된 모든 속성과 ref를 전달합니다.',
        'navigation-menu-trigger-props.properties.children.description':
          '서브메뉴의 표시 여부를 알려주는 라벨입니다.',
        'navigation-menu-trigger-props.properties.indicator.description':
          '개발 표시를 표시할지 여부입니다.',
        'navigation-menu-trigger-props.properties.render.description':
          '사용자 정의 버튼을 렌더링할 때, 제공된 모든 속성과 ref를 전달합니다.',
        'navigation-menu-content-props.properties.arrow.description':
          '팝오버 서브메뉴에서는, 트리거를 가리키는 장식용 화살표가 표시됩니다. 인라인 서브메뉴의 경우에는 이 장식용 화살표가 무시됩니다.',
      },
    },
    pagination: {
      api: {
        'pagination-labels.properties.navigation.description':
          '페이지 번호로 구분된 내비게ーション 영역의 접근성 있는 이름입니다.',
        'pagination-labels.properties.previous.description': '현재 페이지 번호, 1부터 시작합니다.',
        'pagination-labels.properties.next.description': '현재 페이지당 항목 수입니다.',
        'pagination-labels.properties.page.description':
          '숫자 페이지 번호 버튼에 대한 접근성 표시를 생성합니다.',
        'pagination-labels.properties.jump-backward.description':
          '앞으로 이동하여 일련의 페이지들을 건너뛰는 기능의 태그입니다.',
        'pagination-labels.properties.jump-forward.description':
          '일련의 페이지들을 뒤로 건너뛰는 기능의 태그입니다.',
        'pagination-labels.properties.page-size.description':
          '각 페이지에 표시할 항목 수 선택기의 레이블입니다.',
        'pagination-labels.properties.items-per-page.description':
          '페이지당 항목 수 옵션을 포맷합니다.',
        'pagination-labels.properties.jump-to.description': '페이지 번호 입력란의 레이블입니다.',
        'pagination-labels.properties.page-unit.description': '페이지 번호 옆에 표시된 단위입니다.',
        'pagination-labels.properties.selected.description':
          '선택된 수의 접미사 문구는 selectedCount가 0보다 큰 경우에만 총 수에 추가됩니다.',
        'pagination-labels.properties.total.description':
          '포맷된 총 개수와 현재 표시 범위, 첫 번째 및 마지막 항목을 포함합니다.',
        'pagination-props.properties.size.description':
          '페이지 번호, 한 페이지에 표시할 항목의 수, 그리고 빠르게 이동할 수 있는 크기를 선택합니다.',
        'pagination-props.properties.align.description': '가능한 너비 내에서의 정렬 방식입니다.',
        'pagination-props.properties.show-all.description':
          '동시에 총 개수, 페이지당 개수, 빠른 이동 기능을 활성화합니다. 각각의 기능은 별도로 켜거나 끌 수 있습니다.',
        'pagination-props.properties.selected-count.description':
          '페이지 간에 선택된 항목의 수는 총 수에 추가됩니다. 만약 이 값이 전달되지 않거나 0이면 숨겨질 것입니다.',
        'pagination-props.properties.show-total.description':
          '총 수 또는 현재 범위에 대한 요약 정보를 표시합니다.',
        'pagination-props.properties.show-size-changer.description':
          '각 페이지에 표시될 항목 수 선택기입니다.',
        'pagination-props.properties.show-quick-jumper.description':
          '지정된 페이지 번호를 나타내는 이동 입력란을 표시합니다.',
        'pagination-props.properties.page-size-options.description':
          '양의 정수 옵션은 항상 현재 페이지당 수를 포함합니다.',
        'pagination-props.properties.previous-label.description':
          '이전 페이지 버튼의 가시적인 내용입니다.',
        'pagination-props.properties.next-label.description':
          '다음 페이지 버튼의 가시적인 내용입니다.',
        'pagination-props.properties.labels.description':
          '보시다시피, 문구와 접근성 관련 명칭은 기본적으로 영어로 되어 있습니다.',
        'pagination-props.properties.on-change.description':
          '동시에, 요청된 보고서의 페이지 번호와 각 페이지에 포함된 항목의 수도 함께 보고해야 합니다.',
        'pagination-props.properties.disabled.description': '사용 후에는 상호작용이 금지됩니다.',
        'pagination-props.properties.page.description':
          '제어 가능한 페이지 번호, 1부터 시작합니다.',
        'pagination-props.properties.total.description': '모든 페이지의 항목 총수입니다.',
        'pagination-props.properties.default-page.description':
          '초기 페이지 번호는 1부터 시작됩니다.',
        'pagination-props.properties.page-size.description': '제어 가능한 페이지당 항목 수.',
        'pagination-props.properties.default-page-size.description': '초기 페이지당 항목 수입니다.',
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
        'popover-trigger-props.properties.variant.description':
          '사용자 정의 렌더링 시 Virgo 버튼의 스타일이 제공되지 않았습니다.',
        'popover-trigger-props.properties.size.description':
          '사용자 정의 렌더링 시 Virgo 버튼의 크기는 제공되지 않았습니다.',
        'popover-trigger-props.properties.render.description':
          '원본 속성과 ref를 전달할 수 있는 버튼을 제공합니다.',
        'popover-content-props.properties.arrow.description':
          '터치 리터럴을 가리키는 데코레이팅 화살표가 표시됩니다.',
        'popover-content-props.properties.placement.description':
          '논리적 시작/종료의 정렬은 트리거의 텍스트 방향을 따릅니다.',
        'popover-content-props.properties.offset.description':
          '트리거와 패널 사이의 간격, 단위는 픽셀입니다.',
      },
    },
    progress: {
      api: {
        'progress-props.properties.value.description': '현재 완료된 작업량입니다.',
        'progress-props.properties.max.description': '완전한 궤도 표시의 총량입니다.',
        'progress-props.properties.size.description': '궤도의 두께.',
        'progress-props.properties.intent.description': '의미 표시기 색상입니다.',
        'progress-props.properties.label.description':
          '궤도 상단에 있는 선택 가능한 가시성 태그입니다.',
        'progress-props.properties.show-value.description':
          '궤도 위쪽에 정규화된 백분율이 표시됩니다.',
      },
    },
    radio: {
      api: {
        'radio-props.properties.children.description':
          '단일 선택 컨트롤 옆에 있는 선택 가능한 태그입니다.',
        'radio-props.properties.class-name.description':
          'Radio 루트 태그에 적용되는 사용자 정의 클래스입니다.',
        'radio-group-props.properties.class-name.description':
          'RadioGroup 루트 노드에 적용되는 사용자 정의 클래스입니다.',
        'radio-group-props.properties.default-value.description':
          '비제어 모드에서의 초기 선택값입니다.',
        'radio-group-props.properties.children.description': '공유 그룹에서 선택된 값의 단일 옵션.',
        'radio-group-props.properties.value.description': '제어되는 선택값.',
        'radio-group-props.properties.disabled.description':
          '그룹 내의 모든 단일 선택 컨트롤을 비활성화합니다.',
        'radio-group-props.properties.name.description':
          '그룹에 전달되는 라디오 입력의 공유된 원본 이름입니다.',
        'radio-group-props.properties.on-value-change.description':
          '선택된 값이 변할 때 호출됩니다.',
        'radio-group-props.properties.orientation.description': '그룹의 레이아웃 방향입니다.',
      },
    },
    result: {
      api: {
        'result-props.properties.status.description': '결과 또는 비정상적인 상태.',
        'result-props.properties.icon.description': '기본 상태 아이콘의 장식 패턴을 변경합니다.',
        'result-props.properties.title.description':
          '결과 제목, 결과 영역에 명칭을 부여하기 위한 용도입니다.',
        'result-props.properties.description.description': '보조 설명 및 복구 지침.',
        'result-props.properties.heading-level.description': '문서 레벨에 맞는 제목의 레벨입니다.',
        'result-props.properties.primary-action.description':
          '주요한 복구 또는 계속 진행하는 작업들입니다.',
        'result-props.properties.secondary-action.description':
          '선택적인 보조 탐색 또는 복구 작업입니다.',
        'result-props.properties.extra.description':
          '아래에 있는 추가적인 업무 내용들을 조작해 주세요.',
        'result-title-props.properties.as.description': '조합된 제목에서 사용된 제목 요소들입니다.',
      },
    },
    'segmented-control': {
      api: {
        'segmented-control-props.properties.variant.description':
          '파티션 컨트롤의 시각적 스타일입니다.',
        'segmented-control-props.properties.size.description': '파티션된 컨트롤의 시각적 밀도.',
        'segmented-control-props.properties.motion.description':
          '디바이더의 전환 스타일을 선택합니다.',
        'segmented-control-props.properties.class-name.description':
          '세분화된 컨트롤의 루트 노드에 적용되는 사용자 정의 클래스입니다.',
        'segmented-control-props.properties.default-value.description':
          '비제어 모드에서의 초기 선택값입니다.',
        'segmented-control-props.properties.children.description':
          '공유 그룹에서 선택된 값의 단일 옵션.',
        'segmented-control-props.properties.value.description': '제어되는 선택값.',
        'segmented-control-props.properties.disabled.description':
          '그룹 내의 모든 단일 선택 컨트롤을 비활성화합니다.',
        'segmented-control-props.properties.name.description':
          '그룹에 전달되는 라디오 입력의 공유된 원본 이름입니다.',
        'segmented-control-props.properties.on-value-change.description':
          '선택된 값이 변할 때 호출됩니다.',
        'segmented-control-item-props.properties.value.description':
          '이 구분된 값에 대한 설명입니다.',
        'segmented-control-item-props.properties.children.description':
          '단편적인 가시성의 태그 또는 콘텐츠.',
        'segmented-control-item-props.properties.icon.description':
          '파티션 태그 앞에 표시되는 선택적 장식 아이콘입니다.',
        'segmented-control-item-props.properties.tooltip.description':
          '마우스 오버 또는 키보드 포커스 시 팝업 메시지 표시; false인 경우 메시지 표시하지 않음.',
        'segmented-control-item-props.properties.class-name.description':
          '세분화된 루트 노드에 적용되는 사용자 정의 클래스입니다.',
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
        'select-content-props.properties.scroll-arrows.description':
          '목록이 표시 영역보다 길 때 화살표를 표시합니다. 마우스를 올리면 목록이 스크롤됩니다.',
        'select-content-props.properties.align-item-with-trigger.description':
          '화살표 키로 열면 현재 선택된 항목에 초점을 맞춥니다. 위아래로 열 때 공간이 충분하면 트리거와 중심을 맞춥니다.',
        'select-group-props.properties.label.description':
          '표시되는 그룹 제목입니다. 기본적으로 접근 가능한 이름으로 사용됩니다.',
        'select-props.properties.children.description': '이 선택지에 속하는 트리거와 옵션들.',
        'select-props.properties.size.description': '트리거와 항목의 크기 및 간격을 설정합니다.',
        'select-props.properties.invalid.description': '마크 선택 값이 유효하지 않습니다.',
        'select-props.properties.class-name.description':
          '선택기의 루트 컨테이너에 적용되는 컴포넌트의 이름입니다.',
        'select-props.properties.default-value.description': '비제어 모드에서의 초기 선택값입니다.',
        'select-props.properties.id.description': '인터랙티브 트리거에 적용되는 식별자입니다.',
        'select-props.properties.value.description': '옵션과 일치하는 제어값입니다.',
        'select-props.properties.disabled.description': '사용 후에는 상호작용이 금지됩니다.',
        'select-props.properties.name.description':
          '서식 필드명. 동일한 필드명으로 여러 값을 제출할 수 있습니다.',
        'select-props.properties.read-only.description':
          '집중 기능을 유지하면서, 목록을 열거나 선택을 변경하는 것을 방지합니다.',
        'select-props.properties.open.description': '제어 가능한 표시 상태.',
        'select-props.properties.default-open.description':
          'open이 전송되지 않을 경우의 초기 표시 상태입니다.',
        'select-props.properties.on-open-change.description':
          '컴포넌트가 열리거나 닫히는 경우에 호출됩니다.',
        'select-props.properties.on-value-change.description':
          '새로운 옵션을 선택했을 때, 그 값을 반환합니다.',
        'select-multiple-props.properties.children.description':
          '이 선택지에 속하는 트리거와 옵션들.',
        'select-multiple-props.properties.size.description': '내장된 컨트롤의 크기 사양입니다.',
        'select-multiple-props.properties.invalid.description': '마크 선택 값이 유효하지 않습니다.',
        'select-multiple-props.properties.class-name.description':
          '선택기의 루트 컨테이너에 적용되는 컴포넌트의 이름입니다.',
        'select-multiple-props.properties.default-value.description': '초기 선택된 값입니다.',
        'select-multiple-props.properties.id.description':
          '인터랙티브 트리거에 적용되는 식별자입니다.',
        'select-multiple-props.properties.value.description':
          '제어된 선택 값: 빈 배열은 선택된 것이 없음을 나타냅니다.',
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
        'select-multiple-props.properties.on-value-change.description':
          '옵션을 선택하거나 선택된 값을 제거하면 이 함수가 호출됩니다.',
        'select-trigger-props.properties.children.description':
          '선택된 태그를 대체하는 사용자 정의 내용입니다.',
        'select-trigger-props.properties.placeholder.description':
          '선택된 항목이 없을 경우 표시되는 내용입니다.',
        'select-trigger-props.properties.render-value.description':
          '사용자가 선택한 값이 표시되며, 옵션의 이름과 키보드 동작은 그대로 유지됩니다.',
        'select-trigger-props.properties.indicator.description':
          '사용자 정의 장식 표시기; null은 표시기를 숨깁니다.',
        'select-trigger-props.properties.aria-invalid.description':
          '입력된 값이 애플리케이션에서 요구하는 형식과 일치하지 않는다는 것을 나타냅니다.',
        'select-content-props.properties.children.description': '부유층에 표시된 옵션 목록입니다.',
        'select-content-props.properties.offset.description': '트리거와 부메운층 사이의 픽셀 간격.',
        'select-content-props.properties.placement.description':
          '가장 적합한 위치 배치: 뷰포트의 경계에서의 뒤집기 및 이동.',
        'select-option-props.properties.children.description': '이 옵션의 보이는 탭입니다.',
        'select-option-props.properties.intent.description':
          '선택된 값과 제거할 수 있는 선택된 태그의 의미적 색상; 드롭다운 옵션은 중성 스타일을 유지합니다.',
        'select-option-props.properties.value.description': '이 옵션의 유일한 식별자입니다.',
        'select-option-props.properties.disabled.description':
          '이 항목을 선택하는 것은 금지됩니다. 키보드로 이동할 때 이 항목은 건너뛸 수 있습니다.',
      },
    },
    separator: {
      api: {
        'separator-props.properties.orientation.description': '레이아웃과 의미적 방향.',
        'separator-props.properties.decorative.description':
          '분리 기호의 의미를 제거하고, 시각적인 분리선만 남겨두도록 합니다.',
        'separator-props.properties.children.description':
          '수평 분할선의 선택 가능한 비교적 태그입니다.',
        'separator-props.properties.label-align.description':
          '수평 분할선상의 태그 위치; 시작/종료는 텍스트의 방향에 따라 결정됩니다.',
      },
    },
    skeleton: {
      api: {
        'skeleton-props.properties.variant.description': '위치 표시 형태.',
        'skeleton-props.properties.animated.description':
          '토큰 기반의 로드 밤 기능을 활성화합니다.',
      },
    },
    slider: {
      api: {
        'slider-props.properties.size.description': '시각적 밀도.',
        'slider-props.properties.value.description':
          '제어 가능한 수치이며, min/max/step 조건을 준수합니다.',
        'slider-props.properties.default-value.description':
          '초기 값으로, 기본적으로 최소값과 최대값의 중간값을 사용합니다.',
        'slider-props.properties.on-value-change.description':
          '원시 포인터 또는 키보드 조작으로 인해 값이 변경될 때 호출됩니다.',
        'slider-range-props.properties.size.description': '시각적 밀도.',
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
    spinner: {
      api: {
        'spinner-props.properties.size.description': '스파이너의 크기.',
        'spinner-props.properties.intent.description':
          '색상의 출처입니다. `current`는 주변 텍스트의 색상을 계승합니다.',
      },
    },
    statistic: {
      api: {
        'statistic-animation-options.properties.from.description':
          '최초의 디지털 애니메이션의 초기 값입니다.',
        'statistic-animation-options.properties.duration.description':
          '최초 애니메이션의 길이는 밀리초 단위로 표시되며, 기본값은 560밀리초입니다.',
        'statistic-animation-options.properties.update-duration.description':
          '후속 값 변화의 애니메이션 지속 시간은 밀리초 단위이며, 기본적으로 360밀리초의 애니메이션 토큰이 사용됩니다.',
        'statistic-props.properties.label.description': '지표의 접근 가능한 태그.',
        'statistic-props.properties.value.description': '표시되는 지표 값에는 0도 함께 표시됩니다.',
        'statistic-props.properties.animation.description':
          '제한된 값에 대해 애니메이션을 활성화하고, 감속된 애니메이션 효과를 사용하며, 동적 효과를 줄이는 설정을 준수합니다.',
        'statistic-props.properties.formatter.description':
          '숫자와 애니메이션 중간 값을 포맷합니다. value는 숫자를 전달하며, 단위는 suffix를 통해 제공됩니다.',
        'statistic-props.properties.prefix.description': '숫자 앞의 내용, 예를 들어 통화 기호 등.',
        'statistic-props.properties.suffix.description':
          '숫자 뒤에 오는 내용, 예를 들어 단위와 같은 것들입니다.',
        'statistic-props.properties.trend.description':
          '변화 내용은 보통 Statistic.Trend 조합을 사용합니다.',
        'statistic-props.properties.description.description': '지표에 대한 보조 설명입니다.',
        'statistic-props.properties.loading.description':
          'Skeleton을 사용하여 값을 대체하고, aria-busy 상태를 제공합니다.',
        'statistic-value-props.properties.value.description':
          '조합된 슬롯의 값입니다. 명시적인 children을 우선시합니다.',
        'statistic-value-props.properties.animation.description':
          '선택적 숫자 애니메이션 기능이 있으며, 이 기능은 Statistic.Root의 동작과 일치합니다.',
        'statistic-value-props.properties.formatter.description':
          '숫자와 애니메이션의 중간 값을 포맷합니다.',
        'statistic-trend-props.properties.direction.description':
          '변화 방향은 의미 있는 색상과 별도로 설정됩니다.',
        'statistic-trend-props.properties.intent.description':
          '변화하는 의미: 긍정적, 부정적 또는 중립적.',
      },
    },
    steps: {
      api: {
        'steps-props.properties.orientation.description': '순서 있는 단계들의 배열 방향.',
        'steps-item-props.properties.status.description': '업무에 의해 제어되는 진행 상태입니다.',
        'steps-trigger-props.description':
          '기본적으로 텍스트 버튼을 사용합니다. 순수한 아이콘 트리거는 반드시 접근성에 맞는 이름을 제공해야 합니다.',
        'steps-trigger-props.properties.children.description':
          '작업을 수행할 수 있는 가시적인 텍스트 태그입니다.  \n버튼의 유일하게 가시적인 내용은 아이콘입니다.',
        'steps-trigger-props.properties.icon-only.description':
          '기본 텍스트 버튼 레이아웃을 유지합니다.  \n오직 작업 아이콘만 포함된 간결한 컨트롤을 표시합니다.',
        'steps-trigger-props.properties.shape.description':
          '텍스트 버튼은 아이콘 버튼과 같은 기하학적 형태를 사용하지 않습니다.  \n기하학적 형태를 가진 아이콘 버튼만 사용됩니다.',
        'steps-trigger-props.properties.leading-icon.description': '태그 앞의 장식 내용입니다.',
        'steps-trigger-props.properties.trailing-icon.description':
          '태그 뒤에 붙는 장식적인 내용입니다.',
        'steps-trigger-props.properties.variant.description': '버튼의 시각적 스타일입니다.',
        'steps-trigger-props.properties.size.description': '버튼의 시각적 크기입니다.',
        'steps-trigger-props.properties.aria-label.description':
          '현재 요소의 접근 가능한 이름입니다.  \n작업에 대한 보기 불가능한 텍스트가 있을 경우, 반드시 접근 가능한 이름을 제공해야 합니다.',
      },
    },
    surface: {
      api: {
        'surface-radius.description':
          '현재 Radius Foundation 키가 존재하며, 이를 통해 UI 사용자에게 간단한 인터페이스를 제공합니다.',
        'surface-background.description':
          '단지 배경을 꾸미는 용도로만 사용됩니다. 의미 있는 이미지 내용은 img 요소를 사용해야 합니다.',
        'surface-background.properties.type.description':
          'CSS 색상, 그라디언트 또는 장식용 이미지를 선택하세요.',
        'surface-props.properties.tone.description': '의미적 표면 색상.',
        'surface-props.properties.material.description':
          '표면 스타일은 색상과 배경과는 독립적으로 결정됩니다.',
        'surface-props.properties.background.description':
          '재질 아래에 선택할 수 있는 장식 배경입니다. 이미지는 중복되지 않습니다.',
        'surface-props.properties.elevation.description': '기존의 주제 적응 레벨.',
        'surface-props.properties.radius.description': '현재에는 둥근 모양의 토큰이 있습니다.',
        'surface-props.properties.border.description':
          '의미적 테두. glass는 기본적으로 subtle로 설정되며, 다른 재료는 기본적으로 none으로 설정됩니다.',
      },
    },
    switch: {
      api: {
        'switch-props.properties.appearance.description':
          '표준 캡슐형 스위치 또는 콘솔 푸시버의 외관입니다.',
        'switch-props.properties.size.description':
          '기본적으로 컴팩트한 비주얼리스칼리어 크기로 설정되어 있습니다.',
        'switch-props.properties.checked-content.description':
          '선택된 상태에서 스위치 내부에 표시되는 장식 내용입니다.',
        'switch-props.properties.unchecked-content.description':
          '선택하지 않을 경우, 스위치 내부에 표시되는 장식 내용입니다.',
        'switch-props.properties.children.description':
          '스위치 컨트롤 옆에 있는 선택 가능한 보이는 태그입니다.',
        'switch-props.properties.class-name.description':
          'Switch 루트 태그에 적용되는 사용자 정의 클래스입니다.',
        'switch-props.properties.on-checked-change.description':
          '선택된 상태가 변할 때 호출됩니다.',
      },
    },
    table: {
      api: {
        'table-props.properties.density.description': '셀의 패딩 값과 헤더/바디 행의 최소 높이.',
        'table-props.properties.border.description':
          '테두리 스타일. separator는 인접한 행들을 구분할 뿐, 외부 경계선을 그리지 않습니다.',
        'table-props.properties.header-dividers.description':
          '목차 사이의 짧은 세로 줄무늬, 기본적으로 표시됩니다.',
        'table-props.properties.resizable.description':
          '모든 열의 포인터 드래그 및 키보드를 사용한 열 너비 조절 기능을 일괄적으로 활성화합니다. 기본 설정은 해제된 상태입니다.',
        'table-props.properties.min-column-width.description':
          '열의 너비를 조정할 때 허용되는 최소 픽셀 너비입니다.',
        'table-props.properties.max-column-width.description':
          '열의 너비를 조정할 때 허용되는 최대 픽셀 너비입니다. 기본적으로 제한되지 않습니다.',
        'table-props.properties.column-widths.description':
          '보기 가능한 열 순서에 따라 제어되는 열의 너비를 입력합니다. 드래그를 취소하더라도 이 설정은 여전히 적용됩니다.',
        'table-props.properties.on-column-widths-change.description':
          '마우스나 키보드를 사용하여 열의 너비를 조절한 후에 이벤트가 발생합니다. 열의 표시 및 순서는 사용자가 관리합니다.',
        'table-props.properties.striped.description':
          '표의 주요 행의 배경을 번갈아 가며 표시합니다.',
        'table-props.properties.hoverable.description': '강조된 포인터가 매핑된 행입니다.',
        'table-props.properties.sticky-header.description':
          '열 제목을 가장 가까운 스크롤 시점 내에 고정합니다.',
        'table-fixed-cell-props.properties.fixed.description':
          '셀을 스크롤 시점의 논리적 시작 측면 또는 끝 측면에 고정합니다.',
        'table-fixed-cell-props.properties.sticky-offset.description':
          '동쪽에 위치하는 고정된 열의 합계 너비, 단위는 픽셀입니다.',
        'table-sort-button-props.properties.sort-mode.description':
          '쌍대어선 삼상 상태, 또는 단대어선이 해당 방향과 비정렬 상태 사이에서 전환됩니다.',
        'table-sort-button-props.properties.direction.description': '제어 가능한 정렬 방향.',
        'table-sort-button-props.properties.default-direction.description':
          '비제어 모드에서의 초기 정렬 방향.',
        'table-sort-button-props.properties.directions.description':
          '정렬 방향의 순서가 마지막에 다시 비정렬된 상태로 돌아옵니다. 오름차순 또는 내림차순으로만 구성될 수 있습니다.',
        'table-sort-button-props.properties.on-direction-change.description':
          '요청 순서에서 다음으로 진행할 방향.',
        'table-header-sort-control.properties.enabled.description':
          '정렬 버튼을 표시합니다. 닫을 때는 화살표 모양을 유지하며, 기본값은 true입니다.',
        'table-header-sort-control.properties.mode.description':
          '파이어폭스 형태와 전환 순서. 기본값은 both입니다.',
        'table-header-sort-control.properties.direction.description':
          '제어된 방향도 제목의 aria-sort 속성에서 반영됩니다.',
        'table-header-sort-control.properties.on-direction-change.description':
          '요청의 정렬 방향이 변경될 때 호출됩니다. 데이터의 정렬은 사용자가 관리합니다.',
        'table-header-controls.properties.layout.description':
          '제목은 시작쪽에 고정되거나, 제목과 컨트롤을 하나의 전체로 정렬합니다.',
        'table-header-controls.properties.align.description':
          '남은 공간에 있는 컨트롤들을 정렬하거나, 제목과 컨트롤이 함께 있는 부분을 기본적으로 정렬합니다.',
        'table-header-controls.properties.sort.description':
          '정렬 컨트롤; 생략되거나 false일 경우 숨겨집니다.',
        'table-header-controls.properties.filter.description':
          '필터링 제어: 열의 이름이 그에 해당하는 레이블을 제공합니다. 생략되거나 잘못된 경우, 해당 열은 숨겨집니다.',
        'table-header-controls.properties.search.description':
          '검색 제어 기능입니다. 열의 이름이 바로 그 열의 레이블이 됩니다. 레이블이 생략되거나 잘못된 경우, 해당 열은 숨겨집니다.',
        'table-head-props.properties.controls.description':
          '일치된 구성 순서, 필터링 및 쿼리 기능을 통합하여, 순서를 고정하고, 공용 컨트롤 그룹의 정렬 방식을 공유합니다.',
        'table-head-props.properties.min-width.description':
          '현재 열의 최소 조정 너비로, 표의 기본값을 덮습니다.',
        'table-head-props.properties.max-width.description':
          '현재 열의 최대 조정 너비; 표의 기본값을 덮습니다.',
        'table-head-props.properties.align.description':
          'controls가 제공되지 않으면 제목은 자동으로 정렬됩니다. controlsalign 속성으로 controls의 정렬을 통일적으로 제어합니다.',
        'table-head-props.properties.fixed.description':
          '셀을 스크롤 시점의 논리적 시작 측면 또는 끝 측면에 고정합니다.',
        'table-head-props.properties.sticky-offset.description':
          '동쪽에 위치하는 고정된 열의 합계 너비, 단위는 픽셀입니다.',
        'table-cell-props.properties.align.description':
          '논리 방향의 정렬 방식으로, 숫자 열의 경우 ‘end’를 사용합니다.',
        'table-cell-props.properties.fixed.description':
          '셀을 스크롤 시점의 논리적 시작 측면 또는 끝 측면에 고정합니다.',
        'table-cell-props.properties.sticky-offset.description':
          '동쪽에 위치하는 고정된 열의 합계 너비, 단위는 픽셀입니다.',
        'table-row-props.properties.selected.description':
          '사용자가 제어하는 선택된 외관은 데이터 그리드의 선택 의미를 추가하지 않습니다.',
        'table-filter-option.properties.value.description': '선택 옵션의 유일한 값입니다.',
        'table-filter-option.properties.label.description': '선택 옵션의 가시성 태그입니다.',
        'table-filter-option.properties.disabled.description': '사용 후에는 상호작용이 금지됩니다.',
        'table-filter-props.properties.tooltip.description':
          '팁 내용은 기본적으로 “필터링”이라는 공통된 문구를 사용합니다; false 값을 사용하면 팁이 숨겨집니다.',
        'table-filter-props.properties.size.description':
          '확인 및 재설정 버튼의 크기를 결정합니다.',
        'table-filter-props.properties.label.description':
          '핀텍 버튼 및 팝업 레이어에서 접근 가능한 열의 이름을 필터링하는 데 사용됩니다.',
        'table-filter-props.properties.options.description': '체크할 수 있는 옵션들입니다.',
        'table-filter-props.properties.value.description':
          '제어되는 유효한 필터 값입니다. 빈 배열은 필터링하지 않는 것을 나타냅니다.',
        'table-filter-props.properties.default-value.description':
          '비제어 모드에서 초기 적용되는 필터 값입니다.',
        'table-filter-props.properties.on-value-change.description':
          '확인 또는 재설정 시에 트리거됩니다. 단, 스크래치 값만 변경하도록 선택할 수 있습니다.',
        'table-filter-props.properties.disabled.description': '검색 기능을 비활성화합니다.',
        'table-filter-props.properties.class-name.description':
          '필터링 루트 노드에 적용되는 사용자 정의 클래스명입니다.',
        'table-selection-option.properties.key.description':
          '사용자 정의 작업의 안정성을 나타내는 표시입니다.',
        'table-selection-option.properties.label.description': '메뉴 항목 내용입니다.',
        'table-selection-option.properties.on-select.description':
          '현재 페이지에서 선택 가능한 키와 이미 선택된 키를 기준으로 새로운 선택을 반영합니다.',
        'table-selection-option.properties.disabled.description':
          '이 기능을 사용하지 않도록 설정합니다.',
        'table-selection-props.properties.row-keys.description':
          '현재 페이지에서 선택 가능한 행들의 키를 표시 순서대로 나열합니다. 비활성화된 행은 제외됩니다.',
        'table-selection-props.properties.value.description':
          '제어 가능한 선택된 키는 다른 페이지의 선택을 포함할 수 있습니다.',
        'table-selection-props.properties.default-value.description':
          '비제어 모드에서 초기 선택된 키.',
        'table-selection-props.properties.on-value-change.description':
          '체크박스나 메뉴 조작으로 선택이 변경될 때 한 번 트리거됩니다.',
        'table-selection-props.properties.selections.description':
          '선택적인 일괄 메뉴 옵션입니다. `true`일 경우 전체 선택, 선택 취소, 취소 기능을 제공하며, 배열을 통해 내장된 기능과 사용자 정의 기능을 순서대로 조절할 수 있습니다. `false` 또는 빈 배열일 경우 화살표가 숨겨집니다.',
        'table-selection-props.properties.label.description':
          '페이지 전체 선택 상자의 접근 가능한 이름입니다.',
        'table-selection-props.properties.menu-label.description':
          '메뉴 항목들의 접근 가능한 이름을 일괄로 선택할 수 있습니다.',
        'table-selection-props.properties.disabled.description':
          '체크박스와 메뉴를 비활성화합니다; 현재 페이지에 선택 가능한 항목이 없을 경우에도 비활성화됩니다.',
        'table-search-props.properties.label.description':
          '버튼과 입력란에서 접근할 수 있는 열의 이름을 검색하는 데 사용됩니다.',
        'table-search-props.properties.value.description': '제어된, 이미 유효한 텍스트의 조회.',
        'table-search-props.properties.default-value.description':
          '비제어 모드에서 초기로 적용되는 쿼리 텍스트입니다.',
        'table-search-props.properties.on-value-change.description':
          '쿼리를 제출하거나 데이터를 삭제할 때 이벤트가 발생합니다.',
        'table-search-props.properties.placeholder.description':
          '선택적인 입력란의 공간 채우기 문구입니다.',
        'table-search-props.properties.tooltip.description':
          '사용자 정의 팝업 메시지; false: 팝업 메시지를 숨김.',
        'table-search-props.properties.size.description':
          '조회할 컨트롤의 크기를 입력합니다. 기본값은 small입니다.',
        'table-search-props.properties.action-size.description':
          '검색 버튼의 크기를 지정할 수 있습니다. 제공된 크기보다 더 큰 크기를 사용할 수도 있습니다.',
        'table-search-props.properties.disabled.description': '쿼리 입력을 비활성화합니다.',
      },
    },
    tabs: {
      api: {
        'tabs-props.properties.variant.description': '태그 목록의 시각적 스타일입니다.',
        'tabs-props.properties.align.description':
          '탭 페이지가 목록 내에서 가로 방향으로 어떻게 정렬되는지입니다.',
        'tabs-props.properties.class-name.description':
          '탭의 루트 노드에 적용되는 사용자 정의 클래스입니다.',
        'tabs-props.properties.default-value.description':
          '비제어 모드에서 초기 활성화된 탭 값입니다.',
        'tabs-props.properties.children.description': '태그 컨트롤 및 관련 패널.',
        'tabs-props.properties.value.description': '제어되는 활성화된 탭 값입니다.',
        'tabs-props.properties.on-value-change.description':
          '활성화된 탭 페이지가 변경될 때 호출됩니다.',
        'tabs-props.properties.addable.description':
          '편집 가능한 카드 탭 페이지에 대해 tablist 끝에 추가 기능을 추가합니다.',
        'tabs-props.properties.on-add.description':
          '태그 페이지 추가 작업이 활성화될 때 호출됩니다.',
        'tabs-props.properties.add-label.description':
          '순수 아이콘 추가 기능을 위한 원활한 이름입니다.',
        'tab-list-props.properties.class-name.description':
          'TabList 루트 노드에 적용되는 사용자 정의 클래스입니다.',
        'tab-props.properties.children.description': '보기 탭의 태그가 보입니다.',
        'tab-props.properties.icon.description':
          '탭 레이블 앞에 위치하는, 선택적으로 추가할 수 있는 장식적인 아이콘입니다.',
        'tab-props.properties.tab-class-name.description':
          '초점을 맞추할 수 있는 태그 버튼의 서비스 클래스 이름입니다.',
        'tab-props.properties.label-class-name.description': '태그 슬롯의 서비스 클래스명입니다.',
        'tab-props.properties.class-name.description':
          '태그 항목의 패키지 요소에 적용되는 사용자 정의 클래스입니다.',
        'tab-props.properties.value.description': '이 탭 페이지를 해당 패널과 연결하는 값입니다.',
        'tab-props.properties.closable.description':
          '카드 탭 페이지에서 포인터를 숨기도록 설정하고, Delete 키를 활성화합니다.',
        'tab-props.properties.on-close.description':
          '작업이 활성화될 때, 이 탭의 값을 사용하여 호출됩니다.',
        'tab-props.properties.close-label.description':
          '순수 아이콘을 사용한 종료 기능의 용어입니다.',
        'tab-panel-props.properties.class-name.description':
          'TabPanel의 루트 노드에 적용되는 사용자 정의 클래스입니다.',
        'tab-panel-props.properties.value.description': '이 패널의 탭 값을 제어합니다.',
      },
    },
    tag: {
      api: {
        'tag-props.properties.intent.description': '의미색상 스타일.',
        'tag-props.properties.variant.description': '표면 스타일.',
        'tag-props.properties.size.description': '콤팩트한 시각적 크기.',
        'tag-props.properties.icon.description': '장식적인 전면 아이콘.',
        'tag-props.properties.closable.description': '키보드로 접근할 수 있는 컨트롤을 표시합니다.',
        'tag-props.properties.disabled.description':
          '이 태그를 사용할 수 있을 때, 컨트롤을 비활성화합니다.',
        'tag-props.properties.close-label.description': '컨트롤의 접근성 이름을 종료합니다.',
        'tag-props.properties.on-close.description':
          '사용자에게 알림을 제공합니다. 태그는 자동으로 제거되지 않습니다.',
      },
    },
    timeline: {
      api: {
        'timeline-props.properties.size.description': '시각적 간격.',
        'timeline-item-props.properties.status.description': '이벤트 진행 상황의 표현 방식입니다.',
      },
    },
    'time-picker': {
      api: {
        'time-picker-props.properties.loop.description':
          '키보드의 이동은 목록의 시작과 끝 사이에서 순환하며, 휠의 이동은 목록의 가장자리에서 순환합니다.',
        'time-picker-props.properties.show-seconds.description':
          '초 단위 열을 표시하는지 여부입니다. 설정되지 않은 경우, 값이나 step의 정밀도에 따라 자동으로 추정됩니다.',
        'time-picker-props.properties.show-clear.description':
          '작업이 취소된 경우, 필수 입력란은 삭제할 수 없습니다.',
        'time-picker-props.properties.show-confirm.description':
          '표시되는 종료 작업을 확인하고, 숫자를 선택할 때 즉시 업데이트됩니다.',
        'time-picker-props.properties.size.description': '시각적 밀도.',
        'time-picker-props.properties.value.description':
          '제어된 로컬 시간, 형식은 HH:mm 또는 HH:mm:ss입니다. 시간대 변환은 이루어지지 않습니다.',
        'time-picker-props.properties.default-value.description':
          '초기 로컨트리 타임존입니다. 빈 문자열은 값이 없음을 나타냅니다.',
        'time-picker-props.properties.on-value-change.description':
          '원시 시간 편집 시 값이 변경될 때 호출되며, 여기에는 데이터를 삭제하는 경우도 포함됩니다.',
      },
    },
    toast: {
      api: {
        'toast-props.properties.timer-key.description':
          '키를 바꾸면 알림을 다시 마운트하지 않고 자동 닫힘 시간을 초기화합니다.',
        'toast-root-props.properties.timer-key.description':
          '키를 바꾸면 알림을 다시 마운트하지 않고 자동 닫힘 시간을 초기화합니다.',
        'toast-options.properties.id.description':
          '같은 ID를 사용하면 기존 메시지를 교체하고 타이머를 초기화합니다.',
        'toast-options.properties.description.description': '메시지 아래에 표시할 추가 정보입니다.',
        'toast-options.properties.appearance.description':
          '패널형 알림 또는 내용 너비에 맞춘 간결한 알림입니다.',
        'toast-options.properties.priority.description': '스크린 리더 알림 우선순위입니다.',
        'toast-options.properties.duration.description':
          '자동으로 닫히기까지의 시간(밀리초)입니다. 0이면 계속 표시됩니다.',
        'toast-options.properties.icon.description':
          '상태 아이콘을 교체합니다. false로 설정하면 숨깁니다.',
        'toast-options.properties.intent.description': '아이콘과 강조색을 결정하는 상태입니다.',
        'toaster-props.properties.manager.description':
          '알림 스택마다 렌더링 외부나 상태 초기화 함수에서 관리자를 한 번만 만듭니다.',
        'toaster-props.properties.placement.description': '화면 내 알림 스택의 위치입니다.',
        'toaster-props.properties.portal.description':
          '테마와 방향을 유지하면서 레이아웃 외부에 알림을 표시합니다. false면 원래 위치에 표시합니다.',
        'toaster-props.properties.hotkey.description':
          '알림 영역으로 포커스를 이동하는 단축키입니다.',
        'toast-provider-props.properties.children.description':
          '이 제공자의 알림 및 표시 영역을 공유합니다.',
        'toast-provider-props.properties.hotkey.description':
          '메시지 창의 초점을 이동시키는 키보드 단축키입니다.',
        'toast-props.properties.intent.description':
          '아이콘과 강조 색상의 의미적 상태를 결정합니다.',
        'toast-props.properties.appearance.description':
          '메시지 카드 또는 콘텐츠의 너비에 맞게 표시되는 간결한 피드백.',
        'toast-props.properties.icon.description':
          '표시 상태 아이콘; false를 사용하여 아이콘을 숨깁니다.',
        'toast-props.properties.open.description': '제어 가능한 표시 상태.',
        'toast-props.properties.default-open.description':
          'open이 전송되지 않을 경우의 초기 표시 상태입니다.',
        'toast-props.properties.on-open-change.description':
          '컴포넌트가 열리거나 닫히는 경우에 호출됩니다.',
        'toast-props.properties.duration.description':
          '자동 종료 지연 시간, 단위는 마이크로초입니다. 0을 사용하면 메시지가 열린 상태를 유지합니다.',
        'toast-props.properties.priority.description': '방송의 우선순위.',
        'toast-root-props.properties.intent.description':
          '아이콘과 강조 색상의 의미적 상태를 결정합니다.',
        'toast-root-props.properties.appearance.description':
          '메시지 카드 또는 콘텐츠의 너비에 맞게 표시되는 간결한 피드백.',
        'toast-root-props.properties.icon.description':
          '표시 상태 아이콘; false를 사용하여 아이콘을 숨깁니다.',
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
          '메시지를 페이지 레이아웃 외부에 마운트하고, 테마와 방향을 상속합니다. false로 설정하면 원래 위치에서 렌더링됩니다.',
        'toast-viewport-props.properties.placement.description': '알림 스택이 시야 내에서의 위치.',
      },
    },
    toolbar: {
      api: {
        'toolbar-props.description':
          '명명된 독립적인 조작 영역이 있으며, 개별 탭 고정 포인트와 방향키를 통한 탐색 기능을 지원합니다.',
        'toolbar-props.properties.loop.description':
          '방향 키를 마지막에 남은 사용 가능한 컨트롤부터 처음으로 순환시킵니다.',
        'toolbar-props.properties.size.description':
          '그룹 내 버튼들의 공통 크기로, 버튼의 명시된 크기가 우선시됩니다.',
        'toolbar-props.properties.layout.description':
          'custom 사용 시 기존의 레이아웃 스타일을 그대로 유지할 수 있습니다.',
        'toolbar-props.properties.orientation.description': '컨트롤의 배열 방향입니다.',
        'toolbar-props.properties.align.description': '축의 정렬 방식.',
        'toolbar-props.properties.gap.description': '컨트롤들 사이에서 사용되는 간격 토큰입니다.',
        'toolbar-props.properties.render.description':
          'Surface이나 다른 div 구성 요소를 사용하여 루트 노드를 재사용함으로써 DOM을 추가하지 않습니다.',
      },
    },
    tooltip: {
      api: {
        'tooltip-content-props.properties.align-offset.description':
          '화면 안으로 위치를 조정하기 전 교차축 이동 거리입니다. 양수는 오른쪽 또는 아래로 이동합니다(픽셀).',
        'tooltip-provider-props.properties.open-delay.description':
          '마우스를 올렸을 때의 기본 지연 시간(밀리초)입니다. 키보드로 포커스하면 즉시 표시합니다.',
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
        'tooltip-provider-props.properties.children.description':
          '이러한 기본 스타일의 텍스트 팁들을 공유합니다.',
        'tooltip-provider-props.properties.size.description':
          '후손이 표시하는 기본 내용의 밀도도, 컨트롤 내부에 포함된 팝업 메시지에도 적용됩니다.',
        'tooltip-provider-props.properties.arrow.description':
          '후손들은 삼각 화살표를 기본적으로 표시할지 여부를 선택할 수 있습니다.',
        'tooltip-trigger-props.properties.variant.description': '내장된 버튼의 시각적 스타일.',
        'tooltip-trigger-props.properties.size.description': '내장된 컨트롤의 크기 사양입니다.',
        'tooltip-trigger-props.properties.render.description':
          '제공된 모든 속성과 ref를 네이티브 버튼으로 전달합니다.',
        'tooltip-content-props.properties.size.description':
          '콘텐츠의 밀도는 Tooltip.Trigger와는 별개로 버튼의 크기에 의해 결정됩니다.',
        'tooltip-content-props.properties.arrow.description':
          '터치 리터럴을 가리키는 데코레이팅 화살표가 표시됩니다.',
        'tooltip-content-props.properties.tone.description': '테마에 맞는 의미적 색상입니다.',
        'tooltip-content-props.properties.anchor-ref.description':
          '정렬할 요소를 지정할 수 있습니다. 잠시 보기, 초점 맞추기 및 접근성 관련 설명은 여전히 해당 버튼이 담당합니다.',
        'tooltip-content-props.properties.placement.description':
          '텍스트 알림의 우선적인 방향과 정렬 방법.',
        'tooltip-content-props.properties.offset.description':
          '트리거와 부메운층 사이의 픽셀 간격.',
      },
    },
    tree: {
      api: {
        'tree-props.properties.size.description': '행의 밀도.',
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
  } satisfies ApiDescriptionResources,
};
