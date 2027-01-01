/* This file is generated from icons/sliders.svg by scripts/generate.ts. Do not edit. */
import { forwardRef } from 'react';

import type { IconProps } from '../icon-props.js';

export type SlidersIconProps = IconProps;

export const SlidersIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, SlidersIconProps>(
  function SlidersIcon({ size = 24, ...props }: SlidersIconProps, ref) {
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
            'M2 6h2.127a4 4 0 0 1 7.746 0H22l.5.5v1L22 8H11.873a4 4 0 0 1-7.746 0H2l-.5-.5v-1Z M2 16h10.127a4 4 0 0 1 7.746 0H22l.5.5v1l-.5.5h-2.127a4 4 0 0 1-7.746 0H2l-.5-.5v-1Z M8 5a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z M16 15a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z'
          }
          fillRule="evenodd"
        />
      </svg>
    );
  },
);
SlidersIcon.displayName = 'SlidersIcon';
