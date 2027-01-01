# @virgo-design/create

## 0.1.6

### Patch Changes

- 3afb7dc: Delay loading indicators by 360 ms in new Pro projects to avoid flashes during fast loads. Vite Pro templates also keep the current page visible during route transitions.

## 0.1.5

### Patch Changes

- ea55792: Use automatic UI styles in all templates. Minimal and Starter import only Virgo. Pro loads additional presets when selected and restores the saved preset before rendering the workspace.

## 0.1.4

### Patch Changes

- a884cd6: Place the UI stylesheet in a cascade layer after Tailwind's base reset and before utilities in new Minimal Tailwind projects for Next.js and Vite.
- e175276: Read the packaged guides in English, Simplified Chinese, Traditional Chinese, Japanese and Korean. UI and Primitives also include localized API and accessibility notes. The original English document paths remain available.

## 0.1.3

### Patch Changes

- be710d1: Include a versioned documentation index and offline guide in the npm archive. UI and Primitives also include a Markdown reference for each documented component with TypeScript signatures, property defaults and examples.

## 0.1.2

### Patch Changes

- 1466c99: Connect the default UI labels to the active language in new Vite and Next.js Starter projects. Existing projects can wrap their application in the UI LocaleProvider and pass the locale matching the resolved i18next language.
- 07e45f0: Offer English, Simplified Chinese, Traditional Chinese, Japanese and Korean in Pro and Starter. Search accessible Pro pages from the header with Ctrl+K or Command+K.
- Generate projects with UI, themes, tokens and charts at `0.1.2` where used, icons at `0.1.3` and fonts at `0.1.1`. Starter and Pro import all five language packs from `@virgo-design/ui/locale`.

## 0.1.1

### Patch Changes

- Update generated applications to use Virgo Design libraries at `0.1.1`, including leading icons in `SegmentedControl.Item`.
- Upgrade Next.js templates from `16.4.2` to `16.4.6` to include upstream security fixes.
