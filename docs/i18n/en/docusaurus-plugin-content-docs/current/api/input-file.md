---
title: 'Input File'
---

import Props from '@ionic-internal/component-api/v1-sk/input-file/props.md';
import Events from '@ionic-internal/component-api/v1-sk/input-file/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/input-file/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/input-file/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/input-file/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/input-file/slots.md';

<head>
  <title>Input File: Extension of the standard Input element</title>
  <meta
    name="description"
    content="Input File element rozširuje Input element o možnosť nahrávania súborov."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="scoped" />

The `Input File` element extends the `Input` element with the ability to upload files.

## Basic use

The sample shows the input-file in its basic state, i.e. as the simplest input for selecting a file.

import Basic from '@site/static/usage/v1/input-file/basic/index.md';

<Basic />

## When to use

Use `wje-input-file` when the user enters a value, selects options, or performs an action in a form.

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
