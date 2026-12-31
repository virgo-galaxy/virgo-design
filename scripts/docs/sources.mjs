import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = fileURLToPath(new URL('../../', import.meta.url));
export const website = path.join(root, 'apps/website');
export { documentationOrigin as origin } from '../../apps/website/src/shared/routes/documentation.ts';

export async function packageInfo(directory) {
  const read = (file) => readFile(path.join(directory, file), 'utf8');
  const manifest = JSON.parse(await read('package.json'));
  const { name, version, description, peerDependencies, bin } = manifest;
  const slug = name.split('/')[1];
  const exports = Object.keys(manifest.exports ?? {}).map((key) => name + key.slice(1));
  const guide = (await read('README.md'))
    .split('\n## Offline documentation')[0]
    .replace(/^# .+\n/, '')
    .replace(/^\[!\[npm version\].+$/m, '')
    .replace(/\]\(\.\.\/\.\.\//g, '](https://github.com/virgo-galaxy/virgo-design/blob/main/')
    .replace(
      '](./THIRD_PARTY_NOTICES.md)',
      '](https://github.com/virgo-galaxy/virgo-design/blob/main/packages/icons/THIRD_PARTY_NOTICES.md)',
    )
    .replaceAll('](LICENSE)', '](https://github.com/virgo-galaxy/virgo-design/blob/main/LICENSE)')
    .trim();
  return { slug, name, version, description, peerDependencies, bin, exports, guide };
}

export async function publicPackages() {
  const dirs = await readdir(path.join(root, 'packages'), { withFileTypes: true });
  const packages = await Promise.all(
    [
      ...dirs
        .filter((dir) => dir.isDirectory())
        .map((dir) => path.join(root, 'packages', dir.name)),
      path.join(root, 'cli'),
    ].map(packageInfo),
  );
  return Object.fromEntries(packages.map((pkg) => [pkg.slug, pkg]));
}

// Load only at build/pack time. Vite resolves the same aliases, raw TSX and SCSS as the site.
export async function withSources(callback) {
  const { createServer } = await import('vite');
  const server = await createServer({
    root: website,
    server: { middlewareMode: true, hmr: false, watch: null, ws: false },
    optimizeDeps: { noDiscovery: true },
    logLevel: 'error',
  });
  try {
    const load = (file) =>
      server.ssrLoadModule(file.startsWith('@virgo-design/') ? file : '/src/' + file);
    const { enUS, zhCN } = await load('i18n/registry.ts');
    async function locale(id) {
      if (id === 'en-US') return { id, text: enUS };
      if (id === 'zh-CN')
        return {
          id,
          text: zhCN,
          components: (await load('features/components/api-description-locales.ts'))
            .componentsApiZhCN,
          primitives: (await load('features/primitives/api-description-locales.ts'))
            .primitivesApiZhCN,
        };
      return {
        id,
        text: (await load(`i18n/locales/${id}.ts`)).messages,
        components: (await load(`i18n/locales/components/${id}.ts`)).messages.components,
        primitives: (await load(`i18n/locales/primitives/${id}.ts`)).messages.primitives,
      };
    }

    async function components() {
      const { getPrimitiveDoc } = await load('features/primitives/primitiveDocs.ts');
      const { componentRoutes } = await load('features/components/app/componentRoutes.tsx');
      const { componentApiReference: api } = await load(
        'generated/component-api-reference.generated.ts',
      );
      const { componentMetadataRegistry } = await load('@virgo-design/ui/metadata');
      const { hasMeaningfulScss, canonicalizeReactExampleSource } = await load(
        'components/docs/ComponentExample/example-source.ts',
      );
      const registry = Object.values(componentMetadataRegistry);
      const result = [];
      for (const route of componentRoutes) {
        const slug = route.id;
        const names = [route.name.replaceAll(' ', '')];
        if (slug === 'input') names.push('Textarea');
        const metadata = names.map((name) => registry.find((entry) => entry.name === name));
        assert(metadata.every(Boolean) && api[slug], `Missing API or metadata for ${slug}`);
        const modules = await load(`examples/components/${slug}/examples.ts`);
        const examples = Object.values(modules)
          .flatMap((group) => Object.values(group))
          .map((entry) => {
            const scss = hasMeaningfulScss(entry.styleSource) ? entry.styleSource.trim() : '';
            return {
              id: entry.id,
              title: entry.title,
              titleKey: entry.titleTranslationKey,
              description: entry.description,
              descriptionKey: entry.descriptionTranslationKey,
              source: canonicalizeReactExampleSource(entry.source, Boolean(scss)).trim(),
              scss,
            };
          });
        result.push({
          group: 'components',
          path: route.path,
          slug,
          names,
          metadata,
          accessibility: [slug, ...(slug === 'input' ? ['textarea'] : [])].flatMap(
            (name) => getPrimitiveDoc(name)?.accessibility ?? [],
          ),
          api: api[slug],
          examples,
        });
      }
      assert.deepEqual(new Set(result.flatMap((x) => x.metadata)), new Set(registry));
      return result;
    }

    async function primitives() {
      const { primitiveDocs, getPrimitiveDoc } = await load('features/primitives/primitiveDocs.ts');
      const { primitiveApiReference: api } = await load(
        'generated/primitive-api-reference.generated.ts',
      );
      const { createExampleSource } = await load('examples/components/create-example-source.ts');
      return Promise.all(
        primitiveDocs.map(async ({ slug, exportName: name }) => {
          const raw = await readFile(
            path.join(website, 'src/features/primitives/examples', name + 'Example.tsx'),
            'utf8',
          );
          // The portal attribute only targets the demo page's specimen styles.
          const source = createExampleSource(
            raw
              .replace("import { portalProps } from './portal-props';", '')
              .replaceAll(' {...portalProps}', '')
              .replace(/ data-docs-primitive="[^"]+"/g, ''),
          )
            .replace(/^[ \t]+$/gm, '')
            .replace(/\n{3,}/g, '\n\n')
            .trim();
          return {
            group: 'primitives',
            details: getPrimitiveDoc(slug),
            path: '/primitives/' + slug,
            slug,
            names: [name],
            api: api[slug],
            examples: [{ id: slug, title: name, source }],
          };
        }),
      );
    }
    return await callback({ load, locale, components, primitives });
  } finally {
    await server.close();
  }
}
