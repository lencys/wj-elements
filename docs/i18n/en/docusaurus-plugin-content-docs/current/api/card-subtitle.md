---
title: 'Card Subtitle'
---

import Props from '@ionic-internal/component-api/v1-sk/card-subtitle/props.md';
import Events from '@ionic-internal/component-api/v1-sk/card-subtitle/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/card-subtitle/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/card-subtitle/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/card-subtitle/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/card-subtitle/slots.md';

<head>
  <title>Card Subtitle | Supplementary or secondary text Card</title>
  <meta
    name="description"
    content="Element Card subtitle je komponent navrhnutý na použitie v rámci elementu Card Header na zobrazenie doplnkového alebo sekundárneho textu, čím používateľovi poskytuje dodatočný kontext alebo."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

The Card subtitle element is a component designed to be used within the [Card Header](./card-header.md) element to display additional or secondary text, providing the user with additional context or information related to the main content of the card.

:::note Note
For more information on using Card Subtitle, navigate to the [**Card**] element documentation(./card).
:::

## When to use

Use `wje-card-subtitle` to display content that improves the readability, scannability, or context of the information.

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
