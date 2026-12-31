import assert from 'node:assert/strict';
import { accessibility } from './accessibility.mjs';
import { translations } from './guides.mjs';
import { origin } from './sources.mjs';

export const inline = (value) => '`' + String(value).replaceAll('`', '``') + '`';
export const code = (language, source) => '```' + language + '\n' + source.trim() + '\n```';

function text(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function cell(value) {
  return value.replace(/\r?\n/g, ' ').replaceAll('|', '\\|');
}

export function message(tree, key) {
  const value = key.split('.').reduce((node, part) => node?.[part], tree);
  assert(typeof value === 'string' && value.trim(), 'Missing documentation text: ' + key);
  return value;
}

function typeSection(entry, locale) {
  const labels = locale.text.docs.apiReference;
  const columns = labels.columns;
  function description(field) {
    if (!field.description) return '';
    if (locale.id === 'en-US') return text(field.description);
    const [scope, key] = field.descriptionTranslationKey.split('.api.');
    const [group, slug] = scope.split('.');
    const translated = locale[group][slug].api[key];
    assert(translated, 'Missing API translation ' + field.descriptionTranslationKey);
    return text(translated);
  }
  const lines = ['### ' + entry.name, description(entry), code('ts', entry.signature)];
  if (entry.properties.length) {
    const rows = [
      [columns.property, columns.type, columns.default, columns.description],
      ['---', '---', '---', '---'],
      ...entry.properties.map((prop) => [
        inline(prop.name) + (prop.required ? ' **' + labels.required + '**' : ''),
        inline(prop.type),
        prop.defaultValue ? inline(prop.defaultValue) : '—',
        description(prop),
      ]),
    ];
    lines.push(rows.map((row) => '| ' + row.map(cell).join(' | ') + ' |').join('\n'));
  }
  return lines.filter(Boolean).join('\n\n');
}

function importsFor(doc) {
  if (doc.group === 'components' && doc.slug === 'toast') {
    return ["import { Toast, Toaster, createToastManager } from '@virgo-design/ui';"];
  }
  return (
    doc.metadata?.map((m) => m.import) ?? [
      `import { ${doc.names.join(', ')} } from '${doc.api.packageName}';`,
    ]
  );
}

export function referencePage(doc, pkg, locale) {
  const { slug, group, names, api, examples } = doc;
  const { text: strings } = locale;
  assert.equal(api.packageName, pkg.name);
  assert(examples.length, 'Missing example ' + doc.path);
  const primitive = group === 'primitives' ? strings.primitives.docs[slug] : null;
  const title = names.join(' / ');
  const description = primitive?.description ?? strings.components.catalogue.metadata[slug];
  const blocks = [
    '# ' + title,
    inline(pkg.name + '@' + pkg.version),
    text(description),
    code('tsx', importsFor(doc).join('\n')),
  ];
  if (primitive) {
    blocks.push(doc.details.publicApi.map(inline).join(', '));
    const notes = new Set(
      [...doc.details.behaviors, ...doc.details.accessibility].map((key) => message(strings, key)),
    );
    blocks.push(Array.from(notes, (value) => '- ' + text(value)).join('\n'));
  } else {
    const guidance =
      locale.id === 'en-US'
        ? doc.metadata.flatMap((m) => m.accessibility)
        : doc.accessibility.length
          ? doc.accessibility.map((key) => message(strings, key))
          : [accessibility[locale.id][slug]];
    assert(
      guidance.length && guidance.every(Boolean),
      'Missing accessibility notes for ' + locale.id + '/' + slug,
    );
    blocks.push(
      '## ' + (translations[locale.id]?.accessibility ?? 'Accessibility'),
      guidance.map((item) => '- ' + text(item)).join('\n'),
    );
  }
  blocks.push(
    '## API',
    strings.docs.apiReference.defaultDescription.replace('{{packageName}}', inline(pkg.name)),
  );
  for (const entry of api.declarations) blocks.push(typeSection(entry, locale));
  for (const e of examples) {
    const label = e.titleKey ? message(strings, e.titleKey) : e.title;
    const caption = e.descriptionKey ? message(strings, e.descriptionKey) : e.description;
    blocks.push('## ' + text(label), caption && text(caption), code('tsx', e.source));
    if (e.scss) blocks.push(inline('Example.module.scss'), code('scss', e.scss));
  }
  return {
    path: doc.path,
    title,
    description,
    markdown: blocks.filter(Boolean).join('\n\n') + '\n',
  };
}

// Keep each installed package self-contained. Code lives once in the linked Markdown.
export function indexEntry(doc, page) {
  return {
    name: page.title,
    exports:
      doc.group === 'components' && doc.slug === 'toast'
        ? [...doc.names, 'Toaster', 'createToastManager', 'ToastManager']
        : doc.names,
    description: page.description,
    markdown: doc.slug + '.md',
    url: origin + doc.path,
    examples: doc.examples.map((example) => example.id),
    imports: importsFor(doc),
    parts:
      doc.details?.publicApi ?? doc.metadata.flatMap((m) => m.anatomy.map((item) => item.name)),
    capabilities: doc.metadata?.map((m) => ({ name: m.name, ...m.capabilities })),
    declarations: doc.api.declarations.map(({ name, kind, signature, properties }) => ({
      name,
      kind,
      signature,
      properties: properties.map(({ name, type, required, defaultValue, source }) => ({
        name,
        type,
        required,
        defaultValue: defaultValue || undefined,
        source,
      })),
    })),
  };
}
