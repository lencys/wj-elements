---
title: 'TabGroup'
---

import Props from '@ionic-internal/component-api/v1-sk/tab-group/props.md';
import Events from '@ionic-internal/component-api/v1-sk/tab-group/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/tab-group/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/tab-group/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/tab-group/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/tab-group/slots.md';

<head>
  <title>TabGroup | Tab-based navigation</title>
  <meta
    name="description"
    content="TabGroup zobrazuje navigáciu založenú na záložkách, ktorá umožňuje používateľom prepínať sa a zobrazovať rôzne časti obsahu aplikácie bez potreby prechádzať na inú stránku."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

TabGroup displays a tab-based navigation that allows users to switch between and view different parts of the application's content without having to navigate to another page. It consists of individual tabs [Tab](tab.md) and [Panels](tab-panel.md), which when clicked display the contents of the tab.
The TabGroup element supports multiple appearance variants using the `variant` attribute.

## Basic usage

The `Card` element has been used only for the purpose of this demonstration.

import Basic from '@site/static/usage/v1/tab-group/basic/index.md';

<Basic />

## Variants of tab placement

By adding the `variant` property it is possible to change the location of the tabs. Supported values are `start`, `end` and `bottom`.

### Start

The preview aligns the tabs to the top, which is useful with a shorter number of tabs and a classic desktop layout.

import Start from '@site/static/usage/v1/tab-group/start/index.md';

<Start />

### End

The preview aligns the tabs to the end of the container, so you can see how the rhythm and visual of the entire navigation changes.

import End from '@site/static/usage/v1/tab-group/end/index.md';

<End />

### Bottom

The preview moves the tab navigation to the bottom edge, which is useful for mobile or app designs, for example.

import Bottom from '@site/static/usage/v1/tab-group/bottom/index.md';

<Bottom />

## When to use

Use `wje-tab-group` when the user needs to navigate the application or transition between states/screens.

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
