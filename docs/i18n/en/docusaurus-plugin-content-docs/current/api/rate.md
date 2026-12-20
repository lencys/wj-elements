---
title: 'Rate'
---

import Props from '@ionic-internal/component-api/v1-sk/rate/props.md';
import Events from '@ionic-internal/component-api/v1-sk/rate/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/rate/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/rate/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/rate/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/rate/slots.md';

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

The `wje-rate` is used to both enter and display the rating. The component supports integer and decimal steps, readonly mode, disabled state and custom icons.

## Basic use

The simplest scenario is an interactive rating with default stars and a maximum according to the `max` attribute.

import Basic from '@site/static/usage/v1/rate/basic/index.md';

<Basic />

## Default value

The `value` attribute sets the initial or current value of the evaluation. It is useful when editing an existing rating as well as for read-only views.

import Value from '@site/static/usage/v1/rate/value/index.md';

<Value />

## Accuracy of assessment

If you need halves or other smaller increments, use the `precision` attribute. The resulting hover and click behavior is then rounded according to the set precision.

import Precision from '@site/static/usage/v1/rate/precision/index.md';

<Precision />

## Read-only mode

With `readonly`, the value remains visible, but the user can no longer change it. This is useful, for example, when displaying an already saved evaluation.

import ReadOnly from '@site/static/usage/v1/rate/read-only/index.md';

<ReadOnly />

## Disabled status

Disabled state blocks both interaction and hover feedback. Use it where the rating is temporarily unavailable or pending another condition.

import Disabled from '@site/static/usage/v1/rate/disabled/index.md';

<Disabled />

## When to use

Use `wje-rate` when the user rates quality, satisfaction or preference on a small scale.

## When not to use

Do not use it where precise numerical input is required or where the scale has no clear meaning to the user.

## Accessibility

For important decisions, supplement the assessment with textual context so that the user understands both the scale and the actual value. Readonly and disabled status should be understandable even without hover.

## Recommended practices

- Keep the meaning of the scale consistent, such as 1 to 5, across the entire application.
- If you use custom icons via `icons`, keep the same visual logic for both filled and unfilled state.
- When displaying a saved rating, consider readonly mode instead of disabled if the value is still to be easily readable.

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
