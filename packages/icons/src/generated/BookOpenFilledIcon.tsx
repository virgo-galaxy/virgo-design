/* This file is generated from icons/book-open-filled.svg by scripts/generate.ts. Do not edit. */
import { forwardRef } from 'react';

import type { IconProps } from '../icon-props.js';

export type BookOpenFilledIconProps = IconProps;

export const BookOpenFilledIcon = /* @__PURE__ */ forwardRef<
  SVGSVGElement,
  BookOpenFilledIconProps
>(function BookOpenFilledIcon({ size = 24, ...props }: BookOpenFilledIconProps, ref) {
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
        d={'M2 4l1-1h5l4 2 4-2h5l1 1v15l-1 1h-5l-4 2-4-2H3l-1-1z M11 7v12h2V7z'}
        fillRule="evenodd"
      />
    </svg>
  );
});
BookOpenFilledIcon.displayName = 'BookOpenFilledIcon';
