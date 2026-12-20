---
title: Templates
---

import CodeColor from '@components/page/theming/CodeColor';
import SteppedColorGenerator from '@components/page/theming/SteppedColorGenerator';

<head>
  <title>WebJet Elements Templates | Change default themes and background colors of the application</title>
  <meta
    name="description"
    content="WebJET Elements definuje globálne dizajnové tokeny pre typografiu, povrchy, tiene aj sémantické farby, ktoré môžete prepísať vo vlastnej téme."
  />
</head>

WebJET Elements defines a default theme using global CSS tokens. You can find them mainly in the `light.css` and `dark.css` files. When creating your own theme, we recommend starting with these tokens rather than manually overwriting each component's internal stylesheet.

## What constitutes a theme

In practice, the topic consists of several layers:

1. **Global surfaces and text** - for example `--wje-background`, `--wje-color`, `--wje-border-color`.
2. **Typography and rhythm** - for example `--wje-font-family`, `--wje-font-size`, `--wje-line-height-normal`.
3. **Rohy, spacing and shadows** - for example `--wje-border-radius-medium`, `--wje-spacing-medium`, `--wje-shadow-medium`.
4. **Semantic color ranges** - for example `--wje-color-primary-1` to `--wje-color-primary-11`.
5. **Component tokens** - for example `--wje-card-background`, `--wje-input-border-color`, `--wje-button-border-radius`.

## The most important global tokens

| Token                       | Meaning of                                     |
| --------------------------- | ---------------------------------------------- |
| `--wje-background`          | Basic background of the application or section |
| `--wje-color`               | Default text colour                            |
| `--wje-border-color`        | Default border colour                          |
| `--wje-font-family`         | Primary font                                   |
| `--its-shadow-medium`       | Medium shade                                   |
| `--wje-color-primary-1..11` | Tonal range of the primary colour              |
| `--wje-color-success-1..11` | Tonal range of success colours                 |
| `--wje-color-danger-1..11`  | Tonal range of danger colours                  |

## Example of a custom theme

```css
:root {
  --wje-background: #ffffff;
  --wje-color: #111827;
  --wje-border-color: #d1d5db;

  --wje-font-family: Inter, system-ui, sans-serif;

  --wje-color-primary-1: #eef2ff;
  --wje-color-primary-9: #4f46e5;
  --wje-color-primary-11: #312e81;

  --wje-card-background: #ffffff;
  --wje-card-color: #111827;
}
```

## Recommended procedure for creating a topic

1. Start with the global tokens (`--wje-background`, `--wje-color`, `--wje-border-color`).
2. Then adjust the semantic color palettes according to the brand manual.
3. Then fine-tune the component tokens only where the global values are not sufficient.
4. Test both light and dark modes and the contrast of interactive elements.

## Graduated color generator

If you want to experiment with background tones and text, use the generator below as a tool to help you create your own theme.

<SteppedColorGenerator />
