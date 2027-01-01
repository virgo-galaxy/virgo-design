/* This file is generated from icons/box.svg by scripts/generate.ts. Do not edit. */
import { forwardRef } from 'react';

import type { IconProps } from '../icon-props.js';

export type BoxIconProps = IconProps;

export const BoxIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, BoxIconProps>(function BoxIcon(
  { size = 24, ...props }: BoxIconProps,
  ref,
) {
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
          'M11.5 1.5h1L21 6.25l.5.85v9.8l-.5.85-8.5 4.75h-1L3 17.75l-.5-.85V7.1l.5-.85Z M12 3.5 5.5 7.1 12 10.7l6.5-3.6Z M4.5 8.8 11 12.4v7.5l-6.5-3.6Z M19.5 8.8 13 12.4v7.5l6.5-3.6Z'
        }
        fillRule="evenodd"
      />
    </svg>
  );
});
BoxIcon.displayName = 'BoxIcon';
