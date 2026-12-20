---
title: 'Textarea'
---

import Props from '@ionic-internal/component-api/v1/textarea/props.md';
import Events from '@ionic-internal/component-api/v1/textarea/events.md';
import Methods from '@ionic-internal/component-api/v1/textarea/methods.md';
import Parts from '@ionic-internal/component-api/v1/textarea/parts.md';
import CustomProps from '@ionic-internal/component-api/v1/textarea/custom-props.md';
import Slots from '@ionic-internal/component-api/v1/textarea/slots.md';

<head>
  <title>Textarea | Textarea element extended with new functions</title>
  <meta
    name="description"
    content="Textarea rozširuje možnosti štandardného HTML textarea elementu. Pridáva štýly pre dosiahnutie vizuálne konzistentného používateľského rozhrania a ponúka funkcie ako napríklad auto-height -."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="scoped" />

Textarea extends the capabilities of the standard HTML `textarea` element. It adds styles to achieve a visually consistent user interface and offers features such as auto-height - adjusting the height of an element to the inserted text, or also a counter for inserted characters.

## Basic usage

The preview shows the textarea in its default state without counter, auto-height or other adjustments.

import BasicPlayground from '@site/static/usage/v1/textarea/basic/index.md';

<BasicPlayground />

## Multiline values

Set text through the `value` property or attribute. Since **0.11.0**, the component preserves line
breaks, blank lines and a trailing newline during its initial render. When saving and reopening,
use `textarea.value` directly; do not replace `\n` characters with HTML `<br>` tags.

The example saves text as JSON in memory and creates a new textarea with the saved value. Edit the
paragraphs or the literal text `<br> & text` to check that they survive. HTML in the value remains
plain text.

import Multiline from '@site/static/usage/v1/textarea/multiline/index.md';

<Multiline />

## Standard

Adding the `standard` attribute will display a textarea in the style of the standard HTML textarea element.

import Standard from '@site/static/usage/v1/textarea/standard/index.md';

<Standard />

## Counter

Adding the `counter` attribute will display a counter below the textarea showing the number of characters inserted and the maximum number of characters allowed. It is to be used in combination with the `max-length` property. Otherwise, the maximum number allowed will be set to `1000`.

import Counter from '@site/static/usage/v1/textarea/counter/index.md';

<Counter />

## Resize (none)

The `resize` property specifies the behavior of element resizing. If set to `none`, the field size remains fixed.

import Resize from '@site/static/usage/v1/textarea/resize/index.md';

<Resize />

## Resize (auto)

If the `resize` property is set to `auto`, the size of the element is automatically adjusted to the inserted content.

import AutoHeight from '@site/static/usage/v1/textarea/auto-height/index.md';

<AutoHeight />

## Disabled

When the `disabled` attribute is inserted into the textarea element, it will not be possible to write.

import Disabled from '@site/static/usage/v1/textarea/disabled/index.md';

<Disabled />

## Form reset

Edit the note and press **Reset**. Calling `form.reset()` restores the initial `value` or the text between the tags and updates the character count. An initially empty textarea becomes blank again.

To place the required marker after the label, set `--wje-input-required-symbol: none` and `--wje-input-required-label-symbol: " *"`.

import FormReset from '@site/static/usage/v1/radio/form/index.md';

<FormReset />

## When to use

Use `wje-textarea` when the user enters a value, selects options, or performs an action in a form.

## When not to use

Don't just use it as a visual decorative element without interaction. In this case, give priority to the presentation components.

## Accessibility

Always link the component to the description (`label`/`aria-label`), keep keyboard control, and display a clear message on validation errors.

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
