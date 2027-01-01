<p align="center">
  <a href="https://design.virgogalaxy.com/">
    <img src="packages/icons/brands/virgo-design.svg" alt="Virgo Design logo" width="160" height="128" />
  </a>
</p>

<h1 align="center">Virgo Design</h1>

<p align="center">
  <a href="https://github.com/virgo-galaxy/virgo-design/actions/workflows/ci.yml">
    <img src="https://img.shields.io/github/actions/workflow/status/virgo-galaxy/virgo-design/ci.yml?branch=main&amp;label=CI&amp;logo=github" alt="CI status" />
  </a>
  <a href="LICENSE">
    <img src="https://img.shields.io/badge/license-MIT-2563eb?style=flat" alt="MIT license" />
  </a>
  <a href=".nvmrc">
    <img src="https://img.shields.io/badge/node-%3E%3D24.14.0%20%3C25-339933?logo=nodedotjs&amp;logoColor=white" alt="Node.js &gt;=24.14.0 &lt;25" />
  </a>
  <a href="package.json">
    <img src="https://img.shields.io/badge/pnpm-11.9.0-F69220?logo=pnpm&amp;logoColor=white" alt="pnpm 11.9.0" />
  </a>
  <a href="packages/ui/package.json">
    <img src="https://img.shields.io/badge/React-18%2B-61DAFB?logo=react&amp;logoColor=black" alt="React 18 and later" />
  </a>
</p>

<p align="center">
  English |
  <a href="README.zh-CN.md">简体中文</a> |
  <a href="README.zh-TW.md">繁體中文</a> |
  <a href="README.ja-JP.md">日本語</a> |
  <a href="README.ko-KR.md">한국어</a>
</p>

<p align="center">
  <a href="https://design.virgogalaxy.com/">Website &amp; Docs</a> ·
  <a href="https://pro.design.virgogalaxy.com/">Pro Demo</a> ·
  <a href="https://design.virgogalaxy.com/skills/virgo-design">AI Skill</a>
</p>

**An AI-native design system for React.**

Build a screen with individual components or start an app from a Vite or Next.js template. Bring your own styles with Primitives, or use the shared design tokens and six built-in themes.

With Virgo Design Skill, coding agents can check the API for the versions installed in your project, then build and review pages against your theme and accessibility requirements.

## Packages

