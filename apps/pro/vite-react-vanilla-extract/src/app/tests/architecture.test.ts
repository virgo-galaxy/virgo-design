import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import ts from 'typescript';
import { expect, it } from 'vitest';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
function sources(dir: string, includeTests = false): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory()
      ? entry.name === 'test' && !includeTests
        ? []
        : sources(join(dir, entry.name), includeTests)
      : /\.tsx?$/.test(entry.name) && (includeTests || !/\.test(?:-helper)?\./.test(entry.name))
        ? [join(dir, entry.name)]
        : [],
  );
}
function imports(file: string) {
  // Validate shared implementations at the same paths used in standalone Pro.
  const entry = readFileSync(file, 'utf8');
  const shared = /^export \* from '((?:\.\.\/)+shared\/src\/[^']+)';\s*$/.exec(entry);
  let source = entry;
  if (shared) {
    const target = resolve(dirname(file), shared[1]! + '.ts');
    expect(target).toBe(resolve(root, '../../shared/src', relative(root, file)));
    source = readFileSync(target, 'utf8');
  }
  const ast = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true);
  const paths: string[] = [];
  function visit(node: ts.Node) {
    if (
      (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) &&
      node.moduleSpecifier &&
      ts.isStringLiteral(node.moduleSpecifier)
    )
      paths.push(node.moduleSpecifier.text);
    else if (
      ts.isCallExpression(node) &&
      node.expression.kind === ts.SyntaxKind.ImportKeyword &&
      node.arguments[0] &&
      ts.isStringLiteral(node.arguments[0])
    )
      paths.push(node.arguments[0].text);
    else if (
      ts.isImportTypeNode(node) &&
      ts.isLiteralTypeNode(node.argument) &&
      ts.isStringLiteral(node.argument.literal)
    )
      paths.push(node.argument.literal.text);
    else if (
      ts.isCallExpression(node) &&
      ts.isPropertyAccessExpression(node.expression) &&
      ts.isMetaProperty(node.expression.expression) &&
      node.expression.name.text === 'glob' &&
      node.arguments[0] &&
      ts.isStringLiteral(node.arguments[0]) &&
      node.arguments[0].text === '/src/pages/**/index.tsx'
    )
      paths.push(...sources(join(root, 'pages')).map((page) => '@/' + relative(root, page)));
    else if (
      ts.isCallExpression(node) &&
      ts.isPropertyAccessExpression(node.expression) &&
      ts.isIdentifier(node.expression.expression) &&
      node.expression.expression.text === 'vi' &&
      ['mock', 'doMock', 'unmock', 'doUnmock'].includes(node.expression.name.text) &&
      node.arguments[0] &&
      ts.isStringLiteral(node.arguments[0])
    )
      paths.push(node.arguments[0].text);
    ts.forEachChild(node, visit);
  }
  visit(ast);
  return paths;
}
function resolveImport(file: string, path: string) {
  if (!path.startsWith('.') && !path.startsWith('@/')) return undefined;
  const clean = path.split('?')[0]!;
  const base = clean.startsWith('@/') ? join(root, clean.slice(2)) : resolve(dirname(file), clean);
  return [
    base,
    base + '.ts',
    base + '.tsx',
    base + '.d.ts',
    join(base, 'index.ts'),
    join(base, 'index.tsx'),
    join(base, 'index.d.ts'),
  ].find((candidate) => existsSync(candidate) && statSync(candidate).isFile());
}
const files = sources(root);
const graph = new Map(
  files.map((file) => [
    file,
    imports(file).flatMap((path) => {
      const dependency = resolveImport(file, path);
      return dependency ? [dependency] : [];
    }),
  ]),
);

const layerRanks: Record<string, number> = {
  apiDefinitions: 0,
  assets: 0,
  styles: 0,
  config: 0,
  lib: 1,
  api: 2,
  i18n: 2,
  preferences: 2,
  hooks: 3,
  store: 2,
  routes: 3,
  mock: 3,
  components: 4,
  features: 5,
  applicationComponents: 6,
  pages: 7,
  layout: 7,
  integration: 8,
  routing: 9,
  app: 10,
  entry: 11,
};
function isApiDefinition(file: string) {
  return /^api\/[^/]+\/(types|constants)\.ts$/.test(file);
}

