import assert from 'node:assert/strict';
import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { Marked } from 'marked';

import {
  markdownPath,
  routeUrl,
  structuredData,
} from '../../apps/website/src/shared/routes/documentation.ts';
import { packageGuide, translations } from './guides.mjs';
import { collectSources, pages } from './pages.mjs';
import { origin, publicPackages, root, website, withSources } from './sources.mjs';

const dist = path.join(website, 'dist');
const template = await readFile(path.join(dist, 'index.html'), 'utf8');
const manifest = JSON.parse(await readFile(path.join(dist, '.vite/manifest.json'), 'utf8'));

// Fetch the landing page in parallel with the entry, without loading demos on docs routes.
const homeAssets = new Set();
function preloadHome(key) {
  const chunk = manifest[key];
  assert(chunk, 'Missing homepage chunk: ' + key);
  if (homeAssets.has(chunk.file)) return;
  homeAssets.add(chunk.file);
  for (const file of chunk.css ?? []) homeAssets.add(file);
  for (const dependency of chunk.imports ?? []) preloadHome(dependency);
}
preloadHome('src/pages/home/HomePage.tsx');
const homeLinks = [...homeAssets]
  .filter((file) => !template.includes(`href="/${file}"`))
  .map((file) => {
    const hint = file.endsWith('.css') ? 'rel="preload" as="style"' : 'rel="modulepreload"';
    return `<link ${hint} crossorigin href="/${file}">`;
  })
  .join('\n');
assert(
  template.includes('<div id="root"></div>'),
  'Run the Vite build before generating static documentation',
);
const packages = await publicPackages();
const info = Object.values(packages).map(({ name, version }) => ({ name, version }));

// Mirror the same installable files as GitHub, including relative reference links.
const skillDir = 'skills/virgo-design';
for (const file of ['SKILL.md', 'agents/openai.yaml', 'references', 'scripts']) {
  await cp(path.join(root, skillDir, file), path.join(dist, skillDir, file), { recursive: true });
}

async function emit(route, data) {
  const file = path.resolve(dist, '.' + route);
  assert(file.startsWith(dist + path.sep));
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, data);
}

const escape = (value) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
const json = (value) => JSON.stringify(value).replaceAll('<', '\\u003c');
const parser = new Marked({ renderer: { html: ({ text }) => escape(text) } });

// Run before parsing any fallback text. With scripts disabled the document stays readable.
// A missing entry or a stalled startup must never leave a permanent loading screen.
function startWebsite(document) {
  const pending = document.currentScript.parentElement;
  pending.hidden = false;
  const reveal = () => {
    pending.hidden = true;
  };
  document.querySelector('script[type="module"][src]').addEventListener('error', reveal);
  setTimeout(reveal, 12000);
}

function render(page, locale, options, meta, loadingLabel) {
  const { path: route, markdown } = page;
  const alternates = options.map(
    ({ value }) =>
      `<link rel="alternate" hreflang="${value}" href="${origin}${routeUrl(route, value)}">`,
  );
  const languages = options.map(({ value, label }) =>
    value === locale
      ? `<span aria-current="page">${label}</span>`
      : `<a lang="${value}" hreflang="${value}" href="${routeUrl(route, value)}">${label}</a>`,
  );
  const { title, description } = meta;
  assert(title && description, 'Missing documentation metadata: ' + route);
  const url = origin + routeUrl(route, locale);
  const schema = structuredData(route, locale, meta);
  const tags = `<title>${escape(title)}</title>
<meta name="description" content="${escape(description)}">
<link rel="canonical" href="${url}">
${alternates.join('\n')}
<link rel="alternate" hreflang="x-default" href="${origin}${route}">
<link rel="alternate" type="text/markdown" href="${origin}${markdownPath(route, locale)}">
<meta property="og:type" content="${route === '/' ? 'website' : 'article'}">
<meta property="og:title" content="${escape(title)}">
<meta property="og:description" content="${escape(description)}">
<meta property="og:url" content="${url}">
<script type="application/ld+json">${json(schema)}</script>`;
  const body = `<div id="root">
<div hidden data-website-loading="${route === '/' ? 'home' : 'page'}" role="status" aria-label="${escape(loadingLabel)}"><script>(${startWebsite})(document);</script></div>
<main class="static-doc">
<nav><a href="${routeUrl('/', locale)}">Virgo Design</a> ${languages.join(' ')}</nav>
${parser.parse(markdown)}
</main></div>`;
  // The regular React root replaces the readable document when the application is ready.
  return template
    .replace('</head>', () => (route === '/' ? homeLinks + '\n</head>' : '</head>'))
    .replace('<html lang="en-US">', `<html lang="${locale}">`)
    .replace(/<title>[^<]*<\/title>\s*<meta\s+name="description"[^>]*>/, () => tags)
    .replace('<div id="root"></div>', () => body);
}

