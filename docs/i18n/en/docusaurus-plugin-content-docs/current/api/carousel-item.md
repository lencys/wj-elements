---
title: 'Carousel Item'
---

import Props from '@ionic-internal/component-api/v1-sk/card-title/props.md';
import Events from '@ionic-internal/component-api/v1-sk/card-title/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/card-title/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/card-title/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/card-title/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/card-title/slots.md';

<head>
  <title>Card Title | Showing card title</title>
  <meta
    name="description"
    content="Element Carousel Item je komponent navrhnutý na použitie v rámci elementu Carousel."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

The Carousel Item element is a component designed to be used within the [Carousel](./carousel.md) element.

:::note Note
For more information on using Card Title, navigate to the [**Carousel**] element documentation(./carousel)
:::

## When to use

Use `wje-carousel-item` to display content that improves the readability, scannability, or context of the information.

## When not to use

Do not use it as a substitute for structured data where precise interaction is needed.

## Accessibility

Add alternative text for images, legible contrasts and text equivalents for icons without descriptions.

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
