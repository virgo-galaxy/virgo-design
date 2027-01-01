import assert from 'node:assert/strict';
import { writeFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';

import { build } from 'vite';

// Test an installed archive through public imports only. Include every output
// chunk so a regression can't hide the rest of UI in an async stylesheet.
const sizes = {};
async function measure(name, source) {
  await writeFile('entry.js', source);
  const { output } = await build({
    configFile: false,
    logLevel: 'error',
    build: {
      write: false,
      rollupOptions: {
        input: 'entry.js',
        external: ['react', 'react-dom', 'react/jsx-runtime'],
      },
    },
  });
  if (name === 'presets') {
    const entry = output.find((file) => file.type === 'chunk' && file.isEntry);
    assert.equal(entry.viteMetadata.importedCss.size, 0, 'Presets must load asynchronously');
    const files = output.filter((file) => file.fileName.endsWith('.css'));
    assert.equal(files.length, 6);
    for (const id of ['virgo', 'minimal', 'soft', 'retro', 'glass', 'contrast']) {
      assert(
        files.some((file) => file.source.includes('data-virgo-theme=' + id)),
        id,
      );
    }
  }
  const js = output
    .filter((file) => file.type === 'chunk')
    .map((file) => file.code)
    .join('');
  const css = output
    .filter((file) => file.fileName.endsWith('.css'))
    .map((file) => file.source)
    .join('');
  sizes[name] = { js: js ? gzipSync(js).length : 0, css: css ? gzipSync(css).length : 0 };
  return css;
}

const markers = {
  Button: '--button-background:',
  Dialog: '--dialog-width:',
  Select: '--select-background:',
  Toast: '--toast-accent:',
  Table: '--table-cell-padding-inline:',
};
for (const [name, components, expected] of [
  ['Button', 'Button', ['Button']],
  ['Dialog', 'Dialog', ['Dialog', 'Button']],
  ['Select', 'Select', ['Select']],
  ['pair', 'Button, Select', ['Button', 'Select']],
  ['lazy', null, ['Toast']],
  ['all', '*', Object.keys(markers)],
]) {
  const css = await measure(
    name,
    components
      ? `import ${components === '*' ? '* as all' : '{' + components + '}'} from '@virgo-design/ui'; console.log(${components === '*' ? 'all' : components});`
      : "import('@virgo-design/ui/toast').then(ui => console.log(ui.Toaster))",
  );
  assert.match(css, /@layer virgo\b/);
  assert.equal(css.match(/--vd-red-1:/g)?.length, 1, `${name}: missing or repeated tokens`);
  assert.match(css, /--vd-brand-primary:/);
  assert.doesNotMatch(css, /data-virgo-theme=["']?(?:soft|retro|glass|contrast|minimal)/);
  for (const [component, marker] of Object.entries(markers)) {
    assert.equal(
      css.includes(marker),
      expected.includes(component),
      `${name}: unexpected CSS graph for ${component}`,
    );
  }
}

const full = await measure(
  'stylesheet',
  "import '@virgo-design/ui/styles.css'; console.log('legacy')",
);
for (const marker of Object.values(markers)) assert(full.includes(marker), marker);
assert.doesNotMatch(full, /@layer virgo\b/);
for (const [name, entry, binding] of [
  ['headless', 'primitives', 'Button'],
  ['locale', 'ui/locale', 'enUS'],
  ['themeRuntime', 'themes', 'initializeTheme'],
  ['manager', 'ui', 'createToastManager'],
]) {
  assert.equal(
    await measure(
      name,
      `import { ${binding} } from '@virgo-design/${entry}'; console.log(${binding});`,
    ),
    '',
  );
}
await measure(
  'presets',
  "import {loadThemeStyles} from '@virgo-design/themes/load-styles'; console.log(loadThemeStyles);",
);
console.log('Gzipped UI bytes without React', sizes);
for (const [name, js, css] of [
  ['Button', 2000, 9500],
  ['Dialog', 7500, 11000],
  ['Select', 13500, 12000],
  ['pair', 15500, 13500],
  ['lazy', 8500, 10000],
]) {
  assert(sizes[name].js <= js, `${name} exceeded its JS budget`);
  assert(sizes[name].css <= css, `${name} exceeded its CSS budget`);
}
await writeFile('bundles.json', JSON.stringify(sizes));
