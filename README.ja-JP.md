<p align="center">
  <a href="https://design.virgogalaxy.com/">
    <img src="packages/icons/brands/virgo-design.svg" alt="Virgo Design のロゴ" width="160" height="128" />
  </a>
</p>

<h1 align="center">Virgo Design</h1>

<p align="center">
  <a href="https://github.com/virgo-galaxy/virgo-design/actions/workflows/ci.yml">
    <img src="https://img.shields.io/github/actions/workflow/status/virgo-galaxy/virgo-design/ci.yml?branch=main&amp;label=CI&amp;logo=github" alt="CI のステータス" />
  </a>
  <a href="LICENSE">
    <img src="https://img.shields.io/badge/license-MIT-2563eb?style=flat" alt="MIT ライセンス" />
  </a>
  <a href=".nvmrc">
    <img src="https://img.shields.io/badge/node-%3E%3D24.14.0%20%3C25-339933?logo=nodedotjs&amp;logoColor=white" alt="Node.js &gt;=24.14.0 &lt;25" />
  </a>
  <a href="package.json">
    <img src="https://img.shields.io/badge/pnpm-11.9.0-F69220?logo=pnpm&amp;logoColor=white" alt="pnpm 11.9.0" />
  </a>
  <a href="packages/ui/package.json">
    <img src="https://img.shields.io/badge/React-18%2B-61DAFB?logo=react&amp;logoColor=black" alt="React 18 以降" />
  </a>
</p>

<p align="center">
  <a href="README.md">English</a> |
  <a href="README.zh-CN.md">简体中文</a> |
  <a href="README.zh-TW.md">繁體中文</a> |
  日本語 |
  <a href="README.ko-KR.md">한국어</a>
</p>

<p align="center">
  <a href="https://design.virgogalaxy.com/">公式サイトとドキュメント</a> ·
  <a href="https://pro.design.virgogalaxy.com/">Pro デモ</a> ·
  <a href="https://design.virgogalaxy.com/ja-JP/skills/virgo-design">AI スキル</a>
</p>

**React 向けの AI ネイティブなデザインシステム。**

コンポーネントを一つだけ導入することも、Vite や Next.js のテンプレートからアプリを構築することもできます。デザイントークンと 6 種類のテーマで外観を統一したり、スタイルを持たない Primitives で独自の UI を作ったりできます。

Virgo Design Skill を使うと、コーディングエージェントは導入済みのバージョンに合った API を確認し、既存のテーマに沿ってページを作成して、キーボード操作やアクセシビリティを検証できます。

## パッケージ

