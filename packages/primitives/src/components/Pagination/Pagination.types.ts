import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react';

export type PaginationItem = number | 'start-ellipsis' | 'end-ellipsis';

export interface PaginationState {
  /** Current one-based page number. */
  page: number;
  /** Current number of items per page. */
  pageSize: number;
  /** Number of available pages. */
  pageCount: number;
  /** Total number of items across all pages. */
  total: number;
  /** Inclusive first and last row numbers, or [0, 0] when empty. */
  range: readonly [number, number];
  /** Visible page numbers and ellipsis markers in display order. */
  items: readonly PaginationItem[];
  /** Prevents interaction when true. */
  disabled: boolean;
  /** Requests a one-based page number. */
  setPage: (page: number) => void;
  /** Changes the page size and returns to page one in one change notification. */
  setPageSize: (pageSize: number) => void;
}

export interface PaginationProps extends Omit<
  HTMLAttributes<HTMLElement>,
  'children' | 'onChange'
> {
  /** Total number of items across all pages. */
  total: number;
  /** Controlled one-based page number. */
  page?: number | undefined;
  /** Initial one-based page number. @default 1 */
  defaultPage?: number | undefined;
  /** Controlled number of items per page. */
  pageSize?: number | undefined;
  /** Initial number of items per page. @default 10 */
  defaultPageSize?: number | undefined;
  /** Reports the requested page and page size together. */
  onChange?: ((page: number, pageSize: number) => void) | undefined;
  /** Prevents interaction when true. */
  disabled?: boolean | undefined;
  /** Pagination controls or a render function receiving the current state. */
  children: ReactNode | ((state: PaginationState) => ReactNode);
}

export interface PaginationItemProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Destination page number for this action. */
  page: number;
  /** Only numbered items represent the current page, not previous/next or jump actions. */
  current?: boolean | undefined;
}
