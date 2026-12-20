---
title: 'SplitView'
---

import Props from '@ionic-internal/component-api/v1-sk/split-view/props.md';
import Events from '@ionic-internal/component-api/v1-sk/split-view/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/split-view/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/split-view/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/split-view/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/split-view/slots.md';

<head>
  <title>SplitView | individual options within the Select component</title>
  <meta
    name="description"
    content="Element Split view je všestranný komponent, ktorý umožňuje vytvoriť delené zobrazenie s dvoma alebo viacerými sekciami."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

The Split view element is a versatile component that allows you to create a split view with two or more sections. Provides a divider slider that allows you to dynamically resize sections. Two orientations are supported - vertical and horizontal, and nesting another SplitView to create more complex views.

## Basic usage

The sample represents split-view in its default split to make clear the behavior of two panels side by side.

import Basic from '@site/static/usage/v1/split-view/basic/index.md';

<Basic />

## Vertical SplitView

Two orientations are supported. Add the `vertical` attribute to display a vertical SplitView.

import Vertical from '@site/static/usage/v1/split-view/vertical/index.md';

<Vertical />

## Min/Max

Adding the `min` and `max` properties with values `"0"` to `"100"` will limit the range of motion of the separator.

import MinMax from '@site/static/usage/v1/split-view/min-max/index.md';

<MinMax />

## Disabled

Adding the `disabled` attribute disables the ability to scroll the separator.

import Disabled from '@site/static/usage/v1/split-view/disabled/index.md';

<Disabled />

## Nested SplitView

By nesting another SplitView, more complex views can be created.

import Split from '@site/static/usage/v1/split-view/split/index.md';

<Split />

## Editing styles

The demonstration focuses on custom split-view visuals, especially when you need to customize the layout to the design system.

import Custom from '@site/static/usage/v1/split-view/custom/index.md';

<Custom />

## When to use

Use `wje-split-view` to compose a stable page layout with a clear content hierarchy.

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
