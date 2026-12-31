/* This file is generated from icons/message-square-text.svg by scripts/generate.ts. Do not edit. */
import { forwardRef } from 'react';

import type { IconProps } from '../icon-props.js';

export type MessageSquareTextIconProps = IconProps;

export const MessageSquareTextIcon = /* @__PURE__ */ forwardRef<
  SVGSVGElement,
  MessageSquareTextIconProps
>(function MessageSquareTextIcon({ size = 24, ...props }: MessageSquareTextIconProps, ref) {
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
        d={'M3 3h18l1 1v13l-1 1h-9l-6 4H5v-4H3l-1-1V4z M4 5v11h3v3l4.5-3H20V5z'}
        fillRule="evenodd"
      />
      <path d={'M6 8h12v2H6z M6 12h8v2H6z'} fillRule="evenodd" />
    </svg>
  );
});
MessageSquareTextIcon.displayName = 'MessageSquareTextIcon';
