---
title: 'ToolbarActions'
---

import Props from '@ionic-internal/component-api/v1-sk/toolbar-actions/props.md';
import Events from '@ionic-internal/component-api/v1-sk/toolbar-actions/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/toolbar-actions/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/toolbar-actions/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/toolbar-actions/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/toolbar-actions/slots.md';

<head>
  <title>ToolbarActions | Wrapper for buttons inserted into the Toolbar element</title>
  <meta
    name="description"
    content="Element ToolbarActions slúži ako obaľovací kontajner pre tlačidlá vložené do elementu Toolbar a zoskupuje tak rôzne akcie toolbaru do jedného celku."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

The ToolbarActions element serves as a wrapper for the buttons inserted into the Toolbar element and thus groups the different toolbar actions into a single unit.

`wje-toolbar-actions` supports responsive action collapsing through the `breakpoint` attribute. When actions move into the overflow menu, direct `wje-button` elements are handled automatically. Custom actions can join the same mechanism by adding the `data-toolbar-action` attribute.

When an icon-only action without visible text is moved into the overflow menu, the menu item uses a readable label from `aria-label`, `title`, `label`, `data-label`, or `tooltip`. For icon-only actions, always provide at least `aria-label` so the menu text and accessibility name are clear.

:::note
For more information on using ToolbarActions, go to the [**Toolbar**] element documentation(./toolbar).
:::

## When to use

Use `wje-toolbar-actions` to compose a stable page layout with a clear content hierarchy.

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
