---
title: 'Chip'
---

import Props from '@ionic-internal/component-api/v1-sk/chip/props.md';
import Events from '@ionic-internal/component-api/v1-sk/chip/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/chip/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/chip/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/chip/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/chip/slots.md';

<head>
  <title>Chip | Small universal visual block</title>
  <meta
    name="description"
    content="Komponent Chip je univerzálny element, ktorý predstavuje malý vizuálny blok obsahujúci rôzne ďalšie elementy, ako napríklad avatary, text a ikony."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

The Chip component is a universal element that is a small visual block containing various other elements such as avatars, text and icons. It offers options to customize colors, states and more.

## Basic use

The sample shows the chip in its simplest form as a short label or filter without any other extras.

import Basic from '@site/static/usage/v1/chip/basic/index.md';

<Basic />

## Inserting other elements

It is also possible to display other elements in the chip element, for example **avatar**, **label**, and **icon** elements.
Put leading content in `slot="start"`, keep the main text in the default slot, and put trailing content in `slot="end"`.
This markup keeps icons, avatars, long text, and the remove button in a stable row without overlap.

import SlotExample from '@site/static/usage/v1/chip/slots/index.md';

<SlotExample />

## Styling

### Color variants

The preview compares chip color variations to make it easier to select the appropriate style for labels, filters, or states.

import Colors from '@site/static/usage/v1/chip/theming/colors/index.md';

<Colors />

### Styling with CSS custom properties

The demo focuses on modifying the appearance of the chip via CSS variables instead of changing the markup or API.

import CSSProps from '@site/static/usage/v1/chip/theming/css-properties/index.md';

<CSSProps />

## When to use

Use `wje-chip` to display content that improves the readability, scannability, or context of the information.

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
