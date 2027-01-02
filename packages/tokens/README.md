# @virgo-design/tokens

[![npm version](https://img.shields.io/npm/v/@virgo-design/tokens)](https://www.npmjs.com/package/@virgo-design/tokens)

Foundation values, semantic roles and component presentation tokens. Theme packages
implement this contract; UI and chart packages consume it.

## Installation

```sh
pnpm add @virgo-design/tokens
```

## Usage

```ts
import '@virgo-design/tokens/styles.css';
import {
  getDefaultThemeTokens,
  THEME_CONTRACT_VERSION,
  tokenVars,
  validateThemeContract,
} from '@virgo-design/tokens';

const textColor = tokenVars['--vd-text-primary'];
const validation = validateThemeContract({
  contractVersion: THEME_CONTRACT_VERSION,
  tokens: getDefaultThemeTokens(),
});
```

Import token styles once in the application's global entry. JavaScript imports do not load CSS.
`tokenVars` contains CSS variable references; `getDefaultThemeTokens()` provides light and dark
declarations for custom theme authors.

## Document typography

Use `typography.workspace` for in-app notes and documents. Apply the same roles in the editor
and reader to preserve line breaks. The page title is independent of the six heading levels.
Use `typography.document` for editorial pages with larger display titles.

```ts
import { resolveTypography, typography } from '@virgo-design/tokens/semantic/typography';

const { title, heading, body, caption } = typography.workspace;
const pageTitle = resolveTypography(title, 'en-US');
const sectionTitle = resolveTypography(heading[1], 'en-US');
const paragraph = resolveTypography(body, 'en-US');
const byline = resolveTypography(caption, 'en-US');
```

The CSS equivalents use the `--vd-typography-workspace-` prefix. For example,
`--vd-typography-workspace-heading-1-font-size` sizes a first-level heading. Set the root
`lang` attribute to select the locale's sans-serif font stack.

## Package exports

- `@virgo-design/tokens`: typed values, CSS references, the catalog and validation APIs.
- `/foundations`, `/semantic`, `/semantic/color`, `/semantic/typography` and `/themes`: token data.
- `/styles.css`, `/foundations.css` and `/semantic-typography.css`: token stylesheets.
- `/themes.css`: default presentation token declarations.
- `/catalog`, `/validation` and `/theme-contract`: focused data and validation entries.
- `/scss`, `/tailwind`, `/tailwind.css` and `/vanilla-extract`: styling integrations.

See [token and theme architecture](../../docs/architecture/token-system.md) for ownership and
contract rules. Official theme implementations live in `@virgo-design/themes`.

## Offline documentation

The npm archive includes `docs/index.json` with the package version and public entry points, plus `docs/README.md`. Read these files from the installed package directory. They are not runtime imports.
