---
'@virgo-design/ui': patch
---

Named UI imports now load the component styles and shared token defaults automatically in CSS-aware production builds. Remove redundant global UI and token imports when upgrading from 0.1.5. The full stylesheet remains available for manual pipelines. Use `@virgo-design/ui/toast` for lazy notification views.
