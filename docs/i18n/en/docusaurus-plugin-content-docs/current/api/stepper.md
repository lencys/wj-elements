---
title: 'Stepper'
---

import Props from '@ionic-internal/component-api/v1-sk/stepper/props.md';
import Events from '@ionic-internal/component-api/v1-sk/stepper/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/stepper/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/stepper/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/stepper/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/stepper/slots.md';

<head>
  <title>Stepper | Tab navigation button</title>
  <meta
    name="description"
    content="Komponent Stepper zobrazuje pokrok prostredníctvom očíslovaných krokov. Poskytuje workflow podobný sprievodcovi. Steppery zobrazujú pokrok prostredníctvom sekvencie očíslovaných krokov."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

The `Stepper` component displays the progress through numbered steps. It provides a wizard-like workflow.
Steppers show progress through a sequence of numbered steps.

## Basic use

The sample represents the stepper in its basic flow with default navigation between steps.

import Basic from '@site/static/usage/v1/stepper/basic/index.md';

<Basic />

## Dynamic step content

`renderStepContent()` treats strings as [sanitized HTML](../intro/next.md#content-safety). Create form controls in the application and pass a DOM node or an array of nodes. Stepper inserts them directly. This example replaces the first step’s content with plain text from an API.

```js
stepper.renderStepContent(0, document.createTextNode(item.description), { replace: true });
```

## Disabled (Deactivated) steps

The sample blocks some steps of the stepper, so you can see how the component communicates unavailable navigation.

import Disabled from '@site/static/usage/v1/stepper/disabled/index.md';

<Disabled />

## Custom buttons

The demo replaces the default control with custom buttons, which is useful for more complex forms or wizard flow.

import Custom from '@site/static/usage/v1/stepper/custom/index.md';

<Custom />

## When to use

Use `wje-stepper` when the user enters a value, selects options, or performs an action on a form.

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
