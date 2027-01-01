/* This file is generated from icons/app-window.svg by scripts/generate.ts. Do not edit. */
import { forwardRef } from 'react';

import type { IconProps } from '../icon-props.js';

export type AppWindowIconProps = IconProps;

export const AppWindowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, AppWindowIconProps>(
  function AppWindowIcon({ size = 24, ...props }: AppWindowIconProps, ref) {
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
            'M3 3.5h18l1 1v15l-1 1H3l-1-1v-15Z M4 5.5h16V9H4Z M4 11h16v7.5H4Z M5.5 6.25h2v2h-2Z M9 6.25h2v2H9Z'
          }
          fillRule="evenodd"
        />
      </svg>
    );
  },
);
AppWindowIcon.displayName = 'AppWindowIcon';
