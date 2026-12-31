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
          'M9.5 6l.5.5v1l-.5.5H8a4 4 0 0 0 0 8h1.5l.5.5v1l-.5.5H8A6 6 0 0 1 8 6z M14.5 6H16a6 6 0 0 1 0 12h-1.5l-.5-.5v-1l.5-.5H16a4 4 0 0 0 0-8h-1.5l-.5-.5v-1z M7.5 11h9l.5.5v1l-.5.5h-9l-.5-.5v-1z'
        }
        fillRule="evenodd"
      />
    </svg>
  );
});
LinkIcon.displayName = 'LinkIcon';
