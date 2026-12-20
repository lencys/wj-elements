---
title: 'Layout'
---

import Props from '@ionic-internal/component-api/v1-sk/layout/props.md';
import Events from '@ionic-internal/component-api/v1-sk/layout/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/layout/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/layout/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/layout/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/layout/slots.md';

<head>
  <title>Layout | Element to easily build a page layout</title>
  <meta
    name="description"
    content="**WebJET Elements** umožňuje si jednoducho zostaviť rozvrhnutie stránok pomocou 5 základných elementov: Container, Header, Main, Aside a Footer."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

**WebJET Elements** makes it easy to compose page layouts using five basic building blocks: [Container](./container.md), [Header](./header.md), [Main](./main.md), [Aside](./aside.md), and [Footer](./footer.md). For more complex pages, you can also combine them with [Grid](./grid.md).

## Examples of use

The sample consists of a typical layout combination of header, main, aside and footer to make it clear how these building blocks combine.

import Basic from '@site/static/usage/v1/layout/basic/index.md';

<div className="xxxlarge">

<Basic />

</div>

## When to use

Use the WebJET Elements layout primitives when you need a stable page structure with a clear hierarchy of header, main content, sidebar and footer.

## When not to use

Do not use these elements to solve business logic or orchestrate application state. Their role is structure and layout.

## Accessibility

Preserve the semantics of the document (`header`, `main`, `aside`, `footer`) and the logical order of focusable elements. There should always be just one `main` content region on a page.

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
