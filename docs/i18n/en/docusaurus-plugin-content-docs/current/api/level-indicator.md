---
title: 'Level Indicator'
---

import Props from '@ionic-internal/component-api/v1-sk/level-indicator/props.md';
import Events from '@ionic-internal/component-api/v1-sk/level-indicator/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/level-indicator/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/level-indicator/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/level-indicator/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/level-indicator/slots.md';

<head>
  <title>Level Indicator | Element showing the level or progress of the process.</title>
  <meta
    name="description"
    content="Komponent Level Indicator je element umožňujúci zobraziť úroveň alebo pokrok v procese. Môže byť použitý na zobrazenie úrovne nabitia batérie, pokroku používateľa alebo iných podobných úloh."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

The `Level Indicator` component is an element that allows you to view the level or progress of a process. It can be used to display battery level, user progress or other similar tasks.

## Basic use

The demo shows the level indicator in its simplest form, so it is easy to see the default distribution of levels and their reading.

import Basic from '@site/static/usage/v1/level-indicator/basic/index.md';

<Basic />

## Colorize

By adding the `colorize` attribute, the indicator bars are colored according to the level (low, medium, high).

import Color from '@site/static/usage/v1/level-indicator/color/index.md';

<Color />

## Sulphur indicator bars

By setting the CSS variable `--wje-level-indicator-width` to any value, the width of the indicator bars can be set.

import Bars from '@site/static/usage/v1/level-indicator/bars/index.md';

<Bars />

## Reverse

Adding the `reverse` attribute will display the indicator bars in reverse order.

import Reverse from '@site/static/usage/v1/level-indicator/reverse/index.md';

<Reverse />

## When to use

Use `wje-level-indicator` when you need to immediately communicate the status, result of an action, or next step to the user.

## When not to use

Don't use multiple competing feedback channels at the same time for one event.

## Accessibility

Communicate message status through appropriate ARIA live regions and manage focus (open/close) for modal elements.

## Recommended practices

- Select the severity of the messages (info/success/warning/error) according to the real impact on the user.
- For blocking actions, prefer confirmation only where irreversible change is imminent.
- Set consistent timeouts so the user has time to read the message.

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
