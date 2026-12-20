---
title: 'FormatDigital'
---

import Props from '@ionic-internal/component-api/v1-sk/format-digital/props.md';
import Events from '@ionic-internal/component-api/v1-sk/format-digital/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/format-digital/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/format-digital/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/format-digital/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/format-digital/slots.md';

<head>
  <title>Format Digital | Formatting numeric values</title>
  <meta
    name="description"
    content="Komponent FormatDigital je určený na formátovanie číselných hodnôt do ľudsky čitateľného digitálneho formátu s ohľadom na rôzne predpony jednotiek, ako sú kilo, mega, giga atď."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

The FormatDigital component is designed to format numeric values into a human-readable digital format with respect to various unit prefixes such as kilo, mega, giga, etc. It offers options to customize units, display style of units and supports localization.

## Basic usage

The sample shows basic numeric value formatting without advanced options to make the default behavior of the component clear.

import Basic from '@site/static/usage/v1/format-digital/basic/index.md';

<Basic />

## Display options

The preview compares different display modes for the same value, so you can quickly see the difference between the different formats.

import FormattingDisplay from '@site/static/usage/v1/format-digital/formatting-display/index.md';

<FormattingDisplay />

## Byte formatting

The demonstration focuses on converting values to byte units, which is useful when displaying file or storage sizes.

import FormattingBytes from '@site/static/usage/v1/format-digital/formatting-bytes/index.md';

<FormattingBytes />

## Formatting bits

The demonstration focuses on the conversion of values into bit units, for example for network speeds or transmission limits.

import FormattingBits from '@site/static/usage/v1/format-digital/formatting-bits/index.md';

<FormattingBits />

## Use with slots

The demonstration shows how to add custom content before or after the formatted value via slots without interfering with the calculation itself.

import DisplaySlots from '@site/static/usage/v1/format-digital/slots/index.md';

<DisplaySlots />

## When to use

Use `wje-format-digital` when you want to solve a given UI problem consistently within the WebJET design system.

## When not to use

Do not use a component outside of its responsibility; in an atypical case, prefer to assemble multiple smaller components.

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
