import assert from 'node:assert/strict';
import { writeFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';

import { build } from 'vite';

// Compare the same production consumer against the complete UI namespace.
// Styles are opt-in and shared by all components. Measure them separately.
const sizes = {};
for (const name of ['Button', 'Dialog', 'Select', 'all']) {
  const binding = name === 'all' ? '* as all' : `{ ${name} }`;
  await writeFile(
    'entry.js',
    `import ${binding} from '@virgo-design/ui';
import '@virgo-design/ui/styles.css';
console.log(${name});`,
  );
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
  const js = output
    .filter((file) => file.type === 'chunk')
    .map((file) => file.code)
    .join('');
  const css = output.find((file) => file.fileName.endsWith('.css'))?.source;
  assert(css && String(css).includes('data-vd-button'), 'Explicit UI stylesheet was dropped');
  sizes[name] = { js: gzipSync(js).length, css: gzipSync(css).length };
}
console.log('Gzipped UI bytes without React', sizes);
for (const name of ['Button', 'Dialog', 'Select']) {
  assert(sizes[name].js < sizes.all.js / 2, `${name} retained too much of the UI bundle`);
}
await writeFile('bundles.json', JSON.stringify(sizes));
