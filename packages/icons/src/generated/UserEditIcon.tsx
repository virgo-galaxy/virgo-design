/* This file is generated from icons/user-edit.svg by scripts/generate.ts. Do not edit. */
import { forwardRef } from 'react';

import type { IconProps } from '../icon-props.js';

export type UserEditIconProps = IconProps;

export const UserEditIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, UserEditIconProps>(
  function UserEditIcon({ size = 24, ...props }: UserEditIconProps, ref) {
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
            'M10 2.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Z M10 4.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z M2 21v-3a5 5 0 0 1 5-5h6l-2 2H7a3 3 0 0 0-3 3v3Z M11 21.5l.8-4 6-6 3.2 3.2-6 6Z M18.8 10.5l1.4-1.4 3.2 3.2-1.4 1.4Z'
          }
          fillRule="evenodd"
        />
      </svg>
    );
  },
);
UserEditIcon.displayName = 'UserEditIcon';
