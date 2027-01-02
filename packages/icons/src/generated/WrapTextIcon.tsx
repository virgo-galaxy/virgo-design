/* This file is generated from icons/wrap-text.svg by scripts/generate.ts. Do not edit. */
import { forwardRef } from 'react';

import type { IconProps } from '../icon-props.js';

export type WrapTextIconProps = IconProps;

export const WrapTextIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, WrapTextIconProps>(
  function WrapTextIcon({ size = 24, ...props }: WrapTextIconProps, ref) {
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
            'M19 3a1 1 0 0 1 2 0v18a1 1 0 0 1-2 0z M4 6h7a5 5 0 0 1 0 10H6.4l2.3 2.3-1.4 1.4L2.6 15l4.7-4.7 1.4 1.4L6.4 14H11a3 3 0 0 0 0-6H4a1 1 0 0 1 0-2z'
          }
        />
      </svg>
    );
  },
);
WrapTextIcon.displayName = 'WrapTextIcon';
