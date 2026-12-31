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
JSDoc. Co-located Website Chinese resources override those keys without creating another API
registry or adding Chinese JSDoc to package source.

Changing only a Chinese description does not require regeneration. Changing public API facts or
English JSDoc does. `ApiReference` resolves translated descriptions and falls back to generated
English text. The locale tests compare translation keys against the generated registries and check both languages.

## Loading and presentation

Each detail feature loads its own API registry and registers the matching Chinese overrides.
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
- Each public package generates an English `docs/index.json` and `docs/README.md` during
  `prepack`. Read them from the installed directory. UI and Primitives also include the
  individual references, for example `docs/button.md`. No runtime entry point imports these files.

Treat the installed package version and its type declarations as authoritative when the website
documents a different version. Run `pnpm check:packages` to inspect the actual archives and typecheck
their examples in isolated React 18 and 19 applications. The standalone template checks validate
the installed CLI index against the template manifest.
