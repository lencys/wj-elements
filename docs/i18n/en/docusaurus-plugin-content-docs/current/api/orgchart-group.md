---
title: 'OrgChartGroup'
---

import Props from '@ionic-internal/component-api/v1-sk/orgchart/props.md';
import Events from '@ionic-internal/component-api/v1-sk/orgchart/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/orgchart/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/orgchart/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/orgchart/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/orgchart/slots.md';

<head>
  <title>OrgChartItem | OrgChartItem</title>
  <meta
    name="description"
    content="API dokumentácia pre wje-orgchart-group vrátane odporúčaného použitia, atribútov, udalostí, metód, možností štýlovania a slotov."
  />
</head>

The `OrgChartGroup` component is used to group [OrgChartItem](./orgchart-item.md) items in the [OrgChart](./orgchart.md) organizational structure.

For more information on using OrgChartItem, go to the [**OrgChart**] element documentation page(./orgchart).

## When to use

Use `wje-orgchart-group` when the user needs to navigate the application or transition between states/screens.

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
