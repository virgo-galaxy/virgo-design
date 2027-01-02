import { readFile } from 'node:fs/promises';

import { render } from '@testing-library/react';
import { createRef } from 'react';
import { expect, it } from 'vitest';

import {
  languageIconComponents,
  languageIconManifest,
  languageIconSvgSources,
  languageIconUrls,
  TypeScriptIcon,
} from './languages';
import { iconManifest, validateIconMetadata } from './metadata';

it('preserves each language asset across file, SVG, URL and React exports', async () => {
  const combined = [...iconManifest, ...languageIconManifest];
  validateIconMetadata(
    combined,
    combined.map((icon) => icon.id),
  );
  expect(languageIconManifest).toHaveLength(45);
  for (const { id, componentName } of languageIconManifest) {
    const source = await readFile('packages/icons/artwork/languages/' + id + '.svg', 'utf8');
    expect(languageIconSvgSources[id]).toBe(source);
    expect(languageIconUrls[id]).toBe('data:image/svg+xml,' + encodeURIComponent(source));
    const Icon = languageIconComponents[id];
    expect(Icon.displayName).toBe(componentName);
    const { container, unmount } = render(<Icon />);
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
    expect(container.querySelector('image')).toHaveAttribute('href', languageIconUrls[id]);
    unmount();
  }
});

it('supports sizing, labels and forwarded refs for named language imports', () => {
  const ref = createRef<SVGSVGElement>();
  render(<TypeScriptIcon role="img" aria-label="TypeScript" size={16} ref={ref} />);
  expect(ref.current).not.toHaveAttribute('aria-hidden');
  expect(ref.current).toHaveAttribute('width', '16');
  expect(ref.current).toHaveAttribute('height', '16');
});
