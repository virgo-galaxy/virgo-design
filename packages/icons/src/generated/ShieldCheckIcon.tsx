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
            'M11.5 2h1l7.75 2.75.75 1V11c0 4.75-3.75 8.5-8.5 11h-1C6.75 19.5 3 15.75 3 11V5.75l.75-1z M12 4.1 5 6.5V11c0 3.7 3 6.7 7 8.7 4-2 7-5 7-8.7V6.5z'
          }
          fillRule="evenodd"
        />
        <path d={'M7.5 11.25l.75-.75H9l2 2 4-4h.75l.75.75V10l-5 5h-1l-3-3z'} fillRule="evenodd" />
      </svg>
    );
  },
);
ShieldCheckIcon.displayName = 'ShieldCheckIcon';
