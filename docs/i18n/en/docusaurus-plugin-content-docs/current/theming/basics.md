---
title: The basics of customisation
sidebar_label: The Basics
---

[//]: # "import ColorPalette from '@components/page/theming/ColorPalette';"

<head>
  <title>Customization basics | Basic definitions of color and template adjustments</title>
  <meta
    name="description"
    content="WebJET Elements sa prispôsobuje najmä cez CSS premenné, vstavané svetlé/tmavé témy a CSS Shadow Parts tam, kde komponent používa Shadow DOM."
  />
</head>

WebJET Elements is designed to be customizable without interfering with the source code of the components. In practice, three layers are most commonly used:

1. **global design tokens** - for example `--wje-background`, `--wje-color`, `--wje-font-family`,
2. **component-specific variables** - for example `--wje-button-border-color`,
3. **CSS Shadow Parts** - if the component renders internal content in the Shadow DOM and exposes `part` attributes.

The package also includes ready-made `light.css`, `dark.css` and `styles.css` files, so you can choose whether to use the default themes or build on them with your own overrides.

## Paints

Components use a set of semantic colors, such as `primary`, `complete`, `success`, `warning`, `danger`, and `info`. These colors are defined via global CSS tokens and their tonal ranges.

## CSS Variables

WebJET Elements uses <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_variables" target="_blank" rel="noopener noreferrer">CSS variables</a> for most styles. This allows you to centrally change the visual appearance of the entire application and individual components. For more, see [CSS Variables](css-variables.md).

## CSS Shadow Parts

If a component uses <a href="https://developer.mozilla.org/en-US/docs/Web/Web_Components/Using_shadow_DOM" target="_blank" rel="noopener noreferrer">Shadow DOM</a>, internal nodes cannot be styled externally by default. However, if the component exposes a `part`, you can use the `::part()` pseudo-element to modify specific internal parts. See [CSS Shadow Parts](css-shadow-parts.md) for details.
