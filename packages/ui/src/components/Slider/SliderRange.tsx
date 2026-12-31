import { Slider as PrimitiveSlider } from '@virgo-design/primitives';
import { forwardRef } from 'react';

import { useLocale } from '../../locale/context/locale-context';
import type { SliderRangeProps } from './Slider.types';

import styles from './Slider.module.scss';

export const SliderRange = forwardRef<HTMLDivElement, SliderRangeProps>(function SliderRange(
  { size = 'medium', className, ...props },
  ref,
) {
  const label = useLocale().slider?.thumbLabel;
  const count = Math.max(2, props.value?.length ?? props.defaultValue?.length ?? 0);
  const thumbLabels =
    label && !props['aria-label']
      ? Array.from({ length: count }, (_, i) => props.thumbLabels?.[i] ?? label(i + 1))
      : props.thumbLabels;
  return (
    <PrimitiveSlider.Range
      {...props}
      thumbLabels={thumbLabels}
      ref={ref}
      data-size={size}
      className={[styles.rangeRoot, className].filter(Boolean).join(' ')}
    />
  );
});
