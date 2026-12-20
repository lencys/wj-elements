---
title: 'Container'
---

import Props from '@ionic-internal/component-api/v1-sk/container/props.md';
import Events from '@ionic-internal/component-api/v1-sk/container/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/container/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/container/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/container/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/container/slots.md';

<head>
  <title>Container | Key element for creating layouts</title>
  <meta
    name="description"
    content="Container je kľúčový prvok Layoutu, ktorý sa používa na obalenie obsahu stránky. Je navrhnutý tak, aby poskytoval konzistentné rozstupy, odsadenia a zarovnania elementov, ktoré sa v ňom."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

Container is a key Layout element that is used to wrap the content of a page. It is designed to provide consistent spacing, offsets and alignment of the elements within it to ensure proper display and also to adapt to different devices and screen sizes.

:::note
For information on using the **Container** element, navigate to the [**Layout**] documentation(./layout).
:::

## When to use

Use `wje-container` to compose a stable page layout with a clear content hierarchy.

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
