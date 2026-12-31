import {
  Select as SelectRoot,
  SelectContent,
  SelectGroup,
  SelectMultiple,
  SelectOption,
  SelectSeparator,
  SelectTrigger,
} from './Select';

export const Select = Object.assign(SelectRoot, {
  Multiple: SelectMultiple,
  Trigger: SelectTrigger,
  Content: SelectContent,
  Group: SelectGroup,
  Separator: SelectSeparator,
  Option: SelectOption,
});

export type {
  SelectContentProps,
  SelectGroupProps,
  SelectMultipleProps,
  SelectOptionProps,
  SelectProps,
  SelectSeparatorProps,
  SelectSize,
  SelectTriggerProps,
} from './Select.types';
