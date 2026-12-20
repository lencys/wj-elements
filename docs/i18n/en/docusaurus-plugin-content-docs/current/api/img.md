---
title: 'Image'
---

import Props from '@ionic-internal/component-api/v1-sk/image/props.md';
import Events from '@ionic-internal/component-api/v1-sk/image/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/image/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/image/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/image/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/image/slots.md';

<head>
  <title>Image Element | Image Display Element</title>
  <meta
    name="description"
    content="Element Image slúži na zobrazovanie obrázkov. Pridáva obrázkom funkciu lazyload a počas načítavania zobrazuje zástupnú ikonu (loader) v podobe animovaného obrázka."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

The Image element is used to display images. Adds lazyload function to images and displays a placeholder icon (loader) in the form of an animated image during loading.

It uses the Intersection Observer API, so it only loads images when they are visible in the browser window. This reduces network load and improves site performance.

## Disable Lazy Loading

If you need the image to render immediately, add the `no-lazy` attribute or set the `noLazy` property. The component will not create an `IntersectionObserver`, skips the loader, and applies the real `src` during render.

```html
<wje-img no-lazy src="/assets/hero.png" alt="Hero image"></wje-img>
```

## Loader and base path

In lazy mode, the component displays a loader before loading the image. When
the `loader` attribute is not set, it loads `assets/img/image-loader.gif` from
the library base path. If you host the `dist/` directory at a custom location,
configure the base path and deploy its `assets` subdirectory as well:

```js
import { setBasePath } from 'wj-elements';

setBasePath('/vendor/wj-elements/dist');
```

The default loader is then loaded from
`/vendor/wj-elements/dist/assets/img/image-loader.gif`. An explicit `loader`
attribute is used unchanged, so it can point to a custom asset:

```html
<wje-img
  src="/assets/profile-photo.jpg"
  loader="/assets/loaders/image.gif"
  alt="Profile photo"
></wje-img>
```

The `no-lazy` attribute skips the loader entirely.

## Basic Usage

The sample shows the image in the simplest mode, i.e. without fallback logic and additional scenarios.

import Basic from '@site/static/usage/v1/img/basic/index.md';

<Basic />

## Fallout

The `Fallout` attribute specifies the action to be taken in the event of an error when loading the image. Možné hodnoty sú `delete` (odstráni sa obrázok) alebo `log` (vypíše chybu do konzoly).

### Fallout - Delete (delete)

The `fallout` attribute with the value `"delete"` causes the element to be removed if an error occurred while loading the image.

import FalloutDelete from '@site/static/usage/v1/img/fallout-delete/index.md';

<FalloutDelete />

### Fallout - Log

The `fallout` attribute with value `"log"` causes the element to be removed if an error occurred while loading the image.

import FalloutLog from '@site/static/usage/v1/img/fallout-log/index.md';

<FalloutLog />

## When to use

Use `wje-img` to display content that improves the readability, scannability, or context of the information.

## When not to use

Do not use it as a substitute for structured data where precise interaction is needed.

## Accessibility

Add alternative text for images, legible contrasts and text equivalents for icons without descriptions.

## Recommended practices

- Compress media and use lazy loading for large lists.
- Keep information priorities consistent for tabs and lists.
- Do not repeat the same information in text and icon at the same time without adding value.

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
