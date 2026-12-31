/* This file is generated from icons/shield-check-filled.svg by scripts/generate.ts. Do not edit. */
import { forwardRef } from 'react';

import type { IconProps } from '../icon-props.js';

export type ShieldCheckFilledIconProps = IconProps;

export const ShieldCheckFilledIcon = /* @__PURE__ */ forwardRef<
  SVGSVGElement,
  ShieldCheckFilledIconProps
>(function ShieldCheckFilledIcon({ size = 24, ...props }: ShieldCheckFilledIconProps, ref) {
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
          'M11.5 2h1l7.75 2.75.75 1V11c0 4.75-3.75 8.5-8.5 11h-1C6.75 19.5 3 15.75 3 11V5.75l.75-1z M7.5 11.25l.75-.75H9l2 2 4-4h.75l.75.75V10l-5 5h-1l-3-3z'
        }
        fillRule="evenodd"
      />
    </svg>
  );
});
ShieldCheckFilledIcon.displayName = 'ShieldCheckFilledIcon';
