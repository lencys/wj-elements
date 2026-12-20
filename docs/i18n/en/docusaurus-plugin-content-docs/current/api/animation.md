---
title: 'Animation'
---

import Props from '@ionic-internal/component-api/v1-sk/animation/props.md';
import Events from '@ionic-internal/component-api/v1-sk/animation/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/animation/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/animation/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/animation/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/animation/slots.md';

<head>
  <title>Animation: animating the first inserted element using Animate.css</title>
  <meta
    name="description"
    content="Komponent wje-animation obalí jeden hlavný element, načíta keyframy z Animate.css a prehrá ich cez Web Animations API s možnosťou programového ovládania."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

`wje-animation` is a simple wrapper for playing Animate.css animations over embedded content. It applies keyframes to the first element from the default slot and plays them through the Web Animations API.

## Basic usage

The sample below wraps `wje-avatar` in `wje-animation` and shows basic animation setup via the `name` attribute as well as programmatic control via `play()` and `cancel()`.

import Basic from '@site/static/usage/v1/animation/basic/index.md';

<Basic />

## What's worth thinking about

- The animation is applied to the first assigned element from the default slot, so insert one main wrapper into the component.
- The default animation name is `heartBeat`.
- The `endDelay` and `iterationStart` attributes are written in camelCase in the current implementation.
- The component itself is not an interactive element; the host sets `role="presentation"`.
- The list of available animations is obtained via `getAnimationsArray()`.

## Accessibility

- Animation should support meaning, not replace it.
- For important flows, think reduced motion.
- If the animated content is interactive, accessibility is handled by the embedded element.

## Recommended practices

- Use `play()` and `cancel()` for repeated triggering.
- When changing the `name` on the fly, verify the refresh of the component in the specific use-case.
- For longer or infinite animations, watch for interference and performance, especially in lists.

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
