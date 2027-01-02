import { fileURLToPath, URL } from 'node:url';

import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

import { rawScssSourcePlugin } from '../../config/raw-scss-source-plugin.ts';
import { themeBootstrapPlugin } from '../../config/theme-bootstrap-plugin.ts';

export default defineConfig({
  plugins: [
    themeBootstrapPlugin({
      appearanceStorageKey: 'virgo-design-appearance',
      appearanceQuery: { pathPrefix: '/examples/', parameter: 'theme' },
    }),
    rawScssSourcePlugin(),
    react(),
  ],

  build: {
    manifest: true,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'zrender', test: /node_modules[\\/]zrender[\\/]/ },
            {
              name: 'advanced-series',
              includeDependenciesRecursively: false,
              test: /echarts[\\/]lib[\\/]chart[\\/](graph|tree|treemap|sankey|sunburst|radar|heatmap)[\\/]/,
            },
            { name: 'component-api', test: /component-api-reference\.generated\.ts$/ },
            { name: 'translations', test: /apps[\\/]website[\\/]src[\\/]i18n[\\/]registry\.ts$/ },
            {
              name: 'framework',
              test: /node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/,
            },
            { name: 'i18n', test: /node_modules[\\/](i18next|react-i18next)[\\/]/ },
            { name: 'motion', test: /node_modules[\\/]gsap[\\/]/ },
          ],
        },
      },
    },
  },

  server: {
    port: 6300,
    strictPort: true,
  },

  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '@virgo-design/charts/echarts': fileURLToPath(
        new URL('../../packages/charts/src/echarts.tsx', import.meta.url),
      ),
      '@virgo-design/charts/sparkline': fileURLToPath(
        new URL('../../packages/charts/src/native/Sparkline.tsx', import.meta.url),
      ),
      '@virgo-design/charts': fileURLToPath(
        new URL('../../packages/charts/src/index.ts', import.meta.url),
      ),
      '@virgo-design/colors': fileURLToPath(
        new URL('../../packages/colors/src/index.ts', import.meta.url),
      ),
      '@virgo-design/icons/brands/virgo-design.svg': fileURLToPath(
        new URL('../../packages/icons/brands/virgo-design.svg', import.meta.url),
      ),
      '@virgo-design/icons/brands': fileURLToPath(
        new URL('../../packages/icons/src/brands.ts', import.meta.url),
      ),
      '@virgo-design/icons/metadata': fileURLToPath(
        new URL('../../packages/icons/src/metadata.ts', import.meta.url),
      ),
      '@virgo-design/icons/registry': fileURLToPath(
        new URL('../../packages/icons/src/registry.ts', import.meta.url),
      ),
      '@virgo-design/icons/assets': fileURLToPath(
        new URL('../../packages/icons/src/assets.ts', import.meta.url),
      ),
      '@virgo-design/icons/tooling': fileURLToPath(
        new URL('../../packages/icons/src/tooling.ts', import.meta.url),
      ),
      '@virgo-design/icons/artwork/grok-bot.svg': fileURLToPath(
        new URL('../../packages/icons/artwork/grok-bot.svg', import.meta.url),
      ),
      '@virgo-design/icons/languages': fileURLToPath(
        new URL('../../packages/icons/src/languages.ts', import.meta.url),
      ),
      '@virgo-design/icons/artwork': fileURLToPath(
        new URL('../../packages/icons/src/artwork.ts', import.meta.url),
      ),
      '@virgo-design/icons': fileURLToPath(
        new URL('../../packages/icons/src/index.ts', import.meta.url),
      ),
      '@virgo-design/primitives': fileURLToPath(
        new URL('../../packages/primitives/src/index.ts', import.meta.url),
      ),
      '@virgo-design/themes/styles.css': fileURLToPath(
        new URL('../../packages/themes/src/styles.scss', import.meta.url),
      ),
      '@virgo-design/themes/load-styles': fileURLToPath(
        new URL('../../packages/themes/src/load-styles.ts', import.meta.url),
      ),
      '@virgo-design/themes': fileURLToPath(
        new URL('../../packages/themes/src/index.ts', import.meta.url),
      ),
      '@virgo-design/tokens/styles.css': fileURLToPath(
        new URL('../../packages/tokens/dist/css/styles.css', import.meta.url),
      ),
      '@virgo-design/tokens': fileURLToPath(
        new URL('../../packages/tokens/src/index.ts', import.meta.url),
      ),
      '@virgo-design/ui/metadata': fileURLToPath(
        new URL('../../packages/ui/src/metadata/index.ts', import.meta.url),
      ),
      '@virgo-design/ui/locale': fileURLToPath(
        new URL('../../packages/ui/src/locale/index.ts', import.meta.url),
      ),
      '@virgo-design/ui': fileURLToPath(new URL('../../packages/ui/src/index.ts', import.meta.url)),
    },
  },
});
