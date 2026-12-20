---
title: 'Option'
---

import Props from '@ionic-internal/component-api/v1-sk/option/props.md';
import Events from '@ionic-internal/component-api/v1-sk/option/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/option/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/option/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/option/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/option/slots.md';

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

The page for `wje-option` has been automatically updated so that the documentation covers the current version of the components.
Detailed instructions for use and recommendations will be added in the next content phase.

## Long Text And End Slot

`wje-option` lays content out with a grid so long labels do not collide with actions placed in `slot="end"`. The text slot uses `min-width: 0` and wraps long values, while the `end` slot stays aligned at the end of the option.

```html
<wje-option value="archive">
  A very long option label that can wrap in the list without overlapping the action.
  <wje-button slot="end" fill="link" only-icon>
    <wje-icon name="dots-vertical"></wje-icon>
  </wje-button>
</wje-option>
```

## When to use

Use `wje-option` when the user enters a value, selects options, or performs an action on a form.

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
