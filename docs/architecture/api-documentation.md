# API documentation generation

Website API references are generated from the public TypeScript surfaces in
`@virgo-design/ui` and `@virgo-design/primitives`. The
[generator](../../scripts/generate-api-docs.mjs) owns API facts; Website owns their presentation.

## Canonical source

Public `*.types.ts` files and their English JSDoc define prop names, required state, signatures,
descriptions and `@default` values. Update those declarations when an API changes. Do not maintain
handwritten prop tables in architecture documents or edit generated output directly.

React/DOM inherited attributes remain in the exported signature but are omitted from property rows.
Virgo-specific inherited primitive props are included. Component and Primitive detail routes render
their own generated registry through the shared `ApiReference` component.

## Workflow

After changing public types or JSDoc, run from the repository root:

```bash
pnpm gen:api-docs
pnpm check:api-docs
```

The generator writes these files under `apps/website/src/generated/`:

| File                                   | Purpose                                  |
| -------------------------------------- | ---------------------------------------- |
| `component-api-reference.generated.ts` | UI declaration and property facts        |
| `primitive-api-reference.generated.ts` | Primitive declaration and property facts |
| `api-reference.generated.ts`           | Re-export barrel for the fact registries |

Commit regenerated output with its source change. If generated imports or output structure need
to change, update the generator and regenerate. `pnpm check:api-docs` compares every output with
canonical source without rewriting it; `pnpm all` includes this check.

## Localization

Generated declarations and properties carry stable `descriptionTranslationKey` values in
`components.<slug>.api.*` or `primitives.<slug>.api.*`. English descriptions come from canonical
JSDoc. The website provides the same keys in Simplified Chinese, Traditional Chinese, Japanese
and Korean. Changes to public API facts or English JSDoc require regeneration. Translated copy
can change independently. Locale tests check translation keys against the generated registries.

## Loading and presentation

Each detail feature loads its own API registry and registers the corresponding translations.
English uses the descriptions already present in that registry. The initial translation bundle
contains neither API registry.

Surface owns declaration frames; Table owns table semantics, internal separators and a named
scroll viewport. Website styles own content geometry and typography. Presentation changes do not
change API facts or require another generator. See [Website maintenance](website-maintenance.md)
for composition and example ownership.

## Static pages and offline references

The [documentation scripts](../../scripts/docs/) read the same generated registries, route lists,
locale resources and working examples as the React site. Run `pnpm build:tokens` and then
`pnpm --filter @virgo-design/website build` to generate the public files in `apps/website/dist`.
English uses unprefixed routes. Other languages use their locale as the first URL segment.
Standalone examples have their own preview URLs and stay out of the sitemap.

- `/llms.txt` links to English guides and individual references. `/llms-full.txt` combines them.
- `/docs/index.json` lists package versions and page URLs. Markdown starts at
  `/docs/getting-started.md`. A translated reference such as `/docs/ja-JP/components/button.md`
  corresponds to `/ja-JP/components/button`.
- The website also emits `/docs/{locale}/index.json` for zh-CN, zh-TW, ja-JP and ko-KR. Each
  links to the corresponding localized pages and the generator guide.
- Each public package generates a versioned `docs/index.json` during `prepack`. Its `guides` map
  links to five Markdown guides. UI and Primitives add a `translations` map per page. The
  original English paths (`docs/README.md`, `docs/button.md`) still work alongside files such as
  `docs/button.ja-JP.md`. No runtime entry point imports these files.
- Update [guide translations](../../scripts/docs/guides.mjs) with the package README. All five
  languages share executable snippets and type signatures. UI accessibility notes reuse the
  corresponding primitives where available. Add notes for UI-only components to
  [accessibility.mjs](../../scripts/docs/accessibility.mjs).

Treat the installed package version and its type declarations as authoritative when the website
documents a different version. Run `pnpm check:packages` to inspect the actual archives and typecheck
their examples in isolated React 18 and 19 applications. The standalone template checks validate
the installed CLI index against the template manifest.
