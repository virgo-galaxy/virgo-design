import assert from 'node:assert/strict';
import { mkdir, readFile, readdir, unlink, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { indexEntry, referencePage } from './reference.mjs';
import { packageInfo, root, withSources } from './sources.mjs';

const directory = process.cwd();
const { slug, guide, ...pkg } = await packageInfo(directory);
const expected = slug === 'create' ? 'cli' : path.join('packages', slug);
assert.equal(path.relative(root, directory), expected);
const files = new Map();
const index = { schemaVersion: 1, ...pkg, guide: 'README.md' };
files.set(index.guide, `# ${pkg.name}@${pkg.version}\n\n${guide}\n`);

if (slug === 'ui' || slug === 'primitives') {
  await withSources(async (sources) => {
    const locale = await sources.locale('en-US');
    const docs = await (slug === 'ui' ? sources.components() : sources.primitives());
    index.pages = docs.map((doc) => {
      const page = referencePage(doc, pkg, locale);
      const item = indexEntry(doc, page);
      files.set(item.markdown, page.markdown);
      return item;
    });
    files.set(
      index.guide,
      files.get(index.guide) +
        '\n## API reference\n\n' +
        index.pages.map((item) => `- [${item.name}](./${item.markdown})`).join('\n') +
        '\n',
    );
  });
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
  index.icons = [...iconManifest, ...brandIconManifest, ...artworkIconManifest];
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
    ...(last.pages ?? []).map((page) => page.markdown),
  ]);
  for (const file of existing) assert(owned.has(file), 'Unmanaged documentation file: ' + file);
  for (const file of existing) if (!files.has(file)) await unlink(path.join(output, file));
}
for (const [file, data] of files) await writeFile(path.join(output, file), data);
console.log(`Prepared ${files.size} documents for ${pkg.name}@${pkg.version}`);
