---
title: 'Form'
---

import Props from '@ionic-internal/component-api/v1-sk/form/props.md';
import Events from '@ionic-internal/component-api/v1-sk/form/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/form/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/form/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/form/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/form/slots.md';

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

The page for `wje-form` has been automatically updated so that the documentation covers the current version of the components.
Detailed instructions for use and recommendations will be added in the next content phase.

## When to use

Use `wje-form` when the user enters a value, selects options, or performs an action on a form.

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
