---
title: 'Card'
---

import Props from '@ionic-internal/component-api/v1-sk/card/props.md';
import Events from '@ionic-internal/component-api/v1-sk/card/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/card/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/card/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/card/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/card/slots.md';

<head>
  <title>Card | Card format container</title>
  <meta
    name="description"
    content="Element **Card** je flexibilný a rozšíriteľný kontajner formátu karty. Umožňuje zobraziť širokú škálu obsahu a skladá sa z hlavičky CardHeader a hlavnej časti CardContent."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

The **Card** element is a flexible and expandable card format container. It allows you to view a wide range of content and consists of a [CardHeader](./card-header.md) and a [CardContent](./card-content.md) header.

## Basic usage

The sample represents the most common card composition: header, content, and natural indentation. It's a good start for information or presentation blocks.

import Basic from '@site/static/usage/v1/card/basic/index.md';

<Basic />

## Separator

The separator property is used to display a horizontal separator in the Card Header element.

import Separator from '@site/static/usage/v1/card/separator/index.md';

<Separator />

## Card with picture

The preview adds visual content to the card, so you can see how the combination of media and text content behaves in one block.

import Media from '@site/static/usage/v1/card/media/index.md';

<Media />

## Card with list

The sample uses the card as a wrapper for more compact list content. It is suitable for reports that need to remain visually grouped.

import List from '@site/static/usage/v1/card/list/index.md';

<List />

## Card with shares

If a card needs to contain primary or secondary actions, keep them in one visual group right in the card content.

import Buttons from '@site/static/usage/v1/card/buttons/index.md';

<Buttons />

## Editing styles

### Preset color variants of the element Card

The `color` property adjusts the background and border color of the card. Setting this value will change the button color to one of the colors in the preset color palette. By default, the element has a `primary` background.

import Colors from '@site/static/usage/v1/card/theming/colors/index.md';

<Colors />

### CSS custom variables

The demonstration focuses on the visual debugging of the tab via CSS variables. It is useful when you want to change the appearance without affecting the HTML structure.

import CssProperties from '@site/static/usage/v1/card/theming/css-properties/index.md';

<CssProperties />

```html
<wje-card id="custom">
  <wje-card-header>
    <wje-card-subtitle>Subtitle</wje-card-subtitle>
    <wje-card-title>Title</wje-card-title>
  </wje-card-header>
  <wje-card-content> Lorem ipsum dolor sit amet, consectetur adipiscing elit. </wje-card-content>
</wje-card>
<style>
  #custom {
    --wje-card-margin-top: 1rem;
    --wje-card-margin-bottom: 1rem;
    --wje-card-margin-inline: 1rem;
    --wj-color-contrast: #f0f;
    --wje-card-border-color: #000;
    --wj-border-size: 2px;
    --background-color: #000 !important;
    --wj-font-size: 0.8rem;
    --wj-border-radius: 0;
  }
</style>
```

## When to use

Use `wje-card` to display content that improves the readability, scannability, or context of the information.

## When not to use

Do not use it as a substitute for structured data where precise interaction is needed.

## Accessibility

Add alternative text for images, legible contrasts and text equivalents for icons without captions.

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
