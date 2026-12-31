// @vitest-environment node
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterEach, beforeEach, expect, it } from 'vitest';

const skill = fileURLToPath(new URL('../skills/virgo-design/', import.meta.url));
const inspect = (...args) =>
  JSON.parse(
    execFileSync(process.execPath, [join(skill, 'scripts/inspect-project.mjs'), ...args], {
      encoding: 'utf8',
    }),
  );
let root;
let app;

function put(file, payload) {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, JSON.stringify(payload));
}

function install(dir, slug, version, docs) {
  const name = '@virgo-design/' + slug;
  const folder = join(dir, 'node_modules', name);
  put(join(folder, 'package.json'), {
    name,
    version,
    types: './dist/index.d.ts',
    exports: { '.': './unavailable.js' },
  });
  if (docs) put(join(folder, 'docs/index.json'), { schemaVersion: 1, name, version, ...docs });
}

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'virgo consumer '));
  app = join(root, 'apps', 'client');
  put(join(app, 'package.json'), {
    dependencies: { '@virgo-design/ui': '^0.1.1', '@virgo-design/fonts': '0.1.1' },
  });
});
afterEach(() => rmSync(root, { recursive: true, force: true }));

it('separates the requested range, actual local release, hoisted packages and missing dependencies', () => {
  install(root, 'ui', '0.1.8');
  install(root, 'icons', '0.1.4');
  install(app, 'ui', '0.1.2');
  mkdirSync(join(app, 'src'));
  const info = inspect(join(app, 'src')).packages;
  expect(info['@virgo-design/ui']).toMatchObject({
    declared: '^0.1.1',
    installed: '0.1.2',
    docs: 'missing',
  });
  expect(info['@virgo-design/icons'].installed).toBe('0.1.4');
  expect(info['@virgo-design/fonts'].installed).toBeNull();
});

it.each([{ version: '0.1.4' }, { name: '@virgo-design/primitives' }, { schemaVersion: 2 }])(
  'rejects an incompatible index %j',
  (overrides) => {
    install(app, 'ui', '0.1.3', overrides);
    const report = inspect(app, 'ui', 'Dialog');
    expect(report.packages['@virgo-design/ui'].docs).toBe('incompatible');
    expect(report.query.match).toBeNull();
  },
);

it('returns only existing translation files belonging to the requested page', () => {
  const page = {
    exports: ['Select'],
    markdown: 'select.md',
    translations: {
      'en-US': 'select.md',
      'ja-JP': 'select.ja-JP.md',
      'ko-KR': 'select.ko-KR.md',
      'zh-CN': '../package.json',
    },
    declarations: [],
  };
  install(app, 'ui', '0.1.3', { pages: [page] });
  const folder = join(app, 'node_modules', '@virgo-design/ui', 'docs');
  for (const name of ['select.md', 'select.ja-JP.md'])
    writeFileSync(join(folder, name), '# Select');
  expect(inspect(app, 'ui', 'Select').query.match).toEqual(
    expect.objectContaining({
      file: join(folder, 'select.md'),
      translations: {
        'en-US': join(folder, 'select.md'),
        'ja-JP': join(folder, 'select.ja-JP.md'),
      },
    }),
  );
});

it('keeps every linked reference inside the installable Skill', () => {
  const entry = readFileSync(join(skill, 'SKILL.md'), 'utf8');
  const references = Array.from(entry.matchAll(/\]\((references\/[-a-z]+\.md)\)/g), (m) => m[1]);
  expect(references.length).toBeGreaterThan(0);
  for (const ref of references) expect(readFileSync(join(skill, ref), 'utf8')).toMatch(/^# /);
});
