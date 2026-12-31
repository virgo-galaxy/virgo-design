import { globalStyle, style } from '@vanilla-extract/css';

export const search = style({
  width: 'var(--pro-search-width, 280px)',
  marginInlineStart: 'auto',
  minWidth: 0,
  selectors: {
    '&[data-size=medium]': { justifyContent: 'space-between' },
  },
  '@media': {
    '(max-width: 900px)': {
      width: '230px',
    },
    '(max-width: 640px)': {
      width: 'var(--vd-sizing-36)',
      selectors: {
        '&[data-size=medium]': { justifyContent: 'center', paddingInline: 0 },
      },
    },
  },
});

globalStyle(`${search} [data-slot="label"]`, {
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  '@media': { '(max-width: 640px)': { display: 'none' } },
});
