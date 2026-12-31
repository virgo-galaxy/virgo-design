import type { ButtonHTMLAttributes, HTMLAttributes, ReactElement, Ref } from 'react';

import type { PhysicalPlacement } from '../../internal/overlay/positioning';

export type DropdownPlacement = PhysicalPlacement;

export interface DropdownProps extends HTMLAttributes<HTMLDivElement> {
  /** Pointer activation; keyboard and touch activation work in both modes. */
  trigger?: 'click' | 'hover';
  /** Controlled visibility. */
  open?: boolean;
  /** Initial visibility when open is omitted. */
  defaultOpen?: boolean;
  /** Called when the component requests a visibility change. */
  onOpenChange?: (open: boolean) => void;
  /** Prevents interaction when true. */
  disabled?: boolean;
}

export interface DropdownTriggerProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Render a custom button that forwards all supplied props and its ref. */
  render?: (
    props: ButtonHTMLAttributes<HTMLButtonElement> & { ref: Ref<HTMLButtonElement> },
  ) => ReactElement;
}

export interface DropdownContentProps extends HTMLAttributes<HTMLDivElement> {
  /** Preferred physical placement; flips and shifts at viewport edges. */
  placement?: DropdownPlacement;
  /** Gap between the trigger and popup in pixels. */
  offset?: number;
}

export interface DropdownItemProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'onSelect'
> {
  /** Supplying checked turns the item into a menuitemradio. */
  checked?: boolean;
  /** Prevent the event's default to keep the menu open. */
  onSelect?: (event: React.MouseEvent<HTMLButtonElement>) => void;
}
