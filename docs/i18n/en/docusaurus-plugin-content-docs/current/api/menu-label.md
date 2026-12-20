---
title: 'MenuLabel'
---

import Props from '@ionic-internal/component-api/v1-sk/menu-label/props.md';
import Events from '@ionic-internal/component-api/v1-sk/menu-label/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/menu-label/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/menu-label/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/menu-label/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/menu-label/slots.md';

<head>
  <title>MenuLabel | Element for displaying descriptive text of navigation items.</title>
  <meta
    name="description"
    content="MenuLabel je podriadený elementu Menu. a môže predstavovať napríklad aj popisný text pre navigačné položky. Pre príklady použitia MenuLabel prejdite na stránku dokumentácie elementu."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

MenuLabel is a child of the [Menu.](./menu.md) element and can also represent, for example, descriptive text for navigation items.
For examples of MenuLabel usage, go to the [**Menu**] element documentation page(./menu).

## When to use

Use `wje-menu-label` when the user needs to navigate the application or transition between states/screens.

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
