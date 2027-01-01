/* This file is generated from icons/wrench-filled.svg by scripts/generate.ts. Do not edit. */
import { forwardRef } from 'react';

import type { IconProps } from '../icon-props.js';

export type WrenchFilledIconProps = IconProps;

export const WrenchFilledIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, WrenchFilledIconProps>(
  function WrenchFilledIcon({ size = 24, ...props }: WrenchFilledIconProps, ref) {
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
            'M10.1 9.5A6 6 0 0 1 18 2.35L18.2 3l-3.7 3.7 2.8 2.8L21 5.8l.65.2a6 6 0 0 1-7.15 7.9L7.3 21.1a3.11 3.11 0 0 1-4.4-4.4Z M5.4 17.35a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5Z'
          }
          fillRule="evenodd"
        />
      </svg>
    );
  },
);
WrenchFilledIcon.displayName = 'WrenchFilledIcon';
