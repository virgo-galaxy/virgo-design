import type { ThemeId } from './registry';

// Static specifiers let bundlers put each preset in its own async chunk.
// Each stylesheet is scoped, so finishing an older request cannot switch the theme.
const presets = {
  virgo: () => import('./themes/virgo.scss'),
  minimal: () => import('./themes/minimal.scss'),
  soft: () => import('./themes/soft.scss'),
  glass: () => import('./themes/glass.scss'),
  retro: () => import('./themes/retro.scss'),
  contrast: () => import('./themes/contrast.scss'),
} satisfies Record<ThemeId, () => Promise<unknown>>;

/** Preload an official preset in the browser. Custom themes own their styles. */
export async function loadThemeStyles(id: string): Promise<void> {
  if (typeof document === 'undefined' || !Object.hasOwn(presets, id)) return;
  await presets[id as ThemeId]();
}
