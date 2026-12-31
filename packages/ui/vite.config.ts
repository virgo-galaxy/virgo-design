import { fileURLToPath, URL } from 'node:url';

import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    lib: {
      entry: {
        index: fileURLToPath(new URL('./src/index.ts', import.meta.url)),
        'locale/index': fileURLToPath(new URL('./src/locale/index.ts', import.meta.url)),
        'metadata/index': fileURLToPath(new URL('./src/metadata/index.ts', import.meta.url)),
      },
      formats: ['es'],
      fileName: (_format, entryName) => `${entryName}.js`,
      cssFileName: 'styles',
    },

    sourcemap: true,

    rollupOptions: {
      // Keep component initializers in separate modules so a named import can drop its siblings.
      output: {
        preserveModules: true,
        preserveModulesRoot: fileURLToPath(new URL('./src', import.meta.url)),
      },
      external: [
        'react',
        'react-dom',
        'react/jsx-runtime',
        '@virgo-design/icons',
        '@virgo-design/primitives',
      ],
    },
  },
});
