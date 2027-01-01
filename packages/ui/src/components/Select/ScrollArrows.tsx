import { ChevronDownIcon, ChevronUpIcon } from '@virgo-design/icons';
import { type ReactNode, useLayoutEffect, useRef } from 'react';

import styles from './Select.module.scss';

export function ScrollArrows({ children }: { children: ReactNode }) {
  const top = useRef<HTMLDivElement>(null);
  const bottom = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const up = top.current;
    const down = bottom.current;
    const list = up?.parentElement;
    if (!list || !up || !down) return;

    let frame = 0;
    function stop() {
      cancelAnimationFrame(frame);
    }
    const update = () => {
      up.hidden = list.scrollTop <= 0;
      down.hidden = list.scrollTop + list.clientHeight >= list.scrollHeight - 1;
    };
    const start = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      stop();
      const arrow = event.currentTarget === up ? up : down;
      const direction = arrow === up ? -1 : 1;
      let previous = performance.now();
      const tick = (now: number) => {
        const elapsed = Math.max(0, Math.min(now - previous, 50));
        previous = now;
        list.scrollTop += direction * elapsed * 0.24;
        update();
        if (!arrow.hidden) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    update();
    const observer = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(update);
    observer?.observe(list);
    const viewport = list.querySelector('[data-overlay-viewport]');
    if (viewport) observer?.observe(viewport);
    list.addEventListener('scroll', update);
    list.addEventListener('keydown', stop);
    for (const arrow of [up, down]) {
      arrow.addEventListener('pointerenter', start);
      arrow.addEventListener('pointerleave', stop);
      arrow.addEventListener('pointercancel', stop);
    }
    return () => {
      stop();
      observer?.disconnect();
      list.removeEventListener('scroll', update);
      list.removeEventListener('keydown', stop);
      for (const arrow of [up, down]) {
        arrow.removeEventListener('pointerenter', start);
        arrow.removeEventListener('pointerleave', stop);
        arrow.removeEventListener('pointercancel', stop);
      }
    };
  }, []);

  return (
    <>
      <div ref={top} className={styles.scrollArrow} data-slot="scroll-up" aria-hidden="true">
        <span>
          <ChevronUpIcon />
        </span>
      </div>
      {children}
      <div ref={bottom} className={styles.scrollArrow} data-slot="scroll-down" aria-hidden="true">
        <span>
          <ChevronDownIcon />
        </span>
      </div>
    </>
  );
}
