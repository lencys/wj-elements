---
title: 'Row'
---

import Props from '@ionic-internal/component-api/v1-sk/row/props.md';
import Events from '@ionic-internal/component-api/v1-sk/row/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/row/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/row/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/row/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/row/slots.md';

<head>
  <title>Row | Horizontal container for Grid system</title>
  <meta
    name="description"
    content="Row (Riadok) je základným prvkom responzívneho Grid systému a slúži ako horizontálny kontajner na usporiadanie a zarovnanie stĺpcov (columns)."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

Row is the basic element of a responsive [Grid](./grid.md) system and serves as a horizontal container for arranging and aligning columns ([columns](./col.md)).

:::note Note

For more information on using **Row**, navigate to the [**Grid**] system documentation(./grid).

:::

## When to use

Use `wje-row` to compose a stable page layout with a clear content hierarchy.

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
