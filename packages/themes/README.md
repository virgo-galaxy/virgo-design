# @virgo-design/themes

[![npm version](https://img.shields.io/npm/v/@virgo-design/themes)](https://www.npmjs.com/package/@virgo-design/themes)

Theme presets and runtime switching for the token contract. Official themes are
`virgo`, `minimal`, `soft`, `glass`, `retro` and `contrast`, each with light and dark appearances.

## Installation

```sh
pnpm add @virgo-design/themes @virgo-design/tokens
```

## Usage

```ts
import '@virgo-design/tokens/styles.css';
import '@virgo-design/themes/virgo.css';
import { initializeTheme, setTheme } from '@virgo-design/themes';
import { loadThemeStyles } from '@virgo-design/themes/load-styles';

const saved = initializeTheme({ defaultTheme: 'virgo' });
if (saved !== 'virgo') await loadThemeStyles(saved);

export async function selectSoftTheme() {
  await loadThemeStyles('soft');
  setTheme('soft');
}
```

Call `initializeTheme` in the browser before rendering, and `setTheme` from your theme selector.
Use `loadThemeStyles(id)` to fetch a preset without changing the active theme. It skips custom
IDs and server environments. Handle a failed request before switching. A fixed preset only
needs its own stylesheet. Styled UI imports already supply the shared token defaults.
Initialization restores a saved theme or uses the configured default. Light/dark appearance is
managed separately through the `data-theme` attribute on the theme scope.

## Package exports

- `@virgo-design/themes`: theme runtime, registry, CSS generation and first-paint setup.
- `/load-styles`: browser-only, on-demand loading with `loadThemeStyles`.
- `/styles.css`: all six official themes.
- `/<theme>.css`: one official theme, such as `/soft.css`.
- Theme scopes use `data-virgo-theme` for the preset and `data-theme` for appearance.

Applications configure preference storage and load the required stylesheets explicitly.
See [token and theme architecture](../../docs/architecture/token-system.md) for first-paint,
nested scope, custom themes and server-rendering setup.

## Offline documentation

The npm archive includes `docs/index.json` with the package version and public entry points, plus `docs/README.md`. Read these files from the installed package directory. They are not runtime imports.
