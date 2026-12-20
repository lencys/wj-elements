---
title: 'Col'
---

import Props from '@ionic-internal/component-api/v1-sk/col/props.md';
import Events from '@ionic-internal/component-api/v1-sk/col/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/col/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/col/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/col/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/col/slots.md';

<head>
  <title>Col | Horizontal placement of content based on screen size.</title>
  <meta
    name="description"
    content="Komponent **Col** (stĺpec) je základným stavebným prvkom Gridu a umožňuje horizontálne rozmiestniť obsah a upraviť jeho usporiadanie na základe veľkosti obrazovky."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

The **Column** (column) component is a basic building block of [Grid](./grid.md) and allows you to arrange content horizontally and adjust its layout based on screen size. It is used by adding it to the inside of the [Row](./row.md) element.

:::note Note

For more information on using **Col**, navigate to the [**Grid**] system documentation(./grid).

:::

## When to use

Use `wje-col` to compose a stable page layout with a clear content hierarchy.

## When not to use

Do not use it to solve business logic or for stateful orchestration of components.

## Accessibility

Preserve the semantics of the document (`header`, `main`, `aside`, `footer`) and the logical order of focusable elements.

## Recommended practices

- Define desktop/mobile breakpoints first and then fine-tune the details.
- Prefer consistent spacing tokens over ad-hoc margin/padding values.
- For layouts with overflow, always test keyboard navigation and readers.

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
