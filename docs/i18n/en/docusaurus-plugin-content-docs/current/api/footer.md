---
title: 'Footer'
---

import Props from '@ionic-internal/component-api/v1-sk/footer/props.md';
import Events from '@ionic-internal/component-api/v1-sk/footer/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/footer/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/footer/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/footer/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/footer/slots.md';

<head>
  <title>Footer | Element for creating layouts</title>
  <meta
    name="description"
    content="Footer je súčasťou elementov určených na tvorbu layoutov a zobrazuje sa v spodnej časti obrazovky. Používa sa väčšinou na zobrazenie dodatočných informácií."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

The footer is part of the layout elements and appears at the bottom of the screen. It is mostly used to display additional information.

## Basic use

Although `wje-footer` is almost always used in a wider layout, the separate example below helps to quickly understand its place in a column layout.

import Basic from '@site/static/usage/v1/footer/basic/index.md';

<Basic />

:::note
For information on using the **Footer** element, navigate to the [**Layout**] documentation(./layout).
:::

## When to use

Use `wje-footer` to compose a stable page layout with a clear content hierarchy.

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
