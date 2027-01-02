import assert from 'node:assert/strict';

import { skillCommand, skillRepository } from '../../apps/website/src/pages/home/model.ts';
import { routeUrl } from '../../apps/website/src/shared/routes/documentation.ts';
import { ROUTE_PATHS } from '../../apps/website/src/shared/routes/route-config.ts';
import { packageGuide } from './guides.mjs';
import { code, inline, message, referencePage } from './reference.mjs';
import { origin } from './sources.mjs';

function tokenTable(tokens, strings) {
  const rows = tokens.map((token) => [
    inline(token.name),
    inline(token.fallback.light),
    inline(token.fallback.dark),
  ]);
  return [
    [strings.app.navigation.tokens, strings.home.themes.light, strings.home.themes.dark],
    ['---', '---', '---'],
    ...rows,
  ]
    .map((row) => '| ' + row.join(' | ') + ' |')
    .join('\n');
}

function tokenGroup(path, token) {
  const name = token.name.slice(5);
  if (path.endsWith('/shape-depth'))
    return /^(border-width|border-style|radius|elevation)-/.test(name);
  if (path.endsWith('/motion')) return /^(duration|easing|motion)-/.test(name);
  if (path.endsWith('/semantic/typography')) return name.startsWith('typography-');
  if (path.endsWith('/semantic/colors'))
    return (
      token.layer === 'semantic' && /^(text|surface|border|icon|brand|status|fill|data)-/.test(name)
    );
  if (token.layer !== 'foundation') return false;
  if (path.endsWith('/typography')) return /^(font|line|letter)-/.test(name);
  if (path.endsWith('/layout')) return /^(spacing|sizing)-/.test(name);
  return false;
}

export async function collectSources(sources) {
  const { load } = sources;
  const { tokenNavigationGroups } = await load('pages/tokens/token-navigation.ts');
  const { iconManifest } = await load('features/icons/catalogue.ts');
  const { iconAnimationIdeaKey } = await load('features/icons/search.ts');
  const { iconTags } = await load('features/icons/search-keywords.ts');
  const { localeOptions } = await load('i18n/locale.ts');
  const { tokenCatalog } = await import('../../packages/tokens/dist/catalog.js');
  const { themePresets } = await load('@virgo-design/themes');
  const docs = [...(await sources.components()), ...(await sources.primitives())];
  const { standaloneExampleIds } = await load('examples/components/standalone-example-registry.ts');
  const examples = docs
    .filter((doc) => doc.group === 'components')
    .flatMap((doc) => doc.examples.map((e) => e.id));
  assert.deepEqual(
    examples.sort(),
    [...standaloneExampleIds].sort(),
    'Standalone example routes drifted',
  );
  return {
    docs,
    examples,
    icons: iconManifest,
    iconTags,
    iconAnimationIdeaKey,
    localeOptions,
    tokenCatalog,
    themePresets,
    tokenPages: tokenNavigationGroups.flatMap((group) => group.items),
  };
}

export function pages(data, packages, locale) {
  const { id, text: t } = locale;
  const result = [];
  const list = (items) =>
    items
      .map((item) => `- [${item.title}](${origin}${routeUrl(item.path, id)}) — ${item.description}`)
      .join('\n');
  function add(path, title, description, sections) {
    const markdown = ['# ' + title, description, ...sections].filter(Boolean).join('\n\n') + '\n';
    const page = { path, title, description, markdown };
    result.push(page);
    return page;
  }
  const guides = [];
  for (const [slug, copy] of Object.entries({
    components: t.components.catalogue,
    primitives: t.primitives.catalogue,
    tokens: t.tokens.overview,
    themes: t.themes,
    colors: t.foundations.colors,
    fonts: t.fonts,
    icons: t.icons,
    charts: t.charts,
  })) {
    const pkg = packages[slug === 'components' ? 'ui' : slug];
    const sections = [inline(pkg.name + '@' + pkg.version)];
    sections.push(packageGuide(pkg, id));
    if (slug === 'components' || slug === 'primitives') {
      const entries = data.docs
        .filter((doc) => doc.group === slug)
        .map((doc) => {
          const page = referencePage(doc, pkg, locale);
          page.section = copy.title;
          return page;
        });
      result.push(...entries);
      sections.push(list(entries));
    }
    if (slug === 'tokens') {
      const entries = data.tokenPages.map((item) =>
        add(item.path, message(t, item.label), message(t, item.description), [
          tokenTable(
            data.tokenCatalog.filter((token) => tokenGroup(item.path, token)),
            t,
          ),
        ]),
      );
      sections.push(list(entries), tokenTable(data.tokenCatalog, t));
    }
    if (slug === 'themes') {
      sections.push(
        data.themePresets.map((preset) => '- ' + preset.name + ' ' + inline(preset.id)).join('\n'),
      );
    }
    if (slug === 'icons') {
      const studio = add('/icons/studio', t.icons.studio, t.icons.studioDescription, [
        code('sh', 'pnpm add @virgo-design/icons'),
      ]);
      const items = data.icons.map((icon) => {
        const from =
          icon.category === 'languages'
            ? '@virgo-design/icons/languages'
            : icon.id === 'virgo-design-color'
              ? '@virgo-design/icons/brands'
              : '@virgo-design/icons';
        const name = icon.componentName;
        const category = message(t, 'icons.categoryNames.' + icon.category);
        const variant = message(t, 'icons.variantNames.' + icon.variant);
        const description =
          id === 'en-US'
            ? icon.description
            : [data.iconTags(icon, id)[0], category, variant, t.icons.codeExample].join(' · ');
        return add('/icons/' + icon.id, name, description, [
          inline(pkg.name + '@' + pkg.version),
          [
            [t.icons.family, icon.family],
            [t.icons.category, category],
            [t.icons.variant, variant],
            [t.icons.aliases, icon.aliases.join(', ')],
            [t.icons.tags, data.iconTags(icon, id).join(', ')],
          ]
            .filter(([, value]) => value)
            .map(([label, value]) => '- **' + label + '** ' + value)
            .join('\n'),
          icon.animated && message(t, data.iconAnimationIdeaKey(icon.id)),
          code(
            'tsx',
            `import { ${name} } from '${from}';\n\nexport function Example() {\n  return <${name} size={24} />;\n}`,
          ),
        ]);
      });
      sections.push(list([studio, ...items]));
    }
    guides.push(add('/' + slug, copy.title, copy.description, sections));
  }
  const skill = t.home.skill;
  guides.push(
    add(ROUTE_PATHS.skill, skill.title, skill.description, [
      '## ' + skill.install,
      skill.instructions,
      code('sh', skillCommand),
      '## ' + skill.try,
      '> ' + skill.prompt,
      skill.details,
      `[${skill.source}](${skillRepository}) · [SKILL.md](${origin}${ROUTE_PATHS.skill}/SKILL.md) · [llms.txt](${origin}/llms.txt)`,
    ]),
  );
  const templates = t.home.templates;
  const example = packages.ui.guide.match(/```tsx\n[\s\S]*?```/)?.[0];
  assert(example, 'Missing UI setup example');
  add('/', t.home.seo.title, t.home.seo.description, [
    '## ' + t.home.hero.start,
    code('sh', 'pnpm create @virgo-design'),
    ['minimal', 'starter', 'pro']
      .map((key) => '- **' + templates[key].name + '** — ' + templates[key].description)
      .join('\n'),
    code('sh', 'pnpm add @virgo-design/ui'),
    example,
    list(guides),
    `[${t.home.hero.pro}](https://pro.design.virgogalaxy.com/)`,
  ]);
  return result;
}
