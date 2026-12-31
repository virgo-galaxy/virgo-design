/* This file is generated from icons/panel-top-filled.svg by scripts/generate.ts. Do not edit. */
import { forwardRef } from 'react';

import type { IconProps } from '../icon-props.js';

export type PanelTopFilledIconProps = IconProps;

export const PanelTopFilledIcon = /* @__PURE__ */ forwardRef<
  SVGSVGElement,
  PanelTopFilledIconProps
>(function PanelTopFilledIcon({ size = 24, ...props }: PanelTopFilledIconProps, ref) {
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
      <path d={'M3 3h18l1 1v16l-1 1H3l-1-1V4z M4 10h16v9H4z'} fillRule="evenodd" />
    </svg>
  );
});
PanelTopFilledIcon.displayName = 'PanelTopFilledIcon';
