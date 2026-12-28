---
title: 'Icon'
---

import Props from '@ionic-internal/component-api/v1-sk/icon/props.md';
import Events from '@ionic-internal/component-api/v1-sk/icon/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/icon/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/icon/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/icon/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/icon/slots.md';

<head>
  <title>Icon | WebJET Element for displaying icons</title>
  <meta
    name="description"
    content="Tento komponent poskytuje jednoduchý spôsob zobrazenia ikon zo sady SVG obrázkov, pričom umožňuje rôzne možnosti prispôsobenia. WebJET Elements využíva sadu ikon Tabler."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

This component provides a simple way to display icons from a set of SVG images, while allowing various customization options. WebJET Elements uses the Tabler icon set. For a list of all available icons, see [tabler-icons.io](https://tabler-icons.io/).

## Basic usage

The sample shows the use of the icon in its simplest form, i.e. as a standalone visual element with a default name.

import Basic from '@site/static/usage/v1/icon/basic/index.md';

<Basic />

## Style Outline / Filled

The sample compares outline and filled variants of the same icon to make it easier to select the appropriate style for a particular context.

import Styles from '@site/static/usage/v1/icon/style/index.md';

<Styles />

## Custom

This example changes the size, color and stroke width of the `check` icon using CSS and `::part(svg)`.

import Custom from '@site/static/usage/v1/icon/custom/index.md';

<Custom />

## SVG sources

A URL in `src` takes precedence over `name`. Use `./logo` for a relative path without an extension. A bare token like `src="logo"` falls back to `name`. The component accepts relative URLs, HTTP(S), `blob:` and `data:image/svg+xml` (UTF-8, percent-encoded or Base64). The same protocols apply to URLs returned by an alternate library.

```js
import { registerIconLibrary } from 'wj-elements';

registerIconLibrary('project', {
  resolver: (name, style) => `/icons/${style}/${name}.svg`,
});
```

```html
<wje-icon library="project" name="star" filled label="Favorite"></wje-icon>
```

The resolver receives the name `star` and variant `filled`. Without the `filled` attribute, it receives `outline`. The component loads the icon when it enters the viewport and displays only sanitized static SVG. Use shapes, paths and local references to definitions in the same SVG. Animations, HTML, embedded styles and external references are removed. A rejected URL or failed request leaves the icon empty.

The application selects sources and resolvers. Map names from API data to known icons and restrict the allowed domains using CSP `connect-src`. External servers must allow CORS reads.

## When to use

Use `wje-icon` to display content that improves the readability, scannability, or context of the information.

## When not to use

Do not use it as a substitute for structured data where precise interaction is needed.

## Accessibility

Add alternative text for images, legible contrasts and text equivalents for icons without description.

## Recommended practices

- Compress media and use lazy loading for large lists.
- Keep information priorities consistent for tabs and lists.
- Do not repeat the same information in text and icon at the same time with no added value.

## Attributes and properties

<Props />

## Events

<Events />

## Methods

<Methods />

## CSS shadow parts

<Parts />

## CSS custom variables

<CustomProps />

## Slots

<Slots />
