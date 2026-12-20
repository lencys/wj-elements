---
title: 'Card Content'
---

import Props from '@ionic-internal/component-api/v1-sk/card-content/props.md';
import Events from '@ionic-internal/component-api/v1-sk/card-content/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/card-content/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/card-content/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/card-content/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/card-content/slots.md';

<head>
  <title>Card Header</title>
  <meta
    name="description"
    content="Tento element slúži na použitie v karte pre umiestnenie primárneho obsahu karty."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

This element is for use in the tab to hold the primary contents of the tab.

:::note Note

For more information on using Card Content, navigate to the [**Card**] element documentation(./card).

:::

## When to use

Use `wje-card-content` to display content that improves the readability, scannability, or context of the information.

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
