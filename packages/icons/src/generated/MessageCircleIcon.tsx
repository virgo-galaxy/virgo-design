/* This file is generated from icons/message-circle.svg by scripts/generate.ts. Do not edit. */
import { forwardRef } from 'react';

import type { IconProps } from '../icon-props.js';

export type MessageCircleIconProps = IconProps;

export const MessageCircleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, MessageCircleIconProps>(
  function MessageCircleIcon({ size = 24, ...props }: MessageCircleIconProps, ref) {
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
          d={'M4 17.2A10 9.5 0 1 1 8.5 20.4L3 22l-.7-.7Z M6.25 16.71A8 7.5 0 1 1 8.6 18.29L5 19.4Z'}
          fillRule="evenodd"
        />
      </svg>
    );
  },
);
MessageCircleIcon.displayName = 'MessageCircleIcon';
