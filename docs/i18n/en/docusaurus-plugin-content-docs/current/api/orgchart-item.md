---
title: 'OrgChartItem'
---

import Props from '@ionic-internal/component-api/v1-sk/orgchart-item/props.md';
import Events from '@ionic-internal/component-api/v1-sk/orgchart-item/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/orgchart-item/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/orgchart-item/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/orgchart-item/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/orgchart-item/slots.md';

<head>
  <title>OrgChartItem | OrgChartItem</title>
  <meta
    name="description"
    content="API dokumentácia pre wje-orgchart-item vrátane odporúčaného použitia, atribútov, udalostí, metód, možností štýlovania a slotov."
  />
</head>

The OrgChartItem component is used to display a single item in the organizational structure.
It can contain different types of nodes and links between them. This component is part of the [OrgChart](./orgchart.md) component, which is used to display the entire organizational structure.

For more information on using OrgChartItem, go to the [**OrgChart**] element documentation page(./orgchart).

## Virtual node

Use the `virtual` attribute when the item should act only as a structural connector. In this mode the item does not render its own card or expander, but it keeps the `child` slot so child nodes can continue in the tree without a visible intermediate tile.
The nested `wje-orgchart` is typically combined with the `flat` attribute.

## When to use

Use `wje-orgchart-item` when the user needs to navigate the application or transition between states/screens.

## When not to use

Do not use multiple parallel navigation patterns that compete with each other.

## Accessibility

Provide clear active/selected states, predictable tab order, and naming of controls.

## Recommended practices

- Keep the URL and UI state in sync to make the navigation reproducible.
- Use consistent terminology for items across menus, breadcrumb and tabs.
- For deep structures, add auxiliary context (breadcrumb, title, icons).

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
