---
title: 'Options'
---

import Props from '@ionic-internal/component-api/v1-sk/options/props.md';
import Events from '@ionic-internal/component-api/v1-sk/options/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/options/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/options/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/options/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/options/slots.md';

<head>
  <title>Options | individual options within the Select component</title>
  <meta
    name="description"
    content="Element Options je určený na použitie vo vnútri elementu Select a slúži na zobrazovanie dynamicky generovaného zoznamu možností, ktorý sa asynchrónne načíta zo zadanej URL adresy."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

The Options element is intended for use inside the [Select](./select.md) element and is used to display a dynamically generated list of options that is asynchronously retrieved from the specified URL.

:::note
For more information on using Options, navigate to the [**Select**] element documentation(./select)
:::

## When to use

Use `wje-select-options` when you want to solve a given UI problem consistently within the WebJET design system.

## When not to use

Do not use a component outside of its responsibility; in an unusual case, prefer to assemble multiple smaller components.

## Accessibility

Check keyboard controls, focus states, contrast and clear naming of interactive elements.

## Recommended practices

- Prefer API component over manual DOM interventions.
- Stick to design tokens and consistent naming conventions.
- Before deployment, test the component in real data scenarios.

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
