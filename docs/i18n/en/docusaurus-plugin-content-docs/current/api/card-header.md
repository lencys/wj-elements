---
title: 'Card Header'
---

import Props from '@ionic-internal/component-api/v1-sk/card-header/props.md';
import Events from '@ionic-internal/component-api/v1-sk/card-header/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/card-header/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/card-header/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/card-header/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/card-header/slots.md';

<head>
  <title>Card Header</title>
  <meta
    name="description"
    content="Element Card header je komponent navrhnutý pre použitie v kartách a slúži ako kontajner na umiestnenie príslušných nadpisov, ikon alebo iného obsahu, ktorý pomáha používateľovi rýchlo."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

The Card header element is a component designed for use in tabs and serves as a container for placing relevant headings, icons, or other content that helps the user quickly understand the context or purpose of the main content of the tab.

:::note Note
For more information on using the Card Header, navigate to the [**Card**] element documentation(./card).
:::

## When to use

Use `wje-card-header` to display content that improves the readability, scannability, or context of the information.

## When not to use

Do not use it as a substitute for structured data where precise interaction is needed.

## Accessibility

Add alternative text for images, legible contrasts and text equivalents for icons without description.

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
