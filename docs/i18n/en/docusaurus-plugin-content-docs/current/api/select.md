---
title: 'Select'
---

import Props from '@ionic-internal/component-api/v1/select/props.md';
import Events from '@ionic-internal/component-api/v1/select/events.md';
import Methods from '@ionic-internal/component-api/v1/select/methods.md';
import Parts from '@ionic-internal/component-api/v1/select/parts.md';
import CustomProps from '@ionic-internal/component-api/v1/select/custom-props.md';
import Slots from '@ionic-internal/component-api/v1/select/slots.md';
import { Icon } from '@iconify/react';

<head>
  <title>Select | Element extends the capabilities of the standard HTML select element.</title>
  <meta
    name="description"
    content="**Select** element rozširuje možnosti štandardného HTML select elementu poskytujúc vylepšenú používateľskú skúsenosť."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

The **Select** element extends the capabilities of the standard HTML select element to provide an enhanced user experience.
It supports both single and multiple option selection using the multiple attribute.
It offers advanced features such as clearable content with the `clearable` attribute, searching through options with `find`, and lazy loading to optimize performance with the `lazy` attribute.
When multiple options are selected, the selected items are displayed as chips with a configurable maximum number of items displayed.
The component also supports dynamic loading of options from external sources via the [**Options**](../select-options) element.
Inside a `wje-dialog`, you can scroll the options with the mouse wheel without setting `portaled`, even when the list extends beyond the dialog. If a parent clips the list, use `portaled="dialog"` inside a dialog and `portaled` elsewhere.

## Basic usage

By default, the selection allows the user to select only one option. Including the `Icon` element will also display the selected icon next to the option.

import SingleSelectionExample from '@site/static/usage/v1/select/basic/single-selection/index.md';

<SingleSelectionExample />

## Selecting multiple items

Adding the `multiple` attribute allows the user to select multiple options.

import MultipleSelectionExample from '@site/static/usage/v1/select/basic/multiple-selection/index.md';

<MultipleSelectionExample />

## Clearable

Adding the `clearable` attribute allows the user to remove all selected options by clicking on the <Icon icon="radix-icons:cross-2" height="14" /> icon.

import Clearable from '@site/static/usage/v1/select/clearable/index.md';

<Clearable />

## Field icon and font size

Place a `wje-icon` in the `status-icon` slot directly inside `wje-select`. Pick a day, then use the `clearable` button to clear it. The calendar stays next to the arrow. For an icon that belongs to a specific option, use the `end` slot on `wje-option`.

`--wje-select-font-size` sets the font size of the selected value and the placeholder. This example increases the default of 14 px to 19 px.

import StatusIcon from '@site/static/usage/v1/select/status-icon/index.md';

<StatusIcon />

## Disabled

Adding the `disabled` attribute prevents the user from interacting with Select.

import Disabled from '@site/static/usage/v1/select/disabled/index.md';

<Disabled />

## Dynamic list of options

Using the Options component, a dynamically generated list of options is also supported, which is asynchronously retrieved from the specified URL.
If no options are returned, or the search does not return a match, the dropdown displays an empty status with the message `No data`.
The text of this message is taken from the localization key `wj.select.empty`. To change it in the library, edit the appropriate language file in `packages/translations`, for example `packages/translations/sk-sk.js` or `packages/translations/en-gb.js`. The translation used is selected by the `lang` value on the component or parent element.
While remote options are loading, the empty state stays hidden and the user sees the popup loader.
When `wje-options` dispatches `wje-options:load`, the loader is removed; the empty state appears only when no option has been loaded.
For asynchronous content, the popup can grow to fit wider content, such as a wide search field, instead of staying strictly locked to a narrow select trigger width.

```js
export const enGb = {
    // ...
    'wj.select.empty': 'No data',
};
```

import Options from '@site/static/usage/v1/select/options/index.md';

<Options />

## Portaled

Adding the `portaled` attribute will move the dropdown with the list of options to the portal, similar to `wje-dropdown`.
This avoids list clipping in parents with `overflow: hidden` or in more complex overlay scenarios. Select still works with the original `wje-option` elements and also supports dynamic options from `wje-options`.

Inside a `wje-dialog`, use `portaled="dialog"` to open the list within the dialog. To load pages on demand, set `lazy` on both `wje-select` and `wje-options`. Set `max-height` on `wje-select` to limit the list height.

Scrolling near the end of the list appends the next page without changing the scroll position. Changing or clearing the filter with `find` replaces the previous results and returns the list to the top.

Content in the `footer` slot also appears below the options in the portal. In the first example, the footer button clears the selection. To style the footer, target the footer element directly. It moves outside `wje-select` while the dropdown is open.

Click **Choose template** and open the list of CV templates. Scroll to the next page, search for `sk`, change the filter to `en`, then clear it. Only the current results should appear, with no duplicates.

The demo uses local data. In the code snippets, replace `/api/templates` with your own endpoint. With `search-to-query-params`, the API receives the filter in `search` alongside `page` and `size`. The response contains a zero-based page `number`, the page count `totalPages` and a `data` array of objects with `value` and `text` fields.

import Portaled from '@site/static/usage/v1/select/portaled/index.md';

<Portaled />

## Standard

Adding the `standard` attribute will display the Select in the style of a standard HTML Select.

import Standard from '@site/static/usage/v1/select/standard/index.md';

<Standard />

## Long Text

Single-select mode displays the selected value in a dedicated text wrapper with ellipsis. Long option labels no longer stretch the input and stay aligned with start/end slots, the clear button, and the indicator.
In multiple mode, selected chips stay in the value column before the clear button, end slot, and arrow. Long chip labels truncate instead of pushing controls out of the row.

When an option has a custom action in `slot="end"`, keep the action as its own control, such as `wje-button only-icon`. `wje-option` wraps long text and keeps the `end` slot separate from the label.

## Lazy loading

Adding the `lazy` attribute will load options only when needed. This can be useful for large amounts of options or when loading from external sources.

import Lazy from '@site/static/usage/v1/select/lazy/index.md';

<Lazy />

## Find

Adding the `find` attribute displays an input field that allows the user to search for options in the list. The user can enter text and the list is automatically filtered according to the text entered.

import Find from '@site/static/usage/v1/select/find/index.md';

<Find />

## Lazy search

With `lazy` and `find`, users can search while the first page is loading. In remote search, a new query supersedes the previous request.
In `multiple` mode, selected items remain preserved even when lazy search results temporarily replace the currently rendered options. Select keeps the value, chips, and form data synchronized during searching.

import Autocomplete from '@site/static/usage/v1/select/lazy-search/index.md';

<Autocomplete />

## Form reset

Calling `form.reset()` restores the initial selection. With `multiple`, use `new FormData(form).getAll(name)` to read each selected value separately.

## When to use

Use `wje-select` when the user enters a value, selects options, or performs an action on a form.

## When not to use

Don't just use it as a visual decorative element without interaction. In this case, give priority to the presentation components.

## Accessibility

Name the field with `label`, for example `label="Country"`. If the form already has a label, link it with `<label for="…">` or `aria-labelledby`. Use `aria-label` when there is no visible label. Select also names the internal inputs used for display and validation. Use `placeholder` as a hint for choosing an option.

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
