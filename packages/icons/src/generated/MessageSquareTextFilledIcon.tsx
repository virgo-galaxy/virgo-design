/* This file is generated from icons/message-square-text-filled.svg by scripts/generate.ts. Do not edit. */
import { forwardRef } from 'react';

import type { IconProps } from '../icon-props.js';

export type MessageSquareTextFilledIconProps = IconProps;

export const MessageSquareTextFilledIcon = /* @__PURE__ */ forwardRef<
  SVGSVGElement,
  MessageSquareTextFilledIconProps
>(function MessageSquareTextFilledIcon(
  { size = 24, ...props }: MessageSquareTextFilledIconProps,
  ref,
) {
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
        d={'M3 3h18l1 1v13l-1 1h-9l-6 4H5v-4H3l-1-1V4z M6 8h12v2H6z M6 12h8v2H6z'}
        fillRule="evenodd"
      />
    </svg>
  );
});
MessageSquareTextFilledIcon.displayName = 'MessageSquareTextFilledIcon';
