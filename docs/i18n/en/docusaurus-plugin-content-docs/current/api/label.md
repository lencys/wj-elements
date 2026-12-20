---
title: 'Label'
---

import Props from '@ionic-internal/component-api/v1-sk/label/props.md';
import Events from '@ionic-internal/component-api/v1-sk/label/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/label/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/label/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/label/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/label/slots.md';

<head>
  <title>Label | Element for adding descriptive text content to components</title>
  <meta
    name="description"
    content="**Label** je element, ktorý sa používa na pridávanie textového obsahu do komponentov. Label sa môže použiť napríklad vo vnútri elementov Item, Card alebo tiež v elemente Badge a ďalších."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

**Label** is an element used to add text content to components. For example, the label can be used inside the [Item](./item.md), [Card](./card.md) elements or also in the [Badge](./badge.md) element and others.

The position of the label inside the element can be inline, fixed, stacked or floating.

## When to use

Use `wje-label` when you want to solve a given UI problem consistently within the WebJET design system.

## When not to use

Do not use a component outside of its responsibility; in an unusual case, prefer to assemble multiple smaller components.

## Accessibility

Check keyboard controls, focus states, contrast and clear naming of interactive elements.

## Recommended practices

- Prefer API component over manual DOM interventions.
- Stick to design tokens and consistent naming conventions.
- Before deployment, test the component in real data scenarios.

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
