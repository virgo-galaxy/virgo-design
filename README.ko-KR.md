<p align="center">
  <a href="https://design.virgogalaxy.com/">
    <img src="packages/icons/brands/virgo-design.svg" alt="Virgo Design 로고" width="160" height="128" />
  </a>
</p>

<h1 align="center">Virgo Design</h1>

<p align="center">
  <a href="https://github.com/virgo-galaxy/virgo-design/actions/workflows/ci.yml">
    <img src="https://img.shields.io/github/actions/workflow/status/virgo-galaxy/virgo-design/ci.yml?branch=main&amp;label=CI&amp;logo=github" alt="CI 상태" />
  </a>
  <a href="LICENSE">
    <img src="https://img.shields.io/badge/license-MIT-2563eb?style=flat" alt="MIT 라이선스" />
  </a>
  <a href=".nvmrc">
    <img src="https://img.shields.io/badge/node-%3E%3D24.14.0%20%3C25-339933?logo=nodedotjs&amp;logoColor=white" alt="Node.js &gt;=24.14.0 &lt;25" />
  </a>
  <a href="package.json">
    <img src="https://img.shields.io/badge/pnpm-11.9.0-F69220?logo=pnpm&amp;logoColor=white" alt="pnpm 11.9.0" />
  </a>
  <a href="packages/ui/package.json">
    <img src="https://img.shields.io/badge/React-18%2B-61DAFB?logo=react&amp;logoColor=black" alt="React 18 이상" />
  </a>
</p>

<p align="center">
  <a href="README.md">English</a> |
  <a href="README.zh-CN.md">简体中文</a> |
  <a href="README.zh-TW.md">繁體中文</a> |
  <a href="README.ja-JP.md">日本語</a> |
  한국어
</p>

<p align="center">
  <a href="https://design.virgogalaxy.com/">공식 사이트 및 문서</a> ·
  <a href="https://pro.design.virgogalaxy.com/">Pro 데모</a> ·
  <a href="https://design.virgogalaxy.com/ko-KR/skills/virgo-design">AI 스킬</a>
</p>

**React를 위한 AI 네이티브 디자인 시스템.**

컴포넌트 하나부터 도입하거나 Vite 또는 Next.js 템플릿으로 앱을 시작하세요. 디자인 토큰과 내장 테마 6종으로 일관된 화면을 만들거나 스타일이 없는 Primitives로 직접 디자인할 수 있습니다.

Virgo Design Skill을 사용하면 코딩 에이전트가 프로젝트에 설치된 버전의 API를 확인하고 기존 테마에 맞춰 페이지를 만든 뒤 키보드 조작과 접근성을 검토할 수 있습니다.

## 패키지

