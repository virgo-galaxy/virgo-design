import { basename } from 'node:path';
import { fileURLToPath, URL } from 'node:url';

import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    lib: {
      entry: {
        index: fileURLToPath(new URL('./src/index.ts', import.meta.url)),
        'load-styles': fileURLToPath(new URL('./src/load-styles.ts', import.meta.url)),
      },
      formats: ['es'],
      fileName: (_format, name) => name + '.js',
      cssFileName: 'styles',
    },
    sourcemap: true,
    rollupOptions: {
      // A JS boundary keeps async CSS chunkable in both Turbopack and Vite.
      external: ['@virgo-design/tokens', /^\.\/themes\/[^/]+\.scss$/],
      output: {
        paths: (id) => (id.endsWith('.scss') ? './presets/' + basename(id, '.scss') + '.js' : id),
      },
    },
  },
});
