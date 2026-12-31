import { existsSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';

const libraries = [
  'ui',
  'primitives',
  'tokens',
  'themes',
  'icons',
  'fonts',
  'charts',
  'colors',
  'create',
];
const queries = ['ui', 'primitives', 'tokens', 'icons'];
const usage = 'node inspect-project.mjs [app-directory] [ui|primitives|tokens|icons name]';

function readJson(file) {
  return JSON.parse(readFileSync(file, 'utf8'));
}

// Start from the importing app, even when this script lives in a global skills directory.
// Read manifests directly because exports maps commonly hide package.json.
function nearest(directory, file) {
  for (let dir = directory; ; dir = dirname(dir)) {
    const candidate = join(dir, file);
    if (existsSync(candidate)) return candidate;
    if (dir === dirname(dir)) return;
  }
}

function inspect(name, app, declared) {
  const manifest = nearest(app, join('node_modules', name, 'package.json'));
  if (!manifest) return { declared, installed: null };
  const pkg = readJson(manifest);
  if (pkg.name !== name || !pkg.version)
    throw new Error('Unexpected package identity in ' + manifest);
  const root = dirname(manifest);
  const info = {
    declared,
    installed: pkg.version,
    manifest,
    types: pkg.types ?? pkg.exports?.['.']?.types,
  };
  const file = join(root, 'docs', 'index.json');
  if (!existsSync(file)) return { ...info, docs: 'missing' };
  let index;
  try {
    index = readJson(file);
  } catch {
    return { ...info, docs: 'unreadable' };
  }
  if (index?.schemaVersion !== 1 || index.name !== name || index.version !== pkg.version) {
    return { ...info, docs: 'incompatible' };
  }
  return { ...info, docs: file, index };
}

function lookup(index, group, query, directory) {
  const matches = (name) => name?.toLowerCase() === query.toLowerCase();
  if (group === 'tokens') return index.tokens.find((token) => matches(token.name));
  if (group === 'icons')
    return index.icons.find((icon) => matches(icon.componentName) || matches(icon.id));
  const page = index.pages.find(
    (item) => item.exports.some(matches) || matches(item.markdown.replace(/\.md$/, '')),
  );
  if (!page) return;
  const { markdown, imports, examples, parts, declarations } = page;
  if (!/^[a-z0-9-]+\.md$/.test(markdown)) throw new Error('Unexpected documentation path');
  const file = join(directory, markdown);
  if (!existsSync(file)) throw new Error('Missing local document ' + file);
  const translations = {};
  for (const [id, name] of Object.entries(page.translations ?? {})) {
    if (!/^[a-z]{2}-[A-Z]{2}$/.test(id)) continue;
    const expected = id === 'en-US' ? markdown : markdown.replace(/\.md$/, '.' + id + '.md');
    if (name === expected && existsSync(join(directory, name)))
      translations[id] = join(directory, name);
  }
  return {
    file,
    translations,
    imports,
    parts,
    examples,
    declarations: declarations.map((entry) => entry.name),
  };
}

function report(args) {
  const [directory = '.', group, query] = args;
  if (
    args.length !== 0 &&
    args.length !== 1 &&
    (args.length !== 3 || !queries.includes(group) || !query)
  ) {
    throw new Error(usage);
  }
  const start = resolve(directory);
  if (!statSync(start).isDirectory()) throw new Error('Expected an application directory');
  const manifest = nearest(start, 'package.json');
  if (!manifest) throw new Error('No package.json found. Pass the target application directory.');
  const app = dirname(manifest);
  const pkg = readJson(manifest);
  const dependencies = {
    ...pkg.peerDependencies,
    ...pkg.devDependencies,
    ...pkg.optionalDependencies,
    ...pkg.dependencies,
  };
  const result = { app, packages: {} };
  if (group) result.query = { group, name: query, match: null };
  for (const slug of group ? [group] : libraries) {
    const name = '@virgo-design/' + slug;
    const { index, ...info } = inspect(name, app, dependencies[name]);
    if (info.installed || info.declared || group) result.packages[name] = info;
    if (group && index)
      result.query.match = lookup(index, group, query, dirname(info.docs)) ?? null;
  }
  return result;
}

try {
  console.log(JSON.stringify(report(process.argv.slice(2)), null, 2));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
