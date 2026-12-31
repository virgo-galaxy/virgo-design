/* This file is generated from icons/book-open.svg by scripts/generate.ts. Do not edit. */
import { forwardRef } from 'react';

import type { IconProps } from '../icon-props.js';

export type BookOpenIconProps = IconProps;

export const BookOpenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, BookOpenIconProps>(
  function BookOpenIcon({ size = 24, ...props }: BookOpenIconProps, ref) {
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
            'M2 4l1-1h5l4 2 4-2h5l1 1v15l-1 1h-5l-4 2-4-2H3l-1-1z M4 5v13h4.5l2.5 1.25v-12.5L7.5 5z M20 5v13h-4.5L13 19.25V6.75L16.5 5z'
          }
          fillRule="evenodd"
        />
      </svg>
    );
  },
);
BookOpenIcon.displayName = 'BookOpenIcon';
