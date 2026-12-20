---
title: 'ButtonGroup'
---

import Props from '@ionic-internal/component-api/v1-sk/button-group/props.md';
import Events from '@ionic-internal/component-api/v1-sk/button-group/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/button-group/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/button-group/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/button-group/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/button-group/slots.md';

<head>
  <title>ButtonGroup: element for grouping buttons</title>
  <meta
    name="description"
    content="ButtonGroup slúži na zoskupovanie elementov Button a Dropdown do funkčnejších celkov, ktoré budú po vložení do vnútra elementu automaticky naštýlované a usporiadané."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="scoped" />

ButtonGroup is used to group [Button](./button.md) and [Dropdown](./dropdown.md) elements into more functional units that will be automatically styled and arranged when inserted inside the element.

## Basic usage

Add a `wje-button-group` element to the HTML with the desired attributes and include the desired Button or Dropdown elements inside it.

import Basic from '@site/static/usage/v1/button-group/basic/index.md';

<Basic />

## ButtonGroup shape

The demonstration compares how buttons with different shapes behave in a group. The important thing is that the group still holds one coherent visual whole.

import Shape from '@site/static/usage/v1/button-group/shape/index.md';

<Shape />

## ButtonGroup with Dropdown

The demo combines a classic button and a dropdown in one group. It lends itself to primary action with additional secondary choices.

import Dropdown from '@site/static/usage/v1/button-group/dropdown/index.md';

<div className="large">

<Dropdown />

</div>

## Icons in ButtonGroup

The demonstration concentrates on working with icons in a button group to make it clear how to keep the same height, rhythm and alignment.

import Icons from '@site/static/usage/v1/button-group/icons/index.md';

<Icons />

## Split buttons

ButtonGroup also allows you to display a split button with multiple functions.

import SplitButtons from '@site/static/usage/v1/button-group/split-buttons/index.md';

<div className="large">

<SplitButtons />

</div>

## Editing styles

### ButtonGroup colors

The sample compares the color variations of the entire button group to make it clear how the group behaves in meaningful states.

import Colors from '@site/static/usage/v1/button-group/colors/index.md';

<Colors />

### Border color in ButtonGroup

The sample shows the outline color variations in the button group. It fits where you want a more subtle visual, but still maintain a meaningful distinction.

import ColorsOutline from '@site/static/usage/v1/button-group/colors-outline/index.md';

<ColorsOutline />

## When to use

Use `wje-button-group` when you want to solve a given UI problem consistently within the WebJET design system.

## When not to use

Do not use a component outside of its responsibility; in an unusual case, prefer to assemble multiple smaller components.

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
