/* This file is generated from icons/panel-left.svg by scripts/generate.ts. Do not edit. */
import { forwardRef } from 'react';

import type { IconProps } from '../icon-props.js';

export type PanelLeftIconProps = IconProps;

export const PanelLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, PanelLeftIconProps>(
  function PanelLeftIcon({ size = 24, ...props }: PanelLeftIconProps, ref) {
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
        <path d={'M3 3h18l1 1v16l-1 1H3l-1-1V4z M4 5h4v14H4z M10 5h10v14H10z'} fillRule="evenodd" />
      </svg>
    );
  },
);
PanelLeftIcon.displayName = 'PanelLeftIcon';