async function writeIndex(all, locale) {
  const cli = packages.create;
  const docs = [
    ...all,
    {
      title: 'Virgo Create',
      description: translations[locale]?.create ?? cli.description,
      path: '/create',
      markdown: `# Virgo Create\n\n${cli.name}@${cli.version}\n\n${packageGuide(cli, locale)}\n`,
    },
  ];
  await emit(markdownPath('/create', locale), docs.at(-1).markdown);
  const index = docs.map(({ title, description, path: route, section }) => ({
    title,
    description,
    section,
    markdown: origin + markdownPath(route, locale),
    url:
      route === '/create'
        ? 'https://www.npmjs.com/package/@virgo-design/create'
        : origin + routeUrl(route, locale),
  }));
  const prefix = locale === 'en-US' ? '' : '/' + locale;
  await emit(
    '/docs' + prefix + '/index.json',
    json({ schemaVersion: 1, packages: info, pages: index }),
  );
  if (locale !== 'en-US') return;
  const intro = [
    '# Virgo Design',
    '> React design system with styled components, headless primitives, design tokens, themes, icons, fonts, charts, colors and a project generator.',
    'Check installed package versions and TypeScript declarations before writing code. Each package is versioned independently. Current UI named imports include component CSS and shared tokens. Load only the theme presets in use. Check the installed UI guide for older versions.',
    '## Packages',
    info.map(({ name, version }) => `- ${name}@${version}`).join('\n'),
  ];
  const links = (entries) =>
    entries.map((p) => `- [${p.title}](${p.markdown}): ${p.description}`).join('\n');
  const sections = new Set(index.map((p) => p.section).filter(Boolean));
  const menu = [
    ...intro,
    '## Guides',
    links(index.filter((p) => !p.section && !p.url.includes('/icons/'))),
  ];
  for (const name of sections)
    menu.push('## ' + name, links(index.filter((p) => p.section === name)));
  menu.push(
    '## Optional',
    `- [All documentation](${origin}/llms-full.txt)\n- [JSON index](${origin}/docs/index.json)`,
  );
  await emit('/llms.txt', menu.join('\n\n') + '\n');
  const full = docs.map((page, i) => index[i].markdown + '\n\n' + page.markdown);
  await emit('/llms-full.txt', [...intro, ...full].join('\n\n'));
}

await withSources(async (sources) => {
  const data = await collectSources(sources);
  // Standalone examples are interactive previews. Only their parent documents belong in search.
  for (const id of data.examples) {
    assert(/^[a-z0-9-]+$/.test(id), id);
    const shell = template.replace(
      '<title>Virgo Design</title>',
      `<title>${id} · Virgo Design</title>\n<meta name="robots" content="noindex">`,
    );
    assert(shell.includes('content="noindex"'));
    await emit('/examples/' + id + '.html', shell);
  }
  const locations = [];
  for (const { value: locale } of data.localeOptions) {
    const pack = await sources.locale(locale);
    const all = pages(data, packages, pack);
    await writeIndex(all, locale);
    const manifest = {};
    for (const page of all) {
      const route = routeUrl(page.path, locale);
      assert(/^\/[a-zA-Z0-9/-]*$/.test(route) && !Object.hasOwn(manifest, page.path), route);
      const title = [page.title, page.section, page.path === '/' ? null : 'Virgo Design']
        .filter(Boolean)
        .join(' · ');
      const meta = { title, description: page.description };
      manifest[page.path] = meta;
      await emit(markdownPath(page.path, locale), page.markdown);
      const html = render(
        page,
        locale,
        data.localeOptions,
        meta,
        pack.text.app.controls.loadingPage,
      );
      assert(
        html.includes(`<html lang="${locale}">`) &&
          html.includes('rel="canonical"') &&
          html.includes('<h1>'),
        route,
      );
      if (page.section) {
        assert(
          html.includes('<code class="language-tsx">') && html.includes('<h2>API</h2>'),
          route,
        );
        if (page.markdown.includes('| --- | --- | --- | --- |'))
          assert(html.includes('<table>'), route);
      }
      await emit(route === '/' ? '/index.html' : route + '.html', html);
      locations.push(`<url><loc>${origin}${route}</loc></url>`);
    }
    await emit('/docs/routes/' + locale + '.json', json(manifest));
    console.log(`${locale}: ${all.length} static documentation pages`);
  }
  await emit(
    '/sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${locations.join('\n')}\n</urlset>\n`,
  );
  await emit('/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
});
