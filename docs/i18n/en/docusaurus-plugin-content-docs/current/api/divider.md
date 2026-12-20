---
title: 'Divider'
---

import Props from '@ionic-internal/component-api/v1-sk/divider/props.md';
import Events from '@ionic-internal/component-api/v1-sk/divider/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/divider/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/divider/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/divider/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/divider/slots.md';

<head>
  <title>Divider | WebJET Element to display the divider</title>
  <meta
    name="description"
    content="Divider element slúži na zobrazenie oddeľovača medzi jednotlivými sekciami. Môže byť použitý aj ako oddeľovač medzi položkami v menu."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

The divider element is used to display a separator between sections. It can also be used as a separator between menu items.

## Basic use

The sample shows the divider in its simplest role, i.e. as a visual separation of two blocks of content without further editing.

import Basic from '@site/static/usage/v1/divider/basic/index.md';

<Basic />

## When to use

Use `wje-divider` when you want to solve a given UI problem consistently within the WebJET design system.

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
