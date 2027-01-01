/* This file is generated from icons/wrench.svg by scripts/generate.ts. Do not edit. */
import { forwardRef } from 'react';

import type { IconProps } from '../icon-props.js';

export type WrenchIconProps = IconProps;

export const WrenchIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, WrenchIconProps>(
  function WrenchIcon({ size = 24, ...props }: WrenchIconProps, ref) {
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
            'M10.1 9.5A6 6 0 0 1 18 2.35L18.2 3l-3.7 3.7 2.8 2.8L21 5.8l.65.2a6 6 0 0 1-7.15 7.9L7.3 21.1a3.11 3.11 0 0 1-4.4-4.4Z M12.3 10.1 4.3 18.1a1.13 1.13 0 0 0 1.6 1.6l8-8A4 4 0 0 0 19.8 9.6L17.3 12.1 11.9 6.7 14.4 4.2A4 4 0 0 0 12.3 10.1Z'
          }
          fillRule="evenodd"
        />
      </svg>
    );
  },
);
WrenchIcon.displayName = 'WrenchIcon';
