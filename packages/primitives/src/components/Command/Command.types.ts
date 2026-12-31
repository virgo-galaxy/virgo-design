import type { HTMLAttributes, InputHTMLAttributes, ReactNode } from 'react';

export type CommandFilter = (value: string, search: string, keywords: readonly string[]) => boolean;

export interface CommandProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'defaultValue' | 'onChange'
> {
  /** Controlled search text, separate from the highlighted command. */
  search?: string;
  /** Initial search text in uncontrolled mode. */
  defaultSearch?: string;
  /** Called when the user edits the query. */
  onSearchChange?: (search: string) => void;
  /** Controlled value of the highlighted command. */
  value?: string;
  /** Initially highlighted command value. */
  defaultValue?: string;
  /** Reports highlight changes. Use Item.onSelect to execute an action. */
  onValueChange?: (value: string) => void;
  /** Disable built-in filtering while retaining the collection and keyboard protocol. */
  shouldFilter?: boolean;
  /** Returns whether a command matches the search text and keywords. */
  filter?: CommandFilter;
}

export type CommandRootProps = CommandProps;

export type CommandInputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'value' | 'defaultValue'
>;

export type CommandListProps = HTMLAttributes<HTMLDivElement>;

export type CommandEmptyProps = HTMLAttributes<HTMLDivElement>;

export interface CommandGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** Visible heading identifying this command group. */
  heading?: ReactNode;
}

export interface CommandItemProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onSelect'> {
  /** Unique key used to highlight and execute this command. */
  value: string;
  /** Additional search terms for this command. */
  keywords?: readonly string[];
  /** Prevents interaction when true. */
  disabled?: boolean;
  /** Plain search label for commands with rich content. */
  textValue?: string;
  /** Runs when the user activates this command by keyboard or pointer. */
  onSelect?: (value: string) => void;
}

export type CommandSeparatorProps = HTMLAttributes<HTMLDivElement>;
