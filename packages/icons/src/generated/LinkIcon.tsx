/* This file is generated from icons/link.svg by scripts/generate.ts. Do not edit. */
import { forwardRef } from 'react';

import type { IconProps } from '../icon-props.js';

export type LinkIconProps = IconProps;

export const LinkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, LinkIconProps>(function LinkIcon(
  { size = 24, ...props }: LinkIconProps,
  ref,
) {
  return (
    <svg
      ref={ref}
      aria-hidden={props['aria-label'] || props['aria-labelledby'] ? undefined : true}
      {...props}
      fill="currentColor"
      height={size}
      viewBox="0 0 24 24"
      width={size}
    >
      <path
        d={
          'M10 6v2H8a4 4 0 0 0 0 8h2v2H8A6 6 0 0 1 8 6z M14 6h2a6 6 0 0 1 0 12h-2v-2h2a4 4 0 0 0 0-8h-2z M7 11h10v2H7z'
        }
        fillRule="evenodd"
      />
    </svg>
  );
});
LinkIcon.displayName = 'LinkIcon';
