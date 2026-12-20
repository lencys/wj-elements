---
title: 'Toolbar Action'
---

import Props from '@ionic-internal/component-api/v1-sk/toolbar-action/props.md';
import Events from '@ionic-internal/component-api/v1-sk/toolbar-action/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/toolbar-action/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/toolbar-action/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/toolbar-action/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/toolbar-action/slots.md';

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

`wje-toolbar-action` groups action buttons in a toolbar and supports responsive collapsing with the `breakpoint` attribute.
Below the breakpoint, actions move into the three-dot overflow menu.
If the component already contains a custom `wje-dropdown`, overflow items are added directly to that menu and separated with `wje-divider`.
The existing dropdown is connected reliably on page load, without requiring the menu to be opened or the viewport to change.

By default, direct `wje-button` elements participate in overflow behavior.
To include another action type, mark it with `data-toolbar-action` and the component will include it in the same collapse and menu transfer mechanism.
For icon-only buttons, overflow item text is derived from `aria-label`, `title`, `label`, `data-label`, or `tooltip`.
Icons from `slot="icon-only"` or without a slot are automatically moved to `slot="start"` when copied into the menu, so overflow items stay visually aligned.

```html
<wje-toolbar-action breakpoint="md" visible-items="1">
  <wje-button tooltip="Tiles">
    <wje-icon name="grid-dots"></wje-icon>
  </wje-button>
  <wje-button tooltip="Delete">
    <wje-icon slot="icon-only" name="trash"></wje-icon>
  </wje-button>
</wje-toolbar-action>
```

## When to use

Use `wje-toolbar-action` to compose a stable page layout with a clear content hierarchy.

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
