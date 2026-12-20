---
title: 'Icon Picker'
---

import Props from '@ionic-internal/component-api/v1-sk/icon-picker/props.md';
import Events from '@ionic-internal/component-api/v1-sk/icon-picker/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/icon-picker/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/icon-picker/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/icon-picker/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/icon-picker/slots.md';

<head>
  <title>Icon | WebJET Element to select from a set of icons</title>
  <meta
    name="description"
    content="Icon picker umožňuje používateľovi nájsť a zvoliť ikonu zo sady dostupných ikon. Jeho súčasťou je textové vyhľádavanie pre jednoduchšie vyhľadanie ikony."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

Icon picker allows the user to find and select an icon from a set of available icons. It includes text search for easier icon retrieval.

## Basic usage

The sample represents the basic way of selecting an icon, without further composition with other components.

import Basic from '@site/static/usage/v1/icon-picker/basic/index.md';

<Basic />

## When to use

Use `wje-icon-picker` to display content that improves the readability, scannability, or context of the information.

## When not to use

Do not use it as a substitute for structured data where precise interaction is needed.

## Accessibility

Add alternative text for images, legible contrasts and text equivalents for icons without captions.

## Recommended practices

- Compress media and use lazy loading for large lists.
- Keep information priorities consistent for tabs and lists.
- Do not repeat the same information in text and icon at the same time without adding value.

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