| 패키지                            | 현재 버전                                                                                                                                  | 용도                                                                   |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------- |
| [UI](packages/ui)                 | [![UI 버전](https://img.shields.io/npm/v/@virgo-design/ui?label=)](https://www.npmjs.com/package/@virgo-design/ui)                         | 스타일이 적용된 React 컴포넌트입니다.                                  |
| [Primitives](packages/primitives) | [![Primitives 버전](https://img.shields.io/npm/v/@virgo-design/primitives?label=)](https://www.npmjs.com/package/@virgo-design/primitives) | 기본 스타일 없이 상호작용과 접근성을 제공하는 컴포넌트입니다.          |
| [Icons](packages/icons)           | [![Icons 버전](https://img.shields.io/npm/v/@virgo-design/icons?label=)](https://www.npmjs.com/package/@virgo-design/icons)                | React 아이콘, SVG 리소스, 아이콘 도구를 제공합니다.                    |
| [Charts](packages/charts)         | [![Charts 버전](https://img.shields.io/npm/v/@virgo-design/charts?label=)](https://www.npmjs.com/package/@virgo-design/charts)             | React 차트, ECharts 연동, SVG 스파크라인을 지원합니다.                 |
| [Tokens](packages/tokens)         | [![Tokens 버전](https://img.shields.io/npm/v/@virgo-design/tokens?label=)](https://www.npmjs.com/package/@virgo-design/tokens)             | 기본값과 시맨틱 토큰을 정의하고 스타일 도구와 연동합니다.              |
| [Themes](packages/themes)         | [![Themes 버전](https://img.shields.io/npm/v/@virgo-design/themes?label=)](https://www.npmjs.com/package/@virgo-design/themes)             | 테마 프리셋 6종, CSS 생성, 테마 전환을 지원합니다.                     |
| [Fonts](packages/fonts)           | [![Fonts 버전](https://img.shields.io/npm/v/@virgo-design/fonts?label=)](https://www.npmjs.com/package/@virgo-design/fonts)                | 직접 호스팅할 수 있는 가변 글꼴과 글꼴 패밀리 메타데이터를 제공합니다. |
| [Colors](packages/colors)         | [![Colors 버전](https://img.shields.io/npm/v/@virgo-design/colors?label=)](https://www.npmjs.com/package/@virgo-design/colors)             | 색상을 변환하고 색상 단계와 팔레트를 생성합니다.                       |
| [Create](cli)                     | [![Create 버전](https://img.shields.io/npm/v/@virgo-design/create?label=)](https://www.npmjs.com/package/@virgo-design/create)             | Minimal, Starter, Pro 프로젝트를 생성하는 CLI입니다.                   |

## 컴포넌트 사용하기

기존 React 앱에 UI를 설치하세요. 이름을 지정해 컴포넌트를 가져오면 필요한 스타일과 공통 Tokens가 자동으로 로드됩니다.

```sh
pnpm add @virgo-design/ui
```

```tsx
import { Button } from '@virgo-design/ui';

export function SaveButton() {
  return <Button type="submit">변경 사항 저장</Button>;
}
```

스타일시트를 불러오는 순서와 테마 설정 방법은 [UI 사용 가이드](packages/ui/README.md#usage)를 참고하세요.

개발 도구에서는 `@virgo-design/ui/metadata`에서 `componentMetadataRegistry`를 가져와
각 컴포넌트의 import 구문, 구성 요소, 접근성 지침을 확인할 수 있습니다.
사용 가능한 속성은 프로젝트에 설치한 패키지의 TypeScript 타입 선언을 기준으로 확인하세요.
[컴포넌트 예제](apps/website/src/examples/components)는 저장소의 현재 소스 코드를 기준으로 합니다.

## 에이전트 스킬

프로젝트에 [Virgo Design Skill](https://design.virgogalaxy.com/ko-KR/skills/virgo-design)을 설치하면 호환되는 코딩 에이전트가 설치된 패키지의 API를 확인하고 접근성을 고려한 페이지를 구성하며 테마와 다국어 동작을 검토할 수 있습니다.

```sh
npx skills add virgo-galaxy/virgo-design --skill virgo-design
```

[스킬 소스](skills/virgo-design/SKILL.md)를 확인하거나 설치 없이 [문서 색인](https://design.virgogalaxy.com/llms.txt)을 사용할 수 있습니다.

## 다국어 지원

공식 사이트와 Starter, Pro는 영어, 중국어 간체, 중국어 번체, 일본어, 한국어를 지원합니다.

`@virgo-design/ui/locale`에서 언어 팩(`enUS`, `zhCN`, `zhTW`, `jaJP`, `koKR`)을 가져와
`LocaleProvider`의 `locale` 속성에 전달하면 컴포넌트에 내장된 문구의 언어가 바뀝니다.
앱에서 직접 작성한 문구는 앱의 번역 시스템으로 관리하세요.

## 호환성

React 18과 React 19를 사용하는 독립 프로젝트에서 패키지 설치와 동작을 검증합니다.
실행에 필요한 의존성의 버전 범위는 각 패키지의 `peerDependencies`에서 확인할 수 있습니다.

개발 섹션에 명시한 Node.js와 pnpm 버전은 이 저장소의 개발 환경을 기준으로 합니다.
패키지를 사용하는 프로젝트의 최소 요구 사항은 다를 수 있습니다.
이전 버전의 Node.js, TypeScript, 빌드 도구와의 호환성은 보장하지 않습니다.

## 프로젝트 만들기

[Virgo Create](cli/README.md)를 실행하고 안내에 따라 프로젝트 디렉터리, 템플릿 유형, 프레임워크,
스타일링 방식, 개발 서버 포트를 선택하세요.

```sh
pnpm create @virgo-design
```

- **Minimal**은 Hello Virgo 페이지와 버튼으로 조작할 수 있는 카운터를 제공합니다.
- **Starter**는 앱의 기본 레이아웃, 작업 공간 페이지, 언어 및 화면 모드 전환 기능을 제공합니다.
- **Pro**는 데모 데이터와 함께 모든 기능을 갖춘 예제 앱을 제공합니다.

세 가지 템플릿 모두 Vite + React 또는 Next.js App Router를 지원합니다. 각 프레임워크에 SCSS Modules,
Tailwind CSS, vanilla-extract 중 하나를 조합해 총 18가지 구성을 선택할 수 있습니다.
생성한 프로젝트는 npm에 배포된 Virgo Design 패키지를 사용하며 이 저장소와 독립적으로 실행됩니다.

템플릿을 직접 지정할 수도 있습니다. 다음 예제에서는 Next.js와 Tailwind CSS를 사용하는 Starter 프로젝트를 만듭니다.

```sh
pnpm create @virgo-design ./virgo-app --template starter-next-tailwind
cd virgo-app
pnpm install
pnpm dev
```

## 개발

Node.js 24.14.0(`.nvmrc`)과 pnpm 11.9.0(루트 `package.json`의 `packageManager`)을 사용합니다.

```sh
pnpm install --frozen-lockfile
pnpm dev:website
```

문서 사이트는 `http://localhost:6300`에서 확인할 수 있습니다. TypeScript, TSX, CSS, SCSS, SVG, Bash
코드 예제의 구문 강조에는 NSH를 사용합니다. 변경 사항은 [웹사이트 변경 기록](apps/website/CHANGELOG.md)을 참고하세요.

저장소 루트에서 아래 명령어로 각 Pro 앱을 실행할 수 있습니다.

| 애플리케이션                                                  | 명령어                                    | 포트 |
| ------------------------------------------------------------- | ----------------------------------------- | ---- |
| [Vite + SCSS Modules](apps/pro/vite-react-scss-modules)       | `pnpm dev:pro-vite-react-scss-modules`    | 6301 |
| [Vite + Tailwind CSS](apps/pro/vite-react-tailwind)           | `pnpm dev:pro-vite-react-tailwind`        | 6302 |
| [Vite + vanilla-extract](apps/pro/vite-react-vanilla-extract) | `pnpm dev:pro-vite-react-vanilla-extract` | 6303 |
| [Next.js + SCSS Modules](apps/pro/next-scss-modules)          | `pnpm dev:pro-next-scss-modules`          | 6304 |
| [Next.js + Tailwind CSS](apps/pro/next-tailwind)              | `pnpm dev:pro-next-tailwind`              | 6305 |
| [Next.js + vanilla-extract](apps/pro/next-vanilla-extract)    | `pnpm dev:pro-next-vanilla-extract`       | 6306 |

이 저장소의 소스 코드로 프로젝트 생성기를 빌드하고 실행하려면 다음 명령어를 사용하세요.

```sh
pnpm build:cli
pnpm create:pro
```

Git 훅은 스테이징된 파일에 ESLint와 Prettier를 실행하고 커밋 메시지의 제목이 Conventional Commits 규칙을 따르는지 확인합니다.
`pnpm all`은 전체 워크스페이스를 검사합니다. `pnpm check:packages`는 패키지 아카이브를 독립 프로젝트에 설치해 검증합니다.
버전 관리와 패키지 검증 절차는 [릴리스 가이드](RELEASING.md)를 참고하세요.

## 아키텍처

- [토큰과 테마](docs/architecture/token-system.md)에서는 스타일의 역할 분담, 인터페이스 규약, 런타임 설정을 설명합니다.
- [컴포넌트 구조](docs/architecture/component-system.md)에서는 Primitives, UI, 내부 모듈의 역할과 책임 범위를 다룹니다.
- [웹사이트 유지 관리](docs/architecture/website-maintenance.md)에서는 페이지 구성, 현지화, 실행 가능한 예제를 다룹니다.
- [API 문서](docs/architecture/api-documentation.md)에서는 기준이 되는 타입 정의와 문서 생성 및 번역 과정을 설명합니다.

## 커뮤니티

- [Issues](https://github.com/virgo-galaxy/virgo-design/issues)에서 버그를 신고하거나 구체적인 기능을 요청하세요.
- [Discussions](https://github.com/virgo-galaxy/virgo-design/discussions)에서 질문하고 아이디어를 나누거나 공지 사항을 확인하세요.
- 개발 환경 설정, 검증, 풀 리퀘스트 제출 방법은 [기여 가이드](CONTRIBUTING.md)를 참고하세요.
- 참여 규칙과 비공개 신고 방법은 [행동 강령](CODE_OF_CONDUCT.md)을 참고하세요.

## 라이선스

[MIT 라이선스](LICENSE)를 따릅니다. 타사 리소스에는 각 리소스의 고지 사항과 라이선스가 적용됩니다.