| パッケージ                        | 最新バージョン                                                                                                                                     | 用途                                                             |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| [UI](packages/ui)                 | [![UI のバージョン](https://img.shields.io/npm/v/@virgo-design/ui?label=)](https://www.npmjs.com/package/@virgo-design/ui)                         | スタイルを適用済みの React コンポーネント。                      |
| [Primitives](packages/primitives) | [![Primitives のバージョン](https://img.shields.io/npm/v/@virgo-design/primitives?label=)](https://www.npmjs.com/package/@virgo-design/primitives) | 操作とアクセシビリティを担う、スタイルを持たないコンポーネント。 |
| [Icons](packages/icons)           | [![Icons のバージョン](https://img.shields.io/npm/v/@virgo-design/icons?label=)](https://www.npmjs.com/package/@virgo-design/icons)                | React アイコン、SVG 素材、アイコン関連ツール。                   |
| [Charts](packages/charts)         | [![Charts のバージョン](https://img.shields.io/npm/v/@virgo-design/charts?label=)](https://www.npmjs.com/package/@virgo-design/charts)             | React 用のグラフ、ECharts 連携、SVG スパークライン。             |
| [Tokens](packages/tokens)         | [![Tokens のバージョン](https://img.shields.io/npm/v/@virgo-design/tokens?label=)](https://www.npmjs.com/package/@virgo-design/tokens)             | 基本値、用途別のセマンティックトークン、スタイルツールとの連携。 |
| [Themes](packages/themes)         | [![Themes のバージョン](https://img.shields.io/npm/v/@virgo-design/themes?label=)](https://www.npmjs.com/package/@virgo-design/themes)             | 6 種類のテーマプリセット、CSS の生成、テーマ切り替え。           |
| [Fonts](packages/fonts)           | [![Fonts のバージョン](https://img.shields.io/npm/v/@virgo-design/fonts?label=)](https://www.npmjs.com/package/@virgo-design/fonts)                | セルフホスト用の可変フォントとフォントファミリーのメタデータ。   |
| [Colors](packages/colors)         | [![Colors のバージョン](https://img.shields.io/npm/v/@virgo-design/colors?label=)](https://www.npmjs.com/package/@virgo-design/colors)             | 色の変換、階調とカラーパレットの生成。                           |
| [Create](cli)                     | [![Create のバージョン](https://img.shields.io/npm/v/@virgo-design/create?label=)](https://www.npmjs.com/package/@virgo-design/create)             | Minimal、Starter、Pro のプロジェクトを作成する CLI。             |

## コンポーネントを使う

既存の React アプリに UI をインストールします。名前付きインポートで必要なスタイルと共通の Tokens が読み込まれます。

```sh
pnpm add @virgo-design/ui
```

```tsx
import { Button } from '@virgo-design/ui';

export function SaveButton() {
  return <Button type="submit">変更を保存</Button>;
}
```

スタイルシートの読み込み順とテーマの設定方法は、[UI の使い方](packages/ui/README.md#usage)をご覧ください。

開発ツールからは、`@virgo-design/ui/metadata` の `componentMetadataRegistry` をインポートすると、
各コンポーネントのインポート文、構成要素、アクセシビリティ上の注意点を確認できます。
利用できる props は、インストール済みのパッケージの TypeScript 型定義で確認してください。
[コンポーネントの使用例](apps/website/src/examples/components)は、リポジトリの現在のソースコードに対応しています。

## エージェントスキル

プロジェクトに [Virgo Design Skill](https://design.virgogalaxy.com/ja-JP/skills/virgo-design) を導入すると、対応するコーディングエージェントがインストール済みの API を確認し、アクセシブルなページを構築して、テーマや言語の切り替えを検証できます。

```sh
npx skills add virgo-galaxy/virgo-design --skill virgo-design
```

[スキルのソース](skills/virgo-design/SKILL.md)を参照できます。インストールせずに[ドキュメント索引](https://design.virgogalaxy.com/llms.txt)を利用することもできます。

## 多言語対応

公式サイト、Starter、Pro は英語、簡体字中国語、繁体字中国語、日本語、韓国語に対応しています。

`@virgo-design/ui/locale` から言語パック（`enUS`、`zhCN`、`zhTW`、`jaJP`、`koKR`）を選んでインポートし、
`LocaleProvider` の `locale` プロパティに渡すと、コンポーネントに組み込まれたラベルの言語が切り替わります。
アプリ固有の文言は、アプリ側の翻訳機能で管理してください。

## 互換性

React 18 と React 19 の独立したプロジェクトで、パッケージのインストールと動作を確認しています。
実行時に必要な依存パッケージのバージョンは、各パッケージの `peerDependencies` を参照してください。

「開発」に記載した Node.js と pnpm のバージョンは、このリポジトリの開発環境用です。
パッケージを利用する際の最低要件は異なる場合があります。
旧バージョンの Node.js、TypeScript、ビルドツールとの互換性は保証していません。

## プロジェクトを作成する

[Virgo Create](cli/README.md) を実行し、対話形式でプロジェクトのディレクトリ、テンプレートの種類、
フレームワーク、スタイリング方法、開発サーバーのポートを選択します。

```sh
pnpm create @virgo-design
```

- **Minimal** には Hello Virgo ページと操作できるカウンターが含まれます。
- **Starter** にはアプリの基本レイアウト、ワークスペース画面、言語と外観の切り替え機能が含まれます。
- **Pro** ではデモデータを使って、ひととおりの機能を備えたサンプルアプリを試せます。

どのテンプレートでも Vite + React または Next.js App Router を選び、SCSS Modules、Tailwind CSS、
vanilla-extract のいずれかを組み合わせられます。組み合わせは全部で 18 通りです。
作成したプロジェクトは npm で公開されている Virgo Design パッケージを使い、このリポジトリから独立して動作します。

テンプレートを直接指定することもできます。次の例では Next.js と Tailwind CSS を使う Starter プロジェクトを作成します。

```sh
pnpm create @virgo-design ./virgo-app --template starter-next-tailwind
cd virgo-app
pnpm install
pnpm dev
```

## 開発

Node.js 24.14.0（`.nvmrc`）と pnpm 11.9.0（ルートの `package.json` の `packageManager`）を使用します。

```sh
pnpm install --frozen-lockfile
pnpm dev:website
```

ドキュメントサイトは `http://localhost:6300` で開けます。TypeScript、TSX、CSS、SCSS、SVG、Bash の
コード例のシンタックスハイライトには NSH を使用しています。変更内容は[サイトの更新履歴](apps/website/CHANGELOG.md)をご覧ください。

各 Pro アプリを起動するには、リポジトリのルートで対応するコマンドを実行します。

| アプリケーション                                              | コマンド                                  | ポート |
| ------------------------------------------------------------- | ----------------------------------------- | ------ |
| [Vite + SCSS Modules](apps/pro/vite-react-scss-modules)       | `pnpm dev:pro-vite-react-scss-modules`    | 6301   |
| [Vite + Tailwind CSS](apps/pro/vite-react-tailwind)           | `pnpm dev:pro-vite-react-tailwind`        | 6302   |
| [Vite + vanilla-extract](apps/pro/vite-react-vanilla-extract) | `pnpm dev:pro-vite-react-vanilla-extract` | 6303   |
| [Next.js + SCSS Modules](apps/pro/next-scss-modules)          | `pnpm dev:pro-next-scss-modules`          | 6304   |
| [Next.js + Tailwind CSS](apps/pro/next-tailwind)              | `pnpm dev:pro-next-tailwind`              | 6305   |
| [Next.js + vanilla-extract](apps/pro/next-vanilla-extract)    | `pnpm dev:pro-next-vanilla-extract`       | 6306   |

ローカルでプロジェクト作成用の CLI をビルドして試すには、次のコマンドを実行します。

```sh
pnpm build:cli
pnpm create:pro
```

Git フックはステージしたファイルに対して ESLint と Prettier を実行し、コミットメッセージの見出しが
Conventional Commits に準拠しているかを確認します。`pnpm all` でワークスペース全体を検証できます。
`pnpm check:packages` はパッケージのアーカイブを独立したプロジェクトにインストールして検証します。
バージョン管理と検証の手順は[リリースガイド](RELEASING.md)をご覧ください。

## アーキテクチャ

- [トークンとテーマ](docs/architecture/token-system.md)では、スタイルの責務分担、仕様、実行時の初期設定を説明します。
- [コンポーネントの構成](docs/architecture/component-system.md)では、Primitives、UI、内部モジュールの役割を説明します。
- [サイトの保守](docs/architecture/website-maintenance.md)では、ページの構成、多言語対応、実行可能なコード例を扱います。
- [API ドキュメント](docs/architecture/api-documentation.md)では、基準となる型定義、ドキュメントの生成と翻訳を扱います。

## コミュニティ

- バグの報告や具体的な機能のリクエストには [Issues](https://github.com/virgo-galaxy/virgo-design/issues) をご利用ください。
- 質問、アイデアの共有、お知らせの確認には [Discussions](https://github.com/virgo-galaxy/virgo-design/discussions) をご利用ください。
- 開発環境の準備、検証、プルリクエストの手順は[コントリビューションガイド](CONTRIBUTING.md)をご覧ください。
- 参加時のルールや違反を非公開で報告する方法は[行動規範](CODE_OF_CONDUCT.md)をご覧ください。

## ライセンス

[MIT ライセンス](LICENSE)を採用しています。第三者のリソースには、それぞれの権利表示とライセンスが適用されます。
