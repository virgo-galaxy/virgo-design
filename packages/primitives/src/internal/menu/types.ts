import type { ButtonHTMLAttributes, HTMLAttributes, MouseEvent, ReactElement, Ref } from 'react';

import type { OverlayPlacement } from '../overlay/positioning';

export interface MenuRootProps extends HTMLAttributes<HTMLDivElement> {
  /** Controlled menu visibility. */
  open?: boolean;
  /** Initial visibility in uncontrolled mode. */
  defaultOpen?: boolean;
  /** Called when menu visibility changes. */
  onOpenChange?: (open: boolean) => void;
  /** Disables opening the menu. */
  disabled?: boolean;
}
export interface MenuTriggerProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Custom trigger forwarding button attributes and ref. */
  render?: (
    props: ButtonHTMLAttributes<HTMLButtonElement> & { ref: Ref<HTMLButtonElement> },
  ) => ReactElement;
}
export interface MenuContentProps extends HTMLAttributes<HTMLDivElement> {
  /** Preferred popup placement; flips and shifts to stay within the viewport. */
  placement?: OverlayPlacement;
  /** Distance in pixels between the anchor and popup. */
  offset?: number;
  /** Cross-axis adjustment in pixels before viewport clamping. Positive moves right or down. */
  alignOffset?: number;
}
export interface MenuItemProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onSelect'> {
  /** Cancel selection with event.preventDefault(). */
  onSelect?: (event: MouseEvent<HTMLButtonElement>) => void;
  /** Defaults to true for actions and false for checkbox/radio items. */
  closeOnSelect?: boolean;
  /** Search label for rich content. Shortcut display is excluded by UI. */
  textValue?: string;
}
export interface MenuCheckboxItemProps extends MenuItemProps {
  /** Controlled check state, including mixed selection. */
  checked?: boolean | 'mixed';
  /** Initial check state in uncontrolled mode. */
  defaultChecked?: boolean;
  /** Called when the user toggles this item. */
  onCheckedChange?: (checked: boolean) => void;
}
export interface MenuRadioGroupProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'defaultValue' | 'onChange'
> {
  /** Controlled value of the selected radio item. */
  value?: string;
  /** Initial value of the selected radio item. */
  defaultValue?: string;
  /** Called with the newly selected radio item value. */
  onValueChange?: (value: string) => void;
}
export interface MenuRadioItemProps extends MenuItemProps {
  /** Unique value within the radio group. */
  value: string;
}
export type MenuGroupProps = HTMLAttributes<HTMLDivElement>;
/** Target that opens a context menu on right-click or keyboard invocation. */
export interface ContextMenuTriggerProps extends HTMLAttributes<HTMLDivElement> {
  /** Disables context-menu invocation for this target. */
  disabled?: boolean;
  /** Renders a custom target that forwards the supplied props and ref. */
  render?: (props: HTMLAttributes<HTMLDivElement> & { ref: Ref<HTMLDivElement> }) => ReactElement;
}
export interface MenubarRootProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'defaultValue' | 'onChange'
> {
  /** Value of the open top-level menu; null closes all menus. */
  value?: string | null;
  /** Initial open top-level menu, or null for none. */
  defaultValue?: string | null;
  /** Reports the newly opened menu or null when all close. */
  onValueChange?: (value: string | null) => void;
}
export interface MenubarMenuProps extends Omit<
  MenuRootProps,
  'open' | 'defaultOpen' | 'onOpenChange'
> {
  /** Identifies this top-level menu in the menubar. */
  value?: string;
}
