import type { ButtonHTMLAttributes, HTMLAttributes, ReactElement, Ref, RefObject } from 'react';

import type { OverlayPlacement } from '../../internal/overlay/positioning';

export type TooltipPlacement = OverlayPlacement;
export interface TooltipProps extends HTMLAttributes<HTMLDivElement> {
  /** External anchor for controlled tooltips on existing elements; the consumer handles hover and focus. */
  anchorRef?: RefObject<HTMLElement | null> | undefined;
  /** Controlled visibility. */
  open?: boolean;
  /** Initial visibility when open is omitted. */
  defaultOpen?: boolean;
  /** Called when the component requests a visibility change. */
  onOpenChange?: (open: boolean) => void;
  /** Prevents interaction when true. */
  disabled?: boolean;
  /** Hover delay in milliseconds; keyboard focus opens immediately. @default 100 */
  openDelay?: number;
  /** Dismiss on activation. Set false to keep dynamic feedback open while hover or keyboard focus remains. @default true */
  closeOnClick?: boolean;
  /** Smooth handoff between opted-in tooltips; ordinary tooltips keep their own delay and fade. @default false */
  smoothTransition?: boolean;
}
export interface TooltipTriggerProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Forward all supplied props and ref to a native button. */
  render?: (
    props: ButtonHTMLAttributes<HTMLButtonElement> & { ref: Ref<HTMLButtonElement> },
  ) => ReactElement;
}
export interface TooltipContentProps extends HTMLAttributes<HTMLDivElement> {
  /** Optional positioning anchor; hover, focus and accessible description remain on the trigger. */
  anchorRef?: RefObject<HTMLElement | null> | undefined;
  /** Preferred side and alignment of the tooltip. @default 'top' */
  placement?: TooltipPlacement;
  /** Gap between the trigger and popup in pixels. @default 8 */
  offset?: number;
  /** Cross-axis adjustment in pixels before viewport clamping. Positive moves right or down. */
  alignOffset?: number;
}
