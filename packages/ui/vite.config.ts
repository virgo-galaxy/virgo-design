import { fileURLToPath, URL } from 'node:url';

import { defineConfig, type Plugin } from 'vite';

// Keep the CSS edge on the module that owns the class names. Importing CSS from
// the public barrel would make every component a side effect of every import.
function componentStyles(): Plugin {
  return {
    name: 'virgo-component-styles',
    enforce: 'post',
    generateBundle(_, bundle) {
      const sheets = new Map<string, string>();
      for (const chunk of Object.values(bundle)) {
        if (chunk.type !== 'chunk') continue;
        const files = chunk.viteMetadata?.importedCss;
        if (!files?.size) {
          if (chunk.fileName.endsWith('.module.scss.js')) {
            this.error(`No stylesheet attached to ${chunk.fileName}`);
          }
          continue;
        }
        // Static imports are hoisted. Append them to preserve generated source positions.
        const imports = ['#vd-styles/base.css'];
        for (const file of files) {
          const asset = bundle[file];
          if (asset?.type !== 'asset' || typeof asset.source !== 'string') {
            this.error(`Missing component stylesheet: ${file}`);
          }
          if (!sheets.has(file)) {
            sheets.set(file, asset.source);
            asset.source = `@layer virgo{${asset.source}}`;
          }
          imports.push(`#vd-styles/${file}`);
        }
        const statements = imports.map((id) => `import ${JSON.stringify(id)};\n`).join('');
        const map = chunk.code.lastIndexOf('//# sourceMappingURL=');
        const end = map === -1 ? chunk.code.length : map;
        chunk.code = chunk.code.slice(0, end) + '\n' + statements + chunk.code.slice(end);
      }
      if (!sheets.size) this.error('No component styles were linked');
      // Node SSR imports the same components without needing a CSS loader.
      this.emitFile({ type: 'asset', fileName: 'no-styles.js', source: 'export {};\n' });
      this.emitFile({
        type: 'asset',
        fileName: 'base.css',
        source: `@layer theme, base, virgo, components, utilities;
@import '@virgo-design/tokens/styles.css' layer(virgo.tokens);
`,
      });
      // Preserve the unlayered aggregate for existing explicit stylesheet consumers.
      this.emitFile({
        type: 'asset',
        fileName: 'styles.css',
        source: [...sheets.values()].join('\n'),
      });
    },
  };
}

export default defineConfig({
  plugins: [componentStyles()],
  build: {
    cssCodeSplit: true,
    lib: {
      entry: {
        index: fileURLToPath(new URL('./src/index.ts', import.meta.url)),
        'locale/index': fileURLToPath(new URL('./src/locale/index.ts', import.meta.url)),
        'metadata/index': fileURLToPath(new URL('./src/metadata/index.ts', import.meta.url)),
        toast: fileURLToPath(new URL('./src/components/Toast/index.ts', import.meta.url)),
      },
      formats: ['es'],
      fileName: (_format, entryName) => `${entryName}.js`,
    },

    sourcemap: true,

    rollupOptions: {
      // Keep component initializers in separate modules so a named import can drop its siblings.
      output: {
        // These selectors are already scoped. Don't run a consumer's CSS Modules transform again.
        assetFileNames: ({ names: [name] }) =>
          name?.endsWith('.module.css')
            ? name.replace(/\.module\.css$/, '.css')
            : 'assets/[name]-[hash][extname]',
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
