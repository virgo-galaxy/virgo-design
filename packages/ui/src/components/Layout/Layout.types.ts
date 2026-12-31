import type {
  LayoutContentProps as PrimitiveLayoutContentProps,
  LayoutDirection,
  LayoutFooterProps as PrimitiveLayoutFooterProps,
  LayoutHeaderProps as PrimitiveLayoutHeaderProps,
  LayoutLaneProps as PrimitiveLayoutLaneProps,
  LayoutProps as PrimitiveLayoutProps,
  LayoutSidebarDisplayState,
  LayoutSidebarProps as PrimitiveLayoutSidebarProps,
  LayoutSidebarProviderProps,
  LayoutSidebarState,
  LayoutSidebarTriggerProps,
} from '@virgo-design/primitives';
import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';

import type { SurfaceProps } from '../Surface';

export type { LayoutDirection };
export type {
  LayoutSidebarDisplayState,
  LayoutSidebarProviderProps,
  LayoutSidebarState,
  LayoutSidebarTriggerProps,
};

/** Optional magnetic rail and hidden thresholds for resizing. */
export interface LayoutSidebarResizeSnap {
  /** Raw drag width at or below which the sidebar snaps to its rail. */
  collapseAt: number;
  /** Optional raw drag width at or below which the sidebar becomes hidden. Must be lower than collapseAt. */
  hideAt?: number;
  /** Additional outward distance before leaving a snapped state. @default 16 */
  hysteresis?: number;
}

/** Final resize request, suitable for consumer-owned preference persistence. */
export interface LayoutSidebarResizeResult {
  /** Remembered expanded width in px, independent from rail/hidden width. */
  width: number;
  /** Final requested display state. */
  state: LayoutSidebarDisplayState;
  /** Whether the pointer gesture was canceled and its starting state restored. */
  cancelled: boolean;
}

/** Surface owns all background and material rendering. */
export type LayoutSurface = Pick<
  SurfaceProps,
  'tone' | 'material' | 'background' | 'elevation' | 'radius' | 'border'
>;
export type LayoutLength = number | string;
export type LayoutSidebarSlot = ReactNode | ((state: LayoutSidebarState) => ReactNode);

export interface LayoutProps extends Omit<PrimitiveLayoutProps, 'className'> {
  /** Consumer class applied to the layout container. */
  className?: string;
  /** Minimum height of the layout container. */
  minHeight?: CSSProperties['minHeight'];
  /** Surface properties for this region's background and border. */
  surface?: LayoutSurface;
}

export interface LayoutHeaderProps extends Omit<PrimitiveLayoutHeaderProps, 'className'> {
  /** Consumer class applied to the header region. */
  className?: string;
  /** Header height as a CSS length or pixel number. */
  height?: LayoutLength;
  /** Header positioning relative to the document or viewport. */
  position?: 'static' | 'sticky' | 'fixed';
  /** Top offset for a positioned header. */
  top?: LayoutLength;
  /** Space between composed logo, content, and actions. */
  gap?: LayoutLength;
  /** Logical inline padding for the composed header. */
  paddingInline?: LayoutLength;
  /** Horizontal alignment of the optional content slot within its available space. @default 'start' */
  contentAlign?: 'start' | 'center' | 'end';
  /** Brand content at the start of the header. */
  logo?: ReactNode;
  /** Actions at the end of the header. */
  actions?: ReactNode;
  /** Surface properties for this region's background and border. */
  surface?: LayoutSurface;
}

export interface LayoutLaneProps extends Omit<PrimitiveLayoutLaneProps, 'className'> {
  /** Consumer class applied to the lane boundary. */
  className?: string;
  /** Lane width, independent from the width of the content nested inside it. @default '100%' */
  width?: LayoutLength;
  /** Optional upper bound for the lane width. */
  maxWidth?: LayoutLength;
  /** Optional minimum block size for the lane. */
  minHeight?: CSSProperties['minHeight'];
  /** Shorthand inset between the lane boundary and in-flow children. */
  inset?: LayoutLength;
  /** Logical inline inset. Overrides inset on the inline axis. */
  insetInline?: LayoutLength;
  /** Logical block inset. Overrides inset on the block axis. */
  insetBlock?: LayoutLength;
  /** Surface properties for this region's background and border. */
  surface?: LayoutSurface;
}

export interface LayoutSidebarProps extends PrimitiveLayoutSidebarProps {
  /** Expanded width. Defaults to three sizing-80 tokens (240px). */
  width?: LayoutLength;
  /** Rail width. Use numeric 0 with an edge or external trigger to hide the region. */
  collapsedWidth?: LayoutLength;
  /** Enables the built-in sidebar collapse control. */
  collapsible?: boolean;
  /** Content above the sidebar body, optionally derived from its state. */
  header?: LayoutSidebarSlot;
  /** Content below the sidebar body, optionally derived from its state. */
  footer?: LayoutSidebarSlot;
  /** Omit for the default button; null hides it. Custom triggers use SidebarTrigger. */
  trigger?: ReactNode;
  /** Place the collapse control in the footer or on the outer edge. @default 'footer' */
  triggerPlacement?: 'footer' | 'edge';
  /** Viewport width in px. Requests collapse on entry, restores the prior state on exit. */
  collapseBelow?: number;
  /** Allows pointer and keyboard resizing of the expanded sidebar width. */
  resizable?: boolean;
  /** Minimum expanded width in px; does not constrain rail or hidden state. */
  minWidth?: number;
  /** Maximum expanded width in px. */
  maxWidth?: number;
  /** Called while the resizable width changes. */
  onWidthChange?: (width: number) => void;
  /** Opt-in rail/hidden snap thresholds. Expanded min/max bounds still apply only to expanded widths. */
  resizeSnap?: LayoutSidebarResizeSnap;
  /** Called on pointer release/cancel or a keyboard resize step. */
  onResizeEnd?: (result: LayoutSidebarResizeResult) => void;
  /** Place the sidebar inline, over the content or floating within its container. */
  mode?: 'inline' | 'overlay' | 'floating';
  /** Distance from the containing region's edges in floating mode. */
  offset?: LayoutLength;
  /** Logical edge used to place the sidebar. */
  side?: 'start' | 'end';
  /** Surface properties for this region's background and border. */
  surface?: LayoutSurface;
}

export interface LayoutContentProps extends Omit<PrimitiveLayoutContentProps, 'className'> {
  /** Consumer class applied to the main content region. */
  className?: string;
  /** Content inset from the spacing scale. */
  padding?: 0 | 4 | 8 | 12 | 16 | 20 | 24 | 32 | 40 | 48 | 64;
  /** Lets the content region scroll independently. */
  scrollable?: boolean;
  /** Surface properties for this region's background and border. */
  surface?: LayoutSurface;
}

export interface LayoutFooterProps extends Omit<PrimitiveLayoutFooterProps, 'className'> {
  /** Consumer class applied to the footer region. */
  className?: string;
  /** Surface properties for this region's background and border. */
  surface?: LayoutSurface;
}

export interface LayoutFloatingProps extends HTMLAttributes<HTMLDivElement> {
  /** Logical corner within the nearest Content or Layout. @default 'bottom-end' */
  placement?: 'top-start' | 'top-end' | 'bottom-start' | 'bottom-end';
  /** Distance from both edges. Defaults to spacing-24. */
  offset?: LayoutLength;
}
