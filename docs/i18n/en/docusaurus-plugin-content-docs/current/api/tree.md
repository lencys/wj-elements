---
title: 'Tree'
---

import Props from '@ionic-internal/component-api/v1-sk/tree/props.md';
import Events from '@ionic-internal/component-api/v1-sk/tree/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/tree/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/tree/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/tree/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/tree/slots.md';

<head>
  <title>Tree: Hierarchical item display</title>
  <meta
    name="description"
    content="Element Tree umožňuje hierarchické zobrazovanie dát v stromovej štruktúre. Používa sa na vizualizáciu kategórií, súborových systémov alebo navigačných štruktúr."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

The `Tree` element allows hierarchical display of data in a tree structure. It is used to visualize categories, file systems or navigation structures. Tree contains wje-tree as the main container and wje-tree-item as the individual tree entries. Items can contain children, creating a nested hierarchy.

## Basic use

The sample represents a basic tree with nested nodes to make the default opening and hierarchy clear.

import Basic from '@site/static/usage/v1/tree/basic/index.md';

<Basic />

## Slots

The sample uses slots to add icons or secondary content at tree nodes. When the boolean `reorder` attribute is set on
`wje-tree`, direct content in the `start` slot acts as the drag handle for moving items.

import StartEndSlots from '@site/static/usage/v1/tree/slots/index.md';

<StartEndSlots />

## Reordering Items

Reordering is enabled with the `reorder` attribute on `wje-tree`. An item can be moved before the target, after the
target, or inside the target item. After a successful move, the component dispatches the `wje-tree:move` event.

The event detail contains the same core fields as `wje-reorder:change` (`from`, `to`, `order`, `orderElements`) and
adds tree-specific data that can be sent to a backend: `itemId`, `targetId`, `fromParentId`, `toParentId`, `position`,
and `orderIds`. Item and parent ids are read from the `value` attribute, falling back to `id`.

Drop indicators can be themed with CSS tokens such as `--wje-tree-item-drop-color`,
`--wje-tree-item-drop-line-width`, `--wje-tree-item-drop-border-width`, and `--wje-tree-item-drop-border-radius`.

## Multiple

The preview allows multiple tree branches to be opened at once, which is useful when comparing more distant branches.

import Multiple from '@site/static/usage/v1/tree/multiple/index.md';

<Multiple />

## Indentation indentation

For multiple nesting levels (e.g. `Deciduous` -> `Maple` -> `Field maple`), indentation is applied continuously to each open branch. This makes the third and subsequent levels legibly separated from the parent.

import Indent from '@site/static/usage/v1/tree/indent/index.md';

<Indent />

## TO DO complete tree and tree item docs

## When to use

Use `wje-tree` when the user needs to navigate the application or transition between states/screens.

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
