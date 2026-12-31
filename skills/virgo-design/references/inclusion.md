# Accessibility and localization

## Use the application's language

Trace the active locale from the application to `LocaleProvider` and to the product translation
system. Use the matching pack from `@virgo-design/ui/locale`. Inspect its exports before selecting a
pack. The built-in mappings in current releases are below.

| Application locale | UI pack |
| ------------------ | ------- |
| en-US              | `enUS`  |
| zh-CN              | `zhCN`  |
| zh-TW              | `zhTW`  |
| ja-JP              | `jaJP`  |
| ko-KR              | `koKR`  |

The provider supplies built-in UI text. The app supplies field names, validation, accessible
names, placeholders, dates, numbers, chart labels and business messages. Derive both from the
same language choice. Keep option values and data keys stable. Recompute translated column
labels, menu items, cached messages and formatters when the locale changes.

For a language switch, open a picker or drawer, switch while it is open, then inspect its
built-in controls and application text. Repeat after navigation and refresh. Check wrapping and
font fallback with long real labels. Follow the project's fallback policy for unsupported locales.

When writing Virgo Design examples or guides, verify the same interaction and accessible names
in all five locales. Keep executable API examples consistent across languages. For a consuming
application follow its own supported languages.

## Check the interaction

- Give controls programmatic labels and connect errors and descriptions. Placeholder text alone
  disappears while editing. Check the actual accessible name of icon-only actions.
- Verify keyboard access, visible focus, and the expected arrow-key behavior of grouped controls.
  Check disabled states and ensure a hover-only action has a keyboard and touch equivalent.
- Use the existing Dialog or Drawer title and description parts. Test focus entry, Tab order,
  Escape, nested menus and returning focus to the trigger. If the trigger disappears after a
  deletion, choose a logical surviving destination. Respect intentional non-modal behavior.
- Preserve a readable explanation for errors. Ensure status is understandable without color.
  Keep motion optional when the user prefers reduced motion.

For regressions, reproduce with the smallest public component composition and compare its behavior
inside the real application shell. Check portal ancestry, event interception and global styles
before replacing interaction primitives.
