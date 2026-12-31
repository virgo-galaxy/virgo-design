import type { PaginationProps as PrimitivePaginationProps } from '@virgo-design/primitives';
import type { ReactNode } from 'react';

export interface PaginationLabels {
  /** Accessible name of the pagination region. */
  navigation: string;
  /** Current one-based page number. */
  previous: string;
  /** Current number of items per page. */
  next: string;
  /** Formats the accessible label of a numbered page button. */
  page: (page: number) => string;
  /** Label for skipping to earlier pages. */
  jumpBackward: string;
  /** Label for skipping to later pages. */
  jumpForward: string;
  /** Label for the page size selector. */
  pageSize: string;
  /** Formats a page size option. */
  itemsPerPage: (pageSize: number) => string;
  /** Label for the page number input. */
  jumpTo: string;
  /** Unit displayed next to the page number. */
  pageUnit: string;
  /** Selection suffix appended to the total when selectedCount is positive. */
  selected?: (count: number) => ReactNode;
  /** Formats the total and the inclusive range of visible rows. */
  total: (total: number, range: readonly [number, number]) => ReactNode;
}

export interface PaginationProps extends Omit<PrimitivePaginationProps, 'children'> {
  /** Density of page items, page-size selection and quick jump. @default 'small' */
  size?: 'mini' | 'small' | 'medium' | 'large' | undefined;
  /** Alignment within the available width. @default 'left' */
  align?: 'left' | 'center' | 'right';
  /** Enables total, page size and quick jump together. Individual flags take precedence. */
  showAll?: boolean;
  /** Selected items across pages; appended to the visible total. Omitted or zero hides the suffix. @default 0 */
  selectedCount?: number;
  /** Shows the count or renders a custom summary for the visible range. */
  showTotal?: boolean | ((total: number, range: readonly [number, number]) => ReactNode);
  /** Shows the page size selector. */
  showSizeChanger?: boolean;
  /** Shows the input for jumping to a specific page. */
  showQuickJumper?: boolean;
  /** Positive integer choices; the current page size is always included. */
  pageSizeOptions?: readonly number[];
  /** Visible content of the previous page button. */
  previousLabel?: ReactNode;
  /** Visible content of the next page button. */
  nextLabel?: ReactNode;
  /** Overrides visible copy and accessible names from LocaleProvider. */
  labels?: Partial<PaginationLabels>;
}
