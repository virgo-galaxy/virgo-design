# @virgo-design/tokens

## 0.1.5

### Patch Changes

- bd7fa65: Add workspace typography for in-app documents, including title, six heading levels, body and caption roles, plus 18px and 36px foundation sizes. Existing document and UI roles are unchanged.

## 0.1.4

### Patch Changes

- e175276: Read the packaged guides in English, Simplified Chinese, Traditional Chinese, Japanese and Korean. UI and Primitives also include localized API and accessibility notes. The original English document paths remain available.
- Updated dependencies [e175276]
  - @virgo-design/colors@0.1.4
  - @virgo-design/fonts@0.1.3

## 0.1.3

### Patch Changes

- be710d1: Include a versioned documentation index and offline guide in the npm archive. UI and Primitives also include a Markdown reference for each documented component with TypeScript signatures, property defaults and examples.
- Updated dependencies [be710d1]
  - @virgo-design/colors@0.1.3
  - @virgo-design/fonts@0.1.2

## 0.1.2

### Patch Changes

- b66c5fe: Allow compatible updates of internal library dependencies without republishing dependent packages.
  Public libraries now use caret dependency ranges and are versioned independently.
- 1466c99: Reject invalid required color values and unresolved Virgo token references without a fallback. Theme validation may now flag declarations that were previously counted as valid.
- Updated dependencies
  - @virgo-design/colors@0.1.2

## 0.1.1

### Patch Changes

- Updated dependencies:
  - @virgo-design/colors@0.1.1
  - @virgo-design/fonts@0.1.1

## 0.1.0

### Minor Changes

- d3f17a3: Add the Virgo Design libraries for React components, interaction primitives, icons, charts,
  design tokens, themes, fonts and color utilities. Include JavaScript and TypeScript entry points,
  stylesheets, SVG assets and self-hosted font resources.

### Patch Changes

- Updated dependencies [d3f17a3]
  - @virgo-design/colors@0.1.0
  - @virgo-design/fonts@0.1.0
