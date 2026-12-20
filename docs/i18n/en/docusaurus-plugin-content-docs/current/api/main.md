---
title: 'Main'
---

import Props from '@ionic-internal/component-api/v1-sk/main/props.md';
import Events from '@ionic-internal/component-api/v1-sk/main/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/main/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/main/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/main/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/main/slots.md';

<head>
  <title>Main | Element for creating layouts</title>
  <meta
    name="description"
    content="Main je prvok na tvorbu layoutov a zobrazuje sa vedľa Aside elementu. Používa sa väčšinou na zobrazenie hlavného obsahu."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

Main is a layout element and is displayed next to the [Aside](./aside.md) element. It is mostly used to display the main content.

## Examples of use

:::note
For information on using the **Main** element, navigate to the [**Layout**] documentation(./layout).
:::

## When to use

Use `wje-main` to compose a stable page layout with a clear content hierarchy.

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
