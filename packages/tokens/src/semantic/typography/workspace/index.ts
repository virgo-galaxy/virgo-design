import type { SemanticTypographyToken } from '../../../types/semantic.js';

/** In-app documents, with the same text metrics while editing and reading. */
export const workspaceTypography = {
  title: { fontFamily: 'sans', fontSize: 36, fontWeight: 700, lineHeight: 2 },
  heading: {
    1: { fontFamily: 'sans', fontSize: 28, fontWeight: 600, lineHeight: 2 },
    2: { fontFamily: 'sans', fontSize: 24, fontWeight: 600, lineHeight: 2 },
    3: { fontFamily: 'sans', fontSize: 20, fontWeight: 600, lineHeight: 3 },
    4: { fontFamily: 'sans', fontSize: 18, fontWeight: 600, lineHeight: 3 },
    5: { fontFamily: 'sans', fontSize: 16, fontWeight: 600, lineHeight: 3 },
    6: { fontFamily: 'sans', fontSize: 14, fontWeight: 600, lineHeight: 3 },
  },
  body: { fontFamily: 'sans', fontSize: 16, fontWeight: 400, lineHeight: 4 },
  caption: { fontFamily: 'sans', fontSize: 13, fontWeight: 400, lineHeight: 3 },
} as const satisfies Record<
  string,
  SemanticTypographyToken | Record<number, SemanticTypographyToken>
>;
