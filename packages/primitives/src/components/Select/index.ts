import {
  Select as SelectRoot,
  SelectContent,
  SelectGroup,
  SelectMultiple,
  SelectOption,
  SelectRemove,
  SelectSeparator,
  SelectTrigger,
} from './Select';

export const Select = Object.assign(SelectRoot, {
  Multiple: SelectMultiple,
  Remove: SelectRemove,
  Trigger: SelectTrigger,
  Content: SelectContent,
  Group: SelectGroup,
  Separator: SelectSeparator,
  Option: SelectOption,
});

export { useSelectState } from './Select';
export type {
  SelectContentProps,
  SelectGroupProps,
  SelectMultipleProps,
  SelectOptionProps,
  SelectProps,
  SelectRemoveProps,
  SelectSeparatorProps,
  SelectState,
  SelectTriggerProps,
} from './Select.types';
