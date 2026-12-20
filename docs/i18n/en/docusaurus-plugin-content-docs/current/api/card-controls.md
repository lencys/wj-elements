---
title: 'Card Controls'
---

import Props from '@ionic-internal/component-api/v1-sk/card-controls/props.md';
import Events from '@ionic-internal/component-api/v1-sk/card-controls/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/card-controls/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/card-controls/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/card-controls/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/card-controls/slots.md';

<head>
  <title>Card Controls</title>
  <meta
    name="description"
    content="Tento element slúži na použitie v Card Header. pre zobrazenie tlačidiel na vykonanie rôznych akcií súvisiacich s kartou."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

This element is for use in [Card Header.](./card-header.md) to display buttons to perform various card-related actions.

:::note Note
For more information on using Card Controls, navigate to the [**Card Header**] element documentation(./card-header).
:::

## When to use

Use `wje-card-controls` to display content that improves the readability, scannability, or context of the information.

## When not to use

Do not use it as a substitute for structured data where precise interaction is needed.

## Accessibility

Add alternative text for images, legible contrasts, and text equivalents for icons without descriptions.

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
