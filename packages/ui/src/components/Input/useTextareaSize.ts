import { type RefObject, useLayoutEffect } from 'react';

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
}

export function useTextareaSize(
  ref: RefObject<HTMLTextAreaElement | null>,
  enabled: boolean,
  minRows: number,
  maxRows?: number,
) {
  // Controlled updates can change the value, typography or density without a native input event.
  useLayoutEffect(() => {
    if (enabled && ref.current) measure(ref.current, minRows, maxRows);
  });
  useLayoutEffect(() => {
    const node = ref.current;
    if (!enabled || !node) return;
    const form = node.form;
    const update = () => measure(node, minRows, maxRows);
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
  }, [enabled, ref, minRows, maxRows]);
}
