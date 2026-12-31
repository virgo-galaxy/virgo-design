import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createElement, version } from 'react';
import { renderToString } from 'react-dom/server';
import { Button, Layout as StyledLayout } from '@virgo-design/ui';
import { Button as PrimitiveButton, Collapsible, Carousel, Layout } from '@virgo-design/primitives';
import { UserIcon } from '@virgo-design/icons';
import { Sparkline } from '@virgo-design/charts/sparkline';
import { createThemeRuntime } from '@virgo-design/themes';
import {
  getDefaultThemeTokens,
  validateThemeContract,
  THEME_CONTRACT_VERSION,
} from '@virgo-design/tokens';

const entries = JSON.parse(await readFile(new URL('./entries.json', import.meta.url), 'utf8'));
for (const name of entries)
  assert(Object.keys(await import(name)).length > 0, `Empty public entry: ${name}`);
assert.equal(createThemeRuntime().getTheme(), 'virgo');
assert(
  validateThemeContract({
    contractVersion: THEME_CONTRACT_VERSION,
    tokens: getDefaultThemeTokens(),
  }).valid,
);
// Exercise the actual peer version, including React 18's non-boolean inert handling.
const hiddenContent = renderToString(
  createElement(
    'div',
    null,
    createElement(
      Collapsible,
      null,
      createElement(Collapsible.Content, { keepMounted: true }, 'Details'),
    ),
    createElement(
      Carousel,
      { count: 2 },
      createElement(Carousel.Item, { index: 0 }, 'Active'),
      createElement(Carousel.Item, { index: 1 }, 'Inactive'),
    ),
    createElement(Layout.Sidebar, { defaultState: 'hidden' }, 'Sidebar'),
    createElement(
      StyledLayout.Sidebar,
      { defaultState: 'collapsed', collapsedWidth: 0 },
      'Styled sidebar',
    ),
  ),
);
assert.equal(hiddenContent.match(/\sinert=""/g)?.length, 4, hiddenContent);
const html = renderToString(
  createElement(
    'main',
    null,
    createElement(Button, { leadingIcon: createElement(UserIcon) }, 'Published UI'),
    createElement(PrimitiveButton, null, 'Published primitive'),
    createElement(Sparkline, {
      data: [{ day: 'Mon', value: 1 }],
      xKey: 'day',
      dataKey: 'value',
      title: 'Published chart',
      animated: false,
      interactive: false,
    }),
  ),
);
assert(
  html.includes('Published UI') && html.includes('Published primitive') && html.includes('<svg'),
);
console.log(
  `Imported ${entries.length} public JS entries and rendered React ${version} components without browser globals.`,
);
