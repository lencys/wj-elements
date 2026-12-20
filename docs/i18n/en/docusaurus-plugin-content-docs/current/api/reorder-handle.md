---
title: Reorder Handle
---

import Props from '@ionic-internal/component-api/v1-sk/reorder-handle/props.md';
import Events from '@ionic-internal/component-api/v1-sk/reorder-handle/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/reorder-handle/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/reorder-handle/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/reorder-handle/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/reorder-handle/slots.md';

<head>
  <title>Reorder Handle</title>
  <meta
    name="description"
    content="API dokumentácia pre wje-reorder-handle vrátane odporúčaného použitia, atribútov, udalostí, metód, možností štýlovania a slotov."
  />
</head>

The `ReorderHandle` is an element that adds drag-and-drop functionality to other elements, and serves as a handle for moving items in a group of elements.

## Basic use

The sample shows the reorder handle in its simplest form, as a visual grip for moving an item.

import Basic from '@site/static/usage/v1/reorder-handle/basic/index.md';

<Basic />

## Locking handle

By adding the `lock` attribute to the `ReorderHandle` element, you can block the ability to drag an item, preventing users from changing the order of items.

import Parent from '@site/static/usage/v1/reorder-handle/parent/index.md';

<Parent />

## Without dropzone (For use in menus)

Elements can be moved within their parent container without the need to explicitly define a dropzone attribute, simplifying the implementation of drag-and-drop functionality.

import Menu from '@site/static/usage/v1/reorder-handle/menu-usage/index.md';

<Menu />

## When to use

Use `wje-reorder-handle` when you want to solve a given UI problem consistently within the WebJET design system.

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
