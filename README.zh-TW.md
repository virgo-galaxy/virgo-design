<p align="center">
  <a href="https://design.virgogalaxy.com/">
    <img src="packages/icons/brands/virgo-design.svg" alt="Virgo Design 標誌" width="160" height="128" />
  </a>
</p>

<h1 align="center">Virgo Design</h1>

<p align="center">
  <a href="https://github.com/virgo-galaxy/virgo-design/actions/workflows/ci.yml">
    <img src="https://img.shields.io/github/actions/workflow/status/virgo-galaxy/virgo-design/ci.yml?branch=main&amp;label=CI&amp;logo=github" alt="CI 狀態" />
  </a>
  <a href="LICENSE">
    <img src="https://img.shields.io/badge/license-MIT-2563eb?style=flat" alt="MIT 授權條款" />
  </a>
  <a href=".nvmrc">
    <img src="https://img.shields.io/badge/node-%3E%3D24.14.0%20%3C25-339933?logo=nodedotjs&amp;logoColor=white" alt="Node.js &gt;=24.14.0 &lt;25" />
  </a>
  <a href="package.json">
    <img src="https://img.shields.io/badge/pnpm-11.9.0-F69220?logo=pnpm&amp;logoColor=white" alt="pnpm 11.9.0" />
  </a>
  <a href="packages/ui/package.json">
    <img src="https://img.shields.io/badge/React-18%2B-61DAFB?logo=react&amp;logoColor=black" alt="React 18 以上版本" />
  </a>
</p>

<p align="center">
  <a href="README.md">English</a> |
  <a href="README.zh-CN.md">简体中文</a> |
  繁體中文 |
  <a href="README.ja-JP.md">日本語</a> |
  <a href="README.ko-KR.md">한국어</a>
</p>

<p align="center">
  <a href="https://design.virgogalaxy.com/">官網與文件</a> ·
  <a href="https://pro.design.virgogalaxy.com/">Pro 線上展示</a> ·
  <a href="https://design.virgogalaxy.com/zh-TW/skills/virgo-design">AI 技能</a>
</p>

**為 React 打造的 AI 原生設計系統。**

從一個元件開始，也可以使用 Vite 或 Next.js 範本建立完整的應用程式。透過設計變數與六套內建佈景主題統一介面，或用不含樣式的 Primitives 自訂外觀。

透過 Virgo Design Skill，程式設計助理可以核對專案實際安裝版本的 API，沿用現有佈景主題建立頁面，並檢查鍵盤操作與無障礙支援。

## 套件

