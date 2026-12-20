---
title: 'Thumbnail'
---

import Props from '@ionic-internal/component-api/v1-sk/thumbnail/props.md';
import Events from '@ionic-internal/component-api/v1-sk/thumbnail/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/thumbnail/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/thumbnail/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/thumbnail/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/thumbnail/slots.md';

<head>
  <title>Thumbnail | Image thumbnail component</title>
  <meta
    name="description"
    content="Thumbnail uľahčuje zobrazenie väčších obrázkov alebo iných médií zobrazením ich menšieho náhľadu. Je ho možné použiť samostatne ale aj v iných elementoch."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

Thumbnail makes it easier to view larger images or other media by displaying a smaller preview of them. It can be used alone but also in other elements.

## Basic usage

The sample shows the thumbnail as a simple thumbnail element with no other compositional relationships.

import Basic from '@site/static/usage/v1/thumbnail/basic/index.md';

<Basic />

## Use in Items

When used in [Item.](./item.md) elements, its size adjusts to the size of the parent, and its position can be specified by adding a ` slot` with a value of `start` for left positioning, or `end` for right positioning.

import Item from '@site/static/usage/v1/thumbnail/item/index.md';

<Item />

## Custom styles

The demonstration focuses on visually tweaking the thumbnail via CSS variables, not on changing its markup.

import CSSProps from '@site/static/usage/v1/thumbnail/theming/css-properties/index.md';

<CSSProps />

## When to use

Use `wje-thumbnail` to display content that improves the readability, scannability, or context of the information.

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
