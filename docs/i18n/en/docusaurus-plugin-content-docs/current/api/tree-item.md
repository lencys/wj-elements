---
title: 'Tree Item'
---

<!-- import Props from '@ionic-internal/component-api/v1-sk/tree-item/props.md';
import Events from '@ionic-internal/component-api/v1-sk/tree-item/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/tree-item/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/tree-item/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/tree-item/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/tree-item/slots.md'; -->

<head>
  <title>Tree Item: Tree item</title>
  <meta
    name="description"
    content="Tree Item (wje-tree-item) element predstavuje jednotlivú položku v rámci Tree komponentu. Môže obsahovať text, ikony alebo ďalšie vnorené položky, čím umožňuje vytvárať hierarchické."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

The Tree Item (wje-tree-item) element represents a single item within the Tree component. It can contain text, icons or other nested items, allowing you to create hierarchical structures.

:::note Note

See the [Tree](./tree.md) documentation for complete tree examples.

:::

## Reordering And Styling

When the parent `wje-tree` uses the `reorder` attribute, direct content assigned to the `start` slot is used as the
drag handle. The `wje-tree-item` then renders drop state through internal tree classes and row pseudo-elements,
without requiring `data-*` attributes.

Colors, borders, and drop indicators are controlled through theme tokens. Default values live in `light.css`; `dark.css`
only overrides color tokens. For local customization, use tokens such as `--wje-tree-item-drop-color`,
`--wje-tree-item-border-radius`, `--wje-tree-item-border-width`, `--wje-tree-item-drop-line-width`, or
`--wje-tree-item-drop-border-radius`.

## When to use

Use `wje-tree-item` when the user needs to navigate the application or transition between states/screens.

## When not to use

Do not use multiple parallel navigation patterns that compete with each other.

## Accessibility

Provide clear active/selected states, predictable tab order, and naming of controls.

## Recommended practices

- Keep the URL and UI state in sync to make the navigation reproducible.
- Use consistent item terminology across menus, breadcrumb and tabs.
- For deep structures, add auxiliary context (breadcrumb, title, icons).
- For 3+ nesting levels, fine-tune the indentation via `--wje-tree-item-indent` to make the levels visually unambiguous.

## Attributes and properties

<!-- <Props /> -->

## Events

<!-- <Events /> -->

## Methods

<!-- <Methods /> -->

## CSS shadow parts

The rule `.tree-toggle-end wje-tree-item::part(toggle) { order: 1; }` places the expand and collapse control at the end of the row, after any actions in the `end` slot. The control is empty on leaf items. Click the control on the right to expand the folder in the example.

import TogglePosition from '@site/static/usage/v1/tree/toggle/index.md';

<TogglePosition />

## CSS custom variables

<!-- <CustomProps /> -->

## Slots

<!-- <Slots /> -->
