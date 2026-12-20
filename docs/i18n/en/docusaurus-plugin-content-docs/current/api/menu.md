---
title: 'Menu'
---

import Props from '@ionic-internal/component-api/v1/menu/props.md';
import Events from '@ionic-internal/component-api/v1/menu/events.md';
import Methods from '@ionic-internal/component-api/v1/menu/methods.md';
import Parts from '@ionic-internal/component-api/v1/menu/parts.md';
import CustomProps from '@ionic-internal/component-api/v1/menu/custom-props.md';
import Slots from '@ionic-internal/component-api/v1/menu/slots.md';

<head>
  <title>Menu | Element to display the menu</title>
  <meta
    name="description"
    content="Build horizontal or vertical navigation with links, submenus and keyboard controls."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

The menu element is used to display the navigation. It is hidden by default and is displayed by adding the `active` attribute, for example, when a button is clicked. The [MenuItem](./menu-item.md) and [MenuLabel](./menu-label.md) elements are designed specifically for use in Menus.

## Basic usage

The sample shows a basic menu with the most common layout of items and hierarchy.

import Basic from '@site/static/usage/v1/menu/basic/index.md';

<Basic />

## Inset

The preview adds an internal indentation to the menu, so it doesn't feel stuck to the edges of the container.

import Inset from '@site/static/usage/v1/menu/inset/index.md';

<Inset />

## Horizontal navigation

The `megamenu` variant lays out items in a row. The links use `href` and `target="_blank"` to open the documentation in a new tab.
The **Forms** trigger uses `manual` to open its submenu on click or keyboard input. Notice how the chevron rotates when the submenu opens.

import Megamenu from '@site/static/usage/v1/menu/megamenu/index.md';

<Megamenu />

### Keyboard navigation

- Use the arrow keys along the menu axis to move between items. `Home` and `End` focus the first and last available items.
- `Enter` or `Space` activates an item. In a horizontal menu, Down opens a submenu at its first item and Up opens it at its last item.
- In a vertical menu, Right opens the next level. Left or `Escape` closes the submenu and returns focus to its trigger.

## Variant: Nav

The sample uses the nav menu variant, i.e. a form suitable for classic navigation between sections of an application or website.

import Nav from '@site/static/usage/v1/menu/nav/index.md';

<Nav />

## Collapse

The `collapse` attribute displays the menu in collapsed state. In this state, the menu is collapsed and only the icon is displayed.

import Collapse from '@site/static/usage/v1/menu/collapse/index.md';

<Collapse />

## When to use

Use `wje-menu` when the user needs to navigate the application or switch between states/screens.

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
