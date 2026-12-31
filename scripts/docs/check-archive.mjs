import assert from 'node:assert/strict';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

import { languages, localFile } from './guides.mjs';

export async function checkDocumentation(directory, pkg) {
  const read = (name) => readFile(path.join(directory, 'docs', name), 'utf8');
  const index = JSON.parse(await read('index.json'));
  assert.equal(index.schemaVersion, 1);
  assert.equal(index.name, pkg.name);
  assert.equal(index.version, pkg.version);
  for (const locale of Object.keys(languages)) {
    assert.equal(index.guides[locale], localFile(index.guide, locale));
    const guide = await read(index.guides[locale]);
    assert(guide.startsWith('# ' + pkg.name + '@' + pkg.version + '\n'));
    for (const page of index.pages ?? []) {
      assert.equal(page.translations[locale], localFile(page.markdown, locale));
      assert(guide.includes('](./' + page.translations[locale] + ')'));
    }
  }
  assert.deepEqual(
    index.exports,
    Object.keys(pkg.exports ?? {}).map((key) => pkg.name + key.slice(1)),
  );
  const inventory = {
    colors: 'symbols',
    tokens: 'tokens',
    themes: 'presets',
    icons: 'icons',
    charts: 'parts',
    fonts: 'families',
  }[pkg.name.split('/')[1]];
  if (inventory) assert(Object.keys(index[inventory]).length, 'Empty inventory for ' + pkg.name);
  if (pkg.name === '@virgo-design/create') {
    const manifest = JSON.parse(
      await readFile(path.join(directory, 'templates/manifest.json'), 'utf8'),
    );
    assert.deepEqual(index.templates, manifest.templates);
    assert(index.libraryVersions['@virgo-design/ui']);
  }
  const snippets = [];
  if (['@virgo-design/ui', '@virgo-design/primitives'].includes(pkg.name)) {
    assert(index.pages?.length, 'Missing component documentation');
    for (const page of index.pages) {
      const markdown = await read(page.markdown);
      assert(markdown.includes('## API') && markdown.includes(pkg.name + '@' + pkg.version));
      for (const entry of page.declarations) assert(markdown.includes('### ' + entry.name));
      const [, ...examples] = Array.from(
        markdown.matchAll(/^```tsx\n([\s\S]*?)\n```$/gm),
        (match) => match[1],
      );
      assert.equal(examples.length, page.examples.length, page.markdown);
      assert.equal(
        examples.filter((source) => source.includes('./Example.module.scss')).length,
        markdown.match(/^```scss$/gm)?.length ?? 0,
        page.markdown,
      );
      // All locales use the same standalone code, typechecked once per React version.
      for (const locale of Object.keys(languages)) {
        const translated = await read(page.translations[locale]);
        assert(translated.includes('## API') && translated.includes(pkg.name + '@' + pkg.version));
        for (const entry of page.declarations) assert(translated.includes('### ' + entry.name));
        const fences = (input) => input.match(/^```(?:ts|tsx|scss)\n[\s\S]*?^```$/gm);
        assert.deepEqual(fences(translated), fences(markdown), page.translations[locale]);
      }
      snippets.push(...examples);
    }
  }
  return snippets;
}

// The isolated consumer's normal TypeScript check also checks every published example.
export async function writeExamples(directory, sources) {
  await Promise.all(
    sources.map((source, i) => writeFile(path.join(directory, 'example-' + i + '.tsx'), source)),
  );
}
