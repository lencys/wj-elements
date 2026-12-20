---
title: 'List'
---

import Props from '@ionic-internal/component-api/v1-sk/list/props.md';
import Events from '@ionic-internal/component-api/v1-sk/list/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/list/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/list/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/list/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/list/slots.md';

<head>
  <title>List | List of items display component</title>
  <meta
    name="description"
    content="Komponent List (Zoznam) sa skladá z viacerých elementov Item (položiek) a môže obsahovať text, tlačidlá, prepínače, ikony, náhľady obrázkov, a mnoho iného."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

The `List` (List) component consists of multiple [Item](./item.md) elements (items) and can contain text, buttons, toggles, icons, image thumbnails, and much more. Sheets generally contain items with the same content and group them into a larger whole.

## Basic usage

The demonstration presents the sheet as a basic container for multiple items with a uniform rhythm and indentation.

import Basic from '@site/static/usage/v1/list/basic/index.md';

<Basic />

## Nested leaf

Setting the value of the inset property to true adds a margin to the element's surroundings to create a nested list.

import Inset from '@site/static/usage/v1/list/inset/index.md';

<Inset />

## Line separation

Vlastnosť `lines` upravuje spodný okraj itemov. Nastavením tejto vlastnosti na hodnotu "`none`" sa nezobrazia žiadne okraje medzi položkami zoznamu.

import Lines from '@site/static/usage/v1/list/lines/index.md';

<Lines />

## When to use

Use `wje-list` to display content that improves the readability, scannability, or context of the information.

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

## Metódy

<Methods />

## CSS shadow parts

<Parts />

## CSS custom variables

<CustomProps />

## Sloty

<Slots />
