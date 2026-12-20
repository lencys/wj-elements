---
title: 'Header'
---

import Props from '@ionic-internal/component-api/v1-sk/header/props.md';
import Events from '@ionic-internal/component-api/v1-sk/header/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/header/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/header/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/header/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/header/slots.md';

<head>
  <title>Header | Element for creating layouts</title>
  <meta
    name="description"
    content="Header je súčasťou elementov určených na tvorbu layoutov a zobrazuje sa v hornej časti. Používa sa väčšinou na zobrazenie navigácie, loga a pod."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

The header is part of the layout elements and is displayed at the top. It is mostly used to display navigation, logos, etc.
When the header is sticky, its layer order is controlled with the `--wje-header-z-index` CSS variable so it can work alongside overlay components and mobile panels.

## Basic use

The separate sample below shows the header in the simplest vertical layout with the main content below it.

import Basic from '@site/static/usage/v1/header/basic/index.md';

<Basic />

:::note
For information on using the **Header** element, navigate to the [**Layout**] documentation(./layout).
:::

## When to use

Use `wje-header` to compose a stable page layout with a clear content hierarchy.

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
