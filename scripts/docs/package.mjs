import assert from 'node:assert/strict';
import { mkdir, readFile, readdir, unlink, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { languages, localFile, packageGuide, translations } from './guides.mjs';
import { indexEntry, referencePage } from './reference.mjs';
import { packageInfo, root, withSources } from './sources.mjs';

const directory = process.cwd();
const { slug, guide, ...pkg } = await packageInfo(directory);
const expected = slug === 'create' ? 'cli' : path.join('packages', slug);
assert.equal(path.relative(root, directory), expected);
const files = new Map();
const locales = Object.keys(languages);
const localizedFiles = (name) => Object.fromEntries(locales.map((id) => [id, localFile(name, id)]));
const index = { schemaVersion: 1, ...pkg, guide: 'README.md', guides: localizedFiles('README.md') };

if (slug === 'ui' || slug === 'primitives') {
  await withSources(async (sources) => {
    const { localeOptions } = await sources.load('i18n/locale.ts');
    assert.deepEqual(
      Object.keys(languages),
      localeOptions.map((option) => option.value),
    );
    const docs = await (slug === 'ui' ? sources.components() : sources.primitives());
    const packs = await Promise.all(locales.map(sources.locale));
    index.pages = docs.map((doc) => {
      const page = referencePage(doc, pkg, packs[0]);
      const item = indexEntry(doc, page);
      item.translations = localizedFiles(item.markdown);
      for (const pack of packs) {
        const localized = pack.id === 'en-US' ? page : referencePage(doc, pkg, pack);
        files.set(item.translations[pack.id], localized.markdown);
      }
      return item;
    });
  });
}
for (const id of locales) {
  const menu = locales.map((lang) => `[${languages[lang]}](./${index.guides[lang]})`).join(' · ');
  const sections = [
    `# ${pkg.name}@${pkg.version}`,
    menu,
    packageGuide({ slug, guide, exports: pkg.exports }, id),
  ];
  if (index.pages) {
    sections.push(
      '## ' + (translations[id]?.heading ?? 'API reference'),
      index.pages.map((item) => `- [${item.name}](./${item.translations[id]})`).join('\n'),
    );
  }
  files.set(index.guides[id], sections.join('\n\n') + '\n');
}
// Export inventories come from the exact distribution being packed, never the live website.
if (slug === 'tokens') {
  const { tokenCatalog } = await import('../../packages/tokens/dist/catalog.js');
  index.tokens = tokenCatalog;
}
if (slug === 'themes') {
  const { themePresets } = await import('../../packages/themes/dist/index.js');
  index.presets = themePresets;
}
if (slug === 'fonts') {
  const { sansFonts, monoFonts } = await import('../../packages/fonts/src/index.js');
  index.families = { sansFonts, monoFonts };
}
if (slug === 'icons') {
  const { iconManifest } = await import('../../packages/icons/dist/metadata.js');
  const { brandIconManifest } = await import('../../packages/icons/dist/brands.js');
  const { artworkIconManifest } = await import('../../packages/icons/dist/artwork.js');
  const { languageIconManifest } = await import('../../packages/icons/dist/languages.js');
  index.icons = [
    ...iconManifest,
    ...brandIconManifest,
    ...artworkIconManifest,
    ...languageIconManifest,
  ];
}
if (slug === 'colors') {
  const colors = await import('../../packages/colors/dist/index.js');
  index.symbols = Object.keys(colors);
}
if (slug === 'charts') {
  const { Chart } = await import('../../packages/charts/dist/index.js');
  index.parts = Object.keys(Chart).map((part) => 'Chart.' + part);
}
if (slug === 'create') {
  index.libraryVersions = JSON.parse(await readFile('config/library-versions.json', 'utf8'));
  index.templates = JSON.parse(await readFile('templates/manifest.json', 'utf8')).templates;
}
files.set('index.json', JSON.stringify(index) + '\n');
const output = path.join(directory, 'docs');
await mkdir(output, { recursive: true });
const existing = await readdir(output);
if (existing.length) {
  const last = JSON.parse(await readFile(path.join(output, 'index.json'), 'utf8'));
  assert(
    last.name === pkg.name && last.schemaVersion === 1,
    'Refusing to overwrite unrelated documents',
  );
  const owned = new Set([
    'index.json',
    last.guide,
    ...Object.values(last.guides ?? {}),
    ...(last.pages ?? []).flatMap((page) => [
      page.markdown,
      ...Object.values(page.translations ?? {}),
    ]),
  ]);
  for (const file of existing) assert(owned.has(file), 'Unmanaged documentation file: ' + file);
  for (const file of existing) if (!files.has(file)) await unlink(path.join(output, file));
}
for (const [file, data] of files) await writeFile(path.join(output, file), data);
console.log(`Prepared ${files.size} documents for ${pkg.name}@${pkg.version}`);
