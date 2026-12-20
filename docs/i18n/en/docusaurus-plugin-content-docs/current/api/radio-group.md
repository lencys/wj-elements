---
title: 'RadioGroup'
---

import Props from '@ionic-internal/component-api/v1/radio-group/props.md';
import Events from '@ionic-internal/component-api/v1/radio-group/events.md';
import Methods from '@ionic-internal/component-api/v1/radio-group/methods.md';
import Parts from '@ionic-internal/component-api/v1/radio-group/parts.md';
import CustomProps from '@ionic-internal/component-api/v1/radio-group/custom-props.md';
import Slots from '@ionic-internal/component-api/v1/radio-group/slots.md';

<head>
  <title>RadioGroup | Container for radio buttons</title>
  <meta
    name="description"
    content="RadioGroup slúži ako kontajner pre skupinu radio tlačidiel. Umožňuje používateľom vybrať jednu možnosť zo súboru možností, pričom sa zabezpečí, že v danom okamihu bude vybrané iba jedno."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

The RadioGroup serves as a container for a group of [radio](./radio.md) buttons.
Allows users to select one option from a set of options, ensuring that only one radio button within a group is selected at any given time. The component supports the `inline` attribute, which, when set, arranges the radio buttons in a horizontal layout. In addition, it programmatically manages the `value` attribute, which reflects the value of the currently selected radio button.

## Group label and form reset

Use `--wje-radio-group-label-font-size`, `--wje-radio-group-label-font-weight` and `--wje-radio-group-label-line-height` to style only the group label. It inherits the parent typography by default.

Choose another option, edit the note and press **Reset**. Calling `form.reset()` restores the original group `value`. Without an initial value, the group returns to an unselected state and is omitted from `FormData`.

import FormReset from '@site/static/usage/v1/radio/form/index.md';

<FormReset />

## When to use

Use `wje-radio-group` when the user enters a value, selects options, or performs an action in a form.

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
