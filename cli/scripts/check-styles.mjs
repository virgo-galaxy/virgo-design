import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';

async function initialStyles(root, vite) {
  // Next can preload the CSS of otherwise independent async chunks when
  // an RSC imports their parent module. Inspect the login HTML, not just dist sizes.
  const html = await readFile(
    path.join(root, vite ? 'index.html' : 'server/app/login.html'),
    'utf8',
  );
  const sheets = [...html.matchAll(/<link\b[^>]*>/g)]
    .map(([tag]) => tag.match(/\bhref="([^"]+\.css)"/)?.[1])
    .filter(Boolean);
  assert(sheets.length, 'Expected styles in the initial HTML');
  return sheets.map((url) => url.replace(/^\/(?:_next\/)?/, ''));
}

export async function checkTemplateStyles({ tier, framework }, directory) {
  const vite = framework === 'vite';
  const root = path.join(directory, vite ? 'dist' : '.next');
  const files =
    tier === 'pro'
      ? await initialStyles(root, vite)
      : (await readdir(path.join(root, vite ? 'assets' : 'static'), { recursive: true }))
          .filter((file) => file.endsWith('.css'))
          .map((file) => path.join(vite ? 'assets' : 'static', file));
  const css = (
    await Promise.all(files.map((file) => readFile(path.join(root, file), 'utf8')))
  ).join('');
  assert.equal(css.match(/--vd-red-1:/g)?.length, 1, 'Expected one shared token source');
  assert.match(css, /\[data-virgo-theme=["']?virgo["']?\]\s*\{\s*--vd-/);
  assert.doesNotMatch(
    css,
    /\[data-virgo-theme=["']?(?:soft|retro|glass|contrast|minimal)["']?\]\s*\{\s*--vd-/,
  );
  if (tier === 'minimal') {
    assert.match(css, /--button-background:/);
    assert.doesNotMatch(css, /--table-cell-padding-inline:|--select-background:|--dialog-width:/);
  }
}
