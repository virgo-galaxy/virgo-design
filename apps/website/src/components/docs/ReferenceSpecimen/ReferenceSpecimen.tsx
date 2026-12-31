import { Surface } from '@virgo-design/ui';
import { type HTMLAttributes, useLayoutEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useThemeStyle } from '@/shared/theme/use-theme-style';

export function ReferenceSpecimenRoot({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <Surface
      {...props}
      className={['hero-specimen', className].filter(Boolean).join(' ')}
      tone="elevated"
      border="default"
      radius={16}
      elevation={2}
      data-reference-specimen=""
    />
  );
}

export function ReferenceSpecimenToolbar({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div {...props} className={['specimen-toolbar', className].filter(Boolean).join(' ')} />;
}

export function ReferenceSpecimenStage({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div {...props} className={['hero-stage', className].filter(Boolean).join(' ')} />;
}

export function ReferenceSpecimenCaption({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div {...props} className={['specimen-caption', className].filter(Boolean).join(' ')} />;
}

export function ReferenceSpecimenMetrics({ control }: { control: 'button' | 'input' | 'select' }) {
  const { t } = useTranslation();
  const { theme } = useThemeStyle();
  const ref = useRef<HTMLSpanElement>(null);
  const [metrics, setMetrics] = useState({ height: '', radius: '', font: '' });

  useLayoutEffect(() => {
    const stage = ref.current?.closest('[data-reference-specimen]')?.querySelector('.hero-stage');
    const element = stage?.querySelector(control === 'input' ? 'input' : 'button');
    const frame = control === 'input' ? element?.closest('[data-slot="root"]') : element;
    if (!element || !frame) return;
    const measure = () => {
      const styles = getComputedStyle(frame);
      setMetrics({
        height: styles.height,
        radius: styles.borderTopLeftRadius,
        font: getComputedStyle(element).fontSize,
      });
    };
    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    return () => observer.disconnect();
  }, [control, theme]);

  return (
    <>
      <span ref={ref}>{t('docs.componentExample.height', { value: metrics.height })}</span>
      <span>{t('docs.componentExample.fontSize', { value: metrics.font })}</span>
      <span>{t('docs.componentExample.radius', { value: metrics.radius })}</span>
    </>
  );
}
