import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react';

import type { OverlayPlacement } from '../../internal/overlay/positioning';

export type SelectState =
  | {
      /** Distinguishes single selection from an array of selected values. */
      readonly multiple: false;
      /** Current selection. A single selection can be empty. */
      readonly value: string | undefined;
    }
  | {
      /** Distinguishes single selection from an array of selected values. */
      readonly multiple: true;
      /** Current selection. A single selection can be empty. */
      readonly value: readonly string[];
    };

export interface SelectProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'defaultValue' | 'id' | 'onChange'
> {
  /** Trigger and options belonging to this selection. */
  children: ReactNode;
  /** Identifier applied to the interactive trigger. */
  id?: string | undefined;
  /** Type a label prefix on the closed trigger to change a single selection. @default false */
  typeaheadOnTrigger?: boolean;
  /** Controlled value matching an option. */
  value?: string | undefined;
  /** Initially selected value in uncontrolled mode. */
  defaultValue?: string | undefined;
  /** Called with the value of the newly selected option. */
  onValueChange?: ((value: string) => void) | undefined;
  /** Controlled visibility. */
  open?: boolean | undefined;
  /** Initial visibility when open is omitted. */
  defaultOpen?: boolean | undefined;
  /** Called when the component requests a visibility change. */
  onOpenChange?: ((open: boolean) => void) | undefined;
  /** Prevents interaction when true. */
  disabled?: boolean | undefined;
  /** Prevents opening or changing selection while remaining focusable. */
  readOnly?: boolean | undefined;
  /** Form field name. Multiple selections submit repeated entries. */
  name?: string | undefined;
}

export type SelectTriggerProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'id'>;

export interface SelectMultipleProps extends Omit<
  SelectProps,
  'value' | 'defaultValue' | 'onValueChange' | 'typeaheadOnTrigger'
> {
  /** Controlled selected values; an empty array means no selection. */
  value?: readonly string[] | undefined;
  /** Initially selected values. */
  defaultValue?: readonly string[] | undefined;
  /** Called when an option is toggled or a selected value is removed. */
  onValueChange?: ((value: string[]) => void) | undefined;
}

export interface SelectRemoveProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Selected value to remove; returns focus to the trigger. */
  value: string;
}

export interface SelectContentProps extends HTMLAttributes<HTMLDivElement> {
  /** Preferred placement; flips and shifts at viewport boundaries. */
  placement?: OverlayPlacement;
  /** Gap between the trigger and popup in pixels. */
  offset?: number;
  /** Cross-axis adjustment in pixels before viewport clamping. Positive moves right or down. */
  alignOffset?: number;
  /** Focus the current selection on arrow-key open and center it on vertical triggers when space permits. */
  alignItemWithTrigger?: boolean;
}

export interface SelectOptionProps extends HTMLAttributes<HTMLDivElement> {
  /** Search text for a rich option label. Defaults to the visible text. */
  textValue?: string;
  /** Unique identifier for this option. */
  value: string;
  /** Excludes the option from selection and keyboard navigation. */
  disabled?: boolean | undefined;
}

export type SelectGroupProps = HTMLAttributes<HTMLDivElement>;
export type SelectSeparatorProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'>;
