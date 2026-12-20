---
title: 'Checkbox'
---

import Props from '@ionic-internal/component-api/v1/checkbox/props.md';
import Events from '@ionic-internal/component-api/v1/checkbox/events.md';
import Methods from '@ionic-internal/component-api/v1/checkbox/methods.md';
import Parts from '@ionic-internal/component-api/v1/checkbox/parts.md';
import CustomProps from '@ionic-internal/component-api/v1/checkbox/custom-props.md';
import Slots from '@ionic-internal/component-api/v1/checkbox/slots.md';

<head>
  <title>Checkbox | WebJET Element for selecting multiple options</title>
  <meta
    name="description"
    content="Checkbox, alebo tiež začiarkavacie políčko, je element, ktorý umožňuje používateľom vybrať jednu alebo viac možností z množiny. Kliknutím na checkbox zmeníte jeho stav na true alebo false."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

A checkbox, or also a check box, is an element that allows users to select one or more options from a set. Click on the checkbox to change its status to `true` or `false`.

## Basic usage

The sample shows the checkbox in its default state with the normal label. This is a good starting point for simple form options.

import Basic from '@site/static/usage/v1/checkbox/basic/index.md';

<Basic />

## Placement End

The preview moves the content behind the checkbox to the opposite side, which is useful where you need a more compact or dense form layout.

import End from '@site/static/usage/v1/checkbox/end/index.md';

<End />

## Color

The demo compares the color variations of the checkbox to show how the visual changes for different meaning states.

import Color from '@site/static/usage/v1/checkbox/color/index.md';

<Color />

## Indeterminate checkbox

When the `indeterminate` attribute is added, a checkbox is displayed whose default state is neutral, i.e. neither `true` nor `false`.

import Indeterminate from '@site/static/usage/v1/checkbox/indeterminate/index.md';

<Indeterminate />

## Variant

Adding the `variant` attribute with the value `circle` will display a checkbox in a round shape.

import Variant from '@site/static/usage/v1/checkbox/variant/index.md';

<Variant />

## CSS custom variables

When you need to adjust the outline or spacing of a checkbox without affecting the markup, use its CSS variables.

import CssProperties from '@site/static/usage/v1/checkbox/theming/css-properties/index.md';

<CssProperties />

## Form reset

Calling `form.reset()` restores the initial `checked` and `indeterminate` states. An unchecked checkbox contributes `off` to `FormData`.

## When to use

Use `wje-checkbox` when the user enters a value, selects options, or performs an action on a form.

## When not to use

Don't just use it as a visual decorative element without interaction. In this case, give priority to the presentation components.

## Accessibility

Always link the component to the description (`label`/`aria-label`), keep keyboard control, and display a clear message on validation errors.

## Recommended practices

- Keep validation rules and error states consistent across the entire form.
- For asynchronous operations, display the load status or disabled status.
- For complex forms, prefer smaller sections and immediate feedback.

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
