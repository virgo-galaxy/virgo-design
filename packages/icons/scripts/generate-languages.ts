import { readdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

import { format } from 'prettier';

import { type IconManifestEntry, validateIconMetadata } from '../src/contract.ts';

// Source filename, public React name, display label and search terms. One mark may serve several syntaxes.
const definitions = [
  ['assembly', 'Assembly', 'Assembly', 'asm', 'nasm', 'assembler'],
  ['awk', 'Awk', 'AWK', 'gawk'],
  ['bash', 'Bash', 'Bash', 'shell', 'sh'],
  ['bat', 'Batch', 'BAT / CMD', 'cmd', 'batch', 'windows'],
  ['c', 'C', 'C', 'c language'],
  ['cpp', 'CPlusPlus', 'C++', 'c++'],
  ['csharp', 'CSharp', 'C#', 'c#', 'cs'],
  ['css', 'Css', 'CSS', 'css3', 'stylesheet'],
  ['dart', 'Dart', 'Dart', 'mobile'],
  ['diff', 'Diff', 'Diff/Patch', 'patch', 'git'],
  ['docker', 'Docker', 'Dockerfile', 'dockerfile', 'container'],
  ['dotenv', 'DotEnv', '.env', '.env', 'environment'],
  ['flutter', 'Flutter', 'Flutter', 'dart ui'],
  ['go', 'Go', 'Go', 'golang'],
  ['graphql', 'GraphQL', 'GraphQL', 'gql', 'api'],
  ['html', 'Html', 'HTML', 'html5', 'markup'],
  ['ini', 'Ini', 'INI', 'settings', 'configuration'],
  ['java', 'Java', 'Java', 'jvm'],
  ['javascript', 'JavaScript', 'JavaScript', 'js', 'jsx'],
  ['json', 'Json', 'JSON', 'jsonc', 'data'],
  ['kotlin', 'Kotlin', 'Kotlin', 'kt', 'jvm'],
  ['less', 'Less', 'Less', 'stylesheet'],
  ['lua', 'Lua', 'Lua', 'scripting'],
  ['makefile', 'Makefile', 'Makefile', 'make', 'build'],
  ['markdown', 'Markdown', 'Markdown', 'md', 'markup'],
  ['perl', 'Perl', 'Perl', 'pl'],
  ['php', 'Php', 'PHP', 'web'],
  ['powershell', 'PowerShell', 'PowerShell', 'pwsh', 'ps1'],
  ['protobuf', 'Protobuf', 'Protobuf', 'protocol buffers', 'proto'],
  ['python', 'Python', 'Python', 'py'],
  ['r', 'R', 'R', 'r language', 'statistics'],
  ['ruby', 'Ruby', 'Ruby', 'rb'],
  ['rust', 'Rust', 'Rust', 'rs'],
  ['scala', 'Scala', 'Scala', 'jvm'],
  ['scss', 'Scss', 'SCSS', 'sass', 'stylesheet'],
  ['sql', 'Sql', 'SQL', 'database', 'query'],
  ['svelte', 'Svelte', 'Svelte', 'web'],
  ['svg', 'Svg', 'SVG', 'vector', 'graphics'],
  ['swift', 'Swift', 'Swift', 'ios'],
  ['toml', 'Toml', 'TOML', 'configuration'],
  ['typescript', 'TypeScript', 'TypeScript', 'ts', 'tsx'],
  ['vue', 'Vue', 'Vue', 'vuejs', 'vue.js'],
  ['xml', 'Xml', 'XML', 'markup'],
  ['yaml', 'Yaml', 'YAML', 'yml', 'configuration'],
  ['zig', 'Zig', 'Zig', 'systems'],
] as const;

// Hint for dark themes. The original file is never recolored.
const lightBackdrop = new Set([
  'assembly',
  'awk',
  'bash',
  'diff',
  'java',
  'less',
  'lua',
  'markdown',
  'rust',
  'toml',
  'xml',
  'yaml',
]);

const root = fileURLToPath(new URL('..', import.meta.url));
const directory = resolve(root, 'artwork/languages');
const ids = (await readdir(directory))
  .filter((file) => file.endsWith('.svg'))
  .map((file) => file.slice(0, -4));
const manifest = definitions.map(
  ([id, name, label, ...tags]) =>
    ({
      id,
      family: id,
      variant: 'color',
      category: 'languages',
      tags: [id, ...tags],
      aliases: [],
      status: 'stable',
      description: `Original ${label} icon for code blocks and file selectors.`,
      animated: false,
      componentName: name + 'Icon',
      label,
    }) as const satisfies IconManifestEntry & { label: string },
);
validateIconMetadata(manifest, ids);
const marks = await Promise.all(
  manifest.map(async ({ id, componentName }) => {
    const source = await readFile(resolve(directory, id + '.svg'), 'utf8');
    if (
      !/<svg\b[^>]*viewBox=/.test(source) ||
      /<(?:script|foreignObject)\b|\son\w+\s*=|href=["'](?!#)/i.test(source)
    )
      throw new Error('Invalid language artwork: ' + id);
    return { id, componentName, source };
  }),
);

// Each named export references only its own source. Keep the catalogues opt-in.
const output = await format(
  `/* Generated from artwork/languages by scripts/generate-languages.ts. Do not edit. */
import type { IconManifestEntry } from './contract.js';
import { createLanguageIcon } from './language-icon.js';
${marks
  .map(
    ({ id, componentName: name, source }) => `
const ${name}Svg = ${JSON.stringify(source)};
const ${name}Url = /* @__PURE__ */ encodeSvg(${name}Svg);
export const ${name} = /* @__PURE__ */ createLanguageIcon('${name}', ${name}Url, ${lightBackdrop.has(id)});`,
  )
  .join('\n')}
function encodeSvg(source:string) { return 'data:image/svg+xml,'+encodeURIComponent(source); }
export const languageIconManifest = ${JSON.stringify(manifest)} as const satisfies readonly (IconManifestEntry & {label: string})[];
export type LanguageIconId = (typeof languageIconManifest)[number]['id'];
${[
  ['Components', ''],
  ['SvgSources', 'Svg'],
  ['Urls', 'Url'],
]
  .map(
    ([key, suffix]) =>
      `export const languageIcon${key} = {${marks.map(({ id, componentName }) => `'${id}':${componentName}${suffix}`).join(',')}} as const;`,
  )
  .join('\n')}
`,
  { parser: 'typescript', singleQuote: true, printWidth: 100, trailingComma: 'all' },
);
const file = resolve(root, 'src/languages.ts');
if (process.argv.includes('--check')) {
  if ((await readFile(file, 'utf8')) !== output)
    throw new Error('Language icons are stale; run pnpm gen:icons.');
} else {
  await writeFile(file, output);
}
