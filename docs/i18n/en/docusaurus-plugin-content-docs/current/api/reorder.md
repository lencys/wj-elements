---
title: 'Reorder'
---

import Props from '@ionic-internal/component-api/v1-sk/reorder/props.md';
import Events from '@ionic-internal/component-api/v1-sk/reorder/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/reorder/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/reorder/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/reorder/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/reorder/slots.md';

<head>
  <title>Reorder</title>
  <meta
    name="description"
    content="API dokumentácia pre wje-reorder vrátane odporúčaného použitia, atribútov, udalostí, metód, možností štýlovania a slotov."
  />
</head>

`Reorder` is a component that allows you to use the Drag&Drop functionality to reorder the `ReorderItem` items in a group.

## Basic usage

The sample represents basic moving of items in a single list without additional restrictions or drop zones.

import Basic from '@site/static/usage/v1/reorder/basic/index.md';

<Basic />

## Attribute Disabled

The `disabled` attribute is used to disable the ability to reorder items within a `Reorder`. When this attribute is set, the user will not be able to drag items to change their order.

import Disabled from '@site/static/usage/v1/reorder/disabled/index.md';

<Disabled />

## Handle for pulling

By adding an item to the `handle` slot of the [**ReorderItem**](./reorder-item.md) item, you can define a specific area that will serve as a handle for dragging and rearranging items. This allows users to interact more intuitively when reordering items.

import Handle from '@site/static/usage/v1/reorder/handle/index.md';

<Handle />

## Attribute Reverse - Reverse order

The `reverse` attribute is used to change the direction of reordering items within a `Reorder`.

import Reverse from '@site/static/usage/v1/reorder/reverse/index.md';

<Reverse />

## Drop Zones

DropZone is a component that represents a zone intended for rearranging content.

import DropZones from '@site/static/usage/v1/reorder/drop-zones/index.md';

<DropZones />

## When to use

Use `wje-reorder` when you want to solve a given UI problem consistently within the WebJET design system.

## When not to use

Do not use a component outside of its responsibility; in an atypical case, prefer to assemble multiple smaller components.

## Accessibility

Check keyboard controls, focus states, contrast and clear naming of interactive elements.

## Recommended practices

- Prefer API component over manual DOM interventions.
- Stick to design tokens and consistent naming conventions.
- Before deployment, test the component in real data scenarios.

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
