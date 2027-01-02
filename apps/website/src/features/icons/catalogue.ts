import type { IconAnimation } from '@virgo-design/icons';
import {
  artworkIconComponents,
  artworkIconManifest,
  artworkIconSvgSources,
} from '@virgo-design/icons/artwork';
import {
  getIconSvg as getMonochromeSvg,
  iconSvgSources as monochromeSources,
} from '@virgo-design/icons/assets';
import {
  brandIconComponents,
  brandIconManifest,
  brandIconSvgSources,
} from '@virgo-design/icons/brands';
import {
  languageIconComponents,
  languageIconManifest,
  languageIconSvgSources,
} from '@virgo-design/icons/languages';
import { iconManifest as monochromeManifest } from '@virgo-design/icons/metadata';
import { iconComponents as monochromeComponents } from '@virgo-design/icons/registry';

export const iconManifest = [
  ...monochromeManifest,
  ...brandIconManifest,
  ...artworkIconManifest,
  ...languageIconManifest,
] as const;
export type IconId = (typeof iconManifest)[number]['id'];
export const iconComponents = {
  ...monochromeComponents,
  ...brandIconComponents,
  ...artworkIconComponents,
  ...languageIconComponents,
} as const;
export const iconSvgSources = {
  ...monochromeSources,
  ...brandIconSvgSources,
  ...artworkIconSvgSources,
  ...languageIconSvgSources,
} as const;

export function getIconSvg(id: IconId, animated?: IconAnimation) {
  if (isMonochrome(id)) return getMonochromeSvg(id, animated);
  return iconSvgSources[id];
}

function isMonochrome(id: IconId): id is keyof typeof monochromeSources {
  return Object.hasOwn(monochromeSources, id);
}
