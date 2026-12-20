---
title: 'Card Title'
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
    content="Element Card Title je komponent navrhnutý na použitie v rámci elementu Card Header a zobrazuje názov karty, čím používateľovi umožňuje rýchlo identifikovať jej predmet alebo obsah."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

The Card Title element is a component designed for use within the [Card Header](./card-header.md) element and displays the title of the card, allowing the user to quickly identify its subject or contents.

:::note Note
For more information on using Card Title, navigate to the [**Card**] element documentation(./card).
:::

## When to use

Use `wje-card-title` to display content that improves the readability, scannability, or context of the information.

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
