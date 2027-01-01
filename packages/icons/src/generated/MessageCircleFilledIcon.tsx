/* This file is generated from icons/message-circle-filled.svg by scripts/generate.ts. Do not edit. */
import { forwardRef } from 'react';

import type { IconProps } from '../icon-props.js';

export type MessageCircleFilledIconProps = IconProps;

export const MessageCircleFilledIcon = /* @__PURE__ */ forwardRef<
  SVGSVGElement,
  MessageCircleFilledIconProps
>(function MessageCircleFilledIcon({ size = 24, ...props }: MessageCircleFilledIconProps, ref) {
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
      <path d={'M4 17.2A10 9.5 0 1 1 8.5 20.4L3 22l-.7-.7Z'} fillRule="evenodd" />
    </svg>
  );
});
MessageCircleFilledIcon.displayName = 'MessageCircleFilledIcon';
