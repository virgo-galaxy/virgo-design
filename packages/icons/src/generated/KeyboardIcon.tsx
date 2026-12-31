/* This file is generated from icons/keyboard.svg by scripts/generate.ts. Do not edit. */
import { forwardRef } from 'react';

import type { IconProps } from '../icon-props.js';

export type KeyboardIconProps = IconProps;

export const KeyboardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, KeyboardIconProps>(
  function KeyboardIcon({ size = 24, ...props }: KeyboardIconProps, ref) {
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
        <path d={'M3 5h18l1 1v12l-1 1H3l-1-1V6z M4 7v10h16V7z'} fillRule="evenodd" />
        <path
          d={
            'M5 8h2v1.75h-2z M9 8h2v1.75h-2z M13 8h2v1.75h-2z M17 8h2v1.75h-2z M5 11h2v1.75h-2z M9 11h2v1.75h-2z M13 11h2v1.75h-2z M17 11h2v1.75h-2z M7.5 14h9l.5.5v1l-.5.5h-9l-.5-.5v-1z'
          }
          fillRule="evenodd"
        />
      </svg>
    );
  },
);
KeyboardIcon.displayName = 'KeyboardIcon';
