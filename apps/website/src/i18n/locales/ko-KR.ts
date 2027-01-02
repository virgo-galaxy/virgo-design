import type { LocaleOf } from '../locale-types';
import type { enUS } from '../registry';

export const messages = {
  home: {
    header: {
      home: '홈',
      design: '디자인',
      development: '개발',
      language: '언어',
      navigation: '홈페이지 메뉴',
    },
    seo: {
      title: 'Virgo Design — React UI 컴포넌트 라이브러리와 디자인 시스템',
      description:
        'Virgo Design은 React를 위한 오픈 소스 AI 네이티브 디자인 시스템입니다. 컴포넌트, 테마, 앱 템플릿으로 UI를 만들고 Virgo Design Skill로 코딩 에이전트가 프로젝트 버전에 맞는 API를 참고하도록 하세요.',
    },
    skill: {
      label: 'AI 스킬',
      title: 'Virgo Design Skill',
      description:
        '코딩 에이전트가 프로젝트에 설치된 Virgo 패키지에 맞춰 React 페이지를 구현하고 검토하도록 도와줍니다.',
      install: 'GitHub에서 설치',
      instructions:
        '프로젝트 디렉터리에서 다음 명령을 실행하고 에이전트를 선택하세요. 직접 설치하려면 참고 자료와 스크립트가 포함된 virgo-design 스킬 디렉터리 전체를 복사하세요.',
      copied: '복사됨',
      copyInstall: '설치 명령 복사',
      try: '에이전트에서 사용해 보기',
      prompt:
        'Virgo Design으로 검색 기능과 편집용 드로어가 있는 사용자 목록을 만들어 주세요. 설치된 API를 확인하고 기존 테마와 번역을 활용한 다음 키보드 조작을 검증해 주세요.',
      copyPrompt: '예시 프롬프트 복사',
      details:
        '선택적으로 사용하는 로컬 스크립트는 앱 코드를 실행하지 않고 패키지 버전과 문서만 읽습니다. 오프라인 문서가 없는 이전 버전은 TypeScript 타입 선언으로 확인할 수 있습니다.',
      source: '스킬 소스',
    },
    hero: {
      firstLine: '컴포넌트부터',
      secondLine: '앱까지.',
      description: 'React를 위한 AI 네이티브 디자인 시스템.',
      start: '시작하기',
      pro: 'Pro 체험하기',
      license: 'MIT 라이선스 · React · TypeScript',
      demo: '워크스페이스 체험',
    },
    themes: {
      firstLine: '하나의 화면,',
      secondLine: '다양한 표현.',
      description: '테마와 화면 모드를 전환하며 차이를 확인하세요.',
      choices: '예상 주제',
      light: '옅은 색상 테마 미리보기',
      dark: '깊은 색상 테마 미리보기',
    },
    templates: {
      title: '필요에 맞게 시작하세요.',
      description: '템플릿을 고른 뒤 프레임워크와 스타일을 선택하세요.',
      choices: '애플리케이션 템플릿',
      minimal: {
        name: 'Minimal',
        description: '경량 출발',
      },
      starter: {
        name: 'Starter',
        description: '응용 기반',
      },
      pro: {
        name: 'Pro',
        description: '완전한 참고 자료',
      },
      framework: '프레임워크',
      styling: '스타일',
      combinations: '3개의 템플릿 × 2개의 프레임 × 3종류의 스타일',
      preview: '{{name}} 템플릿 미리보기',
      dashboard: '대시보드',
      workspace: '워크스페이스',
      workspaceDescription: '워크스페이스 홈입니다.',
      count: '카운트 {{count}}',
      minimalHint: '작은 출발점에서부터 자신의 애플리케이션을 구축하기 시작하세요.',
      projects: '프로젝트',
      activeTasks: '진행 중인 작업',
      members: '멤버들',
    },
    demo: {
      workspace: '워크스페이스',
      tabs: '워크스페이스 내용',
      tasks: '작업',
      files: '파일',
      newTask: '새 작업',
      newTaskDescription: '데모 워크스페이스에 작업을 추가합니다.',
      taskName: '작업 이름',
      taskPlaceholder: '무엇을 만들고 싶으세요?',
      cancel: '취소',
      add: '작업 추가',
      foundation: '디자인 기반 구축',
      build: '워크스페이스 구성',
      review: '컴포넌트 검토',
      release: '첫 버전 출시',
      update: '컴포넌트 업데이트',
      docs: '문서 개선',
      tokens: '테마 토큰 조정',
      complete: '{{task}} 완료',
      status: '{{task}} 상태',
      progress: '진행 중',
      done: '완료',
      todo: '할 일',
      dueDate: '릴리스 날짜',
      calendar: '릴리스 날짜 선택',
      overview: '개요',
      week: '주',
      month: '월',
      period: '차트 기간',
      activity: '활동',
      showCompleted: '완료한 작업 표시',
      completed: '완료한 작업 {{count}}개',
    },
    command: {
      copy: '복사 생성 명령어',
      copied: '복사된 생성 명령어',
      copying: '복사 중…',
      failed: '복사 실패, 다시 시도해 주세요.',
    },
    footer: {
      title: '애플리케이션을 만들어 보세요.',
      docs: '문서 보기',
      documentation: '문서',
      links: '프로젝트 링크',
    },
  },
  themes: {
    title: '테마',
    description:
      '디자인 변수를 기반으로 한 주제별 계획을 통해, 인터페이스와 차트에 일관된 시각적 스타일을 제공합니다.',
    model: {
      title: '테마, 토큰 및 밝은/어두운 외관',
      description:
        '주제는 비주얼리스틀먼트 컴퍼티브를 구현합니다. 컴포넌트는 구조, 세밀함, 상호작용 측면에서 계속해서 역할을 수행합니다.',
      ownership:
        '토큰들은 의미 있는 색상과 버전을 포함한 시각적 약속을 정의합니다. 테마들은 구체적인 시각적 구현을 제공합니다. UI와 차트는 이러한 변수들을 활용하며, 둘 다 특정 공식적인 테마에 의존하지 않습니다.',
      appearance:
        '테마 스타일과 밝은/어두운 외관은 두 개의 별개의 차원입니다. Soft + Light과 Soft + Dark은 동일한 구성 요소를 사용합니다. Auto 모드는 기존의 외관 상태를 따르며, Pro 모드에서는 이에 해당하는 설정 이름이 “시스템”입니다.',
      baseline:
        'Virgo는 기존의 Website과 Golden Pro의 시각적 기준을 유지합니다. 색상, 간격, 포맷, 둥근 모서리 등의 기준 색상은 참고용 데이터로 남아 있으며, 테마의 시각적 요소는 별도의 의미적 역할에 따라 제어됩니다.',
    },
    experience: {
      title: '공식 테마를 체험해보세요.',
      description:
        '상단 탭을 통해 테마를 전환하고, 동일한 인터페이스에서 컴포넌트, 차트, 부동 레이블의 시각적 표현을 확인할 수 있습니다.',
    },
    install: {
      title: '설치 및 전환',
      description:
        'UI가 공통 Tokens와 컴포넌트 스타일을 자동으로 불러옵니다. 사용할 테마의 CSS만 가져오고 첫 렌더링 전에 테마를 초기화하세요.',
      persistence:
        '실행 시, `data-virgo-theme`라는 데이터가 HTML 파일에 저장되고, 그 설정은 `virgo-design.theme-style.v1`라는 파일로 저장됩니다. 헤더와 설정들은 하나의 구독을 공유하며, 다른 탭들도 저장소 이벤트를 통해 동기화됩니다. 차단된 저장소는 메모리 내에서 전환이 가능합니다. 일반적인 테마 전환 방식은 사용자의 디자인 선호도를 유지시켜줍니다. SSR을 위해서는 각 요청마다 레지스트리/runtime을 생성하고, 해당 상태를 동기화해야 합니다. 또한, 저장된 설정들을 CSS보다 먼저 적용하기 위해 동기적인 헤더 부트스트랩을 설정해야 합니다.',
    },
    registry: {
      title: '테마 목록',
      description:
        '고정된 공식 ID, 테마 프리셋 메타 데이터, 계약 버전 및 지원되는 밝은/어두운 외관 등이 있습니다. 기본값은 virgo입니다. 제3자 테마는 초기화 전에 등록해야 합니다.',
      name: '이름',
      direction: '시각적 방향',
    },
    directions: {
      virgo:
        '현재 제공되는 Virgo 시각적 기준선: 파란색 색상 강조, 균형 잡힌 컨트롤, 그리고 기존의 표면 레벨.',
      minimal:
        '중성적인 표면을 주로 사용하며, 둥근 모양, 조용한 톤, 가벼운 테두리, 그리고 매우 약한 그림자를 피합니다.',
      soft: '부드러운 회색계조, 더 곡선미 있는 컨트롤, 조금 더 넓은 컨트롤 크기, 그리고 부드러운 그림자 효과.',
      glass:
        '중성색상은 흰색/검은색입니다. 실제 배경 렌즈를 사용하여 하이라이트 부분의 밝기를 조절하고 부드러운 윤곽의 깊이를 유지합니다. 파란색은 조작 및 선택 시에만 사용됩니다. 흐림 효과를 주었을 때 읽을 수 있는 실제 색상을 제공하지 않습니다.',
      retro:
        '콤팩트한 컨트롤러, 곧은 모서리, 단단한 경계선, 내부와 외부의 그림자 효과, 그리고 명확한 눌림 현상.',
      contrast:
        '강조된 전후 배경의 분리를 통해 경계를 명확히 하고, 초점, 선택 및 비활성 상태를 명확하게 표현합니다. 그림자 및 미세한 회색계조에 대한 의존도를 줄입니다.',
    },
    authoring: {
      title: '제3자 주제 생성',
      description:
        'Light/Dark 선언을 확인하고, 범위에 따라 CSS를 생성합니다. 또한 동일한 토큰으로 메타 데이터를 등록하여, 기존의 컴포넌트와 비즈니스 레이아웃을 재사용합니다.',
      contract:
        'Tokens에서 themeContractRoles와 THEME_CONTRACT_VERSION을 불러와 현재의 공식 계약을 확인할 수 있습니다. 검증 과정에서 누락된 optional role과 커버율이 나열되며, 합법적인 부분은 시각적으로 구현될 수 있습니다. 실제 토큰 선언을 등록하고, 서버, 첫 화면의 bootstrap 및 클라이언트의 hydration 과정에서 동일한 registry 정의를 사용할 수 있도록 합니다. 이름과 설명은 소비자가 관리하며, 기존의 공용 구성 요소 변수는 명확한 단일 인스턴스 맞춤 설정에 여전히 사용될 수 있습니다.',
      scopes:
        'local data-virgo-theme 범위는 시각적 커버리지를 Virgo의 기본값으로 재설정합니다. data-theme는 밝고 어두운 외관을 지정합니다. 별도의 테마들은 공통된 PortalProvider를 사용하며, Dialog와 Tooltip은 각자의 범위를 상속받습니다. 일반적인 애플리케이션의 바닥글 슬레이트는 html을 직접 상속받습니다.',
      audit:
        '두 가지 종류의 밝은/어두운 표현, 키보드의 초점, 하이ल링, 누르기, 비활성화, 선택된 상태, 긴 내용, 좁은 시야, 동적 효과 감소, 차트 업데이트, 그리고 열린 팝업 창을 확인합니다. Glass은 중성적인 투명한 재질, 절제된 렌즈 계층, 그리고 무반사의 실제 색상으로 구현됩니다. 고대비(Contrast)는 명시적인 테마이며, 브라우저의 forced-colors나 무비전 모드와는 별개로 작동합니다.',
    },
    specimen: {
      title: '주제 예시',
      description: '동일한 예시군에서 색상, 경계선, 둥근 모양, 그리고 계층 구조를 관찰해보세요.',
      controls: '컨트롤',
      input: '텍스트 입력',
      placeholder: '일부 텍스트를 입력하세요.',
      select: '선택기',
      options: {
        one: '옵션 1',
        two: '선택지 2',
        three: '옵션 세',
      },
      checkbox: '체크박스',
      disabled: '버튼 비활성화',
      table: '표 예시',
      name: '이름',
      category: '분류',
      value: '숫자/값',
      sampleName: '예시: {{label}}',
      categories: {
        one: '카테고리 1',
        two: '제2류',
      },
      chart: '그림 예시',
      series: '시리즈 A',
      materialTitle: '표면 재질',
      material: '배경, 경계선, 그리고 그림자들이 형성하는 레벨을 관찰해보세요.',
      openTooltip: '텍스트 알림',
      tooltip: '잠시 멈추거나 키보드가 초점을 맞추었을 때 표시되는 간단한 텍스트 알림입니다.',
      openPopover: '기포 구조',
      popoverTitle: '기포 카드 예시',
      popoverDescription: '부동층에는 간단한 제목과 본문을 표시합니다.',
      openDialog: '대화상자',
      dialogTitle: '대화상자 예시',
      dialogDescription: '독립적인 레이어를 통해 제목, 내용, 그리고 작동 방식을 표시합니다.',
      dialogBody: '현재 주제 하위에 있는 표면, 텍스트, 경계선, 그림자 등을 관찰해보세요.',
      close: '닫기',
    },
  },
  fonts: {
    title: '글꼴',
    description:
      '자동 관리 가능한 무테두기 및 균일한 폰트를 사용하여, 인터페이스, 다국어 콘텐츠, 코드의 레이아웃 요구사항을 충족시킬 수 있습니다.',
    catalogue: {
      title: '글꼴 미리 보기',
      description:
        '글꼴 종류를 선택하고, 자신의 글자를 입력한 후, 각 글꼴의 CSS 코드를 복사하여 붙여넣으세요.',
      categories: '글꼴 유형',
      sans: 'Sans',
      mono: 'Mono',
      previewText: '미리 보기 텍스트',
      placeholder: '원하는 텍스트를 미리 보기 위해 입력하세요…',
      copyImport: '{{name}}을 복사하여 코드로 가져오기',
      copying: '복사 중…',
      copied: '이미 복사된 인포데이 코드입니다.',
      copyFailed: '복사 실패, 다시 시도해 주세요.',
    },
    usage: {
      title: '로드 및 사용',
      description:
        '폰트 CSS를 불러들인 후, 해당 폰트를 설정합니다. 폰트 파일은 사용자의 애플리케이션에서 제공됩니다.',
      individual: '필요에 따라 로드하기',
      metadata: '글꼴 메타 데이터',
      metadataDescription:
        '파일에서 글꼴 이름을 내보내어 코드에서 사용하기 쉽게 합니다. 메타 데이터만 불러오면 글꼴 CSS은 로드되지 않습니다.',
      aggregate: '기본 글꼴 조합',
      aggregateDescription:
        'default.css에는 Inter, 다섯 가지 지역용 Noto Sans, 그리고 JetBrains Mono가 포함되어 있습니다. sans.css이나 mono.css를 불러오면 해당 범주에 속하는 모든 글꼴을 사용할 수 있습니다.',
    },
    internationalSans: {
      title: '국제화된 Sans',
      description:
        '지역 언어를 지원하는 Sans 글꼴 스택: 라틴 문자는 Inter 글꼴을, CJK 문자는 해당하는 Noto Sans 글꼴을 사용합니다.',
      localeSelector: '국제화된 Sans 언어 지역',
      activeStack: '글꼴 패밀리',
      locale: '언어 지역',
      latin: '라틴 문자',
      script: '로컬 텍스트',
      stack: '해석된 폰트 스택',
      locales: {
        latin: '라틴 문자',
        zhHans: '중국어 간체',
        zhHantTW: '중국어 번체 · 대만',
        zhHantHK: '중국어 번체 · 홍콩',
        ja: '일본어',
        ko: '한국어',
      },
    },
  },
  themeStyleControl: {
    label: '주제',
    names: {
      virgo: 'Virgo(기본값)',
      minimal: '간소함',
      soft: '부드럽다',
      glass: '유리',
      retro: '복고풍',
      contrast: '대비',
    },
    descriptions: {
      virgo: '현재 기본 시각 설정',
      minimal: '간소하고 절제된, 비정형적인 형태',
      soft: '더 부드럽고, 더 매끄러운',
      glass: '반투명한 재질, 유리 같은 느낌, 가벼운 층',
      retro: '직각 모서리와 입체 테두리를 활용한 클래식 데스크톱 스타일',
      contrast:
        '강력한 프레임워크 분리, 명확한 경계선, 초점, 선택 및 비활성화 상태를 명확하게 표현합니다.',
    },
  },
  charts: {
    title: '차트',
    description:
      'React와 Apache ECharts를 기반으로 구축된 차트 구성 요소를 통해, 데이터 시각화에 대한 통일된 테마 스타일과 상호작용을 제공합니다.',
    created: '생성됨',
    completed: '완료',
    update: '데이터 업데이트',
    reset: '초기화',
    data: '원본 데이터를 확인하기',
    empty: '표시된 데이터 없음',
    line: '파선 차트',
    area: '면적도',
    bar: '막대그래프',
    grouped: '그룹별 산막형 차트',
    stacked: '누적 막대 차트',
    pie: '파이 차트',
    donut: '환형도',
    labelLine: '태그 가이드 라인',
    engine: '엔진과 고급 사용법',
    engineDescription: 'Virgo Charts는 Apache ECharts를 사용하여 구동됩니다.',
    engineBoundary:
      'ECharts는 렌더링, 축구, 그래픽, 애니메이션 및 인터랙션을 담당합니다. Virgo는 React API, 세마틴 테마, 포맷팅 및 접근성 관련 기능을 제공합니다. Sparkline은 간단한 원본 SVG를 사용합니다.',
    rendererDescription:
      '기본적으로 SVG 렌더링 방식을 사용합니다. 대량의 데이터나 Canvas가 필요한 경우, Root 또는 Responsive 설정 시 renderer="canvas"를 지정할 수 있습니다.',
    declarative: 'A. Virgo 선언형 API',
    advanced: 'B. 원시 EChartsOption',
    advancedDescription:
      '독립적인 인터페이스에서는 레이더 차트, 뷰 A, 산점도, 열차도, 산코도, 직사각형 트리 차트, 깔때기 차트, K선 차트, 관계도, 지리도, DataZoom 등의 기능을 지원합니다. 이러한 기능들은 고급 사용법을 통해서만 전체 엔진을 로드할 수 있습니다.',
    loadingAdvanced: '고급 예시가 로드 중입니다…',
    radar: '레이더 차트',
    heatmap: '달력 열기구도',
    activity: '활동',
    quality: '품질',
    sparkline: '미니 추세 차트',
    interactions: '상호작용과 애니메이션',
    interactionDescription:
      '특정 위치를 고정하거나 집중시켜, 같은 위치에 있는 여러 시리즈를 확인할 수 있습니다. 방향키를 사용하여 데이터 포인트를 전환할 수 있으며, 도표 버튼을 사용하여 시리즈를 전환할 수 있습니다. 값을 업데이트하면 그래프의 부드러운 전환을 확인할 수 있습니다.',
    responsive: '반응형',
    responsiveDescription: '컨테이너의 너비를 조정하여, 자가 조절 가능한 눈금을 확인해 보세요.',
    width: '미리 보기 너비',
    renderer: '렌더링 방식',
    edgeCases: '음수, 0, 결측값',
    edgeDescription:
      '영은 유효한 데이터입니다. 누락된 값은 경로를 끊어버리며, 양과 음은 각각 영의 기준선에서부터 뻗어 나옵니다.',
    composition: '조합',
    compositionDescription:
      '루트 관리 데이터, 포맷팅 및 시리즈의 표시/숨기기 기능. 카시니얼 조합 좌표축과 시리즈 선언은 적응형 레이어에 의해 ECharts 구성으로 컴파일됩니다. Virgo는 툴팁 및 도표 표현 기능을 제공합니다.',
    api: 'API',
    apiDescription:
      '@virgo-design/charts에서 차트를 불러옵니다. 배포 파일을 사용할 때는 스타일 시트를 명시적으로 불러와야 합니다.',
    part: '부품',
    props: '주요 매개변수',
    behavior: '직무/역할',
    accessibility: '접근성',
    accessibilityDescription:
      '필수 항목인 제목, 설명, 데이터 포인트의 이름, 방향키의 초점 및 원본 데이터 테이블을 고려하여, 차트가 시각적인 표현과는 별개로 이해될 수 있도록 합니다. 동적 효과 설정을 줄임으로써, 그림자 및 이동 효과를 제거할 수 있습니다.',
    theme: '의미 스타일',
    themeDescription:
      '--chart-* 변수를 통해 축표시, 그리드, 시리즈 색상, 툴팁, 도표, 활성화된 점 및 애니메이션 시간 등을 커버할 수 있습니다. 이를 통해 그래픽을 복사할 필요 없이 작업이 가능합니다. Virgo, Minimal, Soft, Glass, Retro, Contrast는 Theme Contract을 통해 각각의 Light/Dark 비주얼 값을 제공합니다.',
    basics: '차트 유형',
    basicsDescription:
      '각종 그래픽들은 공통된 축척법, 포맷팅, 테마 및 상호작용을 공유합니다. 파이 차트와 원형 차트의 활성화된 영역은 바깥쪽으로 띄어나타나며, 그림자 및 툴팁이 표시됩니다.',
    total: '총계',
    alpha: '디자인',
    beta: '연구 개발',
    gamma: '연구',
  },
  icons: {
    title: '아이콘',
    description:
      '정교한 윤곽선과 채우기 아이콘들이 인터페이스 내의 조작, 네비게이션, 상태를 명확하게 표현합니다.',
    reviewControls: '미리 보기 제어',
    toggleGrid: '그리드 전환',
    grid: '그리드({{state}})',
    on: '열다',
    off: '닫기',
    canonicalIcon: '표준 아이콘',
    actualSize: '실제 크기',
    preview: '인터페이스 미리보기',
    previewNote: '버튼 아이콘의 크기는 20 × 20px입니다.',
    icon: '아이콘',
    search: '아이콘 검색…',
    categories: '분류',
    animationFilter: '애니메이션 필터링',
    animated: '동적인 효과가 있어요.',
    nonAnimated: '비애니메이션',
    animationNote:
      '동일한 아이콘 계열의 변형들은 동일한 동작 효과를 공유하며, 미리보기 재생은 일시 중단될 수 있습니다.',
    animationPlayback: '애니메이션 재생',
    playOnce: '한 번',
    playThreeTimes: '3회',
    playAlways: '지속적인 순환',
    pauseAnimations: '일시 중단',
    playAnimations: '재생',
    animationIdeas: {
      bell: '방울소리가 가볍게 좌우로 흔들리다가 다시 똑바른 자리로 돌아간다.',
      devicePlug: '플러그를 먼저 뽀뽀한 후, 화면 쪽으로 삽입합니다.',
      'external-link':
        '틈의 양쪽 끝이 밖으로 벌어지고, 화살표는 힘을 모은 후 오른쪽으로 뻗어나가며 다시 원래 위치로 돌아옵니다.',
      bot: '안테나는 좌우로 흔들리며, 로봇의 몸체는 고정된 자리에 남아 있습니다.',
      check: '먼저 짧은 쪽을 그린 다음, 위쪽으로 길게 뻗은 쪽을 그립니다.',
      close: '차례로 두 개의 교차하는 사선을 그립니다.',
      cybertruck: '차체와 바퀴가 가볍게 흔들리며, 서스펜션의 움직임이 느껴집니다.',
      eye: '눈을 빠르게 감고 깜빡이게 한 후, 다시 떠납니다.',
      gauge: '포인터가 왼쪽에서 오른쪽으로 스크롤되었다가 다시 원래 위치로 돌아갑니다.',
      globe: '경선은 지구 주위를 도는 방향으로 움직입니다.',
      layers: '레이어를 펼치고, 다시 접어서 원래 상태로 돌아옵니다.',
      lock: '잠금 장치가 들어 올려진 상태에서 다시 닫히고, 잠금 장치는 움직이지 않습니다.',
      moon: '월형이 가볍게 흔들리다가 다시 원래 자리로 돌아간다.',
      pin: '바늘을 좌우로 흔들어서 원래 위치로 돌아옵니다.',
      search: '확대된 상태에서 검색을 수행한 후, 원래 크기로 되돌립니다.',
      shapes: '세 개의 형태가 번갈아가며 위치를 바꾼다.',
      sun: '빛이 태양 중심을 둥글게 돌아간다.',
      arrow: '화살자 방향으로 살짝 밀어보고, 다시 원래 위치로 돌아옵니다.',
      chevron: '부드럽게 반대 방향으로 밀어서, 다시 원래 위치로 돌아옵니다.',
      chevrons: '화살자 방향으로 가볍게 움직인 후, 원래 위치로 돌아옵니다.',
      code: '쉼표는 대괄호가 펼쳐질 때 사라지고, 닫힐 때 다시 나타납니다.',
      trash: '캡을 들어 올린 후, 다시 가볍게 닫아줍니다.',
      copy: '두 장의 종이를 가볍게 분리한 뒤, 다시 원래 위치로 넘겨 넣습니다.',
      upload: '화살표가 트레이 위로 올라가서 다시 원래 위치로 돌아갑니다.',
      download: '화살은 트레이 쪽으로 내려가서, 다시 원래 위치로 돌아옵니다.',
      settings: '기어를 약간만 돌린 후, 다시 원래 위치로 돌아옵니다.',
    },
    all: '모두',
    noSuggestions: '선택할 수 있는 제안이 없습니다.',
    noResults: '검색 조건에 맞는 아이콘이 없습니다.',
    results: '{{count}} 개의 아이콘',
    catalogue: '아이콘 디렉토리',
    back: '목록으로 돌아가기',
    studio: '아이콘 스튜디오',
    category: '분류',
    aliases: '별명/이름',
    tags: '태그',
    status: '상태',
    previewSection: '아이콘 미리 보기',
    codeSection: '코드 예시',
    codeFormat: '코드 형식',
    codeExample: '아이콘 예시 코드',
    copyCode: '코드 복사',
    copying: '복사 중…',
    component: 'React 구성 요소',
    family: '아이콘 패밀리',
    variant: '변형',
    variantNames: {
      outline: '윤곽선',
      filled: '채우기',
      color: '컬러',
    },
    downloadSvg: 'SVG 파일 다운로드',
    copied: '복사됨',
    copyFailed: '복사 실패, 다시 시도해 주세요.',
    downloaded: '다운로드 준비됨',
    downloadFailed: '다운로드에 실패했습니다. 다시 시도해주세요.',
    related: '관련 아이콘',
    size: '크기',
    originalBrandColors: '원래 브랜드의 색상 및 비율',
    originalArtworkColors: '원본 일러스트레이션의 색상 및 비율',
    color: '색상 / currentColor',
    chooseColor: '아이콘의 색상을 선택하세요.',
    colorPicker: '아이콘 색상 선택판',
    resetColor: 'currentColor를 복원합니다.',
    background: '현재 배경',
    light: '라이트',
    dark: '다크',
    notFound: '이 아이콘을 찾을 수 없습니다.',
    pasteSvg: 'SVG를 붙여넣기',
    customName: '표준 명칭',
    validate: 'SVG를 확인합니다.',
    valid: '유효한 Virgo 아이콘',
    studioDescription:
      '24×24 벡터 그래픽에 채우기 경로를 붙입니다. 임포트하기 전에 다른 형태를 경로로 변환해야 합니다.',
    validation: {
      structure:
        '단 하나의 SVG과 자동 클로즈된 경로만 지원됩니다. 스크립트, 그룹, 엔티티 및 기타 형태는 지원되지 않습니다.',
      viewBox: 'viewBox의 값은 0 0 24 24여야 합니다.',
      color: 'fill="currentColor"를 사용하여 색상 있는 윤곽선과 고정된 색상을 제거하세요.',
      attribute:
        '지원되지 않거나 중복되는 속성을 제거해 주세요. 여기에는 너비와 높이, 스타일, 변형, 윤곽선 설정 등이 포함됩니다.',
      geometry: '유효한 SVG 경로 명령과 제한된 좌표를 사용해 주세요.',
      name: '소문자로 된 kebab-case 명칭을 사용해 주세요. 예를 들어, custom-star와 같습니다.',
    },
    categoryNames: {
      actions: '작동',
      navigation: '내비게이션',
      layout: '레이아웃',
      status: '상태',
      system: '시스템',
      files: '파일',
      people: '사용자',
      development: '개발',
      design: '디자인',
      languages: '언어 및 형식',
      brands: '브랜드',
    },
    statusNames: {
      stable: '안정성',
      experimental: '실험적',
      deprecated: '더 이상 사용되지 않음',
    },
  },
  app: {
    navigation: {
      colors: '색상',
      fonts: '글꼴',
      themes: '테마',
      icons: '아이콘',
      charts: '차트',
      skipToContent: '주요 내용으로 이동',
      label: '기본 탐색',
      tokens: '토큰',
      components: '컴포넌트',
      primitives: '프리미티브',
    },
    controls: {
      loadingPage: '페이지 불러오는 중…',
      globalControls: '공통 설정',
      switchToLightMode: '라이트 모드로 전환',
      switchToDarkMode: '다크 모드로 전환',
    },
  },
  foundations: {
    colors: {
      title: '색상',
      description:
        '기본 색상 팔레트, 브랜드 색상 스케일, 그리고 중성 색상 스케일은 인터페이스에 통일된 색상 기반을 제공합니다.',
      foundationColors: '기본 색상',
      chromaticFamilies: '색상의 세계',
      brandScale: '브랜드 색상 스테이지',
      neutralScale: '중성 색상 단계',
      journey: {
        create: '생성하기',
        createDescription: '색상표와 색상 매개변수',
        explore: '탐색하기',
        exploreDescription: '흐르는 색상',
        export: '내보내기',
        exportDescription: '기본 색상 코드',
        summary: 'Virgo Design의 기본 색상 재료 및 그 생산 과정에 대해 탐구합니다.',
        detail: '기본 색상을 생성하고 확인한 후, 현재 색상 레벨을 내보내어 제품 구현에 사용합니다.',
      },
      colorCopied: '{{token}}: {{value}}를 복사했습니다.',
      copyStep: '{{family}}의 {{step}} 단계를 복사합니다.',
    },
    colorStudio: {
      carousel: {
        chromatic: '컬러 편집 작업 영역',
        brandNeutral: '브랜드 및 중성 편집 작업 영역',
      },
      baseLabel: '기본 색상',
      picker: {
        hex: 'HEX 색상',
        open: '색상을 선택하기 위한 도구를 열어보세요.',
        title: '색상 선택기',
      },
      hero: {
        eyebrow: '01 · 생성하기',
        title: '색상 실험실',
        description:
          '140개의 기본 색상: 12개의 기본 색상 계열, 하나의 브랜드 색상 스킨, 하나의 중성 색상 스킨.',
      },
      settings: {
        eyebrow: '설정하기',
        title: '색상표 엔진',
        paletteMode: '색상표 모드',
        modeOfficial: '공식적으로',
        modeLinked: '생성',
        modeCustom: '사용자 정의',
        modeOfficialDescription: 'Virgo Design의 공식적인 12가지 기본 색상 체계을 직접 사용합니다.',
        modeLinkedDescription:
          '공유 색상판 앵커점을 입력하면, 알고리즘에 의해 총 12개의 색상군이 생성됩니다.',
        modeCustomDescription: '각각의 12개 색상 계열의 기본 색상을 편집하세요.',
        modeOfficialNote: 'Virgo Chromatic Foundation V1',
        modeOfficialNoteDescription: '12개의 공식 기본 색상 · OKLCH 십단계 색상 조합',
        modeLinkedNote: '관련 생성',
        modeLinkedNoteDescription:
          '공유된 앵커 포인트를 사용하여 총 12개의 색상 계열을 생성합니다.',
        modeCustomNote: '독립적인 색상 계열',
        modeCustomNoteDescription:
          '각 색상 계열은 자신만의 편집 가능한 6단계 기본 색상을 사용합니다.',
        officialControlsHint:
          '공식 모드에서는 Virgo 기본 색상 팔레트를 사용합니다. “생성” 모드로 전환하면 색상의 범위와 분포 곡선을 조절할 수 있습니다.',
        customControlsHint:
          '사용자 지정 모드에서는 각 가족을 직접 편집할 수 있으며, 가로 방향의 색상 분포 매개변수는 적용되지 않습니다.',
        paletteAnchor: '색상판 앵커 포인트',
        paletteAnchorHint:
          '연관 색상판을 사용할 때 앵커 포인트를 통해 12개의 색상군이 생성됩니다. Virgo Design의 공식 기본 색상판은 독립적으로 유지됩니다.',
        colorModel: '색상 모델',
        recommended: '추천 OKLCH',
        hueSpread: '색상의 범위',
        distributionCurve: '분포 곡선',
        familyEditorEyebrow: '독립적인 편집',
        familyEditorTitle: '색상 패밀리 편집기',
        familyEditorDescription:
          '각 색상 계열의 기본 색상을 개별적으로 조정합니다. 각 값은 해당 색상 단계의 6번째 단계로 남습니다.',
      },
      preview: {
        eyebrow: '예보',
        title: '색상의 세계',
        paletteAnchor: '색상판 앵커 포인트',
        foundationEyebrow: '공식 기본 색상 팔레트',
        foundationTitle: '12개의 공식 기본 색상',
        foundationDescription:
          '이 기본 색상 팔레트에는 브랜드 색상이 포함되어 있지 않으며, 파란색도 특별한 색상으로 설정되어 있지 않습니다.',
        customEyebrow: '사용자 정의 기본 색상표',
        customTitle: '12개의 독립적인 기본 색상',
        customDescription:
          '각 가족의 기본 색상을 직접 편집할 수 있으며, 세로 방향의 색상 단계는 여전히 알고리즘에 의해 생성됩니다.',
        selectedFamily: '현재의 색상 팩',
        live: '실시간',
      },
      extensions: {
        swipeHint: '좌우로 스와이프하여 전환할 수 있습니다.',
        algorithm: '생성 알고리즘',
        brand: {
          eyebrow: '브랜드 색상의 기초',
          title: '브랜드',
          description:
            '독립적인 10단계 색상입니다. 공식적으로 정의된 기본 색상은 #1664F9입니다. 기본 색상을 수정한 후, 표준 OKLCH 알고리즘을 사용하여 10단계 색상표를 실시간으로 재계산합니다.',
          base: '브랜드의 기본 색상',
        },
        neutral: {
          eyebrow: '중성색 기초',
          title: '중성',
          description:
            '배경, 표면, 테두리 및 텍스트용의 10단계 색상 조합인 차가운 색상의 그래파이트 중성색입니다. 공식적으로 정의된 기본 색상은 #5E616D입니다.',
          base: '중성 기본 색상',
        },
      },
      actions: {
        reset: '초기화',
        explorePalette: '전체 색상표를 확인하려면…',
      },
    },
    paletteGallery: {
      stepLabel: '{{step}}단계',
      eyebrow: '02 · 탐구',
      title: '흐르는 색상',
      description:
        '12개의 기본 색상 계열, 그리고 Brand와 Neutral 색상을 포함하여, 총 140개의 기본 색상이 있습니다. 원하는 그룹을 클릭하여 해당 색상의 10단계 색상 팔레트를 확인할 수 있습니다.',
      colorFamilies: '기본 색상 그룹',
      baseColor: '기본 색상',
      tonalScale: '십단계 색상 구조',
      kinds: {
        chromatic: '기본 색상 계열',
        brand: '브랜드 색상의 기초',
        neutral: '중성색 기초',
      },
      foundationLabels: {
        brand: '브랜드',
        neutral: '중성',
      },
      families: {
        red: '빨간색 채널',
        vermilion: '붉은색',
        orange: '주황색',
        amber: '호박',
        yellow: '노란색',
        chartreuse: '노란색과 녹색',
        green: '녹색 통로',
        teal: '푸른색/녹색',
        blue: '파란색 채널',
        indigo: '블루',
        violet: '자수',
        magenta: '보라색',
      },
      exportFoundationColors: '기본 색상을 내보내기',
    },
    colorExport: {
      eyebrow: '03 · 내보내기',
      title: '코드 생성',
      description:
        '현재 140개의 기본 색상을 내보냅니다. 이 중 Sematic Theme 매핑된 색상은 포함되지 않습니다.',
      format: '내보내기 형식',
      scaleNaming: '색조명 명명',
      copy: '복사',
      copied: '복사됨',
      copyFailed: '복사 실패, 다시 시도해 주세요.',
      note: '이 내보내기는 현재 기본 색상을 포함할 뿐입니다. 공식적인 Color Semantic Token은 Tokens/Colors 섹션에 위치합니다.',
    },
  },
  tokens: {
    navigation: {
      label: '변수 탐색',
      sidebar: '변수 탭',
      mobileLabel: '모바일 단말기 변수 탐색',
      menu: '변수 디렉터리',
      overview: '개요',
      foundations: '기본값',
      semantic: '의미적 변수',
    },
    overview: {
      title: '토큰 설계',
      description:
        '기본 스케일과 의미 변수는 인터페이스 내의 색상, 포맷팅, 간격 및 동적인 효과를 일관되게 정의합니다.',
      foundationsDescription:
        '재사용 가능한 텍스트 배치, 간격, 크기, 형태, 레벨 및 동영상 효과 등의 요소들입니다.',
      semanticDescription:
        '명시된 캐릭터를 통해, 기본 값이 인터페이스에서 어떤 용도로 사용되는지를 정의합니다.',
      typographyDescription: '글꼴의 캐릭터, 크기, 굵은 정도, 행 높이.',
      layoutDescription: '레이아웃 요소들의 간격과 크기를 결정하는 데 사용됩니다.',
      shapeDepthDescription: '테두리, 둥근 모양, 그리고 밝고 어두운 모드를 사용하는 그림자 레벨.',
      motionDescription: '애니메이션의 길이 척도와 부드러운 움직임 곡선.',
      colorsDescription: '텍스트, 표면, 테두리, 상호작용 및 상태의 색상 및 캐릭터 설정.',
      semanticTypographyDescription: '문서, 제품 인터페이스 및 코드의 레이아웃 역할.',
    },
    colors: {
      title: '의미적 색상',
      description:
        '동일한 의미 체계의 어휘를 사용하여, 두 가지 생산에 활용 가능한 주제로 분석할 수 있습니다. 실제 인터페이스, 상호작용 상태, 정보 피드백, 데이터 시각화 등에서 각각의 캐릭터를 확인할 수 있습니다.',
      semanticRoles: '개 semantic role',
      colorGroups: '색상 그룹',
      resolvedThemes: '해석 주제 세트',
      sourceTitle: '토큰의 출처',
      sourceDescription:
        '아래의 모든 수치는 @virgo-design/tokens에서 직접 분석된 결과입니다. 이 수치들은 인터페이스 레벨, 상호작용 상태, 정보 피드백, 데이터 시각화 등을 포함합니다.',
      previewEyebrow: '의미적 색상',
      previewTitle: '분석된 주제',
      previewDescription:
        '미리보기는 페이지의 밝은/어두운 모드를 따릅니다. “밝은/어두운 비교” 기능을 활성화하면 두 가지 모드를 동시에 확인할 수 있습니다.',
      previewLabel: '의미적 색상 미리보기',
      compareThemes: '빛과 어둠의 대조',
      comparisonLabel: '색상의 의미성: 밝은색과 어두운색의 대비',
      themeLabel: '주제 분석',
      light: {
        title: '라이트',
        description:
          '중성적인 햇빛의 캔버스 표면에서, 그림자를 통해 레벨을 표현하고, 더 진한 색상으로 상호작용을 나타냅니다.',
      },
      dark: {
        title: '다크',
        description:
          '흑연 캔버스는 더 밝은 색상의 윤곽과 연한 색상의 방향을 사용하여 레벨을 표현합니다.',
      },
      groups: {
        interface: '텍스트 · 표면 · 테두 · 아이콘 · 채우기',
        brand: '브랜드 상호작용',
        status: '상태 피드백',
        data: '데이터 시각화',
      },
      interfaceDescription: '실제 제품 인터페이스에서 다섯 가지 의미적 색상의 조합 사용.',
      brandDescription: '주색상, 홀딩, 누르기, 약화, 연결, 전경색 및 초점색을 포함합니다.',
      statusDescription:
        '손실된 상태와 강조된 상태의 조합을 비교해보세요. 색상 값은 직접 Token에서 가져옵니다; 강조된 배경과 텍스트의 경우 WCAG AA 4.5:1 기준을 충족해야 합니다.',
      statusReview: {
        solid: '실색',
        subtle: '부드러운 색상',
        families: {
          success: '성공',
          warning: '경고',
          danger: '위험한 조작',
          info: '정보 · 정보',
        },
        contrast: '대비',
        pass: 'AA는 통과되었습니다.',
        fail: 'AA는 통과되지 않았습니다.',
        unavailable: '평가되지 않음',
        solidUsage: '강한 표면 · 툴팁, 고체 배지, 상태 표시 아이콘',
        subtleUsage: '저강조 지역 · 알림, 상태 카드',
        indicator: '주색 조합 · 악센트/전경색',
        indicatorUsage:
          'accent는 아이콘, 지시점, 확인 테두리에 사용됩니다. foreground과 accent을 조합하여 콤패트한 실제 표시를 만듭니다. 텍스트가 포함된 강조된 영역에는 solid/onSolid를 사용합니다.',
      },
      dataDescription: '분류, 연속성, 그리고 발산색은 데이터 자체를 표현하는 데에만 사용됩니다.',
      workspaceTitle: '설계 검토',
      workspaceMeta: '제품 팀과 공유하기 · 방금 업데이트됨',
      documentTitle: '시맨틱 색상 사용 예',
      documentBody: '의미적 역할은 안정적으로 유지되며, 각 주제들은 다른 기본 색상으로 해석됩니다.',
      documentMeta: '원 정보는 3단계 텍스트를 사용하고, 본문은 2단계 텍스트를 사용합니다.',
      placeholder: '협력자를 초대하세요…',
      save: '초대',
      disabledContent: '아카이브된 프로젝트는 읽기 전용 상태입니다.',
      quickActions: '빠른 조작',
      open: '열기',
      createProject: '프로젝트 생성',
      hover: '정지',
      active: '눌리기',
      selected: '현재 페이지',
      linkExample: '토큰의 출처를 확인하기',
      fill: {
        default: '기본값',
        hover: '정지',
        active: '눌리기',
        selected: '현재 페이지',
        'selected-hover': '선택하고 잠시 클릭한 상태로 두기',
        disabled: '사용 안 함',
      },
      status: {
        success: '게시 성공',
        successMessage: '변경 사항은 모든 사용자에게 공개됩니다.',
        warning: '검사가 필요합니다.',
        warningMessage: '또 다른 두 개의 필드를 처리해야 합니다.',
        danger: '동기화 실패',
        dangerMessage: '다시 연결한 후에 다시 시도해 주세요.',
        info: '새로운 버전 발견',
        infoMessage: '시맨틱 업데이트가 있습니다.',
      },
      data: {
        categorical: '고객 유치 채널',
        sequential: '주간 강도',
        diverging: '순 변화',
        series: '한 시리즈',
        lowHigh: '낮은 수준 → 높은 수준',
        negativePositive: '음수 방향: 왼쪽 → 양수 방향',
        loss: '손실',
        profit: '수익',
      },
      export: {
        eyebrow: '의미학적 도출',
        title: '코드 생성',
        description:
          '직접적으로 공식적인 옅은색과 진한색의 Color Semantic Theme으로 생성된 CSS 커스텀 프로퍼티들입니다.',
        copy: '복사',
        copied: '복사됨',
        copyFailed: '복사 실패, 다시 시도해 주세요.',
        note: '이 파일은 @virgo-design/tokens의 테마를 통해 생성되었으며, Website-local semantic map을 생성하지 않았습니다.',
      },
    },
    typography: {
      title: '의미적 조판',
      description:
        '실제 콘텐츠와 제품 인터페이스의 레벨 구분, 그리고 @virgo-design/tokens에서 직접 해석되는 공식 문서 및 인터페이스의 레이아웃 역할.',
      semanticTypography: {
        eyebrow: '의미적 조판',
        title: '문서와 인터페이스의 의미적 레이아웃',
        description:
          '공식적인 문서와 인터페이스의 캐릭터 참조 레이아웃 기준값은 중복되지 않습니다.',
        workspace: {
          title: '워크스페이스 문서',
          description:
            '앱에서 메모나 공동 작업 문서를 편집할 때와 읽을 때 같은 글자 크기와 줄 높이를 사용합니다.',
        },
        code: {
          title: '코드 정렬',
          description:
            '코드 본문과 설명의 너비는 동일합니다. 명시되지 않은 경우, 글꼴은 그대로 유지됩니다.',
        },
        columns: {
          letterSpacing: '글자 간격',
          role: '의미 토큰',
          fontFamily: '글꼴 종류',
          fontSize: '글씨 크기',
          fontWeight: '글자 크기',
          lineHeight: '행 높이',
        },
        document: {
          title: '문서 편집',
          description:
            '문서의 레벨 구분, 긴 문서의 읽기 및 추가 정보를 위한 포맷 역할에 사용됩니다.',
        },
        ui: {
          title: '인터페이스 레이아웃',
          description:
            '제품 레벨, 컨트롤, 태그 및 고밀도 인터페이스 콘텐츠의 레이아웃 역할에 사용됩니다.',
        },
      },
      compositionPreview: {
        eyebrow: '조합 미리보기',
        title: '실제 편집 환경',
        description:
          '연속적인 문서와 실제 제품 인터페이스에서 조판 레벨, 밀도, 그리고 읽기 속도를 확인하세요.',
        workspace: {
          caption: '홈 랩 · 실험 노트 01',
          title: '문맥 전환 중에는 무슨 일이 일어날까?',
          intro:
            '한 코어에서 두 작업이 실행을 기다린다. 첫 번째 작업이 CPU를 양보하면 두 번째 작업은 어떻게 멈춘 지점에서 다시 시작할까?',
          heading: '멈춘 위치 기억하기',
          body: '커널은 실행을 재개하는 데 필요한 레지스터를 저장한다. 다음에 이 작업이 실행되면 다시 자신의 스택을 사용한다.',
        },
        document: {
          eyebrow: '문서 미리보기',
          title: '문서 계층',
          description:
            '연속적인 문서 및 기사 레이아웃을 통해, 실제 상황에서 제목, 각급 제목, 본문 및 주석을 비교할 수 있습니다.',
          kicker: 'Virgo Design · 토큰',
          titleLargeSample:
            '명확한 시스템 덕분에, 야망이 있는 작업도 여전히 간단하게 진행될 수 있습니다.',
          titleMediumSample: '내구성이 좋은 인터페이스의 포맷 기반 구조 구축',
          lead: '문서에는 눈에 띄는 제목만으로 충분하지 않습니다. 모든 텍스트는 주의를 끌어야 하며, 동시에 읽는 과정이 일관되고 자연스럽게 이루어져야 합니다.',
          heading1: '먼저 계층 구조를 만들고, 그 다음에 장식을 추가합니다.',
          body1:
            '색상, 이미지, 또는 동영상이 페이지에 나타나기 전에, 포맷은 이미 아이디어에 대한 구조를 형성해 두었습니다. 신뢰할 수 있는 포맷 덕분에 독자는 현재 위치와 다음에 주목해야 할 내용을 이해할 수 있습니다.',
          heading2: '콘텐츠가 읽기 속도를 결정하게 하세요.',
          body2:
            '제목은 명확한 읽기의 시작점을 제공해야 하며, 본문은 완전한 설명을 담당해야 합니다. 두 요소의 간격과 비율은 서로 연관되어야 하며, 기계적인 반복은 피해야 합니다.',
          asideKicker: '독서 원칙',
          heading3: '각 단계를 명확하게 유지해야 합니다.',
          body3:
            '동일한 기반은 강력한 시작 부분, 차분한 설명, 그리고 독자가 나중에 다시 찾아볼 세부 사항들을 동시에 지원해야 합니다.',
          heading4: '스캔 작업을 쉽게 수행할 수 있도록 합니다.',
          body4:
            '명확한 제목의 계층 구조 덕분에, 사람들은 한눈에 전체 문서의 구조를 파악할 수 있습니다.',
          heading5: '단락을 편안하게 유지해 주세요.',
          body5:
            '본문에는 충분한 호흡 공간이 필요합니다. 그래야만 지속적이고 집중된 읽기를 할 수 있습니다.',
          heading6: '목적에 맞게 주석을 사용하는 것',
          body6:
            '보충 정보는 명확하고 읽기 쉬워야 하며, 동시에 주된 이야기와의 주의를 분산시키지 않아야 합니다.',
          caption: '문서 편집 · 의미론적 편집 토큰으로 분석.',
        },
        ui: {
          eyebrow: '인터페이스 미리보기',
          title: '제품 인터페이스 레벨',
          description:
            '실제 작업 영역 설정 인터페이스를 통해, 표시 내용, 제목, 본문, 태그, 메타 정보, 그리고 컨트롤 텍스트를 비교할 수 있습니다.',
          workspace: '워크스페이스',
          navigation: '작업 영역 설정 탐색',
          overview: '개요',
          members: '멤버들',
          integrations: '통합',
          billing: '청구서',
          sidebarMeta: 'Virgo Design · 팀 요금제',
          settings: '설정',
          pageTitle: '작업 영역 설정',
          pageDescription: '관리 팀의 정보 신원, 접근 권한 및 협업 관련 기본 설정을 관리합니다.',
          save: '변경 사항을 저장합니다.',
          currentWorkspace: '현재 작업 영역',
          workspaceName: 'Virgo Design',
          workspaceMeta: '제품 디자인 · 방금 업데이트됨',
          activeMembers: '활동 중인 멤버들',
          general: '일반적',
          generalDescription: '이 정보는 전체 작업 영역에서 팀 멤버들에게 표시됩니다.',
          workspaceLabel: '작업 영역 이름',
          workspaceHint: '내비게임, 초대장, 링크 공유 기능에서 표시됩니다.',
          slugLabel: '작업 영역 웹사이트 주소',
          slugHint: 'virgo.design/workspaces/virgo-design',
          accessTitle: '멤버 방문',
          accessDescription:
            '새로운 멤버들은 자신이 맡은 역할에 따라 설정된 권한과 함께 작업 영역에 추가됩니다.',
          private: '사유',
          restricted: '초대가 필요합니다.',
        },
      },
    },
    foundations: {
      typography: {
        title: '조판 크기',
        description: 'Virgo Design의 글꼴, 글자 크기, 글자 두께 및 줄 간격의 기본 규정.',
        fontFamily: '글꼴 캐릭터',
        fontResources: '글꼴 자원 및 다국어 미리보기를 확인합니다.',
        fontFamilyDescription:
          'Virgo Design의 공식 Sans와 Mono 글꼴 버전 및 그에 대한 롤백 스택 정보.',
        fontFamilyRoles: {
          sans: 'Sans',
          mono: 'Mono',
        },
        fontFamilyStack: '글꼴 스택',
        fontFamilySpecimen: 'Virgo Design\n자연스럽게 쓸 수 있는 도구를 만드세요.',
        fontSize: '글씨 크기',
        fontWeight: '글자 크기',
        fontWeights: {
          regular: '일반적인',
          medium: '보통',
          semibold: '반굵은체',
          bold: '굵은체',
        },
        lineHeight: '행 높이',
        lineHeightDescription: '기본 스케일 · 현재 4단계 행 높이 토큰 및 그 정확한 수치.',
        lineHeightSample: {
          first: '기본 재료',
          second: '조합 가능한 상태를 유지하세요.',
        },
      },
      layout: {
        title: '간격과 크기',
        description:
          '간격은 요소들 사이의 거리를 조절하는 것이고, 크기 조절은 객체 자체의 크기를 조절하는 것입니다.',
        spacing: '간격',
        spacingDescription: '내부 여백, 외부 여백, 간격 및 공간의 리듬에 사용되는 기본 값입니다.',
        sizing: '크기',
        sizingDescription:
          '미래의 아이콘, 컨트롤, 프로필 이미지 및 드래그 가능한 포인트를 위한 원본 크기입니다.',
        preview: {
          eyebrow: '크기 미리 보기',
          title: '크기 미리 보기',
          description:
            '중립적인 공간과 크기의 예시를 통해, 현재의 간격과 크기의 기준을 직관적으로 확인할 수 있습니다.',
          sample: '내용',
          spacing: {
            title: '간격',
            description:
              '내부 여백과 간격의 예시를 통해, 단일 기본 값과 그 조합 관계를 보여줍니다.',
            padding: '내부 여백 비교',
            gap: '간격 비교',
            combinations: '간격 조합',
            combinationValues: '내부 간격: {{padding}} · 간격: {{gap}}',
          },
          sizing: {
            title: '크기',
            description:
              '다음 예시는 크기 관계를 보여주기 위한 것이며, 공식적인 컴포넌트의 의미를 정의하는 것은 아닙니다.',
            heights: '높이 비교',
            icons: '클래스 아이콘의 크기 비교',
            objects: '소형 객체의 크기 비교',
            mediumLargeObjects: '중형 및 대형 객체의 크기 비교',
          },
        },
      },
      shapeDepth: {
        title: '형태와 계층 구조',
        description:
          '표면을 구성하는 테두리, 둥근 모양, 그리고 주제에 맞게 조정되는 레벨별 재료들에 사용됩니다. 이러한 컴포넌트들은 컨텐츠에 할당되지 않습니다.',
        borderWidth: '테두리의 너비',
        borderStyle: '테두리 스타일',
        radius: '둥근 모양',
        elevation: '층차',
        elevationDescription:
          '6단계로 나뉜 안정적인 깊이 레벨. 구체적인 그림자 표현은 현재 주제에 따라 조정됩니다.',
        preview: {
          eyebrow: '크기 미리 보기',
          title: '크기 미리 보기',
          description:
            '중립적인 경계선과 곡면 예시를 통해, 현재의 테두와 곡면의 기본적인 특성을 직관적으로 확인할 수 있습니다.',
          disclaimer:
            '다음 예시는 크기 관계를 보여주기 위한 것이며, 공식적인 컴포넌트의 의미를 정의하는 것은 아닙니다.',
          border: {
            title: '테두리',
            description: '동일한 형태에서 테두의 너비와 스타일을 비교해 보세요.',
            widths: '테두리의 너비 비교',
            styles: '테두리 스타일 비교',
          },
          radius: {
            title: '둥근 모양',
            description:
              '소형 및 중형 객체에서 둥근 모서리의 곡률을 비교하고, 완전한 둥근 모서리를 별도로 표시합니다.',
            small: '작은 크기의 둥근 모양',
            medium: '중형 표면의 둥근 모서리',
            full: '완전한 둥근 모양',
          },
        },
        depthPreview: {
          eyebrow: '크기 미리 보기',
          title: '층차',
          description:
            '중립적인 예시를 통해, 여섯 단계의 안정성 레벨이 현재 주제 하에서 어떻게 나타나는지를 직관적으로 보여줍니다.',
          disclaimer:
            '다음 예시는 크기 관계를 보여주기 위한 것이며, 공식적인 컴포넌트의 의미를 정의하는 것은 아닙니다.',
          elevation: {
            title: '층차',
            description:
              '동일한 중립적인 표면들을 비교해보세요. 단, 오직 테마를 인식하는 부분만이 변경된 경우에 대해서만 말입니다.',
            scale: '층차 비교',
            layered: '층별 구조 비교',
          },
        },
      },
      motion: {
        title: '동적인 효과',
        description:
          '간소화된 길이와 부드러운 애니메이션 자료들입니다. 웹사이트 내의 애니메이션 효과는 여전히 기본적인 동작 효과에 해당하지 않습니다.',
        duration: '시간의 척도',
        durationDescription:
          '공유된 시간 척도를 통해, 여섯 단계의 지속 시간을 직접 비교할 수 있습니다.',
        easing: '연속적인 곡선',
        easingDescription:
          '각 곡선은 동일한 시간과 진행 상황을 나타내는 축을 사용하여, 직접 비교하기 쉽습니다.',
        disclaimer:
          '다음 예시는 시간적 구간과 동영상 효과만을 보여주며, 상호작용에 대한 의미는 명시되지 않았습니다.',
        axes: {
          time: '시간',
          progress: '진행 상황',
        },
      },
    },
  },
  examples: {
    standalone: {
      label: '{{id}} 예시',
    },
    steps: {
      copy: {
        title0: '단계',
        description0:
          '순서 있는 절차를 보여주며, 업무 담당자의 진행 상황과 선택 가능한 단계별 작업을 명확히 설명합니다.',
        stage1: '생성하기',
        stage2: '탐색하기',
        stage3: '내보내기',
        task1: '기본 색상을 선택합니다.',
        task2: '색조 비교',
        task3: '색상판 복사',
        label: '색상 워크플로우',
      },
    },
    carousel: {
      copy: {
        title0: '내용과 완전한 예시 영역',
        description0:
          '경쾌한 내용은 loop, autoPlay, interval을 사용합니다. 전체 페이지에서는 wheel과 stackBelow을 사용합니다. 전환 시 초안 상태를 유지하며, 현재 페이지가 아닐 경우 상호작용이 불가능합니다. 방향키는 입력란을 제어하지 않고, 시점을 조절하는 데만 사용됩니다. 포인트가 잠재적 상태일 때는 회전이 멈추며, Playback을 사용하여 원활하게 중단할 수도 있습니다.',
        highlights: '예시 지역 선정',
        highlightTitle: '내용은 당신이 결정합니다.',
        highlightBody: '다양한 예시 내용들은 동일한 탐색 구조를 사용합니다.',
        editor: '대화형 예시 영역',
        project: '항목 예시 영역',
        team: '그룹화 예시 영역',
        draft: '초안 {{index}}',
        initialDraft: '계속 보관하고 있는 원고',
        preserved: '필드를 수정한 후 전환하여 다시 돌아오면, 입력된 내용이 유지됩니다.',
        slide: '{{index}}페이지로 이동합니다.',
      },
    },
    collapsible: {
      copy: {
        title0: '펼치기 및 접기',
        description0:
          '콘텐츠 동작="collapse" 콘텐츠의 자연스러운 높이를 부드럽게 전환합니다. 접혀진 상태에서는 컨트롤을 사용할 수 없으며, 동적 효과를 줄이는 설정을 준수합니다.',
        trigger: '색상 세부 정보',
        content: '내용을 펼쳐서 일반 문서 영역을 유지합니다.',
      },
    },
    timeline: {
      copy: {
        created: '사건 A',
        createdHint: '예시 이벤트 설명.',
        review: '사건 B',
        reviewHint: '추가적인 사건 설명입니다.',
        release: '사건 C',
        title0: '사건과 시간',
        description0: '원본 목록과 time의 의미는 읽기 순서를 유지합니다.',
        title1: '콤팩트 커스텀 표시기',
        description1: '기존의 아이콘들을 조합하여 시계열을 표시합니다.',
      },
    },
    calendar: {
      copy: {
        selected: '선택된 날짜',
        month: '달을 표시합니다.',
        title0: '현지화된 월별 안내서',
        description0: '포인트 네비게이션은 날짜를 선택하지 않습니다.',
        title1: '범위 및 사용 불가일',
        description1: '제어 가능한 달별 내비게이션 및 사용할 수 없는 주말.',
        title2: '기본 달력 패널',
        description2:
          '컨테이너로 가득 찬 달력 패널입니다. 연도와 월을 선택할 수 있으며, 월별 보기와 연도별 보기를 전환할 수 있습니다.',
      },
    },
    datePicker: {
      copy: {
        title2: '날짜 범위',
        description2:
          '두 개의 인접한 달들은 같은 날짜 범위를 공유합니다. 또한, 시작일과 끝일을 직접 입력할 수도 있습니다.',
        rangeLabel: '생성 시간 범위',
        endDate: '종료일',
        rangeHint:
          '먼저 시작일을 선택한 후, 종료일을 선택합니다. 두 번째로는 완료할 범위를 선택합니다.',
        label: '마감일',
        hint: '2026년 10월부터 12월까지의 기간을 선택하세요.',
        readonly: '읽기 전용된 날짜',
        disabled: '비활성화된 날짜',
        title0: '캘린더 플로터에 입력하기',
        description0: '원본 날짜 입력과 달력 선택은 동일한 값을 공유합니다.',
        title1: '읽기 전용 및 비활성화된 날짜',
        description1: '전체 선택 상자도 Field 상태를 계승합니다.',
      },
    },
    timePicker: {
      copy: {
        label: '시작 시간',
        hint: '오프닝 시간: 09:00–18:00. 현지 시간으로, 시간대 변환이 이루어지지 않습니다.',
        seconds: '초 단위로 표시되는 시간',
        readonly: '읽기 전용 시간',
        disabled: '비활성화된 시간',
        title0: '현지 시간과 정확성',
        description0: '값은 HH:mm 형식을 사용하며, 원본의 min/max/step 정보는 그대로 유지됩니다.',
        title1: '초와 필드 상태',
        description1:
          'showSeconds와 선택적인 초기화/완료 기능을 사용하여, 원본 step 설정을 통해 정확도를 조절할 수 있습니다.',
      },
    },
    colorPicker: {
      copy: {
        simple: '간단한 색상 선택기를 열어보세요.',
        title3: '간단한 HEX 패널',
        description3: '내장된 콤패트 패널을 통해, 채도, 밝기, 색상, HEX 편집 기능을 제공합니다.',
        value: '색상 값을 불러오는 도구를 열기',
        swatch: '색상 블록 색상을 선택하는 도구를 열어보세요.',
        opacity: '불투명도',
        format: '색상 형식',
        red: '빨간색 채널',
        green: '녹색 통로',
        blue: '파란색 채널',
        title2: '색상 블록과 색상 값 트리거',
        description2: '두 가지 트리거는 HEX/RGB 편집, 색상 및 불투명도 조절 기능을 공유합니다.',
        open: '색상을 선택하기 위한 도구를 열어보세요.',
        panel: '색상 선택기',
        hex: 'HEX 색상',
        saturation: '채도',
        brightness: '밝기',
        hue: '색상',
        label: '강조 색상',
        hint: '내장된 패널이나 사전 설정된 색상 팔레트에서 색상을 선택합니다.',
        readonly: '읽기 전용 색상',
        disabled: '비활성화된 색상',
        title0: '색상 패널과 색상판',
        description0: 'HEX 값은 내장된 패널, 색상 값 트리거, 색상판과 연결됩니다.',
        title1: '크기와 읽기 전용 상태',
        description1: '필드 상태는 원본 색상 선택 및 색상판 변경을 방지합니다.',
      },
    },
    slider: {
      copy: {
        label: '음량',
        hint: '방향키를 사용하여 조절할 수 있으며, Home과 End 버튼은 범위의 끝점에 도달합니다.',
        step: '단계 길이는 2입니다.',
        readonly: '오직 음성량만을 고려함',
        disabled: '음량을 비활성화합니다.',
        title0: '제어 가능한 수치',
        description0: '수치값의 변동은 예시 관리 방식으로 이루어집니다.',
        title1: '걸음과 상태',
        description1: '원시 범위 제한 및 읽기 전용/비활성화 기능의 조합입니다.',
        title2: '범위 및 범위 내 값',
        description2:
          '두 개 또는 세 개의 순서 있는 슬라이더가 있으며, 각 슬라이더는 인접한 값의 키보드 제한을 준수합니다.',
        minimum: '최소값',
        current: '현재',
        maximum: '최대값',
        interval: '범위',
        bounded: '구간 내 값',
      },
    },
    dialog: {
      copy: {
        editWorkspace: '예시 영역 편집',
        workspaceSettings: '예시된 설정 영역',
        updateTheNameShownThroughoutVirgoDesign: '예시 값을 업데이트합니다.',
        workspaceName: '예시 지역 이름',
        cancel: '취소',
        saveChanges: '변경 사항을 저장합니다.',
        open: '열기',
        dialog: '대화상자',
        chooseTheSmallestDialogThatComfortablyFitsTheTask:
          '작업을 편안하게 수행할 수 있는 최소한의 대화상자를 선택하세요.',
        dialogContentScalesWithoutChangingItsBehavior:
          '대화상자의 내용은 크기에 따라 변하지만, 동작은 일관됩니다.',
        done: '완료',
        dialogSizes: '대화상자 크기',
        smallMediumAndLargeDialogsShareTheSameAnatomyAnd:
          '소형, 중형, 대형과 같은 대화상자는 모두 동일한 구조와 동작을 가지고 있습니다.',
        formDialog: '폼 대화상자',
        controlledStateLetsFormSubmissionCloseTheDialogAfterHandling:
          '제어된 상태에서는 양식 작업이 완료된 후 대화상자를 닫을 수 있습니다.',
        openDialog: '대화상자를 열기',
        inviteCollaborators: '항목 확인',
        shareThisWorkspaceWithPeopleOnYourTeam:
          '이 대화상자는 예시 텍스트와 컨트롤을 포함하고 있습니다.',
        invitationsUseEachCollaboratorSWorkspaceEmailAddress:
          '컨트롤과 그 설명은 연관되어 있습니다.',
        continue: '계속하세요',
      },
      details: {
        virgoWorkspace: '예시 값',
      },
    },
    drawer: {
      copy: {
        closeDrawer: '서랍을 닫습니다.',
        openInspectorAnatomy: '검사기 구조를 열어보세요.',
        inspectorAnatomy: '검사기 구조',
        scrollTheBodyToReviewAllFields: '텍스트를 스크롤하여 모든 필드를 확인하세요.',
        inspectorField: '검사기 필드',
        aDetailForTheCurrentSelection: ': 현재 선택된 항목의 상세 정보.',
        cancel: '취소',
        done: '완료',
        editWorkspace: '예시 영역 편집',
        workspaceDetails: '예시 지역 상세 정보',
        updateTheNameShownThroughoutTheWorkspace: '예시 영역에 표시되는 이름을 업데이트합니다.',
        workspaceName: '예시 지역 이름',
        saveChanges: '변경 사항을 저장합니다.',
        workspace: '예시 영역:',
        openNonModalInspector: '비모달 검사기를 열어보세요.',
        inspector: '검사기',
        theCanvasRemainsAvailableBehindThisPanel:
          '이 패널 뒤쪽의 캔버스는 여전히 상호작용이 가능합니다.',
        inspectTheSelectionWithoutAModalOverlay: '모달 오버레이 없이 선택 항목을 확인합니다.',
        canvasAction: '캔버스 조작',
        canvasActions: '캔버스 조작 횟수:',
        open: '열기',
        a: 'A',
        panelEnteringFromThe: '패널이 들어가는 위치:',
        edge: '모서리.',
        drawerBehaviorFocusAndDismissalComeDirectlyFromTheDialog:
          '드로어의 동작, 초점, 그리고 닫기는 Dialog 프리미티브를 직접 재사용합니다.',
        screenEdges: '화면의 가장자리',
        eachDrawerIsIndependentlyTriggeredFromOnePhysicalEdge:
          '각 서랍은 물리적인 가장자리에서 독립적으로 작동할 수 있습니다.',
        panelSizes: '패널 크기',
        sideDrawersUseWidthTopAndBottomDrawersUseHeight:
          '측면 서랍의 사용 폭은 상단 및 하단 서랍의 사용 높이와 일치해야 합니다.',
        scrollableBody: '스크롤 가능한 본문',
        headerAndFooterStayStableAroundAnIndependentlyScrollingBody:
          '제목 부분과 하단은 본문 주변을 고립된 상태로 스크롤링할 수 있도록 안정적으로 유지됩니다.',
        controlledForm: '제어 가능한 폼',
        saveHandlesTheFormAndThenClosesThisDrawerOnly:
          '먼저 저장된 폼을 처리한 후, 이 드레이어를 닫으세요.',
        nonModalInspector: '비모달 검사기',
        keepTheSurroundingWorkspaceDirectlyInteractive:
          '주변 예시 영역의 직접적인 상호작용을 유지합니다.',
        openSettings: '설정을 열기',
        workspaceSettings: '예시된 설정 영역',
        configurePreferencesForThisWorkspace: '이 예시 영역의 설정을 구성합니다.',
        compactNavigation: '콤팩트 네비게이션',
        useLessSpaceForPrimaryNavigation: '주된 탐색 메뉴가 차지하는 공간을 줄입니다.',
        save: '저장',
      },
      details: {
        virgoWorkspace: '예시 값',
        valueDrawer: '{{v0}} 서랍',
      },
    },
    popover: {
      copy: {
        clickForDetails: '상세 정보 보기 클릭',
        projectNotes: '항목 메모',
        useTabToMoveThroughControlsAndEscapeToReturn:
          'Tab 키를 사용하여 컨트롤 간에 이동하세요. Escape 키를 사용하면 원래 위치로 돌아갑니다.',
        previewNote: '예비 검토 메모',
        addANote: '메모 추가',
        done: '완료',
        workspaceProfile: '예시 지역 상세 정보',
        vd: 'EX',
        aCustomAvatarTriggerRenderedWithoutVirgoButton:
          '사용자 정의 프로필 아이콘 트리거를 통해 렌더링되며, Virgo Button을 사용하지 않습니다.',
        disabledPopover: '비활성 팝오버',
        unavailable: '사용 불가',
        editWorkspace: '예시 영역 편집',
        editWorkspaceSettings: '예시 지역 설정 편집',
        workspaceSettings: '예시된 설정 영역',
        workspaceName: '예시 지역 이름',
        notifyWorkspaceMembers: '예시 옵션을 활성화합니다.',
        cancel: '취소',
        saveChanges: '변경 사항을 저장합니다.',
        workspace: '예시 영역:',
        nextControl: '다음 컨트롤',
        hoverForDetails: '정지하여 세부 정보를 확인하세요.',
        sharingSettings: '예시 설정',
        sharingSettingsPanel: '예시 설정 패널',
        sharing: '예시',
        visibility: '가시성:',
        changeVisibility: '가시성 변경',
        twelvePopoverPlacements: '12개의 팝업 위치',
        scrollOrResizeToSeeThePanelFollowItsTrigger:
          '크기를 조절하거나 스크롤하여 확인할 때, 패널이 트리거에 따라 함께 이동합니다.',
        clickDetails: '상세 정보 클릭',
        aNonModalPanelStaysConnectedToItsTrigger:
          '비모달 패널은 해당 트리거와 계속 연결된 상태로 유지됩니다.',
        hoverDetails: '잠시 멈춰 있는 세부 정보',
        theRootPreventsDisclosureWhileDisabled: '비활성화 시 루트 노드는 확장되지 않습니다.',
        customTrigger: '사용자 정의 트리거',
        aNativeButtonForwardsAllTriggerPropsAndRef:
          '원본 버튼은 모든 트리거 속성과 ref를 전달합니다.',
        editInContext: '현재 위에서 편집하기',
        saveUpdatesTheExampleSOwnStateAndReturnsFocus:
          '업데이트된 상태를 저장하고, 포커스를 트리거로 돌려줍니다.',
        placementAndOffset: '위치와 오프셋',
        twelvePositionsWithA12pxOffsetAndOptionalArrow:
          '12개의 위치, 12px의 오프셋 및 선택 가능한 화살표가 포함됩니다.',
        nestedMenu: '중첩합 메뉴',
        escapeClosesTheChildMenuBeforeItsParentPanel:
          'Escape 키를 누르면, 자식 메뉴가 부모 패널보다 먼저 닫힙니다.',
        workspaceDetails: '예시 지역 상세 정보',
        aSharedSpaceForYourTeamSDesignsComponentsAnd: '제목과 설명이 포함된 예시 내용입니다.',
        gotIt: '알았어요',
      },
      details: {
        virgoWorkspace: '예시 값',
        private: '사유',
        team: '그룹화',
        public: '공개',
      },
    },
    tooltip: {
      copy: {
        workspaceSettings: '예시된 설정 영역',
        openWorkspaceSettings: '예시 지역 설정을 열어보세요.',
        settingsOpened: '개봉 횟수 설정:',
        toggleDetails: '세부 정보 전환',
        theDescriptionChangesWithoutClosingTheTooltip:
          '원위치 변화에 대한 설명을 제공합니다. 팝업을 닫지 마세요.',
        aLittleMoreContext: '더 많은 맥락 정보',
        moveIntoThisTextToKeepReading: '이 텍스트 영역에 텍스트를 입력한 후 계속 읽으세요.',
        aCustomCursorAnOrdinaryTooltip: '사용자 정의 커서와 일반 Tooltip.',
        copyLink: '링크 복사하기',
        copyAShareableLink: '복사된 링크는 공유할 수 있습니다.',
        customViolet: '사용자 정의 보라색',
        customBackgroundAndForeground: '배경색과 전경색을 직접 지정합니다.',
        rtlPreview: 'RTL 미리보기',
        workspaceDetails: '작업 공간 · 예시 영역 상세 정보',
        disabledTooltip: '사용 금지 알림',
        unavailable: '사용 불가',
        changingDescription: '동적 설명',
        instantPreview: '즉시 미리 보기',
        noHoverDelayForThisExample: '이 예시에서는 하이ल드라이트가 없습니다.',
        showArrow: '화살표 표시',
        twelveTooltipPlacements: '12개의 팁 위치',
        tooltip: '팁:',
        smallTooltip: '작은 팁들',
        compactDescription: '축소된 설명',
        mediumTooltip: '중형 팁',
        defaultDescription: '기본 설명',
        smoothTransition: '부드러운 전환',
        exploreYourWorkspace: '예시 영역을 탐색해 보세요.',
        description: '설명',
        cursorIntegration: '커서 통합',
        theCursorProviderOwnsTheCustomVisualAndEnablesPointer:
          '커서 제공자 설정을 통해 사용자 정의 시각적 표현을 설정하고 포인터 추적 기능을 활성화시킬 수 있습니다. 툴팁 기능은 기존의 API를 그대로 유지합니다.',
        hoverAndFocus: '잠시 멈추기와 초점 맞추기',
        keyboardFocusOpensImmediatelyEscapeDismissesTheDescription:
          '키보드가 자동으로 활성화되며, Escape 키를 사용하여 설명을 종료할 수 있습니다.',
        noHoverDelay: '잠시 멈추는 데 따른 지연 없음',
        optIntoImmediatePointerFeedback: '즉시 피드백 기능을 활성화합니다.',
        disableOnlyTheDescriptiveOverlay: '설명 슬레이트만 비활성화합니다.',
        smoothHandoff: '부드럽게 전환하기',
        moveBetweenTheButtonsWithoutARepeatedHoverDelay:
          '버튼들 사이를 이동할 때, 반복적으로 하이ल드를 할 필요가 없습니다.',
        placementAndArrow: '위치와 화살표',
        thePublicArrowOptionRemainsIndependentOfPlacement:
          '공개된 화살표 옵션은 위치와는 독립적입니다.',
        semanticTones: '의미적 색조',
        eachSemanticSolidHasACorrespondingOnSolidForeground:
          '각각의 의미적 순색에는 해당하는 on-solid 전경이 있습니다.',
        customTone: '사용자 정의 색상',
        setTheBackgroundAndForegroundTogetherUsingExistingPaletteTokens:
          '기존의 팔레트 토큰들을 사용하여 배경과 전경을 함께 설정합니다.',
        realControl: '실제 컨트롤',
        theTooltipDescribesAnActionWithoutConsumingIt:
          '팁은 작동 방식을 설명할 뿐, 작동을 방해하지 않습니다.',
        changingContent: '동적 콘텐츠',
        theDescriptionGrowsWhileOpenTheTimerIsOwnedAnd:
          '설명: 열렸을 때 성장하며, 타이머는 이 예시를 통해 생성 및 정리됩니다.',
        logicalDirection: '논리적 방향',
        aLocalRtlContextResolvesLogicalStartAlignment:
          '국부 RTL 컨텐츠 해석 로직은 시작 위치에 맞춰 작동합니다.',
        contentSizes: '콘텐츠 크기',
        descriptionSizeIsIndependentOfTheTriggerButtonSize:
          '설명된 크기는 트리거 버튼의 크기와는 독립적입니다.',
        feedbackOnActivation: '활성화 피드백',
        keepTheDescriptionOpenWhileItsActionLabelChanges:
          '작업 태그가 변경될 때, 설명은 계속 열려 있습니다.',
        hoverOrFocusMe: '여기에 고정하거나 초점을 맞추세요.',
        smallDetailsRightWhereYouNeedThem: '필요한 위치에 세부 정보를 제공합니다.',
      },
      details: {
        hideDetails: '세부 정보 숨기기',
        showDetails: '상세 정보 표시',
        workspaceDetailsAreReadyTheTooltipKeepsItsArrowConnected:
          '예시 영역의 세부 정보가 준비되었습니다. 설명이 길어질 경우, 푸시 화살표가 여전히 연결된 상태를 유지합니다.',
        workspaceDetails: '예시 지역 상세 정보',
        overview: '개요',
        members: '항목',
        activity: '활동',
        settings: '설정',
      },
    },
    toast: {
      copy: {
        dismissNotification: '메시지 종료',
        show: '표시',
        statusNotifications: '상태 메시지',
        notification: '메시지 #',
        usesSemanticStatusTokens: '문맥적 상태 토큰을 사용합니다.',
        positionedNotifications: '위치 메시지',
        thisExamplePositionsItsViewportInsideTheCanvas:
          '이 예시에서는 시점을 캔버스 내부에 위치시킵니다.',
        addTwoToasts: '두 개의 메시지를 추가하세요.',
        stackedNotifications: '중첩 메시지',
        hoverOrFocusToPauseItsTimer:
          '잠시 멈추거나 초점을 맞추는 동작은 타이밍을 일시 중단시킬 수 있습니다.',
        archiveWithUndo: '아카이브 및 취소 기능 지원',
        archiveNotifications: '아카이브 메시지',
        documentArchived: '문서가 아카이브되었습니다.',
        youCanUndoThisAction: '이 작업을 취소할 수 있습니다.',
        undo: '철회',
        statusVariants: '상태 변형',
        semanticStatusAndLiveAnnouncementsInALocalPreviewViewport:
          '로컬 미리보기 시점에서의 의미 상태와 실시간으로 전송되는 정보입니다.',
        actionAndDismissal: '작동 및 종료',
        theApplicationOwnsTheUndoActionAndReplayControl:
          '애플리케이션은 취소 작업과 다시 시연하는 기능을 처리합니다.',
        stackingAndTimers: '쌓기와 시간 측정',
        hoverOrFocusAToastToPauseOnlyItsRemaining:
          '특정 메시지를 고정하거나 집중시킴으로써, 해당 메시지의 남은 재생 시간만 일시 중단됩니다.',
        viewportPlacement: '시야 위치',
        aPositionedPreviewCanvasContainsAllSixViewportPlacements:
          '위치 가이드 캔버스는 모든 여섯 개의 시점 위치를 포함합니다.',
        yourDocumentMovedToTheArchive: '문서가 아카이브로 이동되었습니다.',
      },
      details: {
        notification: '메시지',
        documentIsArchived: '문서가 아카이브되었습니다.',
        documentIsInYourWorkspace: '문서가 예시 영역에 위치해 있습니다.',
      },
    },
    floatingAction: {
      copy: {
        settingsUnavailable: '설정이 사용할 수 없음',
        quickActions: '빠른 조작',
        openDashboard: '보기 A를 열기',
        showHelp: '도움말을 표시합니다.',
        selected: '선택된:',
        actionVariants: '작동 방식의 변형',
        fourEmphasisLevelsUseTheSameCircularActionAnatomy:
          '네 가지 강조 수준은 동일한 원형 조작 구조를 공유합니다.',
        disabledAction: '비활성화된 작업',
        theDisabledStateStaysVisibleButCannotExecuteAnAction:
          '비활성 상태일 때는 보이는데, 작업을 수행할 수는 없습니다.',
        controlledActionGroup: '제어 가능한 작업 그룹',
        choosingAnActionUpdatesLocalFeedbackAndClosesThisGroup:
          '이 작업을 선택하여 부분적인 피드백을 업데이트하고, 이 작업 그룹만을 비활성화합니다.',
        expansionDirections: '전개 방향',
        placementChoosesWhereThisActionGroupExpandsRelativeToIts:
          'placement은 작업 그룹이 트리거에 비해 어떻게 배치될지를 결정합니다.',
        help: '도와주기',
      },
      details: {
        chooseAnAction: '제발, 작업을 선택해 주세요.',
        dashboard: '보기 A',
        help: '도와주기',
        toggleValueActions: '{{v0}} 작업을 전환합니다.',
        valueActions: '{{v0}} 작업',
        valueSettings: '{{v0}} 설정',
      },
    },
    command: {
      copy: {
        noMatchingCommands: '일치하는 명령어가 없습니다.',
        openDashboard: '보기 A를 열기',
        switchWorkspace: '예시 영역 전환',
        openPreferences: '환경 설정 열기',
        unavailableCommand: '사용 불가 명령어',
        openCommandPalette: '명령 패널을 열기',
        focusTheButtonThenPressCtrlK: '포인트를 맞추고 나서 ⌘/Ctrl K를 누르세요.',
        searchCommandPalette: '검색 명령 패널',
        typeACommand: '명령어를 입력하세요…',
        selected: '선택된:',
        prefixFilter: '접두사 필터링',
        tryPref: 'option-b를 시도해보세요…',
        noPrefixMatch: '일치하는 접두사가 없습니다.',
        searchInlineCommands: '검색 행 내 명령어',
        searchCommands: '검색 명령어…',
        inlineCommandList: '내부 명령어 목록',
        searchByLabelOrKeywordTheSelectedValueIsLocal:
          '태그나 키워드로 검색하세요. 선택된 값은 부분적인 피드백으로 사용됩니다.',
        dialogPalette: '대화상자 명령판',
        focusThisExampleThenPressCtrlKOrUseIts:
          '이 예제에 집중한 후 ⌘/Ctrl K를 누르거나 버튼을 사용하세요.',
        customFilter: '사용자 정의 필터링',
        matchTheBeginningOfEachCommandValue: '각 명령어 값의 시작 부분과 일치합니다.',
        heroCommandSearch: '주스타일 명령어 검색',
      },
      details: {
        workspace: '예제',
        settings: '설정',
        noCommandSelected: '아직 명령을 선택하지 않았습니다.',
        none: '없음',
      },
    },
    cursor: {
      copy: {
        hoverOrFocus: '잠시 멈추거나 초점을 맞추기',
        oneTooltipTwoAnchorModes: '하나의 툴팁, 두 가지 앵커 포인트 모드.',
        elementAnchor: '원소 앵커 포인트',
        pointerFollow: '포인터를 따라가기',
        yourOwnVisualTheSamePointerInfrastructure:
          '사용자 정의 시각적 요소, 공용 포인트 기반의 기본 능력.',
        customCrosshair: '사용자 정의 화살표 커서',
        moveYourMouseThroughThisSurface: '마우스를 이 표면 위로 움직여 보세요.',
        aPreciseLittlePointer: '작고 정밀한 시그널 핀',
        viewportCoordinatesUpdateWithoutRenderingThisTree:
          '시야 좌표 업데이트가 필요하므로, 이 컴포넌트 트리를 다시 렌더링할 필요는 없습니다.',
        virgoCursorWithinThisScope: '이 범위 내에서는 Virgo 커서를 사용합니다.',
        outerScope: '외부 범위',
        nativeCursorInThisNestedRegion: '이 중첩된 영역에서는 네이티브 커서를 사용합니다.',
        outsideAllProviders: '모든 제공자 외에는',
        px: 'px',
        a: 'A',
        pxCursorWithContextCloseBehind: 'px 커서로, 문맥을 바로 다음에 배치합니다.',
        moveAcrossTheButtonThenTryTabAndEscape:
          '버튼을 움직인 후, 다시 Tab과 Escape 키를 시도해 보세요.',
        exploreWithYourPointer: '포인터를 사용하여 탐색하기',
        contextThatFollowsYourIntent: '작업과 함께 컨텍스트가 표시됩니다.',
        defaultVirgoCursor: '기본값: Virgo Cursor',
        aSoftGlassPointerWithNativeMouseTargeting:
          '원시 마우스 포지셔닝 기능이 있는 부드러운 유리 포인터입니다.',
        threeSizes: '세 가지 크기',
        small16pxMedium20pxByDefaultAndLarge24pxEach:
          '소형은 16px, 중형은 기본값인 20px, 대형은 24px입니다. 각 크기는 포인터 핫스팟과 일치하도록 설정되어 있습니다.',
        customCursor: '사용자 정의 커서',
        replaceTheVisualAndSetItsPixelHotspot:
          '시각적 요소를 교체하고 픽셀 히트포인트를 설정합니다.',
        providerScope: '프로바이어어 범위',
        nestedScopesOwnTheirPointerDisabledRegionsRestoreTheNative:
          '네임스페이스 관리 기능을 사용하여 각각의 포인터를 관리하며, 비활성화된 영역에서는 원본 커서를 복원합니다.',
        cursorTooltipFollow: '커서와 툴팁이 함께 움직여짐',
        theTooltipConsumesMouseCoordinatesTabStillAnchorsToThe:
          '팝업 메시지에는 마우스 좌표이 사용되며, Tab 키 입력 시에도 버튼이 고정됩니다.',
        elementAnchorVsPointerFollow: '원소 앵커 포인트와 포인터 추적',
        theSameTooltipCompositionWorksInBothModes: '동일한 툴팁 조합은 두 가지 모드를 지원합니다.',
        reusablePointerFeedback: '재사용 가능한 포인터 피드백',
        cursorFollowerAndThePointerStoreAlsoSupportCanvasAnd:
          '커서.Follower와 포인트 저장 기능도 캔버스 및 편집기의 피드백을 지원합니다.',
        followYourCuriosity: '자유롭게 탐험하기',
        aLittleContextCloseBehind: '컨텍스트는 바로 다음에 나옵니다.',
      },
      details: {
        default: '· 기본 설정',
      },
    },
    menuSystem: {
      copy: {
        actions: '작동',
        new: '새로 만들기',
        rename: '이름 변경',
        paste: '붙여넣기',
        export: '내보내기',
        image: '이미지',
        share: '공유',
        copyLink: '링크 복사하기',
        copySelection: '선택 영역 복사',
        delete: '삭제',
        heroDocumentContext: '주 샘플 문서의 맥락',
        document: '문서',
        rightClickHereShiftF10: '여기를 우클릭하세요 · Shift+F10',
        documentActions: '문서 작업',
        heroApplicationActions: '주 샘플 응용 작업',
        file: '파일',
        save: '저장',
        edit: '수정',
        undo: '철회',
        redo: '다시 수행하기',
        view: '보기',
        showToolbar: '도구 모음 표시',
      },
      details: {
        new: '새로 만들기',
        rename: '이름 변경',
        exportPdf: 'PDF 파일 내보내기',
        exportPng: 'PNG 파일로 내보내기',
        exportSvg: 'SVG 파일 내보내기',
        copyLink: '링크 복사하기',
        copySelection: '선택 영역 복사',
        delete: '삭제',
      },
    },
    menu: {
      copy: {
        actions: '작동',
        new: '새로 만들기',
        rename: '이름 변경',
        paste: '붙여넣기',
        export: '내보내기',
        image: '이미지',
        share: '공유',
        copyLink: '링크 복사하기',
        copySelection: '선택 영역 복사',
        delete: '삭제',
        viewOptions: '보기 옵션',
        showGrid: '그리드를 표시합니다.',
        showGuides: '참조선을 표시합니다.',
        grid: '그리드',
        zoomOptions: '크기 조절 옵션',
        zoom: '크기 조절',
        select: '선택기',
        unavailable: '사용 불가',
        actionsAndSubmenus: '아이템 및 하위 메뉴들',
        exploreExportImageEscapeReturnsOneLevelAtATime:
          '탐색 및 내보내기 → 이미지; Escape은 매번 한 층씩 돌아갑니다.',
        checkboxPreferences: '선택 사항 설정',
        aPersistentPreferenceDoesNotCloseTheMenuAfterSelection:
          '지속적으로 적용되는 설정을 선택하면, 메뉴가 닫히지 않습니다.',
        radioPreferences: '단일 선택 선호',
        keepOneSelectedValueInsideAPersistentMenuGroup:
          '지속적으로 열려 있는 메뉴 그룹 중 하나를 선택된 상태로 남겨두세요.',
        menuDensity: '메뉴 밀도',
        rowsInheritTheRootSizeAndActiveTheme:
          '행은 루트 노드의 크기를 현재 주제와 동일하게 유지합니다.',
      },
      details: {
        on: '개봉',
        off: '종료',
        new: '새로 만들기',
        rename: '이름 변경',
        exportPdf: 'PDF 파일 내보내기',
        exportPng: 'PNG 파일로 내보내기',
        exportSvg: 'SVG 파일 내보내기',
        copyLink: '링크 복사하기',
        copySelection: '선택 영역 복사',
        delete: '삭제',
        chooseAnAction: '제발, 작업을 선택해 주세요.',
        chooseAMenu: '메뉴를 선택해 주세요.',
        valueSelected: '{{v0}}을 선택했습니다.',
      },
    },
    contextMenu: {
      copy: {
        canvasPreferences: '캔버스 선호도',
        canvasPreferencesRightClick: '캔버스 선호 · 우클릭',
        snapToGrid: '흡착 그리드',
        showGuides: '참조선을 표시합니다.',
        canvasUnits: '캔버스 단위',
        canvasUnitsRightClick: '캔버스 단위 · 우클릭',
        units: '단위',
        pixels: '픽셀',
        points: '점',
        units9: '단위:',
        actions: '작동',
        new: '새로 만들기',
        rename: '이름 변경',
        paste: '붙여넣기',
        export: '내보내기',
        image: '이미지',
        share: '공유',
        copyLink: '링크 복사하기',
        copySelection: '선택 영역 복사',
        delete: '삭제',
        documentContext: '문서의 맥락',
        document: '문서',
        rightClickHereShiftF10: '여기를 우클릭하세요 · Shift+F10',
        documentActions: '문서 작업',
        objectContext: '객체 컨텍스트',
        rightClickTheTargetOrFocusItAndPressShift:
          '대상을 우클릭하거나, 포커스를 잡은 후 Shift+F10을 누르세요.',
        contextPreferences: '컨텍스트 선호도',
        contextMenusShareThePersistentCheckboxItemModel:
          '컨텍스트 메뉴는 지속적으로 적용되는 체크 박스 항목 모델을 공유합니다.',
        contextUnits: '컨텍스트 단위',
        aNamedRadioGroupSuppliesMutuallyExclusivePreferences:
          '명단 선정팀은 상호 배제적인 선호 사항을 제공합니다.',
      },
      details: {
        on: '개봉',
        off: '종료',
        new: '새로 만들기',
        rename: '이름 변경',
        exportPdf: 'PDF 파일 내보내기',
        exportPng: 'PNG 파일로 내보내기',
        exportSvg: 'SVG 파일 내보내기',
        copyLink: '링크 복사하기',
        copySelection: '선택 영역 복사',
        delete: '삭제',
        noContextActionSelected: '아직 컨텍스트 조작을 선택하지 않았습니다.',
      },
    },
    menubar: {
      copy: {
        actions: '작동',
        new: '새로 만들기',
        rename: '이름 변경',
        paste: '붙여넣기',
        export: '내보내기',
        image: '이미지',
        share: '공유',
        copyLink: '링크 복사하기',
        copySelection: '선택 영역 복사',
        delete: '삭제',
        applicationActions: '응용 작동',
        file: '파일',
        edit: '수정',
        undo: '철회',
        redo: '다시 수행하기',
        copy: '복사',
        view: '보기',
        showToolbar: '도구 모음 표시',
        showGuides: '참조선을 표시합니다.',
        help: '도와주기',
        shortcutLabelsAreDisplayOnlyThisDemoDoesNotBind:
          '단축키 태그는 단지 표시용으로만 사용되며, 이 데모에서는 전역 버튼과 연결되지 않습니다.',
        applicationMenus: '애플리드 메뉴',
        arrowKeysSwitchGroupsItemActionsAndPersistentPreferencesShare:
          '방향키를 사용하여 그룹을 전환할 수 있습니다. 항목의 조작 및 지속적인 효과는 공유 메뉴 프로토콜에 따라 결정됩니다.',
      },
      details: {
        new: '새로 만들기',
        rename: '이름 변경',
        exportPdf: 'PDF 파일 내보내기',
        exportPng: 'PNG 파일로 내보내기',
        exportSvg: 'SVG 파일 내보내기',
        copyLink: '링크 복사하기',
        copySelection: '선택 영역 복사',
        delete: '삭제',
        chooseAnApplicationAction: '제공되는 작업을 선택해 주세요.',
        undo: '철회',
        redo: '다시 수행하기',
        copy: '복사',
      },
    },
    layout: {
      copy: {
        header: '헤더',
        content: '내용',
        footer: '푸터',
        logo: '표시',
        workspaceNavigation: '예시된 네비게이션',
        externalSidebarControlRegion: '외부 사이드바 제어 영역',
        help: '도와주기',
        quickActions: '빠른 조작',
        contentActions: '콘텐츠 조작',
        inspectLayout: '레이아웃 확인하기',
        showTips: '팁 표시',
        floatingSidebar: '고정되지 않은 사이드바',
        floatingNavigation: '고정되지 않은 메뉴',
        menu1: '메뉴 1',
        menu2: '메뉴 2',
        submenu1: '하위 메뉴 1',
        submenu2: '서브메뉴 2',
        menu3: '메뉴 3',
        sidebar: '사이드바',
        groupedSidebarExample: '그룹별 열 예시',
        headerNavigation: '제목 영역 내비게이트',
        overlaySidebarRegion: '캐러스 영역을 덮는 부분',
        rail: '좁은 칸',
        collapsibleSidebarRegion: '접이 가능한 사이드바 영역',
        stickyGroupLabels: '흡착 그룹 태그',
        composeSidebarWithGroupedNavigationAndCssStickyGroupLabels:
          'Sidebar를 그룹별 탐색 및 CSS 스티키 그룹 태그와 결합합니다.',
        headerContentAndFooter: '제목 부분, 내용 및 하단',
        composeSemanticRegionsWithVerticalAndHorizontalLayoutContainers:
          '수직 및 수평 레이아웃을 통해 컨테이너들이 의미 있는 영역을 형성합니다.',
        leftSidebar: '왼쪽 열',
        rightSidebar: '오른쪽 열',
        fullHeightSidebar: '전체 높이 슬로건',
        railAndSidebar: '좁은 칸과 옆 칸',
        placeACompactRailBesideAWiderSidebarBeforeThe:
          '주 내용 영역 앞에는, 좁은 너비의 열과 넓은 너비의 열을 나란히 배치합니다.',
        surfaceRegions: '표면 영역',
        applySurfaceTreatmentsIndependentlyToHeaderSidebarContentAndFooter:
          'Header, Sidebar, Content 및 Footer에 대해 각각 별도의 Surface 스타일을 설정합니다.',
        resizableSidebar: '너비를 조절할 수 있는 사이드바',
        dragTheDividerOrUseTheKeyboardToResizeSidebar:
          '범위 내에서 너비를 조절하고, 아이콘으로 변환된 후, 다시 끌어서 숨기도록 합니다. 그런 다음 Provider 범위 내의 외부 트리거를 통해 다시 불러옵니다.',
        stickyHeader: '타이틀 영역을 흡착하는 기능',
        scrollTheStructureWhileHeaderRemainsPinnedToTheTop:
          '롤링 구조를 사용할 때, 헤더는 롤링 영역의 상단에 유지됩니다.',
        laneBoundary: '레인 경계',
        createASharedSpatialLaneForBreadcrumbDockNavigationAnd:
          'Breadcrumb, Dock, 탐색 및 중첩된 영역을 위한 공유 공간 구역을 생성합니다. 콘텐츠의 너비는 그대로 유지됩니다.',
        logoNavigationAndActions: '표시, 내비게이션 및 조작',
        navigationStaysInsideHeaderWhileSurfaceSelectsItsBackground:
          '내비게이션은 헤더 내에 위치하며, Surface 설정은 배경을 나타냅니다.',
        collapsibleSidebar: '접이 가능한 사이드바',
        navigationAndContainerSizingAreIncludedInThisStandaloneExample:
          '이 독립적인 예시에는 내비게이션 및 컨테이너의 크기가 포함되어 있습니다.',
        externalSidebarControl: '외부 사이드바 제어',
        overlaySidebar: '캐노피드형 사이드바',
        floatingNavigationInsideACanvas: '캔버스 내부의 부동 탐색 기능',
        theSidebarRemainsLocalToItsContainingContentRegionIncluding:
          '캐러스는 해당 콘텐츠 영역 내에만 표시되며, 콤패트 네비게이트와 중첩되는 팝업 패널을 포함합니다.',
        canvasLocalActions: '캔버스 내에서의 조작',
        theLayoutPositionsAStandaloneActionAndAControlledAction:
          '레이아웃은 독립적인 작업과 제어 가능한 작업들을 해당 영역 내에 배치합니다.',
        composition: '조합',
        typicalExamples: '전형적인 예시',
      },
      details: {
        expanded: '확장',
        collapsed: '아이콘 탭',
        hidden: '숨겨짐',
        showSidebar: '쇼 시그니처',
        resizeInstructions:
          '분할선을 내부로 끌어당기면 아이콘탭이 나타나고, 계속 끌어당기면 숨겨질 수 있습니다. 제목 영역의 버튼을 사용하면 기본적인 확장 상태와 224px의 너비로 되돌릴 수 있습니다. 방향키를 사용하여 너비를 조절할 수 있으며, Home과 End 버튼을 사용하여 확장 너비의 최소값과 최대값을 선택할 수 있습니다.',
        expandedWidth: '저장된 펼침 너비 {{width}}px',
        resizeRange: '확장된 크기: 200–320px · 레일의 크기: 48px · 숨겨진 부분의 크기: 0px',
        resizeCommitted: '드래그가 종료되었습니다: {{state}} · 기억할 수 있는 너비: {{width}}px',
        menu1: '메뉴 1',
        menu2: '메뉴 2',
        menu3: '메뉴 3',
        expandSidebar: '사이드바 펼치기',
        collapseSidebar: '사이드바 접기',
        label1: '그룹 1',
        item1: '항목 1',
        item2: '항목 2',
        item3: '항목 3',
        label2: '그룹 2',
        label3: '그룹 3',
        label4: '그룹 4',
        label5: '그룹 5',
        label6: '그룹 6',
        nav01: '나브 01',
        nav02: '내비게이션 02',
        nav03: '내비게이션 03',
      },
    },
    breadcrumb: {
      copy: {
        home: '홈',
        applicationCenter: '그룹 A',
        applicationList: '그룹 B',
        anApplication: '항목 A',
        userIdentifier: '목표 인식',
        users: '항목 수',
        basicHierarchy: '기초 수준',
        theFinalItemIdentifiesTheCurrentPage: '마지막 항목은 현재 페이지를 나타냅니다.',
        itemIcons: '항목 아이콘',
        decorativeIconsAccompanyNormalLinkLabels:
          'decorative icon과 일반적인 링크 태그가 결합되어 있습니다.',
        customSeparator: '사용자 정의 구분 기호',
        changeTheDecorativeSeparatorWithoutChangingNavigationSemantics:
          '디자인 구분 기호를 변경하였지만, 내비게اری의 의미는 변하지 않습니다.',
        dynamicValues: '동적 값',
        runtimeValuesRenderThroughNormalReactChildren:
          '실행 시 값은 일반적인 React 자식 요소를 통해 렌더링됩니다.',
      },
      details: {
        newUser: '새로운 항목',
      },
    },
    dropdown: {
      copy: {
        profile: '예시 상세 정보',
        settings: '설정',
        inviteMember: '항목 확인',
        deleteWorkspace: '예제 영역 삭제',
        clickMe: '여기를 클릭하세요',
        controlledMenu: '제어 가능한 메뉴',
        menu: '메뉴',
        nextControl: '다음 컨트롤',
        moreWorkspaceActions: '더 많은 예시 영역 관련 작업들',
        disabledMenu: '메뉴 비활성화',
        unavailableAction: '사용할 수 없는 조작',
        hoverMe: '여기에 멈추세요.',
        showArrow: '화살표 표시',
        twelvePlacements: '12개의 위치',
        firstMenuItem: '첫 번째 메뉴 항목',
        secondMenuItem: '두 번째 메뉴 항목',
        thirdMenuItem: '세 번째 메뉴 항목',
        save: '저장',
        account: '그룹화',
        disabled: '사용 안 함',
        unavailable: '사용 불가',
        danger: '위험한 조작',
        clickMenu: '메뉴를 클릭하세요.',
        disabledAndDestructiveItemsRetainTheirNativeMenuBehavior:
          '비활성화된 및 파괴적인 항목들은 원본 메뉴 기능을 유지합니다.',
        hoverMenu: '잠시 멈춘 메뉴',
        disabledTrigger: '트리거 비활성화',
        anUnavailableRootPreventsTheMenuFromOpening:
          '루트 노드가 사용할 수 없으면, 메뉴를 열 수 없습니다.',
        placementAndArrow: '위치와 화살표',
        twelvePositionsWithAnArrowThatCanBeDisabledIndependently:
          '12개의 위치가 있으며, 화살표는 개별적으로 끌 수 있습니다.',
        splitButton: '분리 버튼',
        theMainButtonActsItsNeighborOpensRelatedActions:
          '주 버튼은 특정 작업을 수행하고, 인접한 버튼은 관련된 작업을 실행합니다.',
        splitButtonStates: '분열 버튼 상태',
        disabledAndDangerStylesApplyToTheSplitAction:
          'danger 스타일을 사용하는 분리 작업을 비활성화합니다.',
        tooltipOnACustomTrigger: '사용자 정의 트리거에 대한 팝업 메시지',
        composeDescriptiveHelpWithoutNestingButtons:
          '조합된 설명적 도움말을 제공하여, 중첩된 버튼을 피할 수 있습니다.',
        keyboardNavigationAndOpenStateBelongToThisExample:
          '이 예시는 키보드의 탐색 기능과 열림 상태를 관리합니다.',
        menuDensity: '메뉴 밀도',
        fourTriggerSizesCoordinateTheRowAndTypographyDensity:
          '네 가지 트리거의 크기는 행 높이와 조판 밀도를 고려하여 조정됩니다.',
        workspaceActions: '예시적인 조작',
        clickToExplore: '클릭하여 탐색하기',
      },
      details: {
        open: '이미 펼쳐졌습니다.',
        closed: '접혀졌습니다.',
        profileSelected: '예시 세부 정보 선택됨',
        settingsSelected: '설정 선택됨',
        deleteSelected: '삭제 선택됨',
        chooseAnAction: '제발, 작업을 선택해 주세요.',
        nextControlReached: '다음 컨트롤까지 도착했습니다.',
        chooseAPositionedAction: '위치에 맞는 동작을 선택하세요.',
        valueFirstItemSelected: '{{v0}}: 첫 번째 항목이 선택되었습니다.',
        valueSecondItemSelected: '{{v0}}: 두 번째 항목이 선택되었습니다.',
        valueThirdItemSelected: '{{v0}}: 세 번째 항목이 선택되었습니다.',
        saved: '저장되었습니다.',
        accountOpened: '그룹 생성이 활성화되었습니다.',
        dangerActionSelected: '위험한 작업이 선택되었습니다.',
        chooseAnActionToTryTheMenu: '작업을 선택하고, 메뉴를 사용해 보세요.',
      },
    },
    navigationMenu: {
      copy: {
        groupedNavigation: '그룹별 탐색',
        workspace: '예제',
        overview: '개요',
        projects: '항목 수',
        settings: '설정',
        profile: '예시 상세 정보',
        billing: '그룹 B',
        topNavigation: '상단 메뉴',
        home: '홈',
        solution: '그룹 B',
        docs: '문서',
        productNavigation: '중첩된 내비게이션',
        products: '그룹 A',
        cloud: '작업 공간',
        storage: '클라우드 문서',
        ai: '설계 시스템',
        hoverSubmenuNavigation: '잠시 멈춘서브메뉴 네비게이션',
        navigationOne: '내비게이션 일',
        option1: '옵션 1',
        option2: '옵션 2',
        option3: '옵션 3',
        option4: '옵션 4',
        navigationTwo: '내비게이션 2',
        option5: '옵션 5',
        option6: '옵션 6',
        submenu: '하위 메뉴',
        option7: '옵션 7',
        option8: '옵션 8',
        navigationThree: '내비게이션 세',
        preferences: '선호 설정',
        account: '그룹화',
        sectionNavigation: '장목표',
        colors: '색상',
        typography: '조판',
        layout: '레이아웃',
        sectionNavigationWithIcons: '아이콘이 있는 섹션 탐색 기능',
        leftNavigation: '좌측 메뉴',
        dashboard: '보기 A',
        labelRelatedDestinationsWithGroupAndGrouplabel:
          'Group 및 GroupLabel 태그를 사용하여 관련된 목표를 표시합니다.',
        horizontalDestinationLinks: '수평적인 목표 링크.',
        verticalNavigation: '수직 탐색',
        iconsAndADisabledDestinationInAVerticalList:
          '아이콘과 비활성화된 목표들의 수직 목록입니다.',
        segmentedNavigation: '단편적인 내비게이션',
        groupPeerDestinationsWithDecorativeSeparators:
          '디바이더를 사용하여 동일한 레벨의 목표들을 구분합니다.',
        segmentedLinksWithIcons: '아이콘이 있는 세그먼트 링크',
        iconsSupplementDestinationLabels: '아이콘을 추가하여 목표 태그를 보완합니다.',
        verticalHoverSubmenu: '수직으로 고정된 메뉴',
        aThirdLevelSharesTheNormalPointerAndKeyboardNavigation:
          '세 번째 층에서는 일반적인 포인터와 키보드 탐색 모델을 공용합니다. Content의 화살표는 트리거에 연결된 작은 화살표로 표시될 수 있습니다.',
        inlineNestedNavigation: '내부에 포함된 내비게이션',
        disclosureRevealsDestinationsInNormalDocumentFlow:
          '목표가 일반 문서 흐름 내에서 표시됩니다.',
        headerNavigation: '제목 영역 내비게이트',
        about: '정보',
      },
    },
    pagination: {
      copy: {
        basicPagination: '기본 페이지 분할',
        total: '총계',
        pageSize: '각 페이지의 항목 수',
        quickJump: '빠르게 이동',
        paginationAlignment: '페이지 번호 맞춤',
        left: '왼쪽',
        center: '중앙에 위치',
        right: '오른쪽',
        allOptionsPagination: '모든 옵션 페이지 분할',
        page: '페이지 번호',
        itemsPerPage: '각 페이지의 항목 수',
        disabledPagination: '페이지 분할을 비활성화합니다.',
        emptyPagination: '빈 페이지 번호',
        longPagination: '여러 페이지 분할',
        pageSizePagination: '각 페이지의 항목 수, 페이지 분할',
        quickJumpPagination: '빠르게 페이지 전환',
        rangePagination: '범위 페이지 분할',
        textNavigationPagination: '텍스트 내비게이션 페이지 분할',
        totalPagination: '총계 페이지 분할',
        nativePageButtonsRespectCollectionBoundaries:
          '원본 페이지 번호 버튼은 집합의 경계를 따릅니다.',
        morePages: '더 많은 페이지 번호',
        theFirstAndLastPagesRemainVisibleWithBoundedJump:
          '처음 페이지와 마지막 페이지는 항상 표시되며, 이동 절차는 경계를 가집니다.',
        changingThePageSizeReturnsToPageOne: '페이지 수를 변경할 때마다 첫 페이지로 돌아갑니다.',
        enterAValidPageNumberEscapeClearsTheDraft:
          '유효한 페이지 번호를 입력하세요. Escape 키를 사용하면 스크랩을 삭제할 수 있습니다.',
        totalCount: '총 수',
        showTheCollectionCountIndependently: '독립적으로 집합의 총 개수를 표시합니다.',
        itemRange: '항목 범위',
        renderTheVisibleRangeAndTotalWithACallback:
          '콜백을 사용하여 가시성 범위와 총량을 표시합니다.',
        textNavigation: '텍스트 내비게이션',
        replaceDirectionalIconsWithTextLabels: '방향 아이콘을 텍스트 태그로 교체합니다.',
        disabledCollection: '장애를 가진 사람들을 위한 수집품',
        allControlsHonorTheDisabledState: '모든 컨트롤은 비활성화 상태를 따릅니다.',
        emptyCollection: '비어 있는 컬렉션',
        keepAStablePageOneLayoutWithAZeroItem:
          '안정적인 첫 페이지 레이아웃을 유지하세요. 항목 범위는 0입니다.',
        allOptions: '모든 옵션',
        ownBothPageAndPageSizeWhileTogglingTheOptional:
          '페이지 번호와 각 페이지의 항목 수를 관리하며, 선택 가능한 컨트롤을 전환할 수 있습니다.',
        groupAlignment: '그룹 맞춤',
        alignTheWholePaginationGroupWithinItsContainer:
          '전체 페이지 번호 그룹을 컨테이너 내에서 정렬합니다.',
        localizedLabels: '현지화 태그',
        controlVisibleAndAccessibleLabelsTogether:
          '일관된 방식으로 ‘보기 가능’과 ‘장애 없는 접근’ 태그를 표시합니다.',
        referencePagination: '참고 페이지 분할',
      },
      details: {
        valuePagination: '{{v0}} 페이지',
        valueValueOfValueItems: '총 {{v2}}개 중 {{v0}}~{{v1}}개',
        pagination: '페이지 분할',
        previousPage: '이전 페이지',
        nextPage: '다음 페이지',
        pageValue: '{{v0}}페이지',
        jumpBackward5Pages: '5페이지 전진',
        jumpForward5Pages: '5페이지 뒤로 이동',
        pageSize: '각 페이지의 항목 수',
        valueItemsPerPage: '페이지당 {{v0}}개',
        jumpTo: '이동하기',
        page: '페이지',
        selected: '({{count}}개 선택됨)',
        valueItemsInTotal: '총 {{v0}}개',
      },
    },
    tabs: {
      copy: {
        overview: '개요',
        accessibility: '접근성',
        aConciseSummaryOfTheCurrentProject: '현재 항목의 간략한 개요입니다.',
        publicComponentPropsAndCompositionGuidance:
          '공개된 컴포넌트의 속성 및 조합에 대한 지침을 제공합니다.',
        keyboardAndAssistiveTechnologyBehavior: '키보드와 보조 기술 관련 행동들.',
        projectSections: '항목 섹션',
        documents: '문서',
        tab1: '탭 1',
        tab2: '탭 2',
        tab3: '탭 3',
        contentForTheFirstTab: '첫 번째 탭의 내용입니다.',
        contentForTheSecondTab: '두 번째 탭의 내용입니다.',
        contentForTheThirdTab: '세 번째 탭의 내용입니다.',
        sectionsWithDisabledTab: '제한된 태그가 포함된 장들',
        theApiTabIsCurrentlyUnavailable: 'API 탭이 현재 사용할 수 없습니다.',
        unavailableContent: '사용할 수 없는 내용입니다.',
        disabledTabsAreSkipped: '비활성화된 탭은 무시됩니다.',
        openDocuments: '열린 문서',
        editableContentFor: '편집 가능한 내용:',
        noDocumentsAreOpenUseAddTabToCreateOne:
          '열리지 않은 문서입니다. 탭 추가 기능을 사용하여 문서를 생성하세요.',
        settingsSections: '절에 대한 설정',
        account: '그룹화',
        preferences: '선호 설정',
        about: '정보',
        search: '검색',
        profileAndIdentityPreferences: '예시 세부 정보 및 신원 선호 사항.',
        workspaceLevelConfiguration: '예시 지역 수준의 설정입니다.',
        productAndVersionInformation: '이 패널의 예시 내용입니다.',
        searchConfiguration: '검색 설정.',
        projectViews: '항목 보기',
        activity: '활동',
        settings: '설정',
        recentChangesAndActivityAcrossTheWorkspace: '예시 지역의 최근 변경 사항 및 활동들.',
        projectLevelPreferencesAndConfiguration: '항목 단위의 선호 및 설정.',
        linkedPanels: '관련 패널',
        labelsOfDifferentWidthsExerciseTheSelectedIndicator:
          '다양한 너비의 태그들은 선택된 인디케이터를 확인하는 데 사용됩니다.',
        disabledTab: '탭 브라우징 기능 비활성화',
        disabledTabsRemainVisibleButAreSkippedByInteraction:
          '비활성화된 탭은 여전히 보일 수 있지만, 상호작용은 해당 탭을 건너뛴다.',
        horizontalAlignment: '수평 맞춤',
        onlyStartCenterAlignmentChanges: '단순히 start/center의 정렬 위치를 변경할 뿐입니다.',
        decorativeIcons: '디자인 아이콘',
        textLabelsRetainTheAccessibleName: '텍스트 태그는 접근성 용어를 그대로 유지합니다.',
        plainTabs: '플레인 탭',
        compactTabsUseSeparatorsHoverFeedbackAndAColorOnly:
          '콤팩트 태그는 구분자 사용, 홀딩 피드백, 그리고 색상만 변경되는 활성 상태를 특징으로 합니다.',
        cardTabs: '카드 탭',
        documentLikeTabsPreserveNormalTabAndPanelSemantics:
          '문서형 태그는 일반적인 태그 페이지와 패널의 의미를 유지합니다.',
        editableCardTabs: '편집 가능한 Card 탭 페이지',
        addAndRemoveDocumentsWhileKeepingTheAdjacentActiveTab:
          '문서를 추가하거나 제거할 때, 인접한 활성 태그를 유지해야 합니다.',
      },
      details: {
        addDocumentTab: '새로운 문서 탭 추가',
        valueProjectSections: '{{v0}} 항목의 섹션',
        tab1: '탭 1',
        tab2: '탭 2',
        tab3: '탭 3',
        tabValue: '탭 페이지 {{v0}}',
        closeValue: '{{v0}}을 종료합니다.',
        overview: '개요',
        accessibility: '접근성',
      },
    },
    accordion: {
      copy: {
        anatomy: '구성 구조',
        rootCoordinatesItemTriggerAndContentWithoutOwningApplicationContent:
          '루트는 아이템, 트리거, 콘텐츠를 조율하는 역할을 하며, 애플리케이션의 콘텐츠는 관리하지 않습니다.',
        behavior: '행동',
        stateCanBeControlledOrUncontrolledWithOneOrSeveral:
          '상태는 제어 가능하거나 제어 불가능하며, 하나 이상의 항목을 확장할 수 있습니다.',
        keyboard: '키보드',
        arrowKeysHomeAndEndMoveFocusBetweenEnabledHeadings:
          '방향키, 홈, 엔드는 탭 사이에서 포인트를 이동시키는 데 사용됩니다.',
        visualVariants: '시각적 변형',
        defaultBorderedAndGhostTreatmentShareTheSameContent:
          '기본 설정, 경계선이 그어진 경우, 그리고 ‘고스트’ 처리 방식은 모두 동일한 내용을 가지고 있습니다.',
        accordionSizes: '아코르팔드의 크기',
        sizeAdjustsHeadingHeightTypeIconAndSpacingTogether:
          '크기 동기화를 통해 타이틀의 높이, 글꼴, 아이콘 및 간격을 조정합니다.',
        singleSelection: '단일 선택',
        atMostOneSectionIsOpen: '최대 한 개의 장을 확장할 수 있습니다.',
        multipleSelection: '다양한 선택 가능성',
        sectionsOpenIndependently: '각 장은 독립적으로 전개됩니다.',
      },
    },
    avatar: {
      copy: {
        exampleCollection: '예시 집합',
        demoUser: '데모 사용자',
        exampleB: '예시 B',
        exampleAvatar: '예시 아바타',
        unavailablePortrait: '사용할 수 없는 프로필 이미지',
        online: '온라인',
        person: '개인',
        exampleLabel: '예제',
        smallAvatar: '작은 프로필 이미지',
        mediumAvatar: '중형 아바타',
        largeAvatar: '대형 아바타',
        imageAndFallback: '이미지와 보조 콘텐츠',
        supplyAnImageUrlOrAShortIdentityFallback:
          '이미지의 URL 또는 간단한 식별자를 포함한 내용을 제공합니다.',
        sizes: '크기',
        useTheThreeTokenSizesWithoutChangingIdentityContent:
          '세 가지 토큰 크기를 사용하여, ID 내용이 일관되도록 합니다.',
        shapes: '형태',
        circleForAPersonSquareForATeamOrEntity:
          '개인적인 용도로는 원형을 사용하고, 그룹이나 실체를 위해서는 사각형을 사용합니다.',
        presenceBadge: '온라인 상태 마크',
        aBadgeSuppliesPresenceWithoutExpandingTheAvatarApi:
          'Badge는 온라인 상태를 제공하므로 Avatar API를 확장할 필요가 없습니다.',
        avatarGroup: '이미지 그룹',
        groupASmallCollectionWithAnAccessibleDescription:
          '장애물 없이 소규모 집합을 구성할 수 있습니다.',
      },
    },
    badge: {
      copy: {
        inbox: '내용',
        updates: '업데이트',
        release: '태그 A',
        inboxOpened: '콘텐츠 열림 횟수:',
        queued: '줄서고 있어요',
        zeroHidden: '영수를 숨김',
        zeroShown: '영수치가 표시됩니다.',
        countsAndOverflow: '계수와 버블',
        attachedCountsCapAtMaxWhileTextLabelsRemainUnchanged:
          '부착된 텍스트의 수는 최대 max개까지 가능하며, 텍스트 태그는 그대로 유지됩니다.',
        zeroCounts: '제로 카운트',
        chooseExplicitlyWhetherAZeroCountIsVisible:
          '제로 카운트를 표시할지 여부를 명시적으로 선택할 수 있습니다.',
        statusDots: '상태 점',
        nameAMeaningfulStatusDotForAssistiveTechnology:
          '의미 있는 상태 점에 대한 보조 기술 이름을 제공합니다.',
        interactiveHost: '상호작용 가능한 호스트',
        theAttachedIndicatorDoesNotInterceptTheButtonSClick:
          '부착된 표시기는 버튼 클릭을 차단하지 않습니다.',
        standaloneBadges: '독립적인 로고',
        useAnInlineCountOrReleaseLabelWithoutAnAttached:
          '행 내 계수나 태그를 사용하면, 호스트에 부착할 필요가 없습니다.',
        online: '온라인',
      },
      details: {
        valueStatus: '{{v0}} 상태',
        valueMember: '{{v0}} 항목',
      },
    },
    card: {
      copy: {
        exampleActions: '예시적인 조작',
        cancel: '취소',
        confirm: '확인',
        aCompactGroupOfRelatedProjectInformation: '집합적으로 압축된 관련 항목 정보.',
        exampleTitle: '예제 제목',
        coveragePass: '커버 체크',
        directChildrenParticipateInTheCardSStructuralFlow:
          '직접적인 하위 콘텐츠가 카드의 구조에 참여하는 방식.',
        sharedUiComponentsAndDesignTokens: '예시 본문 내용입니다.',
        aConsistentFoundationForYourProduct: '추가적인 예시 내용입니다.',
        demoUser: '데모 사용자',
        exampleDescription: '예시 설명',
        outlined: '선을 그은 후',
        subtleBorderAndSmallStructuralSpacing: '부드러운 테두리와 소형 구조의 간격.',
        elevated: '층차',
        elevatedSurfaceAndLargeStructuralSpacing: '층별로 구분된 표면과 대형 구조물 사이의 간격.',
        basicContent: '기본 내용',
        useBodyForACompactGroupOfRelatedInformation: 'Body 조직의 콤팩트한 관련 정보를 사용합니다.',
        headerAndDescription: '제목 부분과 설명',
        chooseADocumentHeadingLevelExplicitly: '문서 제목의 레벨을 명시적으로 선택합니다.',
        footerActions: '하단 버튼',
        buttonsRemainExplicitChildrenRatherThanImplicitCardInteractions:
          '버튼은 암시적인 콘텐츠이며, 암시적인 카드 상호작용이 아닙니다.',
        outlinedAndElevated: '선명도와 레벨',
        surfaceBackedTreatmentsWithDifferentStructuralSpacing:
          'Surface 기반의 스타일은 다양한 구조 간의 간격에 맞게 조정됩니다.',
        profileComposition: '정보 조합',
        combineAnIdentityDescriptionAndStatusInsideACard:
          '카드 내에서 신원, 설명, 상태를 결합합니다.',
        arbitraryChildren: '일반적인 의미에서의 아이들',
        normalChildrenCanParticipateWithoutEveryCompoundSlot:
          '일반적인 하위 콘텐츠은 모든 복합 슬롯을 사용할 필요 없이 레이아웃에 참여할 수 있습니다.',
        headerBodyFooter: '헤더 · 본문 · 푸터',
        structureASmallRelatedBlockOfContent: '작은 관련 내용을 조직해 보세요.',
        cardsInheritSurfaceTokensAndKeepActionsExplicit:
          '카드는 Surface 토큰을 계승하며, 모든 조작은 명시적으로 유지됩니다.',
        review: '심사/평가',
      },
      details: {
        useTheFooterActions: '아래쪽의 페이지 하단 메뉴를 사용하세요.',
        actionCancelled: '작업이 취소되었습니다.',
        actionCompleted: '작업이 완료되었습니다.',
      },
    },
    empty: {
      copy: {
        documentCreated: '문서가 생성되었습니다.',
        resetExample: '리셋 예시',
        documentsEmptyState: '문서가 비어 있는 상태',
        noDocuments: '아무런 문서도 없습니다.',
        createYourFirstDocumentToGetStarted: '첫 번째 문서를 생성하고, 사용을 시작합니다.',
        createDocument: '문서 생성',
        emptyDocuments: '빈 문서 목록',
        emptyProjects: '빈 항목 목록',
        noProjectsYet: '아무 항목도 없음',
        createAProjectToOrganizeYourTeamSWork: '내용을 표시하기 위해 항목을 하나 추가합니다.',
        noSearchResults: '검색 결과 없음',
        noMatchingResults: '일치하는 결과가 없습니다.',
        tryADifferentSearchTerm: '다른 검색어도 시도해 보세요.',
        basicMessages: '기본 메시지',
        consumersOwnAllTitlesAndDescriptions: '모든 제목과 설명은 사용자가 제공합니다.',
        iconAndAction: '아이콘과 조작',
        theApplicationHandlesTheActionAndReplacesItsOwnEmpty:
          '애플리케이션 처리 작업을 수행하며, 자신의 비어있는 상태를 대체합니다.',
        compactSearchState: '콤팩트 검색 상태',
        theSmallSizeFitsAConstrainedSurface: '소형 크기는 제한된 공간에 적합합니다.',
        iconTitleDescriptionAction: '아이콘 · 제목 · 설명 · 동작',
        emptyDocumentsHeroState: '문서 공백 상태의 기본 예시',
      },
    },
    form: {
      copy: {
        email: '이메일 주소',
        private: '예시 보조 텍스트.',
        project: '항목',
        choose: '한 항목을 선택하세요.',
        notes: '참고사항',
        accept: '수용 조건',
        notify: '메시지 활성화',
        plan: '방안/계획',
        basic: '기본 사용법',
        pro: '전문성',
        save: '저장',
        ready: '제출할 수 있습니다.',
        saved: '{{email}}을 저장했습니다.',
        title0: '일원적 컨트롤',
        description0: '현재의 컨트롤은 필드의 의미를 계승합니다.',
        title1: '가로 레이아웃',
        description1:
          '넓은 화면에 맞게 태그를 정렬하고, 좁은 화면에서는 자동으로 태그를 쌓아올립니다.',
        title2: '원시적 제출',
        description2: '사용자가 FormData를 관리하고, 검증 및 피드백을 제공합니다.',
      },
    },
    field: {
      copy: {
        email: '이메일 주소',
        private: '예시 보조 텍스트.',
        error: '유효한 이메일 주소를 입력해 주세요.',
        validate: '검증',
        disabled: '비활성화된 이름',
        readonly: '읽기 전용 이름',
        custom: '사용자 정의 컨트롤',
        title0: '태그와 설명',
        description0: '자동으로 생성된 ID는 단일 컨트롤과 설명을 연결합니다.',
        title1: '사용자 인증',
        description1: '검증 로직은 예시에 속하며, Field에 속하지 않습니다.',
        title2: '비활성화 및 읽기 전용',
        description2: '컨트롤의 명시적인 속성은 필드의 기본값을 덮어버릴 수 있습니다.',
      },
    },
    table: {
      copy: {
        compositionTitle: '조합 가능한 열 제어',
        compositionDescription:
          '정렬, 필터링, 쿼리 순서가 고정되어 있습니다. 제목은 왼쪽에 고정될 수도 있고, 컨트롤과 함께 전체적으로 정렬될 수도 있습니다. 단일 화살표를 사용하여 방향을 전환할 수 있으며, 정렬되지 않은 상태에서는 화살표가 보이지 않습니다. 양쪽의 열은 항상 보여지며, 열의 너비는 전역 스위치를 통해 조절됩니다.',
        selectionTitle: '다량으로 메뉴를 선택하기',
        selectionDescription:
          '페이지의 전체 선택 상자 옆에 있는 선택 가능한 팝업 메뉴를 사용할 수 있으며, 내장된 메뉴와 사용자 정의 메뉴를 선택할 수 있습니다.',
        showSelectionMenu: '배치 선택 메뉴를 표시합니다.',
        selectOddRows: '홀수 행을 선택합니다.',
        selectEvenRows: '짝수 행을 선택합니다.',
        filteringTitle: '열 필터링 및 열 너비 조정',
        filteringDescription:
          '컬럼 헤더에서 표시되는 필터 옵션을 확인할 수 있습니다. 헤더 구분선은 기본적으로 표시됩니다. 이 구분선을 크게 조절할 수 있으며, 화살표 키를 사용하여 구분선을 이동시킬 수도 있습니다.',
        resizeColumns: '열 너비 조정 기능 활성화',
        headerDividers: '헤더 구분선을 표시합니다.',
        assignee: '그룹화',
        title3: '삼상 정렬',
        description3:
          '제목을 클릭하면, 정렬된 순서가 상승식, 하강식, 또는 원래 순서로 전환됩니다. SortButton도 별도로 조작할 수 있습니다.',
        colorLayers:
          '헤더, 스트라이프된 부분, 호버 효과가 나타나는 부분, 그리고 선택된 행들은 각각 다른 테마에 맞는 레이어를 사용하며, 밝은색과 어두운색으로 표시됩니다. 이러한 요소들의 색상을 CSS 변수를 통해 조정할 수 있습니다.',
        records: '항목 기록',
        project: '항목',
        count: '컴포넌트',
        total: '총계',
        empty: '아무 항목도 없음',
        add: '항목을 생성하면, 해당 표시에 그 항목이 나타납니다.',
        title0: '기록 및 요약',
        description0: '원본 제목, 캡션, 그리고 요약된 내용을 포함하는 푸터.',
        title1: '밀도와 테두리',
        description1:
          '컴팩트한 레이아웃, 기본 설정, 그리고 편안한 레이아웃을 비교해 보세요. 밀도 조절 기능을 통해 셀의 여백 및 헤더/행의 최소 높이를 제어할 수 있습니다. 내부 행 구분자도 고려해야 합니다.',
        geometry:
          '테이블에 나와 있는 다음과 같은 CSS 변수를 사용하여 기하학적 크기를 조절합니다. 텍스트가 줄바꿈될 때, 행의 높이는 최소 높이를 초과하게 됩니다.',
        title2: '비어 있고 끈적끈적한 헤더',
        description2:
          'Empty 컴포넌트는 열을 넘어서 있는 셀 내에 위치하며, 스크롤 처리는 시점에서 담당됩니다.',
      },
    },
    tree: {
      copy: {
        files: '예시 영역 파일',
        source: '원본 파일',
        components: '컴포넌트',
        locked: '파일 잠그기',
        toggle: '원본 폴더를 전환하기',
        selected: '선택된 값: {{value}}',
        instructions: '방향키로 포인트를 이동시키고, 스페이스바로 선택을 전환합니다.',
        title0: '트리형 컨트롤',
        description0: '펼치기와 포커스는 가시성에 따라 계층을 따릅니다.',
        title1: '제어된 전개와 선택',
        description1:
          '애플리케이션 관리에서는 두 개의 배열을 사용할 수 있으며, 현재 집중되고 있는 분기가 숨겨질 수도 있습니다.',
        title2: '다양한 선택 가능성',
        description2: '스페이스 키를 사용하면, 수정 키가 없어도 집중된 항목이 전환됩니다.',
      },
    },
    combobox: {
      copy: {
        project: '항목',
        search: '검색 제안',
        unavailable: '구버전 — 사용할 수 없음',
        empty: '일치하는 옵션이 없습니다.',
        hint: '방향키와 Enter 키를 사용하여 선택합니다.',
        selected: '선택된 값: {{value}}',
        current: '현재',
        future: '곧 출시될 예정입니다.',
        title0: '검색 및 선택',
        description0: '선택할 수 있는 옵션을 입력하세요. 선택한 옵션을 입력란에 입력하세요.',
        title1: '자동 완성 모드',
        description1: '사용자는 조언을 제공하고 쿼리를 관리하며, 동일한 인터페이스를 사용합니다.',
        title2: '제어 가능한 값과 부채색',
        description2: '텍스트 입력, 값 선택, 그리고 부동 상태는 서로 독립적입니다.',
        title3: '그룹별 선택 가능 항목',
        description3: '그룹 이름 지정은 키보드 공유 및 필터링 프로토콜과 관련이 있습니다.',
      },
    },
    tag: {
      copy: {
        removeTag: '태그 제거',
        closableTagCollection: '닫힐 수 있는 태그 컬렉션',
        locked: '잠긴 상태입니다.',
        resetTags: '태그 초기화',
        workspace: '예제',
        stable: '안정성',
        configuration: '구성',
        semanticIntents: '의미적 의도',
        useTheBrandAndStatusPaletteForMeaningfulLabels:
          '브랜드와 상태 팔레트를 사용하여 의미 있는 태그를 표시합니다.',
        variants: '변형',
        softSolidAndOutlineExpressDifferentVisualEmphasis:
          '소프트, 솔리드, 아웃라인은 각기 다른 시각적 강조 정도를 나타냅니다.',
        sizes: '크기',
        chooseOneCompactDensityLevelForACollection: '집합에 일관된 콤패트한 밀도를 선택합니다.',
        decorativeIcons: '디자인 아이콘',
        iconsSupportTheTextWithoutReplacingItsMeaning:
          '아이콘에는 설명문자가 추가되지만, 그 의미는 대체되지 않습니다.',
        closableCollection: '집합을 닫을 수 있음',
        theApplicationRemovesTheSelectedItemAndCanRestoreThe:
          '선택된 항목을 제거하면, 집합을 복원할 수 있습니다.',
        designSystem: '설계 시스템',
        removePrototype: '프로토타입 제거',
        prototype: '원형',
      },
      details: {
        designTokens: '토큰 설계',
        removeValue: '{{v0}}을 제거합니다.',
      },
    },
    progress: {
      copy: {
        threeOfFour: '4개 중 3개를 완성했습니다.',
        valuesAndBoundaries: '수치와 경계',
        completionIsNormalizedAgainstMaxIncludingZeroAndComplete:
          '완료된 양은 max에 비해 정규화된 값이며, 0값과 완료 상태도 포함됩니다.',
        trackSizes: '궤도 크기',
        trackThicknessChangesWithoutChangingTheSemanticValue:
          '궤도의 두께가 변해도 의미값은 변하지 않습니다.',
        semanticIntents: '의미적 의도',
        statusColorsExpressMeaningfulTaskOutcomes: '상태 색상은 의미 있는 작업 결과를 나타냅니다.',
        deployingDesignTokens: '예시 진행 상황',
        threeOfFourChecks: '4가지 검사 중 3가지를 완료했습니다.',
      },
      details: {
        valueOf100: '100개 중 {{v0}}개',
      },
    },
    skeleton: {
      copy: {
        loadingCard: '로드 중인 카드들',
        animated: '동적인 효과가 있어요.',
        static: '정적',
        loadingContent: '로드된 콘텐츠',
        placeholderShapes: '위치 지정된 형태',
        textLinesRectangularMediaAndCircularIdentities:
          '텍스트 행, 직사각형 미디어, 원형의 정체성 이미지.',
        cardPlaceholder: '카드 배치',
        nativeDimensionsPreserveAFutureCardSLayout:
          '원본 크기는 로드될 카드의 레이아웃을 그대로 유지합니다.',
        motionControl: '동영상 효과 제어',
        pulseCanBeDisabledAndRespectsReducedMotionPreferences:
          '펄스 기능을 끌 수 있으며, 동적 효과를 줄이는 방향으로 설정됩니다.',
        loadingCardPreview: '카드 미리보기 로드 중',
      },
    },
    spinner: {
      copy: {
        finishDemoTask: '시연 작업 완료',
        syncingChanges: '변경 사항을 동기화 중입니다.',
        smallLoadingIndicator: '소형 로딩 표시기',
        mediumLoadingIndicator: '중형 로딩 표시기',
        largeLoadingIndicator: '대형 로딩 표시기',
        sizesAndIntents: '크기와 의미적 의도',
        useCurrentcolorOrASemanticIntentForALoadingIndicator:
          '로드 표시기를 표시하기 위해 currentColor이나 세밀한 의도를 사용합니다.',
        inlineFeedback: '업계 내의 피드백',
        composeAnIndicatorWithAShortTaskLabel: '인디케이터와 간단한 작업 태그를 결합합니다.',
        buttonComposition: '버튼 조합',
        loadingStateBelongsToTheApplicationNotToSpinner:
          '로드 상태는 Spinner이 아닌, 애플리케이션에 의해 관리됩니다.',
        themeEnvironments: '주제 환경',
        semanticColorsFollowTheContainingTheme: '의미적 색상은 해당 주제를 따릅니다.',
        saving: '저장 중입니다.',
        loadingAccountData: '그룹 데이터를 로드 중입니다.',
      },
      details: {
        saving: '저장 중입니다.',
        saveChanges: '변경 사항을 저장합니다.',
        loadingInValueTheme: '{{v0}} 주제에서 로드 중',
      },
    },
    alert: {
      copy: {
        deploymentFailed: '작동에 실패했습니다.',
        retryAfterCheckingTheServiceConnection: '예시된 작업을 다시 수행합니다.',
        retry: '재시도',
        retryRequests: '재시도 요청 횟수:',
        reviewRequested: '예시 메시지',
        aTeammateRequestedFeedbackOnThisWorkspace: '이것은 닫을 수 있는 예시 메시지입니다.',
        restoreAlert: '복구 팁',
        changesSaved: '저장된 내용 변경',
        scheduledMaintenance: '경고 예시',
        editingWillBeUnavailableForApproximatelyTenMinutes: '이것은 예시적인 경고 메시지입니다.',
        workspacePolicy: '예시 지역 정책',
        thisProjectFollowsTheSharedRetentionPolicy: '이것은 추가적인 예시 설명입니다.',
        semanticIntents: '의미적 의도',
        iconsReinforceStatusWithoutRelyingOnlyOnColor:
          '아이콘의 강화 상태를 표시하여, 색상에만 의존하지 않도록 합니다.',
        titleAndDescription: '제목과 설명',
        aConciseTitleCanStandAloneOrIncludeRecoveryGuidance:
          '간단한 제목은 별도로 사용될 수도 있고, 복구 지침과 함께 사용될 수도 있습니다.',
        applicationAction: '응용 작동',
        theOwnerSuppliesARealControlAndHandlesItsBehavior:
          '사용자는 실제 컨트롤을 제공하고 그 동작을 처리합니다.',
        closableAlert: '유지 표시를 끌 수 있습니다.',
        closeNotifiesTheOwnerTheDemoRemovesAndRestoresThe:
          '종료 시 사용자에게 알림을 전달합니다. 데모 세션 관련 메시지는 제거되거나 복원됩니다.',
        customIcon: '사용자 정의 아이콘',
        useADomainIconWhileIntentContinuesToOwnColor:
          '사용자 정의 아이콘과 의미 있는 색상을 사용합니다.',
        configurationProblem: '구성 문제',
        updateTheSettingsBeforeDeploy: '다음에 예시 값을 확인한 후 다시 시도하세요.',
      },
      details: {
        workspaceNotice: '예시 지역 메시지',
        thisMessageRemainsPartOfThePageUntilItsOwner:
          '이 메시지는 사용자가 삭제하기 전까지 페이지에 남아 있습니다.',
        newSettingsAvailable: '새로운 설정이 사용 가능합니다.',
        reviewTheLatestWorkspacePreferencesWhenConvenient:
          '최신 예시 영역의 설정을 확인할 수 있습니다.',
        deploymentComplete: '작업이 완료되었습니다.',
        theProductionWorkspaceIsRunningTheLatestVersion: '예시된 작업이 성공적으로 완료되었습니다.',
        configurationProblem: '구성 문제',
        updateTheSettingsBeforeTheNextDeployment: '다음에 예시 값을 확인한 후 다시 시도하세요.',
        connectionFailed: '연결 실패',
        virgoCouldNotReachTheDeploymentService: '예시된 작업이 완료되지 않았습니다.',
      },
    },
    checkbox: {
      copy: {
        unchecked: '선택되지 않음',
        checked: '이미 선택되었습니다.',
        indeterminate: '진행 상황을 확실하지 않음',
        checkAll: '전체 선택',
        checkAllOptions: '전체 선택 옵션',
        optionA: '옵션 A',
        optionB: '옵션 B',
        optionC: '옵션 C',
        options: '옵션들',
        selectionStates: '상태 선택',
        uncheckedCheckedAndIndeterminateChoicesUseTheSameGeometry:
          '선택되지 않은 상태, 선택된 상태, 그리고 일부가 선택된 상태에서도 동일한 형태가 사용됩니다.',
        disabledSelection: '선택을 비활성화합니다.',
        disabledPreservesAllThreeSelectionStates:
          '비활성화 시 세 가지 선택 상태를 모두 유지합니다.',
        multipleValues: '여러 값',
        aGroupCoordinatesRelatedNativeCheckboxValues:
          '이 그룹은 관련된 원본 체크박스 값들을 조정합니다.',
        computeTheAggregateStateFromTheSelectedValues: '선택된 값에 따라 전체 상태를 계산합니다.',
        syncChanges: '동기화된 변경',
        bodyMedium: 'Body Medium',
      },
    },
    input: {
      copy: {
        clearableValue: '삭제할 수 있는 항목 이름',
        exampleValue: '항목 이름',
        emptyValue: '이름 없는 항목',
        exampleName: '예시 지역 이름',
        search: '검색',
        searchComponents: '검색 컨트롤',
        approvedName: '승인된 이름',
        account: '그룹화',
        amount: '숫자/값',
        disabledAmount: '사용 금지 수치',
        widthInPixels: '너비(픽셀)',
        heightInPixels: '높이(픽셀)',
        currentPassword: '현재 비밀번호',
        defaultInput: '기본 입력란',
        typeSomething: '입력 내용',
        disabledInput: '입력란 사용 금지',
        readOnlyInput: '읽기 전용 입력란',
        invalidInput: '무효 입력란',
        unavailableContent: '이 내용은 사용할 수 없습니다.',
        multilineExample: '여러 줄 텍스트 예시입니다.',
        needsRevision: '수정이 필요합니다',
        defaultTextarea: '기본 텍스트 영역',
        describeTheContent: '설명 항목',
        disabledTextarea: '텍스트 영역 비활성화',
        readOnlyTextarea: '읽기 전용 텍스트 영역',
        invalidTextarea: '무효 텍스트 영역',
        inputSizes: '입력 크기',
        fourControlHeightsShareOneTextEntryContract:
          '네 가지 컨트롤의 높이는 하나의 텍스트 입력 프로토콜을 공유합니다.',
        placeholderAndValue: '공간 차지 텍스트 및 값',
        emptyHintsAndEditableDefaultValuesUseNativeInputSemantics:
          '공백값 표시 및 편집 가능한 기본값은 원본 입력 semantics를 사용합니다.',
        prefixAndSuffix: '접두사와 접미사',
        decorativeIconsStayOutsideTheTabOrder:
          '문자, 단위 또는 아이콘은 장식적인 접미사로 사용될 수 있습니다. 의미 있는 단위는 접근 가능한 태그와 함께 명시되어야 합니다.',
        clearableInput: '입력란을 비우기 가능합니다.',
        clearTheCurrentValueWhileRetainingTypingFocus:
          '현재 값을 비우고, 입력 포인트는 유지합니다.',
        passwordReveal: '비밀번호가 표시됩니다.',
        toggleVisibilityWithoutReplacingTheEnteredValue:
          '가시성을 전환하지만, 이미 입력된 값은 대체하지 않습니다.',
        inputStates: '입력 상태',
        defaultDisabledReadOnlyAndInvalidStatesShareNativeText:
          '기본 설정, 비활성화, 읽기 전용, 무효 상태 등은 모두 원본 텍스트의 의미를 공유합니다.',
        textareaSizes: '텍스트 영역의 크기',
        densityAndMinimumHeightVaryRowsStillDescribeContent:
          '밀도와 최소 높이는 변경 가능하며, rows는 여전히 내용을 나타냅니다.',
        textareaStates: '텍스트 영역 상태',
        multilineContentReusesTheInputFamilySStateLanguage:
          '여러 행의 내용을 재사용하여 Input 계열의 상태를 표현합니다.',
        bodyMedium: 'Body Medium',
      },
      details: {
        valueInput: '{{v0}} 입력란',
        valueTextarea: '{{v0}} 텍스트 영역',
        valueMultilineInput: '{{v0}} 여러 행의 입력 상자',
      },
    },
    radio: {
      copy: {
        optionA: '옵션 A',
        optionB: '옵션 B',
        disabledUnchecked: '비활성화된 상태이며 선택되지 않음',
        disabledChecked: '비활성화된 상태에서 선택된 항목',
        horizontalOptions: '수평 옵션 옵션',
        optionC: '옵션 C',
        verticalOptions: '수직 옵션 옵션',
        nativeRadioSelection: '원본 단일 선택',
        aNativeNameGroupsMutuallyExclusiveOptions:
          '원어명은 서로 중첩되는 옵션들을 그룹으로 묶는 것입니다.',
        horizontalGroup: '수평적인 그룹 분류',
        groupChoicesWithoutChangingSingleSelectionSemantics:
          '옵션들을 그룹으로 분류하되, 단일 선택의 의미는 변경하지 않습니다.',
        verticalGroup: '수직적인 그룹화',
        disabledSelection: '선택을 비활성화합니다.',
        disabledOptionsPreserveTheirSelectionState: '비활성화된 옵션은 선택된 상태를 유지합니다.',
        options: '옵션들',
        bodyMedium: 'Body Medium',
      },
    },
    select: {
      copy: {
        allItems: '모든 항목',
        multipleSelection: '다양한 선택 가능성',
        multipleSelectionDescription:
          '여러 항목을 연속적으로 선택하면 목록이 열린 상태로 유지됩니다. 태그 위의 버튼을 사용하여 선택을 해제할 수 있습니다.',
        chooseItem: '항목 선택',
        chooseAnItem: '한 항목을 선택하세요.',
        itemD: '클라우드 문서',
        runtime: '실행 시',
        selectedItem: '선택된 항목',
        environment: '옵션들',
        local: '옵션 A',
        homeLab: '옵션 B',
        production: '옵션 C',
        keyboardItem: '키보드 항목 선택',
        focusThenUseArrowdown: '집중된 상태에서 ArrowDown 키를 사용하세요.',
        longItem: '긴 이름의 항목',
        shortName: '간단한 이름',
        aVeryLongProjectNameThatShouldNotWidenThe:
          '매우 긴 항목 이름은 페이지를 넓게 만들어서는 안 됩니다.',
        anotherItem: '또 다른 항목',
        defaultItem: '기본 항목',
        item: '항목',
        disabledItem: '비활성 상태인 항목',
        invalidItem: '무효 항목',
        triggerSizes: '트리거 크기',
        theListboxFollowsTheTriggerSDensity: '리스트박스는 트리거의 밀도를 따릅니다.',
        placeholderAndValue: '공간 차지 텍스트 및 값',
        theSelectedOptionIsTheSourceOfTheTriggerS:
          '트리거에 표시되는 텍스트는 선택된 옵션에서 가져옵니다.',
        selectionStates: '상태 선택',
        defaultDisabledAndInvalidTriggersRetainTheSameListboxModel:
          '기본 설정, 비활성화된 상태, 및 무효한 트리거들은 동일한 리스트박스 모델을 유지합니다.',
        disabledOptions: '비활성화된 옵션',
        keepAnUnavailableDestinationInContextWithoutAllowingSelection:
          '사용할 수 없는 목표의 컨텍스트는 유지되지만, 선택은 허용되지 않습니다.',
        longContent: '긴 내용',
        constrainTheTriggerWhilePreservingCompleteOptionLabels:
          '버튼 너비는 고정됩니다. 목록 가장자리의 화살표에 마우스를 올려 항목 전체를 확인하세요.',
        keyboardSelection: '키보드 선택',
        focusTheTriggerUseArrowdownHomeEndEnterAndEscape:
          '초점을 맞추고 항목의 첫 글자를 입력하거나 ↓, Home, End, Enter, Esc 키를 사용하세요.',
        referenceItem: '참고 항목',
        bodyMedium: 'Body Medium',
      },
      details: {
        valueItem: '{{v0}} 항목',
        itemA: '항목 A',
        itemB: '애플리드 플랫폼',
        itemC: '작업 공간',
      },
    },
    switch: {
      copy: {
        notificationsOff: '메시지가 종료되었습니다.',
        notificationsOn: '메시지가 활성화되었습니다.',
        verified: '확인되었습니다',
        defaultSwitch: '기본 스위치',
        smallSwitch: '소형 스위치',
        power: '전원',
        binary: '이진법',
        offAndOn: '끄기와 켜기',
        anImmediateBinaryStateWithAFamiliarPillControl:
          '알려진 캡슐형 컨트롤을 사용하여 즉각적인 이원 상태를 표현합니다.',
        switchSizes: '슬롯 크기',
        defaultForNormalInterfacesSmallForDenseControls:
          'default는 일반적인 인터페이스에 사용되고, small는 콤팩트한 컨트롤에 사용됩니다.',
        textCues: '텍스트 알림',
        shortDecorativeStateLabelsSupplementTheAccessibleSwitchName:
          '간단한 장식적인 상태 태그가 장애인용 스위치의 이름을 보완합니다.',
        iconCues: '아이콘 알림',
        virgoIconsCanIndicateTheVisualOffAndOnStates:
          'Virgo 아이콘은 시각적으로 켜기/끄기 상태를 나타낼 수 있습니다.',
        toggleAndFader: '터치 제거 및 페이더 조절',
        bothAppearancesRetainTheSameNativeSwitchSemantics:
          '두 가지 외관은 동일한 원본 스위치 의미를 유지합니다.',
        disabledAppearances: '외관을 비활성화합니다.',
        disabledSwitchesRetainTheirOffAndOnPositions:
          '비활성화 스위치를 사용하면 종료 및 활성화 상태를 유지할 수 있습니다.',
        syncChanges: '동기화된 변경',
        '4424px': '44 × 24px',
        bodyMedium: 'Body Medium',
      },
      details: {
        valueOff: '{{v0}}을 종료합니다.',
        valueOn: '{{v0}}을 활성화합니다.',
        disabledValueOff: '{{v0}}을 비활성화하여 종료합니다.',
        disabledValueOn: '{{v0}} 사용 안 함',
      },
    },
    segmentedControl: {
      copy: {
        viewMode: '보기 모드',
        code: '코드',
        preview: '미리보기',
        period: '시간 범위',
        day: '일',
        week: '주',
        month: '달',
        availableViews: '사용 가능한 뷰',
        deploy: '작업 A',
        light: '라이트',
        dark: '다크',
        optionA: '옵션 A',
        optionB: '옵션 B',
        optionC: '옵션 C',
        visualVariants: '시각적 변형',
        onlyTheVisualTreatmentChanges: '단지 시각적 스타일만 변경됩니다.',
        indicatorMotion: '지표기의 동작 효과',
        compareStaticAndSlidingIndicatorsAcrossVisualVariants:
          '각 시각적 변형에서의 정적인 표시와 슬라이딩 표시기를 비교해 보세요.',
        controlSizes: '컨트롤 크기',
        onlySizeChangesSelectionAndVisualTreatmentStayFixed:
          '크기를 변경할 뿐입니다; 시각적 스타일과 일치하도록 선택합니다.',
        optionContent: '옵션 내용',
        addALeadingIconToALabelOrKeepOptionsTextOnly:
          '문자 앞에 아이콘을 추가할 수도 있고, 순수한 텍스트 옵션을 사용할 수도 있습니다.',
        disabledOption: '비활성화된 옵션',
        unavailableChoicesRemainVisibleInContext:
          '사용할 수 없는 옵션들은 여전히 컨텍스트 내에 남아 있습니다.',
        theme: '주제',
        labelSmall: 'Label Small',
      },
      details: {
        valueValueMotion: '{{v0}} {{v1}} 동작 효과',
        valueTheme: '{{v0}} 주제',
        valueOptions: '{{v0}} 옵션',
      },
    },
    button: {
      copy: {
        addItem: '항목 추가',
        settings: '설정',
        secondarySettings: '부차 설정',
        outlinedSettings: '선종 설정',
        create: '생성하기',
        options: '옵션들',
        approved: '승인됨',
        mini: '미니',
        small: '소형',
        medium: '보통',
        large: '대형',
        default: '기본값',
        disabled: '사용 안 함',
        secondary: '부차적인 것',
        secondaryDisabled: '이중적인 버튼을 비활성화합니다.',
        primaryButton: '기본 버튼',
        secondaryButton: '보조 버튼',
        outlineButton: '윤곽선 버튼',
        textButton: '텍스트 버튼',
        basicVariants: '기초 변종',
        chooseAnEmphasisLevelThatMatchesTheImportanceOfThe:
          '작업의 중요성에 맞는 강조 레벨을 선택합니다.',
        buttonSizes: '버튼 크기',
        useTheSizeThatMatchesTheDensityAndProminenceOf:
          '인터페이스의 밀도와 중요성에 맞는 크기를 사용하세요.',
        buttonsWithIcons: '아이콘이 있는 버튼',
        iconsCanLeadTrailOrFrameAVisibleActionLabel:
          '아이콘은 작업 태그 앞, 뒤, 또는 양쪽에 위치할 수 있습니다.',
        iconOnlyButtons: '순수 아이콘 버튼',
        iconOnlyControlsKeepAnAccessibleNameThroughAriaLabel:
          '순수 아이콘 컨트롤은 aria-label을 통해 접근성 이름을 유지합니다.',
        disabledState: '비활성 상태',
        disabledButtonsRemainVisibleWhilePreventingInteraction:
          '버튼은 여전히 보일 수 있지만, 사용할 수는 없습니다.',
        createProject: '게시물 생성',
      },
    },
    surface: {
      copy: {
        customColor: '사용자 정의 색상',
        aFlatDecorativeBackgroundBelowNormalContent:
          '일반적인 내용 아래에 위치하는 단색 장식 배경입니다.',
        customGradient: '사용자 정의 그라디언트',
        consumersOwnTheForegroundContrast: '전경 대비는 사용자가 책임집니다.',
        level: '층차',
        visualTestCard: '시각 테스트 카드',
        useAnImgWithAltTextWhenThePictureCarries:
          '이미지에 정보를 담을 때는 alt 텍스트가 포함된 img 태그를 사용하세요.',
        containRightCenterNoRepeat: 'Contain · 오른쪽 중앙 배치 · 중복 없음',
        imageGlass: '이미지와 유리',
        theDecorativeSceneIsSoftenedWithoutApplyingABlurTo:
          '부드러운 장식 효과를 적용하되, 내용물에는 흐림 효과를 적용하지 마세요.',
        workspace: '예제',
        sidebar: '사이드바',
        content: '내용',
        aNestedSemanticSurface: '중첩된 의미론적 표면.',
        sameSceneDifferentMaterial: '동일한 시나리오, 하지만 다른 재료로 만들어짐.',
        interact: '상호작용',
        successfulInteractions: '성공적인 상호작용 횟수:',
        outsideTheEdge: '모서리 너머까지 뻗어나가는',
        onlyTheDecorativeMaterialIsRoundedChildrenMayExtendBeyond:
          '단순히 장식된 재료는 둥근 모양을 가지고 있으며, 하위 내용은 외부로까지 확장될 수 있습니다.',
        floatingContentStaysOutsideTheRoundedPanel:
          '부동된 내용은 둥근 모양의 패널 외부에 유지됩니다.',
        themeAwareContentAndContainerColor: '테마에 맞게 내용과 컨테이너의 색상을 조정합니다.',
        semanticTones: '의미적 색조',
        containerTonesFollowTheActiveThemeSizingAndPaddingRemain:
          '컨테이너의 색상은 현재 테마를 따릅니다. 크기와 내부 여백은 사용자가 지정합니다.',
        solidTranslucentAndGlass: '솔리드, 반투명, 그리고 유리',
        compareThreeMaterialsOverTheSameVisualTestCardWithoutBlurring:
          '동일한 시각 테스트 카드에서 세 가지 재료를 비교할 때, 이미지는 흐릿해지지 않습니다.',
        colorAndGradientBackgrounds: '색상과 그라디언트 배경',
        provideADecorativeFoundationAndChooseAForegroundThatRemains:
          '장식을 제공하고, 가독성이 좋은 배경을 선택해야 합니다.',
        imageBackground: '이미지 배경',
        thisVisualTestCardIsEmbeddedSvgNoExternalResourcesAreRequired:
          '이 시각적 테스트 카드는 내장된 SVG 형태로, 외부 리소스이 필요 없습니다.',
        imageWithGlassMaterial: '이미지와 유리 재질',
        theImageSitsBelowTheMaterialWhileTextAndInteractive:
          '이미지는 재질 아래에 위치해 있으며, 텍스트와 상호작용 관련 내용은 여전히 명확하게 표시됩니다.',
        containAndPosition: '컨테이너와 위치 설정',
        containKeepsTheWholeTestCardVisibleAndPositionsItWithout:
          'Contain은 완전한 테스트 카드를 유지하며, 중복되지 않도록 위치를 지정합니다.',
        elevation: '층차',
        sixExistingElevationLevelsAreInterpretedByTheActiveTheme:
          '현재 주제에서 설명하는 여섯 가지 기존의 레벨들.',
        borderStrength: '테두리의 강도',
        chooseNoneSubtleDefaultOrStrongWithoutIntroducingCustomBorder:
          'none, subtle, default 또는 strong 중 하나를 선택하면, 테두 색상을 자유롭게 설정할 필요가 없습니다.',
        cornerShape: '원형 모양',
        radiusUsesFoundationKeysIncludingAFullyRoundedSilhouette:
          '원형 모양은 기본적인 디자인 원리를 활용하여 만들어집니다. 이때, 완벽하게 둥근 윤곽이 특징입니다.',
        layoutAndNestedSurfaces: '레이아웃과 네스트 표면',
        layoutControlsRegionsEachRegionSelectsItsMaterialAndNested:
          '레이아웃 컨트롤 영역에서 각 영역은 자체 재질과 중첩된 내용의 색상을 선택할 수 있습니다.',
        contentOutsideRoundedEdges: '둥근 모양의 외부 내용',
        roundedMaterialDoesNotClipOrdinaryChildrenThisLocalCanvas:
          '원형 모양의 재질은 일반적인 하위 내용을 잘라내지 않습니다. 일부 캔버스 영역은 데이터가 넘쳐날 때를 위해 남겨두어야 합니다.',
        aSharedMaterialLanguage: '일관된 재질 표현 방식',
        spaceDressed: '공간에 외관을 부여합니다.',
        tryTheContent: '사용해보는 내용',
      },
      details: {
        hideContent: '숨겨진 내용',
        showFloatingContent: '부동된 콘텐츠를 표시합니다.',
        contentStaysInteractive: '콘텐츠는 상호작용 가능하게 유지됩니다.',
        valueSuccessfulInteractions: '작업 성공 {{v0}}회',
      },
    },
    dock: {
      copy: {
        top: '상단',
        right: '오른쪽',
        bottom: '하단',
        left: '왼쪽',
        start: '시작',
        end: '끝부분',
        dockPlacementControls: '도크 위치 조절',
        moveInspector: '이동식 체크ер',
        inspector: '검사기',
        moveFreePositionedDock: '자유롭게 이동 가능한 도크',
        free: '자유',
        dragContinuouslyAlongAnEdgeArrowKeysFineTuneThe:
          '모서리를 따라 연속적으로 드래그하세요. 방향키를 사용하여 위치를 1% 단위로 조절할 수 있습니다.',
        handlePositionControls: '핸들 위치 조절',
        handle: '손잡이',
        handlePositionExample: '손잡이 위치 예시',
        toolbar: '도구 모음',
        dockScrollPreview: '도크 스크롤 미리보기',
        moveInspectorDock: '이동 가능한 검사기: Dock',
        scrollPreview: '롤링 미리보기',
        aPlaceForYourTools: '도구를 위한 공간을 마련해 주세요.',
        pinTheInspectorThenScrollThisCanvas:
          '고정된 검사기를 사용하여, 다시 애니메이션을 실행합니다.',
        theContentMovesAPinnedInspectorStaysInView:
          '콘텐츠가 스크롤되면서, 이미 고정된 검사기는 여전히 보일 수 있습니다.',
        lockAndPin: '잠그기와 고정하기',
        everyDockIncludesLockAndPinControlsWithTooltipsLock:
          '각 도크에는 잠그기 및 고정 기능이 있으며, 잠그기 기능은 컨트롤의 이동을 방지합니다. 고정 기능은 미리보기 모드에서 도크의 위치를 유지해줍니다.',
        placementControl: '위치 제어',
        controlTopRightBottomAndLeftPlacementFromApplicationState:
          '애플리케이션 상태를 통해 top, right, bottom, left 위치를 제어할 수 있으며, 드래그 기능을 유지합니다.',
        freePositioning: '자유로운 위치 설정',
        disableGridQuantizationForContinuousNormalizedPointerPlacementWhileRetaining:
          '연속적인 정규화된 포인터 배치 시, 그리드 quantization 기능을 비활성화하고, 기본 위치와 키보드 조절 기능을 그대로 유지합니다.',
        persistentPlacement: '지속적인 위치 정보',
        persistUncontrolledPlacementWithAnExplicitKeyInLocalstorageOr:
          '명시적인 키를 사용하여 비제어된 위치를 localStorage이나 sessionStorage에 저장할 경우, 모바일 장치의 제한 사항은 여전히 유효합니다.',
        handlePosition: '호이스팅 위치',
        placeTheDedicatedMovementHandleAtTheLogicalStartOr:
          '전용 모바일 핸들을 도크의 시작점 또는 끝부분에 위치시키고, 방향은 그 핸들을 수평 또는 수직 가장자리에 매핑합니다.',
        moveReferenceDock: '이동할 수 있는 참조: 도크',
        dock: '정박란',
      },
      details: {
        local: '지역적으로',
        survivesReloadsAndLaterVisits: '새로고침하거나 다음에 접속할 때까지 유지됩니다.',
        session: '세션',
        survivesReloadsForTheCurrentTabSession: '현재 탭에서 세션이 새로 고침된 후에도 유지됩니다.',
        moveValueDock: '이동 가능한 {{v0}} 도크',
      },
    },
    separator: {
      copy: {
        designSystems: '제목: A',
        sharedTokensAndComponentsKeepProductSurfacesCoherent: '제1절의 예시 내용입니다.',
        coveragePass: '제목 B',
        smallStableApisCompleteTheComponentMap: '제2절의 예시 내용입니다.',
        accountDetails: '그룹 세부 정보',
        notificationPreferences: '메시지 선호도',
        securitySettings: '그룹 C',
        shapeTheNextReleaseInOneSharedWorkspace: '구분선 위아래의 예시 내용입니다.',
        workingDraft: '태그 A',
        keepDecisionsCloseToTheDetailsTheyChange: '분리선 이전의 예시 내용입니다.',
        inReview: '태그 B',
        aClearHandoffGivesTheNextStepRoomToBegin: '분리선 이후의 예시 내용입니다.',
        readyToShip: '태그 C',
        overview: '개요',
        activity: '활동',
        settings: '설정',
        aPauseWithAPurpose: '의미 있는 구분',
        placeAShortMilestoneWithinAHorizontalRuleUsingLabelalign:
          'labelAlign을 통해 수평 분할선 위에 간단한 마일스톤을 배치합니다.',
        horizontalSeparator: '수평 분할선',
        separateStackedContentWithExplicitSemantics:
          '명확한 의미를 사용하여 위와 아래에 나열된 내용을 구분합니다.',
        verticalSeparator: '수직 분할선',
        useAFlexRowToGiveVerticalRulesANatural:
          'Flex 레벨을 사용하여 수직 분할선이 자연스럽게 펼쳐질 수 있도록 합니다.',
        decorativeRule: '장식적인 분할선',
        aVisualOnlyDividerCanComplementExistingDocumentStructure:
          '시각적인 구분선은 기존의 문서 구조를 보완하는 데에만 사용됩니다.',
        aria: 'ARIA',
        billing: '그룹 B',
      },
    },
  },
  primitives: {
    catalogue: {
      title: '프리미티브',
      description:
        '스타일이 없는 React 상호작용 원리로, 사용자 정의 컴포넌트에 키보드 조작, 포커스 관리 및 접근성 기능을 제공합니다.',
      headless: '스타일 없음',
      names: {
        carousel: '캐러셀',
        slider: '슬라이더',
        'color-picker': '색상 선택기',
        'time-picker': '시간 선택기',
        'date-picker': '날짜 선택기',
        calendar: '달력',
        timeline: '타임라인',
        form: '폼',
        field: '입력 필드',
        table: '테이블',
        tree: '트리',
        combobox: '콤보 상자',
        cursor: '커서',
        button: '버튼',
        command: '명령 팔레트',
        checkbox: '체크박스',
        input: '텍스트 입력',
        radio: '라디오 버튼',
        select: '선택 상자',
        switch: '스위치',
        textarea: '여러 줄 입력',
        accordion: '아코디언',
        collapsible: '접이식 영역',
        tabs: '탭',
        breadcrumb: '이동 경로',
        'navigation-menu': '탐색 메뉴',
        pagination: '페이지 탐색',
        'context-menu': '상황에 맞는 메뉴',
        dropdown: '드롭다운',
        menu: '메뉴',
        menubar: '메뉴 모음',
        dialog: '대화 상자',
        popover: '팝오버',
        tooltip: '툴팁',
        toast: '토스트',
        layout: '레이아웃',
        dock: '도크',
      },
    },
    categories: {
      'Actions & Commands': '동작 및 명령',
      'Form Controls': '폼 컨트롤',
      Disclosure: '펼치기 및 접기',
      Navigation: '탐색',
      Menus: '메뉴',
      Overlays: '오버레이',
      Feedback: '피드백',
      Structure: '구조',
    },
    detail: {
      package: '소프트웨어 패키지',
      importDescription: '소프트웨어 패키지의 인포를 통해 공개된 원어를 직접 불러올 수 있습니다.',
      anatomy: '구성 구조',
      anatomyDescription: '이 원어를 구성하는 공개적인 구성 요소들입니다.',
      parts: '{{name}}의 구성 요소들',
      behavior: '행동',
      accessibility: '접근성',
      typescriptApi: '타입스크립트 인터페이스',
      publicApi: '공용 API',
    },
    docs: {
      carousel: {
        description: '임의로 마운트된 콘텐츠에 대한 페이지별 탐색 기능입니다.',
        behavior:
          '제어 가능한 페이지 번호, 순환 재생, 자동 재생, 포인터 드래그, 선택 가능한 가로 휠 탐색 기능.',
        accessibility:
          '현재 페이지에서는 상호작용이 불가능합니다. 키보드를 사용한 내비게이션은 내부 입력 컨트롤의 기능이 유지됩니다. 작업 중, 문서가 숨겨지거나 동적인 효과가 제거될 때 자동 재생이 중단됩니다.',
      },
      slider: {
        description: '원본 숫자 슬라이더는 범위 제한, 키보드 조작, 통합된 필드 의미를 지원합니다.',
        behavior: '원본 숫자 슬라이더는 범위 제한, 키보드 조작, 통합된 필드 의미를 지원합니다.',
        accessibility:
          '원본 숫자 슬라이더는 범위 제한, 키보드 조작, 통합된 필드 의미를 지원합니다.',
      },
      'color-picker': {
        description:
          '원본 색상을 사용하거나 재사용 가능한 HEX 색상판을 통해 불투명한 sRGB 색상을 선택할 수 있습니다.',
        behavior:
          '원본 색상을 사용하거나 재사용 가능한 HEX 색상판을 통해 불투명한 sRGB 색상을 선택할 수 있습니다.',
        accessibility:
          '원본 색상을 사용하거나 재사용 가능한 HEX 색상판을 통해 불투명한 sRGB 색상을 선택할 수 있습니다.',
      },
      'time-picker': {
        description:
          '로컨 시간 입력 가능하며, 원본 단편 편집, 정밀도 설정 및 브라우저 제한 검증 기능을 지원합니다.',
        behavior:
          '로컨 시간 입력 가능하며, 원본 단편 편집, 정밀도 설정 및 브라우저 제한 검증 기능을 지원합니다.',
        accessibility:
          '로컨 시간 입력 가능하며, 원본 단편 편집, 정밀도 설정 및 브라우저 제한 검증 기능을 지원합니다.',
      },
      'date-picker': {
        description: '원본 날짜 입력란과 캘린더 플로터는 같은 날짜 값을 공유합니다.',
        behavior: '원본 날짜 입력란과 캘린더 플로터는 같은 날짜 값을 공유합니다.',
        accessibility: '원본 날짜 입력란과 캘린더 플로터는 같은 날짜 값을 공유합니다.',
      },
      calendar: {
        description:
          '현지화된 달력 그리드로, 개별적으로 선택 및 표시 상태를 지정할 수 있으며, 날짜 제한 및 키보드 조작 기능도 지원됩니다.',
        behavior:
          '현지화된 달력 그리드로, 개별적으로 선택 및 표시 상태를 지정할 수 있으며, 날짜 제한 및 키보드 조작 기능도 지원됩니다.',
        accessibility:
          '현지화된 달력 그리드로, 개별적으로 선택 및 표시 상태를 지정할 수 있으며, 날짜 제한 및 키보드 조작 기능도 지원됩니다.',
      },
      timeline: {
        description: '시간, 설명, 진행 상태가 명시된 순서 있는 이벤트 시퀀스입니다.',
        behavior: '시간, 설명, 진행 상태가 명시된 순서 있는 이벤트 시퀀스입니다.',
        accessibility: '시간, 설명, 진행 상태가 명시된 순서 있는 이벤트 시퀀스입니다.',
      },
      form: {
        description: '원시 폼 조합과 통합 필드 레이아웃. 데이터 관리, 검증 및 제출 상태.',
        behavior: '원시 폼 조합과 통합 필드 레이아웃. 데이터 관리, 검증 및 제출 상태.',
        accessibility: '원시 양식 의미론, 제출은 사용자가 처리합니다.',
      },
      field: {
        description: '단일 컨트롤 필드로, 태그, 설명, 메시지 및 상태와 자동으로 연동됩니다.',
        behavior: '단일 컨트롤 필드로, 태그, 설명, 메시지 및 상태와 자동으로 연동됩니다.',
        accessibility:
          '각 필드는 개별 컨트롤에 해당하며, 태그와 설명의 ID 간의 연관성을 유지합니다.',
      },
      table: {
        description:
          '행 간격, 정렬, 테두리와 오버플로를 설정할 수 있는 시맨틱 표입니다. 데이터 처리는 애플리케이션에서 담당합니다.',
        behavior:
          '행 간격, 정렬, 테두리와 오버플로를 설정할 수 있는 시맨틱 표입니다. 데이터 처리는 애플리케이션에서 담당합니다.',
        accessibility: '올바른 헤더 범위를 가진 네이티브 테이블 시맨틱.',
      },
      tree: {
        description:
          '접근 가능한 중첩 레벨로, 명시적인 선택, 제어된 확장 및 키보드 탐색 기능을 지원합니다.',
        behavior:
          '접근 가능한 중첩 레벨로, 명시적인 선택, 제어된 확장 및 키보드 탐색 기능을 지원합니다.',
        accessibility:
          '보이는 탭 도킹 포인트로, 방향키를 사용한 탐색, 별도의 선택 기능, 접두사 검색 기능을 지원합니다.',
      },
      combobox: {
        description:
          '편집 가능한 단일 선택 목록으로, 필터링 기능을 지원하며, 입력 방식에 맞는 키보드 상호작용 및 공유 플로터 위치 지정 기능도 제공됩니다.',
        behavior:
          '편집 가능한 단일 선택 목록으로, 필터링 기능을 지원하며, 입력 방식에 맞는 키보드 상호작용 및 공유 플로터 위치 지정 기능도 제공됩니다.',
        accessibility:
          '입력란에 초점을 맞추고, 활성 후손은 비활성 상태이거나 필터링된 옵션을 제외합니다.',
      },
      cursor: {
        description:
          '제한된 범위의 포인터 상태와 비교적 단순한 추적 요소는, 커서의 시각적 외관에 대한 규정이 없습니다.',
        behaviors: {
          item1: '각 애니메이션 프레임에서 마우스 좌표를 안정적인 외부 저장소에 통합합니다.',
          item2:
            '가까운 제공업체가 관리합니다. 이동, 초점 손실, 스크롤, 제거 또는 Key 변경 시 재설정됩니다.',
          item3:
            '시야를 뒤집거나 오프셋하여 장식적인 추적 요소를 배치할 수 있습니다. 툴팁도 동일한 컨텍스트를 사용할 수 있습니다.',
        },
        accessibility: {
          item1: '터치 및 키보드 조작은 자동으로 커스텀 포인터를 사용하지 않습니다.',
          item2:
            '추종하는 요소는 상호작용이 불가능하며, 보조 기술로도 숨겨질 수 있습니다. 필요한 피드백은 접근 가능한 콘텐츠에 위치해야 합니다.',
        },
      },
      button: {
        description:
          '플랫폼의 의미를 유지하며, 이벤트와 비활성화된 동작에 대한 원본 버튼을 유지합니다.',
        partNote: '단일 원본 버튼 요소로, 복합적인 구성 요소는 없습니다.',
        behaviors: {
          item1:
            '기본적으로는 `type="button`로 설정되며, 원하는 경우 별도로 네이티브 버튼 유형을 지정할 수도 있습니다.',
          item2: '원본 속성, 이벤트, 비활성 상태 및 요소의 ref를 전달합니다.',
        },
        accessibility: {
          item1: '원본 버튼의 의미와 원본 키보드를 사용하여 활성화합니다.',
        },
      },
      command: {
        description:
          '키보드 탐색 기능을 통해 검색할 수 있는 명령어들을 필터링하고 선택할 수 있습니다.',
        behaviors: {
          item1: '커버 가능한 필터 함수를 통해 항목의 값, 태그, 키워드를 필터링합니다.',
          item2:
            '포인트는 입력란에 남아 있습니다. 방향키, Home, End, Enter는 탐색 및 선택에 사용됩니다.',
          item3: '제어된 검색, 현재 값 상태, 동적 항목 등록 기능을 지원합니다.',
        },
        accessibility: {
          item1: 'combobox 입력란을 listbox에 연결하고, 현재의 자손 요소들을 노출시킵니다.',
          item2: '항목은 option 의미를 사용하며, 선택된 상태와 비활성화된 상태를 포함합니다.',
        },
      },
      checkbox: {
        description:
          '부분적으로 선택된 상태와 선택 가능한 통제된 그룹들이 조화를 이루는 원본 선택란을 지원합니다.',
        behaviors: {
          item1:
            '원본 체크박스를 렌더링할 수 있으며, 브라우저에서 체크된 상태와 비활성화된 상태를 지원합니다.',
          item2:
            '지속적인 불확실한 상태를 추가하고, 선택적인 통제 가능 또는 비통제 가능한 그룹 값도 포함합니다.',
          item3: '그룹화를 통해 공유된 원본 이름과 비활성화된 상태를 설정할 수 있습니다.',
        },
        accessibility: {
          item1: '원본 체크박스를 사용하여 입력합니다.',
          item2: '선택된 일부 확인란에는 aria-checked="mixed" 속성이 있습니다.',
        },
      },
      input: {
        description: '투명한 원본 입력 상자로, ref 전달 및 완전한 플랫폼 속성을 지원합니다.',
        partNote: '단일 원본 입력 요소로, 복합적인 구성 요소는 없습니다.',
        behaviors: {
          item1: '기본값은 `type="text`이며, 전체 원본 입력 속성을 지원합니다.',
          item2:
            '변경 사항 전달, 비활성화 및 읽기 전용 상태 설정, 그리고 요소의 참조 정보 등입니다.',
        },
        accessibility: {
          item1: '원본 input의 의미를 유지합니다. 사용자는 접근성 관련 태그를 제공해야 합니다.',
        },
      },
      radio: {
        description:
          '원본 단일 선택 입력 기능을 지원하며, 선택 가능한 단일 값 그룹 상태와 방향 의미를 포함합니다.',
        behaviors: {
          item1: '원본 라디오 입력을 렌더링할 때, 한 그룹 내에서 선택된 값을 조정할 수 있습니다.',
          item2:
            '제어 가능한 또는 제어 불가능한 그룹 상태, 공유된 이름, 그리고 그룹 수준에서의 비활성화 기능을 지원합니다.',
        },
        accessibility: {
          item1: '라디오 그룹 내에서 네이티브 라디오 입력을 사용합니다.',
          item2: '그룹화된 노출 수준은 수직 방향의 의미를 나타냅니다.',
        },
      },
      select: {
        description:
          '단일 선택, 다중 선택, 문자열 검색, 키보드 탐색 및 폼에 대한 무스타일 리스트박스를 지원합니다.',
        behaviors: {
          item1:
            '제어된 또는 비제어된 선택 항목과 열림 상태를 조율합니다. Select.Multiple 옵션을 선택하면 목록이 열린 상태로 유지됩니다.',
          item2: '방향키, Home, End, Enter, Escape 및 문자 입력 검색을 지원합니다.',
          item3:
            'name을 제공할 때, 숨겨진 원본 input을 통해 단일 값 또는 동일한 이름의 여러 값을 제출할 수 있습니다.',
        },
        accessibility: {
          item1:
            '트리거가 리스트박스를 제어하며, 확장된 상태를 표시합니다. 여러 항목을 선택할 때 aria-multiselectable 속성을 설정합니다.',
          item2: '옵션은 선택된 상태와 비활성화된 상태를 나타내며, 키보드의 초점을 관리합니다.',
        },
      },
      switch: {
        description:
          '강화된 스위치 의미와 선택된 상태에 대한 알림을 제공하는 순수한 체크박스입니다.',
        partNote:
          '스위치 의미를 가진 단일 원본 체크박스 입력 옵션입니다. 복합적인 구성 요소는 없습니다.',
        behaviors: {
          item1: '원시적 제어 및 비제어 선택 상태를 지원합니다.',
          item2: '원시 change 이벤트가 취소되지 않은 상태에서 onCheckedChange를 호출합니다.',
        },
        accessibility: {
          item1: '\'role="switch"\'를 사용하는 원본 체크박스를 이용해 입력합니다.',
        },
      },
      textarea: {
        description: 'ref 전달 및 원본 상태의 동작을 지원하는 투명한 원본 텍스트 영역입니다.',
        partNote: '단일 원본 textarea 요소로, 복합적인 구성 요소는 없습니다.',
        behaviors: {
          item1: '원본 textarea 속성을 수용하며, 브라우저의 편집 기능도 지원합니다.',
        },
        accessibility: {
          item1: '원본 textarea의 의미를 유지합니다. 사용자는 접근성 관련 태그를 제공해야 합니다.',
        },
      },
      accordion: {
        description:
          '상태와 순환 포인트 관리의 조율을 통해, 단일 또는 여러 개의 확장된 섹션을 지원합니다.',
        behaviors: {
          item1: '제어 가능한 또는 제어 불가능한 단일 항목 및 다항항목 확장 모드를 지원합니다.',
          item2: '방향키, 홈, 엔드 키는 트리거가 활성화된 상태에서 포커스를 이동시킵니다.',
          item3: '비활성화된 항목은 전환할 수 없으며, 순환 포커스는 그러한 항목을 무시합니다.',
        },
        accessibility: {
          item1: '각 트리거와 콘텐츠 영역은 안정적인, 접근성이 좋은 ID를 통해 연결됩니다.',
          item2: '항목 트리거는 구성 가능한 의미적 제목 레벨 내에 위치합니다.',
        },
      },
      collapsible: {
        description:
          '제어 가능한 또는 제어 불가능한 상태를 지원하며, 트리거 의미와 연관된 확장 영역을 포함합니다.',
        behaviors: {
          item1: '제어되거나 비제어된 상태에서의 열림을 지원합니다.',
          item2: '원본 이벤트가 취소되지 않는 한, 트리거의 내용은 변경되지 않습니다.',
        },
        accessibility: {
          item1: '트리거와 콘텐츠는 aria-controls 및 태그가 붙은 영역의 의미와 관련되어 있습니다.',
          item2: '트리거는 현재 확장된 상태를 나타냅니다.',
        },
      },
      tabs: {
        description:
          '접근성이 용이한 탭 설정으로, 자동 선택 기능과 화살표 키를 사용한 탐색 기능도 제공됩니다.',
        behaviors: {
          item1:
            '제어 가능한 또는 제어 불가능한 활성화 값을 지원합니다. 기본적으로 첫 번째 옵션을 선택합니다.',
          item2:
            'ArrowLeft, ArrowRight, Home, End: 포인트 이동 및 선택 기능을 제공하며, 비활성화된 태그는 건너뛴다.',
        },
        accessibility: {
          item1: '탭리스트, 탭, 탭패널의 역할을 노출시킵니다.',
          item2: '각 태그와 패널은 서로 매칭된 id와 제어 관계를 가지고 있습니다.',
        },
      },
      breadcrumb: {
        description: '태그가 붙은 쿠키 메뉴로, 정렬된 항목들과 현재 페이지의 의미를 포함합니다.',
        behaviors: {
          item1: '경로 순서대로 항목을 렌더링하고, 보조 기술에 숨겨져 있는 구분 기호를 삽입합니다.',
          item2:
            'href가 있는 경우, 해당 항목은 원본 링크입니다. 그렇지 않으면, 현재 페이지를 나타내는 span입니다.',
        },
        accessibility: {
          item1: '태그가 붙은 네비게이트 표시 및 정렬된 목록을 사용하세요.',
          item2: '현재 항목의 기본 속성은 aria-current="page"입니다.',
        },
      },
      'navigation-menu': {
        description: '조정 수준 또는 수평적 탐색 중의 최상위 링크와 확장된 콘텐츠를 조율합니다.',
        behaviors: {
          item1: '활성화된 링크와 제어되거나 비제어된 확장 상태를 조율합니다.',
          item2: '방향키는 수평 또는 수직 방향으로 조작되며, 비활성화된 컨트롤은 무시됩니다.',
          item3: 'Escape를 통해 중첩된 내용을 종료할 때, 포커스가 트리거로 돌아갑니다.',
        },
        accessibility: {
          item1: '원본 내비게이션 표시 및 목록 구조를 사용합니다.',
          item2:
            '활성화된 링크는 aria-current 속성을 사용하여 표시되며, 확장 트리거는 확장된 항목과 관련된 정보를 제공합니다.',
        },
      },
      pagination: {
        description:
          '제한된 결과 집합에 대해 경계가 명확한 페이지 상태와 원본 페이지 번호 컨트롤을 제공합니다.',
        behaviors: {
          item1:
            '경계가 있는 페이지 번호 범위를 계산하고, 더 큰 총계에 대해 간결한 항목 순서를 제공합니다.',
          item2:
            '제어 가능한 또는 제어 불가능한 페이지 번호 및 각 페이지의 항목 수 상태를 지원합니다.',
          item3:
            '총 수가 변경될 경우, 유효하지 않거나 만료된 페이지 번호를 일정 범위 내로 제한합니다.',
        },
        accessibility: {
          item1: '태그가 붙은 페이지별 탐색 지표를 사용하세요.',
          item2: '숫자 페이지 번호 버튼은 현재 페이지에 aria-current 속성을 부여합니다.',
        },
      },
      'context-menu': {
        description: '포인터 좌표 또는 원본 컨텍스트 메뉴를 통해 키보드 조작으로 열린 메뉴입니다.',
        behaviors: {
          item1: '포인터 좌표가 열려 있는 상태에서, 다시 호출할 때 다시 위치를 조정해야 합니다.',
          item2: 'Shift+F10 또는 컨텍스트 메뉴 버튼을 사용하여 열 수도 있습니다.',
          item3: '복제된 메뉴의 항목, 선택된 상태, 선택, 하위 메뉴 및 종료 동작.',
        },
        accessibility: {
          item1: '열 때는 포커스가 메뉴로 이동하고, 닫을 때는 컨텍스트 목적지로 복원됩니다.',
          item2:
            '항목은 menuitem, menuitemcheckbox 또는 menuitemradio와 같은 의미를 필요에 따라 노출시킵니다.',
        },
      },
      dropdown: {
        description:
          '클릭, 키보드, 터치 또는 선택적인 홀딩을 통해 열 수 있는 위치 조정 메뉴입니다.',
        behaviors: {
          item1:
            '클릭 활성화와 선택적인 홀딩 활성화 기능을 지원하며, 키보드 및 터치 입력도 여전히 가능합니다.',
          item2: '시야의 가장자리에서 포털 콘텐츠의 위치, 회전, 오프셋을 조절합니다.',
          item3: '순환 키보드 탐색, 검색 입력, 선택 취소 및 외부 종료 기능을 지원합니다.',
        },
        accessibility: {
          item1:
            '트리거 관리 기능을 통해 태그가 붙은 메뉴를 표시하며, 메뉴가 펼쳐진 상태를 확인할 수 있습니다.',
          item2: '피사체가 활성화된 메뉴 항목으로 이동하고, 필요할 때 트리거로 돌아갑니다.',
        },
      },
      menu: {
        description:
          '조합 가능한 작업 메뉴로, 항목 선택, 검색 입력, 항목 및 하위 메뉴 선택 기능을 지원합니다.',
        behaviors: {
          item1:
            '제어 가능한 또는 제어 불가능한 열림 상태, 검색 입력, 순환 초점, 선택 취소 가능 등을 지원합니다.',
          item2: '체크 및 단일 선택 항목은 기본적으로 선택된 상태로 남아 있으므로 닫히지 않습니다.',
          item3:
            '중첩된 서브메뉴의 좌표 지정, 키보드의 방향, 그리고 여러 레이어로 구성된 구조 등이 포함됩니다.',
        },
        accessibility: {
          item1: '메뉴와 메뉴 항목 역할을 사용하며, 필요에 따라 선택된 변형을 사용할 수 있습니다.',
          item2:
            '키보드 탐색 기능은 방향키, Home, End, Enter, Escape, Tab을 사용하여 종료할 수 있습니다.',
        },
      },
      menubar: {
        description: '순환된 초점과 메뉴 간의 조화를 이룬 한 줄 메뉴입니다.',
        behaviors: {
          item1: '열린 최상위 메뉴를 조정하고, 전체 메뉴 항목을 공유하여 구현합니다.',
          item2:
            '수평 방향의 키, 홈, 엔드 버튼들은 메뉴 트리거들 사이에서 유일한 ‘Tab’ 고정점을 가집니다.',
          item3:
            '열린 메뉴는 버튼을 사용하거나 하단으로 끌어당겨 전환할 수 있습니다. 비활성화된 메뉴 표시줄은 항상 닫혀 있습니다.',
        },
        accessibility: {
          item1: '메뉴바와 메뉴 항목의 의미를 사용하며, 최상위 탭 고정점을 유지합니다.',
          item2: 'Escape는 현재 메뉴를 종료시키고, 포커스를 트리거로 되돌립니다.',
        },
      },
      dialog: {
        description:
          '창의 초점 관리, 종료 및 계층별 격리 기능을 지원하는 모달 또는 비모달 대화상자를 지원합니다.',
        behaviors: {
          item1: '제어되거나 제어되지 않는 모달 및 비모달 열림 상태를 지원합니다.',
          item2:
            '포털을 통해 콘텐츠를 렌더링하고, 중첩된 레이어를 조정하며, 외부 요소와 Escape 기능을 종료시킨 후, 포커스를 다시 복원합니다.',
          item3: '모달 대화상자는 배경에서의 상호작용을 분리시키고, 탭 탐색 기능도 방해합니다.',
        },
        accessibility: {
          item1:
            '콘텐츠는 dialog 의미를 사용하며, 마운트된 타이틀과 설명의 id와 연관되어 있습니다.',
          item2:
            '열 때는 포커스가 대화상자로 이동하고, 닫을 때는 트리거로 돌아갑니다. 단, 관련된 이벤트가 취소되지 않는 한 말입니다.',
        },
      },
      popover: {
        description:
          '클릭하거나 포커스가 맞는 상태에서 비동기적인 위치 표시 패널을 활성화할 수 있습니다.',
        behaviors: {
          item1:
            '클릭하거나 하단으로 이동시켜 활성화할 수 있으며, 제어 가능한 상태, 위치 설정 및 외부에서의 종료 기능도 지원됩니다.',
          item2: '포털의 중첩된 레이어와 선택 가능한 초점을 회복하는 작업을 조율합니다.',
          item3:
            '포인터가 간격을 넘어가거나 포커스가 내부에 있을 때, 상호 호버된 내용은 계속 열려 있습니다.',
        },
        accessibility: {
          item1: '비모달 대화형 semantics를 사용하며, 트리거로부터 기본 이름을 추출합니다.',
          item2:
            '키보드의 포커스가 상호 작용하는 콘텐츠로 이동하면, Escape 키를 사용하여 트리거의 포커스를 복원할 수 있습니다.',
        },
      },
      tooltip: {
        description:
          '지연된 잠시 멈추기나 초점 설정, 위치 조절, 그리고 선택적인 부드러운 전환 기능을 가진 설명 팁입니다.',
        behaviors: {
          item1:
            'closeOnClick의 기본값은 true입니다. 이 값을 false로 설정하면, 트리거가 활성화되는 동안 동적 설명이 계속 열려 있습니다.',
          item2:
            '설정 가능한 홀딩 지연 시간이 지난 후에 열리거나, 키보드가 초점을 맞추면 즉시 열립니다.',
          item3:
            '제어 가능한 상태, 시점 인식된 위치 설정, 간격을 넘어서는 부분 및 선택적인 부드러운 전환 기능을 지원합니다.',
          item4: 'Esc 키 입력, 비활성화 상태, 프로그램 제거 또는 트리거를 통해 시야를 종료합니다.',
        },
        accessibility: {
          item1: '팝업 내용을 트리거 설명과 연결하되, 포커스를 이동시키지 않습니다.',
          item2: '터치가 멈춘 상태를 무시하고, 원본 트리거 작동을 유지합니다.',
        },
      },
      toast: {
        description:
          '포털을 통해 시리즈 메시지를 표시할 때, 정기적인 종료, 일시 중단 및 포커스 단축키 기능을 지원합니다.',
        behaviors: {
          item1:
            '포털을 통해 열린 메시지를 공유 시야에 넣을 수 있으며, 제어 가능한 상태 또는 제어 불가능한 상태 모두 지원됩니다.',
          item2: '포인터 또는 포커스가 내부에 있을 경우, 타이밍 중단 기능이 자동으로 종료됩니다.',
          item3:
            '여러 메시지가 쌓일 수 있으며, 프로바이어어의 단축키를 사용하여 포커스를 시야로 이동시킬 수 있습니다.',
        },
        accessibility: {
          item1:
            '예의 바른 상태 표시나 즉각적인 알림을 사용하여 실시간 지역 의미를 표현할 수 있습니다.',
          item2: '마운트된 타이틀과 설명은 접근성에 맞게 연동되며, 주의를 분산시키지 않습니다.',
        },
      },
      layout: {
        description:
          '조정되는 사이드바의 접혀 있는 상태와 구조 순서에 대한 의미적 페이지 영역입니다.',
        behaviors: {
          item1:
            '기본적으로 수직으로 배열되는 구조 영역이며, 필요에 따라는 수평으로도 배열될 수 있습니다.',
          item2: '중립적인 Lane 경계를 제공하며, 방향 조합은 의미 있는 콘텐츠 크기와 독립적입니다.',
          item3:
            '제어되거나 제어되지 않는 사이드바의 접혀 있는 상태와 사용자 정의 트리거의 렌더링을 조정합니다.',
          item4:
            '여러 개의 독립적인 사이드바를 지원하며, 렌더링 함수를 통해 사이드바의 상태에 접근할 수 있습니다.',
        },
        accessibility: {
          item1:
            'Lane은 헤더, 아사이드, 메인, 퍼러지와 같은 요소들을 원본 의미 요소를 통해 렌더링하며, Lane은 중립적인 div로 유지됩니다.',
          item2:
            '사이드바 트리거는 키보드가 활성화될 때 그 확장된 상태를 노출시키고, 그 상태를 변경합니다.',
        },
      },
      dock: {
        description:
          '주변 구역의 이동 가능 범위로, 정규화된 끌어당김 또는 연속적인 위치 및 방향 상태를 지원합니다.',
        behaviors: {
          item1: '위치를 부분적인 경계의 네 변 중에서 구성 가능한 부분 집합으로 제한합니다.',
          item2:
            '설정 가능한 균일한 분할 방식의 흡착 또는 연속적인 자유 위치 설정 기능을 지원하며, 수평 또는 수직 방향으로도 작동할 수 있습니다.',
          item3:
            '포인터 드래그 기능을 지원하며, 방향키, Home, End, Alt+Arrow 조합으로 모서리 사이에서 재배치할 수 있습니다.',
          item4:
            '사용자가 명시적으로 제공한 키를 사용하여, 비제어된 위치를 localStorage 또는 sessionStorage에 저장할 수 있습니다.',
          item5:
            '수평 및 수직 방향으로, 전용 이동 핸들을 논리적 시작점 또는 끝부분에 위치시킵니다.',
          item6:
            '독립적인 제어 또는 비제어된 “locked” 및 “pinned” 상태를 제공합니다: 잠그는 기능은 이동을 방지하고, 고정된 위치는 이동을 허용하지 않습니다.',
        },
        accessibility: {
          item1:
            '원본 버튼을 전용 모바일 핸들로 사용하여 Dock 내 내용이 독립적으로 작동할 수 있도록 합니다.',
          item2:
            '손잡이는 기본적으로 무비문서 이름, 논리적인 시작/종료 위치, 그리고 터치 및 전환을 위한 키보드 단축키를 포함합니다.',
        },
      },
    },
    examples: {
      previousSlide: '이전 페이지',
      nextSlide: '다음 페이지',
      previousMonth: '지난달',
      nextMonth: '다음 달',
      chooseDate: '날짜 선택',
      overview: '개요',
      accordionContentIsDisclosedByItsTrigger: '아코르드он 콘텐츠는 해당 트리거에 의해 확장됩니다.',
      details: '예시 상세 정보',
      aSecondIndependentlyAddressableSection: '두 번째로, 독립적으로 접근할 수 있는 섹션입니다.',
      primitives: '프리미티브',
      navigation: '내비게이션',
      breadcrumb: '이동 경로',
      frequency: '주파수',
      daily: '매일',
      weekly: '매주',
      projectDetails: '항목 상세 정보',
      createdWithATriggerAndADisclosureRegion: '트리거와 확장 영역을 통해 생성됩니다.',
      findACommand: '검색 명령어',
      searchCommands: '검색 명령',
      noMatchingCommand: '일치하는 명령어가 없습니다.',
      actions: '작동',
      newFile: '새로운 파일 생성',
      openSettings: '설정을 열기',
      rightClickThisFile: '이 파일을 우클릭하세요.',
      rename: '이름 변경',
      duplicate: '복사 생성',
      editProfile: '예시 내용 편집 설명',
      profile: '예시 상세 정보',
      updateYourPublicDetails: '공개 정보를 업데이트합니다.',
      displayName: '표시 이름',
      done: '완료',
      archive: '아카이브',
      movePrimitiveDock: '모바일 원격 도크',
      dock: '드롭',
      header: '헤더',
      toggleSidebar: '캐테고리 전환',
      exampleSidebar: '예시 서브탱',
      sidebar: '사이드바',
      mainContent: '주요 내용',
      footer: '푸터',
      openMenu: '메뉴를 열기',
      copy: '복사',
      paste: '붙여넣기',
      export: '내보내기',
      exampleApplication: '예시 응용 프로그램',
      file: '파일',
      new: '새로 만들기',
      save: '저장',
      edit: '수정',
      undo: '철회',
      redo: '다시 수행하기',
      exampleNavigation: '예시된 네비게이션',
      learn: '배우기',
      guides: '가이드북',
      examples: '예제',
      previous: '이전',
      next: '다음',
      openPopover: '열린 포포오버',
      thisPanelIsPositionedRelativeToItsTrigger: '이 패널은 트리거에 비해 위치가 조정됩니다.',
      close: '닫기',
      density: '밀도',
      compact: '콤팩트',
      comfortable: '편안함',
      project: '항목',
      chooseProject: '항목 선택',
      virgoDocs: '항목 A',
      primitiveInformation: '원어 정보',
      aHeadlessTabPanel: '스타일이 없는 태그 페이지판입니다.',
      composableRootListTabAndPanelParts: '조합할 수 있는 root, list, tab 및 panel 부분들입니다.',
      showToast: '메시지 표시',
      saved: '저장되었습니다.',
      yourChangesAreReady: '변경 사항이 준비되었습니다.',
      dismiss: '종료',
      hoverOrFocus: '잠시 멈추거나 초점을 맞추기',
      helpfulContext: '컨텍스트 팁',
      nativeButton: '원본 버튼',
      projectName: '항목 이름',
      notifications: '메시지',
      notes: '참고사항',
      moveYourMouseHere: '마우스를 여기로 이동시켜 주세요.',
      pointerFeedback: '커서',
      headlessByDefault: '기본적으로 스타일이 없습니다.',
    },
  },
  components: {
    catalogue: {
      title: '컴포넌트',
      description:
        '직접 사용할 수 있는 React 인터페이스 컴포넌트로, 일반적인 인터페이스 요구사항에 대해 일관된 스타일과 상호작용을 제공합니다.',
      component: '컴포넌트 {{index}}',
      groups: {
        general: '기본',
        layout: '레이아웃',
        navigation: '탐색',
        'data-entry': '데이터 입력',
        interaction: '상호작용',
        'data-display': '데이터 표시',
        feedback: '피드백',
        actions: '동작',
      },
      sidebarLabels: {
        statistic: '통계',
        result: '결과',
        carousel: '캐러셀',
        steps: '단계',
        collapsible: '접이식 영역',
        slider: '슬라이더',
        'color-picker': '색상 선택기',
        'time-picker': '시간 선택기',
        'date-picker': '날짜 선택기',
        calendar: '달력',
        timeline: '타임라인',
        form: '폼',
        field: '입력 필드',
        table: '테이블',
        tree: '트리',
        combobox: '콤보 상자',
        toolbar: '도구 모음',
        button: '버튼',
        surface: '표면',
        dock: '도크',
        layout: '레이아웃',
        separator: '구분선',
        breadcrumb: '이동 경로',
        dropdown: '드롭다운',
        'navigation-menu': '탐색 메뉴',
        pagination: '페이지 탐색',
        tabs: '탭',
        checkbox: '체크박스',
        input: '텍스트 입력',
        radio: '라디오 버튼',
        'segmented-control': '분할 선택',
        select: '선택 상자',
        switch: '스위치',
        cursor: '커서',
        accordion: '아코디언',
        avatar: '아바타',
        badge: '배지',
        card: '카드',
        empty: '빈 상태',
        popover: '팝오버',
        kbd: '키보드 키',
        tag: '태그',
        tooltip: '툴팁',
        alert: '알림',
        dialog: '대화 상자',
        drawer: '서랍',
        progress: '진행률',
        skeleton: '스켈레톤',
        spinner: '스피너',
        toast: '토스트',
        command: '명령 팔레트',
        'context-menu': '상황에 맞는 메뉴',
        'floating-action': '플로팅 버튼',
        menu: '메뉴',
        menubar: '메뉴 모음',
      },
      metadata: {
        statistic: '태그, 수치, 접미사, 변화 추세, 그리고 보조 설명을 포함하는 통계 지표입니다.',
        result: '상태, 제목, 복구 작업 및 보조 내용에 대한 결과 피드백을 포함합니다.',
        carousel: '콘텐츠 캐스팅',
        steps: '단계',
        collapsible: '접이 가능한 영역',
        slider: '원본 숫자 슬라이더는 범위 제한, 키보드 조작, 통합된 필드 의미를 지원합니다.',
        'color-picker':
          '원본 색상을 사용하거나 재사용 가능한 HEX 색상판을 통해 불투명한 sRGB 색상을 선택할 수 있습니다.',
        'time-picker':
          '로컨 시간 입력 가능하며, 원본 단편 편집, 정밀도 설정 및 브라우저 제한 검증 기능을 지원합니다.',
        'date-picker': '원본 날짜 입력란과 캘린더 플로터는 같은 날짜 값을 공유합니다.',
        calendar:
          '현지화된 달력 그리드로, 개별적으로 선택 및 표시 상태를 지정할 수 있으며, 날짜 제한 및 키보드 조작 기능도 지원됩니다.',
        timeline: '시간, 설명, 진행 상태가 명시된 순서 있는 이벤트 시퀀스입니다.',
        form: '원시 폼 조합과 통합 필드 레이아웃. 데이터 관리, 검증 및 제출 상태.',
        field: '단일 컨트롤 필드로, 태그, 설명, 메시지 및 상태와 자동으로 연동됩니다.',
        table:
          '행 간격, 정렬, 테두리와 오버플로를 설정할 수 있는 시맨틱 표입니다. 데이터 처리는 애플리케이션에서 담당합니다.',
        tree: '접근 가능한 중첩 레벨로, 명시적인 선택, 제어된 확장 및 키보드 탐색 기능을 지원합니다.',
        combobox:
          '편집 가능한 단일 선택 목록으로, 필터링 기능을 지원하며, 입력 방식에 맞는 키보드 상호작용 및 공유 플로터 위치 지정 기능도 제공됩니다.',
        toolbar:
          '조합된 독립적인 조작과 팝업 레이어의 트리거 버튼을 지원하며, 방향키를 사용하여 내비게이션도 가능합니다.',
        button: '텍스트 태그나 접근성 아이콘 버튼을 통해 즉시 작동을 유발할 수 있습니다.',
        surface:
          '기존의 공간에 시각적인 외관, 장식적인 배경 및 재료를 제공합니다. 내용을 배열하거나 구조적 의미를 부여하지는 않습니다.',
        dock: '이동 가능한 인터페이스 영역을 경계선에 부착할 수 있으며, 끌어당기거나 연속적인 위치 조절, 독립적인 이동 및 잠그기 기능을 지원합니다. 또한, 브라우저에서의 영구적인 저장 기능도 선택적으로 사용할 수 있습니다.',
        layout:
          '조합적 의미 영역과 독립적인 공간 구역이 결합되어 있으며, 접이 가능한 사이드바, 스티키 또는 고정된 제목 영역, 반응형 크기 및 공유된 Surface 스타일을 지원합니다. 내비게이션은 독립적으로 유지됩니다.',
        separator: '시각적, 의미적 또는 두 가지 측면에서 인접한 콘텐츠를 구분합니다.',
        breadcrumb: '원본 링크를 통해 현재 페이지의 항목 표시 레벨 내의 현재 위치로 이동합니다.',
        dropdown:
          '마우스를 올리거나 클릭해 여는 상황별 작업 메뉴입니다. 12가지 배치와 분할 버튼을 지원합니다.',
        'navigation-menu':
          '수평 또는 수직으로 탐색 링크를 표시할 수 있으며, 활성화, 비활성화 및 중첩된 탐색 기능을 지원합니다.',
        pagination:
          '경계가 있는 페이지 번호, 선택 가능한 총 수, 매 페이지의 항목 수를 설정하여 빠른 이동 기능을 통해 페이지들을 나열합니다.',
        tabs: '표준 탭 레이블의 의미, 키보드 탐색 및 line, plain 또는 card 스타일로 관련 콘텐츠 패널을 전환할 수 있습니다.',
        checkbox:
          '독립적인 부울 옵션을 전환할 수 있으며, 그룹별 선택 및 일부 항목을 선택하는 기능을 지원합니다.',
        input:
          '단일 행 텍스트를 받아들일 수 있으며, 장식 표시, 비우기, 비밀번호 표시 및 원본 입력 기능을 선택적으로 지원합니다.',
        radio: '표준 원형 단일 선택 컨트롤을 사용하여, 그룹 내에서 하나의 값을 선택합니다.',
        'segmented-control':
          '연결된 여러 선택지들을 통해 콤패트한 형태로 표시되며, 단일 선택 옵션의 의미에 기반합니다.',
        select:
          '키보드로 하나 이상의 값을 선택합니다. Select.Group으로 관련 항목을 묶어 이름을 지정하고 Select.Separator로 구분선을 추가합니다.',
        switch:
          '익숙한 캡슐형 컨트롤이나 콘솔 툴바를 통해 인터널 이벤트의 상태를 전환할 수 있습니다.',
        cursor:
          '제한된 범위의 마우스 추적, 반투명한 Virgo 포인터, 그리고 재사용 가능한 포인터 추적 피드백 기능.',
        accordion:
          '관련 섹션을 테마가 적용된 패널로 구성합니다. 각 패널을 독립적으로 펼치거나 한 번에 하나만 열 수 있습니다.',
        avatar: '이미지를 통해 개인, 팀 또는 단체를 나타낼 수 있습니다.',
        badge: '콤팩트 카운트나 상태 마크를 다른 요소에 부착하는 것도 가능합니다.',
        card: '관련된 내용들을 하나의 그룹으로 구성하되, 상호작용 관련된 의미는 추가하지 않습니다.',
        empty: '조직이 제공하는 응용 프로그램의 빈 콘텐츠 메시지와 선택적 작업들.',
        popover: '콘텐츠와 상호작용을 위한 비동기적인 부동 패널입니다.',
        kbd: '개별 키와 단축키 조합을 표시합니다.',
        tag: '콤팩트하고 독립적인 분류 또는 상태 메타 정보를 표현합니다.',
        tooltip: '잠시 멈추거나 키보드가 초점을 맞추었을 때, 간단한 비교태적 설명이 표시됩니다.',
        alert:
          '의미적 의도, 구조화된 콘텐츠, 그리고 선택 가능한 사용자 조작을 통해, 내부 페이지나 폼의 피드백을 지속적으로 제공합니다.',
        dialog:
          'Virgo 오버레이 패널에 특정 콘텐츠나 짧은 작업을 모달 또는 비모달 방식으로 표시합니다.',
        drawer:
          'Dialog를 기반으로 화면 가장자리에서 임시 작업 패널을 열며, 기존 상호작용 방식을 그대로 사용합니다.',
        progress: '진행 중인 작업의 알려진 완료량을 표현합니다.',
        skeleton: '레이아웃 로드 시 시각적 콘텐츠를 제공합니다.',
        spinner: '불확실한 작업 시간을 지시하며, 비동기 상태를 관리하지 않습니다.',
        toast:
          '통지 카드 또는 간결한 피드백을 통해 간단한 비블로킹 결과를 전달할 수 있으며, 선택적인 조작 및 타이밍 종료 기능도 지원됩니다.',
        command: '내부 목록이나 대화상자 명령판에서 검색하여 관련 명령을 실행합니다.',
        'context-menu':
          '현재 컨텍스트에 대한 작업을 제공하며, 포인터 위치나 키보드를 통해 열립니다.',
        'floating-action':
          '단계적인 원형 조작 기능은 별도로 사용하거나 장애물 없는 팝업 기능과 결합하여 사용할 수 있습니다. 위치 결정은 컨테이너 레이아웃에 의해 처리됩니다.',
        menu: '버튼을 통해 발생하는 작업으로, 공유된 선택항목, 단일 선택항목 및 중첩된 메뉴 항목이 포함됩니다.',
        menubar:
          '수평적인 포인트 이동과 메뉴 열기의 조화를 통해, 애플리케이션 조작 그룹을 구성합니다.',
      },
    },
    carousel: {
      overview: {
        description:
          '이미지와 대화형 페이지를 담는 캐러셀입니다. 탐색, 애니메이션, 접근성 및 재생은 캐러셀이 관리하고 콘텐츠는 사용자가 제공합니다.',
      },
      specimen: {
        referenceSpecimen: '참고 샘플',
        contract: '동일한 외형, 임의의 내용',
      },
    },
    collapsible: {
      overview: {
        description:
          '확장 버튼과 이름을 지정할 수 있는 영역으로 구성되어 있으며, 제어 가능한 확장과 비제어 가능한 확장을 지원합니다.',
      },
      specimen: {
        referenceSpecimen: '참고 샘플',
        contract: '업무 담당 부서',
      },
    },
    steps: {
      overview: {
        description:
          '순서 있는 절차를 보여주며, 업무 담당자의 진행 상황과 선택 가능한 단계별 작업을 명확히 설명합니다.',
      },
      specimen: {
        referenceSpecimen: '참고 샘플',
        contract: '업무 담당 부서',
      },
    },
    timeline: {
      overview: {
        description: '시간, 설명, 진행 상태가 명시된 순서 있는 이벤트 시퀀스입니다.',
      },
      specimen: {
        referenceSpecimen: '참고 샘플',
        contract: '의미적 결합',
      },
    },
    calendar: {
      overview: {
        description:
          '현지화된 캘린터는 콤팩트한 디자인과 넓은 패널 구조를 제공합니다. 달/연도 보기, 날짜 제한 기능, 키보드 탐색 기능도 지원됩니다.',
      },
      specimen: {
        referenceSpecimen: '참고 샘플',
        contract: '의미적 결합',
      },
    },
    datePicker: {
      overview: {
        description: '원본 날짜 입력란과 캘린더 플로터는 같은 날짜 값을 공유합니다.',
      },
      specimen: {
        referenceSpecimen: '참고 샘플',
        contract: '의미적 결합',
      },
    },
    timePicker: {
      overview: {
        description:
          '주제에 따라 시간을 선택하고, 원본 편집 및 제약 검사를 유지할 수 있습니다. 루프, 초 단위의 설정 및 취소/완료 작업도 구성할 수 있습니다.',
      },
      specimen: {
        referenceSpecimen: '참고 샘플',
        contract: '의미적 결합',
      },
    },
    colorPicker: {
      overview: {
        description:
          '색상 블록과 색상 값 트리거, HEX/RGB 편집, 색상 및 선택 가능한 불투명도의 sRGB 색상 추출 기능을 지원합니다.',
      },
      specimen: {
        referenceSpecimen: '참고 샘플',
        contract: '의미적 결합',
      },
    },
    slider: {
      overview: {
        description:
          '단일 값과 다중 슬라이버 값 입력 기능을 지원하며, 범위 제한, 키보드 조작, 통합된 필드 의미 체계도 제공됩니다.',
      },
      specimen: {
        referenceSpecimen: '참고 샘플',
        contract: '의미적 결합',
      },
    },
    accordion: {
      overview: {
        description:
          '액세스 가능한 제목 버튼과 태그가 붙은 콘텐츠 영역을 통해, 관련 장들을 점차적으로 펼쳐보세요.',
      },
      facts: {
        modes: '모드',
        sizes: '크기',
        variants: '변형',
      },
      specimen: {
        referenceSpecimen: '참고 샘플',
        ariaHeadings: 'ARIA 제목',
        arrowNavigation: '방향키로 이동하기',
        defaultStyle: '기본 스타일',
      },
      variants: {
        title: '변형',
        description:
          'default는 분리선을 사용하고, bordered는 항목들을 같은 표면으로 통합합니다. ghost는 시각적인 분리를 제거합니다.',
      },
      sizes: {
        title: '크기',
        description:
          '크기를 일괄 조정하여 제목의 높이, 글꼴, 아이콘 및 내용과의 간격을 맞추어 전체적인 밀도를 조절합니다.',
      },
      modes: {
        title: '모드 선택',
        description:
          '단일 모드에서는 최대 한 개의 섹션만을 펼칠 수 있습니다. 다중 모드에서는 각 섹션을 별도로 전환할 수 있습니다.',
      },
    },
    alert: {
      overview: {
        description:
          '의미적 의도, 구조화된 콘텐츠, 애플리케이션 관리 등의 기능을 통해, 현재 컨텍스트 내에서 페이지 레벨의 피드백을 지속적으로 제공합니다.',
      },
      facts: {
        intents: '의미적 의도',
        variants: '변형',
        default: '기본값',
        soft: '부드럽다',
      },
      specimen: {
        referenceSpecimen: '참고 샘플',
        persistent: '지속적으로 표시됨',
        inline: '업계 내에서',
        themeAware: '적합한 테마',
      },
      intents: {
        title: '의미적 의도',
        description:
          '상태 아이콘은 다양한 의미를 강조하여, 단순한 색상만으로 정보를 전달하는 것을 피합니다.',
      },
      content: {
        title: '내용 구조',
        description:
          '간단한 제목만 사용할 수 있습니다. 설명이나 복구 지침이 필요한 경우에만 설명을 추가해야 합니다.',
      },
      action: {
        title: '응용 작동',
        description:
          'Action은 레이아웃 슬롯입니다. 애플리케이션이 컨트롤을 제공하고 그 동작을 관리합니다.',
      },
      close: {
        title: '닫을 수 있음',
        description:
          '종료 작업은 사용자에게만 알림을 전달합니다. 이 예시는 애플리케이션 상태를 통해 메시지를 제거하는 방식으로, 복구 기능도 지원됩니다.',
      },
      customIcon: {
        title: '사용자 정의 아이콘',
        description: '사용자 정의 상태 아이콘과 의미 있는 색상을 사용합니다.',
      },
    },
    avatar: {
      overview: {
        description:
          '토큰 기반의 크기 설정, 안정적인 보조 콘텐츠, 그리고 간단한 그룹화 방식으로 신원 정보 이미지를 표현합니다.',
      },
      facts: {
        sources: '출처',
        image: '이미지',
        fallback: '후보 내용',
        text: '텍스트',
        composition: '조합',
        group: '그룹화',
      },
      specimen: {
        referenceSpecimen: '참고 샘플',
        image: '이미지',
        fallback: '후보 내용',
        presenceAndGroup: '온라인 상태 및 그룹별 분류',
      },
      content: {
        title: '이미지와 보조 콘텐츠',
        description:
          '이미지 출처가 없거나 로드 시 문제가 발생할 경우, 백그라운드 콘텐츠가 표시됩니다.',
      },
      sizes: {
        title: '크기와 형태',
        description:
          '세 가지 고정된 크기로, 원형의 개인 프로필 이미지와 사각형의 실제 이미지를 지원합니다.',
      },
      composition: {
        title: '배지와 그룹의 조합',
        description:
          '온라인 상태는 Badge가 담당합니다. 그룹들은 경량 버전의 시각적 컬렉션으로 유지됩니다.',
      },
    },
    badge: {
      overview: {
        description:
          '호스트 요소에 부착된 소형 카운트나 상태 표시 마크도, 별도의 행으로 표시될 수 있습니다.',
      },
      facts: {
        forms: '형태',
        count: '계수하기',
        status: '상태',
        dot: '원점',
        standalone: '독립적으로 사용하기',
        inline: '업계 내에서',
      },
      specimen: {
        referenceSpecimen: '참고 샘플',
        attachedCount: '부착 계수',
        statusDot: '상태 점',
        inlineMetadata: '업계 관련 메타 정보',
      },
      counts: {
        title: '계수와 버블',
        description:
          '숫자 값은 최대치인 max로 제한되도록 간소화되어 표시됩니다. 명시적으로 showZero을 설정하지 않는 한, 0 값은 숨겨집니다.',
      },
      status: {
        title: '점과 의미적 의도',
        description:
          '의미 있는 점들은 무료 태그를 사용하며, 의미론적 의도는 임의의 색상에 의존하지 않습니다.',
      },
      composition: {
        title: '버튼, 아이콘 및 독립적인 로고',
        description:
          '지표기는 포인터 이벤트를 무시하며, 포함된 컨트롤은 정상적인 상호작용을 유지합니다.',
      },
      motion: {
        title: '호흡하는 원형 점',
        description:
          'animation="breathe"를 통해 활성화합니다. 시스템이 동적 효과를 줄이는 기능을 활성화할 때는 정적인 상태를 유지합니다.',
        static: '정적인 점',
        breathing: '호흡하는 원형 점',
      },
    },
    breadcrumb: {
      overview: {
        description:
          '원시 링크, 정렬된 목록 시맨틱, 그리고 명확한 현재 페이지 표시를 통해, 레벨 구조 내의 현재 위치를 나타냅니다.',
      },
      facts: {
        items: '항목 수',
        separator: '구분자',
        custom: '사용자 정의',
        semantics: '의미',
        native: '원시적/생성되지 않은',
      },
      specimen: {
        referenceSpecimen: '참고 샘플',
        nativeLinks: '원시 링크',
        orderedPath: '순서 있는 경로',
        currentPage: '현재 페이지',
      },
      basic: {
        title: '기본 사용법',
        description: '상위 경로는 원본 링크를 사용하며, 마지막 항목은 현재 페이지를 나타냅니다.',
      },
      icons: {
        title: '아이콘',
        description:
          '디자인 아이콘은 목록 아이콘과 결합될 수 있으며, 기본적인 구분 기호나 링크의 의미는 변경되지 않습니다.',
      },
      separator: {
        title: '구분자',
        description: '단지 장식 구분자만 변경합니다. 항목의 내용과 레벨은 동일하게 유지됩니다.',
      },
      dynamicValue: {
        title: '동적 값',
        description:
          '실행 시 값은 ReactNode 엔트리의 내용을 통해 자연스럽게 표시될 수 있으며, 라우팅을 통합할 필요가 없습니다.',
      },
    },
    kbd: {
      description: '개별 키와 단축키 조합을 표시합니다.',
      referenceSpecimen: '표시 예시',
      actions: '단축키 조합',
      keyboard: 'Kbd는 키를 표시하고 앱에서 단축키 동작을 처리합니다.',
      exampleDescription: '그룹의 키 크기를 통일하고 기호 조합에 스크린 리더용 이름을 지정합니다.',
      command: '커맨드 시프트 P',
      control: '컨트롤 K',
      search: '검색',
      dismiss: '닫기',
    },
    toolbar: {
      exampleDescription:
        '독립적인 버튼을 사용하면 아이콘과 텍스트를 업데이트할 수 있으며, 메뉴도 열 수 있습니다.',
      description:
        '조합된 독립적인 조작과 팝업 레이어의 트리거 버튼을 사용하며, 공통된 선택 값은 관리되지 않습니다.',
      referenceSpecimen: '참고 샘플',
      actions: '도구 모음 조작',
      keyboard:
        'Tab을 사용하여 들어오고 나갑니다; 방향키, Home 및 End 키는 사용 가능한 컨트롤 사이를 이동시킵니다. 입력란과 열린 메뉴는 자체적인 키보드 조작 기능을 유지합니다.',
      export: '내보내기',
      theme: '테마 아이콘 변경',
      more: '더 많은 조작들',
      profile: '내 정보',
      settings: '설정',
    },
    button: {
      groups: {
        title: '버튼 그룹',
        description:
          '조합과 관련된 독립적인 조작 기능을 지원하며, 간격이나 연결된 모서리 부분도 가능합니다. 공통된 선택된 값은 관리되지 않습니다.',
        reset: '디폴트 설정으로 복원',
        done: '완료',
        editing: '편집 작업',
        copy: '복사',
        paste: '붙여넣기',
      },
      overview: {
        description:
          '클릭이나 키보드 입력으로 동작을 실행합니다. Virgo 프리미티브를 기반으로 하며 디자인 토큰으로 스타일을 통일했습니다.',
      },
      facts: {
        variants: '변형',
        sizes: '크기',
        states: '상태',
      },
      specimen: {
        referenceSpecimen: '참고 샘플',
      },
      variants: {
        title: '버튼 스타일',
        description: '동작의 중요도에 따라 네 가지 스타일을 선택할 수 있습니다.',
      },
      sizes: {
        title: '크기',
        description: '네 가지 종류의 크기는 모두 Virgo 크기 기준 체계와 직접적으로 일치합니다.',
      },
      icons: {
        title: '아이콘',
        description: '아이콘은 currentColor를 계승하며, 크기와 간격은 Button에 의해 관리됩니다.',
      },
      states: {
        title: '상태',
        description:
          '잠시 멈추고 활성화된 상태는 직접적으로 상호작용할 수 있습니다. Tab 키를 사용하여 ‘focus-visible’ 상태를 확인할 수 있습니다.',
      },
    },
    card: {
      overview: {
        description:
          'Surface 토큰을 기반으로 콘텐츠 구조를 조직화하며, 암시적인 상호작용을 도입하지 않습니다.',
      },
      facts: {
        variants: '변형',
        sizes: '크기',
        slots: '슬롯',
      },
      specimen: {
        referenceSpecimen: '참고 샘플',
        surfaceBacked: 'Surface 기반으로',
        consumerOwnedContent: '콘텐츠는 사용자가 제공합니다.',
        explicitActions: '명시적인 조작',
      },
      structure: {
        title: '기본 사용법과 제목 영역',
        description: '카드 관련 내용; 문서의 제목 레벨은 사용자가 선택합니다.',
      },
      actions: {
        title: '하단 버튼',
        description: '이러한 작업들은 명시적인 컨트롤 형태로 Footer 슬롯에 조합됩니다.',
      },
      variants: {
        title: '선명도와 레벨',
        description:
          '이 변형은 기존의 Surface의 테두, 색상, 둥근 모서리, 그리고 레벨 토큰과 직접적으로 일치합니다.',
      },
      composition: {
        title: '아바타, 배지 및 그 조합',
        description:
          '카드는 일반적인 자료들을 받아들인다. 내용이 반드시 해당 구조를 사용해야 한다는 제한은 없다.',
      },
    },
    checkbox: {
      overview: {
        description:
          '일치하는 형태의 표준 모양을 가진 부울 및 다중 선택 컨트롤을 사용합니다. 원본 체크박스 기반의 기능에, 선택된 항목을 그룹화하는 기능도 포함됩니다.',
      },
      facts: {
        selection: '선택하기',
        disabled: '사용 안 함',
        group: '그룹화',
        yes: '지원',
      },
      specimen: {
        referenceSpecimen: '참고 샘플',
        '16pxControl': '컨트롤 크기: 16px',
        radius4: '둥근 모양 4개',
      },
      basic: {
        title: '기본 사용법',
        description:
          '체크박스는 선택하지 않은 상태, 선택한 상태, 그리고 일부 선택된 상태에서 동일한 표준 크기를 사용합니다.',
      },
      disabled: {
        title: '사용 안 함',
        description:
          '비활성화 시 선택되지 않은 상태, 선택된 상태, 부분적으로 선택된 상태를 유지하며, 별도의 시각적 변형을 도입하지 않습니다.',
      },
      group: {
        title: '그룹화',
        description:
          '체크박스 그룹 기능은 여러 값을 조율할 수 있으며, 각 체크박스은 여전히 원본 폼의 의미를 유지합니다.',
      },
      checkAll: {
        title: '전체 선택',
        description: '불확실한 상태는 자연스럽게 그룹화된 항목들 중 일부가 선택된 것을 나타냅니다.',
      },
    },
    command: {
      overview: {
        description:
          '검색 애플리케이션 작업 시, 포커스가 단일 입력란에 유지되며 현재 결과가 실행됩니다.',
      },
      facts: {
        modes: '모드',
        inlineDialog: '내부 · 대화상자',
        search: '검색',
        builtIn: '내장된',
        results: '결과',
        grouped: '그룹화',
      },
      specimen: {
        referenceSpecimen: '참고 샘플',
        singleInput: '단일 입력란',
        groupedResults: '그룹 분류 결과',
        keyboardFirst: '키보드 우선',
      },
      inline: {
        title: '내부 명령어 목록',
        description:
          '설정이나 홈을 입력하세요. 방향키를 사용하여 현재 옵션을 전환하고, Enter 키를 눌러 선택을 실행하세요.',
      },
      dialog: {
        title: '대화상자 명령판',
        description:
          '버튼을 눌러 열거나, 이 예제에 초점을 맞춘 후 ⌘/Ctrl K를 누릅니다. 단축키는 페이지의 다른 부분에서의 키 입력을 방해하지 않습니다.',
      },
      filter: {
        title: '사용자 정의 필터링',
        description: '이 목록은 각 명령어의 시작 부분만 일치합니다.',
      },
    },
    cursor: {
      overview: {
        description:
          '작은 유리 막대기 덕분에, 문맥적 정보가 바로 뒤따라오게 됩니다. 이 기능은 캔버스, 편집기, 또는 전체 앱에까지 적용될 수 있습니다.',
      },
      facts: {
        input: '입력하기',
        mouseAware: '마우스를 인식하는 기능',
        visual: '시각적 표현',
        yoursOrVirgo: '직접 만든 아이콘 또는 Virgo',
        feedback: '피드백',
        pointerFollow: '포인터를 따라가기',
      },
      specimen: {
        summary: '동적 컨텍스트',
        referenceSpecimen: '참고 샘플',
        scopedInput: '입력 범위를 제한합니다.',
        customVisuals: '사용자 정의 비주얼',
        keyboardReady: '키보드 지원',
      },
      lifecycle: {
        title: '생명주기',
        description:
          '커서 관리는 추적 및 시각적 표현을 포함하며, 사용자는 가장 최근의 범위를 구독합니다.',
        note: '마우스 좌표는 각 애니메이션 프레임마다 한 번씩 병합됩니다. 범위를 벗어나거나, 스크롤이 발생하거나, 창의 초점이 맞지 않거나, 가시성에 변화가 생기거나, 취소되거나, 라우팅이 재설정되거나, 프로그램이 제거될 경우, 포인터 추적 관련 피드백이 사라집니다. 터치 및 트랙패드 사용 시에는 원본 입력 동작이 유지됩니다. 키보드로 트리거된 툴팁에서는 요소의 앵커 점과 설명이 계속 연결됩니다.',
      },
    },
    dialog: {
      overview: {
        description:
          '명확한 제목, 구조화된 콘텐츠, 예측 가능한 작업 과정을 통해, 주의를 의사결정이나 단기적인 작업에 집중시킵니다.',
      },
      facts: {
        sizes: '크기',
        default: '기본값',
        modal: '모달',
        style: '스타일',
        themeContract: 'Theme Contract',
      },
      specimen: {
        referenceSpecimen: '참고 샘플',
        focusTrapped: '초점은 내부에 집중됩니다.',
        escapeReady: '엑스레이스 지원',
        themeAware: '적합한 테마',
      },
      sizes: {
        title: '크기',
        description:
          '작업을 편안하게 수행할 수 있는 가장 작은 패널을 선택하세요. 크기의 경우 너비, 간격, 제목 레벨이 동시에 변경됩니다.',
      },
      form: {
        title: '폼 대화상자',
        description: '제어된 상태에서는 데이터 처리가 완료된 후 대화상자를 닫을 수 있습니다.',
      },
    },
    dock: {
      overview: {
        description:
          '이동 가능한 인터페이스 영역을 경계선에 부착할 수 있으며, 끌어당기거나 연속적인 위치 조절, 독립적인 이동 및 잠그기 기능을 지원합니다. 또한, 브라우저에서의 영구적인 저장 기능도 선택적으로 사용할 수 있습니다.',
      },
      facts: {
        edges: '변계',
        positioning: '위치 설정',
        orientations: '방향',
        storage: '저장',
      },
      specimen: {
        summary: '상단 · 12개의 흡착 구역',
        referenceSpecimen: '참고 샘플',
        interactionChrome: '대화형 컨트롤',
        snapFreePlacement: '흡착과 자유로운 위치 설정',
        keyboardRepositioning: '키보드의 위치를 다시 조정합니다.',
        startEndHandle: '시작/끝부분 핸들',
      },
      controlledPlacement: {
        title: '위치 제어',
        description:
          '제품 상태를 통해 top, right, bottom, left 위치를 제어할 수 있으며, 포인트와 키보드의 상호작용은 여전히 정규화된 위치를 보고합니다.',
      },
      freePositioning: {
        title: '자유로운 위치 설정',
        description:
          'snapDivisions를 false로 설정하면 포인터를 연속적으로 이동하고 정확한 기본 위치를 지정하며 키보드로 1%씩 조절할 수 있습니다.',
      },
      persistentPlacement: {
        title: '지속적인 위치 정보',
        description:
          '비제어된 도크는 사용자가 명시적으로 제공하는 키를 사용하여 로컬 또는 세션 저장소에서 균일화된 위치로 복원할 수 있습니다.',
      },
      handlePosition: {
        title: '호이스팅 위치',
        description:
          'Dock.Handle는 기본적으로 논리적 시작점을 나타내지만, 필요에 따라 논리적 끝부분으로 이동시킬 수도 있습니다. 이 경우, API를 수평 또는 수직의 물리적 방향으로 매핑할 필요가 없습니다.',
      },
      lockPin: {
        title: '잠그기와 고정하기',
        description:
          '각 도크에는 팝업 알림이 있는 잠그기 및 고정된 컨트롤이 포함되어 있으며, 하단으로 끌어올리거나 초점을 맞추면 표시됩니다. 잠그기는 컨트롤의 이동을 방지하는 기능이며, 고정 기능은 콘텐츠가 스크롤되는 동안 도크의 위치를 유지해줍니다.',
      },
    },
    drawer: {
      overview: {
        description:
          '임시 검사기, 설정 패널 또는 보조 예제 영역을 임의의 화면 가장자리에서 열어보세요. 동시에 Dialog의 인터페이스 모델을 유지합니다.',
      },
      facts: {
        placements: '위치',
        sizes: '크기',
        default: '기본값',
        right: '오른쪽',
      },
      specimen: {
        referenceSpecimen: '참고 샘플',
        dialogBehavior: '대화상대 행동',
        edgeMotion: '주변 움직임 효과',
        scrollableBody: '스크롤 가능한 본문',
      },
      placements: {
        title: '위치',
        description:
          '하위 레벨의 예시 영역의 맥락을 가장 잘 유지할 수 있는 물리적 화면의 가장자리를 선택합니다.',
      },
      sizes: {
        title: '크기',
        description:
          '크기 조절 기능은 사이드 슬라이닝의 너비와 상단 또는 하단 슬라이닝의 높이를 제어합니다.',
      },
      anatomy: {
        title: '제목 부분, 본문, 하단',
        description:
          '본문은 확장 가능하며 독립적으로 스크롤링될 수 있으며, 제목 영역과 작업 영역은 안정적으로 유지됩니다.',
      },
      form: {
        title: '양식 내용',
        description:
          '제어된 상태에서는 애플리케이션이 폼을 확인하고 저장한 후 패널을 닫을 수 있습니다.',
      },
      nonModal: {
        title: '비모달 서랍',
        description:
          '주변 예시 영역에서 직접적인 상호작용이 필요한 경우, 비모달 동작을 사용해야 합니다.',
      },
    },
    dropdown: {
      overview: {
        description:
          '관련된 작업들을 쉽게 수행할 수 있도록 합니다. 메뉴는 필요한 위치에서 열리며, 명확한 선택 옵션과 익숙한 키보드 조작 방식을 제공합니다.',
      },
      facts: {
        triggers: '작동 방식',
        hoverClick: '하늘에서 내려앉기 / 클릭',
        placement: '위치',
        '12Positions': '12개의 위치',
        actions: '작동',
        splitButton: '분리 버튼',
      },
      specimen: {
        summary: '컨텍스트 조작',
        referenceSpecimen: '참고 샘플',
        virgoIcons: 'Virgo 아이콘',
        keyboardReady: '키보드 지원',
        themeAware: '적합한 테마',
      },
      triggers: {
        title: '잠시 멈추고 클릭하기',
        description:
          '두 가지 활성화 모드가 있습니다. 비활성화된 항목은 사용할 수 없습니다; 파괴적인 작업은 ‘danger’ 스타일로 표시됩니다.',
      },
      placement: {
        title: '위치와 화살표',
        description:
          '12개의 선호하는 위치. 메뉴는 시점 영역의 가장자리에서 뒤집히거나 시프트됩니다. 선택적인 화살표는 트리거에 따라 움직입니다.',
      },
      split: {
        title: '분리 버튼과 사용자 정의 트리거',
        description:
          '주 버튼은 특정 작업을 수행하며, 인접한 버튼은 관련된 작업을 실행합니다. 기본적인 생략 기호나 사용자 정의 Virgo 아이콘을 사용할 수도 있습니다.',
      },
      controlled: {
        title: '제어된 상태와 키보드',
        description:
          '방향키, Home, End를 사용하여 텍스트 입력 시의 이동을 제어합니다. Escape는 포커스로 돌아가게 하고, Tab은 다음 컨트롤로 이동시킵니다.',
      },
      density: {
        title: '크기',
        description:
          '네 가지 트리거의 크기가 일치하도록 메뉴의 밀도를 조절하며, 기존의 Button과 포맷 토큰을 사용합니다.',
      },
    },
    empty: {
      overview: {
        description:
          '애플리션이 공백 내용의 텍스트를 제공하며, 의미론적이고 조합 가능한 구조로 표현됩니다.',
      },
      facts: {
        slots: '슬롯',
        sizes: '크기',
        intent: '의미적 의도',
        neutral: '중성',
      },
      specimen: {
        referenceSpecimen: '참고 샘플',
        consumerCopy: '사용자용 문구/텍스트',
        composableSlots: '조합 가능한 슬롯',
        neutralGuidance: '중성적 인도',
      },
      basic: {
        title: '기본 사용법과 설명',
        description:
          '각 단어는 사용자가 제공합니다; Empty는 단지 안정적인 구조와 표현만을 제공합니다.',
      },
      complete: {
        title: '아이콘, 설명 및 조작 방법',
        description:
          '선택적인 슬롯 조합으로 기존의 아이콘과 컨트롤을 사용할 수 있으며, 비즈니스 로직은 추가되지 않습니다.',
      },
      searchCompact: {
        title: '검색 및 콤패트 상태',
        description: '소형 크기는 제한된 공간에 적합하며, 동일한 구조를 유지합니다.',
      },
    },
    form: {
      overview: {
        description: '원시 폼 조합과 통합 필드 레이아웃. 데이터 관리, 검증 및 제출 상태.',
      },
      specimen: {
        referenceSpecimen: '참고 샘플',
        contract: '의미적 결합',
      },
    },
    field: {
      overview: {
        description: '단일 컨트롤 필드로, 태그, 설명, 메시지 및 상태와 자동으로 연동됩니다.',
      },
      specimen: {
        referenceSpecimen: '참고 샘플',
        contract: '의미적 결합',
      },
    },
    table: {
      overview: {
        description:
          '행 간격, 정렬, 테두리와 오버플로를 설정할 수 있는 시맨틱 표입니다. 데이터 처리는 애플리케이션에서 담당합니다.',
      },
      specimen: {
        referenceSpecimen: '참고 샘플',
        contract: '의미적 결합',
      },
    },
    tree: {
      overview: {
        description:
          '접근 가능한 중첩 레벨로, 명시적인 선택, 제어된 확장 및 키보드 탐색 기능을 지원합니다.',
      },
      specimen: {
        referenceSpecimen: '참고 샘플',
        contract: '의미적 결합',
      },
    },
    combobox: {
      overview: {
        description:
          '편집 가능한 단일 선택 목록으로, 필터링 기능을 지원하며, 입력 방식에 맞는 키보드 상호작용 및 공유 플로터 위치 지정 기능도 제공됩니다.',
      },
      specimen: {
        referenceSpecimen: '참고 샘플',
        contract: '의미적 결합',
      },
    },
    floatingAction: {
      overview: {
        description:
          '단계적인 원형 조작 기능은 별도로 사용하거나 장애물 없는 팝업 기능과 결합하여 사용할 수 있습니다. 위치 결정은 컨테이너 레이아웃에 의해 처리됩니다.',
      },
      facts: {
        parts: '구성 요소',
        states: '상태',
        patterns: '모드',
      },
      specimen: {
        referenceSpecimen: '참고 샘플',
        buttonSemantics: '버튼 의미론',
        circularShape: '원형 모양',
        tokenElevation: '토큰 레벨',
      },
      basic: {
        title: '기본 사용법',
        description:
          'Virgo Button의 변형, 크기, 키보드 활성화 및 비활성화 기능을 독립적으로 조작할 수 있습니다.',
      },
      group: {
        title: '버튼과 팝업 메뉴의 조합',
        description:
          '그룹, 트리거, 콘텐츠는 원형 버튼의 동작과 팝업창의 열림 상태, 초점 처리, 닫힘 동작을 결합합니다.',
      },
      placement: {
        title: '포포버 위치',
        description:
          '그룹화된 작업은 Popover의 위치 설정을 계승합니다. 개별 작업의 위치는 여전히 컨테이너 레이아웃에 의해 결정됩니다.',
      },
    },
    input: {
      overview: {
        description:
          '단일 행 및 여러 행으로 구성된 텍스트 입력 기능에 사용됩니다. Virgo의 기본 프라임리티를 기반으로 하며, 장식된 내용, 비워질 수 있는 값, 비밀번호 표시 기능 등은 Button과 동일한 크기, 레이아웃, 색상 및 애니메이션 기반 체계를 사용합니다.',
      },
      facts: {
        controls: '컨트롤',
        sizes: '크기',
        states: '상태',
      },
      specimen: {
        referenceSpecimen: '참고 샘플',
      },
      sizes: {
        title: '크기',
        description:
          '네 가지 컨트롤의 높이는 Virgo의 크기 기준 체계와 Button의 비율에 맞춰 설정됩니다.',
      },
      content: {
        title: '내용',
        description:
          '공간 배치 텍스트와 입력 값은 네오 입력 시맨틱 및 Virgo 본문 레이아웃을 사용합니다.',
      },
      icons: {
        title: '접두사와 접미사',
        description:
          '전후위는 텍스트, 단위 또는 아이콘을 지원합니다. 텍스트는 내용의 너비에 따라 표시되며, 아이콘은 입력란의 크기에 따라 변경됩니다. 장식적인 스패너는 탭 순서에 포함되지 않으며, 의미 있는 단위는 접근 가능한 태그와 함께 작성되어야 합니다.',
      },
      actions: {
        title: '작동',
        description:
          '지우기 버튼이 있는 입력란, 비밀번호 입력란, 숫자 입력란은 키보드로 조작할 수 있습니다. 숫자 조절 버튼은 기본 min, max, step 규칙을 따릅니다.',
      },
      states: {
        title: '상태',
        description:
          '잠시 멈추기와 초점 맞추기는 직접적으로 상호작용할 수 있습니다. Tab 키를 사용하거나 입력란을 클릭하여 초점 스타일을 확인할 수 있습니다.',
      },
      textarea: {
        title: 'Textarea',
        description:
          '다중 행 입력은 Input 계열의 상태 표현 방식을 그대로 사용하며, 원본 textarea의 의미도 유지됩니다.',
      },
    },
    layout: {
      overview: {
        description:
          '수직, 수평 및 중첩된 조합을 통해, 의미적 영역과 독립적인 공간 구역에 대한 페이지 레벨의 구조를 제공합니다.',
      },
      facts: {
        directions: '방향',
        structures: '구조',
        composition: '조합',
        nested: '중첩',
      },
      specimen: {
        referenceSpecimen: '참고 샘플',
        verticalComposition: '수직 결합',
        laneOwnedBodyRegion: '레인 관리 본문 영역',
        semanticPageSkeleton: '의미론적 페이지 골조',
      },
      structures: {
        title: '레이아웃 구조',
        description:
          '헤더, 레인, 사이드바, 콘텐츠, 푸터, 그리고 컴팩트 레일으로 구성된 총 5가지 조합입니다.',
      },
      behaviors: {
        title: '레이아웃 동작',
        description:
          '표면 처리, 크기 조절, 스티키 또는 고정된 위치 설정, 그리고 레인 경계의 구조적이고 조합 가능한 특성 등이 있습니다.',
        note: '위의 구조를 내비게이션, 표면 및 인터랙션 컨트롤과 결합합니다.',
      },
      header: {
        title: '헤더 조합',
        description:
          '로고와 수평적인 네비게이션 메뉴는 같은 헤더를 공유합니다. Surface는 배경을 제공합니다.',
      },
      sidebar: {
        title: '접이 가능한 사이드바',
        description: '하단 컨트롤을 사용하여 전체 탐색 메뉴와 아이콘 탭 사이를 전환할 수 있습니다.',
      },
      controlled: {
        title: '헤더 트리거',
        description:
          '제어 가능한 사이드바를 사용하면 헤더에 전환 버튼을 배치하고 접기 상태를 관리할 수 있습니다.',
      },
      overlay: {
        title: '캐노피드형 사이드바',
        description:
          '폐쇄 가능한 사이드바의 너비는 0이므로, 내용 위쪽에 펼쳐집니다. 외부 헤더 컨트롤은 항상 사용할 수 있습니다.',
      },
      floatingSidebar: {
        title: '고정되지 않은 사이드바',
        description:
          '독립적인 사이드바는 전체 너비의 콘텐츠 내에 위치합니다. 접이식으로 사용할 수도 있고, 아이템을 열어서 하위 메뉴를 확인할 수도 있습니다.',
      },
      floatingActions: {
        title: '고정되지 않은 조작',
        description:
          '독립적인 조작 및 확장 가능한 조작 버튼들은 콘텐츠의 오른쪽 하단에 위치합니다. 시도해볼 수 있는 버튼들, Esc 키, 그리고 외부 클릭 기능도 있습니다.',
      },
      groupedSidebar: {
        title: '그룹별 탭 메뉴',
        description:
          '롤링 사이드바를 스크롤할 때, 각 그룹의 태그는 다음 그룹이 그들을 대체할 때까지 계속 보일 것입니다. 애드온 포지셔닝은 예시 스타일에 의해 제공됩니다.',
      },
    },
    menuSystem: {
      facts: {
        items: '항목 수',
        shared: '공유',
        input: '입력하기',
        keyboard: '키보드',
        composition: '조합',
        nestedMenus: '중첩합 메뉴',
      },
      specimen: {
        referenceSpecimen: '참고 샘플',
      },
      menu: {
        overview: {
          description:
            '원하는 작업을 선택하세요. 버튼으로 실행하는 작업과 하위 메뉴, 저장된 환경 설정은 같은 메뉴 조작 방식을 사용합니다.',
        },
        specimen: {
          buttonTrigger: '버튼 트리거',
          nestedSubmenu: '중첩메뉴',
          sharedMenuParts: '공유 메뉴 구성 요소들',
        },
      },
      menuActions: {
        title: '아이템 및 하위 메뉴들',
        description:
          '액션을 클릭하세요. Export → Image를 선택하거나 방향키를 사용하여 이동하세요. Esc 키를 눌러 한 층씩 돌아갈 수 있습니다.',
      },
      menuPreferences: {
        title: '체크 및 단일 선택 항목',
        description:
          '선택 후의 선호 설정 메뉴는 열려 있는 상태로 유지됩니다. 단축키 태그는 단지 표시용으로만 사용됩니다.',
      },
      menuDensity: {
        title: '밀도',
        description: '메뉴 행은 루트 노드의 크기와 페이지 테마를 상속받습니다.',
      },
      contextMenu: {
        overview: {
          description:
            '포인터가 가리키는 객체에 대해 작업을 수행합니다. 대상을 우클릭하거나, 포커스를 잡은 후 Shift+F10을 누르거나, 컨텍스트 메뉴를 사용할 수도 있습니다.',
        },
        specimen: {
          objectScoped: '대상에 한정됨',
          pointerAnchored: '앵커 포인트',
          keyboardAccessible: '키보드로 접근 가능',
        },
      },
      contextTarget: {
        title: '포인터와 키보드의 맥락',
        description:
          '팝업 레이어가 포인터를 고정시키고, 시야의 가장자리에서 위치를 조정합니다. 키보드가 열렸을 때, 고정된 대상이 이미 포커스되었습니다.',
      },
      contextSettings: {
        title: '공유 항목 시스템',
        description:
          '컨텍스트 메뉴에서는 동일한 지속적으로 적용되는 선택 항목과 그룹별로 선택 가능한 항목을 지원합니다.',
      },
      menubar: {
        overview: {
          description:
            '애플리케이션 레벨의 조작 그룹입니다. 방향키를 사용하여 메뉴 사이를 이동할 수 있으며, 열린 메뉴는 포인터가 인접한 트리거 사이를 이동할 때 함께 전환됩니다.',
        },
        specimen: {
          appLevelNavigation: '애플리케이션 레벨 내의 내비게이션',
          sharedMenuContent: '공유 메뉴 내용',
          arrowKeyFlow: '방향키 조작 절차',
        },
      },
      menubarApplication: {
        title: '애플리드 메뉴',
        description:
          'File, Edit 또는 View 버튼을 사용하여 그룹을 전환합니다. 아래쪽 방향키를 사용하여 그룹을 열 수 있으며, Tab 키를 사용하여 메뉴 표시줄에서 벗어날 수 있습니다.',
      },
    },
    navigationMenu: {
      overview: {
        description:
          '수평적인 연결, 수직적인 목표 및 중첩된 구성 요소에 대한 탐색 의미를 제공합니다. 라우팅이나 애플리케이션의 외부 레이아웃은 관리되지 않습니다.',
      },
      facts: {
        orientations: '방향',
        variant: '변형',
        themes: '테마',
      },
      specimen: {
        referenceSpecimen: '참고 샘플',
        hoverAndFocus: '잠시 멈추기와 초점 맞추기',
        sharedLayerSystem: '공유 슬레이트 시스템',
        keyboardNavigation: '키보드 내비게이션',
      },
      navigationOrientations: {
        title: '내비게이션 방향',
        description: '동일한 항목 모델은 콤팩트한 상단 행 또는 수직 목표 목록을 지원합니다.',
      },
      navigationSegmented: {
        title: '단편적인 내비게이션',
        description:
          '콤팩트한 표면은 동일한 목표들을 그룹화하며, 동시에 네비게이션의 의미와 링크 행위를 유지합니다.',
      },
      navigationPopover: {
        title: '잠시 멈춘서브메뉴',
        description:
          '항목을 고정시킨 후, 그 옆에 있는 목표 목록을 열어보세요. 하위 메뉴로 이동하여 다음 단계를 계속 탐색할 수 있습니다.',
      },
      navigationNested: {
        title: '중첩된 내비게이션',
        description:
          '트리거를 확장하면 문서 흐름 내에서 관련된 목표가 표시되며, 이는 탐색의 의미를 유지하는 데 도움이 됩니다.',
      },
      navigationGrouped: {
        title: '그룹별 탐색',
        description:
          'Group과 GroupLabel을 사용하여 관련된 목표들을 구분합니다. 각 그룹은 별도의 키보드 탐색 범위를 가집니다.',
      },
    },
    pagination: {
      overview: {
        description:
          '자신의 리듬에 맞춰 콘텐츠를 탐색할 수 있습니다. 명확한 페이지 번호 위치, 집중적인 내비게이션 및 선택 가능한 컨트롤이 현재 작업에 맞게 설계되어 있습니다.',
      },
      facts: {
        alignment: '정렬',
        '3Positions': '3개의 위치',
        options: '옵션들',
        '3Controls': '3개의 컨트롤',
        state: '상태',
        bothModes: '두 가지 모드',
      },
      specimen: {
        summary: '페이지 번호 안내',
        referenceSpecimen: '참고 샘플',
        currentPage: '현재 페이지',
        boundedPages: '페이지 번호 경계',
        quickNavigation: '빠른 이동 기능',
      },
      basic: {
        title: '기본 사용법',
        description:
          '다섯 페이지 분량에는 네이티브 버튼이 사용되며, 첫 페이지와 마지막 페이지에서는 해당 내비게이트가 비활성화됩니다.',
      },
      more: {
        title: '더 많은 페이지 번호',
        description:
          '최상단과 최하단 페이지는 항상 표시됩니다. 굵은 글씨체를 마우스 오버하거나 포인트를 맞추면, 다음 페이지로 이동하는 기능이 활성화됩니다.',
      },
      size: {
        title: '각 페이지의 항목 수',
        description:
          '각 페이지에 표시되는 항목의 수를 개별적으로 설정할 수 있습니다. Virgo 드롭다운 메뉴는 현재 표시되고 있는 항목의 수를 알려주며, 키보드를 사용하여 항목의 수를 변경할 수 있습니다. 항목의 수를 변경하면 첫 페이지로 돌아갑니다.',
      },
      jump: {
        title: '빠르게 이동',
        description:
          '페이지 번호를 입력한 후 Enter 키를 누르세요. 범위를 초과하거나 숫자가 아닌 값을 입력하면 무효로 처리됩니다. Escape 키를 사용하면 스크래치 내용을 삭제할 수 있습니다.',
      },
      total: {
        title: '총수와 범위',
        description:
          '총계를 개별적으로 표시할 수도 있고, total 리턴값을 통해 보이는 항목 범위를 나타낼 수도 있습니다.',
      },
      all: {
        title: '모든 옵션',
        description:
          'showAll은 총계, 페이지당 항목 수, 이동 기능을 모두 동시에 활성화시킬 수 있으며, 각 항목은 별도로 설정될 수 있습니다. 이 예시에서는 페이지 번호와 페이지당 항목 수를 함께 관리합니다.',
      },
      align: {
        title: '정렬',
        description: '전체 페이지 그룹을 컨테이너의 왼쪽, 중앙 또는 오른쪽에 맞춥니다.',
      },
      labels: {
        title: '내비게이트 태그',
        description:
          '아이콘을 텍스트로 대체할 수 있으며, 컨트롤과 그 비무제한적 이름도 현지화될 수 있습니다.',
      },
      states: {
        title: '비활성 상태',
        description:
          '비활성 상태는 모든 컨트롤에 적용됩니다. 항목이 없으면 첫 페이지 레이아웃을 유지하고 항목 범위를 0으로 표시합니다.',
      },
    },
    popover: {
      overview: {
        description:
          '필요한 위치에 컨텍스트를 추가합니다. 세부 정보, 폼, 그리고 트리거와 연결된 컴패니언 패널의 공동 사용에 대해 자세히 설명합니다.',
      },
      facts: {
        content: '내용',
        flexible: '유연함',
        triggers: '작동 방식',
        '2Modes': '2가지 모드',
        focus: '초점',
        nonModal: '비모달',
      },
      specimen: {
        summary: '문맥 내용',
        referenceSpecimen: '참고 샘플',
        anyContent: '어떤 내용이든 상관없습니다.',
        keyboardReady: '키보드 지원',
        themeAware: '적합한 테마',
      },
      triggers: {
        title: '클릭 및 잠시 누르기',
        description:
          '클릭하면 초점 패널이 나타납니다. 하단을 마우스 오버하면 빠르게 미리 볼 수 있으며, 키보드의 초점을 이동시키지 않습니다. 상호작용 내용이 초점에 있을 때는 항상 열려 있습니다.',
      },
      form: {
        title: '현재 위에서 편집하기',
        description:
          '실제 폼이 포함된 제어판입니다. 저장되면 예시 영역의 이름이 업데이트되며, 포커스는 다시 ‘Edit Example’로 돌아갑니다.',
      },
      placement: {
        title: '위치와 오프셋',
        description:
          '영역 주변의 12개 물리적 위치. 패널은 시야의 가장자리에서 뒤집히며 오프셋됩니다. 이러한 위치들은 12px의 오프셋과 화살표로 표시됩니다.',
      },
      nested: {
        title: '패널 내에서의 조작',
        description:
          'Popover에서 Dropdown을 열어보세요. Escape는 먼저 메뉴를 종료시킵니다; 선택 작업 시 부모 패널은 열린 상태로 유지됩니다.',
      },
    },
    statistic: {
      description: '태그, 수치, 접미사, 변화 추세, 그리고 보조 설명을 포함하는 통계 지표입니다.',
      specimen: '참고 샘플',
      caption: '의미 지표 · 토큰 폰트 · 조합 가능한 구조',
      variants: '수치치, 추세 및 로드',
      variantDescription:
        '변화의 방향과 의미 있는 색상은 각각 설정할 수 있으며, 로드 상태에 따라 지표의 레이아웃 공간을 유지할 수 있습니다.',
      composition: '복합 구조',
      compositionDescription:
        '조합된 태그와 수치값은 여전히 제품 페이지에서 구성됩니다. 지표 그리드는 여전히 제품 페이지에서 관리됩니다.',
      label: '수입',
      support: '지난 달과 비교해서',
      other: '활동적인 항목들',
      loading: '로드될 총량',
      animation: '디지털 애니메이션',
      animationDescription:
        '처음에는 0부터 성장을 시작하며, 데이터가 변할 때는 현재 값에서 새 값으로 부드럽게 전환됩니다. 빠르게 시작된 후에 점차 느린 속도로 감속하는 효과가 적용됩니다. 동적인 효과를 줄일 때는 결과를 바로 표시합니다.',
      animatedValue: '항목 수',
      replay: '다시 재생하기',
    },
    result: {
      '403': '접근 권한이 없습니다.',
      '404': '페이지를 찾을 수 없습니다',
      '500': '서비스 이상',
      description: '상태, 제목, 복구 작업 및 보조 내용에 대한 결과 피드백을 포함합니다.',
      specimen: '참고 샘플',
      caption: '일곱 가지 결과 · 복구 조작 · 조합 가능한 구조',
      variants: '결과와 비정상 상태',
      variantDescription:
        '성공, 오류, 경고, 팝업 메시지, 403, 404 및 500 상태 코드에 대해 동일한 구조를 사용합니다.',
      composition: '복합 구조',
      compositionDescription:
        '아이콘을 교체하거나 비즈니스 내용을 추가할 때, 결과 페이지의 레이아웃을 다시 구축할 필요가 없습니다.',
      title: '저장된 내용 변경',
      support: '이 항목은 다음 평가를 위해 준비되었습니다.',
      primary: '계속하세요',
      secondary: '돌아가세요.',
      extra: '참조 번호: VD-2026',
      success: '성공',
      error: '오류',
      warning: '경고',
      info: '팁:',
    },
    progress: {
      overview: {
        description: '알려진 완료된 작업에 대한 정확한 진행 상황을 제공합니다.',
      },
      facts: {
        state: '상태',
        determinate: '진행 상황 확인',
        sizes: '크기',
        intents: '의미적 의도',
      },
      specimen: {
        referenceSpecimen: '참고 샘플',
        clampedValues: '수치 범위 제한',
        visibleStatus: '보기 상태',
        semanticIntent: '의미적 의도',
      },
      values: {
        title: '수치와 경계',
        description:
          '수치값은 max에 비해 정규화되어 있으며, 시작 및 완료 경계선에서는 실제와 같이 표시됩니다.',
      },
      sizes: {
        title: '크기',
        description: '크기가 변경되더라도 궤도의 두께는 변하지 않습니다. 의미값은 변하지 않습니다.',
      },
      intents: {
        title: '의미적 의도',
        description: '의미적 의도는 Virgo 상태의 색상을 사용하여 의미 있는 작업 결과를 표현합니다.',
      },
    },
    radio: {
      overview: {
        description: '표준 원형 단일 선택 컨트롤을 사용하여, 상호 배제 옵션 중에서 선택합니다.',
      },
      facts: {
        orientation: '방향',
        states: '상태',
        selection: '선택하기',
        single: '단일 선택',
      },
      specimen: {
        referenceSpecimen: '참고 샘플',
        '16pxControl': '컨트롤 크기: 16px',
        singleSelection: '단일 선택',
      },
      basic: {
        title: '기본 사용법',
        description: '표준 단일 선택 컨트롤은 상호 배제 옵션 중 하나를 선택된 값으로 표현합니다.',
      },
      orientation: {
        title: '방향',
        description:
          '라디오 그룹은 수평 및 수직 옵션 배열을 지원하며, 선택된 의미는 변하지 않습니다.',
      },
      disabled: {
        title: '사용 안 함',
        description:
          '비활성화 시 선택되지 않은 상태와 선택된 상태를 유지하며, 새로운 시각적 모드는 추가되지 않습니다.',
      },
    },
    segmentedControl: {
      overview: {
        description:
          '콤팩트한 단일 선택 컨트롤로, 소수의 경우에 유사한 기능들 사이를 전환하는 데 사용됩니다.',
      },
      facts: {
        variants: '변형',
        sizes: '크기',
        motion: '동적인 효과',
      },
      specimen: {
        referenceSpecimen: '참고 샘플',
        '28pxHeight': '높이 28px',
        slidingIndicator: '슬라이딩 인디케이터',
      },
      segmentedVariants: {
        title: '변형',
        description:
          '시각적 스타일만 변경합니다. 크기, 동작 효과, 내용 및 선택된 값은 동일하게 유지됩니다.',
      },
      segmentedMotion: {
        title: '동적인 효과',
        description: '각각의 시각적 변형마다, 선택된 인디케이터의 동작 효과만 변경합니다.',
      },
      segmentedSizes: {
        title: '크기',
        description: '컨트롤의 크기만 변경합니다. 다른 속성들은 기본값을 그대로 사용합니다.',
      },
      segmentedContent: {
        title: '내용',
        description:
          '옵션에서는 텍스트 태그와 앞쪽에 위치하는 아이콘을 지원합니다. 시각적 스타일, 크기, 동작 효과는 기본값을 사용합니다.',
      },
    },
    select: {
      overview: {
        description:
          'Virgo 리스트박스를 사용자 정의하여 단일 선택 또는 다단 선택이 가능합니다. Select.Multiple은 체크박스와 제거 가능한 태그를 사용하며, 두 모드 모두 동일한 크기와 키보드 조작을 지원합니다.',
      },
      facts: {
        mode: '모드',
        sizes: '크기',
        states: '상태',
      },
      specimen: {
        referenceSpecimen: '참고 샘플',
      },
      sizes: {
        title: '크기',
        description:
          '네 가지 트리거의 높이는 Input 및 Button과 일치하며, 드롭다운 목록의 밀도도 동일합니다.',
      },
      content: {
        title: '내용',
        description:
          '공간을 차지하는 텍스트와 선택된 값은 동일한 트리거를 공유하며, 표시되는 텍스트는 여전히 선택된 옵션에서 가져옵니다.',
      },
      states: {
        title: '상태',
        description:
          '헤드업 및 초점 조절은 직접적으로 상호작용할 수 있습니다. 트리거는 열렸을 때 고속도로 상태를 유지하며, 비활성화된 상태에서는 의미 있는 색상을 사용합니다.',
      },
      options: {
        title: '옵션과 행동',
        description:
          '단일 선택과 다중 선택 모두 선택, 비활성화, 긴 내용, 포인터 및 키보드 상호작용을 지원합니다.',
      },
    },
    separator: {
      overview: {
        description:
          '토큰 기반의 구분선으로, 일반적인 레이아웃에서 시각적 및 의미적 구분을 위한 용도입니다.',
      },
      facts: {
        orientations: '방향',
        semantics: '의미',
        decorative: '장식용',
        optional: '선택 가능',
      },
      specimen: {
        referenceSpecimen: '참고 샘플',
        ruleBasedRhythm: '분할선 리듬',
        horizontalByDefault: '기본 수준',
        decorativeOrSemantic: '장식이나 의미론',
      },
      horizontal: {
        title: '수준',
        description:
          '기본적인 방향은 상하로 쌓아놓은 내용을 명확하게 구분하기 위한 의미를 반영합니다.',
      },
      label: {
        title: '의미 있는 구분',
        description:
          '`children`을 사용하여 수평 분할선에 간단한 레이블을 부여합니다. `labelAlign`은 `start`, `center`(기본값), 또는 `end`을 받습니다. `start`과 `end`은 텍스트의 읽기 방향에 따라 결정됩니다. `orientation`은 여전히 분할선이 수평인지 수직인지를 결정합니다.',
      },
      vertical: {
        title: '수직',
        description: '수직 분할선은 인접한 행 내의 항목들 사이에서 자연스럽게 확장됩니다.',
      },
      decorative: {
        title: '콘텐츠 블록 간의 장식적인 구분',
        description:
          '기존의 구조가 분리된 상태에서, 장식적인 분리선은 단지 시각적인 효과만을 제공합니다.',
      },
    },
    skeleton: {
      overview: {
        description:
          '실제 콘텐츠가 로드될 때, 시각적인 공간을 활용하여 레이아웃을 안정적으로 유지합니다.',
      },
      facts: {
        shapes: '형태',
        textBlockCircle: '텍스트 · 덩어지 모양 · 원형',
        motion: '동적인 효과',
        optional: '선택 가능',
        purpose: '용도',
        layoutPreservation: '레이아웃을 유지하기',
      },
      specimen: {
        summary: '카드 배치 · 애니메이션',
        referenceSpecimen: '참고 샘플',
        predictableDimensions: '예상 가능한 크기',
        contentLoading: '콘텐츠 로드 중',
        reducedMotionAware: '적응을 통해 동적 효과를 줄이는 설정을 제거합니다.',
      },
      variants: {
        title: '텍스트, 직사각형, 원형',
        description: '소량의 형태가 텍스트 행, 미디어 블록, 프로필 이미지의 공간을 덮습니다.',
      },
      card: {
        title: '카드 배치',
        description: '원본 크기와 일반적인 레이아웃 조합으로 API가 예측 가능하도록 유지됩니다.',
      },
      motion: {
        title: '동영상 효과 제어',
        description:
          '펄스 효과는 기본적으로 켜져 있으며, 꺼놓을 수 있습니다. 또한, 동적인 효과를 줄이는 방향을 따릅니다.',
      },
    },
    spinner: {
      overview: {
        description: 'currentColor 조합을 통해 불확실한 로드 피드백을 제공합니다.',
      },
      facts: {
        state: '상태',
        indeterminate: '진행 상황을 확실하지 않음',
        sizes: '크기',
        intent: '의미적 의도',
        brandAware: '적합한 브랜드',
      },
      specimen: {
        referenceSpecimen: '참고 샘플',
        inlineFeedback: '업계 내의 피드백',
        composable: '조합 가능',
        themeAwareColor: '적합한 테마의 색상',
      },
      sizes: {
        title: '크기와 의미적 의도',
        description:
          '세 가지 토큰 크기와 일부 의미적 색상으로 인해 행 내부로의 로드 요구사항이 충족됩니다.',
      },
      composition: {
        title: '내부와 버튼을 결합한 구성',
        description:
          '스파이너는 비동기 상태를 관리하지 않으며, 기존의 컨트롤에 통합될 수 있습니다.',
      },
      environments: {
        title: '밝은 환경과 어두운 환경',
        description: '현재 색상과 의미 있는 색상은 두 가지 환경에서 모두 테마와 잘 어울립니다.',
      },
    },
    surface: {
      overview: {
        description:
          '레이아웃은 공간을 정의하고, Surface는 시각적 외관을 제공합니다. 의미 있는 색상, 재질, 레벨은 타이틀 영역, 패널, 부동 내용에 대한 통일된 언어를 제공합니다.',
        note: '일반 구조 영역 위에 구축된 유리 타이틀 영역입니다.',
      },
      facts: {
        tones: '색조',
        materials: '재질',
        elevation: '층차',
      },
      specimen: {
        referenceSpecimen: '참고 샘플',
        themeAwareTint: '테마의 색상 조합에 맞게 조정됨',
        nativeContent: '원본 콘텐츠',
        cssMaterial: 'CSS 재질',
      },
      semantic: {
        title: '의미적 표면',
        description:
          '네 가지 컨테이너 색상은 기존의 의미론적 표면 토큰을 사용합니다. 기본 표면에는 여백, 크기, 테두 또는 둥근 모서리가 추가되지 않습니다. 예시된 간격은 이 페이지에서 제공됩니다.',
      },
      material: {
        title: '재질',
        description:
          '각 표면 뒤에는 동일한 시각 테스트 카드를 사용합니다: solid은 의미를 유지하는 채우기 효과를, translucent은 장면을 드러내는 효과를, glass는 유연함을 부여합니다. 위쪽의 밝은색/어두운색 모드로 색상의 대비를 비교해보세요.',
      },
      background: {
        title: '배경',
        description:
          '장식 색상, 그라디언트, 오프라인 이미지 예시는 별도로 복사할 수 있습니다. 의미 있는 이미지에는 alt 텍스트가 포함된 img 태그를 사용해야 하며, 사용자 정의 배경은 가독성이 좋은 밝은 색상을 선택해야 합니다.',
      },
      depth: {
        title: '층차와 형태',
        description:
          '현재 제공되는 Elevation 0–5, 의미론적 테두 및 곡면 토큰들은 재질과는 별개로 작동하며, 새로운 Foundation 비율을 도입하지 않습니다.',
      },
      composition: {
        title: '조합',
        description:
          '레이아웃 관리 타이틀 영역, 사이드바 및 콘텐츠 영역. Surface는 외관을 제공합니다. 네스트된 표면은 자체 재질을 유지하며, 표시되지 않는 부분에는 로고, 그림자 및 부동된 콘텐츠를 표시하기 위한 공간이 남아 있습니다.',
      },
    },
    switch: {
      overview: {
        description:
          '익숙한 캡슐형 컨트롤이나 기술적이면서도 시각적으로 매력적인 콘솔 인터페이스를 통해, 즉시 이중 상태를 전환할 수 있습니다.',
      },
      facts: {
        appearances: '외관',
        sizes: '크기',
        states: '상태',
      },
      specimen: {
        referenceSpecimen: '참고 샘플',
        nativeSwitchSemantics: '원시 스위치 의미론',
      },
      basic: {
        title: '기본 사용법',
        description:
          '표준 캡슐형 스위치는 슬라이더의 위치와 브랜드 채우기를 통해 켜기와 끄기 상태를 나타냅니다.',
      },
      sizes: {
        title: '크기',
        description:
          'Switch는 두 가지 크기로 제공됩니다: 기본 크기는 일반적인 인터페이스를 위해 사용되며, 작은 크기는 콤패트한 컨트롤을 위해 사용됩니다.',
      },
      content: {
        title: '내용',
        description:
          'toggle 외관에는 콤팩트한 장식 아이템을 추가할 수 있으며, 장애인용 스위치의 상태는 변경되지 않습니다.',
      },
      appearances: {
        title: '화면 모드',
        description:
          '파이어는 원본 스위치의 의미를 유지하며, 세밀한 콘솔 트랙과 컴팩트한 슬라이더 블록을 사용합니다.',
      },
      disabled: {
        title: '사용 안 함',
        description:
          '두 가지 외관 상태 모두 사용하지 않을 경우에도 유지되며, 새로운 의미 모드를 도입하지 않습니다.',
      },
    },
    tabs: {
      overview: {
        description:
          '표준 탭 레이블의 의미, 자동 키보드 활성화, 그리고 line, plain 또는 card와 같은 시각적 스타일을 통해 관련 콘텐츠 패널 사이를 이동할 수 있습니다.',
      },
      facts: {
        variants: '변형',
        alignment: '정렬',
        panels: '패널',
        linked: '관련성',
      },
      specimen: {
        referenceSpecimen: '참고 샘플',
        automaticActivation: '자동 활성화',
        slidingIndicator: '슬라이딩 인디케이터',
        linkedPanels: '관련 패널',
      },
      basic: {
        title: '기본 사용법',
        description:
          '다양한 너비의 태그를 선택하여, 개별 인디셔너의 위치와 너비의 전환을 확인하세요.',
      },
      disabled: {
        title: '사용 안 함',
        description:
          '비활성화된 탭은 여전히 보일 수 있지만, 포인터와 키보드로의 이동은 해당 탭을 건너뛸 것입니다.',
      },
      alignment: {
        title: '정렬',
        description: '수평 정렬만 변경합니다. 태그 내용과 line 스타일은 동일하게 유지됩니다.',
      },
      icons: {
        title: '아이콘',
        description:
          '장식용 Virgo 아이콘은 탭 상태에 맞춰 색상이 바뀌고 텍스트 레이블은 접근 가능한 이름을 제공합니다.',
      },
      plain: {
        title: '간단한 스타일',
        description:
          'plain 탭 페이지는 가벼운 선택 스타일을 사용합니다: 구분선으로 인접한 탭들을 구분하고, 하단에는 부드한 표면 효과가 적용됩니다. 탭을 활성화할 때는 색상만 변경됩니다.',
      },
      card: {
        title: '카드 스타일',
        description:
          '카드 탭 페이지는 하이픈 대신 연결된 문서형 표면으로 표시되며, 동일한 탭 페이지와 패널의 의미는 그대로 유지됩니다.',
      },
      editableCard: {
        title: '편집 가능한 카드',
        description:
          '종료 작업은 인접한 활성 탭을 유지합니다. 마지막에 추가되는 작업은 새로운 탭을 생성하고 활성화합니다.',
      },
    },
    tag: {
      overview: {
        description:
          '콤팩트한 독립적인 태그로, 분류, 상태 및 간단한 메타 정보를 나타내는 데 사용됩니다.',
      },
      facts: {
        variants: '변형',
        sizes: '크기',
        behaviors: '행동',
        closable: '닫을 수 있음',
      },
      specimen: {
        referenceSpecimen: '참고 샘플',
        classification: '분류',
        semanticColor: '의미적 색상',
        removableMetadata: '제거 가능한 메타 정보',
      },
      intents: {
        title: '의미적 의도',
        description:
          '팔레트는 연한색과 진한색 테마에서 기존의 Virgo 브랜드 및 상태 토큰을 그대로 사용합니다.',
      },
      variants: {
        title: '변형과 크기',
        description: '소프트, 솔리드, 아웃라인 스타일은 세 가지 종류의 밀도를 공유합니다.',
      },
      composition: {
        title: '아이콘과 닫을 수 있는 집합',
        description:
          '아이콘은 단지 장식용입니다. 종료 버튼은 사용자에게 알리며, 이 예시에서는 앱의 상태를 통해 해당 항목을 제거합니다.',
      },
    },
    toast: {
      overview: {
        description:
          '간단한 피드 내용은 자체적으로 방송될 수 있으며, 현재의 작업을 방해하지 않고, 포커스도 이동하지 않습니다.',
      },
      facts: {
        placement: '위치',
        priority: '우선순위',
        politeAssertive: '예의 바른 방송 · 즉시 방송',
        actions: '작동',
        optional: '선택 가능',
      },
      specimen: {
        referenceSpecimen: '참고 샘플',
        nonBlockingFeedback: '비동기적 피드백',
        semanticStatus: '의미 상태',
        actionableDismissal: '작동 가능한 종료',
      },
      status: {
        title: '상태 변형',
        description: '각 의미론적 의도 상태 토큰과 Virgo 아이콘 아이콘을 사용합니다.',
      },
      stack: {
        title: '작동 및 쌓기',
        description:
          '여러 개의 메시지를 생성합니다. 특정 메시지를 하이라이트하거나 초점을 맞추면, 해당 메시지의 남은 재생 시간만 일시 중단됩니다.',
      },
      placement: {
        title: '시야 위치',
        description:
          '위치를 선택하여 미리보기 캔버스에 메시지를 표시합니다. 다른 예제들은 각자의 시점과 메시지를 그대로 유지합니다.',
      },
    },
    tooltip: {
      overview: {
        description:
          '작업을 중단하지 않고 컨텍스트를 보완할 수 있습니다. 팝업 또는 포커스 기능을 사용하면 간단한 설명을 확인할 수 있으며, 12개의 위치는 항상 컨트롤과 연결되어 있습니다.',
      },
      facts: {
        placement: '위치',
        '12Positions': '12개의 위치',
        trigger: '작동 방식',
        hoverFocus: '잠시 멈추기 / 초점 맞추기',
        content: '내용',
        descriptive: '설명적인',
      },
      specimen: {
        summary: '컨텍스트 도움말',
        referenceSpecimen: '참고 샘플',
        nativeActions: '원시적 조작',
        keyboardReady: '키보드 지원',
        themeAware: '적합한 테마',
      },
      basic: {
        title: '잠시 멈추기와 초점 맞추기',
        description:
          '잠시 후에 팝업창이 열리며, 키보드가 초점이 맞춰지면 팝업창이 즉시 열립니다. Escape 키를 눌러 팝업창을 종료할 수 있으며, 초점은 해당 컨트롤에 유지됩니다.',
      },
      smoothTransition: {
        title: '부드러운 전환',
        description:
          '이 예시에서는 부드한 전환 효과가 활성화됩니다. 네 개의 버튼 사이를 이동할 때, 팝업 메시지가 한 컨트롤에서 다른 컨트롤로 전환될 때 반복적인 지연이나 페이드인/아웃 효과가 필요하지 않습니다.',
      },
      placement: {
        title: '위치와 화살표',
        description:
          '트리거 주변의 12개 물리적 위치. 화살표는 트리거 중심을 따라 움직이며, 패널은 시야의 가장자리에서 뒤집히거나 시프트됩니다.',
      },
      tone: {
        title: '의미적 색상',
        description:
          '시맨틱 색상은 단색 배경에 알맞은 전경색을 조합합니다. 사용자 지정 색상은 팔레트 토큰으로 두 색을 모두 설정할 수 있습니다.',
      },
      actions: {
        title: '실제 컨트롤',
        description:
          '설정 아이콘과 버튼을 함께 사용합니다. 아이콘의 설명은 동작을 명확하게 나타내며, 클릭해도 여전히 동작이 실행됩니다. 아이콘의 이름은 접근성에 맞게 유지됩니다.',
      },
      dynamic: {
        title: '내용과 방향',
        description:
          '첫 번째 설명은 열리면 증가하며, 자동 재정렬 여부를 확인하기 위한 것입니다. 두 번째 설명은 로컬 RTL 방향과 논리적 시작 위치에 맞게 정렬하는 것을 의미합니다.',
      },
      sizes: {
        title: '콘텐츠 크기',
        description:
          '콘텐츠의 크기는 트리거 버튼과는 별개로 결정됩니다. medium은 기본값으로 유지되며, small은 툴바에 간결한 설명을 제공합니다.',
      },
      activation: {
        title: '활성화 시 피드백 유지',
        description:
          'closeOnClick=false: 팝업이 활성화될 때 열린 상태로 유지되며, 텍스트는 원래 위치로 업데이트됩니다. Escape 또는 홀딩 상태에서는 팝업이 닫힙니다.',
      },
      cursor: {
        title: '커서 통합',
        description:
          'Cursor.Provider에서 포인터 추적 기능을 활성화합니다. 이 기능은 사용자 정의 시각적 요소와 추적 기능을 관리합니다. 일반 Tooltip은 마우스 오버 시 자동으로 추적되며, 키보드로 요소를 가리킬 때도 해당 요소가 유지됩니다.',
      },
    },
  },
  docs: {
    apiReference: {
      defaultTitle: 'API',
      defaultDescription:
        '{{packageName}}에서 내보내는 공개 TypeScript API입니다. 기본 React 및 DOM 속성은 표에서 생략했습니다.',
      jump: '속성표로 이동',
      propertiesRegion: '{{name}} 속성',
      columns: {
        property: '속성',
        type: '타입',
        default: '기본값',
        description: '설명',
      },
      required: '필수 입력 항목',
      inheritedFromPrimitives: '원어로부터 계승된 것',
      publicTypes: '공용 타입',
    },
    componentExample: {
      height: '높이: {{value}}',
      fontSize: '글꼴 {{value}}',
      radius: '원형 모양의 {{value}}',
      openInNewWindow: '새로운 창에서 열립니다.',
      openNamedInNewWindow: '새 창에서 {{title}}를 열어보세요.',
      viewSource: '소스 코드 확인하기',
      hideSource: '원본 코드 숨기기',
      viewSourceFor: '{{title}}의 소스 코드를 확인하기',
      hideSourceFor: '{{title}}의 원본 코드를 숨김',
      sourceFiles: '{{title}}의 소스 코드 파일',
      copySource: '소스 코드 복사하기',
      copySourceFor: '{{title}}의 소스 코드를 복사합니다.',
      copied: '복사됨',
      copyFailedTryAgain: '복사 실패, 다시 시도해 주세요.',
      copyingSource: '소스 코드 복사 중입니다…',
      copyFailedManual: '복사 실패입니다. 아래의 소스 코드를 선택하여 수동으로 복사해 주세요.',
      reactSourceCodeFor: '{{title}}의 React 소스 코드',
      scssSourceCodeFor: '{{title}}의 SCSS 소스 코드',
      expandAll: '모두 펼치기',
      collapseAll: '모두 접기',
    },
    detailShell: {
      footerLabel: '문서 페이지 하단',
      poweredBy: 'Virgo Design이 구동합니다.',
      projectLinks: '항목 링크',
    },
    sidebar: {
      componentsLabel: '컴포넌트 목록',
      componentNavigation: '컴포넌트 탐색',
      primitivesLabel: '프리미티브 목록',
      primitiveNavigation: '프리미티브 탐색',
    },
    primitiveSpecimen: {
      title: '기본 예시',
      description: '직접 렌더링된 원문어, Virgo UI의 시각적 스타일은 추가되지 않습니다.',
    },
    relationships: {
      heading: '관계성',
      composesWith: '흔한 조합들',
      builtWith: '기반으로',
      usedBy: '사용된',
      primitiveLabel: '{{name}} 원어',
    },
  },
} satisfies LocaleOf<typeof enUS>;
