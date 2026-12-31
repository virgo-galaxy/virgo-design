import type { ButtonHTMLAttributes, HTMLAttributes, ReactElement, ReactNode, Ref } from 'react';

export interface ToastProviderProps {
  /** Notifications and viewport sharing this provider. */
  children?: ReactNode;
  /** Keyboard shortcut that moves focus into the toast viewport. @default ['F8'] */
  hotkey?: readonly string[];
}

export interface ToastProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Controlled visibility. */
  open?: boolean;
  /** Initial visibility when open is omitted. */
  defaultOpen?: boolean;
  /** Called when the component requests a visibility change. */
  onOpenChange?: (open: boolean) => void;
  /** Auto-dismiss delay in milliseconds. Use 0 to keep the toast open. @default 5000 */
  duration?: number;
  /** Change this key to restart the full dismissal interval without remounting the toast. */
  timerKey?: string | number;
  /** Announcement priority. @default 'polite' */
  priority?: 'polite' | 'assertive';
}

export type ToastRootProps = ToastProps;
export type ToastTitleProps = HTMLAttributes<HTMLDivElement>;
export type ToastDescriptionProps = HTMLAttributes<HTMLDivElement>;

export interface ToastActionProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Render a custom button while forwarding the supplied props and ref. */
  render?: (
    props: ButtonHTMLAttributes<HTMLButtonElement> & { ref: Ref<HTMLButtonElement> },
  ) => ReactElement;
}

export interface ToastCloseProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Render a custom button while forwarding the supplied props and ref. */
  render?: (
    props: ButtonHTMLAttributes<HTMLButtonElement> & { ref: Ref<HTMLButtonElement> },
  ) => ReactElement;
}

export interface ToastViewportProps extends HTMLAttributes<HTMLDivElement> {
  /** Portals the viewport to document.body and inherits the declaration site's theme and direction. @default false */
  portal?: boolean;
}
