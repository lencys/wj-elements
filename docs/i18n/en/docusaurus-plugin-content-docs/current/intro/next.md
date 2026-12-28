---
title: Next steps
---

<head>
  <title>Next Steps | Development with WebJET Elements</title>
  <meta
    name="description"
    content="Pokračujte po inštalácii odporúčanými krokmi pre implementáciu WebJET Elements."
  />
</head>

## Next steps for developers

After installation, proceed as follows:

1. Load WebJET styles and component package in the application entry point.
2. Select the pilot screen and replace one existing UI block with WebJET components.
3. Set common themes and tokens (colors, spacing, typography) before a wider rollout.
4. Add component tests for interaction states and accessibility.

## Handling user and API data {#content-safety}

**Plain text** needs no HTML encoding. Tags appear literally in Dialog and Toast `headline`, Textarea `label`, the Select `placeholder` in multiple mode, OrgChartGroup `title` and the [Kanban](../api/kanban.md) fields `body` and `status.name`.

**Formatted HTML** is supported in [Tooltip](../api/tooltip.md) `content` and `beforeShow()` results and in strings passed to [Stepper](../api/stepper.md) `renderStepContent()`. DOMPurify preserves basic formatting, lists, tables, links, images and the `wje-badge`, `wje-icon`, `wje-img` and `wje-status` elements. It removes embedded styles, event handler attributes and form controls.

**Templates and DOM nodes** belong to the application. The library trusts strings from `WJElement.draw()` and `renderSkeleton()`, the [Infinite Scroll](../api/infinite-scroll.md) template structure, slot content and nodes from custom renderers. Use `{{user.name}}` in templates and assign values with `textContent` in custom renderers. When migrating, move formatting from data into the template and create interactive elements with DOM methods.

### URLs and sources

Components that validate URLs accept relative addresses on HTTP(S) pages and HTTP(S) URLs without embedded credentials.

| Destination | Additional supported sources |
| --- | --- |
| API requests and file uploads | None |
| Links | `mailto:`, `tel:` |
| Images | `blob:` and data URLs for PNG, JPEG, GIF, WebP, AVIF, BMP and ICO |
| [Icons](../api/icon.md) | `blob:` and `data:image/svg+xml` |

Alternate icon libraries also use sanitized static SVG. Animations, embedded styles and external references in SVG are removed. Set colors using `fill` and `stroke` attributes or `::part(svg)`.

The application selects allowed domains, API endpoints and icon resolvers. Restrict CSP `connect-src` for API requests and icon fetches and `img-src` for images. The server must check permissions, form values, file contents and file sizes.

## Recommended beginnings

- Basic package setup and integration: [Installing WebJET Elements](./install.md)
- Preparing the environment and toolchain: [Configuring the environment](./environment.md)
- Migration Planning Component Catalog: [Components](/components)
