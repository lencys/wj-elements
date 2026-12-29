---
title: Reorder Item
---

import Props from '@wje-internal/component-api/v1/reorder-item/props.md';
import Events from '@wje-internal/component-api/v1/reorder-item/events.md';
import Methods from '@wje-internal/component-api/v1/reorder-item/methods.md';
import Parts from '@wje-internal/component-api/v1/reorder-item/parts.md';
import CustomProps from '@wje-internal/component-api/v1/reorder-item/custom-props.md';
import Slots from '@wje-internal/component-api/v1/reorder-item/slots.md';

<head>
  <title>Reorder Item</title>
  <meta
    name="description"
    content="API dokumentácia pre wje-reorder-item vrátane odporúčaného použitia, atribútov, udalostí, metód, možností štýlovania a slotov."
  />
</head>

The `Reorder Item` is a component for use in the `Reorder` element and represents one of the repositioning items within an item group.

:::note

For more information on using `Reorder Item`, go to the [**Reorder**] item documentation(./reorder).

:::

## When to use

Use `wje-reorder-item` when you want to solve a given UI problem consistently within the WebJET design system.

## When not to use

Do not use a component outside of its responsibility; in an atypical case, prefer to assemble multiple smaller components.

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