function layer(file: string) {
  const path = relative(root, file);
  if (isApiDefinition(path)) return 'apiDefinitions';
  if (/^i18n\/(bootstrap\/|locales\/resources\.ts$|types\/i18next\.d\.ts$)/.test(path))
    return 'integration';
  if (path === 'mock/index.ts') return 'integration';
  if (path.startsWith('mock/react/')) return 'integration';
  if (path === 'layout/index.ts' || path === 'layout/AppLayout.tsx') return 'integration';
  if (path.startsWith('routes/router/')) return 'routing';
  if (/^components\/layout\/(navbar|notification)\//.test(path)) return 'applicationComponents';
  if (path === 'store/index.ts' || /^store\/(bootstrap|session)\//.test(path)) return 'integration';
  return path.includes('/') ? path.split('/')[0]! : 'entry';
}

it('keeps every production dependency directed by layer without reverse-dependency exceptions', () => {
  for (const [file, dependencies] of graph) {
    const from = relative(root, file);
    for (const dependency of dependencies) {
      const to = relative(root, dependency);
      const sourceLayer = layer(file),
        targetLayer = layer(dependency);
      expect(layerRanks[sourceLayer], from).toBeDefined();
      expect(layerRanks[targetLayer], to).toBeDefined();
      if (sourceLayer !== targetLayer)
        expect(layerRanks[sourceLayer], `${from} → ${to}`).toBeGreaterThan(
          layerRanks[targetLayer]!,
        );
      if (sourceLayer === 'pages' && targetLayer === 'pages')
        expect(from.split('/')[1], `${from} → ${to}`).toBe(to.split('/')[1]);
    }
    if (/^(pages|features|components|routes|layout)\//.test(from))
      expect(imports(file), from).not.toContain('axios');
  }
});

it('has no cycles after collapsing files into product layers and individual feature owners', () => {
  function owner(file: string) {
    const path = relative(root, file);
    if (layer(file) === 'integration') return 'integration';
    return path.startsWith('features/') ? path.split('/').slice(0, 2).join('/') : layer(file);
  }
  const owners = new Map<string, Set<string>>();
  for (const [file, dependencies] of graph) {
    const from = owner(file);
    const targets = owners.get(from) ?? new Set<string>();
    for (const dependency of dependencies)
      if (owner(dependency) !== from) targets.add(owner(dependency));
    owners.set(from, targets);
  }
  const visited = new Set<string>();
  const active: string[] = [];
  function visit(owner: string) {
    expect(active.includes(owner), [...active, owner].join(' → ')).toBe(false);
    if (visited.has(owner)) return;
    active.push(owner);
    for (const dependency of owners.get(owner) ?? []) visit(dependency);
    active.pop();
    visited.add(owner);
  }
  for (const owner of owners.keys()) visit(owner);
});

it('has no production cycles, including type-only, dynamic and barrel dependencies', () => {
  const visited = new Set<string>();
  const active: string[] = [];
  function visit(file: string) {
    expect(
      active.includes(file),
      active
        .map((path) => relative(root, path))
        .concat(relative(root, file))
        .join(' → '),
    ).toBe(false);
    if (visited.has(file)) return;
    active.push(file);
    for (const dependency of graph.get(file) ?? []) visit(dependency);
    active.pop();
    visited.add(file);
  }
  for (const file of files) visit(file);
});

it('keeps feature consumers on explicit public boundaries and local code off its own barrel', () => {
  for (const file of sources(root, true)) {
    const from = relative(root, file);
    for (const path of imports(file)) {
      const dependency = resolveImport(file, path);
      if (!dependency) continue;
      const to = relative(root, dependency);
      if (!to.startsWith('features/')) continue;
      const owner = to.split('/').slice(0, 2).join('/') + '/';
      if (from.startsWith(owner)) {
        expect(path.startsWith('@/'), `${from} → ${path}`).toBe(false);
        expect(to, `${from} → ${to}`).not.toBe(owner + 'index.ts');
        continue;
      }
      expect(
        ['index.ts', 'view/index.ts', 'locales/index.ts', 'store/index.ts'].some(
          (entry) => to === owner + entry,
        ),
        `${from} → private ${to}`,
      ).toBe(true);
      expect(path.startsWith('@/'), `${from} → ${path}`).toBe(true);
    }
  }
});

it('keeps API requests and reusable definitions on explicit public entries', () => {
  for (const file of files) {
    const from = relative(root, file);
    for (const path of imports(file)) {
      const dependency = resolveImport(file, path);
      if (!dependency) continue;
      const to = relative(root, dependency);
      if (!to.startsWith('api/')) continue;
      if (isApiDefinition(to)) {
        const owner = to.split('/').slice(0, 2).join('/') + '/';
        if (!from.startsWith(owner))
          expect(path, `${from} → API definition ${to}`).toBe('@/' + to.replace(/\.ts$/, ''));
        continue;
      }
      expect(
        from.startsWith('mock/') && !from.startsWith('mock/client/'),
        `${from} → request client ${to}`,
      ).toBe(false);
      if (to === 'api/index.ts') {
        expect(from.startsWith('api/'), `${from} → API root barrel`).toBe(true);
        continue;
      }
      const owner = to.split('/').slice(0, 2).join('/') + '/';
      if (from.startsWith(owner) || from === 'api/index.ts') continue;
      expect(to, `${from} → private ${to}`).toBe(owner + 'index.ts');
      expect(path, `${from} → ${path}`).toBe('@/' + owner.slice(0, -1));
    }
  }
});

it('resolves every local production import, including lazy and type-only dependencies', () => {
  for (const file of files)
    for (const path of imports(file))
      if (path.startsWith('.') || path.startsWith('@/'))
        expect(resolveImport(file, path), `${relative(root, file)} → ${path}`).toBeDefined();
});

it('keeps module roots limited to entry files and the application component', () => {
  const expectEntry = (directory: string, typescriptOnly = false, allowedFiles = ['index.ts']) => {
    for (const entry of readdirSync(directory, { withFileTypes: true }))
      if (entry.isFile() && (!typescriptOnly || /\.tsx?$/.test(entry.name)))
        expect(allowedFiles, relative(root, join(directory, entry.name))).toContain(entry.name);
  };
  for (const module of [
    'api',
    'components',
    'features',
    'i18n',
    'lib',
    'mock',
    'preferences',
    'routes',
    'store',
  ])
    expectEntry(join(root, module), true);
  expectEntry(join(root, 'app'), true, ['index.ts', 'App.tsx']);
  for (const feature of readdirSync(join(root, 'features')))
    expectEntry(join(root, 'features', feature));
  for (const owner of storeOwners) expectEntry(join(root, owner));
});

it('keeps locale runtime and preferences independent of application assembly and feature implementations', () => {
  for (const entry of ['i18n/index.ts', 'preferences/index.ts']) {
    const visited = new Set<string>();
    function visit(file: string) {
      if (visited.has(file)) return;
      visited.add(file);
      const path = relative(root, file);
      expect(
        [
          'app',
          'integration',
          'routing',
          'applicationComponents',
          'features',
          'pages',
          'layout',
        ].includes(layer(file)),
        `${entry} → ${path}`,
      ).toBe(false);
      for (const dependency of graph.get(file) ?? []) visit(dependency);
    }
    visit(join(root, entry));
  }
});

it('keeps route, layout, locale, preferences and HTTP consumers on explicit public entries', () => {
  const boundaries = ['app', 'routes', 'layout', 'i18n', 'preferences', 'lib/http'];
  for (const file of sources(root, true)) {
    const from = relative(root, file);
    for (const path of imports(file)) {
      const dependency = resolveImport(file, path);
      if (!dependency) continue;
      const to = relative(root, dependency);
      for (const boundary of boundaries) {
        if ((boundary === 'app' || boundary === 'layout') && !graph.has(file)) continue;
        if (!to.startsWith(boundary + '/') || from.startsWith(boundary + '/')) continue;
        if (boundary === 'routes' && to === 'routes/router/index.ts') {
          expect(
            from === 'app/bootstrap/initialize.ts' || !graph.has(file),
            `${from} → router creation`,
          ).toBe(true);
          continue;
        }
        if (
          boundary === 'i18n' &&
          (to === 'i18n/bootstrap/index.ts' || to === 'i18n/react/index.ts')
        ) {
          expect(
            from.startsWith('app/') || from.startsWith('test/'),
            `${from} → locale integration`,
          ).toBe(true);
          continue;
        }
        expect(to, `${from} → private ${to}`).toBe(boundary + '/index.ts');
      }
    }
  }
});

it('keeps model, domain and base modules independent of presentation, including transitive imports', () => {
  for (const file of files) {
    const from = relative(root, file);
    if (!/(^|\/)(domain|model|base)(\/|\.)/.test(from)) continue;
    const visited = new Set<string>();
    function visit(dependency: string) {
      if (visited.has(dependency)) return;
      visited.add(dependency);
      const to = relative(root, dependency);
      expect(
        /(^|\/)(pages|layout|components|presentation|view)\/|(?:Page|Presentation)\.tsx$|\/presentation\.tsx?$/.test(
          to,
        ),
        `${from} → ${to}`,
      ).toBe(false);
      for (const next of graph.get(dependency) ?? []) visit(next);
    }
    for (const dependency of graph.get(file) ?? []) visit(dependency);
  }
});

it('uses index files as public entries without initialization side effects', () => {
  for (const file of files.filter((file) => {
    const from = relative(root, file);
    return (
      /^(app|api|features|components|layout|lib|routes|i18n|preferences|store)\//.test(from) &&
      file.endsWith('/index.ts')
    );
  })) {
    const from = relative(root, file);
    const ast = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true);
    expect(
      ast.statements.every(
        (statement) =>
          ts.isExportDeclaration(statement) ||
          ts.isExportAssignment(statement) ||
          (ts.isImportDeclaration(statement) && statement.importClause !== undefined) ||
          (ts.canHaveModifiers(statement) &&
            ts
              .getModifiers(statement)
              ?.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword)),
      ),
      from,
    ).toBe(true);
  }
});

it('centralizes browser storage access and application route literals', () => {
  for (const file of files) {
    const from = relative(root, file);
    const ast = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true);
    function visit(node: ts.Node) {
      if (from !== 'lib/storage/browser/browser-storage.ts' && ts.isIdentifier(node))
        expect(['localStorage', 'sessionStorage'].includes(node.text), from).toBe(false);
      if (
        /^(features|pages|components|layout)\//.test(from) &&
        (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node))
      )
        expect(
          /^\/(dashboard|visualization|work|result|exception|login|profile)(\/|$|\?)/.test(
            node.text,
          ),
          from,
        ).toBe(false);
      ts.forEachChild(node, visit);
    }
    visit(ast);
  }
});

