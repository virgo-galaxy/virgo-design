/* This file is generated from icons/box-filled.svg by scripts/generate.ts. Do not edit. */
import { forwardRef } from 'react';

import type { IconProps } from '../icon-props.js';

export type BoxFilledIconProps = IconProps;

export const BoxFilledIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, BoxFilledIconProps>(
  function BoxFilledIcon({ size = 24, ...props }: BoxFilledIconProps, ref) {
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
            'M11.5 1.5h1L21 6.25l.5.85v9.8l-.5.85-8.5 4.75h-1L3 17.75l-.5-.85V7.1l.5-.85Z M4.25 8.55 5 7.2l7 3.9 7-3.9.75 1.35-7 3.9v7.45h-1.5v-7.45Z'
          }
          fillRule="evenodd"
        />
      </svg>
    );
  },
);
BoxFilledIcon.displayName = 'BoxFilledIcon';
