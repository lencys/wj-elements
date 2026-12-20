---
title: 'Toggle'
---

import Props from '@ionic-internal/component-api/v1/toggle/props.md';
import Events from '@ionic-internal/component-api/v1/toggle/events.md';
import Methods from '@ionic-internal/component-api/v1/toggle/methods.md';
import Parts from '@ionic-internal/component-api/v1/toggle/parts.md';
import CustomProps from '@ionic-internal/component-api/v1/toggle/custom-props.md';
import Slots from '@ionic-internal/component-api/v1/toggle/slots.md';

<head>
  <title>Toggle | Element allowing to switch between two states</title>
  <meta
    name="description"
    content="Toggle elementy sú malé interaktívne ovládacie prvky, ktoré umožňujú prepínať medzi dvoma stavmi. Môžete ich aktivovať kliknutím myši."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

Toggle elements are small interactive controls that allow you to switch between two states. You can activate them with a click of the mouse. They are most often used to activate and deactivate functionalities or to switch between showing and hiding other elements.

## Basic Usage

The sample shows the toggle in its simplest form, i.e. as a toggle with default appearance and behavior.

import Basic from '@site/static/usage/v1/toggle/basic/index.md';

<Basic />

## Colors

The demonstration compares the color variations of the toggle component to see how they affect the meaning and readability of the state.

import Colors from '@site/static/usage/v1/toggle/colors/index.md';

<div className="large">
  <Colors />
</div>

## Custom CSS variables

Using CSS variables you can adjust the dimensions, radius and colors of the track and handle without the need for a custom wrapper component.

import Custom from '@site/static/usage/v1/toggle/custom/index.md';

<Custom />

## Form reset

Calling `form.reset()` restores the initial `checked` state. An unchecked toggle is omitted from `FormData`.

## When to use

Use `wje-toggle` when the user enters a value, selects options, or performs an action on a form.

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
