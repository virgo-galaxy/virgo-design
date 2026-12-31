import type {
  DropdownContentProps as PrimitiveContentProps,
  DropdownItemProps as PrimitiveItemProps,
  DropdownProps as PrimitiveProps,
  DropdownTriggerProps as PrimitiveTriggerProps,
} from '@virgo-design/primitives';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

import type { ButtonSize, ButtonVariant } from '../Button';

export type { DropdownPlacement } from '@virgo-design/primitives';

export interface DropdownProps extends PrimitiveProps {
  /** Control density for the built-in presentation. */
  size?: ButtonSize;
}

interface DropdownTriggerSharedProps extends PrimitiveTriggerProps {
  /** Visual style of the built-in button. */
  variant?: ButtonVariant;
  /** Marks a destructive action. */
  danger?: boolean;
  /** Decorative trailing icon; false hides it. Defaults to ChevronDownIcon. */
  indicator?: ReactNode;
}

export interface DropdownTextTriggerProps extends DropdownTriggerSharedProps {
  /** Keep the text layout for a trigger with a visible label. */
  iconOnly?: false;
}

export interface DropdownIconTriggerProps extends DropdownTriggerSharedProps {
  /** Use a square icon-only button with an accessible name. */
  iconOnly: true;
  'aria-label': string;
}

/** With iconOnly enabled, provide aria-label instead of relying on visible text. */
export type DropdownTriggerProps = DropdownTextTriggerProps | DropdownIconTriggerProps;
export interface DropdownContentProps extends PrimitiveContentProps {
  /** Shows a decorative arrow pointing to the trigger. */
  arrow?: boolean;
}

export interface DropdownItemProps extends PrimitiveItemProps {
  /** Decorative icon before the label. */
  icon?: ReactNode;
  /** Marks a destructive action. */
  danger?: boolean;
}

export interface DropdownButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Accessible label for the separate menu button. */
  menuLabel: string;
  /** Icon on the separate menu trigger of a split button. */
  menuIcon?: ReactNode;
  /** Visual style of the built-in button. */
  variant?: ButtonVariant;
  /** Marks a destructive action. */
  danger?: boolean;
}
