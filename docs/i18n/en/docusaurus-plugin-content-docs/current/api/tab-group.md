---
title: 'TabGroup'
---

import Props from '@ionic-internal/component-api/v1/tab-group/props.md';
import Events from '@ionic-internal/component-api/v1/tab-group/events.md';
import Methods from '@ionic-internal/component-api/v1/tab-group/methods.md';
import Parts from '@ionic-internal/component-api/v1/tab-group/parts.md';
import CustomProps from '@ionic-internal/component-api/v1/tab-group/custom-props.md';
import Slots from '@ionic-internal/component-api/v1/tab-group/slots.md';

<head>
  <title>TabGroup | Tab-based navigation</title>
  <meta
    name="description"
    content="Connect tabs to panels, position the tab bar and customize the menu button for tabs that do not fit."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

`wje-tab-group` displays one panel at a time. Put each [tab](tab.md) in `slot="nav"`. Match its `panel` attribute to the `name` of its [panel](tab-panel.md).

## Basic usage

The `active` attribute selects **Custom** initially. The `disabled` attribute prevents users from selecting **Disabled**.

import Basic from '@site/static/usage/v1/tab-group/basic/index.md';

<Basic />

## Overflow menu button

With `top` or `bottom` placement, tabs that do not fit move into a menu. The menu button shows a dots icon by default. Use `slot="more-trigger"` to supply a text label and an optional icon. The group creates the button, so keep nested buttons and links out of the slot.

Open **More** and choose **Team members**. When the tab bar or button label changes width, the group recalculates how many tabs fit and keeps the selected panel open.

import MoreTrigger from '@site/static/usage/v1/tab-group/more-trigger/index.md';

<MoreTrigger />

## Tab placement

The `variant` attribute positions the tab bar relative to the panel. Tabs appear above the panel by default (`top`).

### Start

With `variant="start"`, tabs form a column to the left of the panel.

import Start from '@site/static/usage/v1/tab-group/start/index.md';

<Start />

### End

With `variant="end"`, tabs form a column to the right of the panel.

import End from '@site/static/usage/v1/tab-group/end/index.md';

<End />

### Bottom

With `variant="bottom"`, tabs appear in a row below the panel.

import Bottom from '@site/static/usage/v1/tab-group/bottom/index.md';

<Bottom />

## Accessibility

Give the group a descriptive `aria-label`. If an icon only decorates the button label, add `aria-hidden="true"` to the icon.

## Attributes and properties

<Props />

## Events

The [tab](tab.md) emits `wje-tab:change` when clicked.

<Events />

## Methods

<Methods />

## CSS shadow parts

<Parts />

## CSS custom variables

<CustomProps />

## Slots

<Slots />
