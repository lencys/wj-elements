---
title: 'Color Picker'
---

import Props from '@ionic-internal/component-api/v1-sk/color-picker/props.md';
import Events from '@ionic-internal/component-api/v1-sk/color-picker/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/color-picker/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/color-picker/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/color-picker/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/color-picker/slots.md';

<head>
  <title>Color Picker | WebJET Element for selecting a color from the color palette</title>
  <meta
    name="description"
    content="Color picker je element, ktorý zobrazuje farebnú paletu a umožňuje používateľom vybrať jednu z jej farieb. Zobrazuje hex kód vybranej farby, ktorý je používateľom možné jednoducho."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

Color picker is an element that displays a color palette and allows users to select one of its colors. Displays the hex code of the selected color, which can be easily copied by the user.

## Basic usage

The sample represents a basic color selection flow without further integrations. It is the best start to understand the behavior of a component.

import Basic from '@site/static/usage/v1/color-picker/basic/index.md';

<div className="xxlarge">

<Basic />

</div>

## When to use

Use `wje-color-picker` when the user enters a value, selects options, or performs an action on a form.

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