| 套件                              | 目前版本                                                                                                                                   | 用途                                            |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------- |
| [UI](packages/ui)                 | [![UI 版本](https://img.shields.io/npm/v/@virgo-design/ui?label=)](https://www.npmjs.com/package/@virgo-design/ui)                         | 已套用樣式的 React 元件。                       |
| [Primitives](packages/primitives) | [![Primitives 版本](https://img.shields.io/npm/v/@virgo-design/primitives?label=)](https://www.npmjs.com/package/@virgo-design/primitives) | 不含預設樣式的互動元件，內建無障礙支援。        |
| [Icons](packages/icons)           | [![Icons 版本](https://img.shields.io/npm/v/@virgo-design/icons?label=)](https://www.npmjs.com/package/@virgo-design/icons)                | React 圖示、SVG 素材與圖示工具。                |
| [Charts](packages/charts)         | [![Charts 版本](https://img.shields.io/npm/v/@virgo-design/charts?label=)](https://www.npmjs.com/package/@virgo-design/charts)             | React 圖表、ECharts 整合與 SVG 迷你圖。         |
| [Tokens](packages/tokens)         | [![Tokens 版本](https://img.shields.io/npm/v/@virgo-design/tokens?label=)](https://www.npmjs.com/package/@virgo-design/tokens)             | 基礎值、語意角色與樣式工具整合。                |
| [Themes](packages/themes)         | [![Themes 版本](https://img.shields.io/npm/v/@virgo-design/themes?label=)](https://www.npmjs.com/package/@virgo-design/themes)             | 六款預設主題、CSS 產生與主題切換。              |
| [Fonts](packages/fonts)           | [![Fonts 版本](https://img.shields.io/npm/v/@virgo-design/fonts?label=)](https://www.npmjs.com/package/@virgo-design/fonts)                | 可自行託管的可變字型與字型家族資訊。            |
| [Colors](packages/colors)         | [![Colors 版本](https://img.shields.io/npm/v/@virgo-design/colors?label=)](https://www.npmjs.com/package/@virgo-design/colors)             | 色彩轉換、色階與調色盤產生工具。                |
| [Create](cli)                     | [![Create 版本](https://img.shields.io/npm/v/@virgo-design/create?label=)](https://www.npmjs.com/package/@virgo-design/create)             | 建立 Minimal、Starter 和 Pro 專案的命令列工具。 |

## 使用元件

在現有的 React 應用程式中安裝 UI。具名匯入元件時會自動載入所需樣式和共用 Tokens。

```sh
pnpm add @virgo-design/ui
```

```tsx
import { Button } from '@virgo-design/ui';

export function SaveButton() {
  return <Button type="submit">儲存變更</Button>;
}
```

樣式表的載入順序與主題設定方式，請參閱 [UI 使用說明](packages/ui/README.md#usage)。

開發工具可以從 `@virgo-design/ui/metadata` 匯入 `componentMetadataRegistry`，查詢元件的匯入語法、
組成部分與無障礙指引。可用屬性請以專案中已安裝版本的 TypeScript 型別宣告為準。
[元件範例](apps/website/src/examples/components)與儲存庫目前的原始碼同步。

## AI 助理技能

在專案中安裝 [Virgo Design Skill](https://design.virgogalaxy.com/zh-TW/skills/virgo-design)，讓相容的程式設計助理核對已安裝的套件和 API、組合無障礙頁面，並檢查主題與多語系顯示。

```sh
npx skills add virgo-galaxy/virgo-design --skill virgo-design
```

可以直接[查看技能原始碼](skills/virgo-design/SKILL.md)，也可以免安裝使用[文件索引](https://design.virgogalaxy.com/llms.txt)。

## 多語言支援

官網、Starter 和 Pro 支援英文、簡體中文、繁體中文、日文和韓文。

從 `@virgo-design/ui/locale` 匯入對應的語言套件（`enUS`、`zhCN`、`zhTW`、`jaJP` 或 `koKR`），
再將它傳給 `LocaleProvider` 的 `locale` 屬性，即可切換元件內建文字的語言。
應用程式的其他文字則由應用程式本身的翻譯系統管理。

## 相容性

我們在獨立的 React 18 和 React 19 專案中測試套件的安裝與使用。各套件執行時所需的相依套件版本，
請參閱其 `peerDependencies` 欄位。

「開發」一節列出的 Node.js 和 pnpm 版本適用於本儲存庫的開發環境。使用元件時的最低版本需求可能不同。
我們不保證套件與舊版 Node.js、TypeScript 或建置工具相容。

## 建立專案

執行 [Virgo Create](cli/README.md)，依照提示選擇專案目錄、範本類型、框架、樣式方案和開發伺服器的連接埠。

```sh
pnpm create @virgo-design
```

- **Minimal** 提供 Hello Virgo 頁面和互動式計數器。
- **Starter** 包含應用程式的基本版面、工作區頁面，以及語言與外觀切換功能。
- **Pro** 提供完整的參考應用程式與示範資料。

每種範本都能選用 Vite + React 或 Next.js App Router，再搭配 SCSS Modules、Tailwind CSS 或
vanilla-extract，共有 18 種組合。產生的專案使用發佈至 npm 的 Virgo Design 套件，可在本儲存庫之外獨立執行。

也可以直接指定範本。以下範例使用 Next.js 和 Tailwind CSS 建立 Starter 專案。

```sh
pnpm create @virgo-design ./virgo-app --template starter-next-tailwind
cd virgo-app
pnpm install
pnpm dev
```

## 開發

請使用 Node.js 24.14.0（見 `.nvmrc`）與 pnpm 11.9.0（見根目錄 `package.json` 的 `packageManager` 欄位）。

```sh
pnpm install --frozen-lockfile
pnpm dev:website
```

開啟 `http://localhost:6300` 即可瀏覽文件網站。網站使用 NSH 為 TypeScript、TSX、CSS、SCSS、SVG
和 Bash 範例提供語法醒目提示。最新變更請參閱[網站更新紀錄](apps/website/CHANGELOG.md)。

在儲存庫根目錄執行下列指令，即可啟動對應的 Pro 應用程式。

| 應用程式                                                      | 指令                                      | 連接埠 |
| ------------------------------------------------------------- | ----------------------------------------- | ------ |
| [Vite + SCSS Modules](apps/pro/vite-react-scss-modules)       | `pnpm dev:pro-vite-react-scss-modules`    | 6301   |
| [Vite + Tailwind CSS](apps/pro/vite-react-tailwind)           | `pnpm dev:pro-vite-react-tailwind`        | 6302   |
| [Vite + vanilla-extract](apps/pro/vite-react-vanilla-extract) | `pnpm dev:pro-vite-react-vanilla-extract` | 6303   |
| [Next.js + SCSS Modules](apps/pro/next-scss-modules)          | `pnpm dev:pro-next-scss-modules`          | 6304   |
| [Next.js + Tailwind CSS](apps/pro/next-tailwind)              | `pnpm dev:pro-next-tailwind`              | 6305   |
| [Next.js + vanilla-extract](apps/pro/next-vanilla-extract)    | `pnpm dev:pro-next-vanilla-extract`       | 6306   |

在本機建置並試用專案產生器時，請執行以下指令。

```sh
pnpm build:cli
pnpm create:pro
```

Git 掛鉤會對暫存區中的檔案執行 ESLint 和 Prettier，並檢查提交訊息的標題是否符合 Conventional Commits 規範。
`pnpm all` 會執行整個工作區的檢查。`pnpm check:packages` 會在獨立專案中驗證打包後的套件。
版本管理與套件驗證流程請參閱[發佈指南](RELEASING.md)。

## 架構文件

- [設計變數與主題](docs/architecture/token-system.md)介紹樣式的職責分工、介面約定與執行環境設定。
- [元件架構](docs/architecture/component-system.md)說明 Primitives、UI 與內部模組的職責範圍。
- [網站維護](docs/architecture/website-maintenance.md)涵蓋頁面組合、在地化與可執行範例。
- [API 文件](docs/architecture/api-documentation.md)說明型別定義的來源、文件產生與翻譯流程。

## 社群

- 在 [Issues](https://github.com/virgo-galaxy/virgo-design/issues) 回報錯誤或提出具體的功能需求。
- 在 [Discussions](https://github.com/virgo-galaxy/virgo-design/discussions) 提問、交流想法或閱讀公告。
- [貢獻指南](CONTRIBUTING.md)說明如何設定開發環境、驗證變更及提交 Pull Request。
- [社群行為準則](CODE_OF_CONDUCT.md)說明參與規範，以及如何私下通報違規行為。

## 授權條款

本專案採用 [MIT 授權條款](LICENSE)。第三方資源保留各自的聲明與授權條款。
