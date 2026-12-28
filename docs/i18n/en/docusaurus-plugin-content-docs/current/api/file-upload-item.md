---
title: 'FileUpload Item'
---

import Props from '@ionic-internal/component-api/v1-sk/file-upload-item/props.md';
import Events from '@ionic-internal/component-api/v1-sk/file-upload-item/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/file-upload-item/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/file-upload-item/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/file-upload-item/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/file-upload-item/slots.md';

<head>
  <title>FileUploadItem | Item (file) within the FileUpload component</title>
  <meta
    name="description"
    content="Element FileUploadItem predstavuje individuálnu položku (súbor) v rámci FileUpload komponentu. Zobrazuje podrobnosti, ako je názov súboru, veľkosť, priebeh nahrávania, a poskytuje akcie,."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

The FileUploadItem element represents an individual item (file) within the FileUpload component. Displays details such as file name, size, upload progress, and provides actions such as deleting the file. This component is intended to be used in the context of the FileUpload component.

For more information on using FileUploadItem, navigate to the [FileUpload] element documentation(./file-upload)

## Basic usage

The preview shows one item of the uploaded file in its default state, i.e. as it will appear in the list when the file is selected.

The file name in `name` and translated progress labels appear as plain text, including any literal HTML tags. For a custom preview, add a DOM element to the `img` slot. The application is responsible for the content of this slot.

import Basic from '@site/static/usage/v1/file-upload-item/basic/index.md';

<Basic />

## With picture

The sample uses the image variant of file-upload-item to show how a preview item differs from a generic file.

import Icon from '@site/static/usage/v1/file-upload-item/image/index.md';

<Icon />

## Is uploaded

The `is-uploaded` attribute displays the element in the uploaded file state.

import IsUploaded from '@site/static/usage/v1/file-upload-item/isuploaded/index.md';

<IsUploaded />

## When to use

Use `wje-file-upload-item` when the user enters a value, selects options, or performs an action on a form.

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
