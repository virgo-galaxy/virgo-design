/* This file is generated from icons/shield-check.svg by scripts/generate.ts. Do not edit. */
import { forwardRef } from 'react';

import type { IconProps } from '../icon-props.js';

export type ShieldCheckIconProps = IconProps;

export const ShieldCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, ShieldCheckIconProps>(
  function ShieldCheckIcon({ size = 24, ...props }: ShieldCheckIconProps, ref) {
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
            'M12 2l9 3v6c0 5-4 8.5-9 11-5-2.5-9-6-9-11V5z M12 4.1 5 6.5V11c0 3.7 3 6.7 7 8.7 4-2 7-5 7-8.7V6.5z'
          }
          fillRule="evenodd"
        />
        <path d={'M7.5 11.5 9 10l2 2 4-4 1.5 1.5L11 15z'} fillRule="evenodd" />
      </svg>
    );
  },
);
ShieldCheckIcon.displayName = 'ShieldCheckIcon';
