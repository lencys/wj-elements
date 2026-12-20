---
title: 'Icon'
---

import Props from '@ionic-internal/component-api/v1-sk/icon/props.md';
import Events from '@ionic-internal/component-api/v1-sk/icon/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/icon/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/icon/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/icon/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/icon/slots.md';

<head>
  <title>Icon | WebJET Element for displaying icons</title>
  <meta
    name="description"
    content="Tento komponent poskytuje jednoduchý spôsob zobrazenia ikon zo sady SVG obrázkov, pričom umožňuje rôzne možnosti prispôsobenia. WebJET Elements využíva sadu ikon Tabler."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

This component provides a simple way to display icons from a set of SVG images, while allowing various customization options. WebJET Elements uses the Tabler icon set. For a list of all available icons, see [tabler-icons.io](https://tabler-icons.io/).

## Basic usage

The sample shows the use of the icon in its simplest form, i.e. as a standalone visual element with a default name.

import Basic from '@site/static/usage/v1/icon/basic/index.md';

<Basic />

## Style Outline / Filled

The sample compares outline and filled variants of the same icon to make it easier to select the appropriate style for a particular context.

import Styles from '@site/static/usage/v1/icon/style/index.md';

<Styles />

## Custom

The demonstration focuses on using a custom icon outside of the default set, which is useful for brand or project icons.

import Custom from '@site/static/usage/v1/icon/custom/index.md';

<Custom />

## When to use

Use `wje-icon` to display content that improves the readability, scannability, or context of the information.

## When not to use

Do not use it as a substitute for structured data where precise interaction is needed.

## Accessibility

Add alternative text for images, legible contrasts and text equivalents for icons without description.

## Recommended practices

- Compress media and use lazy loading for large lists.
- Keep information priorities consistent for tabs and lists.
- Do not repeat the same information in text and icon at the same time with no added value.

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
