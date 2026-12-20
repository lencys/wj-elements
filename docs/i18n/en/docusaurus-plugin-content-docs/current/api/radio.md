---
title: 'Radio'
---

import Props from '@ionic-internal/component-api/v1/radio/props.md';
import Events from '@ionic-internal/component-api/v1/radio/events.md';
import Methods from '@ionic-internal/component-api/v1/radio/methods.md';
import Parts from '@ionic-internal/component-api/v1/radio/parts.md';
import CustomProps from '@ionic-internal/component-api/v1/radio/custom-props.md';
import Slots from '@ionic-internal/component-api/v1/radio/slots.md';

<head>
  <title>Radio component | Improved version of standard HTML radio element</title>
  <meta
    name="description"
    content="Radio element je upravená verzia štandardného HTML radio elementu, rozšírená o štýly pre dosiahnutie vizuálne konzistentnejšieho používateľského rozhrania naprieč rôznymi zariadeniami."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

The radio element is a modified version of the standard HTML radio element, enhanced with styles to achieve a more visually consistent user interface across devices. It works similarly to a standard radio button and allows users to select one from a set of options. It is used inside the [radio group](./radio-group.md) element to add alignment and group them together.

## Basic usage

The demo shows the radio in its default state with no additional variants or group behaviour.

import Basic from '@site/static/usage/v1/radio/basic/index.md';

<Basic />

## Inline

Adding the `inline` property arranges the elements in a horizontal layout.

import Inline from '@site/static/usage/v1/radio/inline/index.md';

<Inline />

## Editing styles

### Size

Set `--wje-radio-size` (default `16px`) on a radio or on its group to size every option. See the [group label example](./radio-group.md).

### color

Using the `color` property it is possible to change the color of the radio element.

import Color from '@site/static/usage/v1/radio/color/index.md';

<Color />

## When to use

Use `wje-radio` when the user enters a value, selects options, or performs an action on a form.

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
