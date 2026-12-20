---
title: 'Image Comparer'
---

import Props from '@ionic-internal/component-api/v1-sk/image-comparer/props.md';
import Events from '@ionic-internal/component-api/v1-sk/image-comparer/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/image-comparer/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/image-comparer/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/image-comparer/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/image-comparer/slots.md';

<head>
  <title>Image Comparer | Image Comparer</title>
  <meta
    name="description"
    content="Element Image Comparer slúži na porovnanie dvoch obrázkov. Obrázky zobrazí na sebe a umožňuje odkrývať spodný obrázok pomocou vstavaného posuvníka."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

The Image Comparer element is used to compare two images. It displays the images on top of each other and allows you to reveal the bottom image using the built-in slider.

## Basic Usage

The demonstration is a basic comparison of two images to make it clear how the slider and view splitting works.

import Basic from '@site/static/usage/v1/img-comparer/basic/index.md';

<div class="large">

<Basic />

</div>

## When to use

Use `wje-img-comparer` to display content that improves the readability, scannability, or context of the information.

## When not to use

Do not use it as a substitute for structured data where precise interaction is needed.

## Accessibility

Add alternative text for images, legible contrasts and text equivalents for icons without descriptions.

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