const storeOwners = [
  'store/resources',
  'preferences/store',
  ...readdirSync(join(root, 'features'))
    .filter((feature) => existsSync(join(root, 'features', feature, 'store')))
    .map((feature) => `features/${feature}/store`),
];

it('keeps stores with their owning modules and application store assembly separate', () => {
  for (const entry of readdirSync(join(root, 'store'), { withFileTypes: true }))
    if (entry.isDirectory())
      expect(['bootstrap', 'session', 'resources'], `store/${entry.name}`).toContain(entry.name);
  for (const file of sources(root, true)) {
    const from = relative(root, file);
    const sourceOwner = storeOwners.find((owner) => from.startsWith(owner + '/'));
    for (const path of imports(file)) {
      if (path === 'zustand' || path.startsWith('zustand/'))
        expect(sourceOwner, `${from} → ${path}`).toBeDefined();
      const dependency = resolveImport(file, path);
      if (!dependency) continue;
      const to = relative(root, dependency);
      if (sourceOwner && graph.has(file))
        expect(layer(dependency), `${from} → API command ${to}`).not.toBe('api');
      const targetOwner = storeOwners.find((owner) => to.startsWith(owner + '/'));
      if (targetOwner) {
        if (sourceOwner === targetOwner)
          expect(to, `${from} → own store barrel`).not.toBe(targetOwner + '/index.ts');
        else expect(to, `${from} → private ${to}`).toBe(targetOwner + '/index.ts');
      } else if (to.startsWith('store/') && !from.startsWith('store/')) {
        if (to === 'store/bootstrap/index.ts')
          expect(
            from.startsWith('app/') || from.startsWith('test/'),
            `${from} → store startup`,
          ).toBe(true);
        else expect(to, `${from} → private application store ${to}`).toBe('store/index.ts');
      }
    }
  }
});

