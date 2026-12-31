import type { ButtonHTMLAttributes, HTMLAttributes, ReactElement, ReactNode, Ref } from 'react';

export interface DialogProps extends HTMLAttributes<HTMLDivElement> {
  /** Controlled visibility. */
  open?: boolean;
  /** Initial visibility when open is omitted. */
  defaultOpen?: boolean;
  /** Called when the component requests a visibility change. */
  onOpenChange?: (open: boolean) => void;
  /** Prevent interaction with content outside the dialog while open. @default true */
  modal?: boolean;
}

export type DialogRootProps = DialogProps;

export interface DialogTriggerProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Render a custom button that forwards all supplied props and its ref. */
  render?: (
    props: ButtonHTMLAttributes<HTMLButtonElement> & { ref: Ref<HTMLButtonElement> },
  ) => ReactElement;
}

export interface DialogPortalProps {
  /** Overlay and content mounted in the portal container. */
  children?: ReactNode;
}

export type DialogOverlayProps = HTMLAttributes<HTMLDivElement>;

export interface DialogContentProps extends HTMLAttributes<HTMLDivElement> {
  /** Prevent the default event to choose the initial focus target. */
  onOpenAutoFocus?: (event: Event) => void;
  /** Prevent the default event to manage focus restoration yourself. */
  onCloseAutoFocus?: (event: Event) => void;
  /** Prevent the default event to keep the dialog open on Escape. */
  onEscapeKeyDown?: (event: KeyboardEvent) => void;
  /** Prevent the default event to ignore an outside press. */
  onPointerDownOutside?: (event: PointerEvent) => void;
}

export type DialogTitleProps = HTMLAttributes<HTMLHeadingElement>;
export type DialogDescriptionProps = HTMLAttributes<HTMLParagraphElement>;

export interface DialogCloseProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Render a custom button that forwards all supplied props and its ref. */
  render?: (
    props: ButtonHTMLAttributes<HTMLButtonElement> & { ref: Ref<HTMLButtonElement> },
  ) => ReactElement;
}
