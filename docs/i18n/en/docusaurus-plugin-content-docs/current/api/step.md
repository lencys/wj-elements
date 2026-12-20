---
title: 'Step'
---

import Props from '@ionic-internal/component-api/v1-sk/step/props.md';
import Events from '@ionic-internal/component-api/v1-sk/step/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/step/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/step/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/step/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/step/slots.md';

<head>
  <title>Step | One step within the Stepper component</title>
  <meta
    name="description"
    content="Komponent Step zobrazuje jeden krok v rámci komponentu Stepper. Je to podriadený komponent, ktorý sa používa na definovanie jednotlivých krokov v rámci sekvencie."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

The `Step` component displays a single step within the [Stepper] component(stepper.md). It is a child component that is used to define the individual steps within a sequence.

:::note
For examples of using the `Step` component, go to the [**Stepper**] documentation(stepper.md).
:::

## When to use

Use `wje-step` when the user enters a value, selects options, or performs an action on a form.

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
