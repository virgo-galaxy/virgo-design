/* This file is generated from icons/circle-question.svg by scripts/generate.ts. Do not edit. */
import { forwardRef } from 'react';

import type { IconProps } from '../icon-props.js';

export type CircleQuestionIconProps = IconProps;

export const CircleQuestionIcon = /* @__PURE__ */ forwardRef<
  SVGSVGElement,
  CircleQuestionIconProps
>(function CircleQuestionIcon({ size = 24, ...props }: CircleQuestionIconProps, ref) {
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
          'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Z M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16Z M8.5 9.5a3.5 3.5 0 1 1 5.6 2.8L13 13.1v.9h-2v-1.4l.4-.8 1.5-1.1a1.5 1.5 0 1 0-2.4-1.2Z M11.4 15.5h1.2l.4.4v1.2l-.4.4h-1.2l-.4-.4v-1.2Z'
        }
        fillRule="evenodd"
      />
    </svg>
  );
});
CircleQuestionIcon.displayName = 'CircleQuestionIcon';
