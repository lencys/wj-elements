---
title: 'Options'
---

import Props from '@ionic-internal/component-api/v1-sk/options/props.md';
import Events from '@ionic-internal/component-api/v1-sk/options/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/options/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/options/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/options/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/options/slots.md';

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

The page for `wje-options` has been automatically updated so that the documentation covers the current version of the components.
Detailed instructions for use and recommendations will be added in the next content phase.

## When to use

Use `wje-options` as the data source for `wje-select`. With `lazy` and `find` enabled, users can search while the first page is loading. The new search replaces the previous request.

The `page` parameter starts at zero. Return the page count in the `totalPages` field of the API response. Set `item-value` to the field that uniquely identifies each option across pages (defaults to `value`).

Without `lazy`, moving the list directly into a portal while loading preserves the current request. After removal and reconnection the component ignores the earlier response. Only the current request adds options and emits `wje-options:load`.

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