| Package                           | Current version                                                                                                                               | Purpose                                                     |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| [UI](packages/ui)                 | [![UI version](https://img.shields.io/npm/v/@virgo-design/ui?label=)](https://www.npmjs.com/package/@virgo-design/ui)                         | Styled React components.                                    |
| [Primitives](packages/primitives) | [![Primitives version](https://img.shields.io/npm/v/@virgo-design/primitives?label=)](https://www.npmjs.com/package/@virgo-design/primitives) | Unstyled interaction and accessibility components.          |
| [Icons](packages/icons)           | [![Icons version](https://img.shields.io/npm/v/@virgo-design/icons?label=)](https://www.npmjs.com/package/@virgo-design/icons)                | React icons, SVG assets and icon tooling.                   |
| [Charts](packages/charts)         | [![Charts version](https://img.shields.io/npm/v/@virgo-design/charts?label=)](https://www.npmjs.com/package/@virgo-design/charts)             | React charts, ECharts integration and SVG sparklines.       |
| [Tokens](packages/tokens)         | [![Tokens version](https://img.shields.io/npm/v/@virgo-design/tokens?label=)](https://www.npmjs.com/package/@virgo-design/tokens)             | Foundation values, semantic roles and styling integrations. |
| [Themes](packages/themes)         | [![Themes version](https://img.shields.io/npm/v/@virgo-design/themes?label=)](https://www.npmjs.com/package/@virgo-design/themes)             | Six theme presets, CSS generation and theme switching.      |
| [Fonts](packages/fonts)           | [![Fonts version](https://img.shields.io/npm/v/@virgo-design/fonts?label=)](https://www.npmjs.com/package/@virgo-design/fonts)                | Self-hosted variable fonts and family metadata.             |
| [Colors](packages/colors)         | [![Colors version](https://img.shields.io/npm/v/@virgo-design/colors?label=)](https://www.npmjs.com/package/@virgo-design/colors)             | Color conversion, tonal scales and palette generation.      |
| [Create](cli)                     | [![Create version](https://img.shields.io/npm/v/@virgo-design/create?label=)](https://www.npmjs.com/package/@virgo-design/create)             | CLI for generating Minimal, Starter and Pro projects.       |

## Use components

Install UI in an existing React application. Named imports include component CSS and shared tokens.

```sh
pnpm add @virgo-design/ui
```

```tsx
import { Button } from '@virgo-design/ui';

export function SaveButton() {
  return <Button type="submit">Save changes</Button>;
}
```

See the [UI usage guide](packages/ui/README.md#usage) for stylesheet loading and theme setup.

Tools can import `componentMetadataRegistry` from `@virgo-design/ui/metadata` to look up each
component's import statement, parts and accessibility guidance. Check the installed package's
TypeScript declarations for supported props. The [component examples](apps/website/src/examples/components)
follow the current source tree.

## Agent Skill

Install the [Virgo Design Skill](https://design.virgogalaxy.com/skills/virgo-design) in your project to help compatible coding agents use the installed package APIs, compose accessible pages and review theme and locale behavior.

```sh
npx skills add virgo-galaxy/virgo-design --skill virgo-design
```

[Browse the complete Skill](skills/virgo-design/SKILL.md) or use the [documentation index](https://design.virgogalaxy.com/llms.txt) without installing it.

## Localization

The website, Starter and Pro support English, Simplified Chinese, Traditional Chinese, Japanese
and Korean.

Import a language pack (`enUS`, `zhCN`, `zhTW`, `jaJP` or `koKR`) from `@virgo-design/ui/locale`
and pass it to the `locale` prop of `LocaleProvider` to set the language of built-in component
labels. Use your application's translation system for its own content.

## Compatibility

Package consumer checks cover React 18 and React 19. Runtime dependency requirements are declared
in each package's `peerDependencies`.

The Node.js and pnpm versions in the Development section apply to repository development, not
minimum consumer requirements. Compatibility with older Node.js, TypeScript or build tools is
not guaranteed.

## Create a project

Run [Virgo Create](cli/README.md) to choose a project directory, template tier, framework, styling
and development port:

```sh
pnpm create @virgo-design
```

- **Minimal**: a Hello Virgo page with an interactive counter.
- **Starter**: an application shell, a workspace page, and language and appearance controls.
- **Pro**: the complete reference application with demo data.

Each tier supports Vite + React or Next.js App Router with SCSS Modules, Tailwind CSS or
vanilla-extract, for eighteen combinations in total. Generated projects use the published
Virgo Design packages and run independently of this repository.

To specify a template directly:

```sh
pnpm create @virgo-design ./virgo-app --template starter-next-tailwind
cd virgo-app
pnpm install
pnpm dev
```

## Development

Use Node.js 24.14.0 (`.nvmrc`) and pnpm 11.9.0 (`packageManager`).

```sh
pnpm install --frozen-lockfile
pnpm dev:website
```

The documentation website runs at `http://localhost:6300`. It uses NSH to highlight
TypeScript, TSX, CSS, SCSS, SVG and Bash examples. See the
[website changelog](apps/website/CHANGELOG.md) for documentation site updates.

Run Pro applications from the repository root with these commands:

| Application                                                   | Command                                   | Port |
| ------------------------------------------------------------- | ----------------------------------------- | ---- |
| [Vite + SCSS Modules](apps/pro/vite-react-scss-modules)       | `pnpm dev:pro-vite-react-scss-modules`    | 6301 |
| [Vite + Tailwind CSS](apps/pro/vite-react-tailwind)           | `pnpm dev:pro-vite-react-tailwind`        | 6302 |
| [Vite + vanilla-extract](apps/pro/vite-react-vanilla-extract) | `pnpm dev:pro-vite-react-vanilla-extract` | 6303 |
| [Next.js + SCSS Modules](apps/pro/next-scss-modules)          | `pnpm dev:pro-next-scss-modules`          | 6304 |
| [Next.js + Tailwind CSS](apps/pro/next-tailwind)              | `pnpm dev:pro-next-tailwind`              | 6305 |
| [Next.js + vanilla-extract](apps/pro/next-vanilla-extract)    | `pnpm dev:pro-next-vanilla-extract`       | 6306 |

To build and try the generator from this checkout:

```sh
pnpm build:cli
pnpm create:pro
```

Git hooks run ESLint and Prettier on staged files and validate Conventional Commits headers.
`pnpm all` runs the complete workspace checks. `pnpm check:packages` verifies packed libraries
in isolated consumers. See the [release guide](RELEASING.md) for versioning and package validation.

## Architecture

- [Tokens and themes](docs/architecture/token-system.md): visual ownership, contracts and runtime setup.
- [Components](docs/architecture/component-system.md): Primitives, UI and internal capability boundaries.
- [Website maintenance](docs/architecture/website-maintenance.md): composition, localization and executable examples.
- [API documentation](docs/architecture/api-documentation.md): canonical types, generation and translation.

## Community

- [Issues](https://github.com/virgo-galaxy/virgo-design/issues): bug reports and specific feature requests.
- [Discussions](https://github.com/virgo-galaxy/virgo-design/discussions): questions, ideas and announcements.
- [Contributing](CONTRIBUTING.md): development setup, validation and pull requests.
- [Code of Conduct](CODE_OF_CONDUCT.md): standards for participation and private conduct reports.

## License

[MIT](LICENSE). Third-party resources retain their own notices and licenses.
