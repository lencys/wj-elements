---
title: 'Toolbar'
---

import Props from '@ionic-internal/component-api/v1-sk/toolbar/props.md';
import Events from '@ionic-internal/component-api/v1-sk/toolbar/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/toolbar/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/toolbar/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/toolbar/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/toolbar/slots.md';

<head>
  <title>Toolbar | Flexible container designed to display different content in an organized way</title>
  <meta
    name="description"
    content="Element Toolbar je flexibilný kontajner určený na zobrazovanie rôzneho obsahu organizovaným spôsobom, ktorý sa zvyčajne používa v hornej časti webových aplikácií alebo stránok."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

The Element Toolbar is a flexible container designed to display a variety of content in an organized manner, typically used at the top of web applications or pages. It may contain buttons, navigation, search box, and more. It supports content alignment and can also be glued to the top of the screen.

Part of the Toolbar is the [ToolbarActions](../toolbar-actions) element, which groups various actions in the form of buttons into a single unit.

## Basic usage

The sample represents a basic toolbar with a default composition of content and controls.

import Basic from '@site/static/usage/v1/toolbar/basic/index.md';

<Basic />

## Dynamic breadcrumbs

The sample consists of a toolbar from a dynamically generated breadcrumb trail, which is useful for context-dependent navigation.

import DynamicBreadcrumbs from '@site/static/usage/v1/toolbar/dynamic-breadcrumbs/index.md';

<DynamicBreadcrumbs />

## Dynamic action

The sample switches breadcrumbs and actions according to the available width. `wje-breadcrumbs` can collapse the middle of the trail below a breakpoint, and `wje-toolbar-action` moves buttons into an overflow menu.

import DynamicAction from '@site/static/usage/v1/toolbar/dynamic-action/index.md';

<DynamicAction />

## Outer Spacing

Toolbar has dedicated CSS variables for outer spacing: `--wje-toolbar-margin-inline` and `--wje-toolbar-margin-block`. Use them when you need to adjust the area around the toolbar without changing its internal padding or action layout.

```css
wje-toolbar.compact {
  --wje-toolbar-margin-block: 0 0.5rem;
  --wje-toolbar-margin-inline: 0;
}
```

## Slot alignment

The `start` and `end` slots are flex rows.
Content in `start` can grow and shrink and uses `min-width: 0` so breadcrumbs or long text can truncate correctly.
Content in `end` stays aligned to the right and keeps a stable width for actions.

## When to use

Use `wje-toolbar` to compose a stable page layout with a clear content hierarchy.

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
