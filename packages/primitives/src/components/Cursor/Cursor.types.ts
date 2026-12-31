import type { HTMLAttributes, ReactNode, RefObject } from 'react';

import type { OverlayPlacement } from '../../internal/overlay/positioning';

export interface CursorSnapshot {
  /** Horizontal pointer coordinate in CSS pixels. */
  readonly x: number;
  /** Vertical pointer coordinate in CSS pixels. */
  readonly y: number;
  /** Whether this scope currently owns pointer feedback. */
  readonly active: boolean;
  /** Whether the cursor visual is currently visible. */
  readonly visible: boolean;
  /** Pointer device type from the pointer event. */
  readonly pointerType: string;
  /** Bit mask of pressed pointer buttons. */
  readonly buttons: number;
}
export interface CursorFollowOptions {
  /** Let descendant Tooltips follow mouse hover. Keyboard focus stays element anchored. */
  tooltip?: boolean;
}
export interface CursorPointer {
  /** Stable external store. Subscribe in an effect for frame-coalesced updates without React renders. */
  getSnapshot: () => CursorSnapshot;
  /** Subscribes to pointer snapshots and returns an unsubscribe function. */
  subscribe: (listener: () => void) => () => void;
  /** Hide/reset all pointer feedback, for example before a client-side navigation. */
  reset: () => void;
  /** Controls which overlays follow the pointer. */
  readonly follow: CursorFollowOptions;
  /** Reference to the element enclosing this pointer scope. */
  readonly scopeRef: RefObject<HTMLDivElement | null>;
}
export interface CursorProviderProps extends HTMLAttributes<HTMLDivElement> {
  /** Custom visual rendered at the pointer position. */
  cursor?: ReactNode;
  /** Controls which overlays follow the pointer. */
  follow?: CursorFollowOptions;
  /** Prevents interaction when true. */
  disabled?: boolean;
  /** Changing this value resets feedback; pass your router's location key for SPA navigation. */
  resetKey?: string | number;
  /** Pixel coordinate within the custom visual that coincides with the pointer. */
  hotspot?: { x: number; y: number };
  /** Class for the portalled, non-interactive visual layer. */
  visualClassName?: string;
}
export interface CursorFollowerProps extends HTMLAttributes<HTMLDivElement> {
  /** Preferred side and alignment relative to the pointer. @default 'bottomLeft' */
  placement?: OverlayPlacement;
  /** Gap from the pointer, in pixels. @default 18 */
  offset?: number;
  /** Horizontal anchor adjustment, in pixels. @default 12 */
  offsetX?: number;
}
