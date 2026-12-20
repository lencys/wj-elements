---
title: 'Panel'
---

import Props from '@ionic-internal/component-api/v1-sk/panel/props.md';
import Events from '@ionic-internal/component-api/v1-sk/panel/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/panel/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/panel/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/panel/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/panel/slots.md';

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

The page for `wje-panel` has been automatically updated so that the documentation covers the current version of the components.
Detailed instructions for use and recommendations will be added in the next content phase.

## When to use

Use `wje-panel` to compose a stable page layout with a clear content hierarchy.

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
