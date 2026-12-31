# Shared Pro sources

Keep framework-independent domain models, DTOs, pure utilities and their tests in `src`.
Each Pro application has a local entry at the same path under its own `src`. It re-exports the shared
module or imports the shared test. The six apps keep their own framework, routing, styles,
server boundaries and storage adapters.

Use relative imports within a feature and the existing `@/` aliases for other application layers. Importing a Pro app here would couple the other
variants to its dependencies. During `pnpm build:cli`, the exporter verifies each local entry
and replaces it in the generated project with its shared source. Consumers receive normal
TypeScript files with no extra workspace dependency.

The fixture data in `src/mock/fixtures` is independent of HTTP and avatar assets. Next.js
uses server-only entries in `src/server/demo/fixtures`. The exporter retains that guard in
each standalone Next.js implementation. Vite keeps the fixtures in the browser mock layer.
