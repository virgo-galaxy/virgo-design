/* This file is generated from icons/circle-user-filled.svg by scripts/generate.ts. Do not edit. */
import { forwardRef } from 'react';

import type { IconProps } from '../icon-props.js';

export type CircleUserFilledIconProps = IconProps;

export const CircleUserFilledIcon = /* @__PURE__ */ forwardRef<
  SVGSVGElement,
  CircleUserFilledIconProps
>(function CircleUserFilledIcon({ size = 24, ...props }: CircleUserFilledIconProps, ref) {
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
          'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Z M12 6a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z M7 18.25Q8 15.1 12 15.1T17 18.25A8 8 0 0 1 7 18.25Z'
        }
        fillRule="evenodd"
      />
    </svg>
  );
});
CircleUserFilledIcon.displayName = 'CircleUserFilledIcon';
