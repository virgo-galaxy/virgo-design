/* This file is generated from icons/circle-user.svg by scripts/generate.ts. Do not edit. */
import { forwardRef } from 'react';

import type { IconProps } from '../icon-props.js';

export type CircleUserIconProps = IconProps;

export const CircleUserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, CircleUserIconProps>(
  function CircleUserIcon({ size = 24, ...props }: CircleUserIconProps, ref) {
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
            'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Z M5.6 16.8A8 8 0 1 1 18.4 16.8Q16.6 13.5 12 13.5T5.6 16.8Z M7 18.25Q8 15.1 12 15.1T17 18.25A8 8 0 0 1 7 18.25Z M12 6a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z M12 7.9a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2Z'
          }
          fillRule="evenodd"
        />
      </svg>
    );
  },
);
CircleUserIcon.displayName = 'CircleUserIcon';
