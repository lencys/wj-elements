---
title: 'Input'
---

import Props from '@ionic-internal/component-api/v1/input/props.md';
import Events from '@ionic-internal/component-api/v1/input/events.md';
import Methods from '@ionic-internal/component-api/v1/input/methods.md';
import Parts from '@ionic-internal/component-api/v1/input/parts.md';
import CustomProps from '@ionic-internal/component-api/v1/input/custom-props.md';
import Slots from '@ionic-internal/component-api/v1/input/slots.md';

<head>
  <title>Input: extension of the standard Input element</title>
  <meta
    name="description"
    content="Input element rozširuje možnosti štandardného HTML inputu pokročilými funkciami a možnosťami prispôsobenia."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="scoped" />

Input element extends the capabilities of standard HTML input with advanced features and customization options.

## Basic usage

The sample shows the input in its base state without the extended modes to make the default behavior and markup clear.

import Basic from '@site/static/usage/v1/input/basic/index.md';

<div className="xxlarge">

{' '} <Basic />

</div>

## Use in the form

The sample embeds the input into the actual form, so you can see the submit flow and the binding to the normal form behavior.

import Form from '@site/static/usage/v1/input/form/index.md';

<Form />

Calling `form.reset()` restores the initial `value` attribute and hides the error message. An empty required field still fails validation on the next submission.

## Variant: standard

Input also supports the visual of standard HTML input by adding the `variant` property with the value `standard`.

import Standard from '@site/static/usage/v1/input/standard/index.md';

<Standard />

### Field appearance

Set the value font size separately from the label. Focus the field to see its outline.
To show the asterisk only after the label, set `--wje-input-required-symbol` to `none` and
`--wje-input-required-label-symbol` to `" *"`. The `required` attribute still enforces validation.

import Theming from '@site/static/usage/v1/input/theming/index.md';

<Theming />

## Number

The sample shows `type="number"` with a decimal step `step="0.01"` and
`inputmode="decimal"`. It compares the `clearable` variant with the plain one;
when `clearable` is used, the native number controls remain visible and the clear
button is placed before them.

import Number from '@site/static/usage/v1/input/number/index.md';

<Number />

## Standard in the form

The sample combines the standard input variant with the form context to show how it behaves in a standard form layout.

import StandardForm from '@site/static/usage/v1/input/standard-form/index.md';

<StandardForm />

## Search

In combination with the `Button` elementorm, it creates a full-featured search box.

import Search from '@site/static/usage/v1/input/search/index.md';

<div className="small">

<Search />

</div>

## Pickers

The sample interfaces `wje-input` with the `wje-icon-picker` and `wje-color-picker` components via
`wje-dropdown` in the `start` slot. The trigger remains part of the input, the picker opens as an overlay
and after the picker dispatches a `select` event that immediately updates the value of the parent input.

import Pickers from '@site/static/usage/v1/input/pickers/index.md';

<Pickers />

## Clearable

In combination with the `Button` elementorm, it creates a full-featured search box.

import Clearable from '@site/static/usage/v1/input/clearable/index.md';

<Clearable />

Clearable input reserves room for the clear button even with long values. With `type="number"` it also accounts for native number controls, so the clear button does not overlap the value steppers.

## When to use

Use `wje-input` when the user enters a value, selects options, or performs an action on a form.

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
