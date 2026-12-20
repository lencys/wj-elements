---
title: 'TabPanel'
---

import Props from '@ionic-internal/component-api/v1-sk/tab-panel/props.md';
import Events from '@ionic-internal/component-api/v1-sk/tab-panel/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/tab-panel/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/tab-panel/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/tab-panel/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/tab-panel/slots.md';

<head>
  <title>TabPanel | Content container for Tab element</title>
  <meta
    name="description"
    content="Komponent TabPanel je podriadeným komponentom TabGroup a slúži ako kontajner obsahu záložky. Používa sa v kombinácii s elementom Tab."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

The `TabPanel` component is a child of the [TabGroup](tab-group.md) component and serves as a container for the contents of the tab. It is used in combination with element [Tab](tab.md).

For examples of using the `Tab` component, go to the [TabGroup](tab-group.md) documentation.

## When to use

Use `wje-tab-panel` when the user needs to navigate the application or transition between states/screens.

## When not to use

Do not use multiple parallel navigation patterns that compete with each other.

## Accessibility

Provide clear active/selected states, predictable tab order, and naming of controls.

## Recommended practices

- Keep the URL and UI state in sync to make the navigation reproducible.
- Use consistent item terminology across menus, breadcrumb and tabs.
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
