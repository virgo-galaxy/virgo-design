/* This file is generated from icons/panel-left-filled.svg by scripts/generate.ts. Do not edit. */
import { forwardRef } from 'react';

import type { IconProps } from '../icon-props.js';

export type PanelLeftFilledIconProps = IconProps;

export const PanelLeftFilledIcon = /* @__PURE__ */ forwardRef<
  SVGSVGElement,
  PanelLeftFilledIconProps
>(function PanelLeftFilledIcon({ size = 24, ...props }: PanelLeftFilledIconProps, ref) {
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
      <path d={'M3 3h18l1 1v16l-1 1H3l-1-1V4z M10 5h10v14H10z'} fillRule="evenodd" />
    </svg>
  );
});
PanelLeftFilledIcon.displayName = 'PanelLeftFilledIcon';
