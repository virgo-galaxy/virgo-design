import type {
  SelectContentProps as PrimitiveSelectContentProps,
  SelectGroupProps as PrimitiveSelectGroupProps,
  SelectMultipleProps as PrimitiveSelectMultipleProps,
  SelectOptionProps as PrimitiveSelectOptionProps,
  SelectProps as PrimitiveSelectProps,
  SelectSeparatorProps as PrimitiveSelectSeparatorProps,
  SelectTriggerProps as PrimitiveSelectTriggerProps,
} from '@virgo-design/primitives';
import type { AriaAttributes, ReactNode } from 'react';

import type { TagIntent } from '../Tag/Tag.types';

export type SelectSize = 'mini' | 'small' | 'medium' | 'large';

export interface SelectProps extends Omit<PrimitiveSelectProps, 'children' | 'className'> {
  /** Trigger and options belonging to this selection. */
  children: ReactNode;
  /** Control density for the built-in presentation. */
  size?: SelectSize | undefined;
  /** Marks the selection as invalid. */
  invalid?: boolean | undefined;
  /** Class applied to the root container. */
  className?: string | undefined;
}

export interface SelectMultipleProps extends Omit<
  PrimitiveSelectMultipleProps,
  'children' | 'className'
> {
  /** Trigger and options belonging to this selection. */
  children: ReactNode;
  /** Control density for the built-in presentation. */
  size?: SelectSize | undefined;
  /** Marks the selection as invalid. */
  invalid?: boolean | undefined;
  /** Class applied to the root container. */
  className?: string | undefined;
}

export interface SelectTriggerProps extends Omit<PrimitiveSelectTriggerProps, 'children'> {
  /** Custom content in place of the selected label. */
  children?: ReactNode;
  /** Content displayed when no option is selected. */
  placeholder?: ReactNode;
  /** Render the selected value without changing option labels or keyboard behavior. */
  renderValue?: (value: string | undefined, label: ReactNode) => ReactNode;
  /** Custom decorative indicator; null hides it. */
  indicator?: ReactNode;
  'aria-invalid'?: AriaAttributes['aria-invalid'] | undefined;
}

export interface SelectContentProps extends Omit<PrimitiveSelectContentProps, 'children'> {
  /** Show hover scroll arrows at the edges of an overflowing list. @default false */
  scrollArrows?: boolean;
  /** Option list displayed in the popup. */
  children: ReactNode;
}

export interface SelectOptionProps extends Omit<PrimitiveSelectOptionProps, 'children'> {
  /** Label shown for this option. */
  children: ReactNode;
  /** Semantic color for the selected value and removable selected tag; dropdown rows stay neutral. */
  intent?: TagIntent | undefined;
}

export interface SelectGroupProps extends PrimitiveSelectGroupProps {
  /** Visible group heading used as the accessible name by default. */
  label?: ReactNode;
}
export type SelectSeparatorProps = PrimitiveSelectSeparatorProps;
