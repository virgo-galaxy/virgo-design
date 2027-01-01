<p align="center">
  <a href="https://design.virgogalaxy.com/">
    <img src="packages/icons/brands/virgo-design.svg" alt="Virgo Design 标志" width="160" height="128" />
  </a>
</p>

<h1 align="center">Virgo Design</h1>

<p align="center">
  <a href="https://github.com/virgo-galaxy/virgo-design/actions/workflows/ci.yml">
    <img src="https://img.shields.io/github/actions/workflow/status/virgo-galaxy/virgo-design/ci.yml?branch=main&amp;label=CI&amp;logo=github" alt="CI 状态" />
  </a>
  <a href="LICENSE">
    <img src="https://img.shields.io/badge/license-MIT-2563eb?style=flat" alt="MIT 许可证" />
  </a>
  <a href=".nvmrc">
    <img src="https://img.shields.io/badge/node-%3E%3D24.14.0%20%3C25-339933?logo=nodedotjs&amp;logoColor=white" alt="Node.js &gt;=24.14.0 &lt;25" />
  </a>
  <a href="package.json">
    <img src="https://img.shields.io/badge/pnpm-11.9.0-F69220?logo=pnpm&amp;logoColor=white" alt="pnpm 11.9.0" />
  </a>
  <a href="packages/ui/package.json">
    <img src="https://img.shields.io/badge/React-18%2B-61DAFB?logo=react&amp;logoColor=black" alt="React 18 及以上版本" />
  </a>
</p>

<p align="center">
  <a href="README.md">English</a> |
  简体中文 |
  <a href="README.zh-TW.md">繁體中文</a> |
  <a href="README.ja-JP.md">日本語</a> |
  <a href="README.ko-KR.md">한국어</a>
</p>

<p align="center">
  <a href="https://design.virgogalaxy.com/">官网与文档</a> ·
  <a href="https://pro.design.virgogalaxy.com/">Pro 演示</a> ·
  <a href="https://design.virgogalaxy.com/zh-CN/skills/virgo-design">AI 技能</a>
</p>

**面向 React 的 AI 原生设计系统。**

从一个组件开始，也可以用 Vite 或 Next.js 模板搭建完整应用。用设计变量和六套内置主题统一界面，或用无样式的 Primitives 自定义外观。

通过 Virgo Design Skill，编程智能体可以核对项目实际安装版本的 API，沿用现有主题搭建页面，并检查键盘操作和无障碍表现。

## 包