it('keeps Mock integration confined to application startup and route assembly', () => {
  for (const file of files) {
    const from = relative(root, file);

    if (
      from !== 'main.tsx' &&
      !/^(app|routes|layout|components|features|preferences|lib|store|api)\//.test(from)
    )
      continue;

    for (const dependency of graph.get(file) ?? []) {
      const to = relative(root, dependency);

      if (!to.startsWith('mock/')) continue;

      expect(['app/bootstrap/initialize.ts', 'routes/router/router.tsx'], from).toContain(from);
      expect(
        from === 'app/bootstrap/initialize.ts'
          ? ['mock/index.ts']
          : ['mock/index.ts', 'mock/react/index.ts'],
        `${from} → private ${to}`,
      ).toContain(to);
    }
  }
});

it('keeps reusable layout components free of business providers and API clients', () => {
  const visited = new Set<string>();

  function visit(file: string) {
    if (visited.has(file)) return;
    visited.add(file);
    const path = relative(root, file);

    expect(/^(features|app|mock)\//.test(path), path).toBe(false);
    expect(path.startsWith('api/') && !isApiDefinition(path), path).toBe(false);

    for (const dependency of graph.get(file) ?? []) visit(dependency);
  }

  for (const component of ['navbar', 'sidebar', 'footer', 'settings'])
    visit(join(root, 'components/layout', component, 'index.ts'));
});
