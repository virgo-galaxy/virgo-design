/* This file is generated from icons/line-numbers.svg by scripts/generate.ts. Do not edit. */
import { forwardRef } from 'react';

import type { IconProps } from '../icon-props.js';

export type LineNumbersIconProps = IconProps;

export const LineNumbersIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, LineNumbersIconProps>(
  function LineNumbersIcon({ size = 24, ...props }: LineNumbersIconProps, ref) {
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
            'M2 5l2-2h2v6h1.5v1.5H2V9h2V5.3l-1 1z M2 14l1-1h3.5l1 1v2.5L4 19h3.5v1.8H2v-2.4l3.6-2.6v-1H3.8v.9H2z M10.5 4.0H21.5l.5.5v1l-.5.5H10.5l-.5-.5v-1z M10.5 8.75H16.5l.5.5v1l-.5.5H10.5l-.5-.5v-1z M10.5 13.5H21.5l.5.5v1l-.5.5H10.5l-.5-.5v-1z M10.5 18.25H17.5l.5.5v1l-.5.5H10.5l-.5-.5v-1z'
          }
        />
      </svg>
    );
  },
);
LineNumbersIcon.displayName = 'LineNumbersIcon';