| 包                                | 当前版本                                                                                                                                   | 用途                                            |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------- |
| [UI](packages/ui)                 | [![UI 版本](https://img.shields.io/npm/v/@virgo-design/ui?label=)](https://www.npmjs.com/package/@virgo-design/ui)                         | 带样式的 React 组件。                           |
| [Primitives](packages/primitives) | [![Primitives 版本](https://img.shields.io/npm/v/@virgo-design/primitives?label=)](https://www.npmjs.com/package/@virgo-design/primitives) | 无样式的交互与无障碍组件。                      |
| [Icons](packages/icons)           | [![Icons 版本](https://img.shields.io/npm/v/@virgo-design/icons?label=)](https://www.npmjs.com/package/@virgo-design/icons)                | React 图标、SVG 资源和图标工具。                |
| [Charts](packages/charts)         | [![Charts 版本](https://img.shields.io/npm/v/@virgo-design/charts?label=)](https://www.npmjs.com/package/@virgo-design/charts)             | React 图表、ECharts 集成和 SVG 迷你图。         |
| [Tokens](packages/tokens)         | [![Tokens 版本](https://img.shields.io/npm/v/@virgo-design/tokens?label=)](https://www.npmjs.com/package/@virgo-design/tokens)             | 基础数值、语义角色和样式集成。                  |
| [Themes](packages/themes)         | [![Themes 版本](https://img.shields.io/npm/v/@virgo-design/themes?label=)](https://www.npmjs.com/package/@virgo-design/themes)             | 六套主题、CSS 生成和主题切换。                  |
| [Fonts](packages/fonts)           | [![Fonts 版本](https://img.shields.io/npm/v/@virgo-design/fonts?label=)](https://www.npmjs.com/package/@virgo-design/fonts)                | 自托管可变字体和字体元数据。                    |
| [Colors](packages/colors)         | [![Colors 版本](https://img.shields.io/npm/v/@virgo-design/colors?label=)](https://www.npmjs.com/package/@virgo-design/colors)             | 颜色转换、色阶和色板生成。                      |
| [Create](cli)                     | [![Create 版本](https://img.shields.io/npm/v/@virgo-design/create?label=)](https://www.npmjs.com/package/@virgo-design/create)             | 创建 Minimal、Starter 和 Pro 项目的命令行工具。 |

## 使用组件

在已有的 React 应用中安装 UI。按名称导入组件时会自动加载所需样式和共享 Tokens。

```sh
pnpm add @virgo-design/ui
```

```tsx
import { Button } from '@virgo-design/ui';

export function SaveButton() {
  return <Button type="submit">保存更改</Button>;
}
```

样式加载顺序和主题接入方式见 [UI 使用说明](packages/ui/README.md#usage)。

开发工具可以从 `@virgo-design/ui/metadata` 导入 `componentMetadataRegistry`，查询组件的导入语句、
组成部分和无障碍说明。可用属性以项目中已安装版本的 TypeScript 类型声明为准。
[组件示例](apps/website/src/examples/components)与仓库当前源码同步。

## 智能体技能

在项目中安装 [Virgo Design Skill](https://design.virgogalaxy.com/zh-CN/skills/virgo-design)，让支持该规范的编程智能体核对实际安装的包和 API，组合无障碍页面，并检查主题和多语言表现。

```sh
npx skills add virgo-galaxy/virgo-design --skill virgo-design
```

可以直接[查看技能源码](skills/virgo-design/SKILL.md)，也可以免安装使用[文档索引](https://design.virgogalaxy.com/llms.txt)。

## 多语言

官网、Starter 和 Pro 支持英语、简体中文、繁体中文、日语和韩语。

从 `@virgo-design/ui/locale` 导入对应的语言包（`enUS`、`zhCN`、`zhTW`、`jaJP` 或 `koKR`），
将它传给 `LocaleProvider` 的 `locale` 属性，即可切换组件内置文案。业务文案由应用自己的翻译系统管理。

## 兼容性

组件包已在 React 18 和 React 19 项目中通过安装验证。运行依赖要求见各包的 `peerDependencies`。

“开发”一节中的 Node.js 和 pnpm 版本用于开发本仓库，不代表使用组件包的最低环境要求。
更低版本的 Node.js、TypeScript 和构建工具不在兼容性保证范围内。

## 创建项目

运行 [Virgo Create](cli/README.md)，交互选择项目目录、模板档位、框架、样式方案和开发端口：

```sh
pnpm create @virgo-design
```

- **Minimal**：Hello Virgo 页面和交互式计数器。
- **Starter**：应用外壳、工作区页面，以及语言和明暗切换。
- **Pro**：完整的参考应用与演示数据。

每档均支持 Vite + React 或 Next.js App Router，搭配 SCSS Modules、Tailwind CSS 或 vanilla-extract，
共十八种组合。生成的项目使用已发布到 npm 的 Virgo Design 包，可以脱离本仓库独立运行。

也可以直接指定模板：

```sh
pnpm create @virgo-design ./virgo-app --template starter-next-tailwind
cd virgo-app
pnpm install
pnpm dev
```

## 开发

使用 Node.js 24.14.0（见 `.nvmrc`）和 pnpm 11.9.0（见根目录 `package.json` 的 `packageManager` 字段）。

```sh
pnpm install --frozen-lockfile
pnpm dev:website
```

文档站点运行在 `http://localhost:6300`，使用 NSH 高亮 TypeScript、TSX、CSS、SCSS、SVG 和 Bash
示例。站点更新记录见[网站 Changelog](apps/website/CHANGELOG.md)。

在仓库根目录使用以下命令启动 Pro 应用：

| 应用                                                          | 命令                                      | 端口 |
| ------------------------------------------------------------- | ----------------------------------------- | ---- |
| [Vite + SCSS Modules](apps/pro/vite-react-scss-modules)       | `pnpm dev:pro-vite-react-scss-modules`    | 6301 |
| [Vite + Tailwind CSS](apps/pro/vite-react-tailwind)           | `pnpm dev:pro-vite-react-tailwind`        | 6302 |
| [Vite + vanilla-extract](apps/pro/vite-react-vanilla-extract) | `pnpm dev:pro-vite-react-vanilla-extract` | 6303 |
| [Next.js + SCSS Modules](apps/pro/next-scss-modules)          | `pnpm dev:pro-next-scss-modules`          | 6304 |
| [Next.js + Tailwind CSS](apps/pro/next-tailwind)              | `pnpm dev:pro-next-tailwind`              | 6305 |
| [Next.js + vanilla-extract](apps/pro/next-vanilla-extract)    | `pnpm dev:pro-next-vanilla-extract`       | 6306 |

在本仓库中构建和试用项目生成器：

```sh
pnpm build:cli
pnpm create:pro
```

Git 钩子会对暂存文件运行 ESLint、Prettier，并校验符合 Conventional Commits 规范的提交信息。
`pnpm all` 运行完整的仓库检查。`pnpm check:packages` 在仓库外的独立项目中验证打包后的依赖。
版本管理和打包验证流程见[发版说明](RELEASING.md)。

## 架构文档

- [Tokens 与主题](docs/architecture/token-system.md)：样式职责、契约和运行时初始化。
- [组件体系](docs/architecture/component-system.md)：Primitives、UI 和内部能力的职责边界。
- [网站维护](docs/architecture/website-maintenance.md)：页面组合、国际化和可执行示例。
- [API 文档](docs/architecture/api-documentation.md)：类型规范、文档生成和翻译。

## 社区

- [Issues](https://github.com/virgo-galaxy/virgo-design/issues)：报告 Bug 和提出具体功能需求。
- [Discussions](https://github.com/virgo-galaxy/virgo-design/discussions)：使用问答、想法讨论和项目公告。
- [贡献指南](CONTRIBUTING.md)：开发环境、验证方式和 PR 提交流程。
- [社区行为准则](CODE_OF_CONDUCT.md)：参与规范和私密行为举报渠道。

## 许可证

采用 [MIT 许可证](LICENSE)。第三方资源保留各自的声明和许可证。
