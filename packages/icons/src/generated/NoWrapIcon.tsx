/* This file is generated from icons/no-wrap.svg by scripts/generate.ts. Do not edit. */
import { forwardRef } from 'react';

import type { IconProps } from '../icon-props.js';

export type NoWrapIconProps = IconProps;

export const NoWrapIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, NoWrapIconProps>(
  function NoWrapIcon({ size = 24, ...props }: NoWrapIconProps, ref) {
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
            'M11 3a1 1 0 0 1 2 0v6h-2z M11 15h2v6a1 1 0 0 1-2 0z M3 11h15.6l-2.8-2.8 1.4-1.4 5.2 5.2-5.2 5.2-1.4-1.4 2.8-2.8H3a1 1 0 0 1 0-2z'
          }
        />
      </svg>
    );
  },
);
NoWrapIcon.displayName = 'NoWrapIcon';
