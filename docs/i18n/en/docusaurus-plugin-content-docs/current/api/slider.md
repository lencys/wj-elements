---
title: 'Slider'
---

import Props from '@ionic-internal/component-api/v1-sk/slider/props.md';
import Events from '@ionic-internal/component-api/v1-sk/slider/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/slider/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/slider/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/slider/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/slider/slots.md';

<head>
  <title>Slider | Element extends the capabilities of the standard HTML select element.</title>
  <meta
    name="description"
    content="Element Slider je interaktívny komponent posuvníka, ktorý umožňuje používateľom praktickým spôsobom vybrať hodnotu z rozsahu hodnôt."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

Element Slider is an interactive slider component that allows users to select a value from a range of values in a convenient way. It features a handle that can be moved, making it ideal for those scenarios that require the user to provide numeric input or adjust some setting such as volume.

## Basic usage

By default, the selection allows the user to select only one option. Including the `Icon` element will also display the selected icon next to the option.

import Basic from '@site/static/usage/v1/slider/basic/index.md';

<Basic />

## Bubble

Adding the bubble attribute will display a bubble above the slider with a number representing the current value of the slider.

import Bubble from '@site/static/usage/v1/slider/bubble/index.md';

<Bubble />

## Label

The sample adds a label to the slider to make it clear to the user the meaning of the value or range.

import Label from '@site/static/usage/v1/slider/label/index.md';

<Label />

## Icons

The preview adds icons to the slider to help visually mark the beginning and end of the range.

import Icons from '@site/static/usage/v1/slider/icons/index.md';

<Icons />

## Color

The demonstration compares the colour variants of the slider and their legibility in different meaning states.

import Colors from '@site/static/usage/v1/slider/colors/index.md';

<Colors />

## When to use

Use `wje-slider` when the user enters a value, selects options, or performs an action on a form.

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
