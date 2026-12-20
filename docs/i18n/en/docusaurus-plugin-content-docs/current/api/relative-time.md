---
title: 'Relative Time'
---

import Props from '@ionic-internal/component-api/v1-sk/relative-time/props.md';
import Events from '@ionic-internal/component-api/v1-sk/relative-time/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/relative-time/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/relative-time/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/relative-time/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/relative-time/slots.md';

<head>
  <title>Reorder | ion-reorder: Drag and Drop Icon to Reorder Items</title>
  <meta
    name="description"
    content="Komponent RelativeTime je element slúžiaci na zobrazenie relatívneho času na základe vloženého dátumu. Vypočíta a zobrazí relatívny časový rozdiel medzi aktuálnym dátumom a zadaným dátumom."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

The RelativeTime component is an element used to display the relative time based on the inserted date. Calculates and displays the relative time difference between the current date and the specified date. The relative time format is localized based on the language of the user's browser.

## Basic usage

The sample shows the basic output of the relative time component, i.e. the conversion of a date to relative time text.

import Basic from '@site/static/usage/v1/relative-time/basic/index.md';

<Basic />

## When to use

Use `wje-relative-time` to display content that improves the readability, scannability, or context of the information.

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
