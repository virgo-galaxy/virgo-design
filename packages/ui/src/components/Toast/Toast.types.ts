import type {
  ToastActionProps as PrimitiveActionProps,
  ToastCloseProps as PrimitiveCloseProps,
  ToastDescriptionProps as PrimitiveDescriptionProps,
  ToastProps as PrimitiveProps,
  ToastProviderProps as PrimitiveProviderProps,
  ToastTitleProps as PrimitiveTitleProps,
  ToastViewportProps as PrimitiveViewportProps,
} from '@virgo-design/primitives';
import type { ReactNode } from 'react';

export type ToastIntent = 'default' | 'success' | 'warning' | 'error' | 'info';
export type ToastPlacement =
  'top-start' | 'top-center' | 'top-end' | 'bottom-start' | 'bottom-center' | 'bottom-end';

export type ToastProviderProps = PrimitiveProviderProps;
export interface ToastProps extends PrimitiveProps {
  /** Semantic status used for the icon and accent. */
  intent?: ToastIntent;
  /** Panel notification or compact, content-sized feedback. @default 'panel' */
  appearance?: 'panel' | 'compact';
  /** Overrides the status icon. Use false to hide it. */
  icon?: ReactNode | false;
}

export type ToastRootProps = ToastProps;
export type ToastTitleProps = PrimitiveTitleProps;
export type ToastDescriptionProps = PrimitiveDescriptionProps;
export type ToastActionProps = PrimitiveActionProps;
export type ToastCloseProps = PrimitiveCloseProps;
export interface ToastViewportProps extends PrimitiveViewportProps {
  /** Places notifications outside clipping and isolated page layouts, preserving theme and direction. Set false for an inline viewport. @default true */
  portal?: boolean;
  /** Location of the notification stack within the viewport. */
  placement?: ToastPlacement;
}

export interface ToastOptions extends Pick<
  ToastProps,
  'appearance' | 'priority' | 'duration' | 'icon' | 'intent'
> {
  /** Reusing this ID replaces the current message and restarts its timer. */
  id?: string;
  /** Additional detail below the message. */
  description?: ReactNode;
}

export interface ToasterProps
  extends Omit<ToastViewportProps, 'children'>, Pick<ToastProviderProps, 'hotkey'> {
  /** One manager per notification stack. Create it once outside the render cycle or in a state initializer. */
  manager: import('./manager').ToastManager;
}
