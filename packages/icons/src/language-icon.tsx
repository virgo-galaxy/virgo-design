import { forwardRef } from 'react';

import type { IconProps } from './icon-props.js';

// An SVG image keeps each original document's gradient IDs, clip paths and fills isolated.
export function createLanguageIcon(name: string, url: string, lightBackdrop: boolean) {
  const Icon = forwardRef<SVGSVGElement, IconProps>(function LanguageIcon(
    { size = 24, ...props },
    ref,
  ) {
    return (
      <svg
        {...props}
        ref={ref}
        data-vd-icon-backdrop={lightBackdrop ? 'light' : undefined}
        width={size}
        height={size}
        viewBox="0 0 24 24"
        aria-hidden={props['aria-label'] || props['aria-labelledby'] ? undefined : true}
        focusable="false"
      >
        <image width="24" height="24" href={url} preserveAspectRatio="xMidYMid meet" />
      </svg>
    );
  });
  Icon.displayName = name;
  return Icon;
}
