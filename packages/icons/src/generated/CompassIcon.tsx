/* This file is generated from icons/compass.svg by scripts/generate.ts. Do not edit. */
import { forwardRef } from 'react';

import type { IconProps } from '../icon-props.js';

export type CompassIconProps = IconProps;

export const CompassIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, CompassIconProps>(
  function CompassIcon({ size = 24, ...props }: CompassIconProps, ref) {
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
          d={'M12 2a10 10 0 1 1 0 20 10 10 0 1 1 0-20z M12 4a8 8 0 1 1 0 16 8 8 0 1 1 0-16z'}
          fillRule="evenodd"
        />
        <path
          d={'M16.25 7H17v.75L14 14l-6.25 3H7v-.75L10 10z M12 11a1 1 0 1 1 0 2 1 1 0 1 1 0-2z'}
          fillRule="evenodd"
        />
      </svg>
    );
  },
);
CompassIcon.displayName = 'CompassIcon';
