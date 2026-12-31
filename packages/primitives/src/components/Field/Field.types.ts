import type { HTMLAttributes, LabelHTMLAttributes, ReactNode } from 'react';
export interface FieldProps extends HTMLAttributes<HTMLDivElement> {
  /** ID for the field's single control. Generated when omitted. */
  controlId?: string | undefined;
  /** Default disabled state for the control. */
  disabled?: boolean | undefined;
  /** Prevents editing while retaining focus and form submission. */
  readOnly?: boolean | undefined;
  /** Marks the control required and shows the label indicator. */
  required?: boolean | undefined;
  /** Consumer-owned validation state; Field never validates data. */
  invalid?: boolean | undefined;
}
export type FieldLabelProps = LabelHTMLAttributes<HTMLLabelElement>;
export type FieldDescriptionProps = HTMLAttributes<HTMLDivElement>;
export type FieldMessageProps = HTMLAttributes<HTMLDivElement>;
export interface FieldControlProps {
  /** Render a custom control with the field's semantic attributes. */
  render: (props: FieldControlAttributes) => ReactNode;
}
export interface FieldControlAttributes {
  /** Control identifier associated with the label. */
  id?: string | undefined;
  /** Prevents interaction when true. */
  disabled?: boolean | undefined;
  /** Whether the field prevents edits while allowing focus. */
  readOnly?: boolean | undefined;
  /** Whether a value is required for submission. */
  required?: boolean | undefined;
  /** Space-separated IDs of descriptions and feedback. */
  'aria-describedby'?: string | undefined;
  /** Exposes the validation state to assistive technology. */
  'aria-invalid'?: boolean | 'true' | 'false' | 'grammar' | 'spelling' | undefined;
  /** Announces that the control requires a value. */
  'aria-required'?: boolean | 'true' | 'false' | undefined;
}
