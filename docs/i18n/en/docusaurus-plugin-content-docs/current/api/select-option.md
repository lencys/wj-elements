---
title: 'Option'
---

import Props from '@ionic-internal/component-api/v1-sk/option/props.md';
import Events from '@ionic-internal/component-api/v1-sk/option/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/option/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/option/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/option/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/option/slots.md';

<head>
  <title>Option | individual options within the Select component</title>
  <meta
    name="description"
    content="Element Option predstavuje jednotlivé voliteľné možnosti v rámci komponentu Select. Je obdobný štandardnému elementu HTML select a umožňuje používateľom vykonať jeden alebo viacero výberov."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

The Option element represents the various options within the [Select] component(./select). It is similar to the standard HTML select element and allows users to make one or more selections based on the configuration of the `select` component. These elements can be dynamically populated and are designed to work seamlessly with the wje-select component's custom logic, including features such as multiple selection and custom styling.

For information on using Option, navigate to the [Select.](./select.md) element documentation.

## When to use

Use the `wje-select-option` when you want to solve a given UI problem consistently within the WebJET design system.

## When not to use

Do not use a component outside of its responsibility; in an atypical case, prefer to assemble multiple smaller components.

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
