/* This file is generated from icons/camera.svg by scripts/generate.ts. Do not edit. */
import { forwardRef } from 'react';

import type { IconProps } from '../icon-props.js';

export type CameraIconProps = IconProps;

export const CameraIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, CameraIconProps>(
  function CameraIcon({ size = 24, ...props }: CameraIconProps, ref) {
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
          d={'M3 6h4l2-3h6l2 3h4l1 1v12l-1 1H3l-1-1V7z M4 8h4l2-3h4l2 3h4v10H4z'}
          fillRule="evenodd"
        />
        <path
          d={
            'M12 8.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9z M12 10.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 1 0 0-5z'
          }
          fillRule="evenodd"
        />
      </svg>
    );
  },
);
CameraIcon.displayName = 'CameraIcon';
