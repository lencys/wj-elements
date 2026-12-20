---
title: 'Item'
---

import Props from '@ionic-internal/component-api/v1-sk/item/props.md';
import Events from '@ionic-internal/component-api/v1-sk/item/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/item/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/item/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/item/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/item/slots.md';

<head>
  <title>Item | Blocks List element with diverse content</title>
  <meta
    name="description"
    content="Komponenty Item sú bloky, ktoré môžu obsahovať rôzne typy obsahu vrátane textu, ikon, avatarov, obrázkov, inputov a iných štandardných alebo custom elementov."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

Item components are blocks that can contain various types of content, including text, icons, avatars, images, inputs, and other standard or custom elements. Item elements are usually found inside [List](./list.md) elements.

## Basic usage

The sample shows the most common form of `wje-item`, i.e. a single content line with the default layout and no additional variations.

import Basic from '@site/static/usage/v1/item/basic/index.md';

<Basic />

## Separation lines

The `lines` attribute controls how the bottom separation of an item is rendered. This is especially useful in lists where you need a more subtle or, conversely, more pronounced visual separation of content.

import Lines from '@site/static/usage/v1/item/lines/index.md';

<Lines />

## Use with images

The demo combines an item with a medium to make it clear how an image or thumbnail and text content work side by side.

import Media from '@site/static/usage/v1/item/media/index.md';

<Media />

## Use with buttons

The sample adds action buttons to the item, so you can see the recommended pattern for a line that also has quick actions.

import Buttons from '@site/static/usage/v1/item/buttons/index.md';

<Buttons />

## Use with icons

The demonstration focuses on working with icons in the item and how to align them legibly with text and additional content.

import Icons from '@site/static/usage/v1/item/icons/index.md';

<Icons />

## When to use

Use `wje-item` to display content that improves the readability, scannability, or context of the information.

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
