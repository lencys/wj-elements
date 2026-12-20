---
title: 'Timeline'
---

import Props from '@ionic-internal/component-api/v1-sk/timeline/props.md';
import Events from '@ionic-internal/component-api/v1-sk/timeline/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/timeline/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/timeline/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/timeline/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/timeline/slots.md';

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

The page for `wje-timeline` has been automatically updated so that the documentation covers the current version of the components.
Detailed instructions for use and recommendations will be added in the next content phase.

## When to use

Use `wje-timeline` when the user needs to navigate the application or transition between states/screens.

## When not to use

Do not use multiple parallel navigation patterns that compete with each other.

## Accessibility

Provide clear active/selected states, predictable tab order, and naming of controls.

## Recommended practices

- Keep the URL and UI state in sync to make the navigation reproducible.
- Use consistent terminology for items across menus, breadcrumb and tabs.
- For deep structures, add auxiliary context (breadcrumb, title, icons).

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
