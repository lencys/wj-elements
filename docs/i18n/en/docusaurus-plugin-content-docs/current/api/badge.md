---
title: 'Badge'
---

import Props from '@ionic-internal/component-api/v1-sk/badge/props.md';
import Events from '@ionic-internal/component-api/v1-sk/badge/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/badge/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/badge/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/badge/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/badge/slots.md';

<head>
  <title>Badge | Badges</title>
  <meta
    name="description"
    content="Badge sú inline-block elementy, ktoré majú informatívny charakter a zvyčajne sa zobrazujú v blízkosti iného elementu."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

Badges are inline-block elements that are informative and usually appear near another element. They are used as a notification that there are other elements associated with the element and inform the user of their number.

## Basic usage

To use the Badge component, include it in the HTML with the required attributes.

import Basic from '@site/static/usage/v1/badge/basic/index.md';

<Basic />

## List

The sample inserts the badge into a list item, where it functions as a short additional indicator, not as the main content.

import List from '@site/static/usage/v1/badge/list/index.md';

<List />

## Editing styles

### Colors

The sample compares the colour variations of the component to make it easier to select the appropriate meaning state as well as the level of visual emphasis.

import Colors from '@site/static/usage/v1/badge/theming/colors/index.md';

<Colors />

## When to use

Use `wje-badge` to display content that improves the readability, scannability, or context of the information.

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
