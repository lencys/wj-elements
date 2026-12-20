---
title: 'Masonry'
---

import Props from '@ionic-internal/component-api/v1-sk/masonry/props.md';
import Events from '@ionic-internal/component-api/v1-sk/masonry/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/masonry/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/masonry/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/masonry/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/masonry/slots.md';

<head>
  <title>Masonry | Creates a responsive 'Masonry' layout of child elements</title>
  <meta
    name="description"
    content="Komponent Masonry vytvára responzívne &quot;Masonry&quot; rozvrhnutie podriadených prvkov, ktoré sú dynamicky usporiadané do stĺpcov na základe zadaných atribútov."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

The Masonry component creates a responsive "Masonry" layout of child elements that are dynamically arranged into columns based on specified attributes. Supports customizing the number of columns, maximum column width, element spacing, and debouncing to optimize performance.

## Basic usage

The sample shows the basic masonry composition without further constraints to show how the elements naturally fit into the columns.

import Basic from '@site/static/usage/v1/masonry/basic/index.md';

<Basic />

## Maximum width of columns

Use the `max-col-width` attribute to limit the width of the columns to the specified value.

import MaxColWidth from '@site/static/usage/v1/masonry/max-col-width/index.md';

<MaxColWidth />

## The Gap

Use the `gap` attribute to specify the width of the gap between columns in pixels.

import Gap from '@site/static/usage/v1/masonry/gap/index.md';

<Gap />

## When to use

Use `wje-masonry` to compose a stable page layout with a clear content hierarchy.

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
