// @vitest-environment node
import { fileURLToPath } from 'node:url';

import { JSDOM } from 'jsdom';
import { build } from 'vite';
import { expect, it } from 'vitest';

it('keeps the Vite Pro shell full width when route styles load after Tailwind', async () => {
  const root = fileURLToPath(new URL('../apps/pro/vite-react-tailwind/', import.meta.url));
  const result = await build({
    root,
    logLevel: 'silent',
    build: {
      write: false,
      rolldownOptions: { input: `${root}src/styles/tailwind.css` },
    },
  });
  const css = result.output.find((asset) => asset.fileName.endsWith('.css'));
  expect(css).toBeDefined();

  // The settings Drawer wraps the app. Lazy Dialog and Layout defaults arrive last.
  const { window } = new JSDOM(`
    <style>${css.source}</style>
    <style>
      .dialog { display: inline-flex; }
      .region { position: relative; }
    </style>
    <div id="root">
      <div class="dialog block"><header class="region absolute"></header></div>
    </div>
  `);
  try {
    const style = (selector) => window.getComputedStyle(window.document.querySelector(selector));
    expect(style('.dialog').display).toBe('block');
    expect(style('header').position).toBe('absolute');
  } finally {
    window.close();
  }
});
