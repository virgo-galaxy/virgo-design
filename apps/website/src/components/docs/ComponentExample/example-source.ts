export function hasMeaningfulScss(source: string) {
  return (
    source
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/^\s*\/\/.*$/gm, '')
      .trim().length > 0
  );
}

export function canonicalizeReactExampleSource(source: string, includeScss: boolean) {
  const canonicalSource = source.replace(
    /(import\s+styles\s+from\s+['"])(\.\/)[^'"]+\.module\.scss(['"];?)/g,
    '$1$2Example.module.scss$3',
  );

  if (includeScss) return canonicalSource;

  return canonicalSource
    .replace(/^\s*import\s+['"]\.\/[^'"]+\.module\.scss['"];?\s*\r?\n/gm, '')
    .replace(/^\s*\r?\n/, '');
}
