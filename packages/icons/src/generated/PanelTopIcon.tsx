/* This file is generated from icons/panel-top.svg by scripts/generate.ts. Do not edit. */
import { forwardRef } from 'react';

import type { IconProps } from '../icon-props.js';

export type PanelTopIconProps = IconProps;

export const PanelTopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, PanelTopIconProps>(
  function PanelTopIcon({ size = 24, ...props }: PanelTopIconProps, ref) {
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
        <path d={'M3 3h18l1 1v16l-1 1H3l-1-1V4z M4 5h16v3H4z M4 10h16v9H4z'} fillRule="evenodd" />
      </svg>
    );
  },
);
PanelTopIcon.displayName = 'PanelTopIcon';
