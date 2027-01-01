import { type RefObject, useCallback, useLayoutEffect, useRef } from 'react';

import type { TextareaProps } from './Textarea.types';

function measure(node: HTMLTextAreaElement, minRows: number, maxRows: number | undefined) {
  const css = getComputedStyle(node);
  const px = (value: string) => Number.parseFloat(value) || 0;
  const line = px(css.lineHeight) || px(css.fontSize) * 1.2;
  if (!line) return;
  const padding = px(css.paddingTop) + px(css.paddingBottom);
  const border = px(css.borderTopWidth) + px(css.borderBottomWidth);
  const minimum = Number.isFinite(minRows) ? Math.max(1, Math.floor(minRows)) : 1;
  const maximum =
    maxRows !== undefined && Number.isFinite(maxRows)
      ? Math.max(minimum, Math.floor(maxRows))
      : Infinity;
  const previousScroll = node.scrollTop;
  node.style.setProperty('--textarea-auto-height', '0px');
  node.style.setProperty('--textarea-auto-overflow', 'hidden');
  const content = node.scrollHeight - padding;
  const height = Math.min(maximum * line, Math.max(minimum * line, content));
  const box = css.boxSizing === 'border-box' ? padding + border : 0;
  node.style.setProperty('--textarea-auto-height', Math.ceil(height + box) + 'px');
  node.style.setProperty(
    '--textarea-auto-overflow',
    content > Math.ceil(maximum * line) ? 'auto' : 'hidden',
  );
  if (previousScroll) node.scrollTop = previousScroll;
  return { height: Math.ceil(height + box), rowHeight: line, rows: Math.round(height / line) };
}

export function useTextareaSize(
  ref: RefObject<HTMLTextAreaElement | null>,
  enabled: boolean,
  minRows: number,
  maxRows: number | undefined,
  onHeightChange: TextareaProps['onHeightChange'],
) {
  const callback = useRef(onHeightChange);
  const last = useRef<ReturnType<typeof measure>>(undefined);
  const update = useCallback(() => {
    const node = ref.current;
    if (!node || !enabled) return;
    const next = measure(node, minRows, maxRows);
    const prev = last.current;
    if (
      !next ||
      (prev?.height === next.height && prev.rowHeight === next.rowHeight && prev.rows === next.rows)
    )
      return;
    last.current = next;
    callback.current?.(next.height, { rowHeight: next.rowHeight, rows: next.rows });
  }, [ref, enabled, minRows, maxRows]);
  // Controlled updates can change the value, typography or density without a native input event.
  useLayoutEffect(() => {
    callback.current = onHeightChange;
    if (!enabled || !onHeightChange) last.current = undefined;
    update();
  });
  useLayoutEffect(() => {
    const node = ref.current;
    if (!enabled || !node) return;
    const form = node.form;
    let active = true;
    const afterReset = () =>
      queueMicrotask(() => {
        if (active) update();
      });
    let width = node.clientWidth;
    const observer =
      typeof ResizeObserver === 'undefined'
        ? undefined
        : new ResizeObserver(() => {
            if (node.clientWidth === width) return;
            width = node.clientWidth;
            update();
          });
    observer?.observe(node);
    node.addEventListener('input', update);
    form?.addEventListener('reset', afterReset);
    document.fonts?.addEventListener('loadingdone', update);
    return () => {
      active = false;
      observer?.disconnect();
      node.removeEventListener('input', update);
      form?.removeEventListener('reset', afterReset);
      document.fonts?.removeEventListener('loadingdone', update);
      node.style.removeProperty('--textarea-auto-height');
      node.style.removeProperty('--textarea-auto-overflow');
    };
  }, [enabled, ref, update]);
}
