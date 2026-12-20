---
title: 'Copy button'
---

import Props from '@ionic-internal/component-api/v1-sk/copy-button/props.md';
import Events from '@ionic-internal/component-api/v1-sk/copy-button/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/copy-button/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/copy-button/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/copy-button/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/copy-button/slots.md';

<head>
  <title>Copy button | Copy to clipboard in one click</title>
  <meta
    name="description"
    content="Copy button lets users copy content to the clipboard with one click. Supported elements include input, textarea, wje-input, wje-label, and a."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

The Copy button allows you to copy the desired content to the clipboard with one click. Supported elements are `input`, `textarea`, `wje-input`, `wje-label` and `a` element.

## Basic usage

The sample shows a copy button in its simplest form, i.e. as a button that copies a prepared value without any additional logic around it. The tooltip is not shown automatically; enable it with the `tooltip` attribute.

import Basic from '@site/static/usage/v1/copy-button/basic/index.md';

<Basic />

## Custom label

The tooltip is rendered only when the `tooltip` attribute is present. The `label` attribute provides an accessible label and is also used as fallback tooltip text when `tooltip` is present without a custom value. The `label-success` attribute changes the tooltip text after a successful copy.

import CustomLabel from '@site/static/usage/v1/copy-button/custom-label/index.md';

<CustomLabel />

## Element

The sample copies text from a regular DOM element. It is useful when the source value is not an input but, for example, a static code or identifier.

import Element from '@site/static/usage/v1/copy-button/element/index.md';

<Element />

## Input

The sample copies the actual value from the classic input, so you can see a common form scenario.

import Input from '@site/static/usage/v1/copy-button/input/index.md';

<Input />

## WJE-Input

The sample does the same for `wje-input`, i.e. it links the copy button directly to the value of the WebJET input component.

import WJInput from '@site/static/usage/v1/copy-button/wj-input/index.md';

<WJInput />

## Hyperlink

The preview copies the value from the link, which is useful, for example, for share URLs or links to external resources.

import Hyperlink from '@site/static/usage/v1/copy-button/hyperlink/index.md';

<Hyperlink />

## When to use

Use the `wje-copy-button` when the user enters a value, selects options, or performs an action on a form.

## When not to use

Don't just use it as a visual decorative element without interaction. In this case, give priority to the presentation components.

## Accessibility

Always link the component to a description (`label`/`aria-label`) and keep keyboard control. The `label` attribute does not show a visual tooltip by itself; add the `tooltip` attribute when you want to display one.

## Recommended practices

- Keep validation rules and error states consistent across the entire form.
- For asynchronous operations, display the load status or disabled status.
- For complex forms, prefer smaller sections and immediate feedback.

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
