/* This file is generated from icons/copy-left.svg by scripts/generate.ts. Do not edit. */
import { forwardRef } from 'react';

import type { IconProps } from '../icon-props.js';

export type CopyLeftIconProps = IconProps;

export const CopyLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, CopyLeftIconProps>(
  function CopyLeftIcon({ size = 24, ...props }: CopyLeftIconProps, ref) {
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
            'M8 7V6a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4h-1v-2h1a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-6a2 2 0 0 0-2 2v1z M2 11a4 4 0 0 1 4-4h7a4 4 0 0 1 4 4v7a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4z M4 11v7a2 2 0 0 0 2 2h7a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2z'
          }
          fillRule="evenodd"
        />
      </svg>
    );
  },
);
CopyLeftIcon.displayName = 'CopyLeftIcon';
